package top.gerdor.civatlas;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.KeyEvent;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.OutputStream;
import java.util.ArrayDeque;
import java.util.Deque;

/**
 * 一个壳：开一个只伺候本机的服务器，把 APK 里的 assets/www 端到 127.0.0.1，
 * 再用 WebView 打开它。世界的生成和推演全在 WebView 的 JS 里跑，不联网。
 *
 * 原生这边只补网页在手机上做不了的三件事：
 *   1. 网页「下载」出来的文件 -> 系统的「保存到」，用户自己挑文件夹（不用存储权限）
 *   2. <input type="file"> 选文件 -> 系统的文件选择器
 *   3. 返回键 -> 先让网页关弹层、退面板，网页不管才退出
 */
public class MainActivity extends Activity {

    private static final int BG = 0xFF1C1C1E;
    private static final int REQ_SAVE = 21;
    private static final int REQ_PICK = 22;
    private static final String PREFS = "civ-atlas";
    private static final String KEY_PORT = "port";

    private WebView web;
    private AssetServer server;

    private static final class Outgoing {
        final String name;
        final String mime;
        final byte[] data;
        Outgoing(String n, String m, byte[] d) { name = n; mime = m; data = d; }
    }
    private final Deque<Outgoing> queue = new ArrayDeque<>();
    private Outgoing writing;
    private ValueCallback<Uri[]> pickCallback;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);

        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= 21) {
            w.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
            w.setStatusBarColor(BG);
            w.setNavigationBarColor(BG);
        }

        SharedPreferences prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
        int port;
        try {
            server = new AssetServer(getAssets());
            // 端口尽量和上次一样：IndexedDB 按源存，换了端口就看不到以前存的世界了
            port = server.start(prefs.getInt(KEY_PORT, 0));
            prefs.edit().putInt(KEY_PORT, port).apply();
        } catch (Exception e) {
            Toast.makeText(this, "启动失败：" + e.getMessage(), Toast.LENGTH_LONG).show();
            finish();
            return;
        }

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(BG);

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setTextZoom(100);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setLoadWithOverviewMode(false);
        s.setUseWideViewPort(false);
        if (Build.VERSION.SDK_INT >= 21) {
            s.setMediaPlaybackRequiresUserGesture(false);
        }

        web.setBackgroundColor(BG);
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (pickCallback != null) pickCallback.onReceiveValue(null);
                pickCallback = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                if (params != null && params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                    i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                }
                try {
                    startActivityForResult(Intent.createChooser(i, "选择文件"), REQ_PICK);
                } catch (Exception e) {
                    pickCallback = null;
                    cb.onReceiveValue(null);
                    return false;
                }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "Android");

        root.addView(web, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);

        web.loadUrl("http://127.0.0.1:" + port + "/index.html");
    }

    // ---------------------------------------------------------------- 网页能用的几样东西

    public class Bridge {

        @JavascriptInterface
        public void toast(final String msg) {
            runOnUiThread(new Runnable() {
                public void run() {
                    Toast.makeText(MainActivity.this, msg, Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public String platform() {
            return "Android " + Build.VERSION.RELEASE + " / " + Build.MODEL;
        }

        @JavascriptInterface
        public void finish() {
            runOnUiThread(new Runnable() {
                public void run() { MainActivity.this.finish(); }
            });
        }

        /** 站外链接交给系统浏览器，站内的照旧在这儿打开 */
        @JavascriptInterface
        public void openUrl(final String url) {
            if (url == null) return;
            runOnUiThread(new Runnable() {
                public void run() {
                    try {
                        if (url.startsWith("http://127.0.0.1") || url.startsWith("javascript:") || url.startsWith("about:")) {
                            web.loadUrl(url);
                        } else {
                            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
                        }
                    } catch (Exception e) {
                        Toast.makeText(MainActivity.this, "打不开这个链接", Toast.LENGTH_SHORT).show();
                    }
                }
            });
        }

        /** 存文件：data 是 base64（不带 data: 前缀），弹系统的「保存到」，不用存储权限 */
        @JavascriptInterface
        public void saveFile(final String name, final String mime, final String data) {
            if (data == null) return;
            final String safeName = name == null || name.isEmpty()
                    ? ("civ-atlas-" + System.currentTimeMillis() + ".bin")
                    : name.replace('/', '_').replace('\\', '_');
            final String safeMime = mime == null || mime.isEmpty() ? "application/octet-stream" : mime;
            new Thread(new Runnable() {
                public void run() {
                    final byte[] raw;
                    try {
                        raw = Base64.decode(data, Base64.DEFAULT);
                    } catch (Exception e) {
                        runOnUiThread(new Runnable() {
                            public void run() {
                                Toast.makeText(MainActivity.this, "文件读不出来", Toast.LENGTH_LONG).show();
                            }
                        });
                        return;
                    }
                    runOnUiThread(new Runnable() {
                        public void run() {
                            queue.add(new Outgoing(safeName, safeMime, raw));
                            pump();
                        }
                    });
                }
            }).start();
        }
    }

    /** 排队，一个接一个地弹「保存到」 */
    private void pump() {
        if (writing != null || queue.isEmpty()) return;
        writing = queue.poll();
        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType(writing.mime);
        i.putExtra(Intent.EXTRA_TITLE, writing.name);
        try {
            startActivityForResult(i, REQ_SAVE);
        } catch (Exception e) {
            writing = null;
            Toast.makeText(this, "这台设备没有文件管理，存不了", Toast.LENGTH_LONG).show();
        }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);

        if (req == REQ_SAVE) {
            Outgoing job = writing;
            writing = null;
            if (job != null && res == RESULT_OK && data != null && data.getData() != null) {
                String said;
                try {
                    OutputStream os = getContentResolver().openOutputStream(data.getData(), "wt");
                    try {
                        os.write(job.data);
                    } finally {
                        os.close();
                    }
                    said = "已存好 " + job.name;
                } catch (Exception e) {
                    said = "没存成：" + e.getMessage();
                }
                Toast.makeText(this, said, Toast.LENGTH_LONG).show();
            }
            pump();
            return;
        }

        if (req == REQ_PICK) {
            Uri[] out = null;
            if (res == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int n = data.getClipData().getItemCount();
                    out = new Uri[n];
                    for (int k = 0; k < n; k++) out[k] = data.getClipData().getItemAt(k).getUri();
                } else if (data.getData() != null) {
                    out = new Uri[]{data.getData()};
                }
            }
            if (pickCallback != null) {
                pickCallback.onReceiveValue(out);
                pickCallback = null;
            }
        }
    }

    // ---------------------------------------------------------------- 返回键

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK) {
            web.evaluateJavascript("window.atlasBack ? window.atlasBack() : Android.finish()", null);
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (server != null) server.stop();
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}

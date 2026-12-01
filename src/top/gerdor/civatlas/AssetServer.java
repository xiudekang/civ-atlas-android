package top.gerdor.civatlas;

import android.content.res.AssetManager;

import java.io.BufferedOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URLDecoder;
import java.util.HashMap;
import java.util.Map;

/**
 * 只伺候 127.0.0.1 的一个极简 HTTP 服务器，把 APK 里的 assets/www 端出来。
 *
 * 为什么不用 file:// 直接开页面：file:// 的源是 null，Web Worker、fetch、IndexedDB、模块脚本
 * 在现在这版 WebView 里都不稳（这个应用把生成和推演全放在 Worker 里跑），
 * 而 127.0.0.1 是个正常的安全源（还是 secure context），上面这些都和在线网站一样能用。
 * 端口尽量固定：IndexedDB 按「源」存，端口一变，用户存的世界就看不到原来的了。
 */
final class AssetServer {

    private static final String ROOT = "www";
    private static final int BASE_PORT = 47610;
    private static final int TRIES = 24;

    private final AssetManager assets;
    private ServerSocket socket;
    private Thread loop;
    private volatile boolean running;

    AssetServer(AssetManager assets) {
        this.assets = assets;
    }

    /** 起服务，返回端口；首选 preferredPort（上次用的那个） */
    int start(int preferredPort) throws IOException {
        IOException last = null;
        int first = preferredPort > 0 ? preferredPort : BASE_PORT;
        for (int i = 0; i < TRIES; i++) {
            int p = BASE_PORT + ((first - BASE_PORT + i) % TRIES);
            if (i == 0 && preferredPort > 0) p = preferredPort;
            if (i > 0 && preferredPort > 0) p = BASE_PORT + ((i - 1 + (preferredPort - BASE_PORT)) % TRIES);
            try {
                socket = new ServerSocket(p, 24, InetAddress.getByName("127.0.0.1"));
            } catch (IOException e) {
                last = e;
                continue;
            }
            running = true;
            final ServerSocket s = socket;
            loop = new Thread(new Runnable() {
                public void run() {
                    accept(s);
                }
            }, "asset-server");
            loop.setDaemon(true);
            loop.start();
            return socket.getLocalPort();
        }
        throw last != null ? last : new IOException("没有可用的端口");
    }

    void stop() {
        running = false;
        try {
            if (socket != null) socket.close();
        } catch (IOException ignored) {
        }
        socket = null;
    }

    private void accept(ServerSocket s) {
        while (running) {
            try {
                final Socket c = s.accept();
                Thread t = new Thread(new Runnable() {
                    public void run() {
                        handle(c);
                    }
                }, "asset-conn");
                t.setDaemon(true);
                t.start();
            } catch (IOException e) {
                if (!running) return;
            }
        }
    }

    // ------------------------------------------------------------------ 一次请求

    private static final Map<String, String> TYPES = new HashMap<>();
    static {
        TYPES.put("html", "text/html; charset=utf-8");
        TYPES.put("js", "text/javascript; charset=utf-8");
        TYPES.put("mjs", "text/javascript; charset=utf-8");
        TYPES.put("css", "text/css; charset=utf-8");
        TYPES.put("json", "application/json; charset=utf-8");
        TYPES.put("wasm", "application/wasm");
        TYPES.put("svg", "image/svg+xml");
        TYPES.put("png", "image/png");
        TYPES.put("jpg", "image/jpeg");
        TYPES.put("jpeg", "image/jpeg");
        TYPES.put("webp", "image/webp");
        TYPES.put("gif", "image/gif");
        TYPES.put("ico", "image/x-icon");
        TYPES.put("woff2", "font/woff2");
        TYPES.put("woff", "font/woff");
        TYPES.put("ttf", "font/ttf");
        TYPES.put("md", "text/markdown; charset=utf-8");
        TYPES.put("txt", "text/plain; charset=utf-8");
        TYPES.put("mp4", "video/mp4");
        TYPES.put("webm", "video/webm");
    }

    private void handle(Socket c) {
        try {
            c.setSoTimeout(15000);
            InputStream in = c.getInputStream();
            byte[] head = new byte[8192];
            int n = 0, r;
            // 读到空行为止（请求头不会太长）
            while (n < head.length) {
                r = in.read(head, n, head.length - n);
                if (r <= 0) break;
                n += r;
                String sofar = new String(head, 0, n, "ISO-8859-1");
                if (sofar.contains("\r\n\r\n") || sofar.contains("\n\n")) break;
            }
            if (n <= 0) {
                c.close();
                return;
            }
            String req = new String(head, 0, n, "ISO-8859-1");
            int eol = req.indexOf('\n');
            String first = (eol > 0 ? req.substring(0, eol) : req).trim();
            String[] parts = first.split(" ");
            if (parts.length < 2) {
                reply(c, 400, "text/plain; charset=utf-8", "bad request".getBytes("UTF-8"), false);
                return;
            }
            String method = parts[0];
            String path = parts[1];
            int q = path.indexOf('?');
            if (q >= 0) path = path.substring(0, q);
            int h = path.indexOf('#');
            if (h >= 0) path = path.substring(0, h);
            path = URLDecoder.decode(path, "UTF-8");
            if (path.endsWith("/")) path = path + "index.html";
            if (path.startsWith("/")) path = path.substring(1);
            path = path.replace("..", "");

            String full = ROOT + "/" + path;
            byte[] body;
            try {
                body = readAsset(full);
            } catch (IOException missing) {
                // 站内路由手滑写成的路径：都还给 index.html，让页面自己看 hash/查询
                try {
                    body = readAsset(ROOT + "/index.html");
                    full = ROOT + "/index.html";
                } catch (IOException e) {
                    reply(c, 404, "text/plain; charset=utf-8", "not found".getBytes("UTF-8"), false);
                    return;
                }
            }
            String ext = full.substring(full.lastIndexOf('.') + 1).toLowerCase();
            String type = TYPES.get(ext);
            if (type == null) type = "application/octet-stream";
            reply(c, 200, type, body, "HEAD".equals(method));
        } catch (IOException ignored) {
        } finally {
            try {
                c.close();
            } catch (IOException ignored) {
            }
        }
    }

    private byte[] readAsset(String path) throws IOException {
        InputStream is = assets.open(path);
        try {
            java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream(Math.max(1024, is.available()));
            byte[] buf = new byte[16384];
            int r;
            while ((r = is.read(buf)) > 0) out.write(buf, 0, r);
            return out.toByteArray();
        } finally {
            is.close();
        }
    }

    private void reply(Socket c, int code, String type, byte[] body, boolean headOnly) throws IOException {
        OutputStream os = new BufferedOutputStream(c.getOutputStream(), 16384);
        String status = code == 200 ? "200 OK" : code == 404 ? "404 Not Found" : "400 Bad Request";
        StringBuilder sb = new StringBuilder();
        sb.append("HTTP/1.1 ").append(status).append("\r\n");
        sb.append("Content-Type: ").append(type).append("\r\n");
        sb.append("Content-Length: ").append(body.length).append("\r\n");
        sb.append("Cache-Control: no-cache\r\n");
        sb.append("Connection: close\r\n");
        sb.append("\r\n");
        os.write(sb.toString().getBytes("ISO-8859-1"));
        if (!headOnly) os.write(body);
        os.flush();
    }
}

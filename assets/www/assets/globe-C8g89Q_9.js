/*! 文明与地图 v1.8.0 | Copyright (C) 2026 guaner-334 | AGPL-3.0-only | https://github.com/guaner-334/civ-atlas */var gt=Object.defineProperty;var wt=(a,t,o)=>t in a?gt(a,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):a[t]=o;var N=(a,t,o)=>wt(a,typeof t!="symbol"?t+"":t,o);import{s as Et,u as Tt}from"./detail-BkwjYq8L.js";const Rt=.55,Pt=8,bt=.43,Ot=18*Math.PI/180,p=Math.PI,q=2*Math.PI,R=Math.PI/2,X=(a,t,o)=>a<t?t:a>o?o:a;function k(a){const t=((a+p)%q+q)%q;return t-p===-p?p:t-p}function it(a){return{lon:k(a.lon),lat:X(a.lat,-R,R),k:X(a.k,Rt,Pt)}}function xt(a,t,o,e=0){return{w:t,h:o,cx:t/2+e,cy:o*.48,R:bt*Math.min(Math.max(1,t-2*Math.abs(e)),o)*a.k}}function Z(a,t){const o=Math.cos(t),e=Math.sin(t),s=Math.cos(a),r=Math.sin(a);return{c:[o*s,o*r,e],e:[-r,s,0],n:[-e*s,-e*r,o]}}function Mt(a,t){const o=Math.cos(t);return[o*Math.cos(a),o*Math.sin(a),Math.sin(t)]}function ut(a,t,o,e){const s=(o-t.cx)/t.R,r=(t.cy-e)/t.R,n=s*s+r*r;if(!(n<=1))return null;const c=Math.sqrt(1-n),{c:u,e:f,n:l}=Z(a.lon,a.lat),h=s*f[0]+r*l[0]+c*u[0],d=s*f[1]+r*l[1]+c*u[1],P=s*f[2]+r*l[2]+c*u[2];return[Math.atan2(d,h),Math.asin(X(P,-1,1))]}function Lt(a,t,o,e){const s=Mt(o,e),{c:r,e:n,n:c}=Z(a.lon,a.lat),u=s[0]*r[0]+s[1]*r[1]+s[2]*r[2],f=s[0]*n[0]+s[1]*n[1]+s[2]*n[2],l=s[0]*c[0]+s[1]*c[1]+s[2]*c[2];return[t.cx+t.R*f,t.cy-t.R*l,u]}function Wt(a,t,o,e){return[k(a/o*q-p),R-t/e*p]}function St(a,t,o,e){const s=(a+p)/q;return[(s-Math.floor(s))*o,(R-t)/p*e]}function qt(a,t,o,e,s,r){const n=ut(a,t,o,e);if(!n)return null;const[c,u]=St(n[0],n[1],s,r);return[Math.min(s-1,Math.floor(c)),X(Math.floor(u),0,r-1)]}function Ht(a,t,o,e){return it({lon:a.lon-o/t,lat:a.lat+e/t,k:a.k})}function Bt(a,t,o,e,s,r,n=0){let c=it({...a,k:r});const u=ut(a,xt(a,t,o,n),e,s);if(!u)return c;for(let f=0;f<4;f++){const l=ut(c,xt(c,t,o,n),e,s);if(!l)break;const h=k(u[0]-l[0]),d=u[1]-l[1];if(Math.abs(h)+Math.abs(d)<1e-7)break;c=it({lon:c.lon+h,lat:c.lat+d,k:c.k})}return c}function Ft(a,t,o,e){let s=-1,r=e;for(let n=0;n<a.length;n++){const c=a[n];if(!(c.d>0))continue;const u=Math.hypot(c.x-t,c.y-o);u<=r&&(r=u,s=n)}return s}function kt(a,t,o){return{lon:k(a.lon+k(t.lon-a.lon)*o),lat:a.lat+(t.lat-a.lat)*o,k:a.k*Math.pow(t.k/a.k,o)}}const _t=1.5;function Vt(a){return a.have||a.pending||a.failed||a.replaying||a.hdWidth>a.maxTexture?!1:a.k>=_t&&a.texel>1}function Kt(a,t){return q*a/t}function Yt(a,t,o){const e=[],s=2*p/180,r=(c,u,f)=>{let l=[];for(let h=u;h<=f+1e-9;h+=s){const[d,P]=c(h),b=Lt(a,t,d,P);b[2]>0?l.push(b[0],b[1]):l.length&&(l.length>=4&&e.push(l),l=[])}l.length>=4&&e.push(l)},n=R-10*p/180;for(let c=-p;c<p-1e-9;c+=o){const u=Math.abs(Math.round(c/(p/2))*(p/2)-c)<1e-6;r(f=>[c,f],u?-R:-n,u?R:n)}for(let c=-R+o;c<R-1e-9;c+=o)r(u=>[u,c],-p,p);return e}const At={realistic:"#070b14",fantasy:"#e6d8ba",data:"#0d0f12"},It=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Dt=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uCenter;
uniform float uR;
uniform float uDpr;
uniform vec3 uC;
uniform vec3 uE;
uniform vec3 uN;
uniform int uStyle;
uniform float uGrid;
uniform float uGridStep;
uniform float uHl;
uniform float uReplay;
uniform float uAniso;
uniform vec2 uTexSize;
uniform sampler2D uTerrain;
uniform sampler2D uCiv;
uniform sampler2D uSel;
uniform sampler2D uHlTex;
uniform sampler2D uReplayTex;
uniform sampler2D uWater;
uniform sampler2D uSlope;
uniform sampler2D uCloud;
// 云:x 浓淡(0 = 不画)、y 云层比地面多转的角度、z 秒、w 边缘细碎程度
uniform vec4 uCloudP;
uniform float uRelief;
// 几样晕渲的权重(细节、大尺度、海底)和暗面压暗多少(realistic.ts 的 reliefWeights)
uniform vec4 uReliefW;
// 暗面往天空冷色里混多少(realistic.ts 的 reliefWeights)
uniform float uReliefCool;
out vec4 outColor;

const float PI = 3.141592653589793;
// 等效坡度的编码(和 realistic.ts 的 encodeSlope 一致):字节 → v ∈ [−1, 1] → 坡度 = sign(v) v² × SLOPE_MAX
const float SLOPE_MAX = ${Tt.toFixed(2)};
// 平面主图的暗面天空色(realistic.ts 的 SKY_SHADOW)
const vec3 SKY_SHADOW = vec3(60.0, 70.0, 90.0) / 255.0;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), f.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), f.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
// 云层自己的坐标:比地面多转 uCloudP.y(云在飘)
vec3 cloudFrame(vec3 p) {
  float c = cos(uCloudP.y);
  float s = sin(uCloudP.y);
  return vec3(c * p.x + s * p.y, -s * p.x + c * p.y, p.z);
}
// 云图在这一点的云厚度(大形状),按 lod 取(只用来算云影和云的明暗,不带细碎边缘)
float cloudMacro(vec3 p, float lod) {
  vec3 q = cloudFrame(p);
  vec2 st = vec2((atan(q.y, q.x) + PI) / (2.0 * PI), (0.5 * PI - asin(clamp(q.z, -1.0, 1.0))) / PI);
  return textureLod(uCloud, st, lod).r;
}
// 边缘的细碎:几层噪声,越放大加得越多(fp = 一个像素在单位球上多宽),一直细到两三个像素,放大了也不糊;
// 只加在云的边缘(云图量很小的地方不加,免得晴空里冒出碎云)
float cloudEdge(vec3 q, float fp) {
  // 南北方向花纹更密:云顺着风(东西向)拉长一点
  vec3 w = q * vec3(56.0, 56.0, 96.0) + vec3(uCloudP.z * 0.04, 0.0, uCloudP.z * 0.025);
  float f = 56.0;
  float a = 0.5;
  float sum = 0.0;
  for (int i = 0; i < 6; i++) {
    // 这一层的花纹比三个像素还细就不加了(最后一层渐隐,缩放时不跳)
    float k = i < 2 ? 1.0 : 1.0 - smoothstep(0.12, 0.3, f * fp);
    if (k <= 0.0) break;
    sum += a * k * (vnoise3(w) - 0.5);
    w = w * 2.1 + vec3(3.7, 1.3, 5.1);
    f *= 2.1;
    a *= 0.5;
  }
  return 0.5 + sum / 0.875;
}

// 光在屏幕上固定:左上前方(和主图"光从西北来"一致)
const vec3 L = vec3(-0.4575, 0.5083, 0.7295);

// 写实风的地貌明暗:这一点的坡度 g(东、南两个方向,平面主图晕渲的单位)按"光从屏幕左上方来、高度角和平面主图一样"重新打光。
// 光的水平方向 = 屏幕左上方投到这一点的切平面上 —— 地球仪正中、北在上时就是平面主图的西北光,
// 转到两极、从哪个角度看都是左上方来的光,不会有一半地形光从背后来。明暗曲线(亮面提亮、暗面压暗混天空冷色)同 realistic.ts
vec3 relief(vec3 c, vec4 g, float water, vec3 p, float lon, float lat) {
  float so = sin(lon);
  float co = cos(lon);
  float sl = sin(lat);
  vec3 Ep = vec3(-so, co, 0.0);
  vec3 Np = vec3(-sl * co, -sl * so, cos(lat));
  vec3 Ls = uN - uE;
  vec3 Lt = Ls - dot(Ls, p) * p;
  float lt = length(Lt);
  Lt = lt > 1e-4 ? Lt / lt : Np;
  // (√2, 1.3) / √3.69:和 hillshade 的 (−1, −1, 1.3) 同一个高度角
  vec3 Lr = (Lt * 0.736214 + p * 0.676753) / 0.676753;
  // 细节晕渲、大尺度晕渲各算一次(平地 = 1),按平面主图的权重加起来
  float sd = dot(normalize(-g.x * Ep + g.y * Np + p), Lr);
  float sm = dot(normalize(-g.z * Ep + g.w * Np + p), Lr);
  float s = 1.0 + uReliefW.x * (sd - 1.0) + (water > 0.5 ? uReliefW.z : uReliefW.y) * (sm - 1.0);
  float f;
  float cool = 0.0;
  if (s >= 1.0) f = min(1.4, 1.0 + (s - 1.0) * 0.7);
  else {
    float a = 1.0 - exp((s - 1.0) / uReliefW.w);
    f = 1.0 - uReliefW.w * a;
    cool = uReliefCool * a;
  }
  vec3 cf = c * f;
  return cf + (SKY_SHADOW - cf) * cool;
}

vec3 background(vec2 px, vec2 d, float r) {
  vec2 q = px / uDpr;
  vec2 m = px / uSize - 0.5;
  if (uStyle == 1) {
    // 纸:暖色、四角压暗、纤维噪声
    vec3 paper = vec3(0.905, 0.851, 0.735);
    float n = vnoise(q * 0.045) * 0.6 + vnoise(q * 0.21) * 0.4;
    paper *= 0.965 + 0.06 * n;
    paper = mix(paper, vec3(0.80, 0.70, 0.54), smoothstep(0.35, 0.95, length(m * vec2(1.25, 1.6))) * 0.55);
    // 球在纸上的投影(右下方,柔和)
    float sd = length(d - vec2(0.05, -0.07));
    paper *= 1.0 - 0.2 * smoothstep(1.16, 0.93, sd);
    return paper;
  }
  if (uStyle == 2) {
    vec3 bg = vec3(0.051, 0.059, 0.071);
    float g = exp(-max(r - 1.0, 0.0) * 18.0) * step(1.0, r);
    return bg + vec3(0.10, 0.12, 0.15) * g;
  }
  // 夜空:深蓝,越往四角越暗;星星按 CSS 像素撒(不同像素密度一样稀)
  vec3 bg = mix(vec3(0.022, 0.026, 0.034), vec3(0.008, 0.010, 0.014), smoothstep(0.1, 0.8, length(m * vec2(1.3, 1.0))));
  vec2 cell = floor(q / 3.0);
  float h = hash12(cell);
  if (h > 0.9955) {
    vec2 o = hash22(cell) * 3.0;
    float dd = length(q - cell * 3.0 - o);
    float b = (h - 0.9955) / 0.0045;
    bg += vec3(0.85, 0.9, 1.0) * (0.25 + 0.75 * b) * smoothstep(1.1, 0.2, dd);
  }
  // 星空的细颗粒(宇宙尘埃)
  bg += (hash12(floor(q * 1.3)) - 0.5) * 0.028 + vnoise(q * 0.004) * 0.012;
  // 大气光晕:只有朝着光的一侧有,窄而亮;背光那边不发光
  if (r > 1.0) {
    float side = smoothstep(-0.15, 0.85, dot(normalize(d), normalize(L.xy)));
    float g = exp(-(r - 1.0) * 38.0) * 0.5 * side + exp(-(r - 1.0) * 13.0) * 0.1 * side;
    bg += vec3(0.28, 0.54, 1.0) * g;
  }
  return bg;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 d = (px - uCenter) / uR;
  d.y = -d.y;
  float r = length(d);
  vec3 bg = background(px, d, r);
  float cover = clamp((1.0 - r) * uR + 0.5, 0.0, 1.0);
  vec3 col = bg;
  if (cover > 0.0) {
    vec2 uv = r > 0.9995 ? d * (0.9995 / r) : d;
    float w = sqrt(max(0.0, 1.0 - dot(uv, uv)));
    vec3 p = uv.x * uE + uv.y * uN + w * uC;
    float lon = atan(p.y, p.x);
    float lat = asin(clamp(p.z, -1.0, 1.0));
    vec2 st = vec2((lon + PI) / (2.0 * PI), (0.5 * PI - lat) / PI);
    // 解析导数:屏幕右移 1 像素 → u 加 1/R;下移 1 像素 → v 减 1/R
    float wi = 1.0 / max(w, 0.02);
    vec3 dpu = uE - uv.x * wi * uC;
    vec3 dpv = uN - uv.y * wi * uC;
    float rho2 = max(p.x * p.x + p.y * p.y, 1e-10);
    float rho = sqrt(rho2);
    vec2 gu = vec2((p.x * dpu.y - p.y * dpu.x) / rho2 / (2.0 * PI), -dpu.z / rho / PI);
    vec2 gv = vec2((p.x * dpv.y - p.y * dpv.x) / rho2 / (2.0 * PI), -dpv.z / rho / PI);
    vec2 gx = gu / uR;
    vec2 gy = -gv / uR;
    vec2 gx0 = gx;
    vec2 gy0 = gy;
    // 两极:横向(经度方向)的取样范围按纵向的 uAniso 倍封顶(见 ANISO)
    float ls = length(vec2(gx.x, gy.x)) * uTexSize.x;
    float lt = max(length(vec2(gx.y, gy.y)) * uTexSize.y, 1e-4);
    if (ls > uAniso * lt) {
      float f = uAniso * lt / ls;
      gx.x *= f;
      gy.x *= f;
    }
    vec3 c = textureGrad(uTerrain, st, gx, gy).rgb;
    if (uRelief > 0.5) {
      vec4 e = textureGrad(uSlope, st, gx, gy) * 2.0 - 1.0;
      c = relief(c, sign(e) * e * e * SLOPE_MAX, textureGrad(uWater, st, gx, gy).r, p, lon, lat);
    }
    vec4 cv = textureGrad(uCiv, st, gx, gy);
    c = c * (1.0 - cv.a) + cv.rgb;
    vec4 sv = textureGrad(uSel, st, gx, gy);
    c = c * (1.0 - sv.a) + sv.rgb;
    if (uHl > 0.0) {
      vec4 hv = textureGrad(uHlTex, st, gx, gy) * uHl;
      c = c * (1.0 - hv.a) + hv.rgb;
    }
    if (uReplay > 0.0) c = mix(c, textureGrad(uReplayTex, st, gx, gy).rgb, uReplay);

    vec3 N = vec3(uv, w);
    float diff = max(dot(N, L), 0.0);
    float rim = 1.0 - w;
    if (uStyle == 0) {
      float ndl = dot(N, L);
      float lit = smoothstep(0.0, 0.75, ndl);
      float water = textureGrad(uWater, st, gx, gy).r * (1.0 - uReplay);
      float ca = 0.0;
      if (uCloudP.x > 0.001) {
        // 云:云图(大形状)+ 边缘细碎;云厚处纯白,云自己有轻微明暗,云影落在地面,昼夜分界附近带一点暖色
        vec3 q = cloudFrame(p);
        float m = textureGrad(uCloud, vec2(st.x - uCloudP.y / (2.0 * PI), st.y), gx, gy).r;
        float n = uCloudP.w > 0.01 ? cloudEdge(q, max(length(dpu), length(dpv)) / uR) : 0.5;
        float amp = 0.42 * uCloudP.w * smoothstep(0.02, 0.2, m);
        float mm = m + (n - 0.5) * amp;
        float edge = smoothstep(0.10, 0.34, mm);
        float thick = smoothstep(0.2, 0.95, mm);
        vec3 Lt = normalize(uN - uE - dot(uN - uE, p) * p);
        float cs = smoothstep(0.1, 0.45, cloudMacro(normalize(p + Lt * 0.016), 1.5));
        float cl = cloudMacro(normalize(p + Lt * 0.006), 0.5);
        c *= 1.0 - 0.34 * cs * (1.0 - 0.7 * edge) * uCloudP.x;
        float warm = smoothstep(0.0, 0.10, ndl) * (1.0 - smoothstep(0.10, 0.34, ndl));
        float shade = clamp(0.88 + 0.16 * thick + (m - cl) * 0.5, 0.8, 1.06);
        vec3 cc = mix(vec3(0.97, 0.98, 1.0) * shade, vec3(1.0, 0.70, 0.48), warm * 0.55);
        ca = clamp(edge * (0.5 + 0.5 * thick) * (0.92 + 0.08 * rim), 0.0, 0.97) * uCloudP.x;
        c = mix(c, cc, ca);
      }
      // 背光面压暗(最暗约两成),分界线是一条渐变
      c *= 0.2 + 0.82 * lit;
      vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
      // 海面反光:一片柔和的亮光(不是一个刺眼的小白点);云下面没有
      c += vec3(1.0, 0.96, 0.88) * pow(max(dot(N, H), 0.0), 26.0) * 0.16 * water * (1.0 - ca);
      // 大气:只有被照亮的那一侧球边有一圈蓝,背光那边不发光
      float sideL = smoothstep(-0.05, 0.55, ndl);
      c = mix(c, vec3(0.42, 0.66, 1.0), pow(rim, 2.6) * 0.62 * sideL);
    } else if (uStyle == 1) {
      c *= 0.84 + 0.22 * diff;
      c = mix(c, c * vec3(0.70, 0.58, 0.44), pow(rim, 2.0) * 0.6);
      // 暗面排线(铜版画那样的斜线)
      float dark = smoothstep(0.42, 0.12, diff);
      float line = smoothstep(0.35, 0.0, abs(fract((px.x + px.y) / (4.2 * uDpr)) - 0.5) * 2.0 - 0.35);
      c = mix(c, c * vec3(0.66, 0.56, 0.44), dark * line * 0.32);
    } else {
      c *= 0.72 + 0.36 * diff;
      c = mix(c, vec3(0.62, 0.66, 0.72), pow(rim, 3.0) * 0.35);
    }

    if (uGrid > 0.5) {
      float stp = uGridStep;
      float dl = abs(fract(lon / stp + 0.5) - 0.5) * stp;
      float db = abs(fract(lat / stp + 0.5) - 0.5) * stp;
      float fl = max(length(vec2(gx0.x, gy0.x)) * 2.0 * PI, 1e-6);
      float fb = max(length(vec2(gx0.y, gy0.y)) * PI, 1e-6);
      float hw = 0.55 * uDpr;
      float ml = 1.0 - smoothstep(hw - 0.5, hw + 0.7, dl / fl);
      float mb = 1.0 - smoothstep(hw - 0.5, hw + 0.7, db / fb);
      // 高纬度的经线挤在一起:只留 0°、90°、180°,到极点附近也淡掉
      float major = 1.0 - step(0.001, abs(fract(lon / (0.5 * PI) + 0.5) - 0.5));
      ml *= max(major, 1.0 - smoothstep(radians(72.0), radians(80.0), abs(lat))) * (1.0 - smoothstep(radians(82.0), radians(87.0), abs(lat)));
      float eq = 1.0 - smoothstep(hw - 0.5, hw + 0.9, abs(lat) / fb);
      float g = max(max(ml, mb), eq);
      vec3 gc = uStyle == 1 ? vec3(0.30, 0.20, 0.12) : vec3(0.92, 0.95, 1.0);
      float ga = uStyle == 1 ? 0.42 : uStyle == 0 ? 0.2 : 0.3;
      c = mix(c, gc, g * ga * (0.4 + 0.6 * smoothstep(0.0, 0.25, w)));
    }
    col = mix(bg, c, cover);
  }
  if (uStyle == 1) {
    // 墨线外框 + 外面一道细线
    float e1 = abs(r - 1.0) * uR;
    float e2 = abs(r - 1.0 - 6.0 * uDpr / uR) * uR;
    vec3 ink = vec3(0.23, 0.15, 0.09);
    col = mix(col, ink, (1.0 - smoothstep(0.9 * uDpr, 1.8 * uDpr, e1)) * 0.9);
    col = mix(col, ink, (1.0 - smoothstep(0.25 * uDpr, 0.95 * uDpr, e2)) * 0.55);
  } else if (uStyle == 0 && cover > 0.0) {
    // 球的边缘(被照亮的一侧)一条细亮线
    col = mix(col, vec3(0.7, 0.86, 1.0), (1.0 - smoothstep(0.0, 1.3 * uDpr, abs(r - 1.0) * uR)) * 0.6 * smoothstep(-0.15, 0.85, dot(normalize(d), normalize(L.xy))));
  }
  outColor = vec4(col, 1.0);
}`,Ct=48,Y=["terrain","civ","sel","hl","replay","water","slope","cloud"],zt={terrain:"uTerrain",civ:"uCiv",sel:"uSel",hl:"uHlTex",replay:"uReplayTex",water:"uWater",slope:"uSlope",cloud:"uCloud"},j=a=>"data"in a&&"w"in a,Gt=a=>a==="terrain"?{w:1,h:1,data:new Uint8Array([90,96,104,255])}:a==="water"||a==="cloud"?{w:1,h:1,data:new Uint8Array(1),gray:!0}:a==="slope"?{w:1,h:1,data:new Uint8Array([128,128,128,128]),raw:!0}:{w:1,h:1,data:new Uint8Array(4)},lt=a=>{if(j(a))return[a.w,a.h];const t=a;return[t.videoWidth||t.width,t.videoHeight||t.height]};class mt{constructor(t){N(this,"gl");N(this,"prog");N(this,"vao");N(this,"tex",new Map);N(this,"loc",new Map);N(this,"aniso",1);N(this,"lost",!1);this.gl=t;const o=(r,n)=>{const c=t.createShader(r);if(t.shaderSource(c,n),t.compileShader(c),!t.getShaderParameter(c,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(c)??"着色器编译失败");return c},e=t.createProgram();if(t.attachShader(e,o(t.VERTEX_SHADER,It)),t.attachShader(e,o(t.FRAGMENT_SHADER,Dt)),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(e)??"着色器链接失败");this.prog=e,this.vao=t.createVertexArray();const s=t.getExtension("EXT_texture_filter_anisotropic");s&&(this.aniso=Math.min(8,t.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.useProgram(e),Y.forEach((r,n)=>{t.uniform1i(t.getUniformLocation(e,zt[r]),n),this.upload(r,null)})}static create(t){let o=null;try{o=t.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"})}catch{o=null}if(!o)return null;try{return new mt(o)}catch(e){return console.warn("地球仪:WebGL2 初始化失败,改用 CPU 画",e),null}}get maxTextureSize(){return this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE)}u(t){return this.loc.has(t)||this.loc.set(t,this.gl.getUniformLocation(this.prog,t)),this.loc.get(t)}upload(t,o){const e=this.gl,s=performance.now();(!o||!lt(o)[0]||!lt(o)[1])&&(o=Gt(t));const[r,n]=lt(o);let c=this.tex.get(t);const u=j(o)&&!!o.gray,f=j(o)&&!!o.raw,l=u?e.R8:e.RGBA8;if(c&&c.fmt!==l&&(e.deleteTexture(c.t),this.tex.delete(t),c=void 0),!c||c.w!==r||c.h!==n){c&&e.deleteTexture(c.t);const h=e.createTexture();e.activeTexture(e.TEXTURE0+Y.indexOf(t)),e.bindTexture(e.TEXTURE_2D,h);const d=Math.floor(Math.log2(Math.max(r,n)))+1;e.texStorage2D(e.TEXTURE_2D,d,l,r,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),this.aniso>1&&e.texParameterf(e.TEXTURE_2D,34046,this.aniso),c={t:h,w:r,h:n,fmt:l},this.tex.set(t,c)}if(e.activeTexture(e.TEXTURE0+Y.indexOf(t)),e.bindTexture(e.TEXTURE_2D,c.t),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!u&&!f),j(o)){const h=o.data instanceof Uint8Array?o.data:new Uint8Array(o.data.buffer,o.data.byteOffset,o.data.byteLength);e.texSubImage2D(e.TEXTURE_2D,0,0,0,r,n,u?e.RED:e.RGBA,e.UNSIGNED_BYTE,h)}else e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,o);return e.generateMipmap(e.TEXTURE_2D),performance.now()-s}size(t){const o=this.tex.get(t);return o?[o.w,o.h]:[0,0]}render(t,o,e,s){const r=this.gl;if(this.lost||r.isContextLost())return;const{c:n,e:c,n:u}=Z(t.lon,t.lat);r.viewport(0,0,o.w,o.h),r.useProgram(this.prog),r.bindVertexArray(this.vao),Y.forEach((P,b)=>{r.activeTexture(r.TEXTURE0+b),r.bindTexture(r.TEXTURE_2D,this.tex.get(P).t)}),r.uniform2f(this.u("uSize"),o.w,o.h),r.uniform2f(this.u("uCenter"),o.cx,o.cy),r.uniform1f(this.u("uR"),o.R),r.uniform1f(this.u("uDpr"),e),r.uniform3f(this.u("uC"),n[0],n[1],n[2]),r.uniform3f(this.u("uE"),c[0],c[1],c[2]),r.uniform3f(this.u("uN"),u[0],u[1],u[2]),r.uniform1i(this.u("uStyle"),s.style==="realistic"?0:s.style==="fantasy"?1:2),r.uniform1f(this.u("uGrid"),s.graticule?1:0),r.uniform1f(this.u("uGridStep"),(s.graticule||30)*p/180),r.uniform1f(this.u("uHl"),s.hl),r.uniform1f(this.u("uReplay"),s.replay),r.uniform1f(this.u("uRelief"),s.relief&&s.style==="realistic"?1:0);const f=s.weights??Et();r.uniform4f(this.u("uReliefW"),f.detail,f.macro,f.sea,f.shadow),r.uniform1f(this.u("uReliefCool"),f.cool);const l=s.clouds&&s.style==="realistic"?s.clouds:null;r.uniform4f(this.u("uCloudP"),l?l.opacity:0,l?l.rot:0,l?l.t:0,l?l.detail:1),r.uniform1f(this.u("uAniso"),Ct);const[h,d]=this.size("terrain");r.uniform2f(this.u("uTexSize"),h,d),r.drawArrays(r.TRIANGLES,0,3)}dispose(){var o;const t=this.gl;for(const e of this.tex.values())t.deleteTexture(e.t);this.tex.clear(),t.deleteProgram(this.prog),t.deleteVertexArray(this.vao),(o=t.getExtension("WEBGL_lose_context"))==null||o.loseContext()}}const Ut=a=>[parseInt(a.slice(1,3),16),parseInt(a.slice(3,5),16),parseInt(a.slice(5,7),16)];function jt(a,t,o,e,s,r,n=0){const{w:c,h:u,data:f}=a,l=s.style==="realistic",h=1.3*e,{c:d,e:P,n:b}=Z(t.lon,t.lat),$=Ut(At[s.style]),J=s.style==="fantasy"?[0,0,0]:s.style==="realistic"?[72,132,255]:[26,30,38],ft=r.terrain,vt=[r.civ,r.sel].filter(i=>!!i&&i.w>1),pt=s.replay>0&&r.replay&&r.replay.w>1?r.replay:null,w=[-.4575,.5083,.7295],yt=Math.hypot(w[0],w[1]),V=(i,D,v)=>{const E=X((v-i)/(D-i),0,1);return E*E*(3-2*E)},y=[0,0,0],Q=(i,D,v,E)=>{const C=D*i.w-.5,x=X(v*i.h-.5,0,i.h-1);if(!E){const g=(Math.round(C)%i.w+i.w)%i.w|0,U=((Math.round(x)|0)*i.w+g)*4;return y[0]=i.data[U],y[1]=i.data[U+1],y[2]=i.data[U+2],i.data[U+3]/255}const B=Math.floor(C),M=Math.floor(x),L=C-B,O=x-M,z=(B%i.w+i.w)%i.w,F=(z+1)%i.w,T=Math.min(i.h-1,M+1),S=(M*i.w+z)*4,G=(M*i.w+F)*4,tt=(T*i.w+z)*4,et=(T*i.w+F)*4;for(let g=0;g<3;g++){const K=i.data[S+g]*(1-L)+i.data[G+g]*L,U=i.data[tt+g]*(1-L)+i.data[et+g]*L;y[g]=K*(1-O)+U*O}return 1};for(let i=n;i<n+u;i++)for(let D=0;D<c;D++){const v=((i-n)*c+D)*4,E=(D+.5-o.cx)/o.R,C=(o.cy-i-.5)/o.R,x=Math.sqrt(E*E+C*C),B=l?V(-.15,.85,x>1e-9?(E*w[0]+C*w[1])/(x*yt):0):0;let M=$[0],L=$[1],O=$[2];if(x>1&&s.style!=="fantasy"){const m=l?(Math.exp(-(x-1)*38)*.5+Math.exp(-(x-1)*13)*.1)*B:Math.exp(-(x-1)*18);M+=J[0]*m,L+=J[1]*m,O+=J[2]*m}const z=X((1-x)*o.R+.5,0,1);if(z<=0){f[v]=M,f[v+1]=L,f[v+2]=O,f[v+3]=255;continue}const F=x>.9995?.9995/x:1,T=E*F,S=C*F,G=Math.sqrt(Math.max(0,1-T*T-S*S)),tt=T*P[0]+S*b[0]+G*d[0],et=T*P[1]+S*b[1]+G*d[1],g=T*P[2]+S*b[2]+G*d[2],K=Math.atan2(et,tt),U=Math.asin(X(g,-1,1)),ot=(K+p)/q,at=(R-U)/p;let _=90,A=96,I=104;ft&&(Q(ft,ot,at,!0),[_,A,I]=y);for(const m of vt){const W=Q(m,ot,at,!1);W>0&&(_=_*(1-W)+y[0]*W,A=A*(1-W)+y[1]*W,I=I*(1-W)+y[2]*W)}pt&&(Q(pt,ot,at,!1),_+=(y[0]-_)*s.replay,A+=(y[1]-A)*s.replay,I+=(y[2]-I)*s.replay);const ht=Math.max(0,T*w[0]+S*w[1]+G*w[2]),rt=1-G;let H;const dt=T*w[0]+S*w[1]+G*w[2];if(l?H=.2+.82*V(0,.75,dt):s.style==="fantasy"?H=(.84+.22*ht)*(1-.35*rt*rt):H=.72+.36*ht,_*=H,A*=H,I*=H,l){const m=Math.pow(rt,2.6)*.62*V(-.05,.55,dt);_+=(107-_)*m,A+=(168-A)*m,I+=(255-I)*m}let st=M+(_-M)*z,ct=L+(A-L)*z,nt=O+(I-O)*z;if(l){const m=V(0,1,1-Math.abs(x-1)*o.R/h)*.6*B;st+=(179-st)*m,ct+=(219-ct)*m,nt+=(255-nt)*m}f[v]=st,f[v+1]=ct,f[v+2]=nt,f[v+3]=255}}export{mt as G,xt as a,Pt as b,it as c,Rt as d,Kt as e,At as f,Z as g,Ot as h,qt as i,kt as j,Ht as k,Lt as l,Yt as m,Vt as n,Ft as p,jt as r,ut as s,Wt as w,Bt as z};

/*! 文明与地图 v1.8.0 | Copyright (C) 2026 guaner-334 | AGPL-3.0-only | https://github.com/guaner-334/civ-atlas */import{l as se}from"./layerLook-DwaPP8R6.js";import{f as H,C as K,t as ye}from"./pluginStore-Dn97cAG0.js";const ge={"host.info":[],log:[],"world.info":["world.read@1"],"world.cells":["world.read@1"],"world.neighbors":["world.read@1"],"world.rivers":["world.read@1"],"world.legend":["world.read@1"],"world.plates":["world.read@1"],"history.span":["history.read@1"],"history.at":["history.read@1"],"history.polities":["history.read@1"],"history.settlements":["history.read@1"],"history.routes":["history.read@1"],"history.places":["history.read@1"],"history.cultures":["history.read@1"],"history.faiths":["history.read@1"],"history.regions":["history.read@1"],"history.people":["history.read@1"],"history.events":["history.read@1"],"history.dynasties":["history.read@1"],"history.treaties":["history.read@1"],"history.zones":["history.read@1"],"history.relations":["history.read@1"],"history.trade":["history.read@1"],"history.migrations":["history.read@1"],"history.regionStats":["history.read@1"],"author.marks":["author.read@1"],"author.names":["author.read@1"],"author.characters":["author.read@1"],"author.interventions":["author.read@1"],"author.notes":["author.read@1"],"author.terrain":["author.read@1"],"author.apply":["author.write@1"],"view.get":["view.read@1"],"view.seek":["view.control@1"],"view.fly":["view.control@1"],"view.highlight":["view.control@1"],"view.unhighlight":["view.control@1"],"pick.cell":["input.pick@1"],"pick.cells":["input.pick@1"],"pick.box":["input.pick@1"],"panel.set":["ui.panel@1"],"panel.clear":["ui.panel@1"],"layer.cells":["layer.cells@1"],"layer.regions":["layer.regions@1"],"layer.marks":["layer.marks@1"],"layer.remove":["layer.cells@1","layer.regions@1","layer.marks@1"],"store.local.get":["store.local@1"],"store.local.set":["store.local@1"],"store.local.clear":["store.local@1"],"store.world.get":["store.world@1"],"store.world.set":["store.world@1"],"store.world.clear":["store.world@1"],"file.save":["file.save@1"],"file.open":["file.open@1"]},Ve={"view.year":"view.read@1","view.select":"view.read@1","panel.action":"ui.panel@1"},he=32;function Ge(e,n){const t=new Set,u=(l,r)=>{if(l===void 0&&r==="optional")return[];if(!Array.isArray(l))return`${r} 要是数组`;for(const a of l){if(typeof a!="string"||!ye.test(a))return`${r} 里的 ${String(a).slice(0,64)} 不是「名字@版本」`;if(t.has(a))return`${a} 写了两遍`;t.add(a)}return t.size>he?"要的能力太多":l},i=u(e,"requires");if(typeof i=="string")return{ok:!1,kind:"broken",text:i};const f=u(n,"optional");if(typeof f=="string")return{ok:!1,kind:"broken",text:f};for(const l of i){if(H.has(l))continue;const r=Object.prototype.hasOwnProperty.call(K,l)?K[l]:void 0;return(r==null?void 0:r.removed)!==void 0?{ok:!1,kind:"newer",text:`用的实验接口「${r.label}」，网站已经改掉了，要等作者出新版`}:{ok:!1,kind:"newer",text:`要更新网站才能用:插件要的 ${l} 这一版网站还没有`}}return{ok:!0,requires:i,optional:f.filter(l=>H.has(l))}}class le extends Error{constructor(n,t){super(t),this.code=n,this.name="PluginApiError"}}const c=e=>{throw new le("bad-args",e)},E=e=>{throw new le("limit",e)},N=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)&&!ArrayBuffer.isView(e);function D(e){return e==null?{}:N(e)?e:c("参数要是一个对象")}function w(e,n,t=-1/0,u=1/0){return typeof e!="number"||!Number.isFinite(e)?c(`${n} 要是数`):e<t||e>u?c(`${n} 要在 ${t} 到 ${u} 之间`):e}function ae(e,n,t,u){const i=w(e,n,t,u);return Number.isInteger(i)?i:c(`${n} 要是整数`)}const $e=(e,n,t,u)=>e===void 0?void 0:w(e,n,t,u),X=(e,n,t,u)=>e===void 0?void 0:ae(e,n,t,u),me=/[\u0000-\u0008\u000b-\u001f\u007f‪-‮⁦-⁩]/g;function ce(e,n){const t=e.replace(me,"");return n?t.replace(/\r\n?/g,`
`):t.replace(/[\r\n]+/g," ")}function R(e,n,t,u=!1){if(typeof e!="string")return c(`${n} 要是字`);const i=ce(e,u);return i.length>t?E(`${n} 最多 ${t} 个字`):i}const be=(e,n,t)=>e===void 0?void 0:R(e,n,t),F=/^#[0-9a-fA-F]{6}$/;function Y(e,n){return typeof e=="string"&&F.test(e)?e.toLowerCase():c(`${n} 要写成 #rrggbb`)}const ve=/^[A-Za-z0-9_-]{1,32}$/;function P(e,n){return typeof e=="string"&&ve.test(e)?e:c(`${n} 只能有字母、数字、- 和 _,最长 32`)}function M(e,n,t){return Array.isArray(e)?e.length>t?E(`${n} 最多 ${t} 项`):e:c(`${n} 要是数组`)}function j(e,n,t){if(ArrayBuffer.isView(e)&&!(e instanceof DataView)){if(e instanceof BigInt64Array||e instanceof BigUint64Array)return c(`${n} 不能是 BigInt 数组`);const i=e;return i.length>t?E(`${n} 最多 ${t} 个`):i}const u=M(e,n,t);for(let i=0;i<u.length;i++)typeof u[i]!="number"&&c(`${n}[${i}] 要是数`);return u}function ke(e,n,t,u){const i=j(e,n,u),f=new Int32Array(i.length);for(let l=0;l<i.length;l++){const r=i[l];(!Number.isInteger(r)||r<0||r>=t)&&c(`${n}[${l}] 不是地块编号`),f[l]=r}return f}const C=2e3,T=2e4,z=500,W=20,Ae=100,Z=4,J=2e4,A=80,q=2e3,Me=200,we=8,Ee=16,_e=200,Se=/^(polity|settlement|region):[A-Za-z0-9#/_-]{1,56}$/,Ne=1e6,ue=e=>e.max??(e.multiline?q:Me);function Q(e,n){return N(e)?(e.key!==void 0&&e.year!==void 0&&c(`${n} 的 key 和 year 只给一个`),e.year!==void 0?{year:ae(e.year,`${n}.year`,0,Ne)}:typeof e.key=="string"&&Se.test(e.key)?{key:e.key}:c(`${n}.key 要是国、城、州的稳定键`)):c(`${n} 要写成 { key } 或 { year }`)}function He(e){let n=0,t=0,u=0;const i=g=>(u+=g.length,u>J?E(`面板的表格格子、列表、选项一共最多 ${J} 个`):g),f=new Set,l=(g,h,$=T,b=!1)=>{const s=R(g,h,$,b);return t+=s.length,t>T&&E(`面板的字一共最多 ${T} 个`),s},r=(g,h,$=A)=>g===void 0?void 0:l(g,h,$),a=(g,h)=>{const $=P(g,h);return f.has($)&&c(`${h} 和别的控件重了`),f.add($),$},p=(g,h,$)=>{const b=i(M(g,h,z));return b.length!==$&&c(`${h} 要和行一样多(${$} 项)`),b.map((s,_)=>s===null?null:Q(s,`${h}[${_}]`))},O=(g,h,$)=>{const b=g.id===void 0?void 0:a(g.id,`${h}.id`),s=g.to===void 0?void 0:p(g.to,`${h}.to`,$);return{...b!==void 0?{id:b}:{},...s?{to:s}:{}}},S=(g,h)=>{if(!N(g))return c(`${h} 要是字或 { text, id?, to? }`);const $=l(g.text,`${h}.text`,A);$||c(`${h}.text 不能是空的`);const b=g.id===void 0?void 0:a(g.id,`${h}.id`),s=g.to===void 0?void 0:Q(g.to,`${h}.to`);return b===void 0&&s===void 0&&c(`${h} 要给 id 或 to`),{text:$,...b!==void 0?{id:b}:{},...s?{to:s}:{}}},v=(g,h,$,b=!1)=>($>Z&&E(`面板最多套 ${Z} 层`),M(g,h,C).map((s,_)=>{const o=`${h}[${_}]`;if(++n>C&&E(`面板最多 ${C} 个节点`),!N(s))return c(`${o} 要是对象`);switch(s.type){case"heading":return{type:"heading",text:l(s.text,`${o}.text`,A)};case"text":return Array.isArray(s.text)?{type:"text",text:i(M(s.text,`${o}.text`,_e)).map((d,y)=>typeof d=="string"?l(d,`${o}.text[${y}]`,T,!0):S(d,`${o}.text[${y}]`))}:{type:"text",text:l(s.text,`${o}.text`,T,!0)};case"number":{const d=r(s.unit,`${o}.unit`,16);return{type:"number",label:l(s.label,`${o}.label`,A),value:w(s.value,`${o}.value`),...d!==void 0?{unit:d}:{}}}case"table":{const d=i(M(s.columns,`${o}.columns`,W)).map((m,k)=>l(m,`${o}.columns[${k}]`,A)),y=i(M(s.rows,`${o}.rows`,z)).map((m,k)=>i(M(m,`${o}.rows[${k}]`,W)).map((L,I)=>typeof L=="number"?w(L,`${o}.rows[${k}][${I}]`):l(L,`${o}.rows[${k}][${I}]`,A)));return{type:"table",columns:d,rows:y,...O(s,o,y.length)}}case"list":{const d=i(M(s.items,`${o}.items`,z)).map((y,m)=>l(y,`${o}.items[${m}]`,A));return{type:"list",items:d,...O(s,o,d.length)}}case"button":return{type:"button",id:a(s.id,`${o}.id`),label:l(s.label,`${o}.label`,A),...s.disabled===!0?{disabled:!0}:{}};case"select":{const d=i(M(s.options,`${o}.options`,Ae)).map((m,k)=>N(m)?{value:P(m.value,`${o}.options[${k}].value`),label:l(m.label,`${o}.options[${k}].label`,A)}:c(`${o}.options[${k}] 要是对象`));d.length||c(`${o}.options 至少一项`);const y=s.value===void 0?void 0:P(s.value,`${o}.value`);return y!==void 0&&!d.some(m=>m.value===y)&&c(`${o}.value 不在 options 里`),{type:"select",id:a(s.id,`${o}.id`),label:l(s.label,`${o}.label`,A),options:d,...y!==void 0?{value:y}:{}}}case"slider":{const d=w(s.min,`${o}.min`),y=w(s.max,`${o}.max`);d<y||c(`${o}.min 要小于 max`);const m=$e(s.step,`${o}.step`,0,y-d);return m===0&&c(`${o}.step 要大于 0`),{type:"slider",id:a(s.id,`${o}.id`),label:l(s.label,`${o}.label`,A),min:d,max:y,...m!==void 0?{step:m}:{},value:w(s.value,`${o}.value`,d,y)}}case"toggle":return typeof s.value!="boolean"&&c(`${o}.value 要是 true 或 false`),{type:"toggle",id:a(s.id,`${o}.id`),label:l(s.label,`${o}.label`,A),value:s.value};case"input":{s.multiline!==void 0&&typeof s.multiline!="boolean"&&c(`${o}.multiline 要是 true 或 false`);const d=s.multiline===!0,y=X(s.max,`${o}.max`,1,1/0);y!==void 0&&y>q&&E(`${o}.max 最多 ${q}`);const m={type:"input",id:a(s.id,`${o}.id`),label:l(s.label,`${o}.label`,A),...y!==void 0?{max:y}:{},...d?{multiline:d}:{}},k=s.value===void 0?void 0:l(s.value,`${o}.value`,ue(m),d),L=r(s.placeholder,`${o}.placeholder`);return{...m,...k!==void 0?{value:k}:{},...L!==void 0?{placeholder:L}:{}}}case"color":return{type:"color",id:a(s.id,`${o}.id`),label:l(s.label,`${o}.label`,A),value:Y(s.value,`${o}.value`)};case"tabs":{b&&c(`${o} 页签里不能再放页签`);const d=s.id===void 0?void 0:a(s.id,`${o}.id`),y=M(s.tabs,`${o}.tabs`,we).map((k,L)=>{const I=`${o}.tabs[${L}]`;if(!N(k))return c(`${I} 要写成 { title, children }`);const G=l(k.title,`${I}.title`,Ee);return G||c(`${I}.title 不能是空的`),{title:G,children:v(k.children,`${I}.children`,$+1,!0)}});y.length||c(`${o}.tabs 至少一页`);const m=X(s.value,`${o}.value`,0,y.length-1);return{type:"tabs",...d!==void 0?{id:d}:{},...m!==void 0?{value:m}:{},tabs:y}}case"legend":return{type:"legend",items:i(M(s.items,`${o}.items`,32)).map((d,y)=>N(d)?{color:Y(d.color,`${o}.items[${y}].color`),label:l(d.label,`${o}.items[${y}].label`,A)}:c(`${o}.items[${y}] 要是对象`))};case"divider":return{type:"divider"};case"progress":{const d=r(s.label,`${o}.label`);return{type:"progress",value:w(s.value,`${o}.value`,0,1),...d!==void 0?{label:d}:{}}}case"group":{const d=r(s.title,`${o}.title`);return{type:"group",...d!==void 0?{title:d}:{},children:v(s.children,`${o}.children`,$+1,b)}}default:return c(`${o}.type 不认得:${String(s.type).slice(0,20)}`)}}));return v(e,"nodes",1)}function Ke(e,n,t){const u=l=>{for(const r of l){if("id"in r&&r.id===n)return r;const a=r.type==="group"?u(r.children):r.type==="tabs"?u(r.tabs.flatMap(p=>p.children)):null;if(a)return a;if(r.type==="text"&&typeof r.text!="string"&&r.text.some(p=>typeof p!="string"&&p.id===n))return{type:"link"}}return null},i=u(e);if(!i)return null;const f=l=>typeof t=="number"&&Number.isInteger(t)&&t>=0&&t<l?{id:n,value:t}:null;if(i.type==="button")return i.disabled?null:{id:n};if(i.type==="link")return{id:n};if(i.type==="toggle")return typeof t=="boolean"?{id:n,value:t}:null;if(i.type==="select")return typeof t=="string"&&i.options.some(l=>l.value===t)?{id:n,value:t}:null;if(i.type==="slider")return typeof t=="number"&&t>=i.min&&t<=i.max?{id:n,value:t}:null;if(i.type==="input"){if(typeof t!="string")return null;const l=ce(t,i.multiline===!0);return l.length<=ue(i)?{id:n,value:l}:null}return i.type==="color"?typeof t=="string"&&F.test(t)?{id:n,value:t.toLowerCase()}:null:i.type==="table"?f(i.rows.length):i.type==="list"?f(i.items.length):i.type==="tabs"?f(i.tabs.length):null}const Ye=8,Oe=5e3,We=2e4,Le=40,x=2e5,U=40,fe=(e,n)=>e==="limit"?E(n):c(n);function Ze(e,n){const t=D(e),u={kind:"cells",id:P(t.id,"id"),title:R(t.title,"title",U),values:new Float32Array(n)},i=j(t.values,"values",n);i.length!==n&&c(`values 要有 ${n} 个(每个地块一个)`);for(let f=0;f<n;f++)u.values[f]=Number.isFinite(i[f])?i[f]:NaN;return se(t,u,fe),u}const ee=35e5;function Je(e,n,t){const u=D(e),i={kind:"regions",id:P(u.id,"id"),title:R(u.title,"title",U),years:[],values:new Float32Array(0)},f=j(u.years,"years",Math.floor(t)+1);f.length||c("years 至少一个");for(let a=0;a<f.length;a++){const p=f[a];(!Number.isInteger(p)||p<0||p>t||a>0&&!(p>f[a-1]))&&c(`years[${a}] 不对:要是整数、从小到大、在 0 到 ${Math.floor(t)} 之间`),i.years.push(p)}const l=f.length*n;l*4>ee&&E(`交得太多:${f.length} 份 × ${n} 个州 × 4 字节 = ${(l*4/1e6).toFixed(1)} MB,一个图层最多 ${ee/1e6} MB。把间隔调大`);const r=j(u.values,"values",l);r.length!==l&&c(`values 要有 ${l} 个(${f.length} 份 × ${n} 个州)`),i.values=new Float32Array(l);for(let a=0;a<l;a++)i.values[a]=Number.isFinite(r[a])?r[a]:NaN;return se(u,i,fe),i}const te=["red","orange","green","blue","purple","teal","black","white"],ne=["castle","harbor","camp","shrine","ruin","lighthouse","bridge","volcano","battle","flag","danger","star","circle","square","triangle","diamond"],Ie=1,Pe=8,re=65535;function Te(e,n){if(e===void 0)return;if(!N(e))return c(`${n} 要是对象`);const t={};return e.color!==void 0&&(t.color=te.includes(e.color)?e.color:typeof e.color=="string"&&F.test(e.color)?e.color.toLowerCase():c(`${n}.color 只能是 ${te.join("、")},或写成 #rrggbb`)),e.line!==void 0&&(t.line=e.line==="solid"||e.line==="dashed"?e.line:c(`${n}.line 只能是 solid、dashed`)),e.size!==void 0&&(t.size=e.size==="s"||e.size==="m"||e.size==="l"?e.size:c(`${n}.size 只能是 s、m、l`)),e.width!==void 0&&(t.width=w(e.width,`${n}.width`,Ie,Pe)),e.arrow!==void 0&&(t.arrow=e.arrow==="end"||e.arrow==="both"?e.arrow:c(`${n}.arrow 只能是 end、both`)),e.icon!==void 0&&(t.icon=ne.includes(e.icon)?e.icon:c(`${n}.icon 只能是 ${ne.join("、")}`)),t}function Qe(e,n){const t=D(e),u={kind:"marks",id:P(t.id,"id"),title:R(t.title,"title",U),items:[]};let i=x;const f=l=>{i-=l,i<0&&E(`一个标注图层的地块和点一共最多 ${x} 个`)};for(const[l,r]of M(t.items,"items",Oe).entries()){const a=`items[${l}]`;N(r)||c(`${a} 要是对象`);const p=r,O=p.kind;O!=="point"&&O!=="label"&&O!=="line"&&O!=="area"&&c(`${a}.kind 只能是 point、label、line、area`);const S=O,v={kind:S};if(p.cells!==void 0&&p.points!==void 0&&c(`${a} 的 cells 和 points 只给一个`),p.cells!==void 0)v.cells=ke(p.cells,`${a}.cells`,n.cells,i),f(v.cells.length);else if(p.points!==void 0){S==="area"&&c(`${a} 圈地块只认 cells`);const _=j(p.points,`${a}.points`,2*i);_.length%2&&c(`${a}.points 要成对(x, y)`),v.points=new Float32Array(_.length);for(let o=0;o<_.length;o+=2){const d=w(_[o],`${a}.points[${o}]`),y=w(_[o+1],`${a}.points[${o+1}]`,0,n.height);v.points[o]=(d%n.width+n.width)%n.width,v.points[o+1]=y}f(_.length/2)}else c(`${a} 要给 cells 或 points`);const g=v.cells?v.cells.length:v.points.length/2;(S==="point"||S==="label")&&g!==1&&c(`${a} 是一个点,只能给一个位置`),S==="line"&&g<2&&c(`${a} 是线,至少两个位置`),S==="area"&&g<1&&c(`${a} 至少圈一个地块`);const h=be(p.text,`${a}.text`,Le);S==="label"&&!h&&c(`${a} 是文字标注,要有 text`),h!==void 0&&(v.text=h);const $=Te(p.style,`${a}.style`);$&&(v.style=$);const b=X(p.from,`${a}.from`,0,re),s=X(p.to,`${a}.to`,b??0,re);b!==void 0&&(v.from=b),s!==void 0&&(v.to=s),u.items.push(v)}return u}const V=1,xe="allow-scripts";function je(e){return["default-src 'none'",`script-src ${e}`,"worker-src blob:","connect-src 'none'","img-src 'none'","style-src 'none'","font-src 'none'","media-src 'none'","object-src 'none'","frame-src 'none'","child-src 'none'","form-action 'none'","base-uri 'none'","manifest-src 'none'"].join("; ")}const Re=`(function () {
  var O = '*', w = null, started = false;
  function up(m) { parent.postMessage(m, O); }
  function fail(e) { up({ from: 'boot', kind: 'error', message: String((e && e.message) || e) }); }
  addEventListener('message', function (e) {
    if (e.source !== parent) return;
    var m = e.data;
    if (!m || typeof m !== 'object') return;
    if (m.kind === 'start' && !started && typeof m.code === 'string') {
      started = true;
      if (e.origin && e.origin !== 'null') O = e.origin;
      try { w = new Worker(URL.createObjectURL(new Blob([m.code], { type: 'text/javascript' }))); } catch (err) { fail(err); return; }
      w.onmessage = function (ev) { try { up({ from: 'plugin', data: ev.data }); } catch (err) { fail(err); } };
      w.onerror = function (ev) { fail(ev.message || 'error'); };
      w.onmessageerror = function () { fail('messageerror'); };
    } else if (m.kind === 'to' && w) {
      try { w.postMessage(m.data, Array.isArray(m.t) ? m.t : []); } catch (err) { fail(err); }
    } else if (m.kind === 'stop' && w) {
      w.terminate();
      w = null;
    }
  });
  up({ from: 'boot', kind: 'ready' });
})();`,Xe="sha256-Yjga12ibMNQ4zGZqbgBfdoSXcH8w8ob4UyQzoME42qk=",et=`<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="${je(`'${Xe}'`)}"></head><body><script>${Re}<\/script></body></html>`,Ce=`(() => {
  const post = self.postMessage.bind(self);
  const V = ${V};
  const METHODS = ${JSON.stringify(Object.keys(ge))};
  let onCall = null;
  let onMessage = null;
  let booting = true;
  let seq = 0;
  const waiting = new Map();
  const listeners = new Map();
  queueMicrotask(() => { booting = false; });
  const send = (m) => (booting ? queueMicrotask(() => post(m)) : post(m));
  try { delete self.Worker; } catch (e) {}
  const fail = (id, err) => post({ v: V, kind: 'reply', id, ok: false, error: String((err && err.message) || err) });
  const request = (call, args) => new Promise((resolve, reject) => {
    const id = ++seq;
    const m = { v: V, kind: 'req', id, call: String(call), args };
    const go = () => {
      try { post(m); waiting.set(id, { resolve, reject }); } catch (err) {
        const e = new Error('args cannot be sent: ' + String((err && err.message) || err));
        e.code = 'bad-args';
        reject(e);
      }
    };
    if (booting) queueMicrotask(go); else go();
  });
  const text = (x) => {
    if (typeof x === 'string') return x;
    try { const j = JSON.stringify(x); return j === undefined ? String(x) : j; } catch (e) { return String(x); }
  };
  const api = {
    protocol: V,
    onCall(fn) { onCall = typeof fn === 'function' ? fn : null; },
    onMessage(fn) { onMessage = typeof fn === 'function' ? fn : null; },
    post(data) { send({ v: V, kind: 'post', data }); },
    request,
    on(name, fn) {
      if (typeof fn !== 'function') return () => {};
      let set = listeners.get(name);
      if (!set) listeners.set(name, (set = new Set()));
      set.add(fn);
      return () => { set.delete(fn); };
    },
    log(...parts) { request('log', { text: parts.map(text).join(' ') }).catch(() => {}); },
  };
  for (const name of METHODS) {
    if (name === 'log') continue;
    const path = name.split('.');
    let o = api;
    for (let i = 0; i < path.length - 1; i++) o = o[path[i]] || (o[path[i]] = {});
    o[path[path.length - 1]] = (args) => request(name, args);
  }
  const freeze = (o) => { for (const k of Object.keys(o)) if (o[k] && typeof o[k] === 'object') freeze(o[k]); return Object.freeze(o); };
  Object.defineProperty(self, 'civAtlas', { enumerable: true, value: freeze(api) });
  self.addEventListener('unhandledrejection', (e) => {
    const r = e.reason;
    const t = r && typeof r === 'object' && typeof r.message === 'string' ? (r.name || 'Error') + ': ' + r.message : text(r);
    request('log', { text: 'Uncaught (in promise) ' + t, level: 'error' }).catch(() => {});
  });
  self.addEventListener('message', (e) => {
    const m = e.data;
    if (!m || m.v !== V) return;
    if (m.kind === 'ping') post({ v: V, kind: 'pong', id: m.id });
    else if (m.kind === 'post') { if (onMessage) onMessage(m.data); }
    else if (m.kind === 'call') {
      Promise.resolve()
        .then(() => { if (!onCall) throw new Error('plugin has no onCall handler'); return onCall(m.data); })
        .then((data) => post({ v: V, kind: 'reply', id: m.id, ok: true, data }))
        .catch((err) => fail(m.id, err));
    } else if (m.kind === 'res') {
      const w = waiting.get(m.id);
      if (!w) return;
      waiting.delete(m.id);
      if (m.ok) { w.resolve(m.data); return; }
      const er = m.error || {};
      const err = new Error(String(er.text || er.code || 'error'));
      err.code = String(er.code || 'failed');
      w.reject(err);
    } else if (m.kind === 'event') {
      const set = listeners.get(m.name);
      if (set) for (const fn of [...set]) fn(m.data);
    }
  });
})();`,ze=`postMessage({ v: ${V}, kind: 'hello' });`;function tt(e){return`${Ce}
${e}
;${ze}
`}const oe=500,de=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),B=e=>Number.isSafeInteger(e)&&e>0,pe=e=>e.length>oe?e.slice(0,oe):e,Be=/^[a-z][a-zA-Z0-9]{0,31}(\.[a-z][a-zA-Z0-9]{0,31}){0,3}$/;function nt(e){if(!de(e))return null;if(e.from==="boot")return e.kind==="ready"?{from:"boot",kind:"ready"}:e.kind==="error"?{from:"boot",kind:"error",message:pe(typeof e.message=="string"?e.message:"")}:null;if(e.from!=="plugin")return null;const n=qe(e.data);return n?{from:"plugin",msg:n}:null}function qe(e){if(!de(e)||e.v!==V)return null;switch(e.kind){case"hello":return{kind:"hello"};case"pong":return B(e.id)?{kind:"pong",id:e.id}:null;case"reply":return B(e.id)?e.ok===!0?{kind:"reply",id:e.id,ok:!0,data:e.data}:e.ok===!1?{kind:"reply",id:e.id,ok:!1,error:pe(typeof e.error=="string"?e.error:"")}:null:null;case"post":return{kind:"post",data:e.data};case"req":return B(e.id)&&typeof e.call=="string"&&Be.test(e.call)?{kind:"req",id:e.id,call:e.call,args:e.args}:null;default:return null}}const rt=500,ot=4*1024*1024,De=/^(0|[1-9]\d*)$/,ie=1e6;function it(e,n){let t=0,u=0;const i=new Set,f=[e],l=()=>ie-u-f.length;for(;f.length;){const r=f.pop();if(++u>ie)return 1/0;if(typeof r=="string")t+=8+2*r.length;else if(r===null||typeof r!="object")t+=8;else{if(i.has(r))continue;if(i.add(r),ArrayBuffer.isView(r))f.push(r.buffer);else if(r instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&r instanceof SharedArrayBuffer)t+=r.byteLength;else if(typeof Blob<"u"&&r instanceof Blob)t+=r.size;else if(Array.isArray(r)){if(r.length>l())return 1/0;const a=Object.keys(r);if(a.length>l())return 1/0;t+=8;for(const p of a)De.test(p)||(t+=8+2*p.length),f.push(r[p])}else if(r instanceof Map){if(r.size*2>l())return 1/0;for(const[a,p]of r)f.push(a,p)}else if(r instanceof Set){if(r.size>l())return 1/0;for(const a of r)f.push(a)}else if(r instanceof Error)t+=8+2*(String(r.name).length+String(r.message).length+String(r.stack??"").length),"cause"in r&&f.push(r.cause);else if(r instanceof RegExp)t+=8+2*r.source.length;else if(r instanceof String)t+=8+2*r.length;else if(r instanceof Date||r instanceof Number||r instanceof Boolean)t+=8;else{if(Object.getPrototypeOf(r)!==Object.prototype&&Object.getPrototypeOf(r)!==null)return 1/0;{const a=Object.keys(r);if(a.length>l())return 1/0;for(const p of a)t+=8+2*p.length,f.push(r[p])}}}if(t>n)return t}return t}export{ue as A,et as F,Ye as L,rt as M,le as P,xe as S,D as a,c as b,it as c,ae as d,X as e,ot as f,V as g,ke as h,N as i,Ge as j,ge as k,M as l,P as m,w as n,E as o,Qe as p,Je as q,nt as r,Ze as s,He as t,We as u,be as v,tt as w,Ve as x,Ke as y,R as z};

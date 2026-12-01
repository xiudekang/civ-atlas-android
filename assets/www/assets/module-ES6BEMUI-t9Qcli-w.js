/*! 文明与地图 v1.8.0 | Copyright (C) 2026 guaner-334 | AGPL-3.0-only | https://github.com/guaner-334/civ-atlas */var be=Object.defineProperty;var xe=(e,t,r)=>t in e?be(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var v=(e,t,r)=>xe(e,typeof t!="symbol"?t+"":t,r);var b={JS_EVAL_TYPE_GLOBAL:0,JS_EVAL_TYPE_MODULE:1,JS_EVAL_FLAG_STRICT:8,JS_EVAL_FLAG_STRIP:16,JS_EVAL_FLAG_COMPILE_ONLY:32,JS_EVAL_FLAG_BACKTRACE_BARRIER:64},G={BaseObjects:1,Date:2,Eval:4,StringNormalize:8,RegExp:16,RegExpCompiler:32,JSON:64,Proxy:128,MapSet:256,TypedArrays:512,Promise:1024,BigInt:2048,BigFloat:4096,BigDecimal:8192,OperatorOverloading:16384,BignumExt:32768},I={Pending:0,Fulfilled:1,Rejected:2},x={JS_GPN_STRING_MASK:1,JS_GPN_SYMBOL_MASK:2,JS_GPN_PRIVATE_MASK:4,JS_GPN_ENUM_ONLY:16,QTS_GPN_NUMBER_MASK:64,QTS_STANDARD_COMPLIANT_NUMBER:128},A={IsStrictlyEqual:0,IsSameValue:1,IsSameValueZero:2},_e=Object.defineProperty,Pe=(e,t)=>{for(var r in t)_e(e,r,{get:t[r],enumerable:!0})};function P(...e){}var Ae={};Pe(Ae,{QuickJSAsyncifyError:()=>oe,QuickJSAsyncifySuspended:()=>ae,QuickJSEmptyGetOwnPropertyNames:()=>ce,QuickJSEmscriptenModuleError:()=>N,QuickJSHostRefInvalid:()=>g,QuickJSHostRefRangeExceeded:()=>he,QuickJSMemoryLeakDetected:()=>Ee,QuickJSNotImplemented:()=>ne,QuickJSPromisePending:()=>le,QuickJSUnknownIntrinsic:()=>ue,QuickJSUnwrapError:()=>R,QuickJSUseAfterFree:()=>H,QuickJSWrongOwner:()=>se});var R=class extends Error{constructor(e,t){let r=typeof e=="object"&&e&&"message"in e?String(e.message):String(e);super(r),this.cause=e,this.context=t,this.name="QuickJSUnwrapError"}},se=class extends Error{constructor(){super(...arguments),this.name="QuickJSWrongOwner"}},H=class extends Error{constructor(){super(...arguments),this.name="QuickJSUseAfterFree"}},ne=class extends Error{constructor(){super(...arguments),this.name="QuickJSNotImplemented"}},oe=class extends Error{constructor(){super(...arguments),this.name="QuickJSAsyncifyError"}},ae=class extends Error{constructor(){super(...arguments),this.name="QuickJSAsyncifySuspended"}},Ee=class extends Error{constructor(){super(...arguments),this.name="QuickJSMemoryLeakDetected"}},N=class extends Error{constructor(){super(...arguments),this.name="QuickJSEmscriptenModuleError"}},ue=class extends TypeError{constructor(){super(...arguments),this.name="QuickJSUnknownIntrinsic"}},le=class extends Error{constructor(){super(...arguments),this.name="QuickJSPromisePending"}},ce=class extends Error{constructor(){super(...arguments),this.name="QuickJSEmptyGetOwnPropertyNames"}},he=class extends Error{constructor(){super(...arguments),this.name="QuickJSHostRefRangeExceeded"}},g=class extends Error{constructor(){super(...arguments),this.name="QuickJSHostRefInvalid"}};function*fe(e){return yield e}function ke(e){return fe(B(e))}var V=fe;V.of=ke;function U(e,t){return(...r)=>{let i=t.call(e,V,...r);return B(i)}}function Me(e,t){let r=t.call(e,V);return B(r)}function B(e){function t(r){return r.done?r.value:r.value instanceof Promise?r.value.then(i=>t(e.next(i)),i=>t(e.throw(i))):t(e.next(r.value))}return t(e.next())}var w=class{[Symbol.dispose](){return this.dispose()}},C=Symbol.dispose??Symbol.for("Symbol.dispose"),$=w.prototype;$[C]||($[C]=function(){return this.dispose()});var d=class de extends w{constructor(t,r,i,s){super(),this._value=t,this.copier=r,this.disposer=i,this._owner=s,this._alive=!0,this._constructorStack=void 0}get alive(){return this._alive}get value(){return this.assertAlive(),this._value}get owner(){return this._owner}get dupable(){return!!this.copier}dup(){if(this.assertAlive(),!this.copier)throw new Error("Non-dupable lifetime");return new de(this.copier(this._value),this.copier,this.disposer,this._owner)}consume(t){this.assertAlive();let r=t(this);return this.dispose(),r}map(t){return this.assertAlive(),t(this)}tap(t){return t(this),this}dispose(){this.assertAlive(),this.disposer&&this.disposer(this._value),this._alive=!1}assertAlive(){if(!this.alive)throw this._constructorStack?new H(`Lifetime not alive
${this._constructorStack}
Lifetime used`):new H("Lifetime not alive")}},S=class extends d{constructor(e,t){super(e,void 0,void 0,t)}get dupable(){return!0}dup(){return this}dispose(){}},z=class extends d{constructor(e,t,r,i){super(e,t,r,i)}dispose(){this._alive=!1}};function J(e,t){let r;try{e.dispose()}catch(i){r=i}if(t&&r)throw Object.assign(t,{message:`${t.message}
 Then, failed to dispose scope: ${r.message}`,disposeError:r}),t;if(t||r)throw t||r}var y=class E extends w{constructor(){super(...arguments),this._disposables=new d(new Set),this.manage=t=>(this._disposables.value.add(t),t)}static withScope(t){let r=new E,i;try{return t(r)}catch(s){throw i=s,s}finally{J(r,i)}}static withScopeMaybeAsync(t,r){return Me(void 0,function*(i){let s=new E,o;try{return yield*i.of(r.call(t,i,s))}catch(n){throw o=n,n}finally{J(s,o)}})}static async withScopeAsync(t){let r=new E,i;try{return await t(r)}catch(s){throw i=s,s}finally{J(r,i)}}get alive(){return this._disposables.alive}dispose(){let t=Array.from(this._disposables.value.values()).reverse();for(let r of t)r.alive&&r.dispose();this._disposables.dispose()}};function Te(e){let t=e?Array.from(e):[];function r(){return t.forEach(s=>s.alive?s.dispose():void 0)}function i(){return t.some(s=>s.alive)}return Object.defineProperty(t,C,{configurable:!0,enumerable:!1,value:r}),Object.defineProperty(t,"dispose",{configurable:!0,enumerable:!1,value:r}),Object.defineProperty(t,"alive",{configurable:!0,enumerable:!1,get:i}),t}function T(e){return!!(e&&(typeof e=="object"||typeof e=="function")&&"alive"in e&&typeof e.alive=="boolean"&&"dispose"in e&&typeof e.dispose=="function")}var j=class me extends w{static success(t){return new Ie(t)}static fail(t,r){return new Je(t,r)}static is(t){return t instanceof me}},Ie=class extends j{constructor(e){super(),this.value=e}get alive(){return T(this.value)?this.value.alive:!0}dispose(){T(this.value)&&this.value.dispose()}unwrap(){return this.value}unwrapOr(e){return this.value}},Je=class extends j{constructor(e,t){super(),this.error=e,this.onUnwrap=t}get alive(){return T(this.error)?this.error.alive:!0}dispose(){T(this.error)&&this.error.dispose()}unwrap(){throw this.onUnwrap(this),this.error}unwrapOr(e){return e}},_=j,Qe=class extends w{constructor(e){super(),this.resolve=t=>{this.resolveHandle.alive&&(this.context.unwrapResult(this.context.callFunction(this.resolveHandle,this.context.undefined,t||this.context.undefined)).dispose(),this.disposeResolvers(),this.onSettled())},this.reject=t=>{this.rejectHandle.alive&&(this.context.unwrapResult(this.context.callFunction(this.rejectHandle,this.context.undefined,t||this.context.undefined)).dispose(),this.disposeResolvers(),this.onSettled())},this.dispose=()=>{this.handle.alive&&this.handle.dispose(),this.disposeResolvers()},this.context=e.context,this.owner=e.context.runtime,this.handle=e.promiseHandle,this.settled=new Promise(t=>{this.onSettled=t}),this.resolveHandle=e.resolveHandle,this.rejectHandle=e.rejectHandle}get alive(){return this.handle.alive||this.resolveHandle.alive||this.rejectHandle.alive}disposeResolvers(){this.resolveHandle.alive&&this.resolveHandle.dispose(),this.rejectHandle.alive&&this.rejectHandle.dispose()}},pe=class{constructor(e){this.module=e}toPointerArray(e){let t=new Int32Array(e.map(s=>s.value)),r=t.length*t.BYTES_PER_ELEMENT,i=this.module._malloc(r);return new Uint8Array(this.module.HEAPU8.buffer,i,r).set(new Uint8Array(t.buffer)),new d(i,void 0,s=>this.module._free(s))}newTypedArray(e,t){let r=new e(new Array(t).fill(0)),i=r.length*r.BYTES_PER_ELEMENT,s=this.module._malloc(i),o=new e(this.module.HEAPU8.buffer,s,t);return o.set(r),new d({typedArray:o,ptr:s},void 0,n=>this.module._free(n.ptr))}newMutablePointerArray(e){return this.newTypedArray(Int32Array,e)}newHeapCharPointer(e){let t=this.module.lengthBytesUTF8(e),r=t+1,i=this.module._malloc(r);return this.module.stringToUTF8(e,i,r),new d({ptr:i,strlen:t},void 0,s=>this.module._free(s.ptr))}newHeapBufferPointer(e){let t=e.byteLength,r=this.module._malloc(t);return this.module.HEAPU8.set(e,r),new d({pointer:r,numBytes:t},void 0,i=>this.module._free(i.pointer))}consumeHeapCharPointer(e){let t=this.module.UTF8ToString(e);return this.module._free(e),t}},Oe=Object.freeze({BaseObjects:!0,Date:!0,Eval:!0,StringNormalize:!0,RegExp:!0,JSON:!0,Proxy:!0,MapSet:!0,TypedArrays:!0,Promise:!0});function Re(e){if(!e)return 0;let t=0;for(let[r,i]of Object.entries(e)){if(!(r in G))throw new ue(r);i&&(t|=G[r])}return t}function He(e){if(typeof e=="number")return e;if(e===void 0)return 0;let{type:t,strict:r,strip:i,compileOnly:s,backtraceBarrier:o}=e,n=0;return t==="global"&&(n|=b.JS_EVAL_TYPE_GLOBAL),t==="module"&&(n|=b.JS_EVAL_TYPE_MODULE),r&&(n|=b.JS_EVAL_FLAG_STRICT),i&&(n|=b.JS_EVAL_FLAG_STRIP),s&&(n|=b.JS_EVAL_FLAG_COMPILE_ONLY),o&&(n|=b.JS_EVAL_FLAG_BACKTRACE_BARRIER),n}function Ne(e){if(typeof e=="number")return e;if(e===void 0)return 0;let{strings:t,symbols:r,quickjsPrivate:i,onlyEnumerable:s,numbers:o,numbersAsStrings:n}=e,a=0;return t&&(a|=x.JS_GPN_STRING_MASK),r&&(a|=x.JS_GPN_SYMBOL_MASK),i&&(a|=x.JS_GPN_PRIVATE_MASK),s&&(a|=x.JS_GPN_ENUM_ONLY),o&&(a|=x.QTS_GPN_NUMBER_MASK),n&&(a|=x.QTS_STANDARD_COMPLIANT_NUMBER),a}function Ce(...e){let t=[];for(let r of e)r!==void 0&&(t=t.concat(r));return t}var Le=class extends w{constructor(e,t){super(),this.handle=e,this.context=t,this._isDone=!1,this.owner=t.runtime}[Symbol.iterator](){return this}next(e){if(!this.alive||this._isDone)return{done:!0,value:void 0};let t=this._next??(this._next=this.context.getProp(this.handle,"next"));return this.callIteratorMethod(t,e)}return(e){if(!this.alive)return{done:!0,value:void 0};let t=this.context.getProp(this.handle,"return");if(t===this.context.undefined&&e===void 0)return this.dispose(),{done:!0,value:void 0};let r=this.callIteratorMethod(t,e);return t.dispose(),this.dispose(),r}throw(e){if(!this.alive)return{done:!0,value:void 0};let t=e instanceof d?e:this.context.newError(e),r=this.context.getProp(this.handle,"throw"),i=this.callIteratorMethod(r,e);return t.alive&&t.dispose(),r.dispose(),this.dispose(),i}get alive(){return this.handle.alive}dispose(){var e;this._isDone=!0,this.handle.dispose(),(e=this._next)==null||e.dispose()}callIteratorMethod(e,t){let r=t?this.context.callFunction(e,this.handle,t):this.context.callFunction(e,this.handle);if(r.error)return this.dispose(),{value:r};let i=this.context.getProp(r.value,"done").consume(o=>this.context.dump(o)),s=this.context.getProp(r.value,"value");return r.value.dispose(),i&&this.dispose(),{value:_.success(s),done:i}}},W=-2147483648,K=2147483647,k=0;function Q(e){return e>>8}var Fe=class{constructor(){this.nextId=W,this.freelist=[],this.groups=new Map}put(e){let t=this.allocateId(),r=Q(t),i=this.groups.get(r);return i||(i=new Map,this.groups.set(r,i)),i.set(t,e),t}get(e){if(e===k)throw new g("no host reference id defined");let t=Q(e),r=this.groups.get(t);if(!r)throw new g(`host reference id ${e} is not defined`);let i=r.get(e);if(!i)throw new g(`host reference id ${e} is not defined`);return i}delete(e){if(e===k)throw new g("no host reference id defined");let t=Q(e),r=this.groups.get(t);if(!r)throw new g(`host reference id ${e} is not defined`);r.delete(e),r.size===0&&this.groups.delete(t),this.freelist.push(e)}allocateId(){if(this.freelist.length>0)return this.freelist.shift();if(this.nextId===k&&this.nextId++,this.nextId>K)throw new he(`HostRefMap: too many host refs created without disposing. Max simultaneous host refs: ${K-W}`);return this.nextId++}},q=class extends w{constructor(e,t,r){if(r===k)throw new g("cannot create HostRef with undefined id");super(),this.runtime=e,this.handle=t,this.id=r}get alive(){return this.handle.alive}dispose(){this.handle.dispose()}get value(){return this.runtime.hostRefs.get(this.id)}},Ve=class extends pe{constructor(e){var t;super(e.module),this.scope=new y,this.copyJSValue=r=>this.ffi.QTS_DupValuePointer(this.ctx.value,r),this.freeJSValue=r=>{this.ffi.QTS_FreeValuePointer(this.ctx.value,r)},(t=e.ownedLifetimes)==null||t.forEach(r=>this.scope.manage(r)),this.owner=e.owner,this.module=e.module,this.ffi=e.ffi,this.rt=e.rt,this.ctx=this.scope.manage(e.ctx)}get alive(){return this.scope.alive}dispose(){return this.scope.dispose()}[Symbol.dispose](){return this.dispose()}manage(e){return this.scope.manage(e)}consumeJSCharPointer(e){let t=this.module.UTF8ToString(e);return this.ffi.QTS_FreeCString(this.ctx.value,e),t}heapValueHandle(e,t){let r=t?i=>{t(),this.freeJSValue(i)}:this.freeJSValue;return new d(e,this.copyJSValue,r,this.owner)}staticHeapValueHandle(e){return this.manage(this.heapValueHandle(e)),new S(e,this.owner)}},Be=class extends w{constructor(e){super(),this._undefined=void 0,this._null=void 0,this._false=void 0,this._true=void 0,this._global=void 0,this._BigInt=void 0,this._Symbol=void 0,this._SymbolIterator=void 0,this._SymbolAsyncIterator=void 0,this.cToHostCallbacks={callFunction:(t,r,i,s,o)=>{if(t!==this.ctx.value)throw new Error("QuickJSContext instance received C -> JS call with mismatched ctx");let n=this.getFunction(o);return y.withScopeMaybeAsync(this,function*(a,u){let h=u.manage(new z(r,this.memory.copyJSValue,this.memory.freeJSValue,this.runtime)),f=new Array(i);for(let l=0;l<i;l++){let c=this.ffi.QTS_ArgvGetJSValueConstPointer(s,l);f[l]=u.manage(new z(c,this.memory.copyJSValue,this.memory.freeJSValue,this.runtime))}try{let l=yield*a(n.apply(h,f));if(l){if("error"in l&&l.error)throw this.runtime.debugLog("throw error",l.error),l.error;let c=u.manage(l instanceof d?l:l.value);return this.ffi.QTS_DupValuePointer(this.ctx.value,c.value)}return 0}catch(l){return this.errorToHandle(l).consume(c=>this.ffi.QTS_Throw(this.ctx.value,c.value))}})}},this.runtime=e.runtime,this.module=e.module,this.ffi=e.ffi,this.rt=e.rt,this.ctx=e.ctx,this.memory=new Ve({...e,owner:this.runtime}),e.callbacks.setContextCallbacks(this.ctx.value,this.cToHostCallbacks),this.dump=this.dump.bind(this),this.getString=this.getString.bind(this),this.getNumber=this.getNumber.bind(this),this.resolvePromise=this.resolvePromise.bind(this),this.uint32Out=this.memory.manage(this.memory.newTypedArray(Uint32Array,1))}get alive(){return this.memory.alive}dispose(){this.memory.dispose()}get undefined(){if(this._undefined)return this._undefined;let e=this.ffi.QTS_GetUndefined();return this._undefined=new S(e)}get null(){if(this._null)return this._null;let e=this.ffi.QTS_GetNull();return this._null=new S(e)}get true(){if(this._true)return this._true;let e=this.ffi.QTS_GetTrue();return this._true=new S(e)}get false(){if(this._false)return this._false;let e=this.ffi.QTS_GetFalse();return this._false=new S(e)}get global(){if(this._global)return this._global;let e=this.ffi.QTS_GetGlobalObject(this.ctx.value);return this._global=this.memory.staticHeapValueHandle(e),this._global}newNumber(e){return this.memory.heapValueHandle(this.ffi.QTS_NewFloat64(this.ctx.value,e))}newString(e){let t=this.memory.newHeapCharPointer(e).consume(r=>this.ffi.QTS_NewString(this.ctx.value,r.value.ptr));return this.memory.heapValueHandle(t)}newUniqueSymbol(e){let t=(typeof e=="symbol"?e.description:e)??"",r=this.memory.newHeapCharPointer(t).consume(i=>this.ffi.QTS_NewSymbol(this.ctx.value,i.value.ptr,0));return this.memory.heapValueHandle(r)}newSymbolFor(e){let t=(typeof e=="symbol"?e.description:e)??"",r=this.memory.newHeapCharPointer(t).consume(i=>this.ffi.QTS_NewSymbol(this.ctx.value,i.value.ptr,1));return this.memory.heapValueHandle(r)}getWellKnownSymbol(e){return this._Symbol??(this._Symbol=this.memory.manage(this.getProp(this.global,"Symbol"))),this.getProp(this._Symbol,e)}newBigInt(e){if(!this._BigInt){let i=this.getProp(this.global,"BigInt");this.memory.manage(i),this._BigInt=new S(i.value,this.runtime)}let t=this._BigInt,r=String(e);return this.newString(r).consume(i=>this.unwrapResult(this.callFunction(t,this.undefined,i)))}newObject(e){e&&this.runtime.assertOwned(e);let t=e?this.ffi.QTS_NewObjectProto(this.ctx.value,e.value):this.ffi.QTS_NewObject(this.ctx.value);return this.memory.heapValueHandle(t)}newArray(){let e=this.ffi.QTS_NewArray(this.ctx.value);return this.memory.heapValueHandle(e)}newArrayBuffer(e){let t=new Uint8Array(e),r=this.memory.newHeapBufferPointer(t),i=this.ffi.QTS_NewArrayBuffer(this.ctx.value,r.value.pointer,t.length);return this.memory.heapValueHandle(i)}newPromise(e){let t=y.withScope(r=>{let i=r.manage(this.memory.newMutablePointerArray(2)),s=this.ffi.QTS_NewPromiseCapability(this.ctx.value,i.value.ptr),o=this.memory.heapValueHandle(s),[n,a]=Array.from(i.value.typedArray).map(u=>this.memory.heapValueHandle(u));return new Qe({context:this,promiseHandle:o,resolveHandle:n,rejectHandle:a})});return e&&typeof e=="function"&&(e=new Promise(e)),e&&Promise.resolve(e).then(t.resolve,r=>r instanceof d?t.reject(r):this.newError(r).consume(t.reject)),t}newFunction(e,t){let r=typeof e=="function"?e:t;if(!r)throw new TypeError("Expected a function");return this.newFunctionWithOptions({name:typeof e=="string"?e:void 0,length:r.length,isConstructor:!1,fn:r})}newConstructorFunction(e,t){let r=typeof e=="function"?e:t;if(!r)throw new TypeError("Expected a function");return this.newFunctionWithOptions({name:typeof e=="string"?e:void 0,length:r.length,isConstructor:!0,fn:r})}newFunctionWithOptions(e){let{name:t,length:r,isConstructor:i,fn:s}=e,o=this.runtime.hostRefs.put(s);try{return this.memory.heapValueHandle(this.ffi.QTS_NewFunction(this.ctx.value,t??"",r,i,o))}catch(n){throw this.runtime.hostRefs.delete(o),n}}newError(e){let t=this.memory.heapValueHandle(this.ffi.QTS_NewError(this.ctx.value));return e&&typeof e=="object"?(e.name!==void 0&&this.newString(e.name).consume(r=>this.setProp(t,"name",r)),e.message!==void 0&&this.newString(e.message).consume(r=>this.setProp(t,"message",r))):typeof e=="string"?this.newString(e).consume(r=>this.setProp(t,"message",r)):e!==void 0&&this.newString(String(e)).consume(r=>this.setProp(t,"message",r)),t}newHostRef(e){let t=this.runtime.hostRefs.put(e);try{let r=this.memory.heapValueHandle(this.ffi.QTS_NewHostRef(this.ctx.value,t));return new q(this.runtime,r,t)}catch(r){throw this.runtime.hostRefs.delete(t),r}}toHostRef(e){let t=this.ffi.QTS_GetHostRefId(e.value);if(t!==0)return this.runtime.hostRefs.get(t),new q(this.runtime,e.dup(),t)}unwrapHostRef(e){let t=this.ffi.QTS_GetHostRefId(e.value);if(t===0)throw new g("handle is not a HostRef");return this.runtime.hostRefs.get(t)}typeof(e){return this.runtime.assertOwned(e),this.memory.consumeHeapCharPointer(this.ffi.QTS_Typeof(this.ctx.value,e.value))}getNumber(e){return this.runtime.assertOwned(e),this.ffi.QTS_GetFloat64(this.ctx.value,e.value)}getString(e){return this.runtime.assertOwned(e),this.memory.consumeJSCharPointer(this.ffi.QTS_GetString(this.ctx.value,e.value))}getSymbol(e){this.runtime.assertOwned(e);let t=this.memory.consumeJSCharPointer(this.ffi.QTS_GetSymbolDescriptionOrKey(this.ctx.value,e.value));return this.ffi.QTS_IsGlobalSymbol(this.ctx.value,e.value)?Symbol.for(t):Symbol(t)}getBigInt(e){this.runtime.assertOwned(e);let t=this.getString(e);return BigInt(t)}getArrayBuffer(e){this.runtime.assertOwned(e);let t=this.ffi.QTS_GetArrayBufferLength(this.ctx.value,e.value),r=this.ffi.QTS_GetArrayBuffer(this.ctx.value,e.value);if(!r)throw new Error("Couldn't allocate memory to get ArrayBuffer");return new d(this.module.HEAPU8.subarray(r,r+t),void 0,()=>this.module._free(r))}getPromiseState(e){this.runtime.assertOwned(e);let t=this.ffi.QTS_PromiseState(this.ctx.value,e.value);if(t<0)return{type:"fulfilled",value:e,notAPromise:!0};if(t===I.Pending)return{type:"pending",get error(){return new le("Cannot unwrap a pending promise")}};let r=this.ffi.QTS_PromiseResult(this.ctx.value,e.value),i=this.memory.heapValueHandle(r);if(t===I.Fulfilled)return{type:"fulfilled",value:i};if(t===I.Rejected)return{type:"rejected",error:i};throw i.dispose(),new Error(`Unknown JSPromiseStateEnum: ${t}`)}resolvePromise(e){this.runtime.assertOwned(e);let t=y.withScope(r=>{let i=r.manage(this.getProp(this.global,"Promise")),s=r.manage(this.getProp(i,"resolve"));return this.callFunction(s,i,e)});return t.error?Promise.resolve(t):new Promise(r=>{y.withScope(i=>{let s=i.manage(this.newFunction("resolve",u=>{r(this.success(u&&u.dup()))})),o=i.manage(this.newFunction("reject",u=>{r(this.fail(u&&u.dup()))})),n=i.manage(t.value),a=i.manage(this.getProp(n,"then"));this.callFunction(a,n,s,o).unwrap().dispose()})})}isEqual(e,t,r=A.IsStrictlyEqual){if(e===t)return!0;this.runtime.assertOwned(e),this.runtime.assertOwned(t);let i=this.ffi.QTS_IsEqual(this.ctx.value,e.value,t.value,r);if(i===-1)throw new ne("WASM variant does not expose equality");return!!i}eq(e,t){return this.isEqual(e,t,A.IsStrictlyEqual)}sameValue(e,t){return this.isEqual(e,t,A.IsSameValue)}sameValueZero(e,t){return this.isEqual(e,t,A.IsSameValueZero)}getProp(e,t){this.runtime.assertOwned(e);let r;return typeof t=="number"&&t>=0?r=this.ffi.QTS_GetPropNumber(this.ctx.value,e.value,t):r=this.borrowPropertyKey(t).consume(i=>this.ffi.QTS_GetProp(this.ctx.value,e.value,i.value)),this.memory.heapValueHandle(r)}getLength(e){if(this.runtime.assertOwned(e),!(this.ffi.QTS_GetLength(this.ctx.value,this.uint32Out.value.ptr,e.value)<0))return this.uint32Out.value.typedArray[0]}getOwnPropertyNames(e,t={strings:!0,numbersAsStrings:!0}){this.runtime.assertOwned(e),e.value;let r=Ne(t);if(r===0)throw new ce("No options set, will return an empty array");return y.withScope(i=>{let s=i.manage(this.memory.newMutablePointerArray(1)),o=this.ffi.QTS_GetOwnPropertyNames(this.ctx.value,s.value.ptr,this.uint32Out.value.ptr,e.value,r);if(o)return this.fail(this.memory.heapValueHandle(o));let n=this.uint32Out.value.typedArray[0],a=s.value.typedArray[0],u=new Uint32Array(this.module.HEAP8.buffer,a,n),h=Array.from(u).map(f=>this.memory.heapValueHandle(f));return this.ffi.QTS_FreeVoidPointer(this.ctx.value,a),this.success(Te(h))})}getIterator(e){let t=this._SymbolIterator??(this._SymbolIterator=this.memory.manage(this.getWellKnownSymbol("iterator")));return y.withScope(r=>{let i=r.manage(this.getProp(e,t)),s=this.callFunction(i,e);return s.error?s:this.success(new Le(s.value,this))})}setProp(e,t,r){this.runtime.assertOwned(e),this.borrowPropertyKey(t).consume(i=>this.ffi.QTS_SetProp(this.ctx.value,e.value,i.value,r.value))}defineProp(e,t,r){this.runtime.assertOwned(e),y.withScope(i=>{let s=i.manage(this.borrowPropertyKey(t)),o=r.value||this.undefined,n=!!r.configurable,a=!!r.enumerable,u=!!r.value,h=r.get?i.manage(this.newFunction(r.get.name,r.get)):this.undefined,f=r.set?i.manage(this.newFunction(r.set.name,r.set)):this.undefined;this.ffi.QTS_DefineProp(this.ctx.value,e.value,s.value,o.value,h.value,f.value,n,a,u)})}callFunction(e,t,...r){this.runtime.assertOwned(e);let i,s=r[0];s===void 0||Array.isArray(s)?i=s??[]:i=r;let o=this.memory.toPointerArray(i).consume(a=>this.ffi.QTS_Call(this.ctx.value,e.value,t.value,i.length,a.value)),n=this.ffi.QTS_ResolveException(this.ctx.value,o);return n?(this.ffi.QTS_FreeValuePointer(this.ctx.value,o),this.fail(this.memory.heapValueHandle(n))):this.success(this.memory.heapValueHandle(o))}callMethod(e,t,r=[]){return this.getProp(e,t).consume(i=>this.callFunction(i,e,r))}evalCode(e,t="eval.js",r){let i=r===void 0?1:0,s=He(r),o=this.memory.newHeapCharPointer(e).consume(a=>this.ffi.QTS_Eval(this.ctx.value,a.value.ptr,a.value.strlen,t,i,s)),n=this.ffi.QTS_ResolveException(this.ctx.value,o);return n?(this.ffi.QTS_FreeValuePointer(this.ctx.value,o),this.fail(this.memory.heapValueHandle(n))):this.success(this.memory.heapValueHandle(o))}throw(e){return this.errorToHandle(e).consume(t=>this.ffi.QTS_Throw(this.ctx.value,t.value))}borrowPropertyKey(e){return typeof e=="number"?this.newNumber(e):typeof e=="string"?this.newString(e):new S(e.value,this.runtime)}getMemory(e){if(e===this.rt.value)return this.memory;throw new Error("Private API. Cannot get memory from a different runtime")}dump(e){this.runtime.assertOwned(e);let t=this.typeof(e);if(t==="string")return this.getString(e);if(t==="number")return this.getNumber(e);if(t==="bigint")return this.getBigInt(e);if(t==="undefined")return;if(t==="symbol")return this.getSymbol(e);let r=this.getPromiseState(e);if(r.type==="fulfilled"&&!r.notAPromise)return e.dispose(),{type:r.type,value:r.value.consume(this.dump)};if(r.type==="pending")return e.dispose(),{type:r.type};if(r.type==="rejected")return e.dispose(),{type:r.type,error:r.error.consume(this.dump)};let i=this.memory.consumeJSCharPointer(this.ffi.QTS_Dump(this.ctx.value,e.value));try{return JSON.parse(i)}catch{return i}}unwrapResult(e){if(e.error){let t="context"in e.error?e.error.context:this,r=e.error.consume(i=>this.dump(i));if(r&&typeof r=="object"&&typeof r.message=="string"){let{message:i,name:s,stack:o,...n}=r,a=new R(r,t);typeof s=="string"&&(a.name=r.name),a.message=i;let u=a.stack;throw typeof o=="string"&&(a.stack=`${s}: ${i}
${r.stack}Host: ${u}`),Object.assign(a,n),a}throw new R(r)}return e.value}[Symbol.for("nodejs.util.inspect.custom")](){return this.alive?`${this.constructor.name} { ctx: ${this.ctx.value} rt: ${this.rt.value} }`:`${this.constructor.name} { disposed }`}getFunction(e){let t=this.runtime.hostRefs.get(e);if(typeof t!="function")throw new Error(`Host reference ${e} is not a function`);return t}errorToHandle(e){return e instanceof d?e:this.newError(e)}encodeBinaryJSON(e){let t=this.ffi.QTS_bjson_encode(this.ctx.value,e.value);return this.memory.heapValueHandle(t)}decodeBinaryJSON(e){let t=this.ffi.QTS_bjson_decode(this.ctx.value,e.value);return this.memory.heapValueHandle(t)}success(e){return _.success(e)}fail(e){return _.fail(e,t=>this.unwrapResult(t))}},je=class extends w{constructor(e){var t;super(),this.scope=new y,this.contextMap=new Map,this.hostRefs=new Fe,this._debugMode=!1,this.cToHostCallbacks={freeHostRef:(r,i)=>{if(r!==this.rt.value)throw new Error("Runtime pointer mismatch");this.hostRefs.delete(i)},shouldInterrupt:r=>{if(r!==this.rt.value)throw new Error("QuickJSContext instance received C -> JS interrupt with mismatched rt");let i=this.interruptHandler;if(!i)throw new Error("QuickJSContext had no interrupt handler");return i(this)?1:0},loadModuleSource:U(this,function*(r,i,s,o){let n=this.moduleLoader;if(!n)throw new Error("Runtime has no module loader");if(i!==this.rt.value)throw new Error("Runtime pointer mismatch");let a=this.contextMap.get(s)??this.newContext({contextPointer:s});try{let u=yield*r(n(o,a));if(typeof u=="object"&&"error"in u&&u.error)throw this.debugLog("cToHostLoadModule: loader returned error",u.error),u.error;let h=typeof u=="string"?u:"value"in u?u.value:u;return this.memory.newHeapCharPointer(h).value.ptr}catch(u){return this.debugLog("cToHostLoadModule: caught error",u),a.throw(u),0}}),normalizeModule:U(this,function*(r,i,s,o,n){let a=this.moduleNormalizer;if(!a)throw new Error("Runtime has no module normalizer");if(i!==this.rt.value)throw new Error("Runtime pointer mismatch");let u=this.contextMap.get(s)??this.newContext({contextPointer:s});try{let h=yield*r(a(o,n,u));if(typeof h=="object"&&"error"in h&&h.error)throw this.debugLog("cToHostNormalizeModule: normalizer returned error",h.error),h.error;let f=typeof h=="string"?h:h.value;return u.getMemory(this.rt.value).newHeapCharPointer(f).value.ptr}catch(h){return this.debugLog("normalizeModule: caught error",h),u.throw(h),0}})},(t=e.ownedLifetimes)==null||t.forEach(r=>this.scope.manage(r)),this.module=e.module,this.memory=new pe(this.module),this.ffi=e.ffi,this.rt=e.rt,this.callbacks=e.callbacks,this.scope.manage(this.rt),this.callbacks.setRuntimeCallbacks(this.rt.value,this.cToHostCallbacks),this.executePendingJobs=this.executePendingJobs.bind(this)}get alive(){return this.scope.alive}dispose(){return this.scope.dispose()}newContext(e={}){let t=Re(e.intrinsics),r=new d(e.contextPointer||this.ffi.QTS_NewContext(this.rt.value,t),void 0,s=>{this.contextMap.delete(s),this.callbacks.deleteContext(s),this.ffi.QTS_FreeContext(s)}),i=new Be({module:this.module,ctx:r,ffi:this.ffi,rt:this.rt,ownedLifetimes:e.ownedLifetimes,runtime:this,callbacks:this.callbacks});return this.contextMap.set(r.value,i),i}setModuleLoader(e,t){this.moduleLoader=e,this.moduleNormalizer=t,this.ffi.QTS_RuntimeEnableModuleLoader(this.rt.value,this.moduleNormalizer?1:0)}removeModuleLoader(){this.moduleLoader=void 0,this.ffi.QTS_RuntimeDisableModuleLoader(this.rt.value)}hasPendingJob(){return!!this.ffi.QTS_IsJobPending(this.rt.value)}setInterruptHandler(e){let t=this.interruptHandler;this.interruptHandler=e,t||this.ffi.QTS_RuntimeEnableInterruptHandler(this.rt.value)}removeInterruptHandler(){this.interruptHandler&&(this.ffi.QTS_RuntimeDisableInterruptHandler(this.rt.value),this.interruptHandler=void 0)}executePendingJobs(e=-1){let t=this.memory.newMutablePointerArray(1),r=this.ffi.QTS_ExecutePendingJob(this.rt.value,e??-1,t.value.ptr),i=t.value.typedArray[0];if(t.dispose(),i===0)return this.ffi.QTS_FreeValuePointerRuntime(this.rt.value,r),_.success(0);let s=this.contextMap.get(i)??this.newContext({contextPointer:i}),o=s.getMemory(this.rt.value).heapValueHandle(r);if(s.typeof(o)==="number"){let n=s.getNumber(o);return o.dispose(),_.success(n)}else{let n=Object.assign(o,{context:s});return _.fail(n,a=>s.unwrapResult(a))}}setMemoryLimit(e){if(e<0&&e!==-1)throw new Error("Cannot set memory limit to negative number. To unset, pass -1");this.ffi.QTS_RuntimeSetMemoryLimit(this.rt.value,e)}computeMemoryUsage(){let e=this.getSystemContext().getMemory(this.rt.value);return e.heapValueHandle(this.ffi.QTS_RuntimeComputeMemoryUsage(this.rt.value,e.ctx.value))}dumpMemoryUsage(){return this.memory.consumeHeapCharPointer(this.ffi.QTS_RuntimeDumpMemoryUsage(this.rt.value))}setMaxStackSize(e){if(e<0)throw new Error("Cannot set memory limit to negative number. To unset, pass 0.");this.ffi.QTS_RuntimeSetMaxStackSize(this.rt.value,e)}assertOwned(e){if(e.owner&&e.owner.rt!==this.rt)throw new se(`Handle is not owned by this runtime: ${e.owner.rt.value} != ${this.rt.value}`)}setDebugMode(e){this._debugMode=e,this.ffi.DEBUG&&this.rt.alive&&this.ffi.QTS_SetDebugLogEnabled(this.rt.value,e?1:0)}isDebugMode(){return this._debugMode}debugLog(...e){this._debugMode&&console.log("quickjs-emscripten:",...e)}[Symbol.for("nodejs.util.inspect.custom")](){return this.alive?`${this.constructor.name} { rt: ${this.rt.value} }`:`${this.constructor.name} { disposed }`}getSystemContext(){return this.context||(this.context=this.scope.manage(this.newContext())),this.context}},De=class{constructor(e){this.freeHostRef=e.freeHostRef,this.callFunction=e.callFunction,this.shouldInterrupt=e.shouldInterrupt,this.loadModuleSource=e.loadModuleSource,this.normalizeModule=e.normalizeModule}},ye=class{constructor(e){this.contextCallbacks=new Map,this.runtimeCallbacks=new Map,this.suspendedCount=0,this.cToHostCallbacks=new De({freeHostRef:(t,r,i)=>{let s=this.runtimeCallbacks.get(r);if(!s)throw new Error(`QuickJSRuntime(rt = ${r}) not found when trying to free HostRef(id = ${i})`);s.freeHostRef(r,i)},callFunction:(t,r,i,s,o,n)=>this.handleAsyncify(t,()=>{try{let a=this.contextCallbacks.get(r);if(!a)throw new Error(`QuickJSContext(ctx = ${r}) not found for C function call "${n}"`);return a.callFunction(r,i,s,o,n)}catch(a){return console.error("[C to host error: returning null]",a),0}}),shouldInterrupt:(t,r)=>this.handleAsyncify(t,()=>{try{let i=this.runtimeCallbacks.get(r);if(!i)throw new Error(`QuickJSRuntime(rt = ${r}) not found for C interrupt`);return i.shouldInterrupt(r)}catch(i){return console.error("[C to host interrupt: returning error]",i),1}}),loadModuleSource:(t,r,i,s)=>this.handleAsyncify(t,()=>{try{let o=this.runtimeCallbacks.get(r);if(!o)throw new Error(`QuickJSRuntime(rt = ${r}) not found for C module loader`);let n=o.loadModuleSource;if(!n)throw new Error(`QuickJSRuntime(rt = ${r}) does not support module loading`);return n(r,i,s)}catch(o){return console.error("[C to host module loader error: returning null]",o),0}}),normalizeModule:(t,r,i,s,o)=>this.handleAsyncify(t,()=>{try{let n=this.runtimeCallbacks.get(r);if(!n)throw new Error(`QuickJSRuntime(rt = ${r}) not found for C module loader`);let a=n.normalizeModule;if(!a)throw new Error(`QuickJSRuntime(rt = ${r}) does not support module loading`);return a(r,i,s,o)}catch(n){return console.error("[C to host module loader error: returning null]",n),0}})}),this.module=e,this.module.callbacks=this.cToHostCallbacks}setRuntimeCallbacks(e,t){this.runtimeCallbacks.set(e,t)}deleteRuntime(e){this.runtimeCallbacks.delete(e)}setContextCallbacks(e,t){this.contextCallbacks.set(e,t)}deleteContext(e){this.contextCallbacks.delete(e)}handleAsyncify(e,t){if(e)return e.handleSleep(i=>{try{let s=t();if(!(s instanceof Promise)){P("asyncify.handleSleep: not suspending:",s),i(s);return}if(this.suspended)throw new oe(`Already suspended at: ${this.suspended.stack}
Attempted to suspend at:`);this.suspended=new ae(`(${this.suspendedCount++})`),P("asyncify.handleSleep: suspending:",this.suspended),s.then(o=>{this.suspended=void 0,P("asyncify.handleSleep: resolved:",o),i(o)},o=>{P("asyncify.handleSleep: rejected:",o),console.error("QuickJS: cannot handle error in suspended function",o),this.suspended=void 0})}catch(s){throw this.suspended=void 0,s}});let r=t();if(r instanceof Promise)throw new Error("Promise return value not supported in non-asyncify context.");return r}};function we(e,t){t.interruptHandler&&e.setInterruptHandler(t.interruptHandler),t.maxStackSizeBytes!==void 0&&e.setMaxStackSize(t.maxStackSizeBytes),t.memoryLimitBytes!==void 0&&e.setMemoryLimit(t.memoryLimitBytes)}function ge(e,t){t.moduleLoader&&e.setModuleLoader(t.moduleLoader),t.shouldInterrupt&&e.setInterruptHandler(t.shouldInterrupt),t.memoryLimitBytes!==void 0&&e.setMemoryLimit(t.memoryLimitBytes),t.maxStackSizeBytes!==void 0&&e.setMaxStackSize(t.maxStackSizeBytes)}var Ge=class{constructor(e,t){this.module=e,this.ffi=t,this.callbacks=new ye(e)}newRuntime(e={}){let t=new d(this.ffi.QTS_NewRuntime(),void 0,i=>{this.ffi.QTS_FreeRuntime(i),this.callbacks.deleteRuntime(i)}),r=new je({module:this.module,callbacks:this.callbacks,ffi:this.ffi,rt:t});return we(r,e),e.moduleLoader&&r.setModuleLoader(e.moduleLoader),r}newContext(e={}){let t=this.newRuntime(),r=t.newContext({...e,ownedLifetimes:Ce(t,e.ownedLifetimes)});return t.context=r,r}evalCode(e,t={}){return y.withScope(r=>{let i=r.manage(this.newContext());ge(i.runtime,t);let s=i.evalCode(e,"eval.js");if(t.memoryLimitBytes!==void 0&&i.runtime.setMemoryLimit(-1),s.error)throw i.dump(r.manage(s.error));return i.dump(r.manage(s.value))})}getWasmMemory(){var t,r,i,s;let e=(s=(i=(r=(t=this.module).quickjsEmscriptenInit)==null?void 0:r.call(t,()=>{}))==null?void 0:i.getWasmMemory)==null?void 0:s.call(i);if(!e)throw new Error("Variant does not support getting WebAssembly.Memory");return e}getFFI(){return this.ffi}};async function Ue(e){let t=M(await e),[r,i,{QuickJSWASMModule:s}]=await Promise.all([t.importModuleLoader().then(M),t.importFFI(),Promise.resolve().then(function(){return tt}).then(M)]),o=await r();o.type="sync";let n=new i(o);return new s(o,n)}function M(e){return e&&"default"in e&&e.default?e.default&&"default"in e.default&&e.default.default?e.default.default:e.default:e}function $e(e,t){return{...e,async importModuleLoader(){let r=M(await e.importModuleLoader());return async function(){var l;let i=t.emscriptenModule?{...t.emscriptenModule}:{},s=t.log??((...c)=>P("newVariant moduleLoader:",...c)),o=(c,m)=>(s(...c,m),m),n=c=>typeof c=="function"?c():c;(t.wasmLocation||t.wasmSourceMapLocation||t.locateFile)&&(i.locateFile=(c,m)=>{let p={fileName:c,relativeTo:m};if(c.endsWith(".wasm")&&t.wasmLocation!==void 0)return o(["locateFile .wasm: provide wasmLocation",p],t.wasmLocation);if(c.endsWith(".map")){if(t.wasmSourceMapLocation!==void 0)return o(["locateFile .map: provide wasmSourceMapLocation",p],t.wasmSourceMapLocation);if(t.wasmLocation&&!t.locateFile)return o(["locateFile .map: infer from wasmLocation",p],t.wasmLocation+".map")}return t.locateFile?o(["locateFile: use provided fn",p],t.locateFile(c,m)):o(["locateFile: unhandled, passthrough",p],c)}),t.wasmBinary&&(i.wasmBinary=await n(t.wasmBinary)),t.wasmMemory&&(i.wasmMemory=await n(t.wasmMemory));let a=t.wasmModule,u;a&&(i.instantiateWasm=async(c,m)=>{u??(u=Promise.resolve(n(a)));let p=await u;if(!p)throw new N(`options.wasmModule returned ${String(p)}`);let D=await WebAssembly.instantiate(p,c);return m(D),D.exports}),i.monitorRunDependencies=c=>{s("monitorRunDependencies:",c)},i.quickjsEmscriptenInit=()=>ze(s);let h=r(i),f=(l=i.quickjsEmscriptenInit)==null?void 0:l.call(i,s);if(a&&(f!=null&&f.receiveWasmOffsetConverter)&&!f.existingWasmOffsetConverter){let c=await n(t.wasmBinary)??new ArrayBuffer(0);u??(u=Promise.resolve(n(a)));let m=await u;if(!m)throw new N(`options.wasmModule returned ${String(m)}`);f.receiveWasmOffsetConverter(c,m)}if(f!=null&&f.receiveSourceMapJSON){let c=await n(t.wasmSourceMapData);typeof c=="string"?f.receiveSourceMapJSON(JSON.parse(c)):c?f.receiveSourceMapJSON(c):f.receiveSourceMapJSON({version:3,names:[],sources:[],mappings:""})}return h}}}}function ze(e){let t="mock called, emscripten module may not be initialized yet";return{mock:!0,removeRunDependency(r){e(`${t}: removeRunDependency called:`,r)},receiveSourceMapJSON(r){e(`${t}: receiveSourceMapJSON called:`,r)},WasmOffsetConverter:void 0,receiveWasmOffsetConverter(r,i){e(`${t}: receiveWasmOffsetConverter called:`,r,i)}}}var We={type:"sync",importFFI:()=>import("./ffi-BVq7rW8L.js").then(e=>e.QuickJSFFI),importModuleLoader:()=>import("./emscripten-module.browser-dj8Smy5W.js").then(e=>e.default)},Ke=We;const L={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array},Y=64,Z={"-0":-0,NaN:NaN,Infinity:1/0,"-Infinity":-1/0},qe=new Map(Object.entries(L).map(([e,t])=>[t.prototype,e])),ve=e=>e!==e?"NaN":e===1/0?"Infinity":e===-1/0?"-Infinity":e===0&&1/e<0?"-0":null,Ye=e=>{const t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},Ze=(e,t)=>t===void 0||ArrayBuffer.isView(t)||typeof t=="number"&&ve(t)!==null?null:t;function it(e){const t=[],r=[],i=[],s=(n,a)=>{if(a>Y)throw new Error(`套得太深(超过 ${Y} 层)`);switch(typeof n){case"number":{const u=ve(n);u!==null&&t.push([i.slice(),1,u]);return}case"string":case"boolean":return;case"undefined":t.push([i.slice(),2]);return;case"object":{if(n===null)return;if(ArrayBuffer.isView(n)){const u=qe.get(Object.getPrototypeOf(n));if(!u)throw new Error("递不过去的数组");t.push([i.slice(),0,u,r.length]),r.push(n.slice().buffer);return}if(Array.isArray(n)){for(let u=0;u<n.length;u++)i.push(u),s(n[u],a+1),i.pop();return}if(!Ye(n))throw new Error("只能递普通对象");for(const u of Object.keys(n))i.push(u),s(n[u],a+1),i.pop();return}default:throw new Error(`递不过去的值(${typeof n})`)}};return s(e,0),{text:(t.length?JSON.stringify(e,Ze):JSON.stringify(e))??"null",patches:t.length?JSON.stringify(t):"",bufs:r}}const Xe=e=>typeof e=="string"||typeof e=="number"&&Number.isInteger(e)&&e>=0;function X(e,t){return e===null||typeof e!="object"||ArrayBuffer.isView(e)||!Xe(t)?!1:Array.isArray(e)?typeof t=="number"&&t<e.length:Object.prototype.hasOwnProperty.call(e,t)}function et(e){const t=()=>{throw new Error("QuickJS 递回来的数据坏了")};let r=JSON.parse(e.text);if(!e.patches)return r;const i=JSON.parse(e.patches);Array.isArray(i)||t();for(const s of i){(!Array.isArray(s)||!Array.isArray(s[0]))&&t();const o=s,[n,a]=o;let u;if(a===0){const l=o[2],c=o[3];(typeof l!="string"||!Object.prototype.hasOwnProperty.call(L,l)||!Number.isInteger(c)||c<0||c>=e.bufs.length)&&t();const m=L[l],p=e.bufs[c];p.byteLength%m.BYTES_PER_ELEMENT&&t(),u=new m(p)}else if(a===1){const l=o[2];(typeof l!="string"||!Object.prototype.hasOwnProperty.call(Z,l))&&t(),u=Z[l]}else a===2?u=void 0:t();if(!n.length){r=u;continue}let h=r;for(let l=0;l<n.length-1;l++)X(h,n[l])||t(),h=h[n[l]];const f=n[n.length-1];X(h,f)||t(),Object.defineProperty(h,f,{value:u,writable:!0,enumerable:!0,configurable:!0})}return r}const st=500,nt=e=>{if(typeof e=="string")return e;try{return JSON.stringify(e)??String(e)}catch{return String(e)}},ee=65536,O=256,te=e=>(e/1e3).toFixed(1),F=e=>Math.round(e/1024/1024),re=(e,t,r,i)=>e.defineProp(t,r,{value:i,enumerable:!0,configurable:!0}),ie=e=>e instanceof RangeError&&/stack/i.test(e.message)||e instanceof Error&&e.name==="InternalError";async function ot(e,t){const r=Math.floor(t.memory/ee);if(r<O)throw new Error(`QuickJS 的内存上限至少 ${F(O*ee)} MB`);return(await Ue($e(Ke,{wasmModule:e,wasmMemory:new WebAssembly.Memory({initial:O,maximum:r})}))).newRuntime()}class at{constructor(t,r,i){v(this,"vm",null);v(this,"deadline",1/0);v(this,"window",null);v(this,"interrupted",!1);v(this,"dead",null);v(this,"thrown",[]);this.limits=t,this.rt=r,this.thread=i,r.setMaxStackSize(t.stack),r.setInterruptHandler(()=>performance.now()<=this.deadline?!1:(this.interrupted=!0,!0))}guard(t){try{return t()}catch(r){throw this.ours(r)?r:(this.dead=this.fail(ie(r)?`调用套得太深,${this.thread}的栈用完了`:`QuickJS 出错停下了:${r instanceof Error?r.message:String(r)}`),this.dead)}}timed(t){this.deadline=this.window??performance.now()+this.limits.moment,this.interrupted=!1;try{return t()}finally{this.deadline=1/0}}escaped(t,r){const i=this.vm,s=this.interrupted,o=this.window;this.window=null;let n="";try{n=this.timed(()=>{if(i.typeof(t)!=="object")return String(i.dump(t));const a=i.getProp(t,"message");try{return i.typeof(a)==="string"?i.getString(a):""}finally{a.dispose()}})}catch{n=""}finally{this.window=o,t.dispose()}return s?this.fail(`${r}跑了 ${te(this.limits.moment)} 秒还没跑完,叫停了`):n==="out of memory"?this.fail(`${r}用的内存超过 ${F(this.limits.memory)} MB`):this.fail(r?`${r}出错:${n||"说不清的错"}`:n||"说不清的错")}newContext(){return this.vm=this.rt.newContext({intrinsics:{...Oe,Date:!1}}),this.vm}close(){var t;this.dead||((t=this.vm)==null||t.dispose(),this.vm=null)}dispose(){if(!this.dead)try{this.close(),this.rt.dispose()}catch{}this.dead??(this.dead=this.fail("已经放掉了"))}hostError(t){const r=this.vm;ie(t)&&(this.dead??(this.dead=this.fail(`调用套得太深,${this.thread}的栈用完了`)));const i=this.thrown.push(t)-1,s=r.newArray(),o=(n,a)=>(re(r,s,n,a),a.dispose());return o(0,r.null),o(1,r.newNumber(i)),o(2,r.newString(t instanceof Error?t.name:"Error")),o(3,r.newString(t instanceof Error?t.message:String(t))),s}put(t){const r=this.vm,i=r.newArray(),s=(o,n)=>(re(r,i,o,n),n.dispose());return s(0,r.newString(t.text)),s(1,r.newString(t.patches)),t.bufs.forEach((o,n)=>s(2+n,r.newArrayBuffer(o))),i}bytes(t){const r=this.vm.getArrayBuffer(t);try{return r.value.slice().buffer}finally{r.dispose()}}invoke(t,r,i){const s=this.vm;let o;try{o=this.timed(()=>s.callFunction(t,s.undefined,...r))}finally{r.forEach(a=>a.dispose())}if(this.dead)throw(o.error??o.value).dispose(),this.dead;if(o.error)throw this.escaped(o.error,i);const n=o.value;try{return s.typeof(n)==="undefined"?{reply:void 0}:this.timed(()=>this.reply(n,i))}catch(a){throw this.interrupted?this.fail(`${i}跑了 ${te(this.limits.moment)} 秒还没跑完,叫停了`):a}finally{n.dispose()}}reply(t,r){const i=this.vm,s=()=>this.fail("QuickJS 递回来的数据坏了"),o=l=>i.getProp(t,l),n=l=>{const c=o(l);try{return i.typeof(c)==="number"?i.getNumber(c):NaN}finally{c.dispose()}},a=l=>{const c=o(l);try{if(i.typeof(c)!=="string")throw s();return i.getString(c)}finally{c.dispose()}},u=n("length");if(!(u>=3))throw s();const h=n(0);if(h===1){const l=n(2);if(Number.isInteger(l)&&l>=0&&l<this.thrown.length)return{rethrow:this.thrown[l]};const c=n(3);throw c===1?this.fail(`${r}用的内存超过 ${F(this.limits.memory)} MB`):c===2?this.fail(`${r}调用套得太深,QuickJS 的栈用完了`):this.fail(a(1))}if(h!==0)throw s();const f=[];for(let l=3;l<u;l++){const c=o(l);try{f.push(this.bytes(c))}catch{throw s()}finally{c.dispose()}}try{return{reply:et({text:a(1),patches:a(2),bufs:f})}}catch(l){throw this.ours(l)?l:s()}}}const Se=String.raw`
  const G = globalThis;
  const O = Object;
  const apply = Reflect.apply;
  const parse = JSON.parse;
  const stringify = JSON.stringify;
  const keys = O.keys;
  const getProto = O.getPrototypeOf;
  const defProp = O.defineProperty;
  const freeze = O.freeze;
  const hasOwn = O.prototype.hasOwnProperty;
  const isArray = Array.isArray;
  const isView = ArrayBuffer.isView;
  const imul = Math.imul;
  const sqrt = Math.sqrt;
  const OP = O.prototype;
  const IE = G.InternalError;
  const Err = Error;
  const TErr = TypeError;
  const TA = {
    Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array,
  };
  const taBuffer = O.getOwnPropertyDescriptor(getProto(Int8Array.prototype), 'buffer').get;
  const NAMES = new Map();
  for (const k of keys(TA)) NAMES.set(TA[k].prototype, k);
  const mapGet = Map.prototype.get;
  const nameOf = (x) => apply(mapGet, NAMES, [getProto(x)]);
  const Str = String;
  // 只写自己的属性:插件在原型上装的 setter、getter 碰不到我们递来递去的东西
  const put = (o, k, v) => defProp(o, k, { value: v, writable: true, enumerable: true, configurable: true });
  const has = (list, k) => {
    for (let i = 0; i < list.length; i++) if (list[i] === k) return true;
    return false;
  };
  const SPECIAL = { '-0': -0, NaN: NaN, Infinity: Infinity, '-Infinity': -Infinity };
  const DEPTH = 64;

  const special = (x) => (x !== x ? 'NaN' : x === Infinity ? 'Infinity' : x === -Infinity ? '-Infinity' : x === 0 && 1 / x < 0 ? '-0' : null);
  const replacer = (k, x) => (x === undefined || isView(x) || (typeof x === 'number' && special(x) !== null) ? null : x);

  function decode(text, patches, list, from) {
    let root = parse(text);
    if (!patches) return root;
    const ps = parse(patches);
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i];
      const path = p[0];
      const v = p[1] === 0 ? new TA[p[2]](list[from + p[3]]) : p[1] === 1 ? SPECIAL[p[2]] : undefined;
      if (!path.length) {
        root = v;
        continue;
      }
      let o = root;
      for (let j = 0; j < path.length - 1; j++) o = o[path[j]];
      put(o, path[path.length - 1], v);
    }
    return root;
  }

  function encode(v, what = '回话') {
    const patches = [];
    const bufs = [];
    const path = [];
    const at = () => {
      const c = [];
      for (let i = 0; i < path.length; i++) put(c, i, path[i]);
      return c;
    };
    const walk = (x, depth) => {
      if (depth > DEPTH) throw new Err(what + '套得太深(超过 ' + DEPTH + ' 层)');
      switch (typeof x) {
        case 'number': {
          const s = special(x);
          if (s !== null) put(patches, patches.length, [at(), 1, s]);
          return;
        }
        case 'string':
        case 'boolean':
          return;
        case 'undefined':
          put(patches, patches.length, [at(), 2]);
          return;
        case 'object': {
          if (x === null) return;
          if (isView(x)) {
            const name = nameOf(x);
            if (name === undefined) throw new Err(what + '里的数组只能是数的类型化数组(Int8Array…Float64Array)');
            put(patches, patches.length, [at(), 0, name, bufs.length]);
            put(bufs, bufs.length, apply(taBuffer, new TA[name](x), []));
            return;
          }
          if (isArray(x)) {
            const n = x.length;
            for (let i = 0; i < n; i++) {
              put(path, path.length, i);
              walk(x[i], depth + 1);
              path.length--;
            }
            return;
          }
          const proto = getProto(x);
          if (proto !== OP && proto !== null) throw new Err(what + '里只能放普通对象');
          const ks = keys(x);
          for (let i = 0; i < ks.length; i++) {
            put(path, path.length, ks[i]);
            walk(x[ks[i]], depth + 1);
            path.length--;
          }
          return;
        }
        default:
          throw new Err(what + '里只能放数、字、真假、数组和普通对象,不能有' + (typeof x === 'function' ? '函数' : typeof x));
      }
    };
    walk(v, 0);
    const text = patches.length ? stringify(v, replacer) : stringify(v);
    const out = [0, text === undefined ? 'null' : text, patches.length ? stringify(patches) : ''];
    for (let i = 0; i < bufs.length; i++) put(out, out.length, bufs[i]);
    return out;
  }

  // host 交回的错在 QuickJS 里抛成同名、同说明的错,带上编号(插件没接住时宿主那头按编号原样抛出去)
  function hostThrow(w) {
    const e = new Err(w[3]);
    defProp(e, 'name', { value: w[2], writable: true, configurable: true });
    defProp(e, '__civHost', { value: w[1] });
    throw e;
  }

  function fmix(h) {
    h ^= h >>> 16;
    h = imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = imul(h, 0xc2b2ae35);
    h ^= h >>> 16;
    return h >>> 0;
  }
  function keyed(a, b, c) {
    let h = fmix((base ^ 0x2545f491) >>> 0);
    h = fmix((h ^ imul(a | 0, 0x9e3779b1)) >>> 0);
    h = fmix((h ^ imul(b | 0, 0x85ebca77)) >>> 0);
    h = fmix((h ^ imul(c | 0, 0xc2b2ae3d)) >>> 0);
    return h / 4294967296;
  }
  function keyed4(a, b, c, d) {
    let h = fmix((base ^ 0x2545f491) >>> 0);
    h = fmix((h ^ imul(a | 0, 0x9e3779b1)) >>> 0);
    h = fmix((h ^ imul(b | 0, 0x85ebca77)) >>> 0);
    h = fmix((h ^ imul(c | 0, 0xc2b2ae3d)) >>> 0);
    h = fmix((h ^ imul(d | 0, 0x27d4eb2f)) >>> 0);
    return h / 4294967296;
  }

  const RUN = '跑的代码要和审过的一样';
  const ban = (what, why) =>
    function () {
      throw new TErr(KIND + '里不能用 ' + what + ':' + why);
    };
  const D = ban('Date', SAME);
  for (const k of ['now', 'parse', 'UTC']) D[k] = ban('Date.' + k, SAME);
  defProp(G, 'Date', { value: D, writable: true, configurable: true });
  defProp(Math, 'random', { value: ban('Math.random', SAME + ';' + RAND_HINT), writable: true, configurable: true });
  defProp(G, 'eval', { value: ban('eval', RUN), writable: true, configurable: true });
  const F = ban('Function', RUN);
  F.prototype = Function.prototype;
  defProp(G, 'Function', { value: F, writable: true, configurable: true });
  defProp(Function.prototype, 'constructor', { value: F, writable: true, configurable: true });
  for (const f of [async function () {}, function* () {}, async function* () {}]) {
    defProp(getProto(f), 'constructor', { value: ban('函数构造器', RUN), writable: true, configurable: true });
  }
  // QuickJS 本来没有 console:给一个什么都不做的,插件里留着 console.log 不出错;开发者模式试跑时 log、info、warn、error、debug 交给宿主记日志
  const quiet = {};
  const said = { log: 1, info: 1, warn: 1, error: 1, debug: 1 };
  for (const k of ['log', 'info', 'warn', 'error', 'debug', 'trace', 'dir', 'table', 'assert', 'count', 'countReset', 'group', 'groupCollapsed', 'groupEnd', 'time', 'timeLog', 'timeEnd']) {
    put(
      quiet,
      k,
      logOn && apply(hasOwn, said, [k])
        ? function () {
            const args = [2, k];
            for (let i = 0; i < arguments.length; i++) put(args, i + 2, arguments[i]);
            apply(host, undefined, args);
          }
        : () => undefined,
    );
  }
  defProp(G, 'console', { value: quiet, writable: true, configurable: true });

  const describe = (e) => {
    try {
      return e instanceof Err ? Str(e.message) : Str(e);
    } catch (x) {
      return '插件抛出的错说不清';
    }
  };
  // 插件出手时没接住的错
  const failed = (e) => {
    const tag = e !== null && typeof e === 'object' && apply(hasOwn, e, ['__civHost']) ? e.__civHost : -1;
    const ie = IE !== undefined && e instanceof IE;
    return [1, describe(e), tag, ie && e.message === 'out of memory' ? 1 : ie && e.message === 'stack overflow' ? 2 : 0];
  };
  // 交回的东西要当场交回(不能是 Promise 那样的)
  const later = (r) => (typeof r === 'object' || typeof r === 'function') && typeof r.then === 'function';
`,ut=String.raw`(function (host, base, paramsJson, logOn) {
  'use strict';
  const KIND = '推演插件';
  const SAME = '同一个种子在哪里推都要得到同一段历史';
  const RAND_HINT = '随机数用 turn.rand';
${Se}
  function ask(kind, name, args) {
    const call = [kind, name];
    for (let i = 0; i < args.length; i++) put(call, call.length, args[i]);
    const w = apply(host, undefined, call);
    if (w[0] === null) hostThrow(w);
    return decode(w[0], w[1], w, 2);
  }
  const method = (kind, name) => (...args) => ask(kind, name, args);
  const rand = (a, b = 0, c = 0, d) => (d === undefined ? keyed(a, b, c) : keyed4(a, b, c, d));

  let def = null;
  let open = true;
  function sim(d) {
    if (!open) throw new Err('civAtlas.sim 只能在插件代码的顶层调用');
    if (def) throw new Err('civAtlas.sim 只能调用一次');
    if (d === null || typeof d !== 'object' || typeof d.act !== 'function') throw new TErr('civAtlas.sim 要给一个带 act 函数的对象');
    def = d;
  }
  defProp(G, 'civAtlas', { value: freeze({ sim, params: freeze(parse(paramsJson)) }), enumerable: true });

  const read = {};
  let readKeys = null;
  let cur = null;

  function act(text, patches) {
    const h = decode(text, patches, arguments, 2);
    cur = h;
    if (readKeys === null) {
      readKeys = h.rk;
      for (let i = 0; i < readKeys.length; i++) {
        const k = readKeys[i];
        if (has(h.rf, k)) put(read, k, method(0, k));
        else defProp(read, k, { get: () => cur.rd[k], enumerable: true, configurable: true });
      }
    }
    const turn = {};
    for (let i = 0; i < h.k.length; i++) {
      const k = h.k[i];
      put(turn, k, k === 'read' ? read : k === 'rand' ? rand : has(h.f, k) ? method(1, k) : h.d[k]);
    }
    try {
      const r = def.act(turn);
      if (r === undefined || r === null) return undefined;
      if (later(r)) throw new Err('回话要当场交回');
      return encode(r);
    } catch (e) {
      return failed(e);
    }
  }
  function ready() {
    open = false;
    if (!def) throw new Err('插件代码里没有用 civAtlas.sim({ act }) 登记');
  }
  return [act, ready];
})`,lt=String.raw`(function (host, base, paramsJson, logOn) {
  'use strict';
  const KIND = '地图插件';
  const SAME = '同一个种子在哪里生成都要长出同一张图';
  const RAND_HINT = '随机数用 d.rand';
${Se}
  const F32 = Float32Array;
  function ask(name, args) {
    const w0 = encode(args, '参数');
    const call = [0, name];
    for (let i = 1; i < w0.length; i++) put(call, call.length, w0[i]);
    const w = apply(host, undefined, call);
    if (w[0] === null) hostThrow(w);
    return decode(w[0], w[1], w, 2);
  }
  const method = (name) => (...args) => ask(name, args);
  const rand = (a = 0, b = 0, c = 0) => keyed(a, b, c);

  let def = null;
  let open = true;
  function map(d) {
    if (!open) throw new Err('civAtlas.map 只能在插件代码的顶层调用');
    if (def) throw new Err('civAtlas.map 只能调用一次');
    if (d === null || typeof d !== 'object') throw new TErr('civAtlas.map 要给一个对象,里面是各步的函数(height、climate、seaice、runoff、layers)');
    def = d;
  }
  const params = freeze(parse(paramsJson));
  defProp(G, 'civAtlas', { value: freeze({ map, params }), enumerable: true });

  function call(stage, text, patches) {
    const h = decode(text, patches, arguments, 3);
    const data = h.d;
    const P = new F32(data.xyz);
    const N = data.n;
    const K = data.kmPerUnit;
    const cell = (a) => (a | 0) === a && a >= 0 && a < N;
    const km = (a, b) => {
      if (!cell(a) || !cell(b)) throw new TErr('d.km(a, b) 的 a、b 要是地块编号(0 到 n − 1 的整数)');
      const dx = P[3 * a] - P[3 * b];
      const dy = P[3 * a + 1] - P[3 * b + 1];
      const dz = P[3 * a + 2] - P[3 * b + 2];
      return sqrt(dx * dx + dy * dy + dz * dz) * K;
    };
    const d = {};
    const ks = keys(data);
    for (let i = 0; i < ks.length; i++) put(d, ks[i], data[ks[i]]);
    for (let i = 0; i < h.f.length; i++) {
      const f = h.f[i];
      put(d, f, f === 'rand' ? rand : f === 'km' ? km : method(f));
    }
    put(d, 'params', params);
    try {
      const r = apply(def[stage], def, [d]);
      if (r === undefined || r === null) return undefined;
      if (later(r)) throw new Err('要当场交回,不能交回 Promise');
      return encode(r);
    } catch (e) {
      return failed(e);
    }
  }
  function ready(stagesJson) {
    open = false;
    if (!def) throw new Err('插件代码里没有用 civAtlas.map({ ... }) 登记');
    const st = parse(stagesJson);
    for (let i = 0; i < st.length; i++) {
      if (typeof def[st[i]] !== 'function') throw new Err('civAtlas.map 登记的对象里没有 ' + st[i] + ' 函数(清单的 map.stages 写了这一步)');
    }
  }
  return [call, ready];
})`;var tt=Object.freeze({__proto__:null,QuickJSModuleCallbacks:ye,QuickJSWASMModule:Ge,applyBaseRuntimeOptions:we,applyModuleEvalRuntimeOptions:ge});export{at as B,st as L,lt as M,ut as S,et as f,nt as l,ot as n,it as t};

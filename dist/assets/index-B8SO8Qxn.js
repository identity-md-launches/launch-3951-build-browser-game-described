(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var sv={exports:{}},Sc={},ov={exports:{}},ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fl=Symbol.for("react.element"),by=Symbol.for("react.portal"),Ry=Symbol.for("react.fragment"),Cy=Symbol.for("react.strict_mode"),Py=Symbol.for("react.profiler"),Ly=Symbol.for("react.provider"),Iy=Symbol.for("react.context"),Ny=Symbol.for("react.forward_ref"),Dy=Symbol.for("react.suspense"),Uy=Symbol.for("react.memo"),Fy=Symbol.for("react.lazy"),wm=Symbol.iterator;function Oy(n){return n===null||typeof n!="object"?null:(n=wm&&n[wm]||n["@@iterator"],typeof n=="function"?n:null)}var av={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lv=Object.assign,uv={};function Oo(n,e,t){this.props=n,this.context=e,this.refs=uv,this.updater=t||av}Oo.prototype.isReactComponent={};Oo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Oo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function cv(){}cv.prototype=Oo.prototype;function Vd(n,e,t){this.props=n,this.context=e,this.refs=uv,this.updater=t||av}var Wd=Vd.prototype=new cv;Wd.constructor=Vd;lv(Wd,Oo.prototype);Wd.isPureReactComponent=!0;var Em=Array.isArray,fv=Object.prototype.hasOwnProperty,Xd={current:null},hv={key:!0,ref:!0,__self:!0,__source:!0};function dv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)fv.call(e,i)&&!hv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:fl,type:n,key:s,ref:o,props:r,_owner:Xd.current}}function zy(n,e){return{$$typeof:fl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Yd(n){return typeof n=="object"&&n!==null&&n.$$typeof===fl}function ky(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Tm=/\/+/g;function Vc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?ky(""+n.key):e.toString(36)}function xu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case fl:case by:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Vc(o,0):i,Em(r)?(t="",n!=null&&(t=n.replace(Tm,"$&/")+"/"),xu(r,e,t,"",function(u){return u})):r!=null&&(Yd(r)&&(r=zy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Tm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Em(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Vc(s,a);o+=xu(s,e,t,l,r)}else if(l=Oy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Vc(s,a++),o+=xu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function xl(n,e,t){if(n==null)return n;var i=[],r=0;return xu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function By(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var On={current:null},yu={transition:null},Hy={ReactCurrentDispatcher:On,ReactCurrentBatchConfig:yu,ReactCurrentOwner:Xd};function pv(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:xl,forEach:function(n,e,t){xl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return xl(n,function(){e++}),e},toArray:function(n){return xl(n,function(e){return e})||[]},only:function(n){if(!Yd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ot.Component=Oo;ot.Fragment=Ry;ot.Profiler=Py;ot.PureComponent=Vd;ot.StrictMode=Cy;ot.Suspense=Dy;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Hy;ot.act=pv;ot.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=lv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Xd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)fv.call(e,l)&&!hv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:fl,type:n.type,key:r,ref:s,props:i,_owner:o}};ot.createContext=function(n){return n={$$typeof:Iy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Ly,_context:n},n.Consumer=n};ot.createElement=dv;ot.createFactory=function(n){var e=dv.bind(null,n);return e.type=n,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(n){return{$$typeof:Ny,render:n}};ot.isValidElement=Yd;ot.lazy=function(n){return{$$typeof:Fy,_payload:{_status:-1,_result:n},_init:By}};ot.memo=function(n,e){return{$$typeof:Uy,type:n,compare:e===void 0?null:e}};ot.startTransition=function(n){var e=yu.transition;yu.transition={};try{n()}finally{yu.transition=e}};ot.unstable_act=pv;ot.useCallback=function(n,e){return On.current.useCallback(n,e)};ot.useContext=function(n){return On.current.useContext(n)};ot.useDebugValue=function(){};ot.useDeferredValue=function(n){return On.current.useDeferredValue(n)};ot.useEffect=function(n,e){return On.current.useEffect(n,e)};ot.useId=function(){return On.current.useId()};ot.useImperativeHandle=function(n,e,t){return On.current.useImperativeHandle(n,e,t)};ot.useInsertionEffect=function(n,e){return On.current.useInsertionEffect(n,e)};ot.useLayoutEffect=function(n,e){return On.current.useLayoutEffect(n,e)};ot.useMemo=function(n,e){return On.current.useMemo(n,e)};ot.useReducer=function(n,e,t){return On.current.useReducer(n,e,t)};ot.useRef=function(n){return On.current.useRef(n)};ot.useState=function(n){return On.current.useState(n)};ot.useSyncExternalStore=function(n,e,t){return On.current.useSyncExternalStore(n,e,t)};ot.useTransition=function(){return On.current.useTransition()};ot.version="18.3.1";ov.exports=ot;var Ma=ov.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gy=Ma,Vy=Symbol.for("react.element"),Wy=Symbol.for("react.fragment"),Xy=Object.prototype.hasOwnProperty,Yy=Gy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,qy={key:!0,ref:!0,__self:!0,__source:!0};function mv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Xy.call(e,i)&&!qy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Vy,type:n,key:s,ref:o,props:r,_owner:Yy.current}}Sc.Fragment=Wy;Sc.jsx=mv;Sc.jsxs=mv;sv.exports=Sc;var gv=sv.exports;const Su={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},$y="arcade-sdk",Ky="arcade-host",vv=2,eh=/^[a-z][a-z0-9-]{1,23}$/,_v=4096;let Mu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Su,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Am=!1,th=new Set,nh="",ih=null,wa=!1,rh=null,fa=!1,wu="",ha=null;function ls(n){window.parent!==window&&window.parent.postMessage({ns:$y,v:vv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==Ky||e.v!==vv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(th=new Set(e.owned.filter(t=>typeof t=="string"&&eh.test(t))),typeof e.saved=="string"&&e.saved.length<=_v&&(nh=e.saved),fa=e.store===!0,wu=typeof e.coin=="string"&&eh.test(e.coin)?e.coin:"",ha==null||ha(),ha=null):e.type==="continue"&&wa&&ih?(wa=!1,ih()):e.type==="pause"&&rh&&rh())});function Zy(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ha=()=>{window.clearTimeout(t),e()},ls({type:"hello"})})}const mn={ready(){Am||(Am=!0,ls({type:"ready"}))},gameplayStart(){wa=!1,ls({type:"gameplayStart"})},gameOver(n,e){wa=!e,ls({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Mu=n},owns(n){return th.has(n)},setOwnedForPreview(n){th=new Set(n.filter(e=>eh.test(e)))},onContinue(n){ih=n},onPause(n){rh=n},hasStore(){return fa},hasContinue(){return fa&&wu!==""},openStore(){fa&&ls({type:"store"})},offerContinue(){fa&&wu&&wa&&ls({type:"store",item:wu})},loadSaved(){return nh},save(n){n.length>_v||(nh=n,ls({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Mu,stats:{...Mu.stats},camera:[...Mu.camera]}),writable:!1,configurable:!1});var xv={exports:{}},si={},yv={exports:{}},Sv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(W,k){var X=W.length;W.push(k);e:for(;0<X;){var q=X-1>>>1,me=W[q];if(0<r(me,k))W[q]=k,W[X]=me,X=q;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var k=W[0],X=W.pop();if(X!==k){W[0]=X;e:for(var q=0,me=W.length,Ie=me>>>1;q<Ie;){var Q=2*(q+1)-1,de=W[Q],ve=Q+1,_e=W[ve];if(0>r(de,X))ve<me&&0>r(_e,de)?(W[q]=_e,W[ve]=X,q=ve):(W[q]=de,W[Q]=X,q=Q);else if(ve<me&&0>r(_e,X))W[q]=_e,W[ve]=X,q=ve;else break e}}return k}function r(W,k){var X=W.sortIndex-k.sortIndex;return X!==0?X:W.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,d=3,p=!1,g=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(W){for(var k=t(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=W)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=t(u)}}function M(W){if(y=!1,S(W),!g)if(t(l)!==null)g=!0,V(E);else{var k=t(u);k!==null&&D(M,k.startTime-W)}}function E(W,k){g=!1,y&&(y=!1,f(x),x=-1),p=!0;var X=d;try{for(S(k),h=t(l);h!==null&&(!(h.expirationTime>k)||W&&!C());){var q=h.callback;if(typeof q=="function"){h.callback=null,d=h.priorityLevel;var me=q(h.expirationTime<=k);k=n.unstable_now(),typeof me=="function"?h.callback=me:h===t(l)&&i(l),S(k)}else i(l);h=t(l)}if(h!==null)var Ie=!0;else{var Q=t(u);Q!==null&&D(M,Q.startTime-k),Ie=!1}return Ie}finally{h=null,d=X,p=!1}}var w=!1,m=null,x=-1,R=5,A=-1;function C(){return!(n.unstable_now()-A<R)}function N(){if(m!==null){var W=n.unstable_now();A=W;var k=!0;try{k=m(!0,W)}finally{k?B():(w=!1,m=null)}}else w=!1}var B;if(typeof v=="function")B=function(){v(N)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,F=P.port2;P.port1.onmessage=N,B=function(){F.postMessage(null)}}else B=function(){_(N,0)};function V(W){m=W,w||(w=!0,B())}function D(W,k){x=_(function(){W(n.unstable_now())},k)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(W){W.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,V(E))},n.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<W?Math.floor(1e3/W):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(W){switch(d){case 1:case 2:case 3:var k=3;break;default:k=d}var X=d;d=k;try{return W()}finally{d=X}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(W,k){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var X=d;d=W;try{return k()}finally{d=X}},n.unstable_scheduleCallback=function(W,k,X){var q=n.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?q+X:q):X=q,W){case 1:var me=-1;break;case 2:me=250;break;case 5:me=1073741823;break;case 4:me=1e4;break;default:me=5e3}return me=X+me,W={id:c++,callback:k,priorityLevel:W,startTime:X,expirationTime:me,sortIndex:-1},X>q?(W.sortIndex=X,e(u,W),t(l)===null&&W===t(u)&&(y?(f(x),x=-1):y=!0,D(M,X-q))):(W.sortIndex=me,e(l,W),g||p||(g=!0,V(E))),W},n.unstable_shouldYield=C,n.unstable_wrapCallback=function(W){var k=d;return function(){var X=d;d=k;try{return W.apply(this,arguments)}finally{d=X}}}})(Sv);yv.exports=Sv;var Jy=yv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qy=Ma,ri=Jy;function Se(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Mv=new Set,Fa={};function bs(n,e){yo(n,e),yo(n+"Capture",e)}function yo(n,e){for(Fa[n]=e,n=0;n<e.length;n++)Mv.add(e[n])}var dr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sh=Object.prototype.hasOwnProperty,jy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,bm={},Rm={};function eS(n){return sh.call(Rm,n)?!0:sh.call(bm,n)?!1:jy.test(n)?Rm[n]=!0:(bm[n]=!0,!1)}function tS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function nS(n,e,t,i){if(e===null||typeof e>"u"||tS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function zn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var hn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){hn[n]=new zn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];hn[e]=new zn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){hn[n]=new zn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){hn[n]=new zn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){hn[n]=new zn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){hn[n]=new zn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){hn[n]=new zn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){hn[n]=new zn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){hn[n]=new zn(n,5,!1,n.toLowerCase(),null,!1,!1)});var qd=/[\-:]([a-z])/g;function $d(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(qd,$d);hn[e]=new zn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(qd,$d);hn[e]=new zn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(qd,$d);hn[e]=new zn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){hn[n]=new zn(n,1,!1,n.toLowerCase(),null,!1,!1)});hn.xlinkHref=new zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){hn[n]=new zn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Kd(n,e,t,i){var r=hn.hasOwnProperty(e)?hn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(nS(e,t,r,i)&&(t=null),i||r===null?eS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var _r=Qy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,yl=Symbol.for("react.element"),Js=Symbol.for("react.portal"),Qs=Symbol.for("react.fragment"),Zd=Symbol.for("react.strict_mode"),oh=Symbol.for("react.profiler"),wv=Symbol.for("react.provider"),Ev=Symbol.for("react.context"),Jd=Symbol.for("react.forward_ref"),ah=Symbol.for("react.suspense"),lh=Symbol.for("react.suspense_list"),Qd=Symbol.for("react.memo"),Ar=Symbol.for("react.lazy"),Tv=Symbol.for("react.offscreen"),Cm=Symbol.iterator;function Yo(n){return n===null||typeof n!="object"?null:(n=Cm&&n[Cm]||n["@@iterator"],typeof n=="function"?n:null)}var Ot=Object.assign,Wc;function da(n){if(Wc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Wc=e&&e[1]||""}return`
`+Wc+n}var Xc=!1;function Yc(n,e){if(!n||Xc)return"";Xc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Xc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?da(n):""}function iS(n){switch(n.tag){case 5:return da(n.type);case 16:return da("Lazy");case 13:return da("Suspense");case 19:return da("SuspenseList");case 0:case 2:case 15:return n=Yc(n.type,!1),n;case 11:return n=Yc(n.type.render,!1),n;case 1:return n=Yc(n.type,!0),n;default:return""}}function uh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Qs:return"Fragment";case Js:return"Portal";case oh:return"Profiler";case Zd:return"StrictMode";case ah:return"Suspense";case lh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Ev:return(n.displayName||"Context")+".Consumer";case wv:return(n._context.displayName||"Context")+".Provider";case Jd:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Qd:return e=n.displayName||null,e!==null?e:uh(n.type)||"Memo";case Ar:e=n._payload,n=n._init;try{return uh(n(e))}catch{}}return null}function rS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return uh(e);case 8:return e===Zd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Xr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Av(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function sS(n){var e=Av(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Sl(n){n._valueTracker||(n._valueTracker=sS(n))}function bv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Av(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Hu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ch(n,e){var t=e.checked;return Ot({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Pm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Xr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Rv(n,e){e=e.checked,e!=null&&Kd(n,"checked",e,!1)}function fh(n,e){Rv(n,e);var t=Xr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?hh(n,e.type,t):e.hasOwnProperty("defaultValue")&&hh(n,e.type,Xr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Lm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function hh(n,e,t){(e!=="number"||Hu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var pa=Array.isArray;function co(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Xr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function dh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Se(91));return Ot({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Im(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Se(92));if(pa(t)){if(1<t.length)throw Error(Se(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Xr(t)}}function Cv(n,e){var t=Xr(e.value),i=Xr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Nm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Pv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ph(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Pv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ml,Lv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Ml=Ml||document.createElement("div"),Ml.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ml.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Oa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ea={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},oS=["Webkit","ms","Moz","O"];Object.keys(Ea).forEach(function(n){oS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ea[e]=Ea[n]})});function Iv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ea.hasOwnProperty(n)&&Ea[n]?(""+e).trim():e+"px"}function Nv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Iv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var aS=Ot({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mh(n,e){if(e){if(aS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Se(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Se(62))}}function gh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vh=null;function jd(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var _h=null,fo=null,ho=null;function Dm(n){if(n=pl(n)){if(typeof _h!="function")throw Error(Se(280));var e=n.stateNode;e&&(e=Ac(e),_h(n.stateNode,n.type,e))}}function Dv(n){fo?ho?ho.push(n):ho=[n]:fo=n}function Uv(){if(fo){var n=fo,e=ho;if(ho=fo=null,Dm(n),e)for(n=0;n<e.length;n++)Dm(e[n])}}function Fv(n,e){return n(e)}function Ov(){}var qc=!1;function zv(n,e,t){if(qc)return n(e,t);qc=!0;try{return Fv(n,e,t)}finally{qc=!1,(fo!==null||ho!==null)&&(Ov(),Uv())}}function za(n,e){var t=n.stateNode;if(t===null)return null;var i=Ac(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Se(231,e,typeof t));return t}var xh=!1;if(dr)try{var qo={};Object.defineProperty(qo,"passive",{get:function(){xh=!0}}),window.addEventListener("test",qo,qo),window.removeEventListener("test",qo,qo)}catch{xh=!1}function lS(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Ta=!1,Gu=null,Vu=!1,yh=null,uS={onError:function(n){Ta=!0,Gu=n}};function cS(n,e,t,i,r,s,o,a,l){Ta=!1,Gu=null,lS.apply(uS,arguments)}function fS(n,e,t,i,r,s,o,a,l){if(cS.apply(this,arguments),Ta){if(Ta){var u=Gu;Ta=!1,Gu=null}else throw Error(Se(198));Vu||(Vu=!0,yh=u)}}function Rs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function kv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Um(n){if(Rs(n)!==n)throw Error(Se(188))}function hS(n){var e=n.alternate;if(!e){if(e=Rs(n),e===null)throw Error(Se(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Um(r),n;if(s===i)return Um(r),e;s=s.sibling}throw Error(Se(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Se(189))}}if(t.alternate!==i)throw Error(Se(190))}if(t.tag!==3)throw Error(Se(188));return t.stateNode.current===t?n:e}function Bv(n){return n=hS(n),n!==null?Hv(n):null}function Hv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Hv(n);if(e!==null)return e;n=n.sibling}return null}var Gv=ri.unstable_scheduleCallback,Fm=ri.unstable_cancelCallback,dS=ri.unstable_shouldYield,pS=ri.unstable_requestPaint,Gt=ri.unstable_now,mS=ri.unstable_getCurrentPriorityLevel,ep=ri.unstable_ImmediatePriority,Vv=ri.unstable_UserBlockingPriority,Wu=ri.unstable_NormalPriority,gS=ri.unstable_LowPriority,Wv=ri.unstable_IdlePriority,Mc=null,Xi=null;function vS(n){if(Xi&&typeof Xi.onCommitFiberRoot=="function")try{Xi.onCommitFiberRoot(Mc,n,void 0,(n.current.flags&128)===128)}catch{}}var Li=Math.clz32?Math.clz32:yS,_S=Math.log,xS=Math.LN2;function yS(n){return n>>>=0,n===0?32:31-(_S(n)/xS|0)|0}var wl=64,El=4194304;function ma(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Xu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ma(a):(s&=o,s!==0&&(i=ma(s)))}else o=t&~r,o!==0?i=ma(o):s!==0&&(i=ma(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Li(e),r=1<<t,i|=n[t],e&=~r;return i}function SS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function MS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Li(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=SS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Sh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Xv(){var n=wl;return wl<<=1,!(wl&4194240)&&(wl=64),n}function $c(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function hl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Li(e),n[e]=t}function wS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Li(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function tp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Li(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var xt=0;function Yv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var qv,np,$v,Kv,Zv,Mh=!1,Tl=[],Fr=null,Or=null,zr=null,ka=new Map,Ba=new Map,Cr=[],ES="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Om(n,e){switch(n){case"focusin":case"focusout":Fr=null;break;case"dragenter":case"dragleave":Or=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":ka.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ba.delete(e.pointerId)}}function $o(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=pl(e),e!==null&&np(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function TS(n,e,t,i,r){switch(e){case"focusin":return Fr=$o(Fr,n,e,t,i,r),!0;case"dragenter":return Or=$o(Or,n,e,t,i,r),!0;case"mouseover":return zr=$o(zr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ka.set(s,$o(ka.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ba.set(s,$o(Ba.get(s)||null,n,e,t,i,r)),!0}return!1}function Jv(n){var e=hs(n.target);if(e!==null){var t=Rs(e);if(t!==null){if(e=t.tag,e===13){if(e=kv(t),e!==null){n.blockedOn=e,Zv(n.priority,function(){$v(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Eu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=wh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);vh=i,t.target.dispatchEvent(i),vh=null}else return e=pl(t),e!==null&&np(e),n.blockedOn=t,!1;e.shift()}return!0}function zm(n,e,t){Eu(n)&&t.delete(e)}function AS(){Mh=!1,Fr!==null&&Eu(Fr)&&(Fr=null),Or!==null&&Eu(Or)&&(Or=null),zr!==null&&Eu(zr)&&(zr=null),ka.forEach(zm),Ba.forEach(zm)}function Ko(n,e){n.blockedOn===e&&(n.blockedOn=null,Mh||(Mh=!0,ri.unstable_scheduleCallback(ri.unstable_NormalPriority,AS)))}function Ha(n){function e(r){return Ko(r,n)}if(0<Tl.length){Ko(Tl[0],n);for(var t=1;t<Tl.length;t++){var i=Tl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Fr!==null&&Ko(Fr,n),Or!==null&&Ko(Or,n),zr!==null&&Ko(zr,n),ka.forEach(e),Ba.forEach(e),t=0;t<Cr.length;t++)i=Cr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Cr.length&&(t=Cr[0],t.blockedOn===null);)Jv(t),t.blockedOn===null&&Cr.shift()}var po=_r.ReactCurrentBatchConfig,Yu=!0;function bS(n,e,t,i){var r=xt,s=po.transition;po.transition=null;try{xt=1,ip(n,e,t,i)}finally{xt=r,po.transition=s}}function RS(n,e,t,i){var r=xt,s=po.transition;po.transition=null;try{xt=4,ip(n,e,t,i)}finally{xt=r,po.transition=s}}function ip(n,e,t,i){if(Yu){var r=wh(n,e,t,i);if(r===null)sf(n,e,i,qu,t),Om(n,i);else if(TS(r,n,e,t,i))i.stopPropagation();else if(Om(n,i),e&4&&-1<ES.indexOf(n)){for(;r!==null;){var s=pl(r);if(s!==null&&qv(s),s=wh(n,e,t,i),s===null&&sf(n,e,i,qu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else sf(n,e,i,null,t)}}var qu=null;function wh(n,e,t,i){if(qu=null,n=jd(i),n=hs(n),n!==null)if(e=Rs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=kv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return qu=n,null}function Qv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(mS()){case ep:return 1;case Vv:return 4;case Wu:case gS:return 16;case Wv:return 536870912;default:return 16}default:return 16}}var Ir=null,rp=null,Tu=null;function jv(){if(Tu)return Tu;var n,e=rp,t=e.length,i,r="value"in Ir?Ir.value:Ir.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Tu=r.slice(n,1<i?1-i:void 0)}function Au(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Al(){return!0}function km(){return!1}function oi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Al:km,this.isPropagationStopped=km,this}return Ot(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),e}var zo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sp=oi(zo),dl=Ot({},zo,{view:0,detail:0}),CS=oi(dl),Kc,Zc,Zo,wc=Ot({},dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:op,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Zo&&(Zo&&n.type==="mousemove"?(Kc=n.screenX-Zo.screenX,Zc=n.screenY-Zo.screenY):Zc=Kc=0,Zo=n),Kc)},movementY:function(n){return"movementY"in n?n.movementY:Zc}}),Bm=oi(wc),PS=Ot({},wc,{dataTransfer:0}),LS=oi(PS),IS=Ot({},dl,{relatedTarget:0}),Jc=oi(IS),NS=Ot({},zo,{animationName:0,elapsedTime:0,pseudoElement:0}),DS=oi(NS),US=Ot({},zo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),FS=oi(US),OS=Ot({},zo,{data:0}),Hm=oi(OS),zS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},BS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function HS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=BS[n])?!!e[n]:!1}function op(){return HS}var GS=Ot({},dl,{key:function(n){if(n.key){var e=zS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Au(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?kS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:op,charCode:function(n){return n.type==="keypress"?Au(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Au(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),VS=oi(GS),WS=Ot({},wc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gm=oi(WS),XS=Ot({},dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:op}),YS=oi(XS),qS=Ot({},zo,{propertyName:0,elapsedTime:0,pseudoElement:0}),$S=oi(qS),KS=Ot({},wc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),ZS=oi(KS),JS=[9,13,27,32],ap=dr&&"CompositionEvent"in window,Aa=null;dr&&"documentMode"in document&&(Aa=document.documentMode);var QS=dr&&"TextEvent"in window&&!Aa,e_=dr&&(!ap||Aa&&8<Aa&&11>=Aa),Vm=" ",Wm=!1;function t_(n,e){switch(n){case"keyup":return JS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function n_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var js=!1;function jS(n,e){switch(n){case"compositionend":return n_(e);case"keypress":return e.which!==32?null:(Wm=!0,Vm);case"textInput":return n=e.data,n===Vm&&Wm?null:n;default:return null}}function eM(n,e){if(js)return n==="compositionend"||!ap&&t_(n,e)?(n=jv(),Tu=rp=Ir=null,js=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return e_&&e.locale!=="ko"?null:e.data;default:return null}}var tM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!tM[n.type]:e==="textarea"}function i_(n,e,t,i){Dv(i),e=$u(e,"onChange"),0<e.length&&(t=new sp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ba=null,Ga=null;function nM(n){p_(n,0)}function Ec(n){var e=no(n);if(bv(e))return n}function iM(n,e){if(n==="change")return e}var r_=!1;if(dr){var Qc;if(dr){var jc="oninput"in document;if(!jc){var Ym=document.createElement("div");Ym.setAttribute("oninput","return;"),jc=typeof Ym.oninput=="function"}Qc=jc}else Qc=!1;r_=Qc&&(!document.documentMode||9<document.documentMode)}function qm(){ba&&(ba.detachEvent("onpropertychange",s_),Ga=ba=null)}function s_(n){if(n.propertyName==="value"&&Ec(Ga)){var e=[];i_(e,Ga,n,jd(n)),zv(nM,e)}}function rM(n,e,t){n==="focusin"?(qm(),ba=e,Ga=t,ba.attachEvent("onpropertychange",s_)):n==="focusout"&&qm()}function sM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ec(Ga)}function oM(n,e){if(n==="click")return Ec(e)}function aM(n,e){if(n==="input"||n==="change")return Ec(e)}function lM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ui=typeof Object.is=="function"?Object.is:lM;function Va(n,e){if(Ui(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!sh.call(e,r)||!Ui(n[r],e[r]))return!1}return!0}function $m(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Km(n,e){var t=$m(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=$m(t)}}function o_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?o_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function a_(){for(var n=window,e=Hu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Hu(n.document)}return e}function lp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function uM(n){var e=a_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&o_(t.ownerDocument.documentElement,t)){if(i!==null&&lp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Km(t,s);var o=Km(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var cM=dr&&"documentMode"in document&&11>=document.documentMode,eo=null,Eh=null,Ra=null,Th=!1;function Zm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Th||eo==null||eo!==Hu(i)||(i=eo,"selectionStart"in i&&lp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ra&&Va(Ra,i)||(Ra=i,i=$u(Eh,"onSelect"),0<i.length&&(e=new sp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=eo)))}function bl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var to={animationend:bl("Animation","AnimationEnd"),animationiteration:bl("Animation","AnimationIteration"),animationstart:bl("Animation","AnimationStart"),transitionend:bl("Transition","TransitionEnd")},ef={},l_={};dr&&(l_=document.createElement("div").style,"AnimationEvent"in window||(delete to.animationend.animation,delete to.animationiteration.animation,delete to.animationstart.animation),"TransitionEvent"in window||delete to.transitionend.transition);function Tc(n){if(ef[n])return ef[n];if(!to[n])return n;var e=to[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in l_)return ef[n]=e[t];return n}var u_=Tc("animationend"),c_=Tc("animationiteration"),f_=Tc("animationstart"),h_=Tc("transitionend"),d_=new Map,Jm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Jr(n,e){d_.set(n,e),bs(e,[n])}for(var tf=0;tf<Jm.length;tf++){var nf=Jm[tf],fM=nf.toLowerCase(),hM=nf[0].toUpperCase()+nf.slice(1);Jr(fM,"on"+hM)}Jr(u_,"onAnimationEnd");Jr(c_,"onAnimationIteration");Jr(f_,"onAnimationStart");Jr("dblclick","onDoubleClick");Jr("focusin","onFocus");Jr("focusout","onBlur");Jr(h_,"onTransitionEnd");yo("onMouseEnter",["mouseout","mouseover"]);yo("onMouseLeave",["mouseout","mouseover"]);yo("onPointerEnter",["pointerout","pointerover"]);yo("onPointerLeave",["pointerout","pointerover"]);bs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bs("onBeforeInput",["compositionend","keypress","textInput","paste"]);bs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ga="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ga));function Qm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,fS(i,e,void 0,n),n.currentTarget=null}function p_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Qm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Qm(r,a,u),s=l}}}if(Vu)throw n=yh,Vu=!1,yh=null,n}function Tt(n,e){var t=e[Ph];t===void 0&&(t=e[Ph]=new Set);var i=n+"__bubble";t.has(i)||(m_(e,n,2,!1),t.add(i))}function rf(n,e,t){var i=0;e&&(i|=4),m_(t,n,i,e)}var Rl="_reactListening"+Math.random().toString(36).slice(2);function Wa(n){if(!n[Rl]){n[Rl]=!0,Mv.forEach(function(t){t!=="selectionchange"&&(dM.has(t)||rf(t,!1,n),rf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Rl]||(e[Rl]=!0,rf("selectionchange",!1,e))}}function m_(n,e,t,i){switch(Qv(e)){case 1:var r=bS;break;case 4:r=RS;break;default:r=ip}t=r.bind(null,e,t,n),r=void 0,!xh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function sf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=hs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}zv(function(){var u=s,c=jd(t),h=[];e:{var d=d_.get(n);if(d!==void 0){var p=sp,g=n;switch(n){case"keypress":if(Au(t)===0)break e;case"keydown":case"keyup":p=VS;break;case"focusin":g="focus",p=Jc;break;case"focusout":g="blur",p=Jc;break;case"beforeblur":case"afterblur":p=Jc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=LS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=YS;break;case u_:case c_:case f_:p=DS;break;case h_:p=$S;break;case"scroll":p=CS;break;case"wheel":p=ZS;break;case"copy":case"cut":case"paste":p=FS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Gm}var y=(e&4)!==0,_=!y&&n==="scroll",f=y?d!==null?d+"Capture":null:d;y=[];for(var v=u,S;v!==null;){S=v;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,f!==null&&(M=za(v,f),M!=null&&y.push(Xa(v,M,S)))),_)break;v=v.return}0<y.length&&(d=new p(d,g,null,t,c),h.push({event:d,listeners:y}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==vh&&(g=t.relatedTarget||t.fromElement)&&(hs(g)||g[pr]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?hs(g):null,g!==null&&(_=Rs(g),g!==_||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(y=Bm,M="onMouseLeave",f="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(y=Gm,M="onPointerLeave",f="onPointerEnter",v="pointer"),_=p==null?d:no(p),S=g==null?d:no(g),d=new y(M,v+"leave",p,t,c),d.target=_,d.relatedTarget=S,M=null,hs(c)===u&&(y=new y(f,v+"enter",g,t,c),y.target=S,y.relatedTarget=_,M=y),_=M,p&&g)t:{for(y=p,f=g,v=0,S=y;S;S=Ps(S))v++;for(S=0,M=f;M;M=Ps(M))S++;for(;0<v-S;)y=Ps(y),v--;for(;0<S-v;)f=Ps(f),S--;for(;v--;){if(y===f||f!==null&&y===f.alternate)break t;y=Ps(y),f=Ps(f)}y=null}else y=null;p!==null&&jm(h,d,p,y,!1),g!==null&&_!==null&&jm(h,_,g,y,!0)}}e:{if(d=u?no(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var E=iM;else if(Xm(d))if(r_)E=aM;else{E=sM;var w=rM}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=oM);if(E&&(E=E(n,u))){i_(h,E,t,c);break e}w&&w(n,d,u),n==="focusout"&&(w=d._wrapperState)&&w.controlled&&d.type==="number"&&hh(d,"number",d.value)}switch(w=u?no(u):window,n){case"focusin":(Xm(w)||w.contentEditable==="true")&&(eo=w,Eh=u,Ra=null);break;case"focusout":Ra=Eh=eo=null;break;case"mousedown":Th=!0;break;case"contextmenu":case"mouseup":case"dragend":Th=!1,Zm(h,t,c);break;case"selectionchange":if(cM)break;case"keydown":case"keyup":Zm(h,t,c)}var m;if(ap)e:{switch(n){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else js?t_(n,t)&&(x="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(x="onCompositionStart");x&&(e_&&t.locale!=="ko"&&(js||x!=="onCompositionStart"?x==="onCompositionEnd"&&js&&(m=jv()):(Ir=c,rp="value"in Ir?Ir.value:Ir.textContent,js=!0)),w=$u(u,x),0<w.length&&(x=new Hm(x,n,null,t,c),h.push({event:x,listeners:w}),m?x.data=m:(m=n_(t),m!==null&&(x.data=m)))),(m=QS?jS(n,t):eM(n,t))&&(u=$u(u,"onBeforeInput"),0<u.length&&(c=new Hm("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=m))}p_(h,e)})}function Xa(n,e,t){return{instance:n,listener:e,currentTarget:t}}function $u(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=za(n,t),s!=null&&i.unshift(Xa(n,s,r)),s=za(n,e),s!=null&&i.push(Xa(n,s,r))),n=n.return}return i}function Ps(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function jm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=za(t,s),l!=null&&o.unshift(Xa(t,l,a))):r||(l=za(t,s),l!=null&&o.push(Xa(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var pM=/\r\n?/g,mM=/\u0000|\uFFFD/g;function e0(n){return(typeof n=="string"?n:""+n).replace(pM,`
`).replace(mM,"")}function Cl(n,e,t){if(e=e0(e),e0(n)!==e&&t)throw Error(Se(425))}function Ku(){}var Ah=null,bh=null;function Rh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ch=typeof setTimeout=="function"?setTimeout:void 0,gM=typeof clearTimeout=="function"?clearTimeout:void 0,t0=typeof Promise=="function"?Promise:void 0,vM=typeof queueMicrotask=="function"?queueMicrotask:typeof t0<"u"?function(n){return t0.resolve(null).then(n).catch(_M)}:Ch;function _M(n){setTimeout(function(){throw n})}function of(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ha(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ha(e)}function kr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function n0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var ko=Math.random().toString(36).slice(2),Vi="__reactFiber$"+ko,Ya="__reactProps$"+ko,pr="__reactContainer$"+ko,Ph="__reactEvents$"+ko,xM="__reactListeners$"+ko,yM="__reactHandles$"+ko;function hs(n){var e=n[Vi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[pr]||t[Vi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=n0(n);n!==null;){if(t=n[Vi])return t;n=n0(n)}return e}n=t,t=n.parentNode}return null}function pl(n){return n=n[Vi]||n[pr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function no(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Se(33))}function Ac(n){return n[Ya]||null}var Lh=[],io=-1;function Qr(n){return{current:n}}function At(n){0>io||(n.current=Lh[io],Lh[io]=null,io--)}function Et(n,e){io++,Lh[io]=n.current,n.current=e}var Yr={},Tn=Qr(Yr),Wn=Qr(!1),xs=Yr;function So(n,e){var t=n.type.contextTypes;if(!t)return Yr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Xn(n){return n=n.childContextTypes,n!=null}function Zu(){At(Wn),At(Tn)}function i0(n,e,t){if(Tn.current!==Yr)throw Error(Se(168));Et(Tn,e),Et(Wn,t)}function g_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Se(108,rS(n)||"Unknown",r));return Ot({},t,i)}function Ju(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Yr,xs=Tn.current,Et(Tn,n),Et(Wn,Wn.current),!0}function r0(n,e,t){var i=n.stateNode;if(!i)throw Error(Se(169));t?(n=g_(n,e,xs),i.__reactInternalMemoizedMergedChildContext=n,At(Wn),At(Tn),Et(Tn,n)):At(Wn),Et(Wn,t)}var sr=null,bc=!1,af=!1;function v_(n){sr===null?sr=[n]:sr.push(n)}function SM(n){bc=!0,v_(n)}function jr(){if(!af&&sr!==null){af=!0;var n=0,e=xt;try{var t=sr;for(xt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}sr=null,bc=!1}catch(r){throw sr!==null&&(sr=sr.slice(n+1)),Gv(ep,jr),r}finally{xt=e,af=!1}}return null}var ro=[],so=0,Qu=null,ju=0,ci=[],fi=0,ys=null,ar=1,lr="";function us(n,e){ro[so++]=ju,ro[so++]=Qu,Qu=n,ju=e}function __(n,e,t){ci[fi++]=ar,ci[fi++]=lr,ci[fi++]=ys,ys=n;var i=ar;n=lr;var r=32-Li(i)-1;i&=~(1<<r),t+=1;var s=32-Li(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ar=1<<32-Li(e)+r|t<<r|i,lr=s+n}else ar=1<<s|t<<r|i,lr=n}function up(n){n.return!==null&&(us(n,1),__(n,1,0))}function cp(n){for(;n===Qu;)Qu=ro[--so],ro[so]=null,ju=ro[--so],ro[so]=null;for(;n===ys;)ys=ci[--fi],ci[fi]=null,lr=ci[--fi],ci[fi]=null,ar=ci[--fi],ci[fi]=null}var ii=null,ni=null,Rt=!1,Ri=null;function x_(n,e){var t=di(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function s0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ii=n,ni=kr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ii=n,ni=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ys!==null?{id:ar,overflow:lr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=di(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ii=n,ni=null,!0):!1;default:return!1}}function Ih(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Nh(n){if(Rt){var e=ni;if(e){var t=e;if(!s0(n,e)){if(Ih(n))throw Error(Se(418));e=kr(t.nextSibling);var i=ii;e&&s0(n,e)?x_(i,t):(n.flags=n.flags&-4097|2,Rt=!1,ii=n)}}else{if(Ih(n))throw Error(Se(418));n.flags=n.flags&-4097|2,Rt=!1,ii=n}}}function o0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ii=n}function Pl(n){if(n!==ii)return!1;if(!Rt)return o0(n),Rt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Rh(n.type,n.memoizedProps)),e&&(e=ni)){if(Ih(n))throw y_(),Error(Se(418));for(;e;)x_(n,e),e=kr(e.nextSibling)}if(o0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Se(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ni=kr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ni=null}}else ni=ii?kr(n.stateNode.nextSibling):null;return!0}function y_(){for(var n=ni;n;)n=kr(n.nextSibling)}function Mo(){ni=ii=null,Rt=!1}function fp(n){Ri===null?Ri=[n]:Ri.push(n)}var MM=_r.ReactCurrentBatchConfig;function Jo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Se(309));var i=t.stateNode}if(!i)throw Error(Se(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Se(284));if(!t._owner)throw Error(Se(290,n))}return n}function Ll(n,e){throw n=Object.prototype.toString.call(e),Error(Se(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function a0(n){var e=n._init;return e(n._payload)}function S_(n){function e(f,v){if(n){var S=f.deletions;S===null?(f.deletions=[v],f.flags|=16):S.push(v)}}function t(f,v){if(!n)return null;for(;v!==null;)e(f,v),v=v.sibling;return null}function i(f,v){for(f=new Map;v!==null;)v.key!==null?f.set(v.key,v):f.set(v.index,v),v=v.sibling;return f}function r(f,v){return f=Vr(f,v),f.index=0,f.sibling=null,f}function s(f,v,S){return f.index=S,n?(S=f.alternate,S!==null?(S=S.index,S<v?(f.flags|=2,v):S):(f.flags|=2,v)):(f.flags|=1048576,v)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,v,S,M){return v===null||v.tag!==6?(v=pf(S,f.mode,M),v.return=f,v):(v=r(v,S),v.return=f,v)}function l(f,v,S,M){var E=S.type;return E===Qs?c(f,v,S.props.children,M,S.key):v!==null&&(v.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&a0(E)===v.type)?(M=r(v,S.props),M.ref=Jo(f,v,S),M.return=f,M):(M=Nu(S.type,S.key,S.props,null,f.mode,M),M.ref=Jo(f,v,S),M.return=f,M)}function u(f,v,S,M){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=mf(S,f.mode,M),v.return=f,v):(v=r(v,S.children||[]),v.return=f,v)}function c(f,v,S,M,E){return v===null||v.tag!==7?(v=gs(S,f.mode,M,E),v.return=f,v):(v=r(v,S),v.return=f,v)}function h(f,v,S){if(typeof v=="string"&&v!==""||typeof v=="number")return v=pf(""+v,f.mode,S),v.return=f,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case yl:return S=Nu(v.type,v.key,v.props,null,f.mode,S),S.ref=Jo(f,null,v),S.return=f,S;case Js:return v=mf(v,f.mode,S),v.return=f,v;case Ar:var M=v._init;return h(f,M(v._payload),S)}if(pa(v)||Yo(v))return v=gs(v,f.mode,S,null),v.return=f,v;Ll(f,v)}return null}function d(f,v,S,M){var E=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return E!==null?null:a(f,v,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case yl:return S.key===E?l(f,v,S,M):null;case Js:return S.key===E?u(f,v,S,M):null;case Ar:return E=S._init,d(f,v,E(S._payload),M)}if(pa(S)||Yo(S))return E!==null?null:c(f,v,S,M,null);Ll(f,S)}return null}function p(f,v,S,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(S)||null,a(v,f,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case yl:return f=f.get(M.key===null?S:M.key)||null,l(v,f,M,E);case Js:return f=f.get(M.key===null?S:M.key)||null,u(v,f,M,E);case Ar:var w=M._init;return p(f,v,S,w(M._payload),E)}if(pa(M)||Yo(M))return f=f.get(S)||null,c(v,f,M,E,null);Ll(v,M)}return null}function g(f,v,S,M){for(var E=null,w=null,m=v,x=v=0,R=null;m!==null&&x<S.length;x++){m.index>x?(R=m,m=null):R=m.sibling;var A=d(f,m,S[x],M);if(A===null){m===null&&(m=R);break}n&&m&&A.alternate===null&&e(f,m),v=s(A,v,x),w===null?E=A:w.sibling=A,w=A,m=R}if(x===S.length)return t(f,m),Rt&&us(f,x),E;if(m===null){for(;x<S.length;x++)m=h(f,S[x],M),m!==null&&(v=s(m,v,x),w===null?E=m:w.sibling=m,w=m);return Rt&&us(f,x),E}for(m=i(f,m);x<S.length;x++)R=p(m,f,x,S[x],M),R!==null&&(n&&R.alternate!==null&&m.delete(R.key===null?x:R.key),v=s(R,v,x),w===null?E=R:w.sibling=R,w=R);return n&&m.forEach(function(C){return e(f,C)}),Rt&&us(f,x),E}function y(f,v,S,M){var E=Yo(S);if(typeof E!="function")throw Error(Se(150));if(S=E.call(S),S==null)throw Error(Se(151));for(var w=E=null,m=v,x=v=0,R=null,A=S.next();m!==null&&!A.done;x++,A=S.next()){m.index>x?(R=m,m=null):R=m.sibling;var C=d(f,m,A.value,M);if(C===null){m===null&&(m=R);break}n&&m&&C.alternate===null&&e(f,m),v=s(C,v,x),w===null?E=C:w.sibling=C,w=C,m=R}if(A.done)return t(f,m),Rt&&us(f,x),E;if(m===null){for(;!A.done;x++,A=S.next())A=h(f,A.value,M),A!==null&&(v=s(A,v,x),w===null?E=A:w.sibling=A,w=A);return Rt&&us(f,x),E}for(m=i(f,m);!A.done;x++,A=S.next())A=p(m,f,x,A.value,M),A!==null&&(n&&A.alternate!==null&&m.delete(A.key===null?x:A.key),v=s(A,v,x),w===null?E=A:w.sibling=A,w=A);return n&&m.forEach(function(N){return e(f,N)}),Rt&&us(f,x),E}function _(f,v,S,M){if(typeof S=="object"&&S!==null&&S.type===Qs&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case yl:e:{for(var E=S.key,w=v;w!==null;){if(w.key===E){if(E=S.type,E===Qs){if(w.tag===7){t(f,w.sibling),v=r(w,S.props.children),v.return=f,f=v;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&a0(E)===w.type){t(f,w.sibling),v=r(w,S.props),v.ref=Jo(f,w,S),v.return=f,f=v;break e}t(f,w);break}else e(f,w);w=w.sibling}S.type===Qs?(v=gs(S.props.children,f.mode,M,S.key),v.return=f,f=v):(M=Nu(S.type,S.key,S.props,null,f.mode,M),M.ref=Jo(f,v,S),M.return=f,f=M)}return o(f);case Js:e:{for(w=S.key;v!==null;){if(v.key===w)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){t(f,v.sibling),v=r(v,S.children||[]),v.return=f,f=v;break e}else{t(f,v);break}else e(f,v);v=v.sibling}v=mf(S,f.mode,M),v.return=f,f=v}return o(f);case Ar:return w=S._init,_(f,v,w(S._payload),M)}if(pa(S))return g(f,v,S,M);if(Yo(S))return y(f,v,S,M);Ll(f,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,v!==null&&v.tag===6?(t(f,v.sibling),v=r(v,S),v.return=f,f=v):(t(f,v),v=pf(S,f.mode,M),v.return=f,f=v),o(f)):t(f,v)}return _}var wo=S_(!0),M_=S_(!1),ec=Qr(null),tc=null,oo=null,hp=null;function dp(){hp=oo=tc=null}function pp(n){var e=ec.current;At(ec),n._currentValue=e}function Dh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function mo(n,e){tc=n,hp=oo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Gn=!0),n.firstContext=null)}function mi(n){var e=n._currentValue;if(hp!==n)if(n={context:n,memoizedValue:e,next:null},oo===null){if(tc===null)throw Error(Se(308));oo=n,tc.dependencies={lanes:0,firstContext:n}}else oo=oo.next=n;return e}var ds=null;function mp(n){ds===null?ds=[n]:ds.push(n)}function w_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,mp(e)):(t.next=r.next,r.next=t),e.interleaved=t,mr(n,i)}function mr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var br=!1;function gp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function E_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Br(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,dt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,mr(n,t)}return r=i.interleaved,r===null?(e.next=e,mp(i)):(e.next=r.next,r.next=e),i.interleaved=e,mr(n,t)}function bu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,tp(n,t)}}function l0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function nc(n,e,t,i){var r=n.updateQueue;br=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,y=a;switch(d=e,p=t,y.tag){case 1:if(g=y.payload,typeof g=="function"){h=g.call(p,h,d);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,d=typeof g=="function"?g.call(p,h,d):g,d==null)break e;h=Ot({},h,d);break e;case 2:br=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ms|=o,n.lanes=o,n.memoizedState=h}}function u0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Se(191,r));r.call(i)}}}var ml={},Yi=Qr(ml),qa=Qr(ml),$a=Qr(ml);function ps(n){if(n===ml)throw Error(Se(174));return n}function vp(n,e){switch(Et($a,e),Et(qa,n),Et(Yi,ml),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ph(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=ph(e,n)}At(Yi),Et(Yi,e)}function Eo(){At(Yi),At(qa),At($a)}function T_(n){ps($a.current);var e=ps(Yi.current),t=ph(e,n.type);e!==t&&(Et(qa,n),Et(Yi,t))}function _p(n){qa.current===n&&(At(Yi),At(qa))}var It=Qr(0);function ic(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var lf=[];function xp(){for(var n=0;n<lf.length;n++)lf[n]._workInProgressVersionPrimary=null;lf.length=0}var Ru=_r.ReactCurrentDispatcher,uf=_r.ReactCurrentBatchConfig,Ss=0,Ft=null,Jt=null,sn=null,rc=!1,Ca=!1,Ka=0,wM=0;function gn(){throw Error(Se(321))}function yp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ui(n[t],e[t]))return!1;return!0}function Sp(n,e,t,i,r,s){if(Ss=s,Ft=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ru.current=n===null||n.memoizedState===null?bM:RM,n=t(i,r),Ca){s=0;do{if(Ca=!1,Ka=0,25<=s)throw Error(Se(301));s+=1,sn=Jt=null,e.updateQueue=null,Ru.current=CM,n=t(i,r)}while(Ca)}if(Ru.current=sc,e=Jt!==null&&Jt.next!==null,Ss=0,sn=Jt=Ft=null,rc=!1,e)throw Error(Se(300));return n}function Mp(){var n=Ka!==0;return Ka=0,n}function Hi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Ft.memoizedState=sn=n:sn=sn.next=n,sn}function gi(){if(Jt===null){var n=Ft.alternate;n=n!==null?n.memoizedState:null}else n=Jt.next;var e=sn===null?Ft.memoizedState:sn.next;if(e!==null)sn=e,Jt=n;else{if(n===null)throw Error(Se(310));Jt=n,n={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?Ft.memoizedState=sn=n:sn=sn.next=n}return sn}function Za(n,e){return typeof e=="function"?e(n):e}function cf(n){var e=gi(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=Jt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Ss&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ft.lanes|=c,Ms|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ui(i,e.memoizedState)||(Gn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ft.lanes|=s,Ms|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function ff(n){var e=gi(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ui(s,e.memoizedState)||(Gn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function A_(){}function b_(n,e){var t=Ft,i=gi(),r=e(),s=!Ui(i.memoizedState,r);if(s&&(i.memoizedState=r,Gn=!0),i=i.queue,wp(P_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||sn!==null&&sn.memoizedState.tag&1){if(t.flags|=2048,Ja(9,C_.bind(null,t,i,r,e),void 0,null),an===null)throw Error(Se(349));Ss&30||R_(t,e,r)}return r}function R_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function C_(n,e,t,i){e.value=t,e.getSnapshot=i,L_(e)&&I_(n)}function P_(n,e,t){return t(function(){L_(e)&&I_(n)})}function L_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ui(n,t)}catch{return!0}}function I_(n){var e=mr(n,1);e!==null&&Ii(e,n,1,-1)}function c0(n){var e=Hi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:n},e.queue=n,n=n.dispatch=AM.bind(null,Ft,n),[e.memoizedState,n]}function Ja(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function N_(){return gi().memoizedState}function Cu(n,e,t,i){var r=Hi();Ft.flags|=n,r.memoizedState=Ja(1|e,t,void 0,i===void 0?null:i)}function Rc(n,e,t,i){var r=gi();i=i===void 0?null:i;var s=void 0;if(Jt!==null){var o=Jt.memoizedState;if(s=o.destroy,i!==null&&yp(i,o.deps)){r.memoizedState=Ja(e,t,s,i);return}}Ft.flags|=n,r.memoizedState=Ja(1|e,t,s,i)}function f0(n,e){return Cu(8390656,8,n,e)}function wp(n,e){return Rc(2048,8,n,e)}function D_(n,e){return Rc(4,2,n,e)}function U_(n,e){return Rc(4,4,n,e)}function F_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function O_(n,e,t){return t=t!=null?t.concat([n]):null,Rc(4,4,F_.bind(null,e,n),t)}function Ep(){}function z_(n,e){var t=gi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&yp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function k_(n,e){var t=gi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&yp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function B_(n,e,t){return Ss&21?(Ui(t,e)||(t=Xv(),Ft.lanes|=t,Ms|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Gn=!0),n.memoizedState=t)}function EM(n,e){var t=xt;xt=t!==0&&4>t?t:4,n(!0);var i=uf.transition;uf.transition={};try{n(!1),e()}finally{xt=t,uf.transition=i}}function H_(){return gi().memoizedState}function TM(n,e,t){var i=Gr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},G_(n))V_(e,t);else if(t=w_(n,e,t,i),t!==null){var r=Dn();Ii(t,n,i,r),W_(t,e,i)}}function AM(n,e,t){var i=Gr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(G_(n))V_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ui(a,o)){var l=e.interleaved;l===null?(r.next=r,mp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=w_(n,e,r,i),t!==null&&(r=Dn(),Ii(t,n,i,r),W_(t,e,i))}}function G_(n){var e=n.alternate;return n===Ft||e!==null&&e===Ft}function V_(n,e){Ca=rc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function W_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,tp(n,t)}}var sc={readContext:mi,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},bM={readContext:mi,useCallback:function(n,e){return Hi().memoizedState=[n,e===void 0?null:e],n},useContext:mi,useEffect:f0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Cu(4194308,4,F_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Cu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Cu(4,2,n,e)},useMemo:function(n,e){var t=Hi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Hi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=TM.bind(null,Ft,n),[i.memoizedState,n]},useRef:function(n){var e=Hi();return n={current:n},e.memoizedState=n},useState:c0,useDebugValue:Ep,useDeferredValue:function(n){return Hi().memoizedState=n},useTransition:function(){var n=c0(!1),e=n[0];return n=EM.bind(null,n[1]),Hi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ft,r=Hi();if(Rt){if(t===void 0)throw Error(Se(407));t=t()}else{if(t=e(),an===null)throw Error(Se(349));Ss&30||R_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,f0(P_.bind(null,i,s,n),[n]),i.flags|=2048,Ja(9,C_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Hi(),e=an.identifierPrefix;if(Rt){var t=lr,i=ar;t=(i&~(1<<32-Li(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ka++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=wM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},RM={readContext:mi,useCallback:z_,useContext:mi,useEffect:wp,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:k_,useReducer:cf,useRef:N_,useState:function(){return cf(Za)},useDebugValue:Ep,useDeferredValue:function(n){var e=gi();return B_(e,Jt.memoizedState,n)},useTransition:function(){var n=cf(Za)[0],e=gi().memoizedState;return[n,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1},CM={readContext:mi,useCallback:z_,useContext:mi,useEffect:wp,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:k_,useReducer:ff,useRef:N_,useState:function(){return ff(Za)},useDebugValue:Ep,useDeferredValue:function(n){var e=gi();return Jt===null?e.memoizedState=n:B_(e,Jt.memoizedState,n)},useTransition:function(){var n=ff(Za)[0],e=gi().memoizedState;return[n,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1};function Ai(n,e){if(n&&n.defaultProps){e=Ot({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Uh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ot({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Cc={isMounted:function(n){return(n=n._reactInternals)?Rs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=Gr(n),s=cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Br(n,s,r),e!==null&&(Ii(e,n,r,i),bu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=Gr(n),s=cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Br(n,s,r),e!==null&&(Ii(e,n,r,i),bu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Dn(),i=Gr(n),r=cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Br(n,r,i),e!==null&&(Ii(e,n,i,t),bu(e,n,i))}};function h0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Va(t,i)||!Va(r,s):!0}function X_(n,e,t){var i=!1,r=Yr,s=e.contextType;return typeof s=="object"&&s!==null?s=mi(s):(r=Xn(e)?xs:Tn.current,i=e.contextTypes,s=(i=i!=null)?So(n,r):Yr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Cc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function d0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Cc.enqueueReplaceState(e,e.state,null)}function Fh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},gp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=mi(s):(s=Xn(e)?xs:Tn.current,r.context=So(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Uh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Cc.enqueueReplaceState(r,r.state,null),nc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function To(n,e){try{var t="",i=e;do t+=iS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function hf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Oh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var PM=typeof WeakMap=="function"?WeakMap:Map;function Y_(n,e,t){t=cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){ac||(ac=!0,qh=i),Oh(n,e)},t}function q_(n,e,t){t=cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Oh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Oh(n,e),typeof i!="function"&&(Hr===null?Hr=new Set([this]):Hr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function p0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new PM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=WM.bind(null,n,e,t),e.then(n,n))}function m0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function g0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=cr(-1,1),e.tag=2,Br(t,e,1))),t.lanes|=1),n)}var LM=_r.ReactCurrentOwner,Gn=!1;function Ln(n,e,t,i){e.child=n===null?M_(e,null,t,i):wo(e,n.child,t,i)}function v0(n,e,t,i,r){t=t.render;var s=e.ref;return mo(e,r),i=Sp(n,e,t,i,s,r),t=Mp(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,gr(n,e,r)):(Rt&&t&&up(e),e.flags|=1,Ln(n,e,i,r),e.child)}function _0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Ip(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,$_(n,e,s,i,r)):(n=Nu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Va,t(o,i)&&n.ref===e.ref)return gr(n,e,r)}return e.flags|=1,n=Vr(s,i),n.ref=e.ref,n.return=e,e.child=n}function $_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Va(s,i)&&n.ref===e.ref)if(Gn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Gn=!0);else return e.lanes=n.lanes,gr(n,e,r)}return zh(n,e,t,i,r)}function K_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Et(lo,Qn),Qn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Et(lo,Qn),Qn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Et(lo,Qn),Qn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Et(lo,Qn),Qn|=i;return Ln(n,e,r,t),e.child}function Z_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function zh(n,e,t,i,r){var s=Xn(t)?xs:Tn.current;return s=So(e,s),mo(e,r),t=Sp(n,e,t,i,s,r),i=Mp(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,gr(n,e,r)):(Rt&&i&&up(e),e.flags|=1,Ln(n,e,t,r),e.child)}function x0(n,e,t,i,r){if(Xn(t)){var s=!0;Ju(e)}else s=!1;if(mo(e,r),e.stateNode===null)Pu(n,e),X_(e,t,i),Fh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=mi(u):(u=Xn(t)?xs:Tn.current,u=So(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&d0(e,o,i,u),br=!1;var d=e.memoizedState;o.state=d,nc(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Wn.current||br?(typeof c=="function"&&(Uh(e,t,c,i),l=e.memoizedState),(a=br||h0(e,t,a,i,d,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,E_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ai(e.type,a),o.props=u,h=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=mi(l):(l=Xn(t)?xs:Tn.current,l=So(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&d0(e,o,i,l),br=!1,d=e.memoizedState,o.state=d,nc(e,i,o,r);var g=e.memoizedState;a!==h||d!==g||Wn.current||br?(typeof p=="function"&&(Uh(e,t,p,i),g=e.memoizedState),(u=br||h0(e,t,u,i,d,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return kh(n,e,t,i,s,r)}function kh(n,e,t,i,r,s){Z_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&r0(e,t,!1),gr(n,e,s);i=e.stateNode,LM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=wo(e,n.child,null,s),e.child=wo(e,null,a,s)):Ln(n,e,a,s),e.memoizedState=i.state,r&&r0(e,t,!0),e.child}function J_(n){var e=n.stateNode;e.pendingContext?i0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&i0(n,e.context,!1),vp(n,e.containerInfo)}function y0(n,e,t,i,r){return Mo(),fp(r),e.flags|=256,Ln(n,e,t,i),e.child}var Bh={dehydrated:null,treeContext:null,retryLane:0};function Hh(n){return{baseLanes:n,cachePool:null,transitions:null}}function Q_(n,e,t){var i=e.pendingProps,r=It.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Et(It,r&1),n===null)return Nh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Ic(o,i,0,null),n=gs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Hh(t),e.memoizedState=Bh,n):Tp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return IM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Vr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Vr(a,s):(s=gs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Hh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Bh,i}return s=n.child,n=s.sibling,i=Vr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Tp(n,e){return e=Ic({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Il(n,e,t,i){return i!==null&&fp(i),wo(e,n.child,null,t),n=Tp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function IM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=hf(Error(Se(422))),Il(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Ic({mode:"visible",children:i.children},r,0,null),s=gs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&wo(e,n.child,null,o),e.child.memoizedState=Hh(o),e.memoizedState=Bh,s);if(!(e.mode&1))return Il(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Se(419)),i=hf(s,i,void 0),Il(n,e,o,i)}if(a=(o&n.childLanes)!==0,Gn||a){if(i=an,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,mr(n,r),Ii(i,n,r,-1))}return Lp(),i=hf(Error(Se(421))),Il(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=XM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ni=kr(r.nextSibling),ii=e,Rt=!0,Ri=null,n!==null&&(ci[fi++]=ar,ci[fi++]=lr,ci[fi++]=ys,ar=n.id,lr=n.overflow,ys=e),e=Tp(e,i.children),e.flags|=4096,e)}function S0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Dh(n.return,e,t)}function df(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function j_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Ln(n,e,i.children,t),i=It.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&S0(n,t,e);else if(n.tag===19)S0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Et(It,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&ic(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),df(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&ic(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}df(e,!0,t,null,s);break;case"together":df(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Pu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function gr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ms|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Se(153));if(e.child!==null){for(n=e.child,t=Vr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Vr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function NM(n,e,t){switch(e.tag){case 3:J_(e),Mo();break;case 5:T_(e);break;case 1:Xn(e.type)&&Ju(e);break;case 4:vp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Et(ec,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Et(It,It.current&1),e.flags|=128,null):t&e.child.childLanes?Q_(n,e,t):(Et(It,It.current&1),n=gr(n,e,t),n!==null?n.sibling:null);Et(It,It.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return j_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Et(It,It.current),i)break;return null;case 22:case 23:return e.lanes=0,K_(n,e,t)}return gr(n,e,t)}var ex,Gh,tx,nx;ex=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Gh=function(){};tx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ps(Yi.current);var s=null;switch(t){case"input":r=ch(n,r),i=ch(n,i),s=[];break;case"select":r=Ot({},r,{value:void 0}),i=Ot({},i,{value:void 0}),s=[];break;case"textarea":r=dh(n,r),i=dh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ku)}mh(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Fa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Fa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Tt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};nx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Qo(n,e){if(!Rt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function vn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function DM(n,e,t){var i=e.pendingProps;switch(cp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(e),null;case 1:return Xn(e.type)&&Zu(),vn(e),null;case 3:return i=e.stateNode,Eo(),At(Wn),At(Tn),xp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Pl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ri!==null&&(Zh(Ri),Ri=null))),Gh(n,e),vn(e),null;case 5:_p(e);var r=ps($a.current);if(t=e.type,n!==null&&e.stateNode!=null)tx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Se(166));return vn(e),null}if(n=ps(Yi.current),Pl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Vi]=e,i[Ya]=s,n=(e.mode&1)!==0,t){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<ga.length;r++)Tt(ga[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":Pm(i,s),Tt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Tt("invalid",i);break;case"textarea":Im(i,s),Tt("invalid",i)}mh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Cl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Cl(i.textContent,a,n),r=["children",""+a]):Fa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Tt("scroll",i)}switch(t){case"input":Sl(i),Lm(i,s,!0);break;case"textarea":Sl(i),Nm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ku)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Pv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Vi]=e,n[Ya]=i,ex(n,e,!1,!1),e.stateNode=n;e:{switch(o=gh(t,i),t){case"dialog":Tt("cancel",n),Tt("close",n),r=i;break;case"iframe":case"object":case"embed":Tt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ga.length;r++)Tt(ga[r],n);r=i;break;case"source":Tt("error",n),r=i;break;case"img":case"image":case"link":Tt("error",n),Tt("load",n),r=i;break;case"details":Tt("toggle",n),r=i;break;case"input":Pm(n,i),r=ch(n,i),Tt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ot({},i,{value:void 0}),Tt("invalid",n);break;case"textarea":Im(n,i),r=dh(n,i),Tt("invalid",n);break;default:r=i}mh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Nv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Lv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Oa(n,l):typeof l=="number"&&Oa(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Fa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Tt("scroll",n):l!=null&&Kd(n,s,l,o))}switch(t){case"input":Sl(n),Lm(n,i,!1);break;case"textarea":Sl(n),Nm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Xr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?co(n,!!i.multiple,s,!1):i.defaultValue!=null&&co(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Ku)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return vn(e),null;case 6:if(n&&e.stateNode!=null)nx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Se(166));if(t=ps($a.current),ps(Yi.current),Pl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Vi]=e,(s=i.nodeValue!==t)&&(n=ii,n!==null))switch(n.tag){case 3:Cl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Cl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Vi]=e,e.stateNode=i}return vn(e),null;case 13:if(At(It),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Rt&&ni!==null&&e.mode&1&&!(e.flags&128))y_(),Mo(),e.flags|=98560,s=!1;else if(s=Pl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Se(317));s[Vi]=e}else Mo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;vn(e),s=!1}else Ri!==null&&(Zh(Ri),Ri=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||It.current&1?jt===0&&(jt=3):Lp())),e.updateQueue!==null&&(e.flags|=4),vn(e),null);case 4:return Eo(),Gh(n,e),n===null&&Wa(e.stateNode.containerInfo),vn(e),null;case 10:return pp(e.type._context),vn(e),null;case 17:return Xn(e.type)&&Zu(),vn(e),null;case 19:if(At(It),s=e.memoizedState,s===null)return vn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Qo(s,!1);else{if(jt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=ic(n),o!==null){for(e.flags|=128,Qo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Et(It,It.current&1|2),e.child}n=n.sibling}s.tail!==null&&Gt()>Ao&&(e.flags|=128,i=!0,Qo(s,!1),e.lanes=4194304)}else{if(!i)if(n=ic(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Qo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Rt)return vn(e),null}else 2*Gt()-s.renderingStartTime>Ao&&t!==1073741824&&(e.flags|=128,i=!0,Qo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,t=It.current,Et(It,i?t&1|2:t&1),e):(vn(e),null);case 22:case 23:return Pp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Qn&1073741824&&(vn(e),e.subtreeFlags&6&&(e.flags|=8192)):vn(e),null;case 24:return null;case 25:return null}throw Error(Se(156,e.tag))}function UM(n,e){switch(cp(e),e.tag){case 1:return Xn(e.type)&&Zu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Eo(),At(Wn),At(Tn),xp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return _p(e),null;case 13:if(At(It),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Se(340));Mo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return At(It),null;case 4:return Eo(),null;case 10:return pp(e.type._context),null;case 22:case 23:return Pp(),null;case 24:return null;default:return null}}var Nl=!1,yn=!1,FM=typeof WeakSet=="function"?WeakSet:Set,ke=null;function ao(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){kt(n,e,i)}else t.current=null}function Vh(n,e,t){try{t()}catch(i){kt(n,e,i)}}var M0=!1;function OM(n,e){if(Ah=Yu,n=a_(),lp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,d=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===n)break t;if(d===t&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(bh={focusedElem:n,selectionRange:t},Yu=!1,ke=e;ke!==null;)if(e=ke,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ke=n;else for(;ke!==null;){e=ke;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,_=g.memoizedState,f=e.stateNode,v=f.getSnapshotBeforeUpdate(e.elementType===e.type?y:Ai(e.type,y),_);f.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Se(163))}}catch(M){kt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,ke=n;break}ke=e.return}return g=M0,M0=!1,g}function Pa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Vh(e,t,s)}r=r.next}while(r!==i)}}function Pc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Wh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function ix(n){var e=n.alternate;e!==null&&(n.alternate=null,ix(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Vi],delete e[Ya],delete e[Ph],delete e[xM],delete e[yM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function rx(n){return n.tag===5||n.tag===3||n.tag===4}function w0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||rx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Xh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ku));else if(i!==4&&(n=n.child,n!==null))for(Xh(n,e,t),n=n.sibling;n!==null;)Xh(n,e,t),n=n.sibling}function Yh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Yh(n,e,t),n=n.sibling;n!==null;)Yh(n,e,t),n=n.sibling}var un=null,bi=!1;function yr(n,e,t){for(t=t.child;t!==null;)sx(n,e,t),t=t.sibling}function sx(n,e,t){if(Xi&&typeof Xi.onCommitFiberUnmount=="function")try{Xi.onCommitFiberUnmount(Mc,t)}catch{}switch(t.tag){case 5:yn||ao(t,e);case 6:var i=un,r=bi;un=null,yr(n,e,t),un=i,bi=r,un!==null&&(bi?(n=un,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):un.removeChild(t.stateNode));break;case 18:un!==null&&(bi?(n=un,t=t.stateNode,n.nodeType===8?of(n.parentNode,t):n.nodeType===1&&of(n,t),Ha(n)):of(un,t.stateNode));break;case 4:i=un,r=bi,un=t.stateNode.containerInfo,bi=!0,yr(n,e,t),un=i,bi=r;break;case 0:case 11:case 14:case 15:if(!yn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Vh(t,e,o),r=r.next}while(r!==i)}yr(n,e,t);break;case 1:if(!yn&&(ao(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){kt(t,e,a)}yr(n,e,t);break;case 21:yr(n,e,t);break;case 22:t.mode&1?(yn=(i=yn)||t.memoizedState!==null,yr(n,e,t),yn=i):yr(n,e,t);break;default:yr(n,e,t)}}function E0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new FM),e.forEach(function(i){var r=YM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Si(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:un=a.stateNode,bi=!1;break e;case 3:un=a.stateNode.containerInfo,bi=!0;break e;case 4:un=a.stateNode.containerInfo,bi=!0;break e}a=a.return}if(un===null)throw Error(Se(160));sx(s,o,r),un=null,bi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){kt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ox(e,n),e=e.sibling}function ox(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Si(e,n),zi(n),i&4){try{Pa(3,n,n.return),Pc(3,n)}catch(y){kt(n,n.return,y)}try{Pa(5,n,n.return)}catch(y){kt(n,n.return,y)}}break;case 1:Si(e,n),zi(n),i&512&&t!==null&&ao(t,t.return);break;case 5:if(Si(e,n),zi(n),i&512&&t!==null&&ao(t,t.return),n.flags&32){var r=n.stateNode;try{Oa(r,"")}catch(y){kt(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Rv(r,s),gh(a,o);var u=gh(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?Nv(r,h):c==="dangerouslySetInnerHTML"?Lv(r,h):c==="children"?Oa(r,h):Kd(r,c,h,u)}switch(a){case"input":fh(r,s);break;case"textarea":Cv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?co(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?co(r,!!s.multiple,s.defaultValue,!0):co(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ya]=s}catch(y){kt(n,n.return,y)}}break;case 6:if(Si(e,n),zi(n),i&4){if(n.stateNode===null)throw Error(Se(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){kt(n,n.return,y)}}break;case 3:if(Si(e,n),zi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ha(e.containerInfo)}catch(y){kt(n,n.return,y)}break;case 4:Si(e,n),zi(n);break;case 13:Si(e,n),zi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Rp=Gt())),i&4&&E0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(yn=(u=yn)||c,Si(e,n),yn=u):Si(e,n),zi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(ke=n,c=n.child;c!==null;){for(h=ke=c;ke!==null;){switch(d=ke,p=d.child,d.tag){case 0:case 11:case 14:case 15:Pa(4,d,d.return);break;case 1:ao(d,d.return);var g=d.stateNode;if(typeof g.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(y){kt(i,t,y)}}break;case 5:ao(d,d.return);break;case 22:if(d.memoizedState!==null){A0(h);continue}}p!==null?(p.return=d,ke=p):A0(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Iv("display",o))}catch(y){kt(n,n.return,y)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(y){kt(n,n.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Si(e,n),zi(n),i&4&&E0(n);break;case 21:break;default:Si(e,n),zi(n)}}function zi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(rx(t)){var i=t;break e}t=t.return}throw Error(Se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Oa(r,""),i.flags&=-33);var s=w0(n);Yh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=w0(n);Xh(n,a,o);break;default:throw Error(Se(161))}}catch(l){kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function zM(n,e,t){ke=n,ax(n)}function ax(n,e,t){for(var i=(n.mode&1)!==0;ke!==null;){var r=ke,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Nl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||yn;a=Nl;var u=yn;if(Nl=o,(yn=l)&&!u)for(ke=r;ke!==null;)o=ke,l=o.child,o.tag===22&&o.memoizedState!==null?b0(r):l!==null?(l.return=o,ke=l):b0(r);for(;s!==null;)ke=s,ax(s),s=s.sibling;ke=r,Nl=a,yn=u}T0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ke=s):T0(n)}}function T0(n){for(;ke!==null;){var e=ke;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:yn||Pc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!yn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ai(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&u0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}u0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Ha(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Se(163))}yn||e.flags&512&&Wh(e)}catch(d){kt(e,e.return,d)}}if(e===n){ke=null;break}if(t=e.sibling,t!==null){t.return=e.return,ke=t;break}ke=e.return}}function A0(n){for(;ke!==null;){var e=ke;if(e===n){ke=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ke=t;break}ke=e.return}}function b0(n){for(;ke!==null;){var e=ke;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Pc(4,e)}catch(l){kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){kt(e,r,l)}}var s=e.return;try{Wh(e)}catch(l){kt(e,s,l)}break;case 5:var o=e.return;try{Wh(e)}catch(l){kt(e,o,l)}}}catch(l){kt(e,e.return,l)}if(e===n){ke=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ke=a;break}ke=e.return}}var kM=Math.ceil,oc=_r.ReactCurrentDispatcher,Ap=_r.ReactCurrentOwner,pi=_r.ReactCurrentBatchConfig,dt=0,an=null,Kt=null,fn=0,Qn=0,lo=Qr(0),jt=0,Qa=null,Ms=0,Lc=0,bp=0,La=null,Bn=null,Rp=0,Ao=1/0,rr=null,ac=!1,qh=null,Hr=null,Dl=!1,Nr=null,lc=0,Ia=0,$h=null,Lu=-1,Iu=0;function Dn(){return dt&6?Gt():Lu!==-1?Lu:Lu=Gt()}function Gr(n){return n.mode&1?dt&2&&fn!==0?fn&-fn:MM.transition!==null?(Iu===0&&(Iu=Xv()),Iu):(n=xt,n!==0||(n=window.event,n=n===void 0?16:Qv(n.type)),n):1}function Ii(n,e,t,i){if(50<Ia)throw Ia=0,$h=null,Error(Se(185));hl(n,t,i),(!(dt&2)||n!==an)&&(n===an&&(!(dt&2)&&(Lc|=t),jt===4&&Pr(n,fn)),Yn(n,i),t===1&&dt===0&&!(e.mode&1)&&(Ao=Gt()+500,bc&&jr()))}function Yn(n,e){var t=n.callbackNode;MS(n,e);var i=Xu(n,n===an?fn:0);if(i===0)t!==null&&Fm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Fm(t),e===1)n.tag===0?SM(R0.bind(null,n)):v_(R0.bind(null,n)),vM(function(){!(dt&6)&&jr()}),t=null;else{switch(Yv(i)){case 1:t=ep;break;case 4:t=Vv;break;case 16:t=Wu;break;case 536870912:t=Wv;break;default:t=Wu}t=mx(t,lx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function lx(n,e){if(Lu=-1,Iu=0,dt&6)throw Error(Se(327));var t=n.callbackNode;if(go()&&n.callbackNode!==t)return null;var i=Xu(n,n===an?fn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=uc(n,i);else{e=i;var r=dt;dt|=2;var s=cx();(an!==n||fn!==e)&&(rr=null,Ao=Gt()+500,ms(n,e));do try{GM();break}catch(a){ux(n,a)}while(!0);dp(),oc.current=s,dt=r,Kt!==null?e=0:(an=null,fn=0,e=jt)}if(e!==0){if(e===2&&(r=Sh(n),r!==0&&(i=r,e=Kh(n,r))),e===1)throw t=Qa,ms(n,0),Pr(n,i),Yn(n,Gt()),t;if(e===6)Pr(n,i);else{if(r=n.current.alternate,!(i&30)&&!BM(r)&&(e=uc(n,i),e===2&&(s=Sh(n),s!==0&&(i=s,e=Kh(n,s))),e===1))throw t=Qa,ms(n,0),Pr(n,i),Yn(n,Gt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Se(345));case 2:cs(n,Bn,rr);break;case 3:if(Pr(n,i),(i&130023424)===i&&(e=Rp+500-Gt(),10<e)){if(Xu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Dn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Ch(cs.bind(null,n,Bn,rr),e);break}cs(n,Bn,rr);break;case 4:if(Pr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Li(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*kM(i/1960))-i,10<i){n.timeoutHandle=Ch(cs.bind(null,n,Bn,rr),i);break}cs(n,Bn,rr);break;case 5:cs(n,Bn,rr);break;default:throw Error(Se(329))}}}return Yn(n,Gt()),n.callbackNode===t?lx.bind(null,n):null}function Kh(n,e){var t=La;return n.current.memoizedState.isDehydrated&&(ms(n,e).flags|=256),n=uc(n,e),n!==2&&(e=Bn,Bn=t,e!==null&&Zh(e)),n}function Zh(n){Bn===null?Bn=n:Bn.push.apply(Bn,n)}function BM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ui(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pr(n,e){for(e&=~bp,e&=~Lc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Li(e),i=1<<t;n[t]=-1,e&=~i}}function R0(n){if(dt&6)throw Error(Se(327));go();var e=Xu(n,0);if(!(e&1))return Yn(n,Gt()),null;var t=uc(n,e);if(n.tag!==0&&t===2){var i=Sh(n);i!==0&&(e=i,t=Kh(n,i))}if(t===1)throw t=Qa,ms(n,0),Pr(n,e),Yn(n,Gt()),t;if(t===6)throw Error(Se(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,cs(n,Bn,rr),Yn(n,Gt()),null}function Cp(n,e){var t=dt;dt|=1;try{return n(e)}finally{dt=t,dt===0&&(Ao=Gt()+500,bc&&jr())}}function ws(n){Nr!==null&&Nr.tag===0&&!(dt&6)&&go();var e=dt;dt|=1;var t=pi.transition,i=xt;try{if(pi.transition=null,xt=1,n)return n()}finally{xt=i,pi.transition=t,dt=e,!(dt&6)&&jr()}}function Pp(){Qn=lo.current,At(lo)}function ms(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,gM(t)),Kt!==null)for(t=Kt.return;t!==null;){var i=t;switch(cp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Zu();break;case 3:Eo(),At(Wn),At(Tn),xp();break;case 5:_p(i);break;case 4:Eo();break;case 13:At(It);break;case 19:At(It);break;case 10:pp(i.type._context);break;case 22:case 23:Pp()}t=t.return}if(an=n,Kt=n=Vr(n.current,null),fn=Qn=e,jt=0,Qa=null,bp=Lc=Ms=0,Bn=La=null,ds!==null){for(e=0;e<ds.length;e++)if(t=ds[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ds=null}return n}function ux(n,e){do{var t=Kt;try{if(dp(),Ru.current=sc,rc){for(var i=Ft.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}rc=!1}if(Ss=0,sn=Jt=Ft=null,Ca=!1,Ka=0,Ap.current=null,t===null||t.return===null){jt=1,Qa=e,Kt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=fn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=m0(o);if(p!==null){p.flags&=-257,g0(p,o,a,s,e),p.mode&1&&p0(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var y=new Set;y.add(l),e.updateQueue=y}else g.add(l);break e}else{if(!(e&1)){p0(s,u,e),Lp();break e}l=Error(Se(426))}}else if(Rt&&a.mode&1){var _=m0(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),g0(_,o,a,s,e),fp(To(l,a));break e}}s=l=To(l,a),jt!==4&&(jt=2),La===null?La=[s]:La.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Y_(s,l,e);l0(s,f);break e;case 1:a=l;var v=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Hr===null||!Hr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=q_(s,a,e);l0(s,M);break e}}s=s.return}while(s!==null)}hx(t)}catch(E){e=E,Kt===t&&t!==null&&(Kt=t=t.return);continue}break}while(!0)}function cx(){var n=oc.current;return oc.current=sc,n===null?sc:n}function Lp(){(jt===0||jt===3||jt===2)&&(jt=4),an===null||!(Ms&268435455)&&!(Lc&268435455)||Pr(an,fn)}function uc(n,e){var t=dt;dt|=2;var i=cx();(an!==n||fn!==e)&&(rr=null,ms(n,e));do try{HM();break}catch(r){ux(n,r)}while(!0);if(dp(),dt=t,oc.current=i,Kt!==null)throw Error(Se(261));return an=null,fn=0,jt}function HM(){for(;Kt!==null;)fx(Kt)}function GM(){for(;Kt!==null&&!dS();)fx(Kt)}function fx(n){var e=px(n.alternate,n,Qn);n.memoizedProps=n.pendingProps,e===null?hx(n):Kt=e,Ap.current=null}function hx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=UM(t,e),t!==null){t.flags&=32767,Kt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{jt=6,Kt=null;return}}else if(t=DM(t,e,Qn),t!==null){Kt=t;return}if(e=e.sibling,e!==null){Kt=e;return}Kt=e=n}while(e!==null);jt===0&&(jt=5)}function cs(n,e,t){var i=xt,r=pi.transition;try{pi.transition=null,xt=1,VM(n,e,t,i)}finally{pi.transition=r,xt=i}return null}function VM(n,e,t,i){do go();while(Nr!==null);if(dt&6)throw Error(Se(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Se(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(wS(n,s),n===an&&(Kt=an=null,fn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Dl||(Dl=!0,mx(Wu,function(){return go(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=pi.transition,pi.transition=null;var o=xt;xt=1;var a=dt;dt|=4,Ap.current=null,OM(n,t),ox(t,n),uM(bh),Yu=!!Ah,bh=Ah=null,n.current=t,zM(t),pS(),dt=a,xt=o,pi.transition=s}else n.current=t;if(Dl&&(Dl=!1,Nr=n,lc=r),s=n.pendingLanes,s===0&&(Hr=null),vS(t.stateNode),Yn(n,Gt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(ac)throw ac=!1,n=qh,qh=null,n;return lc&1&&n.tag!==0&&go(),s=n.pendingLanes,s&1?n===$h?Ia++:(Ia=0,$h=n):Ia=0,jr(),null}function go(){if(Nr!==null){var n=Yv(lc),e=pi.transition,t=xt;try{if(pi.transition=null,xt=16>n?16:n,Nr===null)var i=!1;else{if(n=Nr,Nr=null,lc=0,dt&6)throw Error(Se(331));var r=dt;for(dt|=4,ke=n.current;ke!==null;){var s=ke,o=s.child;if(ke.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(ke=u;ke!==null;){var c=ke;switch(c.tag){case 0:case 11:case 15:Pa(8,c,s)}var h=c.child;if(h!==null)h.return=c,ke=h;else for(;ke!==null;){c=ke;var d=c.sibling,p=c.return;if(ix(c),c===u){ke=null;break}if(d!==null){d.return=p,ke=d;break}ke=p}}}var g=s.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var _=y.sibling;y.sibling=null,y=_}while(y!==null)}}ke=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ke=o;else e:for(;ke!==null;){if(s=ke,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Pa(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,ke=f;break e}ke=s.return}}var v=n.current;for(ke=v;ke!==null;){o=ke;var S=o.child;if(o.subtreeFlags&2064&&S!==null)S.return=o,ke=S;else e:for(o=v;ke!==null;){if(a=ke,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Pc(9,a)}}catch(E){kt(a,a.return,E)}if(a===o){ke=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,ke=M;break e}ke=a.return}}if(dt=r,jr(),Xi&&typeof Xi.onPostCommitFiberRoot=="function")try{Xi.onPostCommitFiberRoot(Mc,n)}catch{}i=!0}return i}finally{xt=t,pi.transition=e}}return!1}function C0(n,e,t){e=To(t,e),e=Y_(n,e,1),n=Br(n,e,1),e=Dn(),n!==null&&(hl(n,1,e),Yn(n,e))}function kt(n,e,t){if(n.tag===3)C0(n,n,t);else for(;e!==null;){if(e.tag===3){C0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Hr===null||!Hr.has(i))){n=To(t,n),n=q_(e,n,1),e=Br(e,n,1),n=Dn(),e!==null&&(hl(e,1,n),Yn(e,n));break}}e=e.return}}function WM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Dn(),n.pingedLanes|=n.suspendedLanes&t,an===n&&(fn&t)===t&&(jt===4||jt===3&&(fn&130023424)===fn&&500>Gt()-Rp?ms(n,0):bp|=t),Yn(n,e)}function dx(n,e){e===0&&(n.mode&1?(e=El,El<<=1,!(El&130023424)&&(El=4194304)):e=1);var t=Dn();n=mr(n,e),n!==null&&(hl(n,e,t),Yn(n,t))}function XM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),dx(n,t)}function YM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Se(314))}i!==null&&i.delete(e),dx(n,t)}var px;px=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Wn.current)Gn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Gn=!1,NM(n,e,t);Gn=!!(n.flags&131072)}else Gn=!1,Rt&&e.flags&1048576&&__(e,ju,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Pu(n,e),n=e.pendingProps;var r=So(e,Tn.current);mo(e,t),r=Sp(null,e,i,n,r,t);var s=Mp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Xn(i)?(s=!0,Ju(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,gp(e),r.updater=Cc,e.stateNode=r,r._reactInternals=e,Fh(e,i,n,t),e=kh(null,e,i,!0,s,t)):(e.tag=0,Rt&&s&&up(e),Ln(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Pu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=$M(i),n=Ai(i,n),r){case 0:e=zh(null,e,i,n,t);break e;case 1:e=x0(null,e,i,n,t);break e;case 11:e=v0(null,e,i,n,t);break e;case 14:e=_0(null,e,i,Ai(i.type,n),t);break e}throw Error(Se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ai(i,r),zh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ai(i,r),x0(n,e,i,r,t);case 3:e:{if(J_(e),n===null)throw Error(Se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,E_(n,e),nc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=To(Error(Se(423)),e),e=y0(n,e,i,t,r);break e}else if(i!==r){r=To(Error(Se(424)),e),e=y0(n,e,i,t,r);break e}else for(ni=kr(e.stateNode.containerInfo.firstChild),ii=e,Rt=!0,Ri=null,t=M_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Mo(),i===r){e=gr(n,e,t);break e}Ln(n,e,i,t)}e=e.child}return e;case 5:return T_(e),n===null&&Nh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Rh(i,r)?o=null:s!==null&&Rh(i,s)&&(e.flags|=32),Z_(n,e),Ln(n,e,o,t),e.child;case 6:return n===null&&Nh(e),null;case 13:return Q_(n,e,t);case 4:return vp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=wo(e,null,i,t):Ln(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ai(i,r),v0(n,e,i,r,t);case 7:return Ln(n,e,e.pendingProps,t),e.child;case 8:return Ln(n,e,e.pendingProps.children,t),e.child;case 12:return Ln(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Et(ec,i._currentValue),i._currentValue=o,s!==null)if(Ui(s.value,o)){if(s.children===r.children&&!Wn.current){e=gr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Dh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Se(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Dh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Ln(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,mo(e,t),r=mi(r),i=i(r),e.flags|=1,Ln(n,e,i,t),e.child;case 14:return i=e.type,r=Ai(i,e.pendingProps),r=Ai(i.type,r),_0(n,e,i,r,t);case 15:return $_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ai(i,r),Pu(n,e),e.tag=1,Xn(i)?(n=!0,Ju(e)):n=!1,mo(e,t),X_(e,i,r),Fh(e,i,r,t),kh(null,e,i,!0,n,t);case 19:return j_(n,e,t);case 22:return K_(n,e,t)}throw Error(Se(156,e.tag))};function mx(n,e){return Gv(n,e)}function qM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(n,e,t,i){return new qM(n,e,t,i)}function Ip(n){return n=n.prototype,!(!n||!n.isReactComponent)}function $M(n){if(typeof n=="function")return Ip(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Jd)return 11;if(n===Qd)return 14}return 2}function Vr(n,e){var t=n.alternate;return t===null?(t=di(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Nu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Ip(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Qs:return gs(t.children,r,s,e);case Zd:o=8,r|=8;break;case oh:return n=di(12,t,e,r|2),n.elementType=oh,n.lanes=s,n;case ah:return n=di(13,t,e,r),n.elementType=ah,n.lanes=s,n;case lh:return n=di(19,t,e,r),n.elementType=lh,n.lanes=s,n;case Tv:return Ic(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case wv:o=10;break e;case Ev:o=9;break e;case Jd:o=11;break e;case Qd:o=14;break e;case Ar:o=16,i=null;break e}throw Error(Se(130,n==null?n:typeof n,""))}return e=di(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function gs(n,e,t,i){return n=di(7,n,i,e),n.lanes=t,n}function Ic(n,e,t,i){return n=di(22,n,i,e),n.elementType=Tv,n.lanes=t,n.stateNode={isHidden:!1},n}function pf(n,e,t){return n=di(6,n,null,e),n.lanes=t,n}function mf(n,e,t){return e=di(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function KM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$c(0),this.expirationTimes=$c(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$c(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Np(n,e,t,i,r,s,o,a,l){return n=new KM(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=di(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},gp(s),n}function ZM(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Js,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function gx(n){if(!n)return Yr;n=n._reactInternals;e:{if(Rs(n)!==n||n.tag!==1)throw Error(Se(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Se(171))}if(n.tag===1){var t=n.type;if(Xn(t))return g_(n,t,e)}return e}function vx(n,e,t,i,r,s,o,a,l){return n=Np(t,i,!0,n,r,s,o,a,l),n.context=gx(null),t=n.current,i=Dn(),r=Gr(t),s=cr(i,r),s.callback=e??null,Br(t,s,r),n.current.lanes=r,hl(n,r,i),Yn(n,i),n}function Nc(n,e,t,i){var r=e.current,s=Dn(),o=Gr(r);return t=gx(t),e.context===null?e.context=t:e.pendingContext=t,e=cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Br(r,e,o),n!==null&&(Ii(n,r,o,s),bu(n,r,o)),o}function cc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function P0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Dp(n,e){P0(n,e),(n=n.alternate)&&P0(n,e)}function JM(){return null}var _x=typeof reportError=="function"?reportError:function(n){console.error(n)};function Up(n){this._internalRoot=n}Dc.prototype.render=Up.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Se(409));Nc(n,e,null,null)};Dc.prototype.unmount=Up.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ws(function(){Nc(null,n,null,null)}),e[pr]=null}};function Dc(n){this._internalRoot=n}Dc.prototype.unstable_scheduleHydration=function(n){if(n){var e=Kv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Cr.length&&e!==0&&e<Cr[t].priority;t++);Cr.splice(t,0,n),t===0&&Jv(n)}};function Fp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Uc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function L0(){}function QM(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=cc(o);s.call(u)}}var o=vx(e,i,n,0,null,!1,!1,"",L0);return n._reactRootContainer=o,n[pr]=o.current,Wa(n.nodeType===8?n.parentNode:n),ws(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=cc(l);a.call(u)}}var l=Np(n,0,!1,null,null,!1,!1,"",L0);return n._reactRootContainer=l,n[pr]=l.current,Wa(n.nodeType===8?n.parentNode:n),ws(function(){Nc(e,l,t,i)}),l}function Fc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=cc(o);a.call(l)}}Nc(e,o,n,r)}else o=QM(t,e,n,r,i);return cc(o)}qv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ma(e.pendingLanes);t!==0&&(tp(e,t|1),Yn(e,Gt()),!(dt&6)&&(Ao=Gt()+500,jr()))}break;case 13:ws(function(){var i=mr(n,1);if(i!==null){var r=Dn();Ii(i,n,1,r)}}),Dp(n,1)}};np=function(n){if(n.tag===13){var e=mr(n,134217728);if(e!==null){var t=Dn();Ii(e,n,134217728,t)}Dp(n,134217728)}};$v=function(n){if(n.tag===13){var e=Gr(n),t=mr(n,e);if(t!==null){var i=Dn();Ii(t,n,e,i)}Dp(n,e)}};Kv=function(){return xt};Zv=function(n,e){var t=xt;try{return xt=n,e()}finally{xt=t}};_h=function(n,e,t){switch(e){case"input":if(fh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Ac(i);if(!r)throw Error(Se(90));bv(i),fh(i,r)}}}break;case"textarea":Cv(n,t);break;case"select":e=t.value,e!=null&&co(n,!!t.multiple,e,!1)}};Fv=Cp;Ov=ws;var jM={usingClientEntryPoint:!1,Events:[pl,no,Ac,Dv,Uv,Cp]},jo={findFiberByHostInstance:hs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},e1={bundleType:jo.bundleType,version:jo.version,rendererPackageName:jo.rendererPackageName,rendererConfig:jo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:_r.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Bv(n),n===null?null:n.stateNode},findFiberByHostInstance:jo.findFiberByHostInstance||JM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ul.isDisabled&&Ul.supportsFiber)try{Mc=Ul.inject(e1),Xi=Ul}catch{}}si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jM;si.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fp(e))throw Error(Se(200));return ZM(n,e,null,t)};si.createRoot=function(n,e){if(!Fp(n))throw Error(Se(299));var t=!1,i="",r=_x;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Np(n,1,!1,null,null,t,!1,i,r),n[pr]=e.current,Wa(n.nodeType===8?n.parentNode:n),new Up(e)};si.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Se(188)):(n=Object.keys(n).join(","),Error(Se(268,n)));return n=Bv(e),n=n===null?null:n.stateNode,n};si.flushSync=function(n){return ws(n)};si.hydrate=function(n,e,t){if(!Uc(e))throw Error(Se(200));return Fc(null,n,e,!0,t)};si.hydrateRoot=function(n,e,t){if(!Fp(n))throw Error(Se(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=_x;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=vx(e,null,n,1,t??null,r,!1,s,o),n[pr]=e.current,Wa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Dc(e)};si.render=function(n,e,t){if(!Uc(e))throw Error(Se(200));return Fc(null,n,e,!1,t)};si.unmountComponentAtNode=function(n){if(!Uc(n))throw Error(Se(40));return n._reactRootContainer?(ws(function(){Fc(null,null,n,!1,function(){n._reactRootContainer=null,n[pr]=null})}),!0):!1};si.unstable_batchedUpdates=Cp;si.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Uc(t))throw Error(Se(200));if(n==null||n._reactInternals===void 0)throw Error(Se(38));return Fc(n,e,t,!1,i)};si.version="18.3.1-next-f1338f8080-20240426";function xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xx)}catch(n){console.error(n)}}xx(),xv.exports=si;var t1=xv.exports,yx,I0=t1;yx=I0.createRoot,I0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Op="187",n1=0,N0=1,i1=2,Du=1,Sx=2,va=3,qr=0,wn=1,Sn=2,vs=0,Na=1,$r=2,D0=3,U0=4,r1=5,Ks=100,s1=101,o1=102,a1=103,l1=104,u1=200,c1=201,f1=202,h1=203,Mx=204,wx=205,d1=206,p1=207,m1=208,g1=209,v1=210,_1=211,x1=212,y1=213,S1=214,Jh=0,Qh=1,jh=2,ja=3,ed=4,td=5,nd=6,id=7,Oc=0,M1=1,w1=2,fr=0,zp=1,kp=2,Bp=3,zc=4,Hp=5,Gp=6,Vp=7,Ex=300,bo=301,el=302,gf=303,vf=304,tl=1e3,ur=1001,rd=1002,cn=1003,E1=1004,Fl=1005,Vn=1006,_f=1007,Dr=1008,ti=1009,Tx=1010,Ax=1011,nl=1012,Wp=1013,qi=1014,Ci=1015,Un=1016,Xp=1017,Yp=1018,Ro=1020,bx=35902,Rx=35899,Cx=1021,Px=1022,Wi=1023,Kr=1026,Ur=1027,qp=1028,$p=1029,Es=1030,Kp=1031,Zp=1033,Uu=33776,Fu=33777,Ou=33778,zu=33779,sd=35840,od=35841,ad=35842,ld=35843,ud=36196,cd=37492,fd=37496,hd=37488,dd=37489,fc=37490,pd=37491,md=37808,gd=37809,vd=37810,_d=37811,xd=37812,yd=37813,Sd=37814,Md=37815,wd=37816,Ed=37817,Td=37818,Ad=37819,bd=37820,Rd=37821,Cd=36492,Pd=36494,Ld=36495,Id=36283,Nd=36284,hc=36285,Dd=36286,T1=3200,Co=0,A1=1,Lr="",jn="srgb",dc="srgb-linear",pc="linear",vt="srgb",xf=7680,b1=519,R1=512,C1=513,P1=514,Lx=515,L1=516,I1=517,Ix=518,Nx=519,Dx=35044,F0="300 es",Pi=2e3,il=2001;function N1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function D1(){const n=mc("canvas");return n.style.display="block",n}const O0={};function gc(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ux(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=Ux(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ht(...n){n=Ux(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vo(...n){const e=n.join(" ");e in O0||(O0[e]=!0,Je(...n))}function U1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const F1={[Jh]:Jh,[jh]:nd,[ed]:ed,[ja]:td,[Qh]:Qh,[nd]:jh,[id]:id,[td]:ja};class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=Math.PI/180,vc=180/Math.PI;function es(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function O1(n,e){return(n%e+e)%e}function Sf(n,e,t){return(1-t)*n+t*e}function z1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fx(n,e){if(e.constructor===Float32Array)return n;const t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ox(n,e){if(e.constructor===Float32Array)return n;const t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const dm=class dm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dm.prototype.isVector2=!0;let fe=dm;class vr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(h!==y||l!==d||u!==p||c!==g){let _=l*d+u*p+c*g+h*y;_<0&&(d=-d,p=-p,g=-g,y=-y,_=-_);let f=1-a;if(_<.9995){const v=Math.acos(_),S=Math.sin(v);f=Math.sin(f*v)/S,a=Math.sin(a*v)/S,l=l*f+d*a,u=u*f+p*a,c=c*f+g*a,h=h*f+y*a}else{l=l*f+d*a,u=u*f+p*a,c=c*f+g*a,h=h*f+y*a;const v=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=v,u*=v,c*=v,h*=v}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+c*h+l*p-u*d,e[t+1]=l*g+c*d+u*h-a*p,e[t+2]=u*g+c*p+a*d-l*h,e[t+3]=c*g-a*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"YXZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"ZXY":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"ZYX":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"YZX":this._x=d*c*h+u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h-d*p*g;break;case"XZY":this._x=d*c*h-u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h+d*p*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pm=class pm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(z0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mf.copy(this).projectOnVector(e),this.sub(Mf)}reflect(e){return this.sub(Mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pm.prototype.isVector3=!0;let I=pm;const Mf=new I,z0=new vr,mm=class mm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],p=i[5],g=i[8],y=r[0],_=r[3],f=r[6],v=r[1],S=r[4],M=r[7],E=r[2],w=r[5],m=r[8];return s[0]=o*y+a*v+l*E,s[3]=o*_+a*S+l*w,s[6]=o*f+a*M+l*m,s[1]=u*y+c*v+h*E,s[4]=u*_+c*S+h*w,s[7]=u*f+c*M+h*m,s[2]=d*y+p*v+g*E,s[5]=d*_+p*S+g*w,s[8]=d*f+p*M+g*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,d=a*l-c*s,p=u*s-o*l,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=h*y,e[1]=(r*u-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*l-u*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return vo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wf.makeScale(e,t)),this}rotate(e){return vo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wf.makeRotation(-e)),this}translate(e,t){return vo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mm.prototype.isMatrix3=!0;let Qe=mm;const wf=new Qe,k0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k1(){const n={enabled:!0,workingColorSpace:dc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=_o(r.r),r.g=_o(r.g),r.b=_o(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Lr?pc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dc]:{primaries:e,whitePoint:i,transfer:pc,toXYZ:k0,fromXYZ:B0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:k0,fromXYZ:B0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),n}const ct=k1();function hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ls;class B1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=mc("canvas")),Ls.width=e.width,Ls.height=e.height;const r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hr(t[i]/255)*255):t[i]=hr(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let H1=0;class Jp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ef(r[o].image)):s.push(Ef(r[o]))}else s=Ef(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ef(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?B1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let G1=0;const Tf=new I;class En extends Cs{constructor(e=En.DEFAULT_IMAGE,t=En.DEFAULT_MAPPING,i=ur,r=ur,s=Vn,o=Dr,a=Wi,l=ti,u=En.DEFAULT_ANISOTROPY,c=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=es(),this.name="",this.source=new Jp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tl:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case rd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tl:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case rd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Ex;En.DEFAULT_ANISOTROPY=1;const gm=class gm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],g=l[9],y=l[2],_=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-_)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+_)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(u+1)/2,M=(p+1)/2,E=(f+1)/2,w=(c+d)/4,m=(h+y)/4,x=(g+_)/4;return S>M&&S>E?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=m/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=x/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=m/s,r=x/s),this.set(i,r,s,t),this}let v=Math.sqrt((_-g)*(_-g)+(h-y)*(h-y)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(_-g)/v,this.y=(h-y)/v,this.z=(d-c)/v,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gm.prototype.isVector4=!0;let Dt=gm;class V1 extends Cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new En({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Jp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends V1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class zx extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class W1 extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const yc=class yc{constructor(e,t,i,r,s,o,a,l,u,c,h,d,p,g,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,d,p,g,y,_)}set(e,t,i,r,s,o,a,l,u,c,h,d,p,g,y,_){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Is.setFromMatrixColumn(e,0).length(),s=1/Is.setFromMatrixColumn(e,1).length(),o=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*h,g=a*c,y=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+g*u,t[5]=d-y*u,t[9]=-a*l,t[2]=y-d*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*h,g=u*c,y=u*h;t[0]=d+y*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*h,g=u*c,y=u*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*c,t[9]=y-d*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*h,g=a*c,y=a*h;t[0]=l*c,t[4]=g*u-p,t[8]=d*u+y,t[1]=l*h,t[5]=y*u+d,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,g=a*l,y=a*u;t[0]=l*c,t[4]=y-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+g,t[10]=d-y*h}else if(e.order==="XZY"){const d=o*l,p=o*u,g=a*l,y=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+y,t[5]=o*c,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*c,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X1,e,Y1)}lookAt(e,t,i){const r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Sr.crossVectors(i,Zn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Sr.crossVectors(i,Zn)),Sr.normalize(),Ol.crossVectors(Zn,Sr),r[0]=Sr.x,r[4]=Ol.x,r[8]=Zn.x,r[1]=Sr.y,r[5]=Ol.y,r[9]=Zn.y,r[2]=Sr.z,r[6]=Ol.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],p=i[13],g=i[2],y=i[6],_=i[10],f=i[14],v=i[3],S=i[7],M=i[11],E=i[15],w=r[0],m=r[4],x=r[8],R=r[12],A=r[1],C=r[5],N=r[9],B=r[13],P=r[2],F=r[6],V=r[10],D=r[14],W=r[3],k=r[7],X=r[11],q=r[15];return s[0]=o*w+a*A+l*P+u*W,s[4]=o*m+a*C+l*F+u*k,s[8]=o*x+a*N+l*V+u*X,s[12]=o*R+a*B+l*D+u*q,s[1]=c*w+h*A+d*P+p*W,s[5]=c*m+h*C+d*F+p*k,s[9]=c*x+h*N+d*V+p*X,s[13]=c*R+h*B+d*D+p*q,s[2]=g*w+y*A+_*P+f*W,s[6]=g*m+y*C+_*F+f*k,s[10]=g*x+y*N+_*V+f*X,s[14]=g*R+y*B+_*D+f*q,s[3]=v*w+S*A+M*P+E*W,s[7]=v*m+S*C+M*F+E*k,s[11]=v*x+S*N+M*V+E*X,s[15]=v*R+S*B+M*D+E*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],g=e[3],y=e[7],_=e[11],f=e[15],v=l*p-u*d,S=a*p-u*h,M=a*d-l*h,E=o*p-u*c,w=o*d-l*c,m=o*h-a*c;return t*(y*v-_*S+f*M)-i*(g*v-_*E+f*w)+r*(g*S-y*E+f*m)-s*(g*M-y*w+_*m)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],g=e[12],y=e[13],_=e[14],f=e[15],v=t*a-i*o,S=t*l-r*o,M=t*u-s*o,E=i*l-r*a,w=i*u-s*a,m=r*u-s*l,x=c*y-h*g,R=c*_-d*g,A=c*f-p*g,C=h*_-d*y,N=h*f-p*y,B=d*f-p*_,P=v*B-S*N+M*C+E*A-w*R+m*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/P;return e[0]=(a*B-l*N+u*C)*F,e[1]=(r*N-i*B-s*C)*F,e[2]=(y*m-_*w+f*E)*F,e[3]=(d*w-h*m-p*E)*F,e[4]=(l*A-o*B-u*R)*F,e[5]=(t*B-r*A+s*R)*F,e[6]=(_*M-g*m-f*S)*F,e[7]=(c*m-d*M+p*S)*F,e[8]=(o*N-a*A+u*x)*F,e[9]=(i*A-t*N-s*x)*F,e[10]=(g*w-y*M+f*v)*F,e[11]=(h*M-c*w-p*v)*F,e[12]=(a*R-o*C-l*x)*F,e[13]=(t*C-i*R+r*x)*F,e[14]=(y*S-g*E-_*v)*F,e[15]=(c*E-h*S+d*v)*F,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,d=s*u,p=s*c,g=s*h,y=o*c,_=o*h,f=a*h,v=l*u,S=l*c,M=l*h,E=i.x,w=i.y,m=i.z;return r[0]=(1-(y+f))*E,r[1]=(p+M)*E,r[2]=(g-S)*E,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(d+f))*w,r[6]=(_+v)*w,r[7]=0,r[8]=(g+S)*m,r[9]=(_-v)*m,r[10]=(1-(d+y))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Is.set(r[0],r[1],r[2]).length();const a=Is.set(r[4],r[5],r[6]).length(),l=Is.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Mi.copy(this);const u=1/o,c=1/a,h=1/l;return Mi.elements[0]*=u,Mi.elements[1]*=u,Mi.elements[2]*=u,Mi.elements[4]*=c,Mi.elements[5]*=c,Mi.elements[6]*=c,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===Pi)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===il)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===Pi)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===il)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};yc.prototype.isMatrix4=!0;let pt=yc;const Is=new I,Mi=new pt,X1=new I(0,0,0),Y1=new I(1,1,1),Sr=new I,Ol=new I,Zn=new I,H0=new pt,G0=new vr;class Fi{constructor(e=0,t=0,i=0,r=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-it(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return H0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(H0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return G0.setFromEuler(this),this.setFromQuaternion(G0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class kx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q1=0;const V0=new I,Ns=new vr,Qi=new pt,zl=new I,ea=new I,$1=new I,K1=new vr,W0=new I(1,0,0),X0=new I(0,1,0),Y0=new I(0,0,1),q0={type:"added"},Z1={type:"removed"},Ds={type:"childadded",child:null},Af={type:"childremoved",child:null};class Vt extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new I,t=new Fi,i=new vr,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new Qe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(W0,e)}rotateY(e){return this.rotateOnAxis(X0,e)}rotateZ(e){return this.rotateOnAxis(Y0,e)}translateOnAxis(e,t){return V0.copy(e).applyQuaternion(this.quaternion),this.position.add(V0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(W0,e)}translateY(e){return this.translateOnAxis(X0,e)}translateZ(e){return this.translateOnAxis(Y0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zl.copy(e):zl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ea,zl,this.up):Qi.lookAt(zl,ea,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q0),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Z1),Af.child=e,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q0),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,$1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,K1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vt.DEFAULT_UP=new I(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Nt extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J1={type:"move"};class bf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const y of e.hand.values()){const _=t.getJointPose(y,i),f=this._getHandJoint(u,y);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&d>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},kl={h:0,s:0,l:0};function Rf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=O1(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Rf(o,s,e+1/3),this.g=Rf(o,s,e),this.b=Rf(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=jn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){const i=Bx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=_o(e.r),this.g=_o(e.g),this.b=_o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return ct.workingToColorSpace(xn.copy(this),e),Math.round(it(xn.r*255,0,255))*65536+Math.round(it(xn.g*255,0,255))*256+Math.round(it(xn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(xn.copy(this),t);const i=xn.r,r=xn.g,s=xn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=jn){ct.workingToColorSpace(xn.copy(this),e);const t=xn.r,i=xn.g,r=xn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(kl);const i=Sf(Mr.h,kl.h,t),r=Sf(Mr.s,kl.s,t),s=Sf(Mr.l,kl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new Xe;Xe.NAMES=Bx;class Qp{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=i}clone(){return new Qp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class jp extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wi=new I,ji=new I,Cf=new I,er=new I,Us=new I,Fs=new I,$0=new I,Pf=new I,Lf=new I,If=new I,Nf=new Dt,Df=new Dt,Uf=new Dt;class hi{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wi.subVectors(e,t),r.cross(wi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wi.subVectors(r,t),ji.subVectors(i,t),Cf.subVectors(e,t);const o=wi.dot(wi),a=wi.dot(ji),l=wi.dot(Cf),u=ji.dot(ji),c=ji.dot(Cf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(u*l-a*c)*d,g=(o*c-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Nf.setScalar(0),Df.setScalar(0),Uf.setScalar(0),Nf.fromBufferAttribute(e,t),Df.fromBufferAttribute(e,i),Uf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Nf,s.x),o.addScaledVector(Df,s.y),o.addScaledVector(Uf,s.z),o}static isFrontFacing(e,t,i,r){return wi.subVectors(i,t),ji.subVectors(e,t),wi.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),wi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return hi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Us.subVectors(r,i),Fs.subVectors(s,i),Pf.subVectors(e,i);const l=Us.dot(Pf),u=Fs.dot(Pf);if(l<=0&&u<=0)return t.copy(i);Lf.subVectors(e,r);const c=Us.dot(Lf),h=Fs.dot(Lf);if(c>=0&&h<=c)return t.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Us,o);If.subVectors(e,s);const p=Us.dot(If),g=Fs.dot(If);if(g>=0&&p<=g)return t.copy(s);const y=p*u-l*g;if(y<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Fs,a);const _=c*g-p*h;if(_<=0&&h-c>=0&&p-g>=0)return $0.subVectors(s,r),a=(h-c)/(h-c+(p-g)),t.copy(r).addScaledVector($0,a);const f=1/(_+y+d);return o=y*f,a=d*f,t.copy(i).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ts{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(s,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Hl.subVectors(this.max,ta),Os.subVectors(e.a,ta),zs.subVectors(e.b,ta),ks.subVectors(e.c,ta),wr.subVectors(zs,Os),Er.subVectors(ks,zs),rs.subVectors(Os,ks);let t=[0,-wr.z,wr.y,0,-Er.z,Er.y,0,-rs.z,rs.y,wr.z,0,-wr.x,Er.z,0,-Er.x,rs.z,0,-rs.x,-wr.y,wr.x,0,-Er.y,Er.x,0,-rs.y,rs.x,0];return!Ff(t,Os,zs,ks,Hl)||(t=[1,0,0,0,1,0,0,0,1],!Ff(t,Os,zs,ks,Hl))?!1:(Gl.crossVectors(wr,Er),t=[Gl.x,Gl.y,Gl.z],Ff(t,Os,zs,ks,Hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const tr=[new I,new I,new I,new I,new I,new I,new I,new I],Ei=new I,Bl=new ts,Os=new I,zs=new I,ks=new I,wr=new I,Er=new I,rs=new I,ta=new I,Hl=new I,Gl=new I,ss=new I;function Ff(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ss.fromArray(n,s);const a=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),l=e.dot(ss),u=t.dot(ss),c=i.dot(ss);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const qt=new I,Vl=new fe;let Q1=0;class Ni extends Cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dx,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ox(e,this.array)}}class Hx extends Ni{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Gx extends Ni{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends Ni{constructor(e,t,i){super(new Float32Array(e),t,i)}}const j1=new ts,na=new I,Of=new I;class Bo{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):j1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);const t=na.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(na,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(Of)),this.expandByPoint(na.copy(e.center).sub(Of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ew=0;const li=new pt,zf=new Vt,Bs=new I,Jn=new ts,ia=new ts,rn=new I;class Bt extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N1(e)?Gx:Hx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return zf.lookAt(e),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Jn.min,ia.min),Jn.expandByPoint(rn),rn.addVectors(Jn.max,ia.max),Jn.expandByPoint(rn)):(Jn.expandByPoint(ia.min),Jn.expandByPoint(ia.max))}Jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)rn.fromBufferAttribute(a,u),l&&(Bs.fromBufferAttribute(e,u),rn.add(Bs)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new I,l[R]=new I;const c=new I,h=new I,d=new I,p=new fe,g=new fe,y=new fe,_=new I,f=new I;function v(R,A,C){u[R]=u[A]=u[C]=1,c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,C),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,A),y.fromBufferAttribute(s,C),h.sub(c),d.sub(c),g.sub(p),y.sub(p);const N=1/(g.x*y.y-y.x*g.y);isFinite(N)&&(_.copy(h).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(N),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(N),a[R].add(_),a[A].add(_),a[C].add(_),l[R].add(f),l[A].add(f),l[C].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,A=S.length;R<A;++R){const C=S[R],N=C.start,B=C.count;for(let P=N,F=N+B;P<F;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new I,E=new I,w=new I,m=new I;function x(R){w.fromBufferAttribute(r,R),m.copy(w);const A=a[R];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),E.crossVectors(m,A);const N=E.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,A=i.count;R<A;++R)u[R]&&x(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ni(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new I,s=new I,o=new I,a=new I,l=new I,u=new I,c=new I,h=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),y=e.getX(d+1),_=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,_),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,_),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let p=0,g=0;for(let y=0,_=l.length;y<_;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*c;for(let f=0;f<c;f++)d[g++]=u[p++]}return new Ni(d,c,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dx,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=K0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=K0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function K0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=es()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Rn=new I;class _c{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?kc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){gc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ni(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _c(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fx(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ox(e,this.data.array)}}const kf=new I,nw=new I,iw=new Qe;class Rr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=kf.subVectors(i,t).cross(nw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(kf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||iw.getNormalMatrix(e),r=this.coplanarPoint(kf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let rw=0;class $i extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rw++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Na,this.side=qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mx,this.blendDst=wx,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xf,this.stencilZFail=xf,this.stencilZPass=xf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vx extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hs;const ra=new I,Gs=new I,Vs=new I,Ws=new fe,sa=new fe,Wx=new pt,Wl=new I,oa=new I,Xl=new I,Z0=new fe,Bf=new fe,J0=new fe;class sw extends Vt{constructor(e=new Vx){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tw(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new _c(i,3,0,!1)),Hs.setAttribute("uv",new _c(i,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Wx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Yl(Wl.set(-.5,-.5,0),Vs,o,Gs,r,s),Yl(oa.set(.5,-.5,0),Vs,o,Gs,r,s),Yl(Xl.set(.5,.5,0),Vs,o,Gs,r,s),Z0.set(0,0),Bf.set(1,0),J0.set(1,1);let a=e.ray.intersectTriangle(Wl,oa,Xl,!1,ra);if(a===null&&(Yl(oa.set(-.5,.5,0),Vs,o,Gs,r,s),Bf.set(0,1),a=e.ray.intersectTriangle(Wl,Xl,oa,!1,ra),a===null))return;const l=e.ray.origin.distanceTo(ra);l<e.near||l>e.far||t.push({distance:l,point:ra.clone(),uv:hi.getInterpolation(ra,Wl,oa,Xl,Z0,Bf,J0,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Yl(n,e,t,i,r,s){Ws.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(sa.x=s*Ws.x-r*Ws.y,sa.y=r*Ws.x+s*Ws.y):sa.copy(Ws),n.copy(e),n.x+=sa.x,n.y+=sa.y,n.applyMatrix4(Wx)}const nr=new I,Hf=new I,ql=new I,$l=new I;class Xx{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Hf.copy(e).add(t).multiplyScalar(.5),ql.copy(t).sub(e).normalize(),$l.copy(this.origin).sub(Hf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ql),a=$l.dot(this.direction),l=-$l.dot(ql),u=$l.lengthSq(),c=Math.abs(1-o*o);let h,d,p,g;if(c>0)if(h=o*l-a,d=o*a-l,g=s*c,h>=0)if(d>=-g)if(d<=g){const y=1/c;h*=y,d*=y,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Hf).addScaledVector(ql,d),p}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);const i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,g=t.x-o.x,y=t.y-o.y,_=t.z-o.z,f=i.x-o.x,v=i.y-o.y,S=i.z-o.z,M=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let m,x,R,A,C,N,B,P,F,V,D,W;if(M>=E&&M>=w?(R=l,N=h,F=g,W=f,l>=0?(m=u,x=c,A=d,C=p,B=y,P=_,V=v,D=S):(m=c,x=u,A=p,C=d,B=_,P=y,V=S,D=v)):E>=w?(R=u,N=d,F=y,W=v,u>=0?(m=c,x=l,A=p,C=h,B=_,P=g,V=S,D=f):(m=l,x=c,A=h,C=p,B=g,P=_,V=f,D=S)):(R=c,N=p,F=_,W=S,c>=0?(m=l,x=u,A=h,C=d,B=g,P=y,V=f,D=v):(m=u,x=l,A=d,C=h,B=y,P=g,V=v,D=f)),R===0)return null;const k=m/R,X=x/R,q=1/R,me=A-k*N,Ie=C-X*N,Q=B-k*F,de=P-X*F,ve=V-k*W,_e=D-X*W,xe=ve*de-_e*Q,oe=me*_e-Ie*ve,Fe=Q*Ie-de*me;if(r){if(xe<0||oe<0||Fe<0)return null}else if((xe<0||oe<0||Fe<0)&&(xe>0||oe>0||Fe>0))return null;const le=xe+oe+Fe;if(le===0)return null;const Re=q*(xe*N+oe*F+Fe*W);return(le>0?Re<0:Re>0)?null:this.at(Re/le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ts extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Q0=new pt,os=new Xx,Kl=new Bo,j0=new I,Zl=new I,Jl=new I,Ql=new I,Gf=new I,jl=new I,eg=new I,eu=new I;class rt extends Vt{constructor(e=new Bt,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){jl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Gf.fromBufferAttribute(h,e),o?jl.addScaledVector(Gf,c):jl.addScaledVector(Gf.sub(t),c))}t.add(jl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),os.copy(e.ray).recast(e.near),!(Kl.containsPoint(os.origin)===!1&&(os.intersectSphere(Kl,j0)===null||os.origin.distanceToSquared(j0)>(e.far-e.near)**2))&&(Q0.copy(s).invert(),os.copy(e.ray).applyMatrix4(Q0),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){const _=d[g],f=o[_.materialIndex],v=Math.max(_.start,p.start),S=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let M=v,E=S;M<E;M+=3){const w=a.getX(M),m=a.getX(M+1),x=a.getX(M+2);r=tu(this,f,e,i,u,c,h,w,m,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let _=g,f=y;_<f;_+=3){const v=a.getX(_),S=a.getX(_+1),M=a.getX(_+2);r=tu(this,o,e,i,u,c,h,v,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){const _=d[g],f=o[_.materialIndex],v=Math.max(_.start,p.start),S=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let M=v,E=S;M<E;M+=3){const w=M,m=M+1,x=M+2;r=tu(this,f,e,i,u,c,h,w,m,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let _=g,f=y;_<f;_+=3){const v=_,S=_+1,M=_+2;r=tu(this,o,e,i,u,c,h,v,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function ow(n,e,t,i,r,s,o,a){let l;if(e.side===wn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===qr,a),l===null)return null;eu.copy(a),eu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(eu);return u<t.near||u>t.far?null:{distance:u,point:eu.clone(),object:n}}function tu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Zl),n.getVertexPosition(l,Jl),n.getVertexPosition(u,Ql);const c=ow(n,e,t,i,Zl,Jl,Ql,eg);if(c){const h=new I;hi.getBarycoord(eg,Zl,Jl,Ql,h),r&&(c.uv=hi.getInterpolatedAttribute(r,a,l,u,h,new fe)),s&&(c.uv1=hi.getInterpolatedAttribute(s,a,l,u,h,new fe)),o&&(c.normal=hi.getInterpolatedAttribute(o,a,l,u,h,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new I,materialIndex:0};hi.getNormal(Zl,Jl,Ql,d.normal),c.face=d,c.barycoord=h}return c}class Yx extends En{constructor(e=null,t=1,i=1,r,s,o,a,l,u=cn,c=cn,h,d){super(null,o,a,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tg extends Ni{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xs=new pt,ng=new pt,nu=[],ig=new ts,aw=new pt,aa=new rt,la=new Bo;class rg extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,aw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),ig.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(ig)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),la.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),ng.multiplyMatrices(i,Xs),aa.matrixWorld=ng,aa.raycast(e,nu);for(let o=0,a=nu.length;o<a;o++){const l=nu[o];l.instanceId=s,l.object=this,t.push(l)}nu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yx(new Float32Array(r*this.count),r,this.count,qp,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new Bo,lw=new fe(.5,.5),iu=new I;class rl{constructor(e=new Rr,t=new Rr,i=new Rr,r=new Rr,s=new Rr,o=new Rr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],g=s[8],y=s[9],_=s[10],f=s[11],v=s[12],S=s[13],M=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,f-g,E-v).normalize(),r[1].setComponents(u+o,p+c,f+g,E+v).normalize(),r[2].setComponents(u+a,p+h,f+y,E+S).normalize(),r[3].setComponents(u-a,p-h,f-y,E-S).normalize(),i)r[4].setComponents(l,d,_,M).normalize(),r[5].setComponents(u-l,p-d,f-_,E-M).normalize();else if(r[4].setComponents(u-l,p-d,f-_,E-M).normalize(),t===Pi)r[5].setComponents(u+l,p+d,f+_,E+M).normalize();else if(t===il)r[5].setComponents(l,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const t=lw.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(iu.x=r.normal.x>0?e.max.x:e.min.x,iu.y=r.normal.y>0?e.max.y:e.min.y,iu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(iu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const sg=new pt;class em{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];sg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new rl),i[r].setFromProjectionMatrix(sg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new em().copy(this)}}class qx extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const og=new pt,Ud=new Xx,ru=new Bo,su=new I;class uw extends Vt{constructor(e=new Bt,t=new qx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ru.copy(i.boundingSphere),ru.applyMatrix4(r),ru.radius+=s,e.ray.intersectsSphere(ru)===!1)return;og.copy(r).invert(),Ud.copy(e.ray).applyMatrix4(og);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,y=p;g<y;g++){const _=u.getX(g);su.fromBufferAttribute(h,_),ag(su,_,l,r,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,y=p;g<y;g++)su.fromBufferAttribute(h,g),ag(su,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ag(n,e,t,i,r,s,o){const a=Ud.distanceSqToPoint(n);if(a<t){const l=new I;Ud.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class $x extends En{constructor(e=[],t=bo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cw extends En{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Po extends En{constructor(e,t,i=qi,r,s,o,a=cn,l=cn,u,c=Kr,h=1){if(c!==Kr&&c!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Kx extends Po{constructor(e,t=qi,i=bo,r,s,o=cn,a=cn,l,u=Kr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zx extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qn extends Bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2));function g(y,_,f,v,S,M,E,w,m,x,R){const A=M/m,C=E/x,N=M/2,B=E/2,P=w/2,F=m+1,V=x+1;let D=0,W=0;const k=new I;for(let X=0;X<V;X++){const q=X*C-B;for(let me=0;me<F;me++){const Ie=me*A-N;k[y]=Ie*v,k[_]=q*S,k[f]=P,u.push(k.x,k.y,k.z),k[y]=0,k[_]=0,k[f]=w>0?1:-1,c.push(k.x,k.y,k.z),h.push(me/m),h.push(1-X/x),D+=1}}for(let X=0;X<x;X++)for(let q=0;q<m;q++){const me=d+q+F*X,Ie=d+q+F*(X+1),Q=d+(q+1)+F*(X+1),de=d+(q+1)+F*X;l.push(me,Ie,de),l.push(Ie,Q,de),W+=6}a.addGroup(p,W,R),p+=W,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class tm extends Bt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,d=t,p=2*h+d,g=i*2+s,y=r+1,_=new I,f=new I;for(let v=0;v<=g;v++){let S=0,M=0,E=0,w=0;if(v<=i){const R=v/i,A=R*Math.PI/2;M=-c-e*Math.cos(A),E=e*Math.sin(A),w=-e*Math.cos(A),S=R*h}else if(v<=i+s){const R=(v-i)/s;M=-c+R*t,E=e,w=0,S=h+R*d}else{const R=(v-i-s)/i,A=R*Math.PI/2;M=c+e*Math.sin(A),E=e*Math.cos(A),w=e*Math.sin(A),S=h+d+R*h}const m=Math.max(0,Math.min(1,S/p));let x=0;v===0?x=.5/r:v===g&&(x=-.5/r);for(let R=0;R<=r;R++){const A=R/r,C=A*Math.PI*2,N=Math.sin(C),B=Math.cos(C);f.x=-E*B,f.y=M,f.z=E*N,a.push(f.x,f.y,f.z),_.set(-E*B,w,E*N),_.normalize(),l.push(_.x,_.y,_.z),u.push(A+x,m)}if(v>0){const R=(v-1)*y;for(let A=0;A<r;A++){const C=R+A,N=R+A+1,B=v*y+A,P=v*y+A+1;o.push(C,N,B),o.push(N,P,B)}}}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Zr extends Bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new I,c=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $t extends Bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],d=[],p=[];let g=0;const y=[],_=i/2;let f=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function v(){const M=new I,E=new I;let w=0;const m=(t-e)/i;for(let x=0;x<=s;x++){const R=[],A=x/s,C=A*(t-e)+e;for(let N=0;N<=r;N++){const B=N/r,P=B*l+a,F=Math.sin(P),V=Math.cos(P);E.x=C*F,E.y=-A*i+_,E.z=C*V,h.push(E.x,E.y,E.z),M.set(F,m,V).normalize(),d.push(M.x,M.y,M.z),p.push(B,1-A),R.push(g++)}y.push(R)}for(let x=0;x<r;x++)for(let R=0;R<s;R++){const A=y[R][x],C=y[R+1][x],N=y[R+1][x+1],B=y[R][x+1];(e>0||R!==0)&&(c.push(A,C,B),w+=3),(t>0||R!==s-1)&&(c.push(C,N,B),w+=3)}u.addGroup(f,w,0),f+=w}function S(M){const E=g,w=new fe,m=new I;let x=0;const R=M===!0?e:t,A=M===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,_*A,0),d.push(0,A,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=r;N++){const P=N/r*l+a,F=Math.cos(P),V=Math.sin(P);m.x=R*V,m.y=_*A,m.z=R*F,h.push(m.x,m.y,m.z),d.push(0,A,0),w.x=F*.5+.5,w.y=V*.5*A+.5,p.push(w.x,w.y),g++}for(let N=0;N<r;N++){const B=E+N,P=C+N;M===!0?c.push(P,P+1,B):c.push(P+1,P,B),x+=3}u.addGroup(f,x,M===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nm extends $t{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new nm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],d=i[r+1]-c,p=(o-c)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new fe:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new I,r=[],s=[],o=[],a=new I,l=new pt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),d<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(it(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(it(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class im extends Ki{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*h+this.aX,u=d*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class fw extends im{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function rm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let d=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,p*=c,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const lg=new I,ug=new I,Vf=new rm,Wf=new rm,Xf=new rm;class sl extends Ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(ug.subVectors(r[0],r[1]).add(r[0]),u=ug);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(lg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=lg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),g<1e-4&&(g=y),_<1e-4&&(_=y),Vf.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,g,y,_),Wf.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,g,y,_),Xf.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,g,y,_)}else this.curveType==="catmullrom"&&(Vf.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),Wf.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),Xf.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return i.set(Vf.calc(l),Wf.calc(l),Xf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function hw(n,e){const t=1-n;return t*t*e}function dw(n,e){return 2*(1-n)*n*e}function pw(n,e){return n*n*e}function Da(n,e,t,i){return hw(n,e)+dw(n,t)+pw(n,i)}function mw(n,e){const t=1-n;return t*t*t*e}function gw(n,e){const t=1-n;return 3*t*t*n*e}function vw(n,e){return 3*(1-n)*n*n*e}function _w(n,e){return n*n*n*e}function Ua(n,e,t,i,r){return mw(n,e)+gw(n,t)+vw(n,i)+_w(n,r)}class Jx extends Ki{constructor(e=new fe,t=new fe,i=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new fe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xw extends Ki{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y),Ua(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qx extends Ki{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yw extends Ki{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jx extends Ki{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ey extends Ki{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y),Da(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sm extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(cg(a,l.x,u.x,c.x,h.x),cg(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new fe().fromArray(r))}return this}}var xc=Object.freeze({__proto__:null,ArcCurve:fw,CatmullRomCurve3:sl,CubicBezierCurve:Jx,CubicBezierCurve3:xw,EllipseCurve:im,LineCurve:Qx,LineCurve3:yw,QuadraticBezierCurve:jx,QuadraticBezierCurve3:ey,SplineCurve:sm});class Sw extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new xc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Fd extends Sw{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Qx(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new jx(this.currentPoint.clone(),new fe(e,t),new fe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Jx(this.currentPoint.clone(),new fe(e,t),new fe(i,r),new fe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new sm(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new im(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class om extends Fd{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Fd().fromJSON(r))}return this}}function Mw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=ty(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=bw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let d=t;d<r;d+=t){const p=n[d],g=n[d+1];p<a&&(a=p),g<l&&(l=g),p>c&&(c=p),g>h&&(h=g)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return ol(s,o,t,a,l,u,0),o}function ty(n,e,t,i,r){let s;if(r===zw(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=fg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=fg(o/i|0,n[o],n[o+1],s);return s&&Lo(s,s.next)&&(ll(s),s=s.next),s}function As(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Lo(t,t.next)||Ut(t.prev,t,t.next)===0)){if(ll(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ol(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Iw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?Ew(n,i,r,s):ww(n)){e.push(l.i,n.i,u.i),ll(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=Tw(As(n),e),ol(n,e,t,i,r,s,2)):o===2&&Aw(n,e,t,i,r,s):ol(As(n),e,t,i,r,s,1);break}}}function ww(n){const e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),d=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=h&&g.y<=p&&_a(r,a,s,l,o,u,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ew(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ut(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,d=o.y,p=Math.min(a,l,u),g=Math.min(c,h,d),y=Math.max(a,l,u),_=Math.max(c,h,d),f=Od(p,g,e,t,i),v=Od(y,_,e,t,i);let S=n.prevZ,M=n.nextZ;for(;S&&S.z>=f&&M&&M.z<=v;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=_&&S!==r&&S!==o&&_a(a,c,l,h,u,d,S.x,S.y)&&Ut(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=y&&M.y>=g&&M.y<=_&&M!==r&&M!==o&&_a(a,c,l,h,u,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=_&&S!==r&&S!==o&&_a(a,c,l,h,u,d,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=_&&M!==r&&M!==o&&_a(a,c,l,h,u,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Tw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Lo(i,r)&&iy(i,t,t.next,r)&&al(i,r)&&al(r,i)&&(e.push(i.i,t.i,r.i),ll(t),ll(t.next),t=n=r),t=t.next}while(t!==n);return As(t)}function Aw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Uw(o,a)){let l=ry(o,a);o=As(o,o.next),l=As(l,l.next),ol(o,e,t,i,r,s,0),ol(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function bw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=ty(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(Dw(u))}r.sort(Rw);for(let s=0;s<r.length;s++)t=Cw(r[s],t);return t}function Rw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Cw(n,e){const t=Pw(n,e);if(!t)return e;const i=ry(t,n);return As(i,i.next),As(t,t.next)}function Pw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Lo(n,t))return t;do{if(Lo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ny(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);al(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&Lw(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function Lw(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function Iw(n,e,t,i){let r=n;do r.z===0&&(r.z=Od(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Nw(r)}function Nw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Od(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ny(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function _a(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&ny(n,e,t,i,r,s,o,a)}function Uw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Fw(n,e)&&(al(n,e)&&al(e,n)&&Ow(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||Lo(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Lo(n,e){return n.x===e.x&&n.y===e.y}function iy(n,e,t,i){const r=au(Ut(n,e,t)),s=au(Ut(n,e,i)),o=au(Ut(t,i,n)),a=au(Ut(t,i,e));return!!(r!==s&&o!==a||r===0&&ou(n,t,e)||s===0&&ou(n,i,e)||o===0&&ou(t,n,i)||a===0&&ou(t,e,i))}function ou(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function au(n){return n>0?1:n<0?-1:0}function Fw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&iy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function al(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function Ow(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ry(n,e){const t=zd(n.i,n.x,n.y),i=zd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function fg(n,e,t,i){const r=zd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zw(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class kw{static triangulate(e,t,i=2){return Mw(e,t,i)}}class uo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return uo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];hg(e),dg(i,e);let o=e.length;t.forEach(hg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,dg(i,t[l]);const a=kw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function hg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function dg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Bc extends Bt{constructor(e=new om([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Bw;let S,M=!1,E,w,m,x;if(f){S=f.getSpacedPoints(c),M=!0,d=!1;const O=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(c,O),w=new I,m=new I,x=new I}d||(_=0,p=0,g=0,y=0);const R=a.extractPoints(u);let A=R.shape;const C=R.holes;if(!uo.isClockWise(A)){A=A.reverse();for(let O=0,ee=C.length;O<ee;O++){const ge=C[O];uo.isClockWise(ge)&&(C[O]=ge.reverse())}}function B(O){const ge=10000000000000001e-36;let ue=O[0];for(let pe=1;pe<=O.length;pe++){const qe=pe%O.length,Oe=O[qe],Ye=Oe.x-ue.x,$e=Oe.y-ue.y,at=Ye*Ye+$e*$e,G=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(ue.x),Math.abs(ue.y)),Ct=ge*G*G;if(at<=Ct){O.splice(qe,1),pe--;continue}ue=Oe}}B(A),C.forEach(B);const P=C.length,F=A;for(let O=0;O<P;O++){const ee=C[O];A=A.concat(ee)}function V(O,ee,ge){return ee||ht("ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(ee,ge)}const D=A.length;function W(O,ee,ge){let ue,pe,qe;const Oe=O.x-ee.x,Ye=O.y-ee.y,$e=ge.x-O.x,at=ge.y-O.y,G=Oe*Oe+Ye*Ye,Ct=Oe*at-Ye*$e;if(Math.abs(Ct)>Number.EPSILON){const Ze=Math.sqrt(G),gt=Math.sqrt($e*$e+at*at),Ce=ee.x-Ye/Ze,_t=ee.y+Oe/Ze,ze=ge.x-at/gt,Ke=ge.y+$e/gt,L=((ze-Ce)*at-(Ke-_t)*$e)/(Oe*at-Ye*$e);ue=Ce+Oe*L-O.x,pe=_t+Ye*L-O.y;const T=ue*ue+pe*pe;if(T<=2)return new fe(ue,pe);qe=Math.sqrt(T/2)}else{let Ze=!1;Oe>Number.EPSILON?$e>Number.EPSILON&&(Ze=!0):Oe<-Number.EPSILON?$e<-Number.EPSILON&&(Ze=!0):Math.sign(Ye)===Math.sign(at)&&(Ze=!0),Ze?(ue=-Ye,pe=Oe,qe=Math.sqrt(G)):(ue=Oe,pe=Ye,qe=Math.sqrt(G/2))}return new fe(ue/qe,pe/qe)}const k=[];for(let O=0,ee=F.length,ge=ee-1,ue=O+1;O<ee;O++,ge++,ue++)ge===ee&&(ge=0),ue===ee&&(ue=0),k[O]=W(F[O],F[ge],F[ue]);const X=[];let q,me=k.concat();for(let O=0,ee=P;O<ee;O++){const ge=C[O];q=[];for(let ue=0,pe=ge.length,qe=pe-1,Oe=ue+1;ue<pe;ue++,qe++,Oe++)qe===pe&&(qe=0),Oe===pe&&(Oe=0),q[ue]=W(ge[ue],ge[qe],ge[Oe]);X.push(q),me=me.concat(q)}let Ie;if(_===0)Ie=uo.triangulateShape(F,C);else{const O=[],ee=[];for(let ge=0;ge<_;ge++){const ue=ge/_,pe=p*Math.cos(ue*Math.PI/2),qe=g*Math.sin(ue*Math.PI/2)+y;for(let Oe=0,Ye=F.length;Oe<Ye;Oe++){const $e=V(F[Oe],k[Oe],qe);oe($e.x,$e.y,-pe),ue===0&&O.push($e)}for(let Oe=0,Ye=P;Oe<Ye;Oe++){const $e=C[Oe];q=X[Oe];const at=[];for(let G=0,Ct=$e.length;G<Ct;G++){const Ze=V($e[G],q[G],qe);oe(Ze.x,Ze.y,-pe),ue===0&&at.push(Ze)}ue===0&&ee.push(at)}}Ie=uo.triangulateShape(O,ee)}const Q=Ie.length,de=g+y;for(let O=0;O<D;O++){const ee=d?V(A[O],me[O],de):A[O];M?(m.copy(E.normals[0]).multiplyScalar(ee.x),w.copy(E.binormals[0]).multiplyScalar(ee.y),x.copy(S[0]).add(m).add(w),oe(x.x,x.y,x.z)):oe(ee.x,ee.y,0)}for(let O=1;O<=c;O++)for(let ee=0;ee<D;ee++){const ge=d?V(A[ee],me[ee],de):A[ee];M?(m.copy(E.normals[O]).multiplyScalar(ge.x),w.copy(E.binormals[O]).multiplyScalar(ge.y),x.copy(S[O]).add(m).add(w),oe(x.x,x.y,x.z)):oe(ge.x,ge.y,h/c*O)}for(let O=_-1;O>=0;O--){const ee=O/_,ge=p*Math.cos(ee*Math.PI/2),ue=g*Math.sin(ee*Math.PI/2)+y;for(let pe=0,qe=F.length;pe<qe;pe++){const Oe=V(F[pe],k[pe],ue);oe(Oe.x,Oe.y,h+ge)}for(let pe=0,qe=C.length;pe<qe;pe++){const Oe=C[pe];q=X[pe];for(let Ye=0,$e=Oe.length;Ye<$e;Ye++){const at=V(Oe[Ye],q[Ye],ue);M?oe(at.x,at.y+S[c-1].y,S[c-1].x+ge):oe(at.x,at.y,h+ge)}}}ve(),_e();function ve(){const O=r.length/3;if(d){let ee=0,ge=D*ee;for(let ue=0;ue<Q;ue++){const pe=Ie[ue];Fe(pe[2]+ge,pe[1]+ge,pe[0]+ge)}ee=c+_*2,ge=D*ee;for(let ue=0;ue<Q;ue++){const pe=Ie[ue];Fe(pe[0]+ge,pe[1]+ge,pe[2]+ge)}}else{for(let ee=0;ee<Q;ee++){const ge=Ie[ee];Fe(ge[2],ge[1],ge[0])}for(let ee=0;ee<Q;ee++){const ge=Ie[ee];Fe(ge[0]+D*c,ge[1]+D*c,ge[2]+D*c)}}i.addGroup(O,r.length/3-O,0)}function _e(){const O=r.length/3;let ee=0;xe(F,ee),ee+=F.length;for(let ge=0,ue=C.length;ge<ue;ge++){const pe=C[ge];xe(pe,ee),ee+=pe.length}i.addGroup(O,r.length/3-O,1)}function xe(O,ee){let ge=O.length;for(;--ge>=0;){const ue=ge;let pe=ge-1;pe<0&&(pe=O.length-1);for(let qe=0,Oe=c+_*2;qe<Oe;qe++){const Ye=D*qe,$e=D*(qe+1),at=ee+ue+Ye,G=ee+pe+Ye,Ct=ee+pe+$e,Ze=ee+ue+$e;le(at,G,Ct,Ze)}}}function oe(O,ee,ge){l.push(O),l.push(ee),l.push(ge)}function Fe(O,ee,ge){Re(O),Re(ee),Re(ge);const ue=r.length/3,pe=v.generateTopUV(i,r,ue-3,ue-2,ue-1);te(pe[0]),te(pe[1]),te(pe[2])}function le(O,ee,ge,ue){Re(O),Re(ee),Re(ue),Re(ee),Re(ge),Re(ue);const pe=r.length/3,qe=v.generateSideWallUV(i,r,pe-6,pe-3,pe-2,pe-1);te(qe[0]),te(qe[1]),te(qe[3]),te(qe[1]),te(qe[2]),te(qe[3])}function Re(O){r.push(l[O*3+0]),r.push(l[O*3+1]),r.push(l[O*3+2])}function te(O){s.push(O.x),s.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Hw(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new xc[r.type]().fromJSON(r)),new Bc(i,e.options)}}const Bw={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new fe(s,o),new fe(a,l),new fe(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],d=e[r*3],p=e[r*3+1],g=e[r*3+2],y=e[s*3],_=e[s*3+1],f=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new fe(o,1-l),new fe(u,1-h),new fe(d,1-g),new fe(y,1-f)]:[new fe(a,1-l),new fe(c,1-h),new fe(p,1-g),new fe(_,1-f)]}};function Hw(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class fs extends Bt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=it(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new I,d=new fe,p=new I,g=new I,y=new I;let _=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:_=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-_,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:_=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-_,p.z=f*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let v=0;v<=t;v++){const S=i+v*c*r,M=Math.sin(S),E=Math.cos(S);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*M,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),d.x=v/t,d.y=w/(e.length-1),a.push(d.x,d.y);const m=l[3*w+0]*M,x=l[3*w+1],R=l[3*w+0]*E;u.push(m,x,R)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){const M=S+v*e.length,E=M,w=M+e.length,m=M+e.length+1,x=M+1;s.push(E,w,x),s.push(m,x,w)}this.setIndex(s),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.points,e.segments,e.phiStart,e.phiLength)}}class Mn extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,d=t/l,p=[],g=[],y=[],_=[];for(let f=0;f<c;f++){const v=f*d-o;for(let S=0;S<u;S++){const M=S*h-s;g.push(M,-v,0),y.push(0,0,1),_.push(S/a),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){const S=v+u*f,M=v+u*(f+1),E=v+1+u*(f+1),w=v+1+u*f;p.push(S,M,w),p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class am extends Bt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const d=(t-e)/r,p=new I,g=new fe;for(let y=0;y<=r;y++){for(let _=0;_<=i;_++){const f=s+_/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,c.push(g.x,g.y)}h+=d}for(let y=0;y<r;y++){const _=y*(i+1);for(let f=0;f<i;f++){const v=f+_,S=v,M=v+i+1,E=v+i+2,w=v+1;a.push(S,M,w),a.push(M,E,w)}}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new am(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class on extends Bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new I,d=new I,p=[],g=[],y=[],_=[];for(let f=0;f<=i;f++){const v=[],S=f/i,M=o+S*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E);let m=0;f===0&&o===0?m=.5/t:f===i&&l===Math.PI&&(m=-.5/t);for(let x=0;x<=t;x++){const R=x/t,A=r+R*s;h.x=-w*Math.cos(A),h.y=E,h.z=w*Math.sin(A),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),_.push(R+m,1-S),v.push(u++)}c.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){const S=c[f][v+1],M=c[f][v],E=c[f+1][v],w=c[f+1][v+1];(f!==0||o>0)&&p.push(S,M,w),(f!==i-1||l<Math.PI)&&p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class In extends Bt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],d=new I,p=new I,g=new I;for(let y=0;y<=i;y++){const _=o+y/i*a;for(let f=0;f<=r;f++){const v=f/r*s;p.x=(e+t*Math.cos(_))*Math.cos(v),p.y=(e+t*Math.cos(_))*Math.sin(v),p.z=t*Math.sin(_),u.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(p,d).normalize(),c.push(g.x,g.y,g.z),h.push(f/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let _=1;_<=r;_++){const f=(r+1)*y+_-1,v=(r+1)*(y-1)+_-1,S=(r+1)*(y-1)+_,M=(r+1)*y+_;l.push(f,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Io extends Bt{constructor(e=new ey(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,u=new fe;let c=new I;const h=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function y(){for(let S=0;S<t;S++)_(S);_(s===!1?t:0),v(),f()}function _(S){c=e.getPointAt(S/t,c);const M=o.normals[S],E=o.binormals[S];for(let w=0;w<=r;w++){const m=w/r*Math.PI*2,x=Math.sin(m),R=-Math.cos(m);l.x=R*M.x+x*E.x,l.y=R*M.y+x*E.y,l.z=R*M.z+x*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=t;S++)for(let M=1;M<=r;M++){const E=(r+1)*(S-1)+(M-1),w=(r+1)*S+(M-1),m=(r+1)*S+M,x=(r+1)*(S-1)+M;g.push(E,w,x),g.push(w,m,x)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=r;M++)u.x=S/t,u.y=M/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Io(new xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function No(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(pg(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(pg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Pn(n){const e={};for(let t=0;t<n.length;t++){const i=No(n[t]);for(const r in i)e[r]=i[r]}return e}function pg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const ul={clone:No,merge:Pn};var Vw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ww=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vw,this.fragmentShader=Ww,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=Gw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class oy extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class yt extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Do extends yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Xw extends $i{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mg extends $i{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Yw extends $i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qw extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $w extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gl extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ay extends gl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Yf=new pt,gg=new I,vg=new I;class lm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;gg.setFromMatrixPosition(e.matrixWorld),t.position.copy(gg),vg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Yf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===il||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const lu=new I,uu=new vr,ki=new I;class ly extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lu,uu,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lu,uu,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(lu,uu,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lu,uu,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new I,_g=new fe,xg=new fe;class Hn extends ly{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(yf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,_g,xg),t.subVectors(xg,_g)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Kw extends lm{constructor(){super(new Hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=vc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Zw extends gl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Kw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Jw extends lm{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}}class yg extends gl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Jw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class um extends ly{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qw extends lm{constructor(){super(new um(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kd extends gl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Qw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ys=-90,qs=1;class Bd extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Hn(Ys,qs,e,t);r.layers=this.layers,this.add(r);const s=new Hn(Ys,qs,e,t);s.layers=this.layers,this.add(s);const o=new Hn(Ys,qs,e,t);o.layers=this.layers,this.add(o);const a=new Hn(Ys,qs,e,t);a.layers=this.layers,this.add(a);const l=new Hn(Ys,qs,e,t);l.layers=this.layers,this.add(l);const u=new Hn(Ys,qs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class jw extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class eE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=tE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function tE(){this._document.hidden===!1&&this.reset()}function Sg(n,e,t,i){const r=nE(i);switch(t){case Cx:return n*e;case qp:return n*e/r.components*r.byteLength;case $p:return n*e/r.components*r.byteLength;case Es:return n*e*2/r.components*r.byteLength;case Kp:return n*e*2/r.components*r.byteLength;case Px:return n*e*3/r.components*r.byteLength;case Wi:return n*e*4/r.components*r.byteLength;case Zp:return n*e*4/r.components*r.byteLength;case Uu:case Fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ou:case zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case od:case ld:return Math.max(n,16)*Math.max(e,8)/4;case sd:case ad:return Math.max(n,8)*Math.max(e,8)/2;case ud:case cd:case hd:case dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fd:case fc:case pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _d:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Md:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Td:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ad:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cd:case Pd:case Ld:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Id:case Nd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hc:case Dd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nE(n){switch(n){case ti:case Tx:return{byteLength:1,components:1};case nl:case Ax:case Un:return{byteLength:2,components:1};case Xp:case Yp:return{byteLength:2,components:4};case qi:case Wp:case Ci:return{byteLength:4,components:1};case bx:case Rx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Op}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Op);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function iE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const y=h[p];n.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var rE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,oE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_E=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ME=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,EE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,TE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,AE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,RE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,CE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,IE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NE="gl_FragColor = linearToOutputTexel( gl_FragColor );",DE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,UE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,FE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,OE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,BE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,HE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,GE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,VE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,XE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$E=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,KE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ZE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,iT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,oT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,dT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_T=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ST=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,MT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ET=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,AT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,CT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,NT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,UT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,BT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,HT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,GT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,VT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,XT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,YT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$T=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ZT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,JT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,QT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,t2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,n2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,c2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,f2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,h2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,d2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,v2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,M2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,E2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,R2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,I2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,F2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:rE,alphahash_pars_fragment:sE,alphamap_fragment:oE,alphamap_pars_fragment:aE,alphatest_fragment:lE,alphatest_pars_fragment:uE,aomap_fragment:cE,aomap_pars_fragment:fE,batching_pars_vertex:hE,batching_vertex:dE,begin_vertex:pE,beginnormal_vertex:mE,bsdfs:gE,iridescence_fragment:vE,bumpmap_pars_fragment:_E,clipping_planes_fragment:xE,clipping_planes_pars_fragment:yE,clipping_planes_pars_vertex:SE,clipping_planes_vertex:ME,color_fragment:wE,color_pars_fragment:EE,color_pars_vertex:TE,color_vertex:AE,common:bE,defaultnormal_vertex:RE,displacementmap_pars_vertex:CE,displacementmap_vertex:PE,emissivemap_fragment:LE,emissivemap_pars_fragment:IE,colorspace_fragment:NE,colorspace_pars_fragment:DE,envmap_fragment:UE,envmap_common_pars_fragment:FE,envmap_pars_fragment:OE,envmap_pars_vertex:zE,envmap_physical_pars_fragment:KE,envmap_vertex:kE,fog_vertex:BE,fog_pars_vertex:HE,fog_fragment:GE,fog_pars_fragment:VE,gradientmap_pars_fragment:WE,lightmap_pars_fragment:XE,lights_lambert_fragment:YE,lights_lambert_pars_fragment:qE,lights_pars_begin:$E,lights_toon_fragment:ZE,lights_toon_pars_fragment:JE,lights_phong_fragment:QE,lights_phong_pars_fragment:jE,lights_physical_fragment:eT,lights_physical_pars_fragment:tT,lights_fragment_begin:nT,lights_fragment_maps:iT,lights_fragment_end:rT,lightprobes_pars_fragment:sT,logdepthbuf_fragment:oT,logdepthbuf_pars_fragment:aT,logdepthbuf_pars_vertex:lT,logdepthbuf_vertex:uT,map_fragment:cT,map_pars_fragment:fT,map_particle_fragment:hT,map_particle_pars_fragment:dT,metalnessmap_fragment:pT,metalnessmap_pars_fragment:mT,morphinstance_vertex:gT,morphcolor_vertex:vT,morphnormal_vertex:_T,morphtarget_pars_vertex:xT,morphtarget_vertex:yT,normal_fragment_begin:ST,normal_fragment_maps:MT,normal_pars_fragment:wT,normal_pars_vertex:ET,normal_vertex:TT,normalmap_pars_fragment:AT,clearcoat_normal_fragment_begin:bT,clearcoat_normal_fragment_maps:RT,clearcoat_pars_fragment:CT,iridescence_pars_fragment:PT,opaque_fragment:LT,packing:IT,premultiplied_alpha_fragment:NT,project_vertex:DT,dithering_fragment:UT,dithering_pars_fragment:FT,roughnessmap_fragment:OT,roughnessmap_pars_fragment:zT,shadowmap_pars_fragment:kT,shadowmap_pars_vertex:BT,shadowmap_vertex:HT,shadowmask_pars_fragment:GT,skinbase_vertex:VT,skinning_pars_vertex:WT,skinning_vertex:XT,skinnormal_vertex:YT,specularmap_fragment:qT,specularmap_pars_fragment:$T,tonemapping_fragment:KT,tonemapping_pars_fragment:ZT,transmission_fragment:JT,transmission_pars_fragment:QT,uv_pars_fragment:jT,uv_pars_vertex:e2,uv_vertex:t2,worldpos_vertex:n2,background_vert:i2,background_frag:r2,backgroundCube_vert:s2,backgroundCube_frag:o2,cube_vert:a2,cube_frag:l2,depth_vert:u2,depth_frag:c2,distance_vert:f2,distance_frag:h2,equirect_vert:d2,equirect_frag:p2,linedashed_vert:m2,linedashed_frag:g2,meshbasic_vert:v2,meshbasic_frag:_2,meshlambert_vert:x2,meshlambert_frag:y2,meshmatcap_vert:S2,meshmatcap_frag:M2,meshnormal_vert:w2,meshnormal_frag:E2,meshphong_vert:T2,meshphong_frag:A2,meshphysical_vert:b2,meshphysical_frag:R2,meshtoon_vert:C2,meshtoon_frag:P2,points_vert:L2,points_frag:I2,shadow_vert:N2,shadow_frag:D2,sprite_vert:U2,sprite_frag:F2},De={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Gi={basic:{uniforms:Pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Pn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Pn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Xe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Pn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Pn([De.points,De.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Pn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Pn([De.common,De.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Pn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Pn([De.sprite,De.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Pn([De.common,De.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Pn([De.lights,De.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Gi.physical={uniforms:Pn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const cu={r:0,b:0,g:0},O2=new pt,cy=new Qe;cy.set(-1,0,0,0,1,0,0,0,1);function z2(n,e,t,i,r,s){const o=new Xe(0);let a=r===!0?0:1,l,u,c=null,h=0,d=null;function p(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(v){let S=!1;const M=p(v);M===null?_(o,a):M&&M.isColor&&(_(M,1),S=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,S){const M=p(S);M&&M.isCubeTexture?(u===void 0&&(u=new rt(new qn(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:No(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(O2.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(cy),u.material.toneMapped=ct.getTransfer(M.colorSpace)!==vt,(c!==M||h!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,h=M.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new rt(new Mn(2,2),new Nn({name:"BackgroundMaterial",uniforms:No(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ct.getTransfer(M.colorSpace)!==vt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function _(v,S){v.getRGB(cu,sy(n)),t.buffers.color.setClear(cu.r,cu.g,cu.b,S,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,_(o,a)},render:g,addToRenderList:y,dispose:f}}function k2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(C,N,B,P,F){let V=!1;const D=h(C,P,B,N);s!==D&&(s=D,u(s.object)),V=p(C,P,B,F),V&&g(C,P,B,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(C,N,B,P),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function u(C){return n.bindVertexArray(C)}function c(C){return n.deleteVertexArray(C)}function h(C,N,B,P){const F=P.wireframe===!0;let V=i[N.id];V===void 0&&(V={},i[N.id]=V);const D=C.isInstancedMesh===!0?C.id:0;let W=V[D];W===void 0&&(W={},V[D]=W);let k=W[B.id];k===void 0&&(k={},W[B.id]=k);let X=k[F];return X===void 0&&(X=d(l()),k[F]=X),X}function d(C){const N=[],B=[],P=[];for(let F=0;F<t;F++)N[F]=0,B[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,N,B,P){const F=s.attributes,V=N.attributes;let D=0;const W=B.getAttributes();for(const k in W)if(W[k].location>=0){const q=F[k];let me=V[k];if(me===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(me=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(me=C.instanceColor)),q===void 0||q.attribute!==me||me&&q.data!==me.data)return!0;D++}return s.attributesNum!==D||s.index!==P}function g(C,N,B,P){const F={},V=N.attributes;let D=0;const W=B.getAttributes();for(const k in W)if(W[k].location>=0){let q=V[k];q===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));const me={};me.attribute=q,q&&q.data&&(me.data=q.data),F[k]=me,D++}s.attributes=F,s.attributesNum=D,s.index=P}function y(){const C=s.newAttributes;for(let N=0,B=C.length;N<B;N++)C[N]=0}function _(C){f(C,0)}function f(C,N){const B=s.newAttributes,P=s.enabledAttributes,F=s.attributeDivisors;B[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),F[C]!==N&&(n.vertexAttribDivisor(C,N),F[C]=N)}function v(){const C=s.newAttributes,N=s.enabledAttributes;for(let B=0,P=N.length;B<P;B++)N[B]!==C[B]&&(n.disableVertexAttribArray(B),N[B]=0)}function S(C,N,B,P,F,V,D){D===!0?n.vertexAttribIPointer(C,N,B,F,V):n.vertexAttribPointer(C,N,B,P,F,V)}function M(C,N,B,P){y();const F=P.attributes,V=B.getAttributes(),D=N.defaultAttributeValues;for(const W in V){const k=V[W];if(k.location>=0){let X=F[W];if(X===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){const q=X.normalized,me=X.itemSize,Ie=e.get(X);if(Ie===void 0)continue;const Q=Ie.buffer,de=Ie.type,ve=Ie.bytesPerElement,_e=de===n.INT||de===n.UNSIGNED_INT||X.gpuType===Wp;if(X.isInterleavedBufferAttribute){const xe=X.data,oe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Fe=X.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let le=0;le<k.locationSize;le++)f(k.location+le,xe.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let le=0;le<k.locationSize;le++)_(k.location+le);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let le=0;le<k.locationSize;le++)S(k.location+le,me/k.locationSize,de,q,oe*ve,(Fe+me/k.locationSize*le)*ve,_e)}else{if(X.isInstancedBufferAttribute){for(let xe=0;xe<k.locationSize;xe++)f(k.location+xe,X.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let xe=0;xe<k.locationSize;xe++)_(k.location+xe);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let xe=0;xe<k.locationSize;xe++)S(k.location+xe,me/k.locationSize,de,q,me*ve,me/k.locationSize*xe*ve,_e)}}else if(D!==void 0){const q=D[W];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(k.location,q);break;case 3:n.vertexAttrib3fv(k.location,q);break;case 4:n.vertexAttrib4fv(k.location,q);break;default:n.vertexAttrib1fv(k.location,q)}}}}v()}function E(){R();for(const C in i){const N=i[C];for(const B in N){const P=N[B];for(const F in P){const V=P[F];for(const D in V)c(V[D].object),delete V[D];delete P[F]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;const N=i[C.id];for(const B in N){const P=N[B];for(const F in P){const V=P[F];for(const D in V)c(V[D].object),delete V[D];delete P[F]}}delete i[C.id]}function m(C){for(const N in i){const B=i[N];for(const P in B){const F=B[P];if(F[C.id]===void 0)continue;const V=F[C.id];for(const D in V)c(V[D].object),delete V[D];delete F[C.id]}}}function x(C){for(const N in i){const B=i[N],P=C.isInstancedMesh===!0?C.id:0,F=B[P];if(F!==void 0){for(const V in F){const D=F[V];for(const W in D)c(D[W].object),delete D[W];delete F[V]}delete B[P],Object.keys(B).length===0&&delete i[N]}}}function R(){A(),o=!0,s!==r&&(s=r,u(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:_,disableUnusedAttributes:v}}function B2(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function H2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==Wi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){const x=m===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ti&&m!==Ci&&!x&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:E,samples:w}}function G2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Rr,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,y=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!_)s?c(null):u();else{const v=s?0:i,S=v*4;let M=f.clippingState||null;l.value=M,M=c(g,d,S,p);for(let E=0;E!==S;++E)M[E]=t[E];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,p,g){const y=h!==null?h.length:0;let _=null;if(y!==0){if(_=l.value,g!==!0||_===null){const f=p+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(_===null||_.length<f)&&(_=new Float32Array(f));for(let S=0,M=p;S!==y;++S,M+=4)o.copy(h[S]).applyMatrix4(v,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}class cm extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $x(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new qn(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:No(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:vs});s.uniforms.tEquirect.value=t;const o=new rt(r,s),a=t.minFilter;return t.minFilter===Dr&&(t.minFilter=Vn),new Bd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Mg=256,V2=3,W2=20,fy=256,hy=16,X2=3,Y2=new I,q2=new Xe;class cl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bd(1,10,null),this._boxMesh=new rt(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Y2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(q2));const _=new Bd(i,r,c);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mg,z1(e))}_fromTexture(e,t){e.mapping===bo||e.mapping===el?this._setSize(e.image.length===0?Mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=wg(e,!1,!1),i=Math.log2(e)-V2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bo||e.mapping===el?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$2(),this._integrationMaterial=K2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/hy);for(let o=0;o<=i;o++){const a=cl.lodToRoughness(o,i);if(o>i-X2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(fy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function wg(n,e,t){return new cm(n,{minFilter:Dr,generateMipmaps:e,type:Un,colorSpace:dc,depthBuffer:t})}function vl(n,e,t){return new Nn({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:wn,blending:vs,depthTest:!1,depthWrite:!1})}function $2(){return vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function K2(){return vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Z2(){return vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Eg(){return vl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Tg(){return vl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function J2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===gf||p===vf)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const y=new cm(g.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",u),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===gf||p===vf,y=p===bo||p===el;if(g||y){let _=t.get(d);const f=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new cl(n)),_=g?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{const v=d.image;return g&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new cl(n)),_=g?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",c),_.texture):null}}}return d}function a(d,p){return p===gf?d.mapping=bo:p===vf&&(d.mapping=el),d}function l(d){let p=0;const g=6;for(let y=0;y<g;y++)d[y]!==void 0&&p++;return p===g}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Q2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&vo("WebGLRenderer: "+i+" extension not supported."),r}}}function j2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const y=s.get(g);y&&(e.remove(y),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function c(g){const y=g.attributes;for(const _ in y)e.update(y[_],n.ARRAY_BUFFER)}function h(g){const y=g.index,_=g.attributes.position;let f=0;if(_===void 0)return;const v=y!==null?y.array.length:_.array.length/3-1,S=_.count>=65535?Gx:Hx,M=new S(Math.ceil(v/3)*6,1),E=M.array;if(y!==null){const m=y.array;f=y.version;for(let x=0,R=0;x<v;x+=3){const A=m[x+0],C=m[x+1],N=m[x+2];E[R++]=A,E[R++]=C,E[R++]=C,E[R++]=N,E[R++]=N,E[R++]=A}}else{f=_.version;for(let m=0,x=0;m<v;m+=3){const R=m+0,A=m+1,C=m+2;E[x++]=R,E[x++]=A,E[x++]=A,E[x++]=C,E[x++]=C,E[x++]=R}}M.version=f;const w=s.get(g);w&&e.remove(w),s.set(g,M)}function d(g){const y=s.get(g);if(y){const _=g.index;_!==null&&y.version<_.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const y=r[g].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function eA(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function u(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*o,p),t.update(d,i,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let y=0;for(let _=0;_<p;_++)y+=d[_];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function tA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function nA(n,e,t){const i=new WeakMap,r=new Dt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let A=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var p=A;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),y===!0&&(M=2),_===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const m=new Float32Array(E*w*4*h),x=new zx(m,E,w,h);x.type=Ci,x.needsUpdate=!0;const R=M*4;for(let C=0;C<h;C++){const N=f[C],B=v[C],P=S[C],F=E*w*4*C;for(let V=0;V<N.count;V++){const D=V*R;g===!0&&(r.fromBufferAttribute(N,V),m[F+D+0]=r.x,m[F+D+1]=r.y,m[F+D+2]=r.z,m[F+D+3]=0),y===!0&&(r.fromBufferAttribute(B,V),m[F+D+4]=r.x,m[F+D+5]=r.y,m[F+D+6]=r.z,m[F+D+7]=0),_===!0&&(r.fromBufferAttribute(P,V),m[F+D+8]=r.x,m[F+D+9]=r.y,m[F+D+10]=r.z,m[F+D+11]=P.itemSize===4?r.w:1)}}d={count:h,texture:x,size:new fe(E,w)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let _=0;_<u.length;_++)g+=u[_];const y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function iA(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const rA={[zp]:"LINEAR_TONE_MAPPING",[kp]:"REINHARD_TONE_MAPPING",[Bp]:"CINEON_TONE_MAPPING",[zc]:"ACES_FILMIC_TONE_MAPPING",[Gp]:"AGX_TONE_MAPPING",[Vp]:"NEUTRAL_TONE_MAPPING",[Hp]:"CUSTOM_TONE_MAPPING"};function sA(n,e,t,i,r,s){const o=new Fn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Bt;c.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new st([0,2,0,0,2,0],2));const h=new oy({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new rt(c,h),p=new um(-1,1,1,-1,0,1);let g=null,y=null,_=!1,f,v=null,S=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let m=0;m<S.length;m++){const x=S[m];x.setSize&&x.setSize(E,w)}},this.setEffects=function(E){S=E,M=S.length>0&&S[0].isRenderPass===!0;const w=o.width,m=o.height;S.length>0&&a===null&&(a=new Fn(w,m,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(w,m,{type:Un,depthBuffer:!1,stencilBuffer:!1}));const x=r===!0&&S.some(R=>R.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&u===null&&(u=new Po(w,m),s===!0&&(u.format=Ur,u.type=Ro)),o.dispose(),o.depthTexture=x?u:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let R=0;R<S.length;R++){const A=S[R];A.setSize&&A.setSize(w,m),x&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(E,w){if(_||E.toneMapping===fr&&S.length===0)return!1;if(v=w,w!==null){const m=w.width,x=w.height;(o.width!==m||o.height!==x)&&this.setSize(m,x)}return M===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=fr,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=f,_=!0;let m=o,x=a;for(let R=0;R<S.length;R++){const A=S[R];A.enabled!==!1&&(A.render(E,x,m,w),A.needsSwap!==!1&&(m=x,x=x===a?l:a))}if(g!==E.outputColorSpace||y!==E.toneMapping){g=E.outputColorSpace,y=E.toneMapping,h.defines={},ct.getTransfer(g)===vt&&(h.defines.SRGB_TRANSFER="");const R=rA[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=m.texture,E.setRenderTarget(v),E.render(d,p),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const dy=new En,py=new Po(1,1),my=new Kx(1),gy=new zx,vy=new W1,_y=new $x,Ag=[],bg=[],Rg=new Float32Array(16),Cg=new Float32Array(9),Pg=new Float32Array(4);function Ho(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ag[r];if(s===void 0&&(s=new Float32Array(r),Ag[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hc(n,e){let t=bg[e];t===void 0&&(t=new Int32Array(e),bg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function oA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function aA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function lA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function uA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function cA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Pg.set(i),n.uniformMatrix2fv(this.addr,!1,Pg),tn(t,i)}}function fA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Cg.set(i),n.uniformMatrix3fv(this.addr,!1,Cg),tn(t,i)}}function hA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Rg.set(i),n.uniformMatrix4fv(this.addr,!1,Rg),tn(t,i)}}function dA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function mA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function gA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function vA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function xA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function yA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Gc(n){return n.version===0&&(n.compareFunction=Nx,n.needsUpdate=!0),n}function SA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Gc(py):s=dy,t.setTexture2D(e||s,r)}function MA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vy,r)}function wA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Gc(my):s=_y,t.setTextureCube(e||s,r)}function EA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||gy,r)}function TA(n){switch(n){case 5126:return oA;case 35664:return aA;case 35665:return lA;case 35666:return uA;case 35674:return cA;case 35675:return fA;case 35676:return hA;case 5124:case 35670:return dA;case 35667:case 35671:return pA;case 35668:case 35672:return mA;case 35669:case 35673:return gA;case 5125:return vA;case 36294:return _A;case 36295:return xA;case 36296:return yA;case 35678:case 36198:case 36298:case 36306:case 35682:return SA;case 35679:case 36299:case 36307:return MA;case 35680:case 36300:case 36308:case 36293:return wA;case 36289:case 36303:case 36311:case 36292:return EA}}function AA(n,e){n.uniform1fv(this.addr,e)}function bA(n,e){const t=Ho(e,this.size,2);n.uniform2fv(this.addr,t)}function RA(n,e){const t=Ho(e,this.size,3);n.uniform3fv(this.addr,t)}function CA(n,e){const t=Ho(e,this.size,4);n.uniform4fv(this.addr,t)}function PA(n,e){const t=Ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function LA(n,e){const t=Ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function IA(n,e){const t=Ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function NA(n,e){n.uniform1iv(this.addr,e)}function DA(n,e){n.uniform2iv(this.addr,e)}function UA(n,e){n.uniform3iv(this.addr,e)}function FA(n,e){n.uniform4iv(this.addr,e)}function OA(n,e){n.uniform1uiv(this.addr,e)}function zA(n,e){n.uniform2uiv(this.addr,e)}function kA(n,e){n.uniform3uiv(this.addr,e)}function BA(n,e){n.uniform4uiv(this.addr,e)}function HA(n,e,t){const i=this.cache,r=e.length,s=Hc(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Gc(py):o=dy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function GA(n,e,t){const i=this.cache,r=e.length,s=Hc(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||vy,s[o])}function VA(n,e,t){const i=this.cache,r=e.length,s=Hc(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Gc(my):o=_y;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function WA(n,e,t){const i=this.cache,r=e.length,s=Hc(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||gy,s[o])}function XA(n){switch(n){case 5126:return AA;case 35664:return bA;case 35665:return RA;case 35666:return CA;case 35674:return PA;case 35675:return LA;case 35676:return IA;case 5124:case 35670:return NA;case 35667:case 35671:return DA;case 35668:case 35672:return UA;case 35669:case 35673:return FA;case 5125:return OA;case 36294:return zA;case 36295:return kA;case 36296:return BA;case 35678:case 36198:case 36298:case 36306:case 35682:return HA;case 35679:case 36299:case 36307:return GA;case 35680:case 36300:case 36308:case 36293:return VA;case 36289:case 36303:case 36311:case 36292:return WA}}class YA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=TA(t.type)}}class qA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=XA(t.type)}}class $A{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const qf=/(\w+)(\])?(\[|\.)?/g;function Lg(n,e){n.seq.push(e),n.map[e.id]=e}function KA(n,e,t){const i=n.name,r=i.length;for(qf.lastIndex=0;;){const s=qf.exec(i),o=qf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Lg(t,u===void 0?new YA(a,n,e):new qA(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new $A(a),Lg(t,h)),t=h}}}class ku{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);KA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Ig(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ZA=37297;let JA=0;function QA(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ng=new Qe;function jA(n){ct._getMatrix(Ng,ct.workingColorSpace,n);const e=`mat3( ${Ng.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case pc:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+QA(n.getShaderSource(e),a)}else return s}function eb(n,e){const t=jA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const tb={[zp]:"Linear",[kp]:"Reinhard",[Bp]:"Cineon",[zc]:"ACESFilmic",[Gp]:"AgX",[Vp]:"Neutral",[Hp]:"Custom"};function nb(n,e){const t=tb[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fu=new I;function ib(){ct.getLuminanceCoefficients(fu);const n=fu.x.toFixed(4),e=fu.y.toFixed(4),t=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function sb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ob(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xa(n){return n!==""}function Ug(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hd(n){return n.replace(ab,lb)}function lb(n,e){const t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hd(t)}const ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Og(n){return n.replace(ub,cb)}function cb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const fb={[Du]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function hb(n){return fb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const db={[el]:"ENVMAP_MODE_REFRACTION"};function pb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":db[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const mb={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[M1]:"ENVMAP_BLENDING_MIX",[w1]:"ENVMAP_BLENDING_ADD"};function gb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":mb[n.combine]||"ENVMAP_BLENDING_NONE"}function vb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=hb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=pb(t),h=gb(t),d=rb(t),p=sb(s),g=r.createProgram();let y,_,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),_.length>0&&(_+=`
`)):(y=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),_=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?nt.tonemapping_pars_fragment:"",t.toneMapping!==fr?nb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,eb("linearToOutputTexel",t.outputColorSpace),ib(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=Hd(o),o=Ug(o,t),o=Fg(o,t),a=Hd(a),a=Ug(a,t),a=Fg(a,t),o=Og(o),a=Og(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===F0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===F0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const v=f+y+o,S=f+_+a,M=Ig(r,r.VERTEX_SHADER,v),E=Ig(r,r.FRAGMENT_SHADER,S);r.attachShader(g,M),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(A){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",N=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(E)||"",P=C.trim(),F=N.trim(),V=B.trim();let D=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,E);else{const k=Dg(r,M,"vertex"),X=Dg(r,E,"fragment");ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+k+`
`+X)}else P!==""?Je("WebGLProgram: Program Info Log:",P):(F===""||V==="")&&(W=!1);W&&(A.diagnostics={runnable:D,programLog:P,vertexShader:{log:F,prefix:y},fragmentShader:{log:V,prefix:_}})}r.deleteShader(M),r.deleteShader(E),m=new ku(r,g),x=ob(r,g)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,ZA)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}let _b=0;class xb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new yb(e),t.set(e,i)),i}}class yb{constructor(e){this.id=_b++,this.code=e,this.usedTimes=0}}function Sb(n){return n===Es||n===fc||n===hc}function Mb(n,e,t,i,r,s){const o=new kx,a=new xb,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,x,R,A,C,N){const B=A.fog,P=C.geometry,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,D=e.get(m.envMap||F,V),W=d[m.type];let k=i.precision;m.precision!==null&&(k=i.getMaxPrecision(m.precision),k!==m.precision&&Je("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));const X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,q=X!==void 0?X.length:0;let me=0;P.morphAttributes.position!==void 0&&(me=1),P.morphAttributes.normal!==void 0&&(me=2),P.morphAttributes.color!==void 0&&(me=3);let Ie,Q,de,ve;if(W){const we=Gi[W];Ie=we.vertexShader,Q=we.fragmentShader}else{Ie=m.vertexShader,Q=m.fragmentShader;const we=a.getVertexShaderStage(m),tt=a.getFragmentShaderStage(m);a.update(m,we,tt),de=we.id,ve=tt.id}const _e=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),oe=C.isInstancedMesh===!0,Fe=C.isBatchedMesh===!0,le=!!m.map,Re=!!m.matcap,te=!!D,O=te&&D.isPMREMTexture===!0,ee=!!m.aoMap,ge=!!m.lightMap,ue=!!m.bumpMap&&m.wireframe===!1,pe=!!m.normalMap,qe=!!m.displacementMap,Oe=!!m.emissiveMap,Ye=!!m.metalnessMap,$e=!!m.roughnessMap,at=m.anisotropy>0,G=m.clearcoat>0,Ct=m.diffuseRoughness>0,Ze=m.dispersion>0,gt=m.retroreflectivity>0,Ce=m.iridescence>0,_t=m.sheen>0,ze=m.transmission>0,Ke=at&&!!m.anisotropyMap,L=G&&!!m.clearcoatMap,T=G&&!!m.clearcoatNormalMap,$=G&&!!m.clearcoatRoughnessMap,he=Ct&&!!m.diffuseRoughnessMap,ae=Ce&&!!m.iridescenceMap,Te=Ce&&!!m.iridescenceThicknessMap,Ae=_t&&!!m.sheenColorMap,ie=_t&&!!m.sheenRoughnessMap,se=!!m.specularMap,Me=!!m.specularColorMap,U=!!m.specularIntensityMap,re=ze&&!!m.transmissionMap,ne=ze&&!!m.thicknessMap,be=!!m.gradientMap,Ee=!!m.alphaMap,z=m.alphaTest>0,J=!!m.alphaHash,ce=!!m.extensions;let Y=fr;m.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Y=n.toneMapping);const ye=O?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Be={shaderID:W,shaderType:m.type,shaderName:m.name,vertexShader:Ie,fragmentShader:Q,defines:m.defines,customVertexShaderID:de,customFragmentShaderID:ve,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:Fe,batchingColor:Fe&&C._colorsTexture!==null,instancing:oe,instancingColor:oe&&C.instanceColor!==null,instancingMorph:oe&&C.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:le,matcap:Re,envMap:te,envMapMode:te&&D.mapping,envMapPMREM:O,envMapMaxLod:O?ye.length-1:null,envMapSize:O?ye[0].width:null,aoMap:ee,lightMap:ge,bumpMap:ue,normalMap:pe,displacementMap:qe,emissiveMap:Oe,normalMapObjectSpace:pe&&m.normalMapType===A1,normalMapTangentSpace:pe&&m.normalMapType===Co,packedNormalMap:pe&&m.normalMapType===Co&&Sb(m.normalMap.format),metalnessMap:Ye,roughnessMap:$e,anisotropy:at,anisotropyMap:Ke,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:Ct,diffuseRoughnessMap:he,dispersion:Ze,retroreflection:gt,iridescence:Ce,iridescenceMap:ae,iridescenceThicknessMap:Te,sheen:_t,sheenColorMap:Ae,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Me,specularIntensityMap:U,transmission:ze,transmissionMap:re,thicknessMap:ne,gradientMap:be,opaque:m.transparent===!1&&m.blending===Na&&m.alphaToCoverage===!1,alphaMap:Ee,alphaTest:z,alphaHash:J,combine:m.combine,mapUv:le&&p(m.map.channel),aoMapUv:ee&&p(m.aoMap.channel),lightMapUv:ge&&p(m.lightMap.channel),bumpMapUv:ue&&p(m.bumpMap.channel),normalMapUv:pe&&p(m.normalMap.channel),displacementMapUv:qe&&p(m.displacementMap.channel),emissiveMapUv:Oe&&p(m.emissiveMap.channel),metalnessMapUv:Ye&&p(m.metalnessMap.channel),roughnessMapUv:$e&&p(m.roughnessMap.channel),anisotropyMapUv:Ke&&p(m.anisotropyMap.channel),clearcoatMapUv:L&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(m.sheenRoughnessMap.channel),specularMapUv:se&&p(m.specularMap.channel),specularColorMapUv:Me&&p(m.specularColorMap.channel),specularIntensityMapUv:U&&p(m.specularIntensityMap.channel),transmissionMapUv:re&&p(m.transmissionMap.channel),thicknessMapUv:ne&&p(m.thicknessMap.channel),alphaMapUv:Ee&&p(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pe||at),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(le||Ee),fog:!!B,useFog:m.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&pe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:me,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:N.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:le&&m.map.isVideoTexture===!0&&ct.getTransfer(m.map.colorSpace)===vt,decodeVideoTextureEmissive:Oe&&m.emissiveMap.isVideoTexture===!0&&ct.getTransfer(m.emissiveMap.colorSpace)===vt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Sn,flipSided:m.side===wn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ce&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&m.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function y(m){const x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(const R in m.defines)x.push(R),x.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(_(x,m),f(x,m),x.push(n.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()}function _(m,x){m.push(x.precision),m.push(x.outputColorSpace),m.push(x.envMapMode),m.push(x.envMapPMREM),m.push(x.envMapMaxLod),m.push(x.envMapSize),m.push(x.mapUv),m.push(x.alphaMapUv),m.push(x.lightMapUv),m.push(x.aoMapUv),m.push(x.bumpMapUv),m.push(x.normalMapUv),m.push(x.displacementMapUv),m.push(x.emissiveMapUv),m.push(x.metalnessMapUv),m.push(x.roughnessMapUv),m.push(x.anisotropyMapUv),m.push(x.clearcoatMapUv),m.push(x.clearcoatNormalMapUv),m.push(x.clearcoatRoughnessMapUv),m.push(x.diffuseRoughnessMapUv),m.push(x.iridescenceMapUv),m.push(x.iridescenceThicknessMapUv),m.push(x.sheenColorMapUv),m.push(x.sheenRoughnessMapUv),m.push(x.specularMapUv),m.push(x.specularColorMapUv),m.push(x.specularIntensityMapUv),m.push(x.transmissionMapUv),m.push(x.thicknessMapUv),m.push(x.combine),m.push(x.fogExp2),m.push(x.sizeAttenuation),m.push(x.morphTargetsCount),m.push(x.numSunLights),m.push(x.numDirLights),m.push(x.numPointLights),m.push(x.numSpotLights),m.push(x.numSpotLightMaps),m.push(x.numHemiLights),m.push(x.numRectAreaLights),m.push(x.numSunLightShadows),m.push(x.numDirLightShadows),m.push(x.numPointLightShadows),m.push(x.numSpotLightShadows),m.push(x.numSpotLightShadowsWithMaps),m.push(x.numLightProbes),m.push(x.numLightProbeGrids),m.push(x.shadowMapType),m.push(x.toneMapping),m.push(x.numClippingPlanes),m.push(x.numClipIntersection),m.push(x.depthPacking)}function f(m,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){const x=d[m.type];let R;if(x){const A=Gi[x];R=ul.clone(A.uniforms)}else R=m.uniforms;return R}function S(m,x){let R=c.get(x);return R!==void 0?++R.usedTimes:(R=new vb(n,x,m,r),u.push(R),c.set(x,R)),R}function M(m){if(--m.usedTimes===0){const x=u.indexOf(m);u[x]=u[u.length-1],u.pop(),c.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:w}}function wb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Eb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function kg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,y,_,f){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:_,group:f},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=_,v.group=f),e++,v}function l(d,p,g,y,_,f,v){v.reversedDepth===!0&&(_=-_);const S=a(d,p,g,y,_,f);g.transmission>0?i.push(S):g.transparent===!0?r.push(S):t.push(S)}function u(d,p,g,y,_,f){const v=a(d,p,g,y,_,f);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function c(d,p){t.length>1&&t.sort(d||Eb),i.length>1&&i.sort(p||kg),r.length>1&&r.sort(p||kg)}function h(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function Tb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Bg,n.set(i,[o])):r>=s.length?(o=new Bg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ab(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Xe};break;case"SpotLight":t={position:new I,direction:new I,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function bb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Rb=0;function Cb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Pb(n){const e=new Ab,t=bb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new I);const r=new I,s=new pt,o=new pt;function a(u){let c=0,h=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,g=0,y=0,_=0,f=0,v=0,S=0,M=0,E=0,w=0,m=0,x=0,R=0,A=0;u.sort(Cb);for(let N=0,B=u.length;N<B;N++){const P=u[N],F=P.color,V=P.intensity,D=P.distance;let W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Es?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=F.r*V,h+=F.g*V,d+=F.b*V;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],V);A++}else if(P.isSunLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,q=t.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=W;const me=X.getViewportCount();for(let Ie=0;Ie<me;Ie++)i.sunShadowMatrix[y+Ie]=X.getMatrix(Ie),i.sunShadowCascade[y+Ie]=X._cascadeData[Ie];y+=me,g++}i.sun[p]=k,p++}else if(P.isDirectionalLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,q=t.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.directionalShadow[_]=q,i.directionalShadowMap[_]=W,i.directionalShadowMatrix[_]=P.shadow.matrix,E++}i.directional[_]=k,_++}else if(P.isSpotLight){const k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(F).multiplyScalar(V),k.distance=D,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[v]=k;const X=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,X.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[v]=X.matrix,P.castShadow){const q=t.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=W,m++}v++}else if(P.isRectAreaLight){const k=e.get(P);k.color.copy(F).multiplyScalar(V),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=k,S++}else if(P.isPointLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const X=P.shadow,q=t.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,i.pointShadow[f]=q,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=P.shadow.matrix,w++}i.point[f]=k,f++}else if(P.isHemisphereLight){const k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(V),k.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[M]=k,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.sunLength!==p||C.directionalLength!==_||C.pointLength!==f||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==m||C.numSpotMaps!==x||C.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=_,i.spot.length=v,i.rectArea.length=S,i.point.length=f,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+x-R,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,C.sunLength=p,C.directionalLength=_,C.pointLength=f,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=m,C.numSpotMaps=x,C.numLightProbes=A,i.version=Rb++)}function l(u,c){let h=0,d=0,p=0,g=0,y=0,_=0;const f=c.matrixWorldInverse;for(let v=0,S=u.length;v<S;v++){const M=u[v];if(M.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),d++}else if(M.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),g++}else if(M.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),_++}}}return{setup:a,setupView:l,state:i}}function Hg(n){const e=new Pb(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Lb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Hg(n),e.set(r,[a])):s>=o.length?(a=new Hg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Db=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Ub=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Gg=new pt,ua=new I,$f=new I;function Fb(n,e,t){let i=new rl;const r=new fe,s=new fe,o=new Dt,a=new qw,l=new $w,u={},c=t.maxTextureSize,h={[qr]:wn,[wn]:qr,[Sn]:Sn},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Ib,fragmentShader:Nb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new rt(g,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let f=this.type;this.render=function(w,m,x){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===Sx&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Du);const R=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(vs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=f!==this.type;B&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=w.length;P<F;P++){const V=w[P],D=V.shadow;if(D===void 0){Je("WebGLShadowMap:",V,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const W=D.getFrameExtents();r.multiply(W),s.copy(D.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/W.x),r.x=s.x*W.x,D.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/W.y),r.y=s.y*W.y,D.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=k,D.map===null||B===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===va){if(V.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Fn(r.x,r.y,{format:Es,type:Un,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),D.map.texture.name=V.name+".shadowMap",D.map.depthTexture=new Po(r.x,r.y,Ci),D.map.depthTexture.name=V.name+".shadowMapDepth",D.map.depthTexture.format=Kr,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=cn,D.map.depthTexture.magFilter=cn}else V.isPointLight?(D.map=new cm(r.x),D.map.depthTexture=new Kx(r.x,qi)):(D.map=new Fn(r.x,r.y),D.map.depthTexture=new Po(r.x,r.y,qi)),D.map.depthTexture.name=V.name+".shadowMap",D.map.depthTexture.format=Kr,this.type===Du?(D.map.depthTexture.compareFunction=k?Ix:Lx,D.map.depthTexture.minFilter=Vn,D.map.depthTexture.magFilter=Vn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=cn,D.map.depthTexture.magFilter=cn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==r.x||D.map.height!==r.y)&&D.map.setSize(r.x,r.y);const X=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();V.isPointLight!==!0&&D.updateMatrices(V,x);const q=D.camera.layers.mask&4294967294?D.camera.layers:x.layers;for(let me=0;me<X;me++){const Ie=D.getCamera(me);if(V.isPointLight){const Q=D.camera,de=D.matrix,ve=V.distance||Q.far;ve!==Q.far&&(Q.far=ve,Q.updateProjectionMatrix()),ua.setFromMatrixPosition(V.matrixWorld),Q.position.copy(ua),$f.copy(Q.position),$f.add(Db[me]),Q.up.copy(Ub[me]),Q.lookAt($f),Q.updateMatrixWorld(),de.makeTranslation(-ua.x,-ua.y,-ua.z),Gg.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Gg,Q.coordinateSystem,Q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,me),n.clear();else{me===0&&(n.setRenderTarget(D.map),n.clear());const Q=D.getViewport(me);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),N.viewport(o)}i=D.getFrustum(me),M(m,x,Ie,V,q,this.type)}D.isPointLightShadow!==!0&&this.type===va&&v(D,x),D.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(R,A,C)};function v(w,m){const x=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Fn(r.x,r.y,{format:Es,type:Un}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(m,null,x,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(m,null,x,p,y,null)}function S(w,m,x,R){let A=null;const C=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=x.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const N=A.uuid,B=m.uuid;let P=u[N];P===void 0&&(P={},u[N]=P);let F=P[B];F===void 0&&(F=A.clone(),P[B]=F,m.addEventListener("dispose",E)),A=F}if(A.visible=m.visible,A.wireframe=m.wireframe,R===va?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:h[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=n.properties.get(A);N.light=x}return A}function M(w,m,x,R,A,C){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===va)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);const P=e.update(w),F=w.material;if(Array.isArray(F)){const V=P.groups;for(let D=0,W=V.length;D<W;D++){const k=V[D],X=F[k.materialIndex];if(X&&X.visible){const q=S(w,X,R,C);w.onBeforeShadow(n,w,m,x,P,q,k),n.renderBufferDirect(x,null,P,q,w,k),w.onAfterShadow(n,w,m,x,P,q,k)}}}else if(F.visible){const V=S(w,F,R,C);w.onBeforeShadow(n,w,m,x,P,V,null),n.renderBufferDirect(x,null,P,V,w,null),w.onAfterShadow(n,w,m,x,P,V,null)}}const B=w.children;for(let P=0,F=B.length;P<F;P++)M(B[P],m,x,R,A,C)}function E(w){w.target.removeEventListener("dispose",E);for(const x in u){const R=u[x],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Ob(n,e){function t(){let U=!1;const re=new Dt;let ne=null;const be=new Dt(0,0,0,0);return{setMask:function(Ee){ne!==Ee&&!U&&(n.colorMask(Ee,Ee,Ee,Ee),ne=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,z,J,ce,Y){Y===!0&&(Ee*=ce,z*=ce,J*=ce),re.set(Ee,z,J,ce),be.equals(re)===!1&&(n.clearColor(Ee,z,J,ce),be.copy(re))},reset:function(){U=!1,ne=null,be.set(-1,0,0,0)}}}function i(){let U=!1,re=!1,ne=null,be=null,Ee=null;return{setReversed:function(z){if(re!==z){const J=e.get("EXT_clip_control");z?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),re=z;const ce=Ee;Ee=null,this.setClear(ce)}},getReversed:function(){return re},setTest:function(z){z?xe(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(z){ne!==z&&!U&&(n.depthMask(z),ne=z)},setFunc:function(z){if(re&&(z=F1[z]),be!==z){switch(z){case Jh:n.depthFunc(n.NEVER);break;case Qh:n.depthFunc(n.ALWAYS);break;case jh:n.depthFunc(n.LESS);break;case ja:n.depthFunc(n.LEQUAL);break;case ed:n.depthFunc(n.EQUAL);break;case td:n.depthFunc(n.GEQUAL);break;case nd:n.depthFunc(n.GREATER);break;case id:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=z}},setLocked:function(z){U=z},setClear:function(z){Ee!==z&&(Ee=z,re&&(z=1-z),n.clearDepth(z))},reset:function(){U=!1,ne=null,be=null,Ee=null,re=!1}}}function r(){let U=!1,re=null,ne=null,be=null,Ee=null,z=null,J=null,ce=null,Y=null;return{setTest:function(ye){U||(ye?xe(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(ye){re!==ye&&!U&&(n.stencilMask(ye),re=ye)},setFunc:function(ye,Be,we){(ne!==ye||be!==Be||Ee!==we)&&(n.stencilFunc(ye,Be,we),ne=ye,be=Be,Ee=we)},setOp:function(ye,Be,we){(z!==ye||J!==Be||ce!==we)&&(n.stencilOp(ye,Be,we),z=ye,J=Be,ce=we)},setLocked:function(ye){U=ye},setClear:function(ye){Y!==ye&&(n.clearStencil(ye),Y=ye)},reset:function(){U=!1,re=null,ne=null,be=null,Ee=null,z=null,J=null,ce=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},d={},p=new WeakMap,g=[],y=null,_=!1,f=null,v=null,S=null,M=null,E=null,w=null,m=null,x=new Xe(0,0,0),R=0,A=!1,C=null,N=null,B=null,P=null,F=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,W=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=W>=2);let X=null,q={};const me=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Q=new Dt().fromArray(me),de=new Dt().fromArray(Ie);function ve(U,re,ne,be){const Ee=new Uint8Array(4),z=n.createTexture();n.bindTexture(U,z),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ne;J++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(re+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return z}const _e={};_e[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(n.DEPTH_TEST),o.setFunc(ja),ue(!1),pe(N0),xe(n.CULL_FACE),ee(vs);function xe(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function oe(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function Fe(U,re){return d[U]!==re?(n.bindFramebuffer(U,re),d[U]=re,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=re),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=re),!0):!1}function le(U,re){let ne=g,be=!1;if(U){ne=p.get(re),ne===void 0&&(ne=[],p.set(re,ne));const Ee=U.textures;if(ne.length!==Ee.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let z=0,J=Ee.length;z<J;z++)ne[z]=n.COLOR_ATTACHMENT0+z;ne.length=Ee.length,be=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,be=!0);be&&n.drawBuffers(ne)}function Re(U){return y!==U?(n.useProgram(U),y=U,!0):!1}const te={[Ks]:n.FUNC_ADD,[s1]:n.FUNC_SUBTRACT,[o1]:n.FUNC_REVERSE_SUBTRACT};te[a1]=n.MIN,te[l1]=n.MAX;const O={[u1]:n.ZERO,[c1]:n.ONE,[f1]:n.SRC_COLOR,[Mx]:n.SRC_ALPHA,[v1]:n.SRC_ALPHA_SATURATE,[m1]:n.DST_COLOR,[d1]:n.DST_ALPHA,[h1]:n.ONE_MINUS_SRC_COLOR,[wx]:n.ONE_MINUS_SRC_ALPHA,[g1]:n.ONE_MINUS_DST_COLOR,[p1]:n.ONE_MINUS_DST_ALPHA,[_1]:n.CONSTANT_COLOR,[x1]:n.ONE_MINUS_CONSTANT_COLOR,[y1]:n.CONSTANT_ALPHA,[S1]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(U,re,ne,be,Ee,z,J,ce,Y,ye){if(U===vs){_===!0&&(oe(n.BLEND),_=!1);return}if(_===!1&&(xe(n.BLEND),_=!0),U!==r1){if(U!==f||ye!==A){if((v!==Ks||E!==Ks)&&(n.blendEquation(n.FUNC_ADD),v=Ks,E=Ks),ye)switch(U){case Na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $r:n.blendFunc(n.ONE,n.ONE);break;case D0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case U0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ht("WebGLState: Invalid blending: ",U);break}else switch(U){case Na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case D0:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case U0:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",U);break}S=null,M=null,w=null,m=null,x.set(0,0,0),R=0,f=U,A=ye}return}Ee=Ee||re,z=z||ne,J=J||be,(re!==v||Ee!==E)&&(n.blendEquationSeparate(te[re],te[Ee]),v=re,E=Ee),(ne!==S||be!==M||z!==w||J!==m)&&(n.blendFuncSeparate(O[ne],O[be],O[z],O[J]),S=ne,M=be,w=z,m=J),(ce.equals(x)===!1||Y!==R)&&(n.blendColor(ce.r,ce.g,ce.b,Y),x.copy(ce),R=Y),f=U,A=!1}function ge(U,re){U.side===Sn?oe(n.CULL_FACE):xe(n.CULL_FACE);let ne=U.side===wn;re&&(ne=!ne),ue(ne),U.blending===Na&&U.transparent===!1?ee(vs):ee(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const be=U.stencilWrite;a.setTest(be),be&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(U){C!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),C=U)}function pe(U){U!==n1?(xe(n.CULL_FACE),U!==N&&(U===N0?n.cullFace(n.BACK):U===i1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),N=U}function qe(U){U!==B&&(D&&n.lineWidth(U),B=U)}function Oe(U,re,ne){U?(xe(n.POLYGON_OFFSET_FILL),(P!==re||F!==ne)&&(P=re,F=ne,o.getReversed()&&(re=-re,ne=-ne),n.polygonOffset(re,ne))):oe(n.POLYGON_OFFSET_FILL)}function Ye(U){U?xe(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function $e(U){U===void 0&&(U=n.TEXTURE0+V-1),X!==U&&(n.activeTexture(U),X=U)}function at(U,re,ne){ne===void 0&&(X===null?ne=n.TEXTURE0+V-1:ne=X);let be=q[ne];be===void 0&&(be={type:void 0,texture:void 0},q[ne]=be),(be.type!==U||be.texture!==re)&&(X!==ne&&(n.activeTexture(ne),X=ne),n.bindTexture(U,re||_e[U]),be.type=U,be.texture=re)}function G(){const U=q[X];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Ze(){try{n.compressedTexImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function gt(){try{n.texSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Ce(){try{n.texSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function Ke(){try{n.texStorage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function L(){try{n.texStorage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function T(){try{n.texImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function $(){try{n.texImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function he(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function ae(U,re){h[U]!==re&&(n.pixelStorei(U,re),h[U]=re)}function Te(U){Q.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function Ae(U){de.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),de.copy(U))}function ie(U,re){let ne=u.get(re);ne===void 0&&(ne=new WeakMap,u.set(re,ne));let be=ne.get(U);be===void 0&&(be=n.getUniformBlockIndex(re,U.name),n.uniformBlockBinding(re,be,be),ne.set(U,be))}function se(U,re,ne){const Ee=u.get(re).get(U);l[Ee]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,ne),l[Ee]=ne)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},X=null,q={},d={},l={},p=new WeakMap,g=[],y=null,_=!1,f=null,v=null,S=null,M=null,E=null,w=null,m=null,x=new Xe(0,0,0),R=0,A=!1,C=null,N=null,B=null,P=null,F=null,Q.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:xe,disable:oe,bindFramebuffer:Fe,drawBuffers:le,useProgram:Re,setBlending:ee,setMaterial:ge,setFlipSided:ue,setCullFace:pe,setLineWidth:qe,setPolygonOffset:Oe,setScissorTest:Ye,activeTexture:$e,bindTexture:at,unbindTexture:G,compressedTexImage2D:Ct,compressedTexImage3D:Ze,texImage2D:T,texImage3D:$,pixelStorei:ae,getParameter:he,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Ke,texStorage3D:L,texSubImage2D:gt,texSubImage3D:Ce,compressedTexSubImage2D:_t,compressedTexSubImage3D:ze,scissor:Te,viewport:Ae,reset:Me}}function zb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,c=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,y=new FinalizationRegistry(L=>g.delete(L));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,T){return _?new OffscreenCanvas(L,T):mc("canvas")}function v(L,T,$){let he=1;const ae=Ke(L);if((ae.width>$||ae.height>$)&&(he=$/Math.max(ae.width,ae.height)),he<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Te=Math.floor(he*ae.width),Ae=Math.floor(he*ae.height);d===void 0&&(d=f(Te,Ae));const ie=T?f(Te,Ae):d;return ie.width=Te,ie.height=Ae,ie.getContext("2d").drawImage(L,0,0,Te,Ae),Je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Te+"x"+Ae+")."),ie}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function S(L){return L.generateMipmaps}function M(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(L,T,$,he,ae,Te=!1){if(L!==null){if(n[L]!==void 0)return n[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ae;he&&(Ae=e.get("EXT_texture_norm16"),Ae||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&($===n.FLOAT&&(ie=n.R32F),$===n.HALF_FLOAT&&(ie=n.R16F),$===n.UNSIGNED_BYTE&&(ie=n.R8),$===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.R16_EXT),$===n.SHORT&&Ae&&(ie=Ae.R16_SNORM_EXT)),T===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.R8UI),$===n.UNSIGNED_SHORT&&(ie=n.R16UI),$===n.UNSIGNED_INT&&(ie=n.R32UI),$===n.BYTE&&(ie=n.R8I),$===n.SHORT&&(ie=n.R16I),$===n.INT&&(ie=n.R32I)),T===n.RG&&($===n.FLOAT&&(ie=n.RG32F),$===n.HALF_FLOAT&&(ie=n.RG16F),$===n.UNSIGNED_BYTE&&(ie=n.RG8),$===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.RG16_EXT),$===n.SHORT&&Ae&&(ie=Ae.RG16_SNORM_EXT)),T===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.RG8UI),$===n.UNSIGNED_SHORT&&(ie=n.RG16UI),$===n.UNSIGNED_INT&&(ie=n.RG32UI),$===n.BYTE&&(ie=n.RG8I),$===n.SHORT&&(ie=n.RG16I),$===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),$===n.UNSIGNED_INT&&(ie=n.RGB32UI),$===n.BYTE&&(ie=n.RGB8I),$===n.SHORT&&(ie=n.RGB16I),$===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),$===n.UNSIGNED_INT&&(ie=n.RGBA32UI),$===n.BYTE&&(ie=n.RGBA8I),$===n.SHORT&&(ie=n.RGBA16I),$===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&($===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGB16_EXT),$===n.SHORT&&Ae&&(ie=Ae.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){const se=Te?pc:ct.getTransfer(ae);$===n.FLOAT&&(ie=n.RGBA32F),$===n.HALF_FLOAT&&(ie=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ie=se===vt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGBA16_EXT),$===n.SHORT&&Ae&&(ie=Ae.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function m(L,T){let $;return L?T===null||T===qi||T===Ro?$=n.DEPTH24_STENCIL8:T===Ci?$=n.DEPTH32F_STENCIL8:T===nl&&($=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===Ro?$=n.DEPTH_COMPONENT24:T===Ci?$=n.DEPTH_COMPONENT32F:T===nl&&($=n.DEPTH_COMPONENT16),$}function x(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==cn&&L.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){const T=new WeakRef(L);i.get(L).__ref=T,g.add(T),y.register(L,T,T)}function A(L){const T=i.get(L).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function C(L){B(L.target)}function N(L){P(L.target)}function B(L){L.removeEventListener("dispose",C),A(L),V(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&h.delete(L)}function P(L){L.removeEventListener("dispose",N),A(L),W(L)}function F(){for(const L of g){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):B(T))}g.clear(),h.clear()}function V(L){const T=i.get(L);if(T.__webglInit===void 0)return;const $=L.source,he=p.get($);if(he){const ae=he[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&D(L),Object.keys(he).length===0&&p.delete($)}i.remove(L)}function D(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const $=L.source,he=p.get($);delete he[T.__cacheKey],o.memory.textures--}function W(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const $=L.depthTexture;if($&&$.renderTarget===L&&B($),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let Te=0;Te<T.__webglFramebuffer[ae].length;Te++)n.deleteFramebuffer(T.__webglFramebuffer[ae][Te]);else n.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)n.deleteFramebuffer(T.__webglFramebuffer[ae]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const he=L.textures;for(let ae=0,Te=he.length;ae<Te;ae++){const Ae=i.get(he[ae]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),o.memory.textures--),i.remove(he[ae])}i.remove(L)}let k=0;function X(){k=0}function q(){return k}function me(L){k=L}function Ie(){const L=k;return L>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,L}function Q(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function de(L,T){const $=i.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const he=L.image;if(he===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ge($,L,T);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+T)}function ve(L,T){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){ge($,L,T);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+T)}function _e(L,T){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){ge($,L,T);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+T)}function xe(L,T){const $=i.get(L);if(L.version>0&&$.__version!==L.version){ue($,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+T)}const oe={[tl]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[rd]:n.MIRRORED_REPEAT},Fe={[cn]:n.NEAREST,[E1]:n.NEAREST_MIPMAP_NEAREST,[Fl]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[_f]:n.LINEAR_MIPMAP_NEAREST,[Dr]:n.LINEAR_MIPMAP_LINEAR},le={[R1]:n.NEVER,[Nx]:n.ALWAYS,[C1]:n.LESS,[Lx]:n.LEQUAL,[P1]:n.EQUAL,[Ix]:n.GEQUAL,[L1]:n.GREATER,[I1]:n.NOTEQUAL};function Re(L,T){if(T.type===Ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===_f||T.magFilter===Fl||T.magFilter===Dr||T.minFilter===Vn||T.minFilter===_f||T.minFilter===Fl||T.minFilter===Dr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,oe[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,oe[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,oe[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Fe[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Fe[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==Fl&&T.minFilter!==Dr||T.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function te(L,T){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",C),R(T));const he=T.source;let ae=p.get(he);ae===void 0&&(ae={},p.set(he,ae));const Te=Q(T);if(Te!==L.__cacheKey){ae[Te]===void 0&&(ae[Te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ae[Te].usedTimes++;const Ae=ae[L.__cacheKey];Ae!==void 0&&(ae[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&D(T)),L.__cacheKey=Te,L.__webglTexture=ae[Te].texture}return $}function O(L,T,$){return Math.floor(Math.floor(L/$)/T)}function ee(L,T,$,he){const Te=L.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,$,he,T.data);else{Te.sort((U,re)=>U.start-re.start);let Ae=0;for(let U=1;U<Te.length;U++){const re=Te[Ae],ne=Te[U],be=re.start+re.count,Ee=O(ne.start,T.width,4),z=O(re.start,T.width,4);ne.start<=be+1&&Ee===z&&O(ne.start+ne.count-1,T.width,4)===Ee?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++Ae,Te[Ae]=ne)}Te.length=Ae+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let U=0,re=Te.length;U<re;U++){const ne=Te[U],be=Math.floor(ne.start/4),Ee=Math.ceil(ne.count/4),z=be%T.width,J=Math.floor(be/T.width),ce=Ee,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,z,J,ce,Y,$,he,T.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function ge(L,T,$){let he=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=n.TEXTURE_3D);const ae=te(L,T),Te=T.source;t.bindTexture(he,L.__webglTexture,n.TEXTURE0+$);const Ae=i.get(Te);if(Te.version!==Ae.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Y=ct.getPrimaries(ct.workingColorSpace),ye=T.colorSpace===Lr?null:ct.getPrimaries(T.colorSpace),Be=T.colorSpace===Lr||Y===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let se=v(T.image,!1,r.maxTextureSize);se=ze(T,se);const Me=s.convert(T.format,T.colorSpace),U=s.convert(T.type);let re=w(T.internalFormat,Me,U,T.normalized,T.colorSpace,T.isVideoTexture);Re(he,T);let ne;const be=T.mipmaps,Ee=T.isVideoTexture!==!0,z=Ae.__version===void 0||ae===!0,J=Te.dataReady,ce=x(T,se);if(T.isDepthTexture)re=m(T.format===Ur,T.type),z&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,Me,U,null));else if(T.isDataTexture)if(be.length>0){Ee&&z&&t.texStorage2D(n.TEXTURE_2D,ce,re,be[0].width,be[0].height);for(let Y=0,ye=be.length;Y<ye;Y++)ne=be[Y],Ee?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ne.width,ne.height,Me,U,ne.data):t.texImage2D(n.TEXTURE_2D,Y,re,ne.width,ne.height,0,Me,U,ne.data);T.generateMipmaps=!1}else Ee?(z&&t.texStorage2D(n.TEXTURE_2D,ce,re,se.width,se.height),J&&ee(T,se,Me,U)):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,Me,U,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ee&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,re,be[0].width,be[0].height,se.depth);for(let Y=0,ye=be.length;Y<ye;Y++)if(ne=be[Y],T.format!==Wi)if(Me!==null)if(Ee){if(J)if(T.layerUpdates.size>0){const Be=Sg(ne.width,ne.height,T.format,T.type);for(const we of T.layerUpdates){const tt=ne.data.subarray(we*Be/ne.data.BYTES_PER_ELEMENT,(we+1)*Be/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,we,ne.width,ne.height,1,Me,tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,se.depth,Me,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,re,ne.width,ne.height,se.depth,0,ne.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,se.depth,Me,U,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,re,ne.width,ne.height,se.depth,0,Me,U,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ee&&z&&t.texStorage2D(n.TEXTURE_2D,ce,re,be[0].width,be[0].height);for(let Y=0,ye=be.length;Y<ye;Y++)ne=be[Y],T.format!==Wi?Me!==null?Ee?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ne.width,ne.height,Me,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,re,ne.width,ne.height,0,ne.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ne.width,ne.height,Me,U,ne.data):t.texImage2D(n.TEXTURE_2D,Y,re,ne.width,ne.height,0,Me,U,ne.data)}else if(T.isDataArrayTexture)if(Ee){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,re,se.width,se.height,se.depth),J)if(T.layerUpdates.size>0){const Y=Sg(se.width,se.height,T.format,T.type);for(const ye of T.layerUpdates){const Be=se.data.subarray(ye*Y/se.data.BYTES_PER_ELEMENT,(ye+1)*Y/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,se.width,se.height,1,Me,U,Be)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,U,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,Me,U,se.data);else if(T.isData3DTexture)Ee?(z&&t.texStorage3D(n.TEXTURE_3D,ce,re,se.width,se.height,se.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,U,se.data)):t.texImage3D(n.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,Me,U,se.data);else if(T.isFramebufferTexture){if(z)if(Ee)t.texStorage2D(n.TEXTURE_2D,ce,re,se.width,se.height);else{let Y=se.width,ye=se.height;for(let Be=0;Be<ce;Be++)t.texImage2D(n.TEXTURE_2D,Be,re,Y,ye,0,Me,U,null),Y>>=1,ye>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),se.parentNode!==Y){Y.appendChild(se),h.add(T),Y.onpaint=ye=>{const Be=ye.changedElements;for(const we of h)Be.includes(we.image)&&(we.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{const Be=n.RGBA,we=n.RGBA,tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Be,we,tt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Ee&&z){const Y=Ke(be[0]);t.texStorage2D(n.TEXTURE_2D,ce,re,Y.width,Y.height)}for(let Y=0,ye=be.length;Y<ye;Y++)ne=be[Y],Ee?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Me,U,ne):t.texImage2D(n.TEXTURE_2D,Y,re,Me,U,ne);T.generateMipmaps=!1}else if(Ee){if(z){const Y=Ke(se);t.texStorage2D(n.TEXTURE_2D,ce,re,Y.width,Y.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,U,se)}else t.texImage2D(n.TEXTURE_2D,0,re,Me,U,se);S(T)&&T.mipmapsAutoUpdate===!0&&M(he),Ae.__version=Te.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ue(L,T,$){if(T.image.length!==6)return;const he=te(L,T),ae=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);const Te=i.get(ae);if(ae.version!==Te.__version||he===!0){t.activeTexture(n.TEXTURE0+$);const Ae=ct.getPrimaries(ct.workingColorSpace),ie=T.colorSpace===Lr?null:ct.getPrimaries(T.colorSpace),se=T.colorSpace===Lr||Ae===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const Me=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,re=[];for(let we=0;we<6;we++)!Me&&!U?re[we]=v(T.image[we],!0,r.maxCubemapSize):re[we]=U?T.image[we].image:T.image[we],re[we]=ze(T,re[we]);const ne=re[0],be=s.convert(T.format,T.colorSpace),Ee=s.convert(T.type);let z=w(T.internalFormat,be,Ee,T.normalized,T.colorSpace);const J=T.isVideoTexture!==!0,ce=Te.__version===void 0||he===!0,Y=ae.dataReady;let ye=x(T,ne);Re(n.TEXTURE_CUBE_MAP,T);let Be;if(T.isDepthTexture){if(z=m(T.format===Ur,T.type),ce)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,z,ne.width,ne.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,z,ne.width,ne.height,0,be,Ee,null)}else if(Me){J&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,z,ne.width,ne.height);for(let we=0;we<6;we++){Be=re[we].mipmaps;for(let tt=0;tt<Be.length;tt++){const Mt=Be[tt];T.format!==Wi?be!==null?J?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt,0,0,Mt.width,Mt.height,be,Mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt,z,Mt.width,Mt.height,0,Mt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt,0,0,Mt.width,Mt.height,be,Ee,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt,z,Mt.width,Mt.height,0,be,Ee,Mt.data)}}}else{if(Be=T.mipmaps,J&&ce){Be.length>0&&ye++;const we=Ke(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,z,we.width,we.height)}for(let we=0;we<6;we++)if(U){J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re[we].width,re[we].height,be,Ee,re[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,z,re[we].width,re[we].height,0,be,Ee,re[we].data);for(let tt=0;tt<Be.length;tt++){const bt=Be[tt].image[we].image;J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt+1,0,0,bt.width,bt.height,be,Ee,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt+1,z,bt.width,bt.height,0,be,Ee,bt.data)}}else{J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,be,Ee,re[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,z,be,Ee,re[we]);for(let tt=0;tt<Be.length;tt++){const Mt=Be[tt];J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt+1,0,0,be,Ee,Mt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,tt+1,z,be,Ee,Mt.image[we])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Te.__version=ae.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function pe(L,T,$,he,ae,Te){const Ae=s.convert($.format,$.colorSpace),ie=s.convert($.type),se=w($.internalFormat,Ae,ie,$.normalized,$.colorSpace),Me=i.get(T),U=i.get($);if(U.__renderTarget=T,!Me.__hasExternalTextures){const re=Math.max(1,T.width>>Te),ne=Math.max(1,T.height>>Te);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,Te,se,re,ne,T.depth,0,Ae,ie,null):t.texImage2D(ae,Te,se,re,ne,0,Ae,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ae,U.__webglTexture,0,gt(T)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ae,U.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(L,T,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){const he=T.depthTexture,ae=he&&he.isDepthTexture?he.type:null,Te=m(T.stencilBuffer,ae),Ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(T),Te,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(T),Te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,L)}else{const he=T.textures;for(let ae=0;ae<he.length;ae++){const Te=he[ae],Ae=s.convert(Te.format,Te.colorSpace),ie=s.convert(Te.type),se=w(Te.internalFormat,Ae,ie,Te.normalized,Te.colorSpace);Ce(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(T),se,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(T),se,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,se,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(L,T,$){const he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(T.depthTexture);ae.__renderTarget=T;const Te=he?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),he?xe(T.depthTexture,0):de(T.depthTexture,0);const Ae=ae.__webglTexture,ie=gt(T),se=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Me=T.depthTexture.format===Ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Kr)Ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,se,Ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Me,se,Ae,0);else if(T.depthTexture.format===Ur)Ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,se,Ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Me,se,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(L){const T=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const he=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=he}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let he=0;he<6;he++)Oe(T.__webglFramebuffer[he],L,he);else L.texture.mipmaps.length>0?Oe(T.__webglFramebuffer[0],L,0):Oe(T.__webglFramebuffer,L,0);else if($){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=n.createRenderbuffer(),qe(T.__webglDepthbuffer[he],L,!1);else{const ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Te)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),qe(T.__webglDepthbuffer,L,!1);else{const ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(L,T,$){const he=i.get(L);T!==void 0&&pe(he.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Ye(L)}function at(L){const T=L.texture,$=i.get(L),he=i.get(T);L.addEventListener("dispose",N),R(L);const ae=L.textures,Te=L.isWebGLCubeRenderTarget===!0,Ae=ae.length>1;if(Ae||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=T.version,o.memory.textures++),Te){$.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){$.__webglFramebuffer[ie]=[];for(let se=0;se<T.mipmaps.length;se++)$.__webglFramebuffer[ie][se]=n.createFramebuffer()}else $.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)$.__webglFramebuffer[ie]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ie=0,se=ae.length;ie<se;ie++){const Me=i.get(ae[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Ce(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){const se=ae[ie];$.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ie]);const Me=s.convert(se.format,se.colorSpace),U=s.convert(se.type),re=w(se.internalFormat,Me,U,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),ne=gt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,$.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),qe($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Re(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)pe($.__webglFramebuffer[ie][se],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else pe($.__webglFramebuffer[ie],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ie=0,se=ae.length;ie<se;ie++){const Me=ae[ie],U=i.get(Me);let re=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,U.__webglTexture),Re(re,Me),pe($.__webglFramebuffer,L,Me,n.COLOR_ATTACHMENT0+ie,re,0),S(Me)&&M(re)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,he.__webglTexture),Re(ie,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)pe($.__webglFramebuffer[se],L,T,n.COLOR_ATTACHMENT0,ie,se);else pe($.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,ie,0);S(T)?M(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ye(L)}function G(L){const T=L.textures;for(let $=0,he=T.length;$<he;$++){const ae=T[$];if(S(ae)&&ae.mipmapsAutoUpdate===!0){const Te=E(L),Ae=i.get(ae).__webglTexture;t.bindTexture(Te,Ae),M(Te),t.unbindTexture()}}}const Ct=[];function Ze(L){if(L.samples>0){if(Ce(L)===!1){const T=L.textures,$=L.width,he=L.height;let ae=n.COLOR_BUFFER_BIT;const Te=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(L),ie=T.length>1;if(ie)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);const U=i.get(T[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,$,he,0,0,$,he,ae,n.NEAREST),l===!0&&(Ct.length=0,Ct.push(n.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ct.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);const U=i.get(T[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function gt(L){return Math.min(r.maxSamples,L.samples)}function Ce(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _t(L){const T=o.render.frame;c.get(L)!==T&&(c.set(L,T),L.update())}function ze(L,T){const $=L.colorSpace,he=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==dc&&$!==Lr&&(ct.getTransfer($)===vt?(he!==Wi||ae!==ti)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",$)),T}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Ie,this.resetTextureUnits=X,this.getTextureUnits=q,this.setTextureUnits=me,this.setTexture2D=de,this.setTexture2DArray=ve,this.setTexture3D=_e,this.setTextureCube=xe,this.rebindTextures=$e,this.setupRenderTarget=at,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ce,this.dispose=F}function kb(n,e){function t(i,r=Lr){let s;const o=ct.getTransfer(r);if(i===ti)return n.UNSIGNED_BYTE;if(i===Xp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tx)return n.BYTE;if(i===Ax)return n.SHORT;if(i===nl)return n.UNSIGNED_SHORT;if(i===Wp)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===Cx)return n.ALPHA;if(i===Px)return n.RGB;if(i===Wi)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===qp)return n.RED;if(i===$p)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===Kp)return n.RG_INTEGER;if(i===Zp)return n.RGBA_INTEGER;if(i===Uu||i===Fu||i===Ou||i===zu)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Uu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ou)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Uu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ou)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sd||i===od||i===ad||i===ld)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===od)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ad)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ld)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ud||i===cd||i===fd||i===hd||i===dd||i===fc||i===pd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ud||i===cd)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===hd)return s.COMPRESSED_R11_EAC;if(i===dd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fc)return s.COMPRESSED_RG11_EAC;if(i===pd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===md||i===gd||i===vd||i===_d||i===xd||i===yd||i===Sd||i===Md||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===md)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_d)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Md)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ed)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Td)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ad)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cd||i===Pd||i===Ld)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Cd)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ld)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Id||i===Nd||i===hc||i===Dd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Id)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Nd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Gb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Zx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Nn({vertexShader:Bb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vb extends Cs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,g=null;const y=typeof XRWebGLBinding<"u",_=new Gb,f={},v=t.getContextAttributes();let S=null,M=null;const E=[],w=[],m=new fe;let x=null,R=null;const A=new Hn;A.viewport=new Dt;const C=new Hn;C.viewport=new Dt;const N=[A,C],B=new jw;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=E[Q];return de===void 0&&(de=new bf,E[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=E[Q];return de===void 0&&(de=new bf,E[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=E[Q];return de===void 0&&(de=new bf,E[Q]=de),de.getHandSpace()};function V(Q){const de=w.indexOf(Q.inputSource);if(de===-1)return;const ve=E[de];ve!==void 0&&(ve.update(Q.inputSource,Q.frame,u||o),ve.dispatchEvent({type:Q.type,data:Q.inputSource}))}function D(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",W);for(let Q=0;Q<E.length;Q++){const de=w[Q];de!==null&&(w[Q]=null,E[Q].disconnect(de))}P=null,F=null,_.reset();for(const Q in f)delete f[Q];if(e.setRenderTarget(S),p=null,d=null,h=null,r=null,M=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(m.width,m.height,!1),R!==null){const Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",D),r.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,_e=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Ur:Kr,_e=v.stencil?Ro:qi);const oe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Fn(d.textureWidth,d.textureHeight,{format:Wi,type:ti,depthTexture:new Po(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Wi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(Q){for(let de=0;de<Q.removed.length;de++){const ve=Q.removed[de],_e=w.indexOf(ve);_e>=0&&(w[_e]=null,E[_e].disconnect(ve))}for(let de=0;de<Q.added.length;de++){const ve=Q.added[de];let _e=w.indexOf(ve);if(_e===-1){for(let oe=0;oe<E.length;oe++)if(oe>=w.length){w.push(ve),_e=oe;break}else if(w[oe]===null){w[oe]=ve,_e=oe;break}if(_e===-1)break}const xe=E[_e];xe&&xe.connect(ve)}}function k(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let de=Q.near,ve=Q.far;_.texture!==null&&(_.depthNear>0&&(de=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),B.near=C.near=A.near=de,B.far=C.far=A.far=ve,(P!==B.near||F!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,F=B.far),B.layers.mask=Q.layers.mask|6,A.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;const _e=Q.parent,xe=B.cameras;k(B,_e);for(let oe=0;oe<xe.length;oe++)k(xe[oe],_e);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),X(Q,B,_e)};function X(Q,de,ve){ve===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(ve.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=vc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(B)},this.getCameraTexture=function(Q){return f[Q]};let q=null;function me(Q,de){if(c=de.getViewerPose(u||o),g=de,c!==null){const ve=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let _e=!1;ve.length!==B.cameras.length&&(B.cameras.length=0,_e=!0);for(let le=0;le<ve.length;le++){const Re=ve[le];let te=null;if(p!==null)te=p.getViewport(Re);else{const ee=h.getViewSubImage(d,Re);te=ee.viewport,le===0&&(e.setRenderTargetTextures(M,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(M))}let O=N[le];O===void 0&&(O=new Hn,O.layers.enable(le),O.viewport=new Dt,N[le]=O),O.matrix.fromArray(Re.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(Re.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(te.x,te.y,te.width,te.height),le===0&&(B.matrix.copy(O.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),_e===!0&&B.cameras.push(O)}const xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const le=h.getDepthInformation(ve[0]);le&&le.isValid&&le.texture&&_.init(le,r.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let le=0;le<ve.length;le++){const Re=ve[le].camera;if(Re){let te=f[Re];te||(te=new Zx,f[Re]=te);const O=h.getCameraImage(Re);te.sourceTexture=O}}}}for(let ve=0;ve<E.length;ve++){const _e=w[ve],xe=E[ve];_e!==null&&xe!==void 0&&xe.update(_e,de,u||o)}q&&q(Q,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}const Ie=new uy;Ie.setAnimationLoop(me),this.setAnimationLoop=function(Q){q=Q},this.dispose=function(){}}}const Wb=new pt,xy=new Qe;xy.set(-1,0,0,0,1,0,0,0,1);function Xb(n,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,sy(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,v,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),h(_,f)):f.isMeshPhongMaterial?(s(_,f),c(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),d(_,f),f.isMeshPhysicalMaterial&&p(_,f,M)):f.isMeshMatcapMaterial?(s(_,f),g(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),y(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(o(_,f),f.isLineDashedMaterial&&a(_,f)):f.isPointsMaterial?l(_,f,v,S):f.isSpriteMaterial?u(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===wn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===wn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const v=e.get(f),S=v.envMap,M=v.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(xy),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function o(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function a(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,v,S){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*v,_.scale.value=S*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function h(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function d(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function p(_,f,v){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,f){f.matcap&&(_.matcap.value=f.matcap)}function y(_,f){const v=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Yb(n,e,t,i){let r={},s={};function o(v,S){const M=S.program;i.uniformBlockBinding(v,M,r[v.id])}function a(v,S){let M=r[v.id];M===void 0&&(g(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",_));const E=S.program;i.updateUBOMapping(v,E);const w=e.render.frame;s[v.id]!==w&&(u(v),s[v.id]=w)}function l(v){const S=n.createBuffer(),M=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function u(v){const S=r[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,m=M.length;w<m;w++){const x=M[w];if(Array.isArray(x))for(let R=0,A=x.length;R<A;R++)c(x[R],w,R,E);else c(x,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,S,M,E){if(d(v,S,M,E)===!0){const w=v.__offset,m=v.value;if(Array.isArray(m)){let x=0;for(let R=0;R<m.length;R++){const A=m[R],C=y(A,!0);h(A,v.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function h(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function d(v,S,M,E){const w=v.value,m=S+"_"+M;if(Array.isArray(w)){E[m]===void 0&&(E[m]=[]);const x=E[m];let R=!1;for(let A=0;A<w.length;A++)p(w[A],x,A)===!0&&(R=!0);return R}return p(w,E,m)}function p(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{const E=S[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){const S=v.uniforms;let M=0;const E=16;for(let m=0,x=S.length;m<x;m++){const R=Array.isArray(S[m])?S[m]:[S[m]];for(let A=0,C=R.length;A<C;A++){const N=R[A],B=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(S[m])||Array.isArray(N.value);let F=M;for(let D=0,W=B.length;D<W;D++){const k=B[D],X=y(k,P),q=M%E,me=q%X.boundary,Ie=q+me;M+=me,Ie!==0&&E-Ie<X.storage&&(M+=E-Ie),D===0&&(F=M),M+=X.storage}const V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((M-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}const w=M%E;return w>0&&(M+=E-w),v.__size=M,v.__cache={},this}function y(v,S){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(v){const S=v.target;S.removeEventListener("dispose",_),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:f}}const qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function $b(){return Bi===null&&(Bi=new Yx(qb,16,16,Es,Un),Bi.name="DFG_LUT",Bi.minFilter=Vn,Bi.magFilter=Vn,Bi.wrapS=ur,Bi.wrapT=ur,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class Kb{constructor(e={}){const{canvas:t=D1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ti}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const y=p,_=new Set([Zp,Kp,$p]),f=new Set([ti,qi,nl,Ro,Xp,Yp]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const m=[],x=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let C=!1,N=null,B=null,P=null,F=null;this._outputColorSpace=jn;let V=0,D=0,W=null,k=-1,X=null;const q=new Dt,me=new Dt;let Ie=null;const Q=new Xe(0);let de=0,ve=t.width,_e=t.height,xe=1,oe=null,Fe=null;const le=new Dt(0,0,ve,_e),Re=new Dt(0,0,ve,_e);let te=!1;const O=new rl,ee=new em;let ge=!1,ue=!1;const pe=new pt,qe=new I,Oe=new Dt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function at(){return W===null?xe:1}let G=i;function Ct(b,H){return t.getContext(b,H)}let Ze,gt,Ce,_t,ze,Ke,L,T,$,he,ae,Te,Ae,ie,se,Me,U,re,ne,be,Ee,z,J;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Op}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",we,!1),G===null){const H="webgl2";if(G=Ct(H,b),G===null)throw Ct(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(b){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),ht("WebGLRenderer: "+b.message),b}function ce(){Ze=new Q2(G),Ze.init(),Ee=new kb(G,Ze),gt=new H2(G,Ze,e,Ee),Ce=new Ob(G,Ze),gt.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),B=G.createFramebuffer(),P=G.createFramebuffer(),F=G.createFramebuffer(),_t=new tA(G),ze=new wb,Ke=new zb(G,Ze,Ce,ze,gt,Ee,_t),L=new J2(A),T=new iE(G),z=new k2(G,T),$=new j2(G,T,_t,z),he=new iA(G,$,T,z,_t),re=new nA(G,gt,Ke),se=new G2(ze),ae=new Mb(A,L,Ze,gt,z,se),Te=new Xb(A,ze),Ae=new Tb,ie=new Lb(Ze),U=new z2(A,L,Ce,he,g,l),Me=new Fb(A,he,gt),J=new Yb(G,_t,gt,Ce),ne=new B2(G,Ze,_t),be=new eA(G,Ze,_t),_t.programs=ae.programs,A.capabilities=gt,A.extensions=Ze,A.properties=ze,A.renderLists=Ae,A.shadowMap=Me,A.state=Ce,A.info=_t}y!==ti&&(R=new sA(y,t.width,t.height,a,r,s));const Y=new Vb(A,G);this.xr=Y,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const b=Ze.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ze.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(b){b!==void 0&&(xe=b,this.setSize(ve,_e,!1))},this.getSize=function(b){return b.set(ve,_e)},this.setSize=function(b,H,j=!0){if(Y.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=b,_e=H,t.width=Math.floor(b*xe),t.height=Math.floor(H*xe),j===!0&&(t.style.width=b+"px",t.style.height=H+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(ve*xe,_e*xe).floor()},this.setDrawingBufferSize=function(b,H,j){ve=b,_e=H,xe=j,t.width=Math.floor(b*j),t.height=Math.floor(H*j),this.setViewport(0,0,b,H)},this.setEffects=function(b){if(y===ti){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let H=0;H<b.length;H++)if(b[H].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(q)},this.getViewport=function(b){return b.copy(le)},this.setViewport=function(b,H,j,K){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,H,j,K),Ce.viewport(q.copy(le).multiplyScalar(at()).round())},this.getScissor=function(b){return b.copy(Re)},this.setScissor=function(b,H,j,K){b.isVector4?Re.set(b.x,b.y,b.z,b.w):Re.set(b,H,j,K),Ce.scissor(me.copy(Re).multiplyScalar(at()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(b){Ce.setScissorTest(te=b)},this.setOpaqueSort=function(b){oe=b},this.setTransparentSort=function(b){Fe=b},this.getClearColor=function(b){return b.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,j=!0){let K=0;if(b){let Z=!1;if(W!==null){const Le=W.texture.format;Z=_.has(Le)}if(Z){const Le=W.texture.type,He=f.has(Le),Pe=U.getClearColor(),Ue=U.getClearAlpha(),We=Pe.r,je=Pe.g,lt=Pe.b;He?(v[0]=We,v[1]=je,v[2]=lt,v[3]=Ue,G.clearBufferuiv(G.COLOR,0,v)):(S[0]=We,S[1]=je,S[2]=lt,S[3]=Ue,G.clearBufferiv(G.COLOR,0,S))}else K|=G.COLOR_BUFFER_BIT}H&&(K|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),U.dispose(),Ae.dispose(),ie.dispose(),Ke.dispose(),ze.dispose(),L.dispose(),he.dispose(),$.dispose(),z.dispose(),J.dispose(),ae.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Zi),Y.removeEventListener("sessionend",Oi),Xt.stop()};function ye(b){b.preventDefault(),gc("WebGLRenderer: Context Lost."),C=!0}function Be(){gc("WebGLRenderer: Context Restored."),C=!1;const b=_t.autoReset,H=Me.enabled,j=Me.autoUpdate,K=Me.needsUpdate,Z=Me.type;ce(),_t.autoReset=b,Me.enabled=H,Me.autoUpdate=j,Me.needsUpdate=K,Me.type=Z}function we(b){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function tt(b){const H=b.target;H.removeEventListener("dispose",tt),Mt(H)}function Mt(b){bt(b),ze.remove(b)}function bt(b){const H=ze.get(b).programs;H!==void 0&&(H.forEach(function(j){ae.releaseProgram(j)}),b.isShaderMaterial&&ae.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,j,K,Z,Le){H===null&&(H=Ye);const He=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Pe=Ey(b,H,j,K,Z);Ce.setMaterial(K,He);let Ue=j.index,We=1;if(K.wireframe===!0){if(Ue=$.getWireframeAttribute(j),Ue===void 0)return;We=2}const je=j.drawRange,lt=j.attributes.position;let Ge=je.start*We,ut=(je.start+je.count)*We;Le!==null&&(Ge=Math.max(Ge,Le.start*We),ut=Math.min(ut,(Le.start+Le.count)*We)),Ue!==null?(Ge=Math.max(Ge,0),ut=Math.min(ut,Ue.count)):lt!=null&&(Ge=Math.max(Ge,0),ut=Math.min(ut,lt.count));const Yt=ut-Ge;if(Yt<0||Yt===1/0)return;z.setup(Z,K,Pe,j,Ue);let wt,St=ne;if(Ue!==null&&(wt=T.get(Ue),St=be,St.setIndex(wt)),Z.isMesh)K.wireframe===!0?(Ce.setLineWidth(K.wireframeLinewidth*at()),St.setMode(G.LINES)):St.setMode(G.TRIANGLES);else if(Z.isLine){let dn=K.linewidth;dn===void 0&&(dn=1),Ce.setLineWidth(dn*at()),Z.isLineSegments?St.setMode(G.LINES):Z.isLineLoop?St.setMode(G.LINE_LOOP):St.setMode(G.LINE_STRIP)}else Z.isPoints?St.setMode(G.POINTS):Z.isSprite&&St.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))St.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const dn=Z._multiDrawStarts,Ve=Z._multiDrawCounts,bn=Z._multiDrawCount,mt=Ue?T.get(Ue).bytesPerElement:1,ns=ze.get(K).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)ns.setValue(G,"_gl_DrawID",pn),St.render(dn[pn]/mt,Ve[pn])}else if(Z.isInstancedMesh)St.renderInstances(Ge,Yt,Z.count);else if(j.isInstancedBufferGeometry){const dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ve=Math.min(j.instanceCount,dn);St.renderInstances(Ge,Yt,Ve)}else St.render(Ge,Yt)};function Wt(b,H,j,K){N!==null&&b.isNodeMaterial&&N.setObject(K,b),ge===!0&&se.setState(b,j,!1),b.transparent===!0&&b.side===Sn&&b.forceSinglePass===!1?(b.side=wn,b.needsUpdate=!0,Xo(b,H,K),b.side=qr,b.needsUpdate=!0,Xo(b,H,K),b.side=Sn):Xo(b,H,K)}this.compile=function(b,H,j=null){j===null&&(j=b),N!==null&&N.renderStart(b,H,j),w=ie.get(j),w.init(H),x.push(w),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),b!==j&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),ue=this.localClippingEnabled,ge=se.init(this.clippingPlanes,ue),ge===!0&&se.setGlobalState(this.clippingPlanes,H),N!==null&&Me.render(w.state.shadowsArray,j,H);const K=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Le=Z.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){const Pe=Le[He];Wt(Pe,j,H,Z),K.add(Pe)}else Wt(Le,j,H,Z),K.add(Le)}),w=x.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(b,H,j=null){const K=this.compile(b,H,j);return new Promise(Z=>{function Le(){if(K.forEach(function(He){const Ue=ze.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(He)}),K.size===0){Z(b);return}setTimeout(Le,10)}Ze.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let An=null;function $n(b){An&&An(b)}function Zi(){Xt.stop()}function Oi(){Xt.start()}const Xt=new uy;Xt.setAnimationLoop($n),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(b){An=b,Y.setAnimationLoop(b),b===null?Xt.stop():Xt.start()},Y.addEventListener("sessionstart",Zi),Y.addEventListener("sessionend",Oi),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(b,H);const j=Y.enabled===!0&&Y.isPresenting===!0,K=R!==null&&(W===null||j)&&R.begin(A,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(H),H=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,H,W),w=ie.get(b,x.length),w.init(H),w.state.textureUnits=Ke.getTextureUnits(),x.push(w),pe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ee.setFromArrayCamera(H):O.setFromProjectionMatrix(pe,Pi,H.reversedDepth),ue=this.localClippingEnabled,ge=se.init(this.clippingPlanes,ue),E=Ae.get(b,m.length),E.init(),m.push(E),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const He=A.xr.getDepthSensingMesh();He!==null&&Kn(He,H,-1/0,A.sortObjects)}Kn(b,H,0,A.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&E.sort(oe,Fe),$e=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$e&&U.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ge===!0&&se.beginShadows();const Z=w.state.shadowsArray;if(Me.render(Z,b,H),ge===!0&&se.endShadows(),(K&&R.hasRenderPass())===!1){const He=E.opaque,Pe=E.transmissive;if(w.setupLights(),H.isArrayCamera){const Ue=H.cameras;if(Pe.length>0)for(let We=0,je=Ue.length;We<je;We++){const lt=Ue[We];ai(He,Pe,b,lt)}$e&&U.render(b);for(let We=0,je=Ue.length;We<je;We++){const lt=Ue[We];_i(E,b,lt,lt.viewport)}}else Pe.length>0&&ai(He,Pe,b,H),$e&&U.render(b),_i(E,b,H)}W!==null&&D===0&&(Ke.updateMultisampleRenderTarget(W),Ke.updateRenderTargetMipmap(W)),K&&R.end(A),b.isScene===!0&&b.onAfterRender(A,b,H),z.resetDefaultState(),k=-1,X=null,x.pop(),x.length>0?(w=x[x.length-1],Ke.setTextureUnits(w.state.textureUnits),ge===!0&&se.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,N!==null&&N.renderEnd()};function Kn(b,H,j,K){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const He=H.isArrayCamera?ee:O;if(!b.frustumCulled||b.intersectsFrustum(He)){K&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pe);const Pe=he.update(b),Ue=b.material;Ue.visible&&E.push(b,Pe,Ue,j,Oe.z,null,H)}}else if(b.isMesh||b.isLine||b.isPoints){const He=H.isArrayCamera?ee:O;if(!b.frustumCulled||b.intersectsFrustum(He)){const Pe=he.update(b),Ue=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Oe.copy(Pe.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(pe)),Array.isArray(Ue)){const We=Pe.groups;for(let je=0,lt=We.length;je<lt;je++){const Ge=We[je],ut=Ue[Ge.materialIndex];ut&&ut.visible&&E.push(b,Pe,ut,j,Oe.z,Ge,H)}}else Ue.visible&&E.push(b,Pe,Ue,j,Oe.z,null,H)}}}const Le=b.children;for(let He=0,Pe=Le.length;He<Pe;He++)Kn(Le[He],H,j,K)}function _i(b,H,j,K){const{opaque:Z,transmissive:Le,transparent:He}=b;w.setupLightsView(j),ge===!0&&se.setGlobalState(A.clippingPlanes,j),K&&Ce.viewport(q.copy(K)),Z.length>0&&xi(Z,H,j),Le.length>0&&xi(Le,H,j),He.length>0&&xi(He,H,j),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function ai(b,H,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){const Ge=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Fn(1,1,{generateMipmaps:!0,type:Ge?Un:ti,minFilter:Dr,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Le=w.state.transmissionRenderTarget[K.id],He=K.viewport||q;Le.setSize(He.z*A.transmissionResolutionScale,He.w*A.transmissionResolutionScale);const Pe=A.getRenderTarget(),Ue=A.getActiveCubeFace(),We=A.getActiveMipmapLevel();A.setRenderTarget(Le),A.getClearColor(Q),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),$e&&U.render(j);const je=A.toneMapping;A.toneMapping=fr;const lt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),ge===!0&&se.setGlobalState(A.clippingPlanes,K),xi(b,j,K),Ke.updateMultisampleRenderTarget(Le),Ke.updateRenderTargetMipmap(Le),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ut=0,Yt=H.length;ut<Yt;ut++){const wt=H[ut],{object:St,geometry:dn,material:Ve,group:bn}=wt;if(Ve.side===Sn&&St.layers.test(K.layers)){const mt=Ve.side;Ve.side=wn,Ve.needsUpdate=!0,vm(St,j,K,dn,Ve,bn),Ve.side=mt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ke.updateMultisampleRenderTarget(Le),Ke.updateRenderTargetMipmap(Le))}A.setRenderTarget(Pe,Ue,We),A.setClearColor(Q,de),lt!==void 0&&(K.viewport=lt),A.toneMapping=je}function xi(b,H,j){const K=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,Le=b.length;Z<Le;Z++){const He=b[Z],{object:Pe,geometry:Ue,group:We}=He;let je=He.material;je.allowOverride===!0&&K!==null&&(je=K),Pe.layers.test(j.layers)&&vm(Pe,H,j,Ue,je,We)}}function vm(b,H,j,K,Z,Le){N!==null&&Z.isNodeMaterial&&N.setObject(b,Z),b.onBeforeRender(A,H,j,K,Z,Le),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(A,H,j,K,b,Le),Z.transparent===!0&&Z.side===Sn&&Z.forceSinglePass===!1?(Z.side=wn,Z.needsUpdate=!0,A.renderBufferDirect(j,H,K,Z,b,Le),Z.side=qr,Z.needsUpdate=!0,A.renderBufferDirect(j,H,K,Z,b,Le),Z.side=Sn):A.renderBufferDirect(j,H,K,Z,b,Le),b.onAfterRender(A,H,j,K,Z,Le)}function _m(b){let H=0;for(const j of b)j.texture!==null&&H++;return H}function Xo(b,H,j){H.isScene!==!0&&(H=Ye);const K=ze.get(b),Z=w.state.lights,Le=w.state.shadowsArray,He=Z.state.version,Pe=ae.getParameters(b,Z.state,Le,H,j,w.state.lightProbeGridArray),Ue=ae.getProgramCacheKey(Pe);let We=K.programs;K.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;const je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;K.envMap=L.get(b.envMap||K.environment,je),K.envMapRotation=K.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,We===void 0&&(b.addEventListener("dispose",tt),We=new Map,K.programs=We,K.programVariants=new Map);let lt=We.get(Ue);if(lt!==void 0){if(K.currentProgram===lt&&K.lightsStateVersion===He)return ym(b,Pe),lt}else Pe.uniforms=ae.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,j,Pe),b.onBeforeCompile(Pe,A),lt=ae.acquireProgram(Pe,Ue),We.set(Ue,lt),K.uniforms=Pe.uniforms;const Ge=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ge.clippingPlanes=se.uniform),ym(b,Pe),K.needsLights=Ay(b),K.lightsStateVersion=He,K.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.lightProbe.value=Z.state.probe,Ge.sunLights.value=Z.state.sun,Ge.sunLightShadows.value=Z.state.sunShadow,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ge.sunShadowCascade.value=Z.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=_m(w.state.lightProbeGridArray),K.currentProgram=lt,K.uniformsList=null,lt}function wy(b,H,j,K,Z){const Le=ze.get(b),He=Le.currentProgram.id+","+K+","+Z;let Pe=Le.programVariants.get(He);return Pe===void 0?(Pe=Xo(b,H,j),Le.programVariants.set(He,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=K,Le.toneMapping=Z),Pe}function xm(b){if(b.uniformsList===null){const H=b.currentProgram.getUniforms();b.uniformsList=ku.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function ym(b,H){const j=ze.get(b);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Ey(b,H,j,K,Z){H.isScene!==!0&&(H=Ye),Ke.resetTextureUnits();const Le=H.fog,He=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Pe=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ct.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,We=L.get(K.envMap||He,Ue),je=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,lt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ge=!!j.morphAttributes.position,ut=!!j.morphAttributes.normal,Yt=!!j.morphAttributes.color;let wt=fr;K.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(wt=A.toneMapping);const St=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=St!==void 0?St.length:0,Ve=ze.get(K),bn=w.state.lights;if(ge===!0&&(ue===!0||b!==X)){const Pt=b===X&&K.id===k;se.setState(K,b,Pt)}let mt=!1,ns=!1;K.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==bn.state.version||Z.isBatchedMesh&&Ve.batching===!1||!Z.isBatchedMesh&&Ve.batching===!0||Z.isBatchedMesh&&Ve.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ve.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ve.instancing===!1||!Z.isInstancedMesh&&Ve.instancing===!0||Z.isSkinnedMesh&&Ve.skinning===!1||!Z.isSkinnedMesh&&Ve.skinning===!0||Z.isInstancedMesh&&Ve.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ve.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ve.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ve.instancingMorph===!1&&Z.morphTexture!==null||Ve.envMap!==We||K.fog===!0&&Ve.fog!==Le||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==se.numPlanes||Ve.numIntersection!==se.numIntersection)||Ve.vertexAlphas!==je||Ve.vertexTangents!==lt||Ve.morphTargets!==Ge||Ve.morphNormals!==ut||Ve.morphColors!==Yt||Ve.morphTargetsCount!==dn||Ve.numLightProbeGrids!==_m(w.state.lightProbeGridArray)?mt=!0:(Ve.outputColorSpace!==Pe||Ve.toneMapping!==wt)&&(ns=!0):(mt=!0,Ve.__version=K.version);let pn=Ve.currentProgram;(mt===!0||ns===!0)&&(pn=ns===!0?wy(K,H,Z,Pe,wt):Xo(K,H,Z),N&&K.isNodeMaterial&&N.onUpdateProgram(K,pn,Ve));let _l=!1,xr=!1,is=!1;const ft=pn.getUniforms(),ln=Ve.uniforms;if(Ce.useProgram(pn.program)&&(_l=!0,xr=!0,is=!0),K.id!==k&&(k=K.id,xr=!0),_l||X!==b){Ce.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ft.setValue(G,"projectionMatrix",b.projectionMatrix),ft.setValue(G,"viewMatrix",b.matrixWorldInverse);const nn=ft.map.cameraPosition;nn!==void 0&&nn.setValue(G,qe.setFromMatrixPosition(b.matrixWorld)),gt.logarithmicDepthBuffer&&ft.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ft.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),X!==b&&(X=b,xr=!0,is=!0)}if(Ve.needsLights&&(bn.state.sunShadowMap.length>0&&ft.setValue(G,"sunShadowMap",bn.state.sunShadowMap,Ke),bn.state.directionalShadowMap.length>0&&ft.setValue(G,"directionalShadowMap",bn.state.directionalShadowMap,Ke),bn.state.spotShadowMap.length>0&&ft.setValue(G,"spotShadowMap",bn.state.spotShadowMap,Ke),bn.state.pointShadowMap.length>0&&ft.setValue(G,"pointShadowMap",bn.state.pointShadowMap,Ke)),Z.isSkinnedMesh){ft.setOptional(G,Z,"bindMatrix"),ft.setOptional(G,Z,"bindMatrixInverse");const Pt=Z.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ft.setValue(G,"boneTexture",Pt.boneTexture,Ke))}Z.isBatchedMesh&&(ft.setOptional(G,Z,"batchingTexture"),ft.setValue(G,"batchingTexture",Z._matricesTexture,Ke),ft.setOptional(G,Z,"batchingIdTexture"),ft.setValue(G,"batchingIdTexture",Z._indirectTexture,Ke),ft.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ft.setValue(G,"batchingColorTexture",Z._colorsTexture,Ke));const yi=j.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&re.update(Z,j,pn),(xr||Ve.receiveShadow!==Z.receiveShadow)&&(Ve.receiveShadow=Z.receiveShadow,ft.setValue(G,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(ln.envMapIntensity.value=H.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=$b()),xr){if(ft.setValue(G,"toneMappingExposure",A.toneMappingExposure),Ve.needsLights&&Ty(ln,is),Le&&K.fog===!0&&Te.refreshFogUniforms(ln,Le),Te.refreshMaterialUniforms(ln,K,xe,_e,w.state.transmissionRenderTarget[b.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Pt=M;let nn=0;for(const Ji of w.state.lightProbeGridArray)Ji.texture!==null&&(Pt.textures[nn]=Ji.texture,Pt.min[nn]=Ji.boundingBox.min,Pt.max[nn]=Ji.boundingBox.max,Pt.resolution[nn]=Ji.resolution,nn++);for(const Ji in Pt)Pt[Ji].length=nn;ln.probesSH.value=Pt.textures,ln.probesMin.value=Pt.min,ln.probesMax.value=Pt.max,ln.probesResolution.value=Pt.resolution}ku.upload(G,xm(Ve),ln,Ke)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ku.upload(G,xm(Ve),ln,Ke),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ft.setValue(G,"center",Z.center),ft.setValue(G,"modelViewMatrix",Z.modelViewMatrix),ft.setValue(G,"normalMatrix",Z.normalMatrix),ft.setValue(G,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){const Pt=K.uniformsGroups;for(let nn=0,Ji=Pt.length;nn<Ji;nn++){const Mm=Pt[nn];J.update(Mm,pn),J.bind(Mm,pn)}}return pn}function Ty(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.sunLights.needsUpdate=H,b.sunLightShadows.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function Ay(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,H,j){const K=ze.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ze.get(b.texture).__webglTexture=H,ze.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){const j=ze.get(b);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,j=0){W=b,V=H,D=j;let K=null,Z=!1,Le=!1;if(b){const Pe=ze.get(b);if(Pe.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(G.FRAMEBUFFER,Pe.__webglFramebuffer),q.copy(b.viewport),me.copy(b.scissor),Ie=b.scissorTest,Ce.viewport(q),Ce.scissor(me),Ce.setScissorTest(Ie),k=-1;return}else if(Pe.__webglFramebuffer===void 0)Ke.setupRenderTarget(b);else if(Pe.__hasExternalTextures)Ke.rebindTextures(b,ze.get(b.texture).__webglTexture,ze.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const je=b.depthTexture;if(Pe.__boundDepthTexture!==je){if(je!==null&&ze.has(je)&&(b.width!==je.image.width||b.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(b)}}const Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Le=!0);const We=ze.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[H])?K=We[H][j]:K=We[H],Z=!0):b.samples>0&&Ke.useMultisampledRTT(b)===!1?K=ze.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?K=We[j]:K=We,q.copy(b.viewport),me.copy(b.scissor),Ie=b.scissorTest}else q.copy(le).multiplyScalar(xe).floor(),me.copy(Re).multiplyScalar(xe).floor(),Ie=te;if(j!==0&&(K=B),Ce.bindFramebuffer(G.FRAMEBUFFER,K)&&Ce.drawBuffers(b,K),Ce.viewport(q),Ce.scissor(me),Ce.setScissorTest(Ie),Z){const Pe=ze.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,j)}else if(Le){const Pe=H;for(let Ue=0;Ue<b.textures.length;Ue++){const We=ze.get(b.textures[Ue]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ue,We.__webglTexture,j,Pe)}}else if(b!==null&&j!==0){const Pe=ze.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pe.__webglTexture,j)}k=-1};function Sm(b){const H=ze.get(b);return(H.__readFormat!==b.format||H.__readType!==b.type)&&(H.__readFormat=b.format,H.__readType=b.type,H.__formatReadable=gt.textureFormatReadable(b.format),H.__typeReadable=gt.textureTypeReadable(b.type)),H}this.readRenderTargetPixels=function(b,H,j,K,Z,Le,He,Pe=0){if(!(b&&b.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Ce.bindFramebuffer(G.FRAMEBUFFER,Ue);try{const We=b.textures[Pe],je=We.format,lt=We.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pe);const Ge=Sm(We);if(Ge.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-K&&j>=0&&j<=b.height-Z&&G.readPixels(H,j,K,Z,Ee.convert(je),Ee.convert(lt),Le)}finally{const We=W!==null?ze.get(W).__webglFramebuffer:null;Ce.bindFramebuffer(G.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(b,H,j,K,Z,Le,He,Pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(H>=0&&H<=b.width-K&&j>=0&&j<=b.height-Z){Ce.bindFramebuffer(G.FRAMEBUFFER,Ue);const We=b.textures[Pe],je=We.format,lt=We.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pe);const Ge=Sm(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ut),G.bufferData(G.PIXEL_PACK_BUFFER,Le.byteLength,G.STREAM_READ),G.readPixels(H,j,K,Z,Ee.convert(je),Ee.convert(lt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const Yt=W!==null?ze.get(W).__webglFramebuffer:null;Ce.bindFramebuffer(G.FRAMEBUFFER,Yt);const wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await U1(G,wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ut),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Le),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ut),G.deleteSync(wt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,j=0){const K=Math.pow(2,-j),Z=Math.floor(b.image.width*K),Le=Math.floor(b.image.height*K),He=H!==null?H.x:0,Pe=H!==null?H.y:0;Ke.setTexture2D(b,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,He,Pe,Z,Le),Ce.unbindTexture()},this.copyTextureToTexture=function(b,H,j=null,K=null,Z=0,Le=0){let He,Pe,Ue,We,je,lt,Ge,ut,Yt;const wt=b.isCompressedTexture?b.mipmaps[Le]:b.image;if(j!==null)He=j.max.x-j.min.x,Pe=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,We=j.min.x,je=j.min.y,lt=j.isBox3?j.min.z:0;else{const ft=Math.pow(2,-Z);He=Math.floor(wt.width*ft),Pe=Math.floor(wt.height*ft),b.isDataArrayTexture?Ue=wt.depth:b.isData3DTexture?Ue=Math.floor(wt.depth*ft):Ue=1,We=0,je=0,lt=0}K!==null?(Ge=K.x,ut=K.y,Yt=K.z):(Ge=0,ut=0,Yt=0);const St=Ee.convert(H.format),dn=Ee.convert(H.type);let Ve;H.isData3DTexture?(Ke.setTexture3D(H,0),Ve=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ke.setTexture2DArray(H,0),Ve=G.TEXTURE_2D_ARRAY):(Ke.setTexture2D(H,0),Ve=G.TEXTURE_2D),Ce.activeTexture(G.TEXTURE0),Ce.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),Ce.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ce.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);const bn=Ce.getParameter(G.UNPACK_ROW_LENGTH),mt=Ce.getParameter(G.UNPACK_IMAGE_HEIGHT),ns=Ce.getParameter(G.UNPACK_SKIP_PIXELS),pn=Ce.getParameter(G.UNPACK_SKIP_ROWS),_l=Ce.getParameter(G.UNPACK_SKIP_IMAGES);Ce.pixelStorei(G.UNPACK_ROW_LENGTH,wt.width),Ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt.height),Ce.pixelStorei(G.UNPACK_SKIP_PIXELS,We),Ce.pixelStorei(G.UNPACK_SKIP_ROWS,je),Ce.pixelStorei(G.UNPACK_SKIP_IMAGES,lt);const xr=b.isDataArrayTexture||b.isData3DTexture,is=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){const ft=ze.get(b),ln=ze.get(H),yi=ze.get(ft.__renderTarget),Pt=ze.get(ln.__renderTarget);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,yi.__webglFramebuffer),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let nn=0;nn<Ue;nn++)xr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(b).__webglTexture,Z,lt+nn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(H).__webglTexture,Le,Yt+nn)),G.blitFramebuffer(We,je,We+He,je+Pe,Ge,ut,Ge+He,ut+Pe,G.DEPTH_BUFFER_BIT,G.NEAREST);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||ze.has(b)){const ft=ze.get(b),ln=ze.get(H);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,P),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let yi=0;yi<Ue;yi++)xr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ft.__webglTexture,Z,lt+yi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ft.__webglTexture,Z),is?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ln.__webglTexture,Le,Yt+yi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ln.__webglTexture,Le),Z!==0?G.blitFramebuffer(We,je,We+He,je+Pe,Ge,ut,Ge+He,ut+Pe,G.COLOR_BUFFER_BIT,G.NEAREST):is?G.copyTexSubImage3D(Ve,Le,Ge,ut,Yt+yi,We,je,He,Pe):G.copyTexSubImage2D(Ve,Le,Ge,ut,We,je,He,Pe);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else is?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(Ve,Le,Ge,ut,Yt,He,Pe,Ue,St,dn,wt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ve,Le,Ge,ut,Yt,He,Pe,Ue,St,wt.data):G.texSubImage3D(Ve,Le,Ge,ut,Yt,He,Pe,Ue,St,dn,wt):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Le,Ge,ut,He,Pe,St,dn,wt.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Le,Ge,ut,wt.width,wt.height,St,wt.data):G.texSubImage2D(G.TEXTURE_2D,Le,Ge,ut,He,Pe,St,dn,wt);Ce.pixelStorei(G.UNPACK_ROW_LENGTH,bn),Ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,mt),Ce.pixelStorei(G.UNPACK_SKIP_PIXELS,ns),Ce.pixelStorei(G.UNPACK_SKIP_ROWS,pn),Ce.pixelStorei(G.UNPACK_SKIP_IMAGES,_l),Le===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Ve),Ce.unbindTexture()},this.initRenderTarget=function(b){ze.get(b).__webglFramebuffer===void 0&&Ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ke.setTextureCube(b,0):b.isData3DTexture?Ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ke.setTexture2DArray(b,0):Ke.setTexture2D(b,0),Ce.unbindTexture()},this.resetState=function(){V=0,D=0,W=null,Ce.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Bu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Go{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Zb=new um(-1,1,1,-1,0,1);class Jb extends Bt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const Qb=new Jb;class fm{constructor(e){this._mesh=new rt(Qb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class jb extends Go{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ul.clone(e.uniforms),this.material=new Nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Vg extends Go{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class eR extends Go{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class tR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new fe);this._width=i.width,this._height=i.height,t=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jb(Bu),this.copyPass.material.blending=vs,this.timer=new eE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Vg!==void 0&&(o instanceof Vg?i=!0:o instanceof eR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const hu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class nR extends Go{constructor(){super(),this.isOutputPass=!0,this.uniforms=ul.clone(hu.uniforms),this.material=new oy({name:hu.name,uniforms:this.uniforms,vertexShader:hu.vertexShader,fragmentShader:hu.fragmentShader}),this._fsQuad=new fm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class iR extends Go{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const rR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Uo extends Go{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(s,o,{type:Un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Fn(s,o,{type:Un,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Fn(s,o,{type:Un,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=rR;this.highPassUniforms=ul.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new fe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ul.clone(Bu.uniforms),this.blendMaterial=new Nn({uniforms:this.copyUniforms,vertexShader:Bu.vertexShader,fragmentShader:Bu.fragmentShader,premultipliedAlpha:!0,blending:$r,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new Ts,this._fsQuad=new fm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new fe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Nn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Uo.BlurDirectionX=new fe(1,0);Uo.BlurDirectionY=new fe(0,1);const kn=[{id:"drift",name:"Drift gear",does:"long, easy laps",teeth:22,radius:.6,enamel:2054736,pace:.5,thirst:1},{id:"quick",name:"Quick gear",does:"twice as fast",teeth:12,radius:.4,enamel:11875370,pace:1.5,thirst:1.5},{id:"ring",name:"Ring gear",does:"round in a ring",teeth:26,radius:.66,enamel:1851266,pace:1,thirst:1.1},{id:"eight",name:"Eight gear",does:"a figure of eight",teeth:20,radius:.56,enamel:11034378,pace:.8,thirst:1.1},{id:"tumble",name:"Tumble gear",does:"upside down",teeth:16,radius:.5,enamel:5909098,pace:.55,thirst:1}],Lt=[{id:"sprats",spring:"Sprat spring",fish:"the sprats",count:7,lasts:75,homeY:3.45,reach:.72,firstGear:3},{id:"carp",spring:"Main spring",fish:"the carp",count:3,lasts:90,homeY:2.85,reach:.9,firstGear:0},{id:"lanterns",spring:"Lantern spring",fish:"the lanternfish",count:2,lasts:75,homeY:2.3,reach:1,firstGear:2}],or=1,sR=3.4,zt={x:2.45,low:1.85,high:4.12,back:-.55,front:.95,floor:1.5,surface:4.36},ya=1.8;function Wg(n){return n<=0?0:Math.min(1,.22+n/.42*.78)*Math.min(1,n/.02)}function _s(n,e,t){return n<e?e:n>t?t:n}function Di(n,e){return 1-Math.exp(-n*e)}function Vo(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function oR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+c);c+=n[d].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Xg(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const p=[];for(let y=0;y<o[c].length;++y)p.push(o[c][y][d]);const g=Xg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Xg(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Ni(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<t;g++){const y=c.getComponent(d,g);a.setComponent(d+h,g,y)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function vi(n,e,t,i,r=!0){const s=n.canvas2d(e,t),o=s.getContext("2d");o&&i(o,e,t);const a=new cw(s);return r&&(a.colorSpace=jn),a.anisotropy=4,a}function Wo(n,e,t){return n.wrapS=tl,n.wrapT=tl,n.repeat.set(e,t),n}function aR(n,e){return Wo(vi(n,256,256,(t,i,r)=>{const s=Vo(e);t.fillStyle="#d8d8d8",t.fillRect(0,0,i,r);for(let o=0;o<26;o+=1){const a=20+s()*60,l=s()*i,u=s()*r,c=t.createRadialGradient(l,u,0,l,u,a);c.addColorStop(0,`rgba(90, 84, 72, ${(.1+s()*.16).toFixed(3)})`),c.addColorStop(1,"rgba(90, 84, 72, 0)"),t.fillStyle=c,t.fillRect(l-a,u-a,a*2,a*2)}for(let o=0;o<900;o+=1){const a=s()*r,l=s()*i;t.strokeStyle=s()<.5?"rgba(255, 255, 255, 0.12)":"rgba(40, 34, 26, 0.12)",t.beginPath(),t.moveTo(l,a),t.lineTo(l+20+s()*70,a+(s()-.5)*2),t.stroke()}}),1,1)}function yy(n,e,t,i,r,s){return Wo(vi(n,1024,512,(o,a,l)=>{const u=Vo(e);o.fillStyle=t,o.fillRect(0,0,a,l),o.strokeStyle=i;for(let c=0;c<230;c+=1){const h=c/230*l+u()*3,d=2+u()*5,p=1+Math.floor(u()*2),g=Math.sin(h/l*Math.PI*2)*2;o.globalAlpha=.06+u()*.2,o.lineWidth=.6+u()*2.2,o.beginPath();for(let y=0;y<=a;y+=32)o.lineTo(y,h+Math.sin(y/a*Math.PI*2*p+g)*d);o.stroke()}o.globalAlpha=.25,o.lineWidth=1;for(let c=0;c<1100;c+=1){const h=u()*a,d=u()*l;o.beginPath(),o.moveTo(h,d),o.lineTo(h+6+u()*16,d),o.stroke()}o.globalAlpha=1}),r,s)}function lR(n){return Wo(vi(n,256,256,(e,t,i)=>{e.fillStyle="#c9c9c9",e.fillRect(0,0,t,i);const r=32;for(let s=9;s>=-1;s-=1)for(let o=-1;o<=9;o+=1){const a=o*r+(s%2===0?0:r/2),l=s*(r*.8)+4,u=e.createRadialGradient(a,l-4,2,a,l,r*.62);u.addColorStop(0,"#f6f6f6"),u.addColorStop(.75,"#cfcfcf"),u.addColorStop(1,"#6d6d6d"),e.fillStyle=u,e.beginPath(),e.arc(a,l,r*.6,0,Math.PI*2),e.fill()}}),2,1)}function uR(n){return Wo(vi(n,128,128,(e,t,i)=>{e.fillStyle="#e6e6e6",e.fillRect(0,0,t,i);for(let r=0;r<i;r+=16){const s=e.createLinearGradient(0,r,0,r+16);s.addColorStop(0,"#7d7d7d"),s.addColorStop(.35,"#ffffff"),s.addColorStop(1,"#8a8a8a"),e.fillStyle=s,e.fillRect(0,r,t,16)}}),3,3)}function cR(n){return Wo(vi(n,256,256,(e,t,i)=>{e.fillStyle="#24352f",e.fillRect(0,0,t,i),e.fillStyle="#2f463d";const r=(s,o,a,l)=>{e.save(),e.translate(s,o),e.rotate(a),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(l*.45,-l*.5,0,-l),e.quadraticCurveTo(-l*.45,-l*.5,0,0),e.fill(),e.restore()};for(const[s,o]of[[64,88],[192,216]]){for(let a=-2;a<=2;a+=1)r(s,o,a*.62,58-Math.abs(a)*8);r(s,o,Math.PI,26)}e.strokeStyle="#1b2924",e.lineWidth=2;for(const s of[0,128,256])e.beginPath(),e.moveTo(s,0),e.lineTo(s,i),e.stroke()}),9,5)}function fR(n){return Wo(vi(n,256,256,(e,t,i)=>{const r=Vo(77);e.fillStyle="#8c7a58",e.fillRect(0,0,t,i);const s=["#b39d70","#6b5b40","#a08a62","#574a36","#c8b68c"];for(let o=0;o<1500;o+=1)e.fillStyle=s[Math.floor(r()*s.length)],e.beginPath(),e.ellipse(r()*t,r()*i,1.5+r()*4,1+r()*3,r()*3,0,Math.PI*2),e.fill()}),4,2)}function Sy(n){return vi(n,128,128,(e,t,i)=>{const r=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.35,"rgba(255, 255, 255, 0.42)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=r,e.fillRect(0,0,t,i)})}function hR(n){return vi(n,512,256,(e,t,i)=>{e.clearRect(0,0,t,i);for(const[r,s,o]of[[40,34,.5],[92,12,.32],[372,56,.34],[452,14,.24]]){const a=e.createLinearGradient(0,0,0,i);a.addColorStop(0,`rgba(255, 255, 255, ${o})`),a.addColorStop(.8,"rgba(255, 255, 255, 0)"),e.fillStyle=a,e.beginPath(),e.moveTo(r+50,0),e.lineTo(r+50+s,0),e.lineTo(r+s-50,i),e.lineTo(r-50,i),e.fill()}})}const Zs=Math.PI*.78,Sa=Math.PI*1.44;function dR(n,e){return vi(n,256,256,(t,i,r)=>{const s=i/2;t.fillStyle="#efe4c8",t.fillRect(0,0,i,r);const o=t.createRadialGradient(s,s,30,s,s,s);o.addColorStop(0,"rgba(120, 90, 40, 0)"),o.addColorStop(1,"rgba(120, 90, 40, 0.45)"),t.fillStyle=o,t.fillRect(0,0,i,r),t.lineWidth=13,t.strokeStyle="#a8322a",t.beginPath(),t.arc(s,s,98,Zs,Zs+Sa*.2),t.stroke(),t.strokeStyle=e?"#b8862f":"#2e6a60",t.beginPath(),t.arc(s,s,98,Zs+Sa*.22,Zs+Sa),t.stroke(),t.strokeStyle="#2a2118";for(let a=0;a<=10;a+=1){const l=Zs+Sa*a/10;t.lineWidth=a%5===0?6:3,t.beginPath(),t.moveTo(s+Math.cos(l)*108,s+Math.sin(l)*108),t.lineTo(s+Math.cos(l)*(a%5===0?82:90),s+Math.sin(l)*(a%5===0?82:90)),t.stroke()}})}function pR(n,e,t){return vi(n,256,256,(i,r)=>{const s=r/2;if(i.fillStyle=`#${new Xe(t).getHexString()}`,i.fillRect(0,0,r,r),i.strokeStyle="#f7ecd2",i.fillStyle="#f7ecd2",i.lineCap="round",i.lineJoin="round",i.lineWidth=6,i.beginPath(),i.arc(s,s,112,0,Math.PI*2),i.stroke(),i.lineWidth=20,i.beginPath(),e==="drift"){for(const o of[98,156])i.moveTo(52,o),i.bezierCurveTo(84,o-44,100,o-44,128,o),i.bezierCurveTo(156,o+44,172,o+44,204,o);i.stroke()}else if(e==="quick"){for(const o of[66,128])i.moveTo(o,72),i.lineTo(o+58,128),i.lineTo(o,184);i.stroke()}else e==="ring"?(i.arc(s,s,58,.5,Math.PI*1.9),i.stroke(),i.beginPath(),i.moveTo(206,84),i.lineTo(194,138),i.lineTo(150,104),i.fill()):e==="eight"?(i.arc(86,s,38,0,Math.PI*2),i.moveTo(208,s),i.arc(170,s,38,0,Math.PI*2),i.stroke()):(i.ellipse(116,138,62,34,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(168,138),i.lineTo(214,106),i.lineTo(214,170),i.fill(),i.beginPath(),i.moveTo(96,166),i.lineTo(120,196),i.lineTo(142,164),i.fill(),i.fillStyle=`#${new Xe(t).getHexString()}`,i.beginPath(),i.arc(82,146,8,0,Math.PI*2),i.fill())})}function mR(n){return vi(n,512,256,(e,t,i)=>{e.fillStyle="#c99a45",e.fillRect(0,0,t,i),e.strokeStyle="#3a2610",e.lineWidth=6,e.strokeRect(16,16,t-32,i-32),e.fillStyle="#3a2610",e.textAlign="center",e.textBaseline="middle",e.font="700 74px Georgia, Times New Roman, serif",e.fillText("Clockwork",t/2,94,t-70),e.fillText("Aquarium",t/2,170,t-70)})}function Yg(n,e,t){return vi(n,512,384,(i,r,s)=>{i.fillStyle=e,i.fillRect(0,0,r,s),i.strokeStyle=t,i.globalAlpha=.25,i.lineWidth=1;for(let o=0;o<r;o+=24)i.beginPath(),i.moveTo(o,0),i.lineTo(o,s),i.stroke();for(let o=0;o<s;o+=24)i.beginPath(),i.moveTo(0,o),i.lineTo(r,o),i.stroke();i.globalAlpha=.9,i.lineWidth=3,i.beginPath(),i.ellipse(230,180,130,66,0,0,Math.PI*2),i.moveTo(355,180),i.lineTo(430,120),i.lineTo(412,180),i.lineTo(430,240),i.closePath(),i.moveTo(190,120),i.quadraticCurveTo(240,60,290,126),i.stroke();for(const[o,a,l]of[[200,182,28],[250,176,20],[286,190,14],[140,166,8]])i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.moveTo(o+l*.4,a),i.arc(o,a,l*.4,0,Math.PI*2),i.stroke();i.lineWidth=2;for(let o=0;o<4;o+=1){i.beginPath(),i.moveTo(60,300+o*18);for(let a=60;a<200+o*30;a+=8)i.lineTo(a,300+o*18+(a*7+o*13)%9-4);i.stroke()}})}function gR(n){const e=aR(n,5),t=(r,s,o=.95)=>new yt({color:r,roughness:s,metalness:o,map:e,bumpMap:e,bumpScale:.35}),i=yy(n,11,"#5a2618","#1f0a06",1,1);return{brass:t(14262860,.38),oldBrass:t(9400384,.5),copper:t(12741698,.44),steel:t(13225684,.26),iron:t(3881532,.55,.8),mahogany:new yt({map:i,bumpMap:i,bumpScale:.5,roughness:.42,metalness:.05}),scales:lR(n),ribs:uR(n),metal:e}}function vR(n){const e=new jp,t=(o,a,l,u,c,h,d)=>{const p=new rt(new Mn(l,u),new Ts({color:new Xe(o).multiplyScalar(a),side:Sn}));p.position.set(c,h,d),p.lookAt(0,0,0),e.add(p)},i=new rt(new qn(24,14,24),new Ts({color:1907222,side:wn}));e.add(i),t(16767392,9,5,5,2,6.5,2),t(16763274,2.2,9,1.2,0,2,11),t(10470632,3.2,3,5,-11,3,3),t(10470632,1.2,3,5,-11,3,-4),t(5913120,1.2,22,22,0,-6.8,.01);const r=new cl(n.renderer),s=r.fromScene(e,.03).texture;return r.dispose(),s}const _R=new Fi,xR=new vr,yR=new I,SR=new I;class Qt{constructor(){this.piles=new Map}add(e,t,i={}){const r=t.index?t.toNonIndexed():t.clone();for(const o of["uv1","uv2","tangent","color"])r.hasAttribute(o)&&r.deleteAttribute(o);r.clearGroups(),r.applyMatrix4(new pt().compose(yR.set(i.x??0,i.y??0,i.z??0),xR.setFromEuler(_R.set(i.rx??0,i.ry??0,i.rz??0)),SR.set(i.sx??1,i.sy??1,i.sz??1)));const s=this.piles.get(e);return s?s.push(r):this.piles.set(e,[r]),this}build(e,t=!0,i=!0){const r=[];return this.piles.forEach((s,o)=>{const a=new rt(oR(s),o);a.castShadow=t,a.receiveShadow=i,e.add(a),r.push(a)}),this.piles.clear(),r}}const qg=[{length:.52,high:[.022,.052,.088,.106,.1,.07,.012],wide:[.012,.03,.048,.058,.056,.042,.01],radial:16},{length:.92,high:[.045,.13,.225,.262,.225,.14,.02],wide:[.026,.062,.1,.118,.11,.08,.016],radial:22},{length:1.12,high:[.05,.12,.21,.28,.31,.26,.06],wide:[.036,.09,.16,.21,.23,.2,.05],radial:24}];function Ti(n,e){const t=Math.max(0,Math.min(1,e))*(n.length-1),i=Math.min(n.length-2,Math.floor(t)),r=t-i,s=r*r*(3-2*r);return n[i]*(1-s)+n[i+1]*s}function Kf(n,e,t,i){const s=[],o=[],a=[],l=[[e,0]];for(let h=0;h<=8;h+=1)l.push([e+(t-e)*h/8,1]);l.push([t,0]),l.forEach(([h,d])=>{for(let p=0;p<=n.radial;p+=1){const g=p/n.radial*Math.PI*2,y=Math.sin(g)<0?.9:1;s.push((h-i)*n.length*.74,Math.sin(g)*Ti(n.high,h)*y*d,Math.cos(g)*Ti(n.wide,h)*d),o.push(p/n.radial,h*n.length*1.5)}});const u=n.radial+1;for(let h=0;h<l.length-1;h+=1)for(let d=0;d<n.radial;d+=1){const p=h*u+d;a.push(p,p+u,p+1,p+1,p+u,p+u+1)}const c=new Bt;return c.setAttribute("position",new st(s,3)),c.setAttribute("uv",new st(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function $s(n,e){const t=new om;t.moveTo(n[0][0],n[0][1]);const i=new sm(n.map(([s,o])=>new fe(s,o)));t.setFromPoints(i.getPoints(26));const r=new Bc(t,{depth:e,bevelEnabled:!1,curveSegments:6});return r.translate(0,0,-e/2),r}function MR(n){const e=h=>new Do({color:h,map:n.scales,bumpMap:n.scales,bumpScale:1.1,metalness:.55,roughness:.32,clearcoat:.7,clearcoatRoughness:.2}),t=h=>new yt({color:h,map:n.ribs,bumpMap:n.ribs,bumpScale:.8,metalness:.75,roughness:.36,side:Sn}),i=[e(14702138),e(15774270),e(4161456)],r=[t(15775864),t(14252346),t(14198864)],s=new yt({color:16774360,emissive:16761962,emissiveIntensity:.5,roughness:.2}),o=new yt({color:789e3,roughness:.15,metalness:.2}),a=new yt({color:16771504,emissive:16758858,emissiveIntensity:2.4,roughness:.3}),l=qg.map((h,d)=>{const p=h.length,g=i[d],y=r[d],_=p*.74,f=.62,v=.3,S=(F,V,D)=>{F.add(n.brass,new In(1,.09,8,26).rotateY(Math.PI/2),{x:D,sy:Ti(h.high,V)*.96,sz:Ti(h.wide,V)*.96,sx:p*.16})},M=new Nt,E=new Nt,w=new Nt,m=new Nt,x=new Qt().add(g,Kf(h,f,1,f)),R=.82;for(const F of[-1,1]){const V={x:(R-f)*_,y:Ti(h.high,R)*.3,z:F*Ti(h.wide,R)*.86},D=p*(d===2?.06:.052);x.add(n.brass,new In(D,D*.3,8,18),V),x.add(s,new on(D*.96,14,10),{...V,sz:.6}),x.add(o,new on(D*.5,10,8),{x:V.x+D*.15,y:V.y,z:V.z+F*D*.45}),x.add(n.brass,new In(p*.075,p*.008,6,14,Math.PI),{x:(.7-f)*_,y:0,z:F*Ti(h.wide,.7)*.97,rz:Math.PI/2})}if(d===2){const F=new sl([new I(.1,.24,0),new I(.24,.44,0),new I(.44,.44,0),new I(.5,.33,0)]);x.add(n.brass,new Io(F,18,.012,7)),x.add(a,new on(.052,14,12),{x:.5,y:.27}),x.add(n.brass,new $t(.02,.045,.035,12),{x:.5,y:.325}),x.add(n.brass,new on(.17,16,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),{x:.16,y:-.07,sx:1.2,sz:.95})}x.build(M);const A=new Qt().add(g,Kf(h,v,f,.46));S(A,f,(f-.46)*_),S(A,v,(v-.46)*_);const C=Ti(h.high,.5);d===0&&A.add(y,$s([[.1,C*.7],[.03,C+.07],[-.08,C+.06],[-.09,C*.7]],.008)),d===1&&(A.add(y,$s([[.16,C*.8],[.02,C+.2],[-.2,C+.3],[-.13,C*.7]],.012)),A.add(y,$s([[.1,-C*.75],[0,-C-.12],[-.17,-C-.2],[-.12,-C*.65]],.012))),d===2&&A.add(y,$s([[-.06,C*.8],[-.1,C+.13],[-.24,C+.12],[-.24,C*.55]],.014)),A.build(E),new Qt().add(g,Kf(h,0,v,v)).build(w);const N=p*(d===1?.34:.27),B=new Qt().add(y,$s([[.03,.02],[-N*.55,N*.85],[-N,N*.95],[-N*.68,0],[-N,-N*.95],[-N*.55,-N*.85],[.03,-.02]],p*.012));B.add(n.brass,new $t(p*.022,p*.022,p*.1,10)),B.build(m);const P=$s([[.02,.01],[-.08*p*1.6,-.12*p*1.6],[-.2*p*1.6,-.13*p*1.6],[-.05*p,-.02]],p*.01);return{head:M,middle:E,rear:w,tail:m,side:P}}),u=new Qt;u.add(n.steel,new $t(.014,.014,.1,8),{y:.05});for(const h of[-1,1])u.add(n.steel,new In(.045,.014,8,16),{x:h*.05,y:.13});const c=new Nt;return u.build(c),{make(h){const d=l[h],p=qg[h],g=p.length*.74,y=new Nt,_=d.middle.clone(),f=d.head.clone(),v=d.rear.clone(),S=d.tail.clone();f.position.x=(.62-.46)*g,v.position.x=(.3-.46)*g,S.position.x=-.3*g,v.add(S),_.add(f,v),y.add(_);const M=[-1,1].map(w=>{const m=new rt(d.side,r[h]);return m.castShadow=!0,m.position.set(.12*g,-Ti(p.high,.55)*.3,w*Ti(p.wide,.55)*.92),_.add(m),m}),E=c.clone();return E.position.set(h===1?.12:.03,Ti(p.high,h===1?.62:.5)*.93,0),E.scale.setScalar(h===0?.62:h===1?.95:1.2),_.add(E),{group:y,pose(w,m,x){const R=.1+m*.26;f.rotation.y=Math.sin(w+1.4)*R*.45,v.rotation.y=Math.sin(w)*R,S.rotation.y=Math.sin(w-.9)*R*1.7,M[0].rotation.x=.7+Math.sin(w*.5)*.35*(.3+m),M[1].rotation.x=-.7-Math.sin(w*.5)*.35*(.3+m),E.rotation.y=x}}},setGlow(h){s.emissiveIntensity=.35+h*2.2,a.emissiveIntensity=1.6+h*2.6}}}const Zf=3.42,$g=-.96,Jf=.15;function Wr(n,e,t,i){const r=new om,s=Math.min(.09,e*Math.PI/n*.62),o=e-s;for(let c=0;c<n;c+=1){const h=c/n*Math.PI*2,d=Math.PI*2/n,p=[[o,0],[o,.22],[e,.36],[e,.66],[o,.8]];for(const[g,y]of p){const _=Math.cos(h+d*y)*g,f=Math.sin(h+d*y)*g;c===0&&y===0?r.moveTo(_,f):r.lineTo(_,f)}}r.closePath();const a=o*.84,l=o*.56;for(let c=0;c<i;c+=1){const h=c/i*Math.PI*2+.16,d=(c+1)/i*Math.PI*2-.16,p=new Fd;p.absarc(0,0,a,h,d,!1),p.absarc(0,0,l,d,h,!0),p.closePath(),r.holes.push(p)}const u=new Bc(r,{depth:t,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:10});return u.translate(0,0,-t/2),u}function wR(n,e,t){const i=kn.map(o=>Wr(o.teeth,o.radius,.09,o.teeth>18?6:4)),r=kn.map(o=>{const a=pR(n,o.id,o.enamel);return new yt({color:9211020,map:a,roughness:.7,metalness:0,bumpMap:a,bumpScale:.2,envMapIntensity:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.03})}),s=Wr(8,Jf,.09,0);return[-1,0,1].map(o=>{const a=o*ya,l=new Nt;l.position.set(a,Zf,$g),e.add(l);const u=new Qt;u.add(t.brass,new In(.74,.045,10,48),{z:-.2}),u.add(t.iron,new Zr(.73,48),{z:-.215});for(let E=0;E<8;E+=1){const w=E/8*Math.PI*2+.2;u.add(t.brass,new on(.026,8,6),{x:Math.cos(w)*.82,y:Math.sin(w)*.82,z:-.2})}u.build(l,!1,!0);const c=new Nt;l.add(c);const h=kn.map((E,w)=>{const m=new Nt,x=new rt(i[w],t.brass);x.castShadow=!0,x.receiveShadow=!0;const R=new rt(new $t(E.radius*.52,E.radius*.56,.07,32).rotateX(Math.PI/2),t.copper);R.position.z=.06;const A=new rt(new Zr(E.radius*.5,36),r[w]);return A.position.z=.097,m.add(x,R,A),c.add(m),{one:m,body:x,boss:R}}),d=new rt(s,t.steel);d.castShadow=!0,l.add(d);const p=new rt(new $t(.028,.028,1,10),t.oldBrass);p.castShadow=!0,l.add(p);let g=0,y=-1,_=0,f=o;const v=()=>h.forEach((E,w)=>{E.one.visible=w===g}),S=()=>{const E=kn[g].radius+Jf-.035;d.position.y=-E;const w=1.5-Zf;p.position.set(0,(-E+w)/2,-.03),p.scale.y=Math.max(.1,-E-w)};v(),S();const M={gear:g,world:new I(a,Zf,$g+.1),radius:()=>kn[g].radius,swap(){return y>=0?!1:(y=(g+1)%kn.length,M.gear=y,!0)},set(E){g=E,y=-1,_=0,M.gear=E,v(),S()},update(E,w){y>=0?(_=Math.min(1,_+E*4.2),_===1&&(g=y,y=-1,v(),S())):_>0&&(_=Math.max(0,_-E*3.4));const m=_*_*(3-2*_);c.position.z=-m*.26,c.scale.setScalar(1-m*.86);const x=kn[g];f+=w*(.6/x.radius);const R=h[g];R.body.rotation.z=f+m*3,R.boss.rotation.z=f,d.rotation.z=-f*(x.radius/Jf);const A=R.one.children[2];A.rotation.z+=(Math.sin(f*2)*.12-A.rotation.z)*Di(8,E)}};return M})}const ca=new I;function ui(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ca.copy(e),ca[i]=0,ca.normalize();const u=.5*o/(o+a),c=1-ca.angleTo(n)/l;return Math.sign(ca[t])===1?c*u:a/(o+a)+u+u*(1-c)}class Zt extends qn{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,u=new I,c=new I(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,y=new I,_=.5/o;for(let f=0,v=0;f<h.length;f+=3,v+=2)switch(l.fromArray(h,f),u.copy(l),u.x-=Math.sign(u.x)*_,u.y-=Math.sign(u.y)*_,u.z-=Math.sign(u.z)*_,u.normalize(),h[f+0]=c.x*Math.sign(l.x)+u.x*s,h[f+1]=c.y*Math.sign(l.y)+u.y*s,h[f+2]=c.z*Math.sign(l.z)+u.z*s,d[f+0]=u.x,d[f+1]=u.y,d[f+2]=u.z,Math.floor(f/g)){case 0:y.set(1,0,0),p[v+0]=ui(y,u,"z","y",s,i),p[v+1]=1-ui(y,u,"y","z",s,t);break;case 1:y.set(-1,0,0),p[v+0]=1-ui(y,u,"z","y",s,i),p[v+1]=1-ui(y,u,"y","z",s,t);break;case 2:y.set(0,1,0),p[v+0]=1-ui(y,u,"x","z",s,e),p[v+1]=ui(y,u,"z","x",s,i);break;case 3:y.set(0,-1,0),p[v+0]=1-ui(y,u,"x","z",s,e),p[v+1]=1-ui(y,u,"z","x",s,i);break;case 4:y.set(0,0,1),p[v+0]=1-ui(y,u,"x","y",s,e),p[v+1]=1-ui(y,u,"y","x",s,t);break;case 5:y.set(0,0,-1),p[v+0]=ui(y,u,"x","y",s,e),p[v+1]=1-ui(y,u,"y","x",s,t);break}}static fromJSON(e){return new Zt(e.width,e.height,e.depth,e.segments,e.radius)}}const du=.74,ER=1.52,ei={left:-2.8,right:2.8,low:1.52,high:4.42,z:1.24};function TR(n,e,t){const i=new Qt;i.add(t.mahogany,new Zt(6.2,1.08,2.9,3,.06),{y:.72}),i.add(t.brass,new Zt(6.42,.13,3.1,2,.05),{y:.17}),i.add(t.brass,new Zt(6.36,.12,3.02,2,.05),{y:1.31}),i.add(t.brass,new Zt(6.02,.14,2.7,2,.05),{y:1.42});for(const x of[-2.9,2.9])for(const R of[-1.3,1.3])i.add(t.brass,new on(.17,18,12),{x,y:.05,z:R,sy:.75});for(const x of[-3,3])i.add(t.brass,new Zt(.12,.98,.12,2,.03),{x,y:.74,z:1.4});for(let x=0;x<22;x+=1)i.add(t.oldBrass,new on(.024,8,6),{x:-3.05+x/21*6.1,y:1.31,z:1.515});i.build(e);const r=mR(n),s=new yt({map:r,bumpMap:r,bumpScale:1.2,metalness:.7,roughness:.36}),o=new rt(new Zt(.7,.36,.04,2,.015),s);o.position.set(-ya/2-.035,du,1.47),o.receiveShadow=!0,e.add(o);const a=new Nt;a.position.set(ya/2+.035,du,1.44),a.scale.setScalar(.8),e.add(a);const l=new Qt;l.add(t.iron,new Mn(.76,.42),{z:.015});for(const x of[-1,1])l.add(t.brass,new Zt(.86,.05,.24,2,.02),{y:x*.235,z:.06}),l.add(t.brass,new Zt(.05,.5,.24,2,.02),{x:x*.405,z:.06});for(let x=0;x<17;x+=1)l.add(t.steel,new qn(.028,.13-x*.003,.014),{x:-.31+x*.0385,y:.12+x*.0015,z:.2,rx:.35});l.build(a,!1,!0);const u=new Nt,c=new Qt;c.add(t.brass,new $t(.135,.135,.7,30).rotateZ(Math.PI/2));const h=Vo(12);for(let x=0;x<120;x+=1){const R=h()*Math.PI*2;c.add(t.steel,new qn(.012,.03,.012),{x:-.31+Math.floor(h()*17)*.0385,y:Math.cos(R)*.142,z:Math.sin(R)*.142,rx:R})}c.build(u,!1,!0),u.position.set(0,-.03,.09),a.add(u);const d=new Nt,p=new Qt;p.add(t.brass,new $t(.05,.05,.34,14).rotateX(Math.PI/2),{z:.17}),p.add(t.brass,new $t(.085,.085,.1,18).rotateX(Math.PI/2),{z:.33});for(const x of[-1,1])p.add(t.brass,new In(.135,.042,12,28),{x:x*.2,z:.34,sy:.92}),p.add(t.brass,new $t(.03,.045,.1,10).rotateZ(Math.PI/2),{x:x*.06,z:.34});p.build(d);const g=new yt({color:10235682,roughness:.4,metalness:.2,map:t.metal}),y=[-1,0,1].map((x,R)=>{const A=new Nt;A.position.set(x*ya,du,1.45),e.add(A);const C=R===or?1.1:.95,N=dR(n,R===or),B=new Qt;B.add(t.brass,new In(.46*C,.045,12,48),{z:.03}),B.add(t.brass,new $t(.47*C,.49*C,.05,40).rotateX(Math.PI/2),{z:0}),B.add(new yt({map:N,roughness:.4,metalness:.02,bumpMap:N,bumpScale:.2}),new Zr(.45*C,44),{z:.03}),B.add(t.brass,new $t(.12,.14,.06,24).rotateX(Math.PI/2),{z:.055}),B.build(A);const P=new rt(new nm(.03,.3,4).rotateZ(-Math.PI/2).translate(.27*C,0,0),g);P.position.z=.05,A.add(P);const F=d.clone();return F.scale.set(C,C,.8),F.position.z=.04,A.add(F),{needle:P,key:F,shown:0,turn:x*.5+.35,pull:0}}),_=new Qt;for(const x of[-2.85,2.85])for(const R of[-1.24,1.24])_.add(t.brass,new Zt(.13,3.1,.13,2,.03),{x,y:2.98,z:R}),_.add(t.brass,new on(.1,16,12),{x,y:4.72,z:R}),_.add(t.brass,new $t(.045,.08,.08,14),{x,y:4.62,z:R});for(const x of[-1.24,1.24])_.add(t.brass,new Zt(5.86,.14,.15,2,.04),{y:4.52,z:x});for(const x of[-2.85,2.85])_.add(t.brass,new Zt(.15,.14,2.5,2,.04),{x,y:4.52});for(let x=0;x<15;x+=1)_.add(t.oldBrass,new on(.02,8,6),{x:-2.6+x/14*5.2,y:4.52,z:1.32});_.build(e);const f=new yt({color:2906712,map:t.metal,bumpMap:t.metal,bumpScale:1,metalness:.45,roughness:.6}),v=new rt(new qn(5.7,3,.05),f);v.position.set(0,2.95,-1.2),v.receiveShadow=!0,e.add(v);const S=[{x:-.92,y:2.52,r:.5,n:30,way:.32,m:t.oldBrass},{x:.92,y:2.4,r:.56,n:34,way:-.28,m:t.oldBrass},{x:-.9,y:3.98,r:.3,n:18,way:-.55,m:t.copper},{x:.9,y:3.95,r:.33,n:20,way:.5,m:t.copper},{x:.02,y:2.3,r:.4,n:24,way:.42,m:t.oldBrass}].map(x=>{const R=new rt(Wr(x.n,x.r,.05,x.r>.35?5:4),x.m);return R.position.set(x.x,x.y,-1.12),R.castShadow=!0,R.receiveShadow=!0,e.add(R),{mesh:R,way:x.way}}),M=new Do({color:13626082,roughness:.03,metalness:0,transparent:!0,opacity:.05,depthWrite:!1,side:Sn,specularIntensity:0}),E=(x,R,A,C)=>{const N=new rt(new Mn(x,2.98),M);N.position.set(R,2.98,A),N.rotation.y=C,N.renderOrder=5,e.add(N)};E(5.6,0,ei.z,0),E(2.4,-2.85,0,Math.PI/2),E(2.4,2.85,0,Math.PI/2);const w=new rt(new Mn(5.6,2.95),new Ts({map:hR(n),transparent:!0,opacity:.16,depthWrite:!1,blending:$r}));w.position.set(0,2.98,ei.z+.01),w.renderOrder=6,e.add(w);let m=0;return{keys:y.map((x,R)=>({world:new I((R-1)*ya,du,ER+.2),wind(A){x.turn-=A,x.pull=1}})),update(x,R,A,C){m+=x,y.forEach((N,B)=>{N.shown+=(R[B]-N.shown)*Di(9,x),N.pull=Math.max(0,N.pull-x*5),N.turn+=A[B]*x*.22;const P=A[B]>.02&&A[B]<.6?Math.sin(m*23)*.012:0;N.needle.rotation.z=-(Zs+Sa*N.shown)+P,N.key.rotation.z=N.turn,N.key.position.z=.04+N.pull*.03});for(const N of S)N.mesh.rotation.z+=N.way*A[or]*x;u.rotation.x=C}}}const pu={kind:"none",index:0,world:new I,radius:0},mu="system-ui, -apple-system, Segoe UI, sans-serif";function AR(n,e){const t={kind:"glass",index:0,world:new I(.9,2.2,ei.z),radius:.4},i=[...e,t],r=new I,s=new I,o=new I;let a=0,l=0,u=pu,c=0,h=-1,d=0,p=0,g=0,y=16,_=!0,f=0,v=!1;const S=(E,w)=>{r.copy(E.world).project(w)};return{get on(){return u},touch:o,get slipped(){return v},get x(){return a},get y(){return l},reset(E){c=E,h=E,a=0,l=0,u=pu,_=!0},hop(E){const w=u.kind==="none"?c:i.indexOf(u);for(let m=1;m<=i.length;m+=1){const x=(Math.max(0,w)+m)%i.length;if(S(i[x],E),Math.abs(r.x)<1.7&&Math.abs(r.y)<.98){c=x,h=x;return}}},press(){d=1},update(E,w,m,x,R){const A=Math.max(1,x.width),C=Math.max(1,x.height),N=w.device==="touch"?1.7/.006:w.device==="gamepad"?.36*Math.min(A,1100):1/.0024,B=Math.min(A,C*1.5,1100)*.62;let P=w.look.x*N+w.move.x*B*E,F=-w.look.y*N-w.move.y*B*E;const V=Math.abs(P)+Math.abs(F)>.01;if(f=R?f*Math.exp(-E*2.5)+Math.hypot(P,F):0,v=f>44,R&&(P=0,F=0),V&&!R&&(h=-1),h>=0){S(i[h],m);const q=Di(14,E);a+=(r.x-a)*q,l+=(r.y-l)*q,Math.hypot(r.x-a,r.y-l)<.004&&(h=-1)}if(a=_s(a+P*2/A,-.97,.97),l=_s(l-F*2/C,-.95,.95),!R){let q=pu,me=1;const Ie=C/(2*Math.tan(m.fov*Math.PI/360));for(const de of e){S(de,m);const ve=(r.x-a)*A/2,_e=(r.y-l)*C/2,xe=de.radius*Ie/m.position.distanceTo(de.world),oe=Math.hypot(ve,_e)/(Math.max(xe,de.kind==="lamp"?24:18)*(de.kind==="gear"?.95:1.2));oe<me&&(me=oe,q=de)}s.set(a,l,.5).unproject(m).sub(m.position).normalize();const Q=(ei.z-m.position.z)/s.z;o.copy(m.position).addScaledVector(s,Q),q===pu&&o.x>ei.left&&o.x<ei.right&&o.y>ei.low&&o.y<ei.high&&(q=t),u=q,h<0&&u.kind!=="none"&&(c=i.indexOf(u))}let D=(a+1)/2*A,W=(1-l)/2*C,k=15;u.kind!=="none"&&u.kind!=="glass"&&(S(u,m),D=(r.x+1)/2*A,W=(1-r.y)/2*C,k=Math.max(16,u.radius*C/(2*Math.tan(m.fov*Math.PI/360))/m.position.distanceTo(u.world)*1.12));const X=_?1:Di(u.kind==="glass"||u.kind==="none"?40:18,E);_=!1,p+=(D-p)*X,g+=(W-g)*X,y+=(k-y)*Di(16,E),d=Math.max(0,d-E*4)},clear(){const E=n.hud.canvas.getContext("2d");E&&E.clearRect(0,0,n.hud.canvas.width,n.hud.canvas.height)},draw(E,w){const m=n.hud.canvas.getContext("2d");if(!m)return;const x=E.width,R=E.height;m.clearRect(0,0,n.hud.canvas.width,n.hud.canvas.height),m.save();const A=E.shape==="wide"?{left:10+E.inset.left,top:E.free.top+4,right:x-10-E.inset.right,bottom:R-E.inset.bottom-10}:{left:E.free.left+6,top:E.free.top+4,right:E.free.right-6,bottom:E.free.bottom-4},C=y*(1-d*.14);if(m.lineCap="round",m.strokeStyle="rgba(20, 12, 4, 0.6)",m.lineWidth=5.5,m.beginPath(),m.arc(p,g,C,0,Math.PI*2),m.stroke(),m.strokeStyle=w.fill===null?"#fff2d0":"rgba(255, 242, 208, 0.45)",m.lineWidth=2.5,m.stroke(),w.fill!==null&&w.fill>0&&(m.strokeStyle=w.tone,m.lineWidth=5,m.beginPath(),m.arc(p,g,C,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,w.fill)),m.stroke()),m.fillStyle="rgba(20, 12, 4, 0.6)",m.beginPath(),m.arc((a+1)/2*x,(1-l)/2*R,5,0,Math.PI*2),m.fill(),m.fillStyle="#fff2d0",m.beginPath(),m.arc((a+1)/2*x,(1-l)/2*R,3,0,Math.PI*2),m.fill(),w.title&&A.right-A.left>80){m.font=`700 15px ${mu}`;const N=m.measureText(w.title).width;m.font=`500 13px ${mu}`;const B=w.hint?m.measureText(w.hint).width:0,P=Math.min(A.right-A.left,Math.max(N,B)+24),F=w.hint?46:28;let V=g-C-F-10;V<A.top&&(V=g+C+10),V+F>A.bottom&&(V=Math.max(A.top,A.bottom-F));const D=_s(p-P/2,A.left,Math.max(A.left,A.right-P)),W=k=>k!==null&&D<k.right+4&&D+P>k.left-4&&V<k.bottom+4&&V+F>k.top-4;if(W(E.actions)||W(E.meters)||W(E.pause)){m.restore();return}m.fillStyle="rgba(28, 19, 11, 0.86)",m.beginPath(),m.roundRect(D,V,P,F,8),m.fill(),m.textAlign="center",m.textBaseline="middle",m.fillStyle="#fff2d0",m.font=`700 15px ${mu}`,m.fillText(w.title,D+P/2,V+(w.hint?15:14),P-16),w.hint&&(m.fillStyle="#e8d3a4",m.font=`500 13px ${mu}`,m.fillText(w.hint,D+P/2,V+32,P-16))}m.restore()}}}const Ht=new I(.55,5.4,.35);function bR(n,e,t){const i=yy(n,3,"#6e3f22","#26110a",2.4,6.5),r=new rt(new Zt(24,.4,38,3,.1),new yt({map:i,bumpMap:i,bumpScale:.7,roughness:.56,metalness:.04}));r.position.set(0,-.28,14.9),r.receiveShadow=!0,e.add(r);const s=cR(n),o=new rt(new Mn(34,20),new yt({map:s,bumpMap:s,bumpScale:.5,roughness:.85}));o.position.set(0,7,-4.2),o.receiveShadow=!0,e.add(o);const a=oe=>new yt({map:oe,bumpMap:oe,bumpScale:.15,roughness:.9}),l=new Qt;l.add(t.mahogany,new Zt(2.9,2.3,.12,2,.04),{x:-5.1,y:4.5,z:-4.1}),l.add(a(Yg(n,"#23415c","#dfe9ee")),new Mn(2.5,1.9),{x:-5.1,y:4.5,z:-4.03}),l.add(t.mahogany,new Zt(4.6,.14,.8,2,.03),{x:5.6,y:3.2,z:-3.8});const u=[5909026,2768952,6967856,2897232,4858936].map(oe=>new yt({color:oe,map:t.metal,bumpMap:t.metal,bumpScale:.3,roughness:.72,metalness:.02})),c=new yt({color:14273190,map:t.ribs,roughness:.95});for(let oe=0;oe<12;oe+=1){const Fe=1.05+oe*37%10*.045,le=.2+oe*17%7*.022,Re=3.6+oe*.29;l.add(u[oe%5],new Zt(le,Fe,.6,2,.025),{x:Re,y:3.27+Fe/2,z:-3.75,rz:oe===11?.2:0}),l.add(t.brass,new qn(le*.94,.025,.02),{x:Re,y:3.27+Fe*.8,z:-3.445,rz:oe===11?.2:0})}const h=[[2,.34,.12,0],[1.8,.28,-.1,1],[1.6,.36,.2,3]];let d=-.08;for(const[oe,Fe,le,Re]of h)l.add(u[Re],new Zt(oe,Fe,1.35,2,.04),{x:-4.9,y:d+Fe/2,z:-.7,ry:le}),l.add(c,new qn(oe*.97,Fe*.72,1.38),{x:-4.87,y:d+Fe/2,z:-.7,ry:le}),d+=Fe;l.add(u[1],new Zt(1.9,.05,1.35,2,.02),{x:4.5,y:-.05,z:3,ry:-.3}),l.add(a(Yg(n,"#e6d8b4","#3a2a1c")),new Mn(1.75,1.22).rotateX(-Math.PI/2),{x:4.5,y:-.018,z:3,ry:-.3});const p=new yt({color:13142314,map:t.ribs,roughness:.55});l.add(p,new $t(.035,.035,1.1,6).rotateZ(Math.PI/2),{x:4.4,y:.02,z:3.1,ry:.5}),l.add(t.steel,new $t(.03,.03,.9,10).rotateZ(Math.PI/2),{x:-3.35,y:-.04,z:2.45,ry:-.35}),l.add(u[0],new tm(.085,.42,6,14).rotateZ(Math.PI/2),{x:-4,y:.01,z:2.21,ry:-.35}),l.add(t.brass,Wr(16,.3,.07,5).rotateX(-Math.PI/2),{x:1.9,y:-.04,z:2.75}),l.add(t.copper,Wr(12,.2,.07,0).rotateX(-Math.PI/2),{x:1.42,y:-.04,z:2.5}),l.add(t.steel,Wr(20,.24,.05,4).rotateX(-Math.PI/2+.2),{x:2.05,y:.05,z:2.45});const g=new fs([[0,0],[.42,0],[.44,.06],[.42,.34],[.26,.52],[.1,.62],[.08,.72],[.05,.75],[.02,1.3],[0,1.3]].map(([oe,Fe])=>new fe(oe,Fe)),32);l.add(t.copper,g,{x:4.7,y:-.08,z:-.4,rz:.03}),l.add(t.brass,new In(.2,.03,8,22,Math.PI*1.2),{x:5.16,y:.24,z:-.4,rz:-1.8});const y=new Do({color:15327954,roughness:.2,clearcoat:.8,map:t.metal,side:Sn}),_=new fs([[0,.03],[.2,.03],[.24,.07],[.36,.3],[.41,.52],[.385,.52],[.33,.3],[.2,.1],[0,.08]].map(([oe,Fe])=>new fe(oe,Fe)),36),f=new fs([[0,0],[.3,0],[.62,.09],[.6,.11],[.3,.04],[0,.04]].map(([oe,Fe])=>new fe(oe,Fe)),40);l.add(y,f,{x:4.85,y:-.08,z:1.2}),l.add(y,_,{x:4.85,y:-.04,z:1.2}),l.add(y,new In(.14,.03,8,20,Math.PI*1.1),{x:5.22,y:.26,z:1.2,rz:-1.75}),l.add(new yt({color:7025682,roughness:.08,metalness:.1}),new Zr(.37,32).rotateX(-Math.PI/2),{x:4.85,y:.38,z:1.2}),l.build(e);const v=new Qt;v.add(t.brass,new fs([[0,0],[.62,0],[.62,.06],[.5,.14],[.16,.2],[.09,.32],[0,.32]].map(([oe,Fe])=>new fe(oe,Fe)),40),{x:3.75,y:-.08,z:-1.6});const S=new sl([new I(3.75,.1,-1.6),new I(3.78,2.6,-1.6),new I(3.6,5.2,-1.5),new I(2.4,6.7,-.8),new I(1.1,6.75,.1),new I(Ht.x,6.3,Ht.z)]);v.add(t.brass,new Io(S,80,.07,14));for(const oe of[.42,.74]){const Fe=S.getPoint(oe);v.add(t.brass,new on(.13,18,14),{x:Fe.x,y:Fe.y,z:Fe.z})}v.add(t.brass,new $t(.13,.2,.24,24),{x:Ht.x,y:6.3,z:Ht.z});const M=[[.16,.68],[.3,.64],[.62,.46],[.95,.12],[1.02,-.08]].map(([oe,Fe])=>new fe(oe,Fe)),E=new Do({color:2059080,roughness:.14,clearcoat:1,metalness:0,emissive:3116888,emissiveIntensity:.45,map:t.metal,side:qr}),w=new yt({color:16773584,emissive:16762486,emissiveIntensity:1.2,side:wn});v.add(t.brass,new In(1.02,.03,10,64).rotateX(Math.PI/2),{x:Ht.x,y:Ht.y-.08,z:Ht.z}),v.build(e,!1,!0);const m=new fs([...M].reverse(),56);for(const oe of[E,w]){const Fe=new rt(m,oe);Fe.position.copy(Ht),e.add(Fe)}const x=new yt({color:16774102,emissive:16765066,emissiveIntensity:5}),R=new rt(new on(.17,18,14),x);R.position.set(Ht.x,Ht.y+.12,Ht.z),e.add(R);const A=new Nt,C=new Qt;for(let oe=0;oe<9;oe+=1)C.add(t.brass,new on(.02,8,6),{y:-oe*.048});C.add(t.brass,new on(.07,16,12),{y:-.47,sy:1.25}),C.build(A,!1,!1),A.position.set(Ht.x+.78,Ht.y-.08,Ht.z+.62),e.add(A);const N=new Zw(16766624,80,22,.98,.55,1.7);N.position.set(Ht.x,Ht.y+.55,Ht.z+.35),N.target.position.set(0,1.2,.3),N.castShadow=!0;const B=n.quality==="high"?2048:1024;N.shadow.mapSize.set(B,B),N.shadow.bias=-6e-4,N.shadow.normalBias=.02,N.shadow.camera.near=.6,N.shadow.camera.far=14,e.add(N,N.target);const P=new yg(16763024,90,30,1.6);P.position.set(-2,5,8.5),e.add(P);const F=new kd(9418464,.55);F.position.set(-8,6,5),e.add(F);const V=new ay(9413304,3810324,.35);e.add(V);const D=new yg(5820612,0,6,1.5);D.position.set(0,3.9,.75),e.add(D);const W=Sy(n),k=new sw(new Vx({map:W,color:16760944,transparent:!0,opacity:.22,depthWrite:!1,blending:$r}));k.position.set(Ht.x,Ht.y-.1,Ht.z+.4),k.scale.set(4.2,2.6,1),e.add(k);const X=n.quality==="low"?40:110,q=new Float32Array(X*3);for(let oe=0;oe<X;oe+=1)q[oe*3]=(Math.random()-.5)*9,q[oe*3+1]=Math.random()*5.5,q[oe*3+2]=1.7+Math.random()*2.2;const me=new Bt,Ie=new Ni(q,3);me.setAttribute("position",Ie);const Q=new qx({map:W,color:16767392,size:.045,transparent:!0,opacity:.5,depthWrite:!1,blending:$r});e.add(new uw(me,Q));let de=0,ve=1,_e=0;const xe={lit:!0,get level(){return ve},pull:new I(A.position.x,A.position.y-.42,A.position.z),tug(){_e=1},update(oe){de+=oe,ve+=((xe.lit?1:0)-ve)*Di(xe.lit?9:5,oe),N.intensity=.4+80*ve,P.intensity=3+84*ve,F.intensity=.55+(1-ve)*.5,D.intensity=(1-ve)*11,x.emissiveIntensity=.05+5*ve,w.emissiveIntensity=.02+1.2*ve,E.emissiveIntensity=.02+.43*ve,k.material.opacity=.22*ve,Q.opacity=.04+.46*ve,e.environmentIntensity=.16+.42*ve,_e=Math.max(0,_e-oe*.9),A.rotation.z=Math.sin(de*9)*_e*.16+Math.sin(de*1.1)*.01,A.position.y=Ht.y-.08-Math.max(0,_e-.8)*.5;for(let Fe=0;Fe<X;Fe+=1){const le=Fe*3;q[le]+=Math.sin(de*.3+Fe)*oe*.05,q[le+1]-=oe*(.02+Fe%5*.006),q[le+1]<0&&(q[le+1]=5.5)}Ie.needsUpdate=!0}};return xe}const Kg=new I(1,0,0),Zg=new I(0,1,0);function Jg(n,e,t,i){return n==="ring"?i.set(Math.cos(e)*1.72*t,Math.sin(e)*-.5*(.4+t*.6),Math.sin(e)*.66*(.35+t*.65)):n==="eight"?i.set(Math.sin(e)*2*(.3+t*.7),Math.sin(e*2)*.62*(.4+t*.6),Math.cos(e)*.42):n==="quick"?i.set(Math.sin(e)*2.15,Math.sin(e*3)*.1,Math.cos(e)*.6):n==="tumble"?i.set(-Math.sin(e)*2,Math.sin(e*2+1)*.16,Math.cos(e)*.5):i.set(Math.sin(e)*2.05,Math.sin(e*2+.6)*.2,Math.cos(e)*.52)}const Qg=n=>n==="ring"||n==="eight";function RR(n,e){const t=Vo(404),i=[];Lt.forEach((y,_)=>{for(let f=0;f<y.count;f+=1){const v=e.make(_);n.add(v.group);const S=_===0?-2.1+f*.68+t()*.2:_===1?-1.35+f*1.3:f===0?-1.9:1.85,M=[.1,.2,.24][_],E=.92+t()*.18;v.group.scale.setScalar(E),i.push({shoal:_,slot:f,model:v,size:E,at:new I,speed:new I,fright:0,wave:t()*6,key:t()*6,roll:0,rest:new I(S,zt.floor+M,_===0?.55+t()*.4:_===1?.05+t()*.3:.2),lean:(t()<.5?-1:1)*(.7+t()*.4),offset:new I(0,(t()-.5)*(_===0?.42:.2),(t()-.5)*(_===0?.5:.24))})}});const r=Lt.map(()=>0);let s=0;const o=new I,a=new I,l=new I,u=new I,c=new I,h=new I,d=new pt,p=new vr,g=new vr;return{swimmers:i,inStep:()=>s,reset(){r.forEach((y,_)=>{r[_]=_*1.9});for(const y of i)y.at.copy(y.rest),y.speed.set(0,0,0),y.fright=0,y.roll=0,y.model.group.quaternion.setFromAxisAngle(Zg,y.slot%2===0?.3:Math.PI-.4)},scatter(y,_){let f=0;for(const v of i){l.copy(v.at).sub(y);const S=l.length(),M=_s(1.25-S/3.4,.16,1)*_;M>.4&&(f+=1),l.y=l.y*.8+(Math.random()-.4)*.5,l.z=Math.min(l.z,.2)-.1+(Math.random()-.5)*.5,l.x+=(Math.random()-.5)*.5,l.normalize().multiplyScalar(5.4*M),v.speed.add(l),v.fright=Math.max(v.fright,M)}return f},update(y,_,f){const v=Lt.map((w,m)=>m);s=0;for(let w=0;w<Lt.length;w+=1)if(!(_[w]<=.05)){for(let m=0;m<w;m+=1)if(_[m]>.05&&f[m]===f[w]){v[w]=v[m];break}}const S=Lt.map((w,m)=>Lt.reduce((x,R,A)=>v[A]===m?x+R.count:x,0)),M=Lt.map((w,m)=>v.filter(x=>x===v[m]).length>1);s=M.filter(Boolean).length;const E=Lt.map(()=>0);Lt.forEach((w,m)=>{if(v[m]!==m)return;let x=0,R=0;v.forEach((A,C)=>{A===m&&(x+=_[C],R+=1)}),r[m]+=kn[f[m]].pace*(x/Math.max(1,R))*y}),Lt.forEach((w,m)=>{v[m]!==m&&(r[m]=r[v[m]])});for(const w of i){const m=Lt[w.shoal],x=kn[f[w.shoal]],R=_[w.shoal],A=M[w.shoal],C=v[w.shoal],N=E[C];E[C]+=1;const B=S[C],P=A?1.12:m.reach,F=Qg(x.id)?Math.PI*2/B:A?.3:w.shoal===0?.17:.42,V=r[w.shoal]-N*F,D=R>.03;if(w.fright=Math.max(0,w.fright-y/1.5),D){Jg(x.id,V,P,o),Jg(x.id,V+.03,P,a).sub(o).multiplyScalar(x.pace*R/.03);const _e=Qg(x.id)?.3:1;o.addScaledVector(w.offset,_e),o.y+=A?2.95:x.id==="tumble"?m.homeY+.25:m.homeY,o.z+=.18,o.y-=(1-Math.min(1,R*1.35))*(o.y-zt.low)*.55}else o.copy(w.rest),a.set(0,0,0);const W=(1-w.fright)*(1-w.fright),k=D?7*W:1.1*W,X=D?4.6*W+1.1:2.4;l.copy(o).sub(w.at).multiplyScalar(k),l.addScaledVector(a,X*(D?1:0)).addScaledVector(w.speed,-X);for(const _e of i){if(_e===w)continue;c.copy(w.at).sub(_e.at);const xe=w.shoal===0&&_e.shoal===0?.24:.52,oe=c.length();oe<xe&&oe>.001&&l.addScaledVector(c,(xe-oe)/oe*14)}const q=l.length();q>16&&l.multiplyScalar(16/q),w.speed.addScaledVector(l,y),w.at.addScaledVector(w.speed,y);const me=D?zt.low:w.rest.y;w.at.x>zt.x?(w.at.x=zt.x,w.speed.x*=-.4):w.at.x<-2.45&&(w.at.x=-2.45,w.speed.x*=-.4),w.at.y>zt.high?(w.at.y=zt.high,w.speed.y*=-.3):w.at.y<me&&(w.at.y+=(me-w.at.y)*Di(5,y),w.speed.y<0&&(w.speed.y*=.8)),w.at.z>zt.front?(w.at.z=zt.front,w.speed.z*=-.4):w.at.z<zt.back&&(w.at.z=zt.back,w.speed.z*=-.4);const Ie=w.speed.length();u.copy(w.speed),u.y*=.6;const Q=w.model.group;(Ie<.12||!D)&&(u.copy(Kg).applyQuaternion(Q.quaternion),u.y*=D?1:.6),u.normalize();const de=D?x.id==="tumble"?Math.PI:0:w.lean;w.roll+=(de-w.roll)*Di(D?2.6:1.4,y),c.crossVectors(u,Zg),c.lengthSq()<.001&&c.set(0,0,1),c.normalize(),h.crossVectors(c,u),d.makeBasis(u,h,c),p.setFromRotationMatrix(d).multiply(g.setFromAxisAngle(Kg,w.roll)),Q.quaternion.slerp(p,Di(7+w.fright*8,y)),Q.position.copy(w.at);const ve=D?_s(Ie/2.2+w.fright*.8,.12,1.3):w.fright*.5;w.wave+=y*(D?3+ve*17:w.fright*14),w.key+=y*R*(D?2.6+ve*3:0),w.model.pose(w.wave,ve,w.key)}}}}const Fo=6,et=null,My=[[7,et,12,et,11,9],[7,et,4,et,et,et],[5,et,9,et,7,5],[4,et,2,et,et,et],[7,et,12,et,14,12],[16,et,12,et,et,11],[14,et,11,et,9,6],[7,et,et,et,et,et],[16,et,16,17,16,14],[12,et,9,et,et,et],[14,et,14,16,14,12],[11,et,6,et,et,et],[9,et,12,et,11,9],[7,et,4,et,7,4],[5,4,2,et,-1,et],[0,et,et,et,2,4]],CR=[[0,4,7],[0,4,7],[5,9,12],[7,11,14],[0,4,7],[-3,0,4],[-5,-1,2],[0,4,7],[-3,0,4],[5,9,12],[-5,-1,2],[-1,2,6],[5,9,12],[0,4,7],[-5,-1,2],[0,4,7]],xo=My.length*Fo;function PR(n,e){const t=e?xo-1-n%xo:n%xo;return My[Math.floor(t/Fo)][t%Fo]}function LR(n,e){const t=e?xo-1-n%xo:n%xo;return CR[Math.floor(t/Fo)]}const ir=n=>392*Math.pow(2,n/12);function IR(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const r=Math.floor(e.sampleRate*1.9),s=e.createBuffer(2,r,e.sampleRate);for(let m=0;m<2;m+=1){const x=s.getChannelData(m);for(let R=0;R<r;R+=1)x[R]=(Math.random()*2-1)*Math.pow(1-R/r,3.6)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.3,o.connect(a).connect(t);const l=e.createGain();l.gain.value=0,l.connect(i),l.connect(o);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=u.getChannelData(0);for(let m=0;m<c.length;m+=1)c[m]=Math.random()*2-1;const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=260;const d=e.createGain();d.gain.value=0;const p=e.createBufferSource();p.buffer=u,p.loop=!0,p.connect(h).connect(d).connect(i),p.start();const g=(m,x,R,A)=>{const C=ir(m),N=[[1,1,A],[2.01,.16,A*.55],[5.4,.2,.09],[8.9,.06,.04]];for(const[B,P,F]of N){if(C*B>15e3)continue;const V=e.createOscillator(),D=e.createGain();V.frequency.value=C*B,D.gain.setValueAtTime(1e-4,x),D.gain.exponentialRampToValueAtTime(R*P,x+.003),D.gain.exponentialRampToValueAtTime(1e-4,x+F),V.connect(D).connect(l),V.start(x),V.stop(x+F+.03)}},y=(m,x,R,A,C,N,B=.4)=>{const P=e.currentTime+A,F=e.createOscillator(),V=e.createGain();if(F.type=m,F.frequency.setValueAtTime(x,P),R!==x&&F.frequency.exponentialRampToValueAtTime(Math.max(20,R),P+C),V.gain.setValueAtTime(1e-4,P),V.gain.exponentialRampToValueAtTime(N,P+.004),V.gain.exponentialRampToValueAtTime(1e-4,P+C),F.connect(V).connect(i),B>0){const D=e.createGain();D.gain.value=B,V.connect(D).connect(o)}F.start(P),F.stop(P+C+.03)},_=(m,x,R,A,C,N,B=1)=>{const P=e.currentTime+A,F=e.createBufferSource();F.buffer=u;const V=e.createBiquadFilter();V.type=m,V.Q.value=B,V.frequency.setValueAtTime(x,P),R!==x&&V.frequency.exponentialRampToValueAtTime(R,P+C);const D=e.createGain();D.gain.setValueAtTime(1e-4,P),D.gain.exponentialRampToValueAtTime(N,P+.004),D.gain.exponentialRampToValueAtTime(1e-4,P+C),F.connect(V).connect(D).connect(i),D.connect(o),F.start(P,Math.random()*1.5),F.stop(P+C+.03)};let f=0,v=0,S=0,M=!1,E=1,w=0;return{barrel:()=>w,update(m,x){const R=e.currentTime,A=x.drives[1],C=Math.max(x.drives[0],A,x.drives[2]);l.gain.setTargetAtTime(.5*x.level,R,.2),d.gain.setTargetAtTime((.035+C*.05)*x.level,R,.5),h.frequency.setTargetAtTime(230+Math.sin(R*.7)*60+C*80,R,.4);const N=A>.015?.2/(A*(x.fast?1.45:1)):0;if(N>0)for(w-=m/N*(Math.PI*2/(Fo*8))*(x.backward?-1:1),v<R-.4&&(v=R+.05);v<R+.1;){const B=PR(f,x.backward),P=LR(f,x.backward),F=f%Fo,V=(1-Math.min(1,A))*(Math.random()-.5)*.25*N,D=Math.max(R,v+V);B!==null&&g(B+12,D,.17,1.9),(F===2||F===4)&&(g(P[1],D,.045,1.2),g(P[2],D,.04,1.2)),F===0&&g(P[0]-12,D,x.drives[2]>.1?.13:.05,2.4),F===3&&x.drives[2]>.1&&g(P[2]-12,D,.07,1.8),x.drives[0]>.1&&g(P[f*2%3]+24,D,.026,.7),f+=1,v+=Math.min(1.4,N)}if(C>.02&&(S-=m*(.4+C),S<=0&&(S=.5,M=!M,_("bandpass",M?2300:1700,M?2300:1700,0,.03,.05*x.level,6)),E-=m*(.3+A),E<=0)){E=.5+Math.random()*1.8;const B=380+Math.random()*420;for(let P=0;P<1+Math.floor(Math.random()*3);P+=1)y("sine",B*(1+P*.14),B*(1.7+P*.14),P*.07,.07,.022*x.level,.3)}},click(m){_("bandpass",1900+m*1900,1500+m*1500,0,.04,.34,3),y("triangle",210+m*190,130+m*120,0,.05,.12,.15)},play(m,x=1){if(m==="glass"){y("sine",1180,1130,0,.42,.16*x,.5),y("sine",2790,2740,0,.16,.07*x,.4),y("triangle",190,90,0,.12,.3*x,.2),_("bandpass",420,1500,.03,.42,.16*x,.9);for(let R=0;R<6;R+=1)y("sine",420+Math.random()*500,900+Math.random()*600,.08+R*.055,.06,.035*x,.3)}else if(m==="swap"){_("bandpass",900,380,0,.16,.3,1.4),y("square",120,70,0,.07,.07,.2);for(let R=0;R<4;R+=1)_("bandpass",2600,2200,.05+R*.045,.025,.14,5)}else if(m==="seat")y("triangle",330,160,0,.12,.26,.4),y("sine",1560,1540,0,.32,.05,.5),_("lowpass",1200,300,0,.08,.3);else if(m==="full")y("triangle",260,130,0,.1,.24,.3),y("sine",ir(24),ir(24),.02,.9,.09,.8),y("sine",ir(31),ir(31),.12,1.1,.07,.8);else if(m==="lampOn"||m==="lampOff"){const R=m==="lampOn"?2100:1500;_("bandpass",R,R,0,.03,.4,3),_("bandpass",R*.7,R*.7,.07,.03,.3,3),y("sine",900,860,.02,.3,.02,.5)}else m==="wood"?(y("triangle",150,80,0,.09,.24,.3),_("lowpass",700,250,0,.05,.22)):m==="stop"?(y("triangle",240,90,0,.2,.12,.5),_("bandpass",1300,500,0,.12,.12,3)):m==="hop"?_("bandpass",2400,2400,0,.018,.09,4):m==="step"?[0,4,7,12].forEach((R,A)=>y("sine",ir(R+12),ir(R+12),A*.09,1.2,.06,.9)):[12,7,4,0].forEach((R,A)=>y("sine",ir(R),ir(R),A*.24,1.8,.09,.9))}}}const NR={left:-3.2,right:3.2,low:-.05,high:5.75},DR={left:-2.75,right:2.75,low:1.5,high:4.6},UR={left:-1.7,right:1.7,low:1.5,high:4.6},FR=1.05,jg=34,gu=.115,OR=.7;function zR(n){const e=new Hn(jg,1.7777777777777777,.3,80);e.rotation.order="YXZ";const t=new I(0,3,14),i=new I(0,3,14);let r=0,s=-gu,o=0,a=0,l=!1,u=0,c=0;return{camera:e,distance:()=>i.z,snap(){l=!1},nudge(h){n.reducedMotion||(u=Math.max(u,h))},update(h,d,p,g,y){c+=h;const _=Math.max(1,d.width),f=Math.max(1,d.height),v=p==="close"&&d.shape==="upright",S=v?UR:p==="close"?DR:NR;let M=0,E=_,w=0,m=f;p==="title"?_>f?M=Math.min(_*.52,540):f>640&&(w=10,m=Math.max(150,f/2-226)):d.shape==="wide"?(w=8,m=d.say?Math.max(f*.7,d.say.bottom-20):f-80,d.actions&&(_>f?E=Math.max(_*.7,d.actions.left):m=Math.min(m,d.actions.top-8))):(M=d.free.left+4,E=d.free.right-4,w=d.free.top+4,m=d.shape==="upright"?Math.max(d.free.bottom,f*.6):d.meters?d.meters.top-2:f-d.inset.bottom-6,m-w<90&&(w=0,m=f));const R=Math.max((S.right-S.left)/Math.max(40,E-M),(S.high-S.low)/Math.max(40,m-w))*f/(2*Math.tan(jg*Math.PI/360)),A=(M+E)/2-_/2,C=(w+m)/2-f/2,N=(S.left+S.right)/2,B=(S.low+S.high)/2;t.set(N,B+Math.sin(gu)*R,OR+Math.cos(gu)*R);const P=n.reducedMotion?0:1;t.x+=v?g*FR:g*.45*P,t.y+=y*.18*P;const F=l?Di(4,h):1;l=!0,i.lerp(t,F),o+=(A/_-o)*F,a+=(C/f-a)*F,e.setViewOffset(_,f,-o*_,-a*f,_,f),r+=((v?0:Math.atan2(g*.45*P,R))-r)*F,s+=(-gu-Math.atan2(y*.18*P,R)-s)*F,u=Math.max(0,u-h*4);const V=u*u*.03;e.position.set(i.x+Math.sin(c*61)*V,i.y+Math.sin(c*47)*V,i.z),e.rotation.set(s,r,0),e.updateMatrixWorld()}}}const kR="varying vec2 vPos; void main() { vPos = (modelMatrix * vec4(position, 1.0)).xy + (modelMatrix * vec4(position, 1.0)).zz * vec2(0.3, 0.8); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",BR=`
varying vec2 vPos;
uniform float uTime;
uniform float uPower;
uniform vec3 uColor;
void main() {
  vec2 p = vPos * 2.1;
  float sum = 0.0;
  for (int i = 0; i < 4; i++) {
    float n = float(i) + 1.0;
    p += vec2(sin(p.y * 1.3 + uTime * 0.6 + n), cos(p.x * 1.2 - uTime * 0.5 + n * 1.7)) * 0.55;
    sum += 1.0 / (0.35 + 9.0 * abs(sin(p.x + p.y * 0.6 + n)));
  }
  float line = pow(sum * 0.18, 2.6);
  gl_FragColor = vec4(uColor * min(line, 1.6) * uPower, 1.0);
}`,HR="varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",GR=`
varying vec2 vUv;
uniform float uTime;
uniform float uPower;
uniform vec3 uColor;
void main() {
  float x = vUv.x * 9.0 + (1.0 - vUv.y) * 0.9;
  float beam = 0.5 + 0.5 * sin(x * 2.0 + uTime * 0.23) * sin(x * 3.7 - uTime * 0.31);
  float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
  gl_FragColor = vec4(uColor * beam * beam * edge * pow(vUv.y, 1.4) * uPower, 1.0);
}`;function VR(n,e,t){const i=Vo(90),r={uTime:{value:0},uPower:{value:1},uColor:{value:new Xe(16769188)}},s={uTime:{value:0},uPower:{value:1},uColor:{value:new Xe(16767392)}},o={transparent:!0,depthWrite:!1,blending:$r,side:Sn},a=new Nn({uniforms:r,vertexShader:kR,fragmentShader:BR,...o}),l=new Nn({uniforms:s,vertexShader:HR,fragmentShader:GR,...o}),u=fR(n),c=new Mn(5.5,2.3,60,24).rotateX(-Math.PI/2),h=c.attributes.position,d=(le,Re)=>.04*Math.sin(le*2.3+1)*Math.cos(Re*2)+Math.max(0,-Re)*.12+.03*Math.sin(le*5+Re*7);for(let le=0;le<h.count;le+=1)h.setY(le,d(h.getX(le),h.getZ(le)));c.computeVertexNormals();const p=new rt(c,new yt({map:u,bumpMap:u,bumpScale:2,roughness:.92,metalness:.05}));p.position.y=zt.floor,p.receiveShadow=!0,e.add(p);const g=new rt(c,a);g.position.y=zt.floor+.012,e.add(g);const y=new rt(new Mn(5.6,2.9),a);y.position.set(0,2.92,-1.14),e.add(y);const _=new rg(new on(1,8,6),new yt({color:16777215,roughness:.22,metalness:.35,map:t.metal}),260),f=new pt,v=new Xe,S=[13212229,10246712,4161400,14208952,5982773,8072998];for(let le=0;le<260;le+=1){const Re=(i()-.5)*5.3,te=(i()-.5)*2.1,O=.018+i()*i()*.055;f.makeScale(O,O,O).setPosition(Re,zt.floor+d(Re,te)+O*.5,te),_.setMatrixAt(le,f),_.setColorAt(le,v.setHex(S[Math.floor(i()*S.length)]))}_.castShadow=!0,_.receiveShadow=!0,e.add(_);const M=[],E=new yt({color:5217414,map:t.metal,bumpMap:t.metal,bumpScale:.6,metalness:.6,roughness:.48}),w=new yt({color:4098654,map:t.ribs,bumpMap:t.ribs,bumpScale:.7,metalness:.55,roughness:.42,side:Sn}),m=(le,Re,te,O,ee)=>{const ge=[],ue=te*5.5;for(let Oe=0;Oe<=90;Oe+=1){const Ye=Oe/90,$e=O*(1-Ye*.72);ge.push(new I(Math.cos(Ye*ue*Math.PI*2)*$e,Ye*te,Math.sin(Ye*ue*Math.PI*2)*$e))}const pe=new Nt,qe=new Qt().add(ee,new Io(new sl(ge),220,.017,6));qe.add(t.brass,new on(.045,12,10),{x:O*.28,y:te+.02}),qe.build(pe),pe.position.set(le,zt.floor+d(le,Re)-.02,Re),e.add(pe),M.push({group:pe,phase:i()*6,amount:.05})};m(-2.45,-.55,1.35,.12,t.copper),m(-2.15,-.25,.85,.1,E),m(-2.5,.35,.55,.09,t.copper),m(2.5,-.4,1.5,.12,E),m(2.18,-.62,1,.11,t.copper),m(.72,-.78,.7,.09,E);const x=(le,Re,te,O)=>{const ee=new Nt;for(let ge=0;ge<O;ge+=1){const ue=new Mn(.15,te*(.75+i()*.4),2,14),pe=ue.attributes.position,qe=te;for(let Ye=0;Ye<pe.count;Ye+=1){const $e=(pe.getY(Ye)+qe/2)/qe;pe.setX(Ye,pe.getX(Ye)*(1-$e*$e*.85)),pe.setZ(Ye,pe.getZ(Ye)+$e*$e*.34+Math.abs(pe.getX(Ye))*.4),pe.setY(Ye,pe.getY(Ye)+qe/2)}ue.computeVertexNormals();const Oe=new rt(ue,w);Oe.castShadow=!0,Oe.rotation.y=ge/O*Math.PI*2+i(),ee.add(Oe)}ee.position.set(le,zt.floor+d(le,Re)-.03,Re),e.add(ee),M.push({group:ee,phase:i()*6,amount:.035})};x(-1.05,-.72,.8,5),x(1.35,-.7,.95,6),x(2.4,.45,.5,5),x(-1.75,-.8,1.1,5);const R=new Nt,A=new yt({color:15326396,map:t.metal,roughness:.5,metalness:.05}),C=new Qt;C.add(t.brass,new $t(.42,.42,.11,40).rotateX(Math.PI/2)),C.add(t.brass,new In(.41,.045,10,44),{z:.05}),C.add(A,new Zr(.375,40),{z:.062}),C.add(t.brass,new In(.09,.02,8,20),{y:.55}),C.add(t.brass,new $t(.045,.045,.09,12),{y:.45});for(let le=0;le<12;le+=1){const Re=le/12*Math.PI*2;C.add(t.iron,new qn(le%3===0?.024:.012,.07,.01),{x:Math.sin(Re)*.31,y:Math.cos(Re)*.31,z:.066,rz:-Re})}C.build(R);const N=(le,Re,te)=>{const O=new rt(new qn(Re,le,.012).translate(0,le/2-.03,0),t.iron);return O.position.z=te,R.add(O),O},B=N(.3,.02,.078),P=N(.2,.03,.072);R.position.set(-.42,zt.floor+.3,-.52),R.rotation.set(-.28,.32,.36),e.add(R);const F=new Qt;F.add(t.oldBrass,Wr(18,.26,.05,5),{x:.42,y:zt.floor+.1,z:.12,rx:-1.2,rz:.4}),F.add(t.copper,Wr(12,.17,.05,0),{x:-1.15,y:zt.floor+.05,z:.5,rx:-1.45,ry:.2}),F.build(e);const V=new Mn(5.6,2.4,40,14).rotateX(-Math.PI/2),D=new rt(V,new Do({color:11131087,roughness:.08,metalness:.1,transparent:!0,opacity:.36,side:Sn,depthWrite:!1}));D.position.y=zt.surface,e.add(D);const W=V.attributes.position;for(const[le,Re]of[[-.7,1],[.1,.9],[.7,.8]]){const te=new rt(new Mn(5.4,2.8),l);te.position.set(0,zt.floor+1.42,le),te.scale.x=Re,e.add(te)}const k=n.quality==="low"?26:56,X=new rg(new on(1,12,10),new Do({color:14677744,roughness:.04,metalness:0,transparent:!0,opacity:.42,clearcoat:1}),k);X.frustumCulled=!1,e.add(X);const q=Array.from({length:k},()=>({x:0,y:99,z:0,r:.02,s:0}));let me=0,Ie=0;const Q=(le,Re,te)=>{const O=q[me];me=(me+1)%k,O.x=le+(i()-.5)*.08,O.y=Re,O.z=te,O.r=.014+i()*.03,O.s=i()*6},de=new Qt,ve=new sl([new I(1.05,1.45,-1),new I(1.05,1.72,-.95),new I(1.02,1.78,-.7),new I(1,1.9,-.55)]);de.add(t.copper,new Io(ve,20,.045,10)),de.add(t.brass,new In(.055,.018,8,18),{x:1,y:1.9,z:-.55,rx:-.9}),de.build(e);const _e=new Ts({color:16773324,map:Sy(n),transparent:!0,opacity:0,depthWrite:!1,blending:$r}),xe=[0,1].map(le=>{const Re=_e.clone();Re.map=null;const te=new rt(new am(.94,1,64),Re);return te.visible=!1,e.add(te),{mesh:te,material:Re,age:9,late:le*.12}});let oe=0,Fe=0;return{ripple(le,Re,te){for(const O of xe)O.age=-O.late,O.mesh.position.set(le,Re,te);for(let O=0;O<9;O+=1)Q(le+(i()-.5)*.5,Re+(i()-.5)*.4,te-.25-i()*.5)},update(le,Re,te){oe+=le,r.uTime.value+=le*1.1,s.uTime.value+=le,r.uPower.value=.05+te*.34,s.uPower.value=.015+te*.11;for(const O of M)O.group.rotation.z=Math.sin(oe*.8+O.phase)*O.amount,O.group.rotation.x=Math.sin(oe*.6+O.phase*2)*O.amount*.6;for(let O=0;O<W.count;O+=1)W.setY(O,Math.sin(W.getX(O)*3+oe*1.4)*.014+Math.sin(W.getZ(O)*5-oe*1.1+W.getX(O))*.012);W.needsUpdate=!0,Fe+=le*Re,B.rotation.z=-Fe*.5,P.rotation.z=-Fe*.5/12-2,Ie-=le*(.15+Re),Ie<=0&&(Ie=.12+i()*.5,Re>.02&&Q(1,1.95,-.53));for(let O=0;O<k;O+=1){const ee=q[O];ee.y<zt.surface-.03?(ee.y+=le*(.5+ee.r*14),f.makeScale(ee.r,ee.r,ee.r).setPosition(ee.x+Math.sin(ee.y*5+ee.s)*.04,ee.y,ee.z)):f.makeScale(0,0,0),X.setMatrixAt(O,f)}X.instanceMatrix.needsUpdate=!0;for(const O of xe){O.age+=le;const ee=O.age/.75;O.mesh.visible=ee>0&&ee<1,O.mesh.visible&&(O.mesh.scale.setScalar(.08+Di(3,ee)*.95),O.material.opacity=(1-ee)*.75)}}}}const ev=1.6,WR=Math.PI/7,XR=Math.PI*2*.95;function YR(n){const e=new jp;e.background=new Xe(856078);const t=new Qp(856078,20,46);e.fog=t,e.environment=vR(n),e.environmentIntensity=.58,n.renderer.toneMappingExposure=1.02;const i=gR(n),r=bR(n,e,i),s=TR(n,e,i),o=wR(n,e,i),a=VR(n,e,i),l=MR(i),u=RR(e,l),c=IR(n),h=zR(n),d=[...s.keys.map((te,O)=>({kind:"key",index:O,world:te.world,radius:.5})),...o.map((te,O)=>({kind:"gear",index:O,world:te.world,radius:.72})),{kind:"lamp",index:0,world:r.pull,radius:.24}],p=AR(n,d),g=Lt.map(()=>.7),y=Lt.map(()=>0),_=Lt.map(te=>te.firstGear),f=Lt.map(()=>!0),v=new Set,S=new I,M=new fe;let E=-1,w=0,m=0,x=null,R=0,A=!1,C=0,N=0,B=0,P=0,F=0,V=0,D=!1,W=!1,k=0,X=0;o.forEach((te,O)=>te.set(_[O])),u.reset();const q=te=>te.device==="touch"?"Press":te.device==="gamepad"?"Right trigger":"Click",me=te=>te.device==="touch"?"Hold Press":te.device==="gamepad"?"Hold right trigger":"Hold click or F",Ie=(te,O)=>{t.near=h.distance()+3,t.far=h.distance()+22;for(let ee=0;ee<Lt.length;ee+=1){const ge=kn[_[ee]];g[ee]=Math.max(0,g[ee]-te/Lt[ee].lasts*ge.thirst);const ue=g[ee]>.93?1.12:1;y[ee]+=(Wg(g[ee])*ue-y[ee])*Math.min(1,te*4);const pe=y[ee]>.04;pe!==f[ee]&&(f[ee]=pe,!pe&&O===1&&c.play("stop")),o[ee].update(te,y[ee]*ge.pace*te*1.1*(ee===or?-1:1))}s.update(te,g,y,c.barrel()),a.update(te,y[or],r.level),r.update(te),u.update(te,y,_),l.setGlow(1-r.level),c.update(te,{drives:y,fast:kn[_[or]].id==="quick",backward:kn[_[or]].id==="tumble",level:O})},Q=(te,O)=>{const ee=g[te];if(ee>=1)return;const ge=O/sR;g[te]=Math.min(1,ee+ge);const ue=XR*O*(1.15-ee*.4);s.keys[te].wind(ue),N+=ue/(Math.PI*2),V+=O,m-=ue,m<=0&&(m+=WR,c.click(g[te])),g[te]>=1&&(c.play("full"),h.nudge(.6),p.press())},de=te=>{o[te].swap()&&(_[te]=o[te].gear,B+=1,E=te,w=.32,c.play("swap"))},ve=()=>{S.copy(p.touch),p.on.kind==="glass"&&(S.x=_s(S.x,ei.left,ei.right),S.y=_s(S.y,ei.low,ei.high),a.ripple(S.x,S.y,ei.z+.02),S.z=.9,u.scatter(S,1),P+=1,c.play("glass"),h.nudge(1))},_e=()=>{D=!0,x=null,r.lit=!1,c.play("goodnight"),p.clear();const te=Math.floor(C/60),O=Math.floor(C%60);n.end({won:!0,title:"Lamp out",reason:"The aquarium ticks on in the dark. Wind it again whenever you like.",results:[{label:"Time at the desk",value:`${te}:${O<10?"0":""}${O}`},{label:"Turns of the keys",value:String(Math.round(N))},{label:"Gears swapped",value:String(B)},{label:"Taps on the glass",value:String(P)}]})},xe=te=>{const O=x??p.on;if(O.kind==="key"){const ee=g[O.index]>=1;return{title:Lt[O.index].spring,hint:ee?"Fully wound":x?"Winding":`${me(te)} to wind`,fill:g[O.index],tone:g[O.index]<.22?"#ff8a5c":"#ffc65a"}}if(O.kind==="gear"){const ee=kn[_[O.index]];return{title:`${ee.name}: ${ee.does}`,hint:`${q(te)} to swap for ${Lt[O.index].fish}`,fill:null,tone:"#ffc65a"}}return O.kind==="lamp"?{title:"Lamp chain",hint:x?"Keep holding to turn in":`${q(te)} for ${r.lit?"dark":"light"}, hold to turn in`,fill:x?R/ev:null,tone:"#ffc65a"}:O.kind==="glass"&&P<3?{title:`${q(te)} to tap the glass`,hint:"",fill:null,tone:"#ffc65a"}:{title:"",hint:"",fill:null,tone:"#ffc65a"}},oe=()=>V<1.2?"Hold a key to wind it":B===0?"Swap a gear behind the glass":P===0?"Tap the glass":y[0]<.04&&y[1]<.04&&y[2]<.04?"Run down. Wind the keys":g[or]<.16?"The main spring is running down":"",Fe=()=>{Lt.forEach((te,O)=>n.hud.meter(te.id,te.spring,g[O]))};let le=null,Re="";return{scene:e,camera:h.camera,start(){g[0]=0,g[1]=.15,g[2]=0,Lt.forEach((te,O)=>{_[O]=te.firstGear,o[O].set(te.firstGear),y[O]=Wg(g[O]),f[O]=g[O]>0}),u.reset(),v.clear(),E=-1,x=null,R=0,A=!1,C=0,N=0,B=0,P=0,V=0,F=0,k=0,X=0,D=!1,W=!1,r.lit=!0,p.reset(or),n.hud.objective(oe()),Fe()},update(te,O){C+=te;const ee=n.hud.layout();if(O.pressed("use")&&(A=!A,c.play("hop")),O.pressed("jump")&&!x&&(p.hop(h.camera),c.play("hop")),h.update(te,ee,A?"close":"desk",p.x,p.y),p.update(te,O,h.camera,ee,x!==null),O.pressed("primary")){p.press();const ue=p.on;ue.kind==="key"?(x=ue,m=0,g[ue.index]>=1&&c.play("wood")):ue.kind==="gear"?de(ue.index):ue.kind==="glass"?ve():ue.kind==="lamp"?(x=ue,R=0,W=!0,r.lit=!r.lit,r.tug(),c.play(r.lit?"lampOn":"lampOff")):c.play("wood")}if(x&&(p.slipped||!O.held("primary"))&&(x=null),(x==null?void 0:x.kind)==="key"&&Q(x.index,te),(x==null?void 0:x.kind)==="lamp"&&(R+=te,R>=ev)){Ie(te,1),_e();return}E>=0&&(w-=te,w<=0&&(c.play("seat"),h.nudge(.4),E=-1)),Ie(te,1),_.forEach((ue,pe)=>{y[pe]>.3&&v.add(`${pe}-${ue}`)}),k=Math.max(k,v.size/(Lt.length*kn.length));const ge=u.inStep();ge>F&&(c.play("step"),n.hud.say(ge===Lt.length?"All three shoals fall into step.":"Two shoals share a gear and fall into step.",4)),F=ge,X=P>0&&B>0?X+te:0,!W&&X>20&&(W=!0,n.hud.say("Pull the lamp chain to see them glow.",5)),n.hud.objective(oe()),Fe(),p.draw(n.hud.layout(),xe(O))},idle(te){for(let O=0;O<g.length;O+=1)g[O]=Math.max(g[O],D?.3:.6);D||(r.lit=!0),p.clear(),h.update(te,n.hud.layout(),"title",0,0),Ie(te,D?.6:.45)},snapshot(){return{score:0,progress:k,health:1,stats:{spratSpring:g[0],mainSpring:g[1],lanternSpring:g[2],spratGear:_[0],mainGear:_[1],lanternGear:_[2],swimsSeen:v.size,inStep:F,keyTurns:Math.round(N*10)/10,gearsSwapped:B,taps:P,lampLit:r.lit?1:0,close:A?1:0}}},resize(){h.snap()},render(te){if(n.quality==="low"){te.render(e,h.camera);return}te.getDrawingBufferSize(M);const O=`${M.x}x${M.y}`;if(!le){const ee=new Fn(M.x,M.y,{type:Un,samples:4});le=new tR(te,ee),le.setPixelRatio(1),le.addPass(new iR(e,h.camera)),le.addPass(new Uo(new fe(M.x/2,M.y/2),.2,.5,1.4)),le.addPass(new nR),Re=""}O!==Re&&(Re=O,le.setSize(M.x,M.y)),le.render()}}}const qR={title:"Clockwork Aquarium",tagline:"A wind-up toy for a quiet desk",briefing:"Wind the three keys and the brass fish swim. Swap the gears behind the glass to change how they go. Tap the glass and they scatter. There is no hurry.",theme:{accent:"#e0a63f",ink:"#fff2d0",surface:"#1c130b"},actions:{primary:"Press",jump:"Next part",use:"Lean in"},setup:YR},$R=["primary","secondary","jump","dash","use"],tv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],nv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},vu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},KR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Qf=56,ZR=.16;class JR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Qf);this.stickVector={x:s/a*(l/Qf),y:-o/a*(l/Qf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)vu[g]&&a.add(vu[g]);for(const g of this.tapped)vu[g]&&a.add(vu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const y=E=>Math.abs(g.axes[E]??0)>ZR?g.axes[E]:0,_=y(0),f=y(1),v=y(2),S=y(3);let M=_!==0||f!==0||v!==0||S!==0;i+=_,r-=f,s+=v*2.6*e,o-=S*1.8*e;for(const[E,w]of Object.entries(KR))(d=g.buttons[Number(E)])!=null&&d.pressed&&(a.add(w),M=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const QR=[],jf={items:QR},iv=jf==null?void 0:jf.items,hm=(Array.isArray(iv)?iv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),jR=new Set(hm.map(n=>n.id)),rv=hm.some(n=>n.kind==="coin"),_u={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},eC={low:1,medium:1.5,high:2},tC={low:1e6,medium:16e5,high:16e5},Gd=new Set,Cn=n=>(n&&Gd.size<4e3&&Gd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Gd],writable:!1,configurable:!1});function Ne(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function nC(n,e){var Ee;await Zy();let t={..._u},i={},r=0;try{const z=JSON.parse(mn.loadSaved()||"{}");if(z&&typeof z=="object"){const J=z.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):_u.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):_u.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:_u.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>mn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ne("canvas",{id:"toki-view",tabindex:0}),c=Ne("canvas",{id:"toki-hud-canvas"}),h=Ne("div",{class:"toki-objective"}),d=Ne("div",{class:"toki-meters"}),p=Ne("div",{class:"toki-counters"}),g=Ne("div",{class:"toki-say",role:"status"}),y=Ne("div",{class:"toki-crosshair",hidden:!0}),_=Ne("div",{class:"toki-say-room"},[g]),f=Ne("div",{id:"toki-hud"},[h,d,p,_,y]),v=Ne("div",{class:"toki-safe"}),S=Ne("div",{class:"toki-stick",hidden:!0},[Ne("div",{class:"toki-knob"})]),M=Ne("div",{class:"toki-touch-buttons",hidden:!0}),E=Ne("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>$e()}),w=Ne("div",{id:"toki-screen",hidden:!0}),m=Ne("div",{id:"toki-shell"},[u,c,f,S,M,E,w,v]);m.style.setProperty("--accent",n.theme.accent),m.style.setProperty("--ink",n.theme.ink),m.style.setProperty("--surface",n.theme.surface),e.replaceChildren(m),document.title=n.title;const x=new Kb({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});x.shadowMap.enabled=t.quality!=="low",x.shadowMap.type=Sx,x.toneMapping=zc,x.info.autoReset=!1;let R=1,A=0,C=!1;const N=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(tC[t.quality]/z),ce=Math.min(window.devicePixelRatio||1,eC[t.quality],J)*R;Math.abs(ce-x.getPixelRatio())>.01&&x.setPixelRatio(ce)};N();const B=new AudioContext,P=B.createGain(),F=B.createAnalyser();F.fftSize=512,P.gain.value=t.volume,P.connect(F),F.connect(B.destination);const V=new Float32Array(F.fftSize);let D=0;const W=new Map,k=new Map;let X=0,q=null,me=!1;const Ie=[],Q=()=>{const z=m.getBoundingClientRect(),J=e.clientWidth||1,ce=e.clientHeight||1,Y=ai=>{const xi=ai.getBoundingClientRect();return xi.width<1||xi.height<1?null:Object.freeze({left:Math.floor(xi.left-z.left),top:Math.floor(xi.top-z.top),right:Math.ceil(xi.right-z.left),bottom:Math.ceil(xi.bottom-z.top)})},ye=window.getComputedStyle(v),Be=ai=>Math.max(0,Math.round(parseFloat(ai)||0)),we=Object.freeze({top:Be(ye.paddingTop),right:Be(ye.paddingRight),bottom:Be(ye.paddingBottom),left:Be(ye.paddingLeft)}),tt=window.getComputedStyle(m).getPropertyValue("--toki-shape").trim(),Mt=Y(h),bt=Y(d),Wt=Y(p),An=Y(_),$n=Y(M),Zi=Y(E);let Oi=we.left,Xt=we.top,Kn=J-we.right,_i=ce-we.bottom;for(const ai of[Mt,Zi,Wt,bt,An])ai&&(ai.top+ai.bottom<ce?Xt=Math.max(Xt,ai.bottom):_i=Math.min(_i,ai.top));return $n&&$n.top<_i&&$n.bottom>Xt&&(($n.left-Oi)*(_i-Xt)>=(Kn-Oi)*($n.top-Xt)?Kn=Math.min(Kn,$n.left):_i=$n.top),Kn=Math.max(Oi,Kn),_i=Math.max(Xt,_i),Object.freeze({width:J,height:ce,shape:tt==="upright"||tt==="short"?tt:"wide",touch:!E.hidden,inset:we,objective:Mt,meters:bt,counters:Wt,say:An,actions:$n,pause:Zi,free:Object.freeze({left:Oi,top:Xt,right:Kn,bottom:_i})})},de={layout(){return q??(q=Q())},onLayout(z){typeof z=="function"&&Ie.length<8&&Ie.push(z)},objective(z){h.textContent!==z&&(q=null),h.textContent=Cn(z),h.hidden=!z},meter(z,J,ce){let Y=W.get(z);if(ce===null){Y==null||Y.row.remove(),W.delete(z),q=null;return}if(!Y){q=null;const ye=Ne("div",{class:"toki-meter-fill"}),Be=Ne("div",{class:"toki-meter"},[Ne("span",{text:Cn(J)}),Ne("div",{class:"toki-meter-track"},[ye])]);d.append(Be),Y={row:Be,fill:ye},W.set(z,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ce))*100)}%`},counter(z,J,ce){let Y=k.get(z);if(ce===null){Y==null||Y.row.remove(),k.delete(z),q=null;return}if(!Y){q=null;const ye=Ne("strong"),Be=Ne("div",{class:"toki-counter"},[Ne("span",{text:Cn(J)}),ye]);p.append(Be),Y={row:Be,value:ye},k.set(z,Y)}Y.value.textContent!==ce&&((Y.value.textContent||"").length!==ce.length&&(q=null),Y.value.textContent=Cn(ce))},say(z,J=4){g.textContent=Cn(z),g.hidden=!z,q=null,window.clearTimeout(X),z&&(X=window.setTimeout(()=>{g.hidden=!0,q=null},J*1e3))},crosshair(z){y.hidden=!z},canvas:c},ve=()=>{var z;de.objective("");for(const J of[...W.keys()])de.meter(J,"",null);for(const J of[...k.keys()])de.counter(J,"",null);de.say(""),de.crosshair(!1),(z=c.getContext("2d"))==null||z.clearRect(0,0,c.width,c.height)};let _e=a?"preview":"title",xe=!1,oe={title:"",reason:"",results:[],newBest:!1};const Fe=(z,J)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,J):"",le={renderer:x,audio:{ctx:B,out:P},hud:de,owns:z=>jR.has(z)&&mn.owns(z),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(z,J){const ce=document.createElement("canvas");return ce.width=Math.max(1,Math.min(4096,Math.floor(z))),ce.height=Math.max(1,Math.min(4096,Math.floor(J))),ce},end(z){if(_e!=="playing")return;_e="ended",xe=!!(z!=null&&z.won),te.releaseAll(),ge();const J=Math.max(0,Math.floor(ue.snapshot().score||0)),ce=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(ye=>({label:Fe(ye==null?void 0:ye.label,24),value:Fe(ye==null?void 0:ye.value,24)})).filter(ye=>ye.label&&ye.value),Y=J>r;Y&&(r=J,s()),oe={title:Fe(z==null?void 0:z.title,40),reason:Fe(z==null?void 0:z.reason,160),results:ce,newBest:Y},mn.gameOver(J,xe),he("ended")},store:{get:z=>i[z],set(z,J){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);mn.setOwnedForPreview(z),f.hidden=!0;const J=new jp;J.background=new Xe(1645345),J.add(new ay(14673663,2105898,1.1));const ce=new kd(16777215,2.4);ce.position.set(3,5,4),ce.castShadow=!0,J.add(ce);const Y=new kd(10467327,1.2);Y.position.set(-4,2,-3),J.add(Y);const ye=new rt(new Zr(1.6,48),new yt({color:2369070,roughness:.9}));ye.rotation.x=-Math.PI/2,ye.receiveShadow=!0,J.add(ye);const Be=n.preview?n.preview(le,z):new Nt,we=new ts().setFromObject(Be),tt=we.getSize(new I),Mt=we.getCenter(new I),bt=1.5/Math.max(tt.x,tt.y,tt.z,.001),Wt=new Nt;Be.position.sub(Mt),Wt.add(Be),Wt.scale.setScalar(bt),Wt.position.y=tt.y*bt/2+.02,J.add(Wt);const An=new Hn(38,1,.1,50);An.position.set(2.1,1.5,2.6),An.lookAt(0,.7,0);const $n=()=>{const Xt=e.clientWidth||1,Kn=e.clientHeight||1;x.setSize(Xt,Kn,!1),An.aspect=Xt/Kn,An.updateProjectionMatrix()};new ResizeObserver($n).observe(e),$n();let Zi=0;const Oi=Xt=>{l||(Wt.rotation.y=Xt*6e-4),x.info.reset(),x.render(J,An),Zi+=1,mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Zi,runSeconds:0,fps:0,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:!0,look:Su,audioPeak:0,camera:[An.position.x,An.position.y,An.position.z],yaw:0,pitch:0,device:"keyboard"}),Zi===3&&mn.ready(),window.requestAnimationFrame(Oi)};window.requestAnimationFrame(Oi);return}const Re=$R.filter(z=>typeof n.actions[z]=="string"),te=new JR({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{_e==="playing"?$e():_e==="paused"&&Ze==="pause"&&at()},onTouch:()=>{gt=!0,Ce()},onStick:z=>{S.hidden=!z,z&&(S.style.left=`${z.x}px`,S.style.top=`${z.y}px`,S.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of Re){const J=Ne("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:Cn(n.actions[z])}),ce=Y=>ye=>{ye.preventDefault(),te.setTouchAction(z,Y)};J.addEventListener("pointerdown",ce(!0));for(const Y of["pointerup","pointercancel","pointerleave"])J.addEventListener(Y,ce(!1));M.append(J)}let O=!1;const ee=()=>{var z;if(te.device==="keyboard")try{const J=u.requestPointerLock();(z=J==null?void 0:J.catch)==null||z.call(J,()=>{})}catch{}},ge=()=>{document.pointerLockElement&&document.exitPointerLock(),O=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?O=!0:O&&_e==="playing"&&(O=!1,$e())}),document.addEventListener("visibilitychange",()=>{document.hidden&&_e==="playing"&&$e()}),u.addEventListener("pointerdown",z=>{window.focus(),_e==="playing"&&z.pointerType==="mouse"&&ee()});const ue=n.setup(le),pe={};for(const z of n.options||[])pe[z.id]=((Ee=z.choices[0])==null?void 0:Ee.id)??"";let qe=0,Oe=0;const Ye=()=>{ve(),te.releaseAll(),ue.start({...pe}),qe=0,Oe=0,D=0,_e="playing",he(null),B.resume(),mn.gameplayStart(),ee(),C=!1,A=0},$e=()=>{_e==="playing"&&(_e="paused",te.releaseAll(),ge(),B.suspend(),he("pause"))},at=()=>{_e==="paused"&&(_e="playing",he(null),B.resume(),ee())},G=()=>{ve(),_e="title",B.resume(),he("title")};mn.onPause(()=>$e()),mn.onContinue(()=>{_e!=="ended"||xe||!rv||!ue.resume||(te.releaseAll(),ue.resume(),_e="playing",he(null),B.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||Ze!=="title"&&Ze!=="ended"&&Ze!=="pause"||(z.preventDefault(),Ze==="pause"?at():Ye())});const Ct=z=>{var J;z&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&z.focus({preventScroll:!0})};let Ze=null,gt=!1;function Ce(){const z=gt&&Ze===null;M.hidden===z&&(q=null,me=!0),M.hidden=!z,E.hidden=!z}let _t="title";const ze=(z,J,ce,Y=!1)=>Ne("button",{id:z,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:J,onclick:ce}),Ke=(z,J,ce,Y)=>Ne("div",{class:"toki-field"},[Ne("span",{class:"toki-label",text:z}),Ne("div",{class:"toki-segmented",role:"group","aria-label":z},J.map(ye=>Ne("button",{type:"button",class:"toki-segment","aria-pressed":String(ce()===ye.id),text:ye.label,onclick:()=>{Y(ye.id),he(Ze)}})))]),L=(z,J,ce,Y,ye,Be)=>{const we=Ne("input",{type:"range",min:J,max:ce,step:Y,value:ye,"aria-label":z,oninput:()=>{Be(Number(we.value)),s()}});return Ne("label",{class:"toki-field"},[Ne("span",{class:"toki-label",text:z}),we])},T=(z,J,ce)=>{const Y=Ne("input",{type:"checkbox","aria-label":z,oninput:()=>{ce(Y.checked),s()}});return Y.checked=J,Ne("label",{class:"toki-field toki-toggle"},[Ne("span",{class:"toki-label",text:z}),Y])},$=()=>hm.length>0&&mn.hasStore()?ze("toki-store","Store",()=>mn.openStore()):null;function he(z){if(Ze=z,Ce(),w.hidden=z===null,w.dataset.screen=z??"",f.hidden=_e!=="playing"&&_e!=="paused",q=null,z===null){w.replaceChildren(),Ct(u);return}let J;if(z==="title")J=Ne("div",{class:"toki-panel toki-title"},[Ne("h1",{text:Cn(n.title)}),Ne("p",{class:"toki-tagline",text:Cn(n.tagline)}),Ne("p",{class:"toki-briefing",text:Cn(n.briefing)}),...(n.options||[]).map(ce=>Ke(Cn(ce.label),ce.choices.map(Y=>({id:Y.id,label:Cn(Y.label)})),()=>pe[ce.id],Y=>{pe[ce.id]=Y})),Ne("div",{class:"toki-row"},[ze("toki-play","Play",Ye,!0),$(),ze("toki-settings","Settings",()=>{_t="title",he("settings")}),ze("toki-controls","Controls",()=>{_t="title",he("controls")})])]);else if(z==="pause")J=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Paused"}),Ne("div",{class:"toki-column"},[ze("toki-resume","Resume",at,!0),$(),ze("toki-settings","Settings",()=>{_t="pause",he("settings")}),ze("toki-controls","Controls",()=>{_t="pause",he("controls")}),ze("toki-restart","Restart",Ye),ze("toki-title","Quit to title",G)])]);else if(z==="ended"){const ce=Math.max(0,Math.floor(ue.snapshot().score||0)),Y=ye=>ye.toLocaleString("en-US");J=Ne("div",{class:`toki-panel toki-ended ${xe?"toki-won":"toki-lost"}`},[Ne("p",{class:"toki-tagline",text:xe?"Run complete":"Run over"}),Ne("h2",{text:Cn(oe.title)||(xe?"You made it":"Not this time")}),oe.reason?Ne("p",{class:"toki-briefing",text:Cn(oe.reason)}):null,Ne("div",{class:"toki-scoreline"},[Ne("div",{class:"toki-score"},[Ne("span",{class:"toki-label",text:"Score"}),Ne("strong",{text:Y(ce)})]),Ne("div",{class:"toki-score toki-best"},[Ne("span",{class:"toki-label",text:oe.newBest?"New best":"Best"}),Ne("strong",{text:Y(Math.max(r,ce))})])]),oe.results.length?Ne("dl",{class:"toki-results"},oe.results.flatMap(ye=>[Ne("dt",{text:Cn(ye.label)}),Ne("dd",{text:Cn(ye.value)})])):null,Ne("div",{class:"toki-row"},[ze("toki-again","Play again",Ye,!0),!xe&&rv&&ue.resume&&mn.hasContinue()?ze("toki-continue","Continue",()=>mn.offerContinue()):null,$(),ze("toki-title","Title",G)])])}else if(z==="settings")J=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Settings"}),L("Volume",0,1,.05,t.volume,ce=>{t.volume=ce,P.gain.value=ce}),L("Look sensitivity",.2,3,.1,t.sensitivity,ce=>{t.sensitivity=ce}),T("Invert look up and down",t.invertY,ce=>{t.invertY=ce}),Ke("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ce=>{t.quality=ce,x.shadowMap.enabled=ce!=="low",R=1,C=!1,A=0,N(),s()}),T("Reduce motion",t.reducedMotion,ce=>{t.reducedMotion=ce}),Ne("div",{class:"toki-row"},[ze("toki-back","Back",()=>he(_t),!0)])]);else{const ce=[["Move",tv[0][1],"Left stick"],["Look",tv[1][1],"Right stick"],...Re.map(Y=>[n.actions[Y],nv[Y].keyboard,nv[Y].controller]),["Pause","Esc or P","Start"]];J=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Controls"}),Ne("table",{class:"toki-table"},[Ne("thead",{},[Ne("tr",{},[Ne("th",{text:""}),Ne("th",{text:"Keyboard and mouse"}),Ne("th",{text:"Controller"})])]),Ne("tbody",{},ce.map(([Y,ye,Be])=>Ne("tr",{},[Ne("th",{text:Y}),Ne("td",{text:ye}),Ne("td",{text:Be})])))]),Ne("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ne("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ne("div",{class:"toki-row"},[ze("toki-back","Back",()=>he(_t),!0)])])}w.replaceChildren(J),w.scrollTop=0,Ct(J.querySelector(".toki-primary"))}const ae=()=>{var ce;const z=e.clientWidth||1,J=e.clientHeight||1;N(),x.setSize(z,J,!1),ue.camera.aspect=z/J,ue.camera.updateProjectionMatrix(),c.width=z,c.height=J,q=null,me=!0,(ce=ue.resize)==null||ce.call(ue,z,J)};new ResizeObserver(ae).observe(e),ae();const Te=new I,Ae=new I;let ie=Su;const se=()=>{const z=ue.scene,J={...Su,environment:z.environment!==null,fog:z.fog!==null,post:typeof ue.render=="function"};return z.traverseVisible(ce=>{if(ce instanceof gl){J.lights+=1,ce.castShadow&&(J.shadowLights+=1);return}if(!(ce instanceof rt))return;J.meshes+=1,ce.castShadow&&(J.casters+=1);const Y=Array.isArray(ce.material)?ce.material[0]:ce.material;Y&&(Y instanceof yt?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),(J.environment||Y.envMap)&&(J.reflecting+=1)):Y instanceof Yw||Y instanceof Xw||Y instanceof mg?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),!(Y instanceof mg)&&Y.envMap&&(J.reflecting+=1)):Y instanceof Ts?J.unlit+=1:J.custom+=1)}),J},Me=[];let U=performance.now(),re=0,ne=0;const be=z=>{var Mt;const J=(z-U)/1e3;U=z;const ce=Math.min(Math.max(J,0),1/20);if(ne+=1,me){me=!1;const bt=de.layout();for(const Wt of Ie)Wt(bt)}_e==="playing"?(te.beginFrame(ce),ue.update(ce,te),qe+=1,Oe+=ce):(_e==="title"||_e==="ended")&&((Mt=ue.idle)==null||Mt.call(ue,ce)),x.info.reset(),ue.render?ue.render(x):x.render(ue.scene,ue.camera);const Y=J>.25;_e!=="paused"&&!Y&&(Me.push(J),Me.length>90&&Me.shift());const ye=Me.reduce((bt,Wt)=>bt+Wt,0)/Math.max(1,Me.length),Be=ye>0?1/ye:0;if(ne%6===0&&B.state==="running"){F.getFloatTimeDomainData(V);let bt=0;for(let Wt=0;Wt<V.length;Wt+=1)bt+=V[Wt]*V[Wt];D=Math.max(D,Math.sqrt(bt/V.length))}if(Y)re=0;else if(_e!=="paused"&&Me.length>=45&&!C){if(A>0)Be<A*1.1&&(C=!0,R=1,N(),Me.length=0),A=0,re=0;else if(re=Be<50?re+J:0,re>1.5&&R>.5){const bt=R===1;bt&&(A=Be),R=Math.max(.5,R*(bt?.7:.85)),N(),re=0,Me.length=0}}(ne===2||ne%60===0)&&(ie=se());const we=ue.snapshot();ue.camera.getWorldPosition(Ae),ue.camera.getWorldDirection(Te);const tt={phase:_e,score:Math.max(0,Math.floor(we.score||0)),progress:Math.min(1,Math.max(0,we.progress||0)),health:Math.min(1,Math.max(0,we.health??1)),stats:we.stats||{},tick:qe,runSeconds:Oe,fps:Be,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:x.shadowMap.enabled,look:ie,audioPeak:D,camera:[Ae.x,Ae.y,Ae.z],yaw:Math.atan2(Te.x,Te.z),pitch:Math.asin(Math.max(-1,Math.min(1,Te.y))),device:te.device};mn.report(tt),ne===2&&mn.ready(),window.requestAnimationFrame(be)};he("title"),window.requestAnimationFrame(be)}function iC(){const n=Ma.useRef(null),e=Ma.useRef(!1);return Ma.useEffect(()=>{e.current||!n.current||(e.current=!0,nC(qR,n.current))},[]),gv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}yx(document.getElementById("root")).render(gv.jsx(iC,{}));

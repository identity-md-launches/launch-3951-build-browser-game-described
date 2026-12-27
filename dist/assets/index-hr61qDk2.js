(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Cv={exports:{}},Cc={},Pv={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ml=Symbol.for("react.element"),$y=Symbol.for("react.portal"),Ky=Symbol.for("react.fragment"),Zy=Symbol.for("react.strict_mode"),Jy=Symbol.for("react.profiler"),Qy=Symbol.for("react.provider"),jy=Symbol.for("react.context"),eM=Symbol.for("react.forward_ref"),tM=Symbol.for("react.suspense"),nM=Symbol.for("react.memo"),iM=Symbol.for("react.lazy"),Xm=Symbol.iterator;function rM(n){return n===null||typeof n!="object"?null:(n=Xm&&n[Xm]||n["@@iterator"],typeof n=="function"?n:null)}var Lv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Iv=Object.assign,Nv={};function Ho(n,e,t){this.props=n,this.context=e,this.refs=Nv,this.updater=t||Lv}Ho.prototype.isReactComponent={};Ho.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ho.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Dv(){}Dv.prototype=Ho.prototype;function rp(n,e,t){this.props=n,this.context=e,this.refs=Nv,this.updater=t||Lv}var sp=rp.prototype=new Dv;sp.constructor=rp;Iv(sp,Ho.prototype);sp.isPureReactComponent=!0;var Ym=Array.isArray,Uv=Object.prototype.hasOwnProperty,op={current:null},Fv={key:!0,ref:!0,__self:!0,__source:!0};function Ov(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Uv.call(e,i)&&!Fv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ml,type:n,key:s,ref:o,props:r,_owner:op.current}}function sM(n,e){return{$$typeof:ml,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function ap(n){return typeof n=="object"&&n!==null&&n.$$typeof===ml}function oM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var qm=/\/+/g;function ef(n,e){return typeof n=="object"&&n!==null&&n.key!=null?oM(""+n.key):e.toString(36)}function bu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ml:case $y:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+ef(o,0):i,Ym(r)?(t="",n!=null&&(t=n.replace(qm,"$&/")+"/"),bu(r,e,t,"",function(u){return u})):r!=null&&(ap(r)&&(r=sM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(qm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Ym(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+ef(s,a);o+=bu(s,e,t,l,r)}else if(l=rM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+ef(s,a++),o+=bu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function El(n,e,t){if(n==null)return n;var i=[],r=0;return bu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function aM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Gn={current:null},Ru={transition:null},lM={ReactCurrentDispatcher:Gn,ReactCurrentBatchConfig:Ru,ReactCurrentOwner:op};function kv(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:El,forEach:function(n,e,t){El(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return El(n,function(){e++}),e},toArray:function(n){return El(n,function(e){return e})||[]},only:function(n){if(!ap(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};lt.Component=Ho;lt.Fragment=Ky;lt.Profiler=Jy;lt.PureComponent=rp;lt.StrictMode=Zy;lt.Suspense=tM;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=lM;lt.act=kv;lt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Iv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=op.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Uv.call(e,l)&&!Fv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:ml,type:n.type,key:r,ref:s,props:i,_owner:o}};lt.createContext=function(n){return n={$$typeof:jy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Qy,_context:n},n.Consumer=n};lt.createElement=Ov;lt.createFactory=function(n){var e=Ov.bind(null,n);return e.type=n,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(n){return{$$typeof:eM,render:n}};lt.isValidElement=ap;lt.lazy=function(n){return{$$typeof:iM,_payload:{_status:-1,_result:n},_init:aM}};lt.memo=function(n,e){return{$$typeof:nM,type:n,compare:e===void 0?null:e}};lt.startTransition=function(n){var e=Ru.transition;Ru.transition={};try{n()}finally{Ru.transition=e}};lt.unstable_act=kv;lt.useCallback=function(n,e){return Gn.current.useCallback(n,e)};lt.useContext=function(n){return Gn.current.useContext(n)};lt.useDebugValue=function(){};lt.useDeferredValue=function(n){return Gn.current.useDeferredValue(n)};lt.useEffect=function(n,e){return Gn.current.useEffect(n,e)};lt.useId=function(){return Gn.current.useId()};lt.useImperativeHandle=function(n,e,t){return Gn.current.useImperativeHandle(n,e,t)};lt.useInsertionEffect=function(n,e){return Gn.current.useInsertionEffect(n,e)};lt.useLayoutEffect=function(n,e){return Gn.current.useLayoutEffect(n,e)};lt.useMemo=function(n,e){return Gn.current.useMemo(n,e)};lt.useReducer=function(n,e,t){return Gn.current.useReducer(n,e,t)};lt.useRef=function(n){return Gn.current.useRef(n)};lt.useState=function(n){return Gn.current.useState(n)};lt.useSyncExternalStore=function(n,e,t){return Gn.current.useSyncExternalStore(n,e,t)};lt.useTransition=function(){return Gn.current.useTransition()};lt.version="18.3.1";Pv.exports=lt;var Ea=Pv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uM=Ea,cM=Symbol.for("react.element"),fM=Symbol.for("react.fragment"),hM=Object.prototype.hasOwnProperty,dM=uM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,pM={key:!0,ref:!0,__self:!0,__source:!0};function zv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)hM.call(e,i)&&!pM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:cM,type:n,key:s,ref:o,props:r,_owner:dM.current}}Cc.Fragment=fM;Cc.jsx=zv;Cc.jsxs=zv;Cv.exports=Cc;var Bv=Cv.exports;const Cu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},mM="arcade-sdk",gM="arcade-host",Hv=2,mh=/^[a-z][a-z0-9-]{1,23}$/,Gv=4096;let Pu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Cu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},$m=!1,gh=new Set,vh="",_h=null,Ta=!1,xh=null,pa=!1,Lu="",ma=null;function us(n){window.parent!==window&&window.parent.postMessage({ns:mM,v:Hv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==gM||e.v!==Hv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(gh=new Set(e.owned.filter(t=>typeof t=="string"&&mh.test(t))),typeof e.saved=="string"&&e.saved.length<=Gv&&(vh=e.saved),pa=e.store===!0,Lu=typeof e.coin=="string"&&mh.test(e.coin)?e.coin:"",ma==null||ma(),ma=null):e.type==="continue"&&Ta&&_h?(Ta=!1,_h()):e.type==="pause"&&xh&&xh())});function vM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ma=()=>{window.clearTimeout(t),e()},us({type:"hello"})})}const _n={ready(){$m||($m=!0,us({type:"ready"}))},gameplayStart(){Ta=!1,us({type:"gameplayStart"})},gameOver(n,e){Ta=!e,us({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Pu=n},owns(n){return gh.has(n)},setOwnedForPreview(n){gh=new Set(n.filter(e=>mh.test(e)))},onContinue(n){_h=n},onPause(n){xh=n},hasStore(){return pa},hasContinue(){return pa&&Lu!==""},openStore(){pa&&us({type:"store"})},offerContinue(){pa&&Lu&&Ta&&us({type:"store",item:Lu})},loadSaved(){return vh},save(n){n.length>Gv||(vh=n,us({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Pu,stats:{...Pu.stats},camera:[...Pu.camera]}),writable:!1,configurable:!1});var Vv={exports:{}},ui={},Wv={exports:{}},Xv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(G,H){var W=G.length;G.push(H);e:for(;0<W;){var X=W-1>>>1,j=G[X];if(0<r(j,H))G[X]=H,G[W]=j,W=X;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var H=G[0],W=G.pop();if(W!==H){G[0]=W;e:for(var X=0,j=G.length,_e=j>>>1;X<_e;){var Y=2*(X+1)-1,ce=G[Y],Se=Y+1,ge=G[Se];if(0>r(ce,W))Se<j&&0>r(ge,ce)?(G[X]=ge,G[Se]=W,X=Se):(G[X]=ce,G[Y]=W,X=Y);else if(Se<j&&0>r(ge,W))G[X]=ge,G[Se]=W,X=Se;else break e}}return H}function r(G,H){var W=G.sortIndex-H.sortIndex;return W!==0?W:G.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,d=3,p=!1,m=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(G){for(var H=t(u);H!==null;){if(H.callback===null)i(u);else if(H.startTime<=G)i(u),H.sortIndex=H.expirationTime,e(l,H);else break;H=t(u)}}function S(G){if(y=!1,x(G),!m)if(t(l)!==null)m=!0,F(E);else{var H=t(u);H!==null&&B(S,H.startTime-G)}}function E(G,H){m=!1,y&&(y=!1,f(M),M=-1),p=!0;var W=d;try{for(x(H),h=t(l);h!==null&&(!(h.expirationTime>H)||G&&!C());){var X=h.callback;if(typeof X=="function"){h.callback=null,d=h.priorityLevel;var j=X(h.expirationTime<=H);H=n.unstable_now(),typeof j=="function"?h.callback=j:h===t(l)&&i(l),x(H)}else i(l);h=t(l)}if(h!==null)var _e=!0;else{var Y=t(u);Y!==null&&B(S,Y.startTime-H),_e=!1}return _e}finally{h=null,d=W,p=!1}}var w=!1,_=null,M=-1,R=5,T=-1;function C(){return!(n.unstable_now()-T<R)}function L(){if(_!==null){var G=n.unstable_now();T=G;var H=!0;try{H=_(!0,G)}finally{H?O():(w=!1,_=null)}}else w=!1}var O;if(typeof g=="function")O=function(){g(L)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,N=P.port2;P.port1.onmessage=L,O=function(){N.postMessage(null)}}else O=function(){v(L,0)};function F(G){_=G,w||(w=!0,O())}function B(G,H){M=v(function(){G(n.unstable_now())},H)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(G){G.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,F(E))},n.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<G?Math.floor(1e3/G):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(G){switch(d){case 1:case 2:case 3:var H=3;break;default:H=d}var W=d;d=H;try{return G()}finally{d=W}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(G,H){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var W=d;d=G;try{return H()}finally{d=W}},n.unstable_scheduleCallback=function(G,H,W){var X=n.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?X+W:X):W=X,G){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=W+j,G={id:c++,callback:H,priorityLevel:G,startTime:W,expirationTime:j,sortIndex:-1},W>X?(G.sortIndex=W,e(u,G),t(l)===null&&G===t(u)&&(y?(f(M),M=-1):y=!0,B(S,W-X))):(G.sortIndex=j,e(l,G),m||p||(m=!0,F(E))),G},n.unstable_shouldYield=C,n.unstable_wrapCallback=function(G){var H=d;return function(){var W=d;d=H;try{return G.apply(this,arguments)}finally{d=W}}}})(Xv);Wv.exports=Xv;var _M=Wv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xM=Ea,li=_M;function Ee(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Yv=new Set,Ba={};function Rs(n,e){Eo(n,e),Eo(n+"Capture",e)}function Eo(n,e){for(Ba[n]=e,n=0;n<e.length;n++)Yv.add(e[n])}var mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yh=Object.prototype.hasOwnProperty,yM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Km={},Zm={};function MM(n){return yh.call(Zm,n)?!0:yh.call(Km,n)?!1:yM.test(n)?Zm[n]=!0:(Km[n]=!0,!1)}function SM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function wM(n,e,t,i){if(e===null||typeof e>"u"||SM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Vn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){mn[n]=new Vn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];mn[e]=new Vn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){mn[n]=new Vn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){mn[n]=new Vn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){mn[n]=new Vn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){mn[n]=new Vn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){mn[n]=new Vn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){mn[n]=new Vn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){mn[n]=new Vn(n,5,!1,n.toLowerCase(),null,!1,!1)});var lp=/[\-:]([a-z])/g;function up(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(lp,up);mn[e]=new Vn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(lp,up);mn[e]=new Vn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(lp,up);mn[e]=new Vn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){mn[n]=new Vn(n,1,!1,n.toLowerCase(),null,!1,!1)});mn.xlinkHref=new Vn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){mn[n]=new Vn(n,1,!1,n.toLowerCase(),null,!0,!0)});function cp(n,e,t,i){var r=mn.hasOwnProperty(e)?mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(wM(e,t,r,i)&&(t=null),i||r===null?MM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var yr=xM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Tl=Symbol.for("react.element"),to=Symbol.for("react.portal"),no=Symbol.for("react.fragment"),fp=Symbol.for("react.strict_mode"),Mh=Symbol.for("react.profiler"),qv=Symbol.for("react.provider"),$v=Symbol.for("react.context"),hp=Symbol.for("react.forward_ref"),Sh=Symbol.for("react.suspense"),wh=Symbol.for("react.suspense_list"),dp=Symbol.for("react.memo"),Cr=Symbol.for("react.lazy"),Kv=Symbol.for("react.offscreen"),Jm=Symbol.iterator;function Ko(n){return n===null||typeof n!="object"?null:(n=Jm&&n[Jm]||n["@@iterator"],typeof n=="function"?n:null)}var zt=Object.assign,tf;function ga(n){if(tf===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);tf=e&&e[1]||""}return`
`+tf+n}var nf=!1;function rf(n,e){if(!n||nf)return"";nf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{nf=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ga(n):""}function EM(n){switch(n.tag){case 5:return ga(n.type);case 16:return ga("Lazy");case 13:return ga("Suspense");case 19:return ga("SuspenseList");case 0:case 2:case 15:return n=rf(n.type,!1),n;case 11:return n=rf(n.type.render,!1),n;case 1:return n=rf(n.type,!0),n;default:return""}}function Eh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case no:return"Fragment";case to:return"Portal";case Mh:return"Profiler";case fp:return"StrictMode";case Sh:return"Suspense";case wh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case $v:return(n.displayName||"Context")+".Consumer";case qv:return(n._context.displayName||"Context")+".Provider";case hp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case dp:return e=n.displayName||null,e!==null?e:Eh(n.type)||"Memo";case Cr:e=n._payload,n=n._init;try{return Eh(n(e))}catch{}}return null}function TM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Eh(e);case 8:return e===fp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function $r(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Zv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function AM(n){var e=Zv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Al(n){n._valueTracker||(n._valueTracker=AM(n))}function Jv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Zv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Ku(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Th(n,e){var t=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Qm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=$r(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Qv(n,e){e=e.checked,e!=null&&cp(n,"checked",e,!1)}function Ah(n,e){Qv(n,e);var t=$r(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?bh(n,e.type,t):e.hasOwnProperty("defaultValue")&&bh(n,e.type,$r(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function jm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function bh(n,e,t){(e!=="number"||Ku(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var va=Array.isArray;function go(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+$r(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Rh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ee(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function e0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Ee(92));if(va(t)){if(1<t.length)throw Error(Ee(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:$r(t)}}function jv(n,e){var t=$r(e.value),i=$r(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function t0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function e_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ch(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?e_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var bl,t_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(bl=bl||document.createElement("div"),bl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=bl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ha(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Aa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},bM=["Webkit","ms","Moz","O"];Object.keys(Aa).forEach(function(n){bM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Aa[e]=Aa[n]})});function n_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Aa.hasOwnProperty(n)&&Aa[n]?(""+e).trim():e+"px"}function i_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=n_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var RM=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ph(n,e){if(e){if(RM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ee(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ee(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ee(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ee(62))}}function Lh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ih=null;function pp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Nh=null,vo=null,_o=null;function n0(n){if(n=_l(n)){if(typeof Nh!="function")throw Error(Ee(280));var e=n.stateNode;e&&(e=Dc(e),Nh(n.stateNode,n.type,e))}}function r_(n){vo?_o?_o.push(n):_o=[n]:vo=n}function s_(){if(vo){var n=vo,e=_o;if(_o=vo=null,n0(n),e)for(n=0;n<e.length;n++)n0(e[n])}}function o_(n,e){return n(e)}function a_(){}var sf=!1;function l_(n,e,t){if(sf)return n(e,t);sf=!0;try{return o_(n,e,t)}finally{sf=!1,(vo!==null||_o!==null)&&(a_(),s_())}}function Ga(n,e){var t=n.stateNode;if(t===null)return null;var i=Dc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Ee(231,e,typeof t));return t}var Dh=!1;if(mr)try{var Zo={};Object.defineProperty(Zo,"passive",{get:function(){Dh=!0}}),window.addEventListener("test",Zo,Zo),window.removeEventListener("test",Zo,Zo)}catch{Dh=!1}function CM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var ba=!1,Zu=null,Ju=!1,Uh=null,PM={onError:function(n){ba=!0,Zu=n}};function LM(n,e,t,i,r,s,o,a,l){ba=!1,Zu=null,CM.apply(PM,arguments)}function IM(n,e,t,i,r,s,o,a,l){if(LM.apply(this,arguments),ba){if(ba){var u=Zu;ba=!1,Zu=null}else throw Error(Ee(198));Ju||(Ju=!0,Uh=u)}}function Cs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function u_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function i0(n){if(Cs(n)!==n)throw Error(Ee(188))}function NM(n){var e=n.alternate;if(!e){if(e=Cs(n),e===null)throw Error(Ee(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return i0(r),n;if(s===i)return i0(r),e;s=s.sibling}throw Error(Ee(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Ee(189))}}if(t.alternate!==i)throw Error(Ee(190))}if(t.tag!==3)throw Error(Ee(188));return t.stateNode.current===t?n:e}function c_(n){return n=NM(n),n!==null?f_(n):null}function f_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=f_(n);if(e!==null)return e;n=n.sibling}return null}var h_=li.unstable_scheduleCallback,r0=li.unstable_cancelCallback,DM=li.unstable_shouldYield,UM=li.unstable_requestPaint,Wt=li.unstable_now,FM=li.unstable_getCurrentPriorityLevel,mp=li.unstable_ImmediatePriority,d_=li.unstable_UserBlockingPriority,Qu=li.unstable_NormalPriority,OM=li.unstable_LowPriority,p_=li.unstable_IdlePriority,Pc=null,$i=null;function kM(n){if($i&&typeof $i.onCommitFiberRoot=="function")try{$i.onCommitFiberRoot(Pc,n,void 0,(n.current.flags&128)===128)}catch{}}var Fi=Math.clz32?Math.clz32:HM,zM=Math.log,BM=Math.LN2;function HM(n){return n>>>=0,n===0?32:31-(zM(n)/BM|0)|0}var Rl=64,Cl=4194304;function _a(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ju(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=_a(a):(s&=o,s!==0&&(i=_a(s)))}else o=t&~r,o!==0?i=_a(o):s!==0&&(i=_a(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Fi(e),r=1<<t,i|=n[t],e&=~r;return i}function GM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function VM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Fi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=GM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Fh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function m_(){var n=Rl;return Rl<<=1,!(Rl&4194240)&&(Rl=64),n}function of(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function gl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Fi(e),n[e]=t}function WM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Fi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function gp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Fi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var St=0;function g_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var v_,vp,__,x_,y_,Oh=!1,Pl=[],zr=null,Br=null,Hr=null,Va=new Map,Wa=new Map,Ir=[],XM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function s0(n,e){switch(n){case"focusin":case"focusout":zr=null;break;case"dragenter":case"dragleave":Br=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":Va.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wa.delete(e.pointerId)}}function Jo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=_l(e),e!==null&&vp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function YM(n,e,t,i,r){switch(e){case"focusin":return zr=Jo(zr,n,e,t,i,r),!0;case"dragenter":return Br=Jo(Br,n,e,t,i,r),!0;case"mouseover":return Hr=Jo(Hr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Va.set(s,Jo(Va.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Wa.set(s,Jo(Wa.get(s)||null,n,e,t,i,r)),!0}return!1}function M_(n){var e=ds(n.target);if(e!==null){var t=Cs(e);if(t!==null){if(e=t.tag,e===13){if(e=u_(t),e!==null){n.blockedOn=e,y_(n.priority,function(){__(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Iu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=kh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Ih=i,t.target.dispatchEvent(i),Ih=null}else return e=_l(t),e!==null&&vp(e),n.blockedOn=t,!1;e.shift()}return!0}function o0(n,e,t){Iu(n)&&t.delete(e)}function qM(){Oh=!1,zr!==null&&Iu(zr)&&(zr=null),Br!==null&&Iu(Br)&&(Br=null),Hr!==null&&Iu(Hr)&&(Hr=null),Va.forEach(o0),Wa.forEach(o0)}function Qo(n,e){n.blockedOn===e&&(n.blockedOn=null,Oh||(Oh=!0,li.unstable_scheduleCallback(li.unstable_NormalPriority,qM)))}function Xa(n){function e(r){return Qo(r,n)}if(0<Pl.length){Qo(Pl[0],n);for(var t=1;t<Pl.length;t++){var i=Pl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(zr!==null&&Qo(zr,n),Br!==null&&Qo(Br,n),Hr!==null&&Qo(Hr,n),Va.forEach(e),Wa.forEach(e),t=0;t<Ir.length;t++)i=Ir[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Ir.length&&(t=Ir[0],t.blockedOn===null);)M_(t),t.blockedOn===null&&Ir.shift()}var xo=yr.ReactCurrentBatchConfig,ec=!0;function $M(n,e,t,i){var r=St,s=xo.transition;xo.transition=null;try{St=1,_p(n,e,t,i)}finally{St=r,xo.transition=s}}function KM(n,e,t,i){var r=St,s=xo.transition;xo.transition=null;try{St=4,_p(n,e,t,i)}finally{St=r,xo.transition=s}}function _p(n,e,t,i){if(ec){var r=kh(n,e,t,i);if(r===null)gf(n,e,i,tc,t),s0(n,i);else if(YM(r,n,e,t,i))i.stopPropagation();else if(s0(n,i),e&4&&-1<XM.indexOf(n)){for(;r!==null;){var s=_l(r);if(s!==null&&v_(s),s=kh(n,e,t,i),s===null&&gf(n,e,i,tc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else gf(n,e,i,null,t)}}var tc=null;function kh(n,e,t,i){if(tc=null,n=pp(i),n=ds(n),n!==null)if(e=Cs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=u_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return tc=n,null}function S_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(FM()){case mp:return 1;case d_:return 4;case Qu:case OM:return 16;case p_:return 536870912;default:return 16}default:return 16}}var Ur=null,xp=null,Nu=null;function w_(){if(Nu)return Nu;var n,e=xp,t=e.length,i,r="value"in Ur?Ur.value:Ur.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Nu=r.slice(n,1<i?1-i:void 0)}function Du(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ll(){return!0}function a0(){return!1}function ci(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ll:a0,this.isPropagationStopped=a0,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),e}var Go={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yp=ci(Go),vl=zt({},Go,{view:0,detail:0}),ZM=ci(vl),af,lf,jo,Lc=zt({},vl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==jo&&(jo&&n.type==="mousemove"?(af=n.screenX-jo.screenX,lf=n.screenY-jo.screenY):lf=af=0,jo=n),af)},movementY:function(n){return"movementY"in n?n.movementY:lf}}),l0=ci(Lc),JM=zt({},Lc,{dataTransfer:0}),QM=ci(JM),jM=zt({},vl,{relatedTarget:0}),uf=ci(jM),eS=zt({},Go,{animationName:0,elapsedTime:0,pseudoElement:0}),tS=ci(eS),nS=zt({},Go,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),iS=ci(nS),rS=zt({},Go,{data:0}),u0=ci(rS),sS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},oS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},aS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=aS[n])?!!e[n]:!1}function Mp(){return lS}var uS=zt({},vl,{key:function(n){if(n.key){var e=sS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Du(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?oS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mp,charCode:function(n){return n.type==="keypress"?Du(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Du(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),cS=ci(uS),fS=zt({},Lc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),c0=ci(fS),hS=zt({},vl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mp}),dS=ci(hS),pS=zt({},Go,{propertyName:0,elapsedTime:0,pseudoElement:0}),mS=ci(pS),gS=zt({},Lc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),vS=ci(gS),_S=[9,13,27,32],Sp=mr&&"CompositionEvent"in window,Ra=null;mr&&"documentMode"in document&&(Ra=document.documentMode);var xS=mr&&"TextEvent"in window&&!Ra,E_=mr&&(!Sp||Ra&&8<Ra&&11>=Ra),f0=" ",h0=!1;function T_(n,e){switch(n){case"keyup":return _S.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function A_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var io=!1;function yS(n,e){switch(n){case"compositionend":return A_(e);case"keypress":return e.which!==32?null:(h0=!0,f0);case"textInput":return n=e.data,n===f0&&h0?null:n;default:return null}}function MS(n,e){if(io)return n==="compositionend"||!Sp&&T_(n,e)?(n=w_(),Nu=xp=Ur=null,io=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return E_&&e.locale!=="ko"?null:e.data;default:return null}}var SS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function d0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!SS[n.type]:e==="textarea"}function b_(n,e,t,i){r_(i),e=nc(e,"onChange"),0<e.length&&(t=new yp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ca=null,Ya=null;function wS(n){k_(n,0)}function Ic(n){var e=oo(n);if(Jv(e))return n}function ES(n,e){if(n==="change")return e}var R_=!1;if(mr){var cf;if(mr){var ff="oninput"in document;if(!ff){var p0=document.createElement("div");p0.setAttribute("oninput","return;"),ff=typeof p0.oninput=="function"}cf=ff}else cf=!1;R_=cf&&(!document.documentMode||9<document.documentMode)}function m0(){Ca&&(Ca.detachEvent("onpropertychange",C_),Ya=Ca=null)}function C_(n){if(n.propertyName==="value"&&Ic(Ya)){var e=[];b_(e,Ya,n,pp(n)),l_(wS,e)}}function TS(n,e,t){n==="focusin"?(m0(),Ca=e,Ya=t,Ca.attachEvent("onpropertychange",C_)):n==="focusout"&&m0()}function AS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ic(Ya)}function bS(n,e){if(n==="click")return Ic(e)}function RS(n,e){if(n==="input"||n==="change")return Ic(e)}function CS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ki=typeof Object.is=="function"?Object.is:CS;function qa(n,e){if(ki(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!yh.call(e,r)||!ki(n[r],e[r]))return!1}return!0}function g0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function v0(n,e){var t=g0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=g0(t)}}function P_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?P_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function L_(){for(var n=window,e=Ku();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Ku(n.document)}return e}function wp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function PS(n){var e=L_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&P_(t.ownerDocument.documentElement,t)){if(i!==null&&wp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=v0(t,s);var o=v0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var LS=mr&&"documentMode"in document&&11>=document.documentMode,ro=null,zh=null,Pa=null,Bh=!1;function _0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Bh||ro==null||ro!==Ku(i)||(i=ro,"selectionStart"in i&&wp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Pa&&qa(Pa,i)||(Pa=i,i=nc(zh,"onSelect"),0<i.length&&(e=new yp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ro)))}function Il(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var so={animationend:Il("Animation","AnimationEnd"),animationiteration:Il("Animation","AnimationIteration"),animationstart:Il("Animation","AnimationStart"),transitionend:Il("Transition","TransitionEnd")},hf={},I_={};mr&&(I_=document.createElement("div").style,"AnimationEvent"in window||(delete so.animationend.animation,delete so.animationiteration.animation,delete so.animationstart.animation),"TransitionEvent"in window||delete so.transitionend.transition);function Nc(n){if(hf[n])return hf[n];if(!so[n])return n;var e=so[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in I_)return hf[n]=e[t];return n}var N_=Nc("animationend"),D_=Nc("animationiteration"),U_=Nc("animationstart"),F_=Nc("transitionend"),O_=new Map,x0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function jr(n,e){O_.set(n,e),Rs(e,[n])}for(var df=0;df<x0.length;df++){var pf=x0[df],IS=pf.toLowerCase(),NS=pf[0].toUpperCase()+pf.slice(1);jr(IS,"on"+NS)}jr(N_,"onAnimationEnd");jr(D_,"onAnimationIteration");jr(U_,"onAnimationStart");jr("dblclick","onDoubleClick");jr("focusin","onFocus");jr("focusout","onBlur");jr(F_,"onTransitionEnd");Eo("onMouseEnter",["mouseout","mouseover"]);Eo("onMouseLeave",["mouseout","mouseover"]);Eo("onPointerEnter",["pointerout","pointerover"]);Eo("onPointerLeave",["pointerout","pointerover"]);Rs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),DS=new Set("cancel close invalid load scroll toggle".split(" ").concat(xa));function y0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,IM(i,e,void 0,n),n.currentTarget=null}function k_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;y0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;y0(r,a,u),s=l}}}if(Ju)throw n=Uh,Ju=!1,Uh=null,n}function bt(n,e){var t=e[Xh];t===void 0&&(t=e[Xh]=new Set);var i=n+"__bubble";t.has(i)||(z_(e,n,2,!1),t.add(i))}function mf(n,e,t){var i=0;e&&(i|=4),z_(t,n,i,e)}var Nl="_reactListening"+Math.random().toString(36).slice(2);function $a(n){if(!n[Nl]){n[Nl]=!0,Yv.forEach(function(t){t!=="selectionchange"&&(DS.has(t)||mf(t,!1,n),mf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Nl]||(e[Nl]=!0,mf("selectionchange",!1,e))}}function z_(n,e,t,i){switch(S_(e)){case 1:var r=$M;break;case 4:r=KM;break;default:r=_p}t=r.bind(null,e,t,n),r=void 0,!Dh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function gf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ds(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}l_(function(){var u=s,c=pp(t),h=[];e:{var d=O_.get(n);if(d!==void 0){var p=yp,m=n;switch(n){case"keypress":if(Du(t)===0)break e;case"keydown":case"keyup":p=cS;break;case"focusin":m="focus",p=uf;break;case"focusout":m="blur",p=uf;break;case"beforeblur":case"afterblur":p=uf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=l0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=QM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=dS;break;case N_:case D_:case U_:p=tS;break;case F_:p=mS;break;case"scroll":p=ZM;break;case"wheel":p=vS;break;case"copy":case"cut":case"paste":p=iS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=c0}var y=(e&4)!==0,v=!y&&n==="scroll",f=y?d!==null?d+"Capture":null:d;y=[];for(var g=u,x;g!==null;){x=g;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,f!==null&&(S=Ga(g,f),S!=null&&y.push(Ka(g,S,x)))),v)break;g=g.return}0<y.length&&(d=new p(d,m,null,t,c),h.push({event:d,listeners:y}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==Ih&&(m=t.relatedTarget||t.fromElement)&&(ds(m)||m[gr]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?ds(m):null,m!==null&&(v=Cs(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(y=l0,S="onMouseLeave",f="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(y=c0,S="onPointerLeave",f="onPointerEnter",g="pointer"),v=p==null?d:oo(p),x=m==null?d:oo(m),d=new y(S,g+"leave",p,t,c),d.target=v,d.relatedTarget=x,S=null,ds(c)===u&&(y=new y(f,g+"enter",m,t,c),y.target=x,y.relatedTarget=v,S=y),v=S,p&&m)t:{for(y=p,f=m,g=0,x=y;x;x=Is(x))g++;for(x=0,S=f;S;S=Is(S))x++;for(;0<g-x;)y=Is(y),g--;for(;0<x-g;)f=Is(f),x--;for(;g--;){if(y===f||f!==null&&y===f.alternate)break t;y=Is(y),f=Is(f)}y=null}else y=null;p!==null&&M0(h,d,p,y,!1),m!==null&&v!==null&&M0(h,v,m,y,!0)}}e:{if(d=u?oo(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var E=ES;else if(d0(d))if(R_)E=RS;else{E=AS;var w=TS}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=bS);if(E&&(E=E(n,u))){b_(h,E,t,c);break e}w&&w(n,d,u),n==="focusout"&&(w=d._wrapperState)&&w.controlled&&d.type==="number"&&bh(d,"number",d.value)}switch(w=u?oo(u):window,n){case"focusin":(d0(w)||w.contentEditable==="true")&&(ro=w,zh=u,Pa=null);break;case"focusout":Pa=zh=ro=null;break;case"mousedown":Bh=!0;break;case"contextmenu":case"mouseup":case"dragend":Bh=!1,_0(h,t,c);break;case"selectionchange":if(LS)break;case"keydown":case"keyup":_0(h,t,c)}var _;if(Sp)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else io?T_(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(E_&&t.locale!=="ko"&&(io||M!=="onCompositionStart"?M==="onCompositionEnd"&&io&&(_=w_()):(Ur=c,xp="value"in Ur?Ur.value:Ur.textContent,io=!0)),w=nc(u,M),0<w.length&&(M=new u0(M,n,null,t,c),h.push({event:M,listeners:w}),_?M.data=_:(_=A_(t),_!==null&&(M.data=_)))),(_=xS?yS(n,t):MS(n,t))&&(u=nc(u,"onBeforeInput"),0<u.length&&(c=new u0("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=_))}k_(h,e)})}function Ka(n,e,t){return{instance:n,listener:e,currentTarget:t}}function nc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ga(n,t),s!=null&&i.unshift(Ka(n,s,r)),s=Ga(n,e),s!=null&&i.push(Ka(n,s,r))),n=n.return}return i}function Is(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function M0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ga(t,s),l!=null&&o.unshift(Ka(t,l,a))):r||(l=Ga(t,s),l!=null&&o.push(Ka(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var US=/\r\n?/g,FS=/\u0000|\uFFFD/g;function S0(n){return(typeof n=="string"?n:""+n).replace(US,`
`).replace(FS,"")}function Dl(n,e,t){if(e=S0(e),S0(n)!==e&&t)throw Error(Ee(425))}function ic(){}var Hh=null,Gh=null;function Vh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Wh=typeof setTimeout=="function"?setTimeout:void 0,OS=typeof clearTimeout=="function"?clearTimeout:void 0,w0=typeof Promise=="function"?Promise:void 0,kS=typeof queueMicrotask=="function"?queueMicrotask:typeof w0<"u"?function(n){return w0.resolve(null).then(n).catch(zS)}:Wh;function zS(n){setTimeout(function(){throw n})}function vf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Xa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Xa(e)}function Gr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function E0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Vo=Math.random().toString(36).slice(2),Yi="__reactFiber$"+Vo,Za="__reactProps$"+Vo,gr="__reactContainer$"+Vo,Xh="__reactEvents$"+Vo,BS="__reactListeners$"+Vo,HS="__reactHandles$"+Vo;function ds(n){var e=n[Yi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[gr]||t[Yi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=E0(n);n!==null;){if(t=n[Yi])return t;n=E0(n)}return e}n=t,t=n.parentNode}return null}function _l(n){return n=n[Yi]||n[gr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function oo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Ee(33))}function Dc(n){return n[Za]||null}var Yh=[],ao=-1;function es(n){return{current:n}}function Ct(n){0>ao||(n.current=Yh[ao],Yh[ao]=null,ao--)}function At(n,e){ao++,Yh[ao]=n.current,n.current=e}var Kr={},Rn=es(Kr),Kn=es(!1),xs=Kr;function To(n,e){var t=n.type.contextTypes;if(!t)return Kr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Zn(n){return n=n.childContextTypes,n!=null}function rc(){Ct(Kn),Ct(Rn)}function T0(n,e,t){if(Rn.current!==Kr)throw Error(Ee(168));At(Rn,e),At(Kn,t)}function B_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ee(108,TM(n)||"Unknown",r));return zt({},t,i)}function sc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Kr,xs=Rn.current,At(Rn,n),At(Kn,Kn.current),!0}function A0(n,e,t){var i=n.stateNode;if(!i)throw Error(Ee(169));t?(n=B_(n,e,xs),i.__reactInternalMemoizedMergedChildContext=n,Ct(Kn),Ct(Rn),At(Rn,n)):Ct(Kn),At(Kn,t)}var lr=null,Uc=!1,_f=!1;function H_(n){lr===null?lr=[n]:lr.push(n)}function GS(n){Uc=!0,H_(n)}function ts(){if(!_f&&lr!==null){_f=!0;var n=0,e=St;try{var t=lr;for(St=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}lr=null,Uc=!1}catch(r){throw lr!==null&&(lr=lr.slice(n+1)),h_(mp,ts),r}finally{St=e,_f=!1}}return null}var lo=[],uo=0,oc=null,ac=0,pi=[],mi=0,ys=null,ur=1,cr="";function cs(n,e){lo[uo++]=ac,lo[uo++]=oc,oc=n,ac=e}function G_(n,e,t){pi[mi++]=ur,pi[mi++]=cr,pi[mi++]=ys,ys=n;var i=ur;n=cr;var r=32-Fi(i)-1;i&=~(1<<r),t+=1;var s=32-Fi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ur=1<<32-Fi(e)+r|t<<r|i,cr=s+n}else ur=1<<s|t<<r|i,cr=n}function Ep(n){n.return!==null&&(cs(n,1),G_(n,1,0))}function Tp(n){for(;n===oc;)oc=lo[--uo],lo[uo]=null,ac=lo[--uo],lo[uo]=null;for(;n===ys;)ys=pi[--mi],pi[mi]=null,cr=pi[--mi],pi[mi]=null,ur=pi[--mi],pi[mi]=null}var ai=null,oi=null,Lt=!1,Ii=null;function V_(n,e){var t=vi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function b0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ai=n,oi=Gr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ai=n,oi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ys!==null?{id:ur,overflow:cr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=vi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ai=n,oi=null,!0):!1;default:return!1}}function qh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function $h(n){if(Lt){var e=oi;if(e){var t=e;if(!b0(n,e)){if(qh(n))throw Error(Ee(418));e=Gr(t.nextSibling);var i=ai;e&&b0(n,e)?V_(i,t):(n.flags=n.flags&-4097|2,Lt=!1,ai=n)}}else{if(qh(n))throw Error(Ee(418));n.flags=n.flags&-4097|2,Lt=!1,ai=n}}}function R0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ai=n}function Ul(n){if(n!==ai)return!1;if(!Lt)return R0(n),Lt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Vh(n.type,n.memoizedProps)),e&&(e=oi)){if(qh(n))throw W_(),Error(Ee(418));for(;e;)V_(n,e),e=Gr(e.nextSibling)}if(R0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Ee(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){oi=Gr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}oi=null}}else oi=ai?Gr(n.stateNode.nextSibling):null;return!0}function W_(){for(var n=oi;n;)n=Gr(n.nextSibling)}function Ao(){oi=ai=null,Lt=!1}function Ap(n){Ii===null?Ii=[n]:Ii.push(n)}var VS=yr.ReactCurrentBatchConfig;function ea(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Ee(309));var i=t.stateNode}if(!i)throw Error(Ee(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Ee(284));if(!t._owner)throw Error(Ee(290,n))}return n}function Fl(n,e){throw n=Object.prototype.toString.call(e),Error(Ee(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function C0(n){var e=n._init;return e(n._payload)}function X_(n){function e(f,g){if(n){var x=f.deletions;x===null?(f.deletions=[g],f.flags|=16):x.push(g)}}function t(f,g){if(!n)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f,g){for(f=new Map;g!==null;)g.key!==null?f.set(g.key,g):f.set(g.index,g),g=g.sibling;return f}function r(f,g){return f=Yr(f,g),f.index=0,f.sibling=null,f}function s(f,g,x){return f.index=x,n?(x=f.alternate,x!==null?(x=x.index,x<g?(f.flags|=2,g):x):(f.flags|=2,g)):(f.flags|=1048576,g)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,g,x,S){return g===null||g.tag!==6?(g=Tf(x,f.mode,S),g.return=f,g):(g=r(g,x),g.return=f,g)}function l(f,g,x,S){var E=x.type;return E===no?c(f,g,x.props.children,S,x.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Cr&&C0(E)===g.type)?(S=r(g,x.props),S.ref=ea(f,g,x),S.return=f,S):(S=Hu(x.type,x.key,x.props,null,f.mode,S),S.ref=ea(f,g,x),S.return=f,S)}function u(f,g,x,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=Af(x,f.mode,S),g.return=f,g):(g=r(g,x.children||[]),g.return=f,g)}function c(f,g,x,S,E){return g===null||g.tag!==7?(g=vs(x,f.mode,S,E),g.return=f,g):(g=r(g,x),g.return=f,g)}function h(f,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Tf(""+g,f.mode,x),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Tl:return x=Hu(g.type,g.key,g.props,null,f.mode,x),x.ref=ea(f,null,g),x.return=f,x;case to:return g=Af(g,f.mode,x),g.return=f,g;case Cr:var S=g._init;return h(f,S(g._payload),x)}if(va(g)||Ko(g))return g=vs(g,f.mode,x,null),g.return=f,g;Fl(f,g)}return null}function d(f,g,x,S){var E=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:a(f,g,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Tl:return x.key===E?l(f,g,x,S):null;case to:return x.key===E?u(f,g,x,S):null;case Cr:return E=x._init,d(f,g,E(x._payload),S)}if(va(x)||Ko(x))return E!==null?null:c(f,g,x,S,null);Fl(f,x)}return null}function p(f,g,x,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return f=f.get(x)||null,a(g,f,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Tl:return f=f.get(S.key===null?x:S.key)||null,l(g,f,S,E);case to:return f=f.get(S.key===null?x:S.key)||null,u(g,f,S,E);case Cr:var w=S._init;return p(f,g,x,w(S._payload),E)}if(va(S)||Ko(S))return f=f.get(x)||null,c(g,f,S,E,null);Fl(g,S)}return null}function m(f,g,x,S){for(var E=null,w=null,_=g,M=g=0,R=null;_!==null&&M<x.length;M++){_.index>M?(R=_,_=null):R=_.sibling;var T=d(f,_,x[M],S);if(T===null){_===null&&(_=R);break}n&&_&&T.alternate===null&&e(f,_),g=s(T,g,M),w===null?E=T:w.sibling=T,w=T,_=R}if(M===x.length)return t(f,_),Lt&&cs(f,M),E;if(_===null){for(;M<x.length;M++)_=h(f,x[M],S),_!==null&&(g=s(_,g,M),w===null?E=_:w.sibling=_,w=_);return Lt&&cs(f,M),E}for(_=i(f,_);M<x.length;M++)R=p(_,f,M,x[M],S),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?M:R.key),g=s(R,g,M),w===null?E=R:w.sibling=R,w=R);return n&&_.forEach(function(C){return e(f,C)}),Lt&&cs(f,M),E}function y(f,g,x,S){var E=Ko(x);if(typeof E!="function")throw Error(Ee(150));if(x=E.call(x),x==null)throw Error(Ee(151));for(var w=E=null,_=g,M=g=0,R=null,T=x.next();_!==null&&!T.done;M++,T=x.next()){_.index>M?(R=_,_=null):R=_.sibling;var C=d(f,_,T.value,S);if(C===null){_===null&&(_=R);break}n&&_&&C.alternate===null&&e(f,_),g=s(C,g,M),w===null?E=C:w.sibling=C,w=C,_=R}if(T.done)return t(f,_),Lt&&cs(f,M),E;if(_===null){for(;!T.done;M++,T=x.next())T=h(f,T.value,S),T!==null&&(g=s(T,g,M),w===null?E=T:w.sibling=T,w=T);return Lt&&cs(f,M),E}for(_=i(f,_);!T.done;M++,T=x.next())T=p(_,f,M,T.value,S),T!==null&&(n&&T.alternate!==null&&_.delete(T.key===null?M:T.key),g=s(T,g,M),w===null?E=T:w.sibling=T,w=T);return n&&_.forEach(function(L){return e(f,L)}),Lt&&cs(f,M),E}function v(f,g,x,S){if(typeof x=="object"&&x!==null&&x.type===no&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Tl:e:{for(var E=x.key,w=g;w!==null;){if(w.key===E){if(E=x.type,E===no){if(w.tag===7){t(f,w.sibling),g=r(w,x.props.children),g.return=f,f=g;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Cr&&C0(E)===w.type){t(f,w.sibling),g=r(w,x.props),g.ref=ea(f,w,x),g.return=f,f=g;break e}t(f,w);break}else e(f,w);w=w.sibling}x.type===no?(g=vs(x.props.children,f.mode,S,x.key),g.return=f,f=g):(S=Hu(x.type,x.key,x.props,null,f.mode,S),S.ref=ea(f,g,x),S.return=f,f=S)}return o(f);case to:e:{for(w=x.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){t(f,g.sibling),g=r(g,x.children||[]),g.return=f,f=g;break e}else{t(f,g);break}else e(f,g);g=g.sibling}g=Af(x,f.mode,S),g.return=f,f=g}return o(f);case Cr:return w=x._init,v(f,g,w(x._payload),S)}if(va(x))return m(f,g,x,S);if(Ko(x))return y(f,g,x,S);Fl(f,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(t(f,g.sibling),g=r(g,x),g.return=f,f=g):(t(f,g),g=Tf(x,f.mode,S),g.return=f,f=g),o(f)):t(f,g)}return v}var bo=X_(!0),Y_=X_(!1),lc=es(null),uc=null,co=null,bp=null;function Rp(){bp=co=uc=null}function Cp(n){var e=lc.current;Ct(lc),n._currentValue=e}function Kh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function yo(n,e){uc=n,bp=co=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(qn=!0),n.firstContext=null)}function xi(n){var e=n._currentValue;if(bp!==n)if(n={context:n,memoizedValue:e,next:null},co===null){if(uc===null)throw Error(Ee(308));co=n,uc.dependencies={lanes:0,firstContext:n}}else co=co.next=n;return e}var ps=null;function Pp(n){ps===null?ps=[n]:ps.push(n)}function q_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Pp(e)):(t.next=r.next,r.next=t),e.interleaved=t,vr(n,i)}function vr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Pr=!1;function Lp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function $_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function hr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Vr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,gt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,vr(n,t)}return r=i.interleaved,r===null?(e.next=e,Pp(i)):(e.next=r.next,r.next=e),i.interleaved=e,vr(n,t)}function Uu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,gp(n,t)}}function P0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function cc(n,e,t,i){var r=n.updateQueue;Pr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,y=a;switch(d=e,p=t,y.tag){case 1:if(m=y.payload,typeof m=="function"){h=m.call(p,h,d);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,d=typeof m=="function"?m.call(p,h,d):m,d==null)break e;h=zt({},h,d);break e;case 2:Pr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ss|=o,n.lanes=o,n.memoizedState=h}}function L0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Ee(191,r));r.call(i)}}}var xl={},Ki=es(xl),Ja=es(xl),Qa=es(xl);function ms(n){if(n===xl)throw Error(Ee(174));return n}function Ip(n,e){switch(At(Qa,e),At(Ja,n),At(Ki,xl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ch(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Ch(e,n)}Ct(Ki),At(Ki,e)}function Ro(){Ct(Ki),Ct(Ja),Ct(Qa)}function K_(n){ms(Qa.current);var e=ms(Ki.current),t=Ch(e,n.type);e!==t&&(At(Ja,n),At(Ki,t))}function Np(n){Ja.current===n&&(Ct(Ki),Ct(Ja))}var Ut=es(0);function fc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xf=[];function Dp(){for(var n=0;n<xf.length;n++)xf[n]._workInProgressVersionPrimary=null;xf.length=0}var Fu=yr.ReactCurrentDispatcher,yf=yr.ReactCurrentBatchConfig,Ms=0,kt=null,jt=null,an=null,hc=!1,La=!1,ja=0,WS=0;function xn(){throw Error(Ee(321))}function Up(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ki(n[t],e[t]))return!1;return!0}function Fp(n,e,t,i,r,s){if(Ms=s,kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Fu.current=n===null||n.memoizedState===null?$S:KS,n=t(i,r),La){s=0;do{if(La=!1,ja=0,25<=s)throw Error(Ee(301));s+=1,an=jt=null,e.updateQueue=null,Fu.current=ZS,n=t(i,r)}while(La)}if(Fu.current=dc,e=jt!==null&&jt.next!==null,Ms=0,an=jt=kt=null,hc=!1,e)throw Error(Ee(300));return n}function Op(){var n=ja!==0;return ja=0,n}function Wi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?kt.memoizedState=an=n:an=an.next=n,an}function yi(){if(jt===null){var n=kt.alternate;n=n!==null?n.memoizedState:null}else n=jt.next;var e=an===null?kt.memoizedState:an.next;if(e!==null)an=e,jt=n;else{if(n===null)throw Error(Ee(310));jt=n,n={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},an===null?kt.memoizedState=an=n:an=an.next=n}return an}function el(n,e){return typeof e=="function"?e(n):e}function Mf(n){var e=yi(),t=e.queue;if(t===null)throw Error(Ee(311));t.lastRenderedReducer=n;var i=jt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Ms&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,kt.lanes|=c,Ss|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,ki(i,e.memoizedState)||(qn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,kt.lanes|=s,Ss|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Sf(n){var e=yi(),t=e.queue;if(t===null)throw Error(Ee(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);ki(s,e.memoizedState)||(qn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Z_(){}function J_(n,e){var t=kt,i=yi(),r=e(),s=!ki(i.memoizedState,r);if(s&&(i.memoizedState=r,qn=!0),i=i.queue,kp(ex.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||an!==null&&an.memoizedState.tag&1){if(t.flags|=2048,tl(9,j_.bind(null,t,i,r,e),void 0,null),un===null)throw Error(Ee(349));Ms&30||Q_(t,e,r)}return r}function Q_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function j_(n,e,t,i){e.value=t,e.getSnapshot=i,tx(e)&&nx(n)}function ex(n,e,t){return t(function(){tx(e)&&nx(n)})}function tx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ki(n,t)}catch{return!0}}function nx(n){var e=vr(n,1);e!==null&&Oi(e,n,1,-1)}function I0(n){var e=Wi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:el,lastRenderedState:n},e.queue=n,n=n.dispatch=qS.bind(null,kt,n),[e.memoizedState,n]}function tl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function ix(){return yi().memoizedState}function Ou(n,e,t,i){var r=Wi();kt.flags|=n,r.memoizedState=tl(1|e,t,void 0,i===void 0?null:i)}function Fc(n,e,t,i){var r=yi();i=i===void 0?null:i;var s=void 0;if(jt!==null){var o=jt.memoizedState;if(s=o.destroy,i!==null&&Up(i,o.deps)){r.memoizedState=tl(e,t,s,i);return}}kt.flags|=n,r.memoizedState=tl(1|e,t,s,i)}function N0(n,e){return Ou(8390656,8,n,e)}function kp(n,e){return Fc(2048,8,n,e)}function rx(n,e){return Fc(4,2,n,e)}function sx(n,e){return Fc(4,4,n,e)}function ox(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function ax(n,e,t){return t=t!=null?t.concat([n]):null,Fc(4,4,ox.bind(null,e,n),t)}function zp(){}function lx(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Up(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function ux(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Up(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function cx(n,e,t){return Ms&21?(ki(t,e)||(t=m_(),kt.lanes|=t,Ss|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,qn=!0),n.memoizedState=t)}function XS(n,e){var t=St;St=t!==0&&4>t?t:4,n(!0);var i=yf.transition;yf.transition={};try{n(!1),e()}finally{St=t,yf.transition=i}}function fx(){return yi().memoizedState}function YS(n,e,t){var i=Xr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},hx(n))dx(e,t);else if(t=q_(n,e,t,i),t!==null){var r=On();Oi(t,n,i,r),px(t,e,i)}}function qS(n,e,t){var i=Xr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(hx(n))dx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,ki(a,o)){var l=e.interleaved;l===null?(r.next=r,Pp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=q_(n,e,r,i),t!==null&&(r=On(),Oi(t,n,i,r),px(t,e,i))}}function hx(n){var e=n.alternate;return n===kt||e!==null&&e===kt}function dx(n,e){La=hc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function px(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,gp(n,t)}}var dc={readContext:xi,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},$S={readContext:xi,useCallback:function(n,e){return Wi().memoizedState=[n,e===void 0?null:e],n},useContext:xi,useEffect:N0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Ou(4194308,4,ox.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Ou(4194308,4,n,e)},useInsertionEffect:function(n,e){return Ou(4,2,n,e)},useMemo:function(n,e){var t=Wi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Wi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=YS.bind(null,kt,n),[i.memoizedState,n]},useRef:function(n){var e=Wi();return n={current:n},e.memoizedState=n},useState:I0,useDebugValue:zp,useDeferredValue:function(n){return Wi().memoizedState=n},useTransition:function(){var n=I0(!1),e=n[0];return n=XS.bind(null,n[1]),Wi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=kt,r=Wi();if(Lt){if(t===void 0)throw Error(Ee(407));t=t()}else{if(t=e(),un===null)throw Error(Ee(349));Ms&30||Q_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,N0(ex.bind(null,i,s,n),[n]),i.flags|=2048,tl(9,j_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Wi(),e=un.identifierPrefix;if(Lt){var t=cr,i=ur;t=(i&~(1<<32-Fi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=ja++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=WS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},KS={readContext:xi,useCallback:lx,useContext:xi,useEffect:kp,useImperativeHandle:ax,useInsertionEffect:rx,useLayoutEffect:sx,useMemo:ux,useReducer:Mf,useRef:ix,useState:function(){return Mf(el)},useDebugValue:zp,useDeferredValue:function(n){var e=yi();return cx(e,jt.memoizedState,n)},useTransition:function(){var n=Mf(el)[0],e=yi().memoizedState;return[n,e]},useMutableSource:Z_,useSyncExternalStore:J_,useId:fx,unstable_isNewReconciler:!1},ZS={readContext:xi,useCallback:lx,useContext:xi,useEffect:kp,useImperativeHandle:ax,useInsertionEffect:rx,useLayoutEffect:sx,useMemo:ux,useReducer:Sf,useRef:ix,useState:function(){return Sf(el)},useDebugValue:zp,useDeferredValue:function(n){var e=yi();return jt===null?e.memoizedState=n:cx(e,jt.memoizedState,n)},useTransition:function(){var n=Sf(el)[0],e=yi().memoizedState;return[n,e]},useMutableSource:Z_,useSyncExternalStore:J_,useId:fx,unstable_isNewReconciler:!1};function Pi(n,e){if(n&&n.defaultProps){e=zt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Zh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:zt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Oc={isMounted:function(n){return(n=n._reactInternals)?Cs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=On(),r=Xr(n),s=hr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Vr(n,s,r),e!==null&&(Oi(e,n,r,i),Uu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=On(),r=Xr(n),s=hr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Vr(n,s,r),e!==null&&(Oi(e,n,r,i),Uu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=On(),i=Xr(n),r=hr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Vr(n,r,i),e!==null&&(Oi(e,n,i,t),Uu(e,n,i))}};function D0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!qa(t,i)||!qa(r,s):!0}function mx(n,e,t){var i=!1,r=Kr,s=e.contextType;return typeof s=="object"&&s!==null?s=xi(s):(r=Zn(e)?xs:Rn.current,i=e.contextTypes,s=(i=i!=null)?To(n,r):Kr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Oc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function U0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Oc.enqueueReplaceState(e,e.state,null)}function Jh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Lp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=xi(s):(s=Zn(e)?xs:Rn.current,r.context=To(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Zh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Oc.enqueueReplaceState(r,r.state,null),cc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Co(n,e){try{var t="",i=e;do t+=EM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function wf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Qh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var JS=typeof WeakMap=="function"?WeakMap:Map;function gx(n,e,t){t=hr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){mc||(mc=!0,ld=i),Qh(n,e)},t}function vx(n,e,t){t=hr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Qh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Qh(n,e),typeof i!="function"&&(Wr===null?Wr=new Set([this]):Wr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function F0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new JS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=f1.bind(null,n,e,t),e.then(n,n))}function O0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function k0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=hr(-1,1),e.tag=2,Vr(t,e,1))),t.lanes|=1),n)}var QS=yr.ReactCurrentOwner,qn=!1;function Dn(n,e,t,i){e.child=n===null?Y_(e,null,t,i):bo(e,n.child,t,i)}function z0(n,e,t,i,r){t=t.render;var s=e.ref;return yo(e,r),i=Fp(n,e,t,i,s,r),t=Op(),n!==null&&!qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,_r(n,e,r)):(Lt&&t&&Ep(e),e.flags|=1,Dn(n,e,i,r),e.child)}function B0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!qp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,_x(n,e,s,i,r)):(n=Hu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:qa,t(o,i)&&n.ref===e.ref)return _r(n,e,r)}return e.flags|=1,n=Yr(s,i),n.ref=e.ref,n.return=e,e.child=n}function _x(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(qa(s,i)&&n.ref===e.ref)if(qn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(qn=!0);else return e.lanes=n.lanes,_r(n,e,r)}return jh(n,e,t,i,r)}function xx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},At(ho,ii),ii|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,At(ho,ii),ii|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,At(ho,ii),ii|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,At(ho,ii),ii|=i;return Dn(n,e,r,t),e.child}function yx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function jh(n,e,t,i,r){var s=Zn(t)?xs:Rn.current;return s=To(e,s),yo(e,r),t=Fp(n,e,t,i,s,r),i=Op(),n!==null&&!qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,_r(n,e,r)):(Lt&&i&&Ep(e),e.flags|=1,Dn(n,e,t,r),e.child)}function H0(n,e,t,i,r){if(Zn(t)){var s=!0;sc(e)}else s=!1;if(yo(e,r),e.stateNode===null)ku(n,e),mx(e,t,i),Jh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=xi(u):(u=Zn(t)?xs:Rn.current,u=To(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&U0(e,o,i,u),Pr=!1;var d=e.memoizedState;o.state=d,cc(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Kn.current||Pr?(typeof c=="function"&&(Zh(e,t,c,i),l=e.memoizedState),(a=Pr||D0(e,t,a,i,d,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,$_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Pi(e.type,a),o.props=u,h=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=xi(l):(l=Zn(t)?xs:Rn.current,l=To(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&U0(e,o,i,l),Pr=!1,d=e.memoizedState,o.state=d,cc(e,i,o,r);var m=e.memoizedState;a!==h||d!==m||Kn.current||Pr?(typeof p=="function"&&(Zh(e,t,p,i),m=e.memoizedState),(u=Pr||D0(e,t,u,i,d,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return ed(n,e,t,i,s,r)}function ed(n,e,t,i,r,s){yx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&A0(e,t,!1),_r(n,e,s);i=e.stateNode,QS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=bo(e,n.child,null,s),e.child=bo(e,null,a,s)):Dn(n,e,a,s),e.memoizedState=i.state,r&&A0(e,t,!0),e.child}function Mx(n){var e=n.stateNode;e.pendingContext?T0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&T0(n,e.context,!1),Ip(n,e.containerInfo)}function G0(n,e,t,i,r){return Ao(),Ap(r),e.flags|=256,Dn(n,e,t,i),e.child}var td={dehydrated:null,treeContext:null,retryLane:0};function nd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Sx(n,e,t){var i=e.pendingProps,r=Ut.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),At(Ut,r&1),n===null)return $h(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Bc(o,i,0,null),n=vs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=nd(t),e.memoizedState=td,n):Bp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return jS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Yr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Yr(a,s):(s=vs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?nd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=td,i}return s=n.child,n=s.sibling,i=Yr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Bp(n,e){return e=Bc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Ol(n,e,t,i){return i!==null&&Ap(i),bo(e,n.child,null,t),n=Bp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function jS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=wf(Error(Ee(422))),Ol(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Bc({mode:"visible",children:i.children},r,0,null),s=vs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&bo(e,n.child,null,o),e.child.memoizedState=nd(o),e.memoizedState=td,s);if(!(e.mode&1))return Ol(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ee(419)),i=wf(s,i,void 0),Ol(n,e,o,i)}if(a=(o&n.childLanes)!==0,qn||a){if(i=un,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,vr(n,r),Oi(i,n,r,-1))}return Yp(),i=wf(Error(Ee(421))),Ol(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=h1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,oi=Gr(r.nextSibling),ai=e,Lt=!0,Ii=null,n!==null&&(pi[mi++]=ur,pi[mi++]=cr,pi[mi++]=ys,ur=n.id,cr=n.overflow,ys=e),e=Bp(e,i.children),e.flags|=4096,e)}function V0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Kh(n.return,e,t)}function Ef(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function wx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Dn(n,e,i.children,t),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&V0(n,t,e);else if(n.tag===19)V0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(At(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&fc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Ef(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&fc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Ef(e,!0,t,null,s);break;case"together":Ef(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ku(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function _r(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ss|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Ee(153));if(e.child!==null){for(n=e.child,t=Yr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Yr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function e1(n,e,t){switch(e.tag){case 3:Mx(e),Ao();break;case 5:K_(e);break;case 1:Zn(e.type)&&sc(e);break;case 4:Ip(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;At(lc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(At(Ut,Ut.current&1),e.flags|=128,null):t&e.child.childLanes?Sx(n,e,t):(At(Ut,Ut.current&1),n=_r(n,e,t),n!==null?n.sibling:null);At(Ut,Ut.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return wx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),At(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,xx(n,e,t)}return _r(n,e,t)}var Ex,id,Tx,Ax;Ex=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};id=function(){};Tx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ms(Ki.current);var s=null;switch(t){case"input":r=Th(n,r),i=Th(n,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=Rh(n,r),i=Rh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=ic)}Ph(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ba.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ba.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&bt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Ax=function(n,e,t,i){t!==i&&(e.flags|=4)};function ta(n,e){if(!Lt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function yn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function t1(n,e,t){var i=e.pendingProps;switch(Tp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Zn(e.type)&&rc(),yn(e),null;case 3:return i=e.stateNode,Ro(),Ct(Kn),Ct(Rn),Dp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Ul(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ii!==null&&(fd(Ii),Ii=null))),id(n,e),yn(e),null;case 5:Np(e);var r=ms(Qa.current);if(t=e.type,n!==null&&e.stateNode!=null)Tx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ee(166));return yn(e),null}if(n=ms(Ki.current),Ul(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Yi]=e,i[Za]=s,n=(e.mode&1)!==0,t){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<xa.length;r++)bt(xa[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":Qm(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":e0(i,s),bt("invalid",i)}Ph(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Dl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Dl(i.textContent,a,n),r=["children",""+a]):Ba.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&bt("scroll",i)}switch(t){case"input":Al(i),jm(i,s,!0);break;case"textarea":Al(i),t0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ic)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=e_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Yi]=e,n[Za]=i,Ex(n,e,!1,!1),e.stateNode=n;e:{switch(o=Lh(t,i),t){case"dialog":bt("cancel",n),bt("close",n),r=i;break;case"iframe":case"object":case"embed":bt("load",n),r=i;break;case"video":case"audio":for(r=0;r<xa.length;r++)bt(xa[r],n);r=i;break;case"source":bt("error",n),r=i;break;case"img":case"image":case"link":bt("error",n),bt("load",n),r=i;break;case"details":bt("toggle",n),r=i;break;case"input":Qm(n,i),r=Th(n,i),bt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),bt("invalid",n);break;case"textarea":e0(n,i),r=Rh(n,i),bt("invalid",n);break;default:r=i}Ph(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?i_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&t_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ha(n,l):typeof l=="number"&&Ha(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ba.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",n):l!=null&&cp(n,s,l,o))}switch(t){case"input":Al(n),jm(n,i,!1);break;case"textarea":Al(n),t0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+$r(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?go(n,!!i.multiple,s,!1):i.defaultValue!=null&&go(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=ic)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(n&&e.stateNode!=null)Ax(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ee(166));if(t=ms(Qa.current),ms(Ki.current),Ul(e)){if(i=e.stateNode,t=e.memoizedProps,i[Yi]=e,(s=i.nodeValue!==t)&&(n=ai,n!==null))switch(n.tag){case 3:Dl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Dl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Yi]=e,e.stateNode=i}return yn(e),null;case 13:if(Ct(Ut),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Lt&&oi!==null&&e.mode&1&&!(e.flags&128))W_(),Ao(),e.flags|=98560,s=!1;else if(s=Ul(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Ee(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ee(317));s[Yi]=e}else Ao(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;yn(e),s=!1}else Ii!==null&&(fd(Ii),Ii=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ut.current&1?en===0&&(en=3):Yp())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return Ro(),id(n,e),n===null&&$a(e.stateNode.containerInfo),yn(e),null;case 10:return Cp(e.type._context),yn(e),null;case 17:return Zn(e.type)&&rc(),yn(e),null;case 19:if(Ct(Ut),s=e.memoizedState,s===null)return yn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ta(s,!1);else{if(en!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=fc(n),o!==null){for(e.flags|=128,ta(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return At(Ut,Ut.current&1|2),e.child}n=n.sibling}s.tail!==null&&Wt()>Po&&(e.flags|=128,i=!0,ta(s,!1),e.lanes=4194304)}else{if(!i)if(n=fc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ta(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Lt)return yn(e),null}else 2*Wt()-s.renderingStartTime>Po&&t!==1073741824&&(e.flags|=128,i=!0,ta(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Wt(),e.sibling=null,t=Ut.current,At(Ut,i?t&1|2:t&1),e):(yn(e),null);case 22:case 23:return Xp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ii&1073741824&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(Ee(156,e.tag))}function n1(n,e){switch(Tp(e),e.tag){case 1:return Zn(e.type)&&rc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ro(),Ct(Kn),Ct(Rn),Dp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Np(e),null;case 13:if(Ct(Ut),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Ee(340));Ao()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ct(Ut),null;case 4:return Ro(),null;case 10:return Cp(e.type._context),null;case 22:case 23:return Xp(),null;case 24:return null;default:return null}}var kl=!1,wn=!1,i1=typeof WeakSet=="function"?WeakSet:Set,He=null;function fo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ht(n,e,i)}else t.current=null}function rd(n,e,t){try{t()}catch(i){Ht(n,e,i)}}var W0=!1;function r1(n,e){if(Hh=ec,n=L_(),wp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,d=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===n)break t;if(d===t&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Gh={focusedElem:n,selectionRange:t},ec=!1,He=e;He!==null;)if(e=He,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,He=n;else for(;He!==null;){e=He;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,v=m.memoizedState,f=e.stateNode,g=f.getSnapshotBeforeUpdate(e.elementType===e.type?y:Pi(e.type,y),v);f.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ee(163))}}catch(S){Ht(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,He=n;break}He=e.return}return m=W0,W0=!1,m}function Ia(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&rd(e,t,s)}r=r.next}while(r!==i)}}function kc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function sd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function bx(n){var e=n.alternate;e!==null&&(n.alternate=null,bx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Yi],delete e[Za],delete e[Xh],delete e[BS],delete e[HS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Rx(n){return n.tag===5||n.tag===3||n.tag===4}function X0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Rx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function od(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=ic));else if(i!==4&&(n=n.child,n!==null))for(od(n,e,t),n=n.sibling;n!==null;)od(n,e,t),n=n.sibling}function ad(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(ad(n,e,t),n=n.sibling;n!==null;)ad(n,e,t),n=n.sibling}var fn=null,Li=!1;function wr(n,e,t){for(t=t.child;t!==null;)Cx(n,e,t),t=t.sibling}function Cx(n,e,t){if($i&&typeof $i.onCommitFiberUnmount=="function")try{$i.onCommitFiberUnmount(Pc,t)}catch{}switch(t.tag){case 5:wn||fo(t,e);case 6:var i=fn,r=Li;fn=null,wr(n,e,t),fn=i,Li=r,fn!==null&&(Li?(n=fn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):fn.removeChild(t.stateNode));break;case 18:fn!==null&&(Li?(n=fn,t=t.stateNode,n.nodeType===8?vf(n.parentNode,t):n.nodeType===1&&vf(n,t),Xa(n)):vf(fn,t.stateNode));break;case 4:i=fn,r=Li,fn=t.stateNode.containerInfo,Li=!0,wr(n,e,t),fn=i,Li=r;break;case 0:case 11:case 14:case 15:if(!wn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&rd(t,e,o),r=r.next}while(r!==i)}wr(n,e,t);break;case 1:if(!wn&&(fo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Ht(t,e,a)}wr(n,e,t);break;case 21:wr(n,e,t);break;case 22:t.mode&1?(wn=(i=wn)||t.memoizedState!==null,wr(n,e,t),wn=i):wr(n,e,t);break;default:wr(n,e,t)}}function Y0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new i1),e.forEach(function(i){var r=d1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ei(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:fn=a.stateNode,Li=!1;break e;case 3:fn=a.stateNode.containerInfo,Li=!0;break e;case 4:fn=a.stateNode.containerInfo,Li=!0;break e}a=a.return}if(fn===null)throw Error(Ee(160));Cx(s,o,r),fn=null,Li=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ht(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Px(e,n),e=e.sibling}function Px(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ei(e,n),Hi(n),i&4){try{Ia(3,n,n.return),kc(3,n)}catch(y){Ht(n,n.return,y)}try{Ia(5,n,n.return)}catch(y){Ht(n,n.return,y)}}break;case 1:Ei(e,n),Hi(n),i&512&&t!==null&&fo(t,t.return);break;case 5:if(Ei(e,n),Hi(n),i&512&&t!==null&&fo(t,t.return),n.flags&32){var r=n.stateNode;try{Ha(r,"")}catch(y){Ht(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Qv(r,s),Lh(a,o);var u=Lh(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?i_(r,h):c==="dangerouslySetInnerHTML"?t_(r,h):c==="children"?Ha(r,h):cp(r,c,h,u)}switch(a){case"input":Ah(r,s);break;case"textarea":jv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?go(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?go(r,!!s.multiple,s.defaultValue,!0):go(r,!!s.multiple,s.multiple?[]:"",!1))}r[Za]=s}catch(y){Ht(n,n.return,y)}}break;case 6:if(Ei(e,n),Hi(n),i&4){if(n.stateNode===null)throw Error(Ee(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){Ht(n,n.return,y)}}break;case 3:if(Ei(e,n),Hi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Xa(e.containerInfo)}catch(y){Ht(n,n.return,y)}break;case 4:Ei(e,n),Hi(n);break;case 13:Ei(e,n),Hi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Vp=Wt())),i&4&&Y0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(wn=(u=wn)||c,Ei(e,n),wn=u):Ei(e,n),Hi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(He=n,c=n.child;c!==null;){for(h=He=c;He!==null;){switch(d=He,p=d.child,d.tag){case 0:case 11:case 14:case 15:Ia(4,d,d.return);break;case 1:fo(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){Ht(i,t,y)}}break;case 5:fo(d,d.return);break;case 22:if(d.memoizedState!==null){$0(h);continue}}p!==null?(p.return=d,He=p):$0(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=n_("display",o))}catch(y){Ht(n,n.return,y)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(y){Ht(n,n.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ei(e,n),Hi(n),i&4&&Y0(n);break;case 21:break;default:Ei(e,n),Hi(n)}}function Hi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Rx(t)){var i=t;break e}t=t.return}throw Error(Ee(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ha(r,""),i.flags&=-33);var s=X0(n);ad(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=X0(n);od(n,a,o);break;default:throw Error(Ee(161))}}catch(l){Ht(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function s1(n,e,t){He=n,Lx(n)}function Lx(n,e,t){for(var i=(n.mode&1)!==0;He!==null;){var r=He,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||kl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||wn;a=kl;var u=wn;if(kl=o,(wn=l)&&!u)for(He=r;He!==null;)o=He,l=o.child,o.tag===22&&o.memoizedState!==null?K0(r):l!==null?(l.return=o,He=l):K0(r);for(;s!==null;)He=s,Lx(s),s=s.sibling;He=r,kl=a,wn=u}q0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,He=s):q0(n)}}function q0(n){for(;He!==null;){var e=He;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:wn||kc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!wn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Pi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&L0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}L0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Xa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ee(163))}wn||e.flags&512&&sd(e)}catch(d){Ht(e,e.return,d)}}if(e===n){He=null;break}if(t=e.sibling,t!==null){t.return=e.return,He=t;break}He=e.return}}function $0(n){for(;He!==null;){var e=He;if(e===n){He=null;break}var t=e.sibling;if(t!==null){t.return=e.return,He=t;break}He=e.return}}function K0(n){for(;He!==null;){var e=He;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{kc(4,e)}catch(l){Ht(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ht(e,r,l)}}var s=e.return;try{sd(e)}catch(l){Ht(e,s,l)}break;case 5:var o=e.return;try{sd(e)}catch(l){Ht(e,o,l)}}}catch(l){Ht(e,e.return,l)}if(e===n){He=null;break}var a=e.sibling;if(a!==null){a.return=e.return,He=a;break}He=e.return}}var o1=Math.ceil,pc=yr.ReactCurrentDispatcher,Hp=yr.ReactCurrentOwner,_i=yr.ReactCurrentBatchConfig,gt=0,un=null,Jt=null,pn=0,ii=0,ho=es(0),en=0,nl=null,Ss=0,zc=0,Gp=0,Na=null,Wn=null,Vp=0,Po=1/0,ar=null,mc=!1,ld=null,Wr=null,zl=!1,Fr=null,gc=0,Da=0,ud=null,zu=-1,Bu=0;function On(){return gt&6?Wt():zu!==-1?zu:zu=Wt()}function Xr(n){return n.mode&1?gt&2&&pn!==0?pn&-pn:VS.transition!==null?(Bu===0&&(Bu=m_()),Bu):(n=St,n!==0||(n=window.event,n=n===void 0?16:S_(n.type)),n):1}function Oi(n,e,t,i){if(50<Da)throw Da=0,ud=null,Error(Ee(185));gl(n,t,i),(!(gt&2)||n!==un)&&(n===un&&(!(gt&2)&&(zc|=t),en===4&&Nr(n,pn)),Jn(n,i),t===1&&gt===0&&!(e.mode&1)&&(Po=Wt()+500,Uc&&ts()))}function Jn(n,e){var t=n.callbackNode;VM(n,e);var i=ju(n,n===un?pn:0);if(i===0)t!==null&&r0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&r0(t),e===1)n.tag===0?GS(Z0.bind(null,n)):H_(Z0.bind(null,n)),kS(function(){!(gt&6)&&ts()}),t=null;else{switch(g_(i)){case 1:t=mp;break;case 4:t=d_;break;case 16:t=Qu;break;case 536870912:t=p_;break;default:t=Qu}t=zx(t,Ix.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Ix(n,e){if(zu=-1,Bu=0,gt&6)throw Error(Ee(327));var t=n.callbackNode;if(Mo()&&n.callbackNode!==t)return null;var i=ju(n,n===un?pn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=vc(n,i);else{e=i;var r=gt;gt|=2;var s=Dx();(un!==n||pn!==e)&&(ar=null,Po=Wt()+500,gs(n,e));do try{u1();break}catch(a){Nx(n,a)}while(!0);Rp(),pc.current=s,gt=r,Jt!==null?e=0:(un=null,pn=0,e=en)}if(e!==0){if(e===2&&(r=Fh(n),r!==0&&(i=r,e=cd(n,r))),e===1)throw t=nl,gs(n,0),Nr(n,i),Jn(n,Wt()),t;if(e===6)Nr(n,i);else{if(r=n.current.alternate,!(i&30)&&!a1(r)&&(e=vc(n,i),e===2&&(s=Fh(n),s!==0&&(i=s,e=cd(n,s))),e===1))throw t=nl,gs(n,0),Nr(n,i),Jn(n,Wt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Ee(345));case 2:fs(n,Wn,ar);break;case 3:if(Nr(n,i),(i&130023424)===i&&(e=Vp+500-Wt(),10<e)){if(ju(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){On(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Wh(fs.bind(null,n,Wn,ar),e);break}fs(n,Wn,ar);break;case 4:if(Nr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Fi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Wt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*o1(i/1960))-i,10<i){n.timeoutHandle=Wh(fs.bind(null,n,Wn,ar),i);break}fs(n,Wn,ar);break;case 5:fs(n,Wn,ar);break;default:throw Error(Ee(329))}}}return Jn(n,Wt()),n.callbackNode===t?Ix.bind(null,n):null}function cd(n,e){var t=Na;return n.current.memoizedState.isDehydrated&&(gs(n,e).flags|=256),n=vc(n,e),n!==2&&(e=Wn,Wn=t,e!==null&&fd(e)),n}function fd(n){Wn===null?Wn=n:Wn.push.apply(Wn,n)}function a1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!ki(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Nr(n,e){for(e&=~Gp,e&=~zc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Fi(e),i=1<<t;n[t]=-1,e&=~i}}function Z0(n){if(gt&6)throw Error(Ee(327));Mo();var e=ju(n,0);if(!(e&1))return Jn(n,Wt()),null;var t=vc(n,e);if(n.tag!==0&&t===2){var i=Fh(n);i!==0&&(e=i,t=cd(n,i))}if(t===1)throw t=nl,gs(n,0),Nr(n,e),Jn(n,Wt()),t;if(t===6)throw Error(Ee(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,fs(n,Wn,ar),Jn(n,Wt()),null}function Wp(n,e){var t=gt;gt|=1;try{return n(e)}finally{gt=t,gt===0&&(Po=Wt()+500,Uc&&ts())}}function ws(n){Fr!==null&&Fr.tag===0&&!(gt&6)&&Mo();var e=gt;gt|=1;var t=_i.transition,i=St;try{if(_i.transition=null,St=1,n)return n()}finally{St=i,_i.transition=t,gt=e,!(gt&6)&&ts()}}function Xp(){ii=ho.current,Ct(ho)}function gs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,OS(t)),Jt!==null)for(t=Jt.return;t!==null;){var i=t;switch(Tp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&rc();break;case 3:Ro(),Ct(Kn),Ct(Rn),Dp();break;case 5:Np(i);break;case 4:Ro();break;case 13:Ct(Ut);break;case 19:Ct(Ut);break;case 10:Cp(i.type._context);break;case 22:case 23:Xp()}t=t.return}if(un=n,Jt=n=Yr(n.current,null),pn=ii=e,en=0,nl=null,Gp=zc=Ss=0,Wn=Na=null,ps!==null){for(e=0;e<ps.length;e++)if(t=ps[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ps=null}return n}function Nx(n,e){do{var t=Jt;try{if(Rp(),Fu.current=dc,hc){for(var i=kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}hc=!1}if(Ms=0,an=jt=kt=null,La=!1,ja=0,Hp.current=null,t===null||t.return===null){en=1,nl=e,Jt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=pn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=O0(o);if(p!==null){p.flags&=-257,k0(p,o,a,s,e),p.mode&1&&F0(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){F0(s,u,e),Yp();break e}l=Error(Ee(426))}}else if(Lt&&a.mode&1){var v=O0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),k0(v,o,a,s,e),Ap(Co(l,a));break e}}s=l=Co(l,a),en!==4&&(en=2),Na===null?Na=[s]:Na.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=gx(s,l,e);P0(s,f);break e;case 1:a=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Wr===null||!Wr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=vx(s,a,e);P0(s,S);break e}}s=s.return}while(s!==null)}Fx(t)}catch(E){e=E,Jt===t&&t!==null&&(Jt=t=t.return);continue}break}while(!0)}function Dx(){var n=pc.current;return pc.current=dc,n===null?dc:n}function Yp(){(en===0||en===3||en===2)&&(en=4),un===null||!(Ss&268435455)&&!(zc&268435455)||Nr(un,pn)}function vc(n,e){var t=gt;gt|=2;var i=Dx();(un!==n||pn!==e)&&(ar=null,gs(n,e));do try{l1();break}catch(r){Nx(n,r)}while(!0);if(Rp(),gt=t,pc.current=i,Jt!==null)throw Error(Ee(261));return un=null,pn=0,en}function l1(){for(;Jt!==null;)Ux(Jt)}function u1(){for(;Jt!==null&&!DM();)Ux(Jt)}function Ux(n){var e=kx(n.alternate,n,ii);n.memoizedProps=n.pendingProps,e===null?Fx(n):Jt=e,Hp.current=null}function Fx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=n1(t,e),t!==null){t.flags&=32767,Jt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{en=6,Jt=null;return}}else if(t=t1(t,e,ii),t!==null){Jt=t;return}if(e=e.sibling,e!==null){Jt=e;return}Jt=e=n}while(e!==null);en===0&&(en=5)}function fs(n,e,t){var i=St,r=_i.transition;try{_i.transition=null,St=1,c1(n,e,t,i)}finally{_i.transition=r,St=i}return null}function c1(n,e,t,i){do Mo();while(Fr!==null);if(gt&6)throw Error(Ee(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Ee(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(WM(n,s),n===un&&(Jt=un=null,pn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||zl||(zl=!0,zx(Qu,function(){return Mo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=_i.transition,_i.transition=null;var o=St;St=1;var a=gt;gt|=4,Hp.current=null,r1(n,t),Px(t,n),PS(Gh),ec=!!Hh,Gh=Hh=null,n.current=t,s1(t),UM(),gt=a,St=o,_i.transition=s}else n.current=t;if(zl&&(zl=!1,Fr=n,gc=r),s=n.pendingLanes,s===0&&(Wr=null),kM(t.stateNode),Jn(n,Wt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(mc)throw mc=!1,n=ld,ld=null,n;return gc&1&&n.tag!==0&&Mo(),s=n.pendingLanes,s&1?n===ud?Da++:(Da=0,ud=n):Da=0,ts(),null}function Mo(){if(Fr!==null){var n=g_(gc),e=_i.transition,t=St;try{if(_i.transition=null,St=16>n?16:n,Fr===null)var i=!1;else{if(n=Fr,Fr=null,gc=0,gt&6)throw Error(Ee(331));var r=gt;for(gt|=4,He=n.current;He!==null;){var s=He,o=s.child;if(He.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(He=u;He!==null;){var c=He;switch(c.tag){case 0:case 11:case 15:Ia(8,c,s)}var h=c.child;if(h!==null)h.return=c,He=h;else for(;He!==null;){c=He;var d=c.sibling,p=c.return;if(bx(c),c===u){He=null;break}if(d!==null){d.return=p,He=d;break}He=p}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}He=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,He=o;else e:for(;He!==null;){if(s=He,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ia(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,He=f;break e}He=s.return}}var g=n.current;for(He=g;He!==null;){o=He;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,He=x;else e:for(o=g;He!==null;){if(a=He,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:kc(9,a)}}catch(E){Ht(a,a.return,E)}if(a===o){He=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,He=S;break e}He=a.return}}if(gt=r,ts(),$i&&typeof $i.onPostCommitFiberRoot=="function")try{$i.onPostCommitFiberRoot(Pc,n)}catch{}i=!0}return i}finally{St=t,_i.transition=e}}return!1}function J0(n,e,t){e=Co(t,e),e=gx(n,e,1),n=Vr(n,e,1),e=On(),n!==null&&(gl(n,1,e),Jn(n,e))}function Ht(n,e,t){if(n.tag===3)J0(n,n,t);else for(;e!==null;){if(e.tag===3){J0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wr===null||!Wr.has(i))){n=Co(t,n),n=vx(e,n,1),e=Vr(e,n,1),n=On(),e!==null&&(gl(e,1,n),Jn(e,n));break}}e=e.return}}function f1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=On(),n.pingedLanes|=n.suspendedLanes&t,un===n&&(pn&t)===t&&(en===4||en===3&&(pn&130023424)===pn&&500>Wt()-Vp?gs(n,0):Gp|=t),Jn(n,e)}function Ox(n,e){e===0&&(n.mode&1?(e=Cl,Cl<<=1,!(Cl&130023424)&&(Cl=4194304)):e=1);var t=On();n=vr(n,e),n!==null&&(gl(n,e,t),Jn(n,t))}function h1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Ox(n,t)}function d1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Ee(314))}i!==null&&i.delete(e),Ox(n,t)}var kx;kx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Kn.current)qn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return qn=!1,e1(n,e,t);qn=!!(n.flags&131072)}else qn=!1,Lt&&e.flags&1048576&&G_(e,ac,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;ku(n,e),n=e.pendingProps;var r=To(e,Rn.current);yo(e,t),r=Fp(null,e,i,n,r,t);var s=Op();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Zn(i)?(s=!0,sc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Lp(e),r.updater=Oc,e.stateNode=r,r._reactInternals=e,Jh(e,i,n,t),e=ed(null,e,i,!0,s,t)):(e.tag=0,Lt&&s&&Ep(e),Dn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(ku(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=m1(i),n=Pi(i,n),r){case 0:e=jh(null,e,i,n,t);break e;case 1:e=H0(null,e,i,n,t);break e;case 11:e=z0(null,e,i,n,t);break e;case 14:e=B0(null,e,i,Pi(i.type,n),t);break e}throw Error(Ee(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),jh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),H0(n,e,i,r,t);case 3:e:{if(Mx(e),n===null)throw Error(Ee(387));i=e.pendingProps,s=e.memoizedState,r=s.element,$_(n,e),cc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Co(Error(Ee(423)),e),e=G0(n,e,i,t,r);break e}else if(i!==r){r=Co(Error(Ee(424)),e),e=G0(n,e,i,t,r);break e}else for(oi=Gr(e.stateNode.containerInfo.firstChild),ai=e,Lt=!0,Ii=null,t=Y_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ao(),i===r){e=_r(n,e,t);break e}Dn(n,e,i,t)}e=e.child}return e;case 5:return K_(e),n===null&&$h(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Vh(i,r)?o=null:s!==null&&Vh(i,s)&&(e.flags|=32),yx(n,e),Dn(n,e,o,t),e.child;case 6:return n===null&&$h(e),null;case 13:return Sx(n,e,t);case 4:return Ip(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=bo(e,null,i,t):Dn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),z0(n,e,i,r,t);case 7:return Dn(n,e,e.pendingProps,t),e.child;case 8:return Dn(n,e,e.pendingProps.children,t),e.child;case 12:return Dn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,At(lc,i._currentValue),i._currentValue=o,s!==null)if(ki(s.value,o)){if(s.children===r.children&&!Kn.current){e=_r(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=hr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Kh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ee(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Kh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Dn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,yo(e,t),r=xi(r),i=i(r),e.flags|=1,Dn(n,e,i,t),e.child;case 14:return i=e.type,r=Pi(i,e.pendingProps),r=Pi(i.type,r),B0(n,e,i,r,t);case 15:return _x(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),ku(n,e),e.tag=1,Zn(i)?(n=!0,sc(e)):n=!1,yo(e,t),mx(e,i,r),Jh(e,i,r,t),ed(null,e,i,!0,n,t);case 19:return wx(n,e,t);case 22:return xx(n,e,t)}throw Error(Ee(156,e.tag))};function zx(n,e){return h_(n,e)}function p1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,e,t,i){return new p1(n,e,t,i)}function qp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function m1(n){if(typeof n=="function")return qp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===hp)return 11;if(n===dp)return 14}return 2}function Yr(n,e){var t=n.alternate;return t===null?(t=vi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Hu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")qp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case no:return vs(t.children,r,s,e);case fp:o=8,r|=8;break;case Mh:return n=vi(12,t,e,r|2),n.elementType=Mh,n.lanes=s,n;case Sh:return n=vi(13,t,e,r),n.elementType=Sh,n.lanes=s,n;case wh:return n=vi(19,t,e,r),n.elementType=wh,n.lanes=s,n;case Kv:return Bc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case qv:o=10;break e;case $v:o=9;break e;case hp:o=11;break e;case dp:o=14;break e;case Cr:o=16,i=null;break e}throw Error(Ee(130,n==null?n:typeof n,""))}return e=vi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function vs(n,e,t,i){return n=vi(7,n,i,e),n.lanes=t,n}function Bc(n,e,t,i){return n=vi(22,n,i,e),n.elementType=Kv,n.lanes=t,n.stateNode={isHidden:!1},n}function Tf(n,e,t){return n=vi(6,n,null,e),n.lanes=t,n}function Af(n,e,t){return e=vi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function g1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=of(0),this.expirationTimes=of(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=of(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function $p(n,e,t,i,r,s,o,a,l){return n=new g1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=vi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lp(s),n}function v1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:to,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Bx(n){if(!n)return Kr;n=n._reactInternals;e:{if(Cs(n)!==n||n.tag!==1)throw Error(Ee(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Zn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ee(171))}if(n.tag===1){var t=n.type;if(Zn(t))return B_(n,t,e)}return e}function Hx(n,e,t,i,r,s,o,a,l){return n=$p(t,i,!0,n,r,s,o,a,l),n.context=Bx(null),t=n.current,i=On(),r=Xr(t),s=hr(i,r),s.callback=e??null,Vr(t,s,r),n.current.lanes=r,gl(n,r,i),Jn(n,i),n}function Hc(n,e,t,i){var r=e.current,s=On(),o=Xr(r);return t=Bx(t),e.context===null?e.context=t:e.pendingContext=t,e=hr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Vr(r,e,o),n!==null&&(Oi(n,r,o,s),Uu(n,r,o)),o}function _c(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Q0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Kp(n,e){Q0(n,e),(n=n.alternate)&&Q0(n,e)}function _1(){return null}var Gx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Zp(n){this._internalRoot=n}Gc.prototype.render=Zp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Ee(409));Hc(n,e,null,null)};Gc.prototype.unmount=Zp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ws(function(){Hc(null,n,null,null)}),e[gr]=null}};function Gc(n){this._internalRoot=n}Gc.prototype.unstable_scheduleHydration=function(n){if(n){var e=x_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Ir.length&&e!==0&&e<Ir[t].priority;t++);Ir.splice(t,0,n),t===0&&M_(n)}};function Jp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Vc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function j0(){}function x1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=_c(o);s.call(u)}}var o=Hx(e,i,n,0,null,!1,!1,"",j0);return n._reactRootContainer=o,n[gr]=o.current,$a(n.nodeType===8?n.parentNode:n),ws(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=_c(l);a.call(u)}}var l=$p(n,0,!1,null,null,!1,!1,"",j0);return n._reactRootContainer=l,n[gr]=l.current,$a(n.nodeType===8?n.parentNode:n),ws(function(){Hc(e,l,t,i)}),l}function Wc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=_c(o);a.call(l)}}Hc(e,o,n,r)}else o=x1(t,e,n,r,i);return _c(o)}v_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=_a(e.pendingLanes);t!==0&&(gp(e,t|1),Jn(e,Wt()),!(gt&6)&&(Po=Wt()+500,ts()))}break;case 13:ws(function(){var i=vr(n,1);if(i!==null){var r=On();Oi(i,n,1,r)}}),Kp(n,1)}};vp=function(n){if(n.tag===13){var e=vr(n,134217728);if(e!==null){var t=On();Oi(e,n,134217728,t)}Kp(n,134217728)}};__=function(n){if(n.tag===13){var e=Xr(n),t=vr(n,e);if(t!==null){var i=On();Oi(t,n,e,i)}Kp(n,e)}};x_=function(){return St};y_=function(n,e){var t=St;try{return St=n,e()}finally{St=t}};Nh=function(n,e,t){switch(e){case"input":if(Ah(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Dc(i);if(!r)throw Error(Ee(90));Jv(i),Ah(i,r)}}}break;case"textarea":jv(n,t);break;case"select":e=t.value,e!=null&&go(n,!!t.multiple,e,!1)}};o_=Wp;a_=ws;var y1={usingClientEntryPoint:!1,Events:[_l,oo,Dc,r_,s_,Wp]},na={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},M1={bundleType:na.bundleType,version:na.version,rendererPackageName:na.rendererPackageName,rendererConfig:na.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:yr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=c_(n),n===null?null:n.stateNode},findFiberByHostInstance:na.findFiberByHostInstance||_1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Bl.isDisabled&&Bl.supportsFiber)try{Pc=Bl.inject(M1),$i=Bl}catch{}}ui.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=y1;ui.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Jp(e))throw Error(Ee(200));return v1(n,e,null,t)};ui.createRoot=function(n,e){if(!Jp(n))throw Error(Ee(299));var t=!1,i="",r=Gx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=$p(n,1,!1,null,null,t,!1,i,r),n[gr]=e.current,$a(n.nodeType===8?n.parentNode:n),new Zp(e)};ui.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Ee(188)):(n=Object.keys(n).join(","),Error(Ee(268,n)));return n=c_(e),n=n===null?null:n.stateNode,n};ui.flushSync=function(n){return ws(n)};ui.hydrate=function(n,e,t){if(!Vc(e))throw Error(Ee(200));return Wc(null,n,e,!0,t)};ui.hydrateRoot=function(n,e,t){if(!Jp(n))throw Error(Ee(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Gx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Hx(e,null,n,1,t??null,r,!1,s,o),n[gr]=e.current,$a(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Gc(e)};ui.render=function(n,e,t){if(!Vc(e))throw Error(Ee(200));return Wc(null,n,e,!1,t)};ui.unmountComponentAtNode=function(n){if(!Vc(n))throw Error(Ee(40));return n._reactRootContainer?(ws(function(){Wc(null,null,n,!1,function(){n._reactRootContainer=null,n[gr]=null})}),!0):!1};ui.unstable_batchedUpdates=Wp;ui.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Vc(t))throw Error(Ee(200));if(n==null||n._reactInternals===void 0)throw Error(Ee(38));return Wc(n,e,t,!1,i)};ui.version="18.3.1-next-f1338f8080-20240426";function Vx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vx)}catch(n){console.error(n)}}Vx(),Vv.exports=ui;var S1=Vv.exports,Wx,eg=S1;Wx=eg.createRoot,eg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qp="187",w1=0,tg=1,E1=2,Gu=1,Xx=2,ya=3,Zr=0,An=1,hn=2,_s=0,Ua=1,Zi=2,ng=3,ig=4,T1=5,js=100,A1=101,b1=102,R1=103,C1=104,P1=200,L1=201,I1=202,N1=203,Yx=204,qx=205,D1=206,U1=207,F1=208,O1=209,k1=210,z1=211,B1=212,H1=213,G1=214,hd=0,dd=1,pd=2,il=3,md=4,gd=5,vd=6,_d=7,Xc=0,V1=1,W1=2,dr=0,jp=1,em=2,tm=3,Yc=4,nm=5,im=6,rm=7,$x=300,Lo=301,rl=302,bf=303,Rf=304,sl=1e3,fr=1001,xd=1002,dn=1003,X1=1004,Hl=1005,$n=1006,Cf=1007,Or=1008,si=1009,Kx=1010,Zx=1011,ol=1012,sm=1013,Ji=1014,Di=1015,kn=1016,om=1017,am=1018,Io=1020,Jx=35902,Qx=35899,jx=1021,ey=1022,qi=1023,Jr=1026,kr=1027,lm=1028,um=1029,Es=1030,cm=1031,fm=1033,Vu=33776,Wu=33777,Xu=33778,Yu=33779,yd=35840,Md=35841,Sd=35842,wd=35843,Ed=36196,Td=37492,Ad=37496,bd=37488,Rd=37489,xc=37490,Cd=37491,Pd=37808,Ld=37809,Id=37810,Nd=37811,Dd=37812,Ud=37813,Fd=37814,Od=37815,kd=37816,zd=37817,Bd=37818,Hd=37819,Gd=37820,Vd=37821,Wd=36492,Xd=36494,Yd=36495,qd=36283,$d=36284,yc=36285,Kd=36286,Y1=3200,No=0,q1=1,Dr="",ri="srgb",Mc="srgb-linear",Sc="linear",yt="srgb",Pf=7680,$1=519,K1=512,Z1=513,J1=514,ty=515,Q1=516,j1=517,ny=518,iy=519,ry=35044,rg="300 es",Ui=2e3,al=2001;function ew(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tw(){const n=wc("canvas");return n.style.display="block",n}const sg={};function Ec(...n){const e="THREE."+n.shift();console.log(e,...n)}function sy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=sy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=sy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function So(...n){const e=n.join(" ");e in sg||(sg[e]=!0,et(...n))}function nw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const iw={[hd]:hd,[pd]:vd,[md]:md,[il]:gd,[dd]:dd,[vd]:pd,[_d]:_d,[gd]:il};class Ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let og=1234567;const Fa=Math.PI/180,Do=180/Math.PI;function Mr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function hm(n,e){return(n%e+e)%e}function rw(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function sw(n,e,t){return n!==e?(t-n)/(e-n):0}function Oa(n,e,t){return(1-t)*n+t*e}function ow(n,e,t,i){return Oa(n,e,1-Math.exp(-t*i))}function aw(n,e=1){return e-Math.abs(hm(n,e*2)-e)}function lw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function uw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function fw(n,e){return n+Math.random()*(e-n)}function hw(n){return n*(.5-Math.random())}function dw(n){n!==void 0&&(og=n);let e=og+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pw(n){return n*Fa}function mw(n){return n*Do}function gw(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function vw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function oy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _w(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),u=s((e+i)/2),c=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*p,a*u);break;case"YXY":n.set(l*p,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*p,a*c,a*u);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dm(n,e){if(e.constructor===Float32Array)return n;const t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function pm(n,e){if(e.constructor===Float32Array)return n;const t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const xw={DEG2RAD:Fa,RAD2DEG:Do,generateUUID:Mr,clamp:ot,euclideanModulo:hm,mapLinear:rw,inverseLerp:sw,lerp:Oa,damp:ow,pingpong:aw,smoothstep:lw,smootherstep:uw,randInt:cw,randFloat:fw,randFloatSpread:hw,seededRandom:dw,degToRad:pw,radToDeg:mw,isPowerOfTwo:gw,ceilPowerOfTwo:vw,floorPowerOfTwo:oy,setQuaternionFromProperEuler:_w,normalize:pm,denormalize:dm},Um=class Um{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Um.prototype.isVector2=!0;let de=Um;class xr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(h!==y||l!==d||u!==p||c!==m){let v=l*d+u*p+c*m+h*y;v<0&&(d=-d,p=-p,m=-m,y=-y,v=-v);let f=1-a;if(v<.9995){const g=Math.acos(v),x=Math.sin(g);f=Math.sin(f*g)/x,a=Math.sin(a*g)/x,l=l*f+d*a,u=u*f+p*a,c=c*f+m*a,h=h*f+y*a}else{l=l*f+d*a,u=u*f+p*a,c=c*f+m*a,h=h*f+y*a;const g=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=g,u*=g,c*=g,h*=g}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],d=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+c*h+l*p-u*d,e[t+1]=l*m+c*d+u*h-a*p,e[t+2]=u*m+c*p+a*d-l*h,e[t+3]=c*m-a*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*c*h+u*p*m,this._y=u*p*h-d*c*m,this._z=u*c*m+d*p*h,this._w=u*c*h-d*p*m;break;case"YXZ":this._x=d*c*h+u*p*m,this._y=u*p*h-d*c*m,this._z=u*c*m-d*p*h,this._w=u*c*h+d*p*m;break;case"ZXY":this._x=d*c*h-u*p*m,this._y=u*p*h+d*c*m,this._z=u*c*m+d*p*h,this._w=u*c*h-d*p*m;break;case"ZYX":this._x=d*c*h-u*p*m,this._y=u*p*h+d*c*m,this._z=u*c*m-d*p*h,this._w=u*c*h+d*p*m;break;case"YZX":this._x=d*c*h+u*p*m,this._y=u*p*h+d*c*m,this._z=u*c*m-d*p*h,this._w=u*c*h-d*p*m;break;case"XZY":this._x=d*c*h-u*p*m,this._y=u*p*h-d*c*m,this._z=u*c*m+d*p*h,this._w=u*c*h+d*p*m;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fm=class Fm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ag.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lf.copy(this).projectOnVector(e),this.sub(Lf)}reflect(e){return this.sub(Lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fm.prototype.isVector3=!0;let D=Fm;const Lf=new D,ag=new xr,Om=class Om{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],p=i[5],m=i[8],y=r[0],v=r[3],f=r[6],g=r[1],x=r[4],S=r[7],E=r[2],w=r[5],_=r[8];return s[0]=o*y+a*g+l*E,s[3]=o*v+a*x+l*w,s[6]=o*f+a*S+l*_,s[1]=u*y+c*g+h*E,s[4]=u*v+c*x+h*w,s[7]=u*f+c*S+h*_,s[2]=d*y+p*g+m*E,s[5]=d*v+p*x+m*w,s[8]=d*f+p*S+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,d=a*l-c*s,p=u*s-o*l,m=t*h+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=h*y,e[1]=(r*u-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*l-u*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return So("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(If.makeScale(e,t)),this}rotate(e){return So("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(If.makeRotation(-e)),this}translate(e,t){return So("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(If.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Om.prototype.isMatrix3=!0;let tt=Om;const If=new tt,lg=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yw(){const n={enabled:!0,workingColorSpace:Mc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(r.r=wo(r.r),r.g=wo(r.g),r.b=wo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dr?Sc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mc]:{primaries:e,whitePoint:i,transfer:Sc,toXYZ:lg,fromXYZ:ug,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:lg,fromXYZ:ug,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),n}const ft=yw();function pr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ns;class Mw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ns===void 0&&(Ns=wc("canvas")),Ns.width=e.width,Ns.height=e.height;const r=Ns.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ns}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pr(t[i]/255)*255):t[i]=pr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sw=0;class mm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sw++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nf(r[o].image)):s.push(Nf(r[o]))}else s=Nf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Nf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let ww=0;const Df=new D;class bn extends Ps{constructor(e=bn.DEFAULT_IMAGE,t=bn.DEFAULT_MAPPING,i=fr,r=fr,s=$n,o=Or,a=qi,l=si,u=bn.DEFAULT_ANISOTROPY,c=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ww++}),this.uuid=Mr(),this.name="",this.source=new mm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Df).x}get height(){return this.source.getSize(Df).y}get depth(){return this.source.getSize(Df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sl:e.x=e.x-Math.floor(e.x);break;case fr:e.x=e.x<0?0:1;break;case xd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sl:e.y=e.y-Math.floor(e.y);break;case fr:e.y=e.y<0?0:1;break;case xd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=$x;bn.DEFAULT_ANISOTROPY=1;const km=class km{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],m=l[9],y=l[2],v=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-y)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+y)<.1&&Math.abs(m+v)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,S=(p+1)/2,E=(f+1)/2,w=(c+d)/4,_=(h+y)/4,M=(m+v)/4;return x>S&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=_/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=M/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(h-y)*(h-y)+(d-c)*(d-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(h-y)/g,this.z=(d-c)/g,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};km.prototype.isVector4=!0;let Ft=km;class Ew extends Ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new bn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new mm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Ew{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ay extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tw extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Rc=class Rc{constructor(e,t,i,r,s,o,a,l,u,c,h,d,p,m,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,d,p,m,y,v)}set(e,t,i,r,s,o,a,l,u,c,h,d,p,m,y,v){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=m,f[11]=y,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ds.setFromMatrixColumn(e,0).length(),s=1/Ds.setFromMatrixColumn(e,1).length(),o=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*h,m=a*c,y=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+m*u,t[5]=d-y*u,t[9]=-a*l,t[2]=y-d*u,t[6]=m+p*u,t[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*h,m=u*c,y=u*h;t[0]=d+y*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-m,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*h,m=u*c,y=u*h;t[0]=d-y*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*c,t[9]=y-d*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*h,m=a*c,y=a*h;t[0]=l*c,t[4]=m*u-p,t[8]=d*u+y,t[1]=l*h,t[5]=y*u+d,t[9]=p*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,m=a*l,y=a*u;t[0]=l*c,t[4]=y-d*h,t[8]=m*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+m,t[10]=d-y*h}else if(e.order==="XZY"){const d=o*l,p=o*u,m=a*l,y=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+y,t[5]=o*c,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*c,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Aw,e,bw)}lookAt(e,t,i){const r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Er.crossVectors(i,ti),Er.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Er.crossVectors(i,ti)),Er.normalize(),Gl.crossVectors(ti,Er),r[0]=Er.x,r[4]=Gl.x,r[8]=ti.x,r[1]=Er.y,r[5]=Gl.y,r[9]=ti.y,r[2]=Er.z,r[6]=Gl.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],p=i[13],m=i[2],y=i[6],v=i[10],f=i[14],g=i[3],x=i[7],S=i[11],E=i[15],w=r[0],_=r[4],M=r[8],R=r[12],T=r[1],C=r[5],L=r[9],O=r[13],P=r[2],N=r[6],F=r[10],B=r[14],G=r[3],H=r[7],W=r[11],X=r[15];return s[0]=o*w+a*T+l*P+u*G,s[4]=o*_+a*C+l*N+u*H,s[8]=o*M+a*L+l*F+u*W,s[12]=o*R+a*O+l*B+u*X,s[1]=c*w+h*T+d*P+p*G,s[5]=c*_+h*C+d*N+p*H,s[9]=c*M+h*L+d*F+p*W,s[13]=c*R+h*O+d*B+p*X,s[2]=m*w+y*T+v*P+f*G,s[6]=m*_+y*C+v*N+f*H,s[10]=m*M+y*L+v*F+f*W,s[14]=m*R+y*O+v*B+f*X,s[3]=g*w+x*T+S*P+E*G,s[7]=g*_+x*C+S*N+E*H,s[11]=g*M+x*L+S*F+E*W,s[15]=g*R+x*O+S*B+E*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],m=e[3],y=e[7],v=e[11],f=e[15],g=l*p-u*d,x=a*p-u*h,S=a*d-l*h,E=o*p-u*c,w=o*d-l*c,_=o*h-a*c;return t*(y*g-v*x+f*S)-i*(m*g-v*E+f*w)+r*(m*x-y*E+f*_)-s*(m*S-y*w+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],m=e[12],y=e[13],v=e[14],f=e[15],g=t*a-i*o,x=t*l-r*o,S=t*u-s*o,E=i*l-r*a,w=i*u-s*a,_=r*u-s*l,M=c*y-h*m,R=c*v-d*m,T=c*f-p*m,C=h*v-d*y,L=h*f-p*y,O=d*f-p*v,P=g*O-x*L+S*C+E*T-w*R+_*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/P;return e[0]=(a*O-l*L+u*C)*N,e[1]=(r*L-i*O-s*C)*N,e[2]=(y*_-v*w+f*E)*N,e[3]=(d*w-h*_-p*E)*N,e[4]=(l*T-o*O-u*R)*N,e[5]=(t*O-r*T+s*R)*N,e[6]=(v*S-m*_-f*x)*N,e[7]=(c*_-d*S+p*x)*N,e[8]=(o*L-a*T+u*M)*N,e[9]=(i*T-t*L-s*M)*N,e[10]=(m*w-y*S+f*g)*N,e[11]=(h*S-c*w-p*g)*N,e[12]=(a*R-o*C-l*M)*N,e[13]=(t*C-i*R+r*M)*N,e[14]=(y*x-m*E-v*g)*N,e[15]=(c*E-h*x+d*g)*N,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,d=s*u,p=s*c,m=s*h,y=o*c,v=o*h,f=a*h,g=l*u,x=l*c,S=l*h,E=i.x,w=i.y,_=i.z;return r[0]=(1-(y+f))*E,r[1]=(p+S)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(p-S)*w,r[5]=(1-(d+f))*w,r[6]=(v+g)*w,r[7]=0,r[8]=(m+x)*_,r[9]=(v-g)*_,r[10]=(1-(d+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ds.set(r[0],r[1],r[2]).length();const a=Ds.set(r[4],r[5],r[6]).length(),l=Ds.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ti.copy(this);const u=1/o,c=1/a,h=1/l;return Ti.elements[0]*=u,Ti.elements[1]*=u,Ti.elements[2]*=u,Ti.elements[4]*=c,Ti.elements[5]*=c,Ti.elements[6]*=c,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ui,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===Ui)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===al)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ui,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===Ui)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===al)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Rc.prototype.isMatrix4=!0;let vt=Rc;const Ds=new D,Ti=new vt,Aw=new D(0,0,0),bw=new D(1,1,1),Er=new D,Gl=new D,ti=new D,cg=new vt,fg=new xr;class zi{constructor(e=0,t=0,i=0,r=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fg.setFromEuler(this),this.setFromQuaternion(fg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class ly{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rw=0;const hg=new D,Us=new xr,nr=new vt,Vl=new D,ia=new D,Cw=new D,Pw=new xr,dg=new D(1,0,0),pg=new D(0,1,0),mg=new D(0,0,1),gg={type:"added"},Lw={type:"removed"},Fs={type:"childadded",child:null},Uf={type:"childremoved",child:null};class Xt extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rw++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new D,t=new zi,i=new xr,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new tt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ly,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(dg,e)}rotateY(e){return this.rotateOnAxis(pg,e)}rotateZ(e){return this.rotateOnAxis(mg,e)}translateOnAxis(e,t){return hg.copy(e).applyQuaternion(this.quaternion),this.position.add(hg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dg,e)}translateY(e){return this.translateOnAxis(pg,e)}translateZ(e){return this.translateOnAxis(mg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vl.copy(e):Vl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(ia,Vl,this.up):nr.lookAt(Vl,ia,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Us.setFromRotationMatrix(nr),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gg),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lw),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gg),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,Cw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,Pw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xt.DEFAULT_UP=new D(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Rt extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Iw={type:"move"};class Ff{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const y of e.hand.values()){const v=t.getJointPose(y,i),f=this._getHandJoint(u,y);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&d>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const uy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function Of(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=hm(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Of(o,s,e+1/3),this.g=Of(o,s,e),this.b=Of(o,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=ri){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){const i=uy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return ft.workingToColorSpace(Sn.copy(this),e),Math.round(ot(Sn.r*255,0,255))*65536+Math.round(ot(Sn.g*255,0,255))*256+Math.round(ot(Sn.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Sn.copy(this),t);const i=Sn.r,r=Sn.g,s=Sn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=ri){ft.workingToColorSpace(Sn.copy(this),e);const t=Sn.r,i=Sn.g,r=Sn.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(Wl);const i=Oa(Tr.h,Wl.h,t),r=Oa(Tr.s,Wl.s,t),s=Oa(Tr.l,Wl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new $e;$e.NAMES=uy;class gm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new gm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class vm extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ai=new D,ir=new D,kf=new D,rr=new D,Os=new D,ks=new D,vg=new D,zf=new D,Bf=new D,Hf=new D,Gf=new Ft,Vf=new Ft,Wf=new Ft;class gi{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ai.subVectors(r,t),ir.subVectors(i,t),kf.subVectors(e,t);const o=Ai.dot(Ai),a=Ai.dot(ir),l=Ai.dot(kf),u=ir.dot(ir),c=ir.dot(kf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(u*l-a*c)*d,m=(o*c-a*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(o,rr.y),l.addScaledVector(a,rr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Gf.setScalar(0),Vf.setScalar(0),Wf.setScalar(0),Gf.fromBufferAttribute(e,t),Vf.fromBufferAttribute(e,i),Wf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Gf,s.x),o.addScaledVector(Vf,s.y),o.addScaledVector(Wf,s.z),o}static isFrontFacing(e,t,i,r){return Ai.subVectors(i,t),ir.subVectors(e,t),Ai.cross(ir).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ai.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return gi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Os.subVectors(r,i),ks.subVectors(s,i),zf.subVectors(e,i);const l=Os.dot(zf),u=ks.dot(zf);if(l<=0&&u<=0)return t.copy(i);Bf.subVectors(e,r);const c=Os.dot(Bf),h=ks.dot(Bf);if(c>=0&&h<=c)return t.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Os,o);Hf.subVectors(e,s);const p=Os.dot(Hf),m=ks.dot(Hf);if(m>=0&&p<=m)return t.copy(s);const y=p*u-l*m;if(y<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(ks,a);const v=c*m-p*h;if(v<=0&&h-c>=0&&p-m>=0)return vg.subVectors(s,r),a=(h-c)/(h-c+(p-m)),t.copy(r).addScaledVector(vg,a);const f=1/(v+y+d);return o=y*f,a=d*f,t.copy(i).addScaledVector(Os,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ns{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xl.copy(i.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),Yl.subVectors(this.max,ra),zs.subVectors(e.a,ra),Bs.subVectors(e.b,ra),Hs.subVectors(e.c,ra),Ar.subVectors(Bs,zs),br.subVectors(Hs,Bs),ss.subVectors(zs,Hs);let t=[0,-Ar.z,Ar.y,0,-br.z,br.y,0,-ss.z,ss.y,Ar.z,0,-Ar.x,br.z,0,-br.x,ss.z,0,-ss.x,-Ar.y,Ar.x,0,-br.y,br.x,0,-ss.y,ss.x,0];return!Xf(t,zs,Bs,Hs,Yl)||(t=[1,0,0,0,1,0,0,0,1],!Xf(t,zs,Bs,Hs,Yl))?!1:(ql.crossVectors(Ar,br),t=[ql.x,ql.y,ql.z],Xf(t,zs,Bs,Hs,Yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const sr=[new D,new D,new D,new D,new D,new D,new D,new D],bi=new D,Xl=new ns,zs=new D,Bs=new D,Hs=new D,Ar=new D,br=new D,ss=new D,ra=new D,Yl=new D,ql=new D,os=new D;function Xf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){os.fromArray(n,s);const a=r.x*Math.abs(os.x)+r.y*Math.abs(os.y)+r.z*Math.abs(os.z),l=e.dot(os),u=t.dot(os),c=i.dot(os);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Kt=new D,$l=new de;let Nw=0;class Bn extends Ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ry,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=e!==void 0?qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$l.fromBufferAttribute(this,t),$l.applyMatrix3(e),this.setXY(t,$l.x,$l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):pm(e,this.array)}}class cy extends Bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class fy extends Bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class at extends Bn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Dw=new ns,sa=new D,Yf=new D;class Wo{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Dw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);const t=sa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(sa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Yf)),this.expandByPoint(sa.copy(e.center).sub(Yf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Uw=0;const hi=new vt,qf=new Xt,Gs=new D,ni=new ns,oa=new ns,on=new D;class It extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uw++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ew(e)?fy:cy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return qf.lookAt(e),qf.updateMatrix(),this.applyMatrix4(qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];oa.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(ni.min,oa.min),ni.expandByPoint(on),on.addVectors(ni.max,oa.max),ni.expandByPoint(on)):(ni.expandByPoint(oa.min),ni.expandByPoint(oa.max))}ni.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)on.fromBufferAttribute(a,u),l&&(Gs.fromBufferAttribute(e,u),on.add(Gs)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Bn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new D,l[R]=new D;const c=new D,h=new D,d=new D,p=new de,m=new de,y=new de,v=new D,f=new D;function g(R,T,C){u[R]=u[T]=u[C]=1,c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,T),y.fromBufferAttribute(s,C),h.sub(c),d.sub(c),m.sub(p),y.sub(p);const L=1/(m.x*y.y-y.x*m.y);isFinite(L)&&(v.copy(h).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(L),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(L),a[R].add(v),a[T].add(v),a[C].add(v),l[R].add(f),l[T].add(f),l[C].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,T=x.length;R<T;++R){const C=x[R],L=C.start,O=C.count;for(let P=L,N=L+O;P<N;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const S=new D,E=new D,w=new D,_=new D;function M(R){w.fromBufferAttribute(r,R),_.copy(w);const T=a[R];S.copy(T),S.sub(w.multiplyScalar(w.dot(T))).normalize(),E.crossVectors(_,T);const L=E.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,L)}for(let R=0,T=i.count;R<T;++R)u[R]&&M(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,u=new D,c=new D,h=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),y=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let p=0,m=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*c;for(let f=0;f<c;f++)d[m++]=u[p++]}return new Bn(d,c,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ry,this.updateRanges=[],this.version=0,this.uuid=Mr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_g(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_g(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function _g(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Mr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Ln=new D;class Tc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?qc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ec("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ec("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dm(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):pm(e,this.data.array)}}const $f=new D,Ow=new D,kw=new tt;class Lr{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=$f.subVectors(i,t).cross(Ow.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta($f),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||kw.getNormalMatrix(e),r=this.coplanarPoint($f).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let zw=0;class Qi extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zw++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=Ua,this.side=Zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yx,this.blendDst=qx,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=il,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pf,this.stencilZFail=Pf,this.stencilZPass=Pf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Lr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class $c extends Qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Vs;const aa=new D,Ws=new D,Xs=new D,Ys=new de,la=new de,hy=new vt,Kl=new D,ua=new D,Zl=new D,xg=new de,Kf=new de,yg=new de;class _m extends Xt{constructor(e=new $c){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fw(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new Tc(i,3,0,!1)),Vs.setAttribute("uv",new Tc(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),hy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Jl(Kl.set(-.5,-.5,0),Xs,o,Ws,r,s),Jl(ua.set(.5,-.5,0),Xs,o,Ws,r,s),Jl(Zl.set(.5,.5,0),Xs,o,Ws,r,s),xg.set(0,0),Kf.set(1,0),yg.set(1,1);let a=e.ray.intersectTriangle(Kl,ua,Zl,!1,aa);if(a===null&&(Jl(ua.set(-.5,.5,0),Xs,o,Ws,r,s),Kf.set(0,1),a=e.ray.intersectTriangle(Kl,Zl,ua,!1,aa),a===null))return;const l=e.ray.origin.distanceTo(aa);l<e.near||l>e.far||t.push({distance:l,point:aa.clone(),uv:gi.getInterpolation(aa,Kl,ua,Zl,xg,Kf,yg,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Jl(n,e,t,i,r,s){Ys.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(la.x=s*Ys.x-r*Ys.y,la.y=r*Ys.x+s*Ys.y):la.copy(Ys),n.copy(e),n.x+=la.x,n.y+=la.y,n.applyMatrix4(hy)}const or=new D,Zf=new D,Ql=new D,jl=new D;class dy{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Zf.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),jl.copy(this.origin).sub(Zf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ql),a=jl.dot(this.direction),l=-jl.dot(Ql),u=jl.lengthSq(),c=Math.abs(1-o*o);let h,d,p,m;if(c>0)if(h=o*l-a,d=o*a-l,m=s*c,h>=0)if(d>=-m)if(d<=m){const y=1/c;h*=y,d*=y,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Zf).addScaledVector(Ql,d),p}intersectSphere(e,t){if(e.radius<0)return null;or.subVectors(e.center,this.origin);const i=or.dot(this.direction),r=or.dot(or)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,m=t.x-o.x,y=t.y-o.y,v=t.z-o.z,f=i.x-o.x,g=i.y-o.y,x=i.z-o.z,S=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let _,M,R,T,C,L,O,P,N,F,B,G;if(S>=E&&S>=w?(R=l,L=h,N=m,G=f,l>=0?(_=u,M=c,T=d,C=p,O=y,P=v,F=g,B=x):(_=c,M=u,T=p,C=d,O=v,P=y,F=x,B=g)):E>=w?(R=u,L=d,N=y,G=g,u>=0?(_=c,M=l,T=p,C=h,O=v,P=m,F=x,B=f):(_=l,M=c,T=h,C=p,O=m,P=v,F=f,B=x)):(R=c,L=p,N=v,G=x,c>=0?(_=l,M=u,T=h,C=d,O=m,P=y,F=f,B=g):(_=u,M=l,T=d,C=h,O=y,P=m,F=g,B=f)),R===0)return null;const H=_/R,W=M/R,X=1/R,j=T-H*L,_e=C-W*L,Y=O-H*N,ce=P-W*N,Se=F-H*G,ge=B-W*G,fe=Se*ce-ge*Y,Oe=j*ge-_e*Se,be=Y*_e-ce*j;if(r){if(fe<0||Oe<0||be<0)return null}else if((fe<0||Oe<0||be<0)&&(fe>0||Oe>0||be>0))return null;const xe=fe+Oe+be;if(xe===0)return null;const Ye=X*(fe*L+Oe*N+be*G);return(xe>0?Ye<0:Ye>0)?null:this.at(Ye/xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ts extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mg=new vt,as=new dy,eu=new Wo,Sg=new D,tu=new D,nu=new D,iu=new D,Jf=new D,ru=new D,wg=new D,su=new D;class it extends Xt{constructor(e=new It,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ru.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Jf.fromBufferAttribute(h,e),o?ru.addScaledVector(Jf,c):ru.addScaledVector(Jf.sub(t),c))}t.add(ru)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),eu.copy(i.boundingSphere),eu.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(eu.containsPoint(as.origin)===!1&&(as.intersectSphere(eu,Sg)===null||as.origin.distanceToSquared(Sg)>(e.far-e.near)**2))&&(Mg.copy(s).invert(),as.copy(e.ray).applyMatrix4(Mg),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){const v=d[m],f=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let S=g,E=x;S<E;S+=3){const w=a.getX(S),_=a.getX(S+1),M=a.getX(S+2);r=ou(this,f,e,i,u,c,h,w,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=m,f=y;v<f;v+=3){const g=a.getX(v),x=a.getX(v+1),S=a.getX(v+2);r=ou(this,o,e,i,u,c,h,g,x,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){const v=d[m],f=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let S=g,E=x;S<E;S+=3){const w=S,_=S+1,M=S+2;r=ou(this,f,e,i,u,c,h,w,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=m,f=y;v<f;v+=3){const g=v,x=v+1,S=v+2;r=ou(this,o,e,i,u,c,h,g,x,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function Bw(n,e,t,i,r,s,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Zr,a),l===null)return null;su.copy(a),su.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(su);return u<t.near||u>t.far?null:{distance:u,point:su.clone(),object:n}}function ou(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,tu),n.getVertexPosition(l,nu),n.getVertexPosition(u,iu);const c=Bw(n,e,t,i,tu,nu,iu,wg);if(c){const h=new D;gi.getBarycoord(wg,tu,nu,iu,h),r&&(c.uv=gi.getInterpolatedAttribute(r,a,l,u,h,new de)),s&&(c.uv1=gi.getInterpolatedAttribute(s,a,l,u,h,new de)),o&&(c.normal=gi.getInterpolatedAttribute(o,a,l,u,h,new D),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new D,materialIndex:0};gi.getNormal(tu,nu,iu,d.normal),c.face=d,c.barycoord=h}return c}class py extends bn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=dn,c=dn,h,d){super(null,o,a,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Eg extends Bn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qs=new vt,Tg=new vt,au=[],Ag=new ns,Hw=new vt,ca=new it,fa=new Wo;class bg extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Eg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),Ag.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(Ag)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),fa.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),e.ray.intersectsSphere(fa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qs),Tg.multiplyMatrices(i,qs),ca.matrixWorld=Tg,ca.raycast(e,au);for(let o=0,a=au.length;o<a;o++){const l=au[o];l.instanceId=s,l.object=this,t.push(l)}au.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Eg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new py(new Float32Array(r*this.count),r,this.count,lm,Di));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ls=new Wo,Gw=new de(.5,.5),lu=new D;class ll{constructor(e=new Lr,t=new Lr,i=new Lr,r=new Lr,s=new Lr,o=new Lr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],m=s[8],y=s[9],v=s[10],f=s[11],g=s[12],x=s[13],S=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,f-m,E-g).normalize(),r[1].setComponents(u+o,p+c,f+m,E+g).normalize(),r[2].setComponents(u+a,p+h,f+y,E+x).normalize(),r[3].setComponents(u-a,p-h,f-y,E-x).normalize(),i)r[4].setComponents(l,d,v,S).normalize(),r[5].setComponents(u-l,p-d,f-v,E-S).normalize();else if(r[4].setComponents(u-l,p-d,f-v,E-S).normalize(),t===Ui)r[5].setComponents(u+l,p+d,f+v,E+S).normalize();else if(t===al)r[5].setComponents(l,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const t=Gw.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(lu.x=r.normal.x>0?e.max.x:e.min.x,lu.y=r.normal.y>0?e.max.y:e.min.y,lu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Rg=new vt;class xm{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Rg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ll),i[r].setFromProjectionMatrix(Rg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ll),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new xm().copy(this)}}class Kc extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cg=new vt,Zd=new dy,uu=new Wo,cu=new D;class ym extends Xt{constructor(e=new It,t=new Kc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uu.copy(i.boundingSphere),uu.applyMatrix4(r),uu.radius+=s,e.ray.intersectsSphere(uu)===!1)return;Cg.copy(r).invert(),Zd.copy(e.ray).applyMatrix4(Cg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,y=p;m<y;m++){const v=u.getX(m);cu.fromBufferAttribute(h,v),Pg(cu,v,l,r,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=d,y=p;m<y;m++)cu.fromBufferAttribute(h,m),Pg(cu,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Pg(n,e,t,i,r,s,o){const a=Zd.distanceSqToPoint(n);if(a<t){const l=new D;Zd.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class my extends bn{constructor(e=[],t=Lo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vw extends bn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uo extends bn{constructor(e,t,i=Ji,r,s,o,a=dn,l=dn,u,c=Jr,h=1){if(c!==Jr&&c!==kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class gy extends Uo{constructor(e,t=Ji,i=Lo,r,s,o=dn,a=dn,l,u=Jr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vy extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tn extends It{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let d=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2));function m(y,v,f,g,x,S,E,w,_,M,R){const T=S/_,C=E/M,L=S/2,O=E/2,P=w/2,N=_+1,F=M+1;let B=0,G=0;const H=new D;for(let W=0;W<F;W++){const X=W*C-O;for(let j=0;j<N;j++){const _e=j*T-L;H[y]=_e*g,H[v]=X*x,H[f]=P,u.push(H.x,H.y,H.z),H[y]=0,H[v]=0,H[f]=w>0?1:-1,c.push(H.x,H.y,H.z),h.push(j/_),h.push(1-W/M),B+=1}}for(let W=0;W<M;W++)for(let X=0;X<_;X++){const j=d+X+N*W,_e=d+X+N*(W+1),Y=d+(X+1)+N*(W+1),ce=d+(X+1)+N*W;l.push(j,_e,ce),l.push(_e,Y,ce),G+=6}a.addGroup(p,G,R),p+=G,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zc extends It{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,d=t,p=2*h+d,m=i*2+s,y=r+1,v=new D,f=new D;for(let g=0;g<=m;g++){let x=0,S=0,E=0,w=0;if(g<=i){const R=g/i,T=R*Math.PI/2;S=-c-e*Math.cos(T),E=e*Math.sin(T),w=-e*Math.cos(T),x=R*h}else if(g<=i+s){const R=(g-i)/s;S=-c+R*t,E=e,w=0,x=h+R*d}else{const R=(g-i-s)/i,T=R*Math.PI/2;S=c+e*Math.sin(T),E=e*Math.cos(T),w=e*Math.sin(T),x=h+d+R*h}const _=Math.max(0,Math.min(1,x/p));let M=0;g===0?M=.5/r:g===m&&(M=-.5/r);for(let R=0;R<=r;R++){const T=R/r,C=T*Math.PI*2,L=Math.sin(C),O=Math.cos(C);f.x=-E*O,f.y=S,f.z=E*L,a.push(f.x,f.y,f.z),v.set(-E*O,w,E*L),v.normalize(),l.push(v.x,v.y,v.z),u.push(T+M,_)}if(g>0){const R=(g-1)*y;for(let T=0;T<r;T++){const C=R+T,L=R+T+1,O=g*y+T,P=g*y+T+1;o.push(C,L,O),o.push(L,P,O)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Qr extends It{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new D,c=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vt extends It{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],d=[],p=[];let m=0;const y=[],v=i/2;let f=0;g(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(p,2));function g(){const S=new D,E=new D;let w=0;const _=(t-e)/i;for(let M=0;M<=s;M++){const R=[],T=M/s,C=T*(t-e)+e;for(let L=0;L<=r;L++){const O=L/r,P=O*l+a,N=Math.sin(P),F=Math.cos(P);E.x=C*N,E.y=-T*i+v,E.z=C*F,h.push(E.x,E.y,E.z),S.set(N,_,F).normalize(),d.push(S.x,S.y,S.z),p.push(O,1-T),R.push(m++)}y.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){const T=y[R][M],C=y[R+1][M],L=y[R+1][M+1],O=y[R][M+1];(e>0||R!==0)&&(c.push(T,C,O),w+=3),(t>0||R!==s-1)&&(c.push(C,L,O),w+=3)}u.addGroup(f,w,0),f+=w}function x(S){const E=m,w=new de,_=new D;let M=0;const R=S===!0?e:t,T=S===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,v*T,0),d.push(0,T,0),p.push(.5,.5),m++;const C=m;for(let L=0;L<=r;L++){const P=L/r*l+a,N=Math.cos(P),F=Math.sin(P);_.x=R*F,_.y=v*T,_.z=R*N,h.push(_.x,_.y,_.z),d.push(0,T,0),w.x=N*.5+.5,w.y=F*.5*T+.5,p.push(w.x,w.y),m++}for(let L=0;L<r;L++){const O=E+L,P=C+L;S===!0?c.push(P,P+1,O):c.push(P+1,P,O),M+=3}u.addGroup(f,M,S===!0?1:2),f+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mm extends Vt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Mm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],d=i[r+1]-c,p=(o-c)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new de:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new vt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new D)}s[0]=new D,o[0]=new D;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),d<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ot(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ot(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Sm extends ji{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*h+this.aX,u=d*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ww extends Sm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function wm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let d=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,p*=c,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Lg=new D,Ig=new D,Qf=new wm,jf=new wm,eh=new wm;class ul extends ji{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Ig.subVectors(r[0],r[1]).add(r[0]),u=Ig);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Lg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Lg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),m<1e-4&&(m=y),v<1e-4&&(v=y),Qf.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,m,y,v),jf.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,m,y,v),eh.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,m,y,v)}else this.curveType==="catmullrom"&&(Qf.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),jf.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),eh.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return i.set(Qf.calc(l),jf.calc(l),eh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ng(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Xw(n,e){const t=1-n;return t*t*e}function Yw(n,e){return 2*(1-n)*n*e}function qw(n,e){return n*n*e}function ka(n,e,t,i){return Xw(n,e)+Yw(n,t)+qw(n,i)}function $w(n,e){const t=1-n;return t*t*t*e}function Kw(n,e){const t=1-n;return 3*t*t*n*e}function Zw(n,e){return 3*(1-n)*n*n*e}function Jw(n,e){return n*n*n*e}function za(n,e,t,i,r){return $w(n,e)+Kw(n,t)+Zw(n,i)+Jw(n,r)}class _y extends ji{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(za(e,r.x,s.x,o.x,a.x),za(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qw extends ji{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(za(e,r.x,s.x,o.x,a.x),za(e,r.y,s.y,o.y,a.y),za(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xy extends ji{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jw extends ji{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yy extends ji{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ka(e,r.x,s.x,o.x),ka(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class My extends ji{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ka(e,r.x,s.x,o.x),ka(e,r.y,s.y,o.y),ka(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Em extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Ng(a,l.x,u.x,c.x,h.x),Ng(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new de().fromArray(r))}return this}}var Ac=Object.freeze({__proto__:null,ArcCurve:Ww,CatmullRomCurve3:ul,CubicBezierCurve:_y,CubicBezierCurve3:Qw,EllipseCurve:Sm,LineCurve:xy,LineCurve3:jw,QuadraticBezierCurve:yy,QuadraticBezierCurve3:My,SplineCurve:Em});class eE extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Ac[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Jd extends eE{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new xy(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new yy(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new _y(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Em(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Sm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Tm extends Jd{constructor(e){super(e),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Jd().fromJSON(r))}return this}}function tE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Sy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=oE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let d=t;d<r;d+=t){const p=n[d],m=n[d+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return cl(s,o,t,a,l,u,0),o}function Sy(n,e,t,i,r){let s;if(r===vE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Dg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Dg(o/i|0,n[o],n[o+1],s);return s&&Fo(s,s.next)&&(hl(s),s=s.next),s}function As(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fo(t,t.next)||Ot(t.prev,t,t.next)===0)){if(hl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function cl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&fE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?iE(n,i,r,s):nE(n)){e.push(l.i,n.i,u.i),hl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=rE(As(n),e),cl(n,e,t,i,r,s,2)):o===2&&sE(n,e,t,i,r,s):cl(As(n),e,t,i,r,s,1);break}}}function nE(n){const e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),d=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=d&&m.y>=h&&m.y<=p&&Ma(r,a,s,l,o,u,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function iE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ot(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,d=o.y,p=Math.min(a,l,u),m=Math.min(c,h,d),y=Math.max(a,l,u),v=Math.max(c,h,d),f=Qd(p,m,e,t,i),g=Qd(y,v,e,t,i);let x=n.prevZ,S=n.nextZ;for(;x&&x.z>=f&&S&&S.z<=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=v&&x!==r&&x!==o&&Ma(a,c,l,h,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=p&&S.x<=y&&S.y>=m&&S.y<=v&&S!==r&&S!==o&&Ma(a,c,l,h,u,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=v&&x!==r&&x!==o&&Ma(a,c,l,h,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=g;){if(S.x>=p&&S.x<=y&&S.y>=m&&S.y<=v&&S!==r&&S!==o&&Ma(a,c,l,h,u,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function rE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Fo(i,r)&&Ey(i,t,t.next,r)&&fl(i,r)&&fl(r,i)&&(e.push(i.i,t.i,r.i),hl(t),hl(t.next),t=n=r),t=t.next}while(t!==n);return As(t)}function sE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pE(o,a)){let l=Ty(o,a);o=As(o,o.next),l=As(l,l.next),cl(o,e,t,i,r,s,0),cl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function oE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=Sy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(dE(u))}r.sort(aE);for(let s=0;s<r.length;s++)t=lE(r[s],t);return t}function aE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function lE(n,e){const t=uE(n,e);if(!t)return e;const i=Ty(t,n);return As(i,i.next),As(t,t.next)}function uE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Fo(n,t))return t;do{if(Fo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&wy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);fl(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&cE(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function cE(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function fE(n,e,t,i){let r=n;do r.z===0&&(r.z=Qd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,hE(r)}function hE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Qd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function dE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function wy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ma(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&wy(n,e,t,i,r,s,o,a)}function pE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!mE(n,e)&&(fl(n,e)&&fl(e,n)&&gE(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||Fo(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fo(n,e){return n.x===e.x&&n.y===e.y}function Ey(n,e,t,i){const r=hu(Ot(n,e,t)),s=hu(Ot(n,e,i)),o=hu(Ot(t,i,n)),a=hu(Ot(t,i,e));return!!(r!==s&&o!==a||r===0&&fu(n,t,e)||s===0&&fu(n,i,e)||o===0&&fu(t,n,i)||a===0&&fu(t,e,i))}function fu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function hu(n){return n>0?1:n<0?-1:0}function mE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ey(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function fl(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function gE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ty(n,e){const t=jd(n.i,n.x,n.y),i=jd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Dg(n,e,t,i){const r=jd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function hl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function jd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class _E{static triangulate(e,t,i=2){return tE(e,t,i)}}class po{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return po.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Ug(e),Fg(i,e);let o=e.length;t.forEach(Ug);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Fg(i,t[l]);const a=_E.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Ug(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Fg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Jc extends It{constructor(e=new Tm([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new at(r,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:xE;let x,S=!1,E,w,_,M;if(f){x=f.getSpacedPoints(c),S=!0,d=!1;const Z=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(c,Z),w=new D,_=new D,M=new D}d||(v=0,p=0,m=0,y=0);const R=a.extractPoints(u);let T=R.shape;const C=R.holes;if(!po.isClockWise(T)){T=T.reverse();for(let Z=0,ae=C.length;Z<ae;Z++){const te=C[Z];po.isClockWise(te)&&(C[Z]=te.reverse())}}function O(Z){const te=10000000000000001e-36;let le=Z[0];for(let we=1;we<=Z.length;we++){const Ze=we%Z.length,Le=Z[Ze],Qe=Le.x-le.x,ie=Le.y-le.y,pe=Qe*Qe+ie*ie,U=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(le.x),Math.abs(le.y)),dt=te*U*U;if(pe<=dt){Z.splice(Ze,1),we--;continue}le=Le}}O(T),C.forEach(O);const P=C.length,N=T;for(let Z=0;Z<P;Z++){const ae=C[Z];T=T.concat(ae)}function F(Z,ae,te){return ae||mt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ae,te)}const B=T.length;function G(Z,ae,te){let le,we,Ze;const Le=Z.x-ae.x,Qe=Z.y-ae.y,ie=te.x-Z.x,pe=te.y-Z.y,U=Le*Le+Qe*Qe,dt=Le*pe-Qe*ie;if(Math.abs(dt)>Number.EPSILON){const Ke=Math.sqrt(U),Je=Math.sqrt(ie*ie+pe*pe),ye=ae.x-Qe/Ke,_t=ae.y+Le/Ke,Be=te.x-pe/Je,je=te.y+ie/Je,I=((Be-ye)*pe-(je-_t)*ie)/(Le*pe-Qe*ie);le=ye+Le*I-Z.x,we=_t+Qe*I-Z.y;const A=le*le+we*we;if(A<=2)return new de(le,we);Ze=Math.sqrt(A/2)}else{let Ke=!1;Le>Number.EPSILON?ie>Number.EPSILON&&(Ke=!0):Le<-Number.EPSILON?ie<-Number.EPSILON&&(Ke=!0):Math.sign(Qe)===Math.sign(pe)&&(Ke=!0),Ke?(le=-Qe,we=Le,Ze=Math.sqrt(U)):(le=Le,we=Qe,Ze=Math.sqrt(U/2))}return new de(le/Ze,we/Ze)}const H=[];for(let Z=0,ae=N.length,te=ae-1,le=Z+1;Z<ae;Z++,te++,le++)te===ae&&(te=0),le===ae&&(le=0),H[Z]=G(N[Z],N[te],N[le]);const W=[];let X,j=H.concat();for(let Z=0,ae=P;Z<ae;Z++){const te=C[Z];X=[];for(let le=0,we=te.length,Ze=we-1,Le=le+1;le<we;le++,Ze++,Le++)Ze===we&&(Ze=0),Le===we&&(Le=0),X[le]=G(te[le],te[Ze],te[Le]);W.push(X),j=j.concat(X)}let _e;if(v===0)_e=po.triangulateShape(N,C);else{const Z=[],ae=[];for(let te=0;te<v;te++){const le=te/v,we=p*Math.cos(le*Math.PI/2),Ze=m*Math.sin(le*Math.PI/2)+y;for(let Le=0,Qe=N.length;Le<Qe;Le++){const ie=F(N[Le],H[Le],Ze);Oe(ie.x,ie.y,-we),le===0&&Z.push(ie)}for(let Le=0,Qe=P;Le<Qe;Le++){const ie=C[Le];X=W[Le];const pe=[];for(let U=0,dt=ie.length;U<dt;U++){const Ke=F(ie[U],X[U],Ze);Oe(Ke.x,Ke.y,-we),le===0&&pe.push(Ke)}le===0&&ae.push(pe)}}_e=po.triangulateShape(Z,ae)}const Y=_e.length,ce=m+y;for(let Z=0;Z<B;Z++){const ae=d?F(T[Z],j[Z],ce):T[Z];S?(_.copy(E.normals[0]).multiplyScalar(ae.x),w.copy(E.binormals[0]).multiplyScalar(ae.y),M.copy(x[0]).add(_).add(w),Oe(M.x,M.y,M.z)):Oe(ae.x,ae.y,0)}for(let Z=1;Z<=c;Z++)for(let ae=0;ae<B;ae++){const te=d?F(T[ae],j[ae],ce):T[ae];S?(_.copy(E.normals[Z]).multiplyScalar(te.x),w.copy(E.binormals[Z]).multiplyScalar(te.y),M.copy(x[Z]).add(_).add(w),Oe(M.x,M.y,M.z)):Oe(te.x,te.y,h/c*Z)}for(let Z=v-1;Z>=0;Z--){const ae=Z/v,te=p*Math.cos(ae*Math.PI/2),le=m*Math.sin(ae*Math.PI/2)+y;for(let we=0,Ze=N.length;we<Ze;we++){const Le=F(N[we],H[we],le);Oe(Le.x,Le.y,h+te)}for(let we=0,Ze=C.length;we<Ze;we++){const Le=C[we];X=W[we];for(let Qe=0,ie=Le.length;Qe<ie;Qe++){const pe=F(Le[Qe],X[Qe],le);S?Oe(pe.x,pe.y+x[c-1].y,x[c-1].x+te):Oe(pe.x,pe.y,h+te)}}}Se(),ge();function Se(){const Z=r.length/3;if(d){let ae=0,te=B*ae;for(let le=0;le<Y;le++){const we=_e[le];be(we[2]+te,we[1]+te,we[0]+te)}ae=c+v*2,te=B*ae;for(let le=0;le<Y;le++){const we=_e[le];be(we[0]+te,we[1]+te,we[2]+te)}}else{for(let ae=0;ae<Y;ae++){const te=_e[ae];be(te[2],te[1],te[0])}for(let ae=0;ae<Y;ae++){const te=_e[ae];be(te[0]+B*c,te[1]+B*c,te[2]+B*c)}}i.addGroup(Z,r.length/3-Z,0)}function ge(){const Z=r.length/3;let ae=0;fe(N,ae),ae+=N.length;for(let te=0,le=C.length;te<le;te++){const we=C[te];fe(we,ae),ae+=we.length}i.addGroup(Z,r.length/3-Z,1)}function fe(Z,ae){let te=Z.length;for(;--te>=0;){const le=te;let we=te-1;we<0&&(we=Z.length-1);for(let Ze=0,Le=c+v*2;Ze<Le;Ze++){const Qe=B*Ze,ie=B*(Ze+1),pe=ae+le+Qe,U=ae+we+Qe,dt=ae+we+ie,Ke=ae+le+ie;xe(pe,U,dt,Ke)}}}function Oe(Z,ae,te){l.push(Z),l.push(ae),l.push(te)}function be(Z,ae,te){Ye(Z),Ye(ae),Ye(te);const le=r.length/3,we=g.generateTopUV(i,r,le-3,le-2,le-1);ve(we[0]),ve(we[1]),ve(we[2])}function xe(Z,ae,te,le){Ye(Z),Ye(ae),Ye(le),Ye(ae),Ye(te),Ye(le);const we=r.length/3,Ze=g.generateSideWallUV(i,r,we-6,we-3,we-2,we-1);ve(Ze[0]),ve(Ze[1]),ve(Ze[3]),ve(Ze[1]),ve(Ze[2]),ve(Ze[3])}function Ye(Z){r.push(l[Z*3+0]),r.push(l[Z*3+1]),r.push(l[Z*3+2])}function ve(Z){s.push(Z.x),s.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return yE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ac[r.type]().fromJSON(r)),new Jc(i,e.options)}}const xE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new de(s,o),new de(a,l),new de(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],d=e[r*3],p=e[r*3+1],m=e[r*3+2],y=e[s*3],v=e[s*3+1],f=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new de(o,1-l),new de(u,1-h),new de(d,1-m),new de(y,1-f)]:[new de(a,1-l),new de(c,1-h),new de(p,1-m),new de(v,1-f)]}};function yE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class hs extends It{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new D,d=new de,p=new D,m=new D,y=new D;let v=0,f=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,p.x=f*1,p.y=-v,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:v=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,p.x=f*1,p.y=-v,p.z=f*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let g=0;g<=t;g++){const x=i+g*c*r,S=Math.sin(x),E=Math.cos(x);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*S,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),d.x=g/t,d.y=w/(e.length-1),a.push(d.x,d.y);const _=l[3*w+0]*S,M=l[3*w+1],R=l[3*w+0]*E;u.push(_,M,R)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){const S=x+g*e.length,E=S,w=S+e.length,_=S+e.length+1,M=S+1;s.push(E,w,M),s.push(_,M,w)}this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.points,e.segments,e.phiStart,e.phiLength)}}class En extends It{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,d=t/l,p=[],m=[],y=[],v=[];for(let f=0;f<c;f++){const g=f*d-o;for(let x=0;x<u;x++){const S=x*h-s;m.push(S,-g,0),y.push(0,0,1),v.push(x/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<a;g++){const x=g+u*f,S=g+u*(f+1),E=g+1+u*(f+1),w=g+1+u*f;p.push(x,S,w),p.push(S,E,w)}this.setIndex(p),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.width,e.height,e.widthSegments,e.heightSegments)}}class Am extends It{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const d=(t-e)/r,p=new D,m=new de;for(let y=0;y<=r;y++){for(let v=0;v<=i;v++){const f=s+v/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,c.push(m.x,m.y)}h+=d}for(let y=0;y<r;y++){const v=y*(i+1);for(let f=0;f<i;f++){const g=f+v,x=g,S=g+i+1,E=g+i+2,w=g+1;a.push(x,S,w),a.push(S,E,w)}}this.setIndex(a),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Am(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class tn extends It{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new D,d=new D,p=[],m=[],y=[],v=[];for(let f=0;f<=i;f++){const g=[],x=f/i,S=o+x*a,E=e*Math.cos(S),w=Math.sqrt(e*e-E*E);let _=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const R=M/t,T=r+R*s;h.x=-w*Math.cos(T),h.y=E,h.z=w*Math.sin(T),m.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),v.push(R+_,1-x),g.push(u++)}c.push(g)}for(let f=0;f<i;f++)for(let g=0;g<t;g++){const x=c[f][g+1],S=c[f][g],E=c[f+1][g],w=c[f+1][g+1];(f!==0||o>0)&&p.push(x,S,w),(f!==i-1||l<Math.PI)&&p.push(S,E,w)}this.setIndex(p),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Un extends It{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],d=new D,p=new D,m=new D;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let f=0;f<=r;f++){const g=f/r*s;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),m.subVectors(p,d).normalize(),c.push(m.x,m.y,m.z),h.push(f/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const f=(r+1)*y+v-1,g=(r+1)*(y-1)+v-1,x=(r+1)*(y-1)+v,S=(r+1)*y+v;l.push(f,g,S),l.push(g,x,S)}this.setIndex(l),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Oo extends It{constructor(e=new My(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,u=new de;let c=new D;const h=[],d=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(p,2));function y(){for(let x=0;x<t;x++)v(x);v(s===!1?t:0),g(),f()}function v(x){c=e.getPointAt(x/t,c);const S=o.normals[x],E=o.binormals[x];for(let w=0;w<=r;w++){const _=w/r*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);l.x=R*S.x+M*E.x,l.y=R*S.y+M*E.y,l.z=R*S.z+M*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=t;x++)for(let S=1;S<=r;S++){const E=(r+1)*(x-1)+(S-1),w=(r+1)*x+(S-1),_=(r+1)*x+S,M=(r+1)*(x-1)+S;m.push(E,w,M),m.push(w,_,M)}}function g(){for(let x=0;x<=t;x++)for(let S=0;S<=r;S++)u.x=x/t,u.y=S/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Oo(new Ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ko(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Og(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Og(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Nn(n){const e={};for(let t=0;t<n.length;t++){const i=ko(n[t]);for(const r in i)e[r]=i[r]}return e}function Og(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ME(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ay(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const dl={clone:ko,merge:Nn};var SE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SE,this.fragmentShader=wE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ko(e.uniforms),this.uniformsGroups=ME(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new de().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class by extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mt extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zo extends Mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return So('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){So('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class EE extends Qi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kg extends Qi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new $e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class TE extends Qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class AE extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bE extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class yl extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ry extends yl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const th=new vt,zg=new D,Bg=new D;class bm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;zg.setFromMatrixPosition(e.matrixWorld),t.position.copy(zg),Bg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===al||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const du=new D,pu=new xr,Gi=new D;class Cy extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(du,pu,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,pu,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(du,pu,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,pu,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new D,Hg=new de,Gg=new de;class Xn extends Cy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Do*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Hg,Gg),t.subVectors(Gg,Hg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class RE extends bm{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Do*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class CE extends yl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new RE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class PE extends bm{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}}class Vg extends yl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new PE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Rm extends Cy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class LE extends bm{constructor(){super(new Rm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ep extends yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new LE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const $s=-90,Ks=1;class tp extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xn($s,Ks,e,t);r.layers=this.layers,this.add(r);const s=new Xn($s,Ks,e,t);s.layers=this.layers,this.add(s);const o=new Xn($s,Ks,e,t);o.layers=this.layers,this.add(o);const a=new Xn($s,Ks,e,t);a.layers=this.layers,this.add(a);const l=new Xn($s,Ks,e,t);l.layers=this.layers,this.add(l);const u=new Xn($s,Ks,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===al)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class IE extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class NE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=DE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function DE(){this._document.hidden===!1&&this.reset()}function Wg(n,e,t,i){const r=UE(i);switch(t){case jx:return n*e;case lm:return n*e/r.components*r.byteLength;case um:return n*e/r.components*r.byteLength;case Es:return n*e*2/r.components*r.byteLength;case cm:return n*e*2/r.components*r.byteLength;case ey:return n*e*3/r.components*r.byteLength;case qi:return n*e*4/r.components*r.byteLength;case fm:return n*e*4/r.components*r.byteLength;case Vu:case Wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xu:case Yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:case wd:return Math.max(n,16)*Math.max(e,8)/4;case yd:case Sd:return Math.max(n,8)*Math.max(e,8)/2;case Ed:case Td:case bd:case Rd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ad:case xc:case Cd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Id:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Od:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wd:case Xd:case Yd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qd:case $d:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case Kd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function UE(n){switch(n){case si:case Kx:return{byteLength:1,components:1};case ol:case Zx:case kn:return{byteLength:2,components:1};case om:case am:return{byteLength:2,components:4};case Ji:case sm:case Di:return{byteLength:4,components:1};case Jx:case Qx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qp}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Py(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function FE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){const m=h[d],y=h[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){const y=h[p];n.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var OE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kE=`#ifdef USE_ALPHAHASH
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
#endif`,zE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VE=`#ifdef USE_AOMAP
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
#endif`,WE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XE=`#ifdef USE_BATCHING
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
#endif`,YE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$E=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZE=`#ifdef USE_IRIDESCENCE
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
#endif`,JE=`#ifdef USE_BUMPMAP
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
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oT=`#define PI 3.141592653589793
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
} // validated`,aT=`vec3 transformedNormal = objectNormal;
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
#endif`,lT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hT="gl_FragColor = linearToOutputTexel( gl_FragColor );",dT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pT=`#ifdef USE_ENVMAP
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
#endif`,mT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gT=`#ifdef USE_ENVMAP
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
#endif`,vT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_T=`#ifdef USE_ENVMAP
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
#endif`,xT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ST=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wT=`#ifdef USE_GRADIENTMAP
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
}`,ET=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,RT=`#ifdef USE_ENVMAP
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
#endif`,CT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,LT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NT=`PhysicalMaterial material;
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
#endif`,DT=`uniform sampler2D dfgLUT;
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
}`,UT=`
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
#endif`,FT=`#if defined( RE_IndirectDiffuse )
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
#endif`,OT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YT=`#if defined( USE_POINTS_UV )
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
#endif`,qT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$T=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ZT=`#if defined( USE_MORPHCOLORS )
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
#endif`,JT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QT=`#ifdef USE_MORPHTARGETS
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
#endif`,jT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s2=`#ifdef USE_NORMALMAP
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
#endif`,o2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M2=`float getShadowMask() {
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
}`,S2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w2=`#ifdef USE_SKINNING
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
#endif`,E2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T2=`#ifdef USE_SKINNING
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
#endif`,A2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P2=`#ifdef USE_TRANSMISSION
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
#endif`,L2=`#ifdef USE_TRANSMISSION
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
#endif`,I2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O2=`uniform sampler2D t2D;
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z2=`uniform float backgroundBlurriness;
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G2=`#include <common>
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
}`,V2=`#if DEPTH_PACKING == 3200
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
}`,W2=`#define DISTANCE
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
}`,X2=`#define DISTANCE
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
}`,Y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$2=`uniform float scale;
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
}`,K2=`uniform vec3 diffuse;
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
}`,Z2=`#include <common>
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
}`,J2=`uniform vec3 diffuse;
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
}`,Q2=`#define LAMBERT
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
}`,j2=`#define LAMBERT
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
}`,eA=`#define MATCAP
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
}`,tA=`#define MATCAP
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
}`,nA=`#define NORMAL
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
}`,iA=`#define NORMAL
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
}`,rA=`#define PHONG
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
}`,sA=`#define PHONG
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
}`,oA=`#define STANDARD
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
}`,aA=`#define STANDARD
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
}`,lA=`#define TOON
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
}`,uA=`#define TOON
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
}`,cA=`uniform float size;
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
}`,fA=`uniform vec3 diffuse;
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
}`,hA=`#include <common>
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
}`,dA=`uniform vec3 color;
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
}`,pA=`uniform float rotation;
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
}`,mA=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:OE,alphahash_pars_fragment:kE,alphamap_fragment:zE,alphamap_pars_fragment:BE,alphatest_fragment:HE,alphatest_pars_fragment:GE,aomap_fragment:VE,aomap_pars_fragment:WE,batching_pars_vertex:XE,batching_vertex:YE,begin_vertex:qE,beginnormal_vertex:$E,bsdfs:KE,iridescence_fragment:ZE,bumpmap_pars_fragment:JE,clipping_planes_fragment:QE,clipping_planes_pars_fragment:jE,clipping_planes_pars_vertex:eT,clipping_planes_vertex:tT,color_fragment:nT,color_pars_fragment:iT,color_pars_vertex:rT,color_vertex:sT,common:oT,defaultnormal_vertex:aT,displacementmap_pars_vertex:lT,displacementmap_vertex:uT,emissivemap_fragment:cT,emissivemap_pars_fragment:fT,colorspace_fragment:hT,colorspace_pars_fragment:dT,envmap_fragment:pT,envmap_common_pars_fragment:mT,envmap_pars_fragment:gT,envmap_pars_vertex:vT,envmap_physical_pars_fragment:RT,envmap_vertex:_T,fog_vertex:xT,fog_pars_vertex:yT,fog_fragment:MT,fog_pars_fragment:ST,gradientmap_pars_fragment:wT,lightmap_pars_fragment:ET,lights_lambert_fragment:TT,lights_lambert_pars_fragment:AT,lights_pars_begin:bT,lights_toon_fragment:CT,lights_toon_pars_fragment:PT,lights_phong_fragment:LT,lights_phong_pars_fragment:IT,lights_physical_fragment:NT,lights_physical_pars_fragment:DT,lights_fragment_begin:UT,lights_fragment_maps:FT,lights_fragment_end:OT,lightprobes_pars_fragment:kT,logdepthbuf_fragment:zT,logdepthbuf_pars_fragment:BT,logdepthbuf_pars_vertex:HT,logdepthbuf_vertex:GT,map_fragment:VT,map_pars_fragment:WT,map_particle_fragment:XT,map_particle_pars_fragment:YT,metalnessmap_fragment:qT,metalnessmap_pars_fragment:$T,morphinstance_vertex:KT,morphcolor_vertex:ZT,morphnormal_vertex:JT,morphtarget_pars_vertex:QT,morphtarget_vertex:jT,normal_fragment_begin:e2,normal_fragment_maps:t2,normal_pars_fragment:n2,normal_pars_vertex:i2,normal_vertex:r2,normalmap_pars_fragment:s2,clearcoat_normal_fragment_begin:o2,clearcoat_normal_fragment_maps:a2,clearcoat_pars_fragment:l2,iridescence_pars_fragment:u2,opaque_fragment:c2,packing:f2,premultiplied_alpha_fragment:h2,project_vertex:d2,dithering_fragment:p2,dithering_pars_fragment:m2,roughnessmap_fragment:g2,roughnessmap_pars_fragment:v2,shadowmap_pars_fragment:_2,shadowmap_pars_vertex:x2,shadowmap_vertex:y2,shadowmask_pars_fragment:M2,skinbase_vertex:S2,skinning_pars_vertex:w2,skinning_vertex:E2,skinnormal_vertex:T2,specularmap_fragment:A2,specularmap_pars_fragment:b2,tonemapping_fragment:R2,tonemapping_pars_fragment:C2,transmission_fragment:P2,transmission_pars_fragment:L2,uv_pars_fragment:I2,uv_pars_vertex:N2,uv_vertex:D2,worldpos_vertex:U2,background_vert:F2,background_frag:O2,backgroundCube_vert:k2,backgroundCube_frag:z2,cube_vert:B2,cube_frag:H2,depth_vert:G2,depth_frag:V2,distance_vert:W2,distance_frag:X2,equirect_vert:Y2,equirect_frag:q2,linedashed_vert:$2,linedashed_frag:K2,meshbasic_vert:Z2,meshbasic_frag:J2,meshlambert_vert:Q2,meshlambert_frag:j2,meshmatcap_vert:eA,meshmatcap_frag:tA,meshnormal_vert:nA,meshnormal_frag:iA,meshphong_vert:rA,meshphong_frag:sA,meshphysical_vert:oA,meshphysical_frag:aA,meshtoon_vert:lA,meshtoon_frag:uA,points_vert:cA,points_frag:fA,shadow_vert:hA,shadow_frag:dA,sprite_vert:pA,sprite_frag:mA},ke={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Xi={basic:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Nn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Nn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new $e(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Nn([ke.points,ke.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Nn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Nn([ke.common,ke.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Nn([ke.sprite,ke.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Nn([ke.common,ke.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Nn([ke.lights,ke.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Xi.physical={uniforms:Nn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const mu={r:0,b:0,g:0},gA=new vt,Ly=new tt;Ly.set(-1,0,0,0,1,0,0,0,1);function vA(n,e,t,i,r,s){const o=new $e(0);let a=r===!0?0:1,l,u,c=null,h=0,d=null;function p(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const S=g.backgroundBlurriness>0;x=e.get(x,S)}return x}function m(g){let x=!1;const S=p(g);S===null?v(o,a):S&&S.isColor&&(v(S,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(g,x){const S=p(x);S&&S.isCubeTexture?(u===void 0&&(u=new it(new Tn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:ko(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gA.makeRotationFromEuler(x.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ly),u.material.toneMapped=ft.getTransfer(S.colorSpace)!==yt,(c!==S||h!==S.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,h=S.version,d=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new it(new En(2,2),new Fn({name:"BackgroundMaterial",uniforms:ko(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ft.getTransfer(S.colorSpace)!==yt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||h!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,h=S.version,d=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,x){g.getRGB(mu,Ay(n)),t.buffers.color.setClear(mu.r,mu.g,mu.b,x,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:y,dispose:f}}function _A(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(C,L,O,P,N){let F=!1;const B=h(C,P,O,L);s!==B&&(s=B,u(s.object)),F=p(C,P,O,N),F&&m(C,P,O,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,S(C,L,O,P),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function u(C){return n.bindVertexArray(C)}function c(C){return n.deleteVertexArray(C)}function h(C,L,O,P){const N=P.wireframe===!0;let F=i[L.id];F===void 0&&(F={},i[L.id]=F);const B=C.isInstancedMesh===!0?C.id:0;let G=F[B];G===void 0&&(G={},F[B]=G);let H=G[O.id];H===void 0&&(H={},G[O.id]=H);let W=H[N];return W===void 0&&(W=d(l()),H[N]=W),W}function d(C){const L=[],O=[],P=[];for(let N=0;N<t;N++)L[N]=0,O[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,L,O,P){const N=s.attributes,F=L.attributes;let B=0;const G=O.getAttributes();for(const H in G)if(G[H].location>=0){const X=N[H];let j=F[H];if(j===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),X===void 0||X.attribute!==j||j&&X.data!==j.data)return!0;B++}return s.attributesNum!==B||s.index!==P}function m(C,L,O,P){const N={},F=L.attributes;let B=0;const G=O.getAttributes();for(const H in G)if(G[H].location>=0){let X=F[H];X===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(X=C.instanceColor));const j={};j.attribute=X,X&&X.data&&(j.data=X.data),N[H]=j,B++}s.attributes=N,s.attributesNum=B,s.index=P}function y(){const C=s.newAttributes;for(let L=0,O=C.length;L<O;L++)C[L]=0}function v(C){f(C,0)}function f(C,L){const O=s.newAttributes,P=s.enabledAttributes,N=s.attributeDivisors;O[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),N[C]!==L&&(n.vertexAttribDivisor(C,L),N[C]=L)}function g(){const C=s.newAttributes,L=s.enabledAttributes;for(let O=0,P=L.length;O<P;O++)L[O]!==C[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function x(C,L,O,P,N,F,B){B===!0?n.vertexAttribIPointer(C,L,O,N,F):n.vertexAttribPointer(C,L,O,P,N,F)}function S(C,L,O,P){y();const N=P.attributes,F=O.getAttributes(),B=L.defaultAttributeValues;for(const G in F){const H=F[G];if(H.location>=0){let W=N[G];if(W===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){const X=W.normalized,j=W.itemSize,_e=e.get(W);if(_e===void 0)continue;const Y=_e.buffer,ce=_e.type,Se=_e.bytesPerElement,ge=ce===n.INT||ce===n.UNSIGNED_INT||W.gpuType===sm;if(W.isInterleavedBufferAttribute){const fe=W.data,Oe=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,be=W.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let xe=0;xe<H.locationSize;xe++)f(H.location+xe,fe.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let xe=0;xe<H.locationSize;xe++)v(H.location+xe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let xe=0;xe<H.locationSize;xe++)x(H.location+xe,j/H.locationSize,ce,X,Oe*Se,(be+j/H.locationSize*xe)*Se,ge)}else{if(W.isInstancedBufferAttribute){for(let fe=0;fe<H.locationSize;fe++)f(H.location+fe,W.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let fe=0;fe<H.locationSize;fe++)v(H.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let fe=0;fe<H.locationSize;fe++)x(H.location+fe,j/H.locationSize,ce,X,j*Se,j/H.locationSize*fe*Se,ge)}}else if(B!==void 0){const X=B[G];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(H.location,X);break;case 3:n.vertexAttrib3fv(H.location,X);break;case 4:n.vertexAttrib4fv(H.location,X);break;default:n.vertexAttrib1fv(H.location,X)}}}}g()}function E(){R();for(const C in i){const L=i[C];for(const O in L){const P=L[O];for(const N in P){const F=P[N];for(const B in F)c(F[B].object),delete F[B];delete P[N]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;const L=i[C.id];for(const O in L){const P=L[O];for(const N in P){const F=P[N];for(const B in F)c(F[B].object),delete F[B];delete P[N]}}delete i[C.id]}function _(C){for(const L in i){const O=i[L];for(const P in O){const N=O[P];if(N[C.id]===void 0)continue;const F=N[C.id];for(const B in F)c(F[B].object),delete F[B];delete N[C.id]}}}function M(C){for(const L in i){const O=i[L],P=C.isInstancedMesh===!0?C.id:0,N=O[P];if(N!==void 0){for(const F in N){const B=N[F];for(const G in B)c(B[G].object),delete B[G];delete N[F]}delete O[P],Object.keys(O).length===0&&delete i[L]}}}function R(){T(),o=!0,s!==r&&(s=r,u(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:v,disableUnusedAttributes:g}}function xA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function yA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==qi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const M=_===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==Di&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(et("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:S,maxSamples:E,samples:w}}function MA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Lr,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){const m=h.clippingPlanes,y=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||m===null||m.length===0||s&&!v)s?c(null):u();else{const g=s?0:i,x=g*4;let S=f.clippingState||null;l.value=S,S=c(m,d,x,p);for(let E=0;E!==x;++E)S[E]=t[E];f.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,p,m){const y=h!==null?h.length:0;let v=null;if(y!==0){if(v=l.value,m!==!0||v===null){const f=p+y*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,S=p;x!==y;++x,S+=4)o.copy(h[x]).applyMatrix4(g,a),o.normal.toArray(v,S),v[S+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class Cm extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new my(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tn(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:ko(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:_s});s.uniforms.tEquirect.value=t;const o=new it(r,s),a=t.minFilter;return t.minFilter===Or&&(t.minFilter=$n),new tp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Xg=256,SA=3,wA=20,Iy=256,Ny=16,EA=3,TA=new D,AA=new $e;class pl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tp(1,10,null),this._boxMesh=new it(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=TA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(AA));const v=new tp(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$g(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xg,oy(e))}_fromTexture(e,t){e.mapping===Lo||e.mapping===rl?this._setSize(e.image.length===0?Xg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Yg(e,!1,!1),i=Math.log2(e)-SA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Lo||e.mapping===rl?(this._cubemapMaterial===null&&(this._cubemapMaterial=$g()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bA(),this._integrationMaterial=RA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ny);for(let o=0;o<=i;o++){const a=pl.lodToRoughness(o,i);if(o>i-EA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Iy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=CA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Yg(n,e,t){return new Cm(n,{minFilter:Or,generateMipmaps:e,type:kn,colorSpace:Mc,depthBuffer:t})}function Ml(n,e,t){return new Fn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:An,blending:_s,depthTest:!1,depthWrite:!1})}function bA(){return Ml("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Iy}u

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
	`)}function RA(){return Ml("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ny}},`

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
	`)}function CA(){return Ml("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wA}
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
	`)}function qg(){return Ml("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $g(){return Ml("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function PA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===bf||p===Rf)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const y=new Cm(m.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",u),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,m=p===bf||p===Rf,y=p===Lo||p===rl;if(m||y){let v=t.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new pl(n)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return m&&g&&g.height>0||y&&g&&l(g)?(i===null&&(i=new pl(n)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function a(d,p){return p===bf?d.mapping=Lo:p===Rf&&(d.mapping=rl),d}function l(d){let p=0;const m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function LA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&So("WebGLRenderer: "+i+" extension not supported."),r}}}function IA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function c(m){const y=m.attributes;for(const v in y)e.update(y[v],n.ARRAY_BUFFER)}function h(m){const y=m.index,v=m.attributes.position;let f=0;if(v===void 0)return;const g=y!==null?y.array.length:v.array.length/3-1,x=v.count>=65535?fy:cy,S=new x(Math.ceil(g/3)*6,1),E=S.array;if(y!==null){const _=y.array;f=y.version;for(let M=0,R=0;M<g;M+=3){const T=_[M+0],C=_[M+1],L=_[M+2];E[R++]=T,E[R++]=C,E[R++]=C,E[R++]=L,E[R++]=L,E[R++]=T}}else{f=v.version;for(let _=0,M=0;_<g;_+=3){const R=_+0,T=_+1,C=_+2;E[M++]=R,E[M++]=T,E[M++]=T,E[M++]=C,E[M++]=C,E[M++]=R}}S.version=f;const w=s.get(m);w&&e.remove(w),s.set(m,S)}function d(m){const y=s.get(m);if(y){const v=m.index;v!==null&&y.version<v.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const y=r[m].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function NA(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function u(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*o,p),t.update(d,i,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let y=0;for(let v=0;v<p;v++)y+=d[v];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function DA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function UA(n,e,t){const i=new WeakMap,r=new Ft;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let T=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var p=T;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),y===!0&&(S=2),v===!0&&(S=3);let E=a.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*w*4*h),M=new ay(_,E,w,h);M.type=Di,M.needsUpdate=!0;const R=S*4;for(let C=0;C<h;C++){const L=f[C],O=g[C],P=x[C],N=E*w*4*C;for(let F=0;F<L.count;F++){const B=F*R;m===!0&&(r.fromBufferAttribute(L,F),_[N+B+0]=r.x,_[N+B+1]=r.y,_[N+B+2]=r.z,_[N+B+3]=0),y===!0&&(r.fromBufferAttribute(O,F),_[N+B+4]=r.x,_[N+B+5]=r.y,_[N+B+6]=r.z,_[N+B+7]=0),v===!0&&(r.fromBufferAttribute(P,F),_[N+B+8]=r.x,_[N+B+9]=r.y,_[N+B+10]=r.z,_[N+B+11]=P.itemSize===4?r.w:1)}}d={count:h,texture:M,size:new de(E,w)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function FA(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const OA={[jp]:"LINEAR_TONE_MAPPING",[em]:"REINHARD_TONE_MAPPING",[tm]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[im]:"AGX_TONE_MAPPING",[rm]:"NEUTRAL_TONE_MAPPING",[nm]:"CUSTOM_TONE_MAPPING"};function kA(n,e,t,i,r,s){const o=new zn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new It;c.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new at([0,2,0,0,2,0],2));const h=new by({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new it(c,h),p=new Rm(-1,1,1,-1,0,1);let m=null,y=null,v=!1,f,g=null,x=[],S=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<x.length;_++){const M=x[_];M.setSize&&M.setSize(E,w)}},this.setEffects=function(E){x=E,S=x.length>0&&x[0].isRenderPass===!0;const w=o.width,_=o.height;x.length>0&&a===null&&(a=new zn(w,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new zn(w,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&x.some(R=>R.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new Uo(w,_),s===!0&&(u.format=kr,u.type=Io)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let R=0;R<x.length;R++){const T=x[R];T.setSize&&T.setSize(w,_),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(u)}},this.begin=function(E,w){if(v||E.toneMapping===dr&&x.length===0)return!1;if(g=w,w!==null){const _=w.width,M=w.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return S===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=dr,!0},this.hasRenderPass=function(){return S},this.end=function(E,w){E.toneMapping=f,v=!0;let _=o,M=a;for(let R=0;R<x.length;R++){const T=x[R];T.enabled!==!1&&(T.render(E,M,_,w),T.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,h.defines={},ft.getTransfer(m)===yt&&(h.defines.SRGB_TRANSFER="");const R=OA[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(g),E.render(d,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Dy=new bn,Uy=new Uo(1,1),Fy=new gy(1),Oy=new ay,ky=new Tw,zy=new my,Kg=[],Zg=[],Jg=new Float32Array(16),Qg=new Float32Array(9),jg=new Float32Array(4);function Xo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Kg[r];if(s===void 0&&(s=new Float32Array(r),Kg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qc(n,e){let t=Zg[e];t===void 0&&(t=new Int32Array(e),Zg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function BA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function HA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function GA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function VA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;jg.set(i),n.uniformMatrix2fv(this.addr,!1,jg),rn(t,i)}}function WA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Qg.set(i),n.uniformMatrix3fv(this.addr,!1,Qg),rn(t,i)}}function XA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Jg.set(i),n.uniformMatrix4fv(this.addr,!1,Jg),rn(t,i)}}function YA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function $A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function KA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function ZA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function JA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function QA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function jA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function jc(n){return n.version===0&&(n.compareFunction=iy,n.needsUpdate=!0),n}function eb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=jc(Uy):s=Dy,t.setTexture2D(e||s,r)}function tb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ky,r)}function nb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=jc(Fy):s=zy,t.setTextureCube(e||s,r)}function ib(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Oy,r)}function rb(n){switch(n){case 5126:return zA;case 35664:return BA;case 35665:return HA;case 35666:return GA;case 35674:return VA;case 35675:return WA;case 35676:return XA;case 5124:case 35670:return YA;case 35667:case 35671:return qA;case 35668:case 35672:return $A;case 35669:case 35673:return KA;case 5125:return ZA;case 36294:return JA;case 36295:return QA;case 36296:return jA;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}function sb(n,e){n.uniform1fv(this.addr,e)}function ob(n,e){const t=Xo(e,this.size,2);n.uniform2fv(this.addr,t)}function ab(n,e){const t=Xo(e,this.size,3);n.uniform3fv(this.addr,t)}function lb(n,e){const t=Xo(e,this.size,4);n.uniform4fv(this.addr,t)}function ub(n,e){const t=Xo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cb(n,e){const t=Xo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fb(n,e){const t=Xo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hb(n,e){n.uniform1iv(this.addr,e)}function db(n,e){n.uniform2iv(this.addr,e)}function pb(n,e){n.uniform3iv(this.addr,e)}function mb(n,e){n.uniform4iv(this.addr,e)}function gb(n,e){n.uniform1uiv(this.addr,e)}function vb(n,e){n.uniform2uiv(this.addr,e)}function _b(n,e){n.uniform3uiv(this.addr,e)}function xb(n,e){n.uniform4uiv(this.addr,e)}function yb(n,e,t){const i=this.cache,r=e.length,s=Qc(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=jc(Uy):o=Dy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Mb(n,e,t){const i=this.cache,r=e.length,s=Qc(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ky,s[o])}function Sb(n,e,t){const i=this.cache,r=e.length,s=Qc(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=jc(Fy):o=zy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function wb(n,e,t){const i=this.cache,r=e.length,s=Qc(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Oy,s[o])}function Eb(n){switch(n){case 5126:return sb;case 35664:return ob;case 35665:return ab;case 35666:return lb;case 35674:return ub;case 35675:return cb;case 35676:return fb;case 5124:case 35670:return hb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return vb;case 36295:return _b;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return wb}}class Tb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rb(t.type)}}class Ab{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eb(t.type)}}class bb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const nh=/(\w+)(\])?(\[|\.)?/g;function ev(n,e){n.seq.push(e),n.map[e.id]=e}function Rb(n,e,t){const i=n.name,r=i.length;for(nh.lastIndex=0;;){const s=nh.exec(i),o=nh.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){ev(t,u===void 0?new Tb(a,n,e):new Ab(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new bb(a),ev(t,h)),t=h}}}class qu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Rb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function tv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Cb=37297;let Pb=0;function Lb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const nv=new tt;function Ib(n){ft._getMatrix(nv,ft.workingColorSpace,n);const e=`mat3( ${nv.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Sc:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function iv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Lb(n.getShaderSource(e),a)}else return s}function Nb(n,e){const t=Ib(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Db={[jp]:"Linear",[em]:"Reinhard",[tm]:"Cineon",[Yc]:"ACESFilmic",[im]:"AgX",[rm]:"Neutral",[nm]:"Custom"};function Ub(n,e){const t=Db[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gu=new D;function Fb(){ft.getLuminanceCoefficients(gu);const n=gu.x.toFixed(4),e=gu.y.toFixed(4),t=gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ob(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function kb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Sa(n){return n!==""}function rv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function np(n){return n.replace(Bb,Hb)}function Hb(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return np(t)}const Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ov(n){return n.replace(Gb,Vb)}function Vb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function av(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Wb={[Gu]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};function Xb(n){return Wb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Yb={[rl]:"ENVMAP_MODE_REFRACTION"};function qb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Yb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $b={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[V1]:"ENVMAP_BLENDING_MIX",[W1]:"ENVMAP_BLENDING_ADD"};function Kb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$b[n.combine]||"ENVMAP_BLENDING_NONE"}function Zb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Xb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=qb(t),h=Kb(t),d=Ob(t),p=kb(s),m=r.createProgram();let y,v,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),v.length>0&&(v+=`
`)):(y=[av(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),v=[av(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?st.tonemapping_pars_fragment:"",t.toneMapping!==dr?Ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Nb("linearToOutputTexel",t.outputColorSpace),Fb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),o=np(o),o=rv(o,t),o=sv(o,t),a=np(a),a=rv(a,t),a=sv(a,t),o=ov(o),a=ov(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===rg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=f+y+o,x=f+v+a,S=tv(r,r.VERTEX_SHADER,g),E=tv(r,r.FRAGMENT_SHADER,x);r.attachShader(m,S),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(T){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(m)||"",L=r.getShaderInfoLog(S)||"",O=r.getShaderInfoLog(E)||"",P=C.trim(),N=L.trim(),F=O.trim();let B=!0,G=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,S,E);else{const H=iv(r,S,"vertex"),W=iv(r,E,"fragment");mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+H+`
`+W)}else P!==""?et("WebGLProgram: Program Info Log:",P):(N===""||F==="")&&(G=!1);G&&(T.diagnostics={runnable:B,programLog:P,vertexShader:{log:N,prefix:y},fragmentShader:{log:F,prefix:v}})}r.deleteShader(S),r.deleteShader(E),_=new qu(r,m),M=zb(r,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,Cb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}let Jb=0;class Qb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new jb(e),t.set(e,i)),i}}class jb{constructor(e){this.id=Jb++,this.code=e,this.usedTimes=0}}function eR(n){return n===Es||n===xc||n===yc}function tR(n,e,t,i,r,s){const o=new ly,a=new Qb,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,R,T,C,L){const O=T.fog,P=C.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||N,F),G=d[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,X=W!==void 0?W.length:0;let j=0;P.morphAttributes.position!==void 0&&(j=1),P.morphAttributes.normal!==void 0&&(j=2),P.morphAttributes.color!==void 0&&(j=3);let _e,Y,ce,Se;if(G){const Ae=Xi[G];_e=Ae.vertexShader,Y=Ae.fragmentShader}else{_e=_.vertexShader,Y=_.fragmentShader;const Ae=a.getVertexShaderStage(_),rt=a.getFragmentShaderStage(_);a.update(_,Ae,rt),ce=Ae.id,Se=rt.id}const ge=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Oe=C.isInstancedMesh===!0,be=C.isBatchedMesh===!0,xe=!!_.map,Ye=!!_.matcap,ve=!!B,Z=ve&&B.isPMREMTexture===!0,ae=!!_.aoMap,te=!!_.lightMap,le=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,Ze=!!_.displacementMap,Le=!!_.emissiveMap,Qe=!!_.metalnessMap,ie=!!_.roughnessMap,pe=_.anisotropy>0,U=_.clearcoat>0,dt=_.diffuseRoughness>0,Ke=_.dispersion>0,Je=_.retroreflectivity>0,ye=_.iridescence>0,_t=_.sheen>0,Be=_.transmission>0,je=pe&&!!_.anisotropyMap,I=U&&!!_.clearcoatMap,A=U&&!!_.clearcoatNormalMap,$=U&&!!_.clearcoatRoughnessMap,me=dt&&!!_.diffuseRoughnessMap,ue=ye&&!!_.iridescenceMap,Ce=ye&&!!_.iridescenceThicknessMap,Ie=_t&&!!_.sheenColorMap,re=_t&&!!_.sheenRoughnessMap,oe=!!_.specularMap,Te=!!_.specularColorMap,k=!!_.specularIntensityMap,se=Be&&!!_.transmissionMap,ne=Be&&!!_.thicknessMap,Ne=!!_.gradientMap,Re=!!_.alphaMap,z=_.alphaTest>0,Q=!!_.alphaHash,he=!!_.extensions;let q=dr;_.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(q=n.toneMapping);const Me=Z?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ge={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:_e,fragmentShader:Y,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:Se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:be,batchingColor:be&&C._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&C.instanceColor!==null,instancingMorph:Oe&&C.morphTexture!==null,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:xe,matcap:Ye,envMap:ve,envMapMode:ve&&B.mapping,envMapPMREM:Z,envMapMaxLod:Z?Me.length-1:null,envMapSize:Z?Me[0].width:null,aoMap:ae,lightMap:te,bumpMap:le,normalMap:we,displacementMap:Ze,emissiveMap:Le,normalMapObjectSpace:we&&_.normalMapType===q1,normalMapTangentSpace:we&&_.normalMapType===No,packedNormalMap:we&&_.normalMapType===No&&eR(_.normalMap.format),metalnessMap:Qe,roughnessMap:ie,anisotropy:pe,anisotropyMap:je,clearcoat:U,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:dt,diffuseRoughnessMap:me,dispersion:Ke,retroreflection:Je,iridescence:ye,iridescenceMap:ue,iridescenceThicknessMap:Ce,sheen:_t,sheenColorMap:Ie,sheenRoughnessMap:re,specularMap:oe,specularColorMap:Te,specularIntensityMap:k,transmission:Be,transmissionMap:se,thicknessMap:ne,gradientMap:Ne,opaque:_.transparent===!1&&_.blending===Ua&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:z,alphaHash:Q,combine:_.combine,mapUv:xe&&p(_.map.channel),aoMapUv:ae&&p(_.aoMap.channel),lightMapUv:te&&p(_.lightMap.channel),bumpMapUv:le&&p(_.bumpMap.channel),normalMapUv:we&&p(_.normalMap.channel),displacementMapUv:Ze&&p(_.displacementMap.channel),emissiveMapUv:Le&&p(_.emissiveMap.channel),metalnessMapUv:Qe&&p(_.metalnessMap.channel),roughnessMapUv:ie&&p(_.roughnessMap.channel),anisotropyMapUv:je&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(_.sheenRoughnessMap.channel),specularMapUv:oe&&p(_.specularMap.channel),specularColorMapUv:Te&&p(_.specularColorMap.channel),specularIntensityMapUv:k&&p(_.specularIntensityMap.channel),transmissionMapUv:se&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:Re&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(we||pe),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(xe||Re),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:j,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:xe&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:Le&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hn,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function y(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(v(M,_),f(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function f(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const M=d[_.type];let R;if(M){const T=Xi[M];R=dl.clone(T.uniforms)}else R=_.uniforms;return R}function x(_,M){let R=c.get(M);return R!==void 0?++R.usedTimes:(R=new Zb(n,M,_,r),u.push(R),c.set(M,R)),R}function S(_){if(--_.usedTimes===0){const M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:g,acquireProgram:x,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:w}}function nR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function iR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function lv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function uv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,m,y,v,f){let g=n[e];return g===void 0?(g={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:v,group:f},n[e]=g):(g.id=d.id,g.object=d,g.geometry=p,g.material=m,g.materialVariant=o(d),g.groupOrder=y,g.renderOrder=d.renderOrder,g.z=v,g.group=f),e++,g}function l(d,p,m,y,v,f,g){g.reversedDepth===!0&&(v=-v);const x=a(d,p,m,y,v,f);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function u(d,p,m,y,v,f){const g=a(d,p,m,y,v,f);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(d,p){t.length>1&&t.sort(d||iR),i.length>1&&i.sort(p||lv),r.length>1&&r.sort(p||lv)}function h(){for(let d=e,p=n.length;d<p;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function rR(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new uv,n.set(i,[o])):r>=s.length?(o=new uv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new $e};break;case"SpotLight":t={position:new D,direction:new D,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function oR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let aR=0;function lR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function uR(n){const e=new sR,t=oR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new D);const r=new D,s=new vt,o=new vt;function a(u){let c=0,h=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,m=0,y=0,v=0,f=0,g=0,x=0,S=0,E=0,w=0,_=0,M=0,R=0,T=0;u.sort(lR);for(let L=0,O=u.length;L<O;L++){const P=u[L],N=P.color,F=P.intensity,B=P.distance;let G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Es?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=N.r*F,h+=N.g*F,d+=N.b*F;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],F);T++}else if(P.isSunLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,X=t.get(P);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=G;const j=W.getViewportCount();for(let _e=0;_e<j;_e++)i.sunShadowMatrix[y+_e]=W.getMatrix(_e),i.sunShadowCascade[y+_e]=W._cascadeData[_e];y+=j,m++}i.sun[p]=H,p++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,X=t.get(P);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.directionalShadow[v]=X,i.directionalShadowMap[v]=G,i.directionalShadowMatrix[v]=P.shadow.matrix,E++}i.directional[v]=H,v++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(N).multiplyScalar(F),H.distance=B,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[g]=H;const W=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,W.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[g]=W.matrix,P.castShadow){const X=t.get(P);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=G,_++}g++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(N).multiplyScalar(F),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[x]=H,x++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const W=P.shadow,X=t.get(P);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,i.pointShadow[f]=X,i.pointShadowMap[f]=G,i.pointShadowMatrix[f]=P.shadow.matrix,w++}i.point[f]=H,f++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(F),H.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[S]=H,S++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.sunLength!==p||C.directionalLength!==v||C.pointLength!==f||C.spotLength!==g||C.rectAreaLength!==x||C.hemiLength!==S||C.numSunShadows!==m||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==M||C.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=x,i.point.length=f,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,C.sunLength=p,C.directionalLength=v,C.pointLength=f,C.spotLength=g,C.rectAreaLength=x,C.hemiLength=S,C.numSunShadows=m,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=M,C.numLightProbes=T,i.version=aR++)}function l(u,c){let h=0,d=0,p=0,m=0,y=0,v=0;const f=c.matrixWorldInverse;for(let g=0,x=u.length;g<x;g++){const S=u[g];if(S.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),h++}else if(S.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),d++}else if(S.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),m++}else if(S.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),o.identity(),s.copy(S.matrixWorld),s.premultiply(f),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function cv(n){const e=new uR(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function cR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new cv(n),e.set(r,[a])):s>=o.length?(a=new cv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const fR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hR=`uniform sampler2D shadow_pass;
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
}`,dR=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],pR=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],fv=new vt,ha=new D,ih=new D;function mR(n,e,t){let i=new ll;const r=new de,s=new de,o=new Ft,a=new AE,l=new bE,u={},c=t.maxTextureSize,h={[Zr]:An,[An]:Zr,[hn]:hn},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:fR,fragmentShader:hR}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new It;m.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new it(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let f=this.type;this.render=function(w,_,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===Xx&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gu);const R=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(_s),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const O=f!==this.type;O&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=w.length;P<N;P++){const F=w[P],B=F.shadow;if(B===void 0){et("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const G=B.getFrameExtents();r.multiply(G),s.copy(B.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/G.x),r.x=s.x*G.x,B.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/G.y),r.y=s.y*G.y,B.mapSize.y=s.y));const H=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ya){if(F.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new zn(r.x,r.y,{format:Es,type:kn,minFilter:$n,magFilter:$n,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new Uo(r.x,r.y,Di),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=Jr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=dn,B.map.depthTexture.magFilter=dn}else F.isPointLight?(B.map=new Cm(r.x),B.map.depthTexture=new gy(r.x,Ji)):(B.map=new zn(r.x,r.y),B.map.depthTexture=new Uo(r.x,r.y,Ji)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=Jr,this.type===Gu?(B.map.depthTexture.compareFunction=H?ny:ty,B.map.depthTexture.minFilter=$n,B.map.depthTexture.magFilter=$n):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=dn,B.map.depthTexture.magFilter=dn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,M);const X=B.camera.layers.mask&4294967294?B.camera.layers:M.layers;for(let j=0;j<W;j++){const _e=B.getCamera(j);if(F.isPointLight){const Y=B.camera,ce=B.matrix,Se=F.distance||Y.far;Se!==Y.far&&(Y.far=Se,Y.updateProjectionMatrix()),ha.setFromMatrixPosition(F.matrixWorld),Y.position.copy(ha),ih.copy(Y.position),ih.add(dR[j]),Y.up.copy(pR[j]),Y.lookAt(ih),Y.updateMatrixWorld(),ce.makeTranslation(-ha.x,-ha.y,-ha.z),fv.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(fv,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,j),n.clear();else{j===0&&(n.setRenderTarget(B.map),n.clear());const Y=B.getViewport(j);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),L.viewport(o)}i=B.getFrustum(j),S(_,M,_e,F,X,this.type)}B.isPointLightShadow!==!0&&this.type===ya&&g(B,M),B.needsUpdate=!1}f=this.type,v.needsUpdate=!1,n.setRenderTarget(R,T,C)};function g(w,_){const M=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new zn(r.x,r.y,{format:Es,type:kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,M,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,M,p,y,null)}function x(w,_,M,R){let T=null;const C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=M.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=T.uuid,O=_.uuid;let P=u[L];P===void 0&&(P={},u[L]=P);let N=P[O];N===void 0&&(N=T.clone(),P[O]=N,_.addEventListener("dispose",E)),T=N}if(T.visible=_.visible,T.wireframe=_.wireframe,R===ya?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:h[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=n.properties.get(T);L.light=M}return T}function S(w,_,M,R,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===ya)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const P=e.update(w),N=w.material;if(Array.isArray(N)){const F=P.groups;for(let B=0,G=F.length;B<G;B++){const H=F[B],W=N[H.materialIndex];if(W&&W.visible){const X=x(w,W,R,C);w.onBeforeShadow(n,w,_,M,P,X,H),n.renderBufferDirect(M,null,P,X,w,H),w.onAfterShadow(n,w,_,M,P,X,H)}}}else if(N.visible){const F=x(w,N,R,C);w.onBeforeShadow(n,w,_,M,P,F,null),n.renderBufferDirect(M,null,P,F,w,null),w.onAfterShadow(n,w,_,M,P,F,null)}}const O=w.children;for(let P=0,N=O.length;P<N;P++)S(O[P],_,M,R,T,C)}function E(w){w.target.removeEventListener("dispose",E);for(const M in u){const R=u[M],T=w.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function gR(n,e){function t(){let k=!1;const se=new Ft;let ne=null;const Ne=new Ft(0,0,0,0);return{setMask:function(Re){ne!==Re&&!k&&(n.colorMask(Re,Re,Re,Re),ne=Re)},setLocked:function(Re){k=Re},setClear:function(Re,z,Q,he,q){q===!0&&(Re*=he,z*=he,Q*=he),se.set(Re,z,Q,he),Ne.equals(se)===!1&&(n.clearColor(Re,z,Q,he),Ne.copy(se))},reset:function(){k=!1,ne=null,Ne.set(-1,0,0,0)}}}function i(){let k=!1,se=!1,ne=null,Ne=null,Re=null;return{setReversed:function(z){if(se!==z){const Q=e.get("EXT_clip_control");z?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),se=z;const he=Re;Re=null,this.setClear(he)}},getReversed:function(){return se},setTest:function(z){z?fe(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(z){ne!==z&&!k&&(n.depthMask(z),ne=z)},setFunc:function(z){if(se&&(z=iw[z]),Ne!==z){switch(z){case hd:n.depthFunc(n.NEVER);break;case dd:n.depthFunc(n.ALWAYS);break;case pd:n.depthFunc(n.LESS);break;case il:n.depthFunc(n.LEQUAL);break;case md:n.depthFunc(n.EQUAL);break;case gd:n.depthFunc(n.GEQUAL);break;case vd:n.depthFunc(n.GREATER);break;case _d:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=z}},setLocked:function(z){k=z},setClear:function(z){Re!==z&&(Re=z,se&&(z=1-z),n.clearDepth(z))},reset:function(){k=!1,ne=null,Ne=null,Re=null,se=!1}}}function r(){let k=!1,se=null,ne=null,Ne=null,Re=null,z=null,Q=null,he=null,q=null;return{setTest:function(Me){k||(Me?fe(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(Me){se!==Me&&!k&&(n.stencilMask(Me),se=Me)},setFunc:function(Me,Ge,Ae){(ne!==Me||Ne!==Ge||Re!==Ae)&&(n.stencilFunc(Me,Ge,Ae),ne=Me,Ne=Ge,Re=Ae)},setOp:function(Me,Ge,Ae){(z!==Me||Q!==Ge||he!==Ae)&&(n.stencilOp(Me,Ge,Ae),z=Me,Q=Ge,he=Ae)},setLocked:function(Me){k=Me},setClear:function(Me){q!==Me&&(n.clearStencil(Me),q=Me)},reset:function(){k=!1,se=null,ne=null,Ne=null,Re=null,z=null,Q=null,he=null,q=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},d={},p=new WeakMap,m=[],y=null,v=!1,f=null,g=null,x=null,S=null,E=null,w=null,_=null,M=new $e(0,0,0),R=0,T=!1,C=null,L=null,O=null,P=null,N=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=G>=2);let W=null,X={};const j=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),Y=new Ft().fromArray(j),ce=new Ft().fromArray(_e);function Se(k,se,ne,Ne){const Re=new Uint8Array(4),z=n.createTexture();n.bindTexture(k,z),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<ne;Q++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(se+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return z}const ge={};ge[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(il),le(!1),we(tg),fe(n.CULL_FACE),ae(_s);function fe(k){c[k]!==!0&&(n.enable(k),c[k]=!0)}function Oe(k){c[k]!==!1&&(n.disable(k),c[k]=!1)}function be(k,se){return d[k]!==se?(n.bindFramebuffer(k,se),d[k]=se,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=se),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=se),!0):!1}function xe(k,se){let ne=m,Ne=!1;if(k){ne=p.get(se),ne===void 0&&(ne=[],p.set(se,ne));const Re=k.textures;if(ne.length!==Re.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let z=0,Q=Re.length;z<Q;z++)ne[z]=n.COLOR_ATTACHMENT0+z;ne.length=Re.length,Ne=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(ne)}function Ye(k){return y!==k?(n.useProgram(k),y=k,!0):!1}const ve={[js]:n.FUNC_ADD,[A1]:n.FUNC_SUBTRACT,[b1]:n.FUNC_REVERSE_SUBTRACT};ve[R1]=n.MIN,ve[C1]=n.MAX;const Z={[P1]:n.ZERO,[L1]:n.ONE,[I1]:n.SRC_COLOR,[Yx]:n.SRC_ALPHA,[k1]:n.SRC_ALPHA_SATURATE,[F1]:n.DST_COLOR,[D1]:n.DST_ALPHA,[N1]:n.ONE_MINUS_SRC_COLOR,[qx]:n.ONE_MINUS_SRC_ALPHA,[O1]:n.ONE_MINUS_DST_COLOR,[U1]:n.ONE_MINUS_DST_ALPHA,[z1]:n.CONSTANT_COLOR,[B1]:n.ONE_MINUS_CONSTANT_COLOR,[H1]:n.CONSTANT_ALPHA,[G1]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(k,se,ne,Ne,Re,z,Q,he,q,Me){if(k===_s){v===!0&&(Oe(n.BLEND),v=!1);return}if(v===!1&&(fe(n.BLEND),v=!0),k!==T1){if(k!==f||Me!==T){if((g!==js||E!==js)&&(n.blendEquation(n.FUNC_ADD),g=js,E=js),Me)switch(k){case Ua:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zi:n.blendFunc(n.ONE,n.ONE);break;case ng:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ig:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ua:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ng:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ig:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",k);break}x=null,S=null,w=null,_=null,M.set(0,0,0),R=0,f=k,T=Me}return}Re=Re||se,z=z||ne,Q=Q||Ne,(se!==g||Re!==E)&&(n.blendEquationSeparate(ve[se],ve[Re]),g=se,E=Re),(ne!==x||Ne!==S||z!==w||Q!==_)&&(n.blendFuncSeparate(Z[ne],Z[Ne],Z[z],Z[Q]),x=ne,S=Ne,w=z,_=Q),(he.equals(M)===!1||q!==R)&&(n.blendColor(he.r,he.g,he.b,q),M.copy(he),R=q),f=k,T=!1}function te(k,se){k.side===hn?Oe(n.CULL_FACE):fe(n.CULL_FACE);let ne=k.side===An;se&&(ne=!ne),le(ne),k.blending===Ua&&k.transparent===!1?ae(_s):ae(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const Ne=k.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Le(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(k){C!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),C=k)}function we(k){k!==w1?(fe(n.CULL_FACE),k!==L&&(k===tg?n.cullFace(n.BACK):k===E1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),L=k}function Ze(k){k!==O&&(B&&n.lineWidth(k),O=k)}function Le(k,se,ne){k?(fe(n.POLYGON_OFFSET_FILL),(P!==se||N!==ne)&&(P=se,N=ne,o.getReversed()&&(se=-se,ne=-ne),n.polygonOffset(se,ne))):Oe(n.POLYGON_OFFSET_FILL)}function Qe(k){k?fe(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function ie(k){k===void 0&&(k=n.TEXTURE0+F-1),W!==k&&(n.activeTexture(k),W=k)}function pe(k,se,ne){ne===void 0&&(W===null?ne=n.TEXTURE0+F-1:ne=W);let Ne=X[ne];Ne===void 0&&(Ne={type:void 0,texture:void 0},X[ne]=Ne),(Ne.type!==k||Ne.texture!==se)&&(W!==ne&&(n.activeTexture(ne),W=ne),n.bindTexture(k,se||ge[k]),Ne.type=k,Ne.texture=se)}function U(){const k=X[W];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function dt(){try{n.compressedTexImage2D(...arguments)}catch(k){mt("WebGLState:",k)}}function Ke(){try{n.compressedTexImage3D(...arguments)}catch(k){mt("WebGLState:",k)}}function Je(){try{n.texSubImage2D(...arguments)}catch(k){mt("WebGLState:",k)}}function ye(){try{n.texSubImage3D(...arguments)}catch(k){mt("WebGLState:",k)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch(k){mt("WebGLState:",k)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(k){mt("WebGLState:",k)}}function je(){try{n.texStorage2D(...arguments)}catch(k){mt("WebGLState:",k)}}function I(){try{n.texStorage3D(...arguments)}catch(k){mt("WebGLState:",k)}}function A(){try{n.texImage2D(...arguments)}catch(k){mt("WebGLState:",k)}}function $(){try{n.texImage3D(...arguments)}catch(k){mt("WebGLState:",k)}}function me(k){return h[k]!==void 0?h[k]:n.getParameter(k)}function ue(k,se){h[k]!==se&&(n.pixelStorei(k,se),h[k]=se)}function Ce(k){Y.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function Ie(k){ce.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ce.copy(k))}function re(k,se){let ne=u.get(se);ne===void 0&&(ne=new WeakMap,u.set(se,ne));let Ne=ne.get(k);Ne===void 0&&(Ne=n.getUniformBlockIndex(se,k.name),n.uniformBlockBinding(se,Ne,Ne),ne.set(k,Ne))}function oe(k,se,ne){const Re=u.get(se).get(k);l[Re]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Re,ne),l[Re]=ne)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},W=null,X={},d={},l={},p=new WeakMap,m=[],y=null,v=!1,f=null,g=null,x=null,S=null,E=null,w=null,_=null,M=new $e(0,0,0),R=0,T=!1,C=null,L=null,O=null,P=null,N=null,Y.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:Oe,bindFramebuffer:be,drawBuffers:xe,useProgram:Ye,setBlending:ae,setMaterial:te,setFlipSided:le,setCullFace:we,setLineWidth:Ze,setPolygonOffset:Le,setScissorTest:Qe,activeTexture:ie,bindTexture:pe,unbindTexture:U,compressedTexImage2D:dt,compressedTexImage3D:Ke,texImage2D:A,texImage3D:$,pixelStorei:ue,getParameter:me,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:je,texStorage3D:I,texSubImage2D:Je,texSubImage3D:ye,compressedTexSubImage2D:_t,compressedTexSubImage3D:Be,scissor:Ce,viewport:Ie,reset:Te}}function vR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new de,c=new WeakMap,h=new Set;let d;const p=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(I,A){return v?new OffscreenCanvas(I,A):wc("canvas")}function g(I,A,$){let me=1;const ue=je(I);if((ue.width>$||ue.height>$)&&(me=$/Math.max(ue.width,ue.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Ce=Math.floor(me*ue.width),Ie=Math.floor(me*ue.height);d===void 0&&(d=f(Ce,Ie));const re=A?f(Ce,Ie):d;return re.width=Ce,re.height=Ie,re.getContext("2d").drawImage(I,0,0,Ce,Ie),et("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ce+"x"+Ie+")."),re}else return"data"in I&&et("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),I;return I}function x(I){return I.generateMipmaps}function S(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(I,A,$,me,ue,Ce=!1){if(I!==null){if(n[I]!==void 0)return n[I];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;me&&(Ie=e.get("EXT_texture_norm16"),Ie||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=A;if(A===n.RED&&($===n.FLOAT&&(re=n.R32F),$===n.HALF_FLOAT&&(re=n.R16F),$===n.UNSIGNED_BYTE&&(re=n.R8),$===n.UNSIGNED_SHORT&&Ie&&(re=Ie.R16_EXT),$===n.SHORT&&Ie&&(re=Ie.R16_SNORM_EXT)),A===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.R8UI),$===n.UNSIGNED_SHORT&&(re=n.R16UI),$===n.UNSIGNED_INT&&(re=n.R32UI),$===n.BYTE&&(re=n.R8I),$===n.SHORT&&(re=n.R16I),$===n.INT&&(re=n.R32I)),A===n.RG&&($===n.FLOAT&&(re=n.RG32F),$===n.HALF_FLOAT&&(re=n.RG16F),$===n.UNSIGNED_BYTE&&(re=n.RG8),$===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RG16_EXT),$===n.SHORT&&Ie&&(re=Ie.RG16_SNORM_EXT)),A===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RG8UI),$===n.UNSIGNED_SHORT&&(re=n.RG16UI),$===n.UNSIGNED_INT&&(re=n.RG32UI),$===n.BYTE&&(re=n.RG8I),$===n.SHORT&&(re=n.RG16I),$===n.INT&&(re=n.RG32I)),A===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RGB8UI),$===n.UNSIGNED_SHORT&&(re=n.RGB16UI),$===n.UNSIGNED_INT&&(re=n.RGB32UI),$===n.BYTE&&(re=n.RGB8I),$===n.SHORT&&(re=n.RGB16I),$===n.INT&&(re=n.RGB32I)),A===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),$===n.UNSIGNED_INT&&(re=n.RGBA32UI),$===n.BYTE&&(re=n.RGBA8I),$===n.SHORT&&(re=n.RGBA16I),$===n.INT&&(re=n.RGBA32I)),A===n.RGB&&($===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RGB16_EXT),$===n.SHORT&&Ie&&(re=Ie.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),A===n.RGBA){const oe=Ce?Sc:ft.getTransfer(ue);$===n.FLOAT&&(re=n.RGBA32F),$===n.HALF_FLOAT&&(re=n.RGBA16F),$===n.UNSIGNED_BYTE&&(re=oe===yt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RGBA16_EXT),$===n.SHORT&&Ie&&(re=Ie.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(I,A){let $;return I?A===null||A===Ji||A===Io?$=n.DEPTH24_STENCIL8:A===Di?$=n.DEPTH32F_STENCIL8:A===ol&&($=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ji||A===Io?$=n.DEPTH_COMPONENT24:A===Di?$=n.DEPTH_COMPONENT32F:A===ol&&($=n.DEPTH_COMPONENT16),$}function M(I,A){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==dn&&I.minFilter!==$n?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function R(I){const A=new WeakRef(I);i.get(I).__ref=A,m.add(A),y.register(I,A,A)}function T(I){const A=i.get(I).__ref;A!==void 0&&(m.delete(A),y.unregister(A))}function C(I){O(I.target)}function L(I){P(I.target)}function O(I){I.removeEventListener("dispose",C),T(I),F(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&h.delete(I)}function P(I){I.removeEventListener("dispose",L),T(I),G(I)}function N(){for(const I of m){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):O(A))}m.clear(),h.clear()}function F(I){const A=i.get(I);if(A.__webglInit===void 0)return;const $=I.source,me=p.get($);if(me){const ue=me[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&B(I),Object.keys(me).length===0&&p.delete($)}i.remove(I)}function B(I){const A=i.get(I);n.deleteTexture(A.__webglTexture);const $=I.source,me=p.get($);delete me[A.__cacheKey],o.memory.textures--}function G(I){const A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const $=I.depthTexture;if($&&$.renderTarget===I&&O($),I.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(A.__webglFramebuffer[ue]))for(let Ce=0;Ce<A.__webglFramebuffer[ue].length;Ce++)n.deleteFramebuffer(A.__webglFramebuffer[ue][Ce]);else n.deleteFramebuffer(A.__webglFramebuffer[ue]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ue])}else{if(Array.isArray(A.__webglFramebuffer))for(let ue=0;ue<A.__webglFramebuffer.length;ue++)n.deleteFramebuffer(A.__webglFramebuffer[ue]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ue=0;ue<A.__webglColorRenderbuffer.length;ue++)A.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ue]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const me=I.textures;for(let ue=0,Ce=me.length;ue<Ce;ue++){const Ie=i.get(me[ue]);Ie.__webglTexture&&(n.deleteTexture(Ie.__webglTexture),o.memory.textures--),i.remove(me[ue])}i.remove(I)}let H=0;function W(){H=0}function X(){return H}function j(I){H=I}function _e(){const I=H;return I>=r.maxTextures&&et("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,I}function Y(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ce(I,A){const $=i.get(I);if(I.isVideoTexture&&_t(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){const me=I.image;if(me===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{te($,I,A);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+A)}function Se(I,A){const $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){te($,I,A);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+A)}function ge(I,A){const $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){te($,I,A);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+A)}function fe(I,A){const $=i.get(I);if(I.version>0&&$.__version!==I.version){le($,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+A)}const Oe={[sl]:n.REPEAT,[fr]:n.CLAMP_TO_EDGE,[xd]:n.MIRRORED_REPEAT},be={[dn]:n.NEAREST,[X1]:n.NEAREST_MIPMAP_NEAREST,[Hl]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[Cf]:n.LINEAR_MIPMAP_NEAREST,[Or]:n.LINEAR_MIPMAP_LINEAR},xe={[K1]:n.NEVER,[iy]:n.ALWAYS,[Z1]:n.LESS,[ty]:n.LEQUAL,[J1]:n.EQUAL,[ny]:n.GEQUAL,[Q1]:n.GREATER,[j1]:n.NOTEQUAL};function Ye(I,A){if(A.type===Di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===$n||A.magFilter===Cf||A.magFilter===Hl||A.magFilter===Or||A.minFilter===$n||A.minFilter===Cf||A.minFilter===Hl||A.minFilter===Or)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Oe[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Oe[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Oe[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,be[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,be[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,xe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===dn||A.minFilter!==Hl&&A.minFilter!==Or||A.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ve(I,A){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",C),R(A));const me=A.source;let ue=p.get(me);ue===void 0&&(ue={},p.set(me,ue));const Ce=Y(A);if(Ce!==I.__cacheKey){ue[Ce]===void 0&&(ue[Ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ue[Ce].usedTimes++;const Ie=ue[I.__cacheKey];Ie!==void 0&&(ue[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&B(A)),I.__cacheKey=Ce,I.__webglTexture=ue[Ce].texture}return $}function Z(I,A,$){return Math.floor(Math.floor(I/$)/A)}function ae(I,A,$,me){const Ce=I.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,$,me,A.data);else{Ce.sort((k,se)=>k.start-se.start);let Ie=0;for(let k=1;k<Ce.length;k++){const se=Ce[Ie],ne=Ce[k],Ne=se.start+se.count,Re=Z(ne.start,A.width,4),z=Z(se.start,A.width,4);ne.start<=Ne+1&&Re===z&&Z(ne.start+ne.count-1,A.width,4)===Re?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++Ie,Ce[Ie]=ne)}Ce.length=Ie+1;const re=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let k=0,se=Ce.length;k<se;k++){const ne=Ce[k],Ne=Math.floor(ne.start/4),Re=Math.ceil(ne.count/4),z=Ne%A.width,Q=Math.floor(Ne/A.width),he=Re,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,z,Q,he,q,$,me,A.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function te(I,A,$){let me=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=n.TEXTURE_3D);const ue=ve(I,A),Ce=A.source;t.bindTexture(me,I.__webglTexture,n.TEXTURE0+$);const Ie=i.get(Ce);if(Ce.version!==Ie.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const q=ft.getPrimaries(ft.workingColorSpace),Me=A.colorSpace===Dr?null:ft.getPrimaries(A.colorSpace),Ge=A.colorSpace===Dr||q===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=g(A.image,!1,r.maxTextureSize);oe=Be(A,oe);const Te=s.convert(A.format,A.colorSpace),k=s.convert(A.type);let se=w(A.internalFormat,Te,k,A.normalized,A.colorSpace,A.isVideoTexture);Ye(me,A);let ne;const Ne=A.mipmaps,Re=A.isVideoTexture!==!0,z=Ie.__version===void 0||ue===!0,Q=Ce.dataReady,he=M(A,oe);if(A.isDepthTexture)se=_(A.format===kr,A.type),z&&(Re?t.texStorage2D(n.TEXTURE_2D,1,se,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,se,oe.width,oe.height,0,Te,k,null));else if(A.isDataTexture)if(Ne.length>0){Re&&z&&t.texStorage2D(n.TEXTURE_2D,he,se,Ne[0].width,Ne[0].height);for(let q=0,Me=Ne.length;q<Me;q++)ne=Ne[q],Re?Q&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,Te,k,ne.data):t.texImage2D(n.TEXTURE_2D,q,se,ne.width,ne.height,0,Te,k,ne.data);A.generateMipmaps=!1}else Re?(z&&t.texStorage2D(n.TEXTURE_2D,he,se,oe.width,oe.height),Q&&ae(A,oe,Te,k)):t.texImage2D(n.TEXTURE_2D,0,se,oe.width,oe.height,0,Te,k,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Re&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,se,Ne[0].width,Ne[0].height,oe.depth);for(let q=0,Me=Ne.length;q<Me;q++)if(ne=Ne[q],A.format!==qi)if(Te!==null)if(Re){if(Q)if(A.layerUpdates.size>0){const Ge=Wg(ne.width,ne.height,A.format,A.type);for(const Ae of A.layerUpdates){const rt=ne.data.subarray(Ae*Ge/ne.data.BYTES_PER_ELEMENT,(Ae+1)*Ge/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,Ae,ne.width,ne.height,1,Te,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,oe.depth,Te,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,se,ne.width,ne.height,oe.depth,0,ne.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,oe.depth,Te,k,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,se,ne.width,ne.height,oe.depth,0,Te,k,ne.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Re&&z&&t.texStorage2D(n.TEXTURE_2D,he,se,Ne[0].width,Ne[0].height);for(let q=0,Me=Ne.length;q<Me;q++)ne=Ne[q],A.format!==qi?Te!==null?Re?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,Te,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,q,se,ne.width,ne.height,0,ne.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Q&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,Te,k,ne.data):t.texImage2D(n.TEXTURE_2D,q,se,ne.width,ne.height,0,Te,k,ne.data)}else if(A.isDataArrayTexture)if(Re){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,se,oe.width,oe.height,oe.depth),Q)if(A.layerUpdates.size>0){const q=Wg(oe.width,oe.height,A.format,A.type);for(const Me of A.layerUpdates){const Ge=oe.data.subarray(Me*q/oe.data.BYTES_PER_ELEMENT,(Me+1)*q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,oe.width,oe.height,1,Te,k,Ge)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Te,k,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,oe.width,oe.height,oe.depth,0,Te,k,oe.data);else if(A.isData3DTexture)Re?(z&&t.texStorage3D(n.TEXTURE_3D,he,se,oe.width,oe.height,oe.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Te,k,oe.data)):t.texImage3D(n.TEXTURE_3D,0,se,oe.width,oe.height,oe.depth,0,Te,k,oe.data);else if(A.isFramebufferTexture){if(z)if(Re)t.texStorage2D(n.TEXTURE_2D,he,se,oe.width,oe.height);else{let q=oe.width,Me=oe.height;for(let Ge=0;Ge<he;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,se,q,Me,0,Te,k,null),q>>=1,Me>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),oe.parentNode!==q){q.appendChild(oe),h.add(A),q.onpaint=Me=>{const Ge=Me.changedElements;for(const Ae of h)Ge.includes(Ae.image)&&(Ae.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const Ge=n.RGBA,Ae=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,Ae,rt,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Re&&z){const q=je(Ne[0]);t.texStorage2D(n.TEXTURE_2D,he,se,q.width,q.height)}for(let q=0,Me=Ne.length;q<Me;q++)ne=Ne[q],Re?Q&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Te,k,ne):t.texImage2D(n.TEXTURE_2D,q,se,Te,k,ne);A.generateMipmaps=!1}else if(Re){if(z){const q=je(oe);t.texStorage2D(n.TEXTURE_2D,he,se,q.width,q.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,k,oe)}else t.texImage2D(n.TEXTURE_2D,0,se,Te,k,oe);x(A)&&A.mipmapsAutoUpdate===!0&&S(me),Ie.__version=Ce.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function le(I,A,$){if(A.image.length!==6)return;const me=ve(I,A),ue=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+$);const Ce=i.get(ue);if(ue.version!==Ce.__version||me===!0){t.activeTexture(n.TEXTURE0+$);const Ie=ft.getPrimaries(ft.workingColorSpace),re=A.colorSpace===Dr?null:ft.getPrimaries(A.colorSpace),oe=A.colorSpace===Dr||Ie===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const Te=A.isCompressedTexture||A.image[0].isCompressedTexture,k=A.image[0]&&A.image[0].isDataTexture,se=[];for(let Ae=0;Ae<6;Ae++)!Te&&!k?se[Ae]=g(A.image[Ae],!0,r.maxCubemapSize):se[Ae]=k?A.image[Ae].image:A.image[Ae],se[Ae]=Be(A,se[Ae]);const ne=se[0],Ne=s.convert(A.format,A.colorSpace),Re=s.convert(A.type);let z=w(A.internalFormat,Ne,Re,A.normalized,A.colorSpace);const Q=A.isVideoTexture!==!0,he=Ce.__version===void 0||me===!0,q=ue.dataReady;let Me=M(A,ne);Ye(n.TEXTURE_CUBE_MAP,A);let Ge;if(A.isDepthTexture){if(z=_(A.format===kr,A.type),he)if(Q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,z,ne.width,ne.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,z,ne.width,ne.height,0,Ne,Re,null)}else if(Te){Q&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,z,ne.width,ne.height);for(let Ae=0;Ae<6;Ae++){Ge=se[Ae].mipmaps;for(let rt=0;rt<Ge.length;rt++){const Et=Ge[rt];A.format!==qi?Ne!==null?Q?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,0,0,Et.width,Et.height,Ne,Et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,z,Et.width,Et.height,0,Et.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,0,0,Et.width,Et.height,Ne,Re,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,z,Et.width,Et.height,0,Ne,Re,Et.data)}}}else{if(Ge=A.mipmaps,Q&&he){Ge.length>0&&Me++;const Ae=je(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,z,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(k){Q?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,se[Ae].width,se[Ae].height,Ne,Re,se[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,z,se[Ae].width,se[Ae].height,0,Ne,Re,se[Ae].data);for(let rt=0;rt<Ge.length;rt++){const Pt=Ge[rt].image[Ae].image;Q?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,0,0,Pt.width,Pt.height,Ne,Re,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,z,Pt.width,Pt.height,0,Ne,Re,Pt.data)}}else{Q?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Ne,Re,se[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,z,Ne,Re,se[Ae]);for(let rt=0;rt<Ge.length;rt++){const Et=Ge[rt];Q?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,0,0,Ne,Re,Et.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,z,Ne,Re,Et.image[Ae])}}}x(A)&&A.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Ce.__version=ue.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function we(I,A,$,me,ue,Ce){const Ie=s.convert($.format,$.colorSpace),re=s.convert($.type),oe=w($.internalFormat,Ie,re,$.normalized,$.colorSpace),Te=i.get(A),k=i.get($);if(k.__renderTarget=A,!Te.__hasExternalTextures){const se=Math.max(1,A.width>>Ce),ne=Math.max(1,A.height>>Ce);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ce,oe,se,ne,A.depth,0,Ie,re,null):t.texImage2D(ue,Ce,oe,se,ne,0,Ie,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ue,k.__webglTexture,0,Je(A)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ue,k.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(I,A,$){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){const me=A.depthTexture,ue=me&&me.isDepthTexture?me.type:null,Ce=_(A.stencilBuffer,ue),Ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(A),Ce,A.width,A.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(A),Ce,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,I)}else{const me=A.textures;for(let ue=0;ue<me.length;ue++){const Ce=me[ue],Ie=s.convert(Ce.format,Ce.colorSpace),re=s.convert(Ce.type),oe=w(Ce.internalFormat,Ie,re,Ce.normalized,Ce.colorSpace);ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(A),oe,A.width,A.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(A),oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,oe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(I,A,$){const me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(A.depthTexture);ue.__renderTarget=A;const Ce=me?A.depthTexture.image[0]:A.depthTexture.image;(!ue.__webglTexture||Ce.width!==A.width||Ce.height!==A.height)&&(Ce.width=A.width,Ce.height=A.height,A.depthTexture.needsUpdate=!0),me?fe(A.depthTexture,0):ce(A.depthTexture,0);const Ie=ue.__webglTexture,re=Je(A),oe=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Te=A.depthTexture.format===kr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Jr)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,oe,Ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,oe,Ie,0);else if(A.depthTexture.format===kr)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,oe,Ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,oe,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(I){const A=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const me=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",ue)};me.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=me}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let me=0;me<6;me++)Le(A.__webglFramebuffer[me],I,me);else I.texture.mipmaps.length>0?Le(A.__webglFramebuffer[0],I,0):Le(A.__webglFramebuffer,I,0);else if($){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=n.createRenderbuffer(),Ze(A.__webglDepthbuffer[me],I,!1);else{const ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ze(A.__webglDepthbuffer,I,!1);else{const ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(I,A,$){const me=i.get(I);A!==void 0&&we(me.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Qe(I)}function pe(I){const A=I.texture,$=i.get(I),me=i.get(A);I.addEventListener("dispose",L),R(I);const ue=I.textures,Ce=I.isWebGLCubeRenderTarget===!0,Ie=ue.length>1;if(Ie||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=A.version,o.memory.textures++),Ce){$.__webglFramebuffer=[];for(let re=0;re<6;re++)if(A.mipmaps.length>0){$.__webglFramebuffer[re]=[];for(let oe=0;oe<A.mipmaps.length;oe++)$.__webglFramebuffer[re][oe]=n.createFramebuffer()}else $.__webglFramebuffer[re]=n.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let re=0;re<A.mipmaps.length;re++)$.__webglFramebuffer[re]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let re=0,oe=ue.length;re<oe;re++){const Te=i.get(ue[re]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ye(I)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let re=0;re<ue.length;re++){const oe=ue[re];$.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[re]);const Te=s.convert(oe.format,oe.colorSpace),k=s.convert(oe.type),se=w(oe.internalFormat,Te,k,oe.normalized,oe.colorSpace,I.isXRRenderTarget===!0),ne=Je(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,se,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,$.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,A);for(let re=0;re<6;re++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)we($.__webglFramebuffer[re][oe],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else we($.__webglFramebuffer[re],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);x(A)?S(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let re=0,oe=ue.length;re<oe;re++){const Te=ue[re],k=i.get(Te);let se=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(se=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,k.__webglTexture),Ye(se,Te),we($.__webglFramebuffer,I,Te,n.COLOR_ATTACHMENT0+re,se,0),x(Te)&&S(se)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,me.__webglTexture),Ye(re,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)we($.__webglFramebuffer[oe],I,A,n.COLOR_ATTACHMENT0,re,oe);else we($.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,re,0);x(A)?S(re):A.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Qe(I)}function U(I){const A=I.textures;for(let $=0,me=A.length;$<me;$++){const ue=A[$];if(x(ue)&&ue.mipmapsAutoUpdate===!0){const Ce=E(I),Ie=i.get(ue).__webglTexture;t.bindTexture(Ce,Ie),S(Ce),t.unbindTexture()}}}const dt=[];function Ke(I){if(I.samples>0){if(ye(I)===!1){const A=I.textures,$=I.width,me=I.height;let ue=n.COLOR_BUFFER_BIT;const Ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(I),re=A.length>1;if(re)for(let Te=0;Te<A.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<A.length;Te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);const k=i.get(A[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,$,me,0,0,$,me,ue,n.NEAREST),l===!0&&(dt.length=0,dt.push(n.COLOR_ATTACHMENT0+Te),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&dt.push(Ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Te=0;Te<A.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);const k=i.get(A[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Je(I){return Math.min(r.maxSamples,I.samples)}function ye(I){const A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _t(I){const A=o.render.frame;c.get(I)!==A&&(c.set(I,A),I.update())}function Be(I,A){const $=I.colorSpace,me=I.format,ue=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Mc&&$!==Dr&&(ft.getTransfer($)===yt?(me!==qi||ue!==si)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",$)),A}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=_e,this.resetTextureUnits=W,this.getTextureUnits=X,this.setTextureUnits=j,this.setTexture2D=ce,this.setTexture2DArray=Se,this.setTexture3D=ge,this.setTextureCube=fe,this.rebindTextures=ie,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ye,this.dispose=N}function _R(n,e){function t(i,r=Dr){let s;const o=ft.getTransfer(r);if(i===si)return n.UNSIGNED_BYTE;if(i===om)return n.UNSIGNED_SHORT_4_4_4_4;if(i===am)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kx)return n.BYTE;if(i===Zx)return n.SHORT;if(i===ol)return n.UNSIGNED_SHORT;if(i===sm)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===jx)return n.ALPHA;if(i===ey)return n.RGB;if(i===qi)return n.RGBA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===kr)return n.DEPTH_STENCIL;if(i===lm)return n.RED;if(i===um)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===cm)return n.RG_INTEGER;if(i===fm)return n.RGBA_INTEGER;if(i===Vu||i===Wu||i===Xu||i===Yu)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Vu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Vu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yd||i===Md||i===Sd||i===wd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===yd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Md)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===xc||i===Cd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ed||i===Td)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ad)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===bd)return s.COMPRESSED_R11_EAC;if(i===Rd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xc)return s.COMPRESSED_RG11_EAC;if(i===Cd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pd||i===Ld||i===Id||i===Nd||i===Dd||i===Ud||i===Fd||i===Od||i===kd||i===zd||i===Bd||i===Hd||i===Gd||i===Vd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ld)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Id)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ud)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Od)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wd||i===Xd||i===Yd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wd)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qd||i===$d||i===yc||i===Kd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===qd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$d)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const xR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yR=`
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

}`;class MR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Fn({vertexShader:xR,fragmentShader:yR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SR extends Ps{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,m=null;const y=typeof XRWebGLBinding<"u",v=new MR,f={},g=t.getContextAttributes();let x=null,S=null;const E=[],w=[],_=new de;let M=null,R=null;const T=new Xn;T.viewport=new Ft;const C=new Xn;C.viewport=new Ft;const L=[T,C],O=new IE;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=E[Y];return ce===void 0&&(ce=new Ff,E[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=E[Y];return ce===void 0&&(ce=new Ff,E[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=E[Y];return ce===void 0&&(ce=new Ff,E[Y]=ce),ce.getHandSpace()};function F(Y){const ce=w.indexOf(Y.inputSource);if(ce===-1)return;const Se=E[ce];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,u||o),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",G);for(let Y=0;Y<E.length;Y++){const ce=w[Y];ce!==null&&(w[Y]=null,E[Y].disconnect(ce))}P=null,N=null,v.reset();for(const Y in f)delete f[Y];if(e.setRenderTarget(x),p=null,d=null,h=null,r=null,S=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",B),r.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,ge=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=g.stencil?kr:Jr,ge=g.stencil?Io:Ji);const Oe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new zn(d.textureWidth,d.textureHeight,{format:qi,type:si,depthTexture:new Uo(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new zn(p.framebufferWidth,p.framebufferHeight,{format:qi,type:si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),_e.setContext(r),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(Y){for(let ce=0;ce<Y.removed.length;ce++){const Se=Y.removed[ce],ge=w.indexOf(Se);ge>=0&&(w[ge]=null,E[ge].disconnect(Se))}for(let ce=0;ce<Y.added.length;ce++){const Se=Y.added[ce];let ge=w.indexOf(Se);if(ge===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=w.length){w.push(Se),ge=Oe;break}else if(w[Oe]===null){w[Oe]=Se,ge=Oe;break}if(ge===-1)break}const fe=E[ge];fe&&fe.connect(Se)}}function H(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ce=Y.near,Se=Y.far;v.texture!==null&&(v.depthNear>0&&(ce=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),O.near=C.near=T.near=ce,O.far=C.far=T.far=Se,(P!==O.near||N!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,N=O.far),O.layers.mask=Y.layers.mask|6,T.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;const ge=Y.parent,fe=O.cameras;H(O,ge);for(let Oe=0;Oe<fe.length;Oe++)H(fe[Oe],ge);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,O,ge)};function W(Y,ce,Se){Se===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Do*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(O)},this.getCameraTexture=function(Y){return f[Y]};let X=null;function j(Y,ce){if(c=ce.getViewerPose(u||o),m=ce,c!==null){const Se=c.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ge=!1;Se.length!==O.cameras.length&&(O.cameras.length=0,ge=!0);for(let xe=0;xe<Se.length;xe++){const Ye=Se[xe];let ve=null;if(p!==null)ve=p.getViewport(Ye);else{const ae=h.getViewSubImage(d,Ye);ve=ae.viewport,xe===0&&(e.setRenderTargetTextures(S,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(S))}let Z=L[xe];Z===void 0&&(Z=new Xn,Z.layers.enable(xe),Z.viewport=new Ft,L[xe]=Z),Z.matrix.fromArray(Ye.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Ye.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(ve.x,ve.y,ve.width,ve.height),xe===0&&(O.matrix.copy(Z.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ge===!0&&O.cameras.push(Z)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const xe=h.getDepthInformation(Se[0]);xe&&xe.isValid&&xe.texture&&v.init(xe,r.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let xe=0;xe<Se.length;xe++){const Ye=Se[xe].camera;if(Ye){let ve=f[Ye];ve||(ve=new vy,f[Ye]=ve);const Z=h.getCameraImage(Ye);ve.sourceTexture=Z}}}}for(let Se=0;Se<E.length;Se++){const ge=w[Se],fe=E[Se];ge!==null&&fe!==void 0&&fe.update(ge,ce,u||o)}X&&X(Y,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}const _e=new Py;_e.setAnimationLoop(j),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}}const wR=new vt,By=new tt;By.set(-1,0,0,0,1,0,0,0,1);function ER(n,e){function t(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,Ay(n)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,g,x,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),h(v,f)):f.isMeshPhongMaterial?(s(v,f),c(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&p(v,f,S)):f.isMeshMatcapMaterial?(s(v,f),m(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),y(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,g,x):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,t(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===An&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,t(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===An&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,t(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,t(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const g=e.get(f),x=g.envMap,S=g.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(wR.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(By),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,g,x){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*g,v.scale.value=x*.5,f.map&&(v.map.value=f.map,t(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function h(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,g){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===An&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,f){f.matcap&&(v.matcap.value=f.matcap)}function y(v,f){const g=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function TR(n,e,t,i){let r={},s={};function o(g,x){const S=x.program;i.uniformBlockBinding(g,S,r[g.id])}function a(g,x){let S=r[g.id];S===void 0&&(m(g),S=l(g),r[g.id]=S,g.addEventListener("dispose",v));const E=x.program;i.updateUBOMapping(g,E);const w=e.render.frame;s[g.id]!==w&&(u(g),s[g.id]=w)}function l(g){const x=n.createBuffer(),S=g.__size,E=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function u(g){const x=r[g.id],S=g.uniforms,E=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,_=S.length;w<_;w++){const M=S[w];if(Array.isArray(M))for(let R=0,T=M.length;R<T;R++)c(M[R],w,R,E);else c(M,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(g,x,S,E){if(d(g,x,S,E)===!0){const w=g.__offset,_=g.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){const T=_[R],C=y(T,!0);h(T,g.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,g.__data)}}function h(g,x,S){typeof g=="number"||typeof g=="boolean"?x[S]=g:g.isMatrix3?(x[S]=g.elements[0],x[S+1]=g.elements[1],x[S+2]=g.elements[2],x[S+3]=0,x[S+4]=g.elements[3],x[S+5]=g.elements[4],x[S+6]=g.elements[5],x[S+7]=0,x[S+8]=g.elements[6],x[S+9]=g.elements[7],x[S+10]=g.elements[8],x[S+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-S),S):g.toArray(x,S)}function d(g,x,S,E){const w=g.value,_=x+"_"+S;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);const M=E[_];let R=!1;for(let T=0;T<w.length;T++)p(w[T],M,T)===!0&&(R=!0);return R}return p(w,E,_)}function p(g,x,S){if(x[S]===void 0)return typeof g=="number"||typeof g=="boolean"?x[S]=g:ArrayBuffer.isView(g)?x[S]=g.slice():x[S]=g.clone(),!0;{const E=x[S];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return x[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function m(g){const x=g.uniforms;let S=0;const E=16;for(let _=0,M=x.length;_<M;_++){const R=Array.isArray(x[_])?x[_]:[x[_]];for(let T=0,C=R.length;T<C;T++){const L=R[T],O=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(x[_])||Array.isArray(L.value);let N=S;for(let B=0,G=O.length;B<G;B++){const H=O[B],W=y(H,P),X=S%E,j=X%W.boundary,_e=X+j;S+=j,_e!==0&&E-_e<W.storage&&(S+=E-_e),B===0&&(N=S),S+=W.storage}const F=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new F((S-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}const w=S%E;return w>0&&(S+=E-w),g.__size=S,g.__cache={},this}function y(g,x){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):et("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(g){const x=g.target;x.removeEventListener("dispose",v),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function f(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:f}}const AR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vi=null;function bR(){return Vi===null&&(Vi=new py(AR,16,16,Es,kn),Vi.name="DFG_LUT",Vi.minFilter=$n,Vi.magFilter=$n,Vi.wrapS=fr,Vi.wrapT=fr,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}class RR{constructor(e={}){const{canvas:t=tw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=si}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const y=p,v=new Set([fm,cm,um]),f=new Set([si,Ji,ol,Io,om,am]),g=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const _=[],M=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,L=null,O=null,P=null,N=null;this._outputColorSpace=ri;let F=0,B=0,G=null,H=-1,W=null;const X=new Ft,j=new Ft;let _e=null;const Y=new $e(0);let ce=0,Se=t.width,ge=t.height,fe=1,Oe=null,be=null;const xe=new Ft(0,0,Se,ge),Ye=new Ft(0,0,Se,ge);let ve=!1;const Z=new ll,ae=new xm;let te=!1,le=!1;const we=new vt,Ze=new D,Le=new Ft,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function pe(){return G===null?fe:1}let U=i;function dt(b,V){return t.getContext(b,V)}let Ke,Je,ye,_t,Be,je,I,A,$,me,ue,Ce,Ie,re,oe,Te,k,se,ne,Ne,Re,z,Q;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qp}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),U===null){const V="webgl2";if(U=dt(V,b),U===null)throw dt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(b){throw t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),mt("WebGLRenderer: "+b.message),b}function he(){Ke=new LA(U),Ke.init(),Re=new _R(U,Ke),Je=new yA(U,Ke,e,Re),ye=new gR(U,Ke),Je.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),O=U.createFramebuffer(),P=U.createFramebuffer(),N=U.createFramebuffer(),_t=new DA(U),Be=new nR,je=new vR(U,Ke,ye,Be,Je,Re,_t),I=new PA(T),A=new FE(U),z=new _A(U,A),$=new IA(U,A,_t,z),me=new FA(U,$,A,z,_t),se=new UA(U,Je,je),oe=new MA(Be),ue=new tR(T,I,Ke,Je,z,oe),Ce=new ER(T,Be),Ie=new rR,re=new cR(Ke),k=new vA(T,I,ye,me,m,l),Te=new mR(T,me,Je),Q=new TR(U,_t,Je,ye),ne=new xA(U,Ke,_t),Ne=new NA(U,Ke,_t),_t.programs=ue.programs,T.capabilities=Je,T.extensions=Ke,T.properties=Be,T.renderLists=Ie,T.shadowMap=Te,T.state=ye,T.info=_t}y!==si&&(R=new kA(y,t.width,t.height,a,r,s));const q=new SR(T,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=Ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(b){b!==void 0&&(fe=b,this.setSize(Se,ge,!1))},this.getSize=function(b){return b.set(Se,ge)},this.setSize=function(b,V,ee=!0){if(q.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=b,ge=V,t.width=Math.floor(b*fe),t.height=Math.floor(V*fe),ee===!0&&(t.style.width=b+"px",t.style.height=V+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(Se*fe,ge*fe).floor()},this.setDrawingBufferSize=function(b,V,ee){Se=b,ge=V,fe=ee,t.width=Math.floor(b*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,b,V)},this.setEffects=function(b){if(y===si){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let V=0;V<b.length;V++)if(b[V].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(X)},this.getViewport=function(b){return b.copy(xe)},this.setViewport=function(b,V,ee,K){b.isVector4?xe.set(b.x,b.y,b.z,b.w):xe.set(b,V,ee,K),ye.viewport(X.copy(xe).multiplyScalar(pe()).round())},this.getScissor=function(b){return b.copy(Ye)},this.setScissor=function(b,V,ee,K){b.isVector4?Ye.set(b.x,b.y,b.z,b.w):Ye.set(b,V,ee,K),ye.scissor(j.copy(Ye).multiplyScalar(pe()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(b){ye.setScissorTest(ve=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){be=b},this.getClearColor=function(b){return b.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,ee=!0){let K=0;if(b){let J=!1;if(G!==null){const Ue=G.texture.format;J=v.has(Ue)}if(J){const Ue=G.texture.type,Ve=f.has(Ue),De=k.getClearColor(),ze=k.getClearAlpha(),qe=De.r,nt=De.g,ut=De.b;Ve?(g[0]=qe,g[1]=nt,g[2]=ut,g[3]=ze,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=qe,x[1]=nt,x[2]=ut,x[3]=ze,U.clearBufferiv(U.COLOR,0,x))}else K|=U.COLOR_BUFFER_BIT}V&&(K|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),k.dispose(),Ie.dispose(),re.dispose(),je.dispose(),Be.dispose(),I.dispose(),me.dispose(),$.dispose(),z.dispose(),Q.dispose(),ue.dispose(),q.dispose(),q.removeEventListener("sessionstart",er),q.removeEventListener("sessionend",Bi),qt.stop()};function Me(b){b.preventDefault(),Ec("WebGLRenderer: Context Lost."),C=!0}function Ge(){Ec("WebGLRenderer: Context Restored."),C=!1;const b=_t.autoReset,V=Te.enabled,ee=Te.autoUpdate,K=Te.needsUpdate,J=Te.type;he(),_t.autoReset=b,Te.enabled=V,Te.autoUpdate=ee,Te.needsUpdate=K,Te.type=J}function Ae(b){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function rt(b){const V=b.target;V.removeEventListener("dispose",rt),Et(V)}function Et(b){Pt(b),Be.remove(b)}function Pt(b){const V=Be.get(b).programs;V!==void 0&&(V.forEach(function(ee){ue.releaseProgram(ee)}),b.isShaderMaterial&&ue.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,ee,K,J,Ue){V===null&&(V=Qe);const Ve=J.isMesh&&J.matrixWorld.determinantAffine()<0,De=Xy(b,V,ee,K,J);ye.setMaterial(K,Ve);let ze=ee.index,qe=1;if(K.wireframe===!0){if(ze=$.getWireframeAttribute(ee),ze===void 0)return;qe=2}const nt=ee.drawRange,ut=ee.attributes.position;let We=nt.start*qe,ct=(nt.start+nt.count)*qe;Ue!==null&&(We=Math.max(We,Ue.start*qe),ct=Math.min(ct,(Ue.start+Ue.count)*qe)),ze!==null?(We=Math.max(We,0),ct=Math.min(ct,ze.count)):ut!=null&&(We=Math.max(We,0),ct=Math.min(ct,ut.count));const $t=ct-We;if($t<0||$t===1/0)return;z.setup(J,K,De,ee,ze);let Tt,wt=ne;if(ze!==null&&(Tt=A.get(ze),wt=Ne,wt.setIndex(Tt)),J.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*pe()),wt.setMode(U.LINES)):wt.setMode(U.TRIANGLES);else if(J.isLine){let gn=K.linewidth;gn===void 0&&(gn=1),ye.setLineWidth(gn*pe()),J.isLineSegments?wt.setMode(U.LINES):J.isLineLoop?wt.setMode(U.LINE_LOOP):wt.setMode(U.LINE_STRIP)}else J.isPoints?wt.setMode(U.POINTS):J.isSprite&&wt.setMode(U.TRIANGLES);if(J.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))wt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const gn=J._multiDrawStarts,Xe=J._multiDrawCounts,Pn=J._multiDrawCount,xt=ze?A.get(ze).bytesPerElement:1,is=Be.get(K).currentProgram.getUniforms();for(let vn=0;vn<Pn;vn++)is.setValue(U,"_gl_DrawID",vn),wt.render(gn[vn]/xt,Xe[vn])}else if(J.isInstancedMesh)wt.renderInstances(We,$t,J.count);else if(ee.isInstancedBufferGeometry){const gn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Xe=Math.min(ee.instanceCount,gn);wt.renderInstances(We,$t,Xe)}else wt.render(We,$t)};function Yt(b,V,ee,K){L!==null&&b.isNodeMaterial&&L.setObject(K,b),te===!0&&oe.setState(b,ee,!1),b.transparent===!0&&b.side===hn&&b.forceSinglePass===!1?(b.side=An,b.needsUpdate=!0,$o(b,V,K),b.side=Zr,b.needsUpdate=!0,$o(b,V,K),b.side=hn):$o(b,V,K)}this.compile=function(b,V,ee=null){ee===null&&(ee=b),L!==null&&L.renderStart(b,V,ee),w=re.get(ee),w.init(V),M.push(w),ee.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),b!==ee&&b.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),le=this.localClippingEnabled,te=oe.init(this.clippingPlanes,le),te===!0&&oe.setGlobalState(this.clippingPlanes,V),L!==null&&Te.render(w.state.shadowsArray,ee,V);const K=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ue=J.material;if(Ue)if(Array.isArray(Ue))for(let Ve=0;Ve<Ue.length;Ve++){const De=Ue[Ve];Yt(De,ee,V,J),K.add(De)}else Yt(Ue,ee,V,J),K.add(Ue)}),w=M.pop(),L!==null&&L.renderEnd(),K},this.compileAsync=function(b,V,ee=null){const K=this.compile(b,V,ee);return new Promise(J=>{function Ue(){if(K.forEach(function(Ve){const ze=Be.get(Ve).currentProgram;(ze===void 0||ze.isReady())&&K.delete(Ve)}),K.size===0){J(b);return}setTimeout(Ue,10)}Ke.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Cn=null;function jn(b){Cn&&Cn(b)}function er(){qt.stop()}function Bi(){qt.start()}const qt=new Py;qt.setAnimationLoop(jn),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(b){Cn=b,q.setAnimationLoop(b),b===null?qt.stop():qt.start()},q.addEventListener("sessionstart",er),q.addEventListener("sessionend",Bi),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(b,V);const ee=q.enabled===!0&&q.isPresenting===!0,K=R!==null&&(G===null||ee)&&R.begin(T,G);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(V),V=q.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,V,G),w=re.get(b,M.length),w.init(V),w.state.textureUnits=je.getTextureUnits(),M.push(w),we.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ae.setFromArrayCamera(V):Z.setFromProjectionMatrix(we,Ui,V.reversedDepth),le=this.localClippingEnabled,te=oe.init(this.clippingPlanes,le),E=Ie.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const Ve=T.xr.getDepthSensingMesh();Ve!==null&&ei(Ve,V,-1/0,T.sortObjects)}ei(b,V,0,T.sortObjects),E.finish(),L!==null&&L.updateLights(w.state.lightsArray),T.sortObjects===!0&&E.sort(Oe,be),ie=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ie&&k.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),te===!0&&oe.beginShadows();const J=w.state.shadowsArray;if(Te.render(J,b,V),te===!0&&oe.endShadows(),(K&&R.hasRenderPass())===!1){const Ve=E.opaque,De=E.transmissive;if(w.setupLights(),V.isArrayCamera){const ze=V.cameras;if(De.length>0)for(let qe=0,nt=ze.length;qe<nt;qe++){const ut=ze[qe];fi(Ve,De,b,ut)}ie&&k.render(b);for(let qe=0,nt=ze.length;qe<nt;qe++){const ut=ze[qe];Mi(E,b,ut,ut.viewport)}}else De.length>0&&fi(Ve,De,b,V),ie&&k.render(b),Mi(E,b,V)}G!==null&&B===0&&(je.updateMultisampleRenderTarget(G),je.updateRenderTargetMipmap(G)),K&&R.end(T),b.isScene===!0&&b.onAfterRender(T,b,V),z.resetDefaultState(),H=-1,W=null,M.pop(),M.length>0?(w=M[M.length-1],je.setTextureUnits(w.state.textureUnits),te===!0&&oe.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,L!==null&&L.renderEnd()};function ei(b,V,ee,K){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Ve=V.isArrayCamera?ae:Z;if(!b.frustumCulled||b.intersectsFrustum(Ve)){K&&Le.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);const De=me.update(b),ze=b.material;ze.visible&&E.push(b,De,ze,ee,Le.z,null,V)}}else if(b.isMesh||b.isLine||b.isPoints){const Ve=V.isArrayCamera?ae:Z;if(!b.frustumCulled||b.intersectsFrustum(Ve)){const De=me.update(b),ze=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Le.copy(b.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Le.copy(De.boundingSphere.center)),Le.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(ze)){const qe=De.groups;for(let nt=0,ut=qe.length;nt<ut;nt++){const We=qe[nt],ct=ze[We.materialIndex];ct&&ct.visible&&E.push(b,De,ct,ee,Le.z,We,V)}}else ze.visible&&E.push(b,De,ze,ee,Le.z,null,V)}}}const Ue=b.children;for(let Ve=0,De=Ue.length;Ve<De;Ve++)ei(Ue[Ve],V,ee,K)}function Mi(b,V,ee,K){const{opaque:J,transmissive:Ue,transparent:Ve}=b;w.setupLightsView(ee),te===!0&&oe.setGlobalState(T.clippingPlanes,ee),K&&ye.viewport(X.copy(K)),J.length>0&&Si(J,V,ee),Ue.length>0&&Si(Ue,V,ee),Ve.length>0&&Si(Ve,V,ee),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function fi(b,V,ee,K){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){const We=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new zn(1,1,{generateMipmaps:!0,type:We?kn:si,minFilter:Or,samples:Math.max(4,Je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const Ue=w.state.transmissionRenderTarget[K.id],Ve=K.viewport||X;Ue.setSize(Ve.z*T.transmissionResolutionScale,Ve.w*T.transmissionResolutionScale);const De=T.getRenderTarget(),ze=T.getActiveCubeFace(),qe=T.getActiveMipmapLevel();T.setRenderTarget(Ue),T.getClearColor(Y),ce=T.getClearAlpha(),ce<1&&T.setClearColor(16777215,.5),T.clear(),ie&&k.render(ee);const nt=T.toneMapping;T.toneMapping=dr;const ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),te===!0&&oe.setGlobalState(T.clippingPlanes,K),Si(b,ee,K),je.updateMultisampleRenderTarget(Ue),je.updateRenderTargetMipmap(Ue),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ct=0,$t=V.length;ct<$t;ct++){const Tt=V[ct],{object:wt,geometry:gn,material:Xe,group:Pn}=Tt;if(Xe.side===hn&&wt.layers.test(K.layers)){const xt=Xe.side;Xe.side=An,Xe.needsUpdate=!0,zm(wt,ee,K,gn,Xe,Pn),Xe.side=xt,Xe.needsUpdate=!0,We=!0}}We===!0&&(je.updateMultisampleRenderTarget(Ue),je.updateRenderTargetMipmap(Ue))}T.setRenderTarget(De,ze,qe),T.setClearColor(Y,ce),ut!==void 0&&(K.viewport=ut),T.toneMapping=nt}function Si(b,V,ee){const K=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Ue=b.length;J<Ue;J++){const Ve=b[J],{object:De,geometry:ze,group:qe}=Ve;let nt=Ve.material;nt.allowOverride===!0&&K!==null&&(nt=K),De.layers.test(ee.layers)&&zm(De,V,ee,ze,nt,qe)}}function zm(b,V,ee,K,J,Ue){L!==null&&J.isNodeMaterial&&L.setObject(b,J),b.onBeforeRender(T,V,ee,K,J,Ue),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(T,V,ee,K,b,Ue),J.transparent===!0&&J.side===hn&&J.forceSinglePass===!1?(J.side=An,J.needsUpdate=!0,T.renderBufferDirect(ee,V,K,J,b,Ue),J.side=Zr,J.needsUpdate=!0,T.renderBufferDirect(ee,V,K,J,b,Ue),J.side=hn):T.renderBufferDirect(ee,V,K,J,b,Ue),b.onAfterRender(T,V,ee,K,J,Ue)}function Bm(b){let V=0;for(const ee of b)ee.texture!==null&&V++;return V}function $o(b,V,ee){V.isScene!==!0&&(V=Qe);const K=Be.get(b),J=w.state.lights,Ue=w.state.shadowsArray,Ve=J.state.version,De=ue.getParameters(b,J.state,Ue,V,ee,w.state.lightProbeGridArray),ze=ue.getProgramCacheKey(De);let qe=K.programs;K.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;const nt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;K.envMap=I.get(b.envMap||K.environment,nt),K.envMapRotation=K.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",rt),qe=new Map,K.programs=qe,K.programVariants=new Map);let ut=qe.get(ze);if(ut!==void 0){if(K.currentProgram===ut&&K.lightsStateVersion===Ve)return Gm(b,De),ut}else De.uniforms=ue.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,ee,De),b.onBeforeCompile(De,T),ut=ue.acquireProgram(De,ze),qe.set(ze,ut),K.uniforms=De.uniforms;const We=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(We.clippingPlanes=oe.uniform),Gm(b,De),K.needsLights=qy(b),K.lightsStateVersion=Ve,K.needsLights&&(We.ambientLightColor.value=J.state.ambient,We.lightProbe.value=J.state.probe,We.sunLights.value=J.state.sun,We.sunLightShadows.value=J.state.sunShadow,We.directionalLights.value=J.state.directional,We.directionalLightShadows.value=J.state.directionalShadow,We.spotLights.value=J.state.spot,We.spotLightShadows.value=J.state.spotShadow,We.rectAreaLights.value=J.state.rectArea,We.ltc_1.value=J.state.rectAreaLTC1,We.ltc_2.value=J.state.rectAreaLTC2,We.pointLights.value=J.state.point,We.pointLightShadows.value=J.state.pointShadow,We.hemisphereLights.value=J.state.hemi,We.sunShadowMatrix.value=J.state.sunShadowMatrix,We.sunShadowCascade.value=J.state.sunShadowCascade,We.directionalShadowMatrix.value=J.state.directionalShadowMatrix,We.spotLightMatrix.value=J.state.spotLightMatrix,We.spotLightMap.value=J.state.spotLightMap,We.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=Bm(w.state.lightProbeGridArray),K.currentProgram=ut,K.uniformsList=null,ut}function Wy(b,V,ee,K,J){const Ue=Be.get(b),Ve=Ue.currentProgram.id+","+K+","+J;let De=Ue.programVariants.get(Ve);return De===void 0?(De=$o(b,V,ee),Ue.programVariants.set(Ve,De)):(Ue.currentProgram=De,Ue.uniformsList=null,Ue.outputColorSpace=K,Ue.toneMapping=J),De}function Hm(b){if(b.uniformsList===null){const V=b.currentProgram.getUniforms();b.uniformsList=qu.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function Gm(b,V){const ee=Be.get(b);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function Xy(b,V,ee,K,J){V.isScene!==!0&&(V=Qe),je.resetTextureUnits();const Ue=V.fog,Ve=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,De=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ft.workingColorSpace,ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,qe=I.get(K.envMap||Ve,ze),nt=K.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ut=!!ee.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!ee.morphAttributes.position,ct=!!ee.morphAttributes.normal,$t=!!ee.morphAttributes.color;let Tt=dr;K.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Tt=T.toneMapping);const wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,gn=wt!==void 0?wt.length:0,Xe=Be.get(K),Pn=w.state.lights;if(te===!0&&(le===!0||b!==W)){const Nt=b===W&&K.id===H;oe.setState(K,b,Nt)}let xt=!1,is=!1;K.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Pn.state.version||J.isBatchedMesh&&Xe.batching===!1||!J.isBatchedMesh&&Xe.batching===!0||J.isBatchedMesh&&Xe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Xe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Xe.instancing===!1||!J.isInstancedMesh&&Xe.instancing===!0||J.isSkinnedMesh&&Xe.skinning===!1||!J.isSkinnedMesh&&Xe.skinning===!0||J.isInstancedMesh&&Xe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Xe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Xe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Xe.instancingMorph===!1&&J.morphTexture!==null||Xe.envMap!==qe||K.fog===!0&&Xe.fog!==Ue||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==oe.numPlanes||Xe.numIntersection!==oe.numIntersection)||Xe.vertexAlphas!==nt||Xe.vertexTangents!==ut||Xe.morphTargets!==We||Xe.morphNormals!==ct||Xe.morphColors!==$t||Xe.morphTargetsCount!==gn||Xe.numLightProbeGrids!==Bm(w.state.lightProbeGridArray)?xt=!0:(Xe.outputColorSpace!==De||Xe.toneMapping!==Tt)&&(is=!0):(xt=!0,Xe.__version=K.version);let vn=Xe.currentProgram;(xt===!0||is===!0)&&(vn=is===!0?Wy(K,V,J,De,Tt):$o(K,V,J),L&&K.isNodeMaterial&&L.onUpdateProgram(K,vn,Xe));let wl=!1,Sr=!1,rs=!1;const pt=vn.getUniforms(),cn=Xe.uniforms;if(ye.useProgram(vn.program)&&(wl=!0,Sr=!0,rs=!0),K.id!==H&&(H=K.id,Sr=!0),wl||W!==b){ye.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pt.setValue(U,"projectionMatrix",b.projectionMatrix),pt.setValue(U,"viewMatrix",b.matrixWorldInverse);const sn=pt.map.cameraPosition;sn!==void 0&&sn.setValue(U,Ze.setFromMatrixPosition(b.matrixWorld)),Je.logarithmicDepthBuffer&&pt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&pt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,Sr=!0,rs=!0)}if(Xe.needsLights&&(Pn.state.sunShadowMap.length>0&&pt.setValue(U,"sunShadowMap",Pn.state.sunShadowMap,je),Pn.state.directionalShadowMap.length>0&&pt.setValue(U,"directionalShadowMap",Pn.state.directionalShadowMap,je),Pn.state.spotShadowMap.length>0&&pt.setValue(U,"spotShadowMap",Pn.state.spotShadowMap,je),Pn.state.pointShadowMap.length>0&&pt.setValue(U,"pointShadowMap",Pn.state.pointShadowMap,je)),J.isSkinnedMesh){pt.setOptional(U,J,"bindMatrix"),pt.setOptional(U,J,"bindMatrixInverse");const Nt=J.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),pt.setValue(U,"boneTexture",Nt.boneTexture,je))}J.isBatchedMesh&&(pt.setOptional(U,J,"batchingTexture"),pt.setValue(U,"batchingTexture",J._matricesTexture,je),pt.setOptional(U,J,"batchingIdTexture"),pt.setValue(U,"batchingIdTexture",J._indirectTexture,je),pt.setOptional(U,J,"batchingColorTexture"),J._colorsTexture!==null&&pt.setValue(U,"batchingColorTexture",J._colorsTexture,je));const wi=ee.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&se.update(J,ee,vn),(Sr||Xe.receiveShadow!==J.receiveShadow)&&(Xe.receiveShadow=J.receiveShadow,pt.setValue(U,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(cn.envMapIntensity.value=V.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=bR()),Sr){if(pt.setValue(U,"toneMappingExposure",T.toneMappingExposure),Xe.needsLights&&Yy(cn,rs),Ue&&K.fog===!0&&Ce.refreshFogUniforms(cn,Ue),Ce.refreshMaterialUniforms(cn,K,fe,ge,w.state.transmissionRenderTarget[b.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Nt=S;let sn=0;for(const tr of w.state.lightProbeGridArray)tr.texture!==null&&(Nt.textures[sn]=tr.texture,Nt.min[sn]=tr.boundingBox.min,Nt.max[sn]=tr.boundingBox.max,Nt.resolution[sn]=tr.resolution,sn++);for(const tr in Nt)Nt[tr].length=sn;cn.probesSH.value=Nt.textures,cn.probesMin.value=Nt.min,cn.probesMax.value=Nt.max,cn.probesResolution.value=Nt.resolution}qu.upload(U,Hm(Xe),cn,je)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(qu.upload(U,Hm(Xe),cn,je),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&pt.setValue(U,"center",J.center),pt.setValue(U,"modelViewMatrix",J.modelViewMatrix),pt.setValue(U,"normalMatrix",J.normalMatrix),pt.setValue(U,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){const Nt=K.uniformsGroups;for(let sn=0,tr=Nt.length;sn<tr;sn++){const Wm=Nt[sn];Q.update(Wm,vn),Q.bind(Wm,vn)}}return vn}function Yy(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.sunLights.needsUpdate=V,b.sunLightShadows.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function qy(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(b,V,ee){const K=Be.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=V,Be.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ee,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){const ee=Be.get(b);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,ee=0){G=b,F=V,B=ee;let K=null,J=!1,Ue=!1;if(b){const De=Be.get(b);if(De.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(U.FRAMEBUFFER,De.__webglFramebuffer),X.copy(b.viewport),j.copy(b.scissor),_e=b.scissorTest,ye.viewport(X),ye.scissor(j),ye.setScissorTest(_e),H=-1;return}else if(De.__webglFramebuffer===void 0)je.setupRenderTarget(b);else if(De.__hasExternalTextures)je.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const nt=b.depthTexture;if(De.__boundDepthTexture!==nt){if(nt!==null&&Be.has(nt)&&(b.width!==nt.image.width||b.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(b)}}const ze=b.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ue=!0);const qe=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[V])?K=qe[V][ee]:K=qe[V],J=!0):b.samples>0&&je.useMultisampledRTT(b)===!1?K=Be.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?K=qe[ee]:K=qe,X.copy(b.viewport),j.copy(b.scissor),_e=b.scissorTest}else X.copy(xe).multiplyScalar(fe).floor(),j.copy(Ye).multiplyScalar(fe).floor(),_e=ve;if(ee!==0&&(K=O),ye.bindFramebuffer(U.FRAMEBUFFER,K)&&ye.drawBuffers(b,K),ye.viewport(X),ye.scissor(j),ye.setScissorTest(_e),J){const De=Be.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,ee)}else if(Ue){const De=V;for(let ze=0;ze<b.textures.length;ze++){const qe=Be.get(b.textures[ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ze,qe.__webglTexture,ee,De)}}else if(b!==null&&ee!==0){const De=Be.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,ee)}H=-1};function Vm(b){const V=Be.get(b);return(V.__readFormat!==b.format||V.__readType!==b.type)&&(V.__readFormat=b.format,V.__readType=b.type,V.__formatReadable=Je.textureFormatReadable(b.format),V.__typeReadable=Je.textureTypeReadable(b.type)),V}this.readRenderTargetPixels=function(b,V,ee,K,J,Ue,Ve,De=0){if(!(b&&b.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve],Array.isArray(ze)&&(ze=ze[0])),ze){ye.bindFramebuffer(U.FRAMEBUFFER,ze);try{const qe=b.textures[De],nt=qe.format,ut=qe.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De);const We=Vm(qe);if(We.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-K&&ee>=0&&ee<=b.height-J&&U.readPixels(V,ee,K,J,Re.convert(nt),Re.convert(ut),Ue)}finally{const qe=G!==null?Be.get(G).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(b,V,ee,K,J,Ue,Ve,De=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve],Array.isArray(ze)&&(ze=ze[0])),ze)if(V>=0&&V<=b.width-K&&ee>=0&&ee<=b.height-J){ye.bindFramebuffer(U.FRAMEBUFFER,ze);const qe=b.textures[De],nt=qe.format,ut=qe.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De);const We=Vm(qe);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.bufferData(U.PIXEL_PACK_BUFFER,Ue.byteLength,U.STREAM_READ),U.readPixels(V,ee,K,J,Re.convert(nt),Re.convert(ut),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const $t=G!==null?Be.get(G).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,$t);const Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await nw(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ue),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ct),U.deleteSync(Tt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,ee=0){const K=Math.pow(2,-ee),J=Math.floor(b.image.width*K),Ue=Math.floor(b.image.height*K),Ve=V!==null?V.x:0,De=V!==null?V.y:0;je.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,ee,0,0,Ve,De,J,Ue),ye.unbindTexture()},this.copyTextureToTexture=function(b,V,ee=null,K=null,J=0,Ue=0){let Ve,De,ze,qe,nt,ut,We,ct,$t;const Tt=b.isCompressedTexture?b.mipmaps[Ue]:b.image;if(ee!==null)Ve=ee.max.x-ee.min.x,De=ee.max.y-ee.min.y,ze=ee.isBox3?ee.max.z-ee.min.z:1,qe=ee.min.x,nt=ee.min.y,ut=ee.isBox3?ee.min.z:0;else{const pt=Math.pow(2,-J);Ve=Math.floor(Tt.width*pt),De=Math.floor(Tt.height*pt),b.isDataArrayTexture?ze=Tt.depth:b.isData3DTexture?ze=Math.floor(Tt.depth*pt):ze=1,qe=0,nt=0,ut=0}K!==null?(We=K.x,ct=K.y,$t=K.z):(We=0,ct=0,$t=0);const wt=Re.convert(V.format),gn=Re.convert(V.type);let Xe;V.isData3DTexture?(je.setTexture3D(V,0),Xe=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(je.setTexture2DArray(V,0),Xe=U.TEXTURE_2D_ARRAY):(je.setTexture2D(V,0),Xe=U.TEXTURE_2D),ye.activeTexture(U.TEXTURE0),ye.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),ye.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ye.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);const Pn=ye.getParameter(U.UNPACK_ROW_LENGTH),xt=ye.getParameter(U.UNPACK_IMAGE_HEIGHT),is=ye.getParameter(U.UNPACK_SKIP_PIXELS),vn=ye.getParameter(U.UNPACK_SKIP_ROWS),wl=ye.getParameter(U.UNPACK_SKIP_IMAGES);ye.pixelStorei(U.UNPACK_ROW_LENGTH,Tt.width),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tt.height),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,qe),ye.pixelStorei(U.UNPACK_SKIP_ROWS,nt),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,ut);const Sr=b.isDataArrayTexture||b.isData3DTexture,rs=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){const pt=Be.get(b),cn=Be.get(V),wi=Be.get(pt.__renderTarget),Nt=Be.get(cn.__renderTarget);ye.bindFramebuffer(U.READ_FRAMEBUFFER,wi.__webglFramebuffer),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let sn=0;sn<ze;sn++)Sr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,J,ut+sn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(V).__webglTexture,Ue,$t+sn)),U.blitFramebuffer(qe,nt,qe+Ve,nt+De,We,ct,We+Ve,ct+De,U.DEPTH_BUFFER_BIT,U.NEAREST);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||Be.has(b)){const pt=Be.get(b),cn=Be.get(V);ye.bindFramebuffer(U.READ_FRAMEBUFFER,P),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let wi=0;wi<ze;wi++)Sr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pt.__webglTexture,J,ut+wi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,J),rs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,cn.__webglTexture,Ue,$t+wi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,cn.__webglTexture,Ue),J!==0?U.blitFramebuffer(qe,nt,qe+Ve,nt+De,We,ct,We+Ve,ct+De,U.COLOR_BUFFER_BIT,U.NEAREST):rs?U.copyTexSubImage3D(Xe,Ue,We,ct,$t+wi,qe,nt,Ve,De):U.copyTexSubImage2D(Xe,Ue,We,ct,qe,nt,Ve,De);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else rs?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Xe,Ue,We,ct,$t,Ve,De,ze,wt,gn,Tt.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Xe,Ue,We,ct,$t,Ve,De,ze,wt,Tt.data):U.texSubImage3D(Xe,Ue,We,ct,$t,Ve,De,ze,wt,gn,Tt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ue,We,ct,Ve,De,wt,gn,Tt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ue,We,ct,Tt.width,Tt.height,wt,Tt.data):U.texSubImage2D(U.TEXTURE_2D,Ue,We,ct,Ve,De,wt,gn,Tt);ye.pixelStorei(U.UNPACK_ROW_LENGTH,Pn),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,is),ye.pixelStorei(U.UNPACK_SKIP_ROWS,vn),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,wl),Ue===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&U.generateMipmap(Xe),ye.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?je.setTextureCube(b,0):b.isData3DTexture?je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?je.setTexture2DArray(b,0):je.setTexture2D(b,0),ye.unbindTexture()},this.resetState=function(){F=0,B=0,G=null,ye.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const $u={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const CR=new Rm(-1,1,1,-1,0,1);class PR extends It{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const LR=new PR;class Pm{constructor(e){this._mesh=new it(LR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,CR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class IR extends Yo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Fn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dl.clone(e.uniforms),this.material=new Fn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Pm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class hv extends Yo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class NR extends Yo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class DR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new de);this._width=i.width,this._height=i.height,t=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new IR($u),this.copyPass.material.blending=_s,this.timer=new NE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}hv!==void 0&&(o instanceof hv?i=!0:o instanceof NR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const vu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class UR extends Yo{constructor(){super(),this.isOutputPass=!0,this.uniforms=dl.clone(vu.uniforms),this.material=new by({name:vu.name,uniforms:this.uniforms,vertexShader:vu.vertexShader,fragmentShader:vu.fragmentShader}),this._fsQuad=new Pm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===em?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===im?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===nm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class FR extends Yo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $e}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const OR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Bo extends Yo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new $e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(s,o,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new zn(s,o,{type:kn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new zn(s,o,{type:kn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=OR;this.highPassUniforms=dl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new de(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dl.clone($u.uniforms),this.blendMaterial=new Fn({uniforms:this.copyUniforms,vertexShader:$u.vertexShader,fragmentShader:$u.fragmentShader,premultipliedAlpha:!0,blending:Zi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $e,this._oldClearAlpha=1,this._basic=new Ts,this._fsQuad=new Pm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Bo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Bo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Fn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Fn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Bo.BlurDirectionX=new de(1,0);Bo.BlurDirectionY=new de(0,1);const ln=[{id:"drift",name:"Drift gear",does:"long, easy laps",teeth:22,radius:.6,enamel:2054736,pace:.5,thirst:1},{id:"quick",name:"Quick gear",does:"much faster laps",teeth:12,radius:.4,enamel:11875370,pace:1.5,thirst:1.5},{id:"ring",name:"Ring gear",does:"round in a ring",teeth:26,radius:.66,enamel:1851266,pace:1,thirst:1.1},{id:"eight",name:"Eight gear",does:"a figure of eight",teeth:20,radius:.56,enamel:11034378,pace:.8,thirst:1.1},{id:"tumble",name:"Tumble gear",does:"upside down",teeth:16,radius:.5,enamel:5909098,pace:.55,thirst:1}],ht=[{id:"sprats",spring:"Sprat spring",fish:"the sprats",key:"left",count:7,lasts:75,homeY:3.45,reach:.72,firstGear:3},{id:"carp",spring:"Main spring",fish:"the carp",key:"middle",count:3,lasts:90,homeY:2.85,reach:.9,firstGear:0},{id:"lanterns",spring:"Lantern spring",fish:"the lanternfish",key:"right",count:2,lasts:75,homeY:2.3,reach:1,firstGear:2}],Bt=1,kR=3.4,Dt={x:2.45,low:1.85,high:4.12,back:-.55,front:.95,floor:1.5,surface:4.36},mo=1.8;function dv(n){return n<=0?0:Math.min(1,.22+n/.42*.78)*Math.min(1,n/.02)}function Ni(n,e,t){return n<e?e:n>t?t:n}function Hn(n,e){return 1-Math.exp(-n*e)}function Ls(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const da=new D;function di(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;da.copy(e),da[i]=0,da.normalize();const u=.5*o/(o+a),c=1-da.angleTo(n)/l;return Math.sign(da[t])===1?c*u:a/(o+a)+u+u*(1-c)}class Qt extends Tn{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,u=new D,c=new D(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,y=new D,v=.5/o;for(let f=0,g=0;f<h.length;f+=3,g+=2)switch(l.fromArray(h,f),u.copy(l),u.x-=Math.sign(u.x)*v,u.y-=Math.sign(u.y)*v,u.z-=Math.sign(u.z)*v,u.normalize(),h[f+0]=c.x*Math.sign(l.x)+u.x*s,h[f+1]=c.y*Math.sign(l.y)+u.y*s,h[f+2]=c.z*Math.sign(l.z)+u.z*s,d[f+0]=u.x,d[f+1]=u.y,d[f+2]=u.z,Math.floor(f/m)){case 0:y.set(1,0,0),p[g+0]=di(y,u,"z","y",s,i),p[g+1]=1-di(y,u,"y","z",s,t);break;case 1:y.set(-1,0,0),p[g+0]=1-di(y,u,"z","y",s,i),p[g+1]=1-di(y,u,"y","z",s,t);break;case 2:y.set(0,1,0),p[g+0]=1-di(y,u,"x","z",s,e),p[g+1]=di(y,u,"z","x",s,i);break;case 3:y.set(0,-1,0),p[g+0]=1-di(y,u,"x","z",s,e),p[g+1]=1-di(y,u,"z","x",s,i);break;case 4:y.set(0,0,1),p[g+0]=1-di(y,u,"x","y",s,e),p[g+1]=1-di(y,u,"y","x",s,t);break;case 5:y.set(0,0,-1),p[g+0]=di(y,u,"x","y",s,e),p[g+1]=1-di(y,u,"y","x",s,t);break}}static fromJSON(e){return new Qt(e.width,e.height,e.depth,e.segments,e.radius)}}function zR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new It;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=n[d].attributes.position.count}l.setIndex(h)}for(const c in s){const h=pv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const p=[];for(let y=0;y<o[c].length;++y)p.push(o[c][y][d]);const m=pv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function pv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Bn(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let d=0,p=c.count;d<p;d++)for(let m=0;m<t;m++){const y=c.getComponent(d,m);a.setComponent(d+h,m,y)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function Qn(n,e,t,i,r=!0){const s=n.canvas2d(e,t),o=s.getContext("2d");o&&i(o,e,t);const a=new Vw(s);return r&&(a.colorSpace=ri),a.anisotropy=4,a}function qo(n,e,t){return n.wrapS=sl,n.wrapT=sl,n.repeat.set(e,t),n}function BR(n,e){return qo(Qn(n,256,256,(t,i,r)=>{const s=Ls(e);t.fillStyle="#d8d8d8",t.fillRect(0,0,i,r);for(let o=0;o<26;o+=1){const a=20+s()*60,l=s()*i,u=s()*r,c=t.createRadialGradient(l,u,0,l,u,a);c.addColorStop(0,`rgba(90, 84, 72, ${(.1+s()*.16).toFixed(3)})`),c.addColorStop(1,"rgba(90, 84, 72, 0)"),t.fillStyle=c,t.fillRect(l-a,u-a,a*2,a*2)}for(let o=0;o<900;o+=1){const a=s()*r,l=s()*i;t.strokeStyle=s()<.5?"rgba(255, 255, 255, 0.12)":"rgba(40, 34, 26, 0.12)",t.beginPath(),t.moveTo(l,a),t.lineTo(l+20+s()*70,a+(s()-.5)*2),t.stroke()}}),1,1)}function Hy(n,e,t,i,r,s){return qo(Qn(n,1024,512,(o,a,l)=>{const u=Ls(e);o.fillStyle=t,o.fillRect(0,0,a,l),o.strokeStyle=i;for(let c=0;c<230;c+=1){const h=c/230*l+u()*3,d=2+u()*5,p=1+Math.floor(u()*2),m=Math.sin(h/l*Math.PI*2)*2;o.globalAlpha=.06+u()*.2,o.lineWidth=.6+u()*2.2,o.beginPath();for(let y=0;y<=a;y+=32)o.lineTo(y,h+Math.sin(y/a*Math.PI*2*p+m)*d);o.stroke()}o.globalAlpha=.25,o.lineWidth=1;for(let c=0;c<1100;c+=1){const h=u()*a,d=u()*l;o.beginPath(),o.moveTo(h,d),o.lineTo(h+6+u()*16,d),o.stroke()}o.globalAlpha=1}),r,s)}function HR(n){return qo(Qn(n,256,256,(e,t,i)=>{e.fillStyle="#c9c9c9",e.fillRect(0,0,t,i);const r=32;for(let s=9;s>=-1;s-=1)for(let o=-1;o<=9;o+=1){const a=o*r+(s%2===0?0:r/2),l=s*(r*.8)+4,u=e.createRadialGradient(a,l-4,2,a,l,r*.62);u.addColorStop(0,"#f6f6f6"),u.addColorStop(.75,"#cfcfcf"),u.addColorStop(1,"#6d6d6d"),e.fillStyle=u,e.beginPath(),e.arc(a,l,r*.6,0,Math.PI*2),e.fill()}}),2,1)}function GR(n){return qo(Qn(n,128,128,(e,t,i)=>{e.fillStyle="#e6e6e6",e.fillRect(0,0,t,i);for(let r=0;r<i;r+=16){const s=e.createLinearGradient(0,r,0,r+16);s.addColorStop(0,"#7d7d7d"),s.addColorStop(.35,"#ffffff"),s.addColorStop(1,"#8a8a8a"),e.fillStyle=s,e.fillRect(0,r,t,16)}}),3,3)}function VR(n){return qo(Qn(n,256,256,(e,t,i)=>{e.fillStyle="#24352f",e.fillRect(0,0,t,i),e.fillStyle="#2f463d";const r=(s,o,a,l)=>{e.save(),e.translate(s,o),e.rotate(a),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(l*.45,-l*.5,0,-l),e.quadraticCurveTo(-l*.45,-l*.5,0,0),e.fill(),e.restore()};for(const[s,o]of[[64,88],[192,216]]){for(let a=-2;a<=2;a+=1)r(s,o,a*.62,58-Math.abs(a)*8);r(s,o,Math.PI,26)}e.strokeStyle="#1b2924",e.lineWidth=2;for(const s of[0,128,256])e.beginPath(),e.moveTo(s,0),e.lineTo(s,i),e.stroke()}),9,5)}function WR(n){return qo(Qn(n,256,256,(e,t,i)=>{const r=Ls(77);e.fillStyle="#8c7a58",e.fillRect(0,0,t,i);const s=["#b39d70","#6b5b40","#a08a62","#574a36","#c8b68c"];for(let o=0;o<1500;o+=1)e.fillStyle=s[Math.floor(r()*s.length)],e.beginPath(),e.ellipse(r()*t,r()*i,1.5+r()*4,1+r()*3,r()*3,0,Math.PI*2),e.fill()}),4,2)}function Sl(n){return Qn(n,128,128,(e,t,i)=>{const r=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.35,"rgba(255, 255, 255, 0.42)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=r,e.fillRect(0,0,t,i)})}function XR(n){return Qn(n,512,256,(e,t,i)=>{e.clearRect(0,0,t,i);for(const[r,s,o]of[[40,34,.5],[92,12,.32],[372,56,.34],[452,14,.24]]){const a=e.createLinearGradient(0,0,0,i);a.addColorStop(0,`rgba(255, 255, 255, ${o})`),a.addColorStop(.8,"rgba(255, 255, 255, 0)"),e.fillStyle=a,e.beginPath(),e.moveTo(r+50,0),e.lineTo(r+50+s,0),e.lineTo(r+s-50,i),e.lineTo(r-50,i),e.fill()}})}const eo=Math.PI*.78,wa=Math.PI*1.44;function YR(n,e){return Qn(n,256,256,(t,i,r)=>{const s=i/2;t.fillStyle="#efe4c8",t.fillRect(0,0,i,r);const o=t.createRadialGradient(s,s,30,s,s,s);o.addColorStop(0,"rgba(120, 90, 40, 0)"),o.addColorStop(1,"rgba(120, 90, 40, 0.45)"),t.fillStyle=o,t.fillRect(0,0,i,r),t.lineWidth=13,t.strokeStyle="#a8322a",t.beginPath(),t.arc(s,s,98,eo,eo+wa*.2),t.stroke(),t.strokeStyle=e?"#b8862f":"#2e6a60",t.beginPath(),t.arc(s,s,98,eo+wa*.22,eo+wa),t.stroke(),t.strokeStyle="#2a2118";for(let a=0;a<=10;a+=1){const l=eo+wa*a/10;t.lineWidth=a%5===0?6:3,t.beginPath(),t.moveTo(s+Math.cos(l)*108,s+Math.sin(l)*108),t.lineTo(s+Math.cos(l)*(a%5===0?82:90),s+Math.sin(l)*(a%5===0?82:90)),t.stroke()}})}function qR(n,e,t){return Qn(n,256,256,(i,r)=>{const s=r/2;if(i.fillStyle=`#${new $e(t).getHexString()}`,i.fillRect(0,0,r,r),i.strokeStyle="#f7ecd2",i.fillStyle="#f7ecd2",i.lineCap="round",i.lineJoin="round",i.lineWidth=6,i.beginPath(),i.arc(s,s,112,0,Math.PI*2),i.stroke(),i.lineWidth=20,i.beginPath(),e==="drift"){for(const o of[98,156])i.moveTo(52,o),i.bezierCurveTo(84,o-44,100,o-44,128,o),i.bezierCurveTo(156,o+44,172,o+44,204,o);i.stroke()}else if(e==="quick"){for(const o of[66,128])i.moveTo(o,72),i.lineTo(o+58,128),i.lineTo(o,184);i.stroke()}else e==="ring"?(i.arc(s,s,58,.5,Math.PI*1.9),i.stroke(),i.beginPath(),i.moveTo(206,84),i.lineTo(194,138),i.lineTo(150,104),i.fill()):e==="eight"?(i.arc(86,s,38,0,Math.PI*2),i.moveTo(208,s),i.arc(170,s,38,0,Math.PI*2),i.stroke()):(i.ellipse(116,138,62,34,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(168,138),i.lineTo(214,106),i.lineTo(214,170),i.fill(),i.beginPath(),i.moveTo(96,166),i.lineTo(120,196),i.lineTo(142,164),i.fill(),i.fillStyle=`#${new $e(t).getHexString()}`,i.beginPath(),i.arc(82,146,8,0,Math.PI*2),i.fill())})}function $R(n){return Qn(n,512,256,(e,t,i)=>{e.fillStyle="#c99a45",e.fillRect(0,0,t,i),e.strokeStyle="#3a2610",e.lineWidth=6,e.strokeRect(16,16,t-32,i-32),e.fillStyle="#3a2610",e.textAlign="center",e.textBaseline="middle",e.font="700 74px Georgia, Times New Roman, serif",e.fillText("Clockwork",t/2,94,t-70),e.fillText("Aquarium",t/2,170,t-70)})}function KR(n,e,t){return Qn(n,512,384,(i,r,s)=>{i.fillStyle=e,i.fillRect(0,0,r,s),i.strokeStyle=t,i.globalAlpha=.25,i.lineWidth=1;for(let o=0;o<r;o+=24)i.beginPath(),i.moveTo(o,0),i.lineTo(o,s),i.stroke();for(let o=0;o<s;o+=24)i.beginPath(),i.moveTo(0,o),i.lineTo(r,o),i.stroke();i.globalAlpha=.9,i.lineWidth=3,i.beginPath(),i.ellipse(230,180,130,66,0,0,Math.PI*2),i.moveTo(355,180),i.lineTo(430,120),i.lineTo(412,180),i.lineTo(430,240),i.closePath(),i.moveTo(190,120),i.quadraticCurveTo(240,60,290,126),i.stroke();for(const[o,a,l]of[[200,182,28],[250,176,20],[286,190,14],[140,166,8]])i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.moveTo(o+l*.4,a),i.arc(o,a,l*.4,0,Math.PI*2),i.stroke();i.lineWidth=2;for(let o=0;o<4;o+=1){i.beginPath(),i.moveTo(60,300+o*18);for(let a=60;a<200+o*30;a+=8)i.lineTo(a,300+o*18+(a*7+o*13)%9-4);i.stroke()}})}function ZR(n){return Qn(n,96,96,(e,t,i)=>{e.clearRect(0,0,t,i),e.lineCap="round",e.lineJoin="round",(()=>{e.beginPath(),e.ellipse(36,70,14,10,-.4,0,Math.PI*2),e.moveTo(48,66),e.lineTo(48,18),e.quadraticCurveTo(54,34,68,38),e.quadraticCurveTo(74,46,66,58)})(),e.strokeStyle="rgba(30, 16, 6, 0.75)",e.lineWidth=15,e.stroke(),e.strokeStyle="#ffffff",e.lineWidth=7,e.stroke(),e.beginPath(),e.ellipse(36,70,14,10,-.4,0,Math.PI*2),e.fillStyle="#ffffff",e.fill()})}function JR(n){return Qn(n,128,128,(e,t,i)=>{e.clearRect(0,0,t,i);const r=(s,o)=>{e.beginPath(),e.moveTo(s[0],s[1]),e.quadraticCurveTo(s[2],s[3],s[4],s[5]),e.quadraticCurveTo(s[6],s[7],s[8],s[9]),e.closePath(),e.fillStyle=o,e.fill()};r([0,58,70,66,88,104,40,132,0,80],"#a88d62"),r([0,48,60,2,126,10,118,74,0,72],"#c9ad7e"),e.strokeStyle="rgba(70, 46, 24, 0.55)",e.lineWidth=2;for(let s=0;s<5;s+=1)e.beginPath(),e.moveTo(2,60),e.lineTo(116,16+s*13),e.stroke();e.lineWidth=5,e.beginPath(),e.moveTo(104,14),e.quadraticCurveTo(94,40,98,66),e.stroke(),e.fillStyle="#3a2414",e.beginPath(),e.arc(74,40,8,0,Math.PI*2),e.fill(),e.fillStyle="#efdcb2",e.beginPath(),e.arc(74,40,3.5,0,Math.PI*2),e.fill()})}function QR(n){const e=BR(n,5),t=(r,s,o=.95)=>new Mt({color:r,roughness:s,metalness:o,map:e,bumpMap:e,bumpScale:.35}),i=Hy(n,11,"#5a2618","#1f0a06",1,1);return{brass:t(14262860,.38),oldBrass:t(9400384,.5),copper:t(12741698,.44),steel:t(13225684,.26),iron:t(3881532,.55,.8),mahogany:new Mt({map:i,bumpMap:i,bumpScale:.5,roughness:.42,metalness:.05}),scales:HR(n),ribs:GR(n),metal:e}}function jR(n){const e=new vm,t=(o,a,l,u,c,h,d)=>{const p=new it(new En(l,u),new Ts({color:new $e(o).multiplyScalar(a),side:hn}));p.position.set(c,h,d),p.lookAt(0,0,0),e.add(p)},i=new it(new Tn(24,14,24),new Ts({color:1907222,side:An}));e.add(i),t(16767392,9,5,5,2,6.5,2),t(16763274,2.2,9,1.2,0,2,11),t(10470632,3.2,3,5,-11,3,3),t(10470632,1.2,3,5,-11,3,-4),t(5913120,1.2,22,22,0,-6.8,.01);const r=new pl(n.renderer),s=r.fromScene(e,.03).texture;return r.dispose(),s}const eC=new zi,tC=new xr,nC=new D,iC=new D;class Zt{constructor(){this.piles=new Map}add(e,t,i={}){const r=t.index?t.toNonIndexed():t.clone();for(const o of["uv1","uv2","tangent","color"])r.hasAttribute(o)&&r.deleteAttribute(o);r.clearGroups(),r.applyMatrix4(new vt().compose(nC.set(i.x??0,i.y??0,i.z??0),tC.setFromEuler(eC.set(i.rx??0,i.ry??0,i.rz??0)),iC.set(i.sx??1,i.sy??1,i.sz??1)));const s=this.piles.get(e);return s?s.push(r):this.piles.set(e,[r]),this}build(e,t=!0,i=!0){const r=[];return this.piles.forEach((s,o)=>{const a=new it(zR(s),o);a.castShadow=t,a.receiveShadow=i,e.add(a),r.push(a)}),this.piles.clear(),r}}const rh=3.42,mv=-.96,sh=.15;function qr(n,e,t,i){const r=new Tm,s=Math.min(.09,e*Math.PI/n*.62),o=e-s;for(let c=0;c<n;c+=1){const h=c/n*Math.PI*2,d=Math.PI*2/n,p=[[o,0],[o,.22],[e,.36],[e,.66],[o,.8]];for(const[m,y]of p){const v=Math.cos(h+d*y)*m,f=Math.sin(h+d*y)*m;c===0&&y===0?r.moveTo(v,f):r.lineTo(v,f)}}r.closePath();const a=o*.84,l=o*.56;for(let c=0;c<i;c+=1){const h=c/i*Math.PI*2+.16,d=(c+1)/i*Math.PI*2-.16,p=new Jd;p.absarc(0,0,a,h,d,!1),p.absarc(0,0,l,d,h,!0),p.closePath(),r.holes.push(p)}const u=new Jc(r,{depth:t,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:10});return u.translate(0,0,-t/2),u}function rC(n,e,t){const i=ln.map(o=>qr(o.teeth,o.radius,.09,o.teeth>18?6:4)),r=ln.map(o=>{const a=qR(n,o.id,o.enamel);return new Mt({color:9211020,map:a,roughness:.7,metalness:0,bumpMap:a,bumpScale:.2,envMapIntensity:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.03})}),s=qr(8,sh,.09,0);return[-1,0,1].map(o=>{const a=o*mo,l=new Rt;l.position.set(a,rh,mv),e.add(l);const u=new Zt;u.add(t.brass,new Un(.74,.045,10,48),{z:-.2}),u.add(t.iron,new Qr(.73,48),{z:-.215});for(let E=0;E<8;E+=1){const w=E/8*Math.PI*2+.2;u.add(t.brass,new tn(.026,8,6),{x:Math.cos(w)*.82,y:Math.sin(w)*.82,z:-.2})}u.build(l,!1,!0);const c=new Rt;l.add(c);const h=ln.map((E,w)=>{const _=new Rt,M=new it(i[w],t.brass);M.castShadow=!0,M.receiveShadow=!0;const R=new it(new Vt(E.radius*.52,E.radius*.56,.07,32).rotateX(Math.PI/2),t.copper);R.position.z=.06;const T=new it(new Qr(E.radius*.5,36),r[w]);return T.position.z=.097,_.add(M,R,T),c.add(_),{one:_,body:M,boss:R}}),d=new it(s,t.steel);d.castShadow=!0,l.add(d);const p=new it(new Vt(.028,.028,1,10),t.oldBrass);p.castShadow=!0,l.add(p);let m=0,y=-1,v=0,f=o;const g=()=>h.forEach((E,w)=>{E.one.visible=w===m}),x=()=>{const E=ln[m].radius+sh-.035;d.position.y=-E;const w=1.5-rh;p.position.set(0,(-E+w)/2,-.03),p.scale.y=Math.max(.1,-E-w)};g(),x();const S={gear:m,world:new D(a,rh,mv+.1),radius:()=>ln[m].radius,swap(){y=(S.gear+1)%ln.length,S.gear=y},set(E){m=E,y=-1,v=0,S.gear=E,g(),x()},update(E,w){y>=0?(v=Math.min(1,v+E*4.2),v===1&&(m=y,y=-1,g(),x())):v>0&&(v=Math.max(0,v-E*3.4));const _=v*v*(3-2*v);c.position.z=-_*.26,c.scale.setScalar(1-_*.86);const M=ln[m];f+=w*(.6/M.radius);const R=h[m];R.body.rotation.z=f+_*3,R.boss.rotation.z=f,d.rotation.z=-f*(M.radius/sh);const T=R.one.children[2];T.rotation.z+=(Math.sin(f*2)*.12-T.rotation.z)*Hn(8,E)}};return S})}const _u=.74,sC=1.52,Yn={left:-2.8,right:2.8,low:1.52,high:4.42,z:1.24};function oC(n,e,t){const i=new Zt;i.add(t.mahogany,new Qt(6.2,1.08,2.9,3,.06),{y:.72}),i.add(t.brass,new Qt(6.42,.13,3.1,2,.05),{y:.17}),i.add(t.brass,new Qt(6.36,.12,3.02,2,.05),{y:1.31}),i.add(t.brass,new Qt(6.02,.14,2.7,2,.05),{y:1.42});for(const M of[-2.9,2.9])for(const R of[-1.3,1.3])i.add(t.brass,new tn(.17,18,12),{x:M,y:.05,z:R,sy:.75});for(const M of[-3,3])i.add(t.brass,new Qt(.12,.98,.12,2,.03),{x:M,y:.74,z:1.4});for(let M=0;M<22;M+=1)i.add(t.oldBrass,new tn(.024,8,6),{x:-3.05+M/21*6.1,y:1.31,z:1.515});i.build(e);const r=$R(n),s=new Mt({map:r,bumpMap:r,bumpScale:1.2,metalness:.7,roughness:.36}),o=new it(new Qt(.7,.36,.04,2,.015),s);o.position.set(-mo/2-.035,_u,1.47),o.receiveShadow=!0,e.add(o);const a=new Rt;a.position.set(mo/2+.035,_u,1.44),a.scale.setScalar(.8),e.add(a);const l=new Zt;l.add(t.iron,new En(.76,.42),{z:.015});for(const M of[-1,1])l.add(t.brass,new Qt(.86,.05,.24,2,.02),{y:M*.235,z:.06}),l.add(t.brass,new Qt(.05,.5,.24,2,.02),{x:M*.405,z:.06});for(let M=0;M<17;M+=1)l.add(t.steel,new Tn(.028,.13-M*.003,.014),{x:-.31+M*.0385,y:.12+M*.0015,z:.2,rx:.35});l.build(a,!1,!0);const u=new Rt,c=new Zt;c.add(t.brass,new Vt(.135,.135,.7,30).rotateZ(Math.PI/2));const h=Ls(12);for(let M=0;M<120;M+=1){const R=h()*Math.PI*2;c.add(t.steel,new Tn(.012,.03,.012),{x:-.31+Math.floor(h()*17)*.0385,y:Math.cos(R)*.142,z:Math.sin(R)*.142,rx:R})}c.build(u,!1,!0),u.position.set(0,-.03,.09),a.add(u);const d=new Rt,p=new Zt;p.add(t.brass,new Vt(.05,.05,.34,14).rotateX(Math.PI/2),{z:.17}),p.add(t.brass,new Vt(.085,.085,.1,18).rotateX(Math.PI/2),{z:.33});for(const M of[-1,1])p.add(t.brass,new Un(.135,.042,12,28),{x:M*.2,z:.34,sy:.92}),p.add(t.brass,new Vt(.03,.045,.1,10).rotateZ(Math.PI/2),{x:M*.06,z:.34});p.build(d);const m=new Mt({color:10235682,roughness:.4,metalness:.2,map:t.metal}),y=[-1,0,1].map((M,R)=>{const T=new Rt;T.position.set(M*mo,_u,1.45),e.add(T);const C=R===Bt?1.1:.95,L=YR(n,R===Bt),O=new Mt({map:L,roughness:.4,metalness:.02,bumpMap:L,bumpScale:.2,emissive:16756816,emissiveMap:L,emissiveIntensity:0}),P=new Zt;P.add(t.brass,new Un(.46*C,.045,12,48),{z:.03}),P.add(t.brass,new Vt(.47*C,.49*C,.05,40).rotateX(Math.PI/2),{z:0}),P.add(O,new Qr(.45*C,44),{z:.03}),P.add(t.brass,new Vt(.12,.14,.06,24).rotateX(Math.PI/2),{z:.055}),P.build(T);const N=new it(new Mm(.03,.3,4).rotateZ(-Math.PI/2).translate(.27*C,0,0),m);N.position.z=.05,T.add(N);const F=d.clone();return F.scale.set(C,C,.8),F.position.z=.04,T.add(F),{needle:N,key:F,look:O,shown:0,turn:M*.5+.35,pull:0,flash:0,jar:0}}),v=new Zt;for(const M of[-2.85,2.85])for(const R of[-1.24,1.24])v.add(t.brass,new Qt(.13,3.1,.13,2,.03),{x:M,y:2.98,z:R}),v.add(t.brass,new tn(.1,16,12),{x:M,y:4.72,z:R}),v.add(t.brass,new Vt(.045,.08,.08,14),{x:M,y:4.62,z:R});for(const M of[-1.24,1.24])v.add(t.brass,new Qt(5.86,.14,.15,2,.04),{y:4.52,z:M});for(const M of[-2.85,2.85])v.add(t.brass,new Qt(.15,.14,2.5,2,.04),{x:M,y:4.52});for(let M=0;M<15;M+=1)v.add(t.oldBrass,new tn(.02,8,6),{x:-2.6+M/14*5.2,y:4.52,z:1.32});v.build(e);const f=new Mt({color:2906712,map:t.metal,bumpMap:t.metal,bumpScale:1,metalness:.45,roughness:.6}),g=new it(new Tn(5.7,3,.05),f);g.position.set(0,2.95,-1.2),g.receiveShadow=!0,e.add(g);const x=[{x:-.92,y:2.52,r:.5,n:30,way:.32,m:t.oldBrass},{x:.92,y:2.4,r:.56,n:34,way:-.28,m:t.oldBrass},{x:-.9,y:3.98,r:.3,n:18,way:-.55,m:t.copper},{x:.9,y:3.95,r:.33,n:20,way:.5,m:t.copper},{x:.02,y:2.3,r:.4,n:24,way:.42,m:t.oldBrass}].map(M=>{const R=new it(qr(M.n,M.r,.05,M.r>.35?5:4),M.m);return R.position.set(M.x,M.y,-1.12),R.castShadow=!0,R.receiveShadow=!0,e.add(R),{mesh:R,way:M.way}}),S=new zo({color:13626082,roughness:.03,metalness:0,transparent:!0,opacity:.05,depthWrite:!1,side:hn,specularIntensity:0}),E=(M,R,T,C)=>{const L=new it(new En(M,2.98),S);L.position.set(R,2.98,T),L.rotation.y=C,L.renderOrder=5,e.add(L)};E(5.6,0,Yn.z,0),E(2.4,-2.85,0,Math.PI/2),E(2.4,2.85,0,Math.PI/2);const w=new it(new En(5.6,2.95),new Ts({map:XR(n),transparent:!0,opacity:.16,depthWrite:!1,blending:Zi}));w.position.set(0,2.98,Yn.z+.01),w.renderOrder=6,e.add(w);let _=0;return{keys:y.map((M,R)=>({world:new D((R-1)*mo,_u,sC+.2),rim:.47*(R===Bt?1.1:.95),wind(T){M.turn-=T,M.pull=1},full(){M.flash=1},knock(){M.jar=1}})),update(M,R,T,C){_+=M,y.forEach((L,O)=>{L.shown+=(R[O]-L.shown)*Hn(9,M),L.pull=Math.max(0,L.pull-M*5),L.turn+=T[O]*M*.22;const P=T[O]>.02&&T[O]<.6?Math.sin(_*23)*.012:0;L.needle.rotation.z=-(eo+wa*L.shown)+P,L.flash=Math.max(0,L.flash-M*.9),L.jar=Math.max(0,L.jar-M*3.5),L.look.emissiveIntensity=L.pull*.22+L.flash*L.flash*.75,L.key.rotation.z=L.turn-Math.sin(L.jar*16)*L.jar*.09,L.key.position.z=.04+L.pull*.03});for(const L of x)L.mesh.rotation.z+=L.way*T[Bt]*M;u.rotation.x=C}}}const oh=new D(4.85,.42,1.2),Zs=new D(.55,5.32,.35),gv=new D(-2.2,3.7,Yn.z+.05);function aC(n,e,t){const i=Sl(n),r=Array.from({length:6},(g,x)=>{const S=new $c({map:i,color:16769725,transparent:!0,opacity:0,depthWrite:!1}),E=new _m(S);return e.add(E),{sprite:E,material:S,age:x/6}}),s=new Rt,o=new Mt({color:12165242,map:t.ribs,bumpMap:t.ribs,bumpScale:.6,roughness:.95}),a=new Zt;a.add(o,new Zc(.022,.09,4,10)),a.add(o,new tn(.024,10,8),{y:.075});for(const g of[-1,1])a.add(t.iron,new Vt(.002,.003,.08,5),{x:g*.02,y:.12,rz:-g*.5});a.build(s);const l=JR(n),u=new Mt({color:10132122,map:l,bumpMap:l,bumpScale:.3,roughness:.9,alphaTest:.5,side:hn}),c=[-1,1].map(g=>{const x=new Rt,S=new it(new En(.2,.24).translate(.1,0,0),u);return S.scale.x=g,S.castShadow=!0,x.add(S),s.add(x),{hinge:x,side:g}});s.position.set(Zs.x+1.4,Zs.y-.2,Zs.z+.9),e.add(s);const h=new D,d=new D;let p=0,m=0,y=0,v=0,f=0;return{startle(){v=1},update(g,x){p+=g;for(const R of r){R.age=(R.age+g*.17)%1;const T=R.age;R.sprite.position.set(oh.x+Math.sin(p*.5+T*5)*.12*T,oh.y+T*1.15,oh.z),R.sprite.scale.set(.34+T*.4,.5+T*.5,1),R.material.opacity=Math.sin(T*Math.PI)*(.03+x*.1)}v=Math.max(0,v-g*.35);const S=n.reducedMotion?.35:1,E=x>.5||v>0;m+=g*S*(1.5+v*2),E?h.set(Zs.x+Math.cos(m)*(1.35+Math.sin(m*.37)*.3),Zs.y-.3+Math.sin(m*1.7)*.32,Zs.z+.75+Math.sin(m)*.7):h.copy(gv),d.copy(s.position),s.position.lerp(h,Hn(E?2.6:1.5,g));const w=!E&&s.position.distanceTo(gv)<.12;f+=((w?1:0)-f)*Hn(4,g);const _=s.position.x-d.x;s.rotation.z+=((w?.3:xw.clamp(-_/Math.max(g,.001)*.35,-.9,.9))-s.rotation.z)*Hn(5,g),s.rotation.x=-.5*(1-f),y+=g*(w?1.2:30*S);const M=w?.25+Math.sin(y)*.2:Math.sin(y)*.95;for(const R of c)R.hinge.rotation.y=-R.side*M}}}const vv=[{length:.52,high:[.022,.052,.088,.106,.1,.07,.012],wide:[.012,.03,.048,.058,.056,.042,.01],radial:16},{length:.92,high:[.045,.13,.225,.262,.225,.14,.02],wide:[.026,.062,.1,.118,.11,.08,.016],radial:22},{length:1.12,high:[.05,.12,.21,.28,.31,.26,.06],wide:[.036,.09,.16,.21,.23,.2,.05],radial:24}];function Ci(n,e){const t=Math.max(0,Math.min(1,e))*(n.length-1),i=Math.min(n.length-2,Math.floor(t)),r=t-i,s=r*r*(3-2*r);return n[i]*(1-s)+n[i+1]*s}function ah(n,e,t,i){const s=[],o=[],a=[],l=[[e,0]];for(let h=0;h<=8;h+=1)l.push([e+(t-e)*h/8,1]);l.push([t,0]),l.forEach(([h,d])=>{for(let p=0;p<=n.radial;p+=1){const m=p/n.radial*Math.PI*2,y=Math.sin(m)<0?.9:1;s.push((h-i)*n.length*.74,Math.sin(m)*Ci(n.high,h)*y*d,Math.cos(m)*Ci(n.wide,h)*d),o.push(p/n.radial,h*n.length*1.5)}});const u=n.radial+1;for(let h=0;h<l.length-1;h+=1)for(let d=0;d<n.radial;d+=1){const p=h*u+d;a.push(p,p+u,p+1,p+1,p+u,p+u+1)}const c=new It;return c.setAttribute("position",new at(s,3)),c.setAttribute("uv",new at(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function Js(n,e){const t=new Tm;t.moveTo(n[0][0],n[0][1]);const i=new Em(n.map(([s,o])=>new de(s,o)));t.setFromPoints(i.getPoints(26));const r=new Jc(t,{depth:e,bevelEnabled:!1,curveSegments:6});return r.translate(0,0,-e/2),r}function lC(n){const e=h=>new zo({color:h,map:n.scales,bumpMap:n.scales,bumpScale:1.1,metalness:.55,roughness:.32,clearcoat:.7,clearcoatRoughness:.2}),t=h=>new Mt({color:h,map:n.ribs,bumpMap:n.ribs,bumpScale:.8,metalness:.75,roughness:.36,side:hn}),i=[e(14702138),e(15774270),e(4161456)],r=[t(15775864),t(14252346),t(14198864)],s=new Mt({color:16774360,emissive:16761962,emissiveIntensity:.5,roughness:.2}),o=new Mt({color:789e3,roughness:.15,metalness:.2}),a=new Mt({color:16771504,emissive:16758858,emissiveIntensity:2.4,roughness:.3}),l=vv.map((h,d)=>{const p=h.length,m=i[d],y=r[d],v=p*.74,f=.62,g=.3,x=(N,F,B)=>{N.add(n.brass,new Un(1,.09,8,26).rotateY(Math.PI/2),{x:B,sy:Ci(h.high,F)*.96,sz:Ci(h.wide,F)*.96,sx:p*.16})},S=new Rt,E=new Rt,w=new Rt,_=new Rt,M=new Zt().add(m,ah(h,f,1,f)),R=.82;for(const N of[-1,1]){const F={x:(R-f)*v,y:Ci(h.high,R)*.3,z:N*Ci(h.wide,R)*.86},B=p*(d===2?.06:.052);M.add(n.brass,new Un(B,B*.3,8,18),F),M.add(s,new tn(B*.96,14,10),{...F,sz:.6}),M.add(o,new tn(B*.5,10,8),{x:F.x+B*.15,y:F.y,z:F.z+N*B*.45}),M.add(n.brass,new Un(p*.075,p*.008,6,14,Math.PI),{x:(.7-f)*v,y:0,z:N*Ci(h.wide,.7)*.97,rz:Math.PI/2})}if(d===2){const N=new ul([new D(.1,.24,0),new D(.24,.44,0),new D(.44,.44,0),new D(.5,.33,0)]);M.add(n.brass,new Oo(N,18,.012,7)),M.add(a,new tn(.052,14,12),{x:.5,y:.27}),M.add(n.brass,new Vt(.02,.045,.035,12),{x:.5,y:.325}),M.add(n.brass,new tn(.17,16,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),{x:.16,y:-.07,sx:1.2,sz:.95})}M.build(S);const T=new Zt().add(m,ah(h,g,f,.46));x(T,f,(f-.46)*v),x(T,g,(g-.46)*v);const C=Ci(h.high,.5);d===0&&T.add(y,Js([[.1,C*.7],[.03,C+.07],[-.08,C+.06],[-.09,C*.7]],.008)),d===1&&(T.add(y,Js([[.16,C*.8],[.02,C+.2],[-.2,C+.3],[-.13,C*.7]],.012)),T.add(y,Js([[.1,-C*.75],[0,-C-.12],[-.17,-C-.2],[-.12,-C*.65]],.012))),d===2&&T.add(y,Js([[-.06,C*.8],[-.1,C+.13],[-.24,C+.12],[-.24,C*.55]],.014)),T.build(E),new Zt().add(m,ah(h,0,g,g)).build(w);const L=p*(d===1?.34:.27),O=new Zt().add(y,Js([[.03,.02],[-L*.55,L*.85],[-L,L*.95],[-L*.68,0],[-L,-L*.95],[-L*.55,-L*.85],[.03,-.02]],p*.012));O.add(n.brass,new Vt(p*.022,p*.022,p*.1,10)),O.build(_);for(const N of[S,E,w,_])N.traverse(F=>{F instanceof it&&F.material!==m&&F.material!==y&&(F.castShadow=!1)});const P=Js([[.02,.01],[-.08*p*1.6,-.12*p*1.6],[-.2*p*1.6,-.13*p*1.6],[-.05*p,-.02]],p*.01);return{head:S,middle:E,rear:w,tail:_,side:P}}),u=new Zt;u.add(n.steel,new Vt(.014,.014,.1,8),{y:.05});for(const h of[-1,1])u.add(n.steel,new Un(.045,.014,8,16),{x:h*.05,y:.13});const c=new Rt;return u.build(c),{make(h){const d=l[h],p=vv[h],m=p.length*.74,y=new Rt,v=d.middle.clone(),f=d.head.clone(),g=d.rear.clone(),x=d.tail.clone();f.position.x=(.62-.46)*m,g.position.x=(.3-.46)*m,x.position.x=-.3*m,g.add(x),v.add(f,g),y.add(v);const S=[-1,1].map(w=>{const _=new it(d.side,r[h]);return _.castShadow=!0,_.position.set(.12*m,-Ci(p.high,.55)*.3,w*Ci(p.wide,.55)*.92),v.add(_),_}),E=c.clone();return E.position.set(h===1?.12:.03,Ci(p.high,h===1?.62:.5)*.93,0),E.scale.setScalar(h===0?.62:h===1?.95:1.2),v.add(E),{group:y,pose(w,_,M){const R=.1+_*.26;f.rotation.y=Math.sin(w+1.4)*R*.45,g.rotation.y=Math.sin(w)*R,x.rotation.y=Math.sin(w-.9)*R*1.7,S[0].rotation.x=.7+Math.sin(w*.5)*.35*(.3+_),S[1].rotation.x=-.7-Math.sin(w*.5)*.35*(.3+_),E.rotation.y=M}}},setGlow(h){s.emissiveIntensity=.35+h*2.2,a.emissiveIntensity=1.6+h*2.6}}}const uC=.45,cC=.4,fC=.84,xu={kind:"none",index:0,world:new D,radius:0},yu="system-ui, -apple-system, Segoe UI, sans-serif";function hC(n,e){const t={kind:"glass",index:0,world:new D(.9,2.2,Yn.z),radius:.4},i=[...e.filter(T=>T.kind!=="lamp"),t,...e.filter(T=>T.kind==="lamp")],r=new D,s=new D,o=new D;let a=0,l=0,u=xu,c=0,h=-1,d=0,p=0,m=0,y=16,v=!0,f=0,g=!1,x=!0,S=0,E=!1;const w=(T,C)=>{r.copy(T.world).project(C)},_=(T,C,L)=>T.radius*L/(2*Math.tan(C.fov*Math.PI/360))/C.position.distanceTo(T.world),M=(T,C,L)=>Math.abs(r.y)<fC&&Math.abs(r.y)*L/2+_(T,C,L)*1.15<L/2;return{get on(){return u},touch:o,get slipped(){return g},get x(){return a},get y(){return l},reset(T){c=T,h=T,a=0,l=0,u=xu,v=!0,x=!0,S=0},hop(T){const C=u.kind==="none"?c:i.indexOf(u);for(let L=1;L<=i.length;L+=1){const O=(Math.max(0,C)+L)%i.length;if(w(i[O],T),Math.abs(r.x)<1.7&&M(i[O],T,n.hud.layout().height)){c=O,h=O;return}}},toGlass(){c=i.indexOf(t),h=c},press(){d=1},update(T,C,L,O,P){const N=Math.max(1,O.width),F=Math.max(1,O.height),B=C.device==="touch"?1.7/.006:C.device==="gamepad"?.36*Math.min(N,1100):1/.0024,G=Math.min(N,F*1.5,1100)*.62,H=Math.hypot(C.look.x,C.look.y);S+=T;const W=C.device!=="keyboard"||S>cC&&(H<uC||!x)?1:0;x=H<.02;let X=C.look.x*W*B+C.move.x*G*T,j=-C.look.y*W*B-C.move.y*G*T;const _e=Math.abs(X)+Math.abs(j)>.01;if(f=P?f*Math.exp(-T*2.5)+Math.hypot(X,j):0,g=f>44,P&&(X=0,j=0),_e&&!P&&(h=-1),h>=0){w(i[h],L);const fe=Hn(14,T);a+=(r.x-a)*fe,l+=(r.y-l)*fe}if(a=Ni(a+X*2/N,-.97,.97),l=Ni(l-j*2/F,-.95,.95),_e&&!P){const fe=O.free;fe.right-fe.left>80&&fe.bottom-fe.top>80&&(a=Ni(a,(fe.left+8)/N*2-1,(fe.right-8)/N*2-1),l=Ni(l,1-(fe.bottom-8)/F*2,1-(fe.top+8)/F*2))}if(!P){let fe=xu,Oe=1;for(const xe of e){if(w(xe,L),!M(xe,L,F))continue;const Ye=(r.x-a)*N/2,ve=(r.y-l)*F/2,Z=_(xe,L,F),ae=Math.hypot(Ye,ve)/(Math.max(Z,xe.kind==="lamp"?24:18)*(xe.kind==="gear"?.95:1.2));ae<Oe&&(Oe=ae,fe=xe)}s.set(a,l,.5).unproject(L).sub(L.position).normalize();const be=(Yn.z-L.position.z)/s.z;o.copy(L.position).addScaledVector(s,be),fe===xu&&o.x>Yn.left&&o.x<Yn.right&&o.y>Yn.low&&o.y<Yn.high&&(fe=t),u=fe,h<0&&u.kind!=="none"&&(c=i.indexOf(u))}let Y=(a+1)/2*N,ce=(1-l)/2*F,Se=15;u.kind!=="none"&&u.kind!=="glass"&&(w(u,L),Y=(r.x+1)/2*N,ce=(1-r.y)/2*F,Se=Math.max(16,_(u,L,F)*1.12));const ge=v?1:Hn(u.kind==="glass"||u.kind==="none"?40:18,T);v=!1,p+=(Y-p)*ge,m+=(ce-m)*ge,y+=(Se-y)*Hn(16,T),d=Math.max(0,d-T*4)},clear(){if(!E)return;E=!1;const T=n.hud.canvas,C=T.width;T.width=C},draw(T,C,L){const O=n.hud.canvas.getContext("2d");if(!O)return;E=!0;const P=T.width,N=T.height;O.clearRect(0,0,n.hud.canvas.width,n.hud.canvas.height),O.save(),O.beginPath(),O.rect(0,0,P,N);for(const G of[T.objective,T.counters,T.meters,T.actions,T.pause,L?T.say:null])G&&O.rect(G.left-3,G.top-3,G.right-G.left+6,G.bottom-G.top+6);O.clip("evenodd");const F=T.shape==="wide"?{left:10+T.inset.left,top:T.free.top+4,right:P-10-T.inset.right,bottom:N-T.inset.bottom-10}:{left:T.free.left+6,top:T.free.top+4,right:T.free.right-6,bottom:T.free.bottom-4},B=y*(1-d*.14);if(O.lineCap="round",O.strokeStyle="rgba(20, 12, 4, 0.6)",O.lineWidth=5.5,O.beginPath(),O.arc(p,m,B,0,Math.PI*2),O.stroke(),O.strokeStyle=C.fill===null?"#fff2d0":"rgba(255, 242, 208, 0.45)",O.lineWidth=2.5,O.stroke(),C.fill!==null&&C.fill>0&&(O.strokeStyle=C.tone,O.lineWidth=5,O.beginPath(),O.arc(p,m,B,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,C.fill)),O.stroke()),O.fillStyle="rgba(20, 12, 4, 0.6)",O.beginPath(),O.arc((a+1)/2*P,(1-l)/2*N,5,0,Math.PI*2),O.fill(),O.fillStyle="#fff2d0",O.beginPath(),O.arc((a+1)/2*P,(1-l)/2*N,3,0,Math.PI*2),O.fill(),C.title&&F.right-F.left>80){O.font=`700 15px ${yu}`;const G=O.measureText(C.title).width;O.font=`500 13px ${yu}`;const H=C.hint?O.measureText(C.hint).width:0,W=Math.min(F.right-F.left,Math.max(G,H)+24),X=C.hint?46:28;let j=m-B-X-10;j<F.top&&(j=m+B+10),j+X>F.bottom&&(j=Math.max(F.top,F.bottom-X));const _e=Ni(p-W/2,F.left,Math.max(F.left,F.right-W)),Y=ce=>ce!==null&&_e<ce.right+4&&_e+W>ce.left-4&&j<ce.bottom+4&&j+X>ce.top-4;if(Y(T.actions)||Y(T.meters)||Y(T.pause)||Y(T.counters)||Y(T.objective)||L&&Y(T.say)){O.restore();return}O.fillStyle="rgba(28, 19, 11, 0.86)",O.beginPath(),O.roundRect(_e,j,W,X,8),O.fill(),O.textAlign="center",O.textBaseline="middle",O.fillStyle="#fff2d0",O.font=`700 15px ${yu}`,O.fillText(C.title,_e+W/2,j+(C.hint?15:14),W-16),C.hint&&(O.fillStyle="#e8d3a4",O.font=`500 13px ${yu}`,O.fillText(C.hint,_e+W/2,j+32,W-16))}O.restore()}}}const Gy=(n,e)=>n.drives[e]>.3,_v=(n,e)=>n.gears.some((t,i)=>ln[t].id===e&&Gy(n,i)),Qs=[{line:"Hold a key to wind its spring",met:n=>n.wound>1.2},{line:"Swap a gear behind the glass",met:n=>n.swaps>0},{line:"Tap the glass",met:n=>n.taps>0},{line:"Get all three springs running",met:n=>ht.every((e,t)=>Gy(n,t))},{line:"Find the gear that makes them faster",met:n=>_v(n,"quick")},{line:"Find the gear that turns them over",met:n=>_v(n,"tumble")},{line:"Put two shoals on the same gear",met:n=>n.inStep>=2},{line:"Pull the lamp chain to see them glow",met:n=>!n.lit},{line:"Put all three shoals on one gear",met:n=>n.inStep>=ht.length}],dC=4;function pC(){const n=Qs.map(()=>!1);let e=0;return{get done(){return n.filter(Boolean).length},reset(){n.fill(!1),e=0},update(t){Qs.forEach((r,s)=>{!n[s]&&r.met(t)&&(n[s]=!0)});const i=e<Qs.length&&n[e];if(i){const r=n.indexOf(!1);e=r<0?Qs.length:r}return i},line(t){if(e>0){if(t.drives.every(i=>i<.04))return"All run down. Hold a key to wind it";if(t.tension[Bt]<=0)return"The music has stopped. Wind the middle key";if(t.tension[Bt]<.16)return"The music is slowing. Wind the middle key"}if(e>=dC){const i=ht.findIndex((r,s)=>t.tension[s]<=0);if(i>=0)return`Wind the ${ht[i].key} key for ${ht[i].fish}`}return e<Qs.length?Qs[e].line:"Play on, or hold the lamp chain to turn in"}}}const Gt=new D(.55,5.4,.35);function mC(n,e,t){const i=Hy(n,3,"#6e3f22","#26110a",2.4,6.5),r=new it(new Qt(24,.4,38,3,.1),new Mt({map:i,bumpMap:i,bumpScale:.7,roughness:.56,metalness:.04}));r.position.set(0,-.28,14.9),r.receiveShadow=!0,e.add(r);const s=VR(n),o=new it(new En(34,20),new Mt({map:s,bumpMap:s,bumpScale:.5,roughness:.85}));o.position.set(0,7,-4.2),o.receiveShadow=!0,e.add(o);const a=be=>new Mt({map:be,bumpMap:be,bumpScale:.15,roughness:.9}),l=new Zt;l.add(t.mahogany,new Qt(2.9,2.3,.12,2,.04),{x:-5.1,y:4.5,z:-4.1}),l.add(a(KR(n,"#23415c","#dfe9ee")),new En(2.5,1.9),{x:-5.1,y:4.5,z:-4.03}),l.add(t.mahogany,new Qt(4.6,.14,.8,2,.03),{x:5.6,y:3.2,z:-3.8});const u=[5909026,2768952,6967856,2897232,4858936].map(be=>new Mt({color:be,map:t.metal,bumpMap:t.metal,bumpScale:.3,roughness:.72,metalness:.02})),c=new Mt({color:14273190,map:t.ribs,roughness:.95});for(let be=0;be<12;be+=1){const xe=1.05+be*37%10*.045,Ye=.2+be*17%7*.022,ve=3.6+be*.29;l.add(u[be%5],new Qt(Ye,xe,.6,2,.025),{x:ve,y:3.27+xe/2,z:-3.75,rz:be===11?.2:0}),l.add(t.brass,new Tn(Ye*.94,.025,.02),{x:ve,y:3.27+xe*.8,z:-3.445,rz:be===11?.2:0})}const h=[[2,.34,.12,0],[1.8,.28,-.1,1],[1.6,.36,.2,3]];let d=-.08;for(const[be,xe,Ye,ve]of h)l.add(u[ve],new Qt(be,xe,1.35,2,.04),{x:-4.9,y:d+xe/2,z:-.7,ry:Ye}),l.add(c,new Tn(be*.97,xe*.72,1.38),{x:-4.87,y:d+xe/2,z:-.7,ry:Ye}),d+=xe;l.add(c,new Tn(1.84,.06,1.3),{x:4.5,y:-.035,z:3,ry:-.3}),l.add(u[1],new Qt(1.9,.03,1.35,2,.012),{x:4.5,y:.005,z:3,ry:-.3}),l.add(u[0],new Tn(.07,.012,1.37),{x:5.14,y:.024,z:3.2,ry:-.3});const p=new Mt({color:9067040,map:t.ribs,roughness:.55});l.add(p,new Vt(.035,.035,1.1,6).rotateZ(Math.PI/2),{x:3.1,y:-.045,z:2.3,ry:.5}),l.add(t.steel,new Vt(.03,.03,.9,10).rotateZ(Math.PI/2),{x:-3.35,y:-.04,z:2.45,ry:-.35}),l.add(u[0],new Zc(.085,.42,6,14).rotateZ(Math.PI/2),{x:-4,y:.01,z:2.21,ry:-.35}),l.add(t.brass,qr(16,.3,.07,5).rotateX(-Math.PI/2),{x:1.9,y:-.04,z:2.75}),l.add(t.copper,qr(12,.2,.07,0).rotateX(-Math.PI/2),{x:1.42,y:-.04,z:2.5}),l.add(t.steel,qr(20,.24,.05,4).rotateX(-Math.PI/2+.2),{x:2.05,y:.05,z:2.45});const m=new hs([[0,0],[.42,0],[.44,.06],[.42,.34],[.26,.52],[.1,.62],[.08,.72],[.05,.75],[.02,1.3],[0,1.3]].map(([be,xe])=>new de(be,xe)),32);l.add(t.copper,m,{x:4.7,y:-.08,z:-.4,rz:.03}),l.add(t.brass,new Un(.2,.03,8,22,Math.PI*1.2),{x:5.16,y:.24,z:-.4,rz:-1.8});const y=new zo({color:15327954,roughness:.2,clearcoat:.8,map:t.metal,side:hn}),v=new hs([[0,.03],[.2,.03],[.24,.07],[.36,.3],[.41,.52],[.385,.52],[.33,.3],[.2,.1],[0,.08]].map(([be,xe])=>new de(be,xe)),36),f=new hs([[0,0],[.3,0],[.62,.09],[.6,.11],[.3,.04],[0,.04]].map(([be,xe])=>new de(be,xe)),40);l.add(y,f,{x:4.85,y:-.08,z:1.2}),l.add(y,v,{x:4.85,y:-.04,z:1.2}),l.add(y,new Un(.14,.03,8,20,Math.PI*1.1),{x:5.22,y:.26,z:1.2,rz:-1.75}),l.add(new Mt({color:7025682,roughness:.08,metalness:.1}),new Qr(.37,32).rotateX(-Math.PI/2),{x:4.85,y:.38,z:1.2}),l.build(e);const g=new Zt;g.add(t.brass,new hs([[0,0],[.62,0],[.62,.06],[.5,.14],[.16,.2],[.09,.32],[0,.32]].map(([be,xe])=>new de(be,xe)),40),{x:3.75,y:-.08,z:-1.6});const x=new ul([new D(3.75,.1,-1.6),new D(3.78,2.6,-1.6),new D(3.6,5.2,-1.5),new D(2.4,6.7,-.8),new D(1.1,6.75,.1),new D(Gt.x,6.3,Gt.z)]);g.add(t.brass,new Oo(x,80,.07,14));for(const be of[.42,.74]){const xe=x.getPoint(be);g.add(t.brass,new tn(.13,18,14),{x:xe.x,y:xe.y,z:xe.z})}g.add(t.brass,new Vt(.13,.2,.24,24),{x:Gt.x,y:6.3,z:Gt.z});const S=[[.16,.68],[.3,.64],[.62,.46],[.95,.12],[1.02,-.08]].map(([be,xe])=>new de(be,xe)),E=new zo({color:2059080,roughness:.14,clearcoat:1,metalness:0,emissive:3116888,emissiveIntensity:.45,map:t.metal,side:Zr}),w=new Mt({color:16773584,emissive:16762486,emissiveIntensity:1.2,side:An});g.add(t.brass,new Un(1.02,.03,10,64).rotateX(Math.PI/2),{x:Gt.x,y:Gt.y-.08,z:Gt.z}),g.build(e,!1,!0);const _=new hs([...S].reverse(),56);for(const be of[E,w]){const xe=new it(_,be);xe.position.copy(Gt),be===w&&xe.scale.setScalar(.975),e.add(xe)}const M=new Mt({color:16774102,emissive:16765066,emissiveIntensity:5}),R=new it(new tn(.17,18,14),M);R.position.set(Gt.x,Gt.y+.12,Gt.z),e.add(R);const T=new Rt,C=new Zt;for(let be=0;be<9;be+=1)C.add(t.brass,new tn(.02,8,6),{y:-be*.048});C.add(t.brass,new tn(.07,16,12),{y:-.47,sy:1.25}),C.build(T,!1,!1),T.position.set(Gt.x+.78,Gt.y-.08,Gt.z+.62),e.add(T);const L=new CE(16766624,80,22,.98,.55,1.7);L.position.set(Gt.x,Gt.y+.55,Gt.z+.35),L.target.position.set(0,1.2,.3),L.castShadow=!0;let O=0;const P=()=>{var xe;const be=n.quality==="high"?2048:1024;be!==O&&(O=be,L.shadow.mapSize.set(O,O),(xe=L.shadow.map)==null||xe.dispose(),L.shadow.map=null)};P(),L.shadow.bias=-6e-4,L.shadow.normalBias=.02,L.shadow.camera.near=.6,L.shadow.camera.far=14,e.add(L,L.target);const N=new Vg(16763024,90,30,1.6);N.position.set(-2,5,8.5),e.add(N);const F=new ep(9418464,.55);F.position.set(-8,6,5),e.add(F);const B=new Ry(9413304,3810324,.35);e.add(B);const G=new Vg(5820612,0,6,1.5);G.position.set(0,3.9,.75),e.add(G);const H=Sl(n),W=new _m(new $c({map:H,color:16760944,transparent:!0,opacity:.22,depthWrite:!1,blending:Zi}));W.position.set(Gt.x,Gt.y-.1,Gt.z+.4),W.scale.set(4.2,2.6,1),e.add(W);const X=110,j=new Float32Array(X*3);for(let be=0;be<X;be+=1)j[be*3]=(Math.random()-.5)*9,j[be*3+1]=Math.random()*5.5,j[be*3+2]=1.7+Math.random()*2.2;const _e=new It,Y=new Bn(j,3);_e.setAttribute("position",Y);const ce=new Kc({map:H,color:16767392,size:.045,transparent:!0,opacity:.5,depthWrite:!1,blending:Zi});e.add(new ym(_e,ce));let Se=0,ge=1,fe=0;const Oe={lit:!0,get level(){return ge},pull:new D(T.position.x,T.position.y-.42,T.position.z),tug(){fe=1},update(be){Se+=be,ge+=((Oe.lit?1:0)-ge)*Hn(Oe.lit?9:5,be),L.intensity=.4+80*ge,N.intensity=3+84*ge,F.intensity=.55+(1-ge)*.5,G.intensity=(1-ge)*11,M.emissiveIntensity=.05+5*ge,w.emissiveIntensity=.02+1.2*ge,E.emissiveIntensity=.02+.43*ge,W.material.opacity=.22*ge,ce.opacity=.04+.46*ge,e.environmentIntensity=.16+.42*ge,fe=Math.max(0,fe-be*.9),T.rotation.z=Math.sin(Se*9)*fe*.16+Math.sin(Se*1.1)*.01,T.position.y=Gt.y-.08-Math.max(0,fe-.8)*.5;for(let xe=0;xe<X;xe+=1){const Ye=xe*3;j[Ye]+=Math.sin(Se*.3+xe)*be*.05,j[Ye+1]-=be*(.02+xe%5*.006),j[Ye+1]<0&&(j[Ye+1]=5.5)}Y.needsUpdate=!0,_e.setDrawRange(0,n.quality==="low"?40:X),P()}};return Oe}const xv=new D(1,0,0),yv=new D(0,1,0);function gC(n,e,t,i){return n==="ring"?i.set(Math.cos(e)*1.72*t,Math.sin(e)*-.5*(.4+t*.6),Math.sin(e)*.66*(.35+t*.65)):n==="eight"?i.set(Math.sin(e)*2*(.3+t*.7),Math.sin(e*2)*.62*(.4+t*.6),Math.cos(e)*.42):n==="quick"?i.set(Math.sin(e)*2.15,Math.sin(e*3)*.1,Math.cos(e)*.6):n==="tumble"?i.set(-Math.sin(e)*2,Math.sin(e*2+1)*.16,Math.cos(e)*.5):i.set(Math.sin(e)*2.05,Math.sin(e*2+.6)*.2,Math.cos(e)*.52)}function lh(n,e,t,i,r){const s=ht[e];return gC(n,i,t?1.12:s.reach,r),r.y+=t?2.95:n==="tumble"?s.homeY+.25:s.homeY,r.z+=.18,r}const Mv=n=>n==="ring"||n==="eight";function vC(n,e){const t=Ls(404),i=[];ht.forEach((v,f)=>{for(let g=0;g<v.count;g+=1){const x=e.make(f);n.add(x.group);const S=f===0?-2.1+g*.68+t()*.2:f===1?-1.35+g*1.3:g===0?-1.9:1.85,E=[.1,.2,.24][f],w=.92+t()*.18;x.group.scale.setScalar(w),i.push({shoal:f,slot:g,model:x,size:w,at:new D,speed:new D,fright:0,wave:t()*6,key:t()*6,roll:0,rest:new D(S,Dt.floor+E,f===0?.55+t()*.4:f===1?.05+t()*.3:.2),lean:(t()<.5?-1:1)*(.7+t()*.4),offset:new D(0,(t()-.5)*(f===0?.42:.2),(t()-.5)*(f===0?.5:.24))})}});const r=ht.map(()=>0);let s=0,o=ht.map(()=>!1);const a=new D,l=new D,u=new D,c=new D,h=new D,d=new D,p=new vt,m=new xr,y=new xr;return{swimmers:i,inStep:()=>s,route:(v,f,g,x)=>lh(ln[f].id,v,o[v],r[v]+g,x),reset(){r.forEach((v,f)=>{r[f]=f*1.9});for(const v of i)v.at.copy(v.rest),v.speed.set(0,0,0),v.fright=0,v.roll=0,v.model.group.quaternion.setFromAxisAngle(yv,v.slot%2===0?.3:Math.PI-.4)},scatter(v,f){let g=0;for(const x of i){u.copy(x.at).sub(v);const S=u.length(),E=Ni(1.25-S/3.4,.16,1)*f;E>.4&&(g+=1),u.y=u.y*.8+(Math.random()-.4)*.5,u.z=Math.min(u.z,.2)-.1+(Math.random()-.5)*.5,u.x+=(Math.random()-.5)*.5,u.normalize().multiplyScalar(5.4*E),x.speed.add(u),x.fright=Math.max(x.fright,E)}return g},update(v,f,g){const x=ht.map((w,_)=>_);s=0;for(let w=0;w<ht.length;w+=1)if(!(f[w]<=.05)){for(let _=0;_<w;_+=1)if(f[_]>.05&&g[_]===g[w]){x[w]=x[_];break}}const S=ht.map((w,_)=>ht.reduce((M,R,T)=>x[T]===_?M+R.count:M,0));o=ht.map((w,_)=>x.filter(M=>M===x[_]).length>1),s=o.filter(Boolean).length;const E=ht.map(()=>0);ht.forEach((w,_)=>{if(x[_]!==_)return;let M=0,R=0;x.forEach((T,C)=>{T===_&&(M+=f[C],R+=1)}),r[_]+=ln[g[_]].pace*(M/Math.max(1,R))*v}),ht.forEach((w,_)=>{x[_]!==_&&(r[_]=r[x[_]])});for(const w of i){const _=ln[g[w.shoal]],M=f[w.shoal],R=o[w.shoal],T=x[w.shoal],C=E[T];E[T]+=1;const L=S[T],O=Mv(_.id)?Math.PI*2/L:R?.3:w.shoal===0?.17:.42,P=r[w.shoal]-C*O,N=M>.03;if(w.fright=Math.max(0,w.fright-v/1.5),N){lh(_.id,w.shoal,R,P,a),lh(_.id,w.shoal,R,P+.03,l).sub(a).multiplyScalar(_.pace*M/.03);const ce=Mv(_.id)?.3:1;a.addScaledVector(w.offset,ce),a.y-=(1-Math.min(1,M*1.35))*(a.y-Dt.low)*.55}else a.copy(w.rest),l.set(0,0,0);const F=(1-w.fright)*(1-w.fright),B=N?7*F:1.1*F,G=N?4.6*F+1.1:2.4;u.copy(a).sub(w.at).multiplyScalar(B),u.addScaledVector(l,G*(N?1:0)).addScaledVector(w.speed,-G);for(const ce of i){if(ce===w)continue;h.copy(w.at).sub(ce.at);const Se=w.shoal===0&&ce.shoal===0?.24:.52,ge=h.length();ge<Se&&ge>.001&&u.addScaledVector(h,(Se-ge)/ge*14)}const H=u.length();H>16&&u.multiplyScalar(16/H),w.speed.addScaledVector(u,v),w.at.addScaledVector(w.speed,v);const W=N?Dt.low:w.rest.y;w.at.x>Dt.x?(w.at.x=Dt.x,w.speed.x*=-.4):w.at.x<-2.45&&(w.at.x=-2.45,w.speed.x*=-.4),w.at.y>Dt.high?(w.at.y=Dt.high,w.speed.y*=-.3):w.at.y<W&&(w.at.y+=(W-w.at.y)*Hn(5,v),w.speed.y<0&&(w.speed.y*=.8)),w.at.z>Dt.front?(w.at.z=Dt.front,w.speed.z*=-.4):w.at.z<Dt.back&&(w.at.z=Dt.back,w.speed.z*=-.4);const X=w.speed.length();c.copy(w.speed),c.y*=.6;const j=w.model.group;(X<.12||!N)&&(c.copy(xv).applyQuaternion(j.quaternion),c.y*=N?1:.6),c.normalize();const _e=N?_.id==="tumble"?Math.PI:0:w.lean;w.roll+=(_e-w.roll)*Hn(N?2.6:1.4,v),h.crossVectors(c,yv),h.lengthSq()<.001&&h.set(0,0,1),h.normalize(),d.crossVectors(h,c),p.makeBasis(c,d,h),m.setFromRotationMatrix(p).multiply(y.setFromAxisAngle(xv,w.roll)),j.quaternion.slerp(m,Hn(7+w.fright*8,v)),j.position.copy(w.at);const Y=N?Ni(X/2.2+w.fright*.8,.12,1.3):w.fright*.5;w.wave+=v*(N?3+Y*17:w.fright*14),w.key+=v*M*(N?2.6+Y*3:0),w.model.pose(w.wave,Y,w.key)}}}}const bs=6,Pe=null,uh=[[7,Pe,12,Pe,11,9],[7,Pe,4,Pe,Pe,Pe],[5,Pe,9,Pe,7,5],[4,Pe,2,Pe,Pe,Pe],[7,Pe,12,Pe,14,12],[16,Pe,12,Pe,Pe,11],[14,Pe,11,Pe,9,6],[7,Pe,Pe,Pe,Pe,Pe],[16,Pe,16,17,16,14],[12,Pe,9,Pe,Pe,Pe],[14,Pe,14,16,14,12],[11,Pe,6,Pe,Pe,Pe],[9,Pe,12,Pe,11,9],[7,Pe,4,Pe,7,4],[5,4,2,Pe,-1,Pe],[0,Pe,Pe,Pe,2,4]],_C=[[16,Pe,Pe,14,12,Pe],[9,Pe,12,Pe,Pe,Pe],[14,Pe,17,Pe,14,12],[12,Pe,9,Pe,Pe,Pe],[12,Pe,9,Pe,5,9],[7,Pe,4,Pe,Pe,Pe],[8,Pe,11,Pe,14,11],[12,Pe,Pe,Pe,9,11],[12,Pe,12,14,12,9],[7,Pe,16,Pe,Pe,Pe],[14,Pe,14,16,17,14],[11,Pe,14,Pe,Pe,Pe],[12,Pe,9,Pe,12,17],[16,Pe,12,Pe,7,Pe],[14,Pe,11,Pe,7,9],[7,Pe,Pe,Pe,2,4]],ch=[[0,4,7],[0,4,7],[5,9,12],[7,11,14],[0,4,7],[-3,0,4],[-5,-1,2],[0,4,7],[-3,0,4],[5,9,12],[-5,-1,2],[-1,2,6],[5,9,12],[0,4,7],[-5,-1,2],[0,4,7]],xC=[[-3,0,4],[-3,0,4],[2,5,9],[-3,0,4],[5,9,12],[0,4,7],[4,8,11],[-3,0,4],[5,9,12],[0,4,7],[2,5,9],[-5,-1,2],[5,9,12],[0,4,7],[-5,-1,2],[0,4,7]],Vy=[{notes:uh,chords:ch,dressed:!1},{notes:uh,chords:ch,dressed:!0},{notes:_C,chords:xC,dressed:!1},{notes:uh,chords:ch,dressed:!0}],Lm=16,fh=Vy.length*Lm*bs,Im=(n,e)=>e?fh-1-n%fh:n%fh,Nm=n=>Vy[Math.floor(n/(Lm*bs))],bc=n=>Math.floor(n/bs)%Lm;function yC(n,e){const t=Im(n,e);return Nm(t).notes[bc(t)][t%bs]}function MC(n,e){const t=Im(n,e);return Nm(t).chords[bc(t)]}function SC(n,e){const t=Im(n,e),i=Nm(t),r=t%bs;return!i.dressed||r%2===0||i.notes[bc(t)][r]!==null?null:i.chords[bc(t)][(r-1)/2]+12}const Ri=n=>392*Math.pow(2,n/12);function wC(n,e){const{ctx:t,out:i}=n.audio,r=t.createDynamicsCompressor();r.threshold.value=-9,r.knee.value=6,r.ratio.value=12,r.attack.value=.002,r.release.value=.16,r.connect(i);const s=t.createGain();s.gain.value=1.9,s.connect(r);const o=t.createGain();o.gain.value=.9,o.connect(s);const a=Math.floor(t.sampleRate*1.9),l=t.createBuffer(2,a,t.sampleRate);for(let P=0;P<2;P+=1){const N=l.getChannelData(P);for(let F=0;F<a;F+=1)N[F]=(Math.random()*2-1)*Math.pow(1-F/a,3.6)}const u=t.createConvolver();u.buffer=l;const c=t.createGain();c.gain.value=.3,u.connect(c).connect(s);const h=t.createGain();h.gain.value=0,h.connect(o),h.connect(u);const d=t.createBuffer(1,t.sampleRate*2,t.sampleRate),p=d.getChannelData(0);for(let P=0;P<p.length;P+=1)p[P]=Math.random()*2-1;const m=[-1,0,1].map(P=>{const N=t.createStereoPanner();return N.pan.value=P*.45,N.connect(o),N});let y=m[1];const v=P=>{y=m[Math.round(Math.max(-1,Math.min(1,P)))+1]},f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=260;const g=t.createGain();g.gain.value=0;const x=t.createBufferSource();x.buffer=d,x.loop=!0,x.connect(f).connect(g).connect(o),x.start();const S=(P,N,F,B)=>{const G=Ri(P),H=[[1,1,B],[2.01,.16,B*.55],[5.4,.2,.09],[8.9,.06,.04]];for(const[W,X,j]of H){if(G*W>15e3)continue;const _e=t.createOscillator(),Y=t.createGain();_e.frequency.value=G*W,Y.gain.setValueAtTime(1e-4,N),Y.gain.exponentialRampToValueAtTime(F*X,N+.003),Y.gain.exponentialRampToValueAtTime(1e-4,N+j),_e.connect(Y).connect(h),_e.start(N),_e.stop(N+j+.03)}},E=(P,N,F,B,G,H,W=.4)=>{const X=t.currentTime+B,j=t.createOscillator(),_e=t.createGain();if(j.type=P,j.frequency.setValueAtTime(N,X),F!==N&&j.frequency.exponentialRampToValueAtTime(Math.max(20,F),X+G),_e.gain.setValueAtTime(1e-4,X),_e.gain.exponentialRampToValueAtTime(H,X+.004),_e.gain.exponentialRampToValueAtTime(1e-4,X+G),j.connect(_e).connect(y),W>0){const Y=t.createGain();Y.gain.value=W,_e.connect(Y).connect(u)}j.start(X),j.stop(X+G+.03)},w=(P,N,F,B,G,H,W=1)=>{const X=t.currentTime+B,j=t.createBufferSource();j.buffer=d;const _e=t.createBiquadFilter();_e.type=P,_e.Q.value=W,_e.frequency.setValueAtTime(N,X),F!==N&&_e.frequency.exponentialRampToValueAtTime(F,X+G);const Y=t.createGain();Y.gain.setValueAtTime(1e-4,X),Y.gain.exponentialRampToValueAtTime(H,X+.004),Y.gain.exponentialRampToValueAtTime(1e-4,X+G),j.connect(_e).connect(Y).connect(y),Y.connect(u),j.start(X,Math.random()*1.5),j.stop(X+G+.03)};let _=0,M=0,R=0,T=!1,C=1,L=0,O=1.5;return{barrel:()=>L,update(P,N){const F=t.currentTime;v(0);const B=N.drives[1],G=Math.max(N.drives[0],B,N.drives[2]);if(h.gain.setTargetAtTime(.68*N.level,F,.2),g.gain.setTargetAtTime((.095+G*.045)*(N.close?1.9:1)*N.level,F,.5),f.frequency.setTargetAtTime(230+Math.sin(F*.7)*60+G*80+(N.close?160:0),F,.4),N.dark&&(O-=P,O<=0)){O=.9+Math.random()*1.6,v(Math.random()<.7?-1:1);for(let W=0;W<3;W+=1)E("sine",4150,4250,W*.055,.04,.011,.8);v(0)}const H=B>.015?.2/(B*(N.fast?1.45:1)):0;if(H>0)for(L-=P/H*(Math.PI*2/(bs*8))*(N.backward?-1:1),M<F-.4&&(M=F+.05);M<F+.1;){const W=yC(_,N.backward),X=MC(_,N.backward),j=_%bs,_e=(1-Math.min(1,B))*(Math.random()-.5)*.25*H,Y=Math.max(F,M+_e);W!==null&&(S(W+12,Y,.17,1.9),e(0));const ce=SC(_,N.backward);ce!==null&&S(ce+12,Y,.055,1),(j===2||j===4)&&(S(X[1],Y,.045,1.2),S(X[2],Y,.04,1.2)),j===0&&(S(X[0]-12,Y,N.drives[2]>.1?.13:.05,2.4),N.drives[2]>.1&&e(2)),j===3&&N.drives[2]>.1&&S(X[2]-12,Y,.07,1.8),N.drives[0]>.1&&(S(X[_*2%3]+24,Y,.026,.7),j===5&&e(1)),_+=1,M+=Math.min(1.4,H)}if(G>.02&&(R-=P*(.4+G),R<=0&&(R=.5,T=!T,w("bandpass",T?2300:1700,T?2300:1700,0,.03,.05*N.level,6)),C-=P*(.3+B),C<=0)){C=.5+Math.random()*1.8;const W=380+Math.random()*420;for(let X=0;X<1+Math.floor(Math.random()*3);X+=1)E("sine",W*(1+X*.14),W*(1.7+X*.14),X*.07,.07,.022*N.level,.3)}},click(P,N){v(N),w("bandpass",1900+P*1900,1500+P*1500,0,.04,.34,3),E("triangle",210+P*190,130+P*120,0,.05,.12,.15)},play(P,N=0){if(v(N),P==="glass"){E("sine",1180,1130,0,.42,.16,.5),E("sine",2790,2740,0,.16,.07,.4),E("triangle",190,90,0,.12,.3,.2),w("bandpass",420,1500,.03,.42,.16,.9);for(let F=0;F<6;F+=1)E("sine",420+Math.random()*500,900+Math.random()*600,.08+F*.055,.06,.035,.3)}else if(P==="swap"){w("bandpass",900,380,0,.16,.3,1.4),E("square",120,70,0,.07,.07,.2);for(let F=0;F<4;F+=1)w("bandpass",2600,2200,.05+F*.045,.025,.14,5)}else if(P==="seat")E("triangle",330,160,0,.12,.26,.4),E("sine",1560,1540,0,.32,.05,.5),w("lowpass",1200,300,0,.08,.3);else if(P==="full")E("triangle",260,130,0,.1,.24,.3),E("sine",Ri(24),Ri(24),.02,.9,.09,.8),E("sine",Ri(31),Ri(31),.12,1.1,.07,.8);else if(P==="lampOn"||P==="lampOff"){const F=P==="lampOn"?2100:1500;w("bandpass",F,F,0,.03,.4,3),w("bandpass",F*.7,F*.7,.07,.03,.3,3),E("sine",900,860,.02,.3,.02,.5)}else if(P==="wood")E("triangle",150,80,0,.09,.24,.3),w("lowpass",700,250,0,.05,.22);else if(P==="stop")E("triangle",240,90,0,.2,.12,.5),w("bandpass",1300,500,0,.12,.12,3);else if(P==="hop")w("bandpass",2400,2400,0,.018,.09,4);else if(P==="lean")w("lowpass",260,900,0,.5,.14),E("sine",300,520,.05,.16,.02,.5);else if(P==="wake"){for(let F=0;F<3;F+=1)w("bandpass",1500+F*350,1300+F*350,F*.06,.03,.16,5);for(let F=0;F<5;F+=1)E("sine",300+Math.random()*260,700+Math.random()*500,.1+F*.07,.07,.03,.3)}else P==="done"?[7,12].forEach((F,B)=>E("sine",Ri(F+12),Ri(F+12),B*.11,.9,.05,.9)):P==="step"?[0,4,7,12].forEach((F,B)=>E("sine",Ri(F+12),Ri(F+12),B*.09,1.2,.06,.9)):[12,7,4,0].forEach((F,B)=>E("sine",Ri(F),Ri(F),B*.24,1.8,.09,.9))}}}const Mu=120,Sv=12,EC=[16764522,16747110,8176895],hh=new D(mo/2+.035,.98,1.78);function TC(n,e){const t=Ls(77),i=new Bn(new Float32Array(Mu*3),3),r=new Bn(new Float32Array(Mu*3),3),s=new It;s.setAttribute("position",i),s.setAttribute("color",r);const o=new Kc({map:Sl(n),vertexColors:!0,size:.13,transparent:!0,depthWrite:!1,blending:Zi}),a=new ym(s,o);a.frustumCulled=!1,a.renderOrder=7,a.visible=!1,e.add(a);const l=Array.from({length:Mu},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,lasts:1}));let u=0;const c=ZR(n),h=Array.from({length:Sv},()=>{const p=new $c({map:c,transparent:!0,opacity:0,depthWrite:!1}),m=new _m(p);return m.visible=!1,m.renderOrder=7,e.add(m),{sprite:m,material:p,age:9,lasts:1.9,x:0,phase:0,size:.2,falls:!1}});let d=0;return{burst(p,m,y){const v=n.reducedMotion?Math.ceil(m/4):n.quality==="low"?Math.ceil(m/2):m;for(let f=0;f<v;f+=1){const g=l[u];u=(u+1)%Mu;const x=(f+t()*.8)/v*Math.PI*2,S=.5+t()*.9;g.x=p.x+Math.cos(x)*y,g.y=p.y+Math.sin(x)*y,g.z=p.z,g.vx=Math.cos(x)*S,g.vy=Math.sin(x)*S+.3,g.vz=.2+t()*.5,g.lasts=.35+t()*.45,g.life=g.lasts}a.visible=!0},note(p,m){if(p>0&&(n.reducedMotion||n.quality==="low"))return;const y=h[d];d=(d+1)%Sv,y.age=0,y.falls=m,y.lasts=p===0?2:1.4,y.size=p===0?.24:.16,y.x=hh.x+(t()-.5)*.5,y.phase=t()*6,y.material.color.setHex(EC[p])},clear(){for(const p of l)p.life=0;for(const p of h)p.age=9,p.sprite.visible=!1;a.visible=!1},update(p){if(a.visible){let m=0;l.forEach((y,v)=>{y.life=Math.max(0,y.life-p),y.life>0&&(m+=1,y.vy-=p*2.4,y.x+=y.vx*p,y.y+=y.vy*p,y.z+=y.vz*p);const f=y.life/y.lasts*1.5;i.setXYZ(v,y.x,y.y,y.z),r.setXYZ(v,f,f*.72,f*.32)}),i.needsUpdate=!0,r.needsUpdate=!0,a.visible=m>0}for(const m of h){m.age+=p;const y=m.age/m.lasts;if(m.sprite.visible=y<1,y>=1)continue;const v=n.reducedMotion?.35:m.falls?1-y:y;m.sprite.position.set(m.x+Math.sin(m.phase+v*5)*.1*v,hh.y+v*1.05,hh.z),m.sprite.scale.setScalar(m.size*(.75+v*.35)),m.material.rotation=(m.falls?Math.PI:0)+Math.sin(m.phase+m.age*2.2)*.22,m.material.opacity=.9*Math.min(1,y*7)*Math.min(1,(1-y)*2.2)}}}}const Su=84,wu=3.4,AC=[16747110,16764522,8176895];function bC(n,e){const t=Sl(n),i=new D,r=ht.map((s,o)=>{const a=new Bn(new Float32Array(Su*3),3),l=new Bn(new Float32Array(Su*3),3),u=new It;u.setAttribute("position",a),u.setAttribute("color",l);const c=new ym(u,new Kc({map:t,vertexColors:!0,size:.36,transparent:!0,depthWrite:!1,blending:Zi}));return c.frustumCulled=!1,c.visible=!1,e.add(c),{at:a,tint:l,points:c,tone:new $e(AC[o]),age:wu,faint:0}});return{show(s){r[s].age=0},clear(){for(const s of r)s.age=wu,s.faint=0,s.points.visible=!1},update(s,o,a,l){r.forEach((u,c)=>{u.age=Math.min(wu,u.age+s),u.faint+=((l===c?.3:0)-u.faint)*Hn(6,s);const h=Ni((wu-u.age)/1.4,0,1);if(u.points.visible=h>0||u.faint>.01,!!u.points.visible){for(let d=0;d<Su;d+=1){const p=d/Su;o.route(c,a[c],p*Math.PI*2,i),u.at.setXYZ(d,i.x,i.y,i.z);const m=u.age/.7-p,y=m<0?0:h*(.8+1.6*Math.exp(-m*7)),v=Math.max(y,u.faint);u.tint.setXYZ(d,u.tone.r*v,u.tone.g*v,u.tone.b*v)}u.at.needsUpdate=!0,u.tint.needsUpdate=!0}})}}}const RC={left:-3.2,right:3.2,low:-.05,high:5.75},CC={left:-3.45,right:3.45,low:-.1,high:5.75},PC={left:-2.75,right:2.75,low:1,high:4.6},LC={left:-1.7,right:1.7,low:-.6,high:4.7},IC=1.3,wv=34,Eu=.115,NC=.7;function DC(n){const e=new Xn(wv,1.7777777777777777,.3,80);e.rotation.order="YXZ";const t=new D(0,3,14),i=new D(0,3,14);let r=0,s=-Eu,o=0,a=0,l=!1,u=0,c=0;return{camera:e,distance:()=>i.z,snap(){l=!1},nudge(h){n.reducedMotion||(u=Math.max(u,h))},update(h,d,p,m,y){c+=h;const v=Math.max(1,d.width),f=Math.max(1,d.height),g=p==="close"&&d.shape==="upright",x=g?LC:p==="close"?PC:p==="title"?CC:RC;let S=0,E=v,w=0,_=f;p==="title"?d.shape==="short"?S=Math.min(v*.62,440)+40:v>f?S=Math.min(v*.53,536):f>640&&(w=10,_=Math.max(150,f/2-226)):d.shape==="wide"?(w=8,_=d.say?Math.max(f*.7,d.say.bottom-20):f-80,d.actions&&(v>f?E=Math.max(v*.7,d.actions.left):_=Math.min(_,d.actions.top-8))):(S=d.free.left+4,E=d.free.right-4,w=d.free.top+4,_=d.shape==="upright"?Math.max(d.free.bottom,f*.6):d.meters?d.meters.top-2:f-d.inset.bottom-6,_-w<90&&(w=0,_=f));const R=Math.max((x.right-x.left)/Math.max(40,E-S),(x.high-x.low)/Math.max(40,_-w))*f/(2*Math.tan(wv*Math.PI/360)),T=(S+E)/2-v/2,C=(w+_)/2-f/2,L=(x.left+x.right)/2,O=(x.low+x.high)/2;t.set(L,O+Math.sin(Eu)*R,NC+Math.cos(Eu)*R);const P=n.reducedMotion?0:1;t.x+=g?m*IC:m*.45*P,t.y+=y*.18*P;const N=l?Hn(4,h):1;l=!0,i.lerp(t,N),o+=(T/v-o)*N,a+=(C/f-a)*N,e.setViewOffset(v,f,-o*v,-a*f,v,f),r+=((g?0:Math.atan2(m*.45*P,R))-r)*N,s+=(-Eu-Math.atan2(y*.18*P,R)-s)*N,u=Math.max(0,u-h*4);const F=u*u*.03;e.position.set(i.x+Math.sin(c*61)*F,i.y+Math.sin(c*47)*F,i.z),e.rotation.set(s,r,0),e.updateMatrixWorld()}}}const UC="varying vec2 vPos; void main() { vPos = (modelMatrix * vec4(position, 1.0)).xy + (modelMatrix * vec4(position, 1.0)).zz * vec2(0.3, 0.8); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",FC=`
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
}`,OC="varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",kC=`
varying vec2 vUv;
uniform float uTime;
uniform float uPower;
uniform vec3 uColor;
void main() {
  float x = vUv.x * 9.0 + (1.0 - vUv.y) * 0.9;
  float beam = 0.5 + 0.5 * sin(x * 2.0 + uTime * 0.23) * sin(x * 3.7 - uTime * 0.31);
  float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
  gl_FragColor = vec4(uColor * beam * beam * edge * pow(vUv.y, 1.4) * uPower, 1.0);
}`;function zC(n,e,t){const i=Ls(90),r={uTime:{value:0},uPower:{value:1},uColor:{value:new $e(16769188)}},s={uTime:{value:0},uPower:{value:1},uColor:{value:new $e(16767392)}},o={transparent:!0,depthWrite:!1,blending:Zi,side:hn},a=new Fn({uniforms:r,vertexShader:UC,fragmentShader:FC,...o}),l=new Fn({uniforms:s,vertexShader:OC,fragmentShader:kC,...o}),u=WR(n),c=new En(5.5,2.3,60,24).rotateX(-Math.PI/2),h=c.attributes.position,d=(ve,Z)=>.04*Math.sin(ve*2.3+1)*Math.cos(Z*2)+Math.max(0,-Z)*.12+.03*Math.sin(ve*5+Z*7);for(let ve=0;ve<h.count;ve+=1)h.setY(ve,d(h.getX(ve),h.getZ(ve)));c.computeVertexNormals();const p=new it(c,new Mt({map:u,bumpMap:u,bumpScale:2,roughness:.92,metalness:.05}));p.position.y=Dt.floor,p.receiveShadow=!0,e.add(p);const m=new it(c,a);m.position.y=Dt.floor+.012,e.add(m);const y=new it(new En(5.6,2.9),a);y.position.set(0,2.92,-1.14),e.add(y);const v=new bg(new tn(1,8,6),new Mt({color:16777215,roughness:.22,metalness:.35,map:t.metal}),260),f=new vt,g=new $e,x=[13212229,10246712,4161400,14208952,5982773,8072998];for(let ve=0;ve<260;ve+=1){const Z=(i()-.5)*5.3,ae=(i()-.5)*2.1,te=.018+i()*i()*.055;f.makeScale(te,te,te).setPosition(Z,Dt.floor+d(Z,ae)+te*.5,ae),v.setMatrixAt(ve,f),v.setColorAt(ve,g.setHex(x[Math.floor(i()*x.length)]))}v.castShadow=!0,v.receiveShadow=!0,e.add(v);const S=[],E=new Mt({color:5217414,map:t.metal,bumpMap:t.metal,bumpScale:.6,metalness:.6,roughness:.48}),w=new Mt({color:4098654,map:t.ribs,bumpMap:t.ribs,bumpScale:.7,metalness:.55,roughness:.42,side:hn}),_=(ve,Z,ae,te,le)=>{const we=[],Ze=ae*5.5;for(let ie=0;ie<=90;ie+=1){const pe=ie/90,U=te*(1-pe*.72);we.push(new D(Math.cos(pe*Ze*Math.PI*2)*U,pe*ae,Math.sin(pe*Ze*Math.PI*2)*U))}const Le=new Rt,Qe=new Zt().add(le,new Oo(new ul(we),220,.017,6));Qe.add(t.brass,new tn(.045,12,10),{x:te*.28,y:ae+.02}),Qe.build(Le),Le.position.set(ve,Dt.floor+d(ve,Z)-.02,Z),e.add(Le),S.push({group:Le,phase:i()*6,amount:.05})};_(-2.45,-.55,1.35,.12,t.copper),_(-2.15,-.25,.85,.1,E),_(-2.5,.35,.55,.09,t.copper),_(2.5,-.4,1.5,.12,E),_(2.18,-.62,1,.11,t.copper),_(.72,-.78,.7,.09,E);const M=(ve,Z,ae,te)=>{const le=new Rt;for(let we=0;we<te;we+=1){const Ze=new En(.15,ae*(.75+i()*.4),2,14),Le=Ze.attributes.position,Qe=ae;for(let pe=0;pe<Le.count;pe+=1){const U=(Le.getY(pe)+Qe/2)/Qe;Le.setX(pe,Le.getX(pe)*(1-U*U*.85)),Le.setZ(pe,Le.getZ(pe)+U*U*.34+Math.abs(Le.getX(pe))*.4),Le.setY(pe,Le.getY(pe)+Qe/2)}Ze.computeVertexNormals();const ie=new it(Ze,w);ie.castShadow=!0,ie.rotation.y=we/te*Math.PI*2+i(),le.add(ie)}le.position.set(ve,Dt.floor+d(ve,Z)-.03,Z),e.add(le),S.push({group:le,phase:i()*6,amount:.035})};M(-1.05,-.72,.8,5),M(1.35,-.7,.95,6),M(2.4,.45,.5,5),M(-1.75,-.8,1.1,5);const R=new Rt,T=new Mt({color:15326396,map:t.metal,roughness:.5,metalness:.05}),C=new Zt;C.add(t.brass,new Vt(.42,.42,.11,40).rotateX(Math.PI/2)),C.add(t.brass,new Un(.41,.045,10,44),{z:.05}),C.add(T,new Qr(.375,40),{z:.062}),C.add(t.brass,new Un(.09,.02,8,20),{y:.55}),C.add(t.brass,new Vt(.045,.045,.09,12),{y:.45});for(let ve=0;ve<12;ve+=1){const Z=ve/12*Math.PI*2;C.add(t.iron,new Tn(ve%3===0?.024:.012,.07,.01),{x:Math.sin(Z)*.31,y:Math.cos(Z)*.31,z:.066,rz:-Z})}C.build(R);const L=(ve,Z,ae)=>{const te=new it(new Tn(Z,ve,.012).translate(0,ve/2-.03,0),t.iron);return te.position.z=ae,R.add(te),te},O=L(.3,.02,.078),P=L(.2,.03,.072);R.position.set(-.42,Dt.floor+.3,-.52),R.rotation.set(-.28,.32,.36),e.add(R);const N=new Zt;N.add(t.oldBrass,qr(18,.26,.05,5),{x:.42,y:Dt.floor+.1,z:.12,rx:-1.2,rz:.4}),N.add(t.copper,qr(12,.17,.05,0),{x:-1.15,y:Dt.floor+.05,z:.5,rx:-1.45,ry:.2}),N.build(e);const F=new En(5.6,2.4,40,14).rotateX(-Math.PI/2),B=new it(F,new zo({color:11131087,roughness:.08,metalness:.1,transparent:!0,opacity:.36,side:hn,depthWrite:!1}));B.position.y=Dt.surface,e.add(B);const G=F.attributes.position;for(const[ve,Z]of[[-.7,1],[.1,.9],[.7,.8]]){const ae=new it(new En(5.4,2.8),l);ae.position.set(0,Dt.floor+1.42,ve),ae.scale.x=Z,e.add(ae)}const H=96,W=new bg(new tn(1,12,10),new zo({color:14677744,roughness:.04,metalness:0,transparent:!0,opacity:.42,clearcoat:1}),H);W.frustumCulled=!1,e.add(W);const X=Array.from({length:H},()=>({x:0,y:99,z:0,r:.02,s:0}));let j=0,_e=0;const Y=(ve,Z,ae)=>{const te=X[j];j=(j+1)%H,te.x=ve+(i()-.5)*.08,te.y=Z,te.z=ae,te.r=.014+i()*.03,te.s=i()*6},ce=new Zt,Se=new ul([new D(1.05,1.45,-1),new D(1.05,1.72,-.95),new D(1.02,1.78,-.7),new D(1,1.9,-.55)]);ce.add(t.copper,new Oo(Se,20,.045,10)),ce.add(t.brass,new Un(.055,.018,8,18),{x:1,y:1.9,z:-.55,rx:-.9}),ce.build(e);const ge=new Ts({color:16773324,map:Sl(n),transparent:!0,opacity:0,depthWrite:!1,blending:Zi}),fe=[0,1].map(ve=>{const Z=ge.clone();Z.map=null;const ae=new it(new Am(.94,1,64),Z);return ae.visible=!1,e.add(ae),{mesh:ae,material:Z,age:9,late:ve*.12}});let Oe=0,be=0,xe=0,Ye=0;return{puff(ve,Z){for(let ae=0;ae<Z;ae+=1)Y(ve.x+(i()-.5)*.2,ve.y+.05+i()*.12,ve.z+(i()-.5)*.15)},curtain(){xe=2.6,Ye=0},ripple(ve,Z,ae){for(const te of fe)te.age=-te.late,te.mesh.position.set(ve,Z,ae);for(let te=0;te<9;te+=1)Y(ve+(i()-.5)*.5,Z+(i()-.5)*.4,ae-.25-i()*.5)},update(ve,Z,ae){Oe+=ve,r.uTime.value+=ve*1.1,s.uTime.value+=ve,r.uPower.value=.05+ae*.34,s.uPower.value=.015+ae*.11;for(const te of S)te.group.rotation.z=Math.sin(Oe*.8+te.phase)*te.amount,te.group.rotation.x=Math.sin(Oe*.6+te.phase*2)*te.amount*.6;for(let te=0;te<G.count;te+=1)G.setY(te,Math.sin(G.getX(te)*3+Oe*1.4)*.014+Math.sin(G.getZ(te)*5-Oe*1.1+G.getX(te))*.012);G.needsUpdate=!0,be+=ve*Z,O.rotation.z=-be*.5,P.rotation.z=-be*.5/12-2,_e-=ve*(.15+Z),_e<=0&&(_e=.12+i()*.5,Z>.02&&Y(1,1.95,-.53)),xe>0&&(xe-=ve,Ye-=ve,Ye<=0&&(Ye=n.quality==="low"?.11:.045,Y((i()-.5)*5,Dt.floor+.1,-.5+i()*1.3)));for(let te=0;te<H;te+=1){const le=X[te];le.y<Dt.surface-.03?(le.y+=ve*(.5+le.r*14),f.makeScale(le.r,le.r,le.r).setPosition(le.x+Math.sin(le.y*5+le.s)*.04,le.y,le.z)):f.makeScale(0,0,0),W.setMatrixAt(te,f)}W.instanceMatrix.needsUpdate=!0;for(const te of fe){te.age+=ve;const le=te.age/.75;te.mesh.visible=le>0&&le<1,te.mesh.visible&&(te.mesh.scale.setScalar(.08+Hn(3,le)*.95),te.material.opacity=(1-le)*.75)}}}}const Ev=1.6,BC=Math.PI/7,HC=Math.PI*2*.95;function GC(n){const e=new vm;e.background=new $e(856078);const t=new gm(856078,20,46);e.fog=t,e.environment=jR(n),e.environmentIntensity=.58,n.renderer.toneMappingExposure=1.02;const i=QR(n),r=mC(n,e,i),s=oC(n,e,i),o=rC(n,e,i),a=zC(n,e,i),l=lC(i),u=vC(e,l),c=bC(n,e),h=TC(n,e),d=aC(n,e,i),p=()=>ln[E[Bt]].id==="tumble",m=wC(n,ie=>h.note(ie,p())),y=pC(),v=DC(n),f=[...s.keys.map((ie,pe)=>({kind:"key",index:pe,world:ie.world,radius:.5})),...o.map((ie,pe)=>({kind:"gear",index:pe,world:ie.world,radius:.72})),{kind:"lamp",index:0,world:r.pull,radius:.24}],g=hC(n,f),x=ht.map(()=>.7),S=ht.map(()=>0),E=ht.map(ie=>ie.firstGear),w=ht.map(()=>!0),_=new Set,M=new D,R=new de,T=ht.map(()=>0);let C=0,L=null,O=0,P=!1,N=0,F=0,B=0,G=0,H=0,W=0,X=!1,j=0,_e=0,Y=0,ce=0;o.forEach((ie,pe)=>ie.set(E[pe])),u.reset();let Se=0;const ge=ie=>{Se=4,n.hud.say(ie,Se)},fe=ie=>ie.device==="touch"?"Press":ie.device==="gamepad"?"Right trigger":"Click",Oe=ie=>ie.device==="touch"?"Hold Press":ie.device==="gamepad"?"Hold right trigger":"Hold click or F",be=(ie,pe)=>{t.near=v.distance()+3,t.far=v.distance()+22;for(let U=0;U<ht.length;U+=1){const dt=ln[E[U]];x[U]=Math.max(0,x[U]-ie/ht[U].lasts*dt.thirst);const Ke=x[U]>.93?1.12:1;S[U]+=(dv(x[U])*Ke-S[U])*Math.min(1,ie*4);const Je=S[U]>.04;if(Je!==w[U]&&(w[U]=Je,pe===1)){if(m.play(Je?"wake":"stop",U-Bt),Je)for(const ye of u.swimmers)ye.shoal===U&&a.puff(ye.at,U===0?1:3);Je||ge(`${ht[U].fish.replace("the","The")} have run down.`)}o[U].update(ie,S[U]*dt.pace*ie*1.1*(U===Bt?-1:1))}s.update(ie,x,S,m.barrel()),a.update(ie,S[Bt],r.level),r.update(ie),u.update(ie,S,E),_e=Math.max(0,_e-ie*1.1),l.setGlow(Math.max(1-r.level,n.reducedMotion?0:_e)),m.update(ie,{drives:S,fast:ln[E[Bt]].id==="quick",backward:p(),level:pe,close:P,dark:!r.lit}),d.update(ie,r.level),h.update(ie)},xe=(ie,pe)=>{const U=x[ie];if(U>=1)return;const dt=pe/kR;x[ie]=Math.min(1,U+dt);const Ke=HC*pe*(1.15-U*.4);s.keys[ie].wind(Ke),F+=Ke/(Math.PI*2),W+=pe,C-=Ke,C<=0&&(C+=BC,m.click(x[ie],ie-Bt),h.burst(s.keys[ie].world,2,.14)),x[ie]>=1&&(m.play("full",ie-Bt),s.keys[ie].full(),h.burst(s.keys[ie].world,26,s.keys[ie].rim),v.nudge(.6),g.press())},Ye=ie=>{o[ie].swap(),E[ie]=o[ie].gear,B+=1,T[ie]=.32,c.show(ie),m.play("swap",ie-Bt)},ve=()=>{M.x=Ni(g.touch.x,Yn.left+.35,Yn.right-.35),M.y=Ni(g.touch.y,Yn.low+.4,Yn.high-.3),a.ripple(M.x,M.y,Yn.z+.02),M.z=.9,u.scatter(M,1);for(const ie of u.swimmers)ie.fright>.6&&a.puff(ie.at,1);_e=1,G+=1,m.play("glass",Ni(M.x/1.4,-1,1)),d.startle(),v.nudge(1)},Z=ie=>{const pe=Math.floor(ie%60);return`${Math.floor(ie/60)}:${pe<10?"0":""}${pe}`},ae=()=>{X=!0,L=null,r.lit=!1,m.play("goodnight"),g.clear(),n.end({won:!0,title:"Lamp out",reason:"The aquarium ticks on in the dark.",results:[{label:"Evening",value:Z(N)},{label:"Longest tune",value:Z(ce)},{label:"Key turns",value:String(Math.round(F))},{label:"Gear swaps",value:String(B)},{label:"Glass taps",value:String(G)}]})},te=ie=>{const pe=L??g.on;if(pe.kind==="key"){const U=x[pe.index]>=1;return{title:ht[pe.index].spring,hint:U?"Fully wound":L?"Winding":`${Oe(ie)} to wind`,fill:x[pe.index],tone:x[pe.index]<.22?"#ff8a5c":"#ffc65a"}}if(pe.kind==="gear"){const U=ln[E[pe.index]];return{title:`${U.name}: ${U.does}`,hint:`${fe(ie)} to swap for ${ht[pe.index].fish}`,fill:null,tone:"#ffc65a"}}return pe.kind==="lamp"?{title:"Lamp chain",hint:L?"Keep holding to turn in":`${fe(ie)} for ${r.lit?"dark":"light"}, hold to turn in`,fill:L?O/Ev:null,tone:"#ffc65a"}:pe.kind==="glass"&&G<3?{title:`${fe(ie)} to tap the glass`,hint:"",fill:null,tone:"#ffc65a"}:{title:"",hint:"",fill:null,tone:"#ffc65a"}},le=()=>({tension:x,drives:S,gears:E,wound:W,swaps:B,taps:G,inStep:H,lit:r.lit}),we=()=>{if(S[Bt]<.04)return"Stopped";if(S[Bt]<.85)return x[Bt]<.42?"Slowing":"Starting";const ie=ln[E[Bt]].id;return ie==="quick"?"Quick":ie==="tumble"?"Backward":"Steady"},Ze=()=>{n.hud.objective(y.line(le())),ht.forEach((pe,U)=>n.hud.meter(pe.id,pe.spring,x[U]));const ie=ht.reduce((pe,U,dt)=>S[dt]>.04?pe+U.count:pe,0);n.hud.counter("music","Music",we()),n.hud.counter("fish","Swimming",`${ie} of ${ht.reduce((pe,U)=>pe+U.count,0)}`)};let Le=null,Qe="";return{scene:e,camera:v.camera,start(){x[0]=0,x[1]=.15,x[2]=0,ht.forEach((ie,pe)=>{E[pe]=ie.firstGear,o[pe].set(ie.firstGear),S[pe]=dv(x[pe]),w[pe]=x[pe]>0}),u.reset(),_.clear(),T.fill(0),L=null,O=0,P=!1,Se=0,N=0,F=0,B=0,G=0,W=0,H=0,j=0,_e=0,Y=0,ce=0,X=!1,y.reset(),c.clear(),h.clear(),r.lit=!0,g.reset(Bt),Ze()},update(ie,pe){N+=ie,Se=Math.max(0,Se-ie);const U=n.hud.layout();if(pe.pressed("use")&&(P=!P,m.play("lean"),P&&!L&&g.on.kind==="key"&&U.shape!=="upright"&&g.toGlass()),pe.pressed("jump")&&!L&&(g.hop(v.camera),m.play("hop")),v.update(ie,U,P?"close":"desk",g.x,g.y),g.update(ie,pe,v.camera,U,L!==null),pe.pressed("primary")){g.press();const Je=g.on;Je.kind==="key"?(L=Je,C=0,x[Je.index]>=1&&(m.play("wood",Je.index-Bt),s.keys[Je.index].knock(),h.burst(Je.world,4,.2))):Je.kind==="gear"?Ye(Je.index):Je.kind==="glass"?ve():Je.kind==="lamp"?(L=Je,O=0,r.lit=!r.lit,r.tug(),m.play(r.lit?"lampOn":"lampOff")):m.play("wood")}if(pe.pressed("secondary")&&(g.press(),ve()),L&&(g.slipped||!pe.held("primary"))&&(L=null),(L==null?void 0:L.kind)==="key"&&xe(L.index,ie),(L==null?void 0:L.kind)==="lamp"&&(O+=ie,O>=Ev)){be(ie,1),ae();return}o.forEach((Je,ye)=>{T[ye]<=0||(T[ye]-=ie,!(T[ye]>0)&&(m.play("seat",ye-Bt),M.copy(Je.world),M.z+=.15,h.burst(M,18,ln[E[ye]].radius),v.nudge(.4)))}),be(ie,1);const dt=L??g.on;c.update(ie,u,E,dt.kind==="key"||dt.kind==="gear"?dt.index:-1),Y=S[Bt]>.04?Y+ie:0,ce=Math.max(ce,Y),E.forEach((Je,ye)=>{S[ye]>.3&&_.add(`${ye}-${Je}`)}),j=Math.max(j,_.size/(ht.length*ln.length));const Ke=u.inStep();Ke>H&&(m.play("step"),E.forEach((Je,ye)=>{S[ye]>.05&&E.some((_t,Be)=>Be!==ye&&_t===Je&&S[Be]>.05)&&c.show(ye)}),Ke===ht.length&&a.curtain(),ge(Ke===ht.length?"All three shoals fall into step.":"Two shoals share a gear and fall into step.")),H=Ke,y.update(le())&&m.play("done"),Ze(),g.draw(n.hud.layout(),te(pe),Se>0)},idle(ie){for(let pe=0;pe<x.length;pe+=1)x[pe]=Math.max(x[pe],X?.3:.6);X||(r.lit=!0),g.clear(),c.clear(),P=!1,v.update(ie,n.hud.layout(),"title",0,0),be(ie,X?.6:.45)},snapshot(){return{score:0,progress:j,health:1,stats:{spratSpring:x[0],mainSpring:x[1],lanternSpring:x[2],spratGear:E[0],mainGear:E[1],lanternGear:E[2],swimsSeen:_.size,ideasTried:y.done,inStep:H,keyTurns:Math.round(F*10)/10,gearsSwapped:B,taps:G,lampLit:r.lit?1:0,close:P?1:0}}},resize(){v.snap()},render(ie){if(n.quality==="low"){ie.render(e,v.camera);return}ie.getDrawingBufferSize(R);const pe=`${R.x}x${R.y}`;if(!Le){const U=new zn(R.x,R.y,{type:kn,samples:4});Le=new DR(ie,U),Le.setPixelRatio(1),Le.addPass(new FR(e,v.camera)),Le.addPass(new Bo(new de(R.x/2,R.y/2),.2,.5,1.4)),Le.addPass(new UR),Qe=""}pe!==Qe&&(Qe=pe,Le.setSize(R.x,R.y)),Le.render()}}}const VC={title:"Clockwork Aquarium",tagline:"A wind-up toy for a quiet desk",briefing:"Wind the three keys and the brass fish swim. Swap the gears behind the glass to change how they go. Tap the glass and they scatter. There is no hurry.",theme:{accent:"#e0a63f",ink:"#fff2d0",surface:"#1c130b"},actions:{primary:"Press",secondary:"Tap",jump:"Next",use:"Lean in"},setup:GC},WC=["primary","secondary","jump","dash","use"],Tv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Av={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Tu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},XC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},dh=56,YC=.16;class qC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,dh);this.stickVector={x:s/a*(l/dh),y:-o/a*(l/dh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)Tu[m]&&a.add(Tu[m]);for(const m of this.tapped)Tu[m]&&a.add(Tu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const y=E=>Math.abs(m.axes[E]??0)>YC?m.axes[E]:0,v=y(0),f=y(1),g=y(2),x=y(3);let S=v!==0||f!==0||g!==0||x!==0;i+=v,r-=f,s+=g*2.6*e,o-=x*1.8*e;for(const[E,w]of Object.entries(XC))(d=m.buttons[Number(E)])!=null&&d.pressed&&(a.add(w),S=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const $C=[],ph={items:$C},bv=ph==null?void 0:ph.items,Dm=(Array.isArray(bv)?bv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),KC=new Set(Dm.map(n=>n.id)),Rv=Dm.some(n=>n.kind==="coin"),Au={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},ZC={low:1,medium:1.5,high:2},JC={low:1e6,medium:16e5,high:16e5},ip=new Set,In=n=>(n&&ip.size<4e3&&ip.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...ip],writable:!1,configurable:!1});function Fe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function QC(n,e){var Re;await vM();let t={...Au},i={},r=0;try{const z=JSON.parse(_n.loadSaved()||"{}");if(z&&typeof z=="object"){const Q=z.settings||{};t={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):Au.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):Au.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:Au.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>_n.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Fe("canvas",{id:"toki-view",tabindex:0}),c=Fe("canvas",{id:"toki-hud-canvas"}),h=Fe("div",{class:"toki-objective"}),d=Fe("div",{class:"toki-meters"}),p=Fe("div",{class:"toki-counters"}),m=Fe("div",{class:"toki-say",role:"status"}),y=Fe("div",{class:"toki-crosshair",hidden:!0}),v=Fe("div",{class:"toki-say-room"},[m]),f=Fe("div",{id:"toki-hud"},[h,d,p,v,y]),g=Fe("div",{class:"toki-safe"}),x=Fe("div",{class:"toki-stick",hidden:!0},[Fe("div",{class:"toki-knob"})]),S=Fe("div",{class:"toki-touch-buttons",hidden:!0}),E=Fe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>ie()}),w=Fe("div",{id:"toki-screen",hidden:!0}),_=Fe("div",{id:"toki-shell"},[u,c,f,x,S,E,w,g]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const M=new RR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=Xx,M.toneMapping=Yc,M.info.autoReset=!1;let R=1,T=0,C=!1;const L=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(JC[t.quality]/z),he=Math.min(window.devicePixelRatio||1,ZC[t.quality],Q)*R;Math.abs(he-M.getPixelRatio())>.01&&M.setPixelRatio(he)};L();const O=new AudioContext,P=O.createGain(),N=O.createAnalyser();N.fftSize=512,P.gain.value=t.volume,P.connect(N),N.connect(O.destination);const F=new Float32Array(N.fftSize);let B=0;const G=new Map,H=new Map;let W=0,X=null,j=!1;const _e=[],Y=()=>{const z=_.getBoundingClientRect(),Q=e.clientWidth||1,he=e.clientHeight||1,q=fi=>{const Si=fi.getBoundingClientRect();return Si.width<1||Si.height<1?null:Object.freeze({left:Math.floor(Si.left-z.left),top:Math.floor(Si.top-z.top),right:Math.ceil(Si.right-z.left),bottom:Math.ceil(Si.bottom-z.top)})},Me=window.getComputedStyle(g),Ge=fi=>Math.max(0,Math.round(parseFloat(fi)||0)),Ae=Object.freeze({top:Ge(Me.paddingTop),right:Ge(Me.paddingRight),bottom:Ge(Me.paddingBottom),left:Ge(Me.paddingLeft)}),rt=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Et=q(h),Pt=q(d),Yt=q(p),Cn=q(v),jn=q(S),er=q(E);let Bi=Ae.left,qt=Ae.top,ei=Q-Ae.right,Mi=he-Ae.bottom;for(const fi of[Et,er,Yt,Pt,Cn])fi&&(fi.top+fi.bottom<he?qt=Math.max(qt,fi.bottom):Mi=Math.min(Mi,fi.top));return jn&&jn.top<Mi&&jn.bottom>qt&&((jn.left-Bi)*(Mi-qt)>=(ei-Bi)*(jn.top-qt)?ei=Math.min(ei,jn.left):Mi=jn.top),ei=Math.max(Bi,ei),Mi=Math.max(qt,Mi),Object.freeze({width:Q,height:he,shape:rt==="upright"||rt==="short"?rt:"wide",touch:!E.hidden,inset:Ae,objective:Et,meters:Pt,counters:Yt,say:Cn,actions:jn,pause:er,free:Object.freeze({left:Bi,top:qt,right:ei,bottom:Mi})})},ce={layout(){return X??(X=Y())},onLayout(z){typeof z=="function"&&_e.length<8&&_e.push(z)},objective(z){h.textContent!==z&&(X=null),h.textContent=In(z),h.hidden=!z},meter(z,Q,he){let q=G.get(z);if(he===null){q==null||q.row.remove(),G.delete(z),X=null;return}if(!q){X=null;const Me=Fe("div",{class:"toki-meter-fill"}),Ge=Fe("div",{class:"toki-meter"},[Fe("span",{text:In(Q)}),Fe("div",{class:"toki-meter-track"},[Me])]);d.append(Ge),q={row:Ge,fill:Me},G.set(z,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(z,Q,he){let q=H.get(z);if(he===null){q==null||q.row.remove(),H.delete(z),X=null;return}if(!q){X=null;const Me=Fe("strong"),Ge=Fe("div",{class:"toki-counter"},[Fe("span",{text:In(Q)}),Me]);p.append(Ge),q={row:Ge,value:Me},H.set(z,q)}q.value.textContent!==he&&((q.value.textContent||"").length!==he.length&&(X=null),q.value.textContent=In(he))},say(z,Q=4){m.textContent=In(z),m.hidden=!z,X=null,window.clearTimeout(W),z&&(W=window.setTimeout(()=>{m.hidden=!0,X=null},Q*1e3))},crosshair(z){y.hidden=!z},canvas:c},Se=()=>{var z;ce.objective("");for(const Q of[...G.keys()])ce.meter(Q,"",null);for(const Q of[...H.keys()])ce.counter(Q,"",null);ce.say(""),ce.crosshair(!1),(z=c.getContext("2d"))==null||z.clearRect(0,0,c.width,c.height)};let ge=a?"preview":"title",fe=!1,Oe={title:"",reason:"",results:[],newBest:!1};const be=(z,Q)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,Q):"",xe={renderer:M,audio:{ctx:O,out:P},hud:ce,owns:z=>KC.has(z)&&_n.owns(z),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(z,Q){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(z))),he.height=Math.max(1,Math.min(4096,Math.floor(Q))),he},end(z){if(ge!=="playing")return;ge="ended",fe=!!(z!=null&&z.won),ve.releaseAll(),te();const Q=Math.max(0,Math.floor(le.snapshot().score||0)),he=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(Me=>({label:be(Me==null?void 0:Me.label,24),value:be(Me==null?void 0:Me.value,24)})).filter(Me=>Me.label&&Me.value),q=Q>r;q&&(r=Q,s()),Oe={title:be(z==null?void 0:z.title,40),reason:be(z==null?void 0:z.reason,160),results:he,newBest:q},_n.gameOver(Q,fe),me("ended")},store:{get:z=>i[z],set(z,Q){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);_n.setOwnedForPreview(z),f.hidden=!0;const Q=new vm;Q.background=new $e(1645345),Q.add(new Ry(14673663,2105898,1.1));const he=new ep(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,Q.add(he);const q=new ep(10467327,1.2);q.position.set(-4,2,-3),Q.add(q);const Me=new it(new Qr(1.6,48),new Mt({color:2369070,roughness:.9}));Me.rotation.x=-Math.PI/2,Me.receiveShadow=!0,Q.add(Me);const Ge=n.preview?n.preview(xe,z):new Rt,Ae=new ns().setFromObject(Ge),rt=Ae.getSize(new D),Et=Ae.getCenter(new D),Pt=1.5/Math.max(rt.x,rt.y,rt.z,.001),Yt=new Rt;Ge.position.sub(Et),Yt.add(Ge),Yt.scale.setScalar(Pt),Yt.position.y=rt.y*Pt/2+.02,Q.add(Yt);const Cn=new Xn(38,1,.1,50);Cn.position.set(2.1,1.5,2.6),Cn.lookAt(0,.7,0);const jn=()=>{const qt=e.clientWidth||1,ei=e.clientHeight||1;M.setSize(qt,ei,!1),Cn.aspect=qt/ei,Cn.updateProjectionMatrix()};new ResizeObserver(jn).observe(e),jn();let er=0;const Bi=qt=>{l||(Yt.rotation.y=qt*6e-4),M.info.reset(),M.render(Q,Cn),er+=1,_n.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:er,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:Cu,audioPeak:0,camera:[Cn.position.x,Cn.position.y,Cn.position.z],yaw:0,pitch:0,device:"keyboard"}),er===3&&_n.ready(),window.requestAnimationFrame(Bi)};window.requestAnimationFrame(Bi);return}const Ye=WC.filter(z=>typeof n.actions[z]=="string"),ve=new qC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ge==="playing"?ie():ge==="paused"&&Ke==="pause"&&pe()},onTouch:()=>{Je=!0,ye()},onStick:z=>{x.hidden=!z,z&&(x.style.left=`${z.x}px`,x.style.top=`${z.y}px`,x.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of Ye){const Q=Fe("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:In(n.actions[z])}),he=q=>Me=>{Me.preventDefault(),ve.setTouchAction(z,q)};Q.addEventListener("pointerdown",he(!0));for(const q of["pointerup","pointercancel","pointerleave"])Q.addEventListener(q,he(!1));S.append(Q)}let Z=!1;const ae=()=>{var z;if(ve.device==="keyboard")try{const Q=u.requestPointerLock();(z=Q==null?void 0:Q.catch)==null||z.call(Q,()=>{})}catch{}},te=()=>{document.pointerLockElement&&document.exitPointerLock(),Z=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Z=!0:Z&&ge==="playing"&&(Z=!1,ie())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ge==="playing"&&ie()}),u.addEventListener("pointerdown",z=>{window.focus(),ge==="playing"&&z.pointerType==="mouse"&&ae()});const le=n.setup(xe),we={};for(const z of n.options||[])we[z.id]=((Re=z.choices[0])==null?void 0:Re.id)??"";let Ze=0,Le=0;const Qe=()=>{Se(),ve.releaseAll(),le.start({...we}),Ze=0,Le=0,B=0,ge="playing",me(null),O.resume(),_n.gameplayStart(),ae(),C=!1,T=0},ie=()=>{ge==="playing"&&(ge="paused",ve.releaseAll(),te(),O.suspend(),me("pause"))},pe=()=>{ge==="paused"&&(ge="playing",me(null),O.resume(),ae())},U=()=>{Se(),ge="title",O.resume(),me("title")};_n.onPause(()=>ie()),_n.onContinue(()=>{ge!=="ended"||fe||!Rv||!le.resume||(ve.releaseAll(),le.resume(),ge="playing",me(null),O.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||Ke!=="title"&&Ke!=="ended"&&Ke!=="pause"||(z.preventDefault(),Ke==="pause"?pe():Qe())});const dt=z=>{var Q;z&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&z.focus({preventScroll:!0})};let Ke=null,Je=!1;function ye(){const z=Je&&Ke===null;S.hidden===z&&(X=null,j=!0),S.hidden=!z,E.hidden=!z}let _t="title";const Be=(z,Q,he,q=!1)=>Fe("button",{id:z,type:"button",class:q?"toki-button toki-primary":"toki-button",text:Q,onclick:he}),je=(z,Q,he,q)=>Fe("div",{class:"toki-field"},[Fe("span",{class:"toki-label",text:z}),Fe("div",{class:"toki-segmented",role:"group","aria-label":z},Q.map(Me=>Fe("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===Me.id),text:Me.label,onclick:()=>{q(Me.id),me(Ke)}})))]),I=(z,Q,he,q,Me,Ge)=>{const Ae=Fe("input",{type:"range",min:Q,max:he,step:q,value:Me,"aria-label":z,oninput:()=>{Ge(Number(Ae.value)),s()}});return Fe("label",{class:"toki-field"},[Fe("span",{class:"toki-label",text:z}),Ae])},A=(z,Q,he)=>{const q=Fe("input",{type:"checkbox","aria-label":z,oninput:()=>{he(q.checked),s()}});return q.checked=Q,Fe("label",{class:"toki-field toki-toggle"},[Fe("span",{class:"toki-label",text:z}),q])},$=()=>Dm.length>0&&_n.hasStore()?Be("toki-store","Store",()=>_n.openStore()):null;function me(z){if(Ke=z,ye(),w.hidden=z===null,w.dataset.screen=z??"",f.hidden=ge!=="playing"&&ge!=="paused",X=null,z===null){w.replaceChildren(),dt(u);return}let Q;if(z==="title")Q=Fe("div",{class:"toki-panel toki-title"},[Fe("h1",{text:In(n.title)}),Fe("p",{class:"toki-tagline",text:In(n.tagline)}),Fe("p",{class:"toki-briefing",text:In(n.briefing)}),...(n.options||[]).map(he=>je(In(he.label),he.choices.map(q=>({id:q.id,label:In(q.label)})),()=>we[he.id],q=>{we[he.id]=q})),Fe("div",{class:"toki-row"},[Be("toki-play","Play",Qe,!0),$(),Be("toki-settings","Settings",()=>{_t="title",me("settings")}),Be("toki-controls","Controls",()=>{_t="title",me("controls")})])]);else if(z==="pause")Q=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Paused"}),Fe("div",{class:"toki-column"},[Be("toki-resume","Resume",pe,!0),$(),Be("toki-settings","Settings",()=>{_t="pause",me("settings")}),Be("toki-controls","Controls",()=>{_t="pause",me("controls")}),Be("toki-restart","Restart",Qe),Be("toki-title","Quit to title",U)])]);else if(z==="ended"){const he=Math.max(0,Math.floor(le.snapshot().score||0)),q=Me=>Me.toLocaleString("en-US");Q=Fe("div",{class:`toki-panel toki-ended ${fe?"toki-won":"toki-lost"}`},[Fe("p",{class:"toki-tagline",text:fe?"Run complete":"Run over"}),Fe("h2",{text:In(Oe.title)||(fe?"You made it":"Not this time")}),Oe.reason?Fe("p",{class:"toki-briefing",text:In(Oe.reason)}):null,Fe("div",{class:"toki-scoreline"},[Fe("div",{class:"toki-score"},[Fe("span",{class:"toki-label",text:"Score"}),Fe("strong",{text:q(he)})]),Fe("div",{class:"toki-score toki-best"},[Fe("span",{class:"toki-label",text:Oe.newBest?"New best":"Best"}),Fe("strong",{text:q(Math.max(r,he))})])]),Oe.results.length?Fe("dl",{class:"toki-results"},Oe.results.flatMap(Me=>[Fe("dt",{text:In(Me.label)}),Fe("dd",{text:In(Me.value)})])):null,Fe("div",{class:"toki-row"},[Be("toki-again","Play again",Qe,!0),!fe&&Rv&&le.resume&&_n.hasContinue()?Be("toki-continue","Continue",()=>_n.offerContinue()):null,$(),Be("toki-title","Title",U)])])}else if(z==="settings")Q=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Settings"}),I("Volume",0,1,.05,t.volume,he=>{t.volume=he,P.gain.value=he}),I("Look sensitivity",.2,3,.1,t.sensitivity,he=>{t.sensitivity=he}),A("Invert look up and down",t.invertY,he=>{t.invertY=he}),je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,he=>{t.quality=he,M.shadowMap.enabled=he!=="low",R=1,C=!1,T=0,L(),s()}),A("Reduce motion",t.reducedMotion,he=>{t.reducedMotion=he}),Fe("div",{class:"toki-row"},[Be("toki-back","Back",()=>me(_t),!0)])]);else{const he=[["Move",Tv[0][1],"Left stick"],["Look",Tv[1][1],"Right stick"],...Ye.map(q=>[n.actions[q],Av[q].keyboard,Av[q].controller]),["Pause","Esc or P","Start"]];Q=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Controls"}),Fe("table",{class:"toki-table"},[Fe("thead",{},[Fe("tr",{},[Fe("th",{text:""}),Fe("th",{text:"Keyboard and mouse"}),Fe("th",{text:"Controller"})])]),Fe("tbody",{},he.map(([q,Me,Ge])=>Fe("tr",{},[Fe("th",{text:q}),Fe("td",{text:Me}),Fe("td",{text:Ge})])))]),Fe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Fe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Fe("div",{class:"toki-row"},[Be("toki-back","Back",()=>me(_t),!0)])])}w.replaceChildren(Q),w.scrollTop=0,dt(Q.querySelector(".toki-primary"))}const ue=()=>{var he;const z=e.clientWidth||1,Q=e.clientHeight||1;L(),M.setSize(z,Q,!1),le.camera.aspect=z/Q,le.camera.updateProjectionMatrix(),c.width=z,c.height=Q,X=null,j=!0,(he=le.resize)==null||he.call(le,z,Q)};new ResizeObserver(ue).observe(e),ue();const Ce=new D,Ie=new D;let re=Cu;const oe=()=>{const z=le.scene,Q={...Cu,environment:z.environment!==null,fog:z.fog!==null,post:typeof le.render=="function"};return z.traverseVisible(he=>{if(he instanceof yl){Q.lights+=1,he.castShadow&&(Q.shadowLights+=1);return}if(!(he instanceof it))return;Q.meshes+=1,he.castShadow&&(Q.casters+=1);const q=Array.isArray(he.material)?he.material[0]:he.material;q&&(q instanceof Mt?(Q.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(Q.textured+=1),(q.bumpMap||q.normalMap)&&(Q.relief+=1),(Q.environment||q.envMap)&&(Q.reflecting+=1)):q instanceof TE||q instanceof EE||q instanceof kg?(Q.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(Q.textured+=1),(q.bumpMap||q.normalMap)&&(Q.relief+=1),!(q instanceof kg)&&q.envMap&&(Q.reflecting+=1)):q instanceof Ts?Q.unlit+=1:Q.custom+=1)}),Q},Te=[];let k=performance.now(),se=0,ne=0;const Ne=z=>{var Et;const Q=(z-k)/1e3;k=z;const he=Math.min(Math.max(Q,0),1/20);if(ne+=1,j){j=!1;const Pt=ce.layout();for(const Yt of _e)Yt(Pt)}ge==="playing"?(ve.beginFrame(he),le.update(he,ve),Ze+=1,Le+=he):(ge==="title"||ge==="ended")&&((Et=le.idle)==null||Et.call(le,he)),M.info.reset(),le.render?le.render(M):M.render(le.scene,le.camera);const q=Q>.25;ge!=="paused"&&!q&&(Te.push(Q),Te.length>90&&Te.shift());const Me=Te.reduce((Pt,Yt)=>Pt+Yt,0)/Math.max(1,Te.length),Ge=Me>0?1/Me:0;if(ne%6===0&&O.state==="running"){N.getFloatTimeDomainData(F);let Pt=0;for(let Yt=0;Yt<F.length;Yt+=1)Pt+=F[Yt]*F[Yt];B=Math.max(B,Math.sqrt(Pt/F.length))}if(q)se=0;else if(ge!=="paused"&&Te.length>=45&&!C){if(T>0)Ge<T*1.1&&(C=!0,R=1,L(),Te.length=0),T=0,se=0;else if(se=Ge<50?se+Q:0,se>1.5&&R>.5){const Pt=R===1;Pt&&(T=Ge),R=Math.max(.5,R*(Pt?.7:.85)),L(),se=0,Te.length=0}}(ne===2||ne%60===0)&&(re=oe());const Ae=le.snapshot();le.camera.getWorldPosition(Ie),le.camera.getWorldDirection(Ce);const rt={phase:ge,score:Math.max(0,Math.floor(Ae.score||0)),progress:Math.min(1,Math.max(0,Ae.progress||0)),health:Math.min(1,Math.max(0,Ae.health??1)),stats:Ae.stats||{},tick:Ze,runSeconds:Le,fps:Ge,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:re,audioPeak:B,camera:[Ie.x,Ie.y,Ie.z],yaw:Math.atan2(Ce.x,Ce.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ce.y))),device:ve.device};_n.report(rt),ne===2&&_n.ready(),window.requestAnimationFrame(Ne)};me("title"),window.requestAnimationFrame(Ne)}function jC(){const n=Ea.useRef(null),e=Ea.useRef(!1);return Ea.useEffect(()=>{e.current||!n.current||(e.current=!0,QC(VC,n.current))},[]),Bv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Wx(document.getElementById("root")).render(Bv.jsx(jC,{}));

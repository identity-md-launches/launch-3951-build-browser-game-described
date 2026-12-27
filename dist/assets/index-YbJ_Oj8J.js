(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var gv={exports:{}},Ec={},vv={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fl=Symbol.for("react.element"),ky=Symbol.for("react.portal"),zy=Symbol.for("react.fragment"),By=Symbol.for("react.strict_mode"),Hy=Symbol.for("react.profiler"),Gy=Symbol.for("react.provider"),Vy=Symbol.for("react.context"),Wy=Symbol.for("react.forward_ref"),Xy=Symbol.for("react.suspense"),Yy=Symbol.for("react.memo"),qy=Symbol.for("react.lazy"),Um=Symbol.iterator;function $y(n){return n===null||typeof n!="object"?null:(n=Um&&n[Um]||n["@@iterator"],typeof n=="function"?n:null)}var _v={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},xv=Object.assign,yv={};function Oo(n,e,t){this.props=n,this.context=e,this.refs=yv,this.updater=t||_v}Oo.prototype.isReactComponent={};Oo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Oo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Sv(){}Sv.prototype=Oo.prototype;function Zd(n,e,t){this.props=n,this.context=e,this.refs=yv,this.updater=t||_v}var Jd=Zd.prototype=new Sv;Jd.constructor=Zd;xv(Jd,Oo.prototype);Jd.isPureReactComponent=!0;var Fm=Array.isArray,Mv=Object.prototype.hasOwnProperty,Qd={current:null},wv={key:!0,ref:!0,__self:!0,__source:!0};function Ev(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Mv.call(e,i)&&!wv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:fl,type:n,key:s,ref:o,props:r,_owner:Qd.current}}function Ky(n,e){return{$$typeof:fl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function jd(n){return typeof n=="object"&&n!==null&&n.$$typeof===fl}function Zy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Om=/\/+/g;function Yc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Zy(""+n.key):e.toString(36)}function Su(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case fl:case ky:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Yc(o,0):i,Fm(r)?(t="",n!=null&&(t=n.replace(Om,"$&/")+"/"),Su(r,e,t,"",function(u){return u})):r!=null&&(jd(r)&&(r=Ky(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Om,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Fm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Yc(s,a);o+=Su(s,e,t,l,r)}else if(l=$y(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Yc(s,a++),o+=Su(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function xl(n,e,t){if(n==null)return n;var i=[],r=0;return Su(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Jy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Bn={current:null},Mu={transition:null},Qy={ReactCurrentDispatcher:Bn,ReactCurrentBatchConfig:Mu,ReactCurrentOwner:Qd};function Tv(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:xl,forEach:function(n,e,t){xl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return xl(n,function(){e++}),e},toArray:function(n){return xl(n,function(e){return e})||[]},only:function(n){if(!jd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};at.Component=Oo;at.Fragment=zy;at.Profiler=Hy;at.PureComponent=Zd;at.StrictMode=By;at.Suspense=Xy;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Qy;at.act=Tv;at.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=xv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Qd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Mv.call(e,l)&&!wv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:fl,type:n.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(n){return n={$$typeof:Vy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Gy,_context:n},n.Consumer=n};at.createElement=Ev;at.createFactory=function(n){var e=Ev.bind(null,n);return e.type=n,e};at.createRef=function(){return{current:null}};at.forwardRef=function(n){return{$$typeof:Wy,render:n}};at.isValidElement=jd;at.lazy=function(n){return{$$typeof:qy,_payload:{_status:-1,_result:n},_init:Jy}};at.memo=function(n,e){return{$$typeof:Yy,type:n,compare:e===void 0?null:e}};at.startTransition=function(n){var e=Mu.transition;Mu.transition={};try{n()}finally{Mu.transition=e}};at.unstable_act=Tv;at.useCallback=function(n,e){return Bn.current.useCallback(n,e)};at.useContext=function(n){return Bn.current.useContext(n)};at.useDebugValue=function(){};at.useDeferredValue=function(n){return Bn.current.useDeferredValue(n)};at.useEffect=function(n,e){return Bn.current.useEffect(n,e)};at.useId=function(){return Bn.current.useId()};at.useImperativeHandle=function(n,e,t){return Bn.current.useImperativeHandle(n,e,t)};at.useInsertionEffect=function(n,e){return Bn.current.useInsertionEffect(n,e)};at.useLayoutEffect=function(n,e){return Bn.current.useLayoutEffect(n,e)};at.useMemo=function(n,e){return Bn.current.useMemo(n,e)};at.useReducer=function(n,e,t){return Bn.current.useReducer(n,e,t)};at.useRef=function(n){return Bn.current.useRef(n)};at.useState=function(n){return Bn.current.useState(n)};at.useSyncExternalStore=function(n,e,t){return Bn.current.useSyncExternalStore(n,e,t)};at.useTransition=function(){return Bn.current.useTransition()};at.version="18.3.1";vv.exports=at;var Ma=vv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jy=Ma,eS=Symbol.for("react.element"),tS=Symbol.for("react.fragment"),nS=Object.prototype.hasOwnProperty,iS=jy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,rS={key:!0,ref:!0,__self:!0,__source:!0};function Av(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)nS.call(e,i)&&!rS.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:eS,type:n,key:s,ref:o,props:r,_owner:iS.current}}Ec.Fragment=tS;Ec.jsx=Av;Ec.jsxs=Av;gv.exports=Ec;var bv=gv.exports;const wu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},sS="arcade-sdk",oS="arcade-host",Rv=2,ah=/^[a-z][a-z0-9-]{1,23}$/,Cv=4096;let Eu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:wu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},km=!1,lh=new Set,uh="",ch=null,wa=!1,fh=null,fa=!1,Tu="",ha=null;function us(n){window.parent!==window&&window.parent.postMessage({ns:sS,v:Rv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==oS||e.v!==Rv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(lh=new Set(e.owned.filter(t=>typeof t=="string"&&ah.test(t))),typeof e.saved=="string"&&e.saved.length<=Cv&&(uh=e.saved),fa=e.store===!0,Tu=typeof e.coin=="string"&&ah.test(e.coin)?e.coin:"",ha==null||ha(),ha=null):e.type==="continue"&&wa&&ch?(wa=!1,ch()):e.type==="pause"&&fh&&fh())});function aS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ha=()=>{window.clearTimeout(t),e()},us({type:"hello"})})}const gn={ready(){km||(km=!0,us({type:"ready"}))},gameplayStart(){wa=!1,us({type:"gameplayStart"})},gameOver(n,e){wa=!e,us({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Eu=n},owns(n){return lh.has(n)},setOwnedForPreview(n){lh=new Set(n.filter(e=>ah.test(e)))},onContinue(n){ch=n},onPause(n){fh=n},hasStore(){return fa},hasContinue(){return fa&&Tu!==""},openStore(){fa&&us({type:"store"})},offerContinue(){fa&&Tu&&wa&&us({type:"store",item:Tu})},loadSaved(){return uh},save(n){n.length>Cv||(uh=n,us({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Eu,stats:{...Eu.stats},camera:[...Eu.camera]}),writable:!1,configurable:!1});var Pv={exports:{}},ai={},Lv={exports:{}},Iv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(V,z){var W=V.length;V.push(z);e:for(;0<W;){var Y=W-1>>>1,ge=V[Y];if(0<r(ge,z))V[Y]=z,V[W]=ge,W=Y;else break e}}function t(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var z=V[0],W=V.pop();if(W!==z){V[0]=W;e:for(var Y=0,ge=V.length,Ne=ge>>>1;Y<Ne;){var j=2*(Y+1)-1,he=V[j],ve=j+1,xe=V[ve];if(0>r(he,W))ve<ge&&0>r(xe,he)?(V[Y]=xe,V[ve]=W,Y=ve):(V[Y]=he,V[j]=W,Y=j);else if(ve<ge&&0>r(xe,W))V[Y]=xe,V[ve]=W,Y=ve;else break e}}return z}function r(V,z){var W=V.sortIndex-z.sortIndex;return W!==0?W:V.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,d=3,p=!1,_=!1,S=!1,g=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(V){for(var z=t(u);z!==null;){if(z.callback===null)i(u);else if(z.startTime<=V)i(u),z.sortIndex=z.expirationTime,e(l,z);else break;z=t(u)}}function w(V){if(S=!1,y(V),!_)if(t(l)!==null)_=!0,G(E);else{var z=t(u);z!==null&&F(w,z.startTime-V)}}function E(V,z){_=!1,S&&(S=!1,f(x),x=-1),p=!0;var W=d;try{for(y(z),h=t(l);h!==null&&(!(h.expirationTime>z)||V&&!C());){var Y=h.callback;if(typeof Y=="function"){h.callback=null,d=h.priorityLevel;var ge=Y(h.expirationTime<=z);z=n.unstable_now(),typeof ge=="function"?h.callback=ge:h===t(l)&&i(l),y(z)}else i(l);h=t(l)}if(h!==null)var Ne=!0;else{var j=t(u);j!==null&&F(w,j.startTime-z),Ne=!1}return Ne}finally{h=null,d=W,p=!1}}var M=!1,m=null,x=-1,R=5,T=-1;function C(){return!(n.unstable_now()-T<R)}function I(){if(m!==null){var V=n.unstable_now();T=V;var z=!0;try{z=m(!0,V)}finally{z?H():(M=!1,m=null)}}else M=!1}var H;if(typeof v=="function")H=function(){v(I)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,D=P.port2;P.port1.onmessage=I,H=function(){D.postMessage(null)}}else H=function(){g(I,0)};function G(V){m=V,M||(M=!0,H())}function F(V,z){x=g(function(){V(n.unstable_now())},z)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(V){V.callback=null},n.unstable_continueExecution=function(){_||p||(_=!0,G(E))},n.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<V?Math.floor(1e3/V):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(V){switch(d){case 1:case 2:case 3:var z=3;break;default:z=d}var W=d;d=z;try{return V()}finally{d=W}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(V,z){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var W=d;d=V;try{return z()}finally{d=W}},n.unstable_scheduleCallback=function(V,z,W){var Y=n.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?Y+W:Y):W=Y,V){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=W+ge,V={id:c++,callback:z,priorityLevel:V,startTime:W,expirationTime:ge,sortIndex:-1},W>Y?(V.sortIndex=W,e(u,V),t(l)===null&&V===t(u)&&(S?(f(x),x=-1):S=!0,F(w,W-Y))):(V.sortIndex=ge,e(l,V),_||p||(_=!0,G(E))),V},n.unstable_shouldYield=C,n.unstable_wrapCallback=function(V){var z=d;return function(){var W=d;d=z;try{return V.apply(this,arguments)}finally{d=W}}}})(Iv);Lv.exports=Iv;var lS=Lv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uS=Ma,oi=lS;function Me(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Nv=new Set,Fa={};function Rs(n,e){So(n,e),So(n+"Capture",e)}function So(n,e){for(Fa[n]=e,n=0;n<e.length;n++)Nv.add(e[n])}var dr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hh=Object.prototype.hasOwnProperty,cS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,zm={},Bm={};function fS(n){return hh.call(Bm,n)?!0:hh.call(zm,n)?!1:cS.test(n)?Bm[n]=!0:(zm[n]=!0,!1)}function hS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function dS(n,e,t,i){if(e===null||typeof e>"u"||hS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Hn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var dn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){dn[n]=new Hn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];dn[e]=new Hn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){dn[n]=new Hn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){dn[n]=new Hn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){dn[n]=new Hn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){dn[n]=new Hn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){dn[n]=new Hn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){dn[n]=new Hn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){dn[n]=new Hn(n,5,!1,n.toLowerCase(),null,!1,!1)});var ep=/[\-:]([a-z])/g;function tp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(ep,tp);dn[e]=new Hn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(ep,tp);dn[e]=new Hn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(ep,tp);dn[e]=new Hn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){dn[n]=new Hn(n,1,!1,n.toLowerCase(),null,!1,!1)});dn.xlinkHref=new Hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){dn[n]=new Hn(n,1,!1,n.toLowerCase(),null,!0,!0)});function np(n,e,t,i){var r=dn.hasOwnProperty(e)?dn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(dS(e,t,r,i)&&(t=null),i||r===null?fS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var xr=uS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,yl=Symbol.for("react.element"),js=Symbol.for("react.portal"),eo=Symbol.for("react.fragment"),ip=Symbol.for("react.strict_mode"),dh=Symbol.for("react.profiler"),Dv=Symbol.for("react.provider"),Uv=Symbol.for("react.context"),rp=Symbol.for("react.forward_ref"),ph=Symbol.for("react.suspense"),mh=Symbol.for("react.suspense_list"),sp=Symbol.for("react.memo"),br=Symbol.for("react.lazy"),Fv=Symbol.for("react.offscreen"),Hm=Symbol.iterator;function Yo(n){return n===null||typeof n!="object"?null:(n=Hm&&n[Hm]||n["@@iterator"],typeof n=="function"?n:null)}var kt=Object.assign,qc;function da(n){if(qc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);qc=e&&e[1]||""}return`
`+qc+n}var $c=!1;function Kc(n,e){if(!n||$c)return"";$c=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{$c=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?da(n):""}function pS(n){switch(n.tag){case 5:return da(n.type);case 16:return da("Lazy");case 13:return da("Suspense");case 19:return da("SuspenseList");case 0:case 2:case 15:return n=Kc(n.type,!1),n;case 11:return n=Kc(n.type.render,!1),n;case 1:return n=Kc(n.type,!0),n;default:return""}}function gh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case eo:return"Fragment";case js:return"Portal";case dh:return"Profiler";case ip:return"StrictMode";case ph:return"Suspense";case mh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Uv:return(n.displayName||"Context")+".Consumer";case Dv:return(n._context.displayName||"Context")+".Provider";case rp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case sp:return e=n.displayName||null,e!==null?e:gh(n.type)||"Memo";case br:e=n._payload,n=n._init;try{return gh(n(e))}catch{}}return null}function mS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return gh(e);case 8:return e===ip?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function qr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ov(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function gS(n){var e=Ov(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Sl(n){n._valueTracker||(n._valueTracker=gS(n))}function kv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Ov(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Vu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function vh(n,e){var t=e.checked;return kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Gm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=qr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function zv(n,e){e=e.checked,e!=null&&np(n,"checked",e,!1)}function _h(n,e){zv(n,e);var t=qr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?xh(n,e.type,t):e.hasOwnProperty("defaultValue")&&xh(n,e.type,qr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Vm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function xh(n,e,t){(e!=="number"||Vu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var pa=Array.isArray;function ho(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+qr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function yh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return kt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Wm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Me(92));if(pa(t)){if(1<t.length)throw Error(Me(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:qr(t)}}function Bv(n,e){var t=qr(e.value),i=qr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Xm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Hv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Sh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Hv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ml,Gv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Ml=Ml||document.createElement("div"),Ml.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ml.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Oa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ea={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},vS=["Webkit","ms","Moz","O"];Object.keys(Ea).forEach(function(n){vS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ea[e]=Ea[n]})});function Vv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ea.hasOwnProperty(n)&&Ea[n]?(""+e).trim():e+"px"}function Wv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Vv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var _S=kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Mh(n,e){if(e){if(_S[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function wh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Eh=null;function op(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Th=null,po=null,mo=null;function Ym(n){if(n=pl(n)){if(typeof Th!="function")throw Error(Me(280));var e=n.stateNode;e&&(e=Cc(e),Th(n.stateNode,n.type,e))}}function Xv(n){po?mo?mo.push(n):mo=[n]:po=n}function Yv(){if(po){var n=po,e=mo;if(mo=po=null,Ym(n),e)for(n=0;n<e.length;n++)Ym(e[n])}}function qv(n,e){return n(e)}function $v(){}var Zc=!1;function Kv(n,e,t){if(Zc)return n(e,t);Zc=!0;try{return qv(n,e,t)}finally{Zc=!1,(po!==null||mo!==null)&&($v(),Yv())}}function ka(n,e){var t=n.stateNode;if(t===null)return null;var i=Cc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Me(231,e,typeof t));return t}var Ah=!1;if(dr)try{var qo={};Object.defineProperty(qo,"passive",{get:function(){Ah=!0}}),window.addEventListener("test",qo,qo),window.removeEventListener("test",qo,qo)}catch{Ah=!1}function xS(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Ta=!1,Wu=null,Xu=!1,bh=null,yS={onError:function(n){Ta=!0,Wu=n}};function SS(n,e,t,i,r,s,o,a,l){Ta=!1,Wu=null,xS.apply(yS,arguments)}function MS(n,e,t,i,r,s,o,a,l){if(SS.apply(this,arguments),Ta){if(Ta){var u=Wu;Ta=!1,Wu=null}else throw Error(Me(198));Xu||(Xu=!0,bh=u)}}function Cs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Zv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function qm(n){if(Cs(n)!==n)throw Error(Me(188))}function wS(n){var e=n.alternate;if(!e){if(e=Cs(n),e===null)throw Error(Me(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return qm(r),n;if(s===i)return qm(r),e;s=s.sibling}throw Error(Me(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Me(189))}}if(t.alternate!==i)throw Error(Me(190))}if(t.tag!==3)throw Error(Me(188));return t.stateNode.current===t?n:e}function Jv(n){return n=wS(n),n!==null?Qv(n):null}function Qv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Qv(n);if(e!==null)return e;n=n.sibling}return null}var jv=oi.unstable_scheduleCallback,$m=oi.unstable_cancelCallback,ES=oi.unstable_shouldYield,TS=oi.unstable_requestPaint,Gt=oi.unstable_now,AS=oi.unstable_getCurrentPriorityLevel,ap=oi.unstable_ImmediatePriority,e_=oi.unstable_UserBlockingPriority,Yu=oi.unstable_NormalPriority,bS=oi.unstable_LowPriority,t_=oi.unstable_IdlePriority,Tc=null,qi=null;function RS(n){if(qi&&typeof qi.onCommitFiberRoot=="function")try{qi.onCommitFiberRoot(Tc,n,void 0,(n.current.flags&128)===128)}catch{}}var Ui=Math.clz32?Math.clz32:LS,CS=Math.log,PS=Math.LN2;function LS(n){return n>>>=0,n===0?32:31-(CS(n)/PS|0)|0}var wl=64,El=4194304;function ma(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function qu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ma(a):(s&=o,s!==0&&(i=ma(s)))}else o=t&~r,o!==0?i=ma(o):s!==0&&(i=ma(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ui(e),r=1<<t,i|=n[t],e&=~r;return i}function IS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function NS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ui(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=IS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Rh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function n_(){var n=wl;return wl<<=1,!(wl&4194240)&&(wl=64),n}function Jc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function hl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ui(e),n[e]=t}function DS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ui(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function lp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ui(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var yt=0;function i_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var r_,up,s_,o_,a_,Ch=!1,Tl=[],Or=null,kr=null,zr=null,za=new Map,Ba=new Map,Pr=[],US="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Km(n,e){switch(n){case"focusin":case"focusout":Or=null;break;case"dragenter":case"dragleave":kr=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":za.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ba.delete(e.pointerId)}}function $o(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=pl(e),e!==null&&up(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function FS(n,e,t,i,r){switch(e){case"focusin":return Or=$o(Or,n,e,t,i,r),!0;case"dragenter":return kr=$o(kr,n,e,t,i,r),!0;case"mouseover":return zr=$o(zr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return za.set(s,$o(za.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ba.set(s,$o(Ba.get(s)||null,n,e,t,i,r)),!0}return!1}function l_(n){var e=ds(n.target);if(e!==null){var t=Cs(e);if(t!==null){if(e=t.tag,e===13){if(e=Zv(t),e!==null){n.blockedOn=e,a_(n.priority,function(){s_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Au(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Ph(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Eh=i,t.target.dispatchEvent(i),Eh=null}else return e=pl(t),e!==null&&up(e),n.blockedOn=t,!1;e.shift()}return!0}function Zm(n,e,t){Au(n)&&t.delete(e)}function OS(){Ch=!1,Or!==null&&Au(Or)&&(Or=null),kr!==null&&Au(kr)&&(kr=null),zr!==null&&Au(zr)&&(zr=null),za.forEach(Zm),Ba.forEach(Zm)}function Ko(n,e){n.blockedOn===e&&(n.blockedOn=null,Ch||(Ch=!0,oi.unstable_scheduleCallback(oi.unstable_NormalPriority,OS)))}function Ha(n){function e(r){return Ko(r,n)}if(0<Tl.length){Ko(Tl[0],n);for(var t=1;t<Tl.length;t++){var i=Tl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Or!==null&&Ko(Or,n),kr!==null&&Ko(kr,n),zr!==null&&Ko(zr,n),za.forEach(e),Ba.forEach(e),t=0;t<Pr.length;t++)i=Pr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Pr.length&&(t=Pr[0],t.blockedOn===null);)l_(t),t.blockedOn===null&&Pr.shift()}var go=xr.ReactCurrentBatchConfig,$u=!0;function kS(n,e,t,i){var r=yt,s=go.transition;go.transition=null;try{yt=1,cp(n,e,t,i)}finally{yt=r,go.transition=s}}function zS(n,e,t,i){var r=yt,s=go.transition;go.transition=null;try{yt=4,cp(n,e,t,i)}finally{yt=r,go.transition=s}}function cp(n,e,t,i){if($u){var r=Ph(n,e,t,i);if(r===null)lf(n,e,i,Ku,t),Km(n,i);else if(FS(r,n,e,t,i))i.stopPropagation();else if(Km(n,i),e&4&&-1<US.indexOf(n)){for(;r!==null;){var s=pl(r);if(s!==null&&r_(s),s=Ph(n,e,t,i),s===null&&lf(n,e,i,Ku,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else lf(n,e,i,null,t)}}var Ku=null;function Ph(n,e,t,i){if(Ku=null,n=op(i),n=ds(n),n!==null)if(e=Cs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Zv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Ku=n,null}function u_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(AS()){case ap:return 1;case e_:return 4;case Yu:case bS:return 16;case t_:return 536870912;default:return 16}default:return 16}}var Nr=null,fp=null,bu=null;function c_(){if(bu)return bu;var n,e=fp,t=e.length,i,r="value"in Nr?Nr.value:Nr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return bu=r.slice(n,1<i?1-i:void 0)}function Ru(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Al(){return!0}function Jm(){return!1}function li(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Al:Jm,this.isPropagationStopped=Jm,this}return kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),e}var ko={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hp=li(ko),dl=kt({},ko,{view:0,detail:0}),BS=li(dl),Qc,jc,Zo,Ac=kt({},dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Zo&&(Zo&&n.type==="mousemove"?(Qc=n.screenX-Zo.screenX,jc=n.screenY-Zo.screenY):jc=Qc=0,Zo=n),Qc)},movementY:function(n){return"movementY"in n?n.movementY:jc}}),Qm=li(Ac),HS=kt({},Ac,{dataTransfer:0}),GS=li(HS),VS=kt({},dl,{relatedTarget:0}),ef=li(VS),WS=kt({},ko,{animationName:0,elapsedTime:0,pseudoElement:0}),XS=li(WS),YS=kt({},ko,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),qS=li(YS),$S=kt({},ko,{data:0}),jm=li($S),KS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ZS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},JS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function QS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=JS[n])?!!e[n]:!1}function dp(){return QS}var jS=kt({},dl,{key:function(n){if(n.key){var e=KS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Ru(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?ZS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dp,charCode:function(n){return n.type==="keypress"?Ru(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ru(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),eM=li(jS),tM=kt({},Ac,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),e0=li(tM),nM=kt({},dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dp}),iM=li(nM),rM=kt({},ko,{propertyName:0,elapsedTime:0,pseudoElement:0}),sM=li(rM),oM=kt({},Ac,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),aM=li(oM),lM=[9,13,27,32],pp=dr&&"CompositionEvent"in window,Aa=null;dr&&"documentMode"in document&&(Aa=document.documentMode);var uM=dr&&"TextEvent"in window&&!Aa,f_=dr&&(!pp||Aa&&8<Aa&&11>=Aa),t0=" ",n0=!1;function h_(n,e){switch(n){case"keyup":return lM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function d_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var to=!1;function cM(n,e){switch(n){case"compositionend":return d_(e);case"keypress":return e.which!==32?null:(n0=!0,t0);case"textInput":return n=e.data,n===t0&&n0?null:n;default:return null}}function fM(n,e){if(to)return n==="compositionend"||!pp&&h_(n,e)?(n=c_(),bu=fp=Nr=null,to=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return f_&&e.locale!=="ko"?null:e.data;default:return null}}var hM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function i0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!hM[n.type]:e==="textarea"}function p_(n,e,t,i){Xv(i),e=Zu(e,"onChange"),0<e.length&&(t=new hp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ba=null,Ga=null;function dM(n){T_(n,0)}function bc(n){var e=ro(n);if(kv(e))return n}function pM(n,e){if(n==="change")return e}var m_=!1;if(dr){var tf;if(dr){var nf="oninput"in document;if(!nf){var r0=document.createElement("div");r0.setAttribute("oninput","return;"),nf=typeof r0.oninput=="function"}tf=nf}else tf=!1;m_=tf&&(!document.documentMode||9<document.documentMode)}function s0(){ba&&(ba.detachEvent("onpropertychange",g_),Ga=ba=null)}function g_(n){if(n.propertyName==="value"&&bc(Ga)){var e=[];p_(e,Ga,n,op(n)),Kv(dM,e)}}function mM(n,e,t){n==="focusin"?(s0(),ba=e,Ga=t,ba.attachEvent("onpropertychange",g_)):n==="focusout"&&s0()}function gM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return bc(Ga)}function vM(n,e){if(n==="click")return bc(e)}function _M(n,e){if(n==="input"||n==="change")return bc(e)}function xM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Oi=typeof Object.is=="function"?Object.is:xM;function Va(n,e){if(Oi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!hh.call(e,r)||!Oi(n[r],e[r]))return!1}return!0}function o0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function a0(n,e){var t=o0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=o0(t)}}function v_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?v_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function __(){for(var n=window,e=Vu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Vu(n.document)}return e}function mp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function yM(n){var e=__(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&v_(t.ownerDocument.documentElement,t)){if(i!==null&&mp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=a0(t,s);var o=a0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var SM=dr&&"documentMode"in document&&11>=document.documentMode,no=null,Lh=null,Ra=null,Ih=!1;function l0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ih||no==null||no!==Vu(i)||(i=no,"selectionStart"in i&&mp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ra&&Va(Ra,i)||(Ra=i,i=Zu(Lh,"onSelect"),0<i.length&&(e=new hp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=no)))}function bl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var io={animationend:bl("Animation","AnimationEnd"),animationiteration:bl("Animation","AnimationIteration"),animationstart:bl("Animation","AnimationStart"),transitionend:bl("Transition","TransitionEnd")},rf={},x_={};dr&&(x_=document.createElement("div").style,"AnimationEvent"in window||(delete io.animationend.animation,delete io.animationiteration.animation,delete io.animationstart.animation),"TransitionEvent"in window||delete io.transitionend.transition);function Rc(n){if(rf[n])return rf[n];if(!io[n])return n;var e=io[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in x_)return rf[n]=e[t];return n}var y_=Rc("animationend"),S_=Rc("animationiteration"),M_=Rc("animationstart"),w_=Rc("transitionend"),E_=new Map,u0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qr(n,e){E_.set(n,e),Rs(e,[n])}for(var sf=0;sf<u0.length;sf++){var of=u0[sf],MM=of.toLowerCase(),wM=of[0].toUpperCase()+of.slice(1);Qr(MM,"on"+wM)}Qr(y_,"onAnimationEnd");Qr(S_,"onAnimationIteration");Qr(M_,"onAnimationStart");Qr("dblclick","onDoubleClick");Qr("focusin","onFocus");Qr("focusout","onBlur");Qr(w_,"onTransitionEnd");So("onMouseEnter",["mouseout","mouseover"]);So("onMouseLeave",["mouseout","mouseover"]);So("onPointerEnter",["pointerout","pointerover"]);So("onPointerLeave",["pointerout","pointerover"]);Rs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ga="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),EM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ga));function c0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,MS(i,e,void 0,n),n.currentTarget=null}function T_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;c0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;c0(r,a,u),s=l}}}if(Xu)throw n=bh,Xu=!1,bh=null,n}function bt(n,e){var t=e[Oh];t===void 0&&(t=e[Oh]=new Set);var i=n+"__bubble";t.has(i)||(A_(e,n,2,!1),t.add(i))}function af(n,e,t){var i=0;e&&(i|=4),A_(t,n,i,e)}var Rl="_reactListening"+Math.random().toString(36).slice(2);function Wa(n){if(!n[Rl]){n[Rl]=!0,Nv.forEach(function(t){t!=="selectionchange"&&(EM.has(t)||af(t,!1,n),af(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Rl]||(e[Rl]=!0,af("selectionchange",!1,e))}}function A_(n,e,t,i){switch(u_(e)){case 1:var r=kS;break;case 4:r=zS;break;default:r=cp}t=r.bind(null,e,t,n),r=void 0,!Ah||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function lf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ds(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Kv(function(){var u=s,c=op(t),h=[];e:{var d=E_.get(n);if(d!==void 0){var p=hp,_=n;switch(n){case"keypress":if(Ru(t)===0)break e;case"keydown":case"keyup":p=eM;break;case"focusin":_="focus",p=ef;break;case"focusout":_="blur",p=ef;break;case"beforeblur":case"afterblur":p=ef;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=GS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=iM;break;case y_:case S_:case M_:p=XS;break;case w_:p=sM;break;case"scroll":p=BS;break;case"wheel":p=aM;break;case"copy":case"cut":case"paste":p=qS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=e0}var S=(e&4)!==0,g=!S&&n==="scroll",f=S?d!==null?d+"Capture":null:d;S=[];for(var v=u,y;v!==null;){y=v;var w=y.stateNode;if(y.tag===5&&w!==null&&(y=w,f!==null&&(w=ka(v,f),w!=null&&S.push(Xa(v,w,y)))),g)break;v=v.return}0<S.length&&(d=new p(d,_,null,t,c),h.push({event:d,listeners:S}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==Eh&&(_=t.relatedTarget||t.fromElement)&&(ds(_)||_[pr]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(_=t.relatedTarget||t.toElement,p=u,_=_?ds(_):null,_!==null&&(g=Cs(_),_!==g||_.tag!==5&&_.tag!==6)&&(_=null)):(p=null,_=u),p!==_)){if(S=Qm,w="onMouseLeave",f="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(S=e0,w="onPointerLeave",f="onPointerEnter",v="pointer"),g=p==null?d:ro(p),y=_==null?d:ro(_),d=new S(w,v+"leave",p,t,c),d.target=g,d.relatedTarget=y,w=null,ds(c)===u&&(S=new S(f,v+"enter",_,t,c),S.target=y,S.relatedTarget=g,w=S),g=w,p&&_)t:{for(S=p,f=_,v=0,y=S;y;y=Ls(y))v++;for(y=0,w=f;w;w=Ls(w))y++;for(;0<v-y;)S=Ls(S),v--;for(;0<y-v;)f=Ls(f),y--;for(;v--;){if(S===f||f!==null&&S===f.alternate)break t;S=Ls(S),f=Ls(f)}S=null}else S=null;p!==null&&f0(h,d,p,S,!1),_!==null&&g!==null&&f0(h,g,_,S,!0)}}e:{if(d=u?ro(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var E=pM;else if(i0(d))if(m_)E=_M;else{E=gM;var M=mM}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=vM);if(E&&(E=E(n,u))){p_(h,E,t,c);break e}M&&M(n,d,u),n==="focusout"&&(M=d._wrapperState)&&M.controlled&&d.type==="number"&&xh(d,"number",d.value)}switch(M=u?ro(u):window,n){case"focusin":(i0(M)||M.contentEditable==="true")&&(no=M,Lh=u,Ra=null);break;case"focusout":Ra=Lh=no=null;break;case"mousedown":Ih=!0;break;case"contextmenu":case"mouseup":case"dragend":Ih=!1,l0(h,t,c);break;case"selectionchange":if(SM)break;case"keydown":case"keyup":l0(h,t,c)}var m;if(pp)e:{switch(n){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else to?h_(n,t)&&(x="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(x="onCompositionStart");x&&(f_&&t.locale!=="ko"&&(to||x!=="onCompositionStart"?x==="onCompositionEnd"&&to&&(m=c_()):(Nr=c,fp="value"in Nr?Nr.value:Nr.textContent,to=!0)),M=Zu(u,x),0<M.length&&(x=new jm(x,n,null,t,c),h.push({event:x,listeners:M}),m?x.data=m:(m=d_(t),m!==null&&(x.data=m)))),(m=uM?cM(n,t):fM(n,t))&&(u=Zu(u,"onBeforeInput"),0<u.length&&(c=new jm("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=m))}T_(h,e)})}function Xa(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Zu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ka(n,t),s!=null&&i.unshift(Xa(n,s,r)),s=ka(n,e),s!=null&&i.push(Xa(n,s,r))),n=n.return}return i}function Ls(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function f0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=ka(t,s),l!=null&&o.unshift(Xa(t,l,a))):r||(l=ka(t,s),l!=null&&o.push(Xa(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var TM=/\r\n?/g,AM=/\u0000|\uFFFD/g;function h0(n){return(typeof n=="string"?n:""+n).replace(TM,`
`).replace(AM,"")}function Cl(n,e,t){if(e=h0(e),h0(n)!==e&&t)throw Error(Me(425))}function Ju(){}var Nh=null,Dh=null;function Uh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Fh=typeof setTimeout=="function"?setTimeout:void 0,bM=typeof clearTimeout=="function"?clearTimeout:void 0,d0=typeof Promise=="function"?Promise:void 0,RM=typeof queueMicrotask=="function"?queueMicrotask:typeof d0<"u"?function(n){return d0.resolve(null).then(n).catch(CM)}:Fh;function CM(n){setTimeout(function(){throw n})}function uf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ha(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ha(e)}function Br(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function p0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var zo=Math.random().toString(36).slice(2),Xi="__reactFiber$"+zo,Ya="__reactProps$"+zo,pr="__reactContainer$"+zo,Oh="__reactEvents$"+zo,PM="__reactListeners$"+zo,LM="__reactHandles$"+zo;function ds(n){var e=n[Xi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[pr]||t[Xi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=p0(n);n!==null;){if(t=n[Xi])return t;n=p0(n)}return e}n=t,t=n.parentNode}return null}function pl(n){return n=n[Xi]||n[pr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ro(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Me(33))}function Cc(n){return n[Ya]||null}var kh=[],so=-1;function jr(n){return{current:n}}function Rt(n){0>so||(n.current=kh[so],kh[so]=null,so--)}function Tt(n,e){so++,kh[so]=n.current,n.current=e}var $r={},An=jr($r),Yn=jr(!1),xs=$r;function Mo(n,e){var t=n.type.contextTypes;if(!t)return $r;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function qn(n){return n=n.childContextTypes,n!=null}function Qu(){Rt(Yn),Rt(An)}function m0(n,e,t){if(An.current!==$r)throw Error(Me(168));Tt(An,e),Tt(Yn,t)}function b_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,mS(n)||"Unknown",r));return kt({},t,i)}function ju(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||$r,xs=An.current,Tt(An,n),Tt(Yn,Yn.current),!0}function g0(n,e,t){var i=n.stateNode;if(!i)throw Error(Me(169));t?(n=b_(n,e,xs),i.__reactInternalMemoizedMergedChildContext=n,Rt(Yn),Rt(An),Tt(An,n)):Rt(Yn),Tt(Yn,t)}var or=null,Pc=!1,cf=!1;function R_(n){or===null?or=[n]:or.push(n)}function IM(n){Pc=!0,R_(n)}function es(){if(!cf&&or!==null){cf=!0;var n=0,e=yt;try{var t=or;for(yt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}or=null,Pc=!1}catch(r){throw or!==null&&(or=or.slice(n+1)),jv(ap,es),r}finally{yt=e,cf=!1}}return null}var oo=[],ao=0,ec=null,tc=0,hi=[],di=0,ys=null,ar=1,lr="";function cs(n,e){oo[ao++]=tc,oo[ao++]=ec,ec=n,tc=e}function C_(n,e,t){hi[di++]=ar,hi[di++]=lr,hi[di++]=ys,ys=n;var i=ar;n=lr;var r=32-Ui(i)-1;i&=~(1<<r),t+=1;var s=32-Ui(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ar=1<<32-Ui(e)+r|t<<r|i,lr=s+n}else ar=1<<s|t<<r|i,lr=n}function gp(n){n.return!==null&&(cs(n,1),C_(n,1,0))}function vp(n){for(;n===ec;)ec=oo[--ao],oo[ao]=null,tc=oo[--ao],oo[ao]=null;for(;n===ys;)ys=hi[--di],hi[di]=null,lr=hi[--di],hi[di]=null,ar=hi[--di],hi[di]=null}var ri=null,ii=null,Pt=!1,Ii=null;function P_(n,e){var t=mi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function v0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ri=n,ii=Br(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ri=n,ii=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ys!==null?{id:ar,overflow:lr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=mi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ri=n,ii=null,!0):!1;default:return!1}}function zh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bh(n){if(Pt){var e=ii;if(e){var t=e;if(!v0(n,e)){if(zh(n))throw Error(Me(418));e=Br(t.nextSibling);var i=ri;e&&v0(n,e)?P_(i,t):(n.flags=n.flags&-4097|2,Pt=!1,ri=n)}}else{if(zh(n))throw Error(Me(418));n.flags=n.flags&-4097|2,Pt=!1,ri=n}}}function _0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ri=n}function Pl(n){if(n!==ri)return!1;if(!Pt)return _0(n),Pt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Uh(n.type,n.memoizedProps)),e&&(e=ii)){if(zh(n))throw L_(),Error(Me(418));for(;e;)P_(n,e),e=Br(e.nextSibling)}if(_0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Me(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ii=Br(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ii=null}}else ii=ri?Br(n.stateNode.nextSibling):null;return!0}function L_(){for(var n=ii;n;)n=Br(n.nextSibling)}function wo(){ii=ri=null,Pt=!1}function _p(n){Ii===null?Ii=[n]:Ii.push(n)}var NM=xr.ReactCurrentBatchConfig;function Jo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Me(309));var i=t.stateNode}if(!i)throw Error(Me(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Me(284));if(!t._owner)throw Error(Me(290,n))}return n}function Ll(n,e){throw n=Object.prototype.toString.call(e),Error(Me(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function x0(n){var e=n._init;return e(n._payload)}function I_(n){function e(f,v){if(n){var y=f.deletions;y===null?(f.deletions=[v],f.flags|=16):y.push(v)}}function t(f,v){if(!n)return null;for(;v!==null;)e(f,v),v=v.sibling;return null}function i(f,v){for(f=new Map;v!==null;)v.key!==null?f.set(v.key,v):f.set(v.index,v),v=v.sibling;return f}function r(f,v){return f=Wr(f,v),f.index=0,f.sibling=null,f}function s(f,v,y){return f.index=y,n?(y=f.alternate,y!==null?(y=y.index,y<v?(f.flags|=2,v):y):(f.flags|=2,v)):(f.flags|=1048576,v)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,v,y,w){return v===null||v.tag!==6?(v=vf(y,f.mode,w),v.return=f,v):(v=r(v,y),v.return=f,v)}function l(f,v,y,w){var E=y.type;return E===eo?c(f,v,y.props.children,w,y.key):v!==null&&(v.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===br&&x0(E)===v.type)?(w=r(v,y.props),w.ref=Jo(f,v,y),w.return=f,w):(w=Uu(y.type,y.key,y.props,null,f.mode,w),w.ref=Jo(f,v,y),w.return=f,w)}function u(f,v,y,w){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=_f(y,f.mode,w),v.return=f,v):(v=r(v,y.children||[]),v.return=f,v)}function c(f,v,y,w,E){return v===null||v.tag!==7?(v=vs(y,f.mode,w,E),v.return=f,v):(v=r(v,y),v.return=f,v)}function h(f,v,y){if(typeof v=="string"&&v!==""||typeof v=="number")return v=vf(""+v,f.mode,y),v.return=f,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case yl:return y=Uu(v.type,v.key,v.props,null,f.mode,y),y.ref=Jo(f,null,v),y.return=f,y;case js:return v=_f(v,f.mode,y),v.return=f,v;case br:var w=v._init;return h(f,w(v._payload),y)}if(pa(v)||Yo(v))return v=vs(v,f.mode,y,null),v.return=f,v;Ll(f,v)}return null}function d(f,v,y,w){var E=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:a(f,v,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case yl:return y.key===E?l(f,v,y,w):null;case js:return y.key===E?u(f,v,y,w):null;case br:return E=y._init,d(f,v,E(y._payload),w)}if(pa(y)||Yo(y))return E!==null?null:c(f,v,y,w,null);Ll(f,y)}return null}function p(f,v,y,w,E){if(typeof w=="string"&&w!==""||typeof w=="number")return f=f.get(y)||null,a(v,f,""+w,E);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case yl:return f=f.get(w.key===null?y:w.key)||null,l(v,f,w,E);case js:return f=f.get(w.key===null?y:w.key)||null,u(v,f,w,E);case br:var M=w._init;return p(f,v,y,M(w._payload),E)}if(pa(w)||Yo(w))return f=f.get(y)||null,c(v,f,w,E,null);Ll(v,w)}return null}function _(f,v,y,w){for(var E=null,M=null,m=v,x=v=0,R=null;m!==null&&x<y.length;x++){m.index>x?(R=m,m=null):R=m.sibling;var T=d(f,m,y[x],w);if(T===null){m===null&&(m=R);break}n&&m&&T.alternate===null&&e(f,m),v=s(T,v,x),M===null?E=T:M.sibling=T,M=T,m=R}if(x===y.length)return t(f,m),Pt&&cs(f,x),E;if(m===null){for(;x<y.length;x++)m=h(f,y[x],w),m!==null&&(v=s(m,v,x),M===null?E=m:M.sibling=m,M=m);return Pt&&cs(f,x),E}for(m=i(f,m);x<y.length;x++)R=p(m,f,x,y[x],w),R!==null&&(n&&R.alternate!==null&&m.delete(R.key===null?x:R.key),v=s(R,v,x),M===null?E=R:M.sibling=R,M=R);return n&&m.forEach(function(C){return e(f,C)}),Pt&&cs(f,x),E}function S(f,v,y,w){var E=Yo(y);if(typeof E!="function")throw Error(Me(150));if(y=E.call(y),y==null)throw Error(Me(151));for(var M=E=null,m=v,x=v=0,R=null,T=y.next();m!==null&&!T.done;x++,T=y.next()){m.index>x?(R=m,m=null):R=m.sibling;var C=d(f,m,T.value,w);if(C===null){m===null&&(m=R);break}n&&m&&C.alternate===null&&e(f,m),v=s(C,v,x),M===null?E=C:M.sibling=C,M=C,m=R}if(T.done)return t(f,m),Pt&&cs(f,x),E;if(m===null){for(;!T.done;x++,T=y.next())T=h(f,T.value,w),T!==null&&(v=s(T,v,x),M===null?E=T:M.sibling=T,M=T);return Pt&&cs(f,x),E}for(m=i(f,m);!T.done;x++,T=y.next())T=p(m,f,x,T.value,w),T!==null&&(n&&T.alternate!==null&&m.delete(T.key===null?x:T.key),v=s(T,v,x),M===null?E=T:M.sibling=T,M=T);return n&&m.forEach(function(I){return e(f,I)}),Pt&&cs(f,x),E}function g(f,v,y,w){if(typeof y=="object"&&y!==null&&y.type===eo&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case yl:e:{for(var E=y.key,M=v;M!==null;){if(M.key===E){if(E=y.type,E===eo){if(M.tag===7){t(f,M.sibling),v=r(M,y.props.children),v.return=f,f=v;break e}}else if(M.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===br&&x0(E)===M.type){t(f,M.sibling),v=r(M,y.props),v.ref=Jo(f,M,y),v.return=f,f=v;break e}t(f,M);break}else e(f,M);M=M.sibling}y.type===eo?(v=vs(y.props.children,f.mode,w,y.key),v.return=f,f=v):(w=Uu(y.type,y.key,y.props,null,f.mode,w),w.ref=Jo(f,v,y),w.return=f,f=w)}return o(f);case js:e:{for(M=y.key;v!==null;){if(v.key===M)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){t(f,v.sibling),v=r(v,y.children||[]),v.return=f,f=v;break e}else{t(f,v);break}else e(f,v);v=v.sibling}v=_f(y,f.mode,w),v.return=f,f=v}return o(f);case br:return M=y._init,g(f,v,M(y._payload),w)}if(pa(y))return _(f,v,y,w);if(Yo(y))return S(f,v,y,w);Ll(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,v!==null&&v.tag===6?(t(f,v.sibling),v=r(v,y),v.return=f,f=v):(t(f,v),v=vf(y,f.mode,w),v.return=f,f=v),o(f)):t(f,v)}return g}var Eo=I_(!0),N_=I_(!1),nc=jr(null),ic=null,lo=null,xp=null;function yp(){xp=lo=ic=null}function Sp(n){var e=nc.current;Rt(nc),n._currentValue=e}function Hh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function vo(n,e){ic=n,xp=lo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Wn=!0),n.firstContext=null)}function _i(n){var e=n._currentValue;if(xp!==n)if(n={context:n,memoizedValue:e,next:null},lo===null){if(ic===null)throw Error(Me(308));lo=n,ic.dependencies={lanes:0,firstContext:n}}else lo=lo.next=n;return e}var ps=null;function Mp(n){ps===null?ps=[n]:ps.push(n)}function D_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Mp(e)):(t.next=r.next,r.next=t),e.interleaved=t,mr(n,i)}function mr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Rr=!1;function wp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function U_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Hr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,mr(n,t)}return r=i.interleaved,r===null?(e.next=e,Mp(i)):(e.next=r.next,r.next=e),i.interleaved=e,mr(n,t)}function Cu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,lp(n,t)}}function y0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function rc(n,e,t,i){var r=n.updateQueue;Rr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=n,S=a;switch(d=e,p=t,S.tag){case 1:if(_=S.payload,typeof _=="function"){h=_.call(p,h,d);break e}h=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=S.payload,d=typeof _=="function"?_.call(p,h,d):_,d==null)break e;h=kt({},h,d);break e;case 2:Rr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ms|=o,n.lanes=o,n.memoizedState=h}}function S0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var ml={},$i=jr(ml),qa=jr(ml),$a=jr(ml);function ms(n){if(n===ml)throw Error(Me(174));return n}function Ep(n,e){switch(Tt($a,e),Tt(qa,n),Tt($i,ml),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Sh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Sh(e,n)}Rt($i),Tt($i,e)}function To(){Rt($i),Rt(qa),Rt($a)}function F_(n){ms($a.current);var e=ms($i.current),t=Sh(e,n.type);e!==t&&(Tt(qa,n),Tt($i,t))}function Tp(n){qa.current===n&&(Rt($i),Rt(qa))}var Nt=jr(0);function sc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ff=[];function Ap(){for(var n=0;n<ff.length;n++)ff[n]._workInProgressVersionPrimary=null;ff.length=0}var Pu=xr.ReactCurrentDispatcher,hf=xr.ReactCurrentBatchConfig,Ss=0,Ot=null,Jt=null,sn=null,oc=!1,Ca=!1,Ka=0,DM=0;function vn(){throw Error(Me(321))}function bp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Oi(n[t],e[t]))return!1;return!0}function Rp(n,e,t,i,r,s){if(Ss=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Pu.current=n===null||n.memoizedState===null?kM:zM,n=t(i,r),Ca){s=0;do{if(Ca=!1,Ka=0,25<=s)throw Error(Me(301));s+=1,sn=Jt=null,e.updateQueue=null,Pu.current=BM,n=t(i,r)}while(Ca)}if(Pu.current=ac,e=Jt!==null&&Jt.next!==null,Ss=0,sn=Jt=Ot=null,oc=!1,e)throw Error(Me(300));return n}function Cp(){var n=Ka!==0;return Ka=0,n}function Vi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Ot.memoizedState=sn=n:sn=sn.next=n,sn}function xi(){if(Jt===null){var n=Ot.alternate;n=n!==null?n.memoizedState:null}else n=Jt.next;var e=sn===null?Ot.memoizedState:sn.next;if(e!==null)sn=e,Jt=n;else{if(n===null)throw Error(Me(310));Jt=n,n={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?Ot.memoizedState=sn=n:sn=sn.next=n}return sn}function Za(n,e){return typeof e=="function"?e(n):e}function df(n){var e=xi(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=Jt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Ss&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ot.lanes|=c,Ms|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Oi(i,e.memoizedState)||(Wn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ot.lanes|=s,Ms|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function pf(n){var e=xi(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Oi(s,e.memoizedState)||(Wn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function O_(){}function k_(n,e){var t=Ot,i=xi(),r=e(),s=!Oi(i.memoizedState,r);if(s&&(i.memoizedState=r,Wn=!0),i=i.queue,Pp(H_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||sn!==null&&sn.memoizedState.tag&1){if(t.flags|=2048,Ja(9,B_.bind(null,t,i,r,e),void 0,null),an===null)throw Error(Me(349));Ss&30||z_(t,e,r)}return r}function z_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function B_(n,e,t,i){e.value=t,e.getSnapshot=i,G_(e)&&V_(n)}function H_(n,e,t){return t(function(){G_(e)&&V_(n)})}function G_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Oi(n,t)}catch{return!0}}function V_(n){var e=mr(n,1);e!==null&&Fi(e,n,1,-1)}function M0(n){var e=Vi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:n},e.queue=n,n=n.dispatch=OM.bind(null,Ot,n),[e.memoizedState,n]}function Ja(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function W_(){return xi().memoizedState}function Lu(n,e,t,i){var r=Vi();Ot.flags|=n,r.memoizedState=Ja(1|e,t,void 0,i===void 0?null:i)}function Lc(n,e,t,i){var r=xi();i=i===void 0?null:i;var s=void 0;if(Jt!==null){var o=Jt.memoizedState;if(s=o.destroy,i!==null&&bp(i,o.deps)){r.memoizedState=Ja(e,t,s,i);return}}Ot.flags|=n,r.memoizedState=Ja(1|e,t,s,i)}function w0(n,e){return Lu(8390656,8,n,e)}function Pp(n,e){return Lc(2048,8,n,e)}function X_(n,e){return Lc(4,2,n,e)}function Y_(n,e){return Lc(4,4,n,e)}function q_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function $_(n,e,t){return t=t!=null?t.concat([n]):null,Lc(4,4,q_.bind(null,e,n),t)}function Lp(){}function K_(n,e){var t=xi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&bp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Z_(n,e){var t=xi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&bp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function J_(n,e,t){return Ss&21?(Oi(t,e)||(t=n_(),Ot.lanes|=t,Ms|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Wn=!0),n.memoizedState=t)}function UM(n,e){var t=yt;yt=t!==0&&4>t?t:4,n(!0);var i=hf.transition;hf.transition={};try{n(!1),e()}finally{yt=t,hf.transition=i}}function Q_(){return xi().memoizedState}function FM(n,e,t){var i=Vr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},j_(n))ex(e,t);else if(t=D_(n,e,t,i),t!==null){var r=On();Fi(t,n,i,r),tx(t,e,i)}}function OM(n,e,t){var i=Vr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(j_(n))ex(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Oi(a,o)){var l=e.interleaved;l===null?(r.next=r,Mp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=D_(n,e,r,i),t!==null&&(r=On(),Fi(t,n,i,r),tx(t,e,i))}}function j_(n){var e=n.alternate;return n===Ot||e!==null&&e===Ot}function ex(n,e){Ca=oc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function tx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,lp(n,t)}}var ac={readContext:_i,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},kM={readContext:_i,useCallback:function(n,e){return Vi().memoizedState=[n,e===void 0?null:e],n},useContext:_i,useEffect:w0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Lu(4194308,4,q_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Lu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Lu(4,2,n,e)},useMemo:function(n,e){var t=Vi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Vi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=FM.bind(null,Ot,n),[i.memoizedState,n]},useRef:function(n){var e=Vi();return n={current:n},e.memoizedState=n},useState:M0,useDebugValue:Lp,useDeferredValue:function(n){return Vi().memoizedState=n},useTransition:function(){var n=M0(!1),e=n[0];return n=UM.bind(null,n[1]),Vi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ot,r=Vi();if(Pt){if(t===void 0)throw Error(Me(407));t=t()}else{if(t=e(),an===null)throw Error(Me(349));Ss&30||z_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,w0(H_.bind(null,i,s,n),[n]),i.flags|=2048,Ja(9,B_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Vi(),e=an.identifierPrefix;if(Pt){var t=lr,i=ar;t=(i&~(1<<32-Ui(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ka++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=DM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},zM={readContext:_i,useCallback:K_,useContext:_i,useEffect:Pp,useImperativeHandle:$_,useInsertionEffect:X_,useLayoutEffect:Y_,useMemo:Z_,useReducer:df,useRef:W_,useState:function(){return df(Za)},useDebugValue:Lp,useDeferredValue:function(n){var e=xi();return J_(e,Jt.memoizedState,n)},useTransition:function(){var n=df(Za)[0],e=xi().memoizedState;return[n,e]},useMutableSource:O_,useSyncExternalStore:k_,useId:Q_,unstable_isNewReconciler:!1},BM={readContext:_i,useCallback:K_,useContext:_i,useEffect:Pp,useImperativeHandle:$_,useInsertionEffect:X_,useLayoutEffect:Y_,useMemo:Z_,useReducer:pf,useRef:W_,useState:function(){return pf(Za)},useDebugValue:Lp,useDeferredValue:function(n){var e=xi();return Jt===null?e.memoizedState=n:J_(e,Jt.memoizedState,n)},useTransition:function(){var n=pf(Za)[0],e=xi().memoizedState;return[n,e]},useMutableSource:O_,useSyncExternalStore:k_,useId:Q_,unstable_isNewReconciler:!1};function Pi(n,e){if(n&&n.defaultProps){e=kt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Gh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:kt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Ic={isMounted:function(n){return(n=n._reactInternals)?Cs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=On(),r=Vr(n),s=cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Hr(n,s,r),e!==null&&(Fi(e,n,r,i),Cu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=On(),r=Vr(n),s=cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Hr(n,s,r),e!==null&&(Fi(e,n,r,i),Cu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=On(),i=Vr(n),r=cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Hr(n,r,i),e!==null&&(Fi(e,n,i,t),Cu(e,n,i))}};function E0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Va(t,i)||!Va(r,s):!0}function nx(n,e,t){var i=!1,r=$r,s=e.contextType;return typeof s=="object"&&s!==null?s=_i(s):(r=qn(e)?xs:An.current,i=e.contextTypes,s=(i=i!=null)?Mo(n,r):$r),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ic,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function T0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Ic.enqueueReplaceState(e,e.state,null)}function Vh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},wp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=_i(s):(s=qn(e)?xs:An.current,r.context=Mo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Gh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ic.enqueueReplaceState(r,r.state,null),rc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Ao(n,e){try{var t="",i=e;do t+=pS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function mf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Wh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var HM=typeof WeakMap=="function"?WeakMap:Map;function ix(n,e,t){t=cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){uc||(uc=!0,ed=i),Wh(n,e)},t}function rx(n,e,t){t=cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Wh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Wh(n,e),typeof i!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function A0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new HM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=t1.bind(null,n,e,t),e.then(n,n))}function b0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function R0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=cr(-1,1),e.tag=2,Hr(t,e,1))),t.lanes|=1),n)}var GM=xr.ReactCurrentOwner,Wn=!1;function Nn(n,e,t,i){e.child=n===null?N_(e,null,t,i):Eo(e,n.child,t,i)}function C0(n,e,t,i,r){t=t.render;var s=e.ref;return vo(e,r),i=Rp(n,e,t,i,s,r),t=Cp(),n!==null&&!Wn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,gr(n,e,r)):(Pt&&t&&gp(e),e.flags|=1,Nn(n,e,i,r),e.child)}function P0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!zp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,sx(n,e,s,i,r)):(n=Uu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Va,t(o,i)&&n.ref===e.ref)return gr(n,e,r)}return e.flags|=1,n=Wr(s,i),n.ref=e.ref,n.return=e,e.child=n}function sx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Va(s,i)&&n.ref===e.ref)if(Wn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Wn=!0);else return e.lanes=n.lanes,gr(n,e,r)}return Xh(n,e,t,i,r)}function ox(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Tt(co,jn),jn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Tt(co,jn),jn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Tt(co,jn),jn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Tt(co,jn),jn|=i;return Nn(n,e,r,t),e.child}function ax(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Xh(n,e,t,i,r){var s=qn(t)?xs:An.current;return s=Mo(e,s),vo(e,r),t=Rp(n,e,t,i,s,r),i=Cp(),n!==null&&!Wn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,gr(n,e,r)):(Pt&&i&&gp(e),e.flags|=1,Nn(n,e,t,r),e.child)}function L0(n,e,t,i,r){if(qn(t)){var s=!0;ju(e)}else s=!1;if(vo(e,r),e.stateNode===null)Iu(n,e),nx(e,t,i),Vh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=_i(u):(u=qn(t)?xs:An.current,u=Mo(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&T0(e,o,i,u),Rr=!1;var d=e.memoizedState;o.state=d,rc(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Yn.current||Rr?(typeof c=="function"&&(Gh(e,t,c,i),l=e.memoizedState),(a=Rr||E0(e,t,a,i,d,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,U_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Pi(e.type,a),o.props=u,h=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=_i(l):(l=qn(t)?xs:An.current,l=Mo(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&T0(e,o,i,l),Rr=!1,d=e.memoizedState,o.state=d,rc(e,i,o,r);var _=e.memoizedState;a!==h||d!==_||Yn.current||Rr?(typeof p=="function"&&(Gh(e,t,p,i),_=e.memoizedState),(u=Rr||E0(e,t,u,i,d,_,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return Yh(n,e,t,i,s,r)}function Yh(n,e,t,i,r,s){ax(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&g0(e,t,!1),gr(n,e,s);i=e.stateNode,GM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Eo(e,n.child,null,s),e.child=Eo(e,null,a,s)):Nn(n,e,a,s),e.memoizedState=i.state,r&&g0(e,t,!0),e.child}function lx(n){var e=n.stateNode;e.pendingContext?m0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&m0(n,e.context,!1),Ep(n,e.containerInfo)}function I0(n,e,t,i,r){return wo(),_p(r),e.flags|=256,Nn(n,e,t,i),e.child}var qh={dehydrated:null,treeContext:null,retryLane:0};function $h(n){return{baseLanes:n,cachePool:null,transitions:null}}function ux(n,e,t){var i=e.pendingProps,r=Nt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Tt(Nt,r&1),n===null)return Bh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Uc(o,i,0,null),n=vs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=$h(t),e.memoizedState=qh,n):Ip(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return VM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Wr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Wr(a,s):(s=vs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?$h(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=qh,i}return s=n.child,n=s.sibling,i=Wr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Ip(n,e){return e=Uc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Il(n,e,t,i){return i!==null&&_p(i),Eo(e,n.child,null,t),n=Ip(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function VM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=mf(Error(Me(422))),Il(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Uc({mode:"visible",children:i.children},r,0,null),s=vs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Eo(e,n.child,null,o),e.child.memoizedState=$h(o),e.memoizedState=qh,s);if(!(e.mode&1))return Il(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Me(419)),i=mf(s,i,void 0),Il(n,e,o,i)}if(a=(o&n.childLanes)!==0,Wn||a){if(i=an,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,mr(n,r),Fi(i,n,r,-1))}return kp(),i=mf(Error(Me(421))),Il(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=n1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ii=Br(r.nextSibling),ri=e,Pt=!0,Ii=null,n!==null&&(hi[di++]=ar,hi[di++]=lr,hi[di++]=ys,ar=n.id,lr=n.overflow,ys=e),e=Ip(e,i.children),e.flags|=4096,e)}function N0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Hh(n.return,e,t)}function gf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function cx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Nn(n,e,i.children,t),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&N0(n,t,e);else if(n.tag===19)N0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Tt(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&sc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),gf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&sc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}gf(e,!0,t,null,s);break;case"together":gf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Iu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function gr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ms|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Me(153));if(e.child!==null){for(n=e.child,t=Wr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Wr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function WM(n,e,t){switch(e.tag){case 3:lx(e),wo();break;case 5:F_(e);break;case 1:qn(e.type)&&ju(e);break;case 4:Ep(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Tt(nc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Tt(Nt,Nt.current&1),e.flags|=128,null):t&e.child.childLanes?ux(n,e,t):(Tt(Nt,Nt.current&1),n=gr(n,e,t),n!==null?n.sibling:null);Tt(Nt,Nt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return cx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Tt(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,ox(n,e,t)}return gr(n,e,t)}var fx,Kh,hx,dx;fx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Kh=function(){};hx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ms($i.current);var s=null;switch(t){case"input":r=vh(n,r),i=vh(n,i),s=[];break;case"select":r=kt({},r,{value:void 0}),i=kt({},i,{value:void 0}),s=[];break;case"textarea":r=yh(n,r),i=yh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ju)}Mh(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Fa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Fa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&bt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};dx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Qo(n,e){if(!Pt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function _n(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function XM(n,e,t){var i=e.pendingProps;switch(vp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(e),null;case 1:return qn(e.type)&&Qu(),_n(e),null;case 3:return i=e.stateNode,To(),Rt(Yn),Rt(An),Ap(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Pl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ii!==null&&(id(Ii),Ii=null))),Kh(n,e),_n(e),null;case 5:Tp(e);var r=ms($a.current);if(t=e.type,n!==null&&e.stateNode!=null)hx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return _n(e),null}if(n=ms($i.current),Pl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Xi]=e,i[Ya]=s,n=(e.mode&1)!==0,t){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<ga.length;r++)bt(ga[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":Gm(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":Wm(i,s),bt("invalid",i)}Mh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Cl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Cl(i.textContent,a,n),r=["children",""+a]):Fa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&bt("scroll",i)}switch(t){case"input":Sl(i),Vm(i,s,!0);break;case"textarea":Sl(i),Xm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ju)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Hv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Xi]=e,n[Ya]=i,fx(n,e,!1,!1),e.stateNode=n;e:{switch(o=wh(t,i),t){case"dialog":bt("cancel",n),bt("close",n),r=i;break;case"iframe":case"object":case"embed":bt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ga.length;r++)bt(ga[r],n);r=i;break;case"source":bt("error",n),r=i;break;case"img":case"image":case"link":bt("error",n),bt("load",n),r=i;break;case"details":bt("toggle",n),r=i;break;case"input":Gm(n,i),r=vh(n,i),bt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=kt({},i,{value:void 0}),bt("invalid",n);break;case"textarea":Wm(n,i),r=yh(n,i),bt("invalid",n);break;default:r=i}Mh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Wv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Gv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Oa(n,l):typeof l=="number"&&Oa(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Fa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",n):l!=null&&np(n,s,l,o))}switch(t){case"input":Sl(n),Vm(n,i,!1);break;case"textarea":Sl(n),Xm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+qr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?ho(n,!!i.multiple,s,!1):i.defaultValue!=null&&ho(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Ju)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return _n(e),null;case 6:if(n&&e.stateNode!=null)dx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(t=ms($a.current),ms($i.current),Pl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Xi]=e,(s=i.nodeValue!==t)&&(n=ri,n!==null))switch(n.tag){case 3:Cl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Cl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Xi]=e,e.stateNode=i}return _n(e),null;case 13:if(Rt(Nt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Pt&&ii!==null&&e.mode&1&&!(e.flags&128))L_(),wo(),e.flags|=98560,s=!1;else if(s=Pl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[Xi]=e}else wo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;_n(e),s=!1}else Ii!==null&&(id(Ii),Ii=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Nt.current&1?jt===0&&(jt=3):kp())),e.updateQueue!==null&&(e.flags|=4),_n(e),null);case 4:return To(),Kh(n,e),n===null&&Wa(e.stateNode.containerInfo),_n(e),null;case 10:return Sp(e.type._context),_n(e),null;case 17:return qn(e.type)&&Qu(),_n(e),null;case 19:if(Rt(Nt),s=e.memoizedState,s===null)return _n(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Qo(s,!1);else{if(jt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=sc(n),o!==null){for(e.flags|=128,Qo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Tt(Nt,Nt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Gt()>bo&&(e.flags|=128,i=!0,Qo(s,!1),e.lanes=4194304)}else{if(!i)if(n=sc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Qo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Pt)return _n(e),null}else 2*Gt()-s.renderingStartTime>bo&&t!==1073741824&&(e.flags|=128,i=!0,Qo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,t=Nt.current,Tt(Nt,i?t&1|2:t&1),e):(_n(e),null);case 22:case 23:return Op(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?jn&1073741824&&(_n(e),e.subtreeFlags&6&&(e.flags|=8192)):_n(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function YM(n,e){switch(vp(e),e.tag){case 1:return qn(e.type)&&Qu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return To(),Rt(Yn),Rt(An),Ap(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Tp(e),null;case 13:if(Rt(Nt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));wo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Rt(Nt),null;case 4:return To(),null;case 10:return Sp(e.type._context),null;case 22:case 23:return Op(),null;case 24:return null;default:return null}}var Nl=!1,Sn=!1,qM=typeof WeakSet=="function"?WeakSet:Set,He=null;function uo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Bt(n,e,i)}else t.current=null}function Zh(n,e,t){try{t()}catch(i){Bt(n,e,i)}}var D0=!1;function $M(n,e){if(Nh=$u,n=__(),mp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,d=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===n)break t;if(d===t&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Dh={focusedElem:n,selectionRange:t},$u=!1,He=e;He!==null;)if(e=He,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,He=n;else for(;He!==null;){e=He;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var S=_.memoizedProps,g=_.memoizedState,f=e.stateNode,v=f.getSnapshotBeforeUpdate(e.elementType===e.type?S:Pi(e.type,S),g);f.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(w){Bt(e,e.return,w)}if(n=e.sibling,n!==null){n.return=e.return,He=n;break}He=e.return}return _=D0,D0=!1,_}function Pa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Zh(e,t,s)}r=r.next}while(r!==i)}}function Nc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Jh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function px(n){var e=n.alternate;e!==null&&(n.alternate=null,px(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Xi],delete e[Ya],delete e[Oh],delete e[PM],delete e[LM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function mx(n){return n.tag===5||n.tag===3||n.tag===4}function U0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||mx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Qh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ju));else if(i!==4&&(n=n.child,n!==null))for(Qh(n,e,t),n=n.sibling;n!==null;)Qh(n,e,t),n=n.sibling}function jh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(jh(n,e,t),n=n.sibling;n!==null;)jh(n,e,t),n=n.sibling}var un=null,Li=!1;function Sr(n,e,t){for(t=t.child;t!==null;)gx(n,e,t),t=t.sibling}function gx(n,e,t){if(qi&&typeof qi.onCommitFiberUnmount=="function")try{qi.onCommitFiberUnmount(Tc,t)}catch{}switch(t.tag){case 5:Sn||uo(t,e);case 6:var i=un,r=Li;un=null,Sr(n,e,t),un=i,Li=r,un!==null&&(Li?(n=un,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):un.removeChild(t.stateNode));break;case 18:un!==null&&(Li?(n=un,t=t.stateNode,n.nodeType===8?uf(n.parentNode,t):n.nodeType===1&&uf(n,t),Ha(n)):uf(un,t.stateNode));break;case 4:i=un,r=Li,un=t.stateNode.containerInfo,Li=!0,Sr(n,e,t),un=i,Li=r;break;case 0:case 11:case 14:case 15:if(!Sn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Zh(t,e,o),r=r.next}while(r!==i)}Sr(n,e,t);break;case 1:if(!Sn&&(uo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Bt(t,e,a)}Sr(n,e,t);break;case 21:Sr(n,e,t);break;case 22:t.mode&1?(Sn=(i=Sn)||t.memoizedState!==null,Sr(n,e,t),Sn=i):Sr(n,e,t);break;default:Sr(n,e,t)}}function F0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new qM),e.forEach(function(i){var r=i1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ei(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:un=a.stateNode,Li=!1;break e;case 3:un=a.stateNode.containerInfo,Li=!0;break e;case 4:un=a.stateNode.containerInfo,Li=!0;break e}a=a.return}if(un===null)throw Error(Me(160));gx(s,o,r),un=null,Li=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Bt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)vx(e,n),e=e.sibling}function vx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ei(e,n),Bi(n),i&4){try{Pa(3,n,n.return),Nc(3,n)}catch(S){Bt(n,n.return,S)}try{Pa(5,n,n.return)}catch(S){Bt(n,n.return,S)}}break;case 1:Ei(e,n),Bi(n),i&512&&t!==null&&uo(t,t.return);break;case 5:if(Ei(e,n),Bi(n),i&512&&t!==null&&uo(t,t.return),n.flags&32){var r=n.stateNode;try{Oa(r,"")}catch(S){Bt(n,n.return,S)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&zv(r,s),wh(a,o);var u=wh(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?Wv(r,h):c==="dangerouslySetInnerHTML"?Gv(r,h):c==="children"?Oa(r,h):np(r,c,h,u)}switch(a){case"input":_h(r,s);break;case"textarea":Bv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ho(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?ho(r,!!s.multiple,s.defaultValue,!0):ho(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ya]=s}catch(S){Bt(n,n.return,S)}}break;case 6:if(Ei(e,n),Bi(n),i&4){if(n.stateNode===null)throw Error(Me(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(S){Bt(n,n.return,S)}}break;case 3:if(Ei(e,n),Bi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ha(e.containerInfo)}catch(S){Bt(n,n.return,S)}break;case 4:Ei(e,n),Bi(n);break;case 13:Ei(e,n),Bi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Up=Gt())),i&4&&F0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Sn=(u=Sn)||c,Ei(e,n),Sn=u):Ei(e,n),Bi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(He=n,c=n.child;c!==null;){for(h=He=c;He!==null;){switch(d=He,p=d.child,d.tag){case 0:case 11:case 14:case 15:Pa(4,d,d.return);break;case 1:uo(d,d.return);var _=d.stateNode;if(typeof _.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(S){Bt(i,t,S)}}break;case 5:uo(d,d.return);break;case 22:if(d.memoizedState!==null){k0(h);continue}}p!==null?(p.return=d,He=p):k0(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Vv("display",o))}catch(S){Bt(n,n.return,S)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(S){Bt(n,n.return,S)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ei(e,n),Bi(n),i&4&&F0(n);break;case 21:break;default:Ei(e,n),Bi(n)}}function Bi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(mx(t)){var i=t;break e}t=t.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Oa(r,""),i.flags&=-33);var s=U0(n);jh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=U0(n);Qh(n,a,o);break;default:throw Error(Me(161))}}catch(l){Bt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function KM(n,e,t){He=n,_x(n)}function _x(n,e,t){for(var i=(n.mode&1)!==0;He!==null;){var r=He,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Nl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Sn;a=Nl;var u=Sn;if(Nl=o,(Sn=l)&&!u)for(He=r;He!==null;)o=He,l=o.child,o.tag===22&&o.memoizedState!==null?z0(r):l!==null?(l.return=o,He=l):z0(r);for(;s!==null;)He=s,_x(s),s=s.sibling;He=r,Nl=a,Sn=u}O0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,He=s):O0(n)}}function O0(n){for(;He!==null;){var e=He;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Sn||Nc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Sn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Pi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&S0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}S0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Ha(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}Sn||e.flags&512&&Jh(e)}catch(d){Bt(e,e.return,d)}}if(e===n){He=null;break}if(t=e.sibling,t!==null){t.return=e.return,He=t;break}He=e.return}}function k0(n){for(;He!==null;){var e=He;if(e===n){He=null;break}var t=e.sibling;if(t!==null){t.return=e.return,He=t;break}He=e.return}}function z0(n){for(;He!==null;){var e=He;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Nc(4,e)}catch(l){Bt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Bt(e,r,l)}}var s=e.return;try{Jh(e)}catch(l){Bt(e,s,l)}break;case 5:var o=e.return;try{Jh(e)}catch(l){Bt(e,o,l)}}}catch(l){Bt(e,e.return,l)}if(e===n){He=null;break}var a=e.sibling;if(a!==null){a.return=e.return,He=a;break}He=e.return}}var ZM=Math.ceil,lc=xr.ReactCurrentDispatcher,Np=xr.ReactCurrentOwner,gi=xr.ReactCurrentBatchConfig,pt=0,an=null,Kt=null,hn=0,jn=0,co=jr(0),jt=0,Qa=null,Ms=0,Dc=0,Dp=0,La=null,Gn=null,Up=0,bo=1/0,sr=null,uc=!1,ed=null,Gr=null,Dl=!1,Dr=null,cc=0,Ia=0,td=null,Nu=-1,Du=0;function On(){return pt&6?Gt():Nu!==-1?Nu:Nu=Gt()}function Vr(n){return n.mode&1?pt&2&&hn!==0?hn&-hn:NM.transition!==null?(Du===0&&(Du=n_()),Du):(n=yt,n!==0||(n=window.event,n=n===void 0?16:u_(n.type)),n):1}function Fi(n,e,t,i){if(50<Ia)throw Ia=0,td=null,Error(Me(185));hl(n,t,i),(!(pt&2)||n!==an)&&(n===an&&(!(pt&2)&&(Dc|=t),jt===4&&Lr(n,hn)),$n(n,i),t===1&&pt===0&&!(e.mode&1)&&(bo=Gt()+500,Pc&&es()))}function $n(n,e){var t=n.callbackNode;NS(n,e);var i=qu(n,n===an?hn:0);if(i===0)t!==null&&$m(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&$m(t),e===1)n.tag===0?IM(B0.bind(null,n)):R_(B0.bind(null,n)),RM(function(){!(pt&6)&&es()}),t=null;else{switch(i_(i)){case 1:t=ap;break;case 4:t=e_;break;case 16:t=Yu;break;case 536870912:t=t_;break;default:t=Yu}t=Ax(t,xx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function xx(n,e){if(Nu=-1,Du=0,pt&6)throw Error(Me(327));var t=n.callbackNode;if(_o()&&n.callbackNode!==t)return null;var i=qu(n,n===an?hn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=fc(n,i);else{e=i;var r=pt;pt|=2;var s=Sx();(an!==n||hn!==e)&&(sr=null,bo=Gt()+500,gs(n,e));do try{jM();break}catch(a){yx(n,a)}while(!0);yp(),lc.current=s,pt=r,Kt!==null?e=0:(an=null,hn=0,e=jt)}if(e!==0){if(e===2&&(r=Rh(n),r!==0&&(i=r,e=nd(n,r))),e===1)throw t=Qa,gs(n,0),Lr(n,i),$n(n,Gt()),t;if(e===6)Lr(n,i);else{if(r=n.current.alternate,!(i&30)&&!JM(r)&&(e=fc(n,i),e===2&&(s=Rh(n),s!==0&&(i=s,e=nd(n,s))),e===1))throw t=Qa,gs(n,0),Lr(n,i),$n(n,Gt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:fs(n,Gn,sr);break;case 3:if(Lr(n,i),(i&130023424)===i&&(e=Up+500-Gt(),10<e)){if(qu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){On(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Fh(fs.bind(null,n,Gn,sr),e);break}fs(n,Gn,sr);break;case 4:if(Lr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ui(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*ZM(i/1960))-i,10<i){n.timeoutHandle=Fh(fs.bind(null,n,Gn,sr),i);break}fs(n,Gn,sr);break;case 5:fs(n,Gn,sr);break;default:throw Error(Me(329))}}}return $n(n,Gt()),n.callbackNode===t?xx.bind(null,n):null}function nd(n,e){var t=La;return n.current.memoizedState.isDehydrated&&(gs(n,e).flags|=256),n=fc(n,e),n!==2&&(e=Gn,Gn=t,e!==null&&id(e)),n}function id(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function JM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Oi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Lr(n,e){for(e&=~Dp,e&=~Dc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ui(e),i=1<<t;n[t]=-1,e&=~i}}function B0(n){if(pt&6)throw Error(Me(327));_o();var e=qu(n,0);if(!(e&1))return $n(n,Gt()),null;var t=fc(n,e);if(n.tag!==0&&t===2){var i=Rh(n);i!==0&&(e=i,t=nd(n,i))}if(t===1)throw t=Qa,gs(n,0),Lr(n,e),$n(n,Gt()),t;if(t===6)throw Error(Me(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,fs(n,Gn,sr),$n(n,Gt()),null}function Fp(n,e){var t=pt;pt|=1;try{return n(e)}finally{pt=t,pt===0&&(bo=Gt()+500,Pc&&es())}}function ws(n){Dr!==null&&Dr.tag===0&&!(pt&6)&&_o();var e=pt;pt|=1;var t=gi.transition,i=yt;try{if(gi.transition=null,yt=1,n)return n()}finally{yt=i,gi.transition=t,pt=e,!(pt&6)&&es()}}function Op(){jn=co.current,Rt(co)}function gs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,bM(t)),Kt!==null)for(t=Kt.return;t!==null;){var i=t;switch(vp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Qu();break;case 3:To(),Rt(Yn),Rt(An),Ap();break;case 5:Tp(i);break;case 4:To();break;case 13:Rt(Nt);break;case 19:Rt(Nt);break;case 10:Sp(i.type._context);break;case 22:case 23:Op()}t=t.return}if(an=n,Kt=n=Wr(n.current,null),hn=jn=e,jt=0,Qa=null,Dp=Dc=Ms=0,Gn=La=null,ps!==null){for(e=0;e<ps.length;e++)if(t=ps[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ps=null}return n}function yx(n,e){do{var t=Kt;try{if(yp(),Pu.current=ac,oc){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}oc=!1}if(Ss=0,sn=Jt=Ot=null,Ca=!1,Ka=0,Np.current=null,t===null||t.return===null){jt=1,Qa=e,Kt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=hn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=b0(o);if(p!==null){p.flags&=-257,R0(p,o,a,s,e),p.mode&1&&A0(s,u,e),e=p,l=u;var _=e.updateQueue;if(_===null){var S=new Set;S.add(l),e.updateQueue=S}else _.add(l);break e}else{if(!(e&1)){A0(s,u,e),kp();break e}l=Error(Me(426))}}else if(Pt&&a.mode&1){var g=b0(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),R0(g,o,a,s,e),_p(Ao(l,a));break e}}s=l=Ao(l,a),jt!==4&&(jt=2),La===null?La=[s]:La.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=ix(s,l,e);y0(s,f);break e;case 1:a=l;var v=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Gr===null||!Gr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var w=rx(s,a,e);y0(s,w);break e}}s=s.return}while(s!==null)}wx(t)}catch(E){e=E,Kt===t&&t!==null&&(Kt=t=t.return);continue}break}while(!0)}function Sx(){var n=lc.current;return lc.current=ac,n===null?ac:n}function kp(){(jt===0||jt===3||jt===2)&&(jt=4),an===null||!(Ms&268435455)&&!(Dc&268435455)||Lr(an,hn)}function fc(n,e){var t=pt;pt|=2;var i=Sx();(an!==n||hn!==e)&&(sr=null,gs(n,e));do try{QM();break}catch(r){yx(n,r)}while(!0);if(yp(),pt=t,lc.current=i,Kt!==null)throw Error(Me(261));return an=null,hn=0,jt}function QM(){for(;Kt!==null;)Mx(Kt)}function jM(){for(;Kt!==null&&!ES();)Mx(Kt)}function Mx(n){var e=Tx(n.alternate,n,jn);n.memoizedProps=n.pendingProps,e===null?wx(n):Kt=e,Np.current=null}function wx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=YM(t,e),t!==null){t.flags&=32767,Kt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{jt=6,Kt=null;return}}else if(t=XM(t,e,jn),t!==null){Kt=t;return}if(e=e.sibling,e!==null){Kt=e;return}Kt=e=n}while(e!==null);jt===0&&(jt=5)}function fs(n,e,t){var i=yt,r=gi.transition;try{gi.transition=null,yt=1,e1(n,e,t,i)}finally{gi.transition=r,yt=i}return null}function e1(n,e,t,i){do _o();while(Dr!==null);if(pt&6)throw Error(Me(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Me(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(DS(n,s),n===an&&(Kt=an=null,hn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Dl||(Dl=!0,Ax(Yu,function(){return _o(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=gi.transition,gi.transition=null;var o=yt;yt=1;var a=pt;pt|=4,Np.current=null,$M(n,t),vx(t,n),yM(Dh),$u=!!Nh,Dh=Nh=null,n.current=t,KM(t),TS(),pt=a,yt=o,gi.transition=s}else n.current=t;if(Dl&&(Dl=!1,Dr=n,cc=r),s=n.pendingLanes,s===0&&(Gr=null),RS(t.stateNode),$n(n,Gt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(uc)throw uc=!1,n=ed,ed=null,n;return cc&1&&n.tag!==0&&_o(),s=n.pendingLanes,s&1?n===td?Ia++:(Ia=0,td=n):Ia=0,es(),null}function _o(){if(Dr!==null){var n=i_(cc),e=gi.transition,t=yt;try{if(gi.transition=null,yt=16>n?16:n,Dr===null)var i=!1;else{if(n=Dr,Dr=null,cc=0,pt&6)throw Error(Me(331));var r=pt;for(pt|=4,He=n.current;He!==null;){var s=He,o=s.child;if(He.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(He=u;He!==null;){var c=He;switch(c.tag){case 0:case 11:case 15:Pa(8,c,s)}var h=c.child;if(h!==null)h.return=c,He=h;else for(;He!==null;){c=He;var d=c.sibling,p=c.return;if(px(c),c===u){He=null;break}if(d!==null){d.return=p,He=d;break}He=p}}}var _=s.alternate;if(_!==null){var S=_.child;if(S!==null){_.child=null;do{var g=S.sibling;S.sibling=null,S=g}while(S!==null)}}He=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,He=o;else e:for(;He!==null;){if(s=He,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Pa(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,He=f;break e}He=s.return}}var v=n.current;for(He=v;He!==null;){o=He;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,He=y;else e:for(o=v;He!==null;){if(a=He,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Nc(9,a)}}catch(E){Bt(a,a.return,E)}if(a===o){He=null;break e}var w=a.sibling;if(w!==null){w.return=a.return,He=w;break e}He=a.return}}if(pt=r,es(),qi&&typeof qi.onPostCommitFiberRoot=="function")try{qi.onPostCommitFiberRoot(Tc,n)}catch{}i=!0}return i}finally{yt=t,gi.transition=e}}return!1}function H0(n,e,t){e=Ao(t,e),e=ix(n,e,1),n=Hr(n,e,1),e=On(),n!==null&&(hl(n,1,e),$n(n,e))}function Bt(n,e,t){if(n.tag===3)H0(n,n,t);else for(;e!==null;){if(e.tag===3){H0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Gr===null||!Gr.has(i))){n=Ao(t,n),n=rx(e,n,1),e=Hr(e,n,1),n=On(),e!==null&&(hl(e,1,n),$n(e,n));break}}e=e.return}}function t1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=On(),n.pingedLanes|=n.suspendedLanes&t,an===n&&(hn&t)===t&&(jt===4||jt===3&&(hn&130023424)===hn&&500>Gt()-Up?gs(n,0):Dp|=t),$n(n,e)}function Ex(n,e){e===0&&(n.mode&1?(e=El,El<<=1,!(El&130023424)&&(El=4194304)):e=1);var t=On();n=mr(n,e),n!==null&&(hl(n,e,t),$n(n,t))}function n1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Ex(n,t)}function i1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),Ex(n,t)}var Tx;Tx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Yn.current)Wn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Wn=!1,WM(n,e,t);Wn=!!(n.flags&131072)}else Wn=!1,Pt&&e.flags&1048576&&C_(e,tc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Iu(n,e),n=e.pendingProps;var r=Mo(e,An.current);vo(e,t),r=Rp(null,e,i,n,r,t);var s=Cp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,qn(i)?(s=!0,ju(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,wp(e),r.updater=Ic,e.stateNode=r,r._reactInternals=e,Vh(e,i,n,t),e=Yh(null,e,i,!0,s,t)):(e.tag=0,Pt&&s&&gp(e),Nn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Iu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=s1(i),n=Pi(i,n),r){case 0:e=Xh(null,e,i,n,t);break e;case 1:e=L0(null,e,i,n,t);break e;case 11:e=C0(null,e,i,n,t);break e;case 14:e=P0(null,e,i,Pi(i.type,n),t);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),Xh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),L0(n,e,i,r,t);case 3:e:{if(lx(e),n===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,U_(n,e),rc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ao(Error(Me(423)),e),e=I0(n,e,i,t,r);break e}else if(i!==r){r=Ao(Error(Me(424)),e),e=I0(n,e,i,t,r);break e}else for(ii=Br(e.stateNode.containerInfo.firstChild),ri=e,Pt=!0,Ii=null,t=N_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(wo(),i===r){e=gr(n,e,t);break e}Nn(n,e,i,t)}e=e.child}return e;case 5:return F_(e),n===null&&Bh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Uh(i,r)?o=null:s!==null&&Uh(i,s)&&(e.flags|=32),ax(n,e),Nn(n,e,o,t),e.child;case 6:return n===null&&Bh(e),null;case 13:return ux(n,e,t);case 4:return Ep(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Eo(e,null,i,t):Nn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),C0(n,e,i,r,t);case 7:return Nn(n,e,e.pendingProps,t),e.child;case 8:return Nn(n,e,e.pendingProps.children,t),e.child;case 12:return Nn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Tt(nc,i._currentValue),i._currentValue=o,s!==null)if(Oi(s.value,o)){if(s.children===r.children&&!Yn.current){e=gr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Hh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Me(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Hh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Nn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,vo(e,t),r=_i(r),i=i(r),e.flags|=1,Nn(n,e,i,t),e.child;case 14:return i=e.type,r=Pi(i,e.pendingProps),r=Pi(i.type,r),P0(n,e,i,r,t);case 15:return sx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),Iu(n,e),e.tag=1,qn(i)?(n=!0,ju(e)):n=!1,vo(e,t),nx(e,i,r),Vh(e,i,r,t),Yh(null,e,i,!0,n,t);case 19:return cx(n,e,t);case 22:return ox(n,e,t)}throw Error(Me(156,e.tag))};function Ax(n,e){return jv(n,e)}function r1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(n,e,t,i){return new r1(n,e,t,i)}function zp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function s1(n){if(typeof n=="function")return zp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===rp)return 11;if(n===sp)return 14}return 2}function Wr(n,e){var t=n.alternate;return t===null?(t=mi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Uu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")zp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case eo:return vs(t.children,r,s,e);case ip:o=8,r|=8;break;case dh:return n=mi(12,t,e,r|2),n.elementType=dh,n.lanes=s,n;case ph:return n=mi(13,t,e,r),n.elementType=ph,n.lanes=s,n;case mh:return n=mi(19,t,e,r),n.elementType=mh,n.lanes=s,n;case Fv:return Uc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Dv:o=10;break e;case Uv:o=9;break e;case rp:o=11;break e;case sp:o=14;break e;case br:o=16,i=null;break e}throw Error(Me(130,n==null?n:typeof n,""))}return e=mi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function vs(n,e,t,i){return n=mi(7,n,i,e),n.lanes=t,n}function Uc(n,e,t,i){return n=mi(22,n,i,e),n.elementType=Fv,n.lanes=t,n.stateNode={isHidden:!1},n}function vf(n,e,t){return n=mi(6,n,null,e),n.lanes=t,n}function _f(n,e,t){return e=mi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function o1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Jc(0),this.expirationTimes=Jc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Bp(n,e,t,i,r,s,o,a,l){return n=new o1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=mi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},wp(s),n}function a1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:js,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function bx(n){if(!n)return $r;n=n._reactInternals;e:{if(Cs(n)!==n||n.tag!==1)throw Error(Me(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(n.tag===1){var t=n.type;if(qn(t))return b_(n,t,e)}return e}function Rx(n,e,t,i,r,s,o,a,l){return n=Bp(t,i,!0,n,r,s,o,a,l),n.context=bx(null),t=n.current,i=On(),r=Vr(t),s=cr(i,r),s.callback=e??null,Hr(t,s,r),n.current.lanes=r,hl(n,r,i),$n(n,i),n}function Fc(n,e,t,i){var r=e.current,s=On(),o=Vr(r);return t=bx(t),e.context===null?e.context=t:e.pendingContext=t,e=cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Hr(r,e,o),n!==null&&(Fi(n,r,o,s),Cu(n,r,o)),o}function hc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function G0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Hp(n,e){G0(n,e),(n=n.alternate)&&G0(n,e)}function l1(){return null}var Cx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Gp(n){this._internalRoot=n}Oc.prototype.render=Gp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Me(409));Fc(n,e,null,null)};Oc.prototype.unmount=Gp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ws(function(){Fc(null,n,null,null)}),e[pr]=null}};function Oc(n){this._internalRoot=n}Oc.prototype.unstable_scheduleHydration=function(n){if(n){var e=o_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Pr.length&&e!==0&&e<Pr[t].priority;t++);Pr.splice(t,0,n),t===0&&l_(n)}};function Vp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function kc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function V0(){}function u1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=hc(o);s.call(u)}}var o=Rx(e,i,n,0,null,!1,!1,"",V0);return n._reactRootContainer=o,n[pr]=o.current,Wa(n.nodeType===8?n.parentNode:n),ws(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=hc(l);a.call(u)}}var l=Bp(n,0,!1,null,null,!1,!1,"",V0);return n._reactRootContainer=l,n[pr]=l.current,Wa(n.nodeType===8?n.parentNode:n),ws(function(){Fc(e,l,t,i)}),l}function zc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=hc(o);a.call(l)}}Fc(e,o,n,r)}else o=u1(t,e,n,r,i);return hc(o)}r_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ma(e.pendingLanes);t!==0&&(lp(e,t|1),$n(e,Gt()),!(pt&6)&&(bo=Gt()+500,es()))}break;case 13:ws(function(){var i=mr(n,1);if(i!==null){var r=On();Fi(i,n,1,r)}}),Hp(n,1)}};up=function(n){if(n.tag===13){var e=mr(n,134217728);if(e!==null){var t=On();Fi(e,n,134217728,t)}Hp(n,134217728)}};s_=function(n){if(n.tag===13){var e=Vr(n),t=mr(n,e);if(t!==null){var i=On();Fi(t,n,e,i)}Hp(n,e)}};o_=function(){return yt};a_=function(n,e){var t=yt;try{return yt=n,e()}finally{yt=t}};Th=function(n,e,t){switch(e){case"input":if(_h(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Cc(i);if(!r)throw Error(Me(90));kv(i),_h(i,r)}}}break;case"textarea":Bv(n,t);break;case"select":e=t.value,e!=null&&ho(n,!!t.multiple,e,!1)}};qv=Fp;$v=ws;var c1={usingClientEntryPoint:!1,Events:[pl,ro,Cc,Xv,Yv,Fp]},jo={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},f1={bundleType:jo.bundleType,version:jo.version,rendererPackageName:jo.rendererPackageName,rendererConfig:jo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Jv(n),n===null?null:n.stateNode},findFiberByHostInstance:jo.findFiberByHostInstance||l1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ul.isDisabled&&Ul.supportsFiber)try{Tc=Ul.inject(f1),qi=Ul}catch{}}ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=c1;ai.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Vp(e))throw Error(Me(200));return a1(n,e,null,t)};ai.createRoot=function(n,e){if(!Vp(n))throw Error(Me(299));var t=!1,i="",r=Cx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Bp(n,1,!1,null,null,t,!1,i,r),n[pr]=e.current,Wa(n.nodeType===8?n.parentNode:n),new Gp(e)};ai.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Me(188)):(n=Object.keys(n).join(","),Error(Me(268,n)));return n=Jv(e),n=n===null?null:n.stateNode,n};ai.flushSync=function(n){return ws(n)};ai.hydrate=function(n,e,t){if(!kc(e))throw Error(Me(200));return zc(null,n,e,!0,t)};ai.hydrateRoot=function(n,e,t){if(!Vp(n))throw Error(Me(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Cx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Rx(e,null,n,1,t??null,r,!1,s,o),n[pr]=e.current,Wa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Oc(e)};ai.render=function(n,e,t){if(!kc(e))throw Error(Me(200));return zc(null,n,e,!1,t)};ai.unmountComponentAtNode=function(n){if(!kc(n))throw Error(Me(40));return n._reactRootContainer?(ws(function(){zc(null,null,n,!1,function(){n._reactRootContainer=null,n[pr]=null})}),!0):!1};ai.unstable_batchedUpdates=Fp;ai.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!kc(t))throw Error(Me(200));if(n==null||n._reactInternals===void 0)throw Error(Me(38));return zc(n,e,t,!1,i)};ai.version="18.3.1-next-f1338f8080-20240426";function Px(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Px)}catch(n){console.error(n)}}Px(),Pv.exports=ai;var h1=Pv.exports,Lx,W0=h1;Lx=W0.createRoot,W0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wp="187",d1=0,X0=1,p1=2,Fu=1,Ix=2,va=3,Kr=0,En=1,Mn=2,_s=0,Na=1,vr=2,Y0=3,q0=4,m1=5,Js=100,g1=101,v1=102,_1=103,x1=104,y1=200,S1=201,M1=202,w1=203,Nx=204,Dx=205,E1=206,T1=207,A1=208,b1=209,R1=210,C1=211,P1=212,L1=213,I1=214,rd=0,sd=1,od=2,ja=3,ad=4,ld=5,ud=6,cd=7,Bc=0,N1=1,D1=2,fr=0,Xp=1,Yp=2,qp=3,Hc=4,$p=5,Kp=6,Zp=7,Ux=300,Ro=301,el=302,xf=303,yf=304,tl=1e3,ur=1001,fd=1002,fn=1003,U1=1004,Fl=1005,Xn=1006,Sf=1007,Ur=1008,ni=1009,Fx=1010,Ox=1011,nl=1012,Jp=1013,Ki=1014,Ni=1015,kn=1016,Qp=1017,jp=1018,Co=1020,kx=35902,zx=35899,Bx=1021,Hx=1022,Yi=1023,Zr=1026,Fr=1027,em=1028,tm=1029,Es=1030,nm=1031,im=1033,Ou=33776,ku=33777,zu=33778,Bu=33779,hd=35840,dd=35841,pd=35842,md=35843,gd=36196,vd=37492,_d=37496,xd=37488,yd=37489,dc=37490,Sd=37491,Md=37808,wd=37809,Ed=37810,Td=37811,Ad=37812,bd=37813,Rd=37814,Cd=37815,Pd=37816,Ld=37817,Id=37818,Nd=37819,Dd=37820,Ud=37821,Fd=36492,Od=36494,kd=36495,zd=36283,Bd=36284,pc=36285,Hd=36286,F1=3200,Po=0,O1=1,Ir="",ei="srgb",mc="srgb-linear",gc="linear",_t="srgb",Mf=7680,k1=519,z1=512,B1=513,H1=514,Gx=515,G1=516,V1=517,Vx=518,Wx=519,Xx=35044,$0="300 es",Di=2e3,il=2001;function W1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function X1(){const n=vc("canvas");return n.style.display="block",n}const K0={};function _c(...n){const e="THREE."+n.shift();console.log(e,...n)}function Yx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Yx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=Yx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function xo(...n){const e=n.join(" ");e in K0||(K0[e]=!0,je(...n))}function Y1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const q1={[rd]:rd,[od]:ud,[ad]:ad,[ja]:ld,[sd]:sd,[ud]:od,[cd]:cd,[ld]:ja};class Ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=Math.PI/180,xc=180/Math.PI;function ts(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function $1(n,e){return(n%e+e)%e}function Ef(n,e,t){return(1-t)*n+t*e}function K1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qx(n,e){if(e.constructor===Float32Array)return n;const t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function $x(n,e){if(e.constructor===Float32Array)return n;const t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Tm=class Tm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tm.prototype.isVector2=!0;let pe=Tm;class _r{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],_=s[o+2],S=s[o+3];if(h!==S||l!==d||u!==p||c!==_){let g=l*d+u*p+c*_+h*S;g<0&&(d=-d,p=-p,_=-_,S=-S,g=-g);let f=1-a;if(g<.9995){const v=Math.acos(g),y=Math.sin(v);f=Math.sin(f*v)/y,a=Math.sin(a*v)/y,l=l*f+d*a,u=u*f+p*a,c=c*f+_*a,h=h*f+S*a}else{l=l*f+d*a,u=u*f+p*a,c=c*f+_*a,h=h*f+S*a;const v=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=v,u*=v,c*=v,h*=v}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],d=s[o+1],p=s[o+2],_=s[o+3];return e[t]=a*_+c*h+l*p-u*d,e[t+1]=l*_+c*d+u*h-a*p,e[t+2]=u*_+c*p+a*d-l*h,e[t+3]=c*_-a*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*c*h+u*p*_,this._y=u*p*h-d*c*_,this._z=u*c*_+d*p*h,this._w=u*c*h-d*p*_;break;case"YXZ":this._x=d*c*h+u*p*_,this._y=u*p*h-d*c*_,this._z=u*c*_-d*p*h,this._w=u*c*h+d*p*_;break;case"ZXY":this._x=d*c*h-u*p*_,this._y=u*p*h+d*c*_,this._z=u*c*_+d*p*h,this._w=u*c*h-d*p*_;break;case"ZYX":this._x=d*c*h-u*p*_,this._y=u*p*h+d*c*_,this._z=u*c*_-d*p*h,this._w=u*c*h+d*p*_;break;case"YZX":this._x=d*c*h+u*p*_,this._y=u*p*h+d*c*_,this._z=u*c*_-d*p*h,this._w=u*c*h-d*p*_;break;case"XZY":this._x=d*c*h-u*p*_,this._y=u*p*h-d*c*_,this._z=u*c*_+d*p*h,this._w=u*c*h+d*p*_;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Am=class Am{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Z0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tf.copy(this).projectOnVector(e),this.sub(Tf)}reflect(e){return this.sub(Tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Am.prototype.isVector3=!0;let N=Am;const Tf=new N,Z0=new _r,bm=class bm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],p=i[5],_=i[8],S=r[0],g=r[3],f=r[6],v=r[1],y=r[4],w=r[7],E=r[2],M=r[5],m=r[8];return s[0]=o*S+a*v+l*E,s[3]=o*g+a*y+l*M,s[6]=o*f+a*w+l*m,s[1]=u*S+c*v+h*E,s[4]=u*g+c*y+h*M,s[7]=u*f+c*w+h*m,s[2]=d*S+p*v+_*E,s[5]=d*g+p*y+_*M,s[8]=d*f+p*w+_*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,d=a*l-c*s,p=u*s-o*l,_=t*h+i*d+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=h*S,e[1]=(r*u-c*i)*S,e[2]=(a*i-r*o)*S,e[3]=d*S,e[4]=(c*t-r*l)*S,e[5]=(r*s-a*t)*S,e[6]=p*S,e[7]=(i*l-u*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Af.makeScale(e,t)),this}rotate(e){return xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Af.makeRotation(-e)),this}translate(e,t){return xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Af.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bm.prototype.isMatrix3=!0;let et=bm;const Af=new et,J0=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Q0=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z1(){const n={enabled:!0,workingColorSpace:mc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=yo(r.r),r.g=yo(r.g),r.b=yo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?gc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mc]:{primaries:e,whitePoint:i,transfer:gc,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),n}const ct=Z1();function hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Is;class J1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=vc("canvas")),Is.width=e.width,Is.height=e.height;const r=Is.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hr(t[i]/255)*255):t[i]=hr(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Q1=0;class rm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(bf(r[o].image)):s.push(bf(r[o]))}else s=bf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function bf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?J1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let j1=0;const Rf=new N;class Tn extends Ps{constructor(e=Tn.DEFAULT_IMAGE,t=Tn.DEFAULT_MAPPING,i=ur,r=ur,s=Xn,o=Ur,a=Yi,l=ni,u=Tn.DEFAULT_ANISOTROPY,c=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=ts(),this.name="",this.source=new rm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rf).x}get height(){return this.source.getSize(Rf).y}get depth(){return this.source.getSize(Rf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ux)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tl:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case fd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tl:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case fd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Ux;Tn.DEFAULT_ANISOTROPY=1;const Rm=class Rm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],_=l[9],S=l[2],g=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-S)<.01&&Math.abs(_-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+S)<.1&&Math.abs(_+g)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,w=(p+1)/2,E=(f+1)/2,M=(c+d)/4,m=(h+S)/4,x=(_+g)/4;return y>w&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=m/i):w>E?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=M/r,s=x/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=m/s,r=x/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-_)*(g-_)+(h-S)*(h-S)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(h-S)/v,this.z=(d-c)/v,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rm.prototype.isVector4=!0;let Ut=Rm;class ew extends Ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Tn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new rm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends ew{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Kx extends Tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tw extends Tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const wc=class wc{constructor(e,t,i,r,s,o,a,l,u,c,h,d,p,_,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,d,p,_,S,g)}set(e,t,i,r,s,o,a,l,u,c,h,d,p,_,S,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=_,f[11]=S,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*h,_=a*c,S=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+_*u,t[5]=d-S*u,t[9]=-a*l,t[2]=S-d*u,t[6]=_+p*u,t[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*h,_=u*c,S=u*h;t[0]=d+S*a,t[4]=_*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-_,t[6]=S+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*h,_=u*c,S=u*h;t[0]=d-S*a,t[4]=-o*h,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*c,t[9]=S-d*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*h,_=a*c,S=a*h;t[0]=l*c,t[4]=_*u-p,t[8]=d*u+S,t[1]=l*h,t[5]=S*u+d,t[9]=p*u-_,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,_=a*l,S=a*u;t[0]=l*c,t[4]=S-d*h,t[8]=_*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+_,t[10]=d-S*h}else if(e.order==="XZY"){const d=o*l,p=o*u,_=a*l,S=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+S,t[5]=o*c,t[9]=p*h-_,t[2]=_*h-p,t[6]=a*c,t[10]=S*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nw,e,iw)}lookAt(e,t,i){const r=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Mr.crossVectors(i,Jn),Mr.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Mr.crossVectors(i,Jn)),Mr.normalize(),Ol.crossVectors(Jn,Mr),r[0]=Mr.x,r[4]=Ol.x,r[8]=Jn.x,r[1]=Mr.y,r[5]=Ol.y,r[9]=Jn.y,r[2]=Mr.z,r[6]=Ol.z,r[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],p=i[13],_=i[2],S=i[6],g=i[10],f=i[14],v=i[3],y=i[7],w=i[11],E=i[15],M=r[0],m=r[4],x=r[8],R=r[12],T=r[1],C=r[5],I=r[9],H=r[13],P=r[2],D=r[6],G=r[10],F=r[14],V=r[3],z=r[7],W=r[11],Y=r[15];return s[0]=o*M+a*T+l*P+u*V,s[4]=o*m+a*C+l*D+u*z,s[8]=o*x+a*I+l*G+u*W,s[12]=o*R+a*H+l*F+u*Y,s[1]=c*M+h*T+d*P+p*V,s[5]=c*m+h*C+d*D+p*z,s[9]=c*x+h*I+d*G+p*W,s[13]=c*R+h*H+d*F+p*Y,s[2]=_*M+S*T+g*P+f*V,s[6]=_*m+S*C+g*D+f*z,s[10]=_*x+S*I+g*G+f*W,s[14]=_*R+S*H+g*F+f*Y,s[3]=v*M+y*T+w*P+E*V,s[7]=v*m+y*C+w*D+E*z,s[11]=v*x+y*I+w*G+E*W,s[15]=v*R+y*H+w*F+E*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],_=e[3],S=e[7],g=e[11],f=e[15],v=l*p-u*d,y=a*p-u*h,w=a*d-l*h,E=o*p-u*c,M=o*d-l*c,m=o*h-a*c;return t*(S*v-g*y+f*w)-i*(_*v-g*E+f*M)+r*(_*y-S*E+f*m)-s*(_*w-S*M+g*m)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],_=e[12],S=e[13],g=e[14],f=e[15],v=t*a-i*o,y=t*l-r*o,w=t*u-s*o,E=i*l-r*a,M=i*u-s*a,m=r*u-s*l,x=c*S-h*_,R=c*g-d*_,T=c*f-p*_,C=h*g-d*S,I=h*f-p*S,H=d*f-p*g,P=v*H-y*I+w*C+E*T-M*R+m*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/P;return e[0]=(a*H-l*I+u*C)*D,e[1]=(r*I-i*H-s*C)*D,e[2]=(S*m-g*M+f*E)*D,e[3]=(d*M-h*m-p*E)*D,e[4]=(l*T-o*H-u*R)*D,e[5]=(t*H-r*T+s*R)*D,e[6]=(g*w-_*m-f*y)*D,e[7]=(c*m-d*w+p*y)*D,e[8]=(o*I-a*T+u*x)*D,e[9]=(i*T-t*I-s*x)*D,e[10]=(_*M-S*w+f*v)*D,e[11]=(h*w-c*M-p*v)*D,e[12]=(a*R-o*C-l*x)*D,e[13]=(t*C-i*R+r*x)*D,e[14]=(S*y-_*E-g*v)*D,e[15]=(c*E-h*y+d*v)*D,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,d=s*u,p=s*c,_=s*h,S=o*c,g=o*h,f=a*h,v=l*u,y=l*c,w=l*h,E=i.x,M=i.y,m=i.z;return r[0]=(1-(S+f))*E,r[1]=(p+w)*E,r[2]=(_-y)*E,r[3]=0,r[4]=(p-w)*M,r[5]=(1-(d+f))*M,r[6]=(g+v)*M,r[7]=0,r[8]=(_+y)*m,r[9]=(g-v)*m,r[10]=(1-(d+S))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ns.set(r[0],r[1],r[2]).length();const a=Ns.set(r[4],r[5],r[6]).length(),l=Ns.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ti.copy(this);const u=1/o,c=1/a,h=1/l;return Ti.elements[0]*=u,Ti.elements[1]*=u,Ti.elements[2]*=u,Ti.elements[4]*=c,Ti.elements[5]*=c,Ti.elements[6]*=c,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Di,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let _,S;if(l)_=s/(o-s),S=o*s/(o-s);else if(a===Di)_=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===il)_=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Di,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let _,S;if(l)_=1/(o-s),S=o/(o-s);else if(a===Di)_=-2/(o-s),S=-(o+s)/(o-s);else if(a===il)_=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=_,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};wc.prototype.isMatrix4=!0;let mt=wc;const Ns=new N,Ti=new mt,nw=new N(0,0,0),iw=new N(1,1,1),Mr=new N,Ol=new N,Jn=new N,j0=new mt,eg=new _r;class ki{constructor(e=0,t=0,i=0,r=ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return j0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(j0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eg.setFromEuler(this),this.setFromQuaternion(eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ki.DEFAULT_ORDER="XYZ";class Zx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rw=0;const tg=new N,Ds=new _r,er=new mt,kl=new N,ea=new N,sw=new N,ow=new _r,ng=new N(1,0,0),ig=new N(0,1,0),rg=new N(0,0,1),sg={type:"added"},aw={type:"removed"},Us={type:"childadded",child:null},Cf={type:"childremoved",child:null};class Vt extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rw++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new N,t=new ki,i=new _r,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new et}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(ng,e)}rotateY(e){return this.rotateOnAxis(ig,e)}rotateZ(e){return this.rotateOnAxis(rg,e)}translateOnAxis(e,t){return tg.copy(e).applyQuaternion(this.quaternion),this.position.add(tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ng,e)}translateY(e){return this.translateOnAxis(ig,e)}translateZ(e){return this.translateOnAxis(rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?kl.copy(e):kl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(ea,kl,this.up):er.lookAt(kl,ea,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),Ds.setFromRotationMatrix(er),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sg),Us.child=e,this.dispatchEvent(Us),Us.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(aw),Cf.child=e,this.dispatchEvent(Cf),Cf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sg),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,sw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,ow,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vt.DEFAULT_UP=new N(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Dt extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lw={type:"move"};class Pf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const S of e.hand.values()){const g=t.getJointPose(S,i),f=this._getHandJoint(u,S);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,_=.005;u.inputState.pinching&&d>p+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},zl={h:0,s:0,l:0};function Lf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=$1(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Lf(o,s,e+1/3),this.g=Lf(o,s,e),this.b=Lf(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=ei){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){const i=Jx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return ct.workingToColorSpace(yn.copy(this),e),Math.round(rt(yn.r*255,0,255))*65536+Math.round(rt(yn.g*255,0,255))*256+Math.round(rt(yn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(yn.copy(this),t);const i=yn.r,r=yn.g,s=yn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ei){ct.workingToColorSpace(yn.copy(this),e);const t=yn.r,i=yn.g,r=yn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(zl);const i=Ef(wr.h,zl.h,t),r=Ef(wr.s,zl.s,t),s=Ef(wr.l,zl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Ke;Ke.NAMES=Jx;class sm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=i}clone(){return new sm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class om extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ai=new N,tr=new N,If=new N,nr=new N,Fs=new N,Os=new N,og=new N,Nf=new N,Df=new N,Uf=new N,Ff=new Ut,Of=new Ut,kf=new Ut;class pi{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ai.subVectors(r,t),tr.subVectors(i,t),If.subVectors(e,t);const o=Ai.dot(Ai),a=Ai.dot(tr),l=Ai.dot(If),u=tr.dot(tr),c=tr.dot(If),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(u*l-a*c)*d,_=(o*c-a*l)*d;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,nr.x),l.addScaledVector(o,nr.y),l.addScaledVector(a,nr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ff.setScalar(0),Of.setScalar(0),kf.setScalar(0),Ff.fromBufferAttribute(e,t),Of.fromBufferAttribute(e,i),kf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ff,s.x),o.addScaledVector(Of,s.y),o.addScaledVector(kf,s.z),o}static isFrontFacing(e,t,i,r){return Ai.subVectors(i,t),tr.subVectors(e,t),Ai.cross(tr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Ai.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return pi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Fs.subVectors(r,i),Os.subVectors(s,i),Nf.subVectors(e,i);const l=Fs.dot(Nf),u=Os.dot(Nf);if(l<=0&&u<=0)return t.copy(i);Df.subVectors(e,r);const c=Fs.dot(Df),h=Os.dot(Df);if(c>=0&&h<=c)return t.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Fs,o);Uf.subVectors(e,s);const p=Fs.dot(Uf),_=Os.dot(Uf);if(_>=0&&p<=_)return t.copy(s);const S=p*u-l*_;if(S<=0&&u>=0&&_<=0)return a=u/(u-_),t.copy(i).addScaledVector(Os,a);const g=c*_-p*h;if(g<=0&&h-c>=0&&p-_>=0)return og.subVectors(s,r),a=(h-c)/(h-c+(p-_)),t.copy(r).addScaledVector(og,a);const f=1/(g+S+d);return o=S*f,a=d*f,t.copy(i).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ns{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Hl.subVectors(this.max,ta),ks.subVectors(e.a,ta),zs.subVectors(e.b,ta),Bs.subVectors(e.c,ta),Er.subVectors(zs,ks),Tr.subVectors(Bs,zs),ss.subVectors(ks,Bs);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-ss.z,ss.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,ss.z,0,-ss.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-ss.y,ss.x,0];return!zf(t,ks,zs,Bs,Hl)||(t=[1,0,0,0,1,0,0,0,1],!zf(t,ks,zs,Bs,Hl))?!1:(Gl.crossVectors(Er,Tr),t=[Gl.x,Gl.y,Gl.z],zf(t,ks,zs,Bs,Hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ir=[new N,new N,new N,new N,new N,new N,new N,new N],bi=new N,Bl=new ns,ks=new N,zs=new N,Bs=new N,Er=new N,Tr=new N,ss=new N,ta=new N,Hl=new N,Gl=new N,os=new N;function zf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){os.fromArray(n,s);const a=r.x*Math.abs(os.x)+r.y*Math.abs(os.y)+r.z*Math.abs(os.z),l=e.dot(os),u=t.dot(os),c=i.dot(os);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const qt=new N,Vl=new pe;let uw=0;class si extends Ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xx,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=e!==void 0?Gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$x(e,this.array)}}class Qx extends si{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class jx extends si{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ot extends si{constructor(e,t,i){super(new Float32Array(e),t,i)}}const cw=new ns,na=new N,Bf=new N;class Bo{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):cw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);const t=na.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(na,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(Bf)),this.expandByPoint(na.copy(e.center).sub(Bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fw=0;const ci=new mt,Hf=new Vt,Hs=new N,Qn=new ns,ia=new ns,rn=new N;class zt extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fw++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W1(e)?jx:Qx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,i){return ci.makeTranslation(e,t,i),this.applyMatrix4(ci),this}scale(e,t,i){return ci.makeScale(e,t,i),this.applyMatrix4(ci),this}lookAt(e){return Hf.lookAt(e),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Qn.min,ia.min),Qn.expandByPoint(rn),rn.addVectors(Qn.max,ia.max),Qn.expandByPoint(rn)):(Qn.expandByPoint(ia.min),Qn.expandByPoint(ia.max))}Qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)rn.fromBufferAttribute(a,u),l&&(Hs.fromBufferAttribute(e,u),rn.add(Hs)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new N,l[R]=new N;const c=new N,h=new N,d=new N,p=new pe,_=new pe,S=new pe,g=new N,f=new N;function v(R,T,C){u[R]=u[T]=u[C]=1,c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,T),S.fromBufferAttribute(s,C),h.sub(c),d.sub(c),_.sub(p),S.sub(p);const I=1/(_.x*S.y-S.x*_.y);isFinite(I)&&(g.copy(h).multiplyScalar(S.y).addScaledVector(d,-_.y).multiplyScalar(I),f.copy(d).multiplyScalar(_.x).addScaledVector(h,-S.x).multiplyScalar(I),a[R].add(g),a[T].add(g),a[C].add(g),l[R].add(f),l[T].add(f),l[C].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,T=y.length;R<T;++R){const C=y[R],I=C.start,H=C.count;for(let P=I,D=I+H;P<D;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const w=new N,E=new N,M=new N,m=new N;function x(R){M.fromBufferAttribute(r,R),m.copy(M);const T=a[R];w.copy(T),w.sub(M.multiplyScalar(M.dot(T))).normalize(),E.crossVectors(m,T);const I=E.dot(l[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,I)}for(let R=0,T=i.count;R<T;++R)u[R]&&x(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new si(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,u=new N,c=new N,h=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){const _=e.getX(d+0),S=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,g),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let p=0,_=0;for(let S=0,g=l.length;S<g;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*c;for(let f=0;f<c;f++)d[_++]=u[p++]}return new si(d,c,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xx,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ag(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ag(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ag(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Cn=new N;class yc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Gc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){_c("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new si(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_c("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qx(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$x(e,this.data.array)}}const Gf=new N,dw=new N,pw=new et;class Cr{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Gf.subVectors(i,t).cross(dw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Gf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||pw.getNormalMatrix(e),r=this.coplanarPoint(Gf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mw=0;class Zi extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mw++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Na,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nx,this.blendDst=Dx,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=k1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mf,this.stencilZFail=Mf,this.stencilZPass=Mf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ey extends Zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gs;const ra=new N,Vs=new N,Ws=new N,Xs=new pe,sa=new pe,ty=new mt,Wl=new N,oa=new N,Xl=new N,lg=new pe,Vf=new pe,ug=new pe;class gw extends Vt{constructor(e=new ey){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new zt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new hw(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new yc(i,3,0,!1)),Gs.setAttribute("uv",new yc(i,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),ty.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Yl(Wl.set(-.5,-.5,0),Ws,o,Vs,r,s),Yl(oa.set(.5,-.5,0),Ws,o,Vs,r,s),Yl(Xl.set(.5,.5,0),Ws,o,Vs,r,s),lg.set(0,0),Vf.set(1,0),ug.set(1,1);let a=e.ray.intersectTriangle(Wl,oa,Xl,!1,ra);if(a===null&&(Yl(oa.set(-.5,.5,0),Ws,o,Vs,r,s),Vf.set(0,1),a=e.ray.intersectTriangle(Wl,Xl,oa,!1,ra),a===null))return;const l=e.ray.origin.distanceTo(ra);l<e.near||l>e.far||t.push({distance:l,point:ra.clone(),uv:pi.getInterpolation(ra,Wl,oa,Xl,lg,Vf,ug,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Yl(n,e,t,i,r,s){Xs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(sa.x=s*Xs.x-r*Xs.y,sa.y=r*Xs.x+s*Xs.y):sa.copy(Xs),n.copy(e),n.x+=sa.x,n.y+=sa.y,n.applyMatrix4(ty)}const rr=new N,Wf=new N,ql=new N,$l=new N;class ny{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Wf.copy(e).add(t).multiplyScalar(.5),ql.copy(t).sub(e).normalize(),$l.copy(this.origin).sub(Wf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ql),a=$l.dot(this.direction),l=-$l.dot(ql),u=$l.lengthSq(),c=Math.abs(1-o*o);let h,d,p,_;if(c>0)if(h=o*l-a,d=o*a-l,_=s*c,h>=0)if(d>=-_)if(d<=_){const S=1/c;h*=S,d*=S,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d<=-_?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Wf).addScaledVector(ql,d),p}intersectSphere(e,t){if(e.radius<0)return null;rr.subVectors(e.center,this.origin);const i=rr.dot(this.direction),r=rr.dot(rr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,_=t.x-o.x,S=t.y-o.y,g=t.z-o.z,f=i.x-o.x,v=i.y-o.y,y=i.z-o.z,w=Math.abs(l),E=Math.abs(u),M=Math.abs(c);let m,x,R,T,C,I,H,P,D,G,F,V;if(w>=E&&w>=M?(R=l,I=h,D=_,V=f,l>=0?(m=u,x=c,T=d,C=p,H=S,P=g,G=v,F=y):(m=c,x=u,T=p,C=d,H=g,P=S,G=y,F=v)):E>=M?(R=u,I=d,D=S,V=v,u>=0?(m=c,x=l,T=p,C=h,H=g,P=_,G=y,F=f):(m=l,x=c,T=h,C=p,H=_,P=g,G=f,F=y)):(R=c,I=p,D=g,V=y,c>=0?(m=l,x=u,T=h,C=d,H=_,P=S,G=f,F=v):(m=u,x=l,T=d,C=h,H=S,P=_,G=v,F=f)),R===0)return null;const z=m/R,W=x/R,Y=1/R,ge=T-z*I,Ne=C-W*I,j=H-z*D,he=P-W*D,ve=G-z*V,xe=F-W*V,Se=ve*he-xe*j,le=ge*xe-Ne*ve,ze=j*Ne-he*ge;if(r){if(Se<0||le<0||ze<0)return null}else if((Se<0||le<0||ze<0)&&(Se>0||le>0||ze>0))return null;const ke=Se+le+ze;if(ke===0)return null;const Ze=Y*(Se*I+le*D+ze*V);return(ke>0?Ze<0:Ze>0)?null:this.at(Ze/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ts extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const cg=new mt,as=new ny,Kl=new Bo,fg=new N,Zl=new N,Jl=new N,Ql=new N,Xf=new N,jl=new N,hg=new N,eu=new N;class st extends Vt{constructor(e=new zt,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){jl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Xf.fromBufferAttribute(h,e),o?jl.addScaledVector(Xf,c):jl.addScaledVector(Xf.sub(t),c))}t.add(jl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(Kl.containsPoint(as.origin)===!1&&(as.intersectSphere(Kl,fg)===null||as.origin.distanceToSquared(fg)>(e.far-e.near)**2))&&(cg.copy(s).invert(),as.copy(e.ray).applyMatrix4(cg),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){const g=d[_],f=o[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let w=v,E=y;w<E;w+=3){const M=a.getX(w),m=a.getX(w+1),x=a.getX(w+2);r=tu(this,f,e,i,u,c,h,M,m,x),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let g=_,f=S;g<f;g+=3){const v=a.getX(g),y=a.getX(g+1),w=a.getX(g+2);r=tu(this,o,e,i,u,c,h,v,y,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,S=d.length;_<S;_++){const g=d[_],f=o[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=v,E=y;w<E;w+=3){const M=w,m=w+1,x=w+2;r=tu(this,f,e,i,u,c,h,M,m,x),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let g=_,f=S;g<f;g+=3){const v=g,y=g+1,w=g+2;r=tu(this,o,e,i,u,c,h,v,y,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function vw(n,e,t,i,r,s,o,a){let l;if(e.side===En?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Kr,a),l===null)return null;eu.copy(a),eu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(eu);return u<t.near||u>t.far?null:{distance:u,point:eu.clone(),object:n}}function tu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Zl),n.getVertexPosition(l,Jl),n.getVertexPosition(u,Ql);const c=vw(n,e,t,i,Zl,Jl,Ql,hg);if(c){const h=new N;pi.getBarycoord(hg,Zl,Jl,Ql,h),r&&(c.uv=pi.getInterpolatedAttribute(r,a,l,u,h,new pe)),s&&(c.uv1=pi.getInterpolatedAttribute(s,a,l,u,h,new pe)),o&&(c.normal=pi.getInterpolatedAttribute(o,a,l,u,h,new N),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new N,materialIndex:0};pi.getNormal(Zl,Jl,Ql,d.normal),c.face=d,c.barycoord=h}return c}class iy extends Tn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=fn,c=fn,h,d){super(null,o,a,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dg extends si{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ys=new mt,pg=new mt,nu=[],mg=new ns,_w=new mt,aa=new st,la=new Bo;class gg extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_w)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),mg.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(mg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),la.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ys),pg.multiplyMatrices(i,Ys),aa.matrixWorld=pg,aa.raycast(e,nu);for(let o=0,a=nu.length;o<a;o++){const l=nu[o];l.instanceId=s,l.object=this,t.push(l)}nu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new iy(new Float32Array(r*this.count),r,this.count,em,Ni));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ls=new Bo,xw=new pe(.5,.5),iu=new N;class rl{constructor(e=new Cr,t=new Cr,i=new Cr,r=new Cr,s=new Cr,o=new Cr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],_=s[8],S=s[9],g=s[10],f=s[11],v=s[12],y=s[13],w=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,f-_,E-v).normalize(),r[1].setComponents(u+o,p+c,f+_,E+v).normalize(),r[2].setComponents(u+a,p+h,f+S,E+y).normalize(),r[3].setComponents(u-a,p-h,f-S,E-y).normalize(),i)r[4].setComponents(l,d,g,w).normalize(),r[5].setComponents(u-l,p-d,f-g,E-w).normalize();else if(r[4].setComponents(u-l,p-d,f-g,E-w).normalize(),t===Di)r[5].setComponents(u+l,p+d,f+g,E+w).normalize();else if(t===il)r[5].setComponents(l,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const t=xw.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(iu.x=r.normal.x>0?e.max.x:e.min.x,iu.y=r.normal.y>0?e.max.y:e.min.y,iu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(iu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vg=new mt;class am{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];vg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new rl),i[r].setFromProjectionMatrix(vg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new am().copy(this)}}class lm extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _g=new mt,Gd=new ny,ru=new Bo,su=new N;class ry extends Vt{constructor(e=new zt,t=new lm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ru.copy(i.boundingSphere),ru.applyMatrix4(r),ru.radius+=s,e.ray.intersectsSphere(ru)===!1)return;_g.copy(r).invert(),Gd.copy(e.ray).applyMatrix4(_g);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,S=p;_<S;_++){const g=u.getX(_);su.fromBufferAttribute(h,g),xg(su,g,l,r,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,S=p;_<S;_++)su.fromBufferAttribute(h,_),xg(su,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function xg(n,e,t,i,r,s,o){const a=Gd.distanceSqToPoint(n);if(a<t){const l=new N;Gd.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class sy extends Tn{constructor(e=[],t=Ro,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yw extends Tn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lo extends Tn{constructor(e,t,i=Ki,r,s,o,a=fn,l=fn,u,c=Zr,h=1){if(c!==Zr&&c!==Fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class oy extends Lo{constructor(e,t=Ki,i=Ro,r,s,o=fn,a=fn,l,u=Zr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ay extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wn extends zt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let d=0,p=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2));function _(S,g,f,v,y,w,E,M,m,x,R){const T=w/m,C=E/x,I=w/2,H=E/2,P=M/2,D=m+1,G=x+1;let F=0,V=0;const z=new N;for(let W=0;W<G;W++){const Y=W*C-H;for(let ge=0;ge<D;ge++){const Ne=ge*T-I;z[S]=Ne*v,z[g]=Y*y,z[f]=P,u.push(z.x,z.y,z.z),z[S]=0,z[g]=0,z[f]=M>0?1:-1,c.push(z.x,z.y,z.z),h.push(ge/m),h.push(1-W/x),F+=1}}for(let W=0;W<x;W++)for(let Y=0;Y<m;Y++){const ge=d+Y+D*W,Ne=d+Y+D*(W+1),j=d+(Y+1)+D*(W+1),he=d+(Y+1)+D*W;l.push(ge,Ne,he),l.push(Ne,j,he),V+=6}a.addGroup(p,V,R),p+=V,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class um extends zt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,d=t,p=2*h+d,_=i*2+s,S=r+1,g=new N,f=new N;for(let v=0;v<=_;v++){let y=0,w=0,E=0,M=0;if(v<=i){const R=v/i,T=R*Math.PI/2;w=-c-e*Math.cos(T),E=e*Math.sin(T),M=-e*Math.cos(T),y=R*h}else if(v<=i+s){const R=(v-i)/s;w=-c+R*t,E=e,M=0,y=h+R*d}else{const R=(v-i-s)/i,T=R*Math.PI/2;w=c+e*Math.sin(T),E=e*Math.cos(T),M=e*Math.sin(T),y=h+d+R*h}const m=Math.max(0,Math.min(1,y/p));let x=0;v===0?x=.5/r:v===_&&(x=-.5/r);for(let R=0;R<=r;R++){const T=R/r,C=T*Math.PI*2,I=Math.sin(C),H=Math.cos(C);f.x=-E*H,f.y=w,f.z=E*I,a.push(f.x,f.y,f.z),g.set(-E*H,M,E*I),g.normalize(),l.push(g.x,g.y,g.z),u.push(T+x,m)}if(v>0){const R=(v-1)*S;for(let T=0;T<r;T++){const C=R+T,I=R+T+1,H=v*S+T,P=v*S+T+1;o.push(C,I,H),o.push(I,P,H)}}}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new um(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Jr extends zt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new N,c=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $t extends zt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],d=[],p=[];let _=0;const S=[],g=i/2;let f=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(p,2));function v(){const w=new N,E=new N;let M=0;const m=(t-e)/i;for(let x=0;x<=s;x++){const R=[],T=x/s,C=T*(t-e)+e;for(let I=0;I<=r;I++){const H=I/r,P=H*l+a,D=Math.sin(P),G=Math.cos(P);E.x=C*D,E.y=-T*i+g,E.z=C*G,h.push(E.x,E.y,E.z),w.set(D,m,G).normalize(),d.push(w.x,w.y,w.z),p.push(H,1-T),R.push(_++)}S.push(R)}for(let x=0;x<r;x++)for(let R=0;R<s;R++){const T=S[R][x],C=S[R+1][x],I=S[R+1][x+1],H=S[R][x+1];(e>0||R!==0)&&(c.push(T,C,H),M+=3),(t>0||R!==s-1)&&(c.push(C,I,H),M+=3)}u.addGroup(f,M,0),f+=M}function y(w){const E=_,M=new pe,m=new N;let x=0;const R=w===!0?e:t,T=w===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,g*T,0),d.push(0,T,0),p.push(.5,.5),_++;const C=_;for(let I=0;I<=r;I++){const P=I/r*l+a,D=Math.cos(P),G=Math.sin(P);m.x=R*G,m.y=g*T,m.z=R*D,h.push(m.x,m.y,m.z),d.push(0,T,0),M.x=D*.5+.5,M.y=G*.5*T+.5,p.push(M.x,M.y),_++}for(let I=0;I<r;I++){const H=E+I,P=C+I;w===!0?c.push(P,P+1,H):c.push(P+1,P,H),x+=3}u.addGroup(f,x,w===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cm extends $t{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new cm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],d=i[r+1]-c,p=(o-c)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new pe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new N,r=[],s=[],o=[],a=new N,l=new mt;for(let p=0;p<=e;p++){const _=p/e;r[p]=this.getTangentAt(_,new N)}s[0]=new N,o[0]=new N;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),d<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(rt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(rt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],p*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class fm extends Ji{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*h+this.aX,u=d*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sw extends fm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let d=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,p*=c,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const yg=new N,Sg=new N,Yf=new hm,qf=new hm,$f=new hm;class sl extends Ji{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Sg.subVectors(r[0],r[1]).add(r[0]),u=Sg);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(yg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=yg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(u.distanceToSquared(h),p),S=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(c),p);S<1e-4&&(S=1),_<1e-4&&(_=S),g<1e-4&&(g=S),Yf.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,_,S,g),qf.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,_,S,g),$f.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,_,S,g)}else this.curveType==="catmullrom"&&(Yf.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),qf.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),$f.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return i.set(Yf.calc(l),qf.calc(l),$f.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Mw(n,e){const t=1-n;return t*t*e}function ww(n,e){return 2*(1-n)*n*e}function Ew(n,e){return n*n*e}function Da(n,e,t,i){return Mw(n,e)+ww(n,t)+Ew(n,i)}function Tw(n,e){const t=1-n;return t*t*t*e}function Aw(n,e){const t=1-n;return 3*t*t*n*e}function bw(n,e){return 3*(1-n)*n*n*e}function Rw(n,e){return n*n*n*e}function Ua(n,e,t,i,r){return Tw(n,e)+Aw(n,t)+bw(n,i)+Rw(n,r)}class ly extends Ji{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cw extends Ji{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y),Ua(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uy extends Ji{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pw extends Ji{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cy extends Ji{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fy extends Ji{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y),Da(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dm extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Mg(a,l.x,u.x,c.x,h.x),Mg(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new pe().fromArray(r))}return this}}var Sc=Object.freeze({__proto__:null,ArcCurve:Sw,CatmullRomCurve3:sl,CubicBezierCurve:ly,CubicBezierCurve3:Cw,EllipseCurve:fm,LineCurve:uy,LineCurve3:Pw,QuadraticBezierCurve:cy,QuadraticBezierCurve3:fy,SplineCurve:dm});class Lw extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Sc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Vd extends Lw{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new uy(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new cy(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new ly(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new dm(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new fm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class pm extends Vd{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Vd().fromJSON(r))}return this}}function Iw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=hy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=Ow(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let d=t;d<r;d+=t){const p=n[d],_=n[d+1];p<a&&(a=p),_<l&&(l=_),p>c&&(c=p),_>h&&(h=_)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return ol(s,o,t,a,l,u,0),o}function hy(n,e,t,i,r){let s;if(r===$w(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=wg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=wg(o/i|0,n[o],n[o+1],s);return s&&Io(s,s.next)&&(ll(s),s=s.next),s}function As(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Io(t,t.next)||Ft(t.prev,t,t.next)===0)){if(ll(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ol(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Gw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?Dw(n,i,r,s):Nw(n)){e.push(l.i,n.i,u.i),ll(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=Uw(As(n),e),ol(n,e,t,i,r,s,2)):o===2&&Fw(n,e,t,i,r,s):ol(As(n),e,t,i,r,s,1);break}}}function Nw(n){const e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),d=Math.max(r,s,o),p=Math.max(a,l,u);let _=i.next;for(;_!==e;){if(_.x>=c&&_.x<=d&&_.y>=h&&_.y<=p&&_a(r,a,s,l,o,u,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Dw(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ft(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,d=o.y,p=Math.min(a,l,u),_=Math.min(c,h,d),S=Math.max(a,l,u),g=Math.max(c,h,d),f=Wd(p,_,e,t,i),v=Wd(S,g,e,t,i);let y=n.prevZ,w=n.nextZ;for(;y&&y.z>=f&&w&&w.z<=v;){if(y.x>=p&&y.x<=S&&y.y>=_&&y.y<=g&&y!==r&&y!==o&&_a(a,c,l,h,u,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0||(y=y.prevZ,w.x>=p&&w.x<=S&&w.y>=_&&w.y<=g&&w!==r&&w!==o&&_a(a,c,l,h,u,d,w.x,w.y)&&Ft(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=S&&y.y>=_&&y.y<=g&&y!==r&&y!==o&&_a(a,c,l,h,u,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;w&&w.z<=v;){if(w.x>=p&&w.x<=S&&w.y>=_&&w.y<=g&&w!==r&&w!==o&&_a(a,c,l,h,u,d,w.x,w.y)&&Ft(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Uw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Io(i,r)&&py(i,t,t.next,r)&&al(i,r)&&al(r,i)&&(e.push(i.i,t.i,r.i),ll(t),ll(t.next),t=n=r),t=t.next}while(t!==n);return As(t)}function Fw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xw(o,a)){let l=my(o,a);o=As(o,o.next),l=As(l,l.next),ol(o,e,t,i,r,s,0),ol(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Ow(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=hy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(Ww(u))}r.sort(kw);for(let s=0;s<r.length;s++)t=zw(r[s],t);return t}function kw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function zw(n,e){const t=Bw(n,e);if(!t)return e;const i=my(t,n);return As(i,i.next),As(t,t.next)}function Bw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Io(n,t))return t;do{if(Io(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&dy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);al(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&Hw(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function Hw(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function Gw(n,e,t,i){let r=n;do r.z===0&&(r.z=Wd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Vw(r)}function Vw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Wd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ww(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function dy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function _a(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&dy(n,e,t,i,r,s,o,a)}function Xw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Yw(n,e)&&(al(n,e)&&al(e,n)&&qw(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||Io(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Io(n,e){return n.x===e.x&&n.y===e.y}function py(n,e,t,i){const r=au(Ft(n,e,t)),s=au(Ft(n,e,i)),o=au(Ft(t,i,n)),a=au(Ft(t,i,e));return!!(r!==s&&o!==a||r===0&&ou(n,t,e)||s===0&&ou(n,i,e)||o===0&&ou(t,n,i)||a===0&&ou(t,e,i))}function ou(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function au(n){return n>0?1:n<0?-1:0}function Yw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&py(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function al(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function qw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function my(n,e){const t=Xd(n.i,n.x,n.y),i=Xd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function wg(n,e,t,i){const r=Xd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $w(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Kw{static triangulate(e,t,i=2){return Iw(e,t,i)}}class fo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return fo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Eg(e),Tg(i,e);let o=e.length;t.forEach(Eg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Tg(i,t[l]);const a=Kw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Eg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Tg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Vc extends zt{constructor(e=new pm([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new ot(r,3)),this.setAttribute("uv",new ot(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Zw;let y,w=!1,E,M,m,x;if(f){y=f.getSpacedPoints(c),w=!0,d=!1;const Q=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(c,Q),M=new N,m=new N,x=new N}d||(g=0,p=0,_=0,S=0);const R=a.extractPoints(u);let T=R.shape;const C=R.holes;if(!fo.isClockWise(T)){T=T.reverse();for(let Q=0,oe=C.length;Q<oe;Q++){const ee=C[Q];fo.isClockWise(ee)&&(C[Q]=ee.reverse())}}function H(Q){const ee=10000000000000001e-36;let ae=Q[0];for(let q=1;q<=Q.length;q++){const de=q%Q.length,ce=Q[de],qe=ce.x-ae.x,Ye=ce.y-ae.y,Oe=qe*qe+Ye*Ye,O=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(ae.x),Math.abs(ae.y)),At=ee*O*O;if(Oe<=At){Q.splice(de,1),q--;continue}ae=ce}}H(T),C.forEach(H);const P=C.length,D=T;for(let Q=0;Q<P;Q++){const oe=C[Q];T=T.concat(oe)}function G(Q,oe,ee){return oe||dt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(oe,ee)}const F=T.length;function V(Q,oe,ee){let ae,q,de;const ce=Q.x-oe.x,qe=Q.y-oe.y,Ye=ee.x-Q.x,Oe=ee.y-Q.y,O=ce*ce+qe*qe,At=ce*Oe-qe*Ye;if(Math.abs(At)>Number.EPSILON){const Je=Math.sqrt(O),vt=Math.sqrt(Ye*Ye+Oe*Oe),Pe=oe.x-qe/Je,xt=oe.y+ce/Je,Be=ee.x-Oe/vt,Qe=ee.y+Ye/vt,L=((Be-Pe)*Oe-(Qe-xt)*Ye)/(ce*Oe-qe*Ye);ae=Pe+ce*L-Q.x,q=xt+qe*L-Q.y;const A=ae*ae+q*q;if(A<=2)return new pe(ae,q);de=Math.sqrt(A/2)}else{let Je=!1;ce>Number.EPSILON?Ye>Number.EPSILON&&(Je=!0):ce<-Number.EPSILON?Ye<-Number.EPSILON&&(Je=!0):Math.sign(qe)===Math.sign(Oe)&&(Je=!0),Je?(ae=-qe,q=ce,de=Math.sqrt(O)):(ae=ce,q=qe,de=Math.sqrt(O/2))}return new pe(ae/de,q/de)}const z=[];for(let Q=0,oe=D.length,ee=oe-1,ae=Q+1;Q<oe;Q++,ee++,ae++)ee===oe&&(ee=0),ae===oe&&(ae=0),z[Q]=V(D[Q],D[ee],D[ae]);const W=[];let Y,ge=z.concat();for(let Q=0,oe=P;Q<oe;Q++){const ee=C[Q];Y=[];for(let ae=0,q=ee.length,de=q-1,ce=ae+1;ae<q;ae++,de++,ce++)de===q&&(de=0),ce===q&&(ce=0),Y[ae]=V(ee[ae],ee[de],ee[ce]);W.push(Y),ge=ge.concat(Y)}let Ne;if(g===0)Ne=fo.triangulateShape(D,C);else{const Q=[],oe=[];for(let ee=0;ee<g;ee++){const ae=ee/g,q=p*Math.cos(ae*Math.PI/2),de=_*Math.sin(ae*Math.PI/2)+S;for(let ce=0,qe=D.length;ce<qe;ce++){const Ye=G(D[ce],z[ce],de);le(Ye.x,Ye.y,-q),ae===0&&Q.push(Ye)}for(let ce=0,qe=P;ce<qe;ce++){const Ye=C[ce];Y=W[ce];const Oe=[];for(let O=0,At=Ye.length;O<At;O++){const Je=G(Ye[O],Y[O],de);le(Je.x,Je.y,-q),ae===0&&Oe.push(Je)}ae===0&&oe.push(Oe)}}Ne=fo.triangulateShape(Q,oe)}const j=Ne.length,he=_+S;for(let Q=0;Q<F;Q++){const oe=d?G(T[Q],ge[Q],he):T[Q];w?(m.copy(E.normals[0]).multiplyScalar(oe.x),M.copy(E.binormals[0]).multiplyScalar(oe.y),x.copy(y[0]).add(m).add(M),le(x.x,x.y,x.z)):le(oe.x,oe.y,0)}for(let Q=1;Q<=c;Q++)for(let oe=0;oe<F;oe++){const ee=d?G(T[oe],ge[oe],he):T[oe];w?(m.copy(E.normals[Q]).multiplyScalar(ee.x),M.copy(E.binormals[Q]).multiplyScalar(ee.y),x.copy(y[Q]).add(m).add(M),le(x.x,x.y,x.z)):le(ee.x,ee.y,h/c*Q)}for(let Q=g-1;Q>=0;Q--){const oe=Q/g,ee=p*Math.cos(oe*Math.PI/2),ae=_*Math.sin(oe*Math.PI/2)+S;for(let q=0,de=D.length;q<de;q++){const ce=G(D[q],z[q],ae);le(ce.x,ce.y,h+ee)}for(let q=0,de=C.length;q<de;q++){const ce=C[q];Y=W[q];for(let qe=0,Ye=ce.length;qe<Ye;qe++){const Oe=G(ce[qe],Y[qe],ae);w?le(Oe.x,Oe.y+y[c-1].y,y[c-1].x+ee):le(Oe.x,Oe.y,h+ee)}}}ve(),xe();function ve(){const Q=r.length/3;if(d){let oe=0,ee=F*oe;for(let ae=0;ae<j;ae++){const q=Ne[ae];ze(q[2]+ee,q[1]+ee,q[0]+ee)}oe=c+g*2,ee=F*oe;for(let ae=0;ae<j;ae++){const q=Ne[ae];ze(q[0]+ee,q[1]+ee,q[2]+ee)}}else{for(let oe=0;oe<j;oe++){const ee=Ne[oe];ze(ee[2],ee[1],ee[0])}for(let oe=0;oe<j;oe++){const ee=Ne[oe];ze(ee[0]+F*c,ee[1]+F*c,ee[2]+F*c)}}i.addGroup(Q,r.length/3-Q,0)}function xe(){const Q=r.length/3;let oe=0;Se(D,oe),oe+=D.length;for(let ee=0,ae=C.length;ee<ae;ee++){const q=C[ee];Se(q,oe),oe+=q.length}i.addGroup(Q,r.length/3-Q,1)}function Se(Q,oe){let ee=Q.length;for(;--ee>=0;){const ae=ee;let q=ee-1;q<0&&(q=Q.length-1);for(let de=0,ce=c+g*2;de<ce;de++){const qe=F*de,Ye=F*(de+1),Oe=oe+ae+qe,O=oe+q+qe,At=oe+q+Ye,Je=oe+ae+Ye;ke(Oe,O,At,Je)}}}function le(Q,oe,ee){l.push(Q),l.push(oe),l.push(ee)}function ze(Q,oe,ee){Ze(Q),Ze(oe),Ze(ee);const ae=r.length/3,q=v.generateTopUV(i,r,ae-3,ae-2,ae-1);_e(q[0]),_e(q[1]),_e(q[2])}function ke(Q,oe,ee,ae){Ze(Q),Ze(oe),Ze(ae),Ze(oe),Ze(ee),Ze(ae);const q=r.length/3,de=v.generateSideWallUV(i,r,q-6,q-3,q-2,q-1);_e(de[0]),_e(de[1]),_e(de[3]),_e(de[1]),_e(de[2]),_e(de[3])}function Ze(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function _e(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Jw(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Sc[r.type]().fromJSON(r)),new Vc(i,e.options)}}const Zw={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new pe(s,o),new pe(a,l),new pe(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],d=e[r*3],p=e[r*3+1],_=e[r*3+2],S=e[s*3],g=e[s*3+1],f=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new pe(o,1-l),new pe(u,1-h),new pe(d,1-_),new pe(S,1-f)]:[new pe(a,1-l),new pe(c,1-h),new pe(p,1-_),new pe(g,1-f)]}};function Jw(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class hs extends zt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new N,d=new pe,p=new N,_=new N,S=new N;let g=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-g,p.z=f*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-g,p.z=f*0,_.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(_)}for(let v=0;v<=t;v++){const y=i+v*c*r,w=Math.sin(y),E=Math.cos(y);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*w,h.y=e[M].y,h.z=e[M].x*E,o.push(h.x,h.y,h.z),d.x=v/t,d.y=M/(e.length-1),a.push(d.x,d.y);const m=l[3*M+0]*w,x=l[3*M+1],R=l[3*M+0]*E;u.push(m,x,R)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const w=y+v*e.length,E=w,M=w+e.length,m=w+e.length+1,x=w+1;s.push(E,M,x),s.push(m,x,M)}this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.points,e.segments,e.phiStart,e.phiLength)}}class Dn extends zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,d=t/l,p=[],_=[],S=[],g=[];for(let f=0;f<c;f++){const v=f*d-o;for(let y=0;y<u;y++){const w=y*h-s;_.push(w,-v,0),S.push(0,0,1),g.push(y/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){const y=v+u*f,w=v+u*(f+1),E=v+1+u*(f+1),M=v+1+u*f;p.push(y,w,M),p.push(w,E,M)}this.setIndex(p),this.setAttribute("position",new ot(_,3)),this.setAttribute("normal",new ot(S,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.width,e.height,e.widthSegments,e.heightSegments)}}class mm extends zt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const d=(t-e)/r,p=new N,_=new pe;for(let S=0;S<=r;S++){for(let g=0;g<=i;g++){const f=s+g/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,c.push(_.x,_.y)}h+=d}for(let S=0;S<r;S++){const g=S*(i+1);for(let f=0;f<i;f++){const v=f+g,y=v,w=v+i+1,E=v+i+2,M=v+1;a.push(y,w,M),a.push(w,E,M)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class on extends zt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new N,d=new N,p=[],_=[],S=[],g=[];for(let f=0;f<=i;f++){const v=[],y=f/i,w=o+y*a,E=e*Math.cos(w),M=Math.sqrt(e*e-E*E);let m=0;f===0&&o===0?m=.5/t:f===i&&l===Math.PI&&(m=-.5/t);for(let x=0;x<=t;x++){const R=x/t,T=r+R*s;h.x=-M*Math.cos(T),h.y=E,h.z=M*Math.sin(T),_.push(h.x,h.y,h.z),d.copy(h).normalize(),S.push(d.x,d.y,d.z),g.push(R+m,1-y),v.push(u++)}c.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){const y=c[f][v+1],w=c[f][v],E=c[f+1][v],M=c[f+1][v+1];(f!==0||o>0)&&p.push(y,w,M),(f!==i-1||l<Math.PI)&&p.push(w,E,M)}this.setIndex(p),this.setAttribute("position",new ot(_,3)),this.setAttribute("normal",new ot(S,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Un extends zt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],d=new N,p=new N,_=new N;for(let S=0;S<=i;S++){const g=o+S/i*a;for(let f=0;f<=r;f++){const v=f/r*s;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),u.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),_.subVectors(p,d).normalize(),c.push(_.x,_.y,_.z),h.push(f/r),h.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=r;g++){const f=(r+1)*S+g-1,v=(r+1)*(S-1)+g-1,y=(r+1)*(S-1)+g,w=(r+1)*S+g;l.push(f,v,w),l.push(v,y,w)}this.setIndex(l),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class No extends zt{constructor(e=new fy(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,u=new pe;let c=new N;const h=[],d=[],p=[],_=[];S(),this.setIndex(_),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(p,2));function S(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),v(),f()}function g(y){c=e.getPointAt(y/t,c);const w=o.normals[y],E=o.binormals[y];for(let M=0;M<=r;M++){const m=M/r*Math.PI*2,x=Math.sin(m),R=-Math.cos(m);l.x=R*w.x+x*E.x,l.y=R*w.y+x*E.y,l.z=R*w.z+x*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=t;y++)for(let w=1;w<=r;w++){const E=(r+1)*(y-1)+(w-1),M=(r+1)*y+(w-1),m=(r+1)*y+w,x=(r+1)*(y-1)+w;_.push(E,M,x),_.push(M,m,x)}}function v(){for(let y=0;y<=t;y++)for(let w=0;w<=r;w++)u.x=y/t,u.y=w/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new No(new Sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Do(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Ag(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ag(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Ln(n){const e={};for(let t=0;t<n.length;t++){const i=Do(n[t]);for(const r in i)e[r]=i[r]}return e}function Ag(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const ul={clone:Do,merge:Ln};var jw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jw,this.fragmentShader=eE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=Qw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class vy extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class St extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Uo extends St{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class tE extends Zi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bg extends Zi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class nE extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class iE extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=F1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rE extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gl extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class _y extends gl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Kf=new mt,Rg=new N,Cg=new N;class gm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Rg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rg),Cg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===il||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const lu=new N,uu=new _r,Hi=new N;class xy extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lu,uu,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lu,uu,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(lu,uu,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lu,uu,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new N,Pg=new pe,Lg=new pe;class Vn extends xy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(wf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,Pg,Lg),t.subVectors(Lg,Pg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sE extends gm{constructor(){super(new Vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=xc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class oE extends gl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new sE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class aE extends gm{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ig extends gl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new aE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vm extends xy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lE extends gm{constructor(){super(new vm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yd extends gl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new lE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const qs=-90,$s=1;class qd extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vn(qs,$s,e,t);r.layers=this.layers,this.add(r);const s=new Vn(qs,$s,e,t);s.layers=this.layers,this.add(s);const o=new Vn(qs,$s,e,t);o.layers=this.layers,this.add(o);const a=new Vn(qs,$s,e,t);a.layers=this.layers,this.add(a);const l=new Vn(qs,$s,e,t);l.layers=this.layers,this.add(l);const u=new Vn(qs,$s,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class uE extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class cE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=fE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function fE(){this._document.hidden===!1&&this.reset()}function Ng(n,e,t,i){const r=hE(i);switch(t){case Bx:return n*e;case em:return n*e/r.components*r.byteLength;case tm:return n*e/r.components*r.byteLength;case Es:return n*e*2/r.components*r.byteLength;case nm:return n*e*2/r.components*r.byteLength;case Hx:return n*e*3/r.components*r.byteLength;case Yi:return n*e*4/r.components*r.byteLength;case im:return n*e*4/r.components*r.byteLength;case Ou:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zu:case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dd:case md:return Math.max(n,16)*Math.max(e,8)/4;case hd:case pd:return Math.max(n,8)*Math.max(e,8)/2;case gd:case vd:case xd:case yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _d:case dc:case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fd:case Od:case kd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zd:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pc:case Hd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hE(n){switch(n){case ni:case Fx:return{byteLength:1,components:1};case nl:case Ox:case kn:return{byteLength:2,components:1};case Qp:case jp:return{byteLength:2,components:4};case Ki:case Jp:case Ni:return{byteLength:4,components:1};case kx:case zx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wp}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function dE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<h.length;p++){const _=h[d],S=h[p];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,h[d]=S)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){const S=h[p];n.bufferSubData(u,S.start*c.BYTES_PER_ELEMENT,c,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var pE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mE=`#ifdef USE_ALPHAHASH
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
#endif`,gE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_E=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yE=`#ifdef USE_AOMAP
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
#endif`,SE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ME=`#ifdef USE_BATCHING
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
#endif`,wE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,EE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bE=`#ifdef USE_IRIDESCENCE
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
#endif`,RE=`#ifdef USE_BUMPMAP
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
#endif`,CE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,PE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,DE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,UE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,FE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,OE=`#define PI 3.141592653589793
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
} // validated`,kE=`vec3 transformedNormal = objectNormal;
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
#endif`,zE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VE="gl_FragColor = linearToOutputTexel( gl_FragColor );",WE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XE=`#ifdef USE_ENVMAP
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
#endif`,YE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qE=`#ifdef USE_ENVMAP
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
#endif`,$E=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KE=`#ifdef USE_ENVMAP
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
#endif`,ZE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,JE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eT=`#ifdef USE_GRADIENTMAP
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
}`,tT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sT=`#ifdef USE_ENVMAP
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
#endif`,oT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cT=`PhysicalMaterial material;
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
#endif`,fT=`uniform sampler2D dfgLUT;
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
}`,hT=`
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
#endif`,dT=`#if defined( RE_IndirectDiffuse )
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
#endif`,pT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_T=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ST=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,MT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wT=`#if defined( USE_POINTS_UV )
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
#endif`,ET=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bT=`#if defined( USE_MORPHCOLORS )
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
#endif`,RT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CT=`#ifdef USE_MORPHTARGETS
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
#endif`,PT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FT=`#ifdef USE_NORMALMAP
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
#endif`,OT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$T=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QT=`float getShadowMask() {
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
}`,jT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e2=`#ifdef USE_SKINNING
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
#endif`,t2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n2=`#ifdef USE_SKINNING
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
#endif`,i2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a2=`#ifdef USE_TRANSMISSION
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
#endif`,l2=`#ifdef USE_TRANSMISSION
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
#endif`,u2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const d2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p2=`uniform sampler2D t2D;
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
}`,m2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g2=`uniform float backgroundBlurriness;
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
}`,v2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x2=`#include <common>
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
}`,y2=`#if DEPTH_PACKING == 3200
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
}`,S2=`#define DISTANCE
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
}`,M2=`#define DISTANCE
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
}`,w2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T2=`uniform float scale;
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
}`,A2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,R2=`uniform vec3 diffuse;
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
}`,C2=`#define LAMBERT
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
}`,P2=`#define LAMBERT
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
}`,L2=`#define MATCAP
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
}`,I2=`#define MATCAP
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
}`,N2=`#define NORMAL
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
}`,D2=`#define NORMAL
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
}`,U2=`#define PHONG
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
}`,F2=`#define PHONG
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
}`,O2=`#define STANDARD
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
}`,k2=`#define STANDARD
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
}`,z2=`#define TOON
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
}`,B2=`#define TOON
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
}`,H2=`uniform float size;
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
}`,G2=`uniform vec3 diffuse;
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
}`,V2=`#include <common>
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
}`,W2=`uniform vec3 color;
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
}`,X2=`uniform float rotation;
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
}`,Y2=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:pE,alphahash_pars_fragment:mE,alphamap_fragment:gE,alphamap_pars_fragment:vE,alphatest_fragment:_E,alphatest_pars_fragment:xE,aomap_fragment:yE,aomap_pars_fragment:SE,batching_pars_vertex:ME,batching_vertex:wE,begin_vertex:EE,beginnormal_vertex:TE,bsdfs:AE,iridescence_fragment:bE,bumpmap_pars_fragment:RE,clipping_planes_fragment:CE,clipping_planes_pars_fragment:PE,clipping_planes_pars_vertex:LE,clipping_planes_vertex:IE,color_fragment:NE,color_pars_fragment:DE,color_pars_vertex:UE,color_vertex:FE,common:OE,defaultnormal_vertex:kE,displacementmap_pars_vertex:zE,displacementmap_vertex:BE,emissivemap_fragment:HE,emissivemap_pars_fragment:GE,colorspace_fragment:VE,colorspace_pars_fragment:WE,envmap_fragment:XE,envmap_common_pars_fragment:YE,envmap_pars_fragment:qE,envmap_pars_vertex:$E,envmap_physical_pars_fragment:sT,envmap_vertex:KE,fog_vertex:ZE,fog_pars_vertex:JE,fog_fragment:QE,fog_pars_fragment:jE,gradientmap_pars_fragment:eT,lightmap_pars_fragment:tT,lights_lambert_fragment:nT,lights_lambert_pars_fragment:iT,lights_pars_begin:rT,lights_toon_fragment:oT,lights_toon_pars_fragment:aT,lights_phong_fragment:lT,lights_phong_pars_fragment:uT,lights_physical_fragment:cT,lights_physical_pars_fragment:fT,lights_fragment_begin:hT,lights_fragment_maps:dT,lights_fragment_end:pT,lightprobes_pars_fragment:mT,logdepthbuf_fragment:gT,logdepthbuf_pars_fragment:vT,logdepthbuf_pars_vertex:_T,logdepthbuf_vertex:xT,map_fragment:yT,map_pars_fragment:ST,map_particle_fragment:MT,map_particle_pars_fragment:wT,metalnessmap_fragment:ET,metalnessmap_pars_fragment:TT,morphinstance_vertex:AT,morphcolor_vertex:bT,morphnormal_vertex:RT,morphtarget_pars_vertex:CT,morphtarget_vertex:PT,normal_fragment_begin:LT,normal_fragment_maps:IT,normal_pars_fragment:NT,normal_pars_vertex:DT,normal_vertex:UT,normalmap_pars_fragment:FT,clearcoat_normal_fragment_begin:OT,clearcoat_normal_fragment_maps:kT,clearcoat_pars_fragment:zT,iridescence_pars_fragment:BT,opaque_fragment:HT,packing:GT,premultiplied_alpha_fragment:VT,project_vertex:WT,dithering_fragment:XT,dithering_pars_fragment:YT,roughnessmap_fragment:qT,roughnessmap_pars_fragment:$T,shadowmap_pars_fragment:KT,shadowmap_pars_vertex:ZT,shadowmap_vertex:JT,shadowmask_pars_fragment:QT,skinbase_vertex:jT,skinning_pars_vertex:e2,skinning_vertex:t2,skinnormal_vertex:n2,specularmap_fragment:i2,specularmap_pars_fragment:r2,tonemapping_fragment:s2,tonemapping_pars_fragment:o2,transmission_fragment:a2,transmission_pars_fragment:l2,uv_pars_fragment:u2,uv_pars_vertex:c2,uv_vertex:f2,worldpos_vertex:h2,background_vert:d2,background_frag:p2,backgroundCube_vert:m2,backgroundCube_frag:g2,cube_vert:v2,cube_frag:_2,depth_vert:x2,depth_frag:y2,distance_vert:S2,distance_frag:M2,equirect_vert:w2,equirect_frag:E2,linedashed_vert:T2,linedashed_frag:A2,meshbasic_vert:b2,meshbasic_frag:R2,meshlambert_vert:C2,meshlambert_frag:P2,meshmatcap_vert:L2,meshmatcap_frag:I2,meshnormal_vert:N2,meshnormal_frag:D2,meshphong_vert:U2,meshphong_frag:F2,meshphysical_vert:O2,meshphysical_frag:k2,meshtoon_vert:z2,meshtoon_frag:B2,points_vert:H2,points_frag:G2,shadow_vert:V2,shadow_frag:W2,sprite_vert:X2,sprite_frag:Y2},Ue={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Wi={basic:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Ln([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Ln([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Ln([Ue.points,Ue.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Ln([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Ln([Ue.common,Ue.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Ln([Ue.sprite,Ue.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Ln([Ue.common,Ue.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Ln([Ue.lights,Ue.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Wi.physical={uniforms:Ln([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const cu={r:0,b:0,g:0},q2=new mt,Sy=new et;Sy.set(-1,0,0,0,1,0,0,0,1);function $2(n,e,t,i,r,s){const o=new Ke(0);let a=r===!0?0:1,l,u,c=null,h=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const w=v.backgroundBlurriness>0;y=e.get(y,w)}return y}function _(v){let y=!1;const w=p(v);w===null?g(o,a):w&&w.isColor&&(g(w,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(v,y){const w=p(y);w&&w.isCubeTexture?(u===void 0&&(u=new st(new wn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Do(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,M,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=w,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(q2.makeRotationFromEuler(y.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Sy),u.material.toneMapped=ct.getTransfer(w.colorSpace)!==_t,(c!==w||h!==w.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=w,h=w.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new st(new Dn(2,2),new Fn({name:"BackgroundMaterial",uniforms:Do(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(w.colorSpace)!==_t,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(c!==w||h!==w.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=w,h=w.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(cu,gy(n)),t.buffers.color.setClear(cu.r,cu.g,cu.b,y,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:_,addToRenderList:S,dispose:f}}function K2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(C,I,H,P,D){let G=!1;const F=h(C,P,H,I);s!==F&&(s=F,u(s.object)),G=p(C,P,H,D),G&&_(C,P,H,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,w(C,I,H,P),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function u(C){return n.bindVertexArray(C)}function c(C){return n.deleteVertexArray(C)}function h(C,I,H,P){const D=P.wireframe===!0;let G=i[I.id];G===void 0&&(G={},i[I.id]=G);const F=C.isInstancedMesh===!0?C.id:0;let V=G[F];V===void 0&&(V={},G[F]=V);let z=V[H.id];z===void 0&&(z={},V[H.id]=z);let W=z[D];return W===void 0&&(W=d(l()),z[D]=W),W}function d(C){const I=[],H=[],P=[];for(let D=0;D<t;D++)I[D]=0,H[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,I,H,P){const D=s.attributes,G=I.attributes;let F=0;const V=H.getAttributes();for(const z in V)if(V[z].location>=0){const Y=D[z];let ge=G[z];if(ge===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor)),Y===void 0||Y.attribute!==ge||ge&&Y.data!==ge.data)return!0;F++}return s.attributesNum!==F||s.index!==P}function _(C,I,H,P){const D={},G=I.attributes;let F=0;const V=H.getAttributes();for(const z in V)if(V[z].location>=0){let Y=G[z];Y===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));const ge={};ge.attribute=Y,Y&&Y.data&&(ge.data=Y.data),D[z]=ge,F++}s.attributes=D,s.attributesNum=F,s.index=P}function S(){const C=s.newAttributes;for(let I=0,H=C.length;I<H;I++)C[I]=0}function g(C){f(C,0)}function f(C,I){const H=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;H[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),D[C]!==I&&(n.vertexAttribDivisor(C,I),D[C]=I)}function v(){const C=s.newAttributes,I=s.enabledAttributes;for(let H=0,P=I.length;H<P;H++)I[H]!==C[H]&&(n.disableVertexAttribArray(H),I[H]=0)}function y(C,I,H,P,D,G,F){F===!0?n.vertexAttribIPointer(C,I,H,D,G):n.vertexAttribPointer(C,I,H,P,D,G)}function w(C,I,H,P){S();const D=P.attributes,G=H.getAttributes(),F=I.defaultAttributeValues;for(const V in G){const z=G[V];if(z.location>=0){let W=D[V];if(W===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){const Y=W.normalized,ge=W.itemSize,Ne=e.get(W);if(Ne===void 0)continue;const j=Ne.buffer,he=Ne.type,ve=Ne.bytesPerElement,xe=he===n.INT||he===n.UNSIGNED_INT||W.gpuType===Jp;if(W.isInterleavedBufferAttribute){const Se=W.data,le=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,ze=W.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let ke=0;ke<z.locationSize;ke++)f(z.location+ke,Se.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ke=0;ke<z.locationSize;ke++)g(z.location+ke);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ke=0;ke<z.locationSize;ke++)y(z.location+ke,ge/z.locationSize,he,Y,le*ve,(ze+ge/z.locationSize*ke)*ve,xe)}else{if(W.isInstancedBufferAttribute){for(let Se=0;Se<z.locationSize;Se++)f(z.location+Se,W.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Se=0;Se<z.locationSize;Se++)g(z.location+Se);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Se=0;Se<z.locationSize;Se++)y(z.location+Se,ge/z.locationSize,he,Y,ge*ve,ge/z.locationSize*Se*ve,xe)}}else if(F!==void 0){const Y=F[V];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(z.location,Y);break;case 3:n.vertexAttrib3fv(z.location,Y);break;case 4:n.vertexAttrib4fv(z.location,Y);break;default:n.vertexAttrib1fv(z.location,Y)}}}}v()}function E(){R();for(const C in i){const I=i[C];for(const H in I){const P=I[H];for(const D in P){const G=P[D];for(const F in G)c(G[F].object),delete G[F];delete P[D]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;const I=i[C.id];for(const H in I){const P=I[H];for(const D in P){const G=P[D];for(const F in G)c(G[F].object),delete G[F];delete P[D]}}delete i[C.id]}function m(C){for(const I in i){const H=i[I];for(const P in H){const D=H[P];if(D[C.id]===void 0)continue;const G=D[C.id];for(const F in G)c(G[F].object),delete G[F];delete D[C.id]}}}function x(C){for(const I in i){const H=i[I],P=C.isInstancedMesh===!0?C.id:0,D=H[P];if(D!==void 0){for(const G in D){const F=D[G];for(const V in F)c(F[V].object),delete F[V];delete D[G]}delete H[P],Object.keys(H).length===0&&delete i[I]}}}function R(){T(),o=!0,s!==r&&(s=r,u(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:g,disableUnusedAttributes:v}}function Z2(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function J2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==Yi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){const x=m===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ni&&m!==Ni&&!x&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:w,maxSamples:E,samples:M}}function Q2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Cr,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){const _=h.clippingPlanes,S=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!r||_===null||_.length===0||s&&!g)s?c(null):u();else{const v=s?0:i,y=v*4;let w=f.clippingState||null;l.value=w,w=c(_,d,y,p);for(let E=0;E!==y;++E)w[E]=t[E];f.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,p,_){const S=h!==null?h.length:0;let g=null;if(S!==0){if(g=l.value,_!==!0||g===null){const f=p+S*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,w=p;y!==S;++y,w+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}class _m extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new sy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wn(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:Do(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:_s});s.uniforms.tEquirect.value=t;const o=new st(r,s),a=t.minFilter;return t.minFilter===Ur&&(t.minFilter=Xn),new qd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Dg=256,j2=3,eA=20,My=256,wy=16,tA=3,nA=new N,iA=new Ke;class cl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qd(1,10,null),this._boxMesh=new st(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=nA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(iA));const g=new qd(i,r,c);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=_,e.background=S,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dg,K1(e))}_fromTexture(e,t){e.mapping===Ro||e.mapping===el?this._setSize(e.image.length===0?Dg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ug(e,!1,!1),i=Math.log2(e)-j2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ug(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ro||e.mapping===el?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rA(),this._integrationMaterial=sA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/wy);for(let o=0;o<=i;o++){const a=cl.lodToRoughness(o,i);if(o>i-tA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(My*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Ug(n,e,t){return new _m(n,{minFilter:Ur,generateMipmaps:e,type:kn,colorSpace:mc,depthBuffer:t})}function vl(n,e,t){return new Fn({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:En,blending:_s,depthTest:!1,depthWrite:!1})}function rA(){return vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${My}u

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
	`)}function sA(){return vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wy}},`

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
	`)}function oA(){return vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eA}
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
	`)}function Fg(){return vl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Og(){return vl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function aA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===xf||p===yf)if(e.has(d)){const _=e.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const S=new _m(_.height);return S.fromEquirectangularTexture(n,d),e.set(d,S),d.addEventListener("dispose",u),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,_=p===xf||p===yf,S=p===Ro||p===el;if(_||S){let g=t.get(d);const f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new cl(n)),g=_?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return _&&v&&v.height>0||S&&v&&l(v)?(i===null&&(i=new cl(n)),g=_?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function a(d,p){return p===xf?d.mapping=Ro:p===yf&&(d.mapping=el),d}function l(d){let p=0;const _=6;for(let S=0;S<_;S++)d[S]!==void 0&&p++;return p===_}function u(d){const p=d.target;p.removeEventListener("dispose",u);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function lA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&xo("WebGLRenderer: "+i+" extension not supported."),r}}}function uA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const S=s.get(_);S&&(e.remove(S),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function c(_){const S=_.attributes;for(const g in S)e.update(S[g],n.ARRAY_BUFFER)}function h(_){const S=_.index,g=_.attributes.position;let f=0;if(g===void 0)return;const v=S!==null?S.array.length:g.array.length/3-1,y=g.count>=65535?jx:Qx,w=new y(Math.ceil(v/3)*6,1),E=w.array;if(S!==null){const m=S.array;f=S.version;for(let x=0,R=0;x<v;x+=3){const T=m[x+0],C=m[x+1],I=m[x+2];E[R++]=T,E[R++]=C,E[R++]=C,E[R++]=I,E[R++]=I,E[R++]=T}}else{f=g.version;for(let m=0,x=0;m<v;m+=3){const R=m+0,T=m+1,C=m+2;E[x++]=R,E[x++]=T,E[x++]=T,E[x++]=C,E[x++]=C,E[x++]=R}}w.version=f;const M=s.get(_);M&&e.remove(M),s.set(_,w)}function d(_){const S=s.get(_);if(S){const g=_.index;g!==null&&S.version<g.version&&h(_)}else h(_);return s.get(_)}function p(){for(const _ in r){const S=r[_].deref();S!==void 0&&l(S)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function cA(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function u(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*o,p),t.update(d,i,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let S=0;for(let g=0;g<p;g++)S+=d[g];t.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function fA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function hA(n,e,t){const i=new WeakMap,r=new Ut;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let T=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var p=T;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let w=0;_===!0&&(w=1),S===!0&&(w=2),g===!0&&(w=3);let E=a.attributes.position.count*w,M=1;E>e.maxTextureSize&&(M=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const m=new Float32Array(E*M*4*h),x=new Kx(m,E,M,h);x.type=Ni,x.needsUpdate=!0;const R=w*4;for(let C=0;C<h;C++){const I=f[C],H=v[C],P=y[C],D=E*M*4*C;for(let G=0;G<I.count;G++){const F=G*R;_===!0&&(r.fromBufferAttribute(I,G),m[D+F+0]=r.x,m[D+F+1]=r.y,m[D+F+2]=r.z,m[D+F+3]=0),S===!0&&(r.fromBufferAttribute(H,G),m[D+F+4]=r.x,m[D+F+5]=r.y,m[D+F+6]=r.z,m[D+F+7]=0),g===!0&&(r.fromBufferAttribute(P,G),m[D+F+8]=r.x,m[D+F+9]=r.y,m[D+F+10]=r.z,m[D+F+11]=P.itemSize===4?r.w:1)}}d={count:h,texture:x,size:new pe(E,M)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let g=0;g<u.length;g++)_+=u[g];const S=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function dA(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const pA={[Xp]:"LINEAR_TONE_MAPPING",[Yp]:"REINHARD_TONE_MAPPING",[qp]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Kp]:"AGX_TONE_MAPPING",[Zp]:"NEUTRAL_TONE_MAPPING",[$p]:"CUSTOM_TONE_MAPPING"};function mA(n,e,t,i,r,s){const o=new zn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new zt;c.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ot([0,2,0,0,2,0],2));const h=new vy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new st(c,h),p=new vm(-1,1,1,-1,0,1);let _=null,S=null,g=!1,f,v=null,y=[],w=!1;this.setSize=function(E,M){o.setSize(E,M),a!==null&&a.setSize(E,M),l!==null&&l.setSize(E,M);for(let m=0;m<y.length;m++){const x=y[m];x.setSize&&x.setSize(E,M)}},this.setEffects=function(E){y=E,w=y.length>0&&y[0].isRenderPass===!0;const M=o.width,m=o.height;y.length>0&&a===null&&(a=new zn(M,m,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new zn(M,m,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const x=r===!0&&y.some(R=>R.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&u===null&&(u=new Lo(M,m),s===!0&&(u.format=Fr,u.type=Co)),o.dispose(),o.depthTexture=x?u:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let R=0;R<y.length;R++){const T=y[R];T.setSize&&T.setSize(M,m),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(u)}},this.begin=function(E,M){if(g||E.toneMapping===fr&&y.length===0)return!1;if(v=M,M!==null){const m=M.width,x=M.height;(o.width!==m||o.height!==x)&&this.setSize(m,x)}return w===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=fr,!0},this.hasRenderPass=function(){return w},this.end=function(E,M){E.toneMapping=f,g=!0;let m=o,x=a;for(let R=0;R<y.length;R++){const T=y[R];T.enabled!==!1&&(T.render(E,x,m,M),T.needsSwap!==!1&&(m=x,x=x===a?l:a))}if(_!==E.outputColorSpace||S!==E.toneMapping){_=E.outputColorSpace,S=E.toneMapping,h.defines={},ct.getTransfer(_)===_t&&(h.defines.SRGB_TRANSFER="");const R=pA[S];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=m.texture,E.setRenderTarget(v),E.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Ey=new Tn,Ty=new Lo(1,1),Ay=new oy(1),by=new Kx,Ry=new tw,Cy=new sy,kg=[],zg=[],Bg=new Float32Array(16),Hg=new Float32Array(9),Gg=new Float32Array(4);function Ho(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=kg[r];if(s===void 0&&(s=new Float32Array(r),kg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wc(n,e){let t=zg[e];t===void 0&&(t=new Int32Array(e),zg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function _A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function xA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function yA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Gg.set(i),n.uniformMatrix2fv(this.addr,!1,Gg),tn(t,i)}}function SA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Hg.set(i),n.uniformMatrix3fv(this.addr,!1,Hg),tn(t,i)}}function MA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Bg.set(i),n.uniformMatrix4fv(this.addr,!1,Bg),tn(t,i)}}function wA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function EA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function TA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function AA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function bA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function RA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function CA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function PA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Xc(n){return n.version===0&&(n.compareFunction=Wx,n.needsUpdate=!0),n}function LA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Xc(Ty):s=Ey,t.setTexture2D(e||s,r)}function IA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ry,r)}function NA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Xc(Ay):s=Cy,t.setTextureCube(e||s,r)}function DA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||by,r)}function UA(n){switch(n){case 5126:return gA;case 35664:return vA;case 35665:return _A;case 35666:return xA;case 35674:return yA;case 35675:return SA;case 35676:return MA;case 5124:case 35670:return wA;case 35667:case 35671:return EA;case 35668:case 35672:return TA;case 35669:case 35673:return AA;case 5125:return bA;case 36294:return RA;case 36295:return CA;case 36296:return PA;case 35678:case 36198:case 36298:case 36306:case 35682:return LA;case 35679:case 36299:case 36307:return IA;case 35680:case 36300:case 36308:case 36293:return NA;case 36289:case 36303:case 36311:case 36292:return DA}}function FA(n,e){n.uniform1fv(this.addr,e)}function OA(n,e){const t=Ho(e,this.size,2);n.uniform2fv(this.addr,t)}function kA(n,e){const t=Ho(e,this.size,3);n.uniform3fv(this.addr,t)}function zA(n,e){const t=Ho(e,this.size,4);n.uniform4fv(this.addr,t)}function BA(n,e){const t=Ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function HA(n,e){const t=Ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function GA(n,e){const t=Ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function VA(n,e){n.uniform1iv(this.addr,e)}function WA(n,e){n.uniform2iv(this.addr,e)}function XA(n,e){n.uniform3iv(this.addr,e)}function YA(n,e){n.uniform4iv(this.addr,e)}function qA(n,e){n.uniform1uiv(this.addr,e)}function $A(n,e){n.uniform2uiv(this.addr,e)}function KA(n,e){n.uniform3uiv(this.addr,e)}function ZA(n,e){n.uniform4uiv(this.addr,e)}function JA(n,e,t){const i=this.cache,r=e.length,s=Wc(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Xc(Ty):o=Ey;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function QA(n,e,t){const i=this.cache,r=e.length,s=Wc(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ry,s[o])}function jA(n,e,t){const i=this.cache,r=e.length,s=Wc(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Xc(Ay):o=Cy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function eb(n,e,t){const i=this.cache,r=e.length,s=Wc(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||by,s[o])}function tb(n){switch(n){case 5126:return FA;case 35664:return OA;case 35665:return kA;case 35666:return zA;case 35674:return BA;case 35675:return HA;case 35676:return GA;case 5124:case 35670:return VA;case 35667:case 35671:return WA;case 35668:case 35672:return XA;case 35669:case 35673:return YA;case 5125:return qA;case 36294:return $A;case 36295:return KA;case 36296:return ZA;case 35678:case 36198:case 36298:case 36306:case 35682:return JA;case 35679:case 36299:case 36307:return QA;case 35680:case 36300:case 36308:case 36293:return jA;case 36289:case 36303:case 36311:case 36292:return eb}}class nb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=UA(t.type)}}class ib{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tb(t.type)}}class rb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Zf=/(\w+)(\])?(\[|\.)?/g;function Vg(n,e){n.seq.push(e),n.map[e.id]=e}function sb(n,e,t){const i=n.name,r=i.length;for(Zf.lastIndex=0;;){const s=Zf.exec(i),o=Zf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Vg(t,u===void 0?new nb(a,n,e):new ib(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new rb(a),Vg(t,h)),t=h}}}class Hu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);sb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Wg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ob=37297;let ab=0;function lb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Xg=new et;function ub(n){ct._getMatrix(Xg,ct.workingColorSpace,n);const e=`mat3( ${Xg.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case gc:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+lb(n.getShaderSource(e),a)}else return s}function cb(n,e){const t=ub(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fb={[Xp]:"Linear",[Yp]:"Reinhard",[qp]:"Cineon",[Hc]:"ACESFilmic",[Kp]:"AgX",[Zp]:"Neutral",[$p]:"Custom"};function hb(n,e){const t=fb[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fu=new N;function db(){ct.getLuminanceCoefficients(fu);const n=fu.x.toFixed(4),e=fu.y.toFixed(4),t=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function mb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xa(n){return n!==""}function qg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $g(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function $d(n){return n.replace(vb,_b)}function _b(n,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $d(t)}const xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(n){return n.replace(xb,yb)}function yb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Sb={[Fu]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function Mb(n){return Sb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const wb={[el]:"ENVMAP_MODE_REFRACTION"};function Eb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Tb={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[N1]:"ENVMAP_BLENDING_MIX",[D1]:"ENVMAP_BLENDING_ADD"};function Ab(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Tb[n.combine]||"ENVMAP_BLENDING_NONE"}function bb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Mb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Eb(t),h=Ab(t),d=pb(t),p=mb(s),_=r.createProgram();let S,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),g.length>0&&(g+=`
`)):(S=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),g=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?it.tonemapping_pars_fragment:"",t.toneMapping!==fr?hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,cb("linearToOutputTexel",t.outputColorSpace),db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=$d(o),o=qg(o,t),o=$g(o,t),a=$d(a),a=qg(a,t),a=$g(a,t),o=Kg(o),a=Kg(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===$0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=f+S+o,y=f+g+a,w=Wg(r,r.VERTEX_SHADER,v),E=Wg(r,r.FRAGMENT_SHADER,y);r.attachShader(_,w),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function M(T){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(_)||"",I=r.getShaderInfoLog(w)||"",H=r.getShaderInfoLog(E)||"",P=C.trim(),D=I.trim(),G=H.trim();let F=!0,V=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,w,E);else{const z=Yg(r,w,"vertex"),W=Yg(r,E,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+z+`
`+W)}else P!==""?je("WebGLProgram: Program Info Log:",P):(D===""||G==="")&&(V=!1);V&&(T.diagnostics={runnable:F,programLog:P,vertexShader:{log:D,prefix:S},fragmentShader:{log:G,prefix:g}})}r.deleteShader(w),r.deleteShader(E),m=new Hu(r,_),x=gb(r,_)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let x;this.getAttributes=function(){return x===void 0&&M(this),x};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(_,ob)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ab++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=E,this}let Rb=0;class Cb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Pb(e),t.set(e,i)),i}}class Pb{constructor(e){this.id=Rb++,this.code=e,this.usedTimes=0}}function Lb(n){return n===Es||n===dc||n===pc}function Ib(n,e,t,i,r,s){const o=new Zx,a=new Cb,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,x,R,T,C,I){const H=T.fog,P=C.geometry,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||D,G),V=d[m.type];let z=i.precision;m.precision!==null&&(z=i.getMaxPrecision(m.precision),z!==m.precision&&je("WebGLProgram.getParameters:",m.precision,"not supported, using",z,"instead."));const W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Y=W!==void 0?W.length:0;let ge=0;P.morphAttributes.position!==void 0&&(ge=1),P.morphAttributes.normal!==void 0&&(ge=2),P.morphAttributes.color!==void 0&&(ge=3);let Ne,j,he,ve;if(V){const Ee=Wi[V];Ne=Ee.vertexShader,j=Ee.fragmentShader}else{Ne=m.vertexShader,j=m.fragmentShader;const Ee=a.getVertexShaderStage(m),nt=a.getFragmentShaderStage(m);a.update(m,Ee,nt),he=Ee.id,ve=nt.id}const xe=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),le=C.isInstancedMesh===!0,ze=C.isBatchedMesh===!0,ke=!!m.map,Ze=!!m.matcap,_e=!!F,Q=_e&&F.isPMREMTexture===!0,oe=!!m.aoMap,ee=!!m.lightMap,ae=!!m.bumpMap&&m.wireframe===!1,q=!!m.normalMap,de=!!m.displacementMap,ce=!!m.emissiveMap,qe=!!m.metalnessMap,Ye=!!m.roughnessMap,Oe=m.anisotropy>0,O=m.clearcoat>0,At=m.diffuseRoughness>0,Je=m.dispersion>0,vt=m.retroreflectivity>0,Pe=m.iridescence>0,xt=m.sheen>0,Be=m.transmission>0,Qe=Oe&&!!m.anisotropyMap,L=O&&!!m.clearcoatMap,A=O&&!!m.clearcoatNormalMap,$=O&&!!m.clearcoatRoughnessMap,me=At&&!!m.diffuseRoughnessMap,ue=Pe&&!!m.iridescenceMap,Ae=Pe&&!!m.iridescenceThicknessMap,Re=xt&&!!m.sheenColorMap,ie=xt&&!!m.sheenRoughnessMap,se=!!m.specularMap,we=!!m.specularColorMap,U=!!m.specularIntensityMap,re=Be&&!!m.transmissionMap,ne=Be&&!!m.thicknessMap,Ce=!!m.gradientMap,Te=!!m.alphaMap,k=m.alphaTest>0,J=!!m.alphaHash,fe=!!m.extensions;let X=fr;m.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(X=n.toneMapping);const ye=Q?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ge={shaderID:V,shaderType:m.type,shaderName:m.name,vertexShader:Ne,fragmentShader:j,defines:m.defines,customVertexShaderID:he,customFragmentShaderID:ve,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:z,batching:ze,batchingColor:ze&&C._colorsTexture!==null,instancing:le,instancingColor:le&&C.instanceColor!==null,instancingMorph:le&&C.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ke,matcap:Ze,envMap:_e,envMapMode:_e&&F.mapping,envMapPMREM:Q,envMapMaxLod:Q?ye.length-1:null,envMapSize:Q?ye[0].width:null,aoMap:oe,lightMap:ee,bumpMap:ae,normalMap:q,displacementMap:de,emissiveMap:ce,normalMapObjectSpace:q&&m.normalMapType===O1,normalMapTangentSpace:q&&m.normalMapType===Po,packedNormalMap:q&&m.normalMapType===Po&&Lb(m.normalMap.format),metalnessMap:qe,roughnessMap:Ye,anisotropy:Oe,anisotropyMap:Qe,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:At,diffuseRoughnessMap:me,dispersion:Je,retroreflection:vt,iridescence:Pe,iridescenceMap:ue,iridescenceThicknessMap:Ae,sheen:xt,sheenColorMap:Re,sheenRoughnessMap:ie,specularMap:se,specularColorMap:we,specularIntensityMap:U,transmission:Be,transmissionMap:re,thicknessMap:ne,gradientMap:Ce,opaque:m.transparent===!1&&m.blending===Na&&m.alphaToCoverage===!1,alphaMap:Te,alphaTest:k,alphaHash:J,combine:m.combine,mapUv:ke&&p(m.map.channel),aoMapUv:oe&&p(m.aoMap.channel),lightMapUv:ee&&p(m.lightMap.channel),bumpMapUv:ae&&p(m.bumpMap.channel),normalMapUv:q&&p(m.normalMap.channel),displacementMapUv:de&&p(m.displacementMap.channel),emissiveMapUv:ce&&p(m.emissiveMap.channel),metalnessMapUv:qe&&p(m.metalnessMap.channel),roughnessMapUv:Ye&&p(m.roughnessMap.channel),anisotropyMapUv:Qe&&p(m.anisotropyMap.channel),clearcoatMapUv:L&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(m.sheenRoughnessMap.channel),specularMapUv:se&&p(m.specularMap.channel),specularColorMapUv:we&&p(m.specularColorMap.channel),specularIntensityMapUv:U&&p(m.specularIntensityMap.channel),transmissionMapUv:re&&p(m.transmissionMap.channel),thicknessMapUv:ne&&p(m.thicknessMap.channel),alphaMapUv:Te&&p(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(q||Oe),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(ke||Te),fog:!!H,useFog:m.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&q===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ge,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:I.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:X,decodeVideoTexture:ke&&m.map.isVideoTexture===!0&&ct.getTransfer(m.map.colorSpace)===_t,decodeVideoTextureEmissive:ce&&m.emissiveMap.isVideoTexture===!0&&ct.getTransfer(m.emissiveMap.colorSpace)===_t,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Mn,flipSided:m.side===En,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:fe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&m.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function S(m){const x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(const R in m.defines)x.push(R),x.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(g(x,m),f(x,m),x.push(n.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()}function g(m,x){m.push(x.precision),m.push(x.outputColorSpace),m.push(x.envMapMode),m.push(x.envMapPMREM),m.push(x.envMapMaxLod),m.push(x.envMapSize),m.push(x.mapUv),m.push(x.alphaMapUv),m.push(x.lightMapUv),m.push(x.aoMapUv),m.push(x.bumpMapUv),m.push(x.normalMapUv),m.push(x.displacementMapUv),m.push(x.emissiveMapUv),m.push(x.metalnessMapUv),m.push(x.roughnessMapUv),m.push(x.anisotropyMapUv),m.push(x.clearcoatMapUv),m.push(x.clearcoatNormalMapUv),m.push(x.clearcoatRoughnessMapUv),m.push(x.diffuseRoughnessMapUv),m.push(x.iridescenceMapUv),m.push(x.iridescenceThicknessMapUv),m.push(x.sheenColorMapUv),m.push(x.sheenRoughnessMapUv),m.push(x.specularMapUv),m.push(x.specularColorMapUv),m.push(x.specularIntensityMapUv),m.push(x.transmissionMapUv),m.push(x.thicknessMapUv),m.push(x.combine),m.push(x.fogExp2),m.push(x.sizeAttenuation),m.push(x.morphTargetsCount),m.push(x.numSunLights),m.push(x.numDirLights),m.push(x.numPointLights),m.push(x.numSpotLights),m.push(x.numSpotLightMaps),m.push(x.numHemiLights),m.push(x.numRectAreaLights),m.push(x.numSunLightShadows),m.push(x.numDirLightShadows),m.push(x.numPointLightShadows),m.push(x.numSpotLightShadows),m.push(x.numSpotLightShadowsWithMaps),m.push(x.numLightProbes),m.push(x.numLightProbeGrids),m.push(x.shadowMapType),m.push(x.toneMapping),m.push(x.numClippingPlanes),m.push(x.numClipIntersection),m.push(x.depthPacking)}function f(m,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){const x=d[m.type];let R;if(x){const T=Wi[x];R=ul.clone(T.uniforms)}else R=m.uniforms;return R}function y(m,x){let R=c.get(x);return R!==void 0?++R.usedTimes:(R=new bb(n,x,m,r),u.push(R),c.set(x,R)),R}function w(m){if(--m.usedTimes===0){const x=u.indexOf(m);u[x]=u[u.length-1],u.pop(),c.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function M(){a.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:v,acquireProgram:y,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:M}}function Nb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Db(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Jg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,_,S,g,f){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:_,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:g,group:f},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=_,v.materialVariant=o(d),v.groupOrder=S,v.renderOrder=d.renderOrder,v.z=g,v.group=f),e++,v}function l(d,p,_,S,g,f,v){v.reversedDepth===!0&&(g=-g);const y=a(d,p,_,S,g,f);_.transmission>0?i.push(y):_.transparent===!0?r.push(y):t.push(y)}function u(d,p,_,S,g,f){const v=a(d,p,_,S,g,f);_.transmission>0?i.unshift(v):_.transparent===!0?r.unshift(v):t.unshift(v)}function c(d,p){t.length>1&&t.sort(d||Db),i.length>1&&i.sort(p||Jg),r.length>1&&r.sort(p||Jg)}function h(){for(let d=e,p=n.length;d<p;d++){const _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function Ub(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Qg,n.set(i,[o])):r>=s.length?(o=new Qg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ke};break;case"SpotLight":t={position:new N,direction:new N,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Ob(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let kb=0;function zb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bb(n){const e=new Fb,t=Ob(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new N);const r=new N,s=new mt,o=new mt;function a(u){let c=0,h=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,_=0,S=0,g=0,f=0,v=0,y=0,w=0,E=0,M=0,m=0,x=0,R=0,T=0;u.sort(zb);for(let I=0,H=u.length;I<H;I++){const P=u[I],D=P.color,G=P.intensity,F=P.distance;let V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Es?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=D.r*G,h+=D.g*G,d+=D.b*G;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],G);T++}else if(P.isSunLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,Y=t.get(P);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[_]=Y,i.sunShadowMap[_]=V;const ge=W.getViewportCount();for(let Ne=0;Ne<ge;Ne++)i.sunShadowMatrix[S+Ne]=W.getMatrix(Ne),i.sunShadowCascade[S+Ne]=W._cascadeData[Ne];S+=ge,_++}i.sun[p]=z,p++}else if(P.isDirectionalLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,Y=t.get(P);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=P.shadow.matrix,E++}i.directional[g]=z,g++}else if(P.isSpotLight){const z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(D).multiplyScalar(G),z.distance=F,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[v]=z;const W=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,W.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[v]=W.matrix,P.castShadow){const Y=t.get(P);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=V,m++}v++}else if(P.isRectAreaLight){const z=e.get(P);z.color.copy(D).multiplyScalar(G),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=z,y++}else if(P.isPointLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const W=P.shadow,Y=t.get(P);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,i.pointShadow[f]=Y,i.pointShadowMap[f]=V,i.pointShadowMatrix[f]=P.shadow.matrix,M++}i.point[f]=z,f++}else if(P.isHemisphereLight){const z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(G),z.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[w]=z,w++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==f||C.spotLength!==v||C.rectAreaLength!==y||C.hemiLength!==w||C.numSunShadows!==_||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==m||C.numSpotMaps!==x||C.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=f,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+x-R,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,C.sunLength=p,C.directionalLength=g,C.pointLength=f,C.spotLength=v,C.rectAreaLength=y,C.hemiLength=w,C.numSunShadows=_,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=m,C.numSpotMaps=x,C.numLightProbes=T,i.version=kb++)}function l(u,c){let h=0,d=0,p=0,_=0,S=0,g=0;const f=c.matrixWorldInverse;for(let v=0,y=u.length;v<y;v++){const w=u[v];if(w.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(f),h++}else if(w.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),d++}else if(w.isSpotLight){const E=i.spot[_];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),_++}else if(w.isRectAreaLight){const E=i.rectArea[S];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(f),o.identity(),s.copy(w.matrixWorld),s.premultiply(f),o.extractRotation(s),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),S++}else if(w.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(f),g++}}}return{setup:a,setupView:l,state:i}}function jg(n){const e=new Bb(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Hb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new jg(n),e.set(r,[a])):s>=o.length?(a=new jg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vb=`uniform sampler2D shadow_pass;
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
}`,Wb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Xb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ev=new mt,ua=new N,Jf=new N;function Yb(n,e,t){let i=new rl;const r=new pe,s=new pe,o=new Ut,a=new iE,l=new rE,u={},c=t.maxTextureSize,h={[Kr]:En,[En]:Kr,[Mn]:Mn},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Gb,fragmentShader:Vb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new zt;_.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new st(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let f=this.type;this.render=function(M,m,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Ix&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fu);const R=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(_s),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const H=f!==this.type;H&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=M.length;P<D;P++){const G=M[P],F=G.shadow;if(F===void 0){je("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const V=F.getFrameExtents();r.multiply(V),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/V.x),r.x=s.x*V.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/V.y),r.y=s.y*V.y,F.mapSize.y=s.y));const z=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||H===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===va){if(G.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new zn(r.x,r.y,{format:Es,type:kn,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new Lo(r.x,r.y,Ni),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=Zr,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=fn,F.map.depthTexture.magFilter=fn}else G.isPointLight?(F.map=new _m(r.x),F.map.depthTexture=new oy(r.x,Ki)):(F.map=new zn(r.x,r.y),F.map.depthTexture=new Lo(r.x,r.y,Ki)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=Zr,this.type===Fu?(F.map.depthTexture.compareFunction=z?Vx:Gx,F.map.depthTexture.minFilter=Xn,F.map.depthTexture.magFilter=Xn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=fn,F.map.depthTexture.magFilter=fn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const W=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,x);const Y=F.camera.layers.mask&4294967294?F.camera.layers:x.layers;for(let ge=0;ge<W;ge++){const Ne=F.getCamera(ge);if(G.isPointLight){const j=F.camera,he=F.matrix,ve=G.distance||j.far;ve!==j.far&&(j.far=ve,j.updateProjectionMatrix()),ua.setFromMatrixPosition(G.matrixWorld),j.position.copy(ua),Jf.copy(j.position),Jf.add(Wb[ge]),j.up.copy(Xb[ge]),j.lookAt(Jf),j.updateMatrixWorld(),he.makeTranslation(-ua.x,-ua.y,-ua.z),ev.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ev,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(F.map),n.clear());const j=F.getViewport(ge);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),I.viewport(o)}i=F.getFrustum(ge),w(m,x,Ne,G,Y,this.type)}F.isPointLightShadow!==!0&&this.type===va&&v(F,x),F.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(R,T,C)};function v(M,m){const x=e.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new zn(r.x,r.y,{format:Es,type:kn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,x,d,S,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,x,p,S,null)}function y(M,m,x,R){let T=null;const C=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)T=C;else if(T=x.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const I=T.uuid,H=m.uuid;let P=u[I];P===void 0&&(P={},u[I]=P);let D=P[H];D===void 0&&(D=T.clone(),P[H]=D,m.addEventListener("dispose",E)),T=D}if(T.visible=m.visible,T.wireframe=m.wireframe,R===va?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:h[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const I=n.properties.get(T);I.light=x}return T}function w(M,m,x,R,T,C){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===va)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);const P=e.update(M),D=M.material;if(Array.isArray(D)){const G=P.groups;for(let F=0,V=G.length;F<V;F++){const z=G[F],W=D[z.materialIndex];if(W&&W.visible){const Y=y(M,W,R,C);M.onBeforeShadow(n,M,m,x,P,Y,z),n.renderBufferDirect(x,null,P,Y,M,z),M.onAfterShadow(n,M,m,x,P,Y,z)}}}else if(D.visible){const G=y(M,D,R,C);M.onBeforeShadow(n,M,m,x,P,G,null),n.renderBufferDirect(x,null,P,G,M,null),M.onAfterShadow(n,M,m,x,P,G,null)}}const H=M.children;for(let P=0,D=H.length;P<D;P++)w(H[P],m,x,R,T,C)}function E(M){M.target.removeEventListener("dispose",E);for(const x in u){const R=u[x],T=M.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function qb(n,e){function t(){let U=!1;const re=new Ut;let ne=null;const Ce=new Ut(0,0,0,0);return{setMask:function(Te){ne!==Te&&!U&&(n.colorMask(Te,Te,Te,Te),ne=Te)},setLocked:function(Te){U=Te},setClear:function(Te,k,J,fe,X){X===!0&&(Te*=fe,k*=fe,J*=fe),re.set(Te,k,J,fe),Ce.equals(re)===!1&&(n.clearColor(Te,k,J,fe),Ce.copy(re))},reset:function(){U=!1,ne=null,Ce.set(-1,0,0,0)}}}function i(){let U=!1,re=!1,ne=null,Ce=null,Te=null;return{setReversed:function(k){if(re!==k){const J=e.get("EXT_clip_control");k?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),re=k;const fe=Te;Te=null,this.setClear(fe)}},getReversed:function(){return re},setTest:function(k){k?Se(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(k){ne!==k&&!U&&(n.depthMask(k),ne=k)},setFunc:function(k){if(re&&(k=q1[k]),Ce!==k){switch(k){case rd:n.depthFunc(n.NEVER);break;case sd:n.depthFunc(n.ALWAYS);break;case od:n.depthFunc(n.LESS);break;case ja:n.depthFunc(n.LEQUAL);break;case ad:n.depthFunc(n.EQUAL);break;case ld:n.depthFunc(n.GEQUAL);break;case ud:n.depthFunc(n.GREATER);break;case cd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=k}},setLocked:function(k){U=k},setClear:function(k){Te!==k&&(Te=k,re&&(k=1-k),n.clearDepth(k))},reset:function(){U=!1,ne=null,Ce=null,Te=null,re=!1}}}function r(){let U=!1,re=null,ne=null,Ce=null,Te=null,k=null,J=null,fe=null,X=null;return{setTest:function(ye){U||(ye?Se(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(ye){re!==ye&&!U&&(n.stencilMask(ye),re=ye)},setFunc:function(ye,Ge,Ee){(ne!==ye||Ce!==Ge||Te!==Ee)&&(n.stencilFunc(ye,Ge,Ee),ne=ye,Ce=Ge,Te=Ee)},setOp:function(ye,Ge,Ee){(k!==ye||J!==Ge||fe!==Ee)&&(n.stencilOp(ye,Ge,Ee),k=ye,J=Ge,fe=Ee)},setLocked:function(ye){U=ye},setClear:function(ye){X!==ye&&(n.clearStencil(ye),X=ye)},reset:function(){U=!1,re=null,ne=null,Ce=null,Te=null,k=null,J=null,fe=null,X=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},d={},p=new WeakMap,_=[],S=null,g=!1,f=null,v=null,y=null,w=null,E=null,M=null,m=null,x=new Ke(0,0,0),R=0,T=!1,C=null,I=null,H=null,P=null,D=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,V=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=V>=2);let W=null,Y={};const ge=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),j=new Ut().fromArray(ge),he=new Ut().fromArray(Ne);function ve(U,re,ne,Ce){const Te=new Uint8Array(4),k=n.createTexture();n.bindTexture(U,k),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ne;J++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(re+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return k}const xe={};xe[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(n.DEPTH_TEST),o.setFunc(ja),ae(!1),q(X0),Se(n.CULL_FACE),oe(_s);function Se(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function le(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function ze(U,re){return d[U]!==re?(n.bindFramebuffer(U,re),d[U]=re,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=re),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=re),!0):!1}function ke(U,re){let ne=_,Ce=!1;if(U){ne=p.get(re),ne===void 0&&(ne=[],p.set(re,ne));const Te=U.textures;if(ne.length!==Te.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let k=0,J=Te.length;k<J;k++)ne[k]=n.COLOR_ATTACHMENT0+k;ne.length=Te.length,Ce=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ne)}function Ze(U){return S!==U?(n.useProgram(U),S=U,!0):!1}const _e={[Js]:n.FUNC_ADD,[g1]:n.FUNC_SUBTRACT,[v1]:n.FUNC_REVERSE_SUBTRACT};_e[_1]=n.MIN,_e[x1]=n.MAX;const Q={[y1]:n.ZERO,[S1]:n.ONE,[M1]:n.SRC_COLOR,[Nx]:n.SRC_ALPHA,[R1]:n.SRC_ALPHA_SATURATE,[A1]:n.DST_COLOR,[E1]:n.DST_ALPHA,[w1]:n.ONE_MINUS_SRC_COLOR,[Dx]:n.ONE_MINUS_SRC_ALPHA,[b1]:n.ONE_MINUS_DST_COLOR,[T1]:n.ONE_MINUS_DST_ALPHA,[C1]:n.CONSTANT_COLOR,[P1]:n.ONE_MINUS_CONSTANT_COLOR,[L1]:n.CONSTANT_ALPHA,[I1]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(U,re,ne,Ce,Te,k,J,fe,X,ye){if(U===_s){g===!0&&(le(n.BLEND),g=!1);return}if(g===!1&&(Se(n.BLEND),g=!0),U!==m1){if(U!==f||ye!==T){if((v!==Js||E!==Js)&&(n.blendEquation(n.FUNC_ADD),v=Js,E=Js),ye)switch(U){case Na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vr:n.blendFunc(n.ONE,n.ONE);break;case Y0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case q0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",U);break}else switch(U){case Na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Y0:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case q0:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",U);break}y=null,w=null,M=null,m=null,x.set(0,0,0),R=0,f=U,T=ye}return}Te=Te||re,k=k||ne,J=J||Ce,(re!==v||Te!==E)&&(n.blendEquationSeparate(_e[re],_e[Te]),v=re,E=Te),(ne!==y||Ce!==w||k!==M||J!==m)&&(n.blendFuncSeparate(Q[ne],Q[Ce],Q[k],Q[J]),y=ne,w=Ce,M=k,m=J),(fe.equals(x)===!1||X!==R)&&(n.blendColor(fe.r,fe.g,fe.b,X),x.copy(fe),R=X),f=U,T=!1}function ee(U,re){U.side===Mn?le(n.CULL_FACE):Se(n.CULL_FACE);let ne=U.side===En;re&&(ne=!ne),ae(ne),U.blending===Na&&U.transparent===!1?oe(_s):oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const Ce=U.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(U){C!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),C=U)}function q(U){U!==d1?(Se(n.CULL_FACE),U!==I&&(U===X0?n.cullFace(n.BACK):U===p1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),I=U}function de(U){U!==H&&(F&&n.lineWidth(U),H=U)}function ce(U,re,ne){U?(Se(n.POLYGON_OFFSET_FILL),(P!==re||D!==ne)&&(P=re,D=ne,o.getReversed()&&(re=-re,ne=-ne),n.polygonOffset(re,ne))):le(n.POLYGON_OFFSET_FILL)}function qe(U){U?Se(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function Ye(U){U===void 0&&(U=n.TEXTURE0+G-1),W!==U&&(n.activeTexture(U),W=U)}function Oe(U,re,ne){ne===void 0&&(W===null?ne=n.TEXTURE0+G-1:ne=W);let Ce=Y[ne];Ce===void 0&&(Ce={type:void 0,texture:void 0},Y[ne]=Ce),(Ce.type!==U||Ce.texture!==re)&&(W!==ne&&(n.activeTexture(ne),W=ne),n.bindTexture(U,re||xe[U]),Ce.type=U,Ce.texture=re)}function O(){const U=Y[W];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function Je(){try{n.compressedTexImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function vt(){try{n.texSubImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function Qe(){try{n.texStorage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function L(){try{n.texStorage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function A(){try{n.texImage2D(...arguments)}catch(U){dt("WebGLState:",U)}}function $(){try{n.texImage3D(...arguments)}catch(U){dt("WebGLState:",U)}}function me(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function ue(U,re){h[U]!==re&&(n.pixelStorei(U,re),h[U]=re)}function Ae(U){j.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function Re(U){he.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function ie(U,re){let ne=u.get(re);ne===void 0&&(ne=new WeakMap,u.set(re,ne));let Ce=ne.get(U);Ce===void 0&&(Ce=n.getUniformBlockIndex(re,U.name),n.uniformBlockBinding(re,Ce,Ce),ne.set(U,Ce))}function se(U,re,ne){const Te=u.get(re).get(U);l[Te]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ne),l[Te]=ne)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},W=null,Y={},d={},l={},p=new WeakMap,_=[],S=null,g=!1,f=null,v=null,y=null,w=null,E=null,M=null,m=null,x=new Ke(0,0,0),R=0,T=!1,C=null,I=null,H=null,P=null,D=null,j.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Se,disable:le,bindFramebuffer:ze,drawBuffers:ke,useProgram:Ze,setBlending:oe,setMaterial:ee,setFlipSided:ae,setCullFace:q,setLineWidth:de,setPolygonOffset:ce,setScissorTest:qe,activeTexture:Ye,bindTexture:Oe,unbindTexture:O,compressedTexImage2D:At,compressedTexImage3D:Je,texImage2D:A,texImage3D:$,pixelStorei:ue,getParameter:me,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Qe,texStorage3D:L,texSubImage2D:vt,texSubImage3D:Pe,compressedTexSubImage2D:xt,compressedTexSubImage3D:Be,scissor:Ae,viewport:Re,reset:we}}function $b(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new pe,c=new WeakMap,h=new Set;let d;const p=new WeakMap,_=new Set,S=new FinalizationRegistry(L=>_.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,A){return g?new OffscreenCanvas(L,A):vc("canvas")}function v(L,A,$){let me=1;const ue=Qe(L);if((ue.width>$||ue.height>$)&&(me=$/Math.max(ue.width,ue.height)),me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Ae=Math.floor(me*ue.width),Re=Math.floor(me*ue.height);d===void 0&&(d=f(Ae,Re));const ie=A?f(Ae,Re):d;return ie.width=Ae,ie.height=Re,ie.getContext("2d").drawImage(L,0,0,Ae,Re),je("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ae+"x"+Re+")."),ie}else return"data"in L&&je("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function y(L){return L.generateMipmaps}function w(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,A,$,me,ue,Ae=!1){if(L!==null){if(n[L]!==void 0)return n[L];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Re;me&&(Re=e.get("EXT_texture_norm16"),Re||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=A;if(A===n.RED&&($===n.FLOAT&&(ie=n.R32F),$===n.HALF_FLOAT&&(ie=n.R16F),$===n.UNSIGNED_BYTE&&(ie=n.R8),$===n.UNSIGNED_SHORT&&Re&&(ie=Re.R16_EXT),$===n.SHORT&&Re&&(ie=Re.R16_SNORM_EXT)),A===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.R8UI),$===n.UNSIGNED_SHORT&&(ie=n.R16UI),$===n.UNSIGNED_INT&&(ie=n.R32UI),$===n.BYTE&&(ie=n.R8I),$===n.SHORT&&(ie=n.R16I),$===n.INT&&(ie=n.R32I)),A===n.RG&&($===n.FLOAT&&(ie=n.RG32F),$===n.HALF_FLOAT&&(ie=n.RG16F),$===n.UNSIGNED_BYTE&&(ie=n.RG8),$===n.UNSIGNED_SHORT&&Re&&(ie=Re.RG16_EXT),$===n.SHORT&&Re&&(ie=Re.RG16_SNORM_EXT)),A===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.RG8UI),$===n.UNSIGNED_SHORT&&(ie=n.RG16UI),$===n.UNSIGNED_INT&&(ie=n.RG32UI),$===n.BYTE&&(ie=n.RG8I),$===n.SHORT&&(ie=n.RG16I),$===n.INT&&(ie=n.RG32I)),A===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),$===n.UNSIGNED_INT&&(ie=n.RGB32UI),$===n.BYTE&&(ie=n.RGB8I),$===n.SHORT&&(ie=n.RGB16I),$===n.INT&&(ie=n.RGB32I)),A===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),$===n.UNSIGNED_INT&&(ie=n.RGBA32UI),$===n.BYTE&&(ie=n.RGBA8I),$===n.SHORT&&(ie=n.RGBA16I),$===n.INT&&(ie=n.RGBA32I)),A===n.RGB&&($===n.UNSIGNED_SHORT&&Re&&(ie=Re.RGB16_EXT),$===n.SHORT&&Re&&(ie=Re.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),A===n.RGBA){const se=Ae?gc:ct.getTransfer(ue);$===n.FLOAT&&(ie=n.RGBA32F),$===n.HALF_FLOAT&&(ie=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ie=se===_t?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Re&&(ie=Re.RGBA16_EXT),$===n.SHORT&&Re&&(ie=Re.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function m(L,A){let $;return L?A===null||A===Ki||A===Co?$=n.DEPTH24_STENCIL8:A===Ni?$=n.DEPTH32F_STENCIL8:A===nl&&($=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ki||A===Co?$=n.DEPTH_COMPONENT24:A===Ni?$=n.DEPTH_COMPONENT32F:A===nl&&($=n.DEPTH_COMPONENT16),$}function x(L,A){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==fn&&L.minFilter!==Xn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function R(L){const A=new WeakRef(L);i.get(L).__ref=A,_.add(A),S.register(L,A,A)}function T(L){const A=i.get(L).__ref;A!==void 0&&(_.delete(A),S.unregister(A))}function C(L){H(L.target)}function I(L){P(L.target)}function H(L){L.removeEventListener("dispose",C),T(L),G(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&h.delete(L)}function P(L){L.removeEventListener("dispose",I),T(L),V(L)}function D(){for(const L of _){const A=L.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):H(A))}_.clear(),h.clear()}function G(L){const A=i.get(L);if(A.__webglInit===void 0)return;const $=L.source,me=p.get($);if(me){const ue=me[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&F(L),Object.keys(me).length===0&&p.delete($)}i.remove(L)}function F(L){const A=i.get(L);n.deleteTexture(A.__webglTexture);const $=L.source,me=p.get($);delete me[A.__cacheKey],o.memory.textures--}function V(L){const A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();const $=L.depthTexture;if($&&$.renderTarget===L&&H($),L.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(A.__webglFramebuffer[ue]))for(let Ae=0;Ae<A.__webglFramebuffer[ue].length;Ae++)n.deleteFramebuffer(A.__webglFramebuffer[ue][Ae]);else n.deleteFramebuffer(A.__webglFramebuffer[ue]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ue])}else{if(Array.isArray(A.__webglFramebuffer))for(let ue=0;ue<A.__webglFramebuffer.length;ue++)n.deleteFramebuffer(A.__webglFramebuffer[ue]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ue=0;ue<A.__webglColorRenderbuffer.length;ue++)A.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ue]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const me=L.textures;for(let ue=0,Ae=me.length;ue<Ae;ue++){const Re=i.get(me[ue]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(me[ue])}i.remove(L)}let z=0;function W(){z=0}function Y(){return z}function ge(L){z=L}function Ne(){const L=z;return L>=r.maxTextures&&je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,L}function j(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function he(L,A){const $=i.get(L);if(L.isVideoTexture&&xt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const me=L.image;if(me===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ee($,L,A);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+A)}function ve(L,A){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){ee($,L,A);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+A)}function xe(L,A){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){ee($,L,A);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+A)}function Se(L,A){const $=i.get(L);if(L.version>0&&$.__version!==L.version){ae($,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+A)}const le={[tl]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[fd]:n.MIRRORED_REPEAT},ze={[fn]:n.NEAREST,[U1]:n.NEAREST_MIPMAP_NEAREST,[Fl]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[Sf]:n.LINEAR_MIPMAP_NEAREST,[Ur]:n.LINEAR_MIPMAP_LINEAR},ke={[z1]:n.NEVER,[Wx]:n.ALWAYS,[B1]:n.LESS,[Gx]:n.LEQUAL,[H1]:n.EQUAL,[Vx]:n.GEQUAL,[G1]:n.GREATER,[V1]:n.NOTEQUAL};function Ze(L,A){if(A.type===Ni&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Xn||A.magFilter===Sf||A.magFilter===Fl||A.magFilter===Ur||A.minFilter===Xn||A.minFilter===Sf||A.minFilter===Fl||A.minFilter===Ur)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,le[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,le[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,le[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ze[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ze[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ke[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fn||A.minFilter!==Fl&&A.minFilter!==Ur||A.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function _e(L,A){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C),R(A));const me=A.source;let ue=p.get(me);ue===void 0&&(ue={},p.set(me,ue));const Ae=j(A);if(Ae!==L.__cacheKey){ue[Ae]===void 0&&(ue[Ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ue[Ae].usedTimes++;const Re=ue[L.__cacheKey];Re!==void 0&&(ue[L.__cacheKey].usedTimes--,Re.usedTimes===0&&F(A)),L.__cacheKey=Ae,L.__webglTexture=ue[Ae].texture}return $}function Q(L,A,$){return Math.floor(Math.floor(L/$)/A)}function oe(L,A,$,me){const Ae=L.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,$,me,A.data);else{Ae.sort((U,re)=>U.start-re.start);let Re=0;for(let U=1;U<Ae.length;U++){const re=Ae[Re],ne=Ae[U],Ce=re.start+re.count,Te=Q(ne.start,A.width,4),k=Q(re.start,A.width,4);ne.start<=Ce+1&&Te===k&&Q(ne.start+ne.count-1,A.width,4)===Te?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++Re,Ae[Re]=ne)}Ae.length=Re+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let U=0,re=Ae.length;U<re;U++){const ne=Ae[U],Ce=Math.floor(ne.start/4),Te=Math.ceil(ne.count/4),k=Ce%A.width,J=Math.floor(Ce/A.width),fe=Te,X=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,k),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,k,J,fe,X,$,me,A.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function ee(L,A,$){let me=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=n.TEXTURE_3D);const ue=_e(L,A),Ae=A.source;t.bindTexture(me,L.__webglTexture,n.TEXTURE0+$);const Re=i.get(Ae);if(Ae.version!==Re.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const X=ct.getPrimaries(ct.workingColorSpace),ye=A.colorSpace===Ir?null:ct.getPrimaries(A.colorSpace),Ge=A.colorSpace===Ir||X===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let se=v(A.image,!1,r.maxTextureSize);se=Be(A,se);const we=s.convert(A.format,A.colorSpace),U=s.convert(A.type);let re=M(A.internalFormat,we,U,A.normalized,A.colorSpace,A.isVideoTexture);Ze(me,A);let ne;const Ce=A.mipmaps,Te=A.isVideoTexture!==!0,k=Re.__version===void 0||ue===!0,J=Ae.dataReady,fe=x(A,se);if(A.isDepthTexture)re=m(A.format===Fr,A.type),k&&(Te?t.texStorage2D(n.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,we,U,null));else if(A.isDataTexture)if(Ce.length>0){Te&&k&&t.texStorage2D(n.TEXTURE_2D,fe,re,Ce[0].width,Ce[0].height);for(let X=0,ye=Ce.length;X<ye;X++)ne=Ce[X],Te?J&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ne.width,ne.height,we,U,ne.data):t.texImage2D(n.TEXTURE_2D,X,re,ne.width,ne.height,0,we,U,ne.data);A.generateMipmaps=!1}else Te?(k&&t.texStorage2D(n.TEXTURE_2D,fe,re,se.width,se.height),J&&oe(A,se,we,U)):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,we,U,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,re,Ce[0].width,Ce[0].height,se.depth);for(let X=0,ye=Ce.length;X<ye;X++)if(ne=Ce[X],A.format!==Yi)if(we!==null)if(Te){if(J)if(A.layerUpdates.size>0){const Ge=Ng(ne.width,ne.height,A.format,A.type);for(const Ee of A.layerUpdates){const nt=ne.data.subarray(Ee*Ge/ne.data.BYTES_PER_ELEMENT,(Ee+1)*Ge/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,Ee,ne.width,ne.height,1,we,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,se.depth,we,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,re,ne.width,ne.height,se.depth,0,ne.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,se.depth,we,U,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,re,ne.width,ne.height,se.depth,0,we,U,ne.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Te&&k&&t.texStorage2D(n.TEXTURE_2D,fe,re,Ce[0].width,Ce[0].height);for(let X=0,ye=Ce.length;X<ye;X++)ne=Ce[X],A.format!==Yi?we!==null?Te?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,ne.width,ne.height,we,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,X,re,ne.width,ne.height,0,ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?J&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ne.width,ne.height,we,U,ne.data):t.texImage2D(n.TEXTURE_2D,X,re,ne.width,ne.height,0,we,U,ne.data)}else if(A.isDataArrayTexture)if(Te){if(k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,re,se.width,se.height,se.depth),J)if(A.layerUpdates.size>0){const X=Ng(se.width,se.height,A.format,A.type);for(const ye of A.layerUpdates){const Ge=se.data.subarray(ye*X/se.data.BYTES_PER_ELEMENT,(ye+1)*X/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,se.width,se.height,1,we,U,Ge)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,we,U,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,we,U,se.data);else if(A.isData3DTexture)Te?(k&&t.texStorage3D(n.TEXTURE_3D,fe,re,se.width,se.height,se.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,we,U,se.data)):t.texImage3D(n.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,we,U,se.data);else if(A.isFramebufferTexture){if(k)if(Te)t.texStorage2D(n.TEXTURE_2D,fe,re,se.width,se.height);else{let X=se.width,ye=se.height;for(let Ge=0;Ge<fe;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,re,X,ye,0,we,U,null),X>>=1,ye>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const X=n.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),se.parentNode!==X){X.appendChild(se),h.add(A),X.onpaint=ye=>{const Ge=ye.changedElements;for(const Ee of h)Ge.includes(Ee.image)&&(Ee.needsUpdate=!0)},X.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{const Ge=n.RGBA,Ee=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,Ee,nt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Te&&k){const X=Qe(Ce[0]);t.texStorage2D(n.TEXTURE_2D,fe,re,X.width,X.height)}for(let X=0,ye=Ce.length;X<ye;X++)ne=Ce[X],Te?J&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,we,U,ne):t.texImage2D(n.TEXTURE_2D,X,re,we,U,ne);A.generateMipmaps=!1}else if(Te){if(k){const X=Qe(se);t.texStorage2D(n.TEXTURE_2D,fe,re,X.width,X.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,U,se)}else t.texImage2D(n.TEXTURE_2D,0,re,we,U,se);y(A)&&A.mipmapsAutoUpdate===!0&&w(me),Re.__version=Ae.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ae(L,A,$){if(A.image.length!==6)return;const me=_e(L,A),ue=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);const Ae=i.get(ue);if(ue.version!==Ae.__version||me===!0){t.activeTexture(n.TEXTURE0+$);const Re=ct.getPrimaries(ct.workingColorSpace),ie=A.colorSpace===Ir?null:ct.getPrimaries(A.colorSpace),se=A.colorSpace===Ir||Re===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const we=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,re=[];for(let Ee=0;Ee<6;Ee++)!we&&!U?re[Ee]=v(A.image[Ee],!0,r.maxCubemapSize):re[Ee]=U?A.image[Ee].image:A.image[Ee],re[Ee]=Be(A,re[Ee]);const ne=re[0],Ce=s.convert(A.format,A.colorSpace),Te=s.convert(A.type);let k=M(A.internalFormat,Ce,Te,A.normalized,A.colorSpace);const J=A.isVideoTexture!==!0,fe=Ae.__version===void 0||me===!0,X=ue.dataReady;let ye=x(A,ne);Ze(n.TEXTURE_CUBE_MAP,A);let Ge;if(A.isDepthTexture){if(k=m(A.format===Fr,A.type),fe)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,k,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,k,ne.width,ne.height,0,Ce,Te,null)}else if(we){J&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,k,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){Ge=re[Ee].mipmaps;for(let nt=0;nt<Ge.length;nt++){const wt=Ge[nt];A.format!==Yi?Ce!==null?J?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,wt.width,wt.height,Ce,wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,k,wt.width,wt.height,0,wt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,wt.width,wt.height,Ce,Te,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,k,wt.width,wt.height,0,Ce,Te,wt.data)}}}else{if(Ge=A.mipmaps,J&&fe){Ge.length>0&&ye++;const Ee=Qe(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,k,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(U){J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re[Ee].width,re[Ee].height,Ce,Te,re[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,k,re[Ee].width,re[Ee].height,0,Ce,Te,re[Ee].data);for(let nt=0;nt<Ge.length;nt++){const Ct=Ge[nt].image[Ee].image;J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,Ct.width,Ct.height,Ce,Te,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,k,Ct.width,Ct.height,0,Ce,Te,Ct.data)}}else{J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Ce,Te,re[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,k,Ce,Te,re[Ee]);for(let nt=0;nt<Ge.length;nt++){const wt=Ge[nt];J?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,Ce,Te,wt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,k,Ce,Te,wt.image[Ee])}}}y(A)&&A.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Ae.__version=ue.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function q(L,A,$,me,ue,Ae){const Re=s.convert($.format,$.colorSpace),ie=s.convert($.type),se=M($.internalFormat,Re,ie,$.normalized,$.colorSpace),we=i.get(A),U=i.get($);if(U.__renderTarget=A,!we.__hasExternalTextures){const re=Math.max(1,A.width>>Ae),ne=Math.max(1,A.height>>Ae);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ae,se,re,ne,A.depth,0,Re,ie,null):t.texImage2D(ue,Ae,se,re,ne,0,Re,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Pe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ue,U.__webglTexture,0,vt(A)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ue,U.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(L,A,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){const me=A.depthTexture,ue=me&&me.isDepthTexture?me.type:null,Ae=m(A.stencilBuffer,ue),Re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(A),Ae,A.width,A.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(A),Ae,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,L)}else{const me=A.textures;for(let ue=0;ue<me.length;ue++){const Ae=me[ue],Re=s.convert(Ae.format,Ae.colorSpace),ie=s.convert(Ae.type),se=M(Ae.internalFormat,Re,ie,Ae.normalized,Ae.colorSpace);Pe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(A),se,A.width,A.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(A),se,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,se,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(L,A,$){const me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(A.depthTexture);ue.__renderTarget=A;const Ae=me?A.depthTexture.image[0]:A.depthTexture.image;(!ue.__webglTexture||Ae.width!==A.width||Ae.height!==A.height)&&(Ae.width=A.width,Ae.height=A.height,A.depthTexture.needsUpdate=!0),me?Se(A.depthTexture,0):he(A.depthTexture,0);const Re=ue.__webglTexture,ie=vt(A),se=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,we=A.depthTexture.format===Fr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Zr)Pe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,se,Re,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,we,se,Re,0);else if(A.depthTexture.format===Fr)Pe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,se,Re,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,we,se,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(L){const A=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const me=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",ue)};me.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=me}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let me=0;me<6;me++)ce(A.__webglFramebuffer[me],L,me);else L.texture.mipmaps.length>0?ce(A.__webglFramebuffer[0],L,0):ce(A.__webglFramebuffer,L,0);else if($){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=n.createRenderbuffer(),de(A.__webglDepthbuffer[me],L,!1);else{const ue=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=A.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ae)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),de(A.__webglDepthbuffer,L,!1);else{const ue=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(L,A,$){const me=i.get(L);A!==void 0&&q(me.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&qe(L)}function Oe(L){const A=L.texture,$=i.get(L),me=i.get(A);L.addEventListener("dispose",I),R(L);const ue=L.textures,Ae=L.isWebGLCubeRenderTarget===!0,Re=ue.length>1;if(Re||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=A.version,o.memory.textures++),Ae){$.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0){$.__webglFramebuffer[ie]=[];for(let se=0;se<A.mipmaps.length;se++)$.__webglFramebuffer[ie][se]=n.createFramebuffer()}else $.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let ie=0;ie<A.mipmaps.length;ie++)$.__webglFramebuffer[ie]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Re)for(let ie=0,se=ue.length;ie<se;ie++){const we=i.get(ue[ie]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Pe(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ie=0;ie<ue.length;ie++){const se=ue[ie];$.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ie]);const we=s.convert(se.format,se.colorSpace),U=s.convert(se.type),re=M(se.internalFormat,we,U,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),ne=vt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,$.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),de($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,A);for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)q($.__webglFramebuffer[ie][se],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else q($.__webglFramebuffer[ie],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(A)?w(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let ie=0,se=ue.length;ie<se;ie++){const we=ue[ie],U=i.get(we);let re=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,U.__webglTexture),Ze(re,we),q($.__webglFramebuffer,L,we,n.COLOR_ATTACHMENT0+ie,re,0),y(we)&&w(re)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,me.__webglTexture),Ze(ie,A),A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)q($.__webglFramebuffer[se],L,A,n.COLOR_ATTACHMENT0,ie,se);else q($.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,ie,0);y(A)?w(ie):A.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&qe(L)}function O(L){const A=L.textures;for(let $=0,me=A.length;$<me;$++){const ue=A[$];if(y(ue)&&ue.mipmapsAutoUpdate===!0){const Ae=E(L),Re=i.get(ue).__webglTexture;t.bindTexture(Ae,Re),w(Ae),t.unbindTexture()}}}const At=[];function Je(L){if(L.samples>0){if(Pe(L)===!1){const A=L.textures,$=L.width,me=L.height;let ue=n.COLOR_BUFFER_BIT;const Ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(L),ie=A.length>1;if(ie)for(let we=0;we<A.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let we=0;we<A.length;we++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const U=i.get(A[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,$,me,0,0,$,me,ue,n.NEAREST),l===!0&&(At.length=0,At.push(n.COLOR_ATTACHMENT0+we),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&At.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let we=0;we<A.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const U=i.get(A[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function vt(L){return Math.min(r.maxSamples,L.samples)}function Pe(L){const A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xt(L){const A=o.render.frame;c.get(L)!==A&&(c.set(L,A),L.update())}function Be(L,A){const $=L.colorSpace,me=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==mc&&$!==Ir&&(ct.getTransfer($)===_t?(me!==Yi||ue!==ni)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",$)),A}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Ne,this.resetTextureUnits=W,this.getTextureUnits=Y,this.setTextureUnits=ge,this.setTexture2D=he,this.setTexture2DArray=ve,this.setTexture3D=xe,this.setTextureCube=Se,this.rebindTextures=Ye,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Pe,this.dispose=D}function Kb(n,e){function t(i,r=Ir){let s;const o=ct.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===Qp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fx)return n.BYTE;if(i===Ox)return n.SHORT;if(i===nl)return n.UNSIGNED_SHORT;if(i===Jp)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Bx)return n.ALPHA;if(i===Hx)return n.RGB;if(i===Yi)return n.RGBA;if(i===Zr)return n.DEPTH_COMPONENT;if(i===Fr)return n.DEPTH_STENCIL;if(i===em)return n.RED;if(i===tm)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===nm)return n.RG_INTEGER;if(i===im)return n.RGBA_INTEGER;if(i===Ou||i===ku||i===zu||i===Bu)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ou)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ku)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ou)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ku)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hd||i===dd||i===pd||i===md)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===hd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===md)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gd||i===vd||i===_d||i===xd||i===yd||i===dc||i===Sd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gd||i===vd)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_d)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===xd)return s.COMPRESSED_R11_EAC;if(i===yd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===dc)return s.COMPRESSED_RG11_EAC;if(i===Sd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Md||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Nd||i===Dd||i===Ud)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Md)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ed)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Td)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ad)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ld)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Id)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ud)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fd||i===Od||i===kd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Fd)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Od)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zd||i===Bd||i===pc||i===Hd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Bd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jb=`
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

}`;class Qb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ay(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Fn({vertexShader:Zb,fragmentShader:Jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jb extends Ps{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,_=null;const S=typeof XRWebGLBinding<"u",g=new Qb,f={},v=t.getContextAttributes();let y=null,w=null;const E=[],M=[],m=new pe;let x=null,R=null;const T=new Vn;T.viewport=new Ut;const C=new Vn;C.viewport=new Ut;const I=[T,C],H=new uE;let P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=E[j];return he===void 0&&(he=new Pf,E[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=E[j];return he===void 0&&(he=new Pf,E[j]=he),he.getGripSpace()},this.getHand=function(j){let he=E[j];return he===void 0&&(he=new Pf,E[j]=he),he.getHandSpace()};function G(j){const he=M.indexOf(j.inputSource);if(he===-1)return;const ve=E[he];ve!==void 0&&(ve.update(j.inputSource,j.frame,u||o),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",V);for(let j=0;j<E.length;j++){const he=M[j];he!==null&&(M[j]=null,E[j].disconnect(he))}P=null,D=null,g.reset();for(const j in f)delete f[j];if(e.setRenderTarget(y),p=null,d=null,h=null,r=null,w=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(m.width,m.height,!1),R!==null){const j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",F),r.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,xe=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Fr:Zr,xe=v.stencil?Co:Ki);const le={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(le),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new zn(d.textureWidth,d.textureHeight,{format:Yi,type:ni,depthTexture:new Lo(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new zn(p.framebufferWidth,p.framebufferHeight,{format:Yi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ne.setContext(r),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(j){for(let he=0;he<j.removed.length;he++){const ve=j.removed[he],xe=M.indexOf(ve);xe>=0&&(M[xe]=null,E[xe].disconnect(ve))}for(let he=0;he<j.added.length;he++){const ve=j.added[he];let xe=M.indexOf(ve);if(xe===-1){for(let le=0;le<E.length;le++)if(le>=M.length){M.push(ve),xe=le;break}else if(M[le]===null){M[le]=ve,xe=le;break}if(xe===-1)break}const Se=E[xe];Se&&Se.connect(ve)}}function z(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let he=j.near,ve=j.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),H.near=C.near=T.near=he,H.far=C.far=T.far=ve,(P!==H.near||D!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,D=H.far),H.layers.mask=j.layers.mask|6,T.layers.mask=H.layers.mask&-5,C.layers.mask=H.layers.mask&-3;const xe=j.parent,Se=H.cameras;z(H,xe);for(let le=0;le<Se.length;le++)z(Se[le],xe);H.projectionMatrix.copy(T.projectionMatrix),H.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),W(j,H,xe)};function W(j,he,ve){ve===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=xc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(j){return f[j]};let Y=null;function ge(j,he){if(c=he.getViewerPose(u||o),_=he,c!==null){const ve=c.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let xe=!1;ve.length!==H.cameras.length&&(H.cameras.length=0,xe=!0);for(let ke=0;ke<ve.length;ke++){const Ze=ve[ke];let _e=null;if(p!==null)_e=p.getViewport(Ze);else{const oe=h.getViewSubImage(d,Ze);_e=oe.viewport,ke===0&&(e.setRenderTargetTextures(w,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(w))}let Q=I[ke];Q===void 0&&(Q=new Vn,Q.layers.enable(ke),Q.viewport=new Ut,I[ke]=Q),Q.matrix.fromArray(Ze.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ze.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(_e.x,_e.y,_e.width,_e.height),ke===0&&(H.matrix.copy(Q.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),xe===!0&&H.cameras.push(Q)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=i.getBinding();const ke=h.getDepthInformation(ve[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,r.renderState)}if(Se&&Se.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let ke=0;ke<ve.length;ke++){const Ze=ve[ke].camera;if(Ze){let _e=f[Ze];_e||(_e=new ay,f[Ze]=_e);const Q=h.getCameraImage(Ze);_e.sourceTexture=Q}}}}for(let ve=0;ve<E.length;ve++){const xe=M[ve],Se=E[ve];xe!==null&&Se!==void 0&&Se.update(xe,he,u||o)}Y&&Y(j,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),_=null}const Ne=new yy;Ne.setAnimationLoop(ge),this.setAnimationLoop=function(j){Y=j},this.dispose=function(){}}}const eR=new mt,Py=new et;Py.set(-1,0,0,0,1,0,0,0,1);function tR(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,gy(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,v,y,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),h(g,f)):f.isMeshPhongMaterial?(s(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,w)):f.isMeshMatcapMaterial?(s(g,f),_(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),S(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,v,y):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===En&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===En&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const v=e.get(f),y=v.envMap,w=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(eR.makeRotationFromEuler(w)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Py),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=y*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,v){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function S(g,f){const v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function nR(n,e,t,i){let r={},s={};function o(v,y){const w=y.program;i.uniformBlockBinding(v,w,r[v.id])}function a(v,y){let w=r[v.id];w===void 0&&(_(v),w=l(v),r[v.id]=w,v.addEventListener("dispose",g));const E=y.program;i.updateUBOMapping(v,E);const M=e.render.frame;s[v.id]!==M&&(u(v),s[v.id]=M)}function l(v){const y=n.createBuffer(),w=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(v){const y=r[v.id],w=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,m=w.length;M<m;M++){const x=w[M];if(Array.isArray(x))for(let R=0,T=x.length;R<T;R++)c(x[R],M,R,E);else c(x,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,y,w,E){if(d(v,y,w,E)===!0){const M=v.__offset,m=v.value;if(Array.isArray(m)){let x=0;for(let R=0;R<m.length;R++){const T=m[R],C=S(T,!0);h(T,v.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function h(v,y,w){typeof v=="number"||typeof v=="boolean"?y[w]=v:v.isMatrix3?(y[w]=v.elements[0],y[w+1]=v.elements[1],y[w+2]=v.elements[2],y[w+3]=0,y[w+4]=v.elements[3],y[w+5]=v.elements[4],y[w+6]=v.elements[5],y[w+7]=0,y[w+8]=v.elements[6],y[w+9]=v.elements[7],y[w+10]=v.elements[8],y[w+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-w),w):v.toArray(y,w)}function d(v,y,w,E){const M=v.value,m=y+"_"+w;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);const x=E[m];let R=!1;for(let T=0;T<M.length;T++)p(M[T],x,T)===!0&&(R=!0);return R}return p(M,E,m)}function p(v,y,w){if(y[w]===void 0)return typeof v=="number"||typeof v=="boolean"?y[w]=v:ArrayBuffer.isView(v)?y[w]=v.slice():y[w]=v.clone(),!0;{const E=y[w];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function _(v){const y=v.uniforms;let w=0;const E=16;for(let m=0,x=y.length;m<x;m++){const R=Array.isArray(y[m])?y[m]:[y[m]];for(let T=0,C=R.length;T<C;T++){const I=R[T],H=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(y[m])||Array.isArray(I.value);let D=w;for(let F=0,V=H.length;F<V;F++){const z=H[F],W=S(z,P),Y=w%E,ge=Y%W.boundary,Ne=Y+ge;w+=ge,Ne!==0&&E-Ne<W.storage&&(w+=E-Ne),F===0&&(D=w),w+=W.storage}const G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((w-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}const M=w%E;return M>0&&(w+=E-M),v.__size=w,v.__cache={},this}function S(v,y){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(v){const y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:f}}const iR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gi=null;function rR(){return Gi===null&&(Gi=new iy(iR,16,16,Es,kn),Gi.name="DFG_LUT",Gi.minFilter=Xn,Gi.magFilter=Xn,Gi.wrapS=ur,Gi.wrapT=ur,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}class sR{constructor(e={}){const{canvas:t=X1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ni}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const S=p,g=new Set([im,nm,tm]),f=new Set([ni,Ki,nl,Co,Qp,jp]),v=new Uint32Array(4),y=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let E=null,M=null;const m=[],x=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,I=null,H=null,P=null,D=null;this._outputColorSpace=ei;let G=0,F=0,V=null,z=-1,W=null;const Y=new Ut,ge=new Ut;let Ne=null;const j=new Ke(0);let he=0,ve=t.width,xe=t.height,Se=1,le=null,ze=null;const ke=new Ut(0,0,ve,xe),Ze=new Ut(0,0,ve,xe);let _e=!1;const Q=new rl,oe=new am;let ee=!1,ae=!1;const q=new mt,de=new N,ce=new Ut,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function Oe(){return V===null?Se:1}let O=i;function At(b,B){return t.getContext(b,B)}let Je,vt,Pe,xt,Be,Qe,L,A,$,me,ue,Ae,Re,ie,se,we,U,re,ne,Ce,Te,k,J;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wp}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),O===null){const B="webgl2";if(O=At(B,b),O===null)throw At(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(b){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),dt("WebGLRenderer: "+b.message),b}function fe(){Je=new lA(O),Je.init(),Te=new Kb(O,Je),vt=new J2(O,Je,e,Te),Pe=new qb(O,Je),vt.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),H=O.createFramebuffer(),P=O.createFramebuffer(),D=O.createFramebuffer(),xt=new fA(O),Be=new Nb,Qe=new $b(O,Je,Pe,Be,vt,Te,xt),L=new aA(T),A=new dE(O),k=new K2(O,A),$=new uA(O,A,xt,k),me=new dA(O,$,A,k,xt),re=new hA(O,vt,Qe),se=new Q2(Be),ue=new Ib(T,L,Je,vt,k,se),Ae=new tR(T,Be),Re=new Ub,ie=new Hb(Je),U=new $2(T,L,Pe,me,_,l),we=new Yb(T,me,vt),J=new nR(O,xt,vt,Pe),ne=new Z2(O,Je,xt),Ce=new cA(O,Je,xt),xt.programs=ue.programs,T.capabilities=vt,T.extensions=Je,T.properties=Be,T.renderLists=Re,T.shadowMap=we,T.state=Pe,T.info=xt}S!==ni&&(R=new mA(S,t.width,t.height,a,r,s));const X=new jb(T,O);this.xr=X,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=Je.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Je.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b!==void 0&&(Se=b,this.setSize(ve,xe,!1))},this.getSize=function(b){return b.set(ve,xe)},this.setSize=function(b,B,te=!0){if(X.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=b,xe=B,t.width=Math.floor(b*Se),t.height=Math.floor(B*Se),te===!0&&(t.style.width=b+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(ve*Se,xe*Se).floor()},this.setDrawingBufferSize=function(b,B,te){ve=b,xe=B,Se=te,t.width=Math.floor(b*te),t.height=Math.floor(B*te),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(S===ni){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Y)},this.getViewport=function(b){return b.copy(ke)},this.setViewport=function(b,B,te,K){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,B,te,K),Pe.viewport(Y.copy(ke).multiplyScalar(Oe()).round())},this.getScissor=function(b){return b.copy(Ze)},this.setScissor=function(b,B,te,K){b.isVector4?Ze.set(b.x,b.y,b.z,b.w):Ze.set(b,B,te,K),Pe.scissor(ge.copy(Ze).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(b){Pe.setScissorTest(_e=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){ze=b},this.getClearColor=function(b){return b.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,te=!0){let K=0;if(b){let Z=!1;if(V!==null){const Ie=V.texture.format;Z=g.has(Ie)}if(Z){const Ie=V.texture.type,Ve=f.has(Ie),Le=U.getClearColor(),Fe=U.getClearAlpha(),$e=Le.r,tt=Le.g,lt=Le.b;Ve?(v[0]=$e,v[1]=tt,v[2]=lt,v[3]=Fe,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=$e,y[1]=tt,y[2]=lt,y[3]=Fe,O.clearBufferiv(O.COLOR,0,y))}else K|=O.COLOR_BUFFER_BIT}B&&(K|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),I=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),U.dispose(),Re.dispose(),ie.dispose(),Qe.dispose(),Be.dispose(),L.dispose(),me.dispose(),$.dispose(),k.dispose(),J.dispose(),ue.dispose(),X.dispose(),X.removeEventListener("sessionstart",Qi),X.removeEventListener("sessionend",zi),Xt.stop()};function ye(b){b.preventDefault(),_c("WebGLRenderer: Context Lost."),C=!0}function Ge(){_c("WebGLRenderer: Context Restored."),C=!1;const b=xt.autoReset,B=we.enabled,te=we.autoUpdate,K=we.needsUpdate,Z=we.type;fe(),xt.autoReset=b,we.enabled=B,we.autoUpdate=te,we.needsUpdate=K,we.type=Z}function Ee(b){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){const B=b.target;B.removeEventListener("dispose",nt),wt(B)}function wt(b){Ct(b),Be.remove(b)}function Ct(b){const B=Be.get(b).programs;B!==void 0&&(B.forEach(function(te){ue.releaseProgram(te)}),b.isShaderMaterial&&ue.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,te,K,Z,Ie){B===null&&(B=qe);const Ve=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Le=Uy(b,B,te,K,Z);Pe.setMaterial(K,Ve);let Fe=te.index,$e=1;if(K.wireframe===!0){if(Fe=$.getWireframeAttribute(te),Fe===void 0)return;$e=2}const tt=te.drawRange,lt=te.attributes.position;let We=tt.start*$e,ut=(tt.start+tt.count)*$e;Ie!==null&&(We=Math.max(We,Ie.start*$e),ut=Math.min(ut,(Ie.start+Ie.count)*$e)),Fe!==null?(We=Math.max(We,0),ut=Math.min(ut,Fe.count)):lt!=null&&(We=Math.max(We,0),ut=Math.min(ut,lt.count));const Yt=ut-We;if(Yt<0||Yt===1/0)return;k.setup(Z,K,Le,te,Fe);let Et,Mt=ne;if(Fe!==null&&(Et=A.get(Fe),Mt=Ce,Mt.setIndex(Et)),Z.isMesh)K.wireframe===!0?(Pe.setLineWidth(K.wireframeLinewidth*Oe()),Mt.setMode(O.LINES)):Mt.setMode(O.TRIANGLES);else if(Z.isLine){let pn=K.linewidth;pn===void 0&&(pn=1),Pe.setLineWidth(pn*Oe()),Z.isLineSegments?Mt.setMode(O.LINES):Z.isLineLoop?Mt.setMode(O.LINE_LOOP):Mt.setMode(O.LINE_STRIP)}else Z.isPoints?Mt.setMode(O.POINTS):Z.isSprite&&Mt.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Mt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const pn=Z._multiDrawStarts,Xe=Z._multiDrawCounts,Rn=Z._multiDrawCount,gt=Fe?A.get(Fe).bytesPerElement:1,is=Be.get(K).currentProgram.getUniforms();for(let mn=0;mn<Rn;mn++)is.setValue(O,"_gl_DrawID",mn),Mt.render(pn[mn]/gt,Xe[mn])}else if(Z.isInstancedMesh)Mt.renderInstances(We,Yt,Z.count);else if(te.isInstancedBufferGeometry){const pn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Xe=Math.min(te.instanceCount,pn);Mt.renderInstances(We,Yt,Xe)}else Mt.render(We,Yt)};function Wt(b,B,te,K){I!==null&&b.isNodeMaterial&&I.setObject(K,b),ee===!0&&se.setState(b,te,!1),b.transparent===!0&&b.side===Mn&&b.forceSinglePass===!1?(b.side=En,b.needsUpdate=!0,Xo(b,B,K),b.side=Kr,b.needsUpdate=!0,Xo(b,B,K),b.side=Mn):Xo(b,B,K)}this.compile=function(b,B,te=null){te===null&&(te=b),I!==null&&I.renderStart(b,B,te),M=ie.get(te),M.init(B),x.push(M),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),b!==te&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),ae=this.localClippingEnabled,ee=se.init(this.clippingPlanes,ae),ee===!0&&se.setGlobalState(this.clippingPlanes,B),I!==null&&we.render(M.state.shadowsArray,te,B);const K=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ie=Z.material;if(Ie)if(Array.isArray(Ie))for(let Ve=0;Ve<Ie.length;Ve++){const Le=Ie[Ve];Wt(Le,te,B,Z),K.add(Le)}else Wt(Ie,te,B,Z),K.add(Ie)}),M=x.pop(),I!==null&&I.renderEnd(),K},this.compileAsync=function(b,B,te=null){const K=this.compile(b,B,te);return new Promise(Z=>{function Ie(){if(K.forEach(function(Ve){const Fe=Be.get(Ve).currentProgram;(Fe===void 0||Fe.isReady())&&K.delete(Ve)}),K.size===0){Z(b);return}setTimeout(Ie,10)}Je.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let bn=null;function Kn(b){bn&&bn(b)}function Qi(){Xt.stop()}function zi(){Xt.start()}const Xt=new yy;Xt.setAnimationLoop(Kn),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(b){bn=b,X.setAnimationLoop(b),b===null?Xt.stop():Xt.start()},X.addEventListener("sessionstart",Qi),X.addEventListener("sessionend",zi),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(b,B);const te=X.enabled===!0&&X.isPresenting===!0,K=R!==null&&(V===null||te)&&R.begin(T,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,B,V),M=ie.get(b,x.length),M.init(B),M.state.textureUnits=Qe.getTextureUnits(),x.push(M),q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?oe.setFromArrayCamera(B):Q.setFromProjectionMatrix(q,Di,B.reversedDepth),ae=this.localClippingEnabled,ee=se.init(this.clippingPlanes,ae),E=Re.get(b,m.length),E.init(),m.push(E),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){const Ve=T.xr.getDepthSensingMesh();Ve!==null&&Zn(Ve,B,-1/0,T.sortObjects)}Zn(b,B,0,T.sortObjects),E.finish(),I!==null&&I.updateLights(M.state.lightsArray),T.sortObjects===!0&&E.sort(le,ze),Ye=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ye&&U.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ee===!0&&se.beginShadows();const Z=M.state.shadowsArray;if(we.render(Z,b,B),ee===!0&&se.endShadows(),(K&&R.hasRenderPass())===!1){const Ve=E.opaque,Le=E.transmissive;if(M.setupLights(),B.isArrayCamera){const Fe=B.cameras;if(Le.length>0)for(let $e=0,tt=Fe.length;$e<tt;$e++){const lt=Fe[$e];ui(Ve,Le,b,lt)}Ye&&U.render(b);for(let $e=0,tt=Fe.length;$e<tt;$e++){const lt=Fe[$e];Si(E,b,lt,lt.viewport)}}else Le.length>0&&ui(Ve,Le,b,B),Ye&&U.render(b),Si(E,b,B)}V!==null&&F===0&&(Qe.updateMultisampleRenderTarget(V),Qe.updateRenderTargetMipmap(V)),K&&R.end(T),b.isScene===!0&&b.onAfterRender(T,b,B),k.resetDefaultState(),z=-1,W=null,x.pop(),x.length>0?(M=x[x.length-1],Qe.setTextureUnits(M.state.textureUnits),ee===!0&&se.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,I!==null&&I.renderEnd()};function Zn(b,B,te,K){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)te=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){const Ve=B.isArrayCamera?oe:Q;if(!b.frustumCulled||b.intersectsFrustum(Ve)){K&&ce.setFromMatrixPosition(b.matrixWorld).applyMatrix4(q);const Le=me.update(b),Fe=b.material;Fe.visible&&E.push(b,Le,Fe,te,ce.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){const Ve=B.isArrayCamera?oe:Q;if(!b.frustumCulled||b.intersectsFrustum(Ve)){const Le=me.update(b),Fe=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ce.copy(b.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ce.copy(Le.boundingSphere.center)),ce.applyMatrix4(b.matrixWorld).applyMatrix4(q)),Array.isArray(Fe)){const $e=Le.groups;for(let tt=0,lt=$e.length;tt<lt;tt++){const We=$e[tt],ut=Fe[We.materialIndex];ut&&ut.visible&&E.push(b,Le,ut,te,ce.z,We,B)}}else Fe.visible&&E.push(b,Le,Fe,te,ce.z,null,B)}}}const Ie=b.children;for(let Ve=0,Le=Ie.length;Ve<Le;Ve++)Zn(Ie[Ve],B,te,K)}function Si(b,B,te,K){const{opaque:Z,transmissive:Ie,transparent:Ve}=b;M.setupLightsView(te),ee===!0&&se.setGlobalState(T.clippingPlanes,te),K&&Pe.viewport(Y.copy(K)),Z.length>0&&Mi(Z,B,te),Ie.length>0&&Mi(Ie,B,te),Ve.length>0&&Mi(Ve,B,te),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function ui(b,B,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){const We=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new zn(1,1,{generateMipmaps:!0,type:We?kn:ni,minFilter:Ur,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Ie=M.state.transmissionRenderTarget[K.id],Ve=K.viewport||Y;Ie.setSize(Ve.z*T.transmissionResolutionScale,Ve.w*T.transmissionResolutionScale);const Le=T.getRenderTarget(),Fe=T.getActiveCubeFace(),$e=T.getActiveMipmapLevel();T.setRenderTarget(Ie),T.getClearColor(j),he=T.getClearAlpha(),he<1&&T.setClearColor(16777215,.5),T.clear(),Ye&&U.render(te);const tt=T.toneMapping;T.toneMapping=fr;const lt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),ee===!0&&se.setGlobalState(T.clippingPlanes,K),Mi(b,te,K),Qe.updateMultisampleRenderTarget(Ie),Qe.updateRenderTargetMipmap(Ie),Je.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ut=0,Yt=B.length;ut<Yt;ut++){const Et=B[ut],{object:Mt,geometry:pn,material:Xe,group:Rn}=Et;if(Xe.side===Mn&&Mt.layers.test(K.layers)){const gt=Xe.side;Xe.side=En,Xe.needsUpdate=!0,Cm(Mt,te,K,pn,Xe,Rn),Xe.side=gt,Xe.needsUpdate=!0,We=!0}}We===!0&&(Qe.updateMultisampleRenderTarget(Ie),Qe.updateRenderTargetMipmap(Ie))}T.setRenderTarget(Le,Fe,$e),T.setClearColor(j,he),lt!==void 0&&(K.viewport=lt),T.toneMapping=tt}function Mi(b,B,te){const K=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Ie=b.length;Z<Ie;Z++){const Ve=b[Z],{object:Le,geometry:Fe,group:$e}=Ve;let tt=Ve.material;tt.allowOverride===!0&&K!==null&&(tt=K),Le.layers.test(te.layers)&&Cm(Le,B,te,Fe,tt,$e)}}function Cm(b,B,te,K,Z,Ie){I!==null&&Z.isNodeMaterial&&I.setObject(b,Z),b.onBeforeRender(T,B,te,K,Z,Ie),b.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(T,B,te,K,b,Ie),Z.transparent===!0&&Z.side===Mn&&Z.forceSinglePass===!1?(Z.side=En,Z.needsUpdate=!0,T.renderBufferDirect(te,B,K,Z,b,Ie),Z.side=Kr,Z.needsUpdate=!0,T.renderBufferDirect(te,B,K,Z,b,Ie),Z.side=Mn):T.renderBufferDirect(te,B,K,Z,b,Ie),b.onAfterRender(T,B,te,K,Z,Ie)}function Pm(b){let B=0;for(const te of b)te.texture!==null&&B++;return B}function Xo(b,B,te){B.isScene!==!0&&(B=qe);const K=Be.get(b),Z=M.state.lights,Ie=M.state.shadowsArray,Ve=Z.state.version,Le=ue.getParameters(b,Z.state,Ie,B,te,M.state.lightProbeGridArray),Fe=ue.getProgramCacheKey(Le);let $e=K.programs;K.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,K.fog=B.fog;const tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;K.envMap=L.get(b.envMap||K.environment,tt),K.envMapRotation=K.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,$e===void 0&&(b.addEventListener("dispose",nt),$e=new Map,K.programs=$e,K.programVariants=new Map);let lt=$e.get(Fe);if(lt!==void 0){if(K.currentProgram===lt&&K.lightsStateVersion===Ve)return Im(b,Le),lt}else Le.uniforms=ue.getUniforms(b),I!==null&&b.isNodeMaterial&&I.build(b,te,Le),b.onBeforeCompile(Le,T),lt=ue.acquireProgram(Le,Fe),$e.set(Fe,lt),K.uniforms=Le.uniforms;const We=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(We.clippingPlanes=se.uniform),Im(b,Le),K.needsLights=Oy(b),K.lightsStateVersion=Ve,K.needsLights&&(We.ambientLightColor.value=Z.state.ambient,We.lightProbe.value=Z.state.probe,We.sunLights.value=Z.state.sun,We.sunLightShadows.value=Z.state.sunShadow,We.directionalLights.value=Z.state.directional,We.directionalLightShadows.value=Z.state.directionalShadow,We.spotLights.value=Z.state.spot,We.spotLightShadows.value=Z.state.spotShadow,We.rectAreaLights.value=Z.state.rectArea,We.ltc_1.value=Z.state.rectAreaLTC1,We.ltc_2.value=Z.state.rectAreaLTC2,We.pointLights.value=Z.state.point,We.pointLightShadows.value=Z.state.pointShadow,We.hemisphereLights.value=Z.state.hemi,We.sunShadowMatrix.value=Z.state.sunShadowMatrix,We.sunShadowCascade.value=Z.state.sunShadowCascade,We.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,We.spotLightMatrix.value=Z.state.spotLightMatrix,We.spotLightMap.value=Z.state.spotLightMap,We.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=Pm(M.state.lightProbeGridArray),K.currentProgram=lt,K.uniformsList=null,lt}function Dy(b,B,te,K,Z){const Ie=Be.get(b),Ve=Ie.currentProgram.id+","+K+","+Z;let Le=Ie.programVariants.get(Ve);return Le===void 0?(Le=Xo(b,B,te),Ie.programVariants.set(Ve,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=K,Ie.toneMapping=Z),Le}function Lm(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=Hu.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Im(b,B){const te=Be.get(b);te.outputColorSpace=B.outputColorSpace,te.batching=B.batching,te.batchingColor=B.batchingColor,te.instancing=B.instancing,te.instancingColor=B.instancingColor,te.instancingMorph=B.instancingMorph,te.skinning=B.skinning,te.morphTargets=B.morphTargets,te.morphNormals=B.morphNormals,te.morphColors=B.morphColors,te.morphTargetsCount=B.morphTargetsCount,te.numClippingPlanes=B.numClippingPlanes,te.numIntersection=B.numClipIntersection,te.vertexAlphas=B.vertexAlphas,te.vertexTangents=B.vertexTangents,te.toneMapping=B.toneMapping}function Uy(b,B,te,K,Z){B.isScene!==!0&&(B=qe),Qe.resetTextureUnits();const Ie=B.fog,Ve=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?B.environment:null,Le=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ct.workingColorSpace,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,$e=L.get(K.envMap||Ve,Fe),tt=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,lt=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!te.morphAttributes.position,ut=!!te.morphAttributes.normal,Yt=!!te.morphAttributes.color;let Et=fr;K.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Et=T.toneMapping);const Mt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,pn=Mt!==void 0?Mt.length:0,Xe=Be.get(K),Rn=M.state.lights;if(ee===!0&&(ae===!0||b!==W)){const Lt=b===W&&K.id===z;se.setState(K,b,Lt)}let gt=!1,is=!1;K.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Rn.state.version||Z.isBatchedMesh&&Xe.batching===!1||!Z.isBatchedMesh&&Xe.batching===!0||Z.isBatchedMesh&&Xe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Xe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Xe.instancing===!1||!Z.isInstancedMesh&&Xe.instancing===!0||Z.isSkinnedMesh&&Xe.skinning===!1||!Z.isSkinnedMesh&&Xe.skinning===!0||Z.isInstancedMesh&&Xe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Xe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Xe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Xe.instancingMorph===!1&&Z.morphTexture!==null||Xe.envMap!==$e||K.fog===!0&&Xe.fog!==Ie||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==se.numPlanes||Xe.numIntersection!==se.numIntersection)||Xe.vertexAlphas!==tt||Xe.vertexTangents!==lt||Xe.morphTargets!==We||Xe.morphNormals!==ut||Xe.morphColors!==Yt||Xe.morphTargetsCount!==pn||Xe.numLightProbeGrids!==Pm(M.state.lightProbeGridArray)?gt=!0:(Xe.outputColorSpace!==Le||Xe.toneMapping!==Et)&&(is=!0):(gt=!0,Xe.__version=K.version);let mn=Xe.currentProgram;(gt===!0||is===!0)&&(mn=is===!0?Dy(K,B,Z,Le,Et):Xo(K,B,Z),I&&K.isNodeMaterial&&I.onUpdateProgram(K,mn,Xe));let _l=!1,yr=!1,rs=!1;const ht=mn.getUniforms(),ln=Xe.uniforms;if(Pe.useProgram(mn.program)&&(_l=!0,yr=!0,rs=!0),K.id!==z&&(z=K.id,yr=!0),_l||W!==b){Pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ht.setValue(O,"projectionMatrix",b.projectionMatrix),ht.setValue(O,"viewMatrix",b.matrixWorldInverse);const nn=ht.map.cameraPosition;nn!==void 0&&nn.setValue(O,de.setFromMatrixPosition(b.matrixWorld)),vt.logarithmicDepthBuffer&&ht.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ht.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,yr=!0,rs=!0)}if(Xe.needsLights&&(Rn.state.sunShadowMap.length>0&&ht.setValue(O,"sunShadowMap",Rn.state.sunShadowMap,Qe),Rn.state.directionalShadowMap.length>0&&ht.setValue(O,"directionalShadowMap",Rn.state.directionalShadowMap,Qe),Rn.state.spotShadowMap.length>0&&ht.setValue(O,"spotShadowMap",Rn.state.spotShadowMap,Qe),Rn.state.pointShadowMap.length>0&&ht.setValue(O,"pointShadowMap",Rn.state.pointShadowMap,Qe)),Z.isSkinnedMesh){ht.setOptional(O,Z,"bindMatrix"),ht.setOptional(O,Z,"bindMatrixInverse");const Lt=Z.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(O,"boneTexture",Lt.boneTexture,Qe))}Z.isBatchedMesh&&(ht.setOptional(O,Z,"batchingTexture"),ht.setValue(O,"batchingTexture",Z._matricesTexture,Qe),ht.setOptional(O,Z,"batchingIdTexture"),ht.setValue(O,"batchingIdTexture",Z._indirectTexture,Qe),ht.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ht.setValue(O,"batchingColorTexture",Z._colorsTexture,Qe));const wi=te.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&re.update(Z,te,mn),(yr||Xe.receiveShadow!==Z.receiveShadow)&&(Xe.receiveShadow=Z.receiveShadow,ht.setValue(O,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&B.environment!==null&&(ln.envMapIntensity.value=B.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=rR()),yr){if(ht.setValue(O,"toneMappingExposure",T.toneMappingExposure),Xe.needsLights&&Fy(ln,rs),Ie&&K.fog===!0&&Ae.refreshFogUniforms(ln,Ie),Ae.refreshMaterialUniforms(ln,K,Se,xe,M.state.transmissionRenderTarget[b.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Lt=w;let nn=0;for(const ji of M.state.lightProbeGridArray)ji.texture!==null&&(Lt.textures[nn]=ji.texture,Lt.min[nn]=ji.boundingBox.min,Lt.max[nn]=ji.boundingBox.max,Lt.resolution[nn]=ji.resolution,nn++);for(const ji in Lt)Lt[ji].length=nn;ln.probesSH.value=Lt.textures,ln.probesMin.value=Lt.min,ln.probesMax.value=Lt.max,ln.probesResolution.value=Lt.resolution}Hu.upload(O,Lm(Xe),ln,Qe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Hu.upload(O,Lm(Xe),ln,Qe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ht.setValue(O,"center",Z.center),ht.setValue(O,"modelViewMatrix",Z.modelViewMatrix),ht.setValue(O,"normalMatrix",Z.normalMatrix),ht.setValue(O,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){const Lt=K.uniformsGroups;for(let nn=0,ji=Lt.length;nn<ji;nn++){const Dm=Lt[nn];J.update(Dm,mn),J.bind(Dm,mn)}}return mn}function Fy(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Oy(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,B,te){const K=Be.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=B,Be.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){const te=Be.get(b);te.__webglFramebuffer=B,te.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,te=0){V=b,G=B,F=te;let K=null,Z=!1,Ie=!1;if(b){const Le=Be.get(b);if(Le.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(O.FRAMEBUFFER,Le.__webglFramebuffer),Y.copy(b.viewport),ge.copy(b.scissor),Ne=b.scissorTest,Pe.viewport(Y),Pe.scissor(ge),Pe.setScissorTest(Ne),z=-1;return}else if(Le.__webglFramebuffer===void 0)Qe.setupRenderTarget(b);else if(Le.__hasExternalTextures)Qe.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const tt=b.depthTexture;if(Le.__boundDepthTexture!==tt){if(tt!==null&&Be.has(tt)&&(b.width!==tt.image.width||b.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(b)}}const Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);const $e=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[B])?K=$e[B][te]:K=$e[B],Z=!0):b.samples>0&&Qe.useMultisampledRTT(b)===!1?K=Be.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?K=$e[te]:K=$e,Y.copy(b.viewport),ge.copy(b.scissor),Ne=b.scissorTest}else Y.copy(ke).multiplyScalar(Se).floor(),ge.copy(Ze).multiplyScalar(Se).floor(),Ne=_e;if(te!==0&&(K=H),Pe.bindFramebuffer(O.FRAMEBUFFER,K)&&Pe.drawBuffers(b,K),Pe.viewport(Y),Pe.scissor(ge),Pe.setScissorTest(Ne),Z){const Le=Be.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Le.__webglTexture,te)}else if(Ie){const Le=B;for(let Fe=0;Fe<b.textures.length;Fe++){const $e=Be.get(b.textures[Fe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Fe,$e.__webglTexture,te,Le)}}else if(b!==null&&te!==0){const Le=Be.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Le.__webglTexture,te)}z=-1};function Nm(b){const B=Be.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=vt.textureFormatReadable(b.format),B.__typeReadable=vt.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,te,K,Z,Ie,Ve,Le=0){if(!(b&&b.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ve!==void 0&&(Fe=Fe[Ve],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Pe.bindFramebuffer(O.FRAMEBUFFER,Fe);try{const $e=b.textures[Le],tt=$e.format,lt=$e.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);const We=Nm($e);if(We.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-K&&te>=0&&te<=b.height-Z&&O.readPixels(B,te,K,Z,Te.convert(tt),Te.convert(lt),Ie)}finally{const $e=V!==null?Be.get(V).__webglFramebuffer:null;Pe.bindFramebuffer(O.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(b,B,te,K,Z,Ie,Ve,Le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ve!==void 0&&(Fe=Fe[Ve],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(B>=0&&B<=b.width-K&&te>=0&&te<=b.height-Z){Pe.bindFramebuffer(O.FRAMEBUFFER,Fe);const $e=b.textures[Le],tt=$e.format,lt=$e.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);const We=Nm($e);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.bufferData(O.PIXEL_PACK_BUFFER,Ie.byteLength,O.STREAM_READ),O.readPixels(B,te,K,Z,Te.convert(tt),Te.convert(lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Yt=V!==null?Be.get(V).__webglFramebuffer:null;Pe.bindFramebuffer(O.FRAMEBUFFER,Yt);const Et=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Y1(O,Et,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ie),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ut),O.deleteSync(Et),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,te=0){const K=Math.pow(2,-te),Z=Math.floor(b.image.width*K),Ie=Math.floor(b.image.height*K),Ve=B!==null?B.x:0,Le=B!==null?B.y:0;Qe.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,Ve,Le,Z,Ie),Pe.unbindTexture()},this.copyTextureToTexture=function(b,B,te=null,K=null,Z=0,Ie=0){let Ve,Le,Fe,$e,tt,lt,We,ut,Yt;const Et=b.isCompressedTexture?b.mipmaps[Ie]:b.image;if(te!==null)Ve=te.max.x-te.min.x,Le=te.max.y-te.min.y,Fe=te.isBox3?te.max.z-te.min.z:1,$e=te.min.x,tt=te.min.y,lt=te.isBox3?te.min.z:0;else{const ht=Math.pow(2,-Z);Ve=Math.floor(Et.width*ht),Le=Math.floor(Et.height*ht),b.isDataArrayTexture?Fe=Et.depth:b.isData3DTexture?Fe=Math.floor(Et.depth*ht):Fe=1,$e=0,tt=0,lt=0}K!==null?(We=K.x,ut=K.y,Yt=K.z):(We=0,ut=0,Yt=0);const Mt=Te.convert(B.format),pn=Te.convert(B.type);let Xe;B.isData3DTexture?(Qe.setTexture3D(B,0),Xe=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Qe.setTexture2DArray(B,0),Xe=O.TEXTURE_2D_ARRAY):(Qe.setTexture2D(B,0),Xe=O.TEXTURE_2D),Pe.activeTexture(O.TEXTURE0),Pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),Pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Pe.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);const Rn=Pe.getParameter(O.UNPACK_ROW_LENGTH),gt=Pe.getParameter(O.UNPACK_IMAGE_HEIGHT),is=Pe.getParameter(O.UNPACK_SKIP_PIXELS),mn=Pe.getParameter(O.UNPACK_SKIP_ROWS),_l=Pe.getParameter(O.UNPACK_SKIP_IMAGES);Pe.pixelStorei(O.UNPACK_ROW_LENGTH,Et.width),Pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et.height),Pe.pixelStorei(O.UNPACK_SKIP_PIXELS,$e),Pe.pixelStorei(O.UNPACK_SKIP_ROWS,tt),Pe.pixelStorei(O.UNPACK_SKIP_IMAGES,lt);const yr=b.isDataArrayTexture||b.isData3DTexture,rs=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){const ht=Be.get(b),ln=Be.get(B),wi=Be.get(ht.__renderTarget),Lt=Be.get(ln.__renderTarget);Pe.bindFramebuffer(O.READ_FRAMEBUFFER,wi.__webglFramebuffer),Pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let nn=0;nn<Fe;nn++)yr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,Z,lt+nn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(B).__webglTexture,Ie,Yt+nn)),O.blitFramebuffer($e,tt,$e+Ve,tt+Le,We,ut,We+Ve,ut+Le,O.DEPTH_BUFFER_BIT,O.NEAREST);Pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||Be.has(b)){const ht=Be.get(b),ln=Be.get(B);Pe.bindFramebuffer(O.READ_FRAMEBUFFER,P),Pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,D);for(let wi=0;wi<Fe;wi++)yr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ht.__webglTexture,Z,lt+wi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,Z),rs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,Ie,Yt+wi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,Ie),Z!==0?O.blitFramebuffer($e,tt,$e+Ve,tt+Le,We,ut,We+Ve,ut+Le,O.COLOR_BUFFER_BIT,O.NEAREST):rs?O.copyTexSubImage3D(Xe,Ie,We,ut,Yt+wi,$e,tt,Ve,Le):O.copyTexSubImage2D(Xe,Ie,We,ut,$e,tt,Ve,Le);Pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else rs?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Xe,Ie,We,ut,Yt,Ve,Le,Fe,Mt,pn,Et.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Xe,Ie,We,ut,Yt,Ve,Le,Fe,Mt,Et.data):O.texSubImage3D(Xe,Ie,We,ut,Yt,Ve,Le,Fe,Mt,pn,Et):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ie,We,ut,Ve,Le,Mt,pn,Et.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ie,We,ut,Et.width,Et.height,Mt,Et.data):O.texSubImage2D(O.TEXTURE_2D,Ie,We,ut,Ve,Le,Mt,pn,Et);Pe.pixelStorei(O.UNPACK_ROW_LENGTH,Rn),Pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt),Pe.pixelStorei(O.UNPACK_SKIP_PIXELS,is),Pe.pixelStorei(O.UNPACK_SKIP_ROWS,mn),Pe.pixelStorei(O.UNPACK_SKIP_IMAGES,_l),Ie===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Xe),Pe.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&Qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qe.setTextureCube(b,0):b.isData3DTexture?Qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qe.setTexture2DArray(b,0):Qe.setTexture2D(b,0),Pe.unbindTexture()},this.resetState=function(){G=0,F=0,V=null,Pe.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Gu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Go{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const oR=new vm(-1,1,1,-1,0,1);class aR extends zt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}}const lR=new aR;class xm{constructor(e){this._mesh=new st(lR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,oR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class uR extends Go{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Fn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ul.clone(e.uniforms),this.material=new Fn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class tv extends Go{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class cR extends Go{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class fR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new pe);this._width=i.width,this._height=i.height,t=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uR(Gu),this.copyPass.material.blending=_s,this.timer=new cE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}tv!==void 0&&(o instanceof tv?i=!0:o instanceof cR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const hu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class hR extends Go{constructor(){super(),this.isOutputPass=!0,this.uniforms=ul.clone(hu.uniforms),this.material=new vy({name:hu.name,uniforms:this.uniforms,vertexShader:hu.vertexShader,fragmentShader:hu.fragmentShader}),this._fsQuad=new xm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$p&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class dR extends Go{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ke}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const pR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Fo extends Go{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(s,o,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new zn(s,o,{type:kn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new zn(s,o,{type:kn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=pR;this.highPassUniforms=ul.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new pe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ul.clone(Gu.uniforms),this.blendMaterial=new Fn({uniforms:this.copyUniforms,vertexShader:Gu.vertexShader,fragmentShader:Gu.fragmentShader,premultipliedAlpha:!0,blending:vr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ke,this._oldClearAlpha=1,this._basic=new Ts,this._fsQuad=new xm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new pe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Fn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}}Fo.BlurDirectionX=new pe(1,0);Fo.BlurDirectionY=new pe(0,1);const cn=[{id:"drift",name:"Drift gear",does:"long, easy laps",teeth:22,radius:.6,enamel:2054736,pace:.5,thirst:1},{id:"quick",name:"Quick gear",does:"much faster laps",teeth:12,radius:.4,enamel:11875370,pace:1.5,thirst:1.5},{id:"ring",name:"Ring gear",does:"round in a ring",teeth:26,radius:.66,enamel:1851266,pace:1,thirst:1.1},{id:"eight",name:"Eight gear",does:"a figure of eight",teeth:20,radius:.56,enamel:11034378,pace:.8,thirst:1.1},{id:"tumble",name:"Tumble gear",does:"upside down",teeth:16,radius:.5,enamel:5909098,pace:.55,thirst:1}],ft=[{id:"sprats",spring:"Sprat spring",fish:"the sprats",key:"left",count:7,lasts:75,homeY:3.45,reach:.72,firstGear:3},{id:"carp",spring:"Main spring",fish:"the carp",key:"middle",count:3,lasts:90,homeY:2.85,reach:.9,firstGear:0},{id:"lanterns",spring:"Lantern spring",fish:"the lanternfish",key:"right",count:2,lasts:75,homeY:2.3,reach:1,firstGear:2}],In=1,mR=3.4,It={x:2.45,low:1.85,high:4.12,back:-.55,front:.95,floor:1.5,surface:4.36},ya=1.8;function nv(n){return n<=0?0:Math.min(1,.22+n/.42*.78)*Math.min(1,n/.02)}function Xr(n,e,t){return n<e?e:n>t?t:n}function vi(n,e){return 1-Math.exp(-n*e)}function Vo(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function gR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in h.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(h.attributes[_]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in h.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[_].length!==n[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(h.morphAttributes[_]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=h.index.count;else if(h.attributes.position!==void 0)_=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,_,c),u+=_}}if(t){let c=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let _=0;_<p.count;++_)h.push(p.getX(_)+c);c+=n[d].attributes.position.count}l.setIndex(h)}for(const c in s){const h=iv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const p=[];for(let S=0;S<o[c].length;++S)p.push(o[c][S][d]);const _=iv(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(_)}}}return l}function iv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new si(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let d=0,p=c.count;d<p;d++)for(let _=0;_<t;_++){const S=c.getComponent(d,_);a.setComponent(d+h,_,S)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function yi(n,e,t,i,r=!0){const s=n.canvas2d(e,t),o=s.getContext("2d");o&&i(o,e,t);const a=new yw(s);return r&&(a.colorSpace=ei),a.anisotropy=4,a}function Wo(n,e,t){return n.wrapS=tl,n.wrapT=tl,n.repeat.set(e,t),n}function vR(n,e){return Wo(yi(n,256,256,(t,i,r)=>{const s=Vo(e);t.fillStyle="#d8d8d8",t.fillRect(0,0,i,r);for(let o=0;o<26;o+=1){const a=20+s()*60,l=s()*i,u=s()*r,c=t.createRadialGradient(l,u,0,l,u,a);c.addColorStop(0,`rgba(90, 84, 72, ${(.1+s()*.16).toFixed(3)})`),c.addColorStop(1,"rgba(90, 84, 72, 0)"),t.fillStyle=c,t.fillRect(l-a,u-a,a*2,a*2)}for(let o=0;o<900;o+=1){const a=s()*r,l=s()*i;t.strokeStyle=s()<.5?"rgba(255, 255, 255, 0.12)":"rgba(40, 34, 26, 0.12)",t.beginPath(),t.moveTo(l,a),t.lineTo(l+20+s()*70,a+(s()-.5)*2),t.stroke()}}),1,1)}function Ly(n,e,t,i,r,s){return Wo(yi(n,1024,512,(o,a,l)=>{const u=Vo(e);o.fillStyle=t,o.fillRect(0,0,a,l),o.strokeStyle=i;for(let c=0;c<230;c+=1){const h=c/230*l+u()*3,d=2+u()*5,p=1+Math.floor(u()*2),_=Math.sin(h/l*Math.PI*2)*2;o.globalAlpha=.06+u()*.2,o.lineWidth=.6+u()*2.2,o.beginPath();for(let S=0;S<=a;S+=32)o.lineTo(S,h+Math.sin(S/a*Math.PI*2*p+_)*d);o.stroke()}o.globalAlpha=.25,o.lineWidth=1;for(let c=0;c<1100;c+=1){const h=u()*a,d=u()*l;o.beginPath(),o.moveTo(h,d),o.lineTo(h+6+u()*16,d),o.stroke()}o.globalAlpha=1}),r,s)}function _R(n){return Wo(yi(n,256,256,(e,t,i)=>{e.fillStyle="#c9c9c9",e.fillRect(0,0,t,i);const r=32;for(let s=9;s>=-1;s-=1)for(let o=-1;o<=9;o+=1){const a=o*r+(s%2===0?0:r/2),l=s*(r*.8)+4,u=e.createRadialGradient(a,l-4,2,a,l,r*.62);u.addColorStop(0,"#f6f6f6"),u.addColorStop(.75,"#cfcfcf"),u.addColorStop(1,"#6d6d6d"),e.fillStyle=u,e.beginPath(),e.arc(a,l,r*.6,0,Math.PI*2),e.fill()}}),2,1)}function xR(n){return Wo(yi(n,128,128,(e,t,i)=>{e.fillStyle="#e6e6e6",e.fillRect(0,0,t,i);for(let r=0;r<i;r+=16){const s=e.createLinearGradient(0,r,0,r+16);s.addColorStop(0,"#7d7d7d"),s.addColorStop(.35,"#ffffff"),s.addColorStop(1,"#8a8a8a"),e.fillStyle=s,e.fillRect(0,r,t,16)}}),3,3)}function yR(n){return Wo(yi(n,256,256,(e,t,i)=>{e.fillStyle="#24352f",e.fillRect(0,0,t,i),e.fillStyle="#2f463d";const r=(s,o,a,l)=>{e.save(),e.translate(s,o),e.rotate(a),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(l*.45,-l*.5,0,-l),e.quadraticCurveTo(-l*.45,-l*.5,0,0),e.fill(),e.restore()};for(const[s,o]of[[64,88],[192,216]]){for(let a=-2;a<=2;a+=1)r(s,o,a*.62,58-Math.abs(a)*8);r(s,o,Math.PI,26)}e.strokeStyle="#1b2924",e.lineWidth=2;for(const s of[0,128,256])e.beginPath(),e.moveTo(s,0),e.lineTo(s,i),e.stroke()}),9,5)}function SR(n){return Wo(yi(n,256,256,(e,t,i)=>{const r=Vo(77);e.fillStyle="#8c7a58",e.fillRect(0,0,t,i);const s=["#b39d70","#6b5b40","#a08a62","#574a36","#c8b68c"];for(let o=0;o<1500;o+=1)e.fillStyle=s[Math.floor(r()*s.length)],e.beginPath(),e.ellipse(r()*t,r()*i,1.5+r()*4,1+r()*3,r()*3,0,Math.PI*2),e.fill()}),4,2)}function ym(n){return yi(n,128,128,(e,t,i)=>{const r=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.35,"rgba(255, 255, 255, 0.42)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=r,e.fillRect(0,0,t,i)})}function MR(n){return yi(n,512,256,(e,t,i)=>{e.clearRect(0,0,t,i);for(const[r,s,o]of[[40,34,.5],[92,12,.32],[372,56,.34],[452,14,.24]]){const a=e.createLinearGradient(0,0,0,i);a.addColorStop(0,`rgba(255, 255, 255, ${o})`),a.addColorStop(.8,"rgba(255, 255, 255, 0)"),e.fillStyle=a,e.beginPath(),e.moveTo(r+50,0),e.lineTo(r+50+s,0),e.lineTo(r+s-50,i),e.lineTo(r-50,i),e.fill()}})}const Qs=Math.PI*.78,Sa=Math.PI*1.44;function wR(n,e){return yi(n,256,256,(t,i,r)=>{const s=i/2;t.fillStyle="#efe4c8",t.fillRect(0,0,i,r);const o=t.createRadialGradient(s,s,30,s,s,s);o.addColorStop(0,"rgba(120, 90, 40, 0)"),o.addColorStop(1,"rgba(120, 90, 40, 0.45)"),t.fillStyle=o,t.fillRect(0,0,i,r),t.lineWidth=13,t.strokeStyle="#a8322a",t.beginPath(),t.arc(s,s,98,Qs,Qs+Sa*.2),t.stroke(),t.strokeStyle=e?"#b8862f":"#2e6a60",t.beginPath(),t.arc(s,s,98,Qs+Sa*.22,Qs+Sa),t.stroke(),t.strokeStyle="#2a2118";for(let a=0;a<=10;a+=1){const l=Qs+Sa*a/10;t.lineWidth=a%5===0?6:3,t.beginPath(),t.moveTo(s+Math.cos(l)*108,s+Math.sin(l)*108),t.lineTo(s+Math.cos(l)*(a%5===0?82:90),s+Math.sin(l)*(a%5===0?82:90)),t.stroke()}})}function ER(n,e,t){return yi(n,256,256,(i,r)=>{const s=r/2;if(i.fillStyle=`#${new Ke(t).getHexString()}`,i.fillRect(0,0,r,r),i.strokeStyle="#f7ecd2",i.fillStyle="#f7ecd2",i.lineCap="round",i.lineJoin="round",i.lineWidth=6,i.beginPath(),i.arc(s,s,112,0,Math.PI*2),i.stroke(),i.lineWidth=20,i.beginPath(),e==="drift"){for(const o of[98,156])i.moveTo(52,o),i.bezierCurveTo(84,o-44,100,o-44,128,o),i.bezierCurveTo(156,o+44,172,o+44,204,o);i.stroke()}else if(e==="quick"){for(const o of[66,128])i.moveTo(o,72),i.lineTo(o+58,128),i.lineTo(o,184);i.stroke()}else e==="ring"?(i.arc(s,s,58,.5,Math.PI*1.9),i.stroke(),i.beginPath(),i.moveTo(206,84),i.lineTo(194,138),i.lineTo(150,104),i.fill()):e==="eight"?(i.arc(86,s,38,0,Math.PI*2),i.moveTo(208,s),i.arc(170,s,38,0,Math.PI*2),i.stroke()):(i.ellipse(116,138,62,34,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(168,138),i.lineTo(214,106),i.lineTo(214,170),i.fill(),i.beginPath(),i.moveTo(96,166),i.lineTo(120,196),i.lineTo(142,164),i.fill(),i.fillStyle=`#${new Ke(t).getHexString()}`,i.beginPath(),i.arc(82,146,8,0,Math.PI*2),i.fill())})}function TR(n){return yi(n,512,256,(e,t,i)=>{e.fillStyle="#c99a45",e.fillRect(0,0,t,i),e.strokeStyle="#3a2610",e.lineWidth=6,e.strokeRect(16,16,t-32,i-32),e.fillStyle="#3a2610",e.textAlign="center",e.textBaseline="middle",e.font="700 74px Georgia, Times New Roman, serif",e.fillText("Clockwork",t/2,94,t-70),e.fillText("Aquarium",t/2,170,t-70)})}function AR(n,e,t){return yi(n,512,384,(i,r,s)=>{i.fillStyle=e,i.fillRect(0,0,r,s),i.strokeStyle=t,i.globalAlpha=.25,i.lineWidth=1;for(let o=0;o<r;o+=24)i.beginPath(),i.moveTo(o,0),i.lineTo(o,s),i.stroke();for(let o=0;o<s;o+=24)i.beginPath(),i.moveTo(0,o),i.lineTo(r,o),i.stroke();i.globalAlpha=.9,i.lineWidth=3,i.beginPath(),i.ellipse(230,180,130,66,0,0,Math.PI*2),i.moveTo(355,180),i.lineTo(430,120),i.lineTo(412,180),i.lineTo(430,240),i.closePath(),i.moveTo(190,120),i.quadraticCurveTo(240,60,290,126),i.stroke();for(const[o,a,l]of[[200,182,28],[250,176,20],[286,190,14],[140,166,8]])i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.moveTo(o+l*.4,a),i.arc(o,a,l*.4,0,Math.PI*2),i.stroke();i.lineWidth=2;for(let o=0;o<4;o+=1){i.beginPath(),i.moveTo(60,300+o*18);for(let a=60;a<200+o*30;a+=8)i.lineTo(a,300+o*18+(a*7+o*13)%9-4);i.stroke()}})}function bR(n){const e=vR(n,5),t=(r,s,o=.95)=>new St({color:r,roughness:s,metalness:o,map:e,bumpMap:e,bumpScale:.35}),i=Ly(n,11,"#5a2618","#1f0a06",1,1);return{brass:t(14262860,.38),oldBrass:t(9400384,.5),copper:t(12741698,.44),steel:t(13225684,.26),iron:t(3881532,.55,.8),mahogany:new St({map:i,bumpMap:i,bumpScale:.5,roughness:.42,metalness:.05}),scales:_R(n),ribs:xR(n),metal:e}}function RR(n){const e=new om,t=(o,a,l,u,c,h,d)=>{const p=new st(new Dn(l,u),new Ts({color:new Ke(o).multiplyScalar(a),side:Mn}));p.position.set(c,h,d),p.lookAt(0,0,0),e.add(p)},i=new st(new wn(24,14,24),new Ts({color:1907222,side:En}));e.add(i),t(16767392,9,5,5,2,6.5,2),t(16763274,2.2,9,1.2,0,2,11),t(10470632,3.2,3,5,-11,3,3),t(10470632,1.2,3,5,-11,3,-4),t(5913120,1.2,22,22,0,-6.8,.01);const r=new cl(n.renderer),s=r.fromScene(e,.03).texture;return r.dispose(),s}const CR=new ki,PR=new _r,LR=new N,IR=new N;class Qt{constructor(){this.piles=new Map}add(e,t,i={}){const r=t.index?t.toNonIndexed():t.clone();for(const o of["uv1","uv2","tangent","color"])r.hasAttribute(o)&&r.deleteAttribute(o);r.clearGroups(),r.applyMatrix4(new mt().compose(LR.set(i.x??0,i.y??0,i.z??0),PR.setFromEuler(CR.set(i.rx??0,i.ry??0,i.rz??0)),IR.set(i.sx??1,i.sy??1,i.sz??1)));const s=this.piles.get(e);return s?s.push(r):this.piles.set(e,[r]),this}build(e,t=!0,i=!0){const r=[];return this.piles.forEach((s,o)=>{const a=new st(gR(s),o);a.castShadow=t,a.receiveShadow=i,e.add(a),r.push(a)}),this.piles.clear(),r}}const rv=[{length:.52,high:[.022,.052,.088,.106,.1,.07,.012],wide:[.012,.03,.048,.058,.056,.042,.01],radial:16},{length:.92,high:[.045,.13,.225,.262,.225,.14,.02],wide:[.026,.062,.1,.118,.11,.08,.016],radial:22},{length:1.12,high:[.05,.12,.21,.28,.31,.26,.06],wide:[.036,.09,.16,.21,.23,.2,.05],radial:24}];function Ci(n,e){const t=Math.max(0,Math.min(1,e))*(n.length-1),i=Math.min(n.length-2,Math.floor(t)),r=t-i,s=r*r*(3-2*r);return n[i]*(1-s)+n[i+1]*s}function Qf(n,e,t,i){const s=[],o=[],a=[],l=[[e,0]];for(let h=0;h<=8;h+=1)l.push([e+(t-e)*h/8,1]);l.push([t,0]),l.forEach(([h,d])=>{for(let p=0;p<=n.radial;p+=1){const _=p/n.radial*Math.PI*2,S=Math.sin(_)<0?.9:1;s.push((h-i)*n.length*.74,Math.sin(_)*Ci(n.high,h)*S*d,Math.cos(_)*Ci(n.wide,h)*d),o.push(p/n.radial,h*n.length*1.5)}});const u=n.radial+1;for(let h=0;h<l.length-1;h+=1)for(let d=0;d<n.radial;d+=1){const p=h*u+d;a.push(p,p+u,p+1,p+1,p+u,p+u+1)}const c=new zt;return c.setAttribute("position",new ot(s,3)),c.setAttribute("uv",new ot(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function Ks(n,e){const t=new pm;t.moveTo(n[0][0],n[0][1]);const i=new dm(n.map(([s,o])=>new pe(s,o)));t.setFromPoints(i.getPoints(26));const r=new Vc(t,{depth:e,bevelEnabled:!1,curveSegments:6});return r.translate(0,0,-e/2),r}function NR(n){const e=h=>new Uo({color:h,map:n.scales,bumpMap:n.scales,bumpScale:1.1,metalness:.55,roughness:.32,clearcoat:.7,clearcoatRoughness:.2}),t=h=>new St({color:h,map:n.ribs,bumpMap:n.ribs,bumpScale:.8,metalness:.75,roughness:.36,side:Mn}),i=[e(14702138),e(15774270),e(4161456)],r=[t(15775864),t(14252346),t(14198864)],s=new St({color:16774360,emissive:16761962,emissiveIntensity:.5,roughness:.2}),o=new St({color:789e3,roughness:.15,metalness:.2}),a=new St({color:16771504,emissive:16758858,emissiveIntensity:2.4,roughness:.3}),l=rv.map((h,d)=>{const p=h.length,_=i[d],S=r[d],g=p*.74,f=.62,v=.3,y=(D,G,F)=>{D.add(n.brass,new Un(1,.09,8,26).rotateY(Math.PI/2),{x:F,sy:Ci(h.high,G)*.96,sz:Ci(h.wide,G)*.96,sx:p*.16})},w=new Dt,E=new Dt,M=new Dt,m=new Dt,x=new Qt().add(_,Qf(h,f,1,f)),R=.82;for(const D of[-1,1]){const G={x:(R-f)*g,y:Ci(h.high,R)*.3,z:D*Ci(h.wide,R)*.86},F=p*(d===2?.06:.052);x.add(n.brass,new Un(F,F*.3,8,18),G),x.add(s,new on(F*.96,14,10),{...G,sz:.6}),x.add(o,new on(F*.5,10,8),{x:G.x+F*.15,y:G.y,z:G.z+D*F*.45}),x.add(n.brass,new Un(p*.075,p*.008,6,14,Math.PI),{x:(.7-f)*g,y:0,z:D*Ci(h.wide,.7)*.97,rz:Math.PI/2})}if(d===2){const D=new sl([new N(.1,.24,0),new N(.24,.44,0),new N(.44,.44,0),new N(.5,.33,0)]);x.add(n.brass,new No(D,18,.012,7)),x.add(a,new on(.052,14,12),{x:.5,y:.27}),x.add(n.brass,new $t(.02,.045,.035,12),{x:.5,y:.325}),x.add(n.brass,new on(.17,16,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),{x:.16,y:-.07,sx:1.2,sz:.95})}x.build(w);const T=new Qt().add(_,Qf(h,v,f,.46));y(T,f,(f-.46)*g),y(T,v,(v-.46)*g);const C=Ci(h.high,.5);d===0&&T.add(S,Ks([[.1,C*.7],[.03,C+.07],[-.08,C+.06],[-.09,C*.7]],.008)),d===1&&(T.add(S,Ks([[.16,C*.8],[.02,C+.2],[-.2,C+.3],[-.13,C*.7]],.012)),T.add(S,Ks([[.1,-C*.75],[0,-C-.12],[-.17,-C-.2],[-.12,-C*.65]],.012))),d===2&&T.add(S,Ks([[-.06,C*.8],[-.1,C+.13],[-.24,C+.12],[-.24,C*.55]],.014)),T.build(E),new Qt().add(_,Qf(h,0,v,v)).build(M);const I=p*(d===1?.34:.27),H=new Qt().add(S,Ks([[.03,.02],[-I*.55,I*.85],[-I,I*.95],[-I*.68,0],[-I,-I*.95],[-I*.55,-I*.85],[.03,-.02]],p*.012));H.add(n.brass,new $t(p*.022,p*.022,p*.1,10)),H.build(m);const P=Ks([[.02,.01],[-.08*p*1.6,-.12*p*1.6],[-.2*p*1.6,-.13*p*1.6],[-.05*p,-.02]],p*.01);return{head:w,middle:E,rear:M,tail:m,side:P}}),u=new Qt;u.add(n.steel,new $t(.014,.014,.1,8),{y:.05});for(const h of[-1,1])u.add(n.steel,new Un(.045,.014,8,16),{x:h*.05,y:.13});const c=new Dt;return u.build(c),{make(h){const d=l[h],p=rv[h],_=p.length*.74,S=new Dt,g=d.middle.clone(),f=d.head.clone(),v=d.rear.clone(),y=d.tail.clone();f.position.x=(.62-.46)*_,v.position.x=(.3-.46)*_,y.position.x=-.3*_,v.add(y),g.add(f,v),S.add(g);const w=[-1,1].map(M=>{const m=new st(d.side,r[h]);return m.castShadow=!0,m.position.set(.12*_,-Ci(p.high,.55)*.3,M*Ci(p.wide,.55)*.92),g.add(m),m}),E=c.clone();return E.position.set(h===1?.12:.03,Ci(p.high,h===1?.62:.5)*.93,0),E.scale.setScalar(h===0?.62:h===1?.95:1.2),g.add(E),{group:S,pose(M,m,x){const R=.1+m*.26;f.rotation.y=Math.sin(M+1.4)*R*.45,v.rotation.y=Math.sin(M)*R,y.rotation.y=Math.sin(M-.9)*R*1.7,w[0].rotation.x=.7+Math.sin(M*.5)*.35*(.3+m),w[1].rotation.x=-.7-Math.sin(M*.5)*.35*(.3+m),E.rotation.y=x}}},setGlow(h){s.emissiveIntensity=.35+h*2.2,a.emissiveIntensity=1.6+h*2.6}}}const jf=3.42,sv=-.96,eh=.15;function Yr(n,e,t,i){const r=new pm,s=Math.min(.09,e*Math.PI/n*.62),o=e-s;for(let c=0;c<n;c+=1){const h=c/n*Math.PI*2,d=Math.PI*2/n,p=[[o,0],[o,.22],[e,.36],[e,.66],[o,.8]];for(const[_,S]of p){const g=Math.cos(h+d*S)*_,f=Math.sin(h+d*S)*_;c===0&&S===0?r.moveTo(g,f):r.lineTo(g,f)}}r.closePath();const a=o*.84,l=o*.56;for(let c=0;c<i;c+=1){const h=c/i*Math.PI*2+.16,d=(c+1)/i*Math.PI*2-.16,p=new Vd;p.absarc(0,0,a,h,d,!1),p.absarc(0,0,l,d,h,!0),p.closePath(),r.holes.push(p)}const u=new Vc(r,{depth:t,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:10});return u.translate(0,0,-t/2),u}function DR(n,e,t){const i=cn.map(o=>Yr(o.teeth,o.radius,.09,o.teeth>18?6:4)),r=cn.map(o=>{const a=ER(n,o.id,o.enamel);return new St({color:9211020,map:a,roughness:.7,metalness:0,bumpMap:a,bumpScale:.2,envMapIntensity:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.03})}),s=Yr(8,eh,.09,0);return[-1,0,1].map(o=>{const a=o*ya,l=new Dt;l.position.set(a,jf,sv),e.add(l);const u=new Qt;u.add(t.brass,new Un(.74,.045,10,48),{z:-.2}),u.add(t.iron,new Jr(.73,48),{z:-.215});for(let E=0;E<8;E+=1){const M=E/8*Math.PI*2+.2;u.add(t.brass,new on(.026,8,6),{x:Math.cos(M)*.82,y:Math.sin(M)*.82,z:-.2})}u.build(l,!1,!0);const c=new Dt;l.add(c);const h=cn.map((E,M)=>{const m=new Dt,x=new st(i[M],t.brass);x.castShadow=!0,x.receiveShadow=!0;const R=new st(new $t(E.radius*.52,E.radius*.56,.07,32).rotateX(Math.PI/2),t.copper);R.position.z=.06;const T=new st(new Jr(E.radius*.5,36),r[M]);return T.position.z=.097,m.add(x,R,T),c.add(m),{one:m,body:x,boss:R}}),d=new st(s,t.steel);d.castShadow=!0,l.add(d);const p=new st(new $t(.028,.028,1,10),t.oldBrass);p.castShadow=!0,l.add(p);let _=0,S=-1,g=0,f=o;const v=()=>h.forEach((E,M)=>{E.one.visible=M===_}),y=()=>{const E=cn[_].radius+eh-.035;d.position.y=-E;const M=1.5-jf;p.position.set(0,(-E+M)/2,-.03),p.scale.y=Math.max(.1,-E-M)};v(),y();const w={gear:_,world:new N(a,jf,sv+.1),radius:()=>cn[_].radius,swap(){S=(w.gear+1)%cn.length,w.gear=S},set(E){_=E,S=-1,g=0,w.gear=E,v(),y()},update(E,M){S>=0?(g=Math.min(1,g+E*4.2),g===1&&(_=S,S=-1,v(),y())):g>0&&(g=Math.max(0,g-E*3.4));const m=g*g*(3-2*g);c.position.z=-m*.26,c.scale.setScalar(1-m*.86);const x=cn[_];f+=M*(.6/x.radius);const R=h[_];R.body.rotation.z=f+m*3,R.boss.rotation.z=f,d.rotation.z=-f*(x.radius/eh);const T=R.one.children[2];T.rotation.z+=(Math.sin(f*2)*.12-T.rotation.z)*vi(8,E)}};return w})}const ca=new N;function fi(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ca.copy(e),ca[i]=0,ca.normalize();const u=.5*o/(o+a),c=1-ca.angleTo(n)/l;return Math.sign(ca[t])===1?c*u:a/(o+a)+u+u*(1-c)}class Zt extends wn{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new N,u=new N,c=new N(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,_=h.length/6,S=new N,g=.5/o;for(let f=0,v=0;f<h.length;f+=3,v+=2)switch(l.fromArray(h,f),u.copy(l),u.x-=Math.sign(u.x)*g,u.y-=Math.sign(u.y)*g,u.z-=Math.sign(u.z)*g,u.normalize(),h[f+0]=c.x*Math.sign(l.x)+u.x*s,h[f+1]=c.y*Math.sign(l.y)+u.y*s,h[f+2]=c.z*Math.sign(l.z)+u.z*s,d[f+0]=u.x,d[f+1]=u.y,d[f+2]=u.z,Math.floor(f/_)){case 0:S.set(1,0,0),p[v+0]=fi(S,u,"z","y",s,i),p[v+1]=1-fi(S,u,"y","z",s,t);break;case 1:S.set(-1,0,0),p[v+0]=1-fi(S,u,"z","y",s,i),p[v+1]=1-fi(S,u,"y","z",s,t);break;case 2:S.set(0,1,0),p[v+0]=1-fi(S,u,"x","z",s,e),p[v+1]=fi(S,u,"z","x",s,i);break;case 3:S.set(0,-1,0),p[v+0]=1-fi(S,u,"x","z",s,e),p[v+1]=1-fi(S,u,"z","x",s,i);break;case 4:S.set(0,0,1),p[v+0]=1-fi(S,u,"x","y",s,e),p[v+1]=1-fi(S,u,"y","x",s,t);break;case 5:S.set(0,0,-1),p[v+0]=fi(S,u,"x","y",s,e),p[v+1]=1-fi(S,u,"y","x",s,t);break}}static fromJSON(e){return new Zt(e.width,e.height,e.depth,e.segments,e.radius)}}const du=.74,UR=1.52,ti={left:-2.8,right:2.8,low:1.52,high:4.42,z:1.24};function FR(n,e,t){const i=new Qt;i.add(t.mahogany,new Zt(6.2,1.08,2.9,3,.06),{y:.72}),i.add(t.brass,new Zt(6.42,.13,3.1,2,.05),{y:.17}),i.add(t.brass,new Zt(6.36,.12,3.02,2,.05),{y:1.31}),i.add(t.brass,new Zt(6.02,.14,2.7,2,.05),{y:1.42});for(const x of[-2.9,2.9])for(const R of[-1.3,1.3])i.add(t.brass,new on(.17,18,12),{x,y:.05,z:R,sy:.75});for(const x of[-3,3])i.add(t.brass,new Zt(.12,.98,.12,2,.03),{x,y:.74,z:1.4});for(let x=0;x<22;x+=1)i.add(t.oldBrass,new on(.024,8,6),{x:-3.05+x/21*6.1,y:1.31,z:1.515});i.build(e);const r=TR(n),s=new St({map:r,bumpMap:r,bumpScale:1.2,metalness:.7,roughness:.36}),o=new st(new Zt(.7,.36,.04,2,.015),s);o.position.set(-ya/2-.035,du,1.47),o.receiveShadow=!0,e.add(o);const a=new Dt;a.position.set(ya/2+.035,du,1.44),a.scale.setScalar(.8),e.add(a);const l=new Qt;l.add(t.iron,new Dn(.76,.42),{z:.015});for(const x of[-1,1])l.add(t.brass,new Zt(.86,.05,.24,2,.02),{y:x*.235,z:.06}),l.add(t.brass,new Zt(.05,.5,.24,2,.02),{x:x*.405,z:.06});for(let x=0;x<17;x+=1)l.add(t.steel,new wn(.028,.13-x*.003,.014),{x:-.31+x*.0385,y:.12+x*.0015,z:.2,rx:.35});l.build(a,!1,!0);const u=new Dt,c=new Qt;c.add(t.brass,new $t(.135,.135,.7,30).rotateZ(Math.PI/2));const h=Vo(12);for(let x=0;x<120;x+=1){const R=h()*Math.PI*2;c.add(t.steel,new wn(.012,.03,.012),{x:-.31+Math.floor(h()*17)*.0385,y:Math.cos(R)*.142,z:Math.sin(R)*.142,rx:R})}c.build(u,!1,!0),u.position.set(0,-.03,.09),a.add(u);const d=new Dt,p=new Qt;p.add(t.brass,new $t(.05,.05,.34,14).rotateX(Math.PI/2),{z:.17}),p.add(t.brass,new $t(.085,.085,.1,18).rotateX(Math.PI/2),{z:.33});for(const x of[-1,1])p.add(t.brass,new Un(.135,.042,12,28),{x:x*.2,z:.34,sy:.92}),p.add(t.brass,new $t(.03,.045,.1,10).rotateZ(Math.PI/2),{x:x*.06,z:.34});p.build(d);const _=new St({color:10235682,roughness:.4,metalness:.2,map:t.metal}),S=[-1,0,1].map((x,R)=>{const T=new Dt;T.position.set(x*ya,du,1.45),e.add(T);const C=R===In?1.1:.95,I=wR(n,R===In),H=new St({map:I,roughness:.4,metalness:.02,bumpMap:I,bumpScale:.2,emissive:16756816,emissiveMap:I,emissiveIntensity:0}),P=new Qt;P.add(t.brass,new Un(.46*C,.045,12,48),{z:.03}),P.add(t.brass,new $t(.47*C,.49*C,.05,40).rotateX(Math.PI/2),{z:0}),P.add(H,new Jr(.45*C,44),{z:.03}),P.add(t.brass,new $t(.12,.14,.06,24).rotateX(Math.PI/2),{z:.055}),P.build(T);const D=new st(new cm(.03,.3,4).rotateZ(-Math.PI/2).translate(.27*C,0,0),_);D.position.z=.05,T.add(D);const G=d.clone();return G.scale.set(C,C,.8),G.position.z=.04,T.add(G),{needle:D,key:G,look:H,shown:0,turn:x*.5+.35,pull:0,flash:0,jar:0}}),g=new Qt;for(const x of[-2.85,2.85])for(const R of[-1.24,1.24])g.add(t.brass,new Zt(.13,3.1,.13,2,.03),{x,y:2.98,z:R}),g.add(t.brass,new on(.1,16,12),{x,y:4.72,z:R}),g.add(t.brass,new $t(.045,.08,.08,14),{x,y:4.62,z:R});for(const x of[-1.24,1.24])g.add(t.brass,new Zt(5.86,.14,.15,2,.04),{y:4.52,z:x});for(const x of[-2.85,2.85])g.add(t.brass,new Zt(.15,.14,2.5,2,.04),{x,y:4.52});for(let x=0;x<15;x+=1)g.add(t.oldBrass,new on(.02,8,6),{x:-2.6+x/14*5.2,y:4.52,z:1.32});g.build(e);const f=new St({color:2906712,map:t.metal,bumpMap:t.metal,bumpScale:1,metalness:.45,roughness:.6}),v=new st(new wn(5.7,3,.05),f);v.position.set(0,2.95,-1.2),v.receiveShadow=!0,e.add(v);const y=[{x:-.92,y:2.52,r:.5,n:30,way:.32,m:t.oldBrass},{x:.92,y:2.4,r:.56,n:34,way:-.28,m:t.oldBrass},{x:-.9,y:3.98,r:.3,n:18,way:-.55,m:t.copper},{x:.9,y:3.95,r:.33,n:20,way:.5,m:t.copper},{x:.02,y:2.3,r:.4,n:24,way:.42,m:t.oldBrass}].map(x=>{const R=new st(Yr(x.n,x.r,.05,x.r>.35?5:4),x.m);return R.position.set(x.x,x.y,-1.12),R.castShadow=!0,R.receiveShadow=!0,e.add(R),{mesh:R,way:x.way}}),w=new Uo({color:13626082,roughness:.03,metalness:0,transparent:!0,opacity:.05,depthWrite:!1,side:Mn,specularIntensity:0}),E=(x,R,T,C)=>{const I=new st(new Dn(x,2.98),w);I.position.set(R,2.98,T),I.rotation.y=C,I.renderOrder=5,e.add(I)};E(5.6,0,ti.z,0),E(2.4,-2.85,0,Math.PI/2),E(2.4,2.85,0,Math.PI/2);const M=new st(new Dn(5.6,2.95),new Ts({map:MR(n),transparent:!0,opacity:.16,depthWrite:!1,blending:vr}));M.position.set(0,2.98,ti.z+.01),M.renderOrder=6,e.add(M);let m=0;return{keys:S.map((x,R)=>({world:new N((R-1)*ya,du,UR+.2),wind(T){x.turn-=T,x.pull=1},full(){x.flash=1},knock(){x.jar=1}})),update(x,R,T,C){m+=x,S.forEach((I,H)=>{I.shown+=(R[H]-I.shown)*vi(9,x),I.pull=Math.max(0,I.pull-x*5),I.turn+=T[H]*x*.22;const P=T[H]>.02&&T[H]<.6?Math.sin(m*23)*.012:0;I.needle.rotation.z=-(Qs+Sa*I.shown)+P,I.flash=Math.max(0,I.flash-x*.9),I.jar=Math.max(0,I.jar-x*3.5),I.look.emissiveIntensity=I.pull*.22+I.flash*I.flash*.75,I.key.rotation.z=I.turn-Math.sin(I.jar*16)*I.jar*.09,I.key.position.z=.04+I.pull*.03});for(const I of y)I.mesh.rotation.z+=I.way*T[In]*x;u.rotation.x=C}}}const pu={kind:"none",index:0,world:new N,radius:0},mu="system-ui, -apple-system, Segoe UI, sans-serif";function OR(n,e){const t={kind:"glass",index:0,world:new N(.9,2.2,ti.z),radius:.4},i=[...e.filter(E=>E.kind!=="lamp"),t,...e.filter(E=>E.kind==="lamp")],r=new N,s=new N,o=new N;let a=0,l=0,u=pu,c=0,h=-1,d=0,p=0,_=0,S=16,g=!0,f=0,v=!1;const y=(E,M)=>{r.copy(E.world).project(M)};return{get on(){return u},touch:o,get slipped(){return v},get x(){return a},get y(){return l},reset(E){c=E,h=E,a=0,l=0,u=pu,g=!0},hop(E){const M=u.kind==="none"?c:i.indexOf(u);for(let m=1;m<=i.length;m+=1){const x=(Math.max(0,M)+m)%i.length;if(y(i[x],E),Math.abs(r.x)<1.7&&Math.abs(r.y)<.98){c=x,h=x;return}}},press(){d=1},update(E,M,m,x,R){const T=Math.max(1,x.width),C=Math.max(1,x.height),I=M.device==="touch"?1.7/.006:M.device==="gamepad"?.36*Math.min(T,1100):1/.0024,H=Math.min(T,C*1.5,1100)*.62;let P=M.look.x*I+M.move.x*H*E,D=-M.look.y*I-M.move.y*H*E;const G=Math.abs(P)+Math.abs(D)>.01;if(f=R?f*Math.exp(-E*2.5)+Math.hypot(P,D):0,v=f>44,R&&(P=0,D=0),G&&!R&&(h=-1),h>=0){y(i[h],m);const Y=vi(14,E);a+=(r.x-a)*Y,l+=(r.y-l)*Y}if(a=Xr(a+P*2/T,-.97,.97),l=Xr(l-D*2/C,-.95,.95),!R){let Y=pu,ge=1;const Ne=C/(2*Math.tan(m.fov*Math.PI/360));for(const he of e){y(he,m);const ve=(r.x-a)*T/2,xe=(r.y-l)*C/2,Se=he.radius*Ne/m.position.distanceTo(he.world),le=Math.hypot(ve,xe)/(Math.max(Se,he.kind==="lamp"?24:18)*(he.kind==="gear"?.95:1.2));le<ge&&(ge=le,Y=he)}s.set(a,l,.5).unproject(m).sub(m.position).normalize();const j=(ti.z-m.position.z)/s.z;o.copy(m.position).addScaledVector(s,j),Y===pu&&o.x>ti.left&&o.x<ti.right&&o.y>ti.low&&o.y<ti.high&&(Y=t),u=Y,h<0&&u.kind!=="none"&&(c=i.indexOf(u))}let F=(a+1)/2*T,V=(1-l)/2*C,z=15;u.kind!=="none"&&u.kind!=="glass"&&(y(u,m),F=(r.x+1)/2*T,V=(1-r.y)/2*C,z=Math.max(16,u.radius*C/(2*Math.tan(m.fov*Math.PI/360))/m.position.distanceTo(u.world)*1.12));const W=g?1:vi(u.kind==="glass"||u.kind==="none"?40:18,E);g=!1,p+=(F-p)*W,_+=(V-_)*W,S+=(z-S)*vi(16,E),d=Math.max(0,d-E*4)},clear(){const E=n.hud.canvas.getContext("2d");E&&E.clearRect(0,0,n.hud.canvas.width,n.hud.canvas.height)},draw(E,M){const m=n.hud.canvas.getContext("2d");if(!m)return;const x=E.width,R=E.height;m.clearRect(0,0,n.hud.canvas.width,n.hud.canvas.height),m.save();const T=E.shape==="wide"?{left:10+E.inset.left,top:E.free.top+4,right:x-10-E.inset.right,bottom:R-E.inset.bottom-10}:{left:E.free.left+6,top:E.free.top+4,right:E.free.right-6,bottom:E.free.bottom-4},C=S*(1-d*.14);if(m.lineCap="round",m.strokeStyle="rgba(20, 12, 4, 0.6)",m.lineWidth=5.5,m.beginPath(),m.arc(p,_,C,0,Math.PI*2),m.stroke(),m.strokeStyle=M.fill===null?"#fff2d0":"rgba(255, 242, 208, 0.45)",m.lineWidth=2.5,m.stroke(),M.fill!==null&&M.fill>0&&(m.strokeStyle=M.tone,m.lineWidth=5,m.beginPath(),m.arc(p,_,C,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,M.fill)),m.stroke()),m.fillStyle="rgba(20, 12, 4, 0.6)",m.beginPath(),m.arc((a+1)/2*x,(1-l)/2*R,5,0,Math.PI*2),m.fill(),m.fillStyle="#fff2d0",m.beginPath(),m.arc((a+1)/2*x,(1-l)/2*R,3,0,Math.PI*2),m.fill(),M.title&&T.right-T.left>80){m.font=`700 15px ${mu}`;const I=m.measureText(M.title).width;m.font=`500 13px ${mu}`;const H=M.hint?m.measureText(M.hint).width:0,P=Math.min(T.right-T.left,Math.max(I,H)+24),D=M.hint?46:28;let G=_-C-D-10;G<T.top&&(G=_+C+10),G+D>T.bottom&&(G=Math.max(T.top,T.bottom-D));const F=Xr(p-P/2,T.left,Math.max(T.left,T.right-P)),V=z=>z!==null&&F<z.right+4&&F+P>z.left-4&&G<z.bottom+4&&G+D>z.top-4;if(V(E.actions)||V(E.meters)||V(E.pause)){m.restore();return}m.fillStyle="rgba(28, 19, 11, 0.86)",m.beginPath(),m.roundRect(F,G,P,D,8),m.fill(),m.textAlign="center",m.textBaseline="middle",m.fillStyle="#fff2d0",m.font=`700 15px ${mu}`,m.fillText(M.title,F+P/2,G+(M.hint?15:14),P-16),M.hint&&(m.fillStyle="#e8d3a4",m.font=`500 13px ${mu}`,m.fillText(M.hint,F+P/2,G+32,P-16))}m.restore()}}}const Iy=(n,e)=>n.drives[e]>.3,ov=(n,e)=>n.gears.some((t,i)=>cn[t].id===e&&Iy(n,i)),Zs=[{line:"Hold a key to wind its spring",met:n=>n.wound>1.2},{line:"Swap a gear behind the glass",met:n=>n.swaps>0},{line:"Tap the glass",met:n=>n.taps>0},{line:"Get all three springs running",met:n=>ft.every((e,t)=>Iy(n,t))},{line:"Find the gear that makes them faster",met:n=>ov(n,"quick")},{line:"Find the gear that turns them over",met:n=>ov(n,"tumble")},{line:"Put two shoals on the same gear",met:n=>n.inStep>=2},{line:"Pull the lamp chain to see them glow",met:n=>!n.lit},{line:"Put all three shoals on one gear",met:n=>n.inStep>=ft.length}],kR=4;function zR(){const n=Zs.map(()=>!1);let e=0;return{get done(){return n.filter(Boolean).length},reset(){n.fill(!1),e=0},update(t){Zs.forEach((r,s)=>{!n[s]&&r.met(t)&&(n[s]=!0)});const i=e<Zs.length&&n[e];if(i){const r=n.indexOf(!1);e=r<0?Zs.length:r}return i},line(t){if(e>0){if(t.drives.every(i=>i<.04))return"All run down. Hold a key to wind it";if(t.tension[In]<=0)return"The music has stopped. Wind the middle key";if(t.tension[In]<.16)return"The music is slowing. Wind the middle key"}if(e>=kR){const i=ft.findIndex((r,s)=>t.tension[s]<=0);if(i>=0)return`Wind the ${ft[i].key} key for ${ft[i].fish}`}return e<Zs.length?Zs[e].line:"Play on, or hold the lamp chain to turn in"}}}const Ht=new N(.55,5.4,.35);function BR(n,e,t){const i=Ly(n,3,"#6e3f22","#26110a",2.4,6.5),r=new st(new Zt(24,.4,38,3,.1),new St({map:i,bumpMap:i,bumpScale:.7,roughness:.56,metalness:.04}));r.position.set(0,-.28,14.9),r.receiveShadow=!0,e.add(r);const s=yR(n),o=new st(new Dn(34,20),new St({map:s,bumpMap:s,bumpScale:.5,roughness:.85}));o.position.set(0,7,-4.2),o.receiveShadow=!0,e.add(o);const a=le=>new St({map:le,bumpMap:le,bumpScale:.15,roughness:.9}),l=new Qt;l.add(t.mahogany,new Zt(2.9,2.3,.12,2,.04),{x:-5.1,y:4.5,z:-4.1}),l.add(a(AR(n,"#23415c","#dfe9ee")),new Dn(2.5,1.9),{x:-5.1,y:4.5,z:-4.03}),l.add(t.mahogany,new Zt(4.6,.14,.8,2,.03),{x:5.6,y:3.2,z:-3.8});const u=[5909026,2768952,6967856,2897232,4858936].map(le=>new St({color:le,map:t.metal,bumpMap:t.metal,bumpScale:.3,roughness:.72,metalness:.02})),c=new St({color:14273190,map:t.ribs,roughness:.95});for(let le=0;le<12;le+=1){const ze=1.05+le*37%10*.045,ke=.2+le*17%7*.022,Ze=3.6+le*.29;l.add(u[le%5],new Zt(ke,ze,.6,2,.025),{x:Ze,y:3.27+ze/2,z:-3.75,rz:le===11?.2:0}),l.add(t.brass,new wn(ke*.94,.025,.02),{x:Ze,y:3.27+ze*.8,z:-3.445,rz:le===11?.2:0})}const h=[[2,.34,.12,0],[1.8,.28,-.1,1],[1.6,.36,.2,3]];let d=-.08;for(const[le,ze,ke,Ze]of h)l.add(u[Ze],new Zt(le,ze,1.35,2,.04),{x:-4.9,y:d+ze/2,z:-.7,ry:ke}),l.add(c,new wn(le*.97,ze*.72,1.38),{x:-4.87,y:d+ze/2,z:-.7,ry:ke}),d+=ze;l.add(c,new wn(1.84,.06,1.3),{x:4.5,y:-.035,z:3,ry:-.3}),l.add(u[1],new Zt(1.9,.03,1.35,2,.012),{x:4.5,y:.005,z:3,ry:-.3}),l.add(u[0],new wn(.07,.012,1.37),{x:5.14,y:.024,z:3.2,ry:-.3});const p=new St({color:9067040,map:t.ribs,roughness:.55});l.add(p,new $t(.035,.035,1.1,6).rotateZ(Math.PI/2),{x:3.1,y:-.045,z:2.3,ry:.5}),l.add(t.steel,new $t(.03,.03,.9,10).rotateZ(Math.PI/2),{x:-3.35,y:-.04,z:2.45,ry:-.35}),l.add(u[0],new um(.085,.42,6,14).rotateZ(Math.PI/2),{x:-4,y:.01,z:2.21,ry:-.35}),l.add(t.brass,Yr(16,.3,.07,5).rotateX(-Math.PI/2),{x:1.9,y:-.04,z:2.75}),l.add(t.copper,Yr(12,.2,.07,0).rotateX(-Math.PI/2),{x:1.42,y:-.04,z:2.5}),l.add(t.steel,Yr(20,.24,.05,4).rotateX(-Math.PI/2+.2),{x:2.05,y:.05,z:2.45});const _=new hs([[0,0],[.42,0],[.44,.06],[.42,.34],[.26,.52],[.1,.62],[.08,.72],[.05,.75],[.02,1.3],[0,1.3]].map(([le,ze])=>new pe(le,ze)),32);l.add(t.copper,_,{x:4.7,y:-.08,z:-.4,rz:.03}),l.add(t.brass,new Un(.2,.03,8,22,Math.PI*1.2),{x:5.16,y:.24,z:-.4,rz:-1.8});const S=new Uo({color:15327954,roughness:.2,clearcoat:.8,map:t.metal,side:Mn}),g=new hs([[0,.03],[.2,.03],[.24,.07],[.36,.3],[.41,.52],[.385,.52],[.33,.3],[.2,.1],[0,.08]].map(([le,ze])=>new pe(le,ze)),36),f=new hs([[0,0],[.3,0],[.62,.09],[.6,.11],[.3,.04],[0,.04]].map(([le,ze])=>new pe(le,ze)),40);l.add(S,f,{x:4.85,y:-.08,z:1.2}),l.add(S,g,{x:4.85,y:-.04,z:1.2}),l.add(S,new Un(.14,.03,8,20,Math.PI*1.1),{x:5.22,y:.26,z:1.2,rz:-1.75}),l.add(new St({color:7025682,roughness:.08,metalness:.1}),new Jr(.37,32).rotateX(-Math.PI/2),{x:4.85,y:.38,z:1.2}),l.build(e);const v=new Qt;v.add(t.brass,new hs([[0,0],[.62,0],[.62,.06],[.5,.14],[.16,.2],[.09,.32],[0,.32]].map(([le,ze])=>new pe(le,ze)),40),{x:3.75,y:-.08,z:-1.6});const y=new sl([new N(3.75,.1,-1.6),new N(3.78,2.6,-1.6),new N(3.6,5.2,-1.5),new N(2.4,6.7,-.8),new N(1.1,6.75,.1),new N(Ht.x,6.3,Ht.z)]);v.add(t.brass,new No(y,80,.07,14));for(const le of[.42,.74]){const ze=y.getPoint(le);v.add(t.brass,new on(.13,18,14),{x:ze.x,y:ze.y,z:ze.z})}v.add(t.brass,new $t(.13,.2,.24,24),{x:Ht.x,y:6.3,z:Ht.z});const w=[[.16,.68],[.3,.64],[.62,.46],[.95,.12],[1.02,-.08]].map(([le,ze])=>new pe(le,ze)),E=new Uo({color:2059080,roughness:.14,clearcoat:1,metalness:0,emissive:3116888,emissiveIntensity:.45,map:t.metal,side:Kr}),M=new St({color:16773584,emissive:16762486,emissiveIntensity:1.2,side:En});v.add(t.brass,new Un(1.02,.03,10,64).rotateX(Math.PI/2),{x:Ht.x,y:Ht.y-.08,z:Ht.z}),v.build(e,!1,!0);const m=new hs([...w].reverse(),56);for(const le of[E,M]){const ze=new st(m,le);ze.position.copy(Ht),e.add(ze)}const x=new St({color:16774102,emissive:16765066,emissiveIntensity:5}),R=new st(new on(.17,18,14),x);R.position.set(Ht.x,Ht.y+.12,Ht.z),e.add(R);const T=new Dt,C=new Qt;for(let le=0;le<9;le+=1)C.add(t.brass,new on(.02,8,6),{y:-le*.048});C.add(t.brass,new on(.07,16,12),{y:-.47,sy:1.25}),C.build(T,!1,!1),T.position.set(Ht.x+.78,Ht.y-.08,Ht.z+.62),e.add(T);const I=new oE(16766624,80,22,.98,.55,1.7);I.position.set(Ht.x,Ht.y+.55,Ht.z+.35),I.target.position.set(0,1.2,.3),I.castShadow=!0;const H=n.quality==="high"?2048:1024;I.shadow.mapSize.set(H,H),I.shadow.bias=-6e-4,I.shadow.normalBias=.02,I.shadow.camera.near=.6,I.shadow.camera.far=14,e.add(I,I.target);const P=new Ig(16763024,90,30,1.6);P.position.set(-2,5,8.5),e.add(P);const D=new Yd(9418464,.55);D.position.set(-8,6,5),e.add(D);const G=new _y(9413304,3810324,.35);e.add(G);const F=new Ig(5820612,0,6,1.5);F.position.set(0,3.9,.75),e.add(F);const V=ym(n),z=new gw(new ey({map:V,color:16760944,transparent:!0,opacity:.22,depthWrite:!1,blending:vr}));z.position.set(Ht.x,Ht.y-.1,Ht.z+.4),z.scale.set(4.2,2.6,1),e.add(z);const W=n.quality==="low"?40:110,Y=new Float32Array(W*3);for(let le=0;le<W;le+=1)Y[le*3]=(Math.random()-.5)*9,Y[le*3+1]=Math.random()*5.5,Y[le*3+2]=1.7+Math.random()*2.2;const ge=new zt,Ne=new si(Y,3);ge.setAttribute("position",Ne);const j=new lm({map:V,color:16767392,size:.045,transparent:!0,opacity:.5,depthWrite:!1,blending:vr});e.add(new ry(ge,j));let he=0,ve=1,xe=0;const Se={lit:!0,get level(){return ve},pull:new N(T.position.x,T.position.y-.42,T.position.z),tug(){xe=1},update(le){he+=le,ve+=((Se.lit?1:0)-ve)*vi(Se.lit?9:5,le),I.intensity=.4+80*ve,P.intensity=3+84*ve,D.intensity=.55+(1-ve)*.5,F.intensity=(1-ve)*11,x.emissiveIntensity=.05+5*ve,M.emissiveIntensity=.02+1.2*ve,E.emissiveIntensity=.02+.43*ve,z.material.opacity=.22*ve,j.opacity=.04+.46*ve,e.environmentIntensity=.16+.42*ve,xe=Math.max(0,xe-le*.9),T.rotation.z=Math.sin(he*9)*xe*.16+Math.sin(he*1.1)*.01,T.position.y=Ht.y-.08-Math.max(0,xe-.8)*.5;for(let ze=0;ze<W;ze+=1){const ke=ze*3;Y[ke]+=Math.sin(he*.3+ze)*le*.05,Y[ke+1]-=le*(.02+ze%5*.006),Y[ke+1]<0&&(Y[ke+1]=5.5)}Ne.needsUpdate=!0}};return Se}const av=new N(1,0,0),lv=new N(0,1,0);function HR(n,e,t,i){return n==="ring"?i.set(Math.cos(e)*1.72*t,Math.sin(e)*-.5*(.4+t*.6),Math.sin(e)*.66*(.35+t*.65)):n==="eight"?i.set(Math.sin(e)*2*(.3+t*.7),Math.sin(e*2)*.62*(.4+t*.6),Math.cos(e)*.42):n==="quick"?i.set(Math.sin(e)*2.15,Math.sin(e*3)*.1,Math.cos(e)*.6):n==="tumble"?i.set(-Math.sin(e)*2,Math.sin(e*2+1)*.16,Math.cos(e)*.5):i.set(Math.sin(e)*2.05,Math.sin(e*2+.6)*.2,Math.cos(e)*.52)}function th(n,e,t,i,r){const s=ft[e];return HR(n,i,t?1.12:s.reach,r),r.y+=t?2.95:n==="tumble"?s.homeY+.25:s.homeY,r.z+=.18,r}const uv=n=>n==="ring"||n==="eight";function GR(n,e){const t=Vo(404),i=[];ft.forEach((g,f)=>{for(let v=0;v<g.count;v+=1){const y=e.make(f);n.add(y.group);const w=f===0?-2.1+v*.68+t()*.2:f===1?-1.35+v*1.3:v===0?-1.9:1.85,E=[.1,.2,.24][f],M=.92+t()*.18;y.group.scale.setScalar(M),i.push({shoal:f,slot:v,model:y,size:M,at:new N,speed:new N,fright:0,wave:t()*6,key:t()*6,roll:0,rest:new N(w,It.floor+E,f===0?.55+t()*.4:f===1?.05+t()*.3:.2),lean:(t()<.5?-1:1)*(.7+t()*.4),offset:new N(0,(t()-.5)*(f===0?.42:.2),(t()-.5)*(f===0?.5:.24))})}});const r=ft.map(()=>0);let s=0,o=ft.map(()=>!1);const a=new N,l=new N,u=new N,c=new N,h=new N,d=new N,p=new mt,_=new _r,S=new _r;return{swimmers:i,inStep:()=>s,route:(g,f,v,y)=>th(cn[f].id,g,o[g],r[g]+v,y),reset(){r.forEach((g,f)=>{r[f]=f*1.9});for(const g of i)g.at.copy(g.rest),g.speed.set(0,0,0),g.fright=0,g.roll=0,g.model.group.quaternion.setFromAxisAngle(lv,g.slot%2===0?.3:Math.PI-.4)},scatter(g,f){let v=0;for(const y of i){u.copy(y.at).sub(g);const w=u.length(),E=Xr(1.25-w/3.4,.16,1)*f;E>.4&&(v+=1),u.y=u.y*.8+(Math.random()-.4)*.5,u.z=Math.min(u.z,.2)-.1+(Math.random()-.5)*.5,u.x+=(Math.random()-.5)*.5,u.normalize().multiplyScalar(5.4*E),y.speed.add(u),y.fright=Math.max(y.fright,E)}return v},update(g,f,v){const y=ft.map((M,m)=>m);s=0;for(let M=0;M<ft.length;M+=1)if(!(f[M]<=.05)){for(let m=0;m<M;m+=1)if(f[m]>.05&&v[m]===v[M]){y[M]=y[m];break}}const w=ft.map((M,m)=>ft.reduce((x,R,T)=>y[T]===m?x+R.count:x,0));o=ft.map((M,m)=>y.filter(x=>x===y[m]).length>1),s=o.filter(Boolean).length;const E=ft.map(()=>0);ft.forEach((M,m)=>{if(y[m]!==m)return;let x=0,R=0;y.forEach((T,C)=>{T===m&&(x+=f[C],R+=1)}),r[m]+=cn[v[m]].pace*(x/Math.max(1,R))*g}),ft.forEach((M,m)=>{y[m]!==m&&(r[m]=r[y[m]])});for(const M of i){const m=cn[v[M.shoal]],x=f[M.shoal],R=o[M.shoal],T=y[M.shoal],C=E[T];E[T]+=1;const I=w[T],H=uv(m.id)?Math.PI*2/I:R?.3:M.shoal===0?.17:.42,P=r[M.shoal]-C*H,D=x>.03;if(M.fright=Math.max(0,M.fright-g/1.5),D){th(m.id,M.shoal,R,P,a),th(m.id,M.shoal,R,P+.03,l).sub(a).multiplyScalar(m.pace*x/.03);const he=uv(m.id)?.3:1;a.addScaledVector(M.offset,he),a.y-=(1-Math.min(1,x*1.35))*(a.y-It.low)*.55}else a.copy(M.rest),l.set(0,0,0);const G=(1-M.fright)*(1-M.fright),F=D?7*G:1.1*G,V=D?4.6*G+1.1:2.4;u.copy(a).sub(M.at).multiplyScalar(F),u.addScaledVector(l,V*(D?1:0)).addScaledVector(M.speed,-V);for(const he of i){if(he===M)continue;h.copy(M.at).sub(he.at);const ve=M.shoal===0&&he.shoal===0?.24:.52,xe=h.length();xe<ve&&xe>.001&&u.addScaledVector(h,(ve-xe)/xe*14)}const z=u.length();z>16&&u.multiplyScalar(16/z),M.speed.addScaledVector(u,g),M.at.addScaledVector(M.speed,g);const W=D?It.low:M.rest.y;M.at.x>It.x?(M.at.x=It.x,M.speed.x*=-.4):M.at.x<-2.45&&(M.at.x=-2.45,M.speed.x*=-.4),M.at.y>It.high?(M.at.y=It.high,M.speed.y*=-.3):M.at.y<W&&(M.at.y+=(W-M.at.y)*vi(5,g),M.speed.y<0&&(M.speed.y*=.8)),M.at.z>It.front?(M.at.z=It.front,M.speed.z*=-.4):M.at.z<It.back&&(M.at.z=It.back,M.speed.z*=-.4);const Y=M.speed.length();c.copy(M.speed),c.y*=.6;const ge=M.model.group;(Y<.12||!D)&&(c.copy(av).applyQuaternion(ge.quaternion),c.y*=D?1:.6),c.normalize();const Ne=D?m.id==="tumble"?Math.PI:0:M.lean;M.roll+=(Ne-M.roll)*vi(D?2.6:1.4,g),h.crossVectors(c,lv),h.lengthSq()<.001&&h.set(0,0,1),h.normalize(),d.crossVectors(h,c),p.makeBasis(c,d,h),_.setFromRotationMatrix(p).multiply(S.setFromAxisAngle(av,M.roll)),ge.quaternion.slerp(_,vi(7+M.fright*8,g)),ge.position.copy(M.at);const j=D?Xr(Y/2.2+M.fright*.8,.12,1.3):M.fright*.5;M.wave+=g*(D?3+j*17:M.fright*14),M.key+=g*x*(D?2.6+j*3:0),M.model.pose(M.wave,j,M.key)}}}}const bs=6,be=null,nh=[[7,be,12,be,11,9],[7,be,4,be,be,be],[5,be,9,be,7,5],[4,be,2,be,be,be],[7,be,12,be,14,12],[16,be,12,be,be,11],[14,be,11,be,9,6],[7,be,be,be,be,be],[16,be,16,17,16,14],[12,be,9,be,be,be],[14,be,14,16,14,12],[11,be,6,be,be,be],[9,be,12,be,11,9],[7,be,4,be,7,4],[5,4,2,be,-1,be],[0,be,be,be,2,4]],VR=[[16,be,be,14,12,be],[9,be,12,be,be,be],[14,be,17,be,14,12],[12,be,9,be,be,be],[12,be,9,be,5,9],[7,be,4,be,be,be],[8,be,11,be,14,11],[12,be,be,be,9,11],[12,be,12,14,12,9],[7,be,16,be,be,be],[14,be,14,16,17,14],[11,be,14,be,be,be],[12,be,9,be,12,17],[16,be,12,be,7,be],[14,be,11,be,7,9],[7,be,be,be,2,4]],ih=[[0,4,7],[0,4,7],[5,9,12],[7,11,14],[0,4,7],[-3,0,4],[-5,-1,2],[0,4,7],[-3,0,4],[5,9,12],[-5,-1,2],[-1,2,6],[5,9,12],[0,4,7],[-5,-1,2],[0,4,7]],WR=[[-3,0,4],[-3,0,4],[2,5,9],[-3,0,4],[5,9,12],[0,4,7],[4,8,11],[-3,0,4],[5,9,12],[0,4,7],[2,5,9],[-5,-1,2],[5,9,12],[0,4,7],[-5,-1,2],[0,4,7]],Ny=[{notes:nh,chords:ih,dressed:!1},{notes:nh,chords:ih,dressed:!0},{notes:VR,chords:WR,dressed:!1},{notes:nh,chords:ih,dressed:!0}],Sm=16,rh=Ny.length*Sm*bs,Mm=(n,e)=>e?rh-1-n%rh:n%rh,wm=n=>Ny[Math.floor(n/(Sm*bs))],Mc=n=>Math.floor(n/bs)%Sm;function XR(n,e){const t=Mm(n,e);return wm(t).notes[Mc(t)][t%bs]}function YR(n,e){const t=Mm(n,e);return wm(t).chords[Mc(t)]}function qR(n,e){const t=Mm(n,e),i=wm(t),r=t%bs;return!i.dressed||r%2===0||i.notes[Mc(t)][r]!==null?null:i.chords[Mc(t)][(r-1)/2]+12}const Ri=n=>392*Math.pow(2,n/12);function $R(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const r=Math.floor(e.sampleRate*1.9),s=e.createBuffer(2,r,e.sampleRate);for(let m=0;m<2;m+=1){const x=s.getChannelData(m);for(let R=0;R<r;R+=1)x[R]=(Math.random()*2-1)*Math.pow(1-R/r,3.6)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.3,o.connect(a).connect(t);const l=e.createGain();l.gain.value=0,l.connect(i),l.connect(o);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=u.getChannelData(0);for(let m=0;m<c.length;m+=1)c[m]=Math.random()*2-1;const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=260;const d=e.createGain();d.gain.value=0;const p=e.createBufferSource();p.buffer=u,p.loop=!0,p.connect(h).connect(d).connect(i),p.start();const _=(m,x,R,T)=>{const C=Ri(m),I=[[1,1,T],[2.01,.16,T*.55],[5.4,.2,.09],[8.9,.06,.04]];for(const[H,P,D]of I){if(C*H>15e3)continue;const G=e.createOscillator(),F=e.createGain();G.frequency.value=C*H,F.gain.setValueAtTime(1e-4,x),F.gain.exponentialRampToValueAtTime(R*P,x+.003),F.gain.exponentialRampToValueAtTime(1e-4,x+D),G.connect(F).connect(l),G.start(x),G.stop(x+D+.03)}},S=(m,x,R,T,C,I,H=.4)=>{const P=e.currentTime+T,D=e.createOscillator(),G=e.createGain();if(D.type=m,D.frequency.setValueAtTime(x,P),R!==x&&D.frequency.exponentialRampToValueAtTime(Math.max(20,R),P+C),G.gain.setValueAtTime(1e-4,P),G.gain.exponentialRampToValueAtTime(I,P+.004),G.gain.exponentialRampToValueAtTime(1e-4,P+C),D.connect(G).connect(i),H>0){const F=e.createGain();F.gain.value=H,G.connect(F).connect(o)}D.start(P),D.stop(P+C+.03)},g=(m,x,R,T,C,I,H=1)=>{const P=e.currentTime+T,D=e.createBufferSource();D.buffer=u;const G=e.createBiquadFilter();G.type=m,G.Q.value=H,G.frequency.setValueAtTime(x,P),R!==x&&G.frequency.exponentialRampToValueAtTime(R,P+C);const F=e.createGain();F.gain.setValueAtTime(1e-4,P),F.gain.exponentialRampToValueAtTime(I,P+.004),F.gain.exponentialRampToValueAtTime(1e-4,P+C),D.connect(G).connect(F).connect(i),F.connect(o),D.start(P,Math.random()*1.5),D.stop(P+C+.03)};let f=0,v=0,y=0,w=!1,E=1,M=0;return{barrel:()=>M,update(m,x){const R=e.currentTime,T=x.drives[1],C=Math.max(x.drives[0],T,x.drives[2]);l.gain.setTargetAtTime(.5*x.level,R,.2),d.gain.setTargetAtTime((.035+C*.05)*x.level,R,.5),h.frequency.setTargetAtTime(230+Math.sin(R*.7)*60+C*80,R,.4);const I=T>.015?.2/(T*(x.fast?1.45:1)):0;if(I>0)for(M-=m/I*(Math.PI*2/(bs*8))*(x.backward?-1:1),v<R-.4&&(v=R+.05);v<R+.1;){const H=XR(f,x.backward),P=YR(f,x.backward),D=f%bs,G=(1-Math.min(1,T))*(Math.random()-.5)*.25*I,F=Math.max(R,v+G);H!==null&&_(H+12,F,.17,1.9);const V=qR(f,x.backward);V!==null&&_(V+12,F,.055,1),(D===2||D===4)&&(_(P[1],F,.045,1.2),_(P[2],F,.04,1.2)),D===0&&_(P[0]-12,F,x.drives[2]>.1?.13:.05,2.4),D===3&&x.drives[2]>.1&&_(P[2]-12,F,.07,1.8),x.drives[0]>.1&&_(P[f*2%3]+24,F,.026,.7),f+=1,v+=Math.min(1.4,I)}if(C>.02&&(y-=m*(.4+C),y<=0&&(y=.5,w=!w,g("bandpass",w?2300:1700,w?2300:1700,0,.03,.05*x.level,6)),E-=m*(.3+T),E<=0)){E=.5+Math.random()*1.8;const H=380+Math.random()*420;for(let P=0;P<1+Math.floor(Math.random()*3);P+=1)S("sine",H*(1+P*.14),H*(1.7+P*.14),P*.07,.07,.022*x.level,.3)}},click(m){g("bandpass",1900+m*1900,1500+m*1500,0,.04,.34,3),S("triangle",210+m*190,130+m*120,0,.05,.12,.15)},play(m,x=1){if(m==="glass"){S("sine",1180,1130,0,.42,.16*x,.5),S("sine",2790,2740,0,.16,.07*x,.4),S("triangle",190,90,0,.12,.3*x,.2),g("bandpass",420,1500,.03,.42,.16*x,.9);for(let R=0;R<6;R+=1)S("sine",420+Math.random()*500,900+Math.random()*600,.08+R*.055,.06,.035*x,.3)}else if(m==="swap"){g("bandpass",900,380,0,.16,.3,1.4),S("square",120,70,0,.07,.07,.2);for(let R=0;R<4;R+=1)g("bandpass",2600,2200,.05+R*.045,.025,.14,5)}else if(m==="seat")S("triangle",330,160,0,.12,.26,.4),S("sine",1560,1540,0,.32,.05,.5),g("lowpass",1200,300,0,.08,.3);else if(m==="full")S("triangle",260,130,0,.1,.24,.3),S("sine",Ri(24),Ri(24),.02,.9,.09,.8),S("sine",Ri(31),Ri(31),.12,1.1,.07,.8);else if(m==="lampOn"||m==="lampOff"){const R=m==="lampOn"?2100:1500;g("bandpass",R,R,0,.03,.4,3),g("bandpass",R*.7,R*.7,.07,.03,.3,3),S("sine",900,860,.02,.3,.02,.5)}else if(m==="wood")S("triangle",150,80,0,.09,.24,.3),g("lowpass",700,250,0,.05,.22);else if(m==="stop")S("triangle",240,90,0,.2,.12,.5),g("bandpass",1300,500,0,.12,.12,3);else if(m==="hop")g("bandpass",2400,2400,0,.018,.09,4);else if(m==="wake"){for(let R=0;R<3;R+=1)g("bandpass",1500+R*350,1300+R*350,R*.06,.03,.16,5);for(let R=0;R<5;R+=1)S("sine",300+Math.random()*260,700+Math.random()*500,.1+R*.07,.07,.03,.3)}else m==="done"?[7,12].forEach((R,T)=>S("sine",Ri(R+12),Ri(R+12),T*.11,.9,.05,.9)):m==="step"?[0,4,7,12].forEach((R,T)=>S("sine",Ri(R+12),Ri(R+12),T*.09,1.2,.06,.9)):[12,7,4,0].forEach((R,T)=>S("sine",Ri(R),Ri(R),T*.24,1.8,.09,.9))}}}const gu=84,vu=3.4,KR=[16747110,16764522,8176895];function ZR(n,e){const t=ym(n),i=new N,r=ft.map((s,o)=>{const a=new si(new Float32Array(gu*3),3),l=new si(new Float32Array(gu*3),3),u=new zt;u.setAttribute("position",a),u.setAttribute("color",l);const c=new ry(u,new lm({map:t,vertexColors:!0,size:.36,transparent:!0,depthWrite:!1,blending:vr}));return c.frustumCulled=!1,c.visible=!1,e.add(c),{at:a,tint:l,points:c,tone:new Ke(KR[o]),age:vu,faint:0}});return{show(s){r[s].age=0},clear(){for(const s of r)s.age=vu,s.faint=0,s.points.visible=!1},update(s,o,a,l){r.forEach((u,c)=>{u.age=Math.min(vu,u.age+s),u.faint+=((l===c?.3:0)-u.faint)*vi(6,s);const h=Xr((vu-u.age)/1.4,0,1);if(u.points.visible=h>0||u.faint>.01,!!u.points.visible){for(let d=0;d<gu;d+=1){const p=d/gu;o.route(c,a[c],p*Math.PI*2,i),u.at.setXYZ(d,i.x,i.y,i.z);const _=u.age/.7-p,S=_<0?0:h*(.8+1.6*Math.exp(-_*7)),g=Math.max(S,u.faint);u.tint.setXYZ(d,u.tone.r*g,u.tone.g*g,u.tone.b*g)}u.at.needsUpdate=!0,u.tint.needsUpdate=!0}})}}}const JR={left:-3.2,right:3.2,low:-.05,high:5.75},QR={left:-2.75,right:2.75,low:1.5,high:4.6},jR={left:-1.7,right:1.7,low:1.5,high:4.6},eC=1.05,cv=34,_u=.115,tC=.7;function nC(n){const e=new Vn(cv,1.7777777777777777,.3,80);e.rotation.order="YXZ";const t=new N(0,3,14),i=new N(0,3,14);let r=0,s=-_u,o=0,a=0,l=!1,u=0,c=0;return{camera:e,distance:()=>i.z,snap(){l=!1},nudge(h){n.reducedMotion||(u=Math.max(u,h))},update(h,d,p,_,S){c+=h;const g=Math.max(1,d.width),f=Math.max(1,d.height),v=p==="close"&&d.shape==="upright",y=v?jR:p==="close"?QR:JR;let w=0,E=g,M=0,m=f;p==="title"?g>f?w=Math.min(g*.52,540):f>640&&(M=10,m=Math.max(150,f/2-226)):d.shape==="wide"?(M=8,m=d.say?Math.max(f*.7,d.say.bottom-20):f-80,d.actions&&(g>f?E=Math.max(g*.7,d.actions.left):m=Math.min(m,d.actions.top-8))):(w=d.free.left+4,E=d.free.right-4,M=d.free.top+4,m=d.shape==="upright"?Math.max(d.free.bottom,f*.6):d.meters?d.meters.top-2:f-d.inset.bottom-6,m-M<90&&(M=0,m=f));const R=Math.max((y.right-y.left)/Math.max(40,E-w),(y.high-y.low)/Math.max(40,m-M))*f/(2*Math.tan(cv*Math.PI/360)),T=(w+E)/2-g/2,C=(M+m)/2-f/2,I=(y.left+y.right)/2,H=(y.low+y.high)/2;t.set(I,H+Math.sin(_u)*R,tC+Math.cos(_u)*R);const P=n.reducedMotion?0:1;t.x+=v?_*eC:_*.45*P,t.y+=S*.18*P;const D=l?vi(4,h):1;l=!0,i.lerp(t,D),o+=(T/g-o)*D,a+=(C/f-a)*D,e.setViewOffset(g,f,-o*g,-a*f,g,f),r+=((v?0:Math.atan2(_*.45*P,R))-r)*D,s+=(-_u-Math.atan2(S*.18*P,R)-s)*D,u=Math.max(0,u-h*4);const G=u*u*.03;e.position.set(i.x+Math.sin(c*61)*G,i.y+Math.sin(c*47)*G,i.z),e.rotation.set(s,r,0),e.updateMatrixWorld()}}}const iC="varying vec2 vPos; void main() { vPos = (modelMatrix * vec4(position, 1.0)).xy + (modelMatrix * vec4(position, 1.0)).zz * vec2(0.3, 0.8); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",rC=`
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
}`,sC="varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",oC=`
varying vec2 vUv;
uniform float uTime;
uniform float uPower;
uniform vec3 uColor;
void main() {
  float x = vUv.x * 9.0 + (1.0 - vUv.y) * 0.9;
  float beam = 0.5 + 0.5 * sin(x * 2.0 + uTime * 0.23) * sin(x * 3.7 - uTime * 0.31);
  float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
  gl_FragColor = vec4(uColor * beam * beam * edge * pow(vUv.y, 1.4) * uPower, 1.0);
}`;function aC(n,e,t){const i=Vo(90),r={uTime:{value:0},uPower:{value:1},uColor:{value:new Ke(16769188)}},s={uTime:{value:0},uPower:{value:1},uColor:{value:new Ke(16767392)}},o={transparent:!0,depthWrite:!1,blending:vr,side:Mn},a=new Fn({uniforms:r,vertexShader:iC,fragmentShader:rC,...o}),l=new Fn({uniforms:s,vertexShader:sC,fragmentShader:oC,...o}),u=SR(n),c=new Dn(5.5,2.3,60,24).rotateX(-Math.PI/2),h=c.attributes.position,d=(_e,Q)=>.04*Math.sin(_e*2.3+1)*Math.cos(Q*2)+Math.max(0,-Q)*.12+.03*Math.sin(_e*5+Q*7);for(let _e=0;_e<h.count;_e+=1)h.setY(_e,d(h.getX(_e),h.getZ(_e)));c.computeVertexNormals();const p=new st(c,new St({map:u,bumpMap:u,bumpScale:2,roughness:.92,metalness:.05}));p.position.y=It.floor,p.receiveShadow=!0,e.add(p);const _=new st(c,a);_.position.y=It.floor+.012,e.add(_);const S=new st(new Dn(5.6,2.9),a);S.position.set(0,2.92,-1.14),e.add(S);const g=new gg(new on(1,8,6),new St({color:16777215,roughness:.22,metalness:.35,map:t.metal}),260),f=new mt,v=new Ke,y=[13212229,10246712,4161400,14208952,5982773,8072998];for(let _e=0;_e<260;_e+=1){const Q=(i()-.5)*5.3,oe=(i()-.5)*2.1,ee=.018+i()*i()*.055;f.makeScale(ee,ee,ee).setPosition(Q,It.floor+d(Q,oe)+ee*.5,oe),g.setMatrixAt(_e,f),g.setColorAt(_e,v.setHex(y[Math.floor(i()*y.length)]))}g.castShadow=!0,g.receiveShadow=!0,e.add(g);const w=[],E=new St({color:5217414,map:t.metal,bumpMap:t.metal,bumpScale:.6,metalness:.6,roughness:.48}),M=new St({color:4098654,map:t.ribs,bumpMap:t.ribs,bumpScale:.7,metalness:.55,roughness:.42,side:Mn}),m=(_e,Q,oe,ee,ae)=>{const q=[],de=oe*5.5;for(let Ye=0;Ye<=90;Ye+=1){const Oe=Ye/90,O=ee*(1-Oe*.72);q.push(new N(Math.cos(Oe*de*Math.PI*2)*O,Oe*oe,Math.sin(Oe*de*Math.PI*2)*O))}const ce=new Dt,qe=new Qt().add(ae,new No(new sl(q),220,.017,6));qe.add(t.brass,new on(.045,12,10),{x:ee*.28,y:oe+.02}),qe.build(ce),ce.position.set(_e,It.floor+d(_e,Q)-.02,Q),e.add(ce),w.push({group:ce,phase:i()*6,amount:.05})};m(-2.45,-.55,1.35,.12,t.copper),m(-2.15,-.25,.85,.1,E),m(-2.5,.35,.55,.09,t.copper),m(2.5,-.4,1.5,.12,E),m(2.18,-.62,1,.11,t.copper),m(.72,-.78,.7,.09,E);const x=(_e,Q,oe,ee)=>{const ae=new Dt;for(let q=0;q<ee;q+=1){const de=new Dn(.15,oe*(.75+i()*.4),2,14),ce=de.attributes.position,qe=oe;for(let Oe=0;Oe<ce.count;Oe+=1){const O=(ce.getY(Oe)+qe/2)/qe;ce.setX(Oe,ce.getX(Oe)*(1-O*O*.85)),ce.setZ(Oe,ce.getZ(Oe)+O*O*.34+Math.abs(ce.getX(Oe))*.4),ce.setY(Oe,ce.getY(Oe)+qe/2)}de.computeVertexNormals();const Ye=new st(de,M);Ye.castShadow=!0,Ye.rotation.y=q/ee*Math.PI*2+i(),ae.add(Ye)}ae.position.set(_e,It.floor+d(_e,Q)-.03,Q),e.add(ae),w.push({group:ae,phase:i()*6,amount:.035})};x(-1.05,-.72,.8,5),x(1.35,-.7,.95,6),x(2.4,.45,.5,5),x(-1.75,-.8,1.1,5);const R=new Dt,T=new St({color:15326396,map:t.metal,roughness:.5,metalness:.05}),C=new Qt;C.add(t.brass,new $t(.42,.42,.11,40).rotateX(Math.PI/2)),C.add(t.brass,new Un(.41,.045,10,44),{z:.05}),C.add(T,new Jr(.375,40),{z:.062}),C.add(t.brass,new Un(.09,.02,8,20),{y:.55}),C.add(t.brass,new $t(.045,.045,.09,12),{y:.45});for(let _e=0;_e<12;_e+=1){const Q=_e/12*Math.PI*2;C.add(t.iron,new wn(_e%3===0?.024:.012,.07,.01),{x:Math.sin(Q)*.31,y:Math.cos(Q)*.31,z:.066,rz:-Q})}C.build(R);const I=(_e,Q,oe)=>{const ee=new st(new wn(Q,_e,.012).translate(0,_e/2-.03,0),t.iron);return ee.position.z=oe,R.add(ee),ee},H=I(.3,.02,.078),P=I(.2,.03,.072);R.position.set(-.42,It.floor+.3,-.52),R.rotation.set(-.28,.32,.36),e.add(R);const D=new Qt;D.add(t.oldBrass,Yr(18,.26,.05,5),{x:.42,y:It.floor+.1,z:.12,rx:-1.2,rz:.4}),D.add(t.copper,Yr(12,.17,.05,0),{x:-1.15,y:It.floor+.05,z:.5,rx:-1.45,ry:.2}),D.build(e);const G=new Dn(5.6,2.4,40,14).rotateX(-Math.PI/2),F=new st(G,new Uo({color:11131087,roughness:.08,metalness:.1,transparent:!0,opacity:.36,side:Mn,depthWrite:!1}));F.position.y=It.surface,e.add(F);const V=G.attributes.position;for(const[_e,Q]of[[-.7,1],[.1,.9],[.7,.8]]){const oe=new st(new Dn(5.4,2.8),l);oe.position.set(0,It.floor+1.42,_e),oe.scale.x=Q,e.add(oe)}const z=n.quality==="low"?36:96,W=new gg(new on(1,12,10),new Uo({color:14677744,roughness:.04,metalness:0,transparent:!0,opacity:.42,clearcoat:1}),z);W.frustumCulled=!1,e.add(W);const Y=Array.from({length:z},()=>({x:0,y:99,z:0,r:.02,s:0}));let ge=0,Ne=0;const j=(_e,Q,oe)=>{const ee=Y[ge];ge=(ge+1)%z,ee.x=_e+(i()-.5)*.08,ee.y=Q,ee.z=oe,ee.r=.014+i()*.03,ee.s=i()*6},he=new Qt,ve=new sl([new N(1.05,1.45,-1),new N(1.05,1.72,-.95),new N(1.02,1.78,-.7),new N(1,1.9,-.55)]);he.add(t.copper,new No(ve,20,.045,10)),he.add(t.brass,new Un(.055,.018,8,18),{x:1,y:1.9,z:-.55,rx:-.9}),he.build(e);const xe=new Ts({color:16773324,map:ym(n),transparent:!0,opacity:0,depthWrite:!1,blending:vr}),Se=[0,1].map(_e=>{const Q=xe.clone();Q.map=null;const oe=new st(new mm(.94,1,64),Q);return oe.visible=!1,e.add(oe),{mesh:oe,material:Q,age:9,late:_e*.12}});let le=0,ze=0,ke=0,Ze=0;return{puff(_e,Q){for(let oe=0;oe<Q;oe+=1)j(_e.x+(i()-.5)*.2,_e.y+.05+i()*.12,_e.z+(i()-.5)*.15)},curtain(){ke=2.6,Ze=0},ripple(_e,Q,oe){for(const ee of Se)ee.age=-ee.late,ee.mesh.position.set(_e,Q,oe);for(let ee=0;ee<9;ee+=1)j(_e+(i()-.5)*.5,Q+(i()-.5)*.4,oe-.25-i()*.5)},update(_e,Q,oe){le+=_e,r.uTime.value+=_e*1.1,s.uTime.value+=_e,r.uPower.value=.05+oe*.34,s.uPower.value=.015+oe*.11;for(const ee of w)ee.group.rotation.z=Math.sin(le*.8+ee.phase)*ee.amount,ee.group.rotation.x=Math.sin(le*.6+ee.phase*2)*ee.amount*.6;for(let ee=0;ee<V.count;ee+=1)V.setY(ee,Math.sin(V.getX(ee)*3+le*1.4)*.014+Math.sin(V.getZ(ee)*5-le*1.1+V.getX(ee))*.012);V.needsUpdate=!0,ze+=_e*Q,H.rotation.z=-ze*.5,P.rotation.z=-ze*.5/12-2,Ne-=_e*(.15+Q),Ne<=0&&(Ne=.12+i()*.5,Q>.02&&j(1,1.95,-.53)),ke>0&&(ke-=_e,Ze-=_e,Ze<=0&&(Ze=n.quality==="low"?.11:.045,j((i()-.5)*5,It.floor+.1,-.5+i()*1.3)));for(let ee=0;ee<z;ee+=1){const ae=Y[ee];ae.y<It.surface-.03?(ae.y+=_e*(.5+ae.r*14),f.makeScale(ae.r,ae.r,ae.r).setPosition(ae.x+Math.sin(ae.y*5+ae.s)*.04,ae.y,ae.z)):f.makeScale(0,0,0),W.setMatrixAt(ee,f)}W.instanceMatrix.needsUpdate=!0;for(const ee of Se){ee.age+=_e;const ae=ee.age/.75;ee.mesh.visible=ae>0&&ae<1,ee.mesh.visible&&(ee.mesh.scale.setScalar(.08+vi(3,ae)*.95),ee.material.opacity=(1-ae)*.75)}}}}const fv=1.6,lC=Math.PI/7,uC=Math.PI*2*.95;function cC(n){const e=new om;e.background=new Ke(856078);const t=new sm(856078,20,46);e.fog=t,e.environment=RR(n),e.environmentIntensity=.58,n.renderer.toneMappingExposure=1.02;const i=bR(n),r=BR(n,e,i),s=FR(n,e,i),o=DR(n,e,i),a=aC(n,e,i),l=NR(i),u=GR(e,l),c=ZR(n,e),h=$R(n),d=zR(),p=nC(n),_=[...s.keys.map((q,de)=>({kind:"key",index:de,world:q.world,radius:.5})),...o.map((q,de)=>({kind:"gear",index:de,world:q.world,radius:.72})),{kind:"lamp",index:0,world:r.pull,radius:.24}],S=OR(n,_),g=ft.map(()=>.7),f=ft.map(()=>0),v=ft.map(q=>q.firstGear),y=ft.map(()=>!0),w=new Set,E=new N,M=new pe;let m=-1,x=0,R=0,T=null,C=0,I=!1,H=0,P=0,D=0,G=0,F=0,V=0,z=!1,W=0,Y=0,ge=0,Ne=0;o.forEach((q,de)=>q.set(v[de])),u.reset();const j=q=>q.device==="touch"?"Press":q.device==="gamepad"?"Right trigger":"Click",he=q=>q.device==="touch"?"Hold Press":q.device==="gamepad"?"Hold right trigger":"Hold click or F",ve=(q,de)=>{t.near=p.distance()+3,t.far=p.distance()+22;for(let ce=0;ce<ft.length;ce+=1){const qe=cn[v[ce]];g[ce]=Math.max(0,g[ce]-q/ft[ce].lasts*qe.thirst);const Ye=g[ce]>.93?1.12:1;f[ce]+=(nv(g[ce])*Ye-f[ce])*Math.min(1,q*4);const Oe=f[ce]>.04;if(Oe!==y[ce]&&(y[ce]=Oe,de===1)){if(h.play(Oe?"wake":"stop"),Oe)for(const O of u.swimmers)O.shoal===ce&&a.puff(O.at,ce===0?1:3);Oe||n.hud.say(`${ft[ce].fish.replace("the","The")} have run down.`,4)}o[ce].update(q,f[ce]*qe.pace*q*1.1*(ce===In?-1:1))}s.update(q,g,f,h.barrel()),a.update(q,f[In],r.level),r.update(q),u.update(q,f,v),Y=Math.max(0,Y-q*1.1),l.setGlow(Math.max(1-r.level,n.reducedMotion?0:Y)),h.update(q,{drives:f,fast:cn[v[In]].id==="quick",backward:cn[v[In]].id==="tumble",level:de})},xe=(q,de)=>{const ce=g[q];if(ce>=1)return;const qe=de/mR;g[q]=Math.min(1,ce+qe);const Ye=uC*de*(1.15-ce*.4);s.keys[q].wind(Ye),P+=Ye/(Math.PI*2),V+=de,R-=Ye,R<=0&&(R+=lC,h.click(g[q])),g[q]>=1&&(h.play("full"),s.keys[q].full(),p.nudge(.6),S.press())},Se=q=>{o[q].swap(),v[q]=o[q].gear,D+=1,m=q,x=.32,c.show(q),h.play("swap")},le=()=>{E.x=Xr(S.touch.x,ti.left+.35,ti.right-.35),E.y=Xr(S.touch.y,ti.low+.4,ti.high-.3),a.ripple(E.x,E.y,ti.z+.02),E.z=.9,u.scatter(E,1);for(const q of u.swimmers)q.fright>.6&&a.puff(q.at,1);Y=1,G+=1,h.play("glass"),p.nudge(1)},ze=q=>{const de=Math.floor(q%60);return`${Math.floor(q/60)}:${de<10?"0":""}${de}`},ke=()=>{z=!0,T=null,r.lit=!1,h.play("goodnight"),S.clear(),n.end({won:!0,title:"Lamp out",reason:"The aquarium ticks on in the dark. Wind it again whenever you like.",results:[{label:"Time at the desk",value:ze(H)},{label:"Longest tune",value:ze(Ne)},{label:"Turns of the keys",value:String(Math.round(P))},{label:"Gears swapped",value:String(D)},{label:"Taps on the glass",value:String(G)}]})},Ze=q=>{const de=T??S.on;if(de.kind==="key"){const ce=g[de.index]>=1;return{title:ft[de.index].spring,hint:ce?"Fully wound":T?"Winding":`${he(q)} to wind`,fill:g[de.index],tone:g[de.index]<.22?"#ff8a5c":"#ffc65a"}}if(de.kind==="gear"){const ce=cn[v[de.index]];return{title:`${ce.name}: ${ce.does}`,hint:`${j(q)} to swap for ${ft[de.index].fish}`,fill:null,tone:"#ffc65a"}}return de.kind==="lamp"?{title:"Lamp chain",hint:T?"Keep holding to turn in":`${j(q)} for ${r.lit?"dark":"light"}, hold to turn in`,fill:T?C/fv:null,tone:"#ffc65a"}:de.kind==="glass"&&G<3?{title:`${j(q)} to tap the glass`,hint:"",fill:null,tone:"#ffc65a"}:{title:"",hint:"",fill:null,tone:"#ffc65a"}},_e=()=>({tension:g,drives:f,gears:v,wound:V,swaps:D,taps:G,inStep:F,lit:r.lit}),Q=()=>{if(f[In]<.04)return"Stopped";if(f[In]<.85)return g[In]<.42?"Slowing":"Starting";const q=cn[v[In]].id;return q==="quick"?"Quick":q==="tumble"?"Backward":"Steady"},oe=()=>{n.hud.objective(d.line(_e())),ft.forEach((de,ce)=>n.hud.meter(de.id,de.spring,g[ce]));const q=ft.reduce((de,ce,qe)=>f[qe]>.04?de+ce.count:de,0);n.hud.counter("music","Music",Q()),n.hud.counter("fish","Swimming",`${q} of ${ft.reduce((de,ce)=>de+ce.count,0)}`)};let ee=null,ae="";return{scene:e,camera:p.camera,start(){g[0]=0,g[1]=.15,g[2]=0,ft.forEach((q,de)=>{v[de]=q.firstGear,o[de].set(q.firstGear),f[de]=nv(g[de]),y[de]=g[de]>0}),u.reset(),w.clear(),m=-1,T=null,C=0,I=!1,H=0,P=0,D=0,G=0,V=0,F=0,W=0,Y=0,ge=0,Ne=0,z=!1,d.reset(),c.clear(),r.lit=!0,S.reset(In),oe()},update(q,de){H+=q;const ce=n.hud.layout();if(de.pressed("use")&&(I=!I,h.play("hop")),de.pressed("jump")&&!T&&(S.hop(p.camera),h.play("hop")),p.update(q,ce,I?"close":"desk",S.x,S.y),S.update(q,de,p.camera,ce,T!==null),de.pressed("primary")){S.press();const Oe=S.on;Oe.kind==="key"?(T=Oe,R=0,g[Oe.index]>=1&&(h.play("wood"),s.keys[Oe.index].knock())):Oe.kind==="gear"?Se(Oe.index):Oe.kind==="glass"?le():Oe.kind==="lamp"?(T=Oe,C=0,r.lit=!r.lit,r.tug(),h.play(r.lit?"lampOn":"lampOff")):h.play("wood")}if(de.pressed("secondary")&&(S.press(),le()),T&&(S.slipped||!de.held("primary"))&&(T=null),(T==null?void 0:T.kind)==="key"&&xe(T.index,q),(T==null?void 0:T.kind)==="lamp"&&(C+=q,C>=fv)){ve(q,1),ke();return}m>=0&&(x-=q,x<=0&&(h.play("seat"),p.nudge(.4),m=-1)),ve(q,1);const qe=T??S.on;c.update(q,u,v,qe.kind==="key"||qe.kind==="gear"?qe.index:-1),ge=f[In]>.04?ge+q:0,Ne=Math.max(Ne,ge),v.forEach((Oe,O)=>{f[O]>.3&&w.add(`${O}-${Oe}`)}),W=Math.max(W,w.size/(ft.length*cn.length));const Ye=u.inStep();Ye>F&&(h.play("step"),v.forEach((Oe,O)=>{f[O]>.05&&v.some((At,Je)=>Je!==O&&At===Oe&&f[Je]>.05)&&c.show(O)}),Ye===ft.length&&a.curtain(),n.hud.say(Ye===ft.length?"All three shoals fall into step.":"Two shoals share a gear and fall into step.",4)),F=Ye,d.update(_e())&&h.play("done"),oe(),S.draw(n.hud.layout(),Ze(de))},idle(q){for(let de=0;de<g.length;de+=1)g[de]=Math.max(g[de],z?.3:.6);z||(r.lit=!0),S.clear(),c.clear(),p.update(q,n.hud.layout(),"title",0,0),ve(q,z?.6:.45)},snapshot(){return{score:0,progress:W,health:1,stats:{spratSpring:g[0],mainSpring:g[1],lanternSpring:g[2],spratGear:v[0],mainGear:v[1],lanternGear:v[2],swimsSeen:w.size,ideasTried:d.done,inStep:F,keyTurns:Math.round(P*10)/10,gearsSwapped:D,taps:G,lampLit:r.lit?1:0,close:I?1:0}}},resize(){p.snap()},render(q){if(n.quality==="low"){q.render(e,p.camera);return}q.getDrawingBufferSize(M);const de=`${M.x}x${M.y}`;if(!ee){const ce=new zn(M.x,M.y,{type:kn,samples:4});ee=new fR(q,ce),ee.setPixelRatio(1),ee.addPass(new dR(e,p.camera)),ee.addPass(new Fo(new pe(M.x/2,M.y/2),.2,.5,1.4)),ee.addPass(new hR),ae=""}de!==ae&&(ae=de,ee.setSize(M.x,M.y)),ee.render()}}}const fC={title:"Clockwork Aquarium",tagline:"A wind-up toy for a quiet desk",briefing:"Wind the three keys and the brass fish swim. Swap the gears behind the glass to change how they go. Tap the glass and they scatter. There is no hurry.",theme:{accent:"#e0a63f",ink:"#fff2d0",surface:"#1c130b"},actions:{primary:"Press",secondary:"Tap",jump:"Next",use:"Lean in"},setup:cC},hC=["primary","secondary","jump","dash","use"],hv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],dv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},xu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},dC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},sh=56,pC=.16;class mC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,sh);this.stickVector={x:s/a*(l/sh),y:-o/a*(l/sh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const _ of t)xu[_]&&a.add(xu[_]);for(const _ of this.tapped)xu[_]&&a.add(xu[_]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const _ of l){if(!_||!_.connected)continue;const S=E=>Math.abs(_.axes[E]??0)>pC?_.axes[E]:0,g=S(0),f=S(1),v=S(2),y=S(3);let w=g!==0||f!==0||v!==0||y!==0;i+=g,r-=f,s+=v*2.6*e,o-=y*1.8*e;for(const[E,M]of Object.entries(dC))(d=_.buttons[Number(E)])!=null&&d.pressed&&(a.add(M),w=!0);(p=_.buttons[9])!=null&&p.pressed&&(u=!0),w&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const gC=[],oh={items:gC},pv=oh==null?void 0:oh.items,Em=(Array.isArray(pv)?pv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),vC=new Set(Em.map(n=>n.id)),mv=Em.some(n=>n.kind==="coin"),yu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},_C={low:1,medium:1.5,high:2},xC={low:1e6,medium:16e5,high:16e5},Kd=new Set,Pn=n=>(n&&Kd.size<4e3&&Kd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Kd],writable:!1,configurable:!1});function De(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function yC(n,e){var Te;await aS();let t={...yu},i={},r=0;try{const k=JSON.parse(gn.loadSaved()||"{}");if(k&&typeof k=="object"){const J=k.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):yu.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):yu.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:yu.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},k.store&&typeof k.store=="object"&&(i=k.store),typeof k.best=="number"&&Number.isFinite(k.best)&&(r=Math.max(0,Math.floor(k.best)))}}catch{}const s=()=>gn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=De("canvas",{id:"toki-view",tabindex:0}),c=De("canvas",{id:"toki-hud-canvas"}),h=De("div",{class:"toki-objective"}),d=De("div",{class:"toki-meters"}),p=De("div",{class:"toki-counters"}),_=De("div",{class:"toki-say",role:"status"}),S=De("div",{class:"toki-crosshair",hidden:!0}),g=De("div",{class:"toki-say-room"},[_]),f=De("div",{id:"toki-hud"},[h,d,p,g,S]),v=De("div",{class:"toki-safe"}),y=De("div",{class:"toki-stick",hidden:!0},[De("div",{class:"toki-knob"})]),w=De("div",{class:"toki-touch-buttons",hidden:!0}),E=De("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ye()}),M=De("div",{id:"toki-screen",hidden:!0}),m=De("div",{id:"toki-shell"},[u,c,f,y,w,E,M,v]);m.style.setProperty("--accent",n.theme.accent),m.style.setProperty("--ink",n.theme.ink),m.style.setProperty("--surface",n.theme.surface),e.replaceChildren(m),document.title=n.title;const x=new sR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});x.shadowMap.enabled=t.quality!=="low",x.shadowMap.type=Ix,x.toneMapping=Hc,x.info.autoReset=!1;let R=1,T=0,C=!1;const I=()=>{const k=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(xC[t.quality]/k),fe=Math.min(window.devicePixelRatio||1,_C[t.quality],J)*R;Math.abs(fe-x.getPixelRatio())>.01&&x.setPixelRatio(fe)};I();const H=new AudioContext,P=H.createGain(),D=H.createAnalyser();D.fftSize=512,P.gain.value=t.volume,P.connect(D),D.connect(H.destination);const G=new Float32Array(D.fftSize);let F=0;const V=new Map,z=new Map;let W=0,Y=null,ge=!1;const Ne=[],j=()=>{const k=m.getBoundingClientRect(),J=e.clientWidth||1,fe=e.clientHeight||1,X=ui=>{const Mi=ui.getBoundingClientRect();return Mi.width<1||Mi.height<1?null:Object.freeze({left:Math.floor(Mi.left-k.left),top:Math.floor(Mi.top-k.top),right:Math.ceil(Mi.right-k.left),bottom:Math.ceil(Mi.bottom-k.top)})},ye=window.getComputedStyle(v),Ge=ui=>Math.max(0,Math.round(parseFloat(ui)||0)),Ee=Object.freeze({top:Ge(ye.paddingTop),right:Ge(ye.paddingRight),bottom:Ge(ye.paddingBottom),left:Ge(ye.paddingLeft)}),nt=window.getComputedStyle(m).getPropertyValue("--toki-shape").trim(),wt=X(h),Ct=X(d),Wt=X(p),bn=X(g),Kn=X(w),Qi=X(E);let zi=Ee.left,Xt=Ee.top,Zn=J-Ee.right,Si=fe-Ee.bottom;for(const ui of[wt,Qi,Wt,Ct,bn])ui&&(ui.top+ui.bottom<fe?Xt=Math.max(Xt,ui.bottom):Si=Math.min(Si,ui.top));return Kn&&Kn.top<Si&&Kn.bottom>Xt&&((Kn.left-zi)*(Si-Xt)>=(Zn-zi)*(Kn.top-Xt)?Zn=Math.min(Zn,Kn.left):Si=Kn.top),Zn=Math.max(zi,Zn),Si=Math.max(Xt,Si),Object.freeze({width:J,height:fe,shape:nt==="upright"||nt==="short"?nt:"wide",touch:!E.hidden,inset:Ee,objective:wt,meters:Ct,counters:Wt,say:bn,actions:Kn,pause:Qi,free:Object.freeze({left:zi,top:Xt,right:Zn,bottom:Si})})},he={layout(){return Y??(Y=j())},onLayout(k){typeof k=="function"&&Ne.length<8&&Ne.push(k)},objective(k){h.textContent!==k&&(Y=null),h.textContent=Pn(k),h.hidden=!k},meter(k,J,fe){let X=V.get(k);if(fe===null){X==null||X.row.remove(),V.delete(k),Y=null;return}if(!X){Y=null;const ye=De("div",{class:"toki-meter-fill"}),Ge=De("div",{class:"toki-meter"},[De("span",{text:Pn(J)}),De("div",{class:"toki-meter-track"},[ye])]);d.append(Ge),X={row:Ge,fill:ye},V.set(k,X)}X.fill.style.width=`${Math.round(Math.min(1,Math.max(0,fe))*100)}%`},counter(k,J,fe){let X=z.get(k);if(fe===null){X==null||X.row.remove(),z.delete(k),Y=null;return}if(!X){Y=null;const ye=De("strong"),Ge=De("div",{class:"toki-counter"},[De("span",{text:Pn(J)}),ye]);p.append(Ge),X={row:Ge,value:ye},z.set(k,X)}X.value.textContent!==fe&&((X.value.textContent||"").length!==fe.length&&(Y=null),X.value.textContent=Pn(fe))},say(k,J=4){_.textContent=Pn(k),_.hidden=!k,Y=null,window.clearTimeout(W),k&&(W=window.setTimeout(()=>{_.hidden=!0,Y=null},J*1e3))},crosshair(k){S.hidden=!k},canvas:c},ve=()=>{var k;he.objective("");for(const J of[...V.keys()])he.meter(J,"",null);for(const J of[...z.keys()])he.counter(J,"",null);he.say(""),he.crosshair(!1),(k=c.getContext("2d"))==null||k.clearRect(0,0,c.width,c.height)};let xe=a?"preview":"title",Se=!1,le={title:"",reason:"",results:[],newBest:!1};const ze=(k,J)=>typeof k=="string"||typeof k=="number"?String(k).replace(/\s+/g," ").trim().slice(0,J):"",ke={renderer:x,audio:{ctx:H,out:P},hud:he,owns:k=>vC.has(k)&&gn.owns(k),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(k,J){const fe=document.createElement("canvas");return fe.width=Math.max(1,Math.min(4096,Math.floor(k))),fe.height=Math.max(1,Math.min(4096,Math.floor(J))),fe},end(k){if(xe!=="playing")return;xe="ended",Se=!!(k!=null&&k.won),_e.releaseAll(),ee();const J=Math.max(0,Math.floor(ae.snapshot().score||0)),fe=(Array.isArray(k==null?void 0:k.results)?k.results:[]).slice(0,6).map(ye=>({label:ze(ye==null?void 0:ye.label,24),value:ze(ye==null?void 0:ye.value,24)})).filter(ye=>ye.label&&ye.value),X=J>r;X&&(r=J,s()),le={title:ze(k==null?void 0:k.title,40),reason:ze(k==null?void 0:k.reason,160),results:fe,newBest:X},gn.gameOver(J,Se),me("ended")},store:{get:k=>i[k],set(k,J){k.length>32||Object.keys(i).length>=16&&!(k in i)||(i[k]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const k=(o.get("preview")||"").split(",").filter(Boolean);gn.setOwnedForPreview(k),f.hidden=!0;const J=new om;J.background=new Ke(1645345),J.add(new _y(14673663,2105898,1.1));const fe=new Yd(16777215,2.4);fe.position.set(3,5,4),fe.castShadow=!0,J.add(fe);const X=new Yd(10467327,1.2);X.position.set(-4,2,-3),J.add(X);const ye=new st(new Jr(1.6,48),new St({color:2369070,roughness:.9}));ye.rotation.x=-Math.PI/2,ye.receiveShadow=!0,J.add(ye);const Ge=n.preview?n.preview(ke,k):new Dt,Ee=new ns().setFromObject(Ge),nt=Ee.getSize(new N),wt=Ee.getCenter(new N),Ct=1.5/Math.max(nt.x,nt.y,nt.z,.001),Wt=new Dt;Ge.position.sub(wt),Wt.add(Ge),Wt.scale.setScalar(Ct),Wt.position.y=nt.y*Ct/2+.02,J.add(Wt);const bn=new Vn(38,1,.1,50);bn.position.set(2.1,1.5,2.6),bn.lookAt(0,.7,0);const Kn=()=>{const Xt=e.clientWidth||1,Zn=e.clientHeight||1;x.setSize(Xt,Zn,!1),bn.aspect=Xt/Zn,bn.updateProjectionMatrix()};new ResizeObserver(Kn).observe(e),Kn();let Qi=0;const zi=Xt=>{l||(Wt.rotation.y=Xt*6e-4),x.info.reset(),x.render(J,bn),Qi+=1,gn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Qi,runSeconds:0,fps:0,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:!0,look:wu,audioPeak:0,camera:[bn.position.x,bn.position.y,bn.position.z],yaw:0,pitch:0,device:"keyboard"}),Qi===3&&gn.ready(),window.requestAnimationFrame(zi)};window.requestAnimationFrame(zi);return}const Ze=hC.filter(k=>typeof n.actions[k]=="string"),_e=new mC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{xe==="playing"?Ye():xe==="paused"&&Je==="pause"&&Oe()},onTouch:()=>{vt=!0,Pe()},onStick:k=>{y.hidden=!k,k&&(y.style.left=`${k.x}px`,y.style.top=`${k.y}px`,y.firstElementChild.style.transform=`translate(${k.dx}px, ${k.dy}px)`)}});for(const k of Ze){const J=De("button",{type:"button",class:`toki-touch toki-touch-${k}`,text:Pn(n.actions[k])}),fe=X=>ye=>{ye.preventDefault(),_e.setTouchAction(k,X)};J.addEventListener("pointerdown",fe(!0));for(const X of["pointerup","pointercancel","pointerleave"])J.addEventListener(X,fe(!1));w.append(J)}let Q=!1;const oe=()=>{var k;if(_e.device==="keyboard")try{const J=u.requestPointerLock();(k=J==null?void 0:J.catch)==null||k.call(J,()=>{})}catch{}},ee=()=>{document.pointerLockElement&&document.exitPointerLock(),Q=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Q=!0:Q&&xe==="playing"&&(Q=!1,Ye())}),document.addEventListener("visibilitychange",()=>{document.hidden&&xe==="playing"&&Ye()}),u.addEventListener("pointerdown",k=>{window.focus(),xe==="playing"&&k.pointerType==="mouse"&&oe()});const ae=n.setup(ke),q={};for(const k of n.options||[])q[k.id]=((Te=k.choices[0])==null?void 0:Te.id)??"";let de=0,ce=0;const qe=()=>{ve(),_e.releaseAll(),ae.start({...q}),de=0,ce=0,F=0,xe="playing",me(null),H.resume(),gn.gameplayStart(),oe(),C=!1,T=0},Ye=()=>{xe==="playing"&&(xe="paused",_e.releaseAll(),ee(),H.suspend(),me("pause"))},Oe=()=>{xe==="paused"&&(xe="playing",me(null),H.resume(),oe())},O=()=>{ve(),xe="title",H.resume(),me("title")};gn.onPause(()=>Ye()),gn.onContinue(()=>{xe!=="ended"||Se||!mv||!ae.resume||(_e.releaseAll(),ae.resume(),xe="playing",me(null),H.resume())}),window.addEventListener("keydown",k=>{k.code!=="Enter"||k.repeat||Je!=="title"&&Je!=="ended"&&Je!=="pause"||(k.preventDefault(),Je==="pause"?Oe():qe())});const At=k=>{var J;k&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&k.focus({preventScroll:!0})};let Je=null,vt=!1;function Pe(){const k=vt&&Je===null;w.hidden===k&&(Y=null,ge=!0),w.hidden=!k,E.hidden=!k}let xt="title";const Be=(k,J,fe,X=!1)=>De("button",{id:k,type:"button",class:X?"toki-button toki-primary":"toki-button",text:J,onclick:fe}),Qe=(k,J,fe,X)=>De("div",{class:"toki-field"},[De("span",{class:"toki-label",text:k}),De("div",{class:"toki-segmented",role:"group","aria-label":k},J.map(ye=>De("button",{type:"button",class:"toki-segment","aria-pressed":String(fe()===ye.id),text:ye.label,onclick:()=>{X(ye.id),me(Je)}})))]),L=(k,J,fe,X,ye,Ge)=>{const Ee=De("input",{type:"range",min:J,max:fe,step:X,value:ye,"aria-label":k,oninput:()=>{Ge(Number(Ee.value)),s()}});return De("label",{class:"toki-field"},[De("span",{class:"toki-label",text:k}),Ee])},A=(k,J,fe)=>{const X=De("input",{type:"checkbox","aria-label":k,oninput:()=>{fe(X.checked),s()}});return X.checked=J,De("label",{class:"toki-field toki-toggle"},[De("span",{class:"toki-label",text:k}),X])},$=()=>Em.length>0&&gn.hasStore()?Be("toki-store","Store",()=>gn.openStore()):null;function me(k){if(Je=k,Pe(),M.hidden=k===null,M.dataset.screen=k??"",f.hidden=xe!=="playing"&&xe!=="paused",Y=null,k===null){M.replaceChildren(),At(u);return}let J;if(k==="title")J=De("div",{class:"toki-panel toki-title"},[De("h1",{text:Pn(n.title)}),De("p",{class:"toki-tagline",text:Pn(n.tagline)}),De("p",{class:"toki-briefing",text:Pn(n.briefing)}),...(n.options||[]).map(fe=>Qe(Pn(fe.label),fe.choices.map(X=>({id:X.id,label:Pn(X.label)})),()=>q[fe.id],X=>{q[fe.id]=X})),De("div",{class:"toki-row"},[Be("toki-play","Play",qe,!0),$(),Be("toki-settings","Settings",()=>{xt="title",me("settings")}),Be("toki-controls","Controls",()=>{xt="title",me("controls")})])]);else if(k==="pause")J=De("div",{class:"toki-panel"},[De("h2",{text:"Paused"}),De("div",{class:"toki-column"},[Be("toki-resume","Resume",Oe,!0),$(),Be("toki-settings","Settings",()=>{xt="pause",me("settings")}),Be("toki-controls","Controls",()=>{xt="pause",me("controls")}),Be("toki-restart","Restart",qe),Be("toki-title","Quit to title",O)])]);else if(k==="ended"){const fe=Math.max(0,Math.floor(ae.snapshot().score||0)),X=ye=>ye.toLocaleString("en-US");J=De("div",{class:`toki-panel toki-ended ${Se?"toki-won":"toki-lost"}`},[De("p",{class:"toki-tagline",text:Se?"Run complete":"Run over"}),De("h2",{text:Pn(le.title)||(Se?"You made it":"Not this time")}),le.reason?De("p",{class:"toki-briefing",text:Pn(le.reason)}):null,De("div",{class:"toki-scoreline"},[De("div",{class:"toki-score"},[De("span",{class:"toki-label",text:"Score"}),De("strong",{text:X(fe)})]),De("div",{class:"toki-score toki-best"},[De("span",{class:"toki-label",text:le.newBest?"New best":"Best"}),De("strong",{text:X(Math.max(r,fe))})])]),le.results.length?De("dl",{class:"toki-results"},le.results.flatMap(ye=>[De("dt",{text:Pn(ye.label)}),De("dd",{text:Pn(ye.value)})])):null,De("div",{class:"toki-row"},[Be("toki-again","Play again",qe,!0),!Se&&mv&&ae.resume&&gn.hasContinue()?Be("toki-continue","Continue",()=>gn.offerContinue()):null,$(),Be("toki-title","Title",O)])])}else if(k==="settings")J=De("div",{class:"toki-panel"},[De("h2",{text:"Settings"}),L("Volume",0,1,.05,t.volume,fe=>{t.volume=fe,P.gain.value=fe}),L("Look sensitivity",.2,3,.1,t.sensitivity,fe=>{t.sensitivity=fe}),A("Invert look up and down",t.invertY,fe=>{t.invertY=fe}),Qe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,fe=>{t.quality=fe,x.shadowMap.enabled=fe!=="low",R=1,C=!1,T=0,I(),s()}),A("Reduce motion",t.reducedMotion,fe=>{t.reducedMotion=fe}),De("div",{class:"toki-row"},[Be("toki-back","Back",()=>me(xt),!0)])]);else{const fe=[["Move",hv[0][1],"Left stick"],["Look",hv[1][1],"Right stick"],...Ze.map(X=>[n.actions[X],dv[X].keyboard,dv[X].controller]),["Pause","Esc or P","Start"]];J=De("div",{class:"toki-panel"},[De("h2",{text:"Controls"}),De("table",{class:"toki-table"},[De("thead",{},[De("tr",{},[De("th",{text:""}),De("th",{text:"Keyboard and mouse"}),De("th",{text:"Controller"})])]),De("tbody",{},fe.map(([X,ye,Ge])=>De("tr",{},[De("th",{text:X}),De("td",{text:ye}),De("td",{text:Ge})])))]),De("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),De("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),De("div",{class:"toki-row"},[Be("toki-back","Back",()=>me(xt),!0)])])}M.replaceChildren(J),M.scrollTop=0,At(J.querySelector(".toki-primary"))}const ue=()=>{var fe;const k=e.clientWidth||1,J=e.clientHeight||1;I(),x.setSize(k,J,!1),ae.camera.aspect=k/J,ae.camera.updateProjectionMatrix(),c.width=k,c.height=J,Y=null,ge=!0,(fe=ae.resize)==null||fe.call(ae,k,J)};new ResizeObserver(ue).observe(e),ue();const Ae=new N,Re=new N;let ie=wu;const se=()=>{const k=ae.scene,J={...wu,environment:k.environment!==null,fog:k.fog!==null,post:typeof ae.render=="function"};return k.traverseVisible(fe=>{if(fe instanceof gl){J.lights+=1,fe.castShadow&&(J.shadowLights+=1);return}if(!(fe instanceof st))return;J.meshes+=1,fe.castShadow&&(J.casters+=1);const X=Array.isArray(fe.material)?fe.material[0]:fe.material;X&&(X instanceof St?(J.lit+=1,(X.map||X.bumpMap||X.normalMap||X.roughnessMap)&&(J.textured+=1),(X.bumpMap||X.normalMap)&&(J.relief+=1),(J.environment||X.envMap)&&(J.reflecting+=1)):X instanceof nE||X instanceof tE||X instanceof bg?(J.lit+=1,(X.map||X.bumpMap||X.normalMap)&&(J.textured+=1),(X.bumpMap||X.normalMap)&&(J.relief+=1),!(X instanceof bg)&&X.envMap&&(J.reflecting+=1)):X instanceof Ts?J.unlit+=1:J.custom+=1)}),J},we=[];let U=performance.now(),re=0,ne=0;const Ce=k=>{var wt;const J=(k-U)/1e3;U=k;const fe=Math.min(Math.max(J,0),1/20);if(ne+=1,ge){ge=!1;const Ct=he.layout();for(const Wt of Ne)Wt(Ct)}xe==="playing"?(_e.beginFrame(fe),ae.update(fe,_e),de+=1,ce+=fe):(xe==="title"||xe==="ended")&&((wt=ae.idle)==null||wt.call(ae,fe)),x.info.reset(),ae.render?ae.render(x):x.render(ae.scene,ae.camera);const X=J>.25;xe!=="paused"&&!X&&(we.push(J),we.length>90&&we.shift());const ye=we.reduce((Ct,Wt)=>Ct+Wt,0)/Math.max(1,we.length),Ge=ye>0?1/ye:0;if(ne%6===0&&H.state==="running"){D.getFloatTimeDomainData(G);let Ct=0;for(let Wt=0;Wt<G.length;Wt+=1)Ct+=G[Wt]*G[Wt];F=Math.max(F,Math.sqrt(Ct/G.length))}if(X)re=0;else if(xe!=="paused"&&we.length>=45&&!C){if(T>0)Ge<T*1.1&&(C=!0,R=1,I(),we.length=0),T=0,re=0;else if(re=Ge<50?re+J:0,re>1.5&&R>.5){const Ct=R===1;Ct&&(T=Ge),R=Math.max(.5,R*(Ct?.7:.85)),I(),re=0,we.length=0}}(ne===2||ne%60===0)&&(ie=se());const Ee=ae.snapshot();ae.camera.getWorldPosition(Re),ae.camera.getWorldDirection(Ae);const nt={phase:xe,score:Math.max(0,Math.floor(Ee.score||0)),progress:Math.min(1,Math.max(0,Ee.progress||0)),health:Math.min(1,Math.max(0,Ee.health??1)),stats:Ee.stats||{},tick:de,runSeconds:ce,fps:Ge,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:x.shadowMap.enabled,look:ie,audioPeak:F,camera:[Re.x,Re.y,Re.z],yaw:Math.atan2(Ae.x,Ae.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ae.y))),device:_e.device};gn.report(nt),ne===2&&gn.ready(),window.requestAnimationFrame(Ce)};me("title"),window.requestAnimationFrame(Ce)}function SC(){const n=Ma.useRef(null),e=Ma.useRef(!1);return Ma.useEffect(()=>{e.current||!n.current||(e.current=!0,yC(fC,n.current))},[]),bv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Lx(document.getElementById("root")).render(bv.jsx(SC,{}));

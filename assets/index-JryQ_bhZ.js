(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();var mM=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function hp(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var _0={exports:{}},jc={},v0={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ll=Symbol.for("react.element"),gM=Symbol.for("react.portal"),_M=Symbol.for("react.fragment"),vM=Symbol.for("react.strict_mode"),xM=Symbol.for("react.profiler"),yM=Symbol.for("react.provider"),SM=Symbol.for("react.context"),MM=Symbol.for("react.forward_ref"),EM=Symbol.for("react.suspense"),wM=Symbol.for("react.memo"),TM=Symbol.for("react.lazy"),og=Symbol.iterator;function AM(t){return t===null||typeof t!="object"?null:(t=og&&t[og]||t["@@iterator"],typeof t=="function"?t:null)}var x0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y0=Object.assign,S0={};function sa(t,e,n){this.props=t,this.context=e,this.refs=S0,this.updater=n||x0}sa.prototype.isReactComponent={};sa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};sa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function M0(){}M0.prototype=sa.prototype;function fp(t,e,n){this.props=t,this.context=e,this.refs=S0,this.updater=n||x0}var dp=fp.prototype=new M0;dp.constructor=fp;y0(dp,sa.prototype);dp.isPureReactComponent=!0;var ag=Array.isArray,E0=Object.prototype.hasOwnProperty,pp={current:null},w0={key:!0,ref:!0,__self:!0,__source:!0};function T0(t,e,n){var i,r={},o=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(o=""+e.key),e)E0.call(e,i)&&!w0.hasOwnProperty(i)&&(r[i]=e[i]);var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){for(var c=Array(u),h=0;h<u;h++)c[h]=arguments[h+2];r.children=c}if(t&&t.defaultProps)for(i in u=t.defaultProps,u)r[i]===void 0&&(r[i]=u[i]);return{$$typeof:Ll,type:t,key:o,ref:a,props:r,_owner:pp.current}}function bM(t,e){return{$$typeof:Ll,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function mp(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ll}function CM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var lg=/\/+/g;function Uh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?CM(""+t.key):e.toString(36)}function Wu(t,e,n,i,r){var o=typeof t;(o==="undefined"||o==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(o){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Ll:case gM:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Uh(a,0):i,ag(r)?(n="",t!=null&&(n=t.replace(lg,"$&/")+"/"),Wu(r,e,n,"",function(h){return h})):r!=null&&(mp(r)&&(r=bM(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(lg,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",ag(t))for(var u=0;u<t.length;u++){o=t[u];var c=i+Uh(o,u);a+=Wu(o,e,n,c,r)}else if(c=AM(t),typeof c=="function")for(t=c.call(t),u=0;!(o=t.next()).done;)o=o.value,c=i+Uh(o,u++),a+=Wu(o,e,n,c,r);else if(o==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function tu(t,e,n){if(t==null)return t;var i=[],r=0;return Wu(t,i,"","",function(o){return e.call(n,o,r++)}),i}function LM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var On={current:null},ju={transition:null},PM={ReactCurrentDispatcher:On,ReactCurrentBatchConfig:ju,ReactCurrentOwner:pp};function A0(){throw Error("act(...) is not supported in production builds of React.")}ht.Children={map:tu,forEach:function(t,e,n){tu(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return tu(t,function(){e++}),e},toArray:function(t){return tu(t,function(e){return e})||[]},only:function(t){if(!mp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ht.Component=sa;ht.Fragment=_M;ht.Profiler=xM;ht.PureComponent=fp;ht.StrictMode=vM;ht.Suspense=EM;ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=PM;ht.act=A0;ht.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=y0({},t.props),r=t.key,o=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(o=e.ref,a=pp.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var u=t.type.defaultProps;for(c in e)E0.call(e,c)&&!w0.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&u!==void 0?u[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){u=Array(c);for(var h=0;h<c;h++)u[h]=arguments[h+2];i.children=u}return{$$typeof:Ll,type:t.type,key:r,ref:o,props:i,_owner:a}};ht.createContext=function(t){return t={$$typeof:SM,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:yM,_context:t},t.Consumer=t};ht.createElement=T0;ht.createFactory=function(t){var e=T0.bind(null,t);return e.type=t,e};ht.createRef=function(){return{current:null}};ht.forwardRef=function(t){return{$$typeof:MM,render:t}};ht.isValidElement=mp;ht.lazy=function(t){return{$$typeof:TM,_payload:{_status:-1,_result:t},_init:LM}};ht.memo=function(t,e){return{$$typeof:wM,type:t,compare:e===void 0?null:e}};ht.startTransition=function(t){var e=ju.transition;ju.transition={};try{t()}finally{ju.transition=e}};ht.unstable_act=A0;ht.useCallback=function(t,e){return On.current.useCallback(t,e)};ht.useContext=function(t){return On.current.useContext(t)};ht.useDebugValue=function(){};ht.useDeferredValue=function(t){return On.current.useDeferredValue(t)};ht.useEffect=function(t,e){return On.current.useEffect(t,e)};ht.useId=function(){return On.current.useId()};ht.useImperativeHandle=function(t,e,n){return On.current.useImperativeHandle(t,e,n)};ht.useInsertionEffect=function(t,e){return On.current.useInsertionEffect(t,e)};ht.useLayoutEffect=function(t,e){return On.current.useLayoutEffect(t,e)};ht.useMemo=function(t,e){return On.current.useMemo(t,e)};ht.useReducer=function(t,e,n){return On.current.useReducer(t,e,n)};ht.useRef=function(t){return On.current.useRef(t)};ht.useState=function(t){return On.current.useState(t)};ht.useSyncExternalStore=function(t,e,n){return On.current.useSyncExternalStore(t,e,n)};ht.useTransition=function(){return On.current.useTransition()};ht.version="18.3.1";v0.exports=ht;var lt=v0.exports;const gp=hp(lt);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var RM=lt,IM=Symbol.for("react.element"),NM=Symbol.for("react.fragment"),DM=Object.prototype.hasOwnProperty,UM=RM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,OM={key:!0,ref:!0,__self:!0,__source:!0};function b0(t,e,n){var i,r={},o=null,a=null;n!==void 0&&(o=""+n),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)DM.call(e,i)&&!OM.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:IM,type:t,key:o,ref:a,props:r,_owner:UM.current}}jc.Fragment=NM;jc.jsx=b0;jc.jsxs=b0;_0.exports=jc;var X=_0.exports,Kf={},C0={exports:{}},ei={},L0={exports:{}},P0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(O,$){var H=O.length;O.push($);e:for(;0<H;){var ie=H-1>>>1,pe=O[ie];if(0<r(pe,$))O[ie]=$,O[H]=pe,H=ie;else break e}}function n(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var $=O[0],H=O.pop();if(H!==$){O[0]=H;e:for(var ie=0,pe=O.length,Ie=pe>>>1;ie<Ie;){var W=2*(ie+1)-1,ae=O[W],ce=W+1,Fe=O[ce];if(0>r(ae,H))ce<pe&&0>r(Fe,ae)?(O[ie]=Fe,O[ce]=H,ie=ce):(O[ie]=ae,O[W]=H,ie=W);else if(ce<pe&&0>r(Fe,H))O[ie]=Fe,O[ce]=H,ie=ce;else break e}}return $}function r(O,$){var H=O.sortIndex-$.sortIndex;return H!==0?H:O.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;t.unstable_now=function(){return o.now()}}else{var a=Date,u=a.now();t.unstable_now=function(){return a.now()-u}}var c=[],h=[],p=1,d=null,m=3,_=!1,x=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(O){for(var $=n(h);$!==null;){if($.callback===null)i(h);else if($.startTime<=O)i(h),$.sortIndex=$.expirationTime,e(c,$);else break;$=n(h)}}function T(O){if(S=!1,M(O),!x)if(n(c)!==null)x=!0,Z(I);else{var $=n(h);$!==null&&se(T,$.startTime-O)}}function I(O,$){x=!1,S&&(S=!1,g(F),F=-1),_=!0;var H=m;try{for(M($),d=n(c);d!==null&&(!(d.expirationTime>$)||O&&!U());){var ie=d.callback;if(typeof ie=="function"){d.callback=null,m=d.priorityLevel;var pe=ie(d.expirationTime<=$);$=t.unstable_now(),typeof pe=="function"?d.callback=pe:d===n(c)&&i(c),M($)}else i(c);d=n(c)}if(d!==null)var Ie=!0;else{var W=n(h);W!==null&&se(T,W.startTime-$),Ie=!1}return Ie}finally{d=null,m=H,_=!1}}var N=!1,P=null,F=-1,K=5,A=-1;function U(){return!(t.unstable_now()-A<K)}function le(){if(P!==null){var O=t.unstable_now();A=O;var $=!0;try{$=P(!0,O)}finally{$?ue():(N=!1,P=null)}}else N=!1}var ue;if(typeof w=="function")ue=function(){w(le)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,J=z.port2;z.port1.onmessage=le,ue=function(){J.postMessage(null)}}else ue=function(){y(le,0)};function Z(O){P=O,N||(N=!0,ue())}function se(O,$){F=y(function(){O(t.unstable_now())},$)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(O){O.callback=null},t.unstable_continueExecution=function(){x||_||(x=!0,Z(I))},t.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K=0<O?Math.floor(1e3/O):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(O){switch(m){case 1:case 2:case 3:var $=3;break;default:$=m}var H=m;m=$;try{return O()}finally{m=H}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(O,$){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var H=m;m=O;try{return $()}finally{m=H}},t.unstable_scheduleCallback=function(O,$,H){var ie=t.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?ie+H:ie):H=ie,O){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=H+pe,O={id:p++,callback:$,priorityLevel:O,startTime:H,expirationTime:pe,sortIndex:-1},H>ie?(O.sortIndex=H,e(h,O),n(c)===null&&O===n(h)&&(S?(g(F),F=-1):S=!0,se(T,H-ie))):(O.sortIndex=pe,e(c,O),x||_||(x=!0,Z(I))),O},t.unstable_shouldYield=U,t.unstable_wrapCallback=function(O){var $=m;return function(){var H=m;m=$;try{return O.apply(this,arguments)}finally{m=H}}}})(P0);L0.exports=P0;var FM=L0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kM=lt,Jn=FM;function _e(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var R0=new Set,rl={};function Ws(t,e){Xo(t,e),Xo(t+"Capture",e)}function Xo(t,e){for(rl[t]=e,t=0;t<e.length;t++)R0.add(e[t])}var pr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qf=Object.prototype.hasOwnProperty,zM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ug={},cg={};function BM(t){return Qf.call(cg,t)?!0:Qf.call(ug,t)?!1:zM.test(t)?cg[t]=!0:(ug[t]=!0,!1)}function HM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function GM(t,e,n,i){if(e===null||typeof e>"u"||HM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Fn(t,e,n,i,r,o,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=o,this.removeEmptyString=a}var gn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){gn[t]=new Fn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];gn[e]=new Fn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){gn[t]=new Fn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){gn[t]=new Fn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){gn[t]=new Fn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){gn[t]=new Fn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){gn[t]=new Fn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){gn[t]=new Fn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){gn[t]=new Fn(t,5,!1,t.toLowerCase(),null,!1,!1)});var _p=/[\-:]([a-z])/g;function vp(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(_p,vp);gn[e]=new Fn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(_p,vp);gn[e]=new Fn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(_p,vp);gn[e]=new Fn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){gn[t]=new Fn(t,1,!1,t.toLowerCase(),null,!1,!1)});gn.xlinkHref=new Fn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){gn[t]=new Fn(t,1,!1,t.toLowerCase(),null,!0,!0)});function xp(t,e,n,i){var r=gn.hasOwnProperty(e)?gn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(GM(e,n,r,i)&&(n=null),i||r===null?BM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var xr=kM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,nu=Symbol.for("react.element"),yo=Symbol.for("react.portal"),So=Symbol.for("react.fragment"),yp=Symbol.for("react.strict_mode"),Jf=Symbol.for("react.profiler"),I0=Symbol.for("react.provider"),N0=Symbol.for("react.context"),Sp=Symbol.for("react.forward_ref"),ed=Symbol.for("react.suspense"),td=Symbol.for("react.suspense_list"),Mp=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),D0=Symbol.for("react.offscreen"),hg=Symbol.iterator;function Aa(t){return t===null||typeof t!="object"?null:(t=hg&&t[hg]||t["@@iterator"],typeof t=="function"?t:null)}var Bt=Object.assign,Oh;function Ba(t){if(Oh===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Oh=e&&e[1]||""}return`
`+Oh+t}var Fh=!1;function kh(t,e){if(!t||Fh)return"";Fh=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(h){var i=h}Reflect.construct(t,[],e)}else{try{e.call()}catch(h){i=h}t.call(e.prototype)}else{try{throw Error()}catch(h){i=h}t()}}catch(h){if(h&&i&&typeof h.stack=="string"){for(var r=h.stack.split(`
`),o=i.stack.split(`
`),a=r.length-1,u=o.length-1;1<=a&&0<=u&&r[a]!==o[u];)u--;for(;1<=a&&0<=u;a--,u--)if(r[a]!==o[u]){if(a!==1||u!==1)do if(a--,u--,0>u||r[a]!==o[u]){var c=`
`+r[a].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=a&&0<=u);break}}}finally{Fh=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ba(t):""}function VM(t){switch(t.tag){case 5:return Ba(t.type);case 16:return Ba("Lazy");case 13:return Ba("Suspense");case 19:return Ba("SuspenseList");case 0:case 2:case 15:return t=kh(t.type,!1),t;case 11:return t=kh(t.type.render,!1),t;case 1:return t=kh(t.type,!0),t;default:return""}}function nd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case So:return"Fragment";case yo:return"Portal";case Jf:return"Profiler";case yp:return"StrictMode";case ed:return"Suspense";case td:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case N0:return(t.displayName||"Context")+".Consumer";case I0:return(t._context.displayName||"Context")+".Provider";case Sp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mp:return e=t.displayName||null,e!==null?e:nd(t.type)||"Memo";case Rr:e=t._payload,t=t._init;try{return nd(t(e))}catch{}}return null}function WM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return nd(e);case 8:return e===yp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Jr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function U0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function jM(t){var e=U0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,o=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,o.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function iu(t){t._valueTracker||(t._valueTracker=jM(t))}function O0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=U0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function oc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function id(t,e){var n=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function fg(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Jr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function F0(t,e){e=e.checked,e!=null&&xp(t,"checked",e,!1)}function rd(t,e){F0(t,e);var n=Jr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?sd(t,e.type,n):e.hasOwnProperty("defaultValue")&&sd(t,e.type,Jr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function dg(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function sd(t,e,n){(e!=="number"||oc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ha=Array.isArray;function ko(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Jr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function od(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function pg(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(_e(92));if(Ha(n)){if(1<n.length)throw Error(_e(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Jr(n)}}function k0(t,e){var n=Jr(e.value),i=Jr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function mg(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function z0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ad(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?z0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ru,B0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(ru=ru||document.createElement("div"),ru.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ru.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function sl(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Xa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},XM=["Webkit","ms","Moz","O"];Object.keys(Xa).forEach(function(t){XM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Xa[e]=Xa[t]})});function H0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Xa.hasOwnProperty(t)&&Xa[t]?(""+e).trim():e+"px"}function G0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=H0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var ZM=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ld(t,e){if(e){if(ZM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function ud(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cd=null;function Ep(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var hd=null,zo=null,Bo=null;function gg(t){if(t=Il(t)){if(typeof hd!="function")throw Error(_e(280));var e=t.stateNode;e&&(e=qc(e),hd(t.stateNode,t.type,e))}}function V0(t){zo?Bo?Bo.push(t):Bo=[t]:zo=t}function W0(){if(zo){var t=zo,e=Bo;if(Bo=zo=null,gg(t),e)for(t=0;t<e.length;t++)gg(e[t])}}function j0(t,e){return t(e)}function X0(){}var zh=!1;function Z0(t,e,n){if(zh)return t(e,n);zh=!0;try{return j0(t,e,n)}finally{zh=!1,(zo!==null||Bo!==null)&&(X0(),W0())}}function ol(t,e){var n=t.stateNode;if(n===null)return null;var i=qc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(_e(231,e,typeof n));return n}var fd=!1;if(pr)try{var ba={};Object.defineProperty(ba,"passive",{get:function(){fd=!0}}),window.addEventListener("test",ba,ba),window.removeEventListener("test",ba,ba)}catch{fd=!1}function $M(t,e,n,i,r,o,a,u,c){var h=Array.prototype.slice.call(arguments,3);try{e.apply(n,h)}catch(p){this.onError(p)}}var Za=!1,ac=null,lc=!1,dd=null,YM={onError:function(t){Za=!0,ac=t}};function qM(t,e,n,i,r,o,a,u,c){Za=!1,ac=null,$M.apply(YM,arguments)}function KM(t,e,n,i,r,o,a,u,c){if(qM.apply(this,arguments),Za){if(Za){var h=ac;Za=!1,ac=null}else throw Error(_e(198));lc||(lc=!0,dd=h)}}function js(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function $0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _g(t){if(js(t)!==t)throw Error(_e(188))}function QM(t){var e=t.alternate;if(!e){if(e=js(t),e===null)throw Error(_e(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return _g(r),t;if(o===i)return _g(r),e;o=o.sibling}throw Error(_e(188))}if(n.return!==i.return)n=r,i=o;else{for(var a=!1,u=r.child;u;){if(u===n){a=!0,n=r,i=o;break}if(u===i){a=!0,i=r,n=o;break}u=u.sibling}if(!a){for(u=o.child;u;){if(u===n){a=!0,n=o,i=r;break}if(u===i){a=!0,i=o,n=r;break}u=u.sibling}if(!a)throw Error(_e(189))}}if(n.alternate!==i)throw Error(_e(190))}if(n.tag!==3)throw Error(_e(188));return n.stateNode.current===n?t:e}function Y0(t){return t=QM(t),t!==null?q0(t):null}function q0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=q0(t);if(e!==null)return e;t=t.sibling}return null}var K0=Jn.unstable_scheduleCallback,vg=Jn.unstable_cancelCallback,JM=Jn.unstable_shouldYield,eE=Jn.unstable_requestPaint,Wt=Jn.unstable_now,tE=Jn.unstable_getCurrentPriorityLevel,wp=Jn.unstable_ImmediatePriority,Q0=Jn.unstable_UserBlockingPriority,uc=Jn.unstable_NormalPriority,nE=Jn.unstable_LowPriority,J0=Jn.unstable_IdlePriority,Xc=null,Wi=null;function iE(t){if(Wi&&typeof Wi.onCommitFiberRoot=="function")try{Wi.onCommitFiberRoot(Xc,t,void 0,(t.current.flags&128)===128)}catch{}}var Ii=Math.clz32?Math.clz32:oE,rE=Math.log,sE=Math.LN2;function oE(t){return t>>>=0,t===0?32:31-(rE(t)/sE|0)|0}var su=64,ou=4194304;function Ga(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function cc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,o=t.pingedLanes,a=n&268435455;if(a!==0){var u=a&~r;u!==0?i=Ga(u):(o&=a,o!==0&&(i=Ga(o)))}else a=n&~r,a!==0?i=Ga(a):o!==0&&(i=Ga(o));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,o=e&-e,r>=o||r===16&&(o&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ii(e),r=1<<n,i|=t[n],e&=~r;return i}function aE(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lE(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,o=t.pendingLanes;0<o;){var a=31-Ii(o),u=1<<a,c=r[a];c===-1?(!(u&n)||u&i)&&(r[a]=aE(u,e)):c<=e&&(t.expiredLanes|=u),o&=~u}}function pd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function ex(){var t=su;return su<<=1,!(su&4194240)&&(su=64),t}function Bh(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Pl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ii(e),t[e]=n}function uE(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ii(n),o=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~o}}function Tp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ii(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Et=0;function tx(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var nx,Ap,ix,rx,sx,md=!1,au=[],Br=null,Hr=null,Gr=null,al=new Map,ll=new Map,Nr=[],cE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xg(t,e){switch(t){case"focusin":case"focusout":Br=null;break;case"dragenter":case"dragleave":Hr=null;break;case"mouseover":case"mouseout":Gr=null;break;case"pointerover":case"pointerout":al.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(e.pointerId)}}function Ca(t,e,n,i,r,o){return t===null||t.nativeEvent!==o?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:o,targetContainers:[r]},e!==null&&(e=Il(e),e!==null&&Ap(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function hE(t,e,n,i,r){switch(e){case"focusin":return Br=Ca(Br,t,e,n,i,r),!0;case"dragenter":return Hr=Ca(Hr,t,e,n,i,r),!0;case"mouseover":return Gr=Ca(Gr,t,e,n,i,r),!0;case"pointerover":var o=r.pointerId;return al.set(o,Ca(al.get(o)||null,t,e,n,i,r)),!0;case"gotpointercapture":return o=r.pointerId,ll.set(o,Ca(ll.get(o)||null,t,e,n,i,r)),!0}return!1}function ox(t){var e=Ls(t.target);if(e!==null){var n=js(e);if(n!==null){if(e=n.tag,e===13){if(e=$0(n),e!==null){t.blockedOn=e,sx(t.priority,function(){ix(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=gd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);cd=i,n.target.dispatchEvent(i),cd=null}else return e=Il(n),e!==null&&Ap(e),t.blockedOn=n,!1;e.shift()}return!0}function yg(t,e,n){Xu(t)&&n.delete(e)}function fE(){md=!1,Br!==null&&Xu(Br)&&(Br=null),Hr!==null&&Xu(Hr)&&(Hr=null),Gr!==null&&Xu(Gr)&&(Gr=null),al.forEach(yg),ll.forEach(yg)}function La(t,e){t.blockedOn===e&&(t.blockedOn=null,md||(md=!0,Jn.unstable_scheduleCallback(Jn.unstable_NormalPriority,fE)))}function ul(t){function e(r){return La(r,t)}if(0<au.length){La(au[0],t);for(var n=1;n<au.length;n++){var i=au[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Br!==null&&La(Br,t),Hr!==null&&La(Hr,t),Gr!==null&&La(Gr,t),al.forEach(e),ll.forEach(e),n=0;n<Nr.length;n++)i=Nr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Nr.length&&(n=Nr[0],n.blockedOn===null);)ox(n),n.blockedOn===null&&Nr.shift()}var Ho=xr.ReactCurrentBatchConfig,hc=!0;function dE(t,e,n,i){var r=Et,o=Ho.transition;Ho.transition=null;try{Et=1,bp(t,e,n,i)}finally{Et=r,Ho.transition=o}}function pE(t,e,n,i){var r=Et,o=Ho.transition;Ho.transition=null;try{Et=4,bp(t,e,n,i)}finally{Et=r,Ho.transition=o}}function bp(t,e,n,i){if(hc){var r=gd(t,e,n,i);if(r===null)qh(t,e,i,fc,n),xg(t,i);else if(hE(r,t,e,n,i))i.stopPropagation();else if(xg(t,i),e&4&&-1<cE.indexOf(t)){for(;r!==null;){var o=Il(r);if(o!==null&&nx(o),o=gd(t,e,n,i),o===null&&qh(t,e,i,fc,n),o===r)break;r=o}r!==null&&i.stopPropagation()}else qh(t,e,i,null,n)}}var fc=null;function gd(t,e,n,i){if(fc=null,t=Ep(i),t=Ls(t),t!==null)if(e=js(t),e===null)t=null;else if(n=e.tag,n===13){if(t=$0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return fc=t,null}function ax(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(tE()){case wp:return 1;case Q0:return 4;case uc:case nE:return 16;case J0:return 536870912;default:return 16}default:return 16}}var Ur=null,Cp=null,Zu=null;function lx(){if(Zu)return Zu;var t,e=Cp,n=e.length,i,r="value"in Ur?Ur.value:Ur.textContent,o=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[o-i];i++);return Zu=r.slice(t,1<i?1-i:void 0)}function $u(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function lu(){return!0}function Sg(){return!1}function ti(t){function e(n,i,r,o,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=o,this.target=a,this.currentTarget=null;for(var u in t)t.hasOwnProperty(u)&&(n=t[u],this[u]=n?n(o):o[u]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?lu:Sg,this.isPropagationStopped=Sg,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=lu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=lu)},persist:function(){},isPersistent:lu}),e}var oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lp=ti(oa),Rl=Bt({},oa,{view:0,detail:0}),mE=ti(Rl),Hh,Gh,Pa,Zc=Bt({},Rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Pa&&(Pa&&t.type==="mousemove"?(Hh=t.screenX-Pa.screenX,Gh=t.screenY-Pa.screenY):Gh=Hh=0,Pa=t),Hh)},movementY:function(t){return"movementY"in t?t.movementY:Gh}}),Mg=ti(Zc),gE=Bt({},Zc,{dataTransfer:0}),_E=ti(gE),vE=Bt({},Rl,{relatedTarget:0}),Vh=ti(vE),xE=Bt({},oa,{animationName:0,elapsedTime:0,pseudoElement:0}),yE=ti(xE),SE=Bt({},oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ME=ti(SE),EE=Bt({},oa,{data:0}),Eg=ti(EE),wE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},TE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},AE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bE(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=AE[t])?!!e[t]:!1}function Pp(){return bE}var CE=Bt({},Rl,{key:function(t){if(t.key){var e=wE[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=$u(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?TE[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pp,charCode:function(t){return t.type==="keypress"?$u(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?$u(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),LE=ti(CE),PE=Bt({},Zc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wg=ti(PE),RE=Bt({},Rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pp}),IE=ti(RE),NE=Bt({},oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),DE=ti(NE),UE=Bt({},Zc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),OE=ti(UE),FE=[9,13,27,32],Rp=pr&&"CompositionEvent"in window,$a=null;pr&&"documentMode"in document&&($a=document.documentMode);var kE=pr&&"TextEvent"in window&&!$a,ux=pr&&(!Rp||$a&&8<$a&&11>=$a),Tg=" ",Ag=!1;function cx(t,e){switch(t){case"keyup":return FE.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hx(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Mo=!1;function zE(t,e){switch(t){case"compositionend":return hx(e);case"keypress":return e.which!==32?null:(Ag=!0,Tg);case"textInput":return t=e.data,t===Tg&&Ag?null:t;default:return null}}function BE(t,e){if(Mo)return t==="compositionend"||!Rp&&cx(t,e)?(t=lx(),Zu=Cp=Ur=null,Mo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ux&&e.locale!=="ko"?null:e.data;default:return null}}var HE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!HE[t.type]:e==="textarea"}function fx(t,e,n,i){V0(i),e=dc(e,"onChange"),0<e.length&&(n=new Lp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ya=null,cl=null;function GE(t){Ex(t,0)}function $c(t){var e=To(t);if(O0(e))return t}function VE(t,e){if(t==="change")return e}var dx=!1;if(pr){var Wh;if(pr){var jh="oninput"in document;if(!jh){var Cg=document.createElement("div");Cg.setAttribute("oninput","return;"),jh=typeof Cg.oninput=="function"}Wh=jh}else Wh=!1;dx=Wh&&(!document.documentMode||9<document.documentMode)}function Lg(){Ya&&(Ya.detachEvent("onpropertychange",px),cl=Ya=null)}function px(t){if(t.propertyName==="value"&&$c(cl)){var e=[];fx(e,cl,t,Ep(t)),Z0(GE,e)}}function WE(t,e,n){t==="focusin"?(Lg(),Ya=e,cl=n,Ya.attachEvent("onpropertychange",px)):t==="focusout"&&Lg()}function jE(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return $c(cl)}function XE(t,e){if(t==="click")return $c(e)}function ZE(t,e){if(t==="input"||t==="change")return $c(e)}function $E(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Di=typeof Object.is=="function"?Object.is:$E;function hl(t,e){if(Di(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Qf.call(e,r)||!Di(t[r],e[r]))return!1}return!0}function Pg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Rg(t,e){var n=Pg(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Pg(n)}}function mx(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?mx(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function gx(){for(var t=window,e=oc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=oc(t.document)}return e}function Ip(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function YE(t){var e=gx(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&mx(n.ownerDocument.documentElement,n)){if(i!==null&&Ip(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,o=Math.min(i.start,r);i=i.end===void 0?o:Math.min(i.end,r),!t.extend&&o>i&&(r=i,i=o,o=r),r=Rg(n,o);var a=Rg(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),o>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var qE=pr&&"documentMode"in document&&11>=document.documentMode,Eo=null,_d=null,qa=null,vd=!1;function Ig(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;vd||Eo==null||Eo!==oc(i)||(i=Eo,"selectionStart"in i&&Ip(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qa&&hl(qa,i)||(qa=i,i=dc(_d,"onSelect"),0<i.length&&(e=new Lp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Eo)))}function uu(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var wo={animationend:uu("Animation","AnimationEnd"),animationiteration:uu("Animation","AnimationIteration"),animationstart:uu("Animation","AnimationStart"),transitionend:uu("Transition","TransitionEnd")},Xh={},_x={};pr&&(_x=document.createElement("div").style,"AnimationEvent"in window||(delete wo.animationend.animation,delete wo.animationiteration.animation,delete wo.animationstart.animation),"TransitionEvent"in window||delete wo.transitionend.transition);function Yc(t){if(Xh[t])return Xh[t];if(!wo[t])return t;var e=wo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in _x)return Xh[t]=e[n];return t}var vx=Yc("animationend"),xx=Yc("animationiteration"),yx=Yc("animationstart"),Sx=Yc("transitionend"),Mx=new Map,Ng="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function is(t,e){Mx.set(t,e),Ws(e,[t])}for(var Zh=0;Zh<Ng.length;Zh++){var $h=Ng[Zh],KE=$h.toLowerCase(),QE=$h[0].toUpperCase()+$h.slice(1);is(KE,"on"+QE)}is(vx,"onAnimationEnd");is(xx,"onAnimationIteration");is(yx,"onAnimationStart");is("dblclick","onDoubleClick");is("focusin","onFocus");is("focusout","onBlur");is(Sx,"onTransitionEnd");Xo("onMouseEnter",["mouseout","mouseover"]);Xo("onMouseLeave",["mouseout","mouseover"]);Xo("onPointerEnter",["pointerout","pointerover"]);Xo("onPointerLeave",["pointerout","pointerover"]);Ws("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ws("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ws("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ws("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ws("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ws("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Va="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),JE=new Set("cancel close invalid load scroll toggle".split(" ").concat(Va));function Dg(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,KM(i,e,void 0,t),t.currentTarget=null}function Ex(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var o=void 0;if(e)for(var a=i.length-1;0<=a;a--){var u=i[a],c=u.instance,h=u.currentTarget;if(u=u.listener,c!==o&&r.isPropagationStopped())break e;Dg(r,u,h),o=c}else for(a=0;a<i.length;a++){if(u=i[a],c=u.instance,h=u.currentTarget,u=u.listener,c!==o&&r.isPropagationStopped())break e;Dg(r,u,h),o=c}}}if(lc)throw t=dd,lc=!1,dd=null,t}function Rt(t,e){var n=e[Ed];n===void 0&&(n=e[Ed]=new Set);var i=t+"__bubble";n.has(i)||(wx(e,t,2,!1),n.add(i))}function Yh(t,e,n){var i=0;e&&(i|=4),wx(n,t,i,e)}var cu="_reactListening"+Math.random().toString(36).slice(2);function fl(t){if(!t[cu]){t[cu]=!0,R0.forEach(function(n){n!=="selectionchange"&&(JE.has(n)||Yh(n,!1,t),Yh(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[cu]||(e[cu]=!0,Yh("selectionchange",!1,e))}}function wx(t,e,n,i){switch(ax(e)){case 1:var r=dE;break;case 4:r=pE;break;default:r=bp}n=r.bind(null,e,n,t),r=void 0,!fd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function qh(t,e,n,i,r){var o=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var u=i.stateNode.containerInfo;if(u===r||u.nodeType===8&&u.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;a=a.return}for(;u!==null;){if(a=Ls(u),a===null)return;if(c=a.tag,c===5||c===6){i=o=a;continue e}u=u.parentNode}}i=i.return}Z0(function(){var h=o,p=Ep(n),d=[];e:{var m=Mx.get(t);if(m!==void 0){var _=Lp,x=t;switch(t){case"keypress":if($u(n)===0)break e;case"keydown":case"keyup":_=LE;break;case"focusin":x="focus",_=Vh;break;case"focusout":x="blur",_=Vh;break;case"beforeblur":case"afterblur":_=Vh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":_=Mg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":_=_E;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":_=IE;break;case vx:case xx:case yx:_=yE;break;case Sx:_=DE;break;case"scroll":_=mE;break;case"wheel":_=OE;break;case"copy":case"cut":case"paste":_=ME;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":_=wg}var S=(e&4)!==0,y=!S&&t==="scroll",g=S?m!==null?m+"Capture":null:m;S=[];for(var w=h,M;w!==null;){M=w;var T=M.stateNode;if(M.tag===5&&T!==null&&(M=T,g!==null&&(T=ol(w,g),T!=null&&S.push(dl(w,T,M)))),y)break;w=w.return}0<S.length&&(m=new _(m,x,null,n,p),d.push({event:m,listeners:S}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",_=t==="mouseout"||t==="pointerout",m&&n!==cd&&(x=n.relatedTarget||n.fromElement)&&(Ls(x)||x[mr]))break e;if((_||m)&&(m=p.window===p?p:(m=p.ownerDocument)?m.defaultView||m.parentWindow:window,_?(x=n.relatedTarget||n.toElement,_=h,x=x?Ls(x):null,x!==null&&(y=js(x),x!==y||x.tag!==5&&x.tag!==6)&&(x=null)):(_=null,x=h),_!==x)){if(S=Mg,T="onMouseLeave",g="onMouseEnter",w="mouse",(t==="pointerout"||t==="pointerover")&&(S=wg,T="onPointerLeave",g="onPointerEnter",w="pointer"),y=_==null?m:To(_),M=x==null?m:To(x),m=new S(T,w+"leave",_,n,p),m.target=y,m.relatedTarget=M,T=null,Ls(p)===h&&(S=new S(g,w+"enter",x,n,p),S.target=M,S.relatedTarget=y,T=S),y=T,_&&x)t:{for(S=_,g=x,w=0,M=S;M;M=Qs(M))w++;for(M=0,T=g;T;T=Qs(T))M++;for(;0<w-M;)S=Qs(S),w--;for(;0<M-w;)g=Qs(g),M--;for(;w--;){if(S===g||g!==null&&S===g.alternate)break t;S=Qs(S),g=Qs(g)}S=null}else S=null;_!==null&&Ug(d,m,_,S,!1),x!==null&&y!==null&&Ug(d,y,x,S,!0)}}e:{if(m=h?To(h):window,_=m.nodeName&&m.nodeName.toLowerCase(),_==="select"||_==="input"&&m.type==="file")var I=VE;else if(bg(m))if(dx)I=ZE;else{I=jE;var N=WE}else(_=m.nodeName)&&_.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(I=XE);if(I&&(I=I(t,h))){fx(d,I,n,p);break e}N&&N(t,m,h),t==="focusout"&&(N=m._wrapperState)&&N.controlled&&m.type==="number"&&sd(m,"number",m.value)}switch(N=h?To(h):window,t){case"focusin":(bg(N)||N.contentEditable==="true")&&(Eo=N,_d=h,qa=null);break;case"focusout":qa=_d=Eo=null;break;case"mousedown":vd=!0;break;case"contextmenu":case"mouseup":case"dragend":vd=!1,Ig(d,n,p);break;case"selectionchange":if(qE)break;case"keydown":case"keyup":Ig(d,n,p)}var P;if(Rp)e:{switch(t){case"compositionstart":var F="onCompositionStart";break e;case"compositionend":F="onCompositionEnd";break e;case"compositionupdate":F="onCompositionUpdate";break e}F=void 0}else Mo?cx(t,n)&&(F="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(F="onCompositionStart");F&&(ux&&n.locale!=="ko"&&(Mo||F!=="onCompositionStart"?F==="onCompositionEnd"&&Mo&&(P=lx()):(Ur=p,Cp="value"in Ur?Ur.value:Ur.textContent,Mo=!0)),N=dc(h,F),0<N.length&&(F=new Eg(F,t,null,n,p),d.push({event:F,listeners:N}),P?F.data=P:(P=hx(n),P!==null&&(F.data=P)))),(P=kE?zE(t,n):BE(t,n))&&(h=dc(h,"onBeforeInput"),0<h.length&&(p=new Eg("onBeforeInput","beforeinput",null,n,p),d.push({event:p,listeners:h}),p.data=P))}Ex(d,e)})}function dl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function dc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,o=r.stateNode;r.tag===5&&o!==null&&(r=o,o=ol(t,n),o!=null&&i.unshift(dl(t,o,r)),o=ol(t,e),o!=null&&i.push(dl(t,o,r))),t=t.return}return i}function Qs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ug(t,e,n,i,r){for(var o=e._reactName,a=[];n!==null&&n!==i;){var u=n,c=u.alternate,h=u.stateNode;if(c!==null&&c===i)break;u.tag===5&&h!==null&&(u=h,r?(c=ol(n,o),c!=null&&a.unshift(dl(n,c,u))):r||(c=ol(n,o),c!=null&&a.push(dl(n,c,u)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var ew=/\r\n?/g,tw=/\u0000|\uFFFD/g;function Og(t){return(typeof t=="string"?t:""+t).replace(ew,`
`).replace(tw,"")}function hu(t,e,n){if(e=Og(e),Og(t)!==e&&n)throw Error(_e(425))}function pc(){}var xd=null,yd=null;function Sd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Md=typeof setTimeout=="function"?setTimeout:void 0,nw=typeof clearTimeout=="function"?clearTimeout:void 0,Fg=typeof Promise=="function"?Promise:void 0,iw=typeof queueMicrotask=="function"?queueMicrotask:typeof Fg<"u"?function(t){return Fg.resolve(null).then(t).catch(rw)}:Md;function rw(t){setTimeout(function(){throw t})}function Kh(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ul(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ul(e)}function Vr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function kg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var aa=Math.random().toString(36).slice(2),Hi="__reactFiber$"+aa,pl="__reactProps$"+aa,mr="__reactContainer$"+aa,Ed="__reactEvents$"+aa,sw="__reactListeners$"+aa,ow="__reactHandles$"+aa;function Ls(t){var e=t[Hi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[mr]||n[Hi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=kg(t);t!==null;){if(n=t[Hi])return n;t=kg(t)}return e}t=n,n=t.parentNode}return null}function Il(t){return t=t[Hi]||t[mr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function To(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(_e(33))}function qc(t){return t[pl]||null}var wd=[],Ao=-1;function rs(t){return{current:t}}function Nt(t){0>Ao||(t.current=wd[Ao],wd[Ao]=null,Ao--)}function Pt(t,e){Ao++,wd[Ao]=t.current,t.current=e}var es={},bn=rs(es),Hn=rs(!1),Fs=es;function Zo(t,e){var n=t.type.contextTypes;if(!n)return es;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},o;for(o in n)r[o]=e[o];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Gn(t){return t=t.childContextTypes,t!=null}function mc(){Nt(Hn),Nt(bn)}function zg(t,e,n){if(bn.current!==es)throw Error(_e(168));Pt(bn,e),Pt(Hn,n)}function Tx(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,WM(t)||"Unknown",r));return Bt({},n,i)}function gc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||es,Fs=bn.current,Pt(bn,t),Pt(Hn,Hn.current),!0}function Bg(t,e,n){var i=t.stateNode;if(!i)throw Error(_e(169));n?(t=Tx(t,e,Fs),i.__reactInternalMemoizedMergedChildContext=t,Nt(Hn),Nt(bn),Pt(bn,t)):Nt(Hn),Pt(Hn,n)}var sr=null,Kc=!1,Qh=!1;function Ax(t){sr===null?sr=[t]:sr.push(t)}function aw(t){Kc=!0,Ax(t)}function ss(){if(!Qh&&sr!==null){Qh=!0;var t=0,e=Et;try{var n=sr;for(Et=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}sr=null,Kc=!1}catch(r){throw sr!==null&&(sr=sr.slice(t+1)),K0(wp,ss),r}finally{Et=e,Qh=!1}}return null}var bo=[],Co=0,_c=null,vc=0,fi=[],di=0,ks=null,ur=1,cr="";function Es(t,e){bo[Co++]=vc,bo[Co++]=_c,_c=t,vc=e}function bx(t,e,n){fi[di++]=ur,fi[di++]=cr,fi[di++]=ks,ks=t;var i=ur;t=cr;var r=32-Ii(i)-1;i&=~(1<<r),n+=1;var o=32-Ii(e)+r;if(30<o){var a=r-r%5;o=(i&(1<<a)-1).toString(32),i>>=a,r-=a,ur=1<<32-Ii(e)+r|n<<r|i,cr=o+t}else ur=1<<o|n<<r|i,cr=t}function Np(t){t.return!==null&&(Es(t,1),bx(t,1,0))}function Dp(t){for(;t===_c;)_c=bo[--Co],bo[Co]=null,vc=bo[--Co],bo[Co]=null;for(;t===ks;)ks=fi[--di],fi[di]=null,cr=fi[--di],fi[di]=null,ur=fi[--di],fi[di]=null}var Kn=null,$n=null,Ut=!1,Li=null;function Cx(t,e){var n=_i(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Hg(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Kn=t,$n=Vr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Kn=t,$n=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ks!==null?{id:ur,overflow:cr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=_i(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Kn=t,$n=null,!0):!1;default:return!1}}function Td(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ad(t){if(Ut){var e=$n;if(e){var n=e;if(!Hg(t,e)){if(Td(t))throw Error(_e(418));e=Vr(n.nextSibling);var i=Kn;e&&Hg(t,e)?Cx(i,n):(t.flags=t.flags&-4097|2,Ut=!1,Kn=t)}}else{if(Td(t))throw Error(_e(418));t.flags=t.flags&-4097|2,Ut=!1,Kn=t}}}function Gg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Kn=t}function fu(t){if(t!==Kn)return!1;if(!Ut)return Gg(t),Ut=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Sd(t.type,t.memoizedProps)),e&&(e=$n)){if(Td(t))throw Lx(),Error(_e(418));for(;e;)Cx(t,e),e=Vr(e.nextSibling)}if(Gg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(_e(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){$n=Vr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}$n=null}}else $n=Kn?Vr(t.stateNode.nextSibling):null;return!0}function Lx(){for(var t=$n;t;)t=Vr(t.nextSibling)}function $o(){$n=Kn=null,Ut=!1}function Up(t){Li===null?Li=[t]:Li.push(t)}var lw=xr.ReactCurrentBatchConfig;function Ra(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_e(309));var i=n.stateNode}if(!i)throw Error(_e(147,t));var r=i,o=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===o?e.ref:(e=function(a){var u=r.refs;a===null?delete u[o]:u[o]=a},e._stringRef=o,e)}if(typeof t!="string")throw Error(_e(284));if(!n._owner)throw Error(_e(290,t))}return t}function du(t,e){throw t=Object.prototype.toString.call(e),Error(_e(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Vg(t){var e=t._init;return e(t._payload)}function Px(t){function e(g,w){if(t){var M=g.deletions;M===null?(g.deletions=[w],g.flags|=16):M.push(w)}}function n(g,w){if(!t)return null;for(;w!==null;)e(g,w),w=w.sibling;return null}function i(g,w){for(g=new Map;w!==null;)w.key!==null?g.set(w.key,w):g.set(w.index,w),w=w.sibling;return g}function r(g,w){return g=Zr(g,w),g.index=0,g.sibling=null,g}function o(g,w,M){return g.index=M,t?(M=g.alternate,M!==null?(M=M.index,M<w?(g.flags|=2,w):M):(g.flags|=2,w)):(g.flags|=1048576,w)}function a(g){return t&&g.alternate===null&&(g.flags|=2),g}function u(g,w,M,T){return w===null||w.tag!==6?(w=of(M,g.mode,T),w.return=g,w):(w=r(w,M),w.return=g,w)}function c(g,w,M,T){var I=M.type;return I===So?p(g,w,M.props.children,T,M.key):w!==null&&(w.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===Rr&&Vg(I)===w.type)?(T=r(w,M.props),T.ref=Ra(g,w,M),T.return=g,T):(T=tc(M.type,M.key,M.props,null,g.mode,T),T.ref=Ra(g,w,M),T.return=g,T)}function h(g,w,M,T){return w===null||w.tag!==4||w.stateNode.containerInfo!==M.containerInfo||w.stateNode.implementation!==M.implementation?(w=af(M,g.mode,T),w.return=g,w):(w=r(w,M.children||[]),w.return=g,w)}function p(g,w,M,T,I){return w===null||w.tag!==7?(w=Ns(M,g.mode,T,I),w.return=g,w):(w=r(w,M),w.return=g,w)}function d(g,w,M){if(typeof w=="string"&&w!==""||typeof w=="number")return w=of(""+w,g.mode,M),w.return=g,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case nu:return M=tc(w.type,w.key,w.props,null,g.mode,M),M.ref=Ra(g,null,w),M.return=g,M;case yo:return w=af(w,g.mode,M),w.return=g,w;case Rr:var T=w._init;return d(g,T(w._payload),M)}if(Ha(w)||Aa(w))return w=Ns(w,g.mode,M,null),w.return=g,w;du(g,w)}return null}function m(g,w,M,T){var I=w!==null?w.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return I!==null?null:u(g,w,""+M,T);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case nu:return M.key===I?c(g,w,M,T):null;case yo:return M.key===I?h(g,w,M,T):null;case Rr:return I=M._init,m(g,w,I(M._payload),T)}if(Ha(M)||Aa(M))return I!==null?null:p(g,w,M,T,null);du(g,M)}return null}function _(g,w,M,T,I){if(typeof T=="string"&&T!==""||typeof T=="number")return g=g.get(M)||null,u(w,g,""+T,I);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case nu:return g=g.get(T.key===null?M:T.key)||null,c(w,g,T,I);case yo:return g=g.get(T.key===null?M:T.key)||null,h(w,g,T,I);case Rr:var N=T._init;return _(g,w,M,N(T._payload),I)}if(Ha(T)||Aa(T))return g=g.get(M)||null,p(w,g,T,I,null);du(w,T)}return null}function x(g,w,M,T){for(var I=null,N=null,P=w,F=w=0,K=null;P!==null&&F<M.length;F++){P.index>F?(K=P,P=null):K=P.sibling;var A=m(g,P,M[F],T);if(A===null){P===null&&(P=K);break}t&&P&&A.alternate===null&&e(g,P),w=o(A,w,F),N===null?I=A:N.sibling=A,N=A,P=K}if(F===M.length)return n(g,P),Ut&&Es(g,F),I;if(P===null){for(;F<M.length;F++)P=d(g,M[F],T),P!==null&&(w=o(P,w,F),N===null?I=P:N.sibling=P,N=P);return Ut&&Es(g,F),I}for(P=i(g,P);F<M.length;F++)K=_(P,g,F,M[F],T),K!==null&&(t&&K.alternate!==null&&P.delete(K.key===null?F:K.key),w=o(K,w,F),N===null?I=K:N.sibling=K,N=K);return t&&P.forEach(function(U){return e(g,U)}),Ut&&Es(g,F),I}function S(g,w,M,T){var I=Aa(M);if(typeof I!="function")throw Error(_e(150));if(M=I.call(M),M==null)throw Error(_e(151));for(var N=I=null,P=w,F=w=0,K=null,A=M.next();P!==null&&!A.done;F++,A=M.next()){P.index>F?(K=P,P=null):K=P.sibling;var U=m(g,P,A.value,T);if(U===null){P===null&&(P=K);break}t&&P&&U.alternate===null&&e(g,P),w=o(U,w,F),N===null?I=U:N.sibling=U,N=U,P=K}if(A.done)return n(g,P),Ut&&Es(g,F),I;if(P===null){for(;!A.done;F++,A=M.next())A=d(g,A.value,T),A!==null&&(w=o(A,w,F),N===null?I=A:N.sibling=A,N=A);return Ut&&Es(g,F),I}for(P=i(g,P);!A.done;F++,A=M.next())A=_(P,g,F,A.value,T),A!==null&&(t&&A.alternate!==null&&P.delete(A.key===null?F:A.key),w=o(A,w,F),N===null?I=A:N.sibling=A,N=A);return t&&P.forEach(function(le){return e(g,le)}),Ut&&Es(g,F),I}function y(g,w,M,T){if(typeof M=="object"&&M!==null&&M.type===So&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case nu:e:{for(var I=M.key,N=w;N!==null;){if(N.key===I){if(I=M.type,I===So){if(N.tag===7){n(g,N.sibling),w=r(N,M.props.children),w.return=g,g=w;break e}}else if(N.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===Rr&&Vg(I)===N.type){n(g,N.sibling),w=r(N,M.props),w.ref=Ra(g,N,M),w.return=g,g=w;break e}n(g,N);break}else e(g,N);N=N.sibling}M.type===So?(w=Ns(M.props.children,g.mode,T,M.key),w.return=g,g=w):(T=tc(M.type,M.key,M.props,null,g.mode,T),T.ref=Ra(g,w,M),T.return=g,g=T)}return a(g);case yo:e:{for(N=M.key;w!==null;){if(w.key===N)if(w.tag===4&&w.stateNode.containerInfo===M.containerInfo&&w.stateNode.implementation===M.implementation){n(g,w.sibling),w=r(w,M.children||[]),w.return=g,g=w;break e}else{n(g,w);break}else e(g,w);w=w.sibling}w=af(M,g.mode,T),w.return=g,g=w}return a(g);case Rr:return N=M._init,y(g,w,N(M._payload),T)}if(Ha(M))return x(g,w,M,T);if(Aa(M))return S(g,w,M,T);du(g,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,w!==null&&w.tag===6?(n(g,w.sibling),w=r(w,M),w.return=g,g=w):(n(g,w),w=of(M,g.mode,T),w.return=g,g=w),a(g)):n(g,w)}return y}var Yo=Px(!0),Rx=Px(!1),xc=rs(null),yc=null,Lo=null,Op=null;function Fp(){Op=Lo=yc=null}function kp(t){var e=xc.current;Nt(xc),t._currentValue=e}function bd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Go(t,e){yc=t,Op=Lo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Bn=!0),t.firstContext=null)}function xi(t){var e=t._currentValue;if(Op!==t)if(t={context:t,memoizedValue:e,next:null},Lo===null){if(yc===null)throw Error(_e(308));Lo=t,yc.dependencies={lanes:0,firstContext:t}}else Lo=Lo.next=t;return e}var Ps=null;function zp(t){Ps===null?Ps=[t]:Ps.push(t)}function Ix(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,zp(e)):(n.next=r.next,r.next=n),e.interleaved=n,gr(t,i)}function gr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ir=!1;function Bp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Nx(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function fr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Wr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,_t&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,gr(t,n)}return r=i.interleaved,r===null?(e.next=e,zp(i)):(e.next=r.next,r.next=e),i.interleaved=e,gr(t,n)}function Yu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Tp(t,n)}}function Wg(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?r=o=a:o=o.next=a,n=n.next}while(n!==null);o===null?r=o=e:o=o.next=e}else r=o=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Sc(t,e,n,i){var r=t.updateQueue;Ir=!1;var o=r.firstBaseUpdate,a=r.lastBaseUpdate,u=r.shared.pending;if(u!==null){r.shared.pending=null;var c=u,h=c.next;c.next=null,a===null?o=h:a.next=h,a=c;var p=t.alternate;p!==null&&(p=p.updateQueue,u=p.lastBaseUpdate,u!==a&&(u===null?p.firstBaseUpdate=h:u.next=h,p.lastBaseUpdate=c))}if(o!==null){var d=r.baseState;a=0,p=h=c=null,u=o;do{var m=u.lane,_=u.eventTime;if((i&m)===m){p!==null&&(p=p.next={eventTime:_,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var x=t,S=u;switch(m=e,_=n,S.tag){case 1:if(x=S.payload,typeof x=="function"){d=x.call(_,d,m);break e}d=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,m=typeof x=="function"?x.call(_,d,m):x,m==null)break e;d=Bt({},d,m);break e;case 2:Ir=!0}}u.callback!==null&&u.lane!==0&&(t.flags|=64,m=r.effects,m===null?r.effects=[u]:m.push(u))}else _={eventTime:_,lane:m,tag:u.tag,payload:u.payload,callback:u.callback,next:null},p===null?(h=p=_,c=d):p=p.next=_,a|=m;if(u=u.next,u===null){if(u=r.shared.pending,u===null)break;m=u,u=m.next,m.next=null,r.lastBaseUpdate=m,r.shared.pending=null}}while(!0);if(p===null&&(c=d),r.baseState=c,r.firstBaseUpdate=h,r.lastBaseUpdate=p,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else o===null&&(r.shared.lanes=0);Bs|=a,t.lanes=a,t.memoizedState=d}}function jg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var Nl={},ji=rs(Nl),ml=rs(Nl),gl=rs(Nl);function Rs(t){if(t===Nl)throw Error(_e(174));return t}function Hp(t,e){switch(Pt(gl,e),Pt(ml,t),Pt(ji,Nl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ad(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=ad(e,t)}Nt(ji),Pt(ji,e)}function qo(){Nt(ji),Nt(ml),Nt(gl)}function Dx(t){Rs(gl.current);var e=Rs(ji.current),n=ad(e,t.type);e!==n&&(Pt(ml,t),Pt(ji,n))}function Gp(t){ml.current===t&&(Nt(ji),Nt(ml))}var Ft=rs(0);function Mc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Jh=[];function Vp(){for(var t=0;t<Jh.length;t++)Jh[t]._workInProgressVersionPrimary=null;Jh.length=0}var qu=xr.ReactCurrentDispatcher,ef=xr.ReactCurrentBatchConfig,zs=0,zt=null,Kt=null,sn=null,Ec=!1,Ka=!1,_l=0,uw=0;function xn(){throw Error(_e(321))}function Wp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Di(t[n],e[n]))return!1;return!0}function jp(t,e,n,i,r,o){if(zs=o,zt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,qu.current=t===null||t.memoizedState===null?dw:pw,t=n(i,r),Ka){o=0;do{if(Ka=!1,_l=0,25<=o)throw Error(_e(301));o+=1,sn=Kt=null,e.updateQueue=null,qu.current=mw,t=n(i,r)}while(Ka)}if(qu.current=wc,e=Kt!==null&&Kt.next!==null,zs=0,sn=Kt=zt=null,Ec=!1,e)throw Error(_e(300));return t}function Xp(){var t=_l!==0;return _l=0,t}function zi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?zt.memoizedState=sn=t:sn=sn.next=t,sn}function yi(){if(Kt===null){var t=zt.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var e=sn===null?zt.memoizedState:sn.next;if(e!==null)sn=e,Kt=t;else{if(t===null)throw Error(_e(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},sn===null?zt.memoizedState=sn=t:sn=sn.next=t}return sn}function vl(t,e){return typeof e=="function"?e(t):e}function tf(t){var e=yi(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=Kt,r=i.baseQueue,o=n.pending;if(o!==null){if(r!==null){var a=r.next;r.next=o.next,o.next=a}i.baseQueue=r=o,n.pending=null}if(r!==null){o=r.next,i=i.baseState;var u=a=null,c=null,h=o;do{var p=h.lane;if((zs&p)===p)c!==null&&(c=c.next={lane:0,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),i=h.hasEagerState?h.eagerState:t(i,h.action);else{var d={lane:p,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null};c===null?(u=c=d,a=i):c=c.next=d,zt.lanes|=p,Bs|=p}h=h.next}while(h!==null&&h!==o);c===null?a=i:c.next=u,Di(i,e.memoizedState)||(Bn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do o=r.lane,zt.lanes|=o,Bs|=o,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function nf(t){var e=yi(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,o=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do o=t(o,a.action),a=a.next;while(a!==r);Di(o,e.memoizedState)||(Bn=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,i]}function Ux(){}function Ox(t,e){var n=zt,i=yi(),r=e(),o=!Di(i.memoizedState,r);if(o&&(i.memoizedState=r,Bn=!0),i=i.queue,Zp(zx.bind(null,n,i,t),[t]),i.getSnapshot!==e||o||sn!==null&&sn.memoizedState.tag&1){if(n.flags|=2048,xl(9,kx.bind(null,n,i,r,e),void 0,null),an===null)throw Error(_e(349));zs&30||Fx(n,e,r)}return r}function Fx(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=zt.updateQueue,e===null?(e={lastEffect:null,stores:null},zt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function kx(t,e,n,i){e.value=n,e.getSnapshot=i,Bx(e)&&Hx(t)}function zx(t,e,n){return n(function(){Bx(e)&&Hx(t)})}function Bx(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Di(t,n)}catch{return!0}}function Hx(t){var e=gr(t,1);e!==null&&Ni(e,t,1,-1)}function Xg(t){var e=zi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:vl,lastRenderedState:t},e.queue=t,t=t.dispatch=fw.bind(null,zt,t),[e.memoizedState,t]}function xl(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=zt.updateQueue,e===null?(e={lastEffect:null,stores:null},zt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Gx(){return yi().memoizedState}function Ku(t,e,n,i){var r=zi();zt.flags|=t,r.memoizedState=xl(1|e,n,void 0,i===void 0?null:i)}function Qc(t,e,n,i){var r=yi();i=i===void 0?null:i;var o=void 0;if(Kt!==null){var a=Kt.memoizedState;if(o=a.destroy,i!==null&&Wp(i,a.deps)){r.memoizedState=xl(e,n,o,i);return}}zt.flags|=t,r.memoizedState=xl(1|e,n,o,i)}function Zg(t,e){return Ku(8390656,8,t,e)}function Zp(t,e){return Qc(2048,8,t,e)}function Vx(t,e){return Qc(4,2,t,e)}function Wx(t,e){return Qc(4,4,t,e)}function jx(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Xx(t,e,n){return n=n!=null?n.concat([t]):null,Qc(4,4,jx.bind(null,e,t),n)}function $p(){}function Zx(t,e){var n=yi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Wp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function $x(t,e){var n=yi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Wp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Yx(t,e,n){return zs&21?(Di(n,e)||(n=ex(),zt.lanes|=n,Bs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Bn=!0),t.memoizedState=n)}function cw(t,e){var n=Et;Et=n!==0&&4>n?n:4,t(!0);var i=ef.transition;ef.transition={};try{t(!1),e()}finally{Et=n,ef.transition=i}}function qx(){return yi().memoizedState}function hw(t,e,n){var i=Xr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Kx(t))Qx(e,n);else if(n=Ix(t,e,n,i),n!==null){var r=Un();Ni(n,t,i,r),Jx(n,e,i)}}function fw(t,e,n){var i=Xr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Kx(t))Qx(e,r);else{var o=t.alternate;if(t.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var a=e.lastRenderedState,u=o(a,n);if(r.hasEagerState=!0,r.eagerState=u,Di(u,a)){var c=e.interleaved;c===null?(r.next=r,zp(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=Ix(t,e,r,i),n!==null&&(r=Un(),Ni(n,t,i,r),Jx(n,e,i))}}function Kx(t){var e=t.alternate;return t===zt||e!==null&&e===zt}function Qx(t,e){Ka=Ec=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Jx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Tp(t,n)}}var wc={readContext:xi,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},dw={readContext:xi,useCallback:function(t,e){return zi().memoizedState=[t,e===void 0?null:e],t},useContext:xi,useEffect:Zg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ku(4194308,4,jx.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ku(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ku(4,2,t,e)},useMemo:function(t,e){var n=zi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=zi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=hw.bind(null,zt,t),[i.memoizedState,t]},useRef:function(t){var e=zi();return t={current:t},e.memoizedState=t},useState:Xg,useDebugValue:$p,useDeferredValue:function(t){return zi().memoizedState=t},useTransition:function(){var t=Xg(!1),e=t[0];return t=cw.bind(null,t[1]),zi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=zt,r=zi();if(Ut){if(n===void 0)throw Error(_e(407));n=n()}else{if(n=e(),an===null)throw Error(_e(349));zs&30||Fx(i,e,n)}r.memoizedState=n;var o={value:n,getSnapshot:e};return r.queue=o,Zg(zx.bind(null,i,o,t),[t]),i.flags|=2048,xl(9,kx.bind(null,i,o,n,e),void 0,null),n},useId:function(){var t=zi(),e=an.identifierPrefix;if(Ut){var n=cr,i=ur;n=(i&~(1<<32-Ii(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=_l++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=uw++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},pw={readContext:xi,useCallback:Zx,useContext:xi,useEffect:Zp,useImperativeHandle:Xx,useInsertionEffect:Vx,useLayoutEffect:Wx,useMemo:$x,useReducer:tf,useRef:Gx,useState:function(){return tf(vl)},useDebugValue:$p,useDeferredValue:function(t){var e=yi();return Yx(e,Kt.memoizedState,t)},useTransition:function(){var t=tf(vl)[0],e=yi().memoizedState;return[t,e]},useMutableSource:Ux,useSyncExternalStore:Ox,useId:qx,unstable_isNewReconciler:!1},mw={readContext:xi,useCallback:Zx,useContext:xi,useEffect:Zp,useImperativeHandle:Xx,useInsertionEffect:Vx,useLayoutEffect:Wx,useMemo:$x,useReducer:nf,useRef:Gx,useState:function(){return nf(vl)},useDebugValue:$p,useDeferredValue:function(t){var e=yi();return Kt===null?e.memoizedState=t:Yx(e,Kt.memoizedState,t)},useTransition:function(){var t=nf(vl)[0],e=yi().memoizedState;return[t,e]},useMutableSource:Ux,useSyncExternalStore:Ox,useId:qx,unstable_isNewReconciler:!1};function bi(t,e){if(t&&t.defaultProps){e=Bt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Cd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Bt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Jc={isMounted:function(t){return(t=t._reactInternals)?js(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Un(),r=Xr(t),o=fr(i,r);o.payload=e,n!=null&&(o.callback=n),e=Wr(t,o,r),e!==null&&(Ni(e,t,r,i),Yu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Un(),r=Xr(t),o=fr(i,r);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=Wr(t,o,r),e!==null&&(Ni(e,t,r,i),Yu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Un(),i=Xr(t),r=fr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Wr(t,r,i),e!==null&&(Ni(e,t,i,n),Yu(e,t,i))}};function $g(t,e,n,i,r,o,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,o,a):e.prototype&&e.prototype.isPureReactComponent?!hl(n,i)||!hl(r,o):!0}function ey(t,e,n){var i=!1,r=es,o=e.contextType;return typeof o=="object"&&o!==null?o=xi(o):(r=Gn(e)?Fs:bn.current,i=e.contextTypes,o=(i=i!=null)?Zo(t,r):es),e=new e(n,o),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Jc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=o),e}function Yg(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Jc.enqueueReplaceState(e,e.state,null)}function Ld(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Bp(t);var o=e.contextType;typeof o=="object"&&o!==null?r.context=xi(o):(o=Gn(e)?Fs:bn.current,r.context=Zo(t,o)),r.state=t.memoizedState,o=e.getDerivedStateFromProps,typeof o=="function"&&(Cd(t,e,o,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Jc.enqueueReplaceState(r,r.state,null),Sc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ko(t,e){try{var n="",i=e;do n+=VM(i),i=i.return;while(i);var r=n}catch(o){r=`
Error generating stack: `+o.message+`
`+o.stack}return{value:t,source:e,stack:r,digest:null}}function rf(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Pd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var gw=typeof WeakMap=="function"?WeakMap:Map;function ty(t,e,n){n=fr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Ac||(Ac=!0,Bd=i),Pd(t,e)},n}function ny(t,e,n){n=fr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Pd(t,e)}}var o=t.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Pd(t,e),typeof i!="function"&&(jr===null?jr=new Set([this]):jr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function qg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new gw;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Pw.bind(null,t,e,n),e.then(t,t))}function Kg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Qg(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=fr(-1,1),e.tag=2,Wr(n,e,1))),n.lanes|=1),t)}var _w=xr.ReactCurrentOwner,Bn=!1;function In(t,e,n,i){e.child=t===null?Rx(e,null,n,i):Yo(e,t.child,n,i)}function Jg(t,e,n,i,r){n=n.render;var o=e.ref;return Go(e,r),i=jp(t,e,n,i,o,r),n=Xp(),t!==null&&!Bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,_r(t,e,r)):(Ut&&n&&Np(e),e.flags|=1,In(t,e,i,r),e.child)}function e_(t,e,n,i,r){if(t===null){var o=n.type;return typeof o=="function"&&!nm(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=o,iy(t,e,o,i,r)):(t=tc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(o=t.child,!(t.lanes&r)){var a=o.memoizedProps;if(n=n.compare,n=n!==null?n:hl,n(a,i)&&t.ref===e.ref)return _r(t,e,r)}return e.flags|=1,t=Zr(o,i),t.ref=e.ref,t.return=e,e.child=t}function iy(t,e,n,i,r){if(t!==null){var o=t.memoizedProps;if(hl(o,i)&&t.ref===e.ref)if(Bn=!1,e.pendingProps=i=o,(t.lanes&r)!==0)t.flags&131072&&(Bn=!0);else return e.lanes=t.lanes,_r(t,e,r)}return Rd(t,e,n,i,r)}function ry(t,e,n){var i=e.pendingProps,r=i.children,o=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pt(Ro,Zn),Zn|=n;else{if(!(n&1073741824))return t=o!==null?o.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Pt(Ro,Zn),Zn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=o!==null?o.baseLanes:n,Pt(Ro,Zn),Zn|=i}else o!==null?(i=o.baseLanes|n,e.memoizedState=null):i=n,Pt(Ro,Zn),Zn|=i;return In(t,e,r,n),e.child}function sy(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Rd(t,e,n,i,r){var o=Gn(n)?Fs:bn.current;return o=Zo(e,o),Go(e,r),n=jp(t,e,n,i,o,r),i=Xp(),t!==null&&!Bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,_r(t,e,r)):(Ut&&i&&Np(e),e.flags|=1,In(t,e,n,r),e.child)}function t_(t,e,n,i,r){if(Gn(n)){var o=!0;gc(e)}else o=!1;if(Go(e,r),e.stateNode===null)Qu(t,e),ey(e,n,i),Ld(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,u=e.memoizedProps;a.props=u;var c=a.context,h=n.contextType;typeof h=="object"&&h!==null?h=xi(h):(h=Gn(n)?Fs:bn.current,h=Zo(e,h));var p=n.getDerivedStateFromProps,d=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(u!==i||c!==h)&&Yg(e,a,i,h),Ir=!1;var m=e.memoizedState;a.state=m,Sc(e,i,a,r),c=e.memoizedState,u!==i||m!==c||Hn.current||Ir?(typeof p=="function"&&(Cd(e,n,p,i),c=e.memoizedState),(u=Ir||$g(e,n,u,i,m,c,h))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=h,i=u):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Nx(t,e),u=e.memoizedProps,h=e.type===e.elementType?u:bi(e.type,u),a.props=h,d=e.pendingProps,m=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=xi(c):(c=Gn(n)?Fs:bn.current,c=Zo(e,c));var _=n.getDerivedStateFromProps;(p=typeof _=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(u!==d||m!==c)&&Yg(e,a,i,c),Ir=!1,m=e.memoizedState,a.state=m,Sc(e,i,a,r);var x=e.memoizedState;u!==d||m!==x||Hn.current||Ir?(typeof _=="function"&&(Cd(e,n,_,i),x=e.memoizedState),(h=Ir||$g(e,n,h,i,m,x,c)||!1)?(p||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,x,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,x,c)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||u===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),a.props=i,a.state=x,a.context=c,i=h):(typeof a.componentDidUpdate!="function"||u===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),i=!1)}return Id(t,e,n,i,o,r)}function Id(t,e,n,i,r,o){sy(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Bg(e,n,!1),_r(t,e,o);i=e.stateNode,_w.current=e;var u=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Yo(e,t.child,null,o),e.child=Yo(e,null,u,o)):In(t,e,u,o),e.memoizedState=i.state,r&&Bg(e,n,!0),e.child}function oy(t){var e=t.stateNode;e.pendingContext?zg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&zg(t,e.context,!1),Hp(t,e.containerInfo)}function n_(t,e,n,i,r){return $o(),Up(r),e.flags|=256,In(t,e,n,i),e.child}var Nd={dehydrated:null,treeContext:null,retryLane:0};function Dd(t){return{baseLanes:t,cachePool:null,transitions:null}}function ay(t,e,n){var i=e.pendingProps,r=Ft.current,o=!1,a=(e.flags&128)!==0,u;if((u=a)||(u=t!==null&&t.memoizedState===null?!1:(r&2)!==0),u?(o=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Pt(Ft,r&1),t===null)return Ad(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,o?(i=e.mode,o=e.child,a={mode:"hidden",children:a},!(i&1)&&o!==null?(o.childLanes=0,o.pendingProps=a):o=nh(a,i,0,null),t=Ns(t,i,n,null),o.return=e,t.return=e,o.sibling=t,e.child=o,e.child.memoizedState=Dd(n),e.memoizedState=Nd,t):Yp(e,a));if(r=t.memoizedState,r!==null&&(u=r.dehydrated,u!==null))return vw(t,e,a,i,u,r,n);if(o){o=i.fallback,a=e.mode,r=t.child,u=r.sibling;var c={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Zr(r,c),i.subtreeFlags=r.subtreeFlags&14680064),u!==null?o=Zr(u,o):(o=Ns(o,a,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,i=o,o=e.child,a=t.child.memoizedState,a=a===null?Dd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},o.memoizedState=a,o.childLanes=t.childLanes&~n,e.memoizedState=Nd,i}return o=t.child,t=o.sibling,i=Zr(o,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Yp(t,e){return e=nh({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function pu(t,e,n,i){return i!==null&&Up(i),Yo(e,t.child,null,n),t=Yp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function vw(t,e,n,i,r,o,a){if(n)return e.flags&256?(e.flags&=-257,i=rf(Error(_e(422))),pu(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(o=i.fallback,r=e.mode,i=nh({mode:"visible",children:i.children},r,0,null),o=Ns(o,r,a,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,e.mode&1&&Yo(e,t.child,null,a),e.child.memoizedState=Dd(a),e.memoizedState=Nd,o);if(!(e.mode&1))return pu(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var u=i.dgst;return i=u,o=Error(_e(419)),i=rf(o,i,void 0),pu(t,e,a,i)}if(u=(a&t.childLanes)!==0,Bn||u){if(i=an,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==o.retryLane&&(o.retryLane=r,gr(t,r),Ni(i,t,r,-1))}return tm(),i=rf(Error(_e(421))),pu(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=Rw.bind(null,t),r._reactRetry=e,null):(t=o.treeContext,$n=Vr(r.nextSibling),Kn=e,Ut=!0,Li=null,t!==null&&(fi[di++]=ur,fi[di++]=cr,fi[di++]=ks,ur=t.id,cr=t.overflow,ks=e),e=Yp(e,i.children),e.flags|=4096,e)}function i_(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),bd(t.return,e,n)}function sf(t,e,n,i,r){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=n,o.tailMode=r)}function ly(t,e,n){var i=e.pendingProps,r=i.revealOrder,o=i.tail;if(In(t,e,i.children,n),i=Ft.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&i_(t,n,e);else if(t.tag===19)i_(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Pt(Ft,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Mc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),sf(e,!1,r,n,o);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Mc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}sf(e,!0,n,null,o);break;case"together":sf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Qu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function _r(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Bs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(_e(153));if(e.child!==null){for(t=e.child,n=Zr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Zr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function xw(t,e,n){switch(e.tag){case 3:oy(e),$o();break;case 5:Dx(e);break;case 1:Gn(e.type)&&gc(e);break;case 4:Hp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Pt(xc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Pt(Ft,Ft.current&1),e.flags|=128,null):n&e.child.childLanes?ay(t,e,n):(Pt(Ft,Ft.current&1),t=_r(t,e,n),t!==null?t.sibling:null);Pt(Ft,Ft.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return ly(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Pt(Ft,Ft.current),i)break;return null;case 22:case 23:return e.lanes=0,ry(t,e,n)}return _r(t,e,n)}var uy,Ud,cy,hy;uy=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ud=function(){};cy=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Rs(ji.current);var o=null;switch(n){case"input":r=id(t,r),i=id(t,i),o=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),o=[];break;case"textarea":r=od(t,r),i=od(t,i),o=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=pc)}ld(n,i);var a;n=null;for(h in r)if(!i.hasOwnProperty(h)&&r.hasOwnProperty(h)&&r[h]!=null)if(h==="style"){var u=r[h];for(a in u)u.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else h!=="dangerouslySetInnerHTML"&&h!=="children"&&h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(rl.hasOwnProperty(h)?o||(o=[]):(o=o||[]).push(h,null));for(h in i){var c=i[h];if(u=r!=null?r[h]:void 0,i.hasOwnProperty(h)&&c!==u&&(c!=null||u!=null))if(h==="style")if(u){for(a in u)!u.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&u[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(o||(o=[]),o.push(h,n)),n=c;else h==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,u=u?u.__html:void 0,c!=null&&u!==c&&(o=o||[]).push(h,c)):h==="children"?typeof c!="string"&&typeof c!="number"||(o=o||[]).push(h,""+c):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&(rl.hasOwnProperty(h)?(c!=null&&h==="onScroll"&&Rt("scroll",t),o||u===c||(o=[])):(o=o||[]).push(h,c))}n&&(o=o||[]).push("style",n);var h=o;(e.updateQueue=h)&&(e.flags|=4)}};hy=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ia(t,e){if(!Ut)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function yn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function yw(t,e,n){var i=e.pendingProps;switch(Dp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Gn(e.type)&&mc(),yn(e),null;case 3:return i=e.stateNode,qo(),Nt(Hn),Nt(bn),Vp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(fu(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Li!==null&&(Vd(Li),Li=null))),Ud(t,e),yn(e),null;case 5:Gp(e);var r=Rs(gl.current);if(n=e.type,t!==null&&e.stateNode!=null)cy(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return yn(e),null}if(t=Rs(ji.current),fu(e)){i=e.stateNode,n=e.type;var o=e.memoizedProps;switch(i[Hi]=e,i[pl]=o,t=(e.mode&1)!==0,n){case"dialog":Rt("cancel",i),Rt("close",i);break;case"iframe":case"object":case"embed":Rt("load",i);break;case"video":case"audio":for(r=0;r<Va.length;r++)Rt(Va[r],i);break;case"source":Rt("error",i);break;case"img":case"image":case"link":Rt("error",i),Rt("load",i);break;case"details":Rt("toggle",i);break;case"input":fg(i,o),Rt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!o.multiple},Rt("invalid",i);break;case"textarea":pg(i,o),Rt("invalid",i)}ld(n,o),r=null;for(var a in o)if(o.hasOwnProperty(a)){var u=o[a];a==="children"?typeof u=="string"?i.textContent!==u&&(o.suppressHydrationWarning!==!0&&hu(i.textContent,u,t),r=["children",u]):typeof u=="number"&&i.textContent!==""+u&&(o.suppressHydrationWarning!==!0&&hu(i.textContent,u,t),r=["children",""+u]):rl.hasOwnProperty(a)&&u!=null&&a==="onScroll"&&Rt("scroll",i)}switch(n){case"input":iu(i),dg(i,o,!0);break;case"textarea":iu(i),mg(i);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(i.onclick=pc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=z0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Hi]=e,t[pl]=i,uy(t,e,!1,!1),e.stateNode=t;e:{switch(a=ud(n,i),n){case"dialog":Rt("cancel",t),Rt("close",t),r=i;break;case"iframe":case"object":case"embed":Rt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Va.length;r++)Rt(Va[r],t);r=i;break;case"source":Rt("error",t),r=i;break;case"img":case"image":case"link":Rt("error",t),Rt("load",t),r=i;break;case"details":Rt("toggle",t),r=i;break;case"input":fg(t,i),r=id(t,i),Rt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),Rt("invalid",t);break;case"textarea":pg(t,i),r=od(t,i),Rt("invalid",t);break;default:r=i}ld(n,r),u=r;for(o in u)if(u.hasOwnProperty(o)){var c=u[o];o==="style"?G0(t,c):o==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&B0(t,c)):o==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&sl(t,c):typeof c=="number"&&sl(t,""+c):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(rl.hasOwnProperty(o)?c!=null&&o==="onScroll"&&Rt("scroll",t):c!=null&&xp(t,o,c,a))}switch(n){case"input":iu(t),dg(t,i,!1);break;case"textarea":iu(t),mg(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Jr(i.value));break;case"select":t.multiple=!!i.multiple,o=i.value,o!=null?ko(t,!!i.multiple,o,!1):i.defaultValue!=null&&ko(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=pc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(t&&e.stateNode!=null)hy(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(n=Rs(gl.current),Rs(ji.current),fu(e)){if(i=e.stateNode,n=e.memoizedProps,i[Hi]=e,(o=i.nodeValue!==n)&&(t=Kn,t!==null))switch(t.tag){case 3:hu(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&hu(i.nodeValue,n,(t.mode&1)!==0)}o&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Hi]=e,e.stateNode=i}return yn(e),null;case 13:if(Nt(Ft),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ut&&$n!==null&&e.mode&1&&!(e.flags&128))Lx(),$o(),e.flags|=98560,o=!1;else if(o=fu(e),i!==null&&i.dehydrated!==null){if(t===null){if(!o)throw Error(_e(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(_e(317));o[Hi]=e}else $o(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;yn(e),o=!1}else Li!==null&&(Vd(Li),Li=null),o=!0;if(!o)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ft.current&1?Qt===0&&(Qt=3):tm())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return qo(),Ud(t,e),t===null&&fl(e.stateNode.containerInfo),yn(e),null;case 10:return kp(e.type._context),yn(e),null;case 17:return Gn(e.type)&&mc(),yn(e),null;case 19:if(Nt(Ft),o=e.memoizedState,o===null)return yn(e),null;if(i=(e.flags&128)!==0,a=o.rendering,a===null)if(i)Ia(o,!1);else{if(Qt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Mc(t),a!==null){for(e.flags|=128,Ia(o,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)o=n,t=i,o.flags&=14680066,a=o.alternate,a===null?(o.childLanes=0,o.lanes=t,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=a.childLanes,o.lanes=a.lanes,o.child=a.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=a.memoizedProps,o.memoizedState=a.memoizedState,o.updateQueue=a.updateQueue,o.type=a.type,t=a.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Pt(Ft,Ft.current&1|2),e.child}t=t.sibling}o.tail!==null&&Wt()>Qo&&(e.flags|=128,i=!0,Ia(o,!1),e.lanes=4194304)}else{if(!i)if(t=Mc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ia(o,!0),o.tail===null&&o.tailMode==="hidden"&&!a.alternate&&!Ut)return yn(e),null}else 2*Wt()-o.renderingStartTime>Qo&&n!==1073741824&&(e.flags|=128,i=!0,Ia(o,!1),e.lanes=4194304);o.isBackwards?(a.sibling=e.child,e.child=a):(n=o.last,n!==null?n.sibling=a:e.child=a,o.last=a)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Wt(),e.sibling=null,n=Ft.current,Pt(Ft,i?n&1|2:n&1),e):(yn(e),null);case 22:case 23:return em(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Zn&1073741824&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function Sw(t,e){switch(Dp(e),e.tag){case 1:return Gn(e.type)&&mc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return qo(),Nt(Hn),Nt(bn),Vp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Gp(e),null;case 13:if(Nt(Ft),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));$o()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Nt(Ft),null;case 4:return qo(),null;case 10:return kp(e.type._context),null;case 22:case 23:return em(),null;case 24:return null;default:return null}}var mu=!1,Tn=!1,Mw=typeof WeakSet=="function"?WeakSet:Set,Ue=null;function Po(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Vt(t,e,i)}else n.current=null}function Od(t,e,n){try{n()}catch(i){Vt(t,e,i)}}var r_=!1;function Ew(t,e){if(xd=hc,t=gx(),Ip(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var a=0,u=-1,c=-1,h=0,p=0,d=t,m=null;t:for(;;){for(var _;d!==n||r!==0&&d.nodeType!==3||(u=a+r),d!==o||i!==0&&d.nodeType!==3||(c=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(_=d.firstChild)!==null;)m=d,d=_;for(;;){if(d===t)break t;if(m===n&&++h===r&&(u=a),m===o&&++p===i&&(c=a),(_=d.nextSibling)!==null)break;d=m,m=d.parentNode}d=_}n=u===-1||c===-1?null:{start:u,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(yd={focusedElem:t,selectionRange:n},hc=!1,Ue=e;Ue!==null;)if(e=Ue,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ue=t;else for(;Ue!==null;){e=Ue;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var S=x.memoizedProps,y=x.memoizedState,g=e.stateNode,w=g.getSnapshotBeforeUpdate(e.elementType===e.type?S:bi(e.type,S),y);g.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(T){Vt(e,e.return,T)}if(t=e.sibling,t!==null){t.return=e.return,Ue=t;break}Ue=e.return}return x=r_,r_=!1,x}function Qa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var o=r.destroy;r.destroy=void 0,o!==void 0&&Od(e,n,o)}r=r.next}while(r!==i)}}function eh(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Fd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function fy(t){var e=t.alternate;e!==null&&(t.alternate=null,fy(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Hi],delete e[pl],delete e[Ed],delete e[sw],delete e[ow])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function dy(t){return t.tag===5||t.tag===3||t.tag===4}function s_(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||dy(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function kd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=pc));else if(i!==4&&(t=t.child,t!==null))for(kd(t,e,n),t=t.sibling;t!==null;)kd(t,e,n),t=t.sibling}function zd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(zd(t,e,n),t=t.sibling;t!==null;)zd(t,e,n),t=t.sibling}var dn=null,Ci=!1;function Er(t,e,n){for(n=n.child;n!==null;)py(t,e,n),n=n.sibling}function py(t,e,n){if(Wi&&typeof Wi.onCommitFiberUnmount=="function")try{Wi.onCommitFiberUnmount(Xc,n)}catch{}switch(n.tag){case 5:Tn||Po(n,e);case 6:var i=dn,r=Ci;dn=null,Er(t,e,n),dn=i,Ci=r,dn!==null&&(Ci?(t=dn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):dn.removeChild(n.stateNode));break;case 18:dn!==null&&(Ci?(t=dn,n=n.stateNode,t.nodeType===8?Kh(t.parentNode,n):t.nodeType===1&&Kh(t,n),ul(t)):Kh(dn,n.stateNode));break;case 4:i=dn,r=Ci,dn=n.stateNode.containerInfo,Ci=!0,Er(t,e,n),dn=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!Tn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var o=r,a=o.destroy;o=o.tag,a!==void 0&&(o&2||o&4)&&Od(n,e,a),r=r.next}while(r!==i)}Er(t,e,n);break;case 1:if(!Tn&&(Po(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(u){Vt(n,e,u)}Er(t,e,n);break;case 21:Er(t,e,n);break;case 22:n.mode&1?(Tn=(i=Tn)||n.memoizedState!==null,Er(t,e,n),Tn=i):Er(t,e,n);break;default:Er(t,e,n)}}function o_(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Mw),e.forEach(function(i){var r=Iw.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Ei(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var o=t,a=e,u=a;e:for(;u!==null;){switch(u.tag){case 5:dn=u.stateNode,Ci=!1;break e;case 3:dn=u.stateNode.containerInfo,Ci=!0;break e;case 4:dn=u.stateNode.containerInfo,Ci=!0;break e}u=u.return}if(dn===null)throw Error(_e(160));py(o,a,r),dn=null,Ci=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(h){Vt(r,e,h)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)my(e,t),e=e.sibling}function my(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ei(e,t),ki(t),i&4){try{Qa(3,t,t.return),eh(3,t)}catch(S){Vt(t,t.return,S)}try{Qa(5,t,t.return)}catch(S){Vt(t,t.return,S)}}break;case 1:Ei(e,t),ki(t),i&512&&n!==null&&Po(n,n.return);break;case 5:if(Ei(e,t),ki(t),i&512&&n!==null&&Po(n,n.return),t.flags&32){var r=t.stateNode;try{sl(r,"")}catch(S){Vt(t,t.return,S)}}if(i&4&&(r=t.stateNode,r!=null)){var o=t.memoizedProps,a=n!==null?n.memoizedProps:o,u=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{u==="input"&&o.type==="radio"&&o.name!=null&&F0(r,o),ud(u,a);var h=ud(u,o);for(a=0;a<c.length;a+=2){var p=c[a],d=c[a+1];p==="style"?G0(r,d):p==="dangerouslySetInnerHTML"?B0(r,d):p==="children"?sl(r,d):xp(r,p,d,h)}switch(u){case"input":rd(r,o);break;case"textarea":k0(r,o);break;case"select":var m=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!o.multiple;var _=o.value;_!=null?ko(r,!!o.multiple,_,!1):m!==!!o.multiple&&(o.defaultValue!=null?ko(r,!!o.multiple,o.defaultValue,!0):ko(r,!!o.multiple,o.multiple?[]:"",!1))}r[pl]=o}catch(S){Vt(t,t.return,S)}}break;case 6:if(Ei(e,t),ki(t),i&4){if(t.stateNode===null)throw Error(_e(162));r=t.stateNode,o=t.memoizedProps;try{r.nodeValue=o}catch(S){Vt(t,t.return,S)}}break;case 3:if(Ei(e,t),ki(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ul(e.containerInfo)}catch(S){Vt(t,t.return,S)}break;case 4:Ei(e,t),ki(t);break;case 13:Ei(e,t),ki(t),r=t.child,r.flags&8192&&(o=r.memoizedState!==null,r.stateNode.isHidden=o,!o||r.alternate!==null&&r.alternate.memoizedState!==null||(Qp=Wt())),i&4&&o_(t);break;case 22:if(p=n!==null&&n.memoizedState!==null,t.mode&1?(Tn=(h=Tn)||p,Ei(e,t),Tn=h):Ei(e,t),ki(t),i&8192){if(h=t.memoizedState!==null,(t.stateNode.isHidden=h)&&!p&&t.mode&1)for(Ue=t,p=t.child;p!==null;){for(d=Ue=p;Ue!==null;){switch(m=Ue,_=m.child,m.tag){case 0:case 11:case 14:case 15:Qa(4,m,m.return);break;case 1:Po(m,m.return);var x=m.stateNode;if(typeof x.componentWillUnmount=="function"){i=m,n=m.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(S){Vt(i,n,S)}}break;case 5:Po(m,m.return);break;case 22:if(m.memoizedState!==null){l_(d);continue}}_!==null?(_.return=m,Ue=_):l_(d)}p=p.sibling}e:for(p=null,d=t;;){if(d.tag===5){if(p===null){p=d;try{r=d.stateNode,h?(o=r.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(u=d.stateNode,c=d.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,u.style.display=H0("display",a))}catch(S){Vt(t,t.return,S)}}}else if(d.tag===6){if(p===null)try{d.stateNode.nodeValue=h?"":d.memoizedProps}catch(S){Vt(t,t.return,S)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;p===d&&(p=null),d=d.return}p===d&&(p=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Ei(e,t),ki(t),i&4&&o_(t);break;case 21:break;default:Ei(e,t),ki(t)}}function ki(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(dy(n)){var i=n;break e}n=n.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(sl(r,""),i.flags&=-33);var o=s_(t);zd(t,o,r);break;case 3:case 4:var a=i.stateNode.containerInfo,u=s_(t);kd(t,u,a);break;default:throw Error(_e(161))}}catch(c){Vt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function ww(t,e,n){Ue=t,gy(t)}function gy(t,e,n){for(var i=(t.mode&1)!==0;Ue!==null;){var r=Ue,o=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||mu;if(!a){var u=r.alternate,c=u!==null&&u.memoizedState!==null||Tn;u=mu;var h=Tn;if(mu=a,(Tn=c)&&!h)for(Ue=r;Ue!==null;)a=Ue,c=a.child,a.tag===22&&a.memoizedState!==null?u_(r):c!==null?(c.return=a,Ue=c):u_(r);for(;o!==null;)Ue=o,gy(o),o=o.sibling;Ue=r,mu=u,Tn=h}a_(t)}else r.subtreeFlags&8772&&o!==null?(o.return=r,Ue=o):a_(t)}}function a_(t){for(;Ue!==null;){var e=Ue;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Tn||eh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Tn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:bi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var o=e.updateQueue;o!==null&&jg(e,o,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}jg(e,a,n)}break;case 5:var u=e.stateNode;if(n===null&&e.flags&4){n=u;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var h=e.alternate;if(h!==null){var p=h.memoizedState;if(p!==null){var d=p.dehydrated;d!==null&&ul(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}Tn||e.flags&512&&Fd(e)}catch(m){Vt(e,e.return,m)}}if(e===t){Ue=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ue=n;break}Ue=e.return}}function l_(t){for(;Ue!==null;){var e=Ue;if(e===t){Ue=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ue=n;break}Ue=e.return}}function u_(t){for(;Ue!==null;){var e=Ue;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{eh(4,e)}catch(c){Vt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){Vt(e,r,c)}}var o=e.return;try{Fd(e)}catch(c){Vt(e,o,c)}break;case 5:var a=e.return;try{Fd(e)}catch(c){Vt(e,a,c)}}}catch(c){Vt(e,e.return,c)}if(e===t){Ue=null;break}var u=e.sibling;if(u!==null){u.return=e.return,Ue=u;break}Ue=e.return}}var Tw=Math.ceil,Tc=xr.ReactCurrentDispatcher,qp=xr.ReactCurrentOwner,vi=xr.ReactCurrentBatchConfig,_t=0,an=null,Yt=null,mn=0,Zn=0,Ro=rs(0),Qt=0,yl=null,Bs=0,th=0,Kp=0,Ja=null,zn=null,Qp=0,Qo=1/0,rr=null,Ac=!1,Bd=null,jr=null,gu=!1,Or=null,bc=0,el=0,Hd=null,Ju=-1,ec=0;function Un(){return _t&6?Wt():Ju!==-1?Ju:Ju=Wt()}function Xr(t){return t.mode&1?_t&2&&mn!==0?mn&-mn:lw.transition!==null?(ec===0&&(ec=ex()),ec):(t=Et,t!==0||(t=window.event,t=t===void 0?16:ax(t.type)),t):1}function Ni(t,e,n,i){if(50<el)throw el=0,Hd=null,Error(_e(185));Pl(t,n,i),(!(_t&2)||t!==an)&&(t===an&&(!(_t&2)&&(th|=n),Qt===4&&Dr(t,mn)),Vn(t,i),n===1&&_t===0&&!(e.mode&1)&&(Qo=Wt()+500,Kc&&ss()))}function Vn(t,e){var n=t.callbackNode;lE(t,e);var i=cc(t,t===an?mn:0);if(i===0)n!==null&&vg(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&vg(n),e===1)t.tag===0?aw(c_.bind(null,t)):Ax(c_.bind(null,t)),iw(function(){!(_t&6)&&ss()}),n=null;else{switch(tx(i)){case 1:n=wp;break;case 4:n=Q0;break;case 16:n=uc;break;case 536870912:n=J0;break;default:n=uc}n=wy(n,_y.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function _y(t,e){if(Ju=-1,ec=0,_t&6)throw Error(_e(327));var n=t.callbackNode;if(Vo()&&t.callbackNode!==n)return null;var i=cc(t,t===an?mn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Cc(t,i);else{e=i;var r=_t;_t|=2;var o=xy();(an!==t||mn!==e)&&(rr=null,Qo=Wt()+500,Is(t,e));do try{Cw();break}catch(u){vy(t,u)}while(!0);Fp(),Tc.current=o,_t=r,Yt!==null?e=0:(an=null,mn=0,e=Qt)}if(e!==0){if(e===2&&(r=pd(t),r!==0&&(i=r,e=Gd(t,r))),e===1)throw n=yl,Is(t,0),Dr(t,i),Vn(t,Wt()),n;if(e===6)Dr(t,i);else{if(r=t.current.alternate,!(i&30)&&!Aw(r)&&(e=Cc(t,i),e===2&&(o=pd(t),o!==0&&(i=o,e=Gd(t,o))),e===1))throw n=yl,Is(t,0),Dr(t,i),Vn(t,Wt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:ws(t,zn,rr);break;case 3:if(Dr(t,i),(i&130023424)===i&&(e=Qp+500-Wt(),10<e)){if(cc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Un(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Md(ws.bind(null,t,zn,rr),e);break}ws(t,zn,rr);break;case 4:if(Dr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Ii(i);o=1<<a,a=e[a],a>r&&(r=a),i&=~o}if(i=r,i=Wt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Tw(i/1960))-i,10<i){t.timeoutHandle=Md(ws.bind(null,t,zn,rr),i);break}ws(t,zn,rr);break;case 5:ws(t,zn,rr);break;default:throw Error(_e(329))}}}return Vn(t,Wt()),t.callbackNode===n?_y.bind(null,t):null}function Gd(t,e){var n=Ja;return t.current.memoizedState.isDehydrated&&(Is(t,e).flags|=256),t=Cc(t,e),t!==2&&(e=zn,zn=n,e!==null&&Vd(e)),t}function Vd(t){zn===null?zn=t:zn.push.apply(zn,t)}function Aw(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],o=r.getSnapshot;r=r.value;try{if(!Di(o(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Dr(t,e){for(e&=~Kp,e&=~th,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ii(e),i=1<<n;t[n]=-1,e&=~i}}function c_(t){if(_t&6)throw Error(_e(327));Vo();var e=cc(t,0);if(!(e&1))return Vn(t,Wt()),null;var n=Cc(t,e);if(t.tag!==0&&n===2){var i=pd(t);i!==0&&(e=i,n=Gd(t,i))}if(n===1)throw n=yl,Is(t,0),Dr(t,e),Vn(t,Wt()),n;if(n===6)throw Error(_e(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ws(t,zn,rr),Vn(t,Wt()),null}function Jp(t,e){var n=_t;_t|=1;try{return t(e)}finally{_t=n,_t===0&&(Qo=Wt()+500,Kc&&ss())}}function Hs(t){Or!==null&&Or.tag===0&&!(_t&6)&&Vo();var e=_t;_t|=1;var n=vi.transition,i=Et;try{if(vi.transition=null,Et=1,t)return t()}finally{Et=i,vi.transition=n,_t=e,!(_t&6)&&ss()}}function em(){Zn=Ro.current,Nt(Ro)}function Is(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,nw(n)),Yt!==null)for(n=Yt.return;n!==null;){var i=n;switch(Dp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&mc();break;case 3:qo(),Nt(Hn),Nt(bn),Vp();break;case 5:Gp(i);break;case 4:qo();break;case 13:Nt(Ft);break;case 19:Nt(Ft);break;case 10:kp(i.type._context);break;case 22:case 23:em()}n=n.return}if(an=t,Yt=t=Zr(t.current,null),mn=Zn=e,Qt=0,yl=null,Kp=th=Bs=0,zn=Ja=null,Ps!==null){for(e=0;e<Ps.length;e++)if(n=Ps[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,o=n.pending;if(o!==null){var a=o.next;o.next=r,i.next=a}n.pending=i}Ps=null}return t}function vy(t,e){do{var n=Yt;try{if(Fp(),qu.current=wc,Ec){for(var i=zt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ec=!1}if(zs=0,sn=Kt=zt=null,Ka=!1,_l=0,qp.current=null,n===null||n.return===null){Qt=1,yl=e,Yt=null;break}e:{var o=t,a=n.return,u=n,c=e;if(e=mn,u.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var h=c,p=u,d=p.tag;if(!(p.mode&1)&&(d===0||d===11||d===15)){var m=p.alternate;m?(p.updateQueue=m.updateQueue,p.memoizedState=m.memoizedState,p.lanes=m.lanes):(p.updateQueue=null,p.memoizedState=null)}var _=Kg(a);if(_!==null){_.flags&=-257,Qg(_,a,u,o,e),_.mode&1&&qg(o,h,e),e=_,c=h;var x=e.updateQueue;if(x===null){var S=new Set;S.add(c),e.updateQueue=S}else x.add(c);break e}else{if(!(e&1)){qg(o,h,e),tm();break e}c=Error(_e(426))}}else if(Ut&&u.mode&1){var y=Kg(a);if(y!==null){!(y.flags&65536)&&(y.flags|=256),Qg(y,a,u,o,e),Up(Ko(c,u));break e}}o=c=Ko(c,u),Qt!==4&&(Qt=2),Ja===null?Ja=[o]:Ja.push(o),o=a;do{switch(o.tag){case 3:o.flags|=65536,e&=-e,o.lanes|=e;var g=ty(o,c,e);Wg(o,g);break e;case 1:u=c;var w=o.type,M=o.stateNode;if(!(o.flags&128)&&(typeof w.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(jr===null||!jr.has(M)))){o.flags|=65536,e&=-e,o.lanes|=e;var T=ny(o,u,e);Wg(o,T);break e}}o=o.return}while(o!==null)}Sy(n)}catch(I){e=I,Yt===n&&n!==null&&(Yt=n=n.return);continue}break}while(!0)}function xy(){var t=Tc.current;return Tc.current=wc,t===null?wc:t}function tm(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),an===null||!(Bs&268435455)&&!(th&268435455)||Dr(an,mn)}function Cc(t,e){var n=_t;_t|=2;var i=xy();(an!==t||mn!==e)&&(rr=null,Is(t,e));do try{bw();break}catch(r){vy(t,r)}while(!0);if(Fp(),_t=n,Tc.current=i,Yt!==null)throw Error(_e(261));return an=null,mn=0,Qt}function bw(){for(;Yt!==null;)yy(Yt)}function Cw(){for(;Yt!==null&&!JM();)yy(Yt)}function yy(t){var e=Ey(t.alternate,t,Zn);t.memoizedProps=t.pendingProps,e===null?Sy(t):Yt=e,qp.current=null}function Sy(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Sw(n,e),n!==null){n.flags&=32767,Yt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Qt=6,Yt=null;return}}else if(n=yw(n,e,Zn),n!==null){Yt=n;return}if(e=e.sibling,e!==null){Yt=e;return}Yt=e=t}while(e!==null);Qt===0&&(Qt=5)}function ws(t,e,n){var i=Et,r=vi.transition;try{vi.transition=null,Et=1,Lw(t,e,n,i)}finally{vi.transition=r,Et=i}return null}function Lw(t,e,n,i){do Vo();while(Or!==null);if(_t&6)throw Error(_e(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(_e(177));t.callbackNode=null,t.callbackPriority=0;var o=n.lanes|n.childLanes;if(uE(t,o),t===an&&(Yt=an=null,mn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||gu||(gu=!0,wy(uc,function(){return Vo(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=vi.transition,vi.transition=null;var a=Et;Et=1;var u=_t;_t|=4,qp.current=null,Ew(t,n),my(n,t),YE(yd),hc=!!xd,yd=xd=null,t.current=n,ww(n),eE(),_t=u,Et=a,vi.transition=o}else t.current=n;if(gu&&(gu=!1,Or=t,bc=r),o=t.pendingLanes,o===0&&(jr=null),iE(n.stateNode),Vn(t,Wt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ac)throw Ac=!1,t=Bd,Bd=null,t;return bc&1&&t.tag!==0&&Vo(),o=t.pendingLanes,o&1?t===Hd?el++:(el=0,Hd=t):el=0,ss(),null}function Vo(){if(Or!==null){var t=tx(bc),e=vi.transition,n=Et;try{if(vi.transition=null,Et=16>t?16:t,Or===null)var i=!1;else{if(t=Or,Or=null,bc=0,_t&6)throw Error(_e(331));var r=_t;for(_t|=4,Ue=t.current;Ue!==null;){var o=Ue,a=o.child;if(Ue.flags&16){var u=o.deletions;if(u!==null){for(var c=0;c<u.length;c++){var h=u[c];for(Ue=h;Ue!==null;){var p=Ue;switch(p.tag){case 0:case 11:case 15:Qa(8,p,o)}var d=p.child;if(d!==null)d.return=p,Ue=d;else for(;Ue!==null;){p=Ue;var m=p.sibling,_=p.return;if(fy(p),p===h){Ue=null;break}if(m!==null){m.return=_,Ue=m;break}Ue=_}}}var x=o.alternate;if(x!==null){var S=x.child;if(S!==null){x.child=null;do{var y=S.sibling;S.sibling=null,S=y}while(S!==null)}}Ue=o}}if(o.subtreeFlags&2064&&a!==null)a.return=o,Ue=a;else e:for(;Ue!==null;){if(o=Ue,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Qa(9,o,o.return)}var g=o.sibling;if(g!==null){g.return=o.return,Ue=g;break e}Ue=o.return}}var w=t.current;for(Ue=w;Ue!==null;){a=Ue;var M=a.child;if(a.subtreeFlags&2064&&M!==null)M.return=a,Ue=M;else e:for(a=w;Ue!==null;){if(u=Ue,u.flags&2048)try{switch(u.tag){case 0:case 11:case 15:eh(9,u)}}catch(I){Vt(u,u.return,I)}if(u===a){Ue=null;break e}var T=u.sibling;if(T!==null){T.return=u.return,Ue=T;break e}Ue=u.return}}if(_t=r,ss(),Wi&&typeof Wi.onPostCommitFiberRoot=="function")try{Wi.onPostCommitFiberRoot(Xc,t)}catch{}i=!0}return i}finally{Et=n,vi.transition=e}}return!1}function h_(t,e,n){e=Ko(n,e),e=ty(t,e,1),t=Wr(t,e,1),e=Un(),t!==null&&(Pl(t,1,e),Vn(t,e))}function Vt(t,e,n){if(t.tag===3)h_(t,t,n);else for(;e!==null;){if(e.tag===3){h_(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(jr===null||!jr.has(i))){t=Ko(n,t),t=ny(e,t,1),e=Wr(e,t,1),t=Un(),e!==null&&(Pl(e,1,t),Vn(e,t));break}}e=e.return}}function Pw(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Un(),t.pingedLanes|=t.suspendedLanes&n,an===t&&(mn&n)===n&&(Qt===4||Qt===3&&(mn&130023424)===mn&&500>Wt()-Qp?Is(t,0):Kp|=n),Vn(t,e)}function My(t,e){e===0&&(t.mode&1?(e=ou,ou<<=1,!(ou&130023424)&&(ou=4194304)):e=1);var n=Un();t=gr(t,e),t!==null&&(Pl(t,e,n),Vn(t,n))}function Rw(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),My(t,n)}function Iw(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),My(t,n)}var Ey;Ey=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Hn.current)Bn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Bn=!1,xw(t,e,n);Bn=!!(t.flags&131072)}else Bn=!1,Ut&&e.flags&1048576&&bx(e,vc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Qu(t,e),t=e.pendingProps;var r=Zo(e,bn.current);Go(e,n),r=jp(null,e,i,t,r,n);var o=Xp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(i)?(o=!0,gc(e)):o=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Bp(e),r.updater=Jc,e.stateNode=r,r._reactInternals=e,Ld(e,i,t,n),e=Id(null,e,i,!0,o,n)):(e.tag=0,Ut&&o&&Np(e),In(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Qu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Dw(i),t=bi(i,t),r){case 0:e=Rd(null,e,i,t,n);break e;case 1:e=t_(null,e,i,t,n);break e;case 11:e=Jg(null,e,i,t,n);break e;case 14:e=e_(null,e,i,bi(i.type,t),n);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Rd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),t_(t,e,i,r,n);case 3:e:{if(oy(e),t===null)throw Error(_e(387));i=e.pendingProps,o=e.memoizedState,r=o.element,Nx(t,e),Sc(e,i,null,n);var a=e.memoizedState;if(i=a.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){r=Ko(Error(_e(423)),e),e=n_(t,e,i,n,r);break e}else if(i!==r){r=Ko(Error(_e(424)),e),e=n_(t,e,i,n,r);break e}else for($n=Vr(e.stateNode.containerInfo.firstChild),Kn=e,Ut=!0,Li=null,n=Rx(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if($o(),i===r){e=_r(t,e,n);break e}In(t,e,i,n)}e=e.child}return e;case 5:return Dx(e),t===null&&Ad(e),i=e.type,r=e.pendingProps,o=t!==null?t.memoizedProps:null,a=r.children,Sd(i,r)?a=null:o!==null&&Sd(i,o)&&(e.flags|=32),sy(t,e),In(t,e,a,n),e.child;case 6:return t===null&&Ad(e),null;case 13:return ay(t,e,n);case 4:return Hp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Yo(e,null,i,n):In(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Jg(t,e,i,r,n);case 7:return In(t,e,e.pendingProps,n),e.child;case 8:return In(t,e,e.pendingProps.children,n),e.child;case 12:return In(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,o=e.memoizedProps,a=r.value,Pt(xc,i._currentValue),i._currentValue=a,o!==null)if(Di(o.value,a)){if(o.children===r.children&&!Hn.current){e=_r(t,e,n);break e}}else for(o=e.child,o!==null&&(o.return=e);o!==null;){var u=o.dependencies;if(u!==null){a=o.child;for(var c=u.firstContext;c!==null;){if(c.context===i){if(o.tag===1){c=fr(-1,n&-n),c.tag=2;var h=o.updateQueue;if(h!==null){h=h.shared;var p=h.pending;p===null?c.next=c:(c.next=p.next,p.next=c),h.pending=c}}o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),bd(o.return,n,e),u.lanes|=n;break}c=c.next}}else if(o.tag===10)a=o.type===e.type?null:o.child;else if(o.tag===18){if(a=o.return,a===null)throw Error(_e(341));a.lanes|=n,u=a.alternate,u!==null&&(u.lanes|=n),bd(a,n,e),a=o.sibling}else a=o.child;if(a!==null)a.return=o;else for(a=o;a!==null;){if(a===e){a=null;break}if(o=a.sibling,o!==null){o.return=a.return,a=o;break}a=a.return}o=a}In(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Go(e,n),r=xi(r),i=i(r),e.flags|=1,In(t,e,i,n),e.child;case 14:return i=e.type,r=bi(i,e.pendingProps),r=bi(i.type,r),e_(t,e,i,r,n);case 15:return iy(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Qu(t,e),e.tag=1,Gn(i)?(t=!0,gc(e)):t=!1,Go(e,n),ey(e,i,r),Ld(e,i,r,n),Id(null,e,i,!0,t,n);case 19:return ly(t,e,n);case 22:return ry(t,e,n)}throw Error(_e(156,e.tag))};function wy(t,e){return K0(t,e)}function Nw(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _i(t,e,n,i){return new Nw(t,e,n,i)}function nm(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Dw(t){if(typeof t=="function")return nm(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Sp)return 11;if(t===Mp)return 14}return 2}function Zr(t,e){var n=t.alternate;return n===null?(n=_i(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function tc(t,e,n,i,r,o){var a=2;if(i=t,typeof t=="function")nm(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case So:return Ns(n.children,r,o,e);case yp:a=8,r|=8;break;case Jf:return t=_i(12,n,e,r|2),t.elementType=Jf,t.lanes=o,t;case ed:return t=_i(13,n,e,r),t.elementType=ed,t.lanes=o,t;case td:return t=_i(19,n,e,r),t.elementType=td,t.lanes=o,t;case D0:return nh(n,r,o,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case I0:a=10;break e;case N0:a=9;break e;case Sp:a=11;break e;case Mp:a=14;break e;case Rr:a=16,i=null;break e}throw Error(_e(130,t==null?t:typeof t,""))}return e=_i(a,n,e,r),e.elementType=t,e.type=i,e.lanes=o,e}function Ns(t,e,n,i){return t=_i(7,t,i,e),t.lanes=n,t}function nh(t,e,n,i){return t=_i(22,t,i,e),t.elementType=D0,t.lanes=n,t.stateNode={isHidden:!1},t}function of(t,e,n){return t=_i(6,t,null,e),t.lanes=n,t}function af(t,e,n){return e=_i(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Uw(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Bh(0),this.expirationTimes=Bh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function im(t,e,n,i,r,o,a,u,c){return t=new Uw(t,e,n,u,c),e===1?(e=1,o===!0&&(e|=8)):e=0,o=_i(3,null,null,e),t.current=o,o.stateNode=t,o.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Bp(o),t}function Ow(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:yo,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Ty(t){if(!t)return es;t=t._reactInternals;e:{if(js(t)!==t||t.tag!==1)throw Error(_e(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(t.tag===1){var n=t.type;if(Gn(n))return Tx(t,n,e)}return e}function Ay(t,e,n,i,r,o,a,u,c){return t=im(n,i,!0,t,r,o,a,u,c),t.context=Ty(null),n=t.current,i=Un(),r=Xr(n),o=fr(i,r),o.callback=e??null,Wr(n,o,r),t.current.lanes=r,Pl(t,r,i),Vn(t,i),t}function ih(t,e,n,i){var r=e.current,o=Un(),a=Xr(r);return n=Ty(n),e.context===null?e.context=n:e.pendingContext=n,e=fr(o,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Wr(r,e,a),t!==null&&(Ni(t,r,a,o),Yu(t,r,a)),a}function Lc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function f_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function rm(t,e){f_(t,e),(t=t.alternate)&&f_(t,e)}function Fw(){return null}var by=typeof reportError=="function"?reportError:function(t){console.error(t)};function sm(t){this._internalRoot=t}rh.prototype.render=sm.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(_e(409));ih(t,e,null,null)};rh.prototype.unmount=sm.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Hs(function(){ih(null,t,null,null)}),e[mr]=null}};function rh(t){this._internalRoot=t}rh.prototype.unstable_scheduleHydration=function(t){if(t){var e=rx();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Nr.length&&e!==0&&e<Nr[n].priority;n++);Nr.splice(n,0,t),n===0&&ox(t)}};function om(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function sh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function d_(){}function kw(t,e,n,i,r){if(r){if(typeof i=="function"){var o=i;i=function(){var h=Lc(a);o.call(h)}}var a=Ay(e,i,t,0,null,!1,!1,"",d_);return t._reactRootContainer=a,t[mr]=a.current,fl(t.nodeType===8?t.parentNode:t),Hs(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var u=i;i=function(){var h=Lc(c);u.call(h)}}var c=im(t,0,!1,null,null,!1,!1,"",d_);return t._reactRootContainer=c,t[mr]=c.current,fl(t.nodeType===8?t.parentNode:t),Hs(function(){ih(e,c,n,i)}),c}function oh(t,e,n,i,r){var o=n._reactRootContainer;if(o){var a=o;if(typeof r=="function"){var u=r;r=function(){var c=Lc(a);u.call(c)}}ih(e,a,t,r)}else a=kw(n,e,t,r,i);return Lc(a)}nx=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ga(e.pendingLanes);n!==0&&(Tp(e,n|1),Vn(e,Wt()),!(_t&6)&&(Qo=Wt()+500,ss()))}break;case 13:Hs(function(){var i=gr(t,1);if(i!==null){var r=Un();Ni(i,t,1,r)}}),rm(t,1)}};Ap=function(t){if(t.tag===13){var e=gr(t,134217728);if(e!==null){var n=Un();Ni(e,t,134217728,n)}rm(t,134217728)}};ix=function(t){if(t.tag===13){var e=Xr(t),n=gr(t,e);if(n!==null){var i=Un();Ni(n,t,e,i)}rm(t,e)}};rx=function(){return Et};sx=function(t,e){var n=Et;try{return Et=t,e()}finally{Et=n}};hd=function(t,e,n){switch(e){case"input":if(rd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=qc(i);if(!r)throw Error(_e(90));O0(i),rd(i,r)}}}break;case"textarea":k0(t,n);break;case"select":e=n.value,e!=null&&ko(t,!!n.multiple,e,!1)}};j0=Jp;X0=Hs;var zw={usingClientEntryPoint:!1,Events:[Il,To,qc,V0,W0,Jp]},Na={findFiberByHostInstance:Ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Bw={bundleType:Na.bundleType,version:Na.version,rendererPackageName:Na.rendererPackageName,rendererConfig:Na.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Y0(t),t===null?null:t.stateNode},findFiberByHostInstance:Na.findFiberByHostInstance||Fw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _u=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_u.isDisabled&&_u.supportsFiber)try{Xc=_u.inject(Bw),Wi=_u}catch{}}ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zw;ei.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!om(e))throw Error(_e(200));return Ow(t,e,null,n)};ei.createRoot=function(t,e){if(!om(t))throw Error(_e(299));var n=!1,i="",r=by;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=im(t,1,!1,null,null,n,!1,i,r),t[mr]=e.current,fl(t.nodeType===8?t.parentNode:t),new sm(e)};ei.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(_e(188)):(t=Object.keys(t).join(","),Error(_e(268,t)));return t=Y0(e),t=t===null?null:t.stateNode,t};ei.flushSync=function(t){return Hs(t)};ei.hydrate=function(t,e,n){if(!sh(e))throw Error(_e(200));return oh(null,t,e,!0,n)};ei.hydrateRoot=function(t,e,n){if(!om(t))throw Error(_e(405));var i=n!=null&&n.hydratedSources||null,r=!1,o="",a=by;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=Ay(e,null,t,1,n??null,r,!1,o,a),t[mr]=e.current,fl(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new rh(e)};ei.render=function(t,e,n){if(!sh(e))throw Error(_e(200));return oh(null,t,e,!1,n)};ei.unmountComponentAtNode=function(t){if(!sh(t))throw Error(_e(40));return t._reactRootContainer?(Hs(function(){oh(null,null,t,!1,function(){t._reactRootContainer=null,t[mr]=null})}),!0):!1};ei.unstable_batchedUpdates=Jp;ei.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!sh(n))throw Error(_e(200));if(t==null||t._reactInternals===void 0)throw Error(_e(38));return oh(t,e,n,!1,i)};ei.version="18.3.1-next-f1338f8080-20240426";function Cy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Cy)}catch(t){console.error(t)}}Cy(),C0.exports=ei;var Hw=C0.exports,p_=Hw;Kf.createRoot=p_.createRoot,Kf.hydrateRoot=p_.hydrateRoot;const Gw={},m_=t=>{let e;const n=new Set,i=(p,d)=>{const m=typeof p=="function"?p(e):p;if(!Object.is(m,e)){const _=e;e=d??(typeof m!="object"||m===null)?m:Object.assign({},e,m),n.forEach(x=>x(e,_))}},r=()=>e,c={setState:i,getState:r,getInitialState:()=>h,subscribe:p=>(n.add(p),()=>n.delete(p)),destroy:()=>{(Gw?"production":void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},h=e=t(i,r,c);return c},Vw=t=>t?m_(t):m_;var Ly={exports:{}},Py={},Ry={exports:{}},Iy={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jo=lt;function Ww(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var jw=typeof Object.is=="function"?Object.is:Ww,Xw=Jo.useState,Zw=Jo.useEffect,$w=Jo.useLayoutEffect,Yw=Jo.useDebugValue;function qw(t,e){var n=e(),i=Xw({inst:{value:n,getSnapshot:e}}),r=i[0].inst,o=i[1];return $w(function(){r.value=n,r.getSnapshot=e,lf(r)&&o({inst:r})},[t,n,e]),Zw(function(){return lf(r)&&o({inst:r}),t(function(){lf(r)&&o({inst:r})})},[t]),Yw(n),n}function lf(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!jw(t,n)}catch{return!0}}function Kw(t,e){return e()}var Qw=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Kw:qw;Iy.useSyncExternalStore=Jo.useSyncExternalStore!==void 0?Jo.useSyncExternalStore:Qw;Ry.exports=Iy;var Jw=Ry.exports;/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ah=lt,eT=Jw;function tT(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var nT=typeof Object.is=="function"?Object.is:tT,iT=eT.useSyncExternalStore,rT=ah.useRef,sT=ah.useEffect,oT=ah.useMemo,aT=ah.useDebugValue;Py.useSyncExternalStoreWithSelector=function(t,e,n,i,r){var o=rT(null);if(o.current===null){var a={hasValue:!1,value:null};o.current=a}else a=o.current;o=oT(function(){function c(_){if(!h){if(h=!0,p=_,_=i(_),r!==void 0&&a.hasValue){var x=a.value;if(r(x,_))return d=x}return d=_}if(x=d,nT(p,_))return x;var S=i(_);return r!==void 0&&r(x,S)?(p=_,x):(p=_,d=S)}var h=!1,p,d,m=n===void 0?null:n;return[function(){return c(e())},m===null?void 0:function(){return c(m())}]},[e,n,i,r]);var u=iT(t,o[0],o[1]);return sT(function(){a.hasValue=!0,a.value=u},[u]),aT(u),u};Ly.exports=Py;var lT=Ly.exports;const uT=hp(lT),Ny={},{useDebugValue:cT}=gp,{useSyncExternalStoreWithSelector:hT}=uT;let g_=!1;const fT=t=>t;function dT(t,e=fT,n){(Ny?"production":void 0)!=="production"&&n&&!g_&&(console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"),g_=!0);const i=hT(t.subscribe,t.getState,t.getServerState||t.getInitialState,e,n);return cT(i),i}const __=t=>{(Ny?"production":void 0)!=="production"&&typeof t!="function"&&console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");const e=typeof t=="function"?Vw(t):t,n=(i,r)=>dT(e,i,r);return Object.assign(n,e),n},pT=t=>t?__(t):__,Wd={ANY:[150,1e4],XS:[150,600],S:[600,1200],M:[1200,2500],L:[2500,4e3],XL:[4e3,1e4]};function v_(t){return t=Math.max(0,Math.min(100,t)),t<=20?Math.round(150+t/20*450):t<=40?Math.round(600+(t-20)/20*600):t<=60?Math.round(1200+(t-40)/20*1300):t<=80?Math.round(2500+(t-60)/20*1500):Math.round(4e3+(t-80)/20*6e3)}function x_(t){return t=Math.max(150,Math.min(1e4,t)),t<=600?0+(t-150)/450*20:t<=1200?20+(t-600)/600*20:t<=2500?40+(t-1200)/1300*20:t<=4e3?60+(t-2500)/1500*20:80+(t-4e3)/6e3*20}const vu={city:"ALL",activeTier:"ANY",minArea:150,maxArea:1e4,minHeight:10,maxHeight:300};function wr(t,e){if(!Array.isArray(t))return[];const n=e.city==="ALL"&&e.activeTier==="ANY"&&e.minArea===150&&e.maxArea===1e4&&e.minHeight===10&&e.maxHeight===300;return t.filter(i=>{if(i.is_client_only&&n)return!0;if(e.city!=="ALL"&&!(i.city_code===e.city))return!1;const r=i.site_area_m2||0;if(e.activeTier==="XL"){if(r<4e3)return!1}else if(e.activeTier&&e.activeTier!=="ANY"){const a=Wd[e.activeTier];if(a&&(r<a[0]||r>a[1]))return!1}else if(e.minArea!==void 0&&r<e.minArea||e.maxArea!==void 0&&e.maxArea<1e4&&r>e.maxArea)return!1;const o=i.avg_height_m||0;return!(e.minHeight!==void 0&&o<e.minHeight||e.maxHeight!==void 0&&o>e.maxHeight)})}const St=pT((t,e)=>({allSites:[],filteredSites:[],activeSiteIndex:0,viewMode:"axonometric",filters:{...vu},customModalOpen:!1,setCustomModalOpen:n=>t({customModalOpen:n}),mobileFiltersOpen:!1,setMobileFiltersOpen:n=>t({mobileFiltersOpen:n}),urlLoadingMessage:"",setUrlLoadingMessage:n=>t({urlLoadingMessage:n}),setDataset:n=>{t(i=>{const r=wr(n,i.filters);return{allSites:n,filteredSites:r,activeSiteIndex:Math.min(i.activeSiteIndex,Math.max(0,r.length-1))}})},selectSiteById:n=>{if(!n)return!1;const i=e();if(!i.allSites.some(h=>h.site_id===n))return!1;const o=i.filteredSites.findIndex(h=>h.site_id===n);if(o!==-1)return t({activeSiteIndex:o}),!0;const a={...vu},u=wr(i.allSites,a),c=u.findIndex(h=>h.site_id===n);return t({filters:a,filteredSites:u,activeSiteIndex:c!==-1?c:0}),!0},addCustomSite:n=>{const i={...n,render_html:n.render_html||`sites/${n.site_id}.html`};t(r=>{const a=r.allSites.some(p=>p.site_id===n.site_id)?r.allSites.map(p=>p.site_id===n.site_id?i:p):[i,...r.allSites],u={...vu},c=wr(a,u),h=c.findIndex(p=>p.site_id===n.site_id);return{allSites:a,filters:u,filteredSites:c,activeSiteIndex:h!==-1?h:0}})},deleteCustomSite:async n=>{var r;const i=e().allSites.find(o=>o.site_id===n);if((r=i==null?void 0:i.render_html)!=null&&r.startsWith("blob:"))try{URL.revokeObjectURL(i.render_html)}catch{}t(o=>{const a=o.allSites.filter(c=>c.site_id!==n),u=wr(a,o.filters);return{allSites:a,filteredSites:u,activeSiteIndex:Math.min(o.activeSiteIndex,Math.max(0,u.length-1))}})},setFilter:(n,i)=>{t(r=>{const o={...r.filters,[n]:i};if(n==="minArea"||n==="maxArea"){const h=o.minArea,p=o.maxArea;let d=null;for(const[m,[_,x]]of Object.entries(Wd))if(h===_&&p===x){d=m;break}o.activeTier=d}const a=r.filteredSites[r.activeSiteIndex],u=wr(r.allSites,o);let c=0;if(a){const h=u.findIndex(p=>p.site_id===a.site_id);h!==-1&&(c=h)}return{filters:o,filteredSites:u,activeSiteIndex:c}})},selectTier:n=>{const i=Wd[n];i&&t(r=>{const o={...r.filters,activeTier:n,minArea:i[0],maxArea:i[1]},a=r.filteredSites[r.activeSiteIndex],u=wr(r.allSites,o);let c=0;if(a){const h=u.findIndex(p=>p.site_id===a.site_id);h!==-1&&(c=h)}return{filters:o,filteredSites:u,activeSiteIndex:c}})},resetFilters:()=>{t(n=>{const i={...vu},r=n.filteredSites[n.activeSiteIndex],o=wr(n.allSites,i);let a=0;if(r){const u=o.findIndex(c=>c.site_id===r.site_id);u!==-1&&(a=u)}return{filters:i,filteredSites:o,activeSiteIndex:a}})},applyFilters:()=>{t(n=>{const i=n.filteredSites[n.activeSiteIndex],r=wr(n.allSites,n.filters);let o=0;if(i){const a=r.findIndex(u=>u.site_id===i.site_id);a!==-1&&(o=a)}return{filteredSites:r,activeSiteIndex:o}})},navigateCarousel:n=>{const{filteredSites:i,activeSiteIndex:r}=e();if(i.length===0)return;const o=(r+n+i.length)%i.length;t({activeSiteIndex:o})},setActiveSiteIndex:n=>{const{filteredSites:i}=e();n>=0&&n<i.length&&t({activeSiteIndex:n})},pickRandomSite:()=>{const{filteredSites:n,activeSiteIndex:i}=e();if(n.length<=1)return;let r=Math.floor(Math.random()*(n.length-1));r>=i&&(r+=1),t({activeSiteIndex:r})},setViewMode:n=>t({viewMode:n})})),mT=()=>{const t=St(r=>r.filteredSites),e=St(r=>r.activeSiteIndex),n=t[e],i=n?n.render_html?/^(blob:|https?:|data:)/.test(n.render_html)?n.render_html:`.${n.render_html.startsWith("/")?"":"/"}${n.render_html}`:`./sites/${n.site_id}.html`:null;return!n||!i?X.jsx("div",{id:"canvas-container",className:"empty-scene",children:X.jsx("div",{className:"empty-msg",children:"No sites match the selected filters"})}):X.jsx("div",{id:"canvas-container",style:{width:"100vw",height:"100vh",position:"fixed",top:0,left:0,zIndex:0,background:"#f8fafc"},children:X.jsx("iframe",{src:i,title:n.site_id,style:{width:"100%",height:"100%",border:"none",display:"block"}},n.site_id)})};/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const am="162",gT=0,y_=1,_T=2,Dy=1,vT=2,ir=3,ts=0,Wn=1,Gi=2,$r=0,Wo=1,S_=2,M_=3,E_=4,xT=5,bs=100,yT=101,ST=102,w_=103,T_=104,MT=200,ET=201,wT=202,TT=203,jd=204,Xd=205,AT=206,bT=207,CT=208,LT=209,PT=210,RT=211,IT=212,NT=213,DT=214,UT=0,OT=1,FT=2,Pc=3,kT=4,zT=5,BT=6,HT=7,Uy=0,GT=1,VT=2,Yr=0,WT=1,jT=2,XT=3,ZT=4,$T=5,YT=6,qT=7,Oy=300,ea=301,ta=302,Zd=303,$d=304,lh=306,Rc=1e3,mi=1001,Ic=1002,wn=1003,Yd=1004,vo=1005,Nn=1006,nc=1007,Fr=1008,qr=1009,KT=1010,QT=1011,lm=1012,Fy=1013,kr=1014,ar=1015,Sl=1016,ky=1017,zy=1018,Ds=1020,JT=1021,gi=1023,e1=1024,t1=1025,Us=1026,na=1027,n1=1028,By=1029,i1=1030,Hy=1031,Gy=1033,uf=33776,cf=33777,hf=33778,ff=33779,A_=35840,b_=35841,C_=35842,L_=35843,Vy=36196,P_=37492,R_=37496,I_=37808,N_=37809,D_=37810,U_=37811,O_=37812,F_=37813,k_=37814,z_=37815,B_=37816,H_=37817,G_=37818,V_=37819,W_=37820,j_=37821,df=36492,X_=36494,Z_=36495,r1=36283,$_=36284,Y_=36285,q_=36286,s1=2300,o1=2301,a1=3200,l1=3201,Wy=0,u1=1,lr="",ci="srgb",os="srgb-linear",um="display-p3",uh="display-p3-linear",Nc="linear",It="srgb",Dc="rec709",Uc="p3",Js=7680,K_=519,c1=512,h1=513,f1=514,jy=515,d1=516,p1=517,m1=518,g1=519,Q_=35044,J_="300 es",qd=1035,hr=2e3,Oc=2001;class la{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ev=1234567;const tl=Math.PI/180,Ml=180/Math.PI;function ua(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function Dn(t,e,n){return Math.max(e,Math.min(n,t))}function cm(t,e){return(t%e+e)%e}function _1(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function v1(t,e,n){return t!==e?(n-t)/(e-t):0}function nl(t,e,n){return(1-n)*t+n*e}function x1(t,e,n,i){return nl(t,e,1-Math.exp(-n*i))}function y1(t,e=1){return e-Math.abs(cm(t,e*2)-e)}function S1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function M1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function E1(t,e){return t+Math.floor(Math.random()*(e-t+1))}function w1(t,e){return t+Math.random()*(e-t)}function T1(t){return t*(.5-Math.random())}function A1(t){t!==void 0&&(ev=t);let e=ev+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b1(t){return t*tl}function C1(t){return t*Ml}function Kd(t){return(t&t-1)===0&&t!==0}function L1(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Fc(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function P1(t,e,n,i,r){const o=Math.cos,a=Math.sin,u=o(n/2),c=a(n/2),h=o((e+i)/2),p=a((e+i)/2),d=o((e-i)/2),m=a((e-i)/2),_=o((i-e)/2),x=a((i-e)/2);switch(r){case"XYX":t.set(u*p,c*d,c*m,u*h);break;case"YZY":t.set(c*m,u*p,c*d,u*h);break;case"ZXZ":t.set(c*d,c*m,u*p,u*h);break;case"XZX":t.set(u*p,c*x,c*_,u*h);break;case"YXY":t.set(c*_,u*p,c*x,u*h);break;case"ZYZ":t.set(c*x,c*_,u*p,u*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Pn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const Qd={DEG2RAD:tl,RAD2DEG:Ml,generateUUID:ua,clamp:Dn,euclideanModulo:cm,mapLinear:_1,inverseLerp:v1,lerp:nl,damp:x1,pingpong:y1,smoothstep:S1,smootherstep:M1,randInt:E1,randFloat:w1,randFloatSpread:T1,seededRandom:A1,degToRad:b1,radToDeg:C1,isPowerOfTwo:Kd,ceilPowerOfTwo:L1,floorPowerOfTwo:Fc,setQuaternionFromProperEuler:P1,normalize:Pn,denormalize:xo};class gt{constructor(e=0,n=0){gt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*r+e.x,this.y=o*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class at{constructor(e,n,i,r,o,a,u,c,h){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,a,u,c,h)}set(e,n,i,r,o,a,u,c,h){const p=this.elements;return p[0]=e,p[1]=r,p[2]=u,p[3]=n,p[4]=o,p[5]=c,p[6]=i,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,a=i[0],u=i[3],c=i[6],h=i[1],p=i[4],d=i[7],m=i[2],_=i[5],x=i[8],S=r[0],y=r[3],g=r[6],w=r[1],M=r[4],T=r[7],I=r[2],N=r[5],P=r[8];return o[0]=a*S+u*w+c*I,o[3]=a*y+u*M+c*N,o[6]=a*g+u*T+c*P,o[1]=h*S+p*w+d*I,o[4]=h*y+p*M+d*N,o[7]=h*g+p*T+d*P,o[2]=m*S+_*w+x*I,o[5]=m*y+_*M+x*N,o[8]=m*g+_*T+x*P,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],a=e[4],u=e[5],c=e[6],h=e[7],p=e[8];return n*a*p-n*u*h-i*o*p+i*u*c+r*o*h-r*a*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],a=e[4],u=e[5],c=e[6],h=e[7],p=e[8],d=p*a-u*h,m=u*c-p*o,_=h*o-a*c,x=n*d+i*m+r*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/x;return e[0]=d*S,e[1]=(r*h-p*i)*S,e[2]=(u*i-r*a)*S,e[3]=m*S,e[4]=(p*n-r*c)*S,e[5]=(r*o-u*n)*S,e[6]=_*S,e[7]=(i*c-h*n)*S,e[8]=(a*n-i*o)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,o,a,u){const c=Math.cos(o),h=Math.sin(o);return this.set(i*c,i*h,-i*(c*a+h*u)+a+e,-r*h,r*c,-r*(-h*a+c*u)+u+n,0,0,1),this}scale(e,n){return this.premultiply(pf.makeScale(e,n)),this}rotate(e){return this.premultiply(pf.makeRotation(-e)),this}translate(e,n){return this.premultiply(pf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pf=new at;function Xy(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function kc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function R1(){const t=kc("canvas");return t.style.display="block",t}const tv={};function I1(t){t in tv||(tv[t]=!0,console.warn(t))}const nv=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),iv=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xu={[os]:{transfer:Nc,primaries:Dc,toReference:t=>t,fromReference:t=>t},[ci]:{transfer:It,primaries:Dc,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[uh]:{transfer:Nc,primaries:Uc,toReference:t=>t.applyMatrix3(iv),fromReference:t=>t.applyMatrix3(nv)},[um]:{transfer:It,primaries:Uc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(iv),fromReference:t=>t.applyMatrix3(nv).convertLinearToSRGB()}},N1=new Set([os,uh]),At={enabled:!0,_workingColorSpace:os,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!N1.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=xu[e].toReference,r=xu[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return xu[t].primaries},getTransfer:function(t){return t===lr?Nc:xu[t].transfer}};function jo(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function mf(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let eo;class Zy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{eo===void 0&&(eo=kc("canvas")),eo.width=e.width,eo.height=e.height;const i=eo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=eo}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=kc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=jo(o[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(jo(n[i]/255)*255):n[i]=jo(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let D1=0;class hm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=ua(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,u=r.length;a<u;a++)r[a].isDataTexture?o.push(gf(r[a].image)):o.push(gf(r[a]))}else o=gf(r);i.url=o}return n||(e.images[this.uuid]=i),i}}function gf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Zy.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let U1=0;class An extends la{constructor(e=An.DEFAULT_IMAGE,n=An.DEFAULT_MAPPING,i=mi,r=mi,o=Nn,a=Fr,u=gi,c=qr,h=An.DEFAULT_ANISOTROPY,p=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=ua(),this.name="",this.source=new hm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rc:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rc:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Oy;An.DEFAULT_ANISOTROPY=1;class pn{constructor(e=0,n=0,i=0,r=1){pn.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,o;const c=e.elements,h=c[0],p=c[4],d=c[8],m=c[1],_=c[5],x=c[9],S=c[2],y=c[6],g=c[10];if(Math.abs(p-m)<.01&&Math.abs(d-S)<.01&&Math.abs(x-y)<.01){if(Math.abs(p+m)<.1&&Math.abs(d+S)<.1&&Math.abs(x+y)<.1&&Math.abs(h+_+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(h+1)/2,T=(_+1)/2,I=(g+1)/2,N=(p+m)/4,P=(d+S)/4,F=(x+y)/4;return M>T&&M>I?M<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(M),r=N/i,o=P/i):T>I?T<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(T),i=N/r,o=F/r):I<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(I),i=P/o,r=F/o),this.set(i,r,o,n),this}let w=Math.sqrt((y-x)*(y-x)+(d-S)*(d-S)+(m-p)*(m-p));return Math.abs(w)<.001&&(w=1),this.x=(y-x)/w,this.y=(d-S)/w,this.z=(m-p)/w,this.w=Math.acos((h+_+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class O1 extends la{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new pn(0,0,e,n),this.scissorTest=!1,this.viewport=new pn(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);const o=new An(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let u=0;u<a;u++)this.textures[u]=o.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new hm(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gs extends O1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class $y extends An{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class F1 extends An{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ca{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,o,a,u){let c=i[r+0],h=i[r+1],p=i[r+2],d=i[r+3];const m=o[a+0],_=o[a+1],x=o[a+2],S=o[a+3];if(u===0){e[n+0]=c,e[n+1]=h,e[n+2]=p,e[n+3]=d;return}if(u===1){e[n+0]=m,e[n+1]=_,e[n+2]=x,e[n+3]=S;return}if(d!==S||c!==m||h!==_||p!==x){let y=1-u;const g=c*m+h*_+p*x+d*S,w=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const I=Math.sqrt(M),N=Math.atan2(I,g*w);y=Math.sin(y*N)/I,u=Math.sin(u*N)/I}const T=u*w;if(c=c*y+m*T,h=h*y+_*T,p=p*y+x*T,d=d*y+S*T,y===1-u){const I=1/Math.sqrt(c*c+h*h+p*p+d*d);c*=I,h*=I,p*=I,d*=I}}e[n]=c,e[n+1]=h,e[n+2]=p,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,o,a){const u=i[r],c=i[r+1],h=i[r+2],p=i[r+3],d=o[a],m=o[a+1],_=o[a+2],x=o[a+3];return e[n]=u*x+p*d+c*_-h*m,e[n+1]=c*x+p*m+h*d-u*_,e[n+2]=h*x+p*_+u*m-c*d,e[n+3]=p*x-u*d-c*m-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,o=e._z,a=e._order,u=Math.cos,c=Math.sin,h=u(i/2),p=u(r/2),d=u(o/2),m=c(i/2),_=c(r/2),x=c(o/2);switch(a){case"XYZ":this._x=m*p*d+h*_*x,this._y=h*_*d-m*p*x,this._z=h*p*x+m*_*d,this._w=h*p*d-m*_*x;break;case"YXZ":this._x=m*p*d+h*_*x,this._y=h*_*d-m*p*x,this._z=h*p*x-m*_*d,this._w=h*p*d+m*_*x;break;case"ZXY":this._x=m*p*d-h*_*x,this._y=h*_*d+m*p*x,this._z=h*p*x+m*_*d,this._w=h*p*d-m*_*x;break;case"ZYX":this._x=m*p*d-h*_*x,this._y=h*_*d+m*p*x,this._z=h*p*x-m*_*d,this._w=h*p*d+m*_*x;break;case"YZX":this._x=m*p*d+h*_*x,this._y=h*_*d+m*p*x,this._z=h*p*x-m*_*d,this._w=h*p*d-m*_*x;break;case"XZY":this._x=m*p*d-h*_*x,this._y=h*_*d-m*p*x,this._z=h*p*x+m*_*d,this._w=h*p*d+m*_*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],o=n[8],a=n[1],u=n[5],c=n[9],h=n[2],p=n[6],d=n[10],m=i+u+d;if(m>0){const _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(p-c)*_,this._y=(o-h)*_,this._z=(a-r)*_}else if(i>u&&i>d){const _=2*Math.sqrt(1+i-u-d);this._w=(p-c)/_,this._x=.25*_,this._y=(r+a)/_,this._z=(o+h)/_}else if(u>d){const _=2*Math.sqrt(1+u-i-d);this._w=(o-h)/_,this._x=(r+a)/_,this._y=.25*_,this._z=(c+p)/_}else{const _=2*Math.sqrt(1+d-i-u);this._w=(a-r)/_,this._x=(o+h)/_,this._y=(c+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,o=e._z,a=e._w,u=n._x,c=n._y,h=n._z,p=n._w;return this._x=i*p+a*u+r*h-o*c,this._y=r*p+a*c+o*u-i*h,this._z=o*p+a*h+i*c-r*u,this._w=a*p-i*u-r*c-o*h,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,a=this._w;let u=a*e._w+i*e._x+r*e._y+o*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=a,this._x=i,this._y=r,this._z=o,this;const c=1-u*u;if(c<=Number.EPSILON){const _=1-n;return this._w=_*a+n*this._w,this._x=_*i+n*this._x,this._y=_*r+n*this._y,this._z=_*o+n*this._z,this.normalize(),this}const h=Math.sqrt(c),p=Math.atan2(h,u),d=Math.sin((1-n)*p)/h,m=Math.sin(n*p)/h;return this._w=a*d+this._w*m,this._x=i*d+this._x*m,this._y=r*d+this._y*m,this._z=o*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(n),o*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{constructor(e=0,n=0,i=0){te.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(rv.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(rv.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=e.elements,a=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,o=e.x,a=e.y,u=e.z,c=e.w,h=2*(a*r-u*i),p=2*(u*n-o*r),d=2*(o*i-a*n);return this.x=n+c*h+a*d-u*p,this.y=i+c*p+u*h-o*d,this.z=r+c*d+o*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,o=e.z,a=n.x,u=n.y,c=n.z;return this.x=r*c-o*u,this.y=o*a-i*c,this.z=i*u-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _f.copy(this).projectOnVector(e),this.sub(_f)}reflect(e){return this.sub(_f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _f=new te,rv=new ca;class Dl{constructor(e=new te(1/0,1/0,1/0),n=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(wi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(wi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=wi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(n===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,u=o.count;a<u;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(o,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yu.copy(i.boundingBox)),yu.applyMatrix4(e.matrixWorld),this.union(yu)}const r=e.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),Su.subVectors(this.max,Da),to.subVectors(e.a,Da),no.subVectors(e.b,Da),io.subVectors(e.c,Da),Tr.subVectors(no,to),Ar.subVectors(io,no),_s.subVectors(to,io);let n=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-_s.z,_s.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,_s.z,0,-_s.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-_s.y,_s.x,0];return!vf(n,to,no,io,Su)||(n=[1,0,0,0,1,0,0,0,1],!vf(n,to,no,io,Su))?!1:(Mu.crossVectors(Tr,Ar),n=[Mu.x,Mu.y,Mu.z],vf(n,to,no,io,Su))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Qi=[new te,new te,new te,new te,new te,new te,new te,new te],wi=new te,yu=new Dl,to=new te,no=new te,io=new te,Tr=new te,Ar=new te,_s=new te,Da=new te,Su=new te,Mu=new te,vs=new te;function vf(t,e,n,i,r){for(let o=0,a=t.length-3;o<=a;o+=3){vs.fromArray(t,o);const u=r.x*Math.abs(vs.x)+r.y*Math.abs(vs.y)+r.z*Math.abs(vs.z),c=e.dot(vs),h=n.dot(vs),p=i.dot(vs);if(Math.max(-Math.max(c,h,p),Math.min(c,h,p))>u)return!1}return!0}const k1=new Dl,Ua=new te,xf=new te;class fm{constructor(e=new te,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):k1.setFromPoints(e).getCenter(i);let r=0;for(let o=0,a=e.length;o<a;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);const n=Ua.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ua,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(xf)),this.expandByPoint(Ua.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ji=new te,yf=new te,Eu=new te,br=new te,Sf=new te,wu=new te,Mf=new te;class z1{constructor(e=new te,n=new te(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,n),Ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){yf.copy(e).add(n).multiplyScalar(.5),Eu.copy(n).sub(e).normalize(),br.copy(this.origin).sub(yf);const o=e.distanceTo(n)*.5,a=-this.direction.dot(Eu),u=br.dot(this.direction),c=-br.dot(Eu),h=br.lengthSq(),p=Math.abs(1-a*a);let d,m,_,x;if(p>0)if(d=a*c-u,m=a*u-c,x=o*p,d>=0)if(m>=-x)if(m<=x){const S=1/p;d*=S,m*=S,_=d*(d+a*m+2*u)+m*(a*d+m+2*c)+h}else m=o,d=Math.max(0,-(a*m+u)),_=-d*d+m*(m+2*c)+h;else m=-o,d=Math.max(0,-(a*m+u)),_=-d*d+m*(m+2*c)+h;else m<=-x?(d=Math.max(0,-(-a*o+u)),m=d>0?-o:Math.min(Math.max(-o,-c),o),_=-d*d+m*(m+2*c)+h):m<=x?(d=0,m=Math.min(Math.max(-o,-c),o),_=m*(m+2*c)+h):(d=Math.max(0,-(a*o+u)),m=d>0?o:Math.min(Math.max(-o,-c),o),_=-d*d+m*(m+2*c)+h);else m=a>0?-o:o,d=Math.max(0,-(a*m+u)),_=-d*d+m*(m+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(yf).addScaledVector(Eu,m),_}intersectSphere(e,n){Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,o=e.radius*e.radius;if(r>o)return null;const a=Math.sqrt(o-r),u=i-a,c=i+a;return c<0?null:u<0?this.at(c,n):this.at(u,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,o,a,u,c;const h=1/this.direction.x,p=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(i=(e.min.x-m.x)*h,r=(e.max.x-m.x)*h):(i=(e.max.x-m.x)*h,r=(e.min.x-m.x)*h),p>=0?(o=(e.min.y-m.y)*p,a=(e.max.y-m.y)*p):(o=(e.max.y-m.y)*p,a=(e.min.y-m.y)*p),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),d>=0?(u=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(u=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),i>c||u>r)||((u>i||i!==i)&&(i=u),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,n,i,r,o){Sf.subVectors(n,e),wu.subVectors(i,e),Mf.crossVectors(Sf,wu);let a=this.direction.dot(Mf),u;if(a>0){if(r)return null;u=1}else if(a<0)u=-1,a=-a;else return null;br.subVectors(this.origin,e);const c=u*this.direction.dot(wu.crossVectors(br,wu));if(c<0)return null;const h=u*this.direction.dot(Sf.cross(br));if(h<0||c+h>a)return null;const p=-u*br.dot(Mf);return p<0?null:this.at(p/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(e,n,i,r,o,a,u,c,h,p,d,m,_,x,S,y){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,a,u,c,h,p,d,m,_,x,S,y)}set(e,n,i,r,o,a,u,c,h,p,d,m,_,x,S,y){const g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=r,g[1]=o,g[5]=a,g[9]=u,g[13]=c,g[2]=h,g[6]=p,g[10]=d,g[14]=m,g[3]=_,g[7]=x,g[11]=S,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),o=1/ro.setFromMatrixColumn(e,1).length(),a=1/ro.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,o=e.z,a=Math.cos(i),u=Math.sin(i),c=Math.cos(r),h=Math.sin(r),p=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const m=a*p,_=a*d,x=u*p,S=u*d;n[0]=c*p,n[4]=-c*d,n[8]=h,n[1]=_+x*h,n[5]=m-S*h,n[9]=-u*c,n[2]=S-m*h,n[6]=x+_*h,n[10]=a*c}else if(e.order==="YXZ"){const m=c*p,_=c*d,x=h*p,S=h*d;n[0]=m+S*u,n[4]=x*u-_,n[8]=a*h,n[1]=a*d,n[5]=a*p,n[9]=-u,n[2]=_*u-x,n[6]=S+m*u,n[10]=a*c}else if(e.order==="ZXY"){const m=c*p,_=c*d,x=h*p,S=h*d;n[0]=m-S*u,n[4]=-a*d,n[8]=x+_*u,n[1]=_+x*u,n[5]=a*p,n[9]=S-m*u,n[2]=-a*h,n[6]=u,n[10]=a*c}else if(e.order==="ZYX"){const m=a*p,_=a*d,x=u*p,S=u*d;n[0]=c*p,n[4]=x*h-_,n[8]=m*h+S,n[1]=c*d,n[5]=S*h+m,n[9]=_*h-x,n[2]=-h,n[6]=u*c,n[10]=a*c}else if(e.order==="YZX"){const m=a*c,_=a*h,x=u*c,S=u*h;n[0]=c*p,n[4]=S-m*d,n[8]=x*d+_,n[1]=d,n[5]=a*p,n[9]=-u*p,n[2]=-h*p,n[6]=_*d+x,n[10]=m-S*d}else if(e.order==="XZY"){const m=a*c,_=a*h,x=u*c,S=u*h;n[0]=c*p,n[4]=-d,n[8]=h*p,n[1]=m*d+S,n[5]=a*p,n[9]=_*d-x,n[2]=x*d-_,n[6]=u*p,n[10]=S*d+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B1,e,H1)}lookAt(e,n,i){const r=this.elements;return jn.subVectors(e,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Cr.crossVectors(i,jn),Cr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Cr.crossVectors(i,jn)),Cr.normalize(),Tu.crossVectors(jn,Cr),r[0]=Cr.x,r[4]=Tu.x,r[8]=jn.x,r[1]=Cr.y,r[5]=Tu.y,r[9]=jn.y,r[2]=Cr.z,r[6]=Tu.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,a=i[0],u=i[4],c=i[8],h=i[12],p=i[1],d=i[5],m=i[9],_=i[13],x=i[2],S=i[6],y=i[10],g=i[14],w=i[3],M=i[7],T=i[11],I=i[15],N=r[0],P=r[4],F=r[8],K=r[12],A=r[1],U=r[5],le=r[9],ue=r[13],z=r[2],J=r[6],Z=r[10],se=r[14],O=r[3],$=r[7],H=r[11],ie=r[15];return o[0]=a*N+u*A+c*z+h*O,o[4]=a*P+u*U+c*J+h*$,o[8]=a*F+u*le+c*Z+h*H,o[12]=a*K+u*ue+c*se+h*ie,o[1]=p*N+d*A+m*z+_*O,o[5]=p*P+d*U+m*J+_*$,o[9]=p*F+d*le+m*Z+_*H,o[13]=p*K+d*ue+m*se+_*ie,o[2]=x*N+S*A+y*z+g*O,o[6]=x*P+S*U+y*J+g*$,o[10]=x*F+S*le+y*Z+g*H,o[14]=x*K+S*ue+y*se+g*ie,o[3]=w*N+M*A+T*z+I*O,o[7]=w*P+M*U+T*J+I*$,o[11]=w*F+M*le+T*Z+I*H,o[15]=w*K+M*ue+T*se+I*ie,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],o=e[12],a=e[1],u=e[5],c=e[9],h=e[13],p=e[2],d=e[6],m=e[10],_=e[14],x=e[3],S=e[7],y=e[11],g=e[15];return x*(+o*c*d-r*h*d-o*u*m+i*h*m+r*u*_-i*c*_)+S*(+n*c*_-n*h*m+o*a*m-r*a*_+r*h*p-o*c*p)+y*(+n*h*d-n*u*_-o*a*d+i*a*_+o*u*p-i*h*p)+g*(-r*u*p-n*c*d+n*u*m+r*a*d-i*a*m+i*c*p)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],a=e[4],u=e[5],c=e[6],h=e[7],p=e[8],d=e[9],m=e[10],_=e[11],x=e[12],S=e[13],y=e[14],g=e[15],w=d*y*h-S*m*h+S*c*_-u*y*_-d*c*g+u*m*g,M=x*m*h-p*y*h-x*c*_+a*y*_+p*c*g-a*m*g,T=p*S*h-x*d*h+x*u*_-a*S*_-p*u*g+a*d*g,I=x*d*c-p*S*c-x*u*m+a*S*m+p*u*y-a*d*y,N=n*w+i*M+r*T+o*I;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/N;return e[0]=w*P,e[1]=(S*m*o-d*y*o-S*r*_+i*y*_+d*r*g-i*m*g)*P,e[2]=(u*y*o-S*c*o+S*r*h-i*y*h-u*r*g+i*c*g)*P,e[3]=(d*c*o-u*m*o-d*r*h+i*m*h+u*r*_-i*c*_)*P,e[4]=M*P,e[5]=(p*y*o-x*m*o+x*r*_-n*y*_-p*r*g+n*m*g)*P,e[6]=(x*c*o-a*y*o-x*r*h+n*y*h+a*r*g-n*c*g)*P,e[7]=(a*m*o-p*c*o+p*r*h-n*m*h-a*r*_+n*c*_)*P,e[8]=T*P,e[9]=(x*d*o-p*S*o-x*i*_+n*S*_+p*i*g-n*d*g)*P,e[10]=(a*S*o-x*u*o+x*i*h-n*S*h-a*i*g+n*u*g)*P,e[11]=(p*u*o-a*d*o-p*i*h+n*d*h+a*i*_-n*u*_)*P,e[12]=I*P,e[13]=(p*S*r-x*d*r+x*i*m-n*S*m-p*i*y+n*d*y)*P,e[14]=(x*u*r-a*S*r-x*i*c+n*S*c+a*i*y-n*u*y)*P,e[15]=(a*d*r-p*u*r+p*i*c-n*d*c-a*i*m+n*u*m)*P,this}scale(e){const n=this.elements,i=e.x,r=e.y,o=e.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),o=1-i,a=e.x,u=e.y,c=e.z,h=o*a,p=o*u;return this.set(h*a+i,h*u-r*c,h*c+r*u,0,h*u+r*c,p*u+i,p*c-r*a,0,h*c-r*u,p*c+r*a,o*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,o,a){return this.set(1,i,o,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,o=n._x,a=n._y,u=n._z,c=n._w,h=o+o,p=a+a,d=u+u,m=o*h,_=o*p,x=o*d,S=a*p,y=a*d,g=u*d,w=c*h,M=c*p,T=c*d,I=i.x,N=i.y,P=i.z;return r[0]=(1-(S+g))*I,r[1]=(_+T)*I,r[2]=(x-M)*I,r[3]=0,r[4]=(_-T)*N,r[5]=(1-(m+g))*N,r[6]=(y+w)*N,r[7]=0,r[8]=(x+M)*P,r[9]=(y-w)*P,r[10]=(1-(m+S))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let o=ro.set(r[0],r[1],r[2]).length();const a=ro.set(r[4],r[5],r[6]).length(),u=ro.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],Ti.copy(this);const h=1/o,p=1/a,d=1/u;return Ti.elements[0]*=h,Ti.elements[1]*=h,Ti.elements[2]*=h,Ti.elements[4]*=p,Ti.elements[5]*=p,Ti.elements[6]*=p,Ti.elements[8]*=d,Ti.elements[9]*=d,Ti.elements[10]*=d,n.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=u,this}makePerspective(e,n,i,r,o,a,u=hr){const c=this.elements,h=2*o/(n-e),p=2*o/(i-r),d=(n+e)/(n-e),m=(i+r)/(i-r);let _,x;if(u===hr)_=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(u===Oc)_=-a/(a-o),x=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,o,a,u=hr){const c=this.elements,h=1/(n-e),p=1/(i-r),d=1/(a-o),m=(n+e)*h,_=(i+r)*p;let x,S;if(u===hr)x=(a+o)*d,S=-2*d;else if(u===Oc)x=o*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*p,c[9]=0,c[13]=-_,c[2]=0,c[6]=0,c[10]=S,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const ro=new te,Ti=new jt,B1=new te(0,0,0),H1=new te(1,1,1),Cr=new te,Tu=new te,jn=new te,sv=new jt,ov=new ca;class Xi{constructor(e=0,n=0,i=0,r=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,o=r[0],a=r[4],u=r[8],c=r[1],h=r[5],p=r[9],d=r[2],m=r[6],_=r[10];switch(n){case"XYZ":this._y=Math.asin(Dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,_),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,_),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Dn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(u,_));break;case"XZY":this._z=Math.asin(-Dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return sv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sv,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ov.setFromEuler(this),this.setFromQuaternion(ov,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class Yy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let G1=0;const av=new te,so=new ca,er=new jt,Au=new te,Oa=new te,V1=new te,W1=new ca,lv=new te(1,0,0),uv=new te(0,1,0),cv=new te(0,0,1),j1={type:"added"},X1={type:"removed"},Ef={type:"childadded",child:null},wf={type:"childremoved",child:null};class Qn extends la{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qn.DEFAULT_UP.clone();const e=new te,n=new Xi,i=new ca,r=new te(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new jt},normalMatrix:{value:new at}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Qn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return so.setFromAxisAngle(e,n),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,n){return so.setFromAxisAngle(e,n),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(lv,e)}rotateY(e){return this.rotateOnAxis(uv,e)}rotateZ(e){return this.rotateOnAxis(cv,e)}translateOnAxis(e,n){return av.copy(e).applyQuaternion(this.quaternion),this.position.add(av.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(lv,e)}translateY(e){return this.translateOnAxis(uv,e)}translateZ(e){return this.translateOnAxis(cv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Au.copy(e):Au.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(Oa,Au,this.up):er.lookAt(Au,Oa,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),so.setFromRotationMatrix(er),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(j1),Ef.child=e,this.dispatchEvent(Ef),Ef.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(X1),wf.child=e,this.dispatchEvent(wf),wf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,V1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,W1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++){const o=n[i];(o.matrixWorldAutoUpdate===!0||e===!0)&&o.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++){const u=r[o];u.matrixWorldAutoUpdate===!0&&u.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function o(u,c){return u[c.uuid]===void 0&&(u[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const c=u.shapes;if(Array.isArray(c))for(let h=0,p=c.length;h<p;h++){const d=c[h];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let c=0,h=this.material.length;c<h;c++)u.push(o(e.materials,this.material[c]));r.material=u}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let u=0;u<this.children.length;u++)r.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let u=0;u<this.animations.length;u++){const c=this.animations[u];r.animations.push(o(e.animations,c))}}if(n){const u=a(e.geometries),c=a(e.materials),h=a(e.textures),p=a(e.images),d=a(e.shapes),m=a(e.skeletons),_=a(e.animations),x=a(e.nodes);u.length>0&&(i.geometries=u),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),p.length>0&&(i.images=p),d.length>0&&(i.shapes=d),m.length>0&&(i.skeletons=m),_.length>0&&(i.animations=_),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(u){const c=[];for(const h in u){const p=u[h];delete p.metadata,c.push(p)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Qn.DEFAULT_UP=new te(0,1,0);Qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new te,tr=new te,Tf=new te,nr=new te,oo=new te,ao=new te,hv=new te,Af=new te,bf=new te,Cf=new te;class Vi{constructor(e=new te,n=new te,i=new te){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ai.subVectors(e,n),r.cross(Ai);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,n,i,r,o){Ai.subVectors(r,n),tr.subVectors(i,n),Tf.subVectors(e,n);const a=Ai.dot(Ai),u=Ai.dot(tr),c=Ai.dot(Tf),h=tr.dot(tr),p=tr.dot(Tf),d=a*h-u*u;if(d===0)return o.set(0,0,0),null;const m=1/d,_=(h*c-u*p)*m,x=(a*p-u*c)*m;return o.set(1-_-x,x,_)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,n,i,r,o,a,u,c){return this.getBarycoord(e,n,i,r,nr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,nr.x),c.addScaledVector(a,nr.y),c.addScaledVector(u,nr.z),c)}static isFrontFacing(e,n,i,r){return Ai.subVectors(i,n),tr.subVectors(e,n),Ai.cross(tr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Ai.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Vi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,o){return Vi.getInterpolation(e,this.a,this.b,this.c,n,i,r,o)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,o=this.c;let a,u;oo.subVectors(r,i),ao.subVectors(o,i),Af.subVectors(e,i);const c=oo.dot(Af),h=ao.dot(Af);if(c<=0&&h<=0)return n.copy(i);bf.subVectors(e,r);const p=oo.dot(bf),d=ao.dot(bf);if(p>=0&&d<=p)return n.copy(r);const m=c*d-p*h;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector(oo,a);Cf.subVectors(e,o);const _=oo.dot(Cf),x=ao.dot(Cf);if(x>=0&&_<=x)return n.copy(o);const S=_*h-c*x;if(S<=0&&h>=0&&x<=0)return u=h/(h-x),n.copy(i).addScaledVector(ao,u);const y=p*x-_*d;if(y<=0&&d-p>=0&&_-x>=0)return hv.subVectors(o,r),u=(d-p)/(d-p+(_-x)),n.copy(r).addScaledVector(hv,u);const g=1/(y+S+m);return a=S*g,u=m*g,n.copy(i).addScaledVector(oo,a).addScaledVector(ao,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},bu={h:0,s:0,l:0};function Lf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class xt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=At.workingColorSpace){return this.r=e,this.g=n,this.b=i,At.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=At.workingColorSpace){if(e=cm(e,1),n=Dn(n,0,1),i=Dn(i,0,1),n===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=Lf(a,o,e+1/3),this.g=Lf(a,o,e),this.b=Lf(a,o,e-1/3)}return At.toWorkingColorSpace(this,r),this}setStyle(e,n=ci){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=r[1],u=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ci){const i=qy[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jo(e.r),this.g=jo(e.g),this.b=jo(e.b),this}copyLinearToSRGB(e){return this.r=mf(e.r),this.g=mf(e.g),this.b=mf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return At.fromWorkingColorSpace(Mn.copy(this),e),Math.round(Dn(Mn.r*255,0,255))*65536+Math.round(Dn(Mn.g*255,0,255))*256+Math.round(Dn(Mn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=At.workingColorSpace){At.fromWorkingColorSpace(Mn.copy(this),n);const i=Mn.r,r=Mn.g,o=Mn.b,a=Math.max(i,r,o),u=Math.min(i,r,o);let c,h;const p=(u+a)/2;if(u===a)c=0,h=0;else{const d=a-u;switch(h=p<=.5?d/(a+u):d/(2-a-u),a){case i:c=(r-o)/d+(r<o?6:0);break;case r:c=(o-i)/d+2;break;case o:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=p,e}getRGB(e,n=At.workingColorSpace){return At.fromWorkingColorSpace(Mn.copy(this),n),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=ci){At.fromWorkingColorSpace(Mn.copy(this),e);const n=Mn.r,i=Mn.g,r=Mn.b;return e!==ci?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+n,Lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Lr),e.getHSL(bu);const i=nl(Lr.h,bu.h,n),r=nl(Lr.s,bu.s,n),o=nl(Lr.l,bu.l,n);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new xt;xt.NAMES=qy;let Z1=0;class Ul extends la{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=ua(),this.name="",this.type="Material",this.blending=Wo,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jd,this.blendDst=Xd,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Pc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wo&&(i.blending=this.blending),this.side!==ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jd&&(i.blendSrc=this.blendSrc),this.blendDst!==Xd&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==K_&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const a=[];for(const u in o){const c=o[u];delete c.metadata,a.push(c)}return a}if(n){const o=r(e.textures),a=r(e.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ky extends Ul{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Uy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new te,Cu=new gt;class on{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Q_,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ar,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return I1("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Cu.fromBufferAttribute(this,n),Cu.applyMatrix3(e),this.setXY(n,Cu.x,Cu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix3(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix4(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)$t.fromBufferAttribute(this,n),$t.applyNormalMatrix(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)$t.fromBufferAttribute(this,n),$t.transformDirection(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=xo(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Pn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=xo(n,this.array)),n}setX(e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=xo(n,this.array)),n}setY(e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=xo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=xo(n,this.array)),n}setW(e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Pn(n,this.array),i=Pn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Pn(n,this.array),i=Pn(i,this.array),r=Pn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,o){return e*=this.itemSize,this.normalized&&(n=Pn(n,this.array),i=Pn(i,this.array),r=Pn(r,this.array),o=Pn(o,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Q_&&(e.usage=this.usage),e}}class Qy extends on{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Jy extends on{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Os extends on{constructor(e,n,i){super(new Float32Array(e),n,i)}}let $1=0;const ui=new jt,Pf=new Qn,lo=new te,Xn=new Dl,Fa=new Dl,rn=new te;class as extends la{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xy(e)?Jy:Qy)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new at().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Os(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const o=n[i];Xn.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fm);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),n)for(let o=0,a=n.length;o<a;o++){const u=n[o];Fa.setFromBufferAttribute(u),this.morphTargetsRelative?(rn.addVectors(Xn.min,Fa.min),Xn.expandByPoint(rn),rn.addVectors(Xn.max,Fa.max),Xn.expandByPoint(rn)):(Xn.expandByPoint(Fa.min),Xn.expandByPoint(Fa.max))}Xn.getCenter(i);let r=0;for(let o=0,a=e.count;o<a;o++)rn.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(rn));if(n)for(let o=0,a=n.length;o<a;o++){const u=n[o],c=this.morphTargetsRelative;for(let h=0,p=u.count;h<p;h++)rn.fromBufferAttribute(u,h),c&&(lo.fromBufferAttribute(e,h),rn.add(lo)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),u=[],c=[];for(let F=0;F<i.count;F++)u[F]=new te,c[F]=new te;const h=new te,p=new te,d=new te,m=new gt,_=new gt,x=new gt,S=new te,y=new te;function g(F,K,A){h.fromBufferAttribute(i,F),p.fromBufferAttribute(i,K),d.fromBufferAttribute(i,A),m.fromBufferAttribute(o,F),_.fromBufferAttribute(o,K),x.fromBufferAttribute(o,A),p.sub(h),d.sub(h),_.sub(m),x.sub(m);const U=1/(_.x*x.y-x.x*_.y);isFinite(U)&&(S.copy(p).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(U),y.copy(d).multiplyScalar(_.x).addScaledVector(p,-x.x).multiplyScalar(U),u[F].add(S),u[K].add(S),u[A].add(S),c[F].add(y),c[K].add(y),c[A].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,K=w.length;F<K;++F){const A=w[F],U=A.start,le=A.count;for(let ue=U,z=U+le;ue<z;ue+=3)g(e.getX(ue+0),e.getX(ue+1),e.getX(ue+2))}const M=new te,T=new te,I=new te,N=new te;function P(F){I.fromBufferAttribute(r,F),N.copy(I);const K=u[F];M.copy(K),M.sub(I.multiplyScalar(I.dot(K))).normalize(),T.crossVectors(N,K);const U=T.dot(c[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,U)}for(let F=0,K=w.length;F<K;++F){const A=w[F],U=A.start,le=A.count;for(let ue=U,z=U+le;ue<z;ue+=3)P(e.getX(ue+0)),P(e.getX(ue+1)),P(e.getX(ue+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,_=i.count;m<_;m++)i.setXYZ(m,0,0,0);const r=new te,o=new te,a=new te,u=new te,c=new te,h=new te,p=new te,d=new te;if(e)for(let m=0,_=e.count;m<_;m+=3){const x=e.getX(m+0),S=e.getX(m+1),y=e.getX(m+2);r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,S),a.fromBufferAttribute(n,y),p.subVectors(a,o),d.subVectors(r,o),p.cross(d),u.fromBufferAttribute(i,x),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,y),u.add(p),c.add(p),h.add(p),i.setXYZ(x,u.x,u.y,u.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(y,h.x,h.y,h.z)}else for(let m=0,_=n.count;m<_;m+=3)r.fromBufferAttribute(n,m+0),o.fromBufferAttribute(n,m+1),a.fromBufferAttribute(n,m+2),p.subVectors(a,o),d.subVectors(r,o),p.cross(d),i.setXYZ(m+0,p.x,p.y,p.z),i.setXYZ(m+1,p.x,p.y,p.z),i.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)rn.fromBufferAttribute(e,n),rn.normalize(),e.setXYZ(n,rn.x,rn.y,rn.z)}toNonIndexed(){function e(u,c){const h=u.array,p=u.itemSize,d=u.normalized,m=new h.constructor(c.length*p);let _=0,x=0;for(let S=0,y=c.length;S<y;S++){u.isInterleavedBufferAttribute?_=c[S]*u.data.stride+u.offset:_=c[S]*p;for(let g=0;g<p;g++)m[x++]=h[_++]}return new on(m,p,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new as,i=this.index.array,r=this.attributes;for(const u in r){const c=r[u],h=e(c,i);n.setAttribute(u,h)}const o=this.morphAttributes;for(const u in o){const c=[],h=o[u];for(let p=0,d=h.length;p<d;p++){const m=h[p],_=e(m,i);c.push(_)}n.morphAttributes[u]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let u=0,c=a.length;u<c;u++){const h=a[u];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const h=i[c];e.data.attributes[c]=h.toJSON(e.data)}const r={};let o=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],p=[];for(let d=0,m=h.length;d<m;d++){const _=h[d];p.push(_.toJSON(e.data))}p.length>0&&(r[c]=p,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const h in r){const p=r[h];this.setAttribute(h,p.clone(n))}const o=e.morphAttributes;for(const h in o){const p=[],d=o[h];for(let m=0,_=d.length;m<_;m++)p.push(d[m].clone(n));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,p=a.length;h<p;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fv=new jt,xs=new z1,Lu=new fm,dv=new te,uo=new te,co=new te,ho=new te,Rf=new te,Pu=new te,Ru=new gt,Iu=new gt,Nu=new gt,pv=new te,mv=new te,gv=new te,Du=new te,Uu=new te;class Yn extends Qn{constructor(e=new as,n=new Ky){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){const u=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const u=this.morphTargetInfluences;if(o&&u){Pu.set(0,0,0);for(let c=0,h=o.length;c<h;c++){const p=u[c],d=o[c];p!==0&&(Rf.fromBufferAttribute(d,e),a?Pu.addScaledVector(Rf,p):Pu.addScaledVector(Rf.sub(n),p))}n.add(Pu)}return n}raycast(e,n){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lu.copy(i.boundingSphere),Lu.applyMatrix4(o),xs.copy(e.ray).recast(e.near),!(Lu.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Lu,dv)===null||xs.origin.distanceToSquared(dv)>(e.far-e.near)**2))&&(fv.copy(o).invert(),xs.copy(e.ray).applyMatrix4(fv),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,xs)))}_computeIntersections(e,n,i){let r;const o=this.geometry,a=this.material,u=o.index,c=o.attributes.position,h=o.attributes.uv,p=o.attributes.uv1,d=o.attributes.normal,m=o.groups,_=o.drawRange;if(u!==null)if(Array.isArray(a))for(let x=0,S=m.length;x<S;x++){const y=m[x],g=a[y.materialIndex],w=Math.max(y.start,_.start),M=Math.min(u.count,Math.min(y.start+y.count,_.start+_.count));for(let T=w,I=M;T<I;T+=3){const N=u.getX(T),P=u.getX(T+1),F=u.getX(T+2);r=Ou(this,g,e,i,h,p,d,N,P,F),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,n.push(r))}}else{const x=Math.max(0,_.start),S=Math.min(u.count,_.start+_.count);for(let y=x,g=S;y<g;y+=3){const w=u.getX(y),M=u.getX(y+1),T=u.getX(y+2);r=Ou(this,a,e,i,h,p,d,w,M,T),r&&(r.faceIndex=Math.floor(y/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=m.length;x<S;x++){const y=m[x],g=a[y.materialIndex],w=Math.max(y.start,_.start),M=Math.min(c.count,Math.min(y.start+y.count,_.start+_.count));for(let T=w,I=M;T<I;T+=3){const N=T,P=T+1,F=T+2;r=Ou(this,g,e,i,h,p,d,N,P,F),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,n.push(r))}}else{const x=Math.max(0,_.start),S=Math.min(c.count,_.start+_.count);for(let y=x,g=S;y<g;y+=3){const w=y,M=y+1,T=y+2;r=Ou(this,a,e,i,h,p,d,w,M,T),r&&(r.faceIndex=Math.floor(y/3),n.push(r))}}}}function Y1(t,e,n,i,r,o,a,u){let c;if(e.side===Wn?c=i.intersectTriangle(a,o,r,!0,u):c=i.intersectTriangle(r,o,a,e.side===ts,u),c===null)return null;Uu.copy(u),Uu.applyMatrix4(t.matrixWorld);const h=n.ray.origin.distanceTo(Uu);return h<n.near||h>n.far?null:{distance:h,point:Uu.clone(),object:t}}function Ou(t,e,n,i,r,o,a,u,c,h){t.getVertexPosition(u,uo),t.getVertexPosition(c,co),t.getVertexPosition(h,ho);const p=Y1(t,e,n,i,uo,co,ho,Du);if(p){r&&(Ru.fromBufferAttribute(r,u),Iu.fromBufferAttribute(r,c),Nu.fromBufferAttribute(r,h),p.uv=Vi.getInterpolation(Du,uo,co,ho,Ru,Iu,Nu,new gt)),o&&(Ru.fromBufferAttribute(o,u),Iu.fromBufferAttribute(o,c),Nu.fromBufferAttribute(o,h),p.uv1=Vi.getInterpolation(Du,uo,co,ho,Ru,Iu,Nu,new gt)),a&&(pv.fromBufferAttribute(a,u),mv.fromBufferAttribute(a,c),gv.fromBufferAttribute(a,h),p.normal=Vi.getInterpolation(Du,uo,co,ho,pv,mv,gv,new te),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const d={a:u,b:c,c:h,normal:new te,materialIndex:0};Vi.getNormal(uo,co,ho,d.normal),p.face=d}return p}class Ol extends as{constructor(e=1,n=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};const u=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);const c=[],h=[],p=[],d=[];let m=0,_=0;x("z","y","x",-1,-1,i,n,e,a,o,0),x("z","y","x",1,-1,i,n,-e,a,o,1),x("x","z","y",1,1,e,i,n,r,a,2),x("x","z","y",1,-1,e,i,-n,r,a,3),x("x","y","z",1,-1,e,n,i,r,o,4),x("x","y","z",-1,-1,e,n,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new Os(h,3)),this.setAttribute("normal",new Os(p,3)),this.setAttribute("uv",new Os(d,2));function x(S,y,g,w,M,T,I,N,P,F,K){const A=T/P,U=I/F,le=T/2,ue=I/2,z=N/2,J=P+1,Z=F+1;let se=0,O=0;const $=new te;for(let H=0;H<Z;H++){const ie=H*U-ue;for(let pe=0;pe<J;pe++){const Ie=pe*A-le;$[S]=Ie*w,$[y]=ie*M,$[g]=z,h.push($.x,$.y,$.z),$[S]=0,$[y]=0,$[g]=N>0?1:-1,p.push($.x,$.y,$.z),d.push(pe/P),d.push(1-H/F),se+=1}}for(let H=0;H<F;H++)for(let ie=0;ie<P;ie++){const pe=m+ie+J*H,Ie=m+ie+J*(H+1),W=m+(ie+1)+J*(H+1),ae=m+(ie+1)+J*H;c.push(pe,Ie,ae),c.push(Ie,W,ae),O+=6}u.addGroup(_,O,K),_+=O,m+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ia(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Rn(t){const e={};for(let n=0;n<t.length;n++){const i=ia(t[n]);for(const r in i)e[r]=i[r]}return e}function q1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function eS(t){return t.getRenderTarget()===null?t.outputColorSpace:At.workingColorSpace}const K1={clone:ia,merge:Rn};var Q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vr extends Ul{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=q1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class tS extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=hr}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pr=new te,_v=new gt,vv=new gt;class pi extends tS{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ml*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,n){return this.getViewBounds(e,_v,vv),n.subVectors(vv,_v)}setViewOffset(e,n,i,r,o,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(tl*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;o+=a.offsetX*r/c,n-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}const u=this.filmOffset;u!==0&&(o+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const fo=-90,po=1;class eA extends Qn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new pi(fo,po,e,n);r.layers=this.layers,this.add(r);const o=new pi(fo,po,e,n);o.layers=this.layers,this.add(o);const a=new pi(fo,po,e,n);a.layers=this.layers,this.add(a);const u=new pi(fo,po,e,n);u.layers=this.layers,this.add(u);const c=new pi(fo,po,e,n);c.layers=this.layers,this.add(c);const h=new pi(fo,po,e,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,o,a,u,c]=n;for(const h of n)this.remove(h);if(e===hr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of n)this.add(h),h.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,u,c,h,p]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,o),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,u),e.setRenderTarget(i,3,r),e.render(n,c),e.setRenderTarget(i,4,r),e.render(n,h),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(n,p),e.setRenderTarget(d,m,_),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class nS extends An{constructor(e,n,i,r,o,a,u,c,h,p){e=e!==void 0?e:[],n=n!==void 0?n:ea,super(e,n,i,r,o,a,u,c,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tA extends Gs{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new nS(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Nn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ol(5,5,5),o=new vr({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:$r});o.uniforms.tEquirect.value=n;const a=new Yn(r,o),u=n.minFilter;return n.minFilter===Fr&&(n.minFilter=Nn),new eA(1,10,this).update(e,a),n.minFilter=u,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(o)}}const If=new te,nA=new te,iA=new at;class Ts{constructor(e=new te(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=If.subVectors(i,n).cross(nA.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(If),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:n.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||iA.getNormalMatrix(e),r=this.coplanarPoint(If).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ys=new fm,Fu=new te;class iS{constructor(e=new Ts,n=new Ts,i=new Ts,r=new Ts,o=new Ts,a=new Ts){this.planes=[e,n,i,r,o,a]}set(e,n,i,r,o,a){const u=this.planes;return u[0].copy(e),u[1].copy(n),u[2].copy(i),u[3].copy(r),u[4].copy(o),u[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=hr){const i=this.planes,r=e.elements,o=r[0],a=r[1],u=r[2],c=r[3],h=r[4],p=r[5],d=r[6],m=r[7],_=r[8],x=r[9],S=r[10],y=r[11],g=r[12],w=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-o,m-h,y-_,T-g).normalize(),i[1].setComponents(c+o,m+h,y+_,T+g).normalize(),i[2].setComponents(c+a,m+p,y+x,T+w).normalize(),i[3].setComponents(c-a,m-p,y-x,T-w).normalize(),i[4].setComponents(c-u,m-d,y-S,T-M).normalize(),n===hr)i[5].setComponents(c+u,m+d,y+S,T+M).normalize();else if(n===Oc)i[5].setComponents(u,d,S,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Fu.x=r.normal.x>0?e.max.x:e.min.x,Fu.y=r.normal.y>0?e.max.y:e.min.y,Fu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fu)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rS(){let t=null,e=!1,n=null,i=null;function r(o,a){n(o,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){n=o},setContext:function(o){t=o}}}function rA(t,e){const n=e.isWebGL2,i=new WeakMap;function r(h,p){const d=h.array,m=h.usage,_=d.byteLength,x=t.createBuffer();t.bindBuffer(p,x),t.bufferData(p,d,m),h.onUploadCallback();let S;if(d instanceof Float32Array)S=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(n)S=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else S=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)S=t.SHORT;else if(d instanceof Uint32Array)S=t.UNSIGNED_INT;else if(d instanceof Int32Array)S=t.INT;else if(d instanceof Int8Array)S=t.BYTE;else if(d instanceof Uint8Array)S=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)S=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:S,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:_}}function o(h,p,d){const m=p.array,_=p._updateRange,x=p.updateRanges;if(t.bindBuffer(d,h),_.count===-1&&x.length===0&&t.bufferSubData(d,0,m),x.length!==0){for(let S=0,y=x.length;S<y;S++){const g=x[S];n?t.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count):t.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m.subarray(g.start,g.start+g.count))}p.clearUpdateRanges()}_.count!==-1&&(n?t.bufferSubData(d,_.offset*m.BYTES_PER_ELEMENT,m,_.offset,_.count):t.bufferSubData(d,_.offset*m.BYTES_PER_ELEMENT,m.subarray(_.offset,_.offset+_.count)),_.count=-1),p.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=i.get(h);p&&(t.deleteBuffer(p.buffer),i.delete(h))}function c(h,p){if(h.isGLBufferAttribute){const m=i.get(h);(!m||m.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const d=i.get(h);if(d===void 0)i.set(h,r(h,p));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,h,p),d.version=h.version}}return{get:a,remove:u,update:c}}class Fl extends as{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const o=e/2,a=n/2,u=Math.floor(i),c=Math.floor(r),h=u+1,p=c+1,d=e/u,m=n/c,_=[],x=[],S=[],y=[];for(let g=0;g<p;g++){const w=g*m-a;for(let M=0;M<h;M++){const T=M*d-o;x.push(T,-w,0),S.push(0,0,1),y.push(M/u),y.push(1-g/c)}}for(let g=0;g<c;g++)for(let w=0;w<u;w++){const M=w+h*g,T=w+h*(g+1),I=w+1+h*(g+1),N=w+1+h*g;_.push(M,T,N),_.push(T,I,N)}this.setIndex(_),this.setAttribute("position",new Os(x,3)),this.setAttribute("normal",new Os(S,3)),this.setAttribute("uv",new Os(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.width,e.height,e.widthSegments,e.heightSegments)}}var sA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oA=`#ifdef USE_ALPHAHASH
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
#endif`,aA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hA=`#ifdef USE_AOMAP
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
#endif`,fA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dA=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,pA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,mA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_A=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vA=`#ifdef USE_IRIDESCENCE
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
#endif`,xA=`#ifdef USE_BUMPMAP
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
#endif`,yA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,SA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,MA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,TA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,AA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,bA=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,CA=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,LA=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,PA=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,RA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UA="gl_FragColor = linearToOutputTexel( gl_FragColor );",OA=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,FA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zA=`#ifdef USE_ENVMAP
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
#endif`,BA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,GA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,WA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XA=`#ifdef USE_GRADIENTMAP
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
}`,ZA=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$A=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,KA=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,QA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,JA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ib=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,rb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sb=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ob=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lb=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ub=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,hb=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,db=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mb=`#if defined( USE_POINTS_UV )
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
#endif`,gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xb=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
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
#endif`,Lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ib=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ub=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Wb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xb=`#ifdef USE_SKINNING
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
#endif`,Zb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$b=`#ifdef USE_SKINNING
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
#endif`,Yb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qb=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,eC=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,tC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oC=`uniform sampler2D t2D;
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
}`,aC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lC=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hC=`#include <common>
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
}`,fC=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,dC=`#define DISTANCE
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
}`,pC=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_C=`uniform float scale;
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
}`,vC=`uniform vec3 diffuse;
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
}`,xC=`#include <common>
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
}`,yC=`uniform vec3 diffuse;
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
}`,SC=`#define LAMBERT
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
}`,MC=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,EC=`#define MATCAP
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
}`,wC=`#define MATCAP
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
}`,TC=`#define NORMAL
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
}`,AC=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bC=`#define PHONG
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
}`,CC=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,LC=`#define STANDARD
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
}`,PC=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,RC=`#define TOON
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
}`,IC=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,NC=`uniform float size;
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
}`,DC=`uniform vec3 diffuse;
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
}`,UC=`#include <common>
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
}`,OC=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,FC=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,kC=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:sA,alphahash_pars_fragment:oA,alphamap_fragment:aA,alphamap_pars_fragment:lA,alphatest_fragment:uA,alphatest_pars_fragment:cA,aomap_fragment:hA,aomap_pars_fragment:fA,batching_pars_vertex:dA,batching_vertex:pA,begin_vertex:mA,beginnormal_vertex:gA,bsdfs:_A,iridescence_fragment:vA,bumpmap_pars_fragment:xA,clipping_planes_fragment:yA,clipping_planes_pars_fragment:SA,clipping_planes_pars_vertex:MA,clipping_planes_vertex:EA,color_fragment:wA,color_pars_fragment:TA,color_pars_vertex:AA,color_vertex:bA,common:CA,cube_uv_reflection_fragment:LA,defaultnormal_vertex:PA,displacementmap_pars_vertex:RA,displacementmap_vertex:IA,emissivemap_fragment:NA,emissivemap_pars_fragment:DA,colorspace_fragment:UA,colorspace_pars_fragment:OA,envmap_fragment:FA,envmap_common_pars_fragment:kA,envmap_pars_fragment:zA,envmap_pars_vertex:BA,envmap_physical_pars_fragment:QA,envmap_vertex:HA,fog_vertex:GA,fog_pars_vertex:VA,fog_fragment:WA,fog_pars_fragment:jA,gradientmap_pars_fragment:XA,lightmap_fragment:ZA,lightmap_pars_fragment:$A,lights_lambert_fragment:YA,lights_lambert_pars_fragment:qA,lights_pars_begin:KA,lights_toon_fragment:JA,lights_toon_pars_fragment:eb,lights_phong_fragment:tb,lights_phong_pars_fragment:nb,lights_physical_fragment:ib,lights_physical_pars_fragment:rb,lights_fragment_begin:sb,lights_fragment_maps:ob,lights_fragment_end:ab,logdepthbuf_fragment:lb,logdepthbuf_pars_fragment:ub,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:hb,map_fragment:fb,map_pars_fragment:db,map_particle_fragment:pb,map_particle_pars_fragment:mb,metalnessmap_fragment:gb,metalnessmap_pars_fragment:_b,morphinstance_vertex:vb,morphcolor_vertex:xb,morphnormal_vertex:yb,morphtarget_pars_vertex:Sb,morphtarget_vertex:Mb,normal_fragment_begin:Eb,normal_fragment_maps:wb,normal_pars_fragment:Tb,normal_pars_vertex:Ab,normal_vertex:bb,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:Lb,clearcoat_normal_fragment_maps:Pb,clearcoat_pars_fragment:Rb,iridescence_pars_fragment:Ib,opaque_fragment:Nb,packing:Db,premultiplied_alpha_fragment:Ub,project_vertex:Ob,dithering_fragment:Fb,dithering_pars_fragment:kb,roughnessmap_fragment:zb,roughnessmap_pars_fragment:Bb,shadowmap_pars_fragment:Hb,shadowmap_pars_vertex:Gb,shadowmap_vertex:Vb,shadowmask_pars_fragment:Wb,skinbase_vertex:jb,skinning_pars_vertex:Xb,skinning_vertex:Zb,skinnormal_vertex:$b,specularmap_fragment:Yb,specularmap_pars_fragment:qb,tonemapping_fragment:Kb,tonemapping_pars_fragment:Qb,transmission_fragment:Jb,transmission_pars_fragment:eC,uv_pars_fragment:tC,uv_pars_vertex:nC,uv_vertex:iC,worldpos_vertex:rC,background_vert:sC,background_frag:oC,backgroundCube_vert:aC,backgroundCube_frag:lC,cube_vert:uC,cube_frag:cC,depth_vert:hC,depth_frag:fC,distanceRGBA_vert:dC,distanceRGBA_frag:pC,equirect_vert:mC,equirect_frag:gC,linedashed_vert:_C,linedashed_frag:vC,meshbasic_vert:xC,meshbasic_frag:yC,meshlambert_vert:SC,meshlambert_frag:MC,meshmatcap_vert:EC,meshmatcap_frag:wC,meshnormal_vert:TC,meshnormal_frag:AC,meshphong_vert:bC,meshphong_frag:CC,meshphysical_vert:LC,meshphysical_frag:PC,meshtoon_vert:RC,meshtoon_frag:IC,points_vert:NC,points_frag:DC,shadow_vert:UC,shadow_frag:OC,sprite_vert:FC,sprite_frag:kC},Te={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Bi={basic:{uniforms:Rn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Rn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new xt(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Rn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Rn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Rn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new xt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Rn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Rn([Te.points,Te.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Rn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Rn([Te.common,Te.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Rn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Rn([Te.sprite,Te.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Rn([Te.common,Te.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Rn([Te.lights,Te.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Bi.physical={uniforms:Rn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const ku={r:0,b:0,g:0},Ss=new Xi,zC=new jt;function BC(t,e,n,i,r,o,a){const u=new xt(0);let c=o===!0?0:1,h,p,d=null,m=0,_=null;function x(y,g){let w=!1,M=g.isScene===!0?g.background:null;M&&M.isTexture&&(M=(g.backgroundBlurriness>0?n:e).get(M)),M===null?S(u,c):M&&M.isColor&&(S(M,1),w=!0);const T=t.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||w)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),M&&(M.isCubeTexture||M.mapping===lh)?(p===void 0&&(p=new Yn(new Ol(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:ia(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(I,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),Ss.copy(g.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),p.material.uniforms.envMap.value=M,p.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(zC.makeRotationFromEuler(Ss)),p.material.toneMapped=At.getTransfer(M.colorSpace)!==It,(d!==M||m!==M.version||_!==t.toneMapping)&&(p.material.needsUpdate=!0,d=M,m=M.version,_=t.toneMapping),p.layers.enableAll(),y.unshift(p,p.geometry,p.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Yn(new Fl(2,2),new vr({name:"BackgroundMaterial",uniforms:ia(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=At.getTransfer(M.colorSpace)!==It,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||m!==M.version||_!==t.toneMapping)&&(h.material.needsUpdate=!0,d=M,m=M.version,_=t.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function S(y,g){y.getRGB(ku,eS(t)),i.buffers.color.setClear(ku.r,ku.g,ku.b,g,a)}return{getClearColor:function(){return u},setClearColor:function(y,g=1){u.set(y),c=g,S(u,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,S(u,c)},render:x}}function HC(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),o=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||o!==null,u={},c=y(null);let h=c,p=!1;function d(z,J,Z,se,O){let $=!1;if(a){const H=S(se,Z,J);h!==H&&(h=H,_(h.object)),$=g(z,se,Z,O),$&&w(z,se,Z,O)}else{const H=J.wireframe===!0;(h.geometry!==se.id||h.program!==Z.id||h.wireframe!==H)&&(h.geometry=se.id,h.program=Z.id,h.wireframe=H,$=!0)}O!==null&&n.update(O,t.ELEMENT_ARRAY_BUFFER),($||p)&&(p=!1,F(z,J,Z,se),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(O).buffer))}function m(){return i.isWebGL2?t.createVertexArray():o.createVertexArrayOES()}function _(z){return i.isWebGL2?t.bindVertexArray(z):o.bindVertexArrayOES(z)}function x(z){return i.isWebGL2?t.deleteVertexArray(z):o.deleteVertexArrayOES(z)}function S(z,J,Z){const se=Z.wireframe===!0;let O=u[z.id];O===void 0&&(O={},u[z.id]=O);let $=O[J.id];$===void 0&&($={},O[J.id]=$);let H=$[se];return H===void 0&&(H=y(m()),$[se]=H),H}function y(z){const J=[],Z=[],se=[];for(let O=0;O<r;O++)J[O]=0,Z[O]=0,se[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:Z,attributeDivisors:se,object:z,attributes:{},index:null}}function g(z,J,Z,se){const O=h.attributes,$=J.attributes;let H=0;const ie=Z.getAttributes();for(const pe in ie)if(ie[pe].location>=0){const W=O[pe];let ae=$[pe];if(ae===void 0&&(pe==="instanceMatrix"&&z.instanceMatrix&&(ae=z.instanceMatrix),pe==="instanceColor"&&z.instanceColor&&(ae=z.instanceColor)),W===void 0||W.attribute!==ae||ae&&W.data!==ae.data)return!0;H++}return h.attributesNum!==H||h.index!==se}function w(z,J,Z,se){const O={},$=J.attributes;let H=0;const ie=Z.getAttributes();for(const pe in ie)if(ie[pe].location>=0){let W=$[pe];W===void 0&&(pe==="instanceMatrix"&&z.instanceMatrix&&(W=z.instanceMatrix),pe==="instanceColor"&&z.instanceColor&&(W=z.instanceColor));const ae={};ae.attribute=W,W&&W.data&&(ae.data=W.data),O[pe]=ae,H++}h.attributes=O,h.attributesNum=H,h.index=se}function M(){const z=h.newAttributes;for(let J=0,Z=z.length;J<Z;J++)z[J]=0}function T(z){I(z,0)}function I(z,J){const Z=h.newAttributes,se=h.enabledAttributes,O=h.attributeDivisors;Z[z]=1,se[z]===0&&(t.enableVertexAttribArray(z),se[z]=1),O[z]!==J&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](z,J),O[z]=J)}function N(){const z=h.newAttributes,J=h.enabledAttributes;for(let Z=0,se=J.length;Z<se;Z++)J[Z]!==z[Z]&&(t.disableVertexAttribArray(Z),J[Z]=0)}function P(z,J,Z,se,O,$,H){H===!0?t.vertexAttribIPointer(z,J,Z,O,$):t.vertexAttribPointer(z,J,Z,se,O,$)}function F(z,J,Z,se){if(i.isWebGL2===!1&&(z.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;M();const O=se.attributes,$=Z.getAttributes(),H=J.defaultAttributeValues;for(const ie in $){const pe=$[ie];if(pe.location>=0){let Ie=O[ie];if(Ie===void 0&&(ie==="instanceMatrix"&&z.instanceMatrix&&(Ie=z.instanceMatrix),ie==="instanceColor"&&z.instanceColor&&(Ie=z.instanceColor)),Ie!==void 0){const W=Ie.normalized,ae=Ie.itemSize,ce=n.get(Ie);if(ce===void 0)continue;const Fe=ce.buffer,Ne=ce.type,De=ce.bytesPerElement,xe=i.isWebGL2===!0&&(Ne===t.INT||Ne===t.UNSIGNED_INT||Ie.gpuType===Fy);if(Ie.isInterleavedBufferAttribute){const ye=Ie.data,B=ye.stride,Xe=Ie.offset;if(ye.isInstancedInterleavedBuffer){for(let Se=0;Se<pe.locationSize;Se++)I(pe.location+Se,ye.meshPerAttribute);z.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Se=0;Se<pe.locationSize;Se++)T(pe.location+Se);t.bindBuffer(t.ARRAY_BUFFER,Fe);for(let Se=0;Se<pe.locationSize;Se++)P(pe.location+Se,ae/pe.locationSize,Ne,W,B*De,(Xe+ae/pe.locationSize*Se)*De,xe)}else{if(Ie.isInstancedBufferAttribute){for(let ye=0;ye<pe.locationSize;ye++)I(pe.location+ye,Ie.meshPerAttribute);z.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let ye=0;ye<pe.locationSize;ye++)T(pe.location+ye);t.bindBuffer(t.ARRAY_BUFFER,Fe);for(let ye=0;ye<pe.locationSize;ye++)P(pe.location+ye,ae/pe.locationSize,Ne,W,ae*De,ae/pe.locationSize*ye*De,xe)}}else if(H!==void 0){const W=H[ie];if(W!==void 0)switch(W.length){case 2:t.vertexAttrib2fv(pe.location,W);break;case 3:t.vertexAttrib3fv(pe.location,W);break;case 4:t.vertexAttrib4fv(pe.location,W);break;default:t.vertexAttrib1fv(pe.location,W)}}}}N()}function K(){le();for(const z in u){const J=u[z];for(const Z in J){const se=J[Z];for(const O in se)x(se[O].object),delete se[O];delete J[Z]}delete u[z]}}function A(z){if(u[z.id]===void 0)return;const J=u[z.id];for(const Z in J){const se=J[Z];for(const O in se)x(se[O].object),delete se[O];delete J[Z]}delete u[z.id]}function U(z){for(const J in u){const Z=u[J];if(Z[z.id]===void 0)continue;const se=Z[z.id];for(const O in se)x(se[O].object),delete se[O];delete Z[z.id]}}function le(){ue(),p=!0,h!==c&&(h=c,_(h.object))}function ue(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:le,resetDefaultState:ue,dispose:K,releaseStatesOfGeometry:A,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:T,disableUnusedAttributes:N}}function GC(t,e,n,i){const r=i.isWebGL2;let o;function a(p){o=p}function u(p,d){t.drawArrays(o,p,d),n.update(d,o,1)}function c(p,d,m){if(m===0)return;let _,x;if(r)_=t,x="drawArraysInstanced";else if(_=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[x](o,p,d,m),n.update(d,o,m)}function h(p,d,m){if(m===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let x=0;x<m;x++)this.render(p[x],d[x]);else{_.multiDrawArraysWEBGL(o,p,0,d,0,m);let x=0;for(let S=0;S<m;S++)x+=d[S];n.update(x,o,1)}}this.setMode=a,this.render=u,this.renderInstances=c,this.renderMultiDraw=h}function VC(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext";let u=n.precision!==void 0?n.precision:"highp";const c=o(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=a||e.has("WEBGL_draw_buffers"),p=n.logarithmicDepthBuffer===!0,d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),S=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,T=a||e.has("OES_texture_float"),I=M&&T,N=a?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:o,precision:u,logarithmicDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:w,vertexTextures:M,floatFragmentTextures:T,floatVertexTextures:I,maxSamples:N}}function WC(t){const e=this;let n=null,i=0,r=!1,o=!1;const a=new Ts,u=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){const _=d.length!==0||m||i!==0||r;return r=m,i=d.length,_},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,m){n=p(d,m,0)},this.setState=function(d,m,_){const x=d.clippingPlanes,S=d.clipIntersection,y=d.clipShadows,g=t.get(d);if(!r||x===null||x.length===0||o&&!y)o?p(null):h();else{const w=o?0:i,M=w*4;let T=g.clippingState||null;c.value=T,T=p(x,m,M,_);for(let I=0;I!==M;++I)T[I]=n[I];g.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=w}};function h(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(d,m,_,x){const S=d!==null?d.length:0;let y=null;if(S!==0){if(y=c.value,x!==!0||y===null){const g=_+S*4,w=m.matrixWorldInverse;u.getNormalMatrix(w),(y===null||y.length<g)&&(y=new Float32Array(g));for(let M=0,T=_;M!==S;++M,T+=4)a.copy(d[M]).applyMatrix4(w,u),a.normal.toArray(y,T),y[T+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,y}}function jC(t){let e=new WeakMap;function n(a,u){return u===Zd?a.mapping=ea:u===$d&&(a.mapping=ta),a}function i(a){if(a&&a.isTexture){const u=a.mapping;if(u===Zd||u===$d)if(e.has(a)){const c=e.get(a).texture;return n(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const h=new tA(c.height);return h.fromEquirectangularTexture(t,a),e.set(a,h),a.addEventListener("dispose",r),n(h.texture,a.mapping)}else return null}}return a}function r(a){const u=a.target;u.removeEventListener("dispose",r);const c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}class XC extends tS{constructor(e=-1,n=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,a=i+e,u=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,u-=p*this.view.offsetY,c=u-p*this.view.height}this.projectionMatrix.makeOrthographic(o,a,u,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Io=4,xv=[.125,.215,.35,.446,.526,.582],Cs=20,Nf=new XC,yv=new xt;let Df=null,Uf=0,Of=0;const As=(1+Math.sqrt(5))/2,mo=1/As,Sv=[new te(1,1,1),new te(-1,1,1),new te(1,1,-1),new te(-1,1,-1),new te(0,As,mo),new te(0,As,-mo),new te(mo,0,As),new te(-mo,0,As),new te(As,mo,0),new te(-As,mo,0)];class Mv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Df=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Of=this._renderer.getActiveMipmapLevel(),this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o),n>0&&this._blur(o,0,0,n),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Df,Uf,Of),e.scissorTest=!1,zu(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ea||e.mapping===ta?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Df=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Of=this._renderer.getActiveMipmapLevel();const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Sl,format:gi,colorSpace:os,depthBuffer:!1},r=Ev(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ev(e,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ZC(o)),this._blurMaterial=$C(o,e,n)}return r}_compileMaterial(e){const n=new Yn(this._lodPlanes[0],e);this._renderer.compile(n,Nf)}_sceneToCubeUV(e,n,i,r){const u=new pi(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,m=p.toneMapping;p.getClearColor(yv),p.toneMapping=Yr,p.autoClear=!1;const _=new Ky({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),x=new Yn(new Ol,_);let S=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,S=!0):(_.color.copy(yv),S=!0);for(let g=0;g<6;g++){const w=g%3;w===0?(u.up.set(0,c[g],0),u.lookAt(h[g],0,0)):w===1?(u.up.set(0,0,c[g]),u.lookAt(0,h[g],0)):(u.up.set(0,c[g],0),u.lookAt(0,0,h[g]));const M=this._cubeSize;zu(r,w*M,g>2?M:0,M,M),p.setRenderTarget(r),S&&p.render(x,u),p.render(e,u)}x.geometry.dispose(),x.material.dispose(),p.toneMapping=m,p.autoClear=d,e.background=y}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===ea||e.mapping===ta;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wv());const o=r?this._cubemapMaterial:this._equirectMaterial,a=new Yn(this._lodPlanes[0],o),u=o.uniforms;u.envMap.value=e;const c=this._cubeSize;zu(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(a,Nf)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sv[(r-1)%Sv.length];this._blur(e,r-1,r,o,a)}n.autoClear=i}_blur(e,n,i,r,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",o),this._halfBlur(a,e,i,i,r,"longitudinal",o)}_halfBlur(e,n,i,r,o,a,u){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,d=new Yn(this._lodPlanes[r],h),m=h.uniforms,_=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*_):2*Math.PI/(2*Cs-1),S=o/x,y=isFinite(o)?1+Math.floor(p*S):Cs;y>Cs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Cs}`);const g=[];let w=0;for(let P=0;P<Cs;++P){const F=P/S,K=Math.exp(-F*F/2);g.push(K),P===0?w+=K:P<y&&(w+=2*K)}for(let P=0;P<g.length;P++)g[P]=g[P]/w;m.envMap.value=e.texture,m.samples.value=y,m.weights.value=g,m.latitudinal.value=a==="latitudinal",u&&(m.poleAxis.value=u);const{_lodMax:M}=this;m.dTheta.value=x,m.mipInt.value=M-i;const T=this._sizeLods[r],I=3*T*(r>M-Io?r-M+Io:0),N=4*(this._cubeSize-T);zu(n,I,N,3*T,2*T),c.setRenderTarget(n),c.render(d,Nf)}}function ZC(t){const e=[],n=[],i=[];let r=t;const o=t-Io+1+xv.length;for(let a=0;a<o;a++){const u=Math.pow(2,r);n.push(u);let c=1/u;a>t-Io?c=xv[a-t+Io-1]:a===0&&(c=0),i.push(c);const h=1/(u-2),p=-h,d=1+h,m=[p,p,d,p,d,d,p,p,d,d,p,d],_=6,x=6,S=3,y=2,g=1,w=new Float32Array(S*x*_),M=new Float32Array(y*x*_),T=new Float32Array(g*x*_);for(let N=0;N<_;N++){const P=N%3*2/3-1,F=N>2?0:-1,K=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];w.set(K,S*x*N),M.set(m,y*x*N);const A=[N,N,N,N,N,N];T.set(A,g*x*N)}const I=new as;I.setAttribute("position",new on(w,S)),I.setAttribute("uv",new on(M,y)),I.setAttribute("faceIndex",new on(T,g)),e.push(I),r>Io&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Ev(t,e,n){const i=new Gs(t,e,n);return i.texture.mapping=lh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zu(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function $C(t,e,n){const i=new Float32Array(Cs),r=new te(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function wv(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Tv(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function dm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function YC(t){let e=new WeakMap,n=null;function i(u){if(u&&u.isTexture){const c=u.mapping,h=c===Zd||c===$d,p=c===ea||c===ta;if(h||p)if(u.isRenderTargetTexture&&u.needsPMREMUpdate===!0){u.needsPMREMUpdate=!1;let d=e.get(u);return n===null&&(n=new Mv(t)),d=h?n.fromEquirectangular(u,d):n.fromCubemap(u,d),e.set(u,d),d.texture}else{if(e.has(u))return e.get(u).texture;{const d=u.image;if(h&&d&&d.height>0||p&&d&&r(d)){n===null&&(n=new Mv(t));const m=h?n.fromEquirectangular(u):n.fromCubemap(u);return e.set(u,m),u.addEventListener("dispose",o),m.texture}else return null}}}return u}function r(u){let c=0;const h=6;for(let p=0;p<h;p++)u[p]!==void 0&&c++;return c===h}function o(u){const c=u.target;c.removeEventListener("dispose",o);const h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function qC(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){const r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function KC(t,e,n,i){const r={},o=new WeakMap;function a(d){const m=d.target;m.index!==null&&e.remove(m.index);for(const x in m.attributes)e.remove(m.attributes[x]);for(const x in m.morphAttributes){const S=m.morphAttributes[x];for(let y=0,g=S.length;y<g;y++)e.remove(S[y])}m.removeEventListener("dispose",a),delete r[m.id];const _=o.get(m);_&&(e.remove(_),o.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function u(d,m){return r[m.id]===!0||(m.addEventListener("dispose",a),r[m.id]=!0,n.memory.geometries++),m}function c(d){const m=d.attributes;for(const x in m)e.update(m[x],t.ARRAY_BUFFER);const _=d.morphAttributes;for(const x in _){const S=_[x];for(let y=0,g=S.length;y<g;y++)e.update(S[y],t.ARRAY_BUFFER)}}function h(d){const m=[],_=d.index,x=d.attributes.position;let S=0;if(_!==null){const w=_.array;S=_.version;for(let M=0,T=w.length;M<T;M+=3){const I=w[M+0],N=w[M+1],P=w[M+2];m.push(I,N,N,P,P,I)}}else if(x!==void 0){const w=x.array;S=x.version;for(let M=0,T=w.length/3-1;M<T;M+=3){const I=M+0,N=M+1,P=M+2;m.push(I,N,N,P,P,I)}}else return;const y=new(Xy(m)?Jy:Qy)(m,1);y.version=S;const g=o.get(d);g&&e.remove(g),o.set(d,y)}function p(d){const m=o.get(d);if(m){const _=d.index;_!==null&&m.version<_.version&&h(d)}else h(d);return o.get(d)}return{get:u,update:c,getWireframeAttribute:p}}function QC(t,e,n,i){const r=i.isWebGL2;let o;function a(_){o=_}let u,c;function h(_){u=_.type,c=_.bytesPerElement}function p(_,x){t.drawElements(o,x,u,_*c),n.update(x,o,1)}function d(_,x,S){if(S===0)return;let y,g;if(r)y=t,g="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[g](o,x,u,_*c,S),n.update(x,o,S)}function m(_,x,S){if(S===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<S;g++)this.render(_[g]/c,x[g]);else{y.multiDrawElementsWEBGL(o,x,0,u,_,0,S);let g=0;for(let w=0;w<S;w++)g+=x[w];n.update(g,o,1)}}this.setMode=a,this.setIndex=h,this.render=p,this.renderInstances=d,this.renderMultiDraw=m}function JC(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,u){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=u*(o/3);break;case t.LINES:n.lines+=u*(o/2);break;case t.LINE_STRIP:n.lines+=u*(o-1);break;case t.LINE_LOOP:n.lines+=u*o;break;case t.POINTS:n.points+=u*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function eL(t,e){return t[0]-e[0]}function tL(t,e){return Math.abs(e[1])-Math.abs(t[1])}function nL(t,e,n){const i={},r=new Float32Array(8),o=new WeakMap,a=new pn,u=[];for(let h=0;h<8;h++)u[h]=[h,0];function c(h,p,d){const m=h.morphTargetInfluences;if(e.isWebGL2===!0){const x=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,S=x!==void 0?x.length:0;let y=o.get(p);if(y===void 0||y.count!==S){let ue=function(){U.dispose(),o.delete(p),p.removeEventListener("dispose",ue)};var _=ue;y!==void 0&&y.texture.dispose();const g=p.morphAttributes.position!==void 0,w=p.morphAttributes.normal!==void 0,M=p.morphAttributes.color!==void 0,T=p.morphAttributes.position||[],I=p.morphAttributes.normal||[],N=p.morphAttributes.color||[];let P=0;g===!0&&(P=1),w===!0&&(P=2),M===!0&&(P=3);let F=p.attributes.position.count*P,K=1;F>e.maxTextureSize&&(K=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const A=new Float32Array(F*K*4*S),U=new $y(A,F,K,S);U.type=ar,U.needsUpdate=!0;const le=P*4;for(let z=0;z<S;z++){const J=T[z],Z=I[z],se=N[z],O=F*K*4*z;for(let $=0;$<J.count;$++){const H=$*le;g===!0&&(a.fromBufferAttribute(J,$),A[O+H+0]=a.x,A[O+H+1]=a.y,A[O+H+2]=a.z,A[O+H+3]=0),w===!0&&(a.fromBufferAttribute(Z,$),A[O+H+4]=a.x,A[O+H+5]=a.y,A[O+H+6]=a.z,A[O+H+7]=0),M===!0&&(a.fromBufferAttribute(se,$),A[O+H+8]=a.x,A[O+H+9]=a.y,A[O+H+10]=a.z,A[O+H+11]=se.itemSize===4?a.w:1)}}y={count:S,texture:U,size:new gt(F,K)},o.set(p,y),p.addEventListener("dispose",ue)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)d.getUniforms().setValue(t,"morphTexture",h.morphTexture,n);else{let g=0;for(let M=0;M<m.length;M++)g+=m[M];const w=p.morphTargetsRelative?1:1-g;d.getUniforms().setValue(t,"morphTargetBaseInfluence",w),d.getUniforms().setValue(t,"morphTargetInfluences",m)}d.getUniforms().setValue(t,"morphTargetsTexture",y.texture,n),d.getUniforms().setValue(t,"morphTargetsTextureSize",y.size)}else{const x=m===void 0?0:m.length;let S=i[p.id];if(S===void 0||S.length!==x){S=[];for(let T=0;T<x;T++)S[T]=[T,0];i[p.id]=S}for(let T=0;T<x;T++){const I=S[T];I[0]=T,I[1]=m[T]}S.sort(tL);for(let T=0;T<8;T++)T<x&&S[T][1]?(u[T][0]=S[T][0],u[T][1]=S[T][1]):(u[T][0]=Number.MAX_SAFE_INTEGER,u[T][1]=0);u.sort(eL);const y=p.morphAttributes.position,g=p.morphAttributes.normal;let w=0;for(let T=0;T<8;T++){const I=u[T],N=I[0],P=I[1];N!==Number.MAX_SAFE_INTEGER&&P?(y&&p.getAttribute("morphTarget"+T)!==y[N]&&p.setAttribute("morphTarget"+T,y[N]),g&&p.getAttribute("morphNormal"+T)!==g[N]&&p.setAttribute("morphNormal"+T,g[N]),r[T]=P,w+=P):(y&&p.hasAttribute("morphTarget"+T)===!0&&p.deleteAttribute("morphTarget"+T),g&&p.hasAttribute("morphNormal"+T)===!0&&p.deleteAttribute("morphNormal"+T),r[T]=0)}const M=p.morphTargetsRelative?1:1-w;d.getUniforms().setValue(t,"morphTargetBaseInfluence",M),d.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:c}}function iL(t,e,n,i){let r=new WeakMap;function o(c){const h=i.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",u)===!1&&c.addEventListener("dispose",u),r.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function u(c){const h=c.target;h.removeEventListener("dispose",u),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}class sS extends An{constructor(e,n,i,r,o,a,u,c,h,p){if(p=p!==void 0?p:Us,p!==Us&&p!==na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===Us&&(i=kr),i===void 0&&p===na&&(i=Ds),super(null,r,o,a,u,c,p,i,h),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=u!==void 0?u:wn,this.minFilter=c!==void 0?c:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const oS=new An,aS=new sS(1,1);aS.compareFunction=jy;const lS=new $y,uS=new F1,cS=new nS,Av=[],bv=[],Cv=new Float32Array(16),Lv=new Float32Array(9),Pv=new Float32Array(4);function ha(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let o=Av[r];if(o===void 0&&(o=new Float32Array(r),Av[r]=o),e!==0){i.toArray(o,0);for(let a=1,u=0;a!==e;++a)u+=n,t[a].toArray(o,u)}return o}function en(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function tn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ch(t,e){let n=bv[e];n===void 0&&(n=new Int32Array(e),bv[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function rL(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function sL(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2fv(this.addr,e),tn(n,e)}}function oL(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(en(n,e))return;t.uniform3fv(this.addr,e),tn(n,e)}}function aL(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4fv(this.addr,e),tn(n,e)}}function lL(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;Pv.set(i),t.uniformMatrix2fv(this.addr,!1,Pv),tn(n,i)}}function uL(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;Lv.set(i),t.uniformMatrix3fv(this.addr,!1,Lv),tn(n,i)}}function cL(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;Cv.set(i),t.uniformMatrix4fv(this.addr,!1,Cv),tn(n,i)}}function hL(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function fL(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2iv(this.addr,e),tn(n,e)}}function dL(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;t.uniform3iv(this.addr,e),tn(n,e)}}function pL(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4iv(this.addr,e),tn(n,e)}}function mL(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function gL(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2uiv(this.addr,e),tn(n,e)}}function _L(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;t.uniform3uiv(this.addr,e),tn(n,e)}}function vL(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4uiv(this.addr,e),tn(n,e)}}function xL(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const o=this.type===t.SAMPLER_2D_SHADOW?aS:oS;n.setTexture2D(e||o,r)}function yL(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||uS,r)}function SL(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||cS,r)}function ML(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||lS,r)}function EL(t){switch(t){case 5126:return rL;case 35664:return sL;case 35665:return oL;case 35666:return aL;case 35674:return lL;case 35675:return uL;case 35676:return cL;case 5124:case 35670:return hL;case 35667:case 35671:return fL;case 35668:case 35672:return dL;case 35669:case 35673:return pL;case 5125:return mL;case 36294:return gL;case 36295:return _L;case 36296:return vL;case 35678:case 36198:case 36298:case 36306:case 35682:return xL;case 35679:case 36299:case 36307:return yL;case 35680:case 36300:case 36308:case 36293:return SL;case 36289:case 36303:case 36311:case 36292:return ML}}function wL(t,e){t.uniform1fv(this.addr,e)}function TL(t,e){const n=ha(e,this.size,2);t.uniform2fv(this.addr,n)}function AL(t,e){const n=ha(e,this.size,3);t.uniform3fv(this.addr,n)}function bL(t,e){const n=ha(e,this.size,4);t.uniform4fv(this.addr,n)}function CL(t,e){const n=ha(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function LL(t,e){const n=ha(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function PL(t,e){const n=ha(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function RL(t,e){t.uniform1iv(this.addr,e)}function IL(t,e){t.uniform2iv(this.addr,e)}function NL(t,e){t.uniform3iv(this.addr,e)}function DL(t,e){t.uniform4iv(this.addr,e)}function UL(t,e){t.uniform1uiv(this.addr,e)}function OL(t,e){t.uniform2uiv(this.addr,e)}function FL(t,e){t.uniform3uiv(this.addr,e)}function kL(t,e){t.uniform4uiv(this.addr,e)}function zL(t,e,n){const i=this.cache,r=e.length,o=ch(n,r);en(i,o)||(t.uniform1iv(this.addr,o),tn(i,o));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||oS,o[a])}function BL(t,e,n){const i=this.cache,r=e.length,o=ch(n,r);en(i,o)||(t.uniform1iv(this.addr,o),tn(i,o));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||uS,o[a])}function HL(t,e,n){const i=this.cache,r=e.length,o=ch(n,r);en(i,o)||(t.uniform1iv(this.addr,o),tn(i,o));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||cS,o[a])}function GL(t,e,n){const i=this.cache,r=e.length,o=ch(n,r);en(i,o)||(t.uniform1iv(this.addr,o),tn(i,o));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||lS,o[a])}function VL(t){switch(t){case 5126:return wL;case 35664:return TL;case 35665:return AL;case 35666:return bL;case 35674:return CL;case 35675:return LL;case 35676:return PL;case 5124:case 35670:return RL;case 35667:case 35671:return IL;case 35668:case 35672:return NL;case 35669:case 35673:return DL;case 5125:return UL;case 36294:return OL;case 36295:return FL;case 36296:return kL;case 35678:case 36198:case 36298:case 36306:case 35682:return zL;case 35679:case 36299:case 36307:return BL;case 35680:case 36300:case 36308:case 36293:return HL;case 36289:case 36303:case 36311:case 36292:return GL}}class WL{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=EL(n.type)}}class jL{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=VL(n.type)}}class XL{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let o=0,a=r.length;o!==a;++o){const u=r[o];u.setValue(e,n[u.id],i)}}}const Ff=/(\w+)(\])?(\[|\.)?/g;function Rv(t,e){t.seq.push(e),t.map[e.id]=e}function ZL(t,e,n){const i=t.name,r=i.length;for(Ff.lastIndex=0;;){const o=Ff.exec(i),a=Ff.lastIndex;let u=o[1];const c=o[2]==="]",h=o[3];if(c&&(u=u|0),h===void 0||h==="["&&a+2===r){Rv(n,h===void 0?new WL(u,t,e):new jL(u,t,e));break}else{let d=n.map[u];d===void 0&&(d=new XL(u),Rv(n,d)),n=d}}}class ic{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(n,r),a=e.getUniformLocation(n,o.name);ZL(o,a,this)}}setValue(e,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let o=0,a=n.length;o!==a;++o){const u=n[o],c=i[u.id];c.needsUpdate!==!1&&u.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,o=e.length;r!==o;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Iv(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const $L=37297;let YL=0;function qL(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,n.length);for(let a=r;a<o;a++){const u=a+1;i.push(`${u===e?">":" "} ${u}: ${n[a]}`)}return i.join(`
`)}function KL(t){const e=At.getPrimaries(At.workingColorSpace),n=At.getPrimaries(t);let i;switch(e===n?i="":e===Uc&&n===Dc?i="LinearDisplayP3ToLinearSRGB":e===Dc&&n===Uc&&(i="LinearSRGBToLinearDisplayP3"),t){case os:case uh:return[i,"LinearTransferOETF"];case ci:case um:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function Nv(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+qL(t.getShaderSource(e),a)}else return r}function QL(t,e){const n=KL(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function JL(t,e){let n;switch(e){case WT:n="Linear";break;case jT:n="Reinhard";break;case XT:n="OptimizedCineon";break;case ZT:n="ACESFilmic";break;case YT:n="AgX";break;case qT:n="Neutral";break;case $T:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function eP(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.alphaToCoverage||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(No).join(`
`)}function tP(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function nP(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function iP(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=t.getActiveAttrib(e,r),a=o.name;let u=1;o.type===t.FLOAT_MAT2&&(u=2),o.type===t.FLOAT_MAT3&&(u=3),o.type===t.FLOAT_MAT4&&(u=4),n[a]={type:o.type,location:t.getAttribLocation(e,a),locationSize:u}}return n}function No(t){return t!==""}function Dv(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uv(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rP=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jd(t){return t.replace(rP,oP)}const sP=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function oP(t,e){let n=ot[e];if(n===void 0){const i=sP.get(e);if(i!==void 0)n=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jd(n)}const aP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ov(t){return t.replace(aP,lP)}function lP(t,e,n,i){let r="";for(let o=parseInt(e);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Fv(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	`;return t.isWebGL2&&(e+=`precision ${t.precision} sampler3D;
		precision ${t.precision} sampler2DArray;
		precision ${t.precision} sampler2DShadow;
		precision ${t.precision} samplerCubeShadow;
		precision ${t.precision} sampler2DArrayShadow;
		precision ${t.precision} isampler2D;
		precision ${t.precision} isampler3D;
		precision ${t.precision} isamplerCube;
		precision ${t.precision} isampler2DArray;
		precision ${t.precision} usampler2D;
		precision ${t.precision} usampler3D;
		precision ${t.precision} usamplerCube;
		precision ${t.precision} usampler2DArray;
		`),t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function uP(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Dy?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===vT?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ir&&(e="SHADOWMAP_TYPE_VSM"),e}function cP(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ea:case ta:e="ENVMAP_TYPE_CUBE";break;case lh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hP(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ta:e="ENVMAP_MODE_REFRACTION";break}return e}function fP(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Uy:e="ENVMAP_BLENDING_MULTIPLY";break;case GT:e="ENVMAP_BLENDING_MIX";break;case VT:e="ENVMAP_BLENDING_ADD";break}return e}function dP(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function pP(t,e,n,i){const r=t.getContext(),o=n.defines;let a=n.vertexShader,u=n.fragmentShader;const c=uP(n),h=cP(n),p=hP(n),d=fP(n),m=dP(n),_=n.isWebGL2?"":eP(n),x=tP(n),S=nP(o),y=r.createProgram();let g,w,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S].filter(No).join(`
`),g.length>0&&(g+=`
`),w=[_,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S].filter(No).join(`
`),w.length>0&&(w+=`
`)):(g=[Fv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),w=[_,Fv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Yr?"#define TONE_MAPPING":"",n.toneMapping!==Yr?ot.tonemapping_pars_fragment:"",n.toneMapping!==Yr?JL("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,QL("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(No).join(`
`)),a=Jd(a),a=Dv(a,n),a=Uv(a,n),u=Jd(u),u=Dv(u,n),u=Uv(u,n),a=Ov(a),u=Ov(u),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,w=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===J_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===J_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);const T=M+g+a,I=M+w+u,N=Iv(r,r.VERTEX_SHADER,T),P=Iv(r,r.FRAGMENT_SHADER,I);r.attachShader(y,N),r.attachShader(y,P),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function F(le){if(t.debug.checkShaderErrors){const ue=r.getProgramInfoLog(y).trim(),z=r.getShaderInfoLog(N).trim(),J=r.getShaderInfoLog(P).trim();let Z=!0,se=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(Z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,N,P);else{const O=Nv(r,N,"vertex"),$=Nv(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+le.name+`
Material Type: `+le.type+`

Program Info Log: `+ue+`
`+O+`
`+$)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(z===""||J==="")&&(se=!1);se&&(le.diagnostics={runnable:Z,programLog:ue,vertexShader:{log:z,prefix:g},fragmentShader:{log:J,prefix:w}})}r.deleteShader(N),r.deleteShader(P),K=new ic(r,y),A=iP(r,y)}let K;this.getUniforms=function(){return K===void 0&&F(this),K};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(y,$L)),U},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=YL++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=P,this}let mP=0;class gP{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new _P(e),n.set(e,i)),i}}class _P{constructor(e){this.id=mP++,this.code=e,this.usedTimes=0}}function vP(t,e,n,i,r,o,a){const u=new Yy,c=new gP,h=new Set,p=[],d=r.isWebGL2,m=r.logarithmicDepthBuffer,_=r.vertexTextures;let x=r.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return h.add(A),A===0?"uv":`uv${A}`}function g(A,U,le,ue,z){const J=ue.fog,Z=z.geometry,se=A.isMeshStandardMaterial?ue.environment:null,O=(A.isMeshStandardMaterial?n:e).get(A.envMap||se),$=O&&O.mapping===lh?O.image.height:null,H=S[A.type];A.precision!==null&&(x=r.getMaxPrecision(A.precision),x!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",x,"instead."));const ie=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pe=ie!==void 0?ie.length:0;let Ie=0;Z.morphAttributes.position!==void 0&&(Ie=1),Z.morphAttributes.normal!==void 0&&(Ie=2),Z.morphAttributes.color!==void 0&&(Ie=3);let W,ae,ce,Fe;if(H){const wt=Bi[H];W=wt.vertexShader,ae=wt.fragmentShader}else W=A.vertexShader,ae=A.fragmentShader,c.update(A),ce=c.getVertexShaderID(A),Fe=c.getFragmentShaderID(A);const Ne=t.getRenderTarget(),De=z.isInstancedMesh===!0,xe=z.isBatchedMesh===!0,ye=!!A.map,B=!!A.matcap,Xe=!!O,Se=!!A.aoMap,Re=!!A.lightMap,Me=!!A.bumpMap,Be=!!A.normalMap,he=!!A.displacementMap,me=!!A.emissiveMap,Oe=!!A.metalnessMap,D=!!A.roughnessMap,b=A.anisotropy>0,Y=A.clearcoat>0,oe=A.iridescence>0,ge=A.sheen>0,de=A.transmission>0,qe=b&&!!A.anisotropyMap,Ze=Y&&!!A.clearcoatMap,Ee=Y&&!!A.clearcoatNormalMap,Ae=Y&&!!A.clearcoatRoughnessMap,Je=oe&&!!A.iridescenceMap,ve=oe&&!!A.iridescenceThicknessMap,yt=ge&&!!A.sheenColorMap,tt=ge&&!!A.sheenRoughnessMap,We=!!A.specularMap,He=!!A.specularColorMap,ke=!!A.specularIntensityMap,ft=de&&!!A.transmissionMap,nt=de&&!!A.thicknessMap,bt=!!A.gradientMap,G=!!A.alphaMap,be=A.alphaTest>0,ee=!!A.alphaHash,we=!!A.extensions;let Ce=Yr;A.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(Ce=t.toneMapping);const ut={isWebGL2:d,shaderID:H,shaderType:A.type,shaderName:A.name,vertexShader:W,fragmentShader:ae,defines:A.defines,customVertexShaderID:ce,customFragmentShaderID:Fe,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:x,batching:xe,instancing:De,instancingColor:De&&z.instanceColor!==null,instancingMorph:De&&z.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:Ne===null?t.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:os,alphaToCoverage:!!A.alphaToCoverage,map:ye,matcap:B,envMap:Xe,envMapMode:Xe&&O.mapping,envMapCubeUVHeight:$,aoMap:Se,lightMap:Re,bumpMap:Me,normalMap:Be,displacementMap:_&&he,emissiveMap:me,normalMapObjectSpace:Be&&A.normalMapType===u1,normalMapTangentSpace:Be&&A.normalMapType===Wy,metalnessMap:Oe,roughnessMap:D,anisotropy:b,anisotropyMap:qe,clearcoat:Y,clearcoatMap:Ze,clearcoatNormalMap:Ee,clearcoatRoughnessMap:Ae,iridescence:oe,iridescenceMap:Je,iridescenceThicknessMap:ve,sheen:ge,sheenColorMap:yt,sheenRoughnessMap:tt,specularMap:We,specularColorMap:He,specularIntensityMap:ke,transmission:de,transmissionMap:ft,thicknessMap:nt,gradientMap:bt,opaque:A.transparent===!1&&A.blending===Wo&&A.alphaToCoverage===!1,alphaMap:G,alphaTest:be,alphaHash:ee,combine:A.combine,mapUv:ye&&y(A.map.channel),aoMapUv:Se&&y(A.aoMap.channel),lightMapUv:Re&&y(A.lightMap.channel),bumpMapUv:Me&&y(A.bumpMap.channel),normalMapUv:Be&&y(A.normalMap.channel),displacementMapUv:he&&y(A.displacementMap.channel),emissiveMapUv:me&&y(A.emissiveMap.channel),metalnessMapUv:Oe&&y(A.metalnessMap.channel),roughnessMapUv:D&&y(A.roughnessMap.channel),anisotropyMapUv:qe&&y(A.anisotropyMap.channel),clearcoatMapUv:Ze&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:tt&&y(A.sheenRoughnessMap.channel),specularMapUv:We&&y(A.specularMap.channel),specularColorMapUv:He&&y(A.specularColorMap.channel),specularIntensityMapUv:ke&&y(A.specularIntensityMap.channel),transmissionMapUv:ft&&y(A.transmissionMap.channel),thicknessMapUv:nt&&y(A.thicknessMap.channel),alphaMapUv:G&&y(A.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Be||b),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(ye||G),fog:!!J,useFog:A.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ie,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:t.shadowMap.enabled&&le.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ce,useLegacyLights:t._useLegacyLights,decodeVideoTexture:ye&&A.map.isVideoTexture===!0&&At.getTransfer(A.map.colorSpace)===It,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Gi,flipSided:A.side===Wn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionDerivatives:we&&A.extensions.derivatives===!0,extensionFragDepth:we&&A.extensions.fragDepth===!0,extensionDrawBuffers:we&&A.extensions.drawBuffers===!0,extensionShaderTextureLOD:we&&A.extensions.shaderTextureLOD===!0,extensionClipCullDistance:we&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:we&&A.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ut.vertexUv1s=h.has(1),ut.vertexUv2s=h.has(2),ut.vertexUv3s=h.has(3),h.clear(),ut}function w(A){const U=[];if(A.shaderID?U.push(A.shaderID):(U.push(A.customVertexShaderID),U.push(A.customFragmentShaderID)),A.defines!==void 0)for(const le in A.defines)U.push(le),U.push(A.defines[le]);return A.isRawShaderMaterial===!1&&(M(U,A),T(U,A),U.push(t.outputColorSpace)),U.push(A.customProgramCacheKey),U.join()}function M(A,U){A.push(U.precision),A.push(U.outputColorSpace),A.push(U.envMapMode),A.push(U.envMapCubeUVHeight),A.push(U.mapUv),A.push(U.alphaMapUv),A.push(U.lightMapUv),A.push(U.aoMapUv),A.push(U.bumpMapUv),A.push(U.normalMapUv),A.push(U.displacementMapUv),A.push(U.emissiveMapUv),A.push(U.metalnessMapUv),A.push(U.roughnessMapUv),A.push(U.anisotropyMapUv),A.push(U.clearcoatMapUv),A.push(U.clearcoatNormalMapUv),A.push(U.clearcoatRoughnessMapUv),A.push(U.iridescenceMapUv),A.push(U.iridescenceThicknessMapUv),A.push(U.sheenColorMapUv),A.push(U.sheenRoughnessMapUv),A.push(U.specularMapUv),A.push(U.specularColorMapUv),A.push(U.specularIntensityMapUv),A.push(U.transmissionMapUv),A.push(U.thicknessMapUv),A.push(U.combine),A.push(U.fogExp2),A.push(U.sizeAttenuation),A.push(U.morphTargetsCount),A.push(U.morphAttributeCount),A.push(U.numDirLights),A.push(U.numPointLights),A.push(U.numSpotLights),A.push(U.numSpotLightMaps),A.push(U.numHemiLights),A.push(U.numRectAreaLights),A.push(U.numDirLightShadows),A.push(U.numPointLightShadows),A.push(U.numSpotLightShadows),A.push(U.numSpotLightShadowsWithMaps),A.push(U.numLightProbes),A.push(U.shadowMapType),A.push(U.toneMapping),A.push(U.numClippingPlanes),A.push(U.numClipIntersection),A.push(U.depthPacking)}function T(A,U){u.disableAll(),U.isWebGL2&&u.enable(0),U.supportsVertexTextures&&u.enable(1),U.instancing&&u.enable(2),U.instancingColor&&u.enable(3),U.instancingMorph&&u.enable(4),U.matcap&&u.enable(5),U.envMap&&u.enable(6),U.normalMapObjectSpace&&u.enable(7),U.normalMapTangentSpace&&u.enable(8),U.clearcoat&&u.enable(9),U.iridescence&&u.enable(10),U.alphaTest&&u.enable(11),U.vertexColors&&u.enable(12),U.vertexAlphas&&u.enable(13),U.vertexUv1s&&u.enable(14),U.vertexUv2s&&u.enable(15),U.vertexUv3s&&u.enable(16),U.vertexTangents&&u.enable(17),U.anisotropy&&u.enable(18),U.alphaHash&&u.enable(19),U.batching&&u.enable(20),A.push(u.mask),u.disableAll(),U.fog&&u.enable(0),U.useFog&&u.enable(1),U.flatShading&&u.enable(2),U.logarithmicDepthBuffer&&u.enable(3),U.skinning&&u.enable(4),U.morphTargets&&u.enable(5),U.morphNormals&&u.enable(6),U.morphColors&&u.enable(7),U.premultipliedAlpha&&u.enable(8),U.shadowMapEnabled&&u.enable(9),U.useLegacyLights&&u.enable(10),U.doubleSided&&u.enable(11),U.flipSided&&u.enable(12),U.useDepthPacking&&u.enable(13),U.dithering&&u.enable(14),U.transmission&&u.enable(15),U.sheen&&u.enable(16),U.opaque&&u.enable(17),U.pointsUvs&&u.enable(18),U.decodeVideoTexture&&u.enable(19),U.alphaToCoverage&&u.enable(20),A.push(u.mask)}function I(A){const U=S[A.type];let le;if(U){const ue=Bi[U];le=K1.clone(ue.uniforms)}else le=A.uniforms;return le}function N(A,U){let le;for(let ue=0,z=p.length;ue<z;ue++){const J=p[ue];if(J.cacheKey===U){le=J,++le.usedTimes;break}}return le===void 0&&(le=new pP(t,U,A,o),p.push(le)),le}function P(A){if(--A.usedTimes===0){const U=p.indexOf(A);p[U]=p[p.length-1],p.pop(),A.destroy()}}function F(A){c.remove(A)}function K(){c.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:I,acquireProgram:N,releaseProgram:P,releaseShaderCache:F,programs:p,dispose:K}}function xP(){let t=new WeakMap;function e(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function n(o){t.delete(o)}function i(o,a,u){t.get(o)[a]=u}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function yP(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function kv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function zv(){const t=[];let e=0;const n=[],i=[],r=[];function o(){e=0,n.length=0,i.length=0,r.length=0}function a(d,m,_,x,S,y){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:_,groupOrder:x,renderOrder:d.renderOrder,z:S,group:y},t[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=_,g.groupOrder=x,g.renderOrder=d.renderOrder,g.z=S,g.group=y),e++,g}function u(d,m,_,x,S,y){const g=a(d,m,_,x,S,y);_.transmission>0?i.push(g):_.transparent===!0?r.push(g):n.push(g)}function c(d,m,_,x,S,y){const g=a(d,m,_,x,S,y);_.transmission>0?i.unshift(g):_.transparent===!0?r.unshift(g):n.unshift(g)}function h(d,m){n.length>1&&n.sort(d||yP),i.length>1&&i.sort(m||kv),r.length>1&&r.sort(m||kv)}function p(){for(let d=e,m=t.length;d<m;d++){const _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:u,unshift:c,finish:p,sort:h}}function SP(){let t=new WeakMap;function e(i,r){const o=t.get(i);let a;return o===void 0?(a=new zv,t.set(i,[a])):r>=o.length?(a=new zv,o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function MP(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new te,color:new xt};break;case"SpotLight":n={position:new te,direction:new te,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new te,color:new xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new te,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":n={color:new xt,position:new te,halfWidth:new te,halfHeight:new te};break}return t[e.id]=n,n}}}function EP(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let wP=0;function TP(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function AP(t,e){const n=new MP,i=EP(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new te);const o=new te,a=new jt,u=new jt;function c(p,d){let m=0,_=0,x=0;for(let le=0;le<9;le++)r.probe[le].set(0,0,0);let S=0,y=0,g=0,w=0,M=0,T=0,I=0,N=0,P=0,F=0,K=0;p.sort(TP);const A=d===!0?Math.PI:1;for(let le=0,ue=p.length;le<ue;le++){const z=p[le],J=z.color,Z=z.intensity,se=z.distance,O=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)m+=J.r*Z*A,_+=J.g*Z*A,x+=J.b*Z*A;else if(z.isLightProbe){for(let $=0;$<9;$++)r.probe[$].addScaledVector(z.sh.coefficients[$],Z);K++}else if(z.isDirectionalLight){const $=n.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity*A),z.castShadow){const H=z.shadow,ie=i.get(z);ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,r.directionalShadow[S]=ie,r.directionalShadowMap[S]=O,r.directionalShadowMatrix[S]=z.shadow.matrix,T++}r.directional[S]=$,S++}else if(z.isSpotLight){const $=n.get(z);$.position.setFromMatrixPosition(z.matrixWorld),$.color.copy(J).multiplyScalar(Z*A),$.distance=se,$.coneCos=Math.cos(z.angle),$.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),$.decay=z.decay,r.spot[g]=$;const H=z.shadow;if(z.map&&(r.spotLightMap[P]=z.map,P++,H.updateMatrices(z),z.castShadow&&F++),r.spotLightMatrix[g]=H.matrix,z.castShadow){const ie=i.get(z);ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,r.spotShadow[g]=ie,r.spotShadowMap[g]=O,N++}g++}else if(z.isRectAreaLight){const $=n.get(z);$.color.copy(J).multiplyScalar(Z),$.halfWidth.set(z.width*.5,0,0),$.halfHeight.set(0,z.height*.5,0),r.rectArea[w]=$,w++}else if(z.isPointLight){const $=n.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity*A),$.distance=z.distance,$.decay=z.decay,z.castShadow){const H=z.shadow,ie=i.get(z);ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,ie.shadowCameraNear=H.camera.near,ie.shadowCameraFar=H.camera.far,r.pointShadow[y]=ie,r.pointShadowMap[y]=O,r.pointShadowMatrix[y]=z.shadow.matrix,I++}r.point[y]=$,y++}else if(z.isHemisphereLight){const $=n.get(z);$.skyColor.copy(z.color).multiplyScalar(Z*A),$.groundColor.copy(z.groundColor).multiplyScalar(Z*A),r.hemi[M]=$,M++}}w>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_FLOAT_1,r.rectAreaLTC2=Te.LTC_FLOAT_2):(r.rectAreaLTC1=Te.LTC_HALF_1,r.rectAreaLTC2=Te.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_FLOAT_1,r.rectAreaLTC2=Te.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_HALF_1,r.rectAreaLTC2=Te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=m,r.ambient[1]=_,r.ambient[2]=x;const U=r.hash;(U.directionalLength!==S||U.pointLength!==y||U.spotLength!==g||U.rectAreaLength!==w||U.hemiLength!==M||U.numDirectionalShadows!==T||U.numPointShadows!==I||U.numSpotShadows!==N||U.numSpotMaps!==P||U.numLightProbes!==K)&&(r.directional.length=S,r.spot.length=g,r.rectArea.length=w,r.point.length=y,r.hemi.length=M,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.pointShadow.length=I,r.pointShadowMap.length=I,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=T,r.pointShadowMatrix.length=I,r.spotLightMatrix.length=N+P-F,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=K,U.directionalLength=S,U.pointLength=y,U.spotLength=g,U.rectAreaLength=w,U.hemiLength=M,U.numDirectionalShadows=T,U.numPointShadows=I,U.numSpotShadows=N,U.numSpotMaps=P,U.numLightProbes=K,r.version=wP++)}function h(p,d){let m=0,_=0,x=0,S=0,y=0;const g=d.matrixWorldInverse;for(let w=0,M=p.length;w<M;w++){const T=p[w];if(T.isDirectionalLight){const I=r.directional[m];I.direction.setFromMatrixPosition(T.matrixWorld),o.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(g),m++}else if(T.isSpotLight){const I=r.spot[x];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(T.matrixWorld),o.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(g),x++}else if(T.isRectAreaLight){const I=r.rectArea[S];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(g),u.identity(),a.copy(T.matrixWorld),a.premultiply(g),u.extractRotation(a),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),I.halfWidth.applyMatrix4(u),I.halfHeight.applyMatrix4(u),S++}else if(T.isPointLight){const I=r.point[_];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(g),_++}else if(T.isHemisphereLight){const I=r.hemi[y];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(g),y++}}}return{setup:c,setupView:h,state:r}}function Bv(t,e){const n=new AP(t,e),i=[],r=[];function o(){i.length=0,r.length=0}function a(d){i.push(d)}function u(d){r.push(d)}function c(d){n.setup(i,d)}function h(d){n.setupView(i,d)}return{init:o,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:u}}function bP(t,e){let n=new WeakMap;function i(o,a=0){const u=n.get(o);let c;return u===void 0?(c=new Bv(t,e),n.set(o,[c])):a>=u.length?(c=new Bv(t,e),u.push(c)):c=u[a],c}function r(){n=new WeakMap}return{get:i,dispose:r}}class CP extends Ul{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=a1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class LP extends Ul{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const PP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RP=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function IP(t,e,n){let i=new iS;const r=new gt,o=new gt,a=new pn,u=new CP({depthPacking:l1}),c=new LP,h={},p=n.maxTextureSize,d={[ts]:Wn,[Wn]:ts,[Gi]:Gi},m=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:PP,fragmentShader:RP}),_=m.clone();_.defines.HORIZONTAL_PASS=1;const x=new as;x.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Yn(x,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dy;let g=this.type;this.render=function(N,P,F){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;const K=t.getRenderTarget(),A=t.getActiveCubeFace(),U=t.getActiveMipmapLevel(),le=t.state;le.setBlending($r),le.buffers.color.setClear(1,1,1,1),le.buffers.depth.setTest(!0),le.setScissorTest(!1);const ue=g!==ir&&this.type===ir,z=g===ir&&this.type!==ir;for(let J=0,Z=N.length;J<Z;J++){const se=N[J],O=se.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const $=O.getFrameExtents();if(r.multiply($),o.copy(O.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(o.x=Math.floor(p/$.x),r.x=o.x*$.x,O.mapSize.x=o.x),r.y>p&&(o.y=Math.floor(p/$.y),r.y=o.y*$.y,O.mapSize.y=o.y)),O.map===null||ue===!0||z===!0){const ie=this.type!==ir?{minFilter:wn,magFilter:wn}:{};O.map!==null&&O.map.dispose(),O.map=new Gs(r.x,r.y,ie),O.map.texture.name=se.name+".shadowMap",O.camera.updateProjectionMatrix()}t.setRenderTarget(O.map),t.clear();const H=O.getViewportCount();for(let ie=0;ie<H;ie++){const pe=O.getViewport(ie);a.set(o.x*pe.x,o.y*pe.y,o.x*pe.z,o.y*pe.w),le.viewport(a),O.updateMatrices(se,ie),i=O.getFrustum(),T(P,F,O.camera,se,this.type)}O.isPointLightShadow!==!0&&this.type===ir&&w(O,F),O.needsUpdate=!1}g=this.type,y.needsUpdate=!1,t.setRenderTarget(K,A,U)};function w(N,P){const F=e.update(S);m.defines.VSM_SAMPLES!==N.blurSamples&&(m.defines.VSM_SAMPLES=N.blurSamples,_.defines.VSM_SAMPLES=N.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Gs(r.x,r.y)),m.uniforms.shadow_pass.value=N.map.texture,m.uniforms.resolution.value=N.mapSize,m.uniforms.radius.value=N.radius,t.setRenderTarget(N.mapPass),t.clear(),t.renderBufferDirect(P,null,F,m,S,null),_.uniforms.shadow_pass.value=N.mapPass.texture,_.uniforms.resolution.value=N.mapSize,_.uniforms.radius.value=N.radius,t.setRenderTarget(N.map),t.clear(),t.renderBufferDirect(P,null,F,_,S,null)}function M(N,P,F,K){let A=null;const U=F.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(U!==void 0)A=U;else if(A=F.isPointLight===!0?c:u,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const le=A.uuid,ue=P.uuid;let z=h[le];z===void 0&&(z={},h[le]=z);let J=z[ue];J===void 0&&(J=A.clone(),z[ue]=J,P.addEventListener("dispose",I)),A=J}if(A.visible=P.visible,A.wireframe=P.wireframe,K===ir?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:d[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const le=t.properties.get(A);le.light=F}return A}function T(N,P,F,K,A){if(N.visible===!1)return;if(N.layers.test(P.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&A===ir)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,N.matrixWorld);const ue=e.update(N),z=N.material;if(Array.isArray(z)){const J=ue.groups;for(let Z=0,se=J.length;Z<se;Z++){const O=J[Z],$=z[O.materialIndex];if($&&$.visible){const H=M(N,$,K,A);N.onBeforeShadow(t,N,P,F,ue,H,O),t.renderBufferDirect(F,null,ue,H,N,O),N.onAfterShadow(t,N,P,F,ue,H,O)}}}else if(z.visible){const J=M(N,z,K,A);N.onBeforeShadow(t,N,P,F,ue,J,null),t.renderBufferDirect(F,null,ue,J,N,null),N.onAfterShadow(t,N,P,F,ue,J,null)}}const le=N.children;for(let ue=0,z=le.length;ue<z;ue++)T(le[ue],P,F,K,A)}function I(N){N.target.removeEventListener("dispose",I);for(const F in h){const K=h[F],A=N.target.uuid;A in K&&(K[A].dispose(),delete K[A])}}}function NP(t,e,n){const i=n.isWebGL2;function r(){let G=!1;const be=new pn;let ee=null;const we=new pn(0,0,0,0);return{setMask:function(Ce){ee!==Ce&&!G&&(t.colorMask(Ce,Ce,Ce,Ce),ee=Ce)},setLocked:function(Ce){G=Ce},setClear:function(Ce,ut,wt,qt,_n){_n===!0&&(Ce*=qt,ut*=qt,wt*=qt),be.set(Ce,ut,wt,qt),we.equals(be)===!1&&(t.clearColor(Ce,ut,wt,qt),we.copy(be))},reset:function(){G=!1,ee=null,we.set(-1,0,0,0)}}}function o(){let G=!1,be=null,ee=null,we=null;return{setTest:function(Ce){Ce?De(t.DEPTH_TEST):xe(t.DEPTH_TEST)},setMask:function(Ce){be!==Ce&&!G&&(t.depthMask(Ce),be=Ce)},setFunc:function(Ce){if(ee!==Ce){switch(Ce){case UT:t.depthFunc(t.NEVER);break;case OT:t.depthFunc(t.ALWAYS);break;case FT:t.depthFunc(t.LESS);break;case Pc:t.depthFunc(t.LEQUAL);break;case kT:t.depthFunc(t.EQUAL);break;case zT:t.depthFunc(t.GEQUAL);break;case BT:t.depthFunc(t.GREATER);break;case HT:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ee=Ce}},setLocked:function(Ce){G=Ce},setClear:function(Ce){we!==Ce&&(t.clearDepth(Ce),we=Ce)},reset:function(){G=!1,be=null,ee=null,we=null}}}function a(){let G=!1,be=null,ee=null,we=null,Ce=null,ut=null,wt=null,qt=null,_n=null;return{setTest:function(Tt){G||(Tt?De(t.STENCIL_TEST):xe(t.STENCIL_TEST))},setMask:function(Tt){be!==Tt&&!G&&(t.stencilMask(Tt),be=Tt)},setFunc:function(Tt,un,ni){(ee!==Tt||we!==un||Ce!==ni)&&(t.stencilFunc(Tt,un,ni),ee=Tt,we=un,Ce=ni)},setOp:function(Tt,un,ni){(ut!==Tt||wt!==un||qt!==ni)&&(t.stencilOp(Tt,un,ni),ut=Tt,wt=un,qt=ni)},setLocked:function(Tt){G=Tt},setClear:function(Tt){_n!==Tt&&(t.clearStencil(Tt),_n=Tt)},reset:function(){G=!1,be=null,ee=null,we=null,Ce=null,ut=null,wt=null,qt=null,_n=null}}}const u=new r,c=new o,h=new a,p=new WeakMap,d=new WeakMap;let m={},_={},x=new WeakMap,S=[],y=null,g=!1,w=null,M=null,T=null,I=null,N=null,P=null,F=null,K=new xt(0,0,0),A=0,U=!1,le=null,ue=null,z=null,J=null,Z=null;const se=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,$=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=$>=2);let ie=null,pe={};const Ie=t.getParameter(t.SCISSOR_BOX),W=t.getParameter(t.VIEWPORT),ae=new pn().fromArray(Ie),ce=new pn().fromArray(W);function Fe(G,be,ee,we){const Ce=new Uint8Array(4),ut=t.createTexture();t.bindTexture(G,ut),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let wt=0;wt<ee;wt++)i&&(G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY)?t.texImage3D(be,0,t.RGBA,1,1,we,0,t.RGBA,t.UNSIGNED_BYTE,Ce):t.texImage2D(be+wt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ce);return ut}const Ne={};Ne[t.TEXTURE_2D]=Fe(t.TEXTURE_2D,t.TEXTURE_2D,1),Ne[t.TEXTURE_CUBE_MAP]=Fe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ne[t.TEXTURE_2D_ARRAY]=Fe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ne[t.TEXTURE_3D]=Fe(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),u.setClear(0,0,0,1),c.setClear(1),h.setClear(0),De(t.DEPTH_TEST),c.setFunc(Pc),he(!1),me(y_),De(t.CULL_FACE),Me($r);function De(G){m[G]!==!0&&(t.enable(G),m[G]=!0)}function xe(G){m[G]!==!1&&(t.disable(G),m[G]=!1)}function ye(G,be){return _[G]!==be?(t.bindFramebuffer(G,be),_[G]=be,i&&(G===t.DRAW_FRAMEBUFFER&&(_[t.FRAMEBUFFER]=be),G===t.FRAMEBUFFER&&(_[t.DRAW_FRAMEBUFFER]=be)),!0):!1}function B(G,be){let ee=S,we=!1;if(G){ee=x.get(be),ee===void 0&&(ee=[],x.set(be,ee));const Ce=G.textures;if(ee.length!==Ce.length||ee[0]!==t.COLOR_ATTACHMENT0){for(let ut=0,wt=Ce.length;ut<wt;ut++)ee[ut]=t.COLOR_ATTACHMENT0+ut;ee.length=Ce.length,we=!0}}else ee[0]!==t.BACK&&(ee[0]=t.BACK,we=!0);if(we)if(n.isWebGL2)t.drawBuffers(ee);else if(e.has("WEBGL_draw_buffers")===!0)e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ee);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Xe(G){return y!==G?(t.useProgram(G),y=G,!0):!1}const Se={[bs]:t.FUNC_ADD,[yT]:t.FUNC_SUBTRACT,[ST]:t.FUNC_REVERSE_SUBTRACT};if(i)Se[w_]=t.MIN,Se[T_]=t.MAX;else{const G=e.get("EXT_blend_minmax");G!==null&&(Se[w_]=G.MIN_EXT,Se[T_]=G.MAX_EXT)}const Re={[MT]:t.ZERO,[ET]:t.ONE,[wT]:t.SRC_COLOR,[jd]:t.SRC_ALPHA,[PT]:t.SRC_ALPHA_SATURATE,[CT]:t.DST_COLOR,[AT]:t.DST_ALPHA,[TT]:t.ONE_MINUS_SRC_COLOR,[Xd]:t.ONE_MINUS_SRC_ALPHA,[LT]:t.ONE_MINUS_DST_COLOR,[bT]:t.ONE_MINUS_DST_ALPHA,[RT]:t.CONSTANT_COLOR,[IT]:t.ONE_MINUS_CONSTANT_COLOR,[NT]:t.CONSTANT_ALPHA,[DT]:t.ONE_MINUS_CONSTANT_ALPHA};function Me(G,be,ee,we,Ce,ut,wt,qt,_n,Tt){if(G===$r){g===!0&&(xe(t.BLEND),g=!1);return}if(g===!1&&(De(t.BLEND),g=!0),G!==xT){if(G!==w||Tt!==U){if((M!==bs||N!==bs)&&(t.blendEquation(t.FUNC_ADD),M=bs,N=bs),Tt)switch(G){case Wo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case S_:t.blendFunc(t.ONE,t.ONE);break;case M_:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case E_:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Wo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case S_:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case M_:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case E_:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}T=null,I=null,P=null,F=null,K.set(0,0,0),A=0,w=G,U=Tt}return}Ce=Ce||be,ut=ut||ee,wt=wt||we,(be!==M||Ce!==N)&&(t.blendEquationSeparate(Se[be],Se[Ce]),M=be,N=Ce),(ee!==T||we!==I||ut!==P||wt!==F)&&(t.blendFuncSeparate(Re[ee],Re[we],Re[ut],Re[wt]),T=ee,I=we,P=ut,F=wt),(qt.equals(K)===!1||_n!==A)&&(t.blendColor(qt.r,qt.g,qt.b,_n),K.copy(qt),A=_n),w=G,U=!1}function Be(G,be){G.side===Gi?xe(t.CULL_FACE):De(t.CULL_FACE);let ee=G.side===Wn;be&&(ee=!ee),he(ee),G.blending===Wo&&G.transparent===!1?Me($r):Me(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),u.setMask(G.colorWrite);const we=G.stencilWrite;h.setTest(we),we&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),D(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?De(t.SAMPLE_ALPHA_TO_COVERAGE):xe(t.SAMPLE_ALPHA_TO_COVERAGE)}function he(G){le!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),le=G)}function me(G){G!==gT?(De(t.CULL_FACE),G!==ue&&(G===y_?t.cullFace(t.BACK):G===_T?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):xe(t.CULL_FACE),ue=G}function Oe(G){G!==z&&(O&&t.lineWidth(G),z=G)}function D(G,be,ee){G?(De(t.POLYGON_OFFSET_FILL),(J!==be||Z!==ee)&&(t.polygonOffset(be,ee),J=be,Z=ee)):xe(t.POLYGON_OFFSET_FILL)}function b(G){G?De(t.SCISSOR_TEST):xe(t.SCISSOR_TEST)}function Y(G){G===void 0&&(G=t.TEXTURE0+se-1),ie!==G&&(t.activeTexture(G),ie=G)}function oe(G,be,ee){ee===void 0&&(ie===null?ee=t.TEXTURE0+se-1:ee=ie);let we=pe[ee];we===void 0&&(we={type:void 0,texture:void 0},pe[ee]=we),(we.type!==G||we.texture!==be)&&(ie!==ee&&(t.activeTexture(ee),ie=ee),t.bindTexture(G,be||Ne[G]),we.type=G,we.texture=be)}function ge(){const G=pe[ie];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function de(){try{t.compressedTexImage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{t.compressedTexImage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ze(){try{t.texSubImage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{t.texSubImage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Je(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{t.texStorage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{t.texStorage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(){try{t.texImage2D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{t.texImage3D.apply(t,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function He(G){ae.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),ae.copy(G))}function ke(G){ce.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),ce.copy(G))}function ft(G,be){let ee=d.get(be);ee===void 0&&(ee=new WeakMap,d.set(be,ee));let we=ee.get(G);we===void 0&&(we=t.getUniformBlockIndex(be,G.name),ee.set(G,we))}function nt(G,be){const we=d.get(be).get(G);p.get(be)!==we&&(t.uniformBlockBinding(be,we,G.__bindingPointIndex),p.set(be,we))}function bt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),m={},ie=null,pe={},_={},x=new WeakMap,S=[],y=null,g=!1,w=null,M=null,T=null,I=null,N=null,P=null,F=null,K=new xt(0,0,0),A=0,U=!1,le=null,ue=null,z=null,J=null,Z=null,ae.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),u.reset(),c.reset(),h.reset()}return{buffers:{color:u,depth:c,stencil:h},enable:De,disable:xe,bindFramebuffer:ye,drawBuffers:B,useProgram:Xe,setBlending:Me,setMaterial:Be,setFlipSided:he,setCullFace:me,setLineWidth:Oe,setPolygonOffset:D,setScissorTest:b,activeTexture:Y,bindTexture:oe,unbindTexture:ge,compressedTexImage2D:de,compressedTexImage3D:qe,texImage2D:tt,texImage3D:We,updateUBOMapping:ft,uniformBlockBinding:nt,texStorage2D:ve,texStorage3D:yt,texSubImage2D:Ze,texSubImage3D:Ee,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Je,scissor:He,viewport:ke,reset:bt}}function DP(t,e,n,i,r,o,a){const u=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new gt,d=new WeakMap;let m;const _=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(D,b){return x?new OffscreenCanvas(D,b):kc("canvas")}function y(D,b,Y,oe){let ge=1;const de=Oe(D);if((de.width>oe||de.height>oe)&&(ge=oe/Math.max(de.width,de.height)),ge<1||b===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const qe=b?Fc:Math.floor,Ze=qe(ge*de.width),Ee=qe(ge*de.height);m===void 0&&(m=S(Ze,Ee));const Ae=Y?S(Ze,Ee):m;return Ae.width=Ze,Ae.height=Ee,Ae.getContext("2d").drawImage(D,0,0,Ze,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ze+"x"+Ee+")."),Ae}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function g(D){const b=Oe(D);return Kd(b.width)&&Kd(b.height)}function w(D){return u?!1:D.wrapS!==mi||D.wrapT!==mi||D.minFilter!==wn&&D.minFilter!==Nn}function M(D,b){return D.generateMipmaps&&b&&D.minFilter!==wn&&D.minFilter!==Nn}function T(D){t.generateMipmap(D)}function I(D,b,Y,oe,ge=!1){if(u===!1)return b;if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let de=b;if(b===t.RED&&(Y===t.FLOAT&&(de=t.R32F),Y===t.HALF_FLOAT&&(de=t.R16F),Y===t.UNSIGNED_BYTE&&(de=t.R8)),b===t.RED_INTEGER&&(Y===t.UNSIGNED_BYTE&&(de=t.R8UI),Y===t.UNSIGNED_SHORT&&(de=t.R16UI),Y===t.UNSIGNED_INT&&(de=t.R32UI),Y===t.BYTE&&(de=t.R8I),Y===t.SHORT&&(de=t.R16I),Y===t.INT&&(de=t.R32I)),b===t.RG&&(Y===t.FLOAT&&(de=t.RG32F),Y===t.HALF_FLOAT&&(de=t.RG16F),Y===t.UNSIGNED_BYTE&&(de=t.RG8)),b===t.RG_INTEGER&&(Y===t.UNSIGNED_BYTE&&(de=t.RG8UI),Y===t.UNSIGNED_SHORT&&(de=t.RG16UI),Y===t.UNSIGNED_INT&&(de=t.RG32UI),Y===t.BYTE&&(de=t.RG8I),Y===t.SHORT&&(de=t.RG16I),Y===t.INT&&(de=t.RG32I)),b===t.RGBA){const qe=ge?Nc:At.getTransfer(oe);Y===t.FLOAT&&(de=t.RGBA32F),Y===t.HALF_FLOAT&&(de=t.RGBA16F),Y===t.UNSIGNED_BYTE&&(de=qe===It?t.SRGB8_ALPHA8:t.RGBA8),Y===t.UNSIGNED_SHORT_4_4_4_4&&(de=t.RGBA4),Y===t.UNSIGNED_SHORT_5_5_5_1&&(de=t.RGB5_A1)}return(de===t.R16F||de===t.R32F||de===t.RG16F||de===t.RG32F||de===t.RGBA16F||de===t.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function N(D,b,Y){return M(D,Y)===!0||D.isFramebufferTexture&&D.minFilter!==wn&&D.minFilter!==Nn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function P(D){return D===wn||D===Yd||D===vo?t.NEAREST:t.LINEAR}function F(D){const b=D.target;b.removeEventListener("dispose",F),A(b),b.isVideoTexture&&d.delete(b)}function K(D){const b=D.target;b.removeEventListener("dispose",K),le(b)}function A(D){const b=i.get(D);if(b.__webglInit===void 0)return;const Y=D.source,oe=_.get(Y);if(oe){const ge=oe[b.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&U(D),Object.keys(oe).length===0&&_.delete(Y)}i.remove(D)}function U(D){const b=i.get(D);t.deleteTexture(b.__webglTexture);const Y=D.source,oe=_.get(Y);delete oe[b.__cacheKey],a.memory.textures--}function le(D){const b=i.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let ge=0;ge<b.__webglFramebuffer[oe].length;ge++)t.deleteFramebuffer(b.__webglFramebuffer[oe][ge]);else t.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)t.deleteFramebuffer(b.__webglFramebuffer[oe]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Y=D.textures;for(let oe=0,ge=Y.length;oe<ge;oe++){const de=i.get(Y[oe]);de.__webglTexture&&(t.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(Y[oe])}i.remove(D)}let ue=0;function z(){ue=0}function J(){const D=ue;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),ue+=1,D}function Z(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function se(D,b){const Y=i.get(D);if(D.isVideoTexture&&he(D),D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){const oe=D.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(Y,D,b);return}}n.bindTexture(t.TEXTURE_2D,Y.__webglTexture,t.TEXTURE0+b)}function O(D,b){const Y=i.get(D);if(D.version>0&&Y.__version!==D.version){ce(Y,D,b);return}n.bindTexture(t.TEXTURE_2D_ARRAY,Y.__webglTexture,t.TEXTURE0+b)}function $(D,b){const Y=i.get(D);if(D.version>0&&Y.__version!==D.version){ce(Y,D,b);return}n.bindTexture(t.TEXTURE_3D,Y.__webglTexture,t.TEXTURE0+b)}function H(D,b){const Y=i.get(D);if(D.version>0&&Y.__version!==D.version){Fe(Y,D,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture,t.TEXTURE0+b)}const ie={[Rc]:t.REPEAT,[mi]:t.CLAMP_TO_EDGE,[Ic]:t.MIRRORED_REPEAT},pe={[wn]:t.NEAREST,[Yd]:t.NEAREST_MIPMAP_NEAREST,[vo]:t.NEAREST_MIPMAP_LINEAR,[Nn]:t.LINEAR,[nc]:t.LINEAR_MIPMAP_NEAREST,[Fr]:t.LINEAR_MIPMAP_LINEAR},Ie={[c1]:t.NEVER,[g1]:t.ALWAYS,[h1]:t.LESS,[jy]:t.LEQUAL,[f1]:t.EQUAL,[m1]:t.GEQUAL,[d1]:t.GREATER,[p1]:t.NOTEQUAL};function W(D,b,Y){if(b.type===ar&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Nn||b.magFilter===nc||b.magFilter===vo||b.magFilter===Fr||b.minFilter===Nn||b.minFilter===nc||b.minFilter===vo||b.minFilter===Fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Y?(t.texParameteri(D,t.TEXTURE_WRAP_S,ie[b.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,ie[b.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,ie[b.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,pe[b.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,pe[b.minFilter])):(t.texParameteri(D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(b.wrapS!==mi||b.wrapT!==mi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(D,t.TEXTURE_MAG_FILTER,P(b.magFilter)),t.texParameteri(D,t.TEXTURE_MIN_FILTER,P(b.minFilter)),b.minFilter!==wn&&b.minFilter!==Nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wn||b.minFilter!==vo&&b.minFilter!==Fr||b.type===ar&&e.has("OES_texture_float_linear")===!1||u===!1&&b.type===Sl&&e.has("OES_texture_half_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const oe=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ae(D,b){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",F));const oe=b.source;let ge=_.get(oe);ge===void 0&&(ge={},_.set(oe,ge));const de=Z(b);if(de!==D.__cacheKey){ge[de]===void 0&&(ge[de]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ge[de].usedTimes++;const qe=ge[D.__cacheKey];qe!==void 0&&(ge[D.__cacheKey].usedTimes--,qe.usedTimes===0&&U(b)),D.__cacheKey=de,D.__webglTexture=ge[de].texture}return Y}function ce(D,b,Y){let oe=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(oe=t.TEXTURE_3D);const ge=ae(D,b),de=b.source;n.bindTexture(oe,D.__webglTexture,t.TEXTURE0+Y);const qe=i.get(de);if(de.version!==qe.__version||ge===!0){n.activeTexture(t.TEXTURE0+Y);const Ze=At.getPrimaries(At.workingColorSpace),Ee=b.colorSpace===lr?null:At.getPrimaries(b.colorSpace),Ae=b.colorSpace===lr||Ze===Ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Je=w(b)&&g(b.image)===!1;let ve=y(b.image,Je,!1,r.maxTextureSize);ve=me(b,ve);const yt=g(ve)||u,tt=o.convert(b.format,b.colorSpace);let We=o.convert(b.type),He=I(b.internalFormat,tt,We,b.colorSpace,b.isVideoTexture);W(oe,b,yt);let ke;const ft=b.mipmaps,nt=u&&b.isVideoTexture!==!0&&He!==Vy,bt=qe.__version===void 0||ge===!0,G=de.dataReady,be=N(b,ve,yt);if(b.isDepthTexture)He=t.DEPTH_COMPONENT,u?b.type===ar?He=t.DEPTH_COMPONENT32F:b.type===kr?He=t.DEPTH_COMPONENT24:b.type===Ds?He=t.DEPTH24_STENCIL8:He=t.DEPTH_COMPONENT16:b.type===ar&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Us&&He===t.DEPTH_COMPONENT&&b.type!==lm&&b.type!==kr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=kr,We=o.convert(b.type)),b.format===na&&He===t.DEPTH_COMPONENT&&(He=t.DEPTH_STENCIL,b.type!==Ds&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Ds,We=o.convert(b.type))),bt&&(nt?n.texStorage2D(t.TEXTURE_2D,1,He,ve.width,ve.height):n.texImage2D(t.TEXTURE_2D,0,He,ve.width,ve.height,0,tt,We,null));else if(b.isDataTexture)if(ft.length>0&&yt){nt&&bt&&n.texStorage2D(t.TEXTURE_2D,be,He,ft[0].width,ft[0].height);for(let ee=0,we=ft.length;ee<we;ee++)ke=ft[ee],nt?G&&n.texSubImage2D(t.TEXTURE_2D,ee,0,0,ke.width,ke.height,tt,We,ke.data):n.texImage2D(t.TEXTURE_2D,ee,He,ke.width,ke.height,0,tt,We,ke.data);b.generateMipmaps=!1}else nt?(bt&&n.texStorage2D(t.TEXTURE_2D,be,He,ve.width,ve.height),G&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve.width,ve.height,tt,We,ve.data)):n.texImage2D(t.TEXTURE_2D,0,He,ve.width,ve.height,0,tt,We,ve.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){nt&&bt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,He,ft[0].width,ft[0].height,ve.depth);for(let ee=0,we=ft.length;ee<we;ee++)ke=ft[ee],b.format!==gi?tt!==null?nt?G&&n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,ke.width,ke.height,ve.depth,tt,ke.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ee,He,ke.width,ke.height,ve.depth,0,ke.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?G&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,ke.width,ke.height,ve.depth,tt,We,ke.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ee,He,ke.width,ke.height,ve.depth,0,tt,We,ke.data)}else{nt&&bt&&n.texStorage2D(t.TEXTURE_2D,be,He,ft[0].width,ft[0].height);for(let ee=0,we=ft.length;ee<we;ee++)ke=ft[ee],b.format!==gi?tt!==null?nt?G&&n.compressedTexSubImage2D(t.TEXTURE_2D,ee,0,0,ke.width,ke.height,tt,ke.data):n.compressedTexImage2D(t.TEXTURE_2D,ee,He,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?G&&n.texSubImage2D(t.TEXTURE_2D,ee,0,0,ke.width,ke.height,tt,We,ke.data):n.texImage2D(t.TEXTURE_2D,ee,He,ke.width,ke.height,0,tt,We,ke.data)}else if(b.isDataArrayTexture)nt?(bt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,He,ve.width,ve.height,ve.depth),G&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,tt,We,ve.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,He,ve.width,ve.height,ve.depth,0,tt,We,ve.data);else if(b.isData3DTexture)nt?(bt&&n.texStorage3D(t.TEXTURE_3D,be,He,ve.width,ve.height,ve.depth),G&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,tt,We,ve.data)):n.texImage3D(t.TEXTURE_3D,0,He,ve.width,ve.height,ve.depth,0,tt,We,ve.data);else if(b.isFramebufferTexture){if(bt)if(nt)n.texStorage2D(t.TEXTURE_2D,be,He,ve.width,ve.height);else{let ee=ve.width,we=ve.height;for(let Ce=0;Ce<be;Ce++)n.texImage2D(t.TEXTURE_2D,Ce,He,ee,we,0,tt,We,null),ee>>=1,we>>=1}}else if(ft.length>0&&yt){if(nt&&bt){const ee=Oe(ft[0]);n.texStorage2D(t.TEXTURE_2D,be,He,ee.width,ee.height)}for(let ee=0,we=ft.length;ee<we;ee++)ke=ft[ee],nt?G&&n.texSubImage2D(t.TEXTURE_2D,ee,0,0,tt,We,ke):n.texImage2D(t.TEXTURE_2D,ee,He,tt,We,ke);b.generateMipmaps=!1}else if(nt){if(bt){const ee=Oe(ve);n.texStorage2D(t.TEXTURE_2D,be,He,ee.width,ee.height)}G&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,tt,We,ve)}else n.texImage2D(t.TEXTURE_2D,0,He,tt,We,ve);M(b,yt)&&T(oe),qe.__version=de.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Fe(D,b,Y){if(b.image.length!==6)return;const oe=ae(D,b),ge=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+Y);const de=i.get(ge);if(ge.version!==de.__version||oe===!0){n.activeTexture(t.TEXTURE0+Y);const qe=At.getPrimaries(At.workingColorSpace),Ze=b.colorSpace===lr?null:At.getPrimaries(b.colorSpace),Ee=b.colorSpace===lr||qe===Ze?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Ae=b.isCompressedTexture||b.image[0].isCompressedTexture,Je=b.image[0]&&b.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Ae&&!Je?ve[ee]=y(b.image[ee],!1,!0,r.maxCubemapSize):ve[ee]=Je?b.image[ee].image:b.image[ee],ve[ee]=me(b,ve[ee]);const yt=ve[0],tt=g(yt)||u,We=o.convert(b.format,b.colorSpace),He=o.convert(b.type),ke=I(b.internalFormat,We,He,b.colorSpace),ft=u&&b.isVideoTexture!==!0,nt=de.__version===void 0||oe===!0,bt=ge.dataReady;let G=N(b,yt,tt);W(t.TEXTURE_CUBE_MAP,b,tt);let be;if(Ae){ft&&nt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,G,ke,yt.width,yt.height);for(let ee=0;ee<6;ee++){be=ve[ee].mipmaps;for(let we=0;we<be.length;we++){const Ce=be[we];b.format!==gi?We!==null?ft?bt&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Ce.width,Ce.height,We,Ce.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,ke,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?bt&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Ce.width,Ce.height,We,He,Ce.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,ke,Ce.width,Ce.height,0,We,He,Ce.data)}}}else{if(be=b.mipmaps,ft&&nt){be.length>0&&G++;const ee=Oe(ve[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,G,ke,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(Je){ft?bt&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,We,He,ve[ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ke,ve[ee].width,ve[ee].height,0,We,He,ve[ee].data);for(let we=0;we<be.length;we++){const ut=be[we].image[ee].image;ft?bt&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,ut.width,ut.height,We,He,ut.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,ke,ut.width,ut.height,0,We,He,ut.data)}}else{ft?bt&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,We,He,ve[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ke,We,He,ve[ee]);for(let we=0;we<be.length;we++){const Ce=be[we];ft?bt&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,We,He,Ce.image[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,ke,We,He,Ce.image[ee])}}}M(b,tt)&&T(t.TEXTURE_CUBE_MAP),de.__version=ge.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Ne(D,b,Y,oe,ge,de){const qe=o.convert(Y.format,Y.colorSpace),Ze=o.convert(Y.type),Ee=I(Y.internalFormat,qe,Ze,Y.colorSpace);if(!i.get(b).__hasExternalTextures){const Je=Math.max(1,b.width>>de),ve=Math.max(1,b.height>>de);ge===t.TEXTURE_3D||ge===t.TEXTURE_2D_ARRAY?n.texImage3D(ge,de,Ee,Je,ve,b.depth,0,qe,Ze,null):n.texImage2D(ge,de,Ee,Je,ve,0,qe,Ze,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),Be(b)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,ge,i.get(Y).__webglTexture,0,Me(b)):(ge===t.TEXTURE_2D||ge>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,ge,i.get(Y).__webglTexture,de),n.bindFramebuffer(t.FRAMEBUFFER,null)}function De(D,b,Y){if(t.bindRenderbuffer(t.RENDERBUFFER,D),b.depthBuffer&&!b.stencilBuffer){let oe=u===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(Y||Be(b)){const ge=b.depthTexture;ge&&ge.isDepthTexture&&(ge.type===ar?oe=t.DEPTH_COMPONENT32F:ge.type===kr&&(oe=t.DEPTH_COMPONENT24));const de=Me(b);Be(b)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,de,oe,b.width,b.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,de,oe,b.width,b.height)}else t.renderbufferStorage(t.RENDERBUFFER,oe,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,D)}else if(b.depthBuffer&&b.stencilBuffer){const oe=Me(b);Y&&Be(b)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,oe,t.DEPTH24_STENCIL8,b.width,b.height):Be(b)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,oe,t.DEPTH24_STENCIL8,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,D)}else{const oe=b.textures;for(let ge=0;ge<oe.length;ge++){const de=oe[ge],qe=o.convert(de.format,de.colorSpace),Ze=o.convert(de.type),Ee=I(de.internalFormat,qe,Ze,de.colorSpace),Ae=Me(b);Y&&Be(b)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ae,Ee,b.width,b.height):Be(b)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ae,Ee,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,Ee,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function xe(D,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),se(b.depthTexture,0);const oe=i.get(b.depthTexture).__webglTexture,ge=Me(b);if(b.depthTexture.format===Us)Be(b)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,oe,0,ge):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,oe,0);else if(b.depthTexture.format===na)Be(b)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,oe,0,ge):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function ye(D){const b=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!b.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");xe(b.__webglFramebuffer,D)}else if(Y){b.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[oe]),b.__webglDepthbuffer[oe]=t.createRenderbuffer(),De(b.__webglDepthbuffer[oe],D,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=t.createRenderbuffer(),De(b.__webglDepthbuffer,D,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function B(D,b,Y){const oe=i.get(D);b!==void 0&&Ne(oe.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Y!==void 0&&ye(D)}function Xe(D){const b=D.texture,Y=i.get(D),oe=i.get(b);D.addEventListener("dispose",K);const ge=D.textures,de=D.isWebGLCubeRenderTarget===!0,qe=ge.length>1,Ze=g(D)||u;if(qe||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=b.version,a.memory.textures++),de){Y.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(u&&b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[Ee]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)Y.__webglFramebuffer[Ee][Ae]=t.createFramebuffer()}else Y.__webglFramebuffer[Ee]=t.createFramebuffer()}else{if(u&&b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)Y.__webglFramebuffer[Ee]=t.createFramebuffer()}else Y.__webglFramebuffer=t.createFramebuffer();if(qe)if(r.drawBuffers)for(let Ee=0,Ae=ge.length;Ee<Ae;Ee++){const Je=i.get(ge[Ee]);Je.__webglTexture===void 0&&(Je.__webglTexture=t.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(u&&D.samples>0&&Be(D)===!1){Y.__webglMultisampledFramebuffer=t.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ee=0;Ee<ge.length;Ee++){const Ae=ge[Ee];Y.__webglColorRenderbuffer[Ee]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Y.__webglColorRenderbuffer[Ee]);const Je=o.convert(Ae.format,Ae.colorSpace),ve=o.convert(Ae.type),yt=I(Ae.internalFormat,Je,ve,Ae.colorSpace,D.isXRRenderTarget===!0),tt=Me(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,tt,yt,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.RENDERBUFFER,Y.__webglColorRenderbuffer[Ee])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=t.createRenderbuffer(),De(Y.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(de){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),W(t.TEXTURE_CUBE_MAP,b,Ze);for(let Ee=0;Ee<6;Ee++)if(u&&b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)Ne(Y.__webglFramebuffer[Ee][Ae],D,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ae);else Ne(Y.__webglFramebuffer[Ee],D,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);M(b,Ze)&&T(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(qe){for(let Ee=0,Ae=ge.length;Ee<Ae;Ee++){const Je=ge[Ee],ve=i.get(Je);n.bindTexture(t.TEXTURE_2D,ve.__webglTexture),W(t.TEXTURE_2D,Je,Ze),Ne(Y.__webglFramebuffer,D,Je,t.COLOR_ATTACHMENT0+Ee,t.TEXTURE_2D,0),M(Je,Ze)&&T(t.TEXTURE_2D)}n.unbindTexture()}else{let Ee=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(u?Ee=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(Ee,oe.__webglTexture),W(Ee,b,Ze),u&&b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)Ne(Y.__webglFramebuffer[Ae],D,b,t.COLOR_ATTACHMENT0,Ee,Ae);else Ne(Y.__webglFramebuffer,D,b,t.COLOR_ATTACHMENT0,Ee,0);M(b,Ze)&&T(Ee),n.unbindTexture()}D.depthBuffer&&ye(D)}function Se(D){const b=g(D)||u,Y=D.textures;for(let oe=0,ge=Y.length;oe<ge;oe++){const de=Y[oe];if(M(de,b)){const qe=D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,Ze=i.get(de).__webglTexture;n.bindTexture(qe,Ze),T(qe),n.unbindTexture()}}}function Re(D){if(u&&D.samples>0&&Be(D)===!1){const b=D.textures,Y=D.width,oe=D.height;let ge=t.COLOR_BUFFER_BIT;const de=[],qe=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ze=i.get(D),Ee=b.length>1;if(Ee)for(let Ae=0;Ae<b.length;Ae++)n.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Ae=0;Ae<b.length;Ae++){de.push(t.COLOR_ATTACHMENT0+Ae),D.depthBuffer&&de.push(qe);const Je=Ze.__ignoreDepthValues!==void 0?Ze.__ignoreDepthValues:!1;if(Je===!1&&(D.depthBuffer&&(ge|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&(ge|=t.STENCIL_BUFFER_BIT)),Ee&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ae]),Je===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[qe]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[qe])),Ee){const ve=i.get(b[Ae]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ve,0)}t.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,ge,t.NEAREST),h&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,de)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Ee)for(let Ae=0;Ae<b.length;Ae++){n.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.RENDERBUFFER,Ze.__webglColorRenderbuffer[Ae]);const Je=i.get(b[Ae]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.TEXTURE_2D,Je,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}}function Me(D){return Math.min(r.maxSamples,D.samples)}function Be(D){const b=i.get(D);return u&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function he(D){const b=a.render.frame;d.get(D)!==b&&(d.set(D,b),D.update())}function me(D,b){const Y=D.colorSpace,oe=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===qd||Y!==os&&Y!==lr&&(At.getTransfer(Y)===It?u===!1?e.has("EXT_sRGB")===!0&&oe===gi?(D.format=qd,D.minFilter=Nn,D.generateMipmaps=!1):b=Zy.sRGBToLinear(b):(oe!==gi||ge!==qr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),b}function Oe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=J,this.resetTextureUnits=z,this.setTexture2D=se,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=B,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Be}function UP(t,e,n){const i=n.isWebGL2;function r(o,a=lr){let u;const c=At.getTransfer(a);if(o===qr)return t.UNSIGNED_BYTE;if(o===ky)return t.UNSIGNED_SHORT_4_4_4_4;if(o===zy)return t.UNSIGNED_SHORT_5_5_5_1;if(o===KT)return t.BYTE;if(o===QT)return t.SHORT;if(o===lm)return t.UNSIGNED_SHORT;if(o===Fy)return t.INT;if(o===kr)return t.UNSIGNED_INT;if(o===ar)return t.FLOAT;if(o===Sl)return i?t.HALF_FLOAT:(u=e.get("OES_texture_half_float"),u!==null?u.HALF_FLOAT_OES:null);if(o===JT)return t.ALPHA;if(o===gi)return t.RGBA;if(o===e1)return t.LUMINANCE;if(o===t1)return t.LUMINANCE_ALPHA;if(o===Us)return t.DEPTH_COMPONENT;if(o===na)return t.DEPTH_STENCIL;if(o===qd)return u=e.get("EXT_sRGB"),u!==null?u.SRGB_ALPHA_EXT:null;if(o===n1)return t.RED;if(o===By)return t.RED_INTEGER;if(o===i1)return t.RG;if(o===Hy)return t.RG_INTEGER;if(o===Gy)return t.RGBA_INTEGER;if(o===uf||o===cf||o===hf||o===ff)if(c===It)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(o===uf)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===cf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===hf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===ff)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(o===uf)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===cf)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===hf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===ff)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===A_||o===b_||o===C_||o===L_)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(o===A_)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===b_)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===C_)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===L_)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===Vy)return u=e.get("WEBGL_compressed_texture_etc1"),u!==null?u.COMPRESSED_RGB_ETC1_WEBGL:null;if(o===P_||o===R_)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(o===P_)return c===It?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(o===R_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===I_||o===N_||o===D_||o===U_||o===O_||o===F_||o===k_||o===z_||o===B_||o===H_||o===G_||o===V_||o===W_||o===j_)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(o===I_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===N_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===D_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===U_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===O_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===F_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===k_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===z_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===B_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===H_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===G_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===V_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===W_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===j_)return c===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===df||o===X_||o===Z_)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(o===df)return c===It?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===X_)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===Z_)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===r1||o===$_||o===Y_||o===q_)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(o===df)return u.COMPRESSED_RED_RGTC1_EXT;if(o===$_)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Y_)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===q_)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Ds?i?t.UNSIGNED_INT_24_8:(u=e.get("WEBGL_depth_texture"),u!==null?u.UNSIGNED_INT_24_8_WEBGL:null):t[o]!==void 0?t[o]:null}return{convert:r}}class OP extends pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Do extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const FP={type:"move"};class kf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Do,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Do,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Do,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,o=null,a=null;const u=this._targetRay,c=this._grip,h=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const S of e.hand.values()){const y=n.getJointPose(S,i),g=this._getHandJoint(h,S);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const p=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=p.position.distanceTo(d.position),_=.02,x=.005;h.inputState.pinching&&m>_+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=_-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=n.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));u!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(FP)))}return u!==null&&(u.visible=r!==null),c!==null&&(c.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Do;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const kP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zP=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class BP{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new An,o=e.properties.get(r);o.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}render(e,n){if(this.texture!==null){if(this.mesh===null){const i=n.cameras[0].viewport,r=new vr({extensions:{fragDepth:!0},vertexShader:kP,fragmentShader:zP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Yn(new Fl(20,20),r)}e.render(this.mesh,n)}}reset(){this.texture=null,this.mesh=null}}class HP extends la{constructor(e,n){super();const i=this;let r=null,o=1,a=null,u="local-floor",c=1,h=null,p=null,d=null,m=null,_=null,x=null;const S=new BP,y=n.getContextAttributes();let g=null,w=null;const M=[],T=[],I=new gt;let N=null;const P=new pi;P.layers.enable(1),P.viewport=new pn;const F=new pi;F.layers.enable(2),F.viewport=new pn;const K=[P,F],A=new OP;A.layers.enable(1),A.layers.enable(2);let U=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=M[W];return ae===void 0&&(ae=new kf,M[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=M[W];return ae===void 0&&(ae=new kf,M[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=M[W];return ae===void 0&&(ae=new kf,M[W]=ae),ae.getHandSpace()};function ue(W){const ae=T.indexOf(W.inputSource);if(ae===-1)return;const ce=M[ae];ce!==void 0&&(ce.update(W.inputSource,W.frame,h||a),ce.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){r.removeEventListener("select",ue),r.removeEventListener("selectstart",ue),r.removeEventListener("selectend",ue),r.removeEventListener("squeeze",ue),r.removeEventListener("squeezestart",ue),r.removeEventListener("squeezeend",ue),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",J);for(let W=0;W<M.length;W++){const ae=T[W];ae!==null&&(T[W]=null,M[W].disconnect(ae))}U=null,le=null,S.reset(),e.setRenderTarget(g),_=null,m=null,d=null,r=null,w=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){u=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",ue),r.addEventListener("selectstart",ue),r.addEventListener("selectend",ue),r.addEventListener("squeeze",ue),r.addEventListener("squeezestart",ue),r.addEventListener("squeezeend",ue),r.addEventListener("end",z),r.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await n.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(I),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ae={antialias:r.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(r,n,ae),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new Gs(_.framebufferWidth,_.framebufferHeight,{format:gi,type:qr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let ae=null,ce=null,Fe=null;y.depth&&(Fe=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=y.stencil?na:Us,ce=y.stencil?Ds:kr);const Ne={colorFormat:n.RGBA8,depthFormat:Fe,scaleFactor:o};d=new XRWebGLBinding(r,n),m=d.createProjectionLayer(Ne),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),w=new Gs(m.textureWidth,m.textureHeight,{format:gi,type:qr,depthTexture:new sS(m.textureWidth,m.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});const De=e.properties.get(w);De.__ignoreDepthValues=m.ignoreDepthValues}w.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(u),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function J(W){for(let ae=0;ae<W.removed.length;ae++){const ce=W.removed[ae],Fe=T.indexOf(ce);Fe>=0&&(T[Fe]=null,M[Fe].disconnect(ce))}for(let ae=0;ae<W.added.length;ae++){const ce=W.added[ae];let Fe=T.indexOf(ce);if(Fe===-1){for(let De=0;De<M.length;De++)if(De>=T.length){T.push(ce),Fe=De;break}else if(T[De]===null){T[De]=ce,Fe=De;break}if(Fe===-1)break}const Ne=M[Fe];Ne&&Ne.connect(ce)}}const Z=new te,se=new te;function O(W,ae,ce){Z.setFromMatrixPosition(ae.matrixWorld),se.setFromMatrixPosition(ce.matrixWorld);const Fe=Z.distanceTo(se),Ne=ae.projectionMatrix.elements,De=ce.projectionMatrix.elements,xe=Ne[14]/(Ne[10]-1),ye=Ne[14]/(Ne[10]+1),B=(Ne[9]+1)/Ne[5],Xe=(Ne[9]-1)/Ne[5],Se=(Ne[8]-1)/Ne[0],Re=(De[8]+1)/De[0],Me=xe*Se,Be=xe*Re,he=Fe/(-Se+Re),me=he*-Se;ae.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(me),W.translateZ(he),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();const Oe=xe+he,D=ye+he,b=Me-me,Y=Be+(Fe-me),oe=B*ye/D*Oe,ge=Xe*ye/D*Oe;W.projectionMatrix.makePerspective(b,Y,oe,ge,Oe,D),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function $(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;S.texture!==null&&(W.near=S.depthNear,W.far=S.depthFar),A.near=F.near=P.near=W.near,A.far=F.far=P.far=W.far,(U!==A.near||le!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,le=A.far,P.near=U,P.far=le,F.near=U,F.far=le,P.updateProjectionMatrix(),F.updateProjectionMatrix(),W.updateProjectionMatrix());const ae=W.parent,ce=A.cameras;$(A,ae);for(let Fe=0;Fe<ce.length;Fe++)$(ce[Fe],ae);ce.length===2?O(A,P,F):A.projectionMatrix.copy(P.projectionMatrix),H(W,A,ae)};function H(W,ae,ce){ce===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(ce.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ml*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(m===null&&_===null))return c},this.setFoveation=function(W){c=W,m!==null&&(m.fixedFoveation=W),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=W)},this.hasDepthSensing=function(){return S.texture!==null};let ie=null;function pe(W,ae){if(p=ae.getViewerPose(h||a),x=ae,p!==null){const ce=p.views;_!==null&&(e.setRenderTargetFramebuffer(w,_.framebuffer),e.setRenderTarget(w));let Fe=!1;ce.length!==A.cameras.length&&(A.cameras.length=0,Fe=!0);for(let De=0;De<ce.length;De++){const xe=ce[De];let ye=null;if(_!==null)ye=_.getViewport(xe);else{const Xe=d.getViewSubImage(m,xe);ye=Xe.viewport,De===0&&(e.setRenderTargetTextures(w,Xe.colorTexture,m.ignoreDepthValues?void 0:Xe.depthStencilTexture),e.setRenderTarget(w))}let B=K[De];B===void 0&&(B=new pi,B.layers.enable(De),B.viewport=new pn,K[De]=B),B.matrix.fromArray(xe.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(xe.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(ye.x,ye.y,ye.width,ye.height),De===0&&(A.matrix.copy(B.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Fe===!0&&A.cameras.push(B)}const Ne=r.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){const De=d.getDepthInformation(ce[0]);De&&De.isValid&&De.texture&&S.init(e,De,r.renderState)}}for(let ce=0;ce<M.length;ce++){const Fe=T[ce],Ne=M[ce];Fe!==null&&Ne!==void 0&&Ne.update(Fe,ae,h||a)}S.render(e,A),ie&&ie(W,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),x=null}const Ie=new rS;Ie.setAnimationLoop(pe),this.setAnimationLoop=function(W){ie=W},this.dispose=function(){}}}const Ms=new Xi,GP=new jt;function VP(t,e){function n(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function i(y,g){g.color.getRGB(y.fogColor.value,eS(t)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function r(y,g,w,M,T){g.isMeshBasicMaterial||g.isMeshLambertMaterial?o(y,g):g.isMeshToonMaterial?(o(y,g),d(y,g)):g.isMeshPhongMaterial?(o(y,g),p(y,g)):g.isMeshStandardMaterial?(o(y,g),m(y,g),g.isMeshPhysicalMaterial&&_(y,g,T)):g.isMeshMatcapMaterial?(o(y,g),x(y,g)):g.isMeshDepthMaterial?o(y,g):g.isMeshDistanceMaterial?(o(y,g),S(y,g)):g.isMeshNormalMaterial?o(y,g):g.isLineBasicMaterial?(a(y,g),g.isLineDashedMaterial&&u(y,g)):g.isPointsMaterial?c(y,g,w,M):g.isSpriteMaterial?h(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,n(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,n(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,n(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Wn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,n(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Wn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,n(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,n(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const w=e.get(g),M=w.envMap,T=w.envMapRotation;if(M&&(y.envMap.value=M,Ms.copy(T),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),y.envMapRotation.value.setFromMatrix4(GP.makeRotationFromEuler(Ms)),y.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap){y.lightMap.value=g.lightMap;const I=t._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=g.lightMapIntensity*I,n(g.lightMap,y.lightMapTransform)}g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,y.aoMapTransform))}function a(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,n(g.map,y.mapTransform))}function u(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function c(y,g,w,M){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*w,y.scale.value=M*.5,g.map&&(y.map.value=g.map,n(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,n(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function h(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,n(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,n(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function d(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function m(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,y.roughnessMapTransform)),e.get(g).envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function _(y,g,w){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wn&&y.clearcoatNormalScale.value.negate())),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,g){g.matcap&&(y.matcap.value=g.matcap)}function S(y,g){const w=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function WP(t,e,n,i){let r={},o={},a=[];const u=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(w,M){const T=M.program;i.uniformBlockBinding(w,T)}function h(w,M){let T=r[w.id];T===void 0&&(x(w),T=p(w),r[w.id]=T,w.addEventListener("dispose",y));const I=M.program;i.updateUBOMapping(w,I);const N=e.render.frame;o[w.id]!==N&&(m(w),o[w.id]=N)}function p(w){const M=d();w.__bindingPointIndex=M;const T=t.createBuffer(),I=w.__size,N=w.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,I,N),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,M,T),T}function d(){for(let w=0;w<u;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(w){const M=r[w.id],T=w.uniforms,I=w.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let N=0,P=T.length;N<P;N++){const F=Array.isArray(T[N])?T[N]:[T[N]];for(let K=0,A=F.length;K<A;K++){const U=F[K];if(_(U,N,K,I)===!0){const le=U.__offset,ue=Array.isArray(U.value)?U.value:[U.value];let z=0;for(let J=0;J<ue.length;J++){const Z=ue[J],se=S(Z);typeof Z=="number"||typeof Z=="boolean"?(U.__data[0]=Z,t.bufferSubData(t.UNIFORM_BUFFER,le+z,U.__data)):Z.isMatrix3?(U.__data[0]=Z.elements[0],U.__data[1]=Z.elements[1],U.__data[2]=Z.elements[2],U.__data[3]=0,U.__data[4]=Z.elements[3],U.__data[5]=Z.elements[4],U.__data[6]=Z.elements[5],U.__data[7]=0,U.__data[8]=Z.elements[6],U.__data[9]=Z.elements[7],U.__data[10]=Z.elements[8],U.__data[11]=0):(Z.toArray(U.__data,z),z+=se.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,le,U.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function _(w,M,T,I){const N=w.value,P=M+"_"+T;if(I[P]===void 0)return typeof N=="number"||typeof N=="boolean"?I[P]=N:I[P]=N.clone(),!0;{const F=I[P];if(typeof N=="number"||typeof N=="boolean"){if(F!==N)return I[P]=N,!0}else if(F.equals(N)===!1)return F.copy(N),!0}return!1}function x(w){const M=w.uniforms;let T=0;const I=16;for(let P=0,F=M.length;P<F;P++){const K=Array.isArray(M[P])?M[P]:[M[P]];for(let A=0,U=K.length;A<U;A++){const le=K[A],ue=Array.isArray(le.value)?le.value:[le.value];for(let z=0,J=ue.length;z<J;z++){const Z=ue[z],se=S(Z),O=T%I;O!==0&&I-O<se.boundary&&(T+=I-O),le.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),le.__offset=T,T+=se.storage}}}const N=T%I;return N>0&&(T+=I-N),w.__size=T,w.__cache={},this}function S(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function y(w){const M=w.target;M.removeEventListener("dispose",y);const T=a.indexOf(M.__bindingPointIndex);a.splice(T,1),t.deleteBuffer(r[M.id]),delete r[M.id],delete o[M.id]}function g(){for(const w in r)t.deleteBuffer(r[w]);a=[],r={},o={}}return{bind:c,update:h,dispose:g}}class hS{constructor(e={}){const{canvas:n=R1(),context:i=null,depth:r=!0,stencil:o=!0,alpha:a=!1,antialias:u=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let m;i!==null?m=i.getContextAttributes().alpha:m=a;const _=new Uint32Array(4),x=new Int32Array(4);let S=null,y=null;const g=[],w=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this._useLegacyLights=!1,this.toneMapping=Yr,this.toneMappingExposure=1;const M=this;let T=!1,I=0,N=0,P=null,F=-1,K=null;const A=new pn,U=new pn;let le=null;const ue=new xt(0);let z=0,J=n.width,Z=n.height,se=1,O=null,$=null;const H=new pn(0,0,J,Z),ie=new pn(0,0,J,Z);let pe=!1;const Ie=new iS;let W=!1,ae=!1,ce=null;const Fe=new jt,Ne=new gt,De=new te,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ye(){return P===null?se:1}let B=i;function Xe(R,V){for(let ne=0;ne<R.length;ne++){const re=R[ne],q=n.getContext(re,V);if(q!==null)return q}return null}try{const R={alpha:!0,depth:r,stencil:o,antialias:u,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${am}`),n.addEventListener("webglcontextlost",bt,!1),n.addEventListener("webglcontextrestored",G,!1),n.addEventListener("webglcontextcreationerror",be,!1),B===null){const V=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&V.shift(),B=Xe(V,R),B===null)throw Xe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Se,Re,Me,Be,he,me,Oe,D,b,Y,oe,ge,de,qe,Ze,Ee,Ae,Je,ve,yt,tt,We,He,ke;function ft(){Se=new qC(B),Re=new VC(B,Se,e),Se.init(Re),We=new UP(B,Se,Re),Me=new NP(B,Se,Re),Be=new JC(B),he=new xP,me=new DP(B,Se,Me,he,Re,We,Be),Oe=new jC(M),D=new YC(M),b=new rA(B,Re),He=new HC(B,Se,b,Re),Y=new KC(B,b,Be,He),oe=new iL(B,Y,b,Be),ve=new nL(B,Re,me),Ee=new WC(he),ge=new vP(M,Oe,D,Se,Re,He,Ee),de=new VP(M,he),qe=new SP,Ze=new bP(Se,Re),Je=new BC(M,Oe,D,Me,oe,m,c),Ae=new IP(M,oe,Re),ke=new WP(B,Be,Re,Me),yt=new GC(B,Se,Be,Re),tt=new QC(B,Se,Be,Re),Be.programs=ge.programs,M.capabilities=Re,M.extensions=Se,M.properties=he,M.renderLists=qe,M.shadowMap=Ae,M.state=Me,M.info=Be}ft();const nt=new HP(M,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R!==void 0&&(se=R,this.setSize(J,Z,!1))},this.getSize=function(R){return R.set(J,Z)},this.setSize=function(R,V,ne=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,Z=V,n.width=Math.floor(R*se),n.height=Math.floor(V*se),ne===!0&&(n.style.width=R+"px",n.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(J*se,Z*se).floor()},this.setDrawingBufferSize=function(R,V,ne){J=R,Z=V,se=ne,n.width=Math.floor(R*ne),n.height=Math.floor(V*ne),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,V,ne,re){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,V,ne,re),Me.viewport(A.copy(H).multiplyScalar(se).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,V,ne,re){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,V,ne,re),Me.scissor(U.copy(ie).multiplyScalar(se).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){Me.setScissorTest(pe=R)},this.setOpaqueSort=function(R){O=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(R=!0,V=!0,ne=!0){let re=0;if(R){let q=!1;if(P!==null){const Le=P.texture.format;q=Le===Gy||Le===Hy||Le===By}if(q){const Le=P.texture.type,Ge=Le===qr||Le===kr||Le===lm||Le===Ds||Le===ky||Le===zy,je=Je.getClearColor(),Ke=Je.getClearAlpha(),st=je.r,et=je.g,it=je.b;Ge?(_[0]=st,_[1]=et,_[2]=it,_[3]=Ke,B.clearBufferuiv(B.COLOR,0,_)):(x[0]=st,x[1]=et,x[2]=it,x[3]=Ke,B.clearBufferiv(B.COLOR,0,x))}else re|=B.COLOR_BUFFER_BIT}V&&(re|=B.DEPTH_BUFFER_BIT),ne&&(re|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",bt,!1),n.removeEventListener("webglcontextrestored",G,!1),n.removeEventListener("webglcontextcreationerror",be,!1),qe.dispose(),Ze.dispose(),he.dispose(),Oe.dispose(),D.dispose(),oe.dispose(),He.dispose(),ke.dispose(),ge.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",_n),nt.removeEventListener("sessionend",Tt),ce&&(ce.dispose(),ce=null),un.stop()};function bt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=Be.autoReset,V=Ae.enabled,ne=Ae.autoUpdate,re=Ae.needsUpdate,q=Ae.type;ft(),Be.autoReset=R,Ae.enabled=V,Ae.autoUpdate=ne,Ae.needsUpdate=re,Ae.type=q}function be(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){const V=R.target;V.removeEventListener("dispose",ee),we(V)}function we(R){Ce(R),he.remove(R)}function Ce(R){const V=he.get(R).programs;V!==void 0&&(V.forEach(function(ne){ge.releaseProgram(ne)}),R.isShaderMaterial&&ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ne,re,q,Le){V===null&&(V=xe);const Ge=q.isMesh&&q.matrixWorld.determinant()<0,je=ma(R,V,ne,re,q);Me.setMaterial(re,Ge);let Ke=ne.index,st=1;if(re.wireframe===!0){if(Ke=Y.getWireframeAttribute(ne),Ke===void 0)return;st=2}const et=ne.drawRange,it=ne.attributes.position;let Ot=et.start*st,cn=(et.start+et.count)*st;Le!==null&&(Ot=Math.max(Ot,Le.start*st),cn=Math.min(cn,(Le.start+Le.count)*st)),Ke!==null?(Ot=Math.max(Ot,0),cn=Math.min(cn,Ke.count)):it!=null&&(Ot=Math.max(Ot,0),cn=Math.min(cn,it.count));const Dt=cn-Ot;if(Dt<0||Dt===1/0)return;He.setup(q,re,je,ne,Ke);let ri,Ct=yt;if(Ke!==null&&(ri=b.get(Ke),Ct=tt,Ct.setIndex(ri)),q.isMesh)re.wireframe===!0?(Me.setLineWidth(re.wireframeLinewidth*ye()),Ct.setMode(B.LINES)):Ct.setMode(B.TRIANGLES);else if(q.isLine){let Qe=re.linewidth;Qe===void 0&&(Qe=1),Me.setLineWidth(Qe*ye()),q.isLineSegments?Ct.setMode(B.LINES):q.isLineLoop?Ct.setMode(B.LINE_LOOP):Ct.setMode(B.LINE_STRIP)}else q.isPoints?Ct.setMode(B.POINTS):q.isSprite&&Ct.setMode(B.TRIANGLES);if(q.isBatchedMesh)Ct.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Ct.renderInstances(Ot,Dt,q.count);else if(ne.isInstancedBufferGeometry){const Qe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,dt=Math.min(ne.instanceCount,Qe);Ct.renderInstances(Ot,Dt,dt)}else Ct.render(Ot,Dt)};function ut(R,V,ne){R.transparent===!0&&R.side===Gi&&R.forceSinglePass===!1?(R.side=Wn,R.needsUpdate=!0,ls(R,V,ne),R.side=ts,R.needsUpdate=!0,ls(R,V,ne),R.side=Gi):ls(R,V,ne)}this.compile=function(R,V,ne=null){ne===null&&(ne=R),y=Ze.get(ne),y.init(),w.push(y),ne.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),R!==ne&&R.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(M._useLegacyLights);const re=new Set;return R.traverse(function(q){const Le=q.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){const je=Le[Ge];ut(je,ne,q),re.add(je)}else ut(Le,ne,q),re.add(Le)}),w.pop(),y=null,re},this.compileAsync=function(R,V,ne=null){const re=this.compile(R,V,ne);return new Promise(q=>{function Le(){if(re.forEach(function(Ge){he.get(Ge).currentProgram.isReady()&&re.delete(Ge)}),re.size===0){q(R);return}setTimeout(Le,10)}Se.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let wt=null;function qt(R){wt&&wt(R)}function _n(){un.stop()}function Tt(){un.start()}const un=new rS;un.setAnimationLoop(qt),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(R){wt=R,nt.setAnimationLoop(R),R===null?un.stop():un.start()},nt.addEventListener("sessionstart",_n),nt.addEventListener("sessionend",Tt),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(V),V=nt.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,V,P),y=Ze.get(R,w.length),y.init(),w.push(y),Fe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ie.setFromProjectionMatrix(Fe),ae=this.localClippingEnabled,W=Ee.init(this.clippingPlanes,ae),S=qe.get(R,g.length),S.init(),g.push(S),ni(R,V,0,M.sortObjects),S.finish(),M.sortObjects===!0&&S.sort(O,$),this.info.render.frame++,W===!0&&Ee.beginShadows();const ne=y.state.shadowsArray;if(Ae.render(ne,R,V),W===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),(nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1)&&Je.render(S,R),y.setupLights(M._useLegacyLights),V.isArrayCamera){const re=V.cameras;for(let q=0,Le=re.length;q<Le;q++){const Ge=re[q];zl(S,R,Ge,Ge.viewport)}}else zl(S,R,V);P!==null&&(me.updateMultisampleRenderTarget(P),me.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(M,R,V),He.resetDefaultState(),F=-1,K=null,w.pop(),w.length>0?y=w[w.length-1]:y=null,g.pop(),g.length>0?S=g[g.length-1]:S=null};function ni(R,V,ne,re){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ie.intersectsSprite(R)){re&&De.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Fe);const Ge=oe.update(R),je=R.material;je.visible&&S.push(R,Ge,je,ne,De.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ie.intersectsObject(R))){const Ge=oe.update(R),je=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),De.copy(R.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),De.copy(Ge.boundingSphere.center)),De.applyMatrix4(R.matrixWorld).applyMatrix4(Fe)),Array.isArray(je)){const Ke=Ge.groups;for(let st=0,et=Ke.length;st<et;st++){const it=Ke[st],Ot=je[it.materialIndex];Ot&&Ot.visible&&S.push(R,Ge,Ot,ne,De.z,it)}}else je.visible&&S.push(R,Ge,je,ne,De.z,null)}}const Le=R.children;for(let Ge=0,je=Le.length;Ge<je;Ge++)ni(Le[Ge],V,ne,re)}function zl(R,V,ne,re){const q=R.opaque,Le=R.transmissive,Ge=R.transparent;y.setupLightsView(ne),W===!0&&Ee.setGlobalState(M.clippingPlanes,ne),Le.length>0&&ii(q,Le,V,ne),re&&Me.viewport(A.copy(re)),q.length>0&&ze(q,V,ne),Le.length>0&&ze(Le,V,ne),Ge.length>0&&ze(Ge,V,ne),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ii(R,V,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;const Le=Re.isWebGL2;ce===null&&(ce=new Gs(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")?Sl:qr,minFilter:Fr,samples:Le?4:0})),M.getDrawingBufferSize(Ne),Le?ce.setSize(Ne.x,Ne.y):ce.setSize(Fc(Ne.x),Fc(Ne.y));const Ge=M.getRenderTarget();M.setRenderTarget(ce),M.getClearColor(ue),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear();const je=M.toneMapping;M.toneMapping=Yr,ze(R,ne,re),me.updateMultisampleRenderTarget(ce),me.updateRenderTargetMipmap(ce);let Ke=!1;for(let st=0,et=V.length;st<et;st++){const it=V[st],Ot=it.object,cn=it.geometry,Dt=it.material,ri=it.group;if(Dt.side===Gi&&Ot.layers.test(re.layers)){const Ct=Dt.side;Dt.side=Wn,Dt.needsUpdate=!0,fa(Ot,ne,re,cn,Dt,ri),Dt.side=Ct,Dt.needsUpdate=!0,Ke=!0}}Ke===!0&&(me.updateMultisampleRenderTarget(ce),me.updateRenderTargetMipmap(ce)),M.setRenderTarget(Ge),M.setClearColor(ue,z),M.toneMapping=je}function ze(R,V,ne){const re=V.isScene===!0?V.overrideMaterial:null;for(let q=0,Le=R.length;q<Le;q++){const Ge=R[q],je=Ge.object,Ke=Ge.geometry,st=re===null?Ge.material:re,et=Ge.group;je.layers.test(ne.layers)&&fa(je,V,ne,Ke,st,et)}}function fa(R,V,ne,re,q,Le){R.onBeforeRender(M,V,ne,re,q,Le),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(M,V,ne,re,R,Le),q.transparent===!0&&q.side===Gi&&q.forceSinglePass===!1?(q.side=Wn,q.needsUpdate=!0,M.renderBufferDirect(ne,V,re,q,R,Le),q.side=ts,q.needsUpdate=!0,M.renderBufferDirect(ne,V,re,q,R,Le),q.side=Gi):M.renderBufferDirect(ne,V,re,q,R,Le),R.onAfterRender(M,V,ne,re,q,Le)}function ls(R,V,ne){V.isScene!==!0&&(V=xe);const re=he.get(R),q=y.state.lights,Le=y.state.shadowsArray,Ge=q.state.version,je=ge.getParameters(R,q.state,Le,V,ne),Ke=ge.getProgramCacheKey(je);let st=re.programs;re.environment=R.isMeshStandardMaterial?V.environment:null,re.fog=V.fog,re.envMap=(R.isMeshStandardMaterial?D:Oe).get(R.envMap||re.environment),re.envMapRotation=re.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,st===void 0&&(R.addEventListener("dispose",ee),st=new Map,re.programs=st);let et=st.get(Ke);if(et!==void 0){if(re.currentProgram===et&&re.lightsStateVersion===Ge)return pa(R,je),et}else je.uniforms=ge.getUniforms(R),R.onBuild(ne,je,M),R.onBeforeCompile(je,M),et=ge.acquireProgram(je,Ke),st.set(Ke,et),re.uniforms=je.uniforms;const it=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(it.clippingPlanes=Ee.uniform),pa(R,je),re.needsLights=yr(R),re.lightsStateVersion=Ge,re.needsLights&&(it.ambientLightColor.value=q.state.ambient,it.lightProbe.value=q.state.probe,it.directionalLights.value=q.state.directional,it.directionalLightShadows.value=q.state.directionalShadow,it.spotLights.value=q.state.spot,it.spotLightShadows.value=q.state.spotShadow,it.rectAreaLights.value=q.state.rectArea,it.ltc_1.value=q.state.rectAreaLTC1,it.ltc_2.value=q.state.rectAreaLTC2,it.pointLights.value=q.state.point,it.pointLightShadows.value=q.state.pointShadow,it.hemisphereLights.value=q.state.hemi,it.directionalShadowMap.value=q.state.directionalShadowMap,it.directionalShadowMatrix.value=q.state.directionalShadowMatrix,it.spotShadowMap.value=q.state.spotShadowMap,it.spotLightMatrix.value=q.state.spotLightMatrix,it.spotLightMap.value=q.state.spotLightMap,it.pointShadowMap.value=q.state.pointShadowMap,it.pointShadowMatrix.value=q.state.pointShadowMatrix),re.currentProgram=et,re.uniformsList=null,et}function da(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=ic.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function pa(R,V){const ne=he.get(R);ne.outputColorSpace=V.outputColorSpace,ne.batching=V.batching,ne.instancing=V.instancing,ne.instancingColor=V.instancingColor,ne.instancingMorph=V.instancingMorph,ne.skinning=V.skinning,ne.morphTargets=V.morphTargets,ne.morphNormals=V.morphNormals,ne.morphColors=V.morphColors,ne.morphTargetsCount=V.morphTargetsCount,ne.numClippingPlanes=V.numClippingPlanes,ne.numIntersection=V.numClipIntersection,ne.vertexAlphas=V.vertexAlphas,ne.vertexTangents=V.vertexTangents,ne.toneMapping=V.toneMapping}function ma(R,V,ne,re,q){V.isScene!==!0&&(V=xe),me.resetTextureUnits();const Le=V.fog,Ge=re.isMeshStandardMaterial?V.environment:null,je=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:os,Ke=(re.isMeshStandardMaterial?D:Oe).get(re.envMap||Ge),st=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,et=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),it=!!ne.morphAttributes.position,Ot=!!ne.morphAttributes.normal,cn=!!ne.morphAttributes.color;let Dt=Yr;re.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Dt=M.toneMapping);const ri=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ct=ri!==void 0?ri.length:0,Qe=he.get(re),dt=y.state.lights;if(W===!0&&(ae===!0||R!==K)){const hn=R===K&&re.id===F;Ee.setState(re,R,hn)}let Ye=!1;re.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==dt.state.version||Qe.outputColorSpace!==je||q.isBatchedMesh&&Qe.batching===!1||!q.isBatchedMesh&&Qe.batching===!0||q.isInstancedMesh&&Qe.instancing===!1||!q.isInstancedMesh&&Qe.instancing===!0||q.isSkinnedMesh&&Qe.skinning===!1||!q.isSkinnedMesh&&Qe.skinning===!0||q.isInstancedMesh&&Qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Qe.instancingMorph===!1&&q.morphTexture!==null||Qe.envMap!==Ke||re.fog===!0&&Qe.fog!==Le||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Ee.numPlanes||Qe.numIntersection!==Ee.numIntersection)||Qe.vertexAlphas!==st||Qe.vertexTangents!==et||Qe.morphTargets!==it||Qe.morphNormals!==Ot||Qe.morphColors!==cn||Qe.toneMapping!==Dt||Re.isWebGL2===!0&&Qe.morphTargetsCount!==Ct)&&(Ye=!0):(Ye=!0,Qe.__version=re.version);let si=Qe.currentProgram;Ye===!0&&(si=ls(re,V,q));let Zi=!1,oi=!1,us=!1;const Ve=si.getUniforms(),Mt=Qe.uniforms;if(Me.useProgram(si.program)&&(Zi=!0,oi=!0,us=!0),re.id!==F&&(F=re.id,oi=!0),Zi||K!==R){Ve.setValue(B,"projectionMatrix",R.projectionMatrix),Ve.setValue(B,"viewMatrix",R.matrixWorldInverse);const hn=Ve.map.cameraPosition;hn!==void 0&&hn.setValue(B,De.setFromMatrixPosition(R.matrixWorld)),Re.logarithmicDepthBuffer&&Ve.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Ve.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,oi=!0,us=!0)}if(q.isSkinnedMesh){Ve.setOptional(B,q,"bindMatrix"),Ve.setOptional(B,q,"bindMatrixInverse");const hn=q.skeleton;hn&&(Re.floatVertexTextures?(hn.boneTexture===null&&hn.computeBoneTexture(),Ve.setValue(B,"boneTexture",hn.boneTexture,me)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Ve.setOptional(B,q,"batchingTexture"),Ve.setValue(B,"batchingTexture",q._matricesTexture,me));const cs=ne.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0&&Re.isWebGL2===!0)&&ve.update(q,ne,si),(oi||Qe.receiveShadow!==q.receiveShadow)&&(Qe.receiveShadow=q.receiveShadow,Ve.setValue(B,"receiveShadow",q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Mt.envMap.value=Ke,Mt.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),oi&&(Ve.setValue(B,"toneMappingExposure",M.toneMappingExposure),Qe.needsLights&&Bl(Mt,us),Le&&re.fog===!0&&de.refreshFogUniforms(Mt,Le),de.refreshMaterialUniforms(Mt,re,se,Z,ce),ic.upload(B,da(Qe),Mt,me)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(ic.upload(B,da(Qe),Mt,me),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Ve.setValue(B,"center",q.center),Ve.setValue(B,"modelViewMatrix",q.modelViewMatrix),Ve.setValue(B,"normalMatrix",q.normalMatrix),Ve.setValue(B,"modelMatrix",q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const hn=re.uniformsGroups;for(let vn=0,fh=hn.length;vn<fh;vn++)if(Re.isWebGL2){const hs=hn[vn];ke.update(hs,si),ke.bind(hs,si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return si}function Bl(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function yr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,V,ne){he.get(R.texture).__webglTexture=V,he.get(R.depthTexture).__webglTexture=ne;const re=he.get(R);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ne===void 0,re.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const ne=he.get(R);ne.__webglFramebuffer=V,ne.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ne=0){P=R,I=V,N=ne;let re=!0,q=null,Le=!1,Ge=!1;if(R){const Ke=he.get(R);Ke.__useDefaultFramebuffer!==void 0?(Me.bindFramebuffer(B.FRAMEBUFFER,null),re=!1):Ke.__webglFramebuffer===void 0?me.setupRenderTarget(R):Ke.__hasExternalTextures&&me.rebindTextures(R,he.get(R.texture).__webglTexture,he.get(R.depthTexture).__webglTexture);const st=R.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Ge=!0);const et=he.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[V])?q=et[V][ne]:q=et[V],Le=!0):Re.isWebGL2&&R.samples>0&&me.useMultisampledRTT(R)===!1?q=he.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?q=et[ne]:q=et,A.copy(R.viewport),U.copy(R.scissor),le=R.scissorTest}else A.copy(H).multiplyScalar(se).floor(),U.copy(ie).multiplyScalar(se).floor(),le=pe;if(Me.bindFramebuffer(B.FRAMEBUFFER,q)&&Re.drawBuffers&&re&&Me.drawBuffers(R,q),Me.viewport(A),Me.scissor(U),Me.setScissorTest(le),Le){const Ke=he.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ke.__webglTexture,ne)}else if(Ge){const Ke=he.get(R.texture),st=V||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.__webglTexture,ne||0,st)}F=-1},this.readRenderTargetPixels=function(R,V,ne,re,q,Le,Ge){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=he.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ge!==void 0&&(je=je[Ge]),je){Me.bindFramebuffer(B.FRAMEBUFFER,je);try{const Ke=R.texture,st=Ke.format,et=Ke.type;if(st!==gi&&We.convert(st)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const it=et===Sl&&(Se.has("EXT_color_buffer_half_float")||Re.isWebGL2&&Se.has("EXT_color_buffer_float"));if(et!==qr&&We.convert(et)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===ar&&(Re.isWebGL2||Se.has("OES_texture_float")||Se.has("WEBGL_color_buffer_float")))&&!it){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-re&&ne>=0&&ne<=R.height-q&&B.readPixels(V,ne,re,q,We.convert(st),We.convert(et),Le)}finally{const Ke=P!==null?he.get(P).__webglFramebuffer:null;Me.bindFramebuffer(B.FRAMEBUFFER,Ke)}}},this.copyFramebufferToTexture=function(R,V,ne=0){const re=Math.pow(2,-ne),q=Math.floor(V.image.width*re),Le=Math.floor(V.image.height*re);me.setTexture2D(V,0),B.copyTexSubImage2D(B.TEXTURE_2D,ne,0,0,R.x,R.y,q,Le),Me.unbindTexture()},this.copyTextureToTexture=function(R,V,ne,re=0){const q=V.image.width,Le=V.image.height,Ge=We.convert(ne.format),je=We.convert(ne.type);me.setTexture2D(ne,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ne.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ne.unpackAlignment),V.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,re,R.x,R.y,q,Le,Ge,je,V.image.data):V.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,re,R.x,R.y,V.mipmaps[0].width,V.mipmaps[0].height,Ge,V.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,re,R.x,R.y,Ge,je,V.image),re===0&&ne.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),Me.unbindTexture()},this.copyTextureToTexture3D=function(R,V,ne,re,q=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Le=Math.round(R.max.x-R.min.x),Ge=Math.round(R.max.y-R.min.y),je=R.max.z-R.min.z+1,Ke=We.convert(re.format),st=We.convert(re.type);let et;if(re.isData3DTexture)me.setTexture3D(re,0),et=B.TEXTURE_3D;else if(re.isDataArrayTexture||re.isCompressedArrayTexture)me.setTexture2DArray(re,0),et=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,re.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,re.unpackAlignment);const it=B.getParameter(B.UNPACK_ROW_LENGTH),Ot=B.getParameter(B.UNPACK_IMAGE_HEIGHT),cn=B.getParameter(B.UNPACK_SKIP_PIXELS),Dt=B.getParameter(B.UNPACK_SKIP_ROWS),ri=B.getParameter(B.UNPACK_SKIP_IMAGES),Ct=ne.isCompressedTexture?ne.mipmaps[q]:ne.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,R.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,R.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,R.min.z),ne.isDataTexture||ne.isData3DTexture?B.texSubImage3D(et,q,V.x,V.y,V.z,Le,Ge,je,Ke,st,Ct.data):re.isCompressedArrayTexture?B.compressedTexSubImage3D(et,q,V.x,V.y,V.z,Le,Ge,je,Ke,Ct.data):B.texSubImage3D(et,q,V.x,V.y,V.z,Le,Ge,je,Ke,st,Ct),B.pixelStorei(B.UNPACK_ROW_LENGTH,it),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot),B.pixelStorei(B.UNPACK_SKIP_PIXELS,cn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Dt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ri),q===0&&re.generateMipmaps&&B.generateMipmap(et),Me.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?me.setTextureCube(R,0):R.isData3DTexture?me.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?me.setTexture2DArray(R,0):me.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){I=0,N=0,P=null,Me.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===um?"display-p3":"srgb",n.unpackColorSpace=At.workingColorSpace===uh?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class jP extends hS{}jP.prototype.isWebGL1Renderer=!0;class zc extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class zf extends An{constructor(e,n,i,r,o,a,u,c,h,p,d,m){super(null,a,u,c,h,p,r,o,d,m),this.isCompressedTexture=!0,this.image={width:n,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class XP extends An{constructor(e,n,i,r,o,a,u,c,h){super(e,n,i,r,o,a,u,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}const ZP={triangulate:function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let o=fS(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let u,c,h,p,d,m,_;if(i&&(o=QP(t,e,o,n)),t.length>80*n){u=h=t[0],c=p=t[1];for(let x=n;x<r;x+=n)d=t[x],m=t[x+1],d<u&&(u=d),m<c&&(c=m),d>h&&(h=d),m>p&&(p=m);_=Math.max(h-u,p-c),_=_!==0?32767/_:0}return El(o,a,n,u,c,_,0),a}};function fS(t,e,n,i,r){let o,a;if(r===uR(t,e,n,i)>0)for(o=e;o<n;o+=i)a=Hv(o,t[o],t[o+1],a);else for(o=n-i;o>=e;o-=i)a=Hv(o,t[o],t[o+1],a);return a&&hh(a,a.next)&&(Tl(a),a=a.next),a}function Vs(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(hh(n,n.next)||kt(n.prev,n,n.next)===0)){if(Tl(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function El(t,e,n,i,r,o,a){if(!t)return;!a&&o&&iR(t,i,r,o);let u=t,c,h;for(;t.prev!==t.next;){if(c=t.prev,h=t.next,o?YP(t,i,r,o):$P(t)){e.push(c.i/n|0),e.push(t.i/n|0),e.push(h.i/n|0),Tl(t),t=h.next,u=h.next;continue}if(t=h,t===u){a?a===1?(t=qP(Vs(t),e,n),El(t,e,n,i,r,o,2)):a===2&&KP(t,e,n,i,r,o):El(Vs(t),e,n,i,r,o,1);break}}}function $P(t){const e=t.prev,n=t,i=t.next;if(kt(e,n,i)>=0)return!1;const r=e.x,o=n.x,a=i.x,u=e.y,c=n.y,h=i.y,p=r<o?r<a?r:a:o<a?o:a,d=u<c?u<h?u:h:c<h?c:h,m=r>o?r>a?r:a:o>a?o:a,_=u>c?u>h?u:h:c>h?c:h;let x=i.next;for(;x!==e;){if(x.x>=p&&x.x<=m&&x.y>=d&&x.y<=_&&Uo(r,u,o,c,a,h,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function YP(t,e,n,i){const r=t.prev,o=t,a=t.next;if(kt(r,o,a)>=0)return!1;const u=r.x,c=o.x,h=a.x,p=r.y,d=o.y,m=a.y,_=u<c?u<h?u:h:c<h?c:h,x=p<d?p<m?p:m:d<m?d:m,S=u>c?u>h?u:h:c>h?c:h,y=p>d?p>m?p:m:d>m?d:m,g=ep(_,x,e,n,i),w=ep(S,y,e,n,i);let M=t.prevZ,T=t.nextZ;for(;M&&M.z>=g&&T&&T.z<=w;){if(M.x>=_&&M.x<=S&&M.y>=x&&M.y<=y&&M!==r&&M!==a&&Uo(u,p,c,d,h,m,M.x,M.y)&&kt(M.prev,M,M.next)>=0||(M=M.prevZ,T.x>=_&&T.x<=S&&T.y>=x&&T.y<=y&&T!==r&&T!==a&&Uo(u,p,c,d,h,m,T.x,T.y)&&kt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;M&&M.z>=g;){if(M.x>=_&&M.x<=S&&M.y>=x&&M.y<=y&&M!==r&&M!==a&&Uo(u,p,c,d,h,m,M.x,M.y)&&kt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;T&&T.z<=w;){if(T.x>=_&&T.x<=S&&T.y>=x&&T.y<=y&&T!==r&&T!==a&&Uo(u,p,c,d,h,m,T.x,T.y)&&kt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function qP(t,e,n){let i=t;do{const r=i.prev,o=i.next.next;!hh(r,o)&&dS(r,i,i.next,o)&&wl(r,o)&&wl(o,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(o.i/n|0),Tl(i),Tl(i.next),i=t=o),i=i.next}while(i!==t);return Vs(i)}function KP(t,e,n,i,r,o){let a=t;do{let u=a.next.next;for(;u!==a.prev;){if(a.i!==u.i&&oR(a,u)){let c=pS(a,u);a=Vs(a,a.next),c=Vs(c,c.next),El(a,e,n,i,r,o,0),El(c,e,n,i,r,o,0);return}u=u.next}a=a.next}while(a!==t)}function QP(t,e,n,i){const r=[];let o,a,u,c,h;for(o=0,a=e.length;o<a;o++)u=e[o]*i,c=o<a-1?e[o+1]*i:t.length,h=fS(t,u,c,i,!1),h===h.next&&(h.steiner=!0),r.push(sR(h));for(r.sort(JP),o=0;o<r.length;o++)n=eR(r[o],n);return n}function JP(t,e){return t.x-e.x}function eR(t,e){const n=tR(t,e);if(!n)return e;const i=pS(n,t);return Vs(i,i.next),Vs(n,n.next)}function tR(t,e){let n=e,i=-1/0,r;const o=t.x,a=t.y;do{if(a<=n.y&&a>=n.next.y&&n.next.y!==n.y){const m=n.x+(a-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(m<=o&&m>i&&(i=m,r=n.x<n.next.x?n:n.next,m===o))return r}n=n.next}while(n!==e);if(!r)return null;const u=r,c=r.x,h=r.y;let p=1/0,d;n=r;do o>=n.x&&n.x>=c&&o!==n.x&&Uo(a<h?o:i,a,c,h,a<h?i:o,a,n.x,n.y)&&(d=Math.abs(a-n.y)/(o-n.x),wl(n,t)&&(d<p||d===p&&(n.x>r.x||n.x===r.x&&nR(r,n)))&&(r=n,p=d)),n=n.next;while(n!==u);return r}function nR(t,e){return kt(t.prev,t,e.prev)<0&&kt(e.next,t,t.next)<0}function iR(t,e,n,i){let r=t;do r.z===0&&(r.z=ep(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,rR(r)}function rR(t){let e,n,i,r,o,a,u,c,h=1;do{for(n=t,t=null,o=null,a=0;n;){for(a++,i=n,u=0,e=0;e<h&&(u++,i=i.nextZ,!!i);e++);for(c=h;u>0||c>0&&i;)u!==0&&(c===0||!i||n.z<=i.z)?(r=n,n=n.nextZ,u--):(r=i,i=i.nextZ,c--),o?o.nextZ=r:t=r,r.prevZ=o,o=r;n=i}o.nextZ=null,h*=2}while(a>1);return t}function ep(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function sR(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Uo(t,e,n,i,r,o,a,u){return(r-a)*(e-u)>=(t-a)*(o-u)&&(t-a)*(i-u)>=(n-a)*(e-u)&&(n-a)*(o-u)>=(r-a)*(i-u)}function oR(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!aR(t,e)&&(wl(t,e)&&wl(e,t)&&lR(t,e)&&(kt(t.prev,t,e.prev)||kt(t,e.prev,e))||hh(t,e)&&kt(t.prev,t,t.next)>0&&kt(e.prev,e,e.next)>0)}function kt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function hh(t,e){return t.x===e.x&&t.y===e.y}function dS(t,e,n,i){const r=Hu(kt(t,e,n)),o=Hu(kt(t,e,i)),a=Hu(kt(n,i,t)),u=Hu(kt(n,i,e));return!!(r!==o&&a!==u||r===0&&Bu(t,n,e)||o===0&&Bu(t,i,e)||a===0&&Bu(n,t,i)||u===0&&Bu(n,e,i))}function Bu(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Hu(t){return t>0?1:t<0?-1:0}function aR(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&dS(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function wl(t,e){return kt(t.prev,t,t.next)<0?kt(t,e,t.next)>=0&&kt(t,t.prev,e)>=0:kt(t,e,t.prev)<0||kt(t,t.next,e)<0}function lR(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,o=(t.y+e.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&r<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function pS(t,e){const n=new tp(t.i,t.x,t.y),i=new tp(e.i,e.x,e.y),r=t.next,o=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,o.next=i,i.prev=o,i}function Hv(t,e,n,i){const r=new tp(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Tl(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function tp(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function uR(t,e,n,i){let r=0;for(let o=e,a=n-i;o<n;o+=i)r+=(t[a]-t[o])*(t[o+1]+t[a+1]),a=o;return r}class pm{static area(e){const n=e.length;let i=0;for(let r=n-1,o=0;o<n;r=o++)i+=e[r].x*e[o].y-e[o].x*e[r].y;return i*.5}static isClockWise(e){return pm.area(e)<0}static triangulateShape(e,n){const i=[],r=[],o=[];Gv(e),Vv(i,e);let a=e.length;n.forEach(Gv);for(let c=0;c<n.length;c++)r.push(a),a+=n[c].length,Vv(i,n[c]);const u=ZP.triangulate(i,r);for(let c=0;c<u.length;c+=3)o.push(u.slice(c,c+3));return o}}function Gv(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Vv(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Bf extends Ul{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wy,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const mm="\\[\\]\\.:\\/",cR=new RegExp("["+mm+"]","g"),gm="[^"+mm+"]",hR="[^"+mm.replace("\\.","")+"]",fR=/((?:WC+[\/:])*)/.source.replace("WC",gm),dR=/(WCOD+)?/.source.replace("WCOD",hR),pR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gm),mR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gm),gR=new RegExp("^"+fR+dR+pR+mR+"$"),_R=["material","materials","bones","map"];class vR{constructor(e,n,i){const r=i||vt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(e,n)}bind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}}class vt{constructor(e,n,i){this.path=n,this.parsedPath=i||vt.parseTrackName(n),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new vt.Composite(e,n,i):new vt(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cR,"")}static parseTrackName(e){const n=gR.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const o=i.nodeName.substring(r+1);_R.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){const i=function(o){for(let a=0;a<o.length;a++){const u=o[a];if(u.name===n||u.uuid===n)return u;const c=i(u.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){const i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){const i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){const i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){const i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node;const n=this.parsedPath,i=n.objectName,r=n.propertyName;let o=n.propertyIndex;if(e||(e=vt.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const a=e[r];if(a===void 0){const h=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let u=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?u=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=vR;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class _m{constructor(e){this.value=e}clone(){return new _m(this.value.clone===void 0?this.value:this.value.clone())}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:am}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=am);let ka,Hf,go,Gu;function Gf(t,e=1/0,n=null){Hf||(Hf=new Fl(2,2,1,1)),go||(go=new vr({uniforms:{blitTexture:new _m(t)},vertexShader:`
			varying vec2 vUv;
			void main(){
				vUv = uv;
				gl_Position = vec4(position.xy * 1.0,0.,.999999);
			}`,fragmentShader:`
			uniform sampler2D blitTexture; 
			varying vec2 vUv;

			void main(){ 
				gl_FragColor = vec4(vUv.xy, 0, 1);
				
				#ifdef IS_SRGB
				gl_FragColor = LinearTosRGB( texture2D( blitTexture, vUv) );
				#else
				gl_FragColor = texture2D( blitTexture, vUv);
				#endif
			}`})),go.uniforms.blitTexture.value=t,go.defines.IS_SRGB=t.colorSpace==ci,go.needsUpdate=!0,Gu||(Gu=new Yn(Hf,go),Gu.frustrumCulled=!1);const i=new pi,r=new zc;r.add(Gu),n===null&&(n=ka=new hS({antialias:!1}));const o=Math.min(t.image.width,e),a=Math.min(t.image.height,e);n.setSize(o,a),n.clear(),n.render(r,i);const u=document.createElement("canvas"),c=u.getContext("2d");u.width=o,u.height=a,c.drawImage(n.domElement,0,0,o,a);const h=new XP(u);return h.minFilter=t.minFilter,h.magFilter=t.magFilter,h.wrapS=t.wrapS,h.wrapT=t.wrapT,h.name=t.name,ka&&(ka.forceContextLoss(),ka.dispose(),ka=null),h}const Wv={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class vm{constructor(){this.pluginCallbacks=[],this.register(function(e){return new CR(e)}),this.register(function(e){return new LR(e)}),this.register(function(e){return new IR(e)}),this.register(function(e){return new NR(e)}),this.register(function(e){return new DR(e)}),this.register(function(e){return new UR(e)}),this.register(function(e){return new PR(e)}),this.register(function(e){return new RR(e)}),this.register(function(e){return new OR(e)}),this.register(function(e){return new FR(e)}),this.register(function(e){return new kR(e)}),this.register(function(e){return new zR(e)}),this.register(function(e){return new BR(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,n,i,r){const o=new bR,a=[];for(let u=0,c=this.pluginCallbacks.length;u<c;u++)a.push(this.pluginCallbacks[u](o));o.setPlugins(a),o.write(e,n,r).catch(i)}parseAsync(e,n){const i=this;return new Promise(function(r,o){i.parse(e,r,o,n)})}}const pt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Vf="KHR_mesh_quantization",qn={};qn[wn]=pt.NEAREST;qn[Yd]=pt.NEAREST_MIPMAP_NEAREST;qn[vo]=pt.NEAREST_MIPMAP_LINEAR;qn[Nn]=pt.LINEAR;qn[nc]=pt.LINEAR_MIPMAP_NEAREST;qn[Fr]=pt.LINEAR_MIPMAP_LINEAR;qn[mi]=pt.CLAMP_TO_EDGE;qn[Rc]=pt.REPEAT;qn[Ic]=pt.MIRRORED_REPEAT;const jv={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},xR=new xt,Xv=12,yR=1179937895,SR=2,Zv=8,MR=1313821514,ER=5130562;function Wa(t,e){return t.length===e.length&&t.every(function(n,i){return n===e[i]})}function wR(t){return new TextEncoder().encode(t).buffer}function TR(t){return Wa(t.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function AR(t,e,n){const i={min:new Array(t.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(t.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=e;r<e+n;r++)for(let o=0;o<t.itemSize;o++){let a;t.itemSize>4?a=t.array[r*t.itemSize+o]:(o===0?a=t.getX(r):o===1?a=t.getY(r):o===2?a=t.getZ(r):o===3&&(a=t.getW(r)),t.normalized===!0&&(a=Qd.normalize(a,t.array))),i.min[o]=Math.min(i.min[o],a),i.max[o]=Math.max(i.max[o],a)}return i}function mS(t){return Math.ceil(t/4)*4}function Wf(t,e=0){const n=mS(t.byteLength);if(n!==t.byteLength){const i=new Uint8Array(n);if(i.set(new Uint8Array(t)),e!==0)for(let r=t.byteLength;r<n;r++)i[r]=e;return i.buffer}return t}function $v(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Yv(t,e){if(t.toBlob!==void 0)return new Promise(i=>t.toBlob(i,e));let n;return e==="image/jpeg"?n=.92:e==="image/webp"&&(n=.8),t.convertToBlob({type:e,quality:n})}class bR{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map}}setPlugins(e){this.plugins=e}async write(e,n,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),this.processInput(e),await Promise.all(this.pending);const r=this,o=r.buffers,a=r.json;i=r.options;const u=r.extensionsUsed,c=r.extensionsRequired,h=new Blob(o,{type:"application/octet-stream"}),p=Object.keys(u),d=Object.keys(c);if(p.length>0&&(a.extensionsUsed=p),d.length>0&&(a.extensionsRequired=d),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=h.size),i.binary===!0){const m=new FileReader;m.readAsArrayBuffer(h),m.onloadend=function(){const _=Wf(m.result),x=new DataView(new ArrayBuffer(Zv));x.setUint32(0,_.byteLength,!0),x.setUint32(4,ER,!0);const S=Wf(wR(JSON.stringify(a)),32),y=new DataView(new ArrayBuffer(Zv));y.setUint32(0,S.byteLength,!0),y.setUint32(4,MR,!0);const g=new ArrayBuffer(Xv),w=new DataView(g);w.setUint32(0,yR,!0),w.setUint32(4,SR,!0);const M=Xv+y.byteLength+S.byteLength+x.byteLength+_.byteLength;w.setUint32(8,M,!0);const T=new Blob([g,y,S,x,_],{type:"application/octet-stream"}),I=new FileReader;I.readAsArrayBuffer(T),I.onloadend=function(){n(I.result)}}}else if(a.buffers&&a.buffers.length>0){const m=new FileReader;m.readAsDataURL(h),m.onloadend=function(){const _=m.result;a.buffers[0].uri=_,n(a)}}else n(a)}serializeUserData(e,n){if(Object.keys(e.userData).length===0)return;const i=this.options,r=this.extensionsUsed;try{const o=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&o.gltfExtensions){n.extensions===void 0&&(n.extensions={});for(const a in o.gltfExtensions)n.extensions[a]=o.gltfExtensions[a],r[a]=!0;delete o.gltfExtensions}Object.keys(o).length>0&&(n.extras=o)}catch(o){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+o.message)}}getUID(e,n=!1){if(this.uids.has(e)===!1){const r=new Map;r.set(!0,this.uid++),r.set(!1,this.uid++),this.uids.set(e,r)}return this.uids.get(e).get(n)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;const i=new te;for(let r=0,o=e.count;r<o;r++)if(Math.abs(i.fromBufferAttribute(e,r).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){const n=this.cache;if(n.attributesNormalized.has(e))return n.attributesNormalized.get(e);const i=e.clone(),r=new te;for(let o=0,a=i.count;o<a;o++)r.fromBufferAttribute(i,o),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),i.setXYZ(o,r.x,r.y,r.z);return n.attributesNormalized.set(e,i),i}applyTextureTransform(e,n){let i=!1;const r={};(n.offset.x!==0||n.offset.y!==0)&&(r.offset=n.offset.toArray(),i=!0),n.rotation!==0&&(r.rotation=n.rotation,i=!0),(n.repeat.x!==1||n.repeat.y!==1)&&(r.scale=n.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}buildMetalRoughTexture(e,n){if(e===n)return e;function i(_){return _.colorSpace===ci?function(S){return S<.04045?S*.0773993808:Math.pow(S*.9478672986+.0521327014,2.4)}:function(S){return S}}console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),e instanceof zf&&(e=Gf(e)),n instanceof zf&&(n=Gf(n));const r=e?e.image:null,o=n?n.image:null,a=Math.max(r?r.width:0,o?o.width:0),u=Math.max(r?r.height:0,o?o.height:0),c=$v();c.width=a,c.height=u;const h=c.getContext("2d");h.fillStyle="#00ffff",h.fillRect(0,0,a,u);const p=h.getImageData(0,0,a,u);if(r){h.drawImage(r,0,0,a,u);const _=i(e),x=h.getImageData(0,0,a,u).data;for(let S=2;S<x.length;S+=4)p.data[S]=_(x[S]/256)*256}if(o){h.drawImage(o,0,0,a,u);const _=i(n),x=h.getImageData(0,0,a,u).data;for(let S=1;S<x.length;S+=4)p.data[S]=_(x[S]/256)*256}h.putImageData(p,0,0);const m=(e||n).clone();return m.source=new hm(c),m.colorSpace=lr,m.channel=(e||n).channel,e&&n&&e.channel!==n.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),m}processBuffer(e){const n=this.json,i=this.buffers;return n.buffers||(n.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,n,i,r,o){const a=this.json;a.bufferViews||(a.bufferViews=[]);let u;switch(n){case pt.BYTE:case pt.UNSIGNED_BYTE:u=1;break;case pt.SHORT:case pt.UNSIGNED_SHORT:u=2;break;default:u=4}const c=mS(r*e.itemSize*u),h=new DataView(new ArrayBuffer(c));let p=0;for(let _=i;_<i+r;_++)for(let x=0;x<e.itemSize;x++){let S;e.itemSize>4?S=e.array[_*e.itemSize+x]:(x===0?S=e.getX(_):x===1?S=e.getY(_):x===2?S=e.getZ(_):x===3&&(S=e.getW(_)),e.normalized===!0&&(S=Qd.normalize(S,e.array))),n===pt.FLOAT?h.setFloat32(p,S,!0):n===pt.INT?h.setInt32(p,S,!0):n===pt.UNSIGNED_INT?h.setUint32(p,S,!0):n===pt.SHORT?h.setInt16(p,S,!0):n===pt.UNSIGNED_SHORT?h.setUint16(p,S,!0):n===pt.BYTE?h.setInt8(p,S):n===pt.UNSIGNED_BYTE&&h.setUint8(p,S),p+=u}const d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return o!==void 0&&(d.target=o),o===pt.ARRAY_BUFFER&&(d.byteStride=e.itemSize*u),this.byteOffset+=c,a.bufferViews.push(d),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){const n=this,i=n.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(r){const o=new FileReader;o.readAsArrayBuffer(e),o.onloadend=function(){const a=Wf(o.result),u={buffer:n.processBuffer(a),byteOffset:n.byteOffset,byteLength:a.byteLength};n.byteOffset+=a.byteLength,r(i.bufferViews.push(u)-1)}})}processAccessor(e,n,i,r){const o=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"};let u;if(e.array.constructor===Float32Array)u=pt.FLOAT;else if(e.array.constructor===Int32Array)u=pt.INT;else if(e.array.constructor===Uint32Array)u=pt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)u=pt.SHORT;else if(e.array.constructor===Uint16Array)u=pt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)u=pt.BYTE;else if(e.array.constructor===Uint8Array)u=pt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;const c=AR(e,i,r);let h;n!==void 0&&(h=e===n.index?pt.ELEMENT_ARRAY_BUFFER:pt.ARRAY_BUFFER);const p=this.processBufferView(e,u,i,r,h),d={bufferView:p.id,byteOffset:p.byteOffset,componentType:u,count:r,max:c.max,min:c.min,type:a[e.itemSize]};return e.normalized===!0&&(d.normalized=!0),o.accessors||(o.accessors=[]),o.accessors.push(d)-1}processImage(e,n,i,r="image/png"){if(e!==null){const o=this,a=o.cache,u=o.json,c=o.options,h=o.pending;a.images.has(e)||a.images.set(e,{});const p=a.images.get(e),d=r+":flipY/"+i.toString();if(p[d]!==void 0)return p[d];u.images||(u.images=[]);const m={mimeType:r},_=$v();_.width=Math.min(e.width,c.maxTextureSize),_.height=Math.min(e.height,c.maxTextureSize);const x=_.getContext("2d");if(i===!0&&(x.translate(0,_.height),x.scale(1,-1)),e.data!==void 0){n!==gi&&console.error("GLTFExporter: Only RGBAFormat is supported.",n),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);const y=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<y.length;g+=4)y[g+0]=e.data[g+0],y[g+1]=e.data[g+1],y[g+2]=e.data[g+2],y[g+3]=e.data[g+3];x.putImageData(new ImageData(y,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)x.drawImage(e,0,0,_.width,_.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement or ImageBitmap.");c.binary===!0?h.push(Yv(_,r).then(y=>o.processBufferViewImage(y)).then(y=>{m.bufferView=y})):_.toDataURL!==void 0?m.uri=_.toDataURL(r):h.push(Yv(_,r).then(y=>new FileReader().readAsDataURL(y)).then(y=>{m.uri=y}));const S=u.images.push(m)-1;return p[d]=S,S}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){const n=this.json;n.samplers||(n.samplers=[]);const i={magFilter:qn[e.magFilter],minFilter:qn[e.minFilter],wrapS:qn[e.wrapS],wrapT:qn[e.wrapT]};return n.samplers.push(i)-1}processTexture(e){const i=this.options,r=this.cache,o=this.json;if(r.textures.has(e))return r.textures.get(e);o.textures||(o.textures=[]),e instanceof zf&&(e=Gf(e,i.maxTextureSize));let a=e.userData.mimeType;a==="image/webp"&&(a="image/png");const u={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,a)};e.name&&(u.name=e.name),this._invokeAll(function(h){h.writeTexture&&h.writeTexture(e,u)});const c=o.textures.push(u)-1;return r.textures.set(e,c),c}processMaterial(e){const n=this.cache,i=this.json;if(n.materials.has(e))return n.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);const r={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");const o=e.color.toArray().concat([e.opacity]);if(Wa(o,[1,1,1,1])||(r.pbrMetallicRoughness.baseColorFactor=o),e.isMeshStandardMaterial?(r.pbrMetallicRoughness.metallicFactor=e.metalness,r.pbrMetallicRoughness.roughnessFactor=e.roughness):(r.pbrMetallicRoughness.metallicFactor=.5,r.pbrMetallicRoughness.roughnessFactor=.5),e.metalnessMap||e.roughnessMap){const u=this.buildMetalRoughTexture(e.metalnessMap,e.roughnessMap),c={index:this.processTexture(u),channel:u.channel};this.applyTextureTransform(c,u),r.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){const u={index:this.processTexture(e.map),texCoord:e.map.channel};this.applyTextureTransform(u,e.map),r.pbrMetallicRoughness.baseColorTexture=u}if(e.emissive){const u=e.emissive;if(Math.max(u.r,u.g,u.b)>0&&(r.emissiveFactor=e.emissive.toArray()),e.emissiveMap){const h={index:this.processTexture(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(h,e.emissiveMap),r.emissiveTexture=h}}if(e.normalMap){const u={index:this.processTexture(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(u.scale=e.normalScale.x),this.applyTextureTransform(u,e.normalMap),r.normalTexture=u}if(e.aoMap){const u={index:this.processTexture(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(u.strength=e.aoMapIntensity),this.applyTextureTransform(u,e.aoMap),r.occlusionTexture=u}e.transparent?r.alphaMode="BLEND":e.alphaTest>0&&(r.alphaMode="MASK",r.alphaCutoff=e.alphaTest),e.side===Gi&&(r.doubleSided=!0),e.name!==""&&(r.name=e.name),this.serializeUserData(e,r),this._invokeAll(function(u){u.writeMaterial&&u.writeMaterial(e,r)});const a=i.materials.push(r)-1;return n.materials.set(e,a),a}processMesh(e){const n=this.cache,i=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let T=0,I=e.material.length;T<I;T++)r.push(e.material[T].uuid);else r.push(e.material.uuid);const o=r.join(":");if(n.meshes.has(o))return n.meshes.get(o);const a=e.geometry;let u;e.isLineSegments?u=pt.LINES:e.isLineLoop?u=pt.LINE_LOOP:e.isLine?u=pt.LINE_STRIP:e.isPoints?u=pt.POINTS:u=e.material.wireframe?pt.LINES:pt.TRIANGLES;const c={},h={},p=[],d=[],m={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},_=a.getAttribute("normal");_!==void 0&&!this.isNormalizedNormalAttribute(_)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(_)));let x=null;for(let T in a.attributes){if(T.slice(0,5)==="morph")continue;const I=a.attributes[T];if(T=m[T]||T.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(T)||(T="_"+T),n.attributes.has(this.getUID(I))){h[T]=n.attributes.get(this.getUID(I));continue}x=null;const P=I.array;T==="JOINTS_0"&&!(P instanceof Uint16Array)&&!(P instanceof Uint8Array)&&(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),x=new on(new Uint16Array(P),I.itemSize,I.normalized));const F=this.processAccessor(x||I,a);F!==null&&(T.startsWith("_")||this.detectMeshQuantization(T,I),h[T]=F,n.attributes.set(this.getUID(I),F))}if(_!==void 0&&a.setAttribute("normal",_),Object.keys(h).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){const T=[],I=[],N={};if(e.morphTargetDictionary!==void 0)for(const P in e.morphTargetDictionary)N[e.morphTargetDictionary[P]]=P;for(let P=0;P<e.morphTargetInfluences.length;++P){const F={};let K=!1;for(const A in a.morphAttributes){if(A!=="position"&&A!=="normal"){K||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),K=!0);continue}const U=a.morphAttributes[A][P],le=A.toUpperCase(),ue=a.attributes[A];if(n.attributes.has(this.getUID(U,!0))){F[le]=n.attributes.get(this.getUID(U,!0));continue}const z=U.clone();if(!a.morphTargetsRelative)for(let J=0,Z=U.count;J<Z;J++)for(let se=0;se<U.itemSize;se++)se===0&&z.setX(J,U.getX(J)-ue.getX(J)),se===1&&z.setY(J,U.getY(J)-ue.getY(J)),se===2&&z.setZ(J,U.getZ(J)-ue.getZ(J)),se===3&&z.setW(J,U.getW(J)-ue.getW(J));F[le]=this.processAccessor(z,a),n.attributes.set(this.getUID(ue,!0),F[le])}d.push(F),T.push(e.morphTargetInfluences[P]),e.morphTargetDictionary!==void 0&&I.push(N[P])}c.weights=T,I.length>0&&(c.extras={},c.extras.targetNames=I)}const S=Array.isArray(e.material);if(S&&a.groups.length===0)return null;let y=!1;if(S&&a.index===null){const T=[];for(let I=0,N=a.attributes.position.count;I<N;I++)T[I]=I;a.setIndex(T),y=!0}const g=S?e.material:[e.material],w=S?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let T=0,I=w.length;T<I;T++){const N={mode:u,attributes:h};if(this.serializeUserData(a,N),d.length>0&&(N.targets=d),a.index!==null){let F=this.getUID(a.index);(w[T].start!==void 0||w[T].count!==void 0)&&(F+=":"+w[T].start+":"+w[T].count),n.attributes.has(F)?N.indices=n.attributes.get(F):(N.indices=this.processAccessor(a.index,a,w[T].start,w[T].count),n.attributes.set(F,N.indices)),N.indices===null&&delete N.indices}const P=this.processMaterial(g[w[T].materialIndex]);P!==null&&(N.material=P),p.push(N)}y===!0&&a.setIndex(null),c.primitives=p,i.meshes||(i.meshes=[]),this._invokeAll(function(T){T.writeMesh&&T.writeMesh(e,c)});const M=i.meshes.push(c)-1;return n.meshes.set(o,M),M}detectMeshQuantization(e,n){if(this.extensionsUsed[Vf])return;let i;switch(n.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}n.normalized&&(i+=" normalized");const r=e.split("_",1)[0];Wv[r]&&Wv[r].includes(i)&&(this.extensionsUsed[Vf]=!0,this.extensionsRequired[Vf]=!0)}processCamera(e){const n=this.json;n.cameras||(n.cameras=[]);const i=e.isOrthographicCamera,r={type:i?"orthographic":"perspective"};return i?r.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:Qd.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(r.name=e.type),n.cameras.push(r)-1}processAnimation(e,n){const i=this.json,r=this.nodeMap;i.animations||(i.animations=[]),e=vm.Utils.mergeMorphTargetTracks(e.clone(),n);const o=e.tracks,a=[],u=[];for(let c=0;c<o.length;++c){const h=o[c],p=vt.parseTrackName(h.name);let d=vt.findNode(n,p.nodeName);const m=jv[p.propertyName];if(p.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(p.objectIndex):d=void 0),!d||!m)return console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name),null;const _=1;let x=h.values.length/h.times.length;m===jv.morphTargetInfluences&&(x/=d.morphTargetInfluences.length);let S;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(S="CUBICSPLINE",x/=3):h.getInterpolation()===s1?S="STEP":S="LINEAR",u.push({input:this.processAccessor(new on(h.times,_)),output:this.processAccessor(new on(h.values,x)),interpolation:S}),a.push({sampler:u.length-1,target:{node:r.get(d),path:m}})}return i.animations.push({name:e.name||"clip_"+i.animations.length,samplers:u,channels:a}),i.animations.length-1}processSkin(e){const n=this.json,i=this.nodeMap,r=n.nodes[i.get(e)],o=e.skeleton;if(o===void 0)return null;const a=e.skeleton.bones[0];if(a===void 0)return null;const u=[],c=new Float32Array(o.bones.length*16),h=new jt;for(let d=0;d<o.bones.length;++d)u.push(i.get(o.bones[d])),h.copy(o.boneInverses[d]),h.multiply(e.bindMatrix).toArray(c,d*16);return n.skins===void 0&&(n.skins=[]),n.skins.push({inverseBindMatrices:this.processAccessor(new on(c,16)),joints:u,skeleton:i.get(a)}),r.skin=n.skins.length-1}processNode(e){const n=this.json,i=this.options,r=this.nodeMap;n.nodes||(n.nodes=[]);const o={};if(i.trs){const u=e.quaternion.toArray(),c=e.position.toArray(),h=e.scale.toArray();Wa(u,[0,0,0,1])||(o.rotation=u),Wa(c,[0,0,0])||(o.translation=c),Wa(h,[1,1,1])||(o.scale=h)}else e.matrixAutoUpdate&&e.updateMatrix(),TR(e.matrix)===!1&&(o.matrix=e.matrix.elements);if(e.name!==""&&(o.name=String(e.name)),this.serializeUserData(e,o),e.isMesh||e.isLine||e.isPoints){const u=this.processMesh(e);u!==null&&(o.mesh=u)}else e.isCamera&&(o.camera=this.processCamera(e));if(e.isSkinnedMesh&&this.skins.push(e),e.children.length>0){const u=[];for(let c=0,h=e.children.length;c<h;c++){const p=e.children[c];if(p.visible||i.onlyVisible===!1){const d=this.processNode(p);d!==null&&u.push(d)}}u.length>0&&(o.children=u)}this._invokeAll(function(u){u.writeNode&&u.writeNode(e,o)});const a=n.nodes.push(o)-1;return r.set(e,a),a}processScene(e){const n=this.json,i=this.options;n.scenes||(n.scenes=[],n.scene=0);const r={};e.name!==""&&(r.name=e.name),n.scenes.push(r);const o=[];for(let a=0,u=e.children.length;a<u;a++){const c=e.children[a];if(c.visible||i.onlyVisible===!1){const h=this.processNode(c);h!==null&&o.push(h)}}o.length>0&&(r.nodes=o),this.serializeUserData(e,r)}processObjects(e){const n=new zc;n.name="AuxScene";for(let i=0;i<e.length;i++)n.children.push(e[i]);this.processScene(n)}processInput(e){const n=this.options;e=e instanceof Array?e:[e],this._invokeAll(function(r){r.beforeParse&&r.beforeParse(e)});const i=[];for(let r=0;r<e.length;r++)e[r]instanceof zc?this.processScene(e[r]):i.push(e[r]);i.length>0&&this.processObjects(i);for(let r=0;r<this.skins.length;++r)this.processSkin(this.skins[r]);for(let r=0;r<n.animations.length;++r)this.processAnimation(n.animations[r],e[0]);this._invokeAll(function(r){r.afterParse&&r.afterParse(e)})}_invokeAll(e){for(let n=0,i=this.plugins.length;n<i;n++)e(this.plugins[n])}}class CR{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,n){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}const i=this.writer,r=i.json,o=i.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),o[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},o[this.name]=!0);const u=r.extensions[this.name].lights;u.push(a),n.extensions=n.extensions||{},n.extensions[this.name]={light:u.length-1}}}class LR{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}writeMaterial(e,n){if(!e.isMeshBasicMaterial)return;const r=this.writer.extensionsUsed;n.extensions=n.extensions||{},n.extensions[this.name]={},r[this.name]=!0,n.pbrMetallicRoughness.metallicFactor=0,n.pbrMetallicRoughness.roughnessFactor=.9}}class PR{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}writeMaterial(e,n){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;const i=this.writer,r=i.extensionsUsed,o={};if(o.clearcoatFactor=e.clearcoat,e.clearcoatMap){const a={index:i.processTexture(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(a,e.clearcoatMap),o.clearcoatTexture=a}if(o.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){const a={index:i.processTexture(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(a,e.clearcoatRoughnessMap),o.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){const a={index:i.processTexture(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};i.applyTextureTransform(a,e.clearcoatNormalMap),o.clearcoatNormalTexture=a}n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class RR{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}writeMaterial(e,n){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;const i=this.writer,r=i.extensionsUsed,o={};if(o.iridescenceFactor=e.iridescence,e.iridescenceMap){const a={index:i.processTexture(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(a,e.iridescenceMap),o.iridescenceTexture=a}if(o.iridescenceIor=e.iridescenceIOR,o.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],o.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){const a={index:i.processTexture(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(a,e.iridescenceThicknessMap),o.iridescenceThicknessTexture=a}n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class IR{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}writeMaterial(e,n){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const i=this.writer,r=i.extensionsUsed,o={};if(o.transmissionFactor=e.transmission,e.transmissionMap){const a={index:i.processTexture(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(a,e.transmissionMap),o.transmissionTexture=a}n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class NR{constructor(e){this.writer=e,this.name="KHR_materials_volume"}writeMaterial(e,n){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const i=this.writer,r=i.extensionsUsed,o={};if(o.thicknessFactor=e.thickness,e.thicknessMap){const a={index:i.processTexture(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(a,e.thicknessMap),o.thicknessTexture=a}o.attenuationDistance=e.attenuationDistance,o.attenuationColor=e.attenuationColor.toArray(),n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class DR{constructor(e){this.writer=e,this.name="KHR_materials_ior"}writeMaterial(e,n){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;const r=this.writer.extensionsUsed,o={};o.ior=e.ior,n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class UR{constructor(e){this.writer=e,this.name="KHR_materials_specular"}writeMaterial(e,n){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(xR)&&!e.specularIntensityMap&&!e.specularColorMap)return;const i=this.writer,r=i.extensionsUsed,o={};if(e.specularIntensityMap){const a={index:i.processTexture(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(a,e.specularIntensityMap),o.specularTexture=a}if(e.specularColorMap){const a={index:i.processTexture(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(a,e.specularColorMap),o.specularColorTexture=a}o.specularFactor=e.specularIntensity,o.specularColorFactor=e.specularColor.toArray(),n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class OR{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}writeMaterial(e,n){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;const i=this.writer,r=i.extensionsUsed,o={};if(e.sheenRoughnessMap){const a={index:i.processTexture(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(a,e.sheenRoughnessMap),o.sheenRoughnessTexture=a}if(e.sheenColorMap){const a={index:i.processTexture(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(a,e.sheenColorMap),o.sheenColorTexture=a}o.sheenRoughnessFactor=e.sheenRoughness,o.sheenColorFactor=e.sheenColor.toArray(),n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class FR{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}writeMaterial(e,n){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;const i=this.writer,r=i.extensionsUsed,o={};if(e.anisotropyMap){const a={index:i.processTexture(e.anisotropyMap)};i.applyTextureTransform(a,e.anisotropyMap),o.anisotropyTexture=a}o.anisotropyStrength=e.anisotropy,o.anisotropyRotation=e.anisotropyRotation,n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class kR{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}writeMaterial(e,n){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;const r=this.writer.extensionsUsed,o={};o.emissiveStrength=e.emissiveIntensity,n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class zR{constructor(e){this.writer=e,this.name="EXT_materials_bump"}writeMaterial(e,n){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;const i=this.writer,r=i.extensionsUsed,o={};if(e.bumpMap){const a={index:i.processTexture(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(a,e.bumpMap),o.bumpTexture=a}o.bumpFactor=e.bumpScale,n.extensions=n.extensions||{},n.extensions[this.name]=o,r[this.name]=!0}}class BR{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,n){if(!e.isInstancedMesh)return;const i=this.writer,r=e,o=new Float32Array(r.count*3),a=new Float32Array(r.count*4),u=new Float32Array(r.count*3),c=new jt,h=new te,p=new ca,d=new te;for(let _=0;_<r.count;_++)r.getMatrixAt(_,c),c.decompose(h,p,d),h.toArray(o,_*3),p.toArray(a,_*4),d.toArray(u,_*3);const m={TRANSLATION:i.processAccessor(new on(o,3)),ROTATION:i.processAccessor(new on(a,4)),SCALE:i.processAccessor(new on(u,3))};r.instanceColor&&(m._COLOR_0=i.processAccessor(r.instanceColor)),n.extensions=n.extensions||{},n.extensions[this.name]={attributes:m},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}}vm.Utils={insertKeyframe:function(t,e){const i=t.getValueSize(),r=new t.TimeBufferType(t.times.length+1),o=new t.ValueBufferType(t.values.length+i),a=t.createInterpolant(new t.ValueBufferType(i));let u;if(t.times.length===0){r[0]=e;for(let c=0;c<i;c++)o[c]=0;u=0}else if(e<t.times[0]){if(Math.abs(t.times[0]-e)<.001)return 0;r[0]=e,r.set(t.times,1),o.set(a.evaluate(e),0),o.set(t.values,i),u=0}else if(e>t.times[t.times.length-1]){if(Math.abs(t.times[t.times.length-1]-e)<.001)return t.times.length-1;r[r.length-1]=e,r.set(t.times,0),o.set(t.values,0),o.set(a.evaluate(e),t.values.length),u=r.length-1}else for(let c=0;c<t.times.length;c++){if(Math.abs(t.times[c]-e)<.001)return c;if(t.times[c]<e&&t.times[c+1]>e){r.set(t.times.slice(0,c+1),0),r[c+1]=e,r.set(t.times.slice(c+1),c+2),o.set(t.values.slice(0,(c+1)*i),0),o.set(a.evaluate(e),(c+1)*i),o.set(t.values.slice((c+1)*i),(c+2)*i),u=c+1;break}}return t.times=r,t.values=o,u},mergeMorphTargetTracks:function(t,e){const n=[],i={},r=t.tracks;for(let o=0;o<r.length;++o){let a=r[o];const u=vt.parseTrackName(a.name),c=vt.findNode(e,u.nodeName);if(u.propertyName!=="morphTargetInfluences"||u.propertyIndex===void 0){n.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(o1)}const h=c.morphTargetInfluences.length,p=c.morphTargetDictionary[u.propertyIndex];if(p===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+u.propertyIndex);let d;if(i[c.uuid]===void 0){d=a.clone();const _=new d.ValueBufferType(h*d.times.length);for(let x=0;x<d.times.length;x++)_[x*h+p]=d.values[x];d.name=(u.nodeName||"")+".morphTargetInfluences",d.values=_,i[c.uuid]=d,n.push(d);continue}const m=a.createInterpolant(new a.ValueBufferType(1));d=i[c.uuid];for(let _=0;_<d.times.length;_++)d.values[_*h+p]=m.evaluate(d.times[_]);for(let _=0;_<a.times.length;_++){const x=this.insertKeyframe(d,a.times[_]);d.values[x*h+p]=a.values[_]}}return t.tracks=n,t}};function HR(t){return String(t).toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"urban_site"}function Bc(t){return Math.round(t*100)/100}async function GR(t){if(!t)throw new Error("No active site selected");if(t.scene_data)return t.scene_data;const e=t.render_html?/^(blob:|https?:|data:)/.test(t.render_html)?t.render_html:`./${t.render_html.replace(/^\//,"")}`:`./sites/${t.site_id}.html`,n=await fetch(e);if(!n.ok)throw new Error(`Could not fetch site geometry (${n.status})`);const i=await n.text(),r="const DATA = ",o=i.indexOf(r);if(o===-1)throw new Error("Could not locate embedded scene DATA inside site HTML");const a=o+r.length,u=i.indexOf(`;
`,a),c=i.indexOf(`;\r
`,a);let h="";if(u!==-1)h=i.slice(a,u);else if(c!==-1)h=i.slice(a,c);else throw new Error("Could not parse embedded scene DATA boundary");return JSON.parse(h)}function qv(t){if(!Array.isArray(t))return[];const e=[];for(const n of t)Array.isArray(n)&&n.length>=3&&Math.abs(n[2])<1e-4&&e.push([Bc(n[0]),Bc(n[1])]);return e}function jf(t,e,n,i,r){if(!i||!Array.isArray(i.vertices)||!Array.isArray(i.faces)||i.vertices.length===0)return r;t.push(`g ${e}`),t.push(`o ${n}`);for(const o of i.vertices)t.push(`v ${Number(o[0]).toFixed(4)} ${Number(o[1]).toFixed(4)} ${Number(o[2]).toFixed(4)}`);for(const o of i.faces)t.push(`f ${r+o[0]} ${r+o[1]} ${r+o[2]}`);return t.push(""),r+i.vertices.length}function VR(t,e={}){var p,d;const n=t.cityName||e.city_name||"Urban Context",i=((p=t.coords)==null?void 0:p.lat)??e.lat??"?",r=((d=t.coords)==null?void 0:d.lon)??e.lon??"?",o=t.radius??100,a=["# Wavefront OBJ generated by Building Context Generator","# Units: meters | Up axis: +Z | Origin: Site Parcel Centroid (0, 0, 0)",`# Site: ${e.site_id||"custom"} (${n})`,`# Coordinates: ${i}, ${r}`,`# Context Box: ${o*2}m x ${o*2}m`,""];let u=1;return t.site&&(u=jf(a,"SiteParcel","SiteParcel",t.site,u)),(Array.isArray(t.buildings)?t.buildings:[]).forEach((m,_)=>{const x=`Building_${String(_+1).padStart(3,"0")}`;u=jf(a,"ContextBuildings",x,m,u)}),(Array.isArray(t.roads)?t.roads:[]).forEach((m,_)=>{const x=`Road_${String(_+1).padStart(3,"0")}`;u=jf(a,"Roads",x,m,u)}),a.join(`
`)}function WR(t,e={}){var r,o,a,u,c,h,p,d,m;const n=Array.isArray(e.raw_buildings)?e.raw_buildings:(Array.isArray(t.buildings)?t.buildings:[]).map((_,x)=>({id:`bldg_${x+1}`,vertices_2d:qv(_.vertices),height:_.height,area:_.area,floors:_.floors,use:_.use})),i=Array.isArray(t.sitePerimeter)&&t.sitePerimeter.length>=3?t.sitePerimeter.map(([_,x])=>[Bc(_),Bc(x)]):qv((r=t.site)==null?void 0:r.vertices);return{schema:"building-context-generator/v1",site_id:e.site_id||t.siteId||"custom",city_name:t.cityName||e.city_name||"Urban Context",coordinates:{lat:((o=t.coords)==null?void 0:o.lat)??e.lat??null,lon:((a=t.coords)==null?void 0:a.lon)??e.lon??null},radius_m:t.radius??100,metrics:{site_area_m2:((u=t.metrics)==null?void 0:u.siteArea)??t.siteArea??e.site_area_m2??0,area_tier:((c=t.metrics)==null?void 0:c.areaTier)??t.areaTier??e.area_tier??null,building_count:((h=t.metrics)==null?void 0:h.buildingCount)??n.length,avg_height_m:((p=t.metrics)==null?void 0:p.avgHeight)??e.avg_height_m??0,max_height_m:((d=t.metrics)==null?void 0:d.maxHeight)??e.max_height_m??0,floor_area_ratio:((m=t.metrics)==null?void 0:m.far)??e.far??0},site_boundary:{vertices_2d:i},context_buildings:n,road_outlines:Array.isArray(t.roadOutlines)?t.roadOutlines:[]}}function Xf(t){const{vertices:e,faces:n}=t,i=new Float32Array(n.length*9);for(let o=0;o<n.length;o++){const a=n[o];for(let u=0;u<3;u++){const c=e[a[u]];i[o*9+u*3+0]=c[0],i[o*9+u*3+1]=c[2],i[o*9+u*3+2]=-c[1]}}const r=new as;return r.setAttribute("position",new on(i,3)),r.computeVertexNormals(),r}async function jR(t){var h,p,d,m;const e=new zc,n=[],i=[],r=new Bf({color:16777215,roughness:.85,metalness:0}),o=new Bf({color:16281969,roughness:.6,metalness:0}),a=new Bf({color:14870768,roughness:.9,metalness:0});if(i.push(r,o,a),(p=(h=t.site)==null?void 0:h.vertices)!=null&&p.length&&((m=(d=t.site)==null?void 0:d.faces)!=null&&m.length)){const _=Xf(t.site);n.push(_);const x=new Yn(_,o);x.name="SiteParcel",e.add(x)}const u=new Do;u.name="ContextBuildings",(t.buildings||[]).forEach((_,x)=>{var g,w;if(!((g=_==null?void 0:_.vertices)!=null&&g.length)||!((w=_==null?void 0:_.faces)!=null&&w.length))return;const S=Xf(_);n.push(S);const y=new Yn(S,r);y.name=`Building_${String(x+1).padStart(3,"0")}`,u.add(y)}),u.children.length>0&&e.add(u);const c=new Do;c.name="Roads",(t.roads||[]).forEach((_,x)=>{var g,w;if(!((g=_==null?void 0:_.vertices)!=null&&g.length)||!((w=_==null?void 0:_.faces)!=null&&w.length))return;const S=Xf(_);n.push(S);const y=new Yn(S,a);y.name=`Road_${String(x+1).padStart(3,"0")}`,c.add(y)}),c.children.length>0&&e.add(c);try{return await new vm().parseAsync(e,{binary:!0})}finally{n.forEach(_=>_.dispose()),i.forEach(_=>_.dispose())}}function Zf(t,e){const n=URL.createObjectURL(t),i=document.createElement("a");i.href=n,i.download=e,document.body.appendChild(i),i.click(),document.body.removeChild(i),setTimeout(()=>URL.revokeObjectURL(n),4e3)}async function XR(t,e="obj"){const n=await GR(t),i=HR(t.site_id||t.city_name||"urban_site");if(e==="obj"){const r=VR(n,t);Zf(new Blob([r],{type:"text/plain;charset=utf-8"}),`${i}.obj`);return}if(e==="json"){const r=WR(n,t);Zf(new Blob([JSON.stringify(r,null,2)],{type:"application/json;charset=utf-8"}),`${i}.json`);return}if(e==="glb"){const r=await jR(n);Zf(new Blob([r],{type:"model/gltf-binary"}),`${i}.glb`);return}throw new Error(`Unsupported export format: ${e}`)}const ZR={prs:{lat:48.8656,lon:2.3364},nyc:{lat:40.758,lon:-73.9855},bcn:{lat:41.3917,lon:2.1649},chi:{lat:41.8781,lon:-87.6298},tokyo:{lat:35.6938,lon:139.7034},ldn:{lat:51.5128,lon:-.0918},hk:{lat:22.2819,lon:114.1581},sgp:{lat:1.2839,lon:103.8515}},$R=({isEmbed:t=!1})=>{var I,N,P,F;const e=St(K=>K.filteredSites),n=St(K=>K.activeSiteIndex),i=St(K=>K.deleteCustomSite),[r,o]=lt.useState(()=>typeof window<"u"?window.innerWidth<=640:!1),[a,u]=lt.useState(null),[c,h]=lt.useState(""),[p,d]=lt.useState(!1),m=e[n];if(lt.useEffect(()=>{h(""),d(!1)},[m==null?void 0:m.site_id]),!m)return X.jsxs("div",{id:"site-info-card",className:"glass-card",children:[X.jsx("div",{id:"site-city-title",children:"NO MATCHING SITES"}),X.jsx("div",{id:"site-coords",children:"Adjust filters to view sites"})]});const _=Math.round((m.avg_height_m||0)/3.2),x=Math.round((m.max_height_m||0)/3.2),S=ZR[m.city_code]||{lat:48.8656,lon:2.3364},y=typeof m.lat=="number"&&!isNaN(m.lat)?m.lat:S.lat||0,g=typeof m.lon=="number"&&!isNaN(m.lon)?m.lon:S.lon||0,w=async K=>{if(!a){u(K),h("");try{await XR(m,K)}catch(A){h(A.message||"Export failed")}finally{u(null)}}},M=()=>{const K=`${window.location.origin}${window.location.pathname}`;if(m.is_client_only){const A=new URLSearchParams({lat:String(y.toFixed(6)),lon:String(g.toFixed(6)),name:m.city_name||"Custom Site"});return`${K}?${A.toString()}`}return`${K}?site=${encodeURIComponent(m.site_id)}`},T=async()=>{const K=M();try{await navigator.clipboard.writeText(K),d(!0),setTimeout(()=>d(!1),1800)}catch{window.history.replaceState(null,"",K),d(!0),setTimeout(()=>d(!1),1800)}};return X.jsxs("div",{id:"site-info-card",className:`glass-card ${r?"mobile-collapsed":""}`,children:[X.jsxs("div",{className:"site-card-header-row",children:[X.jsx("div",{id:"site-city-title",title:(m.city_name||m.city_code).toUpperCase(),children:(m.city_name||m.city_code).toUpperCase()}),X.jsxs("div",{className:"site-card-header-actions",children:[m.is_custom&&X.jsx("button",{className:"btn-icon-delete",onClick:()=>i(m.site_id),title:"Remove Custom Site","aria-label":"Remove Custom Site",children:X.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[X.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),X.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})}),X.jsx("button",{type:"button",className:"btn-collapse-mobile",onClick:()=>o(K=>!K),"aria-label":r?"Expand site details":"Collapse site details","aria-expanded":!r,children:X.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:r?X.jsx("polyline",{points:"6 9 12 15 18 9"}):X.jsx("polyline",{points:"18 15 12 9 6 15"})})})]})]}),X.jsxs("div",{className:"mobile-compact-summary",children:[X.jsxs("span",{children:[((I=m.site_area_m2)==null?void 0:I.toFixed(0))||"--"," m² (",m.area_tier,")"]}),X.jsx("button",{type:"button",className:"btn-export-mini",onClick:()=>w("obj"),disabled:!!a,title:"Download 3D OBJ for Rhino / Blender",children:a==="obj"?"...":"OBJ"})]}),X.jsxs("div",{className:"site-card-details",children:[X.jsxs("div",{id:"site-coords",children:["Lat: ",y.toFixed(4),", Lon: ",g.toFixed(4)]}),X.jsxs("div",{className:"info-grid",children:[X.jsxs("div",{className:"info-item full-width",children:[X.jsx("span",{className:"info-label",children:"SITE AREA"}),X.jsxs("span",{className:"info-val",children:[((N=m.site_area_m2)==null?void 0:N.toFixed(1))||"--"," m² (",m.area_tier,")"]})]}),X.jsxs("div",{className:"info-item full-width",children:[X.jsx("span",{className:"info-label",children:"CONTEXT HEIGHT"}),X.jsxs("span",{className:"info-val",children:[((P=m.avg_height_m)==null?void 0:P.toFixed(1))||0,"m | ",((F=m.max_height_m)==null?void 0:F.toFixed(1))||0,"m"]})]}),X.jsxs("div",{className:"info-item full-width",children:[X.jsx("span",{className:"info-label",children:"CONTEXT STOREYS"}),X.jsxs("span",{className:"info-val",children:[_," | ",x]})]})]}),X.jsxs("div",{className:"export-section",children:[X.jsx("span",{className:"info-label",children:"EXPORT 3D / DATA"}),X.jsxs("div",{className:"export-btn-row",children:[X.jsx("button",{type:"button",className:"btn-export",onClick:()=>w("obj"),disabled:!!a,title:"Download Wavefront OBJ (Rhino / Blender / SketchUp, meters Z-up)",children:a==="obj"?"...":"OBJ"}),X.jsx("button",{type:"button",className:"btn-export",onClick:()=>w("glb"),disabled:!!a,title:"Download Binary glTF (.glb)",children:a==="glb"?"...":"GLB"}),X.jsx("button",{type:"button",className:"btn-export",onClick:()=>w("json"),disabled:!!a,title:"Download Site Geometry & Metrics JSON (Grasshopper / Python)",children:a==="json"?"...":"JSON"}),!t&&X.jsx("button",{type:"button",className:`btn-export btn-share-link ${p?"copied":""}`,onClick:T,title:"Copy direct shareable URL for this site",children:p?"Copied":"Link"})]}),c&&X.jsx("div",{className:"export-error-msg",children:c})]})]})]})},YR=()=>{const t=St(h=>h.filters),e=St(h=>h.setFilter),n=St(h=>h.selectTier),i=St(h=>h.resetFilters),r=St(h=>h.setCustomModalOpen),o=St(h=>h.mobileFiltersOpen),a=St(h=>h.setMobileFiltersOpen),u=x_(t.minArea),c=x_(t.maxArea);return X.jsxs(X.Fragment,{children:[o&&X.jsx("div",{className:"mobile-filter-backdrop",onClick:()=>a(!1),"aria-hidden":"true"}),X.jsxs("div",{id:"filter-bar",className:`glass-bar wide-bar ${o?"mobile-open":""}`,children:[X.jsxs("div",{className:"mobile-filter-header",children:[X.jsx("span",{children:"Filter Sites"}),X.jsx("button",{type:"button",className:"btn-close-filter-mobile",onClick:()=>a(!1),"aria-label":"Close filters",children:"×"})]}),X.jsxs("div",{className:"filter-group compact",children:[X.jsx("span",{className:"group-title baseline-title",children:"City"}),X.jsxs("select",{id:"select-city",className:"custom-select",value:t.city,onChange:h=>e("city",h.target.value),children:[X.jsx("option",{value:"ALL",children:"Any"}),X.jsx("option",{value:"prs",children:"Paris"}),X.jsx("option",{value:"nyc",children:"NYC"}),X.jsx("option",{value:"tokyo",children:"Tokyo"}),X.jsx("option",{value:"bcn",children:"Barcelona"}),X.jsx("option",{value:"ldn",children:"London"}),X.jsx("option",{value:"chi",children:"Chicago"}),X.jsx("option",{value:"hk",children:"Hong Kong"}),X.jsx("option",{value:"sgp",children:"Singapore"})]})]}),X.jsxs("div",{className:"filter-group flex-grow",children:[X.jsxs("div",{className:"group-header",children:[X.jsx("span",{className:"group-title baseline-title",children:"Site Area"}),X.jsx("div",{className:"tier-buttons right-aligned",children:["ANY","XS","S","M","L","XL"].map(h=>X.jsx("button",{className:`tier-btn ${t.activeTier===h?"active":""}`,onClick:()=>n(h),children:h},h))})]}),X.jsxs("div",{className:"dual-range-container",children:[X.jsx("input",{type:"range",min:"0",max:"100",step:"0.2",value:u,onChange:h=>{const p=parseFloat(h.target.value),d=v_(p);e("minArea",Math.min(d,t.maxArea))}}),X.jsx("input",{type:"range",min:"0",max:"100",step:"0.2",value:c,onChange:h=>{const p=parseFloat(h.target.value),d=v_(p);e("maxArea",Math.max(d,t.minArea))}}),X.jsx("div",{className:"range-track"})]}),X.jsxs("div",{className:"range-values-below",children:[t.minArea," m² - ",t.maxArea," m²"]})]}),X.jsxs("div",{className:"filter-group flex-grow",children:[X.jsx("div",{className:"group-header",children:X.jsx("span",{className:"group-title baseline-title",children:"Context Height"})}),X.jsxs("div",{className:"dual-range-container",children:[X.jsx("input",{type:"range",min:"10",max:"300",step:"5",value:t.minHeight,onChange:h=>e("minHeight",Math.min(parseInt(h.target.value),t.maxHeight))}),X.jsx("input",{type:"range",min:"10",max:"300",step:"5",value:t.maxHeight,onChange:h=>e("maxHeight",Math.max(parseInt(h.target.value),t.minHeight))}),X.jsx("div",{className:"range-track"})]}),X.jsxs("div",{className:"range-values-below",children:[t.minHeight,"m - ",t.maxHeight,"m"]})]}),X.jsxs("div",{className:"filter-action-stack",children:[X.jsx("button",{className:"btn-action-stacked",onClick:()=>{a(!1),r(!0)},title:"Fetch & Choose Custom Global Site Location",children:"Custom Site"}),X.jsx("button",{className:"btn-action-stacked btn-reset",onClick:i,title:"Reset All Filters",children:"Reset Filters"})]})]})]})},qR=()=>{const t=St(n=>n.navigateCarousel),e=St(n=>n.customModalOpen);return lt.useEffect(()=>{const n=i=>{var o;if(e)return;const r=(o=document.activeElement)==null?void 0:o.tagName;r==="INPUT"||r==="TEXTAREA"||r==="SELECT"||(i.key==="ArrowLeft"&&t(-1),i.key==="ArrowRight"&&t(1))};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)},[t,e]),X.jsxs(X.Fragment,{children:[X.jsx("button",{className:"carousel-arrow left-arrow",onClick:()=>t(-1),title:"Previous Site (Left Arrow Key)",children:X.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:X.jsx("polyline",{points:"15 18 9 12 15 6"})})}),X.jsx("button",{className:"carousel-arrow right-arrow",onClick:()=>t(1),title:"Next Site (Right Arrow Key)",children:X.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:X.jsx("polyline",{points:"9 18 15 12 9 6"})})})]})},KR="https://github.com/guzel-hairdressers/Building-Context-Generator",QR=()=>{const t=St(x=>x.filteredSites),e=St(x=>x.activeSiteIndex),n=St(x=>x.setActiveSiteIndex),i=St(x=>x.navigateCarousel),r=St(x=>x.pickRandomSite),o=St(x=>x.mobileFiltersOpen),a=St(x=>x.setMobileFiltersOpen),u=St(x=>x.setCustomModalOpen),c=t.length,h=c>0?e+1:0,[p,d]=lt.useState(String(h));lt.useEffect(()=>{d(String(h))},[h]);const m=()=>{const x=parseInt(p,10);!isNaN(x)&&x>=1&&x<=c?n(x-1):d(String(h))},_=x=>{x.key==="Enter"?(m(),x.target.blur()):x.key==="Escape"&&(d(String(h)),x.target.blur())};return X.jsxs("div",{id:"bottom-bar",className:"glass-bottom-pill",children:[X.jsx("button",{type:"button",className:"mobile-only-nav btn-dock-icon",onClick:()=>i(-1),"aria-label":"Previous Site",title:"Previous Site",children:X.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:X.jsx("polyline",{points:"15 18 9 12 15 6"})})}),X.jsxs("div",{id:"match-counter-text",style:{display:"flex",alignItems:"center",gap:"5px"},children:[X.jsx("span",{className:"desktop-only-label",children:"Site"}),X.jsx("input",{type:"text",className:"site-number-input",value:p,onChange:x=>d(x.target.value),onBlur:m,onKeyDown:_,"aria-label":"Site number",title:"Type site number and press Enter to jump to site"}),X.jsxs("span",{children:[X.jsx("span",{className:"desktop-only-label",children:"of "}),X.jsx("span",{className:"mobile-only-slash",children:"/"}),c]})]}),X.jsx("button",{type:"button",className:"mobile-only-nav btn-dock-icon",onClick:()=>i(1),"aria-label":"Next Site",title:"Next Site",children:X.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:X.jsx("polyline",{points:"9 18 15 12 9 6"})})}),X.jsx("span",{className:"pill-divider desktop-only-item",children:"|"}),X.jsx("button",{type:"button",className:"btn-text-action desktop-only-item",onClick:r,children:"Random Site"}),X.jsx("span",{className:"pill-divider mobile-only-nav",children:"|"}),X.jsx("button",{type:"button",className:`btn-text-action mobile-only-nav btn-dock-pill ${o?"active":""}`,onClick:()=>a(!o),children:"Filters"}),X.jsx("button",{type:"button",className:"btn-text-action mobile-only-nav btn-dock-pill btn-dock-primary",onClick:()=>{a(!1),u(!0)},children:"+ Site"}),X.jsx("span",{className:"pill-divider",children:"|"}),X.jsxs("a",{href:KR,target:"_blank",rel:"noopener noreferrer",className:"github-pill-link",title:"View source, Python CLI & docs on GitHub","aria-label":"GitHub repository",children:[X.jsx("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:X.jsx("path",{d:"M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"})}),X.jsx("span",{className:"desktop-only-label",children:"GitHub"})]})]})};var np={exports:{}};/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */(function(t,e){(function(n,i){i(e)})(mM,function(n){var i="1.9.4";function r(s){var l,f,v,E;for(f=1,v=arguments.length;f<v;f++){E=arguments[f];for(l in E)s[l]=E[l]}return s}var o=Object.create||function(){function s(){}return function(l){return s.prototype=l,new s}}();function a(s,l){var f=Array.prototype.slice;if(s.bind)return s.bind.apply(s,f.call(arguments,1));var v=f.call(arguments,2);return function(){return s.apply(l,v.length?v.concat(f.call(arguments)):arguments)}}var u=0;function c(s){return"_leaflet_id"in s||(s._leaflet_id=++u),s._leaflet_id}function h(s,l,f){var v,E,C,k;return k=function(){v=!1,E&&(C.apply(f,E),E=!1)},C=function(){v?E=arguments:(s.apply(f,arguments),setTimeout(k,l),v=!0)},C}function p(s,l,f){var v=l[1],E=l[0],C=v-E;return s===v&&f?s:((s-E)%C+C)%C+E}function d(){return!1}function m(s,l){if(l===!1)return s;var f=Math.pow(10,l===void 0?6:l);return Math.round(s*f)/f}function _(s){return s.trim?s.trim():s.replace(/^\s+|\s+$/g,"")}function x(s){return _(s).split(/\s+/)}function S(s,l){Object.prototype.hasOwnProperty.call(s,"options")||(s.options=s.options?o(s.options):{});for(var f in l)s.options[f]=l[f];return s.options}function y(s,l,f){var v=[];for(var E in s)v.push(encodeURIComponent(f?E.toUpperCase():E)+"="+encodeURIComponent(s[E]));return(!l||l.indexOf("?")===-1?"?":"&")+v.join("&")}var g=/\{ *([\w_ -]+) *\}/g;function w(s,l){return s.replace(g,function(f,v){var E=l[v];if(E===void 0)throw new Error("No value provided for variable "+f);return typeof E=="function"&&(E=E(l)),E})}var M=Array.isArray||function(s){return Object.prototype.toString.call(s)==="[object Array]"};function T(s,l){for(var f=0;f<s.length;f++)if(s[f]===l)return f;return-1}var I="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function N(s){return window["webkit"+s]||window["moz"+s]||window["ms"+s]}var P=0;function F(s){var l=+new Date,f=Math.max(0,16-(l-P));return P=l+f,window.setTimeout(s,f)}var K=window.requestAnimationFrame||N("RequestAnimationFrame")||F,A=window.cancelAnimationFrame||N("CancelAnimationFrame")||N("CancelRequestAnimationFrame")||function(s){window.clearTimeout(s)};function U(s,l,f){if(f&&K===F)s.call(l);else return K.call(window,a(s,l))}function le(s){s&&A.call(window,s)}var ue={__proto__:null,extend:r,create:o,bind:a,get lastId(){return u},stamp:c,throttle:h,wrapNum:p,falseFn:d,formatNum:m,trim:_,splitWords:x,setOptions:S,getParamString:y,template:w,isArray:M,indexOf:T,emptyImageUrl:I,requestFn:K,cancelFn:A,requestAnimFrame:U,cancelAnimFrame:le};function z(){}z.extend=function(s){var l=function(){S(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},f=l.__super__=this.prototype,v=o(f);v.constructor=l,l.prototype=v;for(var E in this)Object.prototype.hasOwnProperty.call(this,E)&&E!=="prototype"&&E!=="__super__"&&(l[E]=this[E]);return s.statics&&r(l,s.statics),s.includes&&(J(s.includes),r.apply(null,[v].concat(s.includes))),r(v,s),delete v.statics,delete v.includes,v.options&&(v.options=f.options?o(f.options):{},r(v.options,s.options)),v._initHooks=[],v.callInitHooks=function(){if(!this._initHooksCalled){f.callInitHooks&&f.callInitHooks.call(this),this._initHooksCalled=!0;for(var C=0,k=v._initHooks.length;C<k;C++)v._initHooks[C].call(this)}},l},z.include=function(s){var l=this.prototype.options;return r(this.prototype,s),s.options&&(this.prototype.options=l,this.mergeOptions(s.options)),this},z.mergeOptions=function(s){return r(this.prototype.options,s),this},z.addInitHook=function(s){var l=Array.prototype.slice.call(arguments,1),f=typeof s=="function"?s:function(){this[s].apply(this,l)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(f),this};function J(s){if(!(typeof L>"u"||!L||!L.Mixin)){s=M(s)?s:[s];for(var l=0;l<s.length;l++)s[l]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var Z={on:function(s,l,f){if(typeof s=="object")for(var v in s)this._on(v,s[v],l);else{s=x(s);for(var E=0,C=s.length;E<C;E++)this._on(s[E],l,f)}return this},off:function(s,l,f){if(!arguments.length)delete this._events;else if(typeof s=="object")for(var v in s)this._off(v,s[v],l);else{s=x(s);for(var E=arguments.length===1,C=0,k=s.length;C<k;C++)E?this._off(s[C]):this._off(s[C],l,f)}return this},_on:function(s,l,f,v){if(typeof l!="function"){console.warn("wrong listener type: "+typeof l);return}if(this._listens(s,l,f)===!1){f===this&&(f=void 0);var E={fn:l,ctx:f};v&&(E.once=!0),this._events=this._events||{},this._events[s]=this._events[s]||[],this._events[s].push(E)}},_off:function(s,l,f){var v,E,C;if(this._events&&(v=this._events[s],!!v)){if(arguments.length===1){if(this._firingCount)for(E=0,C=v.length;E<C;E++)v[E].fn=d;delete this._events[s];return}if(typeof l!="function"){console.warn("wrong listener type: "+typeof l);return}var k=this._listens(s,l,f);if(k!==!1){var j=v[k];this._firingCount&&(j.fn=d,this._events[s]=v=v.slice()),v.splice(k,1)}}},fire:function(s,l,f){if(!this.listens(s,f))return this;var v=r({},l,{type:s,target:this,sourceTarget:l&&l.sourceTarget||this});if(this._events){var E=this._events[s];if(E){this._firingCount=this._firingCount+1||1;for(var C=0,k=E.length;C<k;C++){var j=E[C],Q=j.fn;j.once&&this.off(s,Q,j.ctx),Q.call(j.ctx||this,v)}this._firingCount--}}return f&&this._propagateEvent(v),this},listens:function(s,l,f,v){typeof s!="string"&&console.warn('"string" type argument expected');var E=l;typeof l!="function"&&(v=!!l,E=void 0,f=void 0);var C=this._events&&this._events[s];if(C&&C.length&&this._listens(s,E,f)!==!1)return!0;if(v){for(var k in this._eventParents)if(this._eventParents[k].listens(s,l,f,v))return!0}return!1},_listens:function(s,l,f){if(!this._events)return!1;var v=this._events[s]||[];if(!l)return!!v.length;f===this&&(f=void 0);for(var E=0,C=v.length;E<C;E++)if(v[E].fn===l&&v[E].ctx===f)return E;return!1},once:function(s,l,f){if(typeof s=="object")for(var v in s)this._on(v,s[v],l,!0);else{s=x(s);for(var E=0,C=s.length;E<C;E++)this._on(s[E],l,f,!0)}return this},addEventParent:function(s){return this._eventParents=this._eventParents||{},this._eventParents[c(s)]=s,this},removeEventParent:function(s){return this._eventParents&&delete this._eventParents[c(s)],this},_propagateEvent:function(s){for(var l in this._eventParents)this._eventParents[l].fire(s.type,r({layer:s.target,propagatedFrom:s.target},s),!0)}};Z.addEventListener=Z.on,Z.removeEventListener=Z.clearAllEventListeners=Z.off,Z.addOneTimeEventListener=Z.once,Z.fireEvent=Z.fire,Z.hasEventListeners=Z.listens;var se=z.extend(Z);function O(s,l,f){this.x=f?Math.round(s):s,this.y=f?Math.round(l):l}var $=Math.trunc||function(s){return s>0?Math.floor(s):Math.ceil(s)};O.prototype={clone:function(){return new O(this.x,this.y)},add:function(s){return this.clone()._add(H(s))},_add:function(s){return this.x+=s.x,this.y+=s.y,this},subtract:function(s){return this.clone()._subtract(H(s))},_subtract:function(s){return this.x-=s.x,this.y-=s.y,this},divideBy:function(s){return this.clone()._divideBy(s)},_divideBy:function(s){return this.x/=s,this.y/=s,this},multiplyBy:function(s){return this.clone()._multiplyBy(s)},_multiplyBy:function(s){return this.x*=s,this.y*=s,this},scaleBy:function(s){return new O(this.x*s.x,this.y*s.y)},unscaleBy:function(s){return new O(this.x/s.x,this.y/s.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=$(this.x),this.y=$(this.y),this},distanceTo:function(s){s=H(s);var l=s.x-this.x,f=s.y-this.y;return Math.sqrt(l*l+f*f)},equals:function(s){return s=H(s),s.x===this.x&&s.y===this.y},contains:function(s){return s=H(s),Math.abs(s.x)<=Math.abs(this.x)&&Math.abs(s.y)<=Math.abs(this.y)},toString:function(){return"Point("+m(this.x)+", "+m(this.y)+")"}};function H(s,l,f){return s instanceof O?s:M(s)?new O(s[0],s[1]):s==null?s:typeof s=="object"&&"x"in s&&"y"in s?new O(s.x,s.y):new O(s,l,f)}function ie(s,l){if(s)for(var f=l?[s,l]:s,v=0,E=f.length;v<E;v++)this.extend(f[v])}ie.prototype={extend:function(s){var l,f;if(!s)return this;if(s instanceof O||typeof s[0]=="number"||"x"in s)l=f=H(s);else if(s=pe(s),l=s.min,f=s.max,!l||!f)return this;return!this.min&&!this.max?(this.min=l.clone(),this.max=f.clone()):(this.min.x=Math.min(l.x,this.min.x),this.max.x=Math.max(f.x,this.max.x),this.min.y=Math.min(l.y,this.min.y),this.max.y=Math.max(f.y,this.max.y)),this},getCenter:function(s){return H((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,s)},getBottomLeft:function(){return H(this.min.x,this.max.y)},getTopRight:function(){return H(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(s){var l,f;return typeof s[0]=="number"||s instanceof O?s=H(s):s=pe(s),s instanceof ie?(l=s.min,f=s.max):l=f=s,l.x>=this.min.x&&f.x<=this.max.x&&l.y>=this.min.y&&f.y<=this.max.y},intersects:function(s){s=pe(s);var l=this.min,f=this.max,v=s.min,E=s.max,C=E.x>=l.x&&v.x<=f.x,k=E.y>=l.y&&v.y<=f.y;return C&&k},overlaps:function(s){s=pe(s);var l=this.min,f=this.max,v=s.min,E=s.max,C=E.x>l.x&&v.x<f.x,k=E.y>l.y&&v.y<f.y;return C&&k},isValid:function(){return!!(this.min&&this.max)},pad:function(s){var l=this.min,f=this.max,v=Math.abs(l.x-f.x)*s,E=Math.abs(l.y-f.y)*s;return pe(H(l.x-v,l.y-E),H(f.x+v,f.y+E))},equals:function(s){return s?(s=pe(s),this.min.equals(s.getTopLeft())&&this.max.equals(s.getBottomRight())):!1}};function pe(s,l){return!s||s instanceof ie?s:new ie(s,l)}function Ie(s,l){if(s)for(var f=l?[s,l]:s,v=0,E=f.length;v<E;v++)this.extend(f[v])}Ie.prototype={extend:function(s){var l=this._southWest,f=this._northEast,v,E;if(s instanceof ae)v=s,E=s;else if(s instanceof Ie){if(v=s._southWest,E=s._northEast,!v||!E)return this}else return s?this.extend(ce(s)||W(s)):this;return!l&&!f?(this._southWest=new ae(v.lat,v.lng),this._northEast=new ae(E.lat,E.lng)):(l.lat=Math.min(v.lat,l.lat),l.lng=Math.min(v.lng,l.lng),f.lat=Math.max(E.lat,f.lat),f.lng=Math.max(E.lng,f.lng)),this},pad:function(s){var l=this._southWest,f=this._northEast,v=Math.abs(l.lat-f.lat)*s,E=Math.abs(l.lng-f.lng)*s;return new Ie(new ae(l.lat-v,l.lng-E),new ae(f.lat+v,f.lng+E))},getCenter:function(){return new ae((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new ae(this.getNorth(),this.getWest())},getSouthEast:function(){return new ae(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(s){typeof s[0]=="number"||s instanceof ae||"lat"in s?s=ce(s):s=W(s);var l=this._southWest,f=this._northEast,v,E;return s instanceof Ie?(v=s.getSouthWest(),E=s.getNorthEast()):v=E=s,v.lat>=l.lat&&E.lat<=f.lat&&v.lng>=l.lng&&E.lng<=f.lng},intersects:function(s){s=W(s);var l=this._southWest,f=this._northEast,v=s.getSouthWest(),E=s.getNorthEast(),C=E.lat>=l.lat&&v.lat<=f.lat,k=E.lng>=l.lng&&v.lng<=f.lng;return C&&k},overlaps:function(s){s=W(s);var l=this._southWest,f=this._northEast,v=s.getSouthWest(),E=s.getNorthEast(),C=E.lat>l.lat&&v.lat<f.lat,k=E.lng>l.lng&&v.lng<f.lng;return C&&k},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(s,l){return s?(s=W(s),this._southWest.equals(s.getSouthWest(),l)&&this._northEast.equals(s.getNorthEast(),l)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function W(s,l){return s instanceof Ie?s:new Ie(s,l)}function ae(s,l,f){if(isNaN(s)||isNaN(l))throw new Error("Invalid LatLng object: ("+s+", "+l+")");this.lat=+s,this.lng=+l,f!==void 0&&(this.alt=+f)}ae.prototype={equals:function(s,l){if(!s)return!1;s=ce(s);var f=Math.max(Math.abs(this.lat-s.lat),Math.abs(this.lng-s.lng));return f<=(l===void 0?1e-9:l)},toString:function(s){return"LatLng("+m(this.lat,s)+", "+m(this.lng,s)+")"},distanceTo:function(s){return Ne.distance(this,ce(s))},wrap:function(){return Ne.wrapLatLng(this)},toBounds:function(s){var l=180*s/40075017,f=l/Math.cos(Math.PI/180*this.lat);return W([this.lat-l,this.lng-f],[this.lat+l,this.lng+f])},clone:function(){return new ae(this.lat,this.lng,this.alt)}};function ce(s,l,f){return s instanceof ae?s:M(s)&&typeof s[0]!="object"?s.length===3?new ae(s[0],s[1],s[2]):s.length===2?new ae(s[0],s[1]):null:s==null?s:typeof s=="object"&&"lat"in s?new ae(s.lat,"lng"in s?s.lng:s.lon,s.alt):l===void 0?null:new ae(s,l,f)}var Fe={latLngToPoint:function(s,l){var f=this.projection.project(s),v=this.scale(l);return this.transformation._transform(f,v)},pointToLatLng:function(s,l){var f=this.scale(l),v=this.transformation.untransform(s,f);return this.projection.unproject(v)},project:function(s){return this.projection.project(s)},unproject:function(s){return this.projection.unproject(s)},scale:function(s){return 256*Math.pow(2,s)},zoom:function(s){return Math.log(s/256)/Math.LN2},getProjectedBounds:function(s){if(this.infinite)return null;var l=this.projection.bounds,f=this.scale(s),v=this.transformation.transform(l.min,f),E=this.transformation.transform(l.max,f);return new ie(v,E)},infinite:!1,wrapLatLng:function(s){var l=this.wrapLng?p(s.lng,this.wrapLng,!0):s.lng,f=this.wrapLat?p(s.lat,this.wrapLat,!0):s.lat,v=s.alt;return new ae(f,l,v)},wrapLatLngBounds:function(s){var l=s.getCenter(),f=this.wrapLatLng(l),v=l.lat-f.lat,E=l.lng-f.lng;if(v===0&&E===0)return s;var C=s.getSouthWest(),k=s.getNorthEast(),j=new ae(C.lat-v,C.lng-E),Q=new ae(k.lat-v,k.lng-E);return new Ie(j,Q)}},Ne=r({},Fe,{wrapLng:[-180,180],R:6371e3,distance:function(s,l){var f=Math.PI/180,v=s.lat*f,E=l.lat*f,C=Math.sin((l.lat-s.lat)*f/2),k=Math.sin((l.lng-s.lng)*f/2),j=C*C+Math.cos(v)*Math.cos(E)*k*k,Q=2*Math.atan2(Math.sqrt(j),Math.sqrt(1-j));return this.R*Q}}),De=6378137,xe={R:De,MAX_LATITUDE:85.0511287798,project:function(s){var l=Math.PI/180,f=this.MAX_LATITUDE,v=Math.max(Math.min(f,s.lat),-f),E=Math.sin(v*l);return new O(this.R*s.lng*l,this.R*Math.log((1+E)/(1-E))/2)},unproject:function(s){var l=180/Math.PI;return new ae((2*Math.atan(Math.exp(s.y/this.R))-Math.PI/2)*l,s.x*l/this.R)},bounds:function(){var s=De*Math.PI;return new ie([-s,-s],[s,s])}()};function ye(s,l,f,v){if(M(s)){this._a=s[0],this._b=s[1],this._c=s[2],this._d=s[3];return}this._a=s,this._b=l,this._c=f,this._d=v}ye.prototype={transform:function(s,l){return this._transform(s.clone(),l)},_transform:function(s,l){return l=l||1,s.x=l*(this._a*s.x+this._b),s.y=l*(this._c*s.y+this._d),s},untransform:function(s,l){return l=l||1,new O((s.x/l-this._b)/this._a,(s.y/l-this._d)/this._c)}};function B(s,l,f,v){return new ye(s,l,f,v)}var Xe=r({},Ne,{code:"EPSG:3857",projection:xe,transformation:function(){var s=.5/(Math.PI*xe.R);return B(s,.5,-s,.5)}()}),Se=r({},Xe,{code:"EPSG:900913"});function Re(s){return document.createElementNS("http://www.w3.org/2000/svg",s)}function Me(s,l){var f="",v,E,C,k,j,Q;for(v=0,C=s.length;v<C;v++){for(j=s[v],E=0,k=j.length;E<k;E++)Q=j[E],f+=(E?"L":"M")+Q.x+" "+Q.y;f+=l?ze.svg?"z":"x":""}return f||"M0 0"}var Be=document.documentElement.style,he="ActiveXObject"in window,me=he&&!document.addEventListener,Oe="msLaunchUri"in navigator&&!("documentMode"in document),D=ii("webkit"),b=ii("android"),Y=ii("android 2")||ii("android 3"),oe=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),ge=b&&ii("Google")&&oe<537&&!("AudioNode"in window),de=!!window.opera,qe=!Oe&&ii("chrome"),Ze=ii("gecko")&&!D&&!de&&!he,Ee=!qe&&ii("safari"),Ae=ii("phantom"),Je="OTransition"in Be,ve=navigator.platform.indexOf("Win")===0,yt=he&&"transition"in Be,tt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Y,We="MozPerspective"in Be,He=!window.L_DISABLE_3D&&(yt||tt||We)&&!Je&&!Ae,ke=typeof orientation<"u"||ii("mobile"),ft=ke&&D,nt=ke&&tt,bt=!window.PointerEvent&&window.MSPointerEvent,G=!!(window.PointerEvent||bt),be="ontouchstart"in window||!!window.TouchEvent,ee=!window.L_NO_TOUCH&&(be||G),we=ke&&de,Ce=ke&&Ze,ut=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,wt=function(){var s=!1;try{var l=Object.defineProperty({},"passive",{get:function(){s=!0}});window.addEventListener("testPassiveEventSupport",d,l),window.removeEventListener("testPassiveEventSupport",d,l)}catch{}return s}(),qt=function(){return!!document.createElement("canvas").getContext}(),_n=!!(document.createElementNS&&Re("svg").createSVGRect),Tt=!!_n&&function(){var s=document.createElement("div");return s.innerHTML="<svg/>",(s.firstChild&&s.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"}(),un=!_n&&function(){try{var s=document.createElement("div");s.innerHTML='<v:shape adj="1"/>';var l=s.firstChild;return l.style.behavior="url(#default#VML)",l&&typeof l.adj=="object"}catch{return!1}}(),ni=navigator.platform.indexOf("Mac")===0,zl=navigator.platform.indexOf("Linux")===0;function ii(s){return navigator.userAgent.toLowerCase().indexOf(s)>=0}var ze={ie:he,ielt9:me,edge:Oe,webkit:D,android:b,android23:Y,androidStock:ge,opera:de,chrome:qe,gecko:Ze,safari:Ee,phantom:Ae,opera12:Je,win:ve,ie3d:yt,webkit3d:tt,gecko3d:We,any3d:He,mobile:ke,mobileWebkit:ft,mobileWebkit3d:nt,msPointer:bt,pointer:G,touch:ee,touchNative:be,mobileOpera:we,mobileGecko:Ce,retina:ut,passiveEvents:wt,canvas:qt,svg:_n,vml:un,inlineSvg:Tt,mac:ni,linux:zl},fa=ze.msPointer?"MSPointerDown":"pointerdown",ls=ze.msPointer?"MSPointerMove":"pointermove",da=ze.msPointer?"MSPointerUp":"pointerup",pa=ze.msPointer?"MSPointerCancel":"pointercancel",ma={touchstart:fa,touchmove:ls,touchend:da,touchcancel:pa},Bl={touchstart:Ke,touchmove:je,touchend:je,touchcancel:je},yr={},R=!1;function V(s,l,f){return l==="touchstart"&&Ge(),Bl[l]?(f=Bl[l].bind(this,f),s.addEventListener(ma[l],f,!1),f):(console.warn("wrong event specified:",l),d)}function ne(s,l,f){if(!ma[l]){console.warn("wrong event specified:",l);return}s.removeEventListener(ma[l],f,!1)}function re(s){yr[s.pointerId]=s}function q(s){yr[s.pointerId]&&(yr[s.pointerId]=s)}function Le(s){delete yr[s.pointerId]}function Ge(){R||(document.addEventListener(fa,re,!0),document.addEventListener(ls,q,!0),document.addEventListener(da,Le,!0),document.addEventListener(pa,Le,!0),R=!0)}function je(s,l){if(l.pointerType!==(l.MSPOINTER_TYPE_MOUSE||"mouse")){l.touches=[];for(var f in yr)l.touches.push(yr[f]);l.changedTouches=[l],s(l)}}function Ke(s,l){l.MSPOINTER_TYPE_TOUCH&&l.pointerType===l.MSPOINTER_TYPE_TOUCH&&fn(l),je(s,l)}function st(s){var l={},f,v;for(v in s)f=s[v],l[v]=f&&f.bind?f.bind(s):f;return s=l,l.type="dblclick",l.detail=2,l.isTrusted=!1,l._simulated=!0,l}var et=200;function it(s,l){s.addEventListener("dblclick",l);var f=0,v;function E(C){if(C.detail!==1){v=C.detail;return}if(!(C.pointerType==="mouse"||C.sourceCapabilities&&!C.sourceCapabilities.firesTouchEvents)){var k=Mm(C);if(!(k.some(function(Q){return Q instanceof HTMLLabelElement&&Q.attributes.for})&&!k.some(function(Q){return Q instanceof HTMLInputElement||Q instanceof HTMLSelectElement}))){var j=Date.now();j-f<=et?(v++,v===2&&l(st(C))):v=1,f=j}}}return s.addEventListener("click",E),{dblclick:l,simDblclick:E}}function Ot(s,l){s.removeEventListener("dblclick",l.dblclick),s.removeEventListener("click",l.simDblclick)}var cn=hs(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),Dt=hs(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),ri=Dt==="webkitTransition"||Dt==="OTransition"?Dt+"End":"transitionend";function Ct(s){return typeof s=="string"?document.getElementById(s):s}function Qe(s,l){var f=s.style[l]||s.currentStyle&&s.currentStyle[l];if((!f||f==="auto")&&document.defaultView){var v=document.defaultView.getComputedStyle(s,null);f=v?v[l]:null}return f==="auto"?null:f}function dt(s,l,f){var v=document.createElement(s);return v.className=l||"",f&&f.appendChild(v),v}function Ye(s){var l=s.parentNode;l&&l.removeChild(s)}function si(s){for(;s.firstChild;)s.removeChild(s.firstChild)}function Zi(s){var l=s.parentNode;l&&l.lastChild!==s&&l.appendChild(s)}function oi(s){var l=s.parentNode;l&&l.firstChild!==s&&l.insertBefore(s,l.firstChild)}function us(s,l){if(s.classList!==void 0)return s.classList.contains(l);var f=hn(s);return f.length>0&&new RegExp("(^|\\s)"+l+"(\\s|$)").test(f)}function Ve(s,l){if(s.classList!==void 0)for(var f=x(l),v=0,E=f.length;v<E;v++)s.classList.add(f[v]);else if(!us(s,l)){var C=hn(s);cs(s,(C?C+" ":"")+l)}}function Mt(s,l){s.classList!==void 0?s.classList.remove(l):cs(s,_((" "+hn(s)+" ").replace(" "+l+" "," ")))}function cs(s,l){s.className.baseVal===void 0?s.className=l:s.className.baseVal=l}function hn(s){return s.correspondingElement&&(s=s.correspondingElement),s.className.baseVal===void 0?s.className:s.className.baseVal}function vn(s,l){"opacity"in s.style?s.style.opacity=l:"filter"in s.style&&fh(s,l)}function fh(s,l){var f=!1,v="DXImageTransform.Microsoft.Alpha";try{f=s.filters.item(v)}catch{if(l===1)return}l=Math.round(l*100),f?(f.Enabled=l!==100,f.Opacity=l):s.style.filter+=" progid:"+v+"(opacity="+l+")"}function hs(s){for(var l=document.documentElement.style,f=0;f<s.length;f++)if(s[f]in l)return s[f];return!1}function fs(s,l,f){var v=l||new O(0,0);s.style[cn]=(ze.ie3d?"translate("+v.x+"px,"+v.y+"px)":"translate3d("+v.x+"px,"+v.y+"px,0)")+(f?" scale("+f+")":"")}function Xt(s,l){s._leaflet_pos=l,ze.any3d?fs(s,l):(s.style.left=l.x+"px",s.style.top=l.y+"px")}function ds(s){return s._leaflet_pos||new O(0,0)}var ga,_a,dh;if("onselectstart"in document)ga=function(){rt(window,"selectstart",fn)},_a=function(){Lt(window,"selectstart",fn)};else{var va=hs(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);ga=function(){if(va){var s=document.documentElement.style;dh=s[va],s[va]="none"}},_a=function(){va&&(document.documentElement.style[va]=dh,dh=void 0)}}function ph(){rt(window,"dragstart",fn)}function mh(){Lt(window,"dragstart",fn)}var Hl,gh;function _h(s){for(;s.tabIndex===-1;)s=s.parentNode;s.style&&(Gl(),Hl=s,gh=s.style.outlineStyle,s.style.outlineStyle="none",rt(window,"keydown",Gl))}function Gl(){Hl&&(Hl.style.outlineStyle=gh,Hl=void 0,gh=void 0,Lt(window,"keydown",Gl))}function ym(s){do s=s.parentNode;while((!s.offsetWidth||!s.offsetHeight)&&s!==document.body);return s}function vh(s){var l=s.getBoundingClientRect();return{x:l.width/s.offsetWidth||1,y:l.height/s.offsetHeight||1,boundingClientRect:l}}var SS={__proto__:null,TRANSFORM:cn,TRANSITION:Dt,TRANSITION_END:ri,get:Ct,getStyle:Qe,create:dt,remove:Ye,empty:si,toFront:Zi,toBack:oi,hasClass:us,addClass:Ve,removeClass:Mt,setClass:cs,getClass:hn,setOpacity:vn,testProp:hs,setTransform:fs,setPosition:Xt,getPosition:ds,get disableTextSelection(){return ga},get enableTextSelection(){return _a},disableImageDrag:ph,enableImageDrag:mh,preventOutline:_h,restoreOutline:Gl,getSizedParentNode:ym,getScale:vh};function rt(s,l,f,v){if(l&&typeof l=="object")for(var E in l)yh(s,E,l[E],f);else{l=x(l);for(var C=0,k=l.length;C<k;C++)yh(s,l[C],f,v)}return this}var Ui="_leaflet_events";function Lt(s,l,f,v){if(arguments.length===1)Sm(s),delete s[Ui];else if(l&&typeof l=="object")for(var E in l)Sh(s,E,l[E],f);else if(l=x(l),arguments.length===2)Sm(s,function(j){return T(l,j)!==-1});else for(var C=0,k=l.length;C<k;C++)Sh(s,l[C],f,v);return this}function Sm(s,l){for(var f in s[Ui]){var v=f.split(/\d/)[0];(!l||l(v))&&Sh(s,v,null,null,f)}}var xh={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function yh(s,l,f,v){var E=l+c(f)+(v?"_"+c(v):"");if(s[Ui]&&s[Ui][E])return this;var C=function(j){return f.call(v||s,j||window.event)},k=C;!ze.touchNative&&ze.pointer&&l.indexOf("touch")===0?C=V(s,l,C):ze.touch&&l==="dblclick"?C=it(s,C):"addEventListener"in s?l==="touchstart"||l==="touchmove"||l==="wheel"||l==="mousewheel"?s.addEventListener(xh[l]||l,C,ze.passiveEvents?{passive:!1}:!1):l==="mouseenter"||l==="mouseleave"?(C=function(j){j=j||window.event,Eh(s,j)&&k(j)},s.addEventListener(xh[l],C,!1)):s.addEventListener(l,k,!1):s.attachEvent("on"+l,C),s[Ui]=s[Ui]||{},s[Ui][E]=C}function Sh(s,l,f,v,E){E=E||l+c(f)+(v?"_"+c(v):"");var C=s[Ui]&&s[Ui][E];if(!C)return this;!ze.touchNative&&ze.pointer&&l.indexOf("touch")===0?ne(s,l,C):ze.touch&&l==="dblclick"?Ot(s,C):"removeEventListener"in s?s.removeEventListener(xh[l]||l,C,!1):s.detachEvent("on"+l,C),s[Ui][E]=null}function ps(s){return s.stopPropagation?s.stopPropagation():s.originalEvent?s.originalEvent._stopped=!0:s.cancelBubble=!0,this}function Mh(s){return yh(s,"wheel",ps),this}function xa(s){return rt(s,"mousedown touchstart dblclick contextmenu",ps),s._leaflet_disable_click=!0,this}function fn(s){return s.preventDefault?s.preventDefault():s.returnValue=!1,this}function ms(s){return fn(s),ps(s),this}function Mm(s){if(s.composedPath)return s.composedPath();for(var l=[],f=s.target;f;)l.push(f),f=f.parentNode;return l}function Em(s,l){if(!l)return new O(s.clientX,s.clientY);var f=vh(l),v=f.boundingClientRect;return new O((s.clientX-v.left)/f.x-l.clientLeft,(s.clientY-v.top)/f.y-l.clientTop)}var MS=ze.linux&&ze.chrome?window.devicePixelRatio:ze.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function wm(s){return ze.edge?s.wheelDeltaY/2:s.deltaY&&s.deltaMode===0?-s.deltaY/MS:s.deltaY&&s.deltaMode===1?-s.deltaY*20:s.deltaY&&s.deltaMode===2?-s.deltaY*60:s.deltaX||s.deltaZ?0:s.wheelDelta?(s.wheelDeltaY||s.wheelDelta)/2:s.detail&&Math.abs(s.detail)<32765?-s.detail*20:s.detail?s.detail/-32765*60:0}function Eh(s,l){var f=l.relatedTarget;if(!f)return!0;try{for(;f&&f!==s;)f=f.parentNode}catch{return!1}return f!==s}var ES={__proto__:null,on:rt,off:Lt,stopPropagation:ps,disableScrollPropagation:Mh,disableClickPropagation:xa,preventDefault:fn,stop:ms,getPropagationPath:Mm,getMousePosition:Em,getWheelDelta:wm,isExternalTarget:Eh,addListener:rt,removeListener:Lt},Tm=se.extend({run:function(s,l,f,v){this.stop(),this._el=s,this._inProgress=!0,this._duration=f||.25,this._easeOutPower=1/Math.max(v||.5,.2),this._startPos=ds(s),this._offset=l.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=U(this._animate,this),this._step()},_step:function(s){var l=+new Date-this._startTime,f=this._duration*1e3;l<f?this._runFrame(this._easeOut(l/f),s):(this._runFrame(1),this._complete())},_runFrame:function(s,l){var f=this._startPos.add(this._offset.multiplyBy(s));l&&f._round(),Xt(this._el,f),this.fire("step")},_complete:function(){le(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(s){return 1-Math.pow(1-s,this._easeOutPower)}}),mt=se.extend({options:{crs:Xe,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(s,l){l=S(this,l),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(s),this._initLayout(),this._onResize=a(this._onResize,this),this._initEvents(),l.maxBounds&&this.setMaxBounds(l.maxBounds),l.zoom!==void 0&&(this._zoom=this._limitZoom(l.zoom)),l.center&&l.zoom!==void 0&&this.setView(ce(l.center),l.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=Dt&&ze.any3d&&!ze.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),rt(this._proxy,ri,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(s,l,f){if(l=l===void 0?this._zoom:this._limitZoom(l),s=this._limitCenter(ce(s),l,this.options.maxBounds),f=f||{},this._stop(),this._loaded&&!f.reset&&f!==!0){f.animate!==void 0&&(f.zoom=r({animate:f.animate},f.zoom),f.pan=r({animate:f.animate,duration:f.duration},f.pan));var v=this._zoom!==l?this._tryAnimatedZoom&&this._tryAnimatedZoom(s,l,f.zoom):this._tryAnimatedPan(s,f.pan);if(v)return clearTimeout(this._sizeTimer),this}return this._resetView(s,l,f.pan&&f.pan.noMoveStart),this},setZoom:function(s,l){return this._loaded?this.setView(this.getCenter(),s,{zoom:l}):(this._zoom=s,this)},zoomIn:function(s,l){return s=s||(ze.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+s,l)},zoomOut:function(s,l){return s=s||(ze.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-s,l)},setZoomAround:function(s,l,f){var v=this.getZoomScale(l),E=this.getSize().divideBy(2),C=s instanceof O?s:this.latLngToContainerPoint(s),k=C.subtract(E).multiplyBy(1-1/v),j=this.containerPointToLatLng(E.add(k));return this.setView(j,l,{zoom:f})},_getBoundsCenterZoom:function(s,l){l=l||{},s=s.getBounds?s.getBounds():W(s);var f=H(l.paddingTopLeft||l.padding||[0,0]),v=H(l.paddingBottomRight||l.padding||[0,0]),E=this.getBoundsZoom(s,!1,f.add(v));if(E=typeof l.maxZoom=="number"?Math.min(l.maxZoom,E):E,E===1/0)return{center:s.getCenter(),zoom:E};var C=v.subtract(f).divideBy(2),k=this.project(s.getSouthWest(),E),j=this.project(s.getNorthEast(),E),Q=this.unproject(k.add(j).divideBy(2).add(C),E);return{center:Q,zoom:E}},fitBounds:function(s,l){if(s=W(s),!s.isValid())throw new Error("Bounds are not valid.");var f=this._getBoundsCenterZoom(s,l);return this.setView(f.center,f.zoom,l)},fitWorld:function(s){return this.fitBounds([[-90,-180],[90,180]],s)},panTo:function(s,l){return this.setView(s,this._zoom,{pan:l})},panBy:function(s,l){if(s=H(s).round(),l=l||{},!s.x&&!s.y)return this.fire("moveend");if(l.animate!==!0&&!this.getSize().contains(s))return this._resetView(this.unproject(this.project(this.getCenter()).add(s)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Tm,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),l.noMoveStart||this.fire("movestart"),l.animate!==!1){Ve(this._mapPane,"leaflet-pan-anim");var f=this._getMapPanePos().subtract(s).round();this._panAnim.run(this._mapPane,f,l.duration||.25,l.easeLinearity)}else this._rawPanBy(s),this.fire("move").fire("moveend");return this},flyTo:function(s,l,f){if(f=f||{},f.animate===!1||!ze.any3d)return this.setView(s,l,f);this._stop();var v=this.project(this.getCenter()),E=this.project(s),C=this.getSize(),k=this._zoom;s=ce(s),l=l===void 0?k:l;var j=Math.max(C.x,C.y),Q=j*this.getZoomScale(k,l),fe=E.distanceTo(v)||1,Pe=1.42,$e=Pe*Pe;function ct(Zt){var eu=Zt?-1:1,hM=Zt?Q:j,fM=Q*Q-j*j+eu*$e*$e*fe*fe,dM=2*hM*$e*fe,Dh=fM/dM,sg=Math.sqrt(Dh*Dh+1)-Dh,pM=sg<1e-9?-18:Math.log(sg);return pM}function Cn(Zt){return(Math.exp(Zt)-Math.exp(-Zt))/2}function nn(Zt){return(Math.exp(Zt)+Math.exp(-Zt))/2}function li(Zt){return Cn(Zt)/nn(Zt)}var kn=ct(0);function Ks(Zt){return j*(nn(kn)/nn(kn+Pe*Zt))}function aM(Zt){return j*(nn(kn)*li(kn+Pe*Zt)-Cn(kn))/$e}function lM(Zt){return 1-Math.pow(1-Zt,1.5)}var uM=Date.now(),ig=(ct(1)-kn)/Pe,cM=f.duration?1e3*f.duration:1e3*ig*.8;function rg(){var Zt=(Date.now()-uM)/cM,eu=lM(Zt)*ig;Zt<=1?(this._flyToFrame=U(rg,this),this._move(this.unproject(v.add(E.subtract(v).multiplyBy(aM(eu)/fe)),k),this.getScaleZoom(j/Ks(eu),k),{flyTo:!0})):this._move(s,l)._moveEnd(!0)}return this._moveStart(!0,f.noMoveStart),rg.call(this),this},flyToBounds:function(s,l){var f=this._getBoundsCenterZoom(s,l);return this.flyTo(f.center,f.zoom,l)},setMaxBounds:function(s){return s=W(s),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),s.isValid()?(this.options.maxBounds=s,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(s){var l=this.options.minZoom;return this.options.minZoom=s,this._loaded&&l!==s&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(s):this},setMaxZoom:function(s){var l=this.options.maxZoom;return this.options.maxZoom=s,this._loaded&&l!==s&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(s):this},panInsideBounds:function(s,l){this._enforcingBounds=!0;var f=this.getCenter(),v=this._limitCenter(f,this._zoom,W(s));return f.equals(v)||this.panTo(v,l),this._enforcingBounds=!1,this},panInside:function(s,l){l=l||{};var f=H(l.paddingTopLeft||l.padding||[0,0]),v=H(l.paddingBottomRight||l.padding||[0,0]),E=this.project(this.getCenter()),C=this.project(s),k=this.getPixelBounds(),j=pe([k.min.add(f),k.max.subtract(v)]),Q=j.getSize();if(!j.contains(C)){this._enforcingBounds=!0;var fe=C.subtract(j.getCenter()),Pe=j.extend(C).getSize().subtract(Q);E.x+=fe.x<0?-Pe.x:Pe.x,E.y+=fe.y<0?-Pe.y:Pe.y,this.panTo(this.unproject(E),l),this._enforcingBounds=!1}return this},invalidateSize:function(s){if(!this._loaded)return this;s=r({animate:!1,pan:!0},s===!0?{animate:!0}:s);var l=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var f=this.getSize(),v=l.divideBy(2).round(),E=f.divideBy(2).round(),C=v.subtract(E);return!C.x&&!C.y?this:(s.animate&&s.pan?this.panBy(C):(s.pan&&this._rawPanBy(C),this.fire("move"),s.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(a(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:l,newSize:f}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(s){if(s=this._locateOptions=r({timeout:1e4,watch:!1},s),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var l=a(this._handleGeolocationResponse,this),f=a(this._handleGeolocationError,this);return s.watch?this._locationWatchId=navigator.geolocation.watchPosition(l,f,s):navigator.geolocation.getCurrentPosition(l,f,s),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(s){if(this._container._leaflet_id){var l=s.code,f=s.message||(l===1?"permission denied":l===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:l,message:"Geolocation error: "+f+"."})}},_handleGeolocationResponse:function(s){if(this._container._leaflet_id){var l=s.coords.latitude,f=s.coords.longitude,v=new ae(l,f),E=v.toBounds(s.coords.accuracy*2),C=this._locateOptions;if(C.setView){var k=this.getBoundsZoom(E);this.setView(v,C.maxZoom?Math.min(k,C.maxZoom):k)}var j={latlng:v,bounds:E,timestamp:s.timestamp};for(var Q in s.coords)typeof s.coords[Q]=="number"&&(j[Q]=s.coords[Q]);this.fire("locationfound",j)}},addHandler:function(s,l){if(!l)return this;var f=this[s]=new l(this);return this._handlers.push(f),this.options[s]&&f.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),Ye(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(le(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var s;for(s in this._layers)this._layers[s].remove();for(s in this._panes)Ye(this._panes[s]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(s,l){var f="leaflet-pane"+(s?" leaflet-"+s.replace("Pane","")+"-pane":""),v=dt("div",f,l||this._mapPane);return s&&(this._panes[s]=v),v},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var s=this.getPixelBounds(),l=this.unproject(s.getBottomLeft()),f=this.unproject(s.getTopRight());return new Ie(l,f)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(s,l,f){s=W(s),f=H(f||[0,0]);var v=this.getZoom()||0,E=this.getMinZoom(),C=this.getMaxZoom(),k=s.getNorthWest(),j=s.getSouthEast(),Q=this.getSize().subtract(f),fe=pe(this.project(j,v),this.project(k,v)).getSize(),Pe=ze.any3d?this.options.zoomSnap:1,$e=Q.x/fe.x,ct=Q.y/fe.y,Cn=l?Math.max($e,ct):Math.min($e,ct);return v=this.getScaleZoom(Cn,v),Pe&&(v=Math.round(v/(Pe/100))*(Pe/100),v=l?Math.ceil(v/Pe)*Pe:Math.floor(v/Pe)*Pe),Math.max(E,Math.min(C,v))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new O(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(s,l){var f=this._getTopLeftPoint(s,l);return new ie(f,f.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(s){return this.options.crs.getProjectedBounds(s===void 0?this.getZoom():s)},getPane:function(s){return typeof s=="string"?this._panes[s]:s},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(s,l){var f=this.options.crs;return l=l===void 0?this._zoom:l,f.scale(s)/f.scale(l)},getScaleZoom:function(s,l){var f=this.options.crs;l=l===void 0?this._zoom:l;var v=f.zoom(s*f.scale(l));return isNaN(v)?1/0:v},project:function(s,l){return l=l===void 0?this._zoom:l,this.options.crs.latLngToPoint(ce(s),l)},unproject:function(s,l){return l=l===void 0?this._zoom:l,this.options.crs.pointToLatLng(H(s),l)},layerPointToLatLng:function(s){var l=H(s).add(this.getPixelOrigin());return this.unproject(l)},latLngToLayerPoint:function(s){var l=this.project(ce(s))._round();return l._subtract(this.getPixelOrigin())},wrapLatLng:function(s){return this.options.crs.wrapLatLng(ce(s))},wrapLatLngBounds:function(s){return this.options.crs.wrapLatLngBounds(W(s))},distance:function(s,l){return this.options.crs.distance(ce(s),ce(l))},containerPointToLayerPoint:function(s){return H(s).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(s){return H(s).add(this._getMapPanePos())},containerPointToLatLng:function(s){var l=this.containerPointToLayerPoint(H(s));return this.layerPointToLatLng(l)},latLngToContainerPoint:function(s){return this.layerPointToContainerPoint(this.latLngToLayerPoint(ce(s)))},mouseEventToContainerPoint:function(s){return Em(s,this._container)},mouseEventToLayerPoint:function(s){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(s))},mouseEventToLatLng:function(s){return this.layerPointToLatLng(this.mouseEventToLayerPoint(s))},_initContainer:function(s){var l=this._container=Ct(s);if(l){if(l._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");rt(l,"scroll",this._onScroll,this),this._containerId=c(l)},_initLayout:function(){var s=this._container;this._fadeAnimated=this.options.fadeAnimation&&ze.any3d,Ve(s,"leaflet-container"+(ze.touch?" leaflet-touch":"")+(ze.retina?" leaflet-retina":"")+(ze.ielt9?" leaflet-oldie":"")+(ze.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var l=Qe(s,"position");l!=="absolute"&&l!=="relative"&&l!=="fixed"&&l!=="sticky"&&(s.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var s=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Xt(this._mapPane,new O(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(Ve(s.markerPane,"leaflet-zoom-hide"),Ve(s.shadowPane,"leaflet-zoom-hide"))},_resetView:function(s,l,f){Xt(this._mapPane,new O(0,0));var v=!this._loaded;this._loaded=!0,l=this._limitZoom(l),this.fire("viewprereset");var E=this._zoom!==l;this._moveStart(E,f)._move(s,l)._moveEnd(E),this.fire("viewreset"),v&&this.fire("load")},_moveStart:function(s,l){return s&&this.fire("zoomstart"),l||this.fire("movestart"),this},_move:function(s,l,f,v){l===void 0&&(l=this._zoom);var E=this._zoom!==l;return this._zoom=l,this._lastCenter=s,this._pixelOrigin=this._getNewPixelOrigin(s),v?f&&f.pinch&&this.fire("zoom",f):((E||f&&f.pinch)&&this.fire("zoom",f),this.fire("move",f)),this},_moveEnd:function(s){return s&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return le(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(s){Xt(this._mapPane,this._getMapPanePos().subtract(s))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(s){this._targets={},this._targets[c(this._container)]=this;var l=s?Lt:rt;l(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&l(window,"resize",this._onResize,this),ze.any3d&&this.options.transform3DLimit&&(s?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){le(this._resizeRequest),this._resizeRequest=U(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var s=this._getMapPanePos();Math.max(Math.abs(s.x),Math.abs(s.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(s,l){for(var f=[],v,E=l==="mouseout"||l==="mouseover",C=s.target||s.srcElement,k=!1;C;){if(v=this._targets[c(C)],v&&(l==="click"||l==="preclick")&&this._draggableMoved(v)){k=!0;break}if(v&&v.listens(l,!0)&&(E&&!Eh(C,s)||(f.push(v),E))||C===this._container)break;C=C.parentNode}return!f.length&&!k&&!E&&this.listens(l,!0)&&(f=[this]),f},_isClickDisabled:function(s){for(;s&&s!==this._container;){if(s._leaflet_disable_click)return!0;s=s.parentNode}},_handleDOMEvent:function(s){var l=s.target||s.srcElement;if(!(!this._loaded||l._leaflet_disable_events||s.type==="click"&&this._isClickDisabled(l))){var f=s.type;f==="mousedown"&&_h(l),this._fireDOMEvent(s,f)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(s,l,f){if(s.type==="click"){var v=r({},s);v.type="preclick",this._fireDOMEvent(v,v.type,f)}var E=this._findEventTargets(s,l);if(f){for(var C=[],k=0;k<f.length;k++)f[k].listens(l,!0)&&C.push(f[k]);E=C.concat(E)}if(E.length){l==="contextmenu"&&fn(s);var j=E[0],Q={originalEvent:s};if(s.type!=="keypress"&&s.type!=="keydown"&&s.type!=="keyup"){var fe=j.getLatLng&&(!j._radius||j._radius<=10);Q.containerPoint=fe?this.latLngToContainerPoint(j.getLatLng()):this.mouseEventToContainerPoint(s),Q.layerPoint=this.containerPointToLayerPoint(Q.containerPoint),Q.latlng=fe?j.getLatLng():this.layerPointToLatLng(Q.layerPoint)}for(k=0;k<E.length;k++)if(E[k].fire(l,Q,!0),Q.originalEvent._stopped||E[k].options.bubblingMouseEvents===!1&&T(this._mouseEvents,l)!==-1)return}},_draggableMoved:function(s){return s=s.dragging&&s.dragging.enabled()?s:this,s.dragging&&s.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var s=0,l=this._handlers.length;s<l;s++)this._handlers[s].disable()},whenReady:function(s,l){return this._loaded?s.call(l||this,{target:this}):this.on("load",s,l),this},_getMapPanePos:function(){return ds(this._mapPane)||new O(0,0)},_moved:function(){var s=this._getMapPanePos();return s&&!s.equals([0,0])},_getTopLeftPoint:function(s,l){var f=s&&l!==void 0?this._getNewPixelOrigin(s,l):this.getPixelOrigin();return f.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(s,l){var f=this.getSize()._divideBy(2);return this.project(s,l)._subtract(f)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(s,l,f){var v=this._getNewPixelOrigin(f,l);return this.project(s,l)._subtract(v)},_latLngBoundsToNewLayerBounds:function(s,l,f){var v=this._getNewPixelOrigin(f,l);return pe([this.project(s.getSouthWest(),l)._subtract(v),this.project(s.getNorthWest(),l)._subtract(v),this.project(s.getSouthEast(),l)._subtract(v),this.project(s.getNorthEast(),l)._subtract(v)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(s){return this.latLngToLayerPoint(s).subtract(this._getCenterLayerPoint())},_limitCenter:function(s,l,f){if(!f)return s;var v=this.project(s,l),E=this.getSize().divideBy(2),C=new ie(v.subtract(E),v.add(E)),k=this._getBoundsOffset(C,f,l);return Math.abs(k.x)<=1&&Math.abs(k.y)<=1?s:this.unproject(v.add(k),l)},_limitOffset:function(s,l){if(!l)return s;var f=this.getPixelBounds(),v=new ie(f.min.add(s),f.max.add(s));return s.add(this._getBoundsOffset(v,l))},_getBoundsOffset:function(s,l,f){var v=pe(this.project(l.getNorthEast(),f),this.project(l.getSouthWest(),f)),E=v.min.subtract(s.min),C=v.max.subtract(s.max),k=this._rebound(E.x,-C.x),j=this._rebound(E.y,-C.y);return new O(k,j)},_rebound:function(s,l){return s+l>0?Math.round(s-l)/2:Math.max(0,Math.ceil(s))-Math.max(0,Math.floor(l))},_limitZoom:function(s){var l=this.getMinZoom(),f=this.getMaxZoom(),v=ze.any3d?this.options.zoomSnap:1;return v&&(s=Math.round(s/v)*v),Math.max(l,Math.min(f,s))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Mt(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(s,l){var f=this._getCenterOffset(s)._trunc();return(l&&l.animate)!==!0&&!this.getSize().contains(f)?!1:(this.panBy(f,l),!0)},_createAnimProxy:function(){var s=this._proxy=dt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(s),this.on("zoomanim",function(l){var f=cn,v=this._proxy.style[f];fs(this._proxy,this.project(l.center,l.zoom),this.getZoomScale(l.zoom,1)),v===this._proxy.style[f]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){Ye(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var s=this.getCenter(),l=this.getZoom();fs(this._proxy,this.project(s,l),this.getZoomScale(l,1))},_catchTransitionEnd:function(s){this._animatingZoom&&s.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(s,l,f){if(this._animatingZoom)return!0;if(f=f||{},!this._zoomAnimated||f.animate===!1||this._nothingToAnimate()||Math.abs(l-this._zoom)>this.options.zoomAnimationThreshold)return!1;var v=this.getZoomScale(l),E=this._getCenterOffset(s)._divideBy(1-1/v);return f.animate!==!0&&!this.getSize().contains(E)?!1:(U(function(){this._moveStart(!0,f.noMoveStart||!1)._animateZoom(s,l,!0)},this),!0)},_animateZoom:function(s,l,f,v){this._mapPane&&(f&&(this._animatingZoom=!0,this._animateToCenter=s,this._animateToZoom=l,Ve(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:s,zoom:l,noUpdate:v}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(a(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Mt(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function wS(s,l){return new mt(s,l)}var Si=z.extend({options:{position:"topright"},initialize:function(s){S(this,s)},getPosition:function(){return this.options.position},setPosition:function(s){var l=this._map;return l&&l.removeControl(this),this.options.position=s,l&&l.addControl(this),this},getContainer:function(){return this._container},addTo:function(s){this.remove(),this._map=s;var l=this._container=this.onAdd(s),f=this.getPosition(),v=s._controlCorners[f];return Ve(l,"leaflet-control"),f.indexOf("bottom")!==-1?v.insertBefore(l,v.firstChild):v.appendChild(l),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(Ye(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(s){this._map&&s&&s.screenX>0&&s.screenY>0&&this._map.getContainer().focus()}}),ya=function(s){return new Si(s)};mt.include({addControl:function(s){return s.addTo(this),this},removeControl:function(s){return s.remove(),this},_initControlPos:function(){var s=this._controlCorners={},l="leaflet-",f=this._controlContainer=dt("div",l+"control-container",this._container);function v(E,C){var k=l+E+" "+l+C;s[E+C]=dt("div",k,f)}v("top","left"),v("top","right"),v("bottom","left"),v("bottom","right")},_clearControlPos:function(){for(var s in this._controlCorners)Ye(this._controlCorners[s]);Ye(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Am=Si.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(s,l,f,v){return f<v?-1:v<f?1:0}},initialize:function(s,l,f){S(this,f),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var v in s)this._addLayer(s[v],v);for(v in l)this._addLayer(l[v],v,!0)},onAdd:function(s){this._initLayout(),this._update(),this._map=s,s.on("zoomend",this._checkDisabledLayers,this);for(var l=0;l<this._layers.length;l++)this._layers[l].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(s){return Si.prototype.addTo.call(this,s),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var s=0;s<this._layers.length;s++)this._layers[s].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(s,l){return this._addLayer(s,l),this._map?this._update():this},addOverlay:function(s,l){return this._addLayer(s,l,!0),this._map?this._update():this},removeLayer:function(s){s.off("add remove",this._onLayerChange,this);var l=this._getLayer(c(s));return l&&this._layers.splice(this._layers.indexOf(l),1),this._map?this._update():this},expand:function(){Ve(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var s=this._map.getSize().y-(this._container.offsetTop+50);return s<this._section.clientHeight?(Ve(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=s+"px"):Mt(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Mt(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var s="leaflet-control-layers",l=this._container=dt("div",s),f=this.options.collapsed;l.setAttribute("aria-haspopup",!0),xa(l),Mh(l);var v=this._section=dt("section",s+"-list");f&&(this._map.on("click",this.collapse,this),rt(l,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var E=this._layersLink=dt("a",s+"-toggle",l);E.href="#",E.title="Layers",E.setAttribute("role","button"),rt(E,{keydown:function(C){C.keyCode===13&&this._expandSafely()},click:function(C){fn(C),this._expandSafely()}},this),f||this.expand(),this._baseLayersList=dt("div",s+"-base",v),this._separator=dt("div",s+"-separator",v),this._overlaysList=dt("div",s+"-overlays",v),l.appendChild(v)},_getLayer:function(s){for(var l=0;l<this._layers.length;l++)if(this._layers[l]&&c(this._layers[l].layer)===s)return this._layers[l]},_addLayer:function(s,l,f){this._map&&s.on("add remove",this._onLayerChange,this),this._layers.push({layer:s,name:l,overlay:f}),this.options.sortLayers&&this._layers.sort(a(function(v,E){return this.options.sortFunction(v.layer,E.layer,v.name,E.name)},this)),this.options.autoZIndex&&s.setZIndex&&(this._lastZIndex++,s.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;si(this._baseLayersList),si(this._overlaysList),this._layerControlInputs=[];var s,l,f,v,E=0;for(f=0;f<this._layers.length;f++)v=this._layers[f],this._addItem(v),l=l||v.overlay,s=s||!v.overlay,E+=v.overlay?0:1;return this.options.hideSingleBase&&(s=s&&E>1,this._baseLayersList.style.display=s?"":"none"),this._separator.style.display=l&&s?"":"none",this},_onLayerChange:function(s){this._handlingClick||this._update();var l=this._getLayer(c(s.target)),f=l.overlay?s.type==="add"?"overlayadd":"overlayremove":s.type==="add"?"baselayerchange":null;f&&this._map.fire(f,l)},_createRadioElement:function(s,l){var f='<input type="radio" class="leaflet-control-layers-selector" name="'+s+'"'+(l?' checked="checked"':"")+"/>",v=document.createElement("div");return v.innerHTML=f,v.firstChild},_addItem:function(s){var l=document.createElement("label"),f=this._map.hasLayer(s.layer),v;s.overlay?(v=document.createElement("input"),v.type="checkbox",v.className="leaflet-control-layers-selector",v.defaultChecked=f):v=this._createRadioElement("leaflet-base-layers_"+c(this),f),this._layerControlInputs.push(v),v.layerId=c(s.layer),rt(v,"click",this._onInputClick,this);var E=document.createElement("span");E.innerHTML=" "+s.name;var C=document.createElement("span");l.appendChild(C),C.appendChild(v),C.appendChild(E);var k=s.overlay?this._overlaysList:this._baseLayersList;return k.appendChild(l),this._checkDisabledLayers(),l},_onInputClick:function(){if(!this._preventClick){var s=this._layerControlInputs,l,f,v=[],E=[];this._handlingClick=!0;for(var C=s.length-1;C>=0;C--)l=s[C],f=this._getLayer(l.layerId).layer,l.checked?v.push(f):l.checked||E.push(f);for(C=0;C<E.length;C++)this._map.hasLayer(E[C])&&this._map.removeLayer(E[C]);for(C=0;C<v.length;C++)this._map.hasLayer(v[C])||this._map.addLayer(v[C]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var s=this._layerControlInputs,l,f,v=this._map.getZoom(),E=s.length-1;E>=0;E--)l=s[E],f=this._getLayer(l.layerId).layer,l.disabled=f.options.minZoom!==void 0&&v<f.options.minZoom||f.options.maxZoom!==void 0&&v>f.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var s=this._section;this._preventClick=!0,rt(s,"click",fn),this.expand();var l=this;setTimeout(function(){Lt(s,"click",fn),l._preventClick=!1})}}),TS=function(s,l,f){return new Am(s,l,f)},wh=Si.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(s){var l="leaflet-control-zoom",f=dt("div",l+" leaflet-bar"),v=this.options;return this._zoomInButton=this._createButton(v.zoomInText,v.zoomInTitle,l+"-in",f,this._zoomIn),this._zoomOutButton=this._createButton(v.zoomOutText,v.zoomOutTitle,l+"-out",f,this._zoomOut),this._updateDisabled(),s.on("zoomend zoomlevelschange",this._updateDisabled,this),f},onRemove:function(s){s.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(s){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(s.shiftKey?3:1))},_zoomOut:function(s){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(s.shiftKey?3:1))},_createButton:function(s,l,f,v,E){var C=dt("a",f,v);return C.innerHTML=s,C.href="#",C.title=l,C.setAttribute("role","button"),C.setAttribute("aria-label",l),xa(C),rt(C,"click",ms),rt(C,"click",E,this),rt(C,"click",this._refocusOnMap,this),C},_updateDisabled:function(){var s=this._map,l="leaflet-disabled";Mt(this._zoomInButton,l),Mt(this._zoomOutButton,l),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||s._zoom===s.getMinZoom())&&(Ve(this._zoomOutButton,l),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||s._zoom===s.getMaxZoom())&&(Ve(this._zoomInButton,l),this._zoomInButton.setAttribute("aria-disabled","true"))}});mt.mergeOptions({zoomControl:!0}),mt.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new wh,this.addControl(this.zoomControl))});var AS=function(s){return new wh(s)},bm=Si.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(s){var l="leaflet-control-scale",f=dt("div",l),v=this.options;return this._addScales(v,l+"-line",f),s.on(v.updateWhenIdle?"moveend":"move",this._update,this),s.whenReady(this._update,this),f},onRemove:function(s){s.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(s,l,f){s.metric&&(this._mScale=dt("div",l,f)),s.imperial&&(this._iScale=dt("div",l,f))},_update:function(){var s=this._map,l=s.getSize().y/2,f=s.distance(s.containerPointToLatLng([0,l]),s.containerPointToLatLng([this.options.maxWidth,l]));this._updateScales(f)},_updateScales:function(s){this.options.metric&&s&&this._updateMetric(s),this.options.imperial&&s&&this._updateImperial(s)},_updateMetric:function(s){var l=this._getRoundNum(s),f=l<1e3?l+" m":l/1e3+" km";this._updateScale(this._mScale,f,l/s)},_updateImperial:function(s){var l=s*3.2808399,f,v,E;l>5280?(f=l/5280,v=this._getRoundNum(f),this._updateScale(this._iScale,v+" mi",v/f)):(E=this._getRoundNum(l),this._updateScale(this._iScale,E+" ft",E/l))},_updateScale:function(s,l,f){s.style.width=Math.round(this.options.maxWidth*f)+"px",s.innerHTML=l},_getRoundNum:function(s){var l=Math.pow(10,(Math.floor(s)+"").length-1),f=s/l;return f=f>=10?10:f>=5?5:f>=3?3:f>=2?2:1,l*f}}),bS=function(s){return new bm(s)},CS='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Th=Si.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(ze.inlineSvg?CS+" ":"")+"Leaflet</a>"},initialize:function(s){S(this,s),this._attributions={}},onAdd:function(s){s.attributionControl=this,this._container=dt("div","leaflet-control-attribution"),xa(this._container);for(var l in s._layers)s._layers[l].getAttribution&&this.addAttribution(s._layers[l].getAttribution());return this._update(),s.on("layeradd",this._addAttribution,this),this._container},onRemove:function(s){s.off("layeradd",this._addAttribution,this)},_addAttribution:function(s){s.layer.getAttribution&&(this.addAttribution(s.layer.getAttribution()),s.layer.once("remove",function(){this.removeAttribution(s.layer.getAttribution())},this))},setPrefix:function(s){return this.options.prefix=s,this._update(),this},addAttribution:function(s){return s?(this._attributions[s]||(this._attributions[s]=0),this._attributions[s]++,this._update(),this):this},removeAttribution:function(s){return s?(this._attributions[s]&&(this._attributions[s]--,this._update()),this):this},_update:function(){if(this._map){var s=[];for(var l in this._attributions)this._attributions[l]&&s.push(l);var f=[];this.options.prefix&&f.push(this.options.prefix),s.length&&f.push(s.join(", ")),this._container.innerHTML=f.join(' <span aria-hidden="true">|</span> ')}}});mt.mergeOptions({attributionControl:!0}),mt.addInitHook(function(){this.options.attributionControl&&new Th().addTo(this)});var LS=function(s){return new Th(s)};Si.Layers=Am,Si.Zoom=wh,Si.Scale=bm,Si.Attribution=Th,ya.layers=TS,ya.zoom=AS,ya.scale=bS,ya.attribution=LS;var Oi=z.extend({initialize:function(s){this._map=s},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});Oi.addTo=function(s,l){return s.addHandler(l,this),this};var PS={Events:Z},Cm=ze.touch?"touchstart mousedown":"mousedown",Sr=se.extend({options:{clickTolerance:3},initialize:function(s,l,f,v){S(this,v),this._element=s,this._dragStartTarget=l||s,this._preventOutline=f},enable:function(){this._enabled||(rt(this._dragStartTarget,Cm,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Sr._dragging===this&&this.finishDrag(!0),Lt(this._dragStartTarget,Cm,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(s){if(this._enabled&&(this._moved=!1,!us(this._element,"leaflet-zoom-anim"))){if(s.touches&&s.touches.length!==1){Sr._dragging===this&&this.finishDrag();return}if(!(Sr._dragging||s.shiftKey||s.which!==1&&s.button!==1&&!s.touches)&&(Sr._dragging=this,this._preventOutline&&_h(this._element),ph(),ga(),!this._moving)){this.fire("down");var l=s.touches?s.touches[0]:s,f=ym(this._element);this._startPoint=new O(l.clientX,l.clientY),this._startPos=ds(this._element),this._parentScale=vh(f);var v=s.type==="mousedown";rt(document,v?"mousemove":"touchmove",this._onMove,this),rt(document,v?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(s){if(this._enabled){if(s.touches&&s.touches.length>1){this._moved=!0;return}var l=s.touches&&s.touches.length===1?s.touches[0]:s,f=new O(l.clientX,l.clientY)._subtract(this._startPoint);!f.x&&!f.y||Math.abs(f.x)+Math.abs(f.y)<this.options.clickTolerance||(f.x/=this._parentScale.x,f.y/=this._parentScale.y,fn(s),this._moved||(this.fire("dragstart"),this._moved=!0,Ve(document.body,"leaflet-dragging"),this._lastTarget=s.target||s.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),Ve(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(f),this._moving=!0,this._lastEvent=s,this._updatePosition())}},_updatePosition:function(){var s={originalEvent:this._lastEvent};this.fire("predrag",s),Xt(this._element,this._newPos),this.fire("drag",s)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(s){Mt(document.body,"leaflet-dragging"),this._lastTarget&&(Mt(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Lt(document,"mousemove touchmove",this._onMove,this),Lt(document,"mouseup touchend touchcancel",this._onUp,this),mh(),_a();var l=this._moved&&this._moving;this._moving=!1,Sr._dragging=!1,l&&this.fire("dragend",{noInertia:s,distance:this._newPos.distanceTo(this._startPos)})}});function Lm(s,l,f){var v,E=[1,4,2,8],C,k,j,Q,fe,Pe,$e,ct;for(C=0,Pe=s.length;C<Pe;C++)s[C]._code=gs(s[C],l);for(j=0;j<4;j++){for($e=E[j],v=[],C=0,Pe=s.length,k=Pe-1;C<Pe;k=C++)Q=s[C],fe=s[k],Q._code&$e?fe._code&$e||(ct=Vl(fe,Q,$e,l,f),ct._code=gs(ct,l),v.push(ct)):(fe._code&$e&&(ct=Vl(fe,Q,$e,l,f),ct._code=gs(ct,l),v.push(ct)),v.push(Q));s=v}return s}function Pm(s,l){var f,v,E,C,k,j,Q,fe,Pe;if(!s||s.length===0)throw new Error("latlngs not passed");ai(s)||(console.warn("latlngs are not flat! Only the first ring will be used"),s=s[0]);var $e=ce([0,0]),ct=W(s),Cn=ct.getNorthWest().distanceTo(ct.getSouthWest())*ct.getNorthEast().distanceTo(ct.getNorthWest());Cn<1700&&($e=Ah(s));var nn=s.length,li=[];for(f=0;f<nn;f++){var kn=ce(s[f]);li.push(l.project(ce([kn.lat-$e.lat,kn.lng-$e.lng])))}for(j=Q=fe=0,f=0,v=nn-1;f<nn;v=f++)E=li[f],C=li[v],k=E.y*C.x-C.y*E.x,Q+=(E.x+C.x)*k,fe+=(E.y+C.y)*k,j+=k*3;j===0?Pe=li[0]:Pe=[Q/j,fe/j];var Ks=l.unproject(H(Pe));return ce([Ks.lat+$e.lat,Ks.lng+$e.lng])}function Ah(s){for(var l=0,f=0,v=0,E=0;E<s.length;E++){var C=ce(s[E]);l+=C.lat,f+=C.lng,v++}return ce([l/v,f/v])}var RS={__proto__:null,clipPolygon:Lm,polygonCenter:Pm,centroid:Ah};function Rm(s,l){if(!l||!s.length)return s.slice();var f=l*l;return s=DS(s,f),s=NS(s,f),s}function Im(s,l,f){return Math.sqrt(Sa(s,l,f,!0))}function IS(s,l,f){return Sa(s,l,f)}function NS(s,l){var f=s.length,v=typeof Uint8Array<"u"?Uint8Array:Array,E=new v(f);E[0]=E[f-1]=1,bh(s,E,l,0,f-1);var C,k=[];for(C=0;C<f;C++)E[C]&&k.push(s[C]);return k}function bh(s,l,f,v,E){var C=0,k,j,Q;for(j=v+1;j<=E-1;j++)Q=Sa(s[j],s[v],s[E],!0),Q>C&&(k=j,C=Q);C>f&&(l[k]=1,bh(s,l,f,v,k),bh(s,l,f,k,E))}function DS(s,l){for(var f=[s[0]],v=1,E=0,C=s.length;v<C;v++)US(s[v],s[E])>l&&(f.push(s[v]),E=v);return E<C-1&&f.push(s[C-1]),f}var Nm;function Dm(s,l,f,v,E){var C=v?Nm:gs(s,f),k=gs(l,f),j,Q,fe;for(Nm=k;;){if(!(C|k))return[s,l];if(C&k)return!1;j=C||k,Q=Vl(s,l,j,f,E),fe=gs(Q,f),j===C?(s=Q,C=fe):(l=Q,k=fe)}}function Vl(s,l,f,v,E){var C=l.x-s.x,k=l.y-s.y,j=v.min,Q=v.max,fe,Pe;return f&8?(fe=s.x+C*(Q.y-s.y)/k,Pe=Q.y):f&4?(fe=s.x+C*(j.y-s.y)/k,Pe=j.y):f&2?(fe=Q.x,Pe=s.y+k*(Q.x-s.x)/C):f&1&&(fe=j.x,Pe=s.y+k*(j.x-s.x)/C),new O(fe,Pe,E)}function gs(s,l){var f=0;return s.x<l.min.x?f|=1:s.x>l.max.x&&(f|=2),s.y<l.min.y?f|=4:s.y>l.max.y&&(f|=8),f}function US(s,l){var f=l.x-s.x,v=l.y-s.y;return f*f+v*v}function Sa(s,l,f,v){var E=l.x,C=l.y,k=f.x-E,j=f.y-C,Q=k*k+j*j,fe;return Q>0&&(fe=((s.x-E)*k+(s.y-C)*j)/Q,fe>1?(E=f.x,C=f.y):fe>0&&(E+=k*fe,C+=j*fe)),k=s.x-E,j=s.y-C,v?k*k+j*j:new O(E,C)}function ai(s){return!M(s[0])||typeof s[0][0]!="object"&&typeof s[0][0]<"u"}function Um(s){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),ai(s)}function Om(s,l){var f,v,E,C,k,j,Q,fe;if(!s||s.length===0)throw new Error("latlngs not passed");ai(s)||(console.warn("latlngs are not flat! Only the first ring will be used"),s=s[0]);var Pe=ce([0,0]),$e=W(s),ct=$e.getNorthWest().distanceTo($e.getSouthWest())*$e.getNorthEast().distanceTo($e.getNorthWest());ct<1700&&(Pe=Ah(s));var Cn=s.length,nn=[];for(f=0;f<Cn;f++){var li=ce(s[f]);nn.push(l.project(ce([li.lat-Pe.lat,li.lng-Pe.lng])))}for(f=0,v=0;f<Cn-1;f++)v+=nn[f].distanceTo(nn[f+1])/2;if(v===0)fe=nn[0];else for(f=0,C=0;f<Cn-1;f++)if(k=nn[f],j=nn[f+1],E=k.distanceTo(j),C+=E,C>v){Q=(C-v)/E,fe=[j.x-Q*(j.x-k.x),j.y-Q*(j.y-k.y)];break}var kn=l.unproject(H(fe));return ce([kn.lat+Pe.lat,kn.lng+Pe.lng])}var OS={__proto__:null,simplify:Rm,pointToSegmentDistance:Im,closestPointOnSegment:IS,clipSegment:Dm,_getEdgeIntersection:Vl,_getBitCode:gs,_sqClosestPointOnSegment:Sa,isFlat:ai,_flat:Um,polylineCenter:Om},Ch={project:function(s){return new O(s.lng,s.lat)},unproject:function(s){return new ae(s.y,s.x)},bounds:new ie([-180,-90],[180,90])},Lh={R:6378137,R_MINOR:6356752314245179e-9,bounds:new ie([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(s){var l=Math.PI/180,f=this.R,v=s.lat*l,E=this.R_MINOR/f,C=Math.sqrt(1-E*E),k=C*Math.sin(v),j=Math.tan(Math.PI/4-v/2)/Math.pow((1-k)/(1+k),C/2);return v=-f*Math.log(Math.max(j,1e-10)),new O(s.lng*l*f,v)},unproject:function(s){for(var l=180/Math.PI,f=this.R,v=this.R_MINOR/f,E=Math.sqrt(1-v*v),C=Math.exp(-s.y/f),k=Math.PI/2-2*Math.atan(C),j=0,Q=.1,fe;j<15&&Math.abs(Q)>1e-7;j++)fe=E*Math.sin(k),fe=Math.pow((1-fe)/(1+fe),E/2),Q=Math.PI/2-2*Math.atan(C*fe)-k,k+=Q;return new ae(k*l,s.x*l/f)}},FS={__proto__:null,LonLat:Ch,Mercator:Lh,SphericalMercator:xe},kS=r({},Ne,{code:"EPSG:3395",projection:Lh,transformation:function(){var s=.5/(Math.PI*Lh.R);return B(s,.5,-s,.5)}()}),Fm=r({},Ne,{code:"EPSG:4326",projection:Ch,transformation:B(1/180,1,-1/180,.5)}),zS=r({},Fe,{projection:Ch,transformation:B(1,0,-1,0),scale:function(s){return Math.pow(2,s)},zoom:function(s){return Math.log(s)/Math.LN2},distance:function(s,l){var f=l.lng-s.lng,v=l.lat-s.lat;return Math.sqrt(f*f+v*v)},infinite:!0});Fe.Earth=Ne,Fe.EPSG3395=kS,Fe.EPSG3857=Xe,Fe.EPSG900913=Se,Fe.EPSG4326=Fm,Fe.Simple=zS;var Mi=se.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(s){return s.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(s){return s&&s.removeLayer(this),this},getPane:function(s){return this._map.getPane(s?this.options[s]||s:this.options.pane)},addInteractiveTarget:function(s){return this._map._targets[c(s)]=this,this},removeInteractiveTarget:function(s){return delete this._map._targets[c(s)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(s){var l=s.target;if(l.hasLayer(this)){if(this._map=l,this._zoomAnimated=l._zoomAnimated,this.getEvents){var f=this.getEvents();l.on(f,this),this.once("remove",function(){l.off(f,this)},this)}this.onAdd(l),this.fire("add"),l.fire("layeradd",{layer:this})}}});mt.include({addLayer:function(s){if(!s._layerAdd)throw new Error("The provided object is not a Layer.");var l=c(s);return this._layers[l]?this:(this._layers[l]=s,s._mapToAdd=this,s.beforeAdd&&s.beforeAdd(this),this.whenReady(s._layerAdd,s),this)},removeLayer:function(s){var l=c(s);return this._layers[l]?(this._loaded&&s.onRemove(this),delete this._layers[l],this._loaded&&(this.fire("layerremove",{layer:s}),s.fire("remove")),s._map=s._mapToAdd=null,this):this},hasLayer:function(s){return c(s)in this._layers},eachLayer:function(s,l){for(var f in this._layers)s.call(l,this._layers[f]);return this},_addLayers:function(s){s=s?M(s)?s:[s]:[];for(var l=0,f=s.length;l<f;l++)this.addLayer(s[l])},_addZoomLimit:function(s){(!isNaN(s.options.maxZoom)||!isNaN(s.options.minZoom))&&(this._zoomBoundLayers[c(s)]=s,this._updateZoomLevels())},_removeZoomLimit:function(s){var l=c(s);this._zoomBoundLayers[l]&&(delete this._zoomBoundLayers[l],this._updateZoomLevels())},_updateZoomLevels:function(){var s=1/0,l=-1/0,f=this._getZoomSpan();for(var v in this._zoomBoundLayers){var E=this._zoomBoundLayers[v].options;s=E.minZoom===void 0?s:Math.min(s,E.minZoom),l=E.maxZoom===void 0?l:Math.max(l,E.maxZoom)}this._layersMaxZoom=l===-1/0?void 0:l,this._layersMinZoom=s===1/0?void 0:s,f!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Xs=Mi.extend({initialize:function(s,l){S(this,l),this._layers={};var f,v;if(s)for(f=0,v=s.length;f<v;f++)this.addLayer(s[f])},addLayer:function(s){var l=this.getLayerId(s);return this._layers[l]=s,this._map&&this._map.addLayer(s),this},removeLayer:function(s){var l=s in this._layers?s:this.getLayerId(s);return this._map&&this._layers[l]&&this._map.removeLayer(this._layers[l]),delete this._layers[l],this},hasLayer:function(s){var l=typeof s=="number"?s:this.getLayerId(s);return l in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(s){var l=Array.prototype.slice.call(arguments,1),f,v;for(f in this._layers)v=this._layers[f],v[s]&&v[s].apply(v,l);return this},onAdd:function(s){this.eachLayer(s.addLayer,s)},onRemove:function(s){this.eachLayer(s.removeLayer,s)},eachLayer:function(s,l){for(var f in this._layers)s.call(l,this._layers[f]);return this},getLayer:function(s){return this._layers[s]},getLayers:function(){var s=[];return this.eachLayer(s.push,s),s},setZIndex:function(s){return this.invoke("setZIndex",s)},getLayerId:function(s){return c(s)}}),BS=function(s,l){return new Xs(s,l)},$i=Xs.extend({addLayer:function(s){return this.hasLayer(s)?this:(s.addEventParent(this),Xs.prototype.addLayer.call(this,s),this.fire("layeradd",{layer:s}))},removeLayer:function(s){return this.hasLayer(s)?(s in this._layers&&(s=this._layers[s]),s.removeEventParent(this),Xs.prototype.removeLayer.call(this,s),this.fire("layerremove",{layer:s})):this},setStyle:function(s){return this.invoke("setStyle",s)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var s=new Ie;for(var l in this._layers){var f=this._layers[l];s.extend(f.getBounds?f.getBounds():f.getLatLng())}return s}}),HS=function(s,l){return new $i(s,l)},Zs=z.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(s){S(this,s)},createIcon:function(s){return this._createIcon("icon",s)},createShadow:function(s){return this._createIcon("shadow",s)},_createIcon:function(s,l){var f=this._getIconUrl(s);if(!f){if(s==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var v=this._createImg(f,l&&l.tagName==="IMG"?l:null);return this._setIconStyles(v,s),(this.options.crossOrigin||this.options.crossOrigin==="")&&(v.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),v},_setIconStyles:function(s,l){var f=this.options,v=f[l+"Size"];typeof v=="number"&&(v=[v,v]);var E=H(v),C=H(l==="shadow"&&f.shadowAnchor||f.iconAnchor||E&&E.divideBy(2,!0));s.className="leaflet-marker-"+l+" "+(f.className||""),C&&(s.style.marginLeft=-C.x+"px",s.style.marginTop=-C.y+"px"),E&&(s.style.width=E.x+"px",s.style.height=E.y+"px")},_createImg:function(s,l){return l=l||document.createElement("img"),l.src=s,l},_getIconUrl:function(s){return ze.retina&&this.options[s+"RetinaUrl"]||this.options[s+"Url"]}});function GS(s){return new Zs(s)}var Ma=Zs.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(s){return typeof Ma.imagePath!="string"&&(Ma.imagePath=this._detectIconPath()),(this.options.imagePath||Ma.imagePath)+Zs.prototype._getIconUrl.call(this,s)},_stripUrl:function(s){var l=function(f,v,E){var C=v.exec(f);return C&&C[E]};return s=l(s,/^url\((['"])?(.+)\1\)$/,2),s&&l(s,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var s=dt("div","leaflet-default-icon-path",document.body),l=Qe(s,"background-image")||Qe(s,"backgroundImage");if(document.body.removeChild(s),l=this._stripUrl(l),l)return l;var f=document.querySelector('link[href$="leaflet.css"]');return f?f.href.substring(0,f.href.length-11-1):""}}),km=Oi.extend({initialize:function(s){this._marker=s},addHooks:function(){var s=this._marker._icon;this._draggable||(this._draggable=new Sr(s,s,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),Ve(s,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Mt(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(s){var l=this._marker,f=l._map,v=this._marker.options.autoPanSpeed,E=this._marker.options.autoPanPadding,C=ds(l._icon),k=f.getPixelBounds(),j=f.getPixelOrigin(),Q=pe(k.min._subtract(j).add(E),k.max._subtract(j).subtract(E));if(!Q.contains(C)){var fe=H((Math.max(Q.max.x,C.x)-Q.max.x)/(k.max.x-Q.max.x)-(Math.min(Q.min.x,C.x)-Q.min.x)/(k.min.x-Q.min.x),(Math.max(Q.max.y,C.y)-Q.max.y)/(k.max.y-Q.max.y)-(Math.min(Q.min.y,C.y)-Q.min.y)/(k.min.y-Q.min.y)).multiplyBy(v);f.panBy(fe,{animate:!1}),this._draggable._newPos._add(fe),this._draggable._startPos._add(fe),Xt(l._icon,this._draggable._newPos),this._onDrag(s),this._panRequest=U(this._adjustPan.bind(this,s))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(s){this._marker.options.autoPan&&(le(this._panRequest),this._panRequest=U(this._adjustPan.bind(this,s)))},_onDrag:function(s){var l=this._marker,f=l._shadow,v=ds(l._icon),E=l._map.layerPointToLatLng(v);f&&Xt(f,v),l._latlng=E,s.latlng=E,s.oldLatLng=this._oldLatLng,l.fire("move",s).fire("drag",s)},_onDragEnd:function(s){le(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",s)}}),Wl=Mi.extend({options:{icon:new Ma,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(s,l){S(this,l),this._latlng=ce(s)},onAdd:function(s){this._zoomAnimated=this._zoomAnimated&&s.options.markerZoomAnimation,this._zoomAnimated&&s.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(s){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&s.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(s){var l=this._latlng;return this._latlng=ce(s),this.update(),this.fire("move",{oldLatLng:l,latlng:this._latlng})},setZIndexOffset:function(s){return this.options.zIndexOffset=s,this.update()},getIcon:function(){return this.options.icon},setIcon:function(s){return this.options.icon=s,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var s=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(s)}return this},_initIcon:function(){var s=this.options,l="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),f=s.icon.createIcon(this._icon),v=!1;f!==this._icon&&(this._icon&&this._removeIcon(),v=!0,s.title&&(f.title=s.title),f.tagName==="IMG"&&(f.alt=s.alt||"")),Ve(f,l),s.keyboard&&(f.tabIndex="0",f.setAttribute("role","button")),this._icon=f,s.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&rt(f,"focus",this._panOnFocus,this);var E=s.icon.createShadow(this._shadow),C=!1;E!==this._shadow&&(this._removeShadow(),C=!0),E&&(Ve(E,l),E.alt=""),this._shadow=E,s.opacity<1&&this._updateOpacity(),v&&this.getPane().appendChild(this._icon),this._initInteraction(),E&&C&&this.getPane(s.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Lt(this._icon,"focus",this._panOnFocus,this),Ye(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&Ye(this._shadow),this._shadow=null},_setPos:function(s){this._icon&&Xt(this._icon,s),this._shadow&&Xt(this._shadow,s),this._zIndex=s.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(s){this._icon&&(this._icon.style.zIndex=this._zIndex+s)},_animateZoom:function(s){var l=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center).round();this._setPos(l)},_initInteraction:function(){if(this.options.interactive&&(Ve(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),km)){var s=this.options.draggable;this.dragging&&(s=this.dragging.enabled(),this.dragging.disable()),this.dragging=new km(this),s&&this.dragging.enable()}},setOpacity:function(s){return this.options.opacity=s,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var s=this.options.opacity;this._icon&&vn(this._icon,s),this._shadow&&vn(this._shadow,s)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var s=this._map;if(s){var l=this.options.icon.options,f=l.iconSize?H(l.iconSize):H(0,0),v=l.iconAnchor?H(l.iconAnchor):H(0,0);s.panInside(this._latlng,{paddingTopLeft:v,paddingBottomRight:f.subtract(v)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function VS(s,l){return new Wl(s,l)}var Mr=Mi.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(s){this._renderer=s.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(s){return S(this,s),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&s&&Object.prototype.hasOwnProperty.call(s,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),jl=Mr.extend({options:{fill:!0,radius:10},initialize:function(s,l){S(this,l),this._latlng=ce(s),this._radius=this.options.radius},setLatLng:function(s){var l=this._latlng;return this._latlng=ce(s),this.redraw(),this.fire("move",{oldLatLng:l,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(s){return this.options.radius=this._radius=s,this.redraw()},getRadius:function(){return this._radius},setStyle:function(s){var l=s&&s.radius||this._radius;return Mr.prototype.setStyle.call(this,s),this.setRadius(l),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var s=this._radius,l=this._radiusY||s,f=this._clickTolerance(),v=[s+f,l+f];this._pxBounds=new ie(this._point.subtract(v),this._point.add(v))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(s){return s.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function WS(s,l){return new jl(s,l)}var Ph=jl.extend({initialize:function(s,l,f){if(typeof l=="number"&&(l=r({},f,{radius:l})),S(this,l),this._latlng=ce(s),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(s){return this._mRadius=s,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var s=[this._radius,this._radiusY||this._radius];return new Ie(this._map.layerPointToLatLng(this._point.subtract(s)),this._map.layerPointToLatLng(this._point.add(s)))},setStyle:Mr.prototype.setStyle,_project:function(){var s=this._latlng.lng,l=this._latlng.lat,f=this._map,v=f.options.crs;if(v.distance===Ne.distance){var E=Math.PI/180,C=this._mRadius/Ne.R/E,k=f.project([l+C,s]),j=f.project([l-C,s]),Q=k.add(j).divideBy(2),fe=f.unproject(Q).lat,Pe=Math.acos((Math.cos(C*E)-Math.sin(l*E)*Math.sin(fe*E))/(Math.cos(l*E)*Math.cos(fe*E)))/E;(isNaN(Pe)||Pe===0)&&(Pe=C/Math.cos(Math.PI/180*l)),this._point=Q.subtract(f.getPixelOrigin()),this._radius=isNaN(Pe)?0:Q.x-f.project([fe,s-Pe]).x,this._radiusY=Q.y-k.y}else{var $e=v.unproject(v.project(this._latlng).subtract([this._mRadius,0]));this._point=f.latLngToLayerPoint(this._latlng),this._radius=this._point.x-f.latLngToLayerPoint($e).x}this._updateBounds()}});function jS(s,l,f){return new Ph(s,l,f)}var Yi=Mr.extend({options:{smoothFactor:1,noClip:!1},initialize:function(s,l){S(this,l),this._setLatLngs(s)},getLatLngs:function(){return this._latlngs},setLatLngs:function(s){return this._setLatLngs(s),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(s){for(var l=1/0,f=null,v=Sa,E,C,k=0,j=this._parts.length;k<j;k++)for(var Q=this._parts[k],fe=1,Pe=Q.length;fe<Pe;fe++){E=Q[fe-1],C=Q[fe];var $e=v(s,E,C,!0);$e<l&&(l=$e,f=v(s,E,C))}return f&&(f.distance=Math.sqrt(l)),f},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Om(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(s,l){return l=l||this._defaultShape(),s=ce(s),l.push(s),this._bounds.extend(s),this.redraw()},_setLatLngs:function(s){this._bounds=new Ie,this._latlngs=this._convertLatLngs(s)},_defaultShape:function(){return ai(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(s){for(var l=[],f=ai(s),v=0,E=s.length;v<E;v++)f?(l[v]=ce(s[v]),this._bounds.extend(l[v])):l[v]=this._convertLatLngs(s[v]);return l},_project:function(){var s=new ie;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,s),this._bounds.isValid()&&s.isValid()&&(this._rawPxBounds=s,this._updateBounds())},_updateBounds:function(){var s=this._clickTolerance(),l=new O(s,s);this._rawPxBounds&&(this._pxBounds=new ie([this._rawPxBounds.min.subtract(l),this._rawPxBounds.max.add(l)]))},_projectLatlngs:function(s,l,f){var v=s[0]instanceof ae,E=s.length,C,k;if(v){for(k=[],C=0;C<E;C++)k[C]=this._map.latLngToLayerPoint(s[C]),f.extend(k[C]);l.push(k)}else for(C=0;C<E;C++)this._projectLatlngs(s[C],l,f)},_clipPoints:function(){var s=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(s))){if(this.options.noClip){this._parts=this._rings;return}var l=this._parts,f,v,E,C,k,j,Q;for(f=0,E=0,C=this._rings.length;f<C;f++)for(Q=this._rings[f],v=0,k=Q.length;v<k-1;v++)j=Dm(Q[v],Q[v+1],s,v,!0),j&&(l[E]=l[E]||[],l[E].push(j[0]),(j[1]!==Q[v+1]||v===k-2)&&(l[E].push(j[1]),E++))}},_simplifyPoints:function(){for(var s=this._parts,l=this.options.smoothFactor,f=0,v=s.length;f<v;f++)s[f]=Rm(s[f],l)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(s,l){var f,v,E,C,k,j,Q=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(s))return!1;for(f=0,C=this._parts.length;f<C;f++)for(j=this._parts[f],v=0,k=j.length,E=k-1;v<k;E=v++)if(!(!l&&v===0)&&Im(s,j[E],j[v])<=Q)return!0;return!1}});function XS(s,l){return new Yi(s,l)}Yi._flat=Um;var $s=Yi.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Pm(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(s){var l=Yi.prototype._convertLatLngs.call(this,s),f=l.length;return f>=2&&l[0]instanceof ae&&l[0].equals(l[f-1])&&l.pop(),l},_setLatLngs:function(s){Yi.prototype._setLatLngs.call(this,s),ai(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return ai(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var s=this._renderer._bounds,l=this.options.weight,f=new O(l,l);if(s=new ie(s.min.subtract(f),s.max.add(f)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(s))){if(this.options.noClip){this._parts=this._rings;return}for(var v=0,E=this._rings.length,C;v<E;v++)C=Lm(this._rings[v],s,!0),C.length&&this._parts.push(C)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(s){var l=!1,f,v,E,C,k,j,Q,fe;if(!this._pxBounds||!this._pxBounds.contains(s))return!1;for(C=0,Q=this._parts.length;C<Q;C++)for(f=this._parts[C],k=0,fe=f.length,j=fe-1;k<fe;j=k++)v=f[k],E=f[j],v.y>s.y!=E.y>s.y&&s.x<(E.x-v.x)*(s.y-v.y)/(E.y-v.y)+v.x&&(l=!l);return l||Yi.prototype._containsPoint.call(this,s,!0)}});function ZS(s,l){return new $s(s,l)}var qi=$i.extend({initialize:function(s,l){S(this,l),this._layers={},s&&this.addData(s)},addData:function(s){var l=M(s)?s:s.features,f,v,E;if(l){for(f=0,v=l.length;f<v;f++)E=l[f],(E.geometries||E.geometry||E.features||E.coordinates)&&this.addData(E);return this}var C=this.options;if(C.filter&&!C.filter(s))return this;var k=Xl(s,C);return k?(k.feature=Yl(s),k.defaultOptions=k.options,this.resetStyle(k),C.onEachFeature&&C.onEachFeature(s,k),this.addLayer(k)):this},resetStyle:function(s){return s===void 0?this.eachLayer(this.resetStyle,this):(s.options=r({},s.defaultOptions),this._setLayerStyle(s,this.options.style),this)},setStyle:function(s){return this.eachLayer(function(l){this._setLayerStyle(l,s)},this)},_setLayerStyle:function(s,l){s.setStyle&&(typeof l=="function"&&(l=l(s.feature)),s.setStyle(l))}});function Xl(s,l){var f=s.type==="Feature"?s.geometry:s,v=f?f.coordinates:null,E=[],C=l&&l.pointToLayer,k=l&&l.coordsToLatLng||Rh,j,Q,fe,Pe;if(!v&&!f)return null;switch(f.type){case"Point":return j=k(v),zm(C,s,j,l);case"MultiPoint":for(fe=0,Pe=v.length;fe<Pe;fe++)j=k(v[fe]),E.push(zm(C,s,j,l));return new $i(E);case"LineString":case"MultiLineString":return Q=Zl(v,f.type==="LineString"?0:1,k),new Yi(Q,l);case"Polygon":case"MultiPolygon":return Q=Zl(v,f.type==="Polygon"?1:2,k),new $s(Q,l);case"GeometryCollection":for(fe=0,Pe=f.geometries.length;fe<Pe;fe++){var $e=Xl({geometry:f.geometries[fe],type:"Feature",properties:s.properties},l);$e&&E.push($e)}return new $i(E);case"FeatureCollection":for(fe=0,Pe=f.features.length;fe<Pe;fe++){var ct=Xl(f.features[fe],l);ct&&E.push(ct)}return new $i(E);default:throw new Error("Invalid GeoJSON object.")}}function zm(s,l,f,v){return s?s(l,f):new Wl(f,v&&v.markersInheritOptions&&v)}function Rh(s){return new ae(s[1],s[0],s[2])}function Zl(s,l,f){for(var v=[],E=0,C=s.length,k;E<C;E++)k=l?Zl(s[E],l-1,f):(f||Rh)(s[E]),v.push(k);return v}function Ih(s,l){return s=ce(s),s.alt!==void 0?[m(s.lng,l),m(s.lat,l),m(s.alt,l)]:[m(s.lng,l),m(s.lat,l)]}function $l(s,l,f,v){for(var E=[],C=0,k=s.length;C<k;C++)E.push(l?$l(s[C],ai(s[C])?0:l-1,f,v):Ih(s[C],v));return!l&&f&&E.length>0&&E.push(E[0].slice()),E}function Ys(s,l){return s.feature?r({},s.feature,{geometry:l}):Yl(l)}function Yl(s){return s.type==="Feature"||s.type==="FeatureCollection"?s:{type:"Feature",properties:{},geometry:s}}var Nh={toGeoJSON:function(s){return Ys(this,{type:"Point",coordinates:Ih(this.getLatLng(),s)})}};Wl.include(Nh),Ph.include(Nh),jl.include(Nh),Yi.include({toGeoJSON:function(s){var l=!ai(this._latlngs),f=$l(this._latlngs,l?1:0,!1,s);return Ys(this,{type:(l?"Multi":"")+"LineString",coordinates:f})}}),$s.include({toGeoJSON:function(s){var l=!ai(this._latlngs),f=l&&!ai(this._latlngs[0]),v=$l(this._latlngs,f?2:l?1:0,!0,s);return l||(v=[v]),Ys(this,{type:(f?"Multi":"")+"Polygon",coordinates:v})}}),Xs.include({toMultiPoint:function(s){var l=[];return this.eachLayer(function(f){l.push(f.toGeoJSON(s).geometry.coordinates)}),Ys(this,{type:"MultiPoint",coordinates:l})},toGeoJSON:function(s){var l=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(l==="MultiPoint")return this.toMultiPoint(s);var f=l==="GeometryCollection",v=[];return this.eachLayer(function(E){if(E.toGeoJSON){var C=E.toGeoJSON(s);if(f)v.push(C.geometry);else{var k=Yl(C);k.type==="FeatureCollection"?v.push.apply(v,k.features):v.push(k)}}}),f?Ys(this,{geometries:v,type:"GeometryCollection"}):{type:"FeatureCollection",features:v}}});function Bm(s,l){return new qi(s,l)}var $S=Bm,ql=Mi.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(s,l,f){this._url=s,this._bounds=W(l),S(this,f)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(Ve(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){Ye(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(s){return this.options.opacity=s,this._image&&this._updateOpacity(),this},setStyle:function(s){return s.opacity&&this.setOpacity(s.opacity),this},bringToFront:function(){return this._map&&Zi(this._image),this},bringToBack:function(){return this._map&&oi(this._image),this},setUrl:function(s){return this._url=s,this._image&&(this._image.src=s),this},setBounds:function(s){return this._bounds=W(s),this._map&&this._reset(),this},getEvents:function(){var s={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},setZIndex:function(s){return this.options.zIndex=s,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var s=this._url.tagName==="IMG",l=this._image=s?this._url:dt("img");if(Ve(l,"leaflet-image-layer"),this._zoomAnimated&&Ve(l,"leaflet-zoom-animated"),this.options.className&&Ve(l,this.options.className),l.onselectstart=d,l.onmousemove=d,l.onload=a(this.fire,this,"load"),l.onerror=a(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(l.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),s){this._url=l.src;return}l.src=this._url,l.alt=this.options.alt},_animateZoom:function(s){var l=this._map.getZoomScale(s.zoom),f=this._map._latLngBoundsToNewLayerBounds(this._bounds,s.zoom,s.center).min;fs(this._image,f,l)},_reset:function(){var s=this._image,l=new ie(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),f=l.getSize();Xt(s,l.min),s.style.width=f.x+"px",s.style.height=f.y+"px"},_updateOpacity:function(){vn(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var s=this.options.errorOverlayUrl;s&&this._url!==s&&(this._url=s,this._image.src=s)},getCenter:function(){return this._bounds.getCenter()}}),YS=function(s,l,f){return new ql(s,l,f)},Hm=ql.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var s=this._url.tagName==="VIDEO",l=this._image=s?this._url:dt("video");if(Ve(l,"leaflet-image-layer"),this._zoomAnimated&&Ve(l,"leaflet-zoom-animated"),this.options.className&&Ve(l,this.options.className),l.onselectstart=d,l.onmousemove=d,l.onloadeddata=a(this.fire,this,"load"),s){for(var f=l.getElementsByTagName("source"),v=[],E=0;E<f.length;E++)v.push(f[E].src);this._url=f.length>0?v:[l.src];return}M(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(l.style,"objectFit")&&(l.style.objectFit="fill"),l.autoplay=!!this.options.autoplay,l.loop=!!this.options.loop,l.muted=!!this.options.muted,l.playsInline=!!this.options.playsInline;for(var C=0;C<this._url.length;C++){var k=dt("source");k.src=this._url[C],l.appendChild(k)}}});function qS(s,l,f){return new Hm(s,l,f)}var Gm=ql.extend({_initImage:function(){var s=this._image=this._url;Ve(s,"leaflet-image-layer"),this._zoomAnimated&&Ve(s,"leaflet-zoom-animated"),this.options.className&&Ve(s,this.options.className),s.onselectstart=d,s.onmousemove=d}});function KS(s,l,f){return new Gm(s,l,f)}var Fi=Mi.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(s,l){s&&(s instanceof ae||M(s))?(this._latlng=ce(s),S(this,l)):(S(this,s),this._source=l),this.options.content&&(this._content=this.options.content)},openOn:function(s){return s=arguments.length?s:this._source._map,s.hasLayer(this)||s.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(s){return this._map?this.close():(arguments.length?this._source=s:s=this._source,this._prepareOpen(),this.openOn(s._map)),this},onAdd:function(s){this._zoomAnimated=s._zoomAnimated,this._container||this._initLayout(),s._fadeAnimated&&vn(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),s._fadeAnimated&&vn(this._container,1),this.bringToFront(),this.options.interactive&&(Ve(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(s){s._fadeAnimated?(vn(this._container,0),this._removeTimeout=setTimeout(a(Ye,void 0,this._container),200)):Ye(this._container),this.options.interactive&&(Mt(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(s){return this._latlng=ce(s),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(s){return this._content=s,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var s={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Zi(this._container),this},bringToBack:function(){return this._map&&oi(this._container),this},_prepareOpen:function(s){var l=this._source;if(!l._map)return!1;if(l instanceof $i){l=null;var f=this._source._layers;for(var v in f)if(f[v]._map){l=f[v];break}if(!l)return!1;this._source=l}if(!s)if(l.getCenter)s=l.getCenter();else if(l.getLatLng)s=l.getLatLng();else if(l.getBounds)s=l.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(s),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var s=this._contentNode,l=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof l=="string")s.innerHTML=l;else{for(;s.hasChildNodes();)s.removeChild(s.firstChild);s.appendChild(l)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var s=this._map.latLngToLayerPoint(this._latlng),l=H(this.options.offset),f=this._getAnchor();this._zoomAnimated?Xt(this._container,s.add(f)):l=l.add(s).add(f);var v=this._containerBottom=-l.y,E=this._containerLeft=-Math.round(this._containerWidth/2)+l.x;this._container.style.bottom=v+"px",this._container.style.left=E+"px"}},_getAnchor:function(){return[0,0]}});mt.include({_initOverlay:function(s,l,f,v){var E=l;return E instanceof s||(E=new s(v).setContent(l)),f&&E.setLatLng(f),E}}),Mi.include({_initOverlay:function(s,l,f,v){var E=f;return E instanceof s?(S(E,v),E._source=this):(E=l&&!v?l:new s(v,this),E.setContent(f)),E}});var Kl=Fi.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(s){return s=arguments.length?s:this._source._map,!s.hasLayer(this)&&s._popup&&s._popup.options.autoClose&&s.removeLayer(s._popup),s._popup=this,Fi.prototype.openOn.call(this,s)},onAdd:function(s){Fi.prototype.onAdd.call(this,s),s.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Mr||this._source.on("preclick",ps))},onRemove:function(s){Fi.prototype.onRemove.call(this,s),s.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Mr||this._source.off("preclick",ps))},getEvents:function(){var s=Fi.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(s.preclick=this.close),this.options.keepInView&&(s.moveend=this._adjustPan),s},_initLayout:function(){var s="leaflet-popup",l=this._container=dt("div",s+" "+(this.options.className||"")+" leaflet-zoom-animated"),f=this._wrapper=dt("div",s+"-content-wrapper",l);if(this._contentNode=dt("div",s+"-content",f),xa(l),Mh(this._contentNode),rt(l,"contextmenu",ps),this._tipContainer=dt("div",s+"-tip-container",l),this._tip=dt("div",s+"-tip",this._tipContainer),this.options.closeButton){var v=this._closeButton=dt("a",s+"-close-button",l);v.setAttribute("role","button"),v.setAttribute("aria-label","Close popup"),v.href="#close",v.innerHTML='<span aria-hidden="true">&#215;</span>',rt(v,"click",function(E){fn(E),this.close()},this)}},_updateLayout:function(){var s=this._contentNode,l=s.style;l.width="",l.whiteSpace="nowrap";var f=s.offsetWidth;f=Math.min(f,this.options.maxWidth),f=Math.max(f,this.options.minWidth),l.width=f+1+"px",l.whiteSpace="",l.height="";var v=s.offsetHeight,E=this.options.maxHeight,C="leaflet-popup-scrolled";E&&v>E?(l.height=E+"px",Ve(s,C)):Mt(s,C),this._containerWidth=this._container.offsetWidth},_animateZoom:function(s){var l=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center),f=this._getAnchor();Xt(this._container,l.add(f))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var s=this._map,l=parseInt(Qe(this._container,"marginBottom"),10)||0,f=this._container.offsetHeight+l,v=this._containerWidth,E=new O(this._containerLeft,-f-this._containerBottom);E._add(ds(this._container));var C=s.layerPointToContainerPoint(E),k=H(this.options.autoPanPadding),j=H(this.options.autoPanPaddingTopLeft||k),Q=H(this.options.autoPanPaddingBottomRight||k),fe=s.getSize(),Pe=0,$e=0;C.x+v+Q.x>fe.x&&(Pe=C.x+v-fe.x+Q.x),C.x-Pe-j.x<0&&(Pe=C.x-j.x),C.y+f+Q.y>fe.y&&($e=C.y+f-fe.y+Q.y),C.y-$e-j.y<0&&($e=C.y-j.y),(Pe||$e)&&(this.options.keepInView&&(this._autopanning=!0),s.fire("autopanstart").panBy([Pe,$e]))}},_getAnchor:function(){return H(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),QS=function(s,l){return new Kl(s,l)};mt.mergeOptions({closePopupOnClick:!0}),mt.include({openPopup:function(s,l,f){return this._initOverlay(Kl,s,l,f).openOn(this),this},closePopup:function(s){return s=arguments.length?s:this._popup,s&&s.close(),this}}),Mi.include({bindPopup:function(s,l){return this._popup=this._initOverlay(Kl,this._popup,s,l),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(s){return this._popup&&(this instanceof $i||(this._popup._source=this),this._popup._prepareOpen(s||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(s){return this._popup&&this._popup.setContent(s),this},getPopup:function(){return this._popup},_openPopup:function(s){if(!(!this._popup||!this._map)){ms(s);var l=s.layer||s.target;if(this._popup._source===l&&!(l instanceof Mr)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(s.latlng);return}this._popup._source=l,this.openPopup(s.latlng)}},_movePopup:function(s){this._popup.setLatLng(s.latlng)},_onKeyPress:function(s){s.originalEvent.keyCode===13&&this._openPopup(s)}});var Ql=Fi.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(s){Fi.prototype.onAdd.call(this,s),this.setOpacity(this.options.opacity),s.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(s){Fi.prototype.onRemove.call(this,s),s.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var s=Fi.prototype.getEvents.call(this);return this.options.permanent||(s.preclick=this.close),s},_initLayout:function(){var s="leaflet-tooltip",l=s+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=dt("div",l),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+c(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(s){var l,f,v=this._map,E=this._container,C=v.latLngToContainerPoint(v.getCenter()),k=v.layerPointToContainerPoint(s),j=this.options.direction,Q=E.offsetWidth,fe=E.offsetHeight,Pe=H(this.options.offset),$e=this._getAnchor();j==="top"?(l=Q/2,f=fe):j==="bottom"?(l=Q/2,f=0):j==="center"?(l=Q/2,f=fe/2):j==="right"?(l=0,f=fe/2):j==="left"?(l=Q,f=fe/2):k.x<C.x?(j="right",l=0,f=fe/2):(j="left",l=Q+(Pe.x+$e.x)*2,f=fe/2),s=s.subtract(H(l,f,!0)).add(Pe).add($e),Mt(E,"leaflet-tooltip-right"),Mt(E,"leaflet-tooltip-left"),Mt(E,"leaflet-tooltip-top"),Mt(E,"leaflet-tooltip-bottom"),Ve(E,"leaflet-tooltip-"+j),Xt(E,s)},_updatePosition:function(){var s=this._map.latLngToLayerPoint(this._latlng);this._setPosition(s)},setOpacity:function(s){this.options.opacity=s,this._container&&vn(this._container,s)},_animateZoom:function(s){var l=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center);this._setPosition(l)},_getAnchor:function(){return H(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),JS=function(s,l){return new Ql(s,l)};mt.include({openTooltip:function(s,l,f){return this._initOverlay(Ql,s,l,f).openOn(this),this},closeTooltip:function(s){return s.close(),this}}),Mi.include({bindTooltip:function(s,l){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Ql,this._tooltip,s,l),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(s){if(!(!s&&this._tooltipHandlersAdded)){var l=s?"off":"on",f={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?f.add=this._openTooltip:(f.mouseover=this._openTooltip,f.mouseout=this.closeTooltip,f.click=this._openTooltip,this._map?this._addFocusListeners():f.add=this._addFocusListeners),this._tooltip.options.sticky&&(f.mousemove=this._moveTooltip),this[l](f),this._tooltipHandlersAdded=!s}},openTooltip:function(s){return this._tooltip&&(this instanceof $i||(this._tooltip._source=this),this._tooltip._prepareOpen(s)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(s){return this._tooltip&&this._tooltip.setContent(s),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(s){var l=typeof s.getElement=="function"&&s.getElement();l&&(rt(l,"focus",function(){this._tooltip._source=s,this.openTooltip()},this),rt(l,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(s){var l=typeof s.getElement=="function"&&s.getElement();l&&l.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(s){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var l=this;this._map.once("moveend",function(){l._openOnceFlag=!1,l._openTooltip(s)});return}this._tooltip._source=s.layer||s.target,this.openTooltip(this._tooltip.options.sticky?s.latlng:void 0)}},_moveTooltip:function(s){var l=s.latlng,f,v;this._tooltip.options.sticky&&s.originalEvent&&(f=this._map.mouseEventToContainerPoint(s.originalEvent),v=this._map.containerPointToLayerPoint(f),l=this._map.layerPointToLatLng(v)),this._tooltip.setLatLng(l)}});var Vm=Zs.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(s){var l=s&&s.tagName==="DIV"?s:document.createElement("div"),f=this.options;if(f.html instanceof Element?(si(l),l.appendChild(f.html)):l.innerHTML=f.html!==!1?f.html:"",f.bgPos){var v=H(f.bgPos);l.style.backgroundPosition=-v.x+"px "+-v.y+"px"}return this._setIconStyles(l,"icon"),l},createShadow:function(){return null}});function eM(s){return new Vm(s)}Zs.Default=Ma;var Ea=Mi.extend({options:{tileSize:256,opacity:1,updateWhenIdle:ze.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(s){S(this,s)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(s){s._addZoomLimit(this)},onRemove:function(s){this._removeAllTiles(),Ye(this._container),s._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Zi(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(oi(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(s){return this.options.opacity=s,this._updateOpacity(),this},setZIndex:function(s){return this.options.zIndex=s,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var s=this._clampZoom(this._map.getZoom());s!==this._tileZoom&&(this._tileZoom=s,this._updateLevels()),this._update()}return this},getEvents:function(){var s={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=h(this._onMoveEnd,this.options.updateInterval,this)),s.move=this._onMove),this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},createTile:function(){return document.createElement("div")},getTileSize:function(){var s=this.options.tileSize;return s instanceof O?s:new O(s,s)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(s){for(var l=this.getPane().children,f=-s(-1/0,1/0),v=0,E=l.length,C;v<E;v++)C=l[v].style.zIndex,l[v]!==this._container&&C&&(f=s(f,+C));isFinite(f)&&(this.options.zIndex=f+s(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!ze.ielt9){vn(this._container,this.options.opacity);var s=+new Date,l=!1,f=!1;for(var v in this._tiles){var E=this._tiles[v];if(!(!E.current||!E.loaded)){var C=Math.min(1,(s-E.loaded)/200);vn(E.el,C),C<1?l=!0:(E.active?f=!0:this._onOpaqueTile(E),E.active=!0)}}f&&!this._noPrune&&this._pruneTiles(),l&&(le(this._fadeFrame),this._fadeFrame=U(this._updateOpacity,this))}},_onOpaqueTile:d,_initContainer:function(){this._container||(this._container=dt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var s=this._tileZoom,l=this.options.maxZoom;if(s!==void 0){for(var f in this._levels)f=Number(f),this._levels[f].el.children.length||f===s?(this._levels[f].el.style.zIndex=l-Math.abs(s-f),this._onUpdateLevel(f)):(Ye(this._levels[f].el),this._removeTilesAtZoom(f),this._onRemoveLevel(f),delete this._levels[f]);var v=this._levels[s],E=this._map;return v||(v=this._levels[s]={},v.el=dt("div","leaflet-tile-container leaflet-zoom-animated",this._container),v.el.style.zIndex=l,v.origin=E.project(E.unproject(E.getPixelOrigin()),s).round(),v.zoom=s,this._setZoomTransform(v,E.getCenter(),E.getZoom()),d(v.el.offsetWidth),this._onCreateLevel(v)),this._level=v,v}},_onUpdateLevel:d,_onRemoveLevel:d,_onCreateLevel:d,_pruneTiles:function(){if(this._map){var s,l,f=this._map.getZoom();if(f>this.options.maxZoom||f<this.options.minZoom){this._removeAllTiles();return}for(s in this._tiles)l=this._tiles[s],l.retain=l.current;for(s in this._tiles)if(l=this._tiles[s],l.current&&!l.active){var v=l.coords;this._retainParent(v.x,v.y,v.z,v.z-5)||this._retainChildren(v.x,v.y,v.z,v.z+2)}for(s in this._tiles)this._tiles[s].retain||this._removeTile(s)}},_removeTilesAtZoom:function(s){for(var l in this._tiles)this._tiles[l].coords.z===s&&this._removeTile(l)},_removeAllTiles:function(){for(var s in this._tiles)this._removeTile(s)},_invalidateAll:function(){for(var s in this._levels)Ye(this._levels[s].el),this._onRemoveLevel(Number(s)),delete this._levels[s];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(s,l,f,v){var E=Math.floor(s/2),C=Math.floor(l/2),k=f-1,j=new O(+E,+C);j.z=+k;var Q=this._tileCoordsToKey(j),fe=this._tiles[Q];return fe&&fe.active?(fe.retain=!0,!0):(fe&&fe.loaded&&(fe.retain=!0),k>v?this._retainParent(E,C,k,v):!1)},_retainChildren:function(s,l,f,v){for(var E=2*s;E<2*s+2;E++)for(var C=2*l;C<2*l+2;C++){var k=new O(E,C);k.z=f+1;var j=this._tileCoordsToKey(k),Q=this._tiles[j];if(Q&&Q.active){Q.retain=!0;continue}else Q&&Q.loaded&&(Q.retain=!0);f+1<v&&this._retainChildren(E,C,f+1,v)}},_resetView:function(s){var l=s&&(s.pinch||s.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),l,l)},_animateZoom:function(s){this._setView(s.center,s.zoom,!0,s.noUpdate)},_clampZoom:function(s){var l=this.options;return l.minNativeZoom!==void 0&&s<l.minNativeZoom?l.minNativeZoom:l.maxNativeZoom!==void 0&&l.maxNativeZoom<s?l.maxNativeZoom:s},_setView:function(s,l,f,v){var E=Math.round(l);this.options.maxZoom!==void 0&&E>this.options.maxZoom||this.options.minZoom!==void 0&&E<this.options.minZoom?E=void 0:E=this._clampZoom(E);var C=this.options.updateWhenZooming&&E!==this._tileZoom;(!v||C)&&(this._tileZoom=E,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),E!==void 0&&this._update(s),f||this._pruneTiles(),this._noPrune=!!f),this._setZoomTransforms(s,l)},_setZoomTransforms:function(s,l){for(var f in this._levels)this._setZoomTransform(this._levels[f],s,l)},_setZoomTransform:function(s,l,f){var v=this._map.getZoomScale(f,s.zoom),E=s.origin.multiplyBy(v).subtract(this._map._getNewPixelOrigin(l,f)).round();ze.any3d?fs(s.el,E,v):Xt(s.el,E)},_resetGrid:function(){var s=this._map,l=s.options.crs,f=this._tileSize=this.getTileSize(),v=this._tileZoom,E=this._map.getPixelWorldBounds(this._tileZoom);E&&(this._globalTileRange=this._pxBoundsToTileRange(E)),this._wrapX=l.wrapLng&&!this.options.noWrap&&[Math.floor(s.project([0,l.wrapLng[0]],v).x/f.x),Math.ceil(s.project([0,l.wrapLng[1]],v).x/f.y)],this._wrapY=l.wrapLat&&!this.options.noWrap&&[Math.floor(s.project([l.wrapLat[0],0],v).y/f.x),Math.ceil(s.project([l.wrapLat[1],0],v).y/f.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(s){var l=this._map,f=l._animatingZoom?Math.max(l._animateToZoom,l.getZoom()):l.getZoom(),v=l.getZoomScale(f,this._tileZoom),E=l.project(s,this._tileZoom).floor(),C=l.getSize().divideBy(v*2);return new ie(E.subtract(C),E.add(C))},_update:function(s){var l=this._map;if(l){var f=this._clampZoom(l.getZoom());if(s===void 0&&(s=l.getCenter()),this._tileZoom!==void 0){var v=this._getTiledPixelBounds(s),E=this._pxBoundsToTileRange(v),C=E.getCenter(),k=[],j=this.options.keepBuffer,Q=new ie(E.getBottomLeft().subtract([j,-j]),E.getTopRight().add([j,-j]));if(!(isFinite(E.min.x)&&isFinite(E.min.y)&&isFinite(E.max.x)&&isFinite(E.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var fe in this._tiles){var Pe=this._tiles[fe].coords;(Pe.z!==this._tileZoom||!Q.contains(new O(Pe.x,Pe.y)))&&(this._tiles[fe].current=!1)}if(Math.abs(f-this._tileZoom)>1){this._setView(s,f);return}for(var $e=E.min.y;$e<=E.max.y;$e++)for(var ct=E.min.x;ct<=E.max.x;ct++){var Cn=new O(ct,$e);if(Cn.z=this._tileZoom,!!this._isValidTile(Cn)){var nn=this._tiles[this._tileCoordsToKey(Cn)];nn?nn.current=!0:k.push(Cn)}}if(k.sort(function(kn,Ks){return kn.distanceTo(C)-Ks.distanceTo(C)}),k.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var li=document.createDocumentFragment();for(ct=0;ct<k.length;ct++)this._addTile(k[ct],li);this._level.el.appendChild(li)}}}},_isValidTile:function(s){var l=this._map.options.crs;if(!l.infinite){var f=this._globalTileRange;if(!l.wrapLng&&(s.x<f.min.x||s.x>f.max.x)||!l.wrapLat&&(s.y<f.min.y||s.y>f.max.y))return!1}if(!this.options.bounds)return!0;var v=this._tileCoordsToBounds(s);return W(this.options.bounds).overlaps(v)},_keyToBounds:function(s){return this._tileCoordsToBounds(this._keyToTileCoords(s))},_tileCoordsToNwSe:function(s){var l=this._map,f=this.getTileSize(),v=s.scaleBy(f),E=v.add(f),C=l.unproject(v,s.z),k=l.unproject(E,s.z);return[C,k]},_tileCoordsToBounds:function(s){var l=this._tileCoordsToNwSe(s),f=new Ie(l[0],l[1]);return this.options.noWrap||(f=this._map.wrapLatLngBounds(f)),f},_tileCoordsToKey:function(s){return s.x+":"+s.y+":"+s.z},_keyToTileCoords:function(s){var l=s.split(":"),f=new O(+l[0],+l[1]);return f.z=+l[2],f},_removeTile:function(s){var l=this._tiles[s];l&&(Ye(l.el),delete this._tiles[s],this.fire("tileunload",{tile:l.el,coords:this._keyToTileCoords(s)}))},_initTile:function(s){Ve(s,"leaflet-tile");var l=this.getTileSize();s.style.width=l.x+"px",s.style.height=l.y+"px",s.onselectstart=d,s.onmousemove=d,ze.ielt9&&this.options.opacity<1&&vn(s,this.options.opacity)},_addTile:function(s,l){var f=this._getTilePos(s),v=this._tileCoordsToKey(s),E=this.createTile(this._wrapCoords(s),a(this._tileReady,this,s));this._initTile(E),this.createTile.length<2&&U(a(this._tileReady,this,s,null,E)),Xt(E,f),this._tiles[v]={el:E,coords:s,current:!0},l.appendChild(E),this.fire("tileloadstart",{tile:E,coords:s})},_tileReady:function(s,l,f){l&&this.fire("tileerror",{error:l,tile:f,coords:s});var v=this._tileCoordsToKey(s);f=this._tiles[v],f&&(f.loaded=+new Date,this._map._fadeAnimated?(vn(f.el,0),le(this._fadeFrame),this._fadeFrame=U(this._updateOpacity,this)):(f.active=!0,this._pruneTiles()),l||(Ve(f.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:f.el,coords:s})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),ze.ielt9||!this._map._fadeAnimated?U(this._pruneTiles,this):setTimeout(a(this._pruneTiles,this),250)))},_getTilePos:function(s){return s.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(s){var l=new O(this._wrapX?p(s.x,this._wrapX):s.x,this._wrapY?p(s.y,this._wrapY):s.y);return l.z=s.z,l},_pxBoundsToTileRange:function(s){var l=this.getTileSize();return new ie(s.min.unscaleBy(l).floor(),s.max.unscaleBy(l).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var s in this._tiles)if(!this._tiles[s].loaded)return!1;return!0}});function tM(s){return new Ea(s)}var qs=Ea.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(s,l){this._url=s,l=S(this,l),l.detectRetina&&ze.retina&&l.maxZoom>0?(l.tileSize=Math.floor(l.tileSize/2),l.zoomReverse?(l.zoomOffset--,l.minZoom=Math.min(l.maxZoom,l.minZoom+1)):(l.zoomOffset++,l.maxZoom=Math.max(l.minZoom,l.maxZoom-1)),l.minZoom=Math.max(0,l.minZoom)):l.zoomReverse?l.minZoom=Math.min(l.maxZoom,l.minZoom):l.maxZoom=Math.max(l.minZoom,l.maxZoom),typeof l.subdomains=="string"&&(l.subdomains=l.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(s,l){return this._url===s&&l===void 0&&(l=!0),this._url=s,l||this.redraw(),this},createTile:function(s,l){var f=document.createElement("img");return rt(f,"load",a(this._tileOnLoad,this,l,f)),rt(f,"error",a(this._tileOnError,this,l,f)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(f.referrerPolicy=this.options.referrerPolicy),f.alt="",f.src=this.getTileUrl(s),f},getTileUrl:function(s){var l={r:ze.retina?"@2x":"",s:this._getSubdomain(s),x:s.x,y:s.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var f=this._globalTileRange.max.y-s.y;this.options.tms&&(l.y=f),l["-y"]=f}return w(this._url,r(l,this.options))},_tileOnLoad:function(s,l){ze.ielt9?setTimeout(a(s,this,null,l),0):s(null,l)},_tileOnError:function(s,l,f){var v=this.options.errorTileUrl;v&&l.getAttribute("src")!==v&&(l.src=v),s(f,l)},_onTileRemove:function(s){s.tile.onload=null},_getZoomForUrl:function(){var s=this._tileZoom,l=this.options.maxZoom,f=this.options.zoomReverse,v=this.options.zoomOffset;return f&&(s=l-s),s+v},_getSubdomain:function(s){var l=Math.abs(s.x+s.y)%this.options.subdomains.length;return this.options.subdomains[l]},_abortLoading:function(){var s,l;for(s in this._tiles)if(this._tiles[s].coords.z!==this._tileZoom&&(l=this._tiles[s].el,l.onload=d,l.onerror=d,!l.complete)){l.src=I;var f=this._tiles[s].coords;Ye(l),delete this._tiles[s],this.fire("tileabort",{tile:l,coords:f})}},_removeTile:function(s){var l=this._tiles[s];if(l)return l.el.setAttribute("src",I),Ea.prototype._removeTile.call(this,s)},_tileReady:function(s,l,f){if(!(!this._map||f&&f.getAttribute("src")===I))return Ea.prototype._tileReady.call(this,s,l,f)}});function Wm(s,l){return new qs(s,l)}var jm=qs.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(s,l){this._url=s;var f=r({},this.defaultWmsParams);for(var v in l)v in this.options||(f[v]=l[v]);l=S(this,l);var E=l.detectRetina&&ze.retina?2:1,C=this.getTileSize();f.width=C.x*E,f.height=C.y*E,this.wmsParams=f},onAdd:function(s){this._crs=this.options.crs||s.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var l=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[l]=this._crs.code,qs.prototype.onAdd.call(this,s)},getTileUrl:function(s){var l=this._tileCoordsToNwSe(s),f=this._crs,v=pe(f.project(l[0]),f.project(l[1])),E=v.min,C=v.max,k=(this._wmsVersion>=1.3&&this._crs===Fm?[E.y,E.x,C.y,C.x]:[E.x,E.y,C.x,C.y]).join(","),j=qs.prototype.getTileUrl.call(this,s);return j+y(this.wmsParams,j,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+k},setParams:function(s,l){return r(this.wmsParams,s),l||this.redraw(),this}});function nM(s,l){return new jm(s,l)}qs.WMS=jm,Wm.wms=nM;var Ki=Mi.extend({options:{padding:.1},initialize:function(s){S(this,s),c(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),Ve(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var s={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(s.zoomanim=this._onAnimZoom),s},_onAnimZoom:function(s){this._updateTransform(s.center,s.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(s,l){var f=this._map.getZoomScale(l,this._zoom),v=this._map.getSize().multiplyBy(.5+this.options.padding),E=this._map.project(this._center,l),C=v.multiplyBy(-f).add(E).subtract(this._map._getNewPixelOrigin(s,l));ze.any3d?fs(this._container,C,f):Xt(this._container,C)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var s in this._layers)this._layers[s]._reset()},_onZoomEnd:function(){for(var s in this._layers)this._layers[s]._project()},_updatePaths:function(){for(var s in this._layers)this._layers[s]._update()},_update:function(){var s=this.options.padding,l=this._map.getSize(),f=this._map.containerPointToLayerPoint(l.multiplyBy(-s)).round();this._bounds=new ie(f,f.add(l.multiplyBy(1+s*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Xm=Ki.extend({options:{tolerance:0},getEvents:function(){var s=Ki.prototype.getEvents.call(this);return s.viewprereset=this._onViewPreReset,s},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Ki.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var s=this._container=document.createElement("canvas");rt(s,"mousemove",this._onMouseMove,this),rt(s,"click dblclick mousedown mouseup contextmenu",this._onClick,this),rt(s,"mouseout",this._handleMouseOut,this),s._leaflet_disable_events=!0,this._ctx=s.getContext("2d")},_destroyContainer:function(){le(this._redrawRequest),delete this._ctx,Ye(this._container),Lt(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var s;this._redrawBounds=null;for(var l in this._layers)s=this._layers[l],s._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Ki.prototype._update.call(this);var s=this._bounds,l=this._container,f=s.getSize(),v=ze.retina?2:1;Xt(l,s.min),l.width=v*f.x,l.height=v*f.y,l.style.width=f.x+"px",l.style.height=f.y+"px",ze.retina&&this._ctx.scale(2,2),this._ctx.translate(-s.min.x,-s.min.y),this.fire("update")}},_reset:function(){Ki.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(s){this._updateDashArray(s),this._layers[c(s)]=s;var l=s._order={layer:s,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=l),this._drawLast=l,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(s){this._requestRedraw(s)},_removePath:function(s){var l=s._order,f=l.next,v=l.prev;f?f.prev=v:this._drawLast=v,v?v.next=f:this._drawFirst=f,delete s._order,delete this._layers[c(s)],this._requestRedraw(s)},_updatePath:function(s){this._extendRedrawBounds(s),s._project(),s._update(),this._requestRedraw(s)},_updateStyle:function(s){this._updateDashArray(s),this._requestRedraw(s)},_updateDashArray:function(s){if(typeof s.options.dashArray=="string"){var l=s.options.dashArray.split(/[, ]+/),f=[],v,E;for(E=0;E<l.length;E++){if(v=Number(l[E]),isNaN(v))return;f.push(v)}s.options._dashArray=f}else s.options._dashArray=s.options.dashArray},_requestRedraw:function(s){this._map&&(this._extendRedrawBounds(s),this._redrawRequest=this._redrawRequest||U(this._redraw,this))},_extendRedrawBounds:function(s){if(s._pxBounds){var l=(s.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new ie,this._redrawBounds.extend(s._pxBounds.min.subtract([l,l])),this._redrawBounds.extend(s._pxBounds.max.add([l,l]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var s=this._redrawBounds;if(s){var l=s.getSize();this._ctx.clearRect(s.min.x,s.min.y,l.x,l.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var s,l=this._redrawBounds;if(this._ctx.save(),l){var f=l.getSize();this._ctx.beginPath(),this._ctx.rect(l.min.x,l.min.y,f.x,f.y),this._ctx.clip()}this._drawing=!0;for(var v=this._drawFirst;v;v=v.next)s=v.layer,(!l||s._pxBounds&&s._pxBounds.intersects(l))&&s._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(s,l){if(this._drawing){var f,v,E,C,k=s._parts,j=k.length,Q=this._ctx;if(j){for(Q.beginPath(),f=0;f<j;f++){for(v=0,E=k[f].length;v<E;v++)C=k[f][v],Q[v?"lineTo":"moveTo"](C.x,C.y);l&&Q.closePath()}this._fillStroke(Q,s)}}},_updateCircle:function(s){if(!(!this._drawing||s._empty())){var l=s._point,f=this._ctx,v=Math.max(Math.round(s._radius),1),E=(Math.max(Math.round(s._radiusY),1)||v)/v;E!==1&&(f.save(),f.scale(1,E)),f.beginPath(),f.arc(l.x,l.y/E,v,0,Math.PI*2,!1),E!==1&&f.restore(),this._fillStroke(f,s)}},_fillStroke:function(s,l){var f=l.options;f.fill&&(s.globalAlpha=f.fillOpacity,s.fillStyle=f.fillColor||f.color,s.fill(f.fillRule||"evenodd")),f.stroke&&f.weight!==0&&(s.setLineDash&&s.setLineDash(l.options&&l.options._dashArray||[]),s.globalAlpha=f.opacity,s.lineWidth=f.weight,s.strokeStyle=f.color,s.lineCap=f.lineCap,s.lineJoin=f.lineJoin,s.stroke())},_onClick:function(s){for(var l=this._map.mouseEventToLayerPoint(s),f,v,E=this._drawFirst;E;E=E.next)f=E.layer,f.options.interactive&&f._containsPoint(l)&&(!(s.type==="click"||s.type==="preclick")||!this._map._draggableMoved(f))&&(v=f);this._fireEvent(v?[v]:!1,s)},_onMouseMove:function(s){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var l=this._map.mouseEventToLayerPoint(s);this._handleMouseHover(s,l)}},_handleMouseOut:function(s){var l=this._hoveredLayer;l&&(Mt(this._container,"leaflet-interactive"),this._fireEvent([l],s,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(s,l){if(!this._mouseHoverThrottled){for(var f,v,E=this._drawFirst;E;E=E.next)f=E.layer,f.options.interactive&&f._containsPoint(l)&&(v=f);v!==this._hoveredLayer&&(this._handleMouseOut(s),v&&(Ve(this._container,"leaflet-interactive"),this._fireEvent([v],s,"mouseover"),this._hoveredLayer=v)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,s),this._mouseHoverThrottled=!0,setTimeout(a(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(s,l,f){this._map._fireDOMEvent(l,f||l.type,s)},_bringToFront:function(s){var l=s._order;if(l){var f=l.next,v=l.prev;if(f)f.prev=v;else return;v?v.next=f:f&&(this._drawFirst=f),l.prev=this._drawLast,this._drawLast.next=l,l.next=null,this._drawLast=l,this._requestRedraw(s)}},_bringToBack:function(s){var l=s._order;if(l){var f=l.next,v=l.prev;if(v)v.next=f;else return;f?f.prev=v:v&&(this._drawLast=v),l.prev=null,l.next=this._drawFirst,this._drawFirst.prev=l,this._drawFirst=l,this._requestRedraw(s)}}});function Zm(s){return ze.canvas?new Xm(s):null}var wa=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(s){return document.createElement("<lvml:"+s+' class="lvml">')}}catch{}return function(s){return document.createElement("<"+s+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),iM={_initContainer:function(){this._container=dt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Ki.prototype._update.call(this),this.fire("update"))},_initPath:function(s){var l=s._container=wa("shape");Ve(l,"leaflet-vml-shape "+(this.options.className||"")),l.coordsize="1 1",s._path=wa("path"),l.appendChild(s._path),this._updateStyle(s),this._layers[c(s)]=s},_addPath:function(s){var l=s._container;this._container.appendChild(l),s.options.interactive&&s.addInteractiveTarget(l)},_removePath:function(s){var l=s._container;Ye(l),s.removeInteractiveTarget(l),delete this._layers[c(s)]},_updateStyle:function(s){var l=s._stroke,f=s._fill,v=s.options,E=s._container;E.stroked=!!v.stroke,E.filled=!!v.fill,v.stroke?(l||(l=s._stroke=wa("stroke")),E.appendChild(l),l.weight=v.weight+"px",l.color=v.color,l.opacity=v.opacity,v.dashArray?l.dashStyle=M(v.dashArray)?v.dashArray.join(" "):v.dashArray.replace(/( *, *)/g," "):l.dashStyle="",l.endcap=v.lineCap.replace("butt","flat"),l.joinstyle=v.lineJoin):l&&(E.removeChild(l),s._stroke=null),v.fill?(f||(f=s._fill=wa("fill")),E.appendChild(f),f.color=v.fillColor||v.color,f.opacity=v.fillOpacity):f&&(E.removeChild(f),s._fill=null)},_updateCircle:function(s){var l=s._point.round(),f=Math.round(s._radius),v=Math.round(s._radiusY||f);this._setPath(s,s._empty()?"M0 0":"AL "+l.x+","+l.y+" "+f+","+v+" 0,"+65535*360)},_setPath:function(s,l){s._path.v=l},_bringToFront:function(s){Zi(s._container)},_bringToBack:function(s){oi(s._container)}},Jl=ze.vml?wa:Re,Ta=Ki.extend({_initContainer:function(){this._container=Jl("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Jl("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){Ye(this._container),Lt(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Ki.prototype._update.call(this);var s=this._bounds,l=s.getSize(),f=this._container;(!this._svgSize||!this._svgSize.equals(l))&&(this._svgSize=l,f.setAttribute("width",l.x),f.setAttribute("height",l.y)),Xt(f,s.min),f.setAttribute("viewBox",[s.min.x,s.min.y,l.x,l.y].join(" ")),this.fire("update")}},_initPath:function(s){var l=s._path=Jl("path");s.options.className&&Ve(l,s.options.className),s.options.interactive&&Ve(l,"leaflet-interactive"),this._updateStyle(s),this._layers[c(s)]=s},_addPath:function(s){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(s._path),s.addInteractiveTarget(s._path)},_removePath:function(s){Ye(s._path),s.removeInteractiveTarget(s._path),delete this._layers[c(s)]},_updatePath:function(s){s._project(),s._update()},_updateStyle:function(s){var l=s._path,f=s.options;l&&(f.stroke?(l.setAttribute("stroke",f.color),l.setAttribute("stroke-opacity",f.opacity),l.setAttribute("stroke-width",f.weight),l.setAttribute("stroke-linecap",f.lineCap),l.setAttribute("stroke-linejoin",f.lineJoin),f.dashArray?l.setAttribute("stroke-dasharray",f.dashArray):l.removeAttribute("stroke-dasharray"),f.dashOffset?l.setAttribute("stroke-dashoffset",f.dashOffset):l.removeAttribute("stroke-dashoffset")):l.setAttribute("stroke","none"),f.fill?(l.setAttribute("fill",f.fillColor||f.color),l.setAttribute("fill-opacity",f.fillOpacity),l.setAttribute("fill-rule",f.fillRule||"evenodd")):l.setAttribute("fill","none"))},_updatePoly:function(s,l){this._setPath(s,Me(s._parts,l))},_updateCircle:function(s){var l=s._point,f=Math.max(Math.round(s._radius),1),v=Math.max(Math.round(s._radiusY),1)||f,E="a"+f+","+v+" 0 1,0 ",C=s._empty()?"M0 0":"M"+(l.x-f)+","+l.y+E+f*2+",0 "+E+-f*2+",0 ";this._setPath(s,C)},_setPath:function(s,l){s._path.setAttribute("d",l)},_bringToFront:function(s){Zi(s._path)},_bringToBack:function(s){oi(s._path)}});ze.vml&&Ta.include(iM);function $m(s){return ze.svg||ze.vml?new Ta(s):null}mt.include({getRenderer:function(s){var l=s.options.renderer||this._getPaneRenderer(s.options.pane)||this.options.renderer||this._renderer;return l||(l=this._renderer=this._createRenderer()),this.hasLayer(l)||this.addLayer(l),l},_getPaneRenderer:function(s){if(s==="overlayPane"||s===void 0)return!1;var l=this._paneRenderers[s];return l===void 0&&(l=this._createRenderer({pane:s}),this._paneRenderers[s]=l),l},_createRenderer:function(s){return this.options.preferCanvas&&Zm(s)||$m(s)}});var Ym=$s.extend({initialize:function(s,l){$s.prototype.initialize.call(this,this._boundsToLatLngs(s),l)},setBounds:function(s){return this.setLatLngs(this._boundsToLatLngs(s))},_boundsToLatLngs:function(s){return s=W(s),[s.getSouthWest(),s.getNorthWest(),s.getNorthEast(),s.getSouthEast()]}});function rM(s,l){return new Ym(s,l)}Ta.create=Jl,Ta.pointsToPath=Me,qi.geometryToLayer=Xl,qi.coordsToLatLng=Rh,qi.coordsToLatLngs=Zl,qi.latLngToCoords=Ih,qi.latLngsToCoords=$l,qi.getFeature=Ys,qi.asFeature=Yl,mt.mergeOptions({boxZoom:!0});var qm=Oi.extend({initialize:function(s){this._map=s,this._container=s._container,this._pane=s._panes.overlayPane,this._resetStateTimeout=0,s.on("unload",this._destroy,this)},addHooks:function(){rt(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Lt(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){Ye(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(s){if(!s.shiftKey||s.which!==1&&s.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),ga(),ph(),this._startPoint=this._map.mouseEventToContainerPoint(s),rt(document,{contextmenu:ms,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(s){this._moved||(this._moved=!0,this._box=dt("div","leaflet-zoom-box",this._container),Ve(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(s);var l=new ie(this._point,this._startPoint),f=l.getSize();Xt(this._box,l.min),this._box.style.width=f.x+"px",this._box.style.height=f.y+"px"},_finish:function(){this._moved&&(Ye(this._box),Mt(this._container,"leaflet-crosshair")),_a(),mh(),Lt(document,{contextmenu:ms,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(s){if(!(s.which!==1&&s.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(a(this._resetState,this),0);var l=new Ie(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(l).fire("boxzoomend",{boxZoomBounds:l})}},_onKeyDown:function(s){s.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});mt.addInitHook("addHandler","boxZoom",qm),mt.mergeOptions({doubleClickZoom:!0});var Km=Oi.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(s){var l=this._map,f=l.getZoom(),v=l.options.zoomDelta,E=s.originalEvent.shiftKey?f-v:f+v;l.options.doubleClickZoom==="center"?l.setZoom(E):l.setZoomAround(s.containerPoint,E)}});mt.addInitHook("addHandler","doubleClickZoom",Km),mt.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Qm=Oi.extend({addHooks:function(){if(!this._draggable){var s=this._map;this._draggable=new Sr(s._mapPane,s._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),s.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),s.on("zoomend",this._onZoomEnd,this),s.whenReady(this._onZoomEnd,this))}Ve(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Mt(this._map._container,"leaflet-grab"),Mt(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var s=this._map;if(s._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var l=W(this._map.options.maxBounds);this._offsetLimit=pe(this._map.latLngToContainerPoint(l.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(l.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;s.fire("movestart").fire("dragstart"),s.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(s){if(this._map.options.inertia){var l=this._lastTime=+new Date,f=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(f),this._times.push(l),this._prunePositions(l)}this._map.fire("move",s).fire("drag",s)},_prunePositions:function(s){for(;this._positions.length>1&&s-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var s=this._map.getSize().divideBy(2),l=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=l.subtract(s).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(s,l){return s-(s-l)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var s=this._draggable._newPos.subtract(this._draggable._startPos),l=this._offsetLimit;s.x<l.min.x&&(s.x=this._viscousLimit(s.x,l.min.x)),s.y<l.min.y&&(s.y=this._viscousLimit(s.y,l.min.y)),s.x>l.max.x&&(s.x=this._viscousLimit(s.x,l.max.x)),s.y>l.max.y&&(s.y=this._viscousLimit(s.y,l.max.y)),this._draggable._newPos=this._draggable._startPos.add(s)}},_onPreDragWrap:function(){var s=this._worldWidth,l=Math.round(s/2),f=this._initialWorldOffset,v=this._draggable._newPos.x,E=(v-l+f)%s+l-f,C=(v+l+f)%s-l-f,k=Math.abs(E+f)<Math.abs(C+f)?E:C;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=k},_onDragEnd:function(s){var l=this._map,f=l.options,v=!f.inertia||s.noInertia||this._times.length<2;if(l.fire("dragend",s),v)l.fire("moveend");else{this._prunePositions(+new Date);var E=this._lastPos.subtract(this._positions[0]),C=(this._lastTime-this._times[0])/1e3,k=f.easeLinearity,j=E.multiplyBy(k/C),Q=j.distanceTo([0,0]),fe=Math.min(f.inertiaMaxSpeed,Q),Pe=j.multiplyBy(fe/Q),$e=fe/(f.inertiaDeceleration*k),ct=Pe.multiplyBy(-$e/2).round();!ct.x&&!ct.y?l.fire("moveend"):(ct=l._limitOffset(ct,l.options.maxBounds),U(function(){l.panBy(ct,{duration:$e,easeLinearity:k,noMoveStart:!0,animate:!0})}))}}});mt.addInitHook("addHandler","dragging",Qm),mt.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Jm=Oi.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(s){this._map=s,this._setPanDelta(s.options.keyboardPanDelta),this._setZoomDelta(s.options.zoomDelta)},addHooks:function(){var s=this._map._container;s.tabIndex<=0&&(s.tabIndex="0"),rt(s,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Lt(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var s=document.body,l=document.documentElement,f=s.scrollTop||l.scrollTop,v=s.scrollLeft||l.scrollLeft;this._map._container.focus(),window.scrollTo(v,f)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(s){var l=this._panKeys={},f=this.keyCodes,v,E;for(v=0,E=f.left.length;v<E;v++)l[f.left[v]]=[-1*s,0];for(v=0,E=f.right.length;v<E;v++)l[f.right[v]]=[s,0];for(v=0,E=f.down.length;v<E;v++)l[f.down[v]]=[0,s];for(v=0,E=f.up.length;v<E;v++)l[f.up[v]]=[0,-1*s]},_setZoomDelta:function(s){var l=this._zoomKeys={},f=this.keyCodes,v,E;for(v=0,E=f.zoomIn.length;v<E;v++)l[f.zoomIn[v]]=s;for(v=0,E=f.zoomOut.length;v<E;v++)l[f.zoomOut[v]]=-s},_addHooks:function(){rt(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Lt(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(s){if(!(s.altKey||s.ctrlKey||s.metaKey)){var l=s.keyCode,f=this._map,v;if(l in this._panKeys){if(!f._panAnim||!f._panAnim._inProgress)if(v=this._panKeys[l],s.shiftKey&&(v=H(v).multiplyBy(3)),f.options.maxBounds&&(v=f._limitOffset(H(v),f.options.maxBounds)),f.options.worldCopyJump){var E=f.wrapLatLng(f.unproject(f.project(f.getCenter()).add(v)));f.panTo(E)}else f.panBy(v)}else if(l in this._zoomKeys)f.setZoom(f.getZoom()+(s.shiftKey?3:1)*this._zoomKeys[l]);else if(l===27&&f._popup&&f._popup.options.closeOnEscapeKey)f.closePopup();else return;ms(s)}}});mt.addInitHook("addHandler","keyboard",Jm),mt.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var eg=Oi.extend({addHooks:function(){rt(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Lt(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(s){var l=wm(s),f=this._map.options.wheelDebounceTime;this._delta+=l,this._lastMousePos=this._map.mouseEventToContainerPoint(s),this._startTime||(this._startTime=+new Date);var v=Math.max(f-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(a(this._performZoom,this),v),ms(s)},_performZoom:function(){var s=this._map,l=s.getZoom(),f=this._map.options.zoomSnap||0;s._stop();var v=this._delta/(this._map.options.wheelPxPerZoomLevel*4),E=4*Math.log(2/(1+Math.exp(-Math.abs(v))))/Math.LN2,C=f?Math.ceil(E/f)*f:E,k=s._limitZoom(l+(this._delta>0?C:-C))-l;this._delta=0,this._startTime=null,k&&(s.options.scrollWheelZoom==="center"?s.setZoom(l+k):s.setZoomAround(this._lastMousePos,l+k))}});mt.addInitHook("addHandler","scrollWheelZoom",eg);var sM=600;mt.mergeOptions({tapHold:ze.touchNative&&ze.safari&&ze.mobile,tapTolerance:15});var tg=Oi.extend({addHooks:function(){rt(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Lt(this._map._container,"touchstart",this._onDown,this)},_onDown:function(s){if(clearTimeout(this._holdTimeout),s.touches.length===1){var l=s.touches[0];this._startPos=this._newPos=new O(l.clientX,l.clientY),this._holdTimeout=setTimeout(a(function(){this._cancel(),this._isTapValid()&&(rt(document,"touchend",fn),rt(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",l))},this),sM),rt(document,"touchend touchcancel contextmenu",this._cancel,this),rt(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function s(){Lt(document,"touchend",fn),Lt(document,"touchend touchcancel",s)},_cancel:function(){clearTimeout(this._holdTimeout),Lt(document,"touchend touchcancel contextmenu",this._cancel,this),Lt(document,"touchmove",this._onMove,this)},_onMove:function(s){var l=s.touches[0];this._newPos=new O(l.clientX,l.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(s,l){var f=new MouseEvent(s,{bubbles:!0,cancelable:!0,view:window,screenX:l.screenX,screenY:l.screenY,clientX:l.clientX,clientY:l.clientY});f._simulated=!0,l.target.dispatchEvent(f)}});mt.addInitHook("addHandler","tapHold",tg),mt.mergeOptions({touchZoom:ze.touch,bounceAtZoomLimits:!0});var ng=Oi.extend({addHooks:function(){Ve(this._map._container,"leaflet-touch-zoom"),rt(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Mt(this._map._container,"leaflet-touch-zoom"),Lt(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(s){var l=this._map;if(!(!s.touches||s.touches.length!==2||l._animatingZoom||this._zooming)){var f=l.mouseEventToContainerPoint(s.touches[0]),v=l.mouseEventToContainerPoint(s.touches[1]);this._centerPoint=l.getSize()._divideBy(2),this._startLatLng=l.containerPointToLatLng(this._centerPoint),l.options.touchZoom!=="center"&&(this._pinchStartLatLng=l.containerPointToLatLng(f.add(v)._divideBy(2))),this._startDist=f.distanceTo(v),this._startZoom=l.getZoom(),this._moved=!1,this._zooming=!0,l._stop(),rt(document,"touchmove",this._onTouchMove,this),rt(document,"touchend touchcancel",this._onTouchEnd,this),fn(s)}},_onTouchMove:function(s){if(!(!s.touches||s.touches.length!==2||!this._zooming)){var l=this._map,f=l.mouseEventToContainerPoint(s.touches[0]),v=l.mouseEventToContainerPoint(s.touches[1]),E=f.distanceTo(v)/this._startDist;if(this._zoom=l.getScaleZoom(E,this._startZoom),!l.options.bounceAtZoomLimits&&(this._zoom<l.getMinZoom()&&E<1||this._zoom>l.getMaxZoom()&&E>1)&&(this._zoom=l._limitZoom(this._zoom)),l.options.touchZoom==="center"){if(this._center=this._startLatLng,E===1)return}else{var C=f._add(v)._divideBy(2)._subtract(this._centerPoint);if(E===1&&C.x===0&&C.y===0)return;this._center=l.unproject(l.project(this._pinchStartLatLng,this._zoom).subtract(C),this._zoom)}this._moved||(l._moveStart(!0,!1),this._moved=!0),le(this._animRequest);var k=a(l._move,l,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=U(k,this,!0),fn(s)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,le(this._animRequest),Lt(document,"touchmove",this._onTouchMove,this),Lt(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});mt.addInitHook("addHandler","touchZoom",ng),mt.BoxZoom=qm,mt.DoubleClickZoom=Km,mt.Drag=Qm,mt.Keyboard=Jm,mt.ScrollWheelZoom=eg,mt.TapHold=tg,mt.TouchZoom=ng,n.Bounds=ie,n.Browser=ze,n.CRS=Fe,n.Canvas=Xm,n.Circle=Ph,n.CircleMarker=jl,n.Class=z,n.Control=Si,n.DivIcon=Vm,n.DivOverlay=Fi,n.DomEvent=ES,n.DomUtil=SS,n.Draggable=Sr,n.Evented=se,n.FeatureGroup=$i,n.GeoJSON=qi,n.GridLayer=Ea,n.Handler=Oi,n.Icon=Zs,n.ImageOverlay=ql,n.LatLng=ae,n.LatLngBounds=Ie,n.Layer=Mi,n.LayerGroup=Xs,n.LineUtil=OS,n.Map=mt,n.Marker=Wl,n.Mixin=PS,n.Path=Mr,n.Point=O,n.PolyUtil=RS,n.Polygon=$s,n.Polyline=Yi,n.Popup=Kl,n.PosAnimation=Tm,n.Projection=FS,n.Rectangle=Ym,n.Renderer=Ki,n.SVG=Ta,n.SVGOverlay=Gm,n.TileLayer=qs,n.Tooltip=Ql,n.Transformation=ye,n.Util=ue,n.VideoOverlay=Hm,n.bind=a,n.bounds=pe,n.canvas=Zm,n.circle=jS,n.circleMarker=WS,n.control=ya,n.divIcon=eM,n.extend=r,n.featureGroup=HS,n.geoJSON=Bm,n.geoJson=$S,n.gridLayer=tM,n.icon=GS,n.imageOverlay=YS,n.latLng=ce,n.latLngBounds=W,n.layerGroup=BS,n.map=wS,n.marker=VS,n.point=H,n.polygon=ZS,n.polyline=XS,n.popup=QS,n.rectangle=rM,n.setOptions=S,n.stamp=c,n.svg=$m,n.svgOverlay=KS,n.tileLayer=Wm,n.tooltip=JS,n.transformation=B,n.version=i,n.videoOverlay=qS;var oM=window.L;n.noConflict=function(){return window.L=oM,this},window.L=n})})(np,np.exports);var JR=np.exports;const Ht=hp(JR);/**
 * splaytree v3.2.4
 * Fast Splay tree for Node and browser
 *
 * @author Alexander Milevski <alex@milevski.co>
 * @license MIT
 * @preserve
 */var ns=class{constructor(t,e){this.next=null,this.key=t,this.data=e,this.left=null,this.right=null}};function e2(t,e){return t>e?1:t<e?-1:0}function or(t,e,n){let i=new ns(null,null),r=i,o=i;for(;;){let a=n(t,e.key);if(a<0){if(e.left===null)break;if(n(t,e.left.key)<0){let u=e.left;if(e.left=u.right,u.right=e,e=u,e.left===null)break}o.left=e,o=e,e=e.left}else if(a>0){if(e.right===null)break;if(n(t,e.right.key)>0){let u=e.right;if(e.right=u.left,u.left=e,e=u,e.right===null)break}r.right=e,r=e,e=e.right}else break}return r.right=e.left,o.left=e.right,e.left=i.right,e.right=i.left,e}function $f(t,e,n,i){let r=new ns(t,e);if(n===null)return r.left=r.right=null,r;n=or(t,n,i);let o=i(t,n.key);return o<0?(r.left=n.left,r.right=n,n.left=null):o>=0&&(r.right=n.right,r.left=n,n.right=null),r}function Kv(t,e,n){let i=null,r=null;if(e){e=or(t,e,n);let o=n(e.key,t);o===0?(i=e.left,r=e.right):o<0?(r=e.right,e.right=null,i=e):(i=e.left,e.left=null,r=e)}return{left:i,right:r}}function t2(t,e,n){return e===null?t:(t===null||(e=or(t.key,e,n),e.left=t),e)}function ip(t,e,n,i,r){if(t){i(`${e}${n?"└── ":"├── "}${r(t)}
`);let o=e+(n?"    ":"│   ");t.left&&ip(t.left,o,!1,i,r),t.right&&ip(t.right,o,!0,i,r)}}var xm=class{constructor(t=e2){this._root=null,this._size=0,this._comparator=t}insert(t,e){return this._size++,this._root=$f(t,e,this._root,this._comparator)}add(t,e){let n=new ns(t,e);this._root===null&&(n.left=n.right=null,this._size++,this._root=n);let i=this._comparator,r=or(t,this._root,i),o=i(t,r.key);return o===0?this._root=r:(o<0?(n.left=r.left,n.right=r,r.left=null):o>0&&(n.right=r.right,n.left=r,r.right=null),this._size++,this._root=n),this._root}remove(t){this._root=this._remove(t,this._root,this._comparator)}_remove(t,e,n){let i;return e===null?null:(e=or(t,e,n),n(t,e.key)===0?(e.left===null?i=e.right:(i=or(t,e.left,n),i.right=e.right),this._size--,i):e)}pop(){let t=this._root;if(t){for(;t.left;)t=t.left;return this._root=or(t.key,this._root,this._comparator),this._root=this._remove(t.key,this._root,this._comparator),{key:t.key,data:t.data}}return null}findStatic(t){let e=this._root,n=this._comparator;for(;e;){let i=n(t,e.key);if(i===0)return e;e=i<0?e.left:e.right}return null}find(t){return this._root&&(this._root=or(t,this._root,this._comparator),this._comparator(t,this._root.key)!==0)?null:this._root}contains(t){let e=this._root,n=this._comparator;for(;e;){let i=n(t,e.key);if(i===0)return!0;e=i<0?e.left:e.right}return!1}forEach(t,e){let n=this._root,i=[],r=!1;for(;!r;)n===null?i.length===0?r=!0:(n=i.pop(),t.call(e,n),n=n.right):(i.push(n),n=n.left);return this}range(t,e,n,i){let r=[],o=this._comparator,a=this._root,u;for(;r.length!==0||a;)if(a)r.push(a),a=a.left;else{if(a=r.pop(),u=o(a.key,e),u>0)break;if(o(a.key,t)>=0&&n.call(i,a))return this;a=a.right}return this}keys(){let t=[];return this.forEach(({key:e})=>{t.push(e)}),t}values(){let t=[];return this.forEach(({data:e})=>{t.push(e)}),t}min(){return this._root?this.minNode(this._root).key:null}max(){return this._root?this.maxNode(this._root).key:null}minNode(t=this._root){if(t)for(;t.left;)t=t.left;return t}maxNode(t=this._root){if(t)for(;t.right;)t=t.right;return t}at(t){let e=this._root,n=!1,i=0,r=[];for(;!n;)if(e)r.push(e),e=e.left;else if(r.length>0){if(e=r.pop(),i===t)return e;i++,e=e.right}else n=!0;return null}next(t){let e=this._root,n=null;if(t.right){for(n=t.right;n.left;)n=n.left;return n}let i=this._comparator;for(;e;){let r=i(t.key,e.key);if(r===0)break;r<0?(n=e,e=e.left):e=e.right}return n}prev(t){let e=this._root,n=null;if(t.left!==null){for(n=t.left;n.right;)n=n.right;return n}let i=this._comparator;for(;e;){let r=i(t.key,e.key);if(r===0)break;r<0?e=e.left:(n=e,e=e.right)}return n}clear(){return this._root=null,this._size=0,this}toList(){return i2(this._root)}load(t,e=[],n=!1){let i=t.length,r=this._comparator;if(n&&op(t,e,0,i-1,r),this._root===null)this._root=rp(t,e,0,i),this._size=i;else{let o=r2(this.toList(),n2(t,e),r);i=this._size+i,this._root=sp({head:o},0,i),this._size=i}return this}isEmpty(){return this._root===null}get size(){return this._size}get root(){return this._root}toString(t=e=>String(e.key)){let e=[];return ip(this._root,"",!0,n=>e.push(n),t),e.join("")}update(t,e,n){let i=this._comparator;this._root===null?this._size++:(this._root=or(t,this._root,i),i(t,this._root.key)!==0&&this._size++);let{left:r,right:o}=Kv(t,this._root,i);i(t,e)<0?o=$f(e,n,o,i):r=$f(e,n,r,i),this._root=t2(r,o,i)}split(t){return Kv(t,this._root,this._comparator)}*[Symbol.iterator](){let t=this._root,e=[],n=!1;for(;!n;)t===null?e.length===0?n=!0:(t=e.pop(),yield t,t=t.right):(e.push(t),t=t.left)}};function rp(t,e,n,i){let r=i-n;if(r>0){let o=n+Math.floor(r/2),a=t[o],u=e[o],c=new ns(a,u);return c.left=rp(t,e,n,o),c.right=rp(t,e,o+1,i),c}return null}function n2(t,e){let n=new ns(null,null),i=n;for(let r=0;r<t.length;r++)i=i.next=new ns(t[r],e[r]);return i.next=null,n.next}function i2(t){let e=t,n=[],i=!1,r=new ns(null,null),o=r;for(;!i;)e?(n.push(e),e=e.left):n.length>0?(e=o=o.next=n.pop(),e=e.right):i=!0;return o.next=null,r.next}function sp(t,e,n){let i=n-e;if(i>0){let r=e+Math.floor(i/2),o=sp(t,e,r),a=t.head;return a.left=o,t.head=t.head.next,a.right=sp(t,r+1,n),a}return null}function r2(t,e,n){let i=new ns(null,null),r=i,o=t,a=e;for(;o!==null&&a!==null;)n(o.key,a.key)<0?(r.next=o,o=o.next):(r.next=a,a=a.next),r=r.next;return o===null?a!==null&&(r.next=a):r.next=o,i.next}function op(t,e,n,i,r){if(n>=i)return;let o=t[n+i>>1],a=n-1,u=i+1;for(;;){do a++;while(r(t[a],o)<0);do u--;while(r(t[u],o)>0);if(a>=u)break;let c=t[a];t[a]=t[u],t[u]=c,c=e[a],e[a]=e[u],e[u]=c}op(t,e,n,u,r),op(t,e,u+1,i,r)}const dr=11102230246251565e-32,En=134217729,s2=(3+8*dr)*dr;function Yf(t,e,n,i,r){let o,a,u,c,h=e[0],p=i[0],d=0,m=0;p>h==p>-h?(o=h,h=e[++d]):(o=p,p=i[++m]);let _=0;if(d<t&&m<n)for(p>h==p>-h?(a=h+o,u=o-(a-h),h=e[++d]):(a=p+o,u=o-(a-p),p=i[++m]),o=a,u!==0&&(r[_++]=u);d<t&&m<n;)p>h==p>-h?(a=o+h,c=a-o,u=o-(a-c)+(h-c),h=e[++d]):(a=o+p,c=a-o,u=o-(a-c)+(p-c),p=i[++m]),o=a,u!==0&&(r[_++]=u);for(;d<t;)a=o+h,c=a-o,u=o-(a-c)+(h-c),h=e[++d],o=a,u!==0&&(r[_++]=u);for(;m<n;)a=o+p,c=a-o,u=o-(a-c)+(p-c),p=i[++m],o=a,u!==0&&(r[_++]=u);return(o!==0||_===0)&&(r[_++]=o),_}function o2(t,e){let n=e[0];for(let i=1;i<t;i++)n+=e[i];return n}function kl(t){return new Float64Array(t)}const a2=(3+16*dr)*dr,l2=(2+12*dr)*dr,u2=(9+64*dr)*dr*dr,_o=kl(4),Qv=kl(8),Jv=kl(12),e0=kl(16),Ln=kl(4);function c2(t,e,n,i,r,o,a){let u,c,h,p,d,m,_,x,S,y,g,w,M,T,I,N,P,F;const K=t-r,A=n-r,U=e-o,le=i-o;T=K*le,m=En*K,_=m-(m-K),x=K-_,m=En*le,S=m-(m-le),y=le-S,I=x*y-(T-_*S-x*S-_*y),N=U*A,m=En*U,_=m-(m-U),x=U-_,m=En*A,S=m-(m-A),y=A-S,P=x*y-(N-_*S-x*S-_*y),g=I-P,d=I-g,_o[0]=I-(g+d)+(d-P),w=T+g,d=w-T,M=T-(w-d)+(g-d),g=M-N,d=M-g,_o[1]=M-(g+d)+(d-N),F=w+g,d=F-w,_o[2]=w-(F-d)+(g-d),_o[3]=F;let ue=o2(4,_o),z=l2*a;if(ue>=z||-ue>=z||(d=t-K,u=t-(K+d)+(d-r),d=n-A,h=n-(A+d)+(d-r),d=e-U,c=e-(U+d)+(d-o),d=i-le,p=i-(le+d)+(d-o),u===0&&c===0&&h===0&&p===0)||(z=u2*a+s2*Math.abs(ue),ue+=K*p+le*u-(U*h+A*c),ue>=z||-ue>=z))return ue;T=u*le,m=En*u,_=m-(m-u),x=u-_,m=En*le,S=m-(m-le),y=le-S,I=x*y-(T-_*S-x*S-_*y),N=c*A,m=En*c,_=m-(m-c),x=c-_,m=En*A,S=m-(m-A),y=A-S,P=x*y-(N-_*S-x*S-_*y),g=I-P,d=I-g,Ln[0]=I-(g+d)+(d-P),w=T+g,d=w-T,M=T-(w-d)+(g-d),g=M-N,d=M-g,Ln[1]=M-(g+d)+(d-N),F=w+g,d=F-w,Ln[2]=w-(F-d)+(g-d),Ln[3]=F;const J=Yf(4,_o,4,Ln,Qv);T=K*p,m=En*K,_=m-(m-K),x=K-_,m=En*p,S=m-(m-p),y=p-S,I=x*y-(T-_*S-x*S-_*y),N=U*h,m=En*U,_=m-(m-U),x=U-_,m=En*h,S=m-(m-h),y=h-S,P=x*y-(N-_*S-x*S-_*y),g=I-P,d=I-g,Ln[0]=I-(g+d)+(d-P),w=T+g,d=w-T,M=T-(w-d)+(g-d),g=M-N,d=M-g,Ln[1]=M-(g+d)+(d-N),F=w+g,d=F-w,Ln[2]=w-(F-d)+(g-d),Ln[3]=F;const Z=Yf(J,Qv,4,Ln,Jv);T=u*p,m=En*u,_=m-(m-u),x=u-_,m=En*p,S=m-(m-p),y=p-S,I=x*y-(T-_*S-x*S-_*y),N=c*h,m=En*c,_=m-(m-c),x=c-_,m=En*h,S=m-(m-h),y=h-S,P=x*y-(N-_*S-x*S-_*y),g=I-P,d=I-g,Ln[0]=I-(g+d)+(d-P),w=T+g,d=w-T,M=T-(w-d)+(g-d),g=M-N,d=M-g,Ln[1]=M-(g+d)+(d-N),F=w+g,d=F-w,Ln[2]=w-(F-d)+(g-d),Ln[3]=F;const se=Yf(Z,Jv,4,Ln,e0);return e0[se-1]}function h2(t,e,n,i,r,o){const a=(e-o)*(n-r),u=(t-r)*(i-o),c=a-u,h=Math.abs(a+u);return Math.abs(c)>=a2*h?c:-c2(t,e,n,i,r,o,h)}var gS={};const za=(t,e)=>t.ll.x<=e.x&&e.x<=t.ur.x&&t.ll.y<=e.y&&e.y<=t.ur.y,ap=(t,e)=>{if(e.ur.x<t.ll.x||t.ur.x<e.ll.x||e.ur.y<t.ll.y||t.ur.y<e.ll.y)return null;const n=t.ll.x<e.ll.x?e.ll.x:t.ll.x,i=t.ur.x<e.ur.x?t.ur.x:e.ur.x,r=t.ll.y<e.ll.y?e.ll.y:t.ll.y,o=t.ur.y<e.ur.y?t.ur.y:e.ur.y;return{ll:{x:n,y:r},ur:{x:i,y:o}}};let zr=Number.EPSILON;zr===void 0&&(zr=Math.pow(2,-52));const f2=zr*zr,t0=(t,e)=>{if(-zr<t&&t<zr&&-zr<e&&e<zr)return 0;const n=t-e;return n*n<f2*t*e?0:t<e?-1:1};class d2{constructor(){this.reset()}reset(){this.xRounder=new n0,this.yRounder=new n0}round(e,n){return{x:this.xRounder.round(e),y:this.yRounder.round(n)}}}class n0{constructor(){this.tree=new xm,this.round(0)}round(e){const n=this.tree.add(e),i=this.tree.prev(n);if(i!==null&&t0(n.key,i.key)===0)return this.tree.remove(e),i.key;const r=this.tree.next(n);return r!==null&&t0(n.key,r.key)===0?(this.tree.remove(e),r.key):e}}const Al=new d2,rc=(t,e)=>t.x*e.y-t.y*e.x,_S=(t,e)=>t.x*e.x+t.y*e.y,i0=(t,e,n)=>{const i=h2(t.x,t.y,e.x,e.y,n.x,n.y);return i>0?-1:i<0?1:0},Hc=t=>Math.sqrt(_S(t,t)),p2=(t,e,n)=>{const i={x:e.x-t.x,y:e.y-t.y},r={x:n.x-t.x,y:n.y-t.y};return rc(r,i)/Hc(r)/Hc(i)},m2=(t,e,n)=>{const i={x:e.x-t.x,y:e.y-t.y},r={x:n.x-t.x,y:n.y-t.y};return _S(r,i)/Hc(r)/Hc(i)},r0=(t,e,n)=>e.y===0?null:{x:t.x+e.x/e.y*(n-t.y),y:n},s0=(t,e,n)=>e.x===0?null:{x:n,y:t.y+e.y/e.x*(n-t.x)},g2=(t,e,n,i)=>{if(e.x===0)return s0(n,i,t.x);if(i.x===0)return s0(t,e,n.x);if(e.y===0)return r0(n,i,t.y);if(i.y===0)return r0(t,e,n.y);const r=rc(e,i);if(r==0)return null;const o={x:n.x-t.x,y:n.y-t.y},a=rc(o,e)/r,u=rc(o,i)/r,c=t.x+u*e.x,h=n.x+a*i.x,p=t.y+u*e.y,d=n.y+a*i.y,m=(c+h)/2,_=(p+d)/2;return{x:m,y:_}};class hi{static compare(e,n){const i=hi.comparePoints(e.point,n.point);return i!==0?i:(e.point!==n.point&&e.link(n),e.isLeft!==n.isLeft?e.isLeft?1:-1:Kr.compare(e.segment,n.segment))}static comparePoints(e,n){return e.x<n.x?-1:e.x>n.x?1:e.y<n.y?-1:e.y>n.y?1:0}constructor(e,n){e.events===void 0?e.events=[this]:e.events.push(this),this.point=e,this.isLeft=n}link(e){if(e.point===this.point)throw new Error("Tried to link already linked events");const n=e.point.events;for(let i=0,r=n.length;i<r;i++){const o=n[i];this.point.events.push(o),o.point=this.point}this.checkForConsuming()}checkForConsuming(){const e=this.point.events.length;for(let n=0;n<e;n++){const i=this.point.events[n];if(i.segment.consumedBy===void 0)for(let r=n+1;r<e;r++){const o=this.point.events[r];o.consumedBy===void 0&&i.otherSE.point.events===o.otherSE.point.events&&i.segment.consume(o.segment)}}}getAvailableLinkedEvents(){const e=[];for(let n=0,i=this.point.events.length;n<i;n++){const r=this.point.events[n];r!==this&&!r.segment.ringOut&&r.segment.isInResult()&&e.push(r)}return e}getLeftmostComparator(e){const n=new Map,i=r=>{const o=r.otherSE;n.set(r,{sine:p2(this.point,e.point,o.point),cosine:m2(this.point,e.point,o.point)})};return(r,o)=>{n.has(r)||i(r),n.has(o)||i(o);const{sine:a,cosine:u}=n.get(r),{sine:c,cosine:h}=n.get(o);return a>=0&&c>=0?u<h?1:u>h?-1:0:a<0&&c<0?u<h?-1:u>h?1:0:c<a?-1:c>a?1:0}}}let _2=0;class Kr{static compare(e,n){const i=e.leftSE.point.x,r=n.leftSE.point.x,o=e.rightSE.point.x,a=n.rightSE.point.x;if(a<i)return 1;if(o<r)return-1;const u=e.leftSE.point.y,c=n.leftSE.point.y,h=e.rightSE.point.y,p=n.rightSE.point.y;if(i<r){if(c<u&&c<h)return 1;if(c>u&&c>h)return-1;const d=e.comparePoint(n.leftSE.point);if(d<0)return 1;if(d>0)return-1;const m=n.comparePoint(e.rightSE.point);return m!==0?m:-1}if(i>r){if(u<c&&u<p)return-1;if(u>c&&u>p)return 1;const d=n.comparePoint(e.leftSE.point);if(d!==0)return d;const m=e.comparePoint(n.rightSE.point);return m<0?1:m>0?-1:1}if(u<c)return-1;if(u>c)return 1;if(o<a){const d=n.comparePoint(e.rightSE.point);if(d!==0)return d}if(o>a){const d=e.comparePoint(n.rightSE.point);if(d<0)return 1;if(d>0)return-1}if(o!==a){const d=h-u,m=o-i,_=p-c,x=a-r;if(d>m&&_<x)return 1;if(d<m&&_>x)return-1}return o>a?1:o<a||h<p?-1:h>p?1:e.id<n.id?-1:e.id>n.id?1:0}constructor(e,n,i,r){this.id=++_2,this.leftSE=e,e.segment=this,e.otherSE=n,this.rightSE=n,n.segment=this,n.otherSE=e,this.rings=i,this.windings=r}static fromRing(e,n,i){let r,o,a;const u=hi.comparePoints(e,n);if(u<0)r=e,o=n,a=1;else if(u>0)r=n,o=e,a=-1;else throw new Error(`Tried to create degenerate segment at [${e.x}, ${e.y}]`);const c=new hi(r,!0),h=new hi(o,!1);return new Kr(c,h,[i],[a])}replaceRightSE(e){this.rightSE=e,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){const e=this.leftSE.point.y,n=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:e<n?e:n},ur:{x:this.rightSE.point.x,y:e>n?e:n}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(e){return e.x===this.leftSE.point.x&&e.y===this.leftSE.point.y||e.x===this.rightSE.point.x&&e.y===this.rightSE.point.y}comparePoint(e){if(this.isAnEndpoint(e))return 0;const n=this.leftSE.point,i=this.rightSE.point,r=this.vector();if(n.x===i.x)return e.x===n.x?0:e.x<n.x?1:-1;const o=(e.y-n.y)/r.y,a=n.x+o*r.x;if(e.x===a)return 0;const u=(e.x-n.x)/r.x,c=n.y+u*r.y;return e.y===c?0:e.y<c?-1:1}getIntersection(e){const n=this.bbox(),i=e.bbox(),r=ap(n,i);if(r===null)return null;const o=this.leftSE.point,a=this.rightSE.point,u=e.leftSE.point,c=e.rightSE.point,h=za(n,u)&&this.comparePoint(u)===0,p=za(i,o)&&e.comparePoint(o)===0,d=za(n,c)&&this.comparePoint(c)===0,m=za(i,a)&&e.comparePoint(a)===0;if(p&&h)return m&&!d?a:!m&&d?c:null;if(p)return d&&o.x===c.x&&o.y===c.y?null:o;if(h)return m&&a.x===u.x&&a.y===u.y?null:u;if(m&&d)return null;if(m)return a;if(d)return c;const _=g2(o,this.vector(),u,e.vector());return _===null||!za(r,_)?null:Al.round(_.x,_.y)}split(e){const n=[],i=e.events!==void 0,r=new hi(e,!0),o=new hi(e,!1),a=this.rightSE;this.replaceRightSE(o),n.push(o),n.push(r);const u=new Kr(r,a,this.rings.slice(),this.windings.slice());return hi.comparePoints(u.leftSE.point,u.rightSE.point)>0&&u.swapEvents(),hi.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),i&&(r.checkForConsuming(),o.checkForConsuming()),n}swapEvents(){const e=this.rightSE;this.rightSE=this.leftSE,this.leftSE=e,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let n=0,i=this.windings.length;n<i;n++)this.windings[n]*=-1}consume(e){let n=this,i=e;for(;n.consumedBy;)n=n.consumedBy;for(;i.consumedBy;)i=i.consumedBy;const r=Kr.compare(n,i);if(r!==0){if(r>0){const o=n;n=i,i=o}if(n.prev===i){const o=n;n=i,i=o}for(let o=0,a=i.rings.length;o<a;o++){const u=i.rings[o],c=i.windings[o],h=n.rings.indexOf(u);h===-1?(n.rings.push(u),n.windings.push(c)):n.windings[h]+=c}i.rings=null,i.windings=null,i.consumedBy=n,i.leftSE.consumedBy=n.leftSE,i.rightSE.consumedBy=n.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{const e=this.prev.consumedBy||this.prev;this._beforeState=e.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;const e=this.beforeState();this._afterState={rings:e.rings.slice(0),windings:e.windings.slice(0),multiPolys:[]};const n=this._afterState.rings,i=this._afterState.windings,r=this._afterState.multiPolys;for(let u=0,c=this.rings.length;u<c;u++){const h=this.rings[u],p=this.windings[u],d=n.indexOf(h);d===-1?(n.push(h),i.push(p)):i[d]+=p}const o=[],a=[];for(let u=0,c=n.length;u<c;u++){if(i[u]===0)continue;const h=n[u],p=h.poly;if(a.indexOf(p)===-1)if(h.isExterior)o.push(p);else{a.indexOf(p)===-1&&a.push(p);const d=o.indexOf(h.poly);d!==-1&&o.splice(d,1)}}for(let u=0,c=o.length;u<c;u++){const h=o[u].multiPoly;r.indexOf(h)===-1&&r.push(h)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;const e=this.beforeState().multiPolys,n=this.afterState().multiPolys;switch(Ri.type){case"union":{const i=e.length===0,r=n.length===0;this._isInResult=i!==r;break}case"intersection":{let i,r;e.length<n.length?(i=e.length,r=n.length):(i=n.length,r=e.length),this._isInResult=r===Ri.numMultiPolys&&i<r;break}case"xor":{const i=Math.abs(e.length-n.length);this._isInResult=i%2===1;break}case"difference":{const i=r=>r.length===1&&r[0].isSubject;this._isInResult=i(e)!==i(n);break}default:throw new Error(`Unrecognized operation type found ${Ri.type}`)}return this._isInResult}}class o0{constructor(e,n,i){if(!Array.isArray(e)||e.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=n,this.isExterior=i,this.segments=[],typeof e[0][0]!="number"||typeof e[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");const r=Al.round(e[0][0],e[0][1]);this.bbox={ll:{x:r.x,y:r.y},ur:{x:r.x,y:r.y}};let o=r;for(let a=1,u=e.length;a<u;a++){if(typeof e[a][0]!="number"||typeof e[a][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let c=Al.round(e[a][0],e[a][1]);c.x===o.x&&c.y===o.y||(this.segments.push(Kr.fromRing(o,c,this)),c.x<this.bbox.ll.x&&(this.bbox.ll.x=c.x),c.y<this.bbox.ll.y&&(this.bbox.ll.y=c.y),c.x>this.bbox.ur.x&&(this.bbox.ur.x=c.x),c.y>this.bbox.ur.y&&(this.bbox.ur.y=c.y),o=c)}(r.x!==o.x||r.y!==o.y)&&this.segments.push(Kr.fromRing(o,r,this))}getSweepEvents(){const e=[];for(let n=0,i=this.segments.length;n<i;n++){const r=this.segments[n];e.push(r.leftSE),e.push(r.rightSE)}return e}}class v2{constructor(e,n){if(!Array.isArray(e))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new o0(e[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let i=1,r=e.length;i<r;i++){const o=new o0(e[i],this,!1);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.interiorRings.push(o)}this.multiPoly=n}getSweepEvents(){const e=this.exteriorRing.getSweepEvents();for(let n=0,i=this.interiorRings.length;n<i;n++){const r=this.interiorRings[n].getSweepEvents();for(let o=0,a=r.length;o<a;o++)e.push(r[o])}return e}}class a0{constructor(e,n){if(!Array.isArray(e))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof e[0][0][0]=="number"&&(e=[e])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let i=0,r=e.length;i<r;i++){const o=new v2(e[i],this);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.polys.push(o)}this.isSubject=n}getSweepEvents(){const e=[];for(let n=0,i=this.polys.length;n<i;n++){const r=this.polys[n].getSweepEvents();for(let o=0,a=r.length;o<a;o++)e.push(r[o])}return e}}class Gc{static factory(e){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];if(!o.isInResult()||o.ringOut)continue;let a=null,u=o.leftSE,c=o.rightSE;const h=[u],p=u.point,d=[];for(;a=u,u=c,h.push(u),u.point!==p;)for(;;){const m=u.getAvailableLinkedEvents();if(m.length===0){const S=h[0].point,y=h[h.length-1].point;throw new Error(`Unable to complete output ring starting at [${S.x}, ${S.y}]. Last matching segment found ends at [${y.x}, ${y.y}].`)}if(m.length===1){c=m[0].otherSE;break}let _=null;for(let S=0,y=d.length;S<y;S++)if(d[S].point===u.point){_=S;break}if(_!==null){const S=d.splice(_)[0],y=h.splice(S.index);y.unshift(y[0].otherSE),n.push(new Gc(y.reverse()));continue}d.push({index:h.length,point:u.point});const x=u.getLeftmostComparator(a);c=m.sort(x)[0].otherSE;break}n.push(new Gc(h))}return n}constructor(e){this.events=e;for(let n=0,i=e.length;n<i;n++)e[n].segment.ringOut=this;this.poly=null}getGeom(){let e=this.events[0].point;const n=[e];for(let h=1,p=this.events.length-1;h<p;h++){const d=this.events[h].point,m=this.events[h+1].point;i0(d,e,m)!==0&&(n.push(d),e=d)}if(n.length===1)return null;const i=n[0],r=n[1];i0(i,e,r)===0&&n.shift(),n.push(n[0]);const o=this.isExteriorRing()?1:-1,a=this.isExteriorRing()?0:n.length-1,u=this.isExteriorRing()?n.length:-1,c=[];for(let h=a;h!=u;h+=o)c.push([n[h].x,n[h].y]);return c}isExteriorRing(){if(this._isExteriorRing===void 0){const e=this.enclosingRing();this._isExteriorRing=e?!e.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let e=this.events[0];for(let r=1,o=this.events.length;r<o;r++){const a=this.events[r];hi.compare(e,a)>0&&(e=a)}let n=e.segment.prevInResult(),i=n?n.prevInResult():null;for(;;){if(!n)return null;if(!i)return n.ringOut;if(i.ringOut!==n.ringOut)return i.ringOut.enclosingRing()!==n.ringOut?n.ringOut:n.ringOut.enclosingRing();n=i.prevInResult(),i=n?n.prevInResult():null}}}class l0{constructor(e){this.exteriorRing=e,e.poly=this,this.interiorRings=[]}addInterior(e){this.interiorRings.push(e),e.poly=this}getGeom(){const e=[this.exteriorRing.getGeom()];if(e[0]===null)return null;for(let n=0,i=this.interiorRings.length;n<i;n++){const r=this.interiorRings[n].getGeom();r!==null&&e.push(r)}return e}}class x2{constructor(e){this.rings=e,this.polys=this._composePolys(e)}getGeom(){const e=[];for(let n=0,i=this.polys.length;n<i;n++){const r=this.polys[n].getGeom();r!==null&&e.push(r)}return e}_composePolys(e){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];if(!o.poly)if(o.isExteriorRing())n.push(new l0(o));else{const a=o.enclosingRing();a.poly||n.push(new l0(a)),a.poly.addInterior(o)}}return n}}class y2{constructor(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:Kr.compare;this.queue=e,this.tree=new xm(n),this.segments=[]}process(e){const n=e.segment,i=[];if(e.consumedBy)return e.isLeft?this.queue.remove(e.otherSE):this.tree.remove(n),i;const r=e.isLeft?this.tree.add(n):this.tree.find(n);if(!r)throw new Error(`Unable to find segment #${n.id} [${n.leftSE.point.x}, ${n.leftSE.point.y}] -> [${n.rightSE.point.x}, ${n.rightSE.point.y}] in SweepLine tree.`);let o=r,a=r,u,c;for(;u===void 0;)o=this.tree.prev(o),o===null?u=null:o.key.consumedBy===void 0&&(u=o.key);for(;c===void 0;)a=this.tree.next(a),a===null?c=null:a.key.consumedBy===void 0&&(c=a.key);if(e.isLeft){let h=null;if(u){const d=u.getIntersection(n);if(d!==null&&(n.isAnEndpoint(d)||(h=d),!u.isAnEndpoint(d))){const m=this._splitSafely(u,d);for(let _=0,x=m.length;_<x;_++)i.push(m[_])}}let p=null;if(c){const d=c.getIntersection(n);if(d!==null&&(n.isAnEndpoint(d)||(p=d),!c.isAnEndpoint(d))){const m=this._splitSafely(c,d);for(let _=0,x=m.length;_<x;_++)i.push(m[_])}}if(h!==null||p!==null){let d=null;h===null?d=p:p===null?d=h:d=hi.comparePoints(h,p)<=0?h:p,this.queue.remove(n.rightSE),i.push(n.rightSE);const m=n.split(d);for(let _=0,x=m.length;_<x;_++)i.push(m[_])}i.length>0?(this.tree.remove(n),i.push(e)):(this.segments.push(n),n.prev=u)}else{if(u&&c){const h=u.getIntersection(c);if(h!==null){if(!u.isAnEndpoint(h)){const p=this._splitSafely(u,h);for(let d=0,m=p.length;d<m;d++)i.push(p[d])}if(!c.isAnEndpoint(h)){const p=this._splitSafely(c,h);for(let d=0,m=p.length;d<m;d++)i.push(p[d])}}}this.tree.remove(n)}return i}_splitSafely(e,n){this.tree.remove(e);const i=e.rightSE;this.queue.remove(i);const r=e.split(n);return r.push(i),e.consumedBy===void 0&&this.tree.add(e),r}}const u0=typeof process<"u"&&gS.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,S2=typeof process<"u"&&gS.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class M2{run(e,n,i){Ri.type=e,Al.reset();const r=[new a0(n,!0)];for(let d=0,m=i.length;d<m;d++)r.push(new a0(i[d],!1));if(Ri.numMultiPolys=r.length,Ri.type==="difference"){const d=r[0];let m=1;for(;m<r.length;)ap(r[m].bbox,d.bbox)!==null?m++:r.splice(m,1)}if(Ri.type==="intersection")for(let d=0,m=r.length;d<m;d++){const _=r[d];for(let x=d+1,S=r.length;x<S;x++)if(ap(_.bbox,r[x].bbox)===null)return[]}const o=new xm(hi.compare);for(let d=0,m=r.length;d<m;d++){const _=r[d].getSweepEvents();for(let x=0,S=_.length;x<S;x++)if(o.insert(_[x]),o.size>u0)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}const a=new y2(o);let u=o.size,c=o.pop();for(;c;){const d=c.key;if(o.size===u){const _=d.segment;throw new Error(`Unable to pop() ${d.isLeft?"left":"right"} SweepEvent [${d.point.x}, ${d.point.y}] from segment #${_.id} [${_.leftSE.point.x}, ${_.leftSE.point.y}] -> [${_.rightSE.point.x}, ${_.rightSE.point.y}] from queue.`)}if(o.size>u0)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(a.segments.length>S2)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");const m=a.process(d);for(let _=0,x=m.length;_<x;_++){const S=m[_];S.consumedBy===void 0&&o.insert(S)}u=o.size,c=o.pop()}Al.reset();const h=Gc.factory(a.segments);return new x2(h).getGeom()}}const Ri=new M2,E2=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),i=1;i<e;i++)n[i-1]=arguments[i];return Ri.run("union",t,n)},w2=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),i=1;i<e;i++)n[i-1]=arguments[i];return Ri.run("intersection",t,n)},T2=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),i=1;i<e;i++)n[i-1]=arguments[i];return Ri.run("xor",t,n)},A2=function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),i=1;i<e;i++)n[i-1]=arguments[i];return Ri.run("difference",t,n)};var bl={union:E2,intersection:w2,xor:T2,difference:A2};const c0=6378137,h0=6371e3,b2=["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter","https://overpass.kumi.systems/api/interpreter"],vS=new Set(["footway","pedestrian","steps","path","sidewalk","cycleway","bridleway","corridor","proposed","construction","platform","track","footpath"]);function Gt(t){return Math.round(t*100)/100}function Pi(t){return Math.round(t*1e3)/1e3}function ja(t,e,n,i){const r=(t-n)*Math.PI/180,o=(e-i)*Math.PI/180,a=n*Math.PI/180;return[o*Math.cos(a)*c0,r*c0]}function C2(t,e,n,i){const r=n*Math.PI/180,o=e/h0*(180/Math.PI),a=t/(h0*Math.cos(r))*(180/Math.PI);return[n+o,i+a]}function f0(t){return t<600?"XS":t<1200?"S":t<2500?"M":t<4e3?"L":"XL"}function Vc(t){if(!Array.isArray(t))return[];const e=[];for(const n of t){if(!Array.isArray(n)||n.length<2)continue;const i=Number(n[0]),r=Number(n[1]);if(!Number.isFinite(i)||!Number.isFinite(r))continue;const o=e[e.length-1];(!o||Math.hypot(i-o[0],r-o[1])>1e-5)&&e.push([i,r])}if(e.length>1){const n=e[0],i=e[e.length-1];Math.hypot(n[0]-i[0],n[1]-i[1])<=1e-5&&e.pop()}return e}function ra(t){return t.length<3?null:[...t,[t[0][0],t[0][1]]]}function ln(t){const e=t.length;if(e<3)return 0;let n=0;for(let i=0;i<e;i++){const[r,o]=t[i],[a,u]=t[(i+1)%e];n+=r*u-a*o}return .5*n}function Jt(t,e=!0){const n=Vc(t);if(n.length<3)return[];const i=ln(n);return(e?i<0:i>0)?[...n].reverse():n}function Cl(t){if(!Array.isArray(t)||t.length===0)return 0;const e=Vc(t[0]);if(e.length<3)return 0;let n=Math.abs(ln(e));for(let i=1;i<t.length;i++){const r=Vc(t[i]);r.length>=3&&(n-=Math.abs(ln(r)))}return Math.max(0,n)}function Wc(t){const e=t.length;if(e===0)return[0,0];let n=0,i=0,r=0;for(let o=0;o<e;o++){const[a,u]=t[o],[c,h]=t[(o+1)%e],p=a*h-c*u;n+=p,i+=(a+c)*p,r+=(u+h)*p}if(Math.abs(n)<1e-6){let o=0,a=0;for(const[u,c]of t)o+=u,a+=c;return[o/e,a/e]}return[i/(3*n),r/(3*n)]}function Oo(t){let e=1/0,n=1/0,i=-1/0,r=-1/0;for(const[o,a]of t)o<e&&(e=o),a<n&&(n=a),o>i&&(i=o),a>r&&(r=a);return[e,n,i,r]}function il(t,e,n=0){return!(t[2]+n<e[0]||e[2]+n<t[0]||t[3]+n<e[1]||e[3]+n<t[1])}function Fo(t){var o;if(!Array.isArray(t)||t.length===0)return null;const n=Array.isArray((o=t[0])==null?void 0:o[0])?t:[t],i=Jt(n[0],!0);if(i.length<3||Math.abs(ln(i))<1e-4)return null;const r=[ra(i)];for(let a=1;a<n.length;a++){const u=Jt(n[a],!1);u.length>=3&&Math.abs(ln(u))>=.25&&r.push(ra(u))}return r}function Qr(t){if(!Array.isArray(t))return[];const e=[];for(const n of t){if(!Array.isArray(n)||n.length===0)continue;const i=Jt(n[0],!0);if(i.length<3||Math.abs(ln(i))<1)continue;const r=[ra(i)];for(let o=1;o<n.length;o++){const a=Jt(n[o],!1);a.length>=3&&Math.abs(ln(a))>=.25&&r.push(ra(a))}Cl(r)>=1&&e.push(r)}return e}function sc(t){if(!Array.isArray(t)||t.length===0)return null;let e=t[0],n=Cl(e);for(let i=1;i<t.length;i++){const r=Cl(t[i]);r>n&&(e=t[i],n=r)}return e}function lp(t){var e,n;return Array.isArray((n=(e=t==null?void 0:t[0])==null?void 0:e[0])==null?void 0:n[0])}function up(t){const e=t.filter(n=>Array.isArray(n)&&n.length>0);if(e.length===0)return[];if(e.length===1)return Qr(lp(e[0])?e[0]:[e[0]]);try{const n=bl.union(e[0],...e.slice(1));return Qr(n)}catch{let n=lp(e[0])?e[0]:[e[0]];for(let i=1;i<e.length;i++)try{n=bl.union(n,e[i])}catch{}return Qr(n)}}function cp(t,e){if(!t||t.length===0)return[];const n=lp(t)?t:[t],i=e.filter(r=>Array.isArray(r)&&r.length>0);if(i.length===0)return Qr(n);try{const r=bl.difference(n,...i);return Qr(r)}catch{let r=n;for(const o of i)try{if(r=bl.difference(r,o),!r||r.length===0)return[]}catch{}return Qr(r)}}function Vu(t,e){if(!t||!e||t.length===0||e.length===0)return[];try{const n=bl.intersection(t,e);return Qr(n)}catch{return[]}}function L2(t){const e=Vc(t);if(e.length<3)return e;const n=[...e].sort((a,u)=>a[0]===u[0]?a[1]-u[1]:a[0]-u[0]),i=(a,u,c)=>(u[0]-a[0])*(c[1]-a[1])-(u[1]-a[1])*(c[0]-a[0]),r=[];for(const a of n){for(;r.length>=2&&i(r[r.length-2],r[r.length-1],a)<=0;)r.pop();r.push(a)}const o=[];for(let a=n.length-1;a>=0;a--){const u=n[a];for(;o.length>=2&&i(o[o.length-2],o[o.length-1],u)<=0;)o.pop();o.push(u)}return r.pop(),o.pop(),Jt([...r,...o],!0)}function P2(t,e,n=10){const i=Jt(t,!0),r=i.length;if(r<3||e<=0)return i;const o=[];for(let h=0;h<r;h++){const p=i[h],d=i[(h+1)%r],m=d[0]-p[0],_=d[1]-p[1],x=Math.hypot(m,_);if(x<1e-6)continue;const S=_/x,y=-m/x;o.push({ax:p[0]+S*e,ay:p[1]+y*e,dx:m/x,dy:_/x,nx:S,ny:y,origB:d})}const a=o.length;if(a<3)return i;const u=[],c=Math.max(e,n*e);for(let h=0;h<a;h++){const p=o[h],d=o[(h+1)%a],m=p.dx*d.dy-p.dy*d.dx;if(Math.abs(m)<1e-6){u.push([p.origB[0]+p.nx*e,p.origB[1]+p.ny*e]);continue}const _=d.ax-p.ax,x=d.ay-p.ay,S=(_*d.dy-x*d.dx)/m,y=p.ax+S*p.dx,g=p.ay+S*p.dy,w=y-p.origB[0],M=g-p.origB[1];Math.hypot(w,M)>c?(u.push([p.origB[0]+p.nx*e,p.origB[1]+p.ny*e]),u.push([p.origB[0]+d.nx*e,p.origB[1]+d.ny*e])):u.push([y,g])}return Jt(u,!0)}function R2(t,e,n,i=6){const r=e[0]-t[0],o=e[1]-t[1],a=Math.hypot(r,o),u=[];if(a<1e-4){const h=Math.max(8,i*2);for(let p=0;p<h;p++){const d=p/h*Math.PI*2;u.push([t[0]+n*Math.cos(d),t[1]+n*Math.sin(d)])}}else{const h=Math.atan2(o,r);for(let p=0;p<=i;p++){const d=h-Math.PI/2+p/i*Math.PI;u.push([e[0]+n*Math.cos(d),e[1]+n*Math.sin(d)])}for(let p=0;p<=i;p++){const d=h+Math.PI/2+p/i*Math.PI;u.push([t[0]+n*Math.cos(d),t[1]+n*Math.sin(d)])}}const c=Jt(u,!0);return c.length<3?null:[ra(c)]}function xS(t,e,n=null){const i=[];if(!Array.isArray(t)||t.length<2||e<=0)return i;for(let r=0;r<t.length-1;r++){const o=t[r],a=t[r+1];if(n){const c=Math.min(o[0],a[0])-e,h=Math.min(o[1],a[1])-e,p=Math.max(o[0],a[0])+e,d=Math.max(o[1],a[1])+e;if(!il([c,h,p,d],n))continue}const u=R2(o,a,e,5);u&&i.push(u)}return i}function d0(t,e){const n=new AbortController;let i=!1;const r=()=>n.abort((t==null?void 0:t.reason)||new DOMException("Aborted","AbortError"));t&&(t.aborted?n.abort(t.reason||new DOMException("Aborted","AbortError")):t.addEventListener("abort",r,{once:!0}));const o=setTimeout(()=>{i=!0,n.abort(new Error("Overpass mirror timeout"))},e);return{signal:n.signal,wasTimedOut:()=>i,cleanup:()=>{clearTimeout(o),t&&t.removeEventListener("abort",r)},abort:()=>n.abort()}}function p0(t){return!t||!Array.isArray(t.elements)||t.elements.length===0?!1:t.elements.some(e=>{var n,i;return(e.type==="way"||e.type==="relation")&&(((n=e.tags)==null?void 0:n.building)||((i=e.tags)==null?void 0:i.highway))})}async function I2(t,e,n){const i=.001976284584980237,r=220/(111320*Math.max(.1,Math.cos(t*Math.PI/180))),o=(t-i).toFixed(6),a=(t+i).toFixed(6),u=(e-r).toFixed(6),c=(e+r).toFixed(6),h=`https://api.openstreetmap.org/api/0.6/map.json?bbox=${u},${o},${c},${a}`,p=`
    [out:json][timeout:12];
    (
      way["building"](${o},${u},${a},${c});
      way["highway"](${o},${u},${a},${c});
    );
    out tags geom qt;
  `,d=new URLSearchParams({data:p}).toString(),m=d0(n,1e4);try{const g=await fetch(h,{method:"GET",signal:m.signal});if(g.ok){const w=await g.json();if(p0(w))return w}}catch(g){if(n!=null&&n.aborted||g.name==="AbortError")throw new DOMException("Aborted","AbortError")}finally{m.cleanup()}const _=[],x=g=>{_.forEach((w,M)=>{M!==g&&w.abort()})},y=b2.map(g=>({name:g,run:w=>fetch(g,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:d,signal:w})})).map((g,w)=>{const M=d0(n,15e3);return _[w]=M,(async()=>{try{const T=await g.run(M.signal);if(!T.ok)throw new Error(`HTTP ${T.status} from ${g.name}`);const I=await T.json();if(!p0(I))throw new Error(`No OSM buildings or roads returned from ${g.name}`);return x(w),I}finally{M.cleanup()}})()});try{return await Promise.any(y)}catch{throw n!=null&&n.aborted?new DOMException("Aborted","AbortError"):new Error("Could not reach OpenStreetMap APIs or no mapped features found at this location.")}}function N2(t){if(t==null)return null;const e=String(t).trim().toLowerCase().replace(",","."),n=e.match(/^([0-9]+(?:\.[0-9]+)?)\s*(?:m|meter|meters)?$/);if(n){const r=parseFloat(n[1]);return Number.isFinite(r)&&r>0?r:null}const i=parseFloat(e);return Number.isFinite(i)&&i>0?i:null}function m0(t){const e=[],n=[];for(const r of t)!Array.isArray(r)||r.length<2||(r.length>=4&&r[0]===r[r.length-1]?e.push(r.slice(0,-1)):n.push([...r]));let i=!0;for(;i&&n.length>0;){i=!1;for(let r=0;r<n.length;r++){const o=n[r];if(o){for(let a=r+1;a<n.length;a++){const u=n[a];if(!u)continue;const c=o[0],h=o[o.length-1],p=u[0],d=u[u.length-1];let m=null;if(h===p?m=[...o,...u.slice(1)]:h===d?m=[...o,...u.slice(0,-1).reverse()]:c===d?m=[...u,...o.slice(1)]:c===p&&(m=[...u.slice().reverse(),...o.slice(1)]),m){n.splice(a,1),m.length>=4&&m[0]===m[m.length-1]?(n.splice(r,1),e.push(m.slice(0,-1))):n[r]=m,i=!0;break}}if(i)break}}}return e}function g0(t,e){let n=e;const i=N2(t.height);if(i!==null)n=i;else if(t["building:levels"]!=null){const r=parseFloat(String(t["building:levels"]).replace(",","."));Number.isFinite(r)&&r>0&&(n=r*3.5)}return n}function D2(t,e,n,i=18){const r=Array.isArray(t==null?void 0:t.elements)?t.elements:[],o=new Map,a=new Map;for(const h of r)h.type==="node"&&h.id!=null&&Number.isFinite(h.lat)&&Number.isFinite(h.lon)?o.set(h.id,[h.lat,h.lon]):h.type==="way"&&h.id!=null&&a.set(h.id,h);const u=[],c=[];for(const h of r)if(h.type==="way"){const p=h.tags||{},d=Array.isArray(h.geometry)?h.geometry:[],m=Array.isArray(h.nodes)?h.nodes:[],_=[];if(d.length>=2)for(const x of d)Number.isFinite(x.lat)&&Number.isFinite(x.lon)&&_.push(ja(x.lat,x.lon,e,n));else if(m.length>=2)for(const x of m){const S=o.get(x);S&&_.push(ja(S[0],S[1],e,n))}if("building"in p&&p.building!=="no"){const x=Jt(_,!0);if(x.length<3)continue;const S=Math.abs(ln(x));if(S<=15)continue;const y=g0(p,i),g=Wc(x);u.push({id:`bldg_${h.id}`,vertices:x,holes:[],area:S,centroid:g,height:y,height_m:y,tags:p})}else if("highway"in p){if(_.length<2)continue;const x=String(p.highway||"road").toLowerCase();let S=6;x==="primary"||x==="trunk"||x==="motorway"?S=10:x==="secondary"||x==="tertiary"?S=8:(x==="residential"||x==="unclassified"||x==="service")&&(S=5),c.push({highway_type:x,width_m:S,polyline_2d:_})}}else if(h.type==="relation"){const p=h.tags||{};if(!("building"in p)||p.building==="no")continue;const d=Array.isArray(h.members)?h.members:[],m=[],_=[];for(const M of d){if(M.type!=="way")continue;const T=a.get(M.ref);!T||!Array.isArray(T.nodes)||(M.role==="inner"?_.push(T.nodes):m.push(T.nodes))}const x=m0(m);if(x.length===0)continue;const S=[];for(const M of m0(_)){const T=[];for(const N of M){const P=o.get(N);P&&T.push(ja(P[0],P[1],e,n))}const I=Jt(T,!1);I.length>=3&&Math.abs(ln(I))>=4&&S.push(I)}let y=null,g=0;for(const M of x){const T=[];for(const P of M){const F=o.get(P);F&&T.push(ja(F[0],F[1],e,n))}const I=Jt(T,!0);if(I.length<3)continue;const N=Math.abs(ln(I));N>g&&(g=N,y=I)}if(!y||g<=15)continue;const w=g0(p,i);u.push({id:`rel_${h.id}`,vertices:y,holes:S,area:g,centroid:Wc(y),height:w,height_m:w,tags:p})}return{bldgs:u,roads:c}}function U2(t,e,n,i=null,r=2,o=3){if(Array.isArray(i)&&i.length>=3){const a=Jt(i,!0);if(a.length>=3&&Math.abs(ln(a))>1)return a.map(([u,c])=>[Gt(u),Gt(c)])}try{const a=Jt(t,!0),u=Fo(a);if(!u)return t;const c=L2(a),h=P2(c,Number(o)||0,10);let p=[ra(h)];p=Qr([p]);const d=Oo(h),m=[];for(const y of n){const g=String(y.highway_type||"road").toLowerCase();if(vS.has(g))continue;const w=y.polyline_2d||[],T=Number(y.width_m||6)/2+(Number(r)||0);if(w.length>=2&&T>0){const I=xS(w,T,d);I.length>0&&m.push(...I)}}if(m.length>0){const y=up(m);if(y.length>0){const g=cp(p,y);g.length>0&&(p=g)}}const _=[];for(const y of e){const g=y.vertices_2d||y.vertices||[];if(g.length<3)continue;const w=Oo(g);if(!il(d,w,1))continue;const M=Fo(g);M&&_.push(M)}if(_.length>0){const y=cp(p,_);y.length>0&&(p=y)}const x=up([...p,u]),S=sc(x);if(S&&S[0]){const y=Jt(S[0],!0);if(y.length>=3)return y.map(([g,w])=>[Gt(g),Gt(w)])}}catch(a){console.warn("[ClientGenerator] Smart parcel fallback to building footprint:",a)}return t}function qf(t,e){if(!Array.isArray(t)||t.length===0)return null;const n=Jt(t[0],!0);if(n.length<3||Math.abs(ln(n))<.2)return null;const i=[];for(let _=1;_<t.length;_++){const x=Jt(t[_],!1);x.length>=3&&Math.abs(ln(x))>=.2&&i.push(x)}const r=[n,...i],o=[],a=[];for(const _ of r){o.push(a.length);for(const[x,S]of _)a.push([x,S])}const u=n.map(([_,x])=>new gt(_,x)),c=i.map(_=>_.map(([x,S])=>new gt(x,S)));let h;try{h=pm.triangulateShape(u,c)}catch{return null}if(!Array.isArray(h)||h.length===0)return null;const p=a.length,d=[];for(const[_,x]of a)d.push([Pi(_),Pi(x),0]);for(const[_,x]of a)d.push([Pi(_),Pi(x),Pi(e)]);const m=[];for(const _ of h){let[x,S,y]=_;if(x<0||S<0||y<0||x>=p||S>=p||y>=p)continue;const g=a[x],w=a[S],M=a[y];if((w[0]-g[0])*(M[1]-g[1])-(w[1]-g[1])*(M[0]-g[0])<0){const I=S;S=y,y=I}m.push([x,y,S]),m.push([p+x,p+S,p+y])}for(let _=0;_<r.length;_++){const x=o[_],S=r[_].length;for(let y=0;y<S;y++){const g=(y+1)%S,w=x+y,M=x+g,T=p+w,I=p+M;m.push([w,M,I]),m.push([w,I,T])}}return m.length===0?null:{vertices:d,faces:m}}function O2(t,e){const n=t||{},i=String(n.building||"yes").toLowerCase(),r=String(n.amenity||"").toLowerCase(),o=String(n.shop||"").toLowerCase(),a=String(n.office||"").toLowerCase(),u=String(n["building:use"]||"").toLowerCase();return r==="school"||r==="university"||r==="college"||r==="kindergarten"?"Educational Institution":r==="hospital"||r==="clinic"||r==="doctors"?"Healthcare Facility":r==="place_of_worship"||r==="church"||r==="temple"||r==="mosque"?"Civic & Cultural":r==="townhall"||r==="police"||r==="courthouse"||r==="fire_station"?"Public & Civic Facility":o||r==="restaurant"||r==="cafe"||r==="bank"||r==="fast_food"||r==="bar"?"Commercial / Retail":a||i==="office"||i==="commercial"?"Office / Commercial":i==="apartments"||i==="dormitory"?"Residential Apartments":i==="house"||i==="detached"||i==="semidetached_house"||i==="terrace"||i==="residential"?"Residential Housing":i==="hotel"||i==="hostel"||i==="motel"?"Hospitality / Hotel":i==="industrial"||i==="warehouse"||i==="factory"?"Industrial & Logistics":u&&u!=="yes"&&u!=="true"?u.replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase()):e>=50?"Highrise Commercial / Mixed-Use":e>=25?"Midrise Commercial / Office":"Residential / Mixed-Use"}function F2(t,e,n=100){const i=Math.abs(ln(t));let r=0;const o=[];for(const p of e){const d=Number(p.height??p.height_m??18);o.push(d);const m=Math.max(1,Math.floor(d/3.8)),_=p.vertices_2d||p.vertices||[],x=_.length>=3?Math.abs(ln(_)):0;r+=x*m}const a=Math.PI*n*n,u=a>0?r/a:0,c=o.length?o.reduce((p,d)=>p+d,0)/o.length:0,h=o.length?Math.max(...o):0;return{site_area_m2:Gt(i),building_count:e.length,floor_area_ratio:Gt(u),avg_height_m:Gt(c),max_height_m:Gt(h)}}function k2(t){const e=new URL("./vendor/three/three.module.js",window.location.href).href,n=new URL("./vendor/three/addons/",window.location.href).href,i=JSON.stringify(t).replace(/</g,"\\u003c");return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Urban Context Architectural Diagram</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    background: #ffffff; overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
  }
  #ui-container {
    position: absolute; top: 20px; left: 20px; z-index: 10;
    display: flex; flex-direction: column; gap: 12px;
    pointer-events: none;
  }
  .card { display: none !important; }
  #controls-bar {
    position: absolute; top: 20px; right: 20px; z-index: 10;
    display: flex; gap: 6px; background: rgba(255, 255, 255, 0.95);
    padding: 5px; border-radius: 10px;
    border: 1px solid rgba(226, 232, 240, 0.9);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  }
  .toggle-btn {
    border: none; background: transparent; padding: 8px 14px;
    border-radius: 6px; font-size: 12px; font-weight: 600;
    color: #64748b; cursor: pointer; transition: all 0.2s ease;
  }
  .toggle-btn.active {
    background: #0f172a; color: #ffffff;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.2);
  }
  .toggle-btn:hover:not(.active) {
    background: #f1f5f9; color: #334155;
  }
  #gizmo-container {
    position: absolute; top: 72px; right: 20px; z-index: 10;
    width: 120px; height: 120px;
    pointer-events: auto;
  }
  #tooltip {
    position: absolute; z-index: 20; display: none;
    background: #ffffff;
    border: 1px solid rgba(203, 213, 225, 0.95);
    border-radius: 10px;
    padding: 12px 16px;
    color: #0f172a;
    font-size: 12px; font-weight: 500;
    pointer-events: none;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
    line-height: 1.6;
  }
  canvas { display: block; touch-action: none; }
  @media (max-width: 640px) {
    #controls-bar {
      top: 10px; right: 10px; gap: 4px; padding: 3px; border-radius: 8px;
    }
    .toggle-btn {
      padding: 6px 9px; font-size: 11px;
    }
    #gizmo-container {
      top: 48px; right: 8px; width: 84px; height: 84px;
    }
    #gizmo-container canvas {
      width: 84px !important; height: 84px !important;
    }
    #tooltip {
      display: none !important;
    }
  }
</style>
</head>
<body>

<div id="ui-container">
  <div class="card">
    <h1 id="title-text">Urban Context</h1>
    <div class="subtitle" id="coords-text">Architectural Site Study</div>
    <div class="metrics-grid">
      <div class="metric-item"><span class="metric-label">Site Area</span><span class="metric-val" id="val-area">-</span></div>
      <div class="metric-item"><span class="metric-label">Area Tier</span><span class="metric-val" id="val-tier">-</span></div>
      <div class="metric-item"><span class="metric-label">FAR</span><span class="metric-val" id="val-far">-</span></div>
      <div class="metric-item"><span class="metric-label">Buildings</span><span class="metric-val" id="val-bldgs">-</span></div>
    </div>
  </div>
</div>

<div id="controls-bar">
  <button class="toggle-btn active" id="btn-ortho">Axonometric</button>
  <button class="toggle-btn" id="btn-persp">Perspective</button>
</div>

<div id="gizmo-container"></div>
<div id="tooltip"></div>

<script type="importmap">
{
  "imports": {
    "three": "${e}",
    "three/addons/": "${n}"
  }
}
<\/script>

<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const DATA = ${i};

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);

const aspect = window.innerWidth / window.innerHeight;
const R = DATA.radius;

const orthoSize = R * 1.45;
const cameraOrtho = new THREE.OrthographicCamera(
  -orthoSize * aspect, orthoSize * aspect,
  orthoSize, -orthoSize,
  1, 3000
);
const camDist = R * 2.8;
cameraOrtho.position.set(camDist * 0.7, camDist * 0.65, camDist * 0.7);

const cameraPersp = new THREE.PerspectiveCamera(38, aspect, 1, 3000);
cameraPersp.position.set(camDist * 0.7, camDist * 0.65, camDist * 0.7);

let activeCamera = cameraOrtho;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(activeCamera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.18;
controls.maxPolarAngle = Math.PI / 2.0;
controls.target.set(0, DATA.maxHeight * 0.08, 0);

const btnPersp = document.getElementById('btn-persp');
const btnOrtho = document.getElementById('btn-ortho');

function saveCurrentViewState() {
  try {
    if (
      !isNaN(activeCamera.position.x) &&
      !isNaN(activeCamera.position.y) &&
      !isNaN(activeCamera.position.z) &&
      (Math.abs(activeCamera.position.x) > 0.001 || Math.abs(activeCamera.position.y) > 0.001 || Math.abs(activeCamera.position.z) > 0.001) &&
      !isNaN(controls.target.x) &&
      !isNaN(controls.target.y) &&
      !isNaN(controls.target.z)
    ) {
      const view = {
        pos: [activeCamera.position.x, activeCamera.position.y, activeCamera.position.z],
        target: [controls.target.x, controls.target.y, controls.target.z],
        zoom: cameraOrtho.zoom,
        isPersp: activeCamera === cameraPersp,
      };
      localStorage.setItem('context_generator_camera_view', JSON.stringify(view));
    }
  } catch (e) {}
}

function setCamera(cameraMode) {
  const prevCam = activeCamera;
  if (cameraMode === 'ortho') {
    activeCamera = cameraOrtho;
    if (btnOrtho) btnOrtho.classList.add('active');
    if (btnPersp) btnPersp.classList.remove('active');
  } else {
    activeCamera = cameraPersp;
    if (btnPersp) btnPersp.classList.add('active');
    if (btnOrtho) btnOrtho.classList.remove('active');
  }
  activeCamera.position.copy(prevCam.position);
  controls.object = activeCamera;
  controls.update();
  saveCurrentViewState();
}

if (btnPersp) btnPersp.addEventListener('click', () => setCamera('persp'));
if (btnOrtho) btnOrtho.addEventListener('click', () => setCamera('ortho'));

try {
  const savedState = localStorage.getItem('context_generator_camera_view');
  if (savedState) {
    const view = JSON.parse(savedState);
    if (
      view &&
      view.pos &&
      Array.isArray(view.pos) &&
      !isNaN(view.pos[0]) &&
      !isNaN(view.pos[1]) &&
      !isNaN(view.pos[2]) &&
      (Math.abs(view.pos[0]) > 0.001 || Math.abs(view.pos[1]) > 0.001 || Math.abs(view.pos[2]) > 0.001) &&
      view.target &&
      Array.isArray(view.target) &&
      !isNaN(view.target[0]) &&
      !isNaN(view.target[1]) &&
      !isNaN(view.target[2])
    ) {
      cameraOrtho.position.set(view.pos[0], view.pos[1], view.pos[2]);
      cameraPersp.position.set(view.pos[0], view.pos[1], view.pos[2]);
      if (view.zoom && !isNaN(view.zoom)) cameraOrtho.zoom = view.zoom;
      cameraOrtho.updateProjectionMatrix();
      cameraPersp.updateProjectionMatrix();
      controls.target.set(view.target[0], view.target[1], view.target[2]);
      setCamera(view.isPersp ? 'persp' : 'ortho');
    } else {
      localStorage.removeItem('context_generator_camera_view');
    }
  }
} catch (e) {
  localStorage.removeItem('context_generator_camera_view');
}

controls.update();
controls.addEventListener('change', saveCurrentViewState);

const sunVector = new THREE.Vector3(130, 220, 90).normalize();

const sunLight = new THREE.DirectionalLight(0xffffff, 1.0);
sunLight.position.set(130, 220, 90);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;

const shadowDim = R * 1.6;
sunLight.shadow.camera.left = -shadowDim;
sunLight.shadow.camera.right = shadowDim;
sunLight.shadow.camera.top = shadowDim;
sunLight.shadow.camera.bottom = -shadowDim;
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 600;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.normalBias = 0.05;
scene.add(sunLight);

const groundGeom = new THREE.PlaneGeometry(R * 2, R * 2);
const groundMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
const ground = new THREE.Mesh(groundGeom, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.05;
scene.add(ground);

const sharedShadowMat = new THREE.ShadowMaterial({
  color: 0x000000,
  opacity: 0.12,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -1.0,
  polygonOffsetUnits: -1.0,
});

const shadowPlane = new THREE.Mesh(groundGeom, sharedShadowMat);
shadowPlane.rotation.x = -Math.PI / 2;
shadowPlane.position.y = 0.05;
shadowPlane.receiveShadow = true;
scene.add(shadowPlane);

const borderPts = [
  new THREE.Vector3(-R, 0.1, R),
  new THREE.Vector3(R, 0.1, R),
  new THREE.Vector3(R, 0.1, -R),
  new THREE.Vector3(-R, 0.1, -R),
  new THREE.Vector3(-R, 0.1, R),
];
const borderGeom = new THREE.BufferGeometry().setFromPoints(borderPts);
scene.add(new THREE.Line(borderGeom, new THREE.LineBasicMaterial({ color: 0xd1d5db, linewidth: 1.2 })));

function createTickLabel(text) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = 128; canvas.height = 64;
  ctx.font = '400 20px Inter, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#000000';
  ctx.fillText(text, 64, 32);
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
  sprite.scale.set(14, 7, 1);
  return sprite;
}

for (let val = -R; val <= R; val += 50) {
  const xFront = createTickLabel(\`\${val}m\`);
  xFront.position.set(val, 0.5, R + 7);
  scene.add(xFront);

  const xBack = createTickLabel(\`\${val}m\`);
  xBack.position.set(val, 0.5, -R - 7);
  scene.add(xBack);

  const zLeft = createTickLabel(\`\${val}m\`);
  zLeft.position.set(-R - 7, 0.5, -val);
  scene.add(zLeft);

  const zRight = createTickLabel(\`\${val}m\`);
  zRight.position.set(R + 7, 0.5, -val);
  scene.add(zRight);
}

function createArchitecturalVolume(verts, faces, colorHex = 0xffffff, opacity = 1.0, isRoad = false) {
  const group = new THREE.Group();
  const numTriangles = faces.length;
  const pos = new Float32Array(numTriangles * 9);
  const colors = new Float32Array(numTriangles * 9);

  const pureWhite = new THREE.Color(colorHex);
  const selfShadowColor = new THREE.Color(0xf0f0f0);
  const sunFacingPositions = [];

  for (let fi = 0; fi < numTriangles; fi++) {
    const f = faces[fi];
    const p0 = new THREE.Vector3(verts[f[0]][0], verts[f[0]][2], -verts[f[0]][1]);
    const p1 = new THREE.Vector3(verts[f[1]][0], verts[f[1]][2], -verts[f[1]][1]);
    const p2 = new THREE.Vector3(verts[f[2]][0], verts[f[2]][2], -verts[f[2]][1]);

    const vA = new THREE.Vector3().subVectors(p1, p0);
    const vB = new THREE.Vector3().subVectors(p2, p0);
    const faceNormal = new THREE.Vector3().crossVectors(vA, vB).normalize();

    const dot = faceNormal.dot(sunVector);
    const isSunFacing = (isRoad || dot > 0.05);
    const c = isSunFacing ? pureWhite : selfShadowColor;

    for (let vi = 0; vi < 3; vi++) {
      const v = verts[f[vi]];
      pos[fi * 9 + vi * 3 + 0] = v[0];
      pos[fi * 9 + vi * 3 + 1] = v[2];
      pos[fi * 9 + vi * 3 + 2] = -v[1];

      colors[fi * 9 + vi * 3 + 0] = c.r;
      colors[fi * 9 + vi * 3 + 1] = c.g;
      colors[fi * 9 + vi * 3 + 2] = c.b;
    }

    if (isSunFacing && !isRoad) {
      for (let vi = 0; vi < 3; vi++) {
        const v = verts[f[vi]];
        sunFacingPositions.push(v[0], v[2], -v[1]);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geom.computeVertexNormals();

  const baseMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: opacity < 1.0,
    opacity: opacity,
    polygonOffset: isRoad,
    polygonOffsetFactor: isRoad ? 2.0 : 0.0,
    polygonOffsetUnits: isRoad ? 2.0 : 0.0,
  });
  const baseMesh = new THREE.Mesh(geom, baseMat);
  group.add(baseMesh);

  if (!isRoad) {
    const casterMat = new THREE.MeshBasicMaterial({ colorWrite: false });
    const casterMesh = new THREE.Mesh(geom, casterMat);
    casterMesh.castShadow = true;
    group.add(casterMesh);

    if (sunFacingPositions.length > 0) {
      const sunGeom = new THREE.BufferGeometry();
      sunGeom.setAttribute('position', new THREE.Float32BufferAttribute(sunFacingPositions, 3));
      sunGeom.computeVertexNormals();

      const buildingShadowOverlay = new THREE.Mesh(sunGeom, sharedShadowMat);
      buildingShadowOverlay.receiveShadow = true;
      group.add(buildingShadowOverlay);
    }
  }

  return { geom, baseMesh, group };
}

const interactiveObjects = [];
for (const b of DATA.buildings) {
  const { geom, baseMesh, group } = createArchitecturalVolume(b.vertices, b.faces, 0xffffff, 0.98, false);
  baseMesh.userData = {
    isBuilding: true,
    area: b.area,
    height: b.height,
    floors: b.floors,
    use: b.use,
  };

  const edges = new THREE.EdgesGeometry(geom, 20);
  const lineMat = new THREE.LineBasicMaterial({ color: new THREE.Color(0x999999), linewidth: 1.2 });
  group.add(new THREE.LineSegments(edges, lineMat));

  scene.add(group);
  interactiveObjects.push(baseMesh);
}

if (DATA.roads) {
  for (const r of DATA.roads) {
    const { group } = createArchitecturalVolume(r.vertices, r.faces, 0xffffff, 1.0, true);
    scene.add(group);
  }
  if (DATA.roadOutlines) {
    for (const outline of DATA.roadOutlines) {
      if (outline.length >= 2) {
        const rPts = outline.map(p => new THREE.Vector3(p[0], 0.04, -p[1]));
        const rGeom = new THREE.BufferGeometry().setFromPoints(rPts);
        const rMat = new THREE.LineBasicMaterial({ color: 0xd1d5db, linewidth: 1.0 });
        scene.add(new THREE.Line(rGeom, rMat));
      }
    }
  }
}

if (DATA.site) {
  const siteGroup = new THREE.Group();
  const geom = new THREE.BufferGeometry();
  const pos = new Float32Array(DATA.site.faces.length * 9);
  for (let fi = 0; fi < DATA.site.faces.length; fi++) {
    const f = DATA.site.faces[fi];
    for (let vi = 0; vi < 3; vi++) {
      const v = DATA.site.vertices[f[vi]];
      pos[fi * 9 + vi * 3 + 0] = v[0];
      pos[fi * 9 + vi * 3 + 1] = v[2];
      pos[fi * 9 + vi * 3 + 2] = -v[1];
    }
  }
  geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geom.computeVertexNormals();

  const baseMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xfca5a5),
    transparent: true, opacity: 0.88,
  });
  const baseMesh = new THREE.Mesh(geom, baseMat);
  baseMesh.castShadow = true;
  baseMesh.userData = {
    isSite: true,
    area: DATA.siteArea,
    tier: DATA.areaTier,
    far: DATA.metrics.far,
    bldgs: DATA.metrics.buildingCount,
    maxHeight: DATA.metrics.maxHeight,
    avgHeight: DATA.metrics.avgHeight,
    maxFloors: DATA.metrics.maxFloors,
    avgFloors: DATA.metrics.avgFloors,
  };
  siteGroup.add(baseMesh);
  interactiveObjects.push(baseMesh);

  if (DATA.sitePerimeter && DATA.sitePerimeter.length >= 3) {
    const outPts = DATA.sitePerimeter.map(p => new THREE.Vector3(p[0], 0.26, -p[1]));
    outPts.push(outPts[0].clone());
    const siteLineGeom = new THREE.BufferGeometry().setFromPoints(outPts);
    const siteLineMat = new THREE.LineBasicMaterial({ color: 0xef4444, linewidth: 2.5 });
    siteGroup.add(new THREE.Line(siteLineGeom, siteLineMat));
  }

  scene.add(siteGroup);
}

document.getElementById('title-text').innerText = DATA.cityName;
document.getElementById('coords-text').innerText = \`Lat: \${DATA.coords.lat?.toFixed(4) || '?'}, Lon: \${DATA.coords.lon?.toFixed(4) || '?'}\`;
document.getElementById('val-area').innerText = \`\${DATA.siteArea} m²\`;
document.getElementById('val-tier').innerText = \`\${DATA.areaTier} Tier\`;
document.getElementById('val-far').innerText = DATA.metrics.far;
document.getElementById('val-bldgs').innerText = DATA.metrics.buildingCount;

let isAnimatingCamera = false;
let animStartTime = 0;
let animStartPos = new THREE.Vector3();
let animEndPos = new THREE.Vector3();
const ANIM_DURATION = 350;

function snapToView(dirX, dirY, dirZ) {
  const target = controls.target.clone();
  animStartPos.copy(activeCamera.position);
  cameraOrtho.up.set(0, 1, 0);
  cameraPersp.up.set(0, 1, 0);

  if (dirY === 1) {
    const dx = animStartPos.x - target.x;
    const dz = animStartPos.z - target.z;
    const dist2d = Math.hypot(dx, dz);
    const angle = dist2d > 0.001 ? Math.atan2(dx, dz) : 0;
    const eps = 0.001 * camDist;
    animEndPos.set(target.x + eps * Math.sin(angle), target.y + camDist, target.z + eps * Math.cos(angle));
  } else if (dirY === -1) {
    const dx = animStartPos.x - target.x;
    const dz = animStartPos.z - target.z;
    const dist2d = Math.hypot(dx, dz);
    const angle = dist2d > 0.001 ? Math.atan2(dx, dz) : 0;
    const eps = 0.001 * camDist;
    animEndPos.set(target.x + eps * Math.sin(angle), target.y - camDist, target.z + eps * Math.cos(angle));
  } else if (dirX === 1) {
    animEndPos.set(target.x + camDist, target.y, target.z);
  } else if (dirX === -1) {
    animEndPos.set(target.x - camDist, target.y, target.z);
  } else if (dirZ === 1) {
    animEndPos.set(target.x, target.y, target.z + camDist);
  } else if (dirZ === -1) {
    animEndPos.set(target.x, target.y, target.z - camDist);
  }

  animStartTime = performance.now();
  isAnimatingCamera = true;
}

const gizmoContainer = document.getElementById('gizmo-container');
const gizmoCanvas = document.createElement('canvas');
gizmoCanvas.width = 240;
gizmoCanvas.height = 240;
gizmoCanvas.style.width = '120px';
gizmoCanvas.style.height = '120px';
gizmoContainer.appendChild(gizmoCanvas);
const gctx = gizmoCanvas.getContext('2d');

const AXES = [
  { label: 'X', dir: [1, 0, 0], color: '#ef4444', isNeg: false },
  { label: 'Y', dir: [0, 0, 1], color: '#22c55e', isNeg: false },
  { label: 'Z', dir: [0, 1, 0], color: '#3b82f6', isNeg: false },
  { label: '-X', dir: [-1, 0, 0], color: '#ef4444', isNeg: true },
  { label: '-Y', dir: [0, 0, -1], color: '#22c55e', isNeg: true },
  { label: '-Z', dir: [0, -1, 0], color: '#3b82f6', isNeg: true },
];

let gizmoRenderNodes = [];

function drawGizmo() {
  gctx.clearRect(0, 0, 240, 240);
  const cx = 120, cy = 120, r = 75;
  const mat = new THREE.Matrix4();
  mat.extractRotation(activeCamera.matrixWorldInverse);

  const projected = AXES.map((axis) => {
    const vec = new THREE.Vector3(...axis.dir).applyMatrix4(mat);
    return {
      ...axis,
      px: cx + vec.x * r,
      py: cy - vec.y * r,
      pz: vec.z,
    };
  });

  projected.sort((a, b) => a.pz - b.pz);
  gizmoRenderNodes = projected;

  for (const node of projected) {
    gctx.beginPath();
    gctx.moveTo(cx, cy);
    gctx.lineTo(node.px, node.py);
    gctx.strokeStyle = node.isNeg ? '#cbd5e1' : node.color;
    gctx.lineWidth = node.isNeg ? 2 : 4;
    gctx.stroke();
  }

  for (const node of projected) {
    gctx.beginPath();
    const radius = node.isNeg ? 10 : 16;
    gctx.arc(node.px, node.py, radius, 0, Math.PI * 2);

    if (node.isNeg) {
      gctx.fillStyle = '#ffffff';
      gctx.fill();
      gctx.strokeStyle = node.color;
      gctx.lineWidth = 3;
      gctx.stroke();
    } else {
      gctx.fillStyle = node.color;
      gctx.fill();
      gctx.font = 'bold 18px Inter, sans-serif';
      gctx.textAlign = 'center';
      gctx.textBaseline = 'middle';
      gctx.fillStyle = '#ffffff';
      gctx.fillText(node.label, node.px, node.py + 1);
    }
  }
}

gizmoCanvas.addEventListener('click', (e) => {
  const rect = gizmoCanvas.getBoundingClientRect();
  const scaleX = rect.width ? gizmoCanvas.width / rect.width : 2;
  const scaleY = rect.height ? gizmoCanvas.height / rect.height : 2;
  const mx = (e.clientX - rect.left) * scaleX;
  const my = (e.clientY - rect.top) * scaleY;

  const clickable = [...gizmoRenderNodes].reverse();
  for (const node of clickable) {
    const dist = Math.hypot(mx - node.px, my - node.py);
    const radius = node.isNeg ? 14 : 20;
    if (dist <= radius) {
      snapToView(node.dir[0], node.dir[1], node.dir[2]);
      break;
    }
  }
});

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const tooltip = document.getElementById('tooltip');
let hoveredObj = null;

renderer.domElement.addEventListener('mousemove', (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, activeCamera);
  const hits = raycaster.intersectObjects(interactiveObjects);

  if (hoveredObj) {
    hoveredObj.material.color.setHex(hoveredObj.userData.isSite ? 0xfca5a5 : 0xffffff);
    hoveredObj = null;
  }

  if (hits.length > 0) {
    const obj = hits[0].object;
    hoveredObj = obj;

    if (obj.userData.isSite) {
      obj.material.color.setHex(0xf87171);
      tooltip.style.display = 'block';
      tooltip.style.left = (e.clientX + 14) + 'px';
      tooltip.style.top = (e.clientY + 14) + 'px';
      tooltip.innerHTML = \`
        <div style="font-weight:700; color:#0f172a; font-size:13px; margin-bottom:6px;">Testing Site Parcel</div>
        <div style="color:#334155; margin-bottom:3px;"><b style="color:#0f172a;">Site Area:</b> \${obj.userData.area} m² (\${obj.userData.tier} Tier)</div>
        <div style="color:#334155; margin-bottom:3px;"><b style="color:#0f172a;">Context Height:</b> \${obj.userData.avgHeight}m | \${obj.userData.maxHeight}m</div>
        <div style="color:#334155;"><b style="color:#0f172a;">Context Storeys:</b> \${obj.userData.avgFloors} | \${obj.userData.maxFloors}</div>
      \`;
    } else if (obj.userData.isBuilding) {
      obj.material.color.setHex(0xe2e8f0);
      tooltip.style.display = 'block';
      tooltip.style.left = (e.clientX + 14) + 'px';
      tooltip.style.top = (e.clientY + 14) + 'px';
      tooltip.innerHTML = \`
        <div style="font-weight:700; color:#0f172a; font-size:13px; margin-bottom:6px;">\${obj.userData.use}</div>
        <div style="color:#334155; margin-bottom:3px;"><b style="color:#0f172a;">Footprint:</b> \${obj.userData.area} m²</div>
        <div style="color:#334155; margin-bottom:3px;"><b style="color:#0f172a;">Height:</b> \${obj.userData.height} m</div>
        <div style="color:#334155;"><b style="color:#0f172a;">Storeys:</b> \${obj.userData.floors}</div>
      \`;
    }
  } else {
    tooltip.style.display = 'none';
  }
});

window.addEventListener('resize', () => {
  const newAspect = window.innerWidth / window.innerHeight;
  cameraPersp.aspect = newAspect;
  cameraPersp.updateProjectionMatrix();

  cameraOrtho.left = -orthoSize * newAspect;
  cameraOrtho.right = orthoSize * newAspect;
  cameraOrtho.top = orthoSize;
  cameraOrtho.bottom = -orthoSize;
  cameraOrtho.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);

  if (isAnimatingCamera) {
    const now = performance.now();
    const progress = Math.min(1.0, (now - animStartTime) / ANIM_DURATION);
    const easeProgress = 1 - Math.pow(1 - progress, 3);

    controls.enabled = false;
    activeCamera.position.lerpVectors(animStartPos, animEndPos, easeProgress);
    activeCamera.lookAt(controls.target);

    if (progress >= 1.0) {
      isAnimatingCamera = false;
      controls.enabled = true;
      controls.update();
    }
  } else {
    controls.update();
  }

  renderer.render(scene, activeCamera);
  drawGizmo();
}
animate();
<\/script>
</body>
</html>`}async function yS(t,{signal:e,onProgress:n}={}){const i=Number(t.lat),r=Number(t.lon);let o=String(t.name||"Custom Location").replace("(Custom)","").replace("(custom)","").replace("(Custom Site)","").trim();o||(o="Custom Location");const a=Number(t.road_setback??2),u=Number(t.building_setback??3),c=Array.isArray(t.custom_polygon)&&t.custom_polygon.length>=3?t.custom_polygon:null;n==null||n("Querying OpenStreetMap...");const h=await I2(i,r,e);if(e!=null&&e.aborted)throw new DOMException("Aborted","AbortError");n==null||n("Processing parcels & road setbacks...");const{bldgs:p,roads:d}=D2(h,i,r,18);if(!p.length&&!c)throw new Error("No building footprints found within 140m of these coordinates. Try switching to Draw Parcel or moving the pin.");let m=0,_=0,x=null,S=null,y=0;if(c){const he=c.map(([Oe,D])=>ja(Oe,D,i,r)),me=Jt(he,!0);if(me.length<3||Math.abs(ln(me))<1)throw new Error("Drawn parcel polygon is too small or invalid.");[m,_]=Wc(me),x=me.map(([Oe,D])=>[Gt(Oe-m),Gt(D-_)]),y=Math.round(Math.abs(ln(x))*100)/100}else S=p.reduce((he,me)=>{const Oe=Math.hypot(me.centroid[0],me.centroid[1]),D=Math.hypot(he.centroid[0],he.centroid[1]);return Oe<D?me:he},p[0]),[m,_]=S.centroid,y=S.area;const g=x?Fo(x):null,w=x?Oo(x):null,M=[],T=[-100,-100,100,100];for(const he of p){if(S&&he.id===S.id)continue;const me=he.vertices.map(([b,Y])=>[Gt(b-m),Gt(Y-_)]),Oe=Oo(me);if(!il(Oe,T,0))continue;const D=Array.isArray(he.holes)?he.holes.map(b=>b.map(([Y,oe])=>[Gt(Y-m),Gt(oe-_)])):[];if(g&&me.length>=3&&il(w,Oe,.5)){const b=Fo([me,...D]);if(b&&Vu(g,b).length>0)continue}M.push({id:he.id,vertices:me,vertices_2d:me,holes:D,area:he.area,height:he.height,height_m:he.height_m,tags:he.tags})}const I=x||S.vertices.map(([he,me])=>[Gt(he-m),Gt(me-_)]),N=d.map(he=>({highway_type:he.highway_type,width_m:he.width_m,polyline_2d:he.polyline_2d.map(([me,Oe])=>[Gt(me-m),Gt(Oe-_)])})),P=U2(I,M,N,x,a,u),F=f0(y),K=Math.floor(Date.now()/1e3),A=`custom_${F.toLowerCase()}_${K}`,U=F2(P,M,100),[le,ue]=C2(m,_,i,r);n==null||n("Extruding 3D geometry & context...");const z=100,J=Jt(P,!0),[Z,se]=J.length>=3?Wc(J):[0,0],O=J.length>=3?Math.round(Math.abs(ln(J))*10)/10:U.site_area_m2,$=f0(O||y),H=J.map(([he,me])=>[he-Z,me-se]),ie=[[[Z-z,se-z],[Z+z,se-z],[Z+z,se+z],[Z-z,se+z],[Z-z,se-z]]],pe=[Z-z,se-z,Z+z,se+z],Ie=Fo(J),W=J.length>=3?Oo(J):null,ae=[],ce=[];for(const he of M){const me=Math.max(4,Number(he.height??he.height_m??18)),Oe=he.vertices_2d||he.vertices||[],D=Array.isArray(he.holes)?he.holes:[];let b=Fo(D.length>0?[Oe,...D]:Oe);if(!b)continue;const Y=Math.round(Cl(b)*10)/10;let oe=[b];if(Ie&&W&&il(Oo(b[0]),W,.5)){const ve=cp(oe,[Ie]);if(ve.length===0)continue;const yt=sc(ve);if(!yt)continue;oe=[yt]}const ge=Vu(oe,ie),de=sc(ge);if(!de)continue;const qe=qf(de,me);if(!qe)continue;const Ze=qe.vertices.map(([ve,yt,tt])=>[Pi(ve-Z),Pi(yt-se),tt]),Ee=Math.max(1,Math.round(me/3.5)),Ae=O2(he.tags,me);ae.push({vertices:Ze,faces:qe.faces,height:Math.round(me*10)/10,area:Y,floors:Ee,use:Ae});const Je=Jt(de[0],!0).map(([ve,yt])=>[Gt(ve-Z),Gt(yt-se)]);ce.push({id:he.id,vertices_2d:Je,height:Math.round(me*10)/10,area:Y,floors:Ee,use:Ae})}let Fe=null;if(Ie){const he=sc(Vu(Ie,ie))||Ie,me=qf(he,.2);me&&(Fe={vertices:me.vertices.map(([Oe,D,b])=>[Pi(Oe-Z),Pi(D-se),b]),faces:me.faces})}const Ne=[];for(const he of N){const me=String(he.highway_type||"").toLowerCase();if(vS.has(me))continue;const Oe=he.polyline_2d||[],D=Number(he.width_m||6);if(Oe.length<2)continue;const b=xS(Oe,D/2,pe);b.length>0&&Ne.push(...b)}const De=[],xe=[];if(Ne.length>0){const he=up(Ne),me=he.length>0?Vu(he,ie):[];for(const Oe of me){if(Cl(Oe)<1)continue;const D=qf(Oe,.01);if(D){De.push({vertices:D.vertices.map(([b,Y,oe])=>[Pi(b-Z),Pi(Y-se),oe]),faces:D.faces});for(const b of Oe)xe.push(b.map(([Y,oe])=>[Gt(Y-Z),Gt(oe-se)]))}}}const ye=ae.map(he=>he.height).filter(he=>Number.isFinite(he)),B=ye.length?ye.reduce((he,me)=>he+me,0)/ye.length:U.avg_height_m,Xe=ye.length?Math.max(...ye):U.max_height_m,Se={buildings:ae,site:Fe,sitePerimeter:H,roads:De,roadOutlines:xe,greenSpaces:[],siteArea:O,areaTier:$,radius:z,maxHeight:Math.round(Xe*10)/10,cityName:o,coords:{lat:Math.round(le*1e6)/1e6,lon:Math.round(ue*1e6)/1e6},debugLayers:{},metrics:{siteArea:O,areaTier:$,far:U.floor_area_ratio,buildingCount:ae.length,maxHeight:Math.round(Xe*10)/10,avgHeight:Math.round(B*10)/10,maxFloors:Math.max(1,Math.round(Xe/3.8)),avgFloors:Math.max(1,Math.round(B/3.8))}};n==null||n("Building interactive 3D WebGL scene...");const Re=k2(Se),Me=new Blob([Re],{type:"text/html;charset=utf-8"}),Be=URL.createObjectURL(Me);return{site_id:A,is_custom:!0,is_client_only:!0,city_code:"custom",city_name:o,lat:Math.round(le*1e6)/1e6,lon:Math.round(ue*1e6)/1e6,area_tier:$,site_area_m2:O,avg_height_m:Math.round(B*10)/10,max_height_m:Math.round(Xe*10)/10,building_count:ae.length,far:U.floor_area_ratio,render_html:Be,scene_data:Se,raw_buildings:ce}}try{Ht&&Ht.Icon&&Ht.Icon.Default&&Ht.Icon.Default.prototype&&(delete Ht.Icon.Default.prototype._getIconUrl,Ht.Icon.Default.mergeOptions({iconRetinaUrl:"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",iconUrl:"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",shadowUrl:"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png"}))}catch(t){console.warn("Leaflet icon config warning:",t)}const z2=()=>{const t=St(xe=>xe.customModalOpen),e=St(xe=>xe.setCustomModalOpen),n=St(xe=>xe.addCustomSite),i=lt.useRef(null),r=lt.useRef(null),o=lt.useRef(null),a=lt.useRef(null),u=lt.useRef(null),c=lt.useRef(null);lt.useRef([]);const[h,p]=lt.useState("marker"),[d,m]=lt.useState([]),[_,x]=lt.useState(null),[S,y]=lt.useState(0),[g,w]=lt.useState(2),[M,T]=lt.useState(3),[I,N]=lt.useState("convex_hull"),P=lt.useRef(h);P.current=h;const F=lt.useRef(d);F.current=d;const K=lt.useRef(_);K.current=_;const[A,U]=lt.useState(""),[le,ue]=lt.useState(48.8566),[z,J]=lt.useState(2.3522),[Z,se]=lt.useState("Paris"),[O,$]=lt.useState(!1),[H,ie]=lt.useState(""),pe=async(xe,ye)=>{ue(xe),J(ye);try{const Xe=await(await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=en&lat=${xe}&lon=${ye}`)).json();if(Xe&&Xe.address){const Se=Xe.address,Re=Se.city||Se.town||Se.village||Se.suburb||Se.municipality||Se.county||Se.state||"Custom Location";se(Re)}}catch{}};lt.useEffect(()=>{if(!t)return;let xe=setTimeout(()=>{if(i.current)try{if(r.current){r.current.invalidateSize(),y(Xe=>Xe+1);return}i.current._leaflet_id&&(i.current._leaflet_id=null);const ye=Ht.map(i.current).setView([le,z],15);Ht.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"&copy; OpenStreetMap",maxZoom:19}).addTo(ye);const B=Ht.marker([le,z],{draggable:!0}).addTo(ye);o.current=B,B.on("dragend",Xe=>{const{lat:Se,lng:Re}=Xe.target.getLatLng();pe(Se,Re)}),ye.on("click",Xe=>{const{lat:Se,lng:Re}=Xe.latlng;if(P.current==="draw")if(K.current!==null)x(null);else{const Me=[...F.current,[Se,Re]];if(m(Me),x(null),Me.length>=1){const Be=Me.reduce((me,Oe)=>me+Oe[0],0)/Me.length,he=Me.reduce((me,Oe)=>me+Oe[1],0)/Me.length;pe(Be,he)}}else B.setLatLng([Se,Re]),pe(Se,Re)}),r.current=ye,y(Xe=>Xe+1)}catch(ye){console.error("Leaflet map init error:",ye)}},100);return()=>{if(clearTimeout(xe),r.current){try{r.current.remove()}catch{}r.current=null}}},[t]);const Ie=xe=>{if(!xe||xe.length<3)return 0;const ye=xe[0][0],B=xe[0][1],Xe=6371e3,Se=xe.map(([Me,Be])=>{const he=(Me-ye)*Math.PI/180;return[(Be-B)*Math.PI/180*Xe*Math.cos(ye*Math.PI/180),he*Xe]});let Re=0;for(let Me=0;Me<Se.length;Me++){const Be=(Me+1)%Se.length;Re+=Se[Me][0]*Se[Be][1],Re-=Se[Be][0]*Se[Me][1]}return Math.round(Math.abs(Re)/2)},W=(xe,ye,B)=>{if(xe.length<2)return 0;let Xe=1/0,Se=0;for(let Re=0;Re<xe.length;Re++){const Me=xe[Re],Be=xe[(Re+1)%xe.length],he=Be[1]-Me[1],me=Be[0]-Me[0],Oe=he*he+me*me;let D=Oe===0?0:((B-Me[1])*he+(ye-Me[0])*me)/Oe;D=Math.max(0,Math.min(1,D));const b=Me[0]+D*me,Y=Me[1]+D*he,oe=(ye-b)**2+(B-Y)**2;oe<Xe&&(Xe=oe,Se=Re)}return Se};if(lt.useEffect(()=>{const xe=r.current;if(!xe)return;if(h==="marker"){o.current&&!xe.hasLayer(o.current)&&o.current.addTo(xe),a.current&&(xe.removeLayer(a.current),a.current=null),u.current&&(xe.removeLayer(u.current),u.current=null);return}if(o.current&&xe.hasLayer(o.current)&&xe.removeLayer(o.current),a.current&&(xe.removeLayer(a.current),a.current=null),u.current&&(xe.removeLayer(u.current),u.current=null),d.length===0)return;const ye=Ht.layerGroup().addTo(xe);a.current=ye;let B=null;if(d.length>=3){const Me=Ht.polygon(d,{color:"#dc2626",weight:3,fillColor:"#ef4444",fillOpacity:.35,interactive:!1});ye.addLayer(Me),B=Ht.polyline([...d,d[0]],{color:"#dc2626",weight:14,opacity:1e-4,interactive:!0}),ye.addLayer(B)}else{const Me=Ht.polyline(d,{color:"#dc2626",weight:3,interactive:!1});ye.addLayer(Me),B=Ht.polyline(d,{color:"#dc2626",weight:14,opacity:1e-4,interactive:!0}),ye.addLayer(B)}B&&B.on("click",Me=>{Ht.DomEvent.stopPropagation(Me);const{lat:Be,lng:he}=Me.latlng,me=F.current;if(me.length>=2){const Oe=W(me,Be,he),D=[...me.slice(0,Oe+1),[Be,he],...me.slice(Oe+1)];m(D),x(Oe+1)}});const Xe=Ht.divIcon({className:"vertex-handle-icon",html:'<div style="width: 9px; height: 9px; background: #ffffff; border: 2px solid #dc2626; border-radius: 50%; cursor: pointer;"></div>',iconSize:[9,9],iconAnchor:[4.5,4.5]}),Se=Ht.divIcon({className:"vertex-handle-icon-selected",html:'<div style="width: 10px; height: 10px; background: #dc2626; border: 2px solid #ffffff; border-radius: 50%; cursor: grab; box-shadow: 0 1px 3px rgba(0,0,0,0.3);"></div>',iconSize:[10,10],iconAnchor:[5,5]}),Re=Ht.layerGroup();d.forEach((Me,Be)=>{const he=_===Be,me=Ht.marker(Me,{icon:he?Se:Xe,draggable:he});me.on("click",Oe=>{Ht.DomEvent.stopPropagation(Oe),x(Be)}),me.on("drag",Oe=>{const{lat:D,lng:b}=Oe.target.getLatLng();if(a.current){const Y=[...F.current];Y[Be]=[D,b],a.current.eachLayer(oe=>{typeof oe.setLatLngs=="function"&&(oe instanceof Ht.Polygon?oe.setLatLngs(Y):oe instanceof Ht.Polyline&&oe.setLatLngs(Y.length>=3?[...Y,Y[0]]:Y))})}}),me.on("dragend",Oe=>{const{lat:D,lng:b}=Oe.target.getLatLng();m(Y=>{const oe=[...Y];return oe[Be]=[D,b],oe})}),Re.addLayer(me)}),Re.addTo(xe),u.current=Re},[d,_,h,t,S]),!t)return null;const ae=Ie(d),ce=async xe=>{if(xe==null||xe.preventDefault(),!!A.trim()){ie("Searching location...");try{const B=await(await fetch(`https://nominatim.openstreetmap.org/search?format=json&accept-language=en&q=${encodeURIComponent(A)}`)).json();if(Array.isArray(B)&&B.length>0){const Xe=B[0],Se=parseFloat(Xe.lat),Re=parseFloat(Xe.lon),Me=Xe.display_name.split(",")[0].trim();ue(Se),J(Re),se(Me),r.current&&(r.current.setView([Se,Re],16),o.current&&o.current.setLatLng([Se,Re])),ie("")}else ie("Location not found. Try another search.")}catch(ye){ye.name!=="AbortError"&&ie("Geocoding error.")}}},Fe=()=>{_!==null&&(m(xe=>xe.filter((ye,B)=>B!==_)),x(null))},Ne=()=>{c.current&&(c.current.abort(),c.current=null),$(!1),ie(""),e(!1)},De=async()=>{c.current&&c.current.abort();const xe=new AbortController;c.current=xe,$(!0),ie("Querying OpenStreetMap...");try{const ye={lat:le,lon:z,name:Z||"Custom Location",road_setback:g,building_setback:M,parcel_type:I};h==="draw"&&d.length>=3&&(ye.custom_polygon=d);const B=await yS(ye,{signal:xe.signal,onProgress:Xe=>ie(Xe)});n(B),$(!1),ie(""),c.current=null,e(!1)}catch(ye){if(ye.name==="AbortError"){console.log("Fetch request cancelled by user");return}console.error(ye),ie(`Error fetching site: ${ye.message||"Failed"}`),$(!1),c.current=null}};return X.jsx("div",{className:"modal-overlay",onClick:Ne,children:X.jsxs("div",{className:"custom-site-modal",onClick:xe=>xe.stopPropagation(),children:[X.jsxs("div",{className:"modal-header",children:[X.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"14px"},children:[X.jsx("h3",{children:"Select Location"}),X.jsxs("div",{className:"mode-toggle-bar",children:[X.jsx("button",{type:"button",className:`mode-toggle-btn ${h==="marker"?"active":""}`,onClick:()=>p("marker"),children:"Point Marker"}),X.jsx("button",{type:"button",className:`mode-toggle-btn ${h==="draw"?"active":""}`,onClick:()=>p("draw"),children:"Draw Parcel"})]})]}),X.jsx("button",{className:"btn-close-modal",onClick:Ne,title:"Close window",children:"×"})]}),X.jsxs("form",{className:"map-search-bar",onSubmit:ce,children:[X.jsx("input",{type:"text",className:"map-search-input",placeholder:"Search any city or address (e.g. Eiffel Tower, Paris / Shibuya, Tokyo)",value:A,onChange:xe=>U(xe.target.value)}),X.jsx("button",{type:"submit",className:"btn-search-map",children:"Search"})]}),X.jsxs("div",{className:`leaflet-map-wrapper ${h==="draw"?"draw-mode-map":""}`,style:{position:"relative"},children:[X.jsx("div",{ref:i,style:{width:"100%",height:"100%"}}),h==="marker"&&X.jsxs("div",{className:"map-draw-toolbar",children:[X.jsxs("div",{className:"setback-input-group",children:[X.jsx("label",{children:"Building Setback (m):"}),X.jsx("input",{type:"number",step:"0.5",min:"0",max:"20",className:"setback-num-input",value:M,onChange:xe=>T(parseFloat(xe.target.value)||0)})]}),X.jsxs("div",{className:"setback-input-group",children:[X.jsx("label",{children:"Road Setback (m):"}),X.jsx("input",{type:"number",step:"0.5",min:"0",max:"20",className:"setback-num-input",value:g,onChange:xe=>w(parseFloat(xe.target.value)||0)})]})]}),h==="draw"&&X.jsxs("div",{className:"map-draw-toolbar",children:[X.jsx("span",{className:"draw-status-text",children:d.length===0?"Click map to place parcel corner points":d.length<3?`${d.length} point(s) placed`:`Plot Area: ${ae.toLocaleString()} m²`}),d.length>0&&X.jsxs(X.Fragment,{children:[_!==null&&X.jsx("button",{type:"button",className:"btn-draw-action btn-delete-point",onClick:Fe,style:{color:"#dc2626",fontWeight:"700"},children:"Delete Point"}),X.jsx("button",{type:"button",className:"btn-draw-action",onClick:()=>{m(xe=>xe.slice(0,-1)),x(null)},children:"Undo"}),X.jsx("button",{type:"button",className:"btn-draw-action",onClick:()=>{m([]),x(null)},children:"Clear"})]})]})]}),X.jsxs("div",{className:"modal-footer",children:[X.jsxs("div",{className:"coords-summary",children:[X.jsxs("div",{children:["Lat: ",le.toFixed(6),", Lon: ",z.toFixed(6)," (",Z,")"]}),H&&!O&&X.jsx("div",{style:{color:"#ef4444",marginTop:"2px",fontWeight:"600",fontSize:"11px"},children:H})]}),X.jsx("button",{className:"btn-fetch-action",onClick:De,disabled:O,children:O?H||"Fetching OSM...":"Generate Context"})]})]})})},B2="https://github.com/guzel-hairdressers/Building-Context-Generator";class H2 extends gp.Component{constructor(e){super(e),this.state={hasError:!1,error:null}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}componentDidCatch(e,n){console.error("App ErrorBoundary caught error:",e,n)}render(){var e;return this.state.hasError?X.jsxs("div",{style:{padding:"20px",color:"#0f172a",fontFamily:"sans-serif"},children:[X.jsx("h2",{children:"Application Error"}),X.jsx("p",{children:(e=this.state.error)==null?void 0:e.toString()}),X.jsx("button",{onClick:()=>{this.setState({hasError:!1}),window.location.reload()},style:{padding:"8px 16px",marginTop:"10px",cursor:"pointer"},children:"Reload App"})]}):this.props.children}}function G2(){const t=St(u=>u.setDataset),e=St(u=>u.selectSiteById),n=St(u=>u.addCustomSite),i=St(u=>u.urlLoadingMessage),r=St(u=>u.setUrlLoadingMessage),o=new URLSearchParams(window.location.search),a=o.get("embed")==="1"||o.get("embed")==="true";return lt.useEffect(()=>{const u=new URLSearchParams(window.location.search),c=u.get("site"),h=parseFloat(u.get("lat")),p=parseFloat(u.get("lon")),d=u.get("name"),m=parseFloat(u.get("road_setback")),_=parseFloat(u.get("building_setback")),x=Number.isFinite(h)&&Number.isFinite(p),S=new AbortController;return Promise.all([fetch("./data/master_urban_dataset.json").then(y=>y.ok?y.json():[]).catch(()=>[]),fetch("./data/custom_sites_dataset.json").then(y=>y.ok?y.json():[]).catch(()=>[])]).then(([y,g])=>{const w=Array.isArray(y)?y:[],M=Array.isArray(g)?g:[];t([...w,...M]),c&&!x&&e(c)}),x&&(r(`Extracting OpenStreetMap context${d?` for ${d}`:""}...`),yS({lat:h,lon:p,name:d||"Custom Site",road_setback:Number.isFinite(m)?m:2,building_setback:Number.isFinite(_)?_:3},{signal:S.signal,onProgress:y=>r(y)}).then(y=>{n(y),r("")}).catch(y=>{y.name!=="AbortError"&&(r(y.message||"Could not extract location from URL"),setTimeout(()=>r(""),4e3))})),()=>S.abort()},[t,e,n,r]),X.jsx(H2,{children:X.jsxs("div",{className:`app-root ${a?"embed-mode":""}`,children:[X.jsx(mT,{}),X.jsx($R,{isEmbed:a}),!a&&X.jsx(YR,{}),!a&&X.jsx(qR,{}),!a&&X.jsx(QR,{}),!a&&X.jsx(z2,{}),i&&X.jsx("div",{className:"url-loading-toast glass-pill-toggle",children:i}),a&&X.jsx("a",{href:B2,target:"_blank",rel:"noopener noreferrer",className:"embed-badge glass-pill-toggle",title:"Powered by Building Context Generator on GitHub",children:"Building Context Generator · GitHub"})]})})}Kf.createRoot(document.getElementById("root")).render(X.jsx(gp.StrictMode,{children:X.jsx(G2,{})}));

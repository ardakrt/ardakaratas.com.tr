(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();function k_(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Th={exports:{}},qo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mv;function GS(){if(mv)return qo;mv=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(r,o,c){var f=null;if(c!==void 0&&(f=""+c),o.key!==void 0&&(f=""+o.key),"key"in o){c={};for(var h in o)h!=="key"&&(c[h]=o[h])}else c=o;return o=c.ref,{$$typeof:s,type:r,key:f,ref:o!==void 0?o:null,props:c}}return qo.Fragment=t,qo.jsx=n,qo.jsxs=n,qo}var gv;function VS(){return gv||(gv=1,Th.exports=GS()),Th.exports}var q=VS(),Ah={exports:{}},me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vv;function kS(){if(vv)return me;vv=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.iterator;function y(F){return F===null||typeof F!="object"?null:(F=x&&F[x]||F["@@iterator"],typeof F=="function"?F:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,S={};function _(F,tt,Et){this.props=F,this.context=tt,this.refs=S,this.updater=Et||E}_.prototype.isReactComponent={},_.prototype.setState=function(F,tt){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,tt,"setState")},_.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function L(){}L.prototype=_.prototype;function C(F,tt,Et){this.props=F,this.context=tt,this.refs=S,this.updater=Et||E}var w=C.prototype=new L;w.constructor=C,b(w,_.prototype),w.isPureReactComponent=!0;var P=Array.isArray;function z(){}var N={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function U(F,tt,Et){var Nt=Et.ref;return{$$typeof:s,type:F,key:tt,ref:Nt!==void 0?Nt:null,props:Et}}function T(F,tt){return U(F.type,tt,F.props)}function B(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function Y(F){var tt={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Et){return tt[Et]})}var et=/\/+/g;function ht(F,tt){return typeof F=="object"&&F!==null&&F.key!=null?Y(""+F.key):tt.toString(36)}function st(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(z,z):(F.status="pending",F.then(function(tt){F.status==="pending"&&(F.status="fulfilled",F.value=tt)},function(tt){F.status==="pending"&&(F.status="rejected",F.reason=tt)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function I(F,tt,Et,Nt,Vt){var at=typeof F;(at==="undefined"||at==="boolean")&&(F=null);var pt=!1;if(F===null)pt=!0;else switch(at){case"bigint":case"string":case"number":pt=!0;break;case"object":switch(F.$$typeof){case s:case t:pt=!0;break;case g:return pt=F._init,I(pt(F._payload),tt,Et,Nt,Vt)}}if(pt)return Vt=Vt(F),pt=Nt===""?"."+ht(F,0):Nt,P(Vt)?(Et="",pt!=null&&(Et=pt.replace(et,"$&/")+"/"),I(Vt,tt,Et,"",function(jt){return jt})):Vt!=null&&(B(Vt)&&(Vt=T(Vt,Et+(Vt.key==null||F&&F.key===Vt.key?"":(""+Vt.key).replace(et,"$&/")+"/")+pt)),tt.push(Vt)),1;pt=0;var Ht=Nt===""?".":Nt+":";if(P(F))for(var Gt=0;Gt<F.length;Gt++)Nt=F[Gt],at=Ht+ht(Nt,Gt),pt+=I(Nt,tt,Et,at,Vt);else if(Gt=y(F),typeof Gt=="function")for(F=Gt.call(F),Gt=0;!(Nt=F.next()).done;)Nt=Nt.value,at=Ht+ht(Nt,Gt++),pt+=I(Nt,tt,Et,at,Vt);else if(at==="object"){if(typeof F.then=="function")return I(st(F),tt,Et,Nt,Vt);throw tt=String(F),Error("Objects are not valid as a React child (found: "+(tt==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":tt)+"). If you meant to render a collection of children, use an array instead.")}return pt}function X(F,tt,Et){if(F==null)return F;var Nt=[],Vt=0;return I(F,Nt,"","",function(at){return tt.call(Et,at,Vt++)}),Nt}function Z(F){if(F._status===-1){var tt=F._result;tt=tt(),tt.then(function(Et){(F._status===0||F._status===-1)&&(F._status=1,F._result=Et)},function(Et){(F._status===0||F._status===-1)&&(F._status=2,F._result=Et)}),F._status===-1&&(F._status=0,F._result=tt)}if(F._status===1)return F._result.default;throw F._result}var ot=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var tt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(tt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)},Rt={map:X,forEach:function(F,tt,Et){X(F,function(){tt.apply(this,arguments)},Et)},count:function(F){var tt=0;return X(F,function(){tt++}),tt},toArray:function(F){return X(F,function(tt){return tt})||[]},only:function(F){if(!B(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return me.Activity=v,me.Children=Rt,me.Component=_,me.Fragment=n,me.Profiler=o,me.PureComponent=C,me.StrictMode=r,me.Suspense=m,me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,me.__COMPILER_RUNTIME={__proto__:null,c:function(F){return N.H.useMemoCache(F)}},me.cache=function(F){return function(){return F.apply(null,arguments)}},me.cacheSignal=function(){return null},me.cloneElement=function(F,tt,Et){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var Nt=b({},F.props),Vt=F.key;if(tt!=null)for(at in tt.key!==void 0&&(Vt=""+tt.key),tt)!V.call(tt,at)||at==="key"||at==="__self"||at==="__source"||at==="ref"&&tt.ref===void 0||(Nt[at]=tt[at]);var at=arguments.length-2;if(at===1)Nt.children=Et;else if(1<at){for(var pt=Array(at),Ht=0;Ht<at;Ht++)pt[Ht]=arguments[Ht+2];Nt.children=pt}return U(F.type,Vt,Nt)},me.createContext=function(F){return F={$$typeof:f,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:c,_context:F},F},me.createElement=function(F,tt,Et){var Nt,Vt={},at=null;if(tt!=null)for(Nt in tt.key!==void 0&&(at=""+tt.key),tt)V.call(tt,Nt)&&Nt!=="key"&&Nt!=="__self"&&Nt!=="__source"&&(Vt[Nt]=tt[Nt]);var pt=arguments.length-2;if(pt===1)Vt.children=Et;else if(1<pt){for(var Ht=Array(pt),Gt=0;Gt<pt;Gt++)Ht[Gt]=arguments[Gt+2];Vt.children=Ht}if(F&&F.defaultProps)for(Nt in pt=F.defaultProps,pt)Vt[Nt]===void 0&&(Vt[Nt]=pt[Nt]);return U(F,at,Vt)},me.createRef=function(){return{current:null}},me.forwardRef=function(F){return{$$typeof:h,render:F}},me.isValidElement=B,me.lazy=function(F){return{$$typeof:g,_payload:{_status:-1,_result:F},_init:Z}},me.memo=function(F,tt){return{$$typeof:p,type:F,compare:tt===void 0?null:tt}},me.startTransition=function(F){var tt=N.T,Et={};N.T=Et;try{var Nt=F(),Vt=N.S;Vt!==null&&Vt(Et,Nt),typeof Nt=="object"&&Nt!==null&&typeof Nt.then=="function"&&Nt.then(z,ot)}catch(at){ot(at)}finally{tt!==null&&Et.types!==null&&(tt.types=Et.types),N.T=tt}},me.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},me.use=function(F){return N.H.use(F)},me.useActionState=function(F,tt,Et){return N.H.useActionState(F,tt,Et)},me.useCallback=function(F,tt){return N.H.useCallback(F,tt)},me.useContext=function(F){return N.H.useContext(F)},me.useDebugValue=function(){},me.useDeferredValue=function(F,tt){return N.H.useDeferredValue(F,tt)},me.useEffect=function(F,tt){return N.H.useEffect(F,tt)},me.useEffectEvent=function(F){return N.H.useEffectEvent(F)},me.useId=function(){return N.H.useId()},me.useImperativeHandle=function(F,tt,Et){return N.H.useImperativeHandle(F,tt,Et)},me.useInsertionEffect=function(F,tt){return N.H.useInsertionEffect(F,tt)},me.useLayoutEffect=function(F,tt){return N.H.useLayoutEffect(F,tt)},me.useMemo=function(F,tt){return N.H.useMemo(F,tt)},me.useOptimistic=function(F,tt){return N.H.useOptimistic(F,tt)},me.useReducer=function(F,tt,Et){return N.H.useReducer(F,tt,Et)},me.useRef=function(F){return N.H.useRef(F)},me.useState=function(F){return N.H.useState(F)},me.useSyncExternalStore=function(F,tt,Et){return N.H.useSyncExternalStore(F,tt,Et)},me.useTransition=function(){return N.H.useTransition()},me.version="19.2.0",me}var _v;function up(){return _v||(_v=1,Ah.exports=kS()),Ah.exports}var de=up();const XS=k_(de);var wh={exports:{}},jo={},Rh={exports:{}},Ch={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xv;function WS(){return xv||(xv=1,(function(s){function t(I,X){var Z=I.length;I.push(X);t:for(;0<Z;){var ot=Z-1>>>1,Rt=I[ot];if(0<o(Rt,X))I[ot]=X,I[Z]=Rt,Z=ot;else break t}}function n(I){return I.length===0?null:I[0]}function r(I){if(I.length===0)return null;var X=I[0],Z=I.pop();if(Z!==X){I[0]=Z;t:for(var ot=0,Rt=I.length,F=Rt>>>1;ot<F;){var tt=2*(ot+1)-1,Et=I[tt],Nt=tt+1,Vt=I[Nt];if(0>o(Et,Z))Nt<Rt&&0>o(Vt,Et)?(I[ot]=Vt,I[Nt]=Z,ot=Nt):(I[ot]=Et,I[tt]=Z,ot=tt);else if(Nt<Rt&&0>o(Vt,Z))I[ot]=Vt,I[Nt]=Z,ot=Nt;else break t}}return X}function o(I,X){var Z=I.sortIndex-X.sortIndex;return Z!==0?Z:I.id-X.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();s.unstable_now=function(){return f.now()-h}}var m=[],p=[],g=1,v=null,x=3,y=!1,E=!1,b=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function w(I){for(var X=n(p);X!==null;){if(X.callback===null)r(p);else if(X.startTime<=I)r(p),X.sortIndex=X.expirationTime,t(m,X);else break;X=n(p)}}function P(I){if(b=!1,w(I),!E)if(n(m)!==null)E=!0,z||(z=!0,Y());else{var X=n(p);X!==null&&st(P,X.startTime-I)}}var z=!1,N=-1,V=5,U=-1;function T(){return S?!0:!(s.unstable_now()-U<V)}function B(){if(S=!1,z){var I=s.unstable_now();U=I;var X=!0;try{t:{E=!1,b&&(b=!1,L(N),N=-1),y=!0;var Z=x;try{e:{for(w(I),v=n(m);v!==null&&!(v.expirationTime>I&&T());){var ot=v.callback;if(typeof ot=="function"){v.callback=null,x=v.priorityLevel;var Rt=ot(v.expirationTime<=I);if(I=s.unstable_now(),typeof Rt=="function"){v.callback=Rt,w(I),X=!0;break e}v===n(m)&&r(m),w(I)}else r(m);v=n(m)}if(v!==null)X=!0;else{var F=n(p);F!==null&&st(P,F.startTime-I),X=!1}}break t}finally{v=null,x=Z,y=!1}X=void 0}}finally{X?Y():z=!1}}}var Y;if(typeof C=="function")Y=function(){C(B)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,ht=et.port2;et.port1.onmessage=B,Y=function(){ht.postMessage(null)}}else Y=function(){_(B,0)};function st(I,X){N=_(function(){I(s.unstable_now())},X)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(I){I.callback=null},s.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<I?Math.floor(1e3/I):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_next=function(I){switch(x){case 1:case 2:case 3:var X=3;break;default:X=x}var Z=x;x=X;try{return I()}finally{x=Z}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(I,X){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var Z=x;x=I;try{return X()}finally{x=Z}},s.unstable_scheduleCallback=function(I,X,Z){var ot=s.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?ot+Z:ot):Z=ot,I){case 1:var Rt=-1;break;case 2:Rt=250;break;case 5:Rt=1073741823;break;case 4:Rt=1e4;break;default:Rt=5e3}return Rt=Z+Rt,I={id:g++,callback:X,priorityLevel:I,startTime:Z,expirationTime:Rt,sortIndex:-1},Z>ot?(I.sortIndex=Z,t(p,I),n(m)===null&&I===n(p)&&(b?(L(N),N=-1):b=!0,st(P,Z-ot))):(I.sortIndex=Rt,t(m,I),E||y||(E=!0,z||(z=!0,Y()))),I},s.unstable_shouldYield=T,s.unstable_wrapCallback=function(I){var X=x;return function(){var Z=x;x=X;try{return I.apply(this,arguments)}finally{x=Z}}}})(Ch)),Ch}var yv;function qS(){return yv||(yv=1,Rh.exports=WS()),Rh.exports}var Dh={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sv;function jS(){if(Sv)return Nn;Sv=1;var s=up();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var r={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(m,p,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:v==null?null:""+v,children:m,containerInfo:p,implementation:g}}var f=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Nn.createPortal=function(m,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,g)},Nn.flushSync=function(m){var p=f.T,g=r.p;try{if(f.T=null,r.p=2,m)return m()}finally{f.T=p,r.p=g,r.d.f()}},Nn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(m,p))},Nn.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},Nn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var g=p.as,v=h(g,p.crossOrigin),x=typeof p.integrity=="string"?p.integrity:void 0,y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?r.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:v,integrity:x,fetchPriority:y}):g==="script"&&r.d.X(m,{crossOrigin:v,integrity:x,fetchPriority:y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Nn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=h(p.as,p.crossOrigin);r.d.M(m,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(m)},Nn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,v=h(g,p.crossOrigin);r.d.L(m,g,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Nn.preloadModule=function(m,p){if(typeof m=="string")if(p){var g=h(p.as,p.crossOrigin);r.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(m)},Nn.requestFormReset=function(m){r.d.r(m)},Nn.unstable_batchedUpdates=function(m,p){return m(p)},Nn.useFormState=function(m,p,g){return f.H.useFormState(m,p,g)},Nn.useFormStatus=function(){return f.H.useHostTransitionStatus()},Nn.version="19.2.0",Nn}var Mv;function YS(){if(Mv)return Dh.exports;Mv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),Dh.exports=jS(),Dh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ev;function ZS(){if(Ev)return jo;Ev=1;var s=qS(),t=up(),n=YS();function r(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,a=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(a=i.return),e=i.return;while(e)}return i.tag===3?a:null}function f(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function h(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(r(188))}function p(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(r(188));return i!==e?null:e}for(var a=e,l=i;;){var u=a.return;if(u===null)break;var d=u.alternate;if(d===null){if(l=u.return,l!==null){a=l;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===a)return m(u),e;if(d===l)return m(u),i;d=d.sibling}throw Error(r(188))}if(a.return!==l.return)a=u,l=d;else{for(var M=!1,R=u.child;R;){if(R===a){M=!0,a=u,l=d;break}if(R===l){M=!0,l=u,a=d;break}R=R.sibling}if(!M){for(R=d.child;R;){if(R===a){M=!0,a=d,l=u;break}if(R===l){M=!0,l=d,a=u;break}R=R.sibling}if(!M)throw Error(r(189))}}if(a.alternate!==l)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:i}function g(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=g(e),i!==null)return i;e=e.sibling}return null}var v=Object.assign,x=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),b=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),L=Symbol.for("react.consumer"),C=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),z=Symbol.for("react.suspense_list"),N=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),T=Symbol.for("react.memo_cache_sentinel"),B=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=B&&e[B]||e["@@iterator"],typeof e=="function"?e:null)}var et=Symbol.for("react.client.reference");function ht(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===et?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case b:return"Fragment";case _:return"Profiler";case S:return"StrictMode";case P:return"Suspense";case z:return"SuspenseList";case U:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case C:return e.displayName||"Context";case L:return(e._context.displayName||"Context")+".Consumer";case w:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case N:return i=e.displayName||null,i!==null?i:ht(e.type)||"Memo";case V:i=e._payload,e=e._init;try{return ht(e(i))}catch{}}return null}var st=Array.isArray,I=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},ot=[],Rt=-1;function F(e){return{current:e}}function tt(e){0>Rt||(e.current=ot[Rt],ot[Rt]=null,Rt--)}function Et(e,i){Rt++,ot[Rt]=e.current,e.current=i}var Nt=F(null),Vt=F(null),at=F(null),pt=F(null);function Ht(e,i){switch(Et(at,i),Et(Vt,e),Et(Nt,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?Ig(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=Ig(i),e=Fg(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}tt(Nt),Et(Nt,e)}function Gt(){tt(Nt),tt(Vt),tt(at)}function jt(e){e.memoizedState!==null&&Et(pt,e);var i=Nt.current,a=Fg(i,e.type);i!==a&&(Et(Vt,e),Et(Nt,a))}function pe(e){Vt.current===e&&(tt(Nt),tt(Vt)),pt.current===e&&(tt(pt),Vo._currentValue=Z)}var Se,H;function At(e){if(Se===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);Se=i&&i[1]||"",H=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Se+e+H}var Mt=!1;function xt(e,i){if(!e||Mt)return"";Mt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var bt=function(){throw Error()};if(Object.defineProperty(bt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(bt,[])}catch(ft){var rt=ft}Reflect.construct(e,[],bt)}else{try{bt.call()}catch(ft){rt=ft}e.call(bt.prototype)}}else{try{throw Error()}catch(ft){rt=ft}(bt=e())&&typeof bt.catch=="function"&&bt.catch(function(){})}}catch(ft){if(ft&&rt&&typeof ft.stack=="string")return[ft.stack,rt.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=l.DetermineComponentFrameRoot(),M=d[0],R=d[1];if(M&&R){var G=M.split(`
`),it=R.split(`
`);for(u=l=0;l<G.length&&!G[l].includes("DetermineComponentFrameRoot");)l++;for(;u<it.length&&!it[u].includes("DetermineComponentFrameRoot");)u++;if(l===G.length||u===it.length)for(l=G.length-1,u=it.length-1;1<=l&&0<=u&&G[l]!==it[u];)u--;for(;1<=l&&0<=u;l--,u--)if(G[l]!==it[u]){if(l!==1||u!==1)do if(l--,u--,0>u||G[l]!==it[u]){var vt=`
`+G[l].replace(" at new "," at ");return e.displayName&&vt.includes("<anonymous>")&&(vt=vt.replace("<anonymous>",e.displayName)),vt}while(1<=l&&0<=u);break}}}finally{Mt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?At(a):""}function _t(e,i){switch(e.tag){case 26:case 27:case 5:return At(e.type);case 16:return At("Lazy");case 13:return e.child!==i&&i!==null?At("Suspense Fallback"):At("Suspense");case 19:return At("SuspenseList");case 0:case 15:return xt(e.type,!1);case 11:return xt(e.type.render,!1);case 1:return xt(e.type,!0);case 31:return At("Activity");default:return""}}function zt(e){try{var i="",a=null;do i+=_t(e,a),a=e,e=e.return;while(e);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Dt=Object.prototype.hasOwnProperty,Ft=s.unstable_scheduleCallback,ce=s.unstable_cancelCallback,ue=s.unstable_shouldYield,O=s.unstable_requestPaint,A=s.unstable_now,$=s.unstable_getCurrentPriorityLevel,dt=s.unstable_ImmediatePriority,Ct=s.unstable_UserBlockingPriority,mt=s.unstable_NormalPriority,$t=s.unstable_LowPriority,Ot=s.unstable_IdlePriority,Kt=s.log,Qt=s.unstable_setDisableYieldValue,Lt=null,Bt=null;function ie(e){if(typeof Kt=="function"&&Qt(e),Bt&&typeof Bt.setStrictMode=="function")try{Bt.setStrictMode(Lt,e)}catch{}}var Yt=Math.clz32?Math.clz32:k,lt=Math.log,Pt=Math.LN2;function k(e){return e>>>=0,e===0?32:31-(lt(e)/Pt|0)|0}var yt=256,Ut=262144,It=4194304;function Tt(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function gt(e,i,a){var l=e.pendingLanes;if(l===0)return 0;var u=0,d=e.suspendedLanes,M=e.pingedLanes;e=e.warmLanes;var R=l&134217727;return R!==0?(l=R&~d,l!==0?u=Tt(l):(M&=R,M!==0?u=Tt(M):a||(a=R&~e,a!==0&&(u=Tt(a))))):(R=l&~d,R!==0?u=Tt(R):M!==0?u=Tt(M):a||(a=l&~e,a!==0&&(u=Tt(a)))),u===0?0:i!==0&&i!==u&&(i&d)===0&&(d=u&-u,a=i&-i,d>=a||d===32&&(a&4194048)!==0)?i:u}function kt(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function oe(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fe(){var e=It;return It<<=1,(It&62914560)===0&&(It=4194304),e}function ge(e){for(var i=[],a=0;31>a;a++)i.push(e);return i}function Sn(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Mn(e,i,a,l,u,d){var M=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var R=e.entanglements,G=e.expirationTimes,it=e.hiddenUpdates;for(a=M&~a;0<a;){var vt=31-Yt(a),bt=1<<vt;R[vt]=0,G[vt]=-1;var rt=it[vt];if(rt!==null)for(it[vt]=null,vt=0;vt<rt.length;vt++){var ft=rt[vt];ft!==null&&(ft.lane&=-536870913)}a&=~bt}l!==0&&eo(e,l,0),d!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=d&~(M&~i))}function eo(e,i,a){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-Yt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function Ui(e,i){var a=e.entangledLanes|=i;for(e=e.entanglements;a;){var l=31-Yt(a),u=1<<l;u&i|e[l]&i&&(e[l]|=i),a&=~u}}function Gr(e,i){var a=i&-i;return a=(a&42)!==0?1:Vr(a),(a&(e.suspendedLanes|i))!==0?0:a}function Vr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function kr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ir(){var e=X.p;return e!==0?e:(e=window.event,e===void 0?32:lv(e.type))}function no(e,i){var a=X.p;try{return X.p=e,i()}finally{X.p=a}}var Yn=Math.random().toString(36).slice(2),ln="__reactFiber$"+Yn,En="__reactProps$"+Yn,Ma="__reactContainer$"+Yn,io="__reactEvents$"+Yn,_u="__reactListeners$"+Yn,xu="__reactHandles$"+Yn,El="__reactResources$"+Yn,ar="__reactMarker$"+Yn;function D(e){delete e[ln],delete e[En],delete e[io],delete e[_u],delete e[xu]}function K(e){var i=e[ln];if(i)return i;for(var a=e.parentNode;a;){if(i=a[Ma]||a[ln]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(e=qg(e);e!==null;){if(a=e[ln])return a;e=qg(e)}return i}e=a,a=e.parentNode}return null}function ct(e){if(e=e[ln]||e[Ma]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function ut(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(r(33))}function J(e){var i=e[El];return i||(i=e[El]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function wt(e){e[ar]=!0}var Wt=new Set,te={};function Zt(e,i){ae(e,i),ae(e+"Capture",i)}function ae(e,i){for(te[e]=i,e=0;e<i.length;e++)Wt.add(i[e])}var he=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),re={},Me={};function Be(e){return Dt.call(Me,e)?!0:Dt.call(re,e)?!1:he.test(e)?Me[e]=!0:(re[e]=!0,!1)}function qe(e,i,a){if(Be(i))if(a===null)e.removeAttribute(i);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+a)}}function Ie(e,i,a){if(a===null)e.removeAttribute(i);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+a)}}function be(e,i,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(i,a,""+l)}}function ee(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ye(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Le(e,i,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,d=l.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return u.call(this)},set:function(M){a=""+M,d.call(this,M)}}),Object.defineProperty(e,i,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(M){a=""+M},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function bn(e){if(!e._valueTracker){var i=Ye(e)?"checked":"value";e._valueTracker=Le(e,i,""+e[i])}}function qi(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return e&&(l=Ye(e)?e.checked?"true":"false":e.value),e=l,e!==a?(i.setValue(e),!0):!1}function _n(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var rr=/[\n"\\]/g;function we(e){return e.replace(rr,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Ln(e,i,a,l,u,d,M,R){e.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?e.type=M:e.removeAttribute("type"),i!=null?M==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+ee(i)):e.value!==""+ee(i)&&(e.value=""+ee(i)):M!=="submit"&&M!=="reset"||e.removeAttribute("value"),i!=null?pn(e,M,ee(i)):a!=null?pn(e,M,ee(a)):l!=null&&e.removeAttribute("value"),u==null&&d!=null&&(e.defaultChecked=!!d),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+ee(R):e.removeAttribute("name")}function Bn(e,i,a,l,u,d,M,R){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),i!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||i!=null)){bn(e);return}a=a!=null?""+ee(a):"",i=i!=null?""+ee(i):a,R||i===e.value||(e.value=i),e.defaultValue=i}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=R?e.checked:!!l,e.defaultChecked=!!l,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(e.name=M),bn(e)}function pn(e,i,a){i==="number"&&_n(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function an(e,i,a,l){if(e=e.options,i){i={};for(var u=0;u<a.length;u++)i["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=i.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&l&&(e[a].defaultSelected=!0)}else{for(a=""+ee(a),i=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,l&&(e[u].defaultSelected=!0);return}i!==null||e[u].disabled||(i=e[u])}i!==null&&(i.selected=!0)}}function Xr(e,i,a){if(i!=null&&(i=""+ee(i),i!==e.value&&(e.value=i),a==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=a!=null?""+ee(a):""}function Li(e,i,a,l){if(i==null){if(l!=null){if(a!=null)throw Error(r(92));if(st(l)){if(1<l.length)throw Error(r(93));l=l[0]}a=l}a==null&&(a=""),i=a}a=ee(i),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),bn(e)}function Wr(e,i){if(i){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=i;return}}e.textContent=i}var zx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pp(e,i,a){var l=i.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,a):typeof a!="number"||a===0||zx.has(i)?i==="float"?e.cssFloat=a:e[i]=(""+a).trim():e[i]=a+"px"}function zp(e,i,a){if(i!=null&&typeof i!="object")throw Error(r(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var u in i)l=i[u],i.hasOwnProperty(u)&&a[u]!==l&&Pp(e,u,l)}else for(var d in i)i.hasOwnProperty(d)&&Pp(e,d,i[d])}function yu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Bx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ix=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bl(e){return Ix.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ji(){}var Su=null;function Mu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var qr=null,jr=null;function Bp(e){var i=ct(e);if(i&&(e=i.stateNode)){var a=e[En]||null;t:switch(e=i.stateNode,i.type){case"input":if(Ln(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),i=a.name,a.type==="radio"&&i!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+we(""+i)+'"][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==e&&l.form===e.form){var u=l[En]||null;if(!u)throw Error(r(90));Ln(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(i=0;i<a.length;i++)l=a[i],l.form===e.form&&qi(l)}break t;case"textarea":Xr(e,a.value,a.defaultValue);break t;case"select":i=a.value,i!=null&&an(e,!!a.multiple,i,!1)}}}var Eu=!1;function Ip(e,i,a){if(Eu)return e(i,a);Eu=!0;try{var l=e(i);return l}finally{if(Eu=!1,(qr!==null||jr!==null)&&(fc(),qr&&(i=qr,e=jr,jr=qr=null,Bp(i),e)))for(i=0;i<e.length;i++)Bp(e[i])}}function ao(e,i){var a=e.stateNode;if(a===null)return null;var l=a[En]||null;if(l===null)return null;a=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,i,typeof a));return a}var Yi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bu=!1;if(Yi)try{var ro={};Object.defineProperty(ro,"passive",{get:function(){bu=!0}}),window.addEventListener("test",ro,ro),window.removeEventListener("test",ro,ro)}catch{bu=!1}var Ea=null,Tu=null,Tl=null;function Fp(){if(Tl)return Tl;var e,i=Tu,a=i.length,l,u="value"in Ea?Ea.value:Ea.textContent,d=u.length;for(e=0;e<a&&i[e]===u[e];e++);var M=a-e;for(l=1;l<=M&&i[a-l]===u[d-l];l++);return Tl=u.slice(e,1<l?1-l:void 0)}function Al(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function wl(){return!0}function Hp(){return!1}function Gn(e){function i(a,l,u,d,M){this._reactName=a,this._targetInst=u,this.type=l,this.nativeEvent=d,this.target=M,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(a=e[R],this[R]=a?a(d):d[R]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?wl:Hp,this.isPropagationStopped=Hp,this}return v(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),i}var sr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rl=Gn(sr),so=v({},sr,{view:0,detail:0}),Fx=Gn(so),Au,wu,oo,Cl=v({},so,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==oo&&(oo&&e.type==="mousemove"?(Au=e.screenX-oo.screenX,wu=e.screenY-oo.screenY):wu=Au=0,oo=e),Au)},movementY:function(e){return"movementY"in e?e.movementY:wu}}),Gp=Gn(Cl),Hx=v({},Cl,{dataTransfer:0}),Gx=Gn(Hx),Vx=v({},so,{relatedTarget:0}),Ru=Gn(Vx),kx=v({},sr,{animationName:0,elapsedTime:0,pseudoElement:0}),Xx=Gn(kx),Wx=v({},sr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),qx=Gn(Wx),jx=v({},sr,{data:0}),Vp=Gn(jx),Yx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qx(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=Kx[e])?!!i[e]:!1}function Cu(){return Qx}var Jx=v({},so,{key:function(e){if(e.key){var i=Yx[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=Al(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Zx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cu,charCode:function(e){return e.type==="keypress"?Al(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Al(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$x=Gn(Jx),ty=v({},Cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kp=Gn(ty),ey=v({},so,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cu}),ny=Gn(ey),iy=v({},sr,{propertyName:0,elapsedTime:0,pseudoElement:0}),ay=Gn(iy),ry=v({},Cl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sy=Gn(ry),oy=v({},sr,{newState:0,oldState:0}),ly=Gn(oy),cy=[9,13,27,32],Du=Yi&&"CompositionEvent"in window,lo=null;Yi&&"documentMode"in document&&(lo=document.documentMode);var uy=Yi&&"TextEvent"in window&&!lo,Xp=Yi&&(!Du||lo&&8<lo&&11>=lo),Wp=" ",qp=!1;function jp(e,i){switch(e){case"keyup":return cy.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Yp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Yr=!1;function fy(e,i){switch(e){case"compositionend":return Yp(i);case"keypress":return i.which!==32?null:(qp=!0,Wp);case"textInput":return e=i.data,e===Wp&&qp?null:e;default:return null}}function hy(e,i){if(Yr)return e==="compositionend"||!Du&&jp(e,i)?(e=Fp(),Tl=Tu=Ea=null,Yr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Xp&&i.locale!=="ko"?null:i.data;default:return null}}var dy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zp(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!dy[e.type]:i==="textarea"}function Kp(e,i,a,l){qr?jr?jr.push(l):jr=[l]:qr=l,i=_c(i,"onChange"),0<i.length&&(a=new Rl("onChange","change",null,a,l),e.push({event:a,listeners:i}))}var co=null,uo=null;function py(e){Lg(e,0)}function Dl(e){var i=ut(e);if(qi(i))return e}function Qp(e,i){if(e==="change")return i}var Jp=!1;if(Yi){var Uu;if(Yi){var Lu="oninput"in document;if(!Lu){var $p=document.createElement("div");$p.setAttribute("oninput","return;"),Lu=typeof $p.oninput=="function"}Uu=Lu}else Uu=!1;Jp=Uu&&(!document.documentMode||9<document.documentMode)}function tm(){co&&(co.detachEvent("onpropertychange",em),uo=co=null)}function em(e){if(e.propertyName==="value"&&Dl(uo)){var i=[];Kp(i,uo,e,Mu(e)),Ip(py,i)}}function my(e,i,a){e==="focusin"?(tm(),co=i,uo=a,co.attachEvent("onpropertychange",em)):e==="focusout"&&tm()}function gy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Dl(uo)}function vy(e,i){if(e==="click")return Dl(i)}function _y(e,i){if(e==="input"||e==="change")return Dl(i)}function xy(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var Zn=typeof Object.is=="function"?Object.is:xy;function fo(e,i){if(Zn(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var a=Object.keys(e),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var u=a[l];if(!Dt.call(i,u)||!Zn(e[u],i[u]))return!1}return!0}function nm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function im(e,i){var a=nm(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=i&&l>=i)return{node:a,offset:i-e};e=l}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=nm(a)}}function am(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?am(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function rm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=_n(e.document);i instanceof e.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)e=i.contentWindow;else break;i=_n(e.document)}return i}function Nu(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var yy=Yi&&"documentMode"in document&&11>=document.documentMode,Zr=null,Ou=null,ho=null,Pu=!1;function sm(e,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Pu||Zr==null||Zr!==_n(l)||(l=Zr,"selectionStart"in l&&Nu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ho&&fo(ho,l)||(ho=l,l=_c(Ou,"onSelect"),0<l.length&&(i=new Rl("onSelect","select",null,i,a),e.push({event:i,listeners:l}),i.target=Zr)))}function or(e,i){var a={};return a[e.toLowerCase()]=i.toLowerCase(),a["Webkit"+e]="webkit"+i,a["Moz"+e]="moz"+i,a}var Kr={animationend:or("Animation","AnimationEnd"),animationiteration:or("Animation","AnimationIteration"),animationstart:or("Animation","AnimationStart"),transitionrun:or("Transition","TransitionRun"),transitionstart:or("Transition","TransitionStart"),transitioncancel:or("Transition","TransitionCancel"),transitionend:or("Transition","TransitionEnd")},zu={},om={};Yi&&(om=document.createElement("div").style,"AnimationEvent"in window||(delete Kr.animationend.animation,delete Kr.animationiteration.animation,delete Kr.animationstart.animation),"TransitionEvent"in window||delete Kr.transitionend.transition);function lr(e){if(zu[e])return zu[e];if(!Kr[e])return e;var i=Kr[e],a;for(a in i)if(i.hasOwnProperty(a)&&a in om)return zu[e]=i[a];return e}var lm=lr("animationend"),cm=lr("animationiteration"),um=lr("animationstart"),Sy=lr("transitionrun"),My=lr("transitionstart"),Ey=lr("transitioncancel"),fm=lr("transitionend"),hm=new Map,Bu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Bu.push("scrollEnd");function Si(e,i){hm.set(e,i),Zt(i,[e])}var Ul=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ri=[],Qr=0,Iu=0;function Ll(){for(var e=Qr,i=Iu=Qr=0;i<e;){var a=ri[i];ri[i++]=null;var l=ri[i];ri[i++]=null;var u=ri[i];ri[i++]=null;var d=ri[i];if(ri[i++]=null,l!==null&&u!==null){var M=l.pending;M===null?u.next=u:(u.next=M.next,M.next=u),l.pending=u}d!==0&&dm(a,u,d)}}function Nl(e,i,a,l){ri[Qr++]=e,ri[Qr++]=i,ri[Qr++]=a,ri[Qr++]=l,Iu|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Fu(e,i,a,l){return Nl(e,i,a,l),Ol(e)}function cr(e,i){return Nl(e,null,null,i),Ol(e)}function dm(e,i,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var u=!1,d=e.return;d!==null;)d.childLanes|=a,l=d.alternate,l!==null&&(l.childLanes|=a),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(u=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,u&&i!==null&&(u=31-Yt(a),e=d.hiddenUpdates,l=e[u],l===null?e[u]=[i]:l.push(i),i.lane=a|536870912),d):null}function Ol(e){if(50<Po)throw Po=0,Zf=null,Error(r(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var Jr={};function by(e,i,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(e,i,a,l){return new by(e,i,a,l)}function Hu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Zi(e,i){var a=e.alternate;return a===null?(a=Kn(e.tag,i,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=i,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,i=e.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function pm(e,i){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,i=a.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Pl(e,i,a,l,u,d){var M=0;if(l=e,typeof e=="function")Hu(e)&&(M=1);else if(typeof e=="string")M=CS(e,a,Nt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case U:return e=Kn(31,a,i,u),e.elementType=U,e.lanes=d,e;case b:return ur(a.children,u,d,i);case S:M=8,u|=24;break;case _:return e=Kn(12,a,i,u|2),e.elementType=_,e.lanes=d,e;case P:return e=Kn(13,a,i,u),e.elementType=P,e.lanes=d,e;case z:return e=Kn(19,a,i,u),e.elementType=z,e.lanes=d,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case C:M=10;break t;case L:M=9;break t;case w:M=11;break t;case N:M=14;break t;case V:M=16,l=null;break t}M=29,a=Error(r(130,e===null?"null":typeof e,"")),l=null}return i=Kn(M,a,i,u),i.elementType=e,i.type=l,i.lanes=d,i}function ur(e,i,a,l){return e=Kn(7,e,l,i),e.lanes=a,e}function Gu(e,i,a){return e=Kn(6,e,null,i),e.lanes=a,e}function mm(e){var i=Kn(18,null,null,0);return i.stateNode=e,i}function Vu(e,i,a){return i=Kn(4,e.children!==null?e.children:[],e.key,i),i.lanes=a,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var gm=new WeakMap;function si(e,i){if(typeof e=="object"&&e!==null){var a=gm.get(e);return a!==void 0?a:(i={value:e,source:i,stack:zt(i)},gm.set(e,i),i)}return{value:e,source:i,stack:zt(i)}}var $r=[],ts=0,zl=null,po=0,oi=[],li=0,ba=null,Ni=1,Oi="";function Ki(e,i){$r[ts++]=po,$r[ts++]=zl,zl=e,po=i}function vm(e,i,a){oi[li++]=Ni,oi[li++]=Oi,oi[li++]=ba,ba=e;var l=Ni;e=Oi;var u=32-Yt(l)-1;l&=~(1<<u),a+=1;var d=32-Yt(i)+u;if(30<d){var M=u-u%5;d=(l&(1<<M)-1).toString(32),l>>=M,u-=M,Ni=1<<32-Yt(i)+u|a<<u|l,Oi=d+e}else Ni=1<<d|a<<u|l,Oi=e}function ku(e){e.return!==null&&(Ki(e,1),vm(e,1,0))}function Xu(e){for(;e===zl;)zl=$r[--ts],$r[ts]=null,po=$r[--ts],$r[ts]=null;for(;e===ba;)ba=oi[--li],oi[li]=null,Oi=oi[--li],oi[li]=null,Ni=oi[--li],oi[li]=null}function _m(e,i){oi[li++]=Ni,oi[li++]=Oi,oi[li++]=ba,Ni=i.id,Oi=i.overflow,ba=e}var Tn=null,Ze=null,De=!1,Ta=null,ci=!1,Wu=Error(r(519));function Aa(e){var i=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw mo(si(i,e)),Wu}function xm(e){var i=e.stateNode,a=e.type,l=e.memoizedProps;switch(i[ln]=e,i[En]=l,a){case"dialog":Ae("cancel",i),Ae("close",i);break;case"iframe":case"object":case"embed":Ae("load",i);break;case"video":case"audio":for(a=0;a<Bo.length;a++)Ae(Bo[a],i);break;case"source":Ae("error",i);break;case"img":case"image":case"link":Ae("error",i),Ae("load",i);break;case"details":Ae("toggle",i);break;case"input":Ae("invalid",i),Bn(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Ae("invalid",i);break;case"textarea":Ae("invalid",i),Li(i,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||i.textContent===""+a||l.suppressHydrationWarning===!0||zg(i.textContent,a)?(l.popover!=null&&(Ae("beforetoggle",i),Ae("toggle",i)),l.onScroll!=null&&Ae("scroll",i),l.onScrollEnd!=null&&Ae("scrollend",i),l.onClick!=null&&(i.onclick=ji),i=!0):i=!1,i||Aa(e,!0)}function ym(e){for(Tn=e.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:ci=!1;return;case 27:case 3:ci=!0;return;default:Tn=Tn.return}}function es(e){if(e!==Tn)return!1;if(!De)return ym(e),De=!0,!1;var i=e.tag,a;if((a=i!==3&&i!==27)&&((a=i===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||uh(e.type,e.memoizedProps)),a=!a),a&&Ze&&Aa(e),ym(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ze=Wg(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ze=Wg(e)}else i===27?(i=Ze,Ha(e.type)?(e=mh,mh=null,Ze=e):Ze=i):Ze=Tn?fi(e.stateNode.nextSibling):null;return!0}function fr(){Ze=Tn=null,De=!1}function qu(){var e=Ta;return e!==null&&(Wn===null?Wn=e:Wn.push.apply(Wn,e),Ta=null),e}function mo(e){Ta===null?Ta=[e]:Ta.push(e)}var ju=F(null),hr=null,Qi=null;function wa(e,i,a){Et(ju,i._currentValue),i._currentValue=a}function Ji(e){e._currentValue=ju.current,tt(ju)}function Yu(e,i,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===a)break;e=e.return}}function Zu(e,i,a,l){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var d=u.dependencies;if(d!==null){var M=u.child;d=d.firstContext;t:for(;d!==null;){var R=d;d=u;for(var G=0;G<i.length;G++)if(R.context===i[G]){d.lanes|=a,R=d.alternate,R!==null&&(R.lanes|=a),Yu(d.return,a,e),l||(M=null);break t}d=R.next}}else if(u.tag===18){if(M=u.return,M===null)throw Error(r(341));M.lanes|=a,d=M.alternate,d!==null&&(d.lanes|=a),Yu(M,a,e),M=null}else M=u.child;if(M!==null)M.return=u;else for(M=u;M!==null;){if(M===e){M=null;break}if(u=M.sibling,u!==null){u.return=M.return,M=u;break}M=M.return}u=M}}function ns(e,i,a,l){e=null;for(var u=i,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var M=u.alternate;if(M===null)throw Error(r(387));if(M=M.memoizedProps,M!==null){var R=u.type;Zn(u.pendingProps.value,M.value)||(e!==null?e.push(R):e=[R])}}else if(u===pt.current){if(M=u.alternate,M===null)throw Error(r(387));M.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Vo):e=[Vo])}u=u.return}e!==null&&Zu(i,e,a,l),i.flags|=262144}function Bl(e){for(e=e.firstContext;e!==null;){if(!Zn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function dr(e){hr=e,Qi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function An(e){return Sm(hr,e)}function Il(e,i){return hr===null&&dr(e),Sm(e,i)}function Sm(e,i){var a=i._currentValue;if(i={context:i,memoizedValue:a,next:null},Qi===null){if(e===null)throw Error(r(308));Qi=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else Qi=Qi.next=i;return a}var Ty=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(a){return a()})}},Ay=s.unstable_scheduleCallback,wy=s.unstable_NormalPriority,cn={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ku(){return{controller:new Ty,data:new Map,refCount:0}}function go(e){e.refCount--,e.refCount===0&&Ay(wy,function(){e.controller.abort()})}var vo=null,Qu=0,is=0,as=null;function Ry(e,i){if(vo===null){var a=vo=[];Qu=0,is=eh(),as={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Qu++,i.then(Mm,Mm),i}function Mm(){if(--Qu===0&&vo!==null){as!==null&&(as.status="fulfilled");var e=vo;vo=null,is=0,as=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function Cy(e,i){var a=[],l={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var u=0;u<a.length;u++)(0,a[u])(i)},function(u){for(l.status="rejected",l.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),l}var Em=I.S;I.S=function(e,i){sg=A(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&Ry(e,i),Em!==null&&Em(e,i)};var pr=F(null);function Ju(){var e=pr.current;return e!==null?e:je.pooledCache}function Fl(e,i){i===null?Et(pr,pr.current):Et(pr,i.pool)}function bm(){var e=Ju();return e===null?null:{parent:cn._currentValue,pool:e}}var rs=Error(r(460)),$u=Error(r(474)),Hl=Error(r(542)),Gl={then:function(){}};function Tm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Am(e,i,a){switch(a=e[a],a===void 0?e.push(i):a!==i&&(i.then(ji,ji),i=a),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Rm(e),e;default:if(typeof i.status=="string")i.then(ji,ji);else{if(e=je,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var u=i;u.status="fulfilled",u.value=l}},function(l){if(i.status==="pending"){var u=i;u.status="rejected",u.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Rm(e),e}throw gr=i,rs}}function mr(e){try{var i=e._init;return i(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(gr=a,rs):a}}var gr=null;function wm(){if(gr===null)throw Error(r(459));var e=gr;return gr=null,e}function Rm(e){if(e===rs||e===Hl)throw Error(r(483))}var ss=null,_o=0;function Vl(e){var i=_o;return _o+=1,ss===null&&(ss=[]),Am(ss,e,i)}function xo(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function kl(e,i){throw i.$$typeof===x?Error(r(525)):(e=Object.prototype.toString.call(i),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function Cm(e){function i(Q,W){if(e){var nt=Q.deletions;nt===null?(Q.deletions=[W],Q.flags|=16):nt.push(W)}}function a(Q,W){if(!e)return null;for(;W!==null;)i(Q,W),W=W.sibling;return null}function l(Q){for(var W=new Map;Q!==null;)Q.key!==null?W.set(Q.key,Q):W.set(Q.index,Q),Q=Q.sibling;return W}function u(Q,W){return Q=Zi(Q,W),Q.index=0,Q.sibling=null,Q}function d(Q,W,nt){return Q.index=nt,e?(nt=Q.alternate,nt!==null?(nt=nt.index,nt<W?(Q.flags|=67108866,W):nt):(Q.flags|=67108866,W)):(Q.flags|=1048576,W)}function M(Q){return e&&Q.alternate===null&&(Q.flags|=67108866),Q}function R(Q,W,nt,St){return W===null||W.tag!==6?(W=Gu(nt,Q.mode,St),W.return=Q,W):(W=u(W,nt),W.return=Q,W)}function G(Q,W,nt,St){var se=nt.type;return se===b?vt(Q,W,nt.props.children,St,nt.key):W!==null&&(W.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===V&&mr(se)===W.type)?(W=u(W,nt.props),xo(W,nt),W.return=Q,W):(W=Pl(nt.type,nt.key,nt.props,null,Q.mode,St),xo(W,nt),W.return=Q,W)}function it(Q,W,nt,St){return W===null||W.tag!==4||W.stateNode.containerInfo!==nt.containerInfo||W.stateNode.implementation!==nt.implementation?(W=Vu(nt,Q.mode,St),W.return=Q,W):(W=u(W,nt.children||[]),W.return=Q,W)}function vt(Q,W,nt,St,se){return W===null||W.tag!==7?(W=ur(nt,Q.mode,St,se),W.return=Q,W):(W=u(W,nt),W.return=Q,W)}function bt(Q,W,nt){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=Gu(""+W,Q.mode,nt),W.return=Q,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case y:return nt=Pl(W.type,W.key,W.props,null,Q.mode,nt),xo(nt,W),nt.return=Q,nt;case E:return W=Vu(W,Q.mode,nt),W.return=Q,W;case V:return W=mr(W),bt(Q,W,nt)}if(st(W)||Y(W))return W=ur(W,Q.mode,nt,null),W.return=Q,W;if(typeof W.then=="function")return bt(Q,Vl(W),nt);if(W.$$typeof===C)return bt(Q,Il(Q,W),nt);kl(Q,W)}return null}function rt(Q,W,nt,St){var se=W!==null?W.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return se!==null?null:R(Q,W,""+nt,St);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case y:return nt.key===se?G(Q,W,nt,St):null;case E:return nt.key===se?it(Q,W,nt,St):null;case V:return nt=mr(nt),rt(Q,W,nt,St)}if(st(nt)||Y(nt))return se!==null?null:vt(Q,W,nt,St,null);if(typeof nt.then=="function")return rt(Q,W,Vl(nt),St);if(nt.$$typeof===C)return rt(Q,W,Il(Q,nt),St);kl(Q,nt)}return null}function ft(Q,W,nt,St,se){if(typeof St=="string"&&St!==""||typeof St=="number"||typeof St=="bigint")return Q=Q.get(nt)||null,R(W,Q,""+St,se);if(typeof St=="object"&&St!==null){switch(St.$$typeof){case y:return Q=Q.get(St.key===null?nt:St.key)||null,G(W,Q,St,se);case E:return Q=Q.get(St.key===null?nt:St.key)||null,it(W,Q,St,se);case V:return St=mr(St),ft(Q,W,nt,St,se)}if(st(St)||Y(St))return Q=Q.get(nt)||null,vt(W,Q,St,se,null);if(typeof St.then=="function")return ft(Q,W,nt,Vl(St),se);if(St.$$typeof===C)return ft(Q,W,nt,Il(W,St),se);kl(W,St)}return null}function Jt(Q,W,nt,St){for(var se=null,Ne=null,ne=W,_e=W=0,Ce=null;ne!==null&&_e<nt.length;_e++){ne.index>_e?(Ce=ne,ne=null):Ce=ne.sibling;var Oe=rt(Q,ne,nt[_e],St);if(Oe===null){ne===null&&(ne=Ce);break}e&&ne&&Oe.alternate===null&&i(Q,ne),W=d(Oe,W,_e),Ne===null?se=Oe:Ne.sibling=Oe,Ne=Oe,ne=Ce}if(_e===nt.length)return a(Q,ne),De&&Ki(Q,_e),se;if(ne===null){for(;_e<nt.length;_e++)ne=bt(Q,nt[_e],St),ne!==null&&(W=d(ne,W,_e),Ne===null?se=ne:Ne.sibling=ne,Ne=ne);return De&&Ki(Q,_e),se}for(ne=l(ne);_e<nt.length;_e++)Ce=ft(ne,Q,_e,nt[_e],St),Ce!==null&&(e&&Ce.alternate!==null&&ne.delete(Ce.key===null?_e:Ce.key),W=d(Ce,W,_e),Ne===null?se=Ce:Ne.sibling=Ce,Ne=Ce);return e&&ne.forEach(function(Wa){return i(Q,Wa)}),De&&Ki(Q,_e),se}function le(Q,W,nt,St){if(nt==null)throw Error(r(151));for(var se=null,Ne=null,ne=W,_e=W=0,Ce=null,Oe=nt.next();ne!==null&&!Oe.done;_e++,Oe=nt.next()){ne.index>_e?(Ce=ne,ne=null):Ce=ne.sibling;var Wa=rt(Q,ne,Oe.value,St);if(Wa===null){ne===null&&(ne=Ce);break}e&&ne&&Wa.alternate===null&&i(Q,ne),W=d(Wa,W,_e),Ne===null?se=Wa:Ne.sibling=Wa,Ne=Wa,ne=Ce}if(Oe.done)return a(Q,ne),De&&Ki(Q,_e),se;if(ne===null){for(;!Oe.done;_e++,Oe=nt.next())Oe=bt(Q,Oe.value,St),Oe!==null&&(W=d(Oe,W,_e),Ne===null?se=Oe:Ne.sibling=Oe,Ne=Oe);return De&&Ki(Q,_e),se}for(ne=l(ne);!Oe.done;_e++,Oe=nt.next())Oe=ft(ne,Q,_e,Oe.value,St),Oe!==null&&(e&&Oe.alternate!==null&&ne.delete(Oe.key===null?_e:Oe.key),W=d(Oe,W,_e),Ne===null?se=Oe:Ne.sibling=Oe,Ne=Oe);return e&&ne.forEach(function(HS){return i(Q,HS)}),De&&Ki(Q,_e),se}function ke(Q,W,nt,St){if(typeof nt=="object"&&nt!==null&&nt.type===b&&nt.key===null&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case y:t:{for(var se=nt.key;W!==null;){if(W.key===se){if(se=nt.type,se===b){if(W.tag===7){a(Q,W.sibling),St=u(W,nt.props.children),St.return=Q,Q=St;break t}}else if(W.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===V&&mr(se)===W.type){a(Q,W.sibling),St=u(W,nt.props),xo(St,nt),St.return=Q,Q=St;break t}a(Q,W);break}else i(Q,W);W=W.sibling}nt.type===b?(St=ur(nt.props.children,Q.mode,St,nt.key),St.return=Q,Q=St):(St=Pl(nt.type,nt.key,nt.props,null,Q.mode,St),xo(St,nt),St.return=Q,Q=St)}return M(Q);case E:t:{for(se=nt.key;W!==null;){if(W.key===se)if(W.tag===4&&W.stateNode.containerInfo===nt.containerInfo&&W.stateNode.implementation===nt.implementation){a(Q,W.sibling),St=u(W,nt.children||[]),St.return=Q,Q=St;break t}else{a(Q,W);break}else i(Q,W);W=W.sibling}St=Vu(nt,Q.mode,St),St.return=Q,Q=St}return M(Q);case V:return nt=mr(nt),ke(Q,W,nt,St)}if(st(nt))return Jt(Q,W,nt,St);if(Y(nt)){if(se=Y(nt),typeof se!="function")throw Error(r(150));return nt=se.call(nt),le(Q,W,nt,St)}if(typeof nt.then=="function")return ke(Q,W,Vl(nt),St);if(nt.$$typeof===C)return ke(Q,W,Il(Q,nt),St);kl(Q,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,W!==null&&W.tag===6?(a(Q,W.sibling),St=u(W,nt),St.return=Q,Q=St):(a(Q,W),St=Gu(nt,Q.mode,St),St.return=Q,Q=St),M(Q)):a(Q,W)}return function(Q,W,nt,St){try{_o=0;var se=ke(Q,W,nt,St);return ss=null,se}catch(ne){if(ne===rs||ne===Hl)throw ne;var Ne=Kn(29,ne,null,Q.mode);return Ne.lanes=St,Ne.return=Q,Ne}finally{}}}var vr=Cm(!0),Dm=Cm(!1),Ra=!1;function tf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ef(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ca(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Da(e,i,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(ze&2)!==0){var u=l.pending;return u===null?i.next=i:(i.next=u.next,u.next=i),l.pending=i,i=Ol(e),dm(e,null,a),i}return Nl(e,l,i,a),Ol(e)}function yo(e,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,a|=l,i.lanes=a,Ui(e,a)}}function nf(e,i){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var u=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var M={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?u=d=M:d=d.next=M,a=a.next}while(a!==null);d===null?u=d=i:d=d.next=i}else u=d=i;a={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=i:e.next=i,a.lastBaseUpdate=i}var af=!1;function So(){if(af){var e=as;if(e!==null)throw e}}function Mo(e,i,a,l){af=!1;var u=e.updateQueue;Ra=!1;var d=u.firstBaseUpdate,M=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var G=R,it=G.next;G.next=null,M===null?d=it:M.next=it,M=G;var vt=e.alternate;vt!==null&&(vt=vt.updateQueue,R=vt.lastBaseUpdate,R!==M&&(R===null?vt.firstBaseUpdate=it:R.next=it,vt.lastBaseUpdate=G))}if(d!==null){var bt=u.baseState;M=0,vt=it=G=null,R=d;do{var rt=R.lane&-536870913,ft=rt!==R.lane;if(ft?(Re&rt)===rt:(l&rt)===rt){rt!==0&&rt===is&&(af=!0),vt!==null&&(vt=vt.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Jt=e,le=R;rt=i;var ke=a;switch(le.tag){case 1:if(Jt=le.payload,typeof Jt=="function"){bt=Jt.call(ke,bt,rt);break t}bt=Jt;break t;case 3:Jt.flags=Jt.flags&-65537|128;case 0:if(Jt=le.payload,rt=typeof Jt=="function"?Jt.call(ke,bt,rt):Jt,rt==null)break t;bt=v({},bt,rt);break t;case 2:Ra=!0}}rt=R.callback,rt!==null&&(e.flags|=64,ft&&(e.flags|=8192),ft=u.callbacks,ft===null?u.callbacks=[rt]:ft.push(rt))}else ft={lane:rt,tag:R.tag,payload:R.payload,callback:R.callback,next:null},vt===null?(it=vt=ft,G=bt):vt=vt.next=ft,M|=rt;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;ft=R,R=ft.next,ft.next=null,u.lastBaseUpdate=ft,u.shared.pending=null}}while(!0);vt===null&&(G=bt),u.baseState=G,u.firstBaseUpdate=it,u.lastBaseUpdate=vt,d===null&&(u.shared.lanes=0),Pa|=M,e.lanes=M,e.memoizedState=bt}}function Um(e,i){if(typeof e!="function")throw Error(r(191,e));e.call(i)}function Lm(e,i){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Um(a[e],i)}var os=F(null),Xl=F(0);function Nm(e,i){e=oa,Et(Xl,e),Et(os,i),oa=e|i.baseLanes}function rf(){Et(Xl,oa),Et(os,os.current)}function sf(){oa=Xl.current,tt(os),tt(Xl)}var Qn=F(null),ui=null;function Ua(e){var i=e.alternate;Et(rn,rn.current&1),Et(Qn,e),ui===null&&(i===null||os.current!==null||i.memoizedState!==null)&&(ui=e)}function of(e){Et(rn,rn.current),Et(Qn,e),ui===null&&(ui=e)}function Om(e){e.tag===22?(Et(rn,rn.current),Et(Qn,e),ui===null&&(ui=e)):La()}function La(){Et(rn,rn.current),Et(Qn,Qn.current)}function Jn(e){tt(Qn),ui===e&&(ui=null),tt(rn)}var rn=F(0);function Wl(e){for(var i=e;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||dh(a)||ph(a)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var $i=0,ve=null,Ge=null,un=null,ql=!1,ls=!1,_r=!1,jl=0,Eo=0,cs=null,Dy=0;function en(){throw Error(r(321))}function lf(e,i){if(i===null)return!1;for(var a=0;a<i.length&&a<e.length;a++)if(!Zn(e[a],i[a]))return!1;return!0}function cf(e,i,a,l,u,d){return $i=d,ve=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,I.H=e===null||e.memoizedState===null?v0:bf,_r=!1,d=a(l,u),_r=!1,ls&&(d=zm(i,a,l,u)),Pm(e),d}function Pm(e){I.H=Ao;var i=Ge!==null&&Ge.next!==null;if($i=0,un=Ge=ve=null,ql=!1,Eo=0,cs=null,i)throw Error(r(300));e===null||fn||(e=e.dependencies,e!==null&&Bl(e)&&(fn=!0))}function zm(e,i,a,l){ve=e;var u=0;do{if(ls&&(cs=null),Eo=0,ls=!1,25<=u)throw Error(r(301));if(u+=1,un=Ge=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}I.H=_0,d=i(a,l)}while(ls);return d}function Uy(){var e=I.H,i=e.useState()[0];return i=typeof i.then=="function"?bo(i):i,e=e.useState()[0],(Ge!==null?Ge.memoizedState:null)!==e&&(ve.flags|=1024),i}function uf(){var e=jl!==0;return jl=0,e}function ff(e,i,a){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~a}function hf(e){if(ql){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}ql=!1}$i=0,un=Ge=ve=null,ls=!1,Eo=jl=0,cs=null}function In(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?ve.memoizedState=un=e:un=un.next=e,un}function sn(){if(Ge===null){var e=ve.alternate;e=e!==null?e.memoizedState:null}else e=Ge.next;var i=un===null?ve.memoizedState:un.next;if(i!==null)un=i,Ge=e;else{if(e===null)throw ve.alternate===null?Error(r(467)):Error(r(310));Ge=e,e={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},un===null?ve.memoizedState=un=e:un=un.next=e}return un}function Yl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function bo(e){var i=Eo;return Eo+=1,cs===null&&(cs=[]),e=Am(cs,e,i),i=ve,(un===null?i.memoizedState:un.next)===null&&(i=i.alternate,I.H=i===null||i.memoizedState===null?v0:bf),e}function Zl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return bo(e);if(e.$$typeof===C)return An(e)}throw Error(r(438,String(e)))}function df(e){var i=null,a=ve.updateQueue;if(a!==null&&(i=a.memoCache),i==null){var l=ve.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(u){return u.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),a===null&&(a=Yl(),ve.updateQueue=a),a.memoCache=i,a=i.data[i.index],a===void 0)for(a=i.data[i.index]=Array(e),l=0;l<e;l++)a[l]=T;return i.index++,a}function ta(e,i){return typeof i=="function"?i(e):i}function Kl(e){var i=sn();return pf(i,Ge,e)}function pf(e,i,a){var l=e.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=a;var u=e.baseQueue,d=l.pending;if(d!==null){if(u!==null){var M=u.next;u.next=d.next,d.next=M}i.baseQueue=u=d,l.pending=null}if(d=e.baseState,u===null)e.memoizedState=d;else{i=u.next;var R=M=null,G=null,it=i,vt=!1;do{var bt=it.lane&-536870913;if(bt!==it.lane?(Re&bt)===bt:($i&bt)===bt){var rt=it.revertLane;if(rt===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null}),bt===is&&(vt=!0);else if(($i&rt)===rt){it=it.next,rt===is&&(vt=!0);continue}else bt={lane:0,revertLane:it.revertLane,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},G===null?(R=G=bt,M=d):G=G.next=bt,ve.lanes|=rt,Pa|=rt;bt=it.action,_r&&a(d,bt),d=it.hasEagerState?it.eagerState:a(d,bt)}else rt={lane:bt,revertLane:it.revertLane,gesture:it.gesture,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},G===null?(R=G=rt,M=d):G=G.next=rt,ve.lanes|=bt,Pa|=bt;it=it.next}while(it!==null&&it!==i);if(G===null?M=d:G.next=R,!Zn(d,e.memoizedState)&&(fn=!0,vt&&(a=as,a!==null)))throw a;e.memoizedState=d,e.baseState=M,e.baseQueue=G,l.lastRenderedState=d}return u===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function mf(e){var i=sn(),a=i.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var l=a.dispatch,u=a.pending,d=i.memoizedState;if(u!==null){a.pending=null;var M=u=u.next;do d=e(d,M.action),M=M.next;while(M!==u);Zn(d,i.memoizedState)||(fn=!0),i.memoizedState=d,i.baseQueue===null&&(i.baseState=d),a.lastRenderedState=d}return[d,l]}function Bm(e,i,a){var l=ve,u=sn(),d=De;if(d){if(a===void 0)throw Error(r(407));a=a()}else a=i();var M=!Zn((Ge||u).memoizedState,a);if(M&&(u.memoizedState=a,fn=!0),u=u.queue,_f(Hm.bind(null,l,u,e),[e]),u.getSnapshot!==i||M||un!==null&&un.memoizedState.tag&1){if(l.flags|=2048,us(9,{destroy:void 0},Fm.bind(null,l,u,a,i),null),je===null)throw Error(r(349));d||($i&127)!==0||Im(l,i,a)}return a}function Im(e,i,a){e.flags|=16384,e={getSnapshot:i,value:a},i=ve.updateQueue,i===null?(i=Yl(),ve.updateQueue=i,i.stores=[e]):(a=i.stores,a===null?i.stores=[e]:a.push(e))}function Fm(e,i,a,l){i.value=a,i.getSnapshot=l,Gm(i)&&Vm(e)}function Hm(e,i,a){return a(function(){Gm(i)&&Vm(e)})}function Gm(e){var i=e.getSnapshot;e=e.value;try{var a=i();return!Zn(e,a)}catch{return!0}}function Vm(e){var i=cr(e,2);i!==null&&qn(i,e,2)}function gf(e){var i=In();if(typeof e=="function"){var a=e;if(e=a(),_r){ie(!0);try{a()}finally{ie(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:e},i}function km(e,i,a,l){return e.baseState=a,pf(e,Ge,typeof l=="function"?l:ta)}function Ly(e,i,a,l,u){if($l(e))throw Error(r(485));if(e=i.action,e!==null){var d={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){d.listeners.push(M)}};I.T!==null?a(!0):d.isTransition=!1,l(d),a=i.pending,a===null?(d.next=i.pending=d,Xm(i,d)):(d.next=a.next,i.pending=a.next=d)}}function Xm(e,i){var a=i.action,l=i.payload,u=e.state;if(i.isTransition){var d=I.T,M={};I.T=M;try{var R=a(u,l),G=I.S;G!==null&&G(M,R),Wm(e,i,R)}catch(it){vf(e,i,it)}finally{d!==null&&M.types!==null&&(d.types=M.types),I.T=d}}else try{d=a(u,l),Wm(e,i,d)}catch(it){vf(e,i,it)}}function Wm(e,i,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){qm(e,i,l)},function(l){return vf(e,i,l)}):qm(e,i,a)}function qm(e,i,a){i.status="fulfilled",i.value=a,jm(i),e.state=a,i=e.pending,i!==null&&(a=i.next,a===i?e.pending=null:(a=a.next,i.next=a,Xm(e,a)))}function vf(e,i,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=a,jm(i),i=i.next;while(i!==l)}e.action=null}function jm(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function Ym(e,i){return i}function Zm(e,i){if(De){var a=je.formState;if(a!==null){t:{var l=ve;if(De){if(Ze){e:{for(var u=Ze,d=ci;u.nodeType!==8;){if(!d){u=null;break e}if(u=fi(u.nextSibling),u===null){u=null;break e}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){Ze=fi(u.nextSibling),l=u.data==="F!";break t}}Aa(l)}l=!1}l&&(i=a[0])}}return a=In(),a.memoizedState=a.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ym,lastRenderedState:i},a.queue=l,a=p0.bind(null,ve,l),l.dispatch=a,l=gf(!1),d=Ef.bind(null,ve,!1,l.queue),l=In(),u={state:i,dispatch:null,action:e,pending:null},l.queue=u,a=Ly.bind(null,ve,u,d,a),u.dispatch=a,l.memoizedState=e,[i,a,!1]}function Km(e){var i=sn();return Qm(i,Ge,e)}function Qm(e,i,a){if(i=pf(e,i,Ym)[0],e=Kl(ta)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=bo(i)}catch(M){throw M===rs?Hl:M}else l=i;i=sn();var u=i.queue,d=u.dispatch;return a!==i.memoizedState&&(ve.flags|=2048,us(9,{destroy:void 0},Ny.bind(null,u,a),null)),[l,d,e]}function Ny(e,i){e.action=i}function Jm(e){var i=sn(),a=Ge;if(a!==null)return Qm(i,a,e);sn(),i=i.memoizedState,a=sn();var l=a.queue.dispatch;return a.memoizedState=e,[i,l,!1]}function us(e,i,a,l){return e={tag:e,create:a,deps:l,inst:i,next:null},i=ve.updateQueue,i===null&&(i=Yl(),ve.updateQueue=i),a=i.lastEffect,a===null?i.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,i.lastEffect=e),e}function $m(){return sn().memoizedState}function Ql(e,i,a,l){var u=In();ve.flags|=e,u.memoizedState=us(1|i,{destroy:void 0},a,l===void 0?null:l)}function Jl(e,i,a,l){var u=sn();l=l===void 0?null:l;var d=u.memoizedState.inst;Ge!==null&&l!==null&&lf(l,Ge.memoizedState.deps)?u.memoizedState=us(i,d,a,l):(ve.flags|=e,u.memoizedState=us(1|i,d,a,l))}function t0(e,i){Ql(8390656,8,e,i)}function _f(e,i){Jl(2048,8,e,i)}function Oy(e){ve.flags|=4;var i=ve.updateQueue;if(i===null)i=Yl(),ve.updateQueue=i,i.events=[e];else{var a=i.events;a===null?i.events=[e]:a.push(e)}}function e0(e){var i=sn().memoizedState;return Oy({ref:i,nextImpl:e}),function(){if((ze&2)!==0)throw Error(r(440));return i.impl.apply(void 0,arguments)}}function n0(e,i){return Jl(4,2,e,i)}function i0(e,i){return Jl(4,4,e,i)}function a0(e,i){if(typeof i=="function"){e=e();var a=i(e);return function(){typeof a=="function"?a():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function r0(e,i,a){a=a!=null?a.concat([e]):null,Jl(4,4,a0.bind(null,i,e),a)}function xf(){}function s0(e,i){var a=sn();i=i===void 0?null:i;var l=a.memoizedState;return i!==null&&lf(i,l[1])?l[0]:(a.memoizedState=[e,i],e)}function o0(e,i){var a=sn();i=i===void 0?null:i;var l=a.memoizedState;if(i!==null&&lf(i,l[1]))return l[0];if(l=e(),_r){ie(!0);try{e()}finally{ie(!1)}}return a.memoizedState=[l,i],l}function yf(e,i,a){return a===void 0||($i&1073741824)!==0&&(Re&261930)===0?e.memoizedState=i:(e.memoizedState=a,e=lg(),ve.lanes|=e,Pa|=e,a)}function l0(e,i,a,l){return Zn(a,i)?a:os.current!==null?(e=yf(e,a,l),Zn(e,i)||(fn=!0),e):($i&42)===0||($i&1073741824)!==0&&(Re&261930)===0?(fn=!0,e.memoizedState=a):(e=lg(),ve.lanes|=e,Pa|=e,i)}function c0(e,i,a,l,u){var d=X.p;X.p=d!==0&&8>d?d:8;var M=I.T,R={};I.T=R,Ef(e,!1,i,a);try{var G=u(),it=I.S;if(it!==null&&it(R,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var vt=Cy(G,l);To(e,i,vt,ei(e))}else To(e,i,l,ei(e))}catch(bt){To(e,i,{then:function(){},status:"rejected",reason:bt},ei())}finally{X.p=d,M!==null&&R.types!==null&&(M.types=R.types),I.T=M}}function Py(){}function Sf(e,i,a,l){if(e.tag!==5)throw Error(r(476));var u=u0(e).queue;c0(e,u,i,Z,a===null?Py:function(){return f0(e),a(l)})}function u0(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:Z},next:null};var a={};return i.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:a},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function f0(e){var i=u0(e);i.next===null&&(i=e.alternate.memoizedState),To(e,i.next.queue,{},ei())}function Mf(){return An(Vo)}function h0(){return sn().memoizedState}function d0(){return sn().memoizedState}function zy(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var a=ei();e=Ca(a);var l=Da(i,e,a);l!==null&&(qn(l,i,a),yo(l,i,a)),i={cache:Ku()},e.payload=i;return}i=i.return}}function By(e,i,a){var l=ei();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},$l(e)?m0(i,a):(a=Fu(e,i,a,l),a!==null&&(qn(a,e,l),g0(a,i,l)))}function p0(e,i,a){var l=ei();To(e,i,a,l)}function To(e,i,a,l){var u={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if($l(e))m0(i,u);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=i.lastRenderedReducer,d!==null))try{var M=i.lastRenderedState,R=d(M,a);if(u.hasEagerState=!0,u.eagerState=R,Zn(R,M))return Nl(e,i,u,0),je===null&&Ll(),!1}catch{}finally{}if(a=Fu(e,i,u,l),a!==null)return qn(a,e,l),g0(a,i,l),!0}return!1}function Ef(e,i,a,l){if(l={lane:2,revertLane:eh(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},$l(e)){if(i)throw Error(r(479))}else i=Fu(e,a,l,2),i!==null&&qn(i,e,2)}function $l(e){var i=e.alternate;return e===ve||i!==null&&i===ve}function m0(e,i){ls=ql=!0;var a=e.pending;a===null?i.next=i:(i.next=a.next,a.next=i),e.pending=i}function g0(e,i,a){if((a&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,a|=l,i.lanes=a,Ui(e,a)}}var Ao={readContext:An,use:Zl,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en};Ao.useEffectEvent=en;var v0={readContext:An,use:Zl,useCallback:function(e,i){return In().memoizedState=[e,i===void 0?null:i],e},useContext:An,useEffect:t0,useImperativeHandle:function(e,i,a){a=a!=null?a.concat([e]):null,Ql(4194308,4,a0.bind(null,i,e),a)},useLayoutEffect:function(e,i){return Ql(4194308,4,e,i)},useInsertionEffect:function(e,i){Ql(4,2,e,i)},useMemo:function(e,i){var a=In();i=i===void 0?null:i;var l=e();if(_r){ie(!0);try{e()}finally{ie(!1)}}return a.memoizedState=[l,i],l},useReducer:function(e,i,a){var l=In();if(a!==void 0){var u=a(i);if(_r){ie(!0);try{a(i)}finally{ie(!1)}}}else u=i;return l.memoizedState=l.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},l.queue=e,e=e.dispatch=By.bind(null,ve,e),[l.memoizedState,e]},useRef:function(e){var i=In();return e={current:e},i.memoizedState=e},useState:function(e){e=gf(e);var i=e.queue,a=p0.bind(null,ve,i);return i.dispatch=a,[e.memoizedState,a]},useDebugValue:xf,useDeferredValue:function(e,i){var a=In();return yf(a,e,i)},useTransition:function(){var e=gf(!1);return e=c0.bind(null,ve,e.queue,!0,!1),In().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,a){var l=ve,u=In();if(De){if(a===void 0)throw Error(r(407));a=a()}else{if(a=i(),je===null)throw Error(r(349));(Re&127)!==0||Im(l,i,a)}u.memoizedState=a;var d={value:a,getSnapshot:i};return u.queue=d,t0(Hm.bind(null,l,d,e),[e]),l.flags|=2048,us(9,{destroy:void 0},Fm.bind(null,l,d,a,i),null),a},useId:function(){var e=In(),i=je.identifierPrefix;if(De){var a=Oi,l=Ni;a=(l&~(1<<32-Yt(l)-1)).toString(32)+a,i="_"+i+"R_"+a,a=jl++,0<a&&(i+="H"+a.toString(32)),i+="_"}else a=Dy++,i="_"+i+"r_"+a.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:Mf,useFormState:Zm,useActionState:Zm,useOptimistic:function(e){var i=In();i.memoizedState=i.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=a,i=Ef.bind(null,ve,!0,a),a.dispatch=i,[e,i]},useMemoCache:df,useCacheRefresh:function(){return In().memoizedState=zy.bind(null,ve)},useEffectEvent:function(e){var i=In(),a={impl:e};return i.memoizedState=a,function(){if((ze&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},bf={readContext:An,use:Zl,useCallback:s0,useContext:An,useEffect:_f,useImperativeHandle:r0,useInsertionEffect:n0,useLayoutEffect:i0,useMemo:o0,useReducer:Kl,useRef:$m,useState:function(){return Kl(ta)},useDebugValue:xf,useDeferredValue:function(e,i){var a=sn();return l0(a,Ge.memoizedState,e,i)},useTransition:function(){var e=Kl(ta)[0],i=sn().memoizedState;return[typeof e=="boolean"?e:bo(e),i]},useSyncExternalStore:Bm,useId:h0,useHostTransitionStatus:Mf,useFormState:Km,useActionState:Km,useOptimistic:function(e,i){var a=sn();return km(a,Ge,e,i)},useMemoCache:df,useCacheRefresh:d0};bf.useEffectEvent=e0;var _0={readContext:An,use:Zl,useCallback:s0,useContext:An,useEffect:_f,useImperativeHandle:r0,useInsertionEffect:n0,useLayoutEffect:i0,useMemo:o0,useReducer:mf,useRef:$m,useState:function(){return mf(ta)},useDebugValue:xf,useDeferredValue:function(e,i){var a=sn();return Ge===null?yf(a,e,i):l0(a,Ge.memoizedState,e,i)},useTransition:function(){var e=mf(ta)[0],i=sn().memoizedState;return[typeof e=="boolean"?e:bo(e),i]},useSyncExternalStore:Bm,useId:h0,useHostTransitionStatus:Mf,useFormState:Jm,useActionState:Jm,useOptimistic:function(e,i){var a=sn();return Ge!==null?km(a,Ge,e,i):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:df,useCacheRefresh:d0};_0.useEffectEvent=e0;function Tf(e,i,a,l){i=e.memoizedState,a=a(l,i),a=a==null?i:v({},i,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Af={enqueueSetState:function(e,i,a){e=e._reactInternals;var l=ei(),u=Ca(l);u.payload=i,a!=null&&(u.callback=a),i=Da(e,u,l),i!==null&&(qn(i,e,l),yo(i,e,l))},enqueueReplaceState:function(e,i,a){e=e._reactInternals;var l=ei(),u=Ca(l);u.tag=1,u.payload=i,a!=null&&(u.callback=a),i=Da(e,u,l),i!==null&&(qn(i,e,l),yo(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var a=ei(),l=Ca(a);l.tag=2,i!=null&&(l.callback=i),i=Da(e,l,a),i!==null&&(qn(i,e,a),yo(i,e,a))}};function x0(e,i,a,l,u,d,M){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,d,M):i.prototype&&i.prototype.isPureReactComponent?!fo(a,l)||!fo(u,d):!0}function y0(e,i,a,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==e&&Af.enqueueReplaceState(i,i.state,null)}function xr(e,i){var a=i;if("ref"in i){a={};for(var l in i)l!=="ref"&&(a[l]=i[l])}if(e=e.defaultProps){a===i&&(a=v({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function S0(e){Ul(e)}function M0(e){console.error(e)}function E0(e){Ul(e)}function tc(e,i){try{var a=e.onUncaughtError;a(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function b0(e,i,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function wf(e,i,a){return a=Ca(a),a.tag=3,a.payload={element:null},a.callback=function(){tc(e,i)},a}function T0(e){return e=Ca(e),e.tag=3,e}function A0(e,i,a,l){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var d=l.value;e.payload=function(){return u(d)},e.callback=function(){b0(i,a,l)}}var M=a.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(e.callback=function(){b0(i,a,l),typeof u!="function"&&(za===null?za=new Set([this]):za.add(this));var R=l.stack;this.componentDidCatch(l.value,{componentStack:R!==null?R:""})})}function Iy(e,i,a,l,u){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=a.alternate,i!==null&&ns(i,a,u,!0),a=Qn.current,a!==null){switch(a.tag){case 31:case 13:return ui===null?hc():a.alternate===null&&nn===0&&(nn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,l===Gl?a.flags|=16384:(i=a.updateQueue,i===null?a.updateQueue=new Set([l]):i.add(l),Jf(e,l,u)),!1;case 22:return a.flags|=65536,l===Gl?a.flags|=16384:(i=a.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=i):(a=i.retryQueue,a===null?i.retryQueue=new Set([l]):a.add(l)),Jf(e,l,u)),!1}throw Error(r(435,a.tag))}return Jf(e,l,u),hc(),!1}if(De)return i=Qn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=u,l!==Wu&&(e=Error(r(422),{cause:l}),mo(si(e,a)))):(l!==Wu&&(i=Error(r(423),{cause:l}),mo(si(i,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,l=si(l,a),u=wf(e.stateNode,l,u),nf(e,u),nn!==4&&(nn=2)),!1;var d=Error(r(520),{cause:l});if(d=si(d,a),Oo===null?Oo=[d]:Oo.push(d),nn!==4&&(nn=2),i===null)return!0;l=si(l,a),a=i;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=wf(a.stateNode,l,e),nf(a,e),!1;case 1:if(i=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(za===null||!za.has(d))))return a.flags|=65536,u&=-u,a.lanes|=u,u=T0(u),A0(u,e,a,l),nf(a,u),!1}a=a.return}while(a!==null);return!1}var Rf=Error(r(461)),fn=!1;function wn(e,i,a,l){i.child=e===null?Dm(i,null,a,l):vr(i,e.child,a,l)}function w0(e,i,a,l,u){a=a.render;var d=i.ref;if("ref"in l){var M={};for(var R in l)R!=="ref"&&(M[R]=l[R])}else M=l;return dr(i),l=cf(e,i,a,M,d,u),R=uf(),e!==null&&!fn?(ff(e,i,u),ea(e,i,u)):(De&&R&&ku(i),i.flags|=1,wn(e,i,l,u),i.child)}function R0(e,i,a,l,u){if(e===null){var d=a.type;return typeof d=="function"&&!Hu(d)&&d.defaultProps===void 0&&a.compare===null?(i.tag=15,i.type=d,C0(e,i,d,l,u)):(e=Pl(a.type,null,l,i,i.mode,u),e.ref=i.ref,e.return=i,i.child=e)}if(d=e.child,!zf(e,u)){var M=d.memoizedProps;if(a=a.compare,a=a!==null?a:fo,a(M,l)&&e.ref===i.ref)return ea(e,i,u)}return i.flags|=1,e=Zi(d,l),e.ref=i.ref,e.return=i,i.child=e}function C0(e,i,a,l,u){if(e!==null){var d=e.memoizedProps;if(fo(d,l)&&e.ref===i.ref)if(fn=!1,i.pendingProps=l=d,zf(e,u))(e.flags&131072)!==0&&(fn=!0);else return i.lanes=e.lanes,ea(e,i,u)}return Cf(e,i,a,l,u)}function D0(e,i,a,l){var u=l.children,d=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,e!==null){for(l=i.child=e.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~d}else l=0,i.child=null;return U0(e,i,d,a,l)}if((a&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Fl(i,d!==null?d.cachePool:null),d!==null?Nm(i,d):rf(),Om(i);else return l=i.lanes=536870912,U0(e,i,d!==null?d.baseLanes|a:a,a,l)}else d!==null?(Fl(i,d.cachePool),Nm(i,d),La(),i.memoizedState=null):(e!==null&&Fl(i,null),rf(),La());return wn(e,i,u,a),i.child}function wo(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function U0(e,i,a,l,u){var d=Ju();return d=d===null?null:{parent:cn._currentValue,pool:d},i.memoizedState={baseLanes:a,cachePool:d},e!==null&&Fl(i,null),rf(),Om(i),e!==null&&ns(e,i,l,!0),i.childLanes=u,null}function ec(e,i){return i=ic({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function L0(e,i,a){return vr(i,e.child,null,a),e=ec(i,i.pendingProps),e.flags|=2,Jn(i),i.memoizedState=null,e}function Fy(e,i,a){var l=i.pendingProps,u=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(De){if(l.mode==="hidden")return e=ec(i,l),i.lanes=536870912,wo(null,e);if(of(i),(e=Ze)?(e=Xg(e,ci),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:ba!==null?{id:Ni,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},a=mm(e),a.return=i,i.child=a,Tn=i,Ze=null)):e=null,e===null)throw Aa(i);return i.lanes=536870912,null}return ec(i,l)}var d=e.memoizedState;if(d!==null){var M=d.dehydrated;if(of(i),u)if(i.flags&256)i.flags&=-257,i=L0(e,i,a);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(r(558));else if(fn||ns(e,i,a,!1),u=(a&e.childLanes)!==0,fn||u){if(l=je,l!==null&&(M=Gr(l,a),M!==0&&M!==d.retryLane))throw d.retryLane=M,cr(e,M),qn(l,e,M),Rf;hc(),i=L0(e,i,a)}else e=d.treeContext,Ze=fi(M.nextSibling),Tn=i,De=!0,Ta=null,ci=!1,e!==null&&_m(i,e),i=ec(i,l),i.flags|=4096;return i}return e=Zi(e.child,{mode:l.mode,children:l.children}),e.ref=i.ref,i.child=e,e.return=i,e}function nc(e,i){var a=i.ref;if(a===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(i.flags|=4194816)}}function Cf(e,i,a,l,u){return dr(i),a=cf(e,i,a,l,void 0,u),l=uf(),e!==null&&!fn?(ff(e,i,u),ea(e,i,u)):(De&&l&&ku(i),i.flags|=1,wn(e,i,a,u),i.child)}function N0(e,i,a,l,u,d){return dr(i),i.updateQueue=null,a=zm(i,l,a,u),Pm(e),l=uf(),e!==null&&!fn?(ff(e,i,d),ea(e,i,d)):(De&&l&&ku(i),i.flags|=1,wn(e,i,a,d),i.child)}function O0(e,i,a,l,u){if(dr(i),i.stateNode===null){var d=Jr,M=a.contextType;typeof M=="object"&&M!==null&&(d=An(M)),d=new a(l,d),i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Af,i.stateNode=d,d._reactInternals=i,d=i.stateNode,d.props=l,d.state=i.memoizedState,d.refs={},tf(i),M=a.contextType,d.context=typeof M=="object"&&M!==null?An(M):Jr,d.state=i.memoizedState,M=a.getDerivedStateFromProps,typeof M=="function"&&(Tf(i,a,M,l),d.state=i.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(M=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),M!==d.state&&Af.enqueueReplaceState(d,d.state,null),Mo(i,l,d,u),So(),d.state=i.memoizedState),typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){d=i.stateNode;var R=i.memoizedProps,G=xr(a,R);d.props=G;var it=d.context,vt=a.contextType;M=Jr,typeof vt=="object"&&vt!==null&&(M=An(vt));var bt=a.getDerivedStateFromProps;vt=typeof bt=="function"||typeof d.getSnapshotBeforeUpdate=="function",R=i.pendingProps!==R,vt||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(R||it!==M)&&y0(i,d,l,M),Ra=!1;var rt=i.memoizedState;d.state=rt,Mo(i,l,d,u),So(),it=i.memoizedState,R||rt!==it||Ra?(typeof bt=="function"&&(Tf(i,a,bt,l),it=i.memoizedState),(G=Ra||x0(i,a,G,l,rt,it,M))?(vt||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(i.flags|=4194308)):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=it),d.props=l,d.state=it,d.context=M,l=G):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{d=i.stateNode,ef(e,i),M=i.memoizedProps,vt=xr(a,M),d.props=vt,bt=i.pendingProps,rt=d.context,it=a.contextType,G=Jr,typeof it=="object"&&it!==null&&(G=An(it)),R=a.getDerivedStateFromProps,(it=typeof R=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(M!==bt||rt!==G)&&y0(i,d,l,G),Ra=!1,rt=i.memoizedState,d.state=rt,Mo(i,l,d,u),So();var ft=i.memoizedState;M!==bt||rt!==ft||Ra||e!==null&&e.dependencies!==null&&Bl(e.dependencies)?(typeof R=="function"&&(Tf(i,a,R,l),ft=i.memoizedState),(vt=Ra||x0(i,a,vt,l,rt,ft,G)||e!==null&&e.dependencies!==null&&Bl(e.dependencies))?(it||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(l,ft,G),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(l,ft,G)),typeof d.componentDidUpdate=="function"&&(i.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof d.componentDidUpdate!="function"||M===e.memoizedProps&&rt===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&rt===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ft),d.props=l,d.state=ft,d.context=G,l=vt):(typeof d.componentDidUpdate!="function"||M===e.memoizedProps&&rt===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&rt===e.memoizedState||(i.flags|=1024),l=!1)}return d=l,nc(e,i),l=(i.flags&128)!==0,d||l?(d=i.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:d.render(),i.flags|=1,e!==null&&l?(i.child=vr(i,e.child,null,u),i.child=vr(i,null,a,u)):wn(e,i,a,u),i.memoizedState=d.state,e=i.child):e=ea(e,i,u),e}function P0(e,i,a,l){return fr(),i.flags|=256,wn(e,i,a,l),i.child}var Df={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Uf(e){return{baseLanes:e,cachePool:bm()}}function Lf(e,i,a){return e=e!==null?e.childLanes&~a:0,i&&(e|=ti),e}function z0(e,i,a){var l=i.pendingProps,u=!1,d=(i.flags&128)!==0,M;if((M=d)||(M=e!==null&&e.memoizedState===null?!1:(rn.current&2)!==0),M&&(u=!0,i.flags&=-129),M=(i.flags&32)!==0,i.flags&=-33,e===null){if(De){if(u?Ua(i):La(),(e=Ze)?(e=Xg(e,ci),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:ba!==null?{id:Ni,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},a=mm(e),a.return=i,i.child=a,Tn=i,Ze=null)):e=null,e===null)throw Aa(i);return ph(e)?i.lanes=32:i.lanes=536870912,null}var R=l.children;return l=l.fallback,u?(La(),u=i.mode,R=ic({mode:"hidden",children:R},u),l=ur(l,u,a,null),R.return=i,l.return=i,R.sibling=l,i.child=R,l=i.child,l.memoizedState=Uf(a),l.childLanes=Lf(e,M,a),i.memoizedState=Df,wo(null,l)):(Ua(i),Nf(i,R))}var G=e.memoizedState;if(G!==null&&(R=G.dehydrated,R!==null)){if(d)i.flags&256?(Ua(i),i.flags&=-257,i=Of(e,i,a)):i.memoizedState!==null?(La(),i.child=e.child,i.flags|=128,i=null):(La(),R=l.fallback,u=i.mode,l=ic({mode:"visible",children:l.children},u),R=ur(R,u,a,null),R.flags|=2,l.return=i,R.return=i,l.sibling=R,i.child=l,vr(i,e.child,null,a),l=i.child,l.memoizedState=Uf(a),l.childLanes=Lf(e,M,a),i.memoizedState=Df,i=wo(null,l));else if(Ua(i),ph(R)){if(M=R.nextSibling&&R.nextSibling.dataset,M)var it=M.dgst;M=it,l=Error(r(419)),l.stack="",l.digest=M,mo({value:l,source:null,stack:null}),i=Of(e,i,a)}else if(fn||ns(e,i,a,!1),M=(a&e.childLanes)!==0,fn||M){if(M=je,M!==null&&(l=Gr(M,a),l!==0&&l!==G.retryLane))throw G.retryLane=l,cr(e,l),qn(M,e,l),Rf;dh(R)||hc(),i=Of(e,i,a)}else dh(R)?(i.flags|=192,i.child=e.child,i=null):(e=G.treeContext,Ze=fi(R.nextSibling),Tn=i,De=!0,Ta=null,ci=!1,e!==null&&_m(i,e),i=Nf(i,l.children),i.flags|=4096);return i}return u?(La(),R=l.fallback,u=i.mode,G=e.child,it=G.sibling,l=Zi(G,{mode:"hidden",children:l.children}),l.subtreeFlags=G.subtreeFlags&65011712,it!==null?R=Zi(it,R):(R=ur(R,u,a,null),R.flags|=2),R.return=i,l.return=i,l.sibling=R,i.child=l,wo(null,l),l=i.child,R=e.child.memoizedState,R===null?R=Uf(a):(u=R.cachePool,u!==null?(G=cn._currentValue,u=u.parent!==G?{parent:G,pool:G}:u):u=bm(),R={baseLanes:R.baseLanes|a,cachePool:u}),l.memoizedState=R,l.childLanes=Lf(e,M,a),i.memoizedState=Df,wo(e.child,l)):(Ua(i),a=e.child,e=a.sibling,a=Zi(a,{mode:"visible",children:l.children}),a.return=i,a.sibling=null,e!==null&&(M=i.deletions,M===null?(i.deletions=[e],i.flags|=16):M.push(e)),i.child=a,i.memoizedState=null,a)}function Nf(e,i){return i=ic({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function ic(e,i){return e=Kn(22,e,null,i),e.lanes=0,e}function Of(e,i,a){return vr(i,e.child,null,a),e=Nf(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function B0(e,i,a){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),Yu(e.return,i,a)}function Pf(e,i,a,l,u,d){var M=e.memoizedState;M===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:u,treeForkCount:d}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=l,M.tail=a,M.tailMode=u,M.treeForkCount=d)}function I0(e,i,a){var l=i.pendingProps,u=l.revealOrder,d=l.tail;l=l.children;var M=rn.current,R=(M&2)!==0;if(R?(M=M&1|2,i.flags|=128):M&=1,Et(rn,M),wn(e,i,l,a),l=De?po:0,!R&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&B0(e,a,i);else if(e.tag===19)B0(e,a,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=i.child,u=null;a!==null;)e=a.alternate,e!==null&&Wl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=i.child,i.child=null):(u=a.sibling,a.sibling=null),Pf(i,!1,u,a,d,l);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=i.child,i.child=null;u!==null;){if(e=u.alternate,e!==null&&Wl(e)===null){i.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Pf(i,!0,a,null,d,l);break;case"together":Pf(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function ea(e,i,a){if(e!==null&&(i.dependencies=e.dependencies),Pa|=i.lanes,(a&i.childLanes)===0)if(e!==null){if(ns(e,i,a,!1),(a&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(r(153));if(i.child!==null){for(e=i.child,a=Zi(e,e.pendingProps),i.child=a,a.return=i;e.sibling!==null;)e=e.sibling,a=a.sibling=Zi(e,e.pendingProps),a.return=i;a.sibling=null}return i.child}function zf(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&Bl(e)))}function Hy(e,i,a){switch(i.tag){case 3:Ht(i,i.stateNode.containerInfo),wa(i,cn,e.memoizedState.cache),fr();break;case 27:case 5:jt(i);break;case 4:Ht(i,i.stateNode.containerInfo);break;case 10:wa(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,of(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Ua(i),i.flags|=128,null):(a&i.child.childLanes)!==0?z0(e,i,a):(Ua(i),e=ea(e,i,a),e!==null?e.sibling:null);Ua(i);break;case 19:var u=(e.flags&128)!==0;if(l=(a&i.childLanes)!==0,l||(ns(e,i,a,!1),l=(a&i.childLanes)!==0),u){if(l)return I0(e,i,a);i.flags|=128}if(u=i.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Et(rn,rn.current),l)break;return null;case 22:return i.lanes=0,D0(e,i,a,i.pendingProps);case 24:wa(i,cn,e.memoizedState.cache)}return ea(e,i,a)}function F0(e,i,a){if(e!==null)if(e.memoizedProps!==i.pendingProps)fn=!0;else{if(!zf(e,a)&&(i.flags&128)===0)return fn=!1,Hy(e,i,a);fn=(e.flags&131072)!==0}else fn=!1,De&&(i.flags&1048576)!==0&&vm(i,po,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(e=mr(i.elementType),i.type=e,typeof e=="function")Hu(e)?(l=xr(e,l),i.tag=1,i=O0(null,i,e,l,a)):(i.tag=0,i=Cf(null,i,e,l,a));else{if(e!=null){var u=e.$$typeof;if(u===w){i.tag=11,i=w0(null,i,e,l,a);break t}else if(u===N){i.tag=14,i=R0(null,i,e,l,a);break t}}throw i=ht(e)||e,Error(r(306,i,""))}}return i;case 0:return Cf(e,i,i.type,i.pendingProps,a);case 1:return l=i.type,u=xr(l,i.pendingProps),O0(e,i,l,u,a);case 3:t:{if(Ht(i,i.stateNode.containerInfo),e===null)throw Error(r(387));l=i.pendingProps;var d=i.memoizedState;u=d.element,ef(e,i),Mo(i,l,null,a);var M=i.memoizedState;if(l=M.cache,wa(i,cn,l),l!==d.cache&&Zu(i,[cn],a,!0),So(),l=M.element,d.isDehydrated)if(d={element:l,isDehydrated:!1,cache:M.cache},i.updateQueue.baseState=d,i.memoizedState=d,i.flags&256){i=P0(e,i,l,a);break t}else if(l!==u){u=si(Error(r(424)),i),mo(u),i=P0(e,i,l,a);break t}else{switch(e=i.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ze=fi(e.firstChild),Tn=i,De=!0,Ta=null,ci=!0,a=Dm(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(fr(),l===u){i=ea(e,i,a);break t}wn(e,i,l,a)}i=i.child}return i;case 26:return nc(e,i),e===null?(a=Kg(i.type,null,i.pendingProps,null))?i.memoizedState=a:De||(a=i.type,e=i.pendingProps,l=xc(at.current).createElement(a),l[ln]=i,l[En]=e,Rn(l,a,e),wt(l),i.stateNode=l):i.memoizedState=Kg(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return jt(i),e===null&&De&&(l=i.stateNode=jg(i.type,i.pendingProps,at.current),Tn=i,ci=!0,u=Ze,Ha(i.type)?(mh=u,Ze=fi(l.firstChild)):Ze=u),wn(e,i,i.pendingProps.children,a),nc(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&De&&((u=l=Ze)&&(l=gS(l,i.type,i.pendingProps,ci),l!==null?(i.stateNode=l,Tn=i,Ze=fi(l.firstChild),ci=!1,u=!0):u=!1),u||Aa(i)),jt(i),u=i.type,d=i.pendingProps,M=e!==null?e.memoizedProps:null,l=d.children,uh(u,d)?l=null:M!==null&&uh(u,M)&&(i.flags|=32),i.memoizedState!==null&&(u=cf(e,i,Uy,null,null,a),Vo._currentValue=u),nc(e,i),wn(e,i,l,a),i.child;case 6:return e===null&&De&&((e=a=Ze)&&(a=vS(a,i.pendingProps,ci),a!==null?(i.stateNode=a,Tn=i,Ze=null,e=!0):e=!1),e||Aa(i)),null;case 13:return z0(e,i,a);case 4:return Ht(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=vr(i,null,l,a):wn(e,i,l,a),i.child;case 11:return w0(e,i,i.type,i.pendingProps,a);case 7:return wn(e,i,i.pendingProps,a),i.child;case 8:return wn(e,i,i.pendingProps.children,a),i.child;case 12:return wn(e,i,i.pendingProps.children,a),i.child;case 10:return l=i.pendingProps,wa(i,i.type,l.value),wn(e,i,l.children,a),i.child;case 9:return u=i.type._context,l=i.pendingProps.children,dr(i),u=An(u),l=l(u),i.flags|=1,wn(e,i,l,a),i.child;case 14:return R0(e,i,i.type,i.pendingProps,a);case 15:return C0(e,i,i.type,i.pendingProps,a);case 19:return I0(e,i,a);case 31:return Fy(e,i,a);case 22:return D0(e,i,a,i.pendingProps);case 24:return dr(i),l=An(cn),e===null?(u=Ju(),u===null&&(u=je,d=Ku(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=a),u=d),i.memoizedState={parent:l,cache:u},tf(i),wa(i,cn,u)):((e.lanes&a)!==0&&(ef(e,i),Mo(i,null,null,a),So()),u=e.memoizedState,d=i.memoizedState,u.parent!==l?(u={parent:l,cache:l},i.memoizedState=u,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=u),wa(i,cn,l)):(l=d.cache,wa(i,cn,l),l!==u.cache&&Zu(i,[cn],a,!0))),wn(e,i,i.pendingProps.children,a),i.child;case 29:throw i.pendingProps}throw Error(r(156,i.tag))}function na(e){e.flags|=4}function Bf(e,i,a,l,u){if((i=(e.mode&32)!==0)&&(i=!1),i){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(hg())e.flags|=8192;else throw gr=Gl,$u}else e.flags&=-16777217}function H0(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ev(i))if(hg())e.flags|=8192;else throw gr=Gl,$u}function ac(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?fe():536870912,e.lanes|=i,ps|=i)}function Ro(e,i){if(!De)switch(e.tailMode){case"hidden":i=e.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Ke(e){var i=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(i)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,l|=u.subtreeFlags&65011712,l|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=l,e.childLanes=a,i}function Gy(e,i,a){var l=i.pendingProps;switch(Xu(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(i),null;case 1:return Ke(i),null;case 3:return a=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),Ji(cn),Gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(es(i)?na(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,qu())),Ke(i),null;case 26:var u=i.type,d=i.memoizedState;return e===null?(na(i),d!==null?(Ke(i),H0(i,d)):(Ke(i),Bf(i,u,null,l,a))):d?d!==e.memoizedState?(na(i),Ke(i),H0(i,d)):(Ke(i),i.flags&=-16777217):(e=e.memoizedProps,e!==l&&na(i),Ke(i),Bf(i,u,e,l,a)),null;case 27:if(pe(i),a=at.current,u=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&na(i);else{if(!l){if(i.stateNode===null)throw Error(r(166));return Ke(i),null}e=Nt.current,es(i)?xm(i):(e=jg(u,l,a),i.stateNode=e,na(i))}return Ke(i),null;case 5:if(pe(i),u=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&na(i);else{if(!l){if(i.stateNode===null)throw Error(r(166));return Ke(i),null}if(d=Nt.current,es(i))xm(i);else{var M=xc(at.current);switch(d){case 1:d=M.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=M.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=M.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=M.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=M.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof l.is=="string"?M.createElement("select",{is:l.is}):M.createElement("select"),l.multiple?d.multiple=!0:l.size&&(d.size=l.size);break;default:d=typeof l.is=="string"?M.createElement(u,{is:l.is}):M.createElement(u)}}d[ln]=i,d[En]=l;t:for(M=i.child;M!==null;){if(M.tag===5||M.tag===6)d.appendChild(M.stateNode);else if(M.tag!==4&&M.tag!==27&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===i)break t;for(;M.sibling===null;){if(M.return===null||M.return===i)break t;M=M.return}M.sibling.return=M.return,M=M.sibling}i.stateNode=d;t:switch(Rn(d,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&na(i)}}return Ke(i),Bf(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,a),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&na(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(r(166));if(e=at.current,es(i)){if(e=i.stateNode,a=i.memoizedProps,l=null,u=Tn,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}e[ln]=i,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||zg(e.nodeValue,a)),e||Aa(i,!0)}else e=xc(e).createTextNode(l),e[ln]=i,i.stateNode=e}return Ke(i),null;case 31:if(a=i.memoizedState,e===null||e.memoizedState!==null){if(l=es(i),a!==null){if(e===null){if(!l)throw Error(r(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[ln]=i}else fr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ke(i),e=!1}else a=qu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return i.flags&256?(Jn(i),i):(Jn(i),null);if((i.flags&128)!==0)throw Error(r(558))}return Ke(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=es(i),l!==null&&l.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=i.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[ln]=i}else fr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ke(i),u=!1}else u=qu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return i.flags&256?(Jn(i),i):(Jn(i),null)}return Jn(i),(i.flags&128)!==0?(i.lanes=a,i):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=i.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),d=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(d=l.memoizedState.cachePool.pool),d!==u&&(l.flags|=2048)),a!==e&&a&&(i.child.flags|=8192),ac(i,i.updateQueue),Ke(i),null);case 4:return Gt(),e===null&&rh(i.stateNode.containerInfo),Ke(i),null;case 10:return Ji(i.type),Ke(i),null;case 19:if(tt(rn),l=i.memoizedState,l===null)return Ke(i),null;if(u=(i.flags&128)!==0,d=l.rendering,d===null)if(u)Ro(l,!1);else{if(nn!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(d=Wl(e),d!==null){for(i.flags|=128,Ro(l,!1),e=d.updateQueue,i.updateQueue=e,ac(i,e),i.subtreeFlags=0,e=a,a=i.child;a!==null;)pm(a,e),a=a.sibling;return Et(rn,rn.current&1|2),De&&Ki(i,l.treeForkCount),i.child}e=e.sibling}l.tail!==null&&A()>cc&&(i.flags|=128,u=!0,Ro(l,!1),i.lanes=4194304)}else{if(!u)if(e=Wl(d),e!==null){if(i.flags|=128,u=!0,e=e.updateQueue,i.updateQueue=e,ac(i,e),Ro(l,!0),l.tail===null&&l.tailMode==="hidden"&&!d.alternate&&!De)return Ke(i),null}else 2*A()-l.renderingStartTime>cc&&a!==536870912&&(i.flags|=128,u=!0,Ro(l,!1),i.lanes=4194304);l.isBackwards?(d.sibling=i.child,i.child=d):(e=l.last,e!==null?e.sibling=d:i.child=d,l.last=d)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=A(),e.sibling=null,a=rn.current,Et(rn,u?a&1|2:a&1),De&&Ki(i,l.treeForkCount),e):(Ke(i),null);case 22:case 23:return Jn(i),sf(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(a&536870912)!==0&&(i.flags&128)===0&&(Ke(i),i.subtreeFlags&6&&(i.flags|=8192)):Ke(i),a=i.updateQueue,a!==null&&ac(i,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==a&&(i.flags|=2048),e!==null&&tt(pr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),i.memoizedState.cache!==a&&(i.flags|=2048),Ji(cn),Ke(i),null;case 25:return null;case 30:return null}throw Error(r(156,i.tag))}function Vy(e,i){switch(Xu(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return Ji(cn),Gt(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return pe(i),null;case 31:if(i.memoizedState!==null){if(Jn(i),i.alternate===null)throw Error(r(340));fr()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(Jn(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(r(340));fr()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return tt(rn),null;case 4:return Gt(),null;case 10:return Ji(i.type),null;case 22:case 23:return Jn(i),sf(),e!==null&&tt(pr),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return Ji(cn),null;case 25:return null;default:return null}}function G0(e,i){switch(Xu(i),i.tag){case 3:Ji(cn),Gt();break;case 26:case 27:case 5:pe(i);break;case 4:Gt();break;case 31:i.memoizedState!==null&&Jn(i);break;case 13:Jn(i);break;case 19:tt(rn);break;case 10:Ji(i.type);break;case 22:case 23:Jn(i),sf(),e!==null&&tt(pr);break;case 24:Ji(cn)}}function Co(e,i){try{var a=i.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var u=l.next;a=u;do{if((a.tag&e)===e){l=void 0;var d=a.create,M=a.inst;l=d(),M.destroy=l}a=a.next}while(a!==u)}}catch(R){He(i,i.return,R)}}function Na(e,i,a){try{var l=i.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var d=u.next;l=d;do{if((l.tag&e)===e){var M=l.inst,R=M.destroy;if(R!==void 0){M.destroy=void 0,u=i;var G=a,it=R;try{it()}catch(vt){He(u,G,vt)}}}l=l.next}while(l!==d)}}catch(vt){He(i,i.return,vt)}}function V0(e){var i=e.updateQueue;if(i!==null){var a=e.stateNode;try{Lm(i,a)}catch(l){He(e,e.return,l)}}}function k0(e,i,a){a.props=xr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){He(e,i,l)}}function Do(e,i){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(u){He(e,i,u)}}function Pi(e,i){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(u){He(e,i,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){He(e,i,u)}else a.current=null}function X0(e){var i=e.type,a=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break t;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(u){He(e,e.return,u)}}function If(e,i,a){try{var l=e.stateNode;uS(l,e.type,a,i),l[En]=i}catch(u){He(e,e.return,u)}}function W0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ha(e.type)||e.tag===4}function Ff(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||W0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ha(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hf(e,i,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,i):(i=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,i.appendChild(e),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=ji));else if(l!==4&&(l===27&&Ha(e.type)&&(a=e.stateNode,i=null),e=e.child,e!==null))for(Hf(e,i,a),e=e.sibling;e!==null;)Hf(e,i,a),e=e.sibling}function rc(e,i,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?a.insertBefore(e,i):a.appendChild(e);else if(l!==4&&(l===27&&Ha(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(rc(e,i,a),e=e.sibling;e!==null;)rc(e,i,a),e=e.sibling}function q0(e){var i=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,u=i.attributes;u.length;)i.removeAttributeNode(u[0]);Rn(i,l,a),i[ln]=e,i[En]=a}catch(d){He(e,e.return,d)}}var ia=!1,hn=!1,Gf=!1,j0=typeof WeakSet=="function"?WeakSet:Set,xn=null;function ky(e,i){if(e=e.containerInfo,lh=Ac,e=rm(e),Nu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var u=l.anchorOffset,d=l.focusNode;l=l.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break t}var M=0,R=-1,G=-1,it=0,vt=0,bt=e,rt=null;e:for(;;){for(var ft;bt!==a||u!==0&&bt.nodeType!==3||(R=M+u),bt!==d||l!==0&&bt.nodeType!==3||(G=M+l),bt.nodeType===3&&(M+=bt.nodeValue.length),(ft=bt.firstChild)!==null;)rt=bt,bt=ft;for(;;){if(bt===e)break e;if(rt===a&&++it===u&&(R=M),rt===d&&++vt===l&&(G=M),(ft=bt.nextSibling)!==null)break;bt=rt,rt=bt.parentNode}bt=ft}a=R===-1||G===-1?null:{start:R,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(ch={focusedElem:e,selectionRange:a},Ac=!1,xn=i;xn!==null;)if(i=xn,e=i.child,(i.subtreeFlags&1028)!==0&&e!==null)e.return=i,xn=e;else for(;xn!==null;){switch(i=xn,d=i.alternate,e=i.flags,i.tag){case 0:if((e&4)!==0&&(e=i.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&d!==null){e=void 0,a=i,u=d.memoizedProps,d=d.memoizedState,l=a.stateNode;try{var Jt=xr(a.type,u);e=l.getSnapshotBeforeUpdate(Jt,d),l.__reactInternalSnapshotBeforeUpdate=e}catch(le){He(a,a.return,le)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,a=e.nodeType,a===9)hh(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":hh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=i.sibling,e!==null){e.return=i.return,xn=e;break}xn=i.return}}function Y0(e,i,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:ra(e,a),l&4&&Co(5,a);break;case 1:if(ra(e,a),l&4)if(e=a.stateNode,i===null)try{e.componentDidMount()}catch(M){He(a,a.return,M)}else{var u=xr(a.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(u,i,e.__reactInternalSnapshotBeforeUpdate)}catch(M){He(a,a.return,M)}}l&64&&V0(a),l&512&&Do(a,a.return);break;case 3:if(ra(e,a),l&64&&(e=a.updateQueue,e!==null)){if(i=null,a.child!==null)switch(a.child.tag){case 27:case 5:i=a.child.stateNode;break;case 1:i=a.child.stateNode}try{Lm(e,i)}catch(M){He(a,a.return,M)}}break;case 27:i===null&&l&4&&q0(a);case 26:case 5:ra(e,a),i===null&&l&4&&X0(a),l&512&&Do(a,a.return);break;case 12:ra(e,a);break;case 31:ra(e,a),l&4&&Q0(e,a);break;case 13:ra(e,a),l&4&&J0(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Jy.bind(null,a),_S(e,a))));break;case 22:if(l=a.memoizedState!==null||ia,!l){i=i!==null&&i.memoizedState!==null||hn,u=ia;var d=hn;ia=l,(hn=i)&&!d?sa(e,a,(a.subtreeFlags&8772)!==0):ra(e,a),ia=u,hn=d}break;case 30:break;default:ra(e,a)}}function Z0(e){var i=e.alternate;i!==null&&(e.alternate=null,Z0(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&D(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Je=null,Vn=!1;function aa(e,i,a){for(a=a.child;a!==null;)K0(e,i,a),a=a.sibling}function K0(e,i,a){if(Bt&&typeof Bt.onCommitFiberUnmount=="function")try{Bt.onCommitFiberUnmount(Lt,a)}catch{}switch(a.tag){case 26:hn||Pi(a,i),aa(e,i,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:hn||Pi(a,i);var l=Je,u=Vn;Ha(a.type)&&(Je=a.stateNode,Vn=!1),aa(e,i,a),Fo(a.stateNode),Je=l,Vn=u;break;case 5:hn||Pi(a,i);case 6:if(l=Je,u=Vn,Je=null,aa(e,i,a),Je=l,Vn=u,Je!==null)if(Vn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(a.stateNode)}catch(d){He(a,i,d)}else try{Je.removeChild(a.stateNode)}catch(d){He(a,i,d)}break;case 18:Je!==null&&(Vn?(e=Je,Vg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Ms(e)):Vg(Je,a.stateNode));break;case 4:l=Je,u=Vn,Je=a.stateNode.containerInfo,Vn=!0,aa(e,i,a),Je=l,Vn=u;break;case 0:case 11:case 14:case 15:Na(2,a,i),hn||Na(4,a,i),aa(e,i,a);break;case 1:hn||(Pi(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"&&k0(a,i,l)),aa(e,i,a);break;case 21:aa(e,i,a);break;case 22:hn=(l=hn)||a.memoizedState!==null,aa(e,i,a),hn=l;break;default:aa(e,i,a)}}function Q0(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ms(e)}catch(a){He(i,i.return,a)}}}function J0(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ms(e)}catch(a){He(i,i.return,a)}}function Xy(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new j0),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new j0),i;default:throw Error(r(435,e.tag))}}function sc(e,i){var a=Xy(e);i.forEach(function(l){if(!a.has(l)){a.add(l);var u=$y.bind(null,e,l);l.then(u,u)}})}function kn(e,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var u=a[l],d=e,M=i,R=M;t:for(;R!==null;){switch(R.tag){case 27:if(Ha(R.type)){Je=R.stateNode,Vn=!1;break t}break;case 5:Je=R.stateNode,Vn=!1;break t;case 3:case 4:Je=R.stateNode.containerInfo,Vn=!0;break t}R=R.return}if(Je===null)throw Error(r(160));K0(d,M,u),Je=null,Vn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)$0(i,e),i=i.sibling}var Mi=null;function $0(e,i){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:kn(i,e),Xn(e),l&4&&(Na(3,e,e.return),Co(3,e),Na(5,e,e.return));break;case 1:kn(i,e),Xn(e),l&512&&(hn||a===null||Pi(a,a.return)),l&64&&ia&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var u=Mi;if(kn(i,e),Xn(e),l&512&&(hn||a===null||Pi(a,a.return)),l&4){var d=a!==null?a.memoizedState:null;if(l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null){t:{l=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(l){case"title":d=u.getElementsByTagName("title")[0],(!d||d[ar]||d[ln]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(l),u.head.insertBefore(d,u.querySelector("head > title"))),Rn(d,l,a),d[ln]=e,wt(d),l=d;break t;case"link":var M=$g("link","href",u).get(l+(a.href||""));if(M){for(var R=0;R<M.length;R++)if(d=M[R],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){M.splice(R,1);break e}}d=u.createElement(l),Rn(d,l,a),u.head.appendChild(d);break;case"meta":if(M=$g("meta","content",u).get(l+(a.content||""))){for(R=0;R<M.length;R++)if(d=M[R],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){M.splice(R,1);break e}}d=u.createElement(l),Rn(d,l,a),u.head.appendChild(d);break;default:throw Error(r(468,l))}d[ln]=e,wt(d),l=d}e.stateNode=l}else tv(u,e.type,e.stateNode);else e.stateNode=Jg(u,l,e.memoizedProps);else d!==l?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,l===null?tv(u,e.type,e.stateNode):Jg(u,l,e.memoizedProps)):l===null&&e.stateNode!==null&&If(e,e.memoizedProps,a.memoizedProps)}break;case 27:kn(i,e),Xn(e),l&512&&(hn||a===null||Pi(a,a.return)),a!==null&&l&4&&If(e,e.memoizedProps,a.memoizedProps);break;case 5:if(kn(i,e),Xn(e),l&512&&(hn||a===null||Pi(a,a.return)),e.flags&32){u=e.stateNode;try{Wr(u,"")}catch(Jt){He(e,e.return,Jt)}}l&4&&e.stateNode!=null&&(u=e.memoizedProps,If(e,u,a!==null?a.memoizedProps:u)),l&1024&&(Gf=!0);break;case 6:if(kn(i,e),Xn(e),l&4){if(e.stateNode===null)throw Error(r(162));l=e.memoizedProps,a=e.stateNode;try{a.nodeValue=l}catch(Jt){He(e,e.return,Jt)}}break;case 3:if(Mc=null,u=Mi,Mi=yc(i.containerInfo),kn(i,e),Mi=u,Xn(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Ms(i.containerInfo)}catch(Jt){He(e,e.return,Jt)}Gf&&(Gf=!1,tg(e));break;case 4:l=Mi,Mi=yc(e.stateNode.containerInfo),kn(i,e),Xn(e),Mi=l;break;case 12:kn(i,e),Xn(e);break;case 31:kn(i,e),Xn(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,sc(e,l)));break;case 13:kn(i,e),Xn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(lc=A()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,sc(e,l)));break;case 22:u=e.memoizedState!==null;var G=a!==null&&a.memoizedState!==null,it=ia,vt=hn;if(ia=it||u,hn=vt||G,kn(i,e),hn=vt,ia=it,Xn(e),l&8192)t:for(i=e.stateNode,i._visibility=u?i._visibility&-2:i._visibility|1,u&&(a===null||G||ia||hn||yr(e)),a=null,i=e;;){if(i.tag===5||i.tag===26){if(a===null){G=a=i;try{if(d=G.stateNode,u)M=d.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{R=G.stateNode;var bt=G.memoizedProps.style,rt=bt!=null&&bt.hasOwnProperty("display")?bt.display:null;R.style.display=rt==null||typeof rt=="boolean"?"":(""+rt).trim()}}catch(Jt){He(G,G.return,Jt)}}}else if(i.tag===6){if(a===null){G=i;try{G.stateNode.nodeValue=u?"":G.memoizedProps}catch(Jt){He(G,G.return,Jt)}}}else if(i.tag===18){if(a===null){G=i;try{var ft=G.stateNode;u?kg(ft,!0):kg(G.stateNode,!1)}catch(Jt){He(G,G.return,Jt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;a===i&&(a=null),i=i.return}a===i&&(a=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,sc(e,a))));break;case 19:kn(i,e),Xn(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,sc(e,l)));break;case 30:break;case 21:break;default:kn(i,e),Xn(e)}}function Xn(e){var i=e.flags;if(i&2){try{for(var a,l=e.return;l!==null;){if(W0(l)){a=l;break}l=l.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,d=Ff(e);rc(e,d,u);break;case 5:var M=a.stateNode;a.flags&32&&(Wr(M,""),a.flags&=-33);var R=Ff(e);rc(e,R,M);break;case 3:case 4:var G=a.stateNode.containerInfo,it=Ff(e);Hf(e,it,G);break;default:throw Error(r(161))}}catch(vt){He(e,e.return,vt)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function tg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;tg(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function ra(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Y0(e,i.alternate,i),i=i.sibling}function yr(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:Na(4,i,i.return),yr(i);break;case 1:Pi(i,i.return);var a=i.stateNode;typeof a.componentWillUnmount=="function"&&k0(i,i.return,a),yr(i);break;case 27:Fo(i.stateNode);case 26:case 5:Pi(i,i.return),yr(i);break;case 22:i.memoizedState===null&&yr(i);break;case 30:yr(i);break;default:yr(i)}e=e.sibling}}function sa(e,i,a){for(a=a&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,u=e,d=i,M=d.flags;switch(d.tag){case 0:case 11:case 15:sa(u,d,a),Co(4,d);break;case 1:if(sa(u,d,a),l=d,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(it){He(l,l.return,it)}if(l=d,u=l.updateQueue,u!==null){var R=l.stateNode;try{var G=u.shared.hiddenCallbacks;if(G!==null)for(u.shared.hiddenCallbacks=null,u=0;u<G.length;u++)Um(G[u],R)}catch(it){He(l,l.return,it)}}a&&M&64&&V0(d),Do(d,d.return);break;case 27:q0(d);case 26:case 5:sa(u,d,a),a&&l===null&&M&4&&X0(d),Do(d,d.return);break;case 12:sa(u,d,a);break;case 31:sa(u,d,a),a&&M&4&&Q0(u,d);break;case 13:sa(u,d,a),a&&M&4&&J0(u,d);break;case 22:d.memoizedState===null&&sa(u,d,a),Do(d,d.return);break;case 30:break;default:sa(u,d,a)}i=i.sibling}}function Vf(e,i){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&go(a))}function kf(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&go(e))}function Ei(e,i,a,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)eg(e,i,a,l),i=i.sibling}function eg(e,i,a,l){var u=i.flags;switch(i.tag){case 0:case 11:case 15:Ei(e,i,a,l),u&2048&&Co(9,i);break;case 1:Ei(e,i,a,l);break;case 3:Ei(e,i,a,l),u&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&go(e)));break;case 12:if(u&2048){Ei(e,i,a,l),e=i.stateNode;try{var d=i.memoizedProps,M=d.id,R=d.onPostCommit;typeof R=="function"&&R(M,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(G){He(i,i.return,G)}}else Ei(e,i,a,l);break;case 31:Ei(e,i,a,l);break;case 13:Ei(e,i,a,l);break;case 23:break;case 22:d=i.stateNode,M=i.alternate,i.memoizedState!==null?d._visibility&2?Ei(e,i,a,l):Uo(e,i):d._visibility&2?Ei(e,i,a,l):(d._visibility|=2,fs(e,i,a,l,(i.subtreeFlags&10256)!==0||!1)),u&2048&&Vf(M,i);break;case 24:Ei(e,i,a,l),u&2048&&kf(i.alternate,i);break;default:Ei(e,i,a,l)}}function fs(e,i,a,l,u){for(u=u&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var d=e,M=i,R=a,G=l,it=M.flags;switch(M.tag){case 0:case 11:case 15:fs(d,M,R,G,u),Co(8,M);break;case 23:break;case 22:var vt=M.stateNode;M.memoizedState!==null?vt._visibility&2?fs(d,M,R,G,u):Uo(d,M):(vt._visibility|=2,fs(d,M,R,G,u)),u&&it&2048&&Vf(M.alternate,M);break;case 24:fs(d,M,R,G,u),u&&it&2048&&kf(M.alternate,M);break;default:fs(d,M,R,G,u)}i=i.sibling}}function Uo(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var a=e,l=i,u=l.flags;switch(l.tag){case 22:Uo(a,l),u&2048&&Vf(l.alternate,l);break;case 24:Uo(a,l),u&2048&&kf(l.alternate,l);break;default:Uo(a,l)}i=i.sibling}}var Lo=8192;function hs(e,i,a){if(e.subtreeFlags&Lo)for(e=e.child;e!==null;)ng(e,i,a),e=e.sibling}function ng(e,i,a){switch(e.tag){case 26:hs(e,i,a),e.flags&Lo&&e.memoizedState!==null&&DS(a,Mi,e.memoizedState,e.memoizedProps);break;case 5:hs(e,i,a);break;case 3:case 4:var l=Mi;Mi=yc(e.stateNode.containerInfo),hs(e,i,a),Mi=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Lo,Lo=16777216,hs(e,i,a),Lo=l):hs(e,i,a));break;default:hs(e,i,a)}}function ig(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function No(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var a=0;a<i.length;a++){var l=i[a];xn=l,rg(l,e)}ig(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ag(e),e=e.sibling}function ag(e){switch(e.tag){case 0:case 11:case 15:No(e),e.flags&2048&&Na(9,e,e.return);break;case 3:No(e);break;case 12:No(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,oc(e)):No(e);break;default:No(e)}}function oc(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var a=0;a<i.length;a++){var l=i[a];xn=l,rg(l,e)}ig(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:Na(8,i,i.return),oc(i);break;case 22:a=i.stateNode,a._visibility&2&&(a._visibility&=-3,oc(i));break;default:oc(i)}e=e.sibling}}function rg(e,i){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Na(8,a,i);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:go(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,xn=l;else t:for(a=e;xn!==null;){l=xn;var u=l.sibling,d=l.return;if(Z0(l),l===a){xn=null;break t}if(u!==null){u.return=d,xn=u;break t}xn=d}}}var Wy={getCacheForType:function(e){var i=An(cn),a=i.data.get(e);return a===void 0&&(a=e(),i.data.set(e,a)),a},cacheSignal:function(){return An(cn).controller.signal}},qy=typeof WeakMap=="function"?WeakMap:Map,ze=0,je=null,Te=null,Re=0,Fe=0,$n=null,Oa=!1,ds=!1,Xf=!1,oa=0,nn=0,Pa=0,Sr=0,Wf=0,ti=0,ps=0,Oo=null,Wn=null,qf=!1,lc=0,sg=0,cc=1/0,uc=null,za=null,mn=0,Ba=null,ms=null,la=0,jf=0,Yf=null,og=null,Po=0,Zf=null;function ei(){return(ze&2)!==0&&Re!==0?Re&-Re:I.T!==null?eh():ir()}function lg(){if(ti===0)if((Re&536870912)===0||De){var e=Ut;Ut<<=1,(Ut&3932160)===0&&(Ut=262144),ti=e}else ti=536870912;return e=Qn.current,e!==null&&(e.flags|=32),ti}function qn(e,i,a){(e===je&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)&&(gs(e,0),Ia(e,Re,ti,!1)),Sn(e,a),((ze&2)===0||e!==je)&&(e===je&&((ze&2)===0&&(Sr|=a),nn===4&&Ia(e,Re,ti,!1)),zi(e))}function cg(e,i,a){if((ze&6)!==0)throw Error(r(327));var l=!a&&(i&127)===0&&(i&e.expiredLanes)===0||kt(e,i),u=l?Zy(e,i):Qf(e,i,!0),d=l;do{if(u===0){ds&&!l&&Ia(e,i,0,!1);break}else{if(a=e.current.alternate,d&&!jy(a)){u=Qf(e,i,!1),d=!1;continue}if(u===2){if(d=i,e.errorRecoveryDisabledLanes&d)var M=0;else M=e.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){i=M;t:{var R=e;u=Oo;var G=R.current.memoizedState.isDehydrated;if(G&&(gs(R,M).flags|=256),M=Qf(R,M,!1),M!==2){if(Xf&&!G){R.errorRecoveryDisabledLanes|=d,Sr|=d,u=4;break t}d=Wn,Wn=u,d!==null&&(Wn===null?Wn=d:Wn.push.apply(Wn,d))}u=M}if(d=!1,u!==2)continue}}if(u===1){gs(e,0),Ia(e,i,0,!0);break}t:{switch(l=e,d=u,d){case 0:case 1:throw Error(r(345));case 4:if((i&4194048)!==i)break;case 6:Ia(l,i,ti,!Oa);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((i&62914560)===i&&(u=lc+300-A(),10<u)){if(Ia(l,i,ti,!Oa),gt(l,0,!0)!==0)break t;la=i,l.timeoutHandle=Hg(ug.bind(null,l,a,Wn,uc,qf,i,ti,Sr,ps,Oa,d,"Throttled",-0,0),u);break t}ug(l,a,Wn,uc,qf,i,ti,Sr,ps,Oa,d,null,-0,0)}}break}while(!0);zi(e)}function ug(e,i,a,l,u,d,M,R,G,it,vt,bt,rt,ft){if(e.timeoutHandle=-1,bt=i.subtreeFlags,bt&8192||(bt&16785408)===16785408){bt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ji},ng(i,d,bt);var Jt=(d&62914560)===d?lc-A():(d&4194048)===d?sg-A():0;if(Jt=US(bt,Jt),Jt!==null){la=d,e.cancelPendingCommit=Jt(_g.bind(null,e,i,d,a,l,u,M,R,G,vt,bt,null,rt,ft)),Ia(e,d,M,!it);return}}_g(e,i,d,a,l,u,M,R,G)}function jy(e){for(var i=e;;){var a=i.tag;if((a===0||a===11||a===15)&&i.flags&16384&&(a=i.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var u=a[l],d=u.getSnapshot;u=u.value;try{if(!Zn(d(),u))return!1}catch{return!1}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ia(e,i,a,l){i&=~Wf,i&=~Sr,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var u=i;0<u;){var d=31-Yt(u),M=1<<d;l[d]=-1,u&=~M}a!==0&&eo(e,a,i)}function fc(){return(ze&6)===0?(zo(0),!1):!0}function Kf(){if(Te!==null){if(Fe===0)var e=Te.return;else e=Te,Qi=hr=null,hf(e),ss=null,_o=0,e=Te;for(;e!==null;)G0(e.alternate,e),e=e.return;Te=null}}function gs(e,i){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,dS(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),la=0,Kf(),je=e,Te=a=Zi(e.current,null),Re=i,Fe=0,$n=null,Oa=!1,ds=kt(e,i),Xf=!1,ps=ti=Wf=Sr=Pa=nn=0,Wn=Oo=null,qf=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var u=31-Yt(l),d=1<<u;i|=e[u],l&=~d}return oa=i,Ll(),a}function fg(e,i){ve=null,I.H=Ao,i===rs||i===Hl?(i=wm(),Fe=3):i===$u?(i=wm(),Fe=4):Fe=i===Rf?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,$n=i,Te===null&&(nn=1,tc(e,si(i,e.current)))}function hg(){var e=Qn.current;return e===null?!0:(Re&4194048)===Re?ui===null:(Re&62914560)===Re||(Re&536870912)!==0?e===ui:!1}function dg(){var e=I.H;return I.H=Ao,e===null?Ao:e}function pg(){var e=I.A;return I.A=Wy,e}function hc(){nn=4,Oa||(Re&4194048)!==Re&&Qn.current!==null||(ds=!0),(Pa&134217727)===0&&(Sr&134217727)===0||je===null||Ia(je,Re,ti,!1)}function Qf(e,i,a){var l=ze;ze|=2;var u=dg(),d=pg();(je!==e||Re!==i)&&(uc=null,gs(e,i)),i=!1;var M=nn;t:do try{if(Fe!==0&&Te!==null){var R=Te,G=$n;switch(Fe){case 8:Kf(),M=6;break t;case 3:case 2:case 9:case 6:Qn.current===null&&(i=!0);var it=Fe;if(Fe=0,$n=null,vs(e,R,G,it),a&&ds){M=0;break t}break;default:it=Fe,Fe=0,$n=null,vs(e,R,G,it)}}Yy(),M=nn;break}catch(vt){fg(e,vt)}while(!0);return i&&e.shellSuspendCounter++,Qi=hr=null,ze=l,I.H=u,I.A=d,Te===null&&(je=null,Re=0,Ll()),M}function Yy(){for(;Te!==null;)mg(Te)}function Zy(e,i){var a=ze;ze|=2;var l=dg(),u=pg();je!==e||Re!==i?(uc=null,cc=A()+500,gs(e,i)):ds=kt(e,i);t:do try{if(Fe!==0&&Te!==null){i=Te;var d=$n;e:switch(Fe){case 1:Fe=0,$n=null,vs(e,i,d,1);break;case 2:case 9:if(Tm(d)){Fe=0,$n=null,gg(i);break}i=function(){Fe!==2&&Fe!==9||je!==e||(Fe=7),zi(e)},d.then(i,i);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:Tm(d)?(Fe=0,$n=null,gg(i)):(Fe=0,$n=null,vs(e,i,d,7));break;case 5:var M=null;switch(Te.tag){case 26:M=Te.memoizedState;case 5:case 27:var R=Te;if(M?ev(M):R.stateNode.complete){Fe=0,$n=null;var G=R.sibling;if(G!==null)Te=G;else{var it=R.return;it!==null?(Te=it,dc(it)):Te=null}break e}}Fe=0,$n=null,vs(e,i,d,5);break;case 6:Fe=0,$n=null,vs(e,i,d,6);break;case 8:Kf(),nn=6;break t;default:throw Error(r(462))}}Ky();break}catch(vt){fg(e,vt)}while(!0);return Qi=hr=null,I.H=l,I.A=u,ze=a,Te!==null?0:(je=null,Re=0,Ll(),nn)}function Ky(){for(;Te!==null&&!ue();)mg(Te)}function mg(e){var i=F0(e.alternate,e,oa);e.memoizedProps=e.pendingProps,i===null?dc(e):Te=i}function gg(e){var i=e,a=i.alternate;switch(i.tag){case 15:case 0:i=N0(a,i,i.pendingProps,i.type,void 0,Re);break;case 11:i=N0(a,i,i.pendingProps,i.type.render,i.ref,Re);break;case 5:hf(i);default:G0(a,i),i=Te=pm(i,oa),i=F0(a,i,oa)}e.memoizedProps=e.pendingProps,i===null?dc(e):Te=i}function vs(e,i,a,l){Qi=hr=null,hf(i),ss=null,_o=0;var u=i.return;try{if(Iy(e,u,i,a,Re)){nn=1,tc(e,si(a,e.current)),Te=null;return}}catch(d){if(u!==null)throw Te=u,d;nn=1,tc(e,si(a,e.current)),Te=null;return}i.flags&32768?(De||l===1?e=!0:ds||(Re&536870912)!==0?e=!1:(Oa=e=!0,(l===2||l===9||l===3||l===6)&&(l=Qn.current,l!==null&&l.tag===13&&(l.flags|=16384))),vg(i,e)):dc(i)}function dc(e){var i=e;do{if((i.flags&32768)!==0){vg(i,Oa);return}e=i.return;var a=Gy(i.alternate,i,oa);if(a!==null){Te=a;return}if(i=i.sibling,i!==null){Te=i;return}Te=i=e}while(i!==null);nn===0&&(nn=5)}function vg(e,i){do{var a=Vy(e.alternate,e);if(a!==null){a.flags&=32767,Te=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!i&&(e=e.sibling,e!==null)){Te=e;return}Te=e=a}while(e!==null);nn=6,Te=null}function _g(e,i,a,l,u,d,M,R,G){e.cancelPendingCommit=null;do pc();while(mn!==0);if((ze&6)!==0)throw Error(r(327));if(i!==null){if(i===e.current)throw Error(r(177));if(d=i.lanes|i.childLanes,d|=Iu,Mn(e,a,d,M,R,G),e===je&&(Te=je=null,Re=0),ms=i,Ba=e,la=a,jf=d,Yf=u,og=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,tS(mt,function(){return Eg(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=I.T,I.T=null,u=X.p,X.p=2,M=ze,ze|=4;try{ky(e,i,a)}finally{ze=M,X.p=u,I.T=l}}mn=1,xg(),yg(),Sg()}}function xg(){if(mn===1){mn=0;var e=Ba,i=ms,a=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var l=X.p;X.p=2;var u=ze;ze|=4;try{$0(i,e);var d=ch,M=rm(e.containerInfo),R=d.focusedElem,G=d.selectionRange;if(M!==R&&R&&R.ownerDocument&&am(R.ownerDocument.documentElement,R)){if(G!==null&&Nu(R)){var it=G.start,vt=G.end;if(vt===void 0&&(vt=it),"selectionStart"in R)R.selectionStart=it,R.selectionEnd=Math.min(vt,R.value.length);else{var bt=R.ownerDocument||document,rt=bt&&bt.defaultView||window;if(rt.getSelection){var ft=rt.getSelection(),Jt=R.textContent.length,le=Math.min(G.start,Jt),ke=G.end===void 0?le:Math.min(G.end,Jt);!ft.extend&&le>ke&&(M=ke,ke=le,le=M);var Q=im(R,le),W=im(R,ke);if(Q&&W&&(ft.rangeCount!==1||ft.anchorNode!==Q.node||ft.anchorOffset!==Q.offset||ft.focusNode!==W.node||ft.focusOffset!==W.offset)){var nt=bt.createRange();nt.setStart(Q.node,Q.offset),ft.removeAllRanges(),le>ke?(ft.addRange(nt),ft.extend(W.node,W.offset)):(nt.setEnd(W.node,W.offset),ft.addRange(nt))}}}}for(bt=[],ft=R;ft=ft.parentNode;)ft.nodeType===1&&bt.push({element:ft,left:ft.scrollLeft,top:ft.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<bt.length;R++){var St=bt[R];St.element.scrollLeft=St.left,St.element.scrollTop=St.top}}Ac=!!lh,ch=lh=null}finally{ze=u,X.p=l,I.T=a}}e.current=i,mn=2}}function yg(){if(mn===2){mn=0;var e=Ba,i=ms,a=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var l=X.p;X.p=2;var u=ze;ze|=4;try{Y0(e,i.alternate,i)}finally{ze=u,X.p=l,I.T=a}}mn=3}}function Sg(){if(mn===4||mn===3){mn=0,O();var e=Ba,i=ms,a=la,l=og;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?mn=5:(mn=0,ms=Ba=null,Mg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(za=null),kr(a),i=i.stateNode,Bt&&typeof Bt.onCommitFiberRoot=="function")try{Bt.onCommitFiberRoot(Lt,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=I.T,u=X.p,X.p=2,I.T=null;try{for(var d=e.onRecoverableError,M=0;M<l.length;M++){var R=l[M];d(R.value,{componentStack:R.stack})}}finally{I.T=i,X.p=u}}(la&3)!==0&&pc(),zi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===Zf?Po++:(Po=0,Zf=e):Po=0,zo(0)}}function Mg(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,go(i)))}function pc(){return xg(),yg(),Sg(),Eg()}function Eg(){if(mn!==5)return!1;var e=Ba,i=jf;jf=0;var a=kr(la),l=I.T,u=X.p;try{X.p=32>a?32:a,I.T=null,a=Yf,Yf=null;var d=Ba,M=la;if(mn=0,ms=Ba=null,la=0,(ze&6)!==0)throw Error(r(331));var R=ze;if(ze|=4,ag(d.current),eg(d,d.current,M,a),ze=R,zo(0,!1),Bt&&typeof Bt.onPostCommitFiberRoot=="function")try{Bt.onPostCommitFiberRoot(Lt,d)}catch{}return!0}finally{X.p=u,I.T=l,Mg(e,i)}}function bg(e,i,a){i=si(a,i),i=wf(e.stateNode,i,2),e=Da(e,i,2),e!==null&&(Sn(e,2),zi(e))}function He(e,i,a){if(e.tag===3)bg(e,e,a);else for(;i!==null;){if(i.tag===3){bg(i,e,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(za===null||!za.has(l))){e=si(a,e),a=T0(2),l=Da(i,a,2),l!==null&&(A0(a,l,i,e),Sn(l,2),zi(l));break}}i=i.return}}function Jf(e,i,a){var l=e.pingCache;if(l===null){l=e.pingCache=new qy;var u=new Set;l.set(i,u)}else u=l.get(i),u===void 0&&(u=new Set,l.set(i,u));u.has(a)||(Xf=!0,u.add(a),e=Qy.bind(null,e,i,a),i.then(e,e))}function Qy(e,i,a){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,je===e&&(Re&a)===a&&(nn===4||nn===3&&(Re&62914560)===Re&&300>A()-lc?(ze&2)===0&&gs(e,0):Wf|=a,ps===Re&&(ps=0)),zi(e)}function Tg(e,i){i===0&&(i=fe()),e=cr(e,i),e!==null&&(Sn(e,i),zi(e))}function Jy(e){var i=e.memoizedState,a=0;i!==null&&(a=i.retryLane),Tg(e,a)}function $y(e,i){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(r(314))}l!==null&&l.delete(i),Tg(e,a)}function tS(e,i){return Ft(e,i)}var mc=null,_s=null,$f=!1,gc=!1,th=!1,Fa=0;function zi(e){e!==_s&&e.next===null&&(_s===null?mc=_s=e:_s=_s.next=e),gc=!0,$f||($f=!0,nS())}function zo(e,i){if(!th&&gc){th=!0;do for(var a=!1,l=mc;l!==null;){if(e!==0){var u=l.pendingLanes;if(u===0)var d=0;else{var M=l.suspendedLanes,R=l.pingedLanes;d=(1<<31-Yt(42|e)+1)-1,d&=u&~(M&~R),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,Cg(l,d))}else d=Re,d=gt(l,l===je?d:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(d&3)===0||kt(l,d)||(a=!0,Cg(l,d));l=l.next}while(a);th=!1}}function eS(){Ag()}function Ag(){gc=$f=!1;var e=0;Fa!==0&&hS()&&(e=Fa);for(var i=A(),a=null,l=mc;l!==null;){var u=l.next,d=wg(l,i);d===0?(l.next=null,a===null?mc=u:a.next=u,u===null&&(_s=a)):(a=l,(e!==0||(d&3)!==0)&&(gc=!0)),l=u}mn!==0&&mn!==5||zo(e),Fa!==0&&(Fa=0)}function wg(e,i){for(var a=e.suspendedLanes,l=e.pingedLanes,u=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var M=31-Yt(d),R=1<<M,G=u[M];G===-1?((R&a)===0||(R&l)!==0)&&(u[M]=oe(R,i)):G<=i&&(e.expiredLanes|=R),d&=~R}if(i=je,a=Re,a=gt(e,e===i?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===i&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&ce(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||kt(e,a)){if(i=a&-a,i===e.callbackPriority)return i;switch(l!==null&&ce(l),kr(a)){case 2:case 8:a=Ct;break;case 32:a=mt;break;case 268435456:a=Ot;break;default:a=mt}return l=Rg.bind(null,e),a=Ft(a,l),e.callbackPriority=i,e.callbackNode=a,i}return l!==null&&l!==null&&ce(l),e.callbackPriority=2,e.callbackNode=null,2}function Rg(e,i){if(mn!==0&&mn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(pc()&&e.callbackNode!==a)return null;var l=Re;return l=gt(e,e===je?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(cg(e,l,i),wg(e,A()),e.callbackNode!=null&&e.callbackNode===a?Rg.bind(null,e):null)}function Cg(e,i){if(pc())return null;cg(e,i,!0)}function nS(){pS(function(){(ze&6)!==0?Ft(dt,eS):Ag()})}function eh(){if(Fa===0){var e=is;e===0&&(e=yt,yt<<=1,(yt&261888)===0&&(yt=256)),Fa=e}return Fa}function Dg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:bl(""+e)}function Ug(e,i){var a=i.ownerDocument.createElement("input");return a.name=i.name,a.value=i.value,e.id&&a.setAttribute("form",e.id),i.parentNode.insertBefore(a,i),e=new FormData(e),a.parentNode.removeChild(a),e}function iS(e,i,a,l,u){if(i==="submit"&&a&&a.stateNode===u){var d=Dg((u[En]||null).action),M=l.submitter;M&&(i=(i=M[En]||null)?Dg(i.formAction):M.getAttribute("formAction"),i!==null&&(d=i,M=null));var R=new Rl("action","action",null,l,u);e.push({event:R,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Fa!==0){var G=M?Ug(u,M):new FormData(u);Sf(a,{pending:!0,data:G,method:u.method,action:d},null,G)}}else typeof d=="function"&&(R.preventDefault(),G=M?Ug(u,M):new FormData(u),Sf(a,{pending:!0,data:G,method:u.method,action:d},d,G))},currentTarget:u}]})}}for(var nh=0;nh<Bu.length;nh++){var ih=Bu[nh],aS=ih.toLowerCase(),rS=ih[0].toUpperCase()+ih.slice(1);Si(aS,"on"+rS)}Si(lm,"onAnimationEnd"),Si(cm,"onAnimationIteration"),Si(um,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(Sy,"onTransitionRun"),Si(My,"onTransitionStart"),Si(Ey,"onTransitionCancel"),Si(fm,"onTransitionEnd"),ae("onMouseEnter",["mouseout","mouseover"]),ae("onMouseLeave",["mouseout","mouseover"]),ae("onPointerEnter",["pointerout","pointerover"]),ae("onPointerLeave",["pointerout","pointerover"]),Zt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Zt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Zt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Zt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Zt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Zt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bo));function Lg(e,i){i=(i&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],u=l.event;l=l.listeners;t:{var d=void 0;if(i)for(var M=l.length-1;0<=M;M--){var R=l[M],G=R.instance,it=R.currentTarget;if(R=R.listener,G!==d&&u.isPropagationStopped())break t;d=R,u.currentTarget=it;try{d(u)}catch(vt){Ul(vt)}u.currentTarget=null,d=G}else for(M=0;M<l.length;M++){if(R=l[M],G=R.instance,it=R.currentTarget,R=R.listener,G!==d&&u.isPropagationStopped())break t;d=R,u.currentTarget=it;try{d(u)}catch(vt){Ul(vt)}u.currentTarget=null,d=G}}}}function Ae(e,i){var a=i[io];a===void 0&&(a=i[io]=new Set);var l=e+"__bubble";a.has(l)||(Ng(i,e,2,!1),a.add(l))}function ah(e,i,a){var l=0;i&&(l|=4),Ng(a,e,l,i)}var vc="_reactListening"+Math.random().toString(36).slice(2);function rh(e){if(!e[vc]){e[vc]=!0,Wt.forEach(function(a){a!=="selectionchange"&&(sS.has(a)||ah(a,!1,e),ah(a,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[vc]||(i[vc]=!0,ah("selectionchange",!1,i))}}function Ng(e,i,a,l){switch(lv(i)){case 2:var u=OS;break;case 8:u=PS;break;default:u=yh}a=u.bind(null,i,a,e),u=void 0,!bu||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(u=!0),l?u!==void 0?e.addEventListener(i,a,{capture:!0,passive:u}):e.addEventListener(i,a,!0):u!==void 0?e.addEventListener(i,a,{passive:u}):e.addEventListener(i,a,!1)}function sh(e,i,a,l,u){var d=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var M=l.tag;if(M===3||M===4){var R=l.stateNode.containerInfo;if(R===u)break;if(M===4)for(M=l.return;M!==null;){var G=M.tag;if((G===3||G===4)&&M.stateNode.containerInfo===u)return;M=M.return}for(;R!==null;){if(M=K(R),M===null)return;if(G=M.tag,G===5||G===6||G===26||G===27){l=d=M;continue t}R=R.parentNode}}l=l.return}Ip(function(){var it=d,vt=Mu(a),bt=[];t:{var rt=hm.get(e);if(rt!==void 0){var ft=Rl,Jt=e;switch(e){case"keypress":if(Al(a)===0)break t;case"keydown":case"keyup":ft=$x;break;case"focusin":Jt="focus",ft=Ru;break;case"focusout":Jt="blur",ft=Ru;break;case"beforeblur":case"afterblur":ft=Ru;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ft=Gp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ft=Gx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ft=ny;break;case lm:case cm:case um:ft=Xx;break;case fm:ft=ay;break;case"scroll":case"scrollend":ft=Fx;break;case"wheel":ft=sy;break;case"copy":case"cut":case"paste":ft=qx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ft=kp;break;case"toggle":case"beforetoggle":ft=ly}var le=(i&4)!==0,ke=!le&&(e==="scroll"||e==="scrollend"),Q=le?rt!==null?rt+"Capture":null:rt;le=[];for(var W=it,nt;W!==null;){var St=W;if(nt=St.stateNode,St=St.tag,St!==5&&St!==26&&St!==27||nt===null||Q===null||(St=ao(W,Q),St!=null&&le.push(Io(W,St,nt))),ke)break;W=W.return}0<le.length&&(rt=new ft(rt,Jt,null,a,vt),bt.push({event:rt,listeners:le}))}}if((i&7)===0){t:{if(rt=e==="mouseover"||e==="pointerover",ft=e==="mouseout"||e==="pointerout",rt&&a!==Su&&(Jt=a.relatedTarget||a.fromElement)&&(K(Jt)||Jt[Ma]))break t;if((ft||rt)&&(rt=vt.window===vt?vt:(rt=vt.ownerDocument)?rt.defaultView||rt.parentWindow:window,ft?(Jt=a.relatedTarget||a.toElement,ft=it,Jt=Jt?K(Jt):null,Jt!==null&&(ke=c(Jt),le=Jt.tag,Jt!==ke||le!==5&&le!==27&&le!==6)&&(Jt=null)):(ft=null,Jt=it),ft!==Jt)){if(le=Gp,St="onMouseLeave",Q="onMouseEnter",W="mouse",(e==="pointerout"||e==="pointerover")&&(le=kp,St="onPointerLeave",Q="onPointerEnter",W="pointer"),ke=ft==null?rt:ut(ft),nt=Jt==null?rt:ut(Jt),rt=new le(St,W+"leave",ft,a,vt),rt.target=ke,rt.relatedTarget=nt,St=null,K(vt)===it&&(le=new le(Q,W+"enter",Jt,a,vt),le.target=nt,le.relatedTarget=ke,St=le),ke=St,ft&&Jt)e:{for(le=oS,Q=ft,W=Jt,nt=0,St=Q;St;St=le(St))nt++;St=0;for(var se=W;se;se=le(se))St++;for(;0<nt-St;)Q=le(Q),nt--;for(;0<St-nt;)W=le(W),St--;for(;nt--;){if(Q===W||W!==null&&Q===W.alternate){le=Q;break e}Q=le(Q),W=le(W)}le=null}else le=null;ft!==null&&Og(bt,rt,ft,le,!1),Jt!==null&&ke!==null&&Og(bt,ke,Jt,le,!0)}}t:{if(rt=it?ut(it):window,ft=rt.nodeName&&rt.nodeName.toLowerCase(),ft==="select"||ft==="input"&&rt.type==="file")var Ne=Qp;else if(Zp(rt))if(Jp)Ne=_y;else{Ne=gy;var ne=my}else ft=rt.nodeName,!ft||ft.toLowerCase()!=="input"||rt.type!=="checkbox"&&rt.type!=="radio"?it&&yu(it.elementType)&&(Ne=Qp):Ne=vy;if(Ne&&(Ne=Ne(e,it))){Kp(bt,Ne,a,vt);break t}ne&&ne(e,rt,it),e==="focusout"&&it&&rt.type==="number"&&it.memoizedProps.value!=null&&pn(rt,"number",rt.value)}switch(ne=it?ut(it):window,e){case"focusin":(Zp(ne)||ne.contentEditable==="true")&&(Zr=ne,Ou=it,ho=null);break;case"focusout":ho=Ou=Zr=null;break;case"mousedown":Pu=!0;break;case"contextmenu":case"mouseup":case"dragend":Pu=!1,sm(bt,a,vt);break;case"selectionchange":if(yy)break;case"keydown":case"keyup":sm(bt,a,vt)}var _e;if(Du)t:{switch(e){case"compositionstart":var Ce="onCompositionStart";break t;case"compositionend":Ce="onCompositionEnd";break t;case"compositionupdate":Ce="onCompositionUpdate";break t}Ce=void 0}else Yr?jp(e,a)&&(Ce="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Ce="onCompositionStart");Ce&&(Xp&&a.locale!=="ko"&&(Yr||Ce!=="onCompositionStart"?Ce==="onCompositionEnd"&&Yr&&(_e=Fp()):(Ea=vt,Tu="value"in Ea?Ea.value:Ea.textContent,Yr=!0)),ne=_c(it,Ce),0<ne.length&&(Ce=new Vp(Ce,e,null,a,vt),bt.push({event:Ce,listeners:ne}),_e?Ce.data=_e:(_e=Yp(a),_e!==null&&(Ce.data=_e)))),(_e=uy?fy(e,a):hy(e,a))&&(Ce=_c(it,"onBeforeInput"),0<Ce.length&&(ne=new Vp("onBeforeInput","beforeinput",null,a,vt),bt.push({event:ne,listeners:Ce}),ne.data=_e)),iS(bt,e,it,a,vt)}Lg(bt,i)})}function Io(e,i,a){return{instance:e,listener:i,currentTarget:a}}function _c(e,i){for(var a=i+"Capture",l=[];e!==null;){var u=e,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=ao(e,a),u!=null&&l.unshift(Io(e,u,d)),u=ao(e,i),u!=null&&l.push(Io(e,u,d))),e.tag===3)return l;e=e.return}return[]}function oS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Og(e,i,a,l,u){for(var d=i._reactName,M=[];a!==null&&a!==l;){var R=a,G=R.alternate,it=R.stateNode;if(R=R.tag,G!==null&&G===l)break;R!==5&&R!==26&&R!==27||it===null||(G=it,u?(it=ao(a,d),it!=null&&M.unshift(Io(a,it,G))):u||(it=ao(a,d),it!=null&&M.push(Io(a,it,G)))),a=a.return}M.length!==0&&e.push({event:i,listeners:M})}var lS=/\r\n?/g,cS=/\u0000|\uFFFD/g;function Pg(e){return(typeof e=="string"?e:""+e).replace(lS,`
`).replace(cS,"")}function zg(e,i){return i=Pg(i),Pg(e)===i}function Ve(e,i,a,l,u,d){switch(a){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||Wr(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&Wr(e,""+l);break;case"className":Ie(e,"class",l);break;case"tabIndex":Ie(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Ie(e,a,l);break;case"style":zp(e,l,d);break;case"data":if(i!=="object"){Ie(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=bl(""+l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(i!=="input"&&Ve(e,i,"name",u.name,u,null),Ve(e,i,"formEncType",u.formEncType,u,null),Ve(e,i,"formMethod",u.formMethod,u,null),Ve(e,i,"formTarget",u.formTarget,u,null)):(Ve(e,i,"encType",u.encType,u,null),Ve(e,i,"method",u.method,u,null),Ve(e,i,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=bl(""+l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=ji);break;case"onScroll":l!=null&&Ae("scroll",e);break;case"onScrollEnd":l!=null&&Ae("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(a=l.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=bl(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""+l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":Ae("beforetoggle",e),Ae("toggle",e),qe(e,"popover",l);break;case"xlinkActuate":be(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":be(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":be(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":be(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":be(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":be(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":be(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":be(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":be(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":qe(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Bx.get(a)||a,qe(e,a,l))}}function oh(e,i,a,l,u,d){switch(a){case"style":zp(e,l,d);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(a=l.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"children":typeof l=="string"?Wr(e,l):(typeof l=="number"||typeof l=="bigint")&&Wr(e,""+l);break;case"onScroll":l!=null&&Ae("scroll",e);break;case"onScrollEnd":l!=null&&Ae("scrollend",e);break;case"onClick":l!=null&&(e.onclick=ji);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),i=a.slice(2,u?a.length-7:void 0),d=e[En]||null,d=d!=null?d[a]:null,typeof d=="function"&&e.removeEventListener(i,d,u),typeof l=="function")){typeof d!="function"&&d!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(i,l,u);break t}a in e?e[a]=l:l===!0?e.setAttribute(a,""):qe(e,a,l)}}}function Rn(e,i,a){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",e),Ae("load",e);var l=!1,u=!1,d;for(d in a)if(a.hasOwnProperty(d)){var M=a[d];if(M!=null)switch(d){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,i));default:Ve(e,i,d,M,a,null)}}u&&Ve(e,i,"srcSet",a.srcSet,a,null),l&&Ve(e,i,"src",a.src,a,null);return;case"input":Ae("invalid",e);var R=d=M=u=null,G=null,it=null;for(l in a)if(a.hasOwnProperty(l)){var vt=a[l];if(vt!=null)switch(l){case"name":u=vt;break;case"type":M=vt;break;case"checked":G=vt;break;case"defaultChecked":it=vt;break;case"value":d=vt;break;case"defaultValue":R=vt;break;case"children":case"dangerouslySetInnerHTML":if(vt!=null)throw Error(r(137,i));break;default:Ve(e,i,l,vt,a,null)}}Bn(e,d,R,G,it,M,u,!1);return;case"select":Ae("invalid",e),l=M=d=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":d=R;break;case"defaultValue":M=R;break;case"multiple":l=R;default:Ve(e,i,u,R,a,null)}i=d,a=M,e.multiple=!!l,i!=null?an(e,!!l,i,!1):a!=null&&an(e,!!l,a,!0);return;case"textarea":Ae("invalid",e),d=u=l=null;for(M in a)if(a.hasOwnProperty(M)&&(R=a[M],R!=null))switch(M){case"value":l=R;break;case"defaultValue":u=R;break;case"children":d=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(r(91));break;default:Ve(e,i,M,R,a,null)}Li(e,l,u,d);return;case"option":for(G in a)if(a.hasOwnProperty(G)&&(l=a[G],l!=null))switch(G){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Ve(e,i,G,l,a,null)}return;case"dialog":Ae("beforetoggle",e),Ae("toggle",e),Ae("cancel",e),Ae("close",e);break;case"iframe":case"object":Ae("load",e);break;case"video":case"audio":for(l=0;l<Bo.length;l++)Ae(Bo[l],e);break;case"image":Ae("error",e),Ae("load",e);break;case"details":Ae("toggle",e);break;case"embed":case"source":case"link":Ae("error",e),Ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(it in a)if(a.hasOwnProperty(it)&&(l=a[it],l!=null))switch(it){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,i));default:Ve(e,i,it,l,a,null)}return;default:if(yu(i)){for(vt in a)a.hasOwnProperty(vt)&&(l=a[vt],l!==void 0&&oh(e,i,vt,l,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(l=a[R],l!=null&&Ve(e,i,R,l,a,null))}function uS(e,i,a,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,M=null,R=null,G=null,it=null,vt=null;for(ft in a){var bt=a[ft];if(a.hasOwnProperty(ft)&&bt!=null)switch(ft){case"checked":break;case"value":break;case"defaultValue":G=bt;default:l.hasOwnProperty(ft)||Ve(e,i,ft,null,l,bt)}}for(var rt in l){var ft=l[rt];if(bt=a[rt],l.hasOwnProperty(rt)&&(ft!=null||bt!=null))switch(rt){case"type":d=ft;break;case"name":u=ft;break;case"checked":it=ft;break;case"defaultChecked":vt=ft;break;case"value":M=ft;break;case"defaultValue":R=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(r(137,i));break;default:ft!==bt&&Ve(e,i,rt,ft,l,bt)}}Ln(e,M,R,G,it,vt,d,u);return;case"select":ft=M=R=rt=null;for(d in a)if(G=a[d],a.hasOwnProperty(d)&&G!=null)switch(d){case"value":break;case"multiple":ft=G;default:l.hasOwnProperty(d)||Ve(e,i,d,null,l,G)}for(u in l)if(d=l[u],G=a[u],l.hasOwnProperty(u)&&(d!=null||G!=null))switch(u){case"value":rt=d;break;case"defaultValue":R=d;break;case"multiple":M=d;default:d!==G&&Ve(e,i,u,d,l,G)}i=R,a=M,l=ft,rt!=null?an(e,!!a,rt,!1):!!l!=!!a&&(i!=null?an(e,!!a,i,!0):an(e,!!a,a?[]:"",!1));return;case"textarea":ft=rt=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!l.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Ve(e,i,R,null,l,u)}for(M in l)if(u=l[M],d=a[M],l.hasOwnProperty(M)&&(u!=null||d!=null))switch(M){case"value":rt=u;break;case"defaultValue":ft=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==d&&Ve(e,i,M,u,l,d)}Xr(e,rt,ft);return;case"option":for(var Jt in a)if(rt=a[Jt],a.hasOwnProperty(Jt)&&rt!=null&&!l.hasOwnProperty(Jt))switch(Jt){case"selected":e.selected=!1;break;default:Ve(e,i,Jt,null,l,rt)}for(G in l)if(rt=l[G],ft=a[G],l.hasOwnProperty(G)&&rt!==ft&&(rt!=null||ft!=null))switch(G){case"selected":e.selected=rt&&typeof rt!="function"&&typeof rt!="symbol";break;default:Ve(e,i,G,rt,l,ft)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var le in a)rt=a[le],a.hasOwnProperty(le)&&rt!=null&&!l.hasOwnProperty(le)&&Ve(e,i,le,null,l,rt);for(it in l)if(rt=l[it],ft=a[it],l.hasOwnProperty(it)&&rt!==ft&&(rt!=null||ft!=null))switch(it){case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,i));break;default:Ve(e,i,it,rt,l,ft)}return;default:if(yu(i)){for(var ke in a)rt=a[ke],a.hasOwnProperty(ke)&&rt!==void 0&&!l.hasOwnProperty(ke)&&oh(e,i,ke,void 0,l,rt);for(vt in l)rt=l[vt],ft=a[vt],!l.hasOwnProperty(vt)||rt===ft||rt===void 0&&ft===void 0||oh(e,i,vt,rt,l,ft);return}}for(var Q in a)rt=a[Q],a.hasOwnProperty(Q)&&rt!=null&&!l.hasOwnProperty(Q)&&Ve(e,i,Q,null,l,rt);for(bt in l)rt=l[bt],ft=a[bt],!l.hasOwnProperty(bt)||rt===ft||rt==null&&ft==null||Ve(e,i,bt,rt,l,ft)}function Bg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function fS(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var u=a[l],d=u.transferSize,M=u.initiatorType,R=u.duration;if(d&&R&&Bg(M)){for(M=0,R=u.responseEnd,l+=1;l<a.length;l++){var G=a[l],it=G.startTime;if(it>R)break;var vt=G.transferSize,bt=G.initiatorType;vt&&Bg(bt)&&(G=G.responseEnd,M+=vt*(G<R?1:(R-it)/(G-it)))}if(--l,i+=8*(d+M)/(u.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var lh=null,ch=null;function xc(e){return e.nodeType===9?e:e.ownerDocument}function Ig(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fg(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function uh(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var fh=null;function hS(){var e=window.event;return e&&e.type==="popstate"?e===fh?!1:(fh=e,!0):(fh=null,!1)}var Hg=typeof setTimeout=="function"?setTimeout:void 0,dS=typeof clearTimeout=="function"?clearTimeout:void 0,Gg=typeof Promise=="function"?Promise:void 0,pS=typeof queueMicrotask=="function"?queueMicrotask:typeof Gg<"u"?function(e){return Gg.resolve(null).then(e).catch(mS)}:Hg;function mS(e){setTimeout(function(){throw e})}function Ha(e){return e==="head"}function Vg(e,i){var a=i,l=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(u),Ms(i);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")Fo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Fo(a);for(var d=a.firstChild;d;){var M=d.nextSibling,R=d.nodeName;d[ar]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=M}}else a==="body"&&Fo(e.ownerDocument.body);a=u}while(a);Ms(i)}function kg(e,i){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?i?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(i?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function hh(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var a=i;switch(i=i.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":hh(a),D(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function gS(e,i,a,l){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[ar])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=fi(e.nextSibling),e===null)break}return null}function vS(e,i,a){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=fi(e.nextSibling),e===null))return null;return e}function Xg(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=fi(e.nextSibling),e===null))return null;return e}function dh(e){return e.data==="$?"||e.data==="$~"}function ph(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function _S(e,i){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||a.readyState!=="loading")i();else{var l=function(){i(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function fi(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var mh=null;function Wg(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(i===0)return fi(e.nextSibling);i--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||i++}e=e.nextSibling}return null}function qg(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(i===0)return e;i--}else a!=="/$"&&a!=="/&"||i++}e=e.previousSibling}return null}function jg(e,i,a){switch(i=xc(a),e){case"html":if(e=i.documentElement,!e)throw Error(r(452));return e;case"head":if(e=i.head,!e)throw Error(r(453));return e;case"body":if(e=i.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function Fo(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);D(e)}var hi=new Map,Yg=new Set;function yc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ca=X.d;X.d={f:xS,r:yS,D:SS,C:MS,L:ES,m:bS,X:AS,S:TS,M:wS};function xS(){var e=ca.f(),i=fc();return e||i}function yS(e){var i=ct(e);i!==null&&i.tag===5&&i.type==="form"?f0(i):ca.r(e)}var xs=typeof document>"u"?null:document;function Zg(e,i,a){var l=xs;if(l&&typeof i=="string"&&i){var u=we(i);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Yg.has(u)||(Yg.add(u),e={rel:e,crossOrigin:a,href:i},l.querySelector(u)===null&&(i=l.createElement("link"),Rn(i,"link",e),wt(i),l.head.appendChild(i)))}}function SS(e){ca.D(e),Zg("dns-prefetch",e,null)}function MS(e,i){ca.C(e,i),Zg("preconnect",e,i)}function ES(e,i,a){ca.L(e,i,a);var l=xs;if(l&&e&&i){var u='link[rel="preload"][as="'+we(i)+'"]';i==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+we(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+we(a.imageSizes)+'"]')):u+='[href="'+we(e)+'"]';var d=u;switch(i){case"style":d=ys(e);break;case"script":d=Ss(e)}hi.has(d)||(e=v({rel:"preload",href:i==="image"&&a&&a.imageSrcSet?void 0:e,as:i},a),hi.set(d,e),l.querySelector(u)!==null||i==="style"&&l.querySelector(Ho(d))||i==="script"&&l.querySelector(Go(d))||(i=l.createElement("link"),Rn(i,"link",e),wt(i),l.head.appendChild(i)))}}function bS(e,i){ca.m(e,i);var a=xs;if(a&&e){var l=i&&typeof i.as=="string"?i.as:"script",u='link[rel="modulepreload"][as="'+we(l)+'"][href="'+we(e)+'"]',d=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Ss(e)}if(!hi.has(d)&&(e=v({rel:"modulepreload",href:e},i),hi.set(d,e),a.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Go(d)))return}l=a.createElement("link"),Rn(l,"link",e),wt(l),a.head.appendChild(l)}}}function TS(e,i,a){ca.S(e,i,a);var l=xs;if(l&&e){var u=J(l).hoistableStyles,d=ys(e);i=i||"default";var M=u.get(d);if(!M){var R={loading:0,preload:null};if(M=l.querySelector(Ho(d)))R.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":i},a),(a=hi.get(d))&&gh(e,a);var G=M=l.createElement("link");wt(G),Rn(G,"link",e),G._p=new Promise(function(it,vt){G.onload=it,G.onerror=vt}),G.addEventListener("load",function(){R.loading|=1}),G.addEventListener("error",function(){R.loading|=2}),R.loading|=4,Sc(M,i,l)}M={type:"stylesheet",instance:M,count:1,state:R},u.set(d,M)}}}function AS(e,i){ca.X(e,i);var a=xs;if(a&&e){var l=J(a).hoistableScripts,u=Ss(e),d=l.get(u);d||(d=a.querySelector(Go(u)),d||(e=v({src:e,async:!0},i),(i=hi.get(u))&&vh(e,i),d=a.createElement("script"),wt(d),Rn(d,"link",e),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(u,d))}}function wS(e,i){ca.M(e,i);var a=xs;if(a&&e){var l=J(a).hoistableScripts,u=Ss(e),d=l.get(u);d||(d=a.querySelector(Go(u)),d||(e=v({src:e,async:!0,type:"module"},i),(i=hi.get(u))&&vh(e,i),d=a.createElement("script"),wt(d),Rn(d,"link",e),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(u,d))}}function Kg(e,i,a,l){var u=(u=at.current)?yc(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(i=ys(a.href),a=J(u).hoistableStyles,l=a.get(i),l||(l={type:"style",instance:null,count:0,state:null},a.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ys(a.href);var d=J(u).hoistableStyles,M=d.get(e);if(M||(u=u.ownerDocument||u,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,M),(d=u.querySelector(Ho(e)))&&!d._p&&(M.instance=d,M.state.loading=5),hi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},hi.set(e,a),d||RS(u,e,a,M.state))),i&&l===null)throw Error(r(528,""));return M}if(i&&l!==null)throw Error(r(529,""));return null;case"script":return i=a.async,a=a.src,typeof a=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Ss(a),a=J(u).hoistableScripts,l=a.get(i),l||(l={type:"script",instance:null,count:0,state:null},a.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function ys(e){return'href="'+we(e)+'"'}function Ho(e){return'link[rel="stylesheet"]['+e+"]"}function Qg(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function RS(e,i,a,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),Rn(i,"link",a),wt(i),e.head.appendChild(i))}function Ss(e){return'[src="'+we(e)+'"]'}function Go(e){return"script[async]"+e}function Jg(e,i,a){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+we(a.href)+'"]');if(l)return i.instance=l,wt(l),l;var u=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),wt(l),Rn(l,"style",u),Sc(l,a.precedence,e),i.instance=l;case"stylesheet":u=ys(a.href);var d=e.querySelector(Ho(u));if(d)return i.state.loading|=4,i.instance=d,wt(d),d;l=Qg(a),(u=hi.get(u))&&gh(l,u),d=(e.ownerDocument||e).createElement("link"),wt(d);var M=d;return M._p=new Promise(function(R,G){M.onload=R,M.onerror=G}),Rn(d,"link",l),i.state.loading|=4,Sc(d,a.precedence,e),i.instance=d;case"script":return d=Ss(a.src),(u=e.querySelector(Go(d)))?(i.instance=u,wt(u),u):(l=a,(u=hi.get(d))&&(l=v({},a),vh(l,u)),e=e.ownerDocument||e,u=e.createElement("script"),wt(u),Rn(u,"link",l),e.head.appendChild(u),i.instance=u);case"void":return null;default:throw Error(r(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Sc(l,a.precedence,e));return i.instance}function Sc(e,i,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,d=u,M=0;M<l.length;M++){var R=l[M];if(R.dataset.precedence===i)d=R;else if(d!==u)break}d?d.parentNode.insertBefore(e,d.nextSibling):(i=a.nodeType===9?a.head:a,i.insertBefore(e,i.firstChild))}function gh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function vh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var Mc=null;function $g(e,i,a){if(Mc===null){var l=new Map,u=Mc=new Map;u.set(a,l)}else u=Mc,l=u.get(a),l||(l=new Map,u.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var d=a[u];if(!(d[ar]||d[ln]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var M=d.getAttribute(i)||"";M=e+M;var R=l.get(M);R?R.push(d):l.set(M,[d])}}return l}function tv(e,i,a){e=e.ownerDocument||e,e.head.insertBefore(a,i==="title"?e.querySelector("head > title"):null)}function CS(e,i,a){if(a===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return e=i.disabled,typeof i.precedence=="string"&&e==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function ev(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function DS(e,i,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=ys(l.href),d=i.querySelector(Ho(u));if(d){i=d._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=Ec.bind(e),i.then(e,e)),a.state.loading|=4,a.instance=d,wt(d);return}d=i.ownerDocument||i,l=Qg(l),(u=hi.get(u))&&gh(l,u),d=d.createElement("link"),wt(d);var M=d;M._p=new Promise(function(R,G){M.onload=R,M.onerror=G}),Rn(d,"link",l),a.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,i),(i=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ec.bind(e),i.addEventListener("load",a),i.addEventListener("error",a))}}var _h=0;function US(e,i){return e.stylesheets&&e.count===0&&Tc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&Tc(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+i);0<e.imgBytes&&_h===0&&(_h=62500*fS());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Tc(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>_h?50:800)+i);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function Ec(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Tc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var bc=null;function Tc(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bc=new Map,i.forEach(LS,e),bc=null,Ec.call(e))}function LS(e,i){if(!(i.state.loading&4)){var a=bc.get(e);if(a)var l=a.get(null);else{a=new Map,bc.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var M=u[d];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(a.set(M.dataset.precedence,M),l=M)}l&&a.set(null,l)}u=i.instance,M=u.getAttribute("data-precedence"),d=a.get(M)||l,d===l&&a.set(null,u),a.set(M,u),this.count++,l=Ec.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),d?d.parentNode.insertBefore(u,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),i.state.loading|=4}}var Vo={$$typeof:C,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function NS(e,i,a,l,u,d,M,R,G){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ge(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ge(0),this.hiddenUpdates=ge(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.incompleteTransitions=new Map}function nv(e,i,a,l,u,d,M,R,G,it,vt,bt){return e=new NS(e,i,a,M,G,it,vt,bt,R),i=1,d===!0&&(i|=24),d=Kn(3,null,null,i),e.current=d,d.stateNode=e,i=Ku(),i.refCount++,e.pooledCache=i,i.refCount++,d.memoizedState={element:l,isDehydrated:a,cache:i},tf(d),e}function iv(e){return e?(e=Jr,e):Jr}function av(e,i,a,l,u,d){u=iv(u),l.context===null?l.context=u:l.pendingContext=u,l=Ca(i),l.payload={element:a},d=d===void 0?null:d,d!==null&&(l.callback=d),a=Da(e,l,i),a!==null&&(qn(a,e,i),yo(a,e,i))}function rv(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<i?a:i}}function xh(e,i){rv(e,i),(e=e.alternate)&&rv(e,i)}function sv(e){if(e.tag===13||e.tag===31){var i=cr(e,67108864);i!==null&&qn(i,e,67108864),xh(e,67108864)}}function ov(e){if(e.tag===13||e.tag===31){var i=ei();i=Vr(i);var a=cr(e,i);a!==null&&qn(a,e,i),xh(e,i)}}var Ac=!0;function OS(e,i,a,l){var u=I.T;I.T=null;var d=X.p;try{X.p=2,yh(e,i,a,l)}finally{X.p=d,I.T=u}}function PS(e,i,a,l){var u=I.T;I.T=null;var d=X.p;try{X.p=8,yh(e,i,a,l)}finally{X.p=d,I.T=u}}function yh(e,i,a,l){if(Ac){var u=Sh(l);if(u===null)sh(e,i,l,wc,a),cv(e,l);else if(BS(u,e,i,a,l))l.stopPropagation();else if(cv(e,l),i&4&&-1<zS.indexOf(e)){for(;u!==null;){var d=ct(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var M=Tt(d.pendingLanes);if(M!==0){var R=d;for(R.pendingLanes|=2,R.entangledLanes|=2;M;){var G=1<<31-Yt(M);R.entanglements[1]|=G,M&=~G}zi(d),(ze&6)===0&&(cc=A()+500,zo(0))}}break;case 31:case 13:R=cr(d,2),R!==null&&qn(R,d,2),fc(),xh(d,2)}if(d=Sh(l),d===null&&sh(e,i,l,wc,a),d===u)break;u=d}u!==null&&l.stopPropagation()}else sh(e,i,l,null,a)}}function Sh(e){return e=Mu(e),Mh(e)}var wc=null;function Mh(e){if(wc=null,e=K(e),e!==null){var i=c(e);if(i===null)e=null;else{var a=i.tag;if(a===13){if(e=f(i),e!==null)return e;e=null}else if(a===31){if(e=h(i),e!==null)return e;e=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return wc=e,null}function lv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch($()){case dt:return 2;case Ct:return 8;case mt:case $t:return 32;case Ot:return 268435456;default:return 32}default:return 32}}var Eh=!1,Ga=null,Va=null,ka=null,ko=new Map,Xo=new Map,Xa=[],zS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function cv(e,i){switch(e){case"focusin":case"focusout":Ga=null;break;case"dragenter":case"dragleave":Va=null;break;case"mouseover":case"mouseout":ka=null;break;case"pointerover":case"pointerout":ko.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xo.delete(i.pointerId)}}function Wo(e,i,a,l,u,d){return e===null||e.nativeEvent!==d?(e={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:d,targetContainers:[u]},i!==null&&(i=ct(i),i!==null&&sv(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,u!==null&&i.indexOf(u)===-1&&i.push(u),e)}function BS(e,i,a,l,u){switch(i){case"focusin":return Ga=Wo(Ga,e,i,a,l,u),!0;case"dragenter":return Va=Wo(Va,e,i,a,l,u),!0;case"mouseover":return ka=Wo(ka,e,i,a,l,u),!0;case"pointerover":var d=u.pointerId;return ko.set(d,Wo(ko.get(d)||null,e,i,a,l,u)),!0;case"gotpointercapture":return d=u.pointerId,Xo.set(d,Wo(Xo.get(d)||null,e,i,a,l,u)),!0}return!1}function uv(e){var i=K(e.target);if(i!==null){var a=c(i);if(a!==null){if(i=a.tag,i===13){if(i=f(a),i!==null){e.blockedOn=i,no(e.priority,function(){ov(a)});return}}else if(i===31){if(i=h(a),i!==null){e.blockedOn=i,no(e.priority,function(){ov(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Rc(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var a=Sh(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Su=l,a.target.dispatchEvent(l),Su=null}else return i=ct(a),i!==null&&sv(i),e.blockedOn=a,!1;i.shift()}return!0}function fv(e,i,a){Rc(e)&&a.delete(i)}function IS(){Eh=!1,Ga!==null&&Rc(Ga)&&(Ga=null),Va!==null&&Rc(Va)&&(Va=null),ka!==null&&Rc(ka)&&(ka=null),ko.forEach(fv),Xo.forEach(fv)}function Cc(e,i){e.blockedOn===i&&(e.blockedOn=null,Eh||(Eh=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,IS)))}var Dc=null;function hv(e){Dc!==e&&(Dc=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Dc===e&&(Dc=null);for(var i=0;i<e.length;i+=3){var a=e[i],l=e[i+1],u=e[i+2];if(typeof l!="function"){if(Mh(l||a)===null)continue;break}var d=ct(a);d!==null&&(e.splice(i,3),i-=3,Sf(d,{pending:!0,data:u,method:a.method,action:l},l,u))}}))}function Ms(e){function i(G){return Cc(G,e)}Ga!==null&&Cc(Ga,e),Va!==null&&Cc(Va,e),ka!==null&&Cc(ka,e),ko.forEach(i),Xo.forEach(i);for(var a=0;a<Xa.length;a++){var l=Xa[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Xa.length&&(a=Xa[0],a.blockedOn===null);)uv(a),a.blockedOn===null&&Xa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var u=a[l],d=a[l+1],M=u[En]||null;if(typeof d=="function")M||hv(a);else if(M){var R=null;if(d&&d.hasAttribute("formAction")){if(u=d,M=d[En]||null)R=M.formAction;else if(Mh(u)!==null)continue}else R=M.action;typeof R=="function"?a[l+1]=R:(a.splice(l,3),l-=3),hv(a)}}}function dv(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(M){return u=M})},focusReset:"manual",scroll:"manual"})}function i(){u!==null&&(u(),u=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),u!==null&&(u(),u=null)}}}function bh(e){this._internalRoot=e}Uc.prototype.render=bh.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(r(409));var a=i.current,l=ei();av(a,l,e,i,null,null)},Uc.prototype.unmount=bh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;av(e.current,2,null,e,null,null),fc(),i[Ma]=null}};function Uc(e){this._internalRoot=e}Uc.prototype.unstable_scheduleHydration=function(e){if(e){var i=ir();e={blockedOn:null,target:e,priority:i};for(var a=0;a<Xa.length&&i!==0&&i<Xa[a].priority;a++);Xa.splice(a,0,e),a===0&&uv(e)}};var pv=t.version;if(pv!=="19.2.0")throw Error(r(527,pv,"19.2.0"));X.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(i),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var FS={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Lc.isDisabled&&Lc.supportsFiber)try{Lt=Lc.inject(FS),Bt=Lc}catch{}}return jo.createRoot=function(e,i){if(!o(e))throw Error(r(299));var a=!1,l="",u=S0,d=M0,M=E0;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(d=i.onCaughtError),i.onRecoverableError!==void 0&&(M=i.onRecoverableError)),i=nv(e,1,!1,null,null,a,l,null,u,d,M,dv),e[Ma]=i.current,rh(e),new bh(i)},jo.hydrateRoot=function(e,i,a){if(!o(e))throw Error(r(299));var l=!1,u="",d=S0,M=M0,R=E0,G=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(M=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(G=a.formState)),i=nv(e,1,!0,i,a??null,l,u,G,d,M,R,dv),i.context=iv(null),a=i.current,l=ei(),l=Vr(l),u=Ca(l),u.callback=null,Da(a,u,l),a=l,i.current.lanes=a,Sn(i,a),zi(i),e[Ma]=i.current,rh(e),new Uc(i)},jo.version="19.2.0",jo}var bv;function KS(){if(bv)return wh.exports;bv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),wh.exports=ZS(),wh.exports}var QS=KS();const JS=k_(QS);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),tM=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,r)=>r?r.toUpperCase():n.toLowerCase()),Tv=s=>{const t=tM(s);return t.charAt(0).toUpperCase()+t.slice(1)},X_=(...s)=>s.filter((t,n,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===n).join(" ").trim(),eM=s=>{for(const t in s)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iM=de.forwardRef(({color:s="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:f,...h},m)=>de.createElement("svg",{ref:m,...nM,width:t,height:t,stroke:s,strokeWidth:r?Number(n)*24/Number(t):n,className:X_("lucide",o),...!c&&!eM(h)&&{"aria-hidden":"true"},...h},[...f.map(([p,g])=>de.createElement(p,g)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe=(s,t)=>{const n=de.forwardRef(({className:r,...o},c)=>de.createElement(iM,{ref:c,iconNode:t,className:X_(`lucide-${$S(Tv(s))}`,`lucide-${s}`,r),...o}));return n.displayName=Tv(s),n};/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],rM=Qe("arrow-left",aM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],fp=Qe("arrow-right",sM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Qs=Qe("arrow-up-right",oM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],cM=Qe("arrow-up",lM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],fM=Qe("circle-check",uM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hM=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],dM=Qe("code-xml",hM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]],mM=Qe("command",pM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],vM=Qe("copy",gM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _M=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],xM=Qe("corner-down-left",_M);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yM=[["path",{d:"m15 15 6 6",key:"1s409w"}],["path",{d:"m15 9 6-6",key:"ko1vev"}],["path",{d:"M21 16v5h-5",key:"1ck2sf"}],["path",{d:"M21 8V3h-5",key:"1qoq8a"}],["path",{d:"M3 16v5h5",key:"1t08am"}],["path",{d:"m3 21 6-6",key:"wwnumi"}],["path",{d:"M3 8V3h5",key:"1ln10m"}],["path",{d:"M9 9 3 3",key:"v551iv"}]],SM=Qe("expand",yM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MM=[["path",{d:"M18 19a5 5 0 0 1-5-5v8",key:"sz5oeg"}],["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5",key:"1w6njk"}],["circle",{cx:"13",cy:"12",r:"2",key:"1j92g6"}],["circle",{cx:"20",cy:"19",r:"2",key:"1obnsp"}]],Av=Qe("folder-git-2",MM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],bM=Qe("github",EM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],wv=Qe("globe",TM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],wM=Qe("instagram",AM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RM=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],CM=Qe("layout-grid",RM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],W_=Qe("link-2",DM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],LM=Qe("linkedin",UM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Rv=Qe("mail",NM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],Cv=Qe("moon",OM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],zM=Qe("pause",PM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],IM=Qe("play",BM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],fu=Qe("search",FM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],GM=Qe("star",HM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Dv=Qe("sun",VM);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],vd=Qe("x",kM),Nc=({children:s})=>q.jsx("kbd",{className:"inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-slate-200 dark:border-white/[0.12] bg-slate-100/80 dark:bg-white/[0.05] px-1.5 text-[10px] font-mono text-slate-600 dark:text-neutral-300",children:s}),XM=({open:s,onClose:t,items:n,lang:r,labels:o})=>{const[c,f]=de.useState(""),[h,m]=de.useState(0),p=de.useRef(null),g=de.useRef([]),v=r==="tr"?"tr-TR":"en-US",x=de.useMemo(()=>{const E=c.trim().toLocaleLowerCase(v);return E?n.filter(b=>[b.label,b.group,b.hint??"",...b.keywords??[]].some(_=>_.toLocaleLowerCase(v).includes(E))):n},[n,v,c]),y=de.useMemo(()=>{const E=[],b=new Map;return x.forEach((S,_)=>{const L=b.get(S.group);L===void 0?(b.set(S.group,E.length),E.push({group:S.group,entries:[{item:S,flatIndex:_}]})):E[L].entries.push({item:S,flatIndex:_})}),E},[x]);return de.useEffect(()=>{if(s){const E=document.activeElement,b=document.body.style.overflow;document.body.style.overflow="hidden",f(""),m(0);const S=window.setTimeout(()=>{var _;return(_=p.current)==null?void 0:_.focus()},10);return()=>{window.clearTimeout(S),document.body.style.overflow=b,E instanceof HTMLElement&&E.focus({preventScroll:!0})}}},[s]),de.useEffect(()=>{m(0)},[c]),de.useEffect(()=>{var E;s&&((E=g.current[h])==null||E.scrollIntoView({block:"nearest"}))},[s,h,x]),de.useEffect(()=>{if(!s)return;const E=b=>{b.key==="Escape"?(b.preventDefault(),t()):b.key==="ArrowDown"?(b.preventDefault(),m(S=>x.length?(S+1)%x.length:0)):b.key==="ArrowUp"?(b.preventDefault(),m(S=>x.length?(S-1+x.length)%x.length:0)):b.key==="Enter"&&x[h]&&(b.preventDefault(),x[h].action(),t())};return window.addEventListener("keydown",E),()=>window.removeEventListener("keydown",E)},[s,x,h,t]),s?q.jsx("div",{className:"fixed inset-0 z-50 flex items-start justify-center bg-black/60 dark:bg-black/75 backdrop-blur-md px-4 pt-[12vh] sm:pt-[14vh]",onClick:t,role:"dialog","aria-modal":"true","aria-label":o.placeholder,children:q.jsxs("div",{className:"w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/[0.12] bg-white/95 dark:bg-neutral-950/95 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.65)] backdrop-blur-2xl animate-command-in",onClick:E=>E.stopPropagation(),children:[q.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-200/80 dark:border-white/[0.08] px-4 py-3.5",children:[q.jsx(fu,{size:16,className:"shrink-0 text-slate-400 dark:text-neutral-500"}),q.jsx("input",{ref:p,type:"text",value:c,onChange:E=>f(E.target.value),placeholder:o.placeholder,"aria-label":o.placeholder,className:"min-w-0 w-full bg-transparent text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-500 outline-none"}),c.length>0&&q.jsx("button",{type:"button",onClick:()=>{var E;f(""),(E=p.current)==null||E.focus()},"aria-label":o.clear,className:"rounded-md p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.07] hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer",children:q.jsx(vd,{size:14})}),q.jsxs("button",{type:"button",onClick:t,"aria-label":o.close,className:"shrink-0 rounded-md border border-slate-200 dark:border-white/[0.1] bg-slate-100/80 dark:bg-white/[0.04] px-2 py-0.5 text-[10px] font-mono text-slate-500 dark:text-neutral-400 hover:border-slate-300 dark:hover:border-white/25 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer",children:[q.jsx("span",{className:"hidden sm:inline",children:"ESC"}),q.jsx(vd,{className:"sm:hidden",size:16})]})]}),q.jsx("div",{className:"custom-scrollbar max-h-[min(23rem,58vh)] overflow-y-auto p-2",children:x.length===0?q.jsxs("div",{className:"flex flex-col items-center justify-center gap-2.5 py-12 text-center",children:[q.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.03] text-slate-400 dark:text-neutral-500",children:q.jsx(fu,{size:16})}),q.jsx("p",{className:"text-xs text-slate-500 dark:text-neutral-400",children:o.emptyText})]}):q.jsx("div",{className:"space-y-3 py-1",children:y.map(E=>q.jsxs("div",{role:"group","aria-label":E.group,children:[q.jsx("div",{className:"px-3 pb-1 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400 dark:text-neutral-500",children:E.group}),q.jsx("div",{className:"space-y-0.5",children:E.entries.map(({item:b,flatIndex:S})=>{const _=b.icon,L=S===h;return q.jsxs("button",{ref:C=>{g.current[S]=C},type:"button",onMouseEnter:()=>m(S),onClick:()=>{b.action(),t()},className:`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-all cursor-pointer ${L?"bg-slate-100/95 dark:bg-white/[0.08] text-slate-950 dark:text-white ring-1 ring-slate-200/90 dark:ring-white/[0.08]":"text-slate-700 dark:text-neutral-300 hover:bg-slate-100/60 dark:hover:bg-white/[0.04]"}`,children:[q.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[q.jsx("span",{className:`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${L?"border-slate-300 dark:border-white/25 bg-white dark:bg-white/[0.1] text-slate-950 dark:text-white":"border-slate-200/90 dark:border-white/[0.08] bg-slate-50/90 dark:bg-white/[0.03] text-slate-500 dark:text-neutral-400"}`,children:q.jsx(_,{size:14})}),q.jsxs("div",{className:"min-w-0",children:[q.jsx("div",{className:"text-[13px] font-medium truncate",children:b.label}),b.hint&&q.jsx("div",{className:"text-[11px] font-mono text-slate-400 dark:text-neutral-500 truncate",children:b.hint})]})]}),q.jsx("div",{className:"flex items-center gap-1.5 shrink-0",children:L?q.jsx("span",{className:"inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 dark:border-white/[0.14] bg-white dark:bg-white/[0.06] text-slate-800 dark:text-white",children:q.jsx(xM,{size:12})}):b.external&&q.jsx(Qs,{size:13,className:"text-slate-400 dark:text-neutral-600"})})]},b.id)})})]},E.group))})}),q.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 dark:border-white/[0.08] bg-slate-50/60 dark:bg-white/[0.015] px-4 py-2.5 text-[11px] text-slate-500 dark:text-neutral-500",children:[q.jsxs("div",{className:"hidden sm:flex items-center gap-3",children:[q.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[q.jsxs("span",{className:"inline-flex items-center gap-0.5",children:[q.jsx(Nc,{children:"↑"}),q.jsx(Nc,{children:"↓"})]}),q.jsx("span",{children:o.navigate})]}),q.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[q.jsx(Nc,{children:"↵"}),q.jsx("span",{children:o.select})]}),q.jsxs("span",{className:"hidden sm:inline-flex items-center gap-1.5",children:[q.jsx(Nc,{children:"ESC"}),q.jsx("span",{children:o.closeHint})]})]}),q.jsxs("span",{className:"font-mono text-[10px] text-slate-400 dark:text-neutral-500",children:[x.length," ",o.results]})]})]})}):null};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hp="180",WM=0,Uv=1,qM=2,q_=1,j_=2,ma=3,er=0,jn=1,_a=2,$a=0,Vs=1,Lv=2,Nv=3,Ov=4,jM=5,Dr=100,YM=101,ZM=102,KM=103,QM=104,JM=200,$M=201,t1=202,e1=203,_d=204,xd=205,n1=206,i1=207,a1=208,r1=209,s1=210,o1=211,l1=212,c1=213,u1=214,yd=0,Sd=1,Md=2,Ws=3,Ed=4,bd=5,Td=6,Ad=7,dp=0,f1=1,h1=2,tr=0,d1=1,p1=2,m1=3,g1=4,v1=5,_1=6,x1=7,Y_=300,qs=301,js=302,wd=303,Rd=304,mu=306,Cd=1e3,Nr=1001,Dd=1002,Di=1003,y1=1004,Oc=1005,_i=1006,Uh=1007,Or=1008,Gi=1009,Z_=1010,K_=1011,ll=1012,pp=1013,zr=1014,xa=1015,_l=1016,mp=1017,gp=1018,cl=1020,Q_=35902,J_=35899,$_=1021,tx=1022,Ri=1023,ul=1026,fl=1027,ex=1028,vp=1029,nx=1030,_p=1031,xp=1033,su=33776,ou=33777,lu=33778,cu=33779,Ud=35840,Ld=35841,Nd=35842,Od=35843,Pd=36196,zd=37492,Bd=37496,Id=37808,Fd=37809,Hd=37810,Gd=37811,Vd=37812,kd=37813,Xd=37814,Wd=37815,qd=37816,jd=37817,Yd=37818,Zd=37819,Kd=37820,Qd=37821,Jd=36492,$d=36494,tp=36495,ep=36283,np=36284,ip=36285,ap=36286,S1=3200,M1=3201,ix=0,E1=1,Ja="",Cn="srgb",Ys="srgb-linear",hu="linear",Xe="srgb",Es=7680,Pv=519,b1=512,T1=513,A1=514,ax=515,w1=516,R1=517,C1=518,D1=519,zv=35044,Bv="300 es",Hi=2e3,du=2001;class Js{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(n)===-1&&r[t].push(n)}hasEventListener(t,n){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(n)!==-1}removeEventListener(t,n){const r=this._listeners;if(r===void 0)return;const o=r[t];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const r=n[t.type];if(r!==void 0){t.target=this;const o=r.slice(0);for(let c=0,f=o.length;c<f;c++)o[c].call(this,t);t.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Iv=1234567;const il=Math.PI/180,hl=180/Math.PI;function Fr(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[n&63|128]+On[n>>8&255]+"-"+On[n>>16&255]+On[n>>24&255]+On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]).toLowerCase()}function Ee(s,t,n){return Math.max(t,Math.min(n,s))}function yp(s,t){return(s%t+t)%t}function U1(s,t,n,r,o){return r+(s-t)*(o-r)/(n-t)}function L1(s,t,n){return s!==t?(n-s)/(t-s):0}function al(s,t,n){return(1-n)*s+n*t}function N1(s,t,n,r){return al(s,t,1-Math.exp(-n*r))}function O1(s,t=1){return t-Math.abs(yp(s,t*2)-t)}function P1(s,t,n){return s<=t?0:s>=n?1:(s=(s-t)/(n-t),s*s*(3-2*s))}function z1(s,t,n){return s<=t?0:s>=n?1:(s=(s-t)/(n-t),s*s*s*(s*(s*6-15)+10))}function B1(s,t){return s+Math.floor(Math.random()*(t-s+1))}function I1(s,t){return s+Math.random()*(t-s)}function F1(s){return s*(.5-Math.random())}function H1(s){s!==void 0&&(Iv=s);let t=Iv+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function G1(s){return s*il}function V1(s){return s*hl}function k1(s){return(s&s-1)===0&&s!==0}function X1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function W1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function q1(s,t,n,r,o){const c=Math.cos,f=Math.sin,h=c(n/2),m=f(n/2),p=c((t+r)/2),g=f((t+r)/2),v=c((t-r)/2),x=f((t-r)/2),y=c((r-t)/2),E=f((r-t)/2);switch(o){case"XYX":s.set(h*g,m*v,m*x,h*p);break;case"YZY":s.set(m*x,h*g,m*v,h*p);break;case"ZXZ":s.set(m*v,m*x,h*g,h*p);break;case"XZX":s.set(h*g,m*E,m*y,h*p);break;case"YXY":s.set(m*y,h*g,m*E,h*p);break;case"ZYZ":s.set(m*E,m*y,h*g,h*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Is(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Fn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const rx={DEG2RAD:il,RAD2DEG:hl,generateUUID:Fr,clamp:Ee,euclideanModulo:yp,mapLinear:U1,inverseLerp:L1,lerp:al,damp:N1,pingpong:O1,smoothstep:P1,smootherstep:z1,randInt:B1,randFloat:I1,randFloatSpread:F1,seededRandom:H1,degToRad:G1,radToDeg:V1,isPowerOfTwo:k1,ceilPowerOfTwo:X1,floorPowerOfTwo:W1,setQuaternionFromProperEuler:q1,normalize:Fn,denormalize:Is};class Xt{constructor(t=0,n=0){Xt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,r=this.y,o=t.elements;return this.x=o[0]*n+o[3]*r+o[6],this.y=o[1]*n+o[4]*r+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Ee(this.x,t.x,n.x),this.y=Ee(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Ee(this.x,t,n),this.y=Ee(this.y,t,n),this}clampLength(t,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(t)/n;return Math.acos(Ee(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,r=this.y-t.y;return n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,r){return this.x=t.x+(n.x-t.x)*r,this.y=t.y+(n.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const r=Math.cos(n),o=Math.sin(n),c=this.x-t.x,f=this.y-t.y;return this.x=c*r-f*o+t.x,this.y=c*o+f*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xl{constructor(t=0,n=0,r=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=r,this._w=o}static slerpFlat(t,n,r,o,c,f,h){let m=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];const x=c[f+0],y=c[f+1],E=c[f+2],b=c[f+3];if(h===0){t[n+0]=m,t[n+1]=p,t[n+2]=g,t[n+3]=v;return}if(h===1){t[n+0]=x,t[n+1]=y,t[n+2]=E,t[n+3]=b;return}if(v!==b||m!==x||p!==y||g!==E){let S=1-h;const _=m*x+p*y+g*E+v*b,L=_>=0?1:-1,C=1-_*_;if(C>Number.EPSILON){const P=Math.sqrt(C),z=Math.atan2(P,_*L);S=Math.sin(S*z)/P,h=Math.sin(h*z)/P}const w=h*L;if(m=m*S+x*w,p=p*S+y*w,g=g*S+E*w,v=v*S+b*w,S===1-h){const P=1/Math.sqrt(m*m+p*p+g*g+v*v);m*=P,p*=P,g*=P,v*=P}}t[n]=m,t[n+1]=p,t[n+2]=g,t[n+3]=v}static multiplyQuaternionsFlat(t,n,r,o,c,f){const h=r[o],m=r[o+1],p=r[o+2],g=r[o+3],v=c[f],x=c[f+1],y=c[f+2],E=c[f+3];return t[n]=h*E+g*v+m*y-p*x,t[n+1]=m*E+g*x+p*v-h*y,t[n+2]=p*E+g*y+h*x-m*v,t[n+3]=g*E-h*v-m*x-p*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,r,o){return this._x=t,this._y=n,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const r=t._x,o=t._y,c=t._z,f=t._order,h=Math.cos,m=Math.sin,p=h(r/2),g=h(o/2),v=h(c/2),x=m(r/2),y=m(o/2),E=m(c/2);switch(f){case"XYZ":this._x=x*g*v+p*y*E,this._y=p*y*v-x*g*E,this._z=p*g*E+x*y*v,this._w=p*g*v-x*y*E;break;case"YXZ":this._x=x*g*v+p*y*E,this._y=p*y*v-x*g*E,this._z=p*g*E-x*y*v,this._w=p*g*v+x*y*E;break;case"ZXY":this._x=x*g*v-p*y*E,this._y=p*y*v+x*g*E,this._z=p*g*E+x*y*v,this._w=p*g*v-x*y*E;break;case"ZYX":this._x=x*g*v-p*y*E,this._y=p*y*v+x*g*E,this._z=p*g*E-x*y*v,this._w=p*g*v+x*y*E;break;case"YZX":this._x=x*g*v+p*y*E,this._y=p*y*v+x*g*E,this._z=p*g*E-x*y*v,this._w=p*g*v-x*y*E;break;case"XZY":this._x=x*g*v-p*y*E,this._y=p*y*v-x*g*E,this._z=p*g*E+x*y*v,this._w=p*g*v+x*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const r=n/2,o=Math.sin(r);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,r=n[0],o=n[4],c=n[8],f=n[1],h=n[5],m=n[9],p=n[2],g=n[6],v=n[10],x=r+h+v;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(g-m)*y,this._y=(c-p)*y,this._z=(f-o)*y}else if(r>h&&r>v){const y=2*Math.sqrt(1+r-h-v);this._w=(g-m)/y,this._x=.25*y,this._y=(o+f)/y,this._z=(c+p)/y}else if(h>v){const y=2*Math.sqrt(1+h-r-v);this._w=(c-p)/y,this._x=(o+f)/y,this._y=.25*y,this._z=(m+g)/y}else{const y=2*Math.sqrt(1+v-r-h);this._w=(f-o)/y,this._x=(c+p)/y,this._y=(m+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let r=t.dot(n)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,n){const r=this.angleTo(t);if(r===0)return this;const o=Math.min(1,n/r);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const r=t._x,o=t._y,c=t._z,f=t._w,h=n._x,m=n._y,p=n._z,g=n._w;return this._x=r*g+f*h+o*p-c*m,this._y=o*g+f*m+c*h-r*p,this._z=c*g+f*p+r*m-o*h,this._w=f*g-r*h-o*m-c*p,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const r=this._x,o=this._y,c=this._z,f=this._w;let h=f*t._w+r*t._x+o*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=f,this._x=r,this._y=o,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const y=1-n;return this._w=y*f+n*this._w,this._x=y*r+n*this._x,this._y=y*o+n*this._y,this._z=y*c+n*this._z,this.normalize(),this}const p=Math.sqrt(m),g=Math.atan2(p,h),v=Math.sin((1-n)*g)/p,x=Math.sin(n*g)/p;return this._w=f*v+this._w*x,this._x=r*v+this._x*x,this._y=o*v+this._y*x,this._z=c*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,n,r){return this.copy(t).slerp(n,r)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(n),c*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(t=0,n=0,r=0){j.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(t,n,r){return r===void 0&&(r=this.z),this.x=t,this.y=n,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Fv.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Fv.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,r=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[3]*r+c[6]*o,this.y=c[1]*n+c[4]*r+c[7]*o,this.z=c[2]*n+c[5]*r+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,r=this.y,o=this.z,c=t.elements,f=1/(c[3]*n+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*r+c[8]*o+c[12])*f,this.y=(c[1]*n+c[5]*r+c[9]*o+c[13])*f,this.z=(c[2]*n+c[6]*r+c[10]*o+c[14])*f,this}applyQuaternion(t){const n=this.x,r=this.y,o=this.z,c=t.x,f=t.y,h=t.z,m=t.w,p=2*(f*o-h*r),g=2*(h*n-c*o),v=2*(c*r-f*n);return this.x=n+m*p+f*v-h*g,this.y=r+m*g+h*p-c*v,this.z=o+m*v+c*g-f*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,r=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[4]*r+c[8]*o,this.y=c[1]*n+c[5]*r+c[9]*o,this.z=c[2]*n+c[6]*r+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Ee(this.x,t.x,n.x),this.y=Ee(this.y,t.y,n.y),this.z=Ee(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Ee(this.x,t,n),this.y=Ee(this.y,t,n),this.z=Ee(this.z,t,n),this}clampLength(t,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,r){return this.x=t.x+(n.x-t.x)*r,this.y=t.y+(n.y-t.y)*r,this.z=t.z+(n.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const r=t.x,o=t.y,c=t.z,f=n.x,h=n.y,m=n.z;return this.x=o*m-c*h,this.y=c*f-r*m,this.z=r*h-o*f,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const r=t.dot(this)/n;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Lh.copy(this).projectOnVector(t),this.sub(Lh)}reflect(t){return this.sub(Lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(t)/n;return Math.acos(Ee(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,r=this.y-t.y,o=this.z-t.z;return n*n+r*r+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,r){const o=Math.sin(n)*t;return this.x=o*Math.sin(r),this.y=Math.cos(n)*t,this.z=o*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,r){return this.x=t*Math.sin(n),this.y=r,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=r,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(t),this.y=n,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lh=new j,Fv=new xl;class xe{constructor(t,n,r,o,c,f,h,m,p){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,o,c,f,h,m,p)}set(t,n,r,o,c,f,h,m,p){const g=this.elements;return g[0]=t,g[1]=o,g[2]=h,g[3]=n,g[4]=c,g[5]=m,g[6]=r,g[7]=f,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,r=t.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(t,n,r){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const r=t.elements,o=n.elements,c=this.elements,f=r[0],h=r[3],m=r[6],p=r[1],g=r[4],v=r[7],x=r[2],y=r[5],E=r[8],b=o[0],S=o[3],_=o[6],L=o[1],C=o[4],w=o[7],P=o[2],z=o[5],N=o[8];return c[0]=f*b+h*L+m*P,c[3]=f*S+h*C+m*z,c[6]=f*_+h*w+m*N,c[1]=p*b+g*L+v*P,c[4]=p*S+g*C+v*z,c[7]=p*_+g*w+v*N,c[2]=x*b+y*L+E*P,c[5]=x*S+y*C+E*z,c[8]=x*_+y*w+E*N,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],r=t[1],o=t[2],c=t[3],f=t[4],h=t[5],m=t[6],p=t[7],g=t[8];return n*f*g-n*h*p-r*c*g+r*h*m+o*c*p-o*f*m}invert(){const t=this.elements,n=t[0],r=t[1],o=t[2],c=t[3],f=t[4],h=t[5],m=t[6],p=t[7],g=t[8],v=g*f-h*p,x=h*m-g*c,y=p*c-f*m,E=n*v+r*x+o*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=v*b,t[1]=(o*p-g*r)*b,t[2]=(h*r-o*f)*b,t[3]=x*b,t[4]=(g*n-o*m)*b,t[5]=(o*c-h*n)*b,t[6]=y*b,t[7]=(r*m-p*n)*b,t[8]=(f*n-r*c)*b,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,r,o,c,f,h){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*f+p*h)+f+t,-o*p,o*m,-o*(-p*f+m*h)+h+n,0,0,1),this}scale(t,n){return this.premultiply(Nh.makeScale(t,n)),this}rotate(t){return this.premultiply(Nh.makeRotation(-t)),this}translate(t,n){return this.premultiply(Nh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),r=Math.sin(t);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,r=t.elements;for(let o=0;o<9;o++)if(n[o]!==r[o])return!1;return!0}fromArray(t,n=0){for(let r=0;r<9;r++)this.elements[r]=t[r+n];return this}toArray(t=[],n=0){const r=this.elements;return t[n]=r[0],t[n+1]=r[1],t[n+2]=r[2],t[n+3]=r[3],t[n+4]=r[4],t[n+5]=r[5],t[n+6]=r[6],t[n+7]=r[7],t[n+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Nh=new xe;function sx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function dl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function j1(){const s=dl("canvas");return s.style.display="block",s}const Hv={};function pl(s){s in Hv||(Hv[s]=!0,console.warn(s))}function Y1(s,t,n){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:r()}}setTimeout(c,n)})}const Gv=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vv=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z1(){const s={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(o,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===Xe&&(o.r=ya(o.r),o.g=ya(o.g),o.b=ya(o.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===Xe&&(o.r=ks(o.r),o.g=ks(o.g),o.b=ks(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ja?hu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,f){return o.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,c){return pl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(o,c)},toWorkingColorSpace:function(o,c){return pl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(o,c)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Ys]:{primaries:t,whitePoint:r,transfer:hu,toXYZ:Gv,fromXYZ:Vv,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:r,transfer:Xe,toXYZ:Gv,fromXYZ:Vv,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),s}const Pe=Z1();function ya(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bs;class K1{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{bs===void 0&&(bs=dl("canvas")),bs.width=t.width,bs.height=t.height;const o=bs.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),r=bs}return r.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=dl("canvas");n.width=t.width,n.height=t.height;const r=n.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const o=r.getImageData(0,0,t.width,t.height),c=o.data;for(let f=0;f<c.length;f++)c[f]=ya(c[f]/255)*255;return r.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(ya(n[r]/255)*255):n[r]=ya(n[r]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Q1=0;class Sp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let f=0,h=o.length;f<h;f++)o[f].isDataTexture?c.push(Oh(o[f].image)):c.push(Oh(o[f]))}else c=Oh(o);r.url=c}return n||(t.images[this.uuid]=r),r}}function Oh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?K1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let J1=0;const Ph=new j;class Dn extends Js{constructor(t=Dn.DEFAULT_IMAGE,n=Dn.DEFAULT_MAPPING,r=Nr,o=Nr,c=_i,f=Or,h=Ri,m=Gi,p=Dn.DEFAULT_ANISOTROPY,g=Ja){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Fr(),this.name="",this.source=new Sp(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=f,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const r=t[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[n]=r}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Y_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cd:t.x=t.x-Math.floor(t.x);break;case Nr:t.x=t.x<0?0:1;break;case Dd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cd:t.y=t.y-Math.floor(t.y);break;case Nr:t.y=t.y<0?0:1;break;case Dd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Y_;Dn.DEFAULT_ANISOTROPY=1;class We{constructor(t=0,n=0,r=0,o=1){We.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,r,o){return this.x=t,this.y=n,this.z=r,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,r=this.y,o=this.z,c=this.w,f=t.elements;return this.x=f[0]*n+f[4]*r+f[8]*o+f[12]*c,this.y=f[1]*n+f[5]*r+f[9]*o+f[13]*c,this.z=f[2]*n+f[6]*r+f[10]*o+f[14]*c,this.w=f[3]*n+f[7]*r+f[11]*o+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,r,o,c;const m=t.elements,p=m[0],g=m[4],v=m[8],x=m[1],y=m[5],E=m[9],b=m[2],S=m[6],_=m[10];if(Math.abs(g-x)<.01&&Math.abs(v-b)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+x)<.1&&Math.abs(v+b)<.1&&Math.abs(E+S)<.1&&Math.abs(p+y+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const C=(p+1)/2,w=(y+1)/2,P=(_+1)/2,z=(g+x)/4,N=(v+b)/4,V=(E+S)/4;return C>w&&C>P?C<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(C),o=z/r,c=N/r):w>P?w<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(w),r=z/o,c=V/o):P<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(P),r=N/c,o=V/c),this.set(r,o,c,n),this}let L=Math.sqrt((S-E)*(S-E)+(v-b)*(v-b)+(x-g)*(x-g));return Math.abs(L)<.001&&(L=1),this.x=(S-E)/L,this.y=(v-b)/L,this.z=(x-g)/L,this.w=Math.acos((p+y+_-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Ee(this.x,t.x,n.x),this.y=Ee(this.y,t.y,n.y),this.z=Ee(this.z,t.z,n.z),this.w=Ee(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Ee(this.x,t,n),this.y=Ee(this.y,t,n),this.z=Ee(this.z,t,n),this.w=Ee(this.w,t,n),this}clampLength(t,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,r){return this.x=t.x+(n.x-t.x)*r,this.y=t.y+(n.y-t.y)*r,this.z=t.z+(n.z-t.z)*r,this.w=t.w+(n.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $1 extends Js{constructor(t=1,n=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=r.depth,this.scissor=new We(0,0,t,n),this.scissorTest=!1,this.viewport=new We(0,0,t,n);const o={width:t,height:n,depth:r.depth},c=new Dn(o);this.textures=[];const f=r.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){const n={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,r=1){if(this.width!==t||this.height!==n||this.depth!==r){this.width=t,this.height=n,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=r,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new Sp(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Br extends $1{constructor(t=1,n=1,r={}){super(t,n,r),this.isWebGLRenderTarget=!0}}class ox extends Dn{constructor(t=null,n=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:r,depth:o},this.magFilter=Di,this.minFilter=Di,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class tE extends Dn{constructor(t=null,n=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:r,depth:o},this.magFilter=Di,this.minFilter=Di,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl{constructor(t=new j(1/0,1/0,1/0),n=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,r=t.length;n<r;n+=3)this.expandByPoint(bi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,r=t.count;n<r;n++)this.expandByPoint(bi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,r=t.length;n<r;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const r=bi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(n===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)t.isMesh===!0?t.getVertexPosition(f,bi):bi.fromBufferAttribute(c,f),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pc.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Pc.copy(r.boundingBox)),Pc.applyMatrix4(t.matrixWorld),this.union(Pc)}const o=t.children;for(let c=0,f=o.length;c<f;c++)this.expandByObject(o[c],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,r;return t.normal.x>0?(n=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),n<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),zc.subVectors(this.max,Yo),Ts.subVectors(t.a,Yo),As.subVectors(t.b,Yo),ws.subVectors(t.c,Yo),qa.subVectors(As,Ts),ja.subVectors(ws,As),Mr.subVectors(Ts,ws);let n=[0,-qa.z,qa.y,0,-ja.z,ja.y,0,-Mr.z,Mr.y,qa.z,0,-qa.x,ja.z,0,-ja.x,Mr.z,0,-Mr.x,-qa.y,qa.x,0,-ja.y,ja.x,0,-Mr.y,Mr.x,0];return!zh(n,Ts,As,ws,zc)||(n=[1,0,0,0,1,0,0,0,1],!zh(n,Ts,As,ws,zc))?!1:(Bc.crossVectors(qa,ja),n=[Bc.x,Bc.y,Bc.z],zh(n,Ts,As,ws,zc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ua),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ua=[new j,new j,new j,new j,new j,new j,new j,new j],bi=new j,Pc=new yl,Ts=new j,As=new j,ws=new j,qa=new j,ja=new j,Mr=new j,Yo=new j,zc=new j,Bc=new j,Er=new j;function zh(s,t,n,r,o){for(let c=0,f=s.length-3;c<=f;c+=3){Er.fromArray(s,c);const h=o.x*Math.abs(Er.x)+o.y*Math.abs(Er.y)+o.z*Math.abs(Er.z),m=t.dot(Er),p=n.dot(Er),g=r.dot(Er);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>h)return!1}return!0}const eE=new yl,Zo=new j,Bh=new j;class Mp{constructor(t=new j,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const r=this.center;n!==void 0?r.copy(n):eE.setFromPoints(t).getCenter(r);let o=0;for(let c=0,f=t.length;c<f;c++)o=Math.max(o,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const r=this.center.distanceToSquared(t);return n.copy(t),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);const n=Zo.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),o=(r-this.radius)*.5;this.center.addScaledVector(Zo,o/r),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(Bh)),this.expandByPoint(Zo.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const fa=new j,Ih=new j,Ic=new j,Ya=new j,Fh=new j,Fc=new j,Hh=new j;class nE{constructor(t=new j,n=new j(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fa)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=fa.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(fa.copy(this.origin).addScaledVector(this.direction,n),fa.distanceToSquared(t))}distanceSqToSegment(t,n,r,o){Ih.copy(t).add(n).multiplyScalar(.5),Ic.copy(n).sub(t).normalize(),Ya.copy(this.origin).sub(Ih);const c=t.distanceTo(n)*.5,f=-this.direction.dot(Ic),h=Ya.dot(this.direction),m=-Ya.dot(Ic),p=Ya.lengthSq(),g=Math.abs(1-f*f);let v,x,y,E;if(g>0)if(v=f*m-h,x=f*h-m,E=c*g,v>=0)if(x>=-E)if(x<=E){const b=1/g;v*=b,x*=b,y=v*(v+f*x+2*h)+x*(f*v+x+2*m)+p}else x=c,v=Math.max(0,-(f*x+h)),y=-v*v+x*(x+2*m)+p;else x=-c,v=Math.max(0,-(f*x+h)),y=-v*v+x*(x+2*m)+p;else x<=-E?(v=Math.max(0,-(-f*c+h)),x=v>0?-c:Math.min(Math.max(-c,-m),c),y=-v*v+x*(x+2*m)+p):x<=E?(v=0,x=Math.min(Math.max(-c,-m),c),y=x*(x+2*m)+p):(v=Math.max(0,-(f*c+h)),x=v>0?c:Math.min(Math.max(-c,-m),c),y=-v*v+x*(x+2*m)+p);else x=f>0?-c:c,v=Math.max(0,-(f*x+h)),y=-v*v+x*(x+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Ih).addScaledVector(Ic,x),y}intersectSphere(t,n){fa.subVectors(t.center,this.origin);const r=fa.dot(this.direction),o=fa.dot(fa)-r*r,c=t.radius*t.radius;if(o>c)return null;const f=Math.sqrt(c-o),h=r-f,m=r+f;return m<0?null:h<0?this.at(m,n):this.at(h,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/n;return r>=0?r:null}intersectPlane(t,n){const r=this.distanceToPlane(t);return r===null?null:this.at(r,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let r,o,c,f,h,m;const p=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,x=this.origin;return p>=0?(r=(t.min.x-x.x)*p,o=(t.max.x-x.x)*p):(r=(t.max.x-x.x)*p,o=(t.min.x-x.x)*p),g>=0?(c=(t.min.y-x.y)*g,f=(t.max.y-x.y)*g):(c=(t.max.y-x.y)*g,f=(t.min.y-x.y)*g),r>f||c>o||((c>r||isNaN(r))&&(r=c),(f<o||isNaN(o))&&(o=f),v>=0?(h=(t.min.z-x.z)*v,m=(t.max.z-x.z)*v):(h=(t.max.z-x.z)*v,m=(t.min.z-x.z)*v),r>m||h>o)||((h>r||r!==r)&&(r=h),(m<o||o!==o)&&(o=m),o<0)?null:this.at(r>=0?r:o,n)}intersectsBox(t){return this.intersectBox(t,fa)!==null}intersectTriangle(t,n,r,o,c){Fh.subVectors(n,t),Fc.subVectors(r,t),Hh.crossVectors(Fh,Fc);let f=this.direction.dot(Hh),h;if(f>0){if(o)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Ya.subVectors(this.origin,t);const m=h*this.direction.dot(Fc.crossVectors(Ya,Fc));if(m<0)return null;const p=h*this.direction.dot(Fh.cross(Ya));if(p<0||m+p>f)return null;const g=-h*Ya.dot(Hh);return g<0?null:this.at(g/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(t,n,r,o,c,f,h,m,p,g,v,x,y,E,b,S){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,o,c,f,h,m,p,g,v,x,y,E,b,S)}set(t,n,r,o,c,f,h,m,p,g,v,x,y,E,b,S){const _=this.elements;return _[0]=t,_[4]=n,_[8]=r,_[12]=o,_[1]=c,_[5]=f,_[9]=h,_[13]=m,_[2]=p,_[6]=g,_[10]=v,_[14]=x,_[3]=y,_[7]=E,_[11]=b,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(t){const n=this.elements,r=t.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(t){const n=this.elements,r=t.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,r){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,n,r){return this.set(t.x,n.x,r.x,0,t.y,n.y,r.y,0,t.z,n.z,r.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,r=t.elements,o=1/Rs.setFromMatrixColumn(t,0).length(),c=1/Rs.setFromMatrixColumn(t,1).length(),f=1/Rs.setFromMatrixColumn(t,2).length();return n[0]=r[0]*o,n[1]=r[1]*o,n[2]=r[2]*o,n[3]=0,n[4]=r[4]*c,n[5]=r[5]*c,n[6]=r[6]*c,n[7]=0,n[8]=r[8]*f,n[9]=r[9]*f,n[10]=r[10]*f,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,r=t.x,o=t.y,c=t.z,f=Math.cos(r),h=Math.sin(r),m=Math.cos(o),p=Math.sin(o),g=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const x=f*g,y=f*v,E=h*g,b=h*v;n[0]=m*g,n[4]=-m*v,n[8]=p,n[1]=y+E*p,n[5]=x-b*p,n[9]=-h*m,n[2]=b-x*p,n[6]=E+y*p,n[10]=f*m}else if(t.order==="YXZ"){const x=m*g,y=m*v,E=p*g,b=p*v;n[0]=x+b*h,n[4]=E*h-y,n[8]=f*p,n[1]=f*v,n[5]=f*g,n[9]=-h,n[2]=y*h-E,n[6]=b+x*h,n[10]=f*m}else if(t.order==="ZXY"){const x=m*g,y=m*v,E=p*g,b=p*v;n[0]=x-b*h,n[4]=-f*v,n[8]=E+y*h,n[1]=y+E*h,n[5]=f*g,n[9]=b-x*h,n[2]=-f*p,n[6]=h,n[10]=f*m}else if(t.order==="ZYX"){const x=f*g,y=f*v,E=h*g,b=h*v;n[0]=m*g,n[4]=E*p-y,n[8]=x*p+b,n[1]=m*v,n[5]=b*p+x,n[9]=y*p-E,n[2]=-p,n[6]=h*m,n[10]=f*m}else if(t.order==="YZX"){const x=f*m,y=f*p,E=h*m,b=h*p;n[0]=m*g,n[4]=b-x*v,n[8]=E*v+y,n[1]=v,n[5]=f*g,n[9]=-h*g,n[2]=-p*g,n[6]=y*v+E,n[10]=x-b*v}else if(t.order==="XZY"){const x=f*m,y=f*p,E=h*m,b=h*p;n[0]=m*g,n[4]=-v,n[8]=p*g,n[1]=x*v+b,n[5]=f*g,n[9]=y*v-E,n[2]=E*v-y,n[6]=h*g,n[10]=b*v+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iE,t,aE)}lookAt(t,n,r){const o=this.elements;return ni.subVectors(t,n),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Za.crossVectors(r,ni),Za.lengthSq()===0&&(Math.abs(r.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Za.crossVectors(r,ni)),Za.normalize(),Hc.crossVectors(ni,Za),o[0]=Za.x,o[4]=Hc.x,o[8]=ni.x,o[1]=Za.y,o[5]=Hc.y,o[9]=ni.y,o[2]=Za.z,o[6]=Hc.z,o[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const r=t.elements,o=n.elements,c=this.elements,f=r[0],h=r[4],m=r[8],p=r[12],g=r[1],v=r[5],x=r[9],y=r[13],E=r[2],b=r[6],S=r[10],_=r[14],L=r[3],C=r[7],w=r[11],P=r[15],z=o[0],N=o[4],V=o[8],U=o[12],T=o[1],B=o[5],Y=o[9],et=o[13],ht=o[2],st=o[6],I=o[10],X=o[14],Z=o[3],ot=o[7],Rt=o[11],F=o[15];return c[0]=f*z+h*T+m*ht+p*Z,c[4]=f*N+h*B+m*st+p*ot,c[8]=f*V+h*Y+m*I+p*Rt,c[12]=f*U+h*et+m*X+p*F,c[1]=g*z+v*T+x*ht+y*Z,c[5]=g*N+v*B+x*st+y*ot,c[9]=g*V+v*Y+x*I+y*Rt,c[13]=g*U+v*et+x*X+y*F,c[2]=E*z+b*T+S*ht+_*Z,c[6]=E*N+b*B+S*st+_*ot,c[10]=E*V+b*Y+S*I+_*Rt,c[14]=E*U+b*et+S*X+_*F,c[3]=L*z+C*T+w*ht+P*Z,c[7]=L*N+C*B+w*st+P*ot,c[11]=L*V+C*Y+w*I+P*Rt,c[15]=L*U+C*et+w*X+P*F,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],r=t[4],o=t[8],c=t[12],f=t[1],h=t[5],m=t[9],p=t[13],g=t[2],v=t[6],x=t[10],y=t[14],E=t[3],b=t[7],S=t[11],_=t[15];return E*(+c*m*v-o*p*v-c*h*x+r*p*x+o*h*y-r*m*y)+b*(+n*m*y-n*p*x+c*f*x-o*f*y+o*p*g-c*m*g)+S*(+n*p*v-n*h*y-c*f*v+r*f*y+c*h*g-r*p*g)+_*(-o*h*g-n*m*v+n*h*x+o*f*v-r*f*x+r*m*g)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,r){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=r),this}invert(){const t=this.elements,n=t[0],r=t[1],o=t[2],c=t[3],f=t[4],h=t[5],m=t[6],p=t[7],g=t[8],v=t[9],x=t[10],y=t[11],E=t[12],b=t[13],S=t[14],_=t[15],L=v*S*p-b*x*p+b*m*y-h*S*y-v*m*_+h*x*_,C=E*x*p-g*S*p-E*m*y+f*S*y+g*m*_-f*x*_,w=g*b*p-E*v*p+E*h*y-f*b*y-g*h*_+f*v*_,P=E*v*m-g*b*m-E*h*x+f*b*x+g*h*S-f*v*S,z=n*L+r*C+o*w+c*P;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/z;return t[0]=L*N,t[1]=(b*x*c-v*S*c-b*o*y+r*S*y+v*o*_-r*x*_)*N,t[2]=(h*S*c-b*m*c+b*o*p-r*S*p-h*o*_+r*m*_)*N,t[3]=(v*m*c-h*x*c-v*o*p+r*x*p+h*o*y-r*m*y)*N,t[4]=C*N,t[5]=(g*S*c-E*x*c+E*o*y-n*S*y-g*o*_+n*x*_)*N,t[6]=(E*m*c-f*S*c-E*o*p+n*S*p+f*o*_-n*m*_)*N,t[7]=(f*x*c-g*m*c+g*o*p-n*x*p-f*o*y+n*m*y)*N,t[8]=w*N,t[9]=(E*v*c-g*b*c-E*r*y+n*b*y+g*r*_-n*v*_)*N,t[10]=(f*b*c-E*h*c+E*r*p-n*b*p-f*r*_+n*h*_)*N,t[11]=(g*h*c-f*v*c-g*r*p+n*v*p+f*r*y-n*h*y)*N,t[12]=P*N,t[13]=(g*b*o-E*v*o+E*r*x-n*b*x-g*r*S+n*v*S)*N,t[14]=(E*h*o-f*b*o-E*r*m+n*b*m+f*r*S-n*h*S)*N,t[15]=(f*v*o-g*h*o+g*r*m-n*v*m-f*r*x+n*h*x)*N,this}scale(t){const n=this.elements,r=t.x,o=t.y,c=t.z;return n[0]*=r,n[4]*=o,n[8]*=c,n[1]*=r,n[5]*=o,n[9]*=c,n[2]*=r,n[6]*=o,n[10]*=c,n[3]*=r,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,r,o))}makeTranslation(t,n,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),r=Math.sin(t);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),r=Math.sin(t);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const r=Math.cos(n),o=Math.sin(n),c=1-r,f=t.x,h=t.y,m=t.z,p=c*f,g=c*h;return this.set(p*f+r,p*h-o*m,p*m+o*h,0,p*h+o*m,g*h+r,g*m-o*f,0,p*m-o*h,g*m+o*f,c*m*m+r,0,0,0,0,1),this}makeScale(t,n,r){return this.set(t,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,n,r,o,c,f){return this.set(1,r,c,0,t,1,f,0,n,o,1,0,0,0,0,1),this}compose(t,n,r){const o=this.elements,c=n._x,f=n._y,h=n._z,m=n._w,p=c+c,g=f+f,v=h+h,x=c*p,y=c*g,E=c*v,b=f*g,S=f*v,_=h*v,L=m*p,C=m*g,w=m*v,P=r.x,z=r.y,N=r.z;return o[0]=(1-(b+_))*P,o[1]=(y+w)*P,o[2]=(E-C)*P,o[3]=0,o[4]=(y-w)*z,o[5]=(1-(x+_))*z,o[6]=(S+L)*z,o[7]=0,o[8]=(E+C)*N,o[9]=(S-L)*N,o[10]=(1-(x+b))*N,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,r){const o=this.elements;let c=Rs.set(o[0],o[1],o[2]).length();const f=Rs.set(o[4],o[5],o[6]).length(),h=Rs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),t.x=o[12],t.y=o[13],t.z=o[14],Ti.copy(this);const p=1/c,g=1/f,v=1/h;return Ti.elements[0]*=p,Ti.elements[1]*=p,Ti.elements[2]*=p,Ti.elements[4]*=g,Ti.elements[5]*=g,Ti.elements[6]*=g,Ti.elements[8]*=v,Ti.elements[9]*=v,Ti.elements[10]*=v,n.setFromRotationMatrix(Ti),r.x=c,r.y=f,r.z=h,this}makePerspective(t,n,r,o,c,f,h=Hi,m=!1){const p=this.elements,g=2*c/(n-t),v=2*c/(r-o),x=(n+t)/(n-t),y=(r+o)/(r-o);let E,b;if(m)E=c/(f-c),b=f*c/(f-c);else if(h===Hi)E=-(f+c)/(f-c),b=-2*f*c/(f-c);else if(h===du)E=-f/(f-c),b=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,n,r,o,c,f,h=Hi,m=!1){const p=this.elements,g=2/(n-t),v=2/(r-o),x=-(n+t)/(n-t),y=-(r+o)/(r-o);let E,b;if(m)E=1/(f-c),b=f/(f-c);else if(h===Hi)E=-2/(f-c),b=-(f+c)/(f-c);else if(h===du)E=-1/(f-c),b=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=v,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=E,p[14]=b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const n=this.elements,r=t.elements;for(let o=0;o<16;o++)if(n[o]!==r[o])return!1;return!0}fromArray(t,n=0){for(let r=0;r<16;r++)this.elements[r]=t[r+n];return this}toArray(t=[],n=0){const r=this.elements;return t[n]=r[0],t[n+1]=r[1],t[n+2]=r[2],t[n+3]=r[3],t[n+4]=r[4],t[n+5]=r[5],t[n+6]=r[6],t[n+7]=r[7],t[n+8]=r[8],t[n+9]=r[9],t[n+10]=r[10],t[n+11]=r[11],t[n+12]=r[12],t[n+13]=r[13],t[n+14]=r[14],t[n+15]=r[15],t}}const Rs=new j,Ti=new tn,iE=new j(0,0,0),aE=new j(1,1,1),Za=new j,Hc=new j,ni=new j,kv=new tn,Xv=new xl;class Vi{constructor(t=0,n=0,r=0,o=Vi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,r,o=this._order){return this._x=t,this._y=n,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,r=!0){const o=t.elements,c=o[0],f=o[4],h=o[8],m=o[1],p=o[5],g=o[9],v=o[2],x=o[6],y=o[10];switch(n){case"XYZ":this._y=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Ee(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(Ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,r){return kv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kv,n,r)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Xv.setFromEuler(this),this.setFromQuaternion(Xv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vi.DEFAULT_ORDER="XYZ";class lx{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rE=0;const Wv=new j,Cs=new xl,ha=new tn,Gc=new j,Ko=new j,sE=new j,oE=new xl,qv=new j(1,0,0),jv=new j(0,1,0),Yv=new j(0,0,1),Zv={type:"added"},lE={type:"removed"},Ds={type:"childadded",child:null},Gh={type:"childremoved",child:null};class Un extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();const t=new j,n=new Vi,r=new xl,o=new j(1,1,1);function c(){r.setFromEuler(n,!1)}function f(){n.setFromQuaternion(r,void 0,!1)}n._onChange(c),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new tn},normalMatrix:{value:new xe}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Cs.setFromAxisAngle(t,n),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,n){return Cs.setFromAxisAngle(t,n),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(qv,t)}rotateY(t){return this.rotateOnAxis(jv,t)}rotateZ(t){return this.rotateOnAxis(Yv,t)}translateOnAxis(t,n){return Wv.copy(t).applyQuaternion(this.quaternion),this.position.add(Wv.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(qv,t)}translateY(t){return this.translateOnAxis(jv,t)}translateZ(t){return this.translateOnAxis(Yv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ha.copy(this.matrixWorld).invert())}lookAt(t,n,r){t.isVector3?Gc.copy(t):Gc.set(t,n,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ha.lookAt(Ko,Gc,this.up):ha.lookAt(Gc,Ko,this.up),this.quaternion.setFromRotationMatrix(ha),o&&(ha.extractRotation(o.matrixWorld),Cs.setFromRotationMatrix(ha),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zv),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(lE),Gh.child=t,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ha.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ha.multiply(t.parent.matrixWorld)),t.applyMatrix4(ha),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zv),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let r=0,o=this.children.length;r<o;r++){const f=this.children[r].getObjectByProperty(t,n);if(f!==void 0)return f}}getObjectsByProperty(t,n,r=[]){this[t]===n&&r.push(this);const o=this.children;for(let c=0,f=o.length;c<f;c++)o[c].getObjectsByProperty(t,n,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,sE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,oE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateMatrixWorld(t)}updateWorldMatrix(t,n){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,f=o.length;c<f;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",r={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const v=m[p];c(t.shapes,v)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(t.materials,this.material[m]));o.material=h}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];o.animations.push(c(t.animations,m))}}if(n){const h=f(t.geometries),m=f(t.materials),p=f(t.textures),g=f(t.images),v=f(t.shapes),x=f(t.skeletons),y=f(t.animations),E=f(t.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),x.length>0&&(r.skeletons=x),y.length>0&&(r.animations=y),E.length>0&&(r.nodes=E)}return r.object=o,r;function f(h){const m=[];for(const p in h){const g=h[p];delete g.metadata,m.push(g)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let r=0;r<t.children.length;r++){const o=t.children[r];this.add(o.clone())}return this}}Un.DEFAULT_UP=new j(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new j,da=new j,Vh=new j,pa=new j,Us=new j,Ls=new j,Kv=new j,kh=new j,Xh=new j,Wh=new j,qh=new We,jh=new We,Yh=new We;class wi{constructor(t=new j,n=new j,r=new j){this.a=t,this.b=n,this.c=r}static getNormal(t,n,r,o){o.subVectors(r,n),Ai.subVectors(t,n),o.cross(Ai);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,n,r,o,c){Ai.subVectors(o,n),da.subVectors(r,n),Vh.subVectors(t,n);const f=Ai.dot(Ai),h=Ai.dot(da),m=Ai.dot(Vh),p=da.dot(da),g=da.dot(Vh),v=f*p-h*h;if(v===0)return c.set(0,0,0),null;const x=1/v,y=(p*m-h*g)*x,E=(f*g-h*m)*x;return c.set(1-y-E,E,y)}static containsPoint(t,n,r,o){return this.getBarycoord(t,n,r,o,pa)===null?!1:pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(t,n,r,o,c,f,h,m){return this.getBarycoord(t,n,r,o,pa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,pa.x),m.addScaledVector(f,pa.y),m.addScaledVector(h,pa.z),m)}static getInterpolatedAttribute(t,n,r,o,c,f){return qh.setScalar(0),jh.setScalar(0),Yh.setScalar(0),qh.fromBufferAttribute(t,n),jh.fromBufferAttribute(t,r),Yh.fromBufferAttribute(t,o),f.setScalar(0),f.addScaledVector(qh,c.x),f.addScaledVector(jh,c.y),f.addScaledVector(Yh,c.z),f}static isFrontFacing(t,n,r,o){return Ai.subVectors(r,n),da.subVectors(t,n),Ai.cross(da).dot(o)<0}set(t,n,r){return this.a.copy(t),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(t,n,r,o){return this.a.copy(t[n]),this.b.copy(t[r]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,r,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),da.subVectors(this.a,this.b),Ai.cross(da).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return wi.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,o,c){return wi.getInterpolation(t,this.a,this.b,this.c,n,r,o,c)}containsPoint(t){return wi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const r=this.a,o=this.b,c=this.c;let f,h;Us.subVectors(o,r),Ls.subVectors(c,r),kh.subVectors(t,r);const m=Us.dot(kh),p=Ls.dot(kh);if(m<=0&&p<=0)return n.copy(r);Xh.subVectors(t,o);const g=Us.dot(Xh),v=Ls.dot(Xh);if(g>=0&&v<=g)return n.copy(o);const x=m*v-g*p;if(x<=0&&m>=0&&g<=0)return f=m/(m-g),n.copy(r).addScaledVector(Us,f);Wh.subVectors(t,c);const y=Us.dot(Wh),E=Ls.dot(Wh);if(E>=0&&y<=E)return n.copy(c);const b=y*p-m*E;if(b<=0&&p>=0&&E<=0)return h=p/(p-E),n.copy(r).addScaledVector(Ls,h);const S=g*E-y*v;if(S<=0&&v-g>=0&&y-E>=0)return Kv.subVectors(c,o),h=(v-g)/(v-g+(y-E)),n.copy(o).addScaledVector(Kv,h);const _=1/(S+b+x);return f=b*_,h=x*_,n.copy(r).addScaledVector(Us,f).addScaledVector(Ls,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ka={h:0,s:0,l:0},Vc={h:0,s:0,l:0};function Zh(s,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(t-s)*6*n:n<1/2?t:n<2/3?s+(t-s)*6*(2/3-n):s}class Ue{constructor(t,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,r)}set(t,n,r){if(n===void 0&&r===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,n),this}setRGB(t,n,r,o=Pe.workingColorSpace){return this.r=t,this.g=n,this.b=r,Pe.colorSpaceToWorking(this,o),this}setHSL(t,n,r,o=Pe.workingColorSpace){if(t=yp(t,1),n=Ee(n,0,1),r=Ee(r,0,1),n===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+n):r+n-r*n,f=2*r-c;this.r=Zh(f,c,t+1/3),this.g=Zh(f,c,t),this.b=Zh(f,c,t-1/3)}return Pe.colorSpaceToWorking(this,o),this}setStyle(t,n=Cn){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=o[1],h=o[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(f===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Cn){const r=cx[t.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ya(t.r),this.g=ya(t.g),this.b=ya(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Pe.workingToColorSpace(Pn.copy(this),t),Math.round(Ee(Pn.r*255,0,255))*65536+Math.round(Ee(Pn.g*255,0,255))*256+Math.round(Ee(Pn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Pe.workingColorSpace){Pe.workingToColorSpace(Pn.copy(this),n);const r=Pn.r,o=Pn.g,c=Pn.b,f=Math.max(r,o,c),h=Math.min(r,o,c);let m,p;const g=(h+f)/2;if(h===f)m=0,p=0;else{const v=f-h;switch(p=g<=.5?v/(f+h):v/(2-f-h),f){case r:m=(o-c)/v+(o<c?6:0);break;case o:m=(c-r)/v+2;break;case c:m=(r-o)/v+4;break}m/=6}return t.h=m,t.s=p,t.l=g,t}getRGB(t,n=Pe.workingColorSpace){return Pe.workingToColorSpace(Pn.copy(this),n),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Cn){Pe.workingToColorSpace(Pn.copy(this),t);const n=Pn.r,r=Pn.g,o=Pn.b;return t!==Cn?`color(${t} ${n.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(t,n,r){return this.getHSL(Ka),this.setHSL(Ka.h+t,Ka.s+n,Ka.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,r){return this.r=t.r+(n.r-t.r)*r,this.g=t.g+(n.g-t.g)*r,this.b=t.b+(n.b-t.b)*r,this}lerpHSL(t,n){this.getHSL(Ka),t.getHSL(Vc);const r=al(Ka.h,Vc.h,n),o=al(Ka.s,Vc.s,n),c=al(Ka.l,Vc.l,n);return this.setHSL(r,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,r=this.g,o=this.b,c=t.elements;return this.r=c[0]*n+c[3]*r+c[6]*o,this.g=c[1]*n+c[4]*r+c[7]*o,this.b=c[2]*n+c[5]*r+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Ue;Ue.NAMES=cx;let cE=0;class Sl extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Vs,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_d,this.blendDst=xd,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const r=t[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[n]=r}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(r.blending=this.blending),this.side!==er&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==_d&&(r.blendSrc=this.blendSrc),this.blendDst!==xd&&(r.blendDst=this.blendDst),this.blendEquation!==Dr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const f=[];for(const h in c){const m=c[h];delete m.metadata,f.push(m)}return f}if(n){const c=o(t.textures),f=o(t.images);c.length>0&&(r.textures=c),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let r=null;if(n!==null){const o=n.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=n[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ai extends Sl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const dn=new j,kc=new Xt;let uE=0;class xi{constructor(t,n,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uE++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=r,this.usage=zv,this.updateRanges=[],this.gpuType=xa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,r){t*=this.itemSize,r*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=n.array[r+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)kc.fromBufferAttribute(this,n),kc.applyMatrix3(t),this.setXY(n,kc.x,kc.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix3(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let n=0,r=this.count;n<r;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix4(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let n=0,r=this.count;n<r;n++)dn.fromBufferAttribute(this,n),dn.applyNormalMatrix(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let n=0,r=this.count;n<r;n++)dn.fromBufferAttribute(this,n),dn.transformDirection(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let r=this.array[t*this.itemSize+n];return this.normalized&&(r=Is(r,this.array)),r}setComponent(t,n,r){return this.normalized&&(r=Fn(r,this.array)),this.array[t*this.itemSize+n]=r,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Is(n,this.array)),n}setX(t,n){return this.normalized&&(n=Fn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Is(n,this.array)),n}setY(t,n){return this.normalized&&(n=Fn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Is(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Fn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Is(n,this.array)),n}setW(t,n){return this.normalized&&(n=Fn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,r){return t*=this.itemSize,this.normalized&&(n=Fn(n,this.array),r=Fn(r,this.array)),this.array[t+0]=n,this.array[t+1]=r,this}setXYZ(t,n,r,o){return t*=this.itemSize,this.normalized&&(n=Fn(n,this.array),r=Fn(r,this.array),o=Fn(o,this.array)),this.array[t+0]=n,this.array[t+1]=r,this.array[t+2]=o,this}setXYZW(t,n,r,o,c){return t*=this.itemSize,this.normalized&&(n=Fn(n,this.array),r=Fn(r,this.array),o=Fn(o,this.array),c=Fn(c,this.array)),this.array[t+0]=n,this.array[t+1]=r,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zv&&(t.usage=this.usage),t}}class ux extends xi{constructor(t,n,r){super(new Uint16Array(t),n,r)}}class fx extends xi{constructor(t,n,r){super(new Uint32Array(t),n,r)}}class zn extends xi{constructor(t,n,r){super(new Float32Array(t),n,r)}}let fE=0;const di=new tn,Kh=new Un,Ns=new j,ii=new yl,Qo=new yl,yn=new j;class yi extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fE++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sx(t)?fx:ux)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,r=0){this.groups.push({start:t,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new xe().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,n,r){return di.makeTranslation(t,n,r),this.applyMatrix4(di),this}scale(t,n,r){return di.makeScale(t,n,r),this.applyMatrix4(di),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let o=0,c=t.length;o<c;o++){const f=t[o];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new zn(r,3))}else{const r=Math.min(t.length,n.count);for(let o=0;o<r;o++){const c=t[o];n.setXYZ(o,c.x,c.y,c.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const c=n[r];ii.setFromBufferAttribute(c),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mp);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){const r=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),n)for(let c=0,f=n.length;c<f;c++){const h=n[c];Qo.setFromBufferAttribute(h),this.morphTargetsRelative?(yn.addVectors(ii.min,Qo.min),ii.expandByPoint(yn),yn.addVectors(ii.max,Qo.max),ii.expandByPoint(yn)):(ii.expandByPoint(Qo.min),ii.expandByPoint(Qo.max))}ii.getCenter(r);let o=0;for(let c=0,f=t.count;c<f;c++)yn.fromBufferAttribute(t,c),o=Math.max(o,r.distanceToSquared(yn));if(n)for(let c=0,f=n.length;c<f;c++){const h=n[c],m=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)yn.fromBufferAttribute(h,p),m&&(Ns.fromBufferAttribute(t,p),yn.add(Ns)),o=Math.max(o,r.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xi(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),h=[],m=[];for(let V=0;V<r.count;V++)h[V]=new j,m[V]=new j;const p=new j,g=new j,v=new j,x=new Xt,y=new Xt,E=new Xt,b=new j,S=new j;function _(V,U,T){p.fromBufferAttribute(r,V),g.fromBufferAttribute(r,U),v.fromBufferAttribute(r,T),x.fromBufferAttribute(c,V),y.fromBufferAttribute(c,U),E.fromBufferAttribute(c,T),g.sub(p),v.sub(p),y.sub(x),E.sub(x);const B=1/(y.x*E.y-E.x*y.y);isFinite(B)&&(b.copy(g).multiplyScalar(E.y).addScaledVector(v,-y.y).multiplyScalar(B),S.copy(v).multiplyScalar(y.x).addScaledVector(g,-E.x).multiplyScalar(B),h[V].add(b),h[U].add(b),h[T].add(b),m[V].add(S),m[U].add(S),m[T].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let V=0,U=L.length;V<U;++V){const T=L[V],B=T.start,Y=T.count;for(let et=B,ht=B+Y;et<ht;et+=3)_(t.getX(et+0),t.getX(et+1),t.getX(et+2))}const C=new j,w=new j,P=new j,z=new j;function N(V){P.fromBufferAttribute(o,V),z.copy(P);const U=h[V];C.copy(U),C.sub(P.multiplyScalar(P.dot(U))).normalize(),w.crossVectors(z,U);const B=w.dot(m[V])<0?-1:1;f.setXYZW(V,C.x,C.y,C.z,B)}for(let V=0,U=L.length;V<U;++V){const T=L[V],B=T.start,Y=T.count;for(let et=B,ht=B+Y;et<ht;et+=3)N(t.getX(et+0)),N(t.getX(et+1)),N(t.getX(et+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new xi(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let x=0,y=r.count;x<y;x++)r.setXYZ(x,0,0,0);const o=new j,c=new j,f=new j,h=new j,m=new j,p=new j,g=new j,v=new j;if(t)for(let x=0,y=t.count;x<y;x+=3){const E=t.getX(x+0),b=t.getX(x+1),S=t.getX(x+2);o.fromBufferAttribute(n,E),c.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),g.subVectors(f,c),v.subVectors(o,c),g.cross(v),h.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),p.fromBufferAttribute(r,S),h.add(g),m.add(g),p.add(g),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(b,m.x,m.y,m.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let x=0,y=n.count;x<y;x+=3)o.fromBufferAttribute(n,x+0),c.fromBufferAttribute(n,x+1),f.fromBufferAttribute(n,x+2),g.subVectors(f,c),v.subVectors(o,c),g.cross(v),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,r=t.count;n<r;n++)yn.fromBufferAttribute(t,n),yn.normalize(),t.setXYZ(n,yn.x,yn.y,yn.z)}toNonIndexed(){function t(h,m){const p=h.array,g=h.itemSize,v=h.normalized,x=new p.constructor(m.length*g);let y=0,E=0;for(let b=0,S=m.length;b<S;b++){h.isInterleavedBufferAttribute?y=m[b]*h.data.stride+h.offset:y=m[b]*g;for(let _=0;_<g;_++)x[E++]=p[y++]}return new xi(x,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new yi,r=this.index.array,o=this.attributes;for(const h in o){const m=o[h],p=t(m,r);n.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let g=0,v=p.length;g<v;g++){const x=p[g],y=t(x,r);m.push(y)}n.morphAttributes[h]=m}n.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,m=f.length;h<m;h++){const p=f[h];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const m in r){const p=r[m];t.data.attributes[m]=p.toJSON(t.data)}const o={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let v=0,x=p.length;v<x;v++){const y=p[v];g.push(y.toJSON(t.data))}g.length>0&&(o[m]=g,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const o=t.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(n))}const c=t.morphAttributes;for(const p in c){const g=[],v=c[p];for(let x=0,y=v.length;x<y;x++)g.push(v[x].clone(n));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let p=0,g=f.length;p<g;p++){const v=f[p];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qv=new tn,br=new nE,Xc=new Mp,Jv=new j,Wc=new j,qc=new j,jc=new j,Qh=new j,Yc=new j,$v=new j,Zc=new j;class Ci extends Un{constructor(t=new yi,n=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=o.length;c<f;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,n){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,f=r.morphTargetsRelative;n.fromBufferAttribute(o,t);const h=this.morphTargetInfluences;if(c&&h){Yc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const g=h[m],v=c[m];g!==0&&(Qh.fromBufferAttribute(v,t),f?Yc.addScaledVector(Qh,g):Yc.addScaledVector(Qh.sub(n),g))}n.add(Yc)}return n}raycast(t,n){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Xc.copy(r.boundingSphere),Xc.applyMatrix4(c),br.copy(t.ray).recast(t.near),!(Xc.containsPoint(br.origin)===!1&&(br.intersectSphere(Xc,Jv)===null||br.origin.distanceToSquared(Jv)>(t.far-t.near)**2))&&(Qv.copy(c).invert(),br.copy(t.ray).applyMatrix4(Qv),!(r.boundingBox!==null&&br.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,n,br)))}_computeIntersections(t,n,r){let o;const c=this.geometry,f=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,x=c.groups,y=c.drawRange;if(h!==null)if(Array.isArray(f))for(let E=0,b=x.length;E<b;E++){const S=x[E],_=f[S.materialIndex],L=Math.max(S.start,y.start),C=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let w=L,P=C;w<P;w+=3){const z=h.getX(w),N=h.getX(w+1),V=h.getX(w+2);o=Kc(this,_,t,r,p,g,v,z,N,V),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,y.start),b=Math.min(h.count,y.start+y.count);for(let S=E,_=b;S<_;S+=3){const L=h.getX(S),C=h.getX(S+1),w=h.getX(S+2);o=Kc(this,f,t,r,p,g,v,L,C,w),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}else if(m!==void 0)if(Array.isArray(f))for(let E=0,b=x.length;E<b;E++){const S=x[E],_=f[S.materialIndex],L=Math.max(S.start,y.start),C=Math.min(m.count,Math.min(S.start+S.count,y.start+y.count));for(let w=L,P=C;w<P;w+=3){const z=w,N=w+1,V=w+2;o=Kc(this,_,t,r,p,g,v,z,N,V),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,y.start),b=Math.min(m.count,y.start+y.count);for(let S=E,_=b;S<_;S+=3){const L=S,C=S+1,w=S+2;o=Kc(this,f,t,r,p,g,v,L,C,w),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}}}function hE(s,t,n,r,o,c,f,h){let m;if(t.side===jn?m=r.intersectTriangle(f,c,o,!0,h):m=r.intersectTriangle(o,c,f,t.side===er,h),m===null)return null;Zc.copy(h),Zc.applyMatrix4(s.matrixWorld);const p=n.ray.origin.distanceTo(Zc);return p<n.near||p>n.far?null:{distance:p,point:Zc.clone(),object:s}}function Kc(s,t,n,r,o,c,f,h,m,p){s.getVertexPosition(h,Wc),s.getVertexPosition(m,qc),s.getVertexPosition(p,jc);const g=hE(s,t,n,r,Wc,qc,jc,$v);if(g){const v=new j;wi.getBarycoord($v,Wc,qc,jc,v),o&&(g.uv=wi.getInterpolatedAttribute(o,h,m,p,v,new Xt)),c&&(g.uv1=wi.getInterpolatedAttribute(c,h,m,p,v,new Xt)),f&&(g.normal=wi.getInterpolatedAttribute(f,h,m,p,v,new j),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:h,b:m,c:p,normal:new j,materialIndex:0};wi.getNormal(Wc,qc,jc,x.normal),g.face=x,g.barycoord=v}return g}class Hr extends yi{constructor(t=1,n=1,r=1,o=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:r,widthSegments:o,heightSegments:c,depthSegments:f};const h=this;o=Math.floor(o),c=Math.floor(c),f=Math.floor(f);const m=[],p=[],g=[],v=[];let x=0,y=0;E("z","y","x",-1,-1,r,n,t,f,c,0),E("z","y","x",1,-1,r,n,-t,f,c,1),E("x","z","y",1,1,t,r,n,o,f,2),E("x","z","y",1,-1,t,r,-n,o,f,3),E("x","y","z",1,-1,t,n,r,o,c,4),E("x","y","z",-1,-1,t,n,-r,o,c,5),this.setIndex(m),this.setAttribute("position",new zn(p,3)),this.setAttribute("normal",new zn(g,3)),this.setAttribute("uv",new zn(v,2));function E(b,S,_,L,C,w,P,z,N,V,U){const T=w/N,B=P/V,Y=w/2,et=P/2,ht=z/2,st=N+1,I=V+1;let X=0,Z=0;const ot=new j;for(let Rt=0;Rt<I;Rt++){const F=Rt*B-et;for(let tt=0;tt<st;tt++){const Et=tt*T-Y;ot[b]=Et*L,ot[S]=F*C,ot[_]=ht,p.push(ot.x,ot.y,ot.z),ot[b]=0,ot[S]=0,ot[_]=z>0?1:-1,g.push(ot.x,ot.y,ot.z),v.push(tt/N),v.push(1-Rt/V),X+=1}}for(let Rt=0;Rt<V;Rt++)for(let F=0;F<N;F++){const tt=x+F+st*Rt,Et=x+F+st*(Rt+1),Nt=x+(F+1)+st*(Rt+1),Vt=x+(F+1)+st*Rt;m.push(tt,Et,Vt),m.push(Et,Nt,Vt),Z+=6}h.addGroup(y,Z,U),y+=Z,x+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zs(s){const t={};for(const n in s){t[n]={};for(const r in s[n]){const o=s[n][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][r]=null):t[n][r]=o.clone():Array.isArray(o)?t[n][r]=o.slice():t[n][r]=o}}return t}function Hn(s){const t={};for(let n=0;n<s.length;n++){const r=Zs(s[n]);for(const o in r)t[o]=r[o]}return t}function dE(s){const t=[];for(let n=0;n<s.length;n++)t.push(s[n].clone());return t}function hx(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}const pE={clone:Zs,merge:Hn};var mE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nr extends Sl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mE,this.fragmentShader=gE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=dE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const f=this.uniforms[o].value;f&&f.isTexture?n.uniforms[o]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?n.uniforms[o]={type:"c",value:f.getHex()}:f&&f.isVector2?n.uniforms[o]={type:"v2",value:f.toArray()}:f&&f.isVector3?n.uniforms[o]={type:"v3",value:f.toArray()}:f&&f.isVector4?n.uniforms[o]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?n.uniforms[o]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?n.uniforms[o]={type:"m4",value:f.toArray()}:n.uniforms[o]={value:f}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class dx extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qa=new j,t_=new Xt,e_=new Xt;class vi extends dx{constructor(t=50,n=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=hl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,r){Qa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qa.x,Qa.y).multiplyScalar(-t/Qa.z),Qa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Qa.x,Qa.y).multiplyScalar(-t/Qa.z)}getViewSize(t,n){return this.getViewBounds(t,t_,e_),n.subVectors(e_,t_)}setViewOffset(t,n,r,o,c,f){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(il*.5*this.fov)/this.zoom,r=2*n,o=this.aspect*r,c=-.5*o;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,p=f.fullHeight;c+=f.offsetX*o/m,n-=f.offsetY*r/p,o*=f.width/m,r*=f.height/p}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Os=-90,Ps=1;class vE extends Un{constructor(t,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new vi(Os,Ps,t,n);o.layers=this.layers,this.add(o);const c=new vi(Os,Ps,t,n);c.layers=this.layers,this.add(c);const f=new vi(Os,Ps,t,n);f.layers=this.layers,this.add(f);const h=new vi(Os,Ps,t,n);h.layers=this.layers,this.add(h);const m=new vi(Os,Ps,t,n);m.layers=this.layers,this.add(m);const p=new vi(Os,Ps,t,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[r,o,c,f,h,m]=n;for(const p of n)this.remove(p);if(t===Hi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===du)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of n)this.add(p),p.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,m,p,g]=this.children,v=t.getRenderTarget(),x=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,o),t.render(n,c),t.setRenderTarget(r,1,o),t.render(n,f),t.setRenderTarget(r,2,o),t.render(n,h),t.setRenderTarget(r,3,o),t.render(n,m),t.setRenderTarget(r,4,o),t.render(n,p),r.texture.generateMipmaps=b,t.setRenderTarget(r,5,o),t.render(n,g),t.setRenderTarget(v,x,y),t.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class px extends Dn{constructor(t=[],n=qs,r,o,c,f,h,m,p,g){super(t,n,r,o,c,f,h,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _E extends Br{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},o=[r,r,r,r,r,r];this.texture=new px(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Hr(5,5,5),c=new nr({name:"CubemapFromEquirect",uniforms:Zs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:jn,blending:$a});c.uniforms.tEquirect.value=n;const f=new Ci(o,c),h=n.minFilter;return n.minFilter===Or&&(n.minFilter=_i),new vE(1,10,this).update(t,f),n.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(t,n=!0,r=!0,o=!0){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(n,r,o);t.setRenderTarget(c)}}class Fs extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xE={type:"move"};class Jh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const r of t.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,r){let o=null,c=null,f=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(p&&t.hand){f=!0;for(const b of t.hand.values()){const S=n.getJointPose(b,r),_=this._getHandJoint(p,b);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const g=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],x=g.position.distanceTo(v.position),y=.02,E=.005;p.inputState.pinching&&x>y+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&x<=y-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=n.getPose(t.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(o=n.getPose(t.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(xE)))}return h!==null&&(h.visible=o!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const r=new Fs;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[n.jointName]=r,t.add(r)}return t.joints[n.jointName]}}class yE extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const $h=new j,SE=new j,ME=new xe;class Rr{constructor(t=new j(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,r,o){return this.normal.set(t,n,r),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,r){const o=$h.subVectors(r,n).cross(SE.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const r=t.delta($h),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return n<0&&r>0||r<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const r=n||ME.getNormalMatrix(t),o=this.coplanarPoint($h).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tr=new Mp,EE=new Xt(.5,.5),Qc=new j;class Ep{constructor(t=new Rr,n=new Rr,r=new Rr,o=new Rr,c=new Rr,f=new Rr){this.planes=[t,n,r,o,c,f]}set(t,n,r,o,c,f){const h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(r),h[3].copy(o),h[4].copy(c),h[5].copy(f),this}copy(t){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,n=Hi,r=!1){const o=this.planes,c=t.elements,f=c[0],h=c[1],m=c[2],p=c[3],g=c[4],v=c[5],x=c[6],y=c[7],E=c[8],b=c[9],S=c[10],_=c[11],L=c[12],C=c[13],w=c[14],P=c[15];if(o[0].setComponents(p-f,y-g,_-E,P-L).normalize(),o[1].setComponents(p+f,y+g,_+E,P+L).normalize(),o[2].setComponents(p+h,y+v,_+b,P+C).normalize(),o[3].setComponents(p-h,y-v,_-b,P-C).normalize(),r)o[4].setComponents(m,x,S,w).normalize(),o[5].setComponents(p-m,y-x,_-S,P-w).normalize();else if(o[4].setComponents(p-m,y-x,_-S,P-w).normalize(),n===Hi)o[5].setComponents(p+m,y+x,_+S,P+w).normalize();else if(n===du)o[5].setComponents(m,x,S,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){Tr.center.set(0,0,0);const n=EE.distanceTo(t.center);return Tr.radius=.7071067811865476+n,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){const n=this.planes,r=t.center,o=-t.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let r=0;r<6;r++){const o=n[r];if(Qc.x=o.normal.x>0?t.max.x:t.min.x,Qc.y=o.normal.y>0?t.max.y:t.min.y,Qc.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Qc)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bE extends Dn{constructor(t,n,r,o,c=_i,f=_i,h,m,p){super(t,n,r,o,c,f,h,m,p),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const g=this;function v(){g.needsUpdate=!0,g._requestVideoFrameCallbackId=t.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(v))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class TE extends Dn{constructor(t,n,r,o,c,f,h,m,p){super(t,n,r,o,c,f,h,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mx extends Dn{constructor(t,n,r=zr,o,c,f,h=Di,m=Di,p,g=ul,v=1){if(g!==ul&&g!==fl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:t,height:n,depth:v};super(x,o,c,f,h,m,g,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class gx extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class bp extends yi{constructor(t=1,n=1,r=1,o=32,c=1,f=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:r,radialSegments:o,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:m};const p=this;o=Math.floor(o),c=Math.floor(c);const g=[],v=[],x=[],y=[];let E=0;const b=[],S=r/2;let _=0;L(),f===!1&&(t>0&&C(!0),n>0&&C(!1)),this.setIndex(g),this.setAttribute("position",new zn(v,3)),this.setAttribute("normal",new zn(x,3)),this.setAttribute("uv",new zn(y,2));function L(){const w=new j,P=new j;let z=0;const N=(n-t)/r;for(let V=0;V<=c;V++){const U=[],T=V/c,B=T*(n-t)+t;for(let Y=0;Y<=o;Y++){const et=Y/o,ht=et*m+h,st=Math.sin(ht),I=Math.cos(ht);P.x=B*st,P.y=-T*r+S,P.z=B*I,v.push(P.x,P.y,P.z),w.set(st,N,I).normalize(),x.push(w.x,w.y,w.z),y.push(et,1-T),U.push(E++)}b.push(U)}for(let V=0;V<o;V++)for(let U=0;U<c;U++){const T=b[U][V],B=b[U+1][V],Y=b[U+1][V+1],et=b[U][V+1];(t>0||U!==0)&&(g.push(T,B,et),z+=3),(n>0||U!==c-1)&&(g.push(B,Y,et),z+=3)}p.addGroup(_,z,0),_+=z}function C(w){const P=E,z=new Xt,N=new j;let V=0;const U=w===!0?t:n,T=w===!0?1:-1;for(let Y=1;Y<=o;Y++)v.push(0,S*T,0),x.push(0,T,0),y.push(.5,.5),E++;const B=E;for(let Y=0;Y<=o;Y++){const ht=Y/o*m+h,st=Math.cos(ht),I=Math.sin(ht);N.x=U*I,N.y=S*T,N.z=U*st,v.push(N.x,N.y,N.z),x.push(0,T,0),z.x=st*.5+.5,z.y=I*.5*T+.5,y.push(z.x,z.y),E++}for(let Y=0;Y<o;Y++){const et=P+Y,ht=B+Y;w===!0?g.push(ht,ht+1,et):g.push(ht+1,ht,et),V+=3}p.addGroup(_,V,w===!0?1:2),_+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){const r=this.getUtoTmapping(t);return this.getPoint(r,n)}getPoints(t=5){const n=[];for(let r=0;r<=t;r++)n.push(this.getPoint(r/t));return n}getSpacedPoints(t=5){const n=[];for(let r=0;r<=t;r++)n.push(this.getPointAt(r/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let r,o=this.getPoint(0),c=0;n.push(0);for(let f=1;f<=t;f++)r=this.getPoint(f/t),c+=r.distanceTo(o),n.push(c),o=r;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const r=this.getLengths();let o=0;const c=r.length;let f;n?f=n:f=t*r[c-1];let h=0,m=c-1,p;for(;h<=m;)if(o=Math.floor(h+(m-h)/2),p=r[o]-f,p<0)h=o+1;else if(p>0)m=o-1;else{m=o;break}if(o=m,r[o]===f)return o/(c-1);const g=r[o],x=r[o+1]-g,y=(f-g)/x;return(o+y)/(c-1)}getTangent(t,n){let o=t-1e-4,c=t+1e-4;o<0&&(o=0),c>1&&(c=1);const f=this.getPoint(o),h=this.getPoint(c),m=n||(f.isVector2?new Xt:new j);return m.copy(h).sub(f).normalize(),m}getTangentAt(t,n){const r=this.getUtoTmapping(t);return this.getTangent(r,n)}computeFrenetFrames(t,n=!1){const r=new j,o=[],c=[],f=[],h=new j,m=new tn;for(let y=0;y<=t;y++){const E=y/t;o[y]=this.getTangentAt(E,new j)}c[0]=new j,f[0]=new j;let p=Number.MAX_VALUE;const g=Math.abs(o[0].x),v=Math.abs(o[0].y),x=Math.abs(o[0].z);g<=p&&(p=g,r.set(1,0,0)),v<=p&&(p=v,r.set(0,1,0)),x<=p&&r.set(0,0,1),h.crossVectors(o[0],r).normalize(),c[0].crossVectors(o[0],h),f[0].crossVectors(o[0],c[0]);for(let y=1;y<=t;y++){if(c[y]=c[y-1].clone(),f[y]=f[y-1].clone(),h.crossVectors(o[y-1],o[y]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(Ee(o[y-1].dot(o[y]),-1,1));c[y].applyMatrix4(m.makeRotationAxis(h,E))}f[y].crossVectors(o[y],c[y])}if(n===!0){let y=Math.acos(Ee(c[0].dot(c[t]),-1,1));y/=t,o[0].dot(h.crossVectors(c[0],c[t]))>0&&(y=-y);for(let E=1;E<=t;E++)c[E].applyMatrix4(m.makeRotationAxis(o[E],y*E)),f[E].crossVectors(o[E],c[E])}return{tangents:o,normals:c,binormals:f}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Tp extends Wi{constructor(t=0,n=0,r=1,o=1,c=0,f=Math.PI*2,h=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=r,this.yRadius=o,this.aStartAngle=c,this.aEndAngle=f,this.aClockwise=h,this.aRotation=m}getPoint(t,n=new Xt){const r=n,o=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const f=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=o;for(;c>o;)c-=o;c<Number.EPSILON&&(f?c=0:c=o),this.aClockwise===!0&&!f&&(c===o?c=-o:c=c-o);const h=this.aStartAngle+t*c;let m=this.aX+this.xRadius*Math.cos(h),p=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=m-this.aX,y=p-this.aY;m=x*g-y*v+this.aX,p=x*v+y*g+this.aY}return r.set(m,p)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class AE extends Tp{constructor(t,n,r,o,c,f){super(t,n,r,r,o,c,f),this.isArcCurve=!0,this.type="ArcCurve"}}function Ap(){let s=0,t=0,n=0,r=0;function o(c,f,h,m){s=c,t=h,n=-3*c+3*f-2*h-m,r=2*c-2*f+h+m}return{initCatmullRom:function(c,f,h,m,p){o(f,h,p*(h-c),p*(m-f))},initNonuniformCatmullRom:function(c,f,h,m,p,g,v){let x=(f-c)/p-(h-c)/(p+g)+(h-f)/g,y=(h-f)/g-(m-f)/(g+v)+(m-h)/v;x*=g,y*=g,o(f,h,x,y)},calc:function(c){const f=c*c,h=f*c;return s+t*c+n*f+r*h}}}const Jc=new j,td=new Ap,ed=new Ap,nd=new Ap;class wp extends Wi{constructor(t=[],n=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=r,this.tension=o}getPoint(t,n=new j){const r=n,o=this.points,c=o.length,f=(c-(this.closed?0:1))*t;let h=Math.floor(f),m=f-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:m===0&&h===c-1&&(h=c-2,m=1);let p,g;this.closed||h>0?p=o[(h-1)%c]:(Jc.subVectors(o[0],o[1]).add(o[0]),p=Jc);const v=o[h%c],x=o[(h+1)%c];if(this.closed||h+2<c?g=o[(h+2)%c]:(Jc.subVectors(o[c-1],o[c-2]).add(o[c-1]),g=Jc),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(v),y),b=Math.pow(v.distanceToSquared(x),y),S=Math.pow(x.distanceToSquared(g),y);b<1e-4&&(b=1),E<1e-4&&(E=b),S<1e-4&&(S=b),td.initNonuniformCatmullRom(p.x,v.x,x.x,g.x,E,b,S),ed.initNonuniformCatmullRom(p.y,v.y,x.y,g.y,E,b,S),nd.initNonuniformCatmullRom(p.z,v.z,x.z,g.z,E,b,S)}else this.curveType==="catmullrom"&&(td.initCatmullRom(p.x,v.x,x.x,g.x,this.tension),ed.initCatmullRom(p.y,v.y,x.y,g.y,this.tension),nd.initCatmullRom(p.z,v.z,x.z,g.z,this.tension));return r.set(td.calc(m),ed.calc(m),nd.calc(m)),r}copy(t){super.copy(t),this.points=[];for(let n=0,r=t.points.length;n<r;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,r=this.points.length;n<r;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,r=t.points.length;n<r;n++){const o=t.points[n];this.points.push(new j().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function n_(s,t,n,r,o){const c=(r-t)*.5,f=(o-n)*.5,h=s*s,m=s*h;return(2*n-2*r+c+f)*m+(-3*n+3*r-2*c-f)*h+c*s+n}function wE(s,t){const n=1-s;return n*n*t}function RE(s,t){return 2*(1-s)*s*t}function CE(s,t){return s*s*t}function rl(s,t,n,r){return wE(s,t)+RE(s,n)+CE(s,r)}function DE(s,t){const n=1-s;return n*n*n*t}function UE(s,t){const n=1-s;return 3*n*n*s*t}function LE(s,t){return 3*(1-s)*s*s*t}function NE(s,t){return s*s*s*t}function sl(s,t,n,r,o){return DE(s,t)+UE(s,n)+LE(s,r)+NE(s,o)}class vx extends Wi{constructor(t=new Xt,n=new Xt,r=new Xt,o=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=r,this.v3=o}getPoint(t,n=new Xt){const r=n,o=this.v0,c=this.v1,f=this.v2,h=this.v3;return r.set(sl(t,o.x,c.x,f.x,h.x),sl(t,o.y,c.y,f.y,h.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class OE extends Wi{constructor(t=new j,n=new j,r=new j,o=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=r,this.v3=o}getPoint(t,n=new j){const r=n,o=this.v0,c=this.v1,f=this.v2,h=this.v3;return r.set(sl(t,o.x,c.x,f.x,h.x),sl(t,o.y,c.y,f.y,h.y),sl(t,o.z,c.z,f.z,h.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _x extends Wi{constructor(t=new Xt,n=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Xt){const r=n;return t===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1)),r}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Xt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class PE extends Wi{constructor(t=new j,n=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new j){const r=n;return t===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1)),r}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new j){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xx extends Wi{constructor(t=new Xt,n=new Xt,r=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=r}getPoint(t,n=new Xt){const r=n,o=this.v0,c=this.v1,f=this.v2;return r.set(rl(t,o.x,c.x,f.x),rl(t,o.y,c.y,f.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yx extends Wi{constructor(t=new j,n=new j,r=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=r}getPoint(t,n=new j){const r=n,o=this.v0,c=this.v1,f=this.v2;return r.set(rl(t,o.x,c.x,f.x),rl(t,o.y,c.y,f.y),rl(t,o.z,c.z,f.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sx extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Xt){const r=n,o=this.points,c=(o.length-1)*t,f=Math.floor(c),h=c-f,m=o[f===0?f:f-1],p=o[f],g=o[f>o.length-2?o.length-1:f+1],v=o[f>o.length-3?o.length-1:f+2];return r.set(n_(h,m.x,p.x,g.x,v.x),n_(h,m.y,p.y,g.y,v.y)),r}copy(t){super.copy(t),this.points=[];for(let n=0,r=t.points.length;n<r;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,r=this.points.length;n<r;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,r=t.points.length;n<r;n++){const o=t.points[n];this.points.push(new Xt().fromArray(o))}return this}}var pu=Object.freeze({__proto__:null,ArcCurve:AE,CatmullRomCurve3:wp,CubicBezierCurve:vx,CubicBezierCurve3:OE,EllipseCurve:Tp,LineCurve:_x,LineCurve3:PE,QuadraticBezierCurve:xx,QuadraticBezierCurve3:yx,SplineCurve:Sx});class zE extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const r=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pu[r](n,t))}return this}getPoint(t,n){const r=t*this.getLength(),o=this.getCurveLengths();let c=0;for(;c<o.length;){if(o[c]>=r){const f=o[c]-r,h=this.curves[c],m=h.getLength(),p=m===0?0:1-f/m;return h.getPointAt(p,n)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let r=0,o=this.curves.length;r<o;r++)n+=this.curves[r].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let r=0;r<=t;r++)n.push(this.getPoint(r/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let r;for(let o=0,c=this.curves;o<c.length;o++){const f=c[o],h=f.isEllipseCurve?t*2:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?t*f.points.length:t,m=f.getPoints(h);for(let p=0;p<m.length;p++){const g=m[p];r&&r.equals(g)||(n.push(g),r=g)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,r=t.curves.length;n<r;n++){const o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,r=this.curves.length;n<r;n++){const o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,r=t.curves.length;n<r;n++){const o=t.curves[n];this.curves.push(new pu[o.type]().fromJSON(o))}return this}}class i_ extends zE{constructor(t){super(),this.type="Path",this.currentPoint=new Xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,r=t.length;n<r;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const r=new _x(this.currentPoint.clone(),new Xt(t,n));return this.curves.push(r),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,r,o){const c=new xx(this.currentPoint.clone(),new Xt(t,n),new Xt(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}bezierCurveTo(t,n,r,o,c,f){const h=new vx(this.currentPoint.clone(),new Xt(t,n),new Xt(r,o),new Xt(c,f));return this.curves.push(h),this.currentPoint.set(c,f),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),r=new Sx(n);return this.curves.push(r),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,r,o,c,f){const h=this.currentPoint.x,m=this.currentPoint.y;return this.absarc(t+h,n+m,r,o,c,f),this}absarc(t,n,r,o,c,f){return this.absellipse(t,n,r,r,o,c,f),this}ellipse(t,n,r,o,c,f,h,m){const p=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+p,n+g,r,o,c,f,h,m),this}absellipse(t,n,r,o,c,f,h,m){const p=new Tp(t,n,r,o,c,f,h,m);if(this.curves.length>0){const v=p.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(p);const g=p.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Mx extends i_{constructor(t){super(t),this.uuid=Fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let r=0,o=this.holes.length;r<o;r++)n[r]=this.holes[r].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,r=t.holes.length;n<r;n++){const o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,r=this.holes.length;n<r;n++){const o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,r=t.holes.length;n<r;n++){const o=t.holes[n];this.holes.push(new i_().fromJSON(o))}return this}}function BE(s,t,n=2){const r=t&&t.length,o=r?t[0]*n:s.length;let c=Ex(s,0,o,n,!0);const f=[];if(!c||c.next===c.prev)return f;let h,m,p;if(r&&(c=VE(s,t,c,n)),s.length>80*n){h=1/0,m=1/0;let g=-1/0,v=-1/0;for(let x=n;x<o;x+=n){const y=s[x],E=s[x+1];y<h&&(h=y),E<m&&(m=E),y>g&&(g=y),E>v&&(v=E)}p=Math.max(g-h,v-m),p=p!==0?32767/p:0}return ml(c,f,n,h,m,p,0),f}function Ex(s,t,n,r,o){let c;if(o===$E(s,t,n,r)>0)for(let f=t;f<n;f+=r)c=a_(f/r|0,s[f],s[f+1],c);else for(let f=n-r;f>=t;f-=r)c=a_(f/r|0,s[f],s[f+1],c);return c&&Ks(c,c.next)&&(vl(c),c=c.next),c}function Ir(s,t){if(!s)return s;t||(t=s);let n=s,r;do if(r=!1,!n.steiner&&(Ks(n,n.next)||$e(n.prev,n,n.next)===0)){if(vl(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ml(s,t,n,r,o,c,f){if(!s)return;!f&&c&&jE(s,r,o,c);let h=s;for(;s.prev!==s.next;){const m=s.prev,p=s.next;if(c?FE(s,r,o,c):IE(s)){t.push(m.i,s.i,p.i),vl(s),s=p.next,h=p.next;continue}if(s=p,s===h){f?f===1?(s=HE(Ir(s),t),ml(s,t,n,r,o,c,2)):f===2&&GE(s,t,n,r,o,c):ml(Ir(s),t,n,r,o,c,1);break}}}function IE(s){const t=s.prev,n=s,r=s.next;if($e(t,n,r)>=0)return!1;const o=t.x,c=n.x,f=r.x,h=t.y,m=n.y,p=r.y,g=Math.min(o,c,f),v=Math.min(h,m,p),x=Math.max(o,c,f),y=Math.max(h,m,p);let E=r.next;for(;E!==t;){if(E.x>=g&&E.x<=x&&E.y>=v&&E.y<=y&&tl(o,h,c,m,f,p,E.x,E.y)&&$e(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function FE(s,t,n,r){const o=s.prev,c=s,f=s.next;if($e(o,c,f)>=0)return!1;const h=o.x,m=c.x,p=f.x,g=o.y,v=c.y,x=f.y,y=Math.min(h,m,p),E=Math.min(g,v,x),b=Math.max(h,m,p),S=Math.max(g,v,x),_=rp(y,E,t,n,r),L=rp(b,S,t,n,r);let C=s.prevZ,w=s.nextZ;for(;C&&C.z>=_&&w&&w.z<=L;){if(C.x>=y&&C.x<=b&&C.y>=E&&C.y<=S&&C!==o&&C!==f&&tl(h,g,m,v,p,x,C.x,C.y)&&$e(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=y&&w.x<=b&&w.y>=E&&w.y<=S&&w!==o&&w!==f&&tl(h,g,m,v,p,x,w.x,w.y)&&$e(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=_;){if(C.x>=y&&C.x<=b&&C.y>=E&&C.y<=S&&C!==o&&C!==f&&tl(h,g,m,v,p,x,C.x,C.y)&&$e(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=L;){if(w.x>=y&&w.x<=b&&w.y>=E&&w.y<=S&&w!==o&&w!==f&&tl(h,g,m,v,p,x,w.x,w.y)&&$e(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function HE(s,t){let n=s;do{const r=n.prev,o=n.next.next;!Ks(r,o)&&Tx(r,n,n.next,o)&&gl(r,o)&&gl(o,r)&&(t.push(r.i,n.i,o.i),vl(n),vl(n.next),n=s=o),n=n.next}while(n!==s);return Ir(n)}function GE(s,t,n,r,o,c){let f=s;do{let h=f.next.next;for(;h!==f.prev;){if(f.i!==h.i&&KE(f,h)){let m=Ax(f,h);f=Ir(f,f.next),m=Ir(m,m.next),ml(f,t,n,r,o,c,0),ml(m,t,n,r,o,c,0);return}h=h.next}f=f.next}while(f!==s)}function VE(s,t,n,r){const o=[];for(let c=0,f=t.length;c<f;c++){const h=t[c]*r,m=c<f-1?t[c+1]*r:s.length,p=Ex(s,h,m,r,!1);p===p.next&&(p.steiner=!0),o.push(ZE(p))}o.sort(kE);for(let c=0;c<o.length;c++)n=XE(o[c],n);return n}function kE(s,t){let n=s.x-t.x;if(n===0&&(n=s.y-t.y,n===0)){const r=(s.next.y-s.y)/(s.next.x-s.x),o=(t.next.y-t.y)/(t.next.x-t.x);n=r-o}return n}function XE(s,t){const n=WE(s,t);if(!n)return t;const r=Ax(n,s);return Ir(r,r.next),Ir(n,n.next)}function WE(s,t){let n=t;const r=s.x,o=s.y;let c=-1/0,f;if(Ks(s,n))return n;do{if(Ks(s,n.next))return n.next;if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){const v=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(v<=r&&v>c&&(c=v,f=n.x<n.next.x?n:n.next,v===r))return f}n=n.next}while(n!==t);if(!f)return null;const h=f,m=f.x,p=f.y;let g=1/0;n=f;do{if(r>=n.x&&n.x>=m&&r!==n.x&&bx(o<p?r:c,o,m,p,o<p?c:r,o,n.x,n.y)){const v=Math.abs(o-n.y)/(r-n.x);gl(n,s)&&(v<g||v===g&&(n.x>f.x||n.x===f.x&&qE(f,n)))&&(f=n,g=v)}n=n.next}while(n!==h);return f}function qE(s,t){return $e(s.prev,s,t.prev)<0&&$e(t.next,s,s.next)<0}function jE(s,t,n,r){let o=s;do o.z===0&&(o.z=rp(o.x,o.y,t,n,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,YE(o)}function YE(s){let t,n=1;do{let r=s,o;s=null;let c=null;for(t=0;r;){t++;let f=r,h=0;for(let p=0;p<n&&(h++,f=f.nextZ,!!f);p++);let m=n;for(;h>0||m>0&&f;)h!==0&&(m===0||!f||r.z<=f.z)?(o=r,r=r.nextZ,h--):(o=f,f=f.nextZ,m--),c?c.nextZ=o:s=o,o.prevZ=c,c=o;r=f}c.nextZ=null,n*=2}while(t>1);return s}function rp(s,t,n,r,o){return s=(s-n)*o|0,t=(t-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ZE(s){let t=s,n=s;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==s);return n}function bx(s,t,n,r,o,c,f,h){return(o-f)*(t-h)>=(s-f)*(c-h)&&(s-f)*(r-h)>=(n-f)*(t-h)&&(n-f)*(c-h)>=(o-f)*(r-h)}function tl(s,t,n,r,o,c,f,h){return!(s===f&&t===h)&&bx(s,t,n,r,o,c,f,h)}function KE(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!QE(s,t)&&(gl(s,t)&&gl(t,s)&&JE(s,t)&&($e(s.prev,s,t.prev)||$e(s,t.prev,t))||Ks(s,t)&&$e(s.prev,s,s.next)>0&&$e(t.prev,t,t.next)>0)}function $e(s,t,n){return(t.y-s.y)*(n.x-t.x)-(t.x-s.x)*(n.y-t.y)}function Ks(s,t){return s.x===t.x&&s.y===t.y}function Tx(s,t,n,r){const o=tu($e(s,t,n)),c=tu($e(s,t,r)),f=tu($e(n,r,s)),h=tu($e(n,r,t));return!!(o!==c&&f!==h||o===0&&$c(s,n,t)||c===0&&$c(s,r,t)||f===0&&$c(n,s,r)||h===0&&$c(n,t,r))}function $c(s,t,n){return t.x<=Math.max(s.x,n.x)&&t.x>=Math.min(s.x,n.x)&&t.y<=Math.max(s.y,n.y)&&t.y>=Math.min(s.y,n.y)}function tu(s){return s>0?1:s<0?-1:0}function QE(s,t){let n=s;do{if(n.i!==s.i&&n.next.i!==s.i&&n.i!==t.i&&n.next.i!==t.i&&Tx(n,n.next,s,t))return!0;n=n.next}while(n!==s);return!1}function gl(s,t){return $e(s.prev,s,s.next)<0?$e(s,t,s.next)>=0&&$e(s,s.prev,t)>=0:$e(s,t,s.prev)<0||$e(s,s.next,t)<0}function JE(s,t){let n=s,r=!1;const o=(s.x+t.x)/2,c=(s.y+t.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&o<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==s);return r}function Ax(s,t){const n=sp(s.i,s.x,s.y),r=sp(t.i,t.x,t.y),o=s.next,c=t.prev;return s.next=t,t.prev=s,n.next=o,o.prev=n,r.next=n,n.prev=r,c.next=r,r.prev=c,r}function a_(s,t,n,r){const o=sp(s,t,n);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function vl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sp(s,t,n){return{i:s,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $E(s,t,n,r){let o=0;for(let c=t,f=n-r;c<n;c+=r)o+=(s[f]-s[c])*(s[c+1]+s[f+1]),f=c;return o}class tb{static triangulate(t,n,r=2){return BE(t,n,r)}}class Hs{static area(t){const n=t.length;let r=0;for(let o=n-1,c=0;c<n;o=c++)r+=t[o].x*t[c].y-t[c].x*t[o].y;return r*.5}static isClockWise(t){return Hs.area(t)<0}static triangulateShape(t,n){const r=[],o=[],c=[];r_(t),s_(r,t);let f=t.length;n.forEach(r_);for(let m=0;m<n.length;m++)o.push(f),f+=n[m].length,s_(r,n[m]);const h=tb.triangulate(r,o);for(let m=0;m<h.length;m+=3)c.push(h.slice(m,m+3));return c}}function r_(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function s_(s,t){for(let n=0;n<t.length;n++)s.push(t[n].x),s.push(t[n].y)}class Rp extends yi{constructor(t=new Mx([new Xt(.5,.5),new Xt(-.5,.5),new Xt(-.5,-.5),new Xt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const r=this,o=[],c=[];for(let h=0,m=t.length;h<m;h++){const p=t[h];f(p)}this.setAttribute("position",new zn(o,3)),this.setAttribute("uv",new zn(c,2)),this.computeVertexNormals();function f(h){const m=[],p=n.curveSegments!==void 0?n.curveSegments:12,g=n.steps!==void 0?n.steps:1,v=n.depth!==void 0?n.depth:1;let x=n.bevelEnabled!==void 0?n.bevelEnabled:!0,y=n.bevelThickness!==void 0?n.bevelThickness:.2,E=n.bevelSize!==void 0?n.bevelSize:y-.1,b=n.bevelOffset!==void 0?n.bevelOffset:0,S=n.bevelSegments!==void 0?n.bevelSegments:3;const _=n.extrudePath,L=n.UVGenerator!==void 0?n.UVGenerator:eb;let C,w=!1,P,z,N,V;_&&(C=_.getSpacedPoints(g),w=!0,x=!1,P=_.computeFrenetFrames(g,!1),z=new j,N=new j,V=new j),x||(S=0,y=0,E=0,b=0);const U=h.extractPoints(p);let T=U.shape;const B=U.holes;if(!Hs.isClockWise(T)){T=T.reverse();for(let At=0,Mt=B.length;At<Mt;At++){const xt=B[At];Hs.isClockWise(xt)&&(B[At]=xt.reverse())}}function et(At){const xt=10000000000000001e-36;let _t=At[0];for(let zt=1;zt<=At.length;zt++){const Dt=zt%At.length,Ft=At[Dt],ce=Ft.x-_t.x,ue=Ft.y-_t.y,O=ce*ce+ue*ue,A=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(_t.x),Math.abs(_t.y)),$=xt*A*A;if(O<=$){At.splice(Dt,1),zt--;continue}_t=Ft}}et(T),B.forEach(et);const ht=B.length,st=T;for(let At=0;At<ht;At++){const Mt=B[At];T=T.concat(Mt)}function I(At,Mt,xt){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),At.clone().addScaledVector(Mt,xt)}const X=T.length;function Z(At,Mt,xt){let _t,zt,Dt;const Ft=At.x-Mt.x,ce=At.y-Mt.y,ue=xt.x-At.x,O=xt.y-At.y,A=Ft*Ft+ce*ce,$=Ft*O-ce*ue;if(Math.abs($)>Number.EPSILON){const dt=Math.sqrt(A),Ct=Math.sqrt(ue*ue+O*O),mt=Mt.x-ce/dt,$t=Mt.y+Ft/dt,Ot=xt.x-O/Ct,Kt=xt.y+ue/Ct,Qt=((Ot-mt)*O-(Kt-$t)*ue)/(Ft*O-ce*ue);_t=mt+Ft*Qt-At.x,zt=$t+ce*Qt-At.y;const Lt=_t*_t+zt*zt;if(Lt<=2)return new Xt(_t,zt);Dt=Math.sqrt(Lt/2)}else{let dt=!1;Ft>Number.EPSILON?ue>Number.EPSILON&&(dt=!0):Ft<-Number.EPSILON?ue<-Number.EPSILON&&(dt=!0):Math.sign(ce)===Math.sign(O)&&(dt=!0),dt?(_t=-ce,zt=Ft,Dt=Math.sqrt(A)):(_t=Ft,zt=ce,Dt=Math.sqrt(A/2))}return new Xt(_t/Dt,zt/Dt)}const ot=[];for(let At=0,Mt=st.length,xt=Mt-1,_t=At+1;At<Mt;At++,xt++,_t++)xt===Mt&&(xt=0),_t===Mt&&(_t=0),ot[At]=Z(st[At],st[xt],st[_t]);const Rt=[];let F,tt=ot.concat();for(let At=0,Mt=ht;At<Mt;At++){const xt=B[At];F=[];for(let _t=0,zt=xt.length,Dt=zt-1,Ft=_t+1;_t<zt;_t++,Dt++,Ft++)Dt===zt&&(Dt=0),Ft===zt&&(Ft=0),F[_t]=Z(xt[_t],xt[Dt],xt[Ft]);Rt.push(F),tt=tt.concat(F)}let Et;if(S===0)Et=Hs.triangulateShape(st,B);else{const At=[],Mt=[];for(let xt=0;xt<S;xt++){const _t=xt/S,zt=y*Math.cos(_t*Math.PI/2),Dt=E*Math.sin(_t*Math.PI/2)+b;for(let Ft=0,ce=st.length;Ft<ce;Ft++){const ue=I(st[Ft],ot[Ft],Dt);Gt(ue.x,ue.y,-zt),_t===0&&At.push(ue)}for(let Ft=0,ce=ht;Ft<ce;Ft++){const ue=B[Ft];F=Rt[Ft];const O=[];for(let A=0,$=ue.length;A<$;A++){const dt=I(ue[A],F[A],Dt);Gt(dt.x,dt.y,-zt),_t===0&&O.push(dt)}_t===0&&Mt.push(O)}}Et=Hs.triangulateShape(At,Mt)}const Nt=Et.length,Vt=E+b;for(let At=0;At<X;At++){const Mt=x?I(T[At],tt[At],Vt):T[At];w?(N.copy(P.normals[0]).multiplyScalar(Mt.x),z.copy(P.binormals[0]).multiplyScalar(Mt.y),V.copy(C[0]).add(N).add(z),Gt(V.x,V.y,V.z)):Gt(Mt.x,Mt.y,0)}for(let At=1;At<=g;At++)for(let Mt=0;Mt<X;Mt++){const xt=x?I(T[Mt],tt[Mt],Vt):T[Mt];w?(N.copy(P.normals[At]).multiplyScalar(xt.x),z.copy(P.binormals[At]).multiplyScalar(xt.y),V.copy(C[At]).add(N).add(z),Gt(V.x,V.y,V.z)):Gt(xt.x,xt.y,v/g*At)}for(let At=S-1;At>=0;At--){const Mt=At/S,xt=y*Math.cos(Mt*Math.PI/2),_t=E*Math.sin(Mt*Math.PI/2)+b;for(let zt=0,Dt=st.length;zt<Dt;zt++){const Ft=I(st[zt],ot[zt],_t);Gt(Ft.x,Ft.y,v+xt)}for(let zt=0,Dt=B.length;zt<Dt;zt++){const Ft=B[zt];F=Rt[zt];for(let ce=0,ue=Ft.length;ce<ue;ce++){const O=I(Ft[ce],F[ce],_t);w?Gt(O.x,O.y+C[g-1].y,C[g-1].x+xt):Gt(O.x,O.y,v+xt)}}}at(),pt();function at(){const At=o.length/3;if(x){let Mt=0,xt=X*Mt;for(let _t=0;_t<Nt;_t++){const zt=Et[_t];jt(zt[2]+xt,zt[1]+xt,zt[0]+xt)}Mt=g+S*2,xt=X*Mt;for(let _t=0;_t<Nt;_t++){const zt=Et[_t];jt(zt[0]+xt,zt[1]+xt,zt[2]+xt)}}else{for(let Mt=0;Mt<Nt;Mt++){const xt=Et[Mt];jt(xt[2],xt[1],xt[0])}for(let Mt=0;Mt<Nt;Mt++){const xt=Et[Mt];jt(xt[0]+X*g,xt[1]+X*g,xt[2]+X*g)}}r.addGroup(At,o.length/3-At,0)}function pt(){const At=o.length/3;let Mt=0;Ht(st,Mt),Mt+=st.length;for(let xt=0,_t=B.length;xt<_t;xt++){const zt=B[xt];Ht(zt,Mt),Mt+=zt.length}r.addGroup(At,o.length/3-At,1)}function Ht(At,Mt){let xt=At.length;for(;--xt>=0;){const _t=xt;let zt=xt-1;zt<0&&(zt=At.length-1);for(let Dt=0,Ft=g+S*2;Dt<Ft;Dt++){const ce=X*Dt,ue=X*(Dt+1),O=Mt+_t+ce,A=Mt+zt+ce,$=Mt+zt+ue,dt=Mt+_t+ue;pe(O,A,$,dt)}}}function Gt(At,Mt,xt){m.push(At),m.push(Mt),m.push(xt)}function jt(At,Mt,xt){Se(At),Se(Mt),Se(xt);const _t=o.length/3,zt=L.generateTopUV(r,o,_t-3,_t-2,_t-1);H(zt[0]),H(zt[1]),H(zt[2])}function pe(At,Mt,xt,_t){Se(At),Se(Mt),Se(_t),Se(Mt),Se(xt),Se(_t);const zt=o.length/3,Dt=L.generateSideWallUV(r,o,zt-6,zt-3,zt-2,zt-1);H(Dt[0]),H(Dt[1]),H(Dt[3]),H(Dt[1]),H(Dt[2]),H(Dt[3])}function Se(At){o.push(m[At*3+0]),o.push(m[At*3+1]),o.push(m[At*3+2])}function H(At){c.push(At.x),c.push(At.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,r=this.parameters.options;return nb(n,r,t)}static fromJSON(t,n){const r=[];for(let c=0,f=t.shapes.length;c<f;c++){const h=n[t.shapes[c]];r.push(h)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new pu[o.type]().fromJSON(o)),new Rp(r,t.options)}}const eb={generateTopUV:function(s,t,n,r,o){const c=t[n*3],f=t[n*3+1],h=t[r*3],m=t[r*3+1],p=t[o*3],g=t[o*3+1];return[new Xt(c,f),new Xt(h,m),new Xt(p,g)]},generateSideWallUV:function(s,t,n,r,o,c){const f=t[n*3],h=t[n*3+1],m=t[n*3+2],p=t[r*3],g=t[r*3+1],v=t[r*3+2],x=t[o*3],y=t[o*3+1],E=t[o*3+2],b=t[c*3],S=t[c*3+1],_=t[c*3+2];return Math.abs(h-g)<Math.abs(f-p)?[new Xt(f,1-m),new Xt(p,1-v),new Xt(x,1-E),new Xt(b,1-_)]:[new Xt(h,1-m),new Xt(g,1-v),new Xt(y,1-E),new Xt(S,1-_)]}};function nb(s,t,n){if(n.shapes=[],Array.isArray(s))for(let r=0,o=s.length;r<o;r++){const c=s[r];n.shapes.push(c.uuid)}else n.shapes.push(s.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class $s extends yi{constructor(t=1,n=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:r,heightSegments:o};const c=t/2,f=n/2,h=Math.floor(r),m=Math.floor(o),p=h+1,g=m+1,v=t/h,x=n/m,y=[],E=[],b=[],S=[];for(let _=0;_<g;_++){const L=_*x-f;for(let C=0;C<p;C++){const w=C*v-c;E.push(w,-L,0),b.push(0,0,1),S.push(C/h),S.push(1-_/m)}}for(let _=0;_<m;_++)for(let L=0;L<h;L++){const C=L+p*_,w=L+p*(_+1),P=L+1+p*(_+1),z=L+1+p*_;y.push(C,w,z),y.push(w,P,z)}this.setIndex(y),this.setAttribute("position",new zn(E,3)),this.setAttribute("normal",new zn(b,3)),this.setAttribute("uv",new zn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.width,t.height,t.widthSegments,t.heightSegments)}}class Cp extends yi{constructor(t=new yx(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),n=64,r=1,o=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:r,radialSegments:o,closed:c};const f=t.computeFrenetFrames(n,c);this.tangents=f.tangents,this.normals=f.normals,this.binormals=f.binormals;const h=new j,m=new j,p=new Xt;let g=new j;const v=[],x=[],y=[],E=[];b(),this.setIndex(E),this.setAttribute("position",new zn(v,3)),this.setAttribute("normal",new zn(x,3)),this.setAttribute("uv",new zn(y,2));function b(){for(let C=0;C<n;C++)S(C);S(c===!1?n:0),L(),_()}function S(C){g=t.getPointAt(C/n,g);const w=f.normals[C],P=f.binormals[C];for(let z=0;z<=o;z++){const N=z/o*Math.PI*2,V=Math.sin(N),U=-Math.cos(N);m.x=U*w.x+V*P.x,m.y=U*w.y+V*P.y,m.z=U*w.z+V*P.z,m.normalize(),x.push(m.x,m.y,m.z),h.x=g.x+r*m.x,h.y=g.y+r*m.y,h.z=g.z+r*m.z,v.push(h.x,h.y,h.z)}}function _(){for(let C=1;C<=n;C++)for(let w=1;w<=o;w++){const P=(o+1)*(C-1)+(w-1),z=(o+1)*C+(w-1),N=(o+1)*C+w,V=(o+1)*(C-1)+w;E.push(P,z,V),E.push(z,N,V)}}function L(){for(let C=0;C<=n;C++)for(let w=0;w<=o;w++)p.x=C/n,p.y=w/o,y.push(p.x,p.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Cp(new pu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class op extends Sl{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ix,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ib extends Sl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ab extends Sl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const id={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class rb{constructor(t,n,r){const o=this;let c=!1,f=0,h=0,m;const p=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=r,this.abortController=new AbortController,this.itemStart=function(g){h++,c===!1&&o.onStart!==void 0&&o.onStart(g,f,h),c=!0},this.itemEnd=function(g){f++,o.onProgress!==void 0&&o.onProgress(g,f,h),f===h&&(c=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(g){o.onError!==void 0&&o.onError(g)},this.resolveURL=function(g){return m?m(g):g},this.setURLModifier=function(g){return m=g,this},this.addHandler=function(g,v){return p.push(g,v),this},this.removeHandler=function(g){const v=p.indexOf(g);return v!==-1&&p.splice(v,2),this},this.getHandler=function(g){for(let v=0,x=p.length;v<x;v+=2){const y=p[v],E=p[v+1];if(y.global&&(y.lastIndex=0),y.test(g))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const sb=new rb;class Dp{constructor(t){this.manager=t!==void 0?t:sb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){const r=this;return new Promise(function(o,c){r.load(t,o,n,c)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Dp.DEFAULT_MATERIAL_NAME="__DEFAULT";const zs=new WeakMap;class ob extends Dp{constructor(t){super(t)}load(t,n,r,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const c=this,f=id.get(`image:${t}`);if(f!==void 0){if(f.complete===!0)c.manager.itemStart(t),setTimeout(function(){n&&n(f),c.manager.itemEnd(t)},0);else{let v=zs.get(f);v===void 0&&(v=[],zs.set(f,v)),v.push({onLoad:n,onError:o})}return f}const h=dl("img");function m(){g(),n&&n(this);const v=zs.get(this)||[];for(let x=0;x<v.length;x++){const y=v[x];y.onLoad&&y.onLoad(this)}zs.delete(this),c.manager.itemEnd(t)}function p(v){g(),o&&o(v),id.remove(`image:${t}`);const x=zs.get(this)||[];for(let y=0;y<x.length;y++){const E=x[y];E.onError&&E.onError(v)}zs.delete(this),c.manager.itemError(t),c.manager.itemEnd(t)}function g(){h.removeEventListener("load",m,!1),h.removeEventListener("error",p,!1)}return h.addEventListener("load",m,!1),h.addEventListener("error",p,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),id.add(`image:${t}`,h),c.manager.itemStart(t),h.src=t,h}}class o_ extends Dp{constructor(t){super(t)}load(t,n,r,o){const c=new Dn,f=new ob(this.manager);return f.setCrossOrigin(this.crossOrigin),f.setPath(this.path),f.load(t,function(h){c.image=h,c.needsUpdate=!0,n!==void 0&&n(c)},r,o),c}}class Up extends Un{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class lb extends Up{constructor(t,n,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const ad=new tn,l_=new j,c_=new j;class wx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Gi,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ep,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,r=this.matrix;l_.setFromMatrixPosition(t.matrixWorld),n.position.copy(l_),c_.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(c_),n.updateMatrixWorld(),ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ad,n.coordinateSystem,n.reversedDepth),n.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(ad)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const u_=new tn,Jo=new j,rd=new j;class cb extends wx{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(t,n=0){const r=this.camera,o=this.matrix,c=t.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),Jo.setFromMatrixPosition(t.matrixWorld),r.position.copy(Jo),rd.copy(r.position),rd.add(this._cubeDirections[n]),r.up.copy(this._cubeUps[n]),r.lookAt(rd),r.updateMatrixWorld(),o.makeTranslation(-Jo.x,-Jo.y,-Jo.z),u_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(u_,r.coordinateSystem,r.reversedDepth)}}class sd extends Up{constructor(t,n,r=0,o=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new cb}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Lp extends dx{constructor(t=-1,n=1,r=1,o=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=r,this.bottom=o,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,r,o,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-t,f=r+t,h=o+n,m=o-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,f=c+p*this.view.width,h-=g*this.view.offsetY,m=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class ub extends wx{constructor(){super(new Lp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class od extends Up{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new ub}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fb extends vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function f_(s,t,n,r){const o=hb(r);switch(n){case $_:return s*t;case ex:return s*t/o.components*o.byteLength;case vp:return s*t/o.components*o.byteLength;case nx:return s*t*2/o.components*o.byteLength;case _p:return s*t*2/o.components*o.byteLength;case tx:return s*t*3/o.components*o.byteLength;case Ri:return s*t*4/o.components*o.byteLength;case xp:return s*t*4/o.components*o.byteLength;case su:case ou:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lu:case cu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ld:case Od:return Math.max(s,16)*Math.max(t,8)/4;case Ud:case Nd:return Math.max(s,8)*Math.max(t,8)/2;case Pd:case zd:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bd:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Id:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fd:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Hd:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Gd:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Vd:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case kd:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xd:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wd:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qd:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jd:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yd:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zd:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Kd:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Qd:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jd:case $d:case tp:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ep:case np:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ip:case ap:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function hb(s){switch(s){case Gi:case Z_:return{byteLength:1,components:1};case ll:case K_:case _l:return{byteLength:2,components:1};case mp:case gp:return{byteLength:2,components:4};case zr:case pp:case xa:return{byteLength:4,components:1};case Q_:case J_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rx(){let s=null,t=!1,n=null,r=null;function o(c,f){n(c,f),r=s.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(r=s.requestAnimationFrame(o),t=!0)},stop:function(){s.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function db(s){const t=new WeakMap;function n(h,m){const p=h.array,g=h.usage,v=p.byteLength,x=s.createBuffer();s.bindBuffer(m,x),s.bufferData(m,p,g),h.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=s.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:v}}function r(h,m,p){const g=m.array,v=m.updateRanges;if(s.bindBuffer(p,h),v.length===0)s.bufferSubData(p,0,g);else{v.sort((y,E)=>y.start-E.start);let x=0;for(let y=1;y<v.length;y++){const E=v[x],b=v[y];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++x,v[x]=b)}v.length=x+1;for(let y=0,E=v.length;y<E;y++){const b=v[y];s.bufferSubData(p,b.start*g.BYTES_PER_ELEMENT,g,b.start,b.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(s.deleteBuffer(m.buffer),t.delete(h))}function f(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,n(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,m),p.version=h.version}}return{get:o,remove:c,update:f}}var pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mb=`#ifdef USE_ALPHAHASH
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
#endif`,gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_b=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yb=`#ifdef USE_AOMAP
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
#endif`,Sb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Eb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ab=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wb=`#ifdef USE_IRIDESCENCE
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
#endif`,Rb=`#ifdef USE_BUMPMAP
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
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bb=`#define PI 3.141592653589793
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
} // validated`,Ib=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fb=`vec3 transformedNormal = objectNormal;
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
#endif`,Hb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qb=`#ifdef USE_ENVMAP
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
#endif`,jb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yb=`#ifdef USE_ENVMAP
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
#endif`,Zb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kb=`#ifdef USE_ENVMAP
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
#endif`,Qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tT=`#ifdef USE_FOG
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
}`,nT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,aT=`varying vec3 vViewPosition;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,sT=`#ifdef USE_ENVMAP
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
#endif`,oT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cT=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fT=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,hT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,dT=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pT=`#if defined( RE_IndirectDiffuse )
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
#endif`,mT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
#endif`,ET=`#if defined( USE_POINTS_UV )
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
#endif`,bT=`float metalnessFactor = metalness;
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
#endif`,wT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
#endif`,DT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,LT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zT=`#ifdef USE_NORMALMAP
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
#endif`,BT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,WT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,KT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,QT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,JT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,$T=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tA=`#ifdef USE_SKINNING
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
#endif`,eA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nA=`#ifdef USE_SKINNING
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
#endif`,iA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oA=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lA=`#ifdef USE_TRANSMISSION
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
#endif`,cA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pA=`uniform sampler2D t2D;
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
}`,mA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_A=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xA=`#include <common>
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
}`,yA=`#if DEPTH_PACKING == 3200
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
}`,SA=`#define DISTANCE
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
}`,MA=`#define DISTANCE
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
}`,EA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TA=`uniform float scale;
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
}`,AA=`uniform vec3 diffuse;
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
}`,wA=`#include <common>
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
}`,RA=`uniform vec3 diffuse;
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
}`,CA=`#define LAMBERT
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
}`,DA=`#define LAMBERT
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
}`,UA=`#define MATCAP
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
}`,LA=`#define MATCAP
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
}`,NA=`#define NORMAL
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
}`,OA=`#define NORMAL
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
}`,PA=`#define PHONG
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
}`,zA=`#define PHONG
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
}`,BA=`#define STANDARD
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
}`,IA=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,FA=`#define TOON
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
}`,HA=`#define TOON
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
}`,GA=`uniform float size;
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
}`,VA=`uniform vec3 diffuse;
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
}`,kA=`#include <common>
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
}`,XA=`uniform vec3 color;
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
}`,WA=`uniform float rotation;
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
}`,qA=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:pb,alphahash_pars_fragment:mb,alphamap_fragment:gb,alphamap_pars_fragment:vb,alphatest_fragment:_b,alphatest_pars_fragment:xb,aomap_fragment:yb,aomap_pars_fragment:Sb,batching_pars_vertex:Mb,batching_vertex:Eb,begin_vertex:bb,beginnormal_vertex:Tb,bsdfs:Ab,iridescence_fragment:wb,bumpmap_pars_fragment:Rb,clipping_planes_fragment:Cb,clipping_planes_pars_fragment:Db,clipping_planes_pars_vertex:Ub,clipping_planes_vertex:Lb,color_fragment:Nb,color_pars_fragment:Ob,color_pars_vertex:Pb,color_vertex:zb,common:Bb,cube_uv_reflection_fragment:Ib,defaultnormal_vertex:Fb,displacementmap_pars_vertex:Hb,displacementmap_vertex:Gb,emissivemap_fragment:Vb,emissivemap_pars_fragment:kb,colorspace_fragment:Xb,colorspace_pars_fragment:Wb,envmap_fragment:qb,envmap_common_pars_fragment:jb,envmap_pars_fragment:Yb,envmap_pars_vertex:Zb,envmap_physical_pars_fragment:sT,envmap_vertex:Kb,fog_vertex:Qb,fog_pars_vertex:Jb,fog_fragment:$b,fog_pars_fragment:tT,gradientmap_pars_fragment:eT,lightmap_pars_fragment:nT,lights_lambert_fragment:iT,lights_lambert_pars_fragment:aT,lights_pars_begin:rT,lights_toon_fragment:oT,lights_toon_pars_fragment:lT,lights_phong_fragment:cT,lights_phong_pars_fragment:uT,lights_physical_fragment:fT,lights_physical_pars_fragment:hT,lights_fragment_begin:dT,lights_fragment_maps:pT,lights_fragment_end:mT,logdepthbuf_fragment:gT,logdepthbuf_pars_fragment:vT,logdepthbuf_pars_vertex:_T,logdepthbuf_vertex:xT,map_fragment:yT,map_pars_fragment:ST,map_particle_fragment:MT,map_particle_pars_fragment:ET,metalnessmap_fragment:bT,metalnessmap_pars_fragment:TT,morphinstance_vertex:AT,morphcolor_vertex:wT,morphnormal_vertex:RT,morphtarget_pars_vertex:CT,morphtarget_vertex:DT,normal_fragment_begin:UT,normal_fragment_maps:LT,normal_pars_fragment:NT,normal_pars_vertex:OT,normal_vertex:PT,normalmap_pars_fragment:zT,clearcoat_normal_fragment_begin:BT,clearcoat_normal_fragment_maps:IT,clearcoat_pars_fragment:FT,iridescence_pars_fragment:HT,opaque_fragment:GT,packing:VT,premultiplied_alpha_fragment:kT,project_vertex:XT,dithering_fragment:WT,dithering_pars_fragment:qT,roughnessmap_fragment:jT,roughnessmap_pars_fragment:YT,shadowmap_pars_fragment:ZT,shadowmap_pars_vertex:KT,shadowmap_vertex:QT,shadowmask_pars_fragment:JT,skinbase_vertex:$T,skinning_pars_vertex:tA,skinning_vertex:eA,skinnormal_vertex:nA,specularmap_fragment:iA,specularmap_pars_fragment:aA,tonemapping_fragment:rA,tonemapping_pars_fragment:sA,transmission_fragment:oA,transmission_pars_fragment:lA,uv_pars_fragment:cA,uv_pars_vertex:uA,uv_vertex:fA,worldpos_vertex:hA,background_vert:dA,background_frag:pA,backgroundCube_vert:mA,backgroundCube_frag:gA,cube_vert:vA,cube_frag:_A,depth_vert:xA,depth_frag:yA,distanceRGBA_vert:SA,distanceRGBA_frag:MA,equirect_vert:EA,equirect_frag:bA,linedashed_vert:TA,linedashed_frag:AA,meshbasic_vert:wA,meshbasic_frag:RA,meshlambert_vert:CA,meshlambert_frag:DA,meshmatcap_vert:UA,meshmatcap_frag:LA,meshnormal_vert:NA,meshnormal_frag:OA,meshphong_vert:PA,meshphong_frag:zA,meshphysical_vert:BA,meshphysical_frag:IA,meshtoon_vert:FA,meshtoon_frag:HA,points_vert:GA,points_frag:VA,shadow_vert:kA,shadow_frag:XA,sprite_vert:WA,sprite_frag:qA},qt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ii={basic:{uniforms:Hn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Hn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Hn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Hn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Hn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Hn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Hn([qt.points,qt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Hn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Hn([qt.common,qt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Hn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Hn([qt.sprite,qt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Hn([qt.common,qt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Hn([qt.lights,qt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Ii.physical={uniforms:Hn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const eu={r:0,b:0,g:0},Ar=new Vi,jA=new tn;function YA(s,t,n,r,o,c,f){const h=new Ue(0);let m=c===!0?0:1,p,g,v=null,x=0,y=null;function E(C){let w=C.isScene===!0?C.background:null;return w&&w.isTexture&&(w=(C.backgroundBlurriness>0?n:t).get(w)),w}function b(C){let w=!1;const P=E(C);P===null?_(h,m):P&&P.isColor&&(_(P,1),w=!0);const z=s.xr.getEnvironmentBlendMode();z==="additive"?r.buffers.color.setClear(0,0,0,1,f):z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,f),(s.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(C,w){const P=E(w);P&&(P.isCubeTexture||P.mapping===mu)?(g===void 0&&(g=new Ci(new Hr(1,1,1),new nr({name:"BackgroundCubeMaterial",uniforms:Zs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(z,N,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Ar.copy(w.backgroundRotation),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),g.material.uniforms.envMap.value=P,g.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(jA.makeRotationFromEuler(Ar)),g.material.toneMapped=Pe.getTransfer(P.colorSpace)!==Xe,(v!==P||x!==P.version||y!==s.toneMapping)&&(g.material.needsUpdate=!0,v=P,x=P.version,y=s.toneMapping),g.layers.enableAll(),C.unshift(g,g.geometry,g.material,0,0,null)):P&&P.isTexture&&(p===void 0&&(p=new Ci(new $s(2,2),new nr({name:"BackgroundMaterial",uniforms:Zs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=P,p.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,p.material.toneMapped=Pe.getTransfer(P.colorSpace)!==Xe,P.matrixAutoUpdate===!0&&P.updateMatrix(),p.material.uniforms.uvTransform.value.copy(P.matrix),(v!==P||x!==P.version||y!==s.toneMapping)&&(p.material.needsUpdate=!0,v=P,x=P.version,y=s.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null))}function _(C,w){C.getRGB(eu,hx(s)),r.buffers.color.setClear(eu.r,eu.g,eu.b,w,f)}function L(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(C,w=1){h.set(C),m=w,_(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(C){m=C,_(h,m)},render:b,addToRenderList:S,dispose:L}}function ZA(s,t){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=x(null);let c=o,f=!1;function h(T,B,Y,et,ht){let st=!1;const I=v(et,Y,B);c!==I&&(c=I,p(c.object)),st=y(T,et,Y,ht),st&&E(T,et,Y,ht),ht!==null&&t.update(ht,s.ELEMENT_ARRAY_BUFFER),(st||f)&&(f=!1,w(T,B,Y,et),ht!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function m(){return s.createVertexArray()}function p(T){return s.bindVertexArray(T)}function g(T){return s.deleteVertexArray(T)}function v(T,B,Y){const et=Y.wireframe===!0;let ht=r[T.id];ht===void 0&&(ht={},r[T.id]=ht);let st=ht[B.id];st===void 0&&(st={},ht[B.id]=st);let I=st[et];return I===void 0&&(I=x(m()),st[et]=I),I}function x(T){const B=[],Y=[],et=[];for(let ht=0;ht<n;ht++)B[ht]=0,Y[ht]=0,et[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:et,object:T,attributes:{},index:null}}function y(T,B,Y,et){const ht=c.attributes,st=B.attributes;let I=0;const X=Y.getAttributes();for(const Z in X)if(X[Z].location>=0){const Rt=ht[Z];let F=st[Z];if(F===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(F=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(F=T.instanceColor)),Rt===void 0||Rt.attribute!==F||F&&Rt.data!==F.data)return!0;I++}return c.attributesNum!==I||c.index!==et}function E(T,B,Y,et){const ht={},st=B.attributes;let I=0;const X=Y.getAttributes();for(const Z in X)if(X[Z].location>=0){let Rt=st[Z];Rt===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(Rt=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(Rt=T.instanceColor));const F={};F.attribute=Rt,Rt&&Rt.data&&(F.data=Rt.data),ht[Z]=F,I++}c.attributes=ht,c.attributesNum=I,c.index=et}function b(){const T=c.newAttributes;for(let B=0,Y=T.length;B<Y;B++)T[B]=0}function S(T){_(T,0)}function _(T,B){const Y=c.newAttributes,et=c.enabledAttributes,ht=c.attributeDivisors;Y[T]=1,et[T]===0&&(s.enableVertexAttribArray(T),et[T]=1),ht[T]!==B&&(s.vertexAttribDivisor(T,B),ht[T]=B)}function L(){const T=c.newAttributes,B=c.enabledAttributes;for(let Y=0,et=B.length;Y<et;Y++)B[Y]!==T[Y]&&(s.disableVertexAttribArray(Y),B[Y]=0)}function C(T,B,Y,et,ht,st,I){I===!0?s.vertexAttribIPointer(T,B,Y,ht,st):s.vertexAttribPointer(T,B,Y,et,ht,st)}function w(T,B,Y,et){b();const ht=et.attributes,st=Y.getAttributes(),I=B.defaultAttributeValues;for(const X in st){const Z=st[X];if(Z.location>=0){let ot=ht[X];if(ot===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(ot=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(ot=T.instanceColor)),ot!==void 0){const Rt=ot.normalized,F=ot.itemSize,tt=t.get(ot);if(tt===void 0)continue;const Et=tt.buffer,Nt=tt.type,Vt=tt.bytesPerElement,at=Nt===s.INT||Nt===s.UNSIGNED_INT||ot.gpuType===pp;if(ot.isInterleavedBufferAttribute){const pt=ot.data,Ht=pt.stride,Gt=ot.offset;if(pt.isInstancedInterleavedBuffer){for(let jt=0;jt<Z.locationSize;jt++)_(Z.location+jt,pt.meshPerAttribute);T.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let jt=0;jt<Z.locationSize;jt++)S(Z.location+jt);s.bindBuffer(s.ARRAY_BUFFER,Et);for(let jt=0;jt<Z.locationSize;jt++)C(Z.location+jt,F/Z.locationSize,Nt,Rt,Ht*Vt,(Gt+F/Z.locationSize*jt)*Vt,at)}else{if(ot.isInstancedBufferAttribute){for(let pt=0;pt<Z.locationSize;pt++)_(Z.location+pt,ot.meshPerAttribute);T.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let pt=0;pt<Z.locationSize;pt++)S(Z.location+pt);s.bindBuffer(s.ARRAY_BUFFER,Et);for(let pt=0;pt<Z.locationSize;pt++)C(Z.location+pt,F/Z.locationSize,Nt,Rt,F*Vt,F/Z.locationSize*pt*Vt,at)}}else if(I!==void 0){const Rt=I[X];if(Rt!==void 0)switch(Rt.length){case 2:s.vertexAttrib2fv(Z.location,Rt);break;case 3:s.vertexAttrib3fv(Z.location,Rt);break;case 4:s.vertexAttrib4fv(Z.location,Rt);break;default:s.vertexAttrib1fv(Z.location,Rt)}}}}L()}function P(){V();for(const T in r){const B=r[T];for(const Y in B){const et=B[Y];for(const ht in et)g(et[ht].object),delete et[ht];delete B[Y]}delete r[T]}}function z(T){if(r[T.id]===void 0)return;const B=r[T.id];for(const Y in B){const et=B[Y];for(const ht in et)g(et[ht].object),delete et[ht];delete B[Y]}delete r[T.id]}function N(T){for(const B in r){const Y=r[B];if(Y[T.id]===void 0)continue;const et=Y[T.id];for(const ht in et)g(et[ht].object),delete et[ht];delete Y[T.id]}}function V(){U(),f=!0,c!==o&&(c=o,p(c.object))}function U(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:V,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:z,releaseStatesOfProgram:N,initAttributes:b,enableAttribute:S,disableUnusedAttributes:L}}function KA(s,t,n){let r;function o(p){r=p}function c(p,g){s.drawArrays(r,p,g),n.update(g,r,1)}function f(p,g,v){v!==0&&(s.drawArraysInstanced(r,p,g,v),n.update(g,r,v))}function h(p,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,g,0,v);let y=0;for(let E=0;E<v;E++)y+=g[E];n.update(y,r,1)}function m(p,g,v,x){if(v===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<p.length;E++)f(p[E],g[E],x[E]);else{y.multiDrawArraysInstancedWEBGL(r,p,0,g,0,x,0,v);let E=0;for(let b=0;b<v;b++)E+=g[b]*x[b];n.update(E,r,1)}}this.setMode=o,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function QA(s,t,n,r){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");o=s.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function f(N){return!(N!==Ri&&r.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(N){const V=N===_l&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Gi&&r.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==xa&&!V)}function m(N){if(N==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const g=m(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const v=n.logarithmicDepthBuffer===!0,x=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=E>0,z=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:L,maxVaryings:C,maxFragmentUniforms:w,vertexTextures:P,maxSamples:z}}function JA(s){const t=this;let n=null,r=0,o=!1,c=!1;const f=new Rr,h=new xe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const y=v.length!==0||x||r!==0||o;return o=x,r=v.length,y},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,x){n=g(v,x,0)},this.setState=function(v,x,y){const E=v.clippingPlanes,b=v.clipIntersection,S=v.clipShadows,_=s.get(v);if(!o||E===null||E.length===0||c&&!S)c?g(null):p();else{const L=c?0:r,C=L*4;let w=_.clippingState||null;m.value=w,w=g(E,x,C,y);for(let P=0;P!==C;++P)w[P]=n[P];_.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=L}};function p(){m.value!==n&&(m.value=n,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function g(v,x,y,E){const b=v!==null?v.length:0;let S=null;if(b!==0){if(S=m.value,E!==!0||S===null){const _=y+b*4,L=x.matrixWorldInverse;h.getNormalMatrix(L),(S===null||S.length<_)&&(S=new Float32Array(_));for(let C=0,w=y;C!==b;++C,w+=4)f.copy(v[C]).applyMatrix4(L,h),f.normal.toArray(S,w),S[w+3]=f.constant}m.value=S,m.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,S}}function $A(s){let t=new WeakMap;function n(f,h){return h===wd?f.mapping=qs:h===Rd&&(f.mapping=js),f}function r(f){if(f&&f.isTexture){const h=f.mapping;if(h===wd||h===Rd)if(t.has(f)){const m=t.get(f).texture;return n(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const p=new _E(m.height);return p.fromEquirectangularTexture(s,f),t.set(f,p),f.addEventListener("dispose",o),n(p.texture,f.mapping)}else return null}}return f}function o(f){const h=f.target;h.removeEventListener("dispose",o);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}const Gs=4,h_=[.125,.215,.35,.446,.526,.582],Ur=20,ld=new Lp,d_=new Ue;let cd=null,ud=0,fd=0,hd=!1;const Cr=(1+Math.sqrt(5))/2,Bs=1/Cr,p_=[new j(-Cr,Bs,0),new j(Cr,Bs,0),new j(-Bs,0,Cr),new j(Bs,0,Cr),new j(0,Cr,-Bs),new j(0,Cr,Bs),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],t2=new j;class m_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,r=.1,o=100,c={}){const{size:f=256,position:h=t2}=c;cd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),fd=this._renderer.getActiveMipmapLevel(),hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,r,o,m,h),n>0&&this._blur(m,0,0,n),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=__(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cd,ud,fd),this._renderer.xr.enabled=hd,t.scissorTest=!1,nu(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===qs||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),fd=this._renderer.getActiveMipmapLevel(),hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:_l,format:Ri,colorSpace:Ys,depthBuffer:!1},o=g_(t,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=g_(t,n,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e2(c)),this._blurMaterial=n2(c,t,n)}return o}_compileMaterial(t){const n=new Ci(this._lodPlanes[0],t);this._renderer.compile(n,ld)}_sceneToCubeUV(t,n,r,o,c){const m=new vi(90,1,n,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,x=v.autoClear,y=v.toneMapping;v.getClearColor(d_),v.toneMapping=tr,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(o),v.clearDepth(),v.setRenderTarget(null));const b=new ai({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),S=new Ci(new Hr,b);let _=!1;const L=t.background;L?L.isColor&&(b.color.copy(L),t.background=null,_=!0):(b.color.copy(d_),_=!0);for(let C=0;C<6;C++){const w=C%3;w===0?(m.up.set(0,p[C],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+g[C],c.y,c.z)):w===1?(m.up.set(0,0,p[C]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+g[C],c.z)):(m.up.set(0,p[C],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+g[C]));const P=this._cubeSize;nu(o,w*P,C>2?P:0,P,P),v.setRenderTarget(o),_&&v.render(S,m),v.render(t,m)}S.geometry.dispose(),S.material.dispose(),v.toneMapping=y,v.autoClear=x,t.background=L}_textureToCubeUV(t,n){const r=this._renderer,o=t.mapping===qs||t.mapping===js;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=__()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=v_());const c=o?this._cubemapMaterial:this._equirectMaterial,f=new Ci(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const m=this._cubeSize;nu(n,0,0,3*m,2*m),r.setRenderTarget(n),r.render(f,ld)}_applyPMREM(t){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=p_[(o-c-1)%p_.length];this._blur(t,c-1,c,f,h)}n.autoClear=r}_blur(t,n,r,o,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,n,r,o,"latitudinal",c),this._halfBlur(f,t,r,r,o,"longitudinal",c)}_halfBlur(t,n,r,o,c,f,h){const m=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new Ci(this._lodPlanes[o],p),x=p.uniforms,y=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*Ur-1),b=c/E,S=isFinite(c)?1+Math.floor(g*b):Ur;S>Ur&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ur}`);const _=[];let L=0;for(let N=0;N<Ur;++N){const V=N/b,U=Math.exp(-V*V/2);_.push(U),N===0?L+=U:N<S&&(L+=2*U)}for(let N=0;N<_.length;N++)_[N]=_[N]/L;x.envMap.value=t.texture,x.samples.value=S,x.weights.value=_,x.latitudinal.value=f==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:C}=this;x.dTheta.value=E,x.mipInt.value=C-r;const w=this._sizeLods[o],P=3*w*(o>C-Gs?o-C+Gs:0),z=4*(this._cubeSize-w);nu(n,P,z,3*w,2*w),m.setRenderTarget(n),m.render(v,ld)}}function e2(s){const t=[],n=[],r=[];let o=s;const c=s-Gs+1+h_.length;for(let f=0;f<c;f++){const h=Math.pow(2,o);n.push(h);let m=1/h;f>s-Gs?m=h_[f-s+Gs-1]:f===0&&(m=0),r.push(m);const p=1/(h-2),g=-p,v=1+p,x=[g,g,v,g,v,v,g,g,v,v,g,v],y=6,E=6,b=3,S=2,_=1,L=new Float32Array(b*E*y),C=new Float32Array(S*E*y),w=new Float32Array(_*E*y);for(let z=0;z<y;z++){const N=z%3*2/3-1,V=z>2?0:-1,U=[N,V,0,N+2/3,V,0,N+2/3,V+1,0,N,V,0,N+2/3,V+1,0,N,V+1,0];L.set(U,b*E*z),C.set(x,S*E*z);const T=[z,z,z,z,z,z];w.set(T,_*E*z)}const P=new yi;P.setAttribute("position",new xi(L,b)),P.setAttribute("uv",new xi(C,S)),P.setAttribute("faceIndex",new xi(w,_)),t.push(P),o>Gs&&o--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function g_(s,t,n){const r=new Br(s,t,n);return r.texture.mapping=mu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function nu(s,t,n,r,o){s.viewport.set(t,n,r,o),s.scissor.set(t,n,r,o)}function n2(s,t,n){const r=new Float32Array(Ur),o=new j(0,1,0);return new nr({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Np(),fragmentShader:`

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
		`,blending:$a,depthTest:!1,depthWrite:!1})}function v_(){return new nr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Np(),fragmentShader:`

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
		`,blending:$a,depthTest:!1,depthWrite:!1})}function __(){return new nr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$a,depthTest:!1,depthWrite:!1})}function Np(){return`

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
	`}function i2(s){let t=new WeakMap,n=null;function r(h){if(h&&h.isTexture){const m=h.mapping,p=m===wd||m===Rd,g=m===qs||m===js;if(p||g){let v=t.get(h);const x=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new m_(s)),v=p?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const y=h.image;return p&&y&&y.height>0||g&&y&&o(y)?(n===null&&(n=new m_(s)),v=p?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function o(h){let m=0;const p=6;for(let g=0;g<p;g++)h[g]!==void 0&&m++;return m===p}function c(h){const m=h.target;m.removeEventListener("dispose",c);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function f(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function a2(s){const t={};function n(r){if(t[r]!==void 0)return t[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return t[r]=o,o}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const o=n(r);return o===null&&pl("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function r2(s,t,n,r){const o={},c=new WeakMap;function f(v){const x=v.target;x.index!==null&&t.remove(x.index);for(const E in x.attributes)t.remove(x.attributes[E]);x.removeEventListener("dispose",f),delete o[x.id];const y=c.get(x);y&&(t.remove(y),c.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function h(v,x){return o[x.id]===!0||(x.addEventListener("dispose",f),o[x.id]=!0,n.memory.geometries++),x}function m(v){const x=v.attributes;for(const y in x)t.update(x[y],s.ARRAY_BUFFER)}function p(v){const x=[],y=v.index,E=v.attributes.position;let b=0;if(y!==null){const L=y.array;b=y.version;for(let C=0,w=L.length;C<w;C+=3){const P=L[C+0],z=L[C+1],N=L[C+2];x.push(P,z,z,N,N,P)}}else if(E!==void 0){const L=E.array;b=E.version;for(let C=0,w=L.length/3-1;C<w;C+=3){const P=C+0,z=C+1,N=C+2;x.push(P,z,z,N,N,P)}}else return;const S=new(sx(x)?fx:ux)(x,1);S.version=b;const _=c.get(v);_&&t.remove(_),c.set(v,S)}function g(v){const x=c.get(v);if(x){const y=v.index;y!==null&&x.version<y.version&&p(v)}else p(v);return c.get(v)}return{get:h,update:m,getWireframeAttribute:g}}function s2(s,t,n){let r;function o(x){r=x}let c,f;function h(x){c=x.type,f=x.bytesPerElement}function m(x,y){s.drawElements(r,y,c,x*f),n.update(y,r,1)}function p(x,y,E){E!==0&&(s.drawElementsInstanced(r,y,c,x*f,E),n.update(y,r,E))}function g(x,y,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,c,x,0,E);let S=0;for(let _=0;_<E;_++)S+=y[_];n.update(S,r,1)}function v(x,y,E,b){if(E===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<x.length;_++)p(x[_]/f,y[_],b[_]);else{S.multiDrawElementsInstancedWEBGL(r,y,0,c,x,0,b,0,E);let _=0;for(let L=0;L<E;L++)_+=y[L]*b[L];n.update(_,r,1)}}this.setMode=o,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function o2(s){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,f,h){switch(n.calls++,f){case s.TRIANGLES:n.triangles+=h*(c/3);break;case s.LINES:n.lines+=h*(c/2);break;case s.LINE_STRIP:n.lines+=h*(c-1);break;case s.LINE_LOOP:n.lines+=h*c;break;case s.POINTS:n.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:r}}function l2(s,t,n){const r=new WeakMap,o=new We;function c(f,h,m){const p=f.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let x=r.get(h);if(x===void 0||x.count!==v){let T=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",T)};var y=T;x!==void 0&&x.texture.dispose();const E=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],C=h.morphAttributes.color||[];let w=0;E===!0&&(w=1),b===!0&&(w=2),S===!0&&(w=3);let P=h.attributes.position.count*w,z=1;P>t.maxTextureSize&&(z=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const N=new Float32Array(P*z*4*v),V=new ox(N,P,z,v);V.type=xa,V.needsUpdate=!0;const U=w*4;for(let B=0;B<v;B++){const Y=_[B],et=L[B],ht=C[B],st=P*z*4*B;for(let I=0;I<Y.count;I++){const X=I*U;E===!0&&(o.fromBufferAttribute(Y,I),N[st+X+0]=o.x,N[st+X+1]=o.y,N[st+X+2]=o.z,N[st+X+3]=0),b===!0&&(o.fromBufferAttribute(et,I),N[st+X+4]=o.x,N[st+X+5]=o.y,N[st+X+6]=o.z,N[st+X+7]=0),S===!0&&(o.fromBufferAttribute(ht,I),N[st+X+8]=o.x,N[st+X+9]=o.y,N[st+X+10]=o.z,N[st+X+11]=ht.itemSize===4?o.w:1)}}x={count:v,texture:V,size:new Xt(P,z)},r.set(h,x),h.addEventListener("dispose",T)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",f.morphTexture,n);else{let E=0;for(let S=0;S<p.length;S++)E+=p[S];const b=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(s,"morphTargetBaseInfluence",b),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",x.texture,n),m.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:c}}function c2(s,t,n,r){let o=new WeakMap;function c(m){const p=r.render.frame,g=m.geometry,v=t.get(m,g);if(o.get(v)!==p&&(t.update(v),o.set(v,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),o.get(m)!==p&&(n.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,s.ARRAY_BUFFER),o.set(m,p))),m.isSkinnedMesh){const x=m.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return v}function f(){o=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),n.remove(p.instanceMatrix),p.instanceColor!==null&&n.remove(p.instanceColor)}return{update:c,dispose:f}}const Cx=new Dn,x_=new mx(1,1),Dx=new ox,Ux=new tE,Lx=new px,y_=[],S_=[],M_=new Float32Array(16),E_=new Float32Array(9),b_=new Float32Array(4);function to(s,t,n){const r=s[0];if(r<=0||r>0)return s;const o=t*n;let c=y_[o];if(c===void 0&&(c=new Float32Array(o),y_[o]=c),t!==0){r.toArray(c,0);for(let f=1,h=0;f!==t;++f)h+=n,s[f].toArray(c,h)}return c}function gn(s,t){if(s.length!==t.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==t[n])return!1;return!0}function vn(s,t){for(let n=0,r=t.length;n<r;n++)s[n]=t[n]}function gu(s,t){let n=S_[t];n===void 0&&(n=new Int32Array(t),S_[t]=n);for(let r=0;r!==t;++r)n[r]=s.allocateTextureUnit();return n}function u2(s,t){const n=this.cache;n[0]!==t&&(s.uniform1f(this.addr,t),n[0]=t)}function f2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gn(n,t))return;s.uniform2fv(this.addr,t),vn(n,t)}}function h2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gn(n,t))return;s.uniform3fv(this.addr,t),vn(n,t)}}function d2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gn(n,t))return;s.uniform4fv(this.addr,t),vn(n,t)}}function p2(s,t){const n=this.cache,r=t.elements;if(r===void 0){if(gn(n,t))return;s.uniformMatrix2fv(this.addr,!1,t),vn(n,t)}else{if(gn(n,r))return;b_.set(r),s.uniformMatrix2fv(this.addr,!1,b_),vn(n,r)}}function m2(s,t){const n=this.cache,r=t.elements;if(r===void 0){if(gn(n,t))return;s.uniformMatrix3fv(this.addr,!1,t),vn(n,t)}else{if(gn(n,r))return;E_.set(r),s.uniformMatrix3fv(this.addr,!1,E_),vn(n,r)}}function g2(s,t){const n=this.cache,r=t.elements;if(r===void 0){if(gn(n,t))return;s.uniformMatrix4fv(this.addr,!1,t),vn(n,t)}else{if(gn(n,r))return;M_.set(r),s.uniformMatrix4fv(this.addr,!1,M_),vn(n,r)}}function v2(s,t){const n=this.cache;n[0]!==t&&(s.uniform1i(this.addr,t),n[0]=t)}function _2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gn(n,t))return;s.uniform2iv(this.addr,t),vn(n,t)}}function x2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gn(n,t))return;s.uniform3iv(this.addr,t),vn(n,t)}}function y2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gn(n,t))return;s.uniform4iv(this.addr,t),vn(n,t)}}function S2(s,t){const n=this.cache;n[0]!==t&&(s.uniform1ui(this.addr,t),n[0]=t)}function M2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gn(n,t))return;s.uniform2uiv(this.addr,t),vn(n,t)}}function E2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gn(n,t))return;s.uniform3uiv(this.addr,t),vn(n,t)}}function b2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gn(n,t))return;s.uniform4uiv(this.addr,t),vn(n,t)}}function T2(s,t,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?(x_.compareFunction=ax,c=x_):c=Cx,n.setTexture2D(t||c,o)}function A2(s,t,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture3D(t||Ux,o)}function w2(s,t,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTextureCube(t||Lx,o)}function R2(s,t,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture2DArray(t||Dx,o)}function C2(s){switch(s){case 5126:return u2;case 35664:return f2;case 35665:return h2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return v2;case 35667:case 35671:return _2;case 35668:case 35672:return x2;case 35669:case 35673:return y2;case 5125:return S2;case 36294:return M2;case 36295:return E2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return R2}}function D2(s,t){s.uniform1fv(this.addr,t)}function U2(s,t){const n=to(t,this.size,2);s.uniform2fv(this.addr,n)}function L2(s,t){const n=to(t,this.size,3);s.uniform3fv(this.addr,n)}function N2(s,t){const n=to(t,this.size,4);s.uniform4fv(this.addr,n)}function O2(s,t){const n=to(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function P2(s,t){const n=to(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function z2(s,t){const n=to(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function B2(s,t){s.uniform1iv(this.addr,t)}function I2(s,t){s.uniform2iv(this.addr,t)}function F2(s,t){s.uniform3iv(this.addr,t)}function H2(s,t){s.uniform4iv(this.addr,t)}function G2(s,t){s.uniform1uiv(this.addr,t)}function V2(s,t){s.uniform2uiv(this.addr,t)}function k2(s,t){s.uniform3uiv(this.addr,t)}function X2(s,t){s.uniform4uiv(this.addr,t)}function W2(s,t,n){const r=this.cache,o=t.length,c=gu(n,o);gn(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==o;++f)n.setTexture2D(t[f]||Cx,c[f])}function q2(s,t,n){const r=this.cache,o=t.length,c=gu(n,o);gn(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==o;++f)n.setTexture3D(t[f]||Ux,c[f])}function j2(s,t,n){const r=this.cache,o=t.length,c=gu(n,o);gn(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==o;++f)n.setTextureCube(t[f]||Lx,c[f])}function Y2(s,t,n){const r=this.cache,o=t.length,c=gu(n,o);gn(r,c)||(s.uniform1iv(this.addr,c),vn(r,c));for(let f=0;f!==o;++f)n.setTexture2DArray(t[f]||Dx,c[f])}function Z2(s){switch(s){case 5126:return D2;case 35664:return U2;case 35665:return L2;case 35666:return N2;case 35674:return O2;case 35675:return P2;case 35676:return z2;case 5124:case 35670:return B2;case 35667:case 35671:return I2;case 35668:case 35672:return F2;case 35669:case 35673:return H2;case 5125:return G2;case 36294:return V2;case 36295:return k2;case 36296:return X2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return Y2}}class K2{constructor(t,n,r){this.id=t,this.addr=r,this.cache=[],this.type=n.type,this.setValue=C2(n.type)}}class Q2{constructor(t,n,r){this.id=t,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Z2(n.type)}}class J2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,r){const o=this.seq;for(let c=0,f=o.length;c!==f;++c){const h=o[c];h.setValue(t,n[h.id],r)}}}const dd=/(\w+)(\])?(\[|\.)?/g;function T_(s,t){s.seq.push(t),s.map[t.id]=t}function $2(s,t,n){const r=s.name,o=r.length;for(dd.lastIndex=0;;){const c=dd.exec(r),f=dd.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&f+2===o){T_(n,p===void 0?new K2(h,s,t):new Q2(h,s,t));break}else{let v=n.map[h];v===void 0&&(v=new J2(h),T_(n,v)),n=v}}}class uu{constructor(t,n){this.seq=[],this.map={};const r=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const c=t.getActiveUniform(n,o),f=t.getUniformLocation(n,c.name);$2(c,f,this)}}setValue(t,n,r,o){const c=this.map[n];c!==void 0&&c.setValue(t,r,o)}setOptional(t,n,r){const o=n[r];o!==void 0&&this.setValue(t,r,o)}static upload(t,n,r,o){for(let c=0,f=n.length;c!==f;++c){const h=n[c],m=r[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,o)}}static seqWithValue(t,n){const r=[];for(let o=0,c=t.length;o!==c;++o){const f=t[o];f.id in n&&r.push(f)}return r}}function A_(s,t,n){const r=s.createShader(t);return s.shaderSource(r,n),s.compileShader(r),r}const tw=37297;let ew=0;function nw(s,t){const n=s.split(`
`),r=[],o=Math.max(t-6,0),c=Math.min(t+6,n.length);for(let f=o;f<c;f++){const h=f+1;r.push(`${h===t?">":" "} ${h}: ${n[f]}`)}return r.join(`
`)}const w_=new xe;function iw(s){Pe._getMatrix(w_,Pe.workingColorSpace,s);const t=`mat3( ${w_.elements.map(n=>n.toFixed(4))} )`;switch(Pe.getTransfer(s)){case hu:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function R_(s,t,n){const r=s.getShaderParameter(t,s.COMPILE_STATUS),c=(s.getShaderInfoLog(t)||"").trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return n.toUpperCase()+`

`+c+`

`+nw(s.getShaderSource(t),h)}else return c}function aw(s,t){const n=iw(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function rw(s,t){let n;switch(t){case d1:n="Linear";break;case p1:n="Reinhard";break;case m1:n="Cineon";break;case g1:n="ACESFilmic";break;case _1:n="AgX";break;case x1:n="Neutral";break;case v1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const iu=new j;function sw(){Pe.getLuminanceCoefficients(iu);const s=iu.x.toFixed(4),t=iu.y.toFixed(4),n=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ow(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function lw(s){const t=[];for(const n in s){const r=s[n];r!==!1&&t.push("#define "+n+" "+r)}return t.join(`
`)}function cw(s,t){const n={},r=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(t,o),f=c.name;let h=1;c.type===s.FLOAT_MAT2&&(h=2),c.type===s.FLOAT_MAT3&&(h=3),c.type===s.FLOAT_MAT4&&(h=4),n[f]={type:c.type,location:s.getAttribLocation(t,f),locationSize:h}}return n}function el(s){return s!==""}function C_(s,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function D_(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const uw=/^[ \t]*#include +<([\w\d./]+)>/gm;function lp(s){return s.replace(uw,hw)}const fw=new Map;function hw(s,t){let n=ye[t];if(n===void 0){const r=fw.get(t);if(r!==void 0)n=ye[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return lp(n)}const dw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U_(s){return s.replace(dw,pw)}function pw(s,t,n,r){let o="";for(let c=parseInt(t);c<parseInt(n);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function L_(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mw(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===q_?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===j_?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ma&&(t="SHADOWMAP_TYPE_VSM"),t}function gw(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qs:case js:t="ENVMAP_TYPE_CUBE";break;case mu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vw(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case js:t="ENVMAP_MODE_REFRACTION";break}return t}function _w(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case dp:t="ENVMAP_BLENDING_MULTIPLY";break;case f1:t="ENVMAP_BLENDING_MIX";break;case h1:t="ENVMAP_BLENDING_ADD";break}return t}function xw(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function yw(s,t,n,r){const o=s.getContext(),c=n.defines;let f=n.vertexShader,h=n.fragmentShader;const m=mw(n),p=gw(n),g=vw(n),v=_w(n),x=xw(n),y=ow(n),E=lw(c),b=o.createProgram();let S,_,L=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(el).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(el).join(`
`),_.length>0&&(_+=`
`)):(S=[L_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),_=[L_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==tr?"#define TONE_MAPPING":"",n.toneMapping!==tr?ye.tonemapping_pars_fragment:"",n.toneMapping!==tr?rw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,aw("linearToOutputTexel",n.outputColorSpace),sw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(el).join(`
`)),f=lp(f),f=C_(f,n),f=D_(f,n),h=lp(h),h=C_(h,n),h=D_(h,n),f=U_(f),h=U_(h),n.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",n.glslVersion===Bv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Bv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const C=L+S+f,w=L+_+h,P=A_(o,o.VERTEX_SHADER,C),z=A_(o,o.FRAGMENT_SHADER,w);o.attachShader(b,P),o.attachShader(b,z),n.index0AttributeName!==void 0?o.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function N(B){if(s.debug.checkShaderErrors){const Y=o.getProgramInfoLog(b)||"",et=o.getShaderInfoLog(P)||"",ht=o.getShaderInfoLog(z)||"",st=Y.trim(),I=et.trim(),X=ht.trim();let Z=!0,ot=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,b,P,z);else{const Rt=R_(o,P,"vertex"),F=R_(o,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+st+`
`+Rt+`
`+F)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(I===""||X==="")&&(ot=!1);ot&&(B.diagnostics={runnable:Z,programLog:st,vertexShader:{log:I,prefix:S},fragmentShader:{log:X,prefix:_}})}o.deleteShader(P),o.deleteShader(z),V=new uu(o,b),U=cw(o,b)}let V;this.getUniforms=function(){return V===void 0&&N(this),V};let U;this.getAttributes=function(){return U===void 0&&N(this),U};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=o.getProgramParameter(b,tw)),T},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ew++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=P,this.fragmentShader=z,this}let Sw=0;class Mw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,r=t.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(r),f=this._getShaderCacheForMaterial(t);return f.has(o)===!1&&(f.add(o),o.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let r=n.get(t);return r===void 0&&(r=new Set,n.set(t,r)),r}_getShaderStage(t){const n=this.shaderCache;let r=n.get(t);return r===void 0&&(r=new Ew(t),n.set(t,r)),r}}class Ew{constructor(t){this.id=Sw++,this.code=t,this.usedTimes=0}}function bw(s,t,n,r,o,c,f){const h=new lx,m=new Mw,p=new Set,g=[],v=o.logarithmicDepthBuffer,x=o.vertexTextures;let y=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(U){return p.add(U),U===0?"uv":`uv${U}`}function S(U,T,B,Y,et){const ht=Y.fog,st=et.geometry,I=U.isMeshStandardMaterial?Y.environment:null,X=(U.isMeshStandardMaterial?n:t).get(U.envMap||I),Z=X&&X.mapping===mu?X.image.height:null,ot=E[U.type];U.precision!==null&&(y=o.getMaxPrecision(U.precision),y!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",y,"instead."));const Rt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,F=Rt!==void 0?Rt.length:0;let tt=0;st.morphAttributes.position!==void 0&&(tt=1),st.morphAttributes.normal!==void 0&&(tt=2),st.morphAttributes.color!==void 0&&(tt=3);let Et,Nt,Vt,at;if(ot){const ge=Ii[ot];Et=ge.vertexShader,Nt=ge.fragmentShader}else Et=U.vertexShader,Nt=U.fragmentShader,m.update(U),Vt=m.getVertexShaderID(U),at=m.getFragmentShaderID(U);const pt=s.getRenderTarget(),Ht=s.state.buffers.depth.getReversed(),Gt=et.isInstancedMesh===!0,jt=et.isBatchedMesh===!0,pe=!!U.map,Se=!!U.matcap,H=!!X,At=!!U.aoMap,Mt=!!U.lightMap,xt=!!U.bumpMap,_t=!!U.normalMap,zt=!!U.displacementMap,Dt=!!U.emissiveMap,Ft=!!U.metalnessMap,ce=!!U.roughnessMap,ue=U.anisotropy>0,O=U.clearcoat>0,A=U.dispersion>0,$=U.iridescence>0,dt=U.sheen>0,Ct=U.transmission>0,mt=ue&&!!U.anisotropyMap,$t=O&&!!U.clearcoatMap,Ot=O&&!!U.clearcoatNormalMap,Kt=O&&!!U.clearcoatRoughnessMap,Qt=$&&!!U.iridescenceMap,Lt=$&&!!U.iridescenceThicknessMap,Bt=dt&&!!U.sheenColorMap,ie=dt&&!!U.sheenRoughnessMap,Yt=!!U.specularMap,lt=!!U.specularColorMap,Pt=!!U.specularIntensityMap,k=Ct&&!!U.transmissionMap,yt=Ct&&!!U.thicknessMap,Ut=!!U.gradientMap,It=!!U.alphaMap,Tt=U.alphaTest>0,gt=!!U.alphaHash,kt=!!U.extensions;let oe=tr;U.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(oe=s.toneMapping);const fe={shaderID:ot,shaderType:U.type,shaderName:U.name,vertexShader:Et,fragmentShader:Nt,defines:U.defines,customVertexShaderID:Vt,customFragmentShaderID:at,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:y,batching:jt,batchingColor:jt&&et._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&et.instanceColor!==null,instancingMorph:Gt&&et.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:pt===null?s.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ys,alphaToCoverage:!!U.alphaToCoverage,map:pe,matcap:Se,envMap:H,envMapMode:H&&X.mapping,envMapCubeUVHeight:Z,aoMap:At,lightMap:Mt,bumpMap:xt,normalMap:_t,displacementMap:x&&zt,emissiveMap:Dt,normalMapObjectSpace:_t&&U.normalMapType===E1,normalMapTangentSpace:_t&&U.normalMapType===ix,metalnessMap:Ft,roughnessMap:ce,anisotropy:ue,anisotropyMap:mt,clearcoat:O,clearcoatMap:$t,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Kt,dispersion:A,iridescence:$,iridescenceMap:Qt,iridescenceThicknessMap:Lt,sheen:dt,sheenColorMap:Bt,sheenRoughnessMap:ie,specularMap:Yt,specularColorMap:lt,specularIntensityMap:Pt,transmission:Ct,transmissionMap:k,thicknessMap:yt,gradientMap:Ut,opaque:U.transparent===!1&&U.blending===Vs&&U.alphaToCoverage===!1,alphaMap:It,alphaTest:Tt,alphaHash:gt,combine:U.combine,mapUv:pe&&b(U.map.channel),aoMapUv:At&&b(U.aoMap.channel),lightMapUv:Mt&&b(U.lightMap.channel),bumpMapUv:xt&&b(U.bumpMap.channel),normalMapUv:_t&&b(U.normalMap.channel),displacementMapUv:zt&&b(U.displacementMap.channel),emissiveMapUv:Dt&&b(U.emissiveMap.channel),metalnessMapUv:Ft&&b(U.metalnessMap.channel),roughnessMapUv:ce&&b(U.roughnessMap.channel),anisotropyMapUv:mt&&b(U.anisotropyMap.channel),clearcoatMapUv:$t&&b(U.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&b(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&b(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&b(U.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&b(U.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&b(U.sheenColorMap.channel),sheenRoughnessMapUv:ie&&b(U.sheenRoughnessMap.channel),specularMapUv:Yt&&b(U.specularMap.channel),specularColorMapUv:lt&&b(U.specularColorMap.channel),specularIntensityMapUv:Pt&&b(U.specularIntensityMap.channel),transmissionMapUv:k&&b(U.transmissionMap.channel),thicknessMapUv:yt&&b(U.thicknessMap.channel),alphaMapUv:It&&b(U.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(_t||ue),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!st.attributes.uv&&(pe||It),fog:!!ht,useFog:U.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:U.flatShading===!0&&U.wireframe===!1,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Ht,skinning:et.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:tt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:U.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:pe&&U.map.isVideoTexture===!0&&Pe.getTransfer(U.map.colorSpace)===Xe,decodeVideoTextureEmissive:Dt&&U.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(U.emissiveMap.colorSpace)===Xe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===_a,flipSided:U.side===jn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:kt&&U.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&U.extensions.multiDraw===!0||jt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return fe.vertexUv1s=p.has(1),fe.vertexUv2s=p.has(2),fe.vertexUv3s=p.has(3),p.clear(),fe}function _(U){const T=[];if(U.shaderID?T.push(U.shaderID):(T.push(U.customVertexShaderID),T.push(U.customFragmentShaderID)),U.defines!==void 0)for(const B in U.defines)T.push(B),T.push(U.defines[B]);return U.isRawShaderMaterial===!1&&(L(T,U),C(T,U),T.push(s.outputColorSpace)),T.push(U.customProgramCacheKey),T.join()}function L(U,T){U.push(T.precision),U.push(T.outputColorSpace),U.push(T.envMapMode),U.push(T.envMapCubeUVHeight),U.push(T.mapUv),U.push(T.alphaMapUv),U.push(T.lightMapUv),U.push(T.aoMapUv),U.push(T.bumpMapUv),U.push(T.normalMapUv),U.push(T.displacementMapUv),U.push(T.emissiveMapUv),U.push(T.metalnessMapUv),U.push(T.roughnessMapUv),U.push(T.anisotropyMapUv),U.push(T.clearcoatMapUv),U.push(T.clearcoatNormalMapUv),U.push(T.clearcoatRoughnessMapUv),U.push(T.iridescenceMapUv),U.push(T.iridescenceThicknessMapUv),U.push(T.sheenColorMapUv),U.push(T.sheenRoughnessMapUv),U.push(T.specularMapUv),U.push(T.specularColorMapUv),U.push(T.specularIntensityMapUv),U.push(T.transmissionMapUv),U.push(T.thicknessMapUv),U.push(T.combine),U.push(T.fogExp2),U.push(T.sizeAttenuation),U.push(T.morphTargetsCount),U.push(T.morphAttributeCount),U.push(T.numDirLights),U.push(T.numPointLights),U.push(T.numSpotLights),U.push(T.numSpotLightMaps),U.push(T.numHemiLights),U.push(T.numRectAreaLights),U.push(T.numDirLightShadows),U.push(T.numPointLightShadows),U.push(T.numSpotLightShadows),U.push(T.numSpotLightShadowsWithMaps),U.push(T.numLightProbes),U.push(T.shadowMapType),U.push(T.toneMapping),U.push(T.numClippingPlanes),U.push(T.numClipIntersection),U.push(T.depthPacking)}function C(U,T){h.disableAll(),T.supportsVertexTextures&&h.enable(0),T.instancing&&h.enable(1),T.instancingColor&&h.enable(2),T.instancingMorph&&h.enable(3),T.matcap&&h.enable(4),T.envMap&&h.enable(5),T.normalMapObjectSpace&&h.enable(6),T.normalMapTangentSpace&&h.enable(7),T.clearcoat&&h.enable(8),T.iridescence&&h.enable(9),T.alphaTest&&h.enable(10),T.vertexColors&&h.enable(11),T.vertexAlphas&&h.enable(12),T.vertexUv1s&&h.enable(13),T.vertexUv2s&&h.enable(14),T.vertexUv3s&&h.enable(15),T.vertexTangents&&h.enable(16),T.anisotropy&&h.enable(17),T.alphaHash&&h.enable(18),T.batching&&h.enable(19),T.dispersion&&h.enable(20),T.batchingColor&&h.enable(21),T.gradientMap&&h.enable(22),U.push(h.mask),h.disableAll(),T.fog&&h.enable(0),T.useFog&&h.enable(1),T.flatShading&&h.enable(2),T.logarithmicDepthBuffer&&h.enable(3),T.reversedDepthBuffer&&h.enable(4),T.skinning&&h.enable(5),T.morphTargets&&h.enable(6),T.morphNormals&&h.enable(7),T.morphColors&&h.enable(8),T.premultipliedAlpha&&h.enable(9),T.shadowMapEnabled&&h.enable(10),T.doubleSided&&h.enable(11),T.flipSided&&h.enable(12),T.useDepthPacking&&h.enable(13),T.dithering&&h.enable(14),T.transmission&&h.enable(15),T.sheen&&h.enable(16),T.opaque&&h.enable(17),T.pointsUvs&&h.enable(18),T.decodeVideoTexture&&h.enable(19),T.decodeVideoTextureEmissive&&h.enable(20),T.alphaToCoverage&&h.enable(21),U.push(h.mask)}function w(U){const T=E[U.type];let B;if(T){const Y=Ii[T];B=pE.clone(Y.uniforms)}else B=U.uniforms;return B}function P(U,T){let B;for(let Y=0,et=g.length;Y<et;Y++){const ht=g[Y];if(ht.cacheKey===T){B=ht,++B.usedTimes;break}}return B===void 0&&(B=new yw(s,T,U,c),g.push(B)),B}function z(U){if(--U.usedTimes===0){const T=g.indexOf(U);g[T]=g[g.length-1],g.pop(),U.destroy()}}function N(U){m.remove(U)}function V(){m.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:w,acquireProgram:P,releaseProgram:z,releaseShaderCache:N,programs:g,dispose:V}}function Tw(){let s=new WeakMap;function t(f){return s.has(f)}function n(f){let h=s.get(f);return h===void 0&&(h={},s.set(f,h)),h}function r(f){s.delete(f)}function o(f,h,m){s.get(f)[h]=m}function c(){s=new WeakMap}return{has:t,get:n,remove:r,update:o,dispose:c}}function Aw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function N_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function O_(){const s=[];let t=0;const n=[],r=[],o=[];function c(){t=0,n.length=0,r.length=0,o.length=0}function f(v,x,y,E,b,S){let _=s[t];return _===void 0?(_={id:v.id,object:v,geometry:x,material:y,groupOrder:E,renderOrder:v.renderOrder,z:b,group:S},s[t]=_):(_.id=v.id,_.object=v,_.geometry=x,_.material=y,_.groupOrder=E,_.renderOrder=v.renderOrder,_.z=b,_.group=S),t++,_}function h(v,x,y,E,b,S){const _=f(v,x,y,E,b,S);y.transmission>0?r.push(_):y.transparent===!0?o.push(_):n.push(_)}function m(v,x,y,E,b,S){const _=f(v,x,y,E,b,S);y.transmission>0?r.unshift(_):y.transparent===!0?o.unshift(_):n.unshift(_)}function p(v,x){n.length>1&&n.sort(v||Aw),r.length>1&&r.sort(x||N_),o.length>1&&o.sort(x||N_)}function g(){for(let v=t,x=s.length;v<x;v++){const y=s[v];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:r,transparent:o,init:c,push:h,unshift:m,finish:g,sort:p}}function ww(){let s=new WeakMap;function t(r,o){const c=s.get(r);let f;return c===void 0?(f=new O_,s.set(r,[f])):o>=c.length?(f=new O_,c.push(f)):f=c[o],f}function n(){s=new WeakMap}return{get:t,dispose:n}}function Rw(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new j,color:new Ue};break;case"SpotLight":n={position:new j,direction:new j,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":n={color:new Ue,position:new j,halfWidth:new j,halfHeight:new j};break}return s[t.id]=n,n}}}function Cw(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=n,n}}}let Dw=0;function Uw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Lw(s){const t=new Rw,n=Cw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new j);const o=new j,c=new tn,f=new tn;function h(p){let g=0,v=0,x=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let y=0,E=0,b=0,S=0,_=0,L=0,C=0,w=0,P=0,z=0,N=0;p.sort(Uw);for(let U=0,T=p.length;U<T;U++){const B=p[U],Y=B.color,et=B.intensity,ht=B.distance,st=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)g+=Y.r*et,v+=Y.g*et,x+=Y.b*et;else if(B.isLightProbe){for(let I=0;I<9;I++)r.probe[I].addScaledVector(B.sh.coefficients[I],et);N++}else if(B.isDirectionalLight){const I=t.get(B);if(I.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const X=B.shadow,Z=n.get(B);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,r.directionalShadow[y]=Z,r.directionalShadowMap[y]=st,r.directionalShadowMatrix[y]=B.shadow.matrix,L++}r.directional[y]=I,y++}else if(B.isSpotLight){const I=t.get(B);I.position.setFromMatrixPosition(B.matrixWorld),I.color.copy(Y).multiplyScalar(et),I.distance=ht,I.coneCos=Math.cos(B.angle),I.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),I.decay=B.decay,r.spot[b]=I;const X=B.shadow;if(B.map&&(r.spotLightMap[P]=B.map,P++,X.updateMatrices(B),B.castShadow&&z++),r.spotLightMatrix[b]=X.matrix,B.castShadow){const Z=n.get(B);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,r.spotShadow[b]=Z,r.spotShadowMap[b]=st,w++}b++}else if(B.isRectAreaLight){const I=t.get(B);I.color.copy(Y).multiplyScalar(et),I.halfWidth.set(B.width*.5,0,0),I.halfHeight.set(0,B.height*.5,0),r.rectArea[S]=I,S++}else if(B.isPointLight){const I=t.get(B);if(I.color.copy(B.color).multiplyScalar(B.intensity),I.distance=B.distance,I.decay=B.decay,B.castShadow){const X=B.shadow,Z=n.get(B);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,r.pointShadow[E]=Z,r.pointShadowMap[E]=st,r.pointShadowMatrix[E]=B.shadow.matrix,C++}r.point[E]=I,E++}else if(B.isHemisphereLight){const I=t.get(B);I.skyColor.copy(B.color).multiplyScalar(et),I.groundColor.copy(B.groundColor).multiplyScalar(et),r.hemi[_]=I,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=qt.LTC_FLOAT_1,r.rectAreaLTC2=qt.LTC_FLOAT_2):(r.rectAreaLTC1=qt.LTC_HALF_1,r.rectAreaLTC2=qt.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=x;const V=r.hash;(V.directionalLength!==y||V.pointLength!==E||V.spotLength!==b||V.rectAreaLength!==S||V.hemiLength!==_||V.numDirectionalShadows!==L||V.numPointShadows!==C||V.numSpotShadows!==w||V.numSpotMaps!==P||V.numLightProbes!==N)&&(r.directional.length=y,r.spot.length=b,r.rectArea.length=S,r.point.length=E,r.hemi.length=_,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=w+P-z,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=N,V.directionalLength=y,V.pointLength=E,V.spotLength=b,V.rectAreaLength=S,V.hemiLength=_,V.numDirectionalShadows=L,V.numPointShadows=C,V.numSpotShadows=w,V.numSpotMaps=P,V.numLightProbes=N,r.version=Dw++)}function m(p,g){let v=0,x=0,y=0,E=0,b=0;const S=g.matrixWorldInverse;for(let _=0,L=p.length;_<L;_++){const C=p[_];if(C.isDirectionalLight){const w=r.directional[v];w.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),v++}else if(C.isSpotLight){const w=r.spot[y];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),y++}else if(C.isRectAreaLight){const w=r.rectArea[E];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),f.identity(),c.copy(C.matrixWorld),c.premultiply(S),f.extractRotation(c),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),w.halfWidth.applyMatrix4(f),w.halfHeight.applyMatrix4(f),E++}else if(C.isPointLight){const w=r.point[x];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(S),x++}else if(C.isHemisphereLight){const w=r.hemi[b];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(S),b++}}}return{setup:h,setupView:m,state:r}}function P_(s){const t=new Lw(s),n=[],r=[];function o(g){p.camera=g,n.length=0,r.length=0}function c(g){n.push(g)}function f(g){r.push(g)}function h(){t.setup(n)}function m(g){t.setupView(n,g)}const p={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:f}}function Nw(s){let t=new WeakMap;function n(o,c=0){const f=t.get(o);let h;return f===void 0?(h=new P_(s),t.set(o,[h])):c>=f.length?(h=new P_(s),f.push(h)):h=f[c],h}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ow=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pw=`uniform sampler2D shadow_pass;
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
}`;function zw(s,t,n){let r=new Ep;const o=new Xt,c=new Xt,f=new We,h=new ib({depthPacking:M1}),m=new ab,p={},g=n.maxTextureSize,v={[er]:jn,[jn]:er,[_a]:_a},x=new nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Ow,fragmentShader:Pw}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const E=new yi;E.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ci(E,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q_;let _=this.type;this.render=function(z,N,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||z.length===0)return;const U=s.getRenderTarget(),T=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending($a),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const et=_!==ma&&this.type===ma,ht=_===ma&&this.type!==ma;for(let st=0,I=z.length;st<I;st++){const X=z[st],Z=X.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);const ot=Z.getFrameExtents();if(o.multiply(ot),c.copy(Z.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/ot.x),o.x=c.x*ot.x,Z.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/ot.y),o.y=c.y*ot.y,Z.mapSize.y=c.y)),Z.map===null||et===!0||ht===!0){const F=this.type!==ma?{minFilter:Di,magFilter:Di}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Br(o.x,o.y,F),Z.map.texture.name=X.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();const Rt=Z.getViewportCount();for(let F=0;F<Rt;F++){const tt=Z.getViewport(F);f.set(c.x*tt.x,c.y*tt.y,c.x*tt.z,c.y*tt.w),Y.viewport(f),Z.updateMatrices(X,F),r=Z.getFrustum(),w(N,V,Z.camera,X,this.type)}Z.isPointLightShadow!==!0&&this.type===ma&&L(Z,V),Z.needsUpdate=!1}_=this.type,S.needsUpdate=!1,s.setRenderTarget(U,T,B)};function L(z,N){const V=t.update(b);x.defines.VSM_SAMPLES!==z.blurSamples&&(x.defines.VSM_SAMPLES=z.blurSamples,y.defines.VSM_SAMPLES=z.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Br(o.x,o.y)),x.uniforms.shadow_pass.value=z.map.texture,x.uniforms.resolution.value=z.mapSize,x.uniforms.radius.value=z.radius,s.setRenderTarget(z.mapPass),s.clear(),s.renderBufferDirect(N,null,V,x,b,null),y.uniforms.shadow_pass.value=z.mapPass.texture,y.uniforms.resolution.value=z.mapSize,y.uniforms.radius.value=z.radius,s.setRenderTarget(z.map),s.clear(),s.renderBufferDirect(N,null,V,y,b,null)}function C(z,N,V,U){let T=null;const B=V.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(B!==void 0)T=B;else if(T=V.isPointLight===!0?m:h,s.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const Y=T.uuid,et=N.uuid;let ht=p[Y];ht===void 0&&(ht={},p[Y]=ht);let st=ht[et];st===void 0&&(st=T.clone(),ht[et]=st,N.addEventListener("dispose",P)),T=st}if(T.visible=N.visible,T.wireframe=N.wireframe,U===ma?T.side=N.shadowSide!==null?N.shadowSide:N.side:T.side=N.shadowSide!==null?N.shadowSide:v[N.side],T.alphaMap=N.alphaMap,T.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,T.map=N.map,T.clipShadows=N.clipShadows,T.clippingPlanes=N.clippingPlanes,T.clipIntersection=N.clipIntersection,T.displacementMap=N.displacementMap,T.displacementScale=N.displacementScale,T.displacementBias=N.displacementBias,T.wireframeLinewidth=N.wireframeLinewidth,T.linewidth=N.linewidth,V.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const Y=s.properties.get(T);Y.light=V}return T}function w(z,N,V,U,T){if(z.visible===!1)return;if(z.layers.test(N.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&T===ma)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,z.matrixWorld);const et=t.update(z),ht=z.material;if(Array.isArray(ht)){const st=et.groups;for(let I=0,X=st.length;I<X;I++){const Z=st[I],ot=ht[Z.materialIndex];if(ot&&ot.visible){const Rt=C(z,ot,U,T);z.onBeforeShadow(s,z,N,V,et,Rt,Z),s.renderBufferDirect(V,null,et,Rt,z,Z),z.onAfterShadow(s,z,N,V,et,Rt,Z)}}}else if(ht.visible){const st=C(z,ht,U,T);z.onBeforeShadow(s,z,N,V,et,st,null),s.renderBufferDirect(V,null,et,st,z,null),z.onAfterShadow(s,z,N,V,et,st,null)}}const Y=z.children;for(let et=0,ht=Y.length;et<ht;et++)w(Y[et],N,V,U,T)}function P(z){z.target.removeEventListener("dispose",P);for(const V in p){const U=p[V],T=z.target.uuid;T in U&&(U[T].dispose(),delete U[T])}}}const Bw={[yd]:Sd,[Md]:Td,[Ed]:Ad,[Ws]:bd,[Sd]:yd,[Td]:Md,[Ad]:Ed,[bd]:Ws};function Iw(s,t){function n(){let k=!1;const yt=new We;let Ut=null;const It=new We(0,0,0,0);return{setMask:function(Tt){Ut!==Tt&&!k&&(s.colorMask(Tt,Tt,Tt,Tt),Ut=Tt)},setLocked:function(Tt){k=Tt},setClear:function(Tt,gt,kt,oe,fe){fe===!0&&(Tt*=oe,gt*=oe,kt*=oe),yt.set(Tt,gt,kt,oe),It.equals(yt)===!1&&(s.clearColor(Tt,gt,kt,oe),It.copy(yt))},reset:function(){k=!1,Ut=null,It.set(-1,0,0,0)}}}function r(){let k=!1,yt=!1,Ut=null,It=null,Tt=null;return{setReversed:function(gt){if(yt!==gt){const kt=t.get("EXT_clip_control");gt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),yt=gt;const oe=Tt;Tt=null,this.setClear(oe)}},getReversed:function(){return yt},setTest:function(gt){gt?pt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(gt){Ut!==gt&&!k&&(s.depthMask(gt),Ut=gt)},setFunc:function(gt){if(yt&&(gt=Bw[gt]),It!==gt){switch(gt){case yd:s.depthFunc(s.NEVER);break;case Sd:s.depthFunc(s.ALWAYS);break;case Md:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case Ed:s.depthFunc(s.EQUAL);break;case bd:s.depthFunc(s.GEQUAL);break;case Td:s.depthFunc(s.GREATER);break;case Ad:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}It=gt}},setLocked:function(gt){k=gt},setClear:function(gt){Tt!==gt&&(yt&&(gt=1-gt),s.clearDepth(gt),Tt=gt)},reset:function(){k=!1,Ut=null,It=null,Tt=null,yt=!1}}}function o(){let k=!1,yt=null,Ut=null,It=null,Tt=null,gt=null,kt=null,oe=null,fe=null;return{setTest:function(ge){k||(ge?pt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(ge){yt!==ge&&!k&&(s.stencilMask(ge),yt=ge)},setFunc:function(ge,Sn,Mn){(Ut!==ge||It!==Sn||Tt!==Mn)&&(s.stencilFunc(ge,Sn,Mn),Ut=ge,It=Sn,Tt=Mn)},setOp:function(ge,Sn,Mn){(gt!==ge||kt!==Sn||oe!==Mn)&&(s.stencilOp(ge,Sn,Mn),gt=ge,kt=Sn,oe=Mn)},setLocked:function(ge){k=ge},setClear:function(ge){fe!==ge&&(s.clearStencil(ge),fe=ge)},reset:function(){k=!1,yt=null,Ut=null,It=null,Tt=null,gt=null,kt=null,oe=null,fe=null}}}const c=new n,f=new r,h=new o,m=new WeakMap,p=new WeakMap;let g={},v={},x=new WeakMap,y=[],E=null,b=!1,S=null,_=null,L=null,C=null,w=null,P=null,z=null,N=new Ue(0,0,0),V=0,U=!1,T=null,B=null,Y=null,et=null,ht=null;const st=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,X=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Z)[1]),I=X>=1):Z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),I=X>=2);let ot=null,Rt={};const F=s.getParameter(s.SCISSOR_BOX),tt=s.getParameter(s.VIEWPORT),Et=new We().fromArray(F),Nt=new We().fromArray(tt);function Vt(k,yt,Ut,It){const Tt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(k,gt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<Ut;kt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,It,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(yt+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return gt}const at={};at[s.TEXTURE_2D]=Vt(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=Vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=Vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=Vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),pt(s.DEPTH_TEST),f.setFunc(Ws),xt(!1),_t(Uv),pt(s.CULL_FACE),At($a);function pt(k){g[k]!==!0&&(s.enable(k),g[k]=!0)}function Ht(k){g[k]!==!1&&(s.disable(k),g[k]=!1)}function Gt(k,yt){return v[k]!==yt?(s.bindFramebuffer(k,yt),v[k]=yt,k===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=yt),k===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function jt(k,yt){let Ut=y,It=!1;if(k){Ut=x.get(yt),Ut===void 0&&(Ut=[],x.set(yt,Ut));const Tt=k.textures;if(Ut.length!==Tt.length||Ut[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,kt=Tt.length;gt<kt;gt++)Ut[gt]=s.COLOR_ATTACHMENT0+gt;Ut.length=Tt.length,It=!0}}else Ut[0]!==s.BACK&&(Ut[0]=s.BACK,It=!0);It&&s.drawBuffers(Ut)}function pe(k){return E!==k?(s.useProgram(k),E=k,!0):!1}const Se={[Dr]:s.FUNC_ADD,[YM]:s.FUNC_SUBTRACT,[ZM]:s.FUNC_REVERSE_SUBTRACT};Se[KM]=s.MIN,Se[QM]=s.MAX;const H={[JM]:s.ZERO,[$M]:s.ONE,[t1]:s.SRC_COLOR,[_d]:s.SRC_ALPHA,[s1]:s.SRC_ALPHA_SATURATE,[a1]:s.DST_COLOR,[n1]:s.DST_ALPHA,[e1]:s.ONE_MINUS_SRC_COLOR,[xd]:s.ONE_MINUS_SRC_ALPHA,[r1]:s.ONE_MINUS_DST_COLOR,[i1]:s.ONE_MINUS_DST_ALPHA,[o1]:s.CONSTANT_COLOR,[l1]:s.ONE_MINUS_CONSTANT_COLOR,[c1]:s.CONSTANT_ALPHA,[u1]:s.ONE_MINUS_CONSTANT_ALPHA};function At(k,yt,Ut,It,Tt,gt,kt,oe,fe,ge){if(k===$a){b===!0&&(Ht(s.BLEND),b=!1);return}if(b===!1&&(pt(s.BLEND),b=!0),k!==jM){if(k!==S||ge!==U){if((_!==Dr||w!==Dr)&&(s.blendEquation(s.FUNC_ADD),_=Dr,w=Dr),ge)switch(k){case Vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lv:s.blendFunc(s.ONE,s.ONE);break;case Nv:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ov:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lv:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ov:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}L=null,C=null,P=null,z=null,N.set(0,0,0),V=0,S=k,U=ge}return}Tt=Tt||yt,gt=gt||Ut,kt=kt||It,(yt!==_||Tt!==w)&&(s.blendEquationSeparate(Se[yt],Se[Tt]),_=yt,w=Tt),(Ut!==L||It!==C||gt!==P||kt!==z)&&(s.blendFuncSeparate(H[Ut],H[It],H[gt],H[kt]),L=Ut,C=It,P=gt,z=kt),(oe.equals(N)===!1||fe!==V)&&(s.blendColor(oe.r,oe.g,oe.b,fe),N.copy(oe),V=fe),S=k,U=!1}function Mt(k,yt){k.side===_a?Ht(s.CULL_FACE):pt(s.CULL_FACE);let Ut=k.side===jn;yt&&(Ut=!Ut),xt(Ut),k.blending===Vs&&k.transparent===!1?At($a):At(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),f.setFunc(k.depthFunc),f.setTest(k.depthTest),f.setMask(k.depthWrite),c.setMask(k.colorWrite);const It=k.stencilWrite;h.setTest(It),It&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function xt(k){T!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),T=k)}function _t(k){k!==WM?(pt(s.CULL_FACE),k!==B&&(k===Uv?s.cullFace(s.BACK):k===qM?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),B=k}function zt(k){k!==Y&&(I&&s.lineWidth(k),Y=k)}function Dt(k,yt,Ut){k?(pt(s.POLYGON_OFFSET_FILL),(et!==yt||ht!==Ut)&&(s.polygonOffset(yt,Ut),et=yt,ht=Ut)):Ht(s.POLYGON_OFFSET_FILL)}function Ft(k){k?pt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function ce(k){k===void 0&&(k=s.TEXTURE0+st-1),ot!==k&&(s.activeTexture(k),ot=k)}function ue(k,yt,Ut){Ut===void 0&&(ot===null?Ut=s.TEXTURE0+st-1:Ut=ot);let It=Rt[Ut];It===void 0&&(It={type:void 0,texture:void 0},Rt[Ut]=It),(It.type!==k||It.texture!==yt)&&(ot!==Ut&&(s.activeTexture(Ut),ot=Ut),s.bindTexture(k,yt||at[k]),It.type=k,It.texture=yt)}function O(){const k=Rt[ot];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qt(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(k){Et.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Et.copy(k))}function ie(k){Nt.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Nt.copy(k))}function Yt(k,yt){let Ut=p.get(yt);Ut===void 0&&(Ut=new WeakMap,p.set(yt,Ut));let It=Ut.get(k);It===void 0&&(It=s.getUniformBlockIndex(yt,k.name),Ut.set(k,It))}function lt(k,yt){const It=p.get(yt).get(k);m.get(yt)!==It&&(s.uniformBlockBinding(yt,It,k.__bindingPointIndex),m.set(yt,It))}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),f.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},ot=null,Rt={},v={},x=new WeakMap,y=[],E=null,b=!1,S=null,_=null,L=null,C=null,w=null,P=null,z=null,N=new Ue(0,0,0),V=0,U=!1,T=null,B=null,Y=null,et=null,ht=null,Et.set(0,0,s.canvas.width,s.canvas.height),Nt.set(0,0,s.canvas.width,s.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:pt,disable:Ht,bindFramebuffer:Gt,drawBuffers:jt,useProgram:pe,setBlending:At,setMaterial:Mt,setFlipSided:xt,setCullFace:_t,setLineWidth:zt,setPolygonOffset:Dt,setScissorTest:Ft,activeTexture:ce,bindTexture:ue,unbindTexture:O,compressedTexImage2D:A,compressedTexImage3D:$,texImage2D:Qt,texImage3D:Lt,updateUBOMapping:Yt,uniformBlockBinding:lt,texStorage2D:Ot,texStorage3D:Kt,texSubImage2D:dt,texSubImage3D:Ct,compressedTexSubImage2D:mt,compressedTexSubImage3D:$t,scissor:Bt,viewport:ie,reset:Pt}}function Fw(s,t,n,r,o,c,f){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Xt,g=new WeakMap;let v;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,A){return y?new OffscreenCanvas(O,A):dl("canvas")}function b(O,A,$){let dt=1;const Ct=ue(O);if((Ct.width>$||Ct.height>$)&&(dt=$/Math.max(Ct.width,Ct.height)),dt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const mt=Math.floor(dt*Ct.width),$t=Math.floor(dt*Ct.height);v===void 0&&(v=E(mt,$t));const Ot=A?E(mt,$t):v;return Ot.width=mt,Ot.height=$t,Ot.getContext("2d").drawImage(O,0,0,mt,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+mt+"x"+$t+")."),Ot}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),O;return O}function S(O){return O.generateMipmaps}function _(O){s.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(O,A,$,dt,Ct=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let mt=A;if(A===s.RED&&($===s.FLOAT&&(mt=s.R32F),$===s.HALF_FLOAT&&(mt=s.R16F),$===s.UNSIGNED_BYTE&&(mt=s.R8)),A===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(mt=s.R8UI),$===s.UNSIGNED_SHORT&&(mt=s.R16UI),$===s.UNSIGNED_INT&&(mt=s.R32UI),$===s.BYTE&&(mt=s.R8I),$===s.SHORT&&(mt=s.R16I),$===s.INT&&(mt=s.R32I)),A===s.RG&&($===s.FLOAT&&(mt=s.RG32F),$===s.HALF_FLOAT&&(mt=s.RG16F),$===s.UNSIGNED_BYTE&&(mt=s.RG8)),A===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(mt=s.RG8UI),$===s.UNSIGNED_SHORT&&(mt=s.RG16UI),$===s.UNSIGNED_INT&&(mt=s.RG32UI),$===s.BYTE&&(mt=s.RG8I),$===s.SHORT&&(mt=s.RG16I),$===s.INT&&(mt=s.RG32I)),A===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(mt=s.RGB8UI),$===s.UNSIGNED_SHORT&&(mt=s.RGB16UI),$===s.UNSIGNED_INT&&(mt=s.RGB32UI),$===s.BYTE&&(mt=s.RGB8I),$===s.SHORT&&(mt=s.RGB16I),$===s.INT&&(mt=s.RGB32I)),A===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(mt=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(mt=s.RGBA16UI),$===s.UNSIGNED_INT&&(mt=s.RGBA32UI),$===s.BYTE&&(mt=s.RGBA8I),$===s.SHORT&&(mt=s.RGBA16I),$===s.INT&&(mt=s.RGBA32I)),A===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(mt=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(mt=s.R11F_G11F_B10F)),A===s.RGBA){const $t=Ct?hu:Pe.getTransfer(dt);$===s.FLOAT&&(mt=s.RGBA32F),$===s.HALF_FLOAT&&(mt=s.RGBA16F),$===s.UNSIGNED_BYTE&&(mt=$t===Xe?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(mt=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(mt=s.RGB5_A1)}return(mt===s.R16F||mt===s.R32F||mt===s.RG16F||mt===s.RG32F||mt===s.RGBA16F||mt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function w(O,A){let $;return O?A===null||A===zr||A===cl?$=s.DEPTH24_STENCIL8:A===xa?$=s.DEPTH32F_STENCIL8:A===ll&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zr||A===cl?$=s.DEPTH_COMPONENT24:A===xa?$=s.DEPTH_COMPONENT32F:A===ll&&($=s.DEPTH_COMPONENT16),$}function P(O,A){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Di&&O.minFilter!==_i?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function z(O){const A=O.target;A.removeEventListener("dispose",z),V(A),A.isVideoTexture&&g.delete(A)}function N(O){const A=O.target;A.removeEventListener("dispose",N),T(A)}function V(O){const A=r.get(O);if(A.__webglInit===void 0)return;const $=O.source,dt=x.get($);if(dt){const Ct=dt[A.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&U(O),Object.keys(dt).length===0&&x.delete($)}r.remove(O)}function U(O){const A=r.get(O);s.deleteTexture(A.__webglTexture);const $=O.source,dt=x.get($);delete dt[A.__cacheKey],f.memory.textures--}function T(O){const A=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(A.__webglFramebuffer[dt]))for(let Ct=0;Ct<A.__webglFramebuffer[dt].length;Ct++)s.deleteFramebuffer(A.__webglFramebuffer[dt][Ct]);else s.deleteFramebuffer(A.__webglFramebuffer[dt]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[dt])}else{if(Array.isArray(A.__webglFramebuffer))for(let dt=0;dt<A.__webglFramebuffer.length;dt++)s.deleteFramebuffer(A.__webglFramebuffer[dt]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let dt=0;dt<A.__webglColorRenderbuffer.length;dt++)A.__webglColorRenderbuffer[dt]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[dt]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const $=O.textures;for(let dt=0,Ct=$.length;dt<Ct;dt++){const mt=r.get($[dt]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),f.memory.textures--),r.remove($[dt])}r.remove(O)}let B=0;function Y(){B=0}function et(){const O=B;return O>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+o.maxTextures),B+=1,O}function ht(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function st(O,A){const $=r.get(O);if(O.isVideoTexture&&Ft(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&$.__version!==O.version){const dt=O.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at($,O,A);return}}else O.isExternalTexture&&($.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+A)}function I(O,A){const $=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){at($,O,A);return}n.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+A)}function X(O,A){const $=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){at($,O,A);return}n.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+A)}function Z(O,A){const $=r.get(O);if(O.version>0&&$.__version!==O.version){pt($,O,A);return}n.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+A)}const ot={[Cd]:s.REPEAT,[Nr]:s.CLAMP_TO_EDGE,[Dd]:s.MIRRORED_REPEAT},Rt={[Di]:s.NEAREST,[y1]:s.NEAREST_MIPMAP_NEAREST,[Oc]:s.NEAREST_MIPMAP_LINEAR,[_i]:s.LINEAR,[Uh]:s.LINEAR_MIPMAP_NEAREST,[Or]:s.LINEAR_MIPMAP_LINEAR},F={[b1]:s.NEVER,[D1]:s.ALWAYS,[T1]:s.LESS,[ax]:s.LEQUAL,[A1]:s.EQUAL,[C1]:s.GEQUAL,[w1]:s.GREATER,[R1]:s.NOTEQUAL};function tt(O,A){if(A.type===xa&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===_i||A.magFilter===Uh||A.magFilter===Oc||A.magFilter===Or||A.minFilter===_i||A.minFilter===Uh||A.minFilter===Oc||A.minFilter===Or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,ot[A.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,ot[A.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,ot[A.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,Rt[A.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,Rt[A.minFilter]),A.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,F[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Di||A.minFilter!==Oc&&A.minFilter!==Or||A.type===xa&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(O,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Et(O,A){let $=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",z));const dt=A.source;let Ct=x.get(dt);Ct===void 0&&(Ct={},x.set(dt,Ct));const mt=ht(A);if(mt!==O.__cacheKey){Ct[mt]===void 0&&(Ct[mt]={texture:s.createTexture(),usedTimes:0},f.memory.textures++,$=!0),Ct[mt].usedTimes++;const $t=Ct[O.__cacheKey];$t!==void 0&&(Ct[O.__cacheKey].usedTimes--,$t.usedTimes===0&&U(A)),O.__cacheKey=mt,O.__webglTexture=Ct[mt].texture}return $}function Nt(O,A,$){return Math.floor(Math.floor(O/$)/A)}function Vt(O,A,$,dt){const mt=O.updateRanges;if(mt.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,$,dt,A.data);else{mt.sort((Lt,Bt)=>Lt.start-Bt.start);let $t=0;for(let Lt=1;Lt<mt.length;Lt++){const Bt=mt[$t],ie=mt[Lt],Yt=Bt.start+Bt.count,lt=Nt(ie.start,A.width,4),Pt=Nt(Bt.start,A.width,4);ie.start<=Yt+1&&lt===Pt&&Nt(ie.start+ie.count-1,A.width,4)===lt?Bt.count=Math.max(Bt.count,ie.start+ie.count-Bt.start):(++$t,mt[$t]=ie)}mt.length=$t+1;const Ot=s.getParameter(s.UNPACK_ROW_LENGTH),Kt=s.getParameter(s.UNPACK_SKIP_PIXELS),Qt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Lt=0,Bt=mt.length;Lt<Bt;Lt++){const ie=mt[Lt],Yt=Math.floor(ie.start/4),lt=Math.ceil(ie.count/4),Pt=Yt%A.width,k=Math.floor(Yt/A.width),yt=lt,Ut=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),n.texSubImage2D(s.TEXTURE_2D,0,Pt,k,yt,Ut,$,dt,A.data)}O.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ot),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Qt)}}function at(O,A,$){let dt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(dt=s.TEXTURE_3D);const Ct=Et(O,A),mt=A.source;n.bindTexture(dt,O.__webglTexture,s.TEXTURE0+$);const $t=r.get(mt);if(mt.version!==$t.__version||Ct===!0){n.activeTexture(s.TEXTURE0+$);const Ot=Pe.getPrimaries(Pe.workingColorSpace),Kt=A.colorSpace===Ja?null:Pe.getPrimaries(A.colorSpace),Qt=A.colorSpace===Ja||Ot===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let Lt=b(A.image,!1,o.maxTextureSize);Lt=ce(A,Lt);const Bt=c.convert(A.format,A.colorSpace),ie=c.convert(A.type);let Yt=C(A.internalFormat,Bt,ie,A.colorSpace,A.isVideoTexture);tt(dt,A);let lt;const Pt=A.mipmaps,k=A.isVideoTexture!==!0,yt=$t.__version===void 0||Ct===!0,Ut=mt.dataReady,It=P(A,Lt);if(A.isDepthTexture)Yt=w(A.format===fl,A.type),yt&&(k?n.texStorage2D(s.TEXTURE_2D,1,Yt,Lt.width,Lt.height):n.texImage2D(s.TEXTURE_2D,0,Yt,Lt.width,Lt.height,0,Bt,ie,null));else if(A.isDataTexture)if(Pt.length>0){k&&yt&&n.texStorage2D(s.TEXTURE_2D,It,Yt,Pt[0].width,Pt[0].height);for(let Tt=0,gt=Pt.length;Tt<gt;Tt++)lt=Pt[Tt],k?Ut&&n.texSubImage2D(s.TEXTURE_2D,Tt,0,0,lt.width,lt.height,Bt,ie,lt.data):n.texImage2D(s.TEXTURE_2D,Tt,Yt,lt.width,lt.height,0,Bt,ie,lt.data);A.generateMipmaps=!1}else k?(yt&&n.texStorage2D(s.TEXTURE_2D,It,Yt,Lt.width,Lt.height),Ut&&Vt(A,Lt,Bt,ie)):n.texImage2D(s.TEXTURE_2D,0,Yt,Lt.width,Lt.height,0,Bt,ie,Lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){k&&yt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,It,Yt,Pt[0].width,Pt[0].height,Lt.depth);for(let Tt=0,gt=Pt.length;Tt<gt;Tt++)if(lt=Pt[Tt],A.format!==Ri)if(Bt!==null)if(k){if(Ut)if(A.layerUpdates.size>0){const kt=f_(lt.width,lt.height,A.format,A.type);for(const oe of A.layerUpdates){const fe=lt.data.subarray(oe*kt/lt.data.BYTES_PER_ELEMENT,(oe+1)*kt/lt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,oe,lt.width,lt.height,1,Bt,fe)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,0,lt.width,lt.height,Lt.depth,Bt,lt.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Tt,Yt,lt.width,lt.height,Lt.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Ut&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,0,lt.width,lt.height,Lt.depth,Bt,ie,lt.data):n.texImage3D(s.TEXTURE_2D_ARRAY,Tt,Yt,lt.width,lt.height,Lt.depth,0,Bt,ie,lt.data)}else{k&&yt&&n.texStorage2D(s.TEXTURE_2D,It,Yt,Pt[0].width,Pt[0].height);for(let Tt=0,gt=Pt.length;Tt<gt;Tt++)lt=Pt[Tt],A.format!==Ri?Bt!==null?k?Ut&&n.compressedTexSubImage2D(s.TEXTURE_2D,Tt,0,0,lt.width,lt.height,Bt,lt.data):n.compressedTexImage2D(s.TEXTURE_2D,Tt,Yt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Ut&&n.texSubImage2D(s.TEXTURE_2D,Tt,0,0,lt.width,lt.height,Bt,ie,lt.data):n.texImage2D(s.TEXTURE_2D,Tt,Yt,lt.width,lt.height,0,Bt,ie,lt.data)}else if(A.isDataArrayTexture)if(k){if(yt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,It,Yt,Lt.width,Lt.height,Lt.depth),Ut)if(A.layerUpdates.size>0){const Tt=f_(Lt.width,Lt.height,A.format,A.type);for(const gt of A.layerUpdates){const kt=Lt.data.subarray(gt*Tt/Lt.data.BYTES_PER_ELEMENT,(gt+1)*Tt/Lt.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,gt,Lt.width,Lt.height,1,Bt,ie,kt)}A.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,Bt,ie,Lt.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,Yt,Lt.width,Lt.height,Lt.depth,0,Bt,ie,Lt.data);else if(A.isData3DTexture)k?(yt&&n.texStorage3D(s.TEXTURE_3D,It,Yt,Lt.width,Lt.height,Lt.depth),Ut&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,Bt,ie,Lt.data)):n.texImage3D(s.TEXTURE_3D,0,Yt,Lt.width,Lt.height,Lt.depth,0,Bt,ie,Lt.data);else if(A.isFramebufferTexture){if(yt)if(k)n.texStorage2D(s.TEXTURE_2D,It,Yt,Lt.width,Lt.height);else{let Tt=Lt.width,gt=Lt.height;for(let kt=0;kt<It;kt++)n.texImage2D(s.TEXTURE_2D,kt,Yt,Tt,gt,0,Bt,ie,null),Tt>>=1,gt>>=1}}else if(Pt.length>0){if(k&&yt){const Tt=ue(Pt[0]);n.texStorage2D(s.TEXTURE_2D,It,Yt,Tt.width,Tt.height)}for(let Tt=0,gt=Pt.length;Tt<gt;Tt++)lt=Pt[Tt],k?Ut&&n.texSubImage2D(s.TEXTURE_2D,Tt,0,0,Bt,ie,lt):n.texImage2D(s.TEXTURE_2D,Tt,Yt,Bt,ie,lt);A.generateMipmaps=!1}else if(k){if(yt){const Tt=ue(Lt);n.texStorage2D(s.TEXTURE_2D,It,Yt,Tt.width,Tt.height)}Ut&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Bt,ie,Lt)}else n.texImage2D(s.TEXTURE_2D,0,Yt,Bt,ie,Lt);S(A)&&_(dt),$t.__version=mt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function pt(O,A,$){if(A.image.length!==6)return;const dt=Et(O,A),Ct=A.source;n.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+$);const mt=r.get(Ct);if(Ct.version!==mt.__version||dt===!0){n.activeTexture(s.TEXTURE0+$);const $t=Pe.getPrimaries(Pe.workingColorSpace),Ot=A.colorSpace===Ja?null:Pe.getPrimaries(A.colorSpace),Kt=A.colorSpace===Ja||$t===Ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Qt=A.isCompressedTexture||A.image[0].isCompressedTexture,Lt=A.image[0]&&A.image[0].isDataTexture,Bt=[];for(let gt=0;gt<6;gt++)!Qt&&!Lt?Bt[gt]=b(A.image[gt],!0,o.maxCubemapSize):Bt[gt]=Lt?A.image[gt].image:A.image[gt],Bt[gt]=ce(A,Bt[gt]);const ie=Bt[0],Yt=c.convert(A.format,A.colorSpace),lt=c.convert(A.type),Pt=C(A.internalFormat,Yt,lt,A.colorSpace),k=A.isVideoTexture!==!0,yt=mt.__version===void 0||dt===!0,Ut=Ct.dataReady;let It=P(A,ie);tt(s.TEXTURE_CUBE_MAP,A);let Tt;if(Qt){k&&yt&&n.texStorage2D(s.TEXTURE_CUBE_MAP,It,Pt,ie.width,ie.height);for(let gt=0;gt<6;gt++){Tt=Bt[gt].mipmaps;for(let kt=0;kt<Tt.length;kt++){const oe=Tt[kt];A.format!==Ri?Yt!==null?k?Ut&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,oe.width,oe.height,Yt,oe.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,Pt,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Ut&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,oe.width,oe.height,Yt,lt,oe.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,Pt,oe.width,oe.height,0,Yt,lt,oe.data)}}}else{if(Tt=A.mipmaps,k&&yt){Tt.length>0&&It++;const gt=ue(Bt[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,It,Pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Lt){k?Ut&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Bt[gt].width,Bt[gt].height,Yt,lt,Bt[gt].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Pt,Bt[gt].width,Bt[gt].height,0,Yt,lt,Bt[gt].data);for(let kt=0;kt<Tt.length;kt++){const fe=Tt[kt].image[gt].image;k?Ut&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,fe.width,fe.height,Yt,lt,fe.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,Pt,fe.width,fe.height,0,Yt,lt,fe.data)}}else{k?Ut&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Yt,lt,Bt[gt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Pt,Yt,lt,Bt[gt]);for(let kt=0;kt<Tt.length;kt++){const oe=Tt[kt];k?Ut&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,Yt,lt,oe.image[gt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,Pt,Yt,lt,oe.image[gt])}}}S(A)&&_(s.TEXTURE_CUBE_MAP),mt.__version=Ct.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Ht(O,A,$,dt,Ct,mt){const $t=c.convert($.format,$.colorSpace),Ot=c.convert($.type),Kt=C($.internalFormat,$t,Ot,$.colorSpace),Qt=r.get(A),Lt=r.get($);if(Lt.__renderTarget=A,!Qt.__hasExternalTextures){const Bt=Math.max(1,A.width>>mt),ie=Math.max(1,A.height>>mt);Ct===s.TEXTURE_3D||Ct===s.TEXTURE_2D_ARRAY?n.texImage3D(Ct,mt,Kt,Bt,ie,A.depth,0,$t,Ot,null):n.texImage2D(Ct,mt,Kt,Bt,ie,0,$t,Ot,null)}n.bindFramebuffer(s.FRAMEBUFFER,O),Dt(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,Ct,Lt.__webglTexture,0,zt(A)):(Ct===s.TEXTURE_2D||Ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,Ct,Lt.__webglTexture,mt),n.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(O,A,$){if(s.bindRenderbuffer(s.RENDERBUFFER,O),A.depthBuffer){const dt=A.depthTexture,Ct=dt&&dt.isDepthTexture?dt.type:null,mt=w(A.stencilBuffer,Ct),$t=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ot=zt(A);Dt(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot,mt,A.width,A.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,mt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,mt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,$t,s.RENDERBUFFER,O)}else{const dt=A.textures;for(let Ct=0;Ct<dt.length;Ct++){const mt=dt[Ct],$t=c.convert(mt.format,mt.colorSpace),Ot=c.convert(mt.type),Kt=C(mt.internalFormat,$t,Ot,mt.colorSpace),Qt=zt(A);$&&Dt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,Kt,A.width,A.height):Dt(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,Kt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Kt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function jt(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=r.get(A.depthTexture);dt.__renderTarget=A,(!dt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),st(A.depthTexture,0);const Ct=dt.__webglTexture,mt=zt(A);if(A.depthTexture.format===ul)Dt(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ct,0,mt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ct,0);else if(A.depthTexture.format===fl)Dt(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ct,0,mt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function pe(O){const A=r.get(O),$=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const dt=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),dt){const Ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,dt.removeEventListener("dispose",Ct)};dt.addEventListener("dispose",Ct),A.__depthDisposeCallback=Ct}A.__boundDepthTexture=dt}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const dt=O.texture.mipmaps;dt&&dt.length>0?jt(A.__webglFramebuffer[0],O):jt(A.__webglFramebuffer,O)}else if($){A.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(n.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[dt]),A.__webglDepthbuffer[dt]===void 0)A.__webglDepthbuffer[dt]=s.createRenderbuffer(),Gt(A.__webglDepthbuffer[dt],O,!1);else{const Ct=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer[dt];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,mt)}}else{const dt=O.texture.mipmaps;if(dt&&dt.length>0?n.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Gt(A.__webglDepthbuffer,O,!1);else{const Ct=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,mt)}}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(O,A,$){const dt=r.get(O);A!==void 0&&Ht(dt.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&pe(O)}function H(O){const A=O.texture,$=r.get(O),dt=r.get(A);O.addEventListener("dispose",N);const Ct=O.textures,mt=O.isWebGLCubeRenderTarget===!0,$t=Ct.length>1;if($t||(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=A.version,f.memory.textures++),mt){$.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[Ot]=[];for(let Kt=0;Kt<A.mipmaps.length;Kt++)$.__webglFramebuffer[Ot][Kt]=s.createFramebuffer()}else $.__webglFramebuffer[Ot]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ot=0;Ot<A.mipmaps.length;Ot++)$.__webglFramebuffer[Ot]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if($t)for(let Ot=0,Kt=Ct.length;Ot<Kt;Ot++){const Qt=r.get(Ct[Ot]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),f.memory.textures++)}if(O.samples>0&&Dt(O)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ot=0;Ot<Ct.length;Ot++){const Kt=Ct[Ot];$.__webglColorRenderbuffer[Ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[Ot]);const Qt=c.convert(Kt.format,Kt.colorSpace),Lt=c.convert(Kt.type),Bt=C(Kt.internalFormat,Qt,Lt,Kt.colorSpace,O.isXRRenderTarget===!0),ie=zt(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,Bt,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,$.__webglColorRenderbuffer[Ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Gt($.__webglDepthRenderbuffer,O,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){n.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),tt(s.TEXTURE_CUBE_MAP,A);for(let Ot=0;Ot<6;Ot++)if(A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)Ht($.__webglFramebuffer[Ot][Kt],O,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Kt);else Ht($.__webglFramebuffer[Ot],O,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);S(A)&&_(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if($t){for(let Ot=0,Kt=Ct.length;Ot<Kt;Ot++){const Qt=Ct[Ot],Lt=r.get(Qt);let Bt=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Bt=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Bt,Lt.__webglTexture),tt(Bt,Qt),Ht($.__webglFramebuffer,O,Qt,s.COLOR_ATTACHMENT0+Ot,Bt,0),S(Qt)&&_(Bt)}n.unbindTexture()}else{let Ot=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ot=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Ot,dt.__webglTexture),tt(Ot,A),A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)Ht($.__webglFramebuffer[Kt],O,A,s.COLOR_ATTACHMENT0,Ot,Kt);else Ht($.__webglFramebuffer,O,A,s.COLOR_ATTACHMENT0,Ot,0);S(A)&&_(Ot),n.unbindTexture()}O.depthBuffer&&pe(O)}function At(O){const A=O.textures;for(let $=0,dt=A.length;$<dt;$++){const Ct=A[$];if(S(Ct)){const mt=L(O),$t=r.get(Ct).__webglTexture;n.bindTexture(mt,$t),_(mt),n.unbindTexture()}}}const Mt=[],xt=[];function _t(O){if(O.samples>0){if(Dt(O)===!1){const A=O.textures,$=O.width,dt=O.height;let Ct=s.COLOR_BUFFER_BIT;const mt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$t=r.get(O),Ot=A.length>1;if(Ot)for(let Qt=0;Qt<A.length;Qt++)n.bindFramebuffer(s.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Qt,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,$t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Qt,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer);const Kt=O.texture.mipmaps;Kt&&Kt.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,$t.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Qt=0;Qt<A.length;Qt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Ct|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Ct|=s.STENCIL_BUFFER_BIT)),Ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,$t.__webglColorRenderbuffer[Qt]);const Lt=r.get(A[Qt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,$,dt,0,0,$,dt,Ct,s.NEAREST),m===!0&&(Mt.length=0,xt.length=0,Mt.push(s.COLOR_ATTACHMENT0+Qt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Mt.push(mt),xt.push(mt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,xt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ot)for(let Qt=0;Qt<A.length;Qt++){n.bindFramebuffer(s.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Qt,s.RENDERBUFFER,$t.__webglColorRenderbuffer[Qt]);const Lt=r.get(A[Qt]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,$t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Qt,s.TEXTURE_2D,Lt,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&m){const A=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function zt(O){return Math.min(o.maxSamples,O.samples)}function Dt(O){const A=r.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ft(O){const A=f.render.frame;g.get(O)!==A&&(g.set(O,A),O.update())}function ce(O,A){const $=O.colorSpace,dt=O.format,Ct=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||$!==Ys&&$!==Ja&&(Pe.getTransfer($)===Xe?(dt!==Ri||Ct!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function ue(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=et,this.resetTextureUnits=Y,this.setTexture2D=st,this.setTexture2DArray=I,this.setTexture3D=X,this.setTextureCube=Z,this.rebindTextures=Se,this.setupRenderTarget=H,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=Dt}function Hw(s,t){function n(r,o=Ja){let c;const f=Pe.getTransfer(o);if(r===Gi)return s.UNSIGNED_BYTE;if(r===mp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===gp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Q_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===J_)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Z_)return s.BYTE;if(r===K_)return s.SHORT;if(r===ll)return s.UNSIGNED_SHORT;if(r===pp)return s.INT;if(r===zr)return s.UNSIGNED_INT;if(r===xa)return s.FLOAT;if(r===_l)return s.HALF_FLOAT;if(r===$_)return s.ALPHA;if(r===tx)return s.RGB;if(r===Ri)return s.RGBA;if(r===ul)return s.DEPTH_COMPONENT;if(r===fl)return s.DEPTH_STENCIL;if(r===ex)return s.RED;if(r===vp)return s.RED_INTEGER;if(r===nx)return s.RG;if(r===_p)return s.RG_INTEGER;if(r===xp)return s.RGBA_INTEGER;if(r===su||r===ou||r===lu||r===cu)if(f===Xe)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===su)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ou)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===lu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===cu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===su)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ou)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===lu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===cu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ud||r===Ld||r===Nd||r===Od)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Ud)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ld)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Nd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Od)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Pd||r===zd||r===Bd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Pd||r===zd)return f===Xe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Bd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Id||r===Fd||r===Hd||r===Gd||r===Vd||r===kd||r===Xd||r===Wd||r===qd||r===jd||r===Yd||r===Zd||r===Kd||r===Qd)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Id)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Vd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Wd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===jd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Kd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Qd)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Jd||r===$d||r===tp)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(r===Jd)return f===Xe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$d)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===tp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ep||r===np||r===ip||r===ap)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(r===ep)return c.COMPRESSED_RED_RGTC1_EXT;if(r===np)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ip)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ap)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===cl?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}const Gw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vw=`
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

}`;class kw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const r=new gx(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,r=new nr({vertexShader:Gw,fragmentShader:Vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ci(new $s(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xw extends Js{constructor(t,n){super();const r=this;let o=null,c=1,f=null,h="local-floor",m=1,p=null,g=null,v=null,x=null,y=null,E=null;const b=typeof XRWebGLBinding<"u",S=new kw,_={},L=n.getContextAttributes();let C=null,w=null;const P=[],z=[],N=new Xt;let V=null;const U=new vi;U.viewport=new We;const T=new vi;T.viewport=new We;const B=[U,T],Y=new fb;let et=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let pt=P[at];return pt===void 0&&(pt=new Jh,P[at]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(at){let pt=P[at];return pt===void 0&&(pt=new Jh,P[at]=pt),pt.getGripSpace()},this.getHand=function(at){let pt=P[at];return pt===void 0&&(pt=new Jh,P[at]=pt),pt.getHandSpace()};function st(at){const pt=z.indexOf(at.inputSource);if(pt===-1)return;const Ht=P[pt];Ht!==void 0&&(Ht.update(at.inputSource,at.frame,p||f),Ht.dispatchEvent({type:at.type,data:at.inputSource}))}function I(){o.removeEventListener("select",st),o.removeEventListener("selectstart",st),o.removeEventListener("selectend",st),o.removeEventListener("squeeze",st),o.removeEventListener("squeezestart",st),o.removeEventListener("squeezeend",st),o.removeEventListener("end",I),o.removeEventListener("inputsourceschange",X);for(let at=0;at<P.length;at++){const pt=z[at];pt!==null&&(z[at]=null,P[at].disconnect(pt))}et=null,ht=null,S.reset();for(const at in _)delete _[at];t.setRenderTarget(C),y=null,x=null,v=null,o=null,w=null,Vt.stop(),r.isPresenting=!1,t.setPixelRatio(V),t.setSize(N.width,N.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){c=at,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){h=at,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(at){p=at},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return v===null&&b&&(v=new XRWebGLBinding(o,n)),v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(at){if(o=at,o!==null){if(C=t.getRenderTarget(),o.addEventListener("select",st),o.addEventListener("selectstart",st),o.addEventListener("selectend",st),o.addEventListener("squeeze",st),o.addEventListener("squeezestart",st),o.addEventListener("squeezeend",st),o.addEventListener("end",I),o.addEventListener("inputsourceschange",X),L.xrCompatible!==!0&&await n.makeXRCompatible(),V=t.getPixelRatio(),t.getSize(N),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Gt=null,jt=null;L.depth&&(jt=L.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ht=L.stencil?fl:ul,Gt=L.stencil?cl:zr);const pe={colorFormat:n.RGBA8,depthFormat:jt,scaleFactor:c};v=this.getBinding(),x=v.createProjectionLayer(pe),o.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),w=new Br(x.textureWidth,x.textureHeight,{format:Ri,type:Gi,depthTexture:new mx(x.textureWidth,x.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:L.stencil,colorSpace:t.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const Ht={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(o,n,Ht),o.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),w=new Br(y.framebufferWidth,y.framebufferHeight,{format:Ri,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(m),p=null,f=await o.requestReferenceSpace(h),Vt.setContext(o),Vt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function X(at){for(let pt=0;pt<at.removed.length;pt++){const Ht=at.removed[pt],Gt=z.indexOf(Ht);Gt>=0&&(z[Gt]=null,P[Gt].disconnect(Ht))}for(let pt=0;pt<at.added.length;pt++){const Ht=at.added[pt];let Gt=z.indexOf(Ht);if(Gt===-1){for(let pe=0;pe<P.length;pe++)if(pe>=z.length){z.push(Ht),Gt=pe;break}else if(z[pe]===null){z[pe]=Ht,Gt=pe;break}if(Gt===-1)break}const jt=P[Gt];jt&&jt.connect(Ht)}}const Z=new j,ot=new j;function Rt(at,pt,Ht){Z.setFromMatrixPosition(pt.matrixWorld),ot.setFromMatrixPosition(Ht.matrixWorld);const Gt=Z.distanceTo(ot),jt=pt.projectionMatrix.elements,pe=Ht.projectionMatrix.elements,Se=jt[14]/(jt[10]-1),H=jt[14]/(jt[10]+1),At=(jt[9]+1)/jt[5],Mt=(jt[9]-1)/jt[5],xt=(jt[8]-1)/jt[0],_t=(pe[8]+1)/pe[0],zt=Se*xt,Dt=Se*_t,Ft=Gt/(-xt+_t),ce=Ft*-xt;if(pt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(ce),at.translateZ(Ft),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),jt[10]===-1)at.projectionMatrix.copy(pt.projectionMatrix),at.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{const ue=Se+Ft,O=H+Ft,A=zt-ce,$=Dt+(Gt-ce),dt=At*H/O*ue,Ct=Mt*H/O*ue;at.projectionMatrix.makePerspective(A,$,dt,Ct,ue,O),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function F(at,pt){pt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(pt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(o===null)return;let pt=at.near,Ht=at.far;S.texture!==null&&(S.depthNear>0&&(pt=S.depthNear),S.depthFar>0&&(Ht=S.depthFar)),Y.near=T.near=U.near=pt,Y.far=T.far=U.far=Ht,(et!==Y.near||ht!==Y.far)&&(o.updateRenderState({depthNear:Y.near,depthFar:Y.far}),et=Y.near,ht=Y.far),Y.layers.mask=at.layers.mask|6,U.layers.mask=Y.layers.mask&3,T.layers.mask=Y.layers.mask&5;const Gt=at.parent,jt=Y.cameras;F(Y,Gt);for(let pe=0;pe<jt.length;pe++)F(jt[pe],Gt);jt.length===2?Rt(Y,U,T):Y.projectionMatrix.copy(U.projectionMatrix),tt(at,Y,Gt)};function tt(at,pt,Ht){Ht===null?at.matrix.copy(pt.matrixWorld):(at.matrix.copy(Ht.matrixWorld),at.matrix.invert(),at.matrix.multiply(pt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(pt.projectionMatrix),at.projectionMatrixInverse.copy(pt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=hl*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(x===null&&y===null))return m},this.setFoveation=function(at){m=at,x!==null&&(x.fixedFoveation=at),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=at)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(Y)},this.getCameraTexture=function(at){return _[at]};let Et=null;function Nt(at,pt){if(g=pt.getViewerPose(p||f),E=pt,g!==null){const Ht=g.views;y!==null&&(t.setRenderTargetFramebuffer(w,y.framebuffer),t.setRenderTarget(w));let Gt=!1;Ht.length!==Y.cameras.length&&(Y.cameras.length=0,Gt=!0);for(let H=0;H<Ht.length;H++){const At=Ht[H];let Mt=null;if(y!==null)Mt=y.getViewport(At);else{const _t=v.getViewSubImage(x,At);Mt=_t.viewport,H===0&&(t.setRenderTargetTextures(w,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(w))}let xt=B[H];xt===void 0&&(xt=new vi,xt.layers.enable(H),xt.viewport=new We,B[H]=xt),xt.matrix.fromArray(At.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(At.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),H===0&&(Y.matrix.copy(xt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Gt===!0&&Y.cameras.push(xt)}const jt=o.enabledFeatures;if(jt&&jt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&b){v=r.getBinding();const H=v.getDepthInformation(Ht[0]);H&&H.isValid&&H.texture&&S.init(H,o.renderState)}if(jt&&jt.includes("camera-access")&&b){t.state.unbindTexture(),v=r.getBinding();for(let H=0;H<Ht.length;H++){const At=Ht[H].camera;if(At){let Mt=_[At];Mt||(Mt=new gx,_[At]=Mt);const xt=v.getCameraImage(At);Mt.sourceTexture=xt}}}}for(let Ht=0;Ht<P.length;Ht++){const Gt=z[Ht],jt=P[Ht];Gt!==null&&jt!==void 0&&jt.update(Gt,pt,p||f)}Et&&Et(at,pt),pt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pt}),E=null}const Vt=new Rx;Vt.setAnimationLoop(Nt),this.setAnimationLoop=function(at){Et=at},this.dispose=function(){}}}const wr=new Vi,Ww=new tn;function qw(s,t){function n(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,hx(s)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function o(S,_,L,C,w){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(S,_):_.isMeshToonMaterial?(c(S,_),v(S,_)):_.isMeshPhongMaterial?(c(S,_),g(S,_)):_.isMeshStandardMaterial?(c(S,_),x(S,_),_.isMeshPhysicalMaterial&&y(S,_,w)):_.isMeshMatcapMaterial?(c(S,_),E(S,_)):_.isMeshDepthMaterial?c(S,_):_.isMeshDistanceMaterial?(c(S,_),b(S,_)):_.isMeshNormalMaterial?c(S,_):_.isLineBasicMaterial?(f(S,_),_.isLineDashedMaterial&&h(S,_)):_.isPointsMaterial?m(S,_,L,C):_.isSpriteMaterial?p(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,n(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,n(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,n(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===jn&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,n(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===jn&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,n(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,n(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const L=t.get(_),C=L.envMap,w=L.envMapRotation;C&&(S.envMap.value=C,wr.copy(w),wr.x*=-1,wr.y*=-1,wr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),S.envMapRotation.value.setFromMatrix4(Ww.makeRotationFromEuler(wr)),S.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,S.aoMapTransform))}function f(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,n(_.map,S.mapTransform))}function h(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function m(S,_,L,C){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*L,S.scale.value=C*.5,_.map&&(S.map.value=_.map,n(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,n(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function p(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,n(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,n(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function g(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function v(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function x(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function y(S,_,L){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===jn&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,_){_.matcap&&(S.matcap.value=_.matcap)}function b(S,_){const L=t.get(_).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function jw(s,t,n,r){let o={},c={},f=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(L,C){const w=C.program;r.uniformBlockBinding(L,w)}function p(L,C){let w=o[L.id];w===void 0&&(E(L),w=g(L),o[L.id]=w,L.addEventListener("dispose",S));const P=C.program;r.updateUBOMapping(L,P);const z=t.render.frame;c[L.id]!==z&&(x(L),c[L.id]=z)}function g(L){const C=v();L.__bindingPointIndex=C;const w=s.createBuffer(),P=L.__size,z=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,P,z),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,C,w),w}function v(){for(let L=0;L<h;L++)if(f.indexOf(L)===-1)return f.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const C=o[L.id],w=L.uniforms,P=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let z=0,N=w.length;z<N;z++){const V=Array.isArray(w[z])?w[z]:[w[z]];for(let U=0,T=V.length;U<T;U++){const B=V[U];if(y(B,z,U,P)===!0){const Y=B.__offset,et=Array.isArray(B.value)?B.value:[B.value];let ht=0;for(let st=0;st<et.length;st++){const I=et[st],X=b(I);typeof I=="number"||typeof I=="boolean"?(B.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,Y+ht,B.__data)):I.isMatrix3?(B.__data[0]=I.elements[0],B.__data[1]=I.elements[1],B.__data[2]=I.elements[2],B.__data[3]=0,B.__data[4]=I.elements[3],B.__data[5]=I.elements[4],B.__data[6]=I.elements[5],B.__data[7]=0,B.__data[8]=I.elements[6],B.__data[9]=I.elements[7],B.__data[10]=I.elements[8],B.__data[11]=0):(I.toArray(B.__data,ht),ht+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(L,C,w,P){const z=L.value,N=C+"_"+w;if(P[N]===void 0)return typeof z=="number"||typeof z=="boolean"?P[N]=z:P[N]=z.clone(),!0;{const V=P[N];if(typeof z=="number"||typeof z=="boolean"){if(V!==z)return P[N]=z,!0}else if(V.equals(z)===!1)return V.copy(z),!0}return!1}function E(L){const C=L.uniforms;let w=0;const P=16;for(let N=0,V=C.length;N<V;N++){const U=Array.isArray(C[N])?C[N]:[C[N]];for(let T=0,B=U.length;T<B;T++){const Y=U[T],et=Array.isArray(Y.value)?Y.value:[Y.value];for(let ht=0,st=et.length;ht<st;ht++){const I=et[ht],X=b(I),Z=w%P,ot=Z%X.boundary,Rt=Z+ot;w+=ot,Rt!==0&&P-Rt<X.storage&&(w+=P-Rt),Y.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=X.storage}}}const z=w%P;return z>0&&(w+=P-z),L.__size=w,L.__cache={},this}function b(L){const C={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(C.boundary=4,C.storage=4):L.isVector2?(C.boundary=8,C.storage=8):L.isVector3||L.isColor?(C.boundary=16,C.storage=12):L.isVector4?(C.boundary=16,C.storage=16):L.isMatrix3?(C.boundary=48,C.storage=48):L.isMatrix4?(C.boundary=64,C.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),C}function S(L){const C=L.target;C.removeEventListener("dispose",S);const w=f.indexOf(C.__bindingPointIndex);f.splice(w,1),s.deleteBuffer(o[C.id]),delete o[C.id],delete c[C.id]}function _(){for(const L in o)s.deleteBuffer(o[L]);f=[],o={},c={}}return{bind:m,update:p,dispose:_}}class Yw{constructor(t={}){const{canvas:n=j1(),context:r=null,depth:o=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=f;const E=new Uint32Array(4),b=new Int32Array(4);let S=null,_=null;const L=[],C=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let P=!1;this._outputColorSpace=Cn;let z=0,N=0,V=null,U=-1,T=null;const B=new We,Y=new We;let et=null;const ht=new Ue(0);let st=0,I=n.width,X=n.height,Z=1,ot=null,Rt=null;const F=new We(0,0,I,X),tt=new We(0,0,I,X);let Et=!1;const Nt=new Ep;let Vt=!1,at=!1;const pt=new tn,Ht=new j,Gt=new We,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function Se(){return V===null?Z:1}let H=r;function At(D,K){return n.getContext(D,K)}try{const D={alpha:!0,depth:o,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${hp}`),n.addEventListener("webglcontextlost",Ut,!1),n.addEventListener("webglcontextrestored",It,!1),n.addEventListener("webglcontextcreationerror",Tt,!1),H===null){const K="webgl2";if(H=At(K,D),H===null)throw At(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Mt,xt,_t,zt,Dt,Ft,ce,ue,O,A,$,dt,Ct,mt,$t,Ot,Kt,Qt,Lt,Bt,ie,Yt,lt,Pt;function k(){Mt=new a2(H),Mt.init(),Yt=new Hw(H,Mt),xt=new QA(H,Mt,t,Yt),_t=new Iw(H,Mt),xt.reversedDepthBuffer&&x&&_t.buffers.depth.setReversed(!0),zt=new o2(H),Dt=new Tw,Ft=new Fw(H,Mt,_t,Dt,xt,Yt,zt),ce=new $A(w),ue=new i2(w),O=new db(H),lt=new ZA(H,O),A=new r2(H,O,zt,lt),$=new c2(H,A,O,zt),Lt=new l2(H,xt,Ft),Ot=new JA(Dt),dt=new bw(w,ce,ue,Mt,xt,lt,Ot),Ct=new qw(w,Dt),mt=new ww,$t=new Nw(Mt),Qt=new YA(w,ce,ue,_t,$,y,m),Kt=new zw(w,$,xt),Pt=new jw(H,zt,xt,_t),Bt=new KA(H,Mt,zt),ie=new s2(H,Mt,zt),zt.programs=dt.programs,w.capabilities=xt,w.extensions=Mt,w.properties=Dt,w.renderLists=mt,w.shadowMap=Kt,w.state=_t,w.info=zt}k();const yt=new Xw(w,H);this.xr=yt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const D=Mt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Mt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(D){D!==void 0&&(Z=D,this.setSize(I,X,!1))},this.getSize=function(D){return D.set(I,X)},this.setSize=function(D,K,ct=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,X=K,n.width=Math.floor(D*Z),n.height=Math.floor(K*Z),ct===!0&&(n.style.width=D+"px",n.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(I*Z,X*Z).floor()},this.setDrawingBufferSize=function(D,K,ct){I=D,X=K,Z=ct,n.width=Math.floor(D*ct),n.height=Math.floor(K*ct),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(B)},this.getViewport=function(D){return D.copy(F)},this.setViewport=function(D,K,ct,ut){D.isVector4?F.set(D.x,D.y,D.z,D.w):F.set(D,K,ct,ut),_t.viewport(B.copy(F).multiplyScalar(Z).round())},this.getScissor=function(D){return D.copy(tt)},this.setScissor=function(D,K,ct,ut){D.isVector4?tt.set(D.x,D.y,D.z,D.w):tt.set(D,K,ct,ut),_t.scissor(Y.copy(tt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(D){_t.setScissorTest(Et=D)},this.setOpaqueSort=function(D){ot=D},this.setTransparentSort=function(D){Rt=D},this.getClearColor=function(D){return D.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,ct=!0){let ut=0;if(D){let J=!1;if(V!==null){const wt=V.texture.format;J=wt===xp||wt===_p||wt===vp}if(J){const wt=V.texture.type,Wt=wt===Gi||wt===zr||wt===ll||wt===cl||wt===mp||wt===gp,te=Qt.getClearColor(),Zt=Qt.getClearAlpha(),ae=te.r,he=te.g,re=te.b;Wt?(E[0]=ae,E[1]=he,E[2]=re,E[3]=Zt,H.clearBufferuiv(H.COLOR,0,E)):(b[0]=ae,b[1]=he,b[2]=re,b[3]=Zt,H.clearBufferiv(H.COLOR,0,b))}else ut|=H.COLOR_BUFFER_BIT}K&&(ut|=H.DEPTH_BUFFER_BIT),ct&&(ut|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Ut,!1),n.removeEventListener("webglcontextrestored",It,!1),n.removeEventListener("webglcontextcreationerror",Tt,!1),Qt.dispose(),mt.dispose(),$t.dispose(),Dt.dispose(),ce.dispose(),ue.dispose(),$.dispose(),lt.dispose(),Pt.dispose(),dt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Mn),yt.removeEventListener("sessionend",eo),Ui.stop()};function Ut(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const D=zt.autoReset,K=Kt.enabled,ct=Kt.autoUpdate,ut=Kt.needsUpdate,J=Kt.type;k(),zt.autoReset=D,Kt.enabled=K,Kt.autoUpdate=ct,Kt.needsUpdate=ut,Kt.type=J}function Tt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function gt(D){const K=D.target;K.removeEventListener("dispose",gt),kt(K)}function kt(D){oe(D),Dt.remove(D)}function oe(D){const K=Dt.get(D).programs;K!==void 0&&(K.forEach(function(ct){dt.releaseProgram(ct)}),D.isShaderMaterial&&dt.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,ct,ut,J,wt){K===null&&(K=jt);const Wt=J.isMesh&&J.matrixWorld.determinant()<0,te=Ma(D,K,ct,ut,J);_t.setMaterial(ut,Wt);let Zt=ct.index,ae=1;if(ut.wireframe===!0){if(Zt=A.getWireframeAttribute(ct),Zt===void 0)return;ae=2}const he=ct.drawRange,re=ct.attributes.position;let Me=he.start*ae,Be=(he.start+he.count)*ae;wt!==null&&(Me=Math.max(Me,wt.start*ae),Be=Math.min(Be,(wt.start+wt.count)*ae)),Zt!==null?(Me=Math.max(Me,0),Be=Math.min(Be,Zt.count)):re!=null&&(Me=Math.max(Me,0),Be=Math.min(Be,re.count));const qe=Be-Me;if(qe<0||qe===1/0)return;lt.setup(J,ut,te,ct,Zt);let Ie,be=Bt;if(Zt!==null&&(Ie=O.get(Zt),be=ie,be.setIndex(Ie)),J.isMesh)ut.wireframe===!0?(_t.setLineWidth(ut.wireframeLinewidth*Se()),be.setMode(H.LINES)):be.setMode(H.TRIANGLES);else if(J.isLine){let ee=ut.linewidth;ee===void 0&&(ee=1),_t.setLineWidth(ee*Se()),J.isLineSegments?be.setMode(H.LINES):J.isLineLoop?be.setMode(H.LINE_LOOP):be.setMode(H.LINE_STRIP)}else J.isPoints?be.setMode(H.POINTS):J.isSprite&&be.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)pl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))be.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const ee=J._multiDrawStarts,Ye=J._multiDrawCounts,Le=J._multiDrawCount,bn=Zt?O.get(Zt).bytesPerElement:1,qi=Dt.get(ut).currentProgram.getUniforms();for(let _n=0;_n<Le;_n++)qi.setValue(H,"_gl_DrawID",_n),be.render(ee[_n]/bn,Ye[_n])}else if(J.isInstancedMesh)be.renderInstances(Me,qe,J.count);else if(ct.isInstancedBufferGeometry){const ee=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Ye=Math.min(ct.instanceCount,ee);be.renderInstances(Me,qe,Ye)}else be.render(Me,qe)};function fe(D,K,ct){D.transparent===!0&&D.side===_a&&D.forceSinglePass===!1?(D.side=jn,D.needsUpdate=!0,Yn(D,K,ct),D.side=er,D.needsUpdate=!0,Yn(D,K,ct),D.side=_a):Yn(D,K,ct)}this.compile=function(D,K,ct=null){ct===null&&(ct=D),_=$t.get(ct),_.init(K),C.push(_),ct.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),D!==ct&&D.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),_.setupLights();const ut=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const wt=J.material;if(wt)if(Array.isArray(wt))for(let Wt=0;Wt<wt.length;Wt++){const te=wt[Wt];fe(te,ct,J),ut.add(te)}else fe(wt,ct,J),ut.add(wt)}),_=C.pop(),ut},this.compileAsync=function(D,K,ct=null){const ut=this.compile(D,K,ct);return new Promise(J=>{function wt(){if(ut.forEach(function(Wt){Dt.get(Wt).currentProgram.isReady()&&ut.delete(Wt)}),ut.size===0){J(D);return}setTimeout(wt,10)}Mt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ge=null;function Sn(D){ge&&ge(D)}function Mn(){Ui.stop()}function eo(){Ui.start()}const Ui=new Rx;Ui.setAnimationLoop(Sn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(D){ge=D,yt.setAnimationLoop(D),D===null?Ui.stop():Ui.start()},yt.addEventListener("sessionstart",Mn),yt.addEventListener("sessionend",eo),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(K),K=yt.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,K,V),_=$t.get(D,C.length),_.init(K),C.push(_),pt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Nt.setFromProjectionMatrix(pt,Hi,K.reversedDepth),at=this.localClippingEnabled,Vt=Ot.init(this.clippingPlanes,at),S=mt.get(D,L.length),S.init(),L.push(S),yt.enabled===!0&&yt.isPresenting===!0){const wt=w.xr.getDepthSensingMesh();wt!==null&&Gr(wt,K,-1/0,w.sortObjects)}Gr(D,K,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(ot,Rt),pe=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,pe&&Qt.addToRenderList(S,D),this.info.render.frame++,Vt===!0&&Ot.beginShadows();const ct=_.state.shadowsArray;Kt.render(ct,D,K),Vt===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=S.opaque,J=S.transmissive;if(_.setupLights(),K.isArrayCamera){const wt=K.cameras;if(J.length>0)for(let Wt=0,te=wt.length;Wt<te;Wt++){const Zt=wt[Wt];kr(ut,J,D,Zt)}pe&&Qt.render(D);for(let Wt=0,te=wt.length;Wt<te;Wt++){const Zt=wt[Wt];Vr(S,D,Zt,Zt.viewport)}}else J.length>0&&kr(ut,J,D,K),pe&&Qt.render(D),Vr(S,D,K);V!==null&&N===0&&(Ft.updateMultisampleRenderTarget(V),Ft.updateRenderTargetMipmap(V)),D.isScene===!0&&D.onAfterRender(w,D,K),lt.resetDefaultState(),U=-1,T=null,C.pop(),C.length>0?(_=C[C.length-1],Vt===!0&&Ot.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Gr(D,K,ct,ut){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)_.pushLight(D),D.castShadow&&_.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Nt.intersectsSprite(D)){ut&&Gt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(pt);const Wt=$.update(D),te=D.material;te.visible&&S.push(D,Wt,te,ct,Gt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Nt.intersectsObject(D))){const Wt=$.update(D),te=D.material;if(ut&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Gt.copy(D.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Gt.copy(Wt.boundingSphere.center)),Gt.applyMatrix4(D.matrixWorld).applyMatrix4(pt)),Array.isArray(te)){const Zt=Wt.groups;for(let ae=0,he=Zt.length;ae<he;ae++){const re=Zt[ae],Me=te[re.materialIndex];Me&&Me.visible&&S.push(D,Wt,Me,ct,Gt.z,re)}}else te.visible&&S.push(D,Wt,te,ct,Gt.z,null)}}const wt=D.children;for(let Wt=0,te=wt.length;Wt<te;Wt++)Gr(wt[Wt],K,ct,ut)}function Vr(D,K,ct,ut){const J=D.opaque,wt=D.transmissive,Wt=D.transparent;_.setupLightsView(ct),Vt===!0&&Ot.setGlobalState(w.clippingPlanes,ct),ut&&_t.viewport(B.copy(ut)),J.length>0&&ir(J,K,ct),wt.length>0&&ir(wt,K,ct),Wt.length>0&&ir(Wt,K,ct),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function kr(D,K,ct,ut){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ut.id]===void 0&&(_.state.transmissionRenderTarget[ut.id]=new Br(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?_l:Gi,minFilter:Or,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const wt=_.state.transmissionRenderTarget[ut.id],Wt=ut.viewport||B;wt.setSize(Wt.z*w.transmissionResolutionScale,Wt.w*w.transmissionResolutionScale);const te=w.getRenderTarget(),Zt=w.getActiveCubeFace(),ae=w.getActiveMipmapLevel();w.setRenderTarget(wt),w.getClearColor(ht),st=w.getClearAlpha(),st<1&&w.setClearColor(16777215,.5),w.clear(),pe&&Qt.render(ct);const he=w.toneMapping;w.toneMapping=tr;const re=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),_.setupLightsView(ut),Vt===!0&&Ot.setGlobalState(w.clippingPlanes,ut),ir(D,ct,ut),Ft.updateMultisampleRenderTarget(wt),Ft.updateRenderTargetMipmap(wt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Be=0,qe=K.length;Be<qe;Be++){const Ie=K[Be],be=Ie.object,ee=Ie.geometry,Ye=Ie.material,Le=Ie.group;if(Ye.side===_a&&be.layers.test(ut.layers)){const bn=Ye.side;Ye.side=jn,Ye.needsUpdate=!0,no(be,ct,ut,ee,Ye,Le),Ye.side=bn,Ye.needsUpdate=!0,Me=!0}}Me===!0&&(Ft.updateMultisampleRenderTarget(wt),Ft.updateRenderTargetMipmap(wt))}w.setRenderTarget(te,Zt,ae),w.setClearColor(ht,st),re!==void 0&&(ut.viewport=re),w.toneMapping=he}function ir(D,K,ct){const ut=K.isScene===!0?K.overrideMaterial:null;for(let J=0,wt=D.length;J<wt;J++){const Wt=D[J],te=Wt.object,Zt=Wt.geometry,ae=Wt.group;let he=Wt.material;he.allowOverride===!0&&ut!==null&&(he=ut),te.layers.test(ct.layers)&&no(te,K,ct,Zt,he,ae)}}function no(D,K,ct,ut,J,wt){D.onBeforeRender(w,K,ct,ut,J,wt),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(w,K,ct,ut,D,wt),J.transparent===!0&&J.side===_a&&J.forceSinglePass===!1?(J.side=jn,J.needsUpdate=!0,w.renderBufferDirect(ct,K,ut,J,D,wt),J.side=er,J.needsUpdate=!0,w.renderBufferDirect(ct,K,ut,J,D,wt),J.side=_a):w.renderBufferDirect(ct,K,ut,J,D,wt),D.onAfterRender(w,K,ct,ut,J,wt)}function Yn(D,K,ct){K.isScene!==!0&&(K=jt);const ut=Dt.get(D),J=_.state.lights,wt=_.state.shadowsArray,Wt=J.state.version,te=dt.getParameters(D,J.state,wt,K,ct),Zt=dt.getProgramCacheKey(te);let ae=ut.programs;ut.environment=D.isMeshStandardMaterial?K.environment:null,ut.fog=K.fog,ut.envMap=(D.isMeshStandardMaterial?ue:ce).get(D.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,ae===void 0&&(D.addEventListener("dispose",gt),ae=new Map,ut.programs=ae);let he=ae.get(Zt);if(he!==void 0){if(ut.currentProgram===he&&ut.lightsStateVersion===Wt)return En(D,te),he}else te.uniforms=dt.getUniforms(D),D.onBeforeCompile(te,w),he=dt.acquireProgram(te,Zt),ae.set(Zt,he),ut.uniforms=te.uniforms;const re=ut.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(re.clippingPlanes=Ot.uniform),En(D,te),ut.needsLights=_u(D),ut.lightsStateVersion=Wt,ut.needsLights&&(re.ambientLightColor.value=J.state.ambient,re.lightProbe.value=J.state.probe,re.directionalLights.value=J.state.directional,re.directionalLightShadows.value=J.state.directionalShadow,re.spotLights.value=J.state.spot,re.spotLightShadows.value=J.state.spotShadow,re.rectAreaLights.value=J.state.rectArea,re.ltc_1.value=J.state.rectAreaLTC1,re.ltc_2.value=J.state.rectAreaLTC2,re.pointLights.value=J.state.point,re.pointLightShadows.value=J.state.pointShadow,re.hemisphereLights.value=J.state.hemi,re.directionalShadowMap.value=J.state.directionalShadowMap,re.directionalShadowMatrix.value=J.state.directionalShadowMatrix,re.spotShadowMap.value=J.state.spotShadowMap,re.spotLightMatrix.value=J.state.spotLightMatrix,re.spotLightMap.value=J.state.spotLightMap,re.pointShadowMap.value=J.state.pointShadowMap,re.pointShadowMatrix.value=J.state.pointShadowMatrix),ut.currentProgram=he,ut.uniformsList=null,he}function ln(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=uu.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function En(D,K){const ct=Dt.get(D);ct.outputColorSpace=K.outputColorSpace,ct.batching=K.batching,ct.batchingColor=K.batchingColor,ct.instancing=K.instancing,ct.instancingColor=K.instancingColor,ct.instancingMorph=K.instancingMorph,ct.skinning=K.skinning,ct.morphTargets=K.morphTargets,ct.morphNormals=K.morphNormals,ct.morphColors=K.morphColors,ct.morphTargetsCount=K.morphTargetsCount,ct.numClippingPlanes=K.numClippingPlanes,ct.numIntersection=K.numClipIntersection,ct.vertexAlphas=K.vertexAlphas,ct.vertexTangents=K.vertexTangents,ct.toneMapping=K.toneMapping}function Ma(D,K,ct,ut,J){K.isScene!==!0&&(K=jt),Ft.resetTextureUnits();const wt=K.fog,Wt=ut.isMeshStandardMaterial?K.environment:null,te=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ys,Zt=(ut.isMeshStandardMaterial?ue:ce).get(ut.envMap||Wt),ae=ut.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,he=!!ct.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),re=!!ct.morphAttributes.position,Me=!!ct.morphAttributes.normal,Be=!!ct.morphAttributes.color;let qe=tr;ut.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(qe=w.toneMapping);const Ie=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,be=Ie!==void 0?Ie.length:0,ee=Dt.get(ut),Ye=_.state.lights;if(Vt===!0&&(at===!0||D!==T)){const pn=D===T&&ut.id===U;Ot.setState(ut,D,pn)}let Le=!1;ut.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Ye.state.version||ee.outputColorSpace!==te||J.isBatchedMesh&&ee.batching===!1||!J.isBatchedMesh&&ee.batching===!0||J.isBatchedMesh&&ee.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ee.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ee.instancing===!1||!J.isInstancedMesh&&ee.instancing===!0||J.isSkinnedMesh&&ee.skinning===!1||!J.isSkinnedMesh&&ee.skinning===!0||J.isInstancedMesh&&ee.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ee.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ee.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ee.instancingMorph===!1&&J.morphTexture!==null||ee.envMap!==Zt||ut.fog===!0&&ee.fog!==wt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Ot.numPlanes||ee.numIntersection!==Ot.numIntersection)||ee.vertexAlphas!==ae||ee.vertexTangents!==he||ee.morphTargets!==re||ee.morphNormals!==Me||ee.morphColors!==Be||ee.toneMapping!==qe||ee.morphTargetsCount!==be)&&(Le=!0):(Le=!0,ee.__version=ut.version);let bn=ee.currentProgram;Le===!0&&(bn=Yn(ut,K,J));let qi=!1,_n=!1,rr=!1;const we=bn.getUniforms(),Ln=ee.uniforms;if(_t.useProgram(bn.program)&&(qi=!0,_n=!0,rr=!0),ut.id!==U&&(U=ut.id,_n=!0),qi||T!==D){_t.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),we.setValue(H,"projectionMatrix",D.projectionMatrix),we.setValue(H,"viewMatrix",D.matrixWorldInverse);const an=we.map.cameraPosition;an!==void 0&&an.setValue(H,Ht.setFromMatrixPosition(D.matrixWorld)),xt.logarithmicDepthBuffer&&we.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&we.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),T!==D&&(T=D,_n=!0,rr=!0)}if(J.isSkinnedMesh){we.setOptional(H,J,"bindMatrix"),we.setOptional(H,J,"bindMatrixInverse");const pn=J.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),we.setValue(H,"boneTexture",pn.boneTexture,Ft))}J.isBatchedMesh&&(we.setOptional(H,J,"batchingTexture"),we.setValue(H,"batchingTexture",J._matricesTexture,Ft),we.setOptional(H,J,"batchingIdTexture"),we.setValue(H,"batchingIdTexture",J._indirectTexture,Ft),we.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&we.setValue(H,"batchingColorTexture",J._colorsTexture,Ft));const Bn=ct.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Lt.update(J,ct,bn),(_n||ee.receiveShadow!==J.receiveShadow)&&(ee.receiveShadow=J.receiveShadow,we.setValue(H,"receiveShadow",J.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Ln.envMap.value=Zt,Ln.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&K.environment!==null&&(Ln.envMapIntensity.value=K.environmentIntensity),_n&&(we.setValue(H,"toneMappingExposure",w.toneMappingExposure),ee.needsLights&&io(Ln,rr),wt&&ut.fog===!0&&Ct.refreshFogUniforms(Ln,wt),Ct.refreshMaterialUniforms(Ln,ut,Z,X,_.state.transmissionRenderTarget[D.id]),uu.upload(H,ln(ee),Ln,Ft)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(uu.upload(H,ln(ee),Ln,Ft),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&we.setValue(H,"center",J.center),we.setValue(H,"modelViewMatrix",J.modelViewMatrix),we.setValue(H,"normalMatrix",J.normalMatrix),we.setValue(H,"modelMatrix",J.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const pn=ut.uniformsGroups;for(let an=0,Xr=pn.length;an<Xr;an++){const Li=pn[an];Pt.update(Li,bn),Pt.bind(Li,bn)}}return bn}function io(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function _u(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(D,K,ct){const ut=Dt.get(D);ut.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Dt.get(D.texture).__webglTexture=K,Dt.get(D.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ct,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){const ct=Dt.get(D);ct.__webglFramebuffer=K,ct.__useDefaultFramebuffer=K===void 0};const xu=H.createFramebuffer();this.setRenderTarget=function(D,K=0,ct=0){V=D,z=K,N=ct;let ut=!0,J=null,wt=!1,Wt=!1;if(D){const Zt=Dt.get(D);if(Zt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(H.FRAMEBUFFER,null),ut=!1;else if(Zt.__webglFramebuffer===void 0)Ft.setupRenderTarget(D);else if(Zt.__hasExternalTextures)Ft.rebindTextures(D,Dt.get(D.texture).__webglTexture,Dt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const re=D.depthTexture;if(Zt.__boundDepthTexture!==re){if(re!==null&&Dt.has(re)&&(D.width!==re.image.width||D.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(D)}}const ae=D.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Wt=!0);const he=Dt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(he[K])?J=he[K][ct]:J=he[K],wt=!0):D.samples>0&&Ft.useMultisampledRTT(D)===!1?J=Dt.get(D).__webglMultisampledFramebuffer:Array.isArray(he)?J=he[ct]:J=he,B.copy(D.viewport),Y.copy(D.scissor),et=D.scissorTest}else B.copy(F).multiplyScalar(Z).floor(),Y.copy(tt).multiplyScalar(Z).floor(),et=Et;if(ct!==0&&(J=xu),_t.bindFramebuffer(H.FRAMEBUFFER,J)&&ut&&_t.drawBuffers(D,J),_t.viewport(B),_t.scissor(Y),_t.setScissorTest(et),wt){const Zt=Dt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+K,Zt.__webglTexture,ct)}else if(Wt){const Zt=K;for(let ae=0;ae<D.textures.length;ae++){const he=Dt.get(D.textures[ae]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ae,he.__webglTexture,ct,Zt)}}else if(D!==null&&ct!==0){const Zt=Dt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Zt.__webglTexture,ct)}U=-1},this.readRenderTargetPixels=function(D,K,ct,ut,J,wt,Wt,te=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Zt=Zt[Wt]),Zt){_t.bindFramebuffer(H.FRAMEBUFFER,Zt);try{const ae=D.textures[te],he=ae.format,re=ae.type;if(!xt.textureFormatReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-ut&&ct>=0&&ct<=D.height-J&&(D.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+te),H.readPixels(K,ct,ut,J,Yt.convert(he),Yt.convert(re),wt))}finally{const ae=V!==null?Dt.get(V).__webglFramebuffer:null;_t.bindFramebuffer(H.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(D,K,ct,ut,J,wt,Wt,te=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Zt=Zt[Wt]),Zt)if(K>=0&&K<=D.width-ut&&ct>=0&&ct<=D.height-J){_t.bindFramebuffer(H.FRAMEBUFFER,Zt);const ae=D.textures[te],he=ae.format,re=ae.type;if(!xt.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.bufferData(H.PIXEL_PACK_BUFFER,wt.byteLength,H.STREAM_READ),D.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+te),H.readPixels(K,ct,ut,J,Yt.convert(he),Yt.convert(re),0);const Be=V!==null?Dt.get(V).__webglFramebuffer:null;_t.bindFramebuffer(H.FRAMEBUFFER,Be);const qe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Y1(H,qe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,wt),H.deleteBuffer(Me),H.deleteSync(qe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,ct=0){const ut=Math.pow(2,-ct),J=Math.floor(D.image.width*ut),wt=Math.floor(D.image.height*ut),Wt=K!==null?K.x:0,te=K!==null?K.y:0;Ft.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,ct,0,0,Wt,te,J,wt),_t.unbindTexture()};const El=H.createFramebuffer(),ar=H.createFramebuffer();this.copyTextureToTexture=function(D,K,ct=null,ut=null,J=0,wt=null){wt===null&&(J!==0?(pl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=J,J=0):wt=0);let Wt,te,Zt,ae,he,re,Me,Be,qe;const Ie=D.isCompressedTexture?D.mipmaps[wt]:D.image;if(ct!==null)Wt=ct.max.x-ct.min.x,te=ct.max.y-ct.min.y,Zt=ct.isBox3?ct.max.z-ct.min.z:1,ae=ct.min.x,he=ct.min.y,re=ct.isBox3?ct.min.z:0;else{const Bn=Math.pow(2,-J);Wt=Math.floor(Ie.width*Bn),te=Math.floor(Ie.height*Bn),D.isDataArrayTexture?Zt=Ie.depth:D.isData3DTexture?Zt=Math.floor(Ie.depth*Bn):Zt=1,ae=0,he=0,re=0}ut!==null?(Me=ut.x,Be=ut.y,qe=ut.z):(Me=0,Be=0,qe=0);const be=Yt.convert(K.format),ee=Yt.convert(K.type);let Ye;K.isData3DTexture?(Ft.setTexture3D(K,0),Ye=H.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ft.setTexture2DArray(K,0),Ye=H.TEXTURE_2D_ARRAY):(Ft.setTexture2D(K,0),Ye=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,K.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,K.unpackAlignment);const Le=H.getParameter(H.UNPACK_ROW_LENGTH),bn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),qi=H.getParameter(H.UNPACK_SKIP_PIXELS),_n=H.getParameter(H.UNPACK_SKIP_ROWS),rr=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ie.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ae),H.pixelStorei(H.UNPACK_SKIP_ROWS,he),H.pixelStorei(H.UNPACK_SKIP_IMAGES,re);const we=D.isDataArrayTexture||D.isData3DTexture,Ln=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){const Bn=Dt.get(D),pn=Dt.get(K),an=Dt.get(Bn.__renderTarget),Xr=Dt.get(pn.__renderTarget);_t.bindFramebuffer(H.READ_FRAMEBUFFER,an.__webglFramebuffer),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,Xr.__webglFramebuffer);for(let Li=0;Li<Zt;Li++)we&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.get(D).__webglTexture,J,re+Li),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.get(K).__webglTexture,wt,qe+Li)),H.blitFramebuffer(ae,he,Wt,te,Me,Be,Wt,te,H.DEPTH_BUFFER_BIT,H.NEAREST);_t.bindFramebuffer(H.READ_FRAMEBUFFER,null),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||D.isRenderTargetTexture||Dt.has(D)){const Bn=Dt.get(D),pn=Dt.get(K);_t.bindFramebuffer(H.READ_FRAMEBUFFER,El),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,ar);for(let an=0;an<Zt;an++)we?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bn.__webglTexture,J,re+an):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Bn.__webglTexture,J),Ln?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pn.__webglTexture,wt,qe+an):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pn.__webglTexture,wt),J!==0?H.blitFramebuffer(ae,he,Wt,te,Me,Be,Wt,te,H.COLOR_BUFFER_BIT,H.NEAREST):Ln?H.copyTexSubImage3D(Ye,wt,Me,Be,qe+an,ae,he,Wt,te):H.copyTexSubImage2D(Ye,wt,Me,Be,ae,he,Wt,te);_t.bindFramebuffer(H.READ_FRAMEBUFFER,null),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ln?D.isDataTexture||D.isData3DTexture?H.texSubImage3D(Ye,wt,Me,Be,qe,Wt,te,Zt,be,ee,Ie.data):K.isCompressedArrayTexture?H.compressedTexSubImage3D(Ye,wt,Me,Be,qe,Wt,te,Zt,be,Ie.data):H.texSubImage3D(Ye,wt,Me,Be,qe,Wt,te,Zt,be,ee,Ie):D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,wt,Me,Be,Wt,te,be,ee,Ie.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,wt,Me,Be,Ie.width,Ie.height,be,Ie.data):H.texSubImage2D(H.TEXTURE_2D,wt,Me,Be,Wt,te,be,ee,Ie);H.pixelStorei(H.UNPACK_ROW_LENGTH,Le),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,qi),H.pixelStorei(H.UNPACK_SKIP_ROWS,_n),H.pixelStorei(H.UNPACK_SKIP_IMAGES,rr),wt===0&&K.generateMipmaps&&H.generateMipmap(Ye),_t.unbindTexture()},this.initRenderTarget=function(D){Dt.get(D).__webglFramebuffer===void 0&&Ft.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ft.setTextureCube(D,0):D.isData3DTexture?Ft.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ft.setTexture2DArray(D,0):Ft.setTexture2D(D,0),_t.unbindTexture()},this.resetState=function(){z=0,N=0,V=null,_t.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),n.unpackColorSpace=Pe._getUnpackColorSpace()}}const $o=new j;function pi(s,t,n,r,o,c){const f=2*Math.PI*o/4,h=Math.max(c-2*o,0),m=Math.PI/4;$o.copy(t),$o[r]=0,$o.normalize();const p=.5*f/(f+h),g=1-$o.angleTo(s)/m;return Math.sign($o[n])===1?g*p:h/(f+h)+p+p*(1-g)}class Ml extends Hr{constructor(t=1,n=1,r=1,o=2,c=.1){const f=o*2+1;if(c=Math.min(t/2,n/2,r/2,c),super(1,1,1,f,f,f),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:r,segments:o,radius:c},f===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const m=new j,p=new j,g=new j(t,n,r).divideScalar(2).subScalar(c),v=this.attributes.position.array,x=this.attributes.normal.array,y=this.attributes.uv.array,E=v.length/6,b=new j,S=.5/f;for(let _=0,L=0;_<v.length;_+=3,L+=2)switch(m.fromArray(v,_),p.copy(m),p.x-=Math.sign(p.x)*S,p.y-=Math.sign(p.y)*S,p.z-=Math.sign(p.z)*S,p.normalize(),v[_+0]=g.x*Math.sign(m.x)+p.x*c,v[_+1]=g.y*Math.sign(m.y)+p.y*c,v[_+2]=g.z*Math.sign(m.z)+p.z*c,x[_+0]=p.x,x[_+1]=p.y,x[_+2]=p.z,Math.floor(_/E)){case 0:b.set(1,0,0),y[L+0]=pi(b,p,"z","y",c,r),y[L+1]=1-pi(b,p,"y","z",c,n);break;case 1:b.set(-1,0,0),y[L+0]=1-pi(b,p,"z","y",c,r),y[L+1]=1-pi(b,p,"y","z",c,n);break;case 2:b.set(0,1,0),y[L+0]=1-pi(b,p,"x","z",c,t),y[L+1]=pi(b,p,"z","x",c,r);break;case 3:b.set(0,-1,0),y[L+0]=1-pi(b,p,"x","z",c,t),y[L+1]=1-pi(b,p,"z","x",c,r);break;case 4:b.set(0,0,1),y[L+0]=1-pi(b,p,"x","y",c,t),y[L+1]=1-pi(b,p,"y","x",c,n);break;case 5:b.set(0,0,-1),y[L+0]=pi(b,p,"x","y",c,t),y[L+1]=1-pi(b,p,"y","x",c,n);break}}static fromJSON(t){return new Ml(t.width,t.height,t.depth,t.segments,t.radius)}}function z_(s,t=!1){const n=s[0].index!==null,r=new Set(Object.keys(s[0].attributes)),o=new Set(Object.keys(s[0].morphAttributes)),c={},f={},h=s[0].morphTargetsRelative,m=new yi;let p=0;for(let g=0;g<s.length;++g){const v=s[g];let x=0;if(n!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const y in v.attributes){if(!r.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;c[y]===void 0&&(c[y]=[]),c[y].push(v.attributes[y]),x++}if(x!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(h!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const y in v.morphAttributes){if(!o.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;f[y]===void 0&&(f[y]=[]),f[y].push(v.morphAttributes[y])}if(t){let y;if(n)y=v.index.count;else if(v.attributes.position!==void 0)y=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;m.addGroup(p,y,g),p+=y}}if(n){let g=0;const v=[];for(let x=0;x<s.length;++x){const y=s[x].index;for(let E=0;E<y.count;++E)v.push(y.getX(E)+g);g+=s[x].attributes.position.count}m.setIndex(v)}for(const g in c){const v=B_(c[g]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;m.setAttribute(g,v)}for(const g in f){const v=f[g][0].length;if(v===0)break;m.morphAttributes=m.morphAttributes||{},m.morphAttributes[g]=[];for(let x=0;x<v;++x){const y=[];for(let b=0;b<f[g].length;++b)y.push(f[g][b][x]);const E=B_(y);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;m.morphAttributes[g].push(E)}}return m}function B_(s){let t,n,r,o=-1,c=0;for(let p=0;p<s.length;++p){const g=s[p];if(t===void 0&&(t=g.array.constructor),t!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=g.itemSize),n!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=g.normalized),r!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=g.gpuType),o!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=g.count*n}const f=new t(c),h=new xi(f,n,r);let m=0;for(let p=0;p<s.length;++p){const g=s[p];if(g.isInterleavedBufferAttribute){const v=m/n;for(let x=0,y=g.count;x<y;x++)for(let E=0;E<n;E++){const b=g.getComponent(x,E);h.setComponent(x+v,E,b)}}else f.set(g.array,m);m+=g.count*n}return o!==void 0&&(h.gpuType=o),h}function ki(s,t){const n=document.createElement("canvas");return n.width=s,n.height=t,n.getContext("2d")}function Sa(s){const t=new TE(s.canvas);return t.colorSpace=Cn,t.anisotropy=4,t}function Zw(){let s=1943;return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function Kw(s,t,n,r,o,c,f){s.fillStyle=f,s.beginPath(),s.roundRect(t,n,r,o,c),s.fill()}function Qw(s=!1){const t=ki(1440,810),n=Zw(),r=t.createLinearGradient(0,0,0,790);r.addColorStop(0,"#101d30"),r.addColorStop(.34,"#475e79"),r.addColorStop(.6,"#acc3cf"),r.addColorStop(.88,"#dce4de"),t.fillStyle=r,t.fillRect(0,0,1440,810),t.translate(s?-1440:0,0);const o=t.createRadialGradient(940,280,5,940,280,475);o.addColorStop(0,"#fffce079"),o.addColorStop(1,"#ffeec500"),t.fillStyle=o,t.fillRect(0,0,2880,790),t.fillStyle="#fff9e8",t.beginPath(),t.arc(940,272,48,0,Math.PI*2),t.fill();const c=["#8296a6","#647e95","#445f75","#30455e","#20344e","#152739","#0a1727","#08101a"];return c.forEach((f,h)=>{t.beginPath(),t.moveTo(0,820);let m=0;for(let g=0;g<=2880;g+=2){m=.81*m+(n()-.5)*4;const v=427+45*h+80*Math.sin(.005*g+h*1.88)+50*Math.cos(g*.009+h*.87)+17*Math.sin(.022*g+.8*h)+8*Math.cos(g*.055+h*.33)+m;t.lineTo(g,v)}t.lineTo(2880,820),t.closePath();const p=t.createLinearGradient(0,355+h*50,0,592+h*38);p.addColorStop(0,f),p.addColorStop(1,h>5?"#040c14":c[Math.max(0,h-1)]),t.fillStyle=p,t.fill()}),Sa(t)}function Jw(){const s=ki(800,900);s.fillStyle="#16151d",s.fillRect(0,0,800,900);for(let t=0;t<900;t+=5){s.fillStyle="#f4edff0b",s.fillRect(0,t,800,1.3);for(let n=t%2*2;n<800;n+=6)s.fillRect(n,t,2,2.8)}return s.setLineDash([4,3]),s.lineWidth=2,s.strokeStyle="#57515e",s.beginPath(),s.roundRect(9,9,782,882,28),s.stroke(),s.font="italic 800 23px Arial",s.textAlign="right",s.fillStyle="#dfdfec",s.fillText("WRAITH",748,842),s.fillRect(654,847,94,2.4),Sa(s)}function $w(){const s=ki(1200,125),t=s.createLinearGradient(0,0,0,125);t.addColorStop(0,"#141219"),t.addColorStop(.34,"#454550"),t.addColorStop(1,"#191a22"),s.fillStyle=t,s.fillRect(0,0,1200,125),s.fillStyle="#0b0c12";for(let n=0;n<20;n++)for(let r=0;r<189;r++)s.beginPath(),s.arc(6.4*r+3.2*(n%2),n*6.3,2.3,0,Math.PI*2),s.fill();return Sa(s)}function tR(s,t,n,r){const o=s+r*4,c=t+r*4,f=ki(Math.ceil(o*13),Math.ceil(c*13));return f.filter="blur("+r*10+"px)",f.scale(13,13),Kw(f,2*r,2*r,s,t,n,"#090718"),{map:Sa(f),width:o,height:c}}const ga=Math.PI,ol=(...s)=>new j(...s);function va(s,t=36,n=1316122){return new op({color:s,shininess:t,specular:n})}function Xi(s,t,n,r=0,o=0,c=0,f=!0){const h=new Ci(t,n);return h.position.set(r,o,c),h.castShadow=f,h.receiveShadow=f,s.add(h),h}function Xs(s,t,n,r,o=0){const c=new Fs;return c.position.set(t,n,r),c.rotation.y=o,s.add(c),c}function on(s,t,n,r,o,c,f,h,m){return Xi(s,new Ml(n,r,o,2,c),t,f,h,m)}function Fi(s,t,n,r,o,c,f){return Xi(s,new bp(n,n,r,40),t,o,c,f)}function pd(s,t,n,r){const o=new wp(n.map(c=>ol(...c)));return Xi(s,new Cp(o,n.length*9,r,8,!1),t)}function au(s,t,n,r,o,c){const f=ol(...n),h=ol(...r),m=h.clone().sub(f),p=on(s,t,o,c,m.length(),.38,...f.lerp(h,.5).toArray());return p.quaternion.setFromUnitVectors(ol(0,0,1),m.normalize()),p}function Pr(s,t,n,r,o,c,f,h=!1){const m=Xi(s,new $s(n,r),t,o,c,f,!1);return h&&(m.rotation.x=-ga/2),m}function Bi(s,t,n,r,o,c,f,h,m=.5){const{map:p,width:g,height:v}=tR(o,c,m,f),x=new ai({map:p,transparent:!0,depthWrite:!1,opacity:h}),y=Pr(s,x,g,v,t,n,r,!0);return y.renderOrder=1,y}function eR(s,t,n,r,o,c,f,h){const m=ki(512,80);return m.fillStyle=h,m.font="bold 66px Arial",m.textAlign="center",m.fillText(t,256,66),Pr(s,new ai({transparent:!0,map:Sa(m)}),n,r,o,c,f)}function nR(s,t,n,r){const o=Xs(s,-9,0,14.5);o.name="Wraith W75",o.scale.set(1.25,1.1,1.25),Bi(o,0,.046,0,34,14,1.25,.68,1),Bi(o,0,.056,0,33,13,.45,.81,1),on(o,t,34.4,1.4,14.1,.42,0,.78,0),on(o,t,34,.47,13.7,.22,0,1.49,0);const c=new ai({color:"#409cff"});on(o,c,30.58,.21,12.92,.1,-1.32,1.73,0),on(o,c,1.88,.2,5.8,.09,15.55,1.73,-.89),on(o,c,5.83,.2,1.85,.08,13,1.73,5.36);const f=38.23,h=['" 1 2 3 4 5 6 7 8 9 0 * - Backspace:2',"Tab:1.5 Q W E R T Y U I O P Ğ Ü ,:1.5","Caps:1.75 A S D F G H J K L Ş İ Enter:2.25","Shift:2.25 Z X C V B N M Ö Ç . Shift:1.75","Ctrl:1.25 Win:1.25 Alt:1.25 _:6.25 Alt Fn Ctrl"],m=ki(2048,840);m.scale(2048/34.4,840/14.1),m.translate(17.2,7.05),m.textAlign="left",m.textBaseline="middle";const p=[],g=[],v=(P,z,N,V)=>{const U=new Ml(N,1.07,1.82,2,.16),T=U.getAttribute("position");for(let Y=0;Y<T.count;Y++){const et=T.getY(Y)+.54;T.setX(Y,T.getX(Y)*(1-.2*et/N)),T.setZ(Y,T.getZ(Y)*(1-.14*et))}U.computeVertexNormals(),U.translate(P,2.57,z),p.push(U),g.push(new Hr(N-.13,.36,1.64).toNonIndexed().translate(P,1.98,z)),m.fillStyle="#383e4b",m.font="500 "+(V.length>1?.354:.478)+"px Arial",V!=="_"&&m.fillText(V,P-N*.5+.29,z-.29);const B="1234567890*-".indexOf(V);B>=0&&(m.font="500 .321px Arial",m.fillText(["!","'","^","+","%","&","/","(",")","=","?","_"][B],P+.19,z+.17))},x=P=>(P-399)*34.4/650,y=P=>(P-400)*14.1/270,E=(P,z,N,V=1)=>v(x(P),y(z),f*V*34.4/650-.173,N);E(104,298,"Esc");for(let P=0;P<12;P++)E(163+Math.floor(P/4)*162+P%4*38.3,298,"F"+(P+1));E(638,298,"Del"),h.forEach((P,z)=>{let N=85.4;for(const V of P.split(" ")){const[U,T]=V.split(":"),B=Number(T??1);E(N+f*B/2,[344,383,421,459,498][z],U,B),N+=f*B}}),["Home","PgUp","PgDn"].forEach((P,z)=>E(693,343+z*38.2,P)),E(645,463,"↑"),E(607,502,"←"),E(645,502,"↓"),E(683,502,"→"),on(o,t,2.51,.51,2.01,.08,x(694),1.99,y(459));const b=ki(320,120);b.font="700 63px Arial",b.fillStyle="#dedfe5",b.fillText("WRAITH",10,74),b.fillRect(10,90,286,6),Pr(o,new ai({map:Sa(b),transparent:!0}),1.79,.73,x(694),2.252,y(459),!0);const S=z_(p),_=S.getAttribute("position"),L=new Float32Array(_.count*3);for(let P=0;P<_.count;P++){const z=rx.smoothstep(_.getY(P),2.07,3.04);L[P*3]=.16+.84*z,L[P*3+1]=.27+.73*z,L[P*3+2]=.48+.52*z}S.setAttribute("color",new xi(L,3));const C=va("#fafaff");C.vertexColors=!0,Xi(o,S,C);const w=new ai({color:"#9fdcff"});Xi(o,z_(g),w),p.concat(g).forEach(P=>P.dispose()),Pr(o,new ai({map:Sa(m),transparent:!0,depthWrite:!1}),34.4,14.1,0,3.12,0,!0),Fi(o,t,1.055,1.24,15.55,2.43,-5.42),Fi(o,r,1.012,.06,15.55,3.064,-5.42),Fi(o,t,.964,.05,15.55,3.1,-5.42);for(let P=0;P<40;P++){const z=P*Math.PI/20;on(o,r,.036,.88,.038,.01,15.55+1.054*Math.sin(z),2.55,-5.42+1.054*Math.cos(z))}return{led:c,side:w}}function iR(s,t,n,r){const o=Xs(s,36.6,.44,10);o.name="ATK A9 Ultra",Bi(o,-.45,.025,-.25,6.3,11.55,.89,.84,3);const c=[[-6.26,0,.66],[-6.08,1.02,1.45],[-5.56,2.13,1.84],[-4.63,2.9,2.22],[-3.48,3.13,2.65],[-1.6,3.12,3.21],[-.5,3.03,3.56],[.75,3.08,3.88],[2.2,3.15,3.94],[3.6,3.05,3.6],[4.85,2.51,2.78],[5.92,1.43,1.68],[6.28,0,.66]],f=new wp(c.map(([_,L,C])=>ol(L,C,_))),h=(_,L)=>{const C=f.getPoint(_),w=Math.cos(L),P=Math.sin(L),z=C.x*Math.sign(P)*Math.pow(Math.abs(P),.79),N=w>0?.66+(C.y-.66)*Math.pow(w,.69):.66+.54*w;return[z,.66+(N-.66)*Math.min(1,24*_,24*(1-_)),C.z]},m=new yi,p=[],g=[];for(let _=0;_<=96;_++)for(let L=0;L<=64;L++){p.push(...h(_/96,L*Math.PI/32));const C=_*65+L;L<64&&_<96&&g.push(C,C+65,C+1,C+1,C+65,C+66)}m.setAttribute("position",new zn(p,3)),m.setIndex(g),m.computeVertexNormals(),Xi(o,m,n);const v=(_,L)=>{const[C,w,P]=h(_,L);return[C,w+.015,P]};pd(o,t,Array.from({length:26},(_,L)=>v(.03+L*.016,0)),.028),pd(o,t,Array.from({length:33},(_,L)=>v(.43,1.053*(L-16)/16)),.029);for(const _ of[-1,1])pd(o,t,Array.from({length:23},(L,C)=>v(.243+C*.0085,_*(1.05+.12*Math.pow((22-C)/22,4)))),.028);const x=Xs(o,0,2.55,-4.07);x.rotation.x=-.38,on(x,t,1.03,.28,1.98,.137,0,-.18,0),Fi(x,t,.927,.77,0,-.57,0).rotation.z=ga/2;const y=va("#34343b",51);for(let _=-7;_<=7;_++){const L=_*.089;on(x,y,.755,.054,.041,.017,0,-.57+.931*Math.cos(L),.931*Math.sin(L)).rotation.x=L}on(x,r,.35,.06,.105,.027,0,-.025,-1.53);for(let _=0;_<2;_++)on(o,t,.22,.41,1.63,.102,-3.11-_*.022,1.52,-1.31+_*1.91);const E=ki(240,260);E.fillStyle="#94969e5c",E.fill(new Path2D("M20 150 L147 0 L101 170 L73 145 Z M129 102 L183 107 L226 89 L106 253 Z"));const b=new $s(1,1,20,20),S=b.getAttribute("position");for(let _=0;_<S.count;_++){const L=.705-.105*S.getY(_),C=S.getX(_)*1.57,w=Math.asin(Math.sign(C)*Math.pow(Math.abs(C)/f.getPoint(L).x,1/.79)),[,P,z]=h(L,w);S.setXYZ(_,C,P+.022,z)}return Xi(o,b,new ai({map:Sa(E),transparent:!0,depthWrite:!1})),o}function aR(){const s=new Fs,t=va("#171821",52),n=va("#303340",36),r=va("#fafafa",44),o=va("#11131b",60),c=va("#a2a6b4",72,5920868),f=va("#f6f4f0",62);on(s,n,117.5,1.15,55,.3,0,-2.88,0);const h=va("#edeae8",49,460555),m=ki(1220,600),p=m.createLinearGradient(0,115,1120,580);p.addColorStop(0,"#cecdd6"),p.addColorStop(.42,"#efedf4"),p.addColorStop(.92,"#ffffff"),m.fillStyle=p,m.fillRect(0,0,1220,600);const g=new Ml(122,2.58,60,3,.4),v=g.getAttribute("position"),x=g.getAttribute("uv");for(let B=0;B<v.count;B++)x.setXY(B,v.getX(B)/122+.5,.5-v.getZ(B)/60);h.map=Sa(m),Xi(s,g,h,0,-1.29,0),Bi(s,-27,.015,-12,27,6,6,.18,2),Bi(s,-38,.021,-5,18,8,5,.12,3),Bi(s,1,.012,-17,52,8,4,.23,3),Bi(s,-10,.015,14,43,17.6,3,.24,2);const y=Xs(s,-23,0,-27);Fi(y,t,5.85,1.54,0,.8,0),Fi(y,n,4.5,.52,0,1.66,0),Fi(y,t,1.94,27,0,14.55,0),Bi(s,-23,.039,-26,12,7,1.58,.7,3),au(s,t,[-23,18,-27],[-36,21,-29],3.5,4),au(s,t,[-36,21,-29],[-56,25,-12],3.2,4.3),au(s,t,[-23,24,-27],[-13,25,-31],3,4),au(s,t,[-13,25,-31],[2,27,-24.6],3,4);const E=new ai({transparent:!0,depthWrite:!1,opacity:0});let b;function S(B,Y,et,ht,st,I){const X=Xs(s,B,Y,et,st);X.rotation.order="YXZ",X.rotation.x=-.074;const Z=ht*9/16,ot=I?1.6:1.35;on(X,o,ht*.76,Z*.8,2.4,1.13,0,0,-1.65),on(X,n,12,12,1.8,.8,0,0,-3.3),on(X,o,ht+1.35,Z+.67+ot,1.57,.32,0,(.67-ot)*.5,-.58),on(X,I?f:t,ht+1.32,ot,.54,.14,0,-(Z+ot)/2,.06),eR(X,I?"GAMEBOOSTER":"✦",I?5.8:2.8,.64,0,-(Z+ot)/2,.34,I?"#484957":"#e3e5f0"),on(X,new ai({color:"#9ed6ff"}),.32,.084,.06,.025,ht/2-1.29,-Z/2-ot*.6,.35);const Rt=new ai({color:16777215});return Pr(X,Rt,ht,Z,0,0,.24),I||(b=Pr(X,E,ht,Z,0,0,.265),b.renderOrder=3,b.visible=!1),Rt}const _=S(-52.75,25.8,-7,53.5,.545,!0),L=S(2.9,27,-21.65,58.6,-.049,!1);_.color.set(1052949),L.map=Qw(!0);const C=Xs(s,6.75,0,-21.25);Bi(s,6.75,.05,-21.25,33.1,6.1,1.13,.82,1.3),on(C,f,34.4,5.35,6.7,.89,0,2.85,0),on(C,t,34.61,3.55,6.79,.72,0,2.89,0),Pr(C,new op({map:$w()}),33.05,3.05,0,2.93,3.4),Fi(C,c,2.04,.38,0,5.52,0),Fi(C,f,1.6,.52,0,5.8,0),Fi(C,c,1.24,.08,0,6.06,0),on(C,new ai({color:"#c2ecfe"}),.43,.13,.08,.036,.15,2.74,3.46);const w=new Mx,P=20,z=22.5,N=1.64;w.moveTo(-P+N,z),w.lineTo(P-N,z),w.absarc(P-N,z-N,N,ga/2,0,!0),w.lineTo(P,-z+N),w.absarc(P-N,-z+N,N,0,-ga/2,!0),w.lineTo(-P+N,-z),w.absarc(-P+N,-z+N,N,-ga/2,-ga,!0),w.lineTo(-P,z-N),w.absarc(-P+N,z-N,N,ga,ga/2,!0);const V=new Rp(w,{depth:.29,bevelSize:.064,bevelThickness:.06,bevelSegments:2}),U=V.getAttribute("uv");for(let B=0;B<U.count;B++)U.setXY(B,U.getX(B)/40+.5,U.getY(B)/45+.5);Xi(s,V,new op({map:Jw(),specular:328967}),36.6,.08,5.21).rotation.x=-ga/2,Bi(s,36.6,.032,5.21,40.34,45.34,.29,.68,1.6),iR(s,t,r,c);const T=nR(s,t,r,n);return{world:s,board:T,left:_,main:L,overlayMat:E,windowPlane:b}}const rR=({size:s=18,className:t=""})=>q.jsx("svg",{width:s,height:s,viewBox:"0 0 24 24",fill:"currentColor",className:t,"aria-hidden":"true",children:q.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})}),sR=({size:s=18,className:t=""})=>q.jsx("svg",{width:s,height:s,viewBox:"0 0 24 24",fill:"currentColor",className:t,"aria-hidden":"true",children:q.jsx("path",{d:"M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42l10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15l4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"})}),mi={name:"Arda Karataş",email:"ardakaratasmail@gmail.com",domain:"ardakaratas.com.tr",url:"https://ardakaratas.com.tr",bio:{tr:"Sade, hızlı ve kontrolü kullanıcıda bırakan açık kaynak yazılımlar geliştiriyorum.",en:"Building fast, minimal open-source software that keeps you in control."}},oR={tr:{overview:"Genel Bakış",projects:"Projeler",featuredWork:"Öne çıkan projeler",copyEmail:"E-posta kopyala",copiedEmailToast:"E-posta adresi kopyalandı!",copiedLinkToast:"Bağlantı kopyalandı",sendMail:"E-posta gönder",copyLink:"Linki Kopyala",quickActions:"Hızlı Komutlar",commandNavigation:"Gezinme",commandPreferences:"Tercihler",commandSocials:"Sosyal Medya",switchToLight:"Açık Temaya Geç",switchToDark:"Koyu Temaya Geç",switchLanguage:"İngilizce Diline Geç",lightModeLabel:"Açık tema",darkModeLabel:"Koyu tema",closeLabel:"Kapat",clearLabel:"Temizle",commandNavigateHint:"gezin",commandSelectHint:"seç",commandCloseHint:"kapat",commandResultsLabel:"sonuç",commandPlaceholder:"Proje, sosyal medya veya komut ara...",noResults:"Aramanızla eşleşen sonuç bulunamadı.",categoryAll:"Tümü",categoryDesktop:"Masaüstü",categoryWebMobile:"Web & Mobil"},en:{overview:"Overview",projects:"Projects",featuredWork:"Selected Work",copyEmail:"Copy Email",copiedEmailToast:"Email address copied to clipboard!",copiedLinkToast:"Link copied",sendMail:"Send Email",copyLink:"Copy Link",quickActions:"Quick Actions",commandNavigation:"Navigation",commandPreferences:"Preferences",commandSocials:"Socials",switchToLight:"Switch to Light Mode",switchToDark:"Switch to Dark Mode",switchLanguage:"Switch to Turkish",lightModeLabel:"Light mode",darkModeLabel:"Dark mode",closeLabel:"Close",clearLabel:"Clear",commandNavigateHint:"navigate",commandSelectHint:"select",commandCloseHint:"close",commandResultsLabel:"results",commandPlaceholder:"Search projects, links, or commands...",noResults:"No matching results found.",categoryAll:"All",categoryDesktop:"Desktop",categoryWebMobile:"Web & Mobile"}},md=[{platform:"GitHub",handle:"@ardakrt",url:"https://github.com/ardakrt",icon:bM},{platform:"X",handle:"@ardkaratas",url:"https://x.com/ardkaratas",icon:rR},{platform:"LinkedIn",handle:"arda-karatas",url:"https://www.linkedin.com/in/arda-karata%C5%9F-974782258/",icon:LM},{platform:"Telegram",handle:"@ardakrt",url:"https://t.me/ardakrt",icon:sR},{platform:"Instagram",handle:"@ardkaratas",url:"https://www.instagram.com/ardkaratas/",icon:wM}],Lr=[{id:"linkten",icon:"/test/projects/linkten.svg",preview:"/test/projects/linkten.png",previewSize:[1960,1076],name:"Linkten",tagline:{tr:"Video, ses ve fotoğraf indirme",en:"Video, Audio & Photo Downloader"},description:{tr:"Video, müzik ve fotoğrafları tek bağlantıyla indir. Formatı seç, dilersen videonun sadece bir bölümünü kaydet.",en:"Download videos, music and photos from a link. Pick a format and save just the part you want."},status:{tr:"Yayında",en:"Live"},category:"web-mobile",tags:["Web","MP4","MP3","FLAC"],url:"https://linkten.app",featured:!0},{id:"authly",icon:"/test/projects/authly-icon.png",preview:"/test/projects/authly.png",previewSize:[1280,860],repo:"ardakrt/Authly-Rust",name:"Authly",tagline:{tr:"Çevrimdışı iki adımlı doğrulama",en:"Offline Desktop 2FA Authenticator"},description:{tr:"İki adımlı doğrulama kodlarını bilgisayarında üret. İnternet bağlantısı veya bulut hesabı gerekmez.",en:"Generate two-factor authentication codes on your computer, even offline. No cloud account required."},status:{tr:"Aktif · MIT",en:"Active · MIT"},category:"desktop",tags:["Tauri","Rust","TOTP","MIT"],url:"https://github.com/ardakrt/Authly-Rust",featured:!0},{id:"strmly",icon:"/test/projects/strmly-icon.png",preview:"/test/projects/strmly-movies.png",previewSize:[1440,960],repo:"ardakrt/strmly-player",name:"Strmly Player",tagline:{tr:"Masaüstü IPTV oynatıcı",en:"Cinematic Desktop IPTV Player"},description:{tr:"Canlı TV, film ve dizilerini tek bir kütüphanede topla. Kendi IPTV listeni ekle, kaldığın yerden izle.",en:"Keep live TV, movies and series in one library. Import your IPTV playlist and pick up where you left off."},status:{tr:"Aktif · MIT",en:"Active · MIT"},category:"desktop",tags:["Electron","M3U","Xtream","MIT"],url:"https://github.com/ardakrt/strmly-player",featured:!0},{id:"fiyatver",icon:"/test/projects/fiyatver.svg",name:"FiyatVer",repo:"ardakrt/fiyatver",preview:"/test/projects/fiyatver.png",previewSize:[1440,900],tagline:{tr:"Sıfır araç fiyat takibi",en:"New car price tracker"},description:{tr:"Türkiye’deki sıfır araç fiyatlarını ve kampanyaları takip et. Modellerin fiyat geçmişini ve maliyetlerini karşılaştır.",en:"Track new car prices and offers in Türkiye. Compare the price history and ownership costs of different models."},status:{tr:"Açık kaynak",en:"Open source"},category:"web-mobile",tags:["Next.js","TypeScript","Python"],url:"https://github.com/ardakrt/fiyatver"}],gi=rx.clamp,I_=-.245,F_=.465;function lR(s,t){const n=new Yw({canvas:s,antialias:!0,alpha:!0,powerPreference:"low-power"});n.shadowMap.enabled=!0,n.shadowMap.type=j_,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;const r=new yE,o=new Lp(-85,85,47,-47,.1,620),{world:c,left:f,main:h,board:m,windowPlane:p,overlayMat:g}=aR();r.add(c);const v=new lb(15396863,7696006,1.35),x=new od(16774635,1.95);x.position.set(52,115,67),x.castShadow=!0,Object.assign(x.shadow.camera,{left:-112,right:112,top:94,bottom:-94,near:.2,far:300}),x.shadow.camera.updateProjectionMatrix(),x.shadow.mapSize.set(1536,1536),x.shadow.bias=-25e-5,x.shadow.normalBias=.055,x.shadow.intensity=.69;const y=new od(12177151,1.2);y.position.set(-70,52,-84);const E=new od(15723263,.52);E.position.set(-37,16,58);const b=new sd(7383039,495,88,1.62);b.position.set(-14,19,-21);const S=new sd(7383039,185,65,1.6);S.position.set(9,15,-10);const _=new sd(4824319,31,20,1.5);_.position.set(-9,4,20),r.add(v,x,y,E,b,S,_);const L=new Map;let C=!1,w=!0,P=matchMedia("(prefers-reduced-motion: reduce)").matches,z=I_,N=F_,V=z,U=N,T=0,B=0,Y=0,et=0,ht=-1,st=!P,I=0,X=0,Z="";const ot=document.createElement("video");ot.loop=!0,ot.defaultMuted=!0,ot.muted=!0,ot.playsInline=!0,ot.preload="auto",ot.src="/test/linkten-demo.mp4";const Rt=new bE(ot);Rt.colorSpace=Cn;const F=ki(42,24),tt=new Ue("#71a7ff"),Et=tt.clone();let Nt=.4,Vt=.4,at=-1e3,pt=-1;function Ht(lt){F.drawImage(lt,0,0,42,24);const Pt=F.getImageData(0,0,42,24).data;let k=0,yt=0,Ut=0,It=0,Tt=0;for(let fe=0;fe<Pt.length;fe+=4){const ge=Math.max(Pt[fe],Pt[fe+1],Pt[fe+2]),Sn=Math.min(Pt[fe],Pt[fe+1],Pt[fe+2]),Mn=1+(ge-Sn)*.15;k+=Pt[fe]*Mn,yt+=Pt[fe+1]*Mn,Ut+=Pt[fe+2]*Mn,Tt+=Mn,It+=.24*Pt[fe]+.66*Pt[fe+1]+.1*Pt[fe+2]}k/=Tt,yt/=Tt,Ut/=Tt;const gt=Math.max(1,k,yt,Ut),kt=gt-Math.min(k,yt,Ut),oe=fe=>gi(1-(gt-fe)/gt*2.05,.22,1);Et.setRGB(oe(k),oe(yt),oe(Ut),Cn),kt<7&&Et.lerp(new Ue("#70a7f6"),.63),Vt=gi(It/(1008*105),.12,1)}new o_().load("/test/desk-wallpaper.png",lt=>{if(C){lt.dispose();return}lt.colorSpace=Cn,lt.anisotropy=4,f.map=lt,f.color.set(16777215),f.needsUpdate=!0,A()});function Gt(){w&&!C&&!document.hidden&&t.project==="linkten"&&!t.paused?ot.paused&&ot.play().catch(()=>{}):ot.pause()}function jt(){C||ot.readyState<2||((!L.has("linkten")||L.get("linkten")!==Rt)&&(L.set("linkten",Rt),O()),t.project==="linkten"&&A())}ot.addEventListener("loadeddata",jt),ot.addEventListener("seeked",jt),ot.addEventListener("timeupdate",jt);const pe=()=>{C||(ot.paused||jt(),ot.requestVideoFrameCallback(pe))};typeof ot.requestVideoFrameCallback=="function"&&ot.requestVideoFrameCallback(pe),ot.load();let Se=null,H=!1;const At=[[-61,-3.5,30],[-61,-3.5,-30],[61,-3.5,30],[61,-3.5,-30],[-78,43,7],[-28,43,-23],[33,45,-22],[-28,45,-25],[-78,9,7],[33,9,-20]].map(([lt,Pt,k])=>new j(lt,Pt,k)),Mt=new j;let xt=1,_t=1;const zt=new Xt,Dt=new Xt;function Ft(lt,Pt=0,k=0){const yt=gi(_t/lt,.2857142857142857,1);if(Math.abs(yt-_t)<1e-7)return!1;Y>0&&(V=z+=.37*Y,st=!1);const Ut=_t-yt,It=1-yt;return Dt.set(gi(Dt.x+Pt*Ut,-It,It),gi(Dt.y+k*Ut,-It,It)),_t=yt,A(),!0}function ce(lt){if(lt.ctrlKey||lt.metaKey||lt.shiftKey||lt.altKey||!lt.cancelable||!lt.deltaY||Math.abs(lt.deltaX)>Math.abs(lt.deltaY))return;const Pt=s.getBoundingClientRect();if(!Pt.width||!Pt.height)return;const k=lt.deltaY*(lt.deltaMode===1?32:lt.deltaMode===2?Pt.height:1),yt=Math.exp(gi(-k*.00185,-.48,.48)),Ut=2*(lt.clientX-Pt.left)/Pt.width-1,It=1-2*(lt.clientY-Pt.top)/Pt.height;Ft(yt,Ut,It)&&lt.preventDefault()}function ue(){const lt=z+.37*Y;o.position.set(270*Math.sin(lt)*Math.cos(N),270*Math.sin(N),270*Math.cos(lt)*Math.cos(N)),o.lookAt(0,0,0),o.updateMatrixWorld();let Pt=1/0,k=-1/0,yt=1/0,Ut=-1/0;for(const oe of At)Mt.copy(oe).applyMatrix4(o.matrixWorldInverse),Pt=Math.min(Pt,Mt.x),k=Math.max(k,Mt.x),Ut=Math.max(Ut,Mt.y),yt=Math.min(yt,Mt.y);const It=I/X;let Tt=(yt+Ut)*.5,gt=(Pt+k)*.5,kt=Math.max((k-Pt)/It,Ut-yt,124/It)*.531;gt+=zt.x*kt*It,Tt+=zt.y*kt,kt*=xt,o.left=gt-kt*It,o.right=gt+kt*It,o.top=Tt+kt,o.bottom=Tt-kt,o.updateProjectionMatrix()}function O(){at=-1e3,pt=-1;const lt=L.get(t.project);lt&&lt!==g.map&&(g.map=lt,g.needsUpdate=!0,et=0),A()}function A(){!T&&w&&!C&&!document.hidden&&I>0&&X>0&&(T=requestAnimationFrame($))}function $(lt){var fe;if(T=0,C||!w||document.hidden||!I||!X)return;const Pt=Math.min(.06,(lt-B)/1e3);B=lt;const k=P?1:1-Math.exp(-12*Pt);z+=(V-z)*k,N+=(U-N)*k,xt+=(_t-xt)*k,zt.lerp(Dt,k);const yt=Math.abs(_t-xt)+zt.distanceTo(Dt)>1e-4;yt||(xt=_t,zt.copy(Dt)),ht<0&&(ht=lt);const Ut=gi((lt-ht)/1450,0,1);Y=st&&!P?1-Ut*Ut*(3-2*Ut):0,ue();const It=L.has(t.project)?1:0;et=P?It:gi(et+(It?1:-1)*Pt*3.35,0,1);const Tt=et*et*(3-2*et);g.opacity=Tt,p.visible=Tt>.002,p.scale.setScalar(.75+.25*Tt),p.position.y=-2.25*(1-Tt);const gt=t.dark;if(lt-at>120&&pt!==ot.currentTime||at<0){const ge=(fe=It?g.map:h.map)==null?void 0:fe.image;ge&&(ge!==ot||ot.readyState>=2)&&Ht(ge),at=lt,pt=ot.currentTime}const kt=P?1:1-Math.exp(-5*Pt);if(tt.lerp(Et,kt),Nt+=(Vt-Nt)*kt,s.parentElement){const ge=tt.getHexString();s.parentElement.style.setProperty("--glow","#"+ge),s.parentElement.style.setProperty("--power",String((gt?.32:.1)+Nt*(gt?.48:.19)))}b.color.copy(tt),S.color.copy(tt);const oe=.55+Nt*1.19;_.intensity=gt?2.5:1,b.intensity=(gt?875:188)*oe,S.intensity=(gt?250:54)*oe,m.led.color.set(gt?"#172536":"#192435"),m.side.color.set(gt?"#679cd9":"#51627a"),n.render(r,o),(!ot.paused&&typeof ot.requestVideoFrameCallback!="function"||Math.abs(tt.r-Et.r)+Math.abs(tt.g-Et.g)+Math.abs(tt.b-Et.b)>.006||Math.abs(Nt-Vt)>.003||yt||Y>0||et!==It||Math.abs(V-z)+Math.abs(U-N)>3e-4)&&A()}function dt(){if(I===s.clientWidth&&X===s.clientHeight){A();return}I=s.clientWidth,X=s.clientHeight,!(!I||!X)&&(n.setPixelRatio(Math.min(2.65,Math.max(2,window.devicePixelRatio),2200/I)),n.setSize(I,X,!1),A())}function Ct(){st=!1,_t=1,Dt.set(0,0),V=I_,U=F_,A()}function mt(lt){lt.button!==0||!lt.isPrimary||(Y>0&&(V=z+=.37*Y,st=!1),s.setPointerCapture(lt.pointerId),H=!1,Se={x:lt.clientX,y:lt.clientY,az:V,el:U,id:lt.pointerId})}function $t(lt){if(!Se||Se.id!==lt.pointerId)return;const Pt=lt.clientX-Se.x,k=lt.clientY-Se.y;Math.hypot(Pt,k)<4&&!H||(H=!0,V=gi(Se.az-Pt/I*2.55,-1.38,1.38),U=gi(Se.el+k/X*1.42,.075,1.27),A())}function Ot(){Se=null}function Kt(){Gt(),document.hidden||A()}const Qt=new ResizeObserver(dt);Qt.observe(s);const Lt=new IntersectionObserver(lt=>{w=lt[0].isIntersecting,Gt(),w&&A()});Lt.observe(s);const Bt=matchMedia("(prefers-reduced-motion: reduce)");function ie(){P=Bt.matches,st=!1,A()}Bt.addEventListener("change",ie),document.addEventListener("visibilitychange",Kt),s.addEventListener("wheel",ce,{passive:!1}),s.addEventListener("pointerdown",mt),s.addEventListener("pointermove",$t),s.addEventListener("pointerup",Ot),s.addEventListener("pointercancel",Ot),s.addEventListener("lostpointercapture",Ot);function Yt(lt){t=lt,Gt();const Pt=lt.dark;if(v.intensity=Pt?.83:1.55,x.intensity=Pt?1.35:2.02,x.color.set(Pt?"#dee5ff":"#fff4df"),y.intensity=Pt?.71:.78,E.intensity=Pt?.32:.54,lt.project&&lt.project!=="linkten"&&!L.has(lt.project)&&Z!==lt.project){const k=Lr.find(yt=>yt.id===lt.project);if(k){const yt=new o_().load(k.preview,()=>{if(C){yt.dispose();return}yt.colorSpace=Cn,yt.anisotropy=4,L.set(lt.project,yt),O()})}}Z=lt.project,O(),dt()}return Yt(t),{update:Yt,reset:Ct,zoom:Ft,rotate(lt,Pt){V=gi(V+lt,-1.38,1.38),U=gi(U+Pt,.075,1.27),A()},dispose(){C=!0,Qt.disconnect(),Lt.disconnect(),cancelAnimationFrame(T),ot.removeEventListener("loadeddata",jt),ot.removeEventListener("timeupdate",jt),ot.removeEventListener("seeked",jt),ot.pause(),ot.removeAttribute("src"),ot.load(),document.removeEventListener("visibilitychange",Kt),Bt.removeEventListener("change",ie),s.removeEventListener("wheel",ce),s.removeEventListener("pointerdown",mt),s.removeEventListener("pointermove",$t),s.removeEventListener("pointerup",Ot),s.removeEventListener("pointercancel",Ot),s.removeEventListener("lostpointercapture",Ot),c.traverse(lt=>{var Pt;lt instanceof Ci&&(lt.geometry.dispose(),(Pt=lt.material.map)==null||Pt.dispose(),lt.material.dispose())}),L.forEach(lt=>lt.dispose()),Rt.dispose(),x.shadow.dispose(),n.dispose()}}}function cR({theme:s,lang:t,project:n}){const[r,o]=de.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches),[c,f]=de.useState(!1),h=de.useRef(null),m=de.useRef(null),p=n||"linkten",g=t==="tr",v=g?"Çalışma masam":"My desk",x=g?"Tekerlekle veya +/− ile yakınlığı ayarla. Sürükleyerek döndür. Çift tıkla veya Home ile sıfırla.":"Scroll or press +/− to zoom. Drag to rotate. Double-click or press Home to reset.",y=r?g?"Kaydı oynat":"Play video":g?"Kaydı duraklat":"Pause video";de.useLayoutEffect(()=>{if(h.current){try{m.current=lR(h.current,{dark:s==="dark",project:p,paused:r})}catch(b){console.warn("WebGL",b),f(!0)}return()=>{var b;(b=m.current)==null||b.dispose(),m.current=null}}},[]),de.useLayoutEffect(()=>{var b;(b=m.current)==null||b.update({dark:s==="dark",project:p,paused:r})},[s,p,r]),de.useEffect(()=>{const b=matchMedia("(prefers-reduced-motion: reduce)"),S=()=>{b.matches&&o(!0)};return b.addEventListener("change",S),()=>b.removeEventListener("change",S)},[]);const E=b=>{var _,L,C;if(b.ctrlKey||b.metaKey||b.altKey)return;(b.key==="+"||b.key==="="||b.key==="-")&&(b.preventDefault(),(_=m.current)==null||_.zoom(b.key==="-"?1/1.2:1.2));const S={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.11],ArrowDown:[0,-.11]};S[b.key]&&(b.preventDefault(),(L=m.current)==null||L.rotate(...S[b.key])),b.key==="Home"&&(b.preventDefault(),(C=m.current)==null||C.reset())};return q.jsxs(q.Fragment,{children:[q.jsx("div",{className:"desk-inline",children:c?q.jsx("img",{alt:v,src:s==="dark"?"/test/desk-dark.png":"/test/desk-light.png"}):q.jsx("canvas",{ref:h,role:"img","aria-label":v+". "+x,title:x,tabIndex:0,onKeyDown:E,onDoubleClick:()=>{var b;return(b=m.current)==null?void 0:b.reset()}})}),!c&&p==="linkten"&&q.jsx("div",{className:"desk-play",children:q.jsx("button",{type:"button","aria-label":y,title:y,onClick:()=>o(b=>!b),children:r?q.jsx(IM,{size:14}):q.jsx(zM,{size:14})})})]})}const uR=()=>q.jsxs("svg",{viewBox:"0 0 60 36",fill:"currentColor","aria-hidden":"true",className:"monogram",children:[q.jsx("path",{d:"M0 34 17.7 2h7.6l10.9 32h-8.4l-2.2-6.9H12.9L9.3 34zm16.3-13.4h7.3L21 12.3z",fillRule:"evenodd"}),q.jsx("path",{d:"m28.9 2 7.8 0 2.4 11.5L50.2 2H60L43.1 18.3 58.9 34H48.5L37 22z"})]}),vu=s=>"#projeler/"+s;function Nx({project:s,lang:t}){const[n,r]=de.useState(!1),o=de.useRef(null);return de.useEffect(()=>{if(!n)return;const c=o.current,f=document.body.style.overflow;return c.showModal(),document.body.style.overflow="hidden",()=>{c.close(),document.body.style.overflow=f}},[n]),q.jsxs(q.Fragment,{children:[q.jsx("button",{className:"showcase",type:"button",onClick:()=>r(!0),"aria-label":t==="tr"?s.name+" önizlemesini büyüt":"Enlarge "+s.name+" preview",children:q.jsxs("span",{className:"screen",children:[q.jsx("img",{src:s.preview,width:s.previewSize[0],height:s.previewSize[1],alt:s.tagline[t]}),q.jsx("span",{className:"zoom",children:q.jsx(SM,{size:14})})]})}),n&&q.jsxs("dialog",{className:"preview-dialog",ref:o,"aria-label":s.name,onCancel:()=>r(!1),onClick:c=>{c.target===o.current&&r(!1)},children:[q.jsxs("div",{className:"preview-bar",children:[q.jsx("strong",{children:s.name}),q.jsxs("a",{href:s.url,target:"_blank",rel:"noopener noreferrer",children:[s.repo?t==="tr"?"GitHub’da aç":"Open on GitHub":"linkten.app",q.jsx(Qs,{size:15})]}),q.jsx("button",{type:"button","aria-label":t==="tr"?"Kapat":"Close",onClick:()=>r(!1),children:q.jsx(vd,{size:17})})]}),q.jsx("img",{src:s.preview,width:s.previewSize[0],height:s.previewSize[1],alt:s.tagline[t]})]})]})}function Op({project:s}){return q.jsx("span",{className:"app-icon",children:q.jsx("img",{src:s.icon,alt:""})})}function Ox({project:s,stars:t}){return q.jsxs("div",{className:"project-meta",children:[s.tags.map(n=>q.jsx("span",{children:n},n)),t!==void 0&&t>0&&q.jsxs("span",{children:[q.jsx(GM,{size:12}),t]})]})}function fR({project:s,lang:t}){const n=s.id==="linkten";return q.jsxs("article",{className:"work-card"+(n?" lead":""),"data-project":s.id,children:[q.jsxs("div",{className:"work-info",children:[q.jsxs("div",{className:"work-heading",children:[q.jsx(Op,{project:s}),q.jsx("h3",{children:q.jsx("a",{href:vu(s.id),children:s.name})}),n?q.jsx("span",{className:"live-label",children:s.status[t]}):q.jsx("span",{className:"corner-link",children:q.jsx(fp,{size:18})})]}),q.jsx("p",{children:s.description[t]}),n&&q.jsxs("a",{className:"visit",href:s.url,target:"_blank",rel:"noopener noreferrer",children:["linkten.app ",q.jsx(Qs,{size:15})]})]}),q.jsx(Nx,{project:s,lang:t})]})}function hR(s){const{project:t,lang:n}=s;return q.jsxs("li",{"data-project":t.id,className:"archive-entry",children:[q.jsxs("a",{href:vu(t.id),className:"archive-open",children:[q.jsx(Op,{project:t}),q.jsxs("div",{className:"archive-title",children:[q.jsx("h3",{children:t.name}),q.jsx("p",{children:t.tagline[n]})]}),q.jsx(Ox,{...s}),q.jsx(fp,{className:"row-arrow",size:17})]}),q.jsxs("a",{href:t.url,className:"archive-out",target:"_blank",rel:"noopener noreferrer","aria-label":t.name+" · "+(t.repo?"GitHub":"linkten.app"),children:[t.repo?"GitHub":"linkten.app",q.jsx(Qs,{size:14})]})]})}function dR({project:s,lang:t,stars:n,copy:r,back:o}){const c=t==="tr";return q.jsxs("article",{className:"project-detail animate-fade-up","data-project":s.id,children:[q.jsxs("div",{className:"detail-nav",children:[q.jsxs("a",{href:o,children:[q.jsx(rM,{size:15}),o==="#genel"?c?"Genel Bakış":"Overview":c?"Projeler":"Projects"]}),q.jsxs("button",{type:"button",onClick:r,children:[q.jsx(W_,{size:16}),c?"Bağlantıyı kopyala":"Copy link"]})]}),q.jsxs("div",{className:"detail-grid",children:[q.jsxs("div",{children:[q.jsxs("div",{className:"work-heading",children:[q.jsx(Op,{project:s}),q.jsx("h2",{children:s.name})]}),q.jsx("p",{children:s.description[t]}),q.jsx(Ox,{project:s,lang:t,stars:n}),q.jsxs("a",{className:"visit",target:"_blank",rel:"noopener noreferrer",href:s.url,children:[s.repo?c?"GitHub’da incele":"View on GitHub":c?"Linkten’i aç":"Open Linkten"," ",q.jsx(Qs,{size:15})]})]}),q.jsx(Nx,{project:s,lang:t})]})]})}function H_({options:s,value:t,onChange:n,className:r="",size:o="sm",equalWidth:c=!0}){const f=Math.max(0,s.findIndex(m=>m.value===t)),h=o==="sm"?"px-2.5 py-1 text-[11px]":"px-3.5 py-1.5 text-xs";return q.jsxs("div",{role:"tablist",className:`relative inline-grid items-center p-1 rounded-full bg-slate-200/75 dark:bg-neutral-900/90 border border-slate-300/60 dark:border-white/[0.08] backdrop-blur-md ${r}`,style:{gridTemplateColumns:c?`repeat(${s.length}, minmax(0, 1fr))`:`repeat(${s.length}, auto)`},children:[c&&q.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-white dark:bg-neutral-800 shadow-sm border border-slate-200/60 dark:border-white/[0.06] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",style:{width:`calc((100% - 0.5rem) / ${s.length})`,transform:`translateX(${f*100}%)`}}),s.map(m=>{const p=m.value===t;return q.jsx("button",{type:"button",role:"tab","aria-label":m.ariaLabel,"aria-selected":p,onClick:()=>n(m.value),className:`relative z-10 flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium tracking-wide transition-colors duration-200 select-none cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-slate-400 dark:focus-visible:ring-white/40 ${h} ${!c&&p?"bg-white dark:bg-neutral-800 shadow-sm":""} ${p?"text-slate-950 dark:text-white":"text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-200"}`,children:m.label},m.value)})]})}const G_=({link:s,variant:t="icon"})=>{const n=s.icon;return t==="pill"?q.jsxs("a",{href:s.url,target:"_blank",rel:"noopener noreferrer","aria-label":`${s.platform} (${s.handle})`,className:"group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.02] px-3.5 py-2.5 transition-all duration-200 hover:border-slate-300 dark:hover:border-neutral-600 hover:bg-white dark:hover:bg-white/[0.05]",children:[q.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[q.jsx(n,{size:16,className:"shrink-0 text-slate-500 dark:text-neutral-400 group-hover:text-slate-950 dark:group-hover:text-white transition-colors"}),q.jsx("span",{className:"text-xs font-medium text-slate-800 dark:text-neutral-200 truncate",children:s.platform})]}),q.jsx("span",{className:"text-[11px] font-mono text-slate-400 dark:text-neutral-500 group-hover:text-slate-700 dark:group-hover:text-neutral-300 truncate",children:s.handle})]}):q.jsx("a",{href:s.url,target:"_blank",rel:"noopener noreferrer","aria-label":s.platform,title:`${s.platform} · ${s.handle}`,className:"group relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.03] text-slate-600 dark:text-neutral-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-neutral-600 hover:text-slate-950 dark:hover:text-white",children:q.jsx(n,{size:16,className:"transition-transform duration-200 group-hover:scale-110"})})};function pR(){if(typeof window>"u")return"tr";const s=localStorage.getItem("portfolio_test_lang");return s==="tr"||s==="en"?s:location.protocol==="file:"||[navigator.language,...navigator.languages||[]].filter(Boolean).some(n=>n.toLowerCase().startsWith("tr"))?"tr":"en"}function mR(){if(typeof window>"u")return"dark";const s=localStorage.getItem("portfolio_test_theme");return s==="dark"||s==="light"?s:"dark"}const cp={all:"#projeler",desktop:"#projeler/masaustu","web-mobile":"#projeler/web"},gd="2026-12-26";function V_(){const s=location.hash,t=Lr.find(o=>vu(o.id)===s),n=Object.keys(cp).find(o=>cp[o]===s);return{tab:t||n?"projects":"overview",project:t,category:n??"all",hash:s}}function nl(s){var t;(t=document.querySelector(s))==null||t.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function ru(s){location.hash===s?nl(s==="#genel"?".portfolio":".tabs-row"):location.hash=s}function gR(){const[s,t]=de.useState(mR),[n,r]=de.useState(pR),[o,c]=de.useState(V_),{tab:f,category:h,project:m}=o,p=n==="tr";de.useEffect(()=>{const T=()=>{c(V_()),L("")};return window.addEventListener("hashchange",T),()=>window.removeEventListener("hashchange",T)},[]),de.useEffect(()=>{if(o.tab==="overview"&&o.hash!=="#genel")return;const T=requestAnimationFrame(()=>{if(o.tab==="overview")nl(".portfolio");else{const B=document.querySelector(".content-pane");B==null||B.focus({preventScroll:!0}),(innerWidth<=735||B&&B.getBoundingClientRect().bottom>innerHeight||scrollY>200)&&nl(".tabs-row")}});return()=>cancelAnimationFrame(T)},[o]);const[g,v]=de.useState(!1),[x,y]=de.useState({}),[E,b]=de.useState(null),S=oR[n],[_,L]=de.useState(""),C=T=>{const B=T instanceof Element?T.closest("[data-project]"):null;L((B==null?void 0:B.dataset.project)??"")},w=de.useCallback(T=>{b(T)},[]);de.useEffect(()=>{if(!E)return;const T=window.setTimeout(()=>b(null),2600);return()=>window.clearTimeout(T)},[E]),de.useEffect(()=>{window.document.documentElement.classList.toggle("dark",s==="dark"),localStorage.setItem("portfolio_test_theme",s)},[s]),de.useEffect(()=>{localStorage.setItem("portfolio_test_lang",n),window.document.documentElement.lang=n;const T=(m==null?void 0:m.name)??(f==="projects"?S.projects:"");document.title=T?T+" · "+mi.name:mi.name+(n==="tr"?" — Yazılım Geliştirici":" — Software Developer")},[n,f,m,S.projects]),de.useEffect(()=>{const T=B=>{document.querySelector("dialog[open]")||(B.metaKey||B.ctrlKey)&&B.key.toLowerCase()==="k"&&(B.preventDefault(),v(Y=>!Y))};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[]),de.useEffect(()=>{if(location.protocol==="file:")return;let T=!0;return fetch("https://api.github.com/users/ardakrt/repos?per_page=100").then(B=>B.ok?B.json():null).then(B=>{if(!T||!Array.isArray(B))return;const Y={};for(const et of B)et!=null&&et.full_name&&typeof et.stargazers_count=="number"&&(Y[et.full_name]=et.stargazers_count);y(Y)}).catch(()=>{}),()=>{T=!1}},[]);const P=de.useCallback(async T=>{try{return await navigator.clipboard.writeText(T),!0}catch{return window.prompt(n==="tr"?"Kopyalamak için seçili metni kullan":"Copy the selected text",T),!1}},[n]),z=de.useCallback(async()=>{await P(mi.email)&&w(S.copiedEmailToast)},[P,w,S.copiedEmailToast]),N=de.useCallback(async()=>{await P(location.protocol==="file:"?mi.url+"/test/"+location.hash:location.href)&&w(S.copiedLinkToast)},[P,w,S.copiedLinkToast]),V=de.useMemo(()=>h==="all"?Lr:Lr.filter(T=>T.category===h),[h]),U=de.useMemo(()=>[{id:"copy-email",label:S.copyEmail,hint:mi.email,group:S.quickActions,keywords:["mail","email","eposta","kopyala","copy"],icon:vM,action:z},{id:"copy-link",label:S.copyLink,hint:(m==null?void 0:m.name)??mi.domain,group:S.quickActions,keywords:["url","link","bağlantı","share","paylaş"],icon:W_,action:N},{id:"tab-overview",label:S.overview,group:S.commandNavigation,keywords:["home","ana sayfa","overview","genel bakış"],icon:CM,action:()=>ru("#genel")},{id:"tab-projects",label:S.projects,group:S.commandNavigation,keywords:["projects","projeler","work"],icon:Av,action:()=>ru("#projeler")},{id:"send-email",label:S.sendMail,group:S.commandNavigation,keywords:["contact","iletişim","card","kartvizit"],icon:Rv,action:()=>{location.href="mailto:"+mi.email}},...Lr.map(T=>({id:`proj-${T.id}`,label:T.name,hint:T.tagline[n],group:S.projects,keywords:T.tags,icon:T.repo?Av:wv,action:()=>ru(vu(T.id))})),{id:"toggle-theme",label:s==="dark"?S.switchToLight:S.switchToDark,group:S.commandPreferences,keywords:["theme","tema","dark","light","koyu","açık","mode"],icon:s==="dark"?Dv:Cv,action:()=>t(T=>T==="dark"?"light":"dark")},{id:"toggle-lang",label:S.switchLanguage,group:S.commandPreferences,keywords:["language","dil","english","türkçe","ingilizce","tr","en"],icon:wv,action:()=>r(T=>T==="tr"?"en":"tr")},...md.map(T=>({id:`social-${T.platform}`,label:T.platform,hint:T.handle,group:S.commandSocials,external:!0,icon:T.icon,action:()=>window.open(T.url,"_blank","noopener,noreferrer")}))],[z,N,n,S,s,m]);return q.jsxs("div",{className:"portfolio",onPointerOver:T=>C(T.target),onPointerLeave:()=>L(""),onFocus:T=>C(T.target),onBlur:T=>{T.relatedTarget||L("")},children:[q.jsxs("header",{className:"page-width top-line",children:[q.jsx("button",{type:"button","aria-label":S.overview,className:"home-mark",onClick:()=>ru("#genel"),children:q.jsx(uR,{})}),q.jsxs("nav",{className:"preferences",children:[q.jsxs("button",{type:"button",onClick:()=>v(!0),"aria-label":S.quickActions,className:"command-key",children:[q.jsx(fu,{size:14}),q.jsxs("kbd",{children:[/Mac|iPad|iPhone/.test(navigator.platform)?q.jsx(mM,{size:11}):"Ctrl"," K"]})]}),q.jsx(H_,{options:[{value:"tr",label:"TR"},{value:"en",label:"EN"}],value:n,onChange:r}),q.jsx(H_,{options:[{value:"light",label:q.jsx(Dv,{size:13,"aria-hidden":"true"}),ariaLabel:S.lightModeLabel},{value:"dark",label:q.jsx(Cv,{size:13,"aria-hidden":"true"}),ariaLabel:S.darkModeLabel}],value:s,onChange:t})]})]}),q.jsxs("main",{className:"page-width page-main",children:[q.jsxs("section",{className:"intro animate-blur-in",children:[q.jsx(cR,{theme:s,lang:n,project:(m==null?void 0:m.id)??_}),q.jsx("h1",{children:mi.name}),q.jsx("p",{children:mi.bio[n]}),q.jsxs("div",{className:"contact-actions",children:[q.jsxs("a",{className:"contact-button primary",href:"#projeler",onClick:T=>{location.hash==="#projeler"&&(T.preventDefault(),nl(".tabs-row"))},children:[p?"Projelerimi keşfet":"Explore projects",q.jsx(fp,{size:15})]}),q.jsxs("a",{href:"mailto:"+mi.email,className:"contact-button",title:mi.email,children:[q.jsx(Rv,{size:15}),S.sendMail]})]})]}),q.jsxs("div",{className:"tabs-row animate-fade-up",children:[q.jsxs("nav",{className:"view-nav","aria-label":S.commandNavigation,children:[q.jsx("a",{href:"#genel","aria-current":f==="overview"?"page":void 0,children:S.overview}),q.jsxs("a",{href:"#projeler","aria-current":f==="projects"?"page":void 0,children:[S.projects,q.jsx("span",{className:"project-count",children:Lr.length})]})]}),q.jsx("div",{className:"social-row",children:md.map(T=>q.jsx(G_,{link:T},T.platform))}),q.jsx("button",{type:"button",onClick:()=>v(!0),"aria-label":S.quickActions,className:"mobile-search",children:q.jsx(fu,{size:17})})]}),q.jsx("div",{className:"content-pane",tabIndex:-1,children:f==="overview"?q.jsxs("section",{className:"animate-fade-up",children:[q.jsx("div",{className:"section-heading",children:q.jsx("h2",{children:S.featuredWork})}),q.jsx("div",{className:"work-grid",children:Lr.filter(T=>T.featured).map(T=>q.jsx(fR,{project:T,lang:n},T.id))})]}):m?q.jsx(dR,{project:m,lang:n,copy:N,stars:m.repo?x[m.repo]:void 0,back:"#projeler"},m.id):q.jsxs("section",{className:"archive animate-fade-up",children:[q.jsxs("div",{className:"archive-tools",children:[q.jsx("h2",{children:p?"Proje arşivi":"Project archive"}),q.jsx("nav",{"aria-label":p?"Kategori":"Category",children:["all","desktop","web-mobile"].map((T,B)=>q.jsx("a",{"aria-current":h===T?"true":void 0,href:cp[T],children:[S.categoryAll,S.categoryDesktop,S.categoryWebMobile][B]},T))})]}),q.jsx("ul",{className:"archive-list",children:V.map(T=>q.jsx(hR,{project:T,lang:n,stars:T.repo?x[T.repo]:void 0},T.id))}),q.jsxs("a",{className:"repos-link",href:"https://github.com/ardakrt?tab=repositories",target:"_blank",rel:"noopener noreferrer",children:[p?"GitHub’daki tüm depolar":"All repositories on GitHub"," ",q.jsx(Qs,{size:14})]})]})}),q.jsxs("footer",{className:"page-footer",children:[q.jsx("div",{className:"social-row",children:md.map(T=>q.jsx(G_,{link:T},T.platform))}),q.jsxs("div",{className:"footer-line",children:[q.jsxs("div",{className:"signature",children:[q.jsxs("span",{children:["© ",gd.slice(0,4)," ",mi.name]}),q.jsxs("span",{children:[p?"Son güncelleme":"Updated"," ",q.jsx("time",{dateTime:gd,children:new Intl.DateTimeFormat(p?"tr-TR":"en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(gd))})]})]}),q.jsxs("a",{href:"https://github.com/ardakrt/ardakaratas.com.tr",target:"_blank",rel:"noopener noreferrer",children:[q.jsx(dM,{size:15}),p?"Kaynak kod":"Source code"]}),q.jsxs("button",{type:"button",onClick:()=>{var T;nl(".portfolio"),(T=document.querySelector(".home-mark"))==null||T.focus({preventScroll:!0})},children:[p?"Yukarı dön":"Back to top"," ",q.jsx(cM,{size:15})]})]})]})]}),q.jsx(XM,{open:g,onClose:()=>v(!1),items:U,lang:n,labels:{placeholder:S.commandPlaceholder,emptyText:S.noResults,close:S.closeLabel,closeHint:S.commandCloseHint,clear:S.clearLabel,navigate:S.commandNavigateHint,select:S.commandSelectHint,results:S.commandResultsLabel}}),q.jsxs("div",{role:"status","aria-live":"polite",className:`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium shadow-2xl backdrop-blur-xl transition-all duration-300 ${E?"translate-y-0 opacity-100":"translate-y-4 opacity-0 pointer-events-none"} bg-slate-950/90 border-slate-800 text-white dark:bg-white/95 dark:border-neutral-200 dark:text-slate-950`,children:[q.jsx(fM,{size:14,className:"text-white dark:text-slate-950 shrink-0"}),q.jsx("span",{children:E})]})]})}const Px=document.getElementById("root");if(!Px)throw new Error("Could not find root element to mount to");const vR=JS.createRoot(Px);vR.render(q.jsx(XS.StrictMode,{children:q.jsx(gR,{})}));

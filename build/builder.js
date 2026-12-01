var __defProp=Object.defineProperty,__typeError=e=>{throw TypeError(e)},__defNormalProp=(e,t,n)=>t in e?__defProp(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,__publicField=(e,t,n)=>__defNormalProp(e,"symbol"!=typeof t?t+"":t,n),__accessCheck=(e,t,n)=>t.has(e)||__typeError("Cannot "+n),__privateGet=(e,t,n)=>(__accessCheck(e,t,"read from private field"),n?n.call(e):t.get(e)),__privateAdd=(e,t,n)=>t.has(e)?__typeError("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),__privateSet=(e,t,n,a)=>(__accessCheck(e,t,"write to private field"),a?a.call(e,n):t.set(e,n),n),__privateMethod=(e,t,n)=>(__accessCheck(e,t,"access private method"),n),__privateWrapper=(e,t,n,a)=>({set _(a){__privateSet(e,t,a,n)},get _(){return __privateGet(e,t,a)}});!function(e,t){"use strict";var n,a,r,i,o,s,l,c,d,u,p,m,h,f,g,v,b,y,k,w,x,E,R,S,C,$,N,T,M,z,L,A,O,P,j,F,B,D,I,V,W,U,G,H,K,q,J,Y,X,Q,Z,ee,te,ne,ae,re,ie,oe,se,le,ce,de,ue,pe,me,he,fe,ge,ve,be,ye,ke,we,xe,Ee,_e,Re,Se,Ce;function $e(e){const t=Object.create(null,{[Symbol.toStringTag]:{value:"Module"}});if(e)for(const n in e)if("default"!==n){const a=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,a.get?a:{enumerable:!0,get:()=>e[n]})}return t.default=e,Object.freeze(t)}const Ne=$e(t);function Te(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Me,ze={};var Le=function(){if(Me)return ze;Me=1;var t=e;return ze.createRoot=t.createRoot,ze.hydrateRoot=t.hydrateRoot,ze}();const Ae='<svg width="16" height="16" viewBox="-1 -1 48 48" fill="currentColor" aria-hidden="true"><path d="M15 0H5C2.239 0 0 2.239 0 5v10c0 2.761 2.239 5 5 5h10c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5Z"/><path d="M36 20c5.523 0 10-4.477 10-10S41.523 0 36 0 26 4.477 26 10s4.477 10 10 10Z"/><path d="M0 26h20v20c-6.667 0-11.667-1.667-15-5S0 32.667 0 26Z"/><path d="M36 26l10 10-10 10-10-10 10-10Z"/></svg>',Oe='<div class="elementor-add-section-area-button kitstarter-builder-button" title="Kitstarter" role="button" aria-label="Kitstarter">'+Ae+"</div>";var Pe,je,Fe={exports:{}},Be={};var De=(je||(je=1,Fe.exports=function(){if(Pe)return Be;Pe=1;var e=t,n=Symbol.for("react.element"),a=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,i=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function s(e,t,a){var s,l={},c=null,d=null;for(s in void 0!==a&&(c=""+a),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(d=t.ref),t)r.call(t,s)&&!o.hasOwnProperty(s)&&(l[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===l[s]&&(l[s]=t[s]);return{$$typeof:n,type:e,key:c,ref:d,props:l,_owner:i.current}}return Be.Fragment=a,Be.jsx=s,Be.jsxs=s,Be}()),Fe.exports);const Ie=t.createContext({});function Ve(e){const n=t.useRef(null);return null===n.current&&(n.current=e()),n.current}const We="undefined"!=typeof window,Ue=We?t.useLayoutEffect:t.useEffect,Ge=t.createContext(null);function He(e,t){-1===e.indexOf(t)&&e.push(t)}function Ke(e,t){const n=e.indexOf(t);n>-1&&e.splice(n,1)}const qe=(e,t,n)=>n>t?t:n<e?e:n;const Je={},Ye=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);function Xe(e){return"object"==typeof e&&null!==e}const Qe=e=>/^0[^.\s]+$/u.test(e);function Ze(e){let t;return()=>(void 0===t&&(t=e()),t)}const et=e=>e,tt=(e,t)=>n=>t(e(n)),nt=(...e)=>e.reduce(tt),at=(e,t,n)=>{const a=t-e;return 0===a?1:(n-e)/a};class rt{constructor(){this.subscriptions=[]}add(e){return He(this.subscriptions,e),()=>Ke(this.subscriptions,e)}notify(e,t,n){const a=this.subscriptions.length;if(a)if(1===a)this.subscriptions[0](e,t,n);else for(let r=0;r<a;r++){const a=this.subscriptions[r];a&&a(e,t,n)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const it=e=>1e3*e,ot=e=>e/1e3;function st(e,t){return t?e*(1e3/t):0}const lt=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e;function ct(e,t,n,a){if(e===t&&n===a)return et;const r=t=>function(e,t,n,a,r){let i,o,s=0;do{o=t+(n-t)/2,i=lt(o,a,r)-e,i>0?n=o:t=o}while(Math.abs(i)>1e-7&&++s<12);return o}(t,0,1,e,n);return e=>0===e||1===e?e:lt(r(e),t,a)}const dt=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,ut=e=>t=>1-e(1-t),pt=ct(.33,1.53,.69,.99),mt=ut(pt),ht=dt(mt),ft=e=>(e*=2)<1?.5*mt(e):.5*(2-Math.pow(2,-10*(e-1))),gt=e=>1-Math.sin(Math.acos(e)),vt=ut(gt),bt=dt(gt),yt=ct(.42,0,1,1),kt=ct(0,0,.58,1),wt=ct(.42,0,.58,1),xt=e=>Array.isArray(e)&&"number"==typeof e[0],Et={linear:et,easeIn:yt,easeInOut:wt,easeOut:kt,circIn:gt,circInOut:bt,circOut:vt,backIn:mt,backInOut:ht,backOut:pt,anticipate:ft},_t=e=>{if(xt(e)){e.length;const[t,n,a,r]=e;return ct(t,n,a,r)}return"string"==typeof e?Et[e]:e},Rt=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function St(e,t){let n=!1,a=!0;const r={delta:0,timestamp:0,isProcessing:!1},i=()=>n=!0,o=Rt.reduce((e,t)=>(e[t]=function(e){let t=new Set,n=new Set,a=!1,r=!1;const i=new WeakSet;let o={delta:0,timestamp:0,isProcessing:!1};function s(t){i.has(t)&&(l.schedule(t),e()),t(o)}const l={schedule:(e,r=!1,o=!1)=>{const s=o&&a?t:n;return r&&i.add(e),s.has(e)||s.add(e),e},cancel:e=>{n.delete(e),i.delete(e)},process:e=>{o=e,a?r=!0:(a=!0,[t,n]=[n,t],t.forEach(s),t.clear(),a=!1,r&&(r=!1,l.process(e)))}};return l}(i),e),{}),{setup:s,read:l,resolveKeyframes:c,preUpdate:d,update:u,preRender:p,render:m,postRender:h}=o,f=()=>{const i=Je.useManualTiming?r.timestamp:performance.now();n=!1,Je.useManualTiming||(r.delta=a?1e3/60:Math.max(Math.min(i-r.timestamp,40),1)),r.timestamp=i,r.isProcessing=!0,s.process(r),l.process(r),c.process(r),d.process(r),u.process(r),p.process(r),m.process(r),h.process(r),r.isProcessing=!1,n&&t&&(a=!1,e(f))};return{schedule:Rt.reduce((t,i)=>{const s=o[i];return t[i]=(t,i=!1,o=!1)=>(n||(n=!0,a=!0,r.isProcessing||e(f)),s.schedule(t,i,o)),t},{}),cancel:e=>{for(let t=0;t<Rt.length;t++)o[Rt[t]].cancel(e)},state:r,steps:o}}const{schedule:Ct,cancel:$t,state:Nt,steps:Tt}=St("undefined"!=typeof requestAnimationFrame?requestAnimationFrame:et,!0);let Mt;function zt(){Mt=void 0}const Lt={now:()=>(void 0===Mt&&Lt.set(Nt.isProcessing||Je.useManualTiming?Nt.timestamp:performance.now()),Mt),set:e=>{Mt=e,queueMicrotask(zt)}},At=e=>t=>"string"==typeof t&&t.startsWith(e),Ot=At("--"),Pt=At("var(--"),jt=e=>!!Pt(e)&&Ft.test(e.split("/*")[0].trim()),Ft=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,Bt={test:e=>"number"==typeof e,parse:parseFloat,transform:e=>e},Dt={...Bt,transform:e=>qe(0,1,e)},It={...Bt,default:1},Vt=e=>Math.round(1e5*e)/1e5,Wt=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;const Ut=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Gt=(e,t)=>n=>Boolean("string"==typeof n&&Ut.test(n)&&n.startsWith(e)||t&&!function(e){return null==e}(n)&&Object.prototype.hasOwnProperty.call(n,t)),Ht=(e,t,n)=>a=>{if("string"!=typeof a)return a;const[r,i,o,s]=a.match(Wt);return{[e]:parseFloat(r),[t]:parseFloat(i),[n]:parseFloat(o),alpha:void 0!==s?parseFloat(s):1}},Kt={...Bt,transform:e=>Math.round((e=>qe(0,255,e))(e))},qt={test:Gt("rgb","red"),parse:Ht("red","green","blue"),transform:({red:e,green:t,blue:n,alpha:a=1})=>"rgba("+Kt.transform(e)+", "+Kt.transform(t)+", "+Kt.transform(n)+", "+Vt(Dt.transform(a))+")"};const Jt={test:Gt("#"),parse:function(e){let t="",n="",a="",r="";return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),a=e.substring(5,7),r=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),a=e.substring(3,4),r=e.substring(4,5),t+=t,n+=n,a+=a,r+=r),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(a,16),alpha:r?parseInt(r,16)/255:1}},transform:qt.transform},Yt=e=>({test:t=>"string"==typeof t&&t.endsWith(e)&&1===t.split(" ").length,parse:parseFloat,transform:t=>`${t}${e}`}),Xt=Yt("deg"),Qt=Yt("%"),Zt=Yt("px"),en=Yt("vh"),tn=Yt("vw"),nn=(()=>({...Qt,parse:e=>Qt.parse(e)/100,transform:e=>Qt.transform(100*e)}))(),an={test:Gt("hsl","hue"),parse:Ht("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:n,alpha:a=1})=>"hsla("+Math.round(e)+", "+Qt.transform(Vt(t))+", "+Qt.transform(Vt(n))+", "+Vt(Dt.transform(a))+")"},rn={test:e=>qt.test(e)||Jt.test(e)||an.test(e),parse:e=>qt.test(e)?qt.parse(e):an.test(e)?an.parse(e):Jt.parse(e),transform:e=>"string"==typeof e?e:e.hasOwnProperty("red")?qt.transform(e):an.transform(e),getAnimatableNone:e=>{const t=rn.parse(e);return t.alpha=0,rn.transform(t)}},on=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;const sn="number",ln="color",cn=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function dn(e){const t=e.toString(),n=[],a={color:[],number:[],var:[]},r=[];let i=0;const o=t.replace(cn,e=>(rn.test(e)?(a.color.push(i),r.push(ln),n.push(rn.parse(e))):e.startsWith("var(")?(a.var.push(i),r.push("var"),n.push(e)):(a.number.push(i),r.push(sn),n.push(parseFloat(e))),++i,"${}")).split("${}");return{values:n,split:o,indexes:a,types:r}}function un(e){return dn(e).values}function pn(e){const{split:t,types:n}=dn(e),a=t.length;return e=>{let r="";for(let i=0;i<a;i++)if(r+=t[i],void 0!==e[i]){const t=n[i];r+=t===sn?Vt(e[i]):t===ln?rn.transform(e[i]):e[i]}return r}}const mn=e=>"number"==typeof e?0:rn.test(e)?rn.getAnimatableNone(e):e;const hn={test:function(e){var t,n;return isNaN(e)&&"string"==typeof e&&((null==(t=e.match(Wt))?void 0:t.length)||0)+((null==(n=e.match(on))?void 0:n.length)||0)>0},parse:un,createTransformer:pn,getAnimatableNone:function(e){const t=un(e);return pn(e)(t.map(mn))}};function fn(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+6*(t-e)*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function gn(e,t){return n=>n>0?t:e}const vn=(e,t,n)=>e+(t-e)*n,bn=(e,t,n)=>{const a=e*e,r=n*(t*t-a)+a;return r<0?0:Math.sqrt(r)},yn=[Jt,qt,an];function kn(e){const t=(n=e,yn.find(e=>e.test(n)));var n;if(!Boolean(t))return!1;let a=t.parse(e);return t===an&&(a=function({hue:e,saturation:t,lightness:n,alpha:a}){e/=360,n/=100;let r=0,i=0,o=0;if(t/=100){const a=n<.5?n*(1+t):n+t-n*t,s=2*n-a;r=fn(s,a,e+1/3),i=fn(s,a,e),o=fn(s,a,e-1/3)}else r=i=o=n;return{red:Math.round(255*r),green:Math.round(255*i),blue:Math.round(255*o),alpha:a}}(a)),a}const wn=(e,t)=>{const n=kn(e),a=kn(t);if(!n||!a)return gn(e,t);const r={...n};return e=>(r.red=bn(n.red,a.red,e),r.green=bn(n.green,a.green,e),r.blue=bn(n.blue,a.blue,e),r.alpha=vn(n.alpha,a.alpha,e),qt.transform(r))},xn=new Set(["none","hidden"]);function En(e,t){return n=>vn(e,t,n)}function _n(e){return"number"==typeof e?En:"string"==typeof e?jt(e)?gn:rn.test(e)?wn:Cn:Array.isArray(e)?Rn:"object"==typeof e?rn.test(e)?wn:Sn:gn}function Rn(e,t){const n=[...e],a=n.length,r=e.map((e,n)=>_n(e)(e,t[n]));return e=>{for(let t=0;t<a;t++)n[t]=r[t](e);return n}}function Sn(e,t){const n={...e,...t},a={};for(const r in n)void 0!==e[r]&&void 0!==t[r]&&(a[r]=_n(e[r])(e[r],t[r]));return e=>{for(const t in a)n[t]=a[t](e);return n}}const Cn=(e,t)=>{const n=hn.createTransformer(t),a=dn(e),r=dn(t);return a.indexes.var.length===r.indexes.var.length&&a.indexes.color.length===r.indexes.color.length&&a.indexes.number.length>=r.indexes.number.length?xn.has(e)&&!r.values.length||xn.has(t)&&!a.values.length?function(e,t){return xn.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}(e,t):nt(Rn(function(e,t){const n=[],a={color:0,var:0,number:0};for(let r=0;r<t.values.length;r++){const i=t.types[r],o=e.indexes[i][a[i]],s=e.values[o]??0;n[r]=s,a[i]++}return n}(a,r),r.values),n):gn(e,t)};function $n(e,t,n){if("number"==typeof e&&"number"==typeof t&&"number"==typeof n)return vn(e,t,n);return _n(e)(e,t)}const Nn=e=>{const t=({timestamp:t})=>e(t);return{start:(e=!0)=>Ct.update(t,e),stop:()=>$t(t),now:()=>Nt.isProcessing?Nt.timestamp:Lt.now()}},Tn=(e,t,n=10)=>{let a="";const r=Math.max(Math.round(t/n),2);for(let i=0;i<r;i++)a+=Math.round(1e4*e(i/(r-1)))/1e4+", ";return`linear(${a.substring(0,a.length-2)})`},Mn=2e4;function zn(e){let t=0;let n=e.next(t);for(;!n.done&&t<Mn;)t+=50,n=e.next(t);return t>=Mn?1/0:t}function Ln(e,t,n){const a=Math.max(t-5,0);return st(n-e(a),t-a)}const An=100,On=10,Pn=1,jn=0,Fn=800,Bn=.3,Dn=.3,In={granular:.01,default:2},Vn={granular:.005,default:.5},Wn=.01,Un=10,Gn=.05,Hn=1,Kn=.001;function qn({duration:e=Fn,bounce:t=Bn,velocity:n=jn,mass:a=Pn}){let r,i,o=1-t;o=qe(Gn,Hn,o),e=qe(Wn,Un,ot(e)),o<1?(r=t=>{const a=t*o,r=a*e,i=a-n,s=Yn(t,o),l=Math.exp(-r);return Kn-i/s*l},i=t=>{const a=t*o*e,i=a*n+n,s=Math.pow(o,2)*Math.pow(t,2)*e,l=Math.exp(-a),c=Yn(Math.pow(t,2),o);return(-r(t)+Kn>0?-1:1)*((i-s)*l)/c}):(r=t=>Math.exp(-t*e)*((t-n)*e+1)-.001,i=t=>Math.exp(-t*e)*(e*e*(n-t)));const s=function(e,t,n){let a=n;for(let r=1;r<Jn;r++)a-=e(a)/t(a);return a}(r,i,5/e);if(e=it(e),isNaN(s))return{stiffness:An,damping:On,duration:e};{const t=Math.pow(s,2)*a;return{stiffness:t,damping:2*o*Math.sqrt(a*t),duration:e}}}const Jn=12;function Yn(e,t){return e*Math.sqrt(1-t*t)}const Xn=["duration","bounce"],Qn=["stiffness","damping","mass"];function Zn(e,t){return t.some(t=>void 0!==e[t])}function ea(e=Dn,t=Bn){const n="object"!=typeof e?{visualDuration:e,keyframes:[0,1],bounce:t}:e;let{restSpeed:a,restDelta:r}=n;const i=n.keyframes[0],o=n.keyframes[n.keyframes.length-1],s={done:!1,value:i},{stiffness:l,damping:c,mass:d,duration:u,velocity:p,isResolvedFromDuration:m}=function(e){let t={velocity:jn,stiffness:An,damping:On,mass:Pn,isResolvedFromDuration:!1,...e};if(!Zn(e,Qn)&&Zn(e,Xn))if(e.visualDuration){const n=e.visualDuration,a=2*Math.PI/(1.2*n),r=a*a,i=2*qe(.05,1,1-(e.bounce||0))*Math.sqrt(r);t={...t,mass:Pn,stiffness:r,damping:i}}else{const n=qn(e);t={...t,...n,mass:Pn},t.isResolvedFromDuration=!0}return t}({...n,velocity:-ot(n.velocity||0)}),h=p||0,f=c/(2*Math.sqrt(l*d)),g=o-i,v=ot(Math.sqrt(l/d)),b=Math.abs(g)<5;let y;if(a||(a=b?In.granular:In.default),r||(r=b?Vn.granular:Vn.default),f<1){const e=Yn(v,f);y=t=>{const n=Math.exp(-f*v*t);return o-n*((h+f*v*g)/e*Math.sin(e*t)+g*Math.cos(e*t))}}else if(1===f)y=e=>o-Math.exp(-v*e)*(g+(h+v*g)*e);else{const e=v*Math.sqrt(f*f-1);y=t=>{const n=Math.exp(-f*v*t),a=Math.min(e*t,300);return o-n*((h+f*v*g)*Math.sinh(a)+e*g*Math.cosh(a))/e}}const k={calculatedDuration:m&&u||null,next:e=>{const t=y(e);if(m)s.done=e>=u;else{let n=0===e?h:0;f<1&&(n=0===e?it(h):Ln(y,e,t));const i=Math.abs(n)<=a,l=Math.abs(o-t)<=r;s.done=i&&l}return s.value=s.done?o:t,s},toString:()=>{const e=Math.min(zn(k),Mn),t=Tn(t=>k.next(e*t).value,e,30);return e+"ms "+t},toTransition:()=>{}};return k}function ta({keyframes:e,velocity:t=0,power:n=.8,timeConstant:a=325,bounceDamping:r=10,bounceStiffness:i=500,modifyTarget:o,min:s,max:l,restDelta:c=.5,restSpeed:d}){const u=e[0],p={done:!1,value:u},m=e=>void 0===s?l:void 0===l||Math.abs(s-e)<Math.abs(l-e)?s:l;let h=n*t;const f=u+h,g=void 0===o?f:o(f);g!==f&&(h=g-u);const v=e=>-h*Math.exp(-e/a),b=e=>g+v(e),y=e=>{const t=v(e),n=b(e);p.done=Math.abs(t)<=c,p.value=p.done?g:n};let k,w;const x=e=>{var t;(t=p.value,void 0!==s&&t<s||void 0!==l&&t>l)&&(k=e,w=ea({keyframes:[p.value,m(p.value)],velocity:Ln(b,e,p.value),damping:r,stiffness:i,restDelta:c,restSpeed:d}))};return x(0),{calculatedDuration:null,next:e=>{let t=!1;return w||void 0!==k||(t=!0,y(e),x(e)),void 0!==k&&e>=k?w.next(e-k):(!t&&y(e),p)}}}function na(e,t,{clamp:n=!0,ease:a,mixer:r}={}){const i=e.length;if(t.length,1===i)return()=>t[0];if(2===i&&t[0]===t[1])return()=>t[1];const o=e[0]===e[1];e[0]>e[i-1]&&(e=[...e].reverse(),t=[...t].reverse());const s=function(e,t,n){const a=[],r=n||Je.mix||$n,i=e.length-1;for(let o=0;o<i;o++){let n=r(e[o],e[o+1]);if(t){const e=Array.isArray(t)?t[o]||et:t;n=nt(e,n)}a.push(n)}return a}(t,a,r),l=s.length,c=n=>{if(o&&n<e[0])return t[0];let a=0;if(l>1)for(;a<e.length-2&&!(n<e[a+1]);a++);const r=at(e[a],e[a+1],n);return s[a](r)};return n?t=>c(qe(e[0],e[i-1],t)):c}function aa(e){const t=[0];return function(e,t){const n=e[e.length-1];for(let a=1;a<=t;a++){const r=at(0,t,a);e.push(vn(n,1,r))}}(t,e.length-1),t}function ra({duration:e=300,keyframes:t,times:n,ease:a="easeInOut"}){const r=(e=>Array.isArray(e)&&"number"!=typeof e[0])(a)?a.map(_t):_t(a),i={done:!1,value:t[0]},o=function(e,t){return e.map(e=>e*t)}(n&&n.length===t.length?n:aa(t),e),s=na(o,t,{ease:Array.isArray(r)?r:(l=t,c=r,l.map(()=>c||wt).splice(0,l.length-1))});var l,c;return{calculatedDuration:e,next:t=>(i.value=s(t),i.done=t>=e,i)}}ea.applyToOptions=e=>{const t=function(e,t=100,n){const a=n({...e,keyframes:[0,t]}),r=Math.min(zn(a),Mn);return{type:"keyframes",ease:e=>a.next(r*e).value/t,duration:ot(r)}}(e,100,ea);return e.ease=t.ease,e.duration=it(t.duration),e.type="keyframes",e};const ia=e=>null!==e;function oa(e,{repeat:t,repeatType:n="loop"},a,r=1){const i=e.filter(ia),o=r<0||t&&"loop"!==n&&t%2==1?0:i.length-1;return o&&void 0!==a?a:i[o]}const sa={decay:ta,inertia:ta,tween:ra,keyframes:ra,spring:ea};function la(e){"string"==typeof e.type&&(e.type=sa[e.type])}class ca{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,t){return this.finished.then(e,t)}}const da=e=>e/100;class ua extends ca{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.stop=()=>{var e,t;const{motionValue:n}=this.options;n&&n.updatedAt!==Lt.now()&&this.tick(Lt.now()),this.isStopped=!0,"idle"!==this.state&&(this.teardown(),null==(t=(e=this.options).onStop)||t.call(e))},this.options=e,this.initAnimation(),this.play(),!1===e.autoplay&&this.pause()}initAnimation(){const{options:e}=this;la(e);const{type:t=ra,repeat:n=0,repeatDelay:a=0,repeatType:r,velocity:i=0}=e;let{keyframes:o}=e;const s=t||ra;s!==ra&&"number"!=typeof o[0]&&(this.mixKeyframes=nt(da,$n(o[0],o[1])),o=[0,100]);const l=s({...e,keyframes:o});"mirror"===r&&(this.mirroredGenerator=s({...e,keyframes:[...o].reverse(),velocity:-i})),null===l.calculatedDuration&&(l.calculatedDuration=zn(l));const{calculatedDuration:c}=l;this.calculatedDuration=c,this.resolvedDuration=c+a,this.totalDuration=this.resolvedDuration*(n+1)-a,this.generator=l}updateTime(e){const t=Math.round(e-this.startTime)*this.playbackSpeed;null!==this.holdTime?this.currentTime=this.holdTime:this.currentTime=t}tick(e,t=!1){const{generator:n,totalDuration:a,mixKeyframes:r,mirroredGenerator:i,resolvedDuration:o,calculatedDuration:s}=this;if(null===this.startTime)return n.next(0);const{delay:l=0,keyframes:c,repeat:d,repeatType:u,repeatDelay:p,type:m,onUpdate:h,finalKeyframe:f}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-a/this.speed,this.startTime)),t?this.currentTime=e:this.updateTime(e);const g=this.currentTime-l*(this.playbackSpeed>=0?1:-1),v=this.playbackSpeed>=0?g<0:g>a;this.currentTime=Math.max(g,0),"finished"===this.state&&null===this.holdTime&&(this.currentTime=a);let b=this.currentTime,y=n;if(d){const e=Math.min(this.currentTime,a)/o;let t=Math.floor(e),n=e%1;!n&&e>=1&&(n=1),1===n&&t--,t=Math.min(t,d+1);Boolean(t%2)&&("reverse"===u?(n=1-n,p&&(n-=p/o)):"mirror"===u&&(y=i)),b=qe(0,1,n)*o}const k=v?{done:!1,value:c[0]}:y.next(b);r&&(k.value=r(k.value));let{done:w}=k;v||null===s||(w=this.playbackSpeed>=0?this.currentTime>=a:this.currentTime<=0);const x=null===this.holdTime&&("finished"===this.state||"running"===this.state&&w);return x&&m!==ta&&(k.value=oa(c,this.options,f,this.speed)),h&&h(k.value),x&&this.finish(),k}then(e,t){return this.finished.then(e,t)}get duration(){return ot(this.calculatedDuration)}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+ot(e)}get time(){return ot(this.currentTime)}set time(e){var t;e=it(e),this.currentTime=e,null===this.startTime||null!==this.holdTime||0===this.playbackSpeed?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),null==(t=this.driver)||t.start(!1)}get speed(){return this.playbackSpeed}set speed(e){this.updateTime(Lt.now());const t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=ot(this.currentTime))}play(){var e,t;if(this.isStopped)return;const{driver:n=Nn,startTime:a}=this.options;this.driver||(this.driver=n(e=>this.tick(e))),null==(t=(e=this.options).onPlay)||t.call(e);const r=this.driver.now();"finished"===this.state?(this.updateFinished(),this.startTime=r):null!==this.holdTime?this.startTime=r-this.holdTime:this.startTime||(this.startTime=a??r),"finished"===this.state&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Lt.now()),this.holdTime=this.currentTime}complete(){"running"!==this.state&&this.play(),this.state="finished",this.holdTime=null}finish(){var e,t;this.notifyFinished(),this.teardown(),this.state="finished",null==(t=(e=this.options).onComplete)||t.call(e)}cancel(){var e,t;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),null==(t=(e=this.options).onCancel)||t.call(e)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){var t;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),null==(t=this.driver)||t.stop(),e.observe(this)}}const pa=e=>180*e/Math.PI,ma=e=>{const t=pa(Math.atan2(e[1],e[0]));return fa(t)},ha={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:ma,rotateZ:ma,skewX:e=>pa(Math.atan(e[1])),skewY:e=>pa(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},fa=e=>((e%=360)<0&&(e+=360),e),ga=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),va=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),ba={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:ga,scaleY:va,scale:e=>(ga(e)+va(e))/2,rotateX:e=>fa(pa(Math.atan2(e[6],e[5]))),rotateY:e=>fa(pa(Math.atan2(-e[2],e[0]))),rotateZ:ma,rotate:ma,skewX:e=>pa(Math.atan(e[4])),skewY:e=>pa(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function ya(e){return e.includes("scale")?1:0}function ka(e,t){if(!e||"none"===e)return ya(t);const n=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let a,r;if(n)a=ba,r=n;else{const t=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);a=ha,r=t}if(!r)return ya(t);const i=a[t],o=r[1].split(",").map(wa);return"function"==typeof i?i(o):o[i]}function wa(e){return parseFloat(e.trim())}const xa=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Ea=(()=>new Set(xa))(),_a=e=>e===Bt||e===Zt,Ra=new Set(["x","y","z"]),Sa=xa.filter(e=>!Ra.has(e));const Ca={width:({x:e},{paddingLeft:t="0",paddingRight:n="0"})=>e.max-e.min-parseFloat(t)-parseFloat(n),height:({y:e},{paddingTop:t="0",paddingBottom:n="0"})=>e.max-e.min-parseFloat(t)-parseFloat(n),top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>ka(t,"x"),y:(e,{transform:t})=>ka(t,"y")};Ca.translateX=Ca.x,Ca.translateY=Ca.y;const $a=new Set;let Na=!1,Ta=!1,Ma=!1;function za(){if(Ta){const e=Array.from($a).filter(e=>e.needsMeasurement),t=new Set(e.map(e=>e.element)),n=new Map;t.forEach(e=>{const t=function(e){const t=[];return Sa.forEach(n=>{const a=e.getValue(n);void 0!==a&&(t.push([n,a.get()]),a.set(n.startsWith("scale")?1:0))}),t}(e);t.length&&(n.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();const t=n.get(e);t&&t.forEach(([t,n])=>{var a;null==(a=e.getValue(t))||a.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{void 0!==e.suspendedScrollY&&window.scrollTo(0,e.suspendedScrollY)})}Ta=!1,Na=!1,$a.forEach(e=>e.complete(Ma)),$a.clear()}function La(){$a.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Ta=!0)})}class Aa{constructor(e,t,n,a,r,i=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=a,this.element=r,this.isAsync=i}scheduleResolve(){this.state="scheduled",this.isAsync?($a.add(this),Na||(Na=!0,Ct.read(La),Ct.resolveKeyframes(za))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:n,motionValue:a}=this;if(null===e[0]){const r=null==a?void 0:a.get(),i=e[e.length-1];if(void 0!==r)e[0]=r;else if(n&&t){const a=n.readValue(t,i);null!=a&&(e[0]=a)}void 0===e[0]&&(e[0]=i),a&&void 0===r&&a.set(e[0])}!function(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),$a.delete(this)}cancel(){"scheduled"===this.state&&($a.delete(this),this.state="pending")}resume(){"pending"===this.state&&this.scheduleResolve()}}const Oa=Ze(()=>void 0!==window.ScrollTimeline),Pa={};function ja(e,t){const n=Ze(e);return()=>Pa[t]??n()}const Fa=ja(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch(e){return!1}return!0},"linearEasing"),Ba=([e,t,n,a])=>`cubic-bezier(${e}, ${t}, ${n}, ${a})`,Da={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Ba([0,.65,.55,1]),circOut:Ba([.55,0,1,.45]),backIn:Ba([.31,.01,.66,-.59]),backOut:Ba([.33,1.53,.69,.99])};function Ia(e,t){return e?"function"==typeof e?Fa()?Tn(e,t):"ease-out":xt(e)?Ba(e):Array.isArray(e)?e.map(e=>Ia(e,t)||Da.easeOut):Da[e]:void 0}function Va(e,t,n,{delay:a=0,duration:r=300,repeat:i=0,repeatType:o="loop",ease:s="easeOut",times:l}={},c=void 0){const d={[t]:n};l&&(d.offset=l);const u=Ia(s,r);Array.isArray(u)&&(d.easing=u);const p={delay:a,duration:r,easing:Array.isArray(u)?"linear":u,fill:"both",iterations:i+1,direction:"reverse"===o?"alternate":"normal"};c&&(p.pseudoElement=c);return e.animate(d,p)}function Wa(e){return"function"==typeof e&&"applyToOptions"in e}class Ua extends ca{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,!e)return;const{element:t,name:n,keyframes:a,pseudoElement:r,allowFlatten:i=!1,finalKeyframe:o,onComplete:s}=e;this.isPseudoElement=Boolean(r),this.allowFlatten=i,this.options=e,e.type;const l=function({type:e,...t}){return Wa(e)&&Fa()?e.applyToOptions(t):(t.duration??(t.duration=300),t.ease??(t.ease="easeOut"),t)}(e);this.animation=Va(t,n,a,l,r),!1===l.autoplay&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!r){const e=oa(a,this.options,o,this.speed);this.updateMotionValue?this.updateMotionValue(e):function(e,t,n){(e=>e.startsWith("--"))(t)?e.style.setProperty(t,n):e.style[t]=n}(t,n,e),this.animation.cancel()}null==s||s(),this.notifyFinished()}}play(){this.isStopped||(this.animation.play(),"finished"===this.state&&this.updateFinished())}pause(){this.animation.pause()}complete(){var e,t;null==(t=(e=this.animation).finish)||t.call(e)}cancel(){try{this.animation.cancel()}catch(e){}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:e}=this;"idle"!==e&&"finished"!==e&&(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var e,t;this.isPseudoElement||null==(t=(e=this.animation).commitStyles)||t.call(e)}get duration(){var e,t;const n=(null==(t=null==(e=this.animation.effect)?void 0:e.getComputedTiming)?void 0:t.call(e).duration)||0;return ot(Number(n))}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+ot(e)}get time(){return ot(Number(this.animation.currentTime)||0)}set time(e){this.finishedTime=null,this.animation.currentTime=it(e)}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return null!==this.finishedTime?"finished":this.animation.playState}get startTime(){return Number(this.animation.startTime)}set startTime(e){this.animation.startTime=e}attachTimeline({timeline:e,observe:t}){var n;return this.allowFlatten&&(null==(n=this.animation.effect)||n.updateTiming({easing:"linear"})),this.animation.onfinish=null,e&&Oa()?(this.animation.timeline=e,et):t(this)}}const Ga={anticipate:ft,backInOut:ht,circInOut:bt};function Ha(e){"string"==typeof e.ease&&e.ease in Ga&&(e.ease=Ga[e.ease])}class Ka extends Ua{constructor(e){Ha(e),la(e),super(e),e.startTime&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){const{motionValue:t,onUpdate:n,onComplete:a,element:r,...i}=this.options;if(!t)return;if(void 0!==e)return void t.set(e);const o=new ua({...i,autoplay:!1}),s=it(this.finishedTime??this.time);t.setWithVelocity(o.sample(s-10).value,o.sample(s).value,10),o.stop()}}const qa=(e,t)=>"zIndex"!==t&&(!("number"!=typeof e&&!Array.isArray(e))||!("string"!=typeof e||!hn.test(e)&&"0"!==e||e.startsWith("url(")));function Ja(e){e.duration=0,e.type="keyframes"}const Ya=new Set(["opacity","clipPath","filter","transform"]),Xa=Ze(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));class Qa extends ca{constructor({autoplay:e=!0,delay:t=0,type:n="keyframes",repeat:a=0,repeatDelay:r=0,repeatType:i="loop",keyframes:o,name:s,motionValue:l,element:c,...d}){var u;super(),this.stop=()=>{var e,t;this._animation&&(this._animation.stop(),null==(e=this.stopTimeline)||e.call(this)),null==(t=this.keyframeResolver)||t.cancel()},this.createdAt=Lt.now();const p={autoplay:e,delay:t,type:n,repeat:a,repeatDelay:r,repeatType:i,name:s,motionValue:l,element:c,...d},m=(null==c?void 0:c.KeyframeResolver)||Aa;this.keyframeResolver=new m(o,(e,t,n)=>this.onKeyframesResolved(e,t,p,!n),s,l,c),null==(u=this.keyframeResolver)||u.scheduleResolve()}onKeyframesResolved(e,t,n,a){this.keyframeResolver=void 0;const{name:r,type:i,velocity:o,delay:s,isHandoff:l,onUpdate:c}=n;this.resolvedAt=Lt.now(),function(e,t,n,a){const r=e[0];if(null===r)return!1;if("display"===t||"visibility"===t)return!0;const i=e[e.length-1],o=qa(r,t),s=qa(i,t);return!(!o||!s)&&(function(e){const t=e[0];if(1===e.length)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}(e)||("spring"===n||Wa(n))&&a)}(e,r,i,o)||(!Je.instantAnimations&&s||null==c||c(oa(e,n,t)),e[0]=e[e.length-1],Ja(n),n.repeat=0);const d={startTime:a?this.resolvedAt&&this.resolvedAt-this.createdAt>40?this.resolvedAt:this.createdAt:void 0,finalKeyframe:t,...n,keyframes:e},u=!l&&function(e){var t;const{motionValue:n,name:a,repeatDelay:r,repeatType:i,damping:o,type:s}=e;if(!((null==(t=null==n?void 0:n.owner)?void 0:t.current)instanceof HTMLElement))return!1;const{onUpdate:l,transformTemplate:c}=n.owner.getProps();return Xa()&&a&&Ya.has(a)&&("transform"!==a||!c)&&!l&&!r&&"mirror"!==i&&0!==o&&"inertia"!==s}(d)?new Ka({...d,element:d.motionValue.owner.current}):new ua(d);u.finished.then(()=>this.notifyFinished()).catch(et),this.pendingTimeline&&(this.stopTimeline=u.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=u}get finished(){return this._animation?this.animation.finished:this._finished}then(e,t){return this.finished.finally(e).then(()=>{})}get animation(){var e;return this._animation||(null==(e=this.keyframeResolver)||e.resume(),Ma=!0,La(),za(),Ma=!1),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var e;this._animation&&this.animation.cancel(),null==(e=this.keyframeResolver)||e.cancel()}}const Za=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function er(e,t,n=1){const[a,r]=function(e){const t=Za.exec(e);if(!t)return[,];const[,n,a,r]=t;return[`--${n??a}`,r]}(e);if(!a)return;const i=window.getComputedStyle(t).getPropertyValue(a);if(i){const e=i.trim();return Ye(e)?parseFloat(e):e}return jt(r)?er(r,t,n+1):r}function tr(e,t){return(null==e?void 0:e[t])??(null==e?void 0:e.default)??e}const nr=new Set(["width","height","top","left","right","bottom",...xa]),ar=e=>t=>t.test(e),rr=[Bt,Zt,Qt,Xt,tn,en,{test:e=>"auto"===e,parse:e=>e}],ir=e=>rr.find(ar(e));function or(e){return"number"==typeof e?0===e:null===e||("none"===e||"0"===e||Qe(e))}const sr=new Set(["brightness","contrast","saturate","opacity"]);function lr(e){const[t,n]=e.slice(0,-1).split("(");if("drop-shadow"===t)return e;const[a]=n.match(Wt)||[];if(!a)return e;const r=n.replace(a,"");let i=sr.has(t)?1:0;return a!==n&&(i*=100),t+"("+i+r+")"}const cr=/\b([a-z-]*)\(.*?\)/gu,dr={...hn,getAnimatableNone:e=>{const t=e.match(cr);return t?t.map(lr).join(" "):e}},ur={...Bt,transform:Math.round},pr={borderWidth:Zt,borderTopWidth:Zt,borderRightWidth:Zt,borderBottomWidth:Zt,borderLeftWidth:Zt,borderRadius:Zt,radius:Zt,borderTopLeftRadius:Zt,borderTopRightRadius:Zt,borderBottomRightRadius:Zt,borderBottomLeftRadius:Zt,width:Zt,maxWidth:Zt,height:Zt,maxHeight:Zt,top:Zt,right:Zt,bottom:Zt,left:Zt,padding:Zt,paddingTop:Zt,paddingRight:Zt,paddingBottom:Zt,paddingLeft:Zt,margin:Zt,marginTop:Zt,marginRight:Zt,marginBottom:Zt,marginLeft:Zt,backgroundPositionX:Zt,backgroundPositionY:Zt,...{rotate:Xt,rotateX:Xt,rotateY:Xt,rotateZ:Xt,scale:It,scaleX:It,scaleY:It,scaleZ:It,skew:Xt,skewX:Xt,skewY:Xt,distance:Zt,translateX:Zt,translateY:Zt,translateZ:Zt,x:Zt,y:Zt,z:Zt,perspective:Zt,transformPerspective:Zt,opacity:Dt,originX:nn,originY:nn,originZ:Zt},zIndex:ur,fillOpacity:Dt,strokeOpacity:Dt,numOctaves:ur},mr={...pr,color:rn,backgroundColor:rn,outlineColor:rn,fill:rn,stroke:rn,borderColor:rn,borderTopColor:rn,borderRightColor:rn,borderBottomColor:rn,borderLeftColor:rn,filter:dr,WebkitFilter:dr},hr=e=>mr[e];function fr(e,t){let n=hr(e);return n!==dr&&(n=hn),n.getAnimatableNone?n.getAnimatableNone(t):void 0}const gr=new Set(["auto","none","0"]);class vr extends Aa{constructor(e,t,n,a,r){super(e,t,n,a,r,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:n}=this;if(!t||!t.current)return;super.readKeyframes();for(let s=0;s<e.length;s++){let n=e[s];if("string"==typeof n&&(n=n.trim(),jt(n))){const a=er(n,t.current);void 0!==a&&(e[s]=a),s===e.length-1&&(this.finalKeyframe=n)}}if(this.resolveNoneKeyframes(),!nr.has(n)||2!==e.length)return;const[a,r]=e,i=ir(a),o=ir(r);if(i!==o)if(_a(i)&&_a(o))for(let s=0;s<e.length;s++){const t=e[s];"string"==typeof t&&(e[s]=parseFloat(t))}else Ca[n]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,n=[];for(let a=0;a<e.length;a++)(null===e[a]||or(e[a]))&&n.push(a);n.length&&function(e,t,n){let a,r=0;for(;r<e.length&&!a;){const t=e[r];"string"==typeof t&&!gr.has(t)&&dn(t).values.length&&(a=e[r]),r++}if(a&&n)for(const i of t)e[i]=fr(n,a)}(e,n,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:n}=this;if(!e||!e.current)return;"height"===n&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Ca[n](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const a=t[t.length-1];void 0!==a&&e.getValue(n,a).jump(a,!1)}measureEndState(){var e;const{element:t,name:n,unresolvedKeyframes:a}=this;if(!t||!t.current)return;const r=t.getValue(n);r&&r.jump(this.measuredOrigin,!1);const i=a.length-1,o=a[i];a[i]=Ca[n](t.measureViewportBox(),window.getComputedStyle(t.current)),null!==o&&void 0===this.finalKeyframe&&(this.finalKeyframe=o),(null==(e=this.removedTransforms)?void 0:e.length)&&this.removedTransforms.forEach(([e,n])=>{t.getValue(e).set(n)}),this.resolveNoneKeyframes()}}const br=(e,t)=>t&&"number"==typeof e?t.transform(e):e;function yr(e){return Xe(e)&&"offsetHeight"in e}class kr{constructor(e,t={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=e=>{var t;const n=Lt.now();if(this.updatedAt!==n&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(e),this.current!==this.prev&&(null==(t=this.events.change)||t.notify(this.current),this.dependents))for(const a of this.dependents)a.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){var t;this.current=e,this.updatedAt=Lt.now(),null===this.canTrackVelocity&&void 0!==e&&(this.canTrackVelocity=(t=this.current,!isNaN(parseFloat(t))))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new rt);const n=this.events[e].add(t);return"change"===e?()=>{n(),Ct.read(()=>{this.events.change.getSize()||this.stop()})}:n}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var e;null==(e=this.events.change)||e.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const e=Lt.now();if(!this.canTrackVelocity||void 0===this.prevFrameValue||e-this.updatedAt>30)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,30);return st(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var e,t;null==(e=this.dependents)||e.clear(),null==(t=this.events.destroy)||t.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function wr(e,t){return new kr(e,t)}const{schedule:xr}=St(queueMicrotask,!1),Er={x:!1,y:!1};function _r(){return Er.x||Er.y}function Rr(e,t){const n=function(e,t,n){if(e instanceof EventTarget)return[e];if("string"==typeof e){let t=document;const a=(null==n?void 0:n[e])??t.querySelectorAll(e);return a?Array.from(a):[]}return Array.from(e)}(e),a=new AbortController;return[n,{passive:!0,...t,signal:a.signal},()=>a.abort()]}function Sr(e){return!("touch"===e.pointerType||_r())}const Cr=(e,t)=>!!t&&(e===t||Cr(e,t.parentElement)),$r=e=>"mouse"===e.pointerType?"number"!=typeof e.button||e.button<=0:!1!==e.isPrimary,Nr=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);const Tr=new WeakSet;function Mr(e){return t=>{"Enter"===t.key&&e(t)}}function zr(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}function Lr(e){return $r(e)&&!_r()}function Ar(e,t,n={}){const[a,r,i]=Rr(e,n),o=e=>{const a=e.currentTarget;if(!Lr(e))return;Tr.add(a);const i=t(a,e),o=(e,t)=>{window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",l),Tr.has(a)&&Tr.delete(a),Lr(e)&&"function"==typeof i&&i(e,{success:t})},s=e=>{o(e,a===window||a===document||n.useGlobalTarget||Cr(a,e.target))},l=e=>{o(e,!1)};window.addEventListener("pointerup",s,r),window.addEventListener("pointercancel",l,r)};return a.forEach(e=>{var t;(n.useGlobalTarget?window:e).addEventListener("pointerdown",o,r),yr(e)&&(e.addEventListener("focus",e=>((e,t)=>{const n=e.currentTarget;if(!n)return;const a=Mr(()=>{if(Tr.has(n))return;zr(n,"down");const e=Mr(()=>{zr(n,"up")});n.addEventListener("keyup",e,t),n.addEventListener("blur",()=>zr(n,"cancel"),t)});n.addEventListener("keydown",a,t),n.addEventListener("blur",()=>n.removeEventListener("keydown",a),t)})(e,r)),t=e,Nr.has(t.tagName)||-1!==t.tabIndex||e.hasAttribute("tabindex")||(e.tabIndex=0))}),i}function Or(e){return Xe(e)&&"ownerSVGElement"in e}const Pr=e=>Boolean(e&&e.getVelocity),jr=[...rr,rn,hn],Fr=t.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});function Br(e,t){if("function"==typeof e)return e(t);null!=e&&(e.current=t)}function Dr(...e){return Ne.useCallback(function(...e){return t=>{let n=!1;const a=e.map(e=>{const a=Br(e,t);return n||"function"!=typeof a||(n=!0),a});if(n)return()=>{for(let t=0;t<a.length;t++){const n=a[t];"function"==typeof n?n():Br(e[t],null)}}}}(...e),e)}class Ir extends Ne.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const e=t.offsetParent,n=yr(e)&&e.offsetWidth||0,a=this.props.sizeRef.current;a.height=t.offsetHeight||0,a.width=t.offsetWidth||0,a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left}return null}componentDidUpdate(){}render(){return this.props.children}}function Vr({children:e,isPresent:n,anchorX:a,root:r}){const i=t.useId(),o=t.useRef(null),s=t.useRef({width:0,height:0,top:0,left:0,right:0}),{nonce:l}=t.useContext(Fr),c=Dr(o,null==e?void 0:e.ref);return t.useInsertionEffect(()=>{const{width:e,height:t,top:c,left:d,right:u}=s.current;if(n||!o.current||!e||!t)return;const p="left"===a?`left: ${d}`:`right: ${u}`;o.current.dataset.motionPopId=i;const m=document.createElement("style");l&&(m.nonce=l);const h=r??document.head;return h.appendChild(m),m.sheet&&m.sheet.insertRule(`\n          [data-motion-pop-id="${i}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${t}px !important;\n            ${p}px !important;\n            top: ${c}px !important;\n          }\n        `),()=>{h.contains(m)&&h.removeChild(m)}},[n]),De.jsx(Ir,{isPresent:n,childRef:o,sizeRef:s,children:Ne.cloneElement(e,{ref:c})})}const Wr=({children:e,initial:n,isPresent:a,onExitComplete:r,custom:i,presenceAffectsLayout:o,mode:s,anchorX:l,root:c})=>{const d=Ve(Ur),u=t.useId();let p=!0,m=t.useMemo(()=>(p=!1,{id:u,initial:n,isPresent:a,custom:i,onExitComplete:e=>{d.set(e,!0);for(const t of d.values())if(!t)return;r&&r()},register:e=>(d.set(e,!1),()=>d.delete(e))}),[a,d,r]);return o&&p&&(m={...m}),t.useMemo(()=>{d.forEach((e,t)=>d.set(t,!1))},[a]),Ne.useEffect(()=>{!a&&!d.size&&r&&r()},[a]),"popLayout"===s&&(e=De.jsx(Vr,{isPresent:a,anchorX:l,root:c,children:e})),De.jsx(Ge.Provider,{value:m,children:e})};function Ur(){return new Map}function Gr(e=!0){const n=t.useContext(Ge);if(null===n)return[!0,null];const{isPresent:a,onExitComplete:r,register:i}=n,o=t.useId();t.useEffect(()=>{if(e)return i(o)},[e]);const s=t.useCallback(()=>e&&r&&r(o),[o,r,e]);return!a&&r?[!1,s]:[!0]}const Hr=e=>e.key||"";function Kr(e){const n=[];return t.Children.forEach(e,e=>{t.isValidElement(e)&&n.push(e)}),n}const qr=({children:e,custom:n,initial:a=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:o="sync",propagate:s=!1,anchorX:l="left",root:c})=>{const[d,u]=Gr(s),p=t.useMemo(()=>Kr(e),[e]),m=s&&!d?[]:p.map(Hr),h=t.useRef(!0),f=t.useRef(p),g=Ve(()=>new Map),[v,b]=t.useState(p),[y,k]=t.useState(p);Ue(()=>{h.current=!1,f.current=p;for(let e=0;e<y.length;e++){const t=Hr(y[e]);m.includes(t)?g.delete(t):!0!==g.get(t)&&g.set(t,!1)}},[y,m.length,m.join("-")]);const w=[];if(p!==v){let e=[...p];for(let t=0;t<y.length;t++){const n=y[t],a=Hr(n);m.includes(a)||(e.splice(t,0,n),w.push(n))}return"wait"===o&&w.length&&(e=w),k(Kr(e)),b(p),null}const{forceRender:x}=t.useContext(Ie);return De.jsx(De.Fragment,{children:y.map(e=>{const t=Hr(e),v=!(s&&!d)&&(p===y||m.includes(t));return De.jsx(Wr,{isPresent:v,initial:!(h.current&&!a)&&void 0,custom:n,presenceAffectsLayout:i,mode:o,root:c,onExitComplete:v?void 0:()=>{if(!g.has(t))return;g.set(t,!0);let e=!0;g.forEach(t=>{t||(e=!1)}),e&&(null==x||x(),k(f.current),s&&(null==u||u()),r&&r())},anchorX:l,children:e},t)})})},Jr=t.createContext({strict:!1}),Yr={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Xr={};for(const uP in Yr)Xr[uP]={isEnabled:e=>Yr[uP].some(t=>!!e[t])};const Qr=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Zr(e){return e.startsWith("while")||e.startsWith("drag")&&"draggable"!==e||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||Qr.has(e)}let ei=e=>!Zr(e);try{"function"==typeof(ti=require("@emotion/is-prop-valid").default)&&(ei=e=>e.startsWith("on")?!Zr(e):ti(e))}catch{}var ti;const ni=t.createContext({});function ai(e){return null!==e&&"object"==typeof e&&"function"==typeof e.start}function ri(e){return"string"==typeof e||Array.isArray(e)}const ii=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],oi=["initial",...ii];function si(e){return ai(e.animate)||oi.some(t=>ri(e[t]))}function li(e){return Boolean(si(e)||e.variants)}function ci(e){const{initial:n,animate:a}=function(e,t){if(si(e)){const{initial:t,animate:n}=e;return{initial:!1===t||ri(t)?t:void 0,animate:ri(n)?n:void 0}}return!1!==e.inherit?t:{}}(e,t.useContext(ni));return t.useMemo(()=>({initial:n,animate:a}),[di(n),di(a)])}function di(e){return Array.isArray(e)?e.join(" "):e}const ui={};function pi(e,{layout:t,layoutId:n}){return Ea.has(e)||e.startsWith("origin")||(t||void 0!==n)&&(!!ui[e]||"opacity"===e)}const mi={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},hi=xa.length;function fi(e,t,n){const{style:a,vars:r,transformOrigin:i}=e;let o=!1,s=!1;for(const l in t){const e=t[l];if(Ea.has(l))o=!0;else if(Ot(l))r[l]=e;else{const t=br(e,pr[l]);l.startsWith("origin")?(s=!0,i[l]=t):a[l]=t}}if(t.transform||(o||n?a.transform=function(e,t,n){let a="",r=!0;for(let i=0;i<hi;i++){const o=xa[i],s=e[o];if(void 0===s)continue;let l=!0;if(l="number"==typeof s?s===(o.startsWith("scale")?1:0):0===parseFloat(s),!l||n){const e=br(s,pr[o]);l||(r=!1,a+=`${mi[o]||o}(${e}) `),n&&(t[o]=e)}}return a=a.trim(),n?a=n(t,r?"":a):r&&(a="none"),a}(t,e.transform,n):a.transform&&(a.transform="none")),s){const{originX:e="50%",originY:t="50%",originZ:n=0}=i;a.transformOrigin=`${e} ${t} ${n}`}}const gi=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function vi(e,t,n){for(const a in t)Pr(t[a])||pi(a,n)||(e[a]=t[a])}function bi(e,n){const a={};return vi(a,e.style||{},e),Object.assign(a,function({transformTemplate:e},n){return t.useMemo(()=>{const t={style:{},transform:{},transformOrigin:{},vars:{}};return fi(t,n,e),Object.assign({},t.vars,t.style)},[n])}(e,n)),a}function yi(e,t){const n={},a=bi(e,t);return e.drag&&!1!==e.dragListener&&(n.draggable=!1,a.userSelect=a.WebkitUserSelect=a.WebkitTouchCallout="none",a.touchAction=!0===e.drag?"none":"pan-"+("x"===e.drag?"y":"x")),void 0===e.tabIndex&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=a,n}const ki={offset:"stroke-dashoffset",array:"stroke-dasharray"},wi={offset:"strokeDashoffset",array:"strokeDasharray"};function xi(e,{attrX:t,attrY:n,attrScale:a,pathLength:r,pathSpacing:i=1,pathOffset:o=0,...s},l,c,d){if(fi(e,s,c),l)return void(e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox));e.attrs=e.style,e.style={};const{attrs:u,style:p}=e;u.transform&&(p.transform=u.transform,delete u.transform),(p.transform||u.transformOrigin)&&(p.transformOrigin=u.transformOrigin??"50% 50%",delete u.transformOrigin),p.transform&&(p.transformBox=(null==d?void 0:d.transformBox)??"fill-box",delete u.transformBox),void 0!==t&&(u.x=t),void 0!==n&&(u.y=n),void 0!==a&&(u.scale=a),void 0!==r&&function(e,t,n=1,a=0,r=!0){e.pathLength=1;const i=r?ki:wi;e[i.offset]=Zt.transform(-a);const o=Zt.transform(t),s=Zt.transform(n);e[i.array]=`${o} ${s}`}(u,r,i,o,!1)}const Ei=()=>({style:{},transform:{},transformOrigin:{},vars:{},attrs:{}}),_i=e=>"string"==typeof e&&"svg"===e.toLowerCase();function Ri(e,n,a,r){const i=t.useMemo(()=>{const t={style:{},transform:{},transformOrigin:{},vars:{},attrs:{}};return xi(t,n,_i(r),e.transformTemplate,e.style),{...t.attrs,style:{...t.style}}},[n]);if(e.style){const t={};vi(t,e.style,e),i.style={...t,...i.style}}return i}const Si=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Ci(e){return"string"==typeof e&&!e.includes("-")&&!!(Si.indexOf(e)>-1||/[A-Z]/u.test(e))}function $i(e,n,a,{latestValues:r},i,o=!1){const s=(Ci(e)?Ri:yi)(n,r,i,e),l=function(e,t,n){const a={};for(const r in e)"values"===r&&"object"==typeof e.values||(ei(r)||!0===n&&Zr(r)||!t&&!Zr(r)||e.draggable&&r.startsWith("onDrag"))&&(a[r]=e[r]);return a}(n,"string"==typeof e,o),c=e!==t.Fragment?{...l,...s,ref:a}:{},{children:d}=n,u=t.useMemo(()=>Pr(d)?d.get():d,[d]);return t.createElement(e,{...c,children:u})}function Ni(e){const t=[{},{}];return null==e||e.values.forEach((e,n)=>{t[0][n]=e.get(),t[1][n]=e.getVelocity()}),t}function Ti(e,t,n,a){if("function"==typeof t){const[r,i]=Ni(a);t=t(void 0!==n?n:e.custom,r,i)}if("string"==typeof t&&(t=e.variants&&e.variants[t]),"function"==typeof t){const[r,i]=Ni(a);t=t(void 0!==n?n:e.custom,r,i)}return t}function Mi(e){return Pr(e)?e.get():e}function zi(e,t,n,a){const r={},i=a(e,{});for(const p in i)r[p]=Mi(i[p]);let{initial:o,animate:s}=e;const l=si(e),c=li(e);t&&c&&!l&&!1!==e.inherit&&(void 0===o&&(o=t.initial),void 0===s&&(s=t.animate));let d=!!n&&!1===n.initial;d=d||!1===o;const u=d?s:o;if(u&&"boolean"!=typeof u&&!ai(u)){const t=Array.isArray(u)?u:[u];for(let n=0;n<t.length;n++){const a=Ti(e,t[n]);if(a){const{transitionEnd:e,transition:t,...n}=a;for(const a in n){let e=n[a];if(Array.isArray(e)){e=e[d?e.length-1:0]}null!==e&&(r[a]=e)}for(const a in e)r[a]=e[a]}}}return r}const Li=e=>(n,a)=>{const r=t.useContext(ni),i=t.useContext(Ge),o=()=>function({scrapeMotionValuesFromProps:e,createRenderState:t},n,a,r){return{latestValues:zi(n,a,r,e),renderState:t()}}(e,n,r,i);return a?o():Ve(o)};function Ai(e,t,n){var a;const{style:r}=e,i={};for(const o in r)(Pr(r[o])||t.style&&Pr(t.style[o])||pi(o,e)||void 0!==(null==(a=null==n?void 0:n.getValue(o))?void 0:a.liveStyle))&&(i[o]=r[o]);return i}const Oi=Li({scrapeMotionValuesFromProps:Ai,createRenderState:gi});function Pi(e,t,n){const a=Ai(e,t,n);for(const r in e)if(Pr(e[r])||Pr(t[r])){a[-1!==xa.indexOf(r)?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r]=e[r]}return a}const ji=Li({scrapeMotionValuesFromProps:Pi,createRenderState:Ei}),Fi=Symbol.for("motionComponentSymbol");function Bi(e){return e&&"object"==typeof e&&Object.prototype.hasOwnProperty.call(e,"current")}function Di(e,n,a){return t.useCallback(t=>{t&&e.onMount&&e.onMount(t),n&&(t?n.mount(t):n.unmount()),a&&("function"==typeof a?a(t):Bi(a)&&(a.current=t))},[n])}const Ii=e=>e.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),Vi="data-"+Ii("framerAppearId"),Wi=t.createContext({});function Ui(e,n,a,r,i){var o,s;const{visualElement:l}=t.useContext(ni),c=t.useContext(Jr),d=t.useContext(Ge),u=t.useContext(Fr).reducedMotion,p=t.useRef(null);r=r||c.renderer,!p.current&&r&&(p.current=r(e,{visualState:n,parent:l,props:a,presenceContext:d,blockInitialAnimation:!!d&&!1===d.initial,reducedMotionConfig:u}));const m=p.current,h=t.useContext(Wi);!m||m.projection||!i||"html"!==m.type&&"svg"!==m.type||function(e,t,n,a){const{layoutId:r,layout:i,drag:o,dragConstraints:s,layoutScroll:l,layoutRoot:c,layoutCrossfade:d}=t;e.projection=new n(e.latestValues,t["data-framer-portal-id"]?void 0:Gi(e.parent)),e.projection.setOptions({layoutId:r,layout:i,alwaysMeasureLayout:Boolean(o)||s&&Bi(s),visualElement:e,animationType:"string"==typeof i?i:"both",initialPromotionConfig:a,crossfade:d,layoutScroll:l,layoutRoot:c})}(p.current,a,i,h);const f=t.useRef(!1);t.useInsertionEffect(()=>{m&&f.current&&m.update(a,d)});const g=a[Vi],v=t.useRef(Boolean(g)&&!(null==(o=window.MotionHandoffIsComplete)?void 0:o.call(window,g))&&(null==(s=window.MotionHasOptimisedAnimation)?void 0:s.call(window,g)));return Ue(()=>{m&&(f.current=!0,window.MotionIsMounted=!0,m.updateFeatures(),m.scheduleRenderMicrotask(),v.current&&m.animationState&&m.animationState.animateChanges())}),t.useEffect(()=>{m&&(!v.current&&m.animationState&&m.animationState.animateChanges(),v.current&&(queueMicrotask(()=>{var e;null==(e=window.MotionHandoffMarkAsComplete)||e.call(window,g)}),v.current=!1),m.enteringChildren=void 0)}),m}function Gi(e){if(e)return!1!==e.options.allowProjection?e.projection:Gi(e.parent)}function Hi(e,{forwardMotionProps:n=!1}={},a,r){a&&function(e){for(const t in e)Xr[t]={...Xr[t],...e[t]}}(a);const i=Ci(e)?ji:Oi;function o(a,o){let s;const l={...t.useContext(Fr),...a,layoutId:Ki(a)},{isStatic:c}=l,d=ci(a),u=i(a,c);if(!c&&We){t.useContext(Jr).strict;const n=function(e){const{drag:t,layout:n}=Xr;if(!t&&!n)return{};const a={...t,...n};return{MeasureLayout:(null==t?void 0:t.isEnabled(e))||(null==n?void 0:n.isEnabled(e))?a.MeasureLayout:void 0,ProjectionNode:a.ProjectionNode}}(l);s=n.MeasureLayout,d.visualElement=Ui(e,u,l,r,n.ProjectionNode)}return De.jsxs(ni.Provider,{value:d,children:[s&&d.visualElement?De.jsx(s,{visualElement:d.visualElement,...l}):null,$i(e,a,Di(u,d.visualElement,o),u,c,n)]})}o.displayName=`motion.${"string"==typeof e?e:`create(${e.displayName??e.name??""})`}`;const s=t.forwardRef(o);return s[Fi]=e,s}function Ki({layoutId:e}){const n=t.useContext(Ie).id;return n&&void 0!==e?n+"-"+e:e}function qi(e,t){if("undefined"==typeof Proxy)return Hi;const n=new Map,a=(n,a)=>Hi(n,a,e,t);return new Proxy((e,t)=>a(e,t),{get:(r,i)=>"create"===i?a:(n.has(i)||n.set(i,Hi(i,void 0,e,t)),n.get(i))})}function Ji({top:e,left:t,right:n,bottom:a}){return{x:{min:t,max:n},y:{min:e,max:a}}}function Yi(e){return void 0===e||1===e}function Xi({scale:e,scaleX:t,scaleY:n}){return!Yi(e)||!Yi(t)||!Yi(n)}function Qi(e){return Xi(e)||Zi(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function Zi(e){return eo(e.x)||eo(e.y)}function eo(e){return e&&"0%"!==e}function to(e,t,n){return n+t*(e-n)}function no(e,t,n,a,r){return void 0!==r&&(e=to(e,r,a)),to(e,n,a)+t}function ao(e,t=0,n=1,a,r){e.min=no(e.min,t,n,a,r),e.max=no(e.max,t,n,a,r)}function ro(e,{x:t,y:n}){ao(e.x,t.translate,t.scale,t.originPoint),ao(e.y,n.translate,n.scale,n.originPoint)}const io=.999999999999,oo=1.0000000000001;function so(e,t){e.min=e.min+t,e.max=e.max+t}function lo(e,t,n,a,r=.5){ao(e,t,n,vn(e.min,e.max,r),a)}function co(e,t){lo(e.x,t.x,t.scaleX,t.scale,t.originX),lo(e.y,t.y,t.scaleY,t.scale,t.originY)}function uo(e,t){return Ji(function(e,t){if(!t)return e;const n=t({x:e.left,y:e.top}),a=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:a.y,right:a.x}}(e.getBoundingClientRect(),t))}const po=()=>({x:{min:0,max:0},y:{min:0,max:0}}),mo={current:null},ho={current:!1};const fo=new WeakMap;const go=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class vo{scrapeMotionValuesFromProps(e,t,n){return{}}constructor({parent:e,props:t,presenceContext:n,reducedMotionConfig:a,blockInitialAnimation:r,visualState:i},o={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=Aa,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const e=Lt.now();this.renderScheduledAt<e&&(this.renderScheduledAt=e,Ct.render(this.render,!1,!0))};const{latestValues:s,renderState:l}=i;this.latestValues=s,this.baseTarget={...s},this.initialValues=t.initial?{...s}:{},this.renderState=l,this.parent=e,this.props=t,this.presenceContext=n,this.depth=e?e.depth+1:0,this.reducedMotionConfig=a,this.options=o,this.blockInitialAnimation=Boolean(r),this.isControllingVariants=si(t),this.isVariantNode=li(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=Boolean(e&&e.current);const{willChange:c,...d}=this.scrapeMotionValuesFromProps(t,{},this);for(const u in d){const e=d[u];void 0!==s[u]&&Pr(e)&&e.set(s[u])}}mount(e){var t;this.current=e,fo.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((e,t)=>this.bindToMotionValue(t,e)),ho.current||function(){if(ho.current=!0,We)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>mo.current=e.matches;e.addEventListener("change",t),t()}else mo.current=!1}(),this.shouldReduceMotion="never"!==this.reducedMotionConfig&&("always"===this.reducedMotionConfig||mo.current),null==(t=this.parent)||t.addChild(this),this.update(this.props,this.presenceContext)}unmount(){var e;this.projection&&this.projection.unmount(),$t(this.notifyUpdate),$t(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),null==(e=this.parent)||e.removeChild(this);for(const t in this.events)this.events[t].clear();for(const t in this.features){const e=this.features[t];e&&(e.unmount(),e.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,t){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();const n=Ea.has(e);n&&this.onBindTransform&&this.onBindTransform();const a=t.on("change",t=>{this.latestValues[e]=t,this.props.onUpdate&&Ct.preRender(this.notifyUpdate),n&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let r;window.MotionCheckAppearSync&&(r=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{a(),r&&r(),t.owner&&t.stop()})}sortNodePosition(e){return this.current&&this.sortInstanceNodePosition&&this.type===e.type?this.sortInstanceNodePosition(this.current,e.current):0}updateFeatures(){let e="animation";for(e in Xr){const t=Xr[e];if(!t)continue;const{isEnabled:n,Feature:a}=t;if(!this.features[e]&&a&&n(this.props)&&(this.features[e]=new a(this)),this.features[e]){const t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):{x:{min:0,max:0},y:{min:0,max:0}}}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let n=0;n<go.length;n++){const t=go[n];this.propEventSubscriptions[t]&&(this.propEventSubscriptions[t](),delete this.propEventSubscriptions[t]);const a=e["on"+t];a&&(this.propEventSubscriptions[t]=this.on(t,a))}this.prevMotionValues=function(e,t,n){for(const a in t){const r=t[a],i=n[a];if(Pr(r))e.addValue(a,r);else if(Pr(i))e.addValue(a,wr(r,{owner:e}));else if(i!==r)if(e.hasValue(a)){const t=e.getValue(a);!0===t.liveStyle?t.jump(r):t.hasAnimated||t.set(r)}else{const t=e.getStaticValue(a);e.addValue(a,wr(void 0!==t?t:r,{owner:e}))}}for(const a in n)void 0===t[a]&&e.removeValue(a);return t}(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const n=this.values.get(e);t!==n&&(n&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let n=this.values.get(e);return void 0===n&&void 0!==t&&(n=wr(null===t?void 0:t,{owner:this}),this.addValue(e,n)),n}readValue(e,t){let n=void 0===this.latestValues[e]&&this.current?this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options):this.latestValues[e];var a;return null!=n&&("string"==typeof n&&(Ye(n)||Qe(n))?n=parseFloat(n):(a=n,!jr.find(ar(a))&&hn.test(t)&&(n=fr(e,t))),this.setBaseTarget(e,Pr(n)?n.get():n)),Pr(n)?n.get():n}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;const{initial:n}=this.props;let a;if("string"==typeof n||"object"==typeof n){const r=Ti(this.props,n,null==(t=this.presenceContext)?void 0:t.custom);r&&(a=r[e])}if(n&&void 0!==a)return a;const r=this.getBaseTargetFromProps(this.props,e);return void 0===r||Pr(r)?void 0!==this.initialValues[e]&&void 0===a?void 0:this.baseTarget[e]:r}on(e,t){return this.events[e]||(this.events[e]=new rt),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}scheduleRenderMicrotask(){xr.render(this.render)}}class bo extends vo{constructor(){super(...arguments),this.KeyframeResolver=vr}sortInstanceNodePosition(e,t){return 2&e.compareDocumentPosition(t)?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:n}){delete t[e],delete n[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Pr(e)&&(this.childSubscription=e.on("change",e=>{this.current&&(this.current.textContent=`${e}`)}))}}function yo(e,{style:t,vars:n},a,r){const i=e.style;let o;for(o in t)i[o]=t[o];for(o in null==r||r.applyProjectionStyles(i,a),n)i.setProperty(o,n[o])}class ko extends bo{constructor(){super(...arguments),this.type="html",this.renderInstance=yo}readValueFromInstance(e,t){var n,a;if(Ea.has(t))return(null==(n=this.projection)?void 0:n.isProjecting)?ya(t):((e,t)=>{const{transform:n="none"}=getComputedStyle(e);return ka(n,t)})(e,t);{const n=(a=e,window.getComputedStyle(a)),r=(Ot(t)?n.getPropertyValue(t):n[t])||0;return"string"==typeof r?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return uo(e,t)}build(e,t,n){fi(e,t,n.transformTemplate)}scrapeMotionValuesFromProps(e,t,n){return Ai(e,t,n)}}const wo=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);class xo extends bo{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=po}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Ea.has(t)){const e=hr(t);return e&&e.default||0}return t=wo.has(t)?t:Ii(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,n){return Pi(e,t,n)}build(e,t,n){xi(e,t,this.isSVGTag,n.transformTemplate,n.style)}renderInstance(e,t,n,a){!function(e,t,n,a){yo(e,t,void 0,a);for(const r in t.attrs)e.setAttribute(wo.has(r)?r:Ii(r),t.attrs[r])}(e,t,0,a)}mount(e){this.isSVGTag=_i(e.tagName),super.mount(e)}}const Eo=(e,n)=>Ci(e)?new xo(n):new ko(n,{allowProjection:e!==t.Fragment});function _o(e,t,n){const a=e.getProps();return Ti(a,t,void 0!==n?n:a.custom,e)}const Ro=e=>Array.isArray(e);function So(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,wr(n))}function Co(e){return Ro(e)?e[e.length-1]||0:e}function $o(e,t){const n=e.getValue("willChange");if(a=n,Boolean(Pr(a)&&a.add))return n.add(t);if(!n&&Je.WillChange){const n=new Je.WillChange("auto");e.addValue("willChange",n),n.add(t)}var a}function No(e){return e.props[Vi]}const To=e=>null!==e;const Mo={type:"spring",stiffness:500,damping:25,restSpeed:10},zo={type:"keyframes",duration:.8},Lo={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Ao=(e,{keyframes:t})=>t.length>2?zo:Ea.has(e)?e.startsWith("scale")?{type:"spring",stiffness:550,damping:0===t[1]?2*Math.sqrt(550):30,restSpeed:10}:Mo:Lo;const Oo=(e,t,n,a={},r,i)=>o=>{const s=tr(a,e)||{},l=s.delay||a.delay||0;let{elapsed:c=0}=a;c-=it(l);const d={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:t.getVelocity(),...s,delay:-c,onUpdate:e=>{t.set(e),s.onUpdate&&s.onUpdate(e)},onComplete:()=>{o(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:i?void 0:r};(function({when:e,delay:t,delayChildren:n,staggerChildren:a,staggerDirection:r,repeat:i,repeatType:o,repeatDelay:s,from:l,elapsed:c,...d}){return!!Object.keys(d).length})(s)||Object.assign(d,Ao(e,d)),d.duration&&(d.duration=it(d.duration)),d.repeatDelay&&(d.repeatDelay=it(d.repeatDelay)),void 0!==d.from&&(d.keyframes[0]=d.from);let u=!1;if((!1===d.type||0===d.duration&&!d.repeatDelay)&&(Ja(d),0===d.delay&&(u=!0)),(Je.instantAnimations||Je.skipAnimations)&&(u=!0,Ja(d),d.delay=0),d.allowFlatten=!s.type&&!s.ease,u&&!i&&void 0!==t.get()){const e=function(e,{repeat:t,repeatType:n="loop"}){const a=e.filter(To);return a[t&&"loop"!==n&&t%2==1?0:a.length-1]}(d.keyframes,s);if(void 0!==e)return void Ct.update(()=>{d.onUpdate(e),d.onComplete()})}return s.isSync?new ua(d):new Qa(d)};function Po({protectedKeys:e,needsAnimating:t},n){const a=e.hasOwnProperty(n)&&!0!==t[n];return t[n]=!1,a}function jo(e,t,{delay:n=0,transitionOverride:a,type:r}={}){let{transition:i=e.getDefaultTransition(),transitionEnd:o,...s}=t;a&&(i=a);const l=[],c=r&&e.animationState&&e.animationState.getState()[r];for(const d in s){const t=e.getValue(d,e.latestValues[d]??null),a=s[d];if(void 0===a||c&&Po(c,d))continue;const r={delay:n,...tr(i||{},d)},o=t.get();if(void 0!==o&&!t.isAnimating&&!Array.isArray(a)&&a===o&&!r.velocity)continue;let u=!1;if(window.MotionHandoffAnimation){const t=No(e);if(t){const e=window.MotionHandoffAnimation(t,d,Ct);null!==e&&(r.startTime=e,u=!0)}}$o(e,d),t.start(Oo(d,t,a,e.shouldReduceMotion&&nr.has(d)?{type:!1}:r,e,u));const p=t.animation;p&&l.push(p)}return o&&Promise.all(l).then(()=>{Ct.update(()=>{o&&function(e,t){const n=_o(e,t);let{transitionEnd:a={},transition:r={},...i}=n||{};i={...i,...a};for(const o in i)So(e,o,Co(i[o]))}(e,o)})}),l}function Fo(e,t,n,a=0,r=1){const i=Array.from(e).sort((e,t)=>e.sortNodePosition(t)).indexOf(t),o=e.size,s=(o-1)*a;return"function"==typeof n?n(i,o):1===r?i*a:s-i*a}function Bo(e,t,n={}){var a;const r=_o(e,t,"exit"===n.type?null==(a=e.presenceContext)?void 0:a.custom:void 0);let{transition:i=e.getDefaultTransition()||{}}=r||{};n.transitionOverride&&(i=n.transitionOverride);const o=r?()=>Promise.all(jo(e,r,n)):()=>Promise.resolve(),s=e.variantChildren&&e.variantChildren.size?(a=0)=>{const{delayChildren:r=0,staggerChildren:o,staggerDirection:s}=i;return function(e,t,n=0,a=0,r=0,i=1,o){const s=[];for(const l of e.variantChildren)l.notify("AnimationStart",t),s.push(Bo(l,t,{...o,delay:n+("function"==typeof a?0:a)+Fo(e.variantChildren,l,a,r,i)}).then(()=>l.notify("AnimationComplete",t)));return Promise.all(s)}(e,t,a,r,o,s,n)}:()=>Promise.resolve(),{when:l}=i;if(l){const[e,t]="beforeChildren"===l?[o,s]:[s,o];return e().then(()=>t())}return Promise.all([o(),s(n.delay)])}function Do(e,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==e.length)return!1;for(let a=0;a<n;a++)if(t[a]!==e[a])return!1;return!0}const Io=oi.length;function Vo(e){if(!e)return;if(!e.isControllingVariants){const t=e.parent&&Vo(e.parent)||{};return void 0!==e.props.initial&&(t.initial=e.props.initial),t}const t={};for(let n=0;n<Io;n++){const a=oi[n],r=e.props[a];(ri(r)||!1===r)&&(t[a]=r)}return t}const Wo=[...ii].reverse(),Uo=ii.length;function Go(e){return t=>Promise.all(t.map(({animation:t,options:n})=>function(e,t,n={}){let a;if(e.notify("AnimationStart",t),Array.isArray(t)){const r=t.map(t=>Bo(e,t,n));a=Promise.all(r)}else if("string"==typeof t)a=Bo(e,t,n);else{const r="function"==typeof t?_o(e,t,n.custom):t;a=Promise.all(jo(e,r,n))}return a.then(()=>{e.notify("AnimationComplete",t)})}(e,t,n)))}function Ho(e){let t=Go(e),n=Jo(),a=!0;const r=t=>(n,a)=>{var r;const i=_o(e,a,"exit"===t?null==(r=e.presenceContext)?void 0:r.custom:void 0);if(i){const{transition:e,transitionEnd:t,...a}=i;n={...n,...a,...t}}return n};function i(i){const{props:o}=e,s=Vo(e.parent)||{},l=[],c=new Set;let d={},u=1/0;for(let t=0;t<Uo;t++){const p=Wo[t],m=n[p],h=void 0!==o[p]?o[p]:s[p],f=ri(h),g=p===i?m.isActive:null;!1===g&&(u=t);let v=h===s[p]&&h!==o[p]&&f;if(v&&a&&e.manuallyAnimateOnMount&&(v=!1),m.protectedKeys={...d},!m.isActive&&null===g||!h&&!m.prevProp||ai(h)||"boolean"==typeof h)continue;const b=Ko(m.prevProp,h);let y=b||p===i&&m.isActive&&!v&&f||t>u&&f,k=!1;const w=Array.isArray(h)?h:[h];let x=w.reduce(r(p),{});!1===g&&(x={});const{prevResolvedValues:E={}}=m,R={...E,...x},S=t=>{y=!0,c.has(t)&&(k=!0,c.delete(t)),m.needsAnimating[t]=!0;const n=e.getValue(t);n&&(n.liveStyle=!1)};for(const e in R){const t=x[e],n=E[e];if(d.hasOwnProperty(e))continue;let a=!1;a=Ro(t)&&Ro(n)?!Do(t,n):t!==n,a?null!=t?S(e):c.add(e):void 0!==t&&c.has(e)?S(e):m.protectedKeys[e]=!0}m.prevProp=h,m.prevResolvedValues=x,m.isActive&&(d={...d,...x}),a&&e.blockInitialAnimation&&(y=!1);const C=v&&b;y&&(!C||k)&&l.push(...w.map(t=>{const n={type:p};if("string"==typeof t&&a&&!C&&e.manuallyAnimateOnMount&&e.parent){const{parent:a}=e,r=_o(a,t);if(a.enteringChildren&&r){const{delayChildren:t}=r.transition||{};n.delay=Fo(a.enteringChildren,e,t)}}return{animation:t,options:n}}))}if(c.size){const t={};if("boolean"!=typeof o.initial){const n=_o(e,Array.isArray(o.initial)?o.initial[0]:o.initial);n&&n.transition&&(t.transition=n.transition)}c.forEach(n=>{const a=e.getBaseTarget(n),r=e.getValue(n);r&&(r.liveStyle=!0),t[n]=a??null}),l.push({animation:t})}let p=Boolean(l.length);return!a||!1!==o.initial&&o.initial!==o.animate||e.manuallyAnimateOnMount||(p=!1),a=!1,p?t(l):Promise.resolve()}return{animateChanges:i,setActive:function(t,a){var r;if(n[t].isActive===a)return Promise.resolve();null==(r=e.variantChildren)||r.forEach(e=>{var n;return null==(n=e.animationState)?void 0:n.setActive(t,a)}),n[t].isActive=a;const o=i(t);for(const e in n)n[e].protectedKeys={};return o},setAnimateFunction:function(n){t=n(e)},getState:()=>n,reset:()=>{n=Jo()}}}function Ko(e,t){return"string"==typeof t?t!==e:!!Array.isArray(t)&&!Do(t,e)}function qo(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Jo(){return{animate:qo(!0),whileInView:qo(),whileHover:qo(),whileTap:qo(),whileDrag:qo(),whileFocus:qo(),exit:qo()}}class Yo{constructor(e){this.isMounted=!1,this.node=e}update(){}}let Xo=0;const Qo={animation:{Feature:class extends Yo{constructor(e){super(e),e.animationState||(e.animationState=Ho(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();ai(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),null==(e=this.unmountControls)||e.call(this)}}},exit:{Feature:class extends Yo{constructor(){super(...arguments),this.id=Xo++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:n}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===n)return;const a=this.node.animationState.setActive("exit",!e);t&&!e&&a.then(()=>{t(this.id)})}mount(){const{register:e,onExitComplete:t}=this.node.presenceContext||{};t&&t(this.id),e&&(this.unmount=e(this.id))}unmount(){}}}};function Zo(e,t,n,a={passive:!0}){return e.addEventListener(t,n,a),()=>e.removeEventListener(t,n)}function es(e){return{point:{x:e.pageX,y:e.pageY}}}function ts(e,t,n,a){return Zo(e,t,(e=>t=>$r(t)&&e(t,es(t)))(n),a)}function ns(e){return e.max-e.min}function as(e,t,n,a=.5){e.origin=a,e.originPoint=vn(t.min,t.max,e.origin),e.scale=ns(n)/ns(t),e.translate=vn(n.min,n.max,e.origin)-e.originPoint,(e.scale>=.9999&&e.scale<=1.0001||isNaN(e.scale))&&(e.scale=1),(e.translate>=-.01&&e.translate<=.01||isNaN(e.translate))&&(e.translate=0)}function rs(e,t,n,a){as(e.x,t.x,n.x,a?a.originX:void 0),as(e.y,t.y,n.y,a?a.originY:void 0)}function is(e,t,n){e.min=n.min+t.min,e.max=e.min+ns(t)}function os(e,t,n){e.min=t.min-n.min,e.max=e.min+ns(t)}function ss(e,t,n){os(e.x,t.x,n.x),os(e.y,t.y,n.y)}function ls(e){return[e("x"),e("y")]}const cs=({current:e})=>e?e.ownerDocument.defaultView:null,ds=(e,t)=>Math.abs(e-t);class us{constructor(e,t,{transformPagePoint:n,contextWindow:a=window,dragSnapToOrigin:r=!1,distanceThreshold:i=3}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!this.lastMoveEvent||!this.lastMoveEventInfo)return;const e=hs(this.lastMoveEventInfo,this.history),t=null!==this.startEvent,n=function(e,t){const n=ds(e.x,t.x),a=ds(e.y,t.y);return Math.sqrt(n**2+a**2)}(e.offset,{x:0,y:0})>=this.distanceThreshold;if(!t&&!n)return;const{point:a}=e,{timestamp:r}=Nt;this.history.push({...a,timestamp:r});const{onStart:i,onMove:o}=this.handlers;t||(i&&i(this.lastMoveEvent,e),this.startEvent=this.lastMoveEvent),o&&o(this.lastMoveEvent,e)},this.handlePointerMove=(e,t)=>{this.lastMoveEvent=e,this.lastMoveEventInfo=ps(t,this.transformPagePoint),Ct.update(this.updatePoint,!0)},this.handlePointerUp=(e,t)=>{this.end();const{onEnd:n,onSessionEnd:a,resumeAnimation:r}=this.handlers;if(this.dragSnapToOrigin&&r&&r(),!this.lastMoveEvent||!this.lastMoveEventInfo)return;const i=hs("pointercancel"===e.type?this.lastMoveEventInfo:ps(t,this.transformPagePoint),this.history);this.startEvent&&n&&n(e,i),a&&a(e,i)},!$r(e))return;this.dragSnapToOrigin=r,this.handlers=t,this.transformPagePoint=n,this.distanceThreshold=i,this.contextWindow=a||window;const o=ps(es(e),this.transformPagePoint),{point:s}=o,{timestamp:l}=Nt;this.history=[{...s,timestamp:l}];const{onSessionStart:c}=t;c&&c(e,hs(o,this.history)),this.removeListeners=nt(ts(this.contextWindow,"pointermove",this.handlePointerMove),ts(this.contextWindow,"pointerup",this.handlePointerUp),ts(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),$t(this.updatePoint)}}function ps(e,t){return t?{point:t(e.point)}:e}function ms(e,t){return{x:e.x-t.x,y:e.y-t.y}}function hs({point:e},t){return{point:e,delta:ms(e,gs(t)),offset:ms(e,fs(t)),velocity:vs(t,.1)}}function fs(e){return e[0]}function gs(e){return e[e.length-1]}function vs(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,a=null;const r=gs(e);for(;n>=0&&(a=e[n],!(r.timestamp-a.timestamp>it(t)));)n--;if(!a)return{x:0,y:0};const i=ot(r.timestamp-a.timestamp);if(0===i)return{x:0,y:0};const o={x:(r.x-a.x)/i,y:(r.y-a.y)/i};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}function bs(e,t,n){return{min:void 0!==t?e.min+t:void 0,max:void 0!==n?e.max+n-(e.max-e.min):void 0}}function ys(e,t){let n=t.min-e.min,a=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,a]=[a,n]),{min:n,max:a}}const ks=.35;function ws(e,t,n){return{min:xs(e,t),max:xs(e,n)}}function xs(e,t){return"number"==typeof e?e:e[t]||0}const Es=new WeakMap;class _s{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic={x:{min:0,max:0},y:{min:0,max:0}},this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:t=!1,distanceThreshold:n}={}){const{presenceContext:a}=this.visualElement;if(a&&!1===a.isPresent)return;const{dragSnapToOrigin:r}=this.getProps();this.panSession=new us(e,{onSessionStart:e=>{const{dragSnapToOrigin:n}=this.getProps();n?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(es(e).point)},onStart:(e,t)=>{const{drag:n,dragPropagation:a,onDragStart:r}=this.getProps();if(n&&!a&&(this.openDragLock&&this.openDragLock(),this.openDragLock="x"===(i=n)||"y"===i?Er[i]?null:(Er[i]=!0,()=>{Er[i]=!1}):Er.x||Er.y?null:(Er.x=Er.y=!0,()=>{Er.x=Er.y=!1}),!this.openDragLock))return;var i;this.latestPointerEvent=e,this.latestPanInfo=t,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ls(e=>{let t=this.getAxisMotionValue(e).get()||0;if(Qt.test(t)){const{projection:n}=this.visualElement;if(n&&n.layout){const a=n.layout.layoutBox[e];if(a){t=ns(a)*(parseFloat(t)/100)}}}this.originPoint[e]=t}),r&&Ct.postRender(()=>r(e,t)),$o(this.visualElement,"transform");const{animationState:o}=this.visualElement;o&&o.setActive("whileDrag",!0)},onMove:(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t;const{dragPropagation:n,dragDirectionLock:a,onDirectionLock:r,onDrag:i}=this.getProps();if(!n&&!this.openDragLock)return;const{offset:o}=t;if(a&&null===this.currentDirection)return this.currentDirection=function(e,t=10){let n=null;Math.abs(e.y)>t?n="y":Math.abs(e.x)>t&&(n="x");return n}(o),void(null!==this.currentDirection&&r&&r(this.currentDirection));this.updateAxis("x",t.point,o),this.updateAxis("y",t.point,o),this.visualElement.render(),i&&i(e,t)},onSessionEnd:(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t,this.stop(e,t),this.latestPointerEvent=null,this.latestPanInfo=null},resumeAnimation:()=>ls(e=>{var t;return"paused"===this.getAnimationState(e)&&(null==(t=this.getAxisMotionValue(e).animation)?void 0:t.play())})},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:r,distanceThreshold:n,contextWindow:cs(this.visualElement)})}stop(e,t){const n=e||this.latestPointerEvent,a=t||this.latestPanInfo,r=this.isDragging;if(this.cancel(),!r||!a||!n)return;const{velocity:i}=a;this.startAnimation(i);const{onDragEnd:o}=this.getProps();o&&Ct.postRender(()=>o(n,a))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:n}=this.getProps();!n&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,n){const{drag:a}=this.getProps();if(!n||!Rs(e,a,this.currentDirection))return;const r=this.getAxisMotionValue(e);let i=this.originPoint[e]+n[e];this.constraints&&this.constraints[e]&&(i=function(e,{min:t,max:n},a){return void 0!==t&&e<t?e=a?vn(t,e,a.min):Math.max(e,t):void 0!==n&&e>n&&(e=a?vn(n,e,a.max):Math.min(e,n)),e}(i,this.constraints[e],this.elastic[e])),r.set(i)}resolveConstraints(){var e;const{dragConstraints:t,dragElastic:n}=this.getProps(),a=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):null==(e=this.visualElement.projection)?void 0:e.layout,r=this.constraints;t&&Bi(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):this.constraints=!(!t||!a)&&function(e,{top:t,left:n,bottom:a,right:r}){return{x:bs(e.x,n,r),y:bs(e.y,t,a)}}(a.layoutBox,t),this.elastic=function(e=ks){return!1===e?e=0:!0===e&&(e=ks),{x:ws(e,"left","right"),y:ws(e,"top","bottom")}}(n),r!==this.constraints&&a&&this.constraints&&!this.hasMutatedConstraints&&ls(e=>{!1!==this.constraints&&this.getAxisMotionValue(e)&&(this.constraints[e]=function(e,t){const n={};return void 0!==t.min&&(n.min=t.min-e.min),void 0!==t.max&&(n.max=t.max-e.min),n}(a.layoutBox[e],this.constraints[e]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!Bi(e))return!1;const n=e.current,{projection:a}=this.visualElement;if(!a||!a.layout)return!1;const r=function(e,t,n){const a=uo(e,n),{scroll:r}=t;return r&&(so(a.x,r.offset.x),so(a.y,r.offset.y)),a}(n,a.root,this.visualElement.getTransformPagePoint());let i=function(e,t){return{x:ys(e.x,t.x),y:ys(e.y,t.y)}}(a.layout.layoutBox,r);if(t){const e=t(function({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}(i));this.hasMutatedConstraints=!!e,e&&(i=Ji(e))}return i}startAnimation(e){const{drag:t,dragMomentum:n,dragElastic:a,dragTransition:r,dragSnapToOrigin:i,onDragTransitionEnd:o}=this.getProps(),s=this.constraints||{},l=ls(o=>{if(!Rs(o,t,this.currentDirection))return;let l=s&&s[o]||{};i&&(l={min:0,max:0});const c=a?200:1e6,d=a?40:1e7,u={type:"inertia",velocity:n?e[o]:0,bounceStiffness:c,bounceDamping:d,timeConstant:750,restDelta:1,restSpeed:10,...r,...l};return this.startAxisValueAnimation(o,u)});return Promise.all(l).then(o)}startAxisValueAnimation(e,t){const n=this.getAxisMotionValue(e);return $o(this.visualElement,e),n.start(Oo(e,n,0,t,this.visualElement,!1))}stopAnimation(){ls(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){ls(e=>{var t;return null==(t=this.getAxisMotionValue(e).animation)?void 0:t.pause()})}getAnimationState(e){var t;return null==(t=this.getAxisMotionValue(e).animation)?void 0:t.state}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,n=this.visualElement.getProps(),a=n[t];return a||this.visualElement.getValue(e,(n.initial?n.initial[e]:void 0)||0)}snapToCursor(e){ls(t=>{const{drag:n}=this.getProps();if(!Rs(t,n,this.currentDirection))return;const{projection:a}=this.visualElement,r=this.getAxisMotionValue(t);if(a&&a.layout){const{min:n,max:i}=a.layout.layoutBox[t];r.set(e[t]-vn(n,i,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:n}=this.visualElement;if(!Bi(t)||!n||!this.constraints)return;this.stopAnimation();const a={x:0,y:0};ls(e=>{const t=this.getAxisMotionValue(e);if(t&&!1!==this.constraints){const n=t.get();a[e]=function(e,t){let n=.5;const a=ns(e),r=ns(t);return r>a?n=at(t.min,t.max-a,e.min):a>r&&(n=at(e.min,e.max-r,t.min)),qe(0,1,n)}({min:n,max:n},this.constraints[e])}});const{transformTemplate:r}=this.visualElement.getProps();this.visualElement.current.style.transform=r?r({},""):"none",n.root&&n.root.updateScroll(),n.updateLayout(),this.resolveConstraints(),ls(t=>{if(!Rs(t,e,null))return;const n=this.getAxisMotionValue(t),{min:r,max:i}=this.constraints[t];n.set(vn(r,i,a[t]))})}addListeners(){if(!this.visualElement.current)return;Es.set(this.visualElement,this);const e=ts(this.visualElement.current,"pointerdown",e=>{const{drag:t,dragListener:n=!0}=this.getProps();t&&n&&this.start(e)}),t=()=>{const{dragConstraints:e}=this.getProps();Bi(e)&&e.current&&(this.constraints=this.resolveRefConstraints())},{projection:n}=this.visualElement,a=n.addEventListener("measure",t);n&&!n.layout&&(n.root&&n.root.updateScroll(),n.updateLayout()),Ct.read(t);const r=Zo(window,"resize",()=>this.scalePositionWithinConstraints()),i=n.addEventListener("didUpdate",({delta:e,hasLayoutChanged:t})=>{this.isDragging&&t&&(ls(t=>{const n=this.getAxisMotionValue(t);n&&(this.originPoint[t]+=e[t].translate,n.set(n.get()+e[t].translate))}),this.visualElement.render())});return()=>{r(),e(),a(),i&&i()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:n=!1,dragPropagation:a=!1,dragConstraints:r=!1,dragElastic:i=ks,dragMomentum:o=!0}=e;return{...e,drag:t,dragDirectionLock:n,dragPropagation:a,dragConstraints:r,dragElastic:i,dragMomentum:o}}}function Rs(e,t,n){return!(!0!==t&&t!==e||null!==n&&n!==e)}const Ss=e=>(t,n)=>{e&&Ct.postRender(()=>e(t,n))};const Cs={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function $s(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}const Ns={correct:(e,t)=>{if(!t.target)return e;if("string"==typeof e){if(!Zt.test(e))return e;e=parseFloat(e)}return`${$s(e,t.target.x)}% ${$s(e,t.target.y)}%`}},Ts={correct:(e,{treeScale:t,projectionDelta:n})=>{const a=e,r=hn.parse(e);if(r.length>5)return a;const i=hn.createTransformer(e),o="number"!=typeof r[0]?1:0,s=n.x.scale*t.x,l=n.y.scale*t.y;r[0+o]/=s,r[1+o]/=l;const c=vn(s,l,.5);return"number"==typeof r[2+o]&&(r[2+o]/=c),"number"==typeof r[3+o]&&(r[3+o]/=c),i(r)}};let Ms=!1;class zs extends t.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:n,layoutId:a}=this.props,{projection:r}=e;!function(e){for(const t in e)ui[t]=e[t],Ot(t)&&(ui[t].isCSSVariable=!0)}(As),r&&(t.group&&t.group.add(r),n&&n.register&&a&&n.register(r),Ms&&r.root.didUpdate(),r.addEventListener("animationComplete",()=>{this.safeToRemove()}),r.setOptions({...r.options,onExitComplete:()=>this.safeToRemove()})),Cs.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:n,drag:a,isPresent:r}=this.props,{projection:i}=n;return i?(i.isPresent=r,Ms=!0,a||e.layoutDependency!==t||void 0===t||e.isPresent!==r?i.willUpdate():this.safeToRemove(),e.isPresent!==r&&(r?i.promote():i.relegate()||Ct.postRender(()=>{const e=i.getStack();e&&e.members.length||this.safeToRemove()})),null):null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),xr.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:n}=this.props,{projection:a}=e;Ms=!0,a&&(a.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(a),n&&n.deregister&&n.deregister(a))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function Ls(e){const[n,a]=Gr(),r=t.useContext(Ie);return De.jsx(zs,{...e,layoutGroup:r,switchLayoutGroup:t.useContext(Wi),isPresent:n,safeToRemove:a})}const As={borderRadius:{...Ns,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:Ns,borderTopRightRadius:Ns,borderBottomLeftRadius:Ns,borderBottomRightRadius:Ns,boxShadow:Ts};const Os=(e,t)=>e.depth-t.depth;class Ps{constructor(){this.children=[],this.isDirty=!1}add(e){He(this.children,e),this.isDirty=!0}remove(e){Ke(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(Os),this.isDirty=!1,this.children.forEach(e)}}const js=["TopLeft","TopRight","BottomLeft","BottomRight"],Fs=js.length,Bs=e=>"string"==typeof e?parseFloat(e):e,Ds=e=>"number"==typeof e||Zt.test(e);function Is(e,t){return void 0!==e[t]?e[t]:e.borderRadius}const Vs=Us(0,.5,vt),Ws=Us(.5,.95,et);function Us(e,t,n){return a=>a<e?0:a>t?1:n(at(e,t,a))}function Gs(e,t){e.min=t.min,e.max=t.max}function Hs(e,t){Gs(e.x,t.x),Gs(e.y,t.y)}function Ks(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}function qs(e,t,n,a,r){return e=to(e-=t,1/n,a),void 0!==r&&(e=to(e,1/r,a)),e}function Js(e,t,[n,a,r],i,o){!function(e,t=0,n=1,a=.5,r,i=e,o=e){Qt.test(t)&&(t=parseFloat(t),t=vn(o.min,o.max,t/100)-o.min);if("number"!=typeof t)return;let s=vn(i.min,i.max,a);e===i&&(s-=t),e.min=qs(e.min,t,n,s,r),e.max=qs(e.max,t,n,s,r)}(e,t[n],t[a],t[r],t.scale,i,o)}const Ys=["x","scaleX","originX"],Xs=["y","scaleY","originY"];function Qs(e,t,n,a){Js(e.x,t,Ys,n?n.x:void 0,a?a.x:void 0),Js(e.y,t,Xs,n?n.y:void 0,a?a.y:void 0)}function Zs(e){return 0===e.translate&&1===e.scale}function el(e){return Zs(e.x)&&Zs(e.y)}function tl(e,t){return e.min===t.min&&e.max===t.max}function nl(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function al(e,t){return nl(e.x,t.x)&&nl(e.y,t.y)}function rl(e){return ns(e.x)/ns(e.y)}function il(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}class ol{constructor(){this.members=[]}add(e){He(this.members,e),e.scheduleRender()}remove(e){if(Ke(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const e=this.members[this.members.length-1];e&&this.promote(e)}}relegate(e){const t=this.members.findIndex(t=>e===t);if(0===t)return!1;let n;for(let a=t;a>=0;a--){const e=this.members[a];if(!1!==e.isPresent){n=e;break}}return!!n&&(this.promote(n),!0)}promote(e,t){const n=this.lead;if(e!==n&&(this.prevLead=n,this.lead=e,e.show(),n)){n.instance&&n.scheduleRender(),e.scheduleRender(),e.resumeFrom=n,t&&(e.resumeFrom.preserveOpacity=!0),n.snapshot&&(e.snapshot=n.snapshot,e.snapshot.latestValues=n.animationValues||n.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:a}=e.options;!1===a&&n.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:t,resumingFrom:n}=e;t.onExitComplete&&t.onExitComplete(),n&&n.options.onExitComplete&&n.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}const sl=["","X","Y","Z"];let ll=0;function cl(e,t,n,a){const{latestValues:r}=t;r[e]&&(n[e]=r[e],t.setStaticValue(e,0),a&&(a[e]=0))}function dl(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;const{visualElement:t}=e.options;if(!t)return;const n=No(t);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:t,layoutId:a}=e.options;window.MotionCancelOptimisedAnimation(n,"transform",Ct,!(t||a))}const{parent:a}=e;a&&!a.hasCheckedOptimisedAppear&&dl(a)}function ul({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:a,resetTransform:r}){return class{constructor(e={},n=(null==t?void 0:t())){this.id=ll++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(hl),this.nodes.forEach(wl),this.nodes.forEach(xl),this.nodes.forEach(fl)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=e,this.root=n?n.root||n:this,this.path=n?[...n.path,n]:[],this.parent=n,this.depth=n?n.depth+1:0;for(let t=0;t<this.path.length;t++)this.path[t].shouldResetTransform=!0;this.root===this&&(this.nodes=new Ps)}addEventListener(e,t){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new rt),this.eventHandlers.get(e).add(t)}notifyListeners(e,...t){const n=this.eventHandlers.get(e);n&&n.notify(...t)}hasListeners(e){return this.eventHandlers.has(e)}mount(t){if(this.instance)return;var n;this.isSVG=Or(t)&&!(Or(n=t)&&"svg"===n.tagName),this.instance=t;const{layoutId:a,layout:r,visualElement:i}=this.options;if(i&&!i.current&&i.mount(t),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(r||a)&&(this.isLayoutDirty=!0),e){let n,a=0;const r=()=>this.root.updateBlockedByResize=!1;Ct.read(()=>{a=window.innerWidth}),e(t,()=>{const e=window.innerWidth;e!==a&&(a=e,this.root.updateBlockedByResize=!0,n&&n(),n=function(e,t){const n=Lt.now(),a=({timestamp:r})=>{const i=r-n;i>=t&&($t(a),e(i-t))};return Ct.setup(a,!0),()=>$t(a)}(r,250),Cs.hasAnimatedSinceResize&&(Cs.hasAnimatedSinceResize=!1,this.nodes.forEach(kl)))})}a&&this.root.registerSharedNode(a,this),!1!==this.options.animate&&i&&(a||r)&&this.addEventListener("didUpdate",({delta:e,hasLayoutChanged:t,hasRelativeLayoutChanged:n,layout:a})=>{if(this.isTreeAnimationBlocked())return this.target=void 0,void(this.relativeTarget=void 0);const r=this.options.transition||i.getDefaultTransition()||$l,{onLayoutAnimationStart:o,onLayoutAnimationComplete:s}=i.getProps(),l=!this.targetLayout||!al(this.targetLayout,a),c=!t&&n;if(this.options.layoutRoot||this.resumeFrom||c||t&&(l||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const t={...tr(r,"layout"),onPlay:o,onComplete:s};(i.shouldReduceMotion||this.options.layoutRoot)&&(t.delay=0,t.type=!1),this.startAnimation(t),this.setAnimationOrigin(e,c)}else t||kl(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=a})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const e=this.getStack();e&&e.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),$t(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(El),this.animationId++)}getTransformTemplate(){const{visualElement:e}=this.options;return e&&e.getProps().transformTemplate}willUpdate(e=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked())return void(this.options.onExitComplete&&this.options.onExitComplete());if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&dl(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let r=0;r<this.path.length;r++){const e=this.path[r];e.shouldResetTransform=!0,e.updateScroll("snapshot"),e.options.layoutRoot&&e.willUpdate(!1)}const{layoutId:t,layout:n}=this.options;if(void 0===t&&!n)return;const a=this.getTransformTemplate();this.prevTransformTemplateValue=a?a(this.latestValues,""):void 0,this.updateSnapshot(),e&&this.notifyListeners("willUpdate")}update(){this.updateScheduled=!1;if(this.isUpdateBlocked())return this.unblockUpdate(),this.clearAllSnapshots(),void this.nodes.forEach(vl);if(this.animationId<=this.animationCommitId)return void this.nodes.forEach(bl);this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(yl),this.nodes.forEach(pl),this.nodes.forEach(ml)):this.nodes.forEach(bl),this.clearAllSnapshots();const e=Lt.now();Nt.delta=qe(0,1e3/60,e-Nt.timestamp),Nt.timestamp=e,Nt.isProcessing=!0,Tt.update.process(Nt),Tt.preRender.process(Nt),Tt.render.process(Nt),Nt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,xr.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(gl),this.sharedNodes.forEach(_l)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Ct.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Ct.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){!this.snapshot&&this.instance&&(this.snapshot=this.measure(),!this.snapshot||ns(this.snapshot.measuredBox.x)||ns(this.snapshot.measuredBox.y)||(this.snapshot=void 0))}updateLayout(){if(!this.instance)return;if(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead()||this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let n=0;n<this.path.length;n++){this.path[n].updateScroll()}const e=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected={x:{min:0,max:0},y:{min:0,max:0}},this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:t}=this.options;t&&t.notify("LayoutMeasure",this.layout.layoutBox,e?e.layoutBox:void 0)}updateScroll(e="measure"){let t=Boolean(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===e&&(t=!1),t&&this.instance){const t=a(this.instance);this.scroll={animationId:this.root.animationId,phase:e,isRoot:t,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:t}}}resetTransform(){if(!r)return;const e=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,t=this.projectionDelta&&!el(this.projectionDelta),n=this.getTransformTemplate(),a=n?n(this.latestValues,""):void 0,i=a!==this.prevTransformTemplateValue;e&&this.instance&&(t||Qi(this.latestValues)||i)&&(r(this.instance,a),this.shouldResetTransform=!1,this.scheduleRender())}measure(e=!0){const t=this.measurePageBox();let n=this.removeElementScroll(t);var a;return e&&(n=this.removeTransform(n)),Ml((a=n).x),Ml(a.y),{animationId:this.root.animationId,measuredBox:t,layoutBox:n,latestValues:{},source:this.id}}measurePageBox(){var e;const{visualElement:t}=this.options;if(!t)return{x:{min:0,max:0},y:{min:0,max:0}};const n=t.measureViewportBox();if(!((null==(e=this.scroll)?void 0:e.wasRoot)||this.path.some(Ll))){const{scroll:e}=this.root;e&&(so(n.x,e.offset.x),so(n.y,e.offset.y))}return n}removeElementScroll(e){var t;const n={x:{min:0,max:0},y:{min:0,max:0}};if(Hs(n,e),null==(t=this.scroll)?void 0:t.wasRoot)return n;for(let a=0;a<this.path.length;a++){const t=this.path[a],{scroll:r,options:i}=t;t!==this.root&&r&&i.layoutScroll&&(r.wasRoot&&Hs(n,e),so(n.x,r.offset.x),so(n.y,r.offset.y))}return n}applyTransform(e,t=!1){const n={x:{min:0,max:0},y:{min:0,max:0}};Hs(n,e);for(let a=0;a<this.path.length;a++){const e=this.path[a];!t&&e.options.layoutScroll&&e.scroll&&e!==e.root&&co(n,{x:-e.scroll.offset.x,y:-e.scroll.offset.y}),Qi(e.latestValues)&&co(n,e.latestValues)}return Qi(this.latestValues)&&co(n,this.latestValues),n}removeTransform(e){const t={x:{min:0,max:0},y:{min:0,max:0}};Hs(t,e);for(let n=0;n<this.path.length;n++){const e=this.path[n];if(!e.instance)continue;if(!Qi(e.latestValues))continue;Xi(e.latestValues)&&e.updateSnapshot();const a=po();Hs(a,e.measurePageBox()),Qs(t,e.latestValues,e.snapshot?e.snapshot.layoutBox:void 0,a)}return Qi(this.latestValues)&&Qs(t,this.latestValues),t}setTargetDelta(e){this.targetDelta=e,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(e){this.options={...this.options,...e,crossfade:void 0===e.crossfade||e.crossfade}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Nt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(e=!1){var t;const n=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=n.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=n.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=n.isSharedProjectionDirty);const a=Boolean(this.resumingFrom)||this!==n;if(!(e||a&&this.isSharedProjectionDirty||this.isProjectionDirty||(null==(t=this.parent)?void 0:t.isProjectionDirty)||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:r,layoutId:i}=this.options;if(!this.layout||!r&&!i)return;this.resolvedRelativeTargetAt=Nt.timestamp;const o=this.getClosestProjectingParent();var s,l,c;(o&&this.linkedParentVersion!==o.layoutVersion&&!o.options.layoutRoot&&this.removeRelativeTarget(),this.targetDelta||this.relativeTarget||(o&&o.layout?this.createRelativeTarget(o,this.layout.layoutBox,o.layout.layoutBox):this.removeRelativeTarget()),this.relativeTarget||this.targetDelta)&&(this.target||(this.target={x:{min:0,max:0},y:{min:0,max:0}},this.targetWithTransforms={x:{min:0,max:0},y:{min:0,max:0}}),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),s=this.target,l=this.relativeTarget,c=this.relativeParent.target,is(s.x,l.x,c.x),is(s.y,l.y,c.y)):this.targetDelta?(Boolean(this.resumingFrom)?this.target=this.applyTransform(this.layout.layoutBox):Hs(this.target,this.layout.layoutBox),ro(this.target,this.targetDelta)):Hs(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,o&&Boolean(o.resumingFrom)===Boolean(this.resumingFrom)&&!o.options.layoutScroll&&o.target&&1!==this.animationProgress?this.createRelativeTarget(o,this.target,o.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(this.parent&&!Xi(this.parent.latestValues)&&!Zi(this.parent.latestValues))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return Boolean((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(e,t,n){this.relativeParent=e,this.linkedParentVersion=e.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget={x:{min:0,max:0},y:{min:0,max:0}},this.relativeTargetOrigin={x:{min:0,max:0},y:{min:0,max:0}},ss(this.relativeTargetOrigin,t,n),Hs(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var e;const t=this.getLead(),n=Boolean(this.resumingFrom)||this!==t;let a=!0;if((this.isProjectionDirty||(null==(e=this.parent)?void 0:e.isProjectionDirty))&&(a=!1),n&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(a=!1),this.resolvedRelativeTargetAt===Nt.timestamp&&(a=!1),a)return;const{layout:r,layoutId:i}=this.options;if(this.isTreeAnimating=Boolean(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!r&&!i)return;Hs(this.layoutCorrected,this.layout.layoutBox);const o=this.treeScale.x,s=this.treeScale.y;!function(e,t,n,a=!1){const r=n.length;if(!r)return;let i,o;t.x=t.y=1;for(let s=0;s<r;s++){i=n[s],o=i.projectionDelta;const{visualElement:r}=i.options;r&&r.props.style&&"contents"===r.props.style.display||(a&&i.options.layoutScroll&&i.scroll&&i!==i.root&&co(e,{x:-i.scroll.offset.x,y:-i.scroll.offset.y}),o&&(t.x*=o.x.scale,t.y*=o.y.scale,ro(e,o)),a&&Qi(i.latestValues)&&co(e,i.latestValues))}t.x<oo&&t.x>io&&(t.x=1),t.y<oo&&t.y>io&&(t.y=1)}(this.layoutCorrected,this.treeScale,this.path,n),!t.layout||t.target||1===this.treeScale.x&&1===this.treeScale.y||(t.target=t.layout.layoutBox,t.targetWithTransforms={x:{min:0,max:0},y:{min:0,max:0}});const{target:l}=t;l?(this.projectionDelta&&this.prevProjectionDelta?(Ks(this.prevProjectionDelta.x,this.projectionDelta.x),Ks(this.prevProjectionDelta.y,this.projectionDelta.y)):this.createProjectionDeltas(),rs(this.projectionDelta,this.layoutCorrected,l,this.latestValues),this.treeScale.x===o&&this.treeScale.y===s&&il(this.projectionDelta.x,this.prevProjectionDelta.x)&&il(this.projectionDelta.y,this.prevProjectionDelta.y)||(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",l))):this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender())}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(e=!0){var t;if(null==(t=this.options.visualElement)||t.scheduleRender(),e){const e=this.getStack();e&&e.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}},this.projectionDelta={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}},this.projectionDeltaWithTransform={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}}}setAnimationOrigin(e,t=!1){const n=this.snapshot,a=n?n.latestValues:{},r={...this.latestValues},i={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}};this.relativeParent&&this.relativeParent.options.layoutRoot||(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!t;const o={x:{min:0,max:0},y:{min:0,max:0}},s=(n?n.source:void 0)!==(this.layout?this.layout.source:void 0),l=this.getStack(),c=!l||l.members.length<=1,d=Boolean(s&&!c&&!0===this.options.crossfade&&!this.path.some(Cl));let u;this.animationProgress=0,this.mixTargetDelta=t=>{const n=t/1e3;var l,p,m,h,f,g;Rl(i.x,e.x,n),Rl(i.y,e.y,n),this.setTargetDelta(i),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(ss(o,this.layout.layoutBox,this.relativeParent.layout.layoutBox),m=this.relativeTarget,h=this.relativeTargetOrigin,f=o,g=n,Sl(m.x,h.x,f.x,g),Sl(m.y,h.y,f.y,g),u&&(l=this.relativeTarget,p=u,tl(l.x,p.x)&&tl(l.y,p.y))&&(this.isProjectionDirty=!1),u||(u={x:{min:0,max:0},y:{min:0,max:0}}),Hs(u,this.relativeTarget)),s&&(this.animationValues=r,function(e,t,n,a,r,i){r?(e.opacity=vn(0,n.opacity??1,Vs(a)),e.opacityExit=vn(t.opacity??1,0,Ws(a))):i&&(e.opacity=vn(t.opacity??1,n.opacity??1,a));for(let o=0;o<Fs;o++){const r=`border${js[o]}Radius`;let i=Is(t,r),s=Is(n,r);void 0===i&&void 0===s||(i||(i=0),s||(s=0),0===i||0===s||Ds(i)===Ds(s)?(e[r]=Math.max(vn(Bs(i),Bs(s),a),0),(Qt.test(s)||Qt.test(i))&&(e[r]+="%")):e[r]=s)}(t.rotate||n.rotate)&&(e.rotate=vn(t.rotate||0,n.rotate||0,a))}(r,a,this.latestValues,n,d,c)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=n},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(e){var t,n,a;this.notifyListeners("animationStart"),null==(t=this.currentAnimation)||t.stop(),null==(a=null==(n=this.resumingFrom)?void 0:n.currentAnimation)||a.stop(),this.pendingAnimation&&($t(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Ct.update(()=>{Cs.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=wr(0)),this.currentAnimation=function(e,t,n){const a=Pr(e)?e:wr(e);return a.start(Oo("",a,t,n)),a.animation}(this.motionValue,[0,1e3],{...e,velocity:0,isSync:!0,onUpdate:t=>{this.mixTargetDelta(t),e.onUpdate&&e.onUpdate(t)},onStop:()=>{},onComplete:()=>{e.onComplete&&e.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const e=this.getStack();e&&e.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(1e3),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const e=this.getLead();let{targetWithTransforms:t,target:n,layout:a,latestValues:r}=e;if(t&&n&&a){if(this!==e&&this.layout&&a&&zl(this.options.animationType,this.layout.layoutBox,a.layoutBox)){n=this.target||{x:{min:0,max:0},y:{min:0,max:0}};const t=ns(this.layout.layoutBox.x);n.x.min=e.target.x.min,n.x.max=n.x.min+t;const a=ns(this.layout.layoutBox.y);n.y.min=e.target.y.min,n.y.max=n.y.min+a}Hs(t,n),co(t,r),rs(this.projectionDeltaWithTransform,this.layoutCorrected,t,r)}}registerSharedNode(e,t){this.sharedNodes.has(e)||this.sharedNodes.set(e,new ol);this.sharedNodes.get(e).add(t);const n=t.options.initialPromotionConfig;t.promote({transition:n?n.transition:void 0,preserveFollowOpacity:n&&n.shouldPreserveFollowOpacity?n.shouldPreserveFollowOpacity(t):void 0})}isLead(){const e=this.getStack();return!e||e.lead===this}getLead(){var e;const{layoutId:t}=this.options;return t&&(null==(e=this.getStack())?void 0:e.lead)||this}getPrevLead(){var e;const{layoutId:t}=this.options;return t?null==(e=this.getStack())?void 0:e.prevLead:void 0}getStack(){const{layoutId:e}=this.options;if(e)return this.root.sharedNodes.get(e)}promote({needsReset:e,transition:t,preserveFollowOpacity:n}={}){const a=this.getStack();a&&a.promote(this,n),e&&(this.projectionDelta=void 0,this.needsReset=!0),t&&this.setOptions({transition:t})}relegate(){const e=this.getStack();return!!e&&e.relegate(this)}resetSkewAndRotation(){const{visualElement:e}=this.options;if(!e)return;let t=!1;const{latestValues:n}=e;if((n.z||n.rotate||n.rotateX||n.rotateY||n.rotateZ||n.skewX||n.skewY)&&(t=!0),!t)return;const a={};n.z&&cl("z",e,a,this.animationValues);for(let r=0;r<sl.length;r++)cl(`rotate${sl[r]}`,e,a,this.animationValues),cl(`skew${sl[r]}`,e,a,this.animationValues);e.render();for(const r in a)e.setStaticValue(r,a[r]),this.animationValues&&(this.animationValues[r]=a[r]);e.scheduleRender()}applyProjectionStyles(e,t){if(!this.instance||this.isSVG)return;if(!this.isVisible)return void(e.visibility="hidden");const n=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,e.visibility="",e.opacity="",e.pointerEvents=Mi(null==t?void 0:t.pointerEvents)||"",void(e.transform=n?n(this.latestValues,""):"none");const a=this.getLead();if(!this.projectionDelta||!this.layout||!a.target)return this.options.layoutId&&(e.opacity=void 0!==this.latestValues.opacity?this.latestValues.opacity:1,e.pointerEvents=Mi(null==t?void 0:t.pointerEvents)||""),void(this.hasProjected&&!Qi(this.latestValues)&&(e.transform=n?n({},""):"none",this.hasProjected=!1));e.visibility="";const r=a.animationValues||a.latestValues;this.applyTransformsToTarget();let i=function(e,t,n){let a="";const r=e.x.translate/t.x,i=e.y.translate/t.y,o=(null==n?void 0:n.z)||0;if((r||i||o)&&(a=`translate3d(${r}px, ${i}px, ${o}px) `),1===t.x&&1===t.y||(a+=`scale(${1/t.x}, ${1/t.y}) `),n){const{transformPerspective:e,rotate:t,rotateX:r,rotateY:i,skewX:o,skewY:s}=n;e&&(a=`perspective(${e}px) ${a}`),t&&(a+=`rotate(${t}deg) `),r&&(a+=`rotateX(${r}deg) `),i&&(a+=`rotateY(${i}deg) `),o&&(a+=`skewX(${o}deg) `),s&&(a+=`skewY(${s}deg) `)}const s=e.x.scale*t.x,l=e.y.scale*t.y;return 1===s&&1===l||(a+=`scale(${s}, ${l})`),a||"none"}(this.projectionDeltaWithTransform,this.treeScale,r);n&&(i=n(r,i)),e.transform=i;const{x:o,y:s}=this.projectionDelta;e.transformOrigin=`${100*o.origin}% ${100*s.origin}% 0`,a.animationValues?e.opacity=a===this?r.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:r.opacityExit:e.opacity=a===this?void 0!==r.opacity?r.opacity:"":void 0!==r.opacityExit?r.opacityExit:0;for(const l in ui){if(void 0===r[l])continue;const{correct:t,applyTo:n,isCSSVariable:o}=ui[l],s="none"===i?r[l]:t(r[l],a);if(n){const t=n.length;for(let a=0;a<t;a++)e[n[a]]=s}else o?this.options.visualElement.renderState.vars[l]=s:e[l]=s}this.options.layoutId&&(e.pointerEvents=a===this?Mi(null==t?void 0:t.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(e=>{var t;return null==(t=e.currentAnimation)?void 0:t.stop()}),this.root.nodes.forEach(vl),this.root.sharedNodes.clear()}}}function pl(e){e.updateLayout()}function ml(e){var t;const n=(null==(t=e.resumeFrom)?void 0:t.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&n&&e.hasListeners("didUpdate")){const{layoutBox:t,measuredBox:a}=e.layout,{animationType:r}=e.options,i=n.source!==e.layout.source;"size"===r?ls(e=>{const a=i?n.measuredBox[e]:n.layoutBox[e],r=ns(a);a.min=t[e].min,a.max=a.min+r}):zl(r,n.layoutBox,t)&&ls(a=>{const r=i?n.measuredBox[a]:n.layoutBox[a],o=ns(t[a]);r.max=r.min+o,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[a].max=e.relativeTarget[a].min+o)});const o={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}};rs(o,t,n.layoutBox);const s={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}};i?rs(s,e.applyTransform(a,!0),n.measuredBox):rs(s,t,n.layoutBox);const l=!el(o);let c=!1;if(!e.resumeFrom){const a=e.getClosestProjectingParent();if(a&&!a.resumeFrom){const{snapshot:r,layout:i}=a;if(r&&i){const o={x:{min:0,max:0},y:{min:0,max:0}};ss(o,n.layoutBox,r.layoutBox);const s={x:{min:0,max:0},y:{min:0,max:0}};ss(s,t,i.layoutBox),al(o,s)||(c=!0),a.options.layoutRoot&&(e.relativeTarget=s,e.relativeTargetOrigin=o,e.relativeParent=a)}}}e.notifyListeners("didUpdate",{layout:t,snapshot:n,delta:s,layoutDelta:o,hasLayoutChanged:l,hasRelativeLayoutChanged:c})}else if(e.isLead()){const{onExitComplete:t}=e.options;t&&t()}e.options.transition=void 0}function hl(e){e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=Boolean(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function fl(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function gl(e){e.clearSnapshot()}function vl(e){e.clearMeasurements()}function bl(e){e.isLayoutDirty=!1}function yl(e){const{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function kl(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function wl(e){e.resolveTargetDelta()}function xl(e){e.calcProjection()}function El(e){e.resetSkewAndRotation()}function _l(e){e.removeLeadSnapshot()}function Rl(e,t,n){e.translate=vn(t.translate,0,n),e.scale=vn(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function Sl(e,t,n,a){e.min=vn(t.min,n.min,a),e.max=vn(t.max,n.max,a)}function Cl(e){return e.animationValues&&void 0!==e.animationValues.opacityExit}const $l={duration:.45,ease:[.4,0,.1,1]},Nl=e=>"undefined"!=typeof navigator&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),Tl=Nl("applewebkit/")&&!Nl("chrome/")?Math.round:et;function Ml(e){e.min=Tl(e.min),e.max=Tl(e.max)}function zl(e,t,n){return"position"===e||"preserve-aspect"===e&&(a=rl(t),r=rl(n),i=.2,!(Math.abs(a-r)<=i));var a,r,i}function Ll(e){var t;return e!==e.root&&(null==(t=e.scroll)?void 0:t.wasRoot)}const Al=ul({attachResizeListener:(e,t)=>Zo(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),Ol={current:void 0},Pl=ul({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Ol.current){const e=new Al({});e.mount(window),e.setOptions({layoutScroll:!0}),Ol.current=e}return Ol.current},resetTransform:(e,t)=>{e.style.transform=void 0!==t?t:"none"},checkIsScrollRoot:e=>Boolean("fixed"===window.getComputedStyle(e).position)}),jl={pan:{Feature:class extends Yo{constructor(){super(...arguments),this.removePointerDownListener=et}onPointerDown(e){this.session=new us(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:cs(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:n,onPanEnd:a}=this.node.getProps();return{onSessionStart:Ss(e),onStart:Ss(t),onMove:n,onEnd:(e,t)=>{delete this.session,a&&Ct.postRender(()=>a(e,t))}}}mount(){this.removePointerDownListener=ts(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}},drag:{Feature:class extends Yo{constructor(e){super(e),this.removeGroupControls=et,this.removeListeners=et,this.controls=new _s(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||et}unmount(){this.removeGroupControls(),this.removeListeners()}},ProjectionNode:Pl,MeasureLayout:Ls}};function Fl(e,t,n){const{props:a}=e;e.animationState&&a.whileHover&&e.animationState.setActive("whileHover","Start"===n);const r=a["onHover"+n];r&&Ct.postRender(()=>r(t,es(t)))}function Bl(e,t,n){const{props:a}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&a.whileTap&&e.animationState.setActive("whileTap","Start"===n);const r=a["onTap"+("End"===n?"":n)];r&&Ct.postRender(()=>r(t,es(t)))}const Dl=new WeakMap,Il=new WeakMap,Vl=e=>{const t=Dl.get(e.target);t&&t(e)},Wl=e=>{e.forEach(Vl)};function Ul(e,t,n){const a=function({root:e,...t}){const n=e||document;Il.has(n)||Il.set(n,{});const a=Il.get(n),r=JSON.stringify(t);return a[r]||(a[r]=new IntersectionObserver(Wl,{root:e,...t})),a[r]}(t);return Dl.set(e,n),a.observe(e),()=>{Dl.delete(e),a.unobserve(e)}}const Gl={some:0,all:1};const Hl={inView:{Feature:class extends Yo{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:a="some",once:r}=e,i={root:t?t.current:void 0,rootMargin:n,threshold:"number"==typeof a?a:Gl[a]};return Ul(this.node.current,i,e=>{const{isIntersecting:t}=e;if(this.isInView===t)return;if(this.isInView=t,r&&!t&&this.hasEnteredView)return;t&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",t);const{onViewportEnter:n,onViewportLeave:a}=this.node.getProps(),i=t?n:a;i&&i(e)})}mount(){this.startObserver()}update(){if("undefined"==typeof IntersectionObserver)return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(function({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}(e,t))&&this.startObserver()}unmount(){}}},tap:{Feature:class extends Yo{mount(){const{current:e}=this.node;e&&(this.unmount=Ar(e,(e,t)=>(Bl(this.node,t,"Start"),(e,{success:t})=>Bl(this.node,e,t?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}},focus:{Feature:class extends Yo{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch(t){e=!0}e&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=nt(Zo(this.node.current,"focus",()=>this.onFocus()),Zo(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}},hover:{Feature:class extends Yo{mount(){const{current:e}=this.node;e&&(this.unmount=function(e,t,n={}){const[a,r,i]=Rr(e,n),o=e=>{if(!Sr(e))return;const{target:n}=e,a=t(n,e);if("function"!=typeof a||!n)return;const i=e=>{Sr(e)&&(a(e),n.removeEventListener("pointerleave",i))};n.addEventListener("pointerleave",i,r)};return a.forEach(e=>{e.addEventListener("pointerenter",o,r)}),i}(e,(e,t)=>(Fl(this.node,t,"Start"),e=>Fl(this.node,e,"End"))))}unmount(){}}}},Kl=qi({...Qo,...Hl,...jl,...{layout:{ProjectionNode:Pl,MeasureLayout:Ls}}},Eo);var ql,Jl,Yl={exports:{}},Xl={};var Ql=(Jl||(Jl=1,Yl.exports=function(){if(ql)return Xl;ql=1;var e=t,n="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},a=e.useSyncExternalStore,r=e.useRef,i=e.useEffect,o=e.useMemo,s=e.useDebugValue;return Xl.useSyncExternalStoreWithSelector=function(e,t,l,c,d){var u=r(null);if(null===u.current){var p={hasValue:!1,value:null};u.current=p}else p=u.current;u=o(function(){function e(e){if(!i){if(i=!0,a=e,e=c(e),void 0!==d&&p.hasValue){var t=p.value;if(d(t,e))return r=t}return r=e}if(t=r,n(a,e))return t;var o=c(e);return void 0!==d&&d(t,o)?(a=e,t):(a=e,r=o)}var a,r,i=!1,o=void 0===l?null:l;return[function(){return e(t())},null===o?void 0:function(){return e(o())}]},[t,l,c,d]);var m=a(e,u[0],u[1]);return i(function(){p.hasValue=!0,p.value=m},[m]),s(m),m},Xl}()),Yl.exports);var Zl={notify(){},get:()=>[]};var ec=(()=>!("undefined"==typeof window||void 0===window.document||void 0===window.document.createElement))(),tc=(()=>"undefined"!=typeof navigator&&"ReactNative"===navigator.product)(),nc=(()=>ec||tc?Ne.useLayoutEffect:Ne.useEffect)(),ac=Symbol.for("react-redux-context"),rc="undefined"!=typeof globalThis?globalThis:{};function ic(){if(!Ne.createContext)return{};const e=rc[ac]??(rc[ac]=new Map);let t=e.get(Ne.createContext);return t||(t=Ne.createContext(null),e.set(Ne.createContext,t)),t}var oc=ic();var sc=function(e){const{children:t,context:n,serverState:a,store:r}=e,i=Ne.useMemo(()=>{const e=function(e){let t,n=Zl,a=0,r=!1;function i(){l.onStateChange&&l.onStateChange()}function o(){a++,t||(t=e.subscribe(i),n=function(){let e=null,t=null;return{clear(){e=null,t=null},notify(){(()=>{let t=e;for(;t;)t.callback(),t=t.next})()},get(){const t=[];let n=e;for(;n;)t.push(n),n=n.next;return t},subscribe(n){let a=!0;const r=t={callback:n,next:null,prev:t};return r.prev?r.prev.next=r:e=r,function(){a&&null!==e&&(a=!1,r.next?r.next.prev=r.prev:t=r.prev,r.prev?r.prev.next=r.next:e=r.next)}}}}())}function s(){a--,t&&0===a&&(t(),t=void 0,n.clear(),n=Zl)}const l={addNestedSub:function(e){o();const t=n.subscribe(e);let a=!1;return()=>{a||(a=!0,t(),s())}},notifyNestedSubs:function(){n.notify()},handleChangeWrapper:i,isSubscribed:function(){return r},trySubscribe:function(){r||(r=!0,o())},tryUnsubscribe:function(){r&&(r=!1,s())},getListeners:()=>n};return l}(r);return{store:r,subscription:e,getServerState:a?()=>a:void 0}},[r,a]),o=Ne.useMemo(()=>r.getState(),[r]);nc(()=>{const{subscription:e}=i;return e.onStateChange=e.notifyNestedSubs,e.trySubscribe(),o!==r.getState()&&e.notifyNestedSubs(),()=>{e.tryUnsubscribe(),e.onStateChange=void 0}},[i,o]);const s=n||oc;return Ne.createElement(s.Provider,{value:i},t)};function lc(e=oc){return function(){return Ne.useContext(e)}}var cc=lc();function dc(e=oc){const t=e===oc?cc:lc(e),n=()=>{const{store:e}=t();return e};return Object.assign(n,{withTypes:()=>n}),n}var uc=dc();function pc(e=oc){const t=e===oc?uc:dc(e),n=()=>t().dispatch;return Object.assign(n,{withTypes:()=>n}),n}var mc=pc(),hc=(e,t)=>e===t;function fc(e=oc){const t=e===oc?cc:lc(e),n=(e,n={})=>{const{equalityFn:a=hc}="function"==typeof n?{equalityFn:n}:n,r=t(),{store:i,subscription:o,getServerState:s}=r;Ne.useRef(!0);const l=Ne.useCallback({[e.name]:t=>e(t)}[e.name],[e]),c=Ql.useSyncExternalStoreWithSelector(o.addNestedSub,i.getState,s||i.getState,l,a);return Ne.useDebugValue(c),c};return Object.assign(n,{withTypes:()=>n}),n}var gc=fc(),vc=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(e){return this.listeners.add(e),this.onSubscribe(),()=>{this.listeners.delete(e),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}},bc={setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:e=>clearTimeout(e),setInterval:(e,t)=>setInterval(e,t),clearInterval:e=>clearInterval(e)},yc=new(r=class{constructor(){__privateAdd(this,n,bc),__privateAdd(this,a,!1)}setTimeoutProvider(e){__privateSet(this,n,e)}setTimeout(e,t){return __privateGet(this,n).setTimeout(e,t)}clearTimeout(e){__privateGet(this,n).clearTimeout(e)}setInterval(e,t){return __privateGet(this,n).setInterval(e,t)}clearInterval(e){__privateGet(this,n).clearInterval(e)}},n=new WeakMap,a=new WeakMap,r);var kc="undefined"==typeof window||"Deno"in globalThis;function wc(){}function xc(e){return"number"==typeof e&&e>=0&&e!==1/0}function Ec(e,t){return Math.max(e+(t||0)-Date.now(),0)}function _c(e,t){return"function"==typeof e?e(t):e}function Rc(e,t){return"function"==typeof e?e(t):e}function Sc(e,t){const{type:n="all",exact:a,fetchStatus:r,predicate:i,queryKey:o,stale:s}=e;if(o)if(a){if(t.queryHash!==$c(o,t.options))return!1}else if(!Tc(t.queryKey,o))return!1;if("all"!==n){const e=t.isActive();if("active"===n&&!e)return!1;if("inactive"===n&&e)return!1}return("boolean"!=typeof s||t.isStale()===s)&&((!r||r===t.state.fetchStatus)&&!(i&&!i(t)))}function Cc(e,t){const{exact:n,status:a,predicate:r,mutationKey:i}=e;if(i){if(!t.options.mutationKey)return!1;if(n){if(Nc(t.options.mutationKey)!==Nc(i))return!1}else if(!Tc(t.options.mutationKey,i))return!1}return(!a||t.state.status===a)&&!(r&&!r(t))}function $c(e,t){return((null==t?void 0:t.queryKeyHashFn)||Nc)(e)}function Nc(e){return JSON.stringify(e,(e,t)=>Oc(t)?Object.keys(t).sort().reduce((e,n)=>(e[n]=t[n],e),{}):t)}function Tc(e,t){return e===t||typeof e==typeof t&&(!(!e||!t||"object"!=typeof e||"object"!=typeof t)&&Object.keys(t).every(n=>Tc(e[n],t[n])))}var Mc=Object.prototype.hasOwnProperty;function zc(e,t){if(e===t)return e;const n=Ac(e)&&Ac(t);if(!(n||Oc(e)&&Oc(t)))return t;const a=(n?e:Object.keys(e)).length,r=n?t:Object.keys(t),i=r.length,o=n?new Array(i):{};let s=0;for(let l=0;l<i;l++){const i=n?l:r[l],c=e[i],d=t[i];if(c===d){o[i]=c,(n?l<a:Mc.call(e,i))&&s++;continue}if(null===c||null===d||"object"!=typeof c||"object"!=typeof d){o[i]=d;continue}const u=zc(c,d);o[i]=u,u===c&&s++}return a===i&&s===a?e:o}function Lc(e,t){if(!t||Object.keys(e).length!==Object.keys(t).length)return!1;for(const n in e)if(e[n]!==t[n])return!1;return!0}function Ac(e){return Array.isArray(e)&&e.length===Object.keys(e).length}function Oc(e){if(!Pc(e))return!1;const t=e.constructor;if(void 0===t)return!0;const n=t.prototype;return!!Pc(n)&&(!!n.hasOwnProperty("isPrototypeOf")&&Object.getPrototypeOf(e)===Object.prototype)}function Pc(e){return"[object Object]"===Object.prototype.toString.call(e)}function jc(e,t,n){return"function"==typeof n.structuralSharing?n.structuralSharing(e,t):!1!==n.structuralSharing?zc(e,t):t}function Fc(e,t,n=0){const a=[...e,t];return n&&a.length>n?a.slice(1):a}function Bc(e,t,n=0){const a=[t,...e];return n&&a.length>n?a.slice(0,-1):a}var Dc=Symbol();function Ic(e,t){return!e.queryFn&&(null==t?void 0:t.initialPromise)?()=>t.initialPromise:e.queryFn&&e.queryFn!==Dc?e.queryFn:()=>Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))}function Vc(e,t){return"function"==typeof e?e(...t):!!e}var Wc=new(l=class extends vc{constructor(){super(),__privateAdd(this,i),__privateAdd(this,o),__privateAdd(this,s),__privateSet(this,s,e=>{if(!kc&&window.addEventListener){const t=()=>e();return window.addEventListener("visibilitychange",t,!1),()=>{window.removeEventListener("visibilitychange",t)}}})}onSubscribe(){__privateGet(this,o)||this.setEventListener(__privateGet(this,s))}onUnsubscribe(){var e;this.hasListeners()||(null==(e=__privateGet(this,o))||e.call(this),__privateSet(this,o,void 0))}setEventListener(e){var t;__privateSet(this,s,e),null==(t=__privateGet(this,o))||t.call(this),__privateSet(this,o,e(e=>{"boolean"==typeof e?this.setFocused(e):this.onFocus()}))}setFocused(e){__privateGet(this,i)!==e&&(__privateSet(this,i,e),this.onFocus())}onFocus(){const e=this.isFocused();this.listeners.forEach(t=>{t(e)})}isFocused(){var e;return"boolean"==typeof __privateGet(this,i)?__privateGet(this,i):"hidden"!==(null==(e=globalThis.document)?void 0:e.visibilityState)}},i=new WeakMap,o=new WeakMap,s=new WeakMap,l);function Uc(){let e,t;const n=new Promise((n,a)=>{e=n,t=a});function a(e){Object.assign(n,e),delete n.resolve,delete n.reject}return n.status="pending",n.catch(()=>{}),n.resolve=t=>{a({status:"fulfilled",value:t}),e(t)},n.reject=e=>{a({status:"rejected",reason:e}),t(e)},n}var Gc=function(e){setTimeout(e,0)};var Hc=function(){let e=[],t=0,n=e=>{e()},a=e=>{e()},r=Gc;const i=a=>{t?e.push(a):r(()=>{n(a)})};return{batch:i=>{let o;t++;try{o=i()}finally{t--,t||(()=>{const t=e;e=[],t.length&&r(()=>{a(()=>{t.forEach(e=>{n(e)})})})})()}return o},batchCalls:e=>(...t)=>{i(()=>{e(...t)})},schedule:i,setNotifyFunction:e=>{n=e},setBatchNotifyFunction:e=>{a=e},setScheduler:e=>{r=e}}}(),Kc=new(p=class extends vc{constructor(){super(),__privateAdd(this,c,!0),__privateAdd(this,d),__privateAdd(this,u),__privateSet(this,u,e=>{if(!kc&&window.addEventListener){const t=()=>e(!0),n=()=>e(!1);return window.addEventListener("online",t,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",t),window.removeEventListener("offline",n)}}})}onSubscribe(){__privateGet(this,d)||this.setEventListener(__privateGet(this,u))}onUnsubscribe(){var e;this.hasListeners()||(null==(e=__privateGet(this,d))||e.call(this),__privateSet(this,d,void 0))}setEventListener(e){var t;__privateSet(this,u,e),null==(t=__privateGet(this,d))||t.call(this),__privateSet(this,d,e(this.setOnline.bind(this)))}setOnline(e){__privateGet(this,c)!==e&&(__privateSet(this,c,e),this.listeners.forEach(t=>{t(e)}))}isOnline(){return __privateGet(this,c)}},c=new WeakMap,d=new WeakMap,u=new WeakMap,p);function qc(e){return Math.min(1e3*2**e,3e4)}function Jc(e){return"online"!==(e??"online")||Kc.isOnline()}var Yc=class extends Error{constructor(e){super("CancelledError"),this.revert=null==e?void 0:e.revert,this.silent=null==e?void 0:e.silent}};function Xc(e){let t,n=!1,a=0;const r=Uc(),i=()=>"pending"!==r.status,o=()=>Wc.isFocused()&&("always"===e.networkMode||Kc.isOnline())&&e.canRun(),s=()=>Jc(e.networkMode)&&e.canRun(),l=e=>{i()||(null==t||t(),r.resolve(e))},c=e=>{i()||(null==t||t(),r.reject(e))},d=()=>new Promise(n=>{var a;t=e=>{(i()||o())&&n(e)},null==(a=e.onPause)||a.call(e)}).then(()=>{var n;t=void 0,i()||null==(n=e.onContinue)||n.call(e)}),u=()=>{if(i())return;let t;const r=0===a?e.initialPromise:void 0;try{t=r??e.fn()}catch(s){t=Promise.reject(s)}Promise.resolve(t).then(l).catch(t=>{var r;if(i())return;const s=e.retry??(kc?0:3),l=e.retryDelay??qc,p="function"==typeof l?l(a,t):l,m=!0===s||"number"==typeof s&&a<s||"function"==typeof s&&s(a,t);var h;!n&&m?(a++,null==(r=e.onFail)||r.call(e,a,t),(h=p,new Promise(e=>{yc.setTimeout(e,h)})).then(()=>o()?void 0:d()).then(()=>{n?c(t):u()})):c(t)})};return{promise:r,status:()=>r.status,cancel:t=>{var n;if(!i()){const a=new Yc(t);c(a),null==(n=e.onCancel)||n.call(e,a)}},continue:()=>(null==t||t(),r),cancelRetry:()=>{n=!0},continueRetry:()=>{n=!1},canStart:s,start:()=>(s()?u():d().then(u),r)}}var Qc=(h=class{constructor(){__privateAdd(this,m)}destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),xc(this.gcTime)&&__privateSet(this,m,yc.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(e){this.gcTime=Math.max(this.gcTime||0,e??(kc?1/0:3e5))}clearGcTimeout(){__privateGet(this,m)&&(yc.clearTimeout(__privateGet(this,m)),__privateSet(this,m,void 0))}},m=new WeakMap,h),Zc=(R=class extends Qc{constructor(e){super(),__privateAdd(this,x),__privateAdd(this,f),__privateAdd(this,g),__privateAdd(this,v),__privateAdd(this,b),__privateAdd(this,y),__privateAdd(this,k),__privateAdd(this,w),__privateSet(this,w,!1),__privateSet(this,k,e.defaultOptions),this.setOptions(e.options),this.observers=[],__privateSet(this,b,e.client),__privateSet(this,v,__privateGet(this,b).getQueryCache()),this.queryKey=e.queryKey,this.queryHash=e.queryHash,__privateSet(this,f,nd(this.options)),this.state=e.state??__privateGet(this,f),this.scheduleGc()}get meta(){return this.options.meta}get promise(){var e;return null==(e=__privateGet(this,y))?void 0:e.promise}setOptions(e){if(this.options={...__privateGet(this,k),...e},this.updateGcTime(this.options.gcTime),this.state&&void 0===this.state.data){const e=nd(this.options);void 0!==e.data&&(this.setState(td(e.data,e.dataUpdatedAt)),__privateSet(this,f,e))}}optionalRemove(){this.observers.length||"idle"!==this.state.fetchStatus||__privateGet(this,v).remove(this)}setData(e,t){const n=jc(this.state.data,e,this.options);return __privateMethod(this,x,E).call(this,{data:n,type:"success",dataUpdatedAt:null==t?void 0:t.updatedAt,manual:null==t?void 0:t.manual}),n}setState(e,t){__privateMethod(this,x,E).call(this,{type:"setState",state:e,setStateOptions:t})}cancel(e){var t,n;const a=null==(t=__privateGet(this,y))?void 0:t.promise;return null==(n=__privateGet(this,y))||n.cancel(e),a?a.then(wc).catch(wc):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}reset(){this.destroy(),this.setState(__privateGet(this,f))}isActive(){return this.observers.some(e=>!1!==Rc(e.options.enabled,this))}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===Dc||this.state.dataUpdateCount+this.state.errorUpdateCount===0}isStatic(){return this.getObserversCount()>0&&this.observers.some(e=>"static"===_c(e.options.staleTime,this))}isStale(){return this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):void 0===this.state.data||this.state.isInvalidated}isStaleByTime(e=0){return void 0===this.state.data||"static"!==e&&(!!this.state.isInvalidated||!Ec(this.state.dataUpdatedAt,e))}onFocus(){var e;const t=this.observers.find(e=>e.shouldFetchOnWindowFocus());null==t||t.refetch({cancelRefetch:!1}),null==(e=__privateGet(this,y))||e.continue()}onOnline(){var e;const t=this.observers.find(e=>e.shouldFetchOnReconnect());null==t||t.refetch({cancelRefetch:!1}),null==(e=__privateGet(this,y))||e.continue()}addObserver(e){this.observers.includes(e)||(this.observers.push(e),this.clearGcTimeout(),__privateGet(this,v).notify({type:"observerAdded",query:this,observer:e}))}removeObserver(e){this.observers.includes(e)&&(this.observers=this.observers.filter(t=>t!==e),this.observers.length||(__privateGet(this,y)&&(__privateGet(this,w)?__privateGet(this,y).cancel({revert:!0}):__privateGet(this,y).cancelRetry()),this.scheduleGc()),__privateGet(this,v).notify({type:"observerRemoved",query:this,observer:e}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||__privateMethod(this,x,E).call(this,{type:"invalidate"})}async fetch(e,t){var n,a,r,i,o,s,l,c,d,u,p,m;if("idle"!==this.state.fetchStatus&&"rejected"!==(null==(n=__privateGet(this,y))?void 0:n.status()))if(void 0!==this.state.data&&(null==t?void 0:t.cancelRefetch))this.cancel({silent:!0});else if(__privateGet(this,y))return __privateGet(this,y).continueRetry(),__privateGet(this,y).promise;if(e&&this.setOptions(e),!this.options.queryFn){const e=this.observers.find(e=>e.options.queryFn);e&&this.setOptions(e.options)}const h=new AbortController,f=e=>{Object.defineProperty(e,"signal",{enumerable:!0,get:()=>(__privateSet(this,w,!0),h.signal)})},k=()=>{const e=Ic(this.options,t),n=(()=>{const e={client:__privateGet(this,b),queryKey:this.queryKey,meta:this.meta};return f(e),e})();return __privateSet(this,w,!1),this.options.persister?this.options.persister(e,n,this):e(n)},R=(()=>{const e={fetchOptions:t,options:this.options,queryKey:this.queryKey,client:__privateGet(this,b),state:this.state,fetchFn:k};return f(e),e})();null==(a=this.options.behavior)||a.onFetch(R,this),__privateSet(this,g,this.state),"idle"!==this.state.fetchStatus&&this.state.fetchMeta===(null==(r=R.fetchOptions)?void 0:r.meta)||__privateMethod(this,x,E).call(this,{type:"fetch",meta:null==(i=R.fetchOptions)?void 0:i.meta}),__privateSet(this,y,Xc({initialPromise:null==t?void 0:t.initialPromise,fn:R.fetchFn,onCancel:e=>{e instanceof Yc&&e.revert&&this.setState({...__privateGet(this,g),fetchStatus:"idle"}),h.abort()},onFail:(e,t)=>{__privateMethod(this,x,E).call(this,{type:"failed",failureCount:e,error:t})},onPause:()=>{__privateMethod(this,x,E).call(this,{type:"pause"})},onContinue:()=>{__privateMethod(this,x,E).call(this,{type:"continue"})},retry:R.options.retry,retryDelay:R.options.retryDelay,networkMode:R.options.networkMode,canRun:()=>!0}));try{const e=await __privateGet(this,y).start();if(void 0===e)throw new Error(`${this.queryHash} data is undefined`);return this.setData(e),null==(s=(o=__privateGet(this,v).config).onSuccess)||s.call(o,e,this),null==(c=(l=__privateGet(this,v).config).onSettled)||c.call(l,e,this.state.error,this),e}catch(S){if(S instanceof Yc){if(S.silent)return __privateGet(this,y).promise;if(S.revert){if(void 0===this.state.data)throw S;return this.state.data}}throw __privateMethod(this,x,E).call(this,{type:"error",error:S}),null==(u=(d=__privateGet(this,v).config).onError)||u.call(d,S,this),null==(m=(p=__privateGet(this,v).config).onSettled)||m.call(p,this.state.data,S,this),S}finally{this.scheduleGc()}}},f=new WeakMap,g=new WeakMap,v=new WeakMap,b=new WeakMap,y=new WeakMap,k=new WeakMap,w=new WeakMap,x=new WeakSet,E=function(e){this.state=(t=>{switch(e.type){case"failed":return{...t,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case"pause":return{...t,fetchStatus:"paused"};case"continue":return{...t,fetchStatus:"fetching"};case"fetch":return{...t,...ed(t.data,this.options),fetchMeta:e.meta??null};case"success":const n={...t,...td(e.data,e.dataUpdatedAt),dataUpdateCount:t.dataUpdateCount+1,...!e.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return __privateSet(this,g,e.manual?n:void 0),n;case"error":const a=e.error;return{...t,error:a,errorUpdateCount:t.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:t.fetchFailureCount+1,fetchFailureReason:a,fetchStatus:"idle",status:"error"};case"invalidate":return{...t,isInvalidated:!0};case"setState":return{...t,...e.state}}})(this.state),Hc.batch(()=>{this.observers.forEach(e=>{e.onQueryUpdate()}),__privateGet(this,v).notify({query:this,type:"updated",action:e})})},R);function ed(e,t){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Jc(t.networkMode)?"fetching":"paused",...void 0===e&&{error:null,status:"pending"}}}function td(e,t){return{data:e,dataUpdatedAt:t??Date.now(),error:null,isInvalidated:!1,status:"success"}}function nd(e){const t="function"==typeof e.initialData?e.initialData():e.initialData,n=void 0!==t,a=n?"function"==typeof e.initialDataUpdatedAt?e.initialDataUpdatedAt():e.initialDataUpdatedAt:0;return{data:t,dataUpdateCount:0,dataUpdatedAt:n?a??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var ad=(X=class extends vc{constructor(e,t){super(),__privateAdd(this,I),__privateAdd(this,S),__privateAdd(this,C),__privateAdd(this,$),__privateAdd(this,N),__privateAdd(this,T),__privateAdd(this,M),__privateAdd(this,z),__privateAdd(this,L),__privateAdd(this,A),__privateAdd(this,O),__privateAdd(this,P),__privateAdd(this,j),__privateAdd(this,F),__privateAdd(this,B),__privateAdd(this,D,new Set),this.options=t,__privateSet(this,S,e),__privateSet(this,L,null),__privateSet(this,z,Uc()),this.bindMethods(),this.setOptions(t)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){1===this.listeners.size&&(__privateGet(this,C).addObserver(this),rd(__privateGet(this,C),this.options)?__privateMethod(this,I,V).call(this):this.updateResult(),__privateMethod(this,I,H).call(this))}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return id(__privateGet(this,C),this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return id(__privateGet(this,C),this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,__privateMethod(this,I,K).call(this),__privateMethod(this,I,q).call(this),__privateGet(this,C).removeObserver(this)}setOptions(e){const t=this.options,n=__privateGet(this,C);if(this.options=__privateGet(this,S).defaultQueryOptions(e),void 0!==this.options.enabled&&"boolean"!=typeof this.options.enabled&&"function"!=typeof this.options.enabled&&"boolean"!=typeof Rc(this.options.enabled,__privateGet(this,C)))throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");__privateMethod(this,I,J).call(this),__privateGet(this,C).setOptions(this.options),t._defaulted&&!Lc(this.options,t)&&__privateGet(this,S).getQueryCache().notify({type:"observerOptionsUpdated",query:__privateGet(this,C),observer:this});const a=this.hasListeners();a&&od(__privateGet(this,C),n,this.options,t)&&__privateMethod(this,I,V).call(this),this.updateResult(),!a||__privateGet(this,C)===n&&Rc(this.options.enabled,__privateGet(this,C))===Rc(t.enabled,__privateGet(this,C))&&_c(this.options.staleTime,__privateGet(this,C))===_c(t.staleTime,__privateGet(this,C))||__privateMethod(this,I,W).call(this);const r=__privateMethod(this,I,U).call(this);!a||__privateGet(this,C)===n&&Rc(this.options.enabled,__privateGet(this,C))===Rc(t.enabled,__privateGet(this,C))&&r===__privateGet(this,B)||__privateMethod(this,I,G).call(this,r)}getOptimisticResult(e){const t=__privateGet(this,S).getQueryCache().build(__privateGet(this,S),e),n=this.createResult(t,e);return function(e,t){if(!Lc(e.getCurrentResult(),t))return!0;return!1}(this,n)&&(__privateSet(this,N,n),__privateSet(this,M,this.options),__privateSet(this,T,__privateGet(this,C).state)),n}getCurrentResult(){return __privateGet(this,N)}trackResult(e,t){return new Proxy(e,{get:(e,n)=>(this.trackProp(n),null==t||t(n),"promise"===n&&(this.trackProp("data"),this.options.experimental_prefetchInRender||"pending"!==__privateGet(this,z).status||__privateGet(this,z).reject(new Error("experimental_prefetchInRender feature flag is not enabled"))),Reflect.get(e,n))})}trackProp(e){__privateGet(this,D).add(e)}getCurrentQuery(){return __privateGet(this,C)}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){const t=__privateGet(this,S).defaultQueryOptions(e),n=__privateGet(this,S).getQueryCache().build(__privateGet(this,S),t);return n.fetch().then(()=>this.createResult(n,t))}fetch(e){return __privateMethod(this,I,V).call(this,{...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),__privateGet(this,N)))}createResult(e,t){var n;const a=__privateGet(this,C),r=this.options,i=__privateGet(this,N),o=__privateGet(this,T),s=__privateGet(this,M),l=e!==a?e.state:__privateGet(this,$),{state:c}=e;let d,u={...c},p=!1;if(t._optimisticResults){const n=this.hasListeners(),i=!n&&rd(e,t),o=n&&od(e,a,t,r);(i||o)&&(u={...u,...ed(c.data,e.options)}),"isRestoring"===t._optimisticResults&&(u.fetchStatus="idle")}let{error:m,errorUpdatedAt:h,status:f}=u;d=u.data;let g=!1;if(void 0!==t.placeholderData&&void 0===d&&"pending"===f){let e;(null==i?void 0:i.isPlaceholderData)&&t.placeholderData===(null==s?void 0:s.placeholderData)?(e=i.data,g=!0):e="function"==typeof t.placeholderData?t.placeholderData(null==(n=__privateGet(this,P))?void 0:n.state.data,__privateGet(this,P)):t.placeholderData,void 0!==e&&(f="success",d=jc(null==i?void 0:i.data,e,t),p=!0)}if(t.select&&void 0!==d&&!g)if(i&&d===(null==o?void 0:o.data)&&t.select===__privateGet(this,A))d=__privateGet(this,O);else try{__privateSet(this,A,t.select),d=t.select(d),d=jc(null==i?void 0:i.data,d,t),__privateSet(this,O,d),__privateSet(this,L,null)}catch(E){__privateSet(this,L,E)}__privateGet(this,L)&&(m=__privateGet(this,L),d=__privateGet(this,O),h=Date.now(),f="error");const v="fetching"===u.fetchStatus,b="pending"===f,y="error"===f,k=b&&v,w=void 0!==d,x={status:f,fetchStatus:u.fetchStatus,isPending:b,isSuccess:"success"===f,isError:y,isInitialLoading:k,isLoading:k,data:d,dataUpdatedAt:u.dataUpdatedAt,error:m,errorUpdatedAt:h,failureCount:u.fetchFailureCount,failureReason:u.fetchFailureReason,errorUpdateCount:u.errorUpdateCount,isFetched:u.dataUpdateCount>0||u.errorUpdateCount>0,isFetchedAfterMount:u.dataUpdateCount>l.dataUpdateCount||u.errorUpdateCount>l.errorUpdateCount,isFetching:v,isRefetching:v&&!b,isLoadingError:y&&!w,isPaused:"paused"===u.fetchStatus,isPlaceholderData:p,isRefetchError:y&&w,isStale:sd(e,t),refetch:this.refetch,promise:__privateGet(this,z),isEnabled:!1!==Rc(t.enabled,e)};if(this.options.experimental_prefetchInRender){const t=e=>{"error"===x.status?e.reject(x.error):void 0!==x.data&&e.resolve(x.data)},n=()=>{const e=__privateSet(this,z,x.promise=Uc());t(e)},r=__privateGet(this,z);switch(r.status){case"pending":e.queryHash===a.queryHash&&t(r);break;case"fulfilled":"error"!==x.status&&x.data===r.value||n();break;case"rejected":"error"===x.status&&x.error===r.reason||n()}}return x}updateResult(){const e=__privateGet(this,N),t=this.createResult(__privateGet(this,C),this.options);if(__privateSet(this,T,__privateGet(this,C).state),__privateSet(this,M,this.options),void 0!==__privateGet(this,T).data&&__privateSet(this,P,__privateGet(this,C)),Lc(t,e))return;__privateSet(this,N,t);__privateMethod(this,I,Y).call(this,{listeners:(()=>{if(!e)return!0;const{notifyOnChangeProps:t}=this.options,n="function"==typeof t?t():t;if("all"===n||!n&&!__privateGet(this,D).size)return!0;const a=new Set(n??__privateGet(this,D));return this.options.throwOnError&&a.add("error"),Object.keys(__privateGet(this,N)).some(t=>{const n=t;return __privateGet(this,N)[n]!==e[n]&&a.has(n)})})()})}onQueryUpdate(){this.updateResult(),this.hasListeners()&&__privateMethod(this,I,H).call(this)}},S=new WeakMap,C=new WeakMap,$=new WeakMap,N=new WeakMap,T=new WeakMap,M=new WeakMap,z=new WeakMap,L=new WeakMap,A=new WeakMap,O=new WeakMap,P=new WeakMap,j=new WeakMap,F=new WeakMap,B=new WeakMap,D=new WeakMap,I=new WeakSet,V=function(e){__privateMethod(this,I,J).call(this);let t=__privateGet(this,C).fetch(this.options,e);return(null==e?void 0:e.throwOnError)||(t=t.catch(wc)),t},W=function(){__privateMethod(this,I,K).call(this);const e=_c(this.options.staleTime,__privateGet(this,C));if(kc||__privateGet(this,N).isStale||!xc(e))return;const t=Ec(__privateGet(this,N).dataUpdatedAt,e)+1;__privateSet(this,j,yc.setTimeout(()=>{__privateGet(this,N).isStale||this.updateResult()},t))},U=function(){return("function"==typeof this.options.refetchInterval?this.options.refetchInterval(__privateGet(this,C)):this.options.refetchInterval)??!1},G=function(e){__privateMethod(this,I,q).call(this),__privateSet(this,B,e),!kc&&!1!==Rc(this.options.enabled,__privateGet(this,C))&&xc(__privateGet(this,B))&&0!==__privateGet(this,B)&&__privateSet(this,F,yc.setInterval(()=>{(this.options.refetchIntervalInBackground||Wc.isFocused())&&__privateMethod(this,I,V).call(this)},__privateGet(this,B)))},H=function(){__privateMethod(this,I,W).call(this),__privateMethod(this,I,G).call(this,__privateMethod(this,I,U).call(this))},K=function(){__privateGet(this,j)&&(yc.clearTimeout(__privateGet(this,j)),__privateSet(this,j,void 0))},q=function(){__privateGet(this,F)&&(yc.clearInterval(__privateGet(this,F)),__privateSet(this,F,void 0))},J=function(){const e=__privateGet(this,S).getQueryCache().build(__privateGet(this,S),this.options);if(e===__privateGet(this,C))return;const t=__privateGet(this,C);__privateSet(this,C,e),__privateSet(this,$,e.state),this.hasListeners()&&(null==t||t.removeObserver(this),e.addObserver(this))},Y=function(e){Hc.batch(()=>{e.listeners&&this.listeners.forEach(e=>{e(__privateGet(this,N))}),__privateGet(this,S).getQueryCache().notify({query:__privateGet(this,C),type:"observerResultsUpdated"})})},X);function rd(e,t){return function(e,t){return!1!==Rc(t.enabled,e)&&void 0===e.state.data&&!("error"===e.state.status&&!1===t.retryOnMount)}(e,t)||void 0!==e.state.data&&id(e,t,t.refetchOnMount)}function id(e,t,n){if(!1!==Rc(t.enabled,e)&&"static"!==_c(t.staleTime,e)){const a="function"==typeof n?n(e):n;return"always"===a||!1!==a&&sd(e,t)}return!1}function od(e,t,n,a){return(e!==t||!1===Rc(a.enabled,e))&&(!n.suspense||"error"!==e.state.status)&&sd(e,n)}function sd(e,t){return!1!==Rc(t.enabled,e)&&e.isStaleByTime(_c(t.staleTime,e))}function ld(e){return{onFetch:(t,n)=>{var a,r,i,o,s;const l=t.options,c=null==(i=null==(r=null==(a=t.fetchOptions)?void 0:a.meta)?void 0:r.fetchMore)?void 0:i.direction,d=(null==(o=t.state.data)?void 0:o.pages)||[],u=(null==(s=t.state.data)?void 0:s.pageParams)||[];let p={pages:[],pageParams:[]},m=0;const h=async()=>{let n=!1;const a=Ic(t.options,t.fetchOptions),r=async(e,r,i)=>{if(n)return Promise.reject();if(null==r&&e.pages.length)return Promise.resolve(e);const o=(()=>{const e={client:t.client,queryKey:t.queryKey,pageParam:r,direction:i?"backward":"forward",meta:t.options.meta};var a;return a=e,Object.defineProperty(a,"signal",{enumerable:!0,get:()=>(t.signal.aborted?n=!0:t.signal.addEventListener("abort",()=>{n=!0}),t.signal)}),e})(),s=await a(o),{maxPages:l}=t.options,c=i?Bc:Fc;return{pages:c(e.pages,s,l),pageParams:c(e.pageParams,r,l)}};if(c&&d.length){const e="backward"===c,t={pages:d,pageParams:u},n=(e?dd:cd)(l,t);p=await r(t,n,e)}else{const t=e??d.length;do{const e=0===m?u[0]??l.initialPageParam:cd(l,p);if(m>0&&null==e)break;p=await r(p,e),m++}while(m<t)}return p};t.options.persister?t.fetchFn=()=>{var e,a;return null==(a=(e=t.options).persister)?void 0:a.call(e,h,{client:t.client,queryKey:t.queryKey,meta:t.options.meta,signal:t.signal},n)}:t.fetchFn=h}}}function cd(e,{pages:t,pageParams:n}){const a=t.length-1;return t.length>0?e.getNextPageParam(t[a],t,n[a],n):void 0}function dd(e,{pages:t,pageParams:n}){var a;return t.length>0?null==(a=e.getPreviousPageParam)?void 0:a.call(e,t[0],t,n[0],n):void 0}var ud=(re=class extends Qc{constructor(e){super(),__privateAdd(this,ne),__privateAdd(this,Q),__privateAdd(this,Z),__privateAdd(this,ee),__privateAdd(this,te),__privateSet(this,Q,e.client),this.mutationId=e.mutationId,__privateSet(this,ee,e.mutationCache),__privateSet(this,Z,[]),this.state=e.state||{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0},this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){__privateGet(this,Z).includes(e)||(__privateGet(this,Z).push(e),this.clearGcTimeout(),__privateGet(this,ee).notify({type:"observerAdded",mutation:this,observer:e}))}removeObserver(e){__privateSet(this,Z,__privateGet(this,Z).filter(t=>t!==e)),this.scheduleGc(),__privateGet(this,ee).notify({type:"observerRemoved",mutation:this,observer:e})}optionalRemove(){__privateGet(this,Z).length||("pending"===this.state.status?this.scheduleGc():__privateGet(this,ee).remove(this))}continue(){var e;return(null==(e=__privateGet(this,te))?void 0:e.continue())??this.execute(this.state.variables)}async execute(e){var t,n,a,r,i,o,s,l,c,d,u,p,m,h,f,g,v,b,y,k;const w=()=>{__privateMethod(this,ne,ae).call(this,{type:"continue"})},x={client:__privateGet(this,Q),meta:this.options.meta,mutationKey:this.options.mutationKey};__privateSet(this,te,Xc({fn:()=>this.options.mutationFn?this.options.mutationFn(e,x):Promise.reject(new Error("No mutationFn found")),onFail:(e,t)=>{__privateMethod(this,ne,ae).call(this,{type:"failed",failureCount:e,error:t})},onPause:()=>{__privateMethod(this,ne,ae).call(this,{type:"pause"})},onContinue:w,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>__privateGet(this,ee).canRun(this)}));const E="pending"===this.state.status,R=!__privateGet(this,te).canStart();try{if(E)w();else{__privateMethod(this,ne,ae).call(this,{type:"pending",variables:e,isPaused:R}),await(null==(n=(t=__privateGet(this,ee).config).onMutate)?void 0:n.call(t,e,this,x));const i=await(null==(r=(a=this.options).onMutate)?void 0:r.call(a,e,x));i!==this.state.context&&__privateMethod(this,ne,ae).call(this,{type:"pending",context:i,variables:e,isPaused:R})}const m=await __privateGet(this,te).start();return await(null==(o=(i=__privateGet(this,ee).config).onSuccess)?void 0:o.call(i,m,e,this.state.context,this,x)),await(null==(l=(s=this.options).onSuccess)?void 0:l.call(s,m,e,this.state.context,x)),await(null==(d=(c=__privateGet(this,ee).config).onSettled)?void 0:d.call(c,m,null,this.state.variables,this.state.context,this,x)),await(null==(p=(u=this.options).onSettled)?void 0:p.call(u,m,null,e,this.state.context,x)),__privateMethod(this,ne,ae).call(this,{type:"success",data:m}),m}catch(S){try{throw await(null==(h=(m=__privateGet(this,ee).config).onError)?void 0:h.call(m,S,e,this.state.context,this,x)),await(null==(g=(f=this.options).onError)?void 0:g.call(f,S,e,this.state.context,x)),await(null==(b=(v=__privateGet(this,ee).config).onSettled)?void 0:b.call(v,void 0,S,this.state.variables,this.state.context,this,x)),await(null==(k=(y=this.options).onSettled)?void 0:k.call(y,void 0,S,e,this.state.context,x)),S}finally{__privateMethod(this,ne,ae).call(this,{type:"error",error:S})}}finally{__privateGet(this,ee).runNext(this)}}},Q=new WeakMap,Z=new WeakMap,ee=new WeakMap,te=new WeakMap,ne=new WeakSet,ae=function(e){this.state=(t=>{switch(e.type){case"failed":return{...t,failureCount:e.failureCount,failureReason:e.error};case"pause":return{...t,isPaused:!0};case"continue":return{...t,isPaused:!1};case"pending":return{...t,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:"pending",variables:e.variables,submittedAt:Date.now()};case"success":return{...t,data:e.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...t,data:void 0,error:e.error,failureCount:t.failureCount+1,failureReason:e.error,isPaused:!1,status:"error"}}})(this.state),Hc.batch(()=>{__privateGet(this,Z).forEach(t=>{t.onMutationUpdate(e)}),__privateGet(this,ee).notify({mutation:this,type:"updated",action:e})})},re);var pd=(le=class extends vc{constructor(e={}){super(),__privateAdd(this,ie),__privateAdd(this,oe),__privateAdd(this,se),this.config=e,__privateSet(this,ie,new Set),__privateSet(this,oe,new Map),__privateSet(this,se,0)}build(e,t,n){const a=new ud({client:e,mutationCache:this,mutationId:++__privateWrapper(this,se)._,options:e.defaultMutationOptions(t),state:n});return this.add(a),a}add(e){__privateGet(this,ie).add(e);const t=md(e);if("string"==typeof t){const n=__privateGet(this,oe).get(t);n?n.push(e):__privateGet(this,oe).set(t,[e])}this.notify({type:"added",mutation:e})}remove(e){if(__privateGet(this,ie).delete(e)){const t=md(e);if("string"==typeof t){const n=__privateGet(this,oe).get(t);if(n)if(n.length>1){const t=n.indexOf(e);-1!==t&&n.splice(t,1)}else n[0]===e&&__privateGet(this,oe).delete(t)}}this.notify({type:"removed",mutation:e})}canRun(e){const t=md(e);if("string"==typeof t){const n=__privateGet(this,oe).get(t),a=null==n?void 0:n.find(e=>"pending"===e.state.status);return!a||a===e}return!0}runNext(e){var t;const n=md(e);if("string"==typeof n){const a=null==(t=__privateGet(this,oe).get(n))?void 0:t.find(t=>t!==e&&t.state.isPaused);return(null==a?void 0:a.continue())??Promise.resolve()}return Promise.resolve()}clear(){Hc.batch(()=>{__privateGet(this,ie).forEach(e=>{this.notify({type:"removed",mutation:e})}),__privateGet(this,ie).clear(),__privateGet(this,oe).clear()})}getAll(){return Array.from(__privateGet(this,ie))}find(e){const t={exact:!0,...e};return this.getAll().find(e=>Cc(t,e))}findAll(e={}){return this.getAll().filter(t=>Cc(e,t))}notify(e){Hc.batch(()=>{this.listeners.forEach(t=>{t(e)})})}resumePausedMutations(){const e=this.getAll().filter(e=>e.state.isPaused);return Hc.batch(()=>Promise.all(e.map(e=>e.continue().catch(wc))))}},ie=new WeakMap,oe=new WeakMap,se=new WeakMap,le);function md(e){var t;return null==(t=e.options.scope)?void 0:t.id}var hd=(ge=class extends vc{constructor(e,t){super(),__privateAdd(this,me),__privateAdd(this,ce),__privateAdd(this,de),__privateAdd(this,ue),__privateAdd(this,pe),__privateSet(this,ce,e),this.setOptions(t),this.bindMethods(),__privateMethod(this,me,he).call(this)}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){var t;const n=this.options;this.options=__privateGet(this,ce).defaultMutationOptions(e),Lc(this.options,n)||__privateGet(this,ce).getMutationCache().notify({type:"observerOptionsUpdated",mutation:__privateGet(this,ue),observer:this}),(null==n?void 0:n.mutationKey)&&this.options.mutationKey&&Nc(n.mutationKey)!==Nc(this.options.mutationKey)?this.reset():"pending"===(null==(t=__privateGet(this,ue))?void 0:t.state.status)&&__privateGet(this,ue).setOptions(this.options)}onUnsubscribe(){var e;this.hasListeners()||null==(e=__privateGet(this,ue))||e.removeObserver(this)}onMutationUpdate(e){__privateMethod(this,me,he).call(this),__privateMethod(this,me,fe).call(this,e)}getCurrentResult(){return __privateGet(this,de)}reset(){var e;null==(e=__privateGet(this,ue))||e.removeObserver(this),__privateSet(this,ue,void 0),__privateMethod(this,me,he).call(this),__privateMethod(this,me,fe).call(this)}mutate(e,t){var n;return __privateSet(this,pe,t),null==(n=__privateGet(this,ue))||n.removeObserver(this),__privateSet(this,ue,__privateGet(this,ce).getMutationCache().build(__privateGet(this,ce),this.options)),__privateGet(this,ue).addObserver(this),__privateGet(this,ue).execute(e)}},ce=new WeakMap,de=new WeakMap,ue=new WeakMap,pe=new WeakMap,me=new WeakSet,he=function(){var e;const t=(null==(e=__privateGet(this,ue))?void 0:e.state)??{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0};__privateSet(this,de,{...t,isPending:"pending"===t.status,isSuccess:"success"===t.status,isError:"error"===t.status,isIdle:"idle"===t.status,mutate:this.mutate,reset:this.reset})},fe=function(e){Hc.batch(()=>{var t,n,a,r,i,o,s,l;if(__privateGet(this,pe)&&this.hasListeners()){const c=__privateGet(this,de).variables,d=__privateGet(this,de).context,u={client:__privateGet(this,ce),meta:this.options.meta,mutationKey:this.options.mutationKey};"success"===(null==e?void 0:e.type)?(null==(n=(t=__privateGet(this,pe)).onSuccess)||n.call(t,e.data,c,d,u),null==(r=(a=__privateGet(this,pe)).onSettled)||r.call(a,e.data,null,c,d,u)):"error"===(null==e?void 0:e.type)&&(null==(o=(i=__privateGet(this,pe)).onError)||o.call(i,e.error,c,d,u),null==(l=(s=__privateGet(this,pe)).onSettled)||l.call(s,void 0,e.error,c,d,u))}this.listeners.forEach(e=>{e(__privateGet(this,de))})})},ge),fd=(be=class extends vc{constructor(e={}){super(),__privateAdd(this,ve),this.config=e,__privateSet(this,ve,new Map)}build(e,t,n){const a=t.queryKey,r=t.queryHash??$c(a,t);let i=this.get(r);return i||(i=new Zc({client:e,queryKey:a,queryHash:r,options:e.defaultQueryOptions(t),state:n,defaultOptions:e.getQueryDefaults(a)}),this.add(i)),i}add(e){__privateGet(this,ve).has(e.queryHash)||(__privateGet(this,ve).set(e.queryHash,e),this.notify({type:"added",query:e}))}remove(e){const t=__privateGet(this,ve).get(e.queryHash);t&&(e.destroy(),t===e&&__privateGet(this,ve).delete(e.queryHash),this.notify({type:"removed",query:e}))}clear(){Hc.batch(()=>{this.getAll().forEach(e=>{this.remove(e)})})}get(e){return __privateGet(this,ve).get(e)}getAll(){return[...__privateGet(this,ve).values()]}find(e){const t={exact:!0,...e};return this.getAll().find(e=>Sc(t,e))}findAll(e={}){const t=this.getAll();return Object.keys(e).length>0?t.filter(t=>Sc(e,t)):t}notify(e){Hc.batch(()=>{this.listeners.forEach(t=>{t(e)})})}onFocus(){Hc.batch(()=>{this.getAll().forEach(e=>{e.onFocus()})})}onOnline(){Hc.batch(()=>{this.getAll().forEach(e=>{e.onOnline()})})}},ve=new WeakMap,be),gd=(Ce=class{constructor(e={}){__privateAdd(this,ye),__privateAdd(this,ke),__privateAdd(this,we),__privateAdd(this,xe),__privateAdd(this,Ee),__privateAdd(this,_e),__privateAdd(this,Re),__privateAdd(this,Se),__privateSet(this,ye,e.queryCache||new fd),__privateSet(this,ke,e.mutationCache||new pd),__privateSet(this,we,e.defaultOptions||{}),__privateSet(this,xe,new Map),__privateSet(this,Ee,new Map),__privateSet(this,_e,0)}mount(){__privateWrapper(this,_e)._++,1===__privateGet(this,_e)&&(__privateSet(this,Re,Wc.subscribe(async e=>{e&&(await this.resumePausedMutations(),__privateGet(this,ye).onFocus())})),__privateSet(this,Se,Kc.subscribe(async e=>{e&&(await this.resumePausedMutations(),__privateGet(this,ye).onOnline())})))}unmount(){var e,t;__privateWrapper(this,_e)._--,0===__privateGet(this,_e)&&(null==(e=__privateGet(this,Re))||e.call(this),__privateSet(this,Re,void 0),null==(t=__privateGet(this,Se))||t.call(this),__privateSet(this,Se,void 0))}isFetching(e){return __privateGet(this,ye).findAll({...e,fetchStatus:"fetching"}).length}isMutating(e){return __privateGet(this,ke).findAll({...e,status:"pending"}).length}getQueryData(e){var t;const n=this.defaultQueryOptions({queryKey:e});return null==(t=__privateGet(this,ye).get(n.queryHash))?void 0:t.state.data}ensureQueryData(e){const t=this.defaultQueryOptions(e),n=__privateGet(this,ye).build(this,t),a=n.state.data;return void 0===a?this.fetchQuery(e):(e.revalidateIfStale&&n.isStaleByTime(_c(t.staleTime,n))&&this.prefetchQuery(t),Promise.resolve(a))}getQueriesData(e){return __privateGet(this,ye).findAll(e).map(({queryKey:e,state:t})=>[e,t.data])}setQueryData(e,t,n){const a=this.defaultQueryOptions({queryKey:e}),r=__privateGet(this,ye).get(a.queryHash),i=function(e,t){return"function"==typeof e?e(t):e}(t,null==r?void 0:r.state.data);if(void 0!==i)return __privateGet(this,ye).build(this,a).setData(i,{...n,manual:!0})}setQueriesData(e,t,n){return Hc.batch(()=>__privateGet(this,ye).findAll(e).map(({queryKey:e})=>[e,this.setQueryData(e,t,n)]))}getQueryState(e){var t;const n=this.defaultQueryOptions({queryKey:e});return null==(t=__privateGet(this,ye).get(n.queryHash))?void 0:t.state}removeQueries(e){const t=__privateGet(this,ye);Hc.batch(()=>{t.findAll(e).forEach(e=>{t.remove(e)})})}resetQueries(e,t){const n=__privateGet(this,ye);return Hc.batch(()=>(n.findAll(e).forEach(e=>{e.reset()}),this.refetchQueries({type:"active",...e},t)))}cancelQueries(e,t={}){const n={revert:!0,...t},a=Hc.batch(()=>__privateGet(this,ye).findAll(e).map(e=>e.cancel(n)));return Promise.all(a).then(wc).catch(wc)}invalidateQueries(e,t={}){return Hc.batch(()=>(__privateGet(this,ye).findAll(e).forEach(e=>{e.invalidate()}),"none"===(null==e?void 0:e.refetchType)?Promise.resolve():this.refetchQueries({...e,type:(null==e?void 0:e.refetchType)??(null==e?void 0:e.type)??"active"},t)))}refetchQueries(e,t={}){const n={...t,cancelRefetch:t.cancelRefetch??!0},a=Hc.batch(()=>__privateGet(this,ye).findAll(e).filter(e=>!e.isDisabled()&&!e.isStatic()).map(e=>{let t=e.fetch(void 0,n);return n.throwOnError||(t=t.catch(wc)),"paused"===e.state.fetchStatus?Promise.resolve():t}));return Promise.all(a).then(wc)}fetchQuery(e){const t=this.defaultQueryOptions(e);void 0===t.retry&&(t.retry=!1);const n=__privateGet(this,ye).build(this,t);return n.isStaleByTime(_c(t.staleTime,n))?n.fetch(t):Promise.resolve(n.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(wc).catch(wc)}fetchInfiniteQuery(e){return e.behavior=ld(e.pages),this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(wc).catch(wc)}ensureInfiniteQueryData(e){return e.behavior=ld(e.pages),this.ensureQueryData(e)}resumePausedMutations(){return Kc.isOnline()?__privateGet(this,ke).resumePausedMutations():Promise.resolve()}getQueryCache(){return __privateGet(this,ye)}getMutationCache(){return __privateGet(this,ke)}getDefaultOptions(){return __privateGet(this,we)}setDefaultOptions(e){__privateSet(this,we,e)}setQueryDefaults(e,t){__privateGet(this,xe).set(Nc(e),{queryKey:e,defaultOptions:t})}getQueryDefaults(e){const t=[...__privateGet(this,xe).values()],n={};return t.forEach(t=>{Tc(e,t.queryKey)&&Object.assign(n,t.defaultOptions)}),n}setMutationDefaults(e,t){__privateGet(this,Ee).set(Nc(e),{mutationKey:e,defaultOptions:t})}getMutationDefaults(e){const t=[...__privateGet(this,Ee).values()],n={};return t.forEach(t=>{Tc(e,t.mutationKey)&&Object.assign(n,t.defaultOptions)}),n}defaultQueryOptions(e){if(e._defaulted)return e;const t={...__privateGet(this,we).queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};return t.queryHash||(t.queryHash=$c(t.queryKey,t)),void 0===t.refetchOnReconnect&&(t.refetchOnReconnect="always"!==t.networkMode),void 0===t.throwOnError&&(t.throwOnError=!!t.suspense),!t.networkMode&&t.persister&&(t.networkMode="offlineFirst"),t.queryFn===Dc&&(t.enabled=!1),t}defaultMutationOptions(e){return(null==e?void 0:e._defaulted)?e:{...__privateGet(this,we).mutations,...(null==e?void 0:e.mutationKey)&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){__privateGet(this,ye).clear(),__privateGet(this,ke).clear()}},ye=new WeakMap,ke=new WeakMap,we=new WeakMap,xe=new WeakMap,Ee=new WeakMap,_e=new WeakMap,Re=new WeakMap,Se=new WeakMap,Ce),vd=Ne.createContext(void 0),bd=e=>{const t=Ne.useContext(vd);if(!t)throw new Error("No QueryClient set, use QueryClientProvider to set one");return t},yd=({client:e,children:t})=>(Ne.useEffect(()=>(e.mount(),()=>{e.unmount()}),[e]),De.jsx(vd.Provider,{value:e,children:t})),kd=Ne.createContext(!1);kd.Provider;var wd=Ne.createContext(function(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}()),xd=(e,t,n)=>t.fetchOptimistic(e).catch(()=>{n.clearReset()});function Ed(e,t,n){var a,r,i,o,s;const l=Ne.useContext(kd),c=Ne.useContext(wd),d=bd(),u=d.defaultQueryOptions(e);null==(r=null==(a=d.getDefaultOptions().queries)?void 0:a._experimental_beforeQuery)||r.call(a,u),u._optimisticResults=l?"isRestoring":"optimistic",(e=>{if(e.suspense){const t=1e3,n=e=>"static"===e?e:Math.max(e??t,t),a=e.staleTime;e.staleTime="function"==typeof a?(...e)=>n(a(...e)):n(a),"number"==typeof e.gcTime&&(e.gcTime=Math.max(e.gcTime,t))}})(u),((e,t)=>{(e.suspense||e.throwOnError||e.experimental_prefetchInRender)&&(t.isReset()||(e.retryOnMount=!1))})(u,c),(e=>{Ne.useEffect(()=>{e.clearReset()},[e])})(c);const p=!d.getQueryCache().get(u.queryHash),[m]=Ne.useState(()=>new t(d,u)),h=m.getOptimisticResult(u),f=!l&&!1!==e.subscribed;if(Ne.useSyncExternalStore(Ne.useCallback(e=>{const t=f?m.subscribe(Hc.batchCalls(e)):wc;return m.updateResult(),t},[m,f]),()=>m.getCurrentResult(),()=>m.getCurrentResult()),Ne.useEffect(()=>{m.setOptions(u)},[u,m]),((e,t)=>(null==e?void 0:e.suspense)&&t.isPending)(u,h))throw xd(u,m,c);if((({result:e,errorResetBoundary:t,throwOnError:n,query:a,suspense:r})=>e.isError&&!t.isReset()&&!e.isFetching&&a&&(r&&void 0===e.data||Vc(n,[e.error,a])))({result:h,errorResetBoundary:c,throwOnError:u.throwOnError,query:d.getQueryCache().get(u.queryHash),suspense:u.suspense}))throw h.error;if(null==(o=null==(i=d.getDefaultOptions().queries)?void 0:i._experimental_afterQuery)||o.call(i,u,h),u.experimental_prefetchInRender&&!kc&&((e,t)=>e.isLoading&&e.isFetching&&!t)(h,l)){const e=p?xd(u,m,c):null==(s=d.getQueryCache().get(u.queryHash))?void 0:s.promise;null==e||e.catch(wc).finally(()=>{m.updateResult()})}return u.notifyOnChangeProps?h:m.trackResult(h)}function _d(e,t){return Ed(e,ad)}function Rd(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var Sd=(()=>"function"==typeof Symbol&&Symbol.observable||"@@observable")(),Cd=()=>Math.random().toString(36).substring(7).split("").join("."),$d={INIT:`@@redux/INIT${Cd()}`,REPLACE:`@@redux/REPLACE${Cd()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Cd()}`};function Nd(e){if("object"!=typeof e||null===e)return!1;let t=e;for(;null!==Object.getPrototypeOf(t);)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||null===Object.getPrototypeOf(e)}function Td(e,t,n){if("function"!=typeof e)throw new Error(Rd(2));if("function"==typeof t&&"function"==typeof n||"function"==typeof n&&"function"==typeof arguments[3])throw new Error(Rd(0));if("function"==typeof t&&void 0===n&&(n=t,t=void 0),void 0!==n){if("function"!=typeof n)throw new Error(Rd(1));return n(Td)(e,t)}let a=e,r=t,i=new Map,o=i,s=0,l=!1;function c(){o===i&&(o=new Map,i.forEach((e,t)=>{o.set(t,e)}))}function d(){if(l)throw new Error(Rd(3));return r}function u(e){if("function"!=typeof e)throw new Error(Rd(4));if(l)throw new Error(Rd(5));let t=!0;c();const n=s++;return o.set(n,e),function(){if(t){if(l)throw new Error(Rd(6));t=!1,c(),o.delete(n),i=null}}}function p(e){if(!Nd(e))throw new Error(Rd(7));if(void 0===e.type)throw new Error(Rd(8));if("string"!=typeof e.type)throw new Error(Rd(17));if(l)throw new Error(Rd(9));try{l=!0,r=a(r,e)}finally{l=!1}return(i=o).forEach(e=>{e()}),e}p({type:$d.INIT});return{dispatch:p,subscribe:u,getState:d,replaceReducer:function(e){if("function"!=typeof e)throw new Error(Rd(10));a=e,p({type:$d.REPLACE})},[Sd]:function(){const e=u;return{subscribe(t){if("object"!=typeof t||null===t)throw new Error(Rd(11));function n(){const e=t;e.next&&e.next(d())}n();return{unsubscribe:e(n)}},[Sd](){return this}}}}}function Md(e){const t=Object.keys(e),n={};for(let o=0;o<t.length;o++){const a=t[o];"function"==typeof e[a]&&(n[a]=e[a])}const a=Object.keys(n);let r;try{!function(e){Object.keys(e).forEach(t=>{const n=e[t];if(void 0===n(void 0,{type:$d.INIT}))throw new Error(Rd(12));if(void 0===n(void 0,{type:$d.PROBE_UNKNOWN_ACTION()}))throw new Error(Rd(13))})}(n)}catch(i){r=i}return function(e={},t){if(r)throw r;let i=!1;const o={};for(let r=0;r<a.length;r++){const s=a[r],l=n[s],c=e[s],d=l(c,t);if(void 0===d)throw t&&t.type,new Error(Rd(14));o[s]=d,i=i||d!==c}return i=i||a.length!==Object.keys(e).length,i?o:e}}function zd(...e){return 0===e.length?e=>e:1===e.length?e[0]:e.reduce((e,t)=>(...n)=>e(t(...n)))}var Ld=Symbol.for("immer-nothing"),Ad=Symbol.for("immer-draftable"),Od=Symbol.for("immer-state");function Pd(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var jd=Object,Fd=jd.getPrototypeOf,Bd="constructor",Dd="prototype",Id="configurable",Vd="enumerable",Wd="writable",Ud="value",Gd=e=>!!e&&!!e[Od];function Hd(e){var t;return!!e&&(Jd(e)||tu(e)||!!e[Ad]||!!(null==(t=e[Bd])?void 0:t[Ad])||nu(e)||au(e))}var Kd=jd[Dd][Bd].toString(),qd=new WeakMap;function Jd(e){if(!e||!ru(e))return!1;const t=Fd(e);if(null===t||t===jd[Dd])return!0;const n=jd.hasOwnProperty.call(t,Bd)&&t[Bd];if(n===Object)return!0;if(!iu(n))return!1;let a=qd.get(n);return void 0===a&&(a=Function.toString.call(n),qd.set(n,a)),a===Kd}function Yd(e,t,n=!0){if(0===Xd(e)){(n?Reflect.ownKeys(e):jd.keys(e)).forEach(n=>{t(n,e[n],e)})}else e.forEach((n,a)=>t(a,n,e))}function Xd(e){const t=e[Od];return t?t.type_:tu(e)?1:nu(e)?2:au(e)?3:0}var Qd=(e,t,n=Xd(e))=>2===n?e.has(t):jd[Dd].hasOwnProperty.call(e,t),Zd=(e,t,n=Xd(e))=>2===n?e.get(t):e[t],eu=(e,t,n,a=Xd(e))=>{2===a?e.set(t,n):3===a?e.add(n):e[t]=n};var tu=Array.isArray,nu=e=>e instanceof Map,au=e=>e instanceof Set,ru=e=>"object"==typeof e,iu=e=>"function"==typeof e,ou=e=>"boolean"==typeof e,su=e=>e.copy_||e.base_,lu=e=>e.modified_?e.copy_:e.base_;function cu(e,t){if(nu(e))return new Map(e);if(au(e))return new Set(e);if(tu(e))return Array[Dd].slice.call(e);const n=Jd(e);if(!0===t||"class_only"===t&&!n){const t=jd.getOwnPropertyDescriptors(e);delete t[Od];let n=Reflect.ownKeys(t);for(let a=0;a<n.length;a++){const r=n[a],i=t[r];!1===i[Wd]&&(i[Wd]=!0,i[Id]=!0),(i.get||i.set)&&(t[r]={[Id]:!0,[Wd]:!0,[Vd]:i[Vd],[Ud]:e[r]})}return jd.create(Fd(e),t)}{const t=Fd(e);if(null!==t&&n)return{...e};const a=jd.create(t);return jd.assign(a,e)}}function du(e,t=!1){return pu(e)||Gd(e)||!Hd(e)||(Xd(e)>1&&jd.defineProperties(e,{set:uu,add:uu,clear:uu,delete:uu}),jd.freeze(e),t&&Yd(e,(e,t)=>{du(t,!0)},!1)),e}var uu={[Ud]:function(){Pd(2)}};function pu(e){return null===e||!ru(e)||jd.isFrozen(e)}var mu="MapSet",hu="Patches",fu={};function gu(e){const t=fu[e];return t||Pd(0),t}var vu,bu=()=>vu;function yu(e,t){t&&(e.patchPlugin_=gu(hu),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function ku(e){wu(e),e.drafts_.forEach(Eu),e.drafts_=null}function wu(e){e===vu&&(vu=e.parent_)}var xu=e=>{return vu={drafts_:[],parent_:vu,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:(t=mu,fu[t]?gu(mu):void 0)};var t};function Eu(e){const t=e[Od];0===t.type_||1===t.type_?t.revoke_():t.revoked_=!0}function _u(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];if(void 0!==e&&e!==n){n[Od].modified_&&(ku(t),Pd(4)),Hd(e)&&(e=Ru(t,e));const{patchPlugin_:a}=t;a&&a.generateReplacementPatches_(n[Od].base_,e,t)}else e=Ru(t,n);return function(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&du(t,n)}(t,e,!0),ku(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==Ld?e:void 0}function Ru(e,t){if(pu(t))return t;const n=t[Od];if(!n){return Mu(t,e.handledSet_,e)}if(!Cu(n,e))return t;if(!n.modified_)return n.base_;if(!n.finalized_){const{callbacks_:t}=n;if(t)for(;t.length>0;){t.pop()(e)}Tu(n,e)}return n.copy_}function Su(e){e.finalized_=!0,e.scope_.unfinalizedDrafts_--}var Cu=(e,t)=>e.scope_===t,$u=[];function Nu(e,t,n,a){const r=su(e),i=e.type_;if(void 0!==a){if(Zd(r,a,i)===t)return void eu(r,a,n,i)}if(!e.draftLocations_){const t=e.draftLocations_=new Map;Yd(r,(e,n)=>{if(Gd(n)){const a=t.get(n)||[];a.push(e),t.set(n,a)}})}const o=e.draftLocations_.get(t)??$u;for(const s of o)eu(r,s,n,i)}function Tu(e,t){var n;if(e.modified_&&!e.finalized_&&(3===e.type_||((null==(n=e.assigned_)?void 0:n.size)??0)>0)){const{patchPlugin_:n}=t;if(n){const a=n.getPath(e);a&&n.generatePatches_(e,a,t)}Su(e)}}function Mu(e,t,n){return!n.immer_.autoFreeze_&&n.unfinalizedDrafts_<1||Gd(e)||t.has(e)||!Hd(e)||pu(e)||(t.add(e),Yd(e,(a,r)=>{if(Gd(r)){const t=r[Od];if(Cu(t,n)){const n=lu(t);eu(e,a,n,e.type_),Su(t)}}else Hd(r)&&Mu(r,t,n)})),e}var zu={get(e,t){if(t===Od)return e;const n=su(e);if(!Qd(n,t,e.type_))return function(e,t,n){var a;const r=Ou(t,n);return r?Ud in r?r[Ud]:null==(a=r.get)?void 0:a.call(e.draft_):void 0}(e,n,t);const a=n[t];if(e.finalized_||!Hd(a))return a;if(a===Au(e.base_,t)){ju(e);const n=1===e.type_?+t:t,r=Fu(e.scope_,a,e,n);return e.copy_[n]=r}return a},has:(e,t)=>t in su(e),ownKeys:e=>Reflect.ownKeys(su(e)),set(e,t,n){const a=Ou(su(e),t);if(null==a?void 0:a.set)return a.set.call(e.draft_,n),!0;if(!e.modified_){const a=Au(su(e),t),o=null==a?void 0:a[Od];if(o&&o.base_===n)return e.copy_[t]=n,e.assigned_.set(t,!1),!0;if(((r=n)===(i=a)?0!==r||1/r==1/i:r!=r&&i!=i)&&(void 0!==n||Qd(e.base_,t,e.type_)))return!0;ju(e),Pu(e)}var r,i;return e.copy_[t]===n&&(void 0!==n||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_.set(t,!0),function(e,t,n){const{scope_:a}=e;if(Gd(n)){const r=n[Od];Cu(r,a)&&r.callbacks_.push(function(){ju(e);const a=lu(r);Nu(e,n,a,t)})}else Hd(n)&&e.callbacks_.push(function(){const r=su(e);Zd(r,t,e.type_)===n&&a.drafts_.length>1&&!0===(e.assigned_.get(t)??!1)&&e.copy_&&Mu(Zd(e.copy_,t,e.type_),a.handledSet_,a)})}(e,t,n)),!0},deleteProperty:(e,t)=>(ju(e),void 0!==Au(e.base_,t)||t in e.base_?(e.assigned_.set(t,!1),Pu(e)):e.assigned_.delete(t),e.copy_&&delete e.copy_[t],!0),getOwnPropertyDescriptor(e,t){const n=su(e),a=Reflect.getOwnPropertyDescriptor(n,t);return a?{[Wd]:!0,[Id]:1!==e.type_||"length"!==t,[Vd]:a[Vd],[Ud]:n[t]}:a},defineProperty(){Pd(11)},getPrototypeOf:e=>Fd(e.base_),setPrototypeOf(){Pd(12)}},Lu={};function Au(e,t){const n=e[Od];return(n?su(n):e)[t]}function Ou(e,t){if(!(t in e))return;let n=Fd(e);for(;n;){const e=Object.getOwnPropertyDescriptor(n,t);if(e)return e;n=Fd(n)}}function Pu(e){e.modified_||(e.modified_=!0,e.parent_&&Pu(e.parent_))}function ju(e){e.copy_||(e.assigned_=new Map,e.copy_=cu(e.base_,e.scope_.immer_.useStrictShallowCopy_))}Yd(zu,(e,t)=>{Lu[e]=function(){const e=arguments;return e[0]=e[0][0],t.apply(this,e)}}),Lu.deleteProperty=function(e,t){return Lu.set.call(this,e,t,void 0)},Lu.set=function(e,t,n){return zu.set.call(this,e[0],t,n,e[0])};function Fu(e,t,n,a){const[r,i]=nu(t)?gu(mu).proxyMap_(t,n):au(t)?gu(mu).proxySet_(t,n):function(e,t){const n=tu(e),a={type_:n?1:0,scope_:t?t.scope_:bu(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let r=a,i=zu;n&&(r=[a],i=Lu);const{revoke:o,proxy:s}=Proxy.revocable(r,i);return a.draft_=s,a.revoke_=o,[s,a]}(t,n);return((null==n?void 0:n.scope_)??bu()).drafts_.push(r),i.callbacks_=(null==n?void 0:n.callbacks_)??[],i.key_=a,n&&void 0!==a?function(e,t,n){e.callbacks_.push(function(a){var r;const i=t;if(!i||!Cu(i,a))return;null==(r=a.mapSetPlugin_)||r.fixSetContents(i);const o=lu(i);Nu(e,i.draft_??i,o,n),Tu(i,a)})}(n,i,a):i.callbacks_.push(function(e){var t;null==(t=e.mapSetPlugin_)||t.fixSetContents(i);const{patchPlugin_:n}=e;i.modified_&&n&&n.generatePatches_(i,[],e)}),r}function Bu(e){if(!Hd(e)||pu(e))return e;const t=e[Od];let n,a=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=cu(e,t.scope_.immer_.useStrictShallowCopy_),a=t.scope_.immer_.shouldUseStrictIteration()}else n=cu(e,!0);return Yd(n,(e,t)=>{eu(n,e,Bu(t))},a),t&&(t.finalized_=!1),n}var Du=(new class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,t,n)=>{if(iu(e)&&!iu(t)){const n=t;t=e;const a=this;return function(e=n,...r){return a.produce(e,e=>t.call(this,e,...r))}}let a;if(iu(t)||Pd(6),void 0===n||iu(n)||Pd(7),Hd(e)){const r=xu(this),i=Fu(r,e,void 0);let o=!0;try{a=t(i),o=!1}finally{o?ku(r):wu(r)}return yu(r,n),_u(a,r)}if(!e||!ru(e)){if(a=t(e),void 0===a&&(a=e),a===Ld&&(a=void 0),this.autoFreeze_&&du(a,!0),n){const t=[],r=[];gu(hu).generateReplacementPatches_(e,a,{patches_:t,inversePatches_:r}),n(t,r)}return a}Pd(1)},this.produceWithPatches=(e,t)=>{if(iu(e))return(t,...n)=>this.produceWithPatches(t,t=>e(t,...n));let n,a;return[this.produce(e,t,(e,t)=>{n=e,a=t}),n,a]},ou(null==e?void 0:e.autoFreeze)&&this.setAutoFreeze(e.autoFreeze),ou(null==e?void 0:e.useStrictShallowCopy)&&this.setUseStrictShallowCopy(e.useStrictShallowCopy),ou(null==e?void 0:e.useStrictIteration)&&this.setUseStrictIteration(e.useStrictIteration)}createDraft(e){Hd(e)||Pd(8),Gd(e)&&(e=function(e){Gd(e)||Pd(10);return Bu(e)}(e));const t=xu(this),n=Fu(t,e,void 0);return n[Od].isManual_=!0,wu(t),n}finishDraft(e,t){const n=e&&e[Od];n&&n.isManual_||Pd(9);const{scope_:a}=n;return yu(a,t),_u(void 0,a)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}setUseStrictIteration(e){this.useStrictIteration_=e}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const a=t[n];if(0===a.path.length&&"replace"===a.op){e=a.value;break}}n>-1&&(t=t.slice(n+1));const a=gu(hu).applyPatches_;return Gd(e)?a(e,t):this.produce(e,e=>a(e,t))}}).produce;var Iu=e=>Array.isArray(e)?e:[e];function Vu(e){const t=Array.isArray(e[0])?e[0]:e;return function(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(e=>"function"==typeof e)){const n=e.map(e=>"function"==typeof e?`function ${e.name||"unnamed"}()`:typeof e).join(", ");throw new TypeError(`${t}[${n}]`)}}(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}var Wu="undefined"!=typeof WeakRef?WeakRef:class{constructor(e){this.value=e}deref(){return this.value}};function Uu(){return{s:0,v:void 0,o:null,p:null}}function Gu(e,t={}){let n={s:0,v:void 0,o:null,p:null};const{resultEqualityCheck:a}=t;let r,i=0;function o(){var t;let o=n;const{length:s}=arguments;for(let e=0,n=s;e<n;e++){const t=arguments[e];if("function"==typeof t||"object"==typeof t&&null!==t){let e=o.o;null===e&&(o.o=e=new WeakMap);const n=e.get(t);void 0===n?(o=Uu(),e.set(t,o)):o=n}else{let e=o.p;null===e&&(o.p=e=new Map);const n=e.get(t);void 0===n?(o=Uu(),e.set(t,o)):o=n}}const l=o;let c;if(1===o.s)c=o.v;else if(c=e.apply(null,arguments),i++,a){const e=(null==(t=null==r?void 0:r.deref)?void 0:t.call(r))??r;null!=e&&a(e,c)&&(c=e,0!==i&&i--);r="object"==typeof c&&null!==c||"function"==typeof c?new Wu(c):c}return l.s=1,l.v=c,c}return o.clearCache=()=>{n={s:0,v:void 0,o:null,p:null},o.resetResultsCount()},o.resultsCount=()=>i,o.resetResultsCount=()=>{i=0},o}function Hu(e,...t){const n="function"==typeof e?{memoize:e,memoizeOptions:t}:e,a=(...e)=>{let t,a=0,r=0,i={},o=e.pop();"object"==typeof o&&(i=o,o=e.pop()),function(e,t="expected a function, instead received "+typeof e){if("function"!=typeof e)throw new TypeError(t)}(o,`createSelector expects an output function after the inputs, but received: [${typeof o}]`);const s={...n,...i},{memoize:l,memoizeOptions:c=[],argsMemoize:d=Gu,argsMemoizeOptions:u=[]}=s,p=Iu(c),m=Iu(u),h=Vu(e),f=l(function(){return a++,o.apply(null,arguments)},...p),g=d(function(){r++;const e=function(e,t){const n=[],{length:a}=e;for(let r=0;r<a;r++)n.push(e[r].apply(null,t));return n}(h,arguments);return t=f.apply(null,e),t},...m);return Object.assign(g,{resultFunc:o,memoizedResultFunc:f,dependencies:h,dependencyRecomputations:()=>r,resetDependencyRecomputations:()=>{r=0},lastResult:()=>t,recomputations:()=>a,resetRecomputations:()=>{a=0},memoize:l,argsMemoize:d})};return Object.assign(a,{withTypes:()=>a}),a}var Ku=Hu(Gu),qu=Object.assign((e,t=Ku)=>{!function(e,t="expected an object, instead received "+typeof e){if("object"!=typeof e)throw new TypeError(t)}(e,"createStructuredSelector expects first argument to be an object where each property is a selector, instead received a "+typeof e);const n=Object.keys(e);return t(n.map(t=>e[t]),(...e)=>e.reduce((e,t,a)=>(e[n[a]]=t,e),{}))},{withTypes:()=>qu});function Ju(e){return({dispatch:t,getState:n})=>a=>r=>"function"==typeof r?r(t,n,e):a(r)}var Yu=Ju(),Xu=Ju,Qu="undefined"!=typeof window&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(0!==arguments.length)return"object"==typeof arguments[0]?zd:zd.apply(null,arguments)};function Zu(e,t){function n(...n){if(t){let a=t(...n);if(!a)throw new Error(pp(0));return{type:e,payload:a.payload,..."meta"in a&&{meta:a.meta},..."error"in a&&{error:a.error}}}return{type:e,payload:n[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=t=>function(e){return Nd(e)&&"type"in e&&"string"==typeof e.type}(t)&&t.type===e,n}var ep=class e extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,e.prototype)}static get[Symbol.species](){return e}concat(...e){return super.concat.apply(this,e)}prepend(...t){return 1===t.length&&Array.isArray(t[0])?new e(...t[0].concat(this)):new e(...t.concat(this))}};function tp(e){return Hd(e)?Du(e,()=>{}):e}function np(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}var ap=e=>t=>{setTimeout(t,e)},rp=e=>function(t){const{autoBatch:n=!0}=t??{};let a=new ep(e);return n&&a.push(((e={type:"raf"})=>t=>(...n)=>{const a=t(...n);let r=!0,i=!1,o=!1;const s=new Set,l="tick"===e.type?queueMicrotask:"raf"===e.type?"undefined"!=typeof window&&window.requestAnimationFrame?window.requestAnimationFrame:ap(10):"callback"===e.type?e.queueNotification:ap(e.timeout),c=()=>{o=!1,i&&(i=!1,s.forEach(e=>e()))};return Object.assign({},a,{subscribe(e){const t=a.subscribe(()=>r&&e());return s.add(e),()=>{t(),s.delete(e)}},dispatch(e){var t;try{return r=!(null==(t=null==e?void 0:e.meta)?void 0:t.RTK_autoBatch),i=!r,i&&(o||(o=!0,l(c))),a.dispatch(e)}finally{r=!0}}})})("object"==typeof n?n:void 0)),a};function ip(e){const t={},n=[];let a;const r={addCase(e,n){const a="string"==typeof e?e:e.type;if(!a)throw new Error(pp(28));if(a in t)throw new Error(pp(29));return t[a]=n,r},addAsyncThunk:(e,a)=>(a.pending&&(t[e.pending.type]=a.pending),a.rejected&&(t[e.rejected.type]=a.rejected),a.fulfilled&&(t[e.fulfilled.type]=a.fulfilled),a.settled&&n.push({matcher:e.settled,reducer:a.settled}),r),addMatcher:(e,t)=>(n.push({matcher:e,reducer:t}),r),addDefaultCase:e=>(a=e,r)};return e(r),[t,n,a]}var op=Symbol.for("rtk-slice-createasyncthunk");function sp(e,t){return`${e}/${t}`}function lp({creators:e}={}){var t;const n=null==(t=null==e?void 0:e.asyncThunk)?void 0:t[op];return function(e){const{name:t,reducerPath:a=t}=e;if(!t)throw new Error(pp(11));const r=("function"==typeof e.reducers?e.reducers(function(){function e(e,t){return{_reducerDefinitionType:"asyncThunk",payloadCreator:e,...t}}return e.withTypes=()=>e,{reducer:e=>Object.assign({[e.name]:(...t)=>e(...t)}[e.name],{_reducerDefinitionType:"reducer"}),preparedReducer:(e,t)=>({_reducerDefinitionType:"reducerWithPrepare",prepare:e,reducer:t}),asyncThunk:e}}()):e.reducers)||{},i=Object.keys(r),o={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},s={addCase(e,t){const n="string"==typeof e?e:e.type;if(!n)throw new Error(pp(12));if(n in o.sliceCaseReducersByType)throw new Error(pp(13));return o.sliceCaseReducersByType[n]=t,s},addMatcher:(e,t)=>(o.sliceMatchers.push({matcher:e,reducer:t}),s),exposeAction:(e,t)=>(o.actionCreators[e]=t,s),exposeCaseReducer:(e,t)=>(o.sliceCaseReducersByName[e]=t,s)};function l(){const[t={},n=[],a]="function"==typeof e.extraReducers?ip(e.extraReducers):[e.extraReducers],r={...t,...o.sliceCaseReducersByType};return function(e,t){let n,[a,r,i]=ip(t);if("function"==typeof e)n=()=>tp(e());else{const t=tp(e);n=()=>t}function o(e=n(),t){let o=[a[t.type],...r.filter(({matcher:e})=>e(t)).map(({reducer:e})=>e)];return 0===o.filter(e=>!!e).length&&(o=[i]),o.reduce((e,n)=>{if(n){if(Gd(e)){const a=n(e,t);return void 0===a?e:a}if(Hd(e))return Du(e,e=>n(e,t));{const a=n(e,t);if(void 0===a){if(null===e)return e;throw Error("A case reducer on a non-draftable value must not return undefined")}return a}}return e},e)}return o.getInitialState=n,o}(e.initialState,e=>{for(let t in r)e.addCase(t,r[t]);for(let t of o.sliceMatchers)e.addMatcher(t.matcher,t.reducer);for(let t of n)e.addMatcher(t.matcher,t.reducer);a&&e.addDefaultCase(a)})}i.forEach(a=>{const i=r[a],o={reducerName:a,type:sp(t,a),createNotation:"function"==typeof e.reducers};!function(e){return"asyncThunk"===e._reducerDefinitionType}(i)?function({type:e,reducerName:t,createNotation:n},a,r){let i,o;if("reducer"in a){if(n&&!function(e){return"reducerWithPrepare"===e._reducerDefinitionType}(a))throw new Error(pp(17));i=a.reducer,o=a.prepare}else i=a;r.addCase(e,i).exposeCaseReducer(t,i).exposeAction(t,o?Zu(e,o):Zu(e))}(o,i,s):function({type:e,reducerName:t},n,a,r){if(!r)throw new Error(pp(18));const{payloadCreator:i,fulfilled:o,pending:s,rejected:l,settled:c,options:d}=n,u=r(e,i,d);a.exposeAction(t,u),o&&a.addCase(u.fulfilled,o);s&&a.addCase(u.pending,s);l&&a.addCase(u.rejected,l);c&&a.addMatcher(u.settled,c);a.exposeCaseReducer(t,{fulfilled:o||up,pending:s||up,rejected:l||up,settled:c||up})}(o,i,s,n)});const c=e=>e,d=new Map,u=new WeakMap;let p;function m(e,t){return p||(p=l()),p(e,t)}function h(){return p||(p=l()),p.getInitialState()}function f(t,n=!1){function a(e){let r=e[t];return void 0===r&&n&&(r=np(u,a,h)),r}function r(t=c){const a=np(d,n,()=>new WeakMap);return np(a,t,()=>{const a={};for(const[r,i]of Object.entries(e.selectors??{}))a[r]=cp(i,t,()=>np(u,t,h),n);return a})}return{reducerPath:t,getSelectors:r,get selectors(){return r(a)},selectSlice:a}}const g={name:t,reducer:m,actions:o.actionCreators,caseReducers:o.sliceCaseReducersByName,getInitialState:h,...f(a),injectInto(e,{reducerPath:t,...n}={}){const r=t??a;return e.inject({reducerPath:r,reducer:m},n),{...g,...f(r,!0)}}};return g}}function cp(e,t,n,a){function r(r,...i){let o=t(r);return void 0===o&&a&&(o=n()),e(o,...i)}return r.unwrapped=e,r}var dp=lp();function up(){}function pp(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var mp,hp,fp=function(){return fp=Object.assign||function(e){for(var t,n=1,a=arguments.length;n<a;n++)for(var r in t=arguments[n])Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e},fp.apply(this,arguments)};function gp(e,t,n){if(n||2===arguments.length)for(var a,r=0,i=t.length;r<i;r++)!a&&r in t||(a||(a=Array.prototype.slice.call(t,0,r)),a[r]=t[r]);return e.concat(a||Array.prototype.slice.call(t))}"function"==typeof SuppressedError&&SuppressedError;const vp=Te(hp?mp:(hp=1,mp=function(e,t,n,a){var r=n?n.call(a,e,t):void 0;if(void 0!==r)return!!r;if(e===t)return!0;if("object"!=typeof e||!e||"object"!=typeof t||!t)return!1;var i=Object.keys(e),o=Object.keys(t);if(i.length!==o.length)return!1;for(var s=Object.prototype.hasOwnProperty.bind(t),l=0;l<i.length;l++){var c=i[l];if(!s(c))return!1;var d=e[c],u=t[c];if(!1===(r=n?n.call(a,d,u,c):void 0)||void 0===r&&d!==u)return!1}return!0}));var bp="-ms-",yp="-moz-",kp="-webkit-",wp="comm",xp="rule",Ep="decl",_p="@keyframes",Rp=Math.abs,Sp=String.fromCharCode,Cp=Object.assign;function $p(e){return e.trim()}function Np(e,t){return(e=t.exec(e))?e[0]:e}function Tp(e,t,n){return e.replace(t,n)}function Mp(e,t,n){return e.indexOf(t,n)}function zp(e,t){return 0|e.charCodeAt(t)}function Lp(e,t,n){return e.slice(t,n)}function Ap(e){return e.length}function Op(e){return e.length}function Pp(e,t){return t.push(e),e}function jp(e,t){return e.filter(function(e){return!Np(e,t)})}var Fp=1,Bp=1,Dp=0,Ip=0,Vp=0,Wp="";function Up(e,t,n,a,r,i,o,s){return{value:e,root:t,parent:n,type:a,props:r,children:i,line:Fp,column:Bp,length:o,return:"",siblings:s}}function Gp(e,t){return Cp(Up("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function Hp(e){for(;e.root;)e=Gp(e.root,{children:[e]});Pp(e,e.siblings)}function Kp(){return Vp=Ip>0?zp(Wp,--Ip):0,Bp--,10===Vp&&(Bp=1,Fp--),Vp}function qp(){return Vp=Ip<Dp?zp(Wp,Ip++):0,Bp++,10===Vp&&(Bp=1,Fp++),Vp}function Jp(){return zp(Wp,Ip)}function Yp(){return Ip}function Xp(e,t){return Lp(Wp,e,t)}function Qp(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Zp(e){return $p(Xp(Ip-1,nm(91===e?e+2:40===e?e+1:e)))}function em(e){for(;(Vp=Jp())&&Vp<33;)qp();return Qp(e)>2||Qp(Vp)>3?"":" "}function tm(e,t){for(;--t&&qp()&&!(Vp<48||Vp>102||Vp>57&&Vp<65||Vp>70&&Vp<97););return Xp(e,Yp()+(t<6&&32==Jp()&&32==qp()))}function nm(e){for(;qp();)switch(Vp){case e:return Ip;case 34:case 39:34!==e&&39!==e&&nm(Vp);break;case 40:41===e&&nm(e);break;case 92:qp()}return Ip}function am(e,t){for(;qp()&&e+Vp!==57&&(e+Vp!==84||47!==Jp()););return"/*"+Xp(t,Ip-1)+"*"+Sp(47===e?e:qp())}function rm(e){for(;!Qp(Jp());)qp();return Xp(e,Ip)}function im(e){return function(e){return Wp="",e}(om("",null,null,null,[""],e=function(e){return Fp=Bp=1,Dp=Ap(Wp=e),Ip=0,[]}(e),0,[0],e))}function om(e,t,n,a,r,i,o,s,l){for(var c=0,d=0,u=o,p=0,m=0,h=0,f=1,g=1,v=1,b=0,y="",k=r,w=i,x=a,E=y;g;)switch(h=b,b=qp()){case 40:if(108!=h&&58==zp(E,u-1)){-1!=Mp(E+=Tp(Zp(b),"&","&\f"),"&\f",Rp(c?s[c-1]:0))&&(v=-1);break}case 34:case 39:case 91:E+=Zp(b);break;case 9:case 10:case 13:case 32:E+=em(h);break;case 92:E+=tm(Yp()-1,7);continue;case 47:switch(Jp()){case 42:case 47:Pp(lm(am(qp(),Yp()),t,n,l),l);break;default:E+="/"}break;case 123*f:s[c++]=Ap(E)*v;case 125*f:case 59:case 0:switch(b){case 0:case 125:g=0;case 59+d:-1==v&&(E=Tp(E,/\f/g,"")),m>0&&Ap(E)-u&&Pp(m>32?cm(E+";",a,n,u-1,l):cm(Tp(E," ","")+";",a,n,u-2,l),l);break;case 59:E+=";";default:if(Pp(x=sm(E,t,n,c,d,r,s,y,k=[],w=[],u,i),i),123===b)if(0===d)om(E,t,x,x,k,i,u,s,w);else switch(99===p&&110===zp(E,3)?100:p){case 100:case 108:case 109:case 115:om(e,x,x,a&&Pp(sm(e,x,x,0,0,r,s,y,r,k=[],u,w),w),r,w,u,s,a?k:w);break;default:om(E,x,x,x,[""],w,0,s,w)}}c=d=m=0,f=v=1,y=E="",u=o;break;case 58:u=1+Ap(E),m=h;default:if(f<1)if(123==b)--f;else if(125==b&&0==f++&&125==Kp())continue;switch(E+=Sp(b),b*f){case 38:v=d>0?1:(E+="\f",-1);break;case 44:s[c++]=(Ap(E)-1)*v,v=1;break;case 64:45===Jp()&&(E+=Zp(qp())),p=Jp(),d=u=Ap(y=E+=rm(Yp())),b++;break;case 45:45===h&&2==Ap(E)&&(f=0)}}return i}function sm(e,t,n,a,r,i,o,s,l,c,d,u){for(var p=r-1,m=0===r?i:[""],h=Op(m),f=0,g=0,v=0;f<a;++f)for(var b=0,y=Lp(e,p+1,p=Rp(g=o[f])),k=e;b<h;++b)(k=$p(g>0?m[b]+" "+y:Tp(y,/&\f/g,m[b])))&&(l[v++]=k);return Up(e,t,n,0===r?xp:s,l,c,d,u)}function lm(e,t,n,a){return Up(e,t,n,wp,Sp(Vp),Lp(e,2,-2),0,a)}function cm(e,t,n,a,r){return Up(e,t,n,Ep,Lp(e,0,a),Lp(e,a+1,-1),a,r)}function dm(e,t,n){switch(function(e,t){return 45^zp(e,0)?(((t<<2^zp(e,0))<<2^zp(e,1))<<2^zp(e,2))<<2^zp(e,3):0}(e,t)){case 5103:return kp+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return kp+e+e;case 4789:return yp+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return kp+e+yp+e+bp+e+e;case 5936:switch(zp(e,t+11)){case 114:return kp+e+bp+Tp(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return kp+e+bp+Tp(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return kp+e+bp+Tp(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return kp+e+bp+e+e;case 6165:return kp+e+bp+"flex-"+e+e;case 5187:return kp+e+Tp(e,/(\w+).+(:[^]+)/,kp+"box-$1$2"+bp+"flex-$1$2")+e;case 5443:return kp+e+bp+"flex-item-"+Tp(e,/flex-|-self/g,"")+(Np(e,/flex-|baseline/)?"":bp+"grid-row-"+Tp(e,/flex-|-self/g,""))+e;case 4675:return kp+e+bp+"flex-line-pack"+Tp(e,/align-content|flex-|-self/g,"")+e;case 5548:return kp+e+bp+Tp(e,"shrink","negative")+e;case 5292:return kp+e+bp+Tp(e,"basis","preferred-size")+e;case 6060:return kp+"box-"+Tp(e,"-grow","")+kp+e+bp+Tp(e,"grow","positive")+e;case 4554:return kp+Tp(e,/([^-])(transform)/g,"$1"+kp+"$2")+e;case 6187:return Tp(Tp(Tp(e,/(zoom-|grab)/,kp+"$1"),/(image-set)/,kp+"$1"),e,"")+e;case 5495:case 3959:return Tp(e,/(image-set\([^]*)/,kp+"$1$`$1");case 4968:return Tp(Tp(e,/(.+:)(flex-)?(.*)/,kp+"box-pack:$3"+bp+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+kp+e+e;case 4200:if(!Np(e,/flex-|baseline/))return bp+"grid-column-align"+Lp(e,t)+e;break;case 2592:case 3360:return bp+Tp(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,Np(e.props,/grid-\w+-end/)})?~Mp(e+(n=n[t].value),"span",0)?e:bp+Tp(e,"-start","")+e+bp+"grid-row-span:"+(~Mp(n,"span",0)?Np(n,/\d+/):+Np(n,/\d+/)-+Np(e,/\d+/))+";":bp+Tp(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(e){return Np(e.props,/grid-\w+-start/)})?e:bp+Tp(Tp(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Tp(e,/(.+)-inline(.+)/,kp+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Ap(e)-1-t>6)switch(zp(e,t+1)){case 109:if(45!==zp(e,t+4))break;case 102:return Tp(e,/(.+:)(.+)-([^]+)/,"$1"+kp+"$2-$3$1"+yp+(108==zp(e,t+3)?"$3":"$2-$3"))+e;case 115:return~Mp(e,"stretch",0)?dm(Tp(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return Tp(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,a,r,i,o,s){return bp+n+":"+a+s+(r?bp+n+"-span:"+(i?o:+o-+a)+s:"")+e});case 4949:if(121===zp(e,t+6))return Tp(e,":",":"+kp)+e;break;case 6444:switch(zp(e,45===zp(e,14)?18:11)){case 120:return Tp(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+kp+(45===zp(e,14)?"inline-":"")+"box$3$1"+kp+"$2$3$1"+bp+"$2box$3")+e;case 100:return Tp(e,":",":"+bp)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Tp(e,"scroll-","scroll-snap-")+e}return e}function um(e,t){for(var n="",a=0;a<e.length;a++)n+=t(e[a],a,e,t)||"";return n}function pm(e,t,n,a){switch(e.type){case"@layer":if(e.children.length)break;case"@import":case Ep:return e.return=e.return||e.value;case wp:return"";case _p:return e.return=e.value+"{"+um(e.children,a)+"}";case xp:if(!Ap(e.value=e.props.join(",")))return""}return Ap(n=um(e.children,a))?e.return=e.value+"{"+n+"}":""}function mm(e,t,n,a){if(e.length>-1&&!e.return)switch(e.type){case Ep:return void(e.return=dm(e.value,e.length,n));case _p:return um([Gp(e,{value:Tp(e.value,"@","@"+kp)})],a);case xp:if(e.length)return function(e,t){return e.map(t).join("")}(n=e.props,function(t){switch(Np(t,a=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Hp(Gp(e,{props:[Tp(t,/:(read-\w+)/,":-moz-$1")]})),Hp(Gp(e,{props:[t]})),Cp(e,{props:jp(n,a)});break;case"::placeholder":Hp(Gp(e,{props:[Tp(t,/:(plac\w+)/,":"+kp+"input-$1")]})),Hp(Gp(e,{props:[Tp(t,/:(plac\w+)/,":-moz-$1")]})),Hp(Gp(e,{props:[Tp(t,/:(plac\w+)/,bp+"input-$1")]})),Hp(Gp(e,{props:[t]})),Cp(e,{props:jp(n,a)})}return""})}}var hm={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},fm={},gm="undefined"!=typeof process&&void 0!==fm&&(fm.REACT_APP_SC_ATTR||fm.SC_ATTR)||"data-styled",vm="active",bm="data-styled-version",ym="6.1.19",km="/*!sc*/\n",wm="undefined"!=typeof window&&"undefined"!=typeof document,xm=Boolean("boolean"==typeof SC_DISABLE_SPEEDY?SC_DISABLE_SPEEDY:"undefined"!=typeof process&&void 0!==fm&&void 0!==fm.REACT_APP_SC_DISABLE_SPEEDY&&""!==fm.REACT_APP_SC_DISABLE_SPEEDY?"false"!==fm.REACT_APP_SC_DISABLE_SPEEDY&&fm.REACT_APP_SC_DISABLE_SPEEDY:"undefined"!=typeof process&&void 0!==fm&&void 0!==fm.SC_DISABLE_SPEEDY&&""!==fm.SC_DISABLE_SPEEDY&&("false"!==fm.SC_DISABLE_SPEEDY&&fm.SC_DISABLE_SPEEDY)),_=Object.freeze([]),Em=Object.freeze({});var _m=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),Rm=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Sm=/(^-|-$)/g;function Cm(e){return e.replace(Rm,"-").replace(Sm,"")}var $m=/(a)(d)/gi,Nm=function(e){return String.fromCharCode(e+(e>25?39:97))};function Tm(e){var t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=Nm(t%52)+n;return(Nm(t%52)+n).replace($m,"$1-$2")}var Mm,zm=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},Lm=function(e){return zm(5381,e)};function Am(e){return"string"==typeof e&&!0}var Om="function"==typeof Symbol&&Symbol.for,Pm=Om?Symbol.for("react.memo"):60115,jm=Om?Symbol.for("react.forward_ref"):60112,Fm={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},Bm={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Dm={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Im=((Mm={})[jm]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Mm[Pm]=Dm,Mm);function Vm(e){return("type"in(t=e)&&t.type.$$typeof)===Pm?Dm:"$$typeof"in e?Im[e.$$typeof]:Fm;var t}var Wm=Object.defineProperty,Um=Object.getOwnPropertyNames,Gm=Object.getOwnPropertySymbols,Hm=Object.getOwnPropertyDescriptor,Km=Object.getPrototypeOf,qm=Object.prototype;function Jm(e,t,n){if("string"!=typeof t){if(qm){var a=Km(t);a&&a!==qm&&Jm(e,a,n)}var r=Um(t);Gm&&(r=r.concat(Gm(t)));for(var i=Vm(e),o=Vm(t),s=0;s<r.length;++s){var l=r[s];if(!(l in Bm||n&&n[l]||o&&l in o||i&&l in i)){var c=Hm(t,l);try{Wm(e,l,c)}catch(d){}}}}return e}function Ym(e){return"function"==typeof e}function Xm(e){return"object"==typeof e&&"styledComponentId"in e}function Qm(e,t){return e&&t?"".concat(e," ").concat(t):e||t||""}function Zm(e,t){if(0===e.length)return"";for(var n=e[0],a=1;a<e.length;a++)n+=e[a];return n}function eh(e){return null!==e&&"object"==typeof e&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function th(e,t,n){if(void 0===n&&(n=!1),!n&&!eh(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(var a=0;a<t.length;a++)e[a]=th(e[a],t[a]);else if(eh(t))for(var a in t)e[a]=th(e[a],t[a]);return e}function nh(e,t){Object.defineProperty(e,"toString",{value:t})}function ah(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(e," for more information.").concat(t.length>0?" Args: ".concat(t.join(", ")):""))}var rh=function(){function e(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return e.prototype.indexOfGroup=function(e){for(var t=0,n=0;n<e;n++)t+=this.groupSizes[n];return t},e.prototype.insertRules=function(e,t){if(e>=this.groupSizes.length){for(var n=this.groupSizes,a=n.length,r=a;e>=r;)if((r<<=1)<0)throw ah(16,"".concat(e));this.groupSizes=new Uint32Array(r),this.groupSizes.set(n),this.length=r;for(var i=a;i<r;i++)this.groupSizes[i]=0}for(var o=this.indexOfGroup(e+1),s=(i=0,t.length);i<s;i++)this.tag.insertRule(o,t[i])&&(this.groupSizes[e]++,o++)},e.prototype.clearGroup=function(e){if(e<this.length){var t=this.groupSizes[e],n=this.indexOfGroup(e),a=n+t;this.groupSizes[e]=0;for(var r=n;r<a;r++)this.tag.deleteRule(n)}},e.prototype.getGroup=function(e){var t="";if(e>=this.length||0===this.groupSizes[e])return t;for(var n=this.groupSizes[e],a=this.indexOfGroup(e),r=a+n,i=a;i<r;i++)t+="".concat(this.tag.getRule(i)).concat(km);return t},e}(),ih=new Map,oh=new Map,sh=1,lh=function(e){if(ih.has(e))return ih.get(e);for(;oh.has(sh);)sh++;var t=sh++;return ih.set(e,t),oh.set(t,e),t},ch=function(e,t){sh=t+1,ih.set(e,t),oh.set(t,e)},dh="style[".concat(gm,"][").concat(bm,'="').concat(ym,'"]'),uh=new RegExp("^".concat(gm,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),ph=function(e,t,n){for(var a,r=n.split(","),i=0,o=r.length;i<o;i++)(a=r[i])&&e.registerName(t,a)},mh=function(e,t){for(var n,a=(null!==(n=t.textContent)&&void 0!==n?n:"").split(km),r=[],i=0,o=a.length;i<o;i++){var s=a[i].trim();if(s){var l=s.match(uh);if(l){var c=0|parseInt(l[1],10),d=l[2];0!==c&&(ch(d,c),ph(e,d,l[3]),e.getTag().insertRules(c,r)),r.length=0}else r.push(s)}}},hh=function(e){for(var t=document.querySelectorAll(dh),n=0,a=t.length;n<a;n++){var r=t[n];r&&r.getAttribute(gm)!==vm&&(mh(e,r),r.parentNode&&r.parentNode.removeChild(r))}};var fh=function(e){var t,n,a=document.head,r=e||a,i=document.createElement("style"),o=(t=r,(n=Array.from(t.querySelectorAll("style[".concat(gm,"]"))))[n.length-1]),s=void 0!==o?o.nextSibling:null;i.setAttribute(gm,vm),i.setAttribute(bm,ym);var l="undefined"!=typeof __webpack_nonce__?__webpack_nonce__:null;return l&&i.setAttribute("nonce",l),r.insertBefore(i,s),i},gh=function(){function e(e){this.element=fh(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(e){if(e.sheet)return e.sheet;for(var t=document.styleSheets,n=0,a=t.length;n<a;n++){var r=t[n];if(r.ownerNode===e)return r}throw ah(17)}(this.element),this.length=0}return e.prototype.insertRule=function(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch(n){return!1}},e.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},e.prototype.getRule=function(e){var t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""},e}(),vh=function(){function e(e){this.element=fh(e),this.nodes=this.element.childNodes,this.length=0}return e.prototype.insertRule=function(e,t){if(e<=this.length&&e>=0){var n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1},e.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},e.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},e}(),bh=function(){function e(e){this.rules=[],this.length=0}return e.prototype.insertRule=function(e,t){return e<=this.length&&(this.rules.splice(e,0,t),this.length++,!0)},e.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},e.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},e}(),yh=wm,kh={isServer:!wm,useCSSOMInjection:!xm},wh=function(){function e(e,t,n){void 0===e&&(e=Em),void 0===t&&(t={});var a=this;this.options=fp(fp({},kh),e),this.gs=t,this.names=new Map(n),this.server=!!e.isServer,!this.server&&wm&&yh&&(yh=!1,hh(this)),nh(this,function(){return function(e){for(var t=e.getTag(),n=t.length,a="",r=function(n){var r,i=(r=n,oh.get(r));if(void 0===i)return"continue";var o=e.names.get(i),s=t.getGroup(n);if(void 0===o||!o.size||0===s.length)return"continue";var l="".concat(gm,".g").concat(n,'[id="').concat(i,'"]'),c="";void 0!==o&&o.forEach(function(e){e.length>0&&(c+="".concat(e,","))}),a+="".concat(s).concat(l,'{content:"').concat(c,'"}').concat(km)},i=0;i<n;i++)r(i);return a}(a)})}return e.registerId=function(e){return lh(e)},e.prototype.rehydrate=function(){!this.server&&wm&&hh(this)},e.prototype.reconstructWithOptions=function(t,n){return void 0===n&&(n=!0),new e(fp(fp({},this.options),t),this.gs,n&&this.names||void 0)},e.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},e.prototype.getTag=function(){return this.tag||(this.tag=(e=this.options,t=e.useCSSOMInjection,n=e.target,a=e.isServer?new bh(n):t?new gh(n):new vh(n),new rh(a)));var e,t,n,a},e.prototype.hasNameForId=function(e,t){return this.names.has(e)&&this.names.get(e).has(t)},e.prototype.registerName=function(e,t){if(lh(e),this.names.has(e))this.names.get(e).add(t);else{var n=new Set;n.add(t),this.names.set(e,n)}},e.prototype.insertRules=function(e,t,n){this.registerName(e,t),this.getTag().insertRules(lh(e),n)},e.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},e.prototype.clearRules=function(e){this.getTag().clearGroup(lh(e)),this.clearNames(e)},e.prototype.clearTag=function(){this.tag=void 0},e}(),xh=/&/g,Eh=/^\s*\/\/.*$/gm;function _h(e,t){return e.map(function(e){return"rule"===e.type&&(e.value="".concat(t," ").concat(e.value),e.value=e.value.replaceAll(",",",".concat(t," ")),e.props=e.props.map(function(e){return"".concat(t," ").concat(e)})),Array.isArray(e.children)&&"@keyframes"!==e.type&&(e.children=_h(e.children,t)),e})}function Rh(e){var t,n,a,r=void 0===e?Em:e,i=r.options,o=void 0===i?Em:i,s=r.plugins,l=void 0===s?_:s,c=function(e,a,r){return r.startsWith(n)&&r.endsWith(n)&&r.replaceAll(n,"").length>0?".".concat(t):e},d=l.slice();d.push(function(e){e.type===xp&&e.value.includes("&")&&(e.props[0]=e.props[0].replace(xh,n).replace(a,c))}),o.prefix&&d.push(mm),d.push(pm);var u=function(e,r,i,s){void 0===r&&(r=""),void 0===i&&(i=""),void 0===s&&(s="&"),t=s,n=r,a=new RegExp("\\".concat(n,"\\b"),"g");var l=e.replace(Eh,""),c=im(i||r?"".concat(i," ").concat(r," { ").concat(l," }"):l);o.namespace&&(c=_h(c,o.namespace));var u,p,m,h=[];return um(c,(u=d.concat((m=function(e){return h.push(e)},function(e){e.root||(e=e.return)&&m(e)})),p=Op(u),function(e,t,n,a){for(var r="",i=0;i<p;i++)r+=u[i](e,t,n,a)||"";return r})),h};return u.hash=l.length?l.reduce(function(e,t){return t.name||ah(15),zm(e,t.name)},5381).toString():"",u}var Sh=new wh,Ch=Rh(),$h=t.createContext({shouldForwardProp:void 0,styleSheet:Sh,stylis:Ch});$h.Consumer;var Nh=t.createContext(void 0);function Th(){return t.useContext($h)}function Mh(e){var n=t.useState(e.stylisPlugins),a=n[0],r=n[1],i=Th().styleSheet,o=t.useMemo(function(){var t=i;return e.sheet?t=e.sheet:e.target&&(t=t.reconstructWithOptions({target:e.target},!1)),e.disableCSSOMInjection&&(t=t.reconstructWithOptions({useCSSOMInjection:!1})),t},[e.disableCSSOMInjection,e.sheet,e.target,i]),s=t.useMemo(function(){return Rh({options:{namespace:e.namespace,prefix:e.enableVendorPrefixes},plugins:a})},[e.enableVendorPrefixes,e.namespace,a]);t.useEffect(function(){vp(a,e.stylisPlugins)||r(e.stylisPlugins)},[e.stylisPlugins]);var l=t.useMemo(function(){return{shouldForwardProp:e.shouldForwardProp,styleSheet:o,stylis:s}},[e.shouldForwardProp,o,s]);return t.createElement($h.Provider,{value:l},t.createElement(Nh.Provider,{value:s},e.children))}var zh=function(){function e(e,t){var n=this;this.inject=function(e,t){void 0===t&&(t=Ch);var a=n.name+t.hash;e.hasNameForId(n.id,a)||e.insertRules(n.id,a,t(n.rules,a,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=t,nh(this,function(){throw ah(12,String(n.name))})}return e.prototype.getName=function(e){return void 0===e&&(e=Ch),this.name+e.hash},e}(),Lh=function(e){return e>="A"&&e<="Z"};function Ah(e){for(var t="",n=0;n<e.length;n++){var a=e[n];if(1===n&&"-"===a&&"-"===e[0])return e;Lh(a)?t+="-"+a.toLowerCase():t+=a}return t.startsWith("ms-")?"-"+t:t}var Oh=function(e){return null==e||!1===e||""===e},Ph=function(e){var t,n,a=[];for(var r in e){var i=e[r];e.hasOwnProperty(r)&&!Oh(i)&&(Array.isArray(i)&&i.isCss||Ym(i)?a.push("".concat(Ah(r),":"),i,";"):eh(i)?a.push.apply(a,gp(gp(["".concat(r," {")],Ph(i),!1),["}"],!1)):a.push("".concat(Ah(r),": ").concat((t=r,null==(n=i)||"boolean"==typeof n||""===n?"":"number"!=typeof n||0===n||t in hm||t.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return a};function jh(e,t,n,a){return Oh(e)?[]:Xm(e)?[".".concat(e.styledComponentId)]:Ym(e)?!Ym(r=e)||r.prototype&&r.prototype.isReactComponent||!t?[e]:jh(e(t),t,n,a):e instanceof zh?n?(e.inject(n,a),[e.getName(a)]):[e]:eh(e)?Ph(e):Array.isArray(e)?Array.prototype.concat.apply(_,e.map(function(e){return jh(e,t,n,a)})):[e.toString()];var r}var Fh=Lm(ym),Bh=function(){function e(e,t,n){this.rules=e,this.staticRulesId="",this.isStatic=(void 0===n||n.isStatic)&&function(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(Ym(n)&&!Xm(n))return!1}return!0}(e),this.componentId=t,this.baseHash=zm(Fh,t),this.baseStyle=n,wh.registerId(t)}return e.prototype.generateAndInjectStyles=function(e,t,n){var a=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):"";if(this.isStatic&&!n.hash)if(this.staticRulesId&&t.hasNameForId(this.componentId,this.staticRulesId))a=Qm(a,this.staticRulesId);else{var r=Zm(jh(this.rules,e,t,n)),i=Tm(zm(this.baseHash,r)>>>0);if(!t.hasNameForId(this.componentId,i)){var o=n(r,".".concat(i),void 0,this.componentId);t.insertRules(this.componentId,i,o)}a=Qm(a,i),this.staticRulesId=i}else{for(var s=zm(this.baseHash,n.hash),l="",c=0;c<this.rules.length;c++){var d=this.rules[c];if("string"==typeof d)l+=d;else if(d){var u=Zm(jh(d,e,t,n));s=zm(s,u+c),l+=u}}if(l){var p=Tm(s>>>0);t.hasNameForId(this.componentId,p)||t.insertRules(this.componentId,p,n(l,".".concat(p),void 0,this.componentId)),a=Qm(a,p)}}return a},e}(),Dh=t.createContext(void 0);Dh.Consumer;var Ih={};function Vh(e,n,a){var r,i=Xm(e),o=e,s=!Am(e),l=n.attrs,c=void 0===l?_:l,d=n.componentId,u=void 0===d?function(e,t){var n="string"!=typeof e?"sc":Cm(e);Ih[n]=(Ih[n]||0)+1;var a="".concat(n,"-").concat(function(e){return Tm(Lm(e)>>>0)}(ym+n+Ih[n]));return t?"".concat(t,"-").concat(a):a}(n.displayName,n.parentComponentId):d,p=n.displayName,m=void 0===p?Am(r=e)?"styled.".concat(r):"Styled(".concat(function(e){return e.displayName||e.name||"Component"}(r),")"):p,h=n.displayName&&n.componentId?"".concat(Cm(n.displayName),"-").concat(n.componentId):n.componentId||u,f=i&&o.attrs?o.attrs.concat(c).filter(Boolean):c,g=n.shouldForwardProp;if(i&&o.shouldForwardProp){var v=o.shouldForwardProp;if(n.shouldForwardProp){var b=n.shouldForwardProp;g=function(e,t){return v(e,t)&&b(e,t)}}else g=v}var y=new Bh(a,h,i?o.componentStyle:void 0);function k(e,n){return function(e,n,a){var r=e.attrs,i=e.componentStyle,o=e.defaultProps,s=e.foldedComponentIds,l=e.styledComponentId,c=e.target,d=t.useContext(Dh),u=Th(),p=e.shouldForwardProp||u.shouldForwardProp,m=function(e,t,n){return void 0===n&&(n=Em),e.theme!==n.theme&&e.theme||t||n.theme}(n,d,o)||Em,h=function(e,t,n){for(var a,r=fp(fp({},t),{className:void 0,theme:n}),i=0;i<e.length;i+=1){var o=Ym(a=e[i])?a(r):a;for(var s in o)r[s]="className"===s?Qm(r[s],o[s]):"style"===s?fp(fp({},r[s]),o[s]):o[s]}return t.className&&(r.className=Qm(r.className,t.className)),r}(r,n,m),f=h.as||c,g={};for(var v in h)void 0===h[v]||"$"===v[0]||"as"===v||"theme"===v&&h.theme===m||("forwardedAs"===v?g.as=h.forwardedAs:p&&!p(v,f)||(g[v]=h[v]));var b,y,k,w=(b=i,y=h,k=Th(),b.generateAndInjectStyles(y,k.styleSheet,k.stylis)),x=Qm(s,l);return w&&(x+=" "+w),h.className&&(x+=" "+h.className),g[Am(f)&&!_m.has(f)?"class":"className"]=x,a&&(g.ref=a),t.createElement(f,g)}(w,e,n)}k.displayName=m;var w=t.forwardRef(k);return w.attrs=f,w.componentStyle=y,w.displayName=m,w.shouldForwardProp=g,w.foldedComponentIds=i?Qm(o.foldedComponentIds,o.styledComponentId):"",w.styledComponentId=h,w.target=i?o.target:e,Object.defineProperty(w,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(e){this._foldedDefaultProps=i?function(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];for(var a=0,r=t;a<r.length;a++)th(e,r[a],!0);return e}({},o.defaultProps,e):e}}),nh(w,function(){return".".concat(w.styledComponentId)}),s&&Jm(w,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),w}function Wh(e,t){for(var n=[e[0]],a=0,r=t.length;a<r;a+=1)n.push(t[a],e[a+1]);return n}var Uh=function(e){return Object.assign(e,{isCss:!0})};function Gh(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];if(Ym(e)||eh(e))return Uh(jh(Wh(_,gp([e],t,!0))));var a=e;return 0===t.length&&1===a.length&&"string"==typeof a[0]?jh(a):Uh(jh(Wh(a,t)))}function Hh(e,t,n){if(void 0===n&&(n=Em),!t)throw ah(1,t);var a=function(a){for(var r=[],i=1;i<arguments.length;i++)r[i-1]=arguments[i];return e(t,n,Gh.apply(void 0,gp([a],r,!1)))};return a.attrs=function(a){return Hh(e,t,fp(fp({},n),{attrs:Array.prototype.concat(n.attrs,a).filter(Boolean)}))},a.withConfig=function(a){return Hh(e,t,fp(fp({},n),a))},a}var Kh=function(e){return Hh(Vh,e)},qh=Kh;_m.forEach(function(e){qh[e]=Kh(e)});const Jh=()=>{var e;return Boolean(null==(e=window.kitstarter)?void 0:e.site)};function Yh(){if(Jh())return document;const e=document.getElementById("elementor-preview-iframe");return(null==e?void 0:e.contentDocument)??null}function Xh(){if(!Jh())return document.body;let e=document.getElementById("kitstarter-portals");return e||(e=document.createElement("div"),e.id="kitstarter-portals",document.body.appendChild(e)),e}let Qh=[],Zh=[],ef=1;function tf(){Zh.forEach(e=>e(Qh))}function nf(e,t,n=3e3){const a=ef++;return Qh=[...Qh,{id:a,title:e,message:t,duration:n}],tf(),setTimeout(()=>function(e){Qh=Qh.filter(t=>t.id!==e),tf()}(a),n),a}function af(){const[n,a]=t.useState(Qh);return t.useEffect(()=>(Zh.push(a),()=>{Zh=Zh.filter(e=>e!==a)}),[]),e.createPortal(React.createElement(rf,{className:"ks-portal"},React.createElement(qr,{initial:!1},n.map(e=>React.createElement(Kl.div,{key:e.id,className:"ks-notification",initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:10},transition:{duration:.2,ease:"easeOut"}},React.createElement("div",{className:"ks-notification-content"},React.createElement("div",{className:"ks-notification-title"},e.title),React.createElement("div",{className:"ks-notification-message"},e.message)))))),Xh())}const rf=qh.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--ks-space-md);
  z-index: 999999;
  pointer-events: none;

  font-family: var(--ks-font);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  & .ks-notification {
    min-width: 240px;
    max-width: 280px;
    background: var(--ks-base);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  }

  & .ks-notification-content {
    padding: 10px 14px;
  }

  & .ks-notification-title {
    margin-bottom: var(--ks-space-xs);
    font-size: 13px;
    font-weight: var(--ks-font-weight-strong);
    color: var(--ks-neutral-light);
  }

  & .ks-notification-message {
    font-size: var(--ks-font-size-m);
    line-height: 1.4;
    color: var(--ks-neutral-light);
  }
`;function of(){var e,t,n,a,r,i;const o=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorElements)?void 0:t.getSelectedElements)?void 0:n.call(t);if(Array.isArray(o)&&o.length)return o.map(e=>null==e?void 0:e.id).filter(Boolean);return((null==(i=null==(r=null==(a=window.elementor)?void 0:a.selection)?void 0:r.getElements)?void 0:i.call(r))??[]).map(e=>{var t,n;return(null==e?void 0:e.id)??(null==(n=null==(t=null==e?void 0:e.model)?void 0:t.get)?void 0:n.call(t,"id"))}).filter(Boolean)}function sf(){return of()[0]??null}function lf(e){return String(e).split(/[-_]/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}function cf(e){const t=/^[^_]+__(.+)$/.exec(e||"");if(!t)return null;const n=t[1],a=n.indexOf("--");return-1===a?n:n.slice(0,a)}function df(e,t,n){const a=cf(t)??t,r=cf(n)??n;if(!r)return null;const i=e?function(e,t,n){if(!e||!t||!n||t===n)return e;const a=lf(t),r=lf(n);if(e===a||e.toLowerCase()===t.toLowerCase())return r;if(e.startsWith(`${a} `))return r+e.slice(a.length);const i=` ${a}`;if(e.length>i.length&&e.endsWith(i)){const t=e.slice(0,-i.length);return t.toLowerCase()===n.toLowerCase()?r:`${t} ${r}`}const o=new RegExp(`\\b${s=a,s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`);var s;return o.test(e)?e.replace(o,r):e}(e,a,r):lf(r);return i&&i!==e?i:null}function uf(){var e,t,n,a;return(null==(a=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorStylesRepository)?void 0:t.stylesRepository)?void 0:n.getProviderByKey)?void 0:a.call(n,"global-classes"))??null}function pf(){var e;return(null==(e=window.elementorV2)?void 0:e.editorElements)??null}function mf(){const e={};for(const[t,n]of hf())e[t]=n;return e}function hf(){var e,t,n;const a=(null==(n=null==(t=null==(e=uf())?void 0:e.actions)?void 0:t.all)?void 0:n.call(t))??[];return new Map(a.map(e=>[e.id,e.label]))}function ff(e){var t,n;const a=(null==(n=null==(t=null==e?void 0:e.settings)?void 0:t.toJSON)?void 0:n.call(t))??{},r=[];for(const i of Object.values(a))"classes"===(null==i?void 0:i.$$type)&&Array.isArray(i.value)&&r.push(...i.value.filter(e=>"string"==typeof e));return r}function gf(e,t){if(e){t(e);for(const n of e.children??[])gf(n,t)}}function vf(){const e=of();return 1===e.length?e[0]:null}function bf(e){var t,n;const a=pf(),r=null==(t=null==a?void 0:a.getContainer)?void 0:t.call(a,e);if(!r)return null;const i=hf(),o=[],s=new Set;return gf(r,e=>{for(const t of ff(e))i.has(t)&&!s.has(t)&&(s.add(t),o.push(t))}),{id:e,title:(null==(n=a.getElementLabel)?void 0:n.call(a,e))??"Selection",classIds:o,labels:o.map(e=>i.get(e))}}function yf(e,t=[]){var n,a;const r=null==(a=null==(n=window.elementorV2)?void 0:n.editorStylesRepository)?void 0:a.validateStyleLabel;if(!r)return null;if(new Set(t.map(e=>e.toLowerCase())).has(e.toLowerCase()))return null;const i=r(e,"rename");return(null==i?void 0:i.isValid)?null:(null==i?void 0:i.errorMessage)??"Invalid class name"}function kf(e){var t;return Boolean(null==(t=null==e?void 0:e.variants)?void 0:t.some(e=>{var t;return Object.keys((null==e?void 0:e.props)??{}).length>0||(null==(t=null==e?void 0:e.custom_css)?void 0:t.raw)}))}async function wf(e,t=2e3){var n;const a=function(){var e,t,n,a,r,i;return(null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorV1Adapters)?void 0:t.getCanvasIframeDocument)?void 0:n.call(t))??(null==(i=null==(r=null==(a=window.elementor)?void 0:a.$preview)?void 0:r[0])?void 0:i.contentDocument)??null}();if(!a)return;const r=new RegExp(`\\.${e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(?![\\w-])`),i=Date.now()+t;for(;Date.now()<i;){if(Array.from((null==(n=a.head)?void 0:n.querySelectorAll("style"))??[]).some(e=>r.test(e.textContent??"")))return;await new Promise(e=>setTimeout(e,40))}}async function xf(e,t){var n,a,r,i,o,s,l,c;if(0===e.length)return;const d=null==(n=uf())?void 0:n.actions;if(!(null==d?void 0:d.update))throw new Error("Global classes are not editable here");const u=null==(r=null==(a=window.elementorV2)?void 0:a.editorGlobalClasses)?void 0:r.loadExistingClasses;if(!u)throw new Error("This editor version can't rename classes safely");await u(e.map(e=>e.id));for(const p of e){const e=kf(null==(i=d.get)?void 0:i.call(d,p.id));d.update({id:p.id,label:p.to}),null==(o=d.tracking)||o.call(d,{event:"classRenamed",classId:p.id,oldValue:p.from,newValue:p.to,source:"kitstarter-bem-rename"}),e&&await wf(p.to)}t&&Sf(t.elementId,e,t.classIds),null==(c=null==(l=null==(s=window.elementorV2)?void 0:s.editorDocuments)?void 0:l.setDocumentModifiedStatus)||c.call(l,!0)}function Ef(e){var t,n;const a=null==(n=null==(t=pf())?void 0:t.getContainer)?void 0:n.call(t,e);if(!a)return 0;let r=0;return gf(a,()=>{r+=1}),r}async function _f(e,t=2e3){const n=Date.now()+t;let a=-1,r=0;for(;Date.now()<n;){const t=Ef(e);if(t>0&&t===a){if(++r>=2)return}else r=0;a=t,await new Promise(e=>setTimeout(e,50))}}function Rf(e,t){const n=bf(e);return n&&t?n.classIds.filter((e,a)=>{const r=n.labels[a];return r===t||r.startsWith(`${t}__`)}):[]}function Sf(e,t,n){var a;const r=pf(),i=null==(a=null==r?void 0:r.getContainer)?void 0:a.call(r,e);if(!i||!r.updateElementEditorSettings)return 0;const o=hf(),s=new Map;for(const d of t)s.set(d.id,d.from),o.set(d.id,d.to);const l=new Set(n);let c=0;return gf(i,e=>{var t,n,a,i,d;const u=e.id??(null==(n=null==(t=e.model)?void 0:t.get)?void 0:n.call(t,"id"));if(!u)return;const p=ff(e).find(e=>l.has(e));if(!p)return;const m=o.get(p);if(!m)return;const h=(null==(i=null==(a=r.getElementEditorSettings)?void 0:a.call(r,u))?void 0:i.title)??(null==(d=r.getElementSetting)?void 0:d.call(r,u,"_title"))??null,f=df("string"==typeof h?h:(null==h?void 0:h.value)??null,s.get(p)??m,m);if(f)try{r.updateElementEditorSettings({elementId:u,settings:{title:f}}),c+=1}catch{}}),c}function Cf(e){if(!e)return[];try{return structuredClone(e)}catch{return JSON.parse(JSON.stringify(e))}}function $f(e){var t,n;const a=null==(n=null==(t=window.elementorV2)?void 0:t.editorProps)?void 0:n.classesPropTypeUtil;return(null==a?void 0:a.create)?a.create(e):{$$type:"classes",value:e}}async function Nf(e,t,n){var a,r,i,o,s,l,c,d,u;if(0===t.length)return;const p=null==(a=uf())?void 0:a.actions;if(!(null==p?void 0:p.create)||!(null==p?void 0:p.get))throw new Error("Global classes are not editable here");const m=null==(i=null==(r=window.elementorV2)?void 0:r.editorGlobalClasses)?void 0:i.loadExistingClasses;if(!m)throw new Error("This editor version can't fork classes safely");await m(t.map(e=>e.id));const h=new Map;for(const g of t){const e=p.get(g.id),t=Cf(null==e?void 0:e.variants),n=p.create(g.to,t);n&&(h.set(g.id,n),null==(o=p.tracking)||o.call(p,{event:"classCreated",classId:n,classTitle:g.to,source:"kitstarter-bem-fork"}),kf(e)&&await wf(g.to))}if(0===h.size)return;const f=null==(l=null==(s=pf())?void 0:s.getContainer)?void 0:l.call(s,e);if(!f)throw new Error("That section is no longer on the canvas");n&&Sf(e,t,n),gf(f,e=>function(e,t){var n,a,r,i,o,s,l;const c=(null==(a=null==(n=null==e?void 0:e.settings)?void 0:n.toJSON)?void 0:a.call(n))??{},d={};for(const[u,p]of Object.entries(c))"classes"===(null==p?void 0:p.$$type)&&Array.isArray(p.value)&&p.value.some(e=>t.has(e))&&(d[u]=$f(p.value.map(e=>t.get(e)??e)));return 0!==Object.keys(d).length&&(null==(l=null==(i=null==(r=window.elementorV2)?void 0:r.editorElements)?void 0:i.updateElementSettings)||l.call(i,{id:e.id??(null==(s=null==(o=e.model)?void 0:o.get)?void 0:s.call(o,"id")),props:d,withHistory:!0}),!0)}(e,h)),null==(u=null==(d=null==(c=window.elementorV2)?void 0:c.editorDocuments)?void 0:d.setDocumentModifiedStatus)||u.call(d,!0)}async function Tf(){var e,t,n,a,r,i,o;const s=new Map,l=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.httpClient)?void 0:t.httpService)?void 0:n.call(t);if(!l)return s;try{const e=await l.get("elementor/v1/global-classes/usage"),t=(null==(a=null==e?void 0:e.data)?void 0:a.data)??(null==e?void 0:e.data)??{},n=String((null==(o=null==(i=null==(r=window.elementor)?void 0:r.documents)?void 0:i.getCurrentId)?void 0:o.call(i))??"");for(const[a,r]of Object.entries(t)){if(!Array.isArray(r))continue;const e=r.filter(e=>String(null==e?void 0:e.pageId)!==n);e.length>0&&s.set(a,e.length)}}catch{}return s}const Mf=function(e,t,n){let a=Promise.resolve();function r(e){const t=new Event("vite:preloadError",{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return a.then(t=>{for(const e of t||[])"rejected"===e.status&&r(e.reason);return e().catch(r)})};function zf(){var e,t,n,a;return(null==(a=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorStylesRepository)?void 0:t.stylesRepository)?void 0:n.getProviderByKey)?void 0:a.call(n,"global-classes"))??null}function Lf(e){var t,n;const a=null==(n=null==(t=window.elementorV2)?void 0:t.editorProps)?void 0:n.classesPropTypeUtil;return(null==a?void 0:a.create)?a.create(e):{$$type:"classes",value:e}}function Af(e){var t,n;return(null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))??null}function Of(e){var t,n,a,r;const i=function(e){var t,n,a;const r=null==(t=Af(e))?void 0:t.model;return(null==(n=null==r?void 0:r.get)?void 0:n.call(r,"widgetType"))||(null==(a=null==r?void 0:r.get)?void 0:a.call(r,"elType"))||null}(e);if(!i)return null;const o=null==(r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorElements)?void 0:n.getElementType)?void 0:a.call(n,i))?void 0:r.propsSchema;if(!o)return null;if(o.classes)return"classes";const s=Object.entries(o).find(([,e])=>"classes"===(null==e?void 0:e.key)||"classes"===(null==e?void 0:e.kind));return(null==s?void 0:s[0])??null}function Pf(e,t){var n,a,r;const i=((null==(r=null==(a=null==(n=Af(e))?void 0:n.settings)?void 0:a.toJSON)?void 0:r.call(a))??{})[t];return"classes"===(null==i?void 0:i.$$type)&&Array.isArray(i.value)?i.value:[]}function jf(e){const t=Of(e);return t?Pf(e,t):[]}function Ff(e){return Boolean(e&&Of(e))}function Bf(e){var t,n,a;const r=(null==(a=null==(n=null==(t=zf())?void 0:t.actions)?void 0:n.all)?void 0:a.call(n))??[],i=new Set(e?jf(e):[]);return r.map(e=>({id:e.id,label:e.label,applied:i.has(e.id)}))}function Df(e,t){var n,a,r,i;const o=Of(e);if(!o)throw new Error("This element can't carry classes — it is an Elementor 3 widget");const s=Pf(e,o),l=s.includes(t),c=l?s.filter(e=>e!==t):[...s,t],d=null==(n=window.elementorV2)?void 0:n.editorEditingPanel;return(null==d?void 0:d.doApplyClasses)?d.doApplyClasses(e,c,o):null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.editorElements)?void 0:r.updateElementSettings)||i.call(r,{id:e,props:{[o]:Lf(c)},withHistory:!0}),!l}function If(){var e,t,n;return(null==(n=null==(t=null==(e=zf())?void 0:e.actions)?void 0:t.all)?void 0:n.call(t))??[]}function Vf(e,t,n){const a=Of(e);if(!a)return;Pf(e,a).includes(t)!==n&&Df(e,t)}function Wf(e,t){var n;const a=window.$e,r=null==(n=null==a?void 0:a.internal)?void 0:n.call(a,"document/history/start-log",{type:"change",title:e});try{t()}finally{r&&a.internal("document/history/end-log",{id:r})}}function Uf(e,t){var n;const a=null==(n=window.elementorV2)?void 0:n.session;for(const r of e){const e=`elementor/editor-state/${r}/active-style-id`;try{(null==a?void 0:a.setSessionStorageItem)?a.setSessionStorageItem(e,t):sessionStorage.setItem(e,JSON.stringify({item:t}))}catch{}}}function Gf(e,t){var n,a,r,i;const o=null==(n=zf())?void 0:n.actions;if(!(null==o?void 0:o.create))throw new Error("Classes cannot be created here");if(!Of(e))throw new Error("This element can't carry classes — it is an Elementor 3 widget");const s=o.create(t,[]);return Df(e,s),null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.editorDocuments)?void 0:r.setDocumentModifiedStatus)||i.call(r,!0),s}function Hf(e,t){var n,a,r,i;const o=`elementor/editor-state/${e}/active-style-id`,s=null==(n=window.elementorV2)?void 0:n.session,l=()=>{try{(null==s?void 0:s.setSessionStorageItem)?s.setSessionStorageItem(o,t):sessionStorage.setItem(o,JSON.stringify({item:t}))}catch{}};l();const c=null==(a=window.elementorV2)?void 0:a.editorElements;if(null==c?void 0:c.selectElement){try{null==(i=null==(r=window.$e)?void 0:r.run)||i.call(r,"document/elements/deselect-all")}catch{}window.setTimeout(()=>{l(),c.selectElement(e)},60)}}function Kf(e){return yf(e)}function qf(e){var t,n,a,r,i,o,s,l;if(!e)return null;const c=null==(t=Af(e))?void 0:t.model;if(!c)return null;const d=(null==(n=c.get)?void 0:n.call(c,"widgetType"))||(null==(a=c.get)?void 0:a.call(c,"elType"))||"",u=(null==(o=null==(i=null==(r=window.elementor)?void 0:r.widgetsCache)?void 0:i[d])?void 0:o.title)||d.replace(/^e-/,"").replace(/-/g," ");return{label:(null==(l=null==(s=c.get)?void 0:s.call(c,"editor_settings"))?void 0:l.title)||u,kind:u}}const Jf=["hover","focus","active"];function Yf(e){const t=e.match(/^\s*&?:(hover|focus|active)\b\s*\{?\s*/i);if(!t)return{state:null,body:e,prefix:""};const n=t[1].toLowerCase();return{state:n,body:e.slice(t[0].length).replace(/\}\s*$/,""),prefix:`:${n} `}}function Xf(){var e,t,n,a;return(null==(a=null==(n=null==(t=null==(e=window.elementor)?void 0:e.channels)?void 0:t.deviceMode)?void 0:n.request)?void 0:a.call(n,"currentMode"))||"desktop"}function Qf(){var e,t,n;const a=(null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorResponsive)?void 0:t.getBreakpoints)?void 0:n.call(t))??[];return a.length?a.map(e=>({id:e.id,label:e.label})):[{id:"desktop",label:"Desktop"}]}function Zf(e){var t,n,a;const r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorResponsive)?void 0:n.getBreakpointsTree)?void 0:a.call(n);if(!r)return"desktop"===e?[]:["desktop"];const i=[],o=(t,n)=>t.id===e?(i.push(...n),!0):(t.children??[]).some(e=>o(e,[...n,t.id]));return o(r,[]),i.reverse()}function eg(e){var t;return(null==(t=Qf().find(t=>t.id===e))?void 0:t.label)??e}function tg(e=null){return{breakpoint:Xf(),state:e}}function ng(e,t){var n;return null==(n=null==e?void 0:e.variants)?void 0:n.find(e=>{var n,a;return(null==(n=e.meta)?void 0:n.breakpoint)===t.breakpoint&&(null==(a=e.meta)?void 0:a.state)===t.state})}const ag="local";function rg(){var e;return(null==(e=window.elementorV2)?void 0:e.editorElements)??null}function ig(){var e,t,n,a,r,i;return(null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorStyles)?void 0:t.getStylesSchema)?void 0:n.call(t))??(null==(i=null==(r=null==(a=window.elementor)?void 0:a.config)?void 0:r.atomic)?void 0:i.styles_schema)??{}}function og(){return Object.keys(ig()).sort()}const sg={"grid-template-columns":["2","3","4","5","6","repeat(auto-fit, minmax(250px, 1fr))","1fr 2fr","2fr 1fr"],"grid-template-rows":["2","3","4","auto 1fr","1fr auto"],"grid-column":["span 2","span 3","1 / -1"],"grid-row":["span 2","span 3","1 / -1"],grid:["2","3","4","5","6"],cols:["2","3","4","5","6"],border:["1px solid","2px solid","1px dashed"]};const lg={top:"inset-block-start",right:"inset-inline-end",bottom:"inset-block-end",left:"inset-inline-start","border-top-width":"border-width:block-start","border-right-width":"border-width:inline-end","border-bottom-width":"border-width:block-end","border-left-width":"border-width:inline-start","padding-top":"padding:block-start","padding-right":"padding:inline-end","padding-bottom":"padding:block-end","padding-left":"padding:inline-start","margin-top":"margin:block-start","margin-right":"margin:inline-end","margin-bottom":"margin:block-end","margin-left":"margin:inline-start","row-gap":"gap:row","column-gap":"gap:column","background-color":"background:color","transform-origin":"transform:transform-origin",perspective:"transform:perspective","perspective-origin":"transform:perspective-origin",cols:"grid-template-columns","grid-cols":"grid-template-columns","grid-rows":"grid-template-rows","flex-grow":"flex:flexGrow","flex-shrink":"flex:flexShrink","flex-basis":"flex:flexBasis","border-top-left-radius":"border-radius:start-start","border-top-right-radius":"border-radius:start-end","border-bottom-right-radius":"border-radius:end-end","border-bottom-left-radius":"border-radius:end-start"},cg=new Set(["line-height","opacity"]);function dg(e){return/^\s*-?[a-z][a-z-]*\s*:/i.test(Yf(e).body)}function ug(e){const t=[];let n=0,a="";for(const r of e)"("===r&&n++,")"===r&&(n=Math.max(0,n-1)),";"!==r&&"\n"!==r||0!==n?a+=r:(t.push(a),a="");return t.push(a),t.map(e=>{const t=e.indexOf(":");return t<0?null:{property:e.slice(0,t).trim().toLowerCase(),value:e.slice(t+1).trim()}}).filter(e=>Boolean(e&&e.property&&e.value))}function pg(e){const t=[];let n=0,a="";for(const r of e.trim())"("===r&&n++,")"===r&&(n=Math.max(0,n-1)),/\s/.test(r)&&0===n?(a&&t.push(a),a=""):a+=r;return a&&t.push(a),t}function mg(e,t,n){var a,r,i;const o=(null==(a=t.settings)?void 0:a.available_units)??["px","%","em","rem","vw","vh","custom"],s=o.includes("custom"),l=e.trim().toLowerCase();if("auto"===l)return o.includes("auto")?{$$type:"size",value:{size:"",unit:"auto"}}:s?{$$type:"size",value:{size:"auto",unit:"custom"}}:null;const c=l.match(/^(-?\d*\.?\d+)([a-z%]*)$/);if(c){const e=Number(c[1]);let a=c[2];if(!a)if(0===e)a=o.includes("px")?"px":o[0];else{if(cg.has(n)||!o.includes((null==(r=t.settings)?void 0:r.default_unit)??"px"))return s?{$$type:"size",value:{size:c[1],unit:"custom"}}:null;a=(null==(i=t.settings)?void 0:i.default_unit)??"px"}if(o.includes(a))return{$$type:"size",value:{size:e,unit:a}}}return s?{$$type:"size",value:{size:e.trim(),unit:"custom"}}:null}const hg=["global-color-variable","global-font-variable","global-size-variable","global-custom-size-variable"];function fg(e){return!e.includes("size")||Boolean(window.elementorPro)}const gg={"global-color-variable":["global-color-variable"],"global-font-variable":["global-font-variable"],"global-size-variable":["global-size-variable","global-custom-size-variable"]};function vg(e){if(e&&"object"==typeof e){const t=e.value;return t&&"object"==typeof t&&"size"in t?"custom"===t.unit?String(t.size):`${t.size}${t.unit??""}`:String(t??"")}return String(e??"")}function bg(){var e,t,n,a;const r=(null==(a=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorVariables)?void 0:t.service)?void 0:n.variables)?void 0:a.call(n))??{};return Object.entries(r).filter(([,e])=>e&&!e.deleted&&hg.includes(e.type)&&fg(e.type)).sort(([,e],[,t])=>(e.order??Number.MAX_SAFE_INTEGER)-(t.order??Number.MAX_SAFE_INTEGER)).map(([e,t])=>({id:e,label:String(t.label),value:vg(t.value),type:t.type}))}function yg(e){const t=e.trim().match(/^-?\d*\.?\d+([a-z%]+)$/i);return t?t[1].toLowerCase():"custom"}function kg(e,t){var n;for(const a of function(e){return e&&"union"===e.kind?Object.values(e.prop_types??{}).map(e=>String(e.key)).filter(e=>e in gg&&fg(e)):[]}(t))if(gg[a].includes(e.type)){if("global-size-variable"===a){const a=Object.values((null==t?void 0:t.prop_types)??{}).find(e=>"size"===e.key),r=null==(n=null==a?void 0:a.settings)?void 0:n.available_units;if(r&&!r.includes(yg(e.value)))continue}return a}return null}const wg=e=>"grid-track-size"===(null==e?void 0:e.key)||Object.values((null==e?void 0:e.prop_types)??{}).some(e=>"grid-track-size"===e.key),xg=e=>/^\s*\d+\s*(fr)?\s*$/i.test(String(e??""));function Eg(e,t){const n=e.trim().match(/^var\(\s*--([a-zA-Z0-9_-]+)\s*\)$/);if(!n)return null;for(const a of bg().filter(e=>e.label===n[1])){if(wg(t)&&!xg(a.value))continue;const e=kg(a,t);if(e)return{$$type:e,value:a.id}}return null}function _g(e){var t;const n=ig(),a=lg[e];if(null==a?void 0:a.includes(":")){const[e,r]=a.split(":"),i=n[e],o=(null==i?void 0:i.shape)?i:Object.values((null==i?void 0:i.prop_types)??{}).find(e=>e.shape&&"size"!==e.key);return null==(t=null==o?void 0:o.shape)?void 0:t[r]}return n[a??e]}function Rg(e){const t=e.label.match(/^grid-auto-(\d+)$/);if(t)return`up to ${t[1]} columns, wraps by itself`;const n=e.label.match(/^grid-(\d)-(\d)$/);if(n)return`${n[1]} : ${n[2]} columns, stacks on smaller screens`;const a=e.label.match(/^grid-(\d+)$/);if(a)return`${a[1]} equal ${"1"===a[1]?"column":"columns"}`;const r=String(e.value??"");return r.length>40?`${r.slice(0,38)}…`:r}const Sg=e=>"grid"===e?"grid-template-columns":"border"===e?"border-color":e;function Cg(e){const t=_g(Sg(e));return wg(t)?bg().filter(e=>/^grid-(\d|auto-)/.test(e.label)||xg(e.value)):bg().filter(e=>null!==kg(e,t))}function $g(e){var t,n,a,r,i;const o=null==(i=null==(r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorVariables)?void 0:n.service)?void 0:a.variables)?void 0:r.call(a))?void 0:i[e];return o&&!o.deleted?String(o.label):null}function Ng(e){var t;const n=e.trim();return/^var\(\s*--[a-zA-Z0-9_-]+\s*(,[^)]*)?\)$/.test(n)||"undefined"!=typeof CSS&&(null==(t=CSS.supports)?void 0:t.call(CSS,"color",n))?{$$type:"color",value:n}:null}const Tg={dimensions:["block-start","inline-end","block-end","inline-start"],"border-width-v2":["block-start","inline-end","block-end","inline-start"],"border-radius-v2":["start-start","start-end","end-end","end-start"]};const Mg=new Set(Object.keys(Tg)),zg=new Set([...Mg,"layout-direction","flex","transform-origin","perspective-origin"]);function Lg(e,t,n){var a,r;if(/!important/i.test(e))return null;const i=pg(e);if("union"===t.kind){const a=Eg(e,t);if(a)return a;const r=Object.values(t.prop_types??{}).filter(e=>"dynamic"!==e.key&&!String(e.key).includes("variable")),o=r.filter(e=>!zg.has(String(e.key))),s=r.filter(e=>zg.has(String(e.key))),l=(1===i.length?[...o,...s]:[...s,...o]).sort((e,t)=>Number("grid-track-size"===t.key)-Number("grid-track-size"===e.key));for(const t of l){const a=Lg(e,t,n);if(a)return a}return null}const o=String(t.key??"");if("grid-track-size"===o){const t=e.trim(),n=t.match(/^(\d+)$/)??t.match(/^repeat\(\s*(\d+)\s*,\s*1fr\s*\)$/i);return n&&Number(n[1])>=1?{$$type:o,value:{size:Number(n[1]),unit:"fr"}}:t?{$$type:o,value:{size:t,unit:"custom"}}:null}if("size"===o)return 1===i.length||/^[a-z-]+\(/i.test(e.trim())?mg(e,t,n):null;if("color"===o)return Ng(e);if(Mg.has(o)&&t.shape){const e=function(e){const[t,n=t,a=t,r=n]=e;return e.length>=1&&e.length<=4?[t,n,a,r]:null}(i);if(!e)return null;const a={};for(const[r,i]of Tg[o].entries()){const o=t.shape[i],s="union"===(null==o?void 0:o.kind)?Lg(e[r],o,n):mg(e[r],o??{},n);if(!s)return null;a[i]=s}return{$$type:o,value:a}}if("layout-direction"===o&&t.shape&&i.length<=2){const[e,a=e]=i,r=(e,t)=>"union"===(null==t?void 0:t.kind)?Lg(e,t,n):mg(e,t,n),s=r(e,t.shape.row),l=r(a,t.shape.column);return s&&l?{$$type:o,value:{row:s,column:l}}:null}if("background"===o){const n=Eg(e,null==(a=t.shape)?void 0:a.color)??Ng(e);return n?{$$type:o,value:{color:n}}:null}if("flex"===o&&t.shape)return function(e,t,n){const a=t.shape??{},r=e=>({$$type:"number",value:Number(e)}),i=e=>mg(e,a.flexBasis??{},n),o=e=>/^-?\d*\.?\d+$/.test(e);let s,l,c;if(1===e.length&&"none"===e[0])[s,l,c]=[0,0,"auto"];else if(1===e.length&&"auto"===e[0])[s,l,c]=[1,1,"auto"];else if(1===e.length&&o(e[0]))[s,l,c]=[e[0],1,"0%"];else if(1===e.length)[s,l,c]=[1,1,e[0]];else if(2===e.length&&o(e[1]))[s,l,c]=[e[0],e[1],"0%"];else if(2===e.length)[s,l,c]=[e[0],1,e[1]];else{if(3!==e.length)return null;[s,l,c]=[e[0],e[1],e[2]]}if(!o(String(s))||!o(String(l)))return null;const d=i(c);return d?{$$type:"flex",value:{flexGrow:r(s),flexShrink:r(l),flexBasis:d}}:null}(i,t,n);if("box-shadow"===o)return function(e,t){var n;const a=(null==(n=t.item_prop_type)?void 0:n.shape)??{},r=e=>a[e]??Og(Pg),i=[];if("none"===e.trim())return null;for(const o of Ag(e)){const e=pg(o),t=e.includes("inset"),n=e.find(e=>"inset"!==e&&!/^-?\d|^\.\d/.test(e)&&Fg(e)),s=e.filter(e=>"inset"!==e&&e!==n);if(s.length<2||s.length>4)return null;const[l,c,d="0",u="0"]=s,p={hOffset:mg(l,r("hOffset"),"box-shadow"),vOffset:mg(c,r("vOffset"),"box-shadow"),blur:mg(d,r("blur"),"box-shadow"),spread:mg(u,r("spread"),"box-shadow")};if(Object.values(p).some(e=>!e))return null;i.push({$$type:"shadow",value:{...p,color:(n&&Eg(n,a.color))??Ng(n??"rgba(0, 0, 0, 1)")??{$$type:"color",value:n},position:t?{$$type:"string",value:"inset"}:null}})}return i.length?{$$type:"box-shadow",value:i}:null}(e,t);if("filter"===o||"backdrop-filter"===o)return function(e,t,n){var a,r,i,o,s,l;const c=Dg(e);if(!c)return null;const d=(null==(i=null==(r=null==(a=t.item_prop_type)?void 0:a.shape)?void 0:r.args)?void 0:i.prop_types)??{},u=[];for(const{name:p,args:m}of c){const e=Bg[p];if(!e)return null;let t=null;if("drop-shadow"===e){const e=(null==(o=d["drop-shadow"])?void 0:o.shape)??{},a=pg(m),r=a.find(e=>!/^-?\d|^\.\d/.test(e)&&Fg(e)),[i,s,l="0"]=a.filter(e=>e!==r),c=i&&mg(i,e.xAxis??Og(Pg),n),u=s&&mg(s,e.yAxis??Og(Pg),n),p=mg(l,e.blur??Og(Pg),n);if(!c||!u||!p)return null;t={xAxis:c,yAxis:u,blur:p,color:(r&&Eg(r,e.color))??Ng(r??"rgba(0, 0, 0, 1)")??{$$type:"color",value:r}}}else{const a=(null==(l=null==(s=d[e])?void 0:s.shape)?void 0:l.size)??("blur"===e?Og(Pg,"px"):"hue-rotate"===e?Og(jg,"deg"):Og(["%","custom"],"%"));let r=m;"intensity"!==e&&"color-tone"!==e||!/^-?\d*\.?\d+$/.test(m)||(r=Math.round(1e3*Number(m))/10+"%");const i=mg(r,a,n);if(!i)return null;t={size:i}}u.push({$$type:"css-filter-func",value:{func:{$$type:"string",value:p},args:{$$type:e,value:t}}})}return{$$type:n,value:u}}(e,t,o);if("transform"===o)return function(e,t){var n,a,r;const i=Dg(e);if(!i)return null;const o=(null==(r=null==(a=null==(n=t.shape)?void 0:n["transform-functions"])?void 0:a.item_prop_type)?void 0:r.prop_types)??{},s=[];for(const{name:l,args:c}of i){const e=Ig(l,c.split(",").map(e=>e.trim()).filter(Boolean),o);if(!e)return null;s.push(e)}return{$$type:"transform",value:{"transform-functions":{$$type:"transform-functions",value:s}}}}(e,t);if("transition"===o)return function(e,t){var n,a;const r=(null==(a=null==(n=t.item_prop_type)?void 0:n.shape)?void 0:a.size)??Og(["ms","s","custom"],"ms"),i=[];for(const o of Ag(e)){const e=pg(o),t=e.filter(e=>/^\d*\.?\d+m?s$/.test(e)),n=e.filter(e=>!t.includes(e));if(1!==t.length||n.length>1)return null;if("all"!==(n[0]??"all"))return null;const a=mg(t[0],r,"transition");if(!a)return null;i.push({$$type:"selection-size",value:{selection:{$$type:"key-value",value:{key:{$$type:"string",value:"All properties"},value:{$$type:"string",value:"all"}}},size:a}})}return i.length?{$$type:"transition",value:i}:null}(e,t);if("transform-origin"===o||"perspective-origin"===o)return function(e,t,n){var a;const r=Object.keys(t.shape??{x:1,y:1});if(e.length<1||e.length>r.length)return null;const i=1!==e.length||"top"!==e[0]&&"bottom"!==e[0]?1===e.length?[e[0],"50%"]:e:["50%",e[0]],o={};for(const[s,l]of r.entries()){const e=i[s];if(void 0===e)continue;const r=mg(Vg[e]??e,(null==(a=t.shape)?void 0:a[l])??Og(Pg),n);if(!r)return null;o[l]=r}return{$$type:n,value:o}}(i,t,o);if("number"===t.kind||"number"===o){const t=Number(e);return Number.isFinite(t)&&""!==e.trim()?{$$type:o||"number",value:t}:null}if("string"===t.kind){const n=e.trim(),a=null==(r=t.settings)?void 0:r.enum;return a&&!a.includes(n)?null:{$$type:o||"string",value:n}}return null}function Ag(e){const t=[];let n=0,a="";for(const r of e)"("===r&&n++,")"===r&&(n=Math.max(0,n-1)),","===r&&0===n?(t.push(a.trim()),a=""):a+=r;return a.trim()&&t.push(a.trim()),t}function Og(e,t){return{kind:"object",key:"size",settings:{available_units:e,default_unit:t}}}const Pg=["px","em","rem","vw","vh","ch","%","custom"],jg=["deg","rad","grad","turn","custom"];function Fg(e){return/^(#|rgb|hsl|var\(|oklch|lab|lch|color\()/i.test(e)||Boolean(Ng(e))}const Bg={blur:"blur",brightness:"intensity",contrast:"intensity",saturate:"intensity","hue-rotate":"hue-rotate",grayscale:"color-tone",invert:"color-tone",sepia:"color-tone","drop-shadow":"drop-shadow"};function Dg(e){const t=[],n=/([a-z-]+[0-9a-z]*)\(([^()]*(?:\([^()]*\)[^()]*)*)\)/gi;let a,r=e.trim();for(;a=n.exec(e);)t.push({name:a[1].toLowerCase(),args:a[2].trim()}),r=r.replace(a[0],"");return t.length&&""===r.trim()?t:null}function Ig(e,t,n){const a=(e,t)=>{var a,r;return(null==(r=null==(a=n[e])?void 0:a.shape)?void 0:r[t])??Og("transform-move"===e?Pg:jg,"transform-move"===e?"px":"deg")},r=(e,t)=>{const n={};for(const[r,i]of Object.entries(t)){const t=mg(i,a(e,r),"transform");if(!t)return null;n[r]=t}return{$$type:e,value:n}},i=e=>{const t={};for(const[n,a]of Object.entries(e)){const e=Number(a);if(!Number.isFinite(e))return null;t[n]={$$type:"number",value:e}}return{$$type:"transform-scale",value:t}},[o,s,l]=t,c="0px",d="0deg";switch(e){case"translate":return r("transform-move",{x:o,y:s??c,z:c});case"translatex":return r("transform-move",{x:o,y:c,z:c});case"translatey":return r("transform-move",{x:c,y:o,z:c});case"translatez":return r("transform-move",{x:c,y:c,z:o});case"translate3d":return r("transform-move",{x:o,y:s??c,z:l??c});case"scale":return i({x:o,y:s??o,z:"1"});case"scalex":return i({x:o,y:"1",z:"1"});case"scaley":return i({x:"1",y:o,z:"1"});case"scalez":return i({x:"1",y:"1",z:o});case"scale3d":return i({x:o,y:s??"1",z:l??"1"});case"rotate":case"rotatez":return r("transform-rotate",{x:d,y:d,z:o});case"rotatex":return r("transform-rotate",{x:o,y:d,z:d});case"rotatey":return r("transform-rotate",{x:d,y:o,z:d});case"skew":return r("transform-skew",{x:o,y:s??d});case"skewx":return r("transform-skew",{x:o,y:d});case"skewy":return r("transform-skew",{x:d,y:o});default:return null}}const Vg={left:"0%",center:"50%",right:"100%",top:"0%",bottom:"100%"};function Wg(e,t=null){var n;const a=Kg(e),r=Xf(),i=[r,...Zf(r)].reverse(),o={};for(const s of t?[null,t]:[null])for(const e of i)Object.assign(o,(null==(n=ng(a,{breakpoint:e,state:s}))?void 0:n.props)??{});return o}function Ug(e){var t,n;const a=(null==(n=null==(t=rg())?void 0:t.getElementStyles)?void 0:n.call(t,e))??{};return Object.values(a).find(e=>(null==e?void 0:e.label)===ag)??null}function Gg(){var e,t,n,a;return(null==(a=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorStylesRepository)?void 0:t.stylesRepository)?void 0:n.getProviderByKey)?void 0:a.call(n,"global-classes"))??null}function Hg(e){var t,n,a,r,i;const o=e?Ug(e):null,s={kind:"local",id:(null==o?void 0:o.id)??null,label:"local"};if(!e)return s;let l=null;try{l=(null==(t=JSON.parse(sessionStorage.getItem(`elementor/editor-state/${e}/active-style-id`)||"{}"))?void 0:t.item)??null}catch{l=null}if(!l||!jf(e).includes(l)||l===(null==o?void 0:o.id))return s;const c=Gg();if(!((null==(a=null==(n=null==c?void 0:c.actions)?void 0:n.all)?void 0:a.call(n))??[]).some(e=>e.id===l))return s;const d=(null==(i=(r=c.actions).resolveCssName)?void 0:i.call(r,l))??l;return{kind:"class",id:l,label:`.${d}`}}function Kg(e,t=Hg(e)){var n,a,r;return"class"===t.kind&&t.id?(null==(r=null==(a=null==(n=Gg())?void 0:n.actions)?void 0:a.get)?void 0:r.call(a,t.id))??null:Ug(e)}function qg(e,t,n,a,r,i=null){const o=ig()[n];if(!o)return!1;const s=o.shape?o:Object.values(o.prop_types??{}).find(e=>e.shape&&"size"!==e.key);if(!(null==s?void 0:s.key)||!s.shape)return!1;const l=s.shape[a];if(!l)return!1;const c=Lg(r,l,n);if(!c)return!1;const d=t[n]??Wg(e,i)[n]??null;let u={};if((null==d?void 0:d.$$type)===s.key)u={...d.value};else if("size"===(null==d?void 0:d.$$type)&&Tg[s.key])for(const p of Tg[s.key])u[p]=d;else"size"===(null==d?void 0:d.$$type)&&"layout-direction"===s.key&&(u={row:d,column:d});return u[a]=c,t[n]={$$type:s.key,value:u},!0}const Jg=["none","hidden","dotted","dashed","solid","double","groove","ridge","inset","outset"];function Yg(e){return e.replace(/\/\*[\s\S]*?\*\//g," ")}function Xg(e){var t;const n=e.trim().replace(/\s+/g," ");if(n.includes("&")&&!n.startsWith("&"))return{kind:"nested",selector:n};const a=n.startsWith("&")?n.slice(1):(null==(t=n.match(/^[^\s>+~:]*(.*)$/))?void 0:t[1])??"";if(!a.trim())return{kind:"self"};const r=a.trim().match(/^:(hover|focus|active)$/i);return r?{kind:"state",state:r[1].toLowerCase()}:{kind:"nested",selector:`&${/^[\s>+~]/.test(a)?` ${a.trim()}`:a.trim()}`.replace(/^& ([>+~])/,"& $1")}}function Qg(e){const t=Yg(e),n=new Map,a=new Map,r=[{state:null,nested:null}];let i="";const o=e=>{const t=r[r.length-1],i=ug(e);i.length&&(t.nested?a.set(t.nested,[...a.get(t.nested)??[],...i]):n.set(t.state,[...n.get(t.state)??[],...i]))};for(const s of t)if("{"===s){const e=Math.max(i.lastIndexOf(";"),i.lastIndexOf("}"));o(i.slice(0,e+1));const t=i.slice(e+1),n=r[r.length-1];if(n.nested)r.push({state:null,nested:`${n.nested}${t.trim().replace(/^&/,"")}`});else{const e=Xg(t);r.push("nested"===e.kind?{state:null,nested:e.selector}:{state:"state"===e.kind?e.state:n.state,nested:null})}i=""}else"}"===s?(o(i),r.length>1&&r.pop(),i=""):i+=s;return o(i),[...[...n.entries()].map(([e,t])=>({state:e,declarations:t})),...[...a.entries()].map(([e,t])=>({state:null,declarations:t,selector:e}))]}function Zg(e){let t="";const n=[];let a=0,r="",i="";for(const o of e)if("{"===o){if(0===a){const e=Math.max(t.lastIndexOf(";"),t.lastIndexOf("}"),t.lastIndexOf("\n"));r=t.slice(e+1).trim(),t=t.slice(0,e+1),i=""}else i+=o;a+=1}else"}"===o?(a=Math.max(0,a-1),0===a?(r&&n.push({selector:r,body:i.trim()}),r=""):i+=o):0===a?t+=o:i+=o;return{top:t.trim(),rules:n}}function ev(e,t){return[e.trim(),...t.map(e=>`${e.selector} { ${e.body.trim()} }`)].filter(Boolean).join("\n")}const tv=/\/\*\s*(auto layout|inside auto layout|frame|typography|rectangle|group)\b/i;function nv(e,t,n=null){var a,r,i,o,s,l,c,d;const u=ig(),p={props:{},css:[],rejected:[],state:n},m=vv(t).flatMap(e=>"grid"===e.property&&jv(e.value)?[{property:"display",value:"grid"},{property:"grid-template-columns",value:e.value.trim()}]:function(e){if("border"!==e.property||/!important/i.test(e.value))return null;const t=pg(e.value);if(t.length<2||t.length>3)return null;const n=t.find(e=>Jg.includes(e.toLowerCase())),a=t.find(e=>e!==n&&/^(\d*\.?\d+[a-z%]*|thin|medium|thick|var\(.+\)|calc\(.+\))$/i.test(e)&&!Fg(e)),r=t.find(e=>e!==n&&e!==a);return n&&(a||r)&&t.length===[n,a,r].filter(Boolean).length?[...a?[{property:"border-width",value:a}]:[],{property:"border-style",value:n.toLowerCase()},...r?[{property:"border-color",value:r}]:[]]:null}(e)??[e]);for(const h of m){const{property:t,value:r}=h,i=lg[t];if(null==i?void 0:i.includes(":")){const[t,a]=i.split(":");if(!/!important/i.test(r)&&qg(e,p.props,t,a,r,n))continue}else{const a=i??t,o=u[a],s=o?Lg(r,o,a):null;if(s){const t=null==s?void 0:s.$$type;if(hg.includes(t)){const e=$g(String(s.value));e&&(p.notes=[...p.notes??[],`linked to ${e}`])}const r=p.props[a]??Wg(e,n)[a];p.props[a]="transform"===a&&"transform"===(null==r?void 0:r.$$type)?{...s,value:{...r.value,...s.value}}:s;continue}}if(0!==(r.match(/\(/g)??[]).length-(r.match(/\)/g)??[]).length){p.rejected.push({declaration:h,reason:`${t}: unfinished value`});continue}"undefined"==typeof CSS||(null==(a=CSS.supports)?void 0:a.call(CSS,t,r.replace(/\s*!important\s*$/i,"")))||t.startsWith("--")?p.css.push(h):p.rejected.push({declaration:h,reason:`${r} is not a value for ${t}`})}if(p.props["grid-template-columns"]||p.props["grid-template-rows"]){const t=(null==(r=p.props.display)?void 0:r.value)??(null==(i=Wg(e,n).display)?void 0:i.value),a=null==(d=null==(c=null==(l=null==(s=null==(o=window.elementor)?void 0:o.getContainer)?void 0:s.call(o,e))?void 0:l.model)?void 0:c.get)?void 0:d.call(c,"elType");"grid"!==t&&"inline-grid"!==t&&"e-grid"!==a&&(p.notes=[...p.notes??[],"needs display: grid"])}return p}function av(e){var t;return e?(null==(t=rg())?void 0:t.createElementStyle)?Ff(e)?null:"Only Elementor 4 elements can be styled from here":"This editor can't style elements this way":"Select an element first"}function rv(e){var t;const n=null==(t=window.elementorV2)?void 0:t.utils;return(null==n?void 0:n.encodeString)?n.encodeString(e):btoa(unescape(encodeURIComponent(e)))}function iv(e){var t;if(!e)return"";try{const n=null==(t=window.elementorV2)?void 0:t.utils;return(null==n?void 0:n.decodeString)?n.decodeString(e,""):decodeURIComponent(escape(atob(e)))}catch{return""}}function ov(e){var t,n,a,r,i,o,s,l,c,d,u,p,m;const h=(null==(i=null==(r=null==(a=null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))?void 0:a.model)?void 0:r.get)?void 0:i.call(r,"widgetType"))||(null==(d=null==(c=null==(l=null==(s=null==(o=window.elementor)?void 0:o.getContainer)?void 0:s.call(o,e))?void 0:l.model)?void 0:c.get)?void 0:d.call(c,"elType")),f=(null==(m=null==(p=null==(u=rg())?void 0:u.getElementType)?void 0:p.call(u,h))?void 0:m.propsSchema)??{};if(f.classes)return"classes";const g=Object.entries(f).find(([,e])=>"classes"===(null==e?void 0:e.key));return(null==g?void 0:g[0])??"classes"}function sv(e,t,n=[]){const a=Zg(e),r=new Set(n.map(e=>e.selector)),i=[...a.rules.filter(e=>!r.has(e.selector)),...n];return ev(function(e,t){let n=e.trim();for(const{property:a,value:r}of t){const e=`${a}: ${r};`,t=new RegExp(`(^|[;\\n])\\s*${a.replace(/[-]/g,"\\-")}\\s*:[^;\\n]*;?`,"i");n=t.test(n)?n.replace(t,(t,n)=>`${n}${n?"\n":""}${e}`):[n,e].filter(Boolean).join("\n")}return n}(a.top,t),i)}function lv(){var e;const t=document.getElementById("elementor-preview-iframe");return(null==(e=null==t?void 0:t.contentDocument)?void 0:e.head)??null}function cv(e){const t=lv();if(!t)return"";const n=new RegExp(`\\.${e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(?![\\w-])`);return Array.from(t.querySelectorAll("style")).map(e=>e.textContent??"").filter(e=>n.test(e)).join("\n")}function dv(e){window.setTimeout(()=>{const t=Ug(e);if(!(null==t?void 0:t.id)||!lv())return;(t.variants??[]).some(e=>{var t;return Object.keys(e.props??{}).length||iv(null==(t=e.custom_css)?void 0:t.raw).trim()})&&!cv(String(t.id))&&window.dispatchEvent(new CustomEvent("elementor/editor-v2/editor-elements/style"))},350)}let uv=Promise.resolve();async function pv(e,t,n=1200){if(!lv())return;const a=Date.now()+n;for(;Date.now()<a;){if(cv(e)!==t)return;await new Promise(e=>setTimeout(e,30))}}async function mv(e,t){var n,a,r,i;const o=rg(),s=null==(a=null==(n=window.elementorV2)?void 0:n.editorV1Adapters)?void 0:a.undoable,l=Nv(t);if(!o||0===l)return 0;const c=tg(t.state??null),d=Hg(e);if("class"===d.kind&&d.id)return await async function(e,t,n,a){var r,i,o,s,l,c,d;const u=Gg(),p=e.id;if(!(null==(r=null==u?void 0:u.actions)?void 0:r.updateProps))throw new Error("Global classes can't be edited here");const m=null==(o=null==(i=window.elementorV2)?void 0:i.editorGlobalClasses)?void 0:o.loadExistingClasses;if(!m)throw new Error("This editor version can't edit classes safely");await m([p]),await uv;const h=String((null==(l=(s=u.actions).resolveCssName)?void 0:l.call(s,p))??e.label.replace(/^\./,"")),f=cv(h),g=()=>{var e,a,r,i;const o=ng(u.actions.get(p),n),s=Object.fromEntries(Object.keys(t.props).map(e=>{var t;return[e,structuredClone((null==(t=null==o?void 0:o.props)?void 0:t[e])??null)]})),l=(null==o?void 0:o.custom_css)??{raw:""};return Object.keys(t.props).length&&u.actions.updateProps({id:p,meta:{...n},props:t.props}),(t.css.length||t.clearCss||(null==(e=t.nested)?void 0:e.length))&&(null==(i=(r=u.actions).updateCustomCss)||i.call(r,{id:p,meta:{...n},custom_css:{raw:rv(t.clearCss?"":sv(iv(null==(a=null==o?void 0:o.custom_css)?void 0:a.raw),t.css,t.nested))}})),{prevProps:s,prevCss:l}},v=null==(d=null==(c=window.elementorV2)?void 0:c.editorV1Adapters)?void 0:d.undoable;if(!v)return g(),void(uv=pv(h,f));v({do:()=>g(),undo:(e,a)=>{var r,i,o;Object.keys(a.prevProps).length&&u.actions.updateProps({id:p,meta:{...n},props:a.prevProps}),(t.css.length||t.clearCss||(null==(r=t.nested)?void 0:r.length))&&(null==(o=(i=u.actions).updateCustomCss)||o.call(i,{id:p,meta:{...n},custom_css:a.prevCss}))},redo:()=>g()},{title:e.label,subtitle:(1===a?"Style":`${a} styles`)+" set from the palette"})({}),uv=pv(h,f)}(d,t,c,l),l;const u=t.css.length>0||Boolean(t.clearCss)||Boolean(null==(r=t.nested)?void 0:r.length),p=()=>{var n,a;const r=Ug(e),i=ng(r,c),s=t.clearCss?"":t.css.length||(null==(n=t.nested)?void 0:n.length)?sv(iv(null==(a=null==i?void 0:i.custom_css)?void 0:a.raw),t.css,t.nested):null,l=null!==s?{custom_css:{raw:rv(s)}}:{};if(!r){return{createdId:o.createElementStyle({elementId:e,classesProp:ov(e),label:ag,meta:{...c},props:t.props,...l})}}const d=Object.fromEntries(Object.keys(t.props).map(e=>{var t;return[e,structuredClone((null==(t=null==i?void 0:i.props)?void 0:t[e])??null)]}));return o.updateElementStyle({elementId:e,styleId:r.id,meta:{...c},props:t.props,...l}),{styleId:r.id,prevProps:d,prevCss:(null==i?void 0:i.custom_css)??{raw:""},snapshot:structuredClone(r)}};if(!s)return p(),dv(e),l;return s({do:()=>p(),undo:(t,n)=>{if(n.createdId)o.deleteElementStyle(e,n.createdId);else{if(!Ug(e)&&n.snapshot){const[t,...a]=n.snapshot.variants??[];return void o.createElementStyle({styleId:n.snapshot.id,elementId:e,classesProp:ov(e),label:ag,meta:(null==t?void 0:t.meta)??{...c},props:(null==t?void 0:t.props)??{},custom_css:(null==t?void 0:t.custom_css)??null,additionalVariants:a})}o.updateElementStyle({elementId:e,styleId:n.styleId,meta:{...c},props:n.prevProps??{},...u?{custom_css:n.prevCss}:{}})}},redo:(n,a)=>{var r;return a.createdId?(o.createElementStyle({styleId:a.createdId,elementId:e,classesProp:ov(e),label:ag,meta:{...c},props:t.props,...t.css.length||(null==(r=t.nested)?void 0:r.length)?{custom_css:{raw:rv(sv("",t.css,t.nested))}}:{}}),a):p()}},{title:(null==(i=o.getElementLabel)?void 0:i.call(o,e))??"Element",subtitle:(1===l?"Style":`${l} styles`)+" set from the palette"})({}),dv(e),l}function hv(e){return e.map(e=>`${e.property}: ${e.value}`).join("; ")}const fv=/^(grid-(column|row|area)(-start|-end)?|aspect-ratio|border(-[a-z]+)*-radius|font|background|grid-template(-[a-z]+)?|grid|transition|transform|filter|backdrop-filter|box-shadow|content|font-family|mix-blend-mode)$/;function gv(e,t){let n=function(e){let t="",n=0;const a=/--[a-zA-Z0-9_-]+/g;let r;for(;r=a.exec(e);){const a=e.slice(0,r.index),i=a.slice(-1);/var\(\s*$/i.test(a)||i&&/[a-zA-Z0-9_-]/.test(i)||(t+=e.slice(n,r.index)+`var(${r[0]})`,n=r.index+r[0].length)}return t+e.slice(n)}(t.trim());return fv.test(e)||e.startsWith("--")||!function(e){const t=e.trim();let n=0;for(let a=0;a<t.length;a++){const e=t[a];if("("===e)n++;else if(")"===e)n=Math.max(0,n-1);else if(0===n){if("*"===e||"/"===e)return!0;if(("+"===e||"-"===e)&&" "===t[a-1]&&" "===t[a+1])return!0}}return!1}(n)||(n=`calc(${n})`),n}function vv(e){return e.map(e=>({...e,value:gv(e.property,e.value)}))}const bv=["font-size","color","background","padding","margin","gap","display","width","max-width","height","border-radius","font-weight","line-height","text-align","justify-content","align-items","flex-direction","opacity"];function yv(){const e=new Set(og());return bv.filter(t=>e.has(t))}function kv(e,t=8){const n=[...og(),...Object.keys(lg),"grid","border"],a=[...new Set(n)];return[...a.filter(t=>t===e),...a.filter(t=>t!==e&&t.startsWith(e)).sort((e,t)=>e.length-t.length||e.localeCompare(t)),...a.filter(t=>!t.startsWith(e)&&t.includes(e))].slice(0,t)}function wv(e){var t;if(!e||"object"!=typeof e)return null;const n=e.value;switch(e.$$type){case"global-color-variable":case"global-font-variable":case"global-size-variable":case"global-custom-size-variable":{const e=$g(String(n));return e?`var(--${e})`:null}case"grid-track-size":return"fr"===(null==n?void 0:n.unit)?`repeat(${n.size}, 1fr)`:null==(null==n?void 0:n.size)?null:String(n.size);case"size":return"auto"===(null==n?void 0:n.unit)?"auto":"custom"===(null==n?void 0:n.unit)?String(n.size??""):""===(null==n?void 0:n.size)||null==(null==n?void 0:n.size)?null:`${n.size}${n.unit??""}`;case"color":case"string":case"number":return null==n?null:String(n);case"dimensions":case"border-width-v2":case"border-radius-v2":{const t=Tg[e.$$type].map(e=>wv(null==n?void 0:n[e])??"0"),[a,r,i,o]=t;return a===r&&r===i&&i===o?a:a===i&&r===o?`${a} ${r}`:r===o?`${a} ${r} ${i}`:t.join(" ")}case"layout-direction":{const e=wv(null==n?void 0:n.row)??"0",t=wv(null==n?void 0:n.column)??"0";return e===t?e:`${e} ${t}`}case"background":return wv(null==n?void 0:n.color);case"box-shadow":return Array.isArray(n)?n.map(e=>{var t;const n=(null==e?void 0:e.value)??{};return["inset"===(null==(t=n.position)?void 0:t.value)?"inset":"",wv(n.hOffset),wv(n.vOffset),wv(n.blur),wv(n.spread),wv(n.color)].filter(Boolean).join(" ")}).join(", "):null;case"filter":case"backdrop-filter":return Array.isArray(n)?n.map(e=>{var t,n,a,r;const i=null==(n=null==(t=null==e?void 0:e.value)?void 0:t.func)?void 0:n.value,o=(null==(r=null==(a=null==e?void 0:e.value)?void 0:a.args)?void 0:r.value)??{};return"drop-shadow"===i?`drop-shadow(${[o.xAxis,o.yAxis,o.blur,o.color].map(wv).join(" ")})`:`${i}(${wv(o.size)??""})`}).join(" "):null;case"transform":{const e=null==(t=null==n?void 0:n["transform-functions"])?void 0:t.value;return Array.isArray(e)?e.map(e=>{const t=(null==e?void 0:e.value)??{},n=["x","y","z"].filter(e=>t[e]).map(e=>wv(t[e]));switch(null==e?void 0:e.$$type){case"transform-move":return`translate3d(${n.join(", ")})`;case"transform-scale":return`scale3d(${n.join(", ")})`;case"transform-rotate":return["x","y","z"].filter(e=>t[e]&&"0deg"!==wv(t[e])).map(e=>`rotate${e.toUpperCase()}(${wv(t[e])})`).join(" ")||"rotate(0deg)";case"transform-skew":return`skew(${n.join(", ")})`;default:return""}}).filter(Boolean).join(" "):null}case"transition":return Array.isArray(n)?n.map(e=>{var t,n,a,r,i;return`${(null==(r=null==(a=null==(n=null==(t=null==e?void 0:e.value)?void 0:t.selection)?void 0:n.value)?void 0:a.value)?void 0:r.value)??"all"} ${wv(null==(i=null==e?void 0:e.value)?void 0:i.size)??""}`.trim()}).join(", "):null;default:return null}}function xv(e,t,n){var a;if(!e)return[];const r=[];for(const[s,l]of Object.entries(e.props??{})){const e=wv(l);r.push({property:s,value:e??"(set in the Style tab)",custom:!1,inherited:t,state:n})}const{top:i,rules:o}=Zg(iv(null==(a=e.custom_css)?void 0:a.raw));for(const s of ug(i))r.push({...s,value:s.value.replace(/;$/,""),custom:!0,inherited:t,state:n});for(const s of o)r.push({property:s.selector,value:s.body,custom:!0,inherited:t,state:n,nested:!0});return r}function Ev(e,t){var n,a,r;if(!t.custom)return void mv(e,{props:{[t.property]:null},css:[],state:t.state??null});const i=rg(),o=Hg(e),s=Kg(e,o),l=tg(t.state??null),c=ng(s,l);if(!i||!s)return;const d=(null==c?void 0:c.custom_css)??{raw:""},u=Zg(iv(d.raw)),p=t.nested?ev(u.top,u.rules.filter(e=>e.selector!==t.property)):ev(ug(u.top).filter(e=>e.property!==t.property).map(e=>`${e.property}: ${e.value.replace(/;$/,"")};`).join("\n"),u.rules),m=t=>{var n,a,r;return"class"===o.kind?null==(r=null==(a=null==(n=Gg())?void 0:n.actions)?void 0:a.updateCustomCss)?void 0:r.call(a,{id:s.id,meta:{...l},custom_css:t}):i.updateElementStyle({elementId:e,styleId:s.id,meta:{...l},props:{},custom_css:t})},h=null==(a=null==(n=window.elementorV2)?void 0:n.editorV1Adapters)?void 0:a.undoable,f={raw:rv(p)};h?h({do:()=>m(f),undo:()=>m(d)},{title:(null==(r=i.getElementLabel)?void 0:r.call(i,e))??"Element",subtitle:`${t.property} removed from the palette`})({}):m(f)}function _v(e){const t=e.startsWith("DUP_"),n=t?e.slice(4):e,a=t?"DUP_":"";if(/^h[1-6]$/i.test(n))return{prefix:`${a}h`,label:`${a}h1 – h6`,duplicate:t};const r=n.split("-")[0];return{prefix:`${a}${r}`,label:`${a}${r}…`,duplicate:t}}const Rv=[[/^(padding|margin|gap|row-gap|column-gap|inset|top|right|bottom|left|scroll-margin)/,["space","section","gap","gutter","padding","margin","spacing","pad"]],[/^(font-size|line-height|letter-spacing|word-spacing)$/,["text","h","font","heading","title","fs","type"]],[/(width|height)$/,["width","container","content","max","height","size"]],[/radius$/,["radius","round","corner"]],[/^(border|outline)/,["border","stroke","outline","line"]],[/^(color|background|border-color|outline-color)/,["text","base","primary","secondary","neutral"]]];function Sv(e){var t;const n=new Map;for(const i of Cg(e)){const{prefix:e,label:t,duplicate:a}=_v(i.label),r=n.get(e)??{prefix:e,label:t,count:0,duplicate:a};r.count+=1,r.only=1===r.count?i:void 0,n.set(e,r)}const a=(null==(t=Rv.find(([t])=>t.test(e)))?void 0:t[1])??[],r=e=>{const t=e.prefix.replace(/^DUP_/,""),n=a.indexOf(t);return-1===n?a.length:n};return[...n.values()].sort((e,t)=>Number(e.duplicate)-Number(t.duplicate)||Number(Boolean(e.only))-Number(Boolean(t.only))||r(e)-r(t))}function Cv(e,t=12){if(wg(_g(Sg(e)))){const t=Cg(e).filter(e=>/^grid-(\d|auto-)/.test(e.label)),n=e=>{var t;return Number((null==(t=e.match(/(\d+)$/))?void 0:t[1])??0)},a=(e,a=99)=>t.filter(t=>e.test(t.label)&&n(t.label)<=a).sort((e,t)=>n(e.label)-n(t.label)),r=["1-2","2-1","1-3","3-1","2-3","3-2"],i=t.filter(e=>/^grid-\d-\d$/.test(e.label)).sort((e,t)=>r.indexOf(e.label.slice(5))-r.indexOf(t.label.slice(5)));return{variables:[...a(/^grid-auto-\d+$/,6),...i,...a(/^grid-\d+$/,6).filter(e=>n(e.label)>=2)],groups:[]}}const n=function(e){var t;e=Sg(e);const n=(null==(t=Rv.find(([t])=>t.test(e)))?void 0:t[1])??[];if(0===n.length)return[];const a=e=>{const{prefix:t,duplicate:a}=_v(e.label);return a?-1:n.indexOf(t)};return Cg(e).filter(e=>-1!==a(e)).sort((e,t)=>a(e)-a(t))}(e),a=new Map;for(const s of n){const{prefix:e}=_v(s.label);a.set(e,[...a.get(e)??[],s])}const r=Sv(e),i=[],o=[];for(const[s,l]of a)if(l.length<=t)i.push(...l);else{const e=r.find(e=>e.prefix===s);e&&o.push(e)}return{variables:i,groups:o}}function $v(e,t=null){var n;const a=ng(Kg(e),tg(t));return{props:Object.fromEntries(Object.keys((null==a?void 0:a.props)??{}).map(e=>[e,null])),css:[],rejected:[],state:t,clearCss:Boolean(iv(null==(n=null==a?void 0:a.custom_css)?void 0:n.raw).trim())}}function Nv(e){var t;return Object.keys(e.props).length+e.css.length+(e.clearCss?1:0)+((null==(t=e.nested)?void 0:t.length)??0)}const Tv=new Set(["inherit","initial","unset","revert","currentcolor","none","auto","accentcolor","accentcolortext","activetext","buttonborder","buttonface","buttontext","canvas","canvastext","field","fieldtext","graytext","highlight","highlighttext","linktext","mark","marktext","selecteditem","selecteditemtext","visitedtext","activeborder","activecaption","appworkspace","background","buttonhighlight","buttonshadow","captiontext","inactiveborder","inactivecaption","inactivecaptiontext","infobackground","infotext","menu","menutext","scrollbar","threeddarkshadow","threedface","threedhighlight","threedlightshadow","threedshadow","window","windowframe","windowtext"]);function Mv(e,t){const n=t.filter(e=>!e.selector).map(t=>nv(e,vv(t.declarations),t.state)),a=function(e){return e.filter(e=>e.selector).map(e=>({selector:e.selector,body:e.declarations.map(e=>`${e.property}: ${e.value.replace(/;$/,"")};`).join(" ")}))}(t);if(a.length){const e=n.find(e=>!e.state);e?e.nested=a:n.unshift({props:{},css:[],rejected:[],state:null,nested:a})}return n}function zv(e,t){var n,a,r;const i=t.trim().replace(/^\./,""),o=Gg(),s=((null==(a=null==(n=null==o?void 0:o.actions)?void 0:n.all)?void 0:a.call(n))??[]).find(e=>e.label===i)??null,l=e?Ug(e):null,c=e?av(e)?av(e):i?((null==(d=l)?void 0:d.variants)??[]).some(e=>{var t;return Object.keys(e.props??{}).length||iv(null==(t=e.custom_css)?void 0:t.raw).trim()})?(null==(r=null==o?void 0:o.actions)?void 0:r.create)?s?null:Kf(i):"Global classes can't be edited here":"This element has no local styles to move":"Type the class name after the dot":"Select an element first";var d;return{label:i,existingId:(null==s?void 0:s.id)??null,variants:((null==l?void 0:l.variants)??[]).filter(e=>{var t;return Object.keys(e.props??{}).length||iv(null==(t=e.custom_css)?void 0:t.raw).trim()}).length,problem:c}}async function Lv(e,t){var n,a,r,i,o;const s=rg(),l=Gg(),c=Ug(e);if(!s||!l||!c)throw new Error("Nothing to move");if(t.existingId){const e=null==(a=null==(n=window.elementorV2)?void 0:n.editorGlobalClasses)?void 0:a.loadExistingClasses;if(!e)throw new Error("This editor version can't edit classes safely");await e([t.existingId])}const d=ov(e),u=structuredClone(c),p=jf(e),m=t.existingId?structuredClone(l.actions.get(t.existingId)):null,h=t=>s.updateElementSettings({id:e,props:{[d]:{$$type:"classes",value:t}},withHistory:!1});let f=t.existingId;const g=()=>{var n,a,r,i,o,c,d,p,m;if(f&&t.existingId)for(const e of u.variants??[]){const t={breakpoint:(null==(n=e.meta)?void 0:n.breakpoint)??"desktop",state:(null==(a=e.meta)?void 0:a.state)??null};Object.keys(e.props??{}).length&&l.actions.updateProps({id:f,meta:t,props:structuredClone(e.props)});const s=iv(null==(r=e.custom_css)?void 0:r.raw);if(s.trim()){const e=ng(l.actions.get(f),t),n=Zg(s);null==(c=(o=l.actions).updateCustomCss)||c.call(o,{id:f,meta:t,custom_css:{raw:rv(sv(iv(null==(i=null==e?void 0:e.custom_css)?void 0:i.raw),ug(n.top),n.rules))}})}}else f=l.actions.create(t.label,structuredClone(u.variants));const g=jf(e).filter(e=>e!==u.id);h(g.includes(f)?g:[...g,f]),s.deleteElementStyle(e,u.id),null==(m=null==(p=null==(d=window.elementorV2)?void 0:d.editorDocuments)?void 0:p.setDocumentModifiedStatus)||m.call(p,!0)},v=null==(i=null==(r=window.elementorV2)?void 0:r.editorV1Adapters)?void 0:i.undoable,b=t.existingId?cv(t.label):"";return v?v({do:()=>g(),undo:()=>(()=>{var n,a,r,i,o,c;const[g,...v]=u.variants??[];if(s.createElementStyle({styleId:u.id,elementId:e,classesProp:d,label:ag,meta:(null==g?void 0:g.meta)??{breakpoint:"desktop",state:null},props:(null==g?void 0:g.props)??{},custom_css:(null==g?void 0:g.custom_css)??null,additionalVariants:v}),h(p),!t.existingId&&f)null==(a=(n=l.actions).delete)||a.call(n,f),f=null;else if(t.existingId&&m)for(const e of u.variants??[]){const n={breakpoint:(null==(r=e.meta)?void 0:r.breakpoint)??"desktop",state:(null==(i=e.meta)?void 0:i.state)??null},a=ng(m,n),s=Object.fromEntries(Object.keys(e.props??{}).map(e=>{var t;return[e,structuredClone((null==(t=null==a?void 0:a.props)?void 0:t[e])??null)]}));Object.keys(s).length&&l.actions.updateProps({id:t.existingId,meta:n,props:s}),null==(c=(o=l.actions).updateCustomCss)||c.call(o,{id:t.existingId,meta:n,custom_css:(null==a?void 0:a.custom_css)??{raw:""}})}})(),redo:()=>g()},{title:(null==(o=s.getElementLabel)?void 0:o.call(s,e))??"Element",subtitle:`Local styles moved to .${t.label}`})({}):g(),f&&Uf([e],f),uv=pv(t.label,b),f}const Av="kitstarter-live-preview";let Ov=!1,Pv=0;function jv(e){return/^\d+$/.test(e.trim())||/^var\(\s*--grid-(\d|auto-)[a-z0-9-]*\s*\)$/i.test(e.trim())}function Fv(e){const{property:t,value:n}=e,a=/^\d+$/.test(n.trim())?Number(n.trim()):null;if("grid"===t&&!a&&jv(n))return[{property:"display",value:"grid"},{property:"grid-template-columns",value:n.trim()}];if("grid"===t&&a)return[{property:"display",value:"grid"},{property:"grid-template-columns",value:`repeat(${a}, 1fr)`}];const r="cols"===t||"grid-cols"===t?"grid-template-columns":"grid-rows"===t?"grid-template-rows":t;return"grid-template-columns"!==r&&"grid-template-rows"!==r||!a?[{property:r,value:n}]:[{property:r,value:`repeat(${a}, 1fr)`}]}const Bv="data-kitstarter-preview";function Dv(e){var t,n,a,r,i,o,s;const l=null==(a=null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))?void 0:a.view,c=null==(o=null==(i=null==(r=null==l?void 0:l.getDomElement)?void 0:r.call(l))?void 0:i.get)?void 0:o.call(i,0);if(c&&1===c.nodeType)return c;const d=(null==l?void 0:l.el)??null;return d?(null==(s=d.hasAttribute)?void 0:s.call(d,"data-id"))?d:d.firstElementChild??d:null}function Iv(){var e,t;null==(t=null==(e=lv())?void 0:e.ownerDocument)||t.querySelectorAll(`[${Bv}]`).forEach(e=>e.removeAttribute(Bv))}function Vv(){var e,t;null==(t=null==(e=lv())?void 0:e.querySelector(`#${Av}`))||t.remove(),Iv()}function Wv(e){var t,n,a;const r=Hg(e);if("class"===r.kind&&r.id){return cv(String((null==(a=null==(n=null==(t=Gg())?void 0:t.actions)?void 0:n.resolveCssName)?void 0:a.call(n,r.id))??r.label.replace(/^\./,"")))}const i=Ug(e);return(null==i?void 0:i.id)?cv(String(i.id)):""}const Uv=/(^|-)(color|background|fill|stroke)$|^background-color$|^outline-color$|^border(-[a-z]+)?-color$/;function Gv(e,t){var n,a;const r=t.trim();if(!/(var|calc|clamp|min|max)\(/i.test(r)||1!==pg(r).length)return null;const i=null==(n=document.getElementById("elementor-preview-iframe"))?void 0:n.contentDocument;if(!(null==i?void 0:i.body))return null;const o=i.createElement("div");o.style.cssText="position:absolute;visibility:hidden;pointer-events:none;left:-9999px;top:0",i.body.appendChild(o);try{if(Uv.test(e)){o.style.color=r;const e=null==(a=getComputedStyle(o).color.match(/\d+(\.\d+)?/g))?void 0:a.map(Number);return!e||e.length<3?null:e.length>3&&e[3]<1?`${Math.round(100*e[3])}% ${Hv(e)}`:Hv(e)}o.style.width=r;const t=parseFloat(getComputedStyle(o).width);return Number.isFinite(t)&&t>0?Math.round(10*t)/10+"px":null}catch{return null}finally{o.remove()}}const Hv=([e,t,n])=>`#${[e,t,n].map(e=>Math.round(e).toString(16).padStart(2,"0")).join("")}`,Kv=["e-button","e-form-submit-button"],qv=["ks_style","ks_outline","ks_pill","ks_size"],Jv=["primary","secondary","accent","base","light","dark"],Yv=/^btn(--[a-z0-9-]+)?$/i,Xv=e=>e&&"object"==typeof e&&"value"in e?e.value:e;function Qv(e){var t,n,a;const r=(null==(a=null==(n=null==(t=(e=>{var t,n;return(null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))??null})(e))?void 0:t.settings)?void 0:n.toJSON)?void 0:a.call(n))??{};return{style:String(Xv(r.ks_style)??""),outline:Boolean(Xv(r.ks_outline)),pill:Boolean(Xv(r.ks_pill)),size:String(Xv(r.ks_size)??"md")}}const Zv=e=>{const t=e.match(/^([a-z]+)(?:-(light|dark))?$/);return Boolean(t&&Jv.includes(t[1])&&(!t[2]||"light"!==t[1]&&"dark"!==t[1]))};let eb=!1;function tb(e){const t=If(),n=new Map(t.map(e=>[e.id,e.label])),a=new Map(t.map(e=>[e.label.toLowerCase(),e.id])),r=jf(e),i=r.filter(e=>!Yv.test(n.get(e)??""));var o;const s=[...(o=Qv(e),Zv(o.style)?["btn",`btn--${o.style}`,...o.outline?["btn--outline"]:[],...o.pill?["btn--pill"]:[],..."sm"===o.size||"lg"===o.size?[`btn--${o.size}`]:[]]:[]).map(e=>a.get(e)).filter(e=>Boolean(e)),...i];if(s.length!==r.length||!s.every((e,t)=>e===r[t])){eb=!0;try{!function(e,t){var n,a,r,i;const o=Of(e);if(!o)return;const s=null==(n=window.elementorV2)?void 0:n.editorEditingPanel;(null==s?void 0:s.doApplyClasses)?s.doApplyClasses(e,t,o):null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.editorElements)?void 0:r.updateElementSettings)||i.call(r,{id:e,props:{[o]:Lf(t)},withHistory:!0})}(e,s)}finally{eb=!1}}}function nb(e){var t,n,a;const r=If(),i=new Map(r.map(e=>[e.id,e.label])),o=function(e){const t=new Set(e.map(e=>e.toLowerCase()));return{style:[...t].map(e=>{var t;return null==(t=e.match(/^btn--([a-z]+-(?:light|dark))$/))?void 0:t[1]}).find(e=>e&&Zv(e))??Jv.find(e=>t.has(`btn--${e}`))??(t.has("btn")?"primary":""),outline:t.has("btn--outline"),pill:t.has("btn--pill"),size:t.has("btn--sm")?"sm":t.has("btn--lg")?"lg":"md"}}(jf(e).map(e=>i.get(e)??""));if(s=o,l=Qv(e),s.style!==l.style||s.outline!==l.outline||s.pill!==l.pill||s.size!==l.size){var s,l;eb=!0;try{null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorElements)?void 0:n.updateElementSettings)||a.call(n,{id:e,props:{ks_style:{$$type:"string",value:o.style},ks_outline:{$$type:"boolean",value:o.outline},ks_pill:{$$type:"boolean",value:o.pill},ks_size:{$$type:"string",value:o.size}},withHistory:!1})}finally{eb=!1}}}const ab={primary:"Primary",secondary:"Secondary",accent:"Accent",base:"Base",light:"Light",dark:"Dark"};function rb(e){const[t,n]=e.split("-");return`${ab[t]??t}${n?` ${n}`:""}`}function ib(e){const t=e.map(e=>({value:e,label:rb(e)})),n=(e,t)=>{var n,a,r;const i=e=>{var n,a;return!(!e||"object"!=typeof e)&&("ks_style"===(null==(n=e.value)?void 0:n.bind)&&(null==(a=e.value)?void 0:a.props)&&"options"in e.value.props?(e.value.props.options=t,!0):Object.values(e).some(i))};i(null==(r=null==(a=null==(n=window.elementor)?void 0:n.widgetsCache)?void 0:a[e])?void 0:r.atomic_controls)};n("e-button",[{value:"",label:"None"},...t]),n("e-form-submit-button",[{value:"",label:"Form default"},...t])}async function ob(e,t="GET",n){const a=window.kitstarter??{},r=String(a.restUrl??"/wp-json/").replace(/\/?$/,"/"),i=await fetch(r+e.replace(/^\//,""),{method:t,credentials:"same-origin",headers:{"X-WP-Nonce":String(a.restNonce??""),...void 0===n?{}:{"Content-Type":"application/json"}},body:void 0===n?void 0:JSON.stringify(n)}),o=await i.json().catch(()=>null);if(!i.ok){const n=new Error((null==o?void 0:o.message)||`${t} ${e} answered ${i.status}`);throw n.response={status:i.status,data:o},n.config={url:e},n}return o}const sb={variables:{},watermark:-1},lb=e=>e.startsWith("tmp-");const cb={async load(){var e,t;const n=await ob("elementor/v1/variables/list");sb.variables=(null==(e=null==n?void 0:n.data)?void 0:e.variables)??{},sb.watermark=Number((null==(t=null==n?void 0:n.data)?void 0:t.watermark)??-1)},variables:()=>sb.variables,async batchSave(e,t,n){var a;const r=function(e,t,n){const a=[];for(const[r,i]of Object.entries(t)){if(lb(r)){a.push({type:"create",variable:{...i,id:r}});continue}const t=e[r];if(!t)continue;const n={};for(const e of["label","value","order","type"])t[e]!==i[e]&&(n[e]=i[e]);Object.keys(n).length&&a.push({type:"update",id:r,variable:n})}for(const r of n)a.push({type:"delete",id:r});return a}(e,t,n);if(!r.length)return;const i=await ob("elementor/v1/variables/batch","POST",{operations:r,watermark:sb.watermark});sb.watermark=Number((null==(a=null==i?void 0:i.data)?void 0:a.watermark)??sb.watermark)},async create(e){await ob("elementor/v1/variables/create","POST",e)},async update(e,t){await ob("elementor/v1/variables/update","PUT",{id:e,...t})},async delete(e){await ob("elementor/v1/variables/delete","POST",{id:e})}},db="global-color-variable",ub="global-custom-size-variable",pb=e=>e.type??db;function mb(){var e,t;return(null==(t=null==(e=window.elementorV2)?void 0:e.editorVariables)?void 0:t.service)??(Jh()?cb:null)}async function hb(){var e,t;try{await(null==(t=null==(e=mb())?void 0:e.load)?void 0:t.call(e))}catch{}}function fb(){const e=[];for(const[t,n]of yb())n.type===db&&e.push({name:t,value:n.value});return e.sort((e,t)=>e.name.localeCompare(t.name))}function gb(){var e,t;return Boolean((null==(e=mb())?void 0:e.batchSave)&&(null==(t=mb())?void 0:t.variables))}function vb(e){return String(e&&"object"==typeof e?e.value??"":e??"")}function bb(){var e,t;const n=(null==(t=null==(e=mb())?void 0:e.variables)?void 0:t.call(e))??{},a=new Map;for(const[r,i]of Object.entries(n)){if(!i||i.deleted)continue;const e=String(i.label).toLowerCase();a.set(e,[...a.get(e)??[],{id:r,value:vb(i.value),type:String(i.type)}])}return a}function yb(){const e=new Map;for(const[t,n]of bb())e.set(t,n[0]);return e}function kb(e){const t=bb();return e.map(e=>{const n=t.get(e.name.toLowerCase())??[];if(0===n.length)return{kind:"create",write:e};if(n.some(t=>t.type!==pb(e)))return{kind:"clash",write:e};const a=n.filter(t=>{return n=t.value,a=e.value,!(n.trim().toLowerCase()===a.trim().toLowerCase());var n,a});return 0===a.length?{kind:"unchanged",write:e}:{kind:"update",write:e,ids:a.map(e=>e.id)}})}function wb(e){const t=bb();return e.flatMap(e=>{const n=t.get(e.toLowerCase())??[];return n.every(e=>e.type===db)?n.map(t=>({name:e,id:t.id})):[]})}function xb(e,t=[]){const n=kb(e),a=[...new Set(wb(t).map(e=>e.name))],r=e=>n.filter(t=>t.kind===e).map(e=>e.write.name);return{created:r("create").length,updated:r("update").length,unchanged:r("unchanged").length,removed:a.length,clashes:r("clash"),duplicates:[],removing:a}}async function Eb(e,t=[]){var n,a;const r=mb();if(!(null==r?void 0:r.batchSave))throw new Error("This editor can't save variables. Switch the site to Elementor 4.");try{await(null==(n=r.load)?void 0:n.call(r))}catch{}const i=r.variables()??{},o=kb(e),s=wb(t).map(e=>e.id),l={},c={};let d=Object.values(i).reduce((e,t)=>Math.max(e,Number((null==t?void 0:t.order)??0)),0);o.forEach((e,t)=>{if("create"===e.kind)d+=1,c[`tmp-${Date.now()}-${t}`]={label:e.write.name,value:e.write.value,type:pb(e.write),order:d};else if("update"===e.kind)for(const n of e.ids)l[n]=i[n],c[n]={...i[n],value:e.write.value}});for(const m of s)l[m]=i[m];const u={created:o.filter(e=>"create"===e.kind).length,updated:o.filter(e=>"update"===e.kind).length,unchanged:o.filter(e=>"unchanged"===e.kind).length,removed:new Set(wb(t).map(e=>e.name)).size};if(window.kitstarterFramework={lastSave:{after:c,deleted:s,skipped:o.filter(e=>"clash"===e.kind).map(e=>e.write.name),at:(new Date).toISOString()}},u.created+u.updated+u.removed===0)return u;try{await r.batchSave(l,c,s)}catch(p){if(404!==_b(p))throw Rb(p);await Sb(r,l,c,s)}try{await(null==(a=r.load)?void 0:a.call(r))}catch{}return u}function _b(e){var t;return Number((null==(t=null==e?void 0:e.response)?void 0:t.status)??(null==e?void 0:e.status)??0)||null}function Rb(e){var t,n;const a=null==(t=null==e?void 0:e.response)?void 0:t.data,r=_b(e),i=(null==a?void 0:a.data)&&"object"==typeof a.data?Object.values(a.data).map(e=>(null==e?void 0:e.message)||(null==e?void 0:e.code)).filter(Boolean):[],o=[...new Set(i)].slice(0,3).join("; "),s=[(null==a?void 0:a.message)||(null==a?void 0:a.code)||(null==e?void 0:e.message)||String(e),o].filter(Boolean).join(": "),l=(null==(n=null==e?void 0:e.config)?void 0:n.url)?` (${e.config.url})`:"";return new Error(`${s}${r?` · ${r}`:""}${l}`)}async function Sb(e,t,n,a){try{for(const[t,a]of Object.entries(n))t.startsWith("tmp-")?await e.create({type:a.type,label:a.label,value:a.value}):await e.update(t,{label:a.label,value:a.value,type:a.type});for(const t of a)await e.delete(t)}catch(r){throw Rb(r)}}async function Cb(e){var t;const n=mb();if(!(null==n?void 0:n.batchSave))throw new Error("This editor can't save variables. Switch the site to Elementor 4.");try{await(null==(t=n.load)?void 0:t.call(n))}catch{}const a=bb(),r=n.variables()??{},i=[...new Set(e.map(e=>e.toLowerCase()))].filter(e=>a.has(e)),o=i.flatMap(e=>a.get(e).map(e=>e.id));if(0===o.length)return 0;const s={};for(const c of o)s[c]=r[c];try{await n.batchSave(s,{},o)}catch(l){if(404!==_b(l))throw Rb(l);await Sb(n,0,{},o)}return i.length}const $b=Eb;function Nb(e){return{on:!1,light:{normal:{bg:`${e}-ultra-light`,fg:e,border:`${e}-ultra-light`},hover:{bg:`${e}-light`,fg:`${e}-ultra-dark`,border:`${e}-light`},focus:`${e}-light`,outline:{fg:`${e}-ultra-light`,hoverFg:`${e}-dark`,border:`${e}-ultra-light`}},dark:{normal:{bg:`${e}-dark`,fg:`${e}-ultra-light`,border:`${e}-dark`},hover:{bg:`${e}-ultra-dark`,fg:`${e}-ultra-light`,border:`${e}-ultra-dark`},focus:`${e}-semi-dark`,outline:{fg:`${e}-dark`,hoverFg:`${e}-ultra-light`,border:`${e}-dark`}}}}const Tb=e=>"light"!==e&&"dark"!==e,Mb={shape:{square:{label:"Square",v:{radius:".125em"}},rounded:{label:"Rounded",v:{radius:".5em"}},soft:{label:"Soft",v:{radius:"1em"}},pill:{label:"Pill",v:{radius:"999px"}}}},zb=["primary","secondary","accent","base","light","dark"],Lb={light:"white",dark:"black"},Ab=()=>{const e=yb();return zb.filter(t=>"primary"===t||e.has(Lb[t]??t))},Ob="kitstarter-framework-buttons",Pb=(e,t)=>"light"===e?{on:t,normal:{bg:"white",fg:"black",border:"white"},hover:{bg:"neutral-ultra-light",fg:"black",border:"neutral-ultra-light"},focus:"neutral-light",outline:{fg:"white",hoverFg:"black",border:"white"}}:"dark"===e?{on:t,normal:{bg:"black",fg:"white",border:"black"},hover:{bg:"neutral-ultra-dark",fg:"white",border:"neutral-ultra-dark"},focus:"neutral",outline:{fg:"black",hoverFg:"white",border:"black"}}:{on:t,normal:{bg:e,fg:`${e}-ultra-light`,border:e},hover:{bg:`${e}-hover`,fg:`${e}-ultra-light`,border:`${e}-hover`},focus:`${e}-light`,outline:{fg:e,hoverFg:`${e}-ultra-light`,border:e},versions:Nb(e)};function jb(){return{base:{...Mb.shape.rounded.v,fontWeight:"400",textTransform:"none",letterSpacing:"0",fontSize:"var(--text-m)",paddingBlock:".75em",paddingInline:"1.25em",minWidth:"140px",width:"max-content",borderWidth:"1.5px",mobileFull:!1,lineHeight:"1",fontFamily:"inherit"},sizes:{sm:{fontSize:"var(--text-s)"},lg:{fontSize:"var(--text-l)"}},variants:Object.fromEntries(zb.map(e=>[e,Pb(e,!0)])),outline:!0,link:{on:!0,color:"primary",hover:"primary-dark",underline:!0,weight:"inherit",thickness:"1px",offset:"3px"}}}const Fb=["xs","s","m","l","xl","xxl"];function Bb(e){const t=e&&"object"==typeof e?String(e.fontSize??""):"";return t&&!t.startsWith("calc(")?{fontSize:t}:null}function Db(e,t){var n;const a=String(e.fontSize??""),r=null==(n=a.match(/^var\(--text-(\w+)\)$/))?void 0:n[1],i=r?Fb.indexOf(r):-1,o=a.match(/^(\d*\.?\d+)px$/);return i>=0?{fontSize:`var(--text-${Fb[Math.max(0,Math.min(Fb.length-1,i+("sm"===t?-1:1)))]})`}:o?{fontSize:`${Math.round(Number(o[1])*("sm"===t?.88:1.12))}px`}:{fontSize:a}}function Ib(){var e,t,n;const a=jb();try{const r=null==(e=window.kitstarter)?void 0:e.buttons,i=JSON.parse(localStorage.getItem(Ob)??"null"),o=r?{...i??{},...r,link:null==i?void 0:i.link}:i;if(o&&"object"==typeof o){const e={...a.base,...o.base};return{...a,...o,base:e,sizes:{sm:Bb(null==(t=o.sizes)?void 0:t.sm)??Db(e,"sm"),lg:Bb(null==(n=o.sizes)?void 0:n.lg)??Db(e,"lg")},variants:Object.fromEntries(Object.keys({...a.variants,...o.variants??{}}).map(e=>{var t;const n=a.variants[e],r=(null==(t=o.variants)?void 0:t[e])??{},i={...n,...r,outline:{...(null==n?void 0:n.outline)??{fg:e,hoverFg:`${e}-ultra-light`,border:e},...r.outline??{}}};if(Tb(e)){const t=Nb(e),n=r.versions??{},a=e=>{var a,r,i,o;return{normal:{...t[e].normal,...(null==(a=n[e])?void 0:a.normal)??{}},hover:{...t[e].hover,...(null==(r=n[e])?void 0:r.hover)??{}},focus:(null==(i=n[e])?void 0:i.focus)??t[e].focus,outline:{...t[e].outline,...(null==(o=n[e])?void 0:o.outline)??{}}}};i.versions={on:Boolean(n.on),light:a("light"),dark:a("dark")}}return[e,i]})),link:{...a.link,...o.link}}}}catch{}return a}const Vb="kitstarter-buttons-inline-css";async function Wb(e){var t;const n=window.kitstarter;if(!(null==n?void 0:n.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const a=new FormData;a.append("action","kitstarter_save_buttons"),a.append("_nonce",n.ajaxNonce??""),a.append("settings",JSON.stringify({base:e.base,sizes:e.sizes,variants:e.variants,outline:e.outline}));const r=await fetch(n.ajaxUrl,{method:"POST",body:a,credentials:"same-origin"}),i=await r.json().catch(()=>null);if(!(null==i?void 0:i.success))throw new Error("string"==typeof(null==i?void 0:i.data)?i.data:`The save failed (${r.status}).`);!function(e){const t=Yh();if(!t)return;let n=t.getElementById(Vb);n||(n=t.createElement("style"),n.id=Vb,t.head.appendChild(n));n.textContent=e}(String((null==(t=i.data)?void 0:t.css)??"")),await async function(e){var t,n,a;const r=window.kitstarter,i=new FormData;i.append("action","kitstarter_save_button_classes"),i.append("_nonce",r.ajaxNonce??""),i.append("classes",JSON.stringify(function(e){const t=e.base,n=["display: inline-flex","align-items: center","justify-content: center","gap: .5em",`padding: ${t.paddingBlock} ${t.paddingInline}`,`min-width: ${t.minWidth}`,`width: ${t.width}`,...t.fontFamily&&"inherit"!==t.fontFamily?[`font-family: ${t.fontFamily}`]:[],`font-size: ${t.fontSize}`,`font-weight: ${t.fontWeight}`,`line-height: ${t.lineHeight}`,`letter-spacing: ${t.letterSpacing}`,`text-transform: ${t.textTransform}`,"text-align: center","text-decoration: none",`border-width: ${t.borderWidth}`,"border-style: solid",`border-radius: ${t.radius}`,"transition: all .3s"].join("; "),a=t.mobileFull?[Zb("width: 100%; min-width: 100%",Ub(null,"mobile"))]:[],r=t=>e.variants[t]??e.variants.primary,i=e=>Gb(r(e).focus??`${e}-light`),o=r("primary"),s={btn:[Zb(`${n}; background-color: ${Gb(o.normal.bg)}; color: ${Gb(o.normal.fg)}; border-color: ${Gb(o.normal.border)}`,Ub(null),Hb(o)),Zb(`background-color: ${Gb(o.hover.bg)}; color: ${Gb(o.hover.fg)}; border-color: ${Gb(o.hover.border)}`,Ub("hover")),Zb(`outline-width: 2px; outline-style: solid; outline-color: ${i("primary")}; outline-offset: 2px; box-shadow: none`,Ub("focus-visible")),...a]},l=(e,t)=>[Zb(`background-color: ${Gb(e.normal.bg)}; color: ${Gb(e.normal.fg)}; border-color: ${Gb(e.normal.border)}`,Ub(null),Hb(e)),Zb(`background-color: ${Gb(e.hover.bg)}; color: ${Gb(e.hover.fg)}; border-color: ${Gb(e.hover.border)}`,Ub("hover")),Zb(`outline-color: ${t}`,Ub("focus-visible"))];for(const c of Ab().filter(t=>{var n;return"primary"===t||!1!==(null==(n=e.variants[t])?void 0:n.on)})){const e=r(c);s[`btn--${c}`]=l(e,i(c));const t=e.versions;if(Tb(c)&&(null==t?void 0:t.on))for(const n of["light","dark"])s[`btn--${c}-${n}`]=l(t[n],Gb(t[n].focus))}return s["btn--outline"]=[Zb("background-color: transparent",Ub(null),"color: var(--btn-ol-fg);\nborder-color: var(--btn-ol);"),Zb("",Ub("hover"),"background-color: var(--btn-ol);\ncolor: var(--btn-ol-hover-fg);\nborder-color: var(--btn-ol);")],s["btn--pill"]=[Zb("border-radius: 999px",Ub(null))],s["btn--sm"]=[Zb(`font-size: ${e.sizes.sm.fontSize}`,Ub(null))],s["btn--lg"]=[Zb(`font-size: ${e.sizes.lg.fontSize}`,Ub(null))],s}(e))),i.append("remove",JSON.stringify(qb(e)));const o=await fetch(r.ajaxUrl,{method:"POST",body:i,credentials:"same-origin"}),s=await o.json().catch(()=>null);if(!(null==s?void 0:s.success))throw new Error("string"==typeof(null==s?void 0:s.data)?s.data:`Saving the button classes failed (${o.status}).`);await Yb((null==(t=s.data)?void 0:t.deleted)??[]),await Xb((null==(n=s.data)?void 0:n.classes)??[],(null==(a=s.data)?void 0:a.order)??[])}(e),ib(Jb(e))}const Ub=(e,t="desktop")=>({breakpoint:t,state:e}),Gb=e=>"transparent"===e?"transparent":`var(--${e})`;function Hb(e){const t=e.outline;return`--btn-ol: ${Gb(t.border)};\n--btn-ol-fg: ${Gb(t.fg)};\n--btn-ol-hover-fg: ${Gb(t.hoverFg)};`}function Kb(e){const t=Ab();return zb.filter(n=>{var a;return"primary"!==n&&(!t.includes(n)||!1===(null==(a=e.variants[n])?void 0:a.on))})}function qb(e){var t,n;const a=Kb(e),r=[];for(const i of zb)a.includes(i)&&r.push(`btn--${i}`),!Tb(i)||!a.includes(i)&&(null==(n=null==(t=e.variants[i])?void 0:t.versions)?void 0:n.on)||r.push(`btn--${i}-light`,`btn--${i}-dark`);return r}function Jb(e=Ib()){const t=Kb(e);return Ab().filter(e=>!t.includes(e)).flatMap(t=>{var n,a;return Tb(t)&&(null==(a=null==(n=e.variants[t])?void 0:n.versions)?void 0:a.on)?[t,`${t}-light`,`${t}-dark`]:[t]})}async function Yb(e){var t,n,a,r,i,o,s,l,c,d,u,p,m,h,f;if(e.length){const g=null==(i=null==(r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorStylesRepository)?void 0:n.stylesRepository)?void 0:a.getProviderByKey)?void 0:r.call(a,"global-classes"))?void 0:i.actions,v=!(null==(l=null==(s=null==(o=window.elementor)?void 0:o.saver)?void 0:s.isEditorChanged)?void 0:l.call(s));for(const t of e)null==(c=null==g?void 0:g.delete)||c.call(g,t);v&&(null==(p=null==(u=null==(d=window.elementor)?void 0:d.saver)?void 0:u.isEditorChanged)?void 0:p.call(u))&&(null==(f=null==(h=null==(m=window.elementorV2)?void 0:m.editorDocuments)?void 0:h.setDocumentModifiedStatus)||f.call(h,!1))}}async function Xb(e,t){var n,a,r,i,o,s,l,c,d,u,p,m,h,f,g,v;const b=null==(o=null==(i=null==(r=null==(a=null==(n=window.elementorV2)?void 0:n.editorStylesRepository)?void 0:a.stylesRepository)?void 0:r.getProviderByKey)?void 0:i.call(r,"global-classes"))?void 0:o.actions;if(!(null==b?void 0:b.all)||0===e.length)return;const y=!(null==(c=null==(l=null==(s=window.elementor)?void 0:s.saver)?void 0:l.isEditorChanged)?void 0:c.call(l)),k=new Map(b.all().map(e=>[String(e.id??""),e])),w=[];for(const x of e){const e=k.get(x.id);if(!e){w.push(x);continue}if(JSON.stringify(e.variants??null)===JSON.stringify(x.variants))continue;const t=String((null==(d=b.resolveCssName)?void 0:d.call(b,x.id))??x.label),n=cv(t);null==(u=b.update)||u.call(b,{id:x.id,label:x.label,type:x.type,variants:x.variants}),await pv(t,n)}w.length&&(window.dispatchEvent(new CustomEvent("elementor/global-styles/imported",{detail:{global_classes:{added_items:Object.fromEntries(w.map(e=>[e.id,e])),added_items_order:w.map(e=>e.id)}}})),await new Promise(e=>setTimeout(e,100))),(null==t?void 0:t.length)&&function(e){var t,n,a,r,i;const o=null==(t=window.elementorV2)?void 0:t.store,s=null==(i=null==(r=null==(a=null==(n=null==o?void 0:o.__getState)?void 0:n.call(o))?void 0:a.globalClasses)?void 0:r.data)?void 0:i.order;if(!(null==o?void 0:o.__dispatch)||!Array.isArray(s))return;const l=new Set(s),c=[...e.filter(e=>l.has(e)),...s.filter(t=>!e.includes(t))];if(c.length===s.length&&c.every((e,t)=>e===s[t]))return;o.__dispatch({type:"globalClasses/setOrderWithoutHistory",payload:c})}(t),y&&(null==(h=null==(m=null==(p=window.elementor)?void 0:p.saver)?void 0:m.isEditorChanged)?void 0:h.call(m))&&(null==(v=null==(g=null==(f=window.elementorV2)?void 0:f.editorDocuments)?void 0:g.setDocumentModifiedStatus)||v.call(g,!1))}const Qb=e=>"transparent"===e?"transparent":`var(--${e})`;function Zb(e,t,n=""){const a=nv("",ug(e),t.state),r=[a.css.map(e=>`${e.property}: ${e.value};`).join("\n"),n].filter(Boolean).join("\n");return{meta:t,props:a.props,custom_css:r?{raw:rv(r)}:null}}const ey=':where(:not(.e-button-base, .elementor-button, [class*="btn"]))';async function ty(e){var t,n,a,r;const i=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.httpClient)?void 0:n.httpService)?void 0:a.call(n);if(!i)return null;try{const t=await i.get(`elementor/v1/default-styles/${e}`),n=(null==(r=null==t?void 0:t.data)?void 0:r.data)??(null==t?void 0:t.data)??null;return n&&Array.isArray(n.variants)?n:null}catch{return null}}function ny(){var e,t,n,a;return(null==(a=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorStylesRepository)?void 0:t.stylesRepository)?void 0:n.getProviderByKey)?void 0:a.call(n,"default-styles"))??null}function ay(){var e,t,n;return Jh()?Boolean(null==(e=window.kitstarter)?void 0:e.tagStyles):Boolean(ny()&&(null==(n=null==(t=window.elementorV2)?void 0:t.httpClient)?void 0:n.httpService))}function ry(){return ay()}async function iy(e,t){var n,a,r,i,o,s,l,c,d,u,p,m,h,f;if(Jh()){if(t)await ob(`elementor/v1/default-styles/${e}`,"PUT",{type:"class",variants:t});else try{await ob(`elementor/v1/default-styles/${e}`,"DELETE")}catch(y){if(404!==Number(null==(n=null==y?void 0:y.response)?void 0:n.status))throw y}return}const g=ny(),v=null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.httpClient)?void 0:r.httpService)?void 0:i.call(r);if(!g||!v)throw new Error("Tag styles need Elementor 4.3 or newer.");const b=!oy();if(t)await v.put(`elementor/v1/default-styles/${e}`,{type:"class",variants:t}),null==(p=(u=g.actions).update)||p.call(u,{id:e,label:e,type:"class",variants:t});else{try{await v.delete(`elementor/v1/default-styles/${e}`)}catch(y){if(404!==Number((null==(o=null==y?void 0:y.response)?void 0:o.status)??(null==y?void 0:y.status)))throw y}((null==(l=(s=g.actions).all)?void 0:l.call(s))??[]).some(t=>(null==t?void 0:t.id)===e)&&g.actions.update?g.actions.update({id:e,label:e,type:"class",variants:[]}):null==(d=(c=g.actions).delete)||d.call(c,e)}b&&oy()&&(null==(f=null==(h=null==(m=window.elementorV2)?void 0:m.editorDocuments)?void 0:h.setDocumentModifiedStatus)||f.call(h,!1)),function(e){const t=Yh();if(!t)return;const n=new RegExp(`\\.e-default-${e.replace(/[^a-z0-9-]/gi,"")}(?![a-z0-9-])`,"i"),a=(e,t)=>{if(e)for(let r=e.length-1;r>=0;r--){const i=e[r];void 0!==i.selectorText?n.test(i.selectorText)&&t.deleteRule(r):i.cssRules&&a(i.cssRules,i)}};t.querySelectorAll('link[id^="default-"][id$="-css"], style[id^="default-"][id$="-css"]').forEach(e=>{try{const t=e.sheet;t&&a(t.cssRules,t)}catch{}})}(e)}function oy(){var e,t,n;try{return Boolean(null==(n=null==(t=null==(e=window.elementor)?void 0:e.saver)?void 0:t.isEditorChanged)?void 0:n.call(t))}catch{return!1}}async function sy(e){if(!ry())throw new Error("Link styles need Elementor 4.3 or newer.");await iy("a",e.on?function(e){const t=e.underline?"underline":"none";return[Zb("",{breakpoint:"desktop",state:null},[`&${ey} {`,`  color: ${Qb(e.color)};`,`  font-weight: ${e.weight};`,"  transition: color .2s ease;",`  text-decoration-line: ${t};`,`  text-decoration-thickness: ${e.thickness};`,`  text-underline-offset: ${e.offset};`,`  &:hover { color: ${Qb(e.hover)}; }`,"}"].join("\n"))]}(e):null);const{writeTagPart:t}=await Mf(async()=>{const{writeTagPart:e}=await Promise.resolve().then(()=>wM);return{writeTagPart:e}});await t("p",e.on?function(e){const t=e.underline?"underline":"none";return[`& a${ey} {`,`  color: ${Qb(e.color)};`,`  font-weight: ${e.weight};`,"  transition: color .2s ease;",`  text-decoration-line: ${t};`,`  text-decoration-thickness: ${e.thickness};`,`  text-underline-offset: ${e.offset};`,`  &:hover { color: ${Qb(e.hover)}; }`,"}"].join("\n")}(e):"",ly)}const ly="/* kitstarter: links */";const cy="kitstarter-panel-reopen",dy=async(e,t={})=>{var n,a,r,i,o,s,l,c;const{onStart:d,onComplete:u,onError:p,rename:m,classMode:h,syncLabels:f,block:g,containerId:v}=t;try{null==d||d();const p=await e.getComponent(m,h);if(!p.success)throw new Error("string"==typeof p.data&&p.data?p.data:"Failed to get template component");let b=!1;(null==(n=p.data.metadata)?void 0:n.variables)&&Object.keys(p.data.metadata.variables).length>0&&(e=>{const t={...JSON.parse(localStorage.getItem("elementor-global-variables")||"{}"),...e};localStorage.setItem("elementor-global-variables",JSON.stringify(t)),window.dispatchEvent(new Event("variables:updated"))})(p.data.metadata.variables);const y=Array.isArray(null==(a=p.data.metadata)?void 0:a.classes)?p.data.metadata.classes:[];y.length>0&&(e=>{const t=JSON.parse(localStorage.getItem("elementor-global-classes")||"[]"),n=new Set(t.map(e=>e.id)),a=e.filter(e=>!n.has(e.id)),r=[...t,...a];localStorage.setItem("elementor-global-classes",JSON.stringify(r))})(y),b=!0===(null==(r=p.data.metadata)?void 0:r.classes_added),b&&(e=>{var t,n,a,r,i;const o=null==(r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.store)?void 0:n.__getState)?void 0:a.call(n))?void 0:r.globalClasses;if(!(null==(i=null==o?void 0:o.data)?void 0:i.order))return!1;const s=new Set(o.data.order),l=e.filter(e=>(null==e?void 0:e.id)&&!s.has(e.id));return!l.length||(window.dispatchEvent(new CustomEvent("elementor/global-styles/imported",{detail:{global_classes:{added_items:Object.fromEntries(l.map(e=>[e.id,e])),added_items_order:l.map(e=>e.id)}}})),!0)})(y)&&(b=!1);let k=!1;!0===(null==(i=p.data.metadata)?void 0:i.components_added)&&(k=!(await(async e=>{var t,n,a;const r=null==(t=window.elementorV2)?void 0:t.editorComponents,i=null==(n=window.elementorV2)?void 0:n.store;if(!(null==(a=null==r?void 0:r.apiClient)?void 0:a.get)||!(null==r?void 0:r.loadComponentsAssets)||!(null==i?void 0:i.__dispatch))return!1;try{const t=await r.apiClient.get();return i.__dispatch({type:`${r.SLICE_NAME??"components"}/load/fulfilled`,payload:t}),await r.loadComponentsAssets(e),!0}catch{return!1}})(p.data.content??[]))),(e=>{const t=null==e?void 0:e.updated_global_classes,n=null==e?void 0:e.updated_global_variables;(t||n)&&window.dispatchEvent(new CustomEvent("elementor/global-styles/imported",{detail:{global_classes:t,global_variables:n}}))})(p.data.metadata);const w=(null==(o=p.data.metadata)?void 0:o.kitstarter_class_ids)??[],x=null==(l=null==(s=window.elementorV2)?void 0:s.editorGlobalClasses)?void 0:l.loadExistingClasses;if(w.length&&x)try{await x(w)}catch{}const E=null==(c=p.data.metadata)?void 0:c.kitstarter_updated_classes;Array.isArray(E)&&E.length&&await Xb(E);let R=null==t?void 0:t.position;const S=[],C=v?window.elementor.getContainer(v):window.elementor.getPreviewContainer();if(!C)throw new Error("The element to insert into is no longer on the canvas");if(p.data.content.forEach(e=>{var t,n;const a={};void 0!==R&&(a.at=R);const r=window.$e.run("document/elements/create",{container:C,rebuild:!0,model:e,options:a}),i=(null==r?void 0:r.id)??(null==(n=null==(t=null==r?void 0:r.model)?void 0:t.get)?void 0:n.call(t,"id"));i&&S.push(i),void 0!==R?R++:R=0}),(e=>{if(!(null==e?void 0:e.length))return;const t=e.map(e=>`"${e.title}"`).join(", ");nf(1===e.length?"Loop template added":"Loop templates added",`${t} ${1===e.length?"was":"were"} added to your templates and connected to this section.`,5e3)})(p.data.loop_templates),f&&g)for(const e of S)await _f(e),Sf(e,[],Rf(e,g));(b||k)&&(await window.$e.run("document/save/auto",{force:!0}),(()=>{try{sessionStorage.setItem(cy,"1")}catch{}})(),window.location.reload()),null==u||u()}catch(b){throw null==p||p(b),b}};const uy=dp({name:"modal",initialState:{open:function(){try{return"1"===sessionStorage.getItem(cy)&&(sessionStorage.removeItem(cy),!0)}catch{return!1}}(),tab:null},reducers:{setModal:(e,t)=>{e.open=t.payload,t.payload||(e.tab=null)},setTab:(e,t)=>{e.tab=t.payload}}}),{setModal:py,setTab:my}=uy.actions,hy=uy.reducer,fy=dp({name:"position",initialState:{position:0,container:null},reducers:{setPosition:(e,t)=>{e.position=t.payload},setContainer:(e,t)=>{e.container=t.payload}}}),{setPosition:gy,setContainer:vy}=fy.actions,by=fy.reducer,yy=dp({name:"search",initialState:{search:"",filters:{templateType:"all",saved:!1,animated:!1,interactive:!1,bentoGrid:!1,tags:[]},activeCategory:null},reducers:{setSearch:(e,t)=>{e.search=t.payload},setFilters:(e,t)=>{e.filters=t.payload},setCategory:(e,t)=>{e.activeCategory=t.payload},resetSearchState:e=>{e.search="",e.filters={templateType:"all",saved:!1,animated:!1,interactive:!1,bentoGrid:!1,tags:[]},e.activeCategory=null}}}),{setSearch:ky,setFilters:wy,setCategory:xy,resetSearchState:Ey}=yy.actions,_y=yy.reducer,Ry="kitstarter-library-version";function Sy(){var e;return Boolean(null==(e=window.kitstarter)?void 0:e.v4Compatible)}function Cy(){var e;return Boolean(null==(e=window.kitstarter)?void 0:e.canSaveSettings)}function $y(){var e;return"v4"===(null==(e=window.kitstarter)?void 0:e.editorVersion)?"v4":"v3"}const Ny=dp({name:"library",initialState:{version:Sy()?Cy()?$y():function(){try{const e=localStorage.getItem(Ry);return"v3"===e||"v4"===e?e:null}catch{return null}}()??$y():"v3"},reducers:{setLibraryVersion:(e,t)=>{if(e.version=t.payload,!Cy())try{localStorage.setItem(Ry,t.payload)}catch{}}}}),{setLibraryVersion:Ty}=Ny.actions,My=function(e){const t=function(e){const{thunk:t=!0,immutableCheck:n=!0,serializableCheck:a=!0,actionCreatorCheck:r=!0}=e??{};let i=new ep;return t&&("boolean"==typeof t?i.push(Yu):i.push(Xu(t.extraArgument))),i},{reducer:n,middleware:a,devTools:r=!0,preloadedState:i,enhancers:o}=e||{};let s,l;if("function"==typeof n)s=n;else{if(!Nd(n))throw new Error(pp(1));s=Md(n)}l="function"==typeof a?a(t):t();let c=zd;r&&(c=Qu({trace:!1,..."object"==typeof r&&r}));const d=function(...e){return t=>(n,a)=>{const r=t(n,a);let i=()=>{throw new Error(Rd(15))};const o={getState:r.getState,dispatch:(e,...t)=>i(e,...t)},s=e.map(e=>e(o));return i=zd(...s)(r.dispatch),{...r,dispatch:i}}}(...l),u=rp(d);return Td(s,i,c(..."function"==typeof o?o(u):u()))}({reducer:{modal:hy,position:by,search:_y,library:Ny.reducer}});function zy(e={}){let t,{initialEntries:n=["/"],initialIndex:a,v5Compat:r=!1}=e;t=n.map((e,t)=>d(e,"string"==typeof e?null:e.state,0===t?"default":void 0));let i=l(null==a?t.length-1:a),o="POP",s=null;function l(e){return Math.min(Math.max(e,0),t.length-1)}function c(){return t[i]}function d(e,n=null,a){let r=function(e,t,n=null,a){let r={pathname:"string"==typeof e?e:e.pathname,search:"",hash:"",..."string"==typeof t?jy(t):t,state:n,key:t&&t.key||a||Oy()};return r}(t?c().pathname:"/",e,n,a);return Ay("/"===r.pathname.charAt(0),`relative pathnames are not supported in memory history: ${JSON.stringify(e)}`),r}function u(e){return"string"==typeof e?e:Py(e)}return{get index(){return i},get action(){return o},get location(){return c()},createHref:u,createURL:e=>new URL(u(e),"http://localhost"),encodeLocation(e){let t="string"==typeof e?jy(e):e;return{pathname:t.pathname||"",search:t.search||"",hash:t.hash||""}},push(e,n){o="PUSH";let a=d(e,n);i+=1,t.splice(i,t.length,a),r&&s&&s({action:o,location:a,delta:1})},replace(e,n){o="REPLACE";let a=d(e,n);t[i]=a,r&&s&&s({action:o,location:a,delta:0})},go(e){o="POP";let n=l(i+e),a=t[n];i=n,s&&s({action:o,location:a,delta:e})},listen:e=>(s=e,()=>{s=null})}}function Ly(e,t){if(!1===e||null==e)throw new Error(t)}function Ay(e,t){if(!e){"undefined"!=typeof console&&console.warn(t);try{throw new Error(t)}catch(n){}}}function Oy(){return Math.random().toString(36).substring(2,10)}function Py({pathname:e="/",search:t="",hash:n=""}){return t&&"?"!==t&&(e+="?"===t.charAt(0)?t:"?"+t),n&&"#"!==n&&(e+="#"===n.charAt(0)?n:"#"+n),e}function jy(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function Fy(e,t,n="/"){return function(e,t,n,a){let r="string"==typeof t?jy(t):t,i=Qy(r.pathname||"/",n);if(null==i)return null;let o=By(e);!function(e){e.sort((e,t)=>e.score!==t.score?t.score-e.score:function(e,t){let n=e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n]);return n?e[e.length-1]-t[t.length-1]:0}(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)))}(o);let s=null;for(let l=0;null==s&&l<o.length;++l){let e=Xy(i);s=Jy(o[l],e,a)}return s}(e,t,n,!1)}function By(e,t=[],n=[],a="",r=!1){let i=(e,i,o=r,s)=>{let l={relativePath:void 0===s?e.path||"":s,caseSensitive:!0===e.caseSensitive,childrenIndex:i,route:e};if(l.relativePath.startsWith("/")){if(!l.relativePath.startsWith(a)&&o)return;Ly(l.relativePath.startsWith(a),`Absolute route path "${l.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),l.relativePath=l.relativePath.slice(a.length)}let c=ik([a,l.relativePath]),d=n.concat(l);e.children&&e.children.length>0&&(Ly(!0!==e.index,`Index routes must not have child routes. Please remove all child routes from route path "${c}".`),By(e.children,t,d,c,o)),(null!=e.path||e.index)&&t.push({path:c,score:qy(c,e.index),routesMeta:d})};return e.forEach((e,t)=>{var n;if(""!==e.path&&(null==(n=e.path)?void 0:n.includes("?")))for(let a of Dy(e.path))i(e,t,!0,a);else i(e,t)}),t}function Dy(e){let t=e.split("/");if(0===t.length)return[];let[n,...a]=t,r=n.endsWith("?"),i=n.replace(/\?$/,"");if(0===a.length)return r?[i,""]:[i];let o=Dy(a.join("/")),s=[];return s.push(...o.map(e=>""===e?i:[i,e].join("/"))),r&&s.push(...o),s.map(t=>e.startsWith("/")&&""===t?"/":t)}var Iy=/^:[\w-]+$/,Vy=3,Wy=2,Uy=1,Gy=10,Hy=-2,Ky=e=>"*"===e;function qy(e,t){let n=e.split("/"),a=n.length;return n.some(Ky)&&(a+=Hy),t&&(a+=Wy),n.filter(e=>!Ky(e)).reduce((e,t)=>e+(Iy.test(t)?Vy:""===t?Uy:Gy),a)}function Jy(e,t,n=!1){let{routesMeta:a}=e,r={},i="/",o=[];for(let s=0;s<a.length;++s){let e=a[s],l=s===a.length-1,c="/"===i?t:t.slice(i.length)||"/",d=Yy({path:e.relativePath,caseSensitive:e.caseSensitive,end:l},c),u=e.route;if(!d&&l&&n&&!a[a.length-1].route.index&&(d=Yy({path:e.relativePath,caseSensitive:e.caseSensitive,end:!1},c)),!d)return null;Object.assign(r,d.params),o.push({params:r,pathname:ik([i,d.pathname]),pathnameBase:ok(ik([i,d.pathnameBase])),route:u}),"/"!==d.pathnameBase&&(i=ik([i,d.pathnameBase]))}return o}function Yy(e,t){"string"==typeof e&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=function(e,t=!1,n=!0){Ay("*"===e||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],r="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(e,t,n)=>(a.push({paramName:t,isOptional:null!=n}),n?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");e.endsWith("*")?(a.push({paramName:"*"}),r+="*"===e||"/*"===e?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?r+="\\/*$":""!==e&&"/"!==e&&(r+="(?:(?=\\/|$))");let i=new RegExp(r,t?void 0:"i");return[i,a]}(e.path,e.caseSensitive,e.end),r=t.match(n);if(!r)return null;let i=r[0],o=i.replace(/(.)\/+$/,"$1"),s=r.slice(1);return{params:a.reduce((e,{paramName:t,isOptional:n},a)=>{if("*"===t){let e=s[a]||"";o=i.slice(0,i.length-e.length).replace(/(.)\/+$/,"$1")}const r=s[a];return e[t]=n&&!r?void 0:(r||"").replace(/%2F/g,"/"),e},{}),pathname:i,pathnameBase:o,pattern:e}}function Xy(e){try{return e.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(t){return Ay(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Qy(e,t){if("/"===t)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&"/"!==a?null:e.slice(n)||"/"}var Zy=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function ek(e,t="/"){let n,{pathname:a,search:r="",hash:i=""}="string"==typeof e?jy(e):e;if(a)if(o=a,Zy.test(o))n=a;else{if(a.includes("//")){let e=a;a=a.replace(/\/\/+/g,"/"),Ay(!1,`Pathnames cannot have embedded double slashes - normalizing ${e} -> ${a}`)}n=a.startsWith("/")?tk(a.substring(1),"/"):tk(a,t)}else n=t;var o;return{pathname:n,search:sk(r),hash:lk(i)}}function tk(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(e=>{".."===e?n.length>1&&n.pop():"."!==e&&n.push(e)}),n.length>1?n.join("/"):"/"}function nk(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ak(e){let t=function(e){return e.filter((e,t)=>0===t||e.route.path&&e.route.path.length>0)}(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function rk(e,t,n,a=!1){let r;"string"==typeof e?r=jy(e):(r={...e},Ly(!r.pathname||!r.pathname.includes("?"),nk("?","pathname","search",r)),Ly(!r.pathname||!r.pathname.includes("#"),nk("#","pathname","hash",r)),Ly(!r.search||!r.search.includes("#"),nk("#","search","hash",r)));let i,o=""===e||""===r.pathname,s=o?"/":r.pathname;if(null==s)i=n;else{let e=t.length-1;if(!a&&s.startsWith("..")){let t=s.split("/");for(;".."===t[0];)t.shift(),e-=1;r.pathname=t.join("/")}i=e>=0?t[e]:"/"}let l=ek(r,i),c=s&&"/"!==s&&s.endsWith("/"),d=(o||"."===s)&&n.endsWith("/");return l.pathname.endsWith("/")||!c&&!d||(l.pathname+="/"),l}var ik=e=>e.join("/").replace(/\/\/+/g,"/"),ok=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),sk=e=>e&&"?"!==e?e.startsWith("?")?e:"?"+e:"",lk=e=>e&&"#"!==e?e.startsWith("#")?e:"#"+e:"";function ck(e){return e.map(e=>e.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var dk=["POST","PUT","PATCH","DELETE"];new Set(dk);var uk=["GET",...dk];new Set(uk);var pk=Ne.createContext(null);pk.displayName="DataRouter";var mk=Ne.createContext(null);mk.displayName="DataRouterState",Ne.createContext(!1);var hk=Ne.createContext({isTransitioning:!1});hk.displayName="ViewTransition",Ne.createContext(new Map).displayName="Fetchers",Ne.createContext(null).displayName="Await";var fk=Ne.createContext(null);fk.displayName="Navigation";var gk=Ne.createContext(null);gk.displayName="Location";var vk=Ne.createContext({outlet:null,matches:[],isDataRoute:!1});vk.displayName="Route";var bk=Ne.createContext(null);function yk(){return null!=Ne.useContext(gk)}function kk(){return Ly(yk(),"useLocation() may be used only in the context of a <Router> component."),Ne.useContext(gk).location}bk.displayName="RouteError";var wk="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function xk(e){Ne.useContext(fk).static||Ne.useLayoutEffect(e)}function Ek(){let{isDataRoute:e}=Ne.useContext(vk);return e?function(){let{router:e}=function(e){let t=Ne.useContext(pk);return Ly(t,zk(e)),t}("useNavigate"),t=Lk("useNavigate"),n=Ne.useRef(!1);return xk(()=>{n.current=!0}),Ne.useCallback(async(a,r={})=>{Ay(n.current,wk),n.current&&("number"==typeof a?await e.navigate(a):await e.navigate(a,{fromRouteId:t,...r}))},[e,t])}():function(){Ly(yk(),"useNavigate() may be used only in the context of a <Router> component.");let e=Ne.useContext(pk),{basename:t,navigator:n}=Ne.useContext(fk),{matches:a}=Ne.useContext(vk),{pathname:r}=kk(),i=JSON.stringify(ak(a)),o=Ne.useRef(!1);return xk(()=>{o.current=!0}),Ne.useCallback((a,s={})=>{if(Ay(o.current,wk),!o.current)return;if("number"==typeof a)return void n.go(a);let l=rk(a,JSON.parse(i),r,"path"===s.relative);null==e&&"/"!==t&&(l.pathname="/"===l.pathname?t:ik([t,l.pathname])),(s.replace?n.replace:n.push)(l,s.state,s)},[t,n,i,r,e])}()}var _k=Ne.createContext(null);function Rk(e,{relative:t}={}){let{matches:n}=Ne.useContext(vk),{pathname:a}=kk(),r=JSON.stringify(ak(n));return Ne.useMemo(()=>rk(e,JSON.parse(r),a,"path"===t),[e,r,a,t])}function Sk(e,t){return Ck(e,t)}function Ck(e,t,n,a,r){var i;Ly(yk(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:o}=Ne.useContext(fk),{matches:s}=Ne.useContext(vk),l=s[s.length-1],c=l?l.params:{},d=l?l.pathname:"/",u=l?l.pathnameBase:"/",p=l&&l.route;{let e=p&&p.path||"";Ok(d,!p||e.endsWith("*")||e.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${d}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.\n\nPlease change the parent <Route path="${e}"> to <Route path="${"/"===e?"*":`${e}/*`}">.`)}let m,h=kk();if(t){let e="string"==typeof t?jy(t):t;Ly("/"===u||(null==(i=e.pathname)?void 0:i.startsWith(u)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${u}" but pathname "${e.pathname}" was given in the \`location\` prop.`),m=e}else m=h;let f=m.pathname||"/",g=f;if("/"!==u){let e=u.replace(/^\//,"").split("/");g="/"+f.replace(/^\//,"").split("/").slice(e.length).join("/")}let v=Fy(e,{pathname:g});Ay(p||null!=v,`No routes matched location "${m.pathname}${m.search}${m.hash}" `),Ay(null==v||void 0!==v[v.length-1].route.element||void 0!==v[v.length-1].route.Component||void 0!==v[v.length-1].route.lazy,`Matched leaf route at location "${m.pathname}${m.search}${m.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let b=function(e,t=[],n=null,a=null){if(null==e){if(!n)return null;if(n.errors)e=n.matches;else{if(0!==t.length||n.initialized||!(n.matches.length>0))return null;e=n.matches}}let r=e,i=null==n?void 0:n.errors;if(null!=i){let e=r.findIndex(e=>e.route.id&&void 0!==(null==i?void 0:i[e.route.id]));Ly(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(i).join(",")}`),r=r.slice(0,Math.min(r.length,e+1))}let o=!1,s=-1;if(n)for(let c=0;c<r.length;c++){let e=r[c];if((e.route.HydrateFallback||e.route.hydrateFallbackElement)&&(s=c),e.route.id){let{loaderData:t,errors:a}=n,i=e.route.loader&&!t.hasOwnProperty(e.route.id)&&(!a||void 0===a[e.route.id]);if(e.route.lazy||i){o=!0,r=s>=0?r.slice(0,s+1):[r[0]];break}}}let l=n&&a?(e,t)=>{var r,i;a(e,{location:n.location,params:(null==(i=null==(r=n.matches)?void 0:r[0])?void 0:i.params)??{},unstable_pattern:ck(n.matches),errorInfo:t})}:void 0;return r.reduceRight((e,a,c)=>{let d,u=!1,p=null,m=null;n&&(d=i&&a.route.id?i[a.route.id]:void 0,p=a.route.errorElement||Nk,o&&(s<0&&0===c?(Ok("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),u=!0,m=null):s===c&&(u=!0,m=a.route.hydrateFallbackElement||null)));let h=t.concat(r.slice(0,c+1)),f=()=>{let t;return t=d?p:u?m:a.route.Component?Ne.createElement(a.route.Component,null):a.route.element?a.route.element:e,Ne.createElement(Mk,{match:a,routeContext:{outlet:e,matches:h,isDataRoute:null!=n},children:t})};return n&&(a.route.ErrorBoundary||a.route.errorElement||0===c)?Ne.createElement(Tk,{location:n.location,revalidation:n.revalidation,component:p,error:d,children:f(),routeContext:{outlet:null,matches:h,isDataRoute:!0},onError:l}):f()},null)}(v&&v.map(e=>Object.assign({},e,{params:Object.assign({},c,e.params),pathname:ik([u,o.encodeLocation?o.encodeLocation(e.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:e.pathname]),pathnameBase:"/"===e.pathnameBase?u:ik([u,o.encodeLocation?o.encodeLocation(e.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:e.pathnameBase])})),s,n,a,r);return t&&b?Ne.createElement(gk.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...m},navigationType:"POP"}},b):b}function $k(){let e=function(){var e;let t=Ne.useContext(bk),n=function(e){let t=Ne.useContext(mk);return Ly(t,zk(e)),t}("useRouteError"),a=Lk("useRouteError");if(void 0!==t)return t;return null==(e=n.errors)?void 0:e[a]}(),t=function(e){return null!=e&&"number"==typeof e.status&&"string"==typeof e.statusText&&"boolean"==typeof e.internal&&"data"in e}(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",r={padding:"0.5rem",backgroundColor:a},i={padding:"2px 4px",backgroundColor:a},o=null;return console.error("Error handled by React Router default ErrorBoundary:",e),o=Ne.createElement(Ne.Fragment,null,Ne.createElement("p",null,"💿 Hey developer 👋"),Ne.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",Ne.createElement("code",{style:i},"ErrorBoundary")," or"," ",Ne.createElement("code",{style:i},"errorElement")," prop on your route.")),Ne.createElement(Ne.Fragment,null,Ne.createElement("h2",null,"Unexpected Application Error!"),Ne.createElement("h3",{style:{fontStyle:"italic"}},t),n?Ne.createElement("pre",{style:r},n):null,o)}var Nk=Ne.createElement($k,null),Tk=class extends Ne.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||"idle"!==t.revalidation&&"idle"===e.revalidation?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:void 0!==e.error?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error("React Router caught the following error during render",e)}render(){return void 0!==this.state.error?Ne.createElement(vk.Provider,{value:this.props.routeContext},Ne.createElement(bk.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Mk({routeContext:e,match:t,children:n}){let a=Ne.useContext(pk);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),Ne.createElement(vk.Provider,{value:e},n)}function zk(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Lk(e){let t=function(e){let t=Ne.useContext(vk);return Ly(t,zk(e)),t}(e),n=t.matches[t.matches.length-1];return Ly(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}var Ak={};function Ok(e,t,n){t||Ak[e]||(Ak[e]=!0,Ay(!1,n))}function Pk({basename:e,children:t,initialEntries:n,initialIndex:a,unstable_useTransitions:r}){let i=Ne.useRef();null==i.current&&(i.current=zy({initialEntries:n,initialIndex:a,v5Compat:!0}));let o=i.current,[s,l]=Ne.useState({action:o.action,location:o.location}),c=Ne.useCallback(e=>{!1===r?l(e):Ne.startTransition(()=>l(e))},[r]);return Ne.useLayoutEffect(()=>o.listen(c),[o,c]),Ne.createElement(Bk,{basename:e,children:t,location:s.location,navigationType:s.action,navigator:o,unstable_useTransitions:!0===r})}function jk({to:e,replace:t,state:n,relative:a}){Ly(yk(),"<Navigate> may be used only in the context of a <Router> component.");let{static:r}=Ne.useContext(fk);Ay(!r,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:i}=Ne.useContext(vk),{pathname:o}=kk(),s=Ek(),l=rk(e,ak(i),o,"path"===a),c=JSON.stringify(l);return Ne.useEffect(()=>{s(JSON.parse(c),{replace:t,state:n,relative:a})},[s,c,a,t,n]),null}function Fk(e){Ly(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Bk({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:r,static:i=!1,unstable_useTransitions:o}){Ly(!yk(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let s=e.replace(/^\/*/,"/"),l=Ne.useMemo(()=>({basename:s,navigator:r,static:i,unstable_useTransitions:o,future:{}}),[s,r,i,o]);"string"==typeof n&&(n=jy(n));let{pathname:c="/",search:d="",hash:u="",state:p=null,key:m="default"}=n,h=Ne.useMemo(()=>{let e=Qy(c,s);return null==e?null:{location:{pathname:e,search:d,hash:u,state:p,key:m},navigationType:a}},[s,c,d,u,p,m,a]);return Ay(null!=h,`<Router basename="${s}"> is not able to match the URL "${c}${d}${u}" because it does not start with the basename, so the <Router> won't render anything.`),null==h?null:Ne.createElement(fk.Provider,{value:l},Ne.createElement(gk.Provider,{children:t,value:h}))}function Dk({children:e,location:t}){return Sk(Ik(e),t)}function Ik(e,t=[]){let n=[];return Ne.Children.forEach(e,(e,a)=>{if(!Ne.isValidElement(e))return;let r=[...t,a];if(e.type===Ne.Fragment)return void n.push.apply(n,Ik(e.props.children,r));Ly(e.type===Fk,`[${"string"==typeof e.type?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ly(!e.props.index||!e.props.children,"An index route cannot have child routes.");let i={id:e.props.id||r.join("-"),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:!0===e.props.hasErrorBoundary||null!=e.props.ErrorBoundary||null!=e.props.errorElement,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(i.children=Ik(e.props.children,r)),n.push(i)}),n}Ne.memo(function({routes:e,future:t,state:n,unstable_onError:a}){return Ck(e,void 0,n,a,t)});var Vk="get",Wk="application/x-www-form-urlencoded";function Uk(e){return"undefined"!=typeof HTMLElement&&e instanceof HTMLElement}var Gk=null;var Hk=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Kk(e){return null==e||Hk.has(e)?e:(Ay(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Wk}"`),null)}function qk(e,t){let n,a,r,i,o;if(Uk(s=e)&&"form"===s.tagName.toLowerCase()){let o=e.getAttribute("action");a=o?Qy(o,t):null,n=e.getAttribute("method")||Vk,r=Kk(e.getAttribute("enctype"))||Wk,i=new FormData(e)}else if(function(e){return Uk(e)&&"button"===e.tagName.toLowerCase()}(e)||function(e){return Uk(e)&&"input"===e.tagName.toLowerCase()}(e)&&("submit"===e.type||"image"===e.type)){let o=e.form;if(null==o)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let s=e.getAttribute("formaction")||o.getAttribute("action");if(a=s?Qy(s,t):null,n=e.getAttribute("formmethod")||o.getAttribute("method")||Vk,r=Kk(e.getAttribute("formenctype"))||Kk(o.getAttribute("enctype"))||Wk,i=new FormData(o,e),!function(){if(null===Gk)try{new FormData(document.createElement("form"),0),Gk=!1}catch(e){Gk=!0}return Gk}()){let{name:t,type:n,value:a}=e;if("image"===n){let e=t?`${t}.`:"";i.append(`${e}x`,"0"),i.append(`${e}y`,"0")}else t&&i.append(t,a)}}else{if(Uk(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=Vk,a=null,r=Wk,o=e}var s;return i&&"text/plain"===r&&(o=i,i=void 0),{action:a,method:n.toLowerCase(),encType:r,formData:i,body:o}}function Jk(e,t){if(!1===e||null==e)throw new Error(t)}function Yk(e){return null!=e&&(null==e.href?"preload"===e.rel&&"string"==typeof e.imageSrcSet&&"string"==typeof e.imageSizes:"string"==typeof e.rel&&"string"==typeof e.href)}async function Xk(e,t,n){return function(e,t){let n=new Set;return new Set(t),e.reduce((e,t)=>{let a=JSON.stringify(function(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}(t));return n.has(a)||(n.add(a),e.push({key:a,link:t})),e},[])}((await Promise.all(e.map(async e=>{let a=t.routes[e.route.id];if(a){let e=await async function(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(n){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(n),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}(a,n);return e.links?e.links():[]}return[]}))).flat(1).filter(Yk).filter(e=>"stylesheet"===e.rel||"preload"===e.rel).map(e=>"stylesheet"===e.rel?{...e,rel:"prefetch",as:"style"}:{...e,rel:"prefetch"}))}function Qk(e,t,n,a,r,i){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>{var a;return n[t].pathname!==e.pathname||(null==(a=n[t].route.path)?void 0:a.endsWith("*"))&&n[t].params["*"]!==e.params["*"]};return"assets"===i?t.filter((e,t)=>o(e,t)||s(e,t)):"data"===i?t.filter((t,i)=>{var l;let c=a.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,i)||s(t,i))return!0;if(t.route.shouldRevalidate){let a=t.route.shouldRevalidate({currentUrl:new URL(r.pathname+r.search+r.hash,window.origin),currentParams:(null==(l=n[0])?void 0:l.params)||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if("boolean"==typeof a)return a}return!0}):[]}function Zk(e,t,{includeHydrateFallback:n}={}){return a=e.map(e=>{let a=t.routes[e.route.id];if(!a)return[];let r=[a.module];return a.clientActionModule&&(r=r.concat(a.clientActionModule)),a.clientLoaderModule&&(r=r.concat(a.clientLoaderModule)),n&&a.hydrateFallbackModule&&(r=r.concat(a.hydrateFallbackModule)),a.imports&&(r=r.concat(a.imports)),r}).flat(1),[...new Set(a)];var a}function ew(){let e=Ne.useContext(pk);return Jk(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var tw=Ne.createContext(void 0);function nw(){let e=Ne.useContext(tw);return Jk(e,"You must render this element inside a <HydratedRouter> element"),e}function aw(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function rw({page:e,...t}){let{router:n}=ew(),a=Ne.useMemo(()=>Fy(n.routes,e,n.basename),[n.routes,e,n.basename]);return a?Ne.createElement(iw,{page:e,matches:a,...t}):null}function iw({page:e,matches:t,...n}){let a=kk(),{manifest:r,routeModules:i}=nw(),{basename:o}=ew(),{loaderData:s,matches:l}=function(){let e=Ne.useContext(mk);return Jk(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}(),c=Ne.useMemo(()=>Qk(e,t,l,r,a,"data"),[e,t,l,r,a]),d=Ne.useMemo(()=>Qk(e,t,l,r,a,"assets"),[e,t,l,r,a]),u=Ne.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{var t;let a=r.routes[e.route.id];a&&a.hasLoader&&(!c.some(t=>t.route.id===e.route.id)&&e.route.id in s&&(null==(t=i[e.route.id])?void 0:t.shouldRevalidate)||a.hasClientLoader?l=!0:n.add(e.route.id))}),0===n.size)return[];let d=function(e,t,n){let a="string"==typeof e?new URL(e,"undefined"==typeof window?"server://singlefetch/":window.location.origin):e;return"/"===a.pathname?a.pathname=`_root.${n}`:t&&"/"===Qy(a.pathname,t)?a.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:a.pathname=`${a.pathname.replace(/\/$/,"")}.${n}`,a}(e,o,"data");return l&&n.size>0&&d.searchParams.set("_routes",t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(",")),[d.pathname+d.search]},[o,s,a,r,c,t,e,i]),p=Ne.useMemo(()=>Zk(d,r),[d,r]),m=function(e){let{manifest:t,routeModules:n}=nw(),[a,r]=Ne.useState([]);return Ne.useEffect(()=>{let a=!1;return Xk(e,t,n).then(e=>{a||r(e)}),()=>{a=!0}},[e,t,n]),a}(d);return Ne.createElement(Ne.Fragment,null,u.map(e=>Ne.createElement("link",{key:e,rel:"prefetch",as:"fetch",href:e,...n})),p.map(e=>Ne.createElement("link",{key:e,rel:"modulepreload",href:e,...n})),m.map(({key:e,link:t})=>Ne.createElement("link",{key:e,nonce:n.nonce,...t})))}function ow(...e){return t=>{e.forEach(e=>{"function"==typeof e?e(t):null!=e&&(e.current=t)})}}tw.displayName="FrameworkContext";var sw="undefined"!=typeof window&&void 0!==window.document&&void 0!==window.document.createElement;try{sw&&(window.__reactRouterVersion="7.10.1")}catch(dP){}var lw=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,cw=Ne.forwardRef(function({onClick:e,discover:t="render",prefetch:n="none",relative:a,reloadDocument:r,replace:i,state:o,target:s,to:l,preventScrollReset:c,viewTransition:d,...u},p){let m,{basename:h,unstable_useTransitions:f}=Ne.useContext(fk),g="string"==typeof l&&lw.test(l),v=!1;if("string"==typeof l&&g&&(m=l,sw))try{let e=new URL(window.location.href),t=l.startsWith("//")?new URL(e.protocol+l):new URL(l),n=Qy(t.pathname,h);t.origin===e.origin&&null!=n?l=n+t.search+t.hash:v=!0}catch(dP){Ay(!1,`<Link to="${l}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let b=function(e,{relative:t}={}){Ly(yk(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=Ne.useContext(fk),{hash:r,pathname:i,search:o}=Rk(e,{relative:t}),s=i;return"/"!==n&&(s="/"===i?n:ik([n,i])),a.createHref({pathname:s,search:o,hash:r})}(l,{relative:a}),[y,k,w]=function(e,t){let n=Ne.useContext(tw),[a,r]=Ne.useState(!1),[i,o]=Ne.useState(!1),{onFocus:s,onBlur:l,onMouseEnter:c,onMouseLeave:d,onTouchStart:u}=t,p=Ne.useRef(null);Ne.useEffect(()=>{if("render"===e&&o(!0),"viewport"===e){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return p.current&&e.observe(p.current),()=>{e.disconnect()}}},[e]),Ne.useEffect(()=>{if(a){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[a]);let m=()=>{r(!0)},h=()=>{r(!1),o(!1)};return n?"intent"!==e?[i,p,{}]:[i,p,{onFocus:aw(s,m),onBlur:aw(l,h),onMouseEnter:aw(c,m),onMouseLeave:aw(d,h),onTouchStart:aw(u,m)}]:[!1,p,{}]}(n,u),x=function(e,{target:t,replace:n,state:a,preventScrollReset:r,relative:i,viewTransition:o,unstable_useTransitions:s}={}){let l=Ek(),c=kk(),d=Rk(e,{relative:i});return Ne.useCallback(u=>{if(function(e,t){return!(0!==e.button||t&&"_self"!==t||function(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}(e))}(u,t)){u.preventDefault();let t=void 0!==n?n:Py(c)===Py(d),p=()=>l(e,{replace:t,state:a,preventScrollReset:r,relative:i,viewTransition:o});s?Ne.startTransition(()=>p()):p()}},[c,l,d,n,a,t,e,r,i,o,s])}(l,{replace:i,state:o,target:s,preventScrollReset:c,relative:a,viewTransition:d,unstable_useTransitions:f});let E=Ne.createElement("a",{...u,...w,href:m||b,onClick:v||r?e:function(t){e&&e(t),t.defaultPrevented||x(t)},ref:ow(p,k),target:s,"data-discover":g||"render"!==t?void 0:"true"});return y&&!g?Ne.createElement(Ne.Fragment,null,E,Ne.createElement(rw,{page:b})):E});function dw(e){let t=Ne.useContext(pk);return Ly(t,function(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}(e)),t}cw.displayName="Link",Ne.forwardRef(function({"aria-current":e="page",caseSensitive:t=!1,className:n="",end:a=!1,style:r,to:i,viewTransition:o,children:s,...l},c){let d=Rk(i,{relative:l.relative}),u=kk(),p=Ne.useContext(mk),{navigator:m,basename:h}=Ne.useContext(fk),f=null!=p&&function(e,{relative:t}={}){let n=Ne.useContext(hk);Ly(null!=n,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=dw("useViewTransitionState"),r=Rk(e,{relative:t});if(!n.isTransitioning)return!1;let i=Qy(n.currentLocation.pathname,a)||n.currentLocation.pathname,o=Qy(n.nextLocation.pathname,a)||n.nextLocation.pathname;return null!=Yy(r.pathname,o)||null!=Yy(r.pathname,i)}(d)&&!0===o,g=m.encodeLocation?m.encodeLocation(d).pathname:d.pathname,v=u.pathname,b=p&&p.navigation&&p.navigation.location?p.navigation.location.pathname:null;t||(v=v.toLowerCase(),b=b?b.toLowerCase():null,g=g.toLowerCase()),b&&h&&(b=Qy(b,h)||b);const y="/"!==g&&g.endsWith("/")?g.length-1:g.length;let k,w=v===g||!a&&v.startsWith(g)&&"/"===v.charAt(y),x=null!=b&&(b===g||!a&&b.startsWith(g)&&"/"===b.charAt(g.length)),E={isActive:w,isPending:x,isTransitioning:f},R=w?e:void 0;k="function"==typeof n?n(E):[n,w?"active":null,x?"pending":null,f?"transitioning":null].filter(Boolean).join(" ");let S="function"==typeof r?r(E):r;return Ne.createElement(cw,{...l,"aria-current":R,className:k,ref:c,style:S,to:i,viewTransition:o},"function"==typeof s?s(E):s)}).displayName="NavLink",Ne.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:r,state:i,method:o=Vk,action:s,onSubmit:l,relative:c,preventScrollReset:d,viewTransition:u,...p},m)=>{let{unstable_useTransitions:h}=Ne.useContext(fk),f=function(){let{router:e}=dw("useSubmit"),{basename:t}=Ne.useContext(fk),n=Lk("useRouteId"),a=e.fetch,r=e.navigate;return Ne.useCallback(async(e,i={})=>{let{action:o,method:s,encType:l,formData:c,body:d}=qk(e,t);if(!1===i.navigate){let e=i.fetcherKey||pw();await a(e,n,i.action||o,{preventScrollReset:i.preventScrollReset,formData:c,body:d,formMethod:i.method||s,formEncType:i.encType||l,flushSync:i.flushSync})}else await r(i.action||o,{preventScrollReset:i.preventScrollReset,formData:c,body:d,formMethod:i.method||s,formEncType:i.encType||l,replace:i.replace,state:i.state,fromRouteId:n,flushSync:i.flushSync,viewTransition:i.viewTransition})},[a,r,t,n])}(),g=function(e,{relative:t}={}){let{basename:n}=Ne.useContext(fk),a=Ne.useContext(vk);Ly(a,"useFormAction must be used inside a RouteContext");let[r]=a.matches.slice(-1),i={...Rk(e||".",{relative:t})},o=kk();if(null==e){i.search=o.search;let e=new URLSearchParams(i.search),t=e.getAll("index");if(t.some(e=>""===e)){e.delete("index"),t.filter(e=>e).forEach(t=>e.append("index",t));let n=e.toString();i.search=n?`?${n}`:""}}e&&"."!==e||!r.route.index||(i.search=i.search?i.search.replace(/^\?/,"?index&"):"?index");"/"!==n&&(i.pathname="/"===i.pathname?n:ik([n,i.pathname]));return Py(i)}(s,{relative:c}),v="get"===o.toLowerCase()?"get":"post",b="string"==typeof s&&lw.test(s);return Ne.createElement("form",{ref:m,method:v,action:g,onSubmit:a?l:e=>{if(l&&l(e),e.defaultPrevented)return;e.preventDefault();let a=e.nativeEvent.submitter,s=(null==a?void 0:a.getAttribute("formmethod"))||o,p=()=>f(a||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:r,state:i,relative:c,preventScrollReset:d,viewTransition:u});h&&!1!==n?Ne.startTransition(()=>p()):p()},...p,"data-discover":b||"render"!==e?void 0:"true"})}).displayName="Form";var uw=0,pw=()=>`__${String(++uw)}__`;const mw=()=>{const e=kk(),n=function(e){let t=Ne.useContext(vk).outlet;return Ne.useMemo(()=>t&&Ne.createElement(_k.Provider,{value:e},t),[t,e])}();return t.createElement(qr,{mode:"wait",initial:!0},n&&t.cloneElement(n,{key:e.pathname}))},hw=Gh`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ks-space-xs);
  font-size: var(--ks-font-size-m);
  line-height: 1.5;
  white-space: nowrap;
  border-radius: var(--ks-radius-lg);
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
  text-decoration: none;

  & svg {
    display: block;
    flex-shrink: 0;
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`,fw=Gh`
  & .ks-sheet-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--ks-space-md);
    border-bottom: var(--ks-border);
    flex-shrink: 0;
  }

  & .ks-sheet-title {
    margin: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-text);
  }

  & .ks-sheet-close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    padding: 0;
    background: transparent;
    border: var(--ks-border);
    border-radius: var(--ks-radius-md);
    color: var(--ks-neutral-light);
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: var(--ks-base-light);
      color: var(--ks-text);
    }

    & svg {
      display: block;
    }
  }

  & .ks-sheet-body {
    padding: var(--ks-space-md);
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-xl);
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      width: 0;
      height: 0;
      display: none;
    }

    /* Keep sections at natural height so the body scrolls instead of
       flex-shrinking each group. */
    & > * {
      flex-shrink: 0;
    }
  }

  & .ks-sheet-footer {
    display: flex;
    justify-content: flex-end;
    gap: var(--ks-space-md);
    padding: var(--ks-space-md);
    border-top: var(--ks-border);
    flex-shrink: 0;

    /* A long label shrinks into the footer, cut short, rather than pushing the
       other buttons out of the sheet. */
    & > * {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
`,gw={primary:Gh`
    color: var(--ks-on-primary);
    background: var(--ks-primary);
    border: 1px solid var(--ks-primary);

    &:hover {
      opacity: 0.9;
      color: var(--ks-on-primary);
    }

    &:active {
      transform: scale(0.98);
    }
  `,outline:Gh`
    color: var(--ks-text-muted);
    background: transparent;
    border: var(--ks-border);

    &:hover {
      background: var(--ks-base-light);
    }
  `,danger:Gh`
    color: var(--ks-neutral-light);
    background: transparent;
    border: var(--ks-border);

    &:hover {
      background: var(--ks-base-light);
      color: var(--ks-danger);
    }
  `},vw=qh.button`
  ${hw}
  padding: var(--ks-space-xs) var(--ks-space-lg);
  font-weight: var(--ks-font-weight-medium);
  ${({$variant:e="outline"})=>gw[e]}
  ${({$full:e})=>e&&"width: 100%;"}
`,bw=qh.button`
  ${({$size:e=26,$radius:t})=>((e,t="var(--ks-radius-md)")=>Gh`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${e}px;
  height: ${e}px;
  padding: 0;
  background: var(--ks-base);
  border: var(--ks-border);
  border-radius: ${t};
  color: var(--ks-neutral-light);
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
  flex-shrink: 0;

  &:hover:not(:disabled) {
    background: var(--ks-base-light);
    color: var(--ks-neutral-ultra-light);
  }

  &:active:not(:disabled) {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }

  & svg {
    display: block;
    shape-rendering: geometricPrecision;
  }
`)(e,t)}
`,yw="cubic-bezier(0.22, 1, 0.36, 1)",kw=`0.6s ${yw}`,ww=`0.45s ${yw}`,xw=qh.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: var(--ks-space-xs) var(--ks-space-sm);
  font-size: 8px;
  font-weight: var(--ks-font-weight-strong);
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--ks-neutral-ultra-light);
  background: var(--ks-base-ultra-light);
  border-radius: 12px;
  pointer-events: none;

  & svg {
    display: block;
    flex-shrink: 0;
    width: 10px;
    height: 10px;
  }

  /*
   * Collapsed, this is a circle: 10px icon inside 5px either side makes it
   * exactly as wide as it is tall. The radius is a large constant rather than
   * 50%, so the same rule rounds the pill correctly once it expands.
   */
  &.is-collapsible {
    box-sizing: border-box;
    gap: 0;
    height: 20px;
    padding: 0 5px;
    border-radius: 999px;
    pointer-events: auto;
    cursor: default;
    transition: gap ${ww};
  }

  &.is-collapsible:hover {
    gap: 3px;
    transition: gap ${kw};
  }

  & .ks-badge-label {
    display: block;
    white-space: nowrap;
  }

  /*
   * A collapsing grid column, not max-width.
   *
   * max-width has to be given a number, and any number wide enough for the
   * longest label is far wider than most: the box stops growing as soon as the
   * limit passes the text, so the width finished in a third of the time while
   * opacity was still running — the label appeared to lag, and the spacing
   * arrived after the box had settled. A 0fr → 1fr column animates to exactly
   * the width of the text, so everything lands together.
   *
   * The spacing is the flex gap, and nothing inside the column has padding.
   * A 0fr track still takes its minimum from the item's min-content, and
   * padding cannot shrink — so 3px of padding in there kept the track 3px
   * wide and the collapsed circle slightly oval, whatever was set to clip it.
   * With an empty column the track really is zero.
   */
  &.is-collapsible .ks-badge-label {
    display: grid;
    grid-template-columns: 0fr;
    overflow: hidden;
    opacity: 0;
    transition:
      grid-template-columns ${ww},
      opacity 0.3s ease;
  }

  &.is-collapsible .ks-badge-label > span {
    display: block;
    min-width: 0;
    overflow: hidden;
  }

  &.is-collapsible:hover .ks-badge-label {
    grid-template-columns: 1fr;
    opacity: 1;
    transition:
      grid-template-columns ${kw},
      opacity 0.35s ease 0.1s;
  }

  @media (prefers-reduced-motion: reduce) {
    &.is-collapsible .ks-badge-label {
      transition: none;
    }
  }
`,Ew=qh.button`
  ${hw}
  font-weight: var(--ks-font-weight-medium);
  text-align: ${({$block:e})=>e?"left":"center"};
  justify-content: ${({$block:e})=>e?"flex-start":"center"};
  width: ${({$block:e})=>e?"100%":"auto"};
  min-width: 0;
  padding: var(--ks-space-sm) var(--ks-space-xl);
  color: var(--ks-neutral-light);
  background: ${({$active:e})=>e?"var(--ks-base-light)":"var(--ks-base)"};
  border: ${({$active:e})=>e?"1px solid var(--ks-base-light)":"var(--ks-border)"};

  &:hover {
    background: var(--ks-base-light);
    border-color: var(--ks-base-light);
  }

  ${({$active:e})=>e&&"transform: scale(0.98);"}

  & > span {
    display: block;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;function _w({checked:e,onChange:t,label:n}){return React.createElement(Rw,{type:"button",role:"switch","aria-checked":e,"aria-label":n,className:e?"active":"",onClick:()=>t(!e)},React.createElement("span",{className:"ks-toggle-track"},React.createElement("span",{className:"ks-toggle-thumb"})))}const Rw=qh.button`
  display: flex;
  align-items: center;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  flex-shrink: 0;

  & .ks-toggle-track {
    position: relative;
    width: var(--ks-toggle-width);
    height: var(--ks-toggle-height);
    background: var(--ks-toggle-track);
    border-radius: 8px;
    outline: var(--ks-border-width) var(--ks-border-style) var(--ks-input-border-color);
    transition: background 0.2s ease;
    pointer-events: none;
  }

  &.active .ks-toggle-track {
    background: var(--ks-toggle-on);
  }

  & .ks-toggle-thumb {
    position: absolute;
    top: 1.5px;
    left: 1.5px;
    width: var(--ks-toggle-thumb);
    height: var(--ks-toggle-thumb);
    background: var(--ks-toggle-switch-icon-color);
    border-radius: 50%;
    transition: transform 0.2s ease;
  }

  &.active .ks-toggle-thumb {
    transform: translateX(10px);
    background: var(--ks-toggle-switch-icon-color-active);
  }
`;function Sw({title:e,defaultOpen:n=!1,className:a,children:r}){const[i,o]=t.useState(n),s=t.useId();return React.createElement(Nw,{className:a,"data-open":i?"true":"false"},React.createElement("button",{type:"button",className:"ks-acc-head","aria-expanded":i,"aria-controls":s,onClick:()=>o(e=>!e)},React.createElement("span",{className:"ks-acc-title"},e),React.createElement("span",{className:"ks-acc-chevron","aria-hidden":"true"},React.createElement("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M4 6.5L8 10.5L12 6.5"})))),React.createElement("div",{className:"ks-acc-panel",id:s},React.createElement("div",{className:"ks-acc-panel-inner"},r)))}const Cw="250ms",$w="cubic-bezier(0.22, 1, 0.36, 1)",Nw=qh.div`
  display: block;

  & .ks-acc-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-md);
    width: 100%;
    padding: var(--ks-space-md) var(--ks-space-lg);
    background: transparent;
    border: none;
    cursor: pointer;
    text-align: left;
    color: inherit;

    &:hover {
      background: var(--ks-base-light);
    }
  }

  & .ks-acc-title {
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.3;
    color: var(--ks-neutral-light);
  }

  & .ks-acc-chevron {
    display: inline-flex;
    flex-shrink: 0;
    color: var(--ks-text-muted);
    transform: scaleY(1);
    transform-origin: center;
    transition: transform ${Cw} ${$w};
  }

  & .ks-acc-chevron svg {
    display: block;
  }

  &[data-open="true"] .ks-acc-chevron {
    transform: scaleY(-1);
  }

  & .ks-acc-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows ${Cw} ${$w};
  }

  &[data-open="true"] .ks-acc-panel {
    grid-template-rows: 1fr;
  }

  & .ks-acc-panel-inner {
    overflow: hidden;
    min-height: 0;
    opacity: 0;
    filter: blur(2px);
    transition: opacity ${Cw} ${$w}, filter ${Cw} ${$w};
  }

  &[data-open="true"] .ks-acc-panel-inner {
    opacity: 1;
    filter: blur(0);
  }

  @media (prefers-reduced-motion: reduce) {
    & .ks-acc-panel,
    & .ks-acc-panel-inner,
    & .ks-acc-chevron {
      transition: none;
    }
  }
`,Tw=[.22,1,.36,1];function Mw({open:n,title:a,onClose:r,children:i,footer:o,storageKey:s,width:l=320}){const c=t.useRef(null),[d,u]=t.useState(null),p=t.useCallback((e,t)=>{const n=c.current,a=(null==n?void 0:n.offsetWidth)??l,r=(null==n?void 0:n.offsetHeight)??0;return{left:Math.min(Math.max(12,e),window.innerWidth-a-12),top:Math.min(Math.max(12,t),window.innerHeight-r-12)}},[l]);t.useEffect(()=>{if(!n)return;const e=s?{left:Number(localStorage.getItem(`${s}-left`)),top:Number(localStorage.getItem(`${s}-top`))}:null,t=requestAnimationFrame(()=>{const t=c.current;t&&(e&&Number.isFinite(e.left)&&Number.isFinite(e.top)&&null!==localStorage.getItem(`${s}-left`)?u(p(e.left,e.top)):u(p((window.innerWidth-t.offsetWidth)/2,Math.max(24,(window.innerHeight-t.offsetHeight)/2))))});return()=>cancelAnimationFrame(t)},[n,s,p]),t.useEffect(()=>{if(!n)return;const e=e=>{"Escape"===e.key&&(e.stopPropagation(),r())};return document.addEventListener("keydown",e,!0),()=>document.removeEventListener("keydown",e,!0)},[n,r]);return e.createPortal(React.createElement(qr,null,n&&React.createElement(zw,{key:"ks-floating-dialog",className:"ks-portal",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.18,ease:Tw}},React.createElement(Lw,{onClick:r,"aria-hidden":"true"}),React.createElement(Aw,{ref:c,role:"dialog","aria-modal":"true","aria-label":a,$width:l,style:{left:(null==d?void 0:d.left)??0,top:(null==d?void 0:d.top)??0,visibility:d?"visible":"hidden"},initial:{scale:.96},animate:{scale:1},exit:{scale:.98},transition:{duration:.18,ease:Tw}},React.createElement("div",{className:"ks-sheet-header",onPointerDown:e=>{if(e.target.closest("button"))return;const t=c.current;if(!t)return;const n=e.clientX,a=e.clientY,r=t.offsetLeft,i=t.offsetTop,o=Array.from(document.querySelectorAll("iframe"));document.body.style.userSelect="none",o.forEach(e=>e.style.pointerEvents="none");const l=e=>{u(p(r+e.clientX-n,i+e.clientY-a))},d=()=>{document.body.style.userSelect="",o.forEach(e=>e.style.pointerEvents=""),document.removeEventListener("pointermove",l),document.removeEventListener("pointerup",d),document.removeEventListener("pointercancel",d);const e=c.current;s&&e&&(localStorage.setItem(`${s}-left`,String(e.offsetLeft)),localStorage.setItem(`${s}-top`,String(e.offsetTop)))};document.addEventListener("pointermove",l),document.addEventListener("pointerup",d),document.addEventListener("pointercancel",d)}},React.createElement("h4",{className:"ks-sheet-title"},a),React.createElement("button",{type:"button",className:"ks-sheet-close","aria-label":"Close",onClick:r},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"})))),React.createElement("div",{className:"ks-sheet-body"},i),o&&React.createElement("div",{className:"ks-sheet-footer"},o)))),Xh())}const zw=qh(Kl.div)`
  position: fixed;
  inset: 0;
  z-index: 10050;
  overflow: hidden;
  pointer-events: none;
`,Lw=qh.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  pointer-events: auto;
`,Aw=qh(Kl.div)`
  position: fixed;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>`min(${e}px, calc(100vw - 24px))`};
  max-height: min(70vh, 700px);
  background: var(--ks-base);
  border: var(--ks-border);
  border-radius: 8px;
  overflow: hidden;
  pointer-events: auto;
  will-change: transform, opacity;

  ${fw}

  & .ks-sheet-header {
    cursor: grab;
    user-select: none;
  }

  & .ks-sheet-header:active {
    cursor: grabbing;
  }
`;function Ow({text:n,children:a,className:r}){const i=t.useRef(null),o=t.useRef(null),[s,l]=t.useState(!1),[c,d]=t.useState("above"),[u,p]=t.useState({left:0,top:0}),m=t.useCallback(()=>{const e=i.current,t=o.current;if(!e||!t)return;const n=e.getBoundingClientRect(),a=t.offsetWidth,r=t.offsetHeight,s=n.top-r-8,l=s<8;d(l?"below":"above"),p({left:Math.max(8+a/2,Math.min(window.innerWidth-8-a/2,n.left+n.width/2)),top:l?n.bottom+8:s})},[]);return t.useLayoutEffect(()=>{if(s)return m(),window.addEventListener("scroll",m,!0),window.addEventListener("resize",m),()=>{window.removeEventListener("scroll",m,!0),window.removeEventListener("resize",m)}},[s,m]),React.createElement(React.Fragment,null,React.createElement(Pw,{ref:i,className:r,onMouseEnter:()=>l(!0),onMouseLeave:()=>l(!1),onFocus:()=>l(!0),onBlur:()=>l(!1)},a),s&&e.createPortal(React.createElement(jw,{ref:o,className:"ks-portal ks-hint-floater",role:"tooltip","data-placement":c,style:{left:u.left,top:u.top}},n),Xh()))}const Pw=qh.span`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
`,jw=qh.div`
  position: fixed;
  z-index: 2147483000;
  width: max-content;
  max-width: 240px;
  padding: 6px 8px;
  font-size: 10px;
  font-weight: 400;
  line-height: 1.45;
  text-align: left;
  white-space: normal;
  color: var(--ks-neutral-light);
  background: var(--ks-base-dark);
  border: 1px solid var(--ks-input-border-color);
  border-radius: 6px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
  pointer-events: none;
  transform: translateX(-50%);
  transform-origin: 50% 100%;
  animation: ks-hint-in 150ms ease-out 80ms both;

  &[data-placement="below"] {
    transform-origin: 50% 0%;
  }

  @keyframes ks-hint-in {
    from {
      opacity: 0;
      transform: translateX(-50%) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateX(-50%) scale(1);
    }
  }

  /* A tooltip that names the thing and then explains it: the name carries the
     weight, the sentence stays quiet. */
  & strong {
    font-weight: var(--ks-font-weight-strong);
    color: var(--ks-neutral-ultra-light);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Fw({text:e}){return React.createElement(Ow,{text:e},React.createElement(Bw,{className:"ks-hint",tabIndex:0,role:"button","aria-label":e},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},React.createElement("circle",{cx:"12",cy:"12",r:"10"}),React.createElement("path",{d:"M12 16v-4"}),React.createElement("path",{d:"M12 8h.01"}))))}const Bw=qh.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  color: var(--ks-neutral-light);
  opacity: 0.5;
  cursor: help;
  outline: none;
  transition: opacity 0.15s ease;

  &:hover,
  &:focus-visible {
    opacity: 1;
  }

  & svg {
    display: block;
  }
`;function Dw({onClick:e,label:t="Changed — click to reset to default"}){return React.createElement(Iw,{type:"button",title:t,"aria-label":t,onClick:e},React.createElement("span",{"aria-hidden":!0}))}const Iw=qh.button`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  padding: 0;
  background: none;
  border: 0;
  border-radius: 50%;
  cursor: pointer;

  & span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--ks-primary);
    transition: transform 0.2s ease;
  }

  &:hover span {
    transform: scale(1.4);
  }

  &:focus-visible {
    outline: 2px solid var(--ks-primary);
    outline-offset: 1px;
  }
`,Vw=[1.067,1.125,1.2,1.25,1.333,1.414,1.5,1.618];function Ww({value:e,onChange:n,label:a,className:r,placeholder:i,clearable:o=!1,min:s=0,max:l=1/0,step:c=1,presets:d,inputMode:u="decimal",suffix:p=""}){const m=t.useRef(null);t.useEffect(()=>{const t=m.current;t&&document.activeElement!==t&&(t.value=""===e?"":`${e}${p}`)},[e,p]);const h=e=>p&&e.trim().endsWith(p)?e.trim().slice(0,-p.length):e;return React.createElement("input",{ref:m,className:r,defaultValue:""===e?"":`${e}${p}`,placeholder:i&&p?`${i}${p}`:i,inputMode:u,spellCheck:!1,"aria-label":a,onBlur:t=>((t,a)=>{const r=h(t).trim();if(""===r&&o)return n("");const i=Number(r);Number.isFinite(i)&&i>=s&&i<=l&&(s>0||i>=0)?(n(i),p&&(a.value=`${i}${p}`)):a.value=""===e?"":`${e}${p}`})(t.target.value,t.target),onKeyDown:e=>{if("Enter"===e.key)return e.currentTarget.blur();if("ArrowUp"!==e.key&&"ArrowDown"!==e.key)return;e.preventDefault();const t="ArrowUp"===e.key,a=Number(h(e.currentTarget.value).trim()||i||0);if(!Number.isFinite(a))return;let r;if(d&&!e.shiftKey){const e=d.find(e=>e>a+1e-9),n=[...d].reverse().find(e=>e<a-1e-9);r=t?e??a:n??a}else{const n=d?.1:e.shiftKey?10*c:e.metaKey||e.ctrlKey?c/2:c;r=Number((a+(t?n:-n)).toFixed(3))}r=Math.min(l,Math.max(s,r)),e.currentTarget.value=`${r}${p}`,n(r)}})}function Uw({value:e,options:n,onChange:a,ariaLabel:r,full:i=!1}){const o=t.useRef(null),[s,l]=t.useState(null),c=t.useRef(e),d=t.useCallback(e=>{const t=o.current,n=null==t?void 0:t.querySelector(".ks-segment-btn.active");t&&0!==t.offsetWidth&&l(n?{left:n.offsetLeft,top:n.offsetTop,width:n.offsetWidth,height:n.offsetHeight,slide:e}:null)},[]);return t.useLayoutEffect(()=>{const t=c.current!==e;c.current=e,d(t);const n=o.current;if(!n||"undefined"==typeof ResizeObserver)return;let a=`${n.offsetWidth}x${n.offsetHeight}`;const r=new ResizeObserver(()=>{const e=`${n.offsetWidth}x${n.offsetHeight}`;e!==a&&(a=e,d(!1))});return r.observe(n),()=>r.disconnect()},[d,e,n]),React.createElement(Kw,{ref:o,className:"ks-segment-switch",role:"radiogroup","aria-label":r,$full:i},s&&React.createElement("span",{className:"ks-segment-pill","aria-hidden":"true",style:{width:s.width,height:s.height,transform:`translate(${s.left}px, ${s.top}px)`,transition:s.slide?void 0:"none"}}),n.map(t=>{const n=t.value===e;return React.createElement("button",{key:t.value,type:"button",role:"radio","aria-checked":n,className:"ks-segment-btn"+(n?" active":""),onClick:()=>a(t.value)},t.label)}))}const Gw="250ms",Hw="cubic-bezier(0.22, 1, 0.36, 1)",Kw=qh.div`
  position: relative;
  display: ${({$full:e})=>e?"flex":"inline-flex"};
  width: ${({$full:e})=>e?"100%":"auto"};
  box-sizing: border-box;
  align-items: center;
  gap: 0;
  padding: 2px;
  background: var(--ks-base);
  border: var(--ks-border);
  border-radius: var(--ks-radius-lg);

  & .ks-segment-pill {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
    background: var(--ks-base-light);
    border-radius: calc(var(--ks-radius-lg) - 2px);
    pointer-events: none;
    will-change: transform, width;
    transition:
      transform ${Gw} ${Hw},
      width ${Gw} ${Hw},
      height ${Gw} ${Hw};
  }

  & .ks-segment-btn {
    position: relative;
    z-index: 1;
    flex: ${({$full:e})=>e?"1":"0 0 auto"};
    padding: 5px 12px;
    font-size: var(--ks-font-size-s);
    font-weight: var(--ks-font-weight-medium);
    line-height: 1.2;
    text-align: center;
    color: var(--ks-neutral-light);
    background: transparent;
    border: 0;
    border-radius: calc(var(--ks-radius-lg) - 2px);
    cursor: pointer;
    transition: color ${Gw} ${Hw};
  }

  & .ks-segment-btn:hover {
    color: var(--ks-neutral-ultra-light);
  }

  & .ks-segment-btn.active {
    color: var(--ks-primary);
  }

  @media (prefers-reduced-motion: reduce) {
    & .ks-segment-btn,
    & .ks-segment-pill {
      transition: none !important;
    }
  }
`,qw=t.createContext("#kitstarter-panel");function Jw(){const e=t.useContext(qw),[n,a]=t.useState(null);return t.useLayoutEffect(()=>{a(document.querySelector(`${e} .ks-modal-layer`))},[e]),n}function Yw({value:n,options:a,onChange:r,label:i,missingLabel:o,searchable:s,searchPlaceholder:l="Search",mono:c=!1,width:d=110,onOpen:u}){const[p,m]=t.useState(!1),[h,f]=t.useState(""),[g,v]=t.useState(0),[b,y]=t.useState(!1),[k,w]=t.useState({}),x=Jw(),E=t.useRef(null),R=t.useRef(null),S=t.useRef(null),C=t.useRef(null),$=t.useRef(null),N=s??a.length>10,T=a.find(e=>e.value===n),M=t.useMemo(()=>{const e=h.trim().toLowerCase();if(!e)return a;const t=e=>(e.label??e.value).toLowerCase(),n=a.filter(n=>t(n).includes(e)||n.value.toLowerCase().includes(e)),r=n.filter(n=>t(n).startsWith(e)).sort((e,n)=>t(e).length-t(n).length)[0];return r?[r,...n.filter(e=>e!==r)]:n},[a,h]);t.useEffect(()=>{var e;if(!p)return;const t=e=>{var t,n;const a=e.target;(null==(t=E.current)?void 0:t.contains(a))||(null==(n=R.current)?void 0:n.contains(a))||m(!1)},n=(null==(e=E.current)?void 0:e.ownerDocument)??document;return n.addEventListener("mousedown",t),()=>n.removeEventListener("mousedown",t)},[p]),t.useLayoutEffect(()=>{var e;if(!p||!E.current)return;const t=()=>{var e;const t=E.current.getBoundingClientRect(),n=(null==x?void 0:x.getBoundingClientRect())??{top:0,bottom:(null==(e=E.current.ownerDocument.defaultView)?void 0:e.innerHeight)??0,right:0},a=n.bottom-t.bottom,r=a<280&&t.top-n.top>a;y(r),x&&w({position:"absolute",right:n.right-t.right,minWidth:t.width,...r?{bottom:n.bottom-t.top+4}:{top:t.bottom-n.top+4}})};t();const n=E.current.ownerDocument;return n.addEventListener("scroll",t,!0),null==(e=n.defaultView)||e.addEventListener("resize",t),()=>{var e;n.removeEventListener("scroll",t,!0),null==(e=n.defaultView)||e.removeEventListener("resize",t)}},[p,x]),t.useLayoutEffect(()=>{var e,t;p&&(N?null==(e=$.current)||e.focus():null==(t=C.current)||t.focus())},[p,N]),t.useEffect(()=>{var e,t;p&&(null==(t=null==(e=C.current)?void 0:e.querySelector(`[data-index="${g}"]`))||t.scrollIntoView({block:"nearest"}))},[g,p]);const z=()=>{p||(null==u||u(),f(""),v(Math.max(0,a.findIndex(e=>e.value===n)))),m(!p)},L=e=>{var t;r(e),m(!1),null==(t=S.current)||t.focus()},A=e=>e&&"swatch"in e?React.createElement("i",{className:"ks-select__swatch"+(e.swatch?"":" is-empty"),style:e.swatch?{background:e.swatch}:void 0}):null,O=T?T.label??T.value:o?o(n):n,P=React.createElement(Zw,{ref:R,className:`ks-select__pop${b?" is-above":""}${x?"":" is-inline"}`,style:k,$mono:c},N&&React.createElement("input",{ref:$,className:"ks-select__search",value:h,placeholder:l,spellCheck:!1,onChange:e=>{f(e.target.value),v(0)},"aria-label":l}),React.createElement("div",{className:"ks-select__list",role:"listbox",ref:C,tabIndex:-1,"aria-label":i},0===M.length&&React.createElement("p",{className:"ks-select__none"},"Nothing matches."),M.map((e,t)=>{const a=t>0&&void 0!==e.group&&e.group!==M[t-1].group;return React.createElement("button",{type:"button",role:"option",key:e.value||"-","data-index":t,tabIndex:-1,"aria-selected":e.value===n,className:`ks-select__option${t===g?" is-active":""}${a?" is-new-group":""}`,onMouseMove:()=>v(t),onClick:()=>L(e.value)},A(e),React.createElement("span",{className:"ks-select__label"+(""===e.value?" is-placeholder":"")},e.label??e.value),e.value===n&&React.createElement("svg",{className:"ks-select__check",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5","aria-hidden":!0},React.createElement("path",{d:"M20 6 9 17l-5-5"})))})));return React.createElement(Qw,{ref:E,onKeyDown:e=>{var t;p?"Escape"===e.key?(e.stopPropagation(),m(!1),null==(t=S.current)||t.focus()):"ArrowDown"===e.key?(e.preventDefault(),v(e=>Math.min(M.length-1,e+1))):"ArrowUp"===e.key?(e.preventDefault(),v(e=>Math.max(0,e-1))):"Enter"===e.key?(e.preventDefault(),M[g]&&L(M[g].value)):"Tab"===e.key&&m(!1):"ArrowDown"!==e.key&&"ArrowUp"!==e.key||(e.preventDefault(),z())},$width:d,$mono:c},React.createElement("button",{ref:S,type:"button",className:"ks-select__field",onClick:z,"aria-haspopup":"listbox","aria-expanded":p,"aria-label":i},A(T??(a.some(e=>"swatch"in e)?{value:n,swatch:null}:void 0)),React.createElement("span",{className:"ks-select__label"+(T&&""===T.value?" is-placeholder":"")},O),React.createElement("svg",{className:"ks-select__chevron",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-hidden":!0},React.createElement("path",{d:"m6 9 6 6 6-6"}))),p&&(x?e.createPortal(P,x):P))}const Xw=Gh`
  & .ks-select__swatch {
    flex: none;
    width: 14px;
    height: 14px;
    border-radius: 3px;
    box-shadow: inset 0 0 0 1px var(--ks-border-color-ultra-light);
  }

  /* No colour: a struck-through empty swatch */
  & .ks-select__swatch.is-empty {
    background: linear-gradient(135deg, transparent 45%, var(--ks-text-muted) 45%, var(--ks-text-muted) 55%, transparent 55%);
  }

  & .ks-select__label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    ${({$mono:e})=>e?'font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 10.5px; line-height: 1.7;':""}
  }

  & .ks-select__label.is-placeholder {
    font-family: inherit;
    font-size: var(--ks-font-size-m);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }
`,Qw=qh.div`
  position: relative;
  flex: none;
  ${Xw}

  & .ks-select__field {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    box-sizing: border-box;
    width: ${({$width:e})=>e}px;
    padding: var(--ks-space-xs) var(--ks-space-sm) var(--ks-space-xs) var(--ks-space-md);
    font: inherit;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    line-height: 1.5;
    color: var(--ks-neutral-light);
    text-align: left;
    background-color: var(--ks-base);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
    cursor: pointer;
    transition: border-color 0.2s ease;
  }

  & .ks-select__field:hover,
  & .ks-select__field[aria-expanded="true"] {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .ks-select__field:focus-visible {
    border-color: var(--ks-primary);
    outline: none;
  }

  & .ks-select__chevron {
    flex: none;
    color: var(--ks-text-muted);
    transition: transform 0.2s ease;
  }

  & .ks-select__field[aria-expanded="true"] .ks-select__chevron {
    transform: rotate(180deg);
  }

  @media (prefers-reduced-motion: reduce) {
    & .ks-select__chevron {
      transition: none;
    }
  }
`,Zw=qh.div`
  ${Xw}
  z-index: 30;
  box-sizing: border-box;
  width: max-content;
  max-width: 240px;
  padding: var(--ks-space-xs);
  font-family: var(--ks-font);
  background: var(--ks-base);
  border: 1px solid var(--ks-border-color-ultra-light);
  border-radius: var(--ks-radius-lg);
  box-shadow: 0 12px 28px -8px var(--ks-base-dark);

  &.is-inline {
    position: absolute;
    top: calc(100% + 4px);
    right: 0;
    min-width: 100%;
  }

  &.is-inline.is-above {
    top: auto;
    bottom: calc(100% + 4px);
  }

  & .ks-select__search {
    box-sizing: border-box;
    width: 100%;
    min-width: 180px;
    margin-bottom: var(--ks-space-xs);
    padding: var(--ks-space-xs) var(--ks-space-sm);
    font: inherit;
    font-size: var(--ks-font-size-m);
    color: var(--ks-neutral-light);
    background: var(--ks-base-light);
    border: 1px solid transparent;
    border-radius: var(--ks-radius-md);
    outline: none;
  }

  & .ks-select__search:focus {
    border-color: var(--ks-primary);
  }

  & .ks-select__search::placeholder {
    color: var(--ks-text-disabled);
  }

  & .ks-select__list {
    max-height: 240px;
    overflow-y: auto;
    outline: none;
    scrollbar-width: thin;
    scrollbar-color: var(--ks-base-ultra-light) transparent;
  }

  & .ks-select__option {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    box-sizing: border-box;
    width: 100%;
    padding: 5px var(--ks-space-sm);
    font: inherit;
    font-size: var(--ks-font-size-m);
    color: var(--ks-neutral-light);
    text-align: left;
    background: none;
    border: none;
    border-radius: var(--ks-radius-md);
    cursor: pointer;
  }

  & .ks-select__option.is-new-group {
    margin-top: 3px;
    box-shadow: 0 -2px 0 -1px var(--ks-base-light);
  }

  & .ks-select__option.is-active {
    background: var(--ks-base-light);
  }

  & .ks-select__option[aria-selected="true"] .ks-select__label {
    color: var(--ks-primary);
  }

  & .ks-select__check {
    flex: none;
    margin-left: var(--ks-space-sm);
    color: var(--ks-primary);
  }

  & .ks-select__none {
    margin: 0;
    padding: var(--ks-space-md) var(--ks-space-sm);
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }
`,ex=/-(ultra-light|light|semi-light|semi-dark|dark|ultra-dark|hover|\d{1,2})$/,tx=e=>e.replace(ex,""),nx={"ultra-light":0,light:1,"semi-light":2,"":3,hover:4,"semi-dark":5,dark:6,"ultra-dark":7},ax=e=>{var t;const n=(null==(t=e.match(ex))?void 0:t[1])??"";return/^\d+$/.test(n)?10+Number(n):nx[n]??3},rx=(e,t)=>tx(e.name).localeCompare(tx(t.name))||ax(e.name)-ax(t.name)||e.name.localeCompare(t.name);function ix({value:e,options:n,onChange:a,emptyLabel:r,extra:i=[],label:o,width:s=150,onOpen:l,missingLabel:c,custom:d}){const u=t.useMemo(()=>[...void 0!==r?[{value:"",label:r,swatch:null,group:""}]:[],...i.map(e=>({...e,swatch:e.swatch??null,group:""})),...[...n].sort(rx).map(e=>({value:e.name,swatch:e.value,group:tx(e.name)})),...d?[{value:"__custom__",label:d,group:"~custom"}]:[]],[n,r,i,d]);return React.createElement(Yw,{value:e,options:u,onChange:a,label:o,mono:!0,searchable:!0,searchPlaceholder:"Search colours",width:s,missingLabel:c??(e=>`${e} (removed)`),onOpen:l})}const ox="__custom__",sx=e=>/^[a-z][a-z0-9-]*$/i.test(e)&&"transparent"!==e.toLowerCase(),lx=(e,t)=>t.length<=80&&!/[;{}]|url\(/i.test(t)&&("undefined"==typeof CSS||CSS.supports(e,t)),cx=e=>/^#|^(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\(/i.test(e)&&lx("color",e),dx=e=>/^-?[\d.]+[a-z%]+$|^(calc|clamp|min|max)\(|^var\(--[a-z0-9-]+\)$/i.test(e)&&lx("width",e),ux=e=>"number"==typeof e?`${e}px`:e;function px(e){const t=e.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i);if(t)return`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toLowerCase();const n=e.match(/^#([0-9a-f]{6})/i);return n?`#${n[1].toLowerCase()}`:"#000000"}function mx({value:e,valid:n,onChange:a,label:r,width:i}){const o=t.useRef(null);t.useEffect(()=>{o.current&&document.activeElement!==o.current&&(o.current.value=e)},[e]);return React.createElement("input",{ref:o,className:"kv-text",style:{width:i},defaultValue:e,"aria-label":r,spellCheck:!1,onBlur:t=>(t=>{const r=t.value.trim();r!==e&&n(r)?a(r):t.value=e})(t.currentTarget),onKeyDown:e=>"Enter"===e.key&&e.currentTarget.blur()})}function hx({children:e}){return React.createElement(bx,null,e)}function fx({value:e,options:t,onChange:n,label:a,resolve:r,extra:i,onOpen:o,missingLabel:s}){return cx(e)?React.createElement(hx,null,React.createElement("label",{className:"kv-swatch",style:{background:e},title:"Pick a colour"},React.createElement("input",{type:"color",value:px(e),"aria-label":`${a}: picker`,onChange:e=>n(e.target.value)})),React.createElement(mx,{value:e,valid:cx,onChange:n,label:a,width:82})):React.createElement(ix,{value:e,options:t,extra:i,custom:"Custom colour…",onChange:t=>{if(t!==ox)return n(t);const a=r(e);n(cx(a)?a:"#000000")},label:a,onOpen:o,missingLabel:s})}function gx({value:e,options:t,onChange:n,label:a,resolve:r,width:i=150}){return""!==e&&!t.some(t=>t.value===e)&&dx(e)?React.createElement(hx,null,React.createElement(mx,{value:e,valid:dx,onChange:n,label:a,width:i-40})):React.createElement(Yw,{value:e,options:[...t,{value:ox,label:"Custom size…",group:"~custom"}],onChange:t=>{if(t!==ox)return n(t);const a=r(e);n(dx(a)?a:"16px")},label:a,mono:!0,width:i})}function vx({value:e,onChange:n,label:a,className:r,min:i=0,max:o=500}){const s=t.useRef(null),l=ux(e);t.useEffect(()=>{s.current&&document.activeElement!==s.current&&(s.current.value=l)},[l]);const c=t=>{const a=(e=>{const t=e.trim(),n=t.match(/^(\d*\.?\d+)(px)?$/i);if(n){const e=Number(n[1]);return e>=i&&e<=o?e:null}return dx(t)?t:null})(t.value);null!==a&&a!==e?n(a):t.value=l};return React.createElement("input",{ref:s,className:r,defaultValue:l,"aria-label":a,spellCheck:!1,inputMode:"decimal",onBlur:e=>c(e.currentTarget),onKeyDown:e=>{if("Enter"===e.key)return e.currentTarget.blur();if("ArrowUp"!==e.key&&"ArrowDown"!==e.key)return;const t=e.currentTarget.value.trim().match(/^(-?\d*\.?\d+)([a-z%]*)$/i);if(!t)return;e.preventDefault();const a=t[2]||"px",r=(e.shiftKey?10:1)*("px"===a?1:.125),s=Math.min(o,Math.max(i,Number((Number(t[1])+("ArrowUp"===e.key?r:-r)).toFixed(3))));e.currentTarget.value=`${s}${a}`,n("px"===a?s:`${s}${a}`)}})}const bx=qh.span`
  display: inline-flex;
  align-items: center;
  gap: var(--ks-space-xs);


  & .kv-swatch {
    position: relative;
    flex: none;
    width: 22px;
    height: 22px;
    border-radius: var(--ks-radius-md);
    box-shadow: inset 0 0 0 1px var(--ks-input-border-color);
    cursor: pointer;
  }

  & .kv-swatch input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }

  & .kv-text {
    box-sizing: border-box;
    padding: var(--ks-space-xs) var(--ks-space-sm);
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    font-size: var(--ks-font-size-s);
    line-height: 1.3;
    color: var(--ks-neutral-light);
    background: var(--ks-base);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
    outline: none;
    transition: border-color 0.2s ease;
  }

  & .kv-text:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .kv-text:focus {
    border-color: var(--ks-primary);
  }

`,yx=[.22,1,.36,1];function kx({open:n,title:a,onClose:r,children:i,footer:o,variant:s,autoHeight:l=!1,backdrop:c=!0}){t.useEffect(()=>{if(!n)return;const e=e=>{"Escape"===e.key&&(e.stopPropagation(),r())};return document.addEventListener("keydown",e,!0),()=>document.removeEventListener("keydown",e,!0)},[n,r]);const d=Jw();return d?e.createPortal(React.createElement(qr,null,n&&React.createElement(wx,{key:"sheet",onClick:e=>{e.preventDefault(),e.stopPropagation()}},c&&React.createElement(xx,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.35,ease:yx},onClick:r,"aria-hidden":"true"}),React.createElement(Ex,{className:s,$autoHeight:l,role:"dialog","aria-modal":c,"aria-label":a,initial:{y:"50%",opacity:0,filter:"blur(2px)"},animate:{y:0,opacity:1,filter:"blur(0px)"},exit:{y:"50%",opacity:0,filter:"blur(2px)"},transition:{duration:.4,ease:yx}},React.createElement("div",{className:"ks-sheet-header"},React.createElement("h4",{className:"ks-sheet-title"},a),React.createElement("button",{type:"button",className:"ks-sheet-close","aria-label":"Close",onClick:r},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"})))),React.createElement("div",{className:"ks-sheet-body"},i),o&&React.createElement("div",{className:"ks-sheet-footer"},o)))),d):null}const wx=qh.div`
  position: absolute;
  inset: 0;
  /* Doubled so it beats the modal layer's own children rule, which turns
     pointer events back on: this root covers the whole panel, and without a
     backdrop it would otherwise swallow every click on the grid behind it. */
  && {
    pointer-events: none;
  }
  z-index: 998;
  overflow: hidden;
`,xx=qh(Kl.div)`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  pointer-events: auto;
`,Ex=qh(Kl.div)`
  position: absolute;
  bottom: 6px;
  left: 6px;
  right: 6px;
  height: ${({$autoHeight:e})=>e?"auto":"initial"};
  max-height: 70%;
  background: var(--ks-base);
  border: var(--ks-border);
  border-radius: 8px;
  z-index: 1001;
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  will-change: transform, opacity, filter;

  ${fw}

  /* The icon detail carries its own heading and close inside the body, so the
     sheet's header is dropped and the footer lays its actions out itself. */
  &.ks-sheet--icon-detail .ks-sheet-header {
    display: none;
  }

  &.ks-sheet--icon-detail .ks-sheet-body {
    padding: 0;
    gap: 0;
  }

  &.ks-sheet--icon-detail .ks-sheet-footer {
    container-type: inline-size;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: center;
    gap: var(--ks-space-md);
    padding: var(--ks-space-md);
  }

  &.ks-sheet--icon-detail .ks-sheet-footer .ks-button svg {
    display: block;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
  }

  &.ks-sheet--icon-detail .ks-sheet-footer > button {
    flex: 1 1 0;
    min-width: 0;
  }

  &.ks-sheet--icon-detail .ks-sheet-footer > button:last-child {
    flex: 1 1 100%;
    width: 100%;
  }

  @container (min-width: 360px) {
    &.ks-sheet--icon-detail .ks-sheet-footer > button,
    &.ks-sheet--icon-detail .ks-sheet-footer > button:last-child {
      flex: 0 1 auto;
      width: auto;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    filter: none !important;
  }
`;function _x(){const e=gc(e=>e.library.version),t=mc();return{version:e,available:Sy(),shared:Cy(),setVersion:e=>{t(Ty(e)),Cy()&&async function(e){var t;const n=await window.jQuery.post(window.kitstarter.ajaxUrl,{action:"kitstarter_save_settings",nonce:window.kitstarter.settingsNonce,editor_version:e});if(!(null==n?void 0:n.success))throw new Error((null==(t=null==n?void 0:n.data)?void 0:t.message)??"Could not save the setting.");window.kitstarter.editorVersion=e}(e).catch(e=>{nf("Setting not saved",e.message,5e3)})}}}const Rx="categories",Sx="block-lists",Cx="block-single",$x=[{id:"blocks",name:"Library",group:"library",groupLabel:"Layouts",listKey:Sx,singleKey:Cx},{id:"components",name:"Components",listKey:"component-lists",singleKey:"component-single",insertIntoSelection:!0},{id:"pages",name:"Library",group:"library",groupLabel:"Pages",listKey:"page-lists",singleKey:"page-single"},{id:"popups",name:"Popups",listKey:"popup-lists",singleKey:"popup-single",documentType:"popup",withoutFilters:!0},{id:"icons",name:"Icons",kind:"icons",listKey:"",singleKey:"",withoutFilters:!0},{id:"builder",name:"Builder",kind:"builder",hidden:!0,listKey:"",singleKey:"",withoutFilters:!0},{id:"commerce",name:"Library",group:"library",groupLabel:"Store",listKey:"commerce-lists",singleKey:"commerce-single"},{id:"landing-pages",name:"Landing Pages",listKey:"landing-lists",singleKey:"landing-single",withoutFilters:!0,hidden:!0}],Nx=e=>$x.find(t=>t.id===e),Tx=e=>(e.searchLabel??e.groupLabel??e.name).toLowerCase();function Mx(){var e,t,n;const a=null==(n=null==(t=null==(e=window.elementor)?void 0:e.config)?void 0:t.document)?void 0:n.type;return["loop-item","component"].includes(a)?"components":null}const zx=e=>{var t;return(null==(t=Nx(e))?void 0:t.listKey)??Sx},Lx=e=>{var t;return(null==(t=Nx(e))?void 0:t.singleKey)??Cx};function Ax(e){var t,n,a,r;const i=null==(a=null==(n=null==(t=window.elementor)?void 0:t.config)?void 0:n.document)?void 0:a.type,o=e??("v4"===(null==(r=window.kitstarter)?void 0:r.editorVersion)?"v4":"v3"),s=$x.filter(e=>!e.hidden&&(!e.editorVersion||e.editorVersion===o)&&function(e){var t;return"woocommerce"!==e.requires||Boolean(null==(t=window.kitstarter)?void 0:t.hasWoocommerce)}(e));return"popup"===i?s.filter(e=>e.documentType===i||"icons"===e.kind):s.filter(e=>!e.documentType)}function Ox(e){const t=new Set;return Ax(e).filter(e=>!e.group||!t.has(e.group)&&(t.add(e.group),!0))}function Px(e,t){return Ax(t).filter(t=>t.group===e)}function jx(){const e=kk(),t=Ek(),{version:n}=_x(),a=Nx(e.pathname.split("/")[1]),r=(null==a?void 0:a.group)?Px(a.group,n):[];return r.length<2?null:React.createElement(Fx,null,React.createElement(Uw,{full:!0,ariaLabel:"Library type",value:(null==a?void 0:a.id)??r[0].id,options:r.map(e=>({value:e.id,label:e.groupLabel??e.name})),onChange:e=>t(`/${e}`)}))}const Fx=qh.div`
  padding: var(--ks-space-md) var(--ks-space-md) 0;
  flex-shrink: 0;
`;function Bx(){return React.createElement(React.Fragment,null,React.createElement(jx,null),React.createElement(mw,null))}const Dx=t.forwardRef(({children:e,fill:t},n)=>React.createElement(Ix,{ref:n,className:"ks-page",$fill:t},e));Dx.displayName="AnimatedLayout";const Ix=qh.div`
  display: ${({$fill:e})=>e?"flex":"block"};
  ${({$fill:e})=>e&&"\n    flex-direction: column;\n    flex: 1 0 auto;\n\n    .ks-panel-content:has(> &) {\n      display: flex;\n      flex-direction: column;\n    }\n  "}
`,Vx={};function Wx({onReset:e}){return React.createElement(Vx.Wrapper,null,React.createElement(Vx.Text,null,React.createElement("h3",null,"Sorry, no results found."),React.createElement("p",null,"Please try adjusting your filters, or click the button below to reset all.")),React.createElement(vw,{$variant:"danger",onClick:()=>e()},"Clear All"))}Vx.Wrapper=qh.div`
  grid-column: 1 / -1;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--ks-space-md);
  padding: 40px 20px;
  text-align: center;
`,Vx.Text=qh.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ks-space-sm);
  color: var(--ks-neutral-light);
  font-size: var(--ks-font-size-m);

  & h3 {
    margin: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    line-height: 1.5;
    color: var(--ks-text);
  }

  & p {
    margin: 0;
    font-size: var(--ks-font-size-m);
    line-height: 1.5;
  }
`;const Ux={};function Gx({placeholder:e="Search templates"}){const n=mc(),a=gc(e=>e.search.search),r=t.useRef(null),[i,o]=t.useState(a);return t.useEffect(()=>{o(a)},[a]),t.useEffect(()=>{const e=setTimeout(()=>{i!==a&&n(ky(i))},400);return()=>clearTimeout(e)},[i,a,n]),t.useEffect(()=>{const e=e=>{var t,n;if("/"!==e.key)return;const a=e.target,i=null==a?void 0:a.tagName;"INPUT"===i||"TEXTAREA"===i||(null==a?void 0:a.isContentEditable)||(null==(t=document.getElementById("kitstarter-design"))?void 0:t.contains(document.activeElement))||(e.preventDefault(),null==(n=r.current)||n.focus({preventScroll:!0}))};return document.addEventListener("keydown",e),()=>document.removeEventListener("keydown",e)},[]),React.createElement(Hx,null,React.createElement("div",{className:"ks-search-field"},React.createElement("span",{className:"ks-search-icon"},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("circle",{cx:"11",cy:"11",r:"8"}),React.createElement("path",{d:"m21 21-4.3-4.3"}))),React.createElement("input",{ref:r,className:"ks-search-input",type:"text",placeholder:e,value:i,onChange:e=>o(e.target.value)}),i&&React.createElement("button",{type:"button",className:"ks-search-clear","aria-label":"Clear search",onClick:()=>{var e;o(""),n(ky("")),null==(e=r.current)||e.focus({preventScroll:!0})}},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"})))))}Ux.Parent=qh.div`
  /* The only bar that stays put while the panel scrolls */
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  gap: var(--ks-space-sm);
  background: var(--ks-base);
  padding: var(--ks-space-md);
  border-bottom: var(--ks-border);
  flex-shrink: 0;
  z-index: 10;
`,Ux.Wrapper=qh.div`
  position: relative;
  display: flex;
  flex: 1;
  min-width: 0;
`,Ux.ScrollWrapper=qh.div`
  display: flex;
  gap: var(--ks-space-sm);
  flex-wrap: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  width: 100%;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,Ux.Item=qh.a.withConfig({shouldForwardProp:e=>"active"!==e})`
  display: inline-flex;
  align-items: center;
  gap: var(--ks-space-sm);
  padding: var(--ks-space-sm) var(--ks-space-xl);
  font-size: var(--ks-font-size-m);
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  border-radius: var(--ks-radius-lg);
  transition: all 0.2s ease;

  color: ${({active:e})=>e?"var(--ks-text)":"var(--ks-text-muted)"};
  background: ${({active:e})=>e?"var(--ks-base-light)":"transparent"};
  border: 1px solid
    ${({active:e})=>e?"var(--ks-border-color)":"transparent"};

  &:hover {
    background: var(--ks-base-light);
    color: var(--ks-text);
  }

  /* Item count — a quiet suffix, not a badge */
  & > span {
    font-size: 10px;
    opacity: 0.7;
  }

  /* Marks a tab that has subcategories to drill into. */
  & > svg {
    flex-shrink: 0;
    opacity: ${({active:e})=>e?.8:.45};
  }

  &:hover > svg {
    opacity: 0.8;
  }

  /*
   * The step-up control: a 26px square, not a pill. The row stretches its
   * children by default, so it needs an explicit height or it ends up tall and
   * narrow, and it keeps a visible border where the category tabs have none.
   */
  &.ks-category--back {
    position: relative;
    align-self: center;
    box-sizing: border-box;
    flex: 0 0 auto;
    width: 26px;
    height: 26px;
    padding: 0;
    justify-content: center;
    border-radius: var(--ks-radius-md);
    border-color: var(--ks-border-color);
    background: transparent;
    color: var(--ks-text-muted);
    /* Leaves room for the ::after divider to sit in. */
    margin-inline-end: var(--ks-space-xl);
  }

  &.ks-category--back:hover {
    background: var(--ks-base-light);
    color: var(--ks-text);
  }

  /* Hairline separating the step-up control from the category filters. */
  &.ks-category--back::after {
    content: "";
    position: absolute;
    inset-block: 3px;
    right: calc((var(--ks-space-xl) + var(--ks-space-sm)) / -2);
    width: 1px;
    background: var(--ks-border-color);
  }

  &.ks-category--back > svg {
    display: block;
    opacity: 1;
  }
`,Ux.ItemLoading=qh.div`
  display: inline-block;
  flex-shrink: 0;
  width: 72px;
  height: 28px;
  border-radius: var(--ks-radius-lg);
  margin-right: var(--ks-space-sm);
  background: var(--ks-base-light);
`,Ux.CategoryAction=qh.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;

  &.left {
    left: 0;
  }

  &.right {
    right: 0;
  }
`;const Hx=qh.div`
  padding: var(--ks-space-md);
  border-bottom: var(--ks-border);
  flex-shrink: 0;
  background: var(--ks-base);

  & .ks-search-field {
    position: relative;
    display: flex;
    align-items: center;
  }

  & .ks-search-icon {
    position: absolute;
    left: 10px;
    display: flex;
    color: var(--ks-text);
    pointer-events: none;
    opacity: 0.6;
  }

  & .ks-search-input {
    width: 100%;
    box-sizing: border-box;
    padding: 6px 32px;
    font-size: var(--ks-font-size-m);
    line-height: 1.5;
    color: var(--ks-text);
    background: var(--ks-base);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
    transition: all 0.2s ease;

    &::placeholder {
      color: var(--ks-text-disabled);
    }

    &:focus {
      border-color: var(--ks-primary);
      outline: none;
    }
  }

  & .ks-search-clear {
    position: absolute;
    right: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    padding: 0;
    background: transparent;
    border: none;
    border-radius: var(--ks-radius-md);
    color: var(--ks-neutral-light);
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: var(--ks-base-light);
      color: var(--ks-neutral-ultra-light);
    }

    & svg {
      display: block;
    }
  }
`;function Kx(){return document.querySelector("#kitstarter-panel .ks-panel-content")}function qx(e,t){return function(){return e.apply(t,arguments)}}const{toString:Jx}=Object.prototype,{getPrototypeOf:Yx}=Object,{iterator:Xx,toStringTag:Qx}=Symbol,Zx=(e=>t=>{const n=Jx.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),eE=e=>(e=e.toLowerCase(),t=>Zx(t)===e),tE=e=>t=>typeof t===e,{isArray:nE}=Array,aE=tE("undefined");function rE(e){return null!==e&&!aE(e)&&null!==e.constructor&&!aE(e.constructor)&&sE(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const iE=eE("ArrayBuffer");const oE=tE("string"),sE=tE("function"),lE=tE("number"),cE=e=>null!==e&&"object"==typeof e,dE=e=>{if("object"!==Zx(e))return!1;const t=Yx(e);return!(null!==t&&t!==Object.prototype&&null!==Object.getPrototypeOf(t)||Qx in e||Xx in e)},uE=eE("Date"),pE=eE("File"),mE=eE("Blob"),hE=eE("FileList"),fE=eE("URLSearchParams"),[gE,vE,bE,yE]=["ReadableStream","Request","Response","Headers"].map(eE);function kE(e,t,{allOwnKeys:n=!1}={}){if(null==e)return;let a,r;if("object"!=typeof e&&(e=[e]),nE(e))for(a=0,r=e.length;a<r;a++)t.call(null,e[a],a,e);else{if(rE(e))return;const r=n?Object.getOwnPropertyNames(e):Object.keys(e),i=r.length;let o;for(a=0;a<i;a++)o=r[a],t.call(null,e[o],o,e)}}function wE(e,t){if(rE(e))return null;t=t.toLowerCase();const n=Object.keys(e);let a,r=n.length;for(;r-- >0;)if(a=n[r],t===a.toLowerCase())return a;return null}const xE="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:global,EE=e=>!aE(e)&&e!==xE;const _E=(e=>t=>e&&t instanceof e)("undefined"!=typeof Uint8Array&&Yx(Uint8Array)),RE=eE("HTMLFormElement"),SE=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),CE=eE("RegExp"),$E=(e,t)=>{const n=Object.getOwnPropertyDescriptors(e),a={};kE(n,(n,r)=>{let i;!1!==(i=t(n,r,e))&&(a[r]=i||n)}),Object.defineProperties(e,a)};const NE=eE("AsyncFunction"),TE=(ME="function"==typeof setImmediate,zE=sE(xE.postMessage),ME?setImmediate:zE?(LE=`axios@${Math.random()}`,AE=[],xE.addEventListener("message",({source:e,data:t})=>{e===xE&&t===LE&&AE.length&&AE.shift()()},!1),e=>{AE.push(e),xE.postMessage(LE,"*")}):e=>setTimeout(e));var ME,zE,LE,AE;const OE="undefined"!=typeof queueMicrotask?queueMicrotask.bind(xE):"undefined"!=typeof process&&process.nextTick||TE,PE={isArray:nE,isArrayBuffer:iE,isBuffer:rE,isFormData:e=>{let t;return e&&("function"==typeof FormData&&e instanceof FormData||sE(e.append)&&("formdata"===(t=Zx(e))||"object"===t&&sE(e.toString)&&"[object FormData]"===e.toString()))},isArrayBufferView:function(e){let t;return t="undefined"!=typeof ArrayBuffer&&ArrayBuffer.isView?ArrayBuffer.isView(e):e&&e.buffer&&iE(e.buffer),t},isString:oE,isNumber:lE,isBoolean:e=>!0===e||!1===e,isObject:cE,isPlainObject:dE,isEmptyObject:e=>{if(!cE(e)||rE(e))return!1;try{return 0===Object.keys(e).length&&Object.getPrototypeOf(e)===Object.prototype}catch(dP){return!1}},isReadableStream:gE,isRequest:vE,isResponse:bE,isHeaders:yE,isUndefined:aE,isDate:uE,isFile:pE,isBlob:mE,isRegExp:CE,isFunction:sE,isStream:e=>cE(e)&&sE(e.pipe),isURLSearchParams:fE,isTypedArray:_E,isFileList:hE,forEach:kE,merge:function e(){const{caseless:t,skipUndefined:n}=EE(this)&&this||{},a={},r=(r,i)=>{const o=t&&wE(a,i)||i;dE(a[o])&&dE(r)?a[o]=e(a[o],r):dE(r)?a[o]=e({},r):nE(r)?a[o]=r.slice():n&&aE(r)||(a[o]=r)};for(let i=0,o=arguments.length;i<o;i++)arguments[i]&&kE(arguments[i],r);return a},extend:(e,t,n,{allOwnKeys:a}={})=>(kE(t,(t,a)=>{n&&sE(t)?e[a]=qx(t,n):e[a]=t},{allOwnKeys:a}),e),trim:e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,""),stripBOM:e=>(65279===e.charCodeAt(0)&&(e=e.slice(1)),e),inherits:(e,t,n,a)=>{e.prototype=Object.create(t.prototype,a),e.prototype.constructor=e,Object.defineProperty(e,"super",{value:t.prototype}),n&&Object.assign(e.prototype,n)},toFlatObject:(e,t,n,a)=>{let r,i,o;const s={};if(t=t||{},null==e)return t;do{for(r=Object.getOwnPropertyNames(e),i=r.length;i-- >0;)o=r[i],a&&!a(o,e,t)||s[o]||(t[o]=e[o],s[o]=!0);e=!1!==n&&Yx(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},kindOf:Zx,kindOfTest:eE,endsWith:(e,t,n)=>{e=String(e),(void 0===n||n>e.length)&&(n=e.length),n-=t.length;const a=e.indexOf(t,n);return-1!==a&&a===n},toArray:e=>{if(!e)return null;if(nE(e))return e;let t=e.length;if(!lE(t))return null;const n=new Array(t);for(;t-- >0;)n[t]=e[t];return n},forEachEntry:(e,t)=>{const n=(e&&e[Xx]).call(e);let a;for(;(a=n.next())&&!a.done;){const n=a.value;t.call(e,n[0],n[1])}},matchAll:(e,t)=>{let n;const a=[];for(;null!==(n=e.exec(t));)a.push(n);return a},isHTMLForm:RE,hasOwnProperty:SE,hasOwnProp:SE,reduceDescriptors:$E,freezeMethods:e=>{$E(e,(t,n)=>{if(sE(e)&&-1!==["arguments","caller","callee"].indexOf(n))return!1;const a=e[n];sE(a)&&(t.enumerable=!1,"writable"in t?t.writable=!1:t.set||(t.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")}))})},toObjectSet:(e,t)=>{const n={},a=e=>{e.forEach(e=>{n[e]=!0})};return nE(e)?a(e):a(String(e).split(t)),n},toCamelCase:e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(e,t,n){return t.toUpperCase()+n}),noop:()=>{},toFiniteNumber:(e,t)=>null!=e&&Number.isFinite(e=+e)?e:t,findKey:wE,global:xE,isContextDefined:EE,isSpecCompliantForm:function(e){return!!(e&&sE(e.append)&&"FormData"===e[Qx]&&e[Xx])},toJSONObject:e=>{const t=new Array(10),n=(e,a)=>{if(cE(e)){if(t.indexOf(e)>=0)return;if(rE(e))return e;if(!("toJSON"in e)){t[a]=e;const r=nE(e)?[]:{};return kE(e,(e,t)=>{const i=n(e,a+1);!aE(i)&&(r[t]=i)}),t[a]=void 0,r}}return e};return n(e,0)},isAsyncFn:NE,isThenable:e=>e&&(cE(e)||sE(e))&&sE(e.then)&&sE(e.catch),setImmediate:TE,asap:OE,isIterable:e=>null!=e&&sE(e[Xx])};function jE(e,t,n,a,r){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=(new Error).stack,this.message=e,this.name="AxiosError",t&&(this.code=t),n&&(this.config=n),a&&(this.request=a),r&&(this.response=r,this.status=r.status?r.status:null)}PE.inherits(jE,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:PE.toJSONObject(this.config),code:this.code,status:this.status}}});const FE=jE.prototype,BE={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(e=>{BE[e]={value:e}}),Object.defineProperties(jE,BE),Object.defineProperty(FE,"isAxiosError",{value:!0}),jE.from=(e,t,n,a,r,i)=>{const o=Object.create(FE);PE.toFlatObject(e,o,function(e){return e!==Error.prototype},e=>"isAxiosError"!==e);const s=e&&e.message?e.message:"Error",l=null==t&&e?e.code:t;return jE.call(o,s,l,n,a,r),e&&null==o.cause&&Object.defineProperty(o,"cause",{value:e,configurable:!0}),o.name=e&&e.name||"Error",i&&Object.assign(o,i),o};function DE(e){return PE.isPlainObject(e)||PE.isArray(e)}function IE(e){return PE.endsWith(e,"[]")?e.slice(0,-2):e}function VE(e,t,n){return e?e.concat(t).map(function(e,t){return e=IE(e),!n&&t?"["+e+"]":e}).join(n?".":""):t}const WE=PE.toFlatObject(PE,{},null,function(e){return/^is[A-Z]/.test(e)});function UE(e,t,n){if(!PE.isObject(e))throw new TypeError("target must be an object");t=t||new FormData;const a=(n=PE.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,function(e,t){return!PE.isUndefined(t[e])})).metaTokens,r=n.visitor||c,i=n.dots,o=n.indexes,s=(n.Blob||"undefined"!=typeof Blob&&Blob)&&PE.isSpecCompliantForm(t);if(!PE.isFunction(r))throw new TypeError("visitor must be a function");function l(e){if(null===e)return"";if(PE.isDate(e))return e.toISOString();if(PE.isBoolean(e))return e.toString();if(!s&&PE.isBlob(e))throw new jE("Blob is not supported. Use a Buffer instead.");return PE.isArrayBuffer(e)||PE.isTypedArray(e)?s&&"function"==typeof Blob?new Blob([e]):Buffer.from(e):e}function c(e,n,r){let s=e;if(e&&!r&&"object"==typeof e)if(PE.endsWith(n,"{}"))n=a?n:n.slice(0,-2),e=JSON.stringify(e);else if(PE.isArray(e)&&function(e){return PE.isArray(e)&&!e.some(DE)}(e)||(PE.isFileList(e)||PE.endsWith(n,"[]"))&&(s=PE.toArray(e)))return n=IE(n),s.forEach(function(e,a){!PE.isUndefined(e)&&null!==e&&t.append(!0===o?VE([n],a,i):null===o?n:n+"[]",l(e))}),!1;return!!DE(e)||(t.append(VE(r,n,i),l(e)),!1)}const d=[],u=Object.assign(WE,{defaultVisitor:c,convertValue:l,isVisitable:DE});if(!PE.isObject(e))throw new TypeError("data must be an object");return function e(n,a){if(!PE.isUndefined(n)){if(-1!==d.indexOf(n))throw Error("Circular reference detected in "+a.join("."));d.push(n),PE.forEach(n,function(n,i){!0===(!(PE.isUndefined(n)||null===n)&&r.call(t,n,PE.isString(i)?i.trim():i,a,u))&&e(n,a?a.concat(i):[i])}),d.pop()}}(e),t}function GE(e){const t={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g,function(e){return t[e]})}function HE(e,t){this._pairs=[],e&&UE(e,this,t)}const KE=HE.prototype;function qE(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function JE(e,t,n){if(!t)return e;const a=n&&n.encode||qE;PE.isFunction(n)&&(n={serialize:n});const r=n&&n.serialize;let i;if(i=r?r(t,n):PE.isURLSearchParams(t)?t.toString():new HE(t,n).toString(a),i){const t=e.indexOf("#");-1!==t&&(e=e.slice(0,t)),e+=(-1===e.indexOf("?")?"?":"&")+i}return e}KE.append=function(e,t){this._pairs.push([e,t])},KE.toString=function(e){const t=e?function(t){return e.call(this,t,GE)}:GE;return this._pairs.map(function(e){return t(e[0])+"="+t(e[1])},"").join("&")};class YE{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:!!n&&n.synchronous,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){PE.forEach(this.handlers,function(t){null!==t&&e(t)})}}const XE={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},QE={isBrowser:!0,classes:{URLSearchParams:"undefined"!=typeof URLSearchParams?URLSearchParams:HE,FormData:"undefined"!=typeof FormData?FormData:null,Blob:"undefined"!=typeof Blob?Blob:null},protocols:["http","https","file","blob","url","data"]},ZE="undefined"!=typeof window&&"undefined"!=typeof document,e_="object"==typeof navigator&&navigator||void 0,t_=ZE&&(!e_||["ReactNative","NativeScript","NS"].indexOf(e_.product)<0),n_="undefined"!=typeof WorkerGlobalScope&&self instanceof WorkerGlobalScope&&"function"==typeof self.importScripts,a_=ZE&&window.location.href||"http://localhost",r_={...Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:ZE,hasStandardBrowserEnv:t_,hasStandardBrowserWebWorkerEnv:n_,navigator:e_,origin:a_},Symbol.toStringTag,{value:"Module"})),...QE};function i_(e){function t(e,n,a,r){let i=e[r++];if("__proto__"===i)return!0;const o=Number.isFinite(+i),s=r>=e.length;if(i=!i&&PE.isArray(a)?a.length:i,s)return PE.hasOwnProp(a,i)?a[i]=[a[i],n]:a[i]=n,!o;a[i]&&PE.isObject(a[i])||(a[i]=[]);return t(e,n,a[i],r)&&PE.isArray(a[i])&&(a[i]=function(e){const t={},n=Object.keys(e);let a;const r=n.length;let i;for(a=0;a<r;a++)i=n[a],t[i]=e[i];return t}(a[i])),!o}if(PE.isFormData(e)&&PE.isFunction(e.entries)){const n={};return PE.forEachEntry(e,(e,a)=>{t(function(e){return PE.matchAll(/\w+|\[(\w*)]/g,e).map(e=>"[]"===e[0]?"":e[1]||e[0])}(e),a,n,0)}),n}return null}const o_={transitional:XE,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",a=n.indexOf("application/json")>-1,r=PE.isObject(e);r&&PE.isHTMLForm(e)&&(e=new FormData(e));if(PE.isFormData(e))return a?JSON.stringify(i_(e)):e;if(PE.isArrayBuffer(e)||PE.isBuffer(e)||PE.isStream(e)||PE.isFile(e)||PE.isBlob(e)||PE.isReadableStream(e))return e;if(PE.isArrayBufferView(e))return e.buffer;if(PE.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let i;if(r){if(n.indexOf("application/x-www-form-urlencoded")>-1)return function(e,t){return UE(e,new r_.classes.URLSearchParams,{visitor:function(e,t,n,a){return r_.isNode&&PE.isBuffer(e)?(this.append(t,e.toString("base64")),!1):a.defaultVisitor.apply(this,arguments)},...t})}(e,this.formSerializer).toString();if((i=PE.isFileList(e))||n.indexOf("multipart/form-data")>-1){const t=this.env&&this.env.FormData;return UE(i?{"files[]":e}:e,t&&new t,this.formSerializer)}}return r||a?(t.setContentType("application/json",!1),function(e,t,n){if(PE.isString(e))try{return(t||JSON.parse)(e),PE.trim(e)}catch(dP){if("SyntaxError"!==dP.name)throw dP}return(n||JSON.stringify)(e)}(e)):e}],transformResponse:[function(e){const t=this.transitional||o_.transitional,n=t&&t.forcedJSONParsing,a="json"===this.responseType;if(PE.isResponse(e)||PE.isReadableStream(e))return e;if(e&&PE.isString(e)&&(n&&!this.responseType||a)){const n=!(t&&t.silentJSONParsing)&&a;try{return JSON.parse(e,this.parseReviver)}catch(dP){if(n){if("SyntaxError"===dP.name)throw jE.from(dP,jE.ERR_BAD_RESPONSE,this,null,this.response);throw dP}}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:r_.classes.FormData,Blob:r_.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};PE.forEach(["delete","get","head","post","put","patch"],e=>{o_.headers[e]={}});const s_=PE.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),l_=Symbol("internals");function c_(e){return e&&String(e).trim().toLowerCase()}function d_(e){return!1===e||null==e?e:PE.isArray(e)?e.map(d_):String(e)}function u_(e,t,n,a,r){return PE.isFunction(a)?a.call(this,t,n):(r&&(t=n),PE.isString(t)?PE.isString(a)?-1!==t.indexOf(a):PE.isRegExp(a)?a.test(t):void 0:void 0)}let p_=class{constructor(e){e&&this.set(e)}set(e,t,n){const a=this;function r(e,t,n){const r=c_(t);if(!r)throw new Error("header name must be a non-empty string");const i=PE.findKey(a,r);(!i||void 0===a[i]||!0===n||void 0===n&&!1!==a[i])&&(a[i||t]=d_(e))}const i=(e,t)=>PE.forEach(e,(e,n)=>r(e,n,t));if(PE.isPlainObject(e)||e instanceof this.constructor)i(e,t);else if(PE.isString(e)&&(e=e.trim())&&!/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()))i((e=>{const t={};let n,a,r;return e&&e.split("\n").forEach(function(e){r=e.indexOf(":"),n=e.substring(0,r).trim().toLowerCase(),a=e.substring(r+1).trim(),!n||t[n]&&s_[n]||("set-cookie"===n?t[n]?t[n].push(a):t[n]=[a]:t[n]=t[n]?t[n]+", "+a:a)}),t})(e),t);else if(PE.isObject(e)&&PE.isIterable(e)){let n,a,r={};for(const t of e){if(!PE.isArray(t))throw TypeError("Object iterator must return a key-value pair");r[a=t[0]]=(n=r[a])?PE.isArray(n)?[...n,t[1]]:[n,t[1]]:t[1]}i(r,t)}else null!=e&&r(t,e,n);return this}get(e,t){if(e=c_(e)){const n=PE.findKey(this,e);if(n){const e=this[n];if(!t)return e;if(!0===t)return function(e){const t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let a;for(;a=n.exec(e);)t[a[1]]=a[2];return t}(e);if(PE.isFunction(t))return t.call(this,e,n);if(PE.isRegExp(t))return t.exec(e);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=c_(e)){const n=PE.findKey(this,e);return!(!n||void 0===this[n]||t&&!u_(0,this[n],n,t))}return!1}delete(e,t){const n=this;let a=!1;function r(e){if(e=c_(e)){const r=PE.findKey(n,e);!r||t&&!u_(0,n[r],r,t)||(delete n[r],a=!0)}}return PE.isArray(e)?e.forEach(r):r(e),a}clear(e){const t=Object.keys(this);let n=t.length,a=!1;for(;n--;){const r=t[n];e&&!u_(0,this[r],r,e,!0)||(delete this[r],a=!0)}return a}normalize(e){const t=this,n={};return PE.forEach(this,(a,r)=>{const i=PE.findKey(n,r);if(i)return t[i]=d_(a),void delete t[r];const o=e?function(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}(r):String(r).trim();o!==r&&delete t[r],t[o]=d_(a),n[o]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return PE.forEach(this,(n,a)=>{null!=n&&!1!==n&&(t[a]=e&&PE.isArray(n)?n.join(", "):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join("\n")}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const n=new this(e);return t.forEach(e=>n.set(e)),n}static accessor(e){const t=(this[l_]=this[l_]={accessors:{}}).accessors,n=this.prototype;function a(e){const a=c_(e);t[a]||(!function(e,t){const n=PE.toCamelCase(" "+t);["get","set","has"].forEach(a=>{Object.defineProperty(e,a+n,{value:function(e,n,r){return this[a].call(this,t,e,n,r)},configurable:!0})})}(n,e),t[a]=!0)}return PE.isArray(e)?e.forEach(a):a(e),this}};function m_(e,t){const n=this||o_,a=t||n,r=p_.from(a.headers);let i=a.data;return PE.forEach(e,function(e){i=e.call(n,i,r.normalize(),t?t.status:void 0)}),r.normalize(),i}function h_(e){return!(!e||!e.__CANCEL__)}function f_(e,t,n){jE.call(this,null==e?"canceled":e,jE.ERR_CANCELED,t,n),this.name="CanceledError"}function g_(e,t,n){const a=n.config.validateStatus;n.status&&a&&!a(n.status)?t(new jE("Request failed with status code "+n.status,[jE.ERR_BAD_REQUEST,jE.ERR_BAD_RESPONSE][Math.floor(n.status/100)-4],n.config,n.request,n)):e(n)}p_.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]),PE.reduceDescriptors(p_.prototype,({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(e){this[n]=e}}}),PE.freezeMethods(p_),PE.inherits(f_,jE,{__CANCEL__:!0});const v_=(e,t,n=3)=>{let a=0;const r=function(e,t){e=e||10;const n=new Array(e),a=new Array(e);let r,i=0,o=0;return t=void 0!==t?t:1e3,function(s){const l=Date.now(),c=a[o];r||(r=l),n[i]=s,a[i]=l;let d=o,u=0;for(;d!==i;)u+=n[d++],d%=e;if(i=(i+1)%e,i===o&&(o=(o+1)%e),l-r<t)return;const p=c&&l-c;return p?Math.round(1e3*u/p):void 0}}(50,250);return function(e,t){let n,a,r=0,i=1e3/t;const o=(t,i=Date.now())=>{r=i,n=null,a&&(clearTimeout(a),a=null),e(...t)};return[(...e)=>{const t=Date.now(),s=t-r;s>=i?o(e,t):(n=e,a||(a=setTimeout(()=>{a=null,o(n)},i-s)))},()=>n&&o(n)]}(n=>{const i=n.loaded,o=n.lengthComputable?n.total:void 0,s=i-a,l=r(s);a=i;e({loaded:i,total:o,progress:o?i/o:void 0,bytes:s,rate:l||void 0,estimated:l&&o&&i<=o?(o-i)/l:void 0,event:n,lengthComputable:null!=o,[t?"download":"upload"]:!0})},n)},b_=(e,t)=>{const n=null!=e;return[a=>t[0]({lengthComputable:n,total:e,loaded:a}),t[1]]},y_=e=>(...t)=>PE.asap(()=>e(...t)),k_=r_.hasStandardBrowserEnv?((e,t)=>n=>(n=new URL(n,r_.origin),e.protocol===n.protocol&&e.host===n.host&&(t||e.port===n.port)))(new URL(r_.origin),r_.navigator&&/(msie|trident)/i.test(r_.navigator.userAgent)):()=>!0,w_=r_.hasStandardBrowserEnv?{write(e,t,n,a,r,i,o){if("undefined"==typeof document)return;const s=[`${e}=${encodeURIComponent(t)}`];PE.isNumber(n)&&s.push(`expires=${new Date(n).toUTCString()}`),PE.isString(a)&&s.push(`path=${a}`),PE.isString(r)&&s.push(`domain=${r}`),!0===i&&s.push("secure"),PE.isString(o)&&s.push(`SameSite=${o}`),document.cookie=s.join("; ")},read(e){if("undefined"==typeof document)return null;const t=document.cookie.match(new RegExp("(?:^|; )"+e+"=([^;]*)"));return t?decodeURIComponent(t[1]):null},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read:()=>null,remove(){}};function x_(e,t,n){let a=!/^([a-z][a-z\d+\-.]*:)?\/\//i.test(t);return e&&(a||0==n)?function(e,t){return t?e.replace(/\/?\/$/,"")+"/"+t.replace(/^\/+/,""):e}(e,t):t}const E_=e=>e instanceof p_?{...e}:e;function __(e,t){t=t||{};const n={};function a(e,t,n,a){return PE.isPlainObject(e)&&PE.isPlainObject(t)?PE.merge.call({caseless:a},e,t):PE.isPlainObject(t)?PE.merge({},t):PE.isArray(t)?t.slice():t}function r(e,t,n,r){return PE.isUndefined(t)?PE.isUndefined(e)?void 0:a(void 0,e,0,r):a(e,t,0,r)}function i(e,t){if(!PE.isUndefined(t))return a(void 0,t)}function o(e,t){return PE.isUndefined(t)?PE.isUndefined(e)?void 0:a(void 0,e):a(void 0,t)}function s(n,r,i){return i in t?a(n,r):i in e?a(void 0,n):void 0}const l={url:i,method:i,data:i,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,responseEncoding:o,validateStatus:s,headers:(e,t,n)=>r(E_(e),E_(t),0,!0)};return PE.forEach(Object.keys({...e,...t}),function(a){const i=l[a]||r,o=i(e[a],t[a],a);PE.isUndefined(o)&&i!==s||(n[a]=o)}),n}const R_=e=>{const t=__({},e);let{data:n,withXSRFToken:a,xsrfHeaderName:r,xsrfCookieName:i,headers:o,auth:s}=t;if(t.headers=o=p_.from(o),t.url=JE(x_(t.baseURL,t.url,t.allowAbsoluteUrls),e.params,e.paramsSerializer),s&&o.set("Authorization","Basic "+btoa((s.username||"")+":"+(s.password?unescape(encodeURIComponent(s.password)):""))),PE.isFormData(n))if(r_.hasStandardBrowserEnv||r_.hasStandardBrowserWebWorkerEnv)o.setContentType(void 0);else if(PE.isFunction(n.getHeaders)){const e=n.getHeaders(),t=["content-type","content-length"];Object.entries(e).forEach(([e,n])=>{t.includes(e.toLowerCase())&&o.set(e,n)})}if(r_.hasStandardBrowserEnv&&(a&&PE.isFunction(a)&&(a=a(t)),a||!1!==a&&k_(t.url))){const e=r&&i&&w_.read(i);e&&o.set(r,e)}return t},S_="undefined"!=typeof XMLHttpRequest&&function(e){return new Promise(function(t,n){const a=R_(e);let r=a.data;const i=p_.from(a.headers).normalize();let o,s,l,c,d,{responseType:u,onUploadProgress:p,onDownloadProgress:m}=a;function h(){c&&c(),d&&d(),a.cancelToken&&a.cancelToken.unsubscribe(o),a.signal&&a.signal.removeEventListener("abort",o)}let f=new XMLHttpRequest;function g(){if(!f)return;const a=p_.from("getAllResponseHeaders"in f&&f.getAllResponseHeaders());g_(function(e){t(e),h()},function(e){n(e),h()},{data:u&&"text"!==u&&"json"!==u?f.response:f.responseText,status:f.status,statusText:f.statusText,headers:a,config:e,request:f}),f=null}f.open(a.method.toUpperCase(),a.url,!0),f.timeout=a.timeout,"onloadend"in f?f.onloadend=g:f.onreadystatechange=function(){f&&4===f.readyState&&(0!==f.status||f.responseURL&&0===f.responseURL.indexOf("file:"))&&setTimeout(g)},f.onabort=function(){f&&(n(new jE("Request aborted",jE.ECONNABORTED,e,f)),f=null)},f.onerror=function(t){const a=new jE(t&&t.message?t.message:"Network Error",jE.ERR_NETWORK,e,f);a.event=t||null,n(a),f=null},f.ontimeout=function(){let t=a.timeout?"timeout of "+a.timeout+"ms exceeded":"timeout exceeded";const r=a.transitional||XE;a.timeoutErrorMessage&&(t=a.timeoutErrorMessage),n(new jE(t,r.clarifyTimeoutError?jE.ETIMEDOUT:jE.ECONNABORTED,e,f)),f=null},void 0===r&&i.setContentType(null),"setRequestHeader"in f&&PE.forEach(i.toJSON(),function(e,t){f.setRequestHeader(t,e)}),PE.isUndefined(a.withCredentials)||(f.withCredentials=!!a.withCredentials),u&&"json"!==u&&(f.responseType=a.responseType),m&&([l,d]=v_(m,!0),f.addEventListener("progress",l)),p&&f.upload&&([s,c]=v_(p),f.upload.addEventListener("progress",s),f.upload.addEventListener("loadend",c)),(a.cancelToken||a.signal)&&(o=t=>{f&&(n(!t||t.type?new f_(null,e,f):t),f.abort(),f=null)},a.cancelToken&&a.cancelToken.subscribe(o),a.signal&&(a.signal.aborted?o():a.signal.addEventListener("abort",o)));const v=function(e){const t=/^([-+\w]{1,25})(:?\/\/|:)/.exec(e);return t&&t[1]||""}(a.url);v&&-1===r_.protocols.indexOf(v)?n(new jE("Unsupported protocol "+v+":",jE.ERR_BAD_REQUEST,e)):f.send(r||null)})},C_=(e,t)=>{const{length:n}=e=e?e.filter(Boolean):[];if(t||n){let n,a=new AbortController;const r=function(e){if(!n){n=!0,o();const t=e instanceof Error?e:this.reason;a.abort(t instanceof jE?t:new f_(t instanceof Error?t.message:t))}};let i=t&&setTimeout(()=>{i=null,r(new jE(`timeout ${t} of ms exceeded`,jE.ETIMEDOUT))},t);const o=()=>{e&&(i&&clearTimeout(i),i=null,e.forEach(e=>{e.unsubscribe?e.unsubscribe(r):e.removeEventListener("abort",r)}),e=null)};e.forEach(e=>e.addEventListener("abort",r));const{signal:s}=a;return s.unsubscribe=()=>PE.asap(o),s}},$_=function*(e,t){let n=e.byteLength;if(n<t)return void(yield e);let a,r=0;for(;r<n;)a=r+t,yield e.slice(r,a),r=a},N_=async function*(e){if(e[Symbol.asyncIterator])return void(yield*e);const t=e.getReader();try{for(;;){const{done:e,value:n}=await t.read();if(e)break;yield n}}finally{await t.cancel()}},T_=(e,t,n,a)=>{const r=async function*(e,t){for await(const n of N_(e))yield*$_(n,t)}(e,t);let i,o=0,s=e=>{i||(i=!0,a&&a(e))};return new ReadableStream({async pull(e){try{const{done:t,value:a}=await r.next();if(t)return s(),void e.close();let i=a.byteLength;if(n){let e=o+=i;n(e)}e.enqueue(new Uint8Array(a))}catch(t){throw s(t),t}},cancel:e=>(s(e),r.return())},{highWaterMark:2})},{isFunction:M_}=PE,z_=(({Request:e,Response:t})=>({Request:e,Response:t}))(PE.global),{ReadableStream:L_,TextEncoder:A_}=PE.global,O_=(e,...t)=>{try{return!!e(...t)}catch(dP){return!1}},P_=e=>{e=PE.merge.call({skipUndefined:!0},z_,e);const{fetch:t,Request:n,Response:a}=e,r=t?M_(t):"function"==typeof fetch,i=M_(n),o=M_(a);if(!r)return!1;const s=r&&M_(L_),l=r&&("function"==typeof A_?(e=>t=>e.encode(t))(new A_):async e=>new Uint8Array(await new n(e).arrayBuffer())),c=i&&s&&O_(()=>{let e=!1;const t=new n(r_.origin,{body:new L_,method:"POST",get duplex(){return e=!0,"half"}}).headers.has("Content-Type");return e&&!t}),d=o&&s&&O_(()=>PE.isReadableStream(new a("").body)),u={stream:d&&(e=>e.body)};r&&["text","arrayBuffer","blob","formData","stream"].forEach(e=>{!u[e]&&(u[e]=(t,n)=>{let a=t&&t[e];if(a)return a.call(t);throw new jE(`Response type '${e}' is not supported`,jE.ERR_NOT_SUPPORT,n)})});const p=async(e,t)=>{const a=PE.toFiniteNumber(e.getContentLength());return null==a?(async e=>{if(null==e)return 0;if(PE.isBlob(e))return e.size;if(PE.isSpecCompliantForm(e)){const t=new n(r_.origin,{method:"POST",body:e});return(await t.arrayBuffer()).byteLength}return PE.isArrayBufferView(e)||PE.isArrayBuffer(e)?e.byteLength:(PE.isURLSearchParams(e)&&(e+=""),PE.isString(e)?(await l(e)).byteLength:void 0)})(t):a};return async e=>{let{url:r,method:o,data:s,signal:l,cancelToken:m,timeout:h,onDownloadProgress:f,onUploadProgress:g,responseType:v,headers:b,withCredentials:y="same-origin",fetchOptions:k}=R_(e),w=t||fetch;v=v?(v+"").toLowerCase():"text";let x=C_([l,m&&m.toAbortSignal()],h),E=null;const R=x&&x.unsubscribe&&(()=>{x.unsubscribe()});let S;try{if(g&&c&&"get"!==o&&"head"!==o&&0!==(S=await p(b,s))){let e,t=new n(r,{method:"POST",body:s,duplex:"half"});if(PE.isFormData(s)&&(e=t.headers.get("content-type"))&&b.setContentType(e),t.body){const[e,n]=b_(S,v_(y_(g)));s=T_(t.body,65536,e,n)}}PE.isString(y)||(y=y?"include":"omit");const t=i&&"credentials"in n.prototype,l={...k,signal:x,method:o.toUpperCase(),headers:b.normalize().toJSON(),body:s,duplex:"half",credentials:t?y:void 0};E=i&&new n(r,l);let m=await(i?w(E,k):w(r,l));const h=d&&("stream"===v||"response"===v);if(d&&(f||h&&R)){const e={};["status","statusText","headers"].forEach(t=>{e[t]=m[t]});const t=PE.toFiniteNumber(m.headers.get("content-length")),[n,r]=f&&b_(t,v_(y_(f),!0))||[];m=new a(T_(m.body,65536,n,()=>{r&&r(),R&&R()}),e)}v=v||"text";let C=await u[PE.findKey(u,v)||"text"](m,e);return!h&&R&&R(),await new Promise((t,n)=>{g_(t,n,{data:C,headers:p_.from(m.headers),status:m.status,statusText:m.statusText,config:e,request:E})})}catch(C){if(R&&R(),C&&"TypeError"===C.name&&/Load failed|fetch/i.test(C.message))throw Object.assign(new jE("Network Error",jE.ERR_NETWORK,e,E),{cause:C.cause||C});throw jE.from(C,C&&C.code,e,E)}}},j_=new Map,F_=e=>{let t=e&&e.env||{};const{fetch:n,Request:a,Response:r}=t,i=[a,r,n];let o,s,l=i.length,c=j_;for(;l--;)o=i[l],s=c.get(o),void 0===s&&c.set(o,s=l?new Map:P_(t)),c=s;return s};F_();const B_={http:null,xhr:S_,fetch:{get:F_}};PE.forEach(B_,(e,t)=>{if(e){try{Object.defineProperty(e,"name",{value:t})}catch(dP){}Object.defineProperty(e,"adapterName",{value:t})}});const D_=e=>`- ${e}`,I_=e=>PE.isFunction(e)||null===e||!1===e;const V_={getAdapter:function(e,t){e=PE.isArray(e)?e:[e];const{length:n}=e;let a,r;const i={};for(let o=0;o<n;o++){let n;if(a=e[o],r=a,!I_(a)&&(r=B_[(n=String(a)).toLowerCase()],void 0===r))throw new jE(`Unknown adapter '${n}'`);if(r&&(PE.isFunction(r)||(r=r.get(t))))break;i[n||"#"+o]=r}if(!r){const e=Object.entries(i).map(([e,t])=>`adapter ${e} `+(!1===t?"is not supported by the environment":"is not available in the build"));throw new jE("There is no suitable adapter to dispatch the request "+(n?e.length>1?"since :\n"+e.map(D_).join("\n"):" "+D_(e[0]):"as no adapter specified"),"ERR_NOT_SUPPORT")}return r},adapters:B_};function W_(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new f_(null,e)}function U_(e){W_(e),e.headers=p_.from(e.headers),e.data=m_.call(e,e.transformRequest),-1!==["post","put","patch"].indexOf(e.method)&&e.headers.setContentType("application/x-www-form-urlencoded",!1);return V_.getAdapter(e.adapter||o_.adapter,e)(e).then(function(t){return W_(e),t.data=m_.call(e,e.transformResponse,t),t.headers=p_.from(t.headers),t},function(t){return h_(t)||(W_(e),t&&t.response&&(t.response.data=m_.call(e,e.transformResponse,t.response),t.response.headers=p_.from(t.response.headers))),Promise.reject(t)})}const G_="1.13.2",H_={};["object","boolean","number","function","string","symbol"].forEach((e,t)=>{H_[e]=function(n){return typeof n===e||"a"+(t<1?"n ":" ")+e}});const K_={};H_.transitional=function(e,t,n){function a(e,t){return"[Axios v"+G_+"] Transitional option '"+e+"'"+t+(n?". "+n:"")}return(n,r,i)=>{if(!1===e)throw new jE(a(r," has been removed"+(t?" in "+t:"")),jE.ERR_DEPRECATED);return t&&!K_[r]&&(K_[r]=!0,console.warn(a(r," has been deprecated since v"+t+" and will be removed in the near future"))),!e||e(n,r,i)}},H_.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};const q_={assertOptions:function(e,t,n){if("object"!=typeof e)throw new jE("options must be an object",jE.ERR_BAD_OPTION_VALUE);const a=Object.keys(e);let r=a.length;for(;r-- >0;){const i=a[r],o=t[i];if(o){const t=e[i],n=void 0===t||o(t,i,e);if(!0!==n)throw new jE("option "+i+" must be "+n,jE.ERR_BAD_OPTION_VALUE);continue}if(!0!==n)throw new jE("Unknown option "+i,jE.ERR_BAD_OPTION)}},validators:H_},J_=q_.validators;let Y_=class{constructor(e){this.defaults=e||{},this.interceptors={request:new YE,response:new YE}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error){let e={};Error.captureStackTrace?Error.captureStackTrace(e):e=new Error;const t=e.stack?e.stack.replace(/^.+\n/,""):"";try{n.stack?t&&!String(n.stack).endsWith(t.replace(/^.+\n.+\n/,""))&&(n.stack+="\n"+t):n.stack=t}catch(dP){}}throw n}}_request(e,t){"string"==typeof e?(t=t||{}).url=e:t=e||{},t=__(this.defaults,t);const{transitional:n,paramsSerializer:a,headers:r}=t;void 0!==n&&q_.assertOptions(n,{silentJSONParsing:J_.transitional(J_.boolean),forcedJSONParsing:J_.transitional(J_.boolean),clarifyTimeoutError:J_.transitional(J_.boolean)},!1),null!=a&&(PE.isFunction(a)?t.paramsSerializer={serialize:a}:q_.assertOptions(a,{encode:J_.function,serialize:J_.function},!0)),void 0!==t.allowAbsoluteUrls||(void 0!==this.defaults.allowAbsoluteUrls?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),q_.assertOptions(t,{baseUrl:J_.spelling("baseURL"),withXsrfToken:J_.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let i=r&&PE.merge(r.common,r[t.method]);r&&PE.forEach(["delete","get","head","post","put","patch","common"],e=>{delete r[e]}),t.headers=p_.concat(i,r);const o=[];let s=!0;this.interceptors.request.forEach(function(e){"function"==typeof e.runWhen&&!1===e.runWhen(t)||(s=s&&e.synchronous,o.unshift(e.fulfilled,e.rejected))});const l=[];let c;this.interceptors.response.forEach(function(e){l.push(e.fulfilled,e.rejected)});let d,u=0;if(!s){const e=[U_.bind(this),void 0];for(e.unshift(...o),e.push(...l),d=e.length,c=Promise.resolve(t);u<d;)c=c.then(e[u++],e[u++]);return c}d=o.length;let p=t;for(;u<d;){const e=o[u++],t=o[u++];try{p=e(p)}catch(m){t.call(this,m);break}}try{c=U_.call(this,p)}catch(m){return Promise.reject(m)}for(u=0,d=l.length;u<d;)c=c.then(l[u++],l[u++]);return c}getUri(e){return JE(x_((e=__(this.defaults,e)).baseURL,e.url,e.allowAbsoluteUrls),e.params,e.paramsSerializer)}};PE.forEach(["delete","get","head","options"],function(e){Y_.prototype[e]=function(t,n){return this.request(__(n||{},{method:e,url:t,data:(n||{}).data}))}}),PE.forEach(["post","put","patch"],function(e){function t(t){return function(n,a,r){return this.request(__(r||{},{method:e,headers:t?{"Content-Type":"multipart/form-data"}:{},url:n,data:a}))}}Y_.prototype[e]=t(),Y_.prototype[e+"Form"]=t(!0)});const X_={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(X_).forEach(([e,t])=>{X_[t]=e});const Q_=function e(t){const n=new Y_(t),a=qx(Y_.prototype.request,n);return PE.extend(a,Y_.prototype,n,{allOwnKeys:!0}),PE.extend(a,n,null,{allOwnKeys:!0}),a.create=function(n){return e(__(t,n))},a}(o_);Q_.Axios=Y_,Q_.CanceledError=f_,Q_.CancelToken=class e{constructor(e){if("function"!=typeof e)throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(e){t=e});const n=this;this.promise.then(e=>{if(!n._listeners)return;let t=n._listeners.length;for(;t-- >0;)n._listeners[t](e);n._listeners=null}),this.promise.then=e=>{let t;const a=new Promise(e=>{n.subscribe(e),t=e}).then(e);return a.cancel=function(){n.unsubscribe(t)},a},e(function(e,a,r){n.reason||(n.reason=new f_(e,a,r),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){this.reason?e(this.reason):this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);-1!==t&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=t=>{e.abort(t)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let t;return{token:new e(function(e){t=e}),cancel:t}}},Q_.isCancel=h_,Q_.VERSION=G_,Q_.toFormData=UE,Q_.AxiosError=jE,Q_.Cancel=Q_.CanceledError,Q_.all=function(e){return Promise.all(e)},Q_.spread=function(e){return function(t){return e.apply(null,t)}},Q_.isAxiosError=function(e){return PE.isObject(e)&&!0===e.isAxiosError},Q_.mergeConfig=__,Q_.AxiosHeaders=p_,Q_.formToJSON=e=>i_(PE.isHTMLForm(e)?new FormData(e):e),Q_.getAdapter=V_.getAdapter,Q_.HttpStatusCode=X_,Q_.default=Q_;const{Axios:Z_,AxiosError:eR,CanceledError:tR,isCancel:nR,CancelToken:aR,VERSION:rR,all:iR,Cancel:oR,isAxiosError:sR,spread:lR,toFormData:cR,AxiosHeaders:dR,HttpStatusCode:uR,formToJSON:pR,getAdapter:mR,mergeConfig:hR}=Q_;function fR(){var e,t;const n=My.getState().library.version,a=null==(e=window.kitstarter)?void 0:e.apiUrls;return(null==a?void 0:a[n])??(null==(t=window.kitstarter)?void 0:t.apiUrl)??"https://elementor.kitstarter.io/wp-json/kitstarter/v2"}const gR=Q_.create({headers:{"Content-Type":"application/json"}});gR.interceptors.request.use(e=>(e.baseURL=fR(),e));const vR={textAlignment:/^text-align-(left|center)$/,mediaPosition:/^image-video/,columns:/^\d+\+?-columns?$/},bR=/^text-align-/;function yR(e){const t=(e.slug??"").toLowerCase();for(const n of Object.keys(vR))if(vR[n].test(t))return n;return bR.test(t)?"hidden":null}const kR=e=>e.name.replace(/&amp;/g,"&"),wR={textAlignment:["Left","Center"],mediaPosition:["Top","Bottom","Left","Right","Center"],columns:["1","2","3","4","5+"]};function xR(e){const{version:t}=_x(),{isLoading:n,data:a}=_d({queryKey:["tags",e.id,t],queryFn:()=>gR.get(`${e.id}/tags`).then(e=>{var t;return(null==(t=null==e?void 0:e.data)?void 0:t.data)??[]})}),r=a??[],i=e=>r.filter(t=>yR(t)===e).map(e=>({...e,label:kR(e)})).sort((t,n)=>{const a=wR[e],r=a.indexOf(t.label),i=a.indexOf(n.label);return(r<0?99:r)-(i<0?99:i)||t.label.localeCompare(n.label)});return{isLoading:n,loaded:!n&&!!a,data:r,filterData:{textAlignment:i("textAlignment"),mediaPosition:i("mediaPosition"),columns:i("columns"),elements:r.filter(e=>null===yR(e)).map(e=>({...e,label:kR(e)})).sort((e,t)=>e.label.localeCompare(t.label))}}}function ER(e){let t=!!window.kitstarter.license_data&&!Array.isArray(window.kitstarter.license_data);return!!(e&&"free"===e.template_type||t)}const _R={templateType:"all",saved:!1,animated:!1,interactive:!1,bentoGrid:!1,tags:[]};function RR({entity:n}){const[a,r]=t.useState(!1),i=mc(),o=gc(e=>e.search.filters),{filterData:s,loaded:l}=xR(n),c=Jw(),[d,u]=t.useState(!1),p=e=>i(wy({...o,...e})),m=o.tags.length+(o.saved?1:0)+(o.animated?1:0)+(o.interactive?1:0)+(o.bentoGrid?1:0)+("free"===o.templateType?1:0);t.useEffect(()=>{const e=Kx();if(!e)return;const t=()=>{if(m>0)return void u(!1);const{scrollTop:t,scrollHeight:n,clientHeight:a}=e;u(n-t-a<80)};return t(),e.addEventListener("scroll",t,{passive:!0}),window.addEventListener("resize",t),()=>{e.removeEventListener("scroll",t),window.removeEventListener("resize",t)}},[m]);const h=[{label:"Text align",items:s.textAlignment},{label:"Media position",items:s.mediaPosition},{label:"Columns",items:s.columns}].filter(e=>!l||e.items.length>0),f=s.elements,g=[{label:"Saved",checked:o.saved,onChange:e=>p({saved:e})},{label:"Bento",checked:o.bentoGrid,onChange:e=>p({bentoGrid:e})},{label:"Animated",checked:o.animated,onChange:e=>p({animated:e})},{label:"Interactive",checked:o.interactive,onChange:e=>p({interactive:e})},...!window.kitstarter.license_data||Array.isArray(window.kitstarter.license_data)?[{label:"Free",checked:"free"===o.templateType,onChange:()=>p({templateType:"free"===o.templateType?"all":"free"})}]:[]],v=(e,t)=>0===e.length?React.createElement("div",{className:"ks-filter-empty"},t):React.createElement("div",{className:"ks-filter-buttons"},e.map(e=>{const t=String(e.term_id),n=o.tags.includes(t);return React.createElement(Ew,{type:"button",key:t,$active:n,$block:!0,"aria-pressed":n,onClick:()=>(e=>p({tags:o.tags.includes(e)?o.tags.filter(t=>t!==e):[...o.tags,e]}))(t)},React.createElement("span",null,e.label??e.name))}));return React.createElement(React.Fragment,null,c&&e.createPortal(React.createElement(CR,{type:"button",className:d?"is-hidden":"","aria-label":"Filters","aria-expanded":a,title:"Filters",onClick:()=>r(!0)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 5H2"}),React.createElement("path",{d:"M6 12h12"}),React.createElement("path",{d:"M9 19h6"}),React.createElement("path",{d:"M16 5h6"}),React.createElement("path",{d:"M19 8V2"})),m>0&&React.createElement("span",{className:"ks-filter-badge"},m)),c),React.createElement(kx,{open:a,title:"Filters",autoHeight:!0,variant:"ks-sheet--filters",onClose:()=>r(!1)},React.createElement($R,null,React.createElement("div",{className:"ks-filter-cols"},h.map(e=>React.createElement("div",{className:"ks-filter-group",key:e.label},React.createElement("span",{className:"ks-filter-label"},e.label),l?v(e.items,"None"):React.createElement(SR,null)))),React.createElement(Sw,{title:"Elements",className:"ks-filter-accordion",defaultOpen:o.tags.length>0},l?v(f,"No elements available"):React.createElement(SR,null)),React.createElement("div",{className:"ks-filter-group ks-filter-group--toggles"},g.map(({label:e,checked:t,onChange:n})=>React.createElement("div",{className:"ks-filter-row",key:e},React.createElement("span",{className:"ks-filter-label"},e),React.createElement(_w,{label:e,checked:t,onChange:n})))),React.createElement("div",{className:"ks-filter-actions"},React.createElement(vw,{type:"button",$variant:"danger",$full:!0,onClick:()=>i(wy(_R))},"Clear All Filters")))))}function SR(){return React.createElement("div",{className:"ks-filter-buttons"},Array.from({length:4}).map((e,t)=>React.createElement("div",{className:"ks-filter-btn-skeleton",key:t})))}const CR=qh.button`
  position: absolute;
  bottom: 14px;
  right: 14px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: var(--ks-base);
  border: var(--ks-border);
  border-radius: var(--ks-radius-lg);
  color: var(--ks-neutral-light);
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.2s ease, opacity 0.2s ease, transform 0.2s ease;
  z-index: 100;

  &.is-hidden {
    opacity: 0;
    transform: scale(0.8);
    pointer-events: none;
  }

  &:hover {
    background: var(--ks-base-light);
    border-color: var(--ks-base-light);
    color: var(--ks-text);
  }

  & svg {
    display: block;
    width: 14px;
    height: 14px;
  }

  & .ks-filter-badge {
    position: absolute;
    top: -4px;
    right: -4px;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 14px;
    height: 14px;
    padding: 0 5px;
    font-size: 8px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1;
    line-height: 1;
    color: var(--ks-neutral-ultra-light);
    background: var(--ks-danger);
    border-radius: 9px;
  }
`,$R=qh.div`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-xl);

  & .ks-filter-cols {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-xl);
  }

  & .ks-filter-group {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-md);
  }

  & .ks-filter-title {
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-strong);
    color: var(--ks-text);
  }

  & .ks-filter-label {
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    text-transform: uppercase;
    color: var(--ks-neutral-light);
  }

  & .ks-filter-buttons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(134px, 1fr));
    gap: var(--ks-space-sm);
    width: 100%;
  }

  & .ks-filter-btn-skeleton {
    height: 27px;
    border-radius: var(--ks-radius-lg);
    background: var(--ks-base-light);
  }

  & .ks-filter-empty {
    font-size: var(--ks-font-size-m);
    color: var(--ks-text-disabled);
  }

  /* Elements accordion — framed card skin */
  & .ks-filter-accordion {
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
    background: var(--ks-base);
    overflow: hidden;
  }

  & .ks-filter-accordion .ks-acc-panel-inner {
    padding: 0 var(--ks-space-lg);
  }

  & .ks-filter-accordion[data-open="true"] .ks-acc-panel-inner {
    padding: var(--ks-space-md) var(--ks-space-lg) var(--ks-space-lg);
  }

  /* Toggle card */
  & .ks-filter-group--toggles {
    background: var(--ks-base-light);
    border-radius: var(--ks-radius-lg);
    padding: var(--ks-space-lg);
    gap: var(--ks-space-md);
  }

  & .ks-filter-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-md);
    width: 100%;
    padding-bottom: var(--ks-space-md);
    border-bottom: var(--ks-border-width) var(--ks-border-style)
      var(--ks-input-item-border-color);
  }

  & .ks-filter-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }

  & .ks-filter-actions {
    padding-top: var(--ks-space-md);
    border-top: var(--ks-border);
  }

`;function NR(e){return"number"==typeof e.id&&e.id>0}function TR(e){const t=new Map,n=new Map,a=[];for(const r of e)NR(r)&&t.set(r.id,r);for(const r of e){if(!NR(r))continue;const e=Number(r.parent??0);if(e&&t.has(e)){const t=n.get(e)??[];t.push(r),n.set(e,t)}else a.push(r)}return{byId:t,childrenOf:n,roots:a,counts:MR(t,n)}}function MR(e,t){const n=new Map,a=r=>{var i;const o=n.get(r);if(void 0!==o)return o;n.set(r,0);const s=(null==(i=e.get(r))?void 0:i.template_count)??0,l=(t.get(r)??[]).reduce((e,t)=>e+a(t.id),s);return n.set(r,l),l};for(const r of e.keys())a(r);return n}function zR(e,t){return e.childrenOf.get(t)??[]}function LR(e,t){var n;const a=Number((null==(n=e.byId.get(t))?void 0:n.parent)??0);return a&&e.byId.has(a)?a:null}function AR(e){return(new DOMParser).parseFromString(e,"text/html").documentElement.textContent}const OR=["https://api.iconify.design","https://api.simplesvg.com","https://api.unisvg.com"],PR=[{id:"iconoir",name:"Iconoir"},{id:"ion",name:"Ionicons"},{id:"ri",name:"Remix"},{id:"lucide",name:"Lucide"},{id:"ph",name:"Phosphor"}];async function jR(e,t){let n;for(const r of OR)try{const a=await fetch(`${r}${e}`,{signal:t,cache:"default"});if(a.ok)return await a.json();n=new Error(`${a.status} ${a.statusText}`)}catch(a){if(null==t?void 0:t.aborted)throw a;n=a}throw n??new Error("Iconify request failed")}const FR=new Set(["svg","g","path","circle","ellipse","line","polyline","polygon","rect","defs","clippath","mask","lineargradient","radialgradient","stop","pattern","symbol","title","desc"]),BR=new Set(["xmlns","viewbox","width","height","x","y","x1","y1","x2","y2","cx","cy","r","rx","ry","d","points","transform","fill","fill-rule","fill-opacity","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-dasharray","stroke-dashoffset","stroke-opacity","opacity","clip-path","clip-rule","mask","id","class","offset","stop-color","stop-opacity","gradientunits","gradienttransform","patternunits","patterntransform","preserveaspectratio","vector-effect","version","maskunits","clippathunits","fx","fy","shape-rendering"]);function DR(e){for(const t of Array.from(e.attributes)){const n=t.name.toLowerCase(),a=t.value;let r=BR.has(n);r&&/url\(/i.test(a)&&!/^\s*url\(\s*['"]?#[\w.-]+['"]?\s*\)\s*$/i.test(a)&&(r=!1),r&&/(javascript|vbscript|data)\s*:/i.test(a)&&(r=!1),r||e.removeAttribute(t.name)}for(const t of Array.from(e.childNodes))1===t.nodeType&&FR.has(t.localName.toLowerCase())?DR(t):3!==t.nodeType&&e.removeChild(t)}const IR=new Map;function VR(e){const t=IR.get(e);if(void 0!==t)return t;const n=function(e){if("undefined"==typeof DOMParser)return"";const t=(new DOMParser).parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${e}</svg>`,"image/svg+xml"),n=t.documentElement;return!n||"svg"!==n.localName||t.getElementsByTagName("parsererror").length?"":(DR(n),Array.from(n.childNodes).map(e=>(new XMLSerializer).serializeToString(e)).join(""))}(e);return IR.size>5e3&&IR.clear(),IR.set(e,n),n}function WR(e,t=24){const n=e=>Number.isFinite(Number(e))?Number(e):0,a=`${n(e.left)} ${n(e.top)} ${n(e.width)} ${n(e.height)}`;return[`<svg xmlns="http://www.w3.org/2000/svg" width="${n(t)}" height="${n(t)}"`,` viewBox="${a}">${VR(e.body)}</svg>`].join("")}function UR(){return React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},React.createElement("path",{d:"m12 19-7-7 7-7"}),React.createElement("path",{d:"M19 12H5"}))}function GR(){return React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},React.createElement("path",{d:"m9 18 6-6-6-6"}))}function HR({tab:e,onClick:t,innerRef:n}){return e.back?React.createElement(Ux.Item,{ref:n,href:"#",active:!1,className:"ks-category--back","aria-label":e.label,title:e.label,onClick:n=>{n.preventDefault(),t(e)}},React.createElement(UR,null)):React.createElement(Ux.Item,{ref:n,href:"#",active:e.active,onClick:n=>{n.preventDefault(),t(e)}},AR(e.label),!!e.count&&React.createElement("span",null,(a=e.count)>=1e3?`${(a/1e3).toFixed(1).replace(/\.0$/,"")}k`:String(a)),e.drillable&&React.createElement(GR,null));var a}function KR({direction:e,onClick:t}){const n="left"===e;return React.createElement(Ux.CategoryAction,{className:e},React.createElement(bw,{type:"button",onClick:t,"aria-label":n?"Scroll left":"Scroll right",style:{boxShadow:"0 1px 4px rgba(0, 0, 0, 0.1)"}},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:n?"m15 18-6-6 6-6":"m9 18 6-6-6-6"}))))}function qR(){return React.createElement(React.Fragment,null,Array.from({length:8}).map((e,t)=>React.createElement(Ux.ItemLoading,{key:t})))}function JR({isLoading:e,tabs:n,onSelect:a}){var r;const i=n.map(e=>{var t;return e.back?"back":`${(null==(t=e.category)?void 0:t.id)??e.label}`}).join(","),{scrollRef:o,scrollTo:s,reveal:l,showLeftArrow:c,showRightArrow:d}=function(e,n){const a=t.useRef(null),[r,i]=t.useState({left:0,right:0}),o=t.useCallback(()=>{const e=a.current;if(!e)return;const t=e.scrollWidth-e.clientWidth-e.scrollLeft;i({left:e.scrollLeft,right:Math.max(0,t)})},[]);t.useEffect(()=>{const t=a.current;if(!e||!t)return;t.scrollLeft=0,o(),t.addEventListener("scroll",o,{passive:!0});const n=new ResizeObserver(o);n.observe(t);for(const e of Array.from(t.children))n.observe(e);return()=>{t.removeEventListener("scroll",o),n.disconnect()}},[e,n,o]);const s=t.useCallback(e=>{const t=a.current;if(!t||!e)return;const n=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(n.left-r.left<24||n.right-r.right>-24))return;const i=n.left-r.left-(r.width-n.width)/2;t.scrollBy({left:i,behavior:"smooth"})},[]),l=t.useCallback(e=>{const t=a.current;t&&t.scrollBy({left:"left"===e?-200:200,behavior:"smooth"})},[]);return{scrollRef:a,scrollPosition:r,scrollTo:l,reveal:s,showLeftArrow:r.left>.5,showRightArrow:r.right>.5}}(!e&&n.length>0,i),u=t.useRef(null),p=n.find(e=>e.active),m=p?`${(null==(r=p.category)?void 0:r.id)??p.label}`:"";return t.useEffect(()=>{m&&l(u.current)},[m,i,l]),e?React.createElement(Ux.Wrapper,null,React.createElement(qR,null)):n.length?React.createElement(Ux.Wrapper,null,c&&React.createElement(KR,{direction:"left",onClick:()=>s("left")}),React.createElement(Ux.ScrollWrapper,{ref:o},n.map(e=>{var t;return React.createElement(HR,{key:e.back?"back":`${null==(t=e.category)?void 0:t.id}-${e.label}`,tab:e,onClick:a,innerRef:e.active?e=>{u.current=e}:void 0})})),d&&React.createElement(KR,{direction:"right",onClick:()=>s("right")})):null}function YR({entity:e}){const{isLoading:n,tabs:a,selectTab:r}=function(e){const n=mc(),{version:a}=_x(),r=gc(e=>e.search.activeCategory),{isLoading:i,data:o}=_d({queryKey:[Rx,e.id,a],queryFn:()=>gR.get(`${e.id}/categories`).then(e=>{var t;return(null==(t=null==e?void 0:e.data)?void 0:t.data)??[]})});t.useEffect(()=>{!i&&(null==o?void 0:o.length)&&null===r&&n(xy(o[0].id))},[i,o,r,n]);const s=t.useMemo(()=>TR(o??[]),[o]),[l,c]=t.useState(null);t.useEffect(()=>{c(null)},[e.id]),t.useEffect(()=>{l&&!s.byId.has(l)&&c(null)},[s,l]);const d=t.useMemo(()=>{var e;if(!(null==o?void 0:o.length))return[];const t=e=>({category:e,label:e.name,count:s.counts.get(e.id)??e.template_count,active:String(r)===String(e.id),drillable:zR(s,e.id).length>0}),n=l?s.byId.get(l):null;if(!n){const e=o.find(e=>!e.id);return[...e?[{category:e,label:e.name,count:e.template_count,active:String(r)===String(e.id),drillable:!1}]:[],...s.roots.filter(e=>(s.counts.get(e.id)??0)>0).map(t)]}const a=LR(s,n.id);return[{category:null,label:a?`Back to ${(null==(e=s.byId.get(a))?void 0:e.name)??"categories"}`:"Back to all categories",count:0,active:!1,drillable:!1,back:!0},{category:n,label:`All ${n.name}`,count:s.counts.get(n.id)??n.template_count,active:String(r)===String(n.id),drillable:!1},...zR(s,n.id).filter(e=>(s.counts.get(e.id)??0)>0).map(t)]},[o,s,l,r]);return{isLoading:i,categories:o??[],tree:s,tabs:d,selectTab:e=>{if(e.back){const e=l?s.byId.get(l):null;return c(e?LR(s,e.id):null),void n(xy(e?e.id:""))}e.category&&(e.drillable&&String(l)!==String(e.category.id)&&c(e.category.id),n(xy(e.category.id)))},activeCategory:r,selectCategory:e=>n(xy(e))}}(e);return React.createElement(React.Fragment,null,React.createElement(Gx,{placeholder:`Search ${Tx(e)}`}),React.createElement(Ux.Parent,null,React.createElement(JR,{isLoading:n,tabs:a,onSelect:r})),!e.withoutFilters&&React.createElement(RR,{entity:e}))}const XR=[{label:"Dynamic",when:e=>e.isDynamic(),icon:React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}),React.createElement("path",{d:"M3 5V19A9 3 0 0 0 21 19V5"}),React.createElement("path",{d:"M3 12A9 3 0 0 0 21 12"}))},{label:"BG Video",when:e=>e.isUsingBgVideo(),icon:React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}),React.createElement("rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}))},{label:"Interactive",when:e=>e.isInteraction(),icon:React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M14 4.1 12 6"}),React.createElement("path",{d:"m5.1 8-2.9-.8"}),React.createElement("path",{d:"m6 12-1.9 2"}),React.createElement("path",{d:"M7.2 2.2 8 5.1"}),React.createElement("path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"}))},{label:"Animated",when:e=>e.isUncommon(),icon:React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}),React.createElement("path",{d:"M20 2v4"}),React.createElement("path",{d:"M22 4h-4"}),React.createElement("circle",{cx:"4",cy:"20",r:"2"}))},{label:"Elementor Pro",when:e=>e.isUsingPro()&&!window.elementorPro,icon:React.createElement(React.Fragment,null,React.createElement("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg"},React.createElement("path",{d:"M6.99994 0C3.13356 0 -6.10352e-05 3.13362 -6.10352e-05 7C-6.10352e-05 10.8651 3.13356 14 6.99994 14C10.8663 14 13.9999 10.8664 13.9999 7C13.9987 3.13362 10.865 0 6.99994 0ZM5.25025 9.91571H4.08423V4.08303H5.25025V9.91571ZM9.91565 9.91571H6.41628V8.74969H9.91565V9.91571ZM9.91565 7.58237H6.41628V6.41634H9.91565V7.58237ZM9.91565 5.24906H6.41628V4.08303H9.91565V5.24906Z",fill:"currentColor"})))},{label:"Bento",when:e=>e.isBentoGrid(),icon:React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}),React.createElement("rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}),React.createElement("rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}),React.createElement("rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}))},{label:"Commerce",when:e=>e.isUsingWoo(),icon:React.createElement(React.Fragment,null,React.createElement("svg",{width:"19",height:"9",viewBox:"0 0 19 9",fill:"none",xmlns:"http://www.w3.org/2000/svg"},React.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M1.15155 0.849525C0.951674 0.854879 0.767563 0.950957 0.641304 1.10574C0.520322 1.26587 0.472981 1.4687 0.515067 1.67154C0.993739 4.76735 1.44086 6.85436 1.85642 7.93257C2.00896 8.32756 2.19832 8.51436 2.41926 8.49837C2.75591 8.47168 3.1662 7.99662 3.64487 7.06254C3.75134 6.8465 3.88111 6.58401 4.0335 6.27585L4.03437 6.27405C4.25076 5.83644 4.51263 5.3068 4.8179 4.68729C5.25976 6.24055 5.85941 7.40947 6.61688 8.19411C6.83254 8.41295 7.04295 8.51436 7.25862 8.49837C7.44273 8.48768 7.61105 8.37025 7.68995 8.19945C7.76884 8.03398 7.80568 7.84718 7.78463 7.66035C7.73204 6.90776 7.81093 5.85624 8.01083 4.51649C8.21596 3.1287 8.47897 2.1359 8.79459 1.53809C8.8577 1.42066 8.88402 1.28187 8.87349 1.14311C8.86298 0.956289 8.77355 0.780133 8.62627 0.668058C8.48425 0.545294 8.30013 0.486568 8.11602 0.502588C7.88457 0.513254 7.67944 0.652038 7.5795 0.865545C7.07976 1.79963 6.72207 3.31552 6.50641 5.40787C6.16451 4.49513 5.90676 3.55038 5.73843 2.58961C5.649 2.09853 5.42808 1.86902 5.07039 1.89571C4.82315 1.91173 4.62328 2.07718 4.46021 2.38676L2.67699 5.8242C2.38769 4.62323 2.11417 3.16074 1.86168 1.44201C1.79855 1.02033 1.56184 0.822839 1.15155 0.849525ZM13.0186 2.40278C12.745 1.90638 12.2716 1.55409 11.7193 1.44734C11.572 1.41532 11.4247 1.3993 11.2774 1.3993C10.4989 1.3993 9.86245 1.8103 9.36799 2.63229C8.94717 3.33152 8.72625 4.13751 8.73678 4.95417C8.73678 5.58934 8.86828 6.13378 9.12603 6.58748C9.39957 7.08389 9.87298 7.43616 10.4253 7.54292C10.5726 7.57494 10.7199 7.59096 10.8672 7.59096C11.6509 7.59096 12.2874 7.17997 12.7766 6.35796C13.1974 5.65339 13.4183 4.84742 13.4078 4.02008C13.4078 3.38491 13.2763 2.8458 13.0186 2.40278ZM11.9928 4.69262C11.8824 5.23173 11.6772 5.63737 11.3721 5.91494C11.1354 6.13378 10.9145 6.21919 10.7146 6.18182C10.5147 6.14445 10.3569 5.96298 10.2359 5.64806C10.1465 5.40787 10.0939 5.15699 10.0939 4.89544C10.0939 4.69262 10.1149 4.4898 10.1517 4.29229C10.2307 3.94002 10.3727 3.60908 10.5831 3.31016C10.8514 2.90986 11.1354 2.73905 11.43 2.80309C11.6299 2.8458 11.7877 3.02195 11.9087 3.33687C11.9981 3.57706 12.0507 3.82792 12.0507 4.08414C12.0507 4.28696 12.0349 4.4898 11.9928 4.69262ZM16.8111 1.44734C17.3634 1.55409 17.8369 1.90638 18.1103 2.40278C18.3682 2.8458 18.4996 3.38491 18.4996 4.02008C18.5101 4.84742 18.2892 5.65339 17.8684 6.35796C17.3792 7.17997 16.7428 7.59096 15.9589 7.59096C15.8117 7.59096 15.6645 7.57494 15.517 7.54292C14.9649 7.43616 14.4914 7.08389 14.2178 6.58748C13.9601 6.13378 13.8286 5.58934 13.8286 4.95417C13.8181 4.13751 14.039 3.33152 14.4598 2.63229C14.9542 1.8103 15.5908 1.3993 16.3692 1.3993C16.5166 1.3993 16.6639 1.41532 16.8111 1.44734ZM16.4638 5.91494C16.769 5.63737 16.9741 5.23173 17.0847 4.69262C17.1266 4.4898 17.1426 4.28696 17.1426 4.08414C17.1426 3.82792 17.0898 3.57706 17.0005 3.33687C16.8794 3.02195 16.7217 2.8458 16.5217 2.80309C16.2272 2.73905 15.9432 2.90986 15.6749 3.31016C15.4645 3.60908 15.3225 3.94002 15.2436 4.29229C15.2068 4.4898 15.1857 4.69262 15.1857 4.89544C15.1857 5.15699 15.2383 5.40787 15.3277 5.64806C15.4487 5.96298 15.6066 6.14445 15.8064 6.18182C16.0064 6.21919 16.2272 6.13378 16.4638 5.91494Z",fill:"currentColor"})))},{label:"GSAP",when:e=>e.isUsingGSAP(),icon:React.createElement(React.Fragment,null,React.createElement("svg",{width:"24",height:"9",viewBox:"0 0 24 9",fill:"none",xmlns:"http://www.w3.org/2000/svg"},React.createElement("g",{clipPath:"url(#clip0_327_5382)"},React.createElement("path",{d:"M6.96859 4.21135V4.21516L6.65396 5.58052C6.63698 5.65779 6.55971 5.71457 6.47074 5.71457H6.09054C6.07688 5.71462 6.06358 5.71905 6.05262 5.72721C6.04166 5.73538 6.03362 5.74685 6.02966 5.75994C5.67903 6.9494 5.2043 7.76716 4.57737 8.25799C4.0441 8.67594 3.38674 8.87057 2.5084 8.87057C1.71932 8.87057 1.18723 8.61682 0.735909 8.11603C0.139714 7.4534 -0.106725 6.36989 0.0425436 5.06394C0.311519 2.61213 1.58323 0.138083 4.03181 0.138083C4.77669 0.131351 5.36147 0.361108 5.7683 0.820035C6.19854 1.30501 6.41688 2.03584 6.41806 2.99203C6.41699 3.03396 6.3996 3.07382 6.36959 3.10312C6.33958 3.13242 6.29931 3.14885 6.25737 3.14891H4.46323C4.43179 3.14795 4.40192 3.13497 4.37976 3.11265C4.3576 3.09032 4.34484 3.06036 4.3441 3.02891C4.32947 2.36774 4.13337 2.0455 3.74352 2.0455C3.05571 2.0455 2.65006 2.97916 2.43493 3.49691C2.13435 4.21984 1.98128 5.00482 2.01142 5.78686C2.02576 6.15096 2.0843 6.66316 2.42996 6.87506C2.7364 7.06325 3.17367 6.93857 3.43854 6.73018C3.70313 6.52208 3.9162 6.16179 4.00576 5.83311C4.01835 5.78745 4.01923 5.75203 4.00723 5.73594C3.99464 5.71984 3.95981 5.71603 3.93318 5.71603H3.47249C3.44811 5.71611 3.424 5.71086 3.40186 5.70065C3.37972 5.69043 3.36007 5.67551 3.3443 5.65691C3.3322 5.6424 3.3236 5.62529 3.31919 5.60691C3.31477 5.58854 3.31465 5.56939 3.31884 5.55096L3.63376 4.18296C3.64928 4.11272 3.71279 4.06003 3.79093 4.05038V4.04716H6.81435C6.82137 4.04716 6.82869 4.04716 6.83542 4.04862C6.91386 4.05857 6.96918 4.13174 6.96771 4.21135H6.96859Z",fill:"currentColor"}),React.createElement("path",{d:"M12.1742 2.64157C12.1729 2.68324 12.1554 2.72277 12.1255 2.75178C12.0955 2.78079 12.0555 2.79701 12.0138 2.79699H10.3613C10.253 2.79699 10.1625 2.70918 10.1625 2.60235C10.1625 2.12001 9.99571 1.88528 9.65445 1.88528C9.31318 1.88528 9.09308 2.09513 9.08664 2.46128C9.07932 2.86957 9.31025 3.2404 9.96762 3.87786C10.8331 4.68977 11.1799 5.40918 11.1632 6.35982C11.136 7.89669 10.0908 8.89035 8.5004 8.89035C7.6882 8.89035 7.06771 8.67289 6.65503 8.2444C6.2362 7.80947 6.0442 7.17084 6.0843 6.34635C6.08567 6.30468 6.10321 6.26518 6.13321 6.23623C6.1632 6.20727 6.20329 6.19113 6.24498 6.19123H7.95425C7.97808 6.19165 8.00153 6.19735 8.02289 6.20793C8.04425 6.21851 8.06299 6.2337 8.07776 6.2524C8.09068 6.26782 8.10013 6.28584 8.10549 6.30522C8.11084 6.32461 8.11196 6.34493 8.10879 6.36479C8.08976 6.66216 8.14157 6.8843 8.25864 7.00723C8.33357 7.08684 8.43806 7.12723 8.5683 7.12723C8.88411 7.12723 9.06908 6.90391 9.07611 6.51552C9.08196 6.17952 8.97571 5.88479 8.39679 5.28918C7.64898 4.55864 6.97845 3.80381 6.99923 2.61699C7.01152 1.92889 7.28489 1.29933 7.76928 0.844498C8.28147 0.363912 8.98186 0.109863 9.79493 0.109863C10.6095 0.115717 11.2267 0.347815 11.6298 0.800302C12.0114 1.22938 12.1952 1.84869 12.1747 2.64128L12.1742 2.64157Z",fill:"currentColor"}),React.createElement("path",{d:"M17.2969 8.60124L17.3077 0.426024C17.308 0.40555 17.3042 0.385221 17.2966 0.366229C17.2889 0.347238 17.2776 0.329968 17.2631 0.315435C17.2487 0.300902 17.2315 0.289398 17.2126 0.2816C17.1937 0.273801 17.1734 0.269866 17.1529 0.270024H14.5954C14.5094 0.270024 14.4716 0.34378 14.447 0.392951L10.744 8.55149V8.55295L10.7425 8.55471C10.7016 8.6551 10.7794 8.76251 10.888 8.76251H12.6757C12.7723 8.76251 12.8361 8.73324 12.8677 8.67237L13.2227 7.81919C13.2663 7.70563 13.2745 7.6951 13.3986 7.6951H15.1067C15.2256 7.6951 15.2282 7.69744 15.2262 7.81363L15.1878 8.6068C15.1875 8.62725 15.1914 8.64755 15.199 8.66651C15.2067 8.68547 15.2181 8.7027 15.2325 8.7172C15.2469 8.7317 15.2641 8.74318 15.283 8.75096C15.3019 8.75874 15.3222 8.76267 15.3426 8.76251H17.1485C17.1709 8.76281 17.193 8.75819 17.2134 8.74898C17.2338 8.73978 17.2519 8.72621 17.2664 8.70924C17.279 8.69451 17.2883 8.67723 17.2935 8.65858C17.2988 8.63994 17.2999 8.62038 17.2969 8.60124ZM14.133 5.87168C14.1163 5.87168 14.1031 5.87139 14.0926 5.87022C14.0863 5.86974 14.0803 5.86789 14.0748 5.86481C14.0694 5.86172 14.0646 5.85747 14.061 5.85236C14.0574 5.84725 14.0549 5.8414 14.0538 5.83523C14.0527 5.82906 14.0529 5.82272 14.0545 5.81666C14.0581 5.80466 14.063 5.78885 14.0701 5.76895L15.3511 2.60007C15.3623 2.56876 15.3763 2.53802 15.3909 2.50817C15.4117 2.46573 15.4369 2.4628 15.4448 2.49441C15.4515 2.52076 15.2979 5.74846 15.2979 5.74846C15.2859 5.86934 15.2803 5.87432 15.1612 5.88427L14.1342 5.87227H14.1318L14.133 5.87168Z",fill:"currentColor"}),React.createElement("path",{d:"M20.9398 0.269921H19.5821C19.5104 0.269921 19.4299 0.30797 19.4108 0.393433L17.5216 8.59704C17.5174 8.61559 17.5176 8.63484 17.522 8.65332C17.5265 8.67179 17.5351 8.68899 17.5473 8.70358C17.5631 8.72214 17.5827 8.73704 17.6048 8.74725C17.6268 8.75746 17.6509 8.76274 17.6752 8.7627H19.3722C19.4632 8.7627 19.5259 8.71792 19.5428 8.64036C19.5428 8.64036 19.7486 7.71314 19.7489 7.71021C19.7635 7.63792 19.7384 7.58173 19.6734 7.54777C19.6426 7.53197 19.6122 7.51617 19.5821 7.50007L19.2879 7.34729L18.9952 7.19451L18.882 7.13568C18.8728 7.13104 18.8651 7.12391 18.8599 7.11511C18.8546 7.1063 18.8519 7.09619 18.8521 7.08592C18.8525 7.07078 18.8588 7.05638 18.8696 7.04578C18.8804 7.03518 18.8949 7.02921 18.9101 7.02914L19.8402 7.03324C20.1183 7.0347 20.3966 7.01509 20.6703 6.96475C22.5961 6.60914 23.8751 5.0667 23.912 2.96787C23.9433 1.17665 22.9435 0.269043 20.9413 0.269043L20.9398 0.269921ZM20.4777 5.15187H20.4414C20.36 5.15187 20.3454 5.14309 20.3427 5.14017C20.3416 5.13812 20.8792 2.77734 20.8795 2.77412C20.8933 2.70592 20.8927 2.6667 20.8506 2.64358C20.7967 2.61373 20.0117 2.19987 20.0117 2.19987C20.0026 2.1951 19.9949 2.18785 19.9897 2.17895C19.9845 2.17004 19.9819 2.15985 19.9822 2.14953C19.9825 2.13449 19.9888 2.1202 19.9996 2.1097C20.0103 2.0992 20.0248 2.09333 20.0398 2.09334H21.2811C21.6674 2.10504 21.8828 2.4507 21.8726 3.04075C21.8547 4.0628 21.3689 5.11587 20.4777 5.15217V5.15187Z",fill:"currentColor"})),React.createElement("defs",null,React.createElement("clipPath",{id:"clip0_327_5382"},React.createElement("rect",{width:"24",height:"8.78049",fill:"currentColor",transform:"translate(0 0.109863)"})))))}];function QR({template:e}){return React.createElement(React.Fragment,null,XR.filter(t=>t.when(e)).map(e=>React.createElement(xw,{key:e.label,className:"is-collapsible","aria-label":e.label},e.icon,React.createElement("span",{className:"ks-badge-label"},React.createElement("span",null,e.label)))))}function ZR(e){const[n,a]=t.useState(!!(null==e?void 0:e.saved));t.useEffect(()=>{a(!!(null==e?void 0:e.saved))},[null==e?void 0:e.saved]);const{isPending:r,mutateAsync:i}=function(e){const t=bd(),[n]=Ne.useState(()=>new hd(t,e));Ne.useEffect(()=>{n.setOptions(e)},[n,e]);const a=Ne.useSyncExternalStore(Ne.useCallback(e=>n.subscribe(Hc.batchCalls(e)),[n]),()=>n.getCurrentResult(),()=>n.getCurrentResult()),r=Ne.useCallback((e,t)=>{n.mutate(e,t).catch(wc)},[n]);if(a.error&&Vc(n.options.throwOnError,[a.error]))throw a.error;return{...a,mutate:r,mutateAsync:a.mutate}}({mutationFn:()=>window.jQuery.post(window.kitstarter.ajaxUrl,{_nonce:window.kitstarter.ajaxNonce,action:"kitstarter_save_template",template_id:null==e?void 0:e.id})});return{saved:n,isPending:r,toggle:()=>{e&&i().then(t=>{if(!t.success)return;const n=t.data.some(t=>t==e.id);e.saved=n,a(n),window.kitstarter.savedElements=t.data})}}}function eS(){const[e,n]=t.useState(!1);return{fetchLabels:t.useCallback(async(e,t)=>{var a,r;n(!0);try{const n=await window.jQuery.post(window.kitstarter.ajaxUrl,{nonce:window.kitstarter.ajaxNonce,action:"kitstarter_get_template_classes",id:e.id,entity:t.id,library:My.getState().library.version});return(null==n?void 0:n.success)?{labels:((null==(a=n.data)?void 0:a.classes)??[]).filter(e=>!e.component).map(e=>e.label),components:Array.isArray(null==(r=n.data)?void 0:r.components)?n.data.components:[]}:{labels:[],components:[]}}catch{return{labels:[],components:[]}}finally{n(!1)}},[]),fetchConflicts:t.useCallback(async(e,t,n)=>{var a;try{const r=await window.jQuery.post(window.kitstarter.ajaxUrl,{nonce:window.kitstarter.ajaxNonce,action:"kitstarter_get_template_classes",id:e.id,entity:t.id,rename:n&&Object.keys(n).length?JSON.stringify(n):void 0,library:My.getState().library.version}),i=(null==r?void 0:r.success)?null==(a=r.data)?void 0:a.conflicts:null;return i&&Array.isArray(i.labels)?i:null}catch{return null}},[]),loading:e}}const tS="kitstarter-bem-sync-label";function nS(){try{return"false"!==localStorage.getItem(tS)}catch{return!0}}function aS(){const[e,n]=t.useState(nS);return{syncLabels:e,setSyncLabels:t.useCallback(e=>{n(e);try{localStorage.setItem(tS,e?"true":"false")}catch{}},[])}}function rS(e){return(e||"").trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/-{2,}/g,"-").replace(/^-+|-+$/g,"")}function iS(e){const t=new Map;for(const i of e){const e=i.indexOf("__");if(e<=0)continue;const n=i.slice(0,e);t.set(n,(t.get(n)??0)+1)}let n="",a=0;for(const[i,o]of t)o>a&&(n=i,a=o);if(!n){const t=e.find(e=>!e.includes("__"));return t?{block:t,elements:[]}:null}const r=e.filter(e=>e.startsWith(`${n}__`)).map(e=>({full:e,part:e.slice(n.length+2),enabled:!0}));return{block:n,elements:r}}function oS(e){const[n,a]=t.useState(""),[r,i]=t.useState([]);return t.useEffect(()=>{e&&(a(e.block),i(e.elements.map(e=>({...e}))))},[e]),{block:n,setBlock:a,elements:r,prefix:rS(n)||(null==e?void 0:e.block)||"",update:(e,t)=>i(n=>n.map((n,a)=>a===e?{...n,part:t}:n)),toggle:e=>i(t=>t.map((t,n)=>n===e?{...t,enabled:!t.enabled}:t)),buildMap:()=>e?function(e,t,n){const a=rS(t)||e.block,r={};a!==e.block&&(r[e.block]=a);for(const i of n){if(!i.enabled)continue;const e=`${a}__${rS(i.part)||i.part}`;e!==i.full&&(r[i.full]=e)}return r}(e,n,r):{}}}function sS({form:e,layout:t,loading:n,emptyText:a="This layout has no global classes — nothing to rename.",intro:r,renderMeta:i,prefixLabel:o="Class prefix",elementsLabel:s="Detected elements",idPrefix:l="ks-bem"}){const{block:c,setBlock:d,elements:u,prefix:p,update:m,toggle:h}=e;return React.createElement(mS,null,React.createElement("div",{className:"ks-bem-field"},React.createElement("label",{htmlFor:`${l}-prefix`},o,t?null==i?void 0:i(t.block):null),React.createElement("input",{id:`${l}-prefix`,type:"text",value:c,placeholder:"e.g. header-27",autoComplete:"off",spellCheck:!1,disabled:n||!t,onChange:e=>d(e.target.value)})),r,React.createElement("div",{className:"ks-bem-detected"},s?React.createElement("div",{className:"ks-bem-detected__label"},s):null,React.createElement("div",{className:"ks-bem-detected__list"},n?React.createElement("div",{className:"ks-bem-detected__empty"},"Reading classes…"):0===u.length?React.createElement("div",{className:"ks-bem-detected__empty"},t?"No BEM elements found in this layout.":a):u.map((e,t)=>React.createElement("div",{key:e.full,className:"ks-bem-detected__item"+(e.enabled?"":" is-disabled")},React.createElement("div",{className:"ks-bem-detected__prefix"},e.enabled?p:e.full.split("__")[0],"__"),React.createElement("input",{className:"ks-bem-detected__element",type:"text",value:e.part,disabled:!e.enabled,"aria-label":`Rename element ${e.full}`,onChange:e=>m(t,e.target.value)}),null==i?void 0:i(e.full),React.createElement("button",{type:"button",className:"ks-bem-detected__skip",title:e.enabled?"Skip rename":"Include in rename","aria-label":e.enabled?`Exclude ${e.full} from rename`:`Include ${e.full} in rename`,onClick:()=>h(t)},React.createElement("span",{"aria-hidden":"true"},e.enabled?"×":"+")))))))}function lS({checked:e,onChange:t}){return React.createElement("div",{className:"ks-bem-sync__row"},React.createElement("span",{className:"ks-bem-sync__label"},"Sync label",React.createElement(Fw,{text:"Syncs the labels to the chosen classes, e.g. if you rename the class image to media, the element will be labelled “Media” as well. Labels you wrote yourself are left alone."})),React.createElement(_w,{checked:e,onChange:t,label:"Sync element labels to the class names"}))}const cS=React.createElement("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},React.createElement("path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}),React.createElement("path",{d:"m3.3 7 8.7 5 8.7-5"}),React.createElement("path",{d:"M12 22V12"}));function dS({component:e,register:n}){const a=t.useMemo(()=>iS(e.classes),[e.classes]),r=oS(a),[i,o]=t.useState(!1),s=e.site_id>0,l=e.title||"Component",c=t.useRef(r.buildMap);c.current=r.buildMap,t.useEffect(()=>(n(e.uid,!s&&i&&a?()=>c.current():null),()=>n(e.uid,null)),[e.uid,s,i,a,n]);const d=e.shown>1?` · shown ${e.shown} times here`:"";return React.createElement("div",{className:"ks-bem-comp"},React.createElement("div",{className:"ks-bem-comp__head"},React.createElement("span",{className:"ks-bem-comp__icon"},cS),React.createElement("span",{className:"ks-bem-comp__title"},React.createElement("span",{className:"ks-bem-comp__name"},l),React.createElement("span",{className:"ks-bem-comp__state"+(s?"":" is-new")},s?"Already on this site"+(e.pages>0?" · on "+(1===e.pages?"1 page":`${e.pages} pages`):""):`New on this site${d}`)),!s&&a?React.createElement(_w,{checked:i,onChange:o,label:`Rename ${l} too`}):null),s?React.createElement("p",{className:"ks-bem-comp__text"},"Keeps its names",a?React.createElement(React.Fragment,null," (",React.createElement("code",null,a.block,"__…"),")"):null,". Rename it in the component: that changes every page showing it."):a?i?React.createElement(sS,{form:r,layout:a,loading:!1,prefixLabel:`${l} prefix`,elementsLabel:"",idPrefix:`ks-bem-${e.uid}`}):React.createElement("p",{className:"ks-bem-comp__text"},"Keeps its names (",React.createElement("code",null,a.block,"__…"),"). Switch on to name it now: other sections with this ",l," will use the same names later."):React.createElement("p",{className:"ks-bem-comp__text"},"It has no classes of its own to rename."))}function uS({open:e,layout:n,components:a=[],loading:r,inserting:i,onClose:o,onInsert:s}){const l=oS(n),{syncLabels:c,setSyncLabels:d}=aS(),u=t.useRef({}),p=t.useRef((e,t)=>{t?u.current[e]=t:delete u.current[e]}).current;return React.createElement(kx,{open:e,title:"Rename BEM classes",autoHeight:!0,onClose:o,footer:React.createElement(vw,{type:"button",$variant:"primary",$full:!0,disabled:r||i,onClick:()=>s(Object.values(u.current).reduce((e,t)=>({...e,...t()}),l.buildMap()),{syncLabels:c,block:l.prefix})},i?"Inserting...":"Rename & insert")},React.createElement(sS,{form:l,layout:n,loading:r,intro:React.createElement(lS,{checked:c,onChange:d})}),!r&&a.length>0?React.createElement(mS,{className:"ks-bem-comps"},React.createElement("div",{className:"ks-bem-detected__label"},"Components"),a.map(e=>React.createElement(dS,{key:e.uid,component:e,register:p}))):null)}const pS="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",mS=qh.div`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-xl);

  & .ks-bem-field label {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 3px;
    font-size: var(--ks-font-size-s);
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-neutral-light);
  }

  & .ks-bem-field input {
    width: 100%;
    box-sizing: border-box;
    padding: var(--ks-space-sm) var(--ks-space-md);
    font-family: ${pS};
    font-size: var(--ks-font-size-m);
    line-height: 1.5;
    color: var(--ks-text);
    background: var(--ks-base);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);

    &:focus {
      outline: none;
      border-color: var(--ks-primary);
    }
  }

  /* Rename / Create new, with a line explaining which is which. */
  & .ks-bem-mode {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-sm);
  }

  & .ks-bem-mode__hint {
    margin: 0;
    font-size: 11px;
    line-height: 1.45;
    color: var(--ks-text-muted);
  }

  /* The sync-label switch: a framed row with the toggle on the right. */
  & .ks-bem-sync__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-md);
    padding: var(--ks-space-sm) var(--ks-space-md);
    background: var(--ks-base-light);
    border: 1px solid var(--ks-input-item-border-color);
    border-radius: var(--ks-radius-lg);
  }

  & .ks-bem-sync__label {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: var(--ks-font-size-s);
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-neutral-light);
  }

  & .ks-bem-mode__hint code {
    font-family: ${pS};
    font-size: 10px;
    color: var(--ks-neutral-light);
  }

  /* "used on 3 other pages" — a global class is site-wide, so the sheet says
     when a rename reaches past the page you are on. */
  & .ks-bem-usage {
    flex-shrink: 0;
    font-size: 10px;
    white-space: nowrap;
    color: var(--ks-text-muted);
  }

  /* A component under the section's classes: its own row, renamed with it
     only when it's new to the site. */
  &.ks-bem-comps {
    gap: var(--ks-space-sm);
  }

  & .ks-bem-comp {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-md);
    padding: var(--ks-space-md);
    background: var(--ks-base-dark);
    border: 1px solid var(--ks-input-item-border-color);
    border-radius: var(--ks-radius-lg);
  }

  & .ks-bem-comp__head {
    display: flex;
    align-items: center;
    gap: var(--ks-space-md);
  }

  & .ks-bem-comp__icon {
    flex-shrink: 0;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    color: var(--ks-primary);
    background: var(--ks-base-light);
    border-radius: var(--ks-radius-lg);
  }

  & .ks-bem-comp__title {
    flex: 1;
    min-width: 0;
  }

  & .ks-bem-comp__name {
    display: block;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-text);
  }

  & .ks-bem-comp__state {
    display: block;
    font-size: 10px;
    color: var(--ks-text-muted);
  }

  & .ks-bem-comp__state.is-new {
    color: var(--ks-success);
  }

  & .ks-bem-comp__text {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.45;
    color: var(--ks-text-muted);
  }

  & .ks-bem-comp__text code {
    font-family: ${pS};
    font-size: 10px;
    color: var(--ks-neutral-light);
  }

  & .ks-bem-detected__label {
    margin: 0 0 4px;
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--ks-text-muted);
  }

  & .ks-bem-detected__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 200px;
    overflow-y: auto;
  }

  & .ks-bem-detected__empty {
    font-size: var(--ks-font-size-m);
    color: var(--ks-text-disabled);
  }

  & .ks-bem-detected__item {
    display: flex;
    align-items: center;
    gap: 4px;
    min-height: 28px;
    padding: 0 4px 0 8px;
    background: var(--ks-base-light);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
  }

  & .ks-bem-detected__item.is-disabled {
    opacity: 0.45;
  }

  & .ks-bem-detected__item.is-disabled .ks-bem-detected__prefix,
  & .ks-bem-detected__item.is-disabled .ks-bem-detected__element {
    text-decoration: line-through;
  }

  & .ks-bem-detected__prefix {
    flex-shrink: 0;
    font-family: ${pS};
    font-size: 11px;
    white-space: nowrap;
    color: var(--ks-primary);
  }

  & .ks-bem-detected__element {
    flex: 1;
    min-width: 0;
    padding: 4px 0;
    font-family: ${pS};
    font-size: 11px;
    color: var(--ks-neutral-light);
    background: transparent;
    border: 0;

    &:focus {
      outline: none;
      color: var(--ks-primary);
    }

    &:disabled {
      opacity: 1;
      cursor: not-allowed;
    }
  }

  & .ks-bem-detected__skip {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    padding: 0;
    font-size: 16px;
    line-height: 1;
    color: var(--ks-text-muted);
    background: transparent;
    border: 0;
    border-radius: var(--ks-radius-md);
    cursor: pointer;

    &:hover {
      background: rgba(255, 255, 255, 0.08);
      color: var(--ks-neutral-light);
    }
  }

  & .ks-bem-detected__item.is-disabled .ks-bem-detected__skip {
    opacity: 1;
    color: var(--ks-primary);
  }
`,hS=[{value:"keep",title:"Keep my classes",text:()=>"The section uses your site's classes as they are now. Nothing else changes."},{value:"update",title:"Update them",text:e=>`Your classes take the library's look, everywhere they're used${e?` (${e} ${1===e?"page":"pages"})`:""}.`},{value:"copy",title:"Insert as a copy",text:()=>"This section gets the new look under new names; the rest of your site keeps the old one."}];function fS({open:e,name:n,conflicts:a,inserting:r,onClose:i,onInsert:o}){const[s,l]=t.useState("update");t.useEffect(()=>{e&&l("update")},[e]);const c=(null==a?void 0:a.labels.length)??0,d=c+((null==a?void 0:a.same)??0);return React.createElement(kx,{open:e,title:"Classes already on your site",autoHeight:!0,onClose:i,footer:React.createElement(bS,null,React.createElement(vw,{type:"button",onClick:i,disabled:r},"Cancel"),React.createElement(vw,{type:"button",$variant:"primary",$full:!0,disabled:r,onClick:()=>o(s)},r?"Inserting...":"Insert"))},React.createElement(yS,null,React.createElement("p",{className:"kcc-intro"},React.createElement("b",null,n)," uses ",d," ",1===d?"class":"classes"," your site already has."," ",React.createElement("b",null,c)," ",1===c?"looks":"look"," different in the library."),React.createElement("div",{className:"kcc-options",role:"radiogroup","aria-label":"Classes already on your site"},hS.map(e=>React.createElement("button",{key:e.value,type:"button",role:"radio","aria-checked":s===e.value,className:"kcc-option"+(s===e.value?" is-on":""),onClick:()=>l(e.value)},React.createElement("i",{className:"kcc-dot","aria-hidden":!0}),React.createElement("span",null,React.createElement("b",null,e.title),React.createElement("span",null,e.text((null==a?void 0:a.pages)??0)))))),React.createElement("div",{className:"kcc-label"},"Different in the library"),React.createElement("div",{className:"kcc-chips"},((null==a?void 0:a.labels)??[]).map(e=>React.createElement("code",{key:e},".",e))),!!(null==a?void 0:a.same)&&React.createElement("p",{className:"kcc-same"},a.same," more ",1===a.same?"is":"are"," the same — nothing to do")))}let gS=null;function vS(){const[e,n]=t.useState(null);t.useEffect(()=>{const e=e=>n(e);return gS=e,()=>{gS===e&&(gS=null)}},[]);const a=t=>{null==e||e.resolve(t),n(null)};return React.createElement(fS,{open:null!==e,name:(null==e?void 0:e.name)??"",conflicts:(null==e?void 0:e.conflicts)??null,inserting:!1,onClose:()=>a(null),onInsert:e=>a(e)})}const bS=qh.div`
  display: flex;
  gap: var(--ks-space-sm);
  width: 100%;
`,yS=qh.div`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-md);

  & .kcc-intro {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .kcc-intro b {
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-neutral-light);
  }

  & .kcc-options {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-sm);
  }

  & .kcc-option {
    display: flex;
    align-items: flex-start;
    gap: var(--ks-space-md);
    width: 100%;
    padding: var(--ks-space-md);
    font: inherit;
    text-align: left;
    color: var(--ks-neutral-light);
    background: var(--ks-base-dark);
    border: 1px solid var(--ks-input-item-border-color);
    border-radius: var(--ks-radius-lg);
    cursor: pointer;
    transition: border-color 0.2s ease;
  }

  & .kcc-option:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .kcc-option:focus-visible {
    outline: 2px solid var(--ks-primary);
    outline-offset: 1px;
  }

  & .kcc-option.is-on {
    border-color: var(--ks-primary);
  }

  & .kcc-dot {
    flex: none;
    width: 13px;
    height: 13px;
    margin-top: 2px;
    border: 1.5px solid var(--ks-text-muted);
    border-radius: 50%;
  }

  & .kcc-option.is-on .kcc-dot {
    background: var(--ks-primary);
    border-color: var(--ks-primary);
    box-shadow: inset 0 0 0 2.5px var(--ks-base-dark);
  }

  & .kcc-option b {
    display: block;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-medium);
  }

  & .kcc-option span span {
    display: block;
    margin-top: 2px;
    font-size: var(--ks-font-size-s);
    line-height: 1.45;
    color: var(--ks-text-muted);
  }

  & .kcc-label {
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-text-muted);
  }

  & .kcc-chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ks-space-xs);
    margin-top: calc(var(--ks-space-sm) * -1);
  }

  & .kcc-chips code {
    padding: 2px 6px;
    font-family: ${"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"};
    font-size: 10.5px;
    color: var(--ks-neutral-light);
    background: var(--ks-base-dark);
    border: 1px solid var(--ks-input-item-border-color);
    border-radius: var(--ks-radius-md);
  }

  & .kcc-same {
    margin: 0;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }
`;function kS({item:e,entity:n}){var a;const r=kk(),[i,o]=t.useState(!1),[s,l]=t.useState(!1),[c,d]=t.useState(""),u=e.hasThumbnail()&&c!==e.thumbnail,[p,m]=t.useState(""),[h,f]=t.useState(!1),g=e.fullThumbnail(),v=Boolean(null==(a=window.kitstarter)?void 0:a.fullThumbs)&&!!g&&p!==g,{position:b,container:y}=gc(e=>e.position),{version:k}=_x(),w="v4"===k,{saved:x,toggle:E}=ZR(e),{fetchLabels:R,fetchConflicts:S,loading:C}=eS(),[$,N]=t.useState(null),[T,M]=t.useState(null),[z,L]=t.useState(!1),[A,O]=t.useState(null),[P,j]=t.useState([]),F=async(t,a)=>{if(!w)return B(t,a);if(i)return;o(!0);const r=await S(e,n,t);if(o(!1),null==r?void 0:r.labels.length)return L(!1),N(r),void M({rename:t,options:a});B(t,a)},B=async(t,a,r)=>{if(!i){o(!0);try{await dy(e,{position:b,containerId:y??(n.insertIntoSelection?vf():null),rename:t,classMode:r,syncLabels:null==a?void 0:a.syncLabels,block:null==a?void 0:a.block,onComplete:()=>{o(!1),L(!1),M(null),l(!0),setTimeout(()=>l(!1),1600)},onError:e=>{console.error("Import error:",e),o(!1),nf("Couldn't insert the template",e.message,7e3)}})}catch(s){console.error("Import error:",s),o(!1)}}};return React.createElement(xS,{to:`/${n.id}/${e.id}`,state:{backgroundLocation:r}},React.createElement("div",{className:"image__wrapper",onMouseEnter:()=>f(!0),onMouseLeave:()=>f(!1)},React.createElement("div",{className:"card__badges"},e.isNew()&&React.createElement(xw,null,"New"),React.createElement(QR,{template:e}),e.isUsingCode()&&React.createElement(xw,null,"CSS"),e.isUsingJS()&&React.createElement(xw,null,"JS")),React.createElement("figure",{className:v?"image__frame image__frame--full":"image__frame"},v?React.createElement(wS,{src:g,active:h,onError:()=>m(g)}):u?React.createElement("img",{src:e.thumbnail,alt:"",loading:"lazy",decoding:"async",onError:()=>d(e.thumbnail)}):React.createElement("div",{className:"card__no-image"},"No Preview"))),React.createElement("div",{className:"content__wrapper"},React.createElement("h5",{className:"card__title"},AR(e.name)),React.createElement("div",{className:"template__action"},ER(e)?React.createElement(React.Fragment,null,React.createElement(vw,{type:"button",className:"import__button",onClick:e=>{e.preventDefault(),e.stopPropagation(),F()},disabled:i},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 15V3"}),React.createElement("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),React.createElement("path",{d:"m7 10 5 5 5-5"})),i?"Inserting...":s?"Inserted":"Insert"),w?React.createElement(ES,{type:"button",title:"Insert & rename BEM classes","aria-label":"Insert and rename BEM classes",onClick:async t=>{t.preventDefault(),t.stopPropagation(),O(null),j([]),L(!0);const a=await R(e,n);j(a.components),O(iS(a.labels))}},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M17 3a2.828 2.828 0 0 1 4 4L7.5 20.5 3 21l.5-4.5Z"}))):React.createElement(ES,{type:"button",className:x?"is-saved":"",title:"Favorite","aria-label":"Favorite","aria-pressed":x,onClick:e=>{e.preventDefault(),e.stopPropagation(),E()}},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:x?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"})))):React.createElement(vw,{as:"a",$variant:"primary",$full:!0,className:"upgrade__button",href:"https://kitstarter.io/",target:"_blank",rel:"noreferrer",onClick:e=>e.stopPropagation()},"Upgrade"))),React.createElement(uS,{open:w&&z,layout:A,components:P,loading:C,inserting:i,onClose:()=>L(!1),onInsert:(e,t)=>F(e,t)}),React.createElement(fS,{open:null!==T,name:AR(e.name),conflicts:$,inserting:i,onClose:()=>M(null),onInsert:e=>B(null==T?void 0:T.rename,null==T?void 0:T.options,e)}))}function wS({src:e,active:n,onError:a}){const r=t.useRef(null),i=t.useRef(null),[o,s]=t.useState(0),[l,c]=t.useState(!1),d=t.useCallback(()=>{const e=r.current,t=i.current;if(!(e&&t&&t.naturalWidth&&e.clientHeight))return;const n=e.clientWidth*t.naturalHeight/t.naturalWidth;c(n<e.clientHeight-1),s(Math.max(0,Math.round(n-e.clientHeight)))},[]);t.useEffect(()=>{const e=r.current;if(!e||"undefined"==typeof ResizeObserver)return;const t=new ResizeObserver(()=>d());return t.observe(e),()=>t.disconnect()},[d]);const u=t.useMemo(()=>"function"==typeof window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,[]),p=n&&o>1&&!u,m=p?Math.max(1.2,o/170):Math.max(.5,o/600);return React.createElement("div",{ref:r,className:["full__box",l&&"is-short",o>1&&"has-more",p&&"is-scrolling"].filter(Boolean).join(" ")},React.createElement("img",{ref:i,src:e,alt:"",loading:"lazy",decoding:"async",onLoad:d,onError:a,style:{transform:`translateY(${p?-o:0}px)`,transitionDuration:`${m.toFixed(2)}s`}}),React.createElement("span",{className:"full__shade","aria-hidden":"true"}))}const xS=qh(cw)`
  display: block;
  will-change: transform, opacity;
  border: var(--ks-border);
  border-radius: 10px;
  overflow: hidden;
  background: var(--ks-base);
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--ks-base-ultra-light);
  }

  & .card__badges {
    position: absolute;
    top: 8px;
    right: 8px;
    display: flex;
    gap: 4px;
    z-index: 2;

  }

  & .card__no-image {
    color: var(--ks-neutral-light);
    font-size: var(--ks-font-size-m);
  }

  & > .image__wrapper {
    position: relative;
    display: grid;
    width: 100%;
    aspect-ratio: 3 / 2;
    /* The 2px inset that sets the media off from the card's edge */
    padding: 2px;
    overflow: hidden;
  }

  /*
   * The library site's .cp-card__frame: the whole screenshot sits on a mat
   * with 4% around it, so a plain export from the browser looks framed here
   * without being framed by hand first. Nothing is cropped — a tall section
   * shows narrower, centred on the mat.
   */
  & .image__frame {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    margin: 0;
    padding: 4%;
    background: var(--ks-base-light);
    border-radius: 7px;
    overflow: hidden;

    & img {
      display: block;
      width: auto;
      height: auto;
      max-width: 100%;
      max-height: 100%;
      min-width: 0;
      min-height: 0;
      object-fit: contain;
      border-radius: 4px;
    }
  }

  /* Full-width card: the same mat, the section filling it from the top. */
  & .image__frame.image__frame--full {
    display: block;
  }

  & .full__box {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: 4px;

    &.is-short {
      display: grid;
      align-items: center;
      border-radius: 0;
    }

    /* A short section sits centred: round the picture itself, as the framed thumbnails are. */
    &.is-short img {
      border-radius: 4px;
    }

    & img {
      display: block;
      width: 100%;
      height: auto;
      max-width: none;
      max-height: none;
      object-fit: fill;
      border-radius: 0;
      transition-property: transform;
      transition-timing-function: ease-in-out;
      will-change: transform;
    }
  }

  /* A soft shade at the foot while there is more of the section below. */
  & .full__shade {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 18%;
    background: linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.12));
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
  }

  & .full__box.has-more .full__shade {
    opacity: 1;
  }

  & .full__box.is-scrolling .full__shade {
    opacity: 0;
  }

  & > .content__wrapper {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-md);
    padding: var(--ks-space-md);

    & .card__title {
      margin: 0;
      flex: 1;
      line-height: 1.5;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: var(--ks-font-size-m);
      font-weight: var(--ks-font-weight-medium);
      color: var(--ks-text);
    }

    /* Button group — the actions read as one control, as in Etch */
    & .template__action {
      display: flex;
      gap: 0;

      /* .wireframe-card-button is its own rule in Etch: --e-light, and no
         weight of its own so it inherits. It is not a .ks-button. */
      & .import__button {
        color: var(--ks-text);
      }

      & .import__button,
      & .upgrade__button {
        font-weight: var(--ks-font-weight);
      }

      /* Insert and the favourite read as one control; Upgrade stands alone */
      & .import__button {
        flex: 1;
        border-radius: var(--ks-radius-lg) 0 0 var(--ks-radius-lg);
        border-right: none;
      }
    }
  }
`,ES=qh.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: var(--ks-space-xs) var(--ks-space-md);
  border-radius: 0 var(--ks-radius-lg) var(--ks-radius-lg) 0;
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;

  color: var(--ks-text);
  background: transparent;
  border: var(--ks-border);

  &:hover {
    background: var(--ks-base-light);
  }

  & svg {
    width: 10px;
    height: 10px;
  }

  /* Favourited: the heart fills, and the accent marks it at a glance in a
     grid where every other card's is an outline. */
  &.is-saved {
    color: var(--ks-primary);
  }
`;function _S(){return React.createElement(RS,null,React.createElement(Kl.div,{className:"load__image",initial:{opacity:.3},animate:{opacity:1},transition:{duration:1,repeat:1/0,repeatType:"reverse"}}),React.createElement("div",{className:"load__content"},React.createElement(Kl.div,{className:"load__text",initial:{opacity:.3},animate:{opacity:1},transition:{duration:1,repeat:1/0,repeatType:"reverse"}}),React.createElement(Kl.div,{className:"load__type",initial:{opacity:.3},animate:{opacity:1},transition:{duration:1,repeat:1/0,repeatType:"reverse"}})))}const RS=qh.div`
  position: relative;
  border: var(--ks-border);
  border-radius: 10px;
  background: var(--ks-base);
  overflow: hidden;
  padding: 2px;

  & .load__image {
    box-sizing: border-box;
    width: 100%;
    aspect-ratio: 3 / 2;
    border-radius: var(--ks-radius-lg);
    background: var(--ks-base-light);
  }

  & .load__content {
    display: flex;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    padding: var(--ks-space-md) var(--ks-space-sm);

    & .load__text {
      width: 55%;
      height: 14px;
      border-radius: 7px;
      background: var(--ks-base-light);
    }

    & .load__type {
      width: 22%;
      height: 14px;
      border-radius: 7px;
      background: var(--ks-base-light);
    }
  }
`,SS=qh.div`
  position: relative;
`,CS=qh.div.withConfig({shouldForwardProp:e=>"grid"!==e})`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--ks-space-xl);
  padding: var(--ks-space-md);
  align-content: start;
`;class $S{constructor(e){__publicField(this,"id"),__publicField(this,"name"),__publicField(this,"description"),__publicField(this,"categories"),__publicField(this,"tags"),__publicField(this,"date"),__publicField(this,"thumbnail"),__publicField(this,"preview_full"),__publicField(this,"type"),__publicField(this,"template_type"),__publicField(this,"preview_type"),__publicField(this,"preview_position"),__publicField(this,"using_code"),__publicField(this,"using_pro"),__publicField(this,"interaction"),__publicField(this,"uncommon"),__publicField(this,"bentoGrid"),__publicField(this,"using_woo"),__publicField(this,"using_gsap"),__publicField(this,"using_js"),__publicField(this,"using_video"),__publicField(this,"using_bg_video"),__publicField(this,"dynamic"),__publicField(this,"preview"),__publicField(this,"saved"),this.id=e.id,this.name=e.name,this.description=e.description,this.categories=e.categories,this.tags=e.tags??[],this.date=e.date??"",this.thumbnail=e.thumbnail,this.preview_full=e.preview_full??"",this.type=e.type,this.template_type=e.template_type,this.preview_type=e.preview_type,this.preview_position=e.preview_position,this.using_code=e.using_code,this.using_pro=e.using_pro,this.interaction=e.interaction,this.uncommon=e.uncommon,this.bentoGrid=e.bentoGrid,this.using_woo=e.using_woo,this.using_gsap=e.using_gsap,this.using_js=e.using_js,this.using_video=Boolean(e.using_video),this.using_bg_video=Boolean(e.using_bg_video),this.dynamic=Boolean(e.dynamic),this.preview=e.preview;const t=window.kitstarter.savedElements.find(e=>parseInt(e)===parseInt(this.id));this.saved=!!t}static fromJson(e){return new $S(e)}static fromJsonArray(e){return e.map($S.fromJson)}getTemplateType(){return this.template_type}getPreviewPosition(){return this.preview_position}isNew(){return!!this.date&&(Date.now()-Date.parse(this.date))/864e5<30}hasThumbnail(){return!!this.thumbnail&&!this.thumbnail.includes("placeholder.png")}fullThumbnail(){return this.preview_full||(this.hasThumbnail()?this.thumbnail:"")}isUsingCode(){return this.using_code}isUsingPro(){return this.using_pro}isInteraction(){return this.interaction}isUncommon(){return this.uncommon}isBentoGrid(){return this.bentoGrid}isUsingWoo(){return this.using_woo}isUsingGSAP(){return this.using_gsap}isUsingJS(){return this.using_js}isUsingVideo(){return this.using_video}isUsingBgVideo(){return this.using_bg_video}isDynamic(){return this.dynamic}getPreviewUrl(){return this.preview}async getComponent(e,t){let n=this.type.replace("_","-");return"single"===n&&(n="pages"),await window.jQuery.post(window.kitstarter.ajaxUrl,{nonce:window.kitstarter.ajaxNonce,action:"kitstarter_get_template_data",id:this.id,entity:n,rename:e&&Object.keys(e).length?JSON.stringify(e):void 0,class_mode:t&&"keep"!==t?t:void 0,class_labels:JSON.stringify(mf()),library:My.getState().library.version})}isSaved(){return this.saved}}function NS(e){const t={};return Object.keys(e).forEach(n=>{const a=e[n];if(null!=a&&""!==a&&"all"!==a)if(Array.isArray(a)){if(0===a.length)return;t[n]=a.join(",")}else!1===a&&"saved"!==n||(t[n]=a)}),t}function TS(e){return e.trim().toLowerCase().split(/\s+/).filter(Boolean)}function MS(e,t){if(0===t.length)return!0;const n=e.toLowerCase();return t.every(e=>n.includes(e))}function zS(e,t,n){const a=e.toLowerCase();if(a===t)return 0;if(a.startsWith(t))return 1;if(a.includes(t))return 2;const r=n.filter(e=>{return new RegExp(`\\b${t=e,t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`).test(a);var t}).length;return n.length-r+3}function LS(e,t,n,a){return zS(e,n,a)-zS(t,n,a)}function AS(e){const t=/^(.*?)(\d+)\s*$/.exec(e.trim());return t?[t[1].trim().toLowerCase(),Number(t[2])]:null}function OS(e){const{search:n,filters:a,activeCategory:r}=gc(e=>e.search),{version:i}=_x(),{tags:o,templateType:s,saved:l,animated:c,interactive:d,bentoGrid:u}=a,{data:p}=xR(e),m=t.useMemo(()=>new Set(p.filter(e=>/accordion|tabs?\b|slider|mega.?menu/i.test(`${e.slug??""} ${e.name}`)).map(e=>e.term_id)),[p]),{data:h}=_d({queryKey:[Rx,e.id,i],queryFn:()=>gR.get(`${e.id}/categories`).then(e=>{var t;return(null==(t=null==e?void 0:e.data)?void 0:t.data)??[]})}),f=t.useMemo(()=>TR(h??[]),[h]),g=(v=[e.id],`ks_lib_v1_${fR()}_${JSON.stringify(v)}`);var v;const{data:b,isLoading:y}=_d({queryKey:[e.listKey,"library",i],staleTime:0,refetchOnWindowFocus:!0,queryFn:async()=>{var t;const n=await gR.get(`/${e.id}`,{params:NS({per_page:1e3,page:1})}),a=(null==(t=null==n?void 0:n.data)?void 0:t.data)??[];return function(e,t){try{sessionStorage.setItem(e,JSON.stringify(t))}catch{}}(g,a),{data:$S.fromJsonArray(a)}},initialData:()=>{const e=function(e){try{const t=sessionStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}}(g);return e?{data:$S.fromJsonArray(e)}:void 0},initialDataUpdatedAt:0}),k=null==b?void 0:b.data,w=!k&&y,x=t.useMemo(()=>{if(!k)return[];const e=n.trim().toLowerCase(),t=TS(e),a=(window.kitstarter.savedElements??[]).map(String),i=new Set(r?function(e,t){if(!e.byId.has(t))return[t];const n=[t],a=[t];for(;a.length;){const t=a.shift();for(const r of e.childrenOf.get(t)??[])n.push(r.id),a.push(r.id)}return n}(f,Number(r)):[]),p=k.filter(e=>{var n,p;return!(r&&!(null==(n=e.categories)?void 0:n.some(e=>i.has(e))))&&(!!MS(e.name,t)&&(!(o.length>0&&!o.some(t=>{var n;return null==(n=e.tags)?void 0:n.includes(Number(t))}))&&(("free"!==s||"free"===e.template_type)&&(!(l&&!a.includes(String(e.id)))&&(!(c&&!e.isUncommon())&&(!(d&&!e.isInteraction()&&!(null==(p=e.tags)?void 0:p.some(e=>m.has(Number(e)))))&&!(u&&!e.isBentoGrid())))))))});return t.length>0?[...p].sort((n,a)=>{const r=LS(n.name,a.name,e,t);return 0!==r?r:Number(a.id)-Number(n.id)}):function(e){const t=[...e].sort((e,t)=>Number(t.id)-Number(e.id)),n=new Map;t.forEach((e,t)=>{const a=AS(e.name);if(!a)return;const r=n.get(a[0])??[];r.push(t),n.set(a[0],r)});const a=[...t];for(const r of n.values()){if(r.length<2)continue;const e=r.map(e=>t[e]).sort((e,t)=>{var n,a;return((null==(n=AS(t.name))?void 0:n[1])??0)-((null==(a=AS(e.name))?void 0:a[1])??0)});r.forEach((t,n)=>{a[t]=e[n]})}return a}(p)},[k,r,f,n,o,s,l,c,d,m,u]),[E,R]=t.useState(16);t.useEffect(()=>{var e;R(16),null==(e=Kx())||e.scrollTo({top:0})},[e.id,r,n,a,f]);const S=t.useMemo(()=>x.slice(0,E),[x,E]),C=E<x.length;return t.useEffect(()=>{if(!C)return;const e=Kx();if(!e)return;let t=null;const n=()=>{const{scrollTop:t,scrollHeight:n,clientHeight:a}=e;n-t-a>300||R(e=>e+16)},a=()=>{t||(t=requestAnimationFrame(()=>{t=null,n()}))};return n(),e.addEventListener("scroll",a,{passive:!0}),()=>{e.removeEventListener("scroll",a),t&&cancelAnimationFrame(t)}},[C,x.length]),{items:S,total:x.length,isLoading:w,hasMore:C,allIds:t.useMemo(()=>x.map(e=>String(e.id)),[x])}}let PS=[];function jS(e){PS=e}function FS({entity:e}){const n=mc(),{items:a,isLoading:r,allIds:i}=OS(e);t.useEffect(()=>()=>{n(Ey())},[n]),t.useEffect(()=>(jS(i),()=>jS([])),[i]);const o=!r&&0===a.length;return React.createElement(Dx,null,React.createElement(YR,{entity:e}),React.createElement(qr,{mode:"wait"},o?React.createElement(Wx,{onReset:()=>n(Ey())}):r?React.createElement(SS,null,React.createElement(CS,{key:"loading"},Array.from({length:8}).map((e,t)=>React.createElement(_S,{key:`skeleton-${t}`})))):React.createElement(SS,null,React.createElement(CS,null,a.map(t=>React.createElement(kS,{key:t.id,item:t,entity:e}))))))}const BS=t.lazy(()=>Mf(()=>Promise.resolve().then(()=>FO))),DS=t.lazy(()=>Mf(()=>Promise.resolve().then(()=>YO))),IS=t.lazy(()=>Mf(()=>Promise.resolve().then(()=>cP)));function VS(){const e=kk(),n=e.state,a=(null==n?void 0:n.backgroundLocation)||e,{version:r}=_x(),i=Ox(r),o=gc(e=>e.modal.tab),s=(o&&i.some(e=>e.id===o)?o:null)??(i.length>0?i[0].id:"blocks"),l=a.pathname.split("/")[1],c=Boolean(l)&&!function(e,t){var n;const a=Nx(e);if(!a)return!1;const r=t??("v4"===(null==(n=window.kitstarter)?void 0:n.editorVersion)?"v4":"v3");return!a.editorVersion||a.editorVersion===r}(l,r),d=Sk([{element:t.createElement(Bx,null),children:[{path:"/",element:t.createElement(jk,{to:`/${s}`,replace:!0})},...$x.map(e=>({path:`/${e.id}`,element:"icons"===e.kind?t.createElement(t.Suspense,{fallback:null},t.createElement(DS,null)):"builder"===e.kind?t.createElement(t.Suspense,{fallback:null},t.createElement(IS,null)):t.createElement(FS,{entity:e})}))]}],a);return c?t.createElement(jk,{to:`/${s}`,replace:!0}):t.createElement(t.Fragment,null,d,t.createElement(qr,null,(null==n?void 0:n.backgroundLocation)&&t.createElement(Dk,{location:e,key:"preview-routes"},t.createElement(Fk,{path:"/:type/:id",element:t.createElement(t.Suspense,{fallback:null},t.createElement(BS,null))}))))}const WS="kitstarter-builder-button",US="e-collection-loop-item";function GS(e){if(e.querySelector(`.${WS}`))return;const t=function(e){const t=e.createElement("div");return t.className=`elementor-add-section-area-button ${WS}`,t.setAttribute("title","Kitstarter"),t.setAttribute("role","button"),t.setAttribute("aria-label","Kitstarter"),t.innerHTML=Ae,t}(e.ownerDocument),n=e.querySelector(".elementor-add-section-drag-title");n?e.insertBefore(t,n):e.appendChild(t)}function HS(e){e.querySelectorAll(".elementor-add-new-section").forEach(GS)}function KS(e){return 1===e.nodeType}let qS=null,JS=0;function YS(){const{open:e}=gc(e=>e.modal),n=mc(),a=t.useRef(!1);return t.useEffect(()=>{const e=e=>{var t,a;e.preventDefault(),n(py(!0));const r=function(e){var t,n,a,r,i,o,s;const l=e.closest(`[data-element_type="${US}"], .elementor-element-${US}`),c=(null==l?void 0:l.dataset.id)??(null==(t=e.closest("[data-id]"))?void 0:t.dataset.id)??null;if(!c)return null;const d=null==(a=null==(n=window.elementor)?void 0:n.getContainer)?void 0:a.call(n,c);if(!d)return null;let u=d,p=null,m=c;for(;u;){const e=(null==(i=null==(r=u.model)?void 0:r.get)?void 0:i.call(r,"widgetType"))||(null==(s=null==(o=u.model)?void 0:o.get)?void 0:s.call(o,"elType"));if(e===US&&(m=u.id),"e-collection-loop"===e){p=u.id;break}u=u.parent}return p?{itemId:m,loopId:p}:null}(e.target);if(r)return function(e,t){var n,a,r;null==(r=null==(a=null==(n=window.elementorV2)?void 0:n.editorElements)?void 0:a.selectElement)||r.call(a,e),window.dispatchEvent(new CustomEvent("elementor/loop-edit-mode/request-enter",{detail:{loopId:t,activeItemId:e}}))}(r.itemId,r.loopId),n(vy(r.itemId)),n(gy(void 0)),void n(my("components"));n(vy(null)),n(my(Mx()));const i=e.target.closest(".elementor-add-section"),o=null==i?void 0:i.nextElementSibling;let s;if(null==(t=null==o?void 0:o.dataset)?void 0:t.id){const e=window.elementor.getContainer(o.dataset.id);(null==(a=null==e?void 0:e.parent)?void 0:a.children)&&(s=e.parent.children.indexOf(e))}n(gy(s))};return window.elementor.on("preview:loaded",()=>{window.elementor.$preview.contents().on("click",".kitstarter-builder-button",e)}),()=>{window.elementor.$preview.contents().off("click",".kitstarter-builder-button",e)}},[n]),t.useEffect(()=>{if(!e)return;const t=e=>{"Escape"===e.key&&n(py(!1))};return document.addEventListener("keydown",t),()=>document.removeEventListener("keydown",t)},[e,n]),{open:e,setOpen:e=>{!1===e&&(a.current=!0),n(py(e))}}}const XS=qh(Kl.div)`
  /* A floating window: rounded, fully bordered, lifted off the editor. Left,
     top, width and height are owned by usePanelFloat via inline styles. */
  position: fixed;
  width: var(--ks-panel-width);
  min-width: var(--ks-panel-min-width);
  max-width: 100vw;
  background-color: var(--ks-base);
  border: var(--ks-border);
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  transform-origin: center center;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;

  /* Type baseline — Etch's interface font at its 500 UI weight, so nothing
     falls back to the host admin font or a browser-default bold heading. */
  font-family: var(--ks-font);
  font-size: var(--ks-font-size-m);
  font-weight: var(--ks-font-weight);
  line-height: var(--ks-text-line-height);
  color: var(--ks-text);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  & *,
  & button,
  & input,
  & textarea,
  & select {
    font-family: inherit;
  }

  & h1,
  & h2,
  & h3,
  & h4,
  & h5,
  & h6 {
    margin: 0;
    font-weight: var(--ks-font-weight);
  }

  &.is-dragging {
    transition: none;
    opacity: 0.92;
  }

  &.is-resizing-height {
    transition: none;
    user-select: none;
  }

  &.is-resizing-height * {
    user-select: none;
    pointer-events: none;
  }

  &.is-resizing-height .ks-resize-handle-bottom {
    pointer-events: auto;
  }

  /* Keyboard focus — ring on Tab only, never on mouse click */
  :focus {
    outline: none;
  }

  &:not(.ks-keyboard-nav) :focus-visible {
    outline: none;
  }

  &.ks-keyboard-nav :focus-visible {
    outline: 1px solid var(--ks-focus);
    outline-offset: -1px;
  }
`,QS=qh.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 8px;
  cursor: ew-resize;
  user-select: none;
  touch-action: none;
  z-index: 999;

  &::after {
    --ks-resize-color: color-mix(in srgb, var(--ks-primary), transparent 40%);
    --ks-resize-fade: max(60px, 15%);
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    width: 1px;
    background: linear-gradient(
      to bottom,
      transparent 0,
      var(--ks-resize-color) var(--ks-resize-fade),
      var(--ks-resize-color) calc(100% - var(--ks-resize-fade)),
      transparent 100%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  &:hover::after,
  .is-resizing &::after {
    opacity: 1;
  }
`,ZS=qh.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 10px;
  cursor: ns-resize;
  z-index: 11;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  user-select: none;
  touch-action: none;
  background: transparent;
  transition: background 0.2s ease;

  &:hover,
  .is-resizing-height & {
    background: linear-gradient(
      to top,
      color-mix(in srgb, var(--ks-text), transparent 92%) 0%,
      transparent 100%
    );
  }

  & .ks-resize-grip-bottom {
    width: 32px;
    height: 3px;
    background: color-mix(in srgb, var(--ks-text), transparent 70%);
    border-radius: 2px;
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  &:hover .ks-resize-grip-bottom,
  .is-resizing-height & .ks-resize-grip-bottom {
    opacity: 1;
  }

  &::after {
    --ks-resize-color: color-mix(in srgb, var(--ks-primary), transparent 40%);
    --ks-resize-fade: max(60px, 15%);
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background: linear-gradient(
      to right,
      transparent 0,
      var(--ks-resize-color) var(--ks-resize-fade),
      var(--ks-resize-color) calc(100% - var(--ks-resize-fade)),
      transparent 100%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  &:hover::after,
  .is-resizing-height &::after {
    opacity: 1;
  }
`,eC=qh.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--ks-space-md);
  border-bottom: var(--ks-border);
  flex-shrink: 0;
  cursor: grab;
  user-select: none;
  touch-action: none;

  .is-dragging & {
    cursor: grabbing;
  }

  & .ks-panel-title {
    margin: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-strong);
    text-transform: uppercase;
    color: var(--ks-text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .ks-panel-header-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }
`,tC=qh.div`
  /* The whole column scrolls as one, as in Etch: the post-type tabs and the
     search row scroll away and only the category row sticks to the top. */
  overflow-y: auto;
  overflow-x: hidden;
  min-height: 0;
  flex: 1;
  padding: 0;
  position: relative;

  /* Without this the browser anchors on the last element and shifts scrollTop
     by the height of whatever is appended, pinning the view to the bottom of an
     infinite list and pulling page after page. */
  overflow-anchor: none;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }

  & p {
    color: var(--ks-text-muted);
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
  }
`,nC=qh.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 999;
  overflow: hidden;

  & > * {
    pointer-events: auto;
  }
`,aC="kitstarter/palette",rC="kitstarter-palette-chord";function iC(){try{return"alt"===localStorage.getItem(rC)?"alt":"cmd"}catch{return"cmd"}}let oC=null;function sC(){var e,t;const n=null==(t=null==(e=window.$e)?void 0:e.shortcuts)?void 0:t.handlers;if(n){if("cmd"===iC()){const e=n["ctrl+k"];return void(Array.isArray(e)&&e.length>0&&(oC=[...oC??[],...e],n["ctrl+k"]=[]))}oC&&(n["ctrl+k"]=[...n["ctrl+k"]??[],...oC],oC=null)}}let lC=null;function cC(e){var t;return("k"===(null==(t=e.key)?void 0:t.toLowerCase())||"KeyK"===e.code)&&(!(!e.metaKey&&!e.ctrlKey)&&(!!e.altKey||"cmd"===iC()&&!function(e){var t,n;const a=e.target;return!(null==(t=null==a?void 0:a.closest)?void 0:t.call(a,"[data-kitstarter-palette]"))&&Boolean(null==(n=null==a?void 0:a.closest)?void 0:n.call(a,'[contenteditable=""], [contenteditable="true"]'))}(e)))}function dC(){const e=new Set,t=e=>{const t=function(e){return("Enter"===e.key||"Enter"===e.code)&&(e.metaKey||e.ctrlKey)}(e);if(!t&&!cC(e))return;const n=vf(),a=of().length;if(t&&!n&&a<2)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();const r={scope:t?"classes":"widgets",elementId:n};lC=r,window.dispatchEvent(new CustomEvent(aC,{detail:r}))},n=n=>{n&&!e.has(n)&&(n.addEventListener("keydown",t,!0),e.add(n))},a=(e,t=0)=>{t>3||e.querySelectorAll("iframe").forEach(e=>{try{const r=e.contentDocument;n(r),n(e.contentWindow),r&&a(r,t+1)}catch{}})},r=()=>{n(document),n(window),a(document)};r(),sC(),window.setInterval(()=>{r(),sC()},1e3);let i=!0;const o=()=>{i=!1};document.addEventListener("pointerdown",o,{once:!0}),document.addEventListener("keydown",o,{once:!0}),[0,400,1200,2500,4e3].forEach(e=>window.setTimeout(()=>{i&&function(){const e=document.activeElement;if(e instanceof HTMLIFrameElement){try{if(e.contentDocument)return}catch{}e.blur(),window.focus()}}()},e)),window.kitstarterPalette={open:()=>{lC={scope:"widgets",elementId:vf()},window.dispatchEvent(new CustomEvent(aC,{detail:lC}))},debug:()=>{const t=document.activeElement,n=t=>({id:t.id||null,src:(t.getAttribute("src")||"").slice(0,60),reachable:(()=>{try{return Boolean(t.contentDocument)}catch{return!1}})(),listening:(()=>{try{return e.has(t.contentDocument)}catch{return!1}})()});return{bound:e.size,pending:lC,focusedTag:(null==t?void 0:t.tagName)??null,focusedFrame:t instanceof HTMLIFrameElement?n(t):null,frames:Array.from(document.querySelectorAll("iframe")).map(n)}}}}function uC(){const[e,n]=t.useState(!1),{version:a,available:r,setVersion:i}=_x(),[o,s]=t.useState(()=>"cmd"===iC());return React.createElement(React.Fragment,null,React.createElement(bw,{type:"button","aria-label":"Settings",title:"Settings",onClick:()=>n(!0)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),React.createElement("circle",{cx:"12",cy:"12",r:"3"}))),React.createElement(kx,{open:e,title:"Settings",autoHeight:!0,onClose:()=>n(!1)},React.createElement(pC,null,React.createElement("div",{className:"ks-settings-section"},React.createElement("div",{className:"ks-settings-section__header"},React.createElement("h5",null,"Template library"),React.createElement("p",null,r?"Switch between the Elementor 3 and Elementor 4 template libraries.":"This site's Elementor version can't use Elementor 4 templates yet, so only the Elementor 3 library is available.")),React.createElement("div",{className:"ks-settings-section__actions"},React.createElement(Uw,{ariaLabel:"Template library",value:r?a:"v3",options:[{value:"v3",label:"Elementor 3"},{value:"v4",label:"Elementor 4"}],onChange:e=>r&&i(e)}))),React.createElement("div",{className:"ks-settings-section"},React.createElement("div",{className:"ks-settings-section__row"},React.createElement("div",{className:"ks-settings-section__header"},React.createElement("h5",null,"Open the palette with ⌘K"),React.createElement("p",null,"⌥⌘K always works. Turning this on adds plain ⌘K, which Elementor otherwise uses for Site Settings — except while you are typing, where it stays Elementor's link shortcut.")),React.createElement(_w,{checked:o,onChange:e=>{s(e),function(e){try{localStorage.setItem(rC,e)}catch{}}(e?"cmd":"alt"),sC()},label:"Open the palette with Command K"}))))))}const pC=qh.div`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-md);

  & .ks-settings-section {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-sm);
    padding: var(--ks-space-md);
    background: var(--ks-base-light);
    border: 1px solid var(--ks-input-item-border-color);
    border-radius: var(--ks-radius-md);
  }

  & .ks-settings-section__header h5 {
    margin: 0 0 4px;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: var(--ks-neutral-light);
  }

  & .ks-settings-section__header p {
    margin: 0;
    font-size: 12px;
    line-height: 1.5;
    color: var(--ks-text);
  }

  & .ks-settings-section__actions {
    display: flex;
    justify-content: flex-end;
  }

  /* A toggle is small enough to sit beside its label rather than under it. */
  & .ks-settings-section__row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--ks-space-md);
  }

  & .ks-settings-section__row .ks-settings-section__header {
    flex: 1;
    min-width: 0;
  }
`,mC=t.forwardRef((e,t)=>{const{setOpen:n}=YS();return React.createElement(eC,{ref:t,className:"ks-panel-header"},React.createElement("h3",{className:"ks-panel-title"},"Kitstarter"),React.createElement("div",{className:"ks-panel-header-actions"},React.createElement(uC,null),React.createElement(bw,{type:"button","aria-label":"Close panel",title:"Close",onClick:()=>n(!1)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"})))))});mC.displayName="PanelHeader";const hC={xmlns:"http://www.w3.org/2000/svg",width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},fC={blocks:()=>React.createElement("svg",{...hC},React.createElement("path",{d:"M7 2h10"}),React.createElement("path",{d:"M5 6h14"}),React.createElement("rect",{width:"18",height:"12",x:"3",y:"10",rx:"2"})),pages:()=>React.createElement("svg",{...hC},React.createElement("rect",{width:"18",height:"7",x:"3",y:"3",rx:"1"}),React.createElement("rect",{width:"9",height:"7",x:"3",y:"14",rx:"1"}),React.createElement("rect",{width:"5",height:"7",x:"16",y:"14",rx:"1"})),commerce:()=>React.createElement("svg",{...hC},React.createElement("path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}),React.createElement("path",{d:"M3 6h18"}),React.createElement("path",{d:"M16 10a4 4 0 0 1-8 0"})),popups:()=>React.createElement("svg",{...hC},React.createElement("rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}),React.createElement("path",{d:"M2 9h20"}),React.createElement("path",{d:"M6 6.01V6"})),icons:()=>React.createElement("svg",{...hC},React.createElement("path",{d:"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"}),React.createElement("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}),React.createElement("circle",{cx:"17.5",cy:"17.5",r:"3.5"})),components:()=>React.createElement("svg",{...hC},React.createElement("path",{d:"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}),React.createElement("path",{d:"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"}),React.createElement("path",{d:"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"}),React.createElement("path",{d:"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"})),builder:()=>React.createElement("svg",{...hC},React.createElement("path",{d:"M10 15h4"}),React.createElement("path",{d:"m14.817 10.995-.971-1.45 1.034-1.232a2 2 0 0 0-2.025-3.238l-1.82.364L9.91 3.885a2 2 0 0 0-3.625.748L6.141 6.55l-1.725.426a2 2 0 0 0-.19 3.756l.657.27"}),React.createElement("path",{d:"m18.822 10.995 2.26-5.38a1 1 0 0 0-.557-1.318L16.954 2.9a1 1 0 0 0-1.281.533l-.924 2.122"}),React.createElement("path",{d:"M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"})),"landing-pages":()=>React.createElement("svg",{...hC},React.createElement("rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}),React.createElement("path",{d:"M3 9h18"}),React.createElement("path",{d:"M9 21V9"}))};function gC(){return React.createElement("svg",{...hC},React.createElement("rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}),React.createElement("path",{d:"M3 9h18"}))}function vC(){const e=kk(),{version:n}=_x(),a=Ox(n),r=t.useRef([]),i=e.pathname.split("/")[1],o=Math.max(0,a.findIndex(e=>e.group?Px(e.group,n).some(e=>e.id===i):e.id===i));return React.createElement(bC,{role:"tablist","aria-label":"Content type"},a.map((e,t)=>{const n=t===o,i=fC[e.id]??gC;return React.createElement(yC,{key:e.id,to:`/${e.id}`,ref:e=>{r.current[t]=e},role:"tab",title:e.name,"aria-selected":n,tabIndex:n?0:-1,className:n?"active":"",onKeyDown:e=>((e,t)=>{var n,i;const o=a.length-1;let s=null;if("ArrowRight"===e.key)s=t===o?0:t+1;else if("ArrowLeft"===e.key)s=0===t?o:t-1;else if("Home"===e.key)s=0;else{if("End"!==e.key)return;s=o}e.preventDefault(),null==(n=r.current[s])||n.focus(),null==(i=r.current[s])||i.click()})(e,t)},React.createElement(i,null),React.createElement("span",null,e.name))}))}const bC=qh.div`
  display: flex;
  gap: 8px;
  padding: var(--ks-space-md);
  border-bottom: var(--ks-border);
  background: var(--ks-base);
  overflow-x: auto;
  scrollbar-width: none;
  container-type: inline-size;
  flex-shrink: 0;

  &::-webkit-scrollbar {
    display: none;
  }
`,yC=qh(cw)`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 6px 12px;
  font-size: var(--ks-font-size-m);
  font-weight: var(--ks-font-weight-medium);
  color: var(--ks-neutral-light);
  background: transparent;
  border: var(--ks-border);
  border-radius: var(--ks-radius-lg);
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    background: var(--ks-base-light);
  }

  &.active {
    background: var(--ks-base-light);
    color: var(--ks-neutral-ultra-light);
  }

  & svg {
    display: block;
    flex-shrink: 0;
  }

  & span {
    display: block;
  }

  /* Narrow panel — icon-only, native title attribute provides the tooltip */
  @container (width < 340px) {
    padding: 6px;
    gap: 0;

    & svg {
      margin-right: 0 !important;
    }

    & span {
      display: none;
    }
  }
`;function kC(e){try{return localStorage.getItem(e)}catch{return null}}function wC(e,t){try{localStorage.setItem(e,t)}catch{}}function xC(e="kitstarter-panel",n=0,a=340){const r=(e=>({left:`${e}-left`,top:`${e}-top`,width:`${e}-width`,height:`${e}-height`}))(e),i=t.useRef(null),o=t.useRef(null),s=t.useRef(null),l=t.useRef(null),c=t.useCallback(()=>{const e=i.current;if(!e)return;const t=parseFloat(e.style.left)||0,n=parseFloat(e.style.top)||0;e.style.left=`${Math.max(50-e.offsetWidth,Math.min(window.innerWidth-e.offsetWidth,t))}px`,e.style.top=`${Math.max(0,Math.min(window.innerHeight-e.offsetHeight,n))}px`},[]);return t.useEffect(()=>{const e=i.current;if(!e)return;const t=function(e=0){if(Jh())return{left:Math.max(20,window.innerWidth-380),top:52};const t=document.querySelector("#elementor-panel");return{left:((null==t?void 0:t.getBoundingClientRect().width)||300)+20+e,top:40+e}}(n),o=window.innerHeight,s=parseFloat(kC(r.width)||""),l=parseFloat(kC(r.height)||""),d=parseFloat(kC(r.left)||""),u=parseFloat(kC(r.top)||"");e.style.width=`${Number.isNaN(s)?a:Math.max(335,s)}px`,e.style.height=`${Number.isNaN(l)?Math.min(800,o-60):Math.max(200,Math.min(o-40,l))}px`,e.style.left=`${Number.isNaN(d)?t.left:d}px`,e.style.top=`${Number.isNaN(u)?t.top:u}px`,c()},[c]),t.useEffect(()=>{const e=()=>c();return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[c]),t.useEffect(()=>{const e=i.current,t=o.current;if(!e||!t)return;let n=!1,a=!1,s=0,l=0,c=0,d=0;const u=e=>{document.querySelectorAll("iframe").forEach(t=>{null===e?t.style.removeProperty("pointer-events"):t.style.pointerEvents=e})},p=t=>{if(!n)return;t.preventDefault();const r=t.clientX-s,i=t.clientY-l;if(!a){if(Math.hypot(r,i)<6)return;a=!0,e.classList.add("is-dragging"),document.body.style.userSelect="none",u("none")}const o=(p=c+r,m=d+i,{left:Math.max(50-e.offsetWidth,Math.min(window.innerWidth-e.offsetWidth,p)),top:Math.max(0,Math.min(window.innerHeight-e.offsetHeight,m))});var p,m;e.style.left=`${o.left}px`,e.style.top=`${o.top}px`},m=i=>{var o;n&&(n=!1,e.classList.remove("is-dragging"),document.removeEventListener("pointermove",p),document.removeEventListener("pointerup",m),document.removeEventListener("pointercancel",m),u(null),document.body.style.userSelect="",(null==(o=t.hasPointerCapture)?void 0:o.call(t,i.pointerId))&&t.releasePointerCapture(i.pointerId),a&&(wC(r.left,String(parseFloat(e.style.left)||0)),wC(r.top,String(parseFloat(e.style.top)||0))))},h=r=>{if(0!==r.button)return;const i=r.target;if(i.closest("button")||i.closest("input"))return;const o=e.getBoundingClientRect();n=!0,a=!1,s=r.clientX,l=r.clientY,c=o.left,d=o.top,t.setPointerCapture(r.pointerId),document.addEventListener("pointermove",p),document.addEventListener("pointerup",m),document.addEventListener("pointercancel",m)};return t.addEventListener("pointerdown",h),()=>{t.removeEventListener("pointerdown",h),document.removeEventListener("pointermove",p),document.removeEventListener("pointerup",m),document.removeEventListener("pointercancel",m),u(null)}},[]),t.useEffect(()=>{const e=i.current,t=s.current;if(!e||!t)return;let n=!1,a=0,o=0,l=null;const c=r=>{n=!0,a=r.clientX,o=e.offsetWidth,t.setPointerCapture(r.pointerId),e.classList.add("is-resizing"),document.body.style.cursor="ew-resize",document.body.style.userSelect="none",r.preventDefault(),r.stopPropagation()},d=t=>{if(!n)return;l&&cancelAnimationFrame(l);const r=t.clientX;l=requestAnimationFrame(()=>{e.style.width=`${Math.max(335,Math.min(o+(r-a),920))}px`}),t.preventDefault(),t.stopPropagation()},u=a=>{n&&(n=!1,t.hasPointerCapture(a.pointerId)&&t.releasePointerCapture(a.pointerId),e.classList.remove("is-resizing"),document.body.style.cursor="",document.body.style.userSelect="",l&&(cancelAnimationFrame(l),l=null),wC(r.width,String(e.offsetWidth)),a.preventDefault(),a.stopPropagation())};return t.addEventListener("pointerdown",c),t.addEventListener("pointermove",d),t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u),()=>{t.removeEventListener("pointerdown",c),t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",u),t.removeEventListener("pointercancel",u)}},[]),t.useEffect(()=>{const e=i.current,t=l.current;if(!e||!t)return;let n=!1,a=0,o=0;const s=r=>{n=!0,a=r.clientY,o=e.offsetHeight,t.setPointerCapture(r.pointerId),e.classList.add("is-resizing-height"),document.body.style.userSelect="none",r.preventDefault(),r.stopPropagation()},c=t=>{if(!n)return;const r=parseFloat(e.style.top)||0,i=Math.max(200,window.innerHeight-r-10);e.style.height=`${Math.max(200,Math.min(i,o+(t.clientY-a)))}px`,t.preventDefault()},d=a=>{n&&(n=!1,t.hasPointerCapture(a.pointerId)&&t.releasePointerCapture(a.pointerId),e.classList.remove("is-resizing-height"),document.body.style.userSelect="",wC(r.height,String(e.offsetHeight)),a.preventDefault())};return t.addEventListener("pointerdown",s),t.addEventListener("pointermove",c),t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d),()=>{t.removeEventListener("pointerdown",s),t.removeEventListener("pointermove",c),t.removeEventListener("pointerup",d),t.removeEventListener("pointercancel",d)}},[]),{panelRef:i,headerRef:o,widthHandleRef:s,heightHandleRef:l}}function EC(){const{panelRef:e,headerRef:n,widthHandleRef:a,heightHandleRef:r}=xC();return t.useEffect(()=>{const t=e.current;if(!t)return;const n=e=>{"Tab"===e.key&&t.classList.add("ks-keyboard-nav")},a=()=>t.classList.remove("ks-keyboard-nav");return t.addEventListener("keydown",n),t.addEventListener("mousedown",a),()=>{t.removeEventListener("keydown",n),t.removeEventListener("mousedown",a)}},[e]),React.createElement(XS,{id:"kitstarter-panel",ref:e,initial:{opacity:0,scale:.96},animate:{opacity:1,scale:1},exit:{opacity:0,scale:.96},transition:{duration:.25,ease:[.22,1,.36,1]}},React.createElement(QS,{ref:a,className:"ks-resize-handle",title:"Drag to resize width"}),React.createElement(ZS,{ref:r,className:"ks-resize-handle-bottom",title:"Drag to resize height"},React.createElement("div",{className:"ks-resize-grip-bottom"})),React.createElement(Pk,null,React.createElement(mC,{ref:n}),React.createElement(tC,{className:"ks-panel-content"},React.createElement(vC,null),React.createElement(VS,null)),React.createElement(vS,null)),React.createElement(nC,{className:"ks-modal-layer"}))}function _C(){var e;const t=(null==(e=window.elementor)?void 0:e.widgetsCache)??{};return Object.entries(t).filter(([e,t])=>function(e,t){var n,a,r;if(!1===(null==t?void 0:t.show_in_panel))return!1;const i=null==(r=null==(a=null==(n=window.elementorCommon)?void 0:n.config)?void 0:a.experimentalFeatures)?void 0:r.container;return"inner-section"!==e||!i}((null==t?void 0:t.widget_type)??e,t)).filter(([,e])=>!0!==(null==e?void 0:e.hide_on_search)).map(([e,t])=>({name:(null==t?void 0:t.widget_type)??e,title:(null==t?void 0:t.title)||e,icon:(null==t?void 0:t.icon)||"eicon-square",elType:(null==t?void 0:t.elType)||"widget",keywords:Array.isArray(null==t?void 0:t.keywords)?t.keywords:[],categories:Array.isArray(null==t?void 0:t.categories)?t.categories:[],atomic:Boolean(null==t?void 0:t.atomic_props_schema)}))}function RC(e){return[...e.filter(e=>e.atomic),...e.filter(e=>!e.atomic)]}function SC(e=8){const t=_C(),n=[...t.filter(e=>e.atomic),...t.filter(e=>!e.atomic&&e.categories.includes("basic"))];return(n.length>0?n:t).slice(0,e)}function CC(e){var t,n,a,r,i,o,s,l,c,d,u,p;const m=(e&&(null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))?e:null)??sf(),h=m?null==(r=null==(a=window.elementor)?void 0:a.getContainer)?void 0:r.call(a,m):null;if(!h)return(null==(o=null==(i=window.elementor)?void 0:i.getPreviewContainer)?void 0:o.call(i))??null;return"widget"===((null==(l=null==(s=h.model)?void 0:s.get)?void 0:l.call(s,"elType"))||(null==(d=null==(c=h.model)?void 0:c.get)?void 0:d.call(c,"widgetType")))?h.parent??(null==(p=null==(u=window.elementor)?void 0:u.getPreviewContainer)?void 0:p.call(u)):h}function $C(e,t,{atRoot:n=!1,targetId:a=null}={}){var r,i,o,s,l,c,d,u;const{container:p,at:m}=n?function(e){var t,n,a,r,i,o,s;const l=(null==(n=null==(t=window.elementor)?void 0:t.getPreviewContainer)?void 0:n.call(t))??null;if(!l)return{container:null,at:void 0};const c=(e&&(null==(r=null==(a=window.elementor)?void 0:a.getContainer)?void 0:r.call(a,e))?e:null)??sf();let d=c?null==(o=null==(i=window.elementor)?void 0:i.getContainer)?void 0:o.call(i,c):null;for(;(null==d?void 0:d.parent)&&d.parent!==l;)d=d.parent;const u=l.children??[],p=d?null==(s=u.indexOf)?void 0:s.call(u,d):-1;return{container:l,at:"number"==typeof p&&p>=0?p+1:void 0}}(a):{container:CC(a),at:void 0};if(!p)throw new Error("There is nowhere to insert this yet");try{(window.kitstarterPalette??(window.kitstarterPalette={})).lastInsert={element:e.name,openedOn:a,selectedNow:of(),v4Packages:Boolean(null==(i=null==(r=window.elementorV2)?void 0:r.editorElements)?void 0:i.getSelectedElements),into:(null==p?void 0:p.id)??null,intoType:(null==(s=null==(o=null==p?void 0:p.model)?void 0:o.get)?void 0:s.call(o,"elType"))??null,atRoot:p===(null==(c=null==(l=window.elementor)?void 0:l.getPreviewContainer)?void 0:c.call(l))}}catch{}const h=function(){var e,t,n;return(null==(n=null==(t=null==(e=window.elementorCommon)?void 0:e.helpers)?void 0:t.getUniqueId)?void 0:n.call(t))??Math.random().toString(16).slice(2,9)}(),f={id:h,elType:e.elType,elements:[]};"widget"===e.elType&&(f.widgetType=e.name),t&&Object.keys(t).length>0&&(f.settings=t);const g={scrollIntoView:!0};void 0!==m&&(g.at=m);const v=p.view;(null==v?void 0:v.createElementFromModel)?v.createElementFromModel(f,g):window.$e.run("document/elements/create",{container:p,model:f,options:g});if(!(null==(u=null==(d=window.elementor)?void 0:d.getContainer)?void 0:u.call(d,h)))throw new Error("Elementor didn't accept this element here");!function(e){var t,n,a,r,i,o;const s=null==(n=null==(t=window.elementorV2)?void 0:t.editorElements)?void 0:n.selectElement;if(s)return void s(e);const l=null==(r=null==(a=window.elementor)?void 0:a.getContainer)?void 0:r.call(a,e);l&&(null==(o=null==(i=window.$e)?void 0:i.run)||o.call(i,"document/elements/select",{container:l}))}(h)}const NC=["h1","h2","h3","h4","h5","h6"],TC=["section","header","footer","main","article","aside","nav"];function MC(e){const t=e.trim().toLowerCase();return NC.includes(t)?t:null}function zC(e){const t=e.trim().toLowerCase();return t.length<2?null:TC.find(e=>e===t)??TC.find(e=>e.startsWith(t))??null}function LC(e){const t=_C(),n=`Heading (${e.toUpperCase()})`,a=t.find(e=>"e-heading"===e.name);if(a)return{widget:a,settings:{tag:{$$type:"string",value:e}},label:n};const r=t.find(e=>"heading"===e.name);return r?{widget:r,settings:{header_size:e},label:n}:null}function AC(e){const t=_C(),n=`<${e}>`,a=t.find(e=>"e-flexbox"===e.name)??t.find(e=>"e-div-block"===e.name);return(a?[a]:[]).map(t=>({widget:t,settings:{tag:{$$type:"string",value:e}},label:`${t.title} ${n}`,atRoot:!0}))}function OC(e){const t=e.trim();return/[>+*^(]/.test(t)||t.startsWith("@")||/\w\./.test(t)}function PC(e){return e.text[e.at]??""}function jC(e){let t="";for(;/[a-z0-9-]/i.test(PC(e));)t+=e.text[e.at],e.at++;const n=/^:v[34]/i.exec(e.text.slice(e.at));return t&&n&&(t+=n[0].toLowerCase(),e.at+=n[0].length),t}function FC(e,t=0){const n=[],a=[n];let r;const i=e=>{a[a.length-1].push(...e),e.length>0&&(r=e[e.length-1])};for(;e.at<e.text.length;){const n=PC(e);if(")"===n){if(t>0)break;e.at++;continue}if(">"===n){if(e.at++,!r)break;a.push(r.children);continue}if("+"===n){e.at++;continue}if("^"===n){e.at++,a.length>1&&a.pop();continue}if("("===n){e.at++;const n=FC(e,t+1);")"===PC(e)&&e.at++;const a="*"===PC(e)?BC(e):1;i(a>1?n.map(e=>({...e,repeat:e.repeat*a})):n);continue}if("@"===n){e.at++;continue}const o=jC(e);if(!o){e.at++;continue}const s=[];for(;"."===PC(e);){e.at++;const t=jC(e);t&&s.push(t)}i([{tag:o,classes:s,repeat:"*"===PC(e)?BC(e):1,children:[]}])}return n}function BC(e){return e.at++,Math.min(Math.max(function(e){let t="";for(;/[0-9]/.test(PC(e));)t+=e.text[e.at],e.at++;return t?parseInt(t,10):1}(e),1),20)}function DC(e){return FC({text:e.trim().replace(/\s+/g,""),at:0})}const IC={div:["e-div-block","container"],flex:["e-flexbox","container"],flexbox:["e-flexbox","container"],p:["e-paragraph","text-editor"],text:["e-paragraph","text-editor"],paragraph:["e-paragraph","text-editor"],img:["e-image","image"],a:["e-button","button"],btn:["e-button","button"],svg:["e-svg"],ul:["e-list","icon-list"],list:["e-list","icon-list"],grid:["e-grid"]};function VC(e){const t=_C(),[n,a]=e.toLowerCase().split(":"),r=n;if("v3"===a||"v4"===a){const e="v4"===a,n=[r,`e-${r}`,...IC[r]??[]];for(const a of n){const n=t.find(t=>t.name===a&&t.atomic===e);if(n)return n}return}if(function(e){return e.some(e=>e.atomic)}(t)){const e=t.find(e=>e.name===`e-${r}`&&e.atomic);if(e)return e}const i=t.find(e=>e.name===r);if(i)return i;for(const o of IC[r]??[]){const e=t.find(e=>e.name===o);if(e)return e}return t.find(e=>e.title.toLowerCase()===r)}function WC(e){const t=MC(e.tag);if(t){const n=LC(t);return n?{widget:n.widget,settings:n.settings,classes:e.classes,repeat:e.repeat,children:UC(e.children),label:e.tag}:null}const n=zC(e.tag),a=e.tag.toLowerCase();if(n&&!a.includes(":")&&(n===a||a.length>=3&&!VC(a))){const t=AC(n)[0];return t?{widget:t.widget,settings:t.settings,atRoot:!0,classes:e.classes,repeat:e.repeat,children:UC(e.children),label:e.tag}:null}const r=VC(e.tag);return r?{widget:r,settings:{},classes:e.classes,repeat:e.repeat,children:UC(e.children),label:e.tag}:null}function UC(e){return e.map(WC).filter(e=>Boolean(e))}function GC(e){const t=DC(e);if(0===t.length)return null;const n=UC(t);return HC(t)===HC(n)?n:null}function HC(e){return e.reduce((e,t)=>e+1+HC(t.children),0)}function KC(e){return e.reduce((e,t)=>e+t.repeat*(1+KC(t.children)),0)}function qC(e){return e.map(e=>{const t=e.repeat>1?`×${e.repeat}`:"",n=e.children.length?` > ${qC(e.children)}`:"";return`${e.label}${t}${n}`}).join(" + ")}function JC(e){var t,n;if(e.atomic&&e.name.startsWith("e-")){const n=e.name.slice(2);return(null==(t=VC(n))?void 0:t.name)===e.name?n:e.name}return(null==(n=VC(e.name))?void 0:n.name)===e.name?e.name:`${e.name}:v3`}const YC=["section","header","footer","main","article","aside","nav"];function XC(e,t){var n,a,r,i,o,s,l,c,d,u;const p=(null==(a=null==(n=window.elementor)?void 0:n.getPreviewContainer)?void 0:a.call(n))??null;if(!p)return null;const m=(t&&(null==(i=null==(r=window.elementor)?void 0:r.getContainer)?void 0:i.call(r,t))?t:null)??sf(),h=m?null==(s=null==(o=window.elementor)?void 0:o.getContainer)?void 0:s.call(o,m):null;if(e.some(e=>e.atRoot)){let e=h;for(;(null==e?void 0:e.parent)&&e.parent!==p;)e=e.parent;const t=(null==(c=null==(l=p.children)?void 0:l.toArray)?void 0:c.call(l))??p.children??[],n=e?t.indexOf(e):-1;return{container:p,isRoot:!0,at:n>=0?n+1:void 0}}if(!h)return{container:p,isRoot:!0,at:void 0};const f="widget"===(null==(u=null==(d=h.model)?void 0:d.get)?void 0:u.call(d,"elType"))?h.parent??p:h;return{container:f,isRoot:f===p,at:void 0}}function QC(e){for(const t of e){if("widget"===t.widget.elType&&t.children.length>0)return`${t.label} can't contain other elements — put them in a container, e.g. div>${t.label}+…`;const e=QC(t.children);if(e)return e}return null}function ZC(e){const t=XC(e),n=KC(e);if(!(null==t?void 0:t.isRoot))return n;return n+e.reduce((e,t)=>e+(function(e){const{elType:t,name:n}=e.widget;return!n.startsWith("e-form-")&&("widget"===t||"section"===t||"column"===t)}(t)?t.repeat:0),0)}function e$(e,t){var n,a;const r=XC(e,t);if(!(null==r?void 0:r.container))return 0;const i=r.container.view,o=t$(e),s=null==(a=null==(n=window.$e)?void 0:n.internal)?void 0:a.call(n,"document/history/start-log",{type:"add",title:"Structure"});let l=r.at,c=0;try{o.forEach((e,t)=>{const n=r$(e),a={useHistory:!1,scrollIntoView:0===t};void 0!==l&&(a.at=l);const o=(null==i?void 0:i.createElementFromModel)?i.createElementFromModel(n,a):window.$e.run("document/elements/create",{container:r.container,model:n,options:a}),s=Array.isArray(o)?o[0]:o;s&&(c+=n$(e),i$(s,e)),void 0!==l&&l++})}finally{s&&window.$e.internal("document/history/end-log",{id:s})}return c}function t$(e){const t=[];for(const n of e)for(let e=0;e<n.repeat;e++)t.push({...n,repeat:1,children:t$(n.children)});return t}function n$(e){return 1+e.children.reduce((e,t)=>e+n$(t),0)}function a$(){var e,t,n;return(null==(n=null==(t=null==(e=window.elementorCommon)?void 0:e.helpers)?void 0:t.getUniqueId)?void 0:n.call(t))??Math.random().toString(16).slice(2,9)}function r$(e){const t={id:a$(),elType:e.widget.elType};return"widget"===e.widget.elType&&(t.widgetType=e.widget.name),Object.keys(e.settings).length>0&&(t.settings=e.settings),t.elements=e.children.map(r$),t}function i$(e,t){var n,a,r,i;const o=(null==e?void 0:e.id)??(null==(a=null==(n=null==e?void 0:e.model)?void 0:n.get)?void 0:a.call(n,"id"))??null;o&&t.classes.length>0&&o$(o,t.classes);const s=(null==(i=null==(r=null==e?void 0:e.children)?void 0:r.toArray)?void 0:i.call(r))??(null==e?void 0:e.children)??[];t.children.forEach((e,t)=>{const n=s[t];n&&i$(n,e)})}function o$(e,t){for(const n of t)try{const t=s$(n);t?Df(e,t):Kf(n)||Gf(e,n)}catch{}}function s$(e){var t,n,a,r,i,o;const s=null==(r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorStylesRepository)?void 0:n.stylesRepository)?void 0:a.getProviderByKey)?void 0:r.call(a,"global-classes"),l=((null==(o=null==(i=null==s?void 0:s.actions)?void 0:i.all)?void 0:o.call(i))??[]).find(t=>t.label.toLowerCase()===e.toLowerCase());return(null==l?void 0:l.id)??null}function l$(e){var t,n;return(null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))??null}function c$(){return of()}const d$=["container","e-div-block","e-flexbox","e-grid"];function u$(e){var t,n,a,r,i,o,s;const l=l$(e);if(!l)return"That element is no longer on the page.";const c=null==(n=null==(t=l.model)?void 0:t.get)?void 0:n.call(t,"elType");if(!d$.includes(c))return"Only a container can be unwrapped.";const d=l.children??[];if(0===d.length)return"It's empty — delete it instead.";const u=l.parent;if(!u)return"It has nowhere to unwrap into.";if(("document"===u.id||"wp-post"===(null==(r=null==(a=u.model)?void 0:a.get)?void 0:r.call(a,"elType"))||!u.parent)&&d.some(e=>{var t,n;return"widget"===(null==(n=null==(t=e.model)?void 0:t.get)?void 0:n.call(t,"elType"))}))return"Its widgets would be left loose on the page — the page holds only containers.";if(null==(i=u.model)?void 0:i.isValidChild){if(d.find(e=>!u.model.isValidChild(e.model)))return`${(null==(s=(o=u.model).get)?void 0:s.call(o,"elType"))??"Its parent"} can't hold what's inside it.`}return null}const p$="kitstarter/canvas-rename";let m$=null;const h$="kitstarter/bem-generate";let f$=null;function g$(e){f$=e,window.dispatchEvent(new CustomEvent(h$,{detail:{elementId:e}}))}function v$(e){m$=e,window.dispatchEvent(new CustomEvent(p$,{detail:{elementId:e}}))}function b$(){const e=m$;return m$=null,e}const y$=[{name:"e-flexbox",title:"Flexbox"},{name:"e-div-block",title:"Div block"},{name:"container",title:"Container"}];function k$(e){const t=c$();return t.length>1&&t.includes(e)?t:[e]}function w$(e,t){const n=function(e){const t=_C().find(t=>t.name===e);return t?{widget:t,settings:{},classes:[],repeat:1,children:[],label:t.title}:null}(t);if(!n)return null;const a=function(e){if(0===e.length)return"Select the elements to wrap first.";const t=e.map(l$);if(t.some(e=>!e))return"One of the selected elements is no longer on the page.";const n=t[0].parent;return!n||t.some(e=>e.parent!==n)?"Select elements that sit side by side in the same container.":{ids:[...t].sort((e,t)=>{var n,a;return((null==(n=e.view)?void 0:n._index)??0)-((null==(a=t.view)?void 0:a._index)??0)}).map(e=>e.id),parentId:n.id}}(k$(e));return"string"==typeof a||function(e,t){var n,a;if("widget"===t.widget.elType)return`${t.label} can't hold other elements — wrap in a container, like div or flex.`;if(t.children.length>0)return"Wrap in a single element, like div or section.hero.";const r=l$(e.parentId),i=null==(n=window.Backbone)?void 0:n.Model;if((null==(a=null==r?void 0:r.model)?void 0:a.isValidChild)&&i){const e=new i({elType:t.widget.elType});if(!r.model.isValidChild(e))return`A ${t.widget.title} can't go here — try container.`}return null}(a,n)?null:{target:a,node:n}}let x$=null,E$=!1;function _$(){E$||(E$=!0,document.addEventListener("click",e=>{var t,n;const a=null==(n=null==(t=e.target)?void 0:t.closest)?void 0:n.call(t,"[data-kitstarter-wrap]");x$=(null==a?void 0:a.getAttribute("data-kitstarter-wrap"))??null},!0),function(){if(document.getElementById("kitstarter-context-menu"))return;const e=document.createElement("style");e.id="kitstarter-context-menu",e.textContent="\n        .kitstarter-wrap-choices {\n            display: inline-flex;\n            align-items: center;\n            gap: 1px;\n            margin-inline-start: auto;\n            line-height: 1;\n        }\n        /* No fixed box: the button is as tall as its icon, so the row keeps\n           Elementor's own 38px instead of being pushed to 42. */\n        .kitstarter-wrap-choices button {\n            display: inline-flex;\n            align-items: center;\n            justify-content: center;\n            padding: 0;\n            font-size: inherit;\n            line-height: 1;\n            color: inherit;\n            background: transparent;\n            border: 0;\n            border-radius: 3px;\n            cursor: pointer;\n            opacity: 0.7;\n        }\n        .kitstarter-wrap-choices button i {\n            font-size: 18px;\n            line-height: 1;\n        }\n        .kitstarter-wrap-choices button:hover {\n            opacity: 1;\n            background: rgba(127, 127, 127, 0.2);\n        }\n        .kitstarter-wrap-choices button[hidden] {\n            display: none;\n        }\n    ",document.head.appendChild(e)}())}function R$(e){const t=y$.filter(e=>"container"!==e.name).filter(t=>w$(e,t.name)).map(e=>e.name);return t.length>0?t:w$(e,"container")?["container"]:[]}function S$(e){const t=_C();return{name:"kitstarter-wrap",shortcut:`<span class="kitstarter-wrap-choices">${y$.map(e=>{return`<button type="button" data-kitstarter-wrap="${e.name}" title="${e.title}" aria-label="Wrap in ${e.title}"><i class="${n=e.name,(null==(a=t.find(e=>e.name===n))?void 0:a.icon)||"eicon-container"}" aria-hidden="true"></i></button>`;var n,a}).join("")}</span>`,title:function(){var t,n;const a=R$(e);null==(n=null==(t=null==this?void 0:this.$item)?void 0:t.find)||n.call(t,"[data-kitstarter-wrap]").each(function(){this.hidden=!a.includes(this.getAttribute("data-kitstarter-wrap")??"")});const r=k$(e).length;return r>1?`Wrap ${r} elements in`:"Wrap in"},isVisible:()=>R$(e).length>0,callback:()=>{const t=R$(e),n=x$&&t.includes(x$)?x$:t[0];x$=null;const a=n?w$(e,n):null;a&&function(e,t){var n,a,r,i,o,s,l;const c=l$(e.parentId),d=l$(e.ids[0]);if(!c||!d)return null;const u=(null==(n=d.view)?void 0:n._index)??void 0,p=null==(r=null==(a=window.$e)?void 0:a.internal)?void 0:r.call(a,"document/history/start-log",{type:"add",title:`Wrap in ${t.widget.title}`});let m=null;try{const n={id:a$(),elType:t.widget.elType,elements:[]};Object.keys(t.settings).length>0&&(n.settings=t.settings);const a=window.$e.run("document/elements/create",{container:c,model:n,options:void 0===u?{}:{at:u}});m=(null==(i=Array.isArray(a)?a[0]:a)?void 0:i.id)??n.id;const r=l$(m),o=e.ids.map(l$).filter(Boolean);if(!r||0===o.length)return null;window.$e.run("document/elements/move",{containers:o,target:r,options:{at:0}}),t.classes.length>0&&o$(m,t.classes)}finally{p&&window.$e.internal("document/history/end-log",{id:p})}m&&(null==(l=null==(s=null==(o=window.elementorV2)?void 0:o.editorElements)?void 0:s.selectElement)||l.call(s,m))}(a.target,a.node)}}}function C$(e){return{name:"kitstarter-unwrap",icon:"eicon-shrink",title:()=>{var t,n,a,r;const i=(null==(r=null==(a=null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))?void 0:a.children)?void 0:r.length)??0;return i>1?`Unwrap ${i} elements`:"Unwrap"},isVisible:()=>!u$(e),callback:()=>{!function(e){var t,n,a;if(u$(e))return[];const r=l$(e),i=r.parent,o=(null==(t=r.view)?void 0:t._index)??void 0,s=(r.children??[]).map(e=>e.id),l=null==(a=null==(n=window.$e)?void 0:n.internal)?void 0:a.call(n,"document/history/start-log",{type:"remove",title:"Unwrap"});try{const t=s.map(l$).filter(Boolean);window.$e.run("document/elements/move",{containers:t,target:i,options:void 0===o?{}:{at:o}});const n=l$(e);n&&window.$e.run("document/elements/delete",{container:n})}finally{l&&window.$e.internal("document/history/end-log",{id:l})}const c=s.map(l$).filter(Boolean);c.length&&window.$e.run("document/elements/select",{containers:c})}(e)}}}function $$(e){var t;const n=bf(e);return!!(null==n?void 0:n.labels.length)&&((null==(t=iS(n.labels))?void 0:t.elements.length)??0)>0}const N$=["widget","container","e-div-block","e-flexbox"];let T$=!1;function M$(){var e,t,n;if(!T$)if(null==(t=null==(e=window.elementor)?void 0:e.hooks)?void 0:t.addFilter){T$=!0,_$();for(const e of N$)window.elementor.hooks.addFilter(`elements/${e}/contextMenuGroups`,(e,t)=>{var n,a,r,i,o;const s=(null==(a=null==(n=null==t?void 0:t.model)?void 0:n.get)?void 0:a.call(n,"id"))??(null==(o=null==(i=null==(r=null==t?void 0:t.options)?void 0:r.model)?void 0:i.get)?void 0:o.call(i,"id"));if(!s)return e;const l={name:"kitstarter",actions:[S$(s),C$(s),{name:"kitstarter-bem",title:()=>$$(s)?"Rename BEM classes":"Generate BEM classes",isVisible:()=>Ff(s),callback:()=>$$(s)?v$(s):g$(s)}]},c=[...e],d=c.findIndex(e=>"general"===(null==e?void 0:e.name));return c.splice(d>=0?d+1:c.length,0,l),c})}else null==(n=window.jQuery)||n.call(window,window).one("elementor:init",()=>M$())}function z$(){const e=t.useMemo(()=>{return Boolean((null==(t=null==(e=uf())?void 0:e.actions)?void 0:t.update)&&(null==(n=pf())?void 0:n.getSelectedElements));var e,t,n},[]),[n,a]=t.useState(null),[r,i]=t.useState(!1),[o,s]=t.useState(!1),[l,c]=t.useState(new Map),[d,u]=t.useState(null),[p,m]=t.useState("rename"),{syncLabels:h,setSyncLabels:f}=aS(),g=t.useCallback(e=>{const t=bf(e);(null==t?void 0:t.classIds.length)&&(u(e),a(t),i(!0),Tf().then(c))},[]);t.useEffect(()=>{if(!e)return;const t=b$();t&&g(t);const n=e=>{var t;const n=null==(t=e.detail)?void 0:t.elementId;b$(),n&&g(n)};return window.addEventListener(p$,n),()=>window.removeEventListener(p$,n)},[e,g]);const v=t.useMemo(()=>n?iS(n.labels):null,[n]),b=t.useMemo(()=>{const e=new Map;return n?(n.labels.forEach((t,a)=>{e.set(t,n.classIds[a])}),e):e},[n]),y=t.useCallback(()=>{i(!1),u(null)},[]),k=t.useCallback(async e=>{const t=Object.entries(e).map(([e,t])=>({id:b.get(e)??"",from:e,to:t})).filter(e=>e.id&&e.from!==e.to);if(0===t.length)return void nf("Nothing to change","Edit the class prefix, or an element name, first.");const r="rename"===p?t.map(e=>e.from):[];for(const n of t){const e=yf(n.to,r);if(e)return void nf("fork"===p?"Fork failed":"Rename failed",`${n.to}: ${e}`,5e3)}s(!0);try{const e=null==n?void 0:n.id,r=h&&e&&n?{elementId:e,classIds:n.classIds}:null;if("fork"===p){if(!e)throw new Error("Nothing is selected");await Nf(e,t,null==r?void 0:r.classIds)}else await xf(t,r??void 0);y(),d&&a(bf(d)),nf("fork"===p?"Classes created":"Classes renamed","fork"===p?`${t.length} ${1===t.length?"copy":"copies"} created for this section. Save to publish.`:1===t.length?`${t[0].from} → ${t[0].to}`:`${t.length} classes renamed. Save to publish.`)}catch(i){nf("fork"===p?"Fork failed":"Rename failed",i.message,5e3)}finally{s(!1)}},[b,y,d,p,n,h]);return{supported:e,selection:n,layout:v,usage:l,idsByLabel:b,open:r,busy:o,mode:p,setMode:m,syncLabels:h,setSyncLabels:f,closeSheet:y,apply:k}}function L$(){const{supported:e,layout:t,usage:n,idsByLabel:a,open:r,busy:i,mode:o,setMode:s,syncLabels:l,setSyncLabels:c,closeSheet:d,apply:u}=z$(),p=oS(t);if(!e)return null;return React.createElement(Mw,{open:r,title:"Rename BEM classes",storageKey:"kitstarter-canvas-bem",onClose:d,footer:React.createElement(vw,{type:"button",$variant:"primary",$full:!0,disabled:i,onClick:()=>u(p.buildMap())},i?"fork"===o?"Creating...":"Renaming...":"fork"===o?"Create new":"Rename")},React.createElement(sS,{form:p,layout:t,loading:!1,emptyText:"This selection has no global classes — nothing to rename.",renderMeta:e=>{const t=n.get(a.get(e)??"");return t?React.createElement("span",{className:"ks-bem-usage"},1===t?"1 other page":`${t} other pages`):null},intro:React.createElement("div",{className:"ks-bem-mode"},React.createElement(Uw,{full:!0,ariaLabel:"Rename mode",value:o,options:[{value:"rename",label:"Rename"},{value:"fork",label:"Create new"}],onChange:s}),React.createElement("p",{className:"ks-bem-mode__hint"},"fork"===o?"Creates new class names and matching CSS copies on this section. The originals stay on the site, unchanged.":"Renames these classes wherever they are used. Styles are unaffected — only the name changes."),React.createElement(lS,{checked:l,onChange:c}))}))}const A$="kitstarter-saved-structures";function O$(e){var t;return(null==(t=e.name)?void 0:t.trim())||e.abbreviation}function P$(){try{const e=JSON.parse(localStorage.getItem(A$)||"[]");return Array.isArray(e)?e.filter(e=>e&&"string"==typeof e.id&&"string"==typeof e.abbreviation):[]}catch{return[]}}function j$(e){try{localStorage.setItem(A$,JSON.stringify(e.slice(0,30)))}catch{}}function F$(){var e;return(null==(e=window.elementorV2)?void 0:e.editorComponents)??null}function B$(){var e;return(null==(e=window.elementorV2)?void 0:e.editorElements)??null}function D$(e){var t,n;const{container:a,options:r}=function(){var e,t,n,a,r,i,o,s;const l=B$(),c=(null==(e=null==l?void 0:l.getCurrentDocumentContainer)?void 0:e.call(l))??null,d=of(),u=1===d.length?(null==(t=null==l?void 0:l.getContainer)?void 0:t.call(l,d[0]))??(null==(a=null==(n=window.elementor)?void 0:n.getContainer)?void 0:a.call(n,d[0])):null;if(!u)return{container:c};switch(null==(i=null==(r=u.model)?void 0:r.get)?void 0:i.call(r,"elType")){case"widget":{const e=(null==(o=u.view)?void 0:o._index)??-1;return{container:u.parent??c,options:e>-1?{at:e+1}:void 0}}case"section":return{container:(null==(s=u.children)?void 0:s[0])??c};default:return{container:u}}}();if(!a)throw new Error("There is nowhere to insert this component yet");const i=function(e){return{elType:"widget",widgetType:"e-component",settings:{component_instance:{$$type:"component-instance",value:{component_id:{$$type:"number",value:e.id??e.uid}}}},editor_settings:{component_uid:e.uid}}}(e);null==(n=null==(t=F$())?void 0:t.loadComponentsAssets)||n.call(t,[i]),B$().dropElement({containerId:a.id,model:i,options:{...r,useHistory:!1,scrollIntoView:!0}})}function I$(){const e=function(){var e;let t=null;try{const n=null==(e=document.getElementById("elementor-preview-iframe"))?void 0:e.contentDocument;t=(null==n?void 0:n.documentElement)?getComputedStyle(n.documentElement):null}catch{t=null}return e=>Boolean(null==t?void 0:t.getPropertyValue(`--${e}`).trim())}();let t=!1;const n=(n,a)=>e(n)?(t=!0,`var(--${n})`):a,a=(e,n,a,r)=>{t=!1;const i=r(),o=e.match(/^grid-(?:auto-)?(\d+)(?:-(\d+))?$/),s=o?o[2]?[Number(o[1]),Number(o[2])]:Array(Number(o[1])).fill(1):"grid-sidebar"===e?[2,1]:void 0;return{name:e,group:n,description:a,css:i,framework:t,columns:s}},r=()=>n("grid-gap","1.5rem");return[a("flex-row","Flex","Items in a row, centred vertically",()=>"display: flex; flex-direction: row; align-items: center"),a("flex-column","Flex","Items stacked in a column",()=>"display: flex; flex-direction: column"),a("flex-center","Flex","Centre the content both ways",()=>"display: flex; justify-content: center; align-items: center"),a("flex-between","Flex","First and last item pushed to the edges",()=>"display: flex; justify-content: space-between; align-items: center"),a("flex-wrap","Flex","A row that wraps onto new lines",()=>"display: flex; flex-wrap: wrap"),a("flex-grow","Flex","Take up the space that's left",()=>"flex: 1"),...Array.from({length:12},(e,t)=>t+1).map(e=>a(`grid-${e}`,"Grid",1===e?"1 column":`${e} equal columns`,()=>`display: grid; grid-template-columns: ${n(`grid-${e}`,String(e))}; gap: ${r()}`)),...[[1,2],[1,3],[2,1],[2,3],[3,1],[3,2]].map(([e,t])=>a(`grid-${e}-${t}`,"Grid",`2 columns, ${e} : ${t}`,()=>`display: grid; grid-template-columns: ${n(`grid-${e}-${t}`,`${e}fr ${t}fr`)}; gap: ${r()}`)),...[2,3,4,5,6].filter(t=>e(`grid-auto-${t}`)).map(e=>a(`grid-auto-${e}`,"Grid",`Up to ${e} columns, wraps by itself`,()=>`display: grid; grid-template-columns: var(--grid-auto-${e}); gap: ${r()}`)),a("grid-auto-fit","Grid","Cards that wrap by themselves, 250px and up",()=>`display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: ${r()}`),a("grid-sidebar","Grid","Content with a sidebar",()=>`display: grid; grid-template-columns: ${n("grid-2-1","2fr 1fr")}; gap: ${n("container-gap","2rem")}`),a("grid-center","Grid","Centre a single item in a grid",()=>"display: grid; justify-items: center; align-items: center"),a("full-width","Grid","Span every column of the grid it's in",()=>"grid-column: 1 / -1"),a("container","Layout","Centred, readable content width",()=>`width: 100%; max-width: ${n("site-width","1200px")}; margin-left: auto; margin-right: auto`),a("section-padding","Layout","Roomy space above and below a section",()=>`padding: ${n("section-space-m","5rem")} ${n("gutter","1.5rem")}`),a("stack","Layout","Vertical rhythm between children",()=>`display: flex; flex-direction: column; gap: ${n("content-gap","1.5rem")}`),a("absolute-fill","Position","Cover the parent completely",()=>"position: absolute; top: 0; right: 0; bottom: 0; left: 0"),a("overlay","Position","A dark layer over the parent",()=>`position: absolute; top: 0; right: 0; bottom: 0; left: 0; background-color: ${n("black-50","rgba(0, 0, 0, 0.5)")}`),a("center-absolute","Position","Centre on top of the parent",()=>"position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%)"),a("before-overlay","Position","A dark layer over the element, from ::before",()=>`position: relative; &::before { content: ""; position: absolute; inset: 0; background: ${n("black-50","rgba(0, 0, 0, 0.5)")}; pointer-events: none; }`),a("is-bg","Position","An image or video as the background of its parent",()=>":has(> &) { position: relative; isolation: isolate; } position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -1; pointer-events: none"),a("clickable-parent","Position","On the heading or button with the link — the whole card becomes clickable",()=>'position: static; & a::after, &:is(a)::after { content: ""; position: absolute; inset: 0; z-index: 1; }'),a("sticky-top","Position","Stick to the top while scrolling",()=>`position: sticky; top: ${n("header-height","0")}; z-index: 10`),a("cover","Media","Fill the box, cropping as needed",()=>"width: 100%; height: 100%; object-fit: cover"),a("contain","Media","Fit inside the box, no cropping",()=>"width: 100%; height: 100%; object-fit: contain"),a("ratio-16-9","Media","Widescreen shape",()=>"aspect-ratio: 16 / 9"),a("ratio-4-3","Media","Classic photo shape",()=>"aspect-ratio: 4 / 3"),a("ratio-1-1","Media","Square",()=>"aspect-ratio: 1 / 1"),a("truncate","Text","One line, cut off with …",()=>"overflow: hidden; text-overflow: ellipsis; white-space: nowrap"),a("line-clamp-2","Text","At most two lines, then …",()=>"display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden"),a("line-clamp-3","Text","At most three lines, then …",()=>"display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden"),a("text-balance","Text","Even line lengths for headings",()=>"text-wrap: balance"),a("eyebrow","Text","Small uppercase label above a heading",()=>`font-size: ${n("text-xs","0.75rem")}; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em`),a("card","Surfaces","Padded, rounded, soft shadow",()=>`padding: ${n("space-m","1.5rem")}; border-radius: ${n("radius","12px")}; background-color: ${n("white","#ffffff")}; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08)`),a("glass","Surfaces","Frosted glass panel",()=>`background-color: ${n("white-10","rgba(255, 255, 255, 0.1)")}; backdrop-filter: blur(12px); border: 1px solid ${n("white-20","rgba(255, 255, 255, 0.2)")}; border-radius: ${n("radius-l","16px")}`),a("pill","Surfaces","Fully rounded ends",()=>`border-radius: ${n("radius-full","9999px")}`),a("circle","Surfaces","A perfect circle",()=>`border-radius: ${n("radius-50","50%")}; aspect-ratio: 1 / 1`),a("hover-lift","Hover","Rise a little, shadow deepens",()=>"transition: all .3s; &:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14); }"),a("hover-grow","Hover","Grow slightly",()=>"transition: all .3s; &:hover { transform: scale(1.03); }"),a("hover-dim","Hover","Fade a little",()=>"transition: all .3s; &:hover { opacity: 80%; }"),a("visually-hidden","Accessibility","Hidden on screen, still read by screen readers",()=>"position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0")]}const V$=["title","paragraph","text","editor"];function W$(e,t=0){if(t>4||null==e)return"";if("string"==typeof e)return e;if(Array.isArray(e))return e.map(e=>W$(e,t+1)).find(Boolean)??"";if("object"==typeof e){const n=e;return W$(n.value??n.content??n.children,t+1)}return""}function U$(e){var t,n,a,r,i,o;const s=[],l=null==(r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorStylesRepository)?void 0:n.stylesRepository)?void 0:a.getProviderByKey)?void 0:r.call(a,"global-classes");for(const c of Object.values(e))if("classes"===(null==c?void 0:c.$$type)&&Array.isArray(c.value))for(const e of c.value){const t=null==(o=null==(i=null==l?void 0:l.actions)?void 0:i.resolveCssName)?void 0:o.call(i,e);t&&t!==e&&s.push(t)}return"string"==typeof e._css_classes&&s.push(...e._css_classes.split(/\s+/).filter(Boolean)),"string"==typeof e.css_classes&&s.push(...e.css_classes.split(/\s+/).filter(Boolean)),s}function G$(e,t,n){var a,r,i,o,s,l,c;const d=null==e?void 0:e.model,u=(null==e?void 0:e.id)??(null==(a=null==d?void 0:d.get)?void 0:a.call(d,"id"));if(!d||!u)return null;const p=d.get("widgetType")||d.get("elType")||"",m=(null==(o=null==(i=null==(r=window.elementor)?void 0:r.widgetsCache)?void 0:i[p])?void 0:o.title)||p.replace(/^e-/,"").replace(/-/g," "),h=(null==(l=null==(s=e.settings)?void 0:s.toJSON)?void 0:l.call(s))??{},f=null==(c=d.get("editor_settings"))?void 0:c.title,g=h.tag??h.header_size??h.html_tag,v="string"==typeof g?g:(null==g?void 0:g.value)??null,b=(V$.map(e=>W$(h[e])).find(Boolean)??"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();return{id:String(u),label:f||(b?b.length>60?`${b.slice(0,60)}…`:b:m),type:m,classes:U$(h),tag:v?String(v):null,text:b,parent:n,depth:t}}function H$(e,t=40){const n=e.trim().replace(/^\./,"").toLowerCase(),a=new Map;for(const s of function(){var e,t;const n=null==(t=null==(e=window.elementor)?void 0:e.getPreviewContainer)?void 0:t.call(e),a=[],r=(e,t,n)=>{for(const i of(null==e?void 0:e.children)??[]){const e=G$(i,t,n);e&&a.push(e),r(i,t+1,(null==e?void 0:e.label)??n)}};return r(n,0,null),a}())for(const e of s.classes)a.set(e,[...a.get(e)??[],s.id]);const r=[...a.entries()].map(([e,t])=>({name:e,elementIds:t})),i=n?r.filter(e=>e.name.toLowerCase().includes(n)):r,o=e=>n&&e.name.toLowerCase().startsWith(n)?0:1;return i.sort((e,t)=>o(e)-o(t)).slice(0,t)}function K$(e){var t,n;return(null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))??null}function q$(e){var t,n,a;const r=null==(t=K$(e))?void 0:t.model;return(null==(n=null==r?void 0:r.get)?void 0:n.call(r,"widgetType"))||(null==(a=null==r?void 0:r.get)?void 0:a.call(r,"elType"))||""}function J$(e){var t,n,a,r,i;return Boolean(null==(i=null==(r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorElements)?void 0:n.getElementType)?void 0:a.call(n,q$(e)))?void 0:r.propsSchema)?void 0:i.link)}function Y$(e){var t,n,a,r;return"url"===(null==(r=((null==(a=null==(n=null==(t=window.elementor)?void 0:t.widgetsCache)?void 0:n[q$(e)])?void 0:a.controls)??{}).link)?void 0:r.type)}function X$(e){return Boolean(e&&(J$(e)||Y$(e)))}function Q$(e){return/^\s*link\s*:/i.test(e)}const Z$=["header_size","html_tag"];function eN(e){var t,n;return(null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))??null}function tN(e){var t,n,a,r,i,o,s,l,c,d,u,p,m,h,f,g,v;if(!e)return null;const b=eN(e);if(!b)return null;const{widgetType:y,elType:k}=function(e){var t,n,a;const r=null==(t=eN(e))?void 0:t.model;return{widgetType:null==(n=null==r?void 0:r.get)?void 0:n.call(r,"widgetType"),elType:null==(a=null==r?void 0:r.get)?void 0:a.call(r,"elType")}}(e),w=(null==(n=null==(t=b.settings)?void 0:t.toJSON)?void 0:n.call(t))??{},x=null==(o=null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.editorElements)?void 0:r.getElementType)?void 0:i.call(r,y||k))?void 0:o.propsSchema,E=null==x?void 0:x.tag,R=(null==(s=null==E?void 0:E.settings)?void 0:s.enum)??("union"===(null==E?void 0:E.kind)?null==(c=null==(l=Object.values(E.prop_types??{}).find(e=>{var t;return null==(t=null==e?void 0:e.settings)?void 0:t.enum}))?void 0:l.settings)?void 0:c.enum:void 0);if(null==R?void 0:R.length){const e=w.tag,t="string"==typeof e?e:(null==e?void 0:e.value)??(null==(d=null==E?void 0:E.default)?void 0:d.value)??R[0];return{current:String(t),options:R,key:"tag",atomic:!0}}const S=(y?null==(m=null==(p=null==(u=window.elementor)?void 0:u.widgetsCache)?void 0:p[y])?void 0:m.controls:null)??(k?null==(v=null==(g=null==(f=null==(h=window.elementor)?void 0:h.config)?void 0:f.elements)?void 0:g[k])?void 0:v.controls:null)??{};for(const C of Z$){const e=S[C],t=(null==e?void 0:e.options)?Object.keys(e.options):[];if(!t.length)continue;const n=w[C]??e.default??t[0];return{current:String(n),options:t,key:C,atomic:!1}}return null}function nN(e){return/^\s*</.test(e)}const aN=/^[a-zA-Z0-9_-]+$/;function rN(){var e;return(null==(e=window.elementorV2)?void 0:e.editorElements)??null}function iN(e){var t,n,a,r,i;const o=null==(a=null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))?void 0:a.model;return(null==(r=null==o?void 0:o.get)?void 0:r.call(o,"widgetType"))||(null==(i=null==o?void 0:o.get)?void 0:i.call(o,"elType"))||null}function oN(e){var t,n,a;const r=iN(e);return r&&(null==(a=null==(n=null==(t=rN())?void 0:t.getElementType)?void 0:n.call(t,r))?void 0:a.propsSchema)||{}}function sN(e){var t,n,a;if(!e||!oN(e).attributes)return!1;const r=iN(e),i=r?null==(a=null==(n=null==(t=rN())?void 0:t.getElementType)?void 0:n.call(t,r))?void 0:a.controls:null;try{return JSON.stringify(i??[]).includes('"bind":"attributes"')}catch{return!1}}function lN(e){return Boolean(e&&oN(e)._cssid)}function cN(e){var t,n,a,r,i;return(null==(i=null==(r=null==(a=null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))?void 0:a.settings)?void 0:r.toJSON)?void 0:i.call(r))??{}}function dN(e){var t;if(!e)return[];const n=null==(t=cN(e).attributes)?void 0:t.value;return Array.isArray(n)?n.map(e=>{var t,n,a,r;return{name:String((null==(n=null==(t=null==e?void 0:e.value)?void 0:t.key)?void 0:n.value)??""),value:String((null==(r=null==(a=null==e?void 0:e.value)?void 0:a.value)?void 0:r.value)??"")}}).filter(e=>e.name):[]}function uN(e){return{$$type:"attributes",value:e.map(e=>({$$type:"key-value",value:{key:{$$type:"string",value:e.name},value:{$$type:"string",value:e.value}}}))}}function pN(e,t){const n=new Set(t.remove.map(e=>e.toLowerCase())),a=new Map(t.set.map(e=>[e.name.toLowerCase(),e])),r=e.filter(e=>!n.has(e.name.toLowerCase())).map(e=>a.get(e.name.toLowerCase())??e),i=new Set(r.map(e=>e.name.toLowerCase()));return[...r,...t.set.filter(e=>!i.has(e.name.toLowerCase()))]}function mN(e,t){var n;const a=rN();if(!(null==a?void 0:a.updateElementSettings))throw new Error("Attributes can't be edited here");const r=window.$e,i=e.length>1?null==(n=null==r?void 0:r.internal)?void 0:n.call(r,"document/history/start-log",{type:"change",title:"Attributes"}):null;let o=0;try{for(const n of e){const e={};(t.set.length||t.remove.length)&&sN(n)&&(e.attributes=uN(pN(dN(n),t))),void 0!==t.id&&lN(n)&&(e._cssid=null===t.id?null:{$$type:"string",value:t.id}),0!==Object.keys(e).length&&(a.updateElementSettings({id:n,props:e,withHistory:!0}),o+=1)}}finally{i&&r.internal("document/history/end-log",{id:i})}return o}const hN=["aria-label","aria-hidden","aria-expanded","aria-controls","role","title","data-","tabindex","hidden","loading","rel"],fN="kitstarter-style-snippets";function gN(){try{const e=JSON.parse(localStorage.getItem(fN)||"[]");return Array.isArray(e)?e.filter(e=>e&&"string"==typeof e.id&&"string"==typeof e.name&&"string"==typeof e.css):[]}catch{return[]}}function vN(e){try{localStorage.setItem(fN,JSON.stringify(e.slice(0,40)))}catch{}}function bN(e){return e?"V4":"V3"}function yN(){const e=mc(),[n,a]=t.useState(!1),[r,i]=t.useState(""),[o,s]=t.useState("widgets"),l=t.useRef(!1),c=t.useRef("widgets");l.current=n,c.current=o;const[d,u]=t.useState(null),[p,m]=t.useState([]),[h,f]=t.useState([]),[g,v]=t.useState([]),[b,y]=t.useState(null),[k,w]=t.useState(null);t.useEffect(()=>{n&&(v(P$()),f(gN()))},[n]);const[x,E]=t.useState(0),[R,S]=t.useState(!1);_x();const C=t.useMemo(()=>n?_C():[],[n]),$=t.useMemo(()=>n?p.length>1?function(e){var t,n,a;if(e.length<=1)return Bf(e[0]??null);const r=e.filter(e=>Ff(e)),i=r.map(e=>new Set(jf(e)));return((null==(a=null==(n=null==(t=zf())?void 0:t.actions)?void 0:n.all)?void 0:a.call(n))??[]).map(e=>{const t=i.filter(t=>t.has(e.id)).length;return{id:e.id,label:e.label,applied:r.length>0&&t===r.length,count:t,total:r.length}})}(p):Bf(d):[],[n,d,p]),N=t.useMemo(()=>TS(r.trim().toLowerCase()),[r]),T=t.useMemo(()=>{return n&&Boolean((null==(t=null==(e=F$())?void 0:e.componentsSelectors)?void 0:t.getComponents)&&(null==(a=B$())?void 0:a.dropElement))?function(){var e,t,n;try{return((null==(n=null==(t=null==(e=F$())?void 0:e.componentsSelectors)?void 0:t.getComponents)?void 0:n.call(t))??[]).filter(e=>e&&e.uid&&e.name).map(e=>({uid:e.uid,id:e.id,name:e.name}))}catch{return[]}}().map(e=>({kind:"component",id:`component-${e.uid}`,name:e.name,where:e.id?"Component":"Draft",component:e})):[];var e,t,a},[n]),M=t.useMemo(()=>n?g.flatMap(e=>{const t=GC(e.abbreviation);if(!t||0===t.length||QC(t))return[];const n=ZC(t);return[{kind:"saved",id:`saved-${e.id}`,name:O$(e),where:`Saved · ${n} ${1===n?"element":"elements"}`,saved:e,nodes:t}]}):[],[n,g]),z=t.useMemo(()=>{const e=r.trim().toLowerCase();if(!e)return[];if(OC(r)){const e=[],t=GC(r);if(t&&t.length>0){const n=QC(t),a=ZC(t);e.push({kind:"structure",id:`structure-${r}`,name:qC(t),where:n?"Can't insert":`${a} ${1===a?"element":"elements"}`,nodes:t,problem:n})}const{prefix:n,token:a}=function(e){const t=e,n=/[^>+^()*.@\s]*$/.exec(t),a=(null==n?void 0:n[0])??"";return{prefix:t.slice(0,t.length-a.length),token:a}}(r);if(a&&function(e,t=8){const n=e.toLowerCase().replace(/:.*$/,"");if(!n)return[];const a=_C(),r=[],i=new Set,o=e=>{i.has(e.key)||(i.add(e.key),r.push(e))};for(const d of YC){if(!d.startsWith(n)||n.length<2)continue;const e=AC(d)[0];e&&o({text:d,key:`landmark:${d}`,icon:e.widget.icon,title:e.label,atomic:e.widget.atomic})}const s=Object.entries(IC).filter(([e])=>e.startsWith(n)).sort(([e],[t])=>e.length-t.length);for(const[d,u]of s){const e=VC(d);e&&u.includes(e.name)&&o({text:d,key:e.name,icon:e.icon,title:e.title,atomic:e.atomic})}const l=TS(n),c=a.filter(e=>MS([e.title,...e.keywords].join(" "),l)).sort((e,t)=>LS(e.title,t.title,n,l));for(const d of RC(c))o({text:JC(d),key:d.name,icon:d.icon,title:d.title,atomic:d.atomic});return r.slice(0,t)}(a).forEach(t=>{e.push({kind:"complete",id:`complete-${t.text}`,name:t.title,where:bN(t.atomic),text:`${n}${t.text}`,icon:t.icon})}),e.length>0)return e}const t=MC(e)?LC(MC(e)):null,n=[...t?[t]:[],...zC(e)?AC(zC(e)):[]].map((t,n)=>({kind:"widget",id:`preset-${e}-${n}`,name:t.label,where:bN(t.widget.atomic),widget:t.widget,settings:t.settings,atRoot:t.atRoot})),a=M.filter(t=>"saved"===t.kind&&(t.name.toLowerCase().includes(e)||t.saved.abbreviation.toLowerCase().includes(e)));return[...n,...RC(C.filter(e=>MS([e.title,...e.keywords].join(" "),N)).sort((t,n)=>LS(t.title,n.title,e,N))).map(e=>({kind:"widget",id:`widget-${e.name}`,name:e.title,where:bN(e.atomic),widget:e})),...a,...T.filter(t=>t.name.toLowerCase().includes(e))].slice(0,20)},[C,r,N,M,T]),L=t.useMemo(()=>""!==r.trim()?[]:"widgets"===o?[...SC().map(e=>({kind:"widget",id:`widget-${e.name}`,name:e.title,where:bN(e.atomic),widget:e})),...M,...T.slice(0,6)]:[],[r,o,M,T]),A=t.useMemo(()=>{const e=r.trim();if(e.startsWith("/")){const t=n?H$(e.slice(1)):[];return t.length?t.map(e=>({kind:"found",id:`found-${e.name}`,name:`.${e.name}`,where:`${e.elementIds.length} ${1===e.elementIds.length?"element":"elements"}`,elementIds:e.elementIds})):[{kind:"complete",id:"found-none",name:e.length>1?`No class on this page matches "${e.slice(1)}"`:"No classes on this page yet",where:"",text:"/",group:"Classes on this page"}]}return!e||OC(r)?z:[...z,{kind:"library-search",id:`library-search-${e}`,name:`Search the library for "${e}"`,where:"Kitstarter panel",term:e}]},[z,r,n]),[O,P]=t.useState(0),j=t.useMemo(()=>{var e;const t=r.trim(),n=t.toLowerCase(),a=p.length?p:d?[d]:[],i=a.length>1;if(Q$(r)){const{edit:e,problem:n}=function(e){const t=e.replace(/^\s*link\s*:\s*/i,"").trim();if(!t)return{edit:null,problem:"Type the address after link:"};if(/^(none|-|remove)$/i.test(t))return{edit:{url:null,newTab:!1},problem:null};const n=t.split(/\s+/),a=n.length>1&&/^(new|_blank|blank|tab)$/i.test(n[n.length-1]),r=(a?n.slice(0,-1):n).join(" ");return/^\s*javascript:/i.test(r)?{edit:null,problem:"javascript: links aren't allowed"}:/\s/.test(r)?{edit:null,problem:"An address can't contain spaces"}:{edit:{url:r,newTab:a},problem:null}}(r),i=a.filter(e=>X$(e)),o=0===a.length?"Select an element first":0===i.length?"This element has no Link setting":n;return[{kind:"link",id:`link-${r}`,name:t,where:o?"Can't apply":[(null==e?void 0:e.url)?`link to ${e.url}${e.newTab?" · new tab":""}`:"remove the link",...a.length>1?[`${i.length} of ${a.length} elements`]:[]].join(" · "),edit:e,problem:o}]}if(nN(r)){const n=a.map(e=>({id:e,info:tN(e)})).filter(e=>e.info);if(0===n.length)return[{kind:"tag",id:"tag-none",name:t,where:"Can't apply",tag:"",problem:a.length?"This element has no tag to change":"Select an element first"}];const i=((null==(e=r.match(/^\s*<\s*([a-zA-Z0-9]*)/))?void 0:e[1])??"").toLowerCase(),o=/^\s*<\s*[a-zA-Z0-9]+\s*>\s*$/.test(r),s=[...new Set(n.flatMap(e=>e.info.options))],l=s.filter(e=>o?e===i:e.startsWith(i)).map(e=>{const t=n.filter(t=>t.info.current===e).length,a=n.filter(t=>t.info.options.includes(e)).length;return{kind:"tag",id:`tag-${e}`,name:`<${e}>`,where:1===n.length?t?"current":`now <${n[0].info.current}>`:[t?`${t} of ${n.length} already`:"",a<n.length?`${a} of ${n.length} take it`:""].filter(Boolean).join(" · ")||`${n.length} elements`,tag:e,problem:null}});if(0===l.length){const e=s.map(e=>`<${e}>`).join(" ");return[{kind:"tag",id:`tag-bad-${i}`,name:t,where:"Can't apply",tag:i,problem:`Not a tag this element takes — it takes ${e}`}]}return l}if(/^\s*(\[|#)/.test(r)){const{edit:e,problem:n,complete:s}=function(e){const t={set:[],remove:[]};let n=e.trim(),a=null;const r=/^\[\s*(-?)([^\s=\]]+)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\]]*?)))?\s*\]\s*/,i=/^#([^\s[\]#]*)\s*/;for(;n;){const e=n.match(r);if(e){const[,r,i,o,s,l]=e,c=o??s??(void 0!==l?l.trim():void 0);aN.test(i)?r?t.remove.push(i):t.set.push({name:i,value:void 0===c||""===c?i:c}):a=`"${i}" — names can only use letters, numbers, dashes and underscores`,n=n.slice(e[0].length);continue}const o=n.match(i);if(!o)return{edit:t,problem:a??null,complete:!1};o[1]?/^[A-Za-z][\w-]*$/.test(o[1])?t.id=o[1]:a=`"${o[1]}" — an ID starts with a letter, then letters, numbers, - or _`:a="Type the ID after #",n=n.slice(o[0].length)}const o=0===t.set.length&&0===t.remove.length&&void 0===t.id;return{edit:t,problem:a??(o?"Nothing to set":null),complete:!0}}(r),l=a.some(e=>sN(e)),c=e.set.length>0||e.remove.length>0,d=r.match(/\[\s*([a-zA-Z0-9_-]*)$/);if(!s&&d){const e=1===a.length?dN(a[0]).map(e=>e.name):[],t=[...new Set([...e,...hN])].filter(e=>e.startsWith(d[1].toLowerCase())),n=r.slice(0,r.length-d[0].length);return t.slice(0,10).map(t=>({kind:"complete",id:`attr-name-${t}`,name:`[${t}]`,where:e.includes(t)?"on this element":"",text:t.endsWith("-")?`${n}[${t}`:`${n}[${t}="`,group:"Attribute names"}))}const u=0===a.length?"Select an element first":c&&!l?(o=a).some(e=>sN(e))?null:o.some(e=>oN(e).attributes)?"Attributes need Elementor Pro with custom attributes — Elementor renders none without it":"Only Elementor 4 elements have attributes":e.id&&i?"An ID must be unique — select one element to give it an ID":e.id&&!a.some(e=>lN(e))?"This element has no ID setting":null,p=1===a.length?dN(a[0]):[],m=[...e.set.map(e=>p.some(t=>t.name.toLowerCase()===e.name.toLowerCase())?`change ${e.name}`:`add ${e.name}`),...e.remove.map(e=>`remove ${e}`),...e.id?[`ID #${e.id}`]:[]],h=n??u??(s?null:"Finish the attribute with ]");return[{kind:"attribute",id:`attr-${r}`,name:t,where:h?"Can't apply":[...m,...i?[`${a.length} elements`]:[]].join(" · "),edit:e,problem:h}]}var o;const s=$.filter(e=>!n||e.label.toLowerCase().includes(n)),l=[...s.filter(e=>e.applied),...s.filter(e=>!e.applied)].map(e=>({kind:"class",id:`class-${e.id}`,name:e.label,where:e.total&&e.total>1&&e.count&&!e.applied?`on ${e.count} of ${e.total}`:"",classId:e.id,applied:e.applied,count:e.count,total:e.total})),c=$.some(e=>e.label.toLowerCase()===n);if(!t||c||Kf(t)||l.unshift({kind:"create-class",id:`create-${t}`,name:t,where:"",label:t}),!t&&1===a.length){const e=function(e){if(!e)return"";const t=cN(e)._cssid;return"string"==typeof t?t:String((null==t?void 0:t.value)??"")}(a[0]),t=tN(a[0]),n=function(e){var t,n,a,r,i,o,s,l;if(!e||!X$(e))return null;const c=null==(r=null==(a=null==(n=null==(t=K$(e))?void 0:t.settings)?void 0:n.toJSON)?void 0:a.call(n))?void 0:r.link;if(J$(e)){const e=null==(o=null==(i=null==c?void 0:c.value)?void 0:i.destination)?void 0:o.value;return"string"==typeof e&&e?{url:e,newTab:Boolean(null==(l=null==(s=null==c?void 0:c.value)?void 0:s.isTargetBlank)?void 0:l.value),atomic:!0}:null}return(null==c?void 0:c.url)?{url:String(c.url),newTab:"on"===c.is_external,atomic:!1}:null}(a[0]),r=[...n?[{kind:"link-current",id:"link-current",name:`link: ${n.url}`,where:n.newTab?"Link · new tab":"Link",text:`link: ${n.url}${n.newTab?" new":""}`}]:[],...t?[{kind:"tag-current",id:"tag-current",name:`<${t.current}>`,where:"Tag",tag:t.current}]:[],...e?[{kind:"attribute-current",id:"attr-current-#id",name:`#${e}`,where:"ID",text:`#${e}`,edit:{set:[],remove:[],id:null}}]:[],...dN(a[0]).map(e=>({kind:"attribute-current",id:`attr-current-${e.name}`,name:`[${e.name}="${e.value}"]`,where:"",text:`[${e.name}="${e.value}"]`,edit:{set:[],remove:[e.name]}}))],i=l.filter(e=>"class"===e.kind&&e.applied),o=l.filter(e=>!("class"===e.kind&&e.applied));return[...i,...r,...o].slice(0,20+r.length)}return l.slice(0,20)},[$,r,d,p,O]),[F,B]=t.useState(0),[D,I]=t.useState(!1);t.useEffect(()=>{""===r.trim()&&I(!1)},[r]);const[V,W]=t.useState(()=>Xf());t.useEffect(()=>{const e=()=>W(Xf());return e(),window.addEventListener("elementor/device-mode/change",e),()=>window.removeEventListener("elementor/device-mode/change",e)},[n]);const U=t.useMemo(()=>n&&"styles"===o?function(e){if(!e)return[];const t=Kg(e),n=Xf(),a=[];for(const r of[void 0,...Jf]){const e=r??null,i=xv(ng(t,{breakpoint:n,state:e}),void 0,r),o=new Set(i.map(e=>`${e.custom}:${e.property}`)),s=[];for(const a of Zf(n))for(const n of xv(ng(t,{breakpoint:a,state:e}),eg(a),r)){const e=`${n.custom}:${n.property}`;o.has(e)||(o.add(e),s.push(n))}a.push(...i,...s)}return a}(d):[],[n,o,d,F,V]),G=t.useMemo(()=>{var e,t;if(!n||"styles"!==o)return[];const a=r.trim(),i=p.length>1,s=(null==(e=Qf().find(e=>e.id===V))?void 0:e.label)??V,l=i?[`${p.length} elements`]:[],c=e=>({kind:"style-snippet",id:`style-snippet-${e.id}`,name:e.name,where:e.css.length>48?`${e.css.slice(0,48)}…`:e.css,snippet:e}),u=e=>({kind:"style-snippet",id:`style-recipe-${e.name}`,name:`?${e.name}`,where:e.description,snippet:{id:`recipe-${e.name}`,name:e.name,css:e.css,savedAt:0},builtin:!0,design:e.framework,columns:e.columns,group:`Recipes · ${e.group}`}),m=e=>({kind:"style-clear",id:`style-clear-${e??"normal"}`,name:i?`Clear ${e?`:${e} `:""}styles on ${p.length} elements`:`Clear all ${e?`:${e} `:""}styles`,where:[Hg(d).label,s].join(" · "),state:e});if(/^\s*\?/.test(r)){const e=r.trim().slice(1).trim().toLowerCase(),t=h.filter(t=>!e||t.name.toLowerCase().includes(e)),n=new Set(t.map(e=>e.name.toLowerCase())),a=function(e){const t=I$(),n=e.toLowerCase();return n?[...t.filter(e=>e.name.startsWith(n)),...t.filter(e=>!e.name.startsWith(n)&&(e.name.includes(n)||e.description.toLowerCase().includes(n)))]:t}(e).filter(e=>!n.has(e.name)),i=[...t.map(e=>({...c(e),name:`?${e.name}`,group:"Your snippets"})),...a.map(u)];return i.length?i:[{kind:"complete",id:"recipe-none",name:`No recipe or snippet called "${e}"`,where:"",text:"?",group:"Recipes"}]}const f=function(e){const t=e.match(/^\s*&?::?(before|after|placeholder|marker|selection|first-letter|first-line)\b\s*\{?\s*/i);if(!t)return null;const n=e.slice(t[0].length).replace(/\}\s*$/,"");return`&::${t[1].toLowerCase()} { ${n} }`}(r);if(/[{}]/.test(r)||D||f){const e=av(d),t=[],n=Qg(f??r).map(e=>{if(!D)return e;const n=function(e){const t=e.some(e=>"position"===e.property&&/absolute/i.test(e.value)),n=e=>{const n=e.value.trim().toLowerCase();return"position"===e.property&&"absolute"===n||!(!t||!["left","top","right","bottom"].includes(e.property))||!("width"!==e.property&&"height"!==e.property||!/^\d*\.?\d+px$/.test(n))||"flex"===e.property&&"none"===n||"order"===e.property||"flex-grow"===e.property&&"0"===n||"font-style"===e.property&&"normal"===n||"mix-blend-mode"===e.property&&"normal"===n||"box-sizing"===e.property};return{kept:e.filter(e=>!n(e)),skipped:e.filter(n)}}(e.declarations);return t.push(...n.skipped),{...e,declarations:n.kept}}),a=d&&!e?Mv(d,n):n.map(e=>({props:{},css:[],rejected:[],state:e.state})),i=e=>Nv(e),o=a.reduce((e,t)=>e+i(t),0),s=a.flatMap(e=>e.rejected),c=[...a.filter(e=>e.state&&i(e)>0).map(e=>`:${e.state} ${i(e)}`),...a.flatMap(e=>e.nested??[]).map(e=>e.selector)],u=e??(0===o?"Nothing in it can be applied":null);return[{kind:"style-batch",id:`style-batch-${r}`,name:f?`Apply ${f.slice(0,f.indexOf("{")).trim()}`:D?"Apply pasted Figma CSS":"Apply pasted CSS",where:u?"Can't apply":[`${o} ${1===o?"style":"styles"}`,...c,...t.length?[`skipped ${[...new Set(t.map(e=>e.property))].join(", ")}`]:[],...s.length?[`${s.length} invalid`]:[],...l].join(" · "),plans:a,blocks:n,problem:u}]}if(/^\s*\.[\w-]*\s*$/.test(r)){const e=zv(d,a),t=i?"One element at a time — its local styles become the class":e.problem;return[{kind:"style-move",id:`style-move-${e.label}`,name:e.existingId?`Move local styles into existing .${e.label}`:`Move local styles into new .${e.label||"…"}`,where:t?"Can't apply":`${e.variants} ${1===e.variants?"variant":"variants"} · local style removed`,plan:{...e,problem:t}}]}const{state:g,body:v,prefix:b}=Yf(r),y=g?`:${g}`:"",k=(e,t="")=>({kind:"complete",id:`style-prop-${e}`,name:e,where:"",text:`${b}${t}${e}: `,group:"Properties"}),w=e=>({kind:"style-current",id:`style-current-${e.state??""}-${e.inherited??""}-${e.custom?"css-":""}${e.property}`,name:e.nested?`${e.property} { ${e.value} }`:`${e.property}: ${e.value}`,where:[!e.nested&&Gv(e.property,e.value)||"",e.state?`:${e.state}`:"",e.inherited?`from ${e.inherited}`:"",e.custom?"Custom CSS":""].filter(Boolean).join(" · "),style:e});if(!a){const e=i?[]:U,t=new Set(e.filter(e=>!e.state).map(e=>e.property)),n=i||e.some(e=>!e.state&&!e.inherited),a=!i&&"local"===Hg(d).kind&&e.some(e=>!e.inherited);return[...e.map(w),...n?[m(null)]:[],...a?[{kind:"complete",id:"style-move-entry",name:"Move these styles to a class…",where:"type .name",text:".",group:"Clear"}]:[],{kind:"complete",id:"recipes-entry",name:"? Recipes & your snippets",where:`${I$().length+h.length} ready-made`,text:"?",group:"Recipes"},...yv().filter(e=>!t.has(e)).map(e=>k(e))]}if(function(e){return/^\s*&?:[a-z-]*$/i.test(e)||null!==Yf(e).state}(r)&&!g){const e=a.replace(/^&?:/,"").toLowerCase();return Jf.filter(t=>t.startsWith(e)).map(e=>({kind:"complete",id:`style-state-${e}`,name:`:${e}`,where:"hover"===e?"also :focus-visible":"",text:`:${e} `,group:"States"}))}if(g&&!v.trim()){const e=i?[]:U.filter(e=>e.state===g),t=new Set(e.map(e=>e.property)),n=i||e.some(e=>!e.inherited);return[...e.map(w),...n?[m(g)]:[],...yv().filter(e=>!t.has(e)).map(e=>k(e))]}const x=function(e){const t=e.lastIndexOf(";"),n=t>=0?e.slice(0,t+1)+" ":"",a=e.slice(t+1).trimStart(),r=a.indexOf(":");return r<0?a?{part:"property",text:a.toLowerCase(),before:n}:null:{part:"value",property:a.slice(0,r).trim().toLowerCase(),text:a.slice(r+1).trim().toLowerCase(),before:`${n}${a.slice(0,r).trim()}: `,raw:a.slice(r+1).trimStart()}}(v);if(!dg(r))return[..."property"===(null==x?void 0:x.part)?kv(x.text).map(e=>k(e)):[]];const E=vv(ug(v)),R=av(d),S=d&&!R?nv(d,E,g):{props:{},css:[],rejected:[]},C=Object.keys(S.props).length+S.css.length,$=R??(S.rejected.length>0?S.rejected.map(e=>e.reason).join(" · "):0===C?"Type a value after the colon":null),N=E.map(e=>({property:e.property,px:Gv(e.property,e.value)})).filter(e=>Boolean(e.px)),T=1===N.length&&1===E.length?`= ${N[0].px}`:N.slice(0,3).map(e=>`${e.property} ${e.px}`).join(", "),M={kind:"style",id:`style-${r}`,name:[y,hv(E)||v.trim()].filter(Boolean).join(" "),where:$?"Can't apply":[...T?[T]:[],`${C} ${1===C?"style":"styles"}`,...g?[`on ${y}`]:[],...S.notes??[],...l].join(" · "),declarations:E,plan:S,problem:$},z=[];if("property"===(null==x?void 0:x.part))kv(x.text).forEach(e=>z.push(k(e,x.before)));else if("value"===(null==x?void 0:x.part)){const e=(null==(t=x.raw.match(/(?:var\(\s*)?-{0,2}[a-zA-Z0-9_-]*$/))?void 0:t[0])??"",n=x.raw.slice(0,x.raw.length-e.length),a=""===n||/^(var\(|--)/i.test(e),r=a?e.replace(/^var\(\s*/i,"").replace(/^--/,"").toLowerCase():"\0",i=/^var\(--[a-z0-9_-]+\)$/i.test(x.text)||!a,o=`${b}${x.before}${n}`,s=i?[]:Cg(x.property),l=i?[]:Sv(x.property),c=l.find(e=>e.prefix.toLowerCase()===r.toLowerCase()),d=(e,t)=>({kind:"complete",id:`style-var-${e.id}`,name:`var(--${e.label})`,where:Rg(e),text:`${o}var(--${e.label})`,group:t??(c?`Variables · ${c.label}`:"Variables"),apply:!0}),u=/^(var\(\s*)?-*$/i.test(e)&&""!==e,p=()=>l.forEach(e=>z.push(e.only?d(e.only,e.duplicate?"Copies (DUP_)":"Single variables"):{kind:"complete",id:`style-vargroup-${e.prefix}`,name:`var(--${e.label})`,where:`${e.count} variables`,text:`${o}var(--${e.prefix}`,group:e.duplicate?"Copies (DUP_)":"Variable groups"}));if("border"!==x.property||x.raw.trim())if(i||x.raw.trim()){if(u&&s.length>12&&l.length>1)p();else if(c)s.filter(e=>e.label.toLowerCase().startsWith(r.toLowerCase())).slice(0,40).forEach(e=>z.push(d(e)));else if(!i){const e=s.filter(e=>e.label.toLowerCase().includes(r.toLowerCase()));[...e.filter(e=>e.label.toLowerCase().startsWith(r.toLowerCase())),...e.filter(e=>!e.label.toLowerCase().startsWith(r.toLowerCase()))].slice(0,12).forEach(e=>z.push(d(e)))}}else{const e=Cv(x.property);e.variables.length+e.groups.length>0?(e.variables.forEach(e=>z.push(d(e,"Suggested variables"))),e.groups.forEach(e=>z.push({kind:"complete",id:`style-vargroup-${e.prefix}`,name:`var(--${e.label})`,where:`${e.count} variables`,text:`${o}var(--${e.prefix}`,group:"Suggested variables"})),s.length>e.variables.length&&z.push({kind:"complete",id:"style-var-browse",name:"Browse all variables",where:`${s.length} variables`,text:`${o}var(--`,group:"Suggested variables"})):s.length>12&&l.length>1?p():s.forEach(e=>z.push(d(e)))}else;const m=function(e){var t,n;const a=(null==(t=lg[e])?void 0:t.includes(":"))?e:lg[e]??e,r=ig()[a],i="union"===(null==r?void 0:r.kind)?Object.values(r.prop_types??{}).find(e=>{var t;return null==(t=e.settings)?void 0:t.enum}):r;return(null==(n=null==i?void 0:i.settings)?void 0:n.enum)??sg[e]??sg[a]??[]}(x.property);if(m.length>0&&!m.includes(x.text))m.filter(e=>e.startsWith(x.text)).slice(0,12).forEach(e=>z.push({kind:"complete",id:`style-value-${e}`,name:e,where:x.property,text:`${b}${x.before}${e}`,group:"Values",apply:!0}));else if(L=x.property,!Boolean(_g(L))&&"grid"!==L&&"border"!==L){const e=v.slice(v.lastIndexOf(":")+1).trim(),t=x.before.slice(0,x.before.lastIndexOf(x.property));kv(x.property,6).forEach(n=>z.push({kind:"complete",id:`style-fix-${n}`,name:n,where:"",text:`${b}${t}${n}: ${e}`,group:"Did you mean"}))}}var L;return M.problem&&z.length>0?[...z,M]:[M,...z]},[n,o,r,d,p,U,h,D,V]),H="styles"===o?G:"classes"===o?j:""===r.trim()?L:A;t.useEffect(()=>{if(!n)return;const e=/^\s*\//.test(r)?"widgets":/^\s*\?/.test(r)?"styles":Q$(r)||nN(r)?"classes":dg(r)||Yf(r).state||/[{}]/.test(r)?"styles":null;e&&e!==o&&s(e)},[n,r,o]);const K=t.useCallback(()=>{Ov||Vv()},[]);t.useEffect(()=>{if(!n||"styles"!==o||!d||p.length>1||av(d))return void K();const e=H[x];let t=null;if("style"!==(null==e?void 0:e.kind)||e.problem)if("style-batch"!==(null==e?void 0:e.kind)||e.problem){if("style-snippet"===(null==e?void 0:e.kind))t=Qg(e.snippet.css);else if("complete"===(null==e?void 0:e.kind)&&e.apply){const{state:n,body:a}=Yf(e.text);t=[{state:n,declarations:ug(a)}]}}else t=e.blocks;else t=[{state:e.plan.state??null,declarations:e.declarations}];t?function(e,t){var n,a,r;const i=lv();if(!i)return;const o=Hg(e),s="class"===o.kind&&o.id?String((null==(r=null==(a=null==(n=Gg())?void 0:n.actions)?void 0:a.resolveCssName)?void 0:r.call(a,o.id))??o.label.replace(/^\./,"")):null;let l=s?`.${s.replace(/[^\w-]/g,"")}`:`[data-id="${e.replace(/"/g,"")}"]`;if(!s){const t=Dv(e);t&&(Iv(),t.setAttribute(Bv,e),l=`[${Bv}="${e.replace(/"/g,"")}"]`)}const c=t.map(e=>{const t=e.selector?e.selector.split(",").map(e=>e.trim().replace(/&/g,l)).join(", "):e.state?`${l}:${e.state}`:l,n=vv(e.declarations).flatMap(Fv).map(e=>`${e.property}: ${e.value.replace(/\s*!important\s*$/i,"")} !important;`).join(" ");return n?`${t} { ${n} }`:""});Ov=!1,Pv+=1;let d=i.querySelector(`#${Av}`);d||(d=i.ownerDocument.createElement("style"),d.id=Av),i.appendChild(d),d.textContent=c.filter(Boolean).join("\n");try{(window.kitstarterPalette??(window.kitstarterPalette={})).lastPreview={element:e,target:o.label,node:(()=>{const t=s?null:Dv(e);return t?`<${t.tagName.toLowerCase()} class="${t.getAttribute("class")??""}">`:null})(),css:d.textContent,at:(new Date).toISOString()}}catch{}}(d,t):K()},[n,o,x,H,d,p,K]),t.useEffect(()=>K,[K]),t.useEffect(()=>{E(0)},[r,o]);const q=t.useCallback(()=>{y(null),a(!1),w(null),i(""),E(0),s("widgets")},[]),J=t.useCallback(async e=>{const t=(p.length?p:d?[d]:[]).filter(e=>!av(e));0!==t.length&&(await async function(e,t,n){var a;const r=window.$e,i=e.length>1?null==(a=null==r?void 0:r.internal)?void 0:a.call(r,"document/history/start-log",{type:"change",title:n}):null,o=new Set;let s=0,l=0;try{for(const n of e){const e=Hg(n),a="class"===e.kind?`class:${e.id}`:`local:${n}`;if(o.has(a))continue;o.add(a);let r=!1;for(const i of t(n))0!==Nv(i)&&(s+=await mv(n,i),r=!0);r&&(l+=1)}}finally{i&&r.internal("document/history/end-log",{id:i})}return{elements:l,styles:s}}(t,e,t.length>1?`${t.length} elements`:"Styles"),i(""),B(e=>e+1))},[d,p]),Y=t.useCallback(async t=>{if(R)return;S(!0);const n="styles"===o&&d&&function(){var e;const t=document.getElementById("elementor-preview-iframe");return Boolean(null==(e=null==t?void 0:t.contentDocument)?void 0:e.getElementById("kitstarter-live-preview"))}(),a=n&&d?Wv(d):"",r=n?(Ov=!0,Pv+=1,Pv):0;K();try{if("complete"===t.kind){if(t.apply&&"styles"===o&&d&&!av(d)){const{state:e,body:n}=Yf(t.text),a=vv(ug(n)),r=nv(d,a,e);if(0===r.rejected.length&&Nv(r)>0)return void(await J(t=>[nv(t,a,e)]))}return void i(t.text)}if("style"===t.kind)return t.problem||!d?void nf("Can't apply that",t.problem??"Select an element first",5e3):void(await J(e=>[nv(e,t.declarations,t.plan.state??null)]));if("style-move"===t.kind)return t.plan.problem||!d?void nf("Can't move the styles",t.plan.problem??"Select an element first",5e3):(await Lv(d,t.plan),nf("Moved to a class",`The local styles are now .${t.plan.label}, on this element — put it on others to reuse the look.`,4e3),i(""),void B(e=>e+1));if("style-clear"===t.kind){if(!d)return;return void(await J(e=>[$v(e,t.state)]))}if("style-snippet"===t.kind){if(!d||av(d))return void nf("Can't apply that",av(d)??"Select an element first",5e3);const e=Qg(t.snippet.css);return void(await J(t=>Mv(t,e)))}if("style-batch"===t.kind){if(t.problem||!d)return void nf("Can't apply that",t.problem??"Select an element first",5e3);await J(e=>Mv(e,t.blocks));const e=t.plans.flatMap(e=>e.rejected);return void(e.length&&nf("Applied — some lines skipped",e.map(e=>e.reason).join(" · "),6e3))}if("style-current"===t.kind){const e=t.style.state?`:${t.style.state} `:"";return t.style.nested?void i(`${t.style.property} { ${t.style.value} }`):void(!t.style.custom&&t.style.value.startsWith("(")?i(`${e}${t.style.property}: `):i(`${e}${t.style.property}: ${t.style.value}`))}if("component"===t.kind)return D$(t.component),nf("Component added",`${t.name} is on the page.`),void q();if("saved"===t.kind){const e=e$(t.nodes,d);return nf("Structure added",`${e} ${1===e?"element is":"elements are"} on the page.`),void q()}if("structure"===t.kind){if(t.problem)return void nf("Can't build that",t.problem,6e3);const e=e$(t.nodes,d);return nf("Structure added",`${e} ${1===e?"element is":"elements are"} on the page.`),void q()}if("widget"===t.kind)return $C(t.widget,t.settings,{atRoot:t.atRoot,targetId:d}),u(c$()[0]??d),nf("Added",`${t.name} is on the page.`),void q();if("link"===t.kind){if(t.problem||!t.edit)return void nf("Can't set the link",t.problem??"Type the address after link:",5e3);const e=function(e,t){var n,a,r,i,o;const s=window.$e,l=e.length>1?null==(n=null==s?void 0:s.internal)?void 0:n.call(s,"document/history/start-log",{type:"change",title:"Link"}):null;let c=0;try{for(const n of e)J$(n)?(null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.editorElements)?void 0:r.updateElementSettings)||i.call(r,{id:n,props:{link:t.url?{$$type:"link",value:{destination:{$$type:"url",value:t.url},isTargetBlank:{$$type:"boolean",value:t.newTab}}}:null},withHistory:!0}),c+=1):Y$(n)&&(null==(o=null==s?void 0:s.run)||o.call(s,"document/elements/settings",{container:K$(n),settings:{link:{url:t.url??"",is_external:t.newTab?"on":"",nofollow:"",custom_attributes:""}}}),c+=1)}finally{l&&s.internal("document/history/end-log",{id:l})}return c}(p.length?p:d?[d]:[],t.edit);return nf(t.edit.url?"Link set":"Link removed",e>1?`On ${e} elements.`:t.edit.url??"",2e3),i(""),void P(e=>e+1)}if("link-current"===t.kind)return void i(t.text);if("tag"===t.kind){if(t.problem)return void nf("Can't change the tag",t.problem,5e3);const e=function(e,t){var n,a,r,i,o;const s=window.$e,l=e.length>1?null==(n=null==s?void 0:s.internal)?void 0:n.call(s,"document/history/start-log",{type:"change",title:"Tag"}):null;let c=0;try{for(const n of e){const e=tN(n);e&&e.options.includes(t)&&e.current!==t&&(e.atomic?null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.editorElements)?void 0:r.updateElementSettings)||i.call(r,{id:n,props:{tag:{$$type:"string",value:t}},withHistory:!0}):null==(o=null==s?void 0:s.run)||o.call(s,"document/elements/settings",{container:eN(n),settings:{[e.key]:t}}),c+=1)}}finally{l&&s.internal("document/history/end-log",{id:l})}return c}(p.length?p:d?[d]:[],t.tag);return 0===e?void nf("Nothing to change",`Already <${t.tag}>.`,2e3):(nf("Tag changed",e>1?`${e} elements are <${t.tag}>.`:`Now <${t.tag}>.`,2e3),i(""),void P(e=>e+1))}if("tag-current"===t.kind)return void i("<");if("attribute"===t.kind){if(t.problem)return void nf("Can't apply that",t.problem,5e3);const e=mN(p.length?p:d?[d]:[],t.edit);return nf("Attributes updated",e>1?`On ${e} elements.`:"On this element.",2e3),i(""),void P(e=>e+1)}if("attribute-current"===t.kind)return void i(t.text);if("class"===t.kind&&p.length>1){const e=function(e,t){const n=e.filter(e=>Ff(e));if(0===n.length)throw new Error("None of these elements can carry classes — they are Elementor 3 widgets");const a=n.every(e=>jf(e).includes(t));return Wf("Classes",()=>n.forEach(e=>Vf(e,t,!a))),!a}(p,t.classId);return e&&Uf(p,t.classId),nf(e?"Class added":"Class removed",`${t.name} ${e?"is on":"is off"} ${p.length} elements.`,2500),void q()}if("create-class"===t.kind&&p.length>1){const e=function(e,t){var n,a,r,i;const o=e.filter(e=>Ff(e));if(0===o.length)throw new Error("None of these elements can carry classes — they are Elementor 3 widgets");const s=null==(n=zf())?void 0:n.actions;if(!(null==s?void 0:s.create))throw new Error("Classes cannot be created here");const l=s.create(t,[]);return Wf("Classes",()=>o.forEach(e=>Vf(e,l,!0))),null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.editorDocuments)?void 0:r.setDocumentModifiedStatus)||i.call(r,!0),l}(p,t.label);return Uf(p,e),nf("Class created",`${t.label} is on ${p.length} elements.`,2500),void q()}if("class"===t.kind){if(!d)throw new Error("Select an element first");const e=Df(d,t.classId);return e&&Hf(d,t.classId),nf(e?"Class added":"Class removed",`${t.name} ${e?"is on":"is off"} this element.`,2500),void q()}if("create-class"===t.kind){if(!d)throw new Error("Select an element first");const e=Gf(d,t.label);return Hf(d,e),nf("Class created",`${t.label} is on this element.`,2500),void q()}if("found"===t.kind)return function(e){var t,n,a,r,i,o;const s=e.map(e=>{var t,n;return null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e)}).filter(Boolean);if(!s.length)return;null==(n=null==(t=window.$e)?void 0:t.run)||n.call(t,"document/elements/select",{containers:s});const l=(null==(r=null==(a=s[0].view)?void 0:a.$el)?void 0:r[0])??(null==(i=s[0].view)?void 0:i.el);null==(o=null==l?void 0:l.scrollIntoView)||o.call(l,{block:"center",behavior:"smooth"})}(t.elementIds),nf("Selected",`${t.elementIds.length} ${1===t.elementIds.length?"element wears":"elements wear"} ${t.name} — open the palette again to style them together.`,3500),void q();if("library-search"===t.kind)return e(vy(null)),e(gy(void 0)),e(my(Mx())),e(ky(t.term)),e(py(!0)),void q()}catch(s){nf("Could not do that",s.message,5e3)}finally{S(!1),n&&d&&async function(e,t,n){const a=Date.now()+2e3;for(;Date.now()<a;){if(n!==Pv)return;if(Wv(e)!==t)break;await new Promise(e=>setTimeout(e,30))}n===Pv&&(await new Promise(e=>requestAnimationFrame(()=>e(null))),n===Pv&&(Ov=!1,Vv()))}(d,a,r)}},[q,R,d,p,o,J,e,K]),X=t.useCallback(e=>{const t=P$().find(t=>t.abbreviation===e.trim());y({mode:"save",abbreviation:e.trim(),id:null==t?void 0:t.id,name:(null==t?void 0:t.name)??""})},[]),Q=t.useCallback(e=>{y({mode:"rename",abbreviation:e.abbreviation,id:e.id,name:e.name??""})},[]),Z=t.useCallback(()=>{var e;if(!b)return;if("snippet"===b.kind){if("rename"===b.mode&&b.id)f(function(e,t,n){const a=t.trim(),r=n.trim(),i=gN().map(t=>t.id===e?{...t,name:a||t.name,css:r||t.css}:t);return vN(i),i}(b.id,b.name,k?r:b.abbreviation)),nf("Snippet saved",`${b.name.trim()||"Your snippet"} is updated.`,2500),w(null),i("");else{const t=function(e,t){const n=e.trim();if(!n)return gN();const a=(null==t?void 0:t.trim())||function(e){return e.replace(/[{}]/g,";").split(";").map(e=>{var t;return null==(t=e.split(":")[0])?void 0:t.trim()}).filter(e=>e&&!e.startsWith(".")).slice(0,2).join(", ")||"Snippet"}(n),r=gN().filter(e=>e.name.toLowerCase()!==a.toLowerCase()),i=[{id:`snippet-${Date.now().toString(36)}`,name:a,css:n,savedAt:Date.now()},...r];return vN(i),i}(b.abbreviation,b.name);f(t),nf("Snippet saved",`${(null==(e=t[0])?void 0:e.name)??"It"} is in the Style tab — type its name to apply it.`,3500),i("")}return void y(null)}const t=b.name.trim()||b.abbreviation;"rename"===b.mode&&b.id?(v(function(e,t){const n=t.trim(),a=P$().map(t=>t.id===e?{...t,name:n||void 0}:t);return j$(a),a}(b.id,b.name)),nf("Renamed",`Saved as ${t}.`,2500)):(v(function(e,t){const n=e.trim();if(!n)return P$();const a=P$().find(e=>e.abbreviation===n),r=P$().filter(e=>e.abbreviation!==n),i=null==t?void 0:t.trim(),o=[{id:(null==a?void 0:a.id)??Math.random().toString(16).slice(2,10),abbreviation:n,name:i||(null==a?void 0:a.name),savedAt:Date.now()},...r];return j$(o),o}(b.abbreviation,b.name)),nf("Structure saved",`${t} is at the top of Elements.`,3e3)),y(null)},[b,k,r]),ee=t.useCallback(()=>{y(null),k&&(w(null),i(""))},[k]),te=t.useCallback(e=>{v(function(e){const t=P$().filter(t=>t.id!==e);return j$(t),t}(e.id)),E(0)},[]),ne=t.useCallback(e=>{y(k?t=>t??{mode:"rename",kind:"snippet",abbreviation:e.trim(),id:k.id,name:k.name}:{mode:"save",kind:"snippet",abbreviation:e.trim(),name:""})},[k]),ae=t.useCallback(e=>{w(e),i(e.css),E(0),y({mode:"rename",kind:"snippet",abbreviation:e.css,id:e.id,name:e.name})},[]),re=t.useCallback(e=>{f(function(e){const t=gN().filter(t=>t.id!==e);return vN(t),t}(e.id)),E(0)},[]);t.useEffect(()=>{const e=e=>{if("classes"===e.scope){const t=c$(),n=e.elementId??t[0]??null;if(!n)return;return u(n),m(t.length>1?t:[n]),s("classes"),void a(!0)}const t=c$(),n=e.elementId??t[0]??null;u(n),m(t.length>1?t:n?[n]:[]),l.current&&"widgets"!==c.current?s("widgets"):a(e=>!e)},t=t=>{e(t.detail)};window.addEventListener(aC,t);const n=function(){const e=lC;return lC=null,e}();return n&&e(n),()=>window.removeEventListener(aC,t)},[]);const ie=t.useCallback(e=>{if(b)return void(k&&"Enter"===e.key?(e.preventDefault(),Z()):k&&"Escape"===e.key&&(e.preventDefault(),ee()));if("Escape"===e.key)return e.stopPropagation(),void q();if("styles"===o&&e.altKey&&("ArrowUp"===e.key||"ArrowDown"===e.key)){const t=e.target,n=t.value??"",a=t.selectionStart??n.length,r=[...n.matchAll(/-?\d*\.?\d+/g)],o=r.find(e=>(e.index??0)<=a&&a<=(e.index??0)+e[0].length)??[...r].reverse().find(e=>(e.index??0)+e[0].length<=a)??r[0];if(o&&void 0!==o.index){e.preventDefault();const a=o[0].includes(".")?o[0].split(".")[1].length||1:0,r=(a?e.shiftKey?1:.1:e.shiftKey?10:1)*("ArrowUp"===e.key?1:-1),s=(Number(o[0])+r).toFixed(a).replace(/^-0(\.0+)?$/,"0"),l=n.slice(0,o.index)+s+n.slice(o.index+o[0].length),c=o.index+s.length;return i(l),void window.requestAnimationFrame(()=>t.setSelectionRange(c,c))}}if("Tab"===e.key){e.preventDefault();const t=H[x];if("styles"===o&&!e.shiftKey&&"style-snippet"===(null==t?void 0:t.kind))return void i(t.snippet.css);if(("styles"===o||"classes"===o)&&""!==r.trim()&&!e.shiftKey&&"complete"===(null==t?void 0:t.kind))return void i(t.text);const n=["widgets","classes","styles"];return void s(t=>{const a=n.indexOf(t),r=e.shiftKey?n.length-1:1;return n[(a+r)%n.length]})}if("ArrowDown"===e.key)return e.preventDefault(),void E(e=>Math.min(e+1,H.length-1));if("ArrowUp"===e.key)return e.preventDefault(),void E(e=>Math.max(e-1,0));const t=H[x];return(e.metaKey||e.ctrlKey)&&"s"===e.key.toLowerCase()?(e.preventDefault(),void("structure"!==(null==t?void 0:t.kind)||t.problem?"style"!==(null==t?void 0:t.kind)&&"style-batch"!==(null==t?void 0:t.kind)||t.problem||ne(r):X(r))):(e.metaKey||e.ctrlKey)&&"Backspace"===e.key&&"style-current"===(null==t?void 0:t.kind)&&!t.style.inherited&&d?(e.preventDefault(),Ev(d,t.style),void B(e=>e+1)):(e.metaKey||e.ctrlKey)&&"Backspace"===e.key&&"attribute-current"===(null==t?void 0:t.kind)&&d?(e.preventDefault(),mN([d],t.edit),void P(e=>e+1)):!e.metaKey&&!e.ctrlKey||"Backspace"!==e.key||"style-snippet"!==(null==t?void 0:t.kind)||t.builtin?(e.metaKey||e.ctrlKey)&&"Backspace"===e.key&&"saved"===(null==t?void 0:t.kind)?(e.preventDefault(),void te(t.saved)):void("Enter"===e.key&&t&&(e.preventDefault(),Y(t))):(e.preventDefault(),void re(t.snippet))},[x,q,Y,H,X,te,r,b,o,d,ne,re,k,Z,ee]);return{open:n,close:q,query:r,setQuery:i,results:H,target:d,targetTakesClasses:p.length>1?p.some(e=>Ff(e)):Ff(d),targetElement:qf(d),styledCount:U.length,pasteText:e=>!!function(e){return/[{}]|\/\*/.test(e)||e.includes("\n")&&/[a-z-]+\s*:[^;]+;/i.test(e)}(e)&&(I(function(e){return tv.test(e)||/\bflex:\s*none\b/i.test(e)&&/\border:\s*\d+/i.test(e)}(e)),i(Yg(e).replace(/\s+/g," ").trim()),s("styles"),!0),removeAttribute:e=>{d&&(mN([d],e),P(e=>e+1))},targetCount:p.length,saveAsSnippet:ne,renameStyleSnippet:ae,forgetSnippet:re,styleTargetLabel:n&&"styles"===o?Hg(d).label:"local",targetStyleProblem:av(d),device:V,devices:n?Qf():[],unstyle:e=>{d&&(Ev(d,e),B(e=>e+1))},appliedCount:$.filter(e=>e.applied).length,suggesting:""===r.trim(),widgetCount:z.length,scope:o,setScope:s,active:x,setActive:E,inserting:R,insert:Y,save:X,rename:Q,forget:te,naming:b,setNamingName:e=>y(t=>t?{...t,name:e}:t),editingSnippet:k,stopEditingSnippet:()=>{w(null),i("")},confirmName:Z,cancelName:ee,onKeyDown:ie}}function kN(e,t){switch(e.kind){case"saved":return"Saved";case"component":return"Components";case"structure":return"Structure";case"complete":return e.group??"Complete the name";case"style":return"Apply";case"style-current":return e.style.state?`On :${e.style.state}`:"On this element";case"style-batch":return"Paste";case"style-clear":return"Clear";case"style-move":return"Move to a class";case"attribute":return"Set";case"tag":return"Tag";case"link":return"Link";case"link-current":case"tag-current":case"attribute-current":return"Attributes";case"style-snippet":return e.group??"Your snippets";case"class":return e.total&&e.total>1?e.applied?"On all selected":e.count?"On some selected":"Available classes":e.applied?"On this element":"Available classes";case"create-class":return"New class";case"library-search":return"Library";case"found":return"Classes on this page";default:return t?"Common elements":"Elements"}}function wN(e,t=0,n=[]){for(const a of e)n.push({depth:t,node:a}),wN(a.children,t+1,n);return n}function xN(){var n,a,r,i,o,s,l,c,d,u;const{open:p,close:m,query:h,setQuery:f,results:g,suggesting:v,widgetCount:b,scope:y,setScope:k,target:w,targetTakesClasses:x,targetElement:E,appliedCount:R,styledCount:S,styleTargetLabel:C,pasteText:$,targetCount:N,removeAttribute:T,saveAsSnippet:M,renameStyleSnippet:z,forgetSnippet:L,targetStyleProblem:A,unstyle:O,device:P,devices:j,active:F,setActive:B,inserting:D,insert:I,save:V,rename:W,forget:U,naming:G,setNamingName:H,editingSnippet:K,stopEditingSnippet:q,confirmName:J,cancelName:Y,onKeyDown:X}=yN(),Q=t.useRef(null),Z=t.useRef(null),ee=t.useRef(null);t.useEffect(()=>{var e;p&&(null==(e=Q.current)||e.focus())},[p]),t.useEffect(()=>{if(!p)return;const e=Z.current;if(!e)return;const t=t=>{const n=t.relatedTarget;n&&e.contains(n)||window.setTimeout(()=>{const e=Z.current;if(!e||e.contains(document.activeElement))return;const t=e.querySelector(".palette__naming input")??Q.current;null==t||t.focus()},0)};return e.addEventListener("focusout",t),()=>e.removeEventListener("focusout",t)},[p]),t.useEffect(()=>{var e;p&&!G&&(null==(e=Q.current)||e.focus())},[p,G]);const te=t.useRef(!1);return t.useEffect(()=>{if(te.current)return void(te.current=!1);const e=ee.current,t=null==e?void 0:e.querySelector("[data-active='true']");if(!e||!t)return;const n=t.closest("li")??t,a=n.previousElementSibling,r=(((null==a?void 0:a.classList.contains("palette__caption"))?a:null)??n).offsetTop,i=n.offsetTop+n.offsetHeight,o=parseFloat(getComputedStyle(e).paddingBottom)||0;r<e.scrollTop?e.scrollTop=Math.max(0,r-o):i>e.scrollTop+e.clientHeight&&(e.scrollTop=i-e.clientHeight+o)},[F]),e.createPortal(React.createElement(qr,null,p&&React.createElement(EN,{className:"ks-portal","data-kitstarter-palette":"",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.12,ease:"easeOut"}},React.createElement("div",{className:"palette__backdrop",onClick:m}),React.createElement(Kl.div,{ref:Z,className:"palette__box",initial:{opacity:0,y:-8},animate:{opacity:1,y:0},exit:{opacity:0,y:-4},transition:{duration:.12,ease:"easeOut"},onKeyDown:X},React.createElement("div",{className:"palette__field"},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},React.createElement("circle",{cx:"11",cy:"11",r:"8"}),React.createElement("path",{d:"m21 21-4.3-4.3"})),K&&!G&&React.createElement("span",{className:"palette__editing",title:"Change the CSS here, then Save (⌘S) to update the snippet"},"Editing ?",K.name,React.createElement("button",{type:"button","aria-label":"Stop editing",onClick:q},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"9",height:"9",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round","aria-hidden":!0},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"})))),React.createElement("input",{ref:Q,type:"text",value:h,placeholder:"widgets"===y?"Add an element, build one (@section>h2+p), or /class to select":"classes"===y?"Class, [attribute=value], #id, <tag> or link: /page…":"font-size: 24px; color: red",onChange:e=>f(e.target.value),onPaste:e=>{const t=e.clipboardData.getData("text/plain");$(t)&&e.preventDefault()}}),K&&G?React.createElement("button",{type:"button",className:"palette__save",title:`Save changes to ?${K.name} (↵)`,onClick:J},"Save ",React.createElement("kbd",null,"↵")):G||"structure"!==(null==(n=g[0])?void 0:n.kind)&&"style"!==(null==(a=g[0])?void 0:a.kind)&&"style-batch"!==(null==(r=g[0])?void 0:r.kind)||g[0].problem?React.createElement("kbd",null,"esc"):React.createElement("button",{type:"button",className:"palette__save",title:"structure"===g[0].kind?"Save this structure (⌘S)":K?`Save changes to ?${K.name} (⌘S)`:"Save these styles as a snippet (⌘S)",onClick:()=>"structure"===g[0].kind?V(h):M(h)},"Save ",React.createElement("kbd",null,"⌘"),React.createElement("kbd",null,"S"))),React.createElement("div",{className:"palette__tabs",role:"tablist"},React.createElement("button",{type:"button",role:"tab","aria-selected":"widgets"===y,"data-active":"widgets"===y,onClick:()=>k("widgets")},"Elements",React.createElement("span",{className:"palette__chord"},"cmd"===iC()?"⌘K":"⌥⌘K"),""!==h.trim()&&React.createElement("span",{className:"palette__count","data-empty":0===b},b)),React.createElement("button",{type:"button",role:"tab","aria-selected":"classes"===y,"data-active":"classes"===y,"data-unavailable":!w||!x,title:w?x?void 0:"This element can't carry classes — it is an Elementor 3 widget":"Select an element on the canvas first",onClick:()=>k("classes")},"Selector",React.createElement("span",{className:"palette__chord"},"⌘↵")),React.createElement("button",{type:"button",role:"tab","aria-selected":"styles"===y,"data-active":"styles"===y,"data-unavailable":Boolean(A),title:A??void 0,onClick:()=>k("styles")},"Style"),React.createElement("span",{className:"palette__switch"},React.createElement("kbd",null,"⇥")," Tab to switch")),G&&React.createElement("div",{className:"palette__naming"},React.createElement("label",null,React.createElement("span",null,"snippet"===G.kind?"rename"===G.mode?"Snippet name":"Name this snippet":"rename"===G.mode?"Rename structure":"Name this structure"),React.createElement("input",{autoFocus:!0,type:"text",value:G.name,placeholder:G.abbreviation,onChange:e=>H(e.target.value),onKeyDown:e=>{"Enter"===e.key?(e.preventDefault(),e.stopPropagation(),J()):"Escape"===e.key&&(e.preventDefault(),e.stopPropagation(),Y())}})),!K&&React.createElement("code",{className:"palette__naming-abbr"},G.abbreviation),React.createElement("span",{className:"palette__naming-hint"},K?React.createElement(React.Fragment,null,"Change the CSS above and the name here · ",React.createElement("kbd",null,"↵")," or Save updates the snippet · ",React.createElement("kbd",null,"esc")," cancel"):React.createElement(React.Fragment,null,React.createElement("kbd",null,"↵")," save · ",React.createElement("kbd",null,"esc")," cancel ·"," ","snippet"===G.kind?"leave it empty to name it after its first properties":"leave it empty to use the abbreviation"))),!G&&"classes"===y&&w&&x&&E&&React.createElement("div",{className:"palette__context"},React.createElement("span",{className:"palette__context-label"},"Styling"),React.createElement("strong",null,N>1?`${N} elements`:E.label),N<=1&&E.label!==E.kind&&React.createElement("span",{className:"palette__context-kind"},E.kind),React.createElement("span",{className:"palette__context-count"},0===R?N>1?"no class on all of them":"no classes yet":`${R} ${1===R?"class":"classes"}${N>1?" on all":""}`)),!G&&"styles"===y&&!A&&E&&React.createElement("div",{className:"palette__context"},React.createElement("span",{className:"palette__context-label"},"Styling"),React.createElement("strong",null,N>1?`${N} elements`:E.label),React.createElement("span",{className:"palette__context-target"+("local"===C?"":" is-class"),title:"local"===C?"Writing to this element's own style. Select a class in Elementor's Style tab to style the class instead.":`Writing to the class ${C} — every element wearing it changes.`},C),React.createElement("span",{className:"palette__context-count"},N>1?"each as its own":0===S?"no styles yet":`${S} ${1===S?"style":"styles"}`," · ",(null==(i=j.find(e=>e.id===P))?void 0:i.label)??P)),"styles"===y&&A&&React.createElement("p",{className:"palette__notice"},"Select an element first"===A?"Select an Elementor 4 element on the canvas, then open the palette.":`${A}.`),"classes"===y&&!w&&React.createElement("p",{className:"palette__notice"},"Select an element on the canvas, then press Cmd+Enter."),"classes"===y&&w&&!x&&React.createElement("p",{className:"palette__notice"},"This element can't carry classes — it is an Elementor 3 widget. Select an Elementor 4 element instead."),!G&&(g.length>0||""!==h.trim())&&React.createElement("ul",{ref:ee,className:"palette__results"},g.map((e,n)=>{const a=kN(e,v),r=g[n-1],i=!r||kN(r,v)!==a;return React.createElement(t.Fragment,{key:e.id},i&&React.createElement("li",{className:"palette__caption"},a),React.createElement("li",{className:"palette__row"},React.createElement("button",{type:"button","data-active":n===F,disabled:D,onMouseMove:()=>{n!==F&&(te.current=!0,B(n))},onClick:()=>I(e),title:"saved"===e.kind&&e.saved.name?e.saved.abbreviation:void 0},"component"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.376a1 1 0 0 0-1.414 0z"}),React.createElement("path",{d:"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"}),React.createElement("path",{d:"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"}),React.createElement("path",{d:"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}))):"found"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m21 21-4.34-4.34"}),React.createElement("circle",{cx:"11",cy:"11",r:"8"}))):"link"===e.kind||"link-current"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}),React.createElement("path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"}))):"tag"===e.kind||"tag-current"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m16 18 6-6-6-6"}),React.createElement("path",{d:"m8 6-6 6 6 6"}))):"attribute"===e.kind||"attribute-current"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M16 3h3v18h-3"}),React.createElement("path",{d:"M8 21H5V3h3"}))):"style-snippet"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}))):"style-move"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}),React.createElement("circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}))):"style-clear"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"}),React.createElement("path",{d:"M22 21H7"}),React.createElement("path",{d:"m5 11 9 9"}))):"style"===e.kind||"style-current"===e.kind||"style-batch"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m14.622 17.897-10.68-2.913"}),React.createElement("path",{d:"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"}),React.createElement("path",{d:"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 .8.325c2.254-.137 5.567-3.136 6.585-6.028"}))):"complete"===e.kind&&e.icon?React.createElement("i",{className:`palette__icon ${e.icon}`,"aria-hidden":!0}):"complete"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M5 12h14"}),React.createElement("path",{d:"m12 5 7 7-7 7"}))):"structure"===e.kind||"saved"===e.kind?React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{width:"8",height:"8",x:"3",y:"3",rx:"1"}),React.createElement("path",{d:"M13 7h8"}),React.createElement("path",{d:"M13 11h5"}),React.createElement("rect",{width:"8",height:"8",x:"3",y:"13",rx:"1"}),React.createElement("path",{d:"M13 17h8"}))):"class"===e.kind||"create-class"===e.kind?React.createElement("span",{className:"palette__icon"+("class"===e.kind&&e.applied?" is-applied":""),"aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},"create-class"===e.kind?React.createElement(React.Fragment,null,React.createElement("path",{d:"M5 12h14"}),React.createElement("path",{d:"M12 5v14"})):e.applied?React.createElement("path",{d:"M20 6 9 17l-5-5"}):React.createElement(React.Fragment,null,React.createElement("path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}),React.createElement("circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"})))):"widget"===e.kind?React.createElement("i",{className:`palette__icon ${e.widget.icon}`,"aria-hidden":!0}):React.createElement("span",{className:"palette__icon","aria-hidden":!0},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}),React.createElement("path",{d:"M3 9h18"}))),"create-class"===e.kind&&React.createElement("span",{className:"palette__create"},"Create"),React.createElement("span",{className:"palette__name"+("class"===e.kind||"create-class"===e.kind||"structure"===e.kind||"style"===e.kind||"style-current"===e.kind||"attribute"===e.kind||"attribute-current"===e.kind||"tag"===e.kind||"tag-current"===e.kind||"saved"===e.kind&&!e.saved.name||"complete"===e.kind?" is-class":"")},e.name),("structure"===e.kind||"style"===e.kind||"style-batch"===e.kind||"attribute"===e.kind||"tag"===e.kind||"link"===e.kind)&&e.problem&&React.createElement("span",{className:"palette__problem"},e.problem),"style-move"===e.kind&&e.plan.problem&&React.createElement("span",{className:"palette__problem"},e.plan.problem),"styles"===y&&("style"===e.kind||"style-current"===e.kind||"complete"===e.kind||"style-snippet"===e.kind)&&React.createElement("span",{className:"palette__swatches","aria-hidden":!0},function(e,t=3){const n=[],a=e.replace(/(^|[;{\s])[a-z-]+\s*:/gi,"$1 "),r=new RegExp("#[0-9a-f]{3,8}\\b|(?:rgba?|hsla?|oklch|lab|lch)\\([^)]*\\)|var\\(\\s*--[\\w-]+\\s*\\)|(?<![\\w-])[a-z]+(?![\\w-])","gi"),i=e=>{var t;return"undefined"!=typeof CSS&&(null==(t=CSS.supports)?void 0:t.call(CSS,"color",e))};let o=null;for(const s of a.match(r)??[]){let e=null;if(/^var\(/i.test(s)){const t=s.replace(/^var\(\s*--|\s*\)$/g,"");o??(o=bg().filter(e=>"global-color-variable"===e.type));const n=o.find(e=>e.label===t);e=n&&i(n.value)?n.value:null}else!Tv.has(s.toLowerCase())&&i(s)&&(e=s);if(e&&!n.includes(e)&&n.push(e),n.length>=t)break}return n}("style-snippet"===e.kind?e.snippet.css:`${e.name} ${"complete"===e.kind?e.where:""}`).map(e=>React.createElement("span",{key:e,className:"palette__swatch"},React.createElement("span",{style:{background:e}})))),"style-snippet"===e.kind&&e.columns&&React.createElement("span",{className:"palette__glyph","aria-hidden":!0,style:{gridTemplateColumns:e.columns.map(e=>`${e}fr`).join(" ")}},e.columns.map((e,t)=>React.createElement("i",{key:t}))),React.createElement("span",{className:"palette__where"+("V4"===e.where||"V3"===e.where?" is-era":"")},e.where)),"attribute-current"===e.kind&&React.createElement("button",{type:"button",className:"palette__action",title:"Remove (⌘⌫)","aria-label":`Remove ${e.name}`,onClick:()=>T(e.edit)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"}))),"style-snippet"===e.kind&&!e.builtin&&React.createElement("button",{type:"button",className:"palette__action is-second",title:"Edit","aria-label":`Edit ${e.name}`,onClick:()=>z(e.snippet)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 20h9"}),React.createElement("path",{d:"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"}))),"style-snippet"===e.kind&&!e.builtin&&React.createElement("button",{type:"button",className:"palette__action",title:"Remove snippet (⌘⌫)","aria-label":`Remove ${e.name}`,onClick:()=>L(e.snippet)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"}))),"style-current"===e.kind&&!e.style.inherited&&React.createElement("button",{type:"button",className:"palette__action",title:"Remove from this element (⌘⌫)","aria-label":`Remove ${e.style.property}`,onClick:()=>O(e.style)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"}))),"saved"===e.kind&&React.createElement("button",{type:"button",className:"palette__action is-second",title:"Rename","aria-label":`Rename ${e.name}`,onClick:()=>W(e.saved)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 20h9"}),React.createElement("path",{d:"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"}))),"saved"===e.kind&&React.createElement("button",{type:"button",className:"palette__action",title:"Remove from saved (⌘⌫)","aria-label":`Remove ${e.name} from saved`,onClick:()=>U(e.saved)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"})))))}),0===g.length&&React.createElement("li",{className:"palette__empty"},"widgets"===y?"No elements match.":"styles"===y?"No property by that name — keep typing, or add a colon.":"No classes yet — type a name to make one.")),(()=>{const e=g[F],t="structure"===(null==e?void 0:e.kind)||"saved"===(null==e?void 0:e.kind)?e.nodes:null;if(G||!t)return null;const n=wN(t);return React.createElement("div",{className:"palette__tree","aria-label":"What this builds"},n.slice(0,12).map(({depth:e,node:t},n)=>React.createElement("div",{key:n,className:"palette__tree-line",style:{paddingLeft:14*e}},React.createElement("span",{className:"palette__tree-tag"},t.label,t.repeat>1&&React.createElement("em",null,"×",t.repeat),t.classes.map(e=>React.createElement("i",{key:e},".",e))),React.createElement("span",{className:"palette__tree-what"},t.widget.title," · ",t.widget.atomic?"V4":"V3"))),n.length>12&&React.createElement("div",{className:"palette__tree-more"},"and ",n.length-12," more"))})(),React.createElement("div",{className:"palette__hint"},React.createElement("span",null,React.createElement("kbd",null,"↑"),React.createElement("kbd",null,"↓")," move"),React.createElement("span",null,React.createElement("kbd",null,"↵")," ",function(e){switch(null==e?void 0:e.kind){case"structure":case"saved":return"build";case"complete":return e.apply?"apply":"complete";case"style":case"attribute":return e.problem?"explain":"apply";case"style-current":case"link-current":case"attribute-current":return"edit";case"style-batch":return e.problem?"explain":"apply all";case"style-clear":return"clear";case"style-move":return e.plan.problem?"explain":"move";case"tag":return e.problem?"explain":"change tag";case"link":return e.problem?"explain":"set link";case"tag-current":return"change";case"style-snippet":return e.builtin?"apply recipe":"apply snippet";case"class":return e.applied?e.total&&e.total>1?"remove from all":"remove class":e.total&&e.total>1?"add to all":"add class";case"create-class":return"create class";case"library-search":return"open the library";case"found":return"select all";default:return"insert"}}(g[F])),("styles"===y||"classes"===y)&&""!==h.trim()&&"complete"===(null==(o=g[F])?void 0:o.kind)&&React.createElement("span",null,React.createElement("kbd",null,"⇥")," complete"),"style-snippet"===(null==(s=g[F])?void 0:s.kind)&&React.createElement("span",null,React.createElement("kbd",null,"⇥")," expand"),("style-current"===(null==(l=g[F])?void 0:l.kind)||"style-snippet"===(null==(c=g[F])?void 0:c.kind)&&!g[F].builtin||"attribute-current"===(null==(d=g[F])?void 0:d.kind))&&React.createElement("span",null,React.createElement("kbd",null,"⌘"),React.createElement("kbd",null,"⌫")," remove"),"saved"===(null==(u=g[F])?void 0:u.kind)&&React.createElement("span",null,React.createElement("kbd",null,"⌘"),React.createElement("kbd",null,"⌫")," remove"),"classes"!==y&&"styles"!==y&&w&&React.createElement("span",null,React.createElement("kbd",null,"⌘"),React.createElement("kbd",null,"↵")," classes"))))),Xh())}const EN=qh(Kl.div)`
  position: fixed;
  inset: 0;
  z-index: 2147482000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 12vh;
  font-family: var(--ks-font);
  color: var(--ks-text);

  & .palette__backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
  }

  & .palette__box {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    width: min(520px, calc(100% - 32px));
    /* A touch larger all round — text, rows, badges and width together, so
       the proportions stay as designed rather than each size nudged alone. */
    zoom: 1.08;
    overflow: hidden;
    background: var(--ks-base);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  }

  & .palette__field {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    padding: 12px 14px;
    border-bottom: 1px solid var(--ks-input-item-border-color);
    color: var(--ks-neutral-light);
  }

  & .palette__field input {
    flex: 1;
    min-width: 0;
    font: inherit;
    font-size: var(--ks-font-size-m);
    color: var(--ks-text);
    background: transparent;
    border: none;
    outline: none;
  }

  & .palette__tabs {
    display: flex;
    align-items: center;
    gap: var(--ks-space-lg);
    padding: 0 14px;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .palette__tabs button {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 9px 0;
    font: inherit;
    font-size: 11px;
    font-weight: var(--ks-font-weight-medium);
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--ks-text-muted);
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    cursor: pointer;
    transition: color 0.12s ease;

    &:hover {
      color: var(--ks-text);
    }

    &[data-active="true"] {
      color: var(--ks-text);
      border-bottom-color: var(--ks-primary);
    }

    /* Still reachable — it explains itself once open — but not inviting. */
    &[data-unavailable="true"]:not([data-active="true"]) {
      opacity: 0.45;
    }
  }

  & .palette__chord {
    padding: 1px 4px;
    font-size: 9px;
    font-weight: var(--ks-font-weight);
    letter-spacing: 0;
    text-transform: none;
    color: var(--ks-neutral-light);
    background: var(--ks-base-light);
    border: 1px solid var(--ks-input-item-border-color);
    border-radius: 3px;
  }

  & .palette__count {
    min-width: 14px;
    padding: 1px 5px;
    font-size: 9px;
    letter-spacing: 0;
    text-align: center;
    color: var(--ks-text);
    background: var(--ks-base-light);
    border-radius: 999px;

    /* Nothing here: say so quietly rather than badge a zero. */
    &[data-empty="true"] {
      color: var(--ks-text-muted);
      background: transparent;
    }
  }

  & .palette__switch {
    margin-left: auto;
    font-size: 10px;
    color: var(--ks-text-muted);
    white-space: nowrap;
  }

  & .palette__save {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 3px;
    padding: 3px 4px 3px 8px;
    font: inherit;
    font-size: 11px;
    color: var(--ks-on-primary);
    background: var(--ks-primary);
    border: none;
    border-radius: var(--ks-radius-sm);
    cursor: pointer;

    & kbd {
      margin-right: 0;
      color: inherit;
      background: rgba(0, 0, 0, 0.15);
      border-color: transparent;
    }
  }

  & .palette__results {
    /* The rows' offsetTop is measured from here, for keeping one in view. */
    position: relative;
    max-height: 46vh;
    margin: 0;
    padding: 6px;
    overflow-y: auto;
    list-style: none;
  }

  /* The row and its action side by side; the action only shows on the row
     under the cursor or the highlight, so the list reads as names. */
  & .palette__row {
    position: relative;
    display: flex;
    align-items: center;
  }

  /* A grid recipe's columns */
  & .palette__glyph {
    display: inline-grid;
    flex-shrink: 0;
    gap: 1.5px;
    width: 26px;
    height: 9px;
  }

  & .palette__glyph i {
    background: var(--ks-neutral-light);
    border-radius: 1px;
  }


  & .palette__row > button:first-child {
    flex: 1;
    min-width: 0;
  }

  /* Scoped under the results list so it outranks the generic row-button rule,
     which would otherwise stretch it to the full width of the row. */
  & .palette__results .palette__action {
    position: absolute;
    width: auto;
    right: 8px;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 3px 7px;
    font: inherit;
    font-size: 10px;
    color: var(--ks-text);
    background: var(--ks-base);
    border: 1px solid var(--ks-input-item-border-color);
    border-radius: var(--ks-radius-sm);
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.12s ease;

    &:hover {
      border-color: var(--ks-primary);
    }
  }

  /* The second action sits to the left of the first. */
  & .palette__results .palette__action.is-second {
    right: 40px;
  }

  & .palette__naming {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 14px;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .palette__naming label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 10px;
    color: var(--ks-text-muted);
  }

  & .palette__naming input {
    padding: 8px 10px;
    font: inherit;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text);
    background: var(--ks-base-light);
    border: 1px solid var(--ks-primary);
    border-radius: var(--ks-radius-md);
    outline: none;
  }

  /* The snippet being edited, before the field */
  & .palette__editing {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 4px;
    padding: 2px 4px 2px 7px;
    font-size: 10px;
    color: var(--ks-text);
    background: var(--ks-base-light);
    border: 1px solid var(--ks-primary);
    border-radius: var(--ks-radius-sm);
    white-space: nowrap;
  }

  & .palette__editing button {
    display: flex;
    padding: 2px;
    color: var(--ks-text-muted);
    background: none;
    border: 0;
    cursor: pointer;
  }

  & .palette__editing button:hover {
    color: var(--ks-text);
  }

  & .palette__naming-abbr {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10px;
    color: var(--ks-neutral-light);
  }

  & .palette__naming-hint {
    font-size: 10px;
    color: var(--ks-text-muted);
  }

  & .palette__row:hover .palette__action,
  & .palette__row:has(> button[data-active="true"]) .palette__action {
    opacity: 1;
  }

  /* The actions sit where the row's label is, so the label steps aside while
     they show — otherwise its text reads through between the two buttons. */
  & .palette__row:has(.palette__action):hover .palette__where,
  & .palette__row:has(.palette__action):has(> button[data-active="true"]) .palette__where {
    opacity: 0;
  }

  & .palette__results button {
    display: flex;
    align-items: center;
    gap: var(--ks-space-md);
    width: 100%;
    padding: 8px 10px;
    text-align: left;
    background: transparent;
    border: none;
    border-radius: var(--ks-radius-md);
    cursor: pointer;

    &[data-active="true"] {
      background: var(--ks-base-light);
    }
  }

  & .palette__icon {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 14px;
    font-size: 12px;
    color: var(--ks-neutral-light);
  }

  & .palette__name {
    flex: 1;
    overflow: hidden;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .palette__swatches {
    display: inline-flex;
    flex-shrink: 0;
    gap: 3px;
  }

  & .palette__swatches:empty {
    display: none;
  }

  /* A checkerboard under the colour, so a transparent one still shows. */
  & .palette__swatch {
    position: relative;
    width: 12px;
    height: 12px;
    overflow: hidden;
    border-radius: 3px;
    box-shadow: inset 0 0 0 1px var(--ks-input-item-border-color);
    background-color: var(--ks-base-light);
    background-image:
      linear-gradient(45deg, var(--ks-input-item-border-color) 25%, transparent 25%),
      linear-gradient(-45deg, var(--ks-input-item-border-color) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, var(--ks-input-item-border-color) 75%),
      linear-gradient(-45deg, transparent 75%, var(--ks-input-item-border-color) 75%);
    background-size: 6px 6px;
    background-position: 0 0, 0 3px, 3px -3px, -3px 0;
  }

  & .palette__swatch > span {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 0 0 1px rgba(127, 127, 127, 0.35);
  }

  & .palette__where {
    flex-shrink: 0;
    font-size: 10px;
    color: var(--ks-text-muted);
  }

  /* The version is a marker, not a description: two Headings differ only by
     this, so it has to read at a glance. */
  & .palette__problem {
    flex-shrink: 1;
    min-width: 0;
    overflow: hidden;
    font-size: 10px;
    color: var(--ks-danger);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .palette__where.is-era {
    padding: 1px 5px;
    font-size: 9px;
    font-weight: var(--ks-font-weight-strong);
    letter-spacing: 0.3px;
    color: var(--ks-neutral-light);
    background: var(--ks-base-light);
    border-radius: 3px;
  }

  & .palette__notice {
    margin: 0;
    padding: 10px 14px;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  /* A class reads as a selector, so it is set like one. */
  & .palette__name.is-class {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
  }

  & .palette__icon.is-applied {
    color: var(--ks-primary);
  }

  & .palette__context {
    display: flex;
    align-items: baseline;
    gap: 8px;
    padding: 9px 14px;
    font-size: var(--ks-font-size-s);
    border-bottom: 1px solid var(--ks-input-item-border-color);

    & strong {
      font-weight: var(--ks-font-weight-medium);
      color: var(--ks-text);
    }
  }

  & .palette__context-label,
  & .palette__context-kind,
  & .palette__context-target {
    padding: 1px 6px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10px;
    color: var(--ks-text-muted);
    border: 1px solid var(--ks-input-item-border-color);
    border-radius: var(--ks-radius-sm);
  }

  & .palette__context-target.is-class {
    color: var(--ks-text);
    border-color: var(--ks-primary);
  }

  & .palette__context-count {
    font-size: 10px;
    color: var(--ks-text-muted);
  }

  & .palette__context-count {
    margin-left: auto;
  }

  & .palette__create {
    flex-shrink: 0;
    font-size: 11px;
    color: var(--ks-primary);
  }

  & .palette__caption {
    padding: 6px 10px 4px;
    font-size: 9px;
    font-weight: var(--ks-font-weight-strong);
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--ks-text-muted);
  }

  & .palette__empty {
    padding: 14px 10px;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
    text-align: center;
  }

  & .palette__tree {
    max-height: 30vh;
    padding: 8px 14px;
    overflow-y: auto;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    line-height: 1.7;
    border-top: 1px solid var(--ks-input-item-border-color);
    background: var(--ks-base-light);
  }

  & .palette__tree-line {
    display: flex;
    justify-content: space-between;
    gap: var(--ks-space-md);
  }

  & .palette__tree-tag {
    color: var(--ks-text);

    & em {
      margin-left: 2px;
      font-style: normal;
      color: var(--ks-primary);
    }

    & i {
      font-style: normal;
      color: var(--ks-neutral-light);
    }
  }

  & .palette__tree-what,
  & .palette__tree-more {
    font-family: var(--ks-font);
    font-size: 10px;
    color: var(--ks-text-muted);
  }

  & .palette__hint {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ks-space-lg);
    padding: 8px 14px;
    font-size: 10px;
    color: var(--ks-text-muted);
    border-top: 1px solid var(--ks-input-item-border-color);
  }

  & kbd {
    display: inline-block;
    min-width: 14px;
    margin-right: 3px;
    padding: 1px 4px;
    font-family: inherit;
    font-size: 9px;
    line-height: 1.5;
    text-align: center;
    color: var(--ks-neutral-light);
    background: var(--ks-base-light);
    border: 1px solid var(--ks-input-item-border-color);
    border-radius: 3px;
  }
`,_N={"e-heading":"title",heading:"title","e-paragraph":"text","text-editor":"text","e-image":"image",image:"image","e-button":"button",button:"button","e-svg":"icon",icon:"icon","e-divider":"divider",divider:"divider","e-youtube":"video","e-self-hosted-video":"video",video:"video","e-list":"list","icon-list":"list","e-flexbox":"group","e-div-block":"group","e-grid":"grid",container:"group"};function RN(e){var t,n;return(null==(n=null==(t=window.elementor)?void 0:t.getContainer)?void 0:n.call(t,e))??null}function SN(e){var t,n,a,r;return(null==(n=null==(t=null==e?void 0:e.model)?void 0:t.get)?void 0:n.call(t,"widgetType"))||(null==(r=null==(a=null==e?void 0:e.model)?void 0:a.get)?void 0:r.call(a,"elType"))||""}function CN(e){var t,n,a;return(null==(a=null==(n=null==(t=window.elementor)?void 0:t.widgetsCache)?void 0:n[e])?void 0:a.title)||e.replace(/^e-/,"").replace(/-/g," ")}function $N(e){var t,n,a;const r=null==(a=null==(n=null==(t=null==e?void 0:e.model)?void 0:t.get)?void 0:n.call(t,"editor_settings"))?void 0:a.title;return r&&r!==CN(SN(e))?r:null}function NN(e){const t=RN(e),n=jf(e).map(e=>function(e){var t,n,a,r,i,o;const s=null==(r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorStylesRepository)?void 0:n.stylesRepository)?void 0:a.getProviderByKey)?void 0:r.call(a,"global-classes"),l=((null==(o=null==(i=null==s?void 0:s.actions)?void 0:i.all)?void 0:o.call(i))??[]).find(t=>t.id===e);return(null==l?void 0:l.label)??null}(e)).find(e=>e&&!e.includes("__"));if(n)return n;return rS($N(t)??CN(SN(t)))||"block"}function TN(){const[e,n]=t.useState(!1),[a,r]=t.useState(null),[i,o]=t.useState(!1),{syncLabels:s,setSyncLabels:l}=aS();t.useEffect(()=>{const e=e=>{const t=function(e){const t=RN(e);if(!t||!Ff(e))return null;const n=NN(e),a=[],r=[],i=(e,t)=>{var n,o;if(t>0){const t=e.id??(null==(o=null==(n=e.model)?void 0:n.get)?void 0:o.call(n,"id"));if(Ff(t)){const n=SN(e),i=rS($N(e)??_N[n]??CN(n))||"item",o=a.indexOf(i);-1===o?(a.push(i),r.push([t])):r[o].push(t)}}for(const a of function(e){var t,n;return(null==(n=null==(t=null==e?void 0:e.children)?void 0:t.toArray)?void 0:n.call(t))??(null==e?void 0:e.children)??[]}(e))i(a,t+1)};return i(t,0),{rootId:e,members:r,layout:{block:n,elements:a.map(e=>({full:`${n}__${e}`,part:e,enabled:!0}))}}}(e);t&&(r(t),n(!0))},t=t=>e(t.detail.elementId);window.addEventListener(h$,t);const a=function(){const e=f$;return f$=null,e}();return a&&e(a),()=>window.removeEventListener(h$,t)},[]);const c=t.useMemo(()=>(null==a?void 0:a.layout)??null,[a]),d=oS(c),u=()=>n(!1);return React.createElement(Mw,{open:e,title:"Generate BEM classes",storageKey:"kitstarter-canvas-bem",onClose:u,footer:React.createElement(vw,{type:"button",$variant:"primary",$full:!0,disabled:i,onClick:()=>{if(!a)return;const e=function(e,t,n){const a=rS(t)||e.layout.block,r=[{elementId:e.rootId,label:a}];return n.forEach((t,n)=>{if(!t.enabled)return;const i=rS(t.part)||t.part;for(const o of e.members[n]??[])r.push({elementId:o,label:`${a}__${i}`})}),r}(a,d.block,d.elements),t=function(e){const t=new Set;for(const{label:n}of e){if(t.has(n))continue;if(t.add(n),!n||n.endsWith("__"))return"Every element needs a name.";if(s$(n))continue;const e=yf(n);if(e)return`${n}: ${e}`}return null}(e);if(t)nf("Can't generate yet",t,5e3);else{o(!0);try{const{created:t,applied:n}=function(e){let t=0,n=0;for(const{elementId:a,label:r}of e){const e=s$(r);e?jf(a).includes(e)||(Df(a,e),n++):(Gf(a,r),t++,n++)}return{created:t,applied:n}}(e);if(s){const e=rS(d.block)||a.layout.block;Sf(a.rootId,[],Rf(a.rootId,e))}nf("BEM classes added",t>0?`${t} new ${1===t?"class":"classes"} on ${n} ${1===n?"element":"elements"}. Save the page to keep them.`:`${n} ${1===n?"element":"elements"} now use existing classes.`),u()}finally{o(!1)}}}},i?"Generating...":"Generate")},React.createElement(sS,{form:d,layout:c,loading:!1,emptyText:"This element can't carry global classes.",intro:React.createElement("div",{className:"ks-bem-mode"},React.createElement("p",{className:"ks-bem-mode__hint"},"Creates a class for this element and one for each element inside it. Existing classes with the same name are reused."),React.createElement(lS,{checked:s,onChange:l}))}))}const MN=[{suffix:"-ultra-light",lightness:.95},{suffix:"-light",lightness:.85},{suffix:"-semi-light",lightness:.65},{suffix:"",lightness:null},{suffix:"-semi-dark",lightness:.35},{suffix:"-dark",lightness:.25},{suffix:"-ultra-dark",lightness:.1}],zN=[.95,.85,.6,null,.4,.25,.1];function LN(e){const t=e.trim().replace(/^#/,""),n=/^[0-9a-f]{3}$/i.test(t)?t.split("").map(e=>e+e).join(""):/^[0-9a-f]{6}$/i.test(t)?t:/^[0-9a-f]{8}$/i.test(t)?t.slice(0,6):null;return n?[0,2,4].map(e=>parseInt(n.slice(e,e+2),16)/255):null}function AN([e,t,n]){return`#${[e,t,n].map(e=>Math.round(255*Math.min(1,Math.max(0,e))).toString(16).padStart(2,"0")).join("")}`}const ON=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4),PN=e=>e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055;function jN(e){const[t,n,a]=e.map(ON),r=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*a),i=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*a),o=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*a),s=1.9779984951*r-2.428592205*i+.4505937099*o,l=.0259040371*r+.7827717662*i-.808675766*o;return[.2104542553*r+.793617785*i-.0040720468*o,Math.hypot(s,l),Math.atan2(l,s)]}function FN([e,t,n]){const a=t*Math.cos(n),r=t*Math.sin(n),i=Math.pow(e+.3963377774*a+.2158037573*r,3),o=Math.pow(e-.1055613458*a-.0638541728*r,3),s=Math.pow(e-.0894841775*a-1.291485548*r,3);return[4.0767416621*i-3.3077115913*o+.2309699292*s,-1.2684380046*i+2.6097574011*o-.3413193965*s,-.0041960863*i-.7034186147*o+1.707614701*s]}const BN=e=>e.every(e=>e>=-5e-4&&e<=1.0005);function DN([e,t,n]){let a=0,r=t,i=FN([e,t,n]);if(!BN(i)){for(let t=0;t<24;t++){const t=(a+r)/2;BN(FN([e,t,n]))?a=t:r=t}i=FN([e,a,n])}return AN(i.map(PN))}const IN=([e,t,n])=>[.8224621*e+.177538*t,.0331941*e+.9668058*t,.0170827*e+.0723974*t+.9105199*n];function VN(e,t,n){let a=t;if(!BN(IN(FN([e,a,n])))){let r=0,i=t;for(let t=0;t<24;t++){const t=(r+i)/2;BN(IN(FN([e,t,n])))?r=t:i=t}a=r}return a=Math.round(1e3*a)/1e3,AN(FN([e,a,n]).map(e=>PN(Math.min(1,Math.max(0,e)))))}function WN(e){const t=LN(e);if(!t)return null;const[n,a,r]=jN(t);return{shades:zN.map(e=>null===e?AN(t):DN([e,a,r])),hover:DN([Math.min(.98,n+.1),a,r])}}const UN=[10,20,30,40,50,60,70,80,90];function GN(e,t,n=0,a=1){const r=LN(e);if(!r)return null;const[i,o,s]=jN(r);return DN([Math.min(.85,Math.max(.3,i+n)),Math.max(.03,o*a),s+t*Math.PI/180])}function HN(e,t){const n=[60,200,300,100,260,20],a=e.map(LN).filter(Boolean).map(e=>jN(e)[2]);for(const r of n){const e=GN(t,r),n=e&&LN(e);if(!n)continue;const i=jN(n)[2];if(a.every(e=>Math.abs(Math.atan2(Math.sin(i-e),Math.cos(i-e)))>.5))return e}return GN(t,60)??t}function KN(e){const t=LN(e);if(!t)return[0,0,0];const[n,a,r]=jN(t);return[n,a,(180*r/Math.PI%360+360)%360]}function qN(e,t,n){return DN([Math.min(1,Math.max(0,e)),Math.max(0,t),n*Math.PI/180])}function JN(e,t){const[,n,a]=KN(e);return qN(t,n,a)}function YN(e,t){const n=LN(e)??[0,0,0],[a,r,i]=n.map(e=>Math.round(255*e));return`rgba(${a}, ${r}, ${i}, ${Math.round(Math.min(100,Math.max(0,t)))/100})`}const XN=[{name:"primary",label:"Primary",fallback:"#3293fc"},{name:"secondary",label:"Secondary",fallback:"#f97316",optional:!0},{name:"accent",label:"Accent",fallback:"#14b8a6",optional:!0}],QN={name:"base",label:"Base",fallback:"#6b7280"},ZN={name:"neutral",label:"Neutral",fallback:"#000000"},eT=[{name:"success",label:"Success",fallback:"#22c55e",optional:!0},{name:"warning",label:"Warning",fallback:"#f59e0b",optional:!0},{name:"info",label:"Info",fallback:"#3b82f6",optional:!0},{name:"danger",label:"Danger",fallback:"#ef4444",optional:!0}],tT="black-white",nT=new Set(["black","white",QN.name,ZN.name,...[...XN,...eT].map(e=>e.name)]),aT=[0,1,2,3,7,4,5,6],rT="kitstarter-framework-colors",iT=e=>e.replace(/-/g," ").replace(/^./,e=>e.toUpperCase()),oT=(e,t)=>7===t?`${e}-hover`:`${e}${MN[t].suffix}`,sT=(e,t)=>`${e}-${t}`,lT=e=>[...aT.map(t=>oT(e,t)),...UN.map(t=>sT(e,t))];function cT(e,t){var n;const a=null==(n=e.get(t.toLowerCase()))?void 0:n.value,r=a?LN(a):null;return r?AN(r):null}function dT(e,t){const n=LN(e),a=LN(t);return Boolean(n&&a&&n.every((e,t)=>Math.abs(e-a[t])<=2/255))}function uT(e=!0){var t,n,a;let r={};try{r=JSON.parse(localStorage.getItem(rT)??"{}")}catch{r={}}const i=yb(),o=Array.isArray(r.custom)?r.custom.filter(e=>e&&"string"==typeof e.name):[],s={},l={...r.alphaOn??{}},c={...r.included??{}};for(const p of[...XN,...o.map(e=>({...e,fallback:"#888888"})),QN,ZN,...eT]){const n=cT(i,p.name),a=null==(t=r.colors)?void 0:t[p.name],o=a&&r.evenLightness&&p.name!==QN.name&&p.name!==ZN.name?JN(a,"number"==typeof r.lightness?r.lightness:.65):a;s[p.name]=e?n&&a&&dT(n,o??"")?a:n??a??p.fallback:p.fallback,void 0===l[p.name]&&(l[p.name]=i.has(sT(p.name,10))),"optional"in p&&p.optional&&void 0===c[p.name]&&(c[p.name]=i.has(p.name))}void 0===l[tT]&&(l[tT]=!0);const d={colors:s,included:c,custom:o,retired:Array.isArray(r.retired)?r.retired:[],overrides:e?r.overrides??{}:{},alphaOn:l,alpha:r.alpha??{},blackWhite:r.blackWhite??!0,evenLightness:r.evenLightness??!1,lightness:"number"==typeof r.lightness?r.lightness:.65},u=Array.isArray(null==(a=null==(n=window.kitstarter)?void 0:n.framework)?void 0:a.parts)&&window.kitstarter.framework.parts.includes("colors");return e&&u?function(e,t){var n,a;const r={...e.included},i={...e.alphaOn},o={...e.overrides},s={...e.alpha},l=[...XN,...e.custom.map(e=>({...e,fallback:"#888888"})),QN,ZN,...eT];for(const d of l){const a=d.name;if(r[a]=t.has(a),!r[a])continue;i[a]=t.has(sT(a,10));const l=vT({...e,overrides:{...e.overrides,[a]:{}}},a),c=WN(gT(e,a)),u={};for(const e of aT){if(3===e)continue;const n=cT(t,oT(a,e)),r=c?7===e?c.hover:c.shades[e]:null;!n||dT(n,l[e])||r&&dT(n,r)||(u[e]=n)}o[a]=u;const p={};if(i[a])for(const e of UN){const r=pT(null==(n=t.get(sT(a,e)))?void 0:n.value);null!==r&&r!==e&&(p[e]=r)}s[a]=p}const c=t.has("black")||t.has("white");i[tT]=t.has(sT("black",10))||t.has(sT("white",10));for(const d of["black","white"]){const e={};for(const n of UN){const r=pT(null==(a=t.get(sT(d,n)))?void 0:a.value);null!==r&&r!==n&&(e[n]=r)}s[d]=e}return{...e,included:r,alphaOn:i,overrides:o,alpha:s,blackWhite:c}}(d,i):d}function pT(e){const t=null==e?void 0:e.match(/rgba?\(([^)]+)\)/i);if(!t)return null;const n=t[1].split(/[\s,/]+/).filter(Boolean);if(n.length<4)return 100;const a=n[3].endsWith("%")?parseFloat(n[3]):100*parseFloat(n[3]);return Number.isFinite(a)?Math.round(a):null}function mT(e){try{localStorage.setItem(rT,JSON.stringify(e))}catch{}}const hT=e=>[...XN,...e.custom.map(e=>({...e,fallback:"#888888",custom:!0}))],fT=(e,t)=>!1!==e.included[t],gT=(e,t)=>((e,t)=>e.evenLightness&&t!==QN.name&&t!==ZN.name)(e,t)?JN(e.colors[t],e.lightness):e.colors[t];function vT(e,t){const n=gT(e,t),a=e.overrides[t]??{},r=function(e,t){const n=LN(t);if(!n)return[];const[,a,r]=jN(n);return MN.map(t=>null===t.lightness?{name:e,hex:AN(n)}:{name:`${e}${t.suffix}`,hex:VN(t.lightness,a,r)})}(t,n).map(e=>e.hex),i={};return r.forEach((e,t)=>i[t]=3===t?n:a[t]??e),i[7]=a[7]??function(e){const t=LN(e);if(!t)return e;const[n,a,r]=jN(t);return VN(Math.min(1,Math.round(1.15*n*1e3)/1e3),a,r)}(n),i}const bT=(e,t,n)=>{var a;return(null==(a=e.alpha[t])?void 0:a[n])??n};function yT(e){const t=[];for(const n of[...hT(e),QN,ZN,...eT]){if(!fT(e,n.name))continue;const a=vT(e,n.name);if(aT.forEach(e=>t.push({name:oT(n.name,e),value:a[e]})),e.alphaOn[n.name])for(const r of UN)t.push({name:sT(n.name,r),value:YN(gT(e,n.name),bT(e,n.name,r))})}if(e.blackWhite&&(t.push({name:"black",value:"#000000"},{name:"white",value:"#ffffff"}),e.alphaOn[tT]))for(const n of["black","white"]){const a="black"===n?"#000000":"#ffffff";for(const r of UN)t.push({name:sT(n,r),value:YN(a,bT(e,n,r))})}return t}function kT(e){const t=[];for(const r of[...hT(e),QN,ZN,...eT])fT(e,r.name)?e.alphaOn[r.name]||t.push(...UN.map(e=>sT(r.name,e))):t.push(...lT(r.name));for(const r of e.retired)t.push(...lT(r));const n=["black","white"],a=n.flatMap(e=>UN.map(t=>sT(e,t)));return e.blackWhite?e.alphaOn[tT]||t.push(...a):t.push(...n,...a),t}function wT(e){const t=["black","white"];return[...[...hT(e),QN,ZN,...eT].flatMap(e=>lT(e.name)),...e.retired.flatMap(lT),...t,...t.flatMap(e=>UN.map(t=>sT(e,t)))]}let xT=!1;const ET=()=>{var e,t,n;try{return Boolean(null==(n=null==(t=null==(e=window.elementor)?void 0:e.saver)?void 0:t.isEditorChanged)?void 0:n.call(t))}catch{return!1}},_T="kitstarter-design-reopen";function RT(){var e,t;if(Jh()){try{sessionStorage.setItem(_T,"1")}catch{}return void window.location.reload()}if(!ET())return void(null==(t=null==(e=window.elementor)?void 0:e.reloadPreview)||t.call(e));if(xT)return;xT=!0,nf("The preview updates when you save the page","Your design is saved. The page has unsaved changes, so the preview reloads to show it once you save them.",7e3);const n=window.setInterval(()=>{var e,t;ET()||(window.clearInterval(n),xT=!1,null==(t=null==(e=window.elementor)?void 0:e.reloadPreview)||t.call(e))},1e3)}function ST(e,t){if(!e||"object"!=typeof e||Array.isArray(e))return e;if(!t||"object"!=typeof t||Array.isArray(t))return e;const n=new Map(Object.keys(t).map(e=>[e.toLowerCase(),e])),a={};for(const[r,i]of Object.entries(e)){const e=r in t?r:n.get(r.toLowerCase())??r;a[e]=ST(i,t[e])}return a}const CT={danger:"#ef4444","danger-ultra-light":"#fee2e2","danger-dark":"#991b1b",success:"#22c55e","success-ultra-light":"#dcfce7","success-dark":"#166534"};function $T(e){const t={fields:{look:"outlined",height:44,padX:14,radius:8,border:1,size:"text-m",bg:"white",fill:"neutral-ultra-light",text:"neutral-ultra-dark",placeholder:"neutral-semi-light",line:"neutral-light",focus:"primary",ring:!0,invalid:"danger"},labels:{size:"text-s",weight:"500",color:"neutral-dark",gap:6,hide:!1},choices:{accent:"primary",tick:"white",size:18,radius:4,mark:65},file:{field:!0,btnBg:"primary-ultra-light",btnText:"primary"},button:{style:"primary",outline:!1,full:!1,lineHeight:""},form:{gap:"space-s",padding:"",box:!1,bg:"white",border:1,line:"neutral-light",radius:12,shadow:"soft"},messages:{successBg:"success-ultra-light",successText:"success-dark",errorBg:"danger-ultra-light",errorText:"danger-dark",padding:14,radius:8,size:"text-s",align:"left"}};if(!e||"object"!=typeof e)return t;const n=ST(e,t);return{fields:{...t.fields,...n.fields??{}},labels:{...t.labels,...n.labels??{}},choices:{...t.choices,...n.choices??{}},file:{...t.file,...n.file??{}},button:{...t.button,...n.button??{}},form:{...t.form,...n.form??{}},messages:{...t.messages,...n.messages??{}}}}async function NT(e){var t,n;if(!ay())throw new Error("Form styles need Elementor 4.3 or newer.");const a=window.kitstarter;if(!(null==a?void 0:a.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const r=new FormData;r.append("action","kitstarter_save_forms"),r.append("_nonce",a.ajaxNonce??""),r.append("settings",JSON.stringify(e));const i=await fetch(a.ajaxUrl,{method:"POST",body:r,credentials:"same-origin"}),o=await i.json().catch(()=>null);if(!(null==o?void 0:o.success))throw new Error("string"==typeof(null==o?void 0:o.data)?o.data:`The save failed (${i.status}).`);a.forms={...a.forms??{},settings:(null==(t=o.data)?void 0:t.settings)??e};const s=(null==(n=o.data)?void 0:n.tags)??{};for(const[l,c]of Object.entries(s))await iy(l,MT(c))}const TT=new Set(["font-family"]);function MT(e){const{declarations:t,blocks:n}=function(e){const t=[],n=[];let a=0,r=0,i="",o="";for(const s of e)0===a?("("===s&&r++,")"===s&&r--,";"===s&&0===r?(i.trim()&&t.push(i.trim()),i=""):"{"===s?(o=i.trim(),i="",a=1):i+=s):"{"===s?(a++,i+=s):"}"===s?(a--,0===a?(n.push({selector:o,body:i.trim()}),i=""):i+=s):i+=s;i.trim()&&t.push(i.trim());return{declarations:t,blocks:n}}(e),a=t.filter(e=>!TT.has(e.slice(0,e.indexOf(":")).trim())),r=t.filter(e=>!a.includes(e)),i=n.find(e=>"&:focus"===e.selector&&!e.body.includes("{")),o=[...r.map(e=>`${e};`),...n.filter(e=>e!==i).map(e=>`${e.selector}{${e.body}}`)].join("\n"),s=e=>({breakpoint:"desktop",state:e});return[Zb(a.join("; "),s(null),o),...i?[Zb(i.body,s("focus"))]:[]]}const zT={vwMin:360,vwMax:1280};function LT(){var e,t,n,a;const r=ST(null==(t=null==(e=window.kitstarter)?void 0:e.layout)?void 0:t.settings,{content:0,minWidth:0});if(r&&Number(r.minWidth)>0&&Number(r.content)>Number(r.minWidth))return{vwMin:Number(r.minWidth),vwMax:Number(r.content)};const i=ST(null==(a=null==(n=window.kitstarter)?void 0:n.typography)?void 0:a.settings,{vwMin:0,vwMax:0});return i&&Number(i.vwMin)>0&&Number(i.vwMax)>Number(i.vwMin)?{vwMin:Number(i.vwMin),vwMax:Number(i.vwMax)}:zT}function AT(){var e,t,n;return OT(Number(null==(n=null==(t=null==(e=window.kitstarter)?void 0:e.typography)?void 0:t.settings)?void 0:n.rootSize))}function OT(e){return Number.isFinite(e)&&e>=50&&e<=200?e/100*16:16}function PT(e,t){const n=window.kitstarter;n&&(n[e]={...n[e]??{},settings:t})}const jT={heading:{steps:["h1","h2","h3","h4","h5","h6"],n:{h1:3,h2:2,h3:1,h4:0,h5:-1,h6:-2},base:"h4",floors:{h5:[15,14],h6:[14,13]}},text:{steps:["xxl","xl","l","m","s","xs"],n:{xxl:3,xl:2,l:1,m:0,s:-1,xs:-2},base:"m",floors:{s:[15,14],xs:[14,13]}}},FT=(e,t)=>"heading"===e?t:`text-${t}`,BT={heading:"font-heading",text:"font-body"};function DT(){const e=e=>({desk:"heading"===e?20:18,mob:"heading"===e?18:16,rDesk:1.333,rMob:1.2,floors:!0,font:"",color:"",weight:"heading"===e?"700":"400",lh:"heading"===e?"calc(4px + 2ex)":"calc(6px + 2ex)",ls:"",transform:"none",wrap:"heading"===e?"balance":"pretty",over:{}});return{heading:e("heading"),text:e("text"),tags:!0,rootSize:100}}function IT(e){const t=DT();if(!e||"object"!=typeof e)return t;const n=ST(e,t),a=e=>{var a;return{...t[e],...n[e]??{},over:{...(null==(a=n[e])?void 0:a.over)??{}}}};return{heading:a("heading"),text:a("text"),...n.vwMin?{vwMin:Number(n.vwMin),vwMax:Number(n.vwMax)}:{},tags:n.tags??t.tags,rootSize:Number(n.rootSize)>=50&&Number(n.rootSize)<=200?Number(n.rootSize):t.rootSize}}function VT(e,t,n){const a=e[t],r=jT[t].n[n],i=a.desk*Math.pow(a.rDesk,r),o=a.mob*Math.pow(a.rMob,r);let s=i,l=o,c=!1;const d=jT[t].floors[n];a.floors&&d&&(c=i<d[0]||o<d[1],s=Math.max(s,d[0]),l=Math.max(l,d[1]));const u=a.over[n]??{};return u.desk&&(s=Number(u.desk)),u.mob&&(l=Number(u.mob)),{desk:s,mob:l,floored:c,own:Boolean(u.desk||u.mob)}}const WT=(e,t=3)=>Number(e.toFixed(t));function UT(e,t,n,a,r=AT()){const i=e/r,o=t/r;if(Math.abs(o-i)<5e-4||a<=n)return`${WT(o)}rem`;const s=(t-e)/(a-n),l=(e-s*n)/r,c=l<0?"-":"+";return`clamp(${WT(Math.min(i,o))}rem, ${WT(100*s)}vw ${c} ${WT(Math.abs(l))}rem, ${WT(Math.max(i,o))}rem)`}function GT(e,t=LT()){const{vwMin:n,vwMax:a}=t,r={};for(const i of["heading","text"])for(const t of jT[i].steps){const{desk:o,mob:s}=VT(e,i,t);r[FT(i,t)]=UT(s,o,n,a,OT(e.rootSize))}return r}function HT(e,t){const n=[];for(const a of["heading","text"]){const t=e[a].font.trim();t&&n.push({name:BT[a],value:t,type:"global-font-variable"})}if(t)for(const[a,r]of Object.entries(GT(e)))n.push({name:a,value:r,type:ub});return n}const KT=["h1","h2","h3","h4","h5","h6","p"];function qT(e,t){const n="p"===t?"text":"heading",a="p"===t?"m":t,r=e[n],i="heading"===n?r.over[a]??{}:{},o=[`font-size: var(--${FT(n,a)})`];r.font.trim()&&o.push(`font-family: var(--${BT[n]})`);const s=i.color||r.color;s&&o.push(`color: var(--${s})`);const l=i.weight||r.weight;l&&o.push(`font-weight: ${l}`);const c=i.lh||r.lh;c&&o.push(`line-height: ${c}`);const d=i.ls||r.ls;d&&o.push(`letter-spacing: ${d}`),r.transform&&"none"!==r.transform&&o.push(`text-transform: ${r.transform}`);const u="heading"===n?i.mw:r.mw;u&&o.push(`max-width: ${u}`);const p=r.wrap&&"wrap"!==r.wrap?`text-wrap: ${r.wrap};`:"";return{css:o.join("; "),raw:p}}async function JT(e,t,n){var a;const r=window.kitstarter;if(!(null==r?void 0:r.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const i=await $b(HT(e,t)),o=new FormData;o.append("action","kitstarter_save_typography"),o.append("_nonce",r.ajaxNonce??""),o.append("vars",JSON.stringify(GT(e))),o.append("settings",JSON.stringify(e));const s=await fetch(r.ajaxUrl,{method:"POST",body:o,credentials:"same-origin"}),l=await s.json().catch(()=>null);if(!(null==l?void 0:l.success))throw new Error("string"==typeof(null==l?void 0:l.data)?l.data:`The save failed (${s.status}).`);!function(e){const t=Yh();if(!t)return;let n=t.getElementById("kitstarter-typography");n||(n=t.createElement("style"),n.id="kitstarter-typography",t.head.prepend(n));n.textContent=e}(String((null==(a=l.data)?void 0:a.css)??"")),PT("typography",e);let c=0;if(ay()&&(e.tags||n))for(const d of KT){const t=await gM(d);if(e.tags){const{css:n,raw:a}=qT(e,d);await iy(d,[Zb(n,{breakpoint:"desktop",state:null},[a,t].filter(Boolean).join("\n"))])}else await iy(d,t?[Zb("",{breakpoint:"desktop",state:null},t)]:null);c+=1}return{created:i.created,updated:i.updated,tags:c}}const YT=["xxl","xl","l","m","s","xs"],XT={xxl:3,xl:2,l:1,m:0,s:-1,xs:-2},QT=[{key:"container",name:"container-gap",label:"Container gap",hint:"--container-gap: between the groups of content in a section, like a heading block and a grid"},{key:"content",name:"content-gap",label:"Content gap",hint:"--content-gap: between the elements inside a group, like a heading, a paragraph and a button"},{key:"grid",name:"grid-gap",label:"Grid gap",hint:"--grid-gap: between the items of a grid"}];function ZT(){return{space:{desk:30,mob:24,rDesk:1.5,rMob:1.333,over:{}},section:{mDesk:3,mMob:2,gDesk:80,gMob:16},gaps:{container:"space-xl",content:"space-m",grid:"space-m"},bridges:{space:!1,section:!1},apply:{sections:!0,padding:"section-space-m",reset:!0},smart:{on:!1,where:{editor:!0,post:!0,cls:!0},extra:"",headings:{all:"1.2em",h2:"",h3:"",h4:"",h5:"",h6:""},text:{p:"1em",list:"",indent:"2em",item:".5em",nIndent:"1em"},other:{flow:"",figure:"",caption:".5em",quote:""}}}}function eM(e){var t,n,a,r,i;const o={space:{desk:30,mob:24,rDesk:1.5,rMob:1.333,over:{}},section:{mDesk:3,mMob:2,gDesk:80,gMob:16},gaps:{container:"space-xl",content:"space-m",grid:"space-m"},bridges:{space:!1,section:!1},apply:{sections:!0,padding:"section-space-m",reset:!0},smart:{on:!1,where:{editor:!0,post:!0,cls:!0},extra:"",headings:{all:"1.2em",h2:"",h3:"",h4:"",h5:"",h6:""},text:{p:"1em",list:"",indent:"2em",item:".5em",nIndent:"1em"},other:{flow:"",figure:"",caption:".5em",quote:""}}};if(!e||"object"!=typeof e)return o;const s=ST(e,o);return{space:{...o.space,...s.space??{},over:{...(null==(t=s.space)?void 0:t.over)??{}}},section:{...o.section,...s.section??{}},gaps:{...o.gaps,...s.gaps??{}},bridges:{...o.bridges,...s.bridges??{}},apply:(({sections:e,padding:t,reset:n})=>({sections:e,padding:t,reset:n}))({...o.apply,...s.apply??{}}),smart:{...o.smart,...s.smart??{},where:{...o.smart.where,...(null==(n=s.smart)?void 0:n.where)??{}},headings:{...o.smart.headings,...(null==(a=s.smart)?void 0:a.headings)??{}},text:{...o.smart.text,...(null==(r=s.smart)?void 0:r.text)??{}},other:{...o.smart.other,...(null==(i=s.smart)?void 0:i.other)??{}}}}}function tM(e,t){const n=e.space.over[t]??{};return{desk:n.desk?Number(n.desk):e.space.desk*Math.pow(e.space.rDesk,XT[t]),mob:n.mob?Number(n.mob):e.space.mob*Math.pow(e.space.rMob,XT[t]),own:Boolean(n.desk||n.mob)}}function nM(e,t){const n=tM(e,t);return{desk:n.desk*e.section.mDesk,mob:n.mob*e.section.mMob}}const aM={space:"space",section:"section-space"};function rM(e){return YT.flatMap((t,n)=>YT.slice(n+1).map(n=>({name:`${aM[e]}-${t}-to-${n}`,from:t,to:n})))}function iM(e,t,n,a){const r="space"===t?tM:nM;return{desk:r(e,n).desk,mob:r(e,a).mob}}function oM(){return[...rM("space"),...rM("section")].map(e=>e.name)}function sM(e,t){const n=t.match(/^(section-space|space)-(\w+)-to-(\w+)$/);if(n&&YT.includes(n[2])&&YT.includes(n[3]))return iM(e,"space"===n[1]?"space":"section",n[2],n[3]);const a=t.match(/^space-(\w+)$/);if(a&&YT.includes(a[1]))return tM(e,a[1]);const r=t.match(/^section-space-(\w+)$/);return r&&YT.includes(r[1])?nM(e,r[1]):"gutter"===t?{desk:e.section.gDesk,mob:e.section.gMob}:{desk:0,mob:0}}const lM=e=>/^(\d*\.?\d+(em|rem|px)|0|var\(--[a-z0-9-]+\))$/i.test(e.trim());function cM(e){const t=(e,t)=>e.trim()&&lM(e)?e.trim():t,n=t(e.text.p,"1em"),a=t(e.other.flow,n),r=t(e.headings.all,"1.2em");return{h2:t(e.headings.h2,r),h3:t(e.headings.h3,r),h4:t(e.headings.h4,r),h5:t(e.headings.h5,r),h6:t(e.headings.h6,r),p:n,list:t(e.text.list,n),indent:t(e.text.indent,"2em"),item:t(e.text.item,".5em"),nIndent:t(e.text.nIndent,"1em"),flow:a,figure:t(e.other.figure,a),caption:t(e.other.caption,".5em"),quote:t(e.other.quote,a)}}function dM(e){var t,n;const{vwMin:a,vwMax:r}=LT(),i={"space-none":"0px"};for(const o of YT){const{desk:t,mob:n}=tM(e,o);i[`space-${o}`]=UT(n,t,a,r)}for(const o of YT){const{desk:t,mob:n}=nM(e,o);i[`section-space-${o}`]=UT(n,t,a,r)}for(const o of["space","section"])if(e.bridges[o])for(const{name:t,from:n,to:s}of rM(o)){const{desk:l,mob:c}=iM(e,o,n,s);i[t]=UT(c,l,a,r)}if(i.gutter=UT(e.section.gMob,e.section.gDesk,a,r),!(null==(n=null==(t=window.kitstarter)?void 0:t.grid)?void 0:n.settings))for(const o of QT)i[o.name]=`var(--${e.gaps[o.key]})`;return i}function uM(e,t){return t?Object.entries(dM(e)).map(([e,t])=>({name:e,value:t,type:ub})):[]}function pM(e){const t=dM(e),n=yb();return oM().filter(e=>!(e in t)&&n.has(e))}function mM(e,t){return{...xb(uM(e,t)),leaving:t?pM(e).length:0}}const hM=/\/\* kitstarter:[^*]*\*\/[\s\S]*?\/\* \/kitstarter \*\//g,fM=["/* kitstarter: spacing */","/* kitstarter: radius */","/* kitstarter: links */"];async function gM(e){var t,n;const a=await ty(e),r=null==(t=null==a?void 0:a.variants)?void 0:t.find(e=>{var t,n;return"desktop"===(null==(t=null==e?void 0:e.meta)?void 0:t.breakpoint)&&!(null==(n=null==e?void 0:e.meta)?void 0:n.state)});return(iv(null==(n=null==r?void 0:r.custom_css)?void 0:n.raw).match(hM)??[]).join("\n")}const vM=["div","header","footer","main","article","aside","nav"];async function bM(e,t,n="/* kitstarter: spacing */"){var a;const r=await ty(e),i=r?r.variants.map(e=>({...e})):[];let o=i.findIndex(e=>{var t,n;return"desktop"===(null==(t=null==e?void 0:e.meta)?void 0:t.breakpoint)&&!(null==(n=null==e?void 0:e.meta)?void 0:n.state)});if(o<0){if(!t)return;i.push({meta:{breakpoint:"desktop",state:null},props:{},custom_css:null}),o=i.length-1}const s=iv(null==(a=i[o].custom_css)?void 0:a.raw),l=function(e,t){return e.replace(hM,e=>{const n=e.slice(0,e.indexOf("*/")+2);return n!==t&&fM.includes(n)?e:""})}(s,n).trim(),c=[l,t?`${n}\n${t}\n/* /kitstarter */`:""].filter(Boolean).join("\n");if(c===s.trim())return;i[o]={...i[o],custom_css:c?{raw:rv(c)}:null};const d=i.every(e=>!(e.custom_css||e.props&&0!==Object.keys(e.props).length));await iy(e,d?null:i)}async function yM(e){if(!ay())return;const t=(null==e?void 0:e.reset)?"padding: var(--space-none);":"",n=(null==e?void 0:e.sections)?`padding-block: var(--${e.padding});\npadding-inline: var(--gutter);`:t;await bM("section",n);for(const a of vM)await bM(a,t)}async function kM(e,t){var n;const a=window.kitstarter;if(!(null==a?void 0:a.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const r=await $b(uM(e,t)),i=t?pM(e):[];i.length&&await Cb(i);const o=new FormData;o.append("action","kitstarter_save_spacing"),o.append("_nonce",a.ajaxNonce??""),o.append("vars",JSON.stringify(dM(e))),o.append("settings",JSON.stringify(e)),o.append("apply",JSON.stringify(e.apply)),o.append("smart",JSON.stringify({on:e.smart.on,where:e.smart.where,extra:e.smart.extra,values:cM(e.smart)}));const s=await fetch(a.ajaxUrl,{method:"POST",body:o,credentials:"same-origin"}),l=await s.json().catch(()=>null);if(!(null==l?void 0:l.success))throw new Error("string"==typeof(null==l?void 0:l.data)?l.data:`The save failed (${s.status}).`);return function(e){const t=Yh();if(!t)return;let n=t.getElementById("kitstarter-spacing");n||(n=t.createElement("style"),n.id="kitstarter-spacing",t.head.prepend(n));n.textContent=e}(String((null==(n=l.data)?void 0:n.css)??"")),PT("spacing",e),await yM(e.apply),{created:r.created,updated:r.updated}}const wM=Object.freeze(Object.defineProperty({__proto__:null,CONTAINER_TAGS:vM,GAPS:QT,STEPS:YT,allBridgeNames:oM,bridgeOf:iM,bridges:rM,defaults:ZT,isSpacingValue:lM,keptTagParts:gM,planSpacing:mM,saveSpacing:kM,screenWidths:LT,sectionSpaceOf:nM,smartValues:cM,spaceOf:tM,spaceVars:dM,valueOf:sM,variableWrites:uM,withDefaults:eM,writeContainerPadding:yM,writeTagPart:bM},Symbol.toStringTag,{value:"Module"})),xM=[["xs",-2],["s",-1],["m",0],["l",1],["xl",2],["xxl",3]],EM=["solid","dashed","dotted"];function _M(e){var t,n;const a={base:8,scale:2,own:{},images:!1,videos:!1,imageRadius:"radius-m",videoRadius:"radius-m",border:{width:1,style:"solid",dark:"black-20",light:"white-20"}};if(!e||"object"!=typeof e)return a;const r=ST(e,a),i={};for(const[d]of xM){const e=Number(null==(t=r.own)?void 0:t[d]);void 0!==(null==(n=r.own)?void 0:n[d])&&Number.isFinite(e)&&e>=0&&(i[d]=e)}const o=e=>"string"==typeof e&&RM.includes(e)?e:"radius-m",s={width:1,style:"solid",dark:"black-20",light:"white-20",...r.border??{}},l=(e,t,n)=>{const a="string"==typeof e&&e?e:n,r=Number(t);return void 0!==t&&Number.isFinite(r)&&r<100&&!/-\d{1,2}$/.test(a)?`${a}-${Math.max(10,10*Math.round(r/10))}`:a},c={width:Number.isFinite(Number(s.width))?Math.max(0,Number(s.width)):1,style:EM.includes(s.style)?s.style:"solid",dark:l(s.dark,s.darkAlpha,"black-20"),light:l(s.light,s.lightAlpha,"white-20")};return{...a,...r,own:i,imageRadius:o(r.imageRadius),videoRadius:o(r.videoRadius),border:c}}const RM=xM.map(([e])=>`radius-${e}`);function SM(e,t){var n;const a=(null==(n=xM.find(([e])=>e===t))?void 0:n[1])??0;return r=e.base*Math.pow(e.scale,a),Math.round(10*r)/10;var r}function CM(e,t){return"m"===t?e.base:e.own[t]??SM(e,t)}const $M=["border-color-dark","border-color-light"];function NM(e){const t=e=>{var t,n;try{return(null==(n=null==(t=yb().get(e))?void 0:t.value)?void 0:n.trim())||null}catch{return null}},n=t(e);if(n)return n;const a=e.match(/^(.+)-(\d{1,2})$/),r=a?a[1]:e,i=t(r)??("white"===r?"#ffffff":"black"===r?"#000000":"#888888"),o=LN(i);if(!a||!o)return i;const[s,l,c]=o.map(e=>Math.round(255*e));return`rgba(${s}, ${l}, ${c}, ${Number(a[2])/100})`}function TM(e){const t={radius:`${e.base}px`};for(const[a]of xM)t[`radius-${a}`]=`${CM(e,a)}px`;t["radius-none"]="0px",t["radius-50"]="50%",t["radius-full"]="999px";const n=e.border;return t["border-width"]=`${n.width}px`,t["border-style"]=n.style,t["border-color-dark"]=NM(n.dark),t["border-color-light"]=NM(n.light),t["border-dark"]="var(--border-width) var(--border-style) var(--border-color-dark)",t["border-light"]="var(--border-width) var(--border-style) var(--border-color-light)",t.border="var(--border-dark)",t}function MM(e,t){return Object.entries(TM(e)).filter(([e])=>t||$M.includes(e)).map(([e,t])=>({name:e,value:t,type:$M.includes(e)?db:ub}))}const zM="/* kitstarter: radius */";async function LM(e){ay()&&(await bM("img",(null==e?void 0:e.images)?`border-radius: var(--${e.imageRadius});`:"",zM),await bM("video","",zM))}async function AM(e,t){var n;const a=window.kitstarter;if(!(null==a?void 0:a.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const r=await $b(MM(e,t)),i=new FormData;i.append("action","kitstarter_save_radius"),i.append("_nonce",a.ajaxNonce??""),i.append("vars",JSON.stringify(TM(e))),i.append("settings",JSON.stringify(e));const o=await fetch(a.ajaxUrl,{method:"POST",body:i,credentials:"same-origin"}),s=await o.json().catch(()=>null);if(!(null==s?void 0:s.success))throw new Error("string"==typeof(null==s?void 0:s.data)?s.data:`The save failed (${o.status}).`);return function(e){const t=Yh();if(!t)return;let n=t.getElementById("kitstarter-radius");n||(n=t.createElement("style"),n.id="kitstarter-radius",t.head.prepend(n));n.textContent=e}(String((null==(n=s.data)?void 0:n.css)??"")),PT("radius",e),await LM(e),{created:r.created,updated:r.updated}}const OM=[1,2,3,4,5,6,7,8,9,10,11,12],PM=["1-2","2-1","1-3","3-1","2-3","3-2"],jM=[2,3,4,5,6,7,8,9,10,11,12],FM={early:.85,balanced:.7,late:.55};function BM(){var e,t;return{equal:!0,uneven:!0,auto:!0,stack:"tablet",wrap:"balanced",flow:"fit",gaps:{...eM(null==(t=null==(e=window.kitstarter)?void 0:e.spacing)?void 0:t.settings).gaps}}}function DM(e){const t=BM();if(!e||"object"!=typeof e)return t;const n=ST(e,t);return{...t,...n,wrap:n.wrap&&n.wrap in FM?n.wrap:t.wrap,flow:"fill"===n.flow?"fill":"fit",gaps:{...t.gaps,...n.gaps??{}}}}function IM(){var e,t;const n=null==(t=null==(e=window.kitstarter)?void 0:e.grid)?void 0:t.breakpoints;return Array.isArray(n)&&n.length?n:[{key:"tablet",label:"Tablet",value:1024},{key:"mobile",label:"Mobile",value:767}]}const VM=e=>`repeat(${e}, minmax(0, 1fr))`,WM=e=>{const[t,n]=e.split("-");return`minmax(0, ${t}fr) minmax(0, ${n}fr)`};function UM(e,t){const n=e-1,a=`calc((var(--site-width) - ${n} * var(--grid-gap)) / ${e} * ${FM[t.wrap]})`,r=`calc((100% - ${n} * var(--grid-gap)) / ${e})`;return`repeat(${"fill"===t.flow?"auto-fill":"auto-fit"}, minmax(min(100%, max(${a}, ${r})), 1fr))`}function GM(e){const t={};if(e.equal)for(const n of OM)t[`grid-${n}`]=VM(n);if(e.uneven)for(const n of PM)t[`grid-${n}`]=WM(n);if(e.auto)for(const n of jM)t[`grid-auto-${n}`]=UM(n,e);for(const n of QT)t[n.name]=`var(--${e.gaps[n.key]})`;return t}function HM(){return[...OM.map(e=>`grid-${e}`),...PM.map(e=>`grid-${e}`),...jM.map(e=>`grid-auto-${e}`)]}async function KM(e,t){var n;const a=window.kitstarter;if(!(null==a?void 0:a.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const r=await $b(function(e,t){return t?Object.entries(GM(e)).map(([e,t])=>({name:e,value:t,type:ub})):[]}(e,t)),i=t?function(e){const t=GM(e),n=yb();return HM().filter(e=>!(e in t)&&n.has(e))}(e):[];i.length&&await Cb(i);const o=new FormData;o.append("action","kitstarter_save_grid"),o.append("_nonce",a.ajaxNonce??""),o.append("vars",JSON.stringify(GM(e))),o.append("settings",JSON.stringify(e));const s=await fetch(a.ajaxUrl,{method:"POST",body:o,credentials:"same-origin"}),l=await s.json().catch(()=>null);if(!(null==l?void 0:l.success))throw new Error("string"==typeof(null==l?void 0:l.data)?l.data:`The save failed (${s.status}).`);return function(e){const t=Yh();if(!t)return;let n=t.getElementById("kitstarter-grid");n||(n=t.createElement("style"),n.id="kitstarter-grid",t.head.prepend(n));n.textContent=e}(String((null==(n=l.data)?void 0:n.css)??"")),a.grid={...a.grid??{},settings:e},PT("grid",e),{created:r.created,updated:r.updated,removed:i.length}}const qM=[90,80,70,60,50,40,30,20,10],JM=[{value:"none",label:"None"},{value:"soft",label:"Soft"},{value:"strong",label:"Strong"}];function YM(e){var t;const n={content:1280,minWidth:360,header:{desk:80,mob:64},apply:{boxSections:!0,anchors:!1,offset:!1,boxed:{on:!1,width:1440,top:24,radius:12,shadow:"soft",bg:""}}};if(!e||"object"!=typeof e)return n;const a=ST(e,n);return{content:Number(a.content)||n.content,minWidth:Number(a.minWidth)||LT().vwMin||n.minWidth,header:{...n.header,...a.header??{}},apply:{...n.apply,...a.apply??{},boxed:{...n.apply.boxed,...(null==(t=a.apply)?void 0:t.boxed)??{}}}}}function XM(e){const t=e.minWidth,n=e.content,a={"site-width":(r=e.content,`${Number((r/AT()).toFixed(3))}rem`),"site-width-safe":"min(var(--site-width), calc(100% - var(--gutter, 1rem) * 2))"};var r;for(const i of qM)a[`width-${i}`]=`calc(var(--site-width) * ${i/100})`;return a["header-height"]=UT(e.header.mob,e.header.desk,t,n),a}function QM(e,t){return t?Object.entries(XM(e)).map(([e,t])=>({name:e,value:t,type:ub})):[]}async function ZM(e,t,n,a=!0){var r,i;const o=window.kitstarter;if(!(null==o?void 0:o.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const s=await $b(QM(e,t)),l=new FormData;l.append("action","kitstarter_save_layout"),l.append("_nonce",o.ajaxNonce??""),l.append("vars",JSON.stringify(XM(e))),l.append("settings",JSON.stringify(e)),l.append("apply",JSON.stringify(e.apply));const c=await fetch(o.ajaxUrl,{method:"POST",body:l,credentials:"same-origin"}),d=await c.json().catch(()=>null);if(!(null==d?void 0:d.success))throw new Error("string"==typeof(null==d?void 0:d.data)?d.data:`The save failed (${c.status}).`);!function(e){const t=Yh();if(!t)return;let n=t.getElementById("kitstarter-layout");n||(n=t.createElement("style"),n.id="kitstarter-layout",t.head.prepend(n));n.textContent=e}(String((null==(r=d.data)?void 0:r.css)??"")),PT("layout",e);const u=[],p=o.typography;if(a&&(null==p?void 0:p.settings)){const e=IT(p.settings);await JT(e,Boolean(p.sizeVariables),e.tags),u.push("Typography")}const m=o.spacing;return a&&(null==m?void 0:m.settings)&&(await kM(eM(m.settings),Boolean(m.sizeVariables)),u.push("Spacing")),n&&function(e,t){const n=Yh();if(!n)return;n.querySelectorAll(`link[id^="${e}-"][id$="-css"]`).forEach(e=>{e.disabled=!0});let a=n.getElementById(`${e}-live`);a||(a=n.createElement("style"),a.id=`${e}-live`,n.head.appendChild(a)),a.textContent=t}("kitstarter-layout",String((null==(i=d.data)?void 0:i.rules)??"")),{created:s.created,updated:s.updated,resaved:u}}const ez="kitstarter-framework-classes";function tz(e){var t,n,a;const r={groups:{width:!1,section:!1,bridges:!1,text:!1,headings:!1,textColour:!1,bg:!1,radius:!1},colours:{text:{},bg:{}}};if(!e||"object"!=typeof e)return r;const i={...r.groups};for(const s of Object.keys(i))i[s]=Boolean(null==(t=e.groups)?void 0:t[s]);const o=e=>Object.fromEntries(Object.entries(e&&"object"==typeof e?e:{}).filter(([,e])=>"boolean"==typeof e));return{groups:i,colours:{text:o(null==(n=e.colours)?void 0:n.text),bg:o(null==(a=e.colours)?void 0:a.bg)}}}const nz=["xs","s","m","l","xl","xxl"],az={breakpoint:"desktop",state:null};function rz(){const e=yb(),t=uT().custom.map(e=>({name:e.name,label:e.label})),n=[...XN,...t,QN,ZN,...eT].map(t=>{var n;const a=aT.map(e=>oT(t.name,e));return{name:t.name,label:t.label,swatch:(null==(n=e.get(t.name))?void 0:n.value)??"transparent",made:e.has(t.name),shades:a.filter(t=>e.has(t))}});return n.push({name:tT,label:"Black & white",swatch:"#000000",made:e.has("black")||e.has("white"),shades:["black","white"].filter(t=>e.has(t))}),n}const iz=()=>{var e,t,n,a;return Boolean(null==(a=null==(n=null==(t=null==(e=window.kitstarter)?void 0:e.spacing)?void 0:t.settings)?void 0:n.bridges)?void 0:a.section)};function oz(e){const t={},n=e.groups;if(n.width)for(const a of[...qM].sort((e,t)=>e-t))t[`width--${a}`]={css:`max-width: var(--width-${a})`};if(n.section)for(const a of nz)t[`section--${a}`]={css:`padding-block: var(--section-space-${a}); padding-inline: var(--gutter)`};if(n.bridges&&iz()&&nz.forEach((e,n)=>nz.slice(n+1).forEach(n=>t[`section--${e}-to-${n}`]={css:`padding-block: var(--section-space-${e}-to-${n}); padding-inline: var(--gutter)`})),n.text)for(const a of nz)t[`text--${a}`]={css:`font-size: var(--text-${a})`};if(n.headings)for(let a=1;a<=6;a++)t[`h${a}`]={css:`font-size: var(--h${a})`};for(const[a,r,i]of[["textColour","text","color"],["bg","bg","background-color"]])if(n[a])for(const n of rz())if(n.made&&!1!==e.colours[r][n.name])for(const e of n.shades)t[`${r}--${e}`]={css:`${i}: var(--${e})`};if(n.radius)for(const a of[...nz,"none","50","full"])t[`radius--${a}`]={css:`border-radius: var(--radius-${a})`};return t}async function sz(e){var t,n,a,r,i,o,s,l,c,d,u,p,m,h,f,g,v,b,y;const k=window.kitstarter;if(!(null==k?void 0:k.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const w=oz(e),x=Object.fromEntries(Object.entries(w).map(([e,{css:t,raw:n}])=>[e,[Zb(t,az,n??"")]])),E=new FormData;E.append("action","kitstarter_save_utility_classes"),E.append("_nonce",k.ajaxNonce??""),E.append("classes",JSON.stringify(x)),E.append("remove",JSON.stringify(function(){const e={groups:{width:!1,section:!1,bridges:!1,text:!1,headings:!1,textColour:!1,bg:!1,radius:!1},colours:{text:{},bg:{}}};for(const n of Object.keys(e.groups))e.groups[n]=!0;const t=Object.keys(oz(e));iz()||nz.forEach((e,n)=>nz.slice(n+1).forEach(n=>t.push(`section--${e}-to-${n}`)));for(const n of rz())for(const e of aT)for(const a of["text","bg"])t.push(`${a}--${n.name===tT?"black":oT(n.name,e)}`);return t.push("text--white","bg--white"),[...new Set(t)]}().filter(e=>!(e in w)))),E.append("settings",JSON.stringify(e));const R=await fetch(k.ajaxUrl,{method:"POST",body:E,credentials:"same-origin"}),S=await R.json().catch(()=>null);if(!(null==S?void 0:S.success))throw new Error("string"==typeof(null==S?void 0:S.data)?S.data:`The save failed (${R.status}).`);const C=(null==(t=S.data)?void 0:t.modified)??[],$=(null==(n=S.data)?void 0:n.deleted)??[],N=null==(s=null==(o=null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.editorStylesRepository)?void 0:r.stylesRepository)?void 0:i.getProviderByKey)?void 0:o.call(i,"global-classes"))?void 0:s.actions,T=!(null==(d=null==(c=null==(l=window.elementor)?void 0:l.saver)?void 0:c.isEditorChanged)?void 0:d.call(c));await Xb(C,(null==(u=S.data)?void 0:u.order)??[]);for(const M of $)null==(p=null==N?void 0:N.delete)||p.call(N,M);return T&&(null==(f=null==(h=null==(m=window.elementor)?void 0:m.saver)?void 0:h.isEditorChanged)?void 0:f.call(h))&&(null==(b=null==(v=null==(g=window.elementorV2)?void 0:g.editorDocuments)?void 0:v.setDocumentModifiedStatus)||b.call(v,!1)),k.classes={...k.classes??{},settings:e},{made:C.length,removed:$.length,taken:(null==(y=S.data)?void 0:y.taken)??[]}}const lz=[{id:"colors",name:"Colors"},{id:"layout",name:"Layout"},{id:"typography",name:"Typography"},{id:"spacing",name:"Spacing"},{id:"grid",name:"Grid & Gap"},{id:"radius",name:"Radius & Borders"},{id:"buttons",name:"Buttons & links"},{id:"forms",name:"Forms"},{id:"classes",name:"Classes"}],cz=["h1","h2","h3","h4","h5","h6","p"],dz=["form","input","textarea","select","label","button"];function uz(){var e;const t=null==(e=window.kitstarter)?void 0:e.framework,n={on:Boolean(null==t?void 0:t.on),parts:Array.isArray(null==t?void 0:t.parts)?t.parts.filter(e=>lz.some(t=>t.id===e)):[],at:"string"==typeof(null==t?void 0:t.at)?t.at:"",leftovers:Number(null==t?void 0:t.leftovers)||0,relinkable:Number(null==t?void 0:t.relinkable)||0,relinked:Number(null==t?void 0:t.relinked)||0};return(null==t?void 0:t.saved)||n.parts.includes("colors")||!yb().has("primary-hover")||(n.parts=["colors",...n.parts],n.on=!0),n}async function pz(e,t={}){var n;const a=window.kitstarter;if(!(null==a?void 0:a.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const r=new FormData;r.append("action","kitstarter_framework"),r.append("_nonce",a.ajaxNonce??""),r.append("op",e),(null==(n=a.framework)?void 0:n.saved)||r.append("known",JSON.stringify(uz().parts)),r.append("open",JSON.stringify(function(){var e,t,n,a,r,i;const o=[],s=e=>{try{o.push(JSON.stringify(e??null))}catch{}};s(null==(n=null==(t=null==(e=window.elementor)?void 0:e.elements)?void 0:t.toJSON)?void 0:n.call(t));for(const l of Object.values((null==(r=null==(a=window.elementor)?void 0:a.documents)?void 0:r.documents)??{}))s(((null==(i=null==l?void 0:l.container)?void 0:i.children)??[]).map(e=>{var t,n;return null==(n=null==(t=null==e?void 0:e.model)?void 0:t.toJSON)?void 0:n.call(t)}));return[...new Set(o.join(" ").match(/e-gv-[a-z0-9]+/gi)??[])]}()));for(const[c,d]of Object.entries(t))r.append(c,d);const i=await fetch(a.ajaxUrl,{method:"POST",body:r,credentials:"same-origin"}),o=await i.json().catch(()=>null);if(!(null==o?void 0:o.success))throw new Error("string"==typeof(null==o?void 0:o.data)?o.data:`The request failed (${i.status}).`);const{pairs:s,...l}=o.data??{};return a.framework=l,s&&"object"==typeof s&&function(e){var t,n,a,r,i,o,s,l,c,d,u,p,m,h;const f=Object.keys(e),g=null==(t=window.elementorV2)?void 0:t.editorElements,v=null==(i=null==(r=null==(a=null==(n=window.elementor)?void 0:n.documents)?void 0:a.getCurrent)?void 0:r.call(a))?void 0:i.container;if(!f.length||!g||!v)return 0;const b=e=>f.some(t=>e.includes(t)),y=t=>JSON.parse(JSON.stringify(t).replace(/e-gv-[a-z0-9]+/gi,t=>e[t]??t)),k=!(null==(l=null==(s=null==(o=window.elementor)?void 0:o.saver)?void 0:s.isEditorChanged)?void 0:l.call(s));let w=0;const x=e=>{var t,n,a;const r=null==e?void 0:e.id;if(r&&e!==v)try{const i=(null==(n=null==(t=e.settings)?void 0:t.toJSON)?void 0:n.call(t))??{},o=Object.fromEntries(Object.entries(i).filter(([,e])=>b(JSON.stringify(e??null))).map(([e,t])=>[e,y(t)]));Object.keys(o).length&&(g.updateElementSettings({id:r,props:o,withHistory:!1}),w++);for(const e of Object.values((null==(a=g.getElementStyles)?void 0:a.call(g,r))??{}))for(const t of(null==e?void 0:e.variants)??[])b(JSON.stringify((null==t?void 0:t.props)??{}))&&(g.updateElementStyle({elementId:r,styleId:e.id,meta:t.meta,props:y(t.props)}),w++)}catch{}for(const i of(null==e?void 0:e.children)??[])x(i)};x(v),k&&(null==(u=null==(d=null==(c=window.elementor)?void 0:c.saver)?void 0:d.isEditorChanged)?void 0:u.call(d))&&(null==(h=null==(m=null==(p=window.elementorV2)?void 0:p.editorDocuments)?void 0:m.setDocumentModifiedStatus)||h.call(m,!1))}(s),window.dispatchEvent(new CustomEvent("kitstarter:framework")),uz()}async function mz(e){try{await pz("part",{part:e})}catch{}}function hz(){var e,t,n;try{return Boolean(null==(n=null==(t=null==(e=window.elementor)?void 0:e.saver)?void 0:t.isEditorChanged)?void 0:n.call(t))}catch{return!1}}const fz={colors:async e=>{const t=uT(e);await Eb(yT(t)),mT(t)},layout:async()=>{var e;const t=(null==(e=window.kitstarter)?void 0:e.layout)??{};await ZM(YM(t.settings),Boolean(t.sizeVariables),!1)},typography:async()=>{var e;const t=(null==(e=window.kitstarter)?void 0:e.typography)??{},n=IT(t.settings);await JT(n,Boolean(t.sizeVariables),n.tags)},spacing:async()=>{var e;const t=(null==(e=window.kitstarter)?void 0:e.spacing)??{};await kM(eM(t.settings),Boolean(t.sizeVariables))},grid:async()=>{var e;const t=(null==(e=window.kitstarter)?void 0:e.grid)??{};await KM(DM(t.settings),Boolean(t.sizeVariables))},radius:async()=>{var e;const t=(null==(e=window.kitstarter)?void 0:e.radius)??{};await AM(_M(t.settings),Boolean(t.sizeVariables))},buttons:async()=>{const e=Ib();await Wb(e),ry()&&await sy(e.link)},forms:async()=>{var e,t;ay()&&await NT($T(null==(t=null==(e=window.kitstarter)?void 0:e.forms)?void 0:t.settings))},classes:async()=>{var e,t;const n=tz(null==(t=null==(e=window.kitstarter)?void 0:e.classes)?void 0:t.settings);Object.values(n.groups).some(Boolean)&&await sz(n)}};function gz(){var e,t,n,a,r,i,o;const s=window.kitstarter??{};return{kitstarter:"design",version:1,exported:(new Date).toISOString(),site:window.location.hostname,parts:{colors:uT(),layout:YM(null==(e=s.layout)?void 0:e.settings),typography:IT(null==(t=s.typography)?void 0:t.settings),spacing:eM(null==(n=s.spacing)?void 0:n.settings),grid:DM(null==(a=s.grid)?void 0:a.settings),radius:_M(null==(r=s.radius)?void 0:r.settings),buttons:Ib(),forms:$T(null==(i=s.forms)?void 0:i.settings),classes:tz(null==(o=s.classes)?void 0:o.settings)}}}function vz(e){let t;try{t=JSON.parse(e)}catch{throw new Error("This file isn't a Kitstarter design file: it isn't JSON.")}if("design"!==(null==t?void 0:t.kitstarter)||"object"!=typeof t.parts||null===t.parts)throw new Error("This file isn't a Kitstarter design file. Export one from Kitstarter Framework → Settings.");if(Number(t.version)>1)throw new Error("This design file is from a newer Kitstarter. Update Kitstarter on this site first.");const n={};for(const{id:a}of lz)t.parts[a]&&"object"==typeof t.parts[a]&&(n[a]=t.parts[a]);if(!Object.keys(n).length)throw new Error("This design file has no settings in it.");return{kitstarter:"design",version:1,exported:String(t.exported??""),site:String(t.site??""),parts:n}}const bz={colors:async e=>{const t={...uT(!1),...e,retired:[]};await Eb(yT(t),kT(t)),mT(t)},layout:async e=>{var t,n;await ZM(YM(e),Boolean(null==(n=null==(t=window.kitstarter)?void 0:t.layout)?void 0:n.sizeVariables),!1)},typography:async e=>{var t,n;const a=IT(e);await JT(a,Boolean(null==(n=null==(t=window.kitstarter)?void 0:t.typography)?void 0:n.sizeVariables),!0)},spacing:async e=>{var t,n;await kM(eM(e),Boolean(null==(n=null==(t=window.kitstarter)?void 0:t.spacing)?void 0:n.sizeVariables))},grid:async e=>{var t,n;await KM(DM(e),Boolean(null==(n=null==(t=window.kitstarter)?void 0:t.grid)?void 0:n.sizeVariables))},radius:async e=>{var t,n;await AM(_M(e),Boolean(null==(n=null==(t=window.kitstarter)?void 0:t.radius)?void 0:n.sizeVariables))},buttons:async e=>{const t=window.kitstarter??{},{link:n,...a}=e;t.buttons=a;try{localStorage.setItem(Ob,JSON.stringify({link:n}))}catch{}const r=Ib();await Wb(r),ry()&&await sy(r.link),t.buttons={base:r.base,sizes:r.sizes,variants:r.variants,outline:r.outline}},forms:async e=>{ay()&&await NT($T(e))},classes:async e=>{await sz(tz(e))}};async function yz(e,t){const n=[];try{for(const{id:a}of lz)e.parts[a]&&(t(a,"working"),await bz[a](e.parts[a]),n.push(a),t(a,"done"))}finally{n.length&&await pz("on",{parts:JSON.stringify([...new Set([...uz().parts,...n])])}),RT()}return uz()}async function kz(){var e,t;await pz("purge");const n=Number(null==(t=null==(e=window.kitstarter)?void 0:e.framework)?void 0:t.purged)||0;return await hb(),n}async function wz(e){var t,n,a,r,i,o,s,l,c,d,u,p;if(!e){const e=await pz("off");return RT(),e}const m=uz().parts,h=!hz();if(await Cb([...wT(uT()),...Object.keys(GT(DT())),...Object.values(BT),...Object.keys(dM({space:{desk:30,mob:24,rDesk:1.5,rMob:1.333,over:{}},section:{mDesk:3,mMob:2,gDesk:80,gMob:16},gaps:{container:"space-xl",content:"space-m",grid:"space-m"},bridges:{space:!1,section:!1},apply:{sections:!0,padding:"section-space-m",reset:!0},smart:{on:!1,where:{editor:!0,post:!0,cls:!0},extra:"",headings:{all:"1.2em",h2:"",h3:"",h4:"",h5:"",h6:""},text:{p:"1em",list:"",indent:"2em",item:".5em",nIndent:"1em"},other:{flow:"",figure:"",caption:".5em",quote:""}}})),...Object.keys(XM({content:1280,minWidth:360,header:{desk:80,mob:64},apply:{boxSections:!0,anchors:!1,offset:!1,boxed:{on:!1,width:1440,top:24,radius:12,shadow:"soft",bg:""}}})),...Object.keys(TM({base:8,scale:2,own:{},images:!1,videos:!1,imageRadius:"radius-m",videoRadius:"radius-m",border:{width:1,style:"solid",dark:"black-20",light:"white-20"}})),...HM(),...oM(),"container-gap","content-gap","grid-gap"]),ay()){const e=[...m.includes("typography")?cz:[],...m.includes("forms")?dz:[],...m.includes("buttons")&&ry()?["a"]:[]];for(const t of e)await iy(t,null);m.includes("spacing")&&await yM(null),m.includes("radius")&&await LM(null)}await pz("remove");const f=null==(n=null==(t=window.kitstarter)?void 0:t.framework)?void 0:n.classes,g=null==(s=null==(o=null==(i=null==(r=null==(a=window.elementorV2)?void 0:a.editorStylesRepository)?void 0:r.stylesRepository)?void 0:i.getProviderByKey)?void 0:o.call(i,"global-classes"))?void 0:s.actions;if(f&&g){for(const e of f.deleted??[])null==(l=g.delete)||l.call(g,e);for(const e of f.modified??[])null==(c=g.update)||c.call(g,e)}const v=(await kz(),uz()),b=window.kitstarter??{};for(const y of["typography","spacing","layout","radius","grid"])b[y]&&(b[y]={...b[y],settings:null});b.forms={...b.forms??{},settings:null},b.buttons=null;try{for(const e of["colors","typography","spacing","layout","radius","grid","buttons","forms"])localStorage.removeItem(`kitstarter-framework-${e}`)}catch{}return h&&hz()&&(null==(p=null==(u=null==(d=window.elementorV2)?void 0:d.editorDocuments)?void 0:u.setDocumentModifiedStatus)||p.call(u,!1)),RT(),v}function xz(){var e,t;const n=null==(e=window.kitstarter)?void 0:e.designSystems,a=Array.isArray(null==n?void 0:n.systems)?n.systems:[];return{live:String((null==n?void 0:n.live)??(null==(t=a[0])?void 0:t.id)??""),systems:a.length?a:[{id:"main",name:"Main",updated:"",swatches:[]}]}}const Ez="kitstarter:design-systems";async function _z(e,t={}){const n=window.kitstarter;if(!(null==n?void 0:n.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const a=new FormData;a.append("action","kitstarter_design_systems"),a.append("_nonce",n.ajaxNonce??""),a.append("op",e);for(const[o,s]of Object.entries(t))a.append(o,s);const r=await fetch(n.ajaxUrl,{method:"POST",body:a,credentials:"same-origin"}),i=await r.json().catch(()=>null);if(!(null==i?void 0:i.success))throw new Error("string"==typeof(null==i?void 0:i.data)?i.data:`The request failed (${r.status}).`);return"get"!==e&&(n.designSystems=i.data,window.dispatchEvent(new CustomEvent(Ez))),i.data}const Rz=["classes"];function Sz(){const e=gz(),t=new Set(uz().parts);for(const n of Object.keys(e.parts))t.has(n)&&!Rz.includes(n)||delete e.parts[n];return e}function Cz(e){const t=gz().parts,n={...e.parts};for(const a of Rz)delete n[a];return n.spacing&&t.spacing&&(n.spacing={...n.spacing,bridges:t.spacing.bridges,apply:t.spacing.apply}),n.layout&&t.layout&&(n.layout={...n.layout,apply:t.layout.apply}),{...e,parts:n}}function $z(){const e=Sz(),t=e.parts,n={};if(t.colors){const e=uT(!1),a=Array.isArray(t.colors.custom)?t.colors.custom:[],r=new Set(a.map(e=>e.name)),i={...t.colors.colors};for(const[t,n]of Object.entries(e.colors??{}))r.has(t)||(i[t]=n);n.colors={...e,colors:i,custom:a,included:t.colors.included,alphaOn:t.colors.alphaOn,alpha:t.colors.alpha,retired:[]}}if(t.layout&&(n.layout=YM(void 0)),t.typography&&(n.typography=IT(void 0)),t.spacing&&(n.spacing=eM(void 0)),t.grid&&(n.grid=DM(void 0)),t.radius&&(n.radius=_M(void 0)),t.buttons){const e=jb();n.buttons={...e,variants:{...t.buttons.variants??{},...e.variants}}}return t.forms&&(n.forms=$T(void 0)),{...e,site:"Kitstarter defaults",parts:n}}function Nz(e){const t=e.parts.colors,n=(null==t?void 0:t.colors)??{},a=(null==t?void 0:t.included)??{};return["primary","secondary","accent","neutral","base"].filter(e=>n[e]&&(a[e]??"primary"===e)).slice(0,4).map(e=>n[e])}async function Tz(e){const t=await _z("get",{id:e});if(!(null==t?void 0:t.file))throw new Error("That design system has no settings saved.");return vz(String(t.file))}const Mz=e=>React.createElement("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},e),zz=Mz(React.createElement("path",{d:"m6 9 6 6 6-6"})),Lz=Mz(React.createElement(React.Fragment,null,React.createElement("rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}),React.createElement("path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}))),Az=Mz(React.createElement(React.Fragment,null,React.createElement("path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}),React.createElement("path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}),React.createElement("path",{d:"M12 12v6"}),React.createElement("path",{d:"m15 15-3-3-3 3"}))),Oz=Mz(React.createElement(React.Fragment,null,React.createElement("path",{d:"M20 7h-9"}),React.createElement("path",{d:"M14 17H5"}),React.createElement("circle",{cx:"17",cy:"17",r:"3"}),React.createElement("circle",{cx:"7",cy:"7",r:"3"}))),Pz=Mz(React.createElement(React.Fragment,null,React.createElement("path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}),React.createElement("path",{d:"m15 5 4 4"}))),jz=Mz(React.createElement(React.Fragment,null,React.createElement("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),React.createElement("path",{d:"m7 10 5 5 5-5"}),React.createElement("path",{d:"M12 15V3"}))),Fz=Mz(React.createElement(React.Fragment,null,React.createElement("path",{d:"M3 6h18"}),React.createElement("path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}),React.createElement("path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}))),Bz=Mz(React.createElement(React.Fragment,null,React.createElement("path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}),React.createElement("path",{d:"M20 3v4"}),React.createElement("path",{d:"M22 5h-4"}),React.createElement("path",{d:"M4 17v2"}),React.createElement("path",{d:"M5 18H3"}))),Dz={colors:"colours",layout:"layout",typography:"type",spacing:"spacing",grid:"grid gaps",radius:"corners",buttons:"buttons",forms:"forms"};function Iz({unsaved:e,onSwitched:n}){var a;const[r,i]=t.useState(xz);t.useEffect(()=>{const e=()=>i(xz());return window.addEventListener(Ez,e),()=>window.removeEventListener(Ez,e)},[]);const o=r.systems.find(e=>e.id===r.live)??r.systems[0],s=[o,...r.systems.filter(e=>e.id!==o.id)],l=Nz(Sz()),[c,d]=t.useState(!1),u=t.useRef(null);t.useEffect(()=>{if(!c)return;const e=e=>{var t;return!(null==(t=u.current)?void 0:t.contains(e.target))&&d(!1)},t=e=>"Escape"===e.key&&d(!1);return document.addEventListener("mousedown",e),document.addEventListener("keydown",t),()=>{document.removeEventListener("mousedown",e),document.removeEventListener("keydown",t)}},[c]);const[p,m]=t.useState(null),[h,f]=t.useState(!1),g=t.useRef(null),v=async()=>{if(p&&p.name.trim()){f(!0);try{await async function(e,t=Sz()){await _z("add",{name:e,file:JSON.stringify(t),swatches:JSON.stringify(Nz(t))})}(p.name.trim(),p.file??void 0),nf("Design system added",`${p.name.trim()} is saved. Pick it in the list to make it live.`,3500),m(null)}catch(e){nf("Couldn't add the design system",e instanceof Error?e.message:String(e),6e3)}finally{f(!1)}}},[b,y]=t.useState(null),[k,w]=t.useState(null),[x,E]=t.useState(!1),[R,S]=t.useState(null),[C,$]=t.useState(""),N=async()=>{if(null==R?void 0:R.name.trim())try{await async function(e,t){await _z("rename",{id:e,name:t})}(R.id,R.name.trim()),S(null)}catch(e){nf("Couldn't rename",e instanceof Error?e.message:String(e),6e3)}},T=async e=>{try{await async function(e){await _z("delete",{id:e})}(e.id),$(""),nf("Design system deleted",`${e.name} is gone from this site.`,3e3)}catch(t){nf("Couldn't delete",t instanceof Error?t.message:String(t),6e3)}},M=e=>React.createElement("span",{className:"dsy-sw","aria-hidden":!0},(e.length?e:[""]).map((e,t)=>React.createElement("i",{key:t,style:e?{background:e}:void 0}))),z=null!==k,L=k?Object.values(k).filter(e=>"done"===e).length:0;return React.createElement(Vz,{ref:u},React.createElement("button",{type:"button",className:"dsy-row","aria-haspopup":"menu","aria-expanded":c,onClick:()=>d(e=>!e)},M(l),React.createElement("span",{className:"dsy-cap"},"System"),React.createElement("span",{className:"dsy-name"},o.name),React.createElement("span",{className:"dsy-live"},"Live"),React.createElement("span",{className:"dsy-chev"},zz)),c&&React.createElement("div",{className:"dsy-menu",role:"menu"},s.map(e=>{const t=e.id===o.id;return React.createElement("button",{type:"button",role:"menuitem",className:"dsy-opt"+(t?" is-live":""),key:e.id,onClick:()=>(async e=>{var t;if(d(!1),e.id!==o.id)try{y({system:e,parts:(t=await Tz(e.id),Object.keys(Cz(t).parts))})}catch(n){nf("Couldn't open the design system",n instanceof Error?n.message:String(n),6e3)}})(e)},M(t?l:e.swatches),React.createElement("span",{className:"dsy-opt__name"},e.name),t?React.createElement("span",{className:"dsy-live"},"Live"):React.createElement("span",{className:"dsy-opt__go"},"Switch"))}),React.createElement("span",{className:"dsy-sep"}),React.createElement("button",{type:"button",role:"menuitem",className:"dsy-act",onClick:()=>(d(!1),m({file:null,from:"copy",name:""}))},Lz,"New system from ",o.name),React.createElement("button",{type:"button",role:"menuitem",className:"dsy-act",onClick:()=>(d(!1),m({file:$z(),from:"defaults",name:""}))},Bz,"New system from defaults"),React.createElement("button",{type:"button",role:"menuitem",className:"dsy-act",onClick:()=>{var e;return d(!1),null==(e=g.current)?void 0:e.click()}},Az,"New system from a file"),React.createElement("span",{className:"dsy-sep"}),React.createElement("button",{type:"button",role:"menuitem",className:"dsy-act",onClick:()=>(d(!1),E(!0))},Oz,"Manage systems")),React.createElement("input",{ref:g,type:"file",accept:".json,application/json",hidden:!0,onChange:e=>{var t;return(async e=>{if(e)try{const t=vz(await e.text());m({file:t,from:"file",name:t.site||e.name.replace(/\.json$/i,"")})}catch(t){nf("Couldn't read the file",t instanceof Error?t.message:String(t),6e3)}finally{g.current&&(g.current.value="")}})(null==(t=e.target.files)?void 0:t[0])}}),React.createElement(kx,{open:Boolean(p),title:"file"===(null==p?void 0:p.from)?"New system from a file":"defaults"===(null==p?void 0:p.from)?"New system from defaults":`New system from ${o.name}`,autoHeight:!0,onClose:()=>!h&&m(null),footer:React.createElement(React.Fragment,null,React.createElement(vw,{type:"button",$variant:"outline",disabled:h,onClick:()=>m(null)},"Cancel"),React.createElement(vw,{type:"button",$variant:"primary",disabled:h||!(null==p?void 0:p.name.trim()),onClick:v},h?"Adding…":"Add system"))},React.createElement(Uz,null,React.createElement("label",{className:"dsy-field"},React.createElement("span",null,"Name"),React.createElement("input",{autoFocus:!0,value:(null==p?void 0:p.name)??"",maxLength:60,placeholder:"Winter sale",onChange:e=>m(t=>t&&{...t,name:e.target.value}),onKeyDown:e=>"Enter"===e.key&&v()})),React.createElement("p",{className:"dsy-note"},"file"===(null==p?void 0:p.from)?"Its settings come from the file.":"defaults"===(null==p?void 0:p.from)?`Kitstarter's starting colours, type, spacing and the rest — with ${o.name}'s colour names, so pages keep working.`:`A copy of ${o.name} as it is now.`," ","It's added beside ",o.name,"; the site doesn't change until you make it live."))),React.createElement(kx,{open:Boolean(b),title:z?`Switching to ${null==b?void 0:b.system.name}…`:`Switch to ${null==b?void 0:b.system.name}?`,autoHeight:!0,onClose:()=>!z&&y(null),footer:React.createElement(React.Fragment,null,React.createElement(vw,{type:"button",$variant:"outline",disabled:z,onClick:()=>y(null)},"Cancel"),React.createElement(vw,{type:"button",$variant:"primary",disabled:z,onClick:async()=>{if(b){w({});try{const e=await async function(e,t){const n=await Tz(e),a=Sz();await _z("keep",{file:JSON.stringify(a),swatches:JSON.stringify(Nz(a))});const r=await yz(Cz(n),t);return await _z("live",{id:e}),r}(b.system.id,(e,t)=>w(n=>({...n??{},[e]:t})));n(e),nf(`Switched to ${b.system.name}`,`${o.name} stays saved in your design systems.`,3500),y(null)}catch(e){nf("Couldn't finish",`${e instanceof Error?e.message:String(e)} The parts already written stay.`,7e3)}finally{w(null)}}}},z?"Switching…":"Switch"))},b&&React.createElement(Uz,null,React.createElement("div",{className:"dsy-swap"},React.createElement("span",{className:"dsy-mini"},M(l),React.createElement("b",null,o.name)),React.createElement("span",{className:"dsy-arrow","aria-hidden":!0},"→"),React.createElement("span",{className:"dsy-mini"},M(b.system.swatches),React.createElement("b",null,b.system.name))),z?React.createElement("div",{className:"dsy-progress",role:"progressbar","aria-valuemin":0,"aria-valuemax":b.parts.length,"aria-valuenow":L},React.createElement("span",{className:"dsy-progress__label"},"Switching the site to ",b.system.name,React.createElement("span",null,(null==(a=lz.find(e=>"working"===(null==k?void 0:k[e.id])))?void 0:a.name)??"")),React.createElement("span",{className:"dsy-progress__bar"},React.createElement("i",{style:{width:(b.parts.length?L/b.parts.length*100:0)+"%"}}))):React.createElement(React.Fragment,null,React.createElement("p",{className:"dsy-changes"},"Changes"," ",b.parts.map((e,t,n)=>React.createElement("span",{key:e},t>0&&(t===n.length-1?" and ":", "),React.createElement("b",null,Dz[e]??e))),". Classes stay as they are."),React.createElement("p",{className:"dsy-note"},"The whole site changes to ",b.system.name,". ",o.name," stays saved, so you can switch back any time.")),e&&React.createElement("p",{className:"dsy-note dsy-warn"},"Unsaved changes in the panel are dropped."))),React.createElement(kx,{open:x,title:"Design systems",autoHeight:!0,onClose:()=>(E(!1),S(null),$(""))},React.createElement(Uz,null,React.createElement("ul",{className:"dsy-manage"},s.map(e=>{const t=e.id===o.id;return C===e.id?React.createElement("li",{key:e.id,className:"dsy-ask"},M(e.swatches),React.createElement("span",{className:"dsy-ask__q"},"Delete ",React.createElement("b",null,e.name),"? Its settings go with it."),React.createElement("span",{className:"dsy-manage__acts"},React.createElement(vw,{type:"button",$variant:"outline",onClick:()=>$("")},"Cancel"),React.createElement(vw,{type:"button",className:"dsy-red",onClick:()=>T(e)},"Delete"))):React.createElement("li",{key:e.id},M(t?l:e.swatches),(null==R?void 0:R.id)===e.id?React.createElement("input",{className:"dsy-rename",autoFocus:!0,value:R.name,maxLength:60,"aria-label":"Name",onChange:t=>S({id:e.id,name:t.target.value}),onKeyDown:e=>"Enter"===e.key?N():"Escape"===e.key&&S(null),onBlur:N}):React.createElement("span",{className:"dsy-manage__name"},React.createElement("span",{className:"dsy-manage__text"},React.createElement("span",{className:"dsy-manage__line"},e.name,t&&React.createElement("span",{className:"dsy-live"},"Live")),React.createElement("small",null,t?"On the site now":function(e){const t=new Date(e);return!e||Number.isNaN(t.getTime())?"Not kept yet":`Kept ${t.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}, ${t.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}`}(e.updated)))),React.createElement("span",{className:"dsy-manage__acts"},React.createElement("button",{type:"button",className:"dsy-icon",title:"Rename","aria-label":`Rename ${e.name}`,onClick:()=>S({id:e.id,name:e.name})},Pz),React.createElement("button",{type:"button",className:"dsy-icon",title:"Export","aria-label":`Export ${e.name}`,onClick:()=>async function(e,t){const n=t?Sz():await Tz(e.id),a=new Blob([JSON.stringify(n,null,2)],{type:"application/json"}),r=URL.createObjectURL(a),i=document.createElement("a");i.href=r,i.download=`kitstarter-design-${e.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"system"}.json`,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3)}(e,t).catch(e=>nf("Couldn't export",String((null==e?void 0:e.message)??e),6e3))},jz),React.createElement("button",{type:"button",className:"dsy-icon dsy-icon--danger",title:t?"The live system can't be deleted. Make another one live first.":"Delete","aria-label":`Delete ${e.name}`,disabled:t,onClick:()=>$(e.id)},Fz)))})))))}const Vz=qh.div`
  position: relative;
  /* Under the header's line, with the search's own padding below it: 8px each side */
  margin: var(--ks-space-md) var(--ks-space-md) 0;

  & .dsy-row {
    display: flex;
    align-items: center;
    gap: var(--ks-space-md);
    width: 100%;
    padding: var(--ks-space-md) var(--ks-space-lg);
    font: inherit;
    font-size: var(--ks-font-size-m);
    color: var(--ks-text);
    text-align: left;
    background: var(--ks-base-light);
    border: 1px solid transparent;
    border-radius: var(--ks-radius-lg);
    cursor: pointer;
    --dsy-ring: var(--ks-base-light);
  }

  & .dsy-row:hover,
  & .dsy-row[aria-expanded="true"] {
    border-color: var(--ks-base-ultra-light);
  }

  & .dsy-cap {
    color: var(--ks-text-muted);
    font-size: var(--ks-font-size-s);
  }

  & .dsy-row:focus-visible,
  & .dsy-opt:focus-visible,
  & .dsy-act:focus-visible {
    outline: 1px solid var(--ks-focus);
    outline-offset: 1px;
  }

  & .dsy-name {
    font-weight: var(--ks-font-weight-strong);
  }

  & .dsy-chev {
    display: flex;
    margin-left: auto;
    color: var(--ks-text-muted);
    transition: transform 0.15s;
  }

  & .dsy-row[aria-expanded="true"] .dsy-chev {
    transform: rotate(180deg);
  }

  & .dsy-menu {
    position: absolute;
    z-index: 20;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding: var(--ks-space-xs);
    background: var(--ks-base-dark);
    border: 1px solid var(--ks-base-ultra-light);
    border-radius: var(--ks-radius-lg);
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.45);
    --dsy-ring: var(--ks-base-dark);
  }

  & .dsy-opt,
  & .dsy-act {
    display: flex;
    align-items: center;
    gap: var(--ks-space-md);
    padding: 7px var(--ks-space-md);
    font: inherit;
    font-size: var(--ks-font-size-m);
    color: var(--ks-text);
    text-align: left;
    background: none;
    border: 0;
    border-radius: var(--ks-radius-md);
    cursor: pointer;
  }

  & .dsy-opt:hover,
  & .dsy-act:hover {
    background: var(--ks-base-light);
    --dsy-ring: var(--ks-base-light);
  }

  & .dsy-opt.is-live {
    cursor: default;
  }

  & .dsy-opt__name {
    font-weight: var(--ks-font-weight-medium);
  }

  & .dsy-opt__go {
    margin-left: auto;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
    opacity: 0;
  }

  & .dsy-opt:hover .dsy-opt__go,
  & .dsy-opt:focus-visible .dsy-opt__go {
    opacity: 1;
  }

  & .dsy-opt .dsy-live {
    margin-left: auto;
  }

  & .dsy-act svg {
    flex: none;
    color: var(--ks-text-muted);
  }

  & .dsy-sep {
    height: 1px;
    margin: 3px 2px;
    background: var(--ks-base-light);
  }

  ${()=>Wz}
`,Wz='\n  /* A system\'s colours as small overlapping dots, ringed in what\'s behind them */\n  & .dsy-sw {\n    display: inline-flex;\n    flex: none;\n    padding-left: 2px;\n  }\n\n  & .dsy-sw i {\n    width: 12px;\n    height: 12px;\n    border-radius: 50%;\n    background: var(--ks-base-ultra-light);\n    box-shadow: 0 0 0 2px var(--dsy-ring, var(--ks-base));\n  }\n\n  & .dsy-sw i + i {\n    margin-left: -3px;\n  }\n\n  /* As the header\'s "On": a green dot and the word */\n  & .dsy-live {\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    font-size: var(--ks-font-size-s);\n    color: var(--ks-text-muted);\n    white-space: nowrap;\n  }\n\n  & .dsy-live::before {\n    content: "";\n    width: 6px;\n    height: 6px;\n    border-radius: 50%;\n    background: var(--ks-success);\n  }\n',Uz=qh.div`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-md);

  ${Wz}

  & .dsy-note {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .dsy-warn {
    color: var(--ks-warning);
  }

  & .dsy-field {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-xs);
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .dsy-field input,
  & .dsy-rename {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    padding: 6px var(--ks-space-md);
    font: inherit;
    font-size: var(--ks-font-size-m);
    color: var(--ks-text);
    background: var(--ks-base-dark);
    border: 1px solid var(--ks-input-border-color);
    border-radius: var(--ks-radius-md);
    outline: none;
  }

  & .dsy-field input:focus,
  & .dsy-rename:focus {
    border-color: var(--ks-focus);
  }

  & .dsy-swap {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    gap: var(--ks-space-md);
    align-items: center;
  }

  & .dsy-mini {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    min-width: 0;
    padding: var(--ks-space-md);
    background: var(--ks-base-light);
    border-radius: var(--ks-radius-md);
    --dsy-ring: var(--ks-base-light);
  }

  & .dsy-mini b {
    overflow: hidden;
    font-weight: var(--ks-font-weight-strong);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .dsy-arrow {
    color: var(--ks-text-muted);
  }

  & .dsy-changes {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.6;
    color: var(--ks-text-muted);
  }

  & .dsy-changes b {
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-text);
  }

  & .dsy-progress {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-sm);
  }

  & .dsy-progress__label {
    display: flex;
    justify-content: space-between;
    gap: var(--ks-space-md);
    font-size: var(--ks-font-size-m);
  }

  & .dsy-progress__label span {
    color: var(--ks-text-muted);
  }

  & .dsy-progress__bar {
    height: 4px;
    overflow: hidden;
    background: var(--ks-base-light);
    border-radius: 2px;
  }

  & .dsy-progress__bar i {
    display: block;
    height: 100%;
    background: var(--ks-primary);
    border-radius: 2px;
    transition: width 0.3s;
  }

  & .dsy-manage {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  & .dsy-manage li {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .dsy-manage li:last-child {
    border-bottom: none;
  }

  & .dsy-manage__name {
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--ks-space-sm);
    min-width: 0;
    font-weight: var(--ks-font-weight-medium);
  }

  & .dsy-manage__text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .dsy-manage__line {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
  }

  & .dsy-manage__text small {
    display: block;
    font-size: var(--ks-font-size-xs);
    font-weight: normal;
    color: var(--ks-text-muted);
  }

  & .dsy-manage__acts {
    display: flex;
    flex: none;
    gap: 2px;
    margin-left: auto;
  }

  & .dsy-icon {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    padding: 0;
    color: var(--ks-text-muted);
    background: none;
    border: 0;
    border-radius: var(--ks-radius-md);
    cursor: pointer;
  }

  & .dsy-icon:hover,
  & .dsy-icon:focus-visible {
    color: var(--ks-text);
    background: var(--ks-base-light);
    outline: none;
  }

  & .dsy-icon--danger:hover,
  & .dsy-icon--danger:focus-visible {
    color: var(--ks-danger);
    background: color-mix(in srgb, var(--ks-danger) 12%, transparent);
  }

  & .dsy-icon:disabled {
    opacity: 0.35;
    cursor: default;
    background: none;
    color: var(--ks-text-muted);
  }

  /* Asking before deleting: the row itself, tinted */
  & .dsy-manage li.dsy-ask {
    flex-wrap: wrap;
    padding: var(--ks-space-md);
    margin: 2px 0;
    background: color-mix(in srgb, var(--ks-danger) 9%, transparent);
    border-bottom: 0;
    border-radius: var(--ks-radius-lg);
    --dsy-ring: transparent;
  }

  & .dsy-ask__q {
    flex: 1;
    min-width: 0;
  }

  & .dsy-ask__q b {
    font-weight: var(--ks-font-weight-strong);
  }

  & .dsy-ask .dsy-manage__acts {
    gap: var(--ks-space-sm);
  }

  & .dsy-red {
    color: var(--ks-base-dark);
    background: var(--ks-danger);
    border: 1px solid var(--ks-danger);
  }

`;async function Gz(e){const t=window.kitstarter;if(!(null==t?void 0:t.ajaxUrl))throw new Error("The editor's Kitstarter settings are missing. Reload the editor.");const n=new FormData;n.append("action","kitstarter_design_md"),n.append("_nonce",t.ajaxNonce??""),n.append("op",e);const a=await fetch(t.ajaxUrl,{method:"POST",body:n,credentials:"same-origin"}),r=await a.json().catch(()=>null);if(!(null==r?void 0:r.success))throw new Error("string"==typeof(null==r?void 0:r.data)?r.data:`The request failed (${a.status}).`);return r.data??{}}async function Hz(){return(await Gz("get")).markdown??""}async function Kz(e){var t;const n=(await Gz(e)).url??"";return window.kitstarter={...window.kitstarter??{},designMd:{...(null==(t=window.kitstarter)?void 0:t.designMd)??{},url:n}},n}const qz=()=>{var e,t;return String((null==(t=null==(e=window.kitstarter)?void 0:e.designMd)?void 0:t.url)??"")};async function Jz(e){try{return void(await navigator.clipboard.writeText(e))}catch{}const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const n=document.execCommand("copy");if(t.remove(),!n)throw new Error("The browser didn't allow copying.")}function Yz({title:e,backLabel:t,onBack:n}){return React.createElement(Xz,null,React.createElement(bw,{type:"button","aria-label":t,title:t,onClick:n},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},React.createElement("path",{d:"m15 18-6-6 6-6"}))),React.createElement("h4",null,e))}const Xz=qh.div`
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  padding: var(--ks-space-md);
  background: var(--ks-base);
  border-bottom: var(--ks-border);

  & h4 {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    margin: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-strong);
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }
`,Qz=qh.ul`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-sm);
  margin: 0;
  padding: var(--ks-space-md);
  list-style: none;
`,Zz=Gh`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  width: 100%;
  padding: var(--ks-space-sm);
  font-family: inherit;
  font-size: var(--ks-font-size-m);
  font-weight: var(--ks-font-weight-strong);
  line-height: 1.5;
  text-align: left;
  color: var(--ks-neutral-light);
  background: var(--ks-base-light);
  border: var(--ks-border);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:disabled {
    cursor: default;
    opacity: 0.45;
  }

  & .tool__icon {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: var(--ks-radius-lg);
    background: var(--ks-base);
    color: var(--ks-neutral-light);
  }

  & .tool__icon svg {
    display: block;
  }

  & .tool__name {
    flex: 1;
    min-width: 0;
  }

  & .tool__tag {
    flex-shrink: 0;
    padding: 2px 6px;
    font-size: 9px;
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    border: var(--ks-border-width) var(--ks-border-style) var(--ks-input-border-color);
    border-radius: var(--ks-radius-md);
  }
`,eL=qh.button`
  ${Zz}
`;Gh`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-sm);
  padding: var(--ks-space-md);
`;const tL=Gh`
  position: sticky;
  top: ${43}px;
  z-index: 4;
  margin: calc(var(--ks-space-md) * -1) calc(var(--ks-space-md) * -1) 0;
  padding: var(--ks-space-md);
  background: var(--ks-base);
  border-bottom: var(--ks-border);
`,nL=Gh`
  padding: var(--ks-space-md) var(--ks-space-lg);
  background: var(--ks-base-light);
  border-radius: var(--ks-radius-md);
`,aL=Gh`
  box-sizing: border-box;
  width: 76px;
  padding: var(--ks-space-xs) var(--ks-space-sm);
  font: inherit;
  font-size: var(--ks-font-size-m);
  font-weight: var(--ks-font-weight);
  line-height: 1.3;
  text-align: center;
  color: var(--ks-neutral-light);
  background: var(--ks-base);
  border: var(--ks-border);
  border-radius: var(--ks-radius-lg);
  outline: none;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  &:focus {
    border-color: var(--ks-primary);
  }
`;function rL({summary:e,children:t}){return React.createElement(iL,null,e&&React.createElement("div",{className:"tool-footer__summary"},e),React.createElement("div",{className:"tool-footer__actions"},t))}Gh`
  flex: 1 0 auto;
`;const iL=qh.footer`
  position: sticky;
  bottom: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-md);
  margin: auto calc(var(--ks-space-md) * -1) calc(var(--ks-space-md) * -1);
  padding: var(--ks-space-md) var(--ks-space-sm);
  background: var(--ks-base);
  border-top: var(--ks-border);

  & .tool-footer__summary {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ks-space-sm);
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-muted);
  }

  & .tool-footer__actions {
    display: flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  /* Buttons share the row; a hint keeps its own small size */
  & .tool-footer__actions > button {
    flex: 1;
  }

  & .tool-footer__actions > .ks-hint {
    width: 30px;
    justify-content: center;
  }
`;function oL(e,n){const[a,r]=t.useState(()=>{const e=n();return null==e?null:JSON.stringify(e)}),[i,o]=t.useState(()=>JSON.stringify(e));return{changed:a!==JSON.stringify(e),edited:i!==JSON.stringify(e),markSaved:e=>{r(JSON.stringify(e)),o(JSON.stringify(e))},restore:()=>JSON.parse(a??i)}}const sL=t.createContext(null);function lL(e){const n=t.useContext(sL),a=t.useRef(null);return a.current=null,t.useEffect(()=>{null==n||n.report(e,a)}),t.useEffect(()=>()=>null==n?void 0:n.forget(e),[n,e]),e=>{a.current=e}}const cL=e=>{var t;return(null==(t=lz.find(t=>t.id===e))?void 0:t.name)??e};function dL(e){const n=t.useRef(new Map),[a,r]=t.useState({}),[i,o]=t.useState(!1),s=t.useMemo(()=>({report:(e,t)=>{var a,i;n.current.set(e,t);const o=Boolean(null==(a=t.current)?void 0:a.changed),s=Boolean(null==(i=t.current)?void 0:i.edited);r(t=>{var n,a;return(null==(n=t[e])?void 0:n.changed)===o&&(null==(a=t[e])?void 0:a.edited)===s?t:{...t,[e]:{changed:o,edited:s}}})},forget:e=>{n.current.delete(e),r(t=>{if(!(e in t))return t;const n={...t};return delete n[e],n})}}),[]),l=lz.map(e=>e.id).filter(t=>{const n=a[t];return Boolean(n&&(n.edited||n.changed&&e(t)))}),c=t.useCallback(async()=>{var e;o(!0);const t=[];try{for(const a of l){const r=null==(e=n.current.get(a))?void 0:e.current;r&&(await r.save(),t.push(a))}nf("Saved",t.map(cL).join(", ")||"Nothing to change.",3500)}catch(a){const e=l[t.length];nf(`Couldn't save ${e?cL(e):"the changes"}`,`${a instanceof Error?a.message:String(a)}${t.length?` ${t.map(cL).join(", ")} saved.`:""}`,7e3)}finally{t.length&&await async function(){if(!Jh())return;const e=new URL(window.location.href);e.searchParams.set("kitstarter-styles",String(Date.now()));const t=await fetch(e.toString(),{credentials:"same-origin",cache:"no-store"}).then(e=>e.text()),n=(new DOMParser).parseFromString(t,"text/html"),a=[];n.querySelectorAll('link[rel="stylesheet"][id], style[id]').forEach(e=>{if(/^kitstarter-builder/.test(e.id))return;const t=document.getElementById(e.id);if("STYLE"===e.tagName)return void(t?t.textContent=e.textContent:document.head.appendChild(document.importNode(e,!0)));const n=e,r=t;if(r&&r.href===n.href)return void(r.disabled=!1);const i=document.importNode(n,!0);a.push(new Promise(e=>{i.addEventListener("load",()=>{null==r||r.remove(),e()}),i.addEventListener("error",()=>e())})),r?r.after(i):document.head.appendChild(i)}),await Promise.all(a),document.querySelectorAll('style[id$="-live"]').forEach(e=>e.remove())}().catch(()=>{}),o(!1)}},[l.join()]);t.useEffect(()=>{if(!Jh()||0===l.length)return;const e=e=>{e.preventDefault(),e.returnValue=""};return window.addEventListener("beforeunload",e),()=>window.removeEventListener("beforeunload",e)},[l.length]);const d=i||l.length>0,u=React.createElement(React.Fragment,null,React.createElement(vw,{type:"button",$variant:"outline",disabled:i,onClick:()=>{var e,t;for(const a of l)null==(t=null==(e=n.current.get(a))?void 0:e.current)||t.discard()}},"Discard"),React.createElement(vw,{type:"button",$variant:"primary",disabled:i,onClick:c},i?"Saving…":"Save"));return{registry:s,changed:l,footer:d?React.createElement(rL,null,u):null,head:d?React.createElement("span",{className:"ds-head__actions"},u):null}}function uL({registry:e,children:t}){return React.createElement(sL.Provider,{value:e},t)}const pL=(e,t,n="",a,r)=>({part:e,label:t,keys:n,tab:null==a?void 0:a[0],tabName:null==a?void 0:a[1],fold:r}),mL=["heading","Headings"],hL=["text","Text"],fL=["space","Space"],gL=["sections","Sections"],vL=["gaps","Gaps"],bL=["grids","Grids"],yL=["radius","Radius"],kL=["borders","Borders"],wL=["width","Width"],xL=["header","Header"],EL=["boxed","Boxed"],_L=["fields","Fields"],RL=["labels","Labels"],SL=["choices","Choices"],CL=["form","Form"],$L=[pL("colors","Primary","--primary primary-hover primary-light primary-dark brand"),pL("colors","Secondary","--secondary brand"),pL("colors","Accent","--accent brand"),pL("colors","Base","--base grey gray neutral"),pL("colors","Neutral","--neutral grey gray"),pL("colors","Black & white","--black --white white-80 black-50 transparent"),pL("colors","Success","--success status green"),pL("colors","Warning","--warning status"),pL("colors","Info","--info status"),pL("colors","Danger","--danger status error red"),pL("colors","Even out lightness","oklch lightness"),pL("colors","Add a colour","tertiary custom new colour color"),pL("typography","Root font size","html rem 62.5% 100%",mL),pL("typography","Base size","--h4 --h1 --h2 --h3 heading size fluid",mL),pL("typography","Ratio","scale heading",mL),pL("typography","Line height","heading",mL),pL("typography","Letter spacing","heading tracking",mL),pL("typography","Weight","font-weight bold heading",mL),pL("typography","Colour","color heading",mL),pL("typography","Font","font-family heading",mL),pL("typography","Base size","--text-m --text-s --text-l text size body fluid",hL),pL("typography","Ratio","scale text",hL),pL("typography","Line height","text body",hL),pL("typography","Max width","paragraph measure ch",hL),pL("typography","Style headings & text","tag styles h1 h2 p",mL),pL("spacing","Base size","--space-m --space-xl --space-s --space-l --space-xs fluid",fL),pL("spacing","Ratio","scale space",fL),pL("spacing","Bridges","bridge --space-xl-to-m --space-l-to-s space-xxl-to-xl fluid between sizes",fL),pL("spacing","Multiplier","--section-space-m section space",gL),pL("spacing","Gutter","--gutter side padding",gL),pL("spacing","Top & bottom","section padding",gL),pL("spacing","Bridges","bridge --section-space-xl-to-m --section-space-l-to-s section space",gL),pL("spacing","Remove Elementor's 10px","--space-none padding 10px reset"),pL("spacing","Space sections","section padding"),pL("grid","Equal columns","--grid-1 --grid-2 --grid-3 --grid-4 --grid-6 --grid-12 columns",bL),pL("grid","Uneven","--grid-1-2 --grid-2-1 --grid-1-3 --grid-3-1 --grid-2-3 --grid-3-2 ratio columns",bL),pL("grid","Stack below","breakpoint tablet mobile uneven",bL),pL("grid","Auto","--grid-auto-2 --grid-auto-3 --grid-auto-4 --grid-auto-6 responsive columns",bL),pL("grid","Wrap","auto grid stack",bL),pL("grid","Flow","auto-fit auto-fill",bL),pL("grid","Container gap","--container-gap gap",vL),pL("grid","Content gap","--content-gap gap",vL),pL("grid","Grid gap","--grid-gap gap",vL),pL("radius","Base radius","--radius --radius-m border-radius corner",yL),pL("radius","Scale","--radius-xs --radius-s --radius-l --radius-xl --radius-xxl corner",yL),pL("radius","Images","round img border-radius corner size radius-m radius-l",yL),pL("radius","Videos","round video youtube border-radius corner size radius-m radius-l",yL),pL("radius","Width","border --border-width border width",kL),pL("radius","Style","border --border-style solid dashed dotted",kL),pL("radius","Dark border","border --border --border-dark --border-color-dark colour",kL),pL("radius","Light border","border --border-light --border-color-light colour",kL),pL("layout","Content width","--site-width --width-50 max-width container 1280",wL),pL("layout","Minimum width","phone fluid",wL),pL("layout","Box section content","boxed container",wL),pL("layout","Header height","--header-height",xL),pL("layout","Offset anchor links","scroll-margin anchor",xL),pL("layout","Offset page content","header overlap",xL),pL("layout","Box width","boxed layout",EL),pL("layout","Top margin","boxed layout",EL),pL("layout","Corner radius","boxed border-radius",EL),pL("layout","Shadow","boxed box-shadow",EL),pL("layout","Background","boxed page colour",EL),pL("buttons","Border radius","btn corner pill",void 0,"shape"),pL("buttons","Border width","btn",void 0,"shape"),pL("buttons","Font size","btn small medium large sm lg"),pL("buttons","Padding block","btn padding top bottom"),pL("buttons","Padding inline","btn padding left right"),pL("buttons","Min width","btn"),pL("buttons","Width","btn max-content"),pL("buttons","Full width on mobile","btn phone"),pL("buttons","Font weight","btn bold"),pL("buttons","Text transform","btn uppercase"),pL("buttons","Letter spacing","btn"),pL("buttons","Line height","btn"),pL("buttons","Light & dark versions","btn--primary-light btn--primary-dark light dark button version"),pL("buttons","Outline style","btn--outline outline text hover text border btn--outline"),pL("buttons","Ring","btn focus outline focus-visible"),pL("buttons","Colour","link a"),pL("buttons","Hover colour","link a"),pL("buttons","Underline links","link a text-decoration"),pL("buttons","Decoration thickness","link underline",void 0,"links"),pL("buttons","Underline offset","link",void 0,"links"),pL("classes","Width","width--50 max-width utility classes"),pL("classes","Section padding","section--m section--l utility classes"),pL("classes","Section bridges","section--l-to-m bridge utility classes"),pL("classes","Text size","text--l font-size utility classes"),pL("classes","Heading size","h1 h2 h3 heading class utility classes"),pL("classes","Text colour","text--primary color utility classes"),pL("classes","Background","bg--primary background colour utility classes"),pL("classes","Radius","radius--m border-radius utility classes"),pL("forms","Height","input field",_L),pL("forms","Padding","input side padding left right",_L),pL("forms","Text size","input font custom",_L),pL("forms","Corner radius","input border-radius",_L),pL("forms","Border","input",_L),pL("forms","Background","input fill filled",_L),pL("forms","Placeholder","input",_L),pL("forms","Focus","input focus colour",_L),pL("forms","Focus ring","input focus",_L),pL("forms","Invalid","input error",_L),pL("forms","Field look","file upload",_L),pL("forms","Button background","file upload choose file",_L),pL("forms","Button text","file upload choose file",_L),pL("forms","Hide labels","label",RL),pL("forms","Space below","label gap",RL),pL("forms","Checked colour","checkbox radio accent",SL),pL("forms","Tick colour","checkbox",SL),pL("forms","Size","checkbox radio",SL),pL("forms","Tick size","checkbox radio dot checked mark",SL),pL("forms","Box","form box card background border shadow",CL),pL("forms","Shadow","form box",CL),pL("forms","Border colour","form box",CL),pL("forms","Padding","form padding inside around",CL),pL("forms","Space between fields","gap",CL),pL("forms","Style","submit button colour light dark version white black",CL),pL("forms","Full width","submit button",CL),pL("forms","Line height","submit button line-height",CL),pL("forms","Align","message success error",CL)],NL=e=>{var t;return(null==(t=lz.find(t=>t.id===e))?void 0:t.name)??e};function TL(e){const t=e.toLowerCase().replace(/^--/,"").split(/\s+/).filter(Boolean);if(!t.length)return[];const n=$L.filter(e=>{const n=`${e.label} ${e.keys??""} ${NL(e.part)} ${e.tabName??""}`.toLowerCase();return t.every(e=>n.includes(e))}),a=lz.map(e=>e.id),r=e=>t.some(t=>NL(e.part).toLowerCase().includes(t))?0:1,i=e=>t.every(t=>e.label.toLowerCase().includes(t))?0:1;return n.map((e,t)=>({entry:e,i:t})).sort((e,t)=>r(e.entry)-r(t.entry)||a.indexOf(e.entry.part)-a.indexOf(t.entry.part)||i(e.entry)-i(t.entry)||e.i-t.i).map(({entry:e})=>e)}const ML="kitstarter:design-find";let zL=null;function LL(e,n){t.useEffect(()=>{(null==zL?void 0:zL.part)===e&&n(zL);const t=t=>{const a=t.detail;(null==a?void 0:a.part)===e&&n(a)};return window.addEventListener(ML,t),()=>window.removeEventListener(ML,t)},[e])}function AL(){zL=null}const OL=`linear-gradient(90deg, ${Array.from({length:13},(e,t)=>qN(.7,.15,30*t)).join(", ")})`,PL=(e,t,n)=>`linear-gradient(90deg, ${Array.from({length:9},(a,r)=>qN(e,r/8*n,t)).join(", ")})`;function jL(){const[e,n]=t.useState(()=>uT()),a=lL("colors"),r=t.useRef(e),[i,o]=t.useState(null);LL("colors",e=>{const t="Black & white"===e.label?tT:e.label.toLowerCase();([...XN,QN,ZN,...eT].some(e=>e.name===t)||t===tT)&&o(t)});const[s,l]=t.useState({}),[c,d]=t.useState({}),[u,p]=t.useState(null),[m,h]=t.useState(""),[f,g]=t.useState(0),v=e=>{n(t=>{const n={...t,...e(t)};return mT(n),n})},b=t.useMemo(()=>hT(e),[e.custom]),y=t.useMemo(()=>yT(e),[e]),k=t.useMemo(()=>kT(e),[e]),w=t.useMemo(()=>xb(y,k),[y,k,f]),x=t.useMemo(()=>yb(),[f]);if(!gb())return React.createElement(BL,null,React.createElement("p",{className:"kc-note"},"Variables need Elementor 4. Switch the site to Elementor 4 to generate a colour system."));const E=(e,t)=>v(n=>({colors:{...n.colors,[e]:t}})),R=(e,t,n)=>v(a=>{const r={...a.alpha[e]??{}};return n===t?delete r[t]:r[t]=n,{alpha:{...a.alpha,[e]:r}}}),S=(t,n,a)=>{const r=KN(e.colors[t]);r[n]=a,E(t,qN(r[0],r[1],r[2]))},C=(e,t,n)=>{const a=t.replace(/^#/,"").trim();d(t=>({...t,[e]:a}));const r=/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(a)?LN(a):null;r&&n(AN(r))},$=e=>d(t=>({...t,[e]:void 0})),N=async(t=!1)=>{try{const n=await Eb(y,k);await async function(){var e,t,n,a,r,i,o,s;const l=window.kitstarter;if(!(null==l?void 0:l.ajaxUrl))return;const c=qb(Ib()),d=new Set(((null==(o=null==(i=null==(r=null==(a=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorStylesRepository)?void 0:t.stylesRepository)?void 0:n.getProviderByKey)?void 0:a.call(n,"global-classes"))?void 0:r.actions)?void 0:i.all)?void 0:o.call(i))??[]).map(e=>e.label));if(!c.some(e=>d.has(e)))return void ib(Jb());const u=new FormData;u.append("action","kitstarter_save_button_classes"),u.append("_nonce",l.ajaxNonce??""),u.append("classes","{}"),u.append("remove",JSON.stringify(c));const p=await fetch(l.ajaxUrl,{method:"POST",body:u,credentials:"same-origin"}),m=await p.json().catch(()=>null);(null==m?void 0:m.success)&&await Yb((null==(s=m.data)?void 0:s.deleted)??[]),ib(Jb())}().catch(()=>{}),v(()=>({retired:[]})),r.current={...e,retired:[]},await mz("colors"),g(e=>e+1);const a=[n.created&&`${n.created} created`,n.updated&&`${n.updated} updated`,n.removed&&`${n.removed} removed`,n.unchanged&&`${n.unchanged} already set`].filter(Boolean);t||nf("Colours saved",a.join(" · ")||"Nothing to change.",3500)}catch(n){if(t)throw n;nf("Couldn't save the colours",n instanceof Error?n.message:String(n),6e3)}},T=React.createElement("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},React.createElement("path",{d:"m6 9 6 6 6-6"})),M=(e,t)=>e?React.createElement(Dw,{onClick:t}):null,z=(e,t,n,a)=>React.createElement("div",{className:"kc-row"},React.createElement("span",{className:"kc-label"},e,n&&React.createElement(Fw,{text:n}),a),t),L=e=>z(e.label,React.createElement("span",{className:"kc-slider"},React.createElement("input",{type:"range",min:e.min,max:e.max,step:e.step,value:e.value,disabled:e.disabled,style:{"--track":e.track},onChange:t=>e.onChange(Number(t.target.value)),"aria-label":e.label}),React.createElement("span",{className:"kc-readout"},e.readout)),e.hint,e.reset),A=(e,t,n,a,r,s=!1)=>React.createElement("div",{className:"kc-head"},React.createElement("button",{type:"button",className:"kc-head__open",disabled:!r,onClick:()=>o(i===e?null:e),"aria-expanded":i===e,"aria-label":`${i===e?"Close":"Open"} ${t}`},React.createElement("span",{className:"kc-swatch",style:{background:n}}),React.createElement("span",{className:"kc-head__name"},t),r?React.createElement(React.Fragment,null,React.createElement("span",{className:"kc-strip"+(s?" kc-strip--alpha":""),"aria-hidden":!0},a.map((e,t)=>React.createElement("i",{key:t,style:{background:e}}))),React.createElement("span",{className:"kc-head__chev","aria-hidden":!0},T)):React.createElement("span",{className:"kc-head__off"},"Not created")),React.createElement(_w,{checked:r,label:`Create ${t}`,onChange:t=>((e,t)=>{t||i!==e||o(null),v(e===tT?()=>({blackWhite:t}):n=>({included:{...n.included,[e]:t}}))})(e,t)})),O=e=>React.createElement("div",{key:e.key,className:"kc-token"+(e.isBase?" is-base":"")},React.createElement("span",{className:"kc-token__sw"+(e.alpha?" kc-token__sw--alpha":""),"aria-hidden":!0},React.createElement("i",{style:{background:e.swatch}})),React.createElement("span",{className:"kc-token__name"},React.createElement("span",{className:"kc-token__label"},"--",e.name),e.tag&&React.createElement("span",{className:"kc-tag"},e.tag),M(e.edited,e.onReset)),e.readOnly?React.createElement("span",{className:"kc-token__value"},e.value):React.createElement("input",{className:"kc-input kc-input--hex",value:c[e.key]??e.value,spellCheck:!1,onChange:t=>e.onType(t.target.value),onBlur:()=>$(e.key),onKeyDown:e=>"Enter"===e.key&&e.target.blur(),"aria-label":`--${e.name} value`})),P=(t,n)=>UN.map(a=>{const r=((t,n)=>bT(e,t,n))(t,a),i=`alpha:${t}:${a}`;return O({key:i,name:sT(t,a),swatch:YN(n,r),alpha:!0,value:`${r}%`,edited:r!==a,onType:e=>{d(t=>({...t,[i]:e}));const n=Number(e.replace("%","").trim());""!==e.trim()&&Number.isFinite(n)&&n>=0&&n<=100&&R(t,a,Math.round(n))},onReset:()=>R(t,a,a)})}),j=t=>{const{name:n,label:a}=t,r=(t=>fT(e,t))(n),d=(t=>gT(e,t))(n),u=(t=>vT(e,t))(n),p=aT.filter(e=>7!==e).map(e=>u[e]);if(!(r&&i===n))return React.createElement("section",{className:"kc-card"+(r?"":" is-off"),key:n},A(n,a,d,p,r));const[m,h,f]=KN(e.colors[n]),g=(t=>e.evenLightness&&t!==QN.name&&t!==ZN.name)(n),b=g?e.lightness:m,y=e.overrides[n]??{},k=Boolean(e.alphaOn[n]),w=s[n]??"shades",R=Math.max(.005,function(e,t){const n=t*Math.PI/180;let a=0,r=.4;for(let i=0;i<24;i++){const t=(a+r)/2;BN(FN([e,t,n]))?a=t:r=t}return a}(b,f));return React.createElement("section",{className:"kc-card is-open",key:n},A(n,a,d,p,r),React.createElement("div",{className:"kc-card__body"},z("Colour",React.createElement("span",{className:"kc-colour"},React.createElement("label",{className:"kc-swatch kc-swatch--pick",style:{background:d}},React.createElement("input",{type:"color",value:e.colors[n],onChange:e=>E(n,e.target.value),"aria-label":`Pick ${a}`})),React.createElement("input",{className:"kc-input kc-input--hex",value:c[`base:${n}`]??e.colors[n].replace("#","").toUpperCase(),spellCheck:!1,maxLength:7,onChange:e=>C(`base:${n}`,e.target.value,e=>E(n,e)),onBlur:()=>$(`base:${n}`),onKeyDown:e=>"Enter"===e.key&&e.target.blur(),"aria-label":`${a} hex`})),void 0,!t.custom&&M(e.colors[n].toLowerCase()!==t.fallback.toLowerCase(),()=>E(n,t.fallback))),L({label:"Hue",hint:"Where it sits on the colour wheel, 0 – 359°",value:Math.round(f),min:0,max:359,step:1,readout:`${Math.round(f)}°`,track:OL,onChange:e=>S(n,2,e)}),L({label:"Lightness",hint:g?"Set by Even out lightness, at the bottom":"How light it looks, from black to white",value:Number(b.toFixed(2)),min:0,max:1,step:.01,readout:b.toFixed(2),track:(N=h,T=f,`linear-gradient(90deg, ${Array.from({length:11},(e,t)=>qN(t/10,N,T)).join(", ")})`),disabled:g,onChange:e=>S(n,0,e)}),L({label:"Chroma",hint:"How colourful it is, from grey to the most vivid this hue and lightness can be",value:Math.min(h,R),min:0,max:R,step:.001,readout:h.toFixed(3),track:PL(b,f,R),onChange:e=>S(n,1,e)}),z("Transparencies",React.createElement(_w,{checked:k,label:`${a} transparencies`,onChange:e=>v(t=>({alphaOn:{...t.alphaOn,[n]:e}}))}),`Adds --${n}-10 … --${n}-90`),React.createElement("div",{className:"kc-tabs"},React.createElement(Uw,{full:!0,ariaLabel:`${a} variables`,value:w,options:[{value:"shades",label:"Shades"},{value:"alpha",label:"Transparencies"}],onChange:e=>l(t=>({...t,[n]:e}))})),React.createElement("div",{className:"kc-list"},"shades"===w?aT.map(e=>O({key:`shade:${n}:${e}`,name:oT(n,e),swatch:u[e],value:u[e].replace("#","").toUpperCase(),edited:3!==e&&void 0!==y[e],isBase:3===e,readOnly:3===e,tag:7===e?"hover":void 0,onType:t=>C(`shade:${n}:${e}`,t,t=>((e,t,n)=>{if(3===t)return E(e,n);v(a=>({overrides:{...a.overrides,[e]:{...a.overrides[e]??{},[t]:n}}}))})(n,e,t)),onReset:()=>((e,t)=>v(n=>{const a={...n.overrides[e]??{}};return delete a[t],{overrides:{...n.overrides,[e]:a}}}))(n,e)})):k?P(n,d):React.createElement("p",{className:"kc-empty"},"Turn on Transparencies to create these.")),t.custom&&React.createElement("div",{className:"kc-card__foot"},React.createElement("button",{type:"button",className:"kc-remove",onClick:()=>(e=>{v(t=>({custom:t.custom.filter(t=>t.name!==e),retired:x.has(e)?[...new Set([...t.retired,e])]:t.retired})),o(null)})(n)},"Remove ",a))));var N,T};return a({changed:w.created+w.updated+w.removed>0,edited:JSON.stringify(e)!==JSON.stringify(r.current),save:()=>N(!0),discard:()=>(n(r.current),void mT(r.current))}),React.createElement(BL,null,React.createElement("h6",{className:"kc-group"},"Brand"),b.map(j),null===u?React.createElement("button",{type:"button",className:"kc-add",onClick:()=>p("")},React.createElement("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.25",strokeLinecap:"round","aria-hidden":!0},React.createElement("path",{d:"M12 5v14M5 12h14"})),"Add a colour"):React.createElement("form",{className:"kc-section kc-addform",onSubmit:t=>{t.preventDefault(),(()=>{const t=(u??"").trim().toLowerCase();/^[a-z][a-z0-9-]{1,29}$/.test(t)?nT.has(t)||e.custom.some(e=>e.name===t)?h(`--${t} is already in your colours.`):(v(e=>({custom:[...e.custom,{name:t,label:iT(t)}],colors:{...e.colors,[t]:cT(x,t)??HN(Object.values(e.colors),e.colors.primary)},included:{...e.included,[t]:!0},retired:e.retired.filter(e=>e!==t)})),p(null),h(""),o(t)):h("Use letters, numbers and dashes, starting with a letter: tertiary, brand-2.")})()}},React.createElement("div",{className:"kc-addform__row"},React.createElement("span",{className:"kc-addform__prefix"},"--"),React.createElement("input",{autoFocus:!0,className:"kc-input kc-addform__name",value:u,placeholder:"tertiary",spellCheck:!1,onChange:e=>{p(e.target.value),h("")},"aria-label":"New colour name"}),React.createElement(vw,{type:"submit",$variant:"primary"},"Add"),React.createElement(vw,{type:"button",onClick:()=>{p(null),h("")}},"Cancel")),m&&React.createElement("p",{className:"kc-error"},m)),React.createElement("h6",{className:"kc-group"},"Neutral"),j(QN),j(ZN),(()=>{const t=e.blackWhite,n=["#000000",...[20,40,60,80].map(e=>`rgba(0, 0, 0, ${e/100})`),"#ffffff"],a=Boolean(e.alphaOn[tT]),r=t&&i===tT,o=s[tT]??"shades";return React.createElement("section",{className:`kc-card${t?"":" is-off"}${r?" is-open":""}`,key:tT},A(tT,"Black & white","linear-gradient(135deg, #000 50%, #fff 50%)",n,t,!0),r&&React.createElement("div",{className:"kc-card__body"},z("Transparencies",React.createElement(_w,{checked:a,label:"Black and white transparencies",onChange:e=>v(t=>({alphaOn:{...t.alphaOn,[tT]:e}}))}),"Adds --black-10 … --black-90 and --white-10 … --white-90"),a&&React.createElement(React.Fragment,null,React.createElement("div",{className:"kc-tabs"},React.createElement(Uw,{full:!0,ariaLabel:"Black and white transparencies",value:"alpha"===o?"white":"black",options:[{value:"black",label:"Black"},{value:"white",label:"White"}],onChange:e=>l(t=>({...t,[tT]:"white"===e?"alpha":"shades"}))})),React.createElement("div",{className:"kc-list"},"alpha"===o?P("white","#ffffff"):P("black","#000000")))))})(),React.createElement("h6",{className:"kc-group"},"Status"),eT.map(j),React.createElement("section",{className:"kc-section kc-section--options"},z("Even out lightness",React.createElement(_w,{checked:e.evenLightness,label:"Even out lightness",onChange:e=>v(()=>({evenLightness:e}))}),"Gives brand and status colours one shared lightness, so none looks heavier than the others. Base and Neutral are left alone.",M(e.evenLightness,()=>v(()=>({evenLightness:!1})))),e.evenLightness&&L({label:"Lightness",hint:"0.65 suits most palettes; lower is darker",value:e.lightness,min:.3,max:.9,step:.01,readout:e.lightness.toFixed(2),track:"linear-gradient(90deg, #000, #fff)",onChange:e=>v(()=>({lightness:e})),reset:M(.65!==e.lightness,()=>v(()=>({lightness:.65})))})),w.clashes.length>0&&React.createElement("p",{className:"kc-note kc-note--warn"},"Skipped ",w.clashes.map(e=>`--${e}`).join(", "),": a variable of another kind already has that name."))}const FL='ui-monospace, "SF Mono", Menlo, monospace',BL=qh.div`
  display: flex;
  flex-direction: column;
  /* .builder-tool-body */
  gap: var(--ks-space-sm);
  flex: 1 0 auto;
  padding: var(--ks-space-md);

  & .kc-note {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .kc-note--warn {
    color: var(--ks-warning);
  }

  /* .builder-section */
  & .kc-section,
  & .kc-card {
    ${nL}
  }

  & .kc-section__label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    margin: 0 0 var(--ks-space-sm);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kc-section__title {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .kc-group {
    margin: var(--ks-space-sm) 2px 0;
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-text-muted);
  }

  /* The first heading sits at the top of the section: no space above it */
  & .kc-group:first-child {
    margin-top: 0;
  }

  /* .builder-control-row */
  & .kc-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kc-section__label + .kc-row,
  & .kc-section--options > .kc-row:first-child {
    padding-top: 0;
  }

  & .kc-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  & .kc-label {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    min-width: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }

  & .kc-input {
    ${aL}
    width: 96px;
    text-align: left;
  }

  & .kc-input:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .kc-input:focus {
    border-color: var(--ks-primary);
  }

  & .kc-input--hex {
    width: 80px;
    font-family: ${FL};
    font-size: 11px;
    text-align: center;
    text-transform: uppercase;
  }

  /* .builder-control-select */
  & .kc-select {
    width: 140px;
    padding: 4px 24px 4px 8px;
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 6px center;
    background-size: 12px;
  }

  /* A colour's head: the same size open or closed */
  & .kc-head {
    display: flex;
    align-items: center;
    gap: var(--ks-space-md);
    min-height: 26px;
  }

  & .kc-head__open {
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--ks-space-md);
    min-width: 0;
    padding: 0;
    font: inherit;
    text-align: left;
    color: inherit;
    background: none;
    border: none;
    cursor: pointer;
  }

  & .kc-head__open:disabled {
    cursor: default;
  }

  & .kc-swatch {
    flex: none;
    width: 22px;
    height: 22px;
    border-radius: 5px;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  }

  & .kc-head__name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-strong);
    color: var(--ks-neutral-light);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .kc-head__off {
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-muted);
  }

  & .kc-head__chev {
    display: flex;
    width: 12px;
    color: var(--ks-text-muted);
    transition: transform 0.2s ease;
  }

  & .kc-card.is-open .kc-head__chev {
    transform: rotate(180deg);
  }

  & .kc-card.is-off .kc-swatch {
    opacity: 0.35;
  }

  & .kc-card.is-off .kc-head__name {
    color: var(--ks-text-muted);
  }

  & .kc-strip {
    display: flex;
    flex: none;
    width: 70px;
    height: 8px;
    overflow: hidden;
    border-radius: 3px;
  }

  & .kc-strip i {
    flex: 1;
  }

  & .kc-strip--alpha {
    background-image: linear-gradient(45deg, var(--ks-base-ultra-light) 25%, transparent 25%, transparent 75%, var(--ks-base-ultra-light) 75%),
      linear-gradient(45deg, var(--ks-base-ultra-light) 25%, transparent 25%, transparent 75%, var(--ks-base-ultra-light) 75%);
    background-color: var(--ks-base-semi-light);
    background-position: 0 0, 4px 4px;
    background-size: 8px 8px;
  }

  & .kc-card__body {
    margin-top: var(--ks-space-md);
    padding-top: 2px;
    border-top: 1px solid var(--ks-input-item-border-color);
  }

  & .kc-colour {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-sm);
  }

  & .kc-swatch--pick {
    position: relative;
    overflow: hidden;
    cursor: pointer;
  }

  & .kc-swatch--pick input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }

  /* Sliders: the track shows what moving along it gives */
  & .kc-slider {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-sm);
  }

  & .kc-slider input {
    width: 130px;
    height: 8px;
    margin: 0;
    appearance: none;
    background: var(--track);
    border-radius: 99px;
    outline: none;
    cursor: pointer;
  }

  & .kc-slider input:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  & .kc-slider input::-webkit-slider-thumb {
    width: 14px;
    height: 14px;
    appearance: none;
    background: var(--ks-neutral-ultra-light);
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--ks-base-dark), 0 1px 3px rgba(0, 0, 0, 0.5);
  }

  & .kc-slider input::-moz-range-thumb {
    width: 14px;
    height: 14px;
    background: var(--ks-neutral-ultra-light);
    border: none;
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--ks-base-dark);
  }

  & .kc-slider input:focus-visible::-webkit-slider-thumb {
    box-shadow: 0 0 0 2px var(--ks-primary);
  }

  & .kc-readout {
    width: 36px;
    font-family: ${FL};
    font-size: 10.5px;
    text-align: right;
    color: var(--ks-text-muted);
    font-variant-numeric: tabular-nums;
  }

  & .kc-tabs {
    margin-top: var(--ks-space-md);
  }

  /* The list of variables a colour creates */
  & .kc-list {
    margin-top: var(--ks-space-md);
    padding: 2px var(--ks-space-md);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .kc-token {
    display: grid;
    grid-template-columns: 18px 1fr auto;
    align-items: center;
    gap: var(--ks-space-md);
    min-height: 32px;
    padding: var(--ks-space-xs) 0;
    border-bottom: 1px solid var(--ks-base-light);
  }

  & .kc-token:last-child {
    border-bottom: none;
  }

  & .kc-token__sw {
    position: relative;
    width: 18px;
    height: 18px;
    overflow: hidden;
    border-radius: 4px;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  }

  & .kc-token__sw i {
    position: absolute;
    inset: 0;
  }

  & .kc-token__sw--alpha {
    background-image: linear-gradient(45deg, var(--ks-base-ultra-light) 25%, transparent 25%, transparent 75%, var(--ks-base-ultra-light) 75%),
      linear-gradient(45deg, var(--ks-base-ultra-light) 25%, transparent 25%, transparent 75%, var(--ks-base-ultra-light) 75%);
    background-color: var(--ks-base-semi-light);
    background-position: 0 0, 4px 4px;
    background-size: 8px 8px;
  }

  & .kc-token__name {
    display: flex;
    align-items: center;
    gap: var(--ks-space-xs);
    min-width: 0;
    overflow: hidden;
    font-family: ${FL};
    font-size: 10.5px;
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }

  & .kc-token__label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  & .kc-token__name > :not(.kc-token__label) {
    flex: none;
  }

  & .kc-token.is-base .kc-token__name {
    color: var(--ks-primary);
  }

  & .kc-token__value {
    width: 80px;
    font-family: ${FL};
    font-size: 11px;
    text-align: center;
    color: var(--ks-text-muted);
  }

  & .kc-token .kc-input--hex {
    width: 76px;
    padding: 3px 5px;
    background: var(--ks-base-light);
  }

  & .kc-tag {
    padding: 0 4px;
    font-family: var(--ks-font);
    font-size: 9px;
    color: var(--ks-text-muted);
    border: 1px solid var(--ks-input-border-color);
    border-radius: 3px;
  }

  & .kc-empty {
    margin: 0;
    padding: var(--ks-space-md) 0;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .kc-card__foot {
    display: flex;
    justify-content: flex-end;
    padding-top: var(--ks-space-md);
  }

  & .kc-remove {
    padding: 0;
    font: inherit;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
    background: none;
    border: none;
    cursor: pointer;
  }

  & .kc-remove:hover {
    color: var(--ks-danger);
  }

  /* .builder-add-row */
  & .kc-add {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--ks-space-sm);
    width: 100%;
    min-height: 34px;
    padding: var(--ks-space-sm);
    font: inherit;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    background: transparent;
    border: 1px dashed var(--ks-base-ultra-light);
    border-radius: var(--ks-radius-md);
    cursor: pointer;
    transition: border-color 0.2s ease;
  }

  & .kc-add:hover {
    border-color: var(--ks-neutral-light);
  }

  & .kc-addform__row {
    display: flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .kc-addform__prefix {
    font-family: ${FL};
    font-size: 11px;
    color: var(--ks-text-muted);
  }

  & .kc-addform__name {
    flex: 1;
    width: auto;
    min-width: 0;
    font-family: ${FL};
    font-size: 11px;
  }

  & .kc-error {
    margin: var(--ks-space-sm) 0 0;
    font-size: var(--ks-font-size-s);
    color: var(--ks-warning);
  }

  /* .builder-tool-actions, edge to edge across the body's padding */






  @media (prefers-reduced-motion: reduce) {
    & .kc-head__chev {
      transition: none;
    }
  }
`,DL=Ob,IL=e=>e.replace(/^./,e=>e.toUpperCase()),VL=Ib,WL=["xs","s","m","l","xl","xxl"],UL=e=>{var t,n;return Math.round(VT(IT(null==(n=null==(t=window.kitstarter)?void 0:t.typography)?void 0:n.settings),"text",e).desk)},GL=e=>{var t;if(!e)return;const n=null==(t=e.match(/^var\(--text-(xxl|xl|l|m|s|xs)\)$/))?void 0:t[1];return n?`${UL(n)}px`:e};function HL(){var e,n,a,r,i;const[o,s]=t.useState(VL),l=lL("buttons"),c=oL(o,VL),[d,u]=t.useState({}),[p,m]=t.useState("primary"),[h,f]=t.useState({}),[g,v]=t.useState("main"),[b,y]=t.useState("normal");LL("buttons",e=>{e.fold&&u(t=>({...t,[e.fold]:!0})),"Ring"===e.label&&y("focus")});const[k,w]=t.useState("md"),[x,E]=t.useState(0),R=t.useMemo(()=>{const e={white:"#ffffff",black:"#000000",transparent:"transparent"};for(const[t,n]of yb())"global-color-variable"===n.type&&n.value.trim()&&(e[t]=n.value.trim());return e},[x]),S=e=>R[e]??"#888888",C=t.useMemo(()=>Ab(),[x]),$=t.useMemo(()=>Object.entries(R).filter(([e])=>"transparent"!==e).map(([e,t])=>({name:e,value:t})),[R]),N=e=>s(t=>{const n=e(t);try{localStorage.setItem(DL,JSON.stringify(n))}catch{}return n}),T=e=>N(t=>({...t,base:{...t.base,...e}})),M=jb(),z=(e,t,n)=>String(e)!==String(t)?React.createElement(Dw,{onClick:n}):null,L=e=>N(t=>({...t,link:{...t.link,...e}})),A=(e,t=o)=>"md"===e?{fontSize:t.base.fontSize}:t.sizes[e],O=(e,t)=>"md"===e?T(t):N(n=>({...n,sizes:{...n.sizes,[e]:{...n.sizes[e],...t}}})),P=C.includes(p)?p:"primary",j=(e,t=!1,n)=>{const a={...o.base,...A(k)},r=n??o.variants[e],i=S(r.normal.bg);return{padding:`${a.paddingBlock} ${a.paddingInline}`,minWidth:a.minWidth,width:a.width,borderRadius:a.radius,fontSize:GL(a.fontSize),fontWeight:Number(a.fontWeight)||void 0,lineHeight:a.lineHeight,letterSpacing:a.letterSpacing,textTransform:a.textTransform,borderWidth:a.borderWidth,borderStyle:"solid",borderColor:S(r.normal.border),background:t?"transparent":i,color:S(t?r.outline.fg:r.normal.fg),...t?{borderColor:S(r.outline.border)}:{},"--h-bg":S(t?r.outline.border:r.hover.bg),"--h-fg":S(t?r.outline.hoverFg:r.hover.fg),"--h-bd":S(t?r.outline.border:r.hover.border),..."focus"===b&&e===P?{outline:`2px solid ${S(r.focus??`${e}-light`)}`,outlineOffset:"2px"}:{}}},F={color:S(o.link.color),fontWeight:"inherit"===o.link.weight?void 0:Number(o.link.weight),textDecorationLine:o.link.underline?"underline":"none",textDecorationThickness:o.link.thickness,textUnderlineOffset:o.link.offset,"--l-h":S(o.link.hover)},B=(e,t,n)=>React.createElement("div",{className:"kb-row"},React.createElement("span",{className:"kb-label"},e,n&&React.createElement(Fw,{text:n}),z(o.base[t],M.base[t],()=>T({[t]:M.base[t]}))),React.createElement("input",{className:"kb-input",defaultValue:String(o.base[t]),key:`${t}:${o.base[t]}`,spellCheck:!1,onBlur:e=>T({[t]:e.target.value.trim()}),onKeyDown:e=>"Enter"===e.key&&e.target.blur(),"aria-label":e})),D=(e,t,n,a,r)=>React.createElement("div",{className:"kb-row"},React.createElement("span",{className:"kb-label"},e,void 0!==r&&z(t,r,()=>a(r))),React.createElement(Yw,{value:t,options:n.map(e=>({value:e})),onChange:a,label:e})),I=(e,t,n,a)=>React.createElement("div",{className:"kb-row"},React.createElement("span",{className:"kb-label"},e,void 0!==a&&z(t,a,()=>n(a))),React.createElement(ix,{value:t,options:$,extra:[{value:"transparent",label:"transparent",swatch:null}],onChange:n,label:e})),V=(e,t,n,a,r)=>React.createElement("div",{className:"kb-row"},React.createElement("span",{className:"kb-label"},e,a&&React.createElement(Fw,{text:a}),void 0!==r&&z(t,r,()=>n(r))),React.createElement(_w,{checked:t,label:e,onChange:n})),W=(e,t)=>React.createElement(React.Fragment,null,React.createElement("button",{type:"button",className:"kb-fine","aria-expanded":Boolean(d[e]),onClick:()=>u(t=>({...t,[e]:!t[e]}))},React.createElement("span",{className:"kb-label"},"Fine-tune"),React.createElement("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},React.createElement("path",{d:"m6 9 6 6 6-6"}))),React.createElement("div",{className:"kb-sub","data-open":Boolean(d[e])},React.createElement("div",{className:"kb-sub__inner"},t))),U="primary"===P||!1!==(null==(e=o.variants[P])?void 0:e.on),G=Tb(P)&&Boolean(null==(a=null==(n=o.variants[P])?void 0:n.versions)?void 0:a.on),H=G&&"main"!==g?g:"main",K="main"===H?o.variants[P]:o.variants[P].versions[H],q="main"===H?M.variants[P]:null==(i=null==(r=M.variants[P])?void 0:r.versions)?void 0:i[H],J=e=>N(t=>{const n=t.variants[P];return"main"===H?{...t,variants:{...t.variants,[P]:{...n,...e}}}:{...t,variants:{...t.variants,[P]:{...n,versions:{...n.versions,[H]:{...n.versions[H],...e}}}}}}),Y=async e=>{var t,n,a,r,i,o,s,l,c;const d=`btn--${e}`,u=null==(l=((null==(s=null==(o=null==(i=null==(r=null==(a=null==(n=null==(t=window.elementorV2)?void 0:t.editorStylesRepository)?void 0:n.stylesRepository)?void 0:a.getProviderByKey)?void 0:r.call(a,"global-classes"))?void 0:i.actions)?void 0:o.all)?void 0:s.call(o))??[]).find(e=>e.label===d))?void 0:l.id,p=u?(await Tf()).get(u)??0:0,m=(null==(c=Yh())?void 0:c.querySelectorAll(`.${d}`).length)??0;f(t=>({...t,[e]:p+m}))},X="outline"!==b||o.outline?b:"normal";return l({changed:c.changed,edited:c.edited,save:()=>(async(e=!1)=>{try{await Wb(o),ry()&&await sy(o.link),await mz("buttons"),c.markSaved(o),E(e=>e+1),e||nf("Buttons saved",`Every button uses the new look${ry()?", and links are styled":""}.`,3500)}catch(t){if(e)throw t;nf("Couldn't save the buttons",t instanceof Error?t.message:String(t),6e3)}})(!0),discard:()=>N(()=>c.restore())}),React.createElement(KL,null,React.createElement("div",{className:"kb-preview"},React.createElement("div",{className:"kb-preview__canvas"},React.createElement("div",{className:"kb-preview__row"},React.createElement("span",{className:"kb-btn",style:j(P,!1,K)},"main"===H?IL(P):`${IL(P)} ${H}`),o.outline&&React.createElement("span",{className:"kb-btn",style:j(P,!0,K)},"Outline")),React.createElement("p",{className:"kb-preview__line"},"Read the"," ",React.createElement("span",{className:"kb-link",style:F},"pricing page"),"."))),((e,t,n)=>{const a=function(e,t){for(const[n,a]of Object.entries(Mb[t]))if(Object.entries(a.v).every(([t,n])=>String(e[t])===String(n)))return n;return"custom"}(o.base,e);return React.createElement("section",{className:"kb-section"},React.createElement("h6",{className:"kb-section__label"},t,"custom"===a&&React.createElement("span",{className:"kb-custom"},"Custom")),React.createElement(Uw,{full:!0,ariaLabel:t,value:"custom"===a?"":a,options:Object.entries(Mb[e]).map(([e,t])=>({value:e,label:t.label})),onChange:t=>T({...Mb[e][t].v})}),"custom"===a&&React.createElement("p",{className:"kb-hint"},"Your own values. Pick a preset to go back to it."),W(e,n))})("shape","Shape",React.createElement(React.Fragment,null,B("Border radius","radius","px, or a variable like var(--radius-m)"),B("Border width","borderWidth"))),React.createElement("section",{className:"kb-section"},React.createElement("h6",{className:"kb-section__label"},React.createElement("span",{className:"kb-section__title"},"Size ",React.createElement(Fw,{text:"Each size is a text size. Medium is every button (btn); Small and Large are btn--sm and btn--lg. Pick one to set its text size; the preview shows it."}))),React.createElement(Uw,{full:!0,ariaLabel:"Button size",value:k,options:[{value:"sm",label:"Small"},{value:"md",label:"Medium"},{value:"lg",label:"Large"}],onChange:e=>w(e)}),(()=>{const e=A(k),t=A(k,M);return React.createElement("div",{className:"kb-size"},React.createElement("div",{className:"kb-row"},React.createElement("span",{className:"kb-label"},"Font size",React.createElement(Fw,{text:"One of your text sizes from Typography, so buttons follow the type scale on every screen"}),z(e.fontSize,t.fontSize,()=>O(k,{fontSize:t.fontSize}))),React.createElement(Yw,{value:e.fontSize,options:WL.map(e=>({value:`var(--text-${e})`,label:`text-${e} · ${UL(e)}px`})),onChange:e=>O(k,{fontSize:e}),label:"Font size",missingLabel:e=>`${e} (custom)`})))})()),React.createElement("section",{className:"kb-section"},React.createElement("h6",{className:"kb-section__label"},React.createElement("span",{className:"kb-section__title"},"Spacing & dimensions ",React.createElement(Fw,{text:"For every size. In em, padding grows and shrinks with each size's text."}))),B("Padding block","paddingBlock","Top and bottom"),B("Padding inline","paddingInline","Left and right"),B("Min width","minWidth"),B("Width","width","max-content fits the text; auto or 100% fill the space"),V("Full width on mobile",o.base.mobileFull,e=>T({mobileFull:e}),"Below 480px wide",M.base.mobileFull)),React.createElement("section",{className:"kb-section"},React.createElement("h6",{className:"kb-section__label"},"Text"),D("Font weight",o.base.fontWeight,["300","400","500","600","700","800"],e=>T({fontWeight:e}),M.base.fontWeight),D("Text transform",o.base.textTransform,["none","uppercase","capitalize"],e=>T({textTransform:e}),M.base.textTransform),B("Letter spacing","letterSpacing"),B("Line height","lineHeight"),B("Font","fontFamily","inherit, or a font variable")),React.createElement("section",{className:"kb-section"},React.createElement("h6",{className:"kb-section__label"},React.createElement("span",{className:"kb-section__title"},"Colours ",React.createElement(Fw,{text:"Tap a colour to see its button and edit it below."}))),(Q=e=>e===P,Z=e=>m(e),ee="Show",React.createElement("div",{className:"kb-dots"},C.map(e=>{var t;return React.createElement("button",{type:"button",key:e,className:"kb-dot"+("primary"!==e&&!1===(null==(t=o.variants[e])?void 0:t.on)?" is-off":""),"aria-pressed":Q(e),"aria-label":`${ee} ${e}`,title:IL(e),style:{background:S(Lb[e]??e)},onClick:()=>Z(e)})}))),React.createElement("div",{className:"kb-row"},React.createElement("span",{className:"kb-label"},"Make this button",React.createElement(Fw,{text:"Switch off to make no class for this colour. Saving takes its class out of Elementor; buttons that use it fall back to the primary look."})),React.createElement("span",{className:"kb-make"},React.createElement("code",null,"primary"===P?"btn":`btn--${P}`),"primary"===P?React.createElement("span",{className:"kb-always"},"always"):React.createElement(_w,{checked:U,label:`Make the ${IL(P)} button`,onChange:e=>{return t=P,n=e,N(e=>({...e,variants:{...e.variants,[t]:{...e.variants[t],on:n}}})),void(n||Y(t));var t,n}}))),!U&&React.createElement("p",{className:"kb-hint"},"Not made — switch it on to edit this button."),!U&&(h[P]??0)>0&&React.createElement("p",{className:"kb-warn"},h[P]," ",1===h[P]?"place uses":"places use"," btn--",P,": after Save ",1===h[P]?"it falls":"they fall"," back to the primary look."),U&&Tb(P)&&React.createElement(React.Fragment,null,V("Light & dark versions",G,e=>{return t=P,n=e,N(e=>({...e,variants:{...e.variants,[t]:{...e.variants[t],versions:{...e.variants[t].versions,on:n}}}})),void(n||v("main"));var t,n},"A light and a dark button from this colour's own shades: an ultra-light one with the colour as text, and a dark one with ultra-light text"),G&&React.createElement("div",{className:"kb-versions"},React.createElement(Uw,{full:!0,ariaLabel:"Version",value:g,options:[{value:"main",label:"Main"},{value:"light",label:"Light"},{value:"dark",label:"Dark"}],onChange:e=>v(e)}))),U&&V("Outline style",o.outline,e=>N(t=>({...t,outline:e})),"Lets a button switch to its outline version",M.outline),U?React.createElement(React.Fragment,null,React.createElement("div",{className:"kb-states"},React.createElement(Uw,{full:!0,ariaLabel:"State",value:X,options:[{value:"normal",label:"Normal"},{value:"hover",label:"Hover"},{value:"focus",label:"Focus"},...o.outline?[{value:"outline",label:"Outline"}]:[]],onChange:e=>y(e)})),"outline"===X?React.createElement(React.Fragment,null,I("Text",K.outline.fg,e=>J({outline:{...K.outline,fg:e}}),null==q?void 0:q.outline.fg),I("Hover text",K.outline.hoverFg,e=>J({outline:{...K.outline,hoverFg:e}}),null==q?void 0:q.outline.hoverFg),I("Border",K.outline.border,e=>J({outline:{...K.outline,border:e}}),null==q?void 0:q.outline.border)):"focus"===X?I("Ring",K.focus??`${P}-light`,e=>J({focus:e}),null==q?void 0:q.focus):React.createElement(React.Fragment,null,I("Background",K[X].bg,e=>J({[X]:{...K[X],bg:e}}),null==q?void 0:q[X].bg),I("Text",K[X].fg,e=>J({[X]:{...K[X],fg:e}}),null==q?void 0:q[X].fg),I("Border",K[X].border,e=>J({[X]:{...K[X],border:e}}),null==q?void 0:q[X].border))):null),React.createElement("section",{className:"kb-section"+(o.link.on?"":" is-off")},React.createElement("h6",{className:"kb-section__label"},"Links",React.createElement(_w,{checked:o.link.on,label:"Style links",onChange:e=>N(t=>({...t,link:{...t.link,on:e}}))})),o.link.on&&React.createElement(React.Fragment,null,I("Colour",o.link.color,e=>N(t=>{const n=t.link.hover===`${t.link.color}-dark`||t.link.hover===t.link.color?R[`${e}-dark`]?`${e}-dark`:e:t.link.hover;return{...t,link:{...t.link,color:e,hover:n}}}),M.link.color),I("Hover colour",o.link.hover,e=>L({hover:e}),`${o.link.color}-dark`),V("Underline links",o.link.underline,e=>L({underline:e}),void 0,M.link.underline),W("links",React.createElement(React.Fragment,null,D("Font weight",o.link.weight,["inherit","400","500","600","700"],e=>L({weight:e}),M.link.weight),React.createElement("div",{className:"kb-row"},React.createElement("span",{className:"kb-label"},"Decoration thickness",z(o.link.thickness,M.link.thickness,()=>L({thickness:M.link.thickness}))),React.createElement("input",{className:"kb-input",defaultValue:o.link.thickness,key:`t:${o.link.thickness}`,onBlur:e=>N(t=>({...t,link:{...t.link,thickness:e.target.value.trim()}})),"aria-label":"Decoration thickness"})),React.createElement("div",{className:"kb-row"},React.createElement("span",{className:"kb-label"},"Underline offset",z(o.link.offset,M.link.offset,()=>L({offset:M.link.offset}))),React.createElement("input",{className:"kb-input",defaultValue:o.link.offset,key:`o:${o.link.offset}`,onBlur:e=>N(t=>({...t,link:{...t.link,offset:e.target.value.trim()}})),"aria-label":"Underline offset"})))),!ry()&&React.createElement("p",{className:"kb-hint"},"Link styles need Elementor 4.3 or newer; they'll be skipped here."))));var Q,Z,ee}const KL=qh.div`
  display: flex;
  flex-direction: column;
  /* .builder-tool-body */
  gap: var(--ks-space-sm);
  padding: var(--ks-space-md);

  & .kb-preview {
    ${tL}
  }

  & .kb-preview__canvas {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-height: 140px;
    padding: var(--ks-space-lg);
    box-sizing: border-box;
    background: #f4f5f7;
    border-radius: var(--ks-radius-md);
  }

  & .kb-preview__row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }

  & .kb-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: inherit;
    line-height: 1.2;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
  }

  & .kb-btn:hover {
    background: var(--h-bg) !important;
    color: var(--h-fg) !important;
    border-color: var(--h-bd) !important;
  }

  & .kb-preview__line {
    margin: 0;
    font-size: 12.5px;
    color: #30343e;
  }

  & .kb-link {
    cursor: pointer;
    transition: color 0.2s ease;
  }

  & .kb-link:hover {
    color: var(--l-h) !important;
  }

  /* .builder-section */
  & .kb-section {
    ${nL}
  }

  /* .builder-section-label */
  & .kb-section__label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    margin: 0 0 var(--ks-space-sm);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  /* .builder-section-header: label and its control on one line, no rule */
  & .kb-section.is-off .kb-section__label {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }

  & .kb-section__title {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .kb-custom {
    padding: 2px 6px;
    font-size: 9px;
    font-weight: var(--ks-font-weight);
    letter-spacing: 0;
    text-transform: none;
    color: var(--ks-warning);
    background: color-mix(in srgb, var(--ks-warning) 14%, transparent);
    border-radius: 4px;
  }

  & .kb-hint {
    margin: var(--ks-space-sm) 0 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.45;
    color: var(--ks-text-muted);
  }

  /* .builder-control-row */
  & .kb-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 32px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kb-section__label + .kb-row,
  & .kb-sub__inner > .kb-row:first-child,
  & .kb-sub__inner > :first-child + .kb-row {
    padding-top: 0;
  }

  & .kb-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  /* .builder-control-label */
  & .kb-label {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    min-width: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }

  /* .builder-control-number, wide enough for 8px, 1.2 or var(--radius-m) */
  & .kb-input {
    ${aL}
    flex: none;
    width: 96px;
  }

  & .kb-input:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .kb-input:focus {
    border-color: var(--ks-primary);
  }





  /* Normal / Hover / Focus: clear of the line above it */
  & .kb-states {
    padding-top: var(--ks-space-sm);
  }

  & .kb-dots {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 2px 0 var(--ks-space-xs);
  }

  & .kb-dot {
    width: 26px;
    height: 26px;
    padding: 0;
    border: none;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.15);
    cursor: pointer;
  }

  /* A colour that gets no button: faded and crossed out */
  & .kb-dot.is-off {
    position: relative;
    opacity: 0.35;
  }

  & .kb-dot.is-off::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 4px;
    right: 4px;
    height: 2px;
    background: var(--ks-text);
    border-radius: 2px;
    transform: rotate(-45deg);
  }

  & .kb-versions {
    margin-top: var(--ks-space-sm);
  }

  & .kb-make {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-md);
  }

  & .kb-make code {
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 10px;
    color: var(--ks-text-muted);
  }

  & .kb-always {
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-muted);
  }

  & .kb-warn {
    margin: var(--ks-space-xs) 0 0;
    padding: var(--ks-space-sm) var(--ks-space-md);
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-warning);
    background: color-mix(in srgb, var(--ks-warning) 10%, transparent);
    border-radius: var(--ks-radius-md);
  }

  & .kb-dot[aria-pressed="true"] {
    box-shadow: 0 0 0 2px var(--ks-base-light), 0 0 0 4px var(--ks-primary);
  }

  /* Fine-tune: a .builder-section-header row that opens a .builder-section-sub */
  & .kb-fine {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 32px;
    margin-top: var(--ks-space-sm);
    padding: 7px 0 0;
    font: inherit;
    color: var(--ks-neutral-light);
    background: none;
    border: none;
    border-top: 1px solid var(--ks-input-item-border-color);
    cursor: pointer;
  }

  /* One line between a row and Fine-tune, not two */
  & .kb-row:has(+ .kb-fine) {
    border-bottom: none;
  }

  & .kb-row + .kb-fine {
    margin-top: 0;
  }

  & .kb-fine svg {
    opacity: 0.6;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  & .kb-fine:hover svg {
    opacity: 1;
  }

  & .kb-fine[aria-expanded="true"] svg {
    transform: rotate(180deg);
  }

  /* .builder-section-sub.ks-collapse */
  & .kb-sub {
    display: grid;
    grid-template-rows: 0fr;
    border-top: 1px solid transparent;
    transition: grid-template-rows 300ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  & .kb-sub[data-open="true"] {
    grid-template-rows: 1fr;
    margin-top: 10px;
    padding-top: 6px;
    border-top-color: var(--ks-input-item-border-color);
  }

  & .kb-sub__inner {
    min-height: 0;
    overflow: hidden;
    opacity: 0;
    transition: opacity 300ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  & .kb-sub[data-open="true"] .kb-sub__inner {
    opacity: 1;
  }

  & .kb-sub__inner > .ks-segment-switch,
  & .kb-sub__inner > :first-child:not(.kb-row) {
    margin-bottom: var(--ks-space-sm);
  }

  @media (prefers-reduced-motion: reduce) {
    & .kb-sub,
    & .kb-sub__inner {
      transition: none;
    }
  }

  /* .builder-tool-actions */


`;function qL(e,t){const n=Object.keys(t),a=e=>{const t=n.indexOf(e);return-1===t?n.length:t};return Object.entries(e).sort(([e,t],[n,r])=>a(t)-a(r)||e.localeCompare(n)).map(([e,n])=>({value:e,group:t[n]??(n||"Other")}))}const JL=new Set;function YL(e,t,n=document){var a;if(!e||JL.has(e))return;JL.add(e);const r=null==(a=window.elementor)?void 0:a.helpers;if("function"==typeof(null==r?void 0:r.enqueueFont))try{return void r.enqueueFont(e,"editor")}catch{}const i="googlefonts"===t?`https://fonts.googleapis.com/css?family=${encodeURIComponent(e)}:400,500,600,700,800,900&display=swap`:"earlyaccess"===t?`https://fonts.googleapis.com/earlyaccess/${e.replace(/\s+/g,"").toLowerCase()}.css`:"";if(!i)return;const o=n.createElement("link");o.rel="stylesheet",o.href=i,n.head.appendChild(o)}const XL="kitstarter-framework-typography",QL=()=>{var e;const t=null==(e=window.kitstarter)?void 0:e.typography;return{settings:(null==t?void 0:t.settings)??null,sizeVariables:Boolean(null==t?void 0:t.sizeVariables),fonts:(n=null==t?void 0:t.fonts,Array.isArray(n)?Object.fromEntries(n.map(e=>[String(e),""])):n&&"object"==typeof n?n:{}),fontGroups:(null==t?void 0:t.fontGroups)&&"object"==typeof t.fontGroups?t.fontGroups:{}};var n};function ZL(){const e=QL().settings;if(e)return IT(e);try{return IT(JSON.parse(localStorage.getItem(XL)??"null"))}catch{return IT(null)}}const eA=["100","200","300","400","500","600","700","800","900"];function tA(){var e;const n=t.useMemo(QL,[]),[a,r]=t.useState(fb),i=()=>hb().then(()=>r(fb()));t.useEffect(()=>{i()},[]);const o=t.useMemo(()=>[{value:"",label:"Theme default"},...qL(n.fonts,n.fontGroups)],[n]),[s,l]=t.useState(ZL);t.useEffect(()=>{for(const e of[s.heading.font,s.text.font])YL(e,n.fonts[e]??"")},[s.heading.font,s.text.font,n]);const c=lL("typography"),d=oL(s,()=>{const e=QL().settings;return e?IT(e):null}),[u,p]=t.useState("heading");LL("typography",e=>e.tab&&p(e.tab));const[m,h]=t.useState({heading:"all",text:"all"}),[f,g]=t.useState(0),[v,b]=t.useState(Boolean(null==(e=n.settings)?void 0:e.tags)),[y,k]=t.useState(()=>IT(QL().settings).rootSize),[w,x]=t.useState(null);t.useEffect(()=>{var e;const t=Yh(),n=t?parseFloat((null==(e=t.defaultView)?void 0:e.getComputedStyle(t.documentElement).fontSize)??""):NaN;x(Number.isFinite(n)&&n>0?n:null)},[y]);const E=e=>{l(t=>{const n=e(t);try{localStorage.setItem(XL,JSON.stringify(n))}catch{}return n})},R=(e,t)=>E(n=>({...n,[e]:{...n[e],...t}})),S=(e,t,n)=>E(a=>{const r={...a[e].over[t]??{},...n};for(const e of Object.keys(r))""!==r[e]&&void 0!==r[e]||delete r[e];const i={...a[e].over,[t]:r};return 0===Object.keys(r).length&&delete i[t],{...a,[e]:{...a[e],over:i}}}),C=t.useMemo(()=>function(e,t){return xb(HT(e,t))}(s,n.sizeVariables),[s,n.sizeVariables,f]);if(!gb())return React.createElement(aA,null,React.createElement("p",{className:"kt-note"},"Typography needs Elementor 4. Switch the site to Elementor 4 to generate a type scale."));const $=(e,t,n,a)=>React.createElement("div",{className:"kt-row"},React.createElement("span",{className:"kt-label"},e,n&&React.createElement(Fw,{text:n}),a&&React.createElement(Dw,{onClick:a})),t),N=React.createElement("svg",{width:"12",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-label":"Desktop",role:"img"},React.createElement("rect",{x:"2",y:"4",width:"20",height:"13",rx:"2"}),React.createElement("path",{d:"M8 21h8"})),T=React.createElement("svg",{width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-label":"Phone",role:"img"},React.createElement("rect",{x:"7",y:"2",width:"10",height:"20",rx:"2"})),M=e=>React.createElement(Ww,{...e,className:e.className??"kt-input kt-input--sm"}),z=e=>React.createElement("input",{key:`${e.label}:${e.value}`,className:"kt-input",defaultValue:e.value,placeholder:e.placeholder,spellCheck:!1,"aria-label":e.label,onBlur:t=>e.onChange(t.target.value.trim()),onKeyDown:e=>"Enter"===e.key&&e.target.blur()}),L=(e,t,n,a)=>React.createElement(Yw,{value:e,options:t.map(e=>""===e?{value:"",label:"Same as All"}:{value:e}),onChange:a,label:n}),A=(e,t,n,r)=>React.createElement(ix,{value:e,options:a,onChange:r,emptyLabel:n,label:t,onOpen:i}),O=(e,t,n="")=>React.createElement("span",{className:"kt-pair"},N,e,T,t,n),P=C.created+C.updated;return c({changed:d.changed||P>0,edited:d.edited,save:()=>(async(e=!1)=>{var t,a;try{const r=await JT(s,n.sizeVariables,v);if(await mz("typography"),d.markSaved(s),s.rootSize!==y){const e=window.kitstarter??{};(null==(t=e.spacing)?void 0:t.settings)&&await kM(eM(e.spacing.settings),Boolean(e.spacing.sizeVariables)),(null==(a=e.layout)?void 0:a.settings)&&await ZM(YM(e.layout.settings),Boolean(e.layout.sizeVariables),!1,!1),k(s.rootSize)}b(s.tags),g(e=>e+1);const i=[r.created&&`${r.created} variables created`,r.updated&&`${r.updated} updated`,r.tags&&`${s.tags?r.tags:"removed"} tag styles`].filter(Boolean);e||nf("Typography saved",i.join(" · ")||"The sizes are saved.",3500)}catch(r){if(e)throw r;nf("Couldn't save the typography",r instanceof Error?r.message:String(r),6e3)}})(!0),discard:()=>E(()=>d.restore())}),React.createElement(aA,null,React.createElement("section",{className:"kt-section kt-section--compact"},$("Root font size",M({value:s.rootSize,label:"Root font size, percent",min:50,max:200,suffix:"%",className:"kt-input kt-input--num",onChange:e=>""!==e&&e>=50&&e<=200&&E(t=>({...t,rootSize:e}))}),"What 1rem is on your site. 100% is the browser's 16px; 62.5% makes 1rem 10px. Every size you type in px is turned into rem with it, so it stays the size you typed. Anything but 100% is also set on the page.",100!==s.rootSize?()=>E(e=>({...e,rootSize:100})):void 0),null!==w&&Math.abs(w-OT(y))>.5&&React.createElement("p",{className:"kt-note"},"Your site's root font size is ",Number(w.toFixed(2)),"px (",Number((w/16*100).toFixed(1)),"%), set by your theme or other CSS, so sizes come out ",w<OT(y)?"smaller":"larger"," than you typed."," ",React.createElement("button",{type:"button",className:"kt-link",onClick:()=>E(e=>({...e,rootSize:Number((w/16*100).toFixed(1))}))},"Use ",Number((w/16*100).toFixed(1)),"%"))),React.createElement(Uw,{full:!0,ariaLabel:"Scale",value:u,options:[{value:"heading",label:"Headings"},{value:"text",label:"Text"}],onChange:e=>p(e)}),(e=>{const t=s[e],n="heading"===e?"h4":"text-m",r=m[e],i=[{value:"all",label:"All"},...jT[e].steps.map(e=>({value:e,label:e.toUpperCase()}))];return React.createElement("section",{className:"kt-section"},$("Base size",O(M({value:t.desk,label:"Desktop base size",onChange:t=>""!==t&&R(e,{desk:t}),suffix:"px"}),M({value:t.mob,label:"Phone base size",onChange:t=>""!==t&&R(e,{mob:t}),suffix:"px"})),`The size of ${n}; every other size is made from it`,t.desk!==DT()[e].desk||t.mob!==DT()[e].mob?()=>R(e,{desk:DT()[e].desk,mob:DT()[e].mob}):void 0),$("Ratio",O(M({value:t.rDesk,label:"Desktop ratio",presets:Vw,onChange:t=>""!==t&&R(e,{rDesk:t})}),M({value:t.rMob,label:"Phone ratio",presets:Vw,onChange:t=>""!==t&&R(e,{rMob:t})})),"1.2 makes each size 20% bigger than the one below. Phones usually want less.",t.rDesk!==DT()[e].rDesk||t.rMob!==DT()[e].rMob?()=>R(e,{rDesk:DT()[e].rDesk,rMob:DT()[e].rMob}):void 0),$("Keep small sizes readable",React.createElement(_w,{checked:t.floors,label:"Keep small sizes readable",onChange:t=>R(e,{floors:t})}),("heading"===e?"h5 and h6":"text-s and text-xs")+" never go below 13 – 15px",t.floors!==DT()[e].floors?()=>R(e,{floors:DT()[e].floors}):void 0),(e=>{const t=s[e];let n=!1,a=!1;const r=jT[e].steps.map(r=>{var i;const o=VT(s,e,r);n||(n=o.floored&&!o.own),a||(a=o.own);const l=(null==(i=t.over[r])?void 0:i.weight)||t.weight;return React.createElement("div",{className:"kt-size"+(r===jT[e].base?" is-base":""),key:r},React.createElement("span",{className:"kt-size__name"},FT(e,r)),React.createElement("span",{className:"kt-size__sample",style:{fontFamily:(c=t.font,c?`"${c.replace(/"/g,"")}", system-ui, -apple-system, "Segoe UI", sans-serif`:void 0),fontWeight:Number(l)||void 0,fontSize:Math.min(o.desk,26)}},"heading"===e?"Heading":"Body text"),React.createElement("span",{className:"kt-size__px"},o.own?React.createElement("i",{className:"kt-mark kt-mark--own",title:"Your own size"}):o.floored?React.createElement("i",{className:"kt-mark",title:"Kept readable"}):null,React.createElement("b",null,Math.round(o.desk))," → ",Math.round(o.mob)));var c});return React.createElement(React.Fragment,null,React.createElement("div",{className:"kt-list"},r),(n||a)&&React.createElement("div",{className:"kt-legend"},n&&React.createElement("span",null,React.createElement("i",{className:"kt-mark"})," Kept readable"),a&&React.createElement("span",null,React.createElement("i",{className:"kt-mark kt-mark--own"})," Your own size")))})(e),React.createElement("div",{className:"kt-tabs"},React.createElement(Uw,{full:!0,ariaLabel:("heading"===e?"Heading":"Text")+" sizes",value:r,options:i,onChange:t=>h(n=>({...n,[e]:t}))})),"all"===r?(e=>{const t=s[e];return React.createElement("div",{className:"kt-group"},$("Font",React.createElement(Yw,{value:t.font,options:o,onChange:t=>R(e,{font:t}),label:("heading"===e?"Heading":"Text")+" font",searchPlaceholder:"Search fonts",missingLabel:e=>e,width:150}),`Saved as --${"heading"===e?"font-heading":"font-body"}; Elementor loads the font. Empty keeps your theme's font.`),$("Colour",A(t.color,("heading"===e?"Heading":"Text")+" colour","Theme default",t=>R(e,{color:t})),a.length?"One of your colour variables":"Create colours in Colors first; until then the theme's colour is kept"),$("Weight",L(t.weight,eA,"Weight",t=>R(e,{weight:t}))),$("Line height",z({value:t.lh,label:"Line height",onChange:t=>R(e,{lh:t})}),"In ex, it fits every size by itself"),$("Letter spacing",z({value:t.ls,label:"Letter spacing",placeholder:"normal",onChange:t=>R(e,{ls:t})})),$("Letters",L(t.transform,["none","uppercase","capitalize","lowercase"],"Letters",t=>R(e,{transform:t}))),$("Line breaks",L(t.wrap,["wrap","balance","pretty"],"Line breaks",t=>R(e,{wrap:t})),"heading"===e?"Balance makes a heading's lines even":"Pretty avoids one word alone on the last line"),"text"===e&&$("Max width",z({value:t.mw??"",label:"Paragraph max width",placeholder:"none",onChange:t=>R(e,{mw:t})}),"How wide paragraphs get before they wrap, like 65ch"))})(e):((e,t)=>{const n=s[e],a=n.over[t]??{},r=VT(s,e,t),i="heading"===e;return React.createElement("div",{className:"kt-group"},$("Size",O(M({value:a.desk??"",label:"Desktop size",placeholder:String(Math.round(r.desk)),clearable:!0,onChange:n=>S(e,t,{desk:""===n?void 0:n}),suffix:"px"}),M({value:a.mob??"",label:"Phone size",placeholder:String(Math.round(r.mob)),clearable:!0,onChange:n=>S(e,t,{mob:""===n?void 0:n}),suffix:"px"})),void 0,void 0!==a.desk||void 0!==a.mob?()=>S(e,t,{desk:void 0,mob:void 0}):void 0),i&&React.createElement(React.Fragment,null,$("Colour",A(a.color??"","Colour","Same as All",n=>S(e,t,{color:n})),void 0,a.color?()=>S(e,t,{color:void 0}):void 0),$("Weight",L(a.weight??"",["",...eA],"Weight",n=>S(e,t,{weight:n})),void 0,a.weight?()=>S(e,t,{weight:void 0}):void 0),$("Line height",z({value:a.lh??"",label:"Line height",placeholder:n.lh,onChange:n=>S(e,t,{lh:n})}),void 0,a.lh?()=>S(e,t,{lh:void 0}):void 0),$("Letter spacing",z({value:a.ls??"",label:"Letter spacing",placeholder:n.ls||"normal",onChange:n=>S(e,t,{ls:n})}),void 0,a.ls?()=>S(e,t,{ls:void 0}):void 0),$("Max width",z({value:a.mw??"",label:"Max width",placeholder:"none",onChange:n=>S(e,t,{mw:n})}),"Where long lines break, like 20ch",a.mw?()=>S(e,t,{mw:void 0}):void 0)))})(e,r))})(u),React.createElement("section",{className:"kt-section kt-section--compact"},$("Style headings & text",React.createElement(_w,{checked:s.tags,label:"Style headings and text",onChange:e=>E(t=>({...t,tags:e}))}),ay()?"Puts these sizes and fonts on h1 – h6 and paragraphs through Elementor's tag styles, so text looks right without a class. Your own classes and Style-tab changes still win.":"Needs Elementor 4.3 or newer; without it only the variables are saved.",s.tags!==DT().tags?()=>E(e=>({...e,tags:DT().tags})):void 0)))}const nA='ui-monospace, "SF Mono", Menlo, monospace',aA=qh.div`
  display: flex;
  flex-direction: column;
  /* .builder-tool-body */
  gap: var(--ks-space-sm);
  flex: 1 0 auto;
  padding: var(--ks-space-md);

  & .kt-note {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .kt-section {
    ${nL}
  }

  /* A card that holds one setting: as tall as its row */
  & .kt-section--compact {
    padding-top: 6px;
    padding-bottom: 6px;
  }

  & .kt-section--compact > .kt-row {
    min-height: 28px;
    padding-top: 0;
    padding-bottom: 0;
  }

  /* All's settings start straight away, now that it has no heading */
  & .kt-group > .kt-row:first-child {
    padding-top: 0;
  }

  & .kt-section__label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    margin: 0 0 var(--ks-space-sm);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kt-section__label small {
    font-size: 10px;
    font-weight: var(--ks-font-weight);
    letter-spacing: 0;
    text-transform: none;
    color: var(--ks-text-muted);
  }

  /* .builder-control-row */
  & .kt-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 32px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kt-section__label + .kt-row,
  & .kt-section > .kt-row:first-child,
  & .kt-group > .kt-row:first-child {
    padding-top: 0;
  }

  & .kt-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  & .kt-label {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    min-width: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }

  & .kt-input {
    ${aL}
    width: 110px;
  }

  & .kt-input::placeholder {
    color: var(--ks-text-disabled);
  }

  & .kt-input:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .kt-input:focus {
    border-color: var(--ks-primary);
  }

  & .kt-input--sm {
    width: ${60}px;
  }

  & .kt-input--num {
    width: 76px;
  }


  /* An inline action inside a note */
  & .kt-link {
    padding: 0;
    font: inherit;
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-primary);
    background: none;
    border: 0;
    text-decoration: underline;
    text-underline-offset: 2px;
    cursor: pointer;
  }

  & .kt-pair {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .kt-pair svg {
    flex: none;
  }

  /* What a scale makes */
  & .kt-list {
    margin-top: var(--ks-space-md);
    padding: 2px var(--ks-space-md);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .kt-size {
    display: grid;
    grid-template-columns: 58px 1fr auto;
    align-items: center;
    gap: var(--ks-space-md);
    min-height: 30px;
    padding: var(--ks-space-xs) 0;
    border-bottom: 1px solid var(--ks-base-light);
  }

  & .kt-size:last-child {
    border-bottom: none;
  }

  & .kt-size__name {
    font-family: ${nA};
    font-size: 10.5px;
    color: var(--ks-text-muted);
    white-space: nowrap;
  }

  & .kt-size.is-base .kt-size__name {
    color: var(--ks-primary);
  }

  & .kt-size__sample {
    overflow: hidden;
    line-height: 1.15;
    color: var(--ks-text);
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  & .kt-size__px {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    font-family: ${nA};
    font-size: 10.5px;
    color: var(--ks-text-muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  & .kt-size__px b {
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
  }

  & .kt-mark {
    display: inline-block;
    width: 6px;
    height: 6px;
    background: var(--ks-base-ultra-light);
    border-radius: 50%;
  }

  & .kt-mark--own {
    background: var(--ks-warning);
  }

  & .kt-legend {
    display: flex;
    gap: 10px;
    margin-top: var(--ks-space-sm);
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-muted);
  }

  & .kt-legend span {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .kt-tabs {
    margin-top: var(--ks-space-md);
  }

  & .kt-group {
    margin-top: var(--ks-space-md);
    padding: var(--ks-space-md);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .kt-group .kt-row {
    border-color: var(--ks-base-light);
  }

  & .kt-group .kt-input {
    background-color: var(--ks-base-light);
  }


  /* .builder-tool-actions, edge to edge across the body's padding */




`,rA="kitstarter-framework-spacing",iA=()=>{var e;const t=null==(e=window.kitstarter)?void 0:e.spacing;return{settings:(null==t?void 0:t.settings)??null,sizeVariables:Boolean(null==t?void 0:t.sizeVariables)}};function oA(){const e=iA().settings;if(e)return eM(e);try{return eM(JSON.parse(localStorage.getItem(rA)??"null"))}catch{return eM(null)}}function sA(){const e=t.useMemo(iA,[]),[n,a]=t.useState(oA),r=lL("spacing"),i=oL(n,()=>{const e=iA().settings;return e&&e.apply&&"reset"in e.apply?eM(e):null}),[o,s]=t.useState("space");LL("spacing",e=>e.tab&&s(e.tab));const[l,c]=t.useState("m"),[d,u]=t.useState({space:"xl",section:"l"}),[p,m]=t.useState("headings"),[h,f]=t.useState(0),g=e=>{a(t=>{const n=e(t);try{localStorage.setItem(rA,JSON.stringify(n))}catch{}return n})},v=e=>g(t=>({...t,smart:e(t.smart)})),b=(e,t)=>g(n=>({...n,[e]:{...n[e],...t}})),y=t.useMemo(()=>mM(n,e.sizeVariables),[n,e.sizeVariables,h]);if(!gb())return React.createElement(dA,null,React.createElement("p",{className:"ksp-note"},"Spacing needs Elementor 4. Switch the site to Elementor 4 to generate a spacing system."));const k=(e,t,n,a)=>React.createElement("div",{className:"ksp-row"},React.createElement("span",{className:"ksp-label"},e,n&&React.createElement(Fw,{text:n}),a&&React.createElement(Dw,{onClick:a})),t),w=React.createElement("svg",{width:"12",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-label":"Desktop",role:"img"},React.createElement("rect",{x:"2",y:"4",width:"20",height:"13",rx:"2"}),React.createElement("path",{d:"M8 21h8"})),x=React.createElement("svg",{width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-label":"Phone",role:"img"},React.createElement("rect",{x:"7",y:"2",width:"10",height:"20",rx:"2"})),E=e=>React.createElement(Ww,{className:"ksp-input",...e}),R=(e,t,n="")=>React.createElement("span",{className:"ksp-pair"},w,e,x,t,n),S=e=>{const t=YT.map(t=>({step:t,..."space"===e?tM(n,t):{...nM(n,t),own:!1}})),a=Math.max(...t.map(e=>Math.max(e.desk,e.mob)));return React.createElement(React.Fragment,null,React.createElement("div",{className:"ksp-list"+("section"===e?" ksp-list--wide":"")},t.map(t=>React.createElement("div",{className:"ksp-size"+("m"===t.step?" is-base":""),key:t.step},React.createElement("span",{className:"ksp-size__name"},"space"===e?`space-${t.step}`:`section-space-${t.step}`),React.createElement("span",{className:"ksp-size__bar","aria-hidden":!0},React.createElement("i",{className:"is-desk",style:{width:t.desk/a*100+"%"}}),React.createElement("i",{className:"is-phone",style:{width:t.mob/a*100+"%"}})),React.createElement("span",{className:"ksp-size__px"},t.own&&React.createElement("i",{className:"ksp-mark",title:"Your own size"}),React.createElement("b",null,Math.round(t.desk))," → ",Math.round(t.mob))))),React.createElement("div",{className:"ksp-legend"},React.createElement("span",null,React.createElement("i",{className:"is-desk"})," Desktop"),React.createElement("span",null,React.createElement("i",{className:"is-phone"})," Phone")))},C=e=>{const t=n.bridges[e],a=d[e],r="space"===e?"space":"section-space",i=t=>"space"===e?tM(n,t):nM(n,t),o=Math.max(...YT.map(e=>Math.max(i(e).desk,i(e).mob))),s=rM(e).filter(e=>e.from===a).map(t=>({...t,...iM(n,e,t.from,t.to)}));return React.createElement("section",{className:"ksp-section"+(t?"":" ksp-section--closed")},React.createElement("h6",{className:"ksp-section__label"},React.createElement("span",{className:"ksp-section__title"},"Bridges",React.createElement(Fw,{text:`One size from a bigger ${r} on desktop down to a smaller one on phone: --${r}-xl-to-m is ${r}-xl on desktop and ${r}-m on a phone. Makes all 15; switched off, they're removed on Save.`})),React.createElement(_w,{checked:t,label:"space"===e?"Space bridges":"Section space bridges",onChange:t=>g(n=>({...n,bridges:{...n.bridges,[e]:t},apply:!t&&"section"===e&&n.apply.padding.includes("-to-")?{...n.apply,padding:"section-space-m"}:n.apply}))})),t&&React.createElement(React.Fragment,null,React.createElement("div",{className:"ksp-tabs"},React.createElement(Uw,{full:!0,ariaLabel:"Bridges from",value:a,options:YT.slice(0,-1).map(e=>({value:e,label:e.toUpperCase()})),onChange:t=>u(n=>({...n,[e]:t}))})),React.createElement("p",{className:"ksp-caption"},"From ",r,"-",a," on desktop, down to…"),React.createElement("div",{className:"ksp-list ksp-list--bridge"+("section"===e?" ksp-list--wide":"")},s.map(e=>React.createElement("div",{className:"ksp-size",key:e.name},React.createElement("span",{className:"ksp-size__name"},e.name),React.createElement("span",{className:"ksp-size__bar","aria-hidden":!0},React.createElement("i",{className:"is-desk",style:{width:e.desk/o*100+"%"}}),React.createElement("i",{className:"is-phone",style:{width:e.mob/o*100+"%"}})),React.createElement("span",{className:"ksp-size__px"},React.createElement("b",null,Math.round(e.desk))," → ",Math.round(e.mob))))),React.createElement("div",{className:"ksp-legend"},React.createElement("span",null,React.createElement("i",{className:"is-desk"})," Desktop"),React.createElement("span",null,React.createElement("i",{className:"is-phone"})," Phone"))))},$=(e,t,n,a,r="")=>React.createElement("input",{key:`${t}:${e}`,className:`ksp-input ksp-input--text ${r}`,defaultValue:e,placeholder:n,spellCheck:!1,"aria-label":t,onBlur:t=>{const n=t.target.value.trim();""===n||lM(n)?a(n):t.target.value=e},onKeyDown:e=>"Enter"===e.key&&e.target.blur()}),N=y.created+y.updated+y.leaving;return r({changed:i.changed||N>0,edited:i.edited,save:()=>(async(t=!1)=>{try{const a=await kM(n,e.sizeVariables);await mz("spacing"),i.markSaved(n),f(e=>e+1);const r=[a.created&&`${a.created} variables created`,a.updated&&`${a.updated} updated`].filter(Boolean);t||nf("Spacing saved",r.join(" · ")||"The sizes are saved.",3500)}catch(a){if(t)throw a;nf("Couldn't save the spacing",a instanceof Error?a.message:String(a),6e3)}})(!0),discard:()=>g(()=>i.restore())}),React.createElement(dA,null,React.createElement(Uw,{full:!0,ariaLabel:"Spacing part",value:o,options:[{value:"space",label:"Space"},{value:"sections",label:"Sections"}],onChange:e=>s(e)}),"space"===o?(()=>{const e=n.space.over[l]??{},t=tM(n,l),a=e=>g(t=>{const n={...t.space.over[l]??{},...e};n.desk||delete n.desk,n.mob||delete n.mob;const a={...t.space.over,[l]:n};return n.desk||n.mob||delete a[l],{...t,space:{...t.space,over:a}}});return React.createElement(React.Fragment,null,React.createElement("section",{className:"ksp-section"},React.createElement("h6",{className:"ksp-section__label"},React.createElement("span",{className:"ksp-section__title"},"Space",React.createElement(Fw,{text:"Padding, margins and gaps inside your sections: --space-xs … --space-xxl"}))),k("Base size",R(E({value:n.space.desk,label:"Desktop base size",onChange:e=>""!==e&&b("space",{desk:e}),suffix:"px"}),E({value:n.space.mob,label:"Phone base size",onChange:e=>""!==e&&b("space",{mob:e}),suffix:"px"})),"The size of space-m; every other size is made from it",30!==n.space.desk||24!==n.space.mob?()=>b("space",{desk:30,mob:24}):void 0),k("Ratio",R(E({value:n.space.rDesk,label:"Desktop ratio",presets:Vw,onChange:e=>""!==e&&b("space",{rDesk:e})}),E({value:n.space.rMob,label:"Phone ratio",presets:Vw,onChange:e=>""!==e&&b("space",{rMob:e})})),"1.5 makes each size half again bigger than the one below",1.5!==n.space.rDesk||1.333!==n.space.rMob?()=>b("space",{rDesk:1.5,rMob:1.333}):void 0),S("space"),React.createElement("div",{className:"ksp-tabs"},React.createElement(Uw,{full:!0,ariaLabel:"Space sizes",value:l,options:YT.map(e=>({value:e,label:e.toUpperCase()})),onChange:e=>c(e)})),React.createElement("div",{className:"ksp-group"},k("Size",R(E({value:e.desk??"",label:"Desktop size",placeholder:String(Math.round(t.desk)),clearable:!0,onChange:e=>a({desk:""===e?void 0:e}),suffix:"px"}),E({value:e.mob??"",label:"Phone size",placeholder:String(Math.round(t.mob)),clearable:!0,onChange:e=>a({mob:""===e?void 0:e}),suffix:"px"})),void 0,t.own?()=>a({desk:void 0,mob:void 0}):void 0))),C("space"))})():"sections"===o?React.createElement(React.Fragment,null,React.createElement("section",{className:"ksp-section"},React.createElement("h6",{className:"ksp-section__label"},React.createElement("span",{className:"ksp-section__title"},"Section space",React.createElement(Fw,{text:"Top and bottom padding of sections: --section-space-xs … --section-space-xxl"}))),k("Multiplier",R(E({value:n.section.mDesk,label:"Desktop multiplier",step:.5,onChange:e=>""!==e&&b("section",{mDesk:e}),suffix:"×"}),E({value:n.section.mMob,label:"Phone multiplier",step:.5,onChange:e=>""!==e&&b("section",{mMob:e}),suffix:"×"})),"Each section space is its space size times this. 3 on desktop and 2 on phone keeps sections airy without wasting a small screen.",3!==n.section.mDesk||2!==n.section.mMob?()=>b("section",{mDesk:3,mMob:2}):void 0),S("section")),C("section"),React.createElement("section",{className:"ksp-section"},React.createElement("h6",{className:"ksp-section__label"},React.createElement("span",{className:"ksp-section__title"},"Sections",React.createElement(Fw,{text:"What every section gets when Space sections is on"}))),k("Gutter",R(E({value:n.section.gDesk,label:"Desktop gutter",onChange:e=>""!==e&&b("section",{gDesk:e}),suffix:"px"}),E({value:n.section.gMob,label:"Phone gutter",onChange:e=>""!==e&&b("section",{gMob:e}),suffix:"px"})),"--gutter: the left and right padding of every section, so content never touches the screen's edge",80!==n.section.gDesk||16!==n.section.gMob?()=>b("section",{gDesk:80,gMob:16}):void 0),k("Top & bottom",((e,t,a,r,i=160)=>React.createElement(Yw,{value:e,options:t.map(e=>({value:e,label:`${e} · ${Math.round(sM(n,e).desk)}px`})),onChange:r,label:a,mono:!0,width:i}))(n.apply.padding,[...YT.map(e=>`section-space-${e}`),...n.bridges.section?rM("section").map(e=>e.name):[]],"Section top and bottom padding",e=>b("apply",{padding:e}),196),"The padding every section starts with","section-space-m"!==n.apply.padding?()=>b("apply",{padding:"section-space-m"}):void 0),(()=>{const e=.234375,t=sM(n,n.apply.padding).desk*e,a=n.section.gDesk*e;return React.createElement("div",{className:"ksp-sketch","aria-hidden":!0},React.createElement("div",{className:"ksp-sketch__page",style:{height:2*t+46}},React.createElement("i",{className:"ksp-sketch__pad",style:{top:0,height:t}}),React.createElement("i",{className:"ksp-sketch__pad",style:{bottom:0,height:t}}),React.createElement("i",{className:"ksp-sketch__gut",style:{left:0,width:a}}),React.createElement("i",{className:"ksp-sketch__gut",style:{right:0,width:a}}),React.createElement("div",{className:"ksp-sketch__content",style:{top:t,bottom:t,left:a,right:a}},React.createElement("i",null),React.createElement("i",null),React.createElement("i",{style:{width:"80%"}}))),React.createElement("div",{className:"ksp-legend"},React.createElement("span",null,React.createElement("i",{className:"is-pad"})," Section padding"),React.createElement("span",null,React.createElement("i",{className:"is-gut"})," Gutter"),React.createElement("span",null,"desktop, to scale")))})())):(()=>{const e=n.smart,t=cM(e),a=(t,n,a)=>k(n,React.createElement(_w,{checked:e.where[t],label:n,onChange:e=>v(n=>({...n,where:{...n.where,[t]:e}}))}),a),r=(e,t)=>n=>v(a=>({...a,[e]:{...a[e],[t]:n}}));let i;return i="headings"===p?React.createElement(React.Fragment,null,k("All headings",$(e.headings.all,"All headings","1.2em",r("headings","all")),"Space above h2 – h6, where they follow other text"),React.createElement("div",{className:"ksp-hgrid"},["h2","h3","h4","h5","h6"].map(n=>React.createElement("label",{key:n},React.createElement("span",null,n.toUpperCase()),$(e.headings[n],`${n} spacing`,t[n],r("headings",n)))))):"text"===p?React.createElement(React.Fragment,null,k("Paragraphs",$(e.text.p,"Paragraphs","1em",r("text","p")),"Space between paragraphs"),k("Lists",$(e.text.list,"Lists",t.list,r("text","list")),"Space above a list; empty follows Paragraphs"),k("List indent",$(e.text.indent,"List indent","2em",r("text","indent")),"How far list items sit in from the text"),k("List items",$(e.text.item,"List items",".5em",r("text","item")),"Space between list items"),k("Nested list indent",$(e.text.nIndent,"Nested list indent","1em",r("text","nIndent")),"How far a list inside a list sits in")):React.createElement(React.Fragment,null,k("Flow",$(e.other.flow,"Flow",t.flow,r("other","flow")),"Code, tables, lines and videos in the text; empty follows Paragraphs"),k("Figures",$(e.other.figure,"Figures",t.figure,r("other","figure")),"Images with captions; empty follows Flow"),k("Captions",$(e.other.caption,"Captions",".5em",r("other","caption")),"Space between a figure and its caption"),k("Quotes",$(e.other.quote,"Quotes",t.quote,r("other","quote")),"Blockquotes; empty follows Flow")),React.createElement("section",{className:"ksp-section"},React.createElement("h6",{className:"ksp-section__label"},React.createElement("span",{className:"ksp-section__title"},"Smart spacing",React.createElement(Fw,{text:"Even spacing inside long text — paragraphs, headings, lists, quotes, figures — written in a text editor or a post, where you can't style each element"})),React.createElement(_w,{checked:e.on,label:"Smart spacing",onChange:e=>v(t=>({...t,on:e}))})),a("editor","Text Editor widgets"),a("post","Post content","The Post Content element in single post templates"),a("cls","smart-spacing class","Add the class smart-spacing to any element to space the text inside it"),k("More selectors",React.createElement("input",{key:`extra:${e.extra}`,className:"ksp-input ksp-input--text ksp-input--wide",defaultValue:e.extra,placeholder:".my-article",spellCheck:!1,"aria-label":"More selectors",onBlur:e=>v(t=>({...t,extra:e.target.value.trim()})),onKeyDown:e=>"Enter"===e.key&&e.target.blur()}),"Any other elements, comma separated"),React.createElement("div",{className:"ksp-tabs"},React.createElement(Uw,{full:!0,ariaLabel:"Smart spacing values",value:p,options:[{value:"headings",label:"Headings"},{value:"text",label:"Text & lists"},{value:"other",label:"Other"}],onChange:e=>m(e)})),React.createElement("div",{className:"ksp-group"},i),(()=>{const e=cM(n.smart),t=n.smart.on,a=e=>t?e:"0";return React.createElement("div",{className:"ksp-article","aria-hidden":!0},React.createElement("div",{className:"ksp-article__page"},React.createElement("h2",null,"Getting started"),React.createElement("p",{style:{marginTop:a(e.p)}},"Every section uses your fonts and sizes, so a page looks finished the moment it lands."),React.createElement("p",{style:{marginTop:a(e.p)}},"Drop in a layout, then change the words."),React.createElement("h3",{style:{marginTop:a(e.h3)}},"What you need"),React.createElement("ul",{style:{marginTop:a(e.list),paddingLeft:t?e.indent:"1.2em"}},React.createElement("li",null,"Elementor 4"),React.createElement("li",{style:{marginTop:a(e.item)}},"A colour system",React.createElement("ul",{style:{marginTop:a(e.item),paddingLeft:t?e.nIndent:"1.2em"}},React.createElement("li",null,"Primary and secondary"),React.createElement("li",{style:{marginTop:a(e.item)}},"Their shades"))),React.createElement("li",{style:{marginTop:a(e.item)}},"Ten minutes")),React.createElement("blockquote",{style:{marginTop:a(e.quote)}},"Spacing is what makes text easy to read."),React.createElement("figure",{style:{marginTop:a(e.figure)}},React.createElement("i",null),React.createElement("figcaption",{style:{marginTop:a(e.caption)}},"A figure and its caption"))),React.createElement("div",{className:"ksp-legend"},React.createElement("span",null,t?"With smart spacing":"Smart spacing is off: everything touches")))})())})(),React.createElement("section",{className:"ksp-section"},k("Remove Elementor's 10px",React.createElement(_w,{checked:n.apply.reset,label:"Remove Elementor's 10px",onChange:e=>b("apply",{reset:e})}),"Every Flexbox and Div block starts with var(--space-none) instead of Elementor's 10px padding. Space comes from gaps and sections instead. Your own classes and Style-tab changes still win.",!0!==n.apply.reset?()=>b("apply",{reset:!0}):void 0),k("Space sections",React.createElement(_w,{checked:n.apply.sections,label:"Space sections",onChange:e=>b("apply",{sections:e})}),"Every Flexbox or Div block set to the section tag gets the gutter at its sides and the top & bottom padding. Your own classes and Style-tab changes still win.",!0!==n.apply.sections?()=>b("apply",{sections:!0}):void 0)))}const lA='ui-monospace, "SF Mono", Menlo, monospace',cA="#f4f5f7",dA=qh.div`
  display: flex;
  flex-direction: column;
  /* .builder-tool-body */
  gap: var(--ks-space-sm);
  flex: 1 0 auto;
  padding: var(--ks-space-md);

  & .ksp-note {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .ksp-section {
    ${nL}
  }

  & .ksp-section__label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    margin: 0 0 var(--ks-space-sm);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .ksp-section__label small {
    font-size: 10px;
    font-weight: var(--ks-font-weight);
    letter-spacing: 0;
    text-transform: none;
    color: var(--ks-text-muted);
  }

  & .ksp-section__title {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  /* .builder-control-row */
  & .ksp-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 32px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .ksp-section__label + .ksp-row,
  & .ksp-section > .ksp-row:first-child,
  & .ksp-group > .ksp-row:first-child {
    padding-top: 0;
  }

  & .ksp-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  & .ksp-label {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    min-width: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }

  & .ksp-input {
    ${aL}
    width: ${60}px;
  }

  & .ksp-input::placeholder {
    color: var(--ks-text-disabled);
  }

  & .ksp-input:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .ksp-input:focus {
    border-color: var(--ks-primary);
  }

  & .ksp-input--text {
    width: 72px;
    font-family: ${lA};
    font-size: 11px;
  }

  & .ksp-input--wide {
    width: 140px;
    text-align: left;
  }

  & .ksp-hgrid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: var(--ks-space-xs);
    padding-top: var(--ks-space-md);
  }

  & .ksp-hgrid label {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-muted);
  }

  & .ksp-hgrid .ksp-input {
    width: 100%;
    padding: var(--ks-space-xs) 2px;
    font-size: 10.5px;
  }

  /* A sample article, spaced with the values */
  & .ksp-article {
    margin-top: var(--ks-space-md);
    padding: var(--ks-space-lg);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .ksp-article__page {
    padding: 10px 12px;
    font: 400 9px/1.5 Georgia, "Times New Roman", serif;
    color: var(--ks-base-semi-light);
    background: ${cA};
    border-radius: 3px;
  }

  & .ksp-article__page h2,
  & .ksp-article__page h3 {
    margin: 0;
    font-family: var(--ks-font);
    line-height: 1.15;
    color: var(--ks-base-dark);
  }

  & .ksp-article__page h2 {
    font-size: 15px;
  }

  & .ksp-article__page h3 {
    font-size: 11.5px;
  }

  & .ksp-article__page :is(p, ul, li, blockquote, figure, figcaption) {
    margin: 0;
  }

  & .ksp-article__page ul {
    padding: 0;
  }

  & .ksp-article__page blockquote {
    padding-left: 8px;
    font-style: italic;
    border-left: 2px solid var(--ks-neutral-semi-light);
  }

  & .ksp-article__page figure i {
    display: block;
    height: 36px;
    background: var(--ks-neutral-light);
    border-radius: 2px;
  }

  & .ksp-article__page figcaption {
    font-size: 8px;
    color: var(--ks-neutral-semi-light);
  }

  & .ksp-pair {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .ksp-pair svg {
    flex: none;
  }

  /* The scale, drawn */
  & .ksp-list {
    margin-top: var(--ks-space-md);
    padding: 2px var(--ks-space-md);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .ksp-size {
    display: grid;
    grid-template-columns: 70px 1fr auto;
    align-items: center;
    gap: var(--ks-space-md);
    min-height: 30px;
    padding: var(--ks-space-xs) 0;
    border-bottom: 1px solid var(--ks-base-light);
  }

  & .ksp-list--wide .ksp-size {
    grid-template-columns: 122px 1fr auto;
  }

  /* A bridge's name is longer than a size's */
  & .ksp-list--bridge .ksp-size {
    grid-template-columns: 92px 1fr auto;
  }

  & .ksp-list--bridge.ksp-list--wide .ksp-size {
    grid-template-columns: 146px 1fr auto;
  }

  /* A card that's only its switched-off title */
  & .ksp-section--closed .ksp-section__label {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }

  & .ksp-caption {
    margin: var(--ks-space-sm) 0 0;
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-muted);
  }

  & .ksp-size:last-child {
    border-bottom: none;
  }

  & .ksp-size__name {
    font-family: ${lA};
    font-size: 10.5px;
    color: var(--ks-text-muted);
    white-space: nowrap;
  }

  & .ksp-size.is-base .ksp-size__name {
    color: var(--ks-primary);
  }

  & .ksp-size__bar {
    position: relative;
    height: 12px;
  }

  & .ksp-size__bar i {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
  }

  & i.is-desk {
    background: color-mix(in srgb, var(--ks-primary) 70%, transparent);
    border-radius: 2px;
  }

  & i.is-phone {
    border-right: 2px solid var(--ks-text);
    opacity: 0.6;
  }

  & .ksp-size__px {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    font-family: ${lA};
    font-size: 10.5px;
    color: var(--ks-text-muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  & .ksp-size__px b {
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
  }

  & .ksp-mark {
    display: inline-block;
    width: 6px;
    height: 6px;
    background: var(--ks-warning);
    border-radius: 50%;
  }

  & .ksp-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 12px;
    margin-top: var(--ks-space-sm);
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-muted);
  }

  & .ksp-legend span {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .ksp-legend i {
    position: static;
    display: inline-block;
    width: 10px;
    height: 8px;
  }

  & i.is-pad {
    background: repeating-linear-gradient(45deg, color-mix(in srgb, var(--ks-primary) 45%, transparent) 0 4px, color-mix(in srgb, var(--ks-primary) 15%, transparent) 4px 8px);
  }

  & i.is-gut {
    background: repeating-linear-gradient(-45deg, color-mix(in srgb, var(--ks-warning) 40%, transparent) 0 4px, color-mix(in srgb, var(--ks-warning) 12%, transparent) 4px 8px);
  }

  & .ksp-tabs {
    margin-top: var(--ks-space-md);
  }

  & .ksp-group {
    margin-top: var(--ks-space-md);
    padding: var(--ks-space-md);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .ksp-group .ksp-row {
    border-color: var(--ks-base-light);
  }

  & .ksp-group .ksp-input {
    background-color: var(--ks-base-light);
  }

  /* The section sketch */
  & .ksp-sketch,
  & .ksp-gaps {
    margin-top: var(--ks-space-md);
    padding: var(--ks-space-lg);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .ksp-sketch__page {
    position: relative;
    overflow: hidden;
    background: ${cA};
    border-radius: 3px;
  }

  & .ksp-sketch__pad,
  & .ksp-sketch__gut {
    position: absolute;
  }

  & .ksp-sketch__pad {
    left: 0;
    right: 0;
  }

  & .ksp-sketch__gut {
    top: 0;
    bottom: 0;
  }

  & .ksp-sketch__pad {
    background: repeating-linear-gradient(45deg, color-mix(in srgb, var(--ks-primary) 45%, transparent) 0 4px, color-mix(in srgb, var(--ks-primary) 15%, transparent) 4px 8px);
  }

  & .ksp-sketch__gut {
    background: repeating-linear-gradient(-45deg, color-mix(in srgb, var(--ks-warning) 40%, transparent) 0 4px, color-mix(in srgb, var(--ks-warning) 12%, transparent) 4px 8px);
  }

  & .ksp-sketch__content {
    position: absolute;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    padding: 0 6px;
    background: var(--ks-neutral-ultra-light);
    border: 1px dashed var(--ks-neutral-semi-light);
    border-radius: 2px;
  }

  & .ksp-sketch__content i,
  & .ksp-gaps__group i {
    display: block;
    height: 4px;
    background: var(--ks-neutral-light);
    border-radius: 2px;
  }

  & .ksp-sketch__content i:first-child,
  & .ksp-gaps__group i:first-child {
    width: 55%;
    height: 6px;
    background: var(--ks-neutral-semi-light);
  }

  /* The gaps, drawn */
  & .ksp-gaps__box {
    display: flex;
    flex-direction: column;
    padding: 6px;
    background: ${cA};
    border-radius: 3px;
  }

  & .ksp-gaps__group {
    display: flex;
    flex-direction: column;
  }

  & .ksp-gaps__space {
    display: block;
    flex: none;
    background: repeating-linear-gradient(45deg, color-mix(in srgb, var(--ks-primary) 45%, transparent) 0 3px, transparent 3px 6px);
  }

  & .ksp-gaps__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }

  & .ksp-gaps__grid i {
    display: block;
    height: 18px;
    background: var(--ks-neutral-light);
    border-radius: 2px;
  }

  /* .builder-tool-actions, edge to edge across the body's padding */



`,uA="kitstarter-framework-layout",pA=()=>{var e;const t=null==(e=window.kitstarter)?void 0:e.layout;return{settings:(null==t?void 0:t.settings)??null,sizeVariables:Boolean(null==t?void 0:t.sizeVariables)}};function mA(){const e=pA().settings;if(e)return YM(e);try{return YM(JSON.parse(localStorage.getItem(uA)??"null"))}catch{return YM(null)}}function hA(){const e=t.useMemo(pA,[]),[n,a]=t.useState(mA),r=lL("layout"),i=oL(n,()=>{const e=pA().settings;return e?YM(e):null}),[o,s]=t.useState("width");LL("layout",e=>e.tab&&s(e.tab));const[l,c]=t.useState(0),[d,u]=t.useState(()=>YM(e.settings).apply.boxSections),[p,m]=t.useState(fb),h=()=>hb().then(()=>m(fb()));t.useEffect(()=>{h()},[]);const f=e=>{a(t=>{const n=e(t);try{localStorage.setItem(uA,JSON.stringify(n))}catch{}return n})},g=e=>f(t=>({...t,apply:{...t.apply,...e}})),v=e=>f(t=>({...t,apply:{...t.apply,boxed:{...t.apply.boxed,...e}}})),b=t.useMemo(()=>function(e,t){return xb(QM(e,t))}(n,e.sizeVariables),[n,e.sizeVariables,l]);if(!gb())return React.createElement(vA,null,React.createElement("p",{className:"kl-note"},"Layout needs Elementor 4. Switch the site to Elementor 4 to generate a layout system."));const y=(e,t,n,a)=>React.createElement("div",{className:"kl-row"},React.createElement("span",{className:"kl-label"},e,n&&React.createElement(Fw,{text:n}),a&&React.createElement(Dw,{onClick:a})),t),k=(e,t,n,a=0,r=!0)=>React.createElement("span",{className:"kl-pair"},React.createElement(Ww,{className:"kl-input",value:e,label:t,min:a,inputMode:"numeric",suffix:r?"px":"",onChange:e=>""!==e&&n(e)})),w=React.createElement("svg",{width:"12",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-label":"Desktop",role:"img"},React.createElement("rect",{x:"2",y:"4",width:"20",height:"13",rx:"2"}),React.createElement("path",{d:"M8 21h8"})),x=React.createElement("svg",{width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-label":"Phone",role:"img"},React.createElement("rect",{x:"7",y:"2",width:"10",height:"20",rx:"2"})),E=b.created+b.updated;return r({changed:i.changed||E>0,edited:i.edited,save:()=>(async(t=!1)=>{try{const a=await ZM(n,e.sizeVariables,n.apply.boxSections!==d);await mz("layout"),i.markSaved(n),u(n.apply.boxSections),c(e=>e+1);const r=[a.created&&`${a.created} variables created`,a.updated&&`${a.updated} updated`,a.resaved.length>0&&`${a.resaved.join(" and ")} resized to the new widths`].filter(Boolean);t||nf("Layout saved",r.join(" · ")||"The layout is saved.",3500)}catch(a){if(t)throw a;nf("Couldn't save the layout",a instanceof Error?a.message:String(a),6e3)}})(!0),discard:()=>f(()=>i.restore())}),React.createElement(vA,null,React.createElement(Uw,{full:!0,ariaLabel:"Layout part",value:o,options:[{value:"width",label:"Width"},{value:"header",label:"Header"},{value:"boxed",label:"Boxed"}],onChange:e=>s(e)}),"width"===o?React.createElement(React.Fragment,null,React.createElement("section",{className:"kl-section"},React.createElement("h6",{className:"kl-section__label"},React.createElement("span",{className:"kl-section__title"},"Website dimensions",React.createElement(Fw,{text:"How wide your content gets, and the screen widths every fluid size moves between — type, spacing and the header height alike."}))),y("Content width",k(n.content,"Content width",e=>f(t=>({...t,content:Math.max(e,t.minWidth+1)})),320),"--site-width: how wide content gets (--site-width-safe keeps the gutter on smaller screens). At this screen width and wider, every fluid size is its desktop value.",1280!==n.content?()=>f(e=>({...e,content:Math.max(1280,e.minWidth+1)})):void 0),y("Minimum width",k(n.minWidth,"Minimum width",e=>f(t=>({...t,minWidth:Math.min(e,t.content-1)})),200),"At this screen width and narrower, every fluid size is its phone value. In between, sizes move smoothly.",360!==n.minWidth?()=>f(e=>({...e,minWidth:Math.min(360,e.content-1)})):void 0),React.createElement("div",{className:"kl-list"},qM.map(e=>React.createElement("div",{className:"kl-width",key:e},React.createElement("span",{className:"kl-width__name"},"width-",e),React.createElement("span",{className:"kl-width__bar","aria-hidden":!0},React.createElement("i",{style:{width:`${e}%`}})),React.createElement("span",{className:"kl-width__px"},Math.round(n.content*e/100)))))),React.createElement("section",{className:"kl-section"},y("Box section content",React.createElement(_w,{checked:n.apply.boxSections,label:"Box section content",onChange:e=>g({boxSections:e})}),"The Flexbox or Div block directly inside every section stops at the content width, in the middle; the section's background still runs full width. To make one wider, give it a Max width in its Style tab (none for full width).",!0!==n.apply.boxSections?()=>g({boxSections:!0}):void 0),(()=>{const e=.15625,t=n.apply.boxSections?Math.min(n.content*e,275):275;return React.createElement("div",{className:"kl-sketch","aria-hidden":!0},React.createElement("div",{className:"kl-site",style:{height:86}},React.createElement("div",{className:"kl-site__section"}),React.createElement("div",{className:"kl-site__content",style:{width:t}},React.createElement("div",{className:"kl-lines"},React.createElement("i",null),React.createElement("i",null),React.createElement("i",{style:{width:"80%"}})))),React.createElement("div",{className:"kl-legend"},React.createElement("span",null,React.createElement("i",{className:"is-section"})," Section, full width"),React.createElement("span",null,"Dashed: its content, ",n.apply.boxSections?`${n.content}px wide in the middle`:"as wide as the section"),React.createElement("span",null,"on a 1920px screen")))})())):"header"===o?React.createElement("section",{className:"kl-section"},React.createElement("h6",{className:"kl-section__label"},React.createElement("span",{className:"kl-section__title"},"Header",React.createElement(Fw,{text:"Tell Kitstarter how tall your header is, so a sticky or see-through header never covers content"}))),y("Header height",React.createElement("span",{className:"kl-pair"},w,k(n.header.desk,"Desktop header height",e=>f(t=>({...t,header:{...t.header,desk:e}})),0,!1),x,k(n.header.mob,"Phone header height",e=>f(t=>({...t,header:{...t.header,mob:e}})))),"--header-height: your header's height on desktop and on phone",80!==n.header.desk||64!==n.header.mob?()=>f(e=>({...e,header:{desk:80,mob:64}})):void 0),y("Offset anchor links",React.createElement(_w,{checked:n.apply.anchors,label:"Offset anchor links",onChange:e=>g({anchors:e})}),"A link to #pricing scrolls so the section starts below the header, not hidden under it",!1!==n.apply.anchors?()=>g({anchors:!1}):void 0),y("Offset page content",React.createElement(_w,{checked:n.apply.offset,label:"Offset page content",onChange:e=>g({offset:e})}),"Only for a header that sits over the page (fixed or see-through): the content of the page's first section moves down below it, while its background still runs under the header. Add the class content-offset--off to a page's first section to leave that page alone.",!1!==n.apply.offset?()=>g({offset:!1}):void 0),(()=>{const e=.42*n.header.desk,{anchors:t,offset:a}=n.apply;return React.createElement("div",{className:"kl-sketch","aria-hidden":!0},React.createElement("div",{className:"kl-site",style:{height:150}},React.createElement("div",{className:"kl-site__header",style:{height:e}},React.createElement("b",null,"Logo"),React.createElement("span",null,"Menu")),a&&React.createElement("i",{className:"kl-hatch kl-hatch--warn",style:{top:0,height:e}}),React.createElement("div",{className:"kl-site__target",style:{top:t?e+6:6}},React.createElement("small",null,"#pricing"),React.createElement("div",{className:"kl-lines"},React.createElement("i",null),React.createElement("i",null))),t&&React.createElement("i",{className:"kl-hatch",style:{top:e,height:6,left:10,right:10}})),React.createElement("div",{className:"kl-legend"},React.createElement("span",null,"After clicking a link to #pricing"),React.createElement("span",null,t?"Offset: the section starts below the header":"Without the offset, the header covers its top")))})()):(()=>{const e=n.apply.boxed;return React.createElement("section",{className:"kl-section"+(e.on?"":" is-off")},React.createElement("h6",{className:"kl-section__label"},React.createElement("span",{className:"kl-section__title"},"Boxed layout",React.createElement(Fw,{text:"The whole site sits in a box, with the page's background around it"})),React.createElement(_w,{checked:e.on,label:"Boxed layout",onChange:e=>v({on:e})})),React.createElement("div",{className:"kl-section__body"},y("Box width",k(e.width,"Box width",e=>v({width:e}),320),"The site stops at this width; wider screens show the background around it",1440!==e.width?()=>v({width:1440}):void 0),y("Top margin",k(e.top,"Top margin",e=>v({top:e})),"Space above the box",24!==e.top?()=>v({top:24}):void 0),y("Corner radius",k(e.radius,"Corner radius",e=>v({radius:e})),void 0,12!==e.radius?()=>v({radius:12}):void 0),y("Shadow",React.createElement(Yw,{value:e.shadow,options:JM.map(e=>({...e})),onChange:e=>v({shadow:e}),label:"Shadow"}),void 0,"soft"!==e.shadow?()=>v({shadow:"soft"}):void 0),y("Background",React.createElement(ix,{value:e.bg,options:p,onChange:e=>v({bg:e}),emptyLabel:"Theme default",label:"Background",onOpen:h}),"The page behind the box: one of your colours",""!==e.bg?()=>v({bg:""}):void 0),(()=>{var e;const t=n.apply.boxed,a=.15625,r=null==(e=p.find(e=>e.name===t.bg))?void 0:e.value;return React.createElement("div",{className:"kl-sketch","aria-hidden":!0},React.createElement("div",{className:"kl-site",style:{height:130,background:t.on&&r?r:void 0}},React.createElement("div",{className:"kl-site__box"+(t.on?` is-${t.shadow}`:""),style:{top:t.on?t.top*a*2:0,width:t.on?Math.min(t.width*a,300):"100%",borderRadius:t.on?`${t.radius/2}px ${t.radius/2}px 0 0`:0}},React.createElement("div",{className:"kl-site__bar"}),React.createElement("div",{className:"kl-lines",style:{padding:8}},React.createElement("i",null),React.createElement("i",null),React.createElement("i",{style:{width:"70%"}})))),React.createElement("div",{className:"kl-legend"},React.createElement("span",null,t.on?`The site, ${t.width}px wide, on a 1920px screen`:"Boxed layout is off: the site fills the screen")))})()))})())}const fA='ui-monospace, "SF Mono", Menlo, monospace',gA="#f4f5f7",vA=qh.div`
  display: flex;
  flex-direction: column;
  /* .builder-tool-body */
  gap: var(--ks-space-sm);
  flex: 1 0 auto;
  padding: var(--ks-space-md);

  & .kl-note {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .kl-section {
    ${nL}
  }

  & .kl-section.is-off .kl-section__body {
    opacity: 0.45;
    pointer-events: none;
  }

  & .kl-section__label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    margin: 0 0 var(--ks-space-sm);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kl-section__title {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  /* .builder-control-row */
  & .kl-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 32px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kl-section__label + .kl-row,
  & .kl-section__label + .kl-section__body > .kl-row:first-child,
  & .kl-section > .kl-row:first-child {
    padding-top: 0;
  }

  & .kl-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  & .kl-label {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    min-width: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }

  & .kl-input {
    ${aL}
  }

  & .kl-input:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .kl-input:focus {
    border-color: var(--ks-primary);
  }

  & .kl-pair {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .kl-pair svg {
    flex: none;
  }

  /* The widths, drawn */
  & .kl-list {
    margin-top: var(--ks-space-md);
    padding: 2px var(--ks-space-md);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .kl-width {
    display: grid;
    grid-template-columns: 64px 1fr 40px;
    align-items: center;
    gap: var(--ks-space-md);
    min-height: 24px;
    border-bottom: 1px solid var(--ks-base-light);
  }

  & .kl-width:last-child {
    border-bottom: none;
  }

  & .kl-width__name {
    font-family: ${fA};
    font-size: 10.5px;
    color: var(--ks-text-muted);
  }

  & .kl-width__bar {
    height: 8px;
    overflow: hidden;
    background: var(--ks-base-light);
    border-radius: 2px;
  }

  & .kl-width__bar i {
    display: block;
    height: 100%;
    background: color-mix(in srgb, var(--ks-primary) 70%, transparent);
  }

  & .kl-width__px {
    font-family: ${fA};
    font-size: 10.5px;
    text-align: right;
    color: var(--ks-neutral-light);
    font-variant-numeric: tabular-nums;
  }

  & .kl-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 12px;
    margin-top: var(--ks-space-sm);
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-muted);
  }

  & .kl-legend span {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .kl-legend i.is-section {
    display: inline-block;
    width: 10px;
    height: 8px;
    background: var(--ks-neutral-light);
    border-radius: 2px;
  }

  /* Sketches of a page */
  & .kl-sketch {
    margin-top: var(--ks-space-md);
    padding: var(--ks-space-lg);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .kl-site {
    position: relative;
    overflow: hidden;
    background: ${gA};
    border-radius: 3px;
  }

  & .kl-site__section {
    position: absolute;
    inset: 10px 0;
    background: var(--ks-neutral-light);
    opacity: 0.45;
  }

  & .kl-site__content {
    position: absolute;
    top: 22px;
    bottom: 22px;
    left: 50%;
    padding: 6px;
    background: ${gA};
    border: 1px dashed var(--ks-neutral-semi-light);
    border-radius: 2px;
    transform: translateX(-50%);
  }

  & .kl-lines {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  & .kl-lines i {
    display: block;
    height: 4px;
    background: var(--ks-neutral-light);
    border-radius: 2px;
  }

  & .kl-lines i:first-child {
    width: 50%;
    height: 6px;
    background: var(--ks-neutral-semi-light);
  }

  & .kl-site__header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 8px;
    font-size: 8px;
    color: ${gA};
    background: var(--ks-base-ultra-light);
  }

  & .kl-site__target {
    position: absolute;
    left: 10px;
    right: 10px;
    padding: 6px;
    background: ${gA};
    border: 1px dashed var(--ks-neutral-semi-light);
    border-radius: 2px;
  }

  & .kl-site__target small {
    display: block;
    margin-bottom: 4px;
    font-size: 8px;
    color: var(--ks-neutral-semi-light);
  }

  & .kl-hatch {
    position: absolute;
    left: 0;
    right: 0;
    z-index: 1;
    background: repeating-linear-gradient(45deg, color-mix(in srgb, var(--ks-primary) 45%, transparent) 0 4px, color-mix(in srgb, var(--ks-primary) 15%, transparent) 4px 8px);
  }

  & .kl-hatch--warn {
    background: repeating-linear-gradient(-45deg, color-mix(in srgb, var(--ks-warning) 50%, transparent) 0 4px, color-mix(in srgb, var(--ks-warning) 15%, transparent) 4px 8px);
  }

  & .kl-site__box {
    position: absolute;
    bottom: 0;
    left: 50%;
    overflow: hidden;
    background: ${gA};
    transform: translateX(-50%);
  }

  & .kl-site__box.is-soft {
    box-shadow: 0 6px 18px -6px color-mix(in srgb, var(--ks-base-dark) 55%, transparent);
  }

  & .kl-site__box.is-strong {
    box-shadow: 0 10px 26px -4px var(--ks-base-dark);
  }

  & .kl-site__bar {
    height: 16px;
    background: var(--ks-base-ultra-light);
  }

  /* .builder-tool-actions, edge to edge across the body's padding */



`,bA="kitstarter-framework-forms",yA=["text-xs","text-s","text-m","text-l","text-xl"],kA=["space-xs","space-s","space-m","space-l","space-xl"],wA=[{value:"outlined",label:"Outlined"},{value:"filled",label:"Filled"},{value:"underline",label:"Underline"}],xA=[{value:"none",label:"None"},{value:"soft",label:"Soft"},{value:"medium",label:"Medium"},{value:"strong",label:"Strong"}],EA={none:"none",soft:"0 6px 18px rgb(15 23 42 / 0.08)",medium:"0 12px 32px rgb(15 23 42 / 0.12)",strong:"0 20px 48px rgb(15 23 42 / 0.2)"},_A={"text-xs":13,"text-s":14,"text-m":16,"text-l":19,"text-xl":23,"space-xs":13,"space-s":20,"space-m":30,"space-l":45,"space-xl":68};function RA(){var e,t;const n=null==(t=null==(e=window.kitstarter)?void 0:e.forms)?void 0:t.settings;if(n)return $T(n);try{return $T(JSON.parse(localStorage.getItem(bA)??"null"))}catch{return $T(null)}}function SA(e){const t=Jb();return t.includes(e)||!e?t:[...t,e]}function CA(e){var t,n;const a=Ib(),r=a.variants[e];if(r)return r;const i=e.match(/^(.+)-(light|dark)$/);return i&&(null==(n=null==(t=a.variants[i[1]])?void 0:t.versions)?void 0:n[i[2]])||null}function $A(){const[e,n]=t.useState(RA),a=lL("forms"),r=oL(e,()=>{var e,t;const n=null==(t=null==(e=window.kitstarter)?void 0:e.forms)?void 0:t.settings;return n?$T(n):null}),[i,o]=t.useState("form"),[s,l]=t.useState("pair"),[c,d]=t.useState(""),u=e=>{o(e),l(NA[e]),d("")};LL("forms",e=>e.tab&&u(e.tab));const[p,m]=t.useState(250),[h,f]=t.useState(fb),g=()=>hb().then(()=>f(fb()));t.useEffect(()=>{g()},[]);const v=t.useMemo(()=>{const e={};for(const[t,n]of yb())e[t]=n.value;return e},[h]),b=e=>{var t;return sx(e)?(null==(t=h.find(t=>t.name===e))?void 0:t.value)??v[e]??"transparent":e},y=e=>{var t;return sx(e)?(null==(t=h.find(t=>t.name===e))?void 0:t.value)??v[e]??CT[e]??"transparent":e},k=e=>sx(e)?v[e]??`${_A[e]??16}px`:e,w=e=>{n(t=>{const n=e(t);try{localStorage.setItem(bA,JSON.stringify(n))}catch{}return n})},x=(e,t)=>w(n=>({...n,[e]:{...n[e],...t}}));if(!gb())return React.createElement(OA,null,React.createElement("p",{className:"kf-note"},"Forms need Elementor 4. Switch the site to Elementor 4 to style its forms."));const E={fields:{look:"outlined",height:44,padX:14,radius:8,border:1,size:"text-m",bg:"white",fill:"neutral-ultra-light",text:"neutral-ultra-dark",placeholder:"neutral-semi-light",line:"neutral-light",focus:"primary",ring:!0,invalid:"danger"},labels:{size:"text-s",weight:"500",color:"neutral-dark",gap:6,hide:!1},choices:{accent:"primary",tick:"white",size:18,radius:4,mark:65},file:{field:!0,btnBg:"primary-ultra-light",btnText:"primary"},button:{style:"primary",outline:!1,full:!1,lineHeight:""},form:{gap:"space-s",padding:"",box:!1,bg:"white",border:1,line:"neutral-light",radius:12,shadow:"soft"},messages:{successBg:"success-ultra-light",successText:"success-dark",errorBg:"danger-ultra-light",errorText:"danger-dark",padding:14,radius:8,size:"text-s",align:"left"}},R=(t,n)=>e[t][n],S=(e,t,n)=>x(e,{[t]:n}),C=(e,t)=>E[e][t],$=(e,t,n,a)=>React.createElement("div",{className:"kf-row"},React.createElement("span",{className:"kf-label"},e,n&&React.createElement(Fw,{text:n}),a&&React.createElement(Dw,{onClick:a})),t),N=(e,t)=>R(e,t)!==C(e,t)?()=>S(e,t,C(e,t)):void 0,T=(e,t,n,a)=>$(e,React.createElement(vx,{className:"kf-input",value:R(t,n),label:e,onChange:e=>S(t,n,e)}),a,N(t,n)),M=(e,t,n,a=!1)=>React.createElement(fx,{value:R(e,t),options:h,onChange:n=>S(e,t,n),label:n,resolve:a?y:b,onOpen:g,extra:[{value:"transparent",label:"transparent",swatch:null}],missingLabel:e=>a&&CT[e]?`${e} · built-in`:`${e} (not made)`}),z=(e,t,n,a,r=[])=>React.createElement(gx,{value:R(e,t),options:[...r,...n.map(e=>({value:e,label:v[e]?e:`${e} · not saved yet`}))],onChange:n=>S(e,t,n),label:a,resolve:k}),L=(e,t)=>React.createElement("h6",{className:"kf-section__label"},React.createElement("span",{className:"kf-section__title"},e,React.createElement(Fw,{text:t}))),A=(e,t,n)=>React.createElement("section",{className:"kf-section"+(c===e?" is-showing":""),"data-spot":t,"data-part":e},n),O=(e,t)=>React.createElement("div",{className:"kf-spot","data-spot":e},t),P=e=>{var t,n,a,r;const i=e.target,o=null==(n=null==(t=i.closest)?void 0:t.call(i,"[data-spot]"))?void 0:n.getAttribute("data-spot"),u=(null==(r=null==(a=i.closest)?void 0:a.call(i,"[data-part]"))?void 0:r.getAttribute("data-part"))??"";o&&o!==s&&l(o),u!==c&&d(u)};return a({changed:r.changed,edited:r.edited,save:()=>(async(t=!1)=>{try{await NT(e),await mz("forms"),r.markSaved(e),t||nf("Forms saved","Every Elementor 4 form on the site now uses this look.",3500)}catch(n){if(t)throw n;nf("Couldn't save the forms",n instanceof Error?n.message:String(n),6e3)}})(!0),discard:()=>w(()=>r.restore())}),React.createElement(OA,null,(()=>{var t,n,a,r,i;const o=e.fields,l=e.labels,c=e.button,d=e.form,u=ux,h=`height:${u(o.height)};padding:0 ${u(o.padX)};font-size:${k(o.size)};color:${b(o.text)};background:${"filled"===o.look?b(o.fill):"underline"===o.look?"transparent":b(o.bg)};`+("underline"===o.look?`border:0;border-bottom:${u(o.border)} solid ${b(o.line)};border-radius:0;`:`border:${u(o.border)} solid ${"filled"===o.look?"transparent":b(o.line)};border-radius:${u(o.radius)};`),f=l.hide?"position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)":`display:block;font-size:${k(l.size)};font-weight:${l.weight};color:${b(l.color)};margin-bottom:${u(l.gap)}`,g=CA(c.style),v=b((null==g?void 0:g.normal.bg)??c.style),w=b((null==g?void 0:g.normal.fg)??"white"),x=b((null==g?void 0:g.outline.border)??c.style),E=b((null==g?void 0:g.outline.fg)??c.style),R=b((null==g?void 0:g.hover.bg)??`${c.style}-hover`),S=b((null==g?void 0:g.hover.fg)??"white"),C=b((null==g?void 0:g.outline.hoverFg)??"white"),$="underline"===o.look?"0":"number"==typeof o.radius?`${Math.max(0,o.radius-4)}px`:`max(0px, calc(${o.radius} - 4px))`,N=o.ring?`box-shadow:0 0 0 3px color-mix(in srgb, ${b(o.focus)} 25%, transparent);`:"",T=null==(n=null==(t=window.kitstarter)?void 0:t.buttons)?void 0:n.base,M=`padding:${(null==T?void 0:T.paddingBlock)??".75em"} ${(null==T?void 0:T.paddingInline)??"1.25em"};line-height:${""===c.lineHeight?(null==T?void 0:T.lineHeight)??"1":c.lineHeight};font-size:${k(o.size)};font-weight:500;white-space:nowrap;border-radius:${(null==(i=null==(r=null==(a=window.kitstarter)?void 0:a.buttons)?void 0:r.base)?void 0:i.radius)??"8px"};border:1px solid ${c.outline?x:b((null==g?void 0:g.normal.border)??c.style)};background:${c.outline?"transparent":v};color:${c.outline?E:w};`+(c.full?"width:100%":"justify-self:start"),z=d.box?`background:${b(d.bg)};border:${u(d.border)} solid ${b(d.line)};border-radius:${u(d.radius)};box-shadow:${EA[d.shadow]};`:"",L=""===d.padding?"20px":"0"===d.padding?"0":k(d.padding),A=(e="",t="")=>`<input type="email"${e?` class="${e}"`:""} placeholder="you@example.com"${t?` value="${t}"`:""}>`,O=e=>`${e}<button type="submit">Subscribe</button>`,P={pair:()=>O(A()),focus:()=>A("focus"),invalid:()=>A("bad","jane@"),file:()=>'<div class="file"><span>Choose file</span>No file chosen</div>',messages:()=>'<div class="msg ok">Your submission was successful.</div><div class="msg no">Your submission failed because of an error.</div>',labels:()=>O(`<label><span style="${f}">Email</span>${A()}</label>`),choices:()=>'<div class="choices"><label><input type="checkbox" checked> Newsletter</label><label><input type="radio" name="by" checked> Email</label><label><input type="radio" name="by"> Phone</label></div>'},j=d.box&&MA.includes(s),F=("pair"===s||"labels"===s)&&!c.full,B=`<!doctype html><html><head><meta charset="utf-8"><style>\n      html,body{margin:0;background:${j?LA:zA};font:16px/1.5 Inter, system-ui, -apple-system, "Segoe UI", sans-serif;color:#1d1d22;overflow:hidden}\n      body{padding:12px}\n      form{display:grid;grid-template-columns:${F?"minmax(0,1fr) auto":"minmax(0,1fr)"};align-items:end;gap:${"messages"===s?"8px":k(d.gap)};padding:${j?L:"0"};zoom:.8;${j?z:""}}\n      input{box-sizing:border-box;width:100%;min-width:0;font-family:inherit;outline:none;${h}}\n      ::placeholder{color:${b(o.placeholder)};opacity:1}\n      input:focus,.focus{border-color:${b(o.focus)};${N}}\n      input:user-invalid,.bad{border-color:${y(o.invalid)}}\n      .file{box-sizing:border-box;display:flex;align-items:center;gap:10px;font-size:${k(o.size)};color:${b(o.text)};${e.file.field?`${h}padding:4px;`:"height:36px;border:1px solid #d6d5d5;border-radius:4px;padding:4px;"}}\n      .file span{display:grid;place-items:center;height:100%;padding:0 14px;border-radius:${$};font-weight:500;color:${b(e.file.btnText)};background:${b(e.file.btnBg)}}\n      .msg{padding:${u(e.messages.padding)};border-radius:${u(e.messages.radius)};font-size:${k(e.messages.size)};text-align:${e.messages.align}}\n      .msg.ok{background:${y(e.messages.successBg)};color:${y(e.messages.successText)}}\n      .msg.no{background:${y(e.messages.errorBg)};color:${y(e.messages.errorText)}}\n      .choices{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:20px;font-size:${k(o.size)};color:${b(o.text)}}\n      .choices label{display:flex;align-items:center;gap:8px}\n      .choices input{all:revert;appearance:none;display:grid;place-items:center;width:${u(e.choices.size)};height:${u(e.choices.size)};margin:0;background:${b("white")};color:${b(e.choices.tick)};border:${"number"==typeof o.border?`${Math.max(1,o.border)}px`:`max(1px, ${o.border})`} solid ${b(o.line)}}\n      .choices input[type=checkbox]{border-radius:${u(e.choices.radius)}}\n      .choices input[type=radio]{border-radius:50%}\n      .choices input:checked{background:${b(e.choices.accent)};border-color:${b(e.choices.accent)}}\n      .choices input[type=checkbox]:checked::before{content:"";width:${e.choices.mark}%;height:${e.choices.mark}%;background:currentColor;clip-path:polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%)}\n      .choices input[type=radio]:checked::before{content:"";width:${e.choices.mark}%;height:${e.choices.mark}%;border-radius:50%;background:currentColor}\n      button{font-family:inherit;${M}}\n      button:hover{cursor:pointer;background:${c.outline?x:R};border-color:${c.outline?x:b((null==g?void 0:g.hover.border)??`${c.style}-hover`)};color:${c.outline?C:S}}\n      .choices input{cursor:pointer}\n    </style></head><body><form novalidate onsubmit="return false">${P[s]()}</form></body></html>`;return React.createElement("div",{className:"kf-preview"},React.createElement("div",{className:"kf-frame-scroll",style:{height:AA,background:j?LA:zA}},React.createElement("span",{className:"kf-showing"},TA[s]),React.createElement("iframe",{className:"kf-frame",title:"Sample form",srcDoc:B,style:{height:p},onLoad:e=>{var t;return m((null==(t=e.currentTarget.contentDocument)?void 0:t.body.scrollHeight)??250)}})))})(),React.createElement(Uw,{full:!0,ariaLabel:"Form part",value:i,options:[{value:"form",label:"Form"},{value:"fields",label:"Fields"},{value:"labels",label:"Labels"},{value:"choices",label:"Choices"}],onChange:e=>u(e)}),React.createElement("div",{className:"kf-parts",onPointerOver:P,onFocus:P},"fields"===i?(()=>{const t=e.fields;return React.createElement(React.Fragment,null,A("fields","pair",React.createElement(React.Fragment,null,L("Fields","Inputs, textareas and selects — and the date and time fields"),React.createElement("div",{className:"kf-look"},React.createElement(Uw,{full:!0,ariaLabel:"Field look",value:t.look,options:wA,onChange:e=>x("fields",{look:e})})),T("Height","fields","height","Inputs and selects; a textarea starts at 1.6 times this"),T("Padding","fields","padX","Left and right, inside the field"),$("Text size",z("fields","size",yA,"Text size"),"One of your text sizes from Typography, or your own",N("fields","size")),"underline"!==t.look&&T("Corner radius","fields","radius"),T("Border","fields","border"),React.createElement("p",{className:"kf-sub"},"Colours"),"outlined"===t.look&&$("Background",M("fields","bg","Field background"),void 0,N("fields","bg")),"filled"===t.look&&$("Background",M("fields","fill","Field fill"),"The fill of a Filled field — its own colour, so Outlined keeps its background",N("fields","fill")),$("Text",M("fields","text","Field text"),void 0,N("fields","text")),$("Placeholder",M("fields","placeholder","Placeholder"),void 0,N("fields","placeholder")),"filled"!==t.look&&$("Border",M("fields","line","Border colour"),void 0,N("fields","line")),O("focus",React.createElement(React.Fragment,null,$("Focus",M("fields","focus","Focus colour"),"The border while someone types in a field",N("fields","focus")),$("Focus ring",React.createElement(_w,{checked:t.ring,label:"Focus ring",onChange:e=>x("fields",{ring:e})}),"A soft glow in the focus colour — easy to see for keyboard users",N("fields","ring")))),O("invalid",$("Invalid",M("fields","invalid","Invalid colour",!0),"The border of a field that isn't filled in right, once someone has left it — like the email above",N("fields","invalid"))))),A("file","file",React.createElement(React.Fragment,null,L("File upload","Elementor Pro's File upload field"),$("Field look",React.createElement(_w,{checked:e.file.field,label:"File field look",onChange:e=>x("file",{field:e})}),"The same height, border, corners and colours as your other fields",N("file","field")),$("Button background",M("file","btnBg","Choose file button background"),void 0,N("file","btnBg")),$("Button text",M("file","btnText","Choose file button text"),void 0,N("file","btnText")))))})():"labels"===i?(()=>{const t=e.labels;return A("labels","labels",React.createElement(React.Fragment,null,L("Labels","The text above each field"),$("Text size",z("labels","size",yA,"Label size"),void 0,N("labels","size")),$("Weight",React.createElement(Yw,{value:t.weight,options:["300","400","500","600","700"].map(e=>({value:e})),onChange:e=>x("labels",{weight:e}),label:"Label weight"}),void 0,N("labels","weight")),$("Colour",M("labels","color","Label colour"),void 0,N("labels","color")),T("Space below","labels","gap","Between a label and its field"),$("Hide labels",React.createElement(_w,{checked:t.hide,label:"Hide labels",onChange:e=>x("labels",{hide:e})}),"Hidden on screen but kept for screen readers — for forms that use placeholders instead. The text beside a checkbox or radio always shows.",N("labels","hide"))))})():"choices"===i?A("choices","choices",React.createElement(React.Fragment,null,L("Checkboxes & radios","Elementor draws its own boxes and dots; these set their colours and size. The border is the fields' border colour."),$("Checked colour",M("choices","accent","Checked colour"),"A checked box or radio fills with this; hovering shows it on the border",N("choices","accent")),$("Tick colour",M("choices","tick","Tick colour"),"The tick in a checked box and the dot in a checked radio",N("choices","tick")),T("Size","choices","size"),T("Corner radius","choices","radius","Checkboxes only — radios stay round"),$("Tick size",React.createElement(Ww,{className:"kf-input",value:e.choices.mark,label:"Tick size",min:10,max:100,inputMode:"numeric",suffix:"%",onChange:e=>""!==e&&x("choices",{mark:e})}),"The tick in a checked box and the dot in a checked radio, as a part of the box",N("choices","mark")))):(()=>{var t,n,a;const r=e.form,i=e.button,o=e.messages;return React.createElement(React.Fragment,null,A("formbox","pair",React.createElement(React.Fragment,null,L("Form box","The form itself: the space inside it, between its fields, and a box around it"),$("Box",React.createElement(_w,{checked:r.box,label:"Form box",onChange:e=>x("form",{box:e})}),"A background, border, corners and shadow around every form",N("form","box")),r.box&&$("Background",M("form","bg","Form background"),void 0,N("form","bg")),r.box&&T("Border","form","border"),r.box&&$("Border colour",M("form","line","Form border colour"),void 0,N("form","line")),r.box&&T("Corner radius","form","radius"),r.box&&$("Shadow",React.createElement(Yw,{value:r.shadow,options:xA,onChange:e=>x("form",{shadow:e}),label:"Form shadow"}),void 0,N("form","shadow")),$("Padding",z("form","padding",kA,"Form padding",[{value:"",label:"Elementor's (20px)"},{value:"0",label:"none"}]),"The space inside every form, around its fields",N("form","padding")),$("Space between fields",z("form","gap",kA,"Space between fields"),"The gap in every form, from your space sizes or your own",N("form","gap")))),A("button","pair",React.createElement(React.Fragment,null,L("Submit button","Looks like your buttons from Buttons & links"),$("Style",React.createElement(Yw,{value:i.style,options:SA(i.style).map(e=>{var t;return{value:e,label:rb(e),swatch:b((null==(t=CA(e))?void 0:t.normal.bg)??e)}}),onChange:e=>x("button",{style:e}),label:"Submit button style"}),"The look every form's submit button has, from Buttons & links. A submit button can pick its own in Elementor, under Button style",N("button","style")),$("Outline",React.createElement(_w,{checked:i.outline,label:"Outline",onChange:e=>x("button",{outline:e})}),void 0,N("button","outline")),$("Full width",React.createElement(_w,{checked:i.full,label:"Full width",onChange:e=>x("button",{full:e})}),void 0,N("button","full")),$("Line height",React.createElement(Ww,{className:"kf-input",value:"number"==typeof i.lineHeight?i.lineHeight:"",placeholder:String((null==(a=null==(n=null==(t=window.kitstarter)?void 0:t.buttons)?void 0:n.base)?void 0:a.lineHeight)??"1"),clearable:!0,min:.5,max:5,step:.1,label:"Submit button line height",onChange:e=>x("button",{lineHeight:e})}),"Empty follows Buttons & links. 1 keeps the button snug; 1.4 gives the text more room",N("button","lineHeight")))),A("messages","messages",React.createElement(React.Fragment,null,L("Messages","What a form shows after sending: the success message, or the error message if it fails. Elementor decides when they appear."),React.createElement("p",{className:"kf-sub"},"Success"),$("Background",M("messages","successBg","Success background",!0),void 0,N("messages","successBg")),$("Text",M("messages","successText","Success text",!0),void 0,N("messages","successText")),React.createElement("p",{className:"kf-sub"},"Error"),$("Background",M("messages","errorBg","Error background",!0),void 0,N("messages","errorBg")),$("Text",M("messages","errorText","Error text",!0),void 0,N("messages","errorText")),React.createElement("p",{className:"kf-sub"},"Both"),$("Text size",z("messages","size",yA,"Message text size"),void 0,N("messages","size")),$("Align",React.createElement(Uw,{ariaLabel:"Message alignment",value:o.align,options:[{value:"left",label:"Left"},{value:"center",label:"Centre"}],onChange:e=>x("messages",{align:e})}),void 0,N("messages","align")),T("Padding","messages","padding"),T("Corner radius","messages","radius"))))})()))}const NA={form:"pair",fields:"pair",labels:"labels",choices:"choices"},TA={pair:"Field & button",focus:"Focus",invalid:"Invalid",file:"File upload",messages:"Messages",labels:"Label",choices:"Choices"},MA=["pair","focus","invalid","labels"],zA="#ffffff",LA="#f4f4f6",AA=112,OA=qh.div`
  display: flex;
  flex-direction: column;
  /* .builder-tool-body */
  gap: var(--ks-space-sm);
  flex: 1 0 auto;
  padding: var(--ks-space-md);

  & .kf-note {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  /* The sample form, held under the header */
  & .kf-preview {
    ${tL}
  }

  /* A part shorter than the box sits in its middle; a taller one scrolls from its top. */
  & .kf-frame-scroll {
    position: relative;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    overscroll-behavior: contain;
    border-radius: var(--ks-radius-md);
    background: ${zA};
  }

  & .kf-frame {
    display: block;
    flex: none;
    width: 100%;
    margin-block: auto;
    border: 0;
    background: ${zA};
  }

  & .kf-section {
    ${nL}
    box-shadow: inset 0 0 0 1px transparent;
    transition: box-shadow 0.15s;
  }

  /* The section whose part the sample shows */
  & .kf-section.is-showing {
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ks-primary) 45%, transparent);
  }

  & .kf-parts {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-sm);
  }

  & .kf-spot {
    display: contents;
  }

  /* What the sample shows, in its corner. On the sample's white page, so in page colours. */
  & .kf-showing {
    position: absolute;
    top: 6px;
    right: 6px;
    z-index: 1;
    padding: 1px 6px;
    border-radius: 4px;
    font-size: 10px;
    line-height: 1.5;
    color: #6b6b74;
    background: rgba(20, 20, 30, 0.06);
    pointer-events: none;
  }

  & .kf-section__label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    margin: 0 0 var(--ks-space-sm);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kf-section__title {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .kf-look {
    margin-bottom: var(--ks-space-xs);
  }

  & .kf-sub {
    margin: var(--ks-space-md) 0 2px;
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--ks-text-muted);
  }

  /* .builder-control-row */
  & .kf-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 32px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kf-section__label + .kf-row,
  & .kf-section > .kf-row:first-child {
    padding-top: 0;
  }

  & .kf-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  & .kf-label {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    min-width: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }

  & .kf-input {
    ${aL}
  }

  & .kf-input:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .kf-input:focus {
    border-color: var(--ks-primary);
  }


  /* .builder-tool-actions, edge to edge across the body's padding */


`,PA=()=>{var e,t;return(null==(t=null==(e=window.kitstarter)?void 0:e.classes)?void 0:t.settings)??null};function jA(){const e=PA();if(e)return tz(e);try{return tz(JSON.parse(localStorage.getItem(ez)??"null"))}catch{return tz(null)}}const FA=[{title:"Layout",groups:[{id:"width",label:"Width",hint:"width--50 is max-width: var(--width-50) — a part of the content width",prefix:e=>e.startsWith("width--")}]},{title:"Spacing",groups:[{id:"section",label:"Section padding",hint:"section--l: top and bottom section-space-l, sides the gutter",prefix:e=>/^section--[a-z]+$/.test(e)},{id:"bridges",label:"Section bridges",hint:"section--l-to-m: section-space-l on desktop down to section-space-m on a phone",prefix:e=>/^section--[a-z]+-to-/.test(e)}]},{title:"Typography",groups:[{id:"text",label:"Text size",hint:"text--l is font-size: var(--text-l)",prefix:e=>/^text--(xs|s|m|l|xl|xxl)$/.test(e)},{id:"headings",label:"Heading size",hint:"h4 is font-size: var(--h4) — an h2 that should look like an h4 gets h4; the rest of the heading look is already global",prefix:e=>/^h[1-6]$/.test(e)},{id:"textColour",label:"Text colour",hint:"text--primary is color: var(--primary) — every shade of each colour picked",prefix:e=>e.startsWith("text--")&&!/^text--(xs|s|m|l|xl|xxl)$/.test(e)}]},{title:"Colours",groups:[{id:"bg",label:"Background",hint:"bg--primary-light is background-color: var(--primary-light) — every shade of each colour picked",prefix:e=>e.startsWith("bg--")}]},{title:"Radius & Borders",groups:[{id:"radius",label:"Radius",hint:"radius--m is border-radius: var(--radius-m)",prefix:e=>e.startsWith("radius--")}]}];function BA(){var e,n,a,r;const[i,o]=t.useState(jA),s=lL("classes"),l=oL(i,()=>tz(PA()));if(!gb())return React.createElement(DA,null,React.createElement("p",{className:"kcl-note"},"Classes need Elementor 4. Switch the site to Elementor 4 to make them."));const c=e=>o(t=>{const n=e(t);try{localStorage.setItem(ez,JSON.stringify(n))}catch{}return n});s({changed:l.changed,edited:l.edited,save:()=>(async(e=!1)=>{try{const t=await sz(i);await mz("classes"),l.markSaved(i),t.taken.length?nf("Some names were taken",`The site already has its own ${t.taken.slice(0,4).join(", ")}${t.taken.length>4?"…":""} — left as they are.`,7e3):e||nf("Classes saved",[t.made&&`${t.made} made`,t.removed&&`${t.removed} removed`].filter(Boolean).join(" · ")||"Nothing to change.",3500)}catch(t){if(e)throw t;nf("Couldn't save the classes",t instanceof Error?t.message:String(t),6e3)}})(!0),discard:()=>c(()=>l.restore())});const d=Object.keys(oz(i)),u=rz(),p=Boolean(null==(r=null==(a=null==(n=null==(e=window.kitstarter)?void 0:e.spacing)?void 0:n.settings)?void 0:a.bridges)?void 0:r.section),[m,h]=t.useState(!1),[f,g]=t.useState(!1),v=(e,t)=>c(n=>({...n,groups:{...n.groups,[e]:t}}));return React.createElement(DA,null,React.createElement("div",{className:"kcl-total"},React.createElement("span",null,"Classes made ",React.createElement(Fw,{text:"Each is an Elementor global class, in every element's Classes field. Elementor allows 1,000."})),React.createElement("span",null,React.createElement("b",null,d.length)," of 1,000")),FA.map(e=>React.createElement("section",{className:"kcl-section",key:e.title},React.createElement("h6",{className:"kcl-section__label"},e.title),e.groups.map(e=>{const t=i.groups[e.id],n=(e=>{const t=tz({...i,groups:{...i.groups,[e]:!0}}),n=FA.flatMap(e=>e.groups).find(t=>t.id===e);return Object.keys(oz(t)).filter(n.prefix)})(e.id),a="bridges"===e.id&&!p,r="textColour"===e.id?"text":"bg"===e.id?"bg":null;return React.createElement("div",{className:"kcl-group"+(t?" is-on":""),key:e.id},React.createElement("div",{className:"kcl-group__top"},React.createElement("span",{className:"kcl-group__name"},e.label,React.createElement(Fw,{text:e.hint})),React.createElement("span",{className:"kcl-count"},a?"bridges off":n.length),React.createElement(_w,{checked:t&&!a,label:e.label,onChange:t=>a?t&&h(!0):v(e.id,t)})),t&&r&&React.createElement("div",{className:"kcl-colours"},u.map(t=>React.createElement("div",{className:"kcl-colour"+(t.made?"":" is-off"),key:t.name},React.createElement("i",{style:{background:t.swatch}}),React.createElement("span",null,t.label),React.createElement("span",{className:"kcl-count"},t.made?t.shades.length:"not made"),t.made&&React.createElement(_w,{checked:!1!==i.colours[r][t.name],label:`${e.label}: ${t.label}`,onChange:e=>((e,t,n)=>c(a=>({...a,colours:{...a.colours,[e]:{...a.colours[e],[t]:n}}})))(r,t.name,e)})))),t&&!a&&n.length>0&&React.createElement("div",{className:"kcl-names"},n.slice(0,6).map(e=>React.createElement("code",{key:e},e)),n.length>6&&React.createElement("code",null,"+",n.length-6)))}))),React.createElement(kx,{open:m,title:"Section bridges are off",autoHeight:!0,onClose:()=>!f&&h(!1),footer:React.createElement(VA,null,React.createElement(vw,{type:"button",onClick:()=>h(!1),disabled:f},"Cancel"),React.createElement(vw,{type:"button",$variant:"primary",$full:!0,onClick:async()=>{var e;g(!0);try{const t=null==(e=window.kitstarter)?void 0:e.spacing,n=eM((null==t?void 0:t.settings)??function(){try{return JSON.parse(localStorage.getItem("kitstarter-framework-spacing")??"null")}catch{return null}}());await kM({...n,bridges:{...n.bridges,section:!0}},Boolean(null==t?void 0:t.sizeVariables)),await mz("spacing"),v("bridges",!0),h(!1)}catch(t){nf("Couldn't turn on section bridges",t instanceof Error?t.message:String(t),6e3)}finally{g(!1)}},disabled:f},f?"Turning on...":"Turn on"))},React.createElement(IA,null,"These classes need ",React.createElement("b",null,"section bridges")," from Spacing. Turn them on?")))}const DA=qh.div`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-sm);
  flex: 1 0 auto;
  padding: var(--ks-space-md);

  & .kcl-note {
    margin: var(--ks-space-xs) 0 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .kcl-total {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: var(--ks-space-md) var(--ks-space-lg);
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
    background: var(--ks-base-dark);
    border-radius: var(--ks-radius-md);
  }

  & .kcl-total > span:first-child {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .kcl-total b {
    font-size: var(--ks-font-size-l);
    font-weight: var(--ks-font-weight-strong);
    color: var(--ks-neutral-light);
  }

  & .kcl-section {
    ${nL}
  }

  & .kcl-section__label {
    margin: 0 0 var(--ks-space-xs);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kcl-group {
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kcl-group:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }

  & .kcl-group__top {
    display: flex;
    align-items: center;
    gap: var(--ks-space-md);
    min-height: 20px;
  }

  & .kcl-group__name {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    font-size: var(--ks-font-size-m);
    color: var(--ks-neutral-light);
  }

  & .kcl-count {
    margin-left: auto;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
    font-variant-numeric: tabular-nums;
  }

  & .kcl-names {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: var(--ks-space-sm);
  }

  & .kcl-names code {
    padding: 2px 5px;
    font-family: ${'ui-monospace, "SF Mono", Menlo, Consolas, monospace'};
    font-size: 10px;
    color: var(--ks-text-muted);
    background: var(--ks-base);
    border-radius: var(--ks-radius-sm);
  }

  & .kcl-colours {
    margin-top: var(--ks-space-sm);
    padding: 2px var(--ks-space-md);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .kcl-colour {
    display: flex;
    align-items: center;
    gap: var(--ks-space-md);
    min-height: 28px;
    font-size: var(--ks-font-size-m);
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-base-light);
  }

  & .kcl-colour:last-child {
    border-bottom: none;
  }

  & .kcl-colour i {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    box-shadow: inset 0 0 0 1px var(--ks-input-border-color);
  }

  & .kcl-colour.is-off {
    opacity: 0.5;
  }

  & .kcl-colour.is-off .kcl-count {
    font-style: italic;
  }
`,IA=qh.p`
  margin: 0;
  font-size: var(--ks-font-size-s);
  line-height: 1.5;
  color: var(--ks-text-muted);

  & b {
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-neutral-light);
  }
`,VA=qh.div`
  display: flex;
  gap: var(--ks-space-sm);
  width: 100%;
`,WA="kitstarter-framework-radius",UA='ui-monospace, "SF Mono", Menlo, Consolas, monospace',GA=()=>{var e;const t=null==(e=window.kitstarter)?void 0:e.radius;return{settings:(null==t?void 0:t.settings)??null,sizeVariables:Boolean(null==t?void 0:t.sizeVariables)}};function HA(){const e=GA().settings;if(e)return _M(e);try{return _M(JSON.parse(localStorage.getItem(WA)??"null"))}catch{return _M(null)}}const KA=[{name:"radius-none",title:"No rounding",text:"Sharp corners",shape:"square"},{name:"radius-50",title:"Circle",text:"Round avatars and icons",shape:"circle"},{name:"radius-full",title:"Pill",text:"Fully round ends, for tags and buttons",shape:"pill"}];function qA(){const[e,n]=t.useState(HA),a=lL("radius"),r=oL(e,()=>{const e=GA().settings;return e?_M(e):null}),i={base:8,scale:2,own:{},images:!1,videos:!1,imageRadius:"radius-m",videoRadius:"radius-m",border:{width:1,style:"solid",dark:"black-20",light:"white-20"}},[o,s]=t.useState(0),[l,c]=t.useState("radius");LL("radius",e=>e.tab&&c(e.tab));const d=t.useMemo(()=>function(e,t){return xb(MM(e,t))}(e,GA().sizeVariables),[e,o]);if(!gb())return React.createElement(JA,null,React.createElement("p",{className:"kr-note"},"Radius needs Elementor 4. Switch the site to Elementor 4 to make a corner scale."));const u=e=>n(t=>{const n=e(t);try{localStorage.setItem(WA,JSON.stringify(n))}catch{}return n}),p=(e,t)=>u(n=>{const a={...n.own};return""===t?delete a[e]:a[e]=t,{...n,own:a}}),m=e.border,h=i.border,f=e=>u(t=>({...t,border:{...t.border,...e}})),g=(()=>{const e=[{name:"black",value:"#000000"},{name:"black-20",value:"rgba(0, 0, 0, 0.2)"},{name:"white",value:"#ffffff"},{name:"white-20",value:"rgba(255, 255, 255, 0.2)"}];for(const[t,n]of yb())"global-color-variable"===n.type&&n.value.trim()&&!e.some(e=>e.name===t)&&e.push({name:t,value:n.value.trim()});return e})(),v=(e,t,n)=>y(e,React.createElement(ix,{value:m[t],options:g,onChange:e=>f({[t]:e}),label:e,width:150}),n,m[t]!==h[t]?()=>f({[t]:h[t]}):void 0),b=(t,n,a)=>React.createElement("span",{className:"kr-auto"},e[t]&&React.createElement(Yw,{value:e[n],options:RM.map(t=>({value:t,label:`${t} · ${CM(e,t.slice(7))}px`})),onChange:e=>u(t=>({...t,[n]:e})),label:`${a}: corner`,mono:!0,width:150}),React.createElement(_w,{checked:e[t],label:a,onChange:e=>u(n=>({...n,[t]:e}))})),y=(e,t,n,a)=>React.createElement("div",{className:"kr-row"},React.createElement("span",{className:"kr-label"},e,n&&React.createElement(Fw,{text:n}),a&&React.createElement(Dw,{onClick:a})),t);return a({changed:r.changed||d.created+d.updated>0,edited:r.edited,save:()=>(async(t=!1)=>{try{const n=await AM(e,GA().sizeVariables);await mz("radius"),r.markSaved(e),s(e=>e+1);const a=[n.created&&`${n.created} variables created`,n.updated&&`${n.updated} updated`].filter(Boolean);t||nf("Radius & Borders saved",a.join(" · ")||"The corners and borders are saved.",3500)}catch(n){if(t)throw n;nf("Couldn't save the radius",n instanceof Error?n.message:String(n),6e3)}})(!0),discard:()=>u(()=>r.restore())}),React.createElement(JA,null,React.createElement(Uw,{full:!0,ariaLabel:"Radius part",value:l,options:[{value:"radius",label:"Radius"},{value:"borders",label:"Borders"}],onChange:e=>c(e)}),"radius"===l?React.createElement(React.Fragment,null,React.createElement("section",{className:"kr-section"},y("Base radius",React.createElement(Ww,{className:"kr-input",value:e.base,label:"Base radius",max:100,suffix:"px",onChange:e=>""!==e&&u(t=>({...t,base:e}))}),"--radius and --radius-m: the corner most things use",e.base!==i.base?()=>u(e=>({...e,base:i.base})):void 0),y("Scale",React.createElement(Ww,{className:"kr-input",value:e.scale,label:"Scale",min:1,max:4,step:.5,onChange:e=>""!==e&&u(t=>({...t,scale:e}))}),"2 makes each size twice the one below",e.scale!==i.scale?()=>u(e=>({...e,scale:i.scale})):void 0),React.createElement("div",{className:"kr-list"},xM.map(([t])=>{const n="m"===t,a=e.own[t];return React.createElement("div",{className:"kr-size"+(n?" is-base":""),key:t},React.createElement("span",{className:"kr-size__shape",style:{borderTopLeftRadius:`${CM(e,t)}px`},"aria-hidden":!0}),React.createElement("span",{className:"kr-size__name"},"radius-",t,void 0!==a&&React.createElement(Dw,{label:"Changed — click to hand it back to the scale",onClick:()=>p(t,"")})),n?React.createElement("span",{className:"kr-size__base"},e.base,"px"):React.createElement(Ww,{className:"kr-input kr-input--size",value:a??"",placeholder:String(SM(e,t)),clearable:!0,label:`radius-${t}`,max:500,suffix:"px",onChange:e=>p(t,e)}))})),React.createElement("p",{className:"kr-hint"},"Empty follows the scale; type a value to set a size yourself.")),React.createElement("section",{className:"kr-section"},React.createElement("h6",{className:"kr-section__label"},React.createElement("span",{className:"kr-section__title"},"Always there ",React.createElement(Fw,{text:"Fixed shapes you can pick anywhere a radius goes. They don't follow the scale."}))),KA.map(e=>React.createElement("div",{className:"kr-fixed",key:e.name},React.createElement("span",{className:`kr-fixed__shape is-${e.shape}`,"aria-hidden":!0}),React.createElement("span",{className:"kr-fixed__text"},React.createElement("b",null,e.title),React.createElement("span",null,e.text)),React.createElement("code",null,e.name)))),React.createElement("section",{className:"kr-section"},React.createElement("h6",{className:"kr-section__label"},React.createElement("span",null,"Round automatically")),y("Images",b("images","imageRadius","Round images"),"Every Elementor 4 image gets the corner you pick. A corner set on one image still wins.",e.images!==i.images||e.imageRadius!==i.imageRadius?()=>u(e=>({...e,images:i.images,imageRadius:i.imageRadius})):void 0),y("Videos",b("videos","videoRadius","Round videos"),"Every Video and YouTube element gets the corner you pick",e.videos!==i.videos||e.videoRadius!==i.videoRadius?()=>u(e=>({...e,videos:i.videos,videoRadius:i.videoRadius})):void 0))):React.createElement("section",{className:"kr-section"},y("Width",React.createElement(Ww,{className:"kr-input",value:m.width,label:"Border width",max:20,suffix:"px",onChange:e=>""!==e&&f({width:e})}),"--border-width",m.width!==h.width?()=>f({width:h.width}):void 0),y("Style",React.createElement(Uw,{ariaLabel:"Border style",value:m.style,options:[{value:"solid",label:"Solid"},{value:"dashed",label:"Dashed"},{value:"dotted",label:"Dotted"}],onChange:e=>f({style:e})}),void 0,m.style!==h.style?()=>f({style:h.style}):void 0),v("Dark border","dark","--border and --border-dark, for light backgrounds. A see-through step like black-20 keeps it soft."),v("Light border","light","--border-light, for dark backgrounds, like white-20")))}const JA=qh.div`
  & .kr-auto {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-md);
  }

  display: flex;
  flex-direction: column;
  /* .builder-tool-body */
  gap: var(--ks-space-sm);
  flex: 1 0 auto;
  padding: var(--ks-space-md);

  & .kr-note,
  & .kr-hint {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .kr-hint {
    margin-top: var(--ks-space-sm);
  }

  & .kr-section {
    ${nL}
  }

  & .kr-section__label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    margin: 0 0 var(--ks-space-sm);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kr-section__title {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .kr-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 32px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kr-section__label + .kr-row,
  & .kr-section > .kr-row:first-child {
    padding-top: 0;
  }

  & .kr-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  & .kr-label {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    min-width: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }

  & .kr-pair {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .kr-input {
    ${aL}
  }

  & .kr-input::placeholder {
    color: var(--ks-text-disabled);
  }

  & .kr-input:hover {
    border-color: var(--ks-border-color-ultra-light);
  }

  & .kr-input:focus {
    border-color: var(--ks-primary);
  }

  /* The scale: one row per size — its corner, its name, its value */
  & .kr-list {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-sm);
    margin-top: var(--ks-space-sm);
    padding: var(--ks-space-sm);
    background: var(--ks-base);
    border-radius: var(--ks-radius-lg);
  }

  & .kr-size {
    display: grid;
    /* The last column is the size field's own width, so it never sticks out */
    grid-template-columns: 34px 1fr ${60}px;
    align-items: center;
    gap: 10px;
  }

  & .kr-size__shape {
    width: 34px;
    height: 34px;
    background: var(--ks-base-light);
    border: 1.5px solid var(--ks-neutral-light);
    border-right: 0;
    border-bottom: 0;
  }

  & .kr-size__name {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-family: ${UA};
    font-size: 11px;
    color: var(--ks-neutral-light);
  }

  & .kr-size.is-base .kr-size__shape {
    border-color: var(--ks-primary);
  }

  & .kr-size.is-base .kr-size__name {
    color: var(--ks-primary);
  }

  & .kr-size__base {
    text-align: center;
    font-family: ${UA};
    font-size: 11px;
    color: var(--ks-text-muted);
  }

  & .kr-input--size {
    width: ${60}px;
    font-family: ${UA};
    font-size: 11px;
  }

  /* Always there: each fixed shape with what it's for */
  & .kr-fixed {
    display: grid;
    grid-template-columns: 44px 1fr auto;
    align-items: center;
    gap: 10px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kr-section__label + .kr-fixed {
    padding-top: 0;
  }

  & .kr-fixed:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  & .kr-fixed__shape {
    justify-self: center;
    width: 40px;
    height: 26px;
    background: var(--ks-base);
    border: 1.5px solid var(--ks-neutral-light);
  }

  & .kr-fixed__shape.is-circle {
    width: 30px;
    height: 30px;
    border-radius: 50%;
  }

  & .kr-fixed__shape.is-pill {
    border-radius: 999px;
  }

  & .kr-fixed__text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  & .kr-fixed__text b {
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-neutral-light);
  }

  & .kr-fixed__text span {
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .kr-fixed code {
    font-family: ${UA};
    font-size: 10.5px;
    color: var(--ks-text-muted);
  }
`,YA="kitstarter-framework-grid",XA=()=>{var e;const t=null==(e=window.kitstarter)?void 0:e.grid;return{settings:(null==t?void 0:t.settings)??null,sizeVariables:Boolean(null==t?void 0:t.sizeVariables)}};function QA(){const e=XA().settings;if(e)return DM(e);try{return DM(JSON.parse(localStorage.getItem(YA)??"null"))}catch{return DM(null)}}const ZA=[{value:"early",label:"Early"},{value:"balanced",label:"Balanced"},{value:"late",label:"Late"}],eO=e=>e.startsWith("auto-")?Array(Number(e.slice(5))).fill(1):e.includes("-")?e.split("-").map(Number):Array(Number(e)).fill(1);function tO(){const[e,n]=t.useState(QA),a=lL("grid"),r=oL(e,()=>{const e=XA().settings;return e?DM(e):null}),[i,o]=t.useState("grids");LL("grid",e=>e.tab&&o(e.tab));const s=t.useMemo(BM,[]),l=t.useMemo(()=>{var e,t;return eM(null==(t=null==(e=window.kitstarter)?void 0:e.spacing)?void 0:t.settings)},[]),c=t.useMemo(IM,[]);if(!gb())return React.createElement(nO,null,React.createElement("p",{className:"kg-note"},"Grid & gap needs Elementor 4. Switch the site to Elementor 4 to make grid variables."));const d=e=>n(t=>{const n=e(t);try{localStorage.setItem(YA,JSON.stringify(n))}catch{}return n}),u=e=>d(t=>({...t,...e})),p=(e,t,n,a)=>React.createElement("div",{className:"kg-row"},React.createElement("span",{className:"kg-label"},e,n&&React.createElement(Fw,{text:n}),a&&React.createElement(Dw,{onClick:a})),t),m=(e,t)=>React.createElement("span",{className:"kg-chip",key:e,title:t},React.createElement("span",{className:"kg-glyph",style:{gridTemplateColumns:eO(e).map(e=>`${e}fr`).join(" ")},"aria-hidden":!0},eO(e).map((e,t)=>React.createElement("i",{key:t}))),React.createElement("span",{className:"kg-chip__name"},e)),h=(t,n,a,r,i,o=4)=>React.createElement("section",{className:"kg-section"+(e[t]?"":" is-off")},React.createElement("h6",{className:"kg-section__label"},React.createElement("span",{className:"kg-section__title"},n," ",React.createElement(Fw,{text:a}),e[t]!==s[t]&&React.createElement(Dw,{onClick:()=>u({[t]:s[t]})})),React.createElement(_w,{checked:e[t],label:n,onChange:e=>u({[t]:e})})),React.createElement("div",{className:"kg-chips",style:{gridTemplateColumns:`repeat(${o}, minmax(0, 1fr))`}},r),i);return a({changed:r.changed,edited:r.edited,save:()=>(async(t=!1)=>{try{const n=await KM(e,XA().sizeVariables);await mz("grid"),r.markSaved(e);const a=[n.created&&`${n.created} variables created`,n.updated&&`${n.updated} updated`,n.removed&&`${n.removed} removed`].filter(Boolean);t||nf("Grid & Gap saved",a.join(" · ")||"The grids are saved.",3500)}catch(n){if(t)throw n;nf("Couldn't save Grid & Gap",n instanceof Error?n.message:String(n),6e3)}})(!0),discard:()=>d(()=>r.restore())}),React.createElement(nO,null,React.createElement(Uw,{full:!0,ariaLabel:"Grid & Gap part",value:i,options:[{value:"grids",label:"Grids"},{value:"gaps",label:"Gaps"}],onChange:e=>o(e)}),"grids"===i?React.createElement(React.Fragment,null,h("equal","Equal columns","--grid-1 … --grid-12: that many equal columns",OM.map(e=>m(String(e),`--grid-${e}`))),h("uneven","Uneven","Two columns at that ratio: --grid-1-2 is one third and two thirds",PM.map(e=>m(e,`--grid-${e}`)),p("Stack below",React.createElement(Yw,{value:e.stack,options:[...c.map(e=>({value:e.key,label:`${e.label} · ${e.value}px`})),{value:"none",label:"Never"}],onChange:e=>u({stack:e}),label:"Stack below",width:190}),"One column at Elementor's breakpoint and narrower",e.stack!==s.stack?()=>u({stack:s.stack}):void 0),3),h("auto","Auto","Up to that many columns, dropping one at a time as the space gets narrow — no breakpoints",jM.map(e=>m(`auto-${e}`,`--grid-auto-${e}`)),React.createElement(React.Fragment,null,p("Wrap",React.createElement(Uw,{ariaLabel:"Wrap",value:e.wrap,options:ZA,onChange:e=>u({wrap:e})}),"How soon a column drops as the space runs out. Early keeps columns roomy; Late keeps more of them, narrower.",e.wrap!==s.wrap?()=>u({wrap:s.wrap}):void 0),p("Flow",React.createElement(Uw,{ariaLabel:"Flow",value:e.flow,options:[{value:"fit",label:"Fit"},{value:"fill",label:"Fill"}],onChange:e=>u({flow:e})}),"With fewer items than columns: Fit stretches them across the row, Fill keeps the empty columns",e.flow!==s.flow?()=>u({flow:s.flow}):void 0)))):React.createElement("section",{className:"kg-section"},React.createElement("h6",{className:"kg-section__label"},React.createElement("span",{className:"kg-section__title"},"Gaps ",React.createElement(Fw,{text:"Spacing named by what it's for, so a layout reads the same everywhere. Each is one of your Spacing sizes."}))),QT.map(t=>p(t.label,React.createElement(Yw,{value:e.gaps[t.key],options:YT.map(e=>`space-${e}`).map(e=>({value:e,label:`${e} · ${Math.round(sM(l,e).desk)}px`})),onChange:e=>d(n=>({...n,gaps:{...n.gaps,[t.key]:e}})),label:t.label,mono:!0,width:160}),t.hint,e.gaps[t.key]!==s.gaps[t.key]?()=>d(e=>({...e,gaps:{...e.gaps,[t.key]:s.gaps[t.key]}})):void 0))))}const nO=qh.div`
  display: flex;
  flex-direction: column;
  /* .builder-tool-body */
  gap: var(--ks-space-sm);
  flex: 1 0 auto;
  padding: var(--ks-space-md);

  & .kg-note {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .kg-note b {
    color: var(--ks-neutral-light);
    font-weight: var(--ks-font-weight-medium);
  }

  & .kg-section {
    ${nL}
  }

  & .kg-section__label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    margin: 0 0 var(--ks-space-sm);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kg-section__title {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  /* A set switched off: what it would make, dimmed */
  & .kg-section.is-off .kg-chips,
  & .kg-section.is-off .kg-row {
    opacity: 0.4;
    pointer-events: none;
  }

  & .kg-chips {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 4px;
  }

  & .kg-chip {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 5px;
    font: inherit;
    color: var(--ks-neutral-light);
    background: var(--ks-base);
    border-radius: var(--ks-radius-md);
  }

  & .kg-glyph {
    display: grid;
    gap: 2px;
    height: 14px;
  }

  & .kg-glyph i {
    background: var(--ks-base-ultra-light);
    border-radius: 1.5px;
  }

  & .kg-chip__name {
    font: 10px ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    color: var(--ks-text-muted);
    text-align: center;
    white-space: nowrap;
  }

  & .kg-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 32px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .kg-chips + .kg-row {
    margin-top: var(--ks-space-sm);
    border-top: 1px solid var(--ks-input-item-border-color);
  }

  & .kg-section__label + .kg-row {
    padding-top: 0;
  }

  & .kg-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  & .kg-label {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
    min-width: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-neutral-light);
    white-space: nowrap;
  }

`,aO=t.forwardRef(function({value:e,onChange:t,onKeyDown:n},a){return React.createElement(Hx,{className:"ds-search"},React.createElement("div",{className:"ks-search-field"},React.createElement("span",{className:"ks-search-icon"},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},React.createElement("circle",{cx:"11",cy:"11",r:"8"}),React.createElement("path",{d:"m21 21-4.3-4.3"}))),React.createElement("input",{ref:a,className:"ks-search-input",type:"text",placeholder:"Search settings and variables","aria-label":"Search the Design panel",value:e,spellCheck:!1,onChange:e=>t(e.target.value),onKeyDown:n}),e?React.createElement("button",{type:"button",className:"ks-search-clear","aria-label":"Clear search",onClick:()=>t("")},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"}))):React.createElement("kbd",{className:"ds-search-key","aria-hidden":!0},"/")))});function rO({query:e,selected:t,icons:n,onPick:a}){const r=TL(e);if(!r.length)return React.createElement(iO,null,React.createElement("p",{className:"sr-empty"},"Nothing matches ",React.createElement("b",null,e.trim()),".",React.createElement("br",null),"Try a shorter word, or a variable name like ",React.createElement("b",null,"space-m"),"."));const i=[];return r.forEach((e,t)=>{const n=i[i.length-1];(null==n?void 0:n.part)===e.part?n.items.push({entry:e,index:t}):i.push({part:e.part,items:[{entry:e,index:t}]})}),React.createElement(iO,{role:"listbox","aria-label":"Search results"},i.map(r=>React.createElement("div",{className:"sr-group",key:r.part},React.createElement("h6",{className:"sr-head"},React.createElement("span",{className:"sr-head__icon","aria-hidden":!0},n[r.part]),NL(r.part)),r.items.map(({entry:n,index:r})=>{const i=function(e,t){const n=t.trim().replace(/^--/,"").toLowerCase();return!n||e.label.toLowerCase().includes(n)?"":(e.keys??"").split(" ").find(e=>e.startsWith("--")&&e.toLowerCase().includes(n))??""}(n,e);return React.createElement("button",{type:"button",role:"option",key:`${n.part}:${n.tab??""}:${n.label}`,className:"sr-hit","aria-selected":r===t,"data-index":r,onClick:()=>a(n)},React.createElement("span",{className:"sr-hit__name"},function(e,t){const n=t.trim().replace(/^--/,"").toLowerCase(),a=n?e.toLowerCase().indexOf(n):-1;return a<0?e:React.createElement(React.Fragment,null,e.slice(0,a),React.createElement("mark",null,e.slice(a,a+n.length)),e.slice(a+n.length))}(n.label,e)),i&&React.createElement("span",{className:"sr-hit__key"},i),n.tabName&&React.createElement("span",{className:"sr-hit__tab"},n.tabName))}))),React.createElement("p",{className:"sr-tip"},r.length," ",1===r.length?"setting":"settings"," · ↑ ↓ to move, Enter to open"))}const iO=qh.div`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-sm);

  & .sr-group {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  & .sr-head {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0 2px 2px;
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-text-muted);
  }

  & .sr-head__icon svg {
    display: block;
    width: 12px;
    height: 12px;
  }

  & .sr-hit {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    width: 100%;
    padding: 7px 8px;
    font: inherit;
    font-size: var(--ks-font-size-m);
    text-align: left;
    color: var(--ks-neutral-light);
    background: var(--ks-base-light);
    border: 1px solid transparent;
    border-radius: var(--ks-radius-lg);
    cursor: pointer;
  }

  & .sr-hit:hover,
  & .sr-hit[aria-selected="true"] {
    border-color: var(--ks-input-border-color);
    background: var(--ks-base-semi-light);
  }

  & .sr-hit__name {
    flex: 1;
    min-width: 0;
  }

  & .sr-hit__name mark {
    background: none;
    color: var(--ks-primary);
    font-weight: var(--ks-font-weight-strong);
  }

  & .sr-hit__key {
    flex-shrink: 0;
    font-family: var(--ks-font-mono, ui-monospace, monospace);
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-disabled);
  }

  & .sr-hit__tab {
    flex-shrink: 0;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .sr-empty {
    margin: 0;
    padding: 18px 8px;
    text-align: center;
    font-size: var(--ks-font-size-m);
    line-height: 1.6;
    color: var(--ks-text-muted);
  }

  & .sr-empty b {
    color: var(--ks-neutral-light);
  }

  & .sr-tip {
    margin: 2px 2px 0;
    font-size: var(--ks-font-size-xs);
    color: var(--ks-text-disabled);
  }
`,oO={xmlns:"http://www.w3.org/2000/svg",width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},sO=[{id:"colors",name:"Colors",description:"Brand colours and their shades, black and white",view:React.createElement(jL,null),icon:React.createElement("svg",{...oO},React.createElement("circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}),React.createElement("circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}),React.createElement("circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}),React.createElement("circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}),React.createElement("path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"}))},{id:"typography",name:"Typography",description:"Fluid font sizes and a type scale",view:React.createElement(tA,null),icon:React.createElement("svg",{...oO},React.createElement("path",{d:"M4 7V4h16v3"}),React.createElement("path",{d:"M9 20h6"}),React.createElement("path",{d:"M12 4v16"}))},{id:"spacing",name:"Spacing",description:"A fluid spacing scale, section spacing and gaps",view:React.createElement(sA,null),icon:React.createElement("svg",{...oO},React.createElement("path",{d:"M3 3h18"}),React.createElement("path",{d:"M3 21h18"}),React.createElement("path",{d:"M12 7v10"}),React.createElement("path",{d:"m9 10 3-3 3 3"}),React.createElement("path",{d:"m9 14 3 3 3-3"}))},{id:"grid",name:"Grid & Gap",description:"Grid columns for the Grid element, and the gaps between things",view:React.createElement(tO,null),icon:React.createElement("svg",{...oO},React.createElement("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),React.createElement("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),React.createElement("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}),React.createElement("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}))},{id:"radius",name:"Radius & Borders",description:"A corner scale, and rounded images and videos",view:React.createElement(qA,null),icon:React.createElement("svg",{...oO},React.createElement("path",{d:"M4 20V11a7 7 0 0 1 7-7h9"}))},{id:"layout",name:"Layout",description:"Content width, header height and a boxed layout",view:React.createElement(hA,null),icon:React.createElement("svg",{...oO},React.createElement("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}),React.createElement("path",{d:"M3 9h18"}),React.createElement("path",{d:"M9 21V9"}))},{id:"buttons",name:"Buttons & links",description:"Button classes and the link style",view:React.createElement(HL,null),icon:React.createElement("svg",{...oO},React.createElement("rect",{x:"3",y:"8",width:"18",height:"8",rx:"4"}),React.createElement("path",{d:"M8 12h8"}))},{id:"forms",name:"Forms",description:"Fields, labels, checkboxes and the submit button of every Elementor 4 form",view:React.createElement($A,null),icon:React.createElement("svg",{...oO},React.createElement("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.5"}),React.createElement("rect",{x:"3",y:"12",width:"18",height:"5",rx:"1.5"}),React.createElement("path",{d:"M6 21h6"}))},{id:"classes",name:"Classes",description:"Utility classes made from your variables: widths, section padding, text, colours and corners",view:React.createElement(BA,null),icon:React.createElement("svg",{...oO},React.createElement("path",{d:"M8 4 4 12l4 8"}),React.createElement("path",{d:"m16 4 4 8-4 8"}),React.createElement("path",{d:"M13 5l-2 14"}))}],lO=Object.fromEntries(sO.map(e=>[e.id,e.icon]));function cO({onBack:e,panel:n}){const[a,r]=t.useState(null),[i,o]=t.useState([]),s=e=>{r(e),e&&o(t=>t.includes(e)?t:[...t,e])},l=()=>{r(null),o([])},[c,d]=t.useState(uz),u=dL(()=>c.on),[p,m]=t.useState(!1),[h,f]=t.useState(null),[g,v]=t.useState(null),b=t.useRef(null),[y,k]=t.useState(qz),[w,x]=t.useState(!1),E=async e=>{if(!w){x(!0);try{await e()}catch(t){nf("That didn't work",t instanceof Error?t.message:String(t),6e3)}finally{x(!1)}}},R=()=>E(async()=>{await Jz(await Hz()),nf("DESIGN.md copied","Paste it into your AI tool.",3e3)}),S=()=>E(async()=>function(e){const t=URL.createObjectURL(new Blob([e],{type:"text/markdown"})),n=document.createElement("a");n.href=t,n.download="DESIGN.md",document.body.appendChild(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}(await Hz())),C=e=>E(async()=>k(await Kz(e?"on":"off"))),$=()=>E(async()=>{k(await Kz("new")),nf("New link made","The old link no longer works.",3500)}),N=()=>E(async()=>{var e,t,n;await Jz((e=y,`You're building pages for my WordPress site "${String((null==(n=null==(t=window.kitstarter)?void 0:t.designMd)?void 0:n.site)??"")||window.location.hostname}" in Elementor 4.\n\nBefore you build anything, read its design system:\n${e}\n\nRead it again before each new page or section: it always shows what's saved on the site now.\n\nWhile building:\n- Use the variables it lists by name — var(--space-m), var(--primary), var(--h2) — in\n  Elementor's variable pickers. Never type fixed px, rem or hex values.\n- Don't restyle what it lists under "Styled automatically" (headings, paragraphs, links,\n  forms, sections).\n- For buttons, add its classes (btn btn--primary) instead of styling the button.\n- Use a variable it lists under "Other variables" only where the page already does.\n- If something you need isn't in it, ask me before inventing a value.`)),nf("Prompt copied","Paste it into your AI agent: it reads the link before building.",3500)}),T=()=>E(async()=>{await Jz(y),nf("Link copied","",2500)}),[M,z]=t.useState(""),[L,A]=t.useState(0),O=t.useRef(null),P=t.useMemo(()=>TL(M),[M]),j=e=>{s(e.part),function(e){zL=e,window.dispatchEvent(new CustomEvent(ML,{detail:e}))}(e);const t=n=>{const a=document.querySelector(`#kitstarter-design .ds-section[data-part="${e.part}"]`),r=a&&function(e,t){var n;const a=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let r=null;for(let i=a.nextNode();i;i=a.nextNode()){if((null==(n=i.nodeValue)?void 0:n.trim())!==t)continue;const e=i.parentElement;if(!e||0===e.getClientRects().length)continue;const a=e.closest('[class*="-row"], .kc-head');if(a)return a;r??(r=e)}return r}(a,e.label);if(!r)return void(n<8?window.setTimeout(()=>t(n+1),80):AL());AL();const i=a.closest(".ds-content");if(i){const e=r.getBoundingClientRect(),t=i.getBoundingClientRect();i.scrollTo({top:i.scrollTop+e.top-t.top-t.height/2+e.height/2,behavior:"smooth"})}r.classList.remove("ds-found"),r.offsetWidth,r.classList.add("ds-found"),window.setTimeout(()=>r.classList.remove("ds-found"),1800)};window.setTimeout(()=>t(0),120)},F=e=>{var t;if("ArrowDown"===e.key||"ArrowUp"===e.key){if(e.preventDefault(),!P.length)return;const n=(L+("ArrowDown"===e.key?1:-1)+P.length)%P.length;A(n),null==(t=document.querySelector(`#kitstarter-design .sr-hit[data-index="${n}"]`))||t.scrollIntoView({block:"nearest"})}else"Enter"===e.key&&P[L]?(e.preventDefault(),j(P[L])):"Escape"===e.key&&M&&(e.preventDefault(),z(""))};t.useEffect(()=>{if(!n)return;const e=e=>{if("/"!==e.key)return;const t=e.target;if("INPUT"===(null==t?void 0:t.tagName)||"TEXTAREA"===(null==t?void 0:t.tagName)||(null==t?void 0:t.isContentEditable))return;const n=document.getElementById("kitstarter-design");n&&"true"!==n.getAttribute("aria-hidden")&&(document.getElementById("kitstarter-panel")&&!n.contains(document.activeElement)||(e.preventDefault(),r(null),window.setTimeout(()=>{var e;return null==(e=O.current)?void 0:e.focus({preventScroll:!0})},0)))};return document.addEventListener("keydown",e),()=>document.removeEventListener("keydown",e)},[n]);const B=e=>u.changed.includes(e),D=sO.find(e=>e.id===a&&e.view),[I,V]=t.useState("idle"),[W,U]=t.useState(()=>Object.fromEntries(lz.map(e=>[e.id,!0]))),[G,H]=t.useState(!0),[K,q]=t.useState({}),[J,Y]=t.useState(!1),[X,Q]=t.useState(!1),Z=t.useMemo(()=>"setup"===I?function(){const e=yb();return[...XN.map(e=>e.name),QN.name,"white","black"].flatMap(t=>{const n=e.get(t);return n?[{name:t,value:n.value}]:[]})}():[],[I]);t.useEffect(()=>{const e=()=>d(uz());return window.addEventListener("kitstarter:framework",e),()=>window.removeEventListener("kitstarter:framework",e)},[]);const ee=React.createElement(Yz,{backLabel:D?"Back to Kitstarter Framework":"Back to tools",onBack:()=>D?s(null):null==e?void 0:e(),title:D?React.createElement(React.Fragment,null,React.createElement(kO,null,"Kitstarter Framework"),React.createElement(wO,{"aria-hidden":!0},"›"),D.name):"Kitstarter Framework"});if(D&&!n)return React.createElement(uL,{registry:u.registry},ee,D.view,u.footer);const te=lz.filter(e=>W[e.id]).map(e=>e.id),ne=async()=>{V("running"),q({});try{const e=await async function(e,t,n){const a=[];try{for(const{id:r}of lz)e.includes(r)&&(n(r,"working"),await fz[r](t),a.push(r),n(r,"done"))}finally{a.length&&await pz("on",{parts:JSON.stringify([...new Set([...uz().parts,...a])])}),RT()}return uz()}(te,G,(e,t)=>q(n=>({...n,[e]:t})));d(e),l(),V("idle"),nf("Kitstarter Framework is on",`${te.length} ${1===te.length?"part":"parts"} created.`,3500)}catch(e){d(uz()),V(uz().on?"idle":"setup"),nf("Couldn't finish creating the framework",`${e instanceof Error?e.message:String(e)} The parts already created were kept.`,7e3)}},ae=async()=>{Q(!0);try{d(await wz(J)),l(),V("idle"),nf(J?"Kitstarter Framework removed":"Kitstarter Framework is off",J?"Its variables and styles were deleted.":"Variables and tag styles stay in Elementor.",3500)}catch(e){d(uz()),nf("Couldn't turn it off",e instanceof Error?e.message:String(e),6e3)}finally{Q(!1),Y(!1)}},re=()=>{const e=new Blob([JSON.stringify(gz(),null,2)],{type:"application/json"}),t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download=`kitstarter-design-${window.location.hostname}-${(new Date).toISOString().slice(0,10)}.json`,document.body.appendChild(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3),nf("Design exported","Import the file in Kitstarter Framework → Settings on another site.",3500)},ie=async()=>{if(h){v({});try{const e=await yz(h,(e,t)=>v(n=>({...n??{},[e]:t})));d(e),l(),m(!0);const t=Object.keys(h.parts).length;nf("Design imported",`${t} ${1===t?"part":"parts"} saved on this site.`,3500),f(null)}catch(e){d(uz()),l(),nf("Couldn't finish the import",`${e instanceof Error?e.message:String(e)} The parts already imported were kept.`,7e3)}finally{v(null)}}},oe=c.relinkable>0&&React.createElement("section",{className:"df-section"},React.createElement("div",{className:"df-row"},React.createElement("span",{className:"df-remove__text"},React.createElement("span",{className:"df-remove__name"},c.relinkable," deleted ",1===c.relinkable?"variable is":"variables are"," still used"),React.createElement("span",{className:"df-note"},"Each has a new one of the same name. Reconnect to use the new ones everywhere.")),React.createElement(vw,{type:"button",$variant:"outline",className:"df-clean",disabled:X,onClick:async()=>{Q(!0);try{const e=await async function(){const e=await pz("relink");return await hb(),e.relinked}();d(uz()),nf("Variables reconnected",`${e} deleted ${1===e?"variable's":"variables'"} links now use the new one of the same name.`,4e3)}catch(e){nf("Couldn't reconnect",e instanceof Error?e.message:String(e),6e3)}finally{Q(!1)}}},X?"Working…":"Reconnect"))),se=c.leftovers>0&&React.createElement("section",{className:"df-section"},React.createElement("div",{className:"df-row"},React.createElement("span",{className:"df-remove__text"},React.createElement("span",{className:"df-remove__name"},c.leftovers," deleted ",1===c.leftovers?"variable":"variables"),React.createElement("span",{className:"df-note"},"Elementor keeps them after you delete them. Nothing uses these.")),React.createElement(vw,{type:"button",$variant:"outline",className:"df-clean",disabled:X,onClick:async()=>{Q(!0);try{const e=await kz();d(uz()),nf("Deleted variables cleaned up",`${e} removed for good. Any still used by a page were kept.`,4e3)}catch(e){nf("Couldn't clean up",e instanceof Error?e.message:String(e),6e3)}finally{Q(!1)}}},X?"Cleaning…":"Clean up"))),le=c.on||"setup"===I||"running"===I,ce="running"===I?"Setting up…":"setup"===I?"Pick what to create":"confirm"===I?"Turning off…":c.on?"":c.parts.length?"Off · page rules stopped, variables kept":"Off · nothing created yet",de=e=>{"running"===I||X||(n&&(s(null),e&&m(!0)),V(e?"setup":"setup"===I?"idle":"confirm"))},ue=React.createElement("section",{className:"df-section"},React.createElement("div",{className:"df-master"},React.createElement("div",{className:"df-master__text"},React.createElement("span",{className:"df-master__name"},"Use Kitstarter Framework"),ce&&React.createElement("span",{className:"df-master__state"},ce)),React.createElement(_w,{checked:le,label:"Use Kitstarter Framework",onChange:de}))),pe=React.createElement(React.Fragment,null,React.createElement("section",{className:"df-section"},React.createElement("div",{className:"df-lists"},React.createElement("div",null,React.createElement("span",{className:"df-list__head is-stop"},"Stops"),React.createElement("ul",null,React.createElement("li",null,"Content spacing"),React.createElement("li",null,"Boxed layout, anchor and page offset"),React.createElement("li",null,"Boxed section content"))),React.createElement("div",null,React.createElement("span",{className:"df-list__head is-keep"},"Stays in Elementor"),React.createElement("ul",null,React.createElement("li",null,"Colour, size and font variables"),React.createElement("li",null,"Heading, text, link, form and section tag styles"),React.createElement("li",null,"Button classes"))))),React.createElement("div",{className:"df-danger"},React.createElement(_w,{checked:J,label:"Also remove what it created",onChange:Y}),React.createElement("p",null,React.createElement("b",null,"Also remove what it created.")," Deletes the variables and tag styles too. Pages that use them lose those colours and sizes."))),me=React.createElement(Qz,{className:"df-list"},sO.map(e=>{const t=c.on&&Boolean(e.view)&&!c.parts.includes(e.id);return React.createElement("li",{key:e.id},React.createElement(eL,{type:"button",title:e.description,disabled:!e.view,className:t?"df-missing":"",onClick:()=>s(e.id)},React.createElement("span",{className:"tool__icon"},e.icon),React.createElement("span",{className:"tool__name"},e.name),B(e.id)&&React.createElement("span",{className:"df-changed"},"Changed"),e.view?t?React.createElement("span",{className:"df-missing__tag"},"Not created"):fO:React.createElement("span",{className:"tool__tag"},"coming soon")))})),he=()=>{var e,t;if("setup"===I)return React.createElement(React.Fragment,null,React.createElement("section",{className:"df-section"},React.createElement("h6",{className:"df-label"},React.createElement("span",null,"What to create"),React.createElement("span",{className:"df-label__aside"},te.length," of ",lz.length)),lz.map(e=>{const t=sO.find(t=>t.id===e.id);return React.createElement("div",{className:"df-row"+(W[e.id]?"":" is-off"),key:e.id},React.createElement("span",{className:"df-part"},React.createElement("span",{className:"df-part__icon"},null==t?void 0:t.icon),e.name),React.createElement(_w,{checked:W[e.id],label:e.name,onChange:t=>U(n=>({...n,[e.id]:t}))}))})),W.colors&&Z.length>0&&React.createElement("section",{className:"df-section"},React.createElement("h6",{className:"df-label"},React.createElement("span",{className:"df-label__title"},"Already on this site ",React.createElement(Fw,{text:"Found among the site's Elementor variables"}))),React.createElement("p",{className:"df-note"},1===Z.length?"1 colour has a name":`${Z.length} colours have names`," the framework uses."),React.createElement("ul",{className:"df-found"},Z.map(e=>React.createElement("li",{key:e.name},React.createElement("i",{style:{background:e.value}}),"--",e.name,React.createElement("span",null,e.value)))),React.createElement(Uw,{full:!0,value:G?"keep":"replace",options:[{value:"keep",label:"Keep mine"},{value:"replace",label:"Replace"}],onChange:e=>H("keep"===e),ariaLabel:"Colours already on the site"}),React.createElement("p",{className:"df-note df-note--after"},G?"Shades are built from your own colours.":"Your colours are overwritten with the framework's.")),!(null==(t=null==(e=window.kitstarter)?void 0:e.typography)?void 0:t.sizeVariables)&&React.createElement("section",{className:"df-section"},React.createElement("p",{className:"df-note"},React.createElement("span",{className:"df-warn"},"Elementor Pro not found.")," Sizes and spaces still work as CSS; they just won't show in Elementor's variable list.")),React.createElement(rL,null,React.createElement(vw,{type:"button",$variant:"outline",onClick:()=>V("idle")},"Cancel"),React.createElement(vw,{type:"button",$variant:"primary",disabled:0===te.length,onClick:ne},"Create ",te.length," ",1===te.length?"part":"parts")));if("running"===I){const e=te.filter(e=>"done"===K[e]).length;return React.createElement("section",{className:"df-section"},React.createElement("h6",{className:"df-label"},React.createElement("span",null,"Creating"),React.createElement("span",{className:"df-label__aside"},e," of ",te.length)),React.createElement("ul",{className:"df-steps"},lz.map(e=>{const t=W[e.id]?K[e.id]:"skip";return React.createElement("li",{className:`df-step is-${t??"waiting"}`,key:e.id},React.createElement("span",{className:"df-step__mark","aria-hidden":!0},"done"===t?gO:"working"===t?React.createElement("span",{className:"df-spin"}):"skip"===t?vO:null),React.createElement("span",{className:"df-step__name"},e.name),React.createElement("span",{className:"df-step__what"},"done"===t?"done":"working"===t?"writing…":"skip"===t?"skipped":"waiting"))})),React.createElement("div",{className:"df-bar"},React.createElement("i",{style:{width:(te.length?e/te.length*100:0)+"%"}})))}return"confirm"===I?React.createElement(React.Fragment,null,React.createElement("h6",{className:"df-label"},React.createElement("span",null,"Turn off Kitstarter Framework?")),pe,React.createElement(rL,null,React.createElement(vw,{type:"button",$variant:"outline",disabled:X,onClick:()=>{V("idle"),Y(!1)}},"Cancel"),React.createElement(vw,{type:"button",$variant:"primary",className:J?"df-red":"df-amber",disabled:X,onClick:ae},X?"Working…":J?"Turn off and remove":"Turn off"))):React.createElement(React.Fragment,null,c.on||M.trim()||!n?!c.on&&!n&&React.createElement("section",{className:"df-section"},React.createElement("p",{className:"df-note"},"Turn it on to create ",React.createElement("b",null,"colours, type sizes, spacing, corners, layout widths, button classes and form styles")," for this site in one go, from good defaults you can change after.")):React.createElement("section",{className:"df-section df-offcard"},React.createElement("div",{className:"df-row"},React.createElement("span",{className:"df-remove__text"},React.createElement("span",{className:"df-remove__name"},"Kitstarter Framework is off"),React.createElement("span",{className:"df-note"},"Turn it on to create colours, sizes, spacing and more in one go.")),React.createElement(vw,{type:"button",$variant:"primary",className:"df-turnon",onClick:()=>de(!0)},"Turn on"))),M.trim()?React.createElement(rO,{query:M,selected:L,icons:lO,onPick:j}):me,!M.trim()&&!n&&oe,!M.trim()&&!n&&se)},fe=()=>React.createElement(React.Fragment,null,ue,"setup"===I||"running"===I?he():React.createElement(React.Fragment,null,(oe||se)&&React.createElement("h6",{className:"df-group"},"Upkeep"),oe,se,React.createElement("h6",{className:"df-group"},"Design settings"),React.createElement("section",{className:"df-section"},React.createElement("div",{className:"df-row"},React.createElement("span",{className:"df-remove__text"},React.createElement("span",{className:"df-remove__name"},"Export"),React.createElement("span",{className:"df-note"},"Every part's settings as a file, to use on another site.")),React.createElement(vw,{type:"button",$variant:"outline",className:"df-clean",onClick:re},"Export")),React.createElement("div",{className:"df-row"},React.createElement("span",{className:"df-remove__text"},React.createElement("span",{className:"df-remove__name"},"Import"),React.createElement("span",{className:"df-note"},"Use settings exported from another site. You see what's in the file first.")),React.createElement(vw,{type:"button",$variant:"outline",className:"df-clean",onClick:()=>{var e;return null==(e=b.current)?void 0:e.click()}},"Import…"),React.createElement("input",{ref:b,type:"file",accept:".json,application/json",hidden:!0,onChange:e=>{var t;return(async e=>{if(e)try{f(vz(await e.text()))}catch(t){nf("Couldn't read the file",t instanceof Error?t.message:String(t),6e3)}finally{b.current&&(b.current.value="")}})(null==(t=e.target.files)?void 0:t[0])}}))),React.createElement("h6",{className:"df-group"},"For AI tools"),React.createElement("section",{className:"df-section"},React.createElement("div",{className:"df-row"},React.createElement("span",{className:"df-remove__text"},React.createElement("span",{className:"df-remove__name"},"DESIGN.md"),React.createElement("span",{className:"df-note"},"Your design system for an AI building the site: variables, classes, what's styled already.")),React.createElement("span",{className:"df-ai__buttons"},React.createElement(vw,{type:"button",$variant:"outline",className:"df-clean",disabled:w,onClick:R},"Copy"),React.createElement(vw,{type:"button",$variant:"outline",className:"df-clean",disabled:w,onClick:S},"Download"))),React.createElement("div",{className:"df-row df-row--stack"},React.createElement("div",{className:"df-ai__switch"},React.createElement("span",{className:"df-remove__name"},"Link for AI tools"),React.createElement(_w,{checked:!!y,label:"Link for AI tools",onChange:C})),y?React.createElement(React.Fragment,null,React.createElement("div",{className:"df-ai__url"},React.createElement("code",{title:y},y),React.createElement(vw,{type:"button",$variant:"primary",className:"df-ai__prompt",disabled:w,onClick:N},"Copy prompt")),React.createElement("p",{className:"df-note"},"Always what's saved now. Anyone with the link can read it."," ",React.createElement("button",{type:"button",className:"df-ai__link",onClick:T},"Copy link only")," · ",React.createElement("button",{type:"button",className:"df-ai__link",onClick:$},"New link"))):React.createElement("p",{className:"df-note"},"An address an AI tool can read any time, so it always has your current design."))))),ge=()=>{"running"===I||g||("setup"===I&&V("idle"),m(!1))};if(n){const e=g?Object.values(g).filter(e=>"done"===e).length:0,t=h?lz.filter(e=>h.parts[e.id]):[];return React.createElement(hO,null,React.createElement("div",{className:"ds-top",ref:n.headerRef},React.createElement("span",{className:"ds-logo","aria-hidden":!0},uO),React.createElement("span",{className:"ds-title"},"Kitstarter Framework"),React.createElement("span",{className:"ds-state"+(c.on?" is-on":""),title:ce||(c.on?"Kitstarter Framework is on":"Kitstarter Framework is off")},c.on?"On":"Off"),React.createElement(bw,{type:"button",className:p?"is-pressed":"","aria-pressed":p,"aria-label":"Settings",title:"Settings",onClick:()=>p?ge():(r(null),m(!0))},dO),React.createElement(bw,{type:"button","aria-label":"Close Kitstarter Framework",title:"Close",onClick:n.onClose},pO)),!D&&!p&&"idle"===I&&c.on&&Boolean(null==(ve=window.kitstarter)?void 0:ve.designSystems)&&React.createElement(Iz,{unsaved:Object.values(u.changed).length>0,onSwitched:e=>{d(e),l()}}),!D&&!p&&"idle"===I&&React.createElement(aO,{ref:O,value:M,onChange:e=>{z(e),A(0)},onKeyDown:F}),React.createElement(uL,{registry:u.registry},React.createElement("div",{className:"ds-content ks-panel-content"},p?React.createElement(React.Fragment,null,React.createElement("div",{className:"ds-head"},React.createElement(bw,{type:"button","aria-label":"Back to Kitstarter Framework",title:"Back",disabled:"running"===I,onClick:ge},mO),React.createElement("h4",null,"Settings"),u.head),React.createElement(yO,null,fe())):D?React.createElement("div",{className:"ds-head"},React.createElement(bw,{type:"button","aria-label":"Back to Kitstarter Framework",title:M.trim()?"Back to results":"Back",onClick:()=>s(null)},mO),React.createElement("h4",null,React.createElement("span",{className:"ds-head__name"},D.name),B(D.id)&&React.createElement("span",{className:"df-changed"},"Changed")),u.head):React.createElement(yO,null,he()),sO.filter(e=>e.view&&i.includes(e.id)).map(e=>React.createElement("div",{className:"ds-section","data-part":e.id,key:e.id,style:e.id!==a||p?{display:"none"}:void 0},!c.on&&React.createElement("div",{className:"ds-locked"},React.createElement("span",null,React.createElement("b",null,"Kitstarter Framework is off.")," Turn it on to change these settings."),React.createElement(vw,{type:"button",$variant:"primary",onClick:()=>de(!0)},"Turn on")),React.createElement("div",{className:"ds-view"+(c.on?"":" is-locked"),"aria-disabled":!c.on||void 0,ref:e=>{e&&(c.on?e.removeAttribute("inert"):e.setAttribute("inert",""))}},e.view))),!D&&!p&&("idle"===I||"confirm"===I)&&u.footer)),React.createElement(kx,{open:"confirm"===I,title:"Turn off Kitstarter Framework?",autoHeight:!0,onClose:()=>{X||(V("idle"),Y(!1))},footer:React.createElement(bO,null,React.createElement(vw,{type:"button",$variant:"outline",disabled:X,onClick:()=>{V("idle"),Y(!1)}},"Cancel"),React.createElement(vw,{type:"button",$variant:"primary",className:J?"df-red":"df-amber",disabled:X,onClick:ae},X?"Working…":J?"Turn off and remove":"Turn off"))},React.createElement(yO,{className:"df-sheet"},pe)),React.createElement(kx,{open:Boolean(h),title:g?"Importing…":"Import design settings?",autoHeight:!0,onClose:()=>!g&&f(null),footer:React.createElement(React.Fragment,null,React.createElement(vw,{type:"button",$variant:"outline",disabled:Boolean(g),onClick:()=>f(null)},"Cancel"),React.createElement(vw,{type:"button",$variant:"primary",disabled:Boolean(g),onClick:ie},g?`Importing ${e} of ${t.length}…`:`Import ${t.length} ${1===t.length?"part":"parts"}`))},React.createElement(yO,{className:"df-sheet"},h&&React.createElement(React.Fragment,null,React.createElement("ul",{className:"df-steps"},t.map(e=>{const t=null==g?void 0:g[e.id];return React.createElement("li",{className:`df-step is-${t??"waiting"}`,key:e.id},React.createElement("span",{className:"df-step__mark df-step__mark--icon","aria-hidden":!0},"done"===t?gO:"working"===t?React.createElement("span",{className:"df-spin"}):lO[e.id]),React.createElement("span",{className:"df-step__name"},e.name),React.createElement("span",{className:"df-step__what"},"done"===t?"done":"working"===t?"writing…":""))})),Object.values(u.changed).length>0&&React.createElement("p",{className:"df-note df-warn-note"},"Unsaved changes in the panel are dropped by the import.")))))}var ve;return React.createElement(React.Fragment,null,ee,React.createElement(yO,null,ue,he()))}const dO=React.createElement("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},React.createElement("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),React.createElement("circle",{cx:"12",cy:"12",r:"3"})),uO=React.createElement("svg",{width:"13",height:"13",viewBox:"-1 -1 48 48",fill:"currentColor","aria-hidden":!0},React.createElement("path",{d:"M15 0H5C2.239 0 0 2.239 0 5v10c0 2.761 2.239 5 5 5h10c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5Z"}),React.createElement("path",{d:"M36 20c5.523 0 10-4.477 10-10S41.523 0 36 0 26 4.477 26 10s4.477 10 10 10Z"}),React.createElement("path",{d:"M0 26h20v20c-6.667 0-11.667-1.667-15-5S0 32.667 0 26Z"}),React.createElement("path",{d:"M36 26l10 10-10 10-10-10 10-10Z"})),pO=React.createElement("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":!0},React.createElement("path",{d:"M18 6 6 18M6 6l12 12"})),mO=React.createElement("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},React.createElement("path",{d:"m15 18-6-6 6-6"})),hO=qh.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;

  & .ds-top {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--ks-space-sm);
    padding: var(--ks-space-md) var(--ks-space-md) var(--ks-space-md) var(--ks-space-lg);
    border-bottom: var(--ks-border);
    cursor: grab;
    user-select: none;
  }

  & .ds-logo {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    color: var(--ks-on-primary);
    background: var(--ks-primary);
    border-radius: var(--ks-radius-lg);
  }

  & .ds-title {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-strong);
    letter-spacing: 0.4px;
    text-transform: uppercase;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--ks-neutral-light);
  }

  /* On or Off, beside the gear: the switch itself is in Settings */
  & .ds-state {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
    cursor: default;
  }

  & .ds-state::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--ks-text-disabled);
  }

  & .ds-state.is-on::before {
    background: var(--ks-success);
  }

  & .ds-top .is-pressed {
    color: var(--ks-primary);
    background: var(--ks-base-light);
  }










  /* The scroller; a section's sticky bar sits where its preview expects a header */
  & .ds-content {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    overflow-y: auto;
    overflow-anchor: none;
    /* Scrolls by wheel, trackpad and keyboard, with no bar showing */
    scrollbar-width: none;
  }

  & .ds-content::-webkit-scrollbar {
    display: none;
  }

  & .ds-head {
    position: sticky;
    top: 0;
    z-index: 5;
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 8px;
    height: ${43}px;
    padding: 0 var(--ks-space-md);
    background: var(--ks-base);
    border-bottom: var(--ks-border);
  }

  /* A section with unsaved changes, in the list and in its own bar */
  & .df-changed {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    font-size: var(--ks-font-size-s);
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-primary);
  }

  & .df-changed::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }

  & .sa-what b {
    color: var(--ks-neutral-light);
    font-weight: var(--ks-font-weight-strong);
  }

  /* The setting a search result opened, flashed once */
  & .ds-found {
    border-radius: var(--ks-radius-md);
    animation: ds-found 1.8s ease-out;
  }

  @keyframes ds-found {
    0%,
    35% {
      background: color-mix(in srgb, var(--ks-primary) 16%, transparent);
      box-shadow: inset 0 0 0 1px var(--ks-primary);
    }
    100% {
      background: transparent;
      box-shadow: inset 0 0 0 1px transparent;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    & .ds-found {
      animation: none;
      box-shadow: inset 0 0 0 1px var(--ks-primary);
    }
  }

  & .ds-search {
    flex-shrink: 0;
  }

  & .ds-search-key {
    position: absolute;
    right: 8px;
    padding: 0 5px;
    font: 10px/16px ui-monospace, monospace;
    color: var(--ks-text-disabled);
    border: 1px solid var(--ks-input-border-color);
    border-radius: 4px;
    pointer-events: none;
  }

  /* A section fills the scroller, so the footer sits at the bottom however short it is */
  & .ds-section {
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
  }

  & .ds-view {
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
  }

  /* While the framework is off: shown, not usable */
  & .ds-view.is-locked {
    opacity: 0.5;
    user-select: none;
  }

  & .ds-locked {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    margin: var(--ks-space-md) var(--ks-space-md) 0;
    padding: var(--ks-space-md) var(--ks-space-lg);
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
    background: var(--ks-base-light);
    border: 1px dashed var(--ks-input-border-color);
    border-radius: var(--ks-radius-md);
  }

  & .ds-locked b {
    color: var(--ks-neutral-light);
    font-weight: var(--ks-font-weight-strong);
  }

  & .ds-locked button {
    flex-shrink: 0;
  }

  /* The footer sits straight in the scroller, which has no padding to pull out of */
  & .ds-content > footer {
    margin: auto 0 0;
  }

  & .ds-head h4 {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: 8px;
    min-width: 0;
    margin: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-strong);
    color: var(--ks-neutral-light);
  }

  & .ds-head__name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Discard and Save, in a section's bar */
  & .ds-head__actions {
    display: flex;
    flex-shrink: 0;
    gap: 6px;
    margin-left: auto;
  }

  & .ds-head__actions button {
    min-height: 28px;
    padding: 0 var(--ks-space-md);
    font-size: var(--ks-font-size-s);
  }
`,fO=React.createElement("svg",{className:"df-chevron",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},React.createElement("path",{d:"m9 18 6-6-6-6"})),gO=React.createElement("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M20 6 9 17l-5-5"})),vO=React.createElement("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2"},React.createElement("path",{d:"M6 12h12"})),bO=qh.div`
  display: contents;

  & .df-amber {
    color: var(--ks-base);
    background: var(--ks-warning);
    border-color: var(--ks-warning);
  }

  & .df-red {
    color: var(--ks-base);
    background: var(--ks-danger);
    border-color: var(--ks-danger);
  }
`,yO=qh.div`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-sm);
  flex: 1 0 auto;
  padding: var(--ks-space-md);

  /* In a Sheet, which has its own padding */
  &.df-sheet {
    flex: none;
    padding: 0;
  }

  /* A heading over a group of cards in Settings */
  & .df-group {
    margin: var(--ks-space-sm) 2px 0;
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-text-muted);
  }

  /* The list's "Kitstarter Framework is off" card */
  & .df-offcard {
    border: 1px dashed var(--ks-input-border-color);
  }

  & .df-warn-note {
    color: var(--ks-neutral-light);
  }

  /* The section list sits in the body's padding already. */
  & .df-list {
    padding: 0;
  }

  & .df-section {
    ${nL}
  }

  & .df-master {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  & .df-master__text {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
  }

  & .df-master__name {
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-strong);
    color: var(--ks-neutral-light);
  }

  & .df-master__state {
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .df-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ks-space-sm);
    margin: 0 0 var(--ks-space-sm);
    padding-bottom: var(--ks-space-sm);
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    line-height: 1.5;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ks-neutral-light);
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .df-label__title {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .df-label__aside {
    font-weight: var(--ks-font-weight-medium);
    letter-spacing: 0;
    text-transform: none;
    color: var(--ks-text-muted);
  }

  & .df-note {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
    color: var(--ks-text-muted);
  }

  & .df-note b {
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-neutral-light);
  }

  & .df-note--after {
    margin-top: var(--ks-space-sm);
  }

  & .df-warn {
    color: var(--ks-warning);
  }

  & .df-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 32px;
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  /* The card has its own padding: the first row adds none above, the last none below */
  & .df-label + .df-row,
  & .df-row:first-child {
    padding-top: 0;
  }

  & .df-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }

  & .df-part {
    display: inline-flex;
    align-items: center;
    gap: var(--ks-space-sm);
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-neutral-light);
  }

  & .df-part__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: var(--ks-radius-md);
    background: var(--ks-base);
  }

  & .df-part__icon svg {
    width: 14px;
    height: 14px;
  }

  & .df-row.is-off .df-part {
    opacity: 0.45;
  }

  & .df-found {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: var(--ks-space-sm) 0;
    padding: 0;
    list-style: none;
  }

  & .df-found li {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: var(--ks-font-mono, ui-monospace, monospace);
    font-size: 10.5px;
    color: var(--ks-neutral-light);
  }

  & .df-found i {
    flex: none;
    width: 12px;
    height: 12px;
    border-radius: 3px;
    box-shadow: inset 0 0 0 1px var(--ks-input-border-color);
  }

  & .df-found span {
    margin-left: auto;
    color: var(--ks-text-muted);
  }

  & .df-steps {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  & .df-step {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    padding: 7px 0;
    border-bottom: 1px solid var(--ks-input-item-border-color);
  }

  & .df-step:last-child {
    border-bottom: none;
  }

  & .df-step.is-waiting,
  & .df-step.is-skip {
    opacity: 0.45;
  }

  & .df-step.is-done .df-step__mark {
    color: var(--ks-success);
  }

  /* The import's marks are the parts' icons */
  & .df-step__mark--icon {
    color: var(--ks-text-muted);
  }

  & .df-step__mark--icon svg {
    width: 14px;
    height: 14px;
  }

  & .df-step__mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
  }

  & .df-step__name {
    flex: 1;
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-neutral-light);
  }

  & .df-step__what {
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
  }

  & .df-spin {
    width: 12px;
    height: 12px;
    border: 2px solid var(--ks-input-border-color);
    border-top-color: var(--ks-primary);
    border-radius: 50%;
    animation: df-spin 0.8s linear infinite;
  }

  @keyframes df-spin {
    to {
      transform: rotate(360deg);
    }
  }

  & .df-bar {
    height: 4px;
    margin-top: var(--ks-space-sm);
    overflow: hidden;
    border-radius: 999px;
    background: var(--ks-base);
  }

  & .df-bar i {
    display: block;
    height: 100%;
    background: var(--ks-primary);
    transition: width 0.3s ease;
  }

  & .df-lists {
    display: grid;
    gap: var(--ks-space-sm);
  }

  & .df-lists ul {
    margin: 4px 0 0;
    padding-left: 16px;
    color: var(--ks-neutral-light);
  }

  & .df-lists li {
    margin: 2px 0;
  }

  & .df-list__head {
    font-size: 10px;
    font-weight: var(--ks-font-weight-strong);
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  & .df-list__head.is-stop {
    color: var(--ks-warning);
  }

  & .df-list__head.is-keep {
    color: var(--ks-success);
  }

  & .df-danger {
    display: flex;
    align-items: flex-start;
    gap: var(--ks-space-sm);
    padding: var(--ks-space-md) var(--ks-space-lg);
    border-radius: var(--ks-radius-md);
    background: color-mix(in srgb, var(--ks-danger) 10%, var(--ks-base-light));
  }

  & .df-danger p {
    margin: 0;
    color: var(--ks-text-muted);
  }

  & .df-danger b {
    font-weight: var(--ks-font-weight-strong);
    color: var(--ks-danger);
  }

  & .df-remove__text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  & .df-remove__name {
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-neutral-light);
  }



  /* The card is --ks-base-light, which hides the kit's own border */
  & .df-turnon {
    flex-shrink: 0;
  }

  & .df-clean {
    flex-shrink: 0;
    background: var(--ks-base);
    border-color: var(--ks-input-border-color);
  }

  /* For AI tools */
  & .df-ai__buttons {
    display: inline-flex;
    flex-shrink: 0;
    gap: var(--ks-space-xs);
  }

  & .df-row--stack {
    flex-direction: column;
    align-items: stretch;
    gap: var(--ks-space-sm);
  }

  & .df-ai__switch {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  & .df-ai__url {
    display: flex;
    align-items: center;
    gap: var(--ks-space-xs);
  }

  & .df-ai__url code {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    padding: var(--ks-space-xs) var(--ks-space-sm);
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    font-size: 10.5px;
    line-height: 1.6;
    color: var(--ks-neutral-light);
    white-space: nowrap;
    text-overflow: ellipsis;
    background: var(--ks-base);
    border: 1px solid var(--ks-input-border-color);
    border-radius: var(--ks-radius-lg);
  }

  & .df-ai__prompt {
    flex-shrink: 0;
  }

  & .df-ai__link {
    padding: 0;
    font: inherit;
    color: var(--ks-primary);
    background: none;
    border: 0;
    cursor: pointer;
  }

  & .df-ai__link:hover {
    text-decoration: underline;
  }





  /* The turn-off step's main action: amber to turn off, red to also remove */
  & .df-amber {
    color: var(--ks-base);
    background: var(--ks-warning);
    border-color: var(--ks-warning);
  }

  & .df-red {
    color: var(--ks-base);
    background: var(--ks-danger);
    border-color: var(--ks-danger);
  }

  & .df-chevron {
    flex-shrink: 0;
    color: var(--ks-text-disabled);
  }

  & .df-missing .tool__icon,
  & .df-missing .tool__name {
    opacity: 0.45;
  }

  /* A section with unsaved changes, in the list and in its own bar */
  & .df-changed {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    font-size: var(--ks-font-size-s);
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-primary);
  }

  & .df-changed::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }

  & .df-missing__tag {
    flex-shrink: 0;
    font-size: var(--ks-font-size-s);
    font-weight: var(--ks-font-weight);
    color: var(--ks-text-disabled);
  }

  @media (prefers-reduced-motion: reduce) {
    & .df-spin {
      animation: none;
    }
  }
`,kO=qh.span`
  overflow: hidden;
  color: var(--ks-text-muted);
  font-weight: var(--ks-font-weight-medium);
  text-overflow: ellipsis;
`,wO=qh.span`
  color: var(--ks-text-disabled);
`;function xO({open:e,onClose:t}){const{panelRef:n,headerRef:a,widthHandleRef:r,heightHandleRef:i}=xC(Jh()?"kitstarter-design-site":"kitstarter-design-panel",40);return React.createElement(qw.Provider,{value:"#kitstarter-design"},React.createElement(XS,{id:"kitstarter-design",ref:n,"aria-hidden":!e,initial:{opacity:0,scale:.96},animate:e?{opacity:1,scale:1,visibility:"visible"}:{opacity:0,scale:.96,transitionEnd:{visibility:"hidden"}},transition:{duration:.25,ease:[.22,1,.36,1]}},React.createElement(QS,{ref:r,className:"ks-resize-handle",title:"Drag to resize width"}),React.createElement(ZS,{ref:i,className:"ks-resize-handle-bottom",title:"Drag to resize height"},React.createElement("div",{className:"ks-resize-grip-bottom"})),React.createElement(cO,{panel:{headerRef:a,onClose:t}}),React.createElement(nC,{className:"ks-modal-layer"})))}const EO=new gd;function _O(){const{open:e}=YS(),[n,a]=t.useState(!1),[r,i]=t.useState(!1);return t.useEffect(()=>{n&&i(!0)},[n]),t.useEffect(()=>{const e=()=>a(e=>!e);return window.addEventListener("kitstarter:design-toggle",e),()=>window.removeEventListener("kitstarter:design-toggle",e)},[]),t.useEffect(()=>{window.dispatchEvent(new CustomEvent("kitstarter:design-state",{detail:{open:n}}))},[n]),React.createElement(React.Fragment,null,React.createElement(qr,{mode:"wait"},e&&React.createElement(EC,null)),r&&React.createElement(xO,{open:n,onClose:()=>a(!1)}),React.createElement(L$,null),React.createElement(TN,null),React.createElement(xN,null),React.createElement(af,null))}function RO(){return React.createElement(sc,{store:My},React.createElement(yd,{client:EO},React.createElement(_O,null)))}const SO=new gd,CO=":is(#kitstarter-builder, #kitstarter-portals)",$O=`\n${CO} {\n  font-family: var(--ks-font); font-size: 13px; font-weight: 400; line-height: 1; letter-spacing: normal;\n  text-transform: none; text-align: left; color: var(--ks-text);\n  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;\n}\n${CO} :where(*:not(svg, svg *), *:not(svg, svg *)::before, *:not(svg, svg *)::after) { all: revert; }\n${CO} :where(*, *::before, *::after) { box-sizing: border-box; }\n${CO} :where(*:not(svg, svg *)) { margin: 0; padding: 0; }\n${CO} :where(li) { list-style: none; }\n${CO} :where(a) { text-decoration: none; }\n${CO} [hidden] { display: none !important; }\n`;function NO(){const[e,n]=t.useState(!0);return t.useEffect(()=>{const e=()=>n(e=>!e);return window.addEventListener("kitstarter:design-toggle",e),()=>window.removeEventListener("kitstarter:design-toggle",e)},[]),t.useEffect(()=>{window.dispatchEvent(new CustomEvent("kitstarter:design-state",{detail:{open:e}}))},[e]),React.createElement(Mh,{namespace:CO},React.createElement(sc,{store:My},React.createElement(yd,{client:SO},React.createElement(xO,{open:e,onClose:()=>n(!1)}),React.createElement(af,null))))}var TO;function MO(){var e=document.getElementById("tmpl-elementor-add-section");if(null!==e&&null!==e.textContent){var t=e.textContent.replace('<div class="elementor-add-section-drag-title',Oe+'<div class="elementor-add-section-drag-title');e.textContent=t}!function(){const e=document.getElementById("kitstarter-builder");e&&Le.createRoot(e).render(React.createElement(RO,null))}()}Jh()?async function(){try{sessionStorage.removeItem(_T)}catch{}try{await cb.load()}catch{}!function(){if(document.getElementById("kitstarter-site-reset"))return;const e=document.createElement("style");e.id="kitstarter-site-reset",e.textContent=$O,document.head.appendChild(e)}();let e=document.getElementById("kitstarter-builder");e||(e=document.createElement("div"),e.id="kitstarter-builder",document.body.appendChild(e)),Le.createRoot(e).render(React.createElement(NO,null))}():(M$(),dC(),function(){var e;const t=()=>{var e,t,n;const a=null==(n=null==(t=null==(e=window.elementor)?void 0:e.$preview)?void 0:t[0])?void 0:n.contentDocument;(null==a?void 0:a.body)&&(HS(a),null==qS||qS.disconnect(),qS=new MutationObserver(e=>{for(const t of e)for(const e of t.addedNodes)KS(e)&&(e.classList.contains("elementor-add-new-section")?GS(e):HS(e))}),qS.observe(a.body,{childList:!0,subtree:!0}),window.clearInterval(JS),JS=window.setInterval(()=>{var e,t,n;const a=null==(n=null==(t=null==(e=window.elementor)?void 0:e.$preview)?void 0:t[0])?void 0:n.contentDocument;(null==a?void 0:a.body)&&HS(a)},500))},n=()=>{var e,n;null==(n=null==(e=window.elementor)?void 0:e.on)||n.call(e,"preview:loaded",t),t()};if(null==(e=window.elementor)?void 0:e.on)return void n();let a=0;const r=window.setInterval(()=>{var e;(null==(e=window.elementor)?void 0:e.on)?(window.clearInterval(r),n()):++a>80&&window.clearInterval(r)},250)}(),function(){let e=0;const t=()=>{var n,a;const r=null==(a=null==(n=window.elementorV2)?void 0:n.editorAppBar)?void 0:a.toolsMenu,i=window.React;if(!(null==r?void 0:r.registerToggleAction)||!(null==i?void 0:i.createElement))return void(e++<100&&window.setTimeout(t,200));const o=e=>i.createElement("svg",{width:20,height:20,viewBox:"-7 -7 60 60",fill:"currentColor","aria-hidden":!0,className:String(e.className??"")},i.createElement("path",{d:"M15 0H5C2.239 0 0 2.239 0 5v10c0 2.761 2.239 5 5 5h10c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5Z"}),i.createElement("path",{d:"M36 20c5.523 0 10-4.477 10-10S41.523 0 36 0 26 4.477 26 10s4.477 10 10 10Z"}),i.createElement("path",{d:"M0 26h20v20c-6.667 0-11.667-1.667-15-5S0 32.667 0 26Z"}),i.createElement("path",{d:"M36 26l10 10-10 10-10-10 10-10Z"}));r.registerToggleAction({id:"kitstarter-design",priority:25,useProps:()=>{const[e,t]=i.useState(!1);return i.useEffect(()=>{const e=e=>{var n;return t(Boolean(null==(n=e.detail)?void 0:n.open))};return window.addEventListener("kitstarter:design-state",e),()=>window.removeEventListener("kitstarter:design-state",e)},[]),{title:"Kitstarter Framework",icon:o,selected:e,onClick:()=>window.dispatchEvent(new CustomEvent("kitstarter:design-toggle"))}}})};t()}(),window.addEventListener("elementor/commands/run/after",e=>{var t,n,a,r,i;if(eb)return;const o=e.detail;if("document/elements/settings"!==(null==o?void 0:o.command)&&"document/elements/set-settings"!==(null==o?void 0:o.command))return;const s=(null==(t=o.args)?void 0:t.settings)??{},l=qv.some(e=>e in s);if(!l&&!("classes"in s))return;const c=(null==(n=o.args)?void 0:n.containers)??((null==(a=o.args)?void 0:a.container)?[o.args.container]:[]);for(const d of c)Kv.includes(null==(i=null==(r=null==d?void 0:d.model)?void 0:r.get)?void 0:i.call(r,"widgetType"))&&If().some(e=>"btn"===e.label.toLowerCase())&&(l?tb(d.id):nb(d.id))}),function e(t=0){var n,a;(null==(a=null==(n=window.elementor)?void 0:n.widgetsCache)?void 0:a["e-button"])&&yb().size>0?ib(Jb()):t<30&&window.setTimeout(()=>e(t+1),1e3)}(),function e(t=0){var n,a,r,i,o;(null==(i=null==(r=null==(a=null==(n=window.elementor)?void 0:n.documents)?void 0:a.getCurrent)?void 0:r.call(a))?void 0:i.container)&&(null==(o=window.elementor)?void 0:o.elements)&&yb().size>0?window.setTimeout(()=>{!async function(){const e=uz();if(e.on&&(e.relinkable||e.leftovers))try{e.relinkable&&await pz("relink"),(e.relinkable||uz().leftovers)&&await pz("purge"),await hb()}catch{}}()},2e3):t<60&&window.setTimeout(()=>e(t+1),1e3)}(),TO=MO,"loading"!==document.readyState?TO():document.addEventListener("DOMContentLoaded",TO,{once:!0}));const zO=[{id:"desktop",label:"Desktop",icon:React.createElement(React.Fragment,null,React.createElement("rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}),React.createElement("line",{x1:"8",x2:"16",y1:"21",y2:"21"}),React.createElement("line",{x1:"12",x2:"12",y1:"17",y2:"21"}))},{id:"tablet",label:"Tablet",icon:React.createElement(React.Fragment,null,React.createElement("rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2"}),React.createElement("line",{x1:"12",x2:"12.01",y1:"18",y2:"18"}))},{id:"mobile",label:"Mobile",icon:React.createElement(React.Fragment,null,React.createElement("rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}),React.createElement("line",{x1:"12",x2:"12.01",y1:"18",y2:"18"}))}];function LO({mode:e,setPreviewMode:t}){return React.createElement(AO,{className:"kitstarter-device-switcher"},zO.map(n=>React.createElement("button",{type:"button",key:n.id,className:"device__button"+(e===n.id?" active":""),"aria-pressed":e===n.id,"aria-label":n.label,title:n.label,onClick:()=>t(n.id)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},n.icon))))}const AO=qh.div`
  position: absolute;
  top: 16px;
  left: 26px;
  z-index: 20;
  display: flex;
  gap: 4px;
  padding: 4px;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  border-radius: var(--ks-radius-lg);

  & .device__button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--ks-space-md);
    background: transparent;
    border: none;
    border-radius: var(--ks-radius-lg);
    cursor: pointer;
    transition: all 0.2s ease;
    color: var(--ks-neutral-light);

    &:hover {
      color: #fff;
    }

    &.active {
      background: #fff;
      color: #000;
    }

    & svg {
      display: block;
      flex-shrink: 0;
    }
  }
`,OO=qh.div`
  position: fixed;
  inset: 0;
  z-index: 999999;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--ks-font);
  font-size: var(--ks-font-size-m);
  font-weight: var(--ks-font-weight);
  color: var(--ks-text);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  & *,
  & button {
    font-family: inherit;
  }

  & h1,
  & h2,
  & h3,
  & h4,
  & h5,
  & h6 {
    margin: 0;
    font-weight: var(--ks-font-weight);
  }

  & .preview__backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
  }

  /* Centred by the overlay's flexbox rather than by a transform, so the
     entrance can move it without fighting a translate of -50%. */
  & .preview__content {
    position: relative;
    z-index: 1;
    width: calc(100% - 2rem);
    max-width: 1440px;
    height: 90vh;
    background: var(--ks-base);
    border: var(--ks-border);
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  & .preview__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--ks-space-xl);
    flex-shrink: 0;
  }

  & .preview__title-wrap {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  & .preview__title {
    margin: 0;
    font-size: 14px;
    font-weight: var(--ks-font-weight-medium);
    /* Not 1: the line box would then be the font's em square, and the
       overflow: hidden here for the ellipsis cuts the tails off g, y, q
       and p. */
    line-height: 1.35;
    color: var(--ks-neutral-ultra-light);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .preview__category {
    font-size: var(--ks-font-size-s);
    color: var(--ks-neutral-light);
  }

  & .preview__actions {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  /* Etch's preview header uses an inverted fill here, not the accent, and a
     taller button than the panel's. */
  & .preview__insert {
    gap: var(--ks-space-sm);
    height: 34px;
    padding: 6px 16px;
    font-size: 14px;
    color: var(--ks-base);
    background: var(--ks-neutral-ultra-light);
    border-color: transparent;

    &:hover {
      color: var(--ks-base);
    }
  }

  & .preview__favorite {
    &.active {
      color: var(--ks-danger);
    }

    &:disabled {
      opacity: 0.6;
      cursor: default;
    }
  }

  & .preview__body {
    flex: 1;
    position: relative;
    overflow: hidden;
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
    background: rgba(0, 0, 0, 0.02);
  }

  & .preview__refresh {
    position: absolute;
    bottom: 26px;
    right: 26px;
    z-index: 20;
    background: var(--ks-base-light);
  }

  /* Arrows stay out of the way until the pointer is over the preview */
  & .preview__nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
    opacity: 0;
    pointer-events: none;
  }

  & .preview__body:hover .preview__nav {
    opacity: 1;
    pointer-events: auto;
  }

  & .preview__nav:hover {
    background: var(--ks-base-light);
  }

  & .preview__nav:active {
    transform: translateY(-50%) scale(0.95);
  }

  & .preview__nav--prev {
    left: 24px;
  }

  & .preview__nav--next {
    right: 24px;
  }

  /* Etch's .kitstarter-iframe-container.is-loading */
  & .preview__frame-container.is-loading::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 24px;
    height: 24px;
    margin: -12px 0 0 -12px;
    border: 2px solid var(--ks-border-color);
    border-top-color: var(--ks-neutral-light);
    border-radius: 50%;
    animation: ks-preview-spin 0.6s linear infinite;
    z-index: 5;
  }

  @keyframes ks-preview-spin {
    to {
      transform: rotate(360deg);
    }
  }

  & .preview__frame-container {
    position: absolute;
    inset: 0;
    padding-block: 0 var(--ks-space-xl);
    padding-inline: var(--ks-space-xl);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    transition: all 0.3s ease;
  }

  & .preview__device-frame {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--ks-base-dark);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
  }

  /* The screen narrows for tablet and mobile; the frame stays full size */
  & .preview__device-screen {
    width: 100%;
    height: 100%;
    background: #fff;
    border-radius: var(--ks-radius-lg);
    overflow: hidden;
    transition: width 0.3s ease;
  }

  & .device-tablet .preview__device-screen {
    width: 768px;
    max-width: 100%;
  }

  & .device-mobile .preview__device-screen {
    width: 375px;
    max-width: 100%;
  }

  & iframe {
    width: 100%;
    height: 100%;
    border: none;
    display: block;
    background: #fff;
    transition: opacity 0.2s ease;
  }

  & .preview__image {
    height: 100%;
    overflow-y: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }

    & img {
      width: 100%;
      display: block;
    }
  }
`,PO=qh.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--ks-base), transparent 20%);
  z-index: 30;

  & > .loading {
    position: relative;
    width: 200px;
    height: 2px;
    background: var(--ks-border-color);

    &:after {
      content: "";
      display: block;
      height: 2px;
      background: var(--ks-primary);
      animation: loading 3s linear;
    }
  }

  & p {
    margin-top: 10px;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight);
    color: var(--ks-text-muted);
  }

  @keyframes loading {
    0% {
      width: 0;
    }
    100% {
      width: 100%;
    }
  }
`;function jO(e){return t.useMemo(()=>{if(!e)return{prevId:null,nextId:null};const t=PS,n=t.indexOf(String(e));return-1===n?{prevId:null,nextId:null}:{prevId:n>0?t[n-1]:null,nextId:n<t.length-1?t[n+1]:null}},[e])}const FO=Object.freeze(Object.defineProperty({__proto__:null,default:function(){var e;const{id:n,type:a}=function(){let{matches:e}=Ne.useContext(vk),t=e[e.length-1];return t?t.params:{}}(),r=Ek(),i=kk(),{position:o}=gc(e=>e.position),{version:s}=_x(),[l,c]=t.useState("desktop"),[d,u]=t.useState(!1),{fetchConflicts:p}=eS(),[m,h]=t.useState(0),[f,g]=t.useState(!0),v=bd(),b=t.useMemo(()=>{var e;const t=v.getQueryData([zx(a),"library",s]);return null==(e=null==t?void 0:t.data)?void 0:e.find(e=>String(e.id)===String(n))},[v,a,n,s]),{data:y}=_d({queryKey:[Lx(a),n,s],queryFn:()=>gR.get(`/${a}/${n}`).then(e=>{var t;return $S.fromJson(null==(t=null==e?void 0:e.data)?void 0:t.data)}),placeholderData:e=>b??e}),{saved:k,toggle:w}=ZR(y),{prevId:x,nextId:E}=jO(n),R=e=>{e&&r(`/${a}/${e}`,{replace:!0,state:i.state})},{data:S}=_d({queryKey:[Lx(a),n,s,"preview"],queryFn:()=>gR.get(`/${a}/${n}/previews`).then(e=>{var t;return null==(t=null==e?void 0:e.data)?void 0:t.data}),placeholderData:e=>e}),{data:C}=_d({queryKey:[Rx,a,s],queryFn:()=>gR.get(`${a}/categories`).then(e=>{var t;return(null==(t=null==e?void 0:e.data)?void 0:t.data)??[]}),enabled:!!a}),$=null==(e=null==C?void 0:C.find(e=>{var t;return null==(t=null==y?void 0:y.categories)?void 0:t.includes(e.id)}))?void 0:e.name;t.useEffect(()=>{const e=e=>{"Escape"===e.key?(e.stopPropagation(),r(-1)):"ArrowLeft"===e.key?R(x):"ArrowRight"===e.key&&R(E)};return document.addEventListener("keydown",e,!0),()=>document.removeEventListener("keydown",e,!0)});const N=async e=>{if(!y||d)return;u(!0);const t=Nx("single"===a?"pages":a);if("v4"===s&&t){const e=await p(y,t);if(null==e?void 0:e.labels.length){u(!1);const t=AR(y.name);r(-1);const n=await function(e,t){return new Promise(n=>{if(!gS)return n("keep");gS({name:e,conflicts:t,resolve:n})})}(t,e);if(!n)return;return void(await dy(y,{position:o,classMode:n,onComplete:()=>nf("Template inserted",t,2500),onError:e=>nf("Couldn't insert the template",e.message,7e3)}))}}try{await dy(y,{position:o,classMode:e,onComplete:()=>{u(!1),r(-1)},onError:e=>{u(!1),nf("Couldn't insert the template",e.message,7e3)}})}catch{u(!1)}};t.useEffect(()=>{g(!0)},[n,m]);const T=!!y&&String(y.id)===String(n),M=T?"built_in"===y.preview_type?y.getPreviewUrl():S:void 0,z=T&&("built_in"===y.preview_type||"url"===y.preview_type),L=!T||z&&f,A={duration:.18,ease:"easeOut"};return React.createElement(OO,null,React.createElement(Kl.div,{className:"preview__backdrop",onClick:()=>r(-1),initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:A}),React.createElement(Kl.div,{className:"preview__content",initial:{opacity:0,y:8},animate:{opacity:1,y:0},exit:{opacity:0,y:4},transition:A},React.createElement("div",{className:"preview__header"},React.createElement("div",{className:"preview__title-wrap"},React.createElement("h3",{className:"preview__title"},null==y?void 0:y.name),$&&React.createElement("span",{className:"preview__category"},$)),React.createElement("div",{className:"preview__actions"},React.createElement(bw,{type:"button",$size:34,$radius:"var(--ks-radius-lg)",className:"preview__favorite"+(k?" active":""),"aria-label":"Favorite","aria-pressed":k,title:"Favorite",onClick:w},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:k?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}))),y&&ER(y)?React.createElement(vw,{type:"button",$variant:"primary",className:"preview__insert",onClick:()=>N(),disabled:d},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 15V3"}),React.createElement("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),React.createElement("path",{d:"m7 10 5 5 5-5"})),d?"Inserting...":"Insert"):y&&React.createElement(vw,{as:"a",$variant:"primary",className:"preview__insert",href:"https://kitstarter.io/",target:"_blank",rel:"noreferrer"},"Upgrade"),React.createElement(bw,{type:"button",$size:34,$radius:"var(--ks-radius-lg)","aria-label":"Close preview",onClick:()=>r(-1)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"}))))),React.createElement("div",{className:"preview__body"},React.createElement(LO,{mode:l,setPreviewMode:c}),z&&React.createElement(bw,{type:"button",$size:34,$radius:"var(--ks-radius-lg)",className:"preview__refresh","aria-label":"Reload preview",title:"Reload preview",onClick:()=>h(e=>e+1)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}),React.createElement("path",{d:"M21 3v5h-5"}),React.createElement("path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}),React.createElement("path",{d:"M3 21v-5h5"}))),React.createElement("div",{className:`preview__frame-container device-${l}${L?" is-loading":""}`},React.createElement("div",{className:"preview__device-frame"},React.createElement("div",{className:"preview__device-screen"},z?React.createElement("iframe",{key:`${n}-${m}`,src:M,title:"Preview",style:{opacity:f?0:1},onLoad:()=>g(!1)}):T&&y.preview&&React.createElement("div",{className:"preview__image"},React.createElement("img",{src:y.preview,alt:""}))))),x&&React.createElement(bw,{type:"button",$size:36,$radius:"var(--ks-radius-lg)",className:"preview__nav preview__nav--prev","aria-label":"Previous template",title:"Previous",onClick:()=>R(x)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m15 18-6-6 6-6"}))),E&&React.createElement(bw,{type:"button",$size:36,$radius:"var(--ks-radius-lg)",className:"preview__nav preview__nav--next","aria-label":"Next template",title:"Next",onClick:()=>R(E)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m9 18 6-6-6-6"}))),d&&React.createElement(PO,null,React.createElement("div",{className:"loading"}),React.createElement("p",null,"Importing...")))))}},Symbol.toStringTag,{value:"Module"}));function BO(e,n){const[a,r]=t.useState({}),i=t.useRef(new Set),o=t.useRef(new Set),s=t.useRef(null),l=t.useRef([]);return t.useEffect(()=>(i.current=new Set,o.current=new Set,r({}),()=>{l.current.forEach(e=>e.abort()),l.current=[],s.current&&clearTimeout(s.current)}),[e]),t.useEffect(()=>{for(const e of n)i.current.has(e)||(i.current.add(e),o.current.add(e));0!==o.current.size&&(s.current&&clearTimeout(s.current),s.current=setTimeout(()=>{const t=Array.from(o.current);o.current.clear();const n=new AbortController;l.current.push(n),async function(e,t,n){if(0===t.length)return{};const a=[];for(let o=0;o<t.length;o+=80)a.push(t.slice(o,o+80));const r=await Promise.all(a.map(t=>jR(`/${e}.json?icons=${t.join(",")}`,n))),i={};for(const o of r){const e={width:(null==o?void 0:o.width)??16,height:(null==o?void 0:o.height)??16,left:(null==o?void 0:o.left)??0,top:(null==o?void 0:o.top)??0};for(const[t,n]of Object.entries((null==o?void 0:o.icons)??{}))i[t]={body:n.body??"",width:n.width??e.width,height:n.height??e.height,left:n.left??e.left,top:n.top??e.top}}return i}(e,t,n.signal).then(e=>r(t=>({...t,...e}))).catch(()=>{t.forEach(e=>i.current.delete(e))}).finally(()=>{l.current=l.current.filter(e=>e!==n)})},80))},[e,n]),a}function DO(e,t,n){return"e-svg"===e?{svg:{$$type:"svg-src",value:{id:{$$type:"image-attachment-id",value:t},url:{$$type:"url",value:n}}}}:{selected_icon:{value:{url:n,id:t},library:"svg"}}}const IO=["e-svg","icon"];function VO(){var e,t,n,a;const r=of();if(1!==r.length)return null;const i=null==(t=null==(e=window.elementor)?void 0:e.getContainer)?void 0:t.call(e,r[0]),o=null==(a=null==(n=null==i?void 0:i.model)?void 0:n.get)?void 0:a.call(n,"widgetType");return IO.includes(o)?{container:i,widgetType:o}:null}function WO(e){var t,n;const a=null==(t=window.elementor)?void 0:t.widgetsCache;if(a&&e in a)return!0;const r=null==(n=window.elementor)?void 0:n.config;return!(!(null==r?void 0:r.elements)||!(e in r.elements))}function UO(){var e;return!!WO("e-svg")||!WO("icon")&&"v4"===(null==(e=window.kitstarter)?void 0:e.editorVersion)}function GO(e,t){var n,a,r,i,o;const s=window.elementor.getPreviewContainer(),l=void 0!==t?{at:t}:{},c=null==(r=null==(a=null==(n=window.elementor.selection)?void 0:n.getElements)?void 0:a.call(n))?void 0:r[0],d="widget"===(null==(o=null==(i=null==c?void 0:c.model)?void 0:i.get)?void 0:o.call(i,"elType"))?c.parent:c;if(null==d?void 0:d.id){const t=window.$e.run("document/elements/create",{container:d,model:e});if(t)return t}const u=function(e,t){const n=(e,t,n={})=>window.$e.run("document/elements/create",{container:e,model:t,options:n});if(UO()&&WO("e-div-block"))return n(e,{elType:"e-div-block"},t);if(WO("container"))return n(e,{elType:"container"},t);const a=n(e,{elType:"section"},t);return a?n(a,{elType:"column"}):null}(s,l);if(!u)throw new Error("Elementor would not create a container for the icon");const p=window.$e.run("document/elements/create",{container:u,model:e});if(!p)throw new Error("Elementor would not create the icon widget");return p}function HO(){const[e,n]=t.useState(null),[a,r]=t.useState(null),{position:i}=gc(e=>e.position),o=async(e,t,n)=>{const a=await window.jQuery.post(window.kitstarter.ajaxUrl,{_nonce:window.kitstarter.ajaxNonce,action:"kitstarter_upload_icon",icon:`${e}:${t}`,svg:n});if(!(null==a?void 0:a.success))throw new Error((null==a?void 0:a.data)||"Could not save the icon");return a.data},s=async(t,a)=>{if(e)return!1;n(t),r(null);try{return await a(),!0}catch(i){console.error("[Kitstarter] icon action failed",i);const e=i instanceof Error?i.message:"Something went wrong";return r(e),nf("Error",e,4e3),!1}finally{n(null)}};return{busy:e,error:a,insert:(e,t,n)=>s("insert",async()=>{const{id:a,url:r}=await o(e,t,n);GO(function(e,t){const n=UO()?"e-svg":"icon";return{elType:"widget",widgetType:n,settings:DO(n,e,t)}}(a,r),i),nf("Inserted",`"${t}" uploaded & inserted.`)}),replace:(e,t,n)=>s("insert",async()=>{const a=VO();if(!a)throw new Error("Select an icon on the page first");const{id:r,url:i}=await o(e,t,n);window.$e.run("document/elements/settings",{container:a.container,settings:DO(a.widgetType,r,i),options:{external:!0}}),nf("Replaced",`"${t}" is in the selected icon now.`)}),addToMedia:(e,t,n)=>s("media",async()=>{await o(e,t,n),nf("Added to Media",`"${t}" is in your Media Library.`)})}}function KO({value:e,onChange:n}){const a=t.useRef(null),[r,i]=t.useState(e);return t.useEffect(()=>{i(e)},[e]),t.useEffect(()=>{const t=setTimeout(()=>{r!==e&&n(r)},400);return()=>clearTimeout(t)},[r,e,n]),t.useEffect(()=>{const e=e=>{var t;if("/"!==e.key)return;const n=e.target,r=null==n?void 0:n.tagName;"INPUT"===r||"TEXTAREA"===r||(null==n?void 0:n.isContentEditable)||(e.preventDefault(),null==(t=a.current)||t.focus({preventScroll:!0}))};return document.addEventListener("keydown",e),()=>document.removeEventListener("keydown",e)},[]),React.createElement(Hx,null,React.createElement("div",{className:"ks-search-field"},React.createElement("span",{className:"ks-search-icon"},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("circle",{cx:"11",cy:"11",r:"8"}),React.createElement("path",{d:"m21 21-4.3-4.3"}))),React.createElement("input",{ref:a,className:"ks-search-input",type:"text",placeholder:"Search icons…",value:r,onChange:e=>i(e.target.value)}),r&&React.createElement("button",{type:"button",className:"ks-search-clear","aria-label":"Clear search",onClick:()=>{var e;i(""),n(""),null==(e=a.current)||e.focus({preventScroll:!0})}},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"})))))}const qO=qh.div`
  display: grid;
  grid-template-columns: ${({$columns:e})=>`repeat(${e}, 1fr)`};
  gap: ${6}px;
  padding: var(--ks-space-md);
  align-content: start;

  & .icon__card {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    min-height: 2.75rem;
    padding: 0;
    background: var(--ks-base-light);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
    cursor: pointer;
    overflow: visible;
    transition: all 0.15s ease;

    &:hover {
      border-color: var(--ks-base-ultra-light);
    }

    &.active {
      border-color: var(--ks-primary);
    }
  }

  & .icon__preview {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--ks-neutral-light);
  }

  /* Holds the cell's size while its body is still in flight */
  & .icon__pending {
    display: block;
    width: ${16}px;
    height: ${16}px;
    border-radius: var(--ks-radius-sm);
    background: var(--ks-base);
  }

  /* Name tooltip — a label inside the card, revealed on hover */
  & .icon__name {
    position: absolute;
    bottom: -4px;
    left: 50%;
    transform: translate(-50%, 100%);
    max-width: 160px;
    padding: 3px 6px;
    font-size: 10px;
    line-height: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--ks-neutral-light);
    background: var(--ks-base-dark);
    border-radius: var(--ks-radius-md);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.15s ease;
    z-index: 1;
  }

  & .icon__card:hover .icon__name {
    opacity: 1;
  }

  /* Cards on either edge align their tooltip inwards so it stays in view */
  & .icon__card.is-edge-left .icon__name {
    left: 0;
    transform: translate(0, 100%);
  }

  & .icon__card.is-edge-right .icon__name {
    left: auto;
    right: 0;
    transform: translate(0, 100%);
  }

  & .icon__skeleton {
    aspect-ratio: 1;
    min-height: 2.75rem;
    border-radius: var(--ks-radius-lg);
    background: var(--ks-base);
    border: var(--ks-border);
  }

  & .icon__empty {
    grid-column: 1 / -1;
    padding: 40px 20px;
    text-align: center;
    color: var(--ks-neutral-light);
  }
`,JO=qh.div`
  & .icon-detail-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--ks-space-md);
    padding: var(--ks-space-md);
    flex-shrink: 0;
  }

  & .icon-detail-close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    padding: 0;
    flex-shrink: 0;
    background: transparent;
    border: var(--ks-border);
    border-radius: var(--ks-radius-md);
    color: var(--ks-neutral-light);
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: var(--ks-base-light);
      color: var(--ks-neutral-ultra-light);
    }
  }

  & .icon-detail-header-main {
    display: flex;
    align-items: center;
    gap: var(--ks-space-lg);
    min-width: 0;
  }

  & .icon-detail-icon-box {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    background: var(--ks-base);
    border: var(--ks-border);
    border-radius: var(--ks-radius-lg);
    color: var(--ks-neutral-light);
  }

  & .icon-detail-icon-box svg {
    display: block;
    width: ${20}px;
    height: ${20}px;
    color: var(--ks-neutral-light);
  }

  & .icon-detail-title-wrap {
    min-width: 0;
  }

  & .icon-detail-title {
    margin: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-medium);
    line-height: 1.25;
    color: var(--ks-text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .icon-detail-meta {
    margin-top: 2px;
    font-size: var(--ks-font-size-s);
    line-height: 1.2;
    color: var(--ks-neutral-light);
    opacity: 0.7;
  }

  & .icon-detail-note {
    margin: 0 var(--ks-space-md) var(--ks-space-md);
    font-size: var(--ks-font-size-s);
    line-height: 1.4;
    color: var(--ks-neutral-light);
    opacity: 0.7;
  }

  & .icon-detail-error {
    margin: 0 var(--ks-space-md) var(--ks-space-md);
    font-size: var(--ks-font-size-s);
    color: var(--ks-danger);
  }
`,YO=Object.freeze(Object.defineProperty({__proto__:null,default:function(){var e;const[n,a]=t.useState(PR[3].id),[r,i]=t.useState(""),[o,s]=t.useState(null),[l,c]=t.useState(null),{insert:d,replace:u,addToMedia:p,busy:m,error:h}=HO(),[f,g]=t.useState(()=>Boolean(VO()));t.useEffect(()=>{const e=()=>g(Boolean(VO()));return e(),window.addEventListener("elementor/commands/run/after",e),()=>window.removeEventListener("elementor/commands/run/after",e)},[o]);const{data:v={}}=_d({queryKey:["icon-collection-counts"],queryFn:({signal:e})=>async function(e){var t;const n=PR.map(e=>e.id).join(","),a=await jR(`/collections?prefixes=${n}`,e),r={};for(const i of PR){const e=null==(t=null==a?void 0:a[i.id])?void 0:t.total;e&&(r[i.id]=e)}return r}(e),staleTime:1/0}),{data:b=[],isLoading:y}=_d({queryKey:["icons",n,r],queryFn:({signal:e})=>r.trim().length>1?async function(e,t,n){const a=await jR(`/search?query=${encodeURIComponent(t)}&prefix=${e}&limit=999`,n);return((null==a?void 0:a.icons)??[]).map(e=>e.split(":")[1]??e)}(n,r.trim(),e):async function(e,t){const n=await jR(`/collection?prefix=${e}`,t),a=Object.values((null==n?void 0:n.categories)??{}).flat(),r=(null==n?void 0:n.uncategorized)??[];return Array.from(new Set([...a,...r]))}(n,e),staleTime:36e5}),{gridRef:k,columns:w,firstIndex:x,lastIndex:E,padTop:R,padBottom:S}=function(e,n,a){const r=t.useRef(null),[i,o]=t.useState(1),[s,l]=t.useState({start:0,end:0}),c=n+a,d=Math.ceil(e/Math.max(i,1));t.useEffect(()=>{const e=r.current;if(!e)return;const t=()=>{const t=getComputedStyle(e),r=e.clientWidth-parseFloat(t.paddingLeft)-parseFloat(t.paddingRight);!r||r<=0||o(Math.max(1,Math.floor((r+a)/(n+a))))};t();const i=new ResizeObserver(t);return i.observe(e),()=>i.disconnect()},[n,a]),t.useEffect(()=>{const e=Kx(),t=r.current;if(!e||!t)return;let n=null;const a=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(()=>{const n=t.getBoundingClientRect().top-e.getBoundingClientRect().top,a=Math.max(0,-n),r=Math.max(0,Math.floor(a/c)-3),i=Math.ceil(e.clientHeight/c);l({start:r,end:Math.min(d,r+i+6)})})};return a(),e.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{n&&cancelAnimationFrame(n),e.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[c,d,e]);const u=t.useMemo(()=>({firstIndex:s.start*i,lastIndex:Math.min(e,s.end*i),padTop:s.start*c,padBottom:Math.max(0,(d-s.end)*c)}),[s,i,c,d,e]);return{gridRef:r,columns:i,...u}}(b.length,44,6),C=t.useMemo(()=>b.slice(x,E),[b,x,E]),$=t.useMemo(()=>o&&!C.includes(o)?[...C,o]:C,[C,o]),N=BO(n,$);t.useEffect(()=>{var e;null==(e=Kx())||e.scrollTo({top:0})},[n,r]);const T=t.useMemo(()=>PR.map((e,t)=>({category:{id:t,name:e.name,slug:e.id,template_count:v[e.id]??0},label:e.name,count:v[e.id]??0,active:e.id===n,drillable:!1})),[v,n]),M=PR.findIndex(e=>e.id===n),z=(null==(e=PR[M])?void 0:e.name)??n,L=o?N[o]:void 0;return React.createElement(Dx,null,React.createElement(KO,{value:r,onChange:i}),React.createElement(Ux.Parent,null,React.createElement(JR,{isLoading:!1,tabs:T,onSelect:e=>{e.category&&(i(""),a(PR[e.category.id].id))}})),React.createElement(qO,{ref:k,$columns:w},y?Array.from({length:24}).map((e,t)=>React.createElement("div",{className:"icon__skeleton",key:`skeleton-${t}`})):0===b.length?React.createElement("p",{className:"icon__empty"},"No icons found."):React.createElement(React.Fragment,null,R>0&&React.createElement("div",{style:{gridColumn:"1 / -1",height:R}}),C.map((e,t)=>{const n=N[e],a=t%Math.max(w,1),r=0===a?" is-edge-left":a===w-1?" is-edge-right":"";return React.createElement("button",{type:"button",key:e,className:`icon__card${o===e?" active":""}${r}`,onClick:()=>s(e)},n?React.createElement("span",{className:"icon__preview",dangerouslySetInnerHTML:{__html:WR(n,16)}}):React.createElement("span",{className:"icon__pending"}),React.createElement("span",{className:"icon__name"},e))}),S>0&&React.createElement("div",{style:{gridColumn:"1 / -1",height:S}}))),React.createElement(kx,{open:!!o,title:"",autoHeight:!0,backdrop:!1,variant:"ks-sheet--icon-detail",onClose:()=>s(null),footer:o&&React.createElement(React.Fragment,null,React.createElement(vw,{type:"button",disabled:!L,onClick:()=>L&&(async(e,t)=>{const n="data URL";try{await navigator.clipboard.writeText(e),c(t),setTimeout(()=>c(null),1600),nf("Copied!",`"${o}" ${n} copied to clipboard.`,2e3)}catch{nf("Error",`Could not copy the ${n}.`,3e3)}})(`data:image/svg+xml,${encodeURIComponent(WR(L))}`,"url")},"url"===l?"Copied":"Copy Data URL"),React.createElement(vw,{type:"button",disabled:!!m||!L,onClick:()=>o&&L&&p(n,o,WR(L))},"media"===m?"Adding...":"Add to Media"),React.createElement(vw,{type:"button",$variant:"primary",disabled:!!m||!L,onClick:async()=>{if(!o||!L)return;await(f?u:d)(n,o,WR(L))&&s(null)}},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},f?React.createElement(React.Fragment,null,React.createElement("path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}),React.createElement("path",{d:"M3 3v5h5"}),React.createElement("path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"}),React.createElement("path",{d:"M16 16h5v5"})):React.createElement(React.Fragment,null,React.createElement("path",{d:"M12 15V3"}),React.createElement("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),React.createElement("path",{d:"m7 10 5 5 5-5"}))),"insert"===m?f?"Replacing...":"Inserting...":f?"Replace":"Insert"))},o&&React.createElement(JO,null,React.createElement("div",{className:"icon-detail-header"},React.createElement("div",{className:"icon-detail-header-main"},React.createElement("div",{className:"icon-detail-icon-box"},L&&React.createElement("span",{dangerouslySetInnerHTML:{__html:WR(L,20)}})),React.createElement("div",{className:"icon-detail-title-wrap"},React.createElement("h4",{className:"icon-detail-title"},o),React.createElement("div",{className:"icon-detail-meta"},z," · ",n))),React.createElement("button",{type:"button",className:"icon-detail-close","aria-label":"Close",onClick:()=>s(null)},React.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 6 6 18"}),React.createElement("path",{d:"m6 6 12 12"})))),f&&React.createElement("p",{className:"icon-detail-note"},"Replaces the icon of the selected element. To add a new one instead, select its container."),h&&React.createElement("p",{className:"icon-detail-error"},h))))}},Symbol.toStringTag,{value:"Module"}));function XO(){var e,t,n,a;return(null==(a=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.editorStylesRepository)?void 0:t.stylesRepository)?void 0:n.getProviderByKey)?void 0:a.call(n,"global-classes"))??null}function QO(e){var t;return Boolean(null==(t=null==e?void 0:e.variants)?void 0:t.some(e=>(null==e?void 0:e.props)&&Object.keys(e.props).length>0))}async function ZO(){var e;const t=null==(e=XO())?void 0:e.actions;if(!(null==t?void 0:t.all))return[];const n=await async function(){var e,t,n,a;const r=new Map,i=null==(n=null==(t=null==(e=window.elementorV2)?void 0:e.httpClient)?void 0:t.httpService)?void 0:n.call(t);if(!i)return r;try{const e=await i.get("elementor/v1/global-classes/usage"),t=(null==(a=null==e?void 0:e.data)?void 0:a.data)??(null==e?void 0:e.data)??{};for(const[n,a]of Object.entries(t))Array.isArray(a)&&r.set(n,a)}catch{}return r}();return t.all().map(e=>{const t=n.get(e.id)??[];return{id:e.id,label:e.label,pages:t,total:t.reduce((e,t)=>e+(t.total??0),0),styled:QO(e)}})}function eP(e){var t,n,a,r;const i=null==(t=XO())?void 0:t.actions;if(!(null==i?void 0:i.delete))throw new Error("Global classes are not editable here");i.delete(e),null==(r=null==(a=null==(n=window.elementorV2)?void 0:n.editorDocuments)?void 0:a.setDocumentModifiedStatus)||r.call(a,!0)}function tP(){var e,t,n;return String((null==(n=null==(t=null==(e=window.elementor)?void 0:e.documents)?void 0:t.getCurrentId)?void 0:n.call(t))??"")}function nP(){const[e,n]=t.useState(null),[a,r]=t.useState(!1),[i,o]=t.useState(""),[s,l]=t.useState("all"),c=function(){var e;const t=null==(e=XO())?void 0:e.actions;return Boolean((null==t?void 0:t.all)&&(null==t?void 0:t.delete))}(),d=t.useCallback(async()=>{if(c){r(!0);try{n(await ZO())}finally{r(!1)}}},[c]);t.useEffect(()=>{d()},[d]);const u=t.useMemo(()=>{const t=i.trim().toLowerCase();return(e??[]).filter(e=>!("unused"===s&&e.total>0)&&(("unstyled"!==s||!e.styled)&&!(t&&!e.label.toLowerCase().includes(t))))},[e,i,s]),p=t.useMemo(()=>(e??[]).filter(e=>0===e.total),[e]),m=t.useCallback(e=>{try{e.forEach(eP)}catch(a){return void nf("Could not delete",a.message,5e3)}const t=new Set(e);n(e=>(e??[]).filter(e=>!t.has(e.id))),nf(1===e.length?"Class deleted":"Classes deleted",(1===e.length?"1 class is":`${e.length} classes are`)+" gone. Save the page to make it permanent.",5e3)},[]),h=t.useCallback(async(e,t)=>{const a=t.trim();if(!a||a===e.label)return!0;const r=yf(a,[e.label]);if(r)return nf("Name not allowed",r,4e3),!1;try{await xf([{id:e.id,from:e.label,to:a}])}catch(i){return nf("Could not rename",i.message,5e3),!1}return n(t=>(t??[]).map(t=>t.id===e.id?{...t,label:a}:t)),!0},[]),f=t.useCallback(e=>{if(function(e){var t,n,a,r;const i=tP(),o=e.pages.find(e=>String(e.pageId)===i),s=null==(t=null==o?void 0:o.elements)?void 0:t[0];return!!s&&(null==(r=null==(a=null==(n=window.elementorV2)?void 0:n.editorElements)?void 0:a.selectElement)||r.call(a,s),!0)}(e))return;const t=e.pages[0];nf("Not on this page",t?`"${e.label}" is used on ${t.title}, which isn't open.`:`"${e.label}" isn't used anywhere.`,4e3)},[]);return{supported:c,loading:a,items:e??[],visible:u,unused:p,search:i,setSearch:o,filter:s,setFilter:l,reload:d,remove:m,rename:h,reveal:f,currentPage:tP()}}function aP(){const{supported:e,loading:n,items:a,visible:r,unused:i,search:o,setSearch:s,filter:l,setFilter:c,remove:d,rename:u,reveal:p}=nP(),[m,h]=t.useState(new Set),[f,g]=t.useState(null),[v,b]=t.useState(""),[y,k]=t.useState(null);if(!e)return React.createElement(oP,null,React.createElement("h4",null,"Classes"),React.createElement("p",null,"This editor doesn't expose global classes. Switch the site to Elementor 4 to manage them here."));const w=r.length>0&&r.every(e=>m.has(e.id)),x=a.filter(e=>m.has(e.id)),E=async e=>{await u(e,v)&&g(null)};return React.createElement(React.Fragment,null,React.createElement(iP,null,React.createElement("div",{className:"classes__controls"},React.createElement("input",{type:"search",className:"classes__search",placeholder:"Search classes",value:o,onChange:e=>s(e.target.value)}),React.createElement(Uw,{ariaLabel:"Which classes to show",full:!0,value:l,options:[{value:"all",label:`All ${a.length}`},{value:"unused",label:`Unused ${i.length}`},{value:"unstyled",label:"No styles"}],onChange:e=>c(e)})),n&&React.createElement("p",{className:"classes__note"},"Reading the site's classes…"),!n&&0===r.length&&React.createElement("p",{className:"classes__note"},0===a.length?"This site has no global classes yet.":"Nothing matches."),r.length>0&&React.createElement("label",{className:"classes__all"},React.createElement("input",{type:"checkbox",checked:w,onChange:()=>h(e=>{const t=new Set(e);return r.forEach(e=>w?t.delete(e.id):t.add(e.id)),t})}),m.size>0?`${m.size} selected`:`Select all ${r.length}`),React.createElement("ul",{className:"classes__list"},r.map(e=>React.createElement("li",{key:e.id,className:"classes__item"+(m.has(e.id)?" is-selected":"")},React.createElement("input",{type:"checkbox",className:"classes__check",checked:m.has(e.id),onChange:()=>{return t=e.id,h(e=>{const n=new Set(e);return n.has(t)?n.delete(t):n.add(t),n});var t},"aria-label":`Select ${e.label}`}),f===e.id?React.createElement("input",{autoFocus:!0,className:"classes__rename",value:v,onChange:e=>b(e.target.value),onBlur:()=>E(e),onKeyDown:t=>{"Enter"===t.key&&E(e),"Escape"===t.key&&g(null)}}):React.createElement("button",{type:"button",className:"classes__name",onClick:()=>p(e),title:"Select the first element using this class"},React.createElement("span",{className:"classes__label"},e.label),React.createElement("span",{className:"classes__meta"},function(e){if(0===e.total)return e.styled?"Unused":"Unused · no styles";const t=`${e.total} ${1===e.total?"use":"uses"}`,n=e.pages.length>1?` · ${e.pages.length} pages`:"",a=e.styled?"":" · no styles";return t+n+a}(e))),React.createElement("div",{className:"classes__actions"},React.createElement(bw,{type:"button","aria-label":`Rename ${e.label}`,title:"Rename",onClick:()=>(e=>{g(e.id),b(e.label)})(e)},React.createElement("svg",{...rP},React.createElement("path",{d:"M12 20h9"}),React.createElement("path",{d:"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"}))),React.createElement(bw,{type:"button","aria-label":`Delete ${e.label}`,title:"Delete",onClick:()=>k([e])},React.createElement("svg",{...rP},React.createElement("path",{d:"M3 6h18"}),React.createElement("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),React.createElement("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}))))))),x.length>0&&React.createElement("div",{className:"classes__bulk"},React.createElement(vw,{type:"button",onClick:()=>h(new Set)},"Clear"),React.createElement(vw,{type:"button",$variant:"danger",onClick:()=>k(x)},"Delete ",x.length)),0===x.length&&i.length>0&&React.createElement(vw,{type:"button",$full:!0,onClick:()=>h(new Set(i.map(e=>e.id)))},"Select ",i.length," unused ",1===i.length?"class":"classes")),React.createElement(kx,{open:Boolean(y),title:y&&y.length>1?"Delete classes":"Delete class",autoHeight:!0,onClose:()=>k(null),footer:React.createElement(React.Fragment,null,React.createElement(vw,{type:"button",onClick:()=>k(null)},"Cancel"),React.createElement(vw,{type:"button",$variant:"danger",onClick:()=>{d((y??[]).map(e=>e.id)),h(new Set),k(null)}},"Delete"))},React.createElement("p",{className:"classes__warning"},y&&1===y.length?React.createElement(React.Fragment,null,React.createElement("strong",null,y[0].label)," will be removed from the whole site, along with its styles."):React.createElement(React.Fragment,null,null==y?void 0:y.length," classes will be removed from the whole site, along with their styles.")," ","This takes effect when you save the page.")))}const rP={xmlns:"http://www.w3.org/2000/svg",width:12,height:12,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},iP=qh.div`
  display: flex;
  flex-direction: column;
  gap: var(--ks-space-md);
  padding: var(--ks-space-md) var(--ks-space-xl) var(--ks-space-xl);

  & .classes__controls {
    display: flex;
    flex-direction: column;
    gap: var(--ks-space-sm);
  }

  & .classes__search {
    width: 100%;
    box-sizing: border-box;
    padding: 7px 10px;
    font: inherit;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text);
    background: var(--ks-base);
    border: 1px solid var(--ks-input-border-color);
    border-radius: var(--ks-radius-md);
    outline: none;

    &:focus {
      border-color: var(--ks-primary);
    }
  }

  & .classes__all {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    padding: 0 8px;
    font-size: 10px;
    color: var(--ks-text-muted);
    cursor: pointer;
    user-select: none;
  }

  & .classes__check {
    flex-shrink: 0;
    margin: 0;
    accent-color: var(--ks-primary);
    cursor: pointer;
  }

  /* Pinned to the bottom of the panel: with a long list the bar would
     otherwise sit below the fold, and the actions for a selection you can see
     have to be reachable without scrolling to the end. */
  & .classes__bulk {
    position: sticky;
    bottom: 0;
    z-index: 1;
    display: flex;
    gap: var(--ks-space-sm);
    margin: 0 calc(var(--ks-space-xl) * -1) calc(var(--ks-space-xl) * -1);
    padding: var(--ks-space-md) var(--ks-space-xl);
    background: var(--ks-base);
    border-top: 1px solid var(--ks-input-item-border-color);

    & > * {
      flex: 1;
    }
  }

  & .classes__note {
    margin: var(--ks-space-md) 0;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text-muted);
    text-align: center;
  }

  & .classes__list {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  & .classes__item {
    display: flex;
    align-items: center;
    gap: var(--ks-space-sm);
    padding: 6px 8px;
    border-radius: var(--ks-radius-md);

    &:hover {
      background: var(--ks-base-light);
    }

    &.is-selected {
      background: var(--ks-base-light);
    }
  }

  /* The actions are quiet until the row is hovered, so a long list reads as
     names rather than as a wall of buttons. */
  & .classes__actions {
    display: flex;
    gap: 4px;
    margin-left: auto;
    opacity: 0;
    transition: opacity 0.15s ease;
  }

  & .classes__item:hover .classes__actions,
  & .classes__item:focus-within .classes__actions {
    opacity: 1;
  }

  & .classes__name {
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
    padding: 0;
    text-align: left;
    background: transparent;
    border: none;
    cursor: pointer;
  }

  & .classes__label {
    overflow: hidden;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .classes__meta {
    font-size: 10px;
    line-height: 1.4;
    color: var(--ks-text-muted);
  }

  & .classes__rename {
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    font: inherit;
    font-size: var(--ks-font-size-s);
    color: var(--ks-text);
    background: var(--ks-base);
    border: 1px solid var(--ks-primary);
    border-radius: var(--ks-radius-sm);
    outline: none;
  }

  & .classes__warning {
    margin: 0;
    font-size: var(--ks-font-size-s);
    line-height: 1.6;
    color: var(--ks-text);
  }
`,oP=qh.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ks-space-sm);
  padding: 48px var(--ks-space-xl);
  text-align: center;
  color: var(--ks-text-muted);

  & h4 {
    margin: 0;
    font-size: var(--ks-font-size-m);
    font-weight: var(--ks-font-weight-medium);
    color: var(--ks-text);
  }

  & p {
    margin: 0;
    max-width: 240px;
    font-size: var(--ks-font-size-s);
    line-height: 1.5;
  }
`,sP={xmlns:"http://www.w3.org/2000/svg",width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},lP=[{id:"framework",name:"Kitstarter Framework",description:"Generate a design system as Elementor variables — colours first.",view:e=>React.createElement(cO,{onBack:e}),ownHeader:!0,icon:React.createElement("svg",{...sP},React.createElement("circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}),React.createElement("circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}),React.createElement("circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}),React.createElement("circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}),React.createElement("path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"}))},{hidden:!0,id:"classes",name:"Global classes",description:"Every class on the site, where it is used, and what can go.",view:React.createElement(aP,null),icon:React.createElement("svg",{...sP},React.createElement("path",{d:"M4 7V5a2 2 0 0 1 2-2h2"}),React.createElement("path",{d:"M16 3h2a2 2 0 0 1 2 2v2"}),React.createElement("path",{d:"M20 17v2a2 2 0 0 1-2 2h-2"}),React.createElement("path",{d:"M8 21H6a2 2 0 0 1-2-2v-2"}),React.createElement("path",{d:"m9 15 3-8 3 8"}),React.createElement("path",{d:"M10.5 12h3"}))}];const cP=Object.freeze(Object.defineProperty({__proto__:null,default:function(){const[e,n]=t.useState(null),a=lP.find(t=>t.id===e);if(a){const e=()=>n(null),t="function"==typeof a.view?a.view(e):a.view;return a.ownHeader?React.createElement(Dx,{fill:!0},t):React.createElement(Dx,{fill:!0},React.createElement(Yz,{title:a.name,backLabel:"Back to tools",onBack:e}),t)}return React.createElement(Dx,null,React.createElement(Qz,null,lP.filter(e=>!e.hidden).map(e=>React.createElement("li",{key:e.id},React.createElement(eL,{type:"button",title:e.description,onClick:()=>n(e.id)},React.createElement("span",{className:"tool__icon"},e.icon),React.createElement("span",{className:"tool__name"},e.name))))))}},Symbol.toStringTag,{value:"Module"}))}(ReactDOM,React);

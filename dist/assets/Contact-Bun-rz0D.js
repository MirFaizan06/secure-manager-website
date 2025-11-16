import{j as V,m as B,A as Ui}from"./framer-motion-BL0l7jyO.js";import{r as hr}from"./react-vendor-BDu7QTk1.js";import{g as na,_ as ra,b as ia,a as Oe,c as sa,F as oa,L as aa,e as Ot,S as la,d as ua,C as ha,r as Bi,i as ca,f as fa}from"./firebase-C0Y1UK-2.js";import{a as da}from"./firebase-CLlS1BDx.js";import{E as pr,G as pa,H as ma,I as ga,m as _a,J as qi,k as ya,z as va,K as _s,o as Ea,A as Ta}from"./index-C2_38WsD.js";import{S as wa,F as Ia}from"./SEO-8K3rZdcc.js";import"./helmet-AO4sRF0l.js";var $i=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ys;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(v,d){function m(){}m.prototype=d.prototype,v.D=d.prototype,v.prototype=new m,v.prototype.constructor=v,v.C=function(_,y,T){for(var p=Array(arguments.length-2),Pt=2;Pt<arguments.length;Pt++)p[Pt-2]=arguments[Pt];return d.prototype[y].apply(_,p)}}function e(){this.blockSize=-1}function i(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(i,e),i.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(v,d,m){m||(m=0);var _=Array(16);if(typeof d=="string")for(var y=0;16>y;++y)_[y]=d.charCodeAt(m++)|d.charCodeAt(m++)<<8|d.charCodeAt(m++)<<16|d.charCodeAt(m++)<<24;else for(y=0;16>y;++y)_[y]=d[m++]|d[m++]<<8|d[m++]<<16|d[m++]<<24;d=v.g[0],m=v.g[1],y=v.g[2];var T=v.g[3],p=d+(T^m&(y^T))+_[0]+3614090360&4294967295;d=m+(p<<7&4294967295|p>>>25),p=T+(y^d&(m^y))+_[1]+3905402710&4294967295,T=d+(p<<12&4294967295|p>>>20),p=y+(m^T&(d^m))+_[2]+606105819&4294967295,y=T+(p<<17&4294967295|p>>>15),p=m+(d^y&(T^d))+_[3]+3250441966&4294967295,m=y+(p<<22&4294967295|p>>>10),p=d+(T^m&(y^T))+_[4]+4118548399&4294967295,d=m+(p<<7&4294967295|p>>>25),p=T+(y^d&(m^y))+_[5]+1200080426&4294967295,T=d+(p<<12&4294967295|p>>>20),p=y+(m^T&(d^m))+_[6]+2821735955&4294967295,y=T+(p<<17&4294967295|p>>>15),p=m+(d^y&(T^d))+_[7]+4249261313&4294967295,m=y+(p<<22&4294967295|p>>>10),p=d+(T^m&(y^T))+_[8]+1770035416&4294967295,d=m+(p<<7&4294967295|p>>>25),p=T+(y^d&(m^y))+_[9]+2336552879&4294967295,T=d+(p<<12&4294967295|p>>>20),p=y+(m^T&(d^m))+_[10]+4294925233&4294967295,y=T+(p<<17&4294967295|p>>>15),p=m+(d^y&(T^d))+_[11]+2304563134&4294967295,m=y+(p<<22&4294967295|p>>>10),p=d+(T^m&(y^T))+_[12]+1804603682&4294967295,d=m+(p<<7&4294967295|p>>>25),p=T+(y^d&(m^y))+_[13]+4254626195&4294967295,T=d+(p<<12&4294967295|p>>>20),p=y+(m^T&(d^m))+_[14]+2792965006&4294967295,y=T+(p<<17&4294967295|p>>>15),p=m+(d^y&(T^d))+_[15]+1236535329&4294967295,m=y+(p<<22&4294967295|p>>>10),p=d+(y^T&(m^y))+_[1]+4129170786&4294967295,d=m+(p<<5&4294967295|p>>>27),p=T+(m^y&(d^m))+_[6]+3225465664&4294967295,T=d+(p<<9&4294967295|p>>>23),p=y+(d^m&(T^d))+_[11]+643717713&4294967295,y=T+(p<<14&4294967295|p>>>18),p=m+(T^d&(y^T))+_[0]+3921069994&4294967295,m=y+(p<<20&4294967295|p>>>12),p=d+(y^T&(m^y))+_[5]+3593408605&4294967295,d=m+(p<<5&4294967295|p>>>27),p=T+(m^y&(d^m))+_[10]+38016083&4294967295,T=d+(p<<9&4294967295|p>>>23),p=y+(d^m&(T^d))+_[15]+3634488961&4294967295,y=T+(p<<14&4294967295|p>>>18),p=m+(T^d&(y^T))+_[4]+3889429448&4294967295,m=y+(p<<20&4294967295|p>>>12),p=d+(y^T&(m^y))+_[9]+568446438&4294967295,d=m+(p<<5&4294967295|p>>>27),p=T+(m^y&(d^m))+_[14]+3275163606&4294967295,T=d+(p<<9&4294967295|p>>>23),p=y+(d^m&(T^d))+_[3]+4107603335&4294967295,y=T+(p<<14&4294967295|p>>>18),p=m+(T^d&(y^T))+_[8]+1163531501&4294967295,m=y+(p<<20&4294967295|p>>>12),p=d+(y^T&(m^y))+_[13]+2850285829&4294967295,d=m+(p<<5&4294967295|p>>>27),p=T+(m^y&(d^m))+_[2]+4243563512&4294967295,T=d+(p<<9&4294967295|p>>>23),p=y+(d^m&(T^d))+_[7]+1735328473&4294967295,y=T+(p<<14&4294967295|p>>>18),p=m+(T^d&(y^T))+_[12]+2368359562&4294967295,m=y+(p<<20&4294967295|p>>>12),p=d+(m^y^T)+_[5]+4294588738&4294967295,d=m+(p<<4&4294967295|p>>>28),p=T+(d^m^y)+_[8]+2272392833&4294967295,T=d+(p<<11&4294967295|p>>>21),p=y+(T^d^m)+_[11]+1839030562&4294967295,y=T+(p<<16&4294967295|p>>>16),p=m+(y^T^d)+_[14]+4259657740&4294967295,m=y+(p<<23&4294967295|p>>>9),p=d+(m^y^T)+_[1]+2763975236&4294967295,d=m+(p<<4&4294967295|p>>>28),p=T+(d^m^y)+_[4]+1272893353&4294967295,T=d+(p<<11&4294967295|p>>>21),p=y+(T^d^m)+_[7]+4139469664&4294967295,y=T+(p<<16&4294967295|p>>>16),p=m+(y^T^d)+_[10]+3200236656&4294967295,m=y+(p<<23&4294967295|p>>>9),p=d+(m^y^T)+_[13]+681279174&4294967295,d=m+(p<<4&4294967295|p>>>28),p=T+(d^m^y)+_[0]+3936430074&4294967295,T=d+(p<<11&4294967295|p>>>21),p=y+(T^d^m)+_[3]+3572445317&4294967295,y=T+(p<<16&4294967295|p>>>16),p=m+(y^T^d)+_[6]+76029189&4294967295,m=y+(p<<23&4294967295|p>>>9),p=d+(m^y^T)+_[9]+3654602809&4294967295,d=m+(p<<4&4294967295|p>>>28),p=T+(d^m^y)+_[12]+3873151461&4294967295,T=d+(p<<11&4294967295|p>>>21),p=y+(T^d^m)+_[15]+530742520&4294967295,y=T+(p<<16&4294967295|p>>>16),p=m+(y^T^d)+_[2]+3299628645&4294967295,m=y+(p<<23&4294967295|p>>>9),p=d+(y^(m|~T))+_[0]+4096336452&4294967295,d=m+(p<<6&4294967295|p>>>26),p=T+(m^(d|~y))+_[7]+1126891415&4294967295,T=d+(p<<10&4294967295|p>>>22),p=y+(d^(T|~m))+_[14]+2878612391&4294967295,y=T+(p<<15&4294967295|p>>>17),p=m+(T^(y|~d))+_[5]+4237533241&4294967295,m=y+(p<<21&4294967295|p>>>11),p=d+(y^(m|~T))+_[12]+1700485571&4294967295,d=m+(p<<6&4294967295|p>>>26),p=T+(m^(d|~y))+_[3]+2399980690&4294967295,T=d+(p<<10&4294967295|p>>>22),p=y+(d^(T|~m))+_[10]+4293915773&4294967295,y=T+(p<<15&4294967295|p>>>17),p=m+(T^(y|~d))+_[1]+2240044497&4294967295,m=y+(p<<21&4294967295|p>>>11),p=d+(y^(m|~T))+_[8]+1873313359&4294967295,d=m+(p<<6&4294967295|p>>>26),p=T+(m^(d|~y))+_[15]+4264355552&4294967295,T=d+(p<<10&4294967295|p>>>22),p=y+(d^(T|~m))+_[6]+2734768916&4294967295,y=T+(p<<15&4294967295|p>>>17),p=m+(T^(y|~d))+_[13]+1309151649&4294967295,m=y+(p<<21&4294967295|p>>>11),p=d+(y^(m|~T))+_[4]+4149444226&4294967295,d=m+(p<<6&4294967295|p>>>26),p=T+(m^(d|~y))+_[11]+3174756917&4294967295,T=d+(p<<10&4294967295|p>>>22),p=y+(d^(T|~m))+_[2]+718787259&4294967295,y=T+(p<<15&4294967295|p>>>17),p=m+(T^(y|~d))+_[9]+3951481745&4294967295,v.g[0]=v.g[0]+d&4294967295,v.g[1]=v.g[1]+(y+(p<<21&4294967295|p>>>11))&4294967295,v.g[2]=v.g[2]+y&4294967295,v.g[3]=v.g[3]+T&4294967295}i.prototype.u=function(v,d){d===void 0&&(d=v.length);for(var m=d-this.blockSize,_=this.B,y=this.h,T=0;T<d;){if(y==0)for(;T<=m;)s(this,v,T),T+=this.blockSize;if(typeof v=="string"){for(;T<d;)if(_[y++]=v.charCodeAt(T++),y==this.blockSize){s(this,_),y=0;break}}else for(;T<d;)if(_[y++]=v[T++],y==this.blockSize){s(this,_),y=0;break}}this.h=y,this.o+=d},i.prototype.v=function(){var v=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);v[0]=128;for(var d=1;d<v.length-8;++d)v[d]=0;var m=8*this.o;for(d=v.length-8;d<v.length;++d)v[d]=m&255,m/=256;for(this.u(v),v=Array(16),d=m=0;4>d;++d)for(var _=0;32>_;_+=8)v[m++]=this.g[d]>>>_&255;return v};function a(v,d){var m=c;return Object.prototype.hasOwnProperty.call(m,v)?m[v]:m[v]=d(v)}function u(v,d){this.h=d;for(var m=[],_=!0,y=v.length-1;0<=y;y--){var T=v[y]|0;_&&T==d||(m[y]=T,_=!1)}this.g=m}var c={};function f(v){return-128<=v&&128>v?a(v,function(d){return new u([d|0],0>d?-1:0)}):new u([v|0],0>v?-1:0)}function g(v){if(isNaN(v)||!isFinite(v))return A;if(0>v)return k(g(-v));for(var d=[],m=1,_=0;v>=m;_++)d[_]=v/m|0,m*=4294967296;return new u(d,0)}function w(v,d){if(v.length==0)throw Error("number format error: empty string");if(d=d||10,2>d||36<d)throw Error("radix out of range: "+d);if(v.charAt(0)=="-")return k(w(v.substring(1),d));if(0<=v.indexOf("-"))throw Error('number format error: interior "-" character');for(var m=g(Math.pow(d,8)),_=A,y=0;y<v.length;y+=8){var T=Math.min(8,v.length-y),p=parseInt(v.substring(y,y+T),d);8>T?(T=g(Math.pow(d,T)),_=_.j(T).add(g(p))):(_=_.j(m),_=_.add(g(p)))}return _}var A=f(0),S=f(1),C=f(16777216);r=u.prototype,r.m=function(){if(M(this))return-k(this).m();for(var v=0,d=1,m=0;m<this.g.length;m++){var _=this.i(m);v+=(0<=_?_:4294967296+_)*d,d*=4294967296}return v},r.toString=function(v){if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(N(this))return"0";if(M(this))return"-"+k(this).toString(v);for(var d=g(Math.pow(v,6)),m=this,_="";;){var y=ot(m,d).g;m=Q(m,y.j(d));var T=((0<m.g.length?m.g[0]:m.h)>>>0).toString(v);if(m=y,N(m))return T+_;for(;6>T.length;)T="0"+T;_=T+_}},r.i=function(v){return 0>v?0:v<this.g.length?this.g[v]:this.h};function N(v){if(v.h!=0)return!1;for(var d=0;d<v.g.length;d++)if(v.g[d]!=0)return!1;return!0}function M(v){return v.h==-1}r.l=function(v){return v=Q(this,v),M(v)?-1:N(v)?0:1};function k(v){for(var d=v.g.length,m=[],_=0;_<d;_++)m[_]=~v.g[_];return new u(m,~v.h).add(S)}r.abs=function(){return M(this)?k(this):this},r.add=function(v){for(var d=Math.max(this.g.length,v.g.length),m=[],_=0,y=0;y<=d;y++){var T=_+(this.i(y)&65535)+(v.i(y)&65535),p=(T>>>16)+(this.i(y)>>>16)+(v.i(y)>>>16);_=p>>>16,T&=65535,p&=65535,m[y]=p<<16|T}return new u(m,m[m.length-1]&-2147483648?-1:0)};function Q(v,d){return v.add(k(d))}r.j=function(v){if(N(this)||N(v))return A;if(M(this))return M(v)?k(this).j(k(v)):k(k(this).j(v));if(M(v))return k(this.j(k(v)));if(0>this.l(C)&&0>v.l(C))return g(this.m()*v.m());for(var d=this.g.length+v.g.length,m=[],_=0;_<2*d;_++)m[_]=0;for(_=0;_<this.g.length;_++)for(var y=0;y<v.g.length;y++){var T=this.i(_)>>>16,p=this.i(_)&65535,Pt=v.i(y)>>>16,ce=v.i(y)&65535;m[2*_+2*y]+=p*ce,K(m,2*_+2*y),m[2*_+2*y+1]+=T*ce,K(m,2*_+2*y+1),m[2*_+2*y+1]+=p*Pt,K(m,2*_+2*y+1),m[2*_+2*y+2]+=T*Pt,K(m,2*_+2*y+2)}for(_=0;_<d;_++)m[_]=m[2*_+1]<<16|m[2*_];for(_=d;_<2*d;_++)m[_]=0;return new u(m,0)};function K(v,d){for(;(v[d]&65535)!=v[d];)v[d+1]+=v[d]>>>16,v[d]&=65535,d++}function X(v,d){this.g=v,this.h=d}function ot(v,d){if(N(d))throw Error("division by zero");if(N(v))return new X(A,A);if(M(v))return d=ot(k(v),d),new X(k(d.g),k(d.h));if(M(d))return d=ot(v,k(d)),new X(k(d.g),d.h);if(30<v.g.length){if(M(v)||M(d))throw Error("slowDivide_ only works with positive integers.");for(var m=S,_=d;0>=_.l(v);)m=Ut(m),_=Ut(_);var y=_t(m,1),T=_t(_,1);for(_=_t(_,2),m=_t(m,2);!N(_);){var p=T.add(_);0>=p.l(v)&&(y=y.add(m),T=p),_=_t(_,1),m=_t(m,1)}return d=Q(v,y.j(d)),new X(y,d)}for(y=A;0<=v.l(d);){for(m=Math.max(1,Math.floor(v.m()/d.m())),_=Math.ceil(Math.log(m)/Math.LN2),_=48>=_?1:Math.pow(2,_-48),T=g(m),p=T.j(d);M(p)||0<p.l(v);)m-=_,T=g(m),p=T.j(d);N(T)&&(T=S),y=y.add(T),v=Q(v,p)}return new X(y,v)}r.A=function(v){return ot(this,v).h},r.and=function(v){for(var d=Math.max(this.g.length,v.g.length),m=[],_=0;_<d;_++)m[_]=this.i(_)&v.i(_);return new u(m,this.h&v.h)},r.or=function(v){for(var d=Math.max(this.g.length,v.g.length),m=[],_=0;_<d;_++)m[_]=this.i(_)|v.i(_);return new u(m,this.h|v.h)},r.xor=function(v){for(var d=Math.max(this.g.length,v.g.length),m=[],_=0;_<d;_++)m[_]=this.i(_)^v.i(_);return new u(m,this.h^v.h)};function Ut(v){for(var d=v.g.length+1,m=[],_=0;_<d;_++)m[_]=v.i(_)<<1|v.i(_-1)>>>31;return new u(m,v.h)}function _t(v,d){var m=d>>5;d%=32;for(var _=v.g.length-m,y=[],T=0;T<_;T++)y[T]=0<d?v.i(T+m)>>>d|v.i(T+m+1)<<32-d:v.i(T+m);return new u(y,v.h)}i.prototype.digest=i.prototype.v,i.prototype.reset=i.prototype.s,i.prototype.update=i.prototype.u,u.prototype.add=u.prototype.add,u.prototype.multiply=u.prototype.j,u.prototype.modulo=u.prototype.A,u.prototype.compare=u.prototype.l,u.prototype.toNumber=u.prototype.m,u.prototype.toString=u.prototype.toString,u.prototype.getBits=u.prototype.i,u.fromNumber=g,u.fromString=w,ys=u}).apply(typeof $i<"u"?$i:typeof self<"u"?self:typeof window<"u"?window:{});var fn=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var vs,Ce,Es,_n,mr,Ts,ws,Is;(function(){var r,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(n,o,l){return n==Array.prototype||n==Object.prototype||(n[o]=l.value),n};function e(n){n=[typeof globalThis=="object"&&globalThis,n,typeof window=="object"&&window,typeof self=="object"&&self,typeof fn=="object"&&fn];for(var o=0;o<n.length;++o){var l=n[o];if(l&&l.Math==Math)return l}throw Error("Cannot find global object")}var i=e(this);function s(n,o){if(o)t:{var l=i;n=n.split(".");for(var h=0;h<n.length-1;h++){var E=n[h];if(!(E in l))break t;l=l[E]}n=n[n.length-1],h=l[n],o=o(h),o!=h&&o!=null&&t(l,n,{configurable:!0,writable:!0,value:o})}}function a(n,o){n instanceof String&&(n+="");var l=0,h=!1,E={next:function(){if(!h&&l<n.length){var I=l++;return{value:o(I,n[I]),done:!1}}return h=!0,{done:!0,value:void 0}}};return E[Symbol.iterator]=function(){return E},E}s("Array.prototype.values",function(n){return n||function(){return a(this,function(o,l){return l})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var u=u||{},c=this||self;function f(n){var o=typeof n;return o=o!="object"?o:n?Array.isArray(n)?"array":o:"null",o=="array"||o=="object"&&typeof n.length=="number"}function g(n){var o=typeof n;return o=="object"&&n!=null||o=="function"}function w(n,o,l){return n.call.apply(n.bind,arguments)}function A(n,o,l){if(!n)throw Error();if(2<arguments.length){var h=Array.prototype.slice.call(arguments,2);return function(){var E=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(E,h),n.apply(o,E)}}return function(){return n.apply(o,arguments)}}function S(n,o,l){return S=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?w:A,S.apply(null,arguments)}function C(n,o){var l=Array.prototype.slice.call(arguments,1);return function(){var h=l.slice();return h.push.apply(h,arguments),n.apply(this,h)}}function N(n,o){function l(){}l.prototype=o.prototype,n.aa=o.prototype,n.prototype=new l,n.prototype.constructor=n,n.Qb=function(h,E,I){for(var x=Array(arguments.length-2),U=2;U<arguments.length;U++)x[U-2]=arguments[U];return o.prototype[E].apply(h,x)}}function M(n){const o=n.length;if(0<o){const l=Array(o);for(let h=0;h<o;h++)l[h]=n[h];return l}return[]}function k(n,o){for(let l=1;l<arguments.length;l++){const h=arguments[l];if(f(h)){const E=n.length||0,I=h.length||0;n.length=E+I;for(let x=0;x<I;x++)n[E+x]=h[x]}else n.push(h)}}class Q{constructor(o,l){this.i=o,this.j=l,this.h=0,this.g=null}get(){let o;return 0<this.h?(this.h--,o=this.g,this.g=o.next,o.next=null):o=this.i(),o}}function K(n){return/^[\s\xa0]*$/.test(n)}function X(){var n=c.navigator;return n&&(n=n.userAgent)?n:""}function ot(n){return ot[" "](n),n}ot[" "]=function(){};var Ut=X().indexOf("Gecko")!=-1&&!(X().toLowerCase().indexOf("webkit")!=-1&&X().indexOf("Edge")==-1)&&!(X().indexOf("Trident")!=-1||X().indexOf("MSIE")!=-1)&&X().indexOf("Edge")==-1;function _t(n,o,l){for(const h in n)o.call(l,n[h],h,n)}function v(n,o){for(const l in n)o.call(void 0,n[l],l,n)}function d(n){const o={};for(const l in n)o[l]=n[l];return o}const m="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _(n,o){let l,h;for(let E=1;E<arguments.length;E++){h=arguments[E];for(l in h)n[l]=h[l];for(let I=0;I<m.length;I++)l=m[I],Object.prototype.hasOwnProperty.call(h,l)&&(n[l]=h[l])}}function y(n){var o=1;n=n.split(":");const l=[];for(;0<o&&n.length;)l.push(n.shift()),o--;return n.length&&l.push(n.join(":")),l}function T(n){c.setTimeout(()=>{throw n},0)}function p(){var n=Un;let o=null;return n.g&&(o=n.g,n.g=n.g.next,n.g||(n.h=null),o.next=null),o}class Pt{constructor(){this.h=this.g=null}add(o,l){const h=ce.get();h.set(o,l),this.h?this.h.next=h:this.g=h,this.h=h}}var ce=new Q(()=>new To,n=>n.reset());class To{constructor(){this.next=this.g=this.h=null}set(o,l){this.h=o,this.g=l,this.next=null}reset(){this.next=this.g=this.h=null}}let fe,de=!1,Un=new Pt,Ur=()=>{const n=c.Promise.resolve(void 0);fe=()=>{n.then(wo)}};var wo=()=>{for(var n;n=p();){try{n.h.call(n.g)}catch(l){T(l)}var o=ce;o.j(n),100>o.h&&(o.h++,n.next=o.g,o.g=n)}de=!1};function bt(){this.s=this.s,this.C=this.C}bt.prototype.s=!1,bt.prototype.ma=function(){this.s||(this.s=!0,this.N())},bt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function at(n,o){this.type=n,this.g=this.target=o,this.defaultPrevented=!1}at.prototype.h=function(){this.defaultPrevented=!0};var Io=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var n=!1,o=Object.defineProperty({},"passive",{get:function(){n=!0}});try{const l=()=>{};c.addEventListener("test",l,o),c.removeEventListener("test",l,o)}catch{}return n}();function pe(n,o){if(at.call(this,n?n.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,n){var l=this.type=n.type,h=n.changedTouches&&n.changedTouches.length?n.changedTouches[0]:null;if(this.target=n.target||n.srcElement,this.g=o,o=n.relatedTarget){if(Ut){t:{try{ot(o.nodeName);var E=!0;break t}catch{}E=!1}E||(o=null)}}else l=="mouseover"?o=n.fromElement:l=="mouseout"&&(o=n.toElement);this.relatedTarget=o,h?(this.clientX=h.clientX!==void 0?h.clientX:h.pageX,this.clientY=h.clientY!==void 0?h.clientY:h.pageY,this.screenX=h.screenX||0,this.screenY=h.screenY||0):(this.clientX=n.clientX!==void 0?n.clientX:n.pageX,this.clientY=n.clientY!==void 0?n.clientY:n.pageY,this.screenX=n.screenX||0,this.screenY=n.screenY||0),this.button=n.button,this.key=n.key||"",this.ctrlKey=n.ctrlKey,this.altKey=n.altKey,this.shiftKey=n.shiftKey,this.metaKey=n.metaKey,this.pointerId=n.pointerId||0,this.pointerType=typeof n.pointerType=="string"?n.pointerType:Ao[n.pointerType]||"",this.state=n.state,this.i=n,n.defaultPrevented&&pe.aa.h.call(this)}}N(pe,at);var Ao={2:"touch",3:"pen",4:"mouse"};pe.prototype.h=function(){pe.aa.h.call(this);var n=this.i;n.preventDefault?n.preventDefault():n.returnValue=!1};var ze="closure_listenable_"+(1e6*Math.random()|0),Ro=0;function Po(n,o,l,h,E){this.listener=n,this.proxy=null,this.src=o,this.type=l,this.capture=!!h,this.ha=E,this.key=++Ro,this.da=this.fa=!1}function Qe(n){n.da=!0,n.listener=null,n.proxy=null,n.src=null,n.ha=null}function He(n){this.src=n,this.g={},this.h=0}He.prototype.add=function(n,o,l,h,E){var I=n.toString();n=this.g[I],n||(n=this.g[I]=[],this.h++);var x=qn(n,o,h,E);return-1<x?(o=n[x],l||(o.fa=!1)):(o=new Po(o,this.src,I,!!h,E),o.fa=l,n.push(o)),o};function Bn(n,o){var l=o.type;if(l in n.g){var h=n.g[l],E=Array.prototype.indexOf.call(h,o,void 0),I;(I=0<=E)&&Array.prototype.splice.call(h,E,1),I&&(Qe(o),n.g[l].length==0&&(delete n.g[l],n.h--))}}function qn(n,o,l,h){for(var E=0;E<n.length;++E){var I=n[E];if(!I.da&&I.listener==o&&I.capture==!!l&&I.ha==h)return E}return-1}var $n="closure_lm_"+(1e6*Math.random()|0),Gn={};function Br(n,o,l,h,E){if(Array.isArray(o)){for(var I=0;I<o.length;I++)Br(n,o[I],l,h,E);return null}return l=Gr(l),n&&n[ze]?n.K(o,l,g(h)?!!h.capture:!1,E):Vo(n,o,l,!1,h,E)}function Vo(n,o,l,h,E,I){if(!o)throw Error("Invalid event type");var x=g(E)?!!E.capture:!!E,U=zn(n);if(U||(n[$n]=U=new He(n)),l=U.add(o,l,h,x,I),l.proxy)return l;if(h=xo(),l.proxy=h,h.src=n,h.listener=l,n.addEventListener)Io||(E=x),E===void 0&&(E=!1),n.addEventListener(o.toString(),h,E);else if(n.attachEvent)n.attachEvent($r(o.toString()),h);else if(n.addListener&&n.removeListener)n.addListener(h);else throw Error("addEventListener and attachEvent are unavailable.");return l}function xo(){function n(l){return o.call(n.src,n.listener,l)}const o=So;return n}function qr(n,o,l,h,E){if(Array.isArray(o))for(var I=0;I<o.length;I++)qr(n,o[I],l,h,E);else h=g(h)?!!h.capture:!!h,l=Gr(l),n&&n[ze]?(n=n.i,o=String(o).toString(),o in n.g&&(I=n.g[o],l=qn(I,l,h,E),-1<l&&(Qe(I[l]),Array.prototype.splice.call(I,l,1),I.length==0&&(delete n.g[o],n.h--)))):n&&(n=zn(n))&&(o=n.g[o.toString()],n=-1,o&&(n=qn(o,l,h,E)),(l=-1<n?o[n]:null)&&Kn(l))}function Kn(n){if(typeof n!="number"&&n&&!n.da){var o=n.src;if(o&&o[ze])Bn(o.i,n);else{var l=n.type,h=n.proxy;o.removeEventListener?o.removeEventListener(l,h,n.capture):o.detachEvent?o.detachEvent($r(l),h):o.addListener&&o.removeListener&&o.removeListener(h),(l=zn(o))?(Bn(l,n),l.h==0&&(l.src=null,o[$n]=null)):Qe(n)}}}function $r(n){return n in Gn?Gn[n]:Gn[n]="on"+n}function So(n,o){if(n.da)n=!0;else{o=new pe(o,this);var l=n.listener,h=n.ha||n.src;n.fa&&Kn(n),n=l.call(h,o)}return n}function zn(n){return n=n[$n],n instanceof He?n:null}var Qn="__closure_events_fn_"+(1e9*Math.random()>>>0);function Gr(n){return typeof n=="function"?n:(n[Qn]||(n[Qn]=function(o){return n.handleEvent(o)}),n[Qn])}function lt(){bt.call(this),this.i=new He(this),this.M=this,this.F=null}N(lt,bt),lt.prototype[ze]=!0,lt.prototype.removeEventListener=function(n,o,l,h){qr(this,n,o,l,h)};function mt(n,o){var l,h=n.F;if(h)for(l=[];h;h=h.F)l.push(h);if(n=n.M,h=o.type||o,typeof o=="string")o=new at(o,n);else if(o instanceof at)o.target=o.target||n;else{var E=o;o=new at(h,n),_(o,E)}if(E=!0,l)for(var I=l.length-1;0<=I;I--){var x=o.g=l[I];E=We(x,h,!0,o)&&E}if(x=o.g=n,E=We(x,h,!0,o)&&E,E=We(x,h,!1,o)&&E,l)for(I=0;I<l.length;I++)x=o.g=l[I],E=We(x,h,!1,o)&&E}lt.prototype.N=function(){if(lt.aa.N.call(this),this.i){var n=this.i,o;for(o in n.g){for(var l=n.g[o],h=0;h<l.length;h++)Qe(l[h]);delete n.g[o],n.h--}}this.F=null},lt.prototype.K=function(n,o,l,h){return this.i.add(String(n),o,!1,l,h)},lt.prototype.L=function(n,o,l,h){return this.i.add(String(n),o,!0,l,h)};function We(n,o,l,h){if(o=n.i.g[String(o)],!o)return!0;o=o.concat();for(var E=!0,I=0;I<o.length;++I){var x=o[I];if(x&&!x.da&&x.capture==l){var U=x.listener,nt=x.ha||x.src;x.fa&&Bn(n.i,x),E=U.call(nt,h)!==!1&&E}}return E&&!h.defaultPrevented}function Kr(n,o,l){if(typeof n=="function")l&&(n=S(n,l));else if(n&&typeof n.handleEvent=="function")n=S(n.handleEvent,n);else throw Error("Invalid listener argument");return 2147483647<Number(o)?-1:c.setTimeout(n,o||0)}function zr(n){n.g=Kr(()=>{n.g=null,n.i&&(n.i=!1,zr(n))},n.l);const o=n.h;n.h=null,n.m.apply(null,o)}class Co extends bt{constructor(o,l){super(),this.m=o,this.l=l,this.h=null,this.i=!1,this.g=null}j(o){this.h=arguments,this.g?this.i=!0:zr(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function me(n){bt.call(this),this.h=n,this.g={}}N(me,bt);var Qr=[];function Hr(n){_t(n.g,function(o,l){this.g.hasOwnProperty(l)&&Kn(o)},n),n.g={}}me.prototype.N=function(){me.aa.N.call(this),Hr(this)},me.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Hn=c.JSON.stringify,bo=c.JSON.parse,No=class{stringify(n){return c.JSON.stringify(n,void 0)}parse(n){return c.JSON.parse(n,void 0)}};function Wn(){}Wn.prototype.h=null;function Wr(n){return n.h||(n.h=n.i())}function Xr(){}var ge={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Xn(){at.call(this,"d")}N(Xn,at);function Yn(){at.call(this,"c")}N(Yn,at);var Bt={},Yr=null;function Xe(){return Yr=Yr||new lt}Bt.La="serverreachability";function Jr(n){at.call(this,Bt.La,n)}N(Jr,at);function _e(n){const o=Xe();mt(o,new Jr(o))}Bt.STAT_EVENT="statevent";function Zr(n,o){at.call(this,Bt.STAT_EVENT,n),this.stat=o}N(Zr,at);function gt(n){const o=Xe();mt(o,new Zr(o,n))}Bt.Ma="timingevent";function ti(n,o){at.call(this,Bt.Ma,n),this.size=o}N(ti,at);function ye(n,o){if(typeof n!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){n()},o)}function ve(){this.g=!0}ve.prototype.xa=function(){this.g=!1};function ko(n,o,l,h,E,I){n.info(function(){if(n.g)if(I)for(var x="",U=I.split("&"),nt=0;nt<U.length;nt++){var j=U[nt].split("=");if(1<j.length){var ut=j[0];j=j[1];var ht=ut.split("_");x=2<=ht.length&&ht[1]=="type"?x+(ut+"="+j+"&"):x+(ut+"=redacted&")}}else x=null;else x=I;return"XMLHTTP REQ ("+h+") [attempt "+E+"]: "+o+`
`+l+`
`+x})}function Do(n,o,l,h,E,I,x){n.info(function(){return"XMLHTTP RESP ("+h+") [ attempt "+E+"]: "+o+`
`+l+`
`+I+" "+x})}function Jt(n,o,l,h){n.info(function(){return"XMLHTTP TEXT ("+o+"): "+Mo(n,l)+(h?" "+h:"")})}function Oo(n,o){n.info(function(){return"TIMEOUT: "+o})}ve.prototype.info=function(){};function Mo(n,o){if(!n.g)return o;if(!o)return null;try{var l=JSON.parse(o);if(l){for(n=0;n<l.length;n++)if(Array.isArray(l[n])){var h=l[n];if(!(2>h.length)){var E=h[1];if(Array.isArray(E)&&!(1>E.length)){var I=E[0];if(I!="noop"&&I!="stop"&&I!="close")for(var x=1;x<E.length;x++)E[x]=""}}}}return Hn(l)}catch{return o}}var Ye={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ei={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Jn;function Je(){}N(Je,Wn),Je.prototype.g=function(){return new XMLHttpRequest},Je.prototype.i=function(){return{}},Jn=new Je;function Nt(n,o,l,h){this.j=n,this.i=o,this.l=l,this.R=h||1,this.U=new me(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new ni}function ni(){this.i=null,this.g="",this.h=!1}var ri={},Zn={};function tr(n,o,l){n.L=1,n.v=nn(Vt(o)),n.m=l,n.P=!0,ii(n,null)}function ii(n,o){n.F=Date.now(),Ze(n),n.A=Vt(n.v);var l=n.A,h=n.R;Array.isArray(h)||(h=[String(h)]),yi(l.i,"t",h),n.C=0,l=n.j.J,n.h=new ni,n.g=Mi(n.j,l?o:null,!n.m),0<n.O&&(n.M=new Co(S(n.Y,n,n.g),n.O)),o=n.U,l=n.g,h=n.ca;var E="readystatechange";Array.isArray(E)||(E&&(Qr[0]=E.toString()),E=Qr);for(var I=0;I<E.length;I++){var x=Br(l,E[I],h||o.handleEvent,!1,o.h||o);if(!x)break;o.g[x.key]=x}o=n.H?d(n.H):{},n.m?(n.u||(n.u="POST"),o["Content-Type"]="application/x-www-form-urlencoded",n.g.ea(n.A,n.u,n.m,o)):(n.u="GET",n.g.ea(n.A,n.u,null,o)),_e(),ko(n.i,n.u,n.A,n.l,n.R,n.m)}Nt.prototype.ca=function(n){n=n.target;const o=this.M;o&&xt(n)==3?o.j():this.Y(n)},Nt.prototype.Y=function(n){try{if(n==this.g)t:{const ht=xt(this.g);var o=this.g.Ba();const ee=this.g.Z();if(!(3>ht)&&(ht!=3||this.g&&(this.h.h||this.g.oa()||Ri(this.g)))){this.J||ht!=4||o==7||(o==8||0>=ee?_e(3):_e(2)),er(this);var l=this.g.Z();this.X=l;e:if(si(this)){var h=Ri(this.g);n="";var E=h.length,I=xt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){qt(this),Ee(this);var x="";break e}this.h.i=new c.TextDecoder}for(o=0;o<E;o++)this.h.h=!0,n+=this.h.i.decode(h[o],{stream:!(I&&o==E-1)});h.length=0,this.h.g+=n,this.C=0,x=this.h.g}else x=this.g.oa();if(this.o=l==200,Do(this.i,this.u,this.A,this.l,this.R,ht,l),this.o){if(this.T&&!this.K){e:{if(this.g){var U,nt=this.g;if((U=nt.g?nt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!K(U)){var j=U;break e}}j=null}if(l=j)Jt(this.i,this.l,l,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,nr(this,l);else{this.o=!1,this.s=3,gt(12),qt(this),Ee(this);break t}}if(this.P){l=!0;let Et;for(;!this.J&&this.C<x.length;)if(Et=Fo(this,x),Et==Zn){ht==4&&(this.s=4,gt(14),l=!1),Jt(this.i,this.l,null,"[Incomplete Response]");break}else if(Et==ri){this.s=4,gt(15),Jt(this.i,this.l,x,"[Invalid Chunk]"),l=!1;break}else Jt(this.i,this.l,Et,null),nr(this,Et);if(si(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ht!=4||x.length!=0||this.h.h||(this.s=1,gt(16),l=!1),this.o=this.o&&l,!l)Jt(this.i,this.l,x,"[Invalid Chunked Response]"),qt(this),Ee(this);else if(0<x.length&&!this.W){this.W=!0;var ut=this.j;ut.g==this&&ut.ba&&!ut.M&&(ut.j.info("Great, no buffering proxy detected. Bytes received: "+x.length),lr(ut),ut.M=!0,gt(11))}}else Jt(this.i,this.l,x,null),nr(this,x);ht==4&&qt(this),this.o&&!this.J&&(ht==4?Ni(this.j,this):(this.o=!1,Ze(this)))}else ta(this.g),l==400&&0<x.indexOf("Unknown SID")?(this.s=3,gt(12)):(this.s=0,gt(13)),qt(this),Ee(this)}}}catch{}finally{}};function si(n){return n.g?n.u=="GET"&&n.L!=2&&n.j.Ca:!1}function Fo(n,o){var l=n.C,h=o.indexOf(`
`,l);return h==-1?Zn:(l=Number(o.substring(l,h)),isNaN(l)?ri:(h+=1,h+l>o.length?Zn:(o=o.slice(h,h+l),n.C=h+l,o)))}Nt.prototype.cancel=function(){this.J=!0,qt(this)};function Ze(n){n.S=Date.now()+n.I,oi(n,n.I)}function oi(n,o){if(n.B!=null)throw Error("WatchDog timer not null");n.B=ye(S(n.ba,n),o)}function er(n){n.B&&(c.clearTimeout(n.B),n.B=null)}Nt.prototype.ba=function(){this.B=null;const n=Date.now();0<=n-this.S?(Oo(this.i,this.A),this.L!=2&&(_e(),gt(17)),qt(this),this.s=2,Ee(this)):oi(this,this.S-n)};function Ee(n){n.j.G==0||n.J||Ni(n.j,n)}function qt(n){er(n);var o=n.M;o&&typeof o.ma=="function"&&o.ma(),n.M=null,Hr(n.U),n.g&&(o=n.g,n.g=null,o.abort(),o.ma())}function nr(n,o){try{var l=n.j;if(l.G!=0&&(l.g==n||rr(l.h,n))){if(!n.K&&rr(l.h,n)&&l.G==3){try{var h=l.Da.g.parse(o)}catch{h=null}if(Array.isArray(h)&&h.length==3){var E=h;if(E[0]==0){t:if(!l.u){if(l.g)if(l.g.F+3e3<n.F)un(l),an(l);else break t;ar(l),gt(18)}}else l.za=E[1],0<l.za-l.T&&37500>E[2]&&l.F&&l.v==0&&!l.C&&(l.C=ye(S(l.Za,l),6e3));if(1>=ui(l.h)&&l.ca){try{l.ca()}catch{}l.ca=void 0}}else Gt(l,11)}else if((n.K||l.g==n)&&un(l),!K(o))for(E=l.Da.g.parse(o),o=0;o<E.length;o++){let j=E[o];if(l.T=j[0],j=j[1],l.G==2)if(j[0]=="c"){l.K=j[1],l.ia=j[2];const ut=j[3];ut!=null&&(l.la=ut,l.j.info("VER="+l.la));const ht=j[4];ht!=null&&(l.Aa=ht,l.j.info("SVER="+l.Aa));const ee=j[5];ee!=null&&typeof ee=="number"&&0<ee&&(h=1.5*ee,l.L=h,l.j.info("backChannelRequestTimeoutMs_="+h)),h=l;const Et=n.g;if(Et){const cn=Et.g?Et.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(cn){var I=h.h;I.g||cn.indexOf("spdy")==-1&&cn.indexOf("quic")==-1&&cn.indexOf("h2")==-1||(I.j=I.l,I.g=new Set,I.h&&(ir(I,I.h),I.h=null))}if(h.D){const ur=Et.g?Et.g.getResponseHeader("X-HTTP-Session-Id"):null;ur&&(h.ya=ur,G(h.I,h.D,ur))}}l.G=3,l.l&&l.l.ua(),l.ba&&(l.R=Date.now()-n.F,l.j.info("Handshake RTT: "+l.R+"ms")),h=l;var x=n;if(h.qa=Oi(h,h.J?h.ia:null,h.W),x.K){hi(h.h,x);var U=x,nt=h.L;nt&&(U.I=nt),U.B&&(er(U),Ze(U)),h.g=x}else Ci(h);0<l.i.length&&ln(l)}else j[0]!="stop"&&j[0]!="close"||Gt(l,7);else l.G==3&&(j[0]=="stop"||j[0]=="close"?j[0]=="stop"?Gt(l,7):or(l):j[0]!="noop"&&l.l&&l.l.ta(j),l.v=0)}}_e(4)}catch{}}var Lo=class{constructor(n,o){this.g=n,this.map=o}};function ai(n){this.l=n||10,c.PerformanceNavigationTiming?(n=c.performance.getEntriesByType("navigation"),n=0<n.length&&(n[0].nextHopProtocol=="hq"||n[0].nextHopProtocol=="h2")):n=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=n?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function li(n){return n.h?!0:n.g?n.g.size>=n.j:!1}function ui(n){return n.h?1:n.g?n.g.size:0}function rr(n,o){return n.h?n.h==o:n.g?n.g.has(o):!1}function ir(n,o){n.g?n.g.add(o):n.h=o}function hi(n,o){n.h&&n.h==o?n.h=null:n.g&&n.g.has(o)&&n.g.delete(o)}ai.prototype.cancel=function(){if(this.i=ci(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const n of this.g.values())n.cancel();this.g.clear()}};function ci(n){if(n.h!=null)return n.i.concat(n.h.D);if(n.g!=null&&n.g.size!==0){let o=n.i;for(const l of n.g.values())o=o.concat(l.D);return o}return M(n.i)}function jo(n){if(n.V&&typeof n.V=="function")return n.V();if(typeof Map<"u"&&n instanceof Map||typeof Set<"u"&&n instanceof Set)return Array.from(n.values());if(typeof n=="string")return n.split("");if(f(n)){for(var o=[],l=n.length,h=0;h<l;h++)o.push(n[h]);return o}o=[],l=0;for(h in n)o[l++]=n[h];return o}function Uo(n){if(n.na&&typeof n.na=="function")return n.na();if(!n.V||typeof n.V!="function"){if(typeof Map<"u"&&n instanceof Map)return Array.from(n.keys());if(!(typeof Set<"u"&&n instanceof Set)){if(f(n)||typeof n=="string"){var o=[];n=n.length;for(var l=0;l<n;l++)o.push(l);return o}o=[],l=0;for(const h in n)o[l++]=h;return o}}}function fi(n,o){if(n.forEach&&typeof n.forEach=="function")n.forEach(o,void 0);else if(f(n)||typeof n=="string")Array.prototype.forEach.call(n,o,void 0);else for(var l=Uo(n),h=jo(n),E=h.length,I=0;I<E;I++)o.call(void 0,h[I],l&&l[I],n)}var di=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Bo(n,o){if(n){n=n.split("&");for(var l=0;l<n.length;l++){var h=n[l].indexOf("="),E=null;if(0<=h){var I=n[l].substring(0,h);E=n[l].substring(h+1)}else I=n[l];o(I,E?decodeURIComponent(E.replace(/\+/g," ")):"")}}}function $t(n){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,n instanceof $t){this.h=n.h,tn(this,n.j),this.o=n.o,this.g=n.g,en(this,n.s),this.l=n.l;var o=n.i,l=new Ie;l.i=o.i,o.g&&(l.g=new Map(o.g),l.h=o.h),pi(this,l),this.m=n.m}else n&&(o=String(n).match(di))?(this.h=!1,tn(this,o[1]||"",!0),this.o=Te(o[2]||""),this.g=Te(o[3]||"",!0),en(this,o[4]),this.l=Te(o[5]||"",!0),pi(this,o[6]||"",!0),this.m=Te(o[7]||"")):(this.h=!1,this.i=new Ie(null,this.h))}$t.prototype.toString=function(){var n=[],o=this.j;o&&n.push(we(o,mi,!0),":");var l=this.g;return(l||o=="file")&&(n.push("//"),(o=this.o)&&n.push(we(o,mi,!0),"@"),n.push(encodeURIComponent(String(l)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),l=this.s,l!=null&&n.push(":",String(l))),(l=this.l)&&(this.g&&l.charAt(0)!="/"&&n.push("/"),n.push(we(l,l.charAt(0)=="/"?Go:$o,!0))),(l=this.i.toString())&&n.push("?",l),(l=this.m)&&n.push("#",we(l,zo)),n.join("")};function Vt(n){return new $t(n)}function tn(n,o,l){n.j=l?Te(o,!0):o,n.j&&(n.j=n.j.replace(/:$/,""))}function en(n,o){if(o){if(o=Number(o),isNaN(o)||0>o)throw Error("Bad port number "+o);n.s=o}else n.s=null}function pi(n,o,l){o instanceof Ie?(n.i=o,Qo(n.i,n.h)):(l||(o=we(o,Ko)),n.i=new Ie(o,n.h))}function G(n,o,l){n.i.set(o,l)}function nn(n){return G(n,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),n}function Te(n,o){return n?o?decodeURI(n.replace(/%25/g,"%2525")):decodeURIComponent(n):""}function we(n,o,l){return typeof n=="string"?(n=encodeURI(n).replace(o,qo),l&&(n=n.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),n):null}function qo(n){return n=n.charCodeAt(0),"%"+(n>>4&15).toString(16)+(n&15).toString(16)}var mi=/[#\/\?@]/g,$o=/[#\?:]/g,Go=/[#\?]/g,Ko=/[#\?@]/g,zo=/#/g;function Ie(n,o){this.h=this.g=null,this.i=n||null,this.j=!!o}function kt(n){n.g||(n.g=new Map,n.h=0,n.i&&Bo(n.i,function(o,l){n.add(decodeURIComponent(o.replace(/\+/g," ")),l)}))}r=Ie.prototype,r.add=function(n,o){kt(this),this.i=null,n=Zt(this,n);var l=this.g.get(n);return l||this.g.set(n,l=[]),l.push(o),this.h+=1,this};function gi(n,o){kt(n),o=Zt(n,o),n.g.has(o)&&(n.i=null,n.h-=n.g.get(o).length,n.g.delete(o))}function _i(n,o){return kt(n),o=Zt(n,o),n.g.has(o)}r.forEach=function(n,o){kt(this),this.g.forEach(function(l,h){l.forEach(function(E){n.call(o,E,h,this)},this)},this)},r.na=function(){kt(this);const n=Array.from(this.g.values()),o=Array.from(this.g.keys()),l=[];for(let h=0;h<o.length;h++){const E=n[h];for(let I=0;I<E.length;I++)l.push(o[h])}return l},r.V=function(n){kt(this);let o=[];if(typeof n=="string")_i(this,n)&&(o=o.concat(this.g.get(Zt(this,n))));else{n=Array.from(this.g.values());for(let l=0;l<n.length;l++)o=o.concat(n[l])}return o},r.set=function(n,o){return kt(this),this.i=null,n=Zt(this,n),_i(this,n)&&(this.h-=this.g.get(n).length),this.g.set(n,[o]),this.h+=1,this},r.get=function(n,o){return n?(n=this.V(n),0<n.length?String(n[0]):o):o};function yi(n,o,l){gi(n,o),0<l.length&&(n.i=null,n.g.set(Zt(n,o),M(l)),n.h+=l.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";const n=[],o=Array.from(this.g.keys());for(var l=0;l<o.length;l++){var h=o[l];const I=encodeURIComponent(String(h)),x=this.V(h);for(h=0;h<x.length;h++){var E=I;x[h]!==""&&(E+="="+encodeURIComponent(String(x[h]))),n.push(E)}}return this.i=n.join("&")};function Zt(n,o){return o=String(o),n.j&&(o=o.toLowerCase()),o}function Qo(n,o){o&&!n.j&&(kt(n),n.i=null,n.g.forEach(function(l,h){var E=h.toLowerCase();h!=E&&(gi(this,h),yi(this,E,l))},n)),n.j=o}function Ho(n,o){const l=new ve;if(c.Image){const h=new Image;h.onload=C(Dt,l,"TestLoadImage: loaded",!0,o,h),h.onerror=C(Dt,l,"TestLoadImage: error",!1,o,h),h.onabort=C(Dt,l,"TestLoadImage: abort",!1,o,h),h.ontimeout=C(Dt,l,"TestLoadImage: timeout",!1,o,h),c.setTimeout(function(){h.ontimeout&&h.ontimeout()},1e4),h.src=n}else o(!1)}function Wo(n,o){const l=new ve,h=new AbortController,E=setTimeout(()=>{h.abort(),Dt(l,"TestPingServer: timeout",!1,o)},1e4);fetch(n,{signal:h.signal}).then(I=>{clearTimeout(E),I.ok?Dt(l,"TestPingServer: ok",!0,o):Dt(l,"TestPingServer: server error",!1,o)}).catch(()=>{clearTimeout(E),Dt(l,"TestPingServer: error",!1,o)})}function Dt(n,o,l,h,E){try{E&&(E.onload=null,E.onerror=null,E.onabort=null,E.ontimeout=null),h(l)}catch{}}function Xo(){this.g=new No}function Yo(n,o,l){const h=l||"";try{fi(n,function(E,I){let x=E;g(E)&&(x=Hn(E)),o.push(h+I+"="+encodeURIComponent(x))})}catch(E){throw o.push(h+"type="+encodeURIComponent("_badmap")),E}}function rn(n){this.l=n.Ub||null,this.j=n.eb||!1}N(rn,Wn),rn.prototype.g=function(){return new sn(this.l,this.j)},rn.prototype.i=function(n){return function(){return n}}({});function sn(n,o){lt.call(this),this.D=n,this.o=o,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}N(sn,lt),r=sn.prototype,r.open=function(n,o){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=n,this.A=o,this.readyState=1,Re(this)},r.send=function(n){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const o={headers:this.u,method:this.B,credentials:this.m,cache:void 0};n&&(o.body=n),(this.D||c).fetch(new Request(this.A,o)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ae(this)),this.readyState=0},r.Sa=function(n){if(this.g&&(this.l=n,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=n.headers,this.readyState=2,Re(this)),this.g&&(this.readyState=3,Re(this),this.g)))if(this.responseType==="arraybuffer")n.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in n){if(this.j=n.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;vi(this)}else n.text().then(this.Ra.bind(this),this.ga.bind(this))};function vi(n){n.j.read().then(n.Pa.bind(n)).catch(n.ga.bind(n))}r.Pa=function(n){if(this.g){if(this.o&&n.value)this.response.push(n.value);else if(!this.o){var o=n.value?n.value:new Uint8Array(0);(o=this.v.decode(o,{stream:!n.done}))&&(this.response=this.responseText+=o)}n.done?Ae(this):Re(this),this.readyState==3&&vi(this)}},r.Ra=function(n){this.g&&(this.response=this.responseText=n,Ae(this))},r.Qa=function(n){this.g&&(this.response=n,Ae(this))},r.ga=function(){this.g&&Ae(this)};function Ae(n){n.readyState=4,n.l=null,n.j=null,n.v=null,Re(n)}r.setRequestHeader=function(n,o){this.u.append(n,o)},r.getResponseHeader=function(n){return this.h&&this.h.get(n.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";const n=[],o=this.h.entries();for(var l=o.next();!l.done;)l=l.value,n.push(l[0]+": "+l[1]),l=o.next();return n.join(`\r
`)};function Re(n){n.onreadystatechange&&n.onreadystatechange.call(n)}Object.defineProperty(sn.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(n){this.m=n?"include":"same-origin"}});function Ei(n){let o="";return _t(n,function(l,h){o+=h,o+=":",o+=l,o+=`\r
`}),o}function sr(n,o,l){t:{for(h in l){var h=!1;break t}h=!0}h||(l=Ei(l),typeof n=="string"?l!=null&&encodeURIComponent(String(l)):G(n,o,l))}function H(n){lt.call(this),this.headers=new Map,this.o=n||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}N(H,lt);var Jo=/^https?$/i,Zo=["POST","PUT"];r=H.prototype,r.Ha=function(n){this.J=n},r.ea=function(n,o,l,h){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+n);o=o?o.toUpperCase():"GET",this.D=n,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Jn.g(),this.v=this.o?Wr(this.o):Wr(Jn),this.g.onreadystatechange=S(this.Ea,this);try{this.B=!0,this.g.open(o,String(n),!0),this.B=!1}catch(I){Ti(this,I);return}if(n=l||"",l=new Map(this.headers),h)if(Object.getPrototypeOf(h)===Object.prototype)for(var E in h)l.set(E,h[E]);else if(typeof h.keys=="function"&&typeof h.get=="function")for(const I of h.keys())l.set(I,h.get(I));else throw Error("Unknown input type for opt_headers: "+String(h));h=Array.from(l.keys()).find(I=>I.toLowerCase()=="content-type"),E=c.FormData&&n instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Zo,o,void 0))||h||E||l.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[I,x]of l)this.g.setRequestHeader(I,x);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ai(this),this.u=!0,this.g.send(n),this.u=!1}catch(I){Ti(this,I)}};function Ti(n,o){n.h=!1,n.g&&(n.j=!0,n.g.abort(),n.j=!1),n.l=o,n.m=5,wi(n),on(n)}function wi(n){n.A||(n.A=!0,mt(n,"complete"),mt(n,"error"))}r.abort=function(n){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=n||7,mt(this,"complete"),mt(this,"abort"),on(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),on(this,!0)),H.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?Ii(this):this.bb())},r.bb=function(){Ii(this)};function Ii(n){if(n.h&&typeof u<"u"&&(!n.v[1]||xt(n)!=4||n.Z()!=2)){if(n.u&&xt(n)==4)Kr(n.Ea,0,n);else if(mt(n,"readystatechange"),xt(n)==4){n.h=!1;try{const x=n.Z();t:switch(x){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var o=!0;break t;default:o=!1}var l;if(!(l=o)){var h;if(h=x===0){var E=String(n.D).match(di)[1]||null;!E&&c.self&&c.self.location&&(E=c.self.location.protocol.slice(0,-1)),h=!Jo.test(E?E.toLowerCase():"")}l=h}if(l)mt(n,"complete"),mt(n,"success");else{n.m=6;try{var I=2<xt(n)?n.g.statusText:""}catch{I=""}n.l=I+" ["+n.Z()+"]",wi(n)}}finally{on(n)}}}}function on(n,o){if(n.g){Ai(n);const l=n.g,h=n.v[0]?()=>{}:null;n.g=null,n.v=null,o||mt(n,"ready");try{l.onreadystatechange=h}catch{}}}function Ai(n){n.I&&(c.clearTimeout(n.I),n.I=null)}r.isActive=function(){return!!this.g};function xt(n){return n.g?n.g.readyState:0}r.Z=function(){try{return 2<xt(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(n){if(this.g){var o=this.g.responseText;return n&&o.indexOf(n)==0&&(o=o.substring(n.length)),bo(o)}};function Ri(n){try{if(!n.g)return null;if("response"in n.g)return n.g.response;switch(n.H){case"":case"text":return n.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in n.g)return n.g.mozResponseArrayBuffer}return null}catch{return null}}function ta(n){const o={};n=(n.g&&2<=xt(n)&&n.g.getAllResponseHeaders()||"").split(`\r
`);for(let h=0;h<n.length;h++){if(K(n[h]))continue;var l=y(n[h]);const E=l[0];if(l=l[1],typeof l!="string")continue;l=l.trim();const I=o[E]||[];o[E]=I,I.push(l)}v(o,function(h){return h.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Pe(n,o,l){return l&&l.internalChannelParams&&l.internalChannelParams[n]||o}function Pi(n){this.Aa=0,this.i=[],this.j=new ve,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Pe("failFast",!1,n),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Pe("baseRetryDelayMs",5e3,n),this.cb=Pe("retryDelaySeedMs",1e4,n),this.Wa=Pe("forwardChannelMaxRetries",2,n),this.wa=Pe("forwardChannelRequestTimeoutMs",2e4,n),this.pa=n&&n.xmlHttpFactory||void 0,this.Xa=n&&n.Tb||void 0,this.Ca=n&&n.useFetchStreams||!1,this.L=void 0,this.J=n&&n.supportsCrossDomainXhr||!1,this.K="",this.h=new ai(n&&n.concurrentRequestLimit),this.Da=new Xo,this.P=n&&n.fastHandshake||!1,this.O=n&&n.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=n&&n.Rb||!1,n&&n.xa&&this.j.xa(),n&&n.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&n&&n.detectBufferingProxy||!1,this.ja=void 0,n&&n.longPollingTimeout&&0<n.longPollingTimeout&&(this.ja=n.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=Pi.prototype,r.la=8,r.G=1,r.connect=function(n,o,l,h){gt(0),this.W=n,this.H=o||{},l&&h!==void 0&&(this.H.OSID=l,this.H.OAID=h),this.F=this.X,this.I=Oi(this,null,this.W),ln(this)};function or(n){if(Vi(n),n.G==3){var o=n.U++,l=Vt(n.I);if(G(l,"SID",n.K),G(l,"RID",o),G(l,"TYPE","terminate"),Ve(n,l),o=new Nt(n,n.j,o),o.L=2,o.v=nn(Vt(l)),l=!1,c.navigator&&c.navigator.sendBeacon)try{l=c.navigator.sendBeacon(o.v.toString(),"")}catch{}!l&&c.Image&&(new Image().src=o.v,l=!0),l||(o.g=Mi(o.j,null),o.g.ea(o.v)),o.F=Date.now(),Ze(o)}Di(n)}function an(n){n.g&&(lr(n),n.g.cancel(),n.g=null)}function Vi(n){an(n),n.u&&(c.clearTimeout(n.u),n.u=null),un(n),n.h.cancel(),n.s&&(typeof n.s=="number"&&c.clearTimeout(n.s),n.s=null)}function ln(n){if(!li(n.h)&&!n.s){n.s=!0;var o=n.Ga;fe||Ur(),de||(fe(),de=!0),Un.add(o,n),n.B=0}}function ea(n,o){return ui(n.h)>=n.h.j-(n.s?1:0)?!1:n.s?(n.i=o.D.concat(n.i),!0):n.G==1||n.G==2||n.B>=(n.Va?0:n.Wa)?!1:(n.s=ye(S(n.Ga,n,o),ki(n,n.B)),n.B++,!0)}r.Ga=function(n){if(this.s)if(this.s=null,this.G==1){if(!n){this.U=Math.floor(1e5*Math.random()),n=this.U++;const E=new Nt(this,this.j,n);let I=this.o;if(this.S&&(I?(I=d(I),_(I,this.S)):I=this.S),this.m!==null||this.O||(E.H=I,I=null),this.P)t:{for(var o=0,l=0;l<this.i.length;l++){e:{var h=this.i[l];if("__data__"in h.map&&(h=h.map.__data__,typeof h=="string")){h=h.length;break e}h=void 0}if(h===void 0)break;if(o+=h,4096<o){o=l;break t}if(o===4096||l===this.i.length-1){o=l+1;break t}}o=1e3}else o=1e3;o=Si(this,E,o),l=Vt(this.I),G(l,"RID",n),G(l,"CVER",22),this.D&&G(l,"X-HTTP-Session-Id",this.D),Ve(this,l),I&&(this.O?o="headers="+encodeURIComponent(String(Ei(I)))+"&"+o:this.m&&sr(l,this.m,I)),ir(this.h,E),this.Ua&&G(l,"TYPE","init"),this.P?(G(l,"$req",o),G(l,"SID","null"),E.T=!0,tr(E,l,null)):tr(E,l,o),this.G=2}}else this.G==3&&(n?xi(this,n):this.i.length==0||li(this.h)||xi(this))};function xi(n,o){var l;o?l=o.l:l=n.U++;const h=Vt(n.I);G(h,"SID",n.K),G(h,"RID",l),G(h,"AID",n.T),Ve(n,h),n.m&&n.o&&sr(h,n.m,n.o),l=new Nt(n,n.j,l,n.B+1),n.m===null&&(l.H=n.o),o&&(n.i=o.D.concat(n.i)),o=Si(n,l,1e3),l.I=Math.round(.5*n.wa)+Math.round(.5*n.wa*Math.random()),ir(n.h,l),tr(l,h,o)}function Ve(n,o){n.H&&_t(n.H,function(l,h){G(o,h,l)}),n.l&&fi({},function(l,h){G(o,h,l)})}function Si(n,o,l){l=Math.min(n.i.length,l);var h=n.l?S(n.l.Na,n.l,n):null;t:{var E=n.i;let I=-1;for(;;){const x=["count="+l];I==-1?0<l?(I=E[0].g,x.push("ofs="+I)):I=0:x.push("ofs="+I);let U=!0;for(let nt=0;nt<l;nt++){let j=E[nt].g;const ut=E[nt].map;if(j-=I,0>j)I=Math.max(0,E[nt].g-100),U=!1;else try{Yo(ut,x,"req"+j+"_")}catch{h&&h(ut)}}if(U){h=x.join("&");break t}}}return n=n.i.splice(0,l),o.D=n,h}function Ci(n){if(!n.g&&!n.u){n.Y=1;var o=n.Fa;fe||Ur(),de||(fe(),de=!0),Un.add(o,n),n.v=0}}function ar(n){return n.g||n.u||3<=n.v?!1:(n.Y++,n.u=ye(S(n.Fa,n),ki(n,n.v)),n.v++,!0)}r.Fa=function(){if(this.u=null,bi(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var n=2*this.R;this.j.info("BP detection timer enabled: "+n),this.A=ye(S(this.ab,this),n)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,gt(10),an(this),bi(this))};function lr(n){n.A!=null&&(c.clearTimeout(n.A),n.A=null)}function bi(n){n.g=new Nt(n,n.j,"rpc",n.Y),n.m===null&&(n.g.H=n.o),n.g.O=0;var o=Vt(n.qa);G(o,"RID","rpc"),G(o,"SID",n.K),G(o,"AID",n.T),G(o,"CI",n.F?"0":"1"),!n.F&&n.ja&&G(o,"TO",n.ja),G(o,"TYPE","xmlhttp"),Ve(n,o),n.m&&n.o&&sr(o,n.m,n.o),n.L&&(n.g.I=n.L);var l=n.g;n=n.ia,l.L=1,l.v=nn(Vt(o)),l.m=null,l.P=!0,ii(l,n)}r.Za=function(){this.C!=null&&(this.C=null,an(this),ar(this),gt(19))};function un(n){n.C!=null&&(c.clearTimeout(n.C),n.C=null)}function Ni(n,o){var l=null;if(n.g==o){un(n),lr(n),n.g=null;var h=2}else if(rr(n.h,o))l=o.D,hi(n.h,o),h=1;else return;if(n.G!=0){if(o.o)if(h==1){l=o.m?o.m.length:0,o=Date.now()-o.F;var E=n.B;h=Xe(),mt(h,new ti(h,l)),ln(n)}else Ci(n);else if(E=o.s,E==3||E==0&&0<o.X||!(h==1&&ea(n,o)||h==2&&ar(n)))switch(l&&0<l.length&&(o=n.h,o.i=o.i.concat(l)),E){case 1:Gt(n,5);break;case 4:Gt(n,10);break;case 3:Gt(n,6);break;default:Gt(n,2)}}}function ki(n,o){let l=n.Ta+Math.floor(Math.random()*n.cb);return n.isActive()||(l*=2),l*o}function Gt(n,o){if(n.j.info("Error code "+o),o==2){var l=S(n.fb,n),h=n.Xa;const E=!h;h=new $t(h||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||tn(h,"https"),nn(h),E?Ho(h.toString(),l):Wo(h.toString(),l)}else gt(2);n.G=0,n.l&&n.l.sa(o),Di(n),Vi(n)}r.fb=function(n){n?(this.j.info("Successfully pinged google.com"),gt(2)):(this.j.info("Failed to ping google.com"),gt(1))};function Di(n){if(n.G=0,n.ka=[],n.l){const o=ci(n.h);(o.length!=0||n.i.length!=0)&&(k(n.ka,o),k(n.ka,n.i),n.h.i.length=0,M(n.i),n.i.length=0),n.l.ra()}}function Oi(n,o,l){var h=l instanceof $t?Vt(l):new $t(l);if(h.g!="")o&&(h.g=o+"."+h.g),en(h,h.s);else{var E=c.location;h=E.protocol,o=o?o+"."+E.hostname:E.hostname,E=+E.port;var I=new $t(null);h&&tn(I,h),o&&(I.g=o),E&&en(I,E),l&&(I.l=l),h=I}return l=n.D,o=n.ya,l&&o&&G(h,l,o),G(h,"VER",n.la),Ve(n,h),h}function Mi(n,o,l){if(o&&!n.J)throw Error("Can't create secondary domain capable XhrIo object.");return o=n.Ca&&!n.pa?new H(new rn({eb:l})):new H(n.pa),o.Ha(n.J),o}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function Fi(){}r=Fi.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function hn(){}hn.prototype.g=function(n,o){return new vt(n,o)};function vt(n,o){lt.call(this),this.g=new Pi(o),this.l=n,this.h=o&&o.messageUrlParams||null,n=o&&o.messageHeaders||null,o&&o.clientProtocolHeaderRequired&&(n?n["X-Client-Protocol"]="webchannel":n={"X-Client-Protocol":"webchannel"}),this.g.o=n,n=o&&o.initMessageHeaders||null,o&&o.messageContentType&&(n?n["X-WebChannel-Content-Type"]=o.messageContentType:n={"X-WebChannel-Content-Type":o.messageContentType}),o&&o.va&&(n?n["X-WebChannel-Client-Profile"]=o.va:n={"X-WebChannel-Client-Profile":o.va}),this.g.S=n,(n=o&&o.Sb)&&!K(n)&&(this.g.m=n),this.v=o&&o.supportsCrossDomainXhr||!1,this.u=o&&o.sendRawJson||!1,(o=o&&o.httpSessionIdParam)&&!K(o)&&(this.g.D=o,n=this.h,n!==null&&o in n&&(n=this.h,o in n&&delete n[o])),this.j=new te(this)}N(vt,lt),vt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},vt.prototype.close=function(){or(this.g)},vt.prototype.o=function(n){var o=this.g;if(typeof n=="string"){var l={};l.__data__=n,n=l}else this.u&&(l={},l.__data__=Hn(n),n=l);o.i.push(new Lo(o.Ya++,n)),o.G==3&&ln(o)},vt.prototype.N=function(){this.g.l=null,delete this.j,or(this.g),delete this.g,vt.aa.N.call(this)};function Li(n){Xn.call(this),n.__headers__&&(this.headers=n.__headers__,this.statusCode=n.__status__,delete n.__headers__,delete n.__status__);var o=n.__sm__;if(o){t:{for(const l in o){n=l;break t}n=void 0}(this.i=n)&&(n=this.i,o=o!==null&&n in o?o[n]:void 0),this.data=o}else this.data=n}N(Li,Xn);function ji(){Yn.call(this),this.status=1}N(ji,Yn);function te(n){this.g=n}N(te,Fi),te.prototype.ua=function(){mt(this.g,"a")},te.prototype.ta=function(n){mt(this.g,new Li(n))},te.prototype.sa=function(n){mt(this.g,new ji)},te.prototype.ra=function(){mt(this.g,"b")},hn.prototype.createWebChannel=hn.prototype.g,vt.prototype.send=vt.prototype.o,vt.prototype.open=vt.prototype.m,vt.prototype.close=vt.prototype.close,Is=function(){return new hn},ws=function(){return Xe()},Ts=Bt,mr={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Ye.NO_ERROR=0,Ye.TIMEOUT=8,Ye.HTTP_ERROR=6,_n=Ye,ei.COMPLETE="complete",Es=ei,Xr.EventType=ge,ge.OPEN="a",ge.CLOSE="b",ge.ERROR="c",ge.MESSAGE="d",lt.prototype.listen=lt.prototype.K,Ce=Xr,H.prototype.listenOnce=H.prototype.L,H.prototype.getLastError=H.prototype.Ka,H.prototype.getLastErrorCode=H.prototype.Ba,H.prototype.getStatus=H.prototype.Z,H.prototype.getResponseJson=H.prototype.Oa,H.prototype.getResponseText=H.prototype.oa,H.prototype.send=H.prototype.ea,H.prototype.setWithCredentials=H.prototype.Ha,vs=H}).apply(typeof fn<"u"?fn:typeof self<"u"?self:typeof window<"u"?window:{});const Gi="@firebase/firestore";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ft{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}ft.UNAUTHENTICATED=new ft(null),ft.GOOGLE_CREDENTIALS=new ft("google-credentials-uid"),ft.FIRST_PARTY=new ft("first-party-uid"),ft.MOCK_USER=new ft("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ue="10.14.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ht=new aa("@firebase/firestore");function xe(){return Ht.logLevel}function b(r,...t){if(Ht.logLevel<=Ot.DEBUG){const e=t.map(Ar);Ht.debug(`Firestore (${ue}): ${r}`,...e)}}function Wt(r,...t){if(Ht.logLevel<=Ot.ERROR){const e=t.map(Ar);Ht.error(`Firestore (${ue}): ${r}`,...e)}}function En(r,...t){if(Ht.logLevel<=Ot.WARN){const e=t.map(Ar);Ht.warn(`Firestore (${ue}): ${r}`,...e)}}function Ar(r){if(typeof r=="string")return r;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(e){return JSON.stringify(e)}(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F(r="Unexpected state"){const t=`FIRESTORE (${ue}) INTERNAL ASSERTION FAILED: `+r;throw Wt(t),new Error(t)}function Y(r,t){r||F()}function $(r,t){return r}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const P={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class D extends oa{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zt{constructor(){this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class As{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class Aa{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable(()=>e(ft.UNAUTHENTICATED))}shutdown(){}}class Ra{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable(()=>e(this.token.user))}shutdown(){this.changeListener=null}}class Pa{constructor(t){this.t=t,this.currentUser=ft.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,e){Y(this.o===void 0);let i=this.i;const s=f=>this.i!==i?(i=this.i,e(f)):Promise.resolve();let a=new zt;this.o=()=>{this.i++,this.currentUser=this.u(),a.resolve(),a=new zt,t.enqueueRetryable(()=>s(this.currentUser))};const u=()=>{const f=a;t.enqueueRetryable(async()=>{await f.promise,await s(this.currentUser)})},c=f=>{b("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=f,this.o&&(this.auth.addAuthTokenListener(this.o),u())};this.t.onInit(f=>c(f)),setTimeout(()=>{if(!this.auth){const f=this.t.getImmediate({optional:!0});f?c(f):(b("FirebaseAuthCredentialsProvider","Auth not yet detected"),a.resolve(),a=new zt)}},0),u()}getToken(){const t=this.i,e=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(e).then(i=>this.i!==t?(b("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):i?(Y(typeof i.accessToken=="string"),new As(i.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const t=this.auth&&this.auth.getUid();return Y(t===null||typeof t=="string"),new ft(t)}}class Va{constructor(t,e,i){this.l=t,this.h=e,this.P=i,this.type="FirstParty",this.user=ft.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const t=this.T();return t&&this.I.set("Authorization",t),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class xa{constructor(t,e,i){this.l=t,this.h=e,this.P=i}getToken(){return Promise.resolve(new Va(this.l,this.h,this.P))}start(t,e){t.enqueueRetryable(()=>e(ft.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Sa{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Ca{constructor(t){this.A=t,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(t,e){Y(this.o===void 0);const i=a=>{a.error!=null&&b("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${a.error.message}`);const u=a.token!==this.R;return this.R=a.token,b("FirebaseAppCheckTokenProvider",`Received ${u?"new":"existing"} token.`),u?e(a.token):Promise.resolve()};this.o=a=>{t.enqueueRetryable(()=>i(a))};const s=a=>{b("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=a,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(a=>s(a)),setTimeout(()=>{if(!this.appCheck){const a=this.A.getImmediate({optional:!0});a?s(a):b("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then(e=>e?(Y(typeof e.token=="string"),this.R=e.token,new Sa(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ba(r){const t=typeof self<"u"&&(self.crypto||self.msCrypto),e=new Uint8Array(r);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let i=0;i<r;i++)e[i]=Math.floor(256*Math.random());return e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rs{static newId(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=Math.floor(256/t.length)*t.length;let i="";for(;i.length<20;){const s=ba(40);for(let a=0;a<s.length;++a)i.length<20&&s[a]<e&&(i+=t.charAt(s[a]%t.length))}return i}}function q(r,t){return r<t?-1:r>t?1:0}function ie(r,t,e){return r.length===t.length&&r.every((i,s)=>e(i,t[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class et{constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new D(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new D(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<-62135596800)throw new D(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new D(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}static now(){return et.fromMillis(Date.now())}static fromDate(t){return et.fromMillis(t.getTime())}static fromMillis(t){const e=Math.floor(t/1e3),i=Math.floor(1e6*(t-1e3*e));return new et(e,i)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(t){return this.seconds===t.seconds?q(this.nanoseconds,t.nanoseconds):q(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const t=this.seconds- -62135596800;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z{constructor(t){this.timestamp=t}static fromTimestamp(t){return new z(t)}static min(){return new z(new et(0,0))}static max(){return new z(new et(253402300799,999999999))}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Me{constructor(t,e,i){e===void 0?e=0:e>t.length&&F(),i===void 0?i=t.length-e:i>t.length-e&&F(),this.segments=t,this.offset=e,this.len=i}get length(){return this.len}isEqual(t){return Me.comparator(this,t)===0}child(t){const e=this.segments.slice(this.offset,this.limit());return t instanceof Me?t.forEach(i=>{e.push(i)}):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,i=this.limit();e<i;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){const i=Math.min(t.length,e.length);for(let s=0;s<i;s++){const a=t.get(s),u=e.get(s);if(a<u)return-1;if(a>u)return 1}return t.length<e.length?-1:t.length>e.length?1:0}}class W extends Me{construct(t,e,i){return new W(t,e,i)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){const e=[];for(const i of t){if(i.indexOf("//")>=0)throw new D(P.INVALID_ARGUMENT,`Invalid segment (${i}). Paths must not contain // in them.`);e.push(...i.split("/").filter(s=>s.length>0))}return new W(e)}static emptyPath(){return new W([])}}const Na=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class st extends Me{construct(t,e,i){return new st(t,e,i)}static isValidIdentifier(t){return Na.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),st.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new st(["__name__"])}static fromServerFormat(t){const e=[];let i="",s=0;const a=()=>{if(i.length===0)throw new D(P.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);e.push(i),i=""};let u=!1;for(;s<t.length;){const c=t[s];if(c==="\\"){if(s+1===t.length)throw new D(P.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const f=t[s+1];if(f!=="\\"&&f!=="."&&f!=="`")throw new D(P.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);i+=f,s+=2}else c==="`"?(u=!u,s++):c!=="."||u?(i+=c,s++):(a(),s++)}if(a(),u)throw new D(P.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new st(e)}static emptyPath(){return new st([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O{constructor(t){this.path=t}static fromPath(t){return new O(W.fromString(t))}static fromName(t){return new O(W.fromString(t).popFirst(5))}static empty(){return new O(W.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&W.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return W.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new O(new W(t.slice()))}}function ka(r,t){const e=r.toTimestamp().seconds,i=r.toTimestamp().nanoseconds+1,s=z.fromTimestamp(i===1e9?new et(e+1,0):new et(e,i));return new Ft(s,O.empty(),t)}function Da(r){return new Ft(r.readTime,r.key,-1)}class Ft{constructor(t,e,i){this.readTime=t,this.documentKey=e,this.largestBatchId=i}static min(){return new Ft(z.min(),O.empty(),-1)}static max(){return new Ft(z.max(),O.empty(),-1)}}function Oa(r,t){let e=r.readTime.compareTo(t.readTime);return e!==0?e:(e=O.comparator(r.documentKey,t.documentKey),e!==0?e:q(r.largestBatchId,t.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ma="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Fa{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(t=>t())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ps(r){if(r.code!==P.FAILED_PRECONDITION||r.message!==Ma)throw r;b("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(t){return this.next(void 0,t)}next(t,e){return this.callbackAttached&&F(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(e,this.error):this.wrapSuccess(t,this.result):new R((i,s)=>{this.nextCallback=a=>{this.wrapSuccess(t,a).next(i,s)},this.catchCallback=a=>{this.wrapFailure(e,a).next(i,s)}})}toPromise(){return new Promise((t,e)=>{this.next(t,e)})}wrapUserFunction(t){try{const e=t();return e instanceof R?e:R.resolve(e)}catch(e){return R.reject(e)}}wrapSuccess(t,e){return t?this.wrapUserFunction(()=>t(e)):R.resolve(e)}wrapFailure(t,e){return t?this.wrapUserFunction(()=>t(e)):R.reject(e)}static resolve(t){return new R((e,i)=>{e(t)})}static reject(t){return new R((e,i)=>{i(t)})}static waitFor(t){return new R((e,i)=>{let s=0,a=0,u=!1;t.forEach(c=>{++s,c.next(()=>{++a,u&&a===s&&e()},f=>i(f))}),u=!0,a===s&&e()})}static or(t){let e=R.resolve(!1);for(const i of t)e=e.next(s=>s?R.resolve(s):i());return e}static forEach(t,e){const i=[];return t.forEach((s,a)=>{i.push(e.call(this,s,a))}),this.waitFor(i)}static mapArray(t,e){return new R((i,s)=>{const a=t.length,u=new Array(a);let c=0;for(let f=0;f<a;f++){const g=f;e(t[g]).next(w=>{u[g]=w,++c,c===a&&i(u)},w=>s(w))}})}static doWhile(t,e){return new R((i,s)=>{const a=()=>{t()===!0?e().next(()=>{a()},s):i()};a()})}}function La(r){const t=r.match(/Android ([\d.]+)/i),e=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(e)}function bn(r){return r.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vs{constructor(t,e){this.previousValue=t,e&&(e.sequenceNumberHandler=i=>this.ie(i),this.se=i=>e.writeSequenceNumber(i))}ie(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){const t=++this.previousValue;return this.se&&this.se(t),t}}Vs.oe=-1;function Rr(r){return r==null}function Tn(r){return r===0&&1/r==-1/0}function ja(r){return typeof r=="number"&&Number.isInteger(r)&&!Tn(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ki(r){let t=0;for(const e in r)Object.prototype.hasOwnProperty.call(r,e)&&t++;return t}function qe(r,t){for(const e in r)Object.prototype.hasOwnProperty.call(r,e)&&t(e,r[e])}function xs(r){for(const t in r)if(Object.prototype.hasOwnProperty.call(r,t))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yt{constructor(t,e){this.comparator=t,this.root=e||rt.EMPTY}insert(t,e){return new yt(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,rt.BLACK,null,null))}remove(t){return new yt(this.comparator,this.root.remove(t,this.comparator).copy(null,null,rt.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){const i=this.comparator(t,e.key);if(i===0)return e.value;i<0?e=e.left:i>0&&(e=e.right)}return null}indexOf(t){let e=0,i=this.root;for(;!i.isEmpty();){const s=this.comparator(t,i.key);if(s===0)return e+i.left.size;s<0?i=i.left:(e+=i.left.size+1,i=i.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((e,i)=>(t(e,i),!1))}toString(){const t=[];return this.inorderTraversal((e,i)=>(t.push(`${e}:${i}`),!1)),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new dn(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new dn(this.root,t,this.comparator,!1)}getReverseIterator(){return new dn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new dn(this.root,t,this.comparator,!0)}}class dn{constructor(t,e,i,s){this.isReverse=s,this.nodeStack=[];let a=1;for(;!t.isEmpty();)if(a=e?i(t.key,e):1,e&&s&&(a*=-1),a<0)t=this.isReverse?t.left:t.right;else{if(a===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop();const e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}}class rt{constructor(t,e,i,s,a){this.key=t,this.value=e,this.color=i??rt.RED,this.left=s??rt.EMPTY,this.right=a??rt.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,i,s,a){return new rt(t??this.key,e??this.value,i??this.color,s??this.left,a??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,i){let s=this;const a=i(t,s.key);return s=a<0?s.copy(null,null,null,s.left.insert(t,e,i),null):a===0?s.copy(null,e,null,null,null):s.copy(null,null,null,null,s.right.insert(t,e,i)),s.fixUp()}removeMin(){if(this.left.isEmpty())return rt.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let i,s=this;if(e(t,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(t,e),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),e(t,s.key)===0){if(s.right.isEmpty())return rt.EMPTY;i=s.right.min(),s=s.copy(i.key,i.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(t,e))}return s.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){const t=this.copy(null,null,rt.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){const t=this.copy(null,null,rt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){const t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){const t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw F();const t=this.left.check();if(t!==this.right.check())throw F();return t+(this.isRed()?0:1)}}rt.EMPTY=null,rt.RED=!0,rt.BLACK=!1;rt.EMPTY=new class{constructor(){this.size=0}get key(){throw F()}get value(){throw F()}get color(){throw F()}get left(){throw F()}get right(){throw F()}copy(t,e,i,s,a){return this}insert(t,e,i){return new rt(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pt{constructor(t){this.comparator=t,this.data=new yt(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((e,i)=>(t(e),!1))}forEachInRange(t,e){const i=this.data.getIteratorFrom(t[0]);for(;i.hasNext();){const s=i.getNext();if(this.comparator(s.key,t[1])>=0)return;e(s.key)}}forEachWhile(t,e){let i;for(i=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();i.hasNext();)if(!t(i.getNext().key))return}firstAfterOrEqual(t){const e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new zi(this.data.getIterator())}getIteratorFrom(t){return new zi(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach(i=>{e=e.add(i)}),e}isEqual(t){if(!(t instanceof pt)||this.size!==t.size)return!1;const e=this.data.getIterator(),i=t.data.getIterator();for(;e.hasNext();){const s=e.getNext().key,a=i.getNext().key;if(this.comparator(s,a)!==0)return!1}return!0}toArray(){const t=[];return this.forEach(e=>{t.push(e)}),t}toString(){const t=[];return this.forEach(e=>t.push(e)),"SortedSet("+t.toString()+")"}copy(t){const e=new pt(this.comparator);return e.data=t,e}}class zi{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It{constructor(t){this.fields=t,t.sort(st.comparator)}static empty(){return new It([])}unionWith(t){let e=new pt(st.comparator);for(const i of this.fields)e=e.add(i);for(const i of t)e=e.add(i);return new It(e.toArray())}covers(t){for(const e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return ie(this.fields,t.fields,(e,i)=>e.isEqual(i))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ua extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class At{constructor(t){this.binaryString=t}static fromBase64String(t){const e=function(s){try{return atob(s)}catch(a){throw typeof DOMException<"u"&&a instanceof DOMException?new Ua("Invalid base64 string: "+a):a}}(t);return new At(e)}static fromUint8Array(t){const e=function(s){let a="";for(let u=0;u<s.length;++u)a+=String.fromCharCode(s[u]);return a}(t);return new At(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(e){return btoa(e)}(this.binaryString)}toUint8Array(){return function(e){const i=new Uint8Array(e.length);for(let s=0;s<e.length;s++)i[s]=e.charCodeAt(s);return i}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return q(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}At.EMPTY_BYTE_STRING=new At("");const Ba=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Xt(r){if(Y(!!r),typeof r=="string"){let t=0;const e=Ba.exec(r);if(Y(!!e),e[1]){let s=e[1];s=(s+"000000000").substr(0,9),t=Number(s)}const i=new Date(r);return{seconds:Math.floor(i.getTime()/1e3),nanos:t}}return{seconds:it(r.seconds),nanos:it(r.nanos)}}function it(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Fe(r){return typeof r=="string"?At.fromBase64String(r):At.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pr(r){var t,e;return((e=(((t=r==null?void 0:r.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||e===void 0?void 0:e.stringValue)==="server_timestamp"}function Ss(r){const t=r.mapValue.fields.__previous_value__;return Pr(t)?Ss(t):t}function wn(r){const t=Xt(r.mapValue.fields.__local_write_time__.timestampValue);return new et(t.seconds,t.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qa{constructor(t,e,i,s,a,u,c,f,g){this.databaseId=t,this.appId=e,this.persistenceKey=i,this.host=s,this.ssl=a,this.forceLongPolling=u,this.autoDetectLongPolling=c,this.longPollingOptions=f,this.useFetchStreams=g}}class In{constructor(t,e){this.projectId=t,this.database=e||"(default)"}static empty(){return new In("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(t){return t instanceof In&&t.projectId===this.projectId&&t.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pn={mapValue:{}};function se(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?Pr(r)?4:Ga(r)?9007199254740991:$a(r)?10:11:F()}function Rt(r,t){if(r===t)return!0;const e=se(r);if(e!==se(t))return!1;switch(e){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===t.booleanValue;case 4:return wn(r).isEqual(wn(t));case 3:return function(s,a){if(typeof s.timestampValue=="string"&&typeof a.timestampValue=="string"&&s.timestampValue.length===a.timestampValue.length)return s.timestampValue===a.timestampValue;const u=Xt(s.timestampValue),c=Xt(a.timestampValue);return u.seconds===c.seconds&&u.nanos===c.nanos}(r,t);case 5:return r.stringValue===t.stringValue;case 6:return function(s,a){return Fe(s.bytesValue).isEqual(Fe(a.bytesValue))}(r,t);case 7:return r.referenceValue===t.referenceValue;case 8:return function(s,a){return it(s.geoPointValue.latitude)===it(a.geoPointValue.latitude)&&it(s.geoPointValue.longitude)===it(a.geoPointValue.longitude)}(r,t);case 2:return function(s,a){if("integerValue"in s&&"integerValue"in a)return it(s.integerValue)===it(a.integerValue);if("doubleValue"in s&&"doubleValue"in a){const u=it(s.doubleValue),c=it(a.doubleValue);return u===c?Tn(u)===Tn(c):isNaN(u)&&isNaN(c)}return!1}(r,t);case 9:return ie(r.arrayValue.values||[],t.arrayValue.values||[],Rt);case 10:case 11:return function(s,a){const u=s.mapValue.fields||{},c=a.mapValue.fields||{};if(Ki(u)!==Ki(c))return!1;for(const f in u)if(u.hasOwnProperty(f)&&(c[f]===void 0||!Rt(u[f],c[f])))return!1;return!0}(r,t);default:return F()}}function Le(r,t){return(r.values||[]).find(e=>Rt(e,t))!==void 0}function oe(r,t){if(r===t)return 0;const e=se(r),i=se(t);if(e!==i)return q(e,i);switch(e){case 0:case 9007199254740991:return 0;case 1:return q(r.booleanValue,t.booleanValue);case 2:return function(a,u){const c=it(a.integerValue||a.doubleValue),f=it(u.integerValue||u.doubleValue);return c<f?-1:c>f?1:c===f?0:isNaN(c)?isNaN(f)?0:-1:1}(r,t);case 3:return Qi(r.timestampValue,t.timestampValue);case 4:return Qi(wn(r),wn(t));case 5:return q(r.stringValue,t.stringValue);case 6:return function(a,u){const c=Fe(a),f=Fe(u);return c.compareTo(f)}(r.bytesValue,t.bytesValue);case 7:return function(a,u){const c=a.split("/"),f=u.split("/");for(let g=0;g<c.length&&g<f.length;g++){const w=q(c[g],f[g]);if(w!==0)return w}return q(c.length,f.length)}(r.referenceValue,t.referenceValue);case 8:return function(a,u){const c=q(it(a.latitude),it(u.latitude));return c!==0?c:q(it(a.longitude),it(u.longitude))}(r.geoPointValue,t.geoPointValue);case 9:return Hi(r.arrayValue,t.arrayValue);case 10:return function(a,u){var c,f,g,w;const A=a.fields||{},S=u.fields||{},C=(c=A.value)===null||c===void 0?void 0:c.arrayValue,N=(f=S.value)===null||f===void 0?void 0:f.arrayValue,M=q(((g=C==null?void 0:C.values)===null||g===void 0?void 0:g.length)||0,((w=N==null?void 0:N.values)===null||w===void 0?void 0:w.length)||0);return M!==0?M:Hi(C,N)}(r.mapValue,t.mapValue);case 11:return function(a,u){if(a===pn.mapValue&&u===pn.mapValue)return 0;if(a===pn.mapValue)return 1;if(u===pn.mapValue)return-1;const c=a.fields||{},f=Object.keys(c),g=u.fields||{},w=Object.keys(g);f.sort(),w.sort();for(let A=0;A<f.length&&A<w.length;++A){const S=q(f[A],w[A]);if(S!==0)return S;const C=oe(c[f[A]],g[w[A]]);if(C!==0)return C}return q(f.length,w.length)}(r.mapValue,t.mapValue);default:throw F()}}function Qi(r,t){if(typeof r=="string"&&typeof t=="string"&&r.length===t.length)return q(r,t);const e=Xt(r),i=Xt(t),s=q(e.seconds,i.seconds);return s!==0?s:q(e.nanos,i.nanos)}function Hi(r,t){const e=r.values||[],i=t.values||[];for(let s=0;s<e.length&&s<i.length;++s){const a=oe(e[s],i[s]);if(a)return a}return q(e.length,i.length)}function ae(r){return gr(r)}function gr(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?function(e){const i=Xt(e);return`time(${i.seconds},${i.nanos})`}(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?function(e){return Fe(e).toBase64()}(r.bytesValue):"referenceValue"in r?function(e){return O.fromName(e).toString()}(r.referenceValue):"geoPointValue"in r?function(e){return`geo(${e.latitude},${e.longitude})`}(r.geoPointValue):"arrayValue"in r?function(e){let i="[",s=!0;for(const a of e.values||[])s?s=!1:i+=",",i+=gr(a);return i+"]"}(r.arrayValue):"mapValue"in r?function(e){const i=Object.keys(e.fields||{}).sort();let s="{",a=!0;for(const u of i)a?a=!1:s+=",",s+=`${u}:${gr(e.fields[u])}`;return s+"}"}(r.mapValue):F()}function _r(r){return!!r&&"integerValue"in r}function Vr(r){return!!r&&"arrayValue"in r}function yn(r){return!!r&&"mapValue"in r}function $a(r){var t,e;return((e=(((t=r==null?void 0:r.mapValue)===null||t===void 0?void 0:t.fields)||{}).__type__)===null||e===void 0?void 0:e.stringValue)==="__vector__"}function be(r){if(r.geoPointValue)return{geoPointValue:Object.assign({},r.geoPointValue)};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:Object.assign({},r.timestampValue)};if(r.mapValue){const t={mapValue:{fields:{}}};return qe(r.mapValue.fields,(e,i)=>t.mapValue.fields[e]=be(i)),t}if(r.arrayValue){const t={arrayValue:{values:[]}};for(let e=0;e<(r.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=be(r.arrayValue.values[e]);return t}return Object.assign({},r)}function Ga(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wt{constructor(t){this.value=t}static empty(){return new wt({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let i=0;i<t.length-1;++i)if(e=(e.mapValue.fields||{})[t.get(i)],!yn(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=be(e)}setAll(t){let e=st.emptyPath(),i={},s=[];t.forEach((u,c)=>{if(!e.isImmediateParentOf(c)){const f=this.getFieldsMap(e);this.applyChanges(f,i,s),i={},s=[],e=c.popLast()}u?i[c.lastSegment()]=be(u):s.push(c.lastSegment())});const a=this.getFieldsMap(e);this.applyChanges(a,i,s)}delete(t){const e=this.field(t.popLast());yn(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return Rt(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let i=0;i<t.length;++i){let s=e.mapValue.fields[t.get(i)];yn(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},e.mapValue.fields[t.get(i)]=s),e=s}return e.mapValue.fields}applyChanges(t,e,i){qe(e,(s,a)=>t[s]=a);for(const s of i)delete t[s]}clone(){return new wt(be(this.value))}}function Cs(r){const t=[];return qe(r.fields,(e,i)=>{const s=new st([e]);if(yn(i)){const a=Cs(i.mapValue).fields;if(a.length===0)t.push(s);else for(const u of a)t.push(s.child(u))}else t.push(s)}),new It(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tt{constructor(t,e,i,s,a,u,c){this.key=t,this.documentType=e,this.version=i,this.readTime=s,this.createTime=a,this.data=u,this.documentState=c}static newInvalidDocument(t){return new Tt(t,0,z.min(),z.min(),z.min(),wt.empty(),0)}static newFoundDocument(t,e,i,s){return new Tt(t,1,e,z.min(),i,s,0)}static newNoDocument(t,e){return new Tt(t,2,e,z.min(),z.min(),wt.empty(),0)}static newUnknownDocument(t,e){return new Tt(t,3,e,z.min(),z.min(),wt.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(z.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=wt.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=wt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=z.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof Tt&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new Tt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class An{constructor(t,e){this.position=t,this.inclusive=e}}function Wi(r,t,e){let i=0;for(let s=0;s<r.position.length;s++){const a=t[s],u=r.position[s];if(a.field.isKeyField()?i=O.comparator(O.fromName(u.referenceValue),e.key):i=oe(u,e.data.field(a.field)),a.dir==="desc"&&(i*=-1),i!==0)break}return i}function Xi(r,t){if(r===null)return t===null;if(t===null||r.inclusive!==t.inclusive||r.position.length!==t.position.length)return!1;for(let e=0;e<r.position.length;e++)if(!Rt(r.position[e],t.position[e]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rn{constructor(t,e="asc"){this.field=t,this.dir=e}}function Ka(r,t){return r.dir===t.dir&&r.field.isEqual(t.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bs{}class tt extends bs{constructor(t,e,i){super(),this.field=t,this.op=e,this.value=i}static create(t,e,i){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,i):new Qa(t,e,i):e==="array-contains"?new Xa(t,i):e==="in"?new Ya(t,i):e==="not-in"?new Ja(t,i):e==="array-contains-any"?new Za(t,i):new tt(t,e,i)}static createKeyFieldInFilter(t,e,i){return e==="in"?new Ha(t,i):new Wa(t,i)}matches(t){const e=t.data.field(this.field);return this.op==="!="?e!==null&&this.matchesComparison(oe(e,this.value)):e!==null&&se(this.value)===se(e)&&this.matchesComparison(oe(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return F()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Lt extends bs{constructor(t,e){super(),this.filters=t,this.op=e,this.ae=null}static create(t,e){return new Lt(t,e)}matches(t){return Ns(this)?this.filters.find(e=>!e.matches(t))===void 0:this.filters.find(e=>e.matches(t))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((t,e)=>t.concat(e.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function Ns(r){return r.op==="and"}function ks(r){return za(r)&&Ns(r)}function za(r){for(const t of r.filters)if(t instanceof Lt)return!1;return!0}function yr(r){if(r instanceof tt)return r.field.canonicalString()+r.op.toString()+ae(r.value);if(ks(r))return r.filters.map(t=>yr(t)).join(",");{const t=r.filters.map(e=>yr(e)).join(",");return`${r.op}(${t})`}}function Ds(r,t){return r instanceof tt?function(i,s){return s instanceof tt&&i.op===s.op&&i.field.isEqual(s.field)&&Rt(i.value,s.value)}(r,t):r instanceof Lt?function(i,s){return s instanceof Lt&&i.op===s.op&&i.filters.length===s.filters.length?i.filters.reduce((a,u,c)=>a&&Ds(u,s.filters[c]),!0):!1}(r,t):void F()}function Os(r){return r instanceof tt?function(e){return`${e.field.canonicalString()} ${e.op} ${ae(e.value)}`}(r):r instanceof Lt?function(e){return e.op.toString()+" {"+e.getFilters().map(Os).join(" ,")+"}"}(r):"Filter"}class Qa extends tt{constructor(t,e,i){super(t,e,i),this.key=O.fromName(i.referenceValue)}matches(t){const e=O.comparator(t.key,this.key);return this.matchesComparison(e)}}class Ha extends tt{constructor(t,e){super(t,"in",e),this.keys=Ms("in",e)}matches(t){return this.keys.some(e=>e.isEqual(t.key))}}class Wa extends tt{constructor(t,e){super(t,"not-in",e),this.keys=Ms("not-in",e)}matches(t){return!this.keys.some(e=>e.isEqual(t.key))}}function Ms(r,t){var e;return(((e=t.arrayValue)===null||e===void 0?void 0:e.values)||[]).map(i=>O.fromName(i.referenceValue))}class Xa extends tt{constructor(t,e){super(t,"array-contains",e)}matches(t){const e=t.data.field(this.field);return Vr(e)&&Le(e.arrayValue,this.value)}}class Ya extends tt{constructor(t,e){super(t,"in",e)}matches(t){const e=t.data.field(this.field);return e!==null&&Le(this.value.arrayValue,e)}}class Ja extends tt{constructor(t,e){super(t,"not-in",e)}matches(t){if(Le(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const e=t.data.field(this.field);return e!==null&&!Le(this.value.arrayValue,e)}}class Za extends tt{constructor(t,e){super(t,"array-contains-any",e)}matches(t){const e=t.data.field(this.field);return!(!Vr(e)||!e.arrayValue.values)&&e.arrayValue.values.some(i=>Le(this.value.arrayValue,i))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tl{constructor(t,e=null,i=[],s=[],a=null,u=null,c=null){this.path=t,this.collectionGroup=e,this.orderBy=i,this.filters=s,this.limit=a,this.startAt=u,this.endAt=c,this.ue=null}}function Yi(r,t=null,e=[],i=[],s=null,a=null,u=null){return new tl(r,t,e,i,s,a,u)}function xr(r){const t=$(r);if(t.ue===null){let e=t.path.canonicalString();t.collectionGroup!==null&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map(i=>yr(i)).join(","),e+="|ob:",e+=t.orderBy.map(i=>function(a){return a.field.canonicalString()+a.dir}(i)).join(","),Rr(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map(i=>ae(i)).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map(i=>ae(i)).join(",")),t.ue=e}return t.ue}function Sr(r,t){if(r.limit!==t.limit||r.orderBy.length!==t.orderBy.length)return!1;for(let e=0;e<r.orderBy.length;e++)if(!Ka(r.orderBy[e],t.orderBy[e]))return!1;if(r.filters.length!==t.filters.length)return!1;for(let e=0;e<r.filters.length;e++)if(!Ds(r.filters[e],t.filters[e]))return!1;return r.collectionGroup===t.collectionGroup&&!!r.path.isEqual(t.path)&&!!Xi(r.startAt,t.startAt)&&Xi(r.endAt,t.endAt)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nn{constructor(t,e=null,i=[],s=[],a=null,u="F",c=null,f=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=i,this.filters=s,this.limit=a,this.limitType=u,this.startAt=c,this.endAt=f,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function el(r,t,e,i,s,a,u,c){return new Nn(r,t,e,i,s,a,u,c)}function nl(r){return new Nn(r)}function Ji(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function rl(r){return r.collectionGroup!==null}function Ne(r){const t=$(r);if(t.ce===null){t.ce=[];const e=new Set;for(const a of t.explicitOrderBy)t.ce.push(a),e.add(a.field.canonicalString());const i=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(u){let c=new pt(st.comparator);return u.filters.forEach(f=>{f.getFlattenedFilters().forEach(g=>{g.isInequality()&&(c=c.add(g.field))})}),c})(t).forEach(a=>{e.has(a.canonicalString())||a.isKeyField()||t.ce.push(new Rn(a,i))}),e.has(st.keyField().canonicalString())||t.ce.push(new Rn(st.keyField(),i))}return t.ce}function Qt(r){const t=$(r);return t.le||(t.le=il(t,Ne(r))),t.le}function il(r,t){if(r.limitType==="F")return Yi(r.path,r.collectionGroup,t,r.filters,r.limit,r.startAt,r.endAt);{t=t.map(s=>{const a=s.dir==="desc"?"asc":"desc";return new Rn(s.field,a)});const e=r.endAt?new An(r.endAt.position,r.endAt.inclusive):null,i=r.startAt?new An(r.startAt.position,r.startAt.inclusive):null;return Yi(r.path,r.collectionGroup,t,r.filters,r.limit,e,i)}}function vr(r,t,e){return new Nn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),t,e,r.startAt,r.endAt)}function Fs(r,t){return Sr(Qt(r),Qt(t))&&r.limitType===t.limitType}function Ls(r){return`${xr(Qt(r))}|lt:${r.limitType}`}function Se(r){return`Query(target=${function(e){let i=e.path.canonicalString();return e.collectionGroup!==null&&(i+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(i+=`, filters: [${e.filters.map(s=>Os(s)).join(", ")}]`),Rr(e.limit)||(i+=", limit: "+e.limit),e.orderBy.length>0&&(i+=`, orderBy: [${e.orderBy.map(s=>function(u){return`${u.field.canonicalString()} (${u.dir})`}(s)).join(", ")}]`),e.startAt&&(i+=", startAt: ",i+=e.startAt.inclusive?"b:":"a:",i+=e.startAt.position.map(s=>ae(s)).join(",")),e.endAt&&(i+=", endAt: ",i+=e.endAt.inclusive?"a:":"b:",i+=e.endAt.position.map(s=>ae(s)).join(",")),`Target(${i})`}(Qt(r))}; limitType=${r.limitType})`}function Cr(r,t){return t.isFoundDocument()&&function(i,s){const a=s.key.path;return i.collectionGroup!==null?s.key.hasCollectionId(i.collectionGroup)&&i.path.isPrefixOf(a):O.isDocumentKey(i.path)?i.path.isEqual(a):i.path.isImmediateParentOf(a)}(r,t)&&function(i,s){for(const a of Ne(i))if(!a.field.isKeyField()&&s.data.field(a.field)===null)return!1;return!0}(r,t)&&function(i,s){for(const a of i.filters)if(!a.matches(s))return!1;return!0}(r,t)&&function(i,s){return!(i.startAt&&!function(u,c,f){const g=Wi(u,c,f);return u.inclusive?g<=0:g<0}(i.startAt,Ne(i),s)||i.endAt&&!function(u,c,f){const g=Wi(u,c,f);return u.inclusive?g>=0:g>0}(i.endAt,Ne(i),s))}(r,t)}function sl(r){return(t,e)=>{let i=!1;for(const s of Ne(r)){const a=ol(s,t,e);if(a!==0)return a;i=i||s.field.isKeyField()}return 0}}function ol(r,t,e){const i=r.field.isKeyField()?O.comparator(t.key,e.key):function(a,u,c){const f=u.data.field(a),g=c.data.field(a);return f!==null&&g!==null?oe(f,g):F()}(r.field,t,e);switch(r.dir){case"asc":return i;case"desc":return-1*i;default:return F()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class he{constructor(t,e){this.mapKeyFn=t,this.equalsFn=e,this.inner={},this.innerSize=0}get(t){const e=this.mapKeyFn(t),i=this.inner[e];if(i!==void 0){for(const[s,a]of i)if(this.equalsFn(s,t))return a}}has(t){return this.get(t)!==void 0}set(t,e){const i=this.mapKeyFn(t),s=this.inner[i];if(s===void 0)return this.inner[i]=[[t,e]],void this.innerSize++;for(let a=0;a<s.length;a++)if(this.equalsFn(s[a][0],t))return void(s[a]=[t,e]);s.push([t,e]),this.innerSize++}delete(t){const e=this.mapKeyFn(t),i=this.inner[e];if(i===void 0)return!1;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],t))return i.length===1?delete this.inner[e]:i.splice(s,1),this.innerSize--,!0;return!1}forEach(t){qe(this.inner,(e,i)=>{for(const[s,a]of i)t(s,a)})}isEmpty(){return xs(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const al=new yt(O.comparator);function Pn(){return al}const js=new yt(O.comparator);function mn(...r){let t=js;for(const e of r)t=t.insert(e.key,e);return t}function Us(r){let t=js;return r.forEach((e,i)=>t=t.insert(e,i.overlayedDocument)),t}function Kt(){return ke()}function Bs(){return ke()}function ke(){return new he(r=>r.toString(),(r,t)=>r.isEqual(t))}const ll=new yt(O.comparator),ul=new pt(O.comparator);function dt(...r){let t=ul;for(const e of r)t=t.add(e);return t}const hl=new pt(q);function cl(){return hl}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function br(r,t){if(r.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Tn(t)?"-0":t}}function qs(r){return{integerValue:""+r}}function fl(r,t){return ja(t)?qs(t):br(r,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kn{constructor(){this._=void 0}}function dl(r,t,e){return r instanceof Vn?function(s,a){const u={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return a&&Pr(a)&&(a=Ss(a)),a&&(u.fields.__previous_value__=a),{mapValue:u}}(e,t):r instanceof je?Gs(r,t):r instanceof Ue?Ks(r,t):function(s,a){const u=$s(s,a),c=Zi(u)+Zi(s.Pe);return _r(u)&&_r(s.Pe)?qs(c):br(s.serializer,c)}(r,t)}function pl(r,t,e){return r instanceof je?Gs(r,t):r instanceof Ue?Ks(r,t):e}function $s(r,t){return r instanceof xn?function(i){return _r(i)||function(a){return!!a&&"doubleValue"in a}(i)}(t)?t:{integerValue:0}:null}class Vn extends kn{}class je extends kn{constructor(t){super(),this.elements=t}}function Gs(r,t){const e=zs(t);for(const i of r.elements)e.some(s=>Rt(s,i))||e.push(i);return{arrayValue:{values:e}}}class Ue extends kn{constructor(t){super(),this.elements=t}}function Ks(r,t){let e=zs(t);for(const i of r.elements)e=e.filter(s=>!Rt(s,i));return{arrayValue:{values:e}}}class xn extends kn{constructor(t,e){super(),this.serializer=t,this.Pe=e}}function Zi(r){return it(r.integerValue||r.doubleValue)}function zs(r){return Vr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}function ml(r,t){return r.field.isEqual(t.field)&&function(i,s){return i instanceof je&&s instanceof je||i instanceof Ue&&s instanceof Ue?ie(i.elements,s.elements,Rt):i instanceof xn&&s instanceof xn?Rt(i.Pe,s.Pe):i instanceof Vn&&s instanceof Vn}(r.transform,t.transform)}class gl{constructor(t,e){this.version=t,this.transformResults=e}}class St{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new St}static exists(t){return new St(void 0,t)}static updateTime(t){return new St(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}}function vn(r,t){return r.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(r.updateTime):r.exists===void 0||r.exists===t.isFoundDocument()}class Dn{}function Qs(r,t){if(!r.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return r.isNoDocument()?new Ws(r.key,St.none()):new $e(r.key,r.data,St.none());{const e=r.data,i=wt.empty();let s=new pt(st.comparator);for(let a of t.fields)if(!s.has(a)){let u=e.field(a);u===null&&a.length>1&&(a=a.popLast(),u=e.field(a)),u===null?i.delete(a):i.set(a,u),s=s.add(a)}return new Yt(r.key,i,new It(s.toArray()),St.none())}}function _l(r,t,e){r instanceof $e?function(s,a,u){const c=s.value.clone(),f=es(s.fieldTransforms,a,u.transformResults);c.setAll(f),a.convertToFoundDocument(u.version,c).setHasCommittedMutations()}(r,t,e):r instanceof Yt?function(s,a,u){if(!vn(s.precondition,a))return void a.convertToUnknownDocument(u.version);const c=es(s.fieldTransforms,a,u.transformResults),f=a.data;f.setAll(Hs(s)),f.setAll(c),a.convertToFoundDocument(u.version,f).setHasCommittedMutations()}(r,t,e):function(s,a,u){a.convertToNoDocument(u.version).setHasCommittedMutations()}(0,t,e)}function De(r,t,e,i){return r instanceof $e?function(a,u,c,f){if(!vn(a.precondition,u))return c;const g=a.value.clone(),w=ns(a.fieldTransforms,f,u);return g.setAll(w),u.convertToFoundDocument(u.version,g).setHasLocalMutations(),null}(r,t,e,i):r instanceof Yt?function(a,u,c,f){if(!vn(a.precondition,u))return c;const g=ns(a.fieldTransforms,f,u),w=u.data;return w.setAll(Hs(a)),w.setAll(g),u.convertToFoundDocument(u.version,w).setHasLocalMutations(),c===null?null:c.unionWith(a.fieldMask.fields).unionWith(a.fieldTransforms.map(A=>A.field))}(r,t,e,i):function(a,u,c){return vn(a.precondition,u)?(u.convertToNoDocument(u.version).setHasLocalMutations(),null):c}(r,t,e)}function yl(r,t){let e=null;for(const i of r.fieldTransforms){const s=t.data.field(i.field),a=$s(i.transform,s||null);a!=null&&(e===null&&(e=wt.empty()),e.set(i.field,a))}return e||null}function ts(r,t){return r.type===t.type&&!!r.key.isEqual(t.key)&&!!r.precondition.isEqual(t.precondition)&&!!function(i,s){return i===void 0&&s===void 0||!(!i||!s)&&ie(i,s,(a,u)=>ml(a,u))}(r.fieldTransforms,t.fieldTransforms)&&(r.type===0?r.value.isEqual(t.value):r.type!==1||r.data.isEqual(t.data)&&r.fieldMask.isEqual(t.fieldMask))}class $e extends Dn{constructor(t,e,i,s=[]){super(),this.key=t,this.value=e,this.precondition=i,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class Yt extends Dn{constructor(t,e,i,s,a=[]){super(),this.key=t,this.data=e,this.fieldMask=i,this.precondition=s,this.fieldTransforms=a,this.type=1}getFieldMask(){return this.fieldMask}}function Hs(r){const t=new Map;return r.fieldMask.fields.forEach(e=>{if(!e.isEmpty()){const i=r.data.field(e);t.set(e,i)}}),t}function es(r,t,e){const i=new Map;Y(r.length===e.length);for(let s=0;s<e.length;s++){const a=r[s],u=a.transform,c=t.data.field(a.field);i.set(a.field,pl(u,c,e[s]))}return i}function ns(r,t,e){const i=new Map;for(const s of r){const a=s.transform,u=e.data.field(s.field);i.set(s.field,dl(a,u,t))}return i}class Ws extends Dn{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class vl extends Dn{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class El{constructor(t,e,i,s){this.batchId=t,this.localWriteTime=e,this.baseMutations=i,this.mutations=s}applyToRemoteDocument(t,e){const i=e.mutationResults;for(let s=0;s<this.mutations.length;s++){const a=this.mutations[s];a.key.isEqual(t.key)&&_l(a,t,i[s])}}applyToLocalView(t,e){for(const i of this.baseMutations)i.key.isEqual(t.key)&&(e=De(i,t,e,this.localWriteTime));for(const i of this.mutations)i.key.isEqual(t.key)&&(e=De(i,t,e,this.localWriteTime));return e}applyToLocalDocumentSet(t,e){const i=Bs();return this.mutations.forEach(s=>{const a=t.get(s.key),u=a.overlayedDocument;let c=this.applyToLocalView(u,a.mutatedFields);c=e.has(s.key)?null:c;const f=Qs(u,c);f!==null&&i.set(s.key,f),u.isValidDocument()||u.convertToNoDocument(z.min())}),i}keys(){return this.mutations.reduce((t,e)=>t.add(e.key),dt())}isEqual(t){return this.batchId===t.batchId&&ie(this.mutations,t.mutations,(e,i)=>ts(e,i))&&ie(this.baseMutations,t.baseMutations,(e,i)=>ts(e,i))}}class Nr{constructor(t,e,i,s){this.batch=t,this.commitVersion=e,this.mutationResults=i,this.docVersions=s}static from(t,e,i){Y(t.mutations.length===i.length);let s=function(){return ll}();const a=t.mutations;for(let u=0;u<a.length;u++)s=s.insert(a[u].key,i[u].version);return new Nr(t,e,i,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tl{constructor(t,e){this.largestBatchId=t,this.mutation=e}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var J,L;function wl(r){switch(r){default:return F();case P.CANCELLED:case P.UNKNOWN:case P.DEADLINE_EXCEEDED:case P.RESOURCE_EXHAUSTED:case P.INTERNAL:case P.UNAVAILABLE:case P.UNAUTHENTICATED:return!1;case P.INVALID_ARGUMENT:case P.NOT_FOUND:case P.ALREADY_EXISTS:case P.PERMISSION_DENIED:case P.FAILED_PRECONDITION:case P.ABORTED:case P.OUT_OF_RANGE:case P.UNIMPLEMENTED:case P.DATA_LOSS:return!0}}function Il(r){if(r===void 0)return Wt("GRPC error has no .code"),P.UNKNOWN;switch(r){case J.OK:return P.OK;case J.CANCELLED:return P.CANCELLED;case J.UNKNOWN:return P.UNKNOWN;case J.DEADLINE_EXCEEDED:return P.DEADLINE_EXCEEDED;case J.RESOURCE_EXHAUSTED:return P.RESOURCE_EXHAUSTED;case J.INTERNAL:return P.INTERNAL;case J.UNAVAILABLE:return P.UNAVAILABLE;case J.UNAUTHENTICATED:return P.UNAUTHENTICATED;case J.INVALID_ARGUMENT:return P.INVALID_ARGUMENT;case J.NOT_FOUND:return P.NOT_FOUND;case J.ALREADY_EXISTS:return P.ALREADY_EXISTS;case J.PERMISSION_DENIED:return P.PERMISSION_DENIED;case J.FAILED_PRECONDITION:return P.FAILED_PRECONDITION;case J.ABORTED:return P.ABORTED;case J.OUT_OF_RANGE:return P.OUT_OF_RANGE;case J.UNIMPLEMENTED:return P.UNIMPLEMENTED;case J.DATA_LOSS:return P.DATA_LOSS;default:return F()}}(L=J||(J={}))[L.OK=0]="OK",L[L.CANCELLED=1]="CANCELLED",L[L.UNKNOWN=2]="UNKNOWN",L[L.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",L[L.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",L[L.NOT_FOUND=5]="NOT_FOUND",L[L.ALREADY_EXISTS=6]="ALREADY_EXISTS",L[L.PERMISSION_DENIED=7]="PERMISSION_DENIED",L[L.UNAUTHENTICATED=16]="UNAUTHENTICATED",L[L.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",L[L.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",L[L.ABORTED=10]="ABORTED",L[L.OUT_OF_RANGE=11]="OUT_OF_RANGE",L[L.UNIMPLEMENTED=12]="UNIMPLEMENTED",L[L.INTERNAL=13]="INTERNAL",L[L.UNAVAILABLE=14]="UNAVAILABLE",L[L.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new ys([4294967295,4294967295],0);class Al{constructor(t,e){this.databaseId=t,this.useProto3Json=e}}function Er(r,t){return r.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function Rl(r,t){return r.useProto3Json?t.toBase64():t.toUint8Array()}function Pl(r,t){return Er(r,t.toTimestamp())}function re(r){return Y(!!r),z.fromTimestamp(function(e){const i=Xt(e);return new et(i.seconds,i.nanos)}(r))}function Xs(r,t){return Tr(r,t).canonicalString()}function Tr(r,t){const e=function(s){return new W(["projects",s.projectId,"databases",s.database])}(r).child("documents");return t===void 0?e:e.child(t)}function Vl(r){const t=W.fromString(r);return Y(Ol(t)),t}function wr(r,t){return Xs(r.databaseId,t.path)}function xl(r){const t=Vl(r);return t.length===4?W.emptyPath():Cl(t)}function Sl(r){return new W(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function Cl(r){return Y(r.length>4&&r.get(4)==="documents"),r.popFirst(5)}function rs(r,t,e){return{name:wr(r,t),fields:e.value.mapValue.fields}}function bl(r,t){let e;if(t instanceof $e)e={update:rs(r,t.key,t.value)};else if(t instanceof Ws)e={delete:wr(r,t.key)};else if(t instanceof Yt)e={update:rs(r,t.key,t.data),updateMask:Dl(t.fieldMask)};else{if(!(t instanceof vl))return F();e={verify:wr(r,t.key)}}return t.fieldTransforms.length>0&&(e.updateTransforms=t.fieldTransforms.map(i=>function(a,u){const c=u.transform;if(c instanceof Vn)return{fieldPath:u.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof je)return{fieldPath:u.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Ue)return{fieldPath:u.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof xn)return{fieldPath:u.field.canonicalString(),increment:c.Pe};throw F()}(0,i))),t.precondition.isNone||(e.currentDocument=function(s,a){return a.updateTime!==void 0?{updateTime:Pl(s,a.updateTime)}:a.exists!==void 0?{exists:a.exists}:F()}(r,t.precondition)),e}function Nl(r,t){return r&&r.length>0?(Y(t!==void 0),r.map(e=>function(s,a){let u=s.updateTime?re(s.updateTime):re(a);return u.isEqual(z.min())&&(u=re(a)),new gl(u,s.transformResults||[])}(e,t))):[]}function kl(r){let t=xl(r.parent);const e=r.structuredQuery,i=e.from?e.from.length:0;let s=null;if(i>0){Y(i===1);const w=e.from[0];w.allDescendants?s=w.collectionId:t=t.child(w.collectionId)}let a=[];e.where&&(a=function(A){const S=Ys(A);return S instanceof Lt&&ks(S)?S.getFilters():[S]}(e.where));let u=[];e.orderBy&&(u=function(A){return A.map(S=>function(N){return new Rn(ne(N.field),function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(N.direction))}(S))}(e.orderBy));let c=null;e.limit&&(c=function(A){let S;return S=typeof A=="object"?A.value:A,Rr(S)?null:S}(e.limit));let f=null;e.startAt&&(f=function(A){const S=!!A.before,C=A.values||[];return new An(C,S)}(e.startAt));let g=null;return e.endAt&&(g=function(A){const S=!A.before,C=A.values||[];return new An(C,S)}(e.endAt)),el(t,s,u,a,c,"F",f,g)}function Ys(r){return r.unaryFilter!==void 0?function(e){switch(e.unaryFilter.op){case"IS_NAN":const i=ne(e.unaryFilter.field);return tt.create(i,"==",{doubleValue:NaN});case"IS_NULL":const s=ne(e.unaryFilter.field);return tt.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const a=ne(e.unaryFilter.field);return tt.create(a,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const u=ne(e.unaryFilter.field);return tt.create(u,"!=",{nullValue:"NULL_VALUE"});default:return F()}}(r):r.fieldFilter!==void 0?function(e){return tt.create(ne(e.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return F()}}(e.fieldFilter.op),e.fieldFilter.value)}(r):r.compositeFilter!==void 0?function(e){return Lt.create(e.compositeFilter.filters.map(i=>Ys(i)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return F()}}(e.compositeFilter.op))}(r):F()}function ne(r){return st.fromServerFormat(r.fieldPath)}function Dl(r){const t=[];return r.fields.forEach(e=>t.push(e.canonicalString())),{fieldPaths:t}}function Ol(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ml{constructor(t){this.ct=t}}function Fl(r){const t=kl({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?vr(t,t.limit,"L"):t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ll{constructor(){this.un=new jl}addToCollectionParentIndex(t,e){return this.un.add(e),R.resolve()}getCollectionParents(t,e){return R.resolve(this.un.getEntries(e))}addFieldIndex(t,e){return R.resolve()}deleteFieldIndex(t,e){return R.resolve()}deleteAllFieldIndexes(t){return R.resolve()}createTargetIndexes(t,e){return R.resolve()}getDocumentsMatchingTarget(t,e){return R.resolve(null)}getIndexType(t,e){return R.resolve(0)}getFieldIndexes(t,e){return R.resolve([])}getNextCollectionGroupToUpdate(t){return R.resolve(null)}getMinOffset(t,e){return R.resolve(Ft.min())}getMinOffsetFromCollectionGroup(t,e){return R.resolve(Ft.min())}updateCollectionGroup(t,e,i){return R.resolve()}updateIndexEntries(t,e){return R.resolve()}}class jl{constructor(){this.index={}}add(t){const e=t.lastSegment(),i=t.popLast(),s=this.index[e]||new pt(W.comparator),a=!s.has(i);return this.index[e]=s.add(i),a}has(t){const e=t.lastSegment(),i=t.popLast(),s=this.index[e];return s&&s.has(i)}getEntries(t){return(this.index[t]||new pt(W.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class le{constructor(t){this.Ln=t}next(){return this.Ln+=2,this.Ln}static Bn(){return new le(0)}static kn(){return new le(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ul{constructor(){this.changes=new he(t=>t.toString(),(t,e)=>t.isEqual(e)),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,e){this.assertNotApplied(),this.changes.set(t,Tt.newInvalidDocument(t).setReadTime(e))}getEntry(t,e){this.assertNotApplied();const i=this.changes.get(e);return i!==void 0?R.resolve(i):this.getFromCache(t,e)}getEntries(t,e){return this.getAllFromCache(t,e)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bl{constructor(t,e){this.overlayedDocument=t,this.mutatedFields=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ql{constructor(t,e,i,s){this.remoteDocumentCache=t,this.mutationQueue=e,this.documentOverlayCache=i,this.indexManager=s}getDocument(t,e){let i=null;return this.documentOverlayCache.getOverlay(t,e).next(s=>(i=s,this.remoteDocumentCache.getEntry(t,e))).next(s=>(i!==null&&De(i.mutation,s,It.empty(),et.now()),s))}getDocuments(t,e){return this.remoteDocumentCache.getEntries(t,e).next(i=>this.getLocalViewOfDocuments(t,i,dt()).next(()=>i))}getLocalViewOfDocuments(t,e,i=dt()){const s=Kt();return this.populateOverlays(t,s,e).next(()=>this.computeViews(t,e,s,i).next(a=>{let u=mn();return a.forEach((c,f)=>{u=u.insert(c,f.overlayedDocument)}),u}))}getOverlayedDocuments(t,e){const i=Kt();return this.populateOverlays(t,i,e).next(()=>this.computeViews(t,e,i,dt()))}populateOverlays(t,e,i){const s=[];return i.forEach(a=>{e.has(a)||s.push(a)}),this.documentOverlayCache.getOverlays(t,s).next(a=>{a.forEach((u,c)=>{e.set(u,c)})})}computeViews(t,e,i,s){let a=Pn();const u=ke(),c=function(){return ke()}();return e.forEach((f,g)=>{const w=i.get(g.key);s.has(g.key)&&(w===void 0||w.mutation instanceof Yt)?a=a.insert(g.key,g):w!==void 0?(u.set(g.key,w.mutation.getFieldMask()),De(w.mutation,g,w.mutation.getFieldMask(),et.now())):u.set(g.key,It.empty())}),this.recalculateAndSaveOverlays(t,a).next(f=>(f.forEach((g,w)=>u.set(g,w)),e.forEach((g,w)=>{var A;return c.set(g,new Bl(w,(A=u.get(g))!==null&&A!==void 0?A:null))}),c))}recalculateAndSaveOverlays(t,e){const i=ke();let s=new yt((u,c)=>u-c),a=dt();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,e).next(u=>{for(const c of u)c.keys().forEach(f=>{const g=e.get(f);if(g===null)return;let w=i.get(f)||It.empty();w=c.applyToLocalView(g,w),i.set(f,w);const A=(s.get(c.batchId)||dt()).add(f);s=s.insert(c.batchId,A)})}).next(()=>{const u=[],c=s.getReverseIterator();for(;c.hasNext();){const f=c.getNext(),g=f.key,w=f.value,A=Bs();w.forEach(S=>{if(!a.has(S)){const C=Qs(e.get(S),i.get(S));C!==null&&A.set(S,C),a=a.add(S)}}),u.push(this.documentOverlayCache.saveOverlays(t,g,A))}return R.waitFor(u)}).next(()=>i)}recalculateAndSaveOverlaysForDocumentKeys(t,e){return this.remoteDocumentCache.getEntries(t,e).next(i=>this.recalculateAndSaveOverlays(t,i))}getDocumentsMatchingQuery(t,e,i,s){return function(u){return O.isDocumentKey(u.path)&&u.collectionGroup===null&&u.filters.length===0}(e)?this.getDocumentsMatchingDocumentQuery(t,e.path):rl(e)?this.getDocumentsMatchingCollectionGroupQuery(t,e,i,s):this.getDocumentsMatchingCollectionQuery(t,e,i,s)}getNextDocuments(t,e,i,s){return this.remoteDocumentCache.getAllFromCollectionGroup(t,e,i,s).next(a=>{const u=s-a.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,e,i.largestBatchId,s-a.size):R.resolve(Kt());let c=-1,f=a;return u.next(g=>R.forEach(g,(w,A)=>(c<A.largestBatchId&&(c=A.largestBatchId),a.get(w)?R.resolve():this.remoteDocumentCache.getEntry(t,w).next(S=>{f=f.insert(w,S)}))).next(()=>this.populateOverlays(t,g,a)).next(()=>this.computeViews(t,f,g,dt())).next(w=>({batchId:c,changes:Us(w)})))})}getDocumentsMatchingDocumentQuery(t,e){return this.getDocument(t,new O(e)).next(i=>{let s=mn();return i.isFoundDocument()&&(s=s.insert(i.key,i)),s})}getDocumentsMatchingCollectionGroupQuery(t,e,i,s){const a=e.collectionGroup;let u=mn();return this.indexManager.getCollectionParents(t,a).next(c=>R.forEach(c,f=>{const g=function(A,S){return new Nn(S,null,A.explicitOrderBy.slice(),A.filters.slice(),A.limit,A.limitType,A.startAt,A.endAt)}(e,f.child(a));return this.getDocumentsMatchingCollectionQuery(t,g,i,s).next(w=>{w.forEach((A,S)=>{u=u.insert(A,S)})})}).next(()=>u))}getDocumentsMatchingCollectionQuery(t,e,i,s){let a;return this.documentOverlayCache.getOverlaysForCollection(t,e.path,i.largestBatchId).next(u=>(a=u,this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,i,a,s))).next(u=>{a.forEach((f,g)=>{const w=g.getKey();u.get(w)===null&&(u=u.insert(w,Tt.newInvalidDocument(w)))});let c=mn();return u.forEach((f,g)=>{const w=a.get(f);w!==void 0&&De(w.mutation,g,It.empty(),et.now()),Cr(e,g)&&(c=c.insert(f,g))}),c})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $l{constructor(t){this.serializer=t,this.hr=new Map,this.Pr=new Map}getBundleMetadata(t,e){return R.resolve(this.hr.get(e))}saveBundleMetadata(t,e){return this.hr.set(e.id,function(s){return{id:s.id,version:s.version,createTime:re(s.createTime)}}(e)),R.resolve()}getNamedQuery(t,e){return R.resolve(this.Pr.get(e))}saveNamedQuery(t,e){return this.Pr.set(e.name,function(s){return{name:s.name,query:Fl(s.bundledQuery),readTime:re(s.readTime)}}(e)),R.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gl{constructor(){this.overlays=new yt(O.comparator),this.Ir=new Map}getOverlay(t,e){return R.resolve(this.overlays.get(e))}getOverlays(t,e){const i=Kt();return R.forEach(e,s=>this.getOverlay(t,s).next(a=>{a!==null&&i.set(s,a)})).next(()=>i)}saveOverlays(t,e,i){return i.forEach((s,a)=>{this.ht(t,e,a)}),R.resolve()}removeOverlaysForBatchId(t,e,i){const s=this.Ir.get(i);return s!==void 0&&(s.forEach(a=>this.overlays=this.overlays.remove(a)),this.Ir.delete(i)),R.resolve()}getOverlaysForCollection(t,e,i){const s=Kt(),a=e.length+1,u=new O(e.child("")),c=this.overlays.getIteratorFrom(u);for(;c.hasNext();){const f=c.getNext().value,g=f.getKey();if(!e.isPrefixOf(g.path))break;g.path.length===a&&f.largestBatchId>i&&s.set(f.getKey(),f)}return R.resolve(s)}getOverlaysForCollectionGroup(t,e,i,s){let a=new yt((g,w)=>g-w);const u=this.overlays.getIterator();for(;u.hasNext();){const g=u.getNext().value;if(g.getKey().getCollectionGroup()===e&&g.largestBatchId>i){let w=a.get(g.largestBatchId);w===null&&(w=Kt(),a=a.insert(g.largestBatchId,w)),w.set(g.getKey(),g)}}const c=Kt(),f=a.getIterator();for(;f.hasNext()&&(f.getNext().value.forEach((g,w)=>c.set(g,w)),!(c.size()>=s)););return R.resolve(c)}ht(t,e,i){const s=this.overlays.get(i.key);if(s!==null){const u=this.Ir.get(s.largestBatchId).delete(i.key);this.Ir.set(s.largestBatchId,u)}this.overlays=this.overlays.insert(i.key,new Tl(e,i));let a=this.Ir.get(e);a===void 0&&(a=dt(),this.Ir.set(e,a)),this.Ir.set(e,a.add(i.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kl{constructor(){this.sessionToken=At.EMPTY_BYTE_STRING}getSessionToken(t){return R.resolve(this.sessionToken)}setSessionToken(t,e){return this.sessionToken=e,R.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr{constructor(){this.Tr=new pt(Z.Er),this.dr=new pt(Z.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(t,e){const i=new Z(t,e);this.Tr=this.Tr.add(i),this.dr=this.dr.add(i)}Rr(t,e){t.forEach(i=>this.addReference(i,e))}removeReference(t,e){this.Vr(new Z(t,e))}mr(t,e){t.forEach(i=>this.removeReference(i,e))}gr(t){const e=new O(new W([])),i=new Z(e,t),s=new Z(e,t+1),a=[];return this.dr.forEachInRange([i,s],u=>{this.Vr(u),a.push(u.key)}),a}pr(){this.Tr.forEach(t=>this.Vr(t))}Vr(t){this.Tr=this.Tr.delete(t),this.dr=this.dr.delete(t)}yr(t){const e=new O(new W([])),i=new Z(e,t),s=new Z(e,t+1);let a=dt();return this.dr.forEachInRange([i,s],u=>{a=a.add(u.key)}),a}containsKey(t){const e=new Z(t,0),i=this.Tr.firstAfterOrEqual(e);return i!==null&&t.isEqual(i.key)}}class Z{constructor(t,e){this.key=t,this.wr=e}static Er(t,e){return O.comparator(t.key,e.key)||q(t.wr,e.wr)}static Ar(t,e){return q(t.wr,e.wr)||O.comparator(t.key,e.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zl{constructor(t,e){this.indexManager=t,this.referenceDelegate=e,this.mutationQueue=[],this.Sr=1,this.br=new pt(Z.Er)}checkEmpty(t){return R.resolve(this.mutationQueue.length===0)}addMutationBatch(t,e,i,s){const a=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const u=new El(a,e,i,s);this.mutationQueue.push(u);for(const c of s)this.br=this.br.add(new Z(c.key,a)),this.indexManager.addToCollectionParentIndex(t,c.key.path.popLast());return R.resolve(u)}lookupMutationBatch(t,e){return R.resolve(this.Dr(e))}getNextMutationBatchAfterBatchId(t,e){const i=e+1,s=this.vr(i),a=s<0?0:s;return R.resolve(this.mutationQueue.length>a?this.mutationQueue[a]:null)}getHighestUnacknowledgedBatchId(){return R.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(t){return R.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,e){const i=new Z(e,0),s=new Z(e,Number.POSITIVE_INFINITY),a=[];return this.br.forEachInRange([i,s],u=>{const c=this.Dr(u.wr);a.push(c)}),R.resolve(a)}getAllMutationBatchesAffectingDocumentKeys(t,e){let i=new pt(q);return e.forEach(s=>{const a=new Z(s,0),u=new Z(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([a,u],c=>{i=i.add(c.wr)})}),R.resolve(this.Cr(i))}getAllMutationBatchesAffectingQuery(t,e){const i=e.path,s=i.length+1;let a=i;O.isDocumentKey(a)||(a=a.child(""));const u=new Z(new O(a),0);let c=new pt(q);return this.br.forEachWhile(f=>{const g=f.key.path;return!!i.isPrefixOf(g)&&(g.length===s&&(c=c.add(f.wr)),!0)},u),R.resolve(this.Cr(c))}Cr(t){const e=[];return t.forEach(i=>{const s=this.Dr(i);s!==null&&e.push(s)}),e}removeMutationBatch(t,e){Y(this.Fr(e.batchId,"removed")===0),this.mutationQueue.shift();let i=this.br;return R.forEach(e.mutations,s=>{const a=new Z(s.key,e.batchId);return i=i.delete(a),this.referenceDelegate.markPotentiallyOrphaned(t,s.key)}).next(()=>{this.br=i})}On(t){}containsKey(t,e){const i=new Z(e,0),s=this.br.firstAfterOrEqual(i);return R.resolve(e.isEqual(s&&s.key))}performConsistencyCheck(t){return this.mutationQueue.length,R.resolve()}Fr(t,e){return this.vr(t)}vr(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}Dr(t){const e=this.vr(t);return e<0||e>=this.mutationQueue.length?null:this.mutationQueue[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ql{constructor(t){this.Mr=t,this.docs=function(){return new yt(O.comparator)}(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,e){const i=e.key,s=this.docs.get(i),a=s?s.size:0,u=this.Mr(e);return this.docs=this.docs.insert(i,{document:e.mutableCopy(),size:u}),this.size+=u-a,this.indexManager.addToCollectionParentIndex(t,i.path.popLast())}removeEntry(t){const e=this.docs.get(t);e&&(this.docs=this.docs.remove(t),this.size-=e.size)}getEntry(t,e){const i=this.docs.get(e);return R.resolve(i?i.document.mutableCopy():Tt.newInvalidDocument(e))}getEntries(t,e){let i=Pn();return e.forEach(s=>{const a=this.docs.get(s);i=i.insert(s,a?a.document.mutableCopy():Tt.newInvalidDocument(s))}),R.resolve(i)}getDocumentsMatchingQuery(t,e,i,s){let a=Pn();const u=e.path,c=new O(u.child("")),f=this.docs.getIteratorFrom(c);for(;f.hasNext();){const{key:g,value:{document:w}}=f.getNext();if(!u.isPrefixOf(g.path))break;g.path.length>u.length+1||Oa(Da(w),i)<=0||(s.has(w.key)||Cr(e,w))&&(a=a.insert(w.key,w.mutableCopy()))}return R.resolve(a)}getAllFromCollectionGroup(t,e,i,s){F()}Or(t,e){return R.forEach(this.docs,i=>e(i))}newChangeBuffer(t){return new Hl(this)}getSize(t){return R.resolve(this.size)}}class Hl extends Ul{constructor(t){super(),this.cr=t}applyChanges(t){const e=[];return this.changes.forEach((i,s)=>{s.isValidDocument()?e.push(this.cr.addEntry(t,s)):this.cr.removeEntry(i)}),R.waitFor(e)}getFromCache(t,e){return this.cr.getEntry(t,e)}getAllFromCache(t,e){return this.cr.getEntries(t,e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wl{constructor(t){this.persistence=t,this.Nr=new he(e=>xr(e),Sr),this.lastRemoteSnapshotVersion=z.min(),this.highestTargetId=0,this.Lr=0,this.Br=new kr,this.targetCount=0,this.kr=le.Bn()}forEachTarget(t,e){return this.Nr.forEach((i,s)=>e(s)),R.resolve()}getLastRemoteSnapshotVersion(t){return R.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return R.resolve(this.Lr)}allocateTargetId(t){return this.highestTargetId=this.kr.next(),R.resolve(this.highestTargetId)}setTargetsMetadata(t,e,i){return i&&(this.lastRemoteSnapshotVersion=i),e>this.Lr&&(this.Lr=e),R.resolve()}Kn(t){this.Nr.set(t.target,t);const e=t.targetId;e>this.highestTargetId&&(this.kr=new le(e),this.highestTargetId=e),t.sequenceNumber>this.Lr&&(this.Lr=t.sequenceNumber)}addTargetData(t,e){return this.Kn(e),this.targetCount+=1,R.resolve()}updateTargetData(t,e){return this.Kn(e),R.resolve()}removeTargetData(t,e){return this.Nr.delete(e.target),this.Br.gr(e.targetId),this.targetCount-=1,R.resolve()}removeTargets(t,e,i){let s=0;const a=[];return this.Nr.forEach((u,c)=>{c.sequenceNumber<=e&&i.get(c.targetId)===null&&(this.Nr.delete(u),a.push(this.removeMatchingKeysForTargetId(t,c.targetId)),s++)}),R.waitFor(a).next(()=>s)}getTargetCount(t){return R.resolve(this.targetCount)}getTargetData(t,e){const i=this.Nr.get(e)||null;return R.resolve(i)}addMatchingKeys(t,e,i){return this.Br.Rr(e,i),R.resolve()}removeMatchingKeys(t,e,i){this.Br.mr(e,i);const s=this.persistence.referenceDelegate,a=[];return s&&e.forEach(u=>{a.push(s.markPotentiallyOrphaned(t,u))}),R.waitFor(a)}removeMatchingKeysForTargetId(t,e){return this.Br.gr(e),R.resolve()}getMatchingKeysForTargetId(t,e){const i=this.Br.yr(e);return R.resolve(i)}containsKey(t,e){return R.resolve(this.Br.containsKey(e))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xl{constructor(t,e){this.qr={},this.overlays={},this.Qr=new Vs(0),this.Kr=!1,this.Kr=!0,this.$r=new Kl,this.referenceDelegate=t(this),this.Ur=new Wl(this),this.indexManager=new Ll,this.remoteDocumentCache=function(s){return new Ql(s)}(i=>this.referenceDelegate.Wr(i)),this.serializer=new Ml(e),this.Gr=new $l(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let e=this.overlays[t.toKey()];return e||(e=new Gl,this.overlays[t.toKey()]=e),e}getMutationQueue(t,e){let i=this.qr[t.toKey()];return i||(i=new zl(e,this.referenceDelegate),this.qr[t.toKey()]=i),i}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(t,e,i){b("MemoryPersistence","Starting transaction:",t);const s=new Yl(this.Qr.next());return this.referenceDelegate.zr(),i(s).next(a=>this.referenceDelegate.jr(s).next(()=>a)).toPromise().then(a=>(s.raiseOnCommittedEvent(),a))}Hr(t,e){return R.or(Object.values(this.qr).map(i=>()=>i.containsKey(t,e)))}}class Yl extends Fa{constructor(t){super(),this.currentSequenceNumber=t}}class Dr{constructor(t){this.persistence=t,this.Jr=new kr,this.Yr=null}static Zr(t){return new Dr(t)}get Xr(){if(this.Yr)return this.Yr;throw F()}addReference(t,e,i){return this.Jr.addReference(i,e),this.Xr.delete(i.toString()),R.resolve()}removeReference(t,e,i){return this.Jr.removeReference(i,e),this.Xr.add(i.toString()),R.resolve()}markPotentiallyOrphaned(t,e){return this.Xr.add(e.toString()),R.resolve()}removeTarget(t,e){this.Jr.gr(e.targetId).forEach(s=>this.Xr.add(s.toString()));const i=this.persistence.getTargetCache();return i.getMatchingKeysForTargetId(t,e.targetId).next(s=>{s.forEach(a=>this.Xr.add(a.toString()))}).next(()=>i.removeTargetData(t,e))}zr(){this.Yr=new Set}jr(t){const e=this.persistence.getRemoteDocumentCache().newChangeBuffer();return R.forEach(this.Xr,i=>{const s=O.fromPath(i);return this.ei(t,s).next(a=>{a||e.removeEntry(s,z.min())})}).next(()=>(this.Yr=null,e.apply(t)))}updateLimboDocument(t,e){return this.ei(t,e).next(i=>{i?this.Xr.delete(e.toString()):this.Xr.add(e.toString())})}Wr(t){return 0}ei(t,e){return R.or([()=>R.resolve(this.Jr.containsKey(e)),()=>this.persistence.getTargetCache().containsKey(t,e),()=>this.persistence.Hr(t,e)])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Or{constructor(t,e,i,s){this.targetId=t,this.fromCache=e,this.$i=i,this.Ui=s}static Wi(t,e){let i=dt(),s=dt();for(const a of e.docChanges)switch(a.type){case 0:i=i.add(a.doc.key);break;case 1:s=s.add(a.doc.key)}return new Or(t,e.fromCache,i,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jl{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zl{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return ca()?8:La(fa())>0?6:4}()}initialize(t,e){this.Ji=t,this.indexManager=e,this.Gi=!0}getDocumentsMatchingQuery(t,e,i,s){const a={result:null};return this.Yi(t,e).next(u=>{a.result=u}).next(()=>{if(!a.result)return this.Zi(t,e,s,i).next(u=>{a.result=u})}).next(()=>{if(a.result)return;const u=new Jl;return this.Xi(t,e,u).next(c=>{if(a.result=c,this.zi)return this.es(t,e,u,c.size)})}).next(()=>a.result)}es(t,e,i,s){return i.documentReadCount<this.ji?(xe()<=Ot.DEBUG&&b("QueryEngine","SDK will not create cache indexes for query:",Se(e),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),R.resolve()):(xe()<=Ot.DEBUG&&b("QueryEngine","Query:",Se(e),"scans",i.documentReadCount,"local documents and returns",s,"documents as results."),i.documentReadCount>this.Hi*s?(xe()<=Ot.DEBUG&&b("QueryEngine","The SDK decides to create cache indexes for query:",Se(e),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,Qt(e))):R.resolve())}Yi(t,e){if(Ji(e))return R.resolve(null);let i=Qt(e);return this.indexManager.getIndexType(t,i).next(s=>s===0?null:(e.limit!==null&&s===1&&(e=vr(e,null,"F"),i=Qt(e)),this.indexManager.getDocumentsMatchingTarget(t,i).next(a=>{const u=dt(...a);return this.Ji.getDocuments(t,u).next(c=>this.indexManager.getMinOffset(t,i).next(f=>{const g=this.ts(e,c);return this.ns(e,g,u,f.readTime)?this.Yi(t,vr(e,null,"F")):this.rs(t,g,e,f)}))})))}Zi(t,e,i,s){return Ji(e)||s.isEqual(z.min())?R.resolve(null):this.Ji.getDocuments(t,i).next(a=>{const u=this.ts(e,a);return this.ns(e,u,i,s)?R.resolve(null):(xe()<=Ot.DEBUG&&b("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Se(e)),this.rs(t,u,e,ka(s,-1)).next(c=>c))})}ts(t,e){let i=new pt(sl(t));return e.forEach((s,a)=>{Cr(t,a)&&(i=i.add(a))}),i}ns(t,e,i,s){if(t.limit===null)return!1;if(i.size!==e.size)return!0;const a=t.limitType==="F"?e.last():e.first();return!!a&&(a.hasPendingWrites||a.version.compareTo(s)>0)}Xi(t,e,i){return xe()<=Ot.DEBUG&&b("QueryEngine","Using full collection scan to execute query:",Se(e)),this.Ji.getDocumentsMatchingQuery(t,e,Ft.min(),i)}rs(t,e,i,s){return this.Ji.getDocumentsMatchingQuery(t,i,s).next(a=>(e.forEach(u=>{a=a.insert(u.key,u)}),a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tu{constructor(t,e,i,s){this.persistence=t,this.ss=e,this.serializer=s,this.os=new yt(q),this._s=new he(a=>xr(a),Sr),this.us=new Map,this.cs=t.getRemoteDocumentCache(),this.Ur=t.getTargetCache(),this.Gr=t.getBundleCache(),this.ls(i)}ls(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new ql(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",e=>t.collect(e,this.os))}}function eu(r,t,e,i){return new tu(r,t,e,i)}async function Js(r,t){const e=$(r);return await e.persistence.runTransaction("Handle user change","readonly",i=>{let s;return e.mutationQueue.getAllMutationBatches(i).next(a=>(s=a,e.ls(t),e.mutationQueue.getAllMutationBatches(i))).next(a=>{const u=[],c=[];let f=dt();for(const g of s){u.push(g.batchId);for(const w of g.mutations)f=f.add(w.key)}for(const g of a){c.push(g.batchId);for(const w of g.mutations)f=f.add(w.key)}return e.localDocuments.getDocuments(i,f).next(g=>({hs:g,removedBatchIds:u,addedBatchIds:c}))})})}function nu(r,t){const e=$(r);return e.persistence.runTransaction("Acknowledge batch","readwrite-primary",i=>{const s=t.batch.keys(),a=e.cs.newChangeBuffer({trackRemovals:!0});return function(c,f,g,w){const A=g.batch,S=A.keys();let C=R.resolve();return S.forEach(N=>{C=C.next(()=>w.getEntry(f,N)).next(M=>{const k=g.docVersions.get(N);Y(k!==null),M.version.compareTo(k)<0&&(A.applyToRemoteDocument(M,g),M.isValidDocument()&&(M.setReadTime(g.commitVersion),w.addEntry(M)))})}),C.next(()=>c.mutationQueue.removeMutationBatch(f,A))}(e,i,t,a).next(()=>a.apply(i)).next(()=>e.mutationQueue.performConsistencyCheck(i)).next(()=>e.documentOverlayCache.removeOverlaysForBatchId(i,s,t.batch.batchId)).next(()=>e.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(i,function(c){let f=dt();for(let g=0;g<c.mutationResults.length;++g)c.mutationResults[g].transformResults.length>0&&(f=f.add(c.batch.mutations[g].key));return f}(t))).next(()=>e.localDocuments.getDocuments(i,s))})}function ru(r){const t=$(r);return t.persistence.runTransaction("Get last remote snapshot version","readonly",e=>t.Ur.getLastRemoteSnapshotVersion(e))}function iu(r,t){const e=$(r);return e.persistence.runTransaction("Get next mutation batch","readonly",i=>(t===void 0&&(t=-1),e.mutationQueue.getNextMutationBatchAfterBatchId(i,t)))}class is{constructor(){this.activeTargetIds=cl()}fs(t){this.activeTargetIds=this.activeTargetIds.add(t)}gs(t){this.activeTargetIds=this.activeTargetIds.delete(t)}Vs(){const t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}}class su{constructor(){this.so=new is,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,e,i){}addLocalQueryTarget(t,e=!0){return e&&this.so.fs(t),this.oo[t]||"not-current"}updateQueryState(t,e,i){this.oo[t]=e}removeLocalQueryTarget(t){this.so.gs(t)}isLocalQueryTarget(t){return this.so.activeTargetIds.has(t)}clearQueryState(t){delete this.oo[t]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(t){return this.so.activeTargetIds.has(t)}start(){return this.so=new is,Promise.resolve()}handleUserChange(t,e,i){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ou{_o(t){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ss{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(t){this.ho.push(t)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){b("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const t of this.ho)t(0)}lo(){b("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const t of this.ho)t(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let gn=null;function cr(){return gn===null?gn=function(){return 268435456+Math.round(2147483648*Math.random())}():gn++,"0x"+gn.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const au={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lu{constructor(t){this.Io=t.Io,this.To=t.To}Eo(t){this.Ao=t}Ro(t){this.Vo=t}mo(t){this.fo=t}onMessage(t){this.po=t}close(){this.To()}send(t){this.Io(t)}yo(){this.Ao()}wo(){this.Vo()}So(t){this.fo(t)}bo(t){this.po(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ct="WebChannelConnection";class uu extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const i=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),a=encodeURIComponent(this.databaseId.database);this.Do=i+"://"+e.host,this.vo=`projects/${s}/databases/${a}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${a}`}get Fo(){return!1}Mo(e,i,s,a,u){const c=cr(),f=this.xo(e,i.toUriEncodedString());b("RestConnection",`Sending RPC '${e}' ${c}:`,f,s);const g={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(g,a,u),this.No(e,f,g,s).then(w=>(b("RestConnection",`Received RPC '${e}' ${c}: `,w),w),w=>{throw En("RestConnection",`RPC '${e}' ${c} failed with error: `,w,"url: ",f,"request:",s),w})}Lo(e,i,s,a,u,c){return this.Mo(e,i,s,a,u)}Oo(e,i,s){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+ue}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),i&&i.headers.forEach((a,u)=>e[u]=a),s&&s.headers.forEach((a,u)=>e[u]=a)}xo(e,i){const s=au[e];return`${this.Do}/v1/${i}:${s}`}terminate(){}}{constructor(t){super(t),this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}No(t,e,i,s){const a=cr();return new Promise((u,c)=>{const f=new vs;f.setWithCredentials(!0),f.listenOnce(Es.COMPLETE,()=>{try{switch(f.getLastErrorCode()){case _n.NO_ERROR:const w=f.getResponseJson();b(ct,`XHR for RPC '${t}' ${a} received:`,JSON.stringify(w)),u(w);break;case _n.TIMEOUT:b(ct,`RPC '${t}' ${a} timed out`),c(new D(P.DEADLINE_EXCEEDED,"Request time out"));break;case _n.HTTP_ERROR:const A=f.getStatus();if(b(ct,`RPC '${t}' ${a} failed with status:`,A,"response text:",f.getResponseText()),A>0){let S=f.getResponseJson();Array.isArray(S)&&(S=S[0]);const C=S==null?void 0:S.error;if(C&&C.status&&C.message){const N=function(k){const Q=k.toLowerCase().replace(/_/g,"-");return Object.values(P).indexOf(Q)>=0?Q:P.UNKNOWN}(C.status);c(new D(N,C.message))}else c(new D(P.UNKNOWN,"Server responded with status "+f.getStatus()))}else c(new D(P.UNAVAILABLE,"Connection failed."));break;default:F()}}finally{b(ct,`RPC '${t}' ${a} completed.`)}});const g=JSON.stringify(s);b(ct,`RPC '${t}' ${a} sending request:`,s),f.send(e,"POST",g,i,15)})}Bo(t,e,i){const s=cr(),a=[this.Do,"/","google.firestore.v1.Firestore","/",t,"/channel"],u=Is(),c=ws(),f={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},g=this.longPollingOptions.timeoutSeconds;g!==void 0&&(f.longPollingTimeout=Math.round(1e3*g)),this.useFetchStreams&&(f.useFetchStreams=!0),this.Oo(f.initMessageHeaders,e,i),f.encodeInitMessageHeaders=!0;const w=a.join("");b(ct,`Creating RPC '${t}' stream ${s}: ${w}`,f);const A=u.createWebChannel(w,f);let S=!1,C=!1;const N=new lu({Io:k=>{C?b(ct,`Not sending because RPC '${t}' stream ${s} is closed:`,k):(S||(b(ct,`Opening RPC '${t}' stream ${s} transport.`),A.open(),S=!0),b(ct,`RPC '${t}' stream ${s} sending:`,k),A.send(k))},To:()=>A.close()}),M=(k,Q,K)=>{k.listen(Q,X=>{try{K(X)}catch(ot){setTimeout(()=>{throw ot},0)}})};return M(A,Ce.EventType.OPEN,()=>{C||(b(ct,`RPC '${t}' stream ${s} transport opened.`),N.yo())}),M(A,Ce.EventType.CLOSE,()=>{C||(C=!0,b(ct,`RPC '${t}' stream ${s} transport closed`),N.So())}),M(A,Ce.EventType.ERROR,k=>{C||(C=!0,En(ct,`RPC '${t}' stream ${s} transport errored:`,k),N.So(new D(P.UNAVAILABLE,"The operation could not be completed")))}),M(A,Ce.EventType.MESSAGE,k=>{var Q;if(!C){const K=k.data[0];Y(!!K);const X=K,ot=X.error||((Q=X[0])===null||Q===void 0?void 0:Q.error);if(ot){b(ct,`RPC '${t}' stream ${s} received error:`,ot);const Ut=ot.status;let _t=function(m){const _=J[m];if(_!==void 0)return Il(_)}(Ut),v=ot.message;_t===void 0&&(_t=P.INTERNAL,v="Unknown error status: "+Ut+" with message "+ot.message),C=!0,N.So(new D(_t,v)),A.close()}else b(ct,`RPC '${t}' stream ${s} received:`,K),N.bo(K)}}),M(c,Ts.STAT_EVENT,k=>{k.stat===mr.PROXY?b(ct,`RPC '${t}' stream ${s} detected buffering proxy`):k.stat===mr.NOPROXY&&b(ct,`RPC '${t}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{N.wo()},0),N}}function fr(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function On(r){return new Al(r,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zs{constructor(t,e,i=1e3,s=1.5,a=6e4){this.ui=t,this.timerId=e,this.ko=i,this.qo=s,this.Qo=a,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(t){this.cancel();const e=Math.floor(this.Ko+this.zo()),i=Math.max(0,Date.now()-this.Uo),s=Math.max(0,e-i);s>0&&b("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${e} ms, last attempt: ${i} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,()=>(this.Uo=Date.now(),t())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hu{constructor(t,e,i,s,a,u,c,f){this.ui=t,this.Ho=i,this.Jo=s,this.connection=a,this.authCredentialsProvider=u,this.appCheckCredentialsProvider=c,this.listener=f,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Zs(t,e)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(t){this.u_(),this.stream.send(t)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(t,e){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,t!==4?this.t_.reset():e&&e.code===P.RESOURCE_EXHAUSTED?(Wt(e.toString()),Wt("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):e&&e.code===P.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.mo(e)}l_(){}auth(){this.state=1;const t=this.h_(this.Yo),e=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([i,s])=>{this.Yo===e&&this.P_(i,s)},i=>{t(()=>{const s=new D(P.UNKNOWN,"Fetching auth token failed: "+i.message);return this.I_(s)})})}P_(t,e){const i=this.h_(this.Yo);this.stream=this.T_(t,e),this.stream.Eo(()=>{i(()=>this.listener.Eo())}),this.stream.Ro(()=>{i(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(s=>{i(()=>this.I_(s))}),this.stream.onMessage(s=>{i(()=>++this.e_==1?this.E_(s):this.onNext(s))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(t){return b("PersistentStream",`close with error: ${t}`),this.stream=null,this.close(4,t)}h_(t){return e=>{this.ui.enqueueAndForget(()=>this.Yo===t?e():(b("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class cu extends hu{constructor(t,e,i,s,a,u){super(t,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",e,i,s,u),this.serializer=a}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(t,e){return this.connection.Bo("Write",t,e)}E_(t){return Y(!!t.streamToken),this.lastStreamToken=t.streamToken,Y(!t.writeResults||t.writeResults.length===0),this.listener.f_()}onNext(t){Y(!!t.streamToken),this.lastStreamToken=t.streamToken,this.t_.reset();const e=Nl(t.writeResults,t.commitTime),i=re(t.commitTime);return this.listener.g_(i,e)}p_(){const t={};t.database=Sl(this.serializer),this.a_(t)}m_(t){const e={streamToken:this.lastStreamToken,writes:t.map(i=>bl(this.serializer,i))};this.a_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fu extends class{}{constructor(t,e,i,s){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=i,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new D(P.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(t,e,i,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,u])=>this.connection.Mo(t,Tr(e,i),s,a,u)).catch(a=>{throw a.name==="FirebaseError"?(a.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new D(P.UNKNOWN,a.toString())})}Lo(t,e,i,s,a){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([u,c])=>this.connection.Lo(t,Tr(e,i),s,u,c,a)).catch(u=>{throw u.name==="FirebaseError"?(u.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),u):new D(P.UNKNOWN,u.toString())})}terminate(){this.y_=!0,this.connection.terminate()}}class du{constructor(t,e){this.asyncQueue=t,this.onlineStateHandler=e,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(t){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${t.toString()}`),this.C_("Offline")))}set(t){this.x_(),this.S_=0,t==="Online"&&(this.D_=!1),this.C_(t)}C_(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}F_(t){const e=`Could not reach Cloud Firestore backend. ${t}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(Wt(e),this.D_=!1):b("OnlineStateTracker",e)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pu{constructor(t,e,i,s,a){this.localStore=t,this.datastore=e,this.asyncQueue=i,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=a,this.k_._o(u=>{i.enqueueAndForget(async()=>{Ke(this)&&(b("RemoteStore","Restarting streams for network reachability change."),await async function(f){const g=$(f);g.L_.add(4),await Ge(g),g.q_.set("Unknown"),g.L_.delete(4),await Mn(g)}(this))})}),this.q_=new du(i,s)}}async function Mn(r){if(Ke(r))for(const t of r.B_)await t(!0)}async function Ge(r){for(const t of r.B_)await t(!1)}function Ke(r){return $(r).L_.size===0}async function to(r,t,e){if(!bn(t))throw t;r.L_.add(1),await Ge(r),r.q_.set("Offline"),e||(e=()=>ru(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{b("RemoteStore","Retrying IndexedDB access"),await e(),r.L_.delete(1),await Mn(r)})}function eo(r,t){return t().catch(e=>to(r,e,t))}async function Fn(r){const t=$(r),e=jt(t);let i=t.O_.length>0?t.O_[t.O_.length-1].batchId:-1;for(;mu(t);)try{const s=await iu(t.localStore,i);if(s===null){t.O_.length===0&&e.o_();break}i=s.batchId,gu(t,s)}catch(s){await to(t,s)}no(t)&&ro(t)}function mu(r){return Ke(r)&&r.O_.length<10}function gu(r,t){r.O_.push(t);const e=jt(r);e.r_()&&e.V_&&e.m_(t.mutations)}function no(r){return Ke(r)&&!jt(r).n_()&&r.O_.length>0}function ro(r){jt(r).start()}async function _u(r){jt(r).p_()}async function yu(r){const t=jt(r);for(const e of r.O_)t.m_(e.mutations)}async function vu(r,t,e){const i=r.O_.shift(),s=Nr.from(i,t,e);await eo(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await Fn(r)}async function Eu(r,t){t&&jt(r).V_&&await async function(i,s){if(function(u){return wl(u)&&u!==P.ABORTED}(s.code)){const a=i.O_.shift();jt(i).s_(),await eo(i,()=>i.remoteSyncer.rejectFailedWrite(a.batchId,s)),await Fn(i)}}(r,t),no(r)&&ro(r)}async function os(r,t){const e=$(r);e.asyncQueue.verifyOperationInProgress(),b("RemoteStore","RemoteStore received new credentials");const i=Ke(e);e.L_.add(3),await Ge(e),i&&e.q_.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.L_.delete(3),await Mn(e)}async function Tu(r,t){const e=$(r);t?(e.L_.delete(2),await Mn(e)):t||(e.L_.add(2),await Ge(e),e.q_.set("Unknown"))}function jt(r){return r.U_||(r.U_=function(e,i,s){const a=$(e);return a.w_(),new cu(i,a.connection,a.authCredentials,a.appCheckCredentials,a.serializer,s)}(r.datastore,r.asyncQueue,{Eo:()=>Promise.resolve(),Ro:_u.bind(null,r),mo:Eu.bind(null,r),f_:yu.bind(null,r),g_:vu.bind(null,r)}),r.B_.push(async t=>{t?(r.U_.s_(),await Fn(r)):(await r.U_.stop(),r.O_.length>0&&(b("RemoteStore",`Stopping write stream with ${r.O_.length} pending writes`),r.O_=[]))})),r.U_}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mr{constructor(t,e,i,s,a){this.asyncQueue=t,this.timerId=e,this.targetTimeMs=i,this.op=s,this.removalCallback=a,this.deferred=new zt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(u=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,e,i,s,a){const u=Date.now()+i,c=new Mr(t,e,u,s,a);return c.start(i),c}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new D(P.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function io(r,t){if(Wt("AsyncQueue",`${t}: ${r}`),bn(r))return new D(P.UNAVAILABLE,`${t}: ${r}`);throw r}class wu{constructor(){this.queries=as(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(e,i){const s=$(e),a=s.queries;s.queries=as(),a.forEach((u,c)=>{for(const f of c.j_)f.onError(i)})})(this,new D(P.ABORTED,"Firestore shutting down"))}}function as(){return new he(r=>Ls(r),Fs)}function Iu(r){r.Y_.forEach(t=>{t.next()})}var ls,us;(us=ls||(ls={})).ea="default",us.Cache="cache";class Au{constructor(t,e,i,s,a,u){this.localStore=t,this.remoteStore=e,this.eventManager=i,this.sharedClientState=s,this.currentUser=a,this.maxConcurrentLimboResolutions=u,this.Ca={},this.Fa=new he(c=>Ls(c),Fs),this.Ma=new Map,this.xa=new Set,this.Oa=new yt(O.comparator),this.Na=new Map,this.La=new kr,this.Ba={},this.ka=new Map,this.qa=le.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function Ru(r,t,e){const i=Su(r);try{const s=await function(u,c){const f=$(u),g=et.now(),w=c.reduce((C,N)=>C.add(N.key),dt());let A,S;return f.persistence.runTransaction("Locally write mutations","readwrite",C=>{let N=Pn(),M=dt();return f.cs.getEntries(C,w).next(k=>{N=k,N.forEach((Q,K)=>{K.isValidDocument()||(M=M.add(Q))})}).next(()=>f.localDocuments.getOverlayedDocuments(C,N)).next(k=>{A=k;const Q=[];for(const K of c){const X=yl(K,A.get(K.key).overlayedDocument);X!=null&&Q.push(new Yt(K.key,X,Cs(X.value.mapValue),St.exists(!0)))}return f.mutationQueue.addMutationBatch(C,g,Q,c)}).next(k=>{S=k;const Q=k.applyToLocalDocumentSet(A,M);return f.documentOverlayCache.saveOverlays(C,k.batchId,Q)})}).then(()=>({batchId:S.batchId,changes:Us(A)}))}(i.localStore,t);i.sharedClientState.addPendingMutation(s.batchId),function(u,c,f){let g=u.Ba[u.currentUser.toKey()];g||(g=new yt(q)),g=g.insert(c,f),u.Ba[u.currentUser.toKey()]=g}(i,s.batchId,e),await Ln(i,s.changes),await Fn(i.remoteStore)}catch(s){const a=io(s,"Failed to persist write");e.reject(a)}}function hs(r,t,e){const i=$(r);if(i.isPrimaryClient&&e===0||!i.isPrimaryClient&&e===1){const s=[];i.Fa.forEach((a,u)=>{const c=u.view.Z_(t);c.snapshot&&s.push(c.snapshot)}),function(u,c){const f=$(u);f.onlineState=c;let g=!1;f.queries.forEach((w,A)=>{for(const S of A.j_)S.Z_(c)&&(g=!0)}),g&&Iu(f)}(i.eventManager,t),s.length&&i.Ca.d_(s),i.onlineState=t,i.isPrimaryClient&&i.sharedClientState.setOnlineState(t)}}async function Pu(r,t){const e=$(r),i=t.batch.batchId;try{const s=await nu(e.localStore,t);oo(e,i,null),so(e,i),e.sharedClientState.updateMutationState(i,"acknowledged"),await Ln(e,s)}catch(s){await Ps(s)}}async function Vu(r,t,e){const i=$(r);try{const s=await function(u,c){const f=$(u);return f.persistence.runTransaction("Reject batch","readwrite-primary",g=>{let w;return f.mutationQueue.lookupMutationBatch(g,c).next(A=>(Y(A!==null),w=A.keys(),f.mutationQueue.removeMutationBatch(g,A))).next(()=>f.mutationQueue.performConsistencyCheck(g)).next(()=>f.documentOverlayCache.removeOverlaysForBatchId(g,w,c)).next(()=>f.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(g,w)).next(()=>f.localDocuments.getDocuments(g,w))})}(i.localStore,t);oo(i,t,e),so(i,t),i.sharedClientState.updateMutationState(t,"rejected",e),await Ln(i,s)}catch(s){await Ps(s)}}function so(r,t){(r.ka.get(t)||[]).forEach(e=>{e.resolve()}),r.ka.delete(t)}function oo(r,t,e){const i=$(r);let s=i.Ba[i.currentUser.toKey()];if(s){const a=s.get(t);a&&(e?a.reject(e):a.resolve(),s=s.remove(t)),i.Ba[i.currentUser.toKey()]=s}}async function Ln(r,t,e){const i=$(r),s=[],a=[],u=[];i.Fa.isEmpty()||(i.Fa.forEach((c,f)=>{u.push(i.Ka(f,t,e).then(g=>{var w;if((g||e)&&i.isPrimaryClient){const A=g?!g.fromCache:(w=void 0)===null||w===void 0?void 0:w.current;i.sharedClientState.updateQueryState(f.targetId,A?"current":"not-current")}if(g){s.push(g);const A=Or.Wi(f.targetId,g);a.push(A)}}))}),await Promise.all(u),i.Ca.d_(s),await async function(f,g){const w=$(f);try{await w.persistence.runTransaction("notifyLocalViewChanges","readwrite",A=>R.forEach(g,S=>R.forEach(S.$i,C=>w.persistence.referenceDelegate.addReference(A,S.targetId,C)).next(()=>R.forEach(S.Ui,C=>w.persistence.referenceDelegate.removeReference(A,S.targetId,C)))))}catch(A){if(!bn(A))throw A;b("LocalStore","Failed to update sequence numbers: "+A)}for(const A of g){const S=A.targetId;if(!A.fromCache){const C=w.os.get(S),N=C.snapshotVersion,M=C.withLastLimboFreeSnapshotVersion(N);w.os=w.os.insert(S,M)}}}(i.localStore,a))}async function xu(r,t){const e=$(r);if(!e.currentUser.isEqual(t)){b("SyncEngine","User change. New user:",t.toKey());const i=await Js(e.localStore,t);e.currentUser=t,function(a,u){a.ka.forEach(c=>{c.forEach(f=>{f.reject(new D(P.CANCELLED,u))})}),a.ka.clear()}(e,"'waitForPendingWrites' promise is rejected due to a user change."),e.sharedClientState.handleUserChange(t,i.removedBatchIds,i.addedBatchIds),await Ln(e,i.hs)}}function Su(r){const t=$(r);return t.remoteStore.remoteSyncer.applySuccessfulWrite=Pu.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=Vu.bind(null,t),t}class Sn{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(t){this.serializer=On(t.databaseInfo.databaseId),this.sharedClientState=this.Wa(t),this.persistence=this.Ga(t),await this.persistence.start(),this.localStore=this.za(t),this.gcScheduler=this.ja(t,this.localStore),this.indexBackfillerScheduler=this.Ha(t,this.localStore)}ja(t,e){return null}Ha(t,e){return null}za(t){return eu(this.persistence,new Zl,t.initialUser,this.serializer)}Ga(t){return new Xl(Dr.Zr,this.serializer)}Wa(t){return new su}async terminate(){var t,e;(t=this.gcScheduler)===null||t===void 0||t.stop(),(e=this.indexBackfillerScheduler)===null||e===void 0||e.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Sn.provider={build:()=>new Sn};class Ir{async initialize(t,e){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(e),this.remoteStore=this.createRemoteStore(e),this.eventManager=this.createEventManager(e),this.syncEngine=this.createSyncEngine(e,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=i=>hs(this.syncEngine,i,1),this.remoteStore.remoteSyncer.handleCredentialChange=xu.bind(null,this.syncEngine),await Tu(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return function(){return new wu}()}createDatastore(t){const e=On(t.databaseInfo.databaseId),i=function(a){return new uu(a)}(t.databaseInfo);return function(a,u,c,f){return new fu(a,u,c,f)}(t.authCredentials,t.appCheckCredentials,i,e)}createRemoteStore(t){return function(i,s,a,u,c){return new pu(i,s,a,u,c)}(this.localStore,this.datastore,t.asyncQueue,e=>hs(this.syncEngine,e,0),function(){return ss.D()?new ss:new ou}())}createSyncEngine(t,e){return function(s,a,u,c,f,g,w){const A=new Au(s,a,u,c,f,g);return w&&(A.Qa=!0),A}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,e)}async terminate(){var t,e;await async function(s){const a=$(s);b("RemoteStore","RemoteStore shutting down."),a.L_.add(5),await Ge(a),a.k_.shutdown(),a.q_.set("Unknown")}(this.remoteStore),(t=this.datastore)===null||t===void 0||t.terminate(),(e=this.eventManager)===null||e===void 0||e.terminate()}}Ir.provider={build:()=>new Ir};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cu{constructor(t,e,i,s,a){this.authCredentials=t,this.appCheckCredentials=e,this.asyncQueue=i,this.databaseInfo=s,this.user=ft.UNAUTHENTICATED,this.clientId=Rs.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=a,this.authCredentials.start(i,async u=>{b("FirestoreClient","Received user=",u.uid),await this.authCredentialListener(u),this.user=u}),this.appCheckCredentials.start(i,u=>(b("FirestoreClient","Received new app check token=",u),this.appCheckCredentialListener(u,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}terminate(){this.asyncQueue.enterRestrictedMode();const t=new zt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(e){const i=io(e,"Failed to shutdown persistence");t.reject(i)}}),t.promise}}async function dr(r,t){r.asyncQueue.verifyOperationInProgress(),b("FirestoreClient","Initializing OfflineComponentProvider");const e=r.configuration;await t.initialize(e);let i=e.initialUser;r.setCredentialChangeListener(async s=>{i.isEqual(s)||(await Js(t.localStore,s),i=s)}),t.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=t}async function cs(r,t){r.asyncQueue.verifyOperationInProgress();const e=await bu(r);b("FirestoreClient","Initializing OnlineComponentProvider"),await t.initialize(e,r.configuration),r.setCredentialChangeListener(i=>os(t.remoteStore,i)),r.setAppCheckTokenChangeListener((i,s)=>os(t.remoteStore,s)),r._onlineComponents=t}async function bu(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){b("FirestoreClient","Using user provided OfflineComponentProvider");try{await dr(r,r._uninitializedComponentsProvider._offline)}catch(t){const e=t;if(!function(s){return s.name==="FirebaseError"?s.code===P.FAILED_PRECONDITION||s.code===P.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(e))throw e;En("Error using user provided cache. Falling back to memory cache: "+e),await dr(r,new Sn)}}else b("FirestoreClient","Using default OfflineComponentProvider"),await dr(r,new Sn);return r._offlineComponents}async function Nu(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(b("FirestoreClient","Using user provided OnlineComponentProvider"),await cs(r,r._uninitializedComponentsProvider._online)):(b("FirestoreClient","Using default OnlineComponentProvider"),await cs(r,new Ir))),r._onlineComponents}function ku(r){return Nu(r).then(t=>t.syncEngine)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ao(r){const t={};return r.timeoutSeconds!==void 0&&(t.timeoutSeconds=r.timeoutSeconds),t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fs=new Map;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lo(r,t,e){if(!e)throw new D(P.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${t}.`)}function Du(r,t,e,i){if(t===!0&&i===!0)throw new D(P.INVALID_ARGUMENT,`${r} and ${e} cannot be used together.`)}function ds(r){if(!O.isDocumentKey(r))throw new D(P.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function ps(r){if(O.isDocumentKey(r))throw new D(P.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Fr(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{const t=function(i){return i.constructor?i.constructor.name:null}(r);return t?`a custom ${t} object`:"an object"}}return typeof r=="function"?"a function":F()}function uo(r,t){if("_delegate"in r&&(r=r._delegate),!(r instanceof t)){if(t.name===r.constructor.name)throw new D(P.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const e=Fr(r);throw new D(P.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${e}`)}}return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ms{constructor(t){var e,i;if(t.host===void 0){if(t.ssl!==void 0)throw new D(P.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=t.host,this.ssl=(e=t.ssl)===null||e===void 0||e;if(this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<1048576)throw new D(P.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}Du("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=ao((i=t.experimentalLongPollingOptions)!==null&&i!==void 0?i:{}),function(a){if(a.timeoutSeconds!==void 0){if(isNaN(a.timeoutSeconds))throw new D(P.INVALID_ARGUMENT,`invalid long polling timeout: ${a.timeoutSeconds} (must not be NaN)`);if(a.timeoutSeconds<5)throw new D(P.INVALID_ARGUMENT,`invalid long polling timeout: ${a.timeoutSeconds} (minimum allowed value is 5)`);if(a.timeoutSeconds>30)throw new D(P.INVALID_ARGUMENT,`invalid long polling timeout: ${a.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&function(i,s){return i.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}}class jn{constructor(t,e,i,s){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=i,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ms({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new D(P.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new D(P.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ms(t),t.credentials!==void 0&&(this._authCredentials=function(i){if(!i)return new Aa;switch(i.type){case"firstParty":return new xa(i.sessionIndex||"0",i.iamToken||null,i.authTokenFactory||null);case"provider":return i.client;default:throw new D(P.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(t.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){const i=fs.get(e);i&&(b("ComponentProvider","Removing Datastore"),fs.delete(e),i.terminate())}(this),Promise.resolve()}}function Ou(r,t,e,i={}){var s;const a=(r=uo(r,jn))._getSettings(),u=`${t}:${e}`;if(a.host!=="firestore.googleapis.com"&&a.host!==u&&En("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),r._setSettings(Object.assign(Object.assign({},a),{host:u,ssl:!1})),i.mockUserToken){let c,f;if(typeof i.mockUserToken=="string")c=i.mockUserToken,f=ft.MOCK_USER;else{c=sa(i.mockUserToken,(s=r._app)===null||s===void 0?void 0:s.options.projectId);const g=i.mockUserToken.sub||i.mockUserToken.user_id;if(!g)throw new D(P.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");f=new ft(g)}r._authCredentials=new Ra(new As(c,f))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lr{constructor(t,e,i){this.converter=e,this._query=i,this.type="query",this.firestore=t}withConverter(t){return new Lr(this.firestore,t,this._query)}}class Ct{constructor(t,e,i){this.converter=e,this._key=i,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Mt(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new Ct(this.firestore,t,this._key)}}class Mt extends Lr{constructor(t,e,i){super(t,e,nl(i)),this._path=i,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new Ct(this.firestore,null,new O(t))}withConverter(t){return new Mt(this.firestore,t,this._path)}}function Mu(r,t,...e){if(r=Oe(r),lo("collection","path",t),r instanceof jn){const i=W.fromString(t,...e);return ps(i),new Mt(r,null,i)}{if(!(r instanceof Ct||r instanceof Mt))throw new D(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=r._path.child(W.fromString(t,...e));return ps(i),new Mt(r.firestore,null,i)}}function Fu(r,t,...e){if(r=Oe(r),arguments.length===1&&(t=Rs.newId()),lo("doc","path",t),r instanceof jn){const i=W.fromString(t,...e);return ds(i),new Ct(r,null,new O(i))}{if(!(r instanceof Ct||r instanceof Mt))throw new D(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=r._path.child(W.fromString(t,...e));return ds(i),new Ct(r.firestore,r instanceof Mt?r.converter:null,new O(i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gs{constructor(t=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Zs(this,"async_queue_retry"),this.Vu=()=>{const i=fr();i&&b("AsyncQueue","Visibility state changed to "+i.visibilityState),this.t_.jo()},this.mu=t;const e=fr();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.fu(),this.gu(t)}enterRestrictedMode(t){if(!this.Iu){this.Iu=!0,this.Au=t||!1;const e=fr();e&&typeof e.removeEventListener=="function"&&e.removeEventListener("visibilitychange",this.Vu)}}enqueue(t){if(this.fu(),this.Iu)return new Promise(()=>{});const e=new zt;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(t().then(e.resolve,e.reject),e.promise)).then(()=>e.promise)}enqueueRetryable(t){this.enqueueAndForget(()=>(this.Pu.push(t),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(t){if(!bn(t))throw t;b("AsyncQueue","Operation failed with retryable error: "+t)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(t){const e=this.mu.then(()=>(this.du=!0,t().catch(i=>{this.Eu=i,this.du=!1;const s=function(u){let c=u.message||"";return u.stack&&(c=u.stack.includes(u.message)?u.stack:u.message+`
`+u.stack),c}(i);throw Wt("INTERNAL UNHANDLED ERROR: ",s),i}).then(i=>(this.du=!1,i))));return this.mu=e,e}enqueueAfterDelay(t,e,i){this.fu(),this.Ru.indexOf(t)>-1&&(e=0);const s=Mr.createAndSchedule(this,t,e,i,a=>this.yu(a));return this.Tu.push(s),s}fu(){this.Eu&&F()}verifyOperationInProgress(){}async wu(){let t;do t=this.mu,await t;while(t!==this.mu)}Su(t){for(const e of this.Tu)if(e.timerId===t)return!0;return!1}bu(t){return this.wu().then(()=>{this.Tu.sort((e,i)=>e.targetTimeMs-i.targetTimeMs);for(const e of this.Tu)if(e.skipDelay(),t!=="all"&&e.timerId===t)break;return this.wu()})}Du(t){this.Ru.push(t)}yu(t){const e=this.Tu.indexOf(t);this.Tu.splice(e,1)}}class ho extends jn{constructor(t,e,i,s){super(t,e,i,s),this.type="firestore",this._queue=new gs,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const t=this._firestoreClient.terminate();this._queue=new gs(t),this._firestoreClient=void 0,await t}}}function Lu(r,t){const e=typeof r=="object"?r:na(),i=typeof r=="string"?r:"(default)",s=ra(e,"firestore").getImmediate({identifier:i});if(!s._initialized){const a=ia("firestore");a&&Ou(s,...a)}return s}function ju(r){if(r._terminated)throw new D(P.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||Uu(r),r._firestoreClient}function Uu(r){var t,e,i;const s=r._freezeSettings(),a=function(c,f,g,w){return new qa(c,f,g,w.host,w.ssl,w.experimentalForceLongPolling,w.experimentalAutoDetectLongPolling,ao(w.experimentalLongPollingOptions),w.useFetchStreams)}(r._databaseId,((t=r._app)===null||t===void 0?void 0:t.options.appId)||"",r._persistenceKey,s);r._componentsProvider||!((e=s.localCache)===null||e===void 0)&&e._offlineComponentProvider&&(!((i=s.localCache)===null||i===void 0)&&i._onlineComponentProvider)&&(r._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),r._firestoreClient=new Cu(r._authCredentials,r._appCheckCredentials,r._queue,a,r._componentsProvider&&function(c){const f=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(f),_online:f}}(r._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Be{constructor(t){this._byteString=t}static fromBase64String(t){try{return new Be(At.fromBase64String(t))}catch(e){throw new D(P.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(t){return new Be(At.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class co{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new D(P.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new st(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fo{constructor(t){this._methodName=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class po{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new D(P.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new D(P.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(t){return q(this._lat,t._lat)||q(this._long,t._long)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mo{constructor(t){this._values=(t||[]).map(e=>e)}toArray(){return this._values.map(t=>t)}isEqual(t){return function(i,s){if(i.length!==s.length)return!1;for(let a=0;a<i.length;++a)if(i[a]!==s[a])return!1;return!0}(this._values,t._values)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bu=/^__.*__$/;class qu{constructor(t,e,i){this.data=t,this.fieldMask=e,this.fieldTransforms=i}toMutation(t,e){return this.fieldMask!==null?new Yt(t,this.data,this.fieldMask,e,this.fieldTransforms):new $e(t,this.data,e,this.fieldTransforms)}}function go(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw F()}}class jr{constructor(t,e,i,s,a,u){this.settings=t,this.databaseId=e,this.serializer=i,this.ignoreUndefinedProperties=s,a===void 0&&this.vu(),this.fieldTransforms=a||[],this.fieldMask=u||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(t){return new jr(Object.assign(Object.assign({},this.settings),t),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(t){var e;const i=(e=this.path)===null||e===void 0?void 0:e.child(t),s=this.Fu({path:i,xu:!1});return s.Ou(t),s}Nu(t){var e;const i=(e=this.path)===null||e===void 0?void 0:e.child(t),s=this.Fu({path:i,xu:!1});return s.vu(),s}Lu(t){return this.Fu({path:void 0,xu:!0})}Bu(t){return Cn(t,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(t){return this.fieldMask.find(e=>t.isPrefixOf(e))!==void 0||this.fieldTransforms.find(e=>t.isPrefixOf(e.field))!==void 0}vu(){if(this.path)for(let t=0;t<this.path.length;t++)this.Ou(this.path.get(t))}Ou(t){if(t.length===0)throw this.Bu("Document fields must not be empty");if(go(this.Cu)&&Bu.test(t))throw this.Bu('Document fields cannot begin and end with "__"')}}class $u{constructor(t,e,i){this.databaseId=t,this.ignoreUndefinedProperties=e,this.serializer=i||On(t)}Qu(t,e,i,s=!1){return new jr({Cu:t,methodName:e,qu:i,path:st.emptyPath(),xu:!1,ku:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Gu(r){const t=r._freezeSettings(),e=On(r._databaseId);return new $u(r._databaseId,!!t.ignoreUndefinedProperties,e)}function Ku(r,t,e,i,s,a={}){const u=r.Qu(a.merge||a.mergeFields?2:0,t,e,s);Eo("Data must be an object, but it was:",u,i);const c=yo(i,u);let f,g;if(a.merge)f=new It(u.fieldMask),g=u.fieldTransforms;else if(a.mergeFields){const w=[];for(const A of a.mergeFields){const S=zu(t,A,e);if(!u.contains(S))throw new D(P.INVALID_ARGUMENT,`Field '${S}' is specified in your field mask but missing from your input data.`);Wu(w,S)||w.push(S)}f=new It(w),g=u.fieldTransforms.filter(A=>f.covers(A.field))}else f=null,g=u.fieldTransforms;return new qu(new wt(c),f,g)}function _o(r,t){if(vo(r=Oe(r)))return Eo("Unsupported field value:",t,r),yo(r,t);if(r instanceof fo)return function(i,s){if(!go(s.Cu))throw s.Bu(`${i._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Bu(`${i._methodName}() is not currently supported inside arrays`);const a=i._toFieldTransform(s);a&&s.fieldTransforms.push(a)}(r,t),null;if(r===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),r instanceof Array){if(t.settings.xu&&t.Cu!==4)throw t.Bu("Nested arrays are not supported");return function(i,s){const a=[];let u=0;for(const c of i){let f=_o(c,s.Lu(u));f==null&&(f={nullValue:"NULL_VALUE"}),a.push(f),u++}return{arrayValue:{values:a}}}(r,t)}return function(i,s){if((i=Oe(i))===null)return{nullValue:"NULL_VALUE"};if(typeof i=="number")return fl(s.serializer,i);if(typeof i=="boolean")return{booleanValue:i};if(typeof i=="string")return{stringValue:i};if(i instanceof Date){const a=et.fromDate(i);return{timestampValue:Er(s.serializer,a)}}if(i instanceof et){const a=new et(i.seconds,1e3*Math.floor(i.nanoseconds/1e3));return{timestampValue:Er(s.serializer,a)}}if(i instanceof po)return{geoPointValue:{latitude:i.latitude,longitude:i.longitude}};if(i instanceof Be)return{bytesValue:Rl(s.serializer,i._byteString)};if(i instanceof Ct){const a=s.databaseId,u=i.firestore._databaseId;if(!u.isEqual(a))throw s.Bu(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${a.projectId}/${a.database}`);return{referenceValue:Xs(i.firestore._databaseId||s.databaseId,i._key.path)}}if(i instanceof mo)return function(u,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:u.toArray().map(f=>{if(typeof f!="number")throw c.Bu("VectorValues must only contain numeric values.");return br(c.serializer,f)})}}}}}}(i,s);throw s.Bu(`Unsupported field value: ${Fr(i)}`)}(r,t)}function yo(r,t){const e={};return xs(r)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):qe(r,(i,s)=>{const a=_o(s,t.Mu(i));a!=null&&(e[i]=a)}),{mapValue:{fields:e}}}function vo(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof et||r instanceof po||r instanceof Be||r instanceof Ct||r instanceof fo||r instanceof mo)}function Eo(r,t,e){if(!vo(e)||!function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}(e)){const i=Fr(e);throw i==="an object"?t.Bu(r+" a custom object"):t.Bu(r+" "+i)}}function zu(r,t,e){if((t=Oe(t))instanceof co)return t._internalPath;if(typeof t=="string")return Hu(r,t);throw Cn("Field path arguments must be of type string or ",r,!1,void 0,e)}const Qu=new RegExp("[~\\*/\\[\\]]");function Hu(r,t,e){if(t.search(Qu)>=0)throw Cn(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,e);try{return new co(...t.split("."))._internalPath}catch{throw Cn(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,e)}}function Cn(r,t,e,i,s){const a=i&&!i.isEmpty(),u=s!==void 0;let c=`Function ${t}() called with invalid data`;e&&(c+=" (via `toFirestore()`)"),c+=". ";let f="";return(a||u)&&(f+=" (found",a&&(f+=` in field ${i}`),u&&(f+=` in document ${s}`),f+=")"),new D(P.INVALID_ARGUMENT,c+r+f)}function Wu(r,t){return r.some(e=>e.isEqual(t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xu(r,t,e){let i;return i=r?r.toFirestore(t):t,i}function Yu(r,t){const e=uo(r.firestore,ho),i=Fu(r),s=Xu(r.converter,t);return Ju(e,[Ku(Gu(r.firestore),"addDoc",i._key,s,r.converter!==null,{}).toMutation(i._key,St.exists(!1))]).then(()=>i)}function Ju(r,t){return function(i,s){const a=new zt;return i.asyncQueue.enqueueAndForget(async()=>Ru(await ku(i),s,a)),a.promise}(ju(r),t)}(function(t,e=!0){(function(s){ue=s})(la),ua(new ha("firestore",(i,{instanceIdentifier:s,options:a})=>{const u=i.getProvider("app").getImmediate(),c=new ho(new Pa(i.getProvider("auth-internal")),new Ca(i.getProvider("app-check-internal")),function(g,w){if(!Object.prototype.hasOwnProperty.apply(g.options,["projectId"]))throw new D(P.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new In(g.options.projectId,w)}(u,s),u);return a=Object.assign({useFetchStreams:e},a),c._setSettings(a),c},"PUBLIC").setMultipleInstances(!0)),Bi(Gi,"4.7.3",t),Bi(Gi,"4.7.3","esm2017")})();const Zu=()=>{const r=Array.from({length:30});return V.jsx("div",{className:"absolute inset-0 overflow-hidden",children:r.map((t,e)=>V.jsx(B.div,{className:"absolute w-1 h-1 bg-blue-400 rounded-full opacity-10",initial:{x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight},animate:{x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight},transition:{duration:Math.random()*20+10,repeat:1/0,repeatType:"reverse"}},e))})},th=()=>V.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"}),eh=()=>V.jsxs(V.Fragment,{children:[V.jsx(B.div,{className:"absolute top-1/4 left-10 text-4xl text-blue-400/20",animate:{y:[0,-30,0],rotate:[0,10,-10,0]},transition:{duration:6,repeat:1/0,ease:"easeInOut"},children:V.jsx(pr,{})}),V.jsx(B.div,{className:"absolute top-1/3 right-20 text-4xl text-green-400/20",animate:{y:[0,40,0],scale:[1,1.2,1]},transition:{duration:7,repeat:1/0,ease:"easeInOut",delay:2},children:V.jsx(_s,{})}),V.jsx(B.div,{className:"absolute bottom-1/4 left-1/3 text-4xl text-purple-400/20",animate:{y:[0,-50,0],rotate:[0,180,360]},transition:{duration:8,repeat:1/0,ease:"easeInOut",delay:1},children:V.jsx(Ta,{})})]});function fh(){const[r,t]=hr.useState({name:"",email:"",message:""}),[e,i]=hr.useState(!1),[s,a]=hr.useState(!1),u={"@context":"https://schema.org","@type":"ContactPage",mainEntity:{"@type":"Organization",name:"VaultKeeper",email:"support@vaultkeeper.com",url:"https://vaultkeeper.com",contactPoint:{"@type":"ContactPoint",contactType:"Customer Support",email:"support@vaultkeeper.com",availableLanguage:"English"}}},c=async w=>{w.preventDefault(),i(!0);try{const A=Lu(da);await Yu(Mu(A,"feedback"),{...r,timestamp:new Date().toISOString()}),a(!0),t({name:"",email:"",message:""}),setTimeout(()=>a(!1),5e3)}catch{alert("Failed to send. Please try again.")}i(!1)},f=[{icon:pr,title:"Email",value:"support@vaultkeeper.com",color:"from-blue-500 to-cyan-500",delay:.1},{icon:pa,title:"Response Time",value:"Within 24 hours",color:"from-green-500 to-emerald-500",delay:.2},{icon:ma,title:"Timezone",value:"UTC +5:30",color:"from-purple-500 to-pink-500",delay:.3}],g=["How do I activate Pro version?","What if I forget my password?","Can I get a refund?","How secure is VaultKeeper?","Is my data backed up?","Can I use on multiple devices?"];return V.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-x-hidden",children:[V.jsx(wa,{title:"Contact VaultKeeper - Get Support & Feedback",description:"Contact VaultKeeper support for help with password manager features, technical issues, or feedback. We respond within 24 hours. Email: support@vaultkeeper.com",keywords:"vaultkeeper contact, password manager support, vaultkeeper help, customer support, technical support",canonicalUrl:"https://vaultkeeper.com/contact",structuredData:u}),V.jsx(th,{}),V.jsx(Zu,{}),V.jsx(eh,{}),V.jsx(B.section,{initial:{opacity:0,y:50},animate:{opacity:1,y:0},transition:{duration:.8},className:"relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28",children:V.jsxs("div",{className:"text-center space-y-8",children:[V.jsx(B.h1,{initial:{scale:.5,opacity:0},animate:{scale:1,opacity:1},transition:{delay:.2,type:"spring"},className:"text-6xl md:text-8xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",children:"CONTACT"}),V.jsxs(B.p,{initial:{y:30,opacity:0},animate:{y:0,opacity:1},transition:{delay:.4},className:"text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto font-light",children:["We're here to help you ",V.jsx("span",{className:"text-cyan-400 font-bold",children:"secure your digital life"})]})]})}),V.jsx(B.section,{initial:"hidden",whileInView:"visible",viewport:{once:!0,margin:"-100px"},className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32",children:V.jsxs("div",{className:"grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto",children:[V.jsxs(B.div,{initial:{x:-50,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{duration:.6},className:"space-y-8",children:[V.jsxs(B.div,{initial:{y:30,opacity:0},whileInView:{y:0,opacity:1},viewport:{once:!0},className:"text-center lg:text-left",children:[V.jsx("h2",{className:"text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent",children:"Get in Touch"}),V.jsx("p",{className:"text-xl text-gray-300 leading-relaxed",children:"Have questions? Need support? Our team is ready to assist you with any inquiries about VaultKeeper."})]}),V.jsx("div",{className:"space-y-6",children:f.map((w,A)=>V.jsx(B.div,{initial:{x:-30,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{delay:w.delay},whileHover:{scale:1.02,y:-5},className:"group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 hover:border-cyan-400/50 transition-all duration-500",children:V.jsxs("div",{className:"flex items-center gap-6",children:[V.jsx(B.div,{className:`w-16 h-16 bg-gradient-to-br ${w.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`,whileHover:{rotate:360},children:V.jsx(w.icon,{className:"text-2xl text-white"})}),V.jsxs("div",{children:[V.jsx("h3",{className:"text-xl font-bold text-white mb-2",children:w.title}),V.jsx("p",{className:"text-gray-300 text-lg",children:w.value})]})]})},w.title))}),V.jsxs(B.div,{initial:{y:50,opacity:0},whileInView:{y:0,opacity:1},viewport:{once:!0},transition:{delay:.6},whileHover:{scale:1.02},className:"bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8",children:[V.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[V.jsx("div",{className:"w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center",children:V.jsx(ga,{className:"text-xl text-white"})}),V.jsx("h3",{className:"text-2xl font-bold",children:"Frequently Asked Questions"})]}),V.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:g.map((w,A)=>V.jsxs(B.div,{initial:{x:-20,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{delay:A*.1+.8},className:"flex items-start gap-3 p-3 rounded-xl hover:bg-gray-700/50 transition-colors",children:[V.jsx(_a,{className:"text-yellow-400 text-sm mt-1 flex-shrink-0"}),V.jsx("span",{className:"text-gray-300 text-sm",children:w})]},w))})]})]}),V.jsxs(B.div,{initial:{x:50,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{duration:.6,type:"spring"},className:"relative",children:[V.jsx(B.div,{className:"absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"}),V.jsx("div",{className:"relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-1",children:V.jsxs("div",{className:"relative bg-gray-900 rounded-2xl p-10",children:[V.jsxs("div",{className:"text-center mb-8",children:[V.jsx(B.div,{className:"w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6",whileHover:{scale:1.1,rotate:360},transition:{duration:.5},children:V.jsx(qi,{className:"text-3xl text-white"})}),V.jsx("h2",{className:"text-4xl font-black mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",children:"Send Message"}),V.jsx("p",{className:"text-gray-300 text-lg",children:"We'll get back to you ASAP"})]}),V.jsx(Ui,{children:s&&V.jsx(B.div,{initial:{opacity:0,y:-20,scale:.8},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:-20,scale:.8},className:"mb-6 p-6 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl border border-green-400/50",children:V.jsxs("div",{className:"flex items-center gap-4",children:[V.jsx(B.div,{initial:{scale:0},animate:{scale:1},transition:{delay:.2,type:"spring"},className:"w-12 h-12 bg-white rounded-2xl flex items-center justify-center",children:V.jsx(ya,{className:"text-2xl text-green-600"})}),V.jsxs("div",{className:"text-left",children:[V.jsx("h3",{className:"text-xl font-bold text-white",children:"Message Sent!"}),V.jsx("p",{className:"text-green-100",children:"We'll respond within 24 hours"})]})]})})}),V.jsxs("form",{onSubmit:c,className:"space-y-6",children:[V.jsxs(B.div,{initial:{x:30,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{delay:.1},children:[V.jsx("label",{className:"block text-lg font-semibold mb-3 text-gray-200",children:"Your Name"}),V.jsxs("div",{className:"relative",children:[V.jsx(va,{className:"absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg"}),V.jsx("input",{type:"text",value:r.name,onChange:w=>t({...r,name:w.target.value}),className:"w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all duration-300 text-lg",placeholder:"Enter your full name",required:!0})]})]}),V.jsxs(B.div,{initial:{x:30,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{delay:.2},children:[V.jsx("label",{className:"block text-lg font-semibold mb-3 text-gray-200",children:"Email Address"}),V.jsxs("div",{className:"relative",children:[V.jsx(pr,{className:"absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg"}),V.jsx("input",{type:"email",value:r.email,onChange:w=>t({...r,email:w.target.value}),className:"w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all duration-300 text-lg",placeholder:"your@email.com",required:!0})]})]}),V.jsxs(B.div,{initial:{x:30,opacity:0},whileInView:{x:0,opacity:1},viewport:{once:!0},transition:{delay:.3},children:[V.jsx("label",{className:"block text-lg font-semibold mb-3 text-gray-200",children:"Your Message"}),V.jsxs("div",{className:"relative",children:[V.jsx(_s,{className:"absolute left-4 top-4 text-gray-400 text-lg"}),V.jsx("textarea",{value:r.message,onChange:w=>t({...r,message:w.target.value}),rows:"6",className:"w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all duration-300 text-lg resize-none",placeholder:"Tell us how we can help you...",required:!0})]})]}),V.jsxs(B.button,{type:"submit",disabled:e,whileHover:{scale:e?1:1.05},whileTap:{scale:.95},className:`w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 relative overflow-hidden group ${e?"bg-gray-600 cursor-not-allowed":"bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500"}`,children:[V.jsx(Ui,{children:e?V.jsxs(B.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"flex items-center justify-center gap-3",children:[V.jsx(B.div,{animate:{rotate:360},transition:{duration:1,repeat:1/0,ease:"linear"},children:V.jsx(Ea,{})}),"SENDING MESSAGE..."]}):V.jsxs(B.div,{initial:{opacity:0},animate:{opacity:1},className:"flex items-center justify-center gap-3",children:[V.jsx(qi,{}),"SEND MESSAGE"]})}),V.jsx(B.div,{className:"absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100",transition:{duration:.3}})]})]})]})})]})]})}),V.jsx(Ia,{})]})}export{fh as default};

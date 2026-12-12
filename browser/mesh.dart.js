(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.eI(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.q(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.bZ(b)
return new t(c,this)}:function(){if(t===null)t=A.bZ(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.bZ(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
c3(a,b,c,d){return{i:a,p:b,e:c,x:d}},
c0(a){var t,s,r,q,p,o=a[v.dispatchPropertyName]
if(o==null)if($.c1==null){A.ez()
o=a[v.dispatchPropertyName]}if(o!=null){t=o.p
if(!1===t)return o.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return o.i
if(o.e===s)throw A.a(A.cp("Return interceptor for "+A.f(t(a,o))))}r=a.constructor
if(r==null)q=null
else{p=$.bu
if(p==null)p=$.bu=v.getIsolateTag("_$dart_js")
q=r[p]}if(q!=null)return q
q=A.eE(a)
if(q!=null)return q
if(typeof a=="function")return B.y
t=Object.getPrototypeOf(a)
if(t==null)return B.k
if(t===Object.prototype)return B.k
if(typeof r=="function"){p=$.bu
if(p==null)p=$.bu=v.getIsolateTag("_$dart_js")
Object.defineProperty(r,p,{value:B.d,enumerable:false,writable:true,configurable:true})
return B.d}return B.d},
ch(a,b){if(a<0)throw A.a(A.bO("Length must be a non-negative integer: "+a))
return A.q(new Array(a),b.i("l<0>"))},
Z(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.ai.prototype
return J.aZ.prototype}if(typeof a=="string")return J.ak.prototype
if(a==null)return J.aj.prototype
if(typeof a=="boolean")return J.aY.prototype
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.J.prototype
if(typeof a=="symbol")return J.an.prototype
if(typeof a=="bigint")return J.al.prototype
return a}if(a instanceof A.e)return a
return J.c0(a)},
c_(a){if(typeof a=="string")return J.ak.prototype
if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.J.prototype
if(typeof a=="symbol")return J.an.prototype
if(typeof a=="bigint")return J.al.prototype
return a}if(a instanceof A.e)return a
return J.c0(a)},
bj(a){if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(typeof a!="object"){if(typeof a=="function")return J.J.prototype
if(typeof a=="symbol")return J.an.prototype
if(typeof a=="bigint")return J.al.prototype
return a}if(a instanceof A.e)return a
return J.c0(a)},
aM(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.Z(a).A(a,b)},
bM(a,b){if(typeof b==="number")if(Array.isArray(a)||A.eC(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.bj(a).v(a,b)},
db(a,b){return J.bj(a).j(a,b)},
dc(a,b){return J.bj(a).G(a,b)},
dd(a,b){return J.bj(a).t(a,b)},
P(a){return J.Z(a).gk(a)},
bN(a){return J.bj(a).gp(a)},
aN(a){return J.c_(a).gl(a)},
de(a){return J.Z(a).gu(a)},
af(a){return J.Z(a).h(a)},
aW:function aW(){},
aY:function aY(){},
aj:function aj(){},
am:function am(){},
K:function K(){},
b4:function b4(){},
aA:function aA(){},
J:function J(){},
al:function al(){},
an:function an(){},
l:function l(a){this.$ti=a},
aX:function aX(){},
bl:function bl(a){this.$ti=a},
Q:function Q(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b_:function b_(){},
ai:function ai(){},
aZ:function aZ(){},
ak:function ak(){}},A={bP:function bP(){},
di(a,b,c){if(u.O.b(a))return new A.aC(a,b.i("@<0>").D(c).i("aC<1,2>"))
return new A.R(a,b.i("@<0>").D(c).i("R<1,2>"))},
L(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
bT(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
c2(a){var t,s
for(t=$.r.length,s=0;s<t;++s)if(a===$.r[s])return!0
return!1},
cf(){return new A.ay("No element")},
M:function M(){},
ag:function ag(a,b){this.a=a
this.$ti=b},
R:function R(a,b){this.a=a
this.$ti=b},
aC:function aC(a,b){this.a=a
this.$ti=b},
aB:function aB(){},
D:function D(a,b){this.a=a
this.$ti=b},
b2:function b2(a){this.a=a},
bq:function bq(){},
h:function h(){},
z:function z(){},
S:function S(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ah:function ah(){},
av:function av(a,b){this.a=a
this.$ti=b},
aL:function aL(){},
cZ(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
eC(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.p.b(a)},
f(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.af(a)
return t},
b5(a){var t,s=$.cj
if(s==null)s=$.cj=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
b6(a){var t,s,r,q
if(a instanceof A.e)return A.p(A.ad(a),null)
t=J.Z(a)
if(t===B.x||t===B.z||u.o.b(a)){s=B.e(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.p(A.ad(a),null)},
ck(a){var t,s,r
if(a==null||typeof a=="number"||A.bX(a))return J.af(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.H)return a.h(0)
if(a instanceof A.A)return a.P(!0)
t=$.da()
for(s=0;s<1;++s){r=t[s].a5(a)
if(r!=null)return r}return"Instance of '"+A.b6(a)+"'"},
c(a,b){if(a==null)J.aN(a)
throw A.a(A.bD(a,b))},
bD(a,b){var t,s="index"
if(!A.cN(b))return new A.G(!0,b,s,null)
t=J.aN(a)
if(b<0||b>=t)return A.ce(b,t,a,s)
return A.cl(b,s)},
a(a){return A.m(a,new Error())},
m(a,b){var t
if(a==null)a=new A.az()
b.dartException=a
t=A.eJ
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
eJ(){return J.af(this.dartException)},
c5(a,b){throw A.m(a,b==null?new Error():b)},
c6(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.c5(A.dY(a,b,c),t)},
dY(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.bd("'"+t+"': Cannot "+p+" "+m+l+o)},
c4(a){throw A.a(A.aT(a))},
F(a){var t,s,r,q,p,o
a=A.eH(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.q([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.bs(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
bt(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
co(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
bQ(a,b){var t=b==null,s=t?null:b.method
return new A.b1(a,s,t?null:b.receiver)},
d_(a){if(a==null)return new A.bp(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.a1(a,a.dartException)
return A.er(a)},
a1(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
er(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.Z(s,16)&8191)===10)switch(r){case 438:return A.a1(a,A.bQ(A.f(t)+" (Error "+r+")",null))
case 445:case 5007:A.f(t)
return A.a1(a,new A.at())}}if(a instanceof TypeError){q=$.d0()
p=$.d1()
o=$.d2()
n=$.d3()
m=$.d6()
l=$.d7()
k=$.d5()
$.d4()
j=$.d9()
i=$.d8()
h=q.q(t)
if(h!=null)return A.a1(a,A.bQ(A.a9(t),h))
else{h=p.q(t)
if(h!=null){h.method="call"
return A.a1(a,A.bQ(A.a9(t),h))}else if(o.q(t)!=null||n.q(t)!=null||m.q(t)!=null||l.q(t)!=null||k.q(t)!=null||n.q(t)!=null||j.q(t)!=null||i.q(t)!=null){A.a9(t)
return A.a1(a,new A.at())}}return A.a1(a,new A.bc(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.ax()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.a1(a,new A.G(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.ax()
return a},
cV(a){if(a==null)return J.P(a)
if(typeof a=="object")return A.b5(a)
return J.P(a)},
dn(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.b8().constructor.prototype):Object.create(new A.a2(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.cc(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.dj(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.cc(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
dj(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.a("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.dg)}throw A.a("Error in functionType of tearoff")},
dk(a,b,c,d){var t=A.cb
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
cc(a,b,c,d){if(c)return A.dm(a,b,d)
return A.dk(b.length,d,a,b)},
dl(a,b,c,d){var t=A.cb,s=A.dh
switch(b?-1:a){case 0:throw A.a(new A.b7("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
dm(a,b,c){var t,s
if($.c9==null)$.c9=A.c8("interceptor")
if($.ca==null)$.ca=A.c8("receiver")
t=b.length
s=A.dl(t,c,a,b)
return s},
bZ(a){return A.dn(a)},
dg(a,b){return A.aK(v.typeUniverse,A.ad(a.a),b)},
cb(a){return a.a},
dh(a){return a.b},
c8(a){var t,s,r,q=new A.a2("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.a(A.bO("Field name "+a+" not found."))},
ev(a){return v.getIsolateTag(a)},
eE(a){var t,s,r,q,p,o=A.a9($.cU.$1(a)),n=$.bE[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.bJ[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.cH($.cS.$2(a,o))
if(r!=null){n=$.bE[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.bJ[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.bK(t)
$.bE[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.bJ[o]=t
return t}if(q==="-"){p=A.bK(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.cW(a,t)
if(q==="*")throw A.a(A.cp(o))
if(v.leafTags[o]===true){p=A.bK(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.cW(a,t)},
cW(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.c3(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
bK(a){return J.c3(a,!1,null,!!a.$ib0)},
eG(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.bK(t)
else return J.c3(t,c,null,null)},
ez(){if(!0===$.c1)return
$.c1=!0
A.eA()},
eA(){var t,s,r,q,p,o,n,m
$.bE=Object.create(null)
$.bJ=Object.create(null)
A.ey()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.cX.$1(p)
if(o!=null){n=A.eG(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
ey(){var t,s,r,q,p,o,n=B.l()
n=A.ac(B.m,A.ac(B.n,A.ac(B.f,A.ac(B.f,A.ac(B.o,A.ac(B.p,A.ac(B.q(B.e),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.cU=new A.bG(q)
$.cS=new A.bH(p)
$.cX=new A.bI(o)},
ac(a,b){return a(b)||b},
et(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
eH(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
a6:function a6(a,b){this.a=a
this.b=b},
B:function B(a,b,c){this.a=a
this.b=b
this.c=c},
aF:function aF(a,b,c){this.a=a
this.b=b
this.c=c},
aw:function aw(){},
bs:function bs(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
at:function at(){},
b1:function b1(a,b,c){this.a=a
this.b=b
this.c=c},
bc:function bc(a){this.a=a},
bp:function bp(a){this.a=a},
H:function H(){},
aQ:function aQ(){},
ba:function ba(){},
b8:function b8(){},
a2:function a2(a,b){this.a=a
this.b=b},
b7:function b7(a){this.a=a},
ap:function ap(a,b){this.a=a
this.$ti=b},
ao:function ao(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bG:function bG(a){this.a=a},
bH:function bH(a){this.a=a},
bI:function bI(a){this.a=a},
A:function A(){},
a5:function a5(){},
U:function U(){},
dW(a,b,c){if(a>>>0!==a||a>=c)throw A.a(A.bD(b,a))},
ar:function ar(){},
a4:function a4(){},
aq:function aq(){},
b3:function b3(){},
aD:function aD(){},
aE:function aE(){},
bS(a,b){var t=b.c
return t==null?b.c=A.aI(a,"cd",[b.x]):t},
cm(a){var t=a.w
if(t===6||t===7)return A.cm(a.x)
return t===11||t===12},
dv(a){return a.as},
bF(a){return A.bx(v.typeUniverse,a,!1)},
X(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.X(a0,t,a2,a3)
if(s===t)return a1
return A.cz(a0,s,!0)
case 7:t=a1.x
s=A.X(a0,t,a2,a3)
if(s===t)return a1
return A.cy(a0,s,!0)
case 8:r=a1.y
q=A.ab(a0,r,a2,a3)
if(q===r)return a1
return A.aI(a0,a1.x,q)
case 9:p=a1.x
o=A.X(a0,p,a2,a3)
n=a1.y
m=A.ab(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.bU(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.ab(a0,k,a2,a3)
if(j===k)return a1
return A.cA(a0,l,j)
case 11:i=a1.x
h=A.X(a0,i,a2,a3)
g=a1.y
f=A.en(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.cx(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.ab(a0,e,a2,a3)
p=a1.x
o=A.X(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.bV(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.a(A.aP("Attempted to substitute unexpected RTI kind "+a))}},
ab(a,b,c,d){var t,s,r,q,p=b.length,o=A.by(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.X(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
eo(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.by(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.X(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
en(a,b,c,d){var t,s=b.a,r=A.ab(a,s,c,d),q=b.b,p=A.ab(a,q,c,d),o=b.c,n=A.eo(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bf()
t.a=r
t.b=p
t.c=n
return t},
q(a,b){a[v.arrayRti]=b
return a},
cT(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.ex(t)
return a.$S()}return null},
eB(a,b){var t
if(A.cm(b))if(a instanceof A.H){t=A.cT(a)
if(t!=null)return t}return A.ad(a)},
ad(a){if(a instanceof A.e)return A.aa(a)
if(Array.isArray(a))return A.W(a)
return A.bW(J.Z(a))},
W(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
aa(a){var t=a.$ti
return t!=null?t:A.bW(a)},
bW(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.e4(a,t)},
e4(a,b){var t=a instanceof A.H?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.dL(v.typeUniverse,t.name)
b.$ccache=s
return s},
ex(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.bx(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
ew(a){return A.Y(A.aa(a))},
bY(a){var t
if(a instanceof A.A)return A.eu(a.$r,a.K())
t=a instanceof A.H?A.cT(a):null
if(t!=null)return t
if(u.R.b(a))return J.de(a).a
if(Array.isArray(a))return A.W(a)
return A.ad(a)},
Y(a){var t=a.r
return t==null?a.r=new A.bw(a):t},
eu(a,b){var t,s,r=b,q=r.length
if(q===0)return u.F
if(0>=q)return A.c(r,0)
t=A.aK(v.typeUniverse,A.bY(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.c(r,s)
t=A.cB(v.typeUniverse,t,A.bY(r[s]))}return A.aK(v.typeUniverse,t,a)},
cY(a){return A.Y(A.bx(v.typeUniverse,a,!1))},
e3(a){var t=this
t.b=A.em(t)
return t.b(a)},
em(a){var t,s,r,q,p
if(a===u.K)return A.eb
if(A.a_(a))return A.ef
t=a.w
if(t===6)return A.e1
if(t===1)return A.cP
if(t===7)return A.e6
s=A.el(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.a_)){a.f="$i"+r
if(r==="o")return A.e9
if(a===u.m)return A.e8
return A.ee}}else if(t===10){q=A.et(a.x,a.y)
p=q==null?A.cP:q
return p==null?A.cG(p):p}return A.e_},
el(a){if(a.w===8){if(a===u.S)return A.cN
if(a===u.i||a===u.H)return A.ea
if(a===u.N)return A.ed
if(a===u.y)return A.bX}return null},
e2(a){var t=this,s=A.dZ
if(A.a_(t))s=A.dU
else if(t===u.K)s=A.cG
else if(A.ae(t)){s=A.e0
if(t===u.t)s=A.dQ
else if(t===u.v)s=A.cH
else if(t===u.u)s=A.dO
else if(t===u.n)s=A.cF
else if(t===u.I)s=A.dP
else if(t===u.z)s=A.dS}else if(t===u.S)s=A.a8
else if(t===u.N)s=A.a9
else if(t===u.y)s=A.dN
else if(t===u.H)s=A.dT
else if(t===u.i)s=A.cE
else if(t===u.m)s=A.dR
t.a=s
return t.a(a)},
e_(a){var t=this
if(a==null)return A.ae(t)
return A.eD(v.typeUniverse,A.eB(a,t),t)},
e1(a){if(a==null)return!0
return this.x.b(a)},
ee(a){var t,s=this
if(a==null)return A.ae(s)
t=s.f
if(a instanceof A.e)return!!a[t]
return!!J.Z(a)[t]},
e9(a){var t,s=this
if(a==null)return A.ae(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.e)return!!a[t]
return!!J.Z(a)[t]},
e8(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.e)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
cO(a){if(typeof a=="object"){if(a instanceof A.e)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
dZ(a){var t=this
if(a==null){if(A.ae(t))return a}else if(t.b(a))return a
throw A.m(A.cJ(a,t),new Error())},
e0(a){var t=this
if(a==null||t.b(a))return a
throw A.m(A.cJ(a,t),new Error())},
cJ(a,b){return new A.aG("TypeError: "+A.cq(a,A.p(b,null)))},
cq(a,b){return A.bk(a)+": type '"+A.p(A.bY(a),null)+"' is not a subtype of type '"+b+"'"},
v(a,b){return new A.aG("TypeError: "+A.cq(a,b))},
e6(a){var t=this
return t.x.b(a)||A.bS(v.typeUniverse,t).b(a)},
eb(a){return a!=null},
cG(a){if(a!=null)return a
throw A.m(A.v(a,"Object"),new Error())},
ef(a){return!0},
dU(a){return a},
cP(a){return!1},
bX(a){return!0===a||!1===a},
dN(a){if(!0===a)return!0
if(!1===a)return!1
throw A.m(A.v(a,"bool"),new Error())},
dO(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.m(A.v(a,"bool?"),new Error())},
cE(a){if(typeof a=="number")return a
throw A.m(A.v(a,"double"),new Error())},
dP(a){if(typeof a=="number")return a
if(a==null)return a
throw A.m(A.v(a,"double?"),new Error())},
cN(a){return typeof a=="number"&&Math.floor(a)===a},
a8(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.m(A.v(a,"int"),new Error())},
dQ(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.m(A.v(a,"int?"),new Error())},
ea(a){return typeof a=="number"},
dT(a){if(typeof a=="number")return a
throw A.m(A.v(a,"num"),new Error())},
cF(a){if(typeof a=="number")return a
if(a==null)return a
throw A.m(A.v(a,"num?"),new Error())},
ed(a){return typeof a=="string"},
a9(a){if(typeof a=="string")return a
throw A.m(A.v(a,"String"),new Error())},
cH(a){if(typeof a=="string")return a
if(a==null)return a
throw A.m(A.v(a,"String?"),new Error())},
dR(a){if(A.cO(a))return a
throw A.m(A.v(a,"JSObject"),new Error())},
dS(a){if(a==null)return a
if(A.cO(a))return a
throw A.m(A.v(a,"JSObject?"),new Error())},
cQ(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.p(a[r],b)
return t},
ei(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.cQ(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.p(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
cK(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.q([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.j(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.c(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.p(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.p(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.p(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.p(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.p(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
p(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.p(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.p(a.x,b)+">"
if(m===8){q=A.eq(a.x)
p=a.y
return p.length>0?q+("<"+A.cQ(p,b)+">"):q}if(m===10)return A.ei(a,b)
if(m===11)return A.cK(a,b,null)
if(m===12)return A.cK(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.c(b,o)
return b[o]}return"?"},
eq(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
dM(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
dL(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.bx(a,b,!1)
else if(typeof n=="number"){t=n
s=A.aJ(a,5,"#")
r=A.by(t)
for(q=0;q<t;++q)r[q]=s
p=A.aI(a,b,r)
o[b]=p
return p}else return n},
dK(a,b){return A.cC(a.tR,b)},
dJ(a,b){return A.cC(a.eT,b)},
bx(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.cu(A.cs(a,null,b,!1))
s.set(b,t)
return t},
aK(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.cu(A.cs(a,b,c,!0))
r.set(c,s)
return s},
cB(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.bU(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
N(a,b){b.a=A.e2
b.b=A.e3
return b},
aJ(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.x(null,null)
t.w=b
t.as=c
s=A.N(a,t)
a.eC.set(c,s)
return s},
cz(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.dH(a,b,s,c)
a.eC.set(s,t)
return t},
dH(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.a_(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.ae(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.x(null,null)
r.w=6
r.x=b
r.as=c
return A.N(a,r)},
cy(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.dF(a,b,s,c)
a.eC.set(s,t)
return t},
dF(a,b,c,d){var t,s
if(d){t=b.w
if(A.a_(b)||b===u.K)return b
else if(t===1)return A.aI(a,"cd",[b])
else if(b===u.P||b===u.T)return u.V}s=new A.x(null,null)
s.w=7
s.x=b
s.as=c
return A.N(a,s)},
dI(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.x(null,null)
t.w=13
t.x=b
t.as=r
s=A.N(a,t)
a.eC.set(r,s)
return s},
aH(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
dE(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
aI(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.aH(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.x(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.N(a,s)
a.eC.set(q,r)
return r},
bU(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.aH(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.x(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.N(a,p)
a.eC.set(r,o)
return o},
cA(a,b,c){var t,s,r="+"+(b+"("+A.aH(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.x(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.N(a,t)
a.eC.set(r,s)
return s},
cx(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.aH(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.aH(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.dE(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.x(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.N(a,q)
a.eC.set(s,p)
return p},
bV(a,b,c,d){var t,s=b.as+("<"+A.aH(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.dG(a,b,c,s,d)
a.eC.set(s,t)
return t},
dG(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.by(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.X(a,b,s,0)
n=A.ab(a,c,s,0)
return A.bV(a,o,n,c!==n)}}m=new A.x(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.N(a,m)},
cs(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
cu(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.dz(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.ct(a,s,m,l,!1)
else if(r===46)s=A.ct(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.T(a.u,a.e,l.pop()))
break
case 94:l.push(A.dI(a.u,l.pop()))
break
case 35:l.push(A.aJ(a.u,5,"#"))
break
case 64:l.push(A.aJ(a.u,2,"@"))
break
case 126:l.push(A.aJ(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.dB(a,l)
break
case 38:A.dA(a,l)
break
case 63:q=a.u
l.push(A.cz(q,A.T(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.cy(q,A.T(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.dy(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.cv(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.dD(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.T(a.u,a.e,n)},
dz(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
ct(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.dM(t,p.x)[q]
if(o==null)A.c5('No "'+q+'" in "'+A.dv(p)+'"')
d.push(A.aK(t,p,o))}else d.push(q)
return n},
dB(a,b){var t,s=a.u,r=A.cr(a,b),q=b.pop()
if(typeof q=="string")b.push(A.aI(s,q,r))
else{t=A.T(s,a.e,q)
switch(t.w){case 11:b.push(A.bV(s,t,r,a.n))
break
default:b.push(A.bU(s,t,r))
break}}},
dy(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.cr(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.T(q,a.e,p)
r=new A.bf()
r.a=t
r.b=o
r.c=n
b.push(A.cx(q,s,r))
return
case-4:b.push(A.cA(q,b.pop(),t))
return
default:throw A.a(A.aP("Unexpected state under `()`: "+A.f(p)))}},
dA(a,b){var t=b.pop()
if(0===t){b.push(A.aJ(a.u,1,"0&"))
return}if(1===t){b.push(A.aJ(a.u,4,"1&"))
return}throw A.a(A.aP("Unexpected extended operation "+A.f(t)))},
cr(a,b){var t=b.splice(a.p)
A.cv(a.u,a.e,t)
a.p=b.pop()
return t},
T(a,b,c){if(typeof c=="string")return A.aI(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.dC(a,b,c)}else return c},
cv(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.T(a,b,c[t])},
dD(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.T(a,b,c[t])},
dC(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.a(A.aP("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.a(A.aP("Bad index "+c+" for "+b.h(0)))},
eD(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.k(a,b,null,c,null)
s.set(c,t)}return t},
k(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.a_(d))return!0
t=b.w
if(t===4)return!0
if(A.a_(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.k(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.k(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.k(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.k(a,b.x,c,d,e))return!1
return A.k(a,A.bS(a,b),c,d,e)}if(t===6)return A.k(a,q,c,d,e)&&A.k(a,b.x,c,d,e)
if(r===7){if(A.k(a,b,c,d.x,e))return!0
return A.k(a,b,c,A.bS(a,d),e)}if(r===6)return A.k(a,b,c,q,e)||A.k(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.J)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.k(a,k,c,j,e)||!A.k(a,j,e,k,c))return!1}return A.cM(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.cM(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.e7(a,b,c,d,e)}if(p&&r===10)return A.ec(a,b,c,d,e)
return!1},
cM(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.k(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.k(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.k(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.k(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.k(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
e7(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.aK(a,b,s[p])
return A.cD(a,q,null,c,d.y,e)}return A.cD(a,b.y,null,c,d.y,e)},
cD(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.k(a,b[t],d,e[t],f))return!1
return!0},
ec(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.k(a,s[t],c,r[t],e))return!1
return!0},
ae(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.a_(a))if(t!==6)s=t===7&&A.ae(a.x)
return s},
a_(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
cC(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
by(a){return a>0?new Array(a):v.typeUniverse.sEA},
x:function x(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bf:function bf(){this.c=this.b=this.a=null},
bw:function bw(a){this.a=a},
be:function be(){},
aG:function aG(a){this.a=a},
cw(a,b,c){return 0},
V:function V(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
a7:function a7(a,b){this.a=a
this.$ti=b},
dt(a){var t,s
if(A.c2(a))return"{...}"
t=new A.b9("")
try{s={}
B.a.j($.r,a)
t.a+="{"
s.a=!0
a.L(0,new A.bo(s,t))
t.a+="}"}finally{if(0>=$.r.length)return A.c($.r,-1)
$.r.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
u:function u(){},
E:function E(){},
bo:function bo(a,b){this.a=a
this.b=b},
eh(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.d_(s)
r=String(t)
throw A.a(new A.w(r))}r=A.bz(q)
return r},
bz(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.bg(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.bz(a[t])
return a},
bg:function bg(a,b){this.a=a
this.b=b
this.c=null},
bh:function bh(a){this.a=a},
aR:function aR(){},
aU:function aU(){},
bm:function bm(){},
bn:function bn(a){this.a=a},
ds(a,b,c){var t,s,r=A.q([],c.i("l<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.c4)(a),++s)B.a.j(r,c.a(a[s]))
r.$flags=1
return r},
dr(a,b){var t,s=A.q([],b.i("l<0>"))
for(t=a.gp(a);t.m();)B.a.j(s,t.gn())
return s},
bR(a,b){var t=A.ds(a,!1,b)
t.$flags=3
return t},
cn(a,b,c){var t=J.bN(b)
if(!t.m())return a
if(c.length===0){do a+=A.f(t.gn())
while(t.m())}else{a+=A.f(t.gn())
while(t.m())a=a+c+A.f(t.gn())}return a},
bk(a){if(typeof a=="number"||A.bX(a)||a==null)return J.af(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ck(a)},
aP(a){return new A.aO(a)},
bO(a){return new A.G(!1,null,null,a)},
df(a,b,c){return new A.G(!0,a,b,c)},
cl(a,b){return new A.au(null,null,!0,a,b,"Value not in range")},
du(a,b,c,d,e){return new A.au(b,c,!0,a,d,"Invalid value")},
ce(a,b,c,d){return new A.aV(b,!0,a,d,"Index out of range")},
cp(a){return new A.bb(a)},
dx(a){return new A.ay(a)},
aT(a){return new A.aS(a)},
dq(a,b,c){var t,s
if(A.c2(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.q([],u.s)
B.a.j($.r,a)
try{A.eg(a,t)}finally{if(0>=$.r.length)return A.c($.r,-1)
$.r.pop()}s=A.cn(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
cg(a,b,c){var t,s
if(A.c2(a))return b+"..."+c
t=new A.b9(b)
B.a.j($.r,a)
try{s=t
s.a=A.cn(s.a,a,", ")}finally{if(0>=$.r.length)return A.c($.r,-1)
$.r.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
eg(a,b){var t,s,r,q,p,o,n,m=a.gp(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.m())return
t=A.f(m.gn())
B.a.j(b,t)
l+=t.length+2;++k}if(!m.m()){if(k<=5)return
if(0>=b.length)return A.c(b,-1)
s=b.pop()
if(0>=b.length)return A.c(b,-1)
r=b.pop()}else{q=m.gn();++k
if(!m.m()){if(k<=4){B.a.j(b,A.f(q))
return}s=A.f(q)
if(0>=b.length)return A.c(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gn();++k
for(;m.m();q=p,p=o){o=m.gn();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2;--k}B.a.j(b,"...")
return}}r=A.f(q)
s=A.f(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.j(b,n)
B.a.j(b,r)
B.a.j(b,s)},
ci(a,b,c,d){var t
if(B.c===c){t=B.b.gk(a)
b=J.P(b)
return A.bT(A.L(A.L($.bL(),t),b))}if(B.c===d){t=B.b.gk(a)
b=J.P(b)
c=J.P(c)
return A.bT(A.L(A.L(A.L($.bL(),t),b),c))}t=B.b.gk(a)
b=J.P(b)
c=J.P(c)
d=J.P(d)
d=A.bT(A.L(A.L(A.L(A.L($.bL(),t),b),c),d))
return d},
i:function i(){},
aO:function aO(a){this.a=a},
az:function az(){},
G:function G(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
au:function au(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
aV:function aV(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bd:function bd(a){this.a=a},
bb:function bb(a){this.a=a},
ay:function ay(a){this.a=a},
aS:function aS(a){this.a=a},
ax:function ax(){},
w:function w(a){this.a=a},
d:function d(){},
as:function as(){},
e:function e(){},
b9:function b9(a){this.a=a},
dX(a){var t,s,r,q,p,o,n,m,l
A.a9(a)
try{t=J.dc(u.j.a(B.r.a0(a,null)),u.H)
s=A.q([],u.L)
r=0
for(;;){o=r
if(typeof o!=="number")return o.N()
if(!(o+1<J.aN(t.gB())))break
o=t
n=A.a8(r)
n=o.$ti.y[1].a(J.bM(o.a,n))
o=t
m=r
if(typeof m!=="number")return m.N()
J.db(s,new A.a6(n,1-o.$ti.y[1].a(J.bM(o.a,m+1))))
o=r
if(typeof o!=="number")return o.N()
r=o+2}q=A.dw(s)
s={vertices:q.a4(),toObj:A.cL(new A.bA(q))}
return s}catch(l){s=A.d_(l)
if(s instanceof A.w){p=s
return{error:p.a}}else throw l}},
eF(){v.G.flutterAngleFix={createMesh:A.cL(A.es()),maxPoints:512,vertexShader:"#version 300 es\nlayout(location = 0) in vec3 aPosition;\nlayout(location = 1) in vec3 aNormal;\nuniform mat4 uMvp;\nuniform float uDepth;\nout vec3 vNormal;\n\nvoid main() {\n  vNormal = aNormal;\n  gl_Position = uMvp * vec4(aPosition.xy, aPosition.z * uDepth, 1.0);\n}\n",fragmentShader:"#version 300 es\nprecision highp float;\nin vec3 vNormal;\nout vec4 color;\n\nvoid main() {\n  vec3 normal = normalize(vNormal);\n  float key = max(dot(normal, normalize(vec3(0.55, 0.85, 1.0))), 0.0);\n  float fill = max(dot(normal, normalize(vec3(-0.8, -0.3, -0.5))), 0.0);\n  color = vec4(vec3(0.27, 0.93, 0.68) * (0.32 + key * 0.66 + fill * 0.22), 1.0);\n}\n"}},
bA:function bA(a){this.a=a},
dw(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a2.length
if(a1<3)throw A.a(B.t)
if(a1>512)throw A.a(B.u)
for(t=1/0,s=-1/0,r=1/0,q=-1/0,p=0;p<a1;++p){o=a2[p]
n=o.a
if(!isFinite(n)||!isFinite(o.b))throw A.a(B.v)
t=Math.min(t,n)
s=Math.max(s,n)
n=o.b
r=Math.min(r,n)
q=Math.max(q,n)}a1=s-t
n=q-r
m=Math.max(a1,n)
if(!isFinite(m)||m<1e-8)throw A.a(B.w)
l=t+a1/2
k=r+n/2
j=A.q([],u.L)
for(a1=a2.length,p=0;p<a2.length;a2.length===a1||(0,A.c4)(a2),++p){o=a2[p]
i=new A.a6((o.a-l)/m*2.4,(o.b-k)/m*2.4)
if(j.length===0||A.cI(B.a.gR(j),i)>1e-8)B.a.j(j,i)}if(j.length>1&&A.cI(B.a.ga2(j),B.a.gR(j))<=1e-8){if(0>=j.length)return A.c(j,-1)
j.pop()}A.ej(j)
if(j.length<3)throw A.a(B.i)
A.ek(j)
for(a1=j.length,h=0,g=0;g<a1;){f=j[g];++g
e=j[g%a1]
h+=f.a*e.b-f.b*e.a}if(Math.abs(h)<1e-8)throw A.a(B.i)
if(h<0){a1=u.f
j=A.dr(new A.av(j,a1),a1.i("z.E"))}d=j.length
c=A.q([],u.Q)
for(a1=A.cR(j),n=a1.$ti,a1=new A.V(a1.a(),n.i("V<1>")),n=n.c;a1.m();){b=a1.b
if(b==null)b=n.a(b)
f=b.a
e=b.b
a=b.c
B.a.j(c,new A.B(a,e,f))
B.a.j(c,new A.B(f+d,e+d,a+d))}for(f=0;f<d;f=a0){a0=f+1
e=a0%d
a1=e+d
B.a.j(c,new A.B(f,e,a1))
B.a.j(c,new A.B(f,a1,f+d))}return new A.br(A.bR(j,u.d),A.bR(c,u.q))},
C(a,b,c){var t=a.a,s=a.b
return(b.a-t)*(c.b-s)-(b.b-s)*(c.a-t)},
cI(a,b){var t=a.a-b.a,s=a.b-b.b
return t*t+s*s},
bi(a,b,c){var t=c.a,s=a.a,r=b.a,q=!1
if(t>=Math.min(s,r)-1e-8)if(t<=Math.max(s,r)+1e-8){t=c.b
s=a.b
r=b.b
t=t>=Math.min(s,r)-1e-8&&t<=Math.max(s,r)+1e-8}else t=q
else t=q
return t},
ej(a){var t,s,r,q,p,o,n=0,m=0
for(;;){t=a.length
if(!(t>=3&&m<t))break
s=n-1
r=a[B.b.C(s+t,t)]
if(!(n>=0&&n<t))return A.c(a,n)
q=a[n]
p=B.b.C(n+1,t)
o=a[p]
if(Math.abs(A.C(r,q,o))<=1e-8&&A.bi(r,o,q)){B.a.S(a,n)
t=a.length
n=B.b.C(s+t,t)
m=0}else{++m
n=p}}},
ek(a){var t,s,r,q,p,o,n,m=a.length
for(t=m-1,s=0;s<m;s=q){r=a[s]
q=s+1
p=a[q%m]
o=s+2
if(Math.abs(A.C(r,p,a[o%m]))<=1e-8)throw A.a(B.j)
for(n=s===0;o<m;++o){if(n&&o===t)continue
if(A.e5(r,p,a[o],a[(o+1)%m]))throw A.a(B.j)}}},
e5(a,b,c,d){var t=A.C(a,b,c),s=A.C(a,b,d),r=A.C(c,d,a),q=A.C(c,d,b),p=new A.bB(),o=!0
if(!(p.$2(t,s)&&p.$2(r,q)))if(!(Math.abs(t)<=1e-8&&A.bi(a,b,c)))if(!(Math.abs(s)<=1e-8&&A.bi(a,b,d)))if(!(Math.abs(r)<=1e-8&&A.bi(c,d,a)))p=Math.abs(q)<=1e-8&&A.bi(c,d,b)
else p=o
else p=o
else p=o
else p=o
return p},
cR(a){return new A.a7(A.ep(a),u.W)},
ep(a){return function(){var t=a
var s=0,r=2,q=[],p,o,n,m,l,k,j,i,h,g,f,e,d,c
return function $async$cR(b,a0,a1){if(a0===1){q.push(a1)
s=r}for(;;)switch(s){case 0:d=t.length
c=J.ch(d,u.S)
for(p=0;p<d;++p)c[p]=p
case 3:if(!(o=c.length,o>3)){s=4
break}p=0
case 5:if(!(p<o)){n=-1
s=6
break}m=B.b.C(p-1+o,o)
l=c.length
if(!(m<l)){A.c(c,m)
s=1
break}k=c[m]
if(!(p<l)){A.c(c,p)
s=1
break}j=c[p]
i=p+1
m=i%o
if(!(m<l)){A.c(c,m)
s=1
break}h=c[m]
m=t.length
if(!(k<m)){A.c(t,k)
s=1
break}g=t[k]
if(!(j<m)){A.c(t,j)
s=1
break}f=t[j]
if(!(h<m)){A.c(t,h)
s=1
break}e=t[h]
if(A.C(g,f,e)<=1e-8){s=7
break}if(B.a.a_(c,new A.bC(k,j,h,t,g,f,e))){s=7
break}s=8
return b.b=new A.B(k,j,h),1
case 8:n=p
s=6
break
case 7:p=i
s=5
break
case 6:if(n<0)throw A.a(B.h)
B.a.S(c,n)
s=3
break
case 4:k=c[0]
j=c[1]
h=c[2]
o=t.length
if(!(k<o)){A.c(t,k)
s=1
break}m=t[k]
if(!(j<o)){A.c(t,j)
s=1
break}l=t[j]
if(!(h<o)){A.c(t,h)
s=1
break}if(A.C(m,l,t[h])<=1e-8)throw A.a(B.h)
s=9
return b.b=new A.B(k,j,h),1
case 9:case 1:return 0
case 2:return b.c=q.at(-1),3}}}},
br:function br(a,b){this.a=a
this.b=b},
bB:function bB(){},
bC:function bC(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
eI(a){throw A.m(new A.b2("Field '"+a+"' has been assigned during initialization."),new Error())},
cL(a){var t
if(typeof a=="function")throw A.a(A.bO("Attempting to rewrap a JS function."))
t=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.dV,a)
t[$.c7()]=a
return t},
dV(a,b,c){u.Z.a(a)
if(A.a8(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.bP.prototype={}
J.aW.prototype={
A(a,b){return a===b},
gk(a){return A.b5(a)},
h(a){return"Instance of '"+A.b6(a)+"'"},
gu(a){return A.Y(A.bW(this))}}
J.aY.prototype={
h(a){return String(a)},
gk(a){return a?519018:218159},
gu(a){return A.Y(u.y)},
$iy:1,
$iO:1}
J.aj.prototype={
A(a,b){return null==b},
h(a){return"null"},
gk(a){return 0},
$iy:1}
J.am.prototype={$it:1}
J.K.prototype={
gk(a){return 0},
h(a){return String(a)}}
J.b4.prototype={}
J.aA.prototype={}
J.J.prototype={
h(a){var t=a[$.c7()]
if(t==null)return this.T(a)
return"JavaScript function for "+J.af(t)},
$ia3:1}
J.al.prototype={
gk(a){return 0},
h(a){return String(a)}}
J.an.prototype={
gk(a){return 0},
h(a){return String(a)}}
J.l.prototype={
G(a,b){return new A.D(a,A.W(a).i("@<1>").D(b).i("D<1,2>"))},
j(a,b){A.W(a).c.a(b)
a.$flags&1&&A.c6(a,29)
a.push(b)},
S(a,b){a.$flags&1&&A.c6(a,"removeAt",1)
if(b<0||b>=a.length)throw A.a(A.cl(b,null))
return a.splice(b,1)[0]},
t(a,b){if(!(b>=0&&b<a.length))return A.c(a,b)
return a[b]},
ga2(a){if(a.length>0)return a[0]
throw A.a(A.cf())},
gR(a){var t=a.length
if(t>0)return a[t-1]
throw A.a(A.cf())},
a_(a,b){var t,s
A.W(a).i("O(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.a(A.aT(a))}return!1},
h(a){return A.cg(a,"[","]")},
gp(a){return new J.Q(a,a.length,A.W(a).i("Q<1>"))},
gk(a){return A.b5(a)},
gl(a){return a.length},
v(a,b){if(!(b>=0&&b<a.length))throw A.a(A.bD(a,b))
return a[b]},
O(a,b,c){A.W(a).c.a(c)
a.$flags&2&&A.c6(a)
if(!(b>=0&&b<a.length))throw A.a(A.bD(a,b))
a[b]=c},
$ih:1,
$id:1,
$io:1}
J.aX.prototype={
a5(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.b6(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.bl.prototype={}
J.Q.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.c4(r)
throw A.a(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iI:1}
J.b_.prototype={
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gk(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
C(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
Z(a,b){var t
if(a>0)t=this.Y(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
Y(a,b){return b>31?0:a>>>b},
gu(a){return A.Y(u.H)},
$ib:1,
$ia0:1}
J.ai.prototype={
gu(a){return A.Y(u.S)},
$iy:1,
$in:1}
J.aZ.prototype={
gu(a){return A.Y(u.i)},
$iy:1}
J.ak.prototype={
h(a){return a},
gk(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gu(a){return A.Y(u.N)},
gl(a){return a.length},
$iy:1,
$ij:1}
A.M.prototype={
gp(a){return new A.ag(J.bN(this.gB()),A.aa(this).i("ag<1,2>"))},
gl(a){return J.aN(this.gB())},
t(a,b){return A.aa(this).y[1].a(J.dd(this.gB(),b))},
h(a){return J.af(this.gB())}}
A.ag.prototype={
m(){return this.a.m()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iI:1}
A.R.prototype={
gB(){return this.a}}
A.aC.prototype={$ih:1}
A.aB.prototype={
v(a,b){return this.$ti.y[1].a(J.bM(this.a,b))},
$ih:1,
$io:1}
A.D.prototype={
G(a,b){return new A.D(this.a,this.$ti.i("@<1>").D(b).i("D<1,2>"))},
gB(){return this.a}}
A.b2.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.bq.prototype={}
A.h.prototype={}
A.z.prototype={
gp(a){var t=this
return new A.S(t,t.gl(t),A.aa(t).i("S<z.E>"))}}
A.S.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t,s=this,r=s.a,q=J.c_(r),p=q.gl(r)
if(s.b!==p)throw A.a(A.aT(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.t(r,t);++s.c
return!0},
$iI:1}
A.ah.prototype={}
A.av.prototype={
gl(a){return J.aN(this.a)},
t(a,b){var t=this.a,s=J.c_(t)
return s.t(t,s.gl(t)-1-b)}}
A.aL.prototype={}
A.a6.prototype={$r:"+x,y(1,2)",$s:1}
A.B.prototype={$r:"+(1,2,3)",$s:2}
A.aF.prototype={$r:"+x,y,z(1,2,3)",$s:3}
A.aw.prototype={}
A.bs.prototype={
q(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.at.prototype={
h(a){return"Null check operator used on a null value"}}
A.b1.prototype={
h(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.bc.prototype={
h(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.bp.prototype={
h(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.H.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.cZ(s==null?"unknown":s)+"'"},
$ia3:1,
ga6(){return this},
$C:"$1",
$R:1,
$D:null}
A.aQ.prototype={$C:"$2",$R:2}
A.ba.prototype={}
A.b8.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.cZ(t)+"'"}}
A.a2.prototype={
A(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.a2))return!1
return this.$_target===b.$_target&&this.a===b.a},
gk(a){return(A.cV(this.a)^A.b5(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.b6(this.a)+"'")}}
A.b7.prototype={
h(a){return"RuntimeError: "+this.a}}
A.ap.prototype={
gl(a){return this.a.a},
gp(a){var t=this.a
return new A.ao(t,t.r,t.e,this.$ti.i("ao<1>"))}}
A.ao.prototype={
gn(){return this.d},
m(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.a(A.aT(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iI:1}
A.bG.prototype={
$1(a){return this.a(a)},
$S:0}
A.bH.prototype={
$2(a,b){return this.a(a,b)},
$S:1}
A.bI.prototype={
$1(a){return this.a(A.a9(a))},
$S:2}
A.A.prototype={
h(a){return this.P(!1)},
P(a){var t,s,r,q,p,o=this.V(),n=this.K(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.c(n,r)
p=n[r]
m=a?m+A.ck(p):m+A.f(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
V(){var t,s=this.$s
while($.bv.length<=s)B.a.j($.bv,null)
t=$.bv[s]
if(t==null){t=this.U()
B.a.O($.bv,s,t)}return t},
U(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.ch(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.O(k,r,s[t])}}return A.bR(k,l)}}
A.a5.prototype={
K(){return[this.a,this.b]},
A(a,b){if(b==null)return!1
return b instanceof A.a5&&this.$s===b.$s&&J.aM(this.a,b.a)&&J.aM(this.b,b.b)},
gk(a){return A.ci(this.$s,this.a,this.b,B.c)}}
A.U.prototype={
K(){return[this.a,this.b,this.c]},
A(a,b){var t=this
if(b==null)return!1
return b instanceof A.U&&t.$s===b.$s&&J.aM(t.a,b.a)&&J.aM(t.b,b.b)&&J.aM(t.c,b.c)},
gk(a){var t=this
return A.ci(t.$s,t.a,t.b,t.c)}}
A.ar.prototype={}
A.a4.prototype={
gl(a){return a.length},
$ib0:1}
A.aq.prototype={
v(a,b){A.dW(b,a,a.length)
return a[b]},
$ih:1,
$id:1,
$io:1}
A.b3.prototype={
gu(a){return B.B},
$iy:1}
A.aD.prototype={}
A.aE.prototype={}
A.x.prototype={
i(a){return A.aK(v.typeUniverse,this,a)},
D(a){return A.cB(v.typeUniverse,this,a)}}
A.bf.prototype={}
A.bw.prototype={
h(a){return A.p(this.a,null)}}
A.be.prototype={
h(a){return this.a}}
A.aG.prototype={}
A.V.prototype={
gn(){var t=this.b
return t==null?this.$ti.c.a(t):t},
X(a,b){var t,s,r
a=A.a8(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
m(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.m()){p.b=t.gn()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.X(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.cw
return!1}if(0>=q.length)return A.c(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.cw
throw o
return!1}if(0>=q.length)return A.c(q,-1)
p.a=q.pop()
n=1
continue}throw A.a(A.dx("sync*"))}return!1},
a7(a){var t,s,r=this
if(a instanceof A.a7){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.j(s,r.a)
r.a=t
return 2}else{r.d=J.bN(a)
return 2}},
$iI:1}
A.a7.prototype={
gp(a){return new A.V(this.a(),this.$ti.i("V<1>"))}}
A.u.prototype={
gp(a){return new A.S(a,this.gl(a),A.ad(a).i("S<u.E>"))},
t(a,b){return this.v(a,b)},
G(a,b){return new A.D(a,A.ad(a).i("@<u.E>").D(b).i("D<1,2>"))},
h(a){return A.cg(a,"[","]")}}
A.E.prototype={
L(a,b){var t,s,r,q=A.aa(this)
q.i("~(E.K,E.V)").a(b)
for(t=this.gH(),t=t.gp(t),q=q.i("E.V");t.m();){s=t.gn()
r=this.v(0,s)
b.$2(s,r==null?q.a(r):r)}},
gl(a){var t=this.gH()
return t.gl(t)},
h(a){return A.dt(this)}}
A.bo.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.f(a)
s.a=(s.a+=t)+": "
t=A.f(b)
s.a+=t},
$S:3}
A.bg.prototype={
v(a,b){var t,s=this.b
if(s==null)return this.c.v(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.W(b):t}},
gl(a){return this.b==null?this.c.a:this.E().length},
gH(){if(this.b==null){var t=this.c
return new A.ap(t,t.$ti.i("ap<1>"))}return new A.bh(this)},
L(a,b){var t,s,r,q,p=this
u.w.a(b)
if(p.b==null)return p.c.L(0,b)
t=p.E()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.bz(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.a(A.aT(p))}},
E(){var t=u.M.a(this.c)
if(t==null)t=this.c=A.q(Object.keys(this.a),u.s)
return t},
W(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.bz(this.a[a])
return this.b[a]=t}}
A.bh.prototype={
gl(a){return this.a.gl(0)},
t(a,b){var t=this.a
if(t.b==null)t=t.gH().t(0,b)
else{t=t.E()
if(!(b>=0&&b<t.length))return A.c(t,b)
t=t[b]}return t},
gp(a){var t=this.a
if(t.b==null){t=t.gH()
t=t.gp(t)}else{t=t.E()
t=new J.Q(t,t.length,A.W(t).i("Q<1>"))}return t}}
A.aR.prototype={}
A.aU.prototype={}
A.bm.prototype={
a0(a,b){var t=A.eh(a,this.ga1().a)
return t},
ga1(){return B.A}}
A.bn.prototype={}
A.i.prototype={}
A.aO.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bk(t)
return"Assertion failed"}}
A.az.prototype={}
A.G.prototype={
gJ(){return"Invalid argument"+(!this.a?"(s)":"")},
gI(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.gJ()+r+p
if(!t.a)return o
return o+t.gI()+": "+A.bk(t.gM())},
gM(){return this.b}}
A.au.prototype={
gM(){return A.cF(this.b)},
gJ(){return"RangeError"},
gI(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.f(r):""
else if(r==null)t=": Not greater than or equal to "+A.f(s)
else if(r>s)t=": Not in inclusive range "+A.f(s)+".."+A.f(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.f(s)
return t}}
A.aV.prototype={
gM(){return A.a8(this.b)},
gJ(){return"RangeError"},
gI(){if(A.a8(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gl(a){return this.f}}
A.bd.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.bb.prototype={
h(a){return"UnimplementedError: "+this.a}}
A.ay.prototype={
h(a){return"Bad state: "+this.a}}
A.aS.prototype={
h(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bk(t)+"."}}
A.ax.prototype={
h(a){return"Stack Overflow"},
$ii:1}
A.w.prototype={
h(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.d.prototype={
G(a,b){return A.di(this,A.aa(this).i("d.E"),b)},
gl(a){var t,s=this.gp(this)
for(t=0;s.m();)++t
return t},
t(a,b){var t,s
if(b<0)A.c5(A.du(b,0,null,"index",null))
t=this.gp(this)
for(s=b;t.m();){if(s===0)return t.gn();--s}throw A.a(A.ce(b,b-s,this,"index"))},
h(a){return A.dq(this,"(",")")}}
A.as.prototype={
gk(a){return A.e.prototype.gk.call(this,0)},
h(a){return"null"}}
A.e.prototype={$ie:1,
A(a,b){return this===b},
gk(a){return A.b5(this)},
h(a){return"Instance of '"+A.b6(this)+"'"},
gu(a){return A.ew(this)},
toString(){return this.h(this)}}
A.b9.prototype={
gl(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.bA.prototype={
$1(a){return this.a.a3(A.cE(a))},
$S:4}
A.br.prototype={
F(a){var t=this.a,s=t.length,r=t[B.b.C(a,s)]
t=a<s?-0.5:0.5
return new A.aF(r.a,r.b,t)},
a4(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.b,a4=a3.length,a5=a4*18,a6=new Float32Array(a5)
for(t=0,s=0;s<a4;++s){r=a3[s]
q=a2.F(r.a)
p=a2.F(r.b)
o=a2.F(r.c)
r=q.a
n=p.a-r
m=q.b
l=p.b-m
k=q.c
j=p.c-k
i=o.a-r
h=o.b-m
g=o.c-k
f=l*g-j*h
e=j*i-n*g
d=n*h-l*i
c=Math.sqrt(f*f+e*e+d*d)
for(r=[q,p,o],m=f/c,k=e/c,b=d/c,a=0;a<3;++a){a0=r[a]
a1=t+1
if(!(t>=0&&t<a5))return A.c(a6,t)
a6[t]=a0.a
t=a1+1
if(!(a1>=0&&a1<a5))return A.c(a6,a1)
a6[a1]=a0.b
a1=t+1
if(!(t>=0&&t<a5))return A.c(a6,t)
a6[t]=a0.c
t=a1+1
if(!(a1>=0&&a1<a5))return A.c(a6,a1)
a6[a1]=m
a1=t+1
if(!(t>=0&&t<a5))return A.c(a6,t)
a6[t]=k
t=a1+1
if(!(a1>=0&&a1<a5))return A.c(a6,a1)
a6[a1]=b}}return a6},
a3(a){var t,s,r,q,p,o,n
if(!isFinite(a)||a<=0)throw A.a(A.df(a,"depth","Must be finite and positive"))
for(t=this.a.length*2,s=0,r="# Flutter Angle Fix\no Sketch\ns off\n";s<t;++s){q=this.F(s)
r+="v "+A.f(q.a)+" "+A.f(q.b)+" "+A.f(q.c*a)+"\n"}for(t=this.b,p=t.length,o=0;o<p;++o,r=n){n=t[o]
n=r+("f "+(n.a+1)+" "+(n.b+1)+" "+(n.c+1)+"\n")}return r.charCodeAt(0)==0?r:r}}
A.bB.prototype={
$2(a,b){var t
if(!(a>1e-8&&b<-1e-8))t=b>1e-8&&a<-1e-8
else t=!0
return t},
$S:5}
A.bC.prototype={
$1(a){var t,s,r,q,p=this
A.a8(a)
if(a===p.a||a===p.b||a===p.c)return!1
t=p.d
if(!(a>=0&&a<t.length))return A.c(t,a)
s=t[a]
t=p.e
r=p.f
if(A.C(t,r,s)>=-1e-8){q=p.r
t=A.C(r,q,s)>=-1e-8&&A.C(q,t,s)>=-1e-8}else t=!1
return t},
$S:6};(function aliases(){var t=J.K.prototype
t.T=t.h})();(function installTearOffs(){var t=hunkHelpers._static_1
t(A,"es","dX",7)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.e,null)
r(A.e,[A.bP,J.aW,A.aw,J.Q,A.d,A.ag,A.i,A.bq,A.S,A.ah,A.A,A.bs,A.bp,A.H,A.ao,A.x,A.bf,A.bw,A.V,A.u,A.E,A.aR,A.aU,A.ax,A.w,A.as,A.b9,A.br])
r(J.aW,[J.aY,J.aj,J.am,J.al,J.an,J.b_,J.ak])
r(J.am,[J.K,J.l,A.ar])
r(J.K,[J.b4,J.aA,J.J])
s(J.aX,A.aw)
s(J.bl,J.l)
r(J.b_,[J.ai,J.aZ])
r(A.d,[A.M,A.h,A.a7])
r(A.M,[A.R,A.aL])
s(A.aC,A.R)
s(A.aB,A.aL)
s(A.D,A.aB)
r(A.i,[A.b2,A.az,A.b1,A.bc,A.b7,A.be,A.aO,A.G,A.bd,A.bb,A.ay,A.aS])
r(A.h,[A.z,A.ap])
r(A.z,[A.av,A.bh])
r(A.A,[A.a5,A.U])
s(A.a6,A.a5)
r(A.U,[A.B,A.aF])
s(A.at,A.az)
r(A.H,[A.aQ,A.ba,A.bG,A.bI,A.bA,A.bC])
r(A.ba,[A.b8,A.a2])
r(A.aQ,[A.bH,A.bo,A.bB])
s(A.a4,A.ar)
s(A.aD,A.a4)
s(A.aE,A.aD)
s(A.aq,A.aE)
s(A.b3,A.aq)
s(A.aG,A.be)
s(A.bg,A.E)
s(A.bm,A.aR)
s(A.bn,A.aU)
r(A.G,[A.au,A.aV])
t(A.aL,A.u)
t(A.aD,A.u)
t(A.aE,A.ah)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{n:"int",b:"double",a0:"num",j:"String",O:"bool",as:"Null",o:"List",e:"Object",eL:"Map",t:"JSObject"},mangledNames:{},types:["@(@)","@(@,j)","@(j)","~(e?,e?)","j(b)","O(b,b)","O(n)","t(j)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;x,y":(a,b)=>c=>c instanceof A.a6&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.B&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;x,y,z":(a,b,c)=>d=>d instanceof A.aF&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.dK(v.typeUniverse,JSON.parse('{"b4":"K","aA":"K","J":"K","aY":{"O":[],"y":[]},"aj":{"y":[]},"am":{"t":[]},"K":{"t":[]},"l":{"o":["1"],"h":["1"],"t":[],"d":["1"]},"aX":{"aw":[]},"bl":{"l":["1"],"o":["1"],"h":["1"],"t":[],"d":["1"]},"Q":{"I":["1"]},"b_":{"b":[],"a0":[]},"ai":{"b":[],"n":[],"a0":[],"y":[]},"aZ":{"b":[],"a0":[],"y":[]},"ak":{"j":[],"y":[]},"M":{"d":["2"]},"ag":{"I":["2"]},"R":{"M":["1","2"],"d":["2"],"d.E":"2"},"aC":{"R":["1","2"],"M":["1","2"],"h":["2"],"d":["2"],"d.E":"2"},"aB":{"u":["2"],"o":["2"],"M":["1","2"],"h":["2"],"d":["2"]},"D":{"aB":["1","2"],"u":["2"],"o":["2"],"M":["1","2"],"h":["2"],"d":["2"],"u.E":"2","d.E":"2"},"b2":{"i":[]},"h":{"d":["1"]},"z":{"h":["1"],"d":["1"]},"S":{"I":["1"]},"av":{"z":["1"],"h":["1"],"d":["1"],"d.E":"1","z.E":"1"},"a6":{"a5":[],"A":[]},"B":{"U":[],"A":[]},"aF":{"U":[],"A":[]},"at":{"i":[]},"b1":{"i":[]},"bc":{"i":[]},"H":{"a3":[]},"aQ":{"a3":[]},"ba":{"a3":[]},"b8":{"a3":[]},"a2":{"a3":[]},"b7":{"i":[]},"ap":{"h":["1"],"d":["1"],"d.E":"1"},"ao":{"I":["1"]},"a5":{"A":[]},"U":{"A":[]},"ar":{"t":[]},"a4":{"b0":["1"],"t":[]},"aq":{"u":["b"],"o":["b"],"b0":["b"],"h":["b"],"t":[],"d":["b"],"ah":["b"]},"b3":{"u":["b"],"o":["b"],"b0":["b"],"h":["b"],"t":[],"d":["b"],"ah":["b"],"y":[],"u.E":"b"},"be":{"i":[]},"aG":{"i":[]},"V":{"I":["1"]},"a7":{"d":["1"],"d.E":"1"},"bg":{"E":["j","@"],"E.K":"j","E.V":"@"},"bh":{"z":["j"],"h":["j"],"d":["j"],"d.E":"j","z.E":"j"},"b":{"a0":[]},"n":{"a0":[]},"o":{"h":["1"],"d":["1"]},"aO":{"i":[]},"az":{"i":[]},"G":{"i":[]},"au":{"i":[]},"aV":{"i":[]},"bd":{"i":[]},"bb":{"i":[]},"ay":{"i":[]},"aS":{"i":[]},"ax":{"i":[]},"dp":{"o":["b"],"h":["b"],"d":["b"]}}'))
A.dJ(v.typeUniverse,JSON.parse('{"aL":2,"a4":1,"aR":2,"aU":2}'))
var u=(function rtii(){var t=A.bF
return{O:t("h<@>"),C:t("i"),Z:t("a3"),U:t("d<@>"),L:t("l<+x,y(b,b)>"),Q:t("l<+(n,n,n)>"),s:t("l<j>"),b:t("l<@>"),T:t("aj"),m:t("t"),g:t("J"),p:t("b0<@>"),j:t("o<@>"),P:t("as"),K:t("e"),J:t("eM"),F:t("+()"),d:t("+x,y(b,b)"),q:t("+(n,n,n)"),f:t("av<+x,y(b,b)>"),N:t("j"),R:t("y"),o:t("aA"),W:t("a7<+(n,n,n)>"),y:t("O"),i:t("b"),S:t("n"),V:t("cd<as>?"),z:t("t?"),M:t("o<@>?"),X:t("e?"),v:t("j?"),u:t("O?"),I:t("b?"),t:t("n?"),n:t("a0?"),H:t("a0"),w:t("~(j,@)")}})();(function constants(){B.x=J.aW.prototype
B.a=J.l.prototype
B.b=J.ai.prototype
B.y=J.J.prototype
B.z=J.am.prototype
B.k=J.b4.prototype
B.d=J.aA.prototype
B.e=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.l=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.q=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.m=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.p=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.o=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.n=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.f=function(hooks) { return hooks; }

B.r=new A.bm()
B.c=new A.bq()
B.t=new A.w("Draw an outline with at least three points.")
B.u=new A.w("Try a shorter outline with fewer turns.")
B.h=new A.w("Try an outline with fewer tight corners.")
B.i=new A.w("Give the outline some width.")
B.j=new A.w("Keep the outline from crossing itself.")
B.v=new A.w("The outline contains an invalid point.")
B.w=new A.w("Draw a larger outline.")
B.A=new A.bn(null)
B.B=A.cY("dp")
B.C=A.cY("e")})();(function staticFields(){$.bu=null
$.r=A.q([],A.bF("l<e>"))
$.cj=null
$.ca=null
$.c9=null
$.cU=null
$.cS=null
$.cX=null
$.bE=null
$.bJ=null
$.c1=null
$.bv=A.q([],A.bF("l<o<e>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"eK","c7",()=>A.ev("_$dart_dartClosure"))
t($,"eY","da",()=>A.q([new J.aX()],A.bF("l<aw>")))
t($,"eN","d0",()=>A.F(A.bt({
toString:function(){return"$receiver$"}})))
t($,"eO","d1",()=>A.F(A.bt({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"eP","d2",()=>A.F(A.bt(null)))
t($,"eQ","d3",()=>A.F(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"eT","d6",()=>A.F(A.bt(void 0)))
t($,"eU","d7",()=>A.F(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"eS","d5",()=>A.F(A.co(null)))
t($,"eR","d4",()=>A.F(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"eW","d9",()=>A.F(A.co(void 0)))
t($,"eV","d8",()=>A.F(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"eX","bL",()=>A.cV(B.C))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBufferView:A.ar,Float32Array:A.b3})
hunkHelpers.setOrUpdateLeafTags({ArrayBufferView:false,Float32Array:true})
A.a4.$nativeSuperclassTag="ArrayBufferView"
A.aD.$nativeSuperclassTag="ArrayBufferView"
A.aE.$nativeSuperclassTag="ArrayBufferView"
A.aq.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.eF
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
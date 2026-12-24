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
if(a[b]!==t){A.m8(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.h6(b)
return new t(c,this)}:function(){if(t===null)t=A.h6(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.h6(a).prototype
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
h9(a,b,c,d){return{i:a,p:b,e:c,x:d}},
fp(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.h7==null){A.lY()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.h(A.hW("Return interceptor for "+A.l(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.eo
if(p==null)p=$.eo=A.fo(o)
q=r[p]}if(q!=null)return q
q=A.m2(a)
if(q!=null)return q
if(typeof a=="function")return B.K
t=Object.getPrototypeOf(a)
if(t==null)return B.y
if(t===Object.prototype)return B.y
if(typeof r=="function"){p=$.eo
if(p==null)p=$.eo=A.fo(o)
Object.defineProperty(r,p,{value:B.n,enumerable:false,writable:true,configurable:true})
return B.n}return B.n},
hx(a,b){if(a<0||a>4294967295)throw A.h(A.T(a,0,4294967295,"length",null))
return J.jE(new Array(a),b)},
hy(a,b){if(a<0)throw A.h(A.br("Length must be a non-negative integer: "+a))
return A.f(new Array(a),b.i("z<0>"))},
jE(a,b){var t=A.f(a,b.i("z<0>"))
t.$flags=1
return t},
jF(a,b){var t=u.e
return J.hh(t.a(a),t.a(b))},
at(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bz.prototype
return J.cH.prototype}if(typeof a=="string")return J.az.prototype
if(a==null)return J.bA.prototype
if(typeof a=="boolean")return J.by.prototype
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.al.prototype
if(typeof a=="symbol")return J.bb.prototype
if(typeof a=="bigint")return J.ba.prototype
return a}if(a instanceof A.v)return a
return J.fp(a)},
G(a){if(typeof a=="string")return J.az.prototype
if(a==null)return a
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.al.prototype
if(typeof a=="symbol")return J.bb.prototype
if(typeof a=="bigint")return J.ba.prototype
return a}if(a instanceof A.v)return a
return J.fp(a)},
cs(a){if(a==null)return a
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.al.prototype
if(typeof a=="symbol")return J.bb.prototype
if(typeof a=="bigint")return J.ba.prototype
return a}if(a instanceof A.v)return a
return J.fp(a)},
lR(a){if(typeof a=="number")return J.b9.prototype
if(typeof a=="string")return J.az.prototype
if(a==null)return a
if(!(a instanceof A.v))return J.aW.prototype
return a},
lS(a){if(typeof a=="string")return J.az.prototype
if(a==null)return a
if(!(a instanceof A.v))return J.aW.prototype
return a},
lT(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.al.prototype
if(typeof a=="symbol")return J.bb.prototype
if(typeof a=="bigint")return J.ba.prototype
return a}if(a instanceof A.v)return a
return J.fp(a)},
q(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.at(a).I(a,b)},
E(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.m0(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.G(a).h(a,b)},
iY(a,b,c){return J.cs(a).t(a,b,c)},
iZ(a,b){return J.lS(a).az(a,b)},
j_(a){return J.lT(a).aZ(a)},
bq(a,b){return J.cs(a).af(a,b)},
hh(a,b){return J.lR(a).F(a,b)},
hi(a,b){return J.G(a).E(a,b)},
fx(a,b){return J.cs(a).B(a,b)},
hj(a,b,c,d){return J.cs(a).a7(a,b,c,d)},
a9(a){return J.at(a).gv(a)},
j0(a){return J.G(a).gA(a)},
j1(a){return J.G(a).gP(a)},
ag(a){return J.cs(a).gq(a)},
a6(a){return J.G(a).gj(a)},
j2(a){return J.at(a).gN(a)},
j3(a,b){return J.cs(a).V(a,b)},
j4(a,b){return J.at(a).b8(a,b)},
av(a){return J.at(a).k(a)},
cE:function cE(){},
by:function by(){},
bA:function bA(){},
bD:function bD(){},
aA:function aA(){},
cO:function cO(){},
aW:function aW(){},
al:function al(){},
ba:function ba(){},
bb:function bb(){},
z:function z(a){this.$ti=a},
cF:function cF(){},
dH:function dH(a){this.$ti=a},
ah:function ah(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b9:function b9(){},
bz:function bz(){},
cH:function cH(){},
az:function az(){}},A={fA:function fA(){},
k8(a){var t,s=a.a
if(!B.d.bc(s,"_"))return s
t=B.d.b5(s,"@")
if(t===-1)return s
return B.d.C(s,0,t)},
jt(a,b,c){if(u.V.b(a))return new A.c6(a,b.i("@<0>").D(c).i("c6<1,2>"))
return new A.aI(a,b.i("@<0>").D(c).i("aI<1,2>"))},
ap(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
e6(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
lH(a,b,c){return a},
h8(a){var t,s
for(t=$.a5.length,s=0;s<t;++s)if(a===$.a5[s])return!0
return!1},
k7(a,b,c,d){A.cX(b,"start")
if(c!=null){A.cX(c,"end")
if(b>c)A.L(A.T(b,0,c,"start",null))}return new A.bZ(a,b,c,d.i("bZ<0>"))},
jJ(a,b,c,d){if(u.V.b(a))return new A.bx(a,b,c.i("@<0>").D(d).i("bx<1,2>"))
return new A.aO(a,b,c.i("@<0>").D(d).i("aO<1,2>"))},
fy(){return new A.bY("No element")},
aD:function aD(){},
bs:function bs(a,b){this.a=a
this.$ti=b},
aI:function aI(a,b){this.a=a
this.$ti=b},
c6:function c6(a,b){this.a=a
this.$ti=b},
c5:function c5(){},
ai:function ai(a,b){this.a=a
this.$ti=b},
bF:function bF(a){this.a=a},
b7:function b7(a){this.a=a},
e5:function e5(){},
p:function p(){},
S:function S(){},
bZ:function bZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
C:function C(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aO:function aO(a,b,c){this.a=a
this.b=b
this.$ti=c},
bx:function bx(a,b,c){this.a=a
this.b=b
this.$ti=c},
bK:function bK(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
am:function am(a,b,c){this.a=a
this.b=b
this.$ti=c},
a1:function a1(a,b,c){this.a=a
this.b=b
this.$ti=c},
ar:function ar(a,b,c){this.a=a
this.b=b
this.$ti=c},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
bO:function bO(a,b){this.a=a
this.b=null
this.$ti=b},
b8:function b8(){},
aX:function aX(){},
bh:function bh(){},
bU:function bU(a,b){this.a=a
this.$ti=b},
ao:function ao(a){this.a=a},
cr:function cr(){},
iE(a){var t=A.iD(a)
if(t!=null)return t
return"minified:"+a},
m0(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.w.b(a)},
l(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.av(a)
return t},
cQ(a){var t,s=$.hG
if(s==null)s=$.hG=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
jQ(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.b(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
cR(a){var t,s,r,q
if(a instanceof A.v)return A.a4(A.au(a),null)
t=J.at(a)
if(t===B.H||t===B.L||u.cr.b(a)){s=B.o(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.a4(A.au(a),null)},
hL(a){var t,s,r
if(a==null||typeof a=="number"||A.h3(a))return J.av(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ay)return a.k(0)
if(a instanceof A.N)return a.aY(!0)
t=$.iX()
for(s=0;s<1;++s){r=t[s].bZ(a)
if(r!=null)return r}return"Instance of '"+A.cR(a)+"'"},
jR(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
P(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.a.L(t,10)|55296)>>>0,t&1023|56320)}throw A.h(A.T(a,0,1114111,null,null))},
jS(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.a.p(h,1000)
g+=B.a.u(h-t,1000)
s=i?Date.UTC(a,q,c,d,e,f,g):new Date(a,q,c,d,e,f,g).valueOf()
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
W(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
cP(a){return a.c?A.W(a).getUTCFullYear()+0:A.W(a).getFullYear()+0},
fF(a){return a.c?A.W(a).getUTCMonth()+1:A.W(a).getMonth()+1},
fE(a){return a.c?A.W(a).getUTCDate()+0:A.W(a).getDate()+0},
hH(a){return a.c?A.W(a).getUTCHours()+0:A.W(a).getHours()+0},
hJ(a){return a.c?A.W(a).getUTCMinutes()+0:A.W(a).getMinutes()+0},
hK(a){return a.c?A.W(a).getUTCSeconds()+0:A.W(a).getSeconds()+0},
hI(a){return a.c?A.W(a).getUTCMilliseconds()+0:A.W(a).getMilliseconds()+0},
jP(a){return B.a.p((a.c?A.W(a).getUTCDay()+0:A.W(a).getDay()+0)+6,7)+1},
aB(a,b,c){var t,s,r={}
r.a=0
t=[]
s=[]
r.a=b.length
B.c.U(t,b)
r.b=""
if(c!=null&&c.a!==0)c.H(0,new A.dU(r,s,t))
return J.j4(a,new A.cG(B.dz,0,t,s,0))},
jO(a,b,c){var t,s=c==null||c.a===0
if(s){if(!!a.$0)return a.$0()
t=a[""+"$0"]
if(t!=null)return t.apply(a,b)}return A.jN(a,b,c)},
jN(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.$R
if(0<g)return A.aB(a,b,c)
t=a.$D
s=t==null
r=!s?t():null
q=J.at(a)
p=q.$C
if(typeof p=="string")p=q[p]
if(s){if(c!=null&&c.a!==0)return A.aB(a,b,c)
if(0===g)return p.apply(a,b)
return A.aB(a,b,c)}if(Array.isArray(r)){if(c!=null&&c.a!==0)return A.aB(a,b,c)
o=g+r.length
if(0>o)return A.aB(a,b,null)
if(0<o){n=r.slice(0-g)
m=A.fC(b,u.z)
B.c.U(m,n)}else m=b
return p.apply(a,m)}else{if(0>g)return A.aB(a,b,c)
m=A.fC(b,u.z)
l=Object.keys(r)
if(c==null)for(s=l.length,k=0;k<l.length;l.length===s||(0,A.ae)(l),++k){j=r[A.j(l[k])]
if(B.b===j)return A.aB(a,m,c)
B.c.n(m,j)}else{for(s=l.length,i=0,k=0;k<l.length;l.length===s||(0,A.ae)(l),++k){h=A.j(l[k])
if(c.a0(h)){++i
B.c.n(m,c.h(0,h))}else{j=r[h]
if(B.b===j)return A.aB(a,m,c)
B.c.n(m,j)}}if(i!==c.a)return A.aB(a,m,c)}return p.apply(a,m)}},
fq(a){throw A.h(A.fk(a))},
b(a,b){if(a==null)J.a6(a)
throw A.h(A.di(a,b))},
di(a,b){var t,s="index"
if(!A.h4(b))return new A.ab(!0,b,s,null)
t=J.a6(a)
if(b<0||b>=t)return A.dF(b,t,a,s)
return A.hO(b,s)},
lM(a,b,c){if(a<0||a>c)return A.T(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.T(b,a,c,"end",null)
return new A.ab(!0,b,"end",null)},
fk(a){return new A.ab(!0,a,null,null)},
h(a){return A.R(a,new Error())},
R(a,b){var t
if(a==null)a=new A.c_()
b.dartException=a
t=A.m9
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
m9(){return J.av(this.dartException)},
L(a,b){throw A.R(a,b==null?new Error():b)},
o(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.L(A.kK(a,b,c),t)},
kK(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.c2("'"+t+"': Cannot "+p+" "+m+l+o)},
ae(a){throw A.h(A.M(a))},
aq(a){var t,s,r,q,p,o
a=A.m5(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.f([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.ee(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
ef(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
hV(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
fB(a,b){var t=b==null,s=t?null:b.method
return new A.cI(a,s,t?null:b.receiver)},
iF(a){if(a==null)return new A.dR(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.b4(a,a.dartException)
return A.li(a)},
b4(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
li(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.a.L(s,16)&8191)===10)switch(r){case 438:return A.b4(a,A.fB(A.l(t)+" (Error "+r+")",null))
case 445:case 5007:A.l(t)
return A.b4(a,new A.bP())}}if(a instanceof TypeError){q=$.iJ()
p=$.iK()
o=$.iL()
n=$.iM()
m=$.iP()
l=$.iQ()
k=$.iO()
$.iN()
j=$.iS()
i=$.iR()
h=q.R(t)
if(h!=null)return A.b4(a,A.fB(A.j(t),h))
else{h=p.R(t)
if(h!=null){h.method="call"
return A.b4(a,A.fB(A.j(t),h))}else if(o.R(t)!=null||n.R(t)!=null||m.R(t)!=null||l.R(t)!=null||k.R(t)!=null||n.R(t)!=null||j.R(t)!=null||i.R(t)!=null){A.j(t)
return A.b4(a,new A.bP())}}return A.b4(a,new A.d4(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.bX()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.b4(a,new A.ab(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.bX()
return a},
iA(a){if(a==null)return J.a9(a)
if(typeof a=="object")return A.cQ(a)
return J.a9(a)},
lQ(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.t(0,a[t],a[s])}return b},
kW(a,b,c,d,e,f){u.Z.a(a)
switch(A.e(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.h(new A.en("Unsupported number of arguments for wrapped closure"))},
lI(a,b){var t=a.$identity
if(!!t)return t
t=A.lJ(a,b)
a.$identity=t
return t},
lJ(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.kW)},
jy(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.d_().constructor.prototype):Object.create(new A.b5(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.hq(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.ju(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.hq(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
ju(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.h("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.j5)}throw A.h("Error in functionType of tearoff")},
jv(a,b,c,d){var t=A.hn
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
hq(a,b,c,d){if(c)return A.jx(a,b,d)
return A.jv(b.length,d,a,b)},
jw(a,b,c,d){var t=A.hn,s=A.j6
switch(b?-1:a){case 0:throw A.h(new A.cY("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
jx(a,b,c){var t,s
if($.hl==null)$.hl=A.hk("interceptor")
if($.hm==null)$.hm=A.hk("receiver")
t=b.length
s=A.jw(t,c,a,b)
return s},
h6(a){return A.jy(a)},
j5(a,b){return A.cp(v.typeUniverse,A.au(a.a),b)},
hn(a){return a.a},
j6(a){return a.b},
hk(a){var t,s,r,q=new A.b5("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.h(A.br("Field name "+a+" not found."))},
fo(a){return v.getIsolateTag(a)},
mG(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
m2(a){var t,s,r,q,p,o=A.j($.iz.$1(a)),n=$.fl[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.fu[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.B($.iw.$2(a,o))
if(r!=null){n=$.fl[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.fu[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.fw(t)
$.fl[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.fu[o]=t
return t}if(q==="-"){p=A.fw(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.iB(a,t)
if(q==="*")throw A.h(A.hW(o))
if(v.leafTags[o]===true){p=A.fw(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.iB(a,t)},
iB(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.h9(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
fw(a){return J.h9(a,!1,null,!!a.$ibC)},
m4(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.fw(t)
else return J.h9(t,c,null,null)},
lY(){if(!0===$.h7)return
$.h7=!0
A.lZ()},
lZ(){var t,s,r,q,p,o,n,m
$.fl=Object.create(null)
$.fu=Object.create(null)
A.lX()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.iC.$1(p)
if(o!=null){n=A.m4(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
lX(){var t,s,r,q,p,o,n=B.A()
n=A.bn(B.B,A.bn(B.C,A.bn(B.p,A.bn(B.p,A.bn(B.D,A.bn(B.E,A.bn(B.F(B.o),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.iz=new A.fr(q)
$.iw=new A.fs(p)
$.iC=new A.ft(o)},
bn(a,b){return a(b)||b},
kn(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.b(b,t)
if(!J.q(s,b[t]))return!1}return!0},
lL(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
hz(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.h(A.cB("Illegal RegExp pattern ("+String(p)+")",a))},
m6(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.bB){t=B.d.a5(a,c)
return b.b.test(t)}else return!J.iZ(b,B.d.a5(a,c)).gA(0)},
lN(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
m5(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
m7(a,b,c){var t,s=b.gaS()
s.lastIndex=0
t=a.replace(s,A.lN(c))
return t},
l9(a){var t=a.h(0,0)
t.toString
return t},
iu(a){return a},
hb(a,b,c,d){var t,s,r,q,p,o,n
if(c==null)c=A.l7()
for(t=b.az(0,a),t=new A.c3(t.a,t.b,t.c),s=u.F,r=0,q="";t.l();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.l(A.iu(B.d.C(a,r,n)))+A.l(c.$1(p))
r=n+o[0].length}t=q+A.l(A.iu(B.d.a5(a,r)))
return t.charCodeAt(0)==0?t:t},
D:function D(a,b){this.a=a
this.b=b},
cd:function cd(a,b){this.a=a
this.b=b},
ce:function ce(a,b,c){this.a=a
this.b=b
this.c=c},
cf:function cf(a,b,c){this.a=a
this.b=b
this.c=c},
cg:function cg(a,b,c){this.a=a
this.b=b
this.c=c},
bi:function bi(a,b,c){this.a=a
this.b=b
this.c=c},
n:function n(a,b,c){this.a=a
this.b=b
this.c=c},
bj:function bj(a){this.a=a},
ch:function ch(a){this.a=a},
ci:function ci(a){this.a=a},
bu:function bu(a,b){this.a=a
this.$ti=b},
bt:function bt(){},
X:function X(a,b,c){this.a=a
this.b=b
this.$ti=c},
c7:function c7(a,b){this.a=a
this.$ti=b},
aY:function aY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bv:function bv(){},
bw:function bw(a,b,c){this.a=a
this.b=b
this.$ti=c},
cG:function cG(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
dU:function dU(a,b,c){this.a=a
this.b=b
this.c=c},
bV:function bV(){},
ee:function ee(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bP:function bP(){},
cI:function cI(a,b,c){this.a=a
this.b=b
this.c=c},
d4:function d4(a){this.a=a},
dR:function dR(a){this.a=a},
ay:function ay(){},
cw:function cw(){},
cx:function cx(){},
d2:function d2(){},
d_:function d_(){},
b5:function b5(a,b){this.a=a
this.b=b},
cY:function cY(a){this.a=a},
et:function et(){},
a_:function a_(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dI:function dI(a){this.a=a},
dM:function dM(a,b){this.a=a
this.b=b
this.c=null},
aN:function aN(a,b){this.a=a
this.$ti=b},
bH:function bH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aM:function aM(a,b){this.a=a
this.$ti=b},
bG:function bG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
fr:function fr(a){this.a=a},
fs:function fs(a){this.a=a},
ft:function ft(a){this.a=a},
N:function N(){},
b_:function b_(){},
ad:function ad(){},
aE:function aE(){},
bB:function bB(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
ca:function ca(a){this.b=a},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
c3:function c3(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
d0:function d0(a,b){this.a=a
this.c=b},
de:function de(a,b,c){this.a=a
this.b=b
this.c=c},
df:function df(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
m8(a){throw A.R(new A.bF("Field '"+a+"' has been assigned during initialization."),new Error())},
el(a){var t=new A.ek(a)
return t.b=t},
ek:function ek(a){this.a=a
this.b=null},
kL(a){return a},
jK(a,b,c){var t=new DataView(a,b)
return t},
jL(a){return new Uint8Array(a)},
h1(a,b,c){if(a>>>0!==a||a>=c)throw A.h(A.di(b,a))},
il(a,b,c){var t
if(!(a>>>0!==a))if(b==null)t=a>c
else t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.h(A.lM(a,b,c))
if(b==null)return c
return b},
aP:function aP(){},
bM:function bM(){},
ew:function ew(a){this.a=a},
cK:function cK(){},
an:function an(){},
bL:function bL(){},
cL:function cL(){},
bN:function bN(){},
cb:function cb(){},
cc:function cc(){},
fI(a,b){var t=b.c
return t==null?b.c=A.cn(a,"hu",[b.x]):t},
hP(a){var t=a.w
if(t===6||t===7)return A.hP(a.x)
return t===11||t===12},
k_(a){return a.as},
ha(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
as(a){return A.ev(v.typeUniverse,a,!1)},
b0(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.b0(a0,t,a2,a3)
if(s===t)return a1
return A.ic(a0,s,!0)
case 7:t=a1.x
s=A.b0(a0,t,a2,a3)
if(s===t)return a1
return A.ib(a0,s,!0)
case 8:r=a1.y
q=A.bm(a0,r,a2,a3)
if(q===r)return a1
return A.cn(a0,a1.x,q)
case 9:p=a1.x
o=A.b0(a0,p,a2,a3)
n=a1.y
m=A.bm(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.fY(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.bm(a0,k,a2,a3)
if(j===k)return a1
return A.id(a0,l,j)
case 11:i=a1.x
h=A.b0(a0,i,a2,a3)
g=a1.y
f=A.le(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.ia(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.bm(a0,e,a2,a3)
p=a1.x
o=A.b0(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.fZ(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.h(A.cv("Attempted to substitute unexpected RTI kind "+a))}},
bm(a,b,c,d){var t,s,r,q,p=b.length,o=A.ey(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.b0(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
lf(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.ey(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.b0(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
le(a,b,c,d){var t,s=b.a,r=A.bm(a,s,c,d),q=b.b,p=A.bm(a,q,c,d),o=b.c,n=A.lf(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.da()
t.a=r
t.b=p
t.c=n
return t},
f(a,b){a[v.arrayRti]=b
return a},
ix(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.lV(t)
return a.$S()}return null},
m_(a,b){var t
if(A.hP(b))if(a instanceof A.ay){t=A.ix(a)
if(t!=null)return t}return A.au(a)},
au(a){if(a instanceof A.v)return A.A(a)
if(Array.isArray(a))return A.a3(a)
return A.h2(J.at(a))},
a3(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
A(a){var t=a.$ti
return t!=null?t:A.h2(a)},
h2(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.kU(a,t)},
kU(a,b){var t=a instanceof A.ay?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.kv(v.typeUniverse,t.name)
b.$ccache=s
return s},
lV(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.ev(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
lU(a){return A.b1(A.A(a))},
h5(a){var t
if(a instanceof A.N)return A.lO(a.$r,a.ad())
t=a instanceof A.ay?A.ix(a):null
if(t!=null)return t
if(u.bW.b(a))return J.j2(a).a
if(Array.isArray(a))return A.a3(a)
return A.au(a)},
b1(a){var t=a.r
return t==null?a.r=new A.eu(a):t},
lO(a,b){var t,s,r=b,q=r.length
if(q===0)return u.cD
if(0>=q)return A.b(r,0)
t=A.cp(v.typeUniverse,A.h5(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.b(r,s)
t=A.ig(v.typeUniverse,t,A.h5(r[s]))}return A.cp(v.typeUniverse,t,a)},
dj(a){return A.b1(A.ev(v.typeUniverse,a,!1))},
kT(a){var t=this
t.b=A.ld(t)
return t.b(a)},
ld(a){var t,s,r,q,p
if(a===u.K)return A.l1
if(A.b3(a))return A.l5
t=a.w
if(t===6)return A.kQ
if(t===1)return A.is
if(t===7)return A.kX
s=A.lc(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.b3)){a.f="$i"+r
if(r==="k")return A.l_
if(a===u.o)return A.kZ
return A.l4}}else if(t===10){q=A.lL(a.x,a.y)
p=q==null?A.is:q
return p==null?A.h0(p):p}return A.kO},
lc(a){if(a.w===8){if(a===u.S)return A.h4
if(a===u.i||a===u.H)return A.l0
if(a===u.N)return A.l3
if(a===u.y)return A.h3}return null},
kS(a){var t=this,s=A.kN
if(A.b3(t))s=A.kC
else if(t===u.K)s=A.h0
else if(A.bo(t)){s=A.kP
if(t===u.I)s=A.J
else if(t===u.aD)s=A.B
else if(t===u.cG)s=A.kx
else if(t===u.n)s=A.ik
else if(t===u.dd)s=A.kz
else if(t===u.aQ)s=A.kB}else if(t===u.S)s=A.e
else if(t===u.N)s=A.j
else if(t===u.y)s=A.h_
else if(t===u.H)s=A.ij
else if(t===u.i)s=A.ky
else if(t===u.o)s=A.kA
t.a=s
return t.a(a)},
kO(a){var t=this
if(a==null)return A.bo(t)
return A.m1(v.typeUniverse,A.m_(a,t),t)},
kQ(a){if(a==null)return!0
return this.x.b(a)},
l4(a){var t,s=this
if(a==null)return A.bo(s)
t=s.f
if(a instanceof A.v)return!!a[t]
return!!J.at(a)[t]},
l_(a){var t,s=this
if(a==null)return A.bo(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.v)return!!a[t]
return!!J.at(a)[t]},
kZ(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.v)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
ir(a){if(typeof a=="object"){if(a instanceof A.v)return u.o.b(a)
return!0}if(typeof a=="function")return!0
return!1},
kN(a){var t=this
if(a==null){if(A.bo(t))return a}else if(t.b(a))return a
throw A.R(A.im(a,t),new Error())},
kP(a){var t=this
if(a==null||t.b(a))return a
throw A.R(A.im(a,t),new Error())},
im(a,b){return new A.cl("TypeError: "+A.i5(a,A.a4(b,null)))},
i5(a,b){return A.aK(a)+": type '"+A.a4(A.h5(a),null)+"' is not a subtype of type '"+b+"'"},
a7(a,b){return new A.cl("TypeError: "+A.i5(a,b))},
kX(a){var t=this
return t.x.b(a)||A.fI(v.typeUniverse,t).b(a)},
l1(a){return a!=null},
h0(a){if(a!=null)return a
throw A.R(A.a7(a,"Object"),new Error())},
l5(a){return!0},
kC(a){return a},
is(a){return!1},
h3(a){return!0===a||!1===a},
h_(a){if(!0===a)return!0
if(!1===a)return!1
throw A.R(A.a7(a,"bool"),new Error())},
kx(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.R(A.a7(a,"bool?"),new Error())},
ky(a){if(typeof a=="number")return a
throw A.R(A.a7(a,"double"),new Error())},
kz(a){if(typeof a=="number")return a
if(a==null)return a
throw A.R(A.a7(a,"double?"),new Error())},
h4(a){return typeof a=="number"&&Math.floor(a)===a},
e(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.R(A.a7(a,"int"),new Error())},
J(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.R(A.a7(a,"int?"),new Error())},
l0(a){return typeof a=="number"},
ij(a){if(typeof a=="number")return a
throw A.R(A.a7(a,"num"),new Error())},
ik(a){if(typeof a=="number")return a
if(a==null)return a
throw A.R(A.a7(a,"num?"),new Error())},
l3(a){return typeof a=="string"},
j(a){if(typeof a=="string")return a
throw A.R(A.a7(a,"String"),new Error())},
B(a){if(typeof a=="string")return a
if(a==null)return a
throw A.R(A.a7(a,"String?"),new Error())},
kA(a){if(A.ir(a))return a
throw A.R(A.a7(a,"JSObject"),new Error())},
kB(a){if(a==null)return a
if(A.ir(a))return a
throw A.R(A.a7(a,"JSObject?"),new Error())},
it(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.a4(a[r],b)
return t},
lb(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.it(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.a4(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
io(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.f([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.c.n(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.b(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.a4(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.a4(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.a4(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.a4(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.a4(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
a4(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.a4(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.a4(a.x,b)+">"
if(m===8){q=A.lh(a.x)
p=a.y
return p.length>0?q+("<"+A.it(p,b)+">"):q}if(m===10)return A.lb(a,b)
if(m===11)return A.io(a,b,null)
if(m===12)return A.io(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.b(b,o)
return b[o]}return"?"},
lh(a){var t=A.iD(a)
if(t!=null)return t
return"minified:"+a},
kw(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
kv(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.ev(a,b,!1)
else if(typeof n=="number"){t=n
s=A.co(a,5,"#")
r=A.ey(t)
for(q=0;q<t;++q)r[q]=s
p=A.cn(a,b,r)
o[b]=p
return p}else return n},
ku(a,b){return A.ih(a.tR,b)},
kt(a,b){return A.ih(a.eT,b)},
ev(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.ie(a,null,b,!1)
s.set(b,t)
return t},
cp(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.ie(a,b,c,!0)
r.set(c,s)
return s},
ig(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.fY(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
ie(a,b,c,d){return A.kl(A.kf(a,b,c,d))},
aF(a,b){b.a=A.kS
b.b=A.kT
return b},
co(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aa(null,null)
t.w=b
t.as=c
s=A.aF(a,t)
a.eC.set(c,s)
return s},
ic(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.kr(a,b,s,c)
a.eC.set(s,t)
return t},
kr(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.b3(b))if(!(b===u.a||b===u.T))if(t!==6)s=t===7&&A.bo(b.x)
if(s)return b
else if(t===1)return u.a}r=new A.aa(null,null)
r.w=6
r.x=b
r.as=c
return A.aF(a,r)},
ib(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.kp(a,b,s,c)
a.eC.set(s,t)
return t},
kp(a,b,c,d){var t,s
if(d){t=b.w
if(A.b3(b)||b===u.K)return b
else if(t===1)return A.cn(a,"hu",[b])
else if(b===u.a||b===u.T)return u.bc}s=new A.aa(null,null)
s.w=7
s.x=b
s.as=c
return A.aF(a,s)},
ks(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aa(null,null)
t.w=13
t.x=b
t.as=r
s=A.aF(a,t)
a.eC.set(r,s)
return s},
cm(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
ko(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
cn(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cm(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aa(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.aF(a,s)
a.eC.set(q,r)
return r},
fY(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cm(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aa(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.aF(a,p)
a.eC.set(r,o)
return o},
id(a,b,c){var t,s,r="+"+(b+"("+A.cm(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aa(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.aF(a,t)
a.eC.set(r,s)
return s},
ia(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cm(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cm(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.ko(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aa(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.aF(a,q)
a.eC.set(s,p)
return p},
fZ(a,b,c,d){var t,s=b.as+("<"+A.cm(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.kq(a,b,c,s,d)
a.eC.set(s,t)
return t},
kq(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.ey(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.b0(a,b,s,0)
n=A.bm(a,c,s,0)
return A.fZ(a,o,n,c!==n)}}m=new A.aa(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.aF(a,m)},
kf(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
kl(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.kh(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.i7(a,s,m,l,!1)
else if(r===46)s=A.i7(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.aZ(a.u,a.e,l.pop()))
break
case 94:l.push(A.ks(a.u,l.pop()))
break
case 35:l.push(A.co(a.u,5,"#"))
break
case 64:l.push(A.co(a.u,2,"@"))
break
case 126:l.push(A.co(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.kj(a,l)
break
case 38:A.ki(a,l)
break
case 63:q=a.u
l.push(A.ic(q,A.aZ(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.ib(q,A.aZ(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.kg(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.i8(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.km(a.u,a.e,p)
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
return A.aZ(a.u,a.e,n)},
kh(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
i7(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.kw(t,p.x)[q]
if(o==null)A.L('No "'+q+'" in "'+A.k_(p)+'"')
d.push(A.cp(t,p,o))}else d.push(q)
return n},
kj(a,b){var t,s=a.u,r=A.i6(a,b),q=b.pop()
if(typeof q=="string")b.push(A.cn(s,q,r))
else{t=A.aZ(s,a.e,q)
switch(t.w){case 11:b.push(A.fZ(s,t,r,a.n))
break
default:b.push(A.fY(s,t,r))
break}}},
kg(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.i6(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.aZ(q,a.e,p)
r=new A.da()
r.a=t
r.b=o
r.c=n
b.push(A.ia(q,s,r))
return
case-4:b.push(A.id(q,b.pop(),t))
return
default:throw A.h(A.cv("Unexpected state under `()`: "+A.l(p)))}},
ki(a,b){var t=b.pop()
if(0===t){b.push(A.co(a.u,1,"0&"))
return}if(1===t){b.push(A.co(a.u,4,"1&"))
return}throw A.h(A.cv("Unexpected extended operation "+A.l(t)))},
i6(a,b){var t=b.splice(a.p)
A.i8(a.u,a.e,t)
a.p=b.pop()
return t},
aZ(a,b,c){if(typeof c=="string")return A.cn(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kk(a,b,c)}else return c},
i8(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.aZ(a,b,c[t])},
km(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.aZ(a,b,c[t])},
kk(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.h(A.cv("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.h(A.cv("Bad index "+c+" for "+b.k(0)))},
m1(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.K(a,b,null,c,null)
s.set(c,t)}return t},
K(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.b3(d))return!0
t=b.w
if(t===4)return!0
if(A.b3(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.K(a,c[b.x],c,d,e))return!0
r=d.w
q=u.a
if(b===q||b===u.T){if(r===7)return A.K(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.K(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.K(a,b.x,c,d,e))return!1
return A.K(a,A.fI(a,b),c,d,e)}if(t===6)return A.K(a,q,c,d,e)&&A.K(a,b.x,c,d,e)
if(r===7){if(A.K(a,b,c,d.x,e))return!0
return A.K(a,b,c,A.fI(a,d),e)}if(r===6)return A.K(a,b,c,q,e)||A.K(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.cY)return!0
if(r===12){if(b===u.W)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.K(a,k,c,j,e)||!A.K(a,j,e,k,c))return!1}return A.iq(a,b.x,c,d.x,e)}if(r===11){if(b===u.W)return!0
if(q)return!1
return A.iq(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.kY(a,b,c,d,e)}if(p&&r===10)return A.l2(a,b,c,d,e)
return!1},
iq(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.K(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.K(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.K(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.K(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.K(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
kY(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cp(a,b,s[p])
return A.ii(a,q,null,c,d.y,e)}return A.ii(a,b.y,null,c,d.y,e)},
ii(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.K(a,b[t],d,e[t],f))return!1
return!0},
l2(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.K(a,s[t],c,r[t],e))return!1
return!0},
bo(a){var t=a.w,s=!0
if(!(a===u.a||a===u.T))if(!A.b3(a))if(t!==6)s=t===7&&A.bo(a.x)
return s},
b3(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
ih(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
ey(a){return a>0?new Array(a):v.typeUniverse.sEA},
aa:function aa(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
da:function da(){this.c=this.b=this.a=null},
eu:function eu(a){this.a=a},
d9:function d9(){},
cl:function cl(a){this.a=a},
i9(a,b,c){return 0},
ck:function ck(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bk:function bk(a,b){this.a=a
this.$ti=b},
hC(a,b){return new A.a_(a.i("@<0>").D(b).i("a_<1,2>"))},
a0(a,b,c){return b.i("@<0>").D(c).i("hB<1,2>").a(A.lQ(a,new A.a_(b.i("@<0>").D(c).i("a_<1,2>"))))},
hD(a,b){return new A.a_(a.i("@<0>").D(b).i("a_<1,2>"))},
jI(a){return new A.c8(a.i("c8<0>"))},
fX(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
hw(a,b){var t=J.ag(a.a)
if(new A.ar(t,a.b,a.$ti.i("ar<1>")).l())return t.gm()
return null},
dO(a){var t,s
if(A.h8(a))return"{...}"
t=new A.aV("")
try{s={}
B.c.n($.a5,a)
t.a+="{"
s.a=!0
a.H(0,new A.dP(s,t))
t.a+="}"}finally{if(0>=$.a5.length)return A.b($.a5,-1)
$.a5.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
c8:function c8(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dd:function dd(a){this.a=a
this.b=null},
c9:function c9(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
m:function m(){},
H:function H(){},
dN:function dN(a){this.a=a},
dP:function dP(a,b){this.a=a
this.b=b},
cq:function cq(){},
bc:function bc(){},
c1:function c1(){},
aC:function aC(){},
cj:function cj(){},
bl:function bl(){},
la(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.iF(s)
r=A.cB(String(t),null)
throw A.h(r)}r=A.fa(q)
return r},
fa(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.db(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.fa(a[t])
return a},
hA(a,b,c){return new A.bE(a,b)},
kJ(a){return a.c3()},
kd(a,b){return new A.ep(a,[],A.lK())},
ke(a,b,c){var t,s=new A.aV(""),r=A.kd(s,b)
r.ai(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
db:function db(a,b){this.a=a
this.b=b
this.c=null},
dc:function dc(a){this.a=a},
cy:function cy(){},
cA:function cA(){},
bE:function bE(a,b){this.a=a
this.b=b},
cJ:function cJ(a,b){this.a=a
this.b=b},
dJ:function dJ(){},
dL:function dL(a){this.b=a},
dK:function dK(a){this.a=a},
eq:function eq(){},
er:function er(a,b){this.a=a
this.b=b},
ep:function ep(a,b,c){this.c=a
this.a=b
this.b=c},
eg:function eg(){},
ex:function ex(a){this.b=0
this.c=a},
a2(a,b){var t,s=b.length
for(;;){if(a>0){t=a-1
if(!(t<s))return A.b(b,t)
t=b[t]===0}else t=!1
if(!t)break;--a}return a},
fV(a,b,c,d){var t,s,r,q=new Uint16Array(d),p=c-b
for(t=a.length,s=0;s<p;++s){r=b+s
if(!(r>=0&&r<t))return A.b(a,r)
r=a[r]
if(!(s<d))return A.b(q,s)
q[s]=r}return q},
d7(a){var t
if(a===0)return $.af()
if(a===1)return $.bp()
if(a===2)return $.hg()
if(Math.abs(a)<4294967296)return A.d6(B.a.a8(a))
t=A.k9(a)
return t},
d6(a){var t,s,r,q,p=a<0
if(p){if(a===-9223372036854776e3){t=new Uint16Array(4)
t[3]=32768
s=A.a2(4,t)
return new A.I(s!==0,t,s)}a=-a}if(a<65536){t=new Uint16Array(1)
t[0]=a
s=A.a2(1,t)
return new A.I(s===0?!1:p,t,s)}if(a<=4294967295){t=new Uint16Array(2)
t[0]=a&65535
t[1]=B.a.L(a,16)
s=A.a2(2,t)
return new A.I(s===0?!1:p,t,s)}s=B.a.u(B.a.gM(a)-1,16)+1
t=new Uint16Array(s)
for(r=0;a!==0;r=q){q=r+1
if(!(r<s))return A.b(t,r)
t[r]=a&65535
a=B.a.u(a,65536)}s=A.a2(s,t)
return new A.I(s===0?!1:p,t,s)},
k9(a){var t,s,r,q,p,o,n,m
if(isNaN(a)||a==1/0||a==-1/0)throw A.h(A.br("Value must be finite: "+a))
t=a<0
if(t)a=-a
a=Math.floor(a)
if(a===0)return $.af()
s=$.iU()
for(r=s.$flags|0,q=0;q<8;++q){r&2&&A.o(s)
if(!(q<8))return A.b(s,q)
s[q]=0}r=J.j_(B.h.gbG(s))
r.$flags&2&&A.o(r,13)
r.setFloat64(0,a,!0)
p=(s[7]<<4>>>0)+(s[6]>>>4)-1075
o=new Uint16Array(4)
o[0]=(s[1]<<8>>>0)+s[0]
o[1]=(s[3]<<8>>>0)+s[2]
o[2]=(s[5]<<8>>>0)+s[4]
o[3]=s[6]&15|16
n=new A.I(!1,o,4)
if(p<0)m=n.Y(0,-p)
else m=p>0?n.J(0,p):n
if(t)return m.O(0)
return m},
fW(a,b,c,d){var t,s,r,q,p
if(b===0)return 0
if(c===0&&d===a)return b
for(t=b-1,s=a.length,r=d.$flags|0;t>=0;--t){q=t+c
if(!(t<s))return A.b(a,t)
p=a[t]
r&2&&A.o(d)
if(!(q>=0&&q<d.length))return A.b(d,q)
d[q]=p}for(t=c-1;t>=0;--t){r&2&&A.o(d)
if(!(t<d.length))return A.b(d,t)
d[t]=0}return b+c},
i3(a,b,c,d){var t,s,r,q,p,o,n,m=B.a.u(c,16),l=B.a.p(c,16),k=16-l,j=B.a.J(1,k)-1
for(t=b-1,s=a.length,r=d.$flags|0,q=0;t>=0;--t){if(!(t<s))return A.b(a,t)
p=a[t]
o=t+m+1
n=B.a.Y(p,k)
r&2&&A.o(d)
if(!(o>=0&&o<d.length))return A.b(d,o)
d[o]=(n|q)>>>0
q=B.a.J((p&j)>>>0,l)}r&2&&A.o(d)
if(!(m>=0&&m<d.length))return A.b(d,m)
d[m]=q},
hZ(a,b,c,d){var t,s,r,q=B.a.u(c,16)
if(B.a.p(c,16)===0)return A.fW(a,b,q,d)
t=b+q+1
A.i3(a,b,c,d)
for(s=d.$flags|0,r=q;--r,r>=0;){s&2&&A.o(d)
if(!(r<d.length))return A.b(d,r)
d[r]=0}s=t-1
if(!(s>=0&&s<d.length))return A.b(d,s)
if(d[s]===0)t=s
return t},
kc(a,b,c,d){var t,s,r,q,p,o,n=B.a.u(c,16),m=B.a.p(c,16),l=16-m,k=B.a.J(1,m)-1,j=a.length
if(!(n>=0&&n<j))return A.b(a,n)
t=B.a.Y(a[n],m)
s=b-n-1
for(r=d.$flags|0,q=0;q<s;++q){p=q+n+1
if(!(p<j))return A.b(a,p)
o=a[p]
p=B.a.J((o&k)>>>0,l)
r&2&&A.o(d)
if(!(q<d.length))return A.b(d,q)
d[q]=(p|t)>>>0
t=B.a.Y(o,m)}r&2&&A.o(d)
if(!(s>=0&&s<d.length))return A.b(d,s)
d[s]=t},
eh(a,b,c,d){var t,s,r,q,p=b-d
if(p===0)for(t=b-1,s=a.length,r=c.length;t>=0;--t){if(!(t<s))return A.b(a,t)
q=a[t]
if(!(t<r))return A.b(c,t)
p=q-c[t]
if(p!==0)return p}return p},
ka(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.b(a,p)
o=a[p]
if(!(p<s))return A.b(c,p)
q+=o+c[p]
r&2&&A.o(e)
if(!(p<e.length))return A.b(e,p)
e[p]=q&65535
q=B.a.L(q,16)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.b(a,p)
q+=a[p]
r&2&&A.o(e)
if(!(p<e.length))return A.b(e,p)
e[p]=q&65535
q=B.a.L(q,16)}r&2&&A.o(e)
if(!(b>=0&&b<e.length))return A.b(e,b)
e[b]=q},
d8(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.b(a,p)
o=a[p]
if(!(p<s))return A.b(c,p)
q+=o-c[p]
r&2&&A.o(e)
if(!(p<e.length))return A.b(e,p)
e[p]=q&65535
q=0-(B.a.L(q,16)&1)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.b(a,p)
q+=a[p]
r&2&&A.o(e)
if(!(p<e.length))return A.b(e,p)
e[p]=q&65535
q=0-(B.a.L(q,16)&1)}},
i4(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l
if(a===0)return
for(t=b.length,s=d.length,r=d.$flags|0,q=0;--f,f>=0;e=m,c=p){p=c+1
if(!(c<t))return A.b(b,c)
o=b[c]
if(!(e>=0&&e<s))return A.b(d,e)
n=a*o+d[e]+q
m=e+1
r&2&&A.o(d)
d[e]=n&65535
q=B.a.u(n,65536)}for(;q!==0;e=m){if(!(e>=0&&e<s))return A.b(d,e)
l=d[e]+q
m=e+1
r&2&&A.o(d)
d[e]=l&65535
q=B.a.u(l,65536)}},
kb(a,b,c){var t,s,r,q=b.length
if(!(c>=0&&c<q))return A.b(b,c)
t=b[c]
if(t===a)return 65535
s=c-1
if(!(s>=0&&s<q))return A.b(b,s)
r=B.a.T((t<<16|b[s])>>>0,a)
if(r>65535)return 65535
return r},
lg(a){var t=new A.a_(u.az)
a.H(0,new A.fj(t))
return t},
b2(a){var t=A.jQ(a,null)
if(t!=null)return t
throw A.h(A.cB(a,null))},
bI(a,b,c,d){var t,s=c?J.hy(a,d):J.hx(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
bJ(a,b,c){var t,s=A.f([],c.i("z<0>"))
for(t=J.ag(a);t.l();)B.c.n(s,c.a(t.gm()))
if(b)return s
s.$flags=1
return s},
fC(a,b){var t,s
if(Array.isArray(a))return A.f(a.slice(0),b.i("z<0>"))
t=A.f([],b.i("z<0>"))
for(s=J.ag(a);s.l();)B.c.n(t,s.gm())
return t},
k5(a){var t
A.cX(0,"start")
t=A.k6(a,0,null)
return t},
k6(a,b,c){var t=a.length
if(b>=t)return""
return A.jR(a,b,t)},
aT(a){return new A.bB(a,A.hz(a,!1,!0,!1,!1,""))},
fK(a,b,c){var t=J.ag(b)
if(!t.l())return a
if(c.length===0){do a+=A.l(t.gm())
while(t.l())}else{a+=A.l(t.gm())
while(t.l())a=a+c+A.l(t.gm())}return a},
hF(a,b){return new A.cM(a,b.gbS(),b.gbW(),b.gbV())},
hs(a,b){var t="microsecond"
if(b<0||b>999)throw A.h(A.T(b,0,999,t,null))
if(a<-864e13||a>864e13)throw A.h(A.T(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.h(A.aw(b,t,"Time including microseconds is outside valid range"))
return a},
jz(a,b,c,d,e,f,g,h,i){var t=A.jS(a,b,c,d,e,f,g,h,i)
if(t==null)return null
return new A.aj(A.hs(t,h),h,i)},
Y(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=$.iH().bO(a)
if(d!=null){t=new A.dv()
s=d.b
if(1>=s.length)return A.b(s,1)
r=s[1]
r.toString
q=A.b2(r)
if(2>=s.length)return A.b(s,2)
r=s[2]
r.toString
p=A.b2(r)
if(3>=s.length)return A.b(s,3)
r=s[3]
r.toString
o=A.b2(r)
if(4>=s.length)return A.b(s,4)
n=t.$1(s[4])
if(5>=s.length)return A.b(s,5)
m=t.$1(s[5])
if(6>=s.length)return A.b(s,6)
l=t.$1(s[6])
if(7>=s.length)return A.b(s,7)
k=new A.dw().$1(s[7])
j=B.a.u(k,1000)
r=s.length
if(8>=r)return A.b(s,8)
i=s[8]!=null
if(i){if(9>=r)return A.b(s,9)
h=s[9]
if(h!=null){g=h==="-"?-1:1
if(10>=r)return A.b(s,10)
r=s[10]
r.toString
f=A.b2(r)
if(11>=s.length)return A.b(s,11)
m-=g*(t.$1(s[11])+60*f)}}e=A.jz(q,p,o,n,m,l,j,k%1000,i)
if(e==null)throw A.h(A.cB("Time out of range",a))
return e}else throw A.h(A.cB("Invalid date format",a))},
hr(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
jA(a){var t=Math.abs(a),s=a<0?"-":"+"
if(t>=1e5)return s+t
return s+"0"+t},
du(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
ak(a){if(a>=10)return""+a
return"0"+a},
ht(a,b,c){return new A.aJ(b+1000*c+864e8*a)},
aK(a){if(typeof a=="number"||A.h3(a)||a==null)return J.av(a)
if(typeof a=="string")return JSON.stringify(a)
return A.hL(a)},
cv(a){return new A.cu(a)},
br(a){return new A.ab(!1,null,null,a)},
aw(a,b,c){return new A.ab(!0,a,b,c)},
hO(a,b){return new A.bS(null,null,!0,a,b,"Value not in range")},
T(a,b,c,d,e){return new A.bS(b,c,!0,a,d,"Invalid value")},
fH(a,b,c){if(0>a||a>c)throw A.h(A.T(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.h(A.T(b,a,c,"end",null))
return b}return c},
cX(a,b){if(a<0)throw A.h(A.T(a,0,null,b,null))
return a},
dF(a,b,c,d){return new A.cC(b,!0,a,d,"Index out of range")},
fR(a){return new A.c2(a)},
hW(a){return new A.d3(a)},
hQ(a){return new A.bY(a)},
M(a){return new A.cz(a)},
cB(a,b){return new A.dE(a,b)},
jD(a,b,c){var t,s
if(A.h8(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.f([],u.s)
B.c.n($.a5,a)
try{A.l6(a,t)}finally{if(0>=$.a5.length)return A.b($.a5,-1)
$.a5.pop()}s=A.fK(b,u.R.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
fz(a,b,c){var t,s
if(A.h8(a))return b+"..."+c
t=new A.aV(b)
B.c.n($.a5,a)
try{s=t
s.a=A.fK(s.a,a,", ")}finally{if(0>=$.a5.length)return A.b($.a5,-1)
$.a5.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
l6(a,b){var t,s,r,q,p,o,n,m=a.gq(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.l())return
t=A.l(m.gm())
B.c.n(b,t)
l+=t.length+2;++k}if(!m.l()){if(k<=5)return
if(0>=b.length)return A.b(b,-1)
s=b.pop()
if(0>=b.length)return A.b(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.l()){if(k<=4){B.c.n(b,A.l(q))
return}s=A.l(q)
if(0>=b.length)return A.b(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.l();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2;--k}B.c.n(b,"...")
return}}r=A.l(q)
s=A.l(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.c.n(b,n)
B.c.n(b,r)
B.c.n(b,s)},
dS(a,b,c,d){var t
if(B.i===c){t=B.a.gv(a)
b=J.a9(b)
return A.e6(A.ap(A.ap($.dl(),t),b))}if(B.i===d){t=B.a.gv(a)
b=J.a9(b)
c=J.a9(c)
return A.e6(A.ap(A.ap(A.ap($.dl(),t),b),c))}t=B.a.gv(a)
b=J.a9(b)
c=J.a9(c)
d=J.a9(d)
d=A.e6(A.ap(A.ap(A.ap(A.ap($.dl(),t),b),c),d))
return d},
jM(a){var t,s,r=$.dl()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.ae)(a),++s)r=A.ap(r,J.a9(a[s]))
return A.e6(r)},
I:function I(a,b,c){this.a=a
this.b=b
this.c=c},
ei:function ei(){},
ej:function ej(){},
fj:function fj(a){this.a=a},
dQ:function dQ(a,b){this.a=a
this.b=b},
aj:function aj(a,b,c){this.a=a
this.b=b
this.c=c},
dv:function dv(){},
dw:function dw(){},
aJ:function aJ(a){this.a=a},
em:function em(){},
y:function y(){},
cu:function cu(a){this.a=a},
c_:function c_(){},
ab:function ab(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bS:function bS(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cC:function cC(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cM:function cM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
c2:function c2(a){this.a=a},
d3:function d3(a){this.a=a},
bY:function bY(a){this.a=a},
cz:function cz(a){this.a=a},
cN:function cN(){},
bX:function bX(){},
en:function en(a){this.a=a},
dE:function dE(a,b){this.a=a
this.b=b},
cD:function cD(){},
i:function i(){},
V:function V(a,b,c){this.a=a
this.b=b
this.$ti=c},
aR:function aR(){},
v:function v(){},
aV:function aV(a){this.a=a},
r(a){return B.c.a7(a,$.bp(),new A.dm(),u._)},
O(a,b){var t=a.gaH(0),s=b.gaH(0),r=a.a?a.O(0):a,q=b.a?b.O(0):b,p=$.hg()
return t*s*r.a2(0,p).a9(0,q).T(0,q.a2(0,p)).a8(0)},
b6(a){return J.hj(a,0,new A.dn(),u.S)},
ja(a,b,c,d,e){return A.e(d)-A.e(b)-A.e(a)-A.e(e)-A.e(c)},
jm(a,b){return A.e(b)*A.e(a)},
ji(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.f([a,100],t)
t=A.f([b],t)
t=A.O(A.r(s),A.r(t))}else t=null
return t},
ho(a,b,c,d){var t,s
A.e(c)
A.e(d)
A.e(a)
A.e(b)
if(c>0&&a>0&&b>0){t=u.t
s=A.f([10,d,d],t)
t=A.f([c,a,b],t)
t=A.O(A.r(s),A.r(t))}else t=null
return t},
jc(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.f([a,1000],t)
t=A.f([b],t)
t=A.O(A.r(s),A.r(t))}else t=null
return t},
jo(a,b){var t=B.a.F(A.e(b),A.e(a))+1
if(!(t>=0&&t<3))return A.b(B.w,t)
return B.w[t]},
jk(a,b,c,d,e,f,g,h,i){var t,s
A.e(b)
A.e(a)
A.e(f)
A.e(d)
A.e(e)
A.e(g)
A.e(c)
A.e(h)
t=u.t
s=A.O(A.r(A.f([b,1e5-c,a+f,A.e(i)],t)).Z(0,A.r(A.f([b,1e5,a,h],t))).Z(0,A.r(A.f([b,1e5,d,e],t))).Z(0,A.r(A.f([g,1e8],t))),A.d7(1e8))
return new A.cd(s>0?"keep":"sell",s)},
j9(a,b,c,d,e){var t,s,r,q,p,o=A.a3(e),n=o.i("a(1)")
o=o.i("am<1,a>")
t=A.b6(new A.am(e,n.a(new A.dp()),o))
s=A.b6(new A.am(e,n.a(new A.dq()),o))
o=A.b6(new A.am(e,n.a(new A.dr()),o))
n=t>0
if(n){r=u.t
q=A.f([c,100],r)
r=A.f([t],r)
r=A.O(A.r(q),A.r(r))}else r=null
q=A.ho(a,c,d,t)
if(n){n=u.t
p=A.f([b,1000],n)
n=A.f([t],n)
n=A.O(A.r(p),A.r(n))}else n=null
return new A.ci([o,n,q,r,s,s-b,t])},
jl(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.f([a,1000],t)
t=A.f([b],t)
t=A.O(A.r(s),A.r(t))}else t=null
return t},
jj(a,b,c,d){var t,s
A.e(d)
A.e(b)
A.e(c)
A.e(a)
if(a>0){t=u.t
s=A.f([d,b,c],t)
t=A.f([1000,a],t)
t=A.O(A.r(s),A.r(t))}else t=null
return t},
jh(a,b,c,d){var t,s
A.e(b)
A.e(a)
A.e(d)
t=u.t
s=A.f([A.e(c)-a,d],t)
t=A.f([10],t)
return b+A.O(A.r(s),A.r(t))},
jb(a,b,c,d){var t,s
A.j(d)
A.e(a)
A.e(c)
A.e(b)
t=A.aH(d,a)
s=A.aH(d,c-b)
return new A.cf(A.aH(d,c),s,t)},
jf(a,b){var t
A.e(b)
A.e(a)
if(a>0)t=B.a.T(b>0?b:0,a)
else t=null
return t},
j8(a,b){var t=u.t,s=A.f([A.e(b),A.e(a)],t)
t=A.f([1000],t)
return A.O(A.r(s),A.r(t))},
jd(a,b,c){var t,s,r,q
A.e(a)
A.e(b)
A.e(c)
t=b-a
s=a>0
if(s){r=u.t
q=A.f([t,1000],r)
r=A.f([a],r)
r=A.O(A.r(q),A.r(r))}else r=null
if(s&&c>0){s=u.t
q=A.f([t,365,100],s)
s=A.f([a,c],s)
s=A.O(A.r(q),A.r(s))}else s=null
return new A.cg(t,r,s)},
jp(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.b6(b)
if(e<=0||B.c.ae(b,new A.ds()))return null
t=a<0?-1:1
s=Math.abs(a)
r=A.d7(s)
q=A.d7(e)
p=u.t
o=A.f([],p)
n=A.f([],p)
for(m=b.length,l=q.c===0,k=q.a,j=0;j<b.length;b.length===m||(0,A.ae)(b),++j){i=r.a2(0,A.d7(b[j]))
if(l)A.L(B.l)
B.c.n(o,i.an(q).a8(0))
h=i.aU(q)
if(h.a)h=k?h.Z(0,q):h.a9(0,q)
B.c.n(n,h.a8(0))}m=A.f([],p)
for(g=0;g<b.length;++g)m.push(g)
B.c.aj(m,new A.dt(n))
f=s-A.b6(o)
for(g=0;g<f;++g){if(!(g<m.length))return A.b(m,g)
s=m[g]
if(!(s<o.length))return A.b(o,s)
B.c.t(o,s,o[s]+1)}s=A.f([],p)
for(p=o.length,j=0;j<o.length;o.length===p||(0,A.ae)(o),++j)s.push(o[j]*t)
return s},
hp(a,b){var t
A.j(b)
A.J(a)
if(a==null)t=new A.bi(null,null,!1)
else{t=A.aH(b,a)
t=new A.bi(A.aH(b,a+1),t,!0)}return t},
jn(a,b,c){A.j(c)
A.j(b)
A.J(a)
return a==null||B.d.F(c,A.aH(b,a))<=0},
jq(a,b,c){var t,s,r,q=u.c5,p=A.fC(new A.aQ(a,q),q.i("i.E")),o=p.length<7,n=A.b6(p)
q=p.length
if(q<3||n<=0)return new A.bj([null,null,o,"none"])
t=c*q-n
q=u.t
s=A.f([n],q)
r=A.f([p.length],q)
r=A.O(A.r(s),A.r(r))
s=A.f([t,1000],q)
q=A.f([n],q)
q=A.O(A.r(s),A.r(q))
if(Math.abs(t)*100>=n*b)s=t<0?"low":"high"
else s="none"
return new A.bj([r,q,o,s])},
je(a,b,c,d,e){var t
A.e(a)
A.J(b)
A.J(c)
A.J(e)
A.J(d)
if(!(b!=null&&a>b))t=c!=null&&e!=null&&d!=null&&c*e*1e6<a*d*9290304
else t=!0
return t},
js(a,b,c,d){var t
A.e(c)
A.J(d)
A.e(b)
A.e(a)
t=!1
if(d!=null)if(c>=a)t=c>=(d<1?1:d)*b
return t},
aH(a,b){return B.d.C(A.Y(a+"T00:00:00Z").a3(A.ht(b,0,0).a).a1(),0,10)},
j7(a,b){A.j(b)
return B.a.u(A.Y(A.j(a)+"T00:00:00Z").b0(A.Y(b+"T00:00:00Z")).a,864e8)},
jg(a){var t=(A.e(a)+21600)*1000
if(t<-864e13||t>864e13)A.L(A.T(t,-864e13,864e13,"millisecondsSinceEpoch",null))
return B.d.C(new A.aj(t,0,!0).a1(),0,10)},
jr(a,b){A.e(b)
A.e(a)
return b>a?b:a},
dm:function dm(){},
dn:function dn(){},
dp:function dp(){},
dq:function dq(){},
dr:function dr(){},
ds:function ds(){},
dt:function dt(a){this.a=a},
d1(a,b,c){var t,s,r=u.g.a(a.h(0,b))
if(r==null)r=B.e
t=u.P
r=J.bq(r,t)
s=r.$ti
return A.hw(new A.a1(r,s.i("w(m.E)").a(new A.e7(c)),s.i("a1<m.E>")),t)},
hS(a,b){var t,s,r,q,p=null,o="name",n=b.h(0,"about")
if(n==null)return p
t=A.d1(a,"batches",n)
if(t!=null){s=A.d1(a,"units",t.h(0,"unit_id"))
s=s==null?p:s.h(0,o)
return A.l(s==null?t.h(0,o):s)}r=A.d1(a,"animals",n)
if(r!=null){s=A.B(r.h(0,o))
if(s==null){s="\u099f\u09cd\u09af\u09be\u0997 "+A.t(A.l(r.h(0,"tag")),p)
q="Tag "+A.l(r.h(0,"tag"))
s=$.d?s:q}return s}s=A.d1(a,"units",n)
if(s==null)s=A.d1(a,"items",n)
return A.B(s==null?p:s.h(0,o))},
fL(a,b){var t,s,r,q=null,p="due_on",o=A.J(b.h(0,"n")),n=A.hS(a,b),m=new A.e8()
switch(b.h(0,"kind")){case"daily":t=new A.n("ui/note-pencil",m.$2($.d?"\u0986\u099c\u0995\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09bf\u0996\u09c1\u09a8":"write today",n),q)
break
case"missing":t=o===1
if(t){s=A.aU(A.j(b.h(0,p)))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.aU(A.j(b.h(0,p)))+" is not written"
s=$.d?s:r}else{o.toString
s=A.t(A.x(o),q)+" \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.fJ(o)+" not written"
s=$.d?s:r}s=m.$2(s,n)
if(t)t=q
else{t=A.aU(A.j(b.h(0,p)))+" \u09a5\u09c7\u0995\u09c7"
r="since "+A.aU(A.j(b.h(0,p)))
t=$.d?t:r}t=new A.n("ui/calendar-blank",s,t)
break
case"weigh":t=new A.n("farm/weigh",m.$2($.d?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8":"time to weigh",n),q)
break
case"milk":if(J.q(b.h(0,"task"),"milk:am"))t=$.d?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the morning milk"
else t=$.d?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the evening milk"
o.toString
s=A.t(A.x(o),q)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0 \u09a6\u09c1\u09a7\u09c7"
r=o===1?"1 cow in milk":A.t(A.x(o),q)+" cows in milk"
t=new A.n("farm/milk-can",t,$.d?s:r)
break
case"feed_low":t=A.l(n)
if(o===0){s=t+" \u09b6\u09c7\u09b7"
t+=" has run out"
r=$.d
if(r)t=s
s=r}else{o.toString
s=t+" \u0986\u09b0 "+A.t(A.x(o),q)+" \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7"
t=t+" lasts "+A.fJ(o)
r=$.d
if(r)t=s
s=r}t=new A.n("farm/feed-sack",t,s?"\u0997\u09a4 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09a7\u09b0\u09c7":"at the use of the last 7 days")
break
case"hold_ends":t=A.f([],u.m)
for(s=u.j,r=J.ag(s.a(b.h(0,"what")));r.l();)t.push(B.d4.h(0,r.gm()))
t=B.c.V(t," \u0993 ")+" \u0986\u099c \u09a5\u09c7\u0995\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7"
s=J.j3(s.a(b.h(0,"what"))," and ")+" may be sold from today"
t=m.$2($.d?t:s,n)
t=new A.n("farm/vial",t,$.d?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"The withdrawal period is over")
break
default:t=new A.n("ui/check-circle",A.l(b.h(0,"title")),n)
break}return t},
jZ(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.j(a.h(0,"today")),g=A.f([],u.D)
for(t=h+"T00:00:00Z",s=u.N,r=u.z,q=0;q<b;++q){p=B.d.C(A.Y(t).a3(864e8*q).a1(),0,10)
o=A.hC(s,r)
o.U(0,a)
o.t(0,"today",p)
for(n=A.fM(o),m=n.length,l=0;l<n.length;n.length===m||(0,A.ae)(n),++l){k=n[l]
if(!J.q(k.h(0,"due_on"),p)||J.q(k.h(0,"kind"),"missing")||J.q(k.h(0,"kind"),"feed_low"))continue
j=A.l(k.h(0,"task"))
i=A.B(k.h(0,"time"))
if(i==null)i="09:00"
B.c.n(g,new A.ch([p,j+"@"+p,i,A.fL(o,k).b]))}}B.c.aj(g,new A.e1())
return A.k7(g,0,A.lH(60,"count",u.S),u.U).bX(0)},
lP(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="dead",f="culled",e="feed_g",d="eggs",c="milk_ml",b="cost_p",a="income_p",a0=u.c.a(a1.h(0,"day"))
if(a0==null)a0=B.k
t=u.f
s=t.a(a1.h(0,"farm")).h(0,"settings")
r=new A.c0(t.b(s)?s:B.k)
q=new A.fn(a0)
p=A.fM(a1)
s=A.jZ(a1,2)
o=A.a3(s)
n=o.i("w(1)").a(new A.fm(a1))
m=u.s
t=A.f([A.l(t.a(a1.h(0,"farm")).h(0,"name"))+", "+A.aU(A.j(a1.h(0,"today")))],m)
l=q.$1(g)
k=q.$1(f)
if(typeof l!=="number")return l.a9()
if(typeof k!=="number")return A.fq(k)
if(l+k>0){l=A.t(A.x(q.$1(g)),h)
k=q.$1(f)
if(typeof k!=="number")return k.S()
k=k>0?", \u09ac\u09be\u09a4\u09bf\u09b2 "+A.t(A.x(q.$1(f)),h)+"\u099f\u09bf":""
k="\u09ae\u09b0\u09c7\u099b\u09c7 "+l+"\u099f\u09bf"+k
l=A.t(A.x(q.$1(g)),h)
j=q.$1(f)
if(typeof j!=="number")return j.S()
j=j>0?", culled "+A.t(A.x(q.$1(f)),h):""
j="Died "+l+j
t.push($.d?k:j)}l=q.$1(e)
if(typeof l!=="number")return l.S()
if(l>0){l="\u0996\u09be\u09a6\u09cd\u09af "+r.aB(q.$1(e))
k="Feed "+r.aB(q.$1(e))
t.push($.d?l:k)}l=q.$1(d)
if(typeof l!=="number")return l.S()
if(l>0){l="\u09a1\u09bf\u09ae "+r.ag(q.$1(d))
k="Eggs "+r.ag(q.$1(d))
t.push($.d?l:k)}l=q.$1(c)
if(typeof l!=="number")return l.S()
if(l>0){l="\u09a6\u09c1\u09a7 "+A.bg(q.$1(c))
k="Milk "+A.bg(q.$1(c))
t.push($.d?l:k)}l=q.$1(b)
if(typeof l!=="number")return l.S()
if(l>0){l="\u0996\u09b0\u099a "+A.bW(q.$1(b),!0)
k="Costs "+A.bW(q.$1(b),!0)
t.push($.d?l:k)}l=q.$1(a)
if(typeof l!=="number")return l.S()
if(l>0){l="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.bW(q.$1(a),!0)
k="Sales "+A.bW(q.$1(a),!0)
t.push($.d?l:k)}if(p.length!==0){l=A.f([$.d?"\u0986\u099c \u09ac\u09be\u0995\u09bf:":"Still open:"],m)
for(k=p.length,i=0;i<p.length;p.length===k||(0,A.ae)(p),++i)l.push("\u2022 "+A.fL(a1,p[i]).b)
B.c.U(t,l)}if(!new A.a1(s,n,o.i("a1<1>")).gA(0)){m=A.f([$.d?"\u0995\u09be\u09b2:":"Tomorrow:"],m)
for(s=B.c.gq(s),o=new A.ar(s,n,o.i("ar<1>"));o.l();)m.push("\u2022 "+s.gm().a[3])
B.c.U(t,m)}return B.c.V(t,"\n")},
e7:function e7(a){this.a=a},
e8:function e8(){},
e1:function e1(){},
fn:function fn(a){this.a=a},
fm:function fm(a){this.a=a},
jB(b2,b3,b4){var t,s,r,q,p,o,n=null,m="ui/note-pencil",l="culled",k="water_ml",j="temp_c10",i="weights",h="name",g="ui/hand-coins",f="birds",e="price_p",d="ui/lock-key",c="farm/milk-can",b="cows",a="kind",a0="amount_p",a1="from",a2="owner",a3="farm/feed-sack",a4="farm/shed",a5="ui/calendar-check",a6="ui/users-three",a7=new A.dC(b2),a8=new A.dB(b4),a9=u.f,b0=a9.a(b2.h(0,"farm")).h(0,"settings"),b1=new A.c0(a9.b(b0)?b0:B.k)
b0=b4.h(0,"batch_id")
if(b0==null)b0=b4.h(0,"animal_id")
t=A.hS(b2,A.a0(["about",b0==null?b4.h(0,"unit_id"):b0],u.N,u.z))
s=new A.dy()
r=new A.dA(b4,a8)
switch(b3){case"batch.daily":b0=$.d?"\u09a6\u09c8\u09a8\u09bf\u0995 \u09b9\u09bf\u09b8\u09be\u09ac":"Daily entry"
q="\u09ae\u09b0\u09c7\u099b\u09c7 "+A.t(A.x(a8.$1("dead")),n)
p=A.t(A.x(a8.$1("dead")),n)+" died"
q=A.f([t,$.d?q:p],u.m)
p=a8.$1(l)
if(typeof p!=="number")return p.S()
if(p>0){p="\u09ac\u09be\u09a4\u09bf\u09b2 "+A.t(A.x(a8.$1(l)),n)
o=A.t(A.x(a8.$1(l)),n)+" culled"
q.push($.d?p:o)}p=u.g.a(b4.h(0,"feed"))
a9=J.bq(p==null?B.e:p,a9)
p=a9.$ti
a9=new A.C(a9,a9.gj(0),p.i("C<m.E>"))
p=p.i("m.E")
while(a9.l()){o=a9.d
q.push(b1.aB(A.e((o==null?p.a(o):o).h(0,"g"))))}if(b4.h(0,k)!=null)q.push(A.bg(a8.$1(k)))
if(b4.h(0,j)!=null)q.push(A.cZ(a8.$1(j),1,n)+"\xb0")
a9=new A.n(m,b0,s.$1(q))
break
case"batch.weigh":a9=$.d?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"Weighing"
b0=A.f([t],u.m)
q=u.j
if(q.b(b4.h(0,i))){p=A.t(A.x(J.a6(q.a(b4.h(0,i)))),n)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf"
q=""+J.a6(q.a(b4.h(0,i)))+" birds"
b0.push($.d?p:q)}a9=new A.n("farm/weigh",a9,s.$1(b0))
break
case"batch.place":a9=$.d?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be":"New chicks"
b0=a7.$2("units",b4.h(0,"unit_id"))
q=A.B(b4.h(0,h))
p=A.t(A.x(a8.$1("bought")),n)+"\u099f\u09bf"
o=A.t(A.x(a8.$1("bought")),n)
a9=new A.n("farm/chick",a9,s.$1(A.f([b0,q,$.d?p:o],u.m)))
break
case"batch.sell":a9=$.d?"\u09ae\u09c1\u09b0\u0997\u09bf \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Birds sold"
b0=A.t(A.x(a8.$1(f)),n)+"\u099f\u09bf"
q=A.t(A.x(a8.$1(f)),n)+" birds"
b0=$.d?b0:q
b0=new A.n(g,a9,s.$1(A.f([t,b0,A.fQ(a8.$1("weight_g")),r.$1(e)],u.m)))
a9=b0
break
case"batch.move":a9=$.d?"\u09ae\u09c1\u09b0\u0997\u09bf \u09b8\u09b0\u09be\u09a8\u09cb":"Birds moved"
b0=A.t(A.x(a8.$1(f)),n)+"\u099f\u09bf"
q=A.t(A.x(a8.$1(f)),n)
a9=new A.n("ui/truck",a9,s.$1(A.f([t,$.d?b0:q],u.m)))
break
case"batch.close":a9=new A.n(d,$.d?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7":"Batch closed",t)
break
case"eggs.collect":a9=$.d?"\u09a1\u09bf\u09ae \u09a4\u09cb\u09b2\u09be":"Eggs collected"
b0=a8.$1("good")
q=a8.$1("cracked")
if(typeof b0!=="number")return b0.a9()
if(typeof q!=="number")return A.fq(q)
p=a8.$1("small")
if(typeof p!=="number")return A.fq(p)
o=a8.$1("dirty")
if(typeof o!=="number")return A.fq(o)
o=new A.n("farm/egg",a9,s.$1(A.f([t,b1.ag(b0+q+p+o)],u.m)))
a9=o
break
case"eggs.out":a9=$.d?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09be \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0":"Eggs sold or used"
a9=new A.n("farm/egg-tray",a9,s.$1(A.f([t,r.$1(e)],u.m)))
break
case"milk.record":if(J.q(b4.h(0,"session"),"pm"))a9=$.d?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Evening milk"
else a9=$.d?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Morning milk"
b0=A.f([],u.m)
q=u.j
if(q.b(b4.h(0,b))){p=A.t(A.x(J.a6(q.a(b4.h(0,b)))),n)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0"
q=""+J.a6(q.a(b4.h(0,b)))+" cows"
b0.push($.d?p:q)}q=u.g.a(b4.h(0,b))
if(q==null)q=B.e
b0.push(A.bg(J.hj(q,a8.$1("total_ml"),new A.dx(),u.S)))
b0=new A.n(c,a9,s.$1(b0))
a9=b0
break
case"milk.use":a9=$.d?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0":"Milk used"
a9=new A.n(c,a9,A.bg(a8.$1("ml")))
break
case"milk.sell":a9=$.d?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Milk sold"
a9=new A.n(g,a9,s.$1(A.f([A.bg(a8.$1("ml")),r.$1(e)],u.m)))
break
case"milk.order":a9=new A.n("ui/list-checks",$.d?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u0995\u09cd\u09b0\u09ae \u09ac\u09a6\u09b2":"Order of milking changed",n)
break
case"expense.add":a9=$.d?"\u0996\u09b0\u099a":"Expense"
a9=new A.n(g,a9,s.$1(A.f([A.hE(A.l(b4.h(0,a))),r.$1(a0),t,A.B(b4.h(0,"note"))],u.m)))
break
case"purse.move":if(J.q(b4.h(0,a1),a2))a9=$.d?"\u099f\u09be\u0995\u09be \u099c\u09ae\u09be":"Money put in"
else if(J.q(b4.h(0,"to"),a2))a9=$.d?"\u09ae\u09be\u09b2\u09bf\u0995 \u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8":"Taken out by the owner"
else a9=$.d?"\u099f\u09be\u0995\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Money moved"
b0=A.f([r.$1(a0)],u.m)
if(!J.q(b4.h(0,a1),a2))b0.push(A.fD(A.l(b4.h(0,a1))))
if(!J.q(b4.h(0,"to"),a2))b0.push(A.fD(A.l(b4.h(0,"to"))))
b0.push(A.B(b4.h(0,"note")))
a9=new A.n("ui/wallet",a9,s.$1(b0))
break
case"stock.buy":a9=$.d?"\u0995\u09c7\u09a8\u09be":"Bought"
b0=A.f([a7.$2("items",b4.h(0,"item_id"))],u.m)
q=a8.$1("qty")
if(typeof q!=="number")return q.S()
if(q>0)b0.push(A.fQ(a8.$1("qty")))
b0.push(r.$1("cost_p"))
a9=new A.n(a3,a9,s.$1(b0))
break
case"debt.pay":a9=$.d?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Debt paid"
a9=new A.n("ui/coins",a9,s.$1(A.f([a7.$2("parties",b4.h(0,"party_id")),r.$1(a0)],u.m)))
break
case"animal.save":a9=$.d?"\u09aa\u09b6\u09c1\u09b0 \u09a4\u09a5\u09cd\u09af":"Animal"
b0=b4.h(0,h)
if(b0==null)b0=b4.h(0,"tag")
a9=new A.n("farm/ear-tag",a9,A.l(b0==null?"":b0))
break
case"treatment.save":a9=$.d?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
a9=new A.n("farm/syringe",a9,s.$1(A.f([t,A.B(b4.h(0,"medicine"))],u.m)))
break
case"unit.save":a9=$.d?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0997\u09cb\u09af\u09bc\u09be\u09b2":"Shed or barn"
a9=new A.n(a4,a9,A.B(b4.h(0,h)))
break
case"unit.state":a9=$.d?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"State of a shed"
a9=new A.n(a4,a9,s.$1(A.f([a7.$2("units",b4.h(0,"id")),A.hR(A.l(b4.h(0,"state")))],u.m)))
break
case"item.save":a9=$.d?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing in store"
a9=new A.n(a3,a9,A.B(b4.h(0,h)))
break
case"party.save":a9=$.d?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
a9=new A.n("ui/handshake",a9,A.B(b4.h(0,h)))
break
case"farm.save":a9=$.d?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c7\u099f\u09bf\u0982":"Settings of the farm"
a9=new A.n("ui/gear-six",a9,A.B(b4.h(0,h)))
break
case"task.save":a9=$.d?"\u09a8\u09bf\u099c\u09c7\u09b0 \u0995\u09be\u099c":"Own task"
a9=new A.n(a5,a9,A.B(b4.h(0,"title")))
break
case"task.mark":if(J.q(b4.h(0,"state"),"done"))a9=$.d?"\u0995\u09be\u099c \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Task done"
else a9=$.d?"\u0995\u09be\u099c \u09aa\u09b0\u09c7 \u09b0\u09be\u0996\u09be":"Task put off"
a9=new A.n("ui/check-circle",a9,typeof b4.h(0,"due_on")=="string"?A.aU(A.j(b4.h(0,"due_on"))):n)
break
case"task.end":a9=new A.n(a5,$.d?"\u0995\u09be\u099c \u09ac\u09be\u09a6":"Task ended",n)
break
case"file.add":a9=J.q(b4.h(0,a),"voice")?"ui/microphone":"ui/camera"
if(J.q(b4.h(0,a),"voice"))b0=$.d?"\u0995\u09a5\u09be\u09b0 \u09a8\u09cb\u099f":"Spoken note"
else b0=$.d?"\u099b\u09ac\u09bf":"Photo"
b0=new A.n(a9,b0,t)
a9=b0
break
case"file.remove":a9=new A.n("ui/trash",$.d?"\u099b\u09ac\u09bf \u09ac\u09be \u0995\u09a5\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Photo or note taken away",n)
break
case"person.save":a9=$.d?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a4\u09a5\u09cd\u09af":"Person"
a9=new A.n(a6,a9,A.B(b4.h(0,h)))
break
case"person.stop":a9=new A.n(a6,$.d?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09aa\u09cd\u09b0\u09ac\u09c7\u09b6 \u09ac\u09a8\u09cd\u09a7":"Access ended",n)
break
case"person.pin":a9=new A.n(d,$.d?"\u09a8\u09a4\u09c1\u09a8 PIN":"New PIN",n)
break
case"phone.remove":a9=new A.n("ui/device-mobile",$.d?"\u09ab\u09cb\u09a8 \u09ac\u09be\u09a6":"Phone removed",n)
break
case"review.decide":a9=new A.n("ui/check",$.d?"\u09b8\u09bf\u09a6\u09cd\u09a7\u09be\u09a8\u09cd\u09a4":"Decision",n)
break
case"entry.correct":a9=$.d?"\u09ad\u09c1\u09b2 \u09a0\u09bf\u0995 \u0995\u09b0\u09be":"Correction"
a9=new A.n("ui/pencil-simple-line",a9,A.B(b4.h(0,"reason")))
break
default:a9=new A.n(m,$.d?"\u09b2\u09c7\u0996\u09be":"Entry",t)
break}return a9},
hE(a){var t
switch(a){case"medicine":t=$.d?"\u0993\u09b7\u09c1\u09a7":"Medicine"
break
case"litter":t=$.d?"\u09b2\u09bf\u099f\u09be\u09b0":"Litter"
break
case"labour":t=$.d?"\u09ae\u099c\u09c1\u09b0\u09bf":"Wages"
break
case"transport":t=$.d?"\u09aa\u09b0\u09bf\u09ac\u09b9\u09a8":"Transport"
break
case"power":t=$.d?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce":"Electricity"
break
case"rent":t=$.d?"\u09ad\u09be\u09a1\u09bc\u09be":"Rent"
break
case"repair":t=$.d?"\u09ae\u09c7\u09b0\u09be\u09ae\u09a4":"Repair"
break
case"fuel":t=$.d?"\u099c\u09cd\u09ac\u09be\u09b2\u09be\u09a8\u09bf":"Fuel"
break
case"vet":t=$.d?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
case"chick":t=$.d?"\u09ac\u09be\u099a\u09cd\u099a\u09be":"Chicks"
break
case"feed":t=$.d?"\u0996\u09be\u09a6\u09cd\u09af":"Feed"
break
case"before":t=$.d?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0":"Before the app"
break
case"moved":t=$.d?"\u09b8\u09cd\u09a5\u09be\u09a8\u09be\u09a8\u09cd\u09a4\u09b0":"Moved"
break
default:t=$.d?"\u0985\u09a8\u09cd\u09af\u09be\u09a8\u09cd\u09af":"Other"
break}return t},
fD(a){var t
switch(a){case"cash":t=$.d?"\u09b9\u09be\u09a4\u09c7 \u09a8\u0997\u09a6":"Cash in hand"
break
case"bkash":t=$.d?"\u09ac\u09bf\u0995\u09be\u09b6":"bKash"
break
case"nagad":t=$.d?"\u09a8\u0997\u09a6 \u09ae\u09cb\u09ac\u09be\u0987\u09b2":"Nagad mobile"
break
default:t=$.d?"\u09ac\u09cd\u09af\u09be\u0982\u0995":"Bank"
break}return t},
hR(a){var t
switch(a){case"running":t=$.d?"\u09ae\u09c1\u09b0\u0997\u09bf \u0986\u099b\u09c7":"In use"
break
case"cleaning":t=$.d?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u099a\u09b2\u099b\u09c7":"Being cleaned"
break
case"resting":t=$.d?"\u09ac\u09bf\u09b0\u09a4\u09bf \u099a\u09b2\u099b\u09c7":"Resting"
break
case"ready":t=$.d?"\u09a4\u09c8\u09b0\u09bf":"Ready"
break
default:t=$.d?"\u0996\u09be\u09b2\u09bf":"Empty"
break}return t},
k2(a){var t
switch(a){case"calf":t=$.d?"\u09ac\u09be\u099b\u09c1\u09b0":"Calf"
break
case"heifer":t=$.d?"\u09ac\u0995\u09a8\u09be":"Heifer"
break
case"served":t=$.d?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
break
case"pregnant":t=$.d?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"milking":t=$.d?"\u09a6\u09c1\u09a7\u09c7":"In milk"
break
case"dry":t=$.d?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09a8\u09cb":"Dry"
break
case"bull":t=$.d?"\u09b7\u09be\u0981\u09a1\u09bc":"Bull"
break
case"sold":t=$.d?"\u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Sold"
break
case"dead":t=$.d?"\u09ae\u09c3\u09a4":"Dead"
break
default:t=$.d?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break}return t},
k3(a){var t
switch(a){case"owner":t=$.d?"\u09ae\u09be\u09b2\u09bf\u0995":"Owner"
break
case"manager":t=$.d?"\u09ae\u09cd\u09af\u09be\u09a8\u09c7\u099c\u09be\u09b0":"Manager"
break
case"worker":t=$.d?"\u0995\u09b0\u09cd\u09ae\u09c0":"Worker"
break
case"vet":t=$.d?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
default:t=$.d?"\u09b9\u09bf\u09b8\u09be\u09ac\u09b0\u0995\u09cd\u09b7\u0995":"Accountant"
break}return t},
dC:function dC(a){this.a=a},
dD:function dD(a){this.a=a},
dB:function dB(a){this.a=a},
dy:function dy(){},
dz:function dz(){},
dA:function dA(a,b){this.a=a
this.b=b},
dx:function dx(){},
t(a,b){var t=$.d
return t?A.hb(a,A.aT("[0-9]"),u.A.a(u.M.a(new A.e2())),null):a},
k0(a){var t=A.hb(a,A.aT("[\u09e6-\u09ef]"),u.A.a(u.M.a(new A.e4())),null),s=A.aT("[,\\s]"),r=A.m7(t,s,"")
t=A.aT("^\\d{1,15}$")
return t.b.test(r)?A.b2(r):null},
x(a){var t,s,r=""+Math.abs(a),q=r.length
if(q<=3)return(a<0?"\u2212":"")+r
q-=3
t=A.hb(B.d.C(r,0,q),A.aT("(\\d)(?=(\\d\\d)+$)"),u.A.a(u.M.a(new A.e3())),null)
s=a<0?"\u2212":""
return s+t+","+B.d.a5(r,q)},
cZ(a,b,c){var t,s,r,q=[1,10,100,1000]
if(!(b>=0&&b<q.length))return A.b(q,b)
t=q[b]
s=Math.abs(a)
r=b===0?"":"."+B.d.b9(B.a.k(B.a.p(s,t)),b,"0")
q=a<0?"\u2212":""
return A.t(q+A.x(B.a.T(s,t))+r,c)},
bW(a,b){var t=b&&B.a.p(a,100)===0,s=Math.abs(a),r=t?A.t(A.x(B.a.u(s,100)),null):A.cZ(s,2,null)
return(a<0?"\u2212":"")+"\u09f3"+r},
fJ(a){var t=A.t(A.x(a),null)+" \u09a6\u09bf\u09a8",s=a===1?"1 day":A.t(A.x(a),null)+" days"
return $.d?t:s},
aU(a){var t,s,r,q=A.Y(a),p=A.fF(q)-1
if(!(p>=0&&p<12))return A.b(B.t,p)
t=B.t[p]
p=A.t(""+A.fE(q),null)
s=t.a
r=t.b
s=$.d?s:r
return p+" "+s},
k1(a,b){var t
switch(B.a.u(A.Y(b+"T00:00:00Z").b0(A.Y(a+"T00:00:00Z")).a,864e8)){case 0:t=$.d?"\u0986\u099c":"Today"
break
case 1:t=$.d?"\u0997\u09a4\u0995\u09be\u09b2":"Yesterday"
break
case-1:t=$.d?"\u0986\u0997\u09be\u09ae\u09c0\u0995\u09be\u09b2":"Tomorrow"
break
default:t=A.aU(a)
break}return t},
hY(a){var t
switch(a){case"bag":t=$.d?"\u09ac\u09b8\u09cd\u09a4\u09be":"bags"
break
case"mon":t=$.d?"\u09ae\u09a3":"maunds"
break
default:t=$.d?"\u0995\u09c7\u099c\u09bf":"kg"
break}return t},
hX(a){var t
switch(a){case"hali":t=$.d?"\u09b9\u09be\u09b2\u09bf":"hali"
break
case"dozen":t=$.d?"\u09a1\u099c\u09a8":"dozen"
break
case"tray":t=$.d?"\u099f\u09cd\u09b0\u09c7":"trays"
break
default:t=$.d?"\u099f\u09bf":"eggs"
break}return t},
fQ(a){var t=u.t,s=A.f([a],t)
t=A.f([10],t)
t=A.fP(A.O(A.r(s),A.r(t)),2)
s=$.d?"\u0995\u09c7\u099c\u09bf":"kg"
return t+" "+s},
bg(a){var t=u.t,s=A.f([a],t)
t=A.f([100],t)
t=A.fP(A.O(A.r(s),A.r(t)),1)
s=$.d?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return t+" "+s},
fP(a,b){var t=b===1?10:100
if(B.a.p(a,t)===0)return A.t(A.x(B.a.T(a,t)),null)
if(b===2&&B.a.p(a,10)===0)return A.cZ(B.a.u(a,10),1,null)
return A.cZ(a,b,null)},
e2:function e2(){},
e4:function e4(){},
e3:function e3(){},
c0:function c0(a){this.a=a},
bf(a){var t
u.g.a(a)
t=a==null?B.e:a
return J.bq(t,u.P)},
fM(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3="id",a4="batch_id",a5="animal_id",a6=u.P,a7=a6.a(b1.h(0,"me")),a8=u.j.a(a7.h(0,"can")),a9=A.j(b1.h(0,"today")),b0=J.G(a8)
if(!b0.E(a8,"daily"))return A.f([],u.Y)
t=a6.a(b1.h(0,"farm")).h(0,"settings")
s=u.f.b(t)?t:B.k
r=A.bf(b1.h(0,"marks"))
q=A.f([],u.Y)
if(J.q(a6.a(b1.h(0,"farm")).h(0,"mode"),"easy")){p=u.g.a(s.h(0,"extras"))
o=J.hi(p==null?B.e:p,"weigh")}else o=!0
n=new A.e9(r,a9,q)
for(p=A.bf(b1.h(0,"batches")),m=p.$ti,p=new A.C(p,p.gj(0),m.i("C<m.E>")),m=m.i("m.E");p.l();){l=p.d
if(l==null)l=m.a(l)
if(!B.dy.E(0,l.h(0,"state")))continue
k=A.j(l.h(0,a3))
j=A.hU(l,a9)
if(j.length!==0)n.$4$about$n("missing:"+k,B.c.gb4(j),k,j.length)
if(!A.hT(l).E(0,a9)){i=A.B(s.h(0,"time_daily"))
if(i==null)i="07:00"
n.$4$about$time("daily:"+k,a9,k,i)}i=A.B(a6.a(l.h(0,"figures")).h(0,"avg_on"))
l=i==null?A.j(l.h(0,"placed_on")):i
i=A.J(s.h(0,"weigh_days"))
if(i==null)i=7
h=B.d.C(A.Y(l+"T00:00:00Z").a3(864e8*i).a1(),0,10)
if(o){if(h===a9)l=0
else l=h<a9?-1:1
l=l<=0}else l=!1
if(l)n.$3$about("weigh:"+k,h,k)}p=A.bf(b1.h(0,"animals"))
m=p.$ti
g=new A.a1(p,m.i("w(m.E)").a(new A.ea()),m.i("a1<m.E>")).gj(0)
if(g>0)for(p=u.g,f=0;f<2;++f){m={}
l=B.au[f]
m.a=null
m.a=l.a
e=l.b
l=p.a(b1.h(0,"milk"))
l=J.bq(l==null?B.e:l,a6)
if(!l.ae(l,new A.eb(m,a9))){m=m.a
l=A.B(s.h(0,"time_"+m))
if(l==null)l=e
n.$4$n$time("milk:"+m,a9,g,l)}}for(a6=A.bf(b1.h(0,"items")),p=a6.$ti,a6=new A.C(a6,a6.gj(0),p.i("C<m.E>")),p=p.i("m.E");a6.l();){m=a6.d
if(m==null)m=p.a(m)
l=A.e(m.h(0,"in_store"))
i=A.J(m.h(0,"use_per_day"))
if(i==null)i=0
if(i>0)d=B.a.T(l>0?l:0,i)
else d=null
if(J.q(m.h(0,"kind"),"feed")&&d!=null&&d<=3)n.$4$about$n("feed_low:"+A.l(m.h(0,a3)),a9,A.j(m.h(0,a3)),d)}for(a6=A.bf(b1.h(0,"holds")),p=a6.$ti,a6=new A.C(a6,a6.gj(0),p.i("C<m.E>")),m=u.s,p=p.i("m.E"),l=u.N,i=u.z;a6.l();){c=a6.d
if(c==null)c=p.a(c)
b=A.f([],m)
for(f=0;f<3;++f){a=B.cz[f]
a0=a+"_days"
a1=A.J(c.h(0,a0))
if((a1==null?0:a1)>0){a1=A.j(c.h(0,"last_dose_on"))
a1=A.hp(A.J(c.h(0,a0)),a1).a===a9
a0=a1}else a0=!1
if(a0)b.push(a)}if(b.length!==0){a0=A.l(c.h(0,a3))
a1=c.h(0,a4)
n.$4$about$more("hold_ends:"+a0,a9,A.B(a1==null?c.h(0,a5):a1),A.a0(["what",b],l,i))}}for(a6=A.bf(b1.h(0,"tasks")),p=a6.$ti,a6=new A.C(a6,a6.gj(0),p.i("C<m.E>")),p=p.i("m.E"),m=a9+"T00:00:00Z";a6.l();){c=a6.d
if(c==null)c=p.a(c)
if(c.h(0,"for_id")!=null&&!J.q(c.h(0,"for_id"),a7.h(0,a3))&&!b0.E(a8,"accept"))continue
h=A.j(c.h(0,"due_on"))
a2=A.J(c.h(0,"repeat_days"))
if(a2!=null){if(h===a9)b=0
else b=h<a9?-1:1
b=b<0}else b=!1
if(b){b=A.Y(m)
a0=h+"T00:00:00Z"
a1=A.Y(a0)
a1=B.a.T(B.a.u(b.b-a1.b+1000*(b.a-a1.a),864e8),a2)
h=B.d.C(A.Y(a0).a3(864e8*(a1*a2)).a1(),0,10)}if(h===a9)b=0
else b=h<a9?-1:1
if(b<=0){b=A.l(c.h(0,a3))
a0=A.B(c.h(0,"time"))
a1=c.h(0,"unit_id")
if(a1==null)a1=c.h(0,a4)
n.$5$about$more$time("own:"+b,h,A.B(a1==null?c.h(0,a5):a1),A.a0(["title",c.h(0,"title")],l,i),a0)}}B.c.aj(q,new A.ec(new A.ed()))
return q},
hU(a,b){var t,s,r=A.hT(a),q=A.aH(b,-30),p=a.h(0,"counted_from"),o=A.j(p==null?a.h(0,"placed_on"):p)
p=A.f([],u.s)
t=B.d.F(o,q)>0?o:q
for(;;){if(t===b)s=0
else s=t<b?-1:1
if(!(s<0))break
if(!r.E(0,t))p.push(t)
t=B.d.C(A.Y(t+"T00:00:00Z").a3(864e8).a1(),0,10)}return p},
hT(a){var t,s,r,q=A.jI(u.N)
for(t=A.bf(a.h(0,"days")),s=t.$ti,t=new A.C(t,t.gj(0),s.i("C<m.E>")),s=s.i("m.E");t.l();){r=t.d
if(r==null)r=s.a(r)
if(J.q(r.h(0,"written"),!0))q.n(0,A.j(r.h(0,"on")))}return q},
e9:function e9(a,b,c){this.a=a
this.b=b
this.c=c},
ea:function ea(){},
eb:function eb(a,b){this.a=a
this.b=b},
ed:function ed(){},
ec:function ec(a){this.a=a},
dW:function dW(a){this.a=a
this.b=0},
jU(a){var t=$.he()
if(t.b.test(a))return A.f([A.jW(a)],u.v)
t=$.iI()
if(t.b.test(a)){if(!B.d.E(a,t))A.L(A.aw(a.length>10?B.d.C(a,0,10)+"...":a,"alphaNumeric","String does not contain valid ALPHA-NUM character set"))
return A.f([new A.cS(a)],u.v)}t=new A.b7(a)
if(t.ae(t,new A.dY()))return A.f([new A.cT(26),new A.bQ(B.r.b_(a))],u.v)
return A.f([new A.bQ(B.r.b_(a))],u.v)},
jW(a){var t,s,r,q,p,o,n=$.he()
if(!n.b.test(a))throw A.h(A.aw(a.length>10?B.d.C(a,0,10)+"...":a,"numberString","string can only contain digits 0-9"))
n=a.length
t=new Uint8Array(n)
for(s=new A.b7(a),r=u.E,s=new A.C(s,s.gj(0),r.i("C<m.E>")),r=r.i("m.E"),q=0;s.l();q=o){p=s.d
if(p==null)p=r.a(p)
o=q+1
if(!(q<n))return A.b(t,q)
t[q]=p-48}return new A.cU(t)},
dY:function dY(){},
bQ:function bQ(a){this.b=a},
cU:function cU(a){this.a=a},
cS:function cS(a){this.a=a},
dV:function dV(){},
cT:function cT(a){this.a=a},
dZ:function dZ(a,b){this.a=a
this.b=b},
dG:function dG(a,b){this.a=a
this.b=b},
bd:function bd(a,b,c){this.c=a
this.a=b
this.b=c},
fG(a,b){var t,s,r,q,p
for(t=a.a,s=t.length,r=0,q=0;q<t.length;t.length===s||(0,A.ae)(t),++q){p=t[q]
r+=4+p.ga4().aG(b)+p.gM(p)}return r},
e_:function e_(a){this.a=a},
e0(a,b){var t,s,r,q,p,o=a.length,n=0
for(;;){if(!(n<o&&a[n]===0))break;++n}t=o-n
s=t+b
r=new Uint8Array(s)
for(q=0;q<t;++q){p=q+n
if(!(p<o))return A.b(a,p)
p=a[p]
if(!(q<s))return A.b(r,q)
r[q]=p}return new A.cV(r)},
cV:function cV(a){this.a=a},
jT(a,b,c){var t,s,r,q,p,o
if(c<1||c>40)A.L(A.T(c,1,40,"minTypeNumber",null))
t=A.fG(b,1)
s=A.fG(b,10)
r=A.fG(b,27)
for(q=c;q<=40;++q){p=A.hN(q,a)
A:{if(q<10){o=t
break A}if(q<27){o=s
break A}o=r
break A}if(o<=p)return q}throw A.h(new A.dG(r,A.hN(40,a)))},
kG(a,b,c){var t,s,r,q,p,o,n,m,l,k=A.jX(a,b)
for(t=k.length,s=0,r=0;r<t;++r)s+=k[r].b*8
q=new A.dW(new Uint8Array(32))
for(p=0;p<c.length;++p){o=c[p]
q.G(o.ga4().c,4)
q.G(o.gj(o),o.ga4().aG(a))
o.ah(q)}if(q.b+4<=s)q.G(0,4)
n=8-B.a.p(q.b,8)
if(n<8)q.G(0,n)
for(m=0;;m=l){if(q.b>=s)break
l=m+1
q.G((m&1)===0?236:17,8)}return A.kF(q,k)},
kF(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a1.length,d=u.u,c=A.bI(e,null,!1,d),b=a1.length,a=A.bI(b,null,!1,d)
for(t=0,s=0,r=0,q=0;d=a1.length,q<d;++q,t=n){d=a1[q]
p=d.b
o=d.a-p
s=Math.max(s,p)
r=Math.max(r,o)
d=a0.a
n=t+p
m=new Uint8Array(d.subarray(t,A.il(t,n,d.length)))
B.c.t(c,q,m)
B.c.t(a,q,A.kE(m,o))}for(l=0,k=0;k<d;++k)l+=a1[k].a
j=new Uint8Array(l)
for(i=0,k=0;k<s;++k)for(q=0;q<d;++q){if(!(q<e))return A.b(c,q)
m=c[q]
if(k<m.length){h=i+1
g=m[k]
if(!(i>=0&&i<l))return A.b(j,i)
j[i]=g
i=h}}for(k=0;k<r;++k)for(q=0;q<d;++q){if(!(q<b))return A.b(a,q)
f=a[q]
if(k<f.length){h=i+1
e=f[k]
if(!(i>=0&&i<l))return A.b(j,i)
j[i]=e
i=h}}return j},
kE(a,b){var t,s,r,q,p,o=A.kM(b),n=o.a.length-1,m=A.e0(a,n).bT(o),l=new Uint8Array(n)
for(t=m.a,s=t.length,r=0;r<n;++r){q=r+s-n
if(q>=0){if(!(q<s))return A.b(t,q)
p=t[q]}else p=0
if(!(r<n))return A.b(l,r)
l[r]=p}return l},
kM(a){var t,s=u.t,r=A.e0(A.f([1],s),0)
for(t=0;t<a;++t)r=r.bU(A.e0(A.f([1,$.dk()[B.a.p(t,255)]],s),0))
return r},
dX:function dX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
jV(a){var t,s,r,q,p,o,n,m,l,k,j,i=a.c,h=a.a,g=a.b,f=i*i,e=new Uint8Array(f),d=new A.bR(i,h,g,e)
B.h.bN(e,0,f,0)
d.au(0,0)
t=i-7
d.au(t,0)
d.au(0,t)
d.bz()
d.bA()
d.aV(0,!0)
if(h>=7)d.aW(!0)
s=new Uint8Array(f)
B.h.aa(s,0,f,e)
t=A.hM(a,0,s)
r=a.e
if(r==null){r=A.kG(h,g,a.d.a)
a.sbl(r)}t.bu(r)
q=new Uint8Array(f)
for(p=17976931348623157e292,o=0,n=null,m=0;m<8;++m){B.h.aa(q,0,f,s)
l=new A.bR(i,h,g,q)
l.bi(m,e)
k=A.l8(l)
if(k<p){if(n==null)n=new Uint8Array(f)
B.h.aa(n,0,f,q)
o=m
p=k}}n.toString
j=A.hM(a,o,n)
j.aV(o,!1)
if(j.b>=7)j.aW(!1)
return j},
hM(a,b,c){return new A.bR(a.c,a.a,a.b,c)},
l8(a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a7.a,a6=a7.e
for(t=a5-1,s=a6.length,r=a5-6,q=2*a5,p=3*a5,o=4*a5,n=5*a5,m=6*a5,l=0,k=0,j=0;j<a5;++j){i=j*a5
for(h=j<t,g=j>0,f=j<r,e=0;e<a5;++e){d=i+e
if(!(d<s))return A.b(a6,d)
c=a6[d]
b=c===2
if(b)++k
if(g){a=d-a5
if(e>0){a0=a-1
if(!(a0>=0))return A.b(a6,a0)
a0=a6[a0]===c}else a0=!1
a1=a0?1:0
if(!(a>=0))return A.b(a6,a)
if(a6[a]===c)++a1
if(e<t&&a6[a+1]===c)++a1}else a1=0
a0=e>0
if(a0){a2=d-1
if(!(a2>=0))return A.b(a6,a2)
a2=a6[a2]===c}else a2=!1
if(a2)++a1
a2=e<t
if(a2){a3=d+1
if(!(a3<s))return A.b(a6,a3)
a3=a6[a3]===c}else a3=!1
if(a3)++a1
if(h){a4=d+a5
if(a0){a0=a4-1
if(!(a0<s))return A.b(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1
if(!(a4<s))return A.b(a6,a4)
if(a6[a4]===c)++a1
if(a2){a0=a4+1
if(!(a0<s))return A.b(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1}if(a1>5)l+=3+a1-5
if(h&&a2){a0=d+1
if(!(a0<s))return A.b(a6,a0)
a2=!1
if(c===a6[a0]){a0=d+a5
if(!(a0<s))return A.b(a6,a0)
if(c===a6[a0]){++a0
if(!(a0<s))return A.b(a6,a0)
a0=c===a6[a0]}else a0=a2}else a0=a2
if(a0)l+=3}if(b){b=!1
if(e<r){a0=d+1
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===1){a0=d+2
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===2){a0=d+3
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===2){a0=d+4
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===2){a0=d+5
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===1){b=d+6
if(!(b<s))return A.b(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40
b=!1
if(f){a0=d+a5
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===1){a0=d+q
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===2){a0=d+p
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===2){a0=d+o
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===2){a0=d+n
if(!(a0<s))return A.b(a6,a0)
if(a6[a0]===1){b=d+m
if(!(b<s))return A.b(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40}}}return l+Math.abs(100*k/a5/a5-50)/5*10},
kR(a){var t
switch(a){case 0:t=new A.fb()
break
case 1:t=new A.fc()
break
case 2:t=new A.fd()
break
case 3:t=new A.fe()
break
case 4:t=new A.ff()
break
case 5:t=new A.fg()
break
case 6:t=new A.fh()
break
case 7:t=new A.fi()
break
default:t=A.L(A.aw(a,"maskPattern","Invalid mask pattern"))}return t},
bR:function bR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=d},
fb:function fb(){},
fc:function fc(){},
fd:function fd(){},
fe:function fe(){},
ff:function ff(){},
fg:function fg(){},
fh:function fh(){},
fi:function fi(){},
jX(a,b){var t,s,r,q,p,o,n,m=A.ip(a,b),l=m.length,k=l/3|0,j=A.f([],u.x)
for(t=0;t<k;++t){s=t*3
if(!(s<l))return A.b(m,s)
r=m[s]
q=s+1
if(!(q<l))return A.b(m,q)
p=m[q]
s+=2
if(!(s<l))return A.b(m,s)
o=m[s]
for(n=0;n<r;++n)B.c.n(j,new A.cW(p,o))}return j},
hN(a,b){var t,s,r,q,p=A.ip(a,b),o=p.length,n=o/3|0
for(t=0,s=0;s<n;++s){r=s*3
if(!(r<o))return A.b(p,r)
q=p[r]
r+=2
if(!(r<o))return A.b(p,r)
t+=q*p[r]*8}return t},
ip(a,b){var t
switch(b.a){case 1:t=(a-1)*4
if(!(t>=0&&t<160))return A.b(B.f,t)
t=B.f[t]
break
case 0:t=(a-1)*4+1
if(!(t>=0&&t<160))return A.b(B.f,t)
t=B.f[t]
break
case 3:t=(a-1)*4+2
if(!(t>=0&&t<160))return A.b(B.f,t)
t=B.f[t]
break
case 2:t=(a-1)*4+3
if(!(t>=0&&t<160))return A.b(B.f,t)
t=B.f[t]
break
default:t=null}return t},
cW:function cW(a,b){this.a=a
this.b=b},
dh(){var t=u.c.a($.aG.h(0,"farm"))
t=t==null?null:t.h(0,"settings")
return new A.c0(u.f.b(t)?t:B.k)},
iv(a){return A.a0(["icon",a.a,"title",a.b,"under",a.c],u.N,u.z)},
m3(){var t,s=new A.fv()
if(typeof s=="function")A.L(A.br("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.kD,s)
t[$.hc()]=s
v.G.farmCore=t},
ez:function ez(){},
eA:function eA(){},
eB:function eB(){},
eM:function eM(){},
eX:function eX(){},
f4:function f4(){},
f5:function f5(){},
f6:function f6(){},
f7:function f7(){},
f8:function f8(){},
f9:function f9(){},
eC:function eC(){},
eD:function eD(){},
eE:function eE(){},
eF:function eF(){},
eG:function eG(){},
eH:function eH(){},
eI:function eI(){},
eJ:function eJ(){},
eK:function eK(){},
eL:function eL(){},
eN:function eN(){},
eO:function eO(){},
eP:function eP(){},
eQ:function eQ(){},
eR:function eR(){},
eS:function eS(){},
eT:function eT(){},
eU:function eU(){},
eV:function eV(){},
eW:function eW(){},
eY:function eY(){},
eZ:function eZ(){},
f_:function f_(){},
f0:function f0(){},
f1:function f1(){},
f2:function f2(){},
f3:function f3(){},
fv:function fv(){},
iD(a){return v.mangledGlobalNames[a]},
kD(a,b,c,d){u.Z.a(a)
A.e(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
ll(a,b){var t,s,r,q,p,o,n,m,l,k,j
switch(a){case"batchResult":t=A.e(b.h(0,"placed"))
s=A.e(b.h(0,"ageDays"))
r=A.e(b.h(0,"feedG"))
q=A.e(b.h(0,"costP"))
p=A.f([],u.r)
for(o=J.ag(u.R.a(b.h(0,"sales")));o.l();){n=o.gm()
m=J.G(n)
l=A.e(m.h(n,"birds"))
k=A.e(m.h(n,"weightG"))
p.push(new A.ce(A.e(m.h(n,"amountP")),l,k))}t=A.j9(s,q,r,t,p).a
return A.a0(["birds",t[0],"weightG",t[6],"incomeP",t[4],"profitP",t[5],"fcrX100",t[3],"epef",t[2],"costPerKgP",t[1]],u.N,u.I)
case"keepOneDay":j=u.bp.a(A.dg(A.lz(),b))
return A.a0(["gainP",j.b,"advice",j.a],u.N,u.K)
case"breedingDates":j=u.ci.a(A.dg(A.lp(),b))
t=u.N
return A.a0(["returnCheck",j.c,"dryOff",j.b,"calving",j.a],t,t)
case"creditCost":j=u.bZ.a(A.dg(A.lr(),b))
return A.a0(["extraP",j.a,"percentX10",j.b,"yearPercent",j.c],u.N,u.I)
case"withdrawal":j=u.cf.a(A.dg(A.lG(),b))
return A.a0(["known",j.c,"heldThrough",j.b,"freeFrom",j.a],u.N,u.X)
case"trend":t=A.e(b.h(0,"today"))
t=A.jq(A.bJ(u.R.a(b.h(0,"last7")),!0,u.I),A.e(b.h(0,"limitPercent")),t).a
return A.a0(["average",t[0],"changeX10",t[1],"signal",t[3],"estimated",t[2]],u.N,u.X)
case"split":return A.jp(A.e(b.h(0,"amountP")),A.bJ(u.R.a(b.h(0,"weights")),!0,u.S))
case"milkUnexplained":return A.e(b.h(0,"totalMl"))-A.b6(A.bJ(u.R.a(b.h(0,"usedMl")),!0,u.S))}t=$.iW().h(0,a)
t.toString
return A.dg(t,b)},
dg(a,b){var t,s,r=A.hD(u.Q,u.z)
for(t=b.ga6(),t=t.gq(t);t.l();){s=t.gm()
r.t(0,new A.ao(s.a),s.b)}r=A.lg(r)
return A.jO(a,B.e,r)},
jC(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.f([],u.Y)
for(t=a.$ti,s=new A.C(a,a.gj(0),t.i("C<m.E>")),r=c!=null,t=t.i("m.E"),q=b!=null,p=e+"_days";s.l();){o=s.d
if(o==null)o=t.a(o)
if(!(r&&J.q(o.h(0,"batch_id"),c)))n=q&&J.q(o.h(0,"animal_id"),b)
else n=!0
m=!1
if(n){n=A.j(o.h(0,"starts_on"))
if(n===d)n=0
else n=n<d?-1:1
if(n<=0){n=A.j(o.h(0,"last_dose_on"))
m=A.J(o.h(0,p))
if(m!=null){n=B.d.C(A.Y(n+"T00:00:00Z").a3(864e8*m).a1(),0,10)
if(d===n)n=0
else n=d<n?-1:1
n=n<=0}else n=!0}else n=m}else n=m
if(n)l.push(o)}return l},
jH(a){var t
A:{if("broiler"===a){t=$.d?"\u09ac\u09cd\u09b0\u09af\u09bc\u09b2\u09be\u09b0":"Broiler"
break A}if("sonali"===a){t=$.d?"\u09b8\u09cb\u09a8\u09be\u09b2\u09c0":"Sonali"
break A}if("layer"===a){t=$.d?"\u09b2\u09c7\u09af\u09bc\u09be\u09b0":"Layer"
break A}if("cock"===a){t=$.d?"\u0995\u0995":"Cockerel"
break A}if("duck"===a){t=$.d?"\u09b9\u09be\u0981\u09b8":"Duck"
break A}if("quail"===a){t=$.d?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break A}if("turkey"===a){t=$.d?"\u099f\u09be\u09b0\u09cd\u0995\u09bf":"Turkey"
break A}if("pigeon"===a){t=$.d?"\u0995\u09ac\u09c1\u09a4\u09b0":"Pigeon"
break A}if("dairy"===a||"cow"===a){t=$.d?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u0997\u09be\u09ad\u09c0":"Dairy cow"
break A}if("fattening"===a){t=$.d?"\u0997\u09b0\u09c1 \u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Beef fattening"
break A}if("buffalo"===a){t=$.d?"\u09ae\u09b9\u09bf\u09b7":"Buffalo"
break A}if("goat"===a){t=$.d?"\u099b\u09be\u0997\u09b2":"Goat"
break A}t=$.d?"\u09ad\u09c7\u09a1\u09bc\u09be":"Sheep"
break A}return t},
jG(a){var t
switch(a){case"cock":t="farm/sonali"
break
case"dairy":t="farm/cow"
break
case"fattening":t="farm/bull"
break
default:t="farm/"+a
break}return t},
lW(a){var t
if(a>=1){t=$.ct()
if(!(a<256))return A.b(t,a)
t=t[a]}else t=A.L(A.aw(a,"n","must be >= 1"))
return t},
kH(){var t,s,r,q,p,o=new Uint8Array(256)
for(t=0;t<8;++t){s=B.a.bB(1,t)
if(!(t<256))return A.b(o,t)
o[t]=s}for(t=8;t<256;++t){s=o[t-4]
r=o[t-5]
q=o[t-6]
p=o[t-8]
if(!(t<256))return A.b(o,t)
o[t]=s^r^q^p}return o},
kI(){var t,s,r=new Uint8Array(256)
for(t=0;t<255;++t){s=$.dk()[t]
if(!(s<256))return A.b(r,s)
r[s]=t}return r},
lj(a){var t,s=a<<10>>>0
for(t=s;B.a.gM(t)>=11;)t=(t^B.a.J(1335,B.a.gM(t)-11))>>>0
return((s|t)^21522)>>>0},
lk(a){var t,s=a<<12>>>0
for(t=s;B.a.gM(t)>=13;)t=(t^B.a.J(7973,B.a.gM(t)-13))>>>0
return(s|t)>>>0}},B={}
var w=[A,J,B]
var $={}
A.fA.prototype={}
J.cE.prototype={
I(a,b){return a===b},
gv(a){return A.cQ(a)},
k(a){return"Instance of '"+A.cR(a)+"'"},
b8(a,b){throw A.h(A.hF(a,u.B.a(b)))},
gN(a){return A.b1(A.h2(this))}}
J.by.prototype={
k(a){return String(a)},
bf(a,b){return a!==b},
gv(a){return a?519018:218159},
gN(a){return A.b1(u.y)},
$iQ:1,
$iw:1}
J.bA.prototype={
I(a,b){return null==b},
k(a){return"null"},
gv(a){return 0},
$iQ:1}
J.bD.prototype={$iZ:1}
J.aA.prototype={
gv(a){return 0},
k(a){return String(a)}}
J.cO.prototype={}
J.aW.prototype={}
J.al.prototype={
k(a){var t=a[$.iG()]
if(t==null)t=a[$.hc()]
if(t==null)return this.be(a)
return"JavaScript function for "+J.av(t)},
$iaL:1}
J.ba.prototype={
gv(a){return 0},
k(a){return String(a)}}
J.bb.prototype={
gv(a){return 0},
k(a){return String(a)}}
J.z.prototype={
af(a,b){return new A.ai(a,A.a3(a).i("@<1>").D(b).i("ai<1,2>"))},
n(a,b){A.a3(a).c.a(b)
a.$flags&1&&A.o(a,29)
a.push(b)},
U(a,b){var t
A.a3(a).i("i<1>").a(b)
a.$flags&1&&A.o(a,"addAll",2)
if(Array.isArray(b)){this.bh(a,b)
return}for(t=J.ag(b);t.l();)a.push(t.gm())},
bh(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.h(A.M(a))
for(s=0;s<t;++s)a.push(b[s])},
V(a,b){var t,s=A.bI(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.t(s,t,A.l(a[t]))
return s.join(b)},
aF(a){return this.V(a,"")},
a7(a,b,c,d){var t,s,r
d.a(b)
A.a3(a).D(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.h(A.M(a))}return s},
B(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gb4(a){if(a.length>0)return a[0]
throw A.h(A.fy())},
ae(a,b){var t,s
A.a3(a).i("w(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.h(A.M(a))}return!1},
aj(a,b){var t,s,r,q,p,o=A.a3(a)
o.i("a(1,1)?").a(b)
a.$flags&2&&A.o(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.kV()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.S()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.lI(b,2))
if(q>0)this.bw(a,q)},
bw(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
E(a,b){var t
for(t=0;t<a.length;++t)if(J.q(a[t],b))return!0
return!1},
gA(a){return a.length===0},
gP(a){return a.length!==0},
k(a){return A.fz(a,"[","]")},
gq(a){return new J.ah(a,a.length,A.a3(a).i("ah<1>"))},
gv(a){return A.cQ(a)},
gj(a){return a.length},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.h(A.di(a,b))
return a[b]},
t(a,b,c){A.a3(a).c.a(c)
a.$flags&2&&A.o(a)
if(!(b>=0&&b<a.length))throw A.h(A.di(a,b))
a[b]=c},
$ip:1,
$ii:1,
$ik:1}
J.cF.prototype={
bZ(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.cR(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.dH.prototype={}
J.ah.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.ae(r)
throw A.h(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iF:1}
J.b9.prototype={
F(a,b){var t
A.ij(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gaE(b)
if(this.gaE(a)===t)return 0
if(this.gaE(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaE(a){return a===0?1/a<0:a<0},
a8(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.h(A.fR(""+a+".toInt()"))},
k(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gv(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
p(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
T(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.aX(a,b)},
u(a,b){return(a|0)===a?a/b|0:this.aX(a,b)},
aX(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.h(A.fR("Result of truncating division is "+A.l(t)+": "+A.l(a)+" ~/ "+b))},
J(a,b){if(b<0)throw A.h(A.fk(b))
return b>31?0:a<<b>>>0},
bB(a,b){return b>31?0:a<<b>>>0},
Y(a,b){var t
if(b<0)throw A.h(A.fk(b))
if(a>0)t=this.a_(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
L(a,b){var t
if(a>0)t=this.a_(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
av(a,b){if(0>b)throw A.h(A.fk(b))
return this.a_(a,b)},
a_(a,b){return b>31?0:a>>>b},
gN(a){return A.b1(u.H)},
$iU:1,
$ia8:1}
J.bz.prototype={
gM(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.u(r,4294967296)
t+=32}return t-Math.clz32(r)},
gN(a){return A.b1(u.S)},
$iQ:1,
$ia:1}
J.cH.prototype={
gN(a){return A.b1(u.i)},
$iQ:1}
J.az.prototype={
az(a,b){return new A.de(b,a,0)},
bc(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
C(a,b,c){return a.substring(b,A.fH(b,c,a.length))},
a5(a,b){return this.C(a,b,null)},
a2(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.h(B.G)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
b9(a,b,c){var t=b-a.length
if(t<=0)return a
return this.a2(c,t)+a},
b5(a,b){var t=a.indexOf(b,0)
return t},
E(a,b){return A.m6(a,b,0)},
F(a,b){var t
A.j(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
k(a){return a},
gv(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gN(a){return A.b1(u.N)},
gj(a){return a.length},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.h(A.di(a,b))
return a[b]},
$iQ:1,
$iU:1,
$idT:1,
$ic:1}
A.aD.prototype={
gq(a){return new A.bs(J.ag(this.gX()),A.A(this).i("bs<1,2>"))},
gj(a){return J.a6(this.gX())},
gA(a){return J.j0(this.gX())},
gP(a){return J.j1(this.gX())},
B(a,b){return A.A(this).y[1].a(J.fx(this.gX(),b))},
E(a,b){return J.hi(this.gX(),b)},
k(a){return J.av(this.gX())}}
A.bs.prototype={
l(){return this.a.l()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iF:1}
A.aI.prototype={
gX(){return this.a}}
A.c6.prototype={$ip:1}
A.c5.prototype={
h(a,b){return this.$ti.y[1].a(J.E(this.a,A.e(b)))},
t(a,b,c){var t=this.$ti
J.iY(this.a,b,t.c.a(t.y[1].a(c)))},
$ip:1,
$ik:1}
A.ai.prototype={
af(a,b){return new A.ai(this.a,this.$ti.i("@<1>").D(b).i("ai<1,2>"))},
gX(){return this.a}}
A.bF.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.b7.prototype={
gj(a){return this.a.length},
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.b(t,b)
return t.charCodeAt(b)}}
A.e5.prototype={}
A.p.prototype={}
A.S.prototype={
gq(a){var t=this
return new A.C(t,t.gj(t),A.A(t).i("C<S.E>"))},
gA(a){return this.gj(this)===0},
E(a,b){var t,s=this,r=s.gj(s)
for(t=0;t<r;++t){if(J.q(s.B(0,t),b))return!0
if(r!==s.gj(s))throw A.h(A.M(s))}return!1},
V(a,b){var t,s,r,q=this,p=q.gj(q)
if(b.length!==0){if(p===0)return""
t=A.l(q.B(0,0))
if(p!==q.gj(q))throw A.h(A.M(q))
for(s=t,r=1;r<p;++r){s=s+b+A.l(q.B(0,r))
if(p!==q.gj(q))throw A.h(A.M(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.l(q.B(0,r))
if(p!==q.gj(q))throw A.h(A.M(q))}return s.charCodeAt(0)==0?s:s}},
aF(a){return this.V(0,"")},
b7(a,b,c){var t=A.A(this)
return new A.am(this,t.D(c).i("1(S.E)").a(b),t.i("@<S.E>").D(c).i("am<1,2>"))},
a7(a,b,c,d){var t,s,r,q=this
d.a(b)
A.A(q).D(d).i("1(1,S.E)").a(c)
t=q.gj(q)
for(s=b,r=0;r<t;++r){s=c.$2(s,q.B(0,r))
if(t!==q.gj(q))throw A.h(A.M(q))}return s}}
A.bZ.prototype={
gbo(){var t=J.a6(this.a),s=this.c
if(s==null||s>t)return t
return s},
gbC(){var t=J.a6(this.a),s=this.b
if(s>t)return t
return s},
gj(a){var t,s=J.a6(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
B(a,b){var t=this,s=t.gbC()+b
if(b<0||s>=t.gbo())throw A.h(A.dF(b,t.gj(0),t,"index"))
return J.fx(t.a,s)},
bY(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.G(o),m=n.gj(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.hy(0,o):J.hx(0,o)}s=A.bI(t,n.B(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.c.t(s,r,n.B(o,p+r))
if(n.gj(o)<m)throw A.h(A.M(q))}return s},
bX(a){return this.bY(0,!0)}}
A.C.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=J.G(r),p=q.gj(r)
if(s.b!==p)throw A.h(A.M(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.B(r,t);++s.c
return!0},
$iF:1}
A.aO.prototype={
gq(a){var t=this.a
return new A.bK(t.gq(t),this.b,A.A(this).i("bK<1,2>"))},
gj(a){var t=this.a
return t.gj(t)},
gA(a){var t=this.a
return t.gA(t)},
B(a,b){var t=this.a
return this.b.$1(t.B(t,b))}}
A.bx.prototype={$ip:1}
A.bK.prototype={
l(){var t=this,s=t.b
if(s.l()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iF:1}
A.am.prototype={
gj(a){return J.a6(this.a)},
B(a,b){return this.b.$1(J.fx(this.a,b))}}
A.a1.prototype={
gq(a){return new A.ar(J.ag(this.a),this.b,this.$ti.i("ar<1>"))}}
A.ar.prototype={
l(){var t,s
for(t=this.a,s=this.b;t.l();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iF:1}
A.aQ.prototype={
gaP(){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(q!=null)return q}return null},
gA(a){return this.gaP()==null},
gP(a){return this.gaP()!=null},
gq(a){var t=this.a
return new A.bO(new J.ah(t,t.length,A.a3(t).i("ah<1>")),this.$ti.i("bO<1>"))}}
A.bO.prototype={
l(){var t,s,r
this.b=null
for(t=this.a,s=t.$ti.c;t.l();){r=t.d
if(r==null)r=s.a(r)
if(r!=null){this.b=r
return!0}}return!1},
gm(){var t=this.b
return t==null?A.L(A.fy()):t},
$iF:1}
A.b8.prototype={}
A.aX.prototype={
t(a,b,c){A.A(this).i("aX.E").a(c)
throw A.h(A.fR("Cannot modify an unmodifiable list"))}}
A.bh.prototype={}
A.bU.prototype={
gj(a){return J.a6(this.a)},
B(a,b){var t=this.a,s=J.G(t)
return s.B(t,s.gj(t)-1-b)}}
A.ao.prototype={
gv(a){var t=this._hashCode
if(t!=null)return t
t=664597*B.d.gv(this.a)&536870911
this._hashCode=t
return t},
k(a){return'Symbol("'+A.k8(this)+'")'},
I(a,b){if(b==null)return!1
return b instanceof A.ao&&this.a===b.a},
$ibe:1}
A.cr.prototype={}
A.D.prototype={$r:"+(1,2)",$s:1}
A.cd.prototype={$r:"+advice,gainP(1,2)",$s:2}
A.ce.prototype={$r:"+amountP,birds,weightG(1,2,3)",$s:3}
A.cf.prototype={$r:"+calving,dryOff,returnCheck(1,2,3)",$s:4}
A.cg.prototype={$r:"+extraP,percentX10,yearPercent(1,2,3)",$s:5}
A.bi.prototype={$r:"+freeFrom,heldThrough,known(1,2,3)",$s:6}
A.n.prototype={$r:"+icon,title,under(1,2,3)",$s:7}
A.bj.prototype={$r:"+average,changeX10,estimated,signal(1,2,3,4)",$s:8}
A.ch.prototype={$r:"+day,key,time,title(1,2,3,4)",$s:9}
A.ci.prototype={$r:"+birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG(1,2,3,4,5,6,7)",$s:10}
A.bu.prototype={}
A.bt.prototype={
gA(a){return this.gj(this)===0},
k(a){return A.dO(this)},
ga6(){return new A.bk(this.bM(),A.A(this).i("bk<V<1,2>>"))},
bM(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$ga6(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gW(),p=p.gq(p),o=A.A(t),n=o.y[1],o=o.i("V<1,2>")
case 2:if(!p.l()){s=3
break}m=p.gm()
l=t.h(0,m)
s=4
return a.b=new A.V(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$iu:1}
A.X.prototype={
gj(a){return this.b.length},
gaR(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
a0(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.a0(b))return null
return this.b[this.a[b]]},
H(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gaR()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gW(){return new A.c7(this.gaR(),this.$ti.i("c7<1>"))}}
A.c7.prototype={
gj(a){return this.a.length},
gA(a){return 0===this.a.length},
gP(a){return 0!==this.a.length},
gq(a){var t=this.a
return new A.aY(t,t.length,this.$ti.i("aY<1>"))}}
A.aY.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iF:1}
A.bv.prototype={}
A.bw.prototype={
gj(a){return this.b},
gA(a){return this.b===0},
gP(a){return this.b!==0},
gq(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.aY(t,t.length,s.$ti.i("aY<1>"))},
E(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cG.prototype={
gbS(){var t=this.a
if(t instanceof A.ao)return t
return this.a=new A.ao(A.j(t))},
gbW(){var t,s,r,q,p,o=this
if(o.c===1)return B.e
t=o.d
s=J.G(t)
r=s.gj(t)-J.a6(o.e)-o.f
if(r===0)return B.e
q=[]
for(p=0;p<r;++p)q.push(s.h(t,p))
q.$flags=3
return q},
gbV(){var t,s,r,q,p,o,n,m,l=this
if(l.c!==0)return B.x
t=l.e
s=J.G(t)
r=s.gj(t)
q=l.d
p=J.G(q)
o=p.gj(q)-r-l.f
if(r===0)return B.x
n=new A.a_(u.bV)
for(m=0;m<r;++m)n.t(0,new A.ao(A.j(s.h(t,m))),p.h(q,o+m))
return new A.bu(n,u.h)},
$ihv:1}
A.dU.prototype={
$2(a,b){var t
A.j(a)
t=this.a
t.b=t.b+"$"+a
B.c.n(this.b,a)
B.c.n(this.c,b);++t.a},
$S:20}
A.bV.prototype={}
A.ee.prototype={
R(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.bP.prototype={
k(a){return"Null check operator used on a null value"}}
A.cI.prototype={
k(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.d4.prototype={
k(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.dR.prototype={
k(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ay.prototype={
k(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.iE(s==null?"unknown":s)+"'"},
$iaL:1,
gc1(){return this},
$C:"$1",
$R:1,
$D:null}
A.cw.prototype={$C:"$0",$R:0}
A.cx.prototype={$C:"$2",$R:2}
A.d2.prototype={}
A.d_.prototype={
k(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.iE(t)+"'"}}
A.b5.prototype={
I(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.b5))return!1
return this.$_target===b.$_target&&this.a===b.a},
gv(a){return(A.iA(this.a)^A.cQ(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cR(this.a)+"'")}}
A.cY.prototype={
k(a){return"RuntimeError: "+this.a}}
A.et.prototype={}
A.a_.prototype={
gj(a){return this.a},
gA(a){return this.a===0},
gW(){return new A.aN(this,A.A(this).i("aN<1>"))},
ga6(){return new A.aM(this,A.A(this).i("aM<1,2>"))},
a0(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.bP(a)},
bP(a){var t=this.d
if(t==null)return!1
return this.aC(this.aQ(t,a),a)>=0},
U(a,b){A.A(this).i("u<1,2>").a(b).H(0,new A.dI(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.bQ(b)},
bQ(a){var t,s,r=this.d
if(r==null)return null
t=this.aQ(r,a)
s=this.aC(t,a)
if(s<0)return null
return t[s].b},
t(a,b,c){var t,s,r=this,q=A.A(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.aJ(t==null?r.b=r.aq():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.aJ(s==null?r.c=r.aq():s,b,c)}else r.bR(b,c)},
bR(a,b){var t,s,r,q,p=this,o=A.A(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aq()
s=p.b6(a)
r=t[s]
if(r==null)t[s]=[p.ar(a,b)]
else{q=p.aC(r,a)
if(q>=0)r[q].b=b
else r.push(p.ar(a,b))}},
H(a,b){var t,s,r=this
A.A(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.h(A.M(r))
t=t.c}},
aJ(a,b,c){var t,s=A.A(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.ar(b,c)
else t.b=c},
ar(a,b){var t=this,s=A.A(t),r=new A.dM(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
b6(a){return J.a9(a)&1073741823},
aQ(a,b){return a[this.b6(b)]},
aC(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.q(a[s].a,b))return s
return-1},
k(a){return A.dO(this)},
aq(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ihB:1}
A.dI.prototype={
$2(a,b){var t=this.a,s=A.A(t)
t.t(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.A(this.a).i("~(1,2)")}}
A.dM.prototype={}
A.aN.prototype={
gj(a){return this.a.a},
gA(a){return this.a.a===0},
gq(a){var t=this.a
return new A.bH(t,t.r,t.e,this.$ti.i("bH<1>"))},
E(a,b){return this.a.a0(b)}}
A.bH.prototype={
gm(){return this.d},
l(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.M(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iF:1}
A.aM.prototype={
gj(a){return this.a.a},
gA(a){return this.a.a===0},
gq(a){var t=this.a
return new A.bG(t,t.r,t.e,this.$ti.i("bG<1,2>"))}}
A.bG.prototype={
gm(){var t=this.d
t.toString
return t},
l(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.M(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.V(t.a,t.b,s.$ti.i("V<1,2>"))
s.c=t.c
return!0}},
$iF:1}
A.fr.prototype={
$1(a){return this.a(a)},
$S:8}
A.fs.prototype={
$2(a,b){return this.a(a,b)},
$S:27}
A.ft.prototype={
$1(a){return this.a(A.j(a))},
$S:31}
A.N.prototype={
k(a){return this.aY(!1)},
aY(a){var t,s,r,q,p,o=this.br(),n=this.ad(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.b(n,r)
p=n[r]
m=a?m+A.hL(p):m+A.l(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
br(){var t,s=this.$s
while($.es.length<=s)B.c.n($.es,null)
t=$.es[s]
if(t==null){t=this.bj()
B.c.t($.es,s,t)}return t},
bj(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.f(new Array(m),u.G)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.c.t(l,r,s[t])}}l=A.bJ(l,!1,u.K)
l.$flags=3
return l}}
A.b_.prototype={
ad(){return[this.a,this.b]},
I(a,b){if(b==null)return!1
return b instanceof A.b_&&this.$s===b.$s&&J.q(this.a,b.a)&&J.q(this.b,b.b)},
gv(a){return A.dS(this.$s,this.a,this.b,B.i)}}
A.ad.prototype={
ad(){return[this.a,this.b,this.c]},
I(a,b){var t=this
if(b==null)return!1
return b instanceof A.ad&&t.$s===b.$s&&J.q(t.a,b.a)&&J.q(t.b,b.b)&&J.q(t.c,b.c)},
gv(a){var t=this
return A.dS(t.$s,t.a,t.b,t.c)}}
A.aE.prototype={
ad(){return this.a},
I(a,b){if(b==null)return!1
return b instanceof A.aE&&this.$s===b.$s&&A.kn(this.a,b.a)},
gv(a){return A.dS(this.$s,A.jM(this.a),B.i,B.i)}}
A.bB.prototype={
k(a){return"RegExp/"+this.a+"/"+this.b.flags},
gaS(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.hz(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
bO(a){var t=this.b.exec(a)
if(t==null)return null
return new A.ca(t)},
az(a,b){return new A.d5(this,b,0)},
bq(a,b){var t,s=this.gaS()
if(s==null)s=A.h0(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.ca(t)},
$idT:1,
$ijY:1}
A.ca.prototype={
gbL(){var t=this.b
return t.index+t[0].length},
h(a,b){var t
A.e(b)
t=this.b
if(!(b<t.length))return A.b(t,b)
return t[b]},
$iac:1,
$ibT:1}
A.d5.prototype={
gq(a){return new A.c3(this.a,this.b,this.c)}}
A.c3.prototype={
gm(){var t=this.d
return t==null?u.F.a(t):t},
l(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.bq(m,t)
if(q!=null){n.d=q
p=q.gbL()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.b(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.b(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iF:1}
A.d0.prototype={
h(a,b){A.e(b)
if(b!==0)throw A.h(A.hO(b,null))
return this.c},
$iac:1}
A.de.prototype={
gq(a){return new A.df(this.a,this.b,this.c)}}
A.df.prototype={
l(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.d0(t,p)
r.c=s===r.c?s+1:s
return!0},
gm(){var t=this.d
t.toString
return t},
$iF:1}
A.ek.prototype={
K(){var t=this.b
if(t===this)throw A.h(new A.bF("Field '"+this.a+"' has not been initialized."))
return t}}
A.aP.prototype={
gN(a){return B.dA},
bF(a,b,c){var t=new DataView(a,b)
return t},
aZ(a){return this.bF(a,0,null)},
$iQ:1,
$iaP:1}
A.bM.prototype={
gbG(a){if(((a.$flags|0)&2)!==0)return new A.ew(a.buffer)
else return a.buffer},
bt(a,b,c,d){var t=A.T(b,0,c,d,null)
throw A.h(t)},
aK(a,b,c,d){if(b>>>0!==b||b>c)this.bt(a,b,c,d)}}
A.ew.prototype={
aZ(a){var t=A.jK(this.a,0,null)
t.$flags=3
return t}}
A.cK.prototype={
gN(a){return B.dB},
$iQ:1}
A.an.prototype={
gj(a){return a.length},
$ibC:1}
A.bL.prototype={
t(a,b,c){A.e(c)
a.$flags&2&&A.o(a)
A.h1(b,a,a.length)
a[b]=c},
aa(a,b,c,d){var t,s,r,q
u.l.a(d)
a.$flags&2&&A.o(a,5)
t=a.length
this.aK(a,b,t,"start")
this.aK(a,c,t,"end")
if(b>c)A.L(A.T(b,0,c,null,null))
s=c-b
r=d.length
if(r<s)A.L(A.hQ("Not enough elements"))
q=r!==s?d.subarray(0,s):d
a.set(q,b)
return},
$ip:1,
$ii:1,
$ik:1}
A.cL.prototype={
gN(a){return B.dD},
h(a,b){A.e(b)
A.h1(b,a,a.length)
return a[b]},
$iQ:1,
$ifN:1}
A.bN.prototype={
gN(a){return B.dE},
gj(a){return a.length},
h(a,b){A.e(b)
A.h1(b,a,a.length)
return a[b]},
aI(a,b,c){return new Uint8Array(a.subarray(b,A.il(b,c,a.length)))},
bd(a,b){return this.aI(a,b,null)},
$iQ:1,
$ifO:1}
A.cb.prototype={}
A.cc.prototype={}
A.aa.prototype={
i(a){return A.cp(v.typeUniverse,this,a)},
D(a){return A.ig(v.typeUniverse,this,a)}}
A.da.prototype={}
A.eu.prototype={
k(a){return A.a4(this.a,null)}}
A.d9.prototype={
k(a){return this.a}}
A.cl.prototype={}
A.ck.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
bx(a,b){var t,s,r
a=A.e(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
l(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.l()){p.b=t.gm()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.bx(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.i9
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.i9
throw o
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=1
continue}throw A.h(A.hQ("sync*"))}return!1},
c2(a){var t,s,r=this
if(a instanceof A.bk){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.c.n(s,r.a)
r.a=t
return 2}else{r.d=J.ag(a)
return 2}},
$iF:1}
A.bk.prototype={
gq(a){return new A.ck(this.a(),this.$ti.i("ck<1>"))}}
A.c8.prototype={
gq(a){var t=this,s=new A.c9(t,t.r,t.$ti.i("c9<1>"))
s.c=t.e
return s},
gj(a){return this.a},
gA(a){return this.a===0},
gP(a){return this.a!==0},
E(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.O.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.O.a(s[b])!=null}else return this.bk(b)},
bk(a){var t=this.d
if(t==null)return!1
return this.aO(t[J.a9(a)&1073741823],a)>=0},
n(a,b){var t,s,r=this
r.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.aL(t==null?r.b=A.fX():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.aL(s==null?r.c=A.fX():s,b)}else return r.bg(b)},
bg(a){var t,s,r,q=this
q.$ti.c.a(a)
t=q.d
if(t==null)t=q.d=A.fX()
s=J.a9(a)&1073741823
r=t[s]
if(r==null)t[s]=[q.am(a)]
else{if(q.aO(r,a)>=0)return!1
r.push(q.am(a))}return!0},
aL(a,b){this.$ti.c.a(b)
if(u.O.a(a[b])!=null)return!1
a[b]=this.am(b)
return!0},
am(a){var t=this,s=new A.dd(t.$ti.c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
aO(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.q(a[s].a,b))return s
return-1}}
A.dd.prototype={}
A.c9.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.h(A.M(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iF:1}
A.m.prototype={
gq(a){return new A.C(a,this.gj(a),A.au(a).i("C<m.E>"))},
B(a,b){return this.h(a,b)},
gA(a){return this.gj(a)===0},
gP(a){return!this.gA(a)},
E(a,b){var t,s=this.gj(a)
for(t=0;t<s;++t){if(J.q(this.h(a,t),b))return!0
if(s!==this.gj(a))throw A.h(A.M(a))}return!1},
ae(a,b){var t,s
A.au(a).i("w(m.E)").a(b)
t=this.gj(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gj(a))throw A.h(A.M(a))}return!1},
V(a,b){var t
if(this.gj(a)===0)return""
t=A.fK("",a,b)
return t.charCodeAt(0)==0?t:t},
a7(a,b,c,d){var t,s,r
d.a(b)
A.au(a).D(d).i("1(1,m.E)").a(c)
t=this.gj(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gj(a))throw A.h(A.M(a))}return s},
af(a,b){return new A.ai(a,A.au(a).i("@<m.E>").D(b).i("ai<1,2>"))},
bN(a,b,c,d){var t,s,r=A.au(a)
r.i("m.E?").a(d)
t=d==null?r.i("m.E").a(d):d
A.fH(b,c,this.gj(a))
for(s=b;s<c;++s)this.t(a,s,t)},
k(a){return A.fz(a,"[","]")},
$ip:1,
$ii:1,
$ik:1}
A.H.prototype={
H(a,b){var t,s,r,q=A.A(this)
q.i("~(H.K,H.V)").a(b)
for(t=this.gW(),t=t.gq(t),q=q.i("H.V");t.l();){s=t.gm()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
ga6(){return this.gW().b7(0,new A.dN(this),A.A(this).i("V<H.K,H.V>"))},
gj(a){var t=this.gW()
return t.gj(t)},
gA(a){var t=this.gW()
return t.gA(t)},
k(a){return A.dO(this)},
$iu:1}
A.dN.prototype={
$1(a){var t=this.a,s=A.A(t)
s.i("H.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("H.V").a(t)
return new A.V(a,t,s.i("V<H.K,H.V>"))},
$S(){return A.A(this.a).i("V<H.K,H.V>(H.K)")}}
A.dP.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.l(a)
s.a=(s.a+=t)+": "
t=A.l(b)
s.a+=t},
$S:9}
A.cq.prototype={}
A.bc.prototype={
h(a,b){return this.a.h(0,b)},
H(a,b){this.a.H(0,this.$ti.i("~(1,2)").a(b))},
gA(a){return this.a.a===0},
gj(a){return this.a.a},
k(a){return A.dO(this.a)},
ga6(){var t=this.a
return new A.aM(t,t.$ti.i("aM<1,2>"))},
$iu:1}
A.c1.prototype={}
A.aC.prototype={
gA(a){return this.gj(this)===0},
gP(a){return this.gj(this)!==0},
k(a){return A.fz(this,"{","}")},
B(a,b){var t,s
A.cX(b,"index")
t=this.gq(this)
for(s=b;t.l();){if(s===0)return t.gm();--s}throw A.h(A.dF(b,b-s,this,"index"))},
$ip:1,
$ii:1}
A.cj.prototype={}
A.bl.prototype={}
A.db.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.bv(b):t}},
gj(a){return this.b==null?this.c.a:this.ac().length},
gA(a){return this.gj(0)===0},
gW(){if(this.b==null){var t=this.c
return new A.aN(t,A.A(t).i("aN<1>"))}return new A.dc(this)},
a0(a){if(this.b==null)return this.c.a0(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
H(a,b){var t,s,r,q,p=this
u.cQ.a(b)
if(p.b==null)return p.c.H(0,b)
t=p.ac()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.fa(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.h(A.M(p))}},
ac(){var t=u.g.a(this.c)
if(t==null)t=this.c=A.f(Object.keys(this.a),u.s)
return t},
bv(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.fa(this.a[a])
return this.b[a]=t}}
A.dc.prototype={
gj(a){return this.a.gj(0)},
B(a,b){var t=this.a
if(t.b==null)t=t.gW().B(0,b)
else{t=t.ac()
if(!(b>=0&&b<t.length))return A.b(t,b)
t=t[b]}return t},
gq(a){var t=this.a
if(t.b==null){t=t.gW()
t=t.gq(t)}else{t=t.ac()
t=new J.ah(t,t.length,A.a3(t).i("ah<1>"))}return t},
E(a,b){return this.a.a0(b)}}
A.cy.prototype={}
A.cA.prototype={}
A.bE.prototype={
k(a){var t=A.aK(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.cJ.prototype={
k(a){return"Cyclic error in JSON stringify"}}
A.dJ.prototype={
bH(a,b){var t=A.la(a,this.gbI().a)
return t},
bJ(a,b){var t=A.ke(a,this.gbK().b,null)
return t},
gbK(){return B.N},
gbI(){return B.M}}
A.dL.prototype={}
A.dK.prototype={}
A.eq.prototype={
bb(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.d.C(a,s,r)
s=r+1
p=A.P(92)
t.a+=p
p=A.P(117)
t.a+=p
p=A.P(100)
t.a+=p
p=q>>>8&15
p=A.P(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.P(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.P(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.d.C(a,s,r)
s=r+1
p=A.P(92)
t.a+=p
switch(q){case 8:p=A.P(98)
t.a+=p
break
case 9:p=A.P(116)
t.a+=p
break
case 10:p=A.P(110)
t.a+=p
break
case 12:p=A.P(102)
t.a+=p
break
case 13:p=A.P(114)
t.a+=p
break
default:p=A.P(117)
t.a+=p
p=A.P(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.P(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.P(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.d.C(a,s,r)
s=r+1
p=A.P(92)
t.a+=p
p=A.P(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.d.C(a,s,n)},
al(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.h(new A.cJ(a,null))}B.c.n(t,a)},
ai(a){var t,s,r,q,p=this
if(p.ba(a))return
p.al(a)
try{t=p.b.$1(a)
if(!p.ba(t)){r=A.hA(a,null,p.gaT())
throw A.h(r)}r=p.a
if(0>=r.length)return A.b(r,-1)
r.pop()}catch(q){s=A.iF(q)
r=A.hA(a,s,p.gaT())
throw A.h(r)}},
ba(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.J.k(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bb(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.al(a)
r.c_(a)
t=r.a
if(0>=t.length)return A.b(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.al(a)
s=r.c0(a)
t=r.a
if(0>=t.length)return A.b(t,-1)
t.pop()
return s}else return!1},
c_(a){var t,s,r=this.c
r.a+="["
t=J.G(a)
if(t.gP(a)){this.ai(t.h(a,0))
for(s=1;s<t.gj(a);++s){r.a+=","
this.ai(t.h(a,s))}}r.a+="]"},
c0(a){var t,s,r,q,p,o,n=this,m={}
if(a.gA(a)){n.c.a+="{}"
return!0}t=a.gj(a)*2
s=A.bI(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.H(0,new A.er(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bb(A.j(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.b(s,o)
n.ai(s[o])}q.a+="}"
return!0}}
A.er.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.c.t(t,s.a++,a)
B.c.t(t,s.a++,b)},
$S:9}
A.ep.prototype={
gaT(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.eg.prototype={
b_(a){var t,s,r,q=a.length,p=A.fH(0,null,q)
if(p===0)return new Uint8Array(0)
t=new Uint8Array(p*3)
s=new A.ex(t)
if(s.bs(a,0,p)!==p){r=p-1
if(!(r>=0&&r<q))return A.b(a,r)
s.aw()}return B.h.aI(t,0,s.b)}}
A.ex.prototype={
aw(){var t,s=this,r=s.c,q=s.b,p=s.b=q+1
r.$flags&2&&A.o(r)
t=r.length
if(!(q<t))return A.b(r,q)
r[q]=239
q=s.b=p+1
if(!(p<t))return A.b(r,p)
r[p]=191
s.b=q+1
if(!(q<t))return A.b(r,q)
r[q]=189},
bD(a,b){var t,s,r,q,p,o=this
if((b&64512)===56320){t=65536+((a&1023)<<10)|b&1023
s=o.c
r=o.b
q=o.b=r+1
s.$flags&2&&A.o(s)
p=s.length
if(!(r<p))return A.b(s,r)
s[r]=t>>>18|240
r=o.b=q+1
if(!(q<p))return A.b(s,q)
s[q]=t>>>12&63|128
q=o.b=r+1
if(!(r<p))return A.b(s,r)
s[r]=t>>>6&63|128
o.b=q+1
if(!(q<p))return A.b(s,q)
s[q]=t&63|128
return!0}else{o.aw()
return!1}},
bs(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(b!==c){t=c-1
if(!(t>=0&&t<a.length))return A.b(a,t)
t=(a.charCodeAt(t)&64512)===55296}else t=!1
if(t)--c
for(t=l.c,s=t.$flags|0,r=t.length,q=a.length,p=b;p<c;++p){if(!(p<q))return A.b(a,p)
o=a.charCodeAt(p)
if(o<=127){n=l.b
if(n>=r)break
l.b=n+1
s&2&&A.o(t)
t[n]=o}else{n=o&64512
if(n===55296){if(l.b+4>r)break
n=p+1
if(!(n<q))return A.b(a,n)
if(l.bD(o,a.charCodeAt(n)))p=n}else if(n===56320){if(l.b+3>r)break
l.aw()}else if(o<=2047){n=l.b
m=n+1
if(m>=r)break
l.b=m
s&2&&A.o(t)
if(!(n<r))return A.b(t,n)
t[n]=o>>>6|192
l.b=m+1
t[m]=o&63|128}else{n=l.b
if(n+2>=r)break
m=l.b=n+1
s&2&&A.o(t)
if(!(n<r))return A.b(t,n)
t[n]=o>>>12|224
n=l.b=m+1
if(!(m<r))return A.b(t,m)
t[m]=o>>>6&63|128
l.b=n+1
if(!(n<r))return A.b(t,n)
t[n]=o&63|128}}}return p}}
A.I.prototype={
O(a){var t,s,r=this,q=r.c
if(q===0)return r
t=!r.a
s=r.b
q=A.a2(q,s)
return new A.I(q===0?!1:t,s,q)},
bm(a){var t,s,r,q,p,o,n,m=this.c
if(m===0)return $.af()
t=m+a
s=this.b
r=new Uint16Array(t)
for(q=m-1,p=s.length;q>=0;--q){o=q+a
if(!(q<p))return A.b(s,q)
n=s[q]
if(!(o>=0&&o<t))return A.b(r,o)
r[o]=n}p=this.a
o=A.a2(t,r)
return new A.I(o===0?!1:p,r,o)},
bn(a){var t,s,r,q,p,o,n,m,l=this,k=l.c
if(k===0)return $.af()
t=k-a
if(t<=0)return l.a?$.hf():$.af()
s=l.b
r=new Uint16Array(t)
for(q=s.length,p=a;p<k;++p){o=p-a
if(!(p>=0&&p<q))return A.b(s,p)
n=s[p]
if(!(o<t))return A.b(r,o)
r[o]=n}o=l.a
n=A.a2(t,r)
m=new A.I(n===0?!1:o,r,n)
if(o)for(p=0;p<a;++p){if(!(p<q))return A.b(s,p)
if(s[p]!==0)return m.Z(0,$.bp())}return m},
J(a,b){var t,s,r,q,p,o=this
if(b<0)throw A.h(A.br("shift-amount must be posititve "+b))
t=o.c
if(t===0)return o
s=B.a.u(b,16)
if(B.a.p(b,16)===0)return o.bm(s)
r=t+s+1
q=new Uint16Array(r)
A.i3(o.b,t,b,q)
t=o.a
p=A.a2(r,q)
return new A.I(p===0?!1:t,q,p)},
Y(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(b<0)throw A.h(A.br("shift-amount must be posititve "+b))
t=k.c
if(t===0)return k
s=B.a.u(b,16)
r=B.a.p(b,16)
if(r===0)return k.bn(s)
q=t-s
if(q<=0)return k.a?$.hf():$.af()
p=k.b
o=new Uint16Array(q)
A.kc(p,t,b,o)
t=k.a
n=A.a2(q,o)
m=new A.I(n===0?!1:t,o,n)
if(t){t=p.length
if(!(s>=0&&s<t))return A.b(p,s)
if((p[s]&B.a.J(1,r)-1)>>>0!==0)return m.Z(0,$.bp())
for(l=0;l<s;++l){if(!(l<t))return A.b(p,l)
if(p[l]!==0)return m.Z(0,$.bp())}}return m},
F(a,b){var t,s
u.aZ.a(b)
t=this.a
if(t===b.a){s=A.eh(this.b,this.c,b.b,b.c)
return t?0-s:s}return t?-1:1},
ak(a,b){var t,s,r,q=this,p=q.c,o=a.c
if(p<o)return a.ak(q,b)
if(p===0)return $.af()
if(o===0)return q.a===b?q:q.O(0)
t=p+1
s=new Uint16Array(t)
A.ka(q.b,p,a.b,o,s)
r=A.a2(t,s)
return new A.I(r===0?!1:b,s,r)},
ab(a,b){var t,s,r,q=this,p=q.c
if(p===0)return $.af()
t=a.c
if(t===0)return q.a===b?q:q.O(0)
s=new Uint16Array(p)
A.d8(q.b,p,a.b,t,s)
r=A.a2(p,s)
return new A.I(r===0?!1:b,s,r)},
a9(a,b){var t,s,r=this,q=r.c
if(q===0)return b
t=b.c
if(t===0)return r
s=r.a
if(s===b.a)return r.ak(b,s)
if(A.eh(r.b,q,b.b,t)>=0)return r.ab(b,s)
return b.ab(r,!s)},
Z(a,b){var t,s,r=this,q=r.c
if(q===0)return b.O(0)
t=b.c
if(t===0)return r
s=r.a
if(s!==b.a)return r.ak(b,s)
if(A.eh(r.b,q,b.b,t)>=0)return r.ab(b,s)
return b.ab(r,!s)},
a2(a,b){var t,s,r,q,p,o,n,m=this.c,l=b.c
if(m===0||l===0)return $.af()
t=m+l
s=this.b
r=b.b
q=new Uint16Array(t)
for(p=r.length,o=0;o<l;){if(!(o<p))return A.b(r,o)
A.i4(r[o],s,0,q,o,m);++o}p=this.a!==b.a
n=A.a2(t,q)
return new A.I(n===0?!1:p,q,n)},
an(a){var t,s,r,q
if(this.c<a.c)return $.af()
this.aM(a)
t=$.fT.K()-$.c4.K()
s=A.fV($.fS.K(),$.c4.K(),$.fT.K(),t)
r=A.a2(t,s)
q=new A.I(!1,s,r)
return this.a!==a.a&&r>0?q.O(0):q},
aU(a){var t,s,r,q=this
if(q.c<a.c)return q
q.aM(a)
t=A.fV($.fS.K(),0,$.c4.K(),$.c4.K())
s=A.a2($.c4.K(),t)
r=new A.I(!1,t,s)
if($.fU.K()>0)r=r.Y(0,$.fU.K())
return q.a&&r.c>0?r.O(0):r},
aM(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c
if(c===$.i0&&a.c===$.i2&&d.b===$.i_&&a.b===$.i1)return
t=a.b
s=a.c
r=s-1
if(!(r>=0&&r<t.length))return A.b(t,r)
q=16-B.a.gM(t[r])
if(q>0){p=new Uint16Array(s+5)
o=A.hZ(t,s,q,p)
n=new Uint16Array(c+5)
m=A.hZ(d.b,c,q,n)}else{n=A.fV(d.b,0,c,c+2)
o=s
p=t
m=c}r=o-1
if(!(r>=0&&r<p.length))return A.b(p,r)
l=p[r]
k=m-o
j=new Uint16Array(m)
i=A.fW(p,o,k,j)
h=m+1
r=n.$flags|0
if(A.eh(n,m,j,i)>=0){r&2&&A.o(n)
if(!(m>=0&&m<n.length))return A.b(n,m)
n[m]=1
A.d8(n,h,j,i,n)}else{r&2&&A.o(n)
if(!(m>=0&&m<n.length))return A.b(n,m)
n[m]=0}r=o+2
g=new Uint16Array(r)
if(!(o>=0&&o<r))return A.b(g,o)
g[o]=1
A.d8(g,o+1,p,o,g)
f=m-1
for(r=n.length;k>0;){e=A.kb(l,n,f);--k
A.i4(e,g,0,n,k,o)
if(!(f>=0&&f<r))return A.b(n,f)
if(n[f]<e){i=A.fW(g,o,k,j)
A.d8(n,h,j,i,n)
while(--e,n[f]<e)A.d8(n,h,j,i,n)}--f}$.i_=d.b
$.i0=c
$.i1=t
$.i2=s
$.fS.b=n
$.fT.b=h
$.c4.b=o
$.fU.b=q},
gv(a){var t,s,r,q,p=new A.ei(),o=this.c
if(o===0)return 6707
t=this.a?83585:429689
for(s=this.b,r=s.length,q=0;q<o;++q){if(!(q<r))return A.b(s,q)
t=p.$2(t,s[q])}return new A.ej().$1(t)},
I(a,b){if(b==null)return!1
return b instanceof A.I&&this.F(0,b)===0},
T(a,b){if(b.c===0)throw A.h(B.l)
return this.an(b)},
gaH(a){if(this.c===0)return 0
return this.a?-1:1},
a8(a){var t,s,r,q
for(t=this.c-1,s=this.b,r=s.length,q=0;t>=0;--t){if(!(t<r))return A.b(s,t)
q=q*65536+s[t]}return this.a?-q:q},
k(a){var t,s,r,q,p,o=this,n=o.c
if(n===0)return"0"
if(n===1){if(o.a){n=o.b
if(0>=n.length)return A.b(n,0)
return B.a.k(-n[0])}n=o.b
if(0>=n.length)return A.b(n,0)
return B.a.k(n[0])}t=A.f([],u.s)
n=o.a
s=n?o.O(0):o
while(s.c>1){r=$.iT()
if(r.c===0)A.L(B.l)
q=s.aU(r).k(0)
B.c.n(t,q)
p=q.length
if(p===1)B.c.n(t,"000")
if(p===2)B.c.n(t,"00")
if(p===3)B.c.n(t,"0")
s=s.an(r)}r=s.b
if(0>=r.length)return A.b(r,0)
B.c.n(t,B.a.k(r[0]))
if(n)B.c.n(t,"-")
return new A.bU(t,u.bd).aF(0)},
$iax:1,
$iU:1}
A.ei.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:4}
A.ej.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:22}
A.fj.prototype={
$2(a,b){this.a.t(0,u.Q.a(a).a,b)},
$S:10}
A.dQ.prototype={
$2(a,b){var t,s,r
u.Q.a(a)
t=this.b
s=this.a
r=(t.a+=s.a)+a.a
t.a=r
t.a=r+": "
r=A.aK(b)
t.a+=r
s.a=", "},
$S:10}
A.aj.prototype={
a3(a){var t=1000,s=B.a.p(a,t),r=B.a.u(a-s,t),q=this.b+s,p=B.a.p(q,t)
return new A.aj(A.hs(this.a+B.a.u(q-p,t)+r,p),p,this.c)},
b0(a){return A.ht(0,this.b-a.b,this.a-a.a)},
I(a,b){if(b==null)return!1
return b instanceof A.aj&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gv(a){return A.dS(this.a,this.b,B.i,B.i)},
F(a,b){var t
u.k.a(b)
t=B.a.F(this.a,b.a)
if(t!==0)return t
return B.a.F(this.b,b.b)},
k(a){var t=this,s=A.hr(A.cP(t)),r=A.ak(A.fF(t)),q=A.ak(A.fE(t)),p=A.ak(A.hH(t)),o=A.ak(A.hJ(t)),n=A.ak(A.hK(t)),m=A.du(A.hI(t)),l=t.b,k=l===0?"":A.du(l)
l=s+"-"+r
if(t.c)return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
a1(){var t=this,s=A.cP(t)>=-9999&&A.cP(t)<=9999?A.hr(A.cP(t)):A.jA(A.cP(t)),r=A.ak(A.fF(t)),q=A.ak(A.fE(t)),p=A.ak(A.hH(t)),o=A.ak(A.hJ(t)),n=A.ak(A.hK(t)),m=A.du(A.hI(t)),l=t.b,k=l===0?"":A.du(l)
l=s+"-"+r
if(t.c)return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k},
$iU:1}
A.dv.prototype={
$1(a){if(a==null)return 0
return A.b2(a)},
$S:11}
A.dw.prototype={
$1(a){var t,s,r
if(a==null)return 0
for(t=a.length,s=0,r=0;r<6;++r){s*=10
if(r<t){if(!(r<t))return A.b(a,r)
s+=a.charCodeAt(r)^48}}return s},
$S:11}
A.aJ.prototype={
I(a,b){if(b==null)return!1
return b instanceof A.aJ&&this.a===b.a},
gv(a){return B.a.gv(this.a)},
F(a,b){return B.a.F(this.a,u.d.a(b).a)},
k(a){var t,s,r,q,p,o=this.a,n=B.a.u(o,36e8),m=o%36e8
if(o<0){n=0-n
o=0-m
t="-"}else{o=m
t=""}s=B.a.u(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.a.u(o,1e6)
p=q<10?"0":""
return t+n+":"+r+s+":"+p+q+"."+B.d.b9(B.a.k(o%1e6),6,"0")},
$iU:1}
A.em.prototype={
k(a){return this.aN()}}
A.y.prototype={}
A.cu.prototype={
k(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.aK(t)
return"Assertion failed"}}
A.c_.prototype={}
A.ab.prototype={
gap(){return"Invalid argument"+(!this.a?"(s)":"")},
gao(){return""},
k(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.l(q),o=t.gap()+r+p
if(!t.a)return o
return o+t.gao()+": "+A.aK(t.gaD())},
gaD(){return this.b}}
A.bS.prototype={
gaD(){return A.ik(this.b)},
gap(){return"RangeError"},
gao(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.l(r):""
else if(r==null)t=": Not greater than or equal to "+A.l(s)
else if(r>s)t=": Not in inclusive range "+A.l(s)+".."+A.l(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.l(s)
return t}}
A.cC.prototype={
gaD(){return A.e(this.b)},
gap(){return"RangeError"},
gao(){if(A.e(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gj(a){return this.f}}
A.cM.prototype={
k(a){var t,s,r,q,p,o,n,m,l=this,k={},j=new A.aV("")
k.a=""
t=l.c
for(s=t.length,r=0,q="",p="";r<s;++r,p=", "){o=t[r]
j.a=q+p
q=A.aK(o)
q=j.a+=q
k.a=", "}l.d.H(0,new A.dQ(k,j))
n=A.aK(l.a)
m=j.k(0)
return"NoSuchMethodError: method not found: '"+l.b.a+"'\nReceiver: "+n+"\nArguments: ["+m+"]"}}
A.c2.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.d3.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.bY.prototype={
k(a){return"Bad state: "+this.a}}
A.cz.prototype={
k(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.aK(t)+"."}}
A.cN.prototype={
k(a){return"Out of Memory"},
$iy:1}
A.bX.prototype={
k(a){return"Stack Overflow"},
$iy:1}
A.en.prototype={
k(a){return"Exception: "+this.a}}
A.dE.prototype={
k(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.d.C(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.cD.prototype={
k(a){return"IntegerDivisionByZeroException"},
$iy:1}
A.i.prototype={
af(a,b){return A.jt(this,A.A(this).i("i.E"),b)},
b7(a,b,c){var t=A.A(this)
return A.jJ(this,t.D(c).i("1(i.E)").a(b),t.i("i.E"),c)},
E(a,b){var t
for(t=this.gq(this);t.l();)if(J.q(t.gm(),b))return!0
return!1},
a7(a,b,c,d){var t,s
d.a(b)
A.A(this).D(d).i("1(1,i.E)").a(c)
for(t=this.gq(this),s=b;t.l();)s=c.$2(s,t.gm())
return s},
V(a,b){var t,s,r=this.gq(this)
if(!r.l())return""
t=J.av(r.gm())
if(!r.l())return t
if(b.length===0){s=t
do s+=J.av(r.gm())
while(r.l())}else{s=t
do s=s+b+J.av(r.gm())
while(r.l())}return s.charCodeAt(0)==0?s:s},
gj(a){var t,s=this.gq(this)
for(t=0;s.l();)++t
return t},
gA(a){return!this.gq(this).l()},
gP(a){return!this.gA(this)},
B(a,b){var t,s
A.cX(b,"index")
t=this.gq(this)
for(s=b;t.l();){if(s===0)return t.gm();--s}throw A.h(A.dF(b,b-s,this,"index"))},
k(a){return A.jD(this,"(",")")}}
A.V.prototype={
k(a){return"MapEntry("+A.l(this.a)+": "+A.l(this.b)+")"}}
A.aR.prototype={
gv(a){return A.v.prototype.gv.call(this,0)},
k(a){return"null"}}
A.v.prototype={$iv:1,
I(a,b){return this===b},
gv(a){return A.cQ(this)},
k(a){return"Instance of '"+A.cR(this)+"'"},
b8(a,b){throw A.h(A.hF(this,u.B.a(b)))},
gN(a){return A.lU(this)},
toString(){return this.k(this)}}
A.aV.prototype={
gj(a){return this.a.length},
k(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ik4:1}
A.dm.prototype={
$2(a,b){return u._.a(a).a2(0,A.d7(A.e(b)))},
$S:34}
A.dn.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.dp.prototype={
$1(a){return u.J.a(a).c},
$S:5}
A.dq.prototype={
$1(a){return u.J.a(a).a},
$S:5}
A.dr.prototype={
$1(a){return u.J.a(a).b},
$S:5}
A.ds.prototype={
$1(a){return A.e(a)<0},
$S:12}
A.dt.prototype={
$2(a,b){var t,s,r,q
A.e(a)
A.e(b)
t=this.a
s=t.length
if(!(b>=0&&b<s))return A.b(t,b)
r=t[b]
if(!(a>=0&&a<s))return A.b(t,a)
q=B.a.F(r,t[a])
return q!==0?q:B.a.F(a,b)},
$S:4}
A.e7.prototype={
$1(a){return J.q(u.P.a(a).h(0,"id"),this.a)},
$S:2}
A.e8.prototype={
$2(a,b){return b==null?a:b+": "+a},
$S:32}
A.e1.prototype={
$2(a,b){var t=u.U,s=t.a(a).a
t=t.a(b).a
return B.d.F(s[0]+s[2]+s[1],t[0]+t[2]+t[1])},
$S:33}
A.fn.prototype={
$1(a){var t=A.J(this.a.h(0,a))
return t==null?0:t},
$S:13}
A.fm.prototype={
$1(a){return u.U.a(a).a[0]!==this.a.h(0,"today")},
$S:16}
A.dC.prototype={
$2(a,b){var t,s,r=u.g.a(this.a.h(0,a))
if(r==null)r=B.e
t=u.P
r=J.bq(r,t)
s=r.$ti
t=A.hw(new A.a1(r,s.i("w(m.E)").a(new A.dD(b)),s.i("a1<m.E>")),t)
return A.B(t==null?null:J.E(t,"name"))},
$S:17}
A.dD.prototype={
$1(a){return J.q(u.P.a(a).h(0,"id"),this.a)},
$S:2}
A.dB.prototype={
$1(a){var t=A.J(this.a.h(0,a))
return t==null?0:t},
$S:13}
A.dy.prototype={
$1(a){var t=u.bR
return new A.a1(new A.aQ(u.q.a(a),t),t.i("w(i.E)").a(new A.dz()),t.i("a1<i.E>")).V(0,", ")},
$S:18}
A.dz.prototype={
$1(a){return A.j(a).length!==0},
$S:19}
A.dA.prototype={
$1(a){return A.h4(this.a.h(0,a))?A.bW(this.b.$1(a),!0):null},
$S:15}
A.dx.prototype={
$2(a,b){return A.e(a)+A.e(u.f.a(b).h(0,"ml"))},
$S:21}
A.e2.prototype={
$1(a){var t=a.h(0,0)
t.toString
t=A.b2(t)
if(!(t>=0&&t<10))return A.b("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)
return"\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef"[t]},
$S:3}
A.e4.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.d.b5("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:3}
A.e3.prototype={
$1(a){return A.l(a.h(0,1))+","},
$S:3}
A.c0.prototype={
gb3(){var t=A.B(this.a.h(0,"feed_unit"))
return t==null?"bag":t},
gaA(){var t=A.B(this.a.h(0,"egg_unit"))
return t==null?"piece":t},
b2(a,b){var t
switch(a){case"bag":if(b==null){t=A.J(this.a.h(0,"bag_kg"))
t=(t==null?50:t)*1000}else t=b
break
case"mon":t=A.J(this.a.h(0,"mon_g"))
if(t==null)t=4e4
break
default:t=1000
break}return t},
b1(a,b){var t=this.gb3(),s=u.t,r=A.f([a,10],s)
s=A.f([this.b2(t,b)],s)
return A.fP(A.O(A.r(r),A.r(s)),1)+" "+A.hY(t)},
aB(a){return this.b1(a,null)},
ag(a){var t,s,r,q,p,o=null,n=B.d3.h(0,this.gaA())
n.toString
t=B.a.T(a,n)
s=B.a.p(a,n)
if(n===1){n=A.t(A.x(a),o)+"\u099f\u09bf"
r=A.t(A.x(a),o)+" eggs"
return $.d?n:r}n=A.t(A.x(t),o)
r=A.hX(this.gaA())
if(s===0)q=""
else{q=" "+A.t(A.x(s),o)+"\u099f\u09bf"
p=" + "+A.t(A.x(s),o)
q=$.d?q:p}return n+" "+r+q}}
A.e9.prototype={
$6$about$more$n$time(a,b,c,d,e,f){var t,s,r,q,p
u.P.a(d)
for(t=this.a,s=t.$ti,t=new A.C(t,t.gj(0),s.i("C<m.E>")),s=s.i("m.E"),r=this.b;t.l();){q=t.d
if(q==null)q=s.a(q)
p=!1
if(J.q(q.h(0,"task"),a))if(!(J.q(q.h(0,"state"),"done")&&J.q(q.h(0,"due_on"),b)))if(J.q(q.h(0,"state"),"later")){q=A.j(q.h(0,"until"))
if(q===r)q=0
else q=q<r?-1:1
q=q>0}else q=p
else q=!0
else q=p
if(q)return}t=A.hD(u.N,u.z)
t.t(0,"task",a)
t.t(0,"kind",B.c.gb4(a.split(":")))
t.t(0,"due_on",b)
t.t(0,"time",f)
t.t(0,"about",c)
t.t(0,"n",e)
t.U(0,d)
B.c.n(this.c,t)},
$2(a,b){return this.$6$about$more$n$time(a,b,null,B.j,null,null)},
$4$about$n(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.j,d,null)},
$4$about$time(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.j,null,d)},
$3$about(a,b,c){return this.$6$about$more$n$time(a,b,c,B.j,null,null)},
$4$n$time(a,b,c,d){return this.$6$about$more$n$time(a,b,null,B.j,c,d)},
$4$about$more(a,b,c,d){return this.$6$about$more$n$time(a,b,c,d,null,null)},
$5$about$more$time(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,null,e)},
$S:23}
A.ea.prototype={
$1(a){return J.q(u.P.a(a).h(0,"state"),"milking")},
$S:2}
A.eb.prototype={
$1(a){u.P.a(a)
return J.q(a.h(0,"on"),this.b)&&J.q(a.h(0,"session"),this.a.a)},
$S:2}
A.ed.prototype={
$1(a){var t,s
u.P.a(a)
t=A.l(a.h(0,"due_on"))
s=a.h(0,"time")
return t+" "+A.l(s==null?"99":s)+" "+A.l(a.h(0,"task"))},
$S:24}
A.ec.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
t=this.a
return J.hh(t.$1(a),t.$1(b))},
$S:25}
A.dW.prototype={
gj(a){return this.b},
G(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b===0)return
t=g.b
s=t+b
g.bp(B.a.L(s+7,3))
if(b===8&&(t&7)===0&&a>=0&&a<=255){r=g.a
q=B.a.L(t,3)
r.$flags&2&&A.o(r)
if(!(q<r.length))return A.b(r,q)
r[q]=a
g.b=s
return}for(r=g.a,q=r.length,p=r.$flags|0,o=b;o>0;o=k){n=B.a.L(t,3)
m=8-(t&7)
l=o<m?o:m
k=o-l
j=B.a.Y(a,k)
i=B.a.J(1,l)
if(!(n<q))return A.b(r,n)
h=r[n]
i=B.a.J((j&i-1)>>>0,m-l)
p&2&&A.o(r)
r[n]=(h|i)>>>0
t+=l}g.b=s},
k(a){var t,s,r,q,p,o,n,m,l,k=this.b,j=new Uint8Array(k),i=B.a.L(k,3)
for(t=this.a,s=t.length,r=0,q=0;q<i;++q){if(!(q<s))return A.b(t,q)
p=t[q]
for(o=7;o>=0;--o,r=n){n=r+1
m=B.a.av(p,o)
if(!(r>=0&&r<k))return A.b(j,r)
j[r]=(m&1)+48}}l=k&7
if(l>0){if(!(i<s))return A.b(t,i)
p=t[i]
for(q=0;q<l;++q,r=n){n=r+1
t=B.a.av(p,7-q)
if(!(r>=0&&r<k))return A.b(j,r)
j[r]=(t&1)+48}}return A.k5(j)},
bp(a){var t,s,r=this.a,q=r.length
if(q<a){t=q===0?4:q*2
while(t<a)t*=2
s=new Uint8Array(t)
B.h.aa(s,0,q,r)
this.a=s}}}
A.dY.prototype={
$1(a){return A.e(a)>255},
$S:12}
A.bQ.prototype={
gj(a){return this.b.length},
gM(a){return this.b.length*8},
ah(a){var t,s,r
for(t=this.b,s=t.length,r=0;r<s;++r)a.G(t[r],8)},
$iaS:1,
ga4(){return B.da}}
A.cU.prototype={
ah(a){var t,s,r,q,p=this.a,o=p.length,n=B.a.p(o,3),m=o-n
for(t=0;t<m;t+=3){s=p[t]
r=t+1
if(!(r<o))return A.b(p,r)
r=p[r]
q=t+2
if(!(q<o))return A.b(p,q)
a.G(s*100+r*10+p[q],10)}switch(n){case 2:s=o-2
if(!(s>=0))return A.b(p,s)
s=p[s]
r=o-1
if(!(r>=0))return A.b(p,r)
a.G(s*10+p[r],7)
break
case 1:if(o===0)A.L(A.fy())
s=o-1
if(!(s>=0))return A.b(p,s)
a.G(p[s],4)
break}},
gj(a){return this.a.length},
gM(a){var t=this.a.length,s=B.a.p(t,3),r=(t/3|0)*10
if(s===1)r+=4
else if(s===2)r+=7
return r},
$iaS:1,
ga4(){return B.d8}}
A.cS.prototype={
ah(a){var t,s,r,q,p,o=this.a,n=o.length,m=B.a.p(n,2),l=n-m
for(t=0;t<l;t+=2){s=$.hd()
r=J.G(s)
q=r.h(s,o.charCodeAt(t))
q.toString
p=t+1
if(!(p<n))return A.b(o,p)
p=r.h(s,o.charCodeAt(p))
p.toString
a.G(q*45+p,11)}if(m>0){s=$.hd()
r=n-1
if(!(r>=0))return A.b(o,r)
r=J.E(s,o.charCodeAt(r))
r.toString
a.G(r,6)}},
gj(a){return this.a.length},
gM(a){var t=this.a.length,s=B.a.p(t,2),r=B.a.u(t,2)*11
return s===1?r+6:r},
$iaS:1,
ga4(){return B.d9}}
A.dV.prototype={
$0(){var t,s=A.bI(91,null,!1,u.I)
for(t=0;t<45;++t)B.c.t(s,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".charCodeAt(t),t)
return s},
$S:26}
A.cT.prototype={
ga4(){return B.db},
gj(a){return 0},
gM(a){var t,s=this.a
A:{if(s<128){t=8
break A}if(s<16384){t=16
break A}t=24
break A}return t},
ah(a){var t=this.a
if(t<128)a.G(t,8)
else if(t<16384)a.G(t|32768,16)
else a.G(t|12582912,24)},
$iaS:1}
A.dZ.prototype={
aN(){return"QrErrorCorrectLevel."+this.b}}
A.dG.prototype={
k(a){return"Input too long. "+this.a+" > "+this.b}}
A.bd.prototype={
aN(){return"QrMode."+this.b},
aG(a){var t,s=null
if(a<1||a>40)throw A.h(A.T(a,1,40,"type",s))
if(a<10){t=8
switch(this.a){case 0:t=10
break
case 1:t=9
break
case 2:break
case 3:break
case 4:t=0
break
default:t=s}return t}else if(a<27){switch(this.a){case 0:t=12
break
case 1:t=11
break
case 2:t=16
break
case 3:t=10
break
case 4:t=0
break
default:t=s}return t}else{switch(this.a){case 0:t=14
break
case 1:t=13
break
case 2:t=16
break
case 3:t=12
break
case 4:t=0
break
default:t=s}return t}}}
A.e_.prototype={
bE(a){var t,s,r,q
for(t=A.jU(a),s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.ae)(t),++q)B.c.n(r,t[q])}}
A.cV.prototype={
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.b(t,b)
return t[b]},
gj(a){return this.a.length},
bU(a){var t,s,r,q,p,o,n,m,l="must be >= 1",k=a.a,j=k.length,i=this.a,h=i.length,g=h+j-1,f=new Uint8Array(g)
for(t=0;t<h;++t){s=i[t]
if(s===0)continue
if(s>=1){r=$.ct()
if(!(s<256))return A.b(r,s)
q=r[s]}else q=A.L(A.aw(s,"n",l))
for(p=0;p<j;++p){o=k[p]
if(o===0)continue
r=t+p
if(!(r<g))return A.b(f,r)
n=f[r]
if(o>=1){m=$.ct()
if(!(o<256))return A.b(m,o)
m=m[o]}else m=A.L(A.aw(o,"n",l))
m=$.dk()[B.a.p(q+m,255)]
if(!(r<g))return A.b(f,r)
f[r]=(n^m)>>>0}}return new A.cV(f)},
bT(a){var t,s,r,q,p,o,n,m,l,k,j="must be >= 1",i=a.a,h=i.length,g=this.a,f=g.length-h
if(f<0)return this
t=new Uint8Array(A.kL(g))
s=f+1
if(0>=h)return A.b(i,0)
r=A.lW(i[0])
for(g=t.length,q=0;q<s;++q){if(!(q<g))return A.b(t,q)
p=t[q]
if(p===0)continue
if(p>=1){f=$.ct()
if(!(p<256))return A.b(f,p)
f=f[p]}else f=A.L(A.aw(p,"n",j))
o=f-r
for(n=0;n<h;++n){m=i[n]
if(m===0)continue
f=q+n
if(!(f<g))return A.b(t,f)
l=t[f]
if(m>=1){k=$.ct()
if(!(m<256))return A.b(k,m)
k=k[m]}else k=A.L(A.aw(m,"n",j))
k=$.dk()[B.a.p(k+o,255)]
t.$flags&2&&A.o(t)
t[f]=(l^k)>>>0}}return A.e0(B.h.bd(t,s),0)}}
A.dX.prototype={
sbl(a){this.e=u.u.a(a)}}
A.bR.prototype={
by(a,b,c){var t=this.e,s=a*this.a+b,r=c?2:1
t.$flags&2&&A.o(t)
if(!(s>=0&&s<t.length))return A.b(t,s)
t[s]=r},
au(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
for(t=this.e,s=this.a,r=-1;r<=7;++r){q=a+r
if(q<=-1||s<=q)continue
for(q*=s,p=0<=r,o=r<=6,n=r!==0,m=r===6,l=2<=r,k=r<=4,j=-1;j<=7;++j){i=b+j
if(i<=-1||s<=i)continue
h=!1
if(p)if(o)h=j===0||j===6
g=!0
if(!h){h=!1
if(0<=j)if(j<=6)h=!n||m
if(!h){h=l&&k&&2<=j&&j<=4
g=h}}i=q+i
h=g?2:1
t.$flags&2&&A.o(t)
if(!(i>=0&&i<t.length))return A.b(t,i)
t[i]=h}}},
bz(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b-1
if(!(c>=0&&c<40))return A.b(B.u,c)
t=B.u[c]
for(c=t.length,s=this.e,r=this.a,q=s.length,p=0;p<c;++p)for(o=0;o<c;++o){n=t[p]
m=t[o]
l=n*r+m
if(!(l<q))return A.b(s,l)
if(s[l]!==0)continue
for(k=-2;k<=2;++k)for(l=(n+k)*r,j=k!==-2,i=k!==2,h=k===0,g=-2;g<=2;++g){f=!0
if(j)if(i){if(g!==-2)if(g!==2)e=h&&g===0
else e=f
else e=f
f=e}e=l+(m+g)
d=f?2:1
s.$flags&2&&A.o(s)
if(!(e>=0&&e<q))return A.b(s,e)
s[e]=d}}},
bA(){var t,s,r,q,p,o,n,m
for(t=this.a,s=t-8,r=this.e,q=r.length,p=8;p<s;++p){o=p*t+6
if(!(o<q))return A.b(r,o)
if(r[o]!==0)continue
n=(p&1)===0?2:1
r.$flags&2&&A.o(r)
r[o]=n}for(t=6*t,m=8;m<s;++m){o=t+m
if(!(o<q))return A.b(r,o)
if(r[o]!==0)continue
n=(m&1)===0?2:1
r.$flags&2&&A.o(r)
r[o]=n}},
aV(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=A.lj((k.c.a<<3|a)>>>0)
for(t=k.a,s=t-15,r=k.e,q=!b,p=r.$flags|0,o=0;o<15;++o){n=q&&(B.a.a_(j,o)&1)===1
if(o<6){m=o*t+8
l=n?2:1
p&2&&A.o(r)
if(!(m<r.length))return A.b(r,m)
r[m]=l}else if(o<8){m=(o+1)*t+8
l=n?2:1
p&2&&A.o(r)
if(!(m<r.length))return A.b(r,m)
r[m]=l}else{m=(s+o)*t+8
l=n?2:1
p&2&&A.o(r)
if(!(m>=0&&m<r.length))return A.b(r,m)
r[m]=l}}for(s=8*t,o=0;o<15;++o){n=q&&(B.a.a_(j,o)&1)===1
if(o<8){m=s+(t-o-1)
l=n?2:1
p&2&&A.o(r)
if(!(m>=0&&m<r.length))return A.b(r,m)
r[m]=l}else{m=15-o-1
if(o<9){m=s+(m+1)
l=n?2:1
p&2&&A.o(r)
if(!(m<r.length))return A.b(r,m)
r[m]=l}else{m=s+m
l=n?2:1
p&2&&A.o(r)
if(!(m<r.length))return A.b(r,m)
r[m]=l}}}k.by(t-8,8,q)},
aW(a){var t,s,r,q,p,o,n,m=A.lk(this.b)
for(t=this.a,s=this.e,r=!a,q=0;q<18;++q){p=r&&(B.a.a_(m,q)&1)===1
o=B.a.u(q,3)*t+(B.a.p(q,3)+t-8-3)
n=p?2:1
s.$flags&2&&A.o(s)
if(!(o>=0&&o<s.length))return A.b(s,o)
s[o]=n}for(q=0;q<18;++q){p=r&&(B.a.a_(m,q)&1)===1
o=(B.a.p(q,3)+t-8-3)*t+B.a.u(q,3)
n=p?2:1
s.$flags&2&&A.o(s)
if(!(o>=0&&o<s.length))return A.b(s,o)
s[o]=n}},
bu(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
u.aH.a(a)
t=this.a
s=t-1
for(r=this.e,q=a.length,p=r.length,o=r.$flags|0,n=s,m=-1,l=0;n>0;n-=2){if(n===6)--n
for(;;){if(!(0<=s&&s<t))break
for(k=s*t,j=0;j<2;++j){i=k+(n-j)
if(!(i>=0&&i<p))return A.b(r,i)
if(r[i]!==0)continue
h=l>>>3
g=l+1
f=h<q&&(B.a.av(a[h],7-(l&7))&1)===1
e=B.I.bf(f,!1)?2:1
o&2&&A.o(r)
r[i]=e
l=g}s+=m}s-=m
m=-m}},
bi(a,b){var t,s,r,q,p,o,n,m,l,k=A.kR(a)
for(t=this.a,s=b.length,r=this.e,q=r.length,p=r.$flags|0,o=0,n=0;n<t;++n)for(m=0;m<t;++m,++o){if(!(o>=0&&o<s))return A.b(b,o)
if(b[o]===0&&k.$2(n,m)){if(!(o<q))return A.b(r,o)
l=r[o]
p&2&&A.o(r)
r[o]=l^3}}}}
A.fb.prototype={
$2(a,b){return(a+b&1)===0},
$S:1}
A.fc.prototype={
$2(a,b){return(a&1)===0},
$S:1}
A.fd.prototype={
$2(a,b){return B.a.p(b,3)===0},
$S:1}
A.fe.prototype={
$2(a,b){return B.a.p(a+b,3)===0},
$S:1}
A.ff.prototype={
$2(a,b){return(B.a.u(a,2)+B.a.u(b,3)&1)===0},
$S:1}
A.fg.prototype={
$2(a,b){var t=a*b
return B.a.p(t,2)+B.a.p(t,3)===0},
$S:1}
A.fh.prototype={
$2(a,b){var t=a*b
return(B.a.p(t,2)+B.a.p(t,3)&1)===0},
$S:1}
A.fi.prototype={
$2(a,b){return(B.a.p(a*b,3)+B.a.p(a+b,2)&1)===0},
$S:1}
A.cW.prototype={}
A.ez.prototype={
$1(a){$.aG=u.P.a(J.E(a,0))
return null},
$S:28}
A.eA.prototype={
$1(a){return $.d=A.h_(J.E(a,0))},
$S:29}
A.eB.prototype={
$1(a){var t=J.G(a)
return A.ll(A.j(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:30}
A.eM.prototype={
$1(a){var t=J.G(a),s=u.j,r=u.S,q=A.bJ(s.a(t.h(a,0)),!0,r)
r=A.bJ(s.a(t.h(a,1)),!0,r)
return A.O(A.r(q),A.r(r))},
$S:14}
A.eX.prototype={
$1(a){var t=J.G(a)
return A.aH(A.j(t.h(a,0)),A.e(t.h(a,1)))},
$S:0}
A.f4.prototype={
$1(a){return A.hU(u.P.a(J.E(a,0)),A.j($.aG.h(0,"today")))},
$S:6}
A.f5.prototype={
$1(a){var t,s,r,q,p=u.g.a($.aG.h(0,"holds"))
if(p==null)p=B.e
p=J.bq(p,u.P)
t=J.G(a)
s=A.j(t.h(a,0))
r=A.j(t.h(a,1))
q=A.B(t.h(a,2))
return A.jC(p,A.B(t.h(a,3)),q,r,s)},
$S:7}
A.f6.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.f([],u.Y)
for(t=A.fM($.aG),s=t.length,r=u.N,q=u.z,p=0;p<t.length;t.length===s||(0,A.ae)(t),++p){o=t[p]
n=A.hC(r,q)
n.U(0,o)
n.U(0,A.iv(A.fL($.aG,o)))
m.push(n)}return m},
$S:7}
A.f7.prototype={
$1(a){return A.lP($.aG)},
$S:0}
A.f8.prototype={
$1(a){var t=J.G(a)
return A.iv(A.jB($.aG,A.j(t.h(a,0)),u.P.a(t.h(a,1))))},
$S:35}
A.f9.prototype={
$1(a){return A.hE(A.j(J.E(a,0)))},
$S:0}
A.eC.prototype={
$1(a){return B.cb},
$S:6}
A.eD.prototype={
$1(a){return A.fD(A.j(J.E(a,0)))},
$S:0}
A.eE.prototype={
$1(a){return A.hR(A.j(J.E(a,0)))},
$S:0}
A.eF.prototype={
$1(a){return A.k2(A.j(J.E(a,0)))},
$S:0}
A.eG.prototype={
$1(a){return A.k3(A.j(J.E(a,0)))},
$S:0}
A.eH.prototype={
$1(a){var t=J.G(a),s=u.N
return A.a0(["name",A.jH(A.j(t.h(a,0))),"icon",A.jG(A.j(t.h(a,0)))],s,s)},
$S:36}
A.eI.prototype={
$1(a){return A.a0(["birds",B.Q,"cattle",B.bz],u.N,u.aY)},
$S:37}
A.eJ.prototype={
$1(a){return A.t(A.x(A.e(J.E(a,0))),null)},
$S:0}
A.eK.prototype={
$1(a){return A.t(A.j(J.E(a,0)),null)},
$S:0}
A.eL.prototype={
$1(a){var t=J.G(a)
return A.cZ(A.e(t.h(a,0)),A.e(t.h(a,1)),null)},
$S:0}
A.eN.prototype={
$1(a){return A.k0(A.j(J.E(a,0)))},
$S:38}
A.eO.prototype={
$1(a){var t=J.G(a)
return A.bW(A.e(t.h(a,0)),A.h_(t.h(a,1)))},
$S:0}
A.eP.prototype={
$1(a){return A.fJ(A.e(J.E(a,0)))},
$S:0}
A.eQ.prototype={
$1(a){return A.aU(A.j(J.E(a,0)))},
$S:0}
A.eR.prototype={
$1(a){var t,s,r=A.jP(A.Y(A.j(J.E(a,0))))-1
if(!(r>=0&&r<7))return A.b(B.v,r)
t=B.v[r]
r=t.a
s=t.b
return $.d?r:s},
$S:0}
A.eS.prototype={
$1(a){return A.k1(A.j(J.E(a,0)),A.j($.aG.h(0,"today")))},
$S:0}
A.eT.prototype={
$1(a){var t,s,r,q=A.j(J.E(a,0)),p=A.b2(B.d.C(q,0,2)),o=B.d.a5(q,3)
if(p<4||p>=20)t="\u09b0\u09be\u09a4"
else if(p<6)t="\u09ad\u09cb\u09b0"
else{if(p<12)q="\u09b8\u0995\u09be\u09b2"
else if(p<15)q="\u09a6\u09c1\u09aa\u09c1\u09b0"
else q=p<18?"\u09ac\u09bf\u0995\u09be\u09b2":"\u09b8\u09a8\u09cd\u09a7\u09cd\u09af\u09be"
t=q}s=B.a.p(p,12)
if(s===0)s=12
q=""+s+":"
if($.d)q=t+" "+A.t(q+o,null)
else{r=p<12?"am":"pm"
r=q+o+" "+r
q=r}return q},
$S:0}
A.eU.prototype={
$1(a){var t=J.G(a)
return A.dh().b1(A.e(t.h(a,0)),A.J(t.h(a,1)))},
$S:0}
A.eV.prototype={
$1(a){var t=J.G(a)
return A.dh().b2(A.j(t.h(a,0)),A.J(t.h(a,1)))},
$S:14}
A.eW.prototype={
$1(a){return A.dh().gb3()},
$S:0}
A.eY.prototype={
$1(a){return A.hY(A.j(J.E(a,0)))},
$S:0}
A.eZ.prototype={
$1(a){return A.dh().gaA()},
$S:0}
A.f_.prototype={
$1(a){return A.hX(A.j(J.E(a,0)))},
$S:0}
A.f0.prototype={
$1(a){return A.dh().ag(A.e(J.E(a,0)))},
$S:0}
A.f1.prototype={
$1(a){return A.fQ(A.e(J.E(a,0)))},
$S:0}
A.f2.prototype={
$1(a){return A.bg(A.e(J.E(a,0)))},
$S:0}
A.f3.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.j(J.E(a,0)),g=new A.e_(A.f([],u.v))
g.bE(h)
t=A.jT(B.z,g,1)
s=A.jV(new A.dX(t,B.z,t*4+17,g))
g=u.s
h=A.f([],g)
for(r=s.a,q=s.e,p=q.length,o=r-1,n=0;n<r;++n){m=A.f([],g)
for(l=n*r,k=r<=n,j=0;j<r;++j){if(k)A.L(A.T(n,0,o,"row",null))
if(r<=j)A.L(A.T(j,0,o,"col",null))
i=l+j
if(!(i<p))return A.b(q,i)
m.push(q[i]===2?"1":"0")}h.push(B.c.aF(m))}return h},
$S:6}
A.fv.prototype={
$2(a,b){var t
A.j(a)
A.j(b)
t=$.iV().h(0,a)
t.toString
return B.q.bJ(t.$1(u.j.a(B.q.bH(b,null))),null)},
$S:39};(function aliases(){var t=J.aA.prototype
t.be=t.k})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1,r=hunkHelpers.installStaticTearOff
t(J,"kV","jF",61)
s(A,"l7","l9",3)
s(A,"lK","kJ",8)
r(A,"lo",0,function(){return{culled:B.b,dead:B.b,moved:B.b,placed:B.b,sold:B.b}},["$5$culled$dead$moved$placed$sold"],["ja"],41,0)
r(A,"lB",0,function(){return{avgG:B.b,birds:B.b}},["$2$avgG$birds"],["jm"],42,0)
r(A,"lx",0,function(){return{feedG:B.b,weightG:B.b}},["$2$feedG$weightG"],["ji"],43,0)
r(A,"lv",0,function(){return{ageDays:B.b,feedG:B.b,placed:B.b,weightG:B.b}},["$4$ageDays$feedG$placed$weightG"],["ho"],44,0)
r(A,"lq",0,function(){return{costP:B.b,weightG:B.b}},["$2$costP$weightG"],["jc"],45,0)
r(A,"lD",0,function(){return{costP:B.b,priceP:B.b}},["$2$costP$priceP"],["jo"],46,0)
r(A,"lz",0,function(){return{avgG:B.b,birds:B.b,deathPer100k:B.b,feedG:B.b,feedPriceP:B.b,gainG:B.b,otherP:B.b,priceTodayP:B.b,priceTomorrowP:B.b}},["$9$avgG$birds$deathPer100k$feedG$feedPriceP$gainG$otherP$priceTodayP$priceTomorrowP"],["jk"],47,0)
r(A,"lA",0,function(){return{eggs:B.b,hens:B.b}},["$2$eggs$hens"],["jl"],48,0)
r(A,"ly",0,function(){return{eggs:B.b,feedG:B.b,feedPriceP:B.b,hens:B.b}},["$4$eggs$feedG$feedPriceP$hens"],["jj"],49,0)
r(A,"lw",0,function(){return{baseFatX100:B.b,baseP:B.b,fatX100:B.b,stepP:B.b}},["$4$baseFatX100$baseP$fatX100$stepP"],["jh"],50,0)
r(A,"lp",0,function(){return{cycleDays:B.b,dryDays:B.b,gestationDays:B.b,served:B.b}},["$4$cycleDays$dryDays$gestationDays$served"],["jb"],51,0)
r(A,"lt",0,function(){return{perDay:B.b,stock:B.b}},["$2$perDay$stock"],["jf"],52,0)
r(A,"ln",0,function(){return{priceP:B.b,qty:B.b}},["$2$priceP$qty"],["j8"],53,0)
r(A,"lr",0,function(){return{cashP:B.b,creditP:B.b,days:B.b}},["$3$cashP$creditP$days"],["jd"],54,0)
r(A,"lG",0,function(){return{days:B.b,lastDose:B.b}},["$2$days$lastDose"],["hp"],55,0)
r(A,"lC",0,function(){return{days:B.b,lastDose:B.b,today:B.b}},["$3$days$lastDose$today"],["jn"],56,0)
r(A,"ls",0,function(){return{birds:B.b,capacity:B.b,lengthCm:B.b,sqftX100:B.b,widthCm:B.b}},["$5$birds$capacity$lengthCm$sqftX100$widthCm"],["je"],57,0)
r(A,"lF",0,function(){return{least:B.b,times:B.b,value:B.b,yesterday:B.b}},["$4$least$times$value$yesterday"],["js"],58,0)
r(A,"lm",0,function(){return{on:B.b,placedOn:B.b}},["$2$on$placedOn"],["j7"],59,0)
r(A,"lu",0,function(){return{utcSeconds:B.b}},["$1$utcSeconds"],["jg"],60,0)
r(A,"lE",0,function(){return{lastServerSeconds:B.b,phoneSeconds:B.b}},["$2$lastServerSeconds$phoneSeconds"],["jr"],40,0)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.v,null)
r(A.v,[A.fA,J.cE,A.bV,J.ah,A.i,A.bs,A.y,A.m,A.e5,A.C,A.bK,A.ar,A.bO,A.b8,A.aX,A.ao,A.N,A.bc,A.bt,A.aY,A.aC,A.cG,A.ay,A.ee,A.dR,A.et,A.H,A.dM,A.bH,A.bG,A.bB,A.ca,A.c3,A.d0,A.df,A.ek,A.ew,A.aa,A.da,A.eu,A.ck,A.dd,A.c9,A.cq,A.cy,A.cA,A.eq,A.ex,A.I,A.aj,A.aJ,A.em,A.cN,A.bX,A.en,A.dE,A.cD,A.V,A.aR,A.aV,A.c0,A.dW,A.bQ,A.cU,A.cS,A.cT,A.dG,A.e_,A.cV,A.dX,A.bR,A.cW])
r(J.cE,[J.by,J.bA,J.bD,J.ba,J.bb,J.b9,J.az])
r(J.bD,[J.aA,J.z,A.aP,A.bM])
r(J.aA,[J.cO,J.aW,J.al])
s(J.cF,A.bV)
s(J.dH,J.z)
r(J.b9,[J.bz,J.cH])
r(A.i,[A.aD,A.p,A.aO,A.a1,A.aQ,A.c7,A.d5,A.de,A.bk])
r(A.aD,[A.aI,A.cr])
s(A.c6,A.aI)
s(A.c5,A.cr)
s(A.ai,A.c5)
r(A.y,[A.bF,A.c_,A.cI,A.d4,A.cY,A.d9,A.bE,A.cu,A.ab,A.cM,A.c2,A.d3,A.bY,A.cz])
s(A.bh,A.m)
s(A.b7,A.bh)
r(A.p,[A.S,A.aN,A.aM])
r(A.S,[A.bZ,A.am,A.bU,A.dc])
s(A.bx,A.aO)
r(A.N,[A.b_,A.ad,A.aE])
r(A.b_,[A.D,A.cd])
r(A.ad,[A.ce,A.cf,A.cg,A.bi,A.n])
r(A.aE,[A.bj,A.ch,A.ci])
s(A.bl,A.bc)
s(A.c1,A.bl)
s(A.bu,A.c1)
s(A.X,A.bt)
r(A.aC,[A.bv,A.cj])
s(A.bw,A.bv)
r(A.ay,[A.cx,A.cw,A.d2,A.fr,A.ft,A.dN,A.ej,A.dv,A.dw,A.dp,A.dq,A.dr,A.ds,A.e7,A.fn,A.fm,A.dD,A.dB,A.dy,A.dz,A.dA,A.e2,A.e4,A.e3,A.e9,A.ea,A.eb,A.ed,A.dY,A.ez,A.eA,A.eB,A.eM,A.eX,A.f4,A.f5,A.f6,A.f7,A.f8,A.f9,A.eC,A.eD,A.eE,A.eF,A.eG,A.eH,A.eI,A.eJ,A.eK,A.eL,A.eN,A.eO,A.eP,A.eQ,A.eR,A.eS,A.eT,A.eU,A.eV,A.eW,A.eY,A.eZ,A.f_,A.f0,A.f1,A.f2,A.f3])
r(A.cx,[A.dU,A.dI,A.fs,A.dP,A.er,A.ei,A.fj,A.dQ,A.dm,A.dn,A.dt,A.e8,A.e1,A.dC,A.dx,A.ec,A.fb,A.fc,A.fd,A.fe,A.ff,A.fg,A.fh,A.fi,A.fv])
s(A.bP,A.c_)
r(A.d2,[A.d_,A.b5])
r(A.H,[A.a_,A.db])
r(A.bM,[A.cK,A.an])
s(A.cb,A.an)
s(A.cc,A.cb)
s(A.bL,A.cc)
r(A.bL,[A.cL,A.bN])
s(A.cl,A.d9)
s(A.c8,A.cj)
s(A.cJ,A.bE)
s(A.dJ,A.cy)
r(A.cA,[A.dL,A.dK,A.eg])
s(A.ep,A.eq)
r(A.ab,[A.bS,A.cC])
s(A.dV,A.cw)
r(A.em,[A.dZ,A.bd])
t(A.bh,A.aX)
t(A.cr,A.m)
t(A.cb,A.m)
t(A.cc,A.b8)
t(A.bl,A.cq)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",iy:"double",a8:"num",c:"String",w:"bool",aR:"Null",k:"List",v:"Object",u:"Map",Z:"JSObject"},mangledNames:{},types:["c(k<@>)","w(a,a)","w(u<c,@>)","c(ac)","a(a,a)","a(+amountP,birds,weightG(a,a,a))","k<c>(k<@>)","k<u<c,@>>(k<@>)","@(@)","~(v?,v?)","~(be,@)","a(c?)","w(a)","a(c)","a(k<@>)","c?(c)","w(+day,key,time,title(c,c,c,c))","c?(c,v?)","c(i<c?>)","w(c)","~(c,@)","a(a,@)","a(a)","~(c,c{about:c?,more:u<c,@>,n:a?,time:c?})","c(u<c,@>)","a(u<c,@>,u<c,@>)","k<a?>()","@(@,c)","aR(k<@>)","w(k<@>)","v?(k<@>)","@(c)","c(c,c?)","a(+day,key,time,title(c,c,c,c),+day,key,time,title(c,c,c,c))","ax(ax,a)","u<c,@>(k<@>)","u<c,c>(k<@>)","u<c,k<c>>(k<@>)","a?(k<@>)","c(c,c)","a({lastServerSeconds!a,phoneSeconds!a})","a({culled!a,dead!a,moved!a,placed!a,sold!a})","a({avgG!a,birds!a})","a?({feedG!a,weightG!a})","a?({ageDays!a,feedG!a,placed!a,weightG!a})","a?({costP!a,weightG!a})","c({costP!a,priceP!a})","+advice,gainP(c,a)({avgG!a,birds!a,deathPer100k!a,feedG!a,feedPriceP!a,gainG!a,otherP!a,priceTodayP!a,priceTomorrowP!a})","a?({eggs!a,hens!a})","a?({eggs!a,feedG!a,feedPriceP!a,hens!a})","a({baseFatX100!a,baseP!a,fatX100!a,stepP!a})","+calving,dryOff,returnCheck(c,c,c)({cycleDays!a,dryDays!a,gestationDays!a,served!c})","a?({perDay!a,stock!a})","a({priceP!a,qty!a})","+extraP,percentX10,yearPercent(a,a?,a?)({cashP!a,creditP!a,days!a})","+freeFrom,heldThrough,known(c?,c?,w)({days!a?,lastDose!c})","w({days!a?,lastDose!c,today!c})","w({birds!a,capacity!a?,lengthCm!a?,sqftX100!a?,widthCm!a?})","w({least!a,times!a,value!a,yesterday!a?})","a({on!c,placedOn!c})","c({utcSeconds!a})","a(@,@)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.D&&a.b(c.a)&&b.b(c.b),"2;advice,gainP":(a,b)=>c=>c instanceof A.cd&&a.b(c.a)&&b.b(c.b),"3;amountP,birds,weightG":(a,b,c)=>d=>d instanceof A.ce&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;calving,dryOff,returnCheck":(a,b,c)=>d=>d instanceof A.cf&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;extraP,percentX10,yearPercent":(a,b,c)=>d=>d instanceof A.cg&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;freeFrom,heldThrough,known":(a,b,c)=>d=>d instanceof A.bi&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,title,under":(a,b,c)=>d=>d instanceof A.n&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;average,changeX10,estimated,signal":a=>b=>b instanceof A.bj&&A.ha(a,b.a),"4;day,key,time,title":a=>b=>b instanceof A.ch&&A.ha(a,b.a),"7;birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG":a=>b=>b instanceof A.ci&&A.ha(a,b.a)}}
A.ku(v.typeUniverse,JSON.parse('{"al":"aA","cO":"aA","aW":"aA","mf":"aP","by":{"w":[],"Q":[]},"bA":{"Q":[]},"bD":{"Z":[]},"aA":{"Z":[]},"z":{"k":["1"],"p":["1"],"Z":[],"i":["1"]},"cF":{"bV":[]},"dH":{"z":["1"],"k":["1"],"p":["1"],"Z":[],"i":["1"]},"ah":{"F":["1"]},"b9":{"a8":[],"U":["a8"]},"bz":{"a":[],"a8":[],"U":["a8"],"Q":[]},"cH":{"a8":[],"U":["a8"],"Q":[]},"az":{"c":[],"U":["c"],"dT":[],"Q":[]},"aD":{"i":["2"]},"bs":{"F":["2"]},"aI":{"aD":["1","2"],"i":["2"],"i.E":"2"},"c6":{"aI":["1","2"],"aD":["1","2"],"p":["2"],"i":["2"],"i.E":"2"},"c5":{"m":["2"],"k":["2"],"aD":["1","2"],"p":["2"],"i":["2"]},"ai":{"c5":["1","2"],"m":["2"],"k":["2"],"aD":["1","2"],"p":["2"],"i":["2"],"m.E":"2","i.E":"2"},"bF":{"y":[]},"b7":{"m":["a"],"aX":["a"],"k":["a"],"p":["a"],"i":["a"],"m.E":"a","aX.E":"a"},"p":{"i":["1"]},"S":{"p":["1"],"i":["1"]},"bZ":{"S":["1"],"p":["1"],"i":["1"],"S.E":"1","i.E":"1"},"C":{"F":["1"]},"aO":{"i":["2"],"i.E":"2"},"bx":{"aO":["1","2"],"p":["2"],"i":["2"],"i.E":"2"},"bK":{"F":["2"]},"am":{"S":["2"],"p":["2"],"i":["2"],"S.E":"2","i.E":"2"},"a1":{"i":["1"],"i.E":"1"},"ar":{"F":["1"]},"aQ":{"i":["1"],"i.E":"1"},"bO":{"F":["1"]},"bh":{"m":["1"],"aX":["1"],"k":["1"],"p":["1"],"i":["1"]},"bU":{"S":["1"],"p":["1"],"i":["1"],"S.E":"1","i.E":"1"},"ao":{"be":[]},"D":{"b_":[],"N":[]},"cd":{"b_":[],"N":[]},"ce":{"ad":[],"N":[]},"cf":{"ad":[],"N":[]},"cg":{"ad":[],"N":[]},"bi":{"ad":[],"N":[]},"n":{"ad":[],"N":[]},"bj":{"aE":[],"N":[]},"ch":{"aE":[],"N":[]},"ci":{"aE":[],"N":[]},"bu":{"c1":["1","2"],"bl":["1","2"],"bc":["1","2"],"cq":["1","2"],"u":["1","2"]},"bt":{"u":["1","2"]},"X":{"bt":["1","2"],"u":["1","2"]},"c7":{"i":["1"],"i.E":"1"},"aY":{"F":["1"]},"bv":{"aC":["1"],"p":["1"],"i":["1"]},"bw":{"bv":["1"],"aC":["1"],"p":["1"],"i":["1"]},"cG":{"hv":[]},"bP":{"y":[]},"cI":{"y":[]},"d4":{"y":[]},"ay":{"aL":[]},"cw":{"aL":[]},"cx":{"aL":[]},"d2":{"aL":[]},"d_":{"aL":[]},"b5":{"aL":[]},"cY":{"y":[]},"a_":{"H":["1","2"],"hB":["1","2"],"u":["1","2"],"H.K":"1","H.V":"2"},"aN":{"p":["1"],"i":["1"],"i.E":"1"},"bH":{"F":["1"]},"aM":{"p":["V<1,2>"],"i":["V<1,2>"],"i.E":"V<1,2>"},"bG":{"F":["V<1,2>"]},"b_":{"N":[]},"ad":{"N":[]},"aE":{"N":[]},"bB":{"jY":[],"dT":[]},"ca":{"bT":[],"ac":[]},"d5":{"i":["bT"],"i.E":"bT"},"c3":{"F":["bT"]},"d0":{"ac":[]},"de":{"i":["ac"],"i.E":"ac"},"df":{"F":["ac"]},"aP":{"Z":[],"Q":[]},"bM":{"Z":[]},"cK":{"Z":[],"Q":[]},"an":{"bC":["1"],"Z":[]},"bL":{"m":["a"],"an":["a"],"k":["a"],"bC":["a"],"p":["a"],"Z":[],"i":["a"],"b8":["a"]},"cL":{"fN":[],"m":["a"],"an":["a"],"k":["a"],"bC":["a"],"p":["a"],"Z":[],"i":["a"],"b8":["a"],"Q":[],"m.E":"a"},"bN":{"fO":[],"m":["a"],"an":["a"],"k":["a"],"bC":["a"],"p":["a"],"Z":[],"i":["a"],"b8":["a"],"Q":[],"m.E":"a"},"d9":{"y":[]},"cl":{"y":[]},"ck":{"F":["1"]},"bk":{"i":["1"],"i.E":"1"},"c8":{"aC":["1"],"p":["1"],"i":["1"]},"c9":{"F":["1"]},"m":{"k":["1"],"p":["1"],"i":["1"]},"H":{"u":["1","2"]},"bc":{"u":["1","2"]},"c1":{"bl":["1","2"],"bc":["1","2"],"cq":["1","2"],"u":["1","2"]},"aC":{"p":["1"],"i":["1"]},"cj":{"aC":["1"],"p":["1"],"i":["1"]},"db":{"H":["c","@"],"u":["c","@"],"H.K":"c","H.V":"@"},"dc":{"S":["c"],"p":["c"],"i":["c"],"S.E":"c","i.E":"c"},"bE":{"y":[]},"cJ":{"y":[]},"ax":{"U":["ax"]},"aj":{"U":["aj"]},"aJ":{"U":["aJ"]},"a":{"a8":[],"U":["a8"]},"k":{"p":["1"],"i":["1"]},"a8":{"U":["a8"]},"bT":{"ac":[]},"c":{"U":["c"],"dT":[]},"I":{"ax":[],"U":["ax"]},"cu":{"y":[]},"c_":{"y":[]},"ab":{"y":[]},"bS":{"y":[]},"cC":{"y":[]},"cM":{"y":[]},"c2":{"y":[]},"d3":{"y":[]},"bY":{"y":[]},"cz":{"y":[]},"cN":{"y":[]},"bX":{"y":[]},"cD":{"y":[]},"aV":{"k4":[]},"bQ":{"aS":[]},"cU":{"aS":[]},"cS":{"aS":[]},"cT":{"aS":[]},"fO":{"k":["a"],"p":["a"],"i":["a"]},"fN":{"k":["a"],"p":["a"],"i":["a"]}}'))
A.kt(v.typeUniverse,JSON.parse('{"bh":1,"cr":2,"an":1,"cj":1,"cy":2,"cA":2}'))
var u=(function rtii(){var t=A.as
return{_:t("ax"),E:t("b7"),e:t("U<@>"),h:t("bu<be,@>"),k:t("aj"),d:t("aJ"),V:t("p<@>"),C:t("y"),Z:t("aL"),B:t("hv"),R:t("i<@>"),l:t("i<a>"),q:t("i<c?>"),p:t("z<k<a>>"),Y:t("z<u<c,@>>"),G:t("z<v>"),v:t("z<aS>"),x:t("z<cW>"),L:t("z<+(c,c)>"),r:t("z<+amountP,birds,weightG(a,a,a)>"),D:t("z<+day,key,time,title(c,c,c,c)>"),s:t("z<c>"),b:t("z<@>"),t:t("z<a>"),m:t("z<c?>"),T:t("bA"),o:t("Z"),W:t("al"),w:t("bC<@>"),az:t("a_<c,@>"),bV:t("a_<be,@>"),aY:t("k<c>"),j:t("k<@>"),aH:t("k<a>"),P:t("u<c,@>"),f:t("u<@,@>"),bR:t("aQ<c>"),c5:t("aQ<a>"),a:t("aR"),K:t("v"),cY:t("mj"),cD:t("+()"),bp:t("+advice,gainP(c,a)"),ci:t("+calving,dryOff,returnCheck(c,c,c)"),J:t("+amountP,birds,weightG(a,a,a)"),bZ:t("+extraP,percentX10,yearPercent(a,a?,a?)"),cf:t("+freeFrom,heldThrough,known(c?,c?,w)"),U:t("+day,key,time,title(c,c,c,c)"),F:t("bT"),bd:t("bU<c>"),N:t("c"),M:t("c(ac)"),Q:t("be"),bW:t("Q"),cr:t("aW"),aZ:t("I"),y:t("w"),i:t("iy"),z:t("@"),S:t("a"),bc:t("hu<aR>?"),aQ:t("Z?"),g:t("k<@>?"),u:t("k<a>?"),c:t("u<@,@>?"),X:t("v?"),aD:t("c?"),A:t("c(ac)?"),O:t("dd?"),cG:t("w?"),dd:t("iy?"),I:t("a?"),n:t("a8?"),H:t("a8"),cQ:t("~(c,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.H=J.cE.prototype
B.c=J.z.prototype
B.I=J.by.prototype
B.a=J.bz.prototype
B.J=J.b9.prototype
B.d=J.az.prototype
B.K=J.al.prototype
B.L=J.bD.prototype
B.h=A.bN.prototype
B.y=J.cO.prototype
B.n=J.aW.prototype
B.l=new A.cD()
B.o=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.A=function() {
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
B.F=function(getTagFallback) {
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
B.B=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.E=function(hooks) {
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
B.D=function(hooks) {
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
B.C=function(hooks) {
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
B.p=function(hooks) { return hooks; }

B.q=new A.dJ()
B.G=new A.cN()
B.i=new A.e5()
B.r=new A.eg()
B.b=new A.et()
B.M=new A.dK(null)
B.N=new A.dL(null)
B.Q=t(["broiler","sonali","layer","cock","duck","quail","turkey","pigeon"],u.s)
B.df=new A.D("am","06:00")
B.dx=new A.D("pm","16:00")
B.au=t([B.df,B.dx],u.L)
B.dw=new A.D("\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","January")
B.dk=new A.D("\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","February")
B.dl=new A.D("\u09ae\u09be\u09b0\u09cd\u099a","March")
B.dt=new A.D("\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","April")
B.dd=new A.D("\u09ae\u09c7","May")
B.dp=new A.D("\u099c\u09c1\u09a8","June")
B.dj=new A.D("\u099c\u09c1\u09b2\u09be\u0987","July")
B.dv=new A.D("\u0986\u0997\u09b8\u09cd\u099f","August")
B.du=new A.D("\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","September")
B.ds=new A.D("\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","October")
B.dm=new A.D("\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","November")
B.dn=new A.D("\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0","December")
B.t=t([B.dw,B.dk,B.dl,B.dt,B.dd,B.dp,B.dj,B.dv,B.du,B.ds,B.dm,B.dn],u.L)
B.cl=t([],u.t)
B.aw=t([6,18],u.t)
B.ax=t([6,22],u.t)
B.aA=t([6,26],u.t)
B.aG=t([6,30],u.t)
B.aM=t([6,34],u.t)
B.ay=t([6,22,38],u.t)
B.az=t([6,24,42],u.t)
B.aB=t([6,26,46],u.t)
B.aF=t([6,28,50],u.t)
B.aH=t([6,30,54],u.t)
B.aL=t([6,32,58],u.t)
B.aN=t([6,34,62],u.t)
B.aC=t([6,26,46,66],u.t)
B.aD=t([6,26,48,70],u.t)
B.aE=t([6,26,50,74],u.t)
B.aI=t([6,30,54,78],u.t)
B.aJ=t([6,30,56,82],u.t)
B.aK=t([6,30,58,86],u.t)
B.aO=t([6,34,62,90],u.t)
B.av=t([6,28,50,72,94],u.t)
B.bS=t([6,26,50,74,98],u.t)
B.cw=t([6,30,54,78,102],u.t)
B.bv=t([6,28,54,80,106],u.t)
B.c4=t([6,32,58,84,110],u.t)
B.bf=t([6,30,58,86,114],u.t)
B.b3=t([6,34,62,90,118],u.t)
B.d1=t([6,26,50,74,98,122],u.t)
B.ck=t([6,30,54,78,102,126],u.t)
B.cK=t([6,26,52,78,104,130],u.t)
B.bX=t([6,30,56,82,108,134],u.t)
B.cU=t([6,34,60,86,112,138],u.t)
B.aT=t([6,30,58,86,114,142],u.t)
B.cH=t([6,34,62,90,118,146],u.t)
B.bV=t([6,30,54,78,102,126,150],u.t)
B.ca=t([6,24,50,76,102,128,154],u.t)
B.bC=t([6,28,54,80,106,132,158],u.t)
B.c_=t([6,32,58,84,110,136,162],u.t)
B.O=t([6,26,54,82,110,138,166],u.t)
B.bg=t([6,30,58,86,114,142,170],u.t)
B.u=t([B.cl,B.aw,B.ax,B.aA,B.aG,B.aM,B.ay,B.az,B.aB,B.aF,B.aH,B.aL,B.aN,B.aC,B.aD,B.aE,B.aI,B.aJ,B.aK,B.aO,B.av,B.bS,B.cw,B.bv,B.c4,B.bf,B.b3,B.d1,B.ck,B.cK,B.bX,B.cU,B.aT,B.cH,B.bV,B.ca,B.bC,B.c_,B.O,B.bg],u.p)
B.bz=t(["dairy","fattening","buffalo","goat","sheep"],u.s)
B.a_=t([1,26,19],u.t)
B.Z=t([1,26,16],u.t)
B.Y=t([1,26,13],u.t)
B.a0=t([1,26,9],u.t)
B.a4=t([1,44,34],u.t)
B.a3=t([1,44,28],u.t)
B.a2=t([1,44,22],u.t)
B.a1=t([1,44,16],u.t)
B.a6=t([1,70,55],u.t)
B.a5=t([1,70,44],u.t)
B.ad=t([2,35,17],u.t)
B.ac=t([2,35,13],u.t)
B.W=t([1,100,80],u.t)
B.af=t([2,50,32],u.t)
B.ae=t([2,50,24],u.t)
B.ap=t([4,25,9],u.t)
B.X=t([1,134,108],u.t)
B.ag=t([2,67,43],u.t)
B.bi=t([2,33,15,2,34,16],u.t)
B.ba=t([2,33,11,2,34,12],u.t)
B.ah=t([2,86,68],u.t)
B.as=t([4,43,27],u.t)
B.ar=t([4,43,19],u.t)
B.aq=t([4,43,15],u.t)
B.ai=t([2,98,78],u.t)
B.at=t([4,49,31],u.t)
B.bT=t([2,32,14,4,33,15],u.t)
B.bD=t([4,39,13,1,40,14],u.t)
B.aa=t([2,121,97],u.t)
B.c0=t([2,60,38,2,61,39],u.t)
B.cx=t([4,40,18,2,41,19],u.t)
B.cG=t([4,40,14,2,41,15],u.t)
B.ab=t([2,146,116],u.t)
B.a9=t([3,58,36,2,59,37],u.t)
B.bK=t([4,36,16,4,37,17],u.t)
B.cC=t([4,36,12,4,37,13],u.t)
B.c6=t([2,86,68,2,87,69],u.t)
B.b6=t([4,69,43,1,70,44],u.t)
B.cW=t([6,43,19,2,44,20],u.t)
B.c5=t([6,43,15,2,44,16],u.t)
B.an=t([4,101,81],u.t)
B.c9=t([1,80,50,4,81,51],u.t)
B.bo=t([4,50,22,4,51,23],u.t)
B.cg=t([3,36,12,8,37,13],u.t)
B.cy=t([2,116,92,2,117,93],u.t)
B.aY=t([6,58,36,2,59,37],u.t)
B.by=t([4,46,20,6,47,21],u.t)
B.b_=t([7,42,14,4,43,15],u.t)
B.ao=t([4,133,107],u.t)
B.cM=t([8,59,37,1,60,38],u.t)
B.cR=t([8,44,20,4,45,21],u.t)
B.cZ=t([12,33,11,4,34,12],u.t)
B.bG=t([3,145,115,1,146,116],u.t)
B.aR=t([4,64,40,5,65,41],u.t)
B.co=t([11,36,16,5,37,17],u.t)
B.bE=t([11,36,12,5,37,13],u.t)
B.bQ=t([5,109,87,1,110,88],u.t)
B.c1=t([5,65,41,5,66,42],u.t)
B.bn=t([5,54,24,7,55,25],u.t)
B.bq=t([11,36,12,7,37,13],u.t)
B.bc=t([5,122,98,1,123,99],u.t)
B.cr=t([7,73,45,3,74,46],u.t)
B.bF=t([15,43,19,2,44,20],u.t)
B.br=t([3,45,15,13,46,16],u.t)
B.bO=t([1,135,107,5,136,108],u.t)
B.P=t([10,74,46,1,75,47],u.t)
B.cd=t([1,50,22,15,51,23],u.t)
B.b5=t([2,42,14,17,43,15],u.t)
B.bZ=t([5,150,120,1,151,121],u.t)
B.bx=t([9,69,43,4,70,44],u.t)
B.bL=t([17,50,22,1,51,23],u.t)
B.cu=t([2,42,14,19,43,15],u.t)
B.bp=t([3,141,113,4,142,114],u.t)
B.cV=t([3,70,44,11,71,45],u.t)
B.aX=t([17,47,21,4,48,22],u.t)
B.ak=t([9,39,13,16,40,14],u.t)
B.b4=t([3,135,107,5,136,108],u.t)
B.bd=t([3,67,41,13,68,42],u.t)
B.cI=t([15,54,24,5,55,25],u.t)
B.cS=t([15,43,15,10,44,16],u.t)
B.a7=t([4,144,116,4,145,117],u.t)
B.T=t([17,68,42],u.t)
B.aU=t([17,50,22,6,51,23],u.t)
B.bI=t([19,46,16,6,47,17],u.t)
B.bB=t([2,139,111,7,140,112],u.t)
B.U=t([17,74,46],u.t)
B.aV=t([7,54,24,16,55,25],u.t)
B.aj=t([34,37,13],u.t)
B.c7=t([4,151,121,5,152,122],u.t)
B.cf=t([4,75,47,14,76,48],u.t)
B.bw=t([11,54,24,14,55,25],u.t)
B.R=t([16,45,15,14,46,16],u.t)
B.cO=t([6,147,117,4,148,118],u.t)
B.bm=t([6,73,45,14,74,46],u.t)
B.a8=t([11,54,24,16,55,25],u.t)
B.bP=t([30,46,16,2,47,17],u.t)
B.bb=t([8,132,106,4,133,107],u.t)
B.al=t([8,75,47,13,76,48],u.t)
B.cD=t([7,54,24,22,55,25],u.t)
B.aW=t([22,45,15,13,46,16],u.t)
B.cP=t([10,142,114,2,143,115],u.t)
B.bM=t([19,74,46,4,75,47],u.t)
B.b2=t([28,50,22,6,51,23],u.t)
B.bY=t([33,46,16,4,47,17],u.t)
B.b0=t([8,152,122,4,153,123],u.t)
B.c3=t([22,73,45,3,74,46],u.t)
B.cA=t([8,53,23,26,54,24],u.t)
B.bk=t([12,45,15,28,46,16],u.t)
B.aZ=t([3,147,117,10,148,118],u.t)
B.cF=t([3,73,45,23,74,46],u.t)
B.bJ=t([4,54,24,31,55,25],u.t)
B.ct=t([11,45,15,31,46,16],u.t)
B.bW=t([7,146,116,7,147,117],u.t)
B.d_=t([21,73,45,7,74,46],u.t)
B.bN=t([1,53,23,37,54,24],u.t)
B.bH=t([19,45,15,26,46,16],u.t)
B.cX=t([5,145,115,10,146,116],u.t)
B.bt=t([19,75,47,10,76,48],u.t)
B.cE=t([15,54,24,25,55,25],u.t)
B.cB=t([23,45,15,25,46,16],u.t)
B.cY=t([13,145,115,3,146,116],u.t)
B.cp=t([2,74,46,29,75,47],u.t)
B.aQ=t([42,54,24,1,55,25],u.t)
B.b8=t([23,45,15,28,46,16],u.t)
B.S=t([17,145,115],u.t)
B.cv=t([10,74,46,23,75,47],u.t)
B.am=t([10,54,24,35,55,25],u.t)
B.ce=t([19,45,15,35,46,16],u.t)
B.bR=t([17,145,115,1,146,116],u.t)
B.d2=t([14,74,46,21,75,47],u.t)
B.be=t([29,54,24,19,55,25],u.t)
B.cq=t([11,45,15,46,46,16],u.t)
B.b7=t([13,145,115,6,146,116],u.t)
B.cs=t([14,74,46,23,75,47],u.t)
B.ci=t([44,54,24,7,55,25],u.t)
B.cn=t([59,46,16,1,47,17],u.t)
B.ch=t([12,151,121,7,152,122],u.t)
B.bh=t([12,75,47,26,76,48],u.t)
B.aS=t([39,54,24,14,55,25],u.t)
B.cj=t([22,45,15,41,46,16],u.t)
B.bs=t([6,151,121,14,152,122],u.t)
B.V=t([6,75,47,34,76,48],u.t)
B.cm=t([46,54,24,10,55,25],u.t)
B.bl=t([2,45,15,64,46,16],u.t)
B.cQ=t([17,152,122,4,153,123],u.t)
B.aP=t([29,74,46,14,75,47],u.t)
B.cc=t([49,54,24,10,55,25],u.t)
B.cJ=t([24,45,15,46,46,16],u.t)
B.bU=t([4,152,122,18,153,123],u.t)
B.c2=t([13,74,46,32,75,47],u.t)
B.bj=t([48,54,24,14,55,25],u.t)
B.d0=t([42,45,15,32,46,16],u.t)
B.cT=t([20,147,117,4,148,118],u.t)
B.cL=t([40,75,47,7,76,48],u.t)
B.cN=t([43,54,24,22,55,25],u.t)
B.c8=t([10,45,15,67,46,16],u.t)
B.b1=t([19,148,118,6,149,119],u.t)
B.bA=t([18,75,47,31,76,48],u.t)
B.b9=t([34,54,24,34,55,25],u.t)
B.bu=t([20,45,15,61,46,16],u.t)
B.f=t([B.a_,B.Z,B.Y,B.a0,B.a4,B.a3,B.a2,B.a1,B.a6,B.a5,B.ad,B.ac,B.W,B.af,B.ae,B.ap,B.X,B.ag,B.bi,B.ba,B.ah,B.as,B.ar,B.aq,B.ai,B.at,B.bT,B.bD,B.aa,B.c0,B.cx,B.cG,B.ab,B.a9,B.bK,B.cC,B.c6,B.b6,B.cW,B.c5,B.an,B.c9,B.bo,B.cg,B.cy,B.aY,B.by,B.b_,B.ao,B.cM,B.cR,B.cZ,B.bG,B.aR,B.co,B.bE,B.bQ,B.c1,B.bn,B.bq,B.bc,B.cr,B.bF,B.br,B.bO,B.P,B.cd,B.b5,B.bZ,B.bx,B.bL,B.cu,B.bp,B.cV,B.aX,B.ak,B.b4,B.bd,B.cI,B.cS,B.a7,B.T,B.aU,B.bI,B.bB,B.U,B.aV,B.aj,B.c7,B.cf,B.bw,B.R,B.cO,B.bm,B.a8,B.bP,B.bb,B.al,B.cD,B.aW,B.cP,B.bM,B.b2,B.bY,B.b0,B.c3,B.cA,B.bk,B.aZ,B.cF,B.bJ,B.ct,B.bW,B.d_,B.bN,B.bH,B.cX,B.bt,B.cE,B.cB,B.cY,B.cp,B.aQ,B.b8,B.S,B.cv,B.am,B.ce,B.bR,B.d2,B.be,B.cq,B.b7,B.cs,B.ci,B.cn,B.ch,B.bh,B.aS,B.cj,B.bs,B.V,B.cm,B.bl,B.cQ,B.aP,B.cc,B.cJ,B.bU,B.c2,B.bj,B.d0,B.cT,B.cL,B.cN,B.c8,B.b1,B.bA,B.b9,B.bu],u.p)
B.cb=t(["medicine","litter","labour","transport","power","rent","repair","fuel","vet","other"],u.s)
B.e=t([],u.b)
B.de=new A.D("\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","Monday")
B.dr=new A.D("\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","Tuesday")
B.dg=new A.D("\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","Wednesday")
B.dc=new A.D("\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","Thursday")
B.di=new A.D("\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","Friday")
B.dh=new A.D("\u09b6\u09a8\u09bf\u09ac\u09be\u09b0","Saturday")
B.dq=new A.D("\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","Sunday")
B.v=t([B.de,B.dr,B.dg,B.dc,B.di,B.dh,B.dq],u.L)
B.w=t(["loss","even","profit"],u.s)
B.cz=t(["meat","milk","egg"],u.s)
B.d5={piece:0,hali:1,dozen:2,tray:3}
B.d3=new A.X(B.d5,[1,4,12,30],A.as("X<c,a>"))
B.d7={meat:0,milk:1,egg:2}
B.d4=new A.X(B.d7,["\u09ae\u09be\u0982\u09b8","\u09a6\u09c1\u09a7","\u09a1\u09bf\u09ae"],A.as("X<c,c>"))
B.m={}
B.j=new A.X(B.m,[],A.as("X<c,@>"))
B.x=new A.X(B.m,[],A.as("X<be,@>"))
B.k=new A.X(B.m,[],A.as("X<@,@>"))
B.z=new A.dZ(0,"medium")
B.d8=new A.bd(1,0,"numeric")
B.d9=new A.bd(2,1,"alphaNumeric")
B.da=new A.bd(4,2,"byte")
B.db=new A.bd(7,4,"eci")
B.d6={running:0,selling:1}
B.dy=new A.bw(B.d6,2,A.as("bw<c>"))
B.dz=new A.ao("call")
B.dA=A.dj("ma")
B.dB=A.dj("mb")
B.dC=A.dj("v")
B.dD=A.dj("fN")
B.dE=A.dj("fO")})();(function staticFields(){$.eo=null
$.a5=A.f([],u.G)
$.hG=null
$.hm=null
$.hl=null
$.iz=null
$.iw=null
$.iC=null
$.fl=null
$.fu=null
$.h7=null
$.es=A.f([],A.as("z<k<v>?>"))
$.i_=null
$.i0=null
$.i1=null
$.i2=null
$.fS=A.el("_lastQuoRemDigits")
$.fT=A.el("_lastQuoRemUsed")
$.c4=A.el("_lastRemUsed")
$.fU=A.el("_lastRem_nsh")
$.d=!0
$.aG=B.j})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"md","iG",()=>A.fo("_$dart_dartClosure"))
t($,"mc","hc",()=>A.fo("_$dart_dartClosure_dartJSInterop"))
t($,"mF","iX",()=>A.f([new J.cF()],A.as("z<bV>")))
t($,"mk","iJ",()=>A.aq(A.ef({
toString:function(){return"$receiver$"}})))
t($,"ml","iK",()=>A.aq(A.ef({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"mm","iL",()=>A.aq(A.ef(null)))
t($,"mn","iM",()=>A.aq(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"mq","iP",()=>A.aq(A.ef(void 0)))
t($,"mr","iQ",()=>A.aq(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"mp","iO",()=>A.aq(A.hV(null)))
t($,"mo","iN",()=>A.aq(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"mt","iS",()=>A.aq(A.hV(void 0)))
t($,"ms","iR",()=>A.aq(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"mz","af",()=>A.d6(0))
t($,"mx","bp",()=>A.d6(1))
t($,"my","hg",()=>A.d6(2))
t($,"mw","hf",()=>$.bp().O(0))
t($,"mu","iT",()=>A.d6(1e4))
t($,"mv","iU",()=>A.jL(8))
t($,"me","iH",()=>A.aT("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$"))
t($,"mC","dl",()=>A.iA(B.dC))
t($,"mE","iW",()=>A.a0(["liveWeight",A.lB(),"birdsLeft",A.lo(),"fcrX100",A.lx(),"epef",A.lv(),"costPerKg",A.lq(),"saleVerdict",A.lD(),"layRateX10",A.lA(),"feedCostPerEgg",A.ly(),"daysLeft",A.lt(),"fatPrice",A.lw(),"amount",A.ln(),"saleHeld",A.lC(),"dhakaDate",A.lu(),"trustedNow",A.lE(),"ageDays",A.lm(),"crowded",A.ls(),"unusual",A.lF()],u.N,u.Z))
t($,"mi","he",()=>A.aT("^[0-9]+$"))
t($,"mh","iI",()=>A.aT("^[-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+./:]+$"))
t($,"mg","hd",()=>new A.dV().$0())
t($,"mD","ct",()=>A.kI())
t($,"mB","dk",()=>A.kH())
t($,"mA","iV",()=>A.a0(["use",new A.ez(),"bangla",new A.eA(),"calc",new A.eB(),"ratio",new A.eM(),"addDays",new A.eX(),"missing",new A.f4(),"holds",new A.f5(),"tasks",new A.f6(),"evening",new A.f7(),"entry",new A.f8(),"expense",new A.f9(),"expenses",new A.eC(),"purse",new A.eD(),"shed",new A.eE(),"animal",new A.eF(),"role",new A.eG(),"kind",new A.eH(),"kinds",new A.eI(),"number",new A.eJ(),"digits",new A.eK(),"fixed",new A.eL(),"read",new A.eN(),"taka",new A.eO(),"days",new A.eP(),"date",new A.eQ(),"weekday",new A.eR(),"when",new A.eS(),"clock",new A.eT(),"feed",new A.eU(),"feedG",new A.eV(),"feedUnit",new A.eW(),"feedName",new A.eY(),"eggUnit",new A.eZ(),"eggName",new A.f_(),"egg",new A.f0(),"kg",new A.f1(),"litre",new A.f2(),"qr",new A.f3()],u.N,A.as("v?(k<@>)")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.aP,SharedArrayBuffer:A.aP,ArrayBufferView:A.bM,DataView:A.cK,Uint16Array:A.cL,Uint8Array:A.bN})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Uint16Array:true,Uint8Array:false})
A.an.$nativeSuperclassTag="ArrayBufferView"
A.cb.$nativeSuperclassTag="ArrayBufferView"
A.cc.$nativeSuperclassTag="ArrayBufferView"
A.bL.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.m3
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
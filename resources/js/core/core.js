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
if(a[b]!==t){A.xS(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.pc(b)
return new t(c,this)}:function(){if(t===null)t=A.pc(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.pc(a).prototype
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
pg(a,b,c,d){return{i:a,p:b,e:c,x:d}},
o4(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.pe==null){A.xG()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.z(A.qS("Return interceptor for "+A.i(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.lL
if(p==null)p=$.lL=A.o3(o)
q=r[p]}if(q!=null)return q
q=A.xL(a)
if(q!=null)return q
if(typeof a=="function")return B.a4
t=Object.getPrototypeOf(a)
if(t==null)return B.N
if(t===Object.prototype)return B.N
if(typeof r=="function"){p=$.lL
if(p==null)p=$.lL=A.o3(o)
Object.defineProperty(r,p,{value:B.x,enumerable:false,writable:true,configurable:true})
return B.x}return B.x},
qh(a,b){if(a<0||a>4294967295)throw A.z(A.ai(a,0,4294967295,"length",null))
return J.ur(new Array(a),b)},
oB(a,b){if(a<0)throw A.z(A.cL("Length must be a non-negative integer: "+a))
return A.b(new Array(a),b.i("I<0>"))},
ur(a,b){var t=A.b(a,b.i("I<0>"))
t.$flags=1
return t},
us(a,b){var t=u.gb
return J.od(t.a(a),t.a(b))},
qi(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
ut(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.qi(s))break;++b}return b},
uu(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.j(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.qi(r))break}return b},
b6(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cW.prototype
return J.eu.prototype}if(typeof a=="string")return J.bD.prototype
if(a==null)return J.cX.prototype
if(typeof a=="boolean")return J.cV.prototype
if(Array.isArray(a))return J.I.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bl.prototype
if(typeof a=="symbol")return J.cr.prototype
if(typeof a=="bigint")return J.cq.prototype
return a}if(a instanceof A.K)return a
return J.o4(a)},
Q(a){if(typeof a=="string")return J.bD.prototype
if(a==null)return a
if(Array.isArray(a))return J.I.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bl.prototype
if(typeof a=="symbol")return J.cr.prototype
if(typeof a=="bigint")return J.cq.prototype
return a}if(a instanceof A.K)return a
return J.o4(a)},
aU(a){if(a==null)return a
if(Array.isArray(a))return J.I.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bl.prototype
if(typeof a=="symbol")return J.cr.prototype
if(typeof a=="bigint")return J.cq.prototype
return a}if(a instanceof A.K)return a
return J.o4(a)},
xA(a){if(typeof a=="number")return J.cp.prototype
if(typeof a=="string")return J.bD.prototype
if(a==null)return a
if(!(a instanceof A.K))return J.c7.prototype
return a},
rt(a){if(typeof a=="string")return J.bD.prototype
if(a==null)return a
if(!(a instanceof A.K))return J.c7.prototype
return a},
xB(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bl.prototype
if(typeof a=="symbol")return J.cr.prototype
if(typeof a=="bigint")return J.cq.prototype
return a}if(a instanceof A.K)return a
return J.o4(a)},
n(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.b6(a).V(a,b)},
H(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.xJ(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.Q(a).h(a,b)},
pn(a,b,c){return J.aU(a).l(a,b,c)},
fd(a,b){return J.aU(a).n(a,b)},
po(a,b){return J.rt(a).b2(a,b)},
rX(a,b,c){return J.rt(a).aG(a,b,c)},
fe(a,b){return J.aU(a).Y(a,b)},
rY(a){return J.xB(a).bE(a)},
J(a,b){return J.aU(a).an(a,b)},
od(a,b){return J.xA(a).u(a,b)},
b8(a,b){return J.Q(a).A(a,b)},
e9(a,b){return J.aU(a).M(a,b)},
oe(a,b,c,d){return J.aU(a).D(a,b,c,d)},
cK(a){return J.aU(a).gF(a)},
b9(a){return J.b6(a).gN(a)},
ff(a){return J.Q(a).gE(a)},
of(a){return J.Q(a).gP(a)},
a4(a){return J.aU(a).gq(a)},
aa(a){return J.Q(a).gk(a)},
rZ(a){return J.b6(a).ga5(a)},
t_(a,b){return J.aU(a).J(a,b)},
t0(a,b){return J.b6(a).bM(a,b)},
t1(a,b){return J.Q(a).sk(a,b)},
ea(a,b){return J.aU(a).a0(a,b)},
by(a){return J.b6(a).t(a)},
pp(a,b){return J.aU(a).al(a,b)},
er:function er(){},
cV:function cV(){},
cX:function cX(){},
cZ:function cZ(){},
bE:function bE(){},
eD:function eD(){},
c7:function c7(){},
bl:function bl(){},
cq:function cq(){},
cr:function cr(){},
I:function I(a){this.$ti=a},
es:function es(){},
jj:function jj(a){this.$ti=a},
bf:function bf(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cp:function cp(){},
cW:function cW(){},
eu:function eu(){},
bD:function bD(){}},A={oC:function oC(){},
vq(a){var t,s=a.a
if(!B.e.bf(s,"_"))return s
t=B.e.b7(s,"@")
if(t===-1)return s
return B.e.v(s,0,t)},
ef(a,b,c){if(u.U.b(a))return new A.dr(a,b.i("@<0>").O(c).i("dr<1,2>"))
return new A.bS(a,b.i("@<0>").O(c).i("bS<1,2>"))},
br(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
l2(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
f7(a,b,c){return a},
pf(a){var t,s
for(t=$.aT.length,s=0;s<t;++s)if(a===$.aT[s])return!0
return!1},
bp(a,b,c,d){A.aN(b,"start")
if(c!=null){A.aN(c,"end")
if(b>c)A.ab(A.ai(b,0,c,"start",null))}return new A.dg(a,b,c,d.i("dg<0>"))},
oH(a,b,c,d){if(u.U.b(a))return new A.cQ(a,b,c.i("@<0>").O(d).i("cQ<1,2>"))
return new A.bm(a,b,c.i("@<0>").O(d).i("bm<1,2>"))},
oV(a,b,c){var t="takeCount"
A.cj(b,t,u.S)
A.aN(b,t)
if(u.U.b(a))return new A.cR(a,b,c.i("cR<0>"))
return new A.c5(a,b,c.i("c5<0>"))},
qI(a,b,c){var t="count"
if(u.U.b(a)){A.cj(b,t,u.S)
A.aN(b,t)
return new A.cn(a,b,c.i("cn<0>"))}A.cj(b,t,u.S)
A.aN(b,t)
return new A.bo(a,b,c.i("bo<0>"))},
ep(a,b,c){return new A.cm(a,b,c.i("cm<0>"))},
ae(){return new A.ct("No element")},
up(){return new A.ct("Too few elements")},
bt:function bt(){},
cM:function cM(a,b){this.a=a
this.$ti=b},
bS:function bS(a,b){this.a=a
this.$ti=b},
dr:function dr(a,b){this.a=a
this.$ti=b},
dq:function dq(){},
aK:function aK(a,b){this.a=a
this.$ti=b},
bB:function bB(a,b){this.a=a
this.$ti=b},
fJ:function fJ(a,b){this.a=a
this.b=b},
fI:function fI(a,b){this.a=a
this.b=b},
fH:function fH(a){this.a=a},
d0:function d0(a){this.a=a},
cl:function cl(a){this.a=a},
kj:function kj(){},
S:function S(){},
a8:function a8(){},
dg:function dg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
l:function l(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bm:function bm(a,b,c){this.a=a
this.b=b
this.$ti=c},
cQ:function cQ(a,b,c){this.a=a
this.b=b
this.$ti=c},
d3:function d3(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
b0:function b0(a,b,c){this.a=a
this.b=b
this.$ti=c},
C:function C(a,b,c){this.a=a
this.b=b
this.$ti=c},
aI:function aI(a,b,c){this.a=a
this.b=b
this.$ti=c},
c5:function c5(a,b,c){this.a=a
this.b=b
this.$ti=c},
cR:function cR(a,b,c){this.a=a
this.b=b
this.$ti=c},
c6:function c6(a,b,c){this.a=a
this.b=b
this.$ti=c},
bo:function bo(a,b,c){this.a=a
this.b=b
this.$ti=c},
cn:function cn(a,b,c){this.a=a
this.b=b
this.$ti=c},
dd:function dd(a,b,c){this.a=a
this.b=b
this.$ti=c},
cS:function cS(a){this.$ti=a},
cT:function cT(a){this.$ti=a},
dl:function dl(a,b){this.a=a
this.$ti=b},
dm:function dm(a,b){this.a=a
this.$ti=b},
aW:function aW(a,b){this.a=a
this.$ti=b},
d6:function d6(a,b){this.a=a
this.b=null
this.$ti=b},
bW:function bW(a,b,c){this.a=a
this.b=b
this.$ti=c},
cm:function cm(a,b,c){this.a=a
this.b=b
this.$ti=c},
aF:function aF(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
bi:function bi(){},
bK:function bK(){},
cx:function cx(){},
b1:function b1(a,b){this.a=a
this.$ti=b},
bq:function bq(a){this.a=a},
e6:function e6(){},
ok(){throw A.z(A.b3("Cannot modify unmodifiable Map"))},
tL(){throw A.z(A.b3("Cannot modify constant Set"))},
rC(a){var t=A.rB(a)
if(t!=null)return t
return"minified:"+a},
xJ(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
i(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.by(a)
return t},
eF(a){var t,s=$.qs
if(s==null)s=$.qs=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
uL(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.j(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
eG(a){var t,s,r,q
if(a instanceof A.K)return A.aS(A.aD(a),null)
t=J.b6(a)
if(t===B.a2||t===B.a5||u.ak.b(a)){s=B.y(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.aS(A.aD(a),null)},
qx(a){var t,s,r
if(a==null||typeof a=="number"||A.pa(a))return J.by(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bC)return a.t(0)
if(a instanceof A.P)return a.bB(!0)
t=$.rW()
for(s=0;s<1;++s){r=t[s].cG(a)
if(r!=null)return r}return"Instance of '"+A.eG(a)+"'"},
uM(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
ay(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.a3(t,10)|55296)>>>0,t&1023|56320)}throw A.z(A.ai(a,0,1114111,null,null))},
uN(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.c.C(h,1000)
g+=B.c.p(h-t,1000)
s=i?Date.UTC(a,q,c,d,e,f,g):new Date(a,q,c,d,e,f,g).valueOf()
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
aG(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
eE(a){return a.c?A.aG(a).getUTCFullYear()+0:A.aG(a).getFullYear()+0},
oK(a){return a.c?A.aG(a).getUTCMonth()+1:A.aG(a).getMonth()+1},
oJ(a){return a.c?A.aG(a).getUTCDate()+0:A.aG(a).getDate()+0},
qt(a){return a.c?A.aG(a).getUTCHours()+0:A.aG(a).getHours()+0},
qv(a){return a.c?A.aG(a).getUTCMinutes()+0:A.aG(a).getMinutes()+0},
qw(a){return a.c?A.aG(a).getUTCSeconds()+0:A.aG(a).getSeconds()+0},
qu(a){return a.c?A.aG(a).getUTCMilliseconds()+0:A.aG(a).getMilliseconds()+0},
uK(a){return B.c.C((a.c?A.aG(a).getUTCDay()+0:A.aG(a).getDay()+0)+6,7)+1},
bH(a,b,c){var t,s,r={}
r.a=0
t=[]
s=[]
r.a=b.length
B.a.B(t,b)
r.b=""
if(c!=null&&c.a!==0)c.U(0,new A.jW(r,s,t))
return J.t0(a,new A.et(B.hY,0,t,s,0))},
uJ(a,b,c){var t,s=c==null||c.a===0
if(s){if(!!a.$0)return a.$0()
t=a[""+"$0"]
if(t!=null)return t.apply(a,b)}return A.uI(a,b,c)},
uI(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.$R
if(0<g)return A.bH(a,b,c)
t=a.$D
s=t==null
r=!s?t():null
q=J.b6(a)
p=q.$C
if(typeof p=="string")p=q[p]
if(s){if(c!=null&&c.a!==0)return A.bH(a,b,c)
if(0===g)return p.apply(a,b)
return A.bH(a,b,c)}if(Array.isArray(r)){if(c!=null&&c.a!==0)return A.bH(a,b,c)
o=g+r.length
if(0>o)return A.bH(a,b,null)
if(0<o){n=r.slice(0-g)
m=A.Y(b,u.z)
B.a.B(m,n)}else m=b
return p.apply(a,m)}else{if(0>g)return A.bH(a,b,c)
m=A.Y(b,u.z)
l=Object.keys(r)
if(c==null)for(s=l.length,k=0;k<l.length;l.length===s||(0,A.G)(l),++k){j=r[A.f(l[k])]
if(B.f===j)return A.bH(a,m,c)
B.a.n(m,j)}else{for(s=l.length,i=0,k=0;k<l.length;l.length===s||(0,A.G)(l),++k){h=A.f(l[k])
if(c.I(h)){++i
B.a.n(m,c.h(0,h))}else{j=r[h]
if(B.f===j)return A.bH(a,m,c)
B.a.n(m,j)}}if(i!==c.a)return A.bH(a,m,c)}return p.apply(a,m)}},
aw(a){throw A.z(A.f6(a))},
j(a,b){if(a==null)J.aa(a)
throw A.z(A.f8(a,b))},
f8(a,b){var t,s="index"
if(!A.a1(b))return new A.ba(!0,b,s,null)
t=J.aa(a)
if(b<0||b>=t)return A.jh(b,t,a,s)
return A.qA(b,s)},
xu(a,b,c){if(a<0||a>c)return A.ai(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ai(b,a,c,"end",null)
return new A.ba(!0,b,"end",null)},
f6(a){return new A.ba(!0,a,null,null)},
z(a){return A.aC(a,new Error())},
aC(a,b){var t
if(a==null)a=new A.dh()
b.dartException=a
t=A.xT
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
xT(){return J.by(this.dartException)},
ab(a,b){throw A.aC(a,b==null?new Error():b)},
R(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.ab(A.wh(a,b,c),t)},
wh(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.dk("'"+t+"': Cannot "+p+" "+m+l+o)},
G(a){throw A.z(A.ac(a))},
bs(a){var t,s,r,q,p,o
a=A.ry(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.b([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.li(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
lj(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
qR(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
oD(a,b){var t=b==null,s=t?null:b.method
return new A.ev(a,s,t?null:b.receiver)},
rD(a){if(a==null)return new A.jR(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.ci(a,a.dartException)
return A.wR(a)},
ci(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
wR(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.a3(s,16)&8191)===10)switch(r){case 438:return A.ci(a,A.oD(A.i(t)+" (Error "+r+")",null))
case 445:case 5007:A.i(t)
return A.ci(a,new A.d7())}}if(a instanceof TypeError){q=$.rI()
p=$.rJ()
o=$.rK()
n=$.rL()
m=$.rO()
l=$.rP()
k=$.rN()
$.rM()
j=$.rR()
i=$.rQ()
h=q.a9(t)
if(h!=null)return A.ci(a,A.oD(A.f(t),h))
else{h=p.a9(t)
if(h!=null){h.method="call"
return A.ci(a,A.oD(A.f(t),h))}else if(o.a9(t)!=null||n.a9(t)!=null||m.a9(t)!=null||l.a9(t)!=null||k.a9(t)!=null||n.a9(t)!=null||j.a9(t)!=null||i.a9(t)!=null){A.f(t)
return A.ci(a,new A.d7())}}return A.ci(a,new A.eU(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.de()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.ci(a,new A.ba(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.de()
return a},
rv(a){if(a==null)return J.b9(a)
if(typeof a=="object")return A.eF(a)
return J.b9(a)},
xx(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.l(0,a[t],a[s])}return b},
xy(a,b){var t,s=a.length
for(t=0;t<s;++t)b.n(0,a[t])
return b},
wt(a,b,c,d,e,f){u._.a(a)
switch(A.e(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.z(new A.lK("Unsupported number of arguments for wrapped closure"))},
xq(a,b){var t=a.$identity
if(!!t)return t
t=A.xr(a,b)
a.$identity=t
return t},
xr(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.wt)},
tI(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.eR().constructor.prototype):Object.create(new A.ck(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.pQ(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.tE(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.pQ(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
tE(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.z("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.tb)}throw A.z("Error in functionType of tearoff")},
tF(a,b,c,d){var t=A.px
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
pQ(a,b,c,d){if(c)return A.tH(a,b,d)
return A.tF(b.length,d,a,b)},
tG(a,b,c,d){var t=A.px,s=A.tc
switch(b?-1:a){case 0:throw A.z(new A.eN("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
tH(a,b,c){var t,s
if($.pv==null)$.pv=A.pu("interceptor")
if($.pw==null)$.pw=A.pu("receiver")
t=b.length
s=A.tG(t,c,a,b)
return s},
pc(a){return A.tI(a)},
tb(a,b){return A.e4(v.typeUniverse,A.aD(a.a),b)},
px(a){return a.a},
tc(a){return a.b},
pu(a){var t,s,r,q=new A.ck("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.z(A.cL("Field name "+a+" not found."))},
o3(a){return v.getIsolateTag(a)},
yr(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
xL(a){var t,s,r,q,p,o=A.f($.ru.$1(a)),n=$.nX[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.o8[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.B($.rr.$2(a,o))
if(r!=null){n=$.nX[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.o8[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.oa(t)
$.nX[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.o8[o]=t
return t}if(q==="-"){p=A.oa(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.rw(a,t)
if(q==="*")throw A.z(A.qS(o))
if(v.leafTags[o]===true){p=A.oa(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.rw(a,t)},
rw(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.pg(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
oa(a){return J.pg(a,!1,null,!!a.$icY)},
xN(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.oa(t)
else return J.pg(t,c,null,null)},
xG(){if(!0===$.pe)return
$.pe=!0
A.xH()},
xH(){var t,s,r,q,p,o,n,m
$.nX=Object.create(null)
$.o8=Object.create(null)
A.xF()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.rx.$1(p)
if(o!=null){n=A.xN(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
xF(){var t,s,r,q,p,o,n=B.W()
n=A.cH(B.X,A.cH(B.Y,A.cH(B.z,A.cH(B.z,A.cH(B.Z,A.cH(B.a_,A.cH(B.a0(B.y),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.ru=new A.o5(q)
$.rr=new A.o6(p)
$.rx=new A.o7(o)},
cH(a,b){return a(b)||b},
vX(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.j(b,t)
if(!J.n(s,b[t]))return!1}return!0},
xt(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
qj(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.z(A.el("Illegal RegExp pattern ("+String(p)+")",a))},
xO(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.bX){t=B.e.ah(a,c)
return b.b.test(t)}else return!J.po(b,B.e.ah(a,c)).gE(0)},
pd(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
xR(a,b,c,d){var t=b.bp(a,d)
if(t==null)return a
return A.ph(a,t.b.index,t.gaw(),c)},
ry(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
f9(a,b,c){var t
if(typeof b=="string")return A.xQ(a,b,c)
if(b instanceof A.bX){t=b.gbt()
t.lastIndex=0
return a.replace(t,A.pd(c))}return A.xP(a,b,c)},
xP(a,b,c){var t,s,r,q
for(t=J.po(b,a),t=t.gq(t),s=0,r="";t.j();){q=t.gm()
r=r+a.substring(s,q.gaN())+c
s=q.gaw()}t=r+a.substring(s)
return t.charCodeAt(0)==0?t:t},
xQ(a,b,c){var t,s,r
if(b===""){if(a==="")return c
t=a.length
for(s=c,r=0;r<t;++r)s=s+a[r]+c
return s.charCodeAt(0)==0?s:s}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.ry(b),"g"),A.pd(c))},
wH(a){var t=a.h(0,0)
t.toString
return t},
rp(a){return a},
ob(a,b,c,d){var t,s,r,q,p,o,n
if(c==null)c=A.wF()
for(t=b.b2(0,a),t=new A.dn(t.a,t.b,t.c),s=u.cz,r=0,q="";t.j();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.i(A.rp(B.e.v(a,r,n)))+A.i(c.$1(p))
r=n+o[0].length}t=q+A.i(A.rp(B.e.ah(a,r)))
return t.charCodeAt(0)==0?t:t},
rz(a,b,c,d){var t,s,r,q,p,o
if(typeof b=="string"){t=a.indexOf(b,d)
if(t<0)return a
return A.ph(a,t,t+b.length,c)}if(b instanceof A.bX)return d===0?a.replace(b.b,A.pd(c)):A.xR(a,b,c,d)
s=J.rX(b,a,d)
r=s.gq(s)
if(!r.j())return a
q=r.gm()
s=q.gaN()
p=q.gaw()
o=A.eM(s,p,a.length)
return A.ph(a,s,o,c)},
ph(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
x:function x(a,b){this.a=a
this.b=b},
bu:function bu(a,b){this.a=a
this.b=b},
dy:function dy(a,b){this.a=a
this.b=b},
dz:function dz(a,b){this.a=a
this.b=b},
dA:function dA(a,b){this.a=a
this.b=b},
cd:function cd(a,b){this.a=a
this.b=b},
dB:function dB(a,b){this.a=a
this.b=b},
dC:function dC(a,b){this.a=a
this.b=b},
bL:function bL(a,b){this.a=a
this.b=b},
bv:function bv(a,b){this.a=a
this.b=b},
bM:function bM(a,b){this.a=a
this.b=b},
dD:function dD(a,b){this.a=a
this.b=b},
cy:function cy(a,b){this.a=a
this.b=b},
dE:function dE(a,b){this.a=a
this.b=b},
al:function al(a,b,c){this.a=a
this.b=b
this.c=c},
bw:function bw(a,b,c){this.a=a
this.b=b
this.c=c},
dF:function dF(a,b,c){this.a=a
this.b=b
this.c=c},
dG:function dG(a,b,c){this.a=a
this.b=b
this.c=c},
dH:function dH(a,b,c){this.a=a
this.b=b
this.c=c},
dI:function dI(a,b,c){this.a=a
this.b=b
this.c=c},
dJ:function dJ(a,b,c){this.a=a
this.b=b
this.c=c},
cz:function cz(a,b,c){this.a=a
this.b=b
this.c=c},
bN:function bN(a,b,c){this.a=a
this.b=b
this.c=c},
v:function v(a,b,c){this.a=a
this.b=b
this.c=c},
av:function av(a,b,c){this.a=a
this.b=b
this.c=c},
dK:function dK(a,b,c){this.a=a
this.b=b
this.c=c},
aJ:function aJ(a){this.a=a},
a0:function a0(a){this.a=a},
cA:function cA(a){this.a=a},
cB:function cB(a){this.a=a},
dL:function dL(a){this.a=a},
dM:function dM(a){this.a=a},
dN:function dN(a){this.a=a},
dO:function dO(a){this.a=a},
dP:function dP(a){this.a=a},
dQ:function dQ(a){this.a=a},
dR:function dR(a){this.a=a},
dS:function dS(a){this.a=a},
bx:function bx(a){this.a=a},
dT:function dT(a){this.a=a},
dU:function dU(a){this.a=a},
dV:function dV(a){this.a=a},
dW:function dW(a){this.a=a},
cC:function cC(a){this.a=a},
dX:function dX(a){this.a=a},
dY:function dY(a){this.a=a},
dZ:function dZ(a){this.a=a},
cO:function cO(a,b){this.a=a
this.$ti=b},
cN:function cN(){},
ad:function ad(a,b,c){this.a=a
this.b=b
this.$ti=c},
c9:function c9(a,b){this.a=a
this.$ti=b},
ca:function ca(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cP:function cP(){},
ar:function ar(a,b,c){this.a=a
this.b=b
this.$ti=c},
et:function et(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
jW:function jW(a,b,c){this.a=a
this.b=b
this.c=c},
dc:function dc(){},
li:function li(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
d7:function d7(){},
ev:function ev(a,b,c){this.a=a
this.b=b
this.c=c},
eU:function eU(a){this.a=a},
jR:function jR(a){this.a=a},
bC:function bC(){},
eg:function eg(){},
eh:function eh(){},
eS:function eS(){},
eR:function eR(){},
ck:function ck(a,b){this.a=a
this.b=b},
eN:function eN(a){this.a=a},
lR:function lR(){},
aL:function aL(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jk:function jk(a){this.a=a},
ju:function ju(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
ag:function ag(a,b){this.a=a
this.$ti=b},
d1:function d1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ah:function ah(a,b){this.a=a
this.$ti=b},
bZ:function bZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a6:function a6(a,b){this.a=a
this.$ti=b},
bY:function bY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
o5:function o5(a){this.a=a},
o6:function o6(a){this.a=a},
o7:function o7(a){this.a=a},
P:function P(){},
aq:function aq(){},
aB:function aB(){},
a9:function a9(){},
bX:function bX(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
dv:function dv(a){this.b=a},
eV:function eV(a,b,c){this.a=a
this.b=b
this.c=c},
dn:function dn(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
df:function df(a,b){this.a=a
this.c=b},
f2:function f2(a,b,c){this.a=a
this.b=b
this.c=c},
f3:function f3(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
xS(a){throw A.aC(new A.d0("Field '"+a+"' has been assigned during initialization."),new Error())},
lI(a){var t=new A.lH(a)
return t.b=t},
lH:function lH(a){this.a=a
this.b=null},
wi(a){return a},
uD(a,b,c){var t=new DataView(a,b)
return t},
uE(a){return new Uint8Array(a)},
p7(a,b,c){if(a>>>0!==a||a>=c)throw A.z(A.f8(b,a))},
rh(a,b,c){var t
if(!(a>>>0!==a))if(b==null)t=a>c
else t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.z(A.xu(a,b,c))
if(b==null)return c
return b},
c0:function c0(){},
d4:function d4(){},
lU:function lU(a){this.a=a},
ez:function ez(){},
bn:function bn(){},
bG:function bG(){},
eA:function eA(){},
d5:function d5(){},
dw:function dw(){},
dx:function dx(){},
oN(a,b){var t=b.c
return t==null?b.c=A.e2(a,"q1",[b.x]):t},
qD(a){var t=a.w
if(t===6||t===7)return A.qD(a.x)
return t===11||t===12},
v_(a){return a.as},
an(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
b5(a){return A.lT(v.typeUniverse,a,!1)},
cf(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.cf(a0,t,a2,a3)
if(s===t)return a1
return A.r8(a0,s,!0)
case 7:t=a1.x
s=A.cf(a0,t,a2,a3)
if(s===t)return a1
return A.r7(a0,s,!0)
case 8:r=a1.y
q=A.cG(a0,r,a2,a3)
if(q===r)return a1
return A.e2(a0,a1.x,q)
case 9:p=a1.x
o=A.cf(a0,p,a2,a3)
n=a1.y
m=A.cG(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.p4(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.cG(a0,k,a2,a3)
if(j===k)return a1
return A.r9(a0,l,j)
case 11:i=a1.x
h=A.cf(a0,i,a2,a3)
g=a1.y
f=A.wN(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.r6(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.cG(a0,e,a2,a3)
p=a1.x
o=A.cf(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.p5(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.z(A.ec("Attempted to substitute unexpected RTI kind "+a))}},
cG(a,b,c,d){var t,s,r,q,p=b.length,o=A.lW(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.cf(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
wO(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.lW(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.cf(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
wN(a,b,c,d){var t,s=b.a,r=A.cG(a,s,c,d),q=b.b,p=A.cG(a,q,c,d),o=b.c,n=A.wO(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.f_()
t.a=r
t.b=p
t.c=n
return t},
b(a,b){a[v.arrayRti]=b
return a},
rs(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.xD(t)
return a.$S()}return null},
xI(a,b){var t
if(A.qD(b))if(a instanceof A.bC){t=A.rs(a)
if(t!=null)return t}return A.aD(a)},
aD(a){if(a instanceof A.K)return A.E(a)
if(Array.isArray(a))return A.V(a)
return A.p9(J.b6(a))},
V(a){var t=a[v.arrayRti],s=u.q
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
E(a){var t=a.$ti
return t!=null?t:A.p9(a)},
p9(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.wr(a,t)},
wr(a,b){var t=a instanceof A.bC?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.w4(v.typeUniverse,t.name)
b.$ccache=s
return s},
xD(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.lT(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
xC(a){return A.cg(A.E(a))},
pb(a){var t
if(a instanceof A.P)return A.xv(a.$r,a.aF())
t=a instanceof A.bC?A.rs(a):null
if(t!=null)return t
if(u.ci.b(a))return J.rZ(a).a
if(Array.isArray(a))return A.V(a)
return A.aD(a)},
cg(a){var t=a.r
return t==null?a.r=new A.lS(a):t},
xv(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.j(r,0)
t=A.e4(v.typeUniverse,A.pb(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.j(r,s)
t=A.rb(v.typeUniverse,t,A.pb(r[s]))}return A.e4(v.typeUniverse,t,a)},
fa(a){return A.cg(A.lT(v.typeUniverse,a,!1))},
wq(a){var t=this
t.b=A.wL(t)
return t.b(a)},
wL(a){var t,s,r,q,p
if(a===u.K)return A.wz
if(A.ch(a))return A.wD
t=a.w
if(t===6)return A.wn
if(t===1)return A.rn
if(t===7)return A.wu
s=A.wK(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.ch)){a.f="$i"+r
if(r==="u")return A.wx
if(a===u.r)return A.ww
return A.wC}}else if(t===10){q=A.xt(a.x,a.y)
p=q==null?A.rn:q
return p==null?A.nI(p):p}return A.wl},
wK(a){if(a.w===8){if(a===u.S)return A.a1
if(a===u.i||a===u.H)return A.wy
if(a===u.N)return A.wB
if(a===u.y)return A.pa}return null},
wp(a){var t=this,s=A.wk
if(A.ch(t))s=A.w9
else if(t===u.K)s=A.nI
else if(A.cI(t)){s=A.wm
if(t===u.I)s=A.o
else if(t===u.T)s=A.B
else if(t===u.fQ)s=A.re
else if(t===u.e6)s=A.rf
else if(t===u.cD)s=A.w6
else if(t===u.an)s=A.w8}else if(t===u.S)s=A.e
else if(t===u.N)s=A.f
else if(t===u.y)s=A.f4
else if(t===u.H)s=A.p6
else if(t===u.i)s=A.f5
else if(t===u.r)s=A.w7
t.a=s
return t.a(a)},
wl(a){var t=this
if(a==null)return A.cI(t)
return A.xK(v.typeUniverse,A.xI(a,t),t)},
wn(a){if(a==null)return!0
return this.x.b(a)},
wC(a){var t,s=this
if(a==null)return A.cI(s)
t=s.f
if(a instanceof A.K)return!!a[t]
return!!J.b6(a)[t]},
wx(a){var t,s=this
if(a==null)return A.cI(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.K)return!!a[t]
return!!J.b6(a)[t]},
ww(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.K)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
rm(a){if(typeof a=="object"){if(a instanceof A.K)return u.r.b(a)
return!0}if(typeof a=="function")return!0
return!1},
wk(a){var t=this
if(a==null){if(A.cI(t))return a}else if(t.b(a))return a
throw A.aC(A.ri(a,t),new Error())},
wm(a){var t=this
if(a==null||t.b(a))return a
throw A.aC(A.ri(a,t),new Error())},
ri(a,b){return new A.e0("TypeError: "+A.r1(a,A.aS(b,null)))},
r1(a,b){return A.bU(a)+": type '"+A.aS(A.pb(a),null)+"' is not a subtype of type '"+b+"'"},
aY(a,b){return new A.e0("TypeError: "+A.r1(a,b))},
wu(a){var t=this
return t.x.b(a)||A.oN(v.typeUniverse,t).b(a)},
wz(a){return a!=null},
nI(a){if(a!=null)return a
throw A.aC(A.aY(a,"Object"),new Error())},
wD(a){return!0},
w9(a){return a},
rn(a){return!1},
pa(a){return!0===a||!1===a},
f4(a){if(!0===a)return!0
if(!1===a)return!1
throw A.aC(A.aY(a,"bool"),new Error())},
re(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.aC(A.aY(a,"bool?"),new Error())},
f5(a){if(typeof a=="number")return a
throw A.aC(A.aY(a,"double"),new Error())},
w6(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aC(A.aY(a,"double?"),new Error())},
a1(a){return typeof a=="number"&&Math.floor(a)===a},
e(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.aC(A.aY(a,"int"),new Error())},
o(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.aC(A.aY(a,"int?"),new Error())},
wy(a){return typeof a=="number"},
p6(a){if(typeof a=="number")return a
throw A.aC(A.aY(a,"num"),new Error())},
rf(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aC(A.aY(a,"num?"),new Error())},
wB(a){return typeof a=="string"},
f(a){if(typeof a=="string")return a
throw A.aC(A.aY(a,"String"),new Error())},
B(a){if(typeof a=="string")return a
if(a==null)return a
throw A.aC(A.aY(a,"String?"),new Error())},
w7(a){if(A.rm(a))return a
throw A.aC(A.aY(a,"JSObject"),new Error())},
w8(a){if(a==null)return a
if(A.rm(a))return a
throw A.aC(A.aY(a,"JSObject?"),new Error())},
ro(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.aS(a[r],b)
return t},
wJ(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.ro(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.aS(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
rj(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.b([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.n(a3,"T"+(s+r))
for(q=u.R,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.j(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.aS(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.aS(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.aS(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.aS(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.aS(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
aS(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.aS(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.aS(a.x,b)+">"
if(m===8){q=A.wQ(a.x)
p=a.y
return p.length>0?q+("<"+A.ro(p,b)+">"):q}if(m===10)return A.wJ(a,b)
if(m===11)return A.rj(a,b,null)
if(m===12)return A.rj(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.j(b,o)
return b[o]}return"?"},
wQ(a){var t=A.rB(a)
if(t!=null)return t
return"minified:"+a},
w5(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
w4(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.lT(a,b,!1)
else if(typeof n=="number"){t=n
s=A.e3(a,5,"#")
r=A.lW(t)
for(q=0;q<t;++q)r[q]=s
p=A.e2(a,b,r)
o[b]=p
return p}else return n},
w3(a,b){return A.rc(a.tR,b)},
w2(a,b){return A.rc(a.eT,b)},
lT(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.ra(a,null,b,!1)
s.set(b,t)
return t},
e4(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.ra(a,b,c,!0)
r.set(c,s)
return s},
rb(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.p4(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
ra(a,b,c,d){return A.vV(A.vP(a,b,c,d))},
bP(a,b){b.a=A.wp
b.b=A.wq
return b},
e3(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.b2(null,null)
t.w=b
t.as=c
s=A.bP(a,t)
a.eC.set(c,s)
return s},
r8(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.w0(a,b,s,c)
a.eC.set(s,t)
return t},
w0(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.ch(b))if(!(b===u.a||b===u.u))if(t!==6)s=t===7&&A.cI(b.x)
if(s)return b
else if(t===1)return u.a}r=new A.b2(null,null)
r.w=6
r.x=b
r.as=c
return A.bP(a,r)},
r7(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.vZ(a,b,s,c)
a.eC.set(s,t)
return t},
vZ(a,b,c,d){var t,s
if(d){t=b.w
if(A.ch(b)||b===u.K)return b
else if(t===1)return A.e2(a,"q1",[b])
else if(b===u.a||b===u.u)return u.eH}s=new A.b2(null,null)
s.w=7
s.x=b
s.as=c
return A.bP(a,s)},
w1(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.b2(null,null)
t.w=13
t.x=b
t.as=r
s=A.bP(a,t)
a.eC.set(r,s)
return s},
e1(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
vY(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
e2(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.e1(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.b2(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bP(a,s)
a.eC.set(q,r)
return r},
p4(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.e1(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b2(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bP(a,p)
a.eC.set(r,o)
return o},
r9(a,b,c){var t,s,r="+"+(b+"("+A.e1(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.b2(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bP(a,t)
a.eC.set(r,s)
return s},
r6(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.e1(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.e1(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.vY(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.b2(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bP(a,q)
a.eC.set(s,p)
return p},
p5(a,b,c,d){var t,s=b.as+("<"+A.e1(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.w_(a,b,c,s,d)
a.eC.set(s,t)
return t},
w_(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.lW(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.cf(a,b,s,0)
n=A.cG(a,c,s,0)
return A.p5(a,o,n,c!==n)}}m=new A.b2(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bP(a,m)},
vP(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
vV(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.vR(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.r3(a,s,m,l,!1)
else if(r===46)s=A.r3(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.cc(a.u,a.e,l.pop()))
break
case 94:l.push(A.w1(a.u,l.pop()))
break
case 35:l.push(A.e3(a.u,5,"#"))
break
case 64:l.push(A.e3(a.u,2,"@"))
break
case 126:l.push(A.e3(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.vT(a,l)
break
case 38:A.vS(a,l)
break
case 63:q=a.u
l.push(A.r8(q,A.cc(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.r7(q,A.cc(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.vQ(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.r4(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.vW(a.u,a.e,p)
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
return A.cc(a.u,a.e,n)},
vR(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
r3(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.w5(t,p.x)[q]
if(o==null)A.ab('No "'+q+'" in "'+A.v_(p)+'"')
d.push(A.e4(t,p,o))}else d.push(q)
return n},
vT(a,b){var t,s=a.u,r=A.r2(a,b),q=b.pop()
if(typeof q=="string")b.push(A.e2(s,q,r))
else{t=A.cc(s,a.e,q)
switch(t.w){case 11:b.push(A.p5(s,t,r,a.n))
break
default:b.push(A.p4(s,t,r))
break}}},
vQ(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.r2(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.cc(q,a.e,p)
r=new A.f_()
r.a=t
r.b=o
r.c=n
b.push(A.r6(q,s,r))
return
case-4:b.push(A.r9(q,b.pop(),t))
return
default:throw A.z(A.ec("Unexpected state under `()`: "+A.i(p)))}},
vS(a,b){var t=b.pop()
if(0===t){b.push(A.e3(a.u,1,"0&"))
return}if(1===t){b.push(A.e3(a.u,4,"1&"))
return}throw A.z(A.ec("Unexpected extended operation "+A.i(t)))},
r2(a,b){var t=b.splice(a.p)
A.r4(a.u,a.e,t)
a.p=b.pop()
return t},
cc(a,b,c){if(typeof c=="string")return A.e2(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.vU(a,b,c)}else return c},
r4(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.cc(a,b,c[t])},
vW(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.cc(a,b,c[t])},
vU(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.z(A.ec("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.z(A.ec("Bad index "+c+" for "+b.t(0)))},
xK(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.am(a,b,null,c,null)
s.set(c,t)}return t},
am(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.ch(d))return!0
t=b.w
if(t===4)return!0
if(A.ch(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.am(a,c[b.x],c,d,e))return!0
r=d.w
q=u.a
if(b===q||b===u.u){if(r===7)return A.am(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.am(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.am(a,b.x,c,d,e))return!1
return A.am(a,A.oN(a,b),c,d,e)}if(t===6)return A.am(a,q,c,d,e)&&A.am(a,b.x,c,d,e)
if(r===7){if(A.am(a,b,c,d.x,e))return!0
return A.am(a,b,c,A.oN(a,d),e)}if(r===6)return A.am(a,b,c,q,e)||A.am(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u._)return!0
p=t===10
if(p&&d===u.fl)return!0
if(r===12){if(b===u.cj)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.am(a,k,c,j,e)||!A.am(a,j,e,k,c))return!1}return A.rl(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.rl(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.wv(a,b,c,d,e)}if(p&&r===10)return A.wA(a,b,c,d,e)
return!1},
rl(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.am(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.am(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.am(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.am(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.am(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
wv(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.e4(a,b,s[p])
return A.rd(a,q,null,c,d.y,e)}return A.rd(a,b.y,null,c,d.y,e)},
rd(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.am(a,b[t],d,e[t],f))return!1
return!0},
wA(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.am(a,s[t],c,r[t],e))return!1
return!0},
cI(a){var t=a.w,s=!0
if(!(a===u.a||a===u.u))if(!A.ch(a))if(t!==6)s=t===7&&A.cI(a.x)
return s},
ch(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.R},
rc(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
lW(a){return a>0?new Array(a):v.typeUniverse.sEA},
b2:function b2(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
f_:function f_(){this.c=this.b=this.a=null},
lS:function lS(a){this.a=a},
eZ:function eZ(){},
e0:function e0(a){this.a=a},
r5(a,b,c){return 0},
ce:function ce(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bO:function bO(a,b){this.a=a
this.$ti=b},
aM(a,b){return new A.aL(a.i("@<0>").O(b).i("aL<1,2>"))},
q(a,b,c){return b.i("@<0>").O(c).i("qm<1,2>").a(A.xx(a,new A.aL(b.i("@<0>").O(c).i("aL<1,2>"))))},
M(a,b){return new A.aL(a.i("@<0>").O(b).i("aL<1,2>"))},
qo(a){return new A.b4(a.i("b4<0>"))},
ex(a){return new A.b4(a.i("b4<0>"))},
uz(a,b){return b.i("qn<0>").a(A.xy(a,new A.b4(b.i("b4<0>"))))},
p3(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
vO(a,b,c){var t=new A.cb(a,b,c.i("cb<0>"))
t.c=a.e
return t},
af(a,b){var t=J.a4(a)
if(t.j())return t.gm()
return null},
cU(a,b){var t,s,r
if(u.U.b(a)){t=J.Q(a)
if(t.gE(a))return null
return t.gac(a)}s=J.a4(a)
if(!s.j())return null
do r=s.gm()
while(s.j())
return r},
bF(a,b,c){var t=A.aM(b,c)
t.B(0,a)
return t},
oF(a,b){var t=A.qo(b)
t.B(0,a)
return t},
oG(a){var t,s
if(A.pf(a))return"{...}"
t=new A.c4("")
try{s={}
B.a.n($.aT,a)
t.a+="{"
s.a=!0
a.U(0,new A.jw(s,t))
t.a+="}"}finally{if(0>=$.aT.length)return A.j($.aT,-1)
$.aT.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
b4:function b4(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
f1:function f1(a){this.a=a
this.c=this.b=null},
cb:function cb(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
h:function h(){},
Z:function Z(){},
jv:function jv(a){this.a=a},
jw:function jw(a,b){this.a=a
this.b=b},
dt:function dt(a,b){this.a=a
this.$ti=b},
du:function du(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
e5:function e5(){},
c_:function c_(){},
c8:function c8(a,b){this.a=a
this.$ti=b},
bI:function bI(){},
e_:function e_(){},
cD:function cD(){},
wI(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.rD(s)
r=A.el(String(t),null)
throw A.z(r)}r=A.nK(q)
return r},
nK(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.ds(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.nK(a[t])
return a},
qk(a,b,c){return new A.d_(a,b)},
wg(a){return a.aq()},
vM(a,b){return new A.lN(a,[],A.xs())},
vN(a,b,c){var t,s=new A.c4(""),r=A.vM(s,b)
r.aL(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
ds:function ds(a,b){this.a=a
this.b=b
this.c=null},
lM:function lM(a){this.a=a},
f0:function f0(a){this.a=a},
ei:function ei(){},
ek:function ek(){},
d_:function d_(a,b){this.a=a
this.b=b},
ew:function ew(a,b){this.a=a
this.b=b},
jl:function jl(){},
jn:function jn(a){this.b=a},
jm:function jm(a){this.a=a},
lO:function lO(){},
lP:function lP(a,b){this.a=a
this.b=b},
lN:function lN(a,b,c){this.c=a
this.a=b
this.b=c},
lk:function lk(){},
lV:function lV(a){this.b=0
this.c=a},
aR(a,b){var t,s=b.length
for(;;){if(a>0){t=a-1
if(!(t<s))return A.j(b,t)
t=b[t]===0}else t=!1
if(!t)break;--a}return a},
p1(a,b,c,d){var t,s,r,q=new Uint16Array(d),p=c-b
for(t=a.length,s=0;s<p;++s){r=b+s
if(!(r>=0&&r<t))return A.j(a,r)
r=a[r]
if(!(s<d))return A.j(q,s)
q[s]=r}return q},
eX(a){var t
if(a===0)return $.be()
if(a===1)return $.cJ()
if(a===2)return $.pm()
if(Math.abs(a)<4294967296)return A.eW(B.c.aA(a))
t=A.vI(a)
return t},
eW(a){var t,s,r,q,p=a<0
if(p){if(a===-9223372036854776e3){t=new Uint16Array(4)
t[3]=32768
s=A.aR(4,t)
return new A.ak(s!==0,t,s)}a=-a}if(a<65536){t=new Uint16Array(1)
t[0]=a
s=A.aR(1,t)
return new A.ak(s===0?!1:p,t,s)}if(a<=4294967295){t=new Uint16Array(2)
t[0]=a&65535
t[1]=B.c.a3(a,16)
s=A.aR(2,t)
return new A.ak(s===0?!1:p,t,s)}s=B.c.p(B.c.ga4(a)-1,16)+1
t=new Uint16Array(s)
for(r=0;a!==0;r=q){q=r+1
if(!(r<s))return A.j(t,r)
t[r]=a&65535
a=B.c.p(a,65536)}s=A.aR(s,t)
return new A.ak(s===0?!1:p,t,s)},
vI(a){var t,s,r,q,p,o,n,m
if(isNaN(a)||a==1/0||a==-1/0)throw A.z(A.cL("Value must be finite: "+a))
t=a<0
if(t)a=-a
a=Math.floor(a)
if(a===0)return $.be()
s=$.rT()
for(r=s.$flags|0,q=0;q<8;++q){r&2&&A.R(s)
if(!(q<8))return A.j(s,q)
s[q]=0}r=J.rY(B.j.gck(s))
r.$flags&2&&A.R(r,13)
r.setFloat64(0,a,!0)
p=(s[7]<<4>>>0)+(s[6]>>>4)-1075
o=new Uint16Array(4)
o[0]=(s[1]<<8>>>0)+s[0]
o[1]=(s[3]<<8>>>0)+s[2]
o[2]=(s[5]<<8>>>0)+s[4]
o[3]=s[6]&15|16
n=new A.ak(!1,o,4)
if(p<0)m=n.ag(0,-p)
else m=p>0?n.a1(0,p):n
if(t)return m.a6(0)
return m},
p2(a,b,c,d){var t,s,r,q,p
if(b===0)return 0
if(c===0&&d===a)return b
for(t=b-1,s=a.length,r=d.$flags|0;t>=0;--t){q=t+c
if(!(t<s))return A.j(a,t)
p=a[t]
r&2&&A.R(d)
if(!(q>=0&&q<d.length))return A.j(d,q)
d[q]=p}for(t=c-1;t>=0;--t){r&2&&A.R(d)
if(!(t<d.length))return A.j(d,t)
d[t]=0}return b+c},
r_(a,b,c,d){var t,s,r,q,p,o,n,m=B.c.p(c,16),l=B.c.C(c,16),k=16-l,j=B.c.a1(1,k)-1
for(t=b-1,s=a.length,r=d.$flags|0,q=0;t>=0;--t){if(!(t<s))return A.j(a,t)
p=a[t]
o=t+m+1
n=B.c.ag(p,k)
r&2&&A.R(d)
if(!(o>=0&&o<d.length))return A.j(d,o)
d[o]=(n|q)>>>0
q=B.c.a1((p&j)>>>0,l)}r&2&&A.R(d)
if(!(m>=0&&m<d.length))return A.j(d,m)
d[m]=q},
qV(a,b,c,d){var t,s,r,q=B.c.p(c,16)
if(B.c.C(c,16)===0)return A.p2(a,b,q,d)
t=b+q+1
A.r_(a,b,c,d)
for(s=d.$flags|0,r=q;--r,r>=0;){s&2&&A.R(d)
if(!(r<d.length))return A.j(d,r)
d[r]=0}s=t-1
if(!(s>=0&&s<d.length))return A.j(d,s)
if(d[s]===0)t=s
return t},
vL(a,b,c,d){var t,s,r,q,p,o,n=B.c.p(c,16),m=B.c.C(c,16),l=16-m,k=B.c.a1(1,m)-1,j=a.length
if(!(n>=0&&n<j))return A.j(a,n)
t=B.c.ag(a[n],m)
s=b-n-1
for(r=d.$flags|0,q=0;q<s;++q){p=q+n+1
if(!(p<j))return A.j(a,p)
o=a[p]
p=B.c.a1((o&k)>>>0,l)
r&2&&A.R(d)
if(!(q<d.length))return A.j(d,q)
d[q]=(p|t)>>>0
t=B.c.ag(o,m)}r&2&&A.R(d)
if(!(s>=0&&s<d.length))return A.j(d,s)
d[s]=t},
lE(a,b,c,d){var t,s,r,q,p=b-d
if(p===0)for(t=b-1,s=a.length,r=c.length;t>=0;--t){if(!(t<s))return A.j(a,t)
q=a[t]
if(!(t<r))return A.j(c,t)
p=q-c[t]
if(p!==0)return p}return p},
vJ(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.j(a,p)
o=a[p]
if(!(p<s))return A.j(c,p)
q+=o+c[p]
r&2&&A.R(e)
if(!(p<e.length))return A.j(e,p)
e[p]=q&65535
q=B.c.a3(q,16)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.j(a,p)
q+=a[p]
r&2&&A.R(e)
if(!(p<e.length))return A.j(e,p)
e[p]=q&65535
q=B.c.a3(q,16)}r&2&&A.R(e)
if(!(b>=0&&b<e.length))return A.j(e,b)
e[b]=q},
eY(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.j(a,p)
o=a[p]
if(!(p<s))return A.j(c,p)
q+=o-c[p]
r&2&&A.R(e)
if(!(p<e.length))return A.j(e,p)
e[p]=q&65535
q=0-(B.c.a3(q,16)&1)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.j(a,p)
q+=a[p]
r&2&&A.R(e)
if(!(p<e.length))return A.j(e,p)
e[p]=q&65535
q=0-(B.c.a3(q,16)&1)}},
r0(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l
if(a===0)return
for(t=b.length,s=d.length,r=d.$flags|0,q=0;--f,f>=0;e=m,c=p){p=c+1
if(!(c<t))return A.j(b,c)
o=b[c]
if(!(e>=0&&e<s))return A.j(d,e)
n=a*o+d[e]+q
m=e+1
r&2&&A.R(d)
d[e]=n&65535
q=B.c.p(n,65536)}for(;q!==0;e=m){if(!(e>=0&&e<s))return A.j(d,e)
l=d[e]+q
m=e+1
r&2&&A.R(d)
d[e]=l&65535
q=B.c.p(l,65536)}},
vK(a,b,c){var t,s,r,q=b.length
if(!(c>=0&&c<q))return A.j(b,c)
t=b[c]
if(t===a)return 65535
s=c-1
if(!(s>=0&&s<q))return A.j(b,s)
r=B.c.X((t<<16|b[s])>>>0,a)
if(r>65535)return 65535
return r},
wP(a){var t=new A.aL(u.cV)
a.U(0,new A.nW(t))
return t},
b7(a){var t=A.uL(a,null)
if(t!=null)return t
throw A.z(A.el(a,null))},
b_(a,b,c,d){var t,s=c?J.oB(a,d):J.qh(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
d2(a,b,c){var t,s=A.b([],c.i("I<0>"))
for(t=J.a4(a);t.j();)B.a.n(s,c.a(t.gm()))
if(b)return s
s.$flags=1
return s},
Y(a,b){var t,s
if(Array.isArray(a))return A.b(a.slice(0),b.i("I<0>"))
t=A.b([],b.i("I<0>"))
for(s=J.a4(a);s.j();)B.a.n(t,s.gm())
return t},
vo(a){var t
A.aN(0,"start")
t=A.vp(a,0,null)
return t},
vp(a,b,c){var t=a.length
if(b>=t)return""
return A.uM(a,b,t)},
aX(a,b){return new A.bX(a,A.qj(a,!1,b,!1,!1,""))},
oU(a,b,c){var t=J.a4(b)
if(!t.j())return a
if(c.length===0){do a+=A.i(t.gm())
while(t.j())}else{a+=A.i(t.gm())
while(t.j())a=a+c+A.i(t.gm())}return a},
qr(a,b){return new A.eB(a,b.gcA(),b.gcE(),b.gcD())},
pS(a,b){var t="microsecond"
if(b<0||b>999)throw A.z(A.ai(b,0,999,t,null))
if(a<-864e13||a>864e13)throw A.z(A.ai(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.z(A.bz(b,t,"Time including microseconds is outside valid range"))
return a},
tO(a,b,c,d,e,f,g,h,i){var t=A.uN(a,b,c,d,e,f,g,h,i)
if(t==null)return null
return new A.bg(A.pS(t,h),h,i)},
A(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=$.rF().cs(a)
if(d!=null){t=new A.h7()
s=d.b
if(1>=s.length)return A.j(s,1)
r=s[1]
r.toString
q=A.b7(r)
if(2>=s.length)return A.j(s,2)
r=s[2]
r.toString
p=A.b7(r)
if(3>=s.length)return A.j(s,3)
r=s[3]
r.toString
o=A.b7(r)
if(4>=s.length)return A.j(s,4)
n=t.$1(s[4])
if(5>=s.length)return A.j(s,5)
m=t.$1(s[5])
if(6>=s.length)return A.j(s,6)
l=t.$1(s[6])
if(7>=s.length)return A.j(s,7)
k=new A.h8().$1(s[7])
j=B.c.p(k,1000)
r=s.length
if(8>=r)return A.j(s,8)
i=s[8]!=null
if(i){if(9>=r)return A.j(s,9)
h=s[9]
if(h!=null){g=h==="-"?-1:1
if(10>=r)return A.j(s,10)
r=s[10]
r.toString
f=A.b7(r)
if(11>=s.length)return A.j(s,11)
m-=g*(t.$1(s[11])+60*f)}}e=A.tO(q,p,o,n,m,l,j,k%1000,i)
if(e==null)throw A.z(A.el("Time out of range",a))
return e}else throw A.z(A.el("Invalid date format",a))},
pR(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
tP(a){var t=Math.abs(a),s=a<0?"-":"+"
if(t>=1e5)return s+t
return s+"0"+t},
h6(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bh(a){if(a>=10)return""+a
return"0"+a},
pT(a,b,c){return new A.bT(b+1000*c+864e8*a)},
bU(a){if(typeof a=="number"||A.pa(a)||a==null)return J.by(a)
if(typeof a=="string")return JSON.stringify(a)
return A.qx(a)},
ec(a){return new A.eb(a)},
cL(a){return new A.ba(!1,null,null,a)},
bz(a,b,c){return new A.ba(!0,a,b,c)},
cj(a,b,c){return a},
qA(a,b){return new A.da(null,null,!0,a,b,"Value not in range")},
ai(a,b,c,d,e){return new A.da(b,c,!0,a,d,"Invalid value")},
qB(a,b,c,d){if(a<b||a>c)throw A.z(A.ai(a,b,c,d,null))
return a},
eM(a,b,c){if(0>a||a>c)throw A.z(A.ai(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.z(A.ai(b,a,c,"end",null))
return b}return c},
aN(a,b){if(a<0)throw A.z(A.ai(a,0,null,b,null))
return a},
jh(a,b,c,d){return new A.eo(b,!0,a,d,"Index out of range")},
b3(a){return new A.dk(a)},
qS(a){return new A.eT(a)},
eQ(a){return new A.ct(a)},
ac(a){return new A.ej(a)},
el(a,b){return new A.hz(a,b)},
uq(a,b,c){var t,s
if(A.pf(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.b([],u.s)
B.a.n($.aT,a)
try{A.wE(a,t)}finally{if(0>=$.aT.length)return A.j($.aT,-1)
$.aT.pop()}s=A.oU(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
oA(a,b,c){var t,s
if(A.pf(a))return b+"..."+c
t=new A.c4(b)
B.a.n($.aT,a)
try{s=t
s.a=A.oU(s.a,a,", ")}finally{if(0>=$.aT.length)return A.j($.aT,-1)
$.aT.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
wE(a,b){var t,s,r,q,p,o,n,m=a.gq(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.j())return
t=A.i(m.gm())
B.a.n(b,t)
l+=t.length+2;++k}if(!m.j()){if(k<=5)return
if(0>=b.length)return A.j(b,-1)
s=b.pop()
if(0>=b.length)return A.j(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.j()){if(k<=4){B.a.n(b,A.i(q))
return}s=A.i(q)
if(0>=b.length)return A.j(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.j();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.j(b,-1)
l-=b.pop().length+2;--k}B.a.n(b,"...")
return}}r=A.i(q)
s=A.i(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.j(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.n(b,n)
B.a.n(b,r)
B.a.n(b,s)},
qp(a,b,c,d,e){return new A.bB(a,b.i("@<0>").O(c).O(d).O(e).i("bB<1,2,3,4>"))},
jS(a,b,c,d){var t
if(B.l===c){t=B.c.gN(a)
b=J.b9(b)
return A.l2(A.br(A.br($.fc(),t),b))}if(B.l===d){t=B.c.gN(a)
b=J.b9(b)
c=J.b9(c)
return A.l2(A.br(A.br(A.br($.fc(),t),b),c))}t=B.c.gN(a)
b=J.b9(b)
c=J.b9(c)
d=J.b9(d)
d=A.l2(A.br(A.br(A.br(A.br($.fc(),t),b),c),d))
return d},
uF(a){var t,s,r=$.fc()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.G)(a),++s)r=A.br(r,J.b9(a[s]))
return A.l2(r)},
ak:function ak(a,b,c){this.a=a
this.b=b
this.c=c},
lF:function lF(){},
lG:function lG(){},
nW:function nW(a){this.a=a},
jQ:function jQ(a,b){this.a=a
this.b=b},
bg:function bg(a,b,c){this.a=a
this.b=b
this.c=c},
h7:function h7(){},
h8:function h8(){},
bT:function bT(a){this.a=a},
lJ:function lJ(){},
a5:function a5(){},
eb:function eb(a){this.a=a},
dh:function dh(){},
ba:function ba(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
da:function da(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
eo:function eo(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
eB:function eB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dk:function dk(a){this.a=a},
eT:function eT(a){this.a=a},
ct:function ct(a){this.a=a},
ej:function ej(a){this.a=a},
eC:function eC(){},
de:function de(){},
lK:function lK(a){this.a=a},
hz:function hz(a,b){this.a=a
this.b=b},
eq:function eq(){},
p:function p(){},
W:function W(a,b,c){this.a=a
this.b=b
this.$ti=c},
c1:function c1(){},
K:function K(){},
c4:function c4(a){this.a=a},
cF(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
t2(b3,b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="name",a7="parties",a8=A.f(b3.h(0,"today")),a9=A.T(a8,b4),b0=u.X,b1=A.b([],b0),b2=A.b([],b0)
for(b0=A.cF(b3.h(0,"items")),t=b0.$ti,b0=new A.l(b0,b0.gk(0),t.i("l<h.E>")),s=a8+"T00:00:00Z",r=u.N,q=u.z,p=u.t,t=t.i("h.E");b0.j();){o=b0.d
if(o==null)o=t.a(o)
n=A.o(o.h(0,"use_per_day"))
if(n==null)n=0
m=A.e(o.h(0,"in_store"))
l=A.o(o.h(0,"price_p"))
if(!J.n(o.h(0,"kind"),"feed")||n<=0)continue
k=A.pI(b4,m,A.o(o.h(0,"pack")),n)
j=k.a
if(j===0)continue
if(l==null)i=null
else{h=A.b([j,l],p)
g=A.b([1000],p)
i=A.D(A.m(h),A.m(g))}if(n>0)h=B.c.X(m>0?m:0,n)
else h=null
h.toString
f=B.e.v(A.A(s).H(864e8*h).G(),0,10)
B.a.n(b2,A.q(["item_id",o.h(0,"id"),"name",o.h(0,a6),"buy",j,"packs",k.b,"cost_p",i,"on",f],r,q))
if(i!=null){j=A.i(o.h(0,a6))+" \u0995\u09c7\u09a8\u09be"
o="Buy "+A.i(o.h(0,a6))
if($.a)o=j
B.a.n(b1,A.q(["on",f,"p",-i,"what",o],r,q))}}for(b0=A.oS(b3,"loan"),t=b0.$ti,b0=new A.l(b0,b0.gk(0),t.i("l<h.E>")),s=u.P,o=u.g,t=t.i("h.E");b0.j();){j=b0.d
if(j==null)j=t.a(j)
if(!J.n(j.h(0,"open"),!0))continue
e=A.e(j.h(0,"paid_p"))+A.e(j.h(0,"interest_p"))
h=o.a(b3.h(0,a7))
h=J.J(h==null?B.h:h,s)
g=h.$ti
g=A.af(new A.C(h,g.i("t(h.E)").a(new A.fg(j)),g.i("C<h.E>")),s)
d=g==null?null:J.H(g,a6)
j=o.a(j.h(0,"dues"))
j=A.Y(J.J(j==null?B.h:j,s),s)
B.a.K(j,new A.fh())
h=j.length
c=0
for(;c<j.length;j.length===h||(0,A.G)(j),++c){b=j[c]
a=A.e(b.h(0,"p"))
f=A.f(b.h(0,"on"))
g=e>=a
a0=g?0:a-e
e=g?e-a:0
if(a0!==0){if(f===a9)g=0
else g=f<a9?-1:1
g=g>0}else g=!0
if(g)continue
if(f===a8)g=0
else g=f<a8?-1:1
g=g<0?a8:f
a1="\u0995\u09bf\u09b8\u09cd\u09a4\u09bf, "+A.i(d)
a2="Instalment, "+A.i(d)
a1=$.a?a1:a2
B.a.n(b1,A.q(["on",g,"p",-a0,"what",a1],r,q))}}for(b0=A.cF(b3.h(0,"plans")),t=b0.$ti,b0=new A.l(b0,b0.gk(0),t.i("l<h.E>")),t=t.i("h.E");b0.j();){s=b0.d
if(s==null)s=t.a(s)
f=A.f(s.h(0,"place_on"))
i=A.o(s.h(0,"cost_p"))
if(i!=null){if(f===a9)o=0
else o=f<a9?-1:1
o=o>0}else o=!0
if(o)continue
if(f===a8)o=0
else o=f<a8?-1:1
o=o<0?a8:f
s=s.h(0,"title")
if(s==null)s=$.a?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09cd\u09af\u09be\u099a":"New batch"
B.a.n(b1,A.q(["on",o,"p",-i,"what",A.i(s)],r,q))}B.a.K(b1,new A.fi())
a3=b3.h(0,"purses")
if(u.f.b(a3)){b0=a3.gaa()
t=u.S
b0=b0.an(b0,t)
a4=b0.D(b0,0,new A.fj(),t)}else a4=0
b0=A.b([],u.e)
for(t=b1.length,c=0;c<b1.length;b1.length===t||(0,A.G)(b1),++c){a5=b1[c]
b0.push(new A.bL(A.f(a5.h(0,"on")),A.e(a5.h(0,"p"))))}b0=A.py(a4,b0).a
t=b0[0]
s=b0[2]
o=b0[1]
b0=b0[3]
j=A.b([],p)
for(h=A.cF(b3.h(0,a7)),g=h.$ti,h=new A.l(h,h.gk(0),g.i("l<h.E>")),g=g.i("h.E");h.j();){a1=h.d
a1=A.o((a1==null?g.a(a1):a1).h(0,"we_owe_p"))
j.push(a1==null?0:a1)}h=u.S
j=B.a.D(j,0,new A.fk(),h)
p=A.b([],p)
for(g=A.cF(b3.h(0,a7)),a1=g.$ti,g=new A.l(g,g.gk(0),a1.i("l<h.E>")),a1=a1.i("h.E");g.j();){a2=g.d
a2=A.o((a2==null?a1.a(a2):a2).h(0,"owes_us_p"))
p.push(a2==null?0:a2)}return A.q(["days",b4,"cash_p",a4,"end_p",t,"low_p",s,"low_on",o,"short_on",b0,"moves",b1,"needs",b2,"we_owe_p",j,"owes_us_p",B.a.D(p,0,new A.fl(),h)],r,q)},
uG(a,b,c){var t,s="state"
switch(c){case"milking":t=J.n(b.h(0,s),"milking")
break
case"dry":t=J.n(b.h(0,s),"dry")
break
case"calf":t=J.n(b.h(0,s),"calf")
break
case"bull":t=J.n(b.h(0,s),"bull")&&b.h(0,"lot")==null
break
case"fattening":t=b.h(0,"lot")!=null
break
default:t=J.n(b.h(0,"sex"),"f")&&b.h(0,"calved_on")==null&&B.hV.A(0,b.h(0,s))
break}return t},
uH(a,b){var t,s,r,q=A.b([],u.X)
for(t=A.cF(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(A.uG(a,r,A.f(b.h(0,"for"))))q.push(new A.jV(r,a,b).$0())}return q},
tQ(a,b){var t,s,r,q,p,o,n,m,l,k,j="on",i=u.e,h=A.b([],i)
for(t=A.cF(a.h(0,"lines")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
h.push(new A.bL(A.f(r.h(0,j)),A.e(r.h(0,"p"))))}B.a.K(h,new A.h9())
q=A.T(B.a.gF(h).a,-3)
p=A.T(B.a.gac(h).a,3)
t=A.b([],i)
for(s=b.$ti,r=new A.l(b,b.gk(0),s.i("l<h.E>")),s=s.i("h.E");r.j();){o=r.d
if(o==null)o=s.a(o)
n=!1
if(J.n(o.h(0,"account"),"payable")){m=A.f(o.h(0,j))
if(m===q)m=0
else m=m<q?-1:1
if(m>=0){n=A.f(o.h(0,j))
if(n===p)n=0
else n=n<p?-1:1
n=n<=0}}if(n)t.push(new A.bL(A.f(o.h(0,j)),-A.e(o.h(0,"p"))))}s=A.pG(t,h,3).a
r=s[3].length
o=A.b([],i)
for(n=s[1],m=n.length,l=0;l<n.length;n.length===m||(0,A.G)(n),++l){k=n[l]
if(!(k>=0&&k<t.length))return A.j(t,k)
o.push(t[k])}i=A.b([],i)
for(t=s[2],n=t.length,l=0;l<t.length;t.length===n||(0,A.G)(t),++l){k=t[l]
if(!(k>=0&&k<h.length))return A.j(h,k)
i.push(h[k])}return new A.dO([s[0],o,i,r])},
fg:function fg(a){this.a=a},
fh:function fh(){},
fi:function fi(){},
fj:function fj(){},
fk:function fk(){},
fl:function fl(){},
jV:function jV(a,b,c){this.a=a
this.b=b
this.c=c},
jU:function jU(){},
h9:function h9(){},
bQ(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
ql(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="weight_g",a1="on",a2=864e8,a3=u.P,a4=a3.a(a9.h(0,"figures")),a5=A.f(a8.h(0,"today")),a6=A.bQ(a9.h(0,"days")),a7=A.b([],u.X)
for(t=a6.$ti,s=new A.l(a6,a6.gk(0),t.i("l<h.E>")),r=t.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,a0)!=null)a7.push(q)}p=A.cU(a7,a3)
a3=a7.length
o=a3>1?a7[a3-2]:a
a3=p==null
n=a
if(!a3&&o!=null){a7=A.f(o.h(0,a1))
m=B.c.p(A.A(A.f(p.h(0,a1))+"T00:00:00Z").L(A.A(a7+"T00:00:00Z")).a,a2)
l=A.e(p.h(0,a0))-A.e(o.h(0,a0))
if(m>0&&l>0){a7=u.t
s=A.b([l],a7)
a7=A.b([m],a7)
n=A.D(A.m(s),A.m(a7))}}if(a3)k=0
else{a7=A.f(p.h(0,a1))
k=B.c.p(A.A(a5+"T00:00:00Z").L(A.A(a7+"T00:00:00Z")).a,a2)}a7=t.i("t(h.E)")
t=t.i("C<h.E>")
j=A.Y(new A.C(a6,a7.a(new A.jo(a5)),t),t.i("p.E"))
s=j.length
s=s>3?s-3:0
i=A.bp(j,s,a,A.V(j).c).ar(0)
s=new A.js()
h=A.ps(a9,a5)
g=A.e(a4.h(0,"left"))
f=B.a.D(i,0,new A.jp(h,g),u.S)
e=new A.C(a6,a7.a(new A.jq(a5)),t)
d=new A.C(e,t.i("t(p.E)").a(new A.jr()),t.i("C<p.E>")).gk(0)
c=s.$2(i,"feed_g")
b=s.$2(i,"feed_p")
if(a3)a7=a
else{a7=A.e(p.h(0,a0))
a7+=(n==null?0:n)*k}a3=a3?a:p.h(0,a1)
if(f>0){t=u.t
r=A.b([c],t)
t=A.b([f],t)
t=A.D(A.m(r),A.m(t))}else t=a
if(c>0&&b>0){r=u.t
q=A.b([b,1000],r)
r=A.b([c],r)
r=A.D(A.m(q),A.m(r))}else r=a
if(d>0&&g>0){q=u.t
s=A.b([s.$2(e,"dead"),1e5],q)
q=A.b([g,d],q)
q=A.D(A.m(s),A.m(q))
s=q}else s=0
return A.q(["birds",g,"avg_g",a7,"weighed_on",a3,"gain_g",n,"feed_g",t,"feed_price_p",r,"death_100k",s,"other_p",0],u.N,u.z)},
ux(b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="no_loss_price_p",a7=A.o(b5.h(0,"birds")),a8=A.o(b5.h(0,"avg_g")),a9=A.o(b5.h(0,"gain_g")),b0=A.o(b5.h(0,"feed_g")),b1=A.o(b5.h(0,"feed_price_p")),b2=A.o(b5.h(0,"price_p"))
if(a7==null||a7<1||a8==null||a9==null||b0==null||b1==null||b2==null)return null
t=A.o(b5.h(0,"death_100k"))
if(t==null)t=0
s=A.o(b5.h(0,"step_p"))
if(s==null)s=0
r=A.f(b3.h(0,"today"))
q=A.b([],u.X)
p=A.uv(b3,b4,r)
o=p===0
n=o?0:null
for(m=u.N,l=u.z,k=p==null,j=!k,i=r+"T00:00:00Z",h=1e5-t,g=u.t,f=a7,e=0,d=0,c=0,b=0,a=1;a<=7;++a){a0=a-1
a1=A.o(b5.h(0,"other_p"))
if(a1==null)a1=0
a2=b2+s*a0
if(a2<0)a2=0
a3=b2+s*a
a4=a3<0
a5=a4?0:a3
a5=A.pF(a8+a9*a0,f,t,b0,b1,a9,a1,a2,a5).b
e+=a5
a2=A.b([f,h],g)
a1=A.b([1e5],g)
f=A.D(A.m(a2),A.m(a1))
if(e>c){c=e
d=a}a0=!1
if(j)if(a>=p)a0=n==null||e>b
if(a0){b=e
n=a}a0=B.e.v(A.A(i).H(864e8*a).G(),0,10)
a1=a4?0:a3
a2=!j||a<p
B.a.n(q,A.q(["day",a,"on",a0,"gain_p",a5,"sum_p",e,"avg_g",a8+a9*a,"price_p",a1,"held",a2],m,l))}j=A.b([a7*a8,b2],g)
g=A.b([1000],g)
g=A.D(A.m(j),A.m(g))
j=u.P
if(A.a1(j.a(b4.h(0,"figures")).h(0,a6))){j=B.c.u(b2,A.e(j.a(b4.h(0,"figures")).h(0,a6)))+1
if(!(j>=0&&j<3))return A.j(B.q,j)
j=B.q[j]}else j=null
return A.q(["rows",q,"best",d,"best_p",c,"held",!o,"unknown",k,"free_in",p,"best_free",n,"value_p",g,"verdict",j],m,l)},
uv(a,b,c){var t,s,r,q,p,o,n,m,l,k
for(t=A.qe(A.bQ(a.h(0,"holds")),null,A.f(b.h(0,"id")),c,"meat"),s=t.length,r=c+"T00:00:00Z",q=0,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
n=A.f(o.h(0,"last_dose_on"))
m=A.ee(A.o(o.h(0,"meat_days")),n).a
if(m==null)return null
n=A.A(m+"T00:00:00Z")
l=A.A(r)
k=B.c.p(n.b-l.b+1000*(n.a-l.a),864e8)
if(k>q)q=k}return q},
uw(a){var t,s,r,q,p,o,n,m=null
if(a.h(0,"unknown")===!0)return $.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987\u0964 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"How long the medicine holds the sale is not known. Ask the vet first and write it down."
t=A.o(a.h(0,"best_free"))
if(t==null)return $.a?"\u0986\u0997\u09be\u09ae\u09c0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7 \u09a8\u09be, \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u099a\u09b2\u099b\u09c7\u0964":"No sale within 7 days, a withdrawal period is running."
if(t===0)return $.a?"\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, \u09b0\u09be\u0996\u09b2\u09c7 \u09b2\u09be\u09ad \u09ac\u09be\u09a1\u09bc\u09c7 \u09a8\u09be\u0964 \u0986\u099c \u09ac\u09c7\u099a\u09be \u09ad\u09be\u09b2\u09cb\u0964":"By this sum, keeping them brings nothing more."
s=u.j.a(a.h(0,"rows"))
r=t-1
if(!(r>=0&&r<s.length))return A.j(s,r)
q=A.e(J.H(A.V(s).i("aK<1,r<d,@>>").y[1].a(s[r]),"sum_p"))
s=u.t
if(q>0){r=A.a2(t)
p=A.b([q],s)
o=A.b([1e4],s)
o="\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, "+r+" \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.O(A.D(A.m(p),A.m(o))*1e4,m,!0)+" \u09ac\u09c7\u09b6\u09bf \u09a5\u09be\u0995\u09c7\u0964"
p=A.a2(t)
r=A.b([q],s)
s=A.b([1e4],s)
s="By this sum, "+p+" more leave about "+A.O(A.D(A.m(r),A.m(s))*1e4,m,!0)+" more."
if($.a)s=o}else{r=A.a2(t)
p=-q
o=A.b([p],s)
n=A.b([1e4],s)
n="\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7\u09c7 "+r+" \u09aa\u09b0 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7, \u09a4\u09be\u09a4\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.O(A.D(A.m(o),A.m(n))*1e4,m,!0)+" \u0995\u09ae \u09a5\u09be\u0995\u09c7\u0964"
o=A.a2(t)
p=A.b([p],s)
s=A.b([1e4],s)
s="They may be sold in "+o+", and that leaves about "+A.O(A.D(A.m(p),A.m(s))*1e4,m,!0)+" less."
if($.a)s=n}return s},
ps(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=u.P,h=A.M(j,i)
for(t=A.bQ(a.h(0,"days")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
h.l(0,A.f(r.h(0,"on")),r)}q=A.f(a.h(0,"placed_on"))
p=A.M(j,u.S)
o=A.e(i.a(a.h(0,"figures")).h(0,"left"))
for(j=b+"T00:00:00Z",n=0;n<=60;++n){m=B.e.v(A.A(j).H(864e8*-n).G(),0,10)
if(m===q)i=0
else i=m<q?-1:1
if(i<0)break
p.l(0,m,o)
l=h.h(0,m)
if(l==null)continue
i=new A.fw(l)
t=i.$1("dead")
s=i.$1("culled")
if(typeof t!=="number")return t.ad()
if(typeof s!=="number")return A.aw(s)
r=i.$1("sold")
if(typeof r!=="number")return A.aw(r)
k=i.$1("moved")
if(typeof k!=="number")return A.aw(k)
i=i.$1("came")
if(typeof i!=="number")return A.aw(i)
o+=t+s+r+k-i}return p},
t7(a,b){var t=A.bQ(a.h(0,"past")),s=t.$ti
return A.af(new A.C(t,s.i("t(h.E)").a(new A.fr(b)),s.i("C<h.E>")),u.P)},
ed(a){var t
switch(a){case"sudden":t=$.a?"\u09b9\u09a0\u09be\u09ce \u09ae\u09b0\u09c7\u099b\u09c7":"Died suddenly"
break
case"heat":t=$.a?"\u0997\u09b0\u09ae\u09c7 \u09b9\u09be\u0981\u09aa\u09be\u099a\u09cd\u099b\u09bf\u09b2":"Panting in the heat"
break
case"crushed":t=$.a?"\u099a\u09be\u09aa\u09be \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Crushed in a heap"
break
case"weak":t=$.a?"\u09a6\u09c1\u09b0\u09cd\u09ac\u09b2, \u099b\u09cb\u099f":"Weak and small"
break
case"legs":t=$.a?"\u09aa\u09be\u09af\u09bc\u09c7 \u09b8\u09ae\u09b8\u09cd\u09af\u09be":"Trouble with the legs"
break
case"belly":t=$.a?"\u09aa\u09c7\u099f \u09ab\u09cb\u09b2\u09be":"Swollen belly"
break
case"droppings":t=$.a?"\u09aa\u09be\u09a4\u09b2\u09be \u09ac\u09be \u09b0\u0995\u09cd\u09a4 \u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be":"Loose or bloody droppings"
break
case"breathing":t=$.a?"\u09b6\u09cd\u09ac\u09be\u09b8\u0995\u09b7\u09cd\u099f, \u0995\u09be\u09b6\u09bf":"Trouble breathing, cough"
break
case"injury":t=$.a?"\u0986\u0998\u09be\u09a4 \u09ac\u09be \u09a0\u09cb\u0995\u09b0":"Injury or pecking"
break
case"predator":t=$.a?"\u09b6\u09bf\u09af\u09bc\u09be\u09b2, \u09ac\u09c7\u099c\u09bf \u09ac\u09be \u0987\u0981\u09a6\u09c1\u09b0":"Fox, mongoose or rat"
break
default:t=$.a?"\u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987":"Not known"
break}return t},
pt(a){var t
switch(a){case"sudden":t="ui/lightning"
break
case"heat":t="ui/sun"
break
case"crushed":t="farm/heap"
break
case"weak":t="farm/chick"
break
case"legs":t="farm/bird-leg"
break
case"belly":t="farm/belly"
break
case"droppings":t="ui/drop"
break
case"breathing":t="ui/wind"
break
case"injury":t="ui/first-aid-kit"
break
case"predator":t="farm/fox"
break
default:t="ui/question"
break}return t},
ta(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=A.T(A.f(a8.h(0,"today")),-a9+1),a3=u.N,a4=u.S,a5=A.M(a3,a4),a6=u.X,a7=A.b([],a6)
for(t=A.bQ(a8.h(0,"batches")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.z,q=u.P,p=u.f,o=u.g,s=s.i("h.E"),n=0;t.j();){m=t.d
if(m==null)m=s.a(m)
if(b0!=null&&!J.n(m.h(0,"id"),b0))continue
l=A.M(a3,a4)
k=A.b([],a6)
j=o.a(m.h(0,"days"))
j=J.J(j==null?B.h:j,q)
i=j.$ti
j=new A.l(j,j.gk(0),i.i("l<h.E>"))
i=i.i("h.E")
h=0
while(j.j()){g=j.d
if(g==null)g=i.a(g)
f=A.o(g.h(0,"dead"))
if(f==null)f=0
if(f!==0){e=A.f(g.h(0,"on"))
if(e===a2)e=0
else e=e<a2?-1:1
e=e<0}else e=!0
if(e)continue
e=A.M(a3,a4)
d=(p.b(g.h(0,"signs"))?p.a(g.h(0,"signs")):B.i).gR()
d=d.gq(d)
while(d.j()){c=d.gm()
e.l(0,A.f(c.a),A.e(c.b))}b=f-new A.ah(e,e.$ti.i("ah<2>")).D(0,0,new A.fs(),a4)
if(b>0){d=e.h(0,"unknown")
e.l(0,"unknown",(d==null?0:d)+b)}e.U(0,new A.ft(l))
B.a.n(k,A.q(["on",g.h(0,"on"),"dead",f,"signs",e],a3,r))
h+=f}if(h===0)continue
l.U(0,new A.fu(a5))
n+=h
B.a.n(a7,A.q(["batch_id",m.h(0,"id"),"dead",h,"signs",l,"days",k],a3,r))}a4=a5.$ti.i("a6<1,2>")
a=A.Y(new A.a6(a5,a4),a4.i("p.E"))
B.a.K(a,new A.fv())
a4=A.b([],u.d)
for(a6=a.length,t=u.R,s=n>0,q=u.t,a0=0;a0<a.length;a.length===a6||(0,A.G)(a),++a0){a1=a[a0]
p=a1.b
if(s){o=A.b([p,1000],q)
m=A.b([n],q)
m=A.D(A.m(o),A.m(m))
o=m}else o=null
a4.push(A.q(["sign",a1.a,"n",p,"x10",o],a3,t))}return A.q(["dead",n,"signs",a4,"sheds",a7],a3,r)},
t8(a){var t
switch(a){case"huddled":t=B.eq
break
case"far":t=B.cL
break
case"side":t=B.cW
break
default:t=B.ca
break}return t},
pr(a){var t
switch(a){case"huddled":t=$.a?"\u0997\u09be\u09a6\u09be\u0997\u09be\u09a6\u09bf \u0995\u09b0\u09c7 \u0986\u099b\u09c7":"Huddled together"
break
case"far":t=$.a?"\u09a4\u09be\u09aa \u09a5\u09c7\u0995\u09c7 \u09a6\u09c2\u09b0\u09c7 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Far from the heat"
break
case"side":t=$.a?"\u098f\u0995 \u09aa\u09be\u09b6\u09c7 \u099c\u09a1\u09bc\u09cb":"All on one side"
break
default:t=$.a?"\u09b8\u09ae\u09be\u09a8 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Spread evenly"
break}return t},
t9(a){var t
switch(a){case"huddled":t=$.a?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be \u09b2\u09be\u0997\u099b\u09c7\u0964 \u09a4\u09be\u09aa \u09ac\u09be\u09a1\u09bc\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a8\u09be\u09ae\u09be\u09a8\u0964":"They are cold. More heat, or the brooder lower."
break
case"far":t=$.a?"\u09ac\u09c7\u09b6\u09bf \u0997\u09b0\u09ae\u0964 \u09a4\u09be\u09aa \u0995\u09ae\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a4\u09c1\u09b2\u09c1\u09a8\u0964":"Too warm. Less heat, or the brooder higher."
break
case"side":t=$.a?"\u098f\u0995 \u09a6\u09bf\u0995 \u09a5\u09c7\u0995\u09c7 \u09ac\u09be\u09a4\u09be\u09b8 \u0986\u09b8\u099b\u09c7, \u09ac\u09be \u0986\u09b2\u09cb \u09b8\u09ae\u09be\u09a8 \u09a8\u09af\u09bc\u0964 \u09aa\u09b0\u09cd\u09a6\u09be \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"A draught, or uneven light. See to the curtains."
break
default:t=$.a?"\u09a4\u09be\u09aa \u09a0\u09bf\u0995 \u0986\u099b\u09c7\u0964":"The warmth is right."
break}return t},
uW(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=u.P,c=d.a(a3.h(0,"figures")),b=A.e(c.h(0,"placed")),a=A.bQ(a2.h(0,"past")),a0=a.$ti,a1=a0.i("C<h.E>")
a1=A.oV(new A.C(a,a0.i("t(h.E)").a(new A.k8(a3)),a1),5,a1.i("p.E"))
t=A.Y(a1,A.E(a1).i("p.E"))
s=new A.kc()
a=u.X
r=A.b([],a)
for(a0=u.N,a1=u.z,q=u.S,p=u.t,o=0;o<6;++o){n=B.cg[o]
m=n.a
l=n.b
k=s.$2(c,m)
if(k==null)continue
n=A.b([],p)
for(j=t.length,i=0;i<t.length;t.length===j||(0,A.G)(t),++i){h=s.$2(d.a(t[i].h(0,"figures")),m)
if(h!=null)n.push(h)}if(n.length===0)g=null
else{j=A.b([B.a.D(n,0,new A.k9(),q)],p)
n=A.b([n.length],p)
g=A.D(A.m(j),A.m(n))}B.a.n(r,A.q(["key",m,"value",k,"before",g,"better",g==null||l==null||g===k?null:k<g===l],a0,a1))}d=u.f
d=(d.b(c.h(0,"costs_p"))?d.a(c.h(0,"costs_p")):B.i).gR().al(0,new A.ka())
f=A.Y(d,d.$ti.i("p.E"))
B.a.K(f,new A.kb())
d=t.length
a=A.b([],a)
for(q=f.length,o=0;o<f.length;f.length===q||(0,A.G)(f),++o){e=f[o]
n=A.e(e.b)
j=A.e(c.h(0,"cost_p"))
if(j>0){h=A.b([n,1000],p)
j=A.b([j],p)
j=A.D(A.m(h),A.m(j))}else j=null
a.push(A.q(["kind",e.a,"p",n,"x10",j],a0,a1))}return A.q(["lines",r,"earlier",d,"costs",a,"next",A.uV(a3,r,b)],a0,a1)},
qC(a){var t
switch(a){case"profit_each_p":t=$.a?"\u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7 \u09b2\u09be\u09ad":"Profit of one bird"
break
case"fcr_x100":t=$.a?"\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af":"Feed for 1 kg"
break
case"death_x10":t=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b9\u09be\u09b0":"Deaths"
break
case"epef":t=$.a?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0 (EPEF)":"Score of the batch (EPEF)"
break
case"cost_per_kg_p":t=$.a?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a":"Cost of 1 kg"
break
case"gain_x10":t=$.a?"\u09a6\u09bf\u09a8\u09c7 \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7":"Gain in a day"
break
default:t=$.a?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u099b\u09bf\u09b2":"Days"
break}return t},
kd(a,b){var t,s,r=null
A:{if("profit_each_p"===a||"cost_per_kg_p"===a){t=A.O(b,r,!1)
break A}if("fcr_x100"===a){t=A.a_(b,2,r)
s=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
s=t+" "+s
t=s
break A}if("death_x10"===a){t=A.a_(b,1,r)+"%"
break A}if("age_days"===a){t=A.a2(b)
break A}if("gain_x10"===a){t=A.a_(b,1,r)
s=$.a?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
s=t+" "+s
t=s
break A}t=A.w(A.y(b),r)
break A}return t},
uV(a,b,c){var t,s,r="fcr_x100",q=u.P.a(a.h(0,"figures")),p=A.b([],u.s),o=new A.k6(b),n=u.f
n=(n.b(q.h(0,"signs"))?n.a(q.h(0,"signs")):B.i).gR().al(0,new A.k4())
t=A.Y(n,n.$ti.i("p.E"))
B.a.K(t,new A.k5())
if(o.$1("death_x10")){if(t.length===0)n=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf, \u0986\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987\u0964 \u09aa\u09b0\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a\u09c7 \u0995\u09c0 \u09a6\u09c7\u0996\u09c7 \u09ae\u09b0\u099b\u09c7 \u09a4\u09be \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"More died than before, and no signs were written. Write them in the next batch."
else{n="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf\u0964 \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.ed(A.i(B.a.gF(t).a))+" ("+A.w(A.y(A.e(B.a.gF(t).b)),null)+"\u099f\u09bf)\u0964"
s="More died than before. Seen most: "+A.ed(A.i(B.a.gF(t).a)).toLowerCase()+" ("+A.i(B.a.gF(t).b)+")."
n=$.a?n:s}B.a.n(p,n)}if(o.$1(r))B.a.n(p,$.a?"\u09e7 \u0995\u09c7\u099c\u09bf \u0993\u099c\u09a8\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0997\u09c7\u099b\u09c7\u0964 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09be\u09a4\u09cd\u09b0\u09c7\u09b0 \u0989\u099a\u09cd\u099a\u09a4\u09be, \u0985\u09aa\u099a\u09af\u09bc \u0986\u09b0 \u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram took more feed. Look at the height of the feeders, at waste, and weigh more often.")
if(o.$1("cost_per_kg_p")&&!o.$1(r))B.a.n(p,$.a?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7, \u0995\u09bf\u09a8\u09cd\u09a4\u09c1 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09b0\u09bf\u09ae\u09be\u09a3 \u09ac\u09be\u09a1\u09bc\u09c7\u09a8\u09bf\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be, \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0986\u09b0 \u0985\u09a8\u09cd\u09af \u0996\u09b0\u099a \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram cost more, though not for more feed. Compare the price of chicks, of feed and the other costs.")
o=A.o(q.h(0,"missing_days"))
if((o==null?0:o)>0)B.a.n(p,$.a?"\u0995\u09bf\u099b\u09c1 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09a8\u09bf, \u09a4\u09be\u0987 \u09ab\u09b2 \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995\u0964":"Some days were not written, so the figures are estimates.")
return p},
tK(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=u.N,h=A.M(i,u.D)
for(t=A.bQ(a.h(0,"past")),s=t.$ti,r=s.i("t(h.E)").a(new A.fP(c)),t=t.gq(t),s=new A.aI(t,r,s.i("aI<h.E>")),r=u.P,q=u.X;s.j();){p=t.gm()
switch(b){case"hatchery":o=A.B(p.h(0,"hatchery_id"))
break
case"shed":o=A.B(p.h(0,"unit_id"))
break
case"season":o=A.v3(A.f(p.h(0,"placed_on")))
break
default:o=A.tJ(a,p)
break}if(o!=null){n=h.h(0,o)
if(n==null){n=A.b([],q)
h.l(0,o,n)
o=n}else o=n
J.fd(o,r.a(p.h(0,"figures")))}}m=new A.fX(b,a)
l=new A.fV()
t=A.b([],q)
for(s=new A.a6(h,h.$ti.i("a6<1,2>")).gq(0),r=u.z;s.j();){k=s.d
q=k.a
p=m.$1(q)
if(p==null)p=$.a?"\u09a8\u09be\u09ae \u09a8\u09c7\u0987":"No name"
o=k.b
n=J.Q(o)
t.push(A.q(["key",q,"name",p,"batches",n.gk(o),"enough",n.gk(o)>=3,"fcr_x100",l.$2(o,new A.fQ()),"death_x10",l.$2(o,new A.fR()),"profit_each_p",l.$2(o,new A.fS())],i,r))}s=u.dq
j=A.Y(new A.C(t,u.h1.a(new A.fT()),s),s.i("p.E"))
B.a.K(t,new A.fU(new A.fZ()))
return A.q(["rows",t,"enough",j.length>=2,"least",3],i,r)},
tJ(a,b){var t,s,r,q,p,o,n,m=u.P,l=m.a(b.h(0,"figures")).h(0,"feeds"),k=A.M(u.N,u.S)
if(!u.f.b(l))return null
for(t=l.gR(),t=t.gq(t),s=u.g;t.j();){r=t.gm()
q=s.a(a.h(0,"items"))
q=J.J(q==null?B.h:q,m)
p=q.$ti
o=A.af(new A.C(q,p.i("t(h.E)").a(new A.fN(r)),p.i("C<h.E>")),m)
if(o==null)continue
q=o.h(0,"maker")
n=A.f(q==null?o.h(0,"name"):q)
q=k.h(0,n)
if(q==null)q=0
k.l(0,n,q+A.e(r.b))}return k.a===0?null:new A.a6(k,k.$ti.i("a6<1,2>")).az(0,new A.fO()).a},
t6(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.bQ(a.h(0,"past")),k=l.$ti,j=k.i("C<h.E>")
j=A.oV(new A.C(l,k.i("t(h.E)").a(new A.fm(d)),j),5,j.i("p.E"))
k=A.E(j)
k=A.oH(j,k.i("r<d,@>(p.E)").a(new A.fn()),k.i("p.E"),u.P)
t=A.Y(k,A.E(k).i("p.E"))
s=new A.fp()
if(c==null){l=A.V(t)
r=s.$1(new A.b0(t,l.i("c(1)").a(new A.fo()),l.i("b0<1,c>")))}else r=c
l=u.t
k=A.b([],l)
for(j=t.length,q=0;q<t.length;t.length===j||(0,A.G)(t),++q){p=t[q]
if(A.a1(p.h(0,"cost_p"))&&A.e(p.h(0,"placed"))>0){o=A.b([A.e(p.h(0,"cost_p"))],l)
n=A.b([A.e(p.h(0,"placed"))],l)
k.push(A.D(A.m(o),A.m(n)))}}m=s.$1(k)
l=t.length
k=r==null
j=k?null:A.T(e,-r)
k=!k&&B.e.u(A.T(e,-r),A.f(a.h(0,"today")))<0
return A.q(["days",r,"batches",l,"place_on",j,"late",k,"each_p",m,"cost_p",m==null?null:m*b],u.N,u.z)},
pq(a){var t,s,r,q,p,o,n,m,l=B.c.p(B.c.p(A.A(a+"T00:00:00Z").L(A.A("0622-07-19T00:00:00Z")).a,864e8)*1e4,3543671),k=u.X,j=A.b([],k)
for(t=l+3,s=u.N,r=u.z,q=l;q<=t;++q)for(p=0;p<3;++p){o=B.ez[p]
j.push(A.q(["what",o.a,"on",A.pH(o.c,o.b,q)],s,r))}n=A.T(a,540)
k=A.b([],k)
for(t=j.length,p=0;p<j.length;j.length===t||(0,A.G)(j),++p){m=j[p]
o=A.f(m.h(0,"on"))
if(o===a)o=0
else o=o<a?-1:1
if(o>0){o=A.f(m.h(0,"on"))
if(o===n)o=0
else o=o<n?-1:1
o=o<=0}else o=!1
if(o){o=A.aM(s,r)
o.B(0,m)
o.l(0,"name",A.t5(A.f(m.h(0,"what"))))
k.push(o)}}return k},
t5(a){var t
switch(a){case"ramadan":t=$.a?"\u09b0\u09ae\u099c\u09be\u09a8 \u09b6\u09c1\u09b0\u09c1":"Ramadan begins"
break
case"fitr":t=$.a?"\u0988\u09a6\u09c1\u09b2 \u09ab\u09bf\u09a4\u09b0":"Eid al-Fitr"
break
default:t=$.a?"\u0988\u09a6\u09c1\u09b2 \u0986\u099c\u09b9\u09be":"Eid al-Adha"
break}return t},
jo:function jo(a){this.a=a},
js:function js(){},
jt:function jt(a){this.a=a},
jp:function jp(a,b){this.a=a
this.b=b},
jq:function jq(a){this.a=a},
jr:function jr(){},
fw:function fw(a){this.a=a},
fr:function fr(a){this.a=a},
fs:function fs(){},
ft:function ft(a){this.a=a},
fu:function fu(a){this.a=a},
fv:function fv(){},
k8:function k8(a){this.a=a},
kc:function kc(){},
k9:function k9(){},
ka:function ka(){},
kb:function kb(){},
k6:function k6(a){this.a=a},
k7:function k7(a){this.a=a},
k4:function k4(){},
k5:function k5(){},
fP:function fP(a){this.a=a},
fX:function fX(a,b){this.a=a
this.b=b},
fY:function fY(a){this.a=a},
fV:function fV(){},
fW:function fW(){},
fQ:function fQ(){},
fR:function fR(){},
fS:function fS(){},
fT:function fT(){},
fZ:function fZ(){},
fU:function fU(a){this.a=a},
fN:function fN(a){this.a=a},
fO:function fO(){},
fm:function fm(a){this.a=a},
fn:function fn(){},
fp:function fp(){},
fq:function fq(){},
fo:function fo(){},
m(a){return B.a.D(a,$.cJ(),new A.fx(),u.dG)},
D(a,b){var t=a.gbe(0),s=b.gbe(0),r=a.a?a.a6(0):a,q=b.a?b.a6(0):b,p=$.pm()
return t*s*r.ae(0,p).ad(0,q).X(0,q.ae(0,p)).aA(0)},
aV(a){return J.oe(a,0,new A.fy(),u.S)},
th(a,b,c,d,e){return A.e(d)-A.e(b)-A.e(a)-A.e(e)-A.e(c)},
tq(a,b){return A.e(b)*A.e(a)},
tn(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.b([a,100],t)
t=A.b([b],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
pE(a,b,c,d){var t,s
A.e(c)
A.e(d)
A.e(a)
A.e(b)
if(c>0&&a>0&&b>0){t=u.t
s=A.b([10,d,d],t)
t=A.b([c,a,b],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
tj(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.b([a,1000],t)
t=A.b([b],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
tt(a,b){var t=B.c.u(A.e(b),A.e(a))+1
if(!(t>=0&&t<3))return A.j(B.q,t)
return B.q[t]},
pF(a,b,c,d,e,f,g,h,i){var t,s
A.e(b)
A.e(a)
A.e(f)
A.e(d)
A.e(e)
A.e(g)
A.e(c)
A.e(h)
t=u.t
s=A.D(A.m(A.b([b,1e5-c,a+f,A.e(i)],t)).a7(0,A.m(A.b([b,1e5,a,h],t))).a7(0,A.m(A.b([b,1e5,d,e],t))).a7(0,A.m(A.b([g,1e8],t))),A.eX(1e8))
return new A.dy(s>0?"keep":"sell",s)},
tg(a,b,c,d,e){var t,s,r,q,p,o=A.V(e),n=o.i("c(1)")
o=o.i("b0<1,c>")
t=A.aV(new A.b0(e,n.a(new A.fA()),o))
s=A.aV(new A.b0(e,n.a(new A.fB()),o))
o=A.aV(new A.b0(e,n.a(new A.fC()),o))
n=t>0
if(n){r=u.t
q=A.b([c,100],r)
r=A.b([t],r)
r=A.D(A.m(q),A.m(r))}else r=null
q=A.pE(a,c,d,t)
if(n){n=u.t
p=A.b([b,1000],n)
n=A.b([t],n)
n=A.D(A.m(p),A.m(n))}else n=null
return new A.dZ([o,n,q,r,s,s-b,t])},
tp(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.b([a,1000],t)
t=A.b([b],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
to(a,b,c,d){var t,s
A.e(d)
A.e(b)
A.e(c)
A.e(a)
if(a>0){t=u.t
s=A.b([d,b,c],t)
t=A.b([1000,a],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
og(a,b,c,d){var t,s
A.e(a)
A.e(b)
A.e(c)
A.e(d)
if(a>0){t=u.t
s=A.b([b+c+d],t)
t=A.b([a],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
pL(a,b,c,d){var t,s
A.e(a)
A.e(c)
A.e(d)
A.e(b)
t=a>c?a-c:0
s=u.t
t=A.b([t,b,12],s)
s=A.b([d,365],s)
return A.D(A.m(t),A.m(s))},
tr(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.b([a,1000],t)
t=A.b([b],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
pC(a,b,c,d){A.e(b)
A.e(d)
A.e(a)
A.e(c)
if(d<=c)return 0
return b>d?B.c.X((d-c)*a+b-d-1,b-d):null},
tm(a,b,c,d){var t,s
A.e(b)
A.e(a)
A.e(d)
t=u.t
s=A.b([A.e(c)-a,d],t)
t=A.b([10],t)
return b+A.D(A.m(s),A.m(t))},
ti(a,b,c,d){var t,s
A.f(d)
A.e(a)
A.e(c)
A.e(b)
t=A.T(d,a)
s=A.T(d,c-b)
return new A.dH(A.T(d,c),s,t)},
pJ(a,b,c,d){var t
A.f(a)
A.B(c)
A.f(d)
A.e(b)
t=B.c.p(A.A((c==null?d:c)+"T00:00:00Z").L(A.A(a+"T00:00:00Z")).a,864e8)
return new A.dB(t>b?t-b:0,t)},
oh(a,b,c){var t
A.f(c)
A.e(a)
t=B.c.p(A.A(A.f(b)+"T00:00:00Z").L(A.A(c+"T00:00:00Z")).a,864e8)
return A.T(c,(t<=0?1:B.c.X(t+a-1,a))*a)},
tu(a,b){var t,s
A.f(b)
t=A.e(a)+720
s=A.T(b,B.c.p(t,1440))
return new A.dC(B.c.C(t,1440),s)},
tw(a,b){var t,s
A.e(a)
t=u.t
s=A.b([a,a,A.e(b),45359237],t)
t=A.b([491611920],t)
return A.D(A.m(s),A.m(t))},
pB(a,b,c){var t,s
A.e(b)
A.e(c)
A.e(a)
if(a>0){t=u.t
s=A.b([c-b],t)
t=A.b([a],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
pH(a,b,c){A.e(c)
A.e(b)
A.e(a)
return A.T("1970-01-01",B.c.p(11*c+3,30)+354*c+30*b-B.c.p(b-1,2)+a+1948055-2440588)},
tl(a,b){var t
A.e(b)
A.e(a)
if(a>0)t=B.c.X(b>0?b:0,a)
else t=null
return t},
tf(a,b){var t=u.t,s=A.b([A.e(b),A.e(a)],t)
t=A.b([1000],t)
return A.D(A.m(s),A.m(t))},
pA(a,b,c){var t,s,r,q
A.e(a)
A.e(b)
A.e(c)
t=b-a
s=a>0
if(s){r=u.t
q=A.b([t,1000],r)
r=A.b([a],r)
r=A.D(A.m(q),A.m(r))}else r=null
if(s&&c>0){s=u.t
q=A.b([t,365,100],s)
s=A.b([a,c],s)
s=A.D(A.m(q),A.m(s))}else s=null
return new A.dI(t,r,s)},
tv(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.aV(b)
if(e<=0||B.a.Y(b,new A.fE()))return null
t=a<0?-1:1
s=Math.abs(a)
r=A.eX(s)
q=A.eX(e)
p=u.t
o=A.b([],p)
n=A.b([],p)
for(m=b.length,l=q.c===0,k=q.a,j=0;j<b.length;b.length===m||(0,A.G)(b),++j){i=r.ae(0,A.eX(b[j]))
if(l)A.ab(B.u)
B.a.n(o,i.aT(q).aA(0))
h=i.bw(q)
if(h.a)h=k?h.a7(0,q):h.ad(0,q)
B.a.n(n,h.aA(0))}m=A.b([],p)
for(g=0;g<b.length;++g)m.push(g)
B.a.K(m,new A.fF(n))
f=s-A.aV(o)
for(g=0;g<f;++g){if(!(g<m.length))return A.j(m,g)
s=m[g]
if(!(s<o.length))return A.j(o,s)
B.a.l(o,s,o[s]+1)}s=A.b([],p)
for(p=o.length,j=0;j<o.length;o.length===p||(0,A.G)(o),++j)s.push(o[j]*t)
return s},
te(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.t,d=A.b([],e)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.G)(a),++s){r=a[s].b
if(r<0)d.push(r)}q=-A.aV(d)
p=A.b([0,0,0,0],e)
d=A.b([],u.e)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.G)(a),++s){o=a[s]
if(o.b>0)d.push(o)}B.a.K(d,new A.fz())
for(t=d.length,r=b+"T00:00:00Z",n=null,s=0;s<d.length;d.length===t||(0,A.G)(d),++s){m=d[s]
l=m.b
k=q<l?q:l
j=l-k
q-=k
if(j===0)continue
i=m.a
h=A.A(r)
g=A.A(i+"T00:00:00Z")
f=B.c.p(h.b-g.b+1000*(h.a-g.a),864e8)
if(f<=30)h=0
else if(f<=60)h=1
else h=f<=90?2:3
B.a.l(p,h,p[h]+j)
if(n==null)n=i}e=A.b([],e)
for(d=a.length,s=0;s<a.length;a.length===d||(0,A.G)(a),++s)e.push(a[s].b)
e=A.aV(e)
d=p[0]
t=p[1]
r=p[2]
return new A.dY([e,n,p[3],d,t,r])},
pG(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.b([],u.p),c=u.t,b=A.b([],c),a=A.b([],c)
for(t=0;t<a1.length;++t)a.push(t)
for(s=A.ep(a0,0,u.x),r=J.a4(s.a),q=s.b,s=new A.aF(r,q,A.E(s).i("aF<1>")),p=a2+1;s.j();){o=s.c
o=o>=0?new A.x(q+o,r.gm()):A.ab(A.ae())
n=o.a
m=o.b
for(o=a.length,l=m.b,k=m.a+"T00:00:00Z",j=p,i=null,h=0;h<a.length;a.length===o||(0,A.G)(a),++h){t=a[h]
if(!(t>=0&&t<a1.length))return A.j(a1,t)
g=A.A(a1[t].a+"T00:00:00Z")
f=A.A(k)
e=Math.abs(B.c.p(g.b-f.b+1000*(g.a-f.a),864e8))
if(!(t<a1.length))return A.j(a1,t)
if(a1[t].b===l&&e<j){j=e
i=t}}if(i==null)B.a.n(b,n)
else{B.a.n(d,A.b([n,i],c))
B.a.T(a,i)}}s=A.b([],c)
for(r=a1.length,h=0;h<a1.length;a1.length===r||(0,A.G)(a1),++h)s.push(a1[h].b)
s=A.aV(s)
c=A.b([],c)
for(r=a0.length,h=0;h<a0.length;a0.length===r||(0,A.G)(a0),++h)c.push(a0[h].b)
return new A.dN([s-A.aV(c),b,a,d])},
pI(a,b,c,d){var t=d*a,s=t-(b>0?b:0),r=s>0?s:0
return new A.dG(r,c==null?null:B.c.X(r+c-1,c),t)},
py(a,b){var t,s,r,q,p,o,n,m,l,k,j=A.M(u.N,u.S)
for(t=b.length,s=0;s<b.length;b.length===t||(0,A.G)(b),++s){r=b[s]
q=r.a
p=j.h(0,q)
if(p==null)p=0
j.l(0,q,p+r.b)}t=j.$ti.i("ag<1>")
t=A.Y(new A.ag(j,t),t.i("p.E"))
B.a.au(t)
q=t.length
o=a
n=o
m=null
l=null
s=0
for(;s<t.length;t.length===q||(0,A.G)(t),++s){k=t[s]
p=j.h(0,k)
p.toString
n+=p
if(m==null||n<o){m=k
o=n}if(n<0)l=l==null?k:l}return new A.dQ([n,m,o,l])},
pK(a,b,c,d,e,f,g){var t,s
A.o(g)
A.e(b)
A.f4(e)
A.e(c)
A.e(d)
A.e(a)
A.e(f)
if(c>0&&g==null)t=null
else{t=g==null?0:g
s=u.t
t=A.b([c*t+d*b*100],s)
s=A.b([1e5],s)
s=A.D(A.m(t),A.m(s))
t=e?f:0
t=s+a+t}return t},
pz(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=u.N,k=u.S,j=A.q(["under",A.M(l,k),"over",A.M(l,k)],l,u.C)
for(l=d.length,t=0;t<d.length;d.length===l||(0,A.G)(d),++t){k=d[t].a
s=k[3]==="fcr"?b:a
r=j.h(0,k[2])
r.toString
q=!1
if(s!=null)if(k[2]==="under"?s<k[0]:s>k[0]){q=k[1]
p=r.h(0,k[3])
q=q>(p==null?0:p)}if(q)r.l(0,k[3],k[1])}l=new A.fD(e,j)
k=u.t
r=A.b([e,c],k)
k=A.b([1000],k)
o=A.D(A.m(r),A.m(k))
n=l.$1("under")
m=l.$1("over")
return new A.dL([n,m,o,o+n-m])},
pM(a,b,c,d,e,f){var t,s
if(d==="day"){t=u.t
s=A.b([f,e],t)
t=A.b([2],t)
t=A.D(A.m(s),A.m(t))}else{t=2*b
t=t>a?t-a:0
s=u.t
t=A.b([f,t],s)
s=A.b([2*c],s)
s=A.D(A.m(t),A.m(s))
t=s}return t},
pN(a,b,c,d,e){var t,s=u.t,r=A.b([a,b],s),q=A.b([1000],s),p=A.D(A.m(r),A.m(q))
q=A.b([e,c],s)
s=A.b([1000],s)
t=A.D(A.m(q),A.m(s))
return new A.dJ(p,d-p+t,t)},
ee(a,b){var t
A.f(b)
A.o(a)
if(a==null)t=new A.cz(null,null,!1)
else{t=A.T(b,a)
t=new A.cz(A.T(b,a+1),t,!0)}return t},
ts(a,b,c){A.f(c)
A.f(b)
A.o(a)
return a==null||B.e.u(c,A.T(b,a))<=0},
fG(a,b,c){var t,s,r,q=u.gU,p=A.Y(new A.aW(a,q),q.i("p.E")),o=p.length<7,n=A.aV(p)
q=p.length
if(q<3||n<=0)return new A.cB([null,null,o,"none"])
t=c*q-n
q=u.t
s=A.b([n],q)
r=A.b([p.length],q)
r=A.D(A.m(s),A.m(r))
s=A.b([t,1000],q)
q=A.b([n],q)
q=A.D(A.m(s),A.m(q))
if(Math.abs(t)*100>=n*b)s=t<0?"low":"high"
else s="none"
return new A.cB([r,q,o,s])},
tk(a,b,c,d,e){var t
A.e(a)
A.o(b)
A.o(c)
A.o(e)
A.o(d)
if(!(b!=null&&a>b))t=c!=null&&e!=null&&d!=null&&c*e*1e6<a*d*9290304
else t=!0
return t},
ty(a,b,c,d){var t
A.e(c)
A.o(d)
A.e(b)
A.e(a)
t=!1
if(d!=null)if(c>=a)t=c>=(d<1?1:d)*b
return t},
T(a,b){return B.e.v(A.A(a+"T00:00:00Z").H(A.pT(b,0,0).a).G(),0,10)},
td(a,b){A.f(b)
return B.c.p(A.A(A.f(a)+"T00:00:00Z").L(A.A(b+"T00:00:00Z")).a,864e8)},
pD(a){var t=(A.e(a)+21600)*1000
if(t<-864e13||t>864e13)A.ab(A.ai(t,-864e13,864e13,"millisecondsSinceEpoch",null))
return B.e.v(new A.bg(t,0,!0).G(),0,10)},
tx(a,b){A.e(b)
A.e(a)
return b>a?b:a},
fx:function fx(){},
fy:function fy(){},
fA:function fA(){},
fB:function fB(){},
fC:function fC(){},
fE:function fE(){},
fF:function fF(a){this.a=a},
fz:function fz(){},
fD:function fD(a,b){this.a=a
this.b=b},
h0(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
tM(a,b){var t,s=u.P,r=A.Y(A.h0(a.h(0,"batches")),s)
B.a.B(r,A.h0(a.h(0,"past")))
t=A.V(r)
return A.af(new A.C(r,t.i("t(1)").a(new A.h_(b)),t.i("C<1>")),s)},
h3(a){var t,s,r,q=A.b([],u.t)
for(t=A.h0(a.h(0,"gave")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.n(r.h(0,"kind"),"feed"))q.push(J.n(r.h(0,"way"),"in")?A.e(r.h(0,"qty")):-A.e(r.h(0,"qty")))}return B.a.D(q,0,new A.h4(),u.S)},
h5(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=b.h(0,"ours")
if(u.P.b(h))return h
t=A.tM(a,b)
t=t==null?null:t.h(0,"figures")
u.c9.a(t)
if(t==null||b.h(0,"fee_p")==null)return null
s=A.o(t.h(0,"sold_g"))
if(s==null)s=0
r=A.o(t.h(0,"live_g"))
if(r==null){r=A.e(t.h(0,"left"))
q=A.o(t.h(0,"avg_g"))
r*=q==null?0:q}p=s+r
r=A.e(b.h(0,"fee_p"))
s=A.o(t.h(0,"fcr_x100"))
q=A.o(t.h(0,"death_x10"))
o=A.b([],u.dT)
for(n=A.h0(b.h(0,"steps")),m=n.$ti,n=new A.l(n,n.gk(0),m.i("l<h.E>")),m=m.i("h.E");n.j();){l=n.d
if(l==null)l=m.a(l)
k=A.f(l.h(0,"what"))
j=A.f(l.h(0,"way"))
o.push(new A.cA([A.e(l.h(0,"at")),A.e(l.h(0,"p")),j,k]))}i=A.pz(q,s,r,o,p)
s=A.o(t.h(0,"sold"))
if(s==null)s=0
r=i.a
return A.q(["birds",s+A.e(t.h(0,"left")),"weight_g",p,"feed_g",A.h3(b),"fee_p",r[2],"bonus_p",r[0],"cut_p",r[1],"amount_p",r[3]],u.N,u.z)},
tN(a,b){var t,s,r,q,p,o,n,m,l,k=A.h5(a,b),j=u.c9.a(b.h(0,"settled"))
if(k==null)return B.e0
t=A.b([],u.fH)
s=$.a
r=s?"\u09ae\u09c1\u09b0\u0997\u09bf":"Birds"
q=s?"\u09ae\u09cb\u099f \u0993\u099c\u09a8":"Weight"
p=s?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af":"Feed of the company"
o=s?"\u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Fee"
n=s?"\u09ac\u09cb\u09a8\u09be\u09b8":"Bonus"
m=s?"\u0995\u09be\u099f\u09be":"Cut"
s=s?"\u09aa\u09be\u0993\u09a8\u09be":"To be paid"
s=[new A.al("birds",r,new A.h1()),new A.al("weight_g",q,A.rA()),new A.al("feed_g",p,A.rA()),new A.al("fee_p",o,A.oc()),new A.al("bonus_p",n,A.oc()),new A.al("cut_p",m,A.oc()),new A.al("amount_p",s,A.oc())]
m=s.length
l=0
for(;l<m;++l){r={}
q=s[l]
r.a=r.b=r.c=null
r.c=q.a
r.b=q.b
r.a=q.c
t.push(new A.h2(r,k,j).$0())}return t},
pP(a){var t,s
switch(a){case"flocks":t=$.a
s=t?"\u09ac\u09cd\u09af\u09be\u099a \u0993 \u09ae\u09c3\u09a4\u09cd\u09af\u09c1":"Batches and deaths"
s=new A.bu(t?"\u09ac\u09af\u09bc\u09b8, \u0995\u09a4\u099f\u09bf \u0986\u099b\u09c7, \u0995\u09a4 \u09ae\u09b0\u09c7\u099b\u09c7":"Age, how many there are, how many died",s)
t=s
break
case"growth":t=$.a
s=t?"\u0993\u099c\u09a8 \u0993 FCR":"Weight and FCR"
s=new A.bu(t?"\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u0993 \u0996\u09be\u09a6\u09cd\u09af\u09c7 \u09ae\u09be\u0982\u09b8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"The last weight, and feed for meat",s)
t=s
break
case"feed":t=$.a
s=t?"\u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09ae\u099c\u09c1\u09a6":"Feed in store"
s=new A.bu(t?"\u0995\u09a4 \u0986\u099b\u09c7, \u0995\u09a4 \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7":"How much there is and for how many days",s)
t=s
break
case"sale":t=$.a
s=t?"\u0995\u09ac\u09c7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Day of sale"
s=new A.bu(t?"\u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8, \u09af\u09be \u0986\u09aa\u09a8\u09bf \u09a0\u09bf\u0995 \u0995\u09b0\u09c7\u099b\u09c7\u09a8":"The day on which you want to sell",s)
t=s
break
default:t=$.a
s=t?"\u09a4\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7 \u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be":"Debts with them"
s=new A.bu(t?"\u09b6\u09c1\u09a7\u09c1 \u09a4\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7 \u0986\u09aa\u09a8\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"Only the account between the two of you",s)
t=s
break}return t},
pO(a){var t=u.g.a(a.h(0,"clients"))
if(t==null)t=B.h
return J.J(t,u.P)},
tB(a,b){var t=A.pO(a),s=t.$ti
return A.af(new A.C(t,s.i("t(h.E)").a(new A.fK(b)),s.i("C<h.E>")),u.P)},
tz(a){var t=u.g.a(a.h(0,"batches"))
if(t==null)t=B.h
return J.J(t,u.P)},
tA(a){var t,s,r,q="days",p=a.h(0,"feed")
A:{t=u.f.b(p)
if(t){s=A.a1(p.h(0,q))
r=p}else{r=null
s=!1}if(s){t="\u0996\u09be\u09a6\u09cd\u09af "+A.a2(A.e(r.h(0,q)))+" \u099a\u09b2\u09ac\u09c7"
s="feed for "+A.a2(A.e(r.h(0,q)))
t=$.a?t:s
break A}if(t){t="\u0996\u09be\u09a6\u09cd\u09af "+A.a3(A.e(p.h(0,"g")))
s="feed "+A.a3(A.e(p.h(0,"g")))
t=$.a?t:s
break A}t=null
break A}return t},
oj(a){var t=A.Y(A.pO(a),u.P)
B.a.K(t,new A.fM(a))
return t},
tD(a){var t,s,r,q,p=A.b([],u.X)
for(t=A.oj(a),s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r){q=t[r]
if(A.oi(a,q)<=13)p.push(q)}return p},
oi(a,b){var t,s,r,q,p=u.Y.a(b.h(0,"feed")),o=A.o(p==null?null:p.h(0,"days"))
if(o!=null&&o<=3)return o
p=A.b([],u.t)
for(t=A.tz(b),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(typeof r.h(0,"sell_on")=="string"){q=A.f(a.h(0,"today"))
r=A.A(A.f(r.h(0,"sell_on"))+"T00:00:00Z")
q=A.A(q+"T00:00:00Z")
p.push(B.c.p(r.b-q.b+1000*(r.a-q.a),864e8))}}B.a.au(p)
if(p.length===0)p=1e5
else p=10+(B.a.gF(p)<0?0:B.a.gF(p))
return p},
tC(a,b){var t,s,r,q="avg_g",p=null,o="dead",n=J.n(a.h(0,"kind"),"visit"),m=A.b([A.B(a.h(0,"flock"))],u.m)
if(n)m.push(A.B(a.h(0,"who")))
if(A.a1(a.h(0,q))){t="\u0993\u099c\u09a8 "+A.a3(A.e(a.h(0,q)))
s="weight "+A.a3(A.e(a.h(0,q)))
m.push($.a?t:s)}if(A.a1(a.h(0,o))){t="\u09ae\u09c3\u09a4 "+A.w(A.y(A.e(a.h(0,o))),p)
s=A.i(a.h(0,o))+" dead"
m.push($.a?t:s)}if(A.a1(a.h(0,"g")))m.push(A.a3(A.e(a.h(0,"g"))))
m.push(A.B(a.h(0,"vehicle")))
t=u.E
r=new A.C(new A.aW(m,t),t.i("t(p.E)").a(new A.fL()),t.i("C<p.E>")).J(0,", ")
m=n?"ui/note-pencil":"ui/truck"
if(n){t=A.B(a.h(0,"advice"))
if(t==null)t=$.a?"\u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8":"A visit"}else{t=A.w(A.y(A.e(a.h(0,"birds"))),p)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be \u09b9\u09ac\u09c7"
s=A.w(A.y(A.e(a.h(0,"birds"))),p)+" birds are to be lifted"
t=$.a?t:s}s=r.length===0?p:r
return new A.bx([m,t,s,A.at(A.f(n?a.h(0,"on"):a.h(0,"until")),b)])},
h_:function h_(a){this.a=a},
h4:function h4(){},
h1:function h1(){},
h2:function h2(a,b,c){this.a=a
this.b=b
this.c=c},
fK:function fK(a){this.a=a},
fM:function fM(a){this.a=a},
fL:function fL(){},
pU(a){var t
switch(a){case"cracked":t=$.a?"\u09ab\u09be\u099f\u09be":"Cracked"
break
case"small":t=$.a?"\u099b\u09cb\u099f":"Small"
break
case"dirty":t=$.a?"\u09a8\u09cb\u0982\u09b0\u09be":"Dirty"
break
default:t=$.a?"\u09ad\u09be\u09b2\u09cb":"Good"
break}return t},
om(a){return J.J(u.j.a(a.h(0,"days")),u.P)},
on(a,b){var t=A.o(a.h(0,b))
return t==null?0:t},
tY(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="eggs",g=A.ps(a,b),f=A.o(u.P.a(a.h(0,"figures")).h(0,"lay_hens"))
if(f==null)f=0
t=A.b([],u.X)
for(s=A.om(a),r=s.$ti,s=new A.l(s,s.gk(0),r.i("l<h.E>")),r=r.i("h.E"),q=u.N,p=u.z,o=f>0,n=u.t;s.j();){m=s.d
if(m==null)m=r.a(m)
l=A.o(m.h(0,h))
if((l==null?0:l)>0){l=m.h(0,"on")
k=m.h(0,h)
j=A.o(m.h(0,h))
if(j==null)j=0
i=g.h(0,m.h(0,"on"))
if(i==null)i=0
if(i>0){j=A.b([j,1000],n)
i=A.b([i],n)
i=A.D(A.m(j),A.m(i))
j=i}else j=null
m=A.o(m.h(0,h))
if(m==null)m=0
if(o){m=A.b([m,1000],n)
i=A.b([f],n)
i=A.D(A.m(m),A.m(i))
m=i}else m=null
t.push(A.q(["on",l,"eggs",k,"alive_x10",j,"start_x10",m],q,p))}}return t},
tZ(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.S
j=A.M(j,j)
t=b==null?null:b.h(0,"days")
s=u.g
s.a(t)
if(t==null)t=B.h
t=J.J(t,u.f)
r=t.$ti
t=new A.l(t,t.gk(0),r.i("l<h.E>"))
r=r.i("h.E")
while(t.j()){q=t.d
if(q==null)q=r.a(q)
if(q.h(0,"lay_x10")!=null)j.l(0,B.c.p(A.e(q.h(0,"day")),7),A.e(q.h(0,"lay_x10")))}t=A.b([],u.X)
s=s.a(a.h(0,"lay_weeks"))
if(s==null)s=B.h
s=J.J(s,u.P)
r=s.$ti
s=new A.l(s,s.gk(0),r.i("l<h.E>"))
q=u.N
p=u.z
r=r.i("h.E")
o=u.t
while(s.j()){n=s.d
if(n==null)n=r.a(n)
m=n.h(0,"week")
l=A.e(n.h(0,"eggs"))
k=A.e(n.h(0,"hen_days"))
if(k>0){l=A.b([l,1000],o)
k=A.b([k],o)
k=A.D(A.m(l),A.m(k))
l=k}else l=null
t.push(A.q(["week",m,"x10",l,"standard_x10",j.h(0,n.h(0,"week"))],q,p))}return t},
tT(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="feed_p",g=u.P.a(a.h(0,"figures")),f=u.f,e=f.b(a.h(0,"plan"))?f.a(a.h(0,"plan")):B.i,d=A.B(g.h(0,"lay_from"))
if(d==null||g.h(0,"cost_p")==null)return null
t=A.T(b,-29)
s=B.e.u(d,t)>0?d:t
f=A.om(a)
r=f.$ti
q=r.i("C<h.E>")
p=A.Y(new A.C(f,r.i("t(h.E)").a(new A.hh(s)),q),q.i("p.E"))
f=new A.hi(p)
o=f.$1("eggs")
n=B.c.p(A.A(b+"T00:00:00Z").L(A.A(s+"T00:00:00Z")).a,864e8)+1
m=A.o(e.h(0,"lay_months"))
l=A.o(g.h(0,"rear_p"))
if(l==null)l=0
if(m==null)k=null
else{r=A.o(e.h(0,"end_p"))
k=A.pL(l,n,r==null?0:r,m)}r=f.$1(h)
q=f.$1("other_p")
j=f.$1(h)
i=f.$1("other_p")
return A.q(["days",n,"eggs",o,"feed_p",r,"other_p",q,"rear_p",k,"rear_all_p",l,"each_p",A.og(o,j,i,k==null?0:k),"feed_each_p",A.og(o,f.$1(h),0,0)],u.N,u.z)},
tX(a){var t,s,r,q,p,o,n,m,l,k,j=u.P,i=j.a(a.h(0,"figures")).h(0,"egg_store"),h=A.b([],u.X),g=u.f
if(!g.b(i))return h
for(t=u.j,s=u.N,r=u.z,q=0;q<4;++q){p=B.G[q]
o=A.o(i.h(0,p))
if(o==null)o=0
for(n=J.J(t.a(a.h(0,"days")),j),m=n.$ti.i("b1<h.E>"),n=new A.b1(n,m),n=new A.l(n,n.gk(0),m.i("l<a8.E>")),m=m.i("a8.E");n.j();){l=n.d
if(l==null)l=m.a(l)
if(o<=0)break
k=A.o((g.b(l.h(0,"grades"))?g.a(l.h(0,"grades")):B.i).h(0,p))
if(k==null)k=0
if(k<=0)continue
l=l.h(0,"on")
B.a.n(h,A.q(["grade",p,"on",l,"n",k<o?k:o],s,r))
o-=k}if(o>0)B.a.n(h,A.q(["grade",p,"on",null,"n",o],s,r))}B.a.K(h,new A.hq())
return h},
tU(a,b,c){var t,s,r,q,p,o,n
if(c==null||c<1)return null
t=new A.hk(b,a)
s=t.$3$times(0,"eggs",100)
r=t.$3$times(28,"eggs",100)
q=t.$2(0,"feed_p")
if(s==null||q==null)return null
t=u.t
p=A.b([q,100],t)
o=A.b([c],t)
n=A.D(A.m(p),A.m(o))
o=A.b([s,c],t)
t=A.b([100],t)
t=A.D(A.m(o),A.m(t))
o=r==null
if(o&&s>n)p=null
else p=A.pC(28,o?s:r,n,s)
return A.q(["eggs_x100",s,"need_x100",n,"feed_p",q,"income_p",t,"known",!o,"days",p],u.N,u.z)},
tV(a,b){var t,s,r=A.o(a.h(0,"days"))
if(r===0)return $.a?"\u098f\u0996\u09a8\u0987 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09b8\u09ae\u09be\u09a8 \u09ac\u09be \u09a8\u09bf\u099a\u09c7\u0964 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09a5\u09be \u09ad\u09be\u09ac\u09be\u09b0 \u09b8\u09ae\u09af\u09bc\u0964":"The eggs already bring no more than the feed costs. Time to think of selling the hens."
if(r==null){if(a.h(0,"known")===!0)t=$.a?"\u09a1\u09bf\u09ae \u0995\u09ae\u099b\u09c7 \u09a8\u09be, \u0986\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u098f\u0996\u09a8 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09be\u09b0\u09a3 \u09a8\u09c7\u0987\u0964":"The laying is not falling and pays the feed. No reason to sell the hens now."
else t=$.a?"\u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09a5\u09be\u0995\u09ac\u09c7 \u09a4\u09be \u09ac\u09b2\u09a4\u09c7 \u0986\u09b0\u0993 \u099a\u09be\u09b0 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09be\u0997\u09ac\u09c7\u0964":"The eggs pay the feed. For how long can be said after four more weeks."
return t}if(r>365)t=$.a?"\u098f\u0995 \u09ac\u099b\u09b0\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7 \u09a8\u09be\u0964":"It stays above the cost of feed for more than a year."
else{t="\u098f\u09ad\u09be\u09ac\u09c7 \u0995\u09ae\u09b2\u09c7 "+A.N(A.T(b,r))+"-\u098f\u09b0 \u09a6\u09bf\u0995\u09c7 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7\u0964"
s="Falling like this, the eggs stop paying the feed around "+A.N(A.T(b,r))+"."
t=$.a?t:s}return t},
tW(a,b){var t,s,r,q,p,o="placed_on",n=null,m=a.h(0,"plan"),l=A.f(a.h(0,o)),k=B.c.p(A.A(b+"T00:00:00Z").L(A.A(l+"T00:00:00Z")).a,864e8)
l=u.f
if(l.b(m)){t=u.g.a(m.h(0,"light"))
if(t==null)t=B.h}else t=B.h
t=A.Y(J.J(t,l),l)
B.a.K(t,new A.hn())
if(t.length===0)return n
s=A.V(t)
r=s.i("t(1)")
s=s.i("C<1>")
q=A.cU(new A.C(t,r.a(new A.ho(k)),s),l)
p=A.af(new A.C(t,r.a(new A.hp(k)),s),l)
l=q==null?n:q.h(0,"min")
t=p==null
s=t?n:p.h(0,"min")
return A.q(["now_min",l,"next_min",s,"next_on",t?n:A.T(A.f(a.h(0,o)),A.e(p.h(0,"day")))],u.N,u.z)},
oo(a){var t,s,r=B.c.C(a,60)
if(r===0){r=B.c.p(a,60)
t=A.w(A.y(r),null)+" \u0998\u09a3\u09cd\u099f\u09be"
r=""+r+" hours"
if($.a)r=t}else{t=B.c.p(a,60)
s=A.w(A.y(t),null)+" \u0998\u09a3\u09cd\u099f\u09be "+A.w(A.y(r),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
r=""+t+" h "+r+" min"
if($.a)r=s}return r},
q2(a){var t
switch(a){case"hen":t=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf":"Hen"
break
case"duck":t=$.a?"\u09b9\u09be\u0981\u09b8":"Duck"
break
case"quail":t=$.a?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break
default:t=$.a?"\u0985\u09a8\u09cd\u09af \u09aa\u09be\u0996\u09bf":"Other birds"
break}return t},
hh:function hh(a){this.a=a},
hi:function hi(a){this.a=a},
hj:function hj(a){this.a=a},
hq:function hq(){},
hk:function hk(a,b){this.a=a
this.b=b},
hl:function hl(a,b,c){this.a=a
this.b=b
this.c=c},
hm:function hm(a){this.a=a},
hn:function hn(){},
ho:function ho(a){this.a=a},
hp:function hp(a){this.a=a},
xz(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="weight_g",f=A.f(a.h(0,"placed_on")),e=u.P,d=J.J(u.j.a(a.h(0,"days")),e),c=A.b([],u.dA)
for(t=d.$ti,s=new A.l(d,d.gk(0),t.i("l<h.E>")),t=t.i("h.E"),r=f+"T00:00:00Z";s.j();){q=s.d
if(q==null)q=t.a(q)
if(q.h(0,g)!=null){p=A.A(A.f(q.h(0,"on"))+"T00:00:00Z")
o=A.A(r)
c.push(new A.dA(B.c.p(p.b-o.b+1000*(p.a-o.a),864e8),A.e(q.h(0,g))))}}if(c.length===0)return B.e2
n=e.a(a.h(0,"figures"))
m=A.e(n.h(0,"placed"))
l=!1
if(J.n(a.h(0,"counted_from"),f)){e=A.o(n.h(0,"sold"))
if((e==null?0:e)===0){e=A.o(n.h(0,"moved"))
e=(e==null?0:e)===0&&A.e(n.h(0,"age_days"))<=60
l=e}}k=new A.o0(d,f)
e=A.b([],u.f3)
for(j=0;j<c.length;j=h){i=c[j].a
h=j+1
for(;;){t=c.length
if(j===t-1){if(!(j<t))return A.j(c,j)
t=c[j].a+1}else{if(!(h<t))return A.j(c,h)
t=c[h].a}if(!(i<t))break
e.push(new A.o_(c,j,i,l,k,m).$0());++i}}return e},
o0:function o0(a,b){this.a=a
this.b=b},
o1:function o1(a,b){this.a=a
this.b=b},
o2:function o2(a){this.a=a},
o_:function o_(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aO(a,b,c){return new A.av(c,a,b)},
as(a){var t=$.a,s=t?"\u09ae\u09a8\u09c7 \u09b0\u09be\u0996\u09be\u09b0 \u0995\u09a5\u09be":"Note",r=a>1?"long":"text"
return new A.k("note",s,r,!1,"",0,0,null,t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional",B.d,null,B.b,null)},
a7(a,b,c,d){var t=$.a?"\u099f\u09be\u0995\u09be":"taka"
return new A.k(a,b,"number",d,t,2,d?1:0,"ui/coins",c,B.d,null,B.b,null)},
pY(a,b,c){var t="known",s=A.b([],u.M),r=u.Y.a(a.h(0,t))
r=r==null?null:r.h(0,b)
u.g.a(r)
if(J.of(r==null?B.h:r))s.push(new A.k(t,c,t,!1,"",0,0,null,$.a?"\u09ac\u09c7\u099b\u09c7 \u09a8\u09bf\u09b2\u09c7 \u09a8\u09bf\u099a\u09c7\u09b0 \u0998\u09b0\u0997\u09c1\u09b2\u09cb \u09b8\u09c2\u09a4\u09cd\u09b0\u09b8\u09b9 \u09ad\u09b0\u09c7 \u09af\u09be\u09ac\u09c7":"Choose one and the fields below fill in, with their source",B.d,b,B.b,null))
return s},
u3(a,b,c){var t,s,r,q,p,o,n="medicine",m="source",l="most_x10",k=b==="treatment.save",j=k?n:"nutrient",i=u.Y.a(a.h(0,"known"))
j=i==null?null:i.h(0,j)
u.g.a(j)
if(j==null)j=B.h
i=u.P
j=J.J(j,i)
t=j.$ti
s=A.af(new A.C(j,t.i("t(h.E)").a(new A.iv(c)),t.i("C<h.E>")),i)
if(s==null)return A.q(["known",null],u.N,u.z)
r=u.f.a(s.h(0,"values"))
j=u.N
i=u.z
t=A.M(j,i)
t.l(0,"known",c)
if(k){j=A.M(j,i)
j.l(0,n,new A.aW([s.h(0,"name"),s.h(0,"maker")],u.c0).J(0,", "))
for(q=0;q<4;++q){p=B.ea[q]
j.l(0,p,r.h(0,p))}j.l(0,"period_source",B.a.Y(A.b(["meat_days","milk_days","egg_days"],u.s),new A.iw(r))?s.h(0,m):null)
t.B(0,j)}else{j=A.M(j,i)
for(q=0;q<8;++q){o=B.o[q]
j.l(0,"values."+o,r.h(0,o))}j.l(0,l,r.h(0,l))
j.l(0,m,s.h(0,m))
t.B(0,j)}return t},
bj(){var t,s,r=null,q=$.a?"\u0995\u09cb\u09a8 \u09b9\u09be\u09a4\u09c7":"Which purse",p=A.b([],u.Q)
for(t=0;t<4;++t){s=B.dQ[t]
p.push(new A.av(r,s,A.ey(s)))}return new A.k("account",q,"pick",!1,"",0,0,r,r,p,r,B.b,r)},
or(a){var t
switch(a){case"footbath":t=$.a?"\u09ab\u09c1\u099f\u09ac\u09be\u09a5\u09c7 \u09a4\u09be\u099c\u09be \u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u0986\u099b\u09c7":"The footbath is fresh"
break
case"shoes":t=$.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u099c\u09a8\u09cd\u09af \u0986\u09b2\u09be\u09a6\u09be \u099c\u09c1\u09a4\u09be":"Shoes of its own for each shed"
break
case"rats":t=$.a?"\u0987\u0981\u09a6\u09c1\u09b0 \u09ac\u09be \u0987\u0981\u09a6\u09c1\u09b0\u09c7\u09b0 \u0997\u09b0\u09cd\u09a4 \u09a8\u09c7\u0987":"No rats and no holes of rats"
break
case"wild_birds":t=$.a?"\u09ac\u09c1\u09a8\u09cb \u09aa\u09be\u0996\u09bf \u09a2\u09c1\u0995\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7 \u09a8\u09be":"Wild birds cannot get in"
break
case"fence":t=$.a?"\u09ac\u09c7\u09a1\u09bc\u09be, \u099c\u09be\u09b2 \u0993 \u09a6\u09b0\u099c\u09be \u09a0\u09bf\u0995":"Fence, net and door are whole"
break
case"dead_out":t=$.a?"\u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1 \u09b8\u09b0\u09be\u09a8\u09cb":"The dead are taken away"
break
case"water_clean":t=$.a?"\u09aa\u09be\u09a8\u09bf\u09b0 \u099f\u09cd\u09af\u09be\u0982\u0995 \u0993 \u09aa\u09be\u09a4\u09cd\u09b0 \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0":"Water tank and drinkers are clean"
break
default:t=$.a?"\u09ac\u09be\u0987\u09b0\u09c7\u09b0 \u09b2\u09cb\u0995\u09c7\u09b0 \u09a8\u09be\u09ae \u0996\u09be\u09a4\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Visitors are in the book"
break}return t},
iF(a){var t
switch(a){case"eats_less":t=$.a?"\u0995\u09ae \u0996\u09be\u09af\u09bc, \u099c\u09be\u09ac\u09b0 \u0995\u09be\u099f\u09c7 \u09a8\u09be":"Eats less, no cud"
break
case"milk_less":t=$.a?"\u09a6\u09c1\u09a7 \u09b9\u09a0\u09be\u09ce \u0995\u09ae":"Suddenly less milk"
break
case"hot":t=$.a?"\u0997\u09be \u0997\u09b0\u09ae":"Hot to the touch"
break
case"lying":t=$.a?"\u09b6\u09c1\u09af\u09bc\u09c7 \u09a5\u09be\u0995\u09c7, \u0989\u09a0\u09a4\u09c7 \u099a\u09be\u09af\u09bc \u09a8\u09be":"Lies down and does not get up"
break
case"limps":t=$.a?"\u0996\u09c1\u0981\u09a1\u09bc\u09bf\u09af\u09bc\u09c7 \u09b9\u09be\u0981\u099f\u09c7":"Limps"
break
case"dung":t=$.a?"\u09aa\u09be\u09a4\u09b2\u09be \u09ac\u09be \u09b0\u0995\u09cd\u09a4 \u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be":"Loose or bloody dung"
break
case"bloat":t=$.a?"\u09aa\u09c7\u099f \u09ab\u09cb\u09b2\u09be":"Swollen belly"
break
case"cough":t=$.a?"\u0995\u09be\u09b6\u09bf, \u09b6\u09cd\u09ac\u09be\u09b8\u0995\u09b7\u09cd\u099f":"Cough, trouble breathing"
break
case"nose":t=$.a?"\u09a8\u09be\u0995 \u09ac\u09be \u099a\u09cb\u0996 \u09a6\u09bf\u09af\u09bc\u09c7 \u09aa\u09be\u09a8\u09bf":"Nose or eyes run"
break
case"mouth":t=$.a?"\u09ae\u09c1\u0996\u09c7 \u0998\u09be \u09ac\u09be \u09b2\u09be\u09b2\u09be":"Sores in the mouth, drooling"
break
case"skin":t=$.a?"\u099a\u09be\u09ae\u09a1\u09bc\u09be\u09af\u09bc \u0997\u09c1\u099f\u09bf \u09ac\u09be \u0998\u09be":"Lumps or sores on the skin"
break
case"udder":t=$.a?"\u0993\u09b2\u09be\u09a8 \u09ab\u09cb\u09b2\u09be \u09ac\u09be \u09b6\u0995\u09cd\u09a4":"Udder swollen or hard"
break
default:t=A.ed(a)
break}return t},
u6(a){var t
A:{if("eats_less"===a){t="farm/hay"
break A}if("milk_less"===a){t="farm/milk-can"
break A}if("hot"===a){t="ui/thermometer-simple"
break A}if("lying"===a||"limps"===a){t="farm/cow"
break A}if("dung"===a){t="farm/dung"
break A}if("bloat"===a){t="farm/belly"
break A}if("cough"===a){t="ui/wind"
break A}if("nose"===a){t="ui/drop"
break A}if("mouth"===a||"skin"===a){t="ui/first-aid-kit"
break A}if("udder"===a){t="farm/drinker"
break A}t=A.pt(a)
break A}return t},
iE(a){var t
switch(a){case"energy":t=$.a?"\u09b6\u0995\u09cd\u09a4\u09bf (\u0995\u09bf\u09b2\u09cb\u0995\u09cd\u09af\u09be\u09b2\u09b0\u09bf/\u0995\u09c7\u099c\u09bf)":"Energy (kcal/kg)"
break
case"protein":t=$.a?"\u0986\u09ae\u09bf\u09b7":"Protein"
break
case"fibre":t=$.a?"\u0986\u0981\u09b6":"Fibre"
break
case"calcium":t=$.a?"\u0995\u09cd\u09af\u09be\u09b2\u09b8\u09bf\u09af\u09bc\u09be\u09ae":"Calcium"
break
case"phosphorus":t=$.a?"\u09ab\u09b8\u09ab\u09b0\u09be\u09b8":"Phosphorus"
break
case"lysine":t=$.a?"\u09b2\u09be\u0987\u09b8\u09bf\u09a8":"Lysine"
break
case"methionine":t=$.a?"\u09ae\u09bf\u09a5\u09bf\u0993\u09a8\u09bf\u09a8":"Methionine"
break
default:t=$.a?"\u09b6\u09c1\u0995\u09a8\u09be \u0985\u0982\u09b6":"Dry matter"
break}return t},
bk(a,b){var t,s=a+":"+b
A:{if("paper:registration"===s){t=$.a?"\u0996\u09be\u09ae\u09be\u09b0 \u09a8\u09bf\u09ac\u09a8\u09cd\u09a7\u09a8":"Registration of the farm"
break A}if("paper:licence"===s){t=$.a?"\u099f\u09cd\u09b0\u09c7\u09a1 \u09b2\u09be\u0987\u09b8\u09c7\u09a8\u09cd\u09b8":"Trade licence"
break A}if("paper:permit"===s){t=$.a?"\u0985\u09a8\u09c1\u09ae\u09a4\u09bf \u09ac\u09be \u099b\u09be\u09a1\u09bc\u09aa\u09a4\u09cd\u09b0":"Permit"
break A}if("paper:insurance"===s){t=$.a?"\u09ac\u09bf\u09ae\u09be":"Insurance"
break A}if("paper:test"===s){t=$.a?"\u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be\u09b0 \u09b8\u09a8\u09a6":"Certificate of a test"
break A}if("visitor:person"===s){t=$.a?"\u09ae\u09be\u09a8\u09c1\u09b7":"A person"
break A}if("visitor:vehicle"===s){t=$.a?"\u0997\u09be\u09a1\u09bc\u09bf":"A vehicle"
break A}if("visitor:trays"===s){t=$.a?"\u09a1\u09bf\u09ae\u09c7\u09b0 \u099f\u09cd\u09b0\u09c7":"Egg trays"
break A}if("isolate:new"===s){t=$.a?"\u09a8\u09a4\u09c1\u09a8 \u098f\u09b8\u09c7\u099b\u09c7":"New here"
break A}if("isolate:sick"===s){t=$.a?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5":"Sick"
break A}if("isolate:suspect"===s){t=$.a?"\u09b0\u09cb\u0997\u09c7\u09b0 \u09b8\u09a8\u09cd\u09a6\u09c7\u09b9":"A disease is suspected"
break A}if("waste:dung"===s||"sale:dung"===s){t=$.a?"\u0997\u09cb\u09ac\u09b0":"Dung"
break A}if("waste:litter"===s||"sale:litter"===s){t=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"Litter"
break A}if("waste:dead"===s){t=$.a?"\u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1":"Dead birds or animals"
break A}if("sale:bags"===s){t=$.a?"\u0996\u09be\u09b2\u09bf \u09ac\u09b8\u09cd\u09a4\u09be":"Empty bags"
break A}if("sale:grass"===s){t=$.a?"\u0998\u09be\u09b8 \u09ac\u09be \u0996\u09a1\u09bc":"Grass or straw"
break A}if("way:buried"===s){t=$.a?"\u09aa\u09c1\u0981\u09a4\u09c7 \u09ab\u09c7\u09b2\u09be":"Buried"
break A}if("way:burnt"===s){t=$.a?"\u09aa\u09cb\u09a1\u09bc\u09be\u09a8\u09cb":"Burnt"
break A}if("way:compost"===s){t=$.a?"\u09b8\u09be\u09b0 \u09ac\u09be\u09a8\u09be\u09a8\u09cb":"Compost"
break A}if("way:biogas"===s){t=$.a?"\u09ac\u09be\u09af\u09bc\u09cb\u0997\u09cd\u09af\u09be\u09b8":"Biogas"
break A}if("way:field"===s){t=$.a?"\u099c\u09ae\u09bf\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"On the field"
break A}if("way:sold"===s){t=$.a?"\u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Sold"
break A}if("way:given"===s){t=$.a?"\u0995\u09be\u0989\u0995\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Given away"
break A}if("why:wet"===s){t=$.a?"\u09ad\u09bf\u099c\u09c7 \u09a8\u09b7\u09cd\u099f":"Wet and spoiled"
break A}if("why:rats"===s){t=$.a?"\u0987\u0981\u09a6\u09c1\u09b0":"Rats"
break A}if("why:torn"===s){t=$.a?"\u099b\u09c7\u0981\u09a1\u09bc\u09be \u09ac\u09b8\u09cd\u09a4\u09be":"Torn bags"
break A}if("why:expired"===s){t=$.a?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"Out of date"
break A}if("why:wrong"===s){t=$.a?"\u0986\u0997\u09c7\u09b0 \u09b2\u09c7\u0996\u09be\u09af\u09bc \u09ad\u09c1\u09b2":"Written wrong before"
break A}if("why:unknown"===s){t=$.a?"\u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987":"Not known"
break A}if("own:labour"===s){t=$.a?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae":"Work of the family"
break A}if("own:eggs"===s){t=$.a?"\u09a1\u09bf\u09ae \u0996\u09be\u0993\u09af\u09bc\u09be":"Eggs eaten"
break A}if("own:milk"===s){t=$.a?"\u09a6\u09c1\u09a7 \u0996\u09be\u0993\u09af\u09bc\u09be":"Milk drunk"
break A}if("own:birds"===s){t=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u0996\u09be\u0993\u09af\u09bc\u09be":"Birds eaten"
break A}if("care:worms"===s){t=$.a?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995":"Against worms"
break A}if("care:hooves"===s){t=$.a?"\u0996\u09c1\u09b0 \u0995\u09be\u099f\u09be":"Hooves trimmed"
break A}if("machine:machine"===s){t=$.a?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0":"Machine"
break A}if("machine:building"===s){t=$.a?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0998\u09b0":"Shed or building"
break A}if("machine:vehicle"===s){t=$.a?"\u0997\u09be\u09a1\u09bc\u09bf":"Vehicle"
break A}if("item:feed"===s){t=$.a?"\u0996\u09be\u09a6\u09cd\u09af":"Feed"
break A}if("item:medicine"===s){t=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
break A}if("item:vaccine"===s){t=$.a?"\u099f\u09bf\u0995\u09be":"Vaccine"
break A}if("item:semen"===s){t=$.a?"\u09ac\u09c0\u099c":"Semen"
break A}if("party:dealer"===s){t=$.a?"\u09a1\u09bf\u09b2\u09be\u09b0":"Dealer"
break A}if("party:hatchery"===s){t=$.a?"\u09b9\u09cd\u09af\u09be\u099a\u09be\u09b0\u09bf":"Hatchery"
break A}if("party:buyer"===s){t=$.a?"\u0995\u09cd\u09b0\u09c7\u09a4\u09be":"Buyer"
break A}if("party:lender"===s){t=$.a?"\u098b\u09a3\u09a6\u09be\u09a4\u09be":"Lender"
break A}if("party:company"===s){t=$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Company"
break A}if("party:technician"===s){t=$.a?"\u099f\u09c7\u0995\u09a8\u09bf\u09b6\u09bf\u09af\u09bc\u09be\u09a8":"Technician"
break A}if("party:vet"===s){t=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break A}if("party:centre"===s){t=$.a?"\u09a6\u09c1\u09a7 \u09b8\u0982\u0997\u09cd\u09b0\u09b9 \u0995\u09c7\u09a8\u09cd\u09a6\u09cd\u09b0":"Milk centre"
break A}if("ration:milking"===s){t=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u0997\u09be\u09ad\u09c0":"Cows in milk"
break A}if("ration:dry"===s){t=$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09a8\u09cb \u0997\u09be\u09ad\u09c0":"Dry cows"
break A}if("ration:heifer"===s){t=$.a?"\u09ac\u0995\u09a8\u09be":"Heifers"
break A}if("ration:calf"===s){t=$.a?"\u09ac\u09be\u099b\u09c1\u09b0":"Calves"
break A}if("ration:fattening"===s){t=$.a?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Fattening"
break A}if("ration:bull"===s){t=$.a?"\u09b7\u09be\u0981\u09a1\u09bc":"Bulls"
break A}t=$.a?"\u0985\u09a8\u09cd\u09af\u09be\u09a8\u09cd\u09af":"Other"
break A}return t},
aP(a,b){var t,s,r,q=A.b([],u.Q)
for(t=b.length,s=0;s<b.length;b.length===t||(0,A.G)(b),++s){r=b[s]
q.push(new A.av(null,r,A.bk(a,r)))}return q},
q0(a){var t
switch(a==null?null:a.h(0,"kind")){case"feed":t=new A.bv(3,$.a?"\u0995\u09c7\u099c\u09bf":"kg")
break
case"vaccine":t=new A.bv(0,$.a?"\u09a1\u09cb\u099c":"doses")
break
case"semen":t=new A.bv(0,$.a?"\u09b8\u09cd\u099f\u09cd\u09b0":"straws")
break
case"medicine":t=new A.bv(0,$.a?"\u09ae\u09bf\u09b2\u09bf, \u0997\u09cd\u09b0\u09be\u09ae \u09ac\u09be \u09aa\u09bf\u09b8":"ml, g or pieces")
break
default:t=new A.bv(0,$.a?"\u09aa\u09bf\u09b8":"pieces")
break}return t},
oq(a,b){if(J.n(a==null?null:a.h(0,"kind"),"feed"))return A.a3(b)
return A.w(A.y(b),null)+" "+A.q0(a).b},
pV(a){var t,s,r,q,p,o,n,m,l,k=null,j="name",i=$.a?"\u0995\u09cb\u09a8 \u0996\u09be\u09ae\u09be\u09b0":"Which farm",h=A.b([],u.Q)
for(t=A.oj(a),s=t.length,r=u.P,q=u.g,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
n=q.a(o.h(0,"batches"))
n=J.J(n==null?B.h:n,r)
m=n.gE(n)
if(!m)for(m=n.$ti,n=new A.l(n,n.gk(0),m.i("l<h.E>")),m=m.i("h.E");n.j();){l=n.d
if(l==null)l=m.a(l)
h.push(new A.av(k,A.i(o.h(0,"id"))+"#"+A.i(l.h(0,j)),A.i(o.h(0,j))+", "+A.i(l.h(0,j))))}else h.push(new A.av(k,A.i(o.h(0,"id"))+"#",A.i(o.h(0,j))))}return new A.k("client",i,"choose",!0,"",0,0,"farm/shed",k,h,k,B.b,k)},
q_(){var t=null,s=$.a,r=s?"\u0989\u09aa\u0995\u09b0\u09a3":"Ingredient",q=s?"\u0995\u09a4 \u0995\u09c7\u099c\u09bf":"How much"
s=s?"\u0995\u09c7\u099c\u09bf":"kg"
return A.b([new A.k("item_id",r,"item",!0,"",0,0,t,t,B.d,"feed",B.b,t),new A.k("g",q,"number",!0,s,3,1,"farm/weigh",t,B.d,t,B.b,t)],u.M)},
pX(a,b){var t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(t==null)t=B.h
return J.fe(t,B.a.gab(b))},
em(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=u.g.a(u.P.a(a0.h(0,"farm")).h(0,"kinds"))
if(a==null)a=B.h
t=J.J(a,u.N)
a=B.a.gab(B.v)
s=t.Y(t,a)
r=t.gk(0)===0||!t.ak(t,a)
if(s&&r)return a1
q=s?B.hP:B.hQ
p=new A.hA(s)
a=p.$1(a1.d)
o=A.b([],u.M)
for(n=a1.f,m=n.length,l=u.Q,k=0;k<n.length;n.length===m||(0,A.G)(n),++k){j=n[k]
i=j.a
if(!q.A(0,i)){h=p.$1(j.b)
g=A.b([],l)
for(f=j.y,e=f.length,d=0;d<f.length;f.length===e||(0,A.G)(f),++d){c=f[d]
b=c.b
if(!q.A(0,b))g.push(new A.av(c.a,b,p.$1(c.c)))}o.push(new A.k(i,h,j.c,j.d,j.e,j.f,j.r,j.w,j.x,g,j.z,j.Q,j.as))}}return new A.L(a1.a,a1.b,a1.c,a,a1.e,o,a1.r,a1.w)},
os(a,b){return J.b8(u.j.a(u.P.a(a.h(0,"me")).h(0,"can")),$.bR().h(0,b).$1(a).b)},
u7(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="grant_id",f=A.f(a.h(0,"today"))
A:{if("treatment.save"===b){t=u.N
t=A.q(["starts_on",f,"last_dose_on",f],t,t)
break A}if("loan.save"===b||"loan.pay"===b||"partner.move"===b||"debt.pay"===b||"feed.mix"===b||"purse.count"===b||"contract.settle"===b||"wage.pay"===b){t=u.N
t=A.q(["account","cash"],t,t)
break A}if("attend.save"===b){t=A.qK(a,f)
t=t.gP(t)}else t=!1
if(t){t=A.q(["marks",A.qK(a,f)],u.N,u.C)
break A}if("ill.save"===b){t=A.M(u.N,u.z)
s=u.P.a(a.h(0,"me")).h(0,"name")
if(s!=null)t.l(0,"who",s)
break A}if("contract.give"===b){t=u.N
t=A.q(["way","in","kind","feed"],t,t)
break A}t=A.M(u.N,u.z)
break A}s=u.N
r=u.z
t=A.bF(t,s,r)
t.B(0,c)
q=t.T(0,"values")
p=u.f
if(p.b(q))for(o=q.gR(),o=o.gq(o);o.j();){n=o.gm()
m=n.a
l=n.b
t.l(0,"values."+A.i(m),l)}k=t.T(0,"marks")
if(p.b(k)){for(p=k.gR(),p=p.gq(p);p.j();){o=p.gm()
m=o.a
l=o.b
t.l(0,"marks."+A.i(m),A.i(l))}t.l(0,"all",!1)}if(b==="contract.save"){p=A.b([],u.X)
o=u.g.a(t.h(0,"steps"))
if(o==null)o=B.h
o=J.J(o,u.P)
n=o.$ti
o=new A.l(o,o.gk(0),n.i("l<h.E>"))
n=n.i("h.E")
while(o.j()){j=o.d
if(j==null)j=n.a(j)
i=A.aM(s,r)
i.B(0,j)
h=A.i(j.h(0,"what"))
j=j.h(0,"at")
if(j!=null)i.l(0,"at_"+h,j)
i.T(0,"at")
p.push(i)}t.l(0,"steps",p)}if(t.h(0,g)!=null){p=A.i(t.T(0,g))
o=t.T(0,"flock")
t.l(0,"client",p+"#"+A.i(o==null?"":o))}if(b==="statement.save"){p=A.b([],u.X)
o=u.g.a(t.h(0,"lines"))
if(o==null)o=B.h
o=J.J(o,u.P)
n=o.$ti
o=new A.l(o,o.gk(0),n.i("l<h.E>"))
n=n.i("h.E")
while(o.j()){j=o.d
if(j==null)j=n.a(j)
if(!(j.h(0,"side")!=null)){i=A.aM(s,r)
i.B(0,j)
i.l(0,"side",A.e(j.h(0,"p"))<0?"paid":"took")
i.l(0,"p",Math.abs(A.e(j.h(0,"p"))))
j=i}p.push(j)}t.l(0,"lines",p)}return t},
op(a){var t=!0
if(a!=null)if(!(typeof a=="string"&&B.e.aJ(a).length===0))if(!(u.j.b(a)&&J.ff(a)))t=u.f.b(a)&&a.gE(a)
return t},
u4(a,b,c){var t,s,r,q,p,o,n=A.em(a,$.bR().h(0,b).$1(a)).f,m=A.pZ(n,c)
if(typeof m=="string")return m
if(B.hS.A(0,b)){if(B.a.Y(A.b(["meat_days","milk_days","egg_days"],u.s),new A.ix(c))&&A.op(c.h(0,"period_source")))return B.a.b6(n,new A.iy()).b
if(b==="treatment.save"&&B.e.u(A.f(c.h(0,"last_dose_on")),A.f(c.h(0,"starts_on")))<0)return B.a.b6(n,new A.iz()).b}if(b==="attend.save"&&n.length===0)return $.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a8\u09be\u09ae":"Who works here"
if(b==="wage.pay"&&!J.n(c.h(0,"what"),"advance")&&A.a1(c.h(0,"less_p"))){t=A.e(c.h(0,"less_p"))
s=A.kN(a,c.h(0,"id"))
r=A.o(s==null?null:s.h(0,"advance_p"))
if(t>(r==null?0:r))return $.a?"\u098f\u09a4 \u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a8\u09c7\u0993\u09af\u09bc\u09be \u09a8\u09c7\u0987":"The advance is smaller than that"
if(t>A.e(c.h(0,"amount_p")))return $.a?"\u0995\u09be\u099f\u09be \u099f\u09be\u0995\u09be \u09ae\u09cb\u099f\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf":"More is taken off than there is"}if(b==="air.save"&&B.a.ak(A.b(["temp_c10","humid","ammonia_x10"],u.s),new A.iA(c))){if(1>=n.length)return A.j(n,1)
return n[1].b}if(b==="nutrient.save"&&B.a.ak(B.o,new A.iB(c))){if(1>=n.length)return A.j(n,1)
return n[1].b}if(b==="vaccine.give"&&c.h(0,"item_id")!=null&&c.h(0,"count")==null&&c.h(0,"vials")==null)return B.a.gF(n).b
if(b==="feed.mix"){n=A.b([],u.t)
for(s=J.J(u.j.a(c.h(0,"lines")),u.P),q=s.$ti,s=new A.l(s,s.gk(0),q.i("l<h.E>")),q=q.i("h.E");s.j();){p=s.d
n.push(A.e((p==null?q.a(p):p).h(0,"g")))}o=B.a.D(n,0,new A.iC(),u.S)
if(A.e(c.h(0,"made_g"))>o)return $.a?"\u0989\u09aa\u0995\u09b0\u09a3\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf \u09a4\u09c8\u09b0\u09bf \u09b9\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7 \u09a8\u09be":"No more can come out than went in"}return null},
u5(a,b,c){var t,s,r,q,p=A.b([],u.cr)
if(b==="wage.pay")for(t=A.qL(a,c),s=t.$ti,t=new A.ce(t.a(),s.i("ce<1>")),s=s.c;t.j();){r=t.b
p.push(new A.bM(!1,r==null?s.a(r):r))}if(b==="treatment.save"){t=c.h(0,"medicine")
t=A.i(t==null?"":t)
s=c.h(0,"reason")
s=A.i(s==null?"":s)
r=$.rG()
if(r.b.test(t+" "+s))q=$.a?"\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1 \u09ac\u09be \u09b9\u09b0\u09ae\u09cb\u09a8 \u09a6\u09bf\u09af\u09bc\u09c7 \u0997\u09b0\u09c1 \u09ae\u09cb\u099f\u09be \u0995\u09b0\u09be \u09a8\u09bf\u09b7\u09bf\u09a6\u09cd\u09a7, \u09aa\u09b6\u09c1 \u0993 \u09ae\u09be\u09a8\u09c1\u09b7 \u09a6\u09c1\u09af\u09bc\u09c7\u09b0\u0987 \u0995\u09cd\u09b7\u09a4\u09bf \u09b9\u09af\u09bc\u0964 \u09b6\u09c1\u09a7\u09c1 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b0\u09cb\u0997\u09c7\u09b0 \u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be\u09af\u09bc \u09b2\u09bf\u0996\u09c7 \u09a6\u09bf\u09b2\u09c7 \u09a6\u09bf\u09a8\u0964":"Fattening with steroids or hormones is forbidden and harms animals and people. Give this only when a vet prescribed it for an illness."
else q=null
if(typeof q=="string")p.push(new A.bM(!0,q))}if(b==="stock.buy"&&A.a1(c.h(0,"cash_p"))&&A.a1(c.h(0,"cost_p")))p.push(new A.iD(c).$0())
return p},
pZ(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
for(t=a.length,s=u.G,r=u.j,q=u.P,p=u.f,o=0;o<a.length;a.length===t||(0,A.G)(a),++o){n=a[o]
if(!n.b3(a0))continue
m=n.a
l=a0.h(0,m)
k=n.c
if(k==="pay"){j=A.o(a0.h(0,n.z))
if(j==null)j=0
i=p.b(l)?l:B.i
h=i.h(0,"way")
if(h==null)h="all"
m=J.b6(h)
if(!m.V(h,"all")&&i.h(0,"party")==null)return $.a?"\u0995\u09be\u09b0 \u0995\u09be\u099b\u09c7 \u09ac\u09be\u0995\u09bf":"Who the debt is with"
if(m.V(h,"part"))m=i.h(0,"paid")==null||A.e(i.h(0,"paid"))>j
else m=!1
if(m)return $.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09cb":"How much was paid"
continue}if(A.op(l)){if(n.d)return n.b
continue}g=A.a1(l)
if(g&&l<n.r)return n.b
f=B.f4.h(0,m)
e=null
m=!1
if(s.b(f)){d=f.a
e=f.b
if(g)m=l<d||l>e}else d=null
if(m){t=new A.hC(n)
s=n.b+": "
r=s+A.i(t.$1(d))+" \u09a5\u09c7\u0995\u09c7 "+A.i(t.$1(e))
t=s+A.i(t.$1(d))+" to "+A.i(t.$1(e))
return $.a?r:t}if(typeof l=="string"&&B.e.aJ(l).length<n.r)return n.b
if(k==="lines")for(m=J.J(r.a(l),q),k=m.$ti,m=new A.l(m,m.gk(0),k.i("l<h.E>")),g=n.Q,k=k.i("h.E");m.j();){c=m.d
b=A.pZ(g,c==null?k.a(c):c)
if(typeof b=="string")return n.b+": "+b}}return null},
u2(a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c="id",b="lines",a="what",a0="until",a1=A.em(a4,$.bR().h(0,a5).$1(a4)),a2=A.pW(a4,a1.f,a6),a3=a6.h(0,c)
if(a3==null)a3=a1.r?a7:d
if(a3!=null)a2.l(0,c,a3)
for(t=0;t<2;++t){s=B.eJ[t]
if(a6.h(0,s)!=null)a2.l(0,s,a6.h(0,s))}if(a5==="attend.save"){r=u.Y.a(a2.h(0,"marks"))
if(r==null)r=B.i
q=A.M(u.z,u.S)
for(p=A.kP(a4),o=p.length,t=0;t<p.length;p.length===o||(0,A.G)(p),++t){n=p[t]
m=n.h(0,c)
q.l(0,m,J.n(a2.h(0,"all"),!0)?2:A.b7(A.i(r.h(0,n.h(0,c)))))}a2.l(0,"marks",q)
a2.T(0,"all")}if(a5==="statement.save"){q=A.b([],u.X)
for(p=J.J(u.j.a(a2.h(0,b)),u.P),o=p.$ti,p=new A.l(p,p.gk(0),o.i("l<h.E>")),m=u.N,l=u.z,o=o.i("h.E");p.j();){k=p.d
if(k==null)k=o.a(k)
j=A.M(m,l)
j.l(0,"on",k.h(0,"on"))
j.l(0,"p",J.n(k.h(0,"side"),"paid")?-A.e(k.h(0,"p")):k.h(0,"p"))
k=k.h(0,a)
if(k!=null)j.l(0,a,k)
q.push(j)}a2.l(0,b,q)}if(a5==="contract.save"){q=A.b([],u.X)
p=u.g.a(a2.h(0,"steps"))
if(p==null)p=B.h
p=J.J(p,u.P)
o=p.$ti
p=new A.l(p,p.gk(0),o.i("l<h.E>"))
m=u.N
l=u.z
o=o.i("h.E")
while(p.j()){k=p.d
if(k==null)k=o.a(k)
q.push(A.q(["what",k.h(0,a),"way",k.h(0,"way"),"at",k.h(0,"at_"+A.i(k.h(0,a))),"p",k.h(0,"p")],m,l))}a2.l(0,"steps",q)}i=a2.T(0,"client")
if(typeof i=="string"){h=A.b(i.split("#"),u.s)
q=h.length>=1
if(q){g=h[0]
f=B.a.aO(h,1)}else{f=d
g=f}if(!q)throw A.z(A.eQ("Pattern matching error"))
a2.l(0,"grant_id",g)
e=(f&&B.a).J(f,"#")
q=e.length!==0
if(q)a2.l(0,"flock",e)}if(a5==="order.save"){q=A.b([],u.X)
for(p=J.J(u.j.a(a2.h(0,b)),u.P),o=p.$ti,p=new A.l(p,p.gk(0),o.i("l<h.E>")),m=u.N,l=u.z,o=o.i("h.E");p.j();){k=p.d
if(k==null)k=o.a(k)
j=A.aM(m,l)
j.B(0,k)
k=A.u0(a4,k.h(0,"item_id"))
k=k==null?d:k.h(0,"name")
j.l(0,"name",k==null?"-":k)
q.push(j)}a2.l(0,b,q)}if(a5==="feed.mix"||a5==="recipe.save")a2.l(0,b,A.u1(J.J(u.j.a(a2.h(0,b)),u.P)))
if(a5==="month.open"&&a6.h(0,a0)!=null)a2.l(0,a0,a6.h(0,a0))
return a2},
u1(a){var t,s,r,q,p,o,n=u.N,m=A.M(n,u.S)
for(t=a.$ti,s=new A.l(a,a.gk(0),t.i("l<h.E>")),t=t.i("h.E");s.j();){r=s.d
if(r==null)r=t.a(r)
q=A.f(r.h(0,"item_id"))
p=m.h(0,r.h(0,"item_id"))
if(p==null)p=0
m.l(0,q,p+A.e(r.h(0,"g")))}t=A.b([],u.X)
for(s=new A.a6(m,m.$ti.i("a6<1,2>")).gq(0),r=u.z;s.j();){o=s.d
t.push(A.q(["item_id",o.a,"g",o.b],n,r))}return t},
pW(a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=u.N,a2=u.z,a3=A.M(a1,a2)
for(t=a5.length,s=u.j,r=u.P,q=u.X,p=u.f,o=0;o<a5.length;a5.length===t||(0,A.G)(a5),++o){n=a5[o]
if(!n.b3(a6))continue
m=n.a
l=a6.h(0,m)
A:{k=n.c
if("pay"===k){j=A.o(a6.h(0,n.z))
if(j==null)j=0
i=p.b(l)?l:B.i
h=i.h(0,"way")
if(h==null)h="all"
m=J.b6(h)
if(!m.V(h,"all"))a3.l(0,"paid_p",m.V(h,"none")?0:i.h(0,"paid"))
if(j>0){m=i.h(0,"account")
a3.l(0,"account",m==null?"cash":m)}if(i.h(0,"party")!=null)a3.l(0,"party_id",i.h(0,"party"))
break A}g=k==="known"||A.op(l)
if(g)break A
if("about"===k){a3.l(0,A.cv(a4,"batches",l)!=null?"batch_id":"animal_id",l)
break A}if("lines"===k){g=A.b([],q)
for(f=J.J(s.a(l),r),e=f.$ti,f=new A.l(f,f.gk(0),e.i("l<h.E>")),d=n.Q,e=e.i("h.E");f.j();){c=f.d
g.push(A.pW(a4,d,c==null?e.a(c):c))}a3.l(0,m,g)
break A}g=B.e.A(m,".")
if(g){b=m.split(".")
m=b.length
g=m===2
if(g){if(0>=m)return A.j(b,0)
a=b[0]
if(1>=m)return A.j(b,1)
a0=b[1]}else{a=null
a0=null}if(!g)throw A.z(A.eQ("Pattern matching error"))
m=a3.h(0,a)
if(m==null){m=A.M(a1,a2)
a3.l(0,a,m)}J.pn(m,a0,l)
break A}a3.l(0,m,typeof l=="string"?B.e.aJ(l):l)}}return a3},
u0(a,b){var t,s,r=u.g.a(a.h(0,"items"))
if(r==null)r=B.h
t=u.P
r=J.J(r,t)
s=r.$ti
return A.af(new A.C(r,s.i("t(h.E)").a(new A.hB(b)),s.i("C<h.E>")),t)},
k:function k(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m},
L:function L(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
iv:function iv(a){this.a=a},
iw:function iw(a){this.a=a},
hE:function hE(){},
hF:function hF(){},
hG:function hG(){},
hR:function hR(){},
i1:function i1(){},
ic:function ic(){},
ip:function ip(){},
ir:function ir(){},
is:function is(){},
it:function it(){},
iu:function iu(){},
hH:function hH(){},
hI:function hI(){},
hJ:function hJ(){},
hK:function hK(){},
hL:function hL(){},
hM:function hM(){},
hN:function hN(){},
hO:function hO(){},
hP:function hP(){},
hQ:function hQ(){},
hS:function hS(){},
hT:function hT(){},
hU:function hU(){},
hV:function hV(){},
hW:function hW(){},
hX:function hX(){},
hY:function hY(){},
hZ:function hZ(){},
i_:function i_(){},
i0:function i0(){},
i2:function i2(){},
i3:function i3(){},
i4:function i4(){},
i5:function i5(){},
i6:function i6(){},
i7:function i7(){},
i8:function i8(){},
i9:function i9(){},
ia:function ia(){},
ib:function ib(){},
id:function id(){},
ie:function ie(){},
ig:function ig(){},
ih:function ih(){},
ii:function ii(){},
ij:function ij(){},
hD:function hD(){},
ik:function ik(){},
il:function il(){},
im:function im(){},
io:function io(){},
iq:function iq(){},
hA:function hA(a){this.a=a},
ix:function ix(a){this.a=a},
iy:function iy(){},
iz:function iz(){},
iA:function iA(a){this.a=a},
iB:function iB(a){this.a=a},
iC:function iC(){},
iD:function iD(a){this.a=a},
hC:function hC(a){this.a=a},
hB:function hB(a){this.a=a},
oy(a,b){var t,s,r,q,p,o,n=null,m=b==="cow",l=a.h(0,"species")
if(m)t=a
else{s=u.f
t=s.b(l)&&s.b(l.h(0,b))?s.a(l.h(0,b)):B.i}s=A.o(t.h(0,"cycle_days"))
if(s==null)s=m?21:n
r=A.o(t.h(0,"gestation_days"))
if(r==null)r=m?283:n
q=A.o(t.h(0,"dry_days"))
if(q==null)q=m?60:n
p=A.o(t.h(0,"check_days"))
if(p==null)p=m?35:n
o=A.o(t.h(0,"wait_days"))
if(o==null)o=m?45:0
return new A.dV([p,s,q,r,o])},
ao(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
ou(a){var t=u.Y.a(a.h(0,"farm")),s=t==null?null:t.h(0,"settings")
A:{if(u.f.b(s)){t=s
break A}t=B.i
break A}return t},
co(a,b,c){var t,s
if(c==null)t=null
else{t=A.ao(a.h(0,b))
s=t.$ti
s=A.af(new A.C(t,s.i("t(h.E)").a(new A.iG(c)),s.i("C<h.E>")),u.P)
t=s}return t},
iH(a,b){var t,s,r,q=A.b([],u.X)
for(t=A.ao(a.h(0,"events")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.n(r.h(0,"kind"),b))q.push(r)}return q},
iK(a,b){var t=A.co(a,"animals",b)
return t==null?A.co(a,"gone",b):t},
j5(a,b){var t,s,r,q=A.b([],u.X)
for(t=A.ao(a.h(0,"services")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.n(r.h(0,"animal_id"),b))q.push(r)}return q},
j3(a,b){var t=A.j5(a,b),s=A.V(t)
return A.cU(new A.C(t,s.i("t(1)").a(new A.j4()),s.i("C<1>")),u.P)},
oz(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="served_on",a1=864e8,a2=A.f(a8.h(0,"today")),a3=A.ou(a8),a4=A.B(a9.h(0,"species")),a5=A.oy(a3,a4==null?"cow":a4),a6=A.j3(a8,A.f(a9.h(0,"id"))),a7=A.B(a9.h(0,"calved_on"))
a3=a6==null
t=A.B(a3?a:a6.h(0,a0))
s=J.n(a3?a:a6.h(0,"state"),"pregnant")
a4=a5.a
r=a4[3]
q=r==null
p=q?a:365-r
o=t==null
n=!o
m=!n||q?a:A.T(t,r)
r=a7==null
q=!r
l=!q||p==null?a:A.pJ(a7,p,t,a2)
k=A.b([],u.s)
for(j=A.iH(a9,"heat"),i=j.length,h=0;h<j.length;j.length===i||(0,A.G)(j),++h)k.push(A.f(j[h].h(0,"on")))
for(j=A.j5(a8,A.f(a9.h(0,"id"))),i=j.length,h=0;h<j.length;j.length===i||(0,A.G)(j),++h)k.push(A.f(j[h].h(0,a0)))
j=k.length
g=""
h=0
for(;h<j;++h){f=k[h]
if(f===g)i=0
else i=f<g?-1:1
if(i>0)g=f}r=r?a:B.c.p(A.A(a2+"T00:00:00Z").L(A.A(a7+"T00:00:00Z")).a,a1)
q=!q||o?a:B.c.p(A.A(t+"T00:00:00Z").L(A.A(a7+"T00:00:00Z")).a,a1)
o=a3?a:a6.h(0,"id")
k=a3?a:a6.h(0,"state")
j=m==null
i=j?a:B.c.p(A.A(m+"T00:00:00Z").L(A.A(a2+"T00:00:00Z")).a,a1)
if(j||a4[2]==null)j=a
else{j=a4[2]
j.toString
j=A.T(m,-j)}if(!n||a4[1]==null)e=a
else{e=a4[1]
e.toString
e=A.T(t,e)}if(!n||a4[0]==null)n=a
else{n=a4[0]
n.toString
n=A.T(t,n)}if(a3&&g!==""&&a4[1]!=null){a3=a4[1]
a3.toString
a3=A.oh(a3,a2,g)}else a3=a
d=g===""?a:g
c=l==null
b=c?a:l.b
c=c?a:l.a
return A.q(["since",r,"served_on",t,"served_day",q,"service_id",o,"service_state",k,"pregnant",s,"calving_on",m,"days_left",i,"dry_on",j,"return_on",e,"check_on",n,"heat_on",a3,"last_heat",d,"open",b,"lost",c,"goal",p,"wait",a4[4],"gestation",a4[3],"dry",a4[2],"cycle",a4[1]],u.N,u.z)},
ul(a,b){var t,s="state",r=J.n(b.h(0,"sex"),"f")?A.j3(a,A.f(b.h(0,"id"))):null,q=r==null?null:r.h(0,s)
A:{if("pregnant"===q){t=J.n(b.h(0,s),"dry")?"dry":"pregnant"
break A}if("waiting"===q||"unknown"===q){t="served"
break A}t=A.f(b.h(0,s))
break A}return t},
ow(a,b){var t,s,r,q,p,o,n,m,l=A.f(a.h(0,"today")),k=u.S,j=A.M(u.N,k)
for(t=A.ao(a.h(0,"milk")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E");t.j();){q=t.d
if(q==null)q=s.a(q)
p=r.b(q.h(0,"cows"))?A.o(r.a(q.h(0,"cows")).h(0,b)):null
if(p!=null){o=A.f(q.h(0,"on"))
if(o===l)o=0
else o=o<l?-1:1
o=o<0}else o=!1
if(o){o=A.f(q.h(0,"on"))
q=j.h(0,q.h(0,"on"))
j.l(0,o,(q==null?0:q)+p)}}t=j.$ti.i("ag<1>")
n=A.Y(new A.ag(j,t),t.i("p.E"))
B.a.au(n)
t=A.V(n).i("b1<1>")
m=A.bp(new A.b1(n,t),0,A.f7(7,"count",k),t.i("a8.E")).ar(0)
if(m.length===0)k=null
else{t=u.t
k=A.b([B.a.D(m,0,new A.iZ(j),k)],t)
t=A.b([m.length],t)
t=A.D(A.m(k),A.m(t))
k=t}return k},
q9(a,b){var t,s,r,q="pregnant",p=A.B(b.h(0,"group")),o=A.f(b.h(0,"state"))
if(p!=null)return p
if(b.h(0,"lot")==null)t=J.n(b.h(0,"sex"),"m")&&o!=="calf"
else t=!0
if(t)return"fattening"
if(o==="calf"||o==="dry")return o
if(o==="milking"){s=A.o(A.ou(a).h(0,"high_ml"))
r=A.ow(a,A.f(b.h(0,"id")))
if(s==null||r==null)t="milk"
else t=r>=s?"high":"low"
return t}t=A.j3(a,A.f(b.h(0,"id")))
if(J.n(t==null?null:t.h(0,"state"),q))t=q
else t=o==="heifer"?"heifer":"open"
return t},
uc(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=u.N,g=A.M(h,u.D)
for(t=A.ao(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
J.fd(g.a_(A.q9(a,r),new A.iL()),r)}t=A.b([],u.X)
for(s=u.j,r=u.S,q=u.z,p=0;p<9;++p){o=B.dM[p]
n=g.h(0,o)
if(s.b(n)){m=A.en(o)
l=A.q5(o)
k=[]
for(j=J.aU(n),i=j.gq(n);i.j();)k.push(i.gm().h(0,"id"))
t.push(A.q(["group",o,"name",m,"icon",l,"animals",k,"ml",j.D(n,0,new A.iM(o,a),r)],h,q))}}return t},
qa(a){var t,s,r,q,p,o,n,m,l,k,j="lost",i=A.ox(a),h=A.b([],u.X)
for(t=A.ao(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.N,q=u.z,p=i==null;t.j();){o=t.d
if(o==null)o=s.a(o)
if(J.n(o.h(0,"sex"),"f")&&!B.hX.A(0,o.h(0,"state"))){n=A.oz(a,o)
m=A.o(n.h(0,j))
m=(m==null?0:m)>0&&!J.n(n.h(0,"pregnant"),!0)
if(m){m=o.h(0,"id")
o=A.bd(o)
l=n.h(0,"open")
k=n.h(0,j)
h.push(A.q(["id",m,"name",o,"open",l,"lost",k,"loss_p",p?null:A.e(n.h(0,j))*A.e(i.h(0,"p"))],r,q))}}}B.a.K(h,new A.iO())
return h},
ox(a){var t,s,r,q,p,o,n,m,l=A.o(A.ou(a).h(0,"open_day_p"))
if(l!=null)return A.q(["p",l,"own",!0],u.N,u.z)
for(t=A.ao(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.f,q=0,p=0;t.j();){o=t.d
if(o==null)o=s.a(o)
n=o.h(0,"month")
m=!1
if(J.n(o.h(0,"state"),"milking"))if(r.b(n)){o=A.o(n.h(0,"feed_p"))
if((o==null?0:o)>0){o=A.o(n.h(0,"days"))
o=(o==null?0:o)>0}else o=m}else o=m
else o=m
if(o){q+=A.e(n.h(0,"feed_p"))
p+=A.e(n.h(0,"days"))}}if(p===0)t=null
else{t=u.t
s=A.b([q],t)
t=A.b([p],t)
t=A.q(["p",A.D(A.m(s),A.m(t)),"own",!1],u.N,u.z)}return t},
uj(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.X,f=A.b([],g)
for(t=A.ao(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.N,q=u.z;t.j();){p=t.d
if(p==null)p=s.a(p)
if(J.n(p.h(0,"sex"),"f")){o=A.b([],g)
for(n=A.j5(a,A.f(p.h(0,"id"))),m=n.length,l=0;l<n.length;n.length===m||(0,A.G)(n),++l){k=n[l]
if(J.n(k.h(0,"state"),"returned")){j=A.f(k.h(0,"served_on"))
i=A.B(p.h(0,"calved_on"))
if(i==null)i=""
if(j===i)j=0
else j=j<i?-1:1
j=j>=0}else j=!1
if(j)o.push(k)}h=o.length
o=!1
if(h>=3){o=A.j3(a,A.f(p.h(0,"id")))
o=!J.n(o==null?null:o.h(0,"state"),"pregnant")}if(o)f.push(A.q(["id",p.h(0,"id"),"name",A.bd(p),"times",h],r,q))}}return f},
qc(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="technician_id",f="took",e="not",d=u.N,c=A.M(d,u.P)
for(t=A.ao(a.h(0,"services")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=b==="technician",s=s.i("h.E");t.j();){q=t.d
if(q==null)q=s.a(q)
p={}
p.a=null
if(r){o=A.B(q.h(0,g))
n=A.co(a,"parties",q.h(0,g))
m=new A.x(o,A.B(n==null?null:n.h(0,"name")))}else{l=q.h(0,"sire_id")
A:{if(typeof l=="string"){o=A.co(a,"animals",l)
if((o==null?A.co(a,"gone",l):o)==null)o=null
else{o=A.co(a,"animals",l)
if(o==null)o=A.co(a,"gone",l)
o.toString
o=A.bd(o)}o=new A.x(l,o)
break A}o=new A.x(A.bb(A.B(q.h(0,"sire"))),A.B(q.h(0,"sire")))
break A}m=o}k=m.a
p.a=m.b
if(k==null||k==="")continue
j=c.a_(k,new A.j1(p))
j.l(0,"served",A.e(j.h(0,"served"))+1)
if(B.T.A(0,q.h(0,"state")))j.l(0,f,A.e(j.h(0,f))+1)
if(J.n(q.h(0,"state"),"returned"))j.l(0,e,A.e(j.h(0,e))+1)}t=A.b([],u.X)
for(s=new A.bZ(c,c.r,c.e,c.$ti.i("bZ<2>")),r=u.z,q=u.t;s.j();){o=s.d
n=A.aM(d,r)
n.B(0,o)
i=A.e(o.h(0,f))
h=A.e(o.h(0,f))+A.e(o.h(0,e))
if(h>0){i=A.b([i,1000],q)
h=A.b([h],q)
h=A.D(A.m(i),A.m(h))
i=h}else i=null
n.l(0,"x10",i)
n.l(0,"few",A.e(o.h(0,f))+A.e(o.h(0,e))<10)
t.push(n)}B.a.K(t,new A.j2())
return t},
bb(a){var t,s
if(a==null)t=null
else{t=A.ob(a.toLowerCase(),A.aX("[\u09e6-\u09ef]",!0),u.A.a(u.W.a(new A.iI())),null)
s=A.aX("[\\s\\-_/.]",!0)
t=A.f9(t,s,"")}return t},
ud(a,b,c,d){var t,s,r,q,p,o="mother_id",n="father",m=A.iK(a,d),l=A.bb(c),k=A.iK(a,b.h(0,o)),j=A.ex(u.N)
if(l!=null)j.n(0,l)
t=m!=null
if(t){s=A.b([],u.s)
r=A.bb(A.B(m.h(0,"name")))
if(r!=null)s.push(r)
r=A.bb(A.B(m.h(0,"tag")))
if(r!=null)s.push(r)
j.B(0,s)}j.T(0,"")
if(j.A(0,A.bb(A.B(b.h(0,n)))))return n
if(t){if(J.n(m.h(0,o),b.h(0,"id")))return"son"
q=m.h(0,o)!=null&&J.n(m.h(0,o),b.h(0,o))
p=A.bb(A.B(m.h(0,n)))
if(!q)t=p!=null&&p!==""&&p===A.bb(A.B(b.h(0,n)))
else t=!0
if(t)return"brother"}return j.A(0,A.bb(A.B(k==null?null:k.h(0,n))))?"grandfather":null},
uh(a,b){var t,s,r,q,p,o,n=A.f(a.h(0,"today")),m=A.M(u.N,u.S)
for(t=A.ao(a.h(0,"milk")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E");t.j();){q=t.d
if(q==null)q=s.a(q)
p=r.b(q.h(0,"cows"))?A.o(r.a(q.h(0,"cows")).h(0,b)):null
o=A.f(q.h(0,"on"))
if(p!=null){if(o===n)q=0
else q=o<n?-1:1
q=q<0}else q=!1
if(q){q=m.h(0,o)
m.l(0,o,(q==null?0:q)+p)}}if(m.a===0)t=null
else{t=m.$ti.i("ag<1>")
t=A.Y(new A.ag(m,t),t.i("p.E"))
B.a.au(t)
t=m.h(0,B.a.gac(t))}return t},
ui(a,b){var t
if(!J.n(b.h(0,"state"),"pregnant")){t=A.ao(a.h(0,"services"))
t=t.Y(t,new A.j_(b))}else t=!0
return t},
ov(b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3="on",a4=null,a5=864e8,a6="g",a7="gain_p",a8=u.N,a9=A.M(a8,u.P)
for(t=A.iH(b1,"weight"),s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r){q=t[r]
a9.l(0,A.f(q.h(0,a3)),q)}t=a9.$ti.i("ah<2>")
p=A.Y(new A.ah(a9,t),t.i("p.E"))
if(p.length===0)return A.q(["last_g",null],a8,u.z)
o=B.a.gac(p)
n=B.a.gF(p)
m=A.f(b0.h(0,"today"))
l=A.o(b1.h(0,"target_g"))
k=new A.iN(o)
a9=p.length
j=a9<2?a4:k.$1(p[a9-2])
i=p.length<2?a4:k.$1(n)
h=A.B(b1.h(0,"target_on"))
a9=h==null
g=a9?a4:B.c.p(A.A(h+"T00:00:00Z").L(A.A(m+"T00:00:00Z")).a,a5)
f=l==null?a4:l-A.e(o.h(0,a6))
if(a9)e=a4
else{a9=A.f(o.h(0,a3))
e=B.c.p(A.A(h+"T00:00:00Z").L(A.A(a9+"T00:00:00Z")).a,a5)}d=A.e(o.h(0,a6))-A.e(n.h(0,a6))
a9=o.h(0,a6)
t=o.h(0,a3)
s=J.n(o.h(0,"guess"),!0)
c=A.b([],u.gP)
for(b=p.length,r=0;a=p.length,r<a;p.length===b||(0,A.G)(p),++r){q=p[r]
c.push([q.h(0,a3),q.h(0,a6),J.n(q.h(0,"guess"),!0)])}b=j!=null
if(b)if(!(j<=0))a=a>2&&i!=null&&j*2<i
else a=!0
else a=!1
a0=d>0
a1=a4
if(a0&&A.a1(b1.h(0,a7))&&!J.n(b1.h(0,a7),0)){a2=A.e(b1.h(0,a7))
if(a0){a0=u.t
a2=A.b([a2,1000],a0)
a0=A.b([d],a0)
a0=A.D(A.m(a2),A.m(a0))}else a0=a1}else a0=a1
if(f!=null&&f>0&&e!=null&&e>0){a1=u.t
a2=A.b([f],a1)
a1=A.b([e],a1)
a1=A.D(A.m(a2),A.m(a1))}else a1=a4
return A.q(["last_g",a9,"last_on",t,"guess",s,"weights",c,"gain_g",j,"gain_all_g",i,"stalled",a,"kg_cost_p",a0,"target_g",l,"target_on",h,"days_left",g,"more_g",f,"need_g",a1,"expect_g",!b||e==null||e<0?a4:A.e(o.h(0,a6))+j*e],a8,u.z)},
uf(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="target_on",e=u.N,d=A.M(e,u.D)
for(t=A.ao(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(typeof r.h(0,"lot")=="string")J.fd(d.a_(A.f(r.h(0,"lot")),new A.iS()),r)}t=u.X
s=A.b([],t)
for(r=new A.a6(d,d.$ti.i("a6<1,2>")).gq(0),q=u.z;r.j();){p=r.d
o=p.a
n=p.b
m=J.aU(n)
l=J.H(m.gF(n),f)
k=J.H(m.gF(n),"target_g")
j=A.ov(a,m.gF(n)).h(0,"days_left")
if(j==null){i=J.H(m.gF(n),f)
A:{if(typeof i=="string"){j=A.f(a.h(0,"today"))
h=A.A(i+"T00:00:00Z")
j=A.A(j+"T00:00:00Z")
j=B.c.p(h.b-j.b+1000*(h.a-j.a),864e8)
break A}j=null
break A}}h=A.b([],t)
for(n=m.gq(n);n.j();){m=n.gm()
g=A.M(e,q)
g.l(0,"id",m.h(0,"id"))
g.l(0,"name",A.bd(m))
g.B(0,A.ov(a,m))
h.push(g)}s.push(A.q(["lot",o,"target_on",l,"target_g",k,"days_left",j,"animals",h],e,q))}B.a.K(s,new A.iT())
return s},
qd(a,b){var t,s,r,q,p,o,n,m="milked",l=A.T(A.f(a.h(0,"today")),-b+1),k=A.b([],u.X)
for(t=A.ao(a.h(0,"milk_days")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.f(r.h(0,"on"))
if(q===l)q=0
else q=q<l?-1:1
if(q>=0)k.push(r)}p=new A.j9(k)
k=u.N
t=A.M(k,u.S)
for(o=0;o<5;++o){n=B.bp[o]
t.l(0,n,p.$1(n))}k=A.bF(t,k,u.z)
k.l(0,m,p.$1(m))
s=p.$1(m)
r=t.$ti.i("ah<2>")
t=A.Y(new A.ah(t,r),r.i("p.E"))
k.l(0,"unexplained",s-A.aV(t))
k.l(0,"tank",a.h(0,"tank_ml"))
return k},
qb(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="feed_p",b="ml",a=A.o(a1.h(0,"milk_price_p")),a0=A.b([],u.X)
for(t=A.ao(a1.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E"),q=u.N,p=u.z,o=u.t,n=a==null;t.j();){m=t.d
if(m==null)m=s.a(m)
l=m.h(0,"month")
k=!1
if(r.b(l)){if(l.h(0,c)!=null){k=A.o(l.h(0,b))
k=(k==null?0:k)>0||J.n(m.h(0,"state"),"milking")}j=l}else j=null
if(k){k=m.h(0,"id")
m=A.bd(m)
i=j.h(0,b)
h=j.h(0,c)
g=j.h(0,"other_p")
if(n)f=null
else{f=A.b([A.e(j.h(0,b)),a],o)
e=A.b([1000],o)
e=A.D(A.m(f),A.m(e))
f=e}if(n)e=null
else{e=A.b([A.e(j.h(0,b)),a],o)
d=A.b([1000],o)
d=A.D(A.m(e),A.m(d))-A.e(j.h(0,c))-A.e(j.h(0,"other_p"))
e=d}a0.push(A.q(["id",k,"name",m,"ml",i,"feed_p",h,"other_p",g,"milk_p",f,"profit_p",e],q,p))}}B.a.K(a0,new A.j0())
return a0},
um(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a="fat_x100",a0=u.N,a1=A.M(a0,u.bZ)
for(t=A.ao(a2.h(0,"milk_tests")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
a1.a_(A.f(r.h(0,"work_date")),new A.j6()).a_(A.f(r.h(0,"source")),new A.j7(r))}t=A.b([],u.X)
for(s=new A.a6(a1,a1.$ti.i("a6<1,2>")).gq(0),r=u.z,q=u.P,p=u.g;s.j();){o=s.d
n=o.a
m=o.b
l=m.h(0,"own")
k=m.h(0,"centre")
j=p.a(a2.h(0,"milk_days"))
j=J.J(j==null?B.h:j,q)
i=j.$ti
i=A.af(new A.C(j,i.i("t(h.E)").a(new A.j8(o)),i.i("C<h.E>")),q)
j=i==null?b:J.H(i,"sold")
i=m.h(0,"own")
h=i==null?b:i.h(0,a)
m=m.h(0,"centre")
g=m==null?b:m.h(0,a)
A:{f=A.a1(h)
m=!1
if(f){m=A.a1(g)
e=h
d=g}else{e=b
d=e}if(m){c=A.e(f?d:g)
if(typeof e!=="number")return A.aw(e)
m=c-e
break A}m=b
break A}t.push(A.q(["on",n,"own",l,"centre",k,"sold_ml",j,"fat_gap_x100",m],a0,r))}return t},
ue(a,b){var t,s,r,q,p,o,n,m,l="farm/calf",k=A.f(b.h(0,"id")),j=u.X,i=A.b([],j),h=new A.iP(i),g=A.iK(a,b.h(0,"mother_id")),f=A.B(b.h(0,"born_on")),e=$.a?"\u099c\u09a8\u09cd\u09ae":"Born"
if(g==null)t=null
else{t="\u09ae\u09be "+A.bd(g)
s="Mother "+A.bd(g)
t=$.a?t:s}h.$4(f,l,e,t)
for(f=A.j5(a,k),e=f.length,t=u.s,r=0;r<f.length;f.length===e||(0,A.G)(f),++r){q=f[r]
s=A.f(q.h(0,"served_on"))
p=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
o=A.b([],t)
n=A.B(q.h(0,"sire"))
if(n!=null)o.push(n)
o.push(A.q7(A.f(q.h(0,"state"))))
h.$4(s,"farm/semen-straw",p,B.a.J(o,", "))}if(!B.a.Y(A.iH(b,"calve"),new A.iQ(b))){f=A.B(b.h(0,"calved_on"))
h.$3(f,l,$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved")}for(f=A.ao(b.h(0,"events")),e=f.$ti,f=new A.l(f,f.gk(0),e.i("l<h.E>")),e=e.i("h.E");f.j();){t=f.d
if(t==null)t=e.a(t)
m=A.q4(t)
h.$4(A.f(t.h(0,"on")),m.a,m.b,m.c)}for(f=A.ao(a.h(0,"holds")),e=f.$ti,f=new A.l(f,f.gk(0),e.i("l<h.E>")),e=e.i("h.E");f.j();){t=f.d
if(t==null)t=e.a(t)
if(J.n(t.h(0,"animal_id"),k)){s=A.f(t.h(0,"starts_on"))
p=$.a?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
h.$4(s,"farm/syringe",p,A.B(t.h(0,"medicine")))}}j=A.b([],j)
f=A.b([],u.aV)
for(e=A.ep(i,0,u.P),t=J.a4(e.a),s=e.b,e=new A.aF(t,s,A.E(e).i("aF<1>"));e.j();){p=e.c
p=p>=0?new A.x(s+p,t.gm()):A.ab(A.ae())
f.push(new A.x(p.a,p.b))}B.a.K(f,new A.iR())
e=f.length
r=0
for(;r<f.length;f.length===e||(0,A.G)(f),++r)j.push(f[r].b)
return j},
uk(a){var t,s,r,q,p,o,n,m,l=(B.c.bG(a,100,500)-100)/400,k=A.b([],u.cZ)
for(t=A.ep(B.dw,0,u.a6),s=J.a4(t.a),r=t.b,t=new A.aF(s,r,A.E(t).i("aF<1>"));t.j();){q=t.c
q=q>=0?new A.x(r+q,s.gm()):A.ab(A.ae())
p=q.a
o=q.b
q=o.a
if(!(p>=0&&p<9))return A.j(B.H,p)
n=B.H[p]
m=o.b
k.push(new A.dE(q+(n.a-q)*l,m+(n.b-m)*l))}return k},
ug(a){var t,s,r,q,p,o,n=A.b([],u.X)
for(t=A.ao(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.P,q=u.g;t.j();){p=t.d
if(p==null)p=s.a(p)
o=!1
if(J.n(p.h(0,"sex"),"m"))if(!J.n(p.h(0,"state"),"calf"))if(p.h(0,"lot")!=null){o=q.a(a.h(0,"services"))
o=J.J(o==null?B.h:o,r)
o=o.Y(o,new A.iW(p))}else o=!0
if(o)n.push(new A.iX(a,p).$0())}return n},
ub(a,b){var t,s,r=B.e.bf(b,"animal:")?B.e.ah(b,7):null,q=A.bb(B.e.aJ(b))
if(q==null||q==="")return null
t=A.ao(a.h(0,"animals"))
s=t.$ti
return A.af(new A.C(t,s.i("t(h.E)").a(new A.iJ(r,q)),s.i("C<h.E>")),u.P)},
en(a){var t
switch(a){case"high":t=$.a?"\u09ac\u09c7\u09b6\u09bf \u09a6\u09c1\u09a7":"High milk"
break
case"low":t=$.a?"\u0995\u09ae \u09a6\u09c1\u09a7":"Low milk"
break
case"milk":t=$.a?"\u09a6\u09c1\u09a7\u09c7":"In milk"
break
case"open":t=$.a?"\u0996\u09be\u09b2\u09bf":"Open"
break
case"dry":t=$.a?"\u09b6\u09c1\u0995\u09a8\u09cb":"Dry"
break
case"pregnant":t=$.a?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"heifer":t=$.a?"\u09ac\u0995\u09a8\u09be":"Heifers"
break
case"calf":t=$.a?"\u09ac\u09be\u099b\u09c1\u09b0":"Calves"
break
default:t=$.a?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Fattening"
break}return t},
q5(a){var t
A:{t="farm/calf"
if("high"===a||"low"===a||"milk"===a){t="farm/milk-can"
break A}if("heifer"===a){t="farm/heifer"
break A}if("calf"===a)break A
if("fattening"===a){t="farm/bull"
break A}if("pregnant"===a)break A
t="farm/cow"
break A}return t},
q7(a){var t
switch(a){case"waiting":t=$.a?"\u09ab\u09c7\u09b0\u09be\u09b0 \u0985\u09aa\u09c7\u0995\u09cd\u09b7\u09be":"Waiting to see"
break
case"pregnant":t=$.a?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"returned":t=$.a?"\u09ab\u09bf\u09b0\u09c7\u099b\u09c7":"Came back"
break
case"calved":t=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Calved"
break
case"lost":t=$.a?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
break
default:t=$.a?"\u0985\u099c\u09be\u09a8\u09be":"Not known"
break}return t},
q8(a){var t
switch(a){case"stands":t=$.a?"\u0985\u09a8\u09cd\u09af\u09c7 \u0989\u09a0\u09b2\u09c7 \u09a6\u09be\u0981\u09a1\u09bc\u09bf\u09af\u09bc\u09c7 \u09a5\u09be\u0995\u09c7":"Stands to be mounted"
break
case"mounts":t=$.a?"\u0985\u09a8\u09cd\u09af\u09c7\u09b0 \u0993\u09aa\u09b0 \u0993\u09a0\u09c7":"Mounts others"
break
case"mucus":t=$.a?"\u09b8\u09cd\u09ac\u099a\u09cd\u099b \u09b2\u09be\u09b2\u09be":"Clear mucus"
break
case"restless":t=$.a?"\u0985\u09b8\u09cd\u09a5\u09bf\u09b0":"Restless"
break
case"bellows":t=$.a?"\u09a1\u09be\u0995\u09be\u09a1\u09be\u0995\u09bf":"Bellows"
break
case"swollen":t=$.a?"\u09af\u09cb\u09a8\u09bf\u09ae\u09c1\u0996 \u09ab\u09cb\u09b2\u09be":"Swollen vulva"
break
case"less_milk":t=$.a?"\u09a6\u09c1\u09a7 \u0995\u09ae":"Less milk"
break
default:t=$.a?"\u0996\u09be\u0993\u09af\u09bc\u09be \u0995\u09ae":"Eats less"
break}return t},
q3(a){var t
switch(a){case"easy":t=$.a?"\u09a8\u09bf\u099c\u09c7 \u09a8\u09bf\u099c\u09c7":"By herself"
break
case"helped":t=$.a?"\u09b8\u09be\u09b9\u09be\u09af\u09cd\u09af \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"With help"
break
default:t=$.a?"\u0995\u09a0\u09bf\u09a8, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"Hard, with a vet"
break}return t},
u9(a){var t
switch(a){case"father":t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ac\u09be\u09ac\u09be":"This bull is her father"
break
case"son":t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09bf\u099c\u09c7\u09b0 \u09ac\u09be\u099b\u09c1\u09b0":"This bull is her own son"
break
case"brother":t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ad\u09be\u0987":"This bull is her brother"
break
default:t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09be\u09a8\u09be":"This bull is her mother's father"
break}return t},
q6(a){var t
switch(a){case"lf":t=$.a?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09ac\u09be\u0981":"Front left"
break
case"rf":t=$.a?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09a1\u09be\u09a8":"Front right"
break
case"lr":t=$.a?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09ac\u09be\u0981":"Rear left"
break
default:t=$.a?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09a1\u09be\u09a8":"Rear right"
break}return t},
ot(a){var t
switch(a){case 0:t=$.a?"\u09ad\u09be\u09b2\u09cb":"Clean"
break
case 1:t=$.a?"\u09b8\u09be\u09ae\u09be\u09a8\u09cd\u09af":"Trace"
break
case 2:t="+"
break
case 3:t="++"
break
case 4:t="+++"
break
default:t=$.a?"\u09a6\u09c1\u09a7 \u0986\u09b8\u09c7 \u09a8\u09be":"No milk"
break}return t},
u8(a){var t
switch(a){case 0:t=$.a?"\u09aa\u09be\u09a4\u09b2\u09be \u09a5\u09be\u0995\u09c7, \u0995\u09bf\u099b\u09c1 \u099c\u09ae\u09c7 \u09a8\u09be":"Stays liquid, nothing forms"
break
case 1:t=$.a?"\u09b8\u09be\u09ae\u09be\u09a8\u09cd\u09af \u099c\u09ae\u09c7, \u09a8\u09be\u09a1\u09bc\u09be\u09b2\u09c7 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09af\u09be\u09af\u09bc":"A little forms and goes when moved"
break
case 2:t=$.a?"\u09a6\u09be\u09a8\u09be \u09a6\u09be\u09a8\u09be \u09b8\u09cd\u09aa\u09b7\u09cd\u099f, \u099c\u09c7\u09b2\u09bf \u09b9\u09af\u09bc \u09a8\u09be":"Clear lumps, no gel"
break
case 3:t=$.a?"\u09b8\u09cd\u09aa\u09b7\u09cd\u099f \u099c\u09c7\u09b2\u09bf \u09b9\u09af\u09bc":"A clear gel"
break
default:t=$.a?"\u09b6\u0995\u09cd\u09a4 \u099c\u09c7\u09b2\u09bf, \u09aa\u09be\u09a4\u09cd\u09b0\u09c7 \u09b2\u09c7\u0997\u09c7 \u09a5\u09be\u0995\u09c7":"A strong gel that sticks to the paddle"
break}return t},
ua(a){var t
switch(a){case 1:t=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u0997\u09ad\u09c0\u09b0 \u0997\u09b0\u09cd\u09a4, \u09aa\u09be\u0981\u099c\u09b0\u09c7\u09b0 \u09b9\u09be\u09a1\u09bc \u09a7\u09be\u09b0\u09be\u09b2\u09cb":"Deep hollow at the tail head, sharp short ribs"
break
case 2:t=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u0997\u09b0\u09cd\u09a4 \u09a6\u09c7\u0996\u09be \u09af\u09be\u09af\u09bc, \u09b9\u09be\u09a1\u09bc \u098f\u0995\u099f\u09c1 \u0997\u09cb\u09b2":"A hollow at the tail head, ribs a little rounded"
break
case 3:t=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u09b9\u09be\u09b2\u0995\u09be \u099a\u09b0\u09cd\u09ac\u09bf, \u099a\u09be\u09aa \u09a6\u09bf\u09b2\u09c7 \u09b9\u09be\u09a1\u09bc \u09ac\u09cb\u099d\u09be \u09af\u09be\u09af\u09bc":"Some fat at the tail head, ribs felt with pressure"
break
case 4:t=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u099a\u09b0\u09cd\u09ac\u09bf\u09b0 \u099a\u09be\u0995\u09be, \u09b9\u09be\u09a1\u09bc \u09b9\u09be\u09a4\u09c7 \u09b2\u09be\u0997\u09c7 \u09a8\u09be":"Patches of fat at the tail head, ribs not felt"
break
default:t=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be \u099a\u09b0\u09cd\u09ac\u09bf\u09a4\u09c7 \u09a2\u09be\u0995\u09be, \u09b9\u09be\u09a1\u09bc \u09a6\u09c7\u0996\u09be \u09af\u09be\u09af\u09bc \u09a8\u09be":"Tail head buried in fat, no bones seen"
break}return t},
q4(a){var t,s,r,q,p,o,n=null,m="farm/cow",l="farm/calf"
switch(a.h(0,"kind")){case"heat":t=$.a?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"In heat"
s=A.b([],u.s)
if(typeof a.h(0,"time")=="string")s.push(A.oO(A.f(a.h(0,"time"))))
r=u.g.a(a.h(0,"signs"))
r=J.a4(r==null?B.h:r)
while(r.j())s.push(A.q8(A.i(r.gm())))
t=new A.v(m,t,B.a.J(s,", "))
break
case"check":t=$.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
switch(a.h(0,"result")){case"pregnant":s=$.a?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"empty":s=$.a?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break
default:s=$.a?"\u09ac\u09cb\u099d\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf":"Not clear"
break}s=new A.v("ui/stethoscope",t,s)
t=s
break
case"lost":t=$.a?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
t=new A.v("ui/warning",t,A.B(a.h(0,"note")))
break
case"calve":t=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved"
s=A.q3(A.i(a.h(0,"ease")))
r=A.o(a.h(0,"alive"))
r=A.w(A.y(r==null?0:r),n)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be \u099c\u09c0\u09ac\u09bf\u09a4"
q=A.i(a.h(0,"alive"))+" alive"
t=new A.v(l,t,B.a.J(A.b([s,$.a?r:q],u.s),", "))
break
case"dry":t=new A.v("farm/milk-can",$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",n)
break
case"wean":t=new A.v(l,$.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",n)
break
case"weight":t="\u0993\u099c\u09a8 "+A.a3(A.e(a.h(0,"g")))
s="Weight "+A.a3(A.e(a.h(0,"g")))
t=$.a?t:s
if(J.n(a.h(0,"guess"),!0))s=$.a?"\u09ab\u09bf\u09a4\u09be\u09af\u09bc, \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995":"By tape, a guess"
else s=n
s=new A.v("farm/weigh",t,s)
t=s
break
case"score":t="\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be "+A.a_(A.e(a.h(0,"x100")),2,n)
s="Body condition "+A.a_(A.e(a.h(0,"x100")),2,n)
t=new A.v(m,$.a?t:s,n)
break
case"udder":t=$.a?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test"
s=A.b([],u.s)
for(p=0;p<4;++p){o=B.J[p]
if(!J.n(a.h(0,o),0))s.push(A.q6(o)+" "+A.ot(A.o(a.h(0,o))))}t=new A.v("farm/drinker",t,B.a.J(s,", "))
break
default:t=new A.v("ui/info",A.l1(A.i(a.h(0,"kind"))),A.B(a.h(0,"reason")))
break}return t},
iG:function iG(a){this.a=a},
j4:function j4(){},
iZ:function iZ(a){this.a=a},
iL:function iL(){},
iM:function iM(a,b){this.a=a
this.b=b},
iO:function iO(){},
j1:function j1(a){this.a=a},
j2:function j2(){},
iI:function iI(){},
j_:function j_(a){this.a=a},
iN:function iN(a){this.a=a},
iS:function iS(){},
iT:function iT(){},
j9:function j9(a){this.a=a},
ja:function ja(a){this.a=a},
j0:function j0(){},
j6:function j6(){},
j7:function j7(a){this.a=a},
j8:function j8(a){this.a=a},
iP:function iP(a){this.a=a},
iQ:function iQ(a){this.a=a},
iR:function iR(){},
iW:function iW(a){this.a=a},
iX:function iX(a,b){this.a=a
this.b=b},
iU:function iU(a){this.a=a},
iY:function iY(a){this.a=a},
iV:function iV(a){this.a=a},
iJ:function iJ(a,b){this.a=a
this.b=b},
qf(a){var t,s,r,q,p,o="weight_g",n=u.P,m=n.a(a.h(0,"figures")),l=A.o(m.h(0,"avg_g")),k=A.B(m.h(0,"avg_on"))
if(l==null||k==null)return null
t=A.b([],u.X)
s=u.g.a(a.h(0,"days"))
s=J.J(s==null?B.h:s,n)
r=s.$ti
s=new A.l(s,s.gk(0),r.i("l<h.E>"))
r=r.i("h.E")
while(s.j()){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,o)!=null)t.push(q)}p=A.af(t,n)
if(p==null||J.n(p.h(0,"on"),k))return null
n=u.t
t=A.b([l-A.e(p.h(0,o)),10],n)
s=A.f(p.h(0,"on"))
n=A.b([B.c.p(A.A(k+"T00:00:00Z").L(A.A(s+"T00:00:00Z")).a,864e8)],n)
return A.D(A.m(t),A.m(n))},
uo(a,b){return b==="gain_x10"?A.qf(a):A.o(u.P.a(a.h(0,"figures")).h(0,b))},
un(b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="sold_g",f=null,e="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09b9\u0993\u09af\u09bc\u09be \u0993\u099c\u09a8",d="Weight sold",c="placed",b="All costs",a="live_g",a0="\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8",a1="Weight in the shed",a2=u.P,a3=a2.a(b1.h(0,"figures")),a4=new A.jg(a3),a5=A.B(a3.h(0,"basis_on")),a6=a4.$1("left"),a7=a4.$1("avg_g"),a8=new A.jb(a5,b1),a9=a4.$1("feed_g"),b0=a8.$1("feed_g")
if(typeof a9!=="number")return a9.a7()
if(typeof b0!=="number")return A.aw(b0)
t=a9-b0
b0=a8.$1("dead")
if(typeof b0!=="number")return A.aw(b0)
a9=a8.$1("culled")
if(typeof a9!=="number")return A.aw(a9)
s=a6+b0+a9
a9=a4.$1(g)
b0=s*a7
if(typeof a9!=="number")return a9.ad()
r=a9+b0
q=A.f(b1.h(0,"placed_on"))
a9=a5==null
p=a9?a4.$1("age_days"):B.c.p(A.A(a5+"T00:00:00Z").L(A.A(q+"T00:00:00Z")).a,864e8)
o=new A.jf()
if(a9)n=""
else{a9=" ("+A.N(a5)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4)"
m=" (until "+A.N(a5)+")"
n=$.a?a9:m}a9=u.cI
m=A.b([],a9)
l=a4.$1(g)
if(typeof l!=="number")return l.W()
if(l>0)m.push(o.$3(e,d,A.a3(a4.$1(g))))
if(s>0&&a7>0)m.push(o.$3("\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8: "+A.w(A.y(s),f)+"\u099f\u09bf \xd7 "+A.w(A.y(a7),f)+" \u0997\u09cd\u09b0\u09be\u09ae","In the shed: "+A.w(A.y(s),f)+" \xd7 "+A.w(A.y(a7),f)+" g",A.a3(b0)))
switch(b2){case"fcr_x100":a2=A.b([o.$3("\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af"+n,"All feed"+n,A.a3(t))],a9)
B.a.B(a2,m)
a2=new A.x(a2,$.a?"\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964 \u09af\u09a4 \u0995\u09ae, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"All feed \xf7 all weight. Lower is better.")
break
case"epef":a2=u.t
b0=A.b([r],a2)
m=a4.$1(c)
if(typeof m!=="number")return m.cK()
l=A.b([m<1?1:a4.$1(c),10],a2)
l=A.a_(A.D(A.m(b0),A.m(l)),2,f)
b0=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
a9=A.b([o.$3("\u09ac\u09c7\u0981\u099a\u09c7 \u09a5\u09be\u0995\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u0993\u099c\u09a8, \u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7","Weight for each bird placed",l+" "+b0),o.$3("\u09ac\u09af\u09bc\u09b8"+n,"Age"+n,A.a2(p))],a9)
if(r>0){b0=A.b([t,100],a2)
a2=A.b([r],a2)
a2=A.D(A.m(b0),A.m(a2))
a2=a2
a2.toString
a9.push(o.$3("\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af","Feed for 1 kg",A.kd("fcr_x100",a2)))}a2=new A.x(a9,$.a?"\u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09b0 \u0993\u099c\u09a8 (\u0995\u09c7\u099c\u09bf) \xd7 \u09e7\u09e6,\u09e6\u09e6\u09e6 \xf7 (\u09ac\u09af\u09bc\u09b8 \xd7 \u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af)\u0964 \u09af\u09a4 \u09ac\u09c7\u09b6\u09bf, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"Weight for each bird placed (kg) \xd7 10,000 \xf7 (age \xd7 feed for 1 kg). Higher is better.")
break
case"death_x10":a2=A.b([o.$3("\u09ae\u09b0\u09c7\u099b\u09c7","Died",A.w(A.y(a4.$1("dead")),f)),o.$3("\u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2","Placed",A.w(A.y(a4.$1(c)),f))],a9)
a2=new A.x(a2,$.a?"\u09ae\u09b0\u09c7\u099b\u09c7 \xf7 \u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2 \xd7 \u09e7\u09e6\u09e6\u0964 \u09ac\u09be\u09a4\u09bf\u09b2 \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"Died \xf7 placed \xd7 100. Culled birds are not in it.")
break
case"gain_x10":a9=A.b([],a9)
b0=u.g.a(b1.h(0,"days"))
a2=J.J(b0==null?B.h:b0,a2)
b0=a2.$ti
m=b0.i("t(h.E)").a(new A.je())
a2=a2.gq(a2)
b0=new A.aI(a2,m,b0.i("aI<h.E>"))
while(b0.j()){m=a2.gm()
l=A.N(A.f(m.h(0,"on")))
m=A.w(A.y(A.e(m.h(0,"weight_g"))),f)
k=$.a?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
a9.push(new A.cy(m+" "+k,l))}a2=new A.x(a9,$.a?"(\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u2212 \u09aa\u09cd\u09b0\u09a5\u09ae \u0993\u099c\u09a8) \xf7 \u09ae\u09be\u099d\u09c7\u09b0 \u09a6\u09bf\u09a8\u0964":"(Last weight \u2212 first weight) \xf7 the days between.")
break
case"cost_per_kg_p":a2=A.b([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.O(a4.$1("cost_p"),f,!0))],a9)
a9=a4.$1(g)
if(typeof a9!=="number")return a9.W()
if(a9>0)a2.push(o.$3(e,d,A.a3(a4.$1(g))))
a9=a4.$1(a)
if(typeof a9!=="number")return a9.W()
if(a9>0)a2.push(o.$3(a0,a1,A.a3(a4.$1(a))))
a2=new A.x(a2,$.a?"\u09ae\u09cb\u099f \u0996\u09b0\u099a \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964":"All costs \xf7 all weight.")
break
default:a2=A.b([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.O(a4.$1("cost_p"),f,!0)),o.$3("\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09a5\u09c7\u0995\u09c7 \u098f\u09b8\u09c7\u099b\u09c7","Came in from sales",A.O(a4.$1("income_p"),f,!0)),o.$3(a0,a1,A.a3(a4.$1(a)))],a9)
a2=new A.x(a2,$.a?"(\u09ae\u09cb\u099f \u0996\u09b0\u099a \u2212 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u099f\u09be\u0995\u09be) \xf7 \u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8\u0964 \u098f\u0996\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09af\u09be \u0996\u09b0\u099a \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac, \u09b8\u09be\u09ae\u09a8\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"(All costs \u2212 money from sales) \xf7 weight in the shed. Costs until now; the feed to come is not in it.")
break}j=a2.a
a9=A.uo(b1,b2)
b0=A.b([],u.o)
for(m=j.length,l=u.N,i=0;i<j.length;j.length===m||(0,A.G)(j),++i){h=j[i]
b0.push(A.q(["what",h.b,"value",h.a],l,l))}return A.q(["value",a9,"lines",b0,"rule",a2.b],l,u.z)},
jg:function jg(a){this.a=a},
jb:function jb(a,b){this.a=a
this.b=b},
jc:function jc(a){this.a=a},
jd:function jd(a){this.a=a},
jf:function jf(){},
je:function je(){},
uB(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.E(a1),c=u.N,b=A.oF(new A.ag(a1,d.i("ag<1>")),c),a=A.E(a2)
b.B(0,new A.ag(a2,a.i("ag<1>")))
t=A.b([],u.dY)
for(s=a0.length,r=0;r<a0.length;a0.length===s||(0,A.G)(a0),++r){q=a0[r]
if(b.ak(0,q.a[0].gaj()))t.push(q)}s=u.s
p=A.b([],s)
for(o=a0.length,r=0;r<a0.length;a0.length===o||(0,A.G)(a0),++r){q=a0[r]
if(!B.a.A(t,q))p.push(q.a[1])}n=new A.jJ(p)
if(t.length===0)return n.$1(B.eu)
m=new A.jL(t)
o=A.b([],u.n)
for(l=t.length,r=0;r<t.length;t.length===l||(0,A.G)(t),++r)o.push(t[r].a[3])
k=m.$3(o,a1,a2)
if(k==null){t=A.b([],s)
for(d=new A.a6(a1,d.i("a6<1,2>")).gq(0),s=u.S;d.j();){p=d.d
j=p.a
if(m.$3(o,A.q([j,p.b],c,s),B.r)==null)t.push(j)}for(d=new A.a6(a2,a.i("a6<1,2>")).gq(0);d.j();){a=d.d
j=a.a
if(m.$3(o,B.r,A.q([j,a.b],c,s))==null)t.push(j)}if(t.length!==0)d=t
else{d=A.Y(b,c)
if(b.a===0)d.push("together")}return n.$1(d)}d=u.S
b=A.M(c,d)
for(a=u.Z,s=A.ep(t,0,a),o=J.a4(s.a),l=s.b,s=new A.aF(o,l,A.E(s).i("aF<1>")),i=J.Q(k);s.j();){h=s.c
h=h>=0?new A.x(l+h,o.gm()):A.ab(A.ae())
b.l(0,h.b.a[1],B.C.cF(i.h(k,h.a)*1e5))}b.bc(0,new A.jB())
s=b.$ti
g=new A.a6(b,s.i("a6<1,2>")).az(0,new A.jC()).a
o=b.h(0,g)
o.toString
b.l(0,g,o+1e5-new A.ah(b,s.i("ah<2>")).D(0,0,new A.jD(),d))
a=A.M(c,a)
for(s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r){q=t[r]
a.l(0,q.a[1],q)}f=new A.jK(b,a)
t=a.$ti.i("ah<2>")
e=new A.bm(new A.C(new A.ah(a,t),t.i("t(p.E)").a(new A.jE(b)),t.i("C<p.E>")),t.i("au<d>(p.E)").a(new A.jF()),t.i("bm<p.E,au<d>>")).az(0,new A.jG())
t=f.$1(new A.jH())
d=A.M(c,d)
for(c=e.gq(e);c.j();){a=c.gm()
d.l(0,a,f.$1(new A.jI(a)))}return new A.cC([B.e_,b,d,t,p])},
uA(a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a6.length,a1=a7.length,a2=2*a1,a3=a0+a2,a4=A.b([],u.gy),a5=A.b([],u.t)
for(t=A.ep(a7,0,u.cs),s=J.a4(t.a),r=t.b,t=new A.aF(s,r,A.E(t).i("aF<1>")),q=a0+a1,p=a3+1,o=u.i;t.j();){n=t.c
n=n>=0?new A.x(r+n,s.gm()):A.ab(A.ae())
m=n.a
l=n.b
k=l.a
j=l.b
n=J.aU(k)
i=n.D(k,Math.abs(j),new A.jx(),o)
h=j<0?-1:1
g=h/(i===0?1:i)
f=A.b_(p,0,!1,o)
for(e=0;e<a0;++e)B.a.l(f,e,n.h(k,e)*g)
if(!l.c){n=g<0?-1:1
B.a.l(f,a0+m,n)}n=q+m
B.a.l(f,n,1)
B.a.l(f,a3,j*g)
B.a.n(a4,f)
B.a.n(a5,n)}d=new A.jA(a1,a5,a4,a3)
t=A.Y(A.b_(q,0,!1,o),o)
B.a.B(t,A.b_(a1,1,!1,o))
d.$2(t,q)
t=new A.jz(a1,a5,a0,a4,a3).$0()
if(typeof t!=="number")return t.W()
if(t>1e-7)return null
for(m=0;m<a1;++m){if(!(m<a5.length))return A.j(a5,m)
if(a5[m]<q)continue
for(t=a4.length,e=0;e<q;++e){if(!(m<t))return A.j(a4,m)
s=a4[m]
if(!(e<s.length))return A.j(s,e)
if(Math.abs(s[e])>1e-7){A.qq(a4,m,e)
B.a.l(a5,m,e)
break}}}c=B.a.D(a6,1,new A.jy(),o)
t=A.b([],u.n)
for(s=a6.length,b=0;b<a6.length;a6.length===s||(0,A.G)(a6),++b)t.push(a6[b]/c)
B.a.B(t,A.b_(a2,0,!1,o))
d.$2(t,q)
a=A.b_(a0,0,!1,o)
for(m=0;m<a1;++m){if(!(m<a5.length))return A.j(a5,m)
a2=a5[m]
if(a2<a0){if(!(m<a4.length))return A.j(a4,m)
t=a4[m]
if(!(a3<t.length))return A.j(t,a3)
B.a.l(a,a2,t[a3])}}return a},
qq(a,b,c){var t,s,r,q,p,o,n
if(!(b>=0&&b<a.length))return A.j(a,b)
t=a[b]
if(!(c>=0&&c<t.length))return A.j(t,c)
s=t[c]
r=0
for(;;){t=a.length
if(!(b<t))return A.j(a,b)
q=a[b]
if(!(r<q.length))break
B.a.l(q,r,q[r]/s);++r}for(p=0;p<t;++p){if(!(p<t))return A.j(a,p)
q=a[p]
if(!(c<q.length))return A.j(q,c)
o=q[c]
if(p===b||o===0)continue
r=0
for(;;){t=a.length
if(!(p<t))return A.j(a,p)
q=a[p]
if(!(r<q.length))break
n=q[r]
if(!(b<t))return A.j(a,b)
t=a[b]
if(!(r<t.length))return A.j(t,r)
B.a.l(q,r,n-o*t[r]);++r}}},
jJ:function jJ(a){this.a=a},
jL:function jL(a){this.a=a},
jP:function jP(a,b){this.a=a
this.b=b},
jM:function jM(a){this.a=a},
jN:function jN(a){this.a=a},
jO:function jO(a){this.a=a},
jB:function jB(){},
jC:function jC(){},
jD:function jD(){},
jK:function jK(a,b){this.a=a
this.b=b},
jE:function jE(a){this.a=a},
jF:function jF(){},
jG:function jG(){},
jH:function jH(){},
jI:function jI(a){this.a=a},
jx:function jx(){},
jA:function jA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jz:function jz(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jy:function jy(){},
aZ(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
vC(a){var t,s,r,q=u.P,p=A.Y(A.vv(a),q)
B.a.B(p,A.vx(a))
B.a.B(p,A.vw(a))
B.a.B(p,A.vA(a))
B.a.B(p,A.vB(a))
B.a.B(p,A.vy(a))
B.a.bc(p,new A.lr())
B.a.K(p,new A.ls())
t=u.S
s=A.bp(p,0,A.f7(5,"count",t),A.V(p).c).ar(0)
r=A.vz(a)
B.a.K(r,new A.lt())
p=B.a.D(p,0,new A.lu(),t)
q=A.Y(s,q)
B.a.B(q,A.bp(r,0,A.f7(5-s.length,"count",t),A.V(r).c))
return A.q(["loss_p",p,"lines",q],u.N,u.z)},
ln(a,b,c,d,e,f,g){return A.q(["key",a,"to",b,"id",c,"icon",d,"title",e,"under",f,"loss_p",g],u.N,u.z)},
vv(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=A.T(A.f(a2.h(0,"today")),-6),a1=A.b([],u.X)
for(t=A.aZ(a2.h(0,"batches")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.t,q=u.N,p=u.z,o=u.P,n=u.S,m=u.g,s=s.i("h.E");t.j();){l=t.d
if(l==null)l=s.a(l)
k=o.a(l.h(0,"figures"))
j=A.e(k.h(0,"placed"))
i=A.o(k.h(0,"lay_from")==null?k.h(0,"cost_p"):k.h(0,"rear_p"))
if(i==null||i<=0||j<=0)continue
h=m.a(l.h(0,"days"))
h=J.J(h==null?B.h:h,o)
g=h.$ti
f=new A.C(h,g.i("t(h.E)").a(new A.ll(a0)),g.i("C<h.E>")).D(0,0,new A.lm(),n)
if(f===0)continue
h=A.b([i],r)
g=A.b([j],r)
e=A.D(A.m(h),A.m(g))
g=A.i(l.h(0,"id"))
h=A.f(l.h(0,"id"))
d=A.i(l.h(0,"name"))+": \u09ed \u09a6\u09bf\u09a8\u09c7 "+A.w(A.y(f),a)+"\u099f\u09bf \u0997\u09c7\u099b\u09c7"
l=A.i(l.h(0,"name"))+": "+A.w(A.y(f),a)+" lost in 7 days"
if($.a)l=d
d="\u09aa\u09cd\u09b0\u09a4\u09bf\u099f\u09bf\u09b0 \u09aa\u09c7\u099b\u09a8\u09c7 \u0997\u09c7\u099b\u09c7 "+A.O(e,a,!0)
c="Each had cost "+A.O(e,a,!0)
d=$.a?d:c
c=A.b([i,f],r)
b=A.b([j],r)
B.a.n(a1,A.q(["key","deaths:"+g,"to","batch","id",h,"icon","farm/heap","title",l,"under",d,"loss_p",A.D(A.m(c),A.m(b))],q,p))}return a1},
vx(a){var t,s,r,q,p,o,n=null,m=A.qa(a),l=A.ox(a)
if(m.length===0||l==null)return B.m
t=B.a.D(m,0,new A.lp(),u.S)
s=m.length===1
r=s?"animal":"herd"
s=s?A.f(B.a.gF(m).h(0,"id")):n
q=m.length
if(q===1){q=A.i(B.a.gF(m).h(0,"name"))+"-\u098f\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a8\u09bf\u09a4\u09c7 \u09a6\u09c7\u09b0\u09bf \u09b9\u099a\u09cd\u099b\u09c7"
p=A.i(B.a.gF(m).h(0,"name"))+" is late to be in calf"
q=$.a?q:p}else{q=A.w(A.y(q),n)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a8\u09bf\u09a4\u09c7 \u09a6\u09c7\u09b0\u09bf"
p=""+m.length+" cows are late to be in calf"
q=$.a?q:p}p="\u098f\u0987 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7 "+A.a2(t)+", \u09a6\u09bf\u09a8\u09c7 "+A.O(A.e(l.h(0,"p")),n,!0)
o=A.a2(t)+" this week, "+A.O(A.e(l.h(0,"p")),n,!0)+" a day"
p=$.a?p:o
return A.b([A.ln("open",r,s,"farm/cow",q,p,t*A.e(l.h(0,"p")))],u.X)},
vw(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="milk",e=A.o(a.h(0,"milk_price_p")),d=A.f(a.h(0,"today"))
if(e==null)return B.m
t=u.N
s=u.S
r=A.M(t,s)
q=A.M(t,s)
p=A.ex(t)
o=A.ex(t)
for(t=A.aZ(a.h(0,f)),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),n=u.f,m=d+"T00:00:00Z",s=s.i("h.E");t.j();){l=t.d
if(l==null)l=s.a(l)
k=A.f(l.h(0,"on"))
j=A.A(m)
k=A.A(k+"T00:00:00Z")
i=B.c.p(j.b-k.b+1000*(j.a-k.a),864e8)
if(!n.b(l.h(0,"cows"))||i<1||i>14)continue
k=i<=7
j=k?p:o
j.n(0,A.i(l.h(0,"on"))+A.i(l.h(0,"session")))
h=k?r:q
n.a(l.h(0,"cows")).U(0,new A.lo(h))}t=p.a
if(t===0||t!==o.a)return B.m
for(t=r.$ti.i("ag<1>"),s=t.i("t(p.E)").a(q.gaj()),n=new A.ag(r,t).gq(0),t=new A.aI(n,s,t.i("aI<p.E>")),g=0;t.j();){s=n.gm()
m=q.h(0,s)
m.toString
s=r.h(0,s)
s.toString
g+=m-s}t="\u09a6\u09c1\u09a7 \u0995\u09ae\u09c7\u099b\u09c7 "+A.aA(g)
s=A.aA(g)+" less milk"
n=$.a
t=n?t:s
s=n?"\u0986\u0997\u09c7\u09b0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09a4\u09c1\u09b2\u09a8\u09be\u09af\u09bc, \u098f\u0995\u0987 \u0997\u09be\u09ad\u09c0\u09a4\u09c7":"Against the 7 days before, in the same cows"
n=g<0?0:g
m=u.t
n=A.b([n,e],m)
m=A.b([1000],m)
return A.b([A.ln(f,f,null,"farm/milk-can",t,s,A.D(A.m(n),A.m(m)))],u.X)},
vA(a){var t,s,r,q,p,o,n=A.o(a.h(0,"milk_price_p"))
if(n==null)return B.m
t=A.qd(a,7)
s=A.e(t.h(0,"wasted"))+A.e(t.h(0,"held"))
r=A.aA(s)+" \u09a6\u09c1\u09a7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf"
q=A.aA(s)+" of milk could not be sold"
p=$.a
r=p?r:q
q=p?"\u09ed \u09a6\u09bf\u09a8\u09c7 \u09a8\u09b7\u09cd\u099f \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09ac\u09be \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u099c\u09a8\u09cd\u09af \u09ab\u09c7\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Spoiled or thrown away for a medicine in 7 days"
p=u.t
o=A.b([s,n],p)
p=A.b([1000],p)
return A.b([A.ln("thrown","milk",null,"ui/drop",r,q,A.D(A.m(o),A.m(p)))],u.X)},
vB(a){var t,s,r,q,p,o,n,m,l=u.X,k=A.b([],l)
for(t=A.qb(a),s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r){q=t[r]
p=A.o(q.h(0,"profit_p"))
if((p==null?0:p)<0)k.push(q)}if(k.length===0)return B.m
o=B.a.D(k,0,new A.lq(),u.S)
t=k.length===1
s=t?"animal":"milk"
t=t?A.f(B.a.gF(k).h(0,"id")):null
p=k.length
if(p===1){p=A.i(B.a.gF(k).h(0,"name"))+"-\u098f\u09b0 \u09a6\u09c1\u09a7\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0993\u09a0\u09c7 \u09a8\u09be"
k="The milk of "+A.i(B.a.gF(k).h(0,"name"))+" does not pay her feed"
n=$.a
if(n)k=p
p=n}else{p=A.w(A.y(p),null)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0\u09b0 \u09a6\u09c1\u09a7\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0993\u09a0\u09c7 \u09a8\u09be"
k="The milk of "+k.length+" cows does not pay their feed"
n=$.a
if(n)k=p
p=n}p=p?"\u09b6\u09c7\u09b7 \u09e9\u09e6 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09a5\u09c7\u0995\u09c7 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ad\u09be\u0997":"Seven days of the last 30"
n=u.t
m=A.b([o,7],n)
n=A.b([30],n)
return A.b([A.ln("unpaid",s,t,"ui/scales",k,p,A.D(A.m(m),A.m(n)))],l)},
vy(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="name",b=A.f(a0.h(0,"today")),a=A.b([],u.X)
for(t=A.aZ(a0.h(0,"items")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.t,q=u.N,p=u.z,o=b+"T00:00:00Z",s=s.i("h.E");t.j();){n=t.d
if(n==null)n=s.a(n)
m=A.B(n.h(0,"expires_on"))
l=A.e(n.h(0,"in_store"))
k=A.o(n.h(0,"price_p"))
j=!0
if(m!=null)if(k!=null)if(l>0){j=B.e.v(A.A(o).H(2592e9).G(),0,10)
if(m===j)j=0
else j=m<j?-1:1
j=j>0}if(j)continue
j=A.A(m+"T00:00:00Z")
i=A.A(o)
h=B.c.p(j.b-i.b+1000*(j.a-i.a),864e8)
i=A.o(n.h(0,"use_per_day"))
j=i==null?0:i
i=h<0
g=j*(i?0:h)
if(l<=g)continue
j=A.i(n.h(0,"id"))
f=A.f(n.h(0,"id"))
if(i){e=A.i(n.h(0,c))+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7"
n=A.i(n.h(0,c))+" has expired"
if($.a)n=e}else{e=A.i(n.h(0,c))+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7 \u09b9\u099a\u09cd\u099b\u09c7"
n=A.i(n.h(0,c))+" is about to expire"
if($.a)n=e}if(i){i=A.N(m)+"-\u098f \u09b6\u09c7\u09b7 \u09b9\u09af\u09bc\u09c7\u099b\u09c7"
e="It expired on "+A.N(m)
i=$.a?i:e}else{i=A.N(m)+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09af\u09be \u09b6\u09c7\u09b7 \u09b9\u09ac\u09c7 \u09a8\u09be"
e="What will not be used by "+A.N(m)
i=$.a?i:e}e=A.b([l-g,k],r)
d=A.b([1000],r)
B.a.n(a,A.q(["key","spoils:"+j,"to","store","id",f,"icon","ui/hourglass","title",n,"under",i,"loss_p",A.D(A.m(e),A.m(d))],q,p))}return a},
vz(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.b([],u.X)
for(t=A.aZ(a.h(0,"parties")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E"),q=u.N,p=u.z;t.j();){o=t.d
if(o==null)o=s.a(o)
n=o.h(0,"age")
if(r.b(n)){m=A.o(n.h(0,"to60"))
if(m==null)m=0
l=A.o(n.h(0,"to90"))
if(l==null)l=0
k=A.o(n.h(0,"over90"))
if(k==null)k=0
j=m+l+k
i=A.B(n.h(0,"oldestOn"))
if(j<=0||i==null)continue
m=A.i(o.h(0,"id"))
l=A.f(o.h(0,"id"))
k=A.i(o.h(0,"name"))+"-\u098f\u09b0 \u0995\u09be\u099b\u09c7 \u099f\u09be\u0995\u09be \u0986\u099f\u0995\u09c7 \u0986\u099b\u09c7"
o="Money waits with "+A.i(o.h(0,"name"))
if($.a)o=k
k="\u09e9\u09e6 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ac\u09c7\u09b6\u09bf \u09aa\u09c1\u09b0\u09cb\u09a8\u09cb \u09ac\u09be\u0995\u09bf, \u09b8\u09ac\u099a\u09c7\u09af\u09bc\u09c7 \u09aa\u09c1\u09b0\u09cb\u09a8\u09cb\u099f\u09bf "+A.N(i)+"-\u098f\u09b0"
h="Older than 30 days, the oldest from "+A.N(i)
k=$.a?k:h
k=A.q(["key","stuck:"+m,"to","party","id",l,"icon","ui/hand-coins","title",o,"under",k,"loss_p",0],q,p)
o=A.aM(q,p)
o.B(0,k)
o.l(0,"stuck_p",j)
B.a.n(g,o)}}return g},
vG(a){var t,s,r,q,p=A.b([],u.X)
for(t=A.aZ(a.h(0,"batches")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.P,s=s.i("h.E");t.j();){q=t.d
if(q==null)q=s.a(q)
if(A.e(r.a(q.h(0,"figures")).h(0,"left"))>0)p.push(r.a(q.h(0,"figures")).h(0,"lay_from")==null?A.vE(a,q):A.vD(a,q))}t=A.aZ(a.h(0,"animals"))
if(t.Y(t,new A.lC()))p.push(A.vF(a))
return p},
vE(a,b){var t,s,r,q,p,o,n,m,l,k="age_days",j=u.P,i=j.a(b.h(0,"figures")),h=A.ql(a,b),g=A.e(i.h(0,"left")),f=u.t,e=A.b([],f)
for(t=A.aZ(a.h(0,"past")),s=t.$ti,r=s.i("C<h.E>"),r=A.oV(new A.C(t,s.i("t(h.E)").a(new A.ly(b)),r),5,r.i("p.E")),s=r.a,r=new A.c6(s.gq(s),r.b,A.E(r).i("c6<1>"));r.j();)e.push(A.e(j.a(r.gm().h(0,"figures")).h(0,k)))
if(e.length===0)q=null
else{j=A.b([B.a.D(e,0,new A.lz(),u.S)],f)
e=A.b([e.length],f)
q=A.D(A.m(j),A.m(e))}p=q==null||q<A.e(i.h(0,k))?0:q-A.e(i.h(0,k))
o=A.o(h.h(0,"avg_g"))
n=A.o(h.h(0,"gain_g"))
m=A.o(h.h(0,"feed_g"))
j=A.b([g,1e5-A.e(h.h(0,"death_100k"))*p],f)
f=A.b([1e5],f)
l=A.D(A.m(j),A.m(f))
f=b.h(0,"id")
j=b.h(0,"name")
e=i.h(0,"income_p")
t=i.h(0,"cost_p")
if(o!=null)s=n==null&&p>0
else s=!0
if(s)s=null
else s=l*(o+(n==null?0:n)*p)
if(p===0)r=0
else r=m==null?null:g*m*p
return A.q(["id",f,"what","meat","name",j,"days",p,"got_p",e,"spent_p",t,"qty",s,"feed_g",r,"feed_price_p",h.h(0,"feed_price_p"),"price_p",null],u.N,u.z)},
vD(a,b){var t,s,r,q,p,o="feed_g",n=A.T(A.f(a.h(0,"today")),-29),m=A.aZ(b.h(0,"days")),l=m.$ti,k=l.i("C<h.E>"),j=A.Y(new A.C(m,l.i("t(h.E)").a(new A.lv(n)),k),k.i("p.E"))
m=new A.lw(j)
l=b.h(0,"id")
k=b.h(0,"name")
t=m.$1("other_p")
s=m.$1("eggs")
if(typeof s!=="number")return s.ae()
r=m.$1(o)
q=m.$1(o)
if(typeof q!=="number")return q.W()
if(q>0){q=m.$1("feed_p")
if(typeof q!=="number")return q.W()
q=q>0}else q=!1
if(q){q=u.t
p=A.b([m.$1("feed_p"),1000],q)
q=A.b([m.$1(o)],q)
q=A.D(A.m(p),A.m(q))
m=q}else m=null
return A.q(["id",l,"what","eggs","name",k,"days",30,"got_p",0,"spent_p",t,"qty",s*1000,"feed_g",r,"feed_price_p",m,"price_p",null],u.N,u.z)},
vF(a){var t,s,r,q,p,o=A.b([],u.dm)
for(t=A.aZ(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E");t.j();){q=t.d
p=(q==null?s.a(q):q).h(0,"month")
if(r.b(p))o.push(p)}o=new A.lA(o)
t=$.a?"\u09a6\u09c1\u09a7":"Milk"
s=o.$1("other_p")
r=o.$1("feed_p")
if(typeof s!=="number")return s.ad()
if(typeof r!=="number")return A.aw(r)
return A.q(["id","milk","what","milk","name",t,"days",30,"got_p",0,"spent_p",s+r,"qty",o.$1("ml"),"feed_g",null,"feed_price_p",0,"price_p",a.h(0,"milk_price_p")],u.N,u.z)},
vH(a,b,c,d){var t,s,r,q,p,o,n,m=A.o(a.h(0,"qty")),l=A.o(a.h(0,"feed_g")),k=A.o(a.h(0,"price_p")),j=A.o(a.h(0,"feed_price_p")),i=A.o(a.h(0,"got_p")),h=A.o(a.h(0,"spent_p"))
if(m==null||l==null||k==null||j==null||i==null||h==null)return null
t=u.t
s=A.b([m,k],t)
r=A.b([1000],t)
r=A.D(A.m(s),A.m(r))
s=A.b([l,j],t)
q=A.b([1000],t)
p=i-h+r-A.D(A.m(s),A.m(q))
q=new A.lD(p,l,b,m)
o=q.$2(c,d)
if(m<=0)t=null
else{s=A.b([q.$2(c,0),1000],t)
t=A.b([m],t)
n=k-A.D(A.m(s),A.m(t))
t=n<0?null:n}return A.q(["base_p",p,"profit_p",o,"change_p",o-p,"floor_p",t],u.N,u.z)},
v3(a){var t,s=A.b7(B.e.v(a,5,7))
A:{if(11===s||12===s||1===s||2===s){t="winter"
break A}if(s>=3&&s<=5){t="summer"
break A}t="rains"
break A}return t},
oP(a){var t
switch(a){case"winter":t=$.a?"\u09b6\u09c0\u09a4":"Winter"
break
case"summer":t=$.a?"\u0997\u09b0\u09ae":"Hot season"
break
default:t=$.a?"\u09ac\u09b0\u09cd\u09b7\u09be":"Rains"
break}return t},
v2(a){var t
switch(a){case"winter":t="ui/snowflake"
break
case"summer":t="ui/sun"
break
default:t="ui/cloud-rain"
break}return t},
v1(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="title",d="place_on",c="due_on",b=A.f(a2.h(0,"today")),a=A.T(b,a3),a0=A.b7(B.e.v(b,0,4)),a1=A.b([],u.X)
for(t=A.pq(b),s=t.length,r=u.N,q=u.z,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
n=A.f(o.h(0,"on"))
if(n===a)n=0
else n=n<a?-1:1
if(n<=0)a1.push(A.q(["on",o.h(0,"on"),"what","feast","title",o.h(0,"name"),"icon","ui/moon-stars"],r,q))}for(t=a0+1,m=a0;m<=t;++m)for(s=""+m+"-",p=0;p<3;++p){n=B.d8[p]
l=n.b
k=s+n.a
n=!1
if(k===b)j=0
else j=k<b?-1:1
if(j>0){if(k===a)n=0
else n=k<a?-1:1
n=n<=0}if(n){n=A.oP(l)+" \u09b6\u09c1\u09b0\u09c1"
j=A.oP(l)+" begins"
n=$.a?n:j
a1.push(A.q(["on",k,"what","season","title",n,"icon",A.v2(l)],r,q))}}for(t=A.aZ(a2.h(0,"plans")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){n=t.d
if(n==null)n=s.a(n)
j=A.f(n.h(0,d))
if(j===a)j=0
else j=j<a?-1:1
if(j<=0){j=n.h(0,d)
i=A.w(A.y(A.e(n.h(0,"birds"))),null)
h=n.h(0,e)==null?"":", "+A.i(n.h(0,e))
h=i+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be"+h
i=A.i(n.h(0,"birds"))
n=n.h(0,e)==null?"":", "+A.i(n.h(0,e))
n="Place "+i+" chicks"+n
a1.push(A.q(["on",j,"what","plan","icon","farm/chick","title",$.a?h:n],r,q))}}for(t=A.aZ(a2.h(0,"vaccinations")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){n=t.d
if(n==null)n=s.a(n)
j=!1
if(J.n(n.h(0,"state"),"due")){i=A.f(n.h(0,c))
if(i===b)i=0
else i=i<b?-1:1
if(i>=0){j=A.f(n.h(0,c))
if(j===a)j=0
else j=j<a?-1:1
j=j<=0}}if(j)a1.push(A.q(["on",n.h(0,c),"what","vaccine","icon","farm/syringe","title",A.i(n.h(0,"name"))],r,q))}for(t=A.aZ(a2.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){n=t.d
if(n==null)n=s.a(n)
g=A.oz(a2,n).h(0,"calving_on")
j=!1
if(typeof g=="string"){if(g===b)i=0
else i=g<b?-1:1
if(i>=0){if(g===a)j=0
else j=g<a?-1:1
j=j<=0}f=g}else f=null
if(j){j=A.bd(n)+"-\u098f\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09b9\u0993\u09af\u09bc\u09be\u09b0 \u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8"
n=A.bd(n)+" is due to calve"
a1.push(A.q(["on",f,"what","calving","icon","farm/calf","title",$.a?j:n],r,q))}}B.a.K(a1,new A.ki())
return a1},
v4(a){var t,s,r,q,p=A.T(A.f(a.h(0,"today")),-365),o=A.b([],u.X)
for(t=A.aZ(a.h(0,"past")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.f(r.h(0,"placed_on"))
if(q===p)q=0
else q=q<p?-1:1
if(q<=0){q=A.f(r.h(0,"closed_on"))
if(q===p)q=0
else q=q<p?-1:1
q=q>=0}else q=!1
if(q)o.push(r)}return o},
lr:function lr(){},
ls:function ls(){},
lt:function lt(){},
lu:function lu(){},
ll:function ll(a){this.a=a},
lm:function lm(){},
lp:function lp(){},
lo:function lo(a){this.a=a},
lq:function lq(){},
lC:function lC(){},
ly:function ly(a){this.a=a},
lz:function lz(){},
lv:function lv(a){this.a=a},
lw:function lw(a){this.a=a},
lx:function lx(a){this.a=a},
lA:function lA(a){this.a=a},
lB:function lB(a){this.a=a},
lD:function lD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ki:function ki(){},
cv(a,b,c){var t,s,r=u.g.a(a.h(0,b))
if(r==null)r=B.h
t=u.P
r=J.J(r,t)
s=r.$ti
return A.af(new A.C(r,s.i("t(h.E)").a(new A.l3(c)),s.i("C<h.E>")),t)},
oW(a,b){var t,s,r,q="name",p=b.h(0,"about")
if(p==null)return null
t=A.cv(a,"batches",p)
if(t!=null){s=A.cv(a,"units",t.h(0,"unit_id"))
s=s==null?null:s.h(0,q)
return A.i(s==null?t.h(0,q):s)}r=A.iK(a,p)
if(r!=null)return A.bd(r)
s=A.cv(a,"units",p)
if(s==null)s=A.cv(a,"items",p)
if(s==null)s=A.cv(a,"parties",p)
if(s==null)s=A.cv(a,"clients",p)
return A.B(s==null?null:s.h(0,q))},
bd(a){var t,s,r="born_on",q=a.h(0,"name"),p=a.h(0,"tag")
A:{if(typeof q=="string"){t=q
break A}if(typeof p=="string"){t="\u099f\u09cd\u09af\u09be\u0997 "+p
s="Tag "+p
t=$.a?t:s
break A}if(a.h(0,r)==null)t=A.l1(A.i(a.h(0,"state")))
else{t=A.N(A.i(a.h(0,r)))+"-\u098f\u09b0 \u09ac\u09be\u099b\u09c1\u09b0"
s="Calf of "+A.N(A.i(a.h(0,r)))
t=$.a?t:s}break A}return t},
vr(a,b){var t,s,r,q,p
switch(a){case"dead":t="\u098f\u0995 \u09a6\u09bf\u09a8\u09c7 "+A.w(A.y(b),null)+"\u099f\u09bf \u09ae\u09b0\u09c7\u099b\u09c7"
s=A.w(A.y(b),null)+" died in one day"
t=$.a?t:s
break
case"water_high":t=$.a?"\u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a4\u09c1\u09b2\u09a8\u09be\u09af\u09bc \u09aa\u09be\u09a8\u09bf \u09ac\u09c7\u09b6\u09bf":"much water for the feed"
break
default:t=B.f8.h(0,a)
if(t==null)t="\u09a1\u09bf\u09ae"
s=-b
r=u.t
q=A.b([s],r)
p=A.b([10],r)
p=t+" "+A.w(A.y(A.D(A.m(q),A.m(p))),null)+"% \u0995\u09ae"
s=A.b([s],r)
r=A.b([10],r)
r=a+" down "+A.D(A.m(s),A.m(r))+"%"
t=$.a?p:r
break}return t},
qO(a){var t
switch(a){case"starter":t=$.a?"\u09b8\u09cd\u099f\u09be\u09b0\u09cd\u099f\u09be\u09b0":"starter"
break
case"grower":t=$.a?"\u0997\u09cd\u09b0\u09cb\u09af\u09bc\u09be\u09b0":"grower"
break
case"finisher":t=$.a?"\u09ab\u09bf\u09a8\u09bf\u09b6\u09be\u09b0":"finisher"
break
case"layer":t=$.a?"\u09b2\u09c7\u09af\u09bc\u09be\u09b0":"layer"
break
case"milk":t=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u0997\u09be\u09ad\u09c0\u09b0":"milk"
break
default:t=$.a?"\u0985\u09a8\u09cd\u09af":"other"
break}return t},
qN(a){var t,s
A:{if(a>0){t="\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u0986\u09b0 "+A.a2(a)
s=A.a2(a)+" to calving"
t=$.a?t:s
break A}if(0===a){t=$.a?"\u0986\u099c \u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8":"she is due today"
break A}t=-a
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.a2(t)+" \u0986\u0997\u09c7 \u0997\u09c7\u099b\u09c7, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8"
t=A.a2(t)+" over, tell the vet"
if($.a)t=s
break A}return t},
l4(a6,a7){var t,s,r,q,p,o,n,m=null,l="ui/note-pencil",k="due_on",j="farm/chick",i="on",h="title",g="farm/milk-can",f="farm/calf",e="ui/warning",d="what",c="farm/feed-sack",b="farm/vial",a="until",a0="ui/truck",a1="ui/thermometer-simple",a2="today",a3=A.o(a7.h(0,"n")),a4=A.oW(a6,a7),a5=new A.l5()
switch(a7.h(0,"kind")){case"daily":t=new A.v(l,a5.$2($.a?"\u0986\u099c\u0995\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09bf\u0996\u09c1\u09a8":"write today",a4),m)
break
case"missing":t=a3===1
if(t){s=A.N(A.f(a7.h(0,k)))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.N(A.f(a7.h(0,k)))+" is not written"
s=$.a?s:r}else{a3.toString
s=A.w(A.y(a3),m)+" \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.a2(a3)+" not written"
s=$.a?s:r}s=a5.$2(s,a4)
if(t)t=m
else{t=A.N(A.f(a7.h(0,k)))+" \u09a5\u09c7\u0995\u09c7"
r="since "+A.N(A.f(a7.h(0,k)))
t=$.a?t:r}t=new A.v("ui/calendar-blank",s,t)
break
case"weigh":t=new A.v("farm/weigh",a5.$2($.a?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8":"time to weigh",a4),m)
break
case"widen":t=new A.v("farm/brooder",a5.$2($.a?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0\u09c7\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u09ac\u09be\u09a1\u09bc\u09be\u09a8":"widen the brooder",a4),m)
break
case"light":t=a3==null
s="\u0986\u099c \u09a5\u09c7\u0995\u09c7 \u0986\u09b2\u09cb "+A.oo(t?0:a3)
r=A.oo(t?0:a3)+" of light from today"
t=a5.$2($.a?s:r,a4)
t=new A.v("farm/light",t,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u0986\u09b2\u09cb\u09b0 \u09b8\u09c2\u099a\u09bf \u09a5\u09c7\u0995\u09c7":"from your light plan")
break
case"rest":t=new A.v("farm/shed",a5.$2($.a?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7, \u09b6\u09c7\u09a1 \u09a4\u09c8\u09b0\u09bf \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"it has rested, see if it is ready",a4),m)
break
case"book":a3.toString
t="\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ac\u09c1\u0995\u09bf\u0982 \u09a6\u09bf\u09a8: "+A.w(A.y(a3),m)+"\u099f\u09bf"
s="Order the chicks: "+A.w(A.y(a3),m)
t=$.a?t:s
s="\u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8 "+A.N(A.i(a7.h(0,i)))
r="to come on "+A.N(A.i(a7.h(0,i)))
t=new A.v(j,t,$.a?s:r)
break
case"place":a3.toString
t="\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.w(A.y(a3),m)+"\u099f\u09bf"
s="day of the planned chicks: "+A.w(A.y(a3),m)
t=new A.v(j,a5.$2($.a?t:s,a4),m)
break
case"candle":a3.toString
t="\u09a1\u09bf\u09ae \u0986\u09b2\u09cb\u09af\u09bc \u09a7\u09b0\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: "+A.w(A.y(a3),m)+"\u099f\u09bf"
s="Look through the eggs: "+A.w(A.y(a3),m)
t=$.a?t:s
t=new A.v("farm/candle-egg",t,A.B(a7.h(0,h)))
break
case"hatch":a3.toString
t="\u0986\u099c \u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09cb\u099f\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.w(A.y(a3),m)+"\u099f\u09bf \u09a1\u09bf\u09ae"
s="Day of hatching: "+A.w(A.y(a3),m)+" eggs"
t=$.a?t:s
t=new A.v("farm/hatch",t,A.B(a7.h(0,h)))
break
case"milk":if(J.n(a7.h(0,"task"),"milk:am"))t=$.a?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the morning milk"
else t=$.a?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the evening milk"
a3.toString
s=A.w(A.y(a3),m)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0 \u09a6\u09c1\u09a7\u09c7"
r=a3===1?"1 cow in milk":A.w(A.y(a3),m)+" cows in milk"
t=new A.v(g,t,$.a?s:r)
break
case"heat":t=a5.$2($.a?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"watch for heat",a4)
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.N(A.i(a7.h(0,i)))
r="expected on "+A.N(A.i(a7.h(0,i)))
t=new A.v("farm/cow",t,$.a?s:r)
break
case"return":t=a5.$2($.a?"\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 \u09ab\u09bf\u09b0\u09c7 \u0997\u09b0\u09ae \u09b9\u09b2\u09cb \u0995\u09bf?":"did she come back into heat?",a4)
t=new A.v("farm/semen-straw",t,$.a?"\u09b8\u0995\u09be\u09b2-\u09ac\u09bf\u0995\u09be\u09b2 \u09a6\u09c7\u0996\u09c1\u09a8":"look in the morning and evening")
break
case"pregnancy":t=a5.$2($.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be\u09b0 \u09b8\u09ae\u09af\u09bc":"time for the pregnancy test",a4)
a3.toString
s="\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 "+A.a2(a3)
r=A.a2(a3)+" after the service"
t=new A.v("ui/stethoscope",t,$.a?s:r)
break
case"dry":t=a5.$2($.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc":"time to dry her off",a4)
a3.toString
t=new A.v(g,t,A.qN(a3))
break
case"calve":t=a5.$2($.a?"\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09aa\u09cd\u09b0\u09b8\u09cd\u09a4\u09c1\u09a4\u09bf \u09a8\u09bf\u09a8":"make ready for calving",a4)
a3.toString
t=new A.v(f,t,A.qN(a3))
break
case"placenta":t=a5.$2($.a?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7 \u0995\u09bf?":"is the afterbirth out?",a4)
t=new A.v(e,t,$.a?"\u09e8\u09ea \u0998\u09a3\u09cd\u099f\u09be\u09af\u09bc \u09a8\u09be \u09aa\u09a1\u09bc\u09b2\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a1\u09be\u0995\u09c1\u09a8":"call the vet if it is not out after 24 hours")
break
case"calf":t=A.b([],u.s)
s=u.j
if(J.b8(s.a(a7.h(0,d)),"colostrum"))t.push($.a?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7":"first milk")
if(J.b8(s.a(a7.h(0,d)),"navel"))t.push($.a?"\u09a8\u09be\u09ad\u09bf\u09b0 \u09af\u09a4\u09cd\u09a8":"care of the navel")
t=a5.$2(B.a.J(t,$.a?" \u0993 ":" and "),a4)
t=new A.v(f,t,$.a?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be\u099b\u09c1\u09b0, \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"newborn, write it when it is done")
break
case"wean":t=a5.$2($.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb\u09b0 \u09ac\u09af\u09bc\u09b8 \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"old enough to wean",a4)
a3.toString
s="\u09ac\u09af\u09bc\u09b8 "+A.a2(a3)
r=A.a2(a3)+" old"
t=new A.v(f,t,$.a?s:r)
break
case"milk_drop":a3.toString
t="\u09a6\u09c1\u09a7 "+A.w(A.y(a3),m)+"% \u0995\u09ae\u09c7\u099b\u09c7"
s="milk is down by "+A.w(A.y(a3),m)+"%"
t=a5.$2($.a?t:s,a4)
t=new A.v("ui/trend-down",t,$.a?"\u0997\u09be\u09ad\u09c0\u099f\u09bf\u0995\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: \u0996\u09be\u0993\u09af\u09bc\u09be, \u09aa\u09be\u09a8\u09bf, \u0993\u09b2\u09be\u09a8, \u099c\u09cd\u09ac\u09b0":"look at her: feed, water, udder, fever")
break
case"feed_low":t=A.i(a4)
if(a3===0){s=t+" \u09b6\u09c7\u09b7"
t+=" has run out"
r=$.a
if(r)t=s
s=r}else{a3.toString
s=t+" \u0986\u09b0 "+A.w(A.y(a3),m)+" \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7"
t=t+" lasts "+A.a2(a3)
r=$.a
if(r)t=s
s=r}t=new A.v(c,t,s?"\u0997\u09a4 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09a7\u09b0\u09c7":"at the use of the last 7 days")
break
case"hold_ends":t=A.b([],u.m)
for(s=u.j,r=J.a4(s.a(a7.h(0,d)));r.j();)t.push(B.f7.h(0,r.gm()))
t=B.a.J(t," \u0993 ")+" \u0986\u099c \u09a5\u09c7\u0995\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7"
s=J.t_(s.a(a7.h(0,d))," and ")+" may be sold from today"
t=a5.$2($.a?t:s,a4)
t=new A.v(b,t,$.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"The withdrawal period is over")
break
case"signal":t=a5.$2($.a?"\u09b8\u09cd\u09ac\u09be\u09ad\u09be\u09ac\u09bf\u0995\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u0986\u09b2\u09be\u09a6\u09be":"not as usual",a4)
s=A.b([],u.s)
for(r=J.J(u.j.a(a7.h(0,d)),u.N),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),p=u.f,q=q.i("h.E");r.j();){o=r.d
if(o==null)o=q.a(o)
s.push(A.vr(o,A.e(p.a(a7.h(0,"change")).h(0,o))))}t=new A.v(e,t,B.a.J(s,", "))
break
case"vaccine":t="\u099f\u09bf\u0995\u09be: "+A.i(a7.h(0,h))
s="vaccine: "+A.i(a7.h(0,h))
t=a5.$2($.a?t:s,a4)
if(a7.h(0,a)==null)s=m
else{s=A.N(A.i(a7.h(0,a)))+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7"
r="by "+A.N(A.i(a7.h(0,a)))
s=$.a?s:r}s=new A.v(b,t,s)
t=s
break
case"stock_low":t=A.i(a4)
s=t+" \u0995\u09ae\u09c7 \u098f\u09b8\u09c7\u099b\u09c7"
t+=" is running low"
r=$.a
if(r)t=s
t=new A.v(c,t,r?"\u0986\u09aa\u09a8\u09be\u09b0 \u09a0\u09bf\u0995 \u0995\u09b0\u09be \u09b8\u09c0\u09ae\u09be\u09b0 \u09a8\u09bf\u099a\u09c7":"below the mark you set")
break
case"expires":a3.toString
t=A.i(a4)
if(a3<0){s=t+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7"
t+=" is out of date"
if($.a)t=s}else{s=t+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u0986\u09b0 "+A.a2(a3)
t=t+": "+A.a2(a3)+" until it is out of date"
if($.a)t=s}t=new A.v(e,t,A.N(A.i(a7.h(0,k))))
break
case"feed_step":t=u.j
s="\u0996\u09be\u09a6\u09cd\u09af \u09ac\u09a6\u09b2\u09c7\u09b0 \u09a6\u09bf\u09a8: "+A.qO(A.i(J.cK(t.a(a7.h(0,d)))))
t="change the feed: "+A.qO(A.i(J.cK(t.a(a7.h(0,d)))))
t=a5.$2($.a?s:t,a4)
t=new A.v(c,t,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09a5\u09c7\u0995\u09c7":"from your plan")
break
case"isolated":t=a5.$2($.a?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7":"the days apart are over",a4)
t=new A.v("ui/lock-key-open",t,$.a?"\u09b8\u09c1\u09b8\u09cd\u09a5 \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c7 \u09a6\u09b2\u09c7 \u09a8\u09bf\u09a8":"look at them before they go back")
break
case"arrives":t=new A.v(a0,$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0 \u0986\u09b8\u09be\u09b0 \u0995\u09a5\u09be":"An order is to come",a4)
break
case"visit":t=new A.v(l,$.a?"\u0996\u09be\u09ae\u09be\u09b0\u09c7 \u09af\u09be\u0993\u09af\u09bc\u09be\u09b0 \u0995\u09a5\u09be":"A visit is due",a4)
break
case"lift":t=new A.v(a0,$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8":"Birds are to be lifted",a4)
break
case"paper":a3.toString
if(a3<0){t=A.i(a7.h(0,h))+": \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7"
s=A.i(a7.h(0,h))+" has ended"
r=$.a
t=r?t:s
s=r}else{t=A.i(a7.h(0,h))+": \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u0986\u09b0 "+A.a2(a3)
s=A.i(a7.h(0,h))+": "+A.a2(a3)+" left"
r=$.a
t=r?t:s
s=r}t=new A.v("ui/file-text",t,s?"\u09a8\u09a4\u09c1\u09a8 \u0995\u09b0\u09c7 \u0995\u09b0\u09be\u09a8\u09cb\u09b0 \u09ac\u09cd\u09af\u09ac\u09b8\u09cd\u09a5\u09be \u0995\u09b0\u09c1\u09a8":"see to renewing it")
break
case"report":if(J.n(a7.h(0,"task"),"report:week"))t=$.a?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09b0\u09bf\u09aa\u09cb\u09b0\u09cd\u099f \u09a8\u09bf\u09a8":"Take the report of the week"
else t=$.a?"\u09ae\u09be\u09b8\u09c7\u09b0 \u09b0\u09bf\u09aa\u09cb\u09b0\u09cd\u099f \u09a8\u09bf\u09a8":"Take the report of the month"
t=new A.v("ui/file-pdf",t,A.N(A.f(a7.h(0,"from")))+" \u2013 "+A.N(A.f(a7.h(0,"to"))))
break
case"ill":t=A.i(a7.h(0,h))+" \u0985\u09b8\u09c1\u09b8\u09cd\u09a5"
s=A.i(a7.h(0,h))+" is ill"
r=$.a
t=r?t:s
t=new A.v(a1,t,r?"\u0996\u09cb\u0981\u099c \u09a8\u09bf\u09a8, \u0995\u09be\u099c \u0985\u09a8\u09cd\u09af \u0995\u09be\u0989\u0995\u09c7 \u09a6\u09bf\u09a8":"ask after them and give the work to somebody else")
break
case"silage":t="\u09b8\u09be\u0987\u09b2\u09c7\u099c \u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.i(a7.h(0,h))
s="Time to open the silage: "+A.i(a7.h(0,h))
t=new A.v("farm/silage",$.a?t:s,m)
break
case"cut":t="\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be\u09b0 \u09b8\u09ae\u09af\u09bc: "+A.i(a7.h(0,h))
s="Time to cut: "+A.i(a7.h(0,h))
t=new A.v("farm/grass",$.a?t:s,m)
break
case"loan":a3.toString
t="\u0995\u09bf\u09b8\u09cd\u09a4\u09bf "+A.O(a3,m,!0)
s="Instalment of "+A.O(a3,m,!0)
t=new A.v("ui/bank",$.a?t:s,a4)
break
case"safety":t=new A.v("ui/list-checks",$.a?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list of the week",m)
break
case"sensor":n=J.cK(u.j.a(a7.h(0,d)))
A:{if("silent"===n){t=A.i(a7.h(0,h))+" \u09a5\u09c7\u0995\u09c7 \u0996\u09ac\u09b0 \u0986\u09b8\u099b\u09c7 \u09a8\u09be"
s="No word from "+A.i(a7.h(0,h))
r=$.a
t=r?t:s
t=new A.v(a1,t,a5.$2(r?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0\u09c7\u09b0 \u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u0993 \u0987\u09a8\u09cd\u099f\u09be\u09b0\u09a8\u09c7\u099f \u09a6\u09c7\u0996\u09c1\u09a8":"see to its power and network",a4))
break A}if("ammonia"===n){a3.toString
t="\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be "+A.a_(a3,1,m)+" ppm"
s="ammonia "+A.a_(a3,1,m)+" ppm"
t=a5.$2($.a?t:s,a4)
t=new A.v("ui/wind",t,$.a?"\u09ac\u09be\u09a4\u09be\u09b8 \u099a\u09b2\u09be\u099a\u09b2 \u0993 \u09ad\u09c7\u099c\u09be \u09b2\u09bf\u099f\u09be\u09b0 \u09a6\u09c7\u0996\u09c1\u09a8":"see to the air and to wet litter")
break A}if(J.n(n,"hot")){a3.toString
t="\u098f\u0996\u09a8 \u0997\u09b0\u09ae "+A.a_(a3,1,m)+"\xb0C"
s="now "+A.a_(a3,1,m)+"\xb0C, too hot"
t=$.a?t:s}else{a3.toString
t="\u098f\u0996\u09a8 \u09a0\u09be\u09a8\u09cd\u09a1\u09be "+A.a_(a3,1,m)+"\xb0C"
s="now "+A.a_(a3,1,m)+"\xb0C, too cold"
t=$.a?t:s}t=a5.$2(t,a4)
t=new A.v(a1,t,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b8\u09c0\u09ae\u09be\u09b0 \u09ac\u09be\u0987\u09b0\u09c7":"outside the limits you gave")
break A}break
case"hot":t=A.at(A.i(a7.h(0,i)),A.i(a6.h(0,a2)))
a3.toString
t=t+" \u0997\u09b0\u09ae "+A.a_(a3,1,m)+"\xb0C"
s=A.at(A.i(a7.h(0,i)),A.i(a6.h(0,a2)))+" up to "+A.a_(a3,1,m)+"\xb0C"
r=$.a
t=r?t:s
t=new A.v("ui/sun",t,r?"\u09aa\u09be\u09a8\u09bf \u09ac\u09be\u09a1\u09bc\u09be\u09a8, \u09ab\u09cd\u09af\u09be\u09a8 \u0993 \u09ac\u09be\u09a4\u09be\u09b8 \u09a6\u09c7\u0996\u09c1\u09a8, \u09a6\u09c1\u09aa\u09c1\u09b0\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u0995\u09ae\u09be\u09a8":"more water, see to fans and air, less feed at noon")
break
case"cold":t=A.at(A.i(a7.h(0,i)),A.i(a6.h(0,a2)))
a3.toString
t=t+" \u09a0\u09be\u09a8\u09cd\u09a1\u09be "+A.a_(a3,1,m)+"\xb0C"
s=A.at(A.i(a7.h(0,i)),A.i(a6.h(0,a2)))+" down to "+A.a_(a3,1,m)+"\xb0C"
r=$.a
t=r?t:s
t=new A.v(a1,t,r?"\u09aa\u09b0\u09cd\u09a6\u09be, \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u0993 \u09b6\u09c1\u0995\u09a8\u09be \u09b2\u09bf\u099f\u09be\u09b0 \u09a6\u09c7\u0996\u09c1\u09a8":"see to curtains, brooder and dry litter")
break
default:t=new A.v("ui/check-circle",A.i(a7.h(0,h)),a4)
break}return t},
uU(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.f(a.h(0,"today")),g=A.b([],u.gd)
for(t=h+"T00:00:00Z",s=u.N,r=u.z,q=0;q<b;++q){p=B.e.v(A.A(t).H(864e8*q).G(),0,10)
o=A.aM(s,r)
o.B(0,a)
o.l(0,"today",p)
for(n=A.l9(o),m=n.length,l=0;l<n.length;n.length===m||(0,A.G)(n),++l){k=n[l]
if(!J.n(k.h(0,"due_on"),p)||J.n(k.h(0,"kind"),"missing")||J.n(k.h(0,"kind"),"feed_low"))continue
j=A.i(k.h(0,"task"))
i=A.B(k.h(0,"time"))
if(i==null)i="09:00"
B.a.n(g,new A.dM([p,j+"@"+p,i,A.l4(o,k).b]))}}B.a.K(g,new A.k3())
return A.bp(g,0,A.f7(60,"count",u.S),u.eD).ar(0)},
xw(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="dead",f="culled",e="feed_g",d="eggs",c="milk_ml",b="cost_p",a="income_p",a0=u.Y.a(a1.h(0,"day"))
if(a0==null)a0=B.i
t=u.f
s=t.a(a1.h(0,"farm")).h(0,"settings")
r=new A.di(t.b(s)?s:B.i)
q=new A.nZ(a0)
p=A.l9(a1)
s=A.uU(a1,2)
o=A.V(s)
n=o.i("t(1)").a(new A.nY(a1))
m=u.s
t=A.b([A.i(t.a(a1.h(0,"farm")).h(0,"name"))+", "+A.N(A.f(a1.h(0,"today")))],m)
l=q.$1(g)
k=q.$1(f)
if(typeof l!=="number")return l.ad()
if(typeof k!=="number")return A.aw(k)
if(l+k>0){l=A.w(A.y(q.$1(g)),h)
k=q.$1(f)
if(typeof k!=="number")return k.W()
k=k>0?", \u09ac\u09be\u09a4\u09bf\u09b2 "+A.w(A.y(q.$1(f)),h)+"\u099f\u09bf":""
k="\u09ae\u09b0\u09c7\u099b\u09c7 "+l+"\u099f\u09bf"+k
l=A.w(A.y(q.$1(g)),h)
j=q.$1(f)
if(typeof j!=="number")return j.W()
j=j>0?", culled "+A.w(A.y(q.$1(f)),h):""
j="Died "+l+j
t.push($.a?k:j)}l=q.$1(e)
if(typeof l!=="number")return l.W()
if(l>0){l="\u0996\u09be\u09a6\u09cd\u09af "+r.b5(q.$1(e))
k="Feed "+r.b5(q.$1(e))
t.push($.a?l:k)}l=q.$1(d)
if(typeof l!=="number")return l.W()
if(l>0){l="\u09a1\u09bf\u09ae "+r.av(q.$1(d))
k="Eggs "+r.av(q.$1(d))
t.push($.a?l:k)}l=q.$1(c)
if(typeof l!=="number")return l.W()
if(l>0){l="\u09a6\u09c1\u09a7 "+A.aA(q.$1(c))
k="Milk "+A.aA(q.$1(c))
t.push($.a?l:k)}l=q.$1(b)
if(typeof l!=="number")return l.W()
if(l>0){l="\u0996\u09b0\u099a "+A.O(q.$1(b),h,!0)
k="Costs "+A.O(q.$1(b),h,!0)
t.push($.a?l:k)}l=q.$1(a)
if(typeof l!=="number")return l.W()
if(l>0){l="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.O(q.$1(a),h,!0)
k="Sales "+A.O(q.$1(a),h,!0)
t.push($.a?l:k)}if(p.length!==0){l=A.b([$.a?"\u0986\u099c \u09ac\u09be\u0995\u09bf:":"Still open:"],m)
for(k=p.length,i=0;i<p.length;p.length===k||(0,A.G)(p),++i)l.push("\u2022 "+A.l4(a1,p[i]).b)
B.a.B(t,l)}if(!new A.C(s,n,o.i("C<1>")).gE(0)){m=A.b([$.a?"\u0995\u09be\u09b2:":"Tomorrow:"],m)
for(s=B.a.gq(s),o=new A.aI(s,n,o.i("aI<1>"));o.j();)m.push("\u2022 "+s.gm().a[3])
B.a.B(t,m)}return B.a.J(t,"\n")},
l3:function l3(a){this.a=a},
l5:function l5(){},
k3:function k3(){},
nZ:function nZ(a){this.a=a},
nY:function nY(a){this.a=a},
u_(d5,d6,d7){var t,s,r,q,p,o,n,m,l=null,k="ui/note-pencil",j="dead",i="culled",h="water_ml",g="temp_c10",f="farm/weigh",e="weights",d="farm/chick",c="ui/calendar-check",b="kind",a="birds",a0="place_on",a1="farm/hatch",a2="name",a3="ui/hand-coins",a4="weight_g",a5="price_p",a6="ui/lock-key",a7="farm/milk-can",a8="cows",a9="amount_p",b0="note",b1="from",b2="owner",b3="farm/feed-sack",b4="party_id",b5="farm/cow",b6="ui/stethoscope",b7="ui/warning",b8="farm/calf",b9="girth_cm",c0="animals",c1="group",c2="target_g",c3="farm/vial",c4="fat_x100",c5="ui/share-network",c6="state",c7="farm/shed",c8="ui/check-circle",c9="ui/users-three",d0=new A.hx(d5),d1=new A.hw(d7),d2=u.f,d3=d2.a(d5.h(0,"farm")).h(0,"settings"),d4=new A.di(d2.b(d3)?d3:B.i)
d3=d7.h(0,"batch_id")
if(d3==null)d3=d7.h(0,"animal_id")
if(d3==null)d3=d7.h(0,"unit_id")
t=u.N
s=u.z
r=A.oW(d5,A.q(["about",d3],t,s))
q=new A.ht()
p=new A.hv(d7,d1)
A:{if("batch.daily"===d6){d3=$.a?"\u09a6\u09c8\u09a8\u09bf\u0995 \u09b9\u09bf\u09b8\u09be\u09ac":"Daily entry"
t="\u09ae\u09b0\u09c7\u099b\u09c7 "+A.w(A.y(d1.$1(j)),l)
s=A.w(A.y(d1.$1(j)),l)+" died"
t=A.b([r,$.a?t:s],u.m)
s=d1.$1(i)
if(typeof s!=="number")return s.W()
if(s>0){s="\u09ac\u09be\u09a4\u09bf\u09b2 "+A.w(A.y(d1.$1(i)),l)
o=A.w(A.y(d1.$1(i)),l)+" culled"
t.push($.a?s:o)}s=u.g.a(d7.h(0,"feed"))
d2=J.J(s==null?B.h:s,d2)
s=d2.$ti
d2=new A.l(d2,d2.gk(0),s.i("l<h.E>"))
s=s.i("h.E")
while(d2.j()){o=d2.d
t.push(d4.b5(A.e((o==null?s.a(o):o).h(0,"g"))))}if(d7.h(0,h)!=null)t.push(A.aA(d1.$1(h)))
if(d7.h(0,g)!=null)t.push(A.a_(d1.$1(g),1,l)+"\xb0")
d2=new A.v(k,d3,q.$1(t))
break A}if("batch.weigh"===d6){d2=$.a?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"Weighing"
d3=A.b([r],u.m)
t=u.j
if(t.b(d7.h(0,e))){s=A.w(A.y(J.aa(t.a(d7.h(0,e)))),l)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf"
t=""+J.aa(t.a(d7.h(0,e)))+" birds"
d3.push($.a?s:t)}d2=new A.v(f,d2,q.$1(d3))
break A}if("batch.signs"===d6){d2=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3":"Signs on the dead"
d3=A.b([r],u.m)
t=u.Y.a(d7.h(0,"signs"))
t=(t==null?B.i:t).gR()
t=t.gq(t)
while(t.j()){s=t.gm()
o=s.b
if(!J.n(o,0))d3.push(A.ed(A.i(s.a))+" "+A.w(A.y(A.e(o)),l))}d2=new A.v(d,d2,q.$1(d3))
break A}if("batch.brood"===d6){d2=$.a?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a6\u09c7\u0996\u09be":"Brooder"
d3=A.b([r,A.pr(A.i(d7.h(0,"sign")))],u.m)
if(d7.h(0,g)!=null)d3.push(A.a_(d1.$1(g),1,l)+"\xb0")
d2=new A.v("farm/brooder",d2,q.$1(d3))
break A}if("batch.set"===d6){d2=new A.v(c,$.a?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan of the batch",r)
break A}if("plan.save"===d6){d2=$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Batch planned"
d3=A.B(d7.h(0,"title"))
t=A.oE(A.i(d7.h(0,b)))
s=A.w(A.y(d1.$1(a)),l)+"\u099f\u09bf"
o=A.w(A.y(d1.$1(a)),l)+" birds"
d3=A.b([d3,t,$.a?s:o],u.m)
if(typeof d7.h(0,a0)=="string")d3.push(A.N(A.f(d7.h(0,a0))))
d2=new A.v(c,d2,q.$1(d3))
break A}if("plan.end"===d6){d2=new A.v(c,$.a?"\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09b6\u09c7\u09b7":"Plan ended",l)
break A}if("hatch.save"===d6){d2=$.a?"\u09a1\u09bf\u09ae \u09ac\u09b8\u09be\u09a8\u09cb":"Eggs set"
d3=A.q2(A.i(d7.h(0,"species")))
t=A.w(A.y(d1.$1("eggs")),l)+"\u099f\u09bf"
s=A.w(A.y(d1.$1("eggs")),l)
d2=new A.v(a1,d2,q.$1(A.b([d3,$.a?t:s],u.m)))
break A}if("hatch.check"===d6){d2=$.a?"\u09a1\u09bf\u09ae \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Eggs looked through"
d3="\u0985\u09a8\u09c1\u09b0\u09cd\u09ac\u09b0 "+A.w(A.y(d1.$1("clear")),l)+", \u09a8\u09b7\u09cd\u099f "+A.w(A.y(d1.$1(j)),l)
t=A.w(A.y(d1.$1("clear")),l)+" not fertile, "+A.w(A.y(d1.$1(j)),l)+" dead"
d2=new A.v("farm/candle-egg",d2,$.a?d3:t)
break A}if("hatch.out"===d6){d2=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09c1\u099f\u09c7\u099b\u09c7":"Hatched"
d3=A.w(A.y(d1.$1("hatched")),l)+"\u099f\u09bf"
t=A.w(A.y(d1.$1("hatched")),l)
d2=new A.v(a1,d2,$.a?d3:t)
break A}if("batch.place"===d6){d2=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be":"New chicks"
d3=d0.$2("units",d7.h(0,"unit_id"))
t=A.B(d7.h(0,a2))
s=A.w(A.y(d1.$1("bought")),l)+"\u099f\u09bf"
o=A.w(A.y(d1.$1("bought")),l)
d2=new A.v(d,d2,q.$1(A.b([d3,t,$.a?s:o],u.m)))
break A}if("batch.sell"===d6){d2=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Birds sold"
d3=A.w(A.y(d1.$1(a)),l)+"\u099f\u09bf"
t=A.w(A.y(d1.$1(a)),l)+" birds"
d3=$.a?d3:t
d3=new A.v(a3,d2,q.$1(A.b([r,d3,A.a3(d1.$1(a4)),p.$1(a5)],u.m)))
d2=d3
break A}if("batch.move"===d6){d2=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09b8\u09b0\u09be\u09a8\u09cb":"Birds moved"
d3=A.w(A.y(d1.$1(a)),l)+"\u099f\u09bf"
t=A.w(A.y(d1.$1(a)),l)
d2=new A.v("ui/truck",d2,q.$1(A.b([r,$.a?d3:t],u.m)))
break A}if("batch.close"===d6){d2=new A.v(a6,$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7":"Batch closed",r)
break A}if("eggs.collect"===d6){d2=$.a?"\u09a1\u09bf\u09ae \u09a4\u09cb\u09b2\u09be":"Eggs collected"
d3=d1.$1("good")
t=d1.$1("cracked")
if(typeof d3!=="number")return d3.ad()
if(typeof t!=="number")return A.aw(t)
s=d1.$1("small")
if(typeof s!=="number")return A.aw(s)
o=d1.$1("dirty")
if(typeof o!=="number")return A.aw(o)
o=new A.v("farm/egg",d2,q.$1(A.b([r,d4.av(d3+t+s+o)],u.m)))
d2=o
break A}if("eggs.out"===d6){switch(d7.h(0,"way")){case"home":d2=$.a?"\u09a1\u09bf\u09ae \u09a8\u09bf\u099c\u09c7 \u0996\u09be\u0993\u09af\u09bc\u09be":"Eggs used at home"
break
case"broken":d2=$.a?"\u09a1\u09bf\u09ae \u09ad\u09c7\u0999\u09c7\u099b\u09c7":"Eggs broken"
break
default:d2=$.a?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Eggs sold"
break}d2=new A.v("farm/egg-tray",d2,q.$1(A.b([r,d4.av(d1.$1("pieces")),A.pU(A.i(d7.h(0,"grade")))],u.m)))
break A}if("milk.record"===d6){if(J.n(d7.h(0,"session"),"pm"))d2=$.a?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Evening milk"
else d2=$.a?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Morning milk"
d3=A.b([],u.m)
t=u.j
if(t.b(d7.h(0,a8))){s=A.w(A.y(J.aa(t.a(d7.h(0,a8)))),l)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0"
t=""+J.aa(t.a(d7.h(0,a8)))+" cows"
d3.push($.a?s:t)}t=u.g.a(d7.h(0,a8))
if(t==null)t=B.h
d3.push(A.aA(J.oe(t,d1.$1("total_ml"),new A.hr(),u.S)))
d3=new A.v(a7,d2,q.$1(d3))
d2=d3
break A}if("milk.use"===d6){d2=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0":"Milk used"
d2=new A.v(a7,d2,A.aA(d1.$1("ml")))
break A}if("milk.sell"===d6){d2=$.a?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Milk sold"
d2=new A.v(a3,d2,q.$1(A.b([A.aA(d1.$1("ml")),p.$1(a5)],u.m)))
break A}if("milk.order"===d6){d2=new A.v("ui/list-checks",$.a?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u0995\u09cd\u09b0\u09ae \u09ac\u09a6\u09b2":"Order of milking changed",l)
break A}if("expense.add"===d6){d2=$.a?"\u0996\u09b0\u099a":"Expense"
d2=new A.v(a3,d2,q.$1(A.b([A.oI(A.i(d7.h(0,b))),p.$1(a9),r,A.B(d7.h(0,b0))],u.m)))
break A}if("purse.move"===d6){if(J.n(d7.h(0,b1),b2))d2=$.a?"\u099f\u09be\u0995\u09be \u099c\u09ae\u09be":"Money put in"
else if(J.n(d7.h(0,"to"),b2))d2=$.a?"\u09ae\u09be\u09b2\u09bf\u0995 \u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8":"Taken out by the owner"
else d2=$.a?"\u099f\u09be\u0995\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Money moved"
d3=A.b([p.$1(a9)],u.m)
if(!J.n(d7.h(0,b1),b2))d3.push(A.ey(A.i(d7.h(0,b1))))
if(!J.n(d7.h(0,"to"),b2))d3.push(A.ey(A.i(d7.h(0,"to"))))
d3.push(A.B(d7.h(0,b0)))
d2=new A.v("ui/wallet",d2,q.$1(d3))
break A}if("stock.buy"===d6){d2=$.a?"\u0995\u09c7\u09a8\u09be":"Bought"
d3=A.b([d0.$2("items",d7.h(0,"item_id"))],u.m)
t=d1.$1("qty")
if(typeof t!=="number")return t.W()
if(t>0)d3.push(A.a3(d1.$1("qty")))
d3.push(p.$1("cost_p"))
d2=new A.v(b3,d2,q.$1(d3))
break A}if("debt.pay"===d6){d2=$.a?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Debt paid"
d2=new A.v("ui/coins",d2,q.$1(A.b([d0.$2("parties",d7.h(0,b4)),p.$1(a9)],u.m)))
break A}if("animal.save"===d6){d2=$.a?"\u09aa\u09b6\u09c1\u09b0 \u09a4\u09a5\u09cd\u09af":"Animal"
d3=d7.h(0,a2)
if(d3==null)d3=d7.h(0,"tag")
d2=new A.v("farm/ear-tag",d2,A.i(d3==null?"":d3))
break A}if("cow.heat"===d6){d2=new A.v(b5,$.a?"\u0997\u09b0\u09ae \u09a6\u09c7\u0996\u09be":"Heat seen",r)
break A}if("cow.serve"===d6){d2=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Service"
d2=new A.v("farm/semen-straw",d2,q.$1(A.b([r,A.B(d7.h(0,"sire")),p.$1("cost_p")],u.m)))
break A}if("cow.check"===d6){d2=$.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
s=new A.v(b6,d2,q.$1(A.b([r,A.q4(A.q(["kind","check","result",d7.h(0,"result")],t,s)).c],u.m)))
d2=s
break A}if("cow.lost"===d6){d2=$.a?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
d2=new A.v(b7,d2,A.B(d7.h(0,b0)))
break A}if("cow.calve"===d6){d2=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calving"
d3=u.g
t=d3.a(d7.h(0,"young"))
t=A.w(A.y(J.aa(t==null?B.h:t)),l)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be"
d3=d3.a(d7.h(0,"young"))
d3=""+J.aa(d3==null?B.h:d3)+" born"
d2=new A.v(b8,d2,q.$1(A.b([r,$.a?t:d3],u.m)))
break A}if("cow.placenta"===d6){d2=new A.v(b8,$.a?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Afterbirth is out",l)
break A}if("cow.dry"===d6){d2=new A.v(a7,$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",r)
break A}if("cow.udder"===d6){d2=new A.v("farm/drinker",$.a?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test",r)
break A}if("calf.care"===d6){d2=new A.v(b8,$.a?"\u09ac\u09be\u099b\u09c1\u09b0\u09c7\u09b0 \u09af\u09a4\u09cd\u09a8":"Care of the calf",r)
break A}if("calf.wean"===d6){d2=new A.v(b8,$.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",r)
break A}if("animal.weigh"===d6){d2=$.a?"\u09aa\u09b6\u09c1\u09b0 \u0993\u099c\u09a8":"Animal weighed"
d3=A.b([r],u.m)
if(A.a1(d7.h(0,a4)))d3.push(A.a3(d1.$1(a4)))
if(A.a1(d7.h(0,b9))){t="\u09ac\u09c1\u0995\u09c7\u09b0 \u09ac\u09c7\u09a1\u09bc "+A.w(A.y(d1.$1(b9)),l)+" \u09b8\u09c7\u09ae\u09bf"
s="girth "+A.i(d1.$1(b9))+" cm"
d3.push($.a?t:s)}d2=new A.v(f,d2,q.$1(d3))
break A}if("animal.score"===d6){d2=$.a?"\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Body condition"
d2=new A.v(b5,d2,q.$1(A.b([r,A.a_(d1.$1("score_x100"),2,l)],u.m)))
break A}if("animal.group"===d6){d2=$.a?"\u09a6\u09b2 \u09ac\u09a6\u09b2":"Group changed"
d3=u.g
t=d3.a(d7.h(0,c0))
t=A.w(A.y(J.aa(t==null?B.h:t)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
d3=d3.a(d7.h(0,c0))
d3=""+J.aa(d3==null?B.h:d3)+" animals"
d3=A.b([$.a?t:d3],u.m)
if(typeof d7.h(0,c1)=="string")d3.push(A.en(A.f(d7.h(0,c1))))
d2=new A.v(b5,d2,q.$1(d3))
break A}if("animal.target"===d6){d2=$.a?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be\u09b0 \u09b2\u0995\u09cd\u09b7\u09cd\u09af":"Fattening target"
d3=A.b([A.B(d7.h(0,"lot"))],u.m)
if(A.a1(d7.h(0,c2)))d3.push(A.a3(d1.$1(c2)))
d2=new A.v("farm/bull",d2,q.$1(d3))
break A}if("animal.sell"===d6){d2=$.a?"\u09aa\u09b6\u09c1 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Animal sold"
d2=new A.v(a3,d2,q.$1(A.b([r,p.$1(a5)],u.m)))
break A}if("animal.gone"===d6){if(J.n(d7.h(0,"way"),"stolen"))d2=$.a?"\u09aa\u09b6\u09c1 \u099a\u09c1\u09b0\u09bf":"Animal stolen"
else d2=$.a?"\u09aa\u09b6\u09c1 \u09ae\u09be\u09b0\u09be \u0997\u09c7\u099b\u09c7":"Animal died"
d2=new A.v(b7,d2,q.$1(A.b([r,A.B(d7.h(0,"reason"))],u.m)))
break A}if("herd.feed"===d6){d3=$.a?"\u0997\u09cb\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af":"Feed of the herd"
t=A.b([],u.m)
if(typeof d7.h(0,c1)=="string")t.push(A.en(A.f(d7.h(0,c1))))
s=u.g
o=s.a(d7.h(0,c0))
o=A.w(A.y(J.aa(o==null?B.h:o)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
n=s.a(d7.h(0,c0))
n=""+J.aa(n==null?B.h:n)+" animals"
t.push($.a?o:n)
s=s.a(d7.h(0,"feed"))
d2=J.J(s==null?B.h:s,d2)
s=d2.$ti
d2=new A.l(d2,d2.gk(0),s.i("l<h.E>"))
o=u.t
s=s.i("h.E")
while(d2.j()){n=d2.d
n=A.b([A.e((n==null?s.a(n):n).h(0,"g"))],o)
m=A.b([10],o)
m=A.cw(A.D(A.m(n),A.m(m)),2)
n=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
t.push(m+" "+n)}d2=new A.v(b3,d3,q.$1(t))
break A}if("milk.test"===d6){d2=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ae\u09be\u09a8":"Milk quality"
if(J.n(d7.h(0,"source"),"centre"))d3=$.a?"\u09b8\u0982\u0997\u09cd\u09b0\u09b9 \u0995\u09c7\u09a8\u09cd\u09a6\u09cd\u09b0\u09c7\u09b0 \u09b0\u09b8\u09bf\u09a6":"Receipt of the centre"
else d3=$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Own test"
d3=A.b([d3],u.m)
if(A.a1(d7.h(0,c4))){t="\u09ab\u09cd\u09af\u09be\u099f "+A.a_(d1.$1(c4),2,l)+"%"
s="fat "+A.a_(d1.$1(c4),2,l)+"%"
d3.push($.a?t:s)}d2=new A.v(c3,d2,q.$1(d3))
break A}if("share.add"===d6){d2=new A.v(c5,$.a?"\u09b2\u09bf\u0982\u0995 \u09ac\u09be\u09a8\u09be\u09a8\u09cb":"Link made",r)
break A}if("share.end"===d6){d2=new A.v(c5,$.a?"\u09b2\u09bf\u0982\u0995 \u09ac\u09a8\u09cd\u09a7":"Link ended",l)
break A}if("vet.link"===d6||"vet.end"===d6){if(d6==="vet.link")d2=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09b2\u09bf\u0999\u09cd\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Link given to a vet"
else d2=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09b2\u09bf\u0999\u09cd\u0995 \u09ac\u09a8\u09cd\u09a7":"Link of a vet ended"
d2=new A.v(b6,d2,A.B(d7.h(0,a2)))
break A}if("grant.save"===d6||"grant.end"===d6||"grant.take"===d6){switch(d6){case"grant.save":d2=$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u09ac\u09be \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u0995\u09c7 \u09a6\u09c7\u0996\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"A dealer or a company may look"
break
case"grant.end":d2=$.a?"\u0996\u09be\u09ae\u09be\u09b0 \u09a6\u09c7\u0996\u09be \u09ac\u09a8\u09cd\u09a7":"May no longer look"
break
default:d2=$.a?"\u09a8\u09a4\u09c1\u09a8 \u0996\u09be\u09ae\u09be\u09b0 \u09af\u09cb\u0997 \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"A farm was added"
break}d2=new A.v("ui/eye",d2,d0.$2("parties",d7.h(0,b4)))
break A}if("support.open"===d6||"support.end"===d6||"support.look"===d6){switch(d6){case"support.open":d2=$.a?"\u09b8\u09be\u09aa\u09cb\u09b0\u09cd\u099f\u0995\u09c7 \u09e8\u09ea \u0998\u09a3\u09cd\u099f\u09be \u09a6\u09c7\u0996\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Support may look for 24 hours"
break
case"support.end":d2=$.a?"\u09b8\u09be\u09aa\u09cb\u09b0\u09cd\u099f\u09c7\u09b0 \u09a6\u09c7\u0996\u09be \u09ac\u09a8\u09cd\u09a7":"Support may no longer look"
break
default:d2=$.a?"\u09b8\u09be\u09aa\u09cb\u09b0\u09cd\u099f \u0996\u09be\u09ae\u09be\u09b0\u099f\u09bf \u09a6\u09c7\u0996\u09c7\u099b\u09c7":"Support looked at the farm"
break}d2=new A.v("ui/question",d2,l)
break A}if("message.send"===d6){d2=$.a?"\u09ac\u09be\u0995\u09bf \u09ae\u09a8\u09c7 \u0995\u09b0\u09be\u09a8\u09cb":"Reminder of a debt"
d3=A.i(d7.h(0,"channel"))==="sms"?"SMS":"WhatsApp"
switch(d7.h(0,c6)){case"sent":t=$.a?"\u09aa\u09be\u09a0\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"sent"
break
case"test":t=$.a?"\u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be, \u09af\u09be\u09af\u09bc\u09a8\u09bf":"a test, nothing went out"
break
default:t=$.a?"\u09af\u09be\u09af\u09bc\u09a8\u09bf":"did not go out"
break}t=new A.v(c5,d2,q.$1(A.b([d3,t],u.m)))
d2=t
break A}if("sensor.add"===d6||"sensor.end"===d6){if(d6==="sensor.add")d2=$.a?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09af\u09cb\u0997":"Device added"
else d2=$.a?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09ac\u09a8\u09cd\u09a7":"Device ended"
d2=new A.v("ui/thermometer-simple",d2,A.B(d7.h(0,a2)))
break A}if("treatment.save"===d6){d2=$.a?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
d2=new A.v("farm/syringe",d2,q.$1(A.b([r,A.B(d7.h(0,"medicine"))],u.m)))
break A}if("unit.save"===d6){d2=$.a?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0997\u09cb\u09af\u09bc\u09be\u09b2":"Shed or barn"
d2=new A.v(c7,d2,A.B(d7.h(0,a2)))
break A}if("unit.state"===d6){d2=$.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"State of a shed"
d2=new A.v(c7,d2,q.$1(A.b([d0.$2("units",d7.h(0,"id")),A.qM(A.i(d7.h(0,c6)))],u.m)))
break A}if("item.save"===d6){d2=$.a?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing in store"
d2=new A.v(b3,d2,A.B(d7.h(0,a2)))
break A}if("party.save"===d6){d2=$.a?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
d2=new A.v("ui/handshake",d2,A.B(d7.h(0,a2)))
break A}if("farm.save"===d6){d2=$.a?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c7\u099f\u09bf\u0982":"Settings of the farm"
d2=new A.v("ui/gear-six",d2,A.B(d7.h(0,a2)))
break A}if("task.save"===d6){d2=$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u0995\u09be\u099c":"Own task"
d2=new A.v(c,d2,A.B(d7.h(0,"title")))
break A}if("task.mark"===d6){if(J.n(d7.h(0,c6),"done"))d2=$.a?"\u0995\u09be\u099c \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Task done"
else d2=$.a?"\u0995\u09be\u099c \u09aa\u09b0\u09c7 \u09b0\u09be\u0996\u09be":"Task put off"
d2=new A.v(c8,d2,typeof d7.h(0,"due_on")=="string"?A.N(A.f(d7.h(0,"due_on"))):l)
break A}if("task.end"===d6){d2=new A.v(c,$.a?"\u0995\u09be\u099c \u09ac\u09be\u09a6":"Task ended",l)
break A}if("file.add"===d6){d2=J.n(d7.h(0,b),"voice")?"ui/microphone":"ui/camera"
if(J.n(d7.h(0,b),"voice"))d3=$.a?"\u0995\u09a5\u09be\u09b0 \u09a8\u09cb\u099f":"Spoken note"
else d3=$.a?"\u099b\u09ac\u09bf":"Photo"
d3=new A.v(d2,d3,r)
d2=d3
break A}if("file.remove"===d6){d2=new A.v("ui/trash",$.a?"\u099b\u09ac\u09bf \u09ac\u09be \u0995\u09a5\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Photo or note taken away",l)
break A}if("person.save"===d6){d2=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a4\u09a5\u09cd\u09af":"Person"
d2=new A.v(c9,d2,A.B(d7.h(0,a2)))
break A}if("person.stop"===d6){d2=new A.v(c9,$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09aa\u09cd\u09b0\u09ac\u09c7\u09b6 \u09ac\u09a8\u09cd\u09a7":"Access ended",l)
break A}if("person.pin"===d6){d2=new A.v(a6,$.a?"\u09a8\u09a4\u09c1\u09a8 PIN":"New PIN",l)
break A}if("phone.remove"===d6){d2=new A.v("ui/device-mobile",$.a?"\u09ab\u09cb\u09a8 \u09ac\u09be\u09a6":"Phone removed",l)
break A}if("review.decide"===d6){d2=new A.v("ui/check",$.a?"\u09b8\u09bf\u09a6\u09cd\u09a7\u09be\u09a8\u09cd\u09a4":"Decision",l)
break A}if("entry.correct"===d6){d2=$.a?"\u09ad\u09c1\u09b2 \u09a0\u09bf\u0995 \u0995\u09b0\u09be":"Correction"
d2=new A.v("ui/pencil-simple-line",d2,A.B(d7.h(0,"reason")))
break A}if("record.end"===d6){d2=$.a?"\u09b6\u09c7\u09b7 \u0995\u09b0\u09be":"Closed"
d2=new A.v(c8,d2,A.B(d7.h(0,b0)))
break A}if("vaccine.start"===d6){d2=new A.v(c3,$.a?"\u099f\u09bf\u0995\u09be\u09b0 \u09b8\u09c2\u099a\u09bf \u09ac\u09b8\u09be\u09a8\u09cb":"Vaccine plan put on",r)
break A}if("milk.round"===d6){d2=$.a?"\u09ac\u09be\u09a1\u09bc\u09bf \u09ac\u09be\u09a1\u09bc\u09bf \u09a6\u09c1\u09a7":"Milk round"
d3=u.g
t=d3.a(d7.h(0,"lines"))
t=A.w(A.y(J.aa(t==null?B.h:t)),l)+"\u099f\u09bf \u09ac\u09be\u09a1\u09bc\u09bf"
d3=d3.a(d7.h(0,"lines"))
d3=""+J.aa(d3==null?B.h:d3)+" houses"
d2=new A.v(a7,d2,$.a?t:d3)
break A}if("wage.pay"===d6){d2=A.oT(A.i(d7.h(0,"what")))
d3=A.kN(d5,d7.h(0,"id"))
d2=new A.v(a3,d2,q.$1(A.b([A.B(d3==null?l:d3.h(0,a2)),p.$1(a9),A.B(d7.h(0,b0))],u.m)))
break A}d2=$.bR().I(d6)
if(d2){d2=new A.hs(d5,d6,q,r,d0,d7,p).$0()
break A}d2=new A.v(k,$.a?"\u09b2\u09c7\u0996\u09be":"Entry",r)
break A}return d2},
oI(a){var t
switch(a){case"medicine":t=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
break
case"litter":t=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"Litter"
break
case"labour":t=$.a?"\u09ae\u099c\u09c1\u09b0\u09bf":"Wages"
break
case"transport":t=$.a?"\u09aa\u09b0\u09bf\u09ac\u09b9\u09a8":"Transport"
break
case"power":t=$.a?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce":"Electricity"
break
case"rent":t=$.a?"\u09ad\u09be\u09a1\u09bc\u09be":"Rent"
break
case"repair":t=$.a?"\u09ae\u09c7\u09b0\u09be\u09ae\u09a4":"Repair"
break
case"fuel":t=$.a?"\u099c\u09cd\u09ac\u09be\u09b2\u09be\u09a8\u09bf":"Fuel"
break
case"vet":t=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
case"chick":t=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be":"Chicks"
break
case"feed":t=$.a?"\u0996\u09be\u09a6\u09cd\u09af":"Feed"
break
case"before":t=$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0":"Before the app"
break
case"moved":t=$.a?"\u09b8\u09cd\u09a5\u09be\u09a8\u09be\u09a8\u09cd\u09a4\u09b0":"Moved"
break
default:t=$.a?"\u0985\u09a8\u09cd\u09af\u09be\u09a8\u09cd\u09af":"Other"
break}return t},
uC(a){var t
A:{if("birds"===a){t=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf":"Birds"
break A}if("eggs"===a){t=$.a?"\u09a1\u09bf\u09ae":"Eggs"
break A}if("milk"===a){t=$.a?"\u09a6\u09c1\u09a7":"Milk"
break A}if("animal"===a){t=$.a?"\u09aa\u09b6\u09c1":"Animals"
break A}if("interest"===a){t=$.a?"\u09b8\u09c1\u09a6":"Interest"
break A}if("contract"===a){t=$.a?"\u099a\u09c1\u0995\u09cd\u09a4\u09bf\u09b0 \u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Contract fee"
break A}if("lost"===a){t=$.a?"\u09a8\u09b7\u09cd\u099f \u0993 \u0998\u09be\u099f\u09a4\u09bf":"Lost from the store"
break A}if("count"===a){t=$.a?"\u0997\u09cb\u09a8\u09be\u09b0 \u0985\u09ae\u09bf\u09b2":"Difference when counted"
break A}if("dung"===a){t=$.a?"\u0997\u09cb\u09ac\u09b0":"Dung"
break A}if("bags"===a){t=$.a?"\u0996\u09be\u09b2\u09bf \u09ac\u09b8\u09cd\u09a4\u09be":"Empty bags"
break A}if("grass"===a){t=$.a?"\u0998\u09be\u09b8":"Grass"
break A}if("bought"===a){t=$.a?"\u09aa\u09b6\u09c1 \u0995\u09c7\u09a8\u09be":"Animals bought"
break A}if("service"===a){t=$.a?"\u09aa\u09cd\u09b0\u099c\u09a8\u09a8":"Breeding"
break A}if("medicine"===a){t=$.a?"\u0993\u09b7\u09c1\u09a7 \u0993 \u099f\u09bf\u0995\u09be":"Medicine and vaccines"
break A}if("machine"===a){t=$.a?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0":"Machines and buildings"
break A}if("result"===a){t=$.a?"\u098f \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09b2\u09be\u09ad":"Result until now"
break A}if("put_in"===a){t=$.a?"\u09ae\u09c2\u09b2\u09a7\u09a8":"Capital"
break A}if("advance"===a){t=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u0995\u09be\u099b\u09c7 \u0985\u0997\u09cd\u09b0\u09bf\u09ae":"Advances to workers"
break A}if("receivable"===a){t=$.a?"\u0995\u09cd\u09b0\u09c7\u09a4\u09be\u09b0 \u0995\u09be\u099b\u09c7 \u09ac\u09be\u0995\u09bf":"Buyers owe"
break A}if("payable"===a){t=$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u0993 \u0985\u09a8\u09cd\u09af\u09c7\u09b0 \u09aa\u09be\u0993\u09a8\u09be":"Owed to dealers and others"
break A}if("loan"===a){t=$.a?"\u098b\u09a3":"Loans"
break A}if("store"===a){t=$.a?"\u09ae\u099c\u09c1\u09a6":"Store"
break A}if("machines"===a){t=$.a?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0 (\u09ac\u09b0\u09cd\u09a4\u09ae\u09be\u09a8 \u09ae\u09c2\u09b2\u09cd\u09af)":"Machines and buildings, worth now"
break A}if("asset"===a){t=$.a?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0 \u0995\u09c7\u09a8\u09be":"Machines and buildings bought"
break A}if("income"===a){t=$.a?"\u0986\u09af\u09bc":"Income"
break A}if("batch"===a){t=$.a?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u0996\u09b0\u099a":"Costs of batches"
break A}if("shared"===a){t=$.a?"\u09af\u09cc\u09a5 \u0996\u09b0\u099a":"Shared costs"
break A}if("owner"===a){t=$.a?"\u09ae\u09be\u09b2\u09bf\u0995\u09c7\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be-\u09a8\u09c7\u0993\u09af\u09bc\u09be":"Owner in and out"
break A}if("opening"===a){t=$.a?"\u09b6\u09c1\u09b0\u09c1\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"Opening"
break A}if("price_difference"===a){t=$.a?"\u09a6\u09be\u09ae\u09c7\u09b0 \u09aa\u09be\u09b0\u09cd\u09a5\u0995\u09cd\u09af":"Difference of prices"
break A}if("mixing"===a){t=$.a?"\u09ae\u09bf\u09b6\u09cd\u09b0\u09a3":"Mixing"
break A}if("buying"===a){t=$.a?"\u0995\u09c7\u09a8\u09be":"Buying"
break A}if("cash"===a||"bkash"===a||"nagad"===a||"bank"===a){t=A.ey(a)
break A}t=A.oI(a)
break A}return t},
ey(a){var t
switch(a){case"cash":t=$.a?"\u09b9\u09be\u09a4\u09c7 \u09a8\u0997\u09a6":"Cash in hand"
break
case"bkash":t=$.a?"\u09ac\u09bf\u0995\u09be\u09b6":"bKash"
break
case"nagad":t=$.a?"\u09a8\u0997\u09a6 \u09ae\u09cb\u09ac\u09be\u0987\u09b2":"Nagad mobile"
break
default:t=$.a?"\u09ac\u09cd\u09af\u09be\u0982\u0995":"Bank"
break}return t},
qM(a){var t
switch(a){case"running":t=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u0986\u099b\u09c7":"In use"
break
case"cleaning":t=$.a?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u099a\u09b2\u099b\u09c7":"Being cleaned"
break
case"disinfecting":t=$.a?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6 \u099a\u09b2\u099b\u09c7":"Being disinfected"
break
case"resting":t=$.a?"\u09ac\u09bf\u09b0\u09a4\u09bf \u099a\u09b2\u099b\u09c7":"Resting"
break
case"ready":t=$.a?"\u09a4\u09c8\u09b0\u09bf":"Ready"
break
default:t=$.a?"\u0996\u09be\u09b2\u09bf":"Empty"
break}return t},
l1(a){var t
switch(a){case"calf":t=$.a?"\u09ac\u09be\u099b\u09c1\u09b0":"Calf"
break
case"heifer":t=$.a?"\u09ac\u0995\u09a8\u09be":"Heifer"
break
case"served":t=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
break
case"pregnant":t=$.a?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"milking":t=$.a?"\u09a6\u09c1\u09a7\u09c7":"In milk"
break
case"dry":t=$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09a8\u09cb":"Dry"
break
case"bull":t=$.a?"\u09b7\u09be\u0981\u09a1\u09bc":"Bull"
break
case"sold":t=$.a?"\u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Sold"
break
case"dead":t=$.a?"\u09ae\u09c3\u09a4":"Dead"
break
case"stolen":t=$.a?"\u099a\u09c1\u09b0\u09bf":"Stolen"
break
case"open":t=$.a?"\u0996\u09be\u09b2\u09bf":"Open"
break
default:t=$.a?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break}return t},
vm(a){var t
switch(a){case"owner":t=$.a?"\u09ae\u09be\u09b2\u09bf\u0995":"Owner"
break
case"manager":t=$.a?"\u09ae\u09cd\u09af\u09be\u09a8\u09c7\u099c\u09be\u09b0":"Manager"
break
case"worker":t=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0":"Worker"
break
case"vet":t=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
case"field":t=$.a?"\u09ae\u09be\u09a0\u0995\u09b0\u09cd\u09ae\u09c0":"Field staff"
break
default:t=$.a?"\u09b9\u09bf\u09b8\u09be\u09ac\u09b0\u0995\u09cd\u09b7\u0995":"Accountant"
break}return t},
t4(a){var t
switch(a){case"eggs":t=$.a?"\u09a1\u09bf\u09ae":"Eggs"
break
case"milk":t=$.a?"\u09a6\u09c1\u09a7":"Milk"
break
case"beef":t=$.a?"\u0997\u09b0\u09c1, \u099c\u09c0\u09ac\u09a8\u09cd\u09a4":"Cattle, live"
break
default:t=A.oE(a)
break}return t},
t3(a){var t
switch(a){case"eggs":t=$.a?"\u09aa\u09cd\u09b0\u09a4\u09bf\u099f\u09bf":"each"
break
case"milk":t=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"a litre"
break
default:t=$.a?"\u0995\u09c7\u099c\u09bf":"a kg"
break}return t},
uZ(a,b,c){var t,s=null,r="\u098f\u0987 \u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c0\u09ae\u09be\u09af\u09bc \u0986\u09b0 ",q="There is room for ",p=u.Y.a(a.h(0,"room")),o=A.o(p==null?s:p.h(0,b))
if(o==null||c<=o)return s
switch(b){case"birds":p=r+A.w(A.y(o),s)+" \u09aa\u09be\u0996\u09bf\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u0986\u099b\u09c7\u0964"
t=q+A.w(A.y(o),s)+" more birds on this farm."
p=$.a?p:t
break
case"cattle":p=r+A.w(A.y(o),s)+" \u09aa\u09b6\u09c1\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u0986\u099b\u09c7\u0964"
t=q+A.w(A.y(o),s)+" more animals on this farm."
p=$.a?p:t
break
default:p=$.a?"\u099a\u09b2\u09a4\u09bf \u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7 \u0995\u09b0\u09c7 \u09a8\u09a4\u09c1\u09a8\u099f\u09bf \u09a4\u09c1\u09b2\u09c1\u09a8\u0964":"Close the running batch and then place the next."
break}return p},
hx:function hx(a){this.a=a},
hy:function hy(a){this.a=a},
hw:function hw(a){this.a=a},
ht:function ht(){},
hu:function hu(){},
hv:function hv(a,b){this.a=a
this.b=b},
hr:function hr(){},
hs:function hs(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
aH(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
oS(a,b){var t=u.f
return A.aH(t.b(a.h(0,"books"))?t.a(a.h(0,"books")).h(0,b):null)},
bJ(a,b,c){var t=A.aH(a.h(0,b)),s=t.$ti
return A.af(new A.C(t,s.i("t(h.E)").a(new A.ko(c)),s.i("C<h.E>")),u.P)},
aj(a,b){return J.b8(u.j.a(u.P.a(a.h(0,"me")).h(0,"can")),b)},
vf(a){var t
switch(a){case"health":t=$.a?"\u09b8\u09cd\u09ac\u09be\u09b8\u09cd\u09a5\u09cd\u09af":"Health"
break
case"safety":t=$.a?"\u099c\u09c8\u09ac \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u0993 \u0998\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Biosecurity and the houses"
break
case"store":t=$.a?"\u0996\u09be\u09a6\u09cd\u09af \u0993 \u09ae\u099c\u09c1\u09a6":"Feed and store"
break
case"clients":t=$.a?"\u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8 \u0993 \u09a4\u09cb\u09b2\u09be":"Visits and liftings"
break
case"staff":t=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0 \u0993 \u09b9\u09be\u099c\u09bf\u09b0\u09be":"Workers"
break
case"office":t=$.a?"\u0995\u09be\u0997\u099c\u09aa\u09a4\u09cd\u09b0":"Papers"
break
default:t=$.a?"\u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be \u0993 \u09b8\u09ae\u09cd\u09aa\u09a6":"Debts and assets"
break}return t},
qH(a){var t,s
switch(a){case"vaccines":t=$.a
s=t?"\u099f\u09bf\u0995\u09be":"Vaccines"
s=new A.a0([t?"\u0995\u09ac\u09c7 \u0995\u09c0 \u09a6\u09bf\u09a4\u09c7 \u09b9\u09ac\u09c7, \u0995\u09c0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"What is due and what was given","farm/vial",s,"vaccine.save"])
t=s
break
case"medicines":t=$.a
s=t?"\u0993\u09b7\u09c1\u09a7":"Medicines"
s=new A.a0([t?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7\u09c7\u09b0 \u09a6\u09bf\u09a8":"Treatments and the days without sale","farm/syringe",s,"treatment.save"])
t=s
break
case"sick":t=$.a
s=t?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5\u09a4\u09be":"Illness"
s=new A.a0([t?"\u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09bf\u0996\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09aa\u09be\u09a0\u09be\u09a8":"Write what you see and send it to the vet","ui/stethoscope",s,"sick.save"])
t=s
break
case"inquiry":t=$.a
s=t?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09a4\u09a6\u09a8\u09cd\u09a4":"Why they died"
s=new A.a0([t?"\u09a8\u09ae\u09c1\u09a8\u09be \u0993 \u09b2\u09cd\u09af\u09be\u09ac\u09c7\u09b0 \u09ab\u09b2":"Samples and results","ui/magnifying-glass",s,"inquiry.save"])
t=s
break
case"advice":t=$.a
s=t?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6":"Advice of the vet"
s=new A.a0([t?"\u0995\u09c0 \u0995\u09b0\u09a4\u09c7 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"What to do","ui/note-pencil",s,"advice.save"])
t=s
break
case"isolate":t=$.a
s=t?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be":"Kept apart"
s=new A.a0([t?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be \u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09aa\u09b6\u09c1\u09b0 \u09a6\u09bf\u09a8 \u0997\u09a3\u09a8\u09be":"Days for the new and the sick","ui/lock-key",s,"isolate.save"])
t=s
break
case"care":t=$.a
s=t?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995 \u0993 \u0996\u09c1\u09b0":"Worms and hooves"
s=new A.a0([t?"\u09a6\u09b2 \u09ac\u09c7\u0981\u09a7\u09c7 \u098f\u0995\u09ac\u09be\u09b0\u09c7":"A group at once","farm/cow",s,"herd.care"])
t=s
break
case"visitor":t=$.a
s=t?"\u09aa\u09cd\u09b0\u09ac\u09c7\u09b6\u09c7\u09b0 \u0996\u09be\u09a4\u09be":"Visitors"
s=new A.a0([t?"\u09ae\u09be\u09a8\u09c1\u09b7, \u0997\u09be\u09a1\u09bc\u09bf, \u09ac\u09be\u0987\u09b0\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"People, vehicles, things from outside","ui/users-three",s,"visitor.save"])
t=s
break
case"safety":t=$.a
s=t?"\u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be\u09b0 \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list"
s=new A.a0([t?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7 \u098f\u0995\u09ac\u09be\u09b0, \u09a8\u09ae\u09cd\u09ac\u09b0\u09b8\u09b9":"Once a week, with a mark","ui/list-checks",s,"safety.save"])
t=s
break
case"power":t=$.a
s=t?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u0993 \u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0":"Power and generator"
s=new A.a0([t?"\u0995\u09a4\u0995\u09cd\u09b7\u09a3 \u099b\u09bf\u09b2 \u09a8\u09be, \u09a1\u09bf\u099c\u09c7\u09b2 \u0995\u09a4":"How long it was gone, and the diesel","ui/lightning",s,"power.save"])
t=s
break
case"air":t=$.a
s=t?"\u0998\u09b0\u09c7\u09b0 \u09ac\u09be\u09a4\u09be\u09b8":"Air of the houses"
s=new A.a0([t?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be, \u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be":"Temperature, humidity, ammonia","ui/wind",s,"air.save"])
t=s
break
case"waste":t=$.a
s=t?"\u0997\u09cb\u09ac\u09b0, \u09b2\u09bf\u099f\u09be\u09b0 \u0993 \u09ae\u09c3\u09a4\u09a6\u09c7\u09b9":"Dung, litter, the dead"
s=new A.a0([t?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u0997\u09c7\u09b2":"Where it went","ui/recycle",s,"waste.save"])
t=s
break
case"stock":t=$.a
s=t?"\u09ae\u099c\u09c1\u09a6":"Store"
s=new A.a0([t?"\u0996\u09be\u09a6\u09cd\u09af, \u0993\u09b7\u09c1\u09a7, \u099f\u09bf\u0995\u09be \u0993 \u09ae\u09c7\u09af\u09bc\u09be\u09a6":"Feed, medicine, vaccines and their dates","farm/feed-sack",s,"item.save"])
t=s
break
case"recipe":t=$.a
s=t?"\u0996\u09be\u09a6\u09cd\u09af \u09ae\u09c7\u09b6\u09be\u09a8\u09cb":"Mixing feed"
s=new A.a0([t?"\u09b0\u09c7\u09b8\u09bf\u09aa\u09bf \u0993 \u0995\u09c7\u099c\u09bf\u09b0 \u0986\u09b8\u09b2 \u0996\u09b0\u099a":"Recipes and the real cost of a kilogram","ui/scales",s,"recipe.save"])
t=s
break
case"ration":t=$.a
s=t?"\u0997\u09b0\u09c1\u09b0 \u0996\u09be\u09a6\u09cd\u09af\u09a4\u09be\u09b2\u09bf\u0995\u09be":"Rations"
s=new A.a0([t?"\u0993\u099c\u09a8 \u0993 \u09a6\u09c1\u09a7 \u09a7\u09b0\u09c7 \u0995\u09be\u09b0 \u0995\u09a4\u099f\u09c1\u0995\u09c1":"By weight and milk","farm/hay",s,"ration.save"])
t=s
break
case"nutrient":t=$.a
s=t?"\u09aa\u09c1\u09b7\u09cd\u099f\u09bf\u09ae\u09be\u09a8":"Nutrients"
s=new A.a0([t?"\u0995\u09ae \u0996\u09b0\u099a\u09c7 \u09ae\u09bf\u09b6\u09cd\u09b0\u09a3 \u09ac\u09c7\u09b0 \u0995\u09b0\u09a4\u09c7 \u09b2\u09be\u0997\u09c7":"Needed to find the cheapest mix","ui/chart-line-up",s,"nutrient.save"])
t=s
break
case"order":t=$.a
s=t?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Orders"
s=new A.a0([t?"\u09aa\u09be\u09a0\u09be\u09a8, \u098f\u09b2\u09c7 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a8\u09bf\u09a8":"Send it, and compare when it comes","ui/truck",s,"order.save"])
t=s
break
case"plot":t=$.a
s=t?"\u0998\u09be\u09b8\u09c7\u09b0 \u099c\u09ae\u09bf":"Fields of grass"
s=new A.a0([t?"\u0995\u09be\u099f\u09be\u09b0 \u09a6\u09bf\u09a8 \u0993 \u09ab\u09b2\u09a8":"Days of cutting and yield","farm/grass",s,"plot.save"])
t=s
break
case"silage":t=$.a
s=t?"\u09b8\u09be\u0987\u09b2\u09c7\u099c":"Silage"
s=new A.a0([t?"\u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8":"When to open it","farm/silage",s,"silage.save"])
t=s
break
case"parties":t=$.a
s=t?"\u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be":"Debts"
s=new A.a0([t?"\u09a1\u09bf\u09b2\u09be\u09b0, \u0995\u09cd\u09b0\u09c7\u09a4\u09be, \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Dealers, buyers, companies","ui/handshake",s,"party.save"])
t=s
break
case"contract":t=$.a
s=t?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u099a\u09c1\u0995\u09cd\u09a4\u09bf":"Contracts"
s=new A.a0([t?"\u09aa\u09be\u09b2\u09a8 \u09ab\u09bf, \u09ac\u09cb\u09a8\u09be\u09b8, \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Fee, bonus, and comparing the account","ui/handshake",s,"contract.save"])
t=s
break
case"visit":t=$.a
s=t?"\u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8":"Visits"
s=new A.a0([t?"\u0995\u09cb\u09a8 \u0996\u09be\u09ae\u09be\u09b0\u09c7 \u0995\u09ac\u09c7, \u0995\u09c0 \u09a6\u09c7\u0996\u09be \u0993 \u09ac\u09b2\u09be \u09b9\u09b2\u09cb":"Which farm, when, what was seen and said","ui/note-pencil",s,"visit.save"])
t=s
break
case"lift":t=$.a
s=t?"\u09a4\u09cb\u09b2\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Liftings"
s=new A.a0([t?"\u0995\u09cb\u09a8 \u0996\u09be\u09ae\u09be\u09b0 \u09a5\u09c7\u0995\u09c7 \u0995\u09cb\u09a8 \u09a6\u09bf\u09a8 \u0995\u09a4":"From which farm, on which day, how many","ui/truck",s,"lift.save"])
t=s
break
case"hand":t=$.a
s=t?"\u0995\u09b0\u09cd\u09ae\u09c0 \u0993 \u09ac\u09c7\u09a4\u09a8":"Workers and wages"
s=new A.a0([t?"\u09ac\u09c7\u09a4\u09a8, \u0985\u0997\u09cd\u09b0\u09bf\u09ae, \u09ac\u09cb\u09a8\u09be\u09b8 \u0993 \u0995\u09a4 \u09ac\u09be\u0995\u09bf":"Wage, advance, bonus and what is open","ui/users-three",s,"hand.save"])
t=s
break
case"attend":t=$.a
s=t?"\u09b9\u09be\u099c\u09bf\u09b0\u09be":"Attendance"
s=new A.a0([t?"\u09a6\u09bf\u09a8\u09c7 \u098f\u0995\u09ac\u09be\u09b0, \u09b8\u09ac\u09be\u09b0 \u098f\u0995\u09b8\u0999\u09cd\u0997\u09c7":"Once a day, everybody at once","ui/calendar-check",s,"attend.save"])
t=s
break
case"ill":t=$.a
s=t?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u0985\u09b8\u09c1\u09b8\u09cd\u09a5\u09a4\u09be":"Illness of workers"
s=new A.a0([t?"\u099c\u09cd\u09ac\u09b0 \u09b9\u09b2\u09c7 \u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7\u09a8":"Whom to tell about a fever","ui/thermometer-simple",s,"ill.save"])
t=s
break
case"paper":t=$.a
s=t?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u0995\u09be\u0997\u099c":"Papers of the farm"
s=new A.a0([t?"\u09a8\u09bf\u09ac\u09a8\u09cd\u09a7\u09a8, \u09b2\u09be\u0987\u09b8\u09c7\u09a8\u09cd\u09b8 \u0993 \u09ae\u09c7\u09af\u09bc\u09be\u09a6\u09c7\u09b0 \u09a6\u09bf\u09a8":"Registration, licences and when they end","ui/file-text",s,"paper.save"])
t=s
break
case"customer":t=$.a
s=t?"\u09b0\u09cb\u099c\u0995\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"Houses with daily milk"
s=new A.a0([t?"\u098f\u0995\u09ac\u09be\u09b0\u09c7 \u09b8\u09ac \u09ac\u09be\u09a1\u09bc\u09bf\u09b0 \u09a6\u09c1\u09a7, \u09ae\u09be\u09b8 \u09b6\u09c7\u09b7\u09c7 \u09ac\u09bf\u09b2":"All houses at once, a bill each month","farm/milk-can",s,"customer.save"])
t=s
break
case"loan":t=$.a
s=t?"\u098b\u09a3 \u0993 \u0995\u09bf\u09b8\u09cd\u09a4\u09bf":"Loans"
s=new A.a0([t?"\u09ac\u09cd\u09af\u09be\u0982\u0995, NGO, \u09ac\u09cd\u09af\u0995\u09cd\u09a4\u09bf":"Banks, NGOs, people","ui/bank",s,"loan.save"])
t=s
break
case"machine":t=$.a
s=t?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0":"Machines and buildings"
s=new A.a0([t?"\u09a6\u09be\u09ae \u0993 \u09ae\u09be\u09b8\u09bf\u0995 \u0995\u09cd\u09b7\u09af\u09bc":"Price and monthly wear","farm/fan",s,"machine.save"])
t=s
break
case"partner":t=$.a
s=t?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0":"Partners"
s=new A.a0([t?"\u09ae\u09c2\u09b2\u09a7\u09a8, \u09b2\u09be\u09ad\u09c7\u09b0 \u09ad\u09be\u0997, \u09a4\u09cb\u09b2\u09be":"Capital, share, taken out","ui/users-three",s,"partner.save"])
t=s
break
case"statement":t=$.a
s=t?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Compare with the dealer"
s=new A.a0([t?"\u09b2\u09be\u0987\u09a8 \u09a7\u09b0\u09c7 \u0985\u09ae\u09bf\u09b2":"Differences line by line","ui/receipt",s,"statement.save"])
t=s
break
default:t=$.a
s=t?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae \u0993 \u09a8\u09bf\u099c\u09c7\u09b0 \u0996\u09be\u0993\u09af\u09bc\u09be":"Family work and own use"
s=new A.a0([t?"\u09b2\u09be\u09ad \u09a6\u09c1\u0987\u09ad\u09be\u09ac\u09c7 \u09a6\u09c7\u0996\u09a4\u09c7":"To see the profit both ways","ui/house-line",s,"own.save"])
t=s
break}return t},
qG(a){var t,s,r="temp_c10",q=null,p="humid",o="ammonia_x10",n=A.b([],u.s)
if(a.h(0,r)!=null)n.push(A.a_(A.e(a.h(0,r)),1,q)+"\xb0C")
if(a.h(0,p)!=null){t="\u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be "+A.w(A.y(A.e(a.h(0,p))),q)+"%"
s="humidity "+A.i(a.h(0,p))+"%"
n.push($.a?t:s)}if(a.h(0,o)!=null){t="\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be "+A.a_(A.e(a.h(0,o)),1,q)+" ppm"
s="ammonia "+A.a_(A.e(a.h(0,o)),1,q)+" ppm"
n.push($.a?t:s)}return n},
v7(a,b){var t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(J.b8(t==null?B.h:t,"desk"))A:{if("visit"===b){t=!0
break A}if("lift"===b){t=A.aj(a,"lift")
break A}if("parties"===b||"statement"===b){t=A.aj(a,"see.debts")
break A}if("loan"===b||"machine"===b){t=A.aj(a,"see.money")
break A}if("partner"===b){t=A.aj(a,"farm.manage")
break A}t=!1
break A}else t=A.v6(a,b)
return t},
v6(a,b){var t,s,r="see.money",q="farm.manage",p="see.health"
A:{t=!1
if("visit"===b||"lift"===b)break A
if("hand"===b||"attend"===b){t=A.aj(a,"accept")||A.aj(a,r)
break A}if("ill"===b){t=A.aj(a,"daily")||A.aj(a,"accept")
break A}if("paper"===b){t=A.aj(a,q)
break A}if("contract"===b){if(A.aj(a,r)||A.aj(a,"buy")){t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(t==null)t=B.h
t=J.fe(t,B.S.gab(B.S))}break A}if("vaccines"===b){t=a.h(0,"vaccinations")!=null
break A}if("medicines"===b){t=A.aj(a,p)
break A}if("care"===b||"ration"===b){s=A.aH(a.h(0,"animals"))
if(!s.gE(s))t=b==="ration"||A.aj(a,"look")
break A}if("sick"===b||"inquiry"===b||"advice"===b){t=A.aj(a,p)||A.aj(a,"look")
break A}if("stock"===b||"order"===b||"recipe"===b||"nutrient"===b){t=A.aj(a,"buy")
break A}if("parties"===b||"statement"===b){t=A.aj(a,"see.debts")
break A}if("customer"===b){t=A.aj(a,"sell")&&A.qF(a)
break A}if("loan"===b||"machine"===b||"own"===b){t=A.aj(a,r)
break A}if("partner"===b){t=A.aj(a,q)
break A}if("plot"===b||"silage"===b){t=A.qF(a)
break A}t=!0
break A}return t},
qF(a){var t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(t==null)t=B.h
return J.fe(t,B.U.gab(B.U))},
vg(a){var t,s,r,q,p=A.b([],u.gQ)
for(t=B.f5.gR(),t=t.gq(t);t.j();){s=t.gm()
r=s.a
s=J.pp(s.b,new A.kC(a))
q=A.Y(s,s.$ti.i("p.E"))
s=q.length
if(s!==0)p.push(new A.dz(q,r))}return p},
kk(a,b){var t=b.h(0,"batch_id")
if(t==null)t=b.h(0,"animal_id")
t=A.oW(a,A.q(["about",t==null?b.h(0,"unit_id"):t],u.N,u.z))
if(t==null){t=A.bJ(a,"parties",b.h(0,"party_id"))
t=A.B(t==null?null:t.h(0,"name"))}return t},
oQ(a){var t=u.E
return new A.C(new A.aW(a,t),t.i("t(p.E)").a(new A.kn()),t.i("C<p.E>")).J(0,", ")},
vc(d8,d9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0="on",a1=null,a2="what",a3="told",a4=864e8,a5="generator_min",a6="diesel_ml",a7="temp_low",a8="temp_high",a9="g",b0="count",b1="result",b2="sent_on",b3="advice",b4="name",b5="area_x100",b6="opened_on",b7="lines",b8="items",b9="item_id",c0="am_ml",c1="pm_ml",c2="price_p",c3="fee_p",c4="amount_p",c5="avg_g",c6="dead",c7="number",c8="interest_p",c9=A.f(d9.h(0,"kind")),d0=A.f(d8.h(0,"today")),d1=A.at(A.f(d9.h(0,a0)),d0),d2=A.kk(d8,d9),d3=A.qH(c9).a[1],d4=A.B(d9.h(0,"until")),d5=new A.ky(d9),d6=new A.kx(d3),d7=new A.kw(d9)
switch(c9){case"visitor":t=A.i(d9.h(0,"who"))
s=A.b([A.bk("visitor",A.i(d9.h(0,a2))),d2,A.B(d9.h(0,"why"))],u.m)
if(J.n(d9.h(0,"other_farm"),!0))s.push($.a?"\u0985\u09a8\u09cd\u09af \u0996\u09be\u09ae\u09be\u09b0 \u09a5\u09c7\u0995\u09c7":"came from another farm")
if(J.n(d9.h(0,"cleaned"),!1))s.push($.a?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09a8\u09bf":"not disinfected")
t=d6.$3(t,s,d1)
break
case"safety":t=A.w(A.y(A.e(d9.h(0,"of"))),a1)+"\u099f\u09bf\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 "+A.w(A.y(A.e(d9.h(0,"good"))),a1)+"\u099f\u09bf \u09a0\u09bf\u0995"
s=A.i(d9.h(0,"good"))+" of "+A.i(d9.h(0,"of"))+" in order"
t=$.a?t:s
s=A.b([],u.m)
for(r=u.f.a(d9.h(0,"checks")).gR(),r=r.gq(r);r.j();){q=r.gm()
if(!J.n(q.b,!0)){q=q.a
p="\u09a0\u09bf\u0995 \u09a8\u09c7\u0987: "+A.or(A.i(q))
q="Not so: "+A.or(A.i(q))
s.push($.a?p:q)}}t=d6.$3(t,s,d1)
break
case"isolate":t=d2==null?"":d2
s=A.bk("isolate",A.i(d9.h(0,"why")))
r=A.N(A.f(d9.h(0,a0)))+" \u09a5\u09c7\u0995\u09c7"
q="since "+A.N(A.f(d9.h(0,a0)))
s=A.b([s,$.a?r:q],u.m)
if(d4!=null){r=A.N(d4)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4"
q="until "+A.N(d4)
s.push($.a?r:q)}if(d9.h(0,a3)!=null){r="\u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.i(d9.h(0,a3))
q="told: "+A.i(d9.h(0,a3))
s.push($.a?r:q)}r=d7.$0()
if(r==null){r=A.f(d9.h(0,a0))
r=A.a2(B.c.p(A.A(d0+"T00:00:00Z").L(A.A(r+"T00:00:00Z")).a,a4))}r=d6.$3(t,s,r)
t=r
break
case"power":t=A.km(A.e(d9.h(0,"minutes")))+" \u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u099b\u09bf\u09b2 \u09a8\u09be"
s="No power for "+A.km(A.e(d9.h(0,"minutes")))
t=$.a?t:s
s=A.b([d2],u.m)
if(d9.h(0,a5)!=null){r="\u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0 "+A.km(A.e(d9.h(0,a5)))
q="generator "+A.km(A.e(d9.h(0,a5)))
s.push($.a?r:q)}if(d9.h(0,a6)!=null){r="\u09a1\u09bf\u099c\u09c7\u09b2 "+A.aA(A.e(d9.h(0,a6)))
q="diesel "+A.aA(A.e(d9.h(0,a6)))
s.push($.a?r:q)}t=d6.$3(t,s,d1)
break
case"air":t=d2==null?"":d2
s=A.Y(A.qG(d9),u.T)
if(A.a1(d9.h(0,a7))&&!J.n(d9.h(0,a7),d9.h(0,a8))){r="\u09b8\u09be\u09b0\u09be \u09a6\u09bf\u09a8\u09c7 "+A.a_(A.e(d9.h(0,a7)),1,a1)+" \u09a5\u09c7\u0995\u09c7 "+A.a_(A.e(d9.h(0,a8)),1,a1)+"\xb0C"
q=A.a_(A.e(d9.h(0,a7)),1,a1)+" to "+A.a_(A.e(d9.h(0,a8)),1,a1)+"\xb0C that day"
s.push($.a?r:q)}s.push(A.B(d9.h(0,"sensor")))
t=d6.$3(t,s,d1)
break
case"waste":t=A.bk("waste",A.i(d9.h(0,a2)))
s=A.bk("way",A.i(d9.h(0,"way")))
r=A.b([d2],u.m)
if(d9.h(0,a9)!=null)r.push(A.a3(A.e(d9.h(0,a9))))
if(d9.h(0,b0)!=null){q=A.w(A.y(A.e(d9.h(0,b0))),a1)+"\u099f\u09bf"
p=A.i(d9.h(0,b0))
r.push($.a?q:p)}t=d6.$3(t+", "+s,r,d1)
break
case"sick":t=d2==null?"":d2
s=A.b([],u.m)
for(r=J.a4(u.j.a(d9.h(0,"signs")));r.j();)s.push(A.iF(A.i(r.gm())))
r=d7.$0()
t=d6.$3(t,s,r==null?d1:r)
break
case"inquiry":t=d2==null?"":d2
s=A.b([A.i(d9.h(0,"seen"))],u.m)
if(d9.h(0,b1)!=null){r="\u09ab\u09b2: "+A.i(d9.h(0,b1))
q="result: "+A.i(d9.h(0,b1))
s.push($.a?r:q)}else if(d9.h(0,b2)!=null){r="\u09a8\u09ae\u09c1\u09a8\u09be \u09aa\u09be\u09a0\u09be\u09a8\u09cb "+A.N(A.f(d9.h(0,b2)))+", \u09ab\u09b2 \u0986\u09b8\u09c7\u09a8\u09bf"
q="sample sent "+A.N(A.f(d9.h(0,b2)))+", no result yet"
s.push($.a?r:q)}r=d7.$0()
t=d6.$3(t,s,r==null?d1:r)
break
case"advice":t=A.i(d9.h(0,"text"))
s=A.b([A.B(d9.h(0,"by")),d2],u.m)
r=d7.$0()
t=d6.$3(t,s,r==null?d1:r)
break
case"plot":t=A.i(d9.h(0,b4))
s=A.b([A.B(d9.h(0,"crop"))],u.m)
if(d9.h(0,b5)!=null){r=A.dj(A.e(d9.h(0,b5)),2)+" \u09b6\u09a4\u0995"
q=A.dj(A.e(d9.h(0,b5)),2)+" decimals"
s.push($.a?r:q)}o=A.cU(A.aH(d9.h(0,"cuts")),u.P)
if(u.f.b(o)){r="\u09b6\u09c7\u09b7 \u0995\u09be\u099f\u09be\u09af\u09bc "+A.a3(A.e(o.h(0,a9)))
q="last cut "+A.a3(A.e(o.h(0,a9)))
s.push($.a?r:q)}t=d6.$3(t,s,d4==null?a1:A.at(d4,d0))
break
case"silage":t=A.i(d9.h(0,b4))
s=A.b([A.a3(A.e(d9.h(0,a9)))],u.m)
if(d9.h(0,b6)!=null){r=A.N(A.f(d9.h(0,b6)))+" \u0996\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7"
q="opened "+A.N(A.f(d9.h(0,b6)))
s.push($.a?r:q)}t=d6.$3(t,s,d9.h(0,b6)!=null||d4==null?a1:A.at(d4,d0))
break
case"ration":t=A.i(d9.h(0,b4))
s=A.b([A.bk("ration",A.i(d9.h(0,"for")))],u.m)
for(r=A.aH(d9.h(0,b7)),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),q=q.i("h.E");r.j();){p=r.d
s.push(A.f((p==null?q.a(p):p).h(0,b4)))}t=d6.$2(t,s)
break
case"recipe":t=A.i(d9.h(0,b4))
s=A.b([],u.m)
for(r=A.aH(d9.h(0,b7)),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),p=u.t,q=q.i("h.E");r.j();){n=r.d
if(n==null)n=q.a(n)
m=A.bJ(d8,b8,n.h(0,b9))
m=m==null?a1:m.h(0,b4)
m=A.i(m==null?"":m)
n=A.b([A.e(n.h(0,a9))],p)
l=A.b([10],p)
l=A.cw(A.D(A.m(n),A.m(l)),2)
n=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
s.push(m+" "+(l+" "+n))}t=d6.$2(t,s)
break
case"nutrient":t=A.bJ(d8,b8,d9.h(0,b9))
t=t==null?a1:t.h(0,b4)
t=A.i(t==null?"":t)
s=A.b([],u.m)
for(r=u.f,k=0;k<8;++k){j=B.o[k]
i=r.a(d9.h(0,"values")).h(0,j)
if(A.a1(i)){if(j==="energy")q=A.w(A.y(i),a1)
else{q=A.iE(j)
p=A.a_(i,2,!1)
n=A.aX("\\.?0+$",!0)
q=q+" "+A.w(A.rz(p,n,"",0),a1)+"%"}s.push(q)}}t=d6.$2(t,s)
break
case"order":if(d2==null)t=$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Order"
else t=d2
s=A.b([],u.m)
for(r=A.aH(d9.h(0,b7)),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),q=q.i("h.E");r.j();){p=r.d
if(p==null)p=q.a(p)
s.push(A.i(p.h(0,b4))+" "+A.oq(A.bJ(d8,b8,p.h(0,b9)),A.e(p.h(0,"qty"))))}if(A.oR(d9)>0){r=A.w(A.y(A.oR(d9)),a1)+"\u099f\u09bf \u0995\u09ae \u098f\u09b8\u09c7\u099b\u09c7"
q=""+A.oR(d9)+" came short"
s.push($.a?r:q)}r=d7.$0()
if(r==null)r=d4==null?d1:A.at(d4,d0)
r=d6.$3(t,s,r)
t=r
break
case"statement":t=d2==null?"":d2
s=A.w(A.y(J.aa(A.aH(d9.h(0,b7)).a)),a1)+"\u099f\u09bf \u09b2\u09be\u0987\u09a8"
r=""+J.aa(A.aH(d9.h(0,b7)).a)+" lines"
t=d6.$3(t,A.b([$.a?s:r],u.m),d1)
break
case"customer":t=d2==null?"":d2
s=A.b([],u.m)
if(!J.n(d9.h(0,c0),0)){r="\u09b8\u0995\u09be\u09b2\u09c7 "+A.aA(A.e(d9.h(0,c0)))
q="morning "+A.aA(A.e(d9.h(0,c0)))
s.push($.a?r:q)}if(!J.n(d9.h(0,c1),0)){r="\u09ac\u09bf\u0995\u09be\u09b2\u09c7 "+A.aA(A.e(d9.h(0,c1)))
q="evening "+A.aA(A.e(d9.h(0,c1)))
s.push($.a?r:q)}r=d7.$0()
t=d6.$3(t,s,r==null?d5.$1(c2):r)
break
case"contract":t=d2==null?"":d2
s=A.bJ(d8,"parties",d9.h(0,"party_id"))
s=A.b([A.B(s==null?a1:s.h(0,b4))],u.m)
if(A.a1(d9.h(0,c3))){r="\u0995\u09c7\u099c\u09bf\u09a4\u09c7 "+A.i(d5.$1(c3))
q=A.i(d5.$1(c3))+" a kg"
s.push($.a?r:q)}for(r=A.aH(d9.h(0,"steps")),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),q=q.i("h.E");r.j();){p=r.d
if(p==null)p=q.a(p)
h=J.n(p.h(0,a2),"fcr")
n=A.e(p.h(0,"at"))
g=A.a_(n,h?2:1,a1)
f=A.O(A.e(p.h(0,"p")),a1,!0)
if(h)e="FCR "+g
else{n="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 "+g+"%"
m="deaths "+g+"%"
e=$.a?n:m}if(J.n(p.h(0,"way"),"under")){p=e+"-\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09b9\u09b2\u09c7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 "+f+" \u09ac\u09cb\u09a8\u09be\u09b8"
n="under "+e+" a bonus of "+f+" a kg"
p=$.a?p:n}else{p=e+"-\u098f\u09b0 \u09ac\u09c7\u09b6\u09bf \u09b9\u09b2\u09c7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 "+f+" \u0995\u09be\u099f\u09be"
n="over "+e+" a cut of "+f+" a kg"
p=$.a?p:n}s.push(p)}if(A.h3(d9)>0){r="\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af "+A.a3(A.h3(d9))
q="feed of the company "+A.a3(A.h3(d9))
s.push($.a?r:q)}if(J.n(d9.h(0,"open"),!0)&&A.h5(d8,d9)!=null)s.push($.a?"\u09aa\u09be\u0993\u09a8\u09be \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995":"an estimate until now")
d=d9.h(0,"settled")
if(d==null)d=A.h5(d8,d9)
A:{if(u.f.b(d)){r=A.O(A.e(d.h(0,c4)),a1,!0)
break A}r=a1
break A}r=d6.$3(t,s,r)
t=r
break
case"visit":t=A.qE(d8,d9)
s=A.b([A.B(d9.h(0,"flock"))],u.m)
if(A.a1(d9.h(0,c5))){r="\u0993\u099c\u09a8 "+A.a3(A.e(d9.h(0,c5)))
q="weight "+A.a3(A.e(d9.h(0,c5)))
s.push($.a?r:q)}if(A.a1(d9.h(0,c6))){r="\u09ae\u09c3\u09a4 "+A.w(A.y(A.e(d9.h(0,c6))),a1)
q=A.i(d9.h(0,c6))+" dead"
s.push($.a?r:q)}s.push(A.B(d9.h(0,"seen")))
if(d9.h(0,b3)!=null){r="\u09ac\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.i(d9.h(0,b3))
q="told: "+A.i(d9.h(0,b3))
s.push($.a?r:q)}if(d4!=null&&J.n(d9.h(0,"open"),!0)){r="\u0986\u09ac\u09be\u09b0 \u09af\u09be\u09ac\u09c7\u09a8 "+A.at(d4,d0)
q="next visit "+A.at(d4,d0)
s.push($.a?r:q)}t=d6.$3(t,s,d1)
break
case"lift":t=A.qE(d8,d9)
s=A.B(d9.h(0,"flock"))
r=A.w(A.y(A.e(d9.h(0,"birds"))),a1)+"\u099f\u09bf"
q=A.w(A.y(A.e(d9.h(0,"birds"))),a1)+" birds"
s=A.b([s,$.a?r:q],u.m)
if(A.a1(d9.h(0,a9)))s.push(A.a3(A.e(d9.h(0,a9))))
s.push(A.B(d9.h(0,"vehicle")))
s.push(A.B(d9.h(0,"buyer")))
r=d7.$0()
if(r==null)r=d4==null?d1:A.at(d4,d0)
r=d6.$3(t,s,r)
t=r
break
case"hand":t=new A.kt(d8,d9,d6,d7).$0()
break
case"attend":t=new A.ku(d9,d8,d6,d1).$0()
break
case"ill":t=A.i(d9.h(0,"who"))
if(J.n(d9.h(0,"fever"),!0))s=$.a?"\u099c\u09cd\u09ac\u09b0 \u0986\u099b\u09c7":"has a fever"
else s=$.a?"\u099c\u09cd\u09ac\u09b0 \u09a8\u09c7\u0987":"no fever"
s=A.b([s],u.m)
if(J.n(d9.h(0,"near"),!0))s.push($.a?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09ac\u09be \u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1 \u09a7\u09b0\u09c7\u099b\u09c7\u09a8":"touched ill or dead birds or animals")
if(d9.h(0,a3)!=null){r="\u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.i(d9.h(0,a3))
q="told: "+A.i(d9.h(0,a3))
s.push($.a?r:q)}r=d7.$0()
t=d6.$3(t,s,r==null?d1:r)
break
case"paper":t=A.i(d9.h(0,b4))
s=A.b([],u.m)
if(!J.n(d9.h(0,a2),"other"))s.push(A.bk("paper",A.i(d9.h(0,a2))))
if(d9.h(0,c7)!=null){r="\u09a8\u09ae\u09cd\u09ac\u09b0 "+A.i(d9.h(0,c7))
q="number "+A.i(d9.h(0,c7))
s.push($.a?r:q)}s.push(A.B(d9.h(0,"office")))
r=d4==null
if(!r){q="\u09ae\u09c7\u09af\u09bc\u09be\u09a6 "+A.N(d4)
p="good until "+A.N(d4)
s.push($.a?q:p)}q=d7.$0()
if(q==null){q=a1
c=r?a1:B.c.p(A.A(d4+"T00:00:00Z").L(A.A(d0+"T00:00:00Z")).a,a4)
B:{if(c==null){r=q
break B}r=c<0
if(r){r=$.a?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"Ended"
break B}r="\u0986\u09b0 "+A.a2(c)
p=A.a2(c)+" left"
r=$.a?r:p
break B}}else r=q
r=d6.$3(t,s,r)
t=r
break
case"own":t=d6.$3(A.bk("own",A.i(d9.h(0,a2))),A.b([d1,d2,A.B(d9.h(0,"note"))],u.m),d5.$1(c4))
break
case"loan":t=d2==null?"":d2
s="\u09ae\u09cb\u099f "+A.i(d5.$1(c4))
r="of "+A.i(d5.$1(c4))
s=A.b([$.a?s:r],u.m)
r=A.o(d9.h(0,c8))
if((r==null?0:r)>0){r="\u09b8\u09c1\u09a6 \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8 "+A.i(d5.$1(c8))
q="interest paid "+A.i(d5.$1(c8))
s.push($.a?r:q)}b=A.v5(d9)
if(u.G.b(b)){a=b.a
f=b.b
r="\u09aa\u09b0\u09c7\u09b0 \u0995\u09bf\u09b8\u09cd\u09a4\u09bf "+A.N(a)+", "+A.O(f,a1,!0)
q="next "+A.N(a)+", "+A.O(f,a1,!0)
s.push($.a?r:q)}r=d7.$0()
if(r==null){r="\u09ac\u09be\u0995\u09bf "+A.O(A.e(d9.h(0,c4))-A.e(d9.h(0,"paid_p")),a1,!0)
q=A.O(A.e(d9.h(0,c4))-A.e(d9.h(0,"paid_p")),a1,!0)+" open"
r=$.a?r:q}r=d6.$3(t,s,r)
t=r
break
case"machine":t=A.i(d9.h(0,b4))
s=A.bk("machine",A.i(d9.h(0,a2)))
r=A.e(d9.h(0,c2))
q=A.o(d9.h(0,"end_p"))
if(q==null)q=0
p=u.t
q=A.b([r-q],p)
r=A.b([A.e(d9.h(0,"months"))],p)
r="\u09ae\u09be\u09b8\u09c7 \u0995\u09cd\u09b7\u09af\u09bc "+A.O(A.D(A.m(q),A.m(r)),a1,!0)
q=A.e(d9.h(0,c2))
n=A.o(d9.h(0,"end_p"))
q=A.b([q-(n==null?0:n)],p)
p=A.b([A.e(d9.h(0,"months"))],p)
p="wears "+A.O(A.D(A.m(q),A.m(p)),a1,!0)+" a month"
t=d6.$3(t,A.b([s,d2,$.a?r:p],u.m),d5.$1(c2))
break
case"partner":t=A.i(d9.h(0,b4))
s="\u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8 "+A.i(d5.$1("in_p"))
r="put in "+A.i(d5.$1("in_p"))
s=$.a?s:r
r="\u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8 "+A.i(d5.$1("out_p"))
q="took out "+A.i(d5.$1("out_p"))
t=d6.$3(t,A.b([s,$.a?r:q],u.m),A.dj(A.e(d9.h(0,"share_x100")),2)+"%")
break
default:t=d9.h(0,b4)
t=d6.$3(A.i(t==null?"":t),A.b([d2],u.m),d1)
break}return t},
qE(a,b){var t=A.tB(a,b.h(0,"grant_id"))
t=A.B(t==null?null:t.h(0,"name"))
if(t==null)t=$.a?"\u098f\u0996\u09a8 \u09a6\u09c7\u0996\u09be\u09b0 \u0985\u09a8\u09c1\u09ae\u09a4\u09bf \u09a8\u09c7\u0987":"No longer open to you"
return t},
km(a){var t,s,r,q,p
if(a<60){t=A.w(A.y(a),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
s=""+a+" minutes"
t=$.a?t:s}else{t=B.c.p(a,60)
s=A.w(A.y(t),null)
r=B.c.C(a,60)
q=r===0
p=q?"":" "+A.w(A.y(r),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
p=s+" \u0998\u09a3\u09cd\u099f\u09be"+p
s=q?"":" "+r+" min"
s=""+t+" h"+s
t=$.a?p:s}return t},
oR(a){var t=A.aH(a.h(0,"lines")),s=t.$ti
return new A.C(t,s.i("t(h.E)").a(new A.kp()),s.i("C<h.E>")).gk(0)},
v5(a){var t,s,r,q=A.e(a.h(0,"paid_p"))+A.e(a.h(0,"interest_p")),p=A.Y(A.aH(a.h(0,"dues")),u.P)
B.a.K(p,new A.kl())
t=p.length
s=0
for(;s<p.length;p.length===t||(0,A.G)(p),++s){r=p[s]
q-=A.e(r.h(0,"p"))
if(q<0){p=A.f(r.h(0,"on"))
t=-q
return new A.x(p,t<A.e(r.h(0,"p"))?t:A.e(r.h(0,"p")))}}return null},
ve(a,b){var t,s,r,q,p,o,n,m,l,k,j,i="open",h="id",g="batch_id",f="animal_id",e=A.b([],u.g7),d=b.h(0,"kind")
A:{if("loan"===d&&J.n(b.h(0,i),!0)){t=$.a?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf \u09a6\u09bf\u09a8":"Pay an instalment"
t=A.b([new A.aJ(["ui/coins",t,"loan.pay",A.q(["id",b.h(0,h)],u.N,u.z)])],u.h)
break A}if("contract"===d&&J.n(b.h(0,i),!0)){t=new A.kA(b,a).$0()
break A}if("hand"===d&&J.n(b.h(0,i),!0)){t=$.a?"\u09ac\u09c7\u09a4\u09a8 \u09a6\u09bf\u09a8":"Pay the wage"
s=A.vl(a,b)
r=$.a?"\u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a6\u09bf\u09a8":"Give an advance"
q=u.N
p=u.z
r=A.b([new A.aJ(["ui/hand-coins",t,"wage.pay",s]),new A.aJ(["ui/coins",r,"wage.pay",A.q(["id",b.h(0,h),"what","advance"],q,p)])],u.h)
if(A.kM(a).length!==0){t=$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09cb\u09a8\u09be\u09b8 \u09a6\u09bf\u09a8":"Give a bonus"
r.push(new A.aJ(["ui/coins",t,"wage.pay",A.q(["id",b.h(0,h),"what","bonus"],q,p)]))}t=r
break A}if("partner"===d){t=$.a?"\u099f\u09be\u0995\u09be \u09a6\u09bf\u09b2\u09c7\u09a8 \u09ac\u09be \u09a4\u09c1\u09b2\u09b2\u09c7\u09a8":"Put in or took out"
t=A.b([new A.aJ(["ui/coins",t,"partner.move",A.q(["id",b.h(0,h)],u.N,u.z)])],u.h)
break A}if("plot"===d){t=$.a?"\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"It was cut"
t=A.b([new A.aJ(["farm/grass",t,"plot.cut",A.q(["id",b.h(0,h)],u.N,u.z)])],u.h)
break A}if("recipe"===d){t=$.a?"\u098f\u0987 \u09b0\u09c7\u09b8\u09bf\u09aa\u09bf\u09a4\u09c7 \u09ae\u09c7\u09b6\u09be\u09a8":"Mix this"
s=b.h(0,"item_id")
r=b.h(0,"lines")
q=A.b([],u.t)
for(p=A.aH(b.h(0,"lines")),o=p.$ti,p=new A.l(p,p.gk(0),o.i("l<h.E>")),o=o.i("h.E");p.j();){n=p.d
q.push(A.e((n==null?o.a(n):n).h(0,"g")))}t=A.b([new A.aJ(["farm/feed-sack",t,"feed.mix",A.q(["item_id",s,"lines",r,"made_g",B.a.D(q,0,new A.kB(),u.S)],u.N,u.z)])],u.h)
break A}if("sick"===d&&J.n(b.h(0,i),!0)){t=$.a?"\u0993\u09b7\u09c1\u09a7 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the medicine"
s=b.h(0,g)
if(s==null)s=b.h(0,f)
r=A.b([],u.s)
for(q=J.a4(u.j.a(b.h(0,"signs")));q.j();)r.push(A.iF(A.i(q.gm())))
q=u.N
p=u.z
r=A.q(["about",s,"reason",B.a.J(r,", ")],q,p)
s=$.a?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09c1\u09a8":"Keep apart"
o=b.h(0,g)
t=A.b([new A.aJ(["farm/syringe",t,"treatment.save",r]),new A.aJ(["ui/lock-key",s,"isolate.save",A.q(["about",o==null?b.h(0,f):o,"why","sick"],q,p)])],u.h)
break A}t=B.e1
break A}t=J.a4(t)
s=u.P
r=u.j
while(t.j()){q=t.gm().a
m=q[0]
l=q[1]
k=q[2]
j=q[3]
if(J.b8(r.a(s.a(a.h(0,"me")).h(0,"can")),$.bR().h(0,k).$1(a).b))e.push(new A.dR([j,m,k,l]))}return e},
v8(a,b){var t,s,r,q="feed_g",p=A.h5(a,b),o=A.M(u.N,u.z)
o.l(0,"id",b.h(0,"id"))
t=p!=null
if(t)for(s=0;s<5;++s){r=B.cK[s]
if(A.e(p.h(0,r))>0)o.l(0,r,p.h(0,r))}if(t&&A.e(p.h(0,q))>0)o.l(0,q,p.h(0,q))
return o},
v9(a,b){var t,s,r,q,p,o="kind",n="contract",m="batch_id",l="animal_id",k=A.i(b.h(0,o))
if(!B.hT.A(0,b.h(0,o)))k=J.n(b.h(0,o),n)&&!J.n(b.h(0,"open"),!0)||!A.os(a,k+".save")
else k=!0
if(k)return null
k=u.N
t=A.M(k,u.z)
for(s=b.gR(),s=s.gq(s);s.j();){r=s.gm()
q=A.uz(["kind","on"],k)
if(!J.n(b.h(0,o),n))q.n(0,m)
q.n(0,l)
q.n(0,"good")
q.n(0,"of")
q.n(0,"cuts")
q.n(0,"in_p")
q.n(0,"out_p")
q.n(0,"open")
q.n(0,"ended_on")
q.n(0,"end_note")
q.n(0,"gave")
q.n(0,"settled")
q.n(0,"ours")
q.n(0,"advance_p")
q.n(0,"paid")
if(J.n(b.h(0,o),"attend"))q.n(0,"id")
p=r.a
if(!q.A(0,p))t.l(0,p,r.b)}if(!J.n(b.h(0,o),n)){k=b.h(0,m)
if(k==null)k=b.h(0,l)
if(k!=null)t.l(0,"about",k)}return t},
vb(a,b){var t,s,r,q,p,o,n,m,l=null,k="age_days",j="dead",i="since",h="count",g="water_ml",f=A.bJ(a,"batches",b.h(0,"batch_id")),e=f==null,d=e?l:f.h(0,"figures")
u.Y.a(d)
t=A.f(a.h(0,"today"))
s=A.b([],u.X)
r=A.aH(e?l:f.h(0,"days"))
q=r.$ti
r=new A.l(r,r.gk(0),q.i("l<h.E>"))
q=q.i("h.E")
while(r.j()){e=r.d
if(e==null)e=q.a(e)
if(J.n(e.h(0,"written"),!0))s.push(e)}p=s.length===0?l:B.a.gac(s)
e=A.aH(a.h(0,"holds"))
s=e.$ti
r=s.i("t(h.E)").a(new A.kq(b))
q=A.i(u.f.a(a.h(0,"farm")).h(0,"name"))
o=A.kk(a,b)
if(o==null)o=""
n=u.s
o=A.b([q+": "+o],n)
if(d!=null){q="\u09ac\u09af\u09bc\u09b8 "+A.a2(A.e(d.h(0,k)))+", \u0986\u099b\u09c7 "+A.w(A.y(A.e(d.h(0,"left"))),l)+"\u099f\u09bf, \u09ae\u09cb\u099f \u09ae\u09b0\u09c7\u099b\u09c7 "+A.w(A.y(A.e(d.h(0,j))),l)+"\u099f\u09bf"
d="Age "+A.a2(A.e(d.h(0,k)))+", "+A.w(A.y(A.e(d.h(0,"left"))),l)+" birds, "+A.w(A.y(A.e(d.h(0,j))),l)+" died so far"
o.push($.a?q:d)}d=$.a?"\u09af\u09be \u09a6\u09c7\u0996\u09be \u09af\u09be\u099a\u09cd\u099b\u09c7":"What is seen"
n=A.b([],n)
q=u.g.a(b.h(0,"signs"))
q=J.a4(q==null?B.h:q)
while(q.j())n.push(A.iF(A.i(q.gm())))
q=B.a.J(n,", ")
n=b.h(0,"seen")
o.push(d+": "+q+A.i(n==null?"":n))
if(b.h(0,i)!=null){d=A.N(A.f(b.h(0,i)))+" \u09a5\u09c7\u0995\u09c7"
q="Since "+A.N(A.f(b.h(0,i)))
o.push($.a?d:q)}if(b.h(0,h)!=null){d=A.w(A.y(A.e(b.h(0,h))),l)+"\u099f\u09bf\u09b0"
q=A.i(b.h(0,h))+" of them"
o.push($.a?d:q)}if(p!=null){d=A.at(A.f(p.h(0,"on")),t)
q=A.o(p.h(0,j))
q=A.w(A.y(q==null?0:q),l)
n=A.o(p.h(0,"feed_g"))
q="\u09ae\u09b0\u09c7\u099b\u09c7 "+q+", \u0996\u09be\u09a6\u09cd\u09af "+A.a3(n==null?0:n)
n=p.h(0,j)
n=A.i(n==null?0:n)
m=A.o(p.h(0,"feed_g"))
n="died "+n+", feed "+A.a3(m==null?0:m)
q=$.a?q:n
if(p.h(0,g)==null)n=""
else{n=$.a?"\u09aa\u09be\u09a8\u09bf":"water"
n=", "+n+" "+A.aA(A.e(p.h(0,g)))}o.push(d+": "+q+n)}for(e=e.gq(e),s=new A.aI(e,r,s.i("aI<h.E>"));s.j();){d=e.gm()
r=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
o.push(r+": "+A.i(d.h(0,"medicine"))+", "+A.N(A.f(d.h(0,"starts_on")))+"\u2013"+A.N(A.f(d.h(0,"last_dose_on"))))}if(b.h(0,"note")!=null)o.push(A.i(b.h(0,"note")))
return B.a.J(o,"\n")},
va(a,b){var t,s,r="until",q=A.i(u.f.a(a.h(0,"farm")).h(0,"name")),p=$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"order"
p=A.b([q+", "+p+" "+A.N(A.f(b.h(0,"on")))],u.s)
for(q=A.aH(b.h(0,"lines")),t=q.$ti,q=new A.l(q,q.gk(0),t.i("l<h.E>")),t=t.i("h.E");q.j();){s=q.d
if(s==null)s=t.a(s)
p.push("\u2022 "+A.i(s.h(0,"name"))+": "+A.oq(A.bJ(a,"items",s.h(0,"item_id")),A.e(s.h(0,"qty"))))}if(b.h(0,r)!=null){q="\u09a6\u09b0\u0995\u09be\u09b0 "+A.N(A.f(b.h(0,r)))+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7"
t="Needed by "+A.N(A.f(b.h(0,r)))
p.push($.a?q:t)}if(b.h(0,"note")!=null)p.push(A.i(b.h(0,"note")))
return B.a.J(p,"\n")},
vd(a,b){var t,s,r,q,p,o="last_dose_on",n="antibiotic",m=u.s,l=A.b([],m),k=$.a,j=k?"\u09ae\u09be\u0982\u09b8":"meat",i=k?"\u09a6\u09c1\u09a7":"milk"
k=k?"\u09a1\u09bf\u09ae":"eggs"
k=[new A.x("meat",j),new A.x("milk",i),new A.x("egg",k)]
i=k.length
t=0
for(;t<i;++t){j=k[t]
s=j.b
r=A.f(b.h(0,o))
q=A.ee(A.o(b.h(0,j.a+"_days")),r).b
if(typeof q=="string"){j=A.f(a.h(0,"today"))
if(q===j)j=0
else j=q<j?-1:1
if(j>=0){j=s+" "+A.N(q)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09ac\u09a8\u09cd\u09a7"
r="no "+s+" through "+A.N(q)
l.push($.a?j:r)}}}p=B.a.ak(A.b(["meat","milk","egg"],m),new A.kz(b))
m=b.h(0,"medicine")
if(m==null)m=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
m=A.i(m)
k=A.b([A.kk(a,b),A.B(b.h(0,"reason")),A.B(b.h(0,"dose"))],u.m)
if(J.n(b.h(0,n),!0))k.push($.a?"\u0985\u09cd\u09af\u09be\u09a8\u09cd\u099f\u09bf\u09ac\u09be\u09af\u09bc\u09cb\u099f\u09bf\u0995":n)
if(p)k.push($.a?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7 \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"period not known, ask the vet")
B.a.B(k,l)
return new A.bx(["farm/syringe",m,A.oQ(k),A.at(A.f(b.h(0,o)),A.f(a.h(0,"today")))])},
ko:function ko(a){this.a=a},
kC:function kC(a){this.a=a},
kn:function kn(){},
ky:function ky(a){this.a=a},
kx:function kx(a){this.a=a},
kw:function kw(a){this.a=a},
kt:function kt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ku:function ku(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kv:function kv(a){this.a=a},
kr:function kr(){},
ks:function ks(){},
kp:function kp(){},
kl:function kl(){},
kA:function kA(a,b){this.a=a
this.b=b},
kB:function kB(){},
kq:function kq(a){this.a=a},
kz:function kz(a){this.a=a},
vh(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="dead",a4=u.N,a5=u.f,a6=A.M(a4,a5),a7=u.g.a(a8.h(0,"days"))
a7=J.J(a7==null?B.h:a7,a5)
t=a7.$ti
a7=new A.l(a7,a7.gk(0),t.i("l<h.E>"))
t=t.i("h.E")
while(a7.j()){s=a7.d
if(s==null)s=t.a(s)
a6.l(0,A.f(s.h(0,"on")),s)}a5=A.M(a4,a5)
for(a7=new A.a6(a6,a6.$ti.i("a6<1,2>")).gq(0);a7.j();){t=a7.d
r=t.a
q=t.b
if(J.n(q.h(0,"written"),!0)||q.h(0,"eggs")!=null)a5.l(0,r,q)}r=a5.I(a9)?a9:A.T(a9,-1)
a7=u.Y.a(a8.h(0,"figures"))
p=A.o(a7==null?a2:a7.h(0,"left"))
if(!a5.I(r)||p==null)return a2
o=new A.kI()
a7=u.S
n=A.M(a4,a7)
m=A.T(r,-7)
q=a9
l=p
for(;;){if(q===m)t=0
else t=q<m?-1:1
if(!(t>=0))break
k=a6.h(0,q)
t=o.$2(k,a3)
s=o.$2(k,"culled")
if(typeof t!=="number")return t.ad()
if(typeof s!=="number")return A.aw(s)
j=o.$2(k,"sold")
if(typeof j!=="number")return A.aw(j)
i=o.$2(k,"moved")
if(typeof i!=="number")return A.aw(i)
h=o.$2(k,"came")
if(typeof h!=="number")return A.aw(h)
l+=t+s+j+i-h
n.l(0,q,l)
q=B.e.v(A.A(q+"T00:00:00Z").H(-864e8).G(),0,10)}g=new A.kG(a5,n)
f=new A.kH(r)
e=A.M(a4,a7)
for(d=!1,c=0;c<3;++c){b={}
a6=B.cZ[c]
b.a=null
a=a6.a
b.a=a
a0=g.$2(r,a)
if(a0==null)continue
t=A.fG(f.$1(new A.kD(b,g)),b0,a0).a
if(t[3]!=="low")continue
s=t[1]
s.toString
e.l(0,a6.b,s)
d=d||t[2]}a6=new A.kJ(a5,o)
a0=e.I("feed")?a2:a6.$1(r)
if(a0!=null){a6=A.fG(f.$1(a6),2*b0,a0).a
if(a6[3]==="high"){t=a6[1]
t.toString
e.l(0,"water_high",t)
d=d||a6[2]}}a1=o.$2(a5.h(0,r),a3)
a5=A.Y(new A.dl(f.$1(new A.kE(a5,o)),u.gn),a7)
if(a1>=5){a6=a5.length
a5=a6>=3&&a1*a6>=3*B.a.D(a5,0,new A.kF(),u.H)}else a5=!1
if(a5)e.l(0,a3,a1)
if(e.a===0)a4=a2
else{a5=A.Y(new A.ag(e,e.$ti.i("ag<1>")),a4)
a4=A.q(["on",r,"what",a5,"change",e,"estimated",d],a4,u.z)}return a4},
kI:function kI(){},
kG:function kG(a,b){this.a=a
this.b=b},
kH:function kH(a){this.a=a},
kD:function kD(a,b){this.a=a
this.b=b},
kJ:function kJ(a,b){this.a=a
this.b=b},
kE:function kE(a,b){this.a=a
this.b=b},
kF:function kF(){},
eO(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
kK(a,b){var t=u.f
return A.eO(t.b(a.h(0,"books"))?t.a(a.h(0,"books")).h(0,b):null)},
kP(a){var t,s,r,q=A.b([],u.X)
for(t=A.kK(a,"hand"),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.n(r.h(0,"open"),!0))q.push(r)}B.a.K(q,new A.kQ())
return q},
kN(a,b){var t=A.kK(a,"hand"),s=t.$ti
return A.af(new A.C(t,s.i("t(h.E)").a(new A.kO(b)),s.i("C<h.E>")),u.P)},
qK(a,b){var t=A.kK(a,"attend"),s=t.$ti
s=A.af(new A.C(t,s.i("t(h.E)").a(new A.kS(b)),s.i("C<h.E>")),u.P)
t=s==null?null:J.H(s,"marks")
u.Y.a(t)
if(t==null)t=B.i
return t.af(0,u.N,u.S)},
kT(a){var t=A.b([B.e.v(A.f(a.h(0,"today")),0,7)],u.s)
while(t.length<3)B.a.n(t,B.e.v(B.e.v(A.A(B.a.gac(t)+"-01T00:00:00Z").H(-864e8).G(),0,10),0,7))
return t},
eP(a,a0,a1){var t,s,r,q,p,o,n,m,l,k,j=864e8,i=a1+"-01",h=A.T(B.e.v(A.T(i,32),0,7)+"-01",-1),g=B.c.p(A.A(h+"T00:00:00Z").L(A.A(i+"T00:00:00Z")).a,j),f=new A.kY(),e=new A.kX().$2(i,A.f(a0.h(0,"from"))),d=f.$2(h,A.f(a.h(0,"today"))),c=A.B(a0.h(0,"ended_on")),b=f.$2(d,c==null?h:c)
for(d=A.kK(a,"attend"),c=d.$ti,d=new A.l(d,d.gk(0),c.i("l<h.E>")),t=u.f,c=c.i("h.E"),s=0,r=0;d.j();){q=d.d
if(q==null)q=c.a(q)
p=A.f(q.h(0,"on"))
o=A.o(t.a(q.h(0,"marks")).h(0,a0.h(0,"id")))
q=!0
if(o!=null){if(p===e)n=0
else n=p<e?-1:1
if(n>=0){if(p===b)q=0
else q=p<b?-1:1
q=q>0}}if(q)continue
s+=o
r+=2-o}m=A.o(a0.h(0,"rate_p"))
if(m==null)l=null
else{d=A.f(a0.h(0,"pay"))
c=B.e.u(e,b)>0?0:B.c.p(A.A(b+"T00:00:00Z").L(A.A(e+"T00:00:00Z")).a,j)+1
l=A.pM(r,c,g+1,d,s,m)}g=A.b([],u.t)
for(d=A.eO(a0.h(0,"paid")),c=d.$ti,d=new A.l(d,d.gk(0),c.i("l<h.E>")),c=c.i("h.E");d.j();){t=d.d
if(t==null)t=c.a(t)
if(J.n(t.h(0,"what"),"wage")&&J.n(t.h(0,"month"),a1))g.push(A.e(t.h(0,"amount_p")))}k=B.a.D(g,0,new A.kW(),u.S)
return new A.dU([r,l,l!=null&&l>k?l-k:0,k,s])},
c3(a){var t,s,r
if((a&1)===0)t=A.a2(B.c.p(a,2))
else{t=a===1
s=(t?"":A.w(A.y(B.c.p(a,2)),null)+" \u09a6\u09bf\u09a8 \u0993 ")+"\u0986\u09a7\u09be \u09a6\u09bf\u09a8"
r=(t?"":""+B.c.p(a,2)+" and ")+"a half day"
t=$.a?s:r}return t},
qJ(a,b){var t=A.kT(a),s=A.V(t)
return new A.C(t,s.i("t(1)").a(new A.kL(b)),s.i("C<1>"))},
vl(a,b){var t,s,r=A.qJ(a,b).cz(0,new A.l_(a,b),new A.l0(a)),q=u.N,p=u.z,o=A.M(q,p)
o.l(0,"id",b.h(0,"id"))
o.l(0,"what","wage")
t=A.eP(a,b,r).a[2]
s=A.o(b.h(0,"advance_p"))
if(s==null)s=0
q=A.M(q,p)
q.l(0,"month",r)
p=t>0
if(p)q.l(0,"amount_p",t)
if(p&&s>0)q.l(0,"less_p",s<t?s:t)
o.B(0,q)
return o},
kM(a){var t=A.Y(A.eO(a.h(0,"batches")),u.P)
B.a.B(t,A.eO(a.h(0,"past")))
return t},
qL(a,b){return new A.bO(A.vj(a,b),u.dj)},
vj(a,b){return function(){var t=a,s=b
var r=0,q=2,p=[],o,n,m,l,k,j,i,h,g,f,e,d,c,a0
return function $async$qL(a1,a2,a3){if(a2===1){p.push(a3)
r=q}for(;;)switch(r){case 0:a0=A.kN(t,s.h(0,"id"))
if(a0==null){r=1
break}o=A.o(a0.h(0,"advance_p"))
if(o==null)o=0
n=A.o(s.h(0,"amount_p"))
m=A.o(s.h(0,"less_p"))
if(m==null)m=0
l=new A.kV()
r=J.n(s.h(0,"what"),"wage")&&typeof s.h(0,"month")=="string"?3:4
break
case 3:k=A.kg(A.f(s.h(0,"month")))
j=A.eP(t,a0,A.f(s.h(0,"month"))).a
i=A.c3(j[4])
h=A.c3(j[0])
g=j[1]
k=k+": \u0995\u09be\u099c "+i+", \u0985\u09a8\u09c1\u09aa\u09b8\u09cd\u09a5\u09bf\u09a4 "+h+"\u0964 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u09b9\u09af\u09bc "+A.i(l.$1(g==null?0:g))+", \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7 "+A.i(l.$1(j[3]))+", \u09ac\u09be\u0995\u09bf "+A.i(l.$1(j[2]))+"\u0964"
i=A.kg(A.f(s.h(0,"month")))
h=A.c3(j[4])
g=A.c3(j[0])
f=j[1]
j=i+": came "+h+", away "+g+". That makes "+A.i(l.$1(f==null?0:f))+"; paid "+A.i(l.$1(j[3]))+", open "+A.i(l.$1(j[2]))+"."
r=5
return a1.b=$.a?k:j,1
case 5:case 4:if(J.n(s.h(0,"what"),"bonus")){k=A.o(a0.h(0,"bonus_p"))
k=(k==null?0:k)>0}else k=!1
r=k?6:7
break
case 6:k=A.kM(t)
j=A.V(k)
e=A.af(new A.C(k,j.i("t(1)").a(new A.kU(s)),j.i("C<1>")),u.P)
k=e==null
j=k?null:e.h(0,"figures")
u.Y.a(j)
d=A.o(j==null?null:j.h(0,"sold"))
if(d==null)d=0
c=A.e(a0.h(0,"bonus_p"))
r=!k?8:9
break
case 8:k=d*c
j="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.w(A.y(d),null)+"\u099f\u09bf \xd7 "+A.O(c,null,!1)+" = "+A.i(l.$1(k))
k=A.w(A.y(d),null)+" sold \xd7 "+A.O(c,null,!1)+" = "+A.i(l.$1(k))
r=10
return a1.b=$.a?j:k,1
case 10:case 9:case 7:r=o>0?11:12
break
case 11:k="\u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a8\u09c7\u0993\u09af\u09bc\u09be \u0986\u099b\u09c7 "+A.i(l.$1(o))+"\u0964"
j="Advance still open: "+A.i(l.$1(o))+"."
r=13
return a1.b=$.a?k:j,1
case 13:case 12:r=!J.n(s.h(0,"what"),"advance")&&n!=null&&m>0&&m<=n?14:15
break
case 14:k=n-m
j="\u09b9\u09be\u09a4\u09c7 \u09a6\u09c7\u09ac\u09c7\u09a8 "+A.i(l.$1(k))+"\u0964"
k="You hand over "+A.i(l.$1(k))+"."
r=16
return a1.b=$.a?j:k,1
case 16:case 15:case 1:return 0
case 2:return a1.c=p.at(-1),3}}}},
vi(a,b){var t,s,r,q,p,o,n=null,m=A.eP(a,b,B.a.gF(A.kT(a))),l=A.o(b.h(0,"rate_p")),k=A.o(b.h(0,"advance_p"))
if(k==null)k=0
t=A.qJ(a,b).D(0,0,new A.kR(a,b),u.S)
s=A.b([],u.s)
r=A.B(b.h(0,"work"))
if(r!=null)s.push(r)
r=l==null
if(!r){if(J.n(b.h(0,"pay"),"day")){q="\u09a6\u09bf\u09a8\u09c7 "+A.O(l,n,!0)
p=A.O(l,n,!0)+" a day"
q=$.a?q:p}else{q="\u09ae\u09be\u09b8\u09c7 "+A.O(l,n,!0)
p=A.O(l,n,!0)+" a month"
q=$.a?q:p}s.push(q)}q=m.a
p=q[4]
if(p>0){p="\u098f \u09ae\u09be\u09b8\u09c7 \u0995\u09be\u099c "+A.c3(p)
o="came "+A.c3(q[4])+" this month"
s.push($.a?p:o)}p=q[0]
if(p>0){p="\u0985\u09a8\u09c1\u09aa\u09b8\u09cd\u09a5\u09bf\u09a4 "+A.c3(p)
q="away "+A.c3(q[0])
s.push($.a?p:q)}if(k>0){q="\u0985\u0997\u09cd\u09b0\u09bf\u09ae "+A.O(k,n,!0)
p="advance "+A.O(k,n,!0)
s.push($.a?q:p)}if(r)r=n
else{r="\u09ac\u09be\u0995\u09bf "+A.O(t,n,!0)
q=A.O(t,n,!0)+" open"
r=$.a?r:q}return new A.dD(s,r)},
vk(a,b){var t,s,r,q,p,o,n,m,l,k=null,j="less_p",i=A.b([],u.gH)
for(t=A.eO(b.h(0,"paid")),s=t.$ti.i("b1<h.E>"),t=new A.b1(t,s),t=new A.l(t,t.gk(0),s.i("l<a8.E>")),r=u.P,q=u.s,s=s.i("a8.E");t.j();){p=t.d
if(p==null)p=s.a(p)
o=A.oT(A.i(p.h(0,"what")))
n=A.b([A.N(A.f(p.h(0,"on")))],q)
if(typeof p.h(0,"month")=="string")n.push(A.kg(A.f(p.h(0,"month"))))
m=A.kM(a)
l=A.V(m)
l=A.af(new A.C(m,l.i("t(1)").a(new A.kZ(p)),l.i("C<1>")),r)
m=A.B(l==null?k:J.H(l,"name"))
if(m!=null)n.push(m)
m=A.o(p.h(0,j))
if((m==null?0:m)>0){m="\u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a5\u09c7\u0995\u09c7 \u0995\u09be\u099f\u09be "+A.O(A.e(p.h(0,j)),k,!0)
l=A.O(A.e(p.h(0,j)),k,!0)+" off the advance"
n.push($.a?m:l)}i.push(new A.dK(o,B.a.J(n,", "),A.O(A.e(p.h(0,"amount_p")),k,!0)))}return i},
oT(a){var t
switch(a){case"wage":t=$.a?"\u09ac\u09c7\u09a4\u09a8":"Wage"
break
case"advance":t=$.a?"\u0985\u0997\u09cd\u09b0\u09bf\u09ae":"Advance"
break
default:t=$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09cb\u09a8\u09be\u09b8":"Bonus for a batch"
break}return t},
ha(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
tR(a,b){var t=new A.hb(a,b),s=t.$1("batches")
s=s==null?null:J.H(s,"unit_id")
if(s==null){s=t.$1("animals")
s=s==null?null:J.H(s,"unit_id")}if(s==null){t=t.$1("units")
t=t==null?null:J.H(t,"id")}else t=s
return t},
tS(a){var t,s,r,q,p,o,n,m=A.f(a.h(0,"today")),l=A.l9(a),k=A.M(u.N,u.z)
for(t=A.ha(a.h(0,"tasks")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
k.l(0,"own:"+A.i(r.h(0,"id")),r.h(0,"for_id"))}t=A.b([],u.fW)
for(s=A.ha(a.h(0,"people")),r=s.$ti,s=new A.l(s,s.gk(0),r.i("l<h.E>")),r=r.i("h.E");s.j();){q=s.d
t.push(new A.he(q==null?r.a(q):q,k,a,l,m).$0())}k=A.b([],u.dL)
for(B.a.K(t,new A.hf()),s=t.length,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){r=t[p].a
if(r[4]){q=r[1]
o=r[3]
n=r[2]
k.push(new A.dT([r[0],q,n,o]))}}return k},
ol(a,b){var t,s,r,q=A.b([],u.s)
for(t=A.bp(b,0,A.f7(3,"count",u.S),A.V(b).c),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<a8.E>")),s=s.i("a8.E");t.j();){r=t.d
q.push(A.l4(a,r==null?s.a(r):r).b)}t=b.length
if(t>3){t="\u0986\u09b0\u0993 "+A.w(A.y(t-3),null)+"\u099f\u09bf"
s=""+(b.length-3)+" more"
q.push($.a?t:s)}return B.a.J(q,", ")},
kQ:function kQ(){},
kO:function kO(a){this.a=a},
kS:function kS(a){this.a=a},
kX:function kX(){},
kY:function kY(){},
kW:function kW(){},
kL:function kL(a){this.a=a},
l_:function l_(a,b){this.a=a
this.b=b},
l0:function l0(a){this.a=a},
kV:function kV(){},
kU:function kU(a){this.a=a},
kR:function kR(a,b){this.a=a
this.b=b},
kZ:function kZ(a){this.a=a},
hb:function hb(a,b){this.a=a
this.b=b},
hc:function hc(a){this.a=a},
he:function he(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hg:function hg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hd:function hd(a){this.a=a},
hf:function hf(){},
w(a,b){return(b==null?$.a:b)?A.ob(a,A.aX("[0-9]",!0),u.A.a(u.W.a(new A.ke())),null):a},
v0(a){var t=A.ob(a,A.aX("[\u09e6-\u09ef]",!0),u.A.a(u.W.a(new A.kh())),null),s=A.aX("[,\\s]",!0),r=A.f9(t,s,"")
t=A.aX("^\\d{1,15}$",!0)
return t.b.test(r)?A.b7(r):null},
y(a){var t,s,r=""+Math.abs(a),q=r.length
if(q<=3)return(a<0?"\u2212":"")+r
q-=3
t=A.ob(B.e.v(r,0,q),A.aX("(\\d)(?=(\\d\\d)+$)",!0),u.A.a(u.W.a(new A.kf())),null)
s=a<0?"\u2212":""
return s+t+","+B.e.ah(r,q)},
a_(a,b,c){var t,s,r,q=[1,10,100,1000]
if(!(b>=0&&b<q.length))return A.j(q,b)
t=q[b]
s=Math.abs(a)
r=b===0?"":"."+B.e.ap(B.c.t(B.c.C(s,t)),b,"0")
q=a<0?"\u2212":""
return A.w(q+A.y(B.c.X(s,t))+r,c)},
O(a,b,c){var t,s,r
A.e(a)
A.f4(c)
A.re(b)
t=c&&B.c.C(a,100)===0
s=Math.abs(a)
r=t?A.w(A.y(B.c.p(s,100)),b):A.a_(s,2,b)
return(a<0?"\u2212":"")+"\u09f3"+r},
a2(a){var t=A.w(A.y(a),null)+" \u09a6\u09bf\u09a8",s=a===1?"1 day":A.w(A.y(a),null)+" days"
return $.a?t:s},
N(a){var t,s,r,q=A.A(a),p=A.oK(q)-1
if(!(p>=0&&p<12))return A.j(B.p,p)
t=B.p[p]
p=A.w(""+A.oJ(q),null)
s=t.a
r=t.b
s=$.a?s:r
return p+" "+s},
kg(a){var t,s,r,q=A.b7(B.e.ah(a,5))-1
if(!(q>=0&&q<12))return A.j(B.p,q)
t=B.p[q]
s=B.e.v(a,0,4)
q=t.a
r=t.b
q=$.a?q:r
return q+" "+A.w(s,null)},
at(a,b){var t
switch(B.c.p(A.A(b+"T00:00:00Z").L(A.A(a+"T00:00:00Z")).a,864e8)){case 0:t=$.a?"\u0986\u099c":"Today"
break
case 1:t=$.a?"\u0997\u09a4\u0995\u09be\u09b2":"Yesterday"
break
case-1:t=$.a?"\u0986\u0997\u09be\u09ae\u09c0\u0995\u09be\u09b2":"Tomorrow"
break
default:t=A.N(a)
break}return t},
oO(a){var t,s,r,q,p=A.b7(B.e.v(a,0,2)),o=B.e.ah(a,3)
if(p<4||p>=20)t="\u09b0\u09be\u09a4"
else if(p<6)t="\u09ad\u09cb\u09b0"
else{if(p<12)s="\u09b8\u0995\u09be\u09b2"
else if(p<15)s="\u09a6\u09c1\u09aa\u09c1\u09b0"
else s=p<18?"\u09ac\u09bf\u0995\u09be\u09b2":"\u09b8\u09a8\u09cd\u09a7\u09cd\u09af\u09be"
t=s}r=B.c.C(p,12)
if(r===0)r=12
s=""+r+":"
if($.a)s=t+" "+A.w(s+o,null)
else{q=p<12?"am":"pm"
q=s+o+" "+q
s=q}return s},
qU(a){var t
switch(a){case"bag":t=$.a?"\u09ac\u09b8\u09cd\u09a4\u09be":"bags"
break
case"mon":t=$.a?"\u09ae\u09a3":"maunds"
break
default:t=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
break}return t},
qT(a){var t
switch(a){case"hali":t=$.a?"\u09b9\u09be\u09b2\u09bf":"hali"
break
case"dozen":t=$.a?"\u09a1\u099c\u09a8":"dozen"
break
case"tray":t=$.a?"\u099f\u09cd\u09b0\u09c7":"trays"
break
default:t=$.a?"\u099f\u09bf":"eggs"
break}return t},
a3(a){var t=u.t,s=A.b([A.e(a)],t)
t=A.b([10],t)
t=A.cw(A.D(A.m(s),A.m(t)),2)
s=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
return t+" "+s},
aA(a){var t=u.t,s=A.b([a],t)
t=A.b([100],t)
t=A.cw(A.D(A.m(s),A.m(t)),1)
s=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return t+" "+s},
dj(a,b){var t=A.a_(a,b,!1),s=b===0?"":A.aX("\\.?0+$",!0)
A.qB(0,0,t.length,"startIndex")
return A.w(A.rz(t,s,"",0),null)},
cw(a,b){var t=b===1?10:100
if(B.c.C(a,t)===0)return A.w(A.y(B.c.X(a,t)),null)
if(b===2&&B.c.C(a,10)===0)return A.a_(B.c.p(a,10),1,null)
return A.a_(a,b,null)},
ke:function ke(){},
kh:function kh(){},
kf:function kf(){},
di:function di(a){this.a=a},
ap(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
l9(e0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6="state",c7="id",c8="placed_on",c9=864e8,d0="batch_id",d1="animal_id",d2="name",d3="unit_id",d4="in_store",d5=u.P,d6=d5.a(e0.h(0,"me")),d7=u.j.a(d6.h(0,"can")),d8=A.f(e0.h(0,"today")),d9=J.Q(d7)
if(!d9.A(d7,"daily"))return A.b([],u.X)
t=d5.a(e0.h(0,"farm")).h(0,"settings")
s=u.f
r=s.b(t)?t:B.i
q=A.ap(e0.h(0,"marks"))
p=A.b([],u.X)
if(J.n(d5.a(e0.h(0,"farm")).h(0,"mode"),"easy")){o=u.g.a(r.h(0,"extras"))
n=J.b8(o==null?B.h:o,"weigh")}else n=!0
m=new A.la(q,d8,p)
for(o=A.ap(e0.h(0,"batches")),l=o.$ti,o=new A.l(o,o.gk(0),l.i("l<h.E>")),k=u.N,j=u.z,i=u.ab,h=u.g,g=u.b1,f=d8+"T00:00:00Z",l=l.i("h.E");o.j();){e=o.d
if(e==null)e=l.a(e)
if(!B.hR.A(0,e.h(0,c6)))continue
d=A.f(e.h(0,c7))
c=A.qQ(e,d8)
if(c.length!==0)m.$4$about$n("missing:"+d,B.a.gF(c),d,c.length)
if(!A.qP(e).A(0,d8)){b=A.B(r.h(0,"time_daily"))
if(b==null)b="07:00"
m.$4$about$time("daily:"+d,d8,d,b)}b=A.B(d5.a(e.h(0,"figures")).h(0,"avg_on"))
if(b==null)b=A.f(e.h(0,c8))
a=A.o(r.h(0,"weigh_days"))
if(a==null)a=7
a0=B.e.v(A.A(b+"T00:00:00Z").H(864e8*a).G(),0,10)
if(n){if(a0===d8)b=0
else b=a0<d8?-1:1
b=b<=0}else b=!1
if(b)m.$3$about("weigh:"+d,a0,d)
b=A.o(r.h(0,"signal_percent"))
a1=A.vh(e,d8,b==null?15:b)
if(a1!=null){b=A.f(a1.h(0,"on"))
a=A.aM(k,j)
a.B(0,a1)
a.T(0,"on")
m.$4$about$more("signal:"+d,b,d,a)}a2=s.b(e.h(0,"plan"))?s.a(e.h(0,"plan")):B.i
a3=A.f(e.h(0,c8))
e=A.A(f)
b=a3+"T00:00:00Z"
a=A.A(b)
a4=B.c.p(e.b-a.b+1000*(e.a-a.a),c9)
a=h.a(a2.h(0,"feed"))
e=A.Y(J.J(a==null?B.h:a,s),s)
a=A.b([],g)
for(a5=e.length,a6=0;a6<e.length;e.length===a5||(0,A.G)(e),++a6)a.push(new A.cd(A.e(e[a6].h(0,"day")),null))
a5=A.b([],g)
a7=h.a(a2.h(0,"widen"))
a7=J.a4(a7==null?B.h:a7)
while(a7.j())a5.push(new A.cd(A.e(a7.gm()),null))
a7=A.b([],g)
a8=h.a(a2.h(0,"light"))
a8=J.J(a8==null?B.h:a8,s)
a9=a8.$ti
a8=new A.l(a8,a8.gk(0),a9.i("l<h.E>"))
a9=a9.i("h.E")
while(a8.j()){b0=a8.d
if(b0==null)b0=a9.a(b0)
a7.push(new A.cd(A.e(b0.h(0,"day")),A.o(b0.h(0,"min"))))}b1=A.q(["feed_step",a,"widen",a5,"light",a7],k,i)
for(a=new A.bY(b1,b1.r,b1.e,A.E(b1).i("bY<1,2>"));a.j();){a5=a.d
b2=a5.a
a5=J.pp(a5.b,new A.lb(a4))
b3=A.Y(a5,a5.$ti.i("p.E"))
if(b3.length===0)continue
b4=B.a.az(b3,new A.lc())
a5=B.e.v(A.A(b).H(864e8*b4.a).G(),0,10)
a7=A.M(k,j)
if(b2==="feed_step")a7.l(0,"what",[B.a.b6(e,new A.ld(b4)).h(0,"stage")])
m.$5$about$more$n(b2+":"+d,a5,d,a7,b4.b)}}for(s=A.ap(e0.h(0,"vaccinations")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<h.E>")),o=o.i("h.E");s.j();){l=s.d
if(l==null)l=o.a(l)
a0=A.f(l.h(0,"due_on"))
if(J.n(l.h(0,c6),"due")){i=B.e.v(A.A(f).H(1728e8).G(),0,10)
if(a0===i)i=0
else i=a0<i?-1:1
i=i<=0}else i=!1
if(i){i=A.i(l.h(0,c7))
g=l.h(0,d0)
m.$4$about$more("vaccine:"+i,a0,A.B(g==null?l.h(0,d1):g),A.q(["title",l.h(0,d2),"until",l.h(0,"until_on")],k,j))}}for(s=A.ap(e0.h(0,"units")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<h.E>")),o=o.i("h.E");s.j();){l=s.d
if(l==null)l=o.a(l)
b5=A.B(l.h(0,"rest_until"))
i=!1
if(J.n(l.h(0,c6),"resting"))if(b5!=null){if(b5===d8)i=0
else i=b5<d8?-1:1
i=i<=0}if(i)m.$3$about("rest:"+A.i(l.h(0,c7)),b5,A.f(l.h(0,c7)))}for(s=A.ap(e0.h(0,"plans")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<h.E>")),o=o.i("h.E");s.j();){l=s.d
if(l==null)l=o.a(l)
b6=A.f(l.h(0,"place_on"))
b7=B.e.v(A.A(b6+"T00:00:00Z").H(-6048e8).G(),0,10)
if(b6===d8)i=0
else i=b6<d8?-1:1
if(i<=0)m.$4$about$n("place:"+A.i(l.h(0,c7)),b6,A.B(l.h(0,d3)),A.e(l.h(0,"birds")))
else{if(b7===d8)i=0
else i=b7<d8?-1:1
if(i<=0){i=A.i(l.h(0,c7))
g=A.B(l.h(0,d3))
l=A.e(l.h(0,"birds"))
m.$5$about$more$n("book:"+i,b7,g,A.q(["on",b6],k,j),l)}}}for(s=A.ap(e0.h(0,"hatches")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<h.E>")),o=o.i("h.E");s.j();){l=s.d
if(l==null)l=o.a(l)
if(l.h(0,"hatched_on")!=null)continue
i=A.f(l.h(0,"set_on"))
g=A.e(l.h(0,"days"))
b8=B.e.v(A.A(i+"T00:00:00Z").H(864e8*g).G(),0,10)
g=A.f(l.h(0,"set_on"))
i=A.e(l.h(0,"check_day"))
b9=B.e.v(A.A(g+"T00:00:00Z").H(864e8*i).G(),0,10)
if(b8===d8)i=0
else i=b8<d8?-1:1
if(i<=0){i=A.i(l.h(0,c7))
g=A.e(l.h(0,"eggs"))
m.$4$more$n("hatch:"+i,b8,A.q(["title",l.h(0,d2)],k,j),g)}else{if(b9===d8)i=0
else i=b9<d8?-1:1
if(i<=0&&l.h(0,"checked_on")==null){i=A.i(l.h(0,c7))
g=A.e(l.h(0,"eggs"))
m.$4$more$n("candle:"+i,b9,A.q(["title",l.h(0,d2)],k,j),g)}}}s=A.ap(e0.h(0,"animals"))
o=s.$ti
c0=new A.C(s,o.i("t(h.E)").a(new A.le()),o.i("C<h.E>")).gk(0)
if(c0>0)for(a6=0;a6<2;++a6){s={}
o=B.b3[a6]
s.a=null
s.a=o.a
c1=o.b
o=h.a(e0.h(0,"milk"))
o=J.J(o==null?B.h:o,d5)
if(!o.Y(o,new A.lf(s,d8))){s=s.a
o=A.B(r.h(0,"time_"+s))
if(o==null)o=c1
m.$4$n$time("milk:"+s,d8,c0,o)}}A.vt(e0,r,m)
A.vs(e0,m)
for(d5=A.ap(e0.h(0,"items")),s=d5.$ti,d5=new A.l(d5,d5.gk(0),s.i("l<h.E>")),s=s.i("h.E");d5.j();){o=d5.d
if(o==null)o=s.a(o)
l=A.e(o.h(0,d4))
i=A.o(o.h(0,"use_per_day"))
if(i==null)i=0
if(i>0)c2=B.c.X(l>0?l:0,i)
else c2=null
if(J.n(o.h(0,"kind"),"feed")&&c2!=null&&c2<=3)m.$4$about$n("feed_low:"+A.i(o.h(0,c7)),d8,A.f(o.h(0,c7)),c2)
else if(o.h(0,"low_qty")!=null&&A.e(o.h(0,d4))<A.e(o.h(0,"low_qty")))m.$4$about$n("stock_low:"+A.i(o.h(0,c7)),d8,A.f(o.h(0,c7)),A.e(o.h(0,d4)))
c3=A.B(o.h(0,"expires_on"))
l=!1
if(c3!=null)if(A.e(o.h(0,d4))>0){l=B.e.v(A.A(f).H(2592e9).G(),0,10)
if(c3===l)l=0
else l=c3<l?-1:1
l=l<=0}if(l){l=A.i(o.h(0,c7))
o=A.f(o.h(0,c7))
i=A.A(c3+"T00:00:00Z")
h=A.A(f)
m.$4$about$n("expires:"+l,c3,o,B.c.p(i.b-h.b+1000*(i.a-h.a),c9))}}for(d5=A.ap(e0.h(0,"holds")),s=d5.$ti,d5=new A.l(d5,d5.gk(0),s.i("l<h.E>")),o=u.s,s=s.i("h.E");d5.j();){l=d5.d
if(l==null)l=s.a(l)
i=A.b([],o)
for(a6=0;a6<3;++a6){c4=B.K[a6]
h=c4+"_days"
g=A.o(l.h(0,h))
if((g==null?0:g)>0){g=A.f(l.h(0,"last_dose_on"))
g=A.ee(A.o(l.h(0,h)),g).a===d8
h=g}else h=!1
if(h)i.push(c4)}if(i.length!==0){h=A.i(l.h(0,c7))
g=l.h(0,d0)
m.$4$about$more("hold_ends:"+h,d8,A.B(g==null?l.h(0,d1):g),A.q(["what",i],k,j))}}for(d5=A.ap(e0.h(0,"tasks")),s=d5.$ti,d5=new A.l(d5,d5.gk(0),s.i("l<h.E>")),s=s.i("h.E");d5.j();){o=d5.d
if(o==null)o=s.a(o)
if(o.h(0,"for_id")!=null&&!J.n(o.h(0,"for_id"),d6.h(0,c7))&&!d9.A(d7,"accept"))continue
a0=A.f(o.h(0,"due_on"))
c5=A.o(o.h(0,"repeat_days"))
if(c5!=null){if(a0===d8)l=0
else l=a0<d8?-1:1
l=l<0}else l=!1
if(l){l=A.A(f)
i=a0+"T00:00:00Z"
h=A.A(i)
h=B.c.X(B.c.p(l.b-h.b+1000*(l.a-h.a),c9),c5)
a0=B.e.v(A.A(i).H(864e8*(h*c5)).G(),0,10)}if(a0===d8)l=0
else l=a0<d8?-1:1
if(l<=0){l=A.i(o.h(0,c7))
i=A.B(o.h(0,"time"))
h=o.h(0,d3)
if(h==null)h=o.h(0,d0)
h=A.B(h==null?o.h(0,d1):h)
g=A.M(k,j)
g.l(0,"title",o.h(0,"title"))
o=o.h(0,"group")
if(o!=null)g.l(0,"group",o)
m.$5$about$more$time("own:"+l,a0,h,g,i)}}B.a.K(p,new A.lg(new A.lh()))
return p},
vs(c4,c5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="open",b6="id",b7="party_id",b8="name",b9="on",c0=864e8,c1=A.f(c4.h(0,"today")),c2=u.f,c3=c2.b(c4.h(0,"books"))?c2.a(c4.h(0,"books")):B.i
for(t=u.P,s=u.N,r=u.z,q=u.g,p=0;p<6;++p){o=B.ee[p]
n=q.a(c3.h(0,o.a))
n=J.J(n==null?B.h:n,t)
m=n.$ti
n=new A.l(n,n.gk(0),m.i("l<h.E>"))
m=m.i("h.E")
o=o.b+":"
while(n.j()){l=n.d
if(l==null)l=m.a(l)
k=A.B(l.h(0,"until"))
j=!1
if(J.n(l.h(0,b5),!0))if(k!=null){if(k===c1)j=0
else j=k<c1?-1:1
j=j<=0&&l.h(0,"opened_on")==null}if(j){j=A.i(l.h(0,b6))
i=l.h(0,"batch_id")
if(i==null)i=l.h(0,"animal_id")
if(i==null)i=l.h(0,"unit_id")
if(i==null)i=l.h(0,b7)
i=A.B(i==null?l.h(0,"grant_id"):i)
h=A.M(s,r)
if(l.h(0,b8)!=null)h.l(0,"title",l.h(0,b8))
c5.$4$about$more(o+j,k,i,h)}}}for(o=A.ap(c3.h(0,"loan")),n=o.$ti,o=new A.l(o,o.gk(0),n.i("l<h.E>")),n=n.i("h.E"),m=c1+"T00:00:00Z";o.j();){l=o.d
if(l==null)l=n.a(l)
if(!J.n(l.h(0,b5),!0))continue
g=A.e(l.h(0,"paid_p"))+A.e(l.h(0,"interest_p"))
j=q.a(l.h(0,"dues"))
j=J.J(j==null?B.h:j,t)
f=j.ar(j)
B.a.K(f,new A.l6())
for(j=f.length,p=0;p<f.length;f.length===j||(0,A.G)(f),++p){e=f[p]
d=A.e(e.h(0,"p"))
c=A.f(e.h(0,b9))
g-=d
if(g>=0)continue
j=B.e.v(A.A(m).H(2592e8).G(),0,10)
if(c===j)j=0
else j=c<j?-1:1
if(j<=0){j=A.i(l.h(0,b6))
l=A.B(l.h(0,b7))
i=-g
i=i<d?i:d
c5.$4$about$n("loan:"+j,c,l,i)}break}}for(q=A.ap(c4.h(0,"sensors")),o=q.$ti,q=new A.l(q,q.gk(0),o.i("l<h.E>")),o=o.i("h.E"),n=u.s;q.j();){l=q.d
if(l==null)l=o.a(l)
b=l.h(0,"wrong")
if(typeof b=="string"){a=c2.b(l.h(0,"last"))?c2.a(l.h(0,"last")):B.i
A:{if("hot"===b||"cold"===b){j=A.o(a.h(0,"temp_c10"))
break A}if("ammonia"===b){j=A.o(a.h(0,"ammonia_x10"))
break A}j=b4
break A}c5.$5$about$more$n("sensor:"+A.i(l.h(0,b6)),c1,A.B(l.h(0,"unit_id")),A.q(["title",l.h(0,b8),"what",A.b([b],n)],s,r),j)}}a0=c4.h(0,"around")
a1=c2.b(a0)?a0.h(0,"weather"):b4
a2=t.a(c4.h(0,"farm")).h(0,"settings")
a3=c2.b(a2)?a2:B.i
q=A.ap(c2.b(a1)?a1.h(0,"days"):b4)
o=q.$ti
q=new A.l(q,q.gk(0),o.i("l<h.E>"))
o=o.i("h.E")
while(q.j()){l=q.d
if(l==null)l=o.a(l)
c=A.f(l.h(0,b9))
if(c===c1)j=0
else j=c<c1?-1:1
if(j>=0){j=B.e.v(A.A(m).H(c0).G(),0,10)
if(c===j)j=0
else j=c<j?-1:1
j=j>0}else j=!0
if(j)continue
for(l=[new A.al("hot",A.e(l.h(0,"high_c10")),1),new A.al("cold",A.e(l.h(0,"low_c10")),-1)],j=l.length,p=0;p<j;++p){i=l[p]
a4=i.a
a5=i.b
a6=A.o(a3.h(0,a4+"_c10"))
if(a6!=null&&(a5-a6)*i.c>=0)c5.$4$more$n(a4+":"+c,c1,A.q(["on",c],s,r),a5)}}for(q=A.ap(c3.h(0,"paper")),o=q.$ti,q=new A.l(q,q.gk(0),o.i("l<h.E>")),o=o.i("h.E");q.j();){l=q.d
if(l==null)l=o.a(l)
k=A.B(l.h(0,"until"))
if(!J.n(l.h(0,b5),!0)||k==null)continue
j=k+"T00:00:00Z"
a7=B.e.v(A.A(j).H(-2592e9).G(),0,10)
if(a7===c1)i=0
else i=a7<c1?-1:1
if(i<=0){i=A.i(l.h(0,b6))
j=A.A(j)
h=A.A(m)
h=B.c.p(j.b-h.b+1000*(j.a-h.a),c0)
c5.$4$more$n("paper:"+i,a7,A.q(["title",l.h(0,b8)],s,r),h)}}q=u.j
o=J.a4(J.b8(q.a(t.a(c4.h(0,"me")).h(0,"can")),"accept")?A.ap(c3.h(0,"ill")):B.m)
while(o.j()){m=o.gm()
if(J.n(m.h(0,b5),!0))c5.$3$more("ill:"+A.i(m.h(0,b6)),A.f(m.h(0,b9)),A.q(["title",m.h(0,"who")],s,r))}a8=a3.h(0,"report")
a9=b4
b0=b4
o=!1
if(c2.b(a8)){b1=a8.h(0,"every")
if(b1==null)c2=a8.I("every")
else c2=!0
if(c2)if(typeof b1=="string"){b2=a8.h(0,"day")
if(b2==null)c2=a8.I("day")
else c2=!0
if(c2)if(A.a1(b2)){c2=J.b8(q.a(t.a(c4.h(0,"me")).h(0,"can")),"accept")
b0=b2}else c2=o
else c2=o
a9=b1}else c2=o
else c2=o}else c2=o
if(c2){b3=A.uX(a9,b0,c1)
c5.$3$more("report:"+A.i(a9),b3.a,A.q(["from",b3.b,"to",b3.c],s,r))}c2=A.b([],n)
for(t=A.ap(c3.h(0,"safety")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
c2.push(A.f((r==null?s.a(r):r).h(0,b9)))}B.a.au(c2)
if(c2.length!==0){e=A.T(B.a.gac(c2),7)
if(B.e.u(e,c1)<=0)c5.$2("safety:week",e)}},
vt(c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3="animal_id",b4="served_on",b5="state",b6="id",b7=864e8,b8="calved_on",b9=A.f(c5.h(0,"today")),c0=new A.l7(b9),c1=u.N,c2=u.P,c3=A.M(c1,c2),c4=A.M(c1,c1)
for(t=A.ap(c5.h(0,"services")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.f(r.h(0,b3))
p=A.f(r.h(0,b4))
o=c4.h(0,q)
if(o==null)o=""
if(o===p)o=0
else o=o<p?-1:1
if(o<0)c4.l(0,q,p)
if(r.h(0,"ended_on")==null&&B.R.A(0,r.h(0,b5)))c3.l(0,q,r)}for(t=A.ap(c5.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=b9+"T00:00:00Z",o=u.z,n=u.g,m=u.s,l=u.f;t.j();){k=t.d
if(k==null)k=s.a(k)
j=A.B(k.h(0,"species"))
i=A.oy(c6,j==null?"cow":j)
h=A.f(k.h(0,b6))
if(J.n(k.h(0,b5),"calf")){g=l.b(k.h(0,"care"))?l.a(k.h(0,"care")):B.i
f=A.B(k.h(0,"born_on"))
k=A.b([],m)
if(g.h(0,"colostrum_min")==null)k.push("colostrum")
if(g.h(0,"navel_on")==null)k.push("navel")
if(f==null)continue
j=A.A(r)
e=f+"T00:00:00Z"
d=A.A(e)
c=B.c.p(j.b-d.b+1000*(j.a-d.a),b7)
b=A.o(c6.h(0,"wean_days"))
if(c<=3&&k.length!==0)c7.$4$about$more("calf:"+h,f,h,A.q(["what",k],c1,o))
if(b!=null&&c>=b)c7.$4$about$n("wean:"+h,B.e.v(A.A(e).H(864e8*b).G(),0,10),h,c)
continue}if(!J.n(k.h(0,"sex"),"f"))continue
a=c3.h(0,h)
a0=A.B(k.h(0,b8))
if(a==null){a1=c4.h(0,h)
if(a1==null)a1=""
j=n.a(k.h(0,"events"))
j=J.J(j==null?B.h:j,c2)
e=j.$ti
j=new A.l(j,j.gk(0),e.i("l<h.E>"))
e=e.i("h.E")
while(j.j()){d=j.d
if(d==null)d=e.a(d)
if(J.n(d.h(0,"kind"),"heat")){a2=A.f(d.h(0,"on"))
if(a2===a1)a2=0
else a2=a2<a1?-1:1
a2=a2>0}else a2=!1
if(a2)a1=A.f(d.h(0,"on"))}j=a0==null
if(!j){e=A.A(r)
d=A.A(a0+"T00:00:00Z")
a3=B.c.p(e.b-d.b+1000*(e.a-d.a),b7)>=i.a[4]}else a3=!0
if(a1!==""){j=j?"":a0
if(a1===j)j=0
else j=a1<j?-1:1
j=j>=0&&a3&&i.a[1]!=null}else j=!1
if(j){j=i.a[1]
j.toString
a4=A.oh(j,B.e.v(A.A(r).H(-864e8).G(),0,10),a1)
j=B.e.v(A.A(r).H(b7).G(),0,10)
if(a4===j)j=0
else j=a4<j?-1:1
if(j<=0){if(a4===b9)j=0
else j=a4<b9?-1:1
j=j<0?a4:b9
c7.$4$about$more("heat:"+h,j,h,A.q(["on",a4],c1,o))}}}else{a5=A.f(a.h(0,b4))
if(!J.n(a.h(0,b5),"pregnant")){j=i.a
e=j[1]
a6=e==null?null:B.e.v(A.A(a5+"T00:00:00Z").H(864e8*e).G(),0,10)
j=j[0]
a7=j==null?null:B.e.v(A.A(a5+"T00:00:00Z").H(864e8*j).G(),0,10)
if(a7!=null&&c0.$1(a7)){if(J.n(a.h(0,b5),"waiting")){j=A.i(a.h(0,b6))
e=A.A(r)
d=A.A(a5+"T00:00:00Z")
c7.$4$about$n("pregnancy:"+j,a7,h,B.c.p(e.b-d.b+1000*(e.a-d.a),b7))}}else{j=!1
if(a6!=null)if(c0.$1(a6)){j=A.A(r)
e=A.A(a6+"T00:00:00Z")
e=B.c.p(j.b-e.b+1000*(j.a-e.a),b7)<=3
j=e}if(j)c7.$3$about("return:"+A.i(a.h(0,b6)),a6,h)}}else{j=i.a
e=j[3]
if(e!=null){a8=B.e.v(A.A(a5+"T00:00:00Z").H(864e8*e).G(),0,10)
e=a8+"T00:00:00Z"
d=A.A(e)
a2=A.A(r)
a9=B.c.p(d.b-a2.b+1000*(d.a-a2.a),b7)
if(J.n(k.h(0,b5),"milking")&&j[2]!=null){j=j[2]
j.toString
b0=B.e.v(A.A(e).H(864e8*-j).G(),0,10)
if(c0.$1(b0))c7.$4$about$n("dry:"+h,b0,h,a9)}b1=B.e.v(A.A(e).H(-12096e8).G(),0,10)
if(c0.$1(b1))c7.$5$about$more$n("calve:"+A.i(a.h(0,b6)),b1,h,A.q(["on",a8],c1,o),a9)}}}if(J.n(k.h(0,b5),"milking")){k=n.a(c5.h(0,"milk"))
k=J.J(k==null?B.h:k,c2)
j=A.o(c6.h(0,"signal_percent"))
b2=A.vu(k,h,b9,j==null?15:j)
if(b2!=null)c7.$4$about$n("milk_drop:"+h,b9,h,b2)}}for(c1=A.ap(c5.h(0,"calvings")),c2=c1.$ti,c1=new A.l(c1,c1.gk(0),c2.i("l<h.E>")),c2=c2.i("h.E");c1.j();){t=c1.d
if(t==null)t=c2.a(t)
if(J.n(t.h(0,"placenta"),"waiting")){s=A.i(t.h(0,b6))
r=A.f(t.h(0,b8))
o=A.B(t.h(0,"time"))
c7.$4$about$time("placenta:"+s,r,A.f(t.h(0,b3)),o)}}},
vu(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=null,j=u.N,i=u.S,h=A.M(j,i),g=A.M(j,i)
for(j=a.$ti,t=new A.l(a,a.gk(0),j.i("l<h.E>")),s=u.f,j=j.i("h.E");t.j();){r=t.d
if(r==null)r=j.a(r)
q=A.f(r.h(0,"on"))
p=s.b(r.h(0,"cows"))?A.o(s.a(r.h(0,"cows")).h(0,b)):k
if(p!=null){if(q===c)r=0
else r=q<c?-1:1
r=r>=0}else r=!0
if(r)continue
r=h.h(0,q)
h.l(0,q,(r==null?0:r)+p)
r=g.h(0,q)
g.l(0,q,(r==null?0:r)+1)}o=A.T(c,-1)
n=new A.ah(g,g.$ti.i("ah<2>")).D(0,0,new A.l8(),i)
if(h.h(0,o)!=null){j=g.h(0,o)
j.toString
j=j<n}else j=!0
if(j)return k
j=h.h(0,o)
j.toString
i=A.b([],u.l)
for(t=o+"T00:00:00Z",m=7;m>0;--m){l=B.e.v(A.A(t).H(864e8*-m).G(),0,10)
s=g.h(0,l)
i.push((s==null?0:s)===n?h.h(0,l):k)}j=A.fG(i,d,j).a
if(j[3]==="low"){j=j[1]
j.toString
i=u.t
j=A.b([-j],i)
i=A.b([10],i)
i=A.D(A.m(j),A.m(i))
j=i}else j=k
return j},
qQ(a,b){var t,s,r=A.qP(a),q=A.T(b,-30),p=a.h(0,"counted_from"),o=A.f(p==null?a.h(0,"placed_on"):p)
p=A.b([],u.s)
t=B.e.u(o,q)>0?o:q
for(;;){if(t===b)s=0
else s=t<b?-1:1
if(!(s<0))break
if(!r.A(0,t))p.push(t)
t=B.e.v(A.A(t+"T00:00:00Z").H(864e8).G(),0,10)}return p},
qP(a){var t,s,r,q=A.ex(u.N)
for(t=A.ap(a.h(0,"days")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.n(r.h(0,"written"),!0))q.n(0,A.f(r.h(0,"on")))}return q},
la:function la(a,b,c){this.a=a
this.b=b
this.c=c},
lb:function lb(a){this.a=a},
lc:function lc(){},
ld:function ld(a){this.a=a},
le:function le(){},
lf:function lf(a,b){this.a=a
this.b=b},
lh:function lh(){},
lg:function lg(a){this.a=a},
l6:function l6(){},
l7:function l7(a){this.a=a},
l8:function l8(){},
jY:function jY(a){this.a=a
this.b=0},
uP(a){var t=$.pk()
if(t.b.test(a))return A.b([A.uR(a)],u.v)
t=$.rH()
if(t.b.test(a)){if(!B.e.A(a,t))A.ab(A.bz(a.length>10?B.e.v(a,0,10)+"...":a,"alphaNumeric","String does not contain valid ALPHA-NUM character set"))
return A.b([new A.eH(a)],u.v)}t=new A.cl(a)
if(t.Y(t,new A.k_()))return A.b([new A.eI(26),new A.d8(B.B.bH(a))],u.v)
return A.b([new A.d8(B.B.bH(a))],u.v)},
uR(a){var t,s,r,q,p,o,n=$.pk()
if(!n.b.test(a))throw A.z(A.bz(a.length>10?B.e.v(a,0,10)+"...":a,"numberString","string can only contain digits 0-9"))
n=a.length
t=new Uint8Array(n)
for(s=new A.cl(a),r=u.e8,s=new A.l(s,s.gk(0),r.i("l<h.E>")),r=r.i("h.E"),q=0;s.j();q=o){p=s.d
if(p==null)p=r.a(p)
o=q+1
if(!(q<n))return A.j(t,q)
t[q]=p-48}return new A.eJ(t)},
k_:function k_(){},
d8:function d8(a){this.b=a},
eJ:function eJ(a){this.a=a},
eH:function eH(a){this.a=a},
jX:function jX(){},
eI:function eI(a){this.a=a},
k0:function k0(a,b){this.a=a
this.b=b},
ji:function ji(a,b){this.a=a
this.b=b},
cs:function cs(a,b,c){this.c=a
this.a=b
this.b=c},
oL(a,b){var t,s,r,q,p
for(t=a.a,s=t.length,r=0,q=0;q<t.length;t.length===s||(0,A.G)(t),++q){p=t[q]
r+=4+p.gao().bd(b)+p.ga4(p)}return r},
k1:function k1(a){this.a=a},
k2(a,b){var t,s,r,q,p,o=a.length,n=0
for(;;){if(!(n<o&&a[n]===0))break;++n}t=o-n
s=t+b
r=new Uint8Array(s)
for(q=0;q<t;++q){p=q+n
if(!(p<o))return A.j(a,p)
p=a[p]
if(!(q<s))return A.j(r,q)
r[q]=p}return new A.eK(r)},
eK:function eK(a){this.a=a},
uO(a,b,c){var t,s,r,q,p,o
A.qB(c,1,40,"minTypeNumber")
t=A.oL(b,1)
s=A.oL(b,10)
r=A.oL(b,27)
for(q=c;q<=40;++q){p=A.qz(q,a)
A:{if(q<10){o=t
break A}if(q<27){o=s
break A}o=r
break A}if(o<=p)return q}throw A.z(new A.ji(r,A.qz(40,a)))},
wd(a,b,c){var t,s,r,q,p,o,n,m,l,k=A.uS(a,b)
for(t=k.length,s=0,r=0;r<t;++r)s+=k[r].b*8
q=new A.jY(new Uint8Array(32))
for(p=0;p<c.length;++p){o=c[p]
q.Z(o.gao().c,4)
q.Z(o.gk(o),o.gao().bd(a))
o.aK(q)}if(q.b+4<=s)q.Z(0,4)
n=8-B.c.C(q.b,8)
if(n<8)q.Z(0,n)
for(m=0;;m=l){if(q.b>=s)break
l=m+1
q.Z((m&1)===0?236:17,8)}return A.wc(q,k)},
wc(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a1.length,d=u.eg,c=A.b_(e,null,!1,d),b=a1.length,a=A.b_(b,null,!1,d)
for(t=0,s=0,r=0,q=0;d=a1.length,q<d;++q,t=n){d=a1[q]
p=d.b
o=d.a-p
s=Math.max(s,p)
r=Math.max(r,o)
d=a0.a
n=t+p
m=new Uint8Array(d.subarray(t,A.rh(t,n,d.length)))
B.a.l(c,q,m)
B.a.l(a,q,A.wb(m,o))}for(l=0,k=0;k<d;++k)l+=a1[k].a
j=new Uint8Array(l)
for(i=0,k=0;k<s;++k)for(q=0;q<d;++q){if(!(q<e))return A.j(c,q)
m=c[q]
if(k<m.length){h=i+1
g=m[k]
if(!(i>=0&&i<l))return A.j(j,i)
j[i]=g
i=h}}for(k=0;k<r;++k)for(q=0;q<d;++q){if(!(q<b))return A.j(a,q)
f=a[q]
if(k<f.length){h=i+1
e=f[k]
if(!(i>=0&&i<l))return A.j(j,i)
j[i]=e
i=h}}return j},
wb(a,b){var t,s,r,q,p,o=A.wj(b),n=o.a.length-1,m=A.k2(a,n).cB(o),l=new Uint8Array(n)
for(t=m.a,s=t.length,r=0;r<n;++r){q=r+s-n
if(q>=0){if(!(q<s))return A.j(t,q)
p=t[q]}else p=0
if(!(r<n))return A.j(l,r)
l[r]=p}return l},
wj(a){var t,s=u.t,r=A.k2(A.b([1],s),0)
for(t=0;t<a;++t)r=r.cC(A.k2(A.b([1,$.fb()[B.c.C(t,255)]],s),0))
return r},
jZ:function jZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
uQ(a){var t,s,r,q,p,o,n,m,l,k,j,i=a.c,h=a.a,g=a.b,f=i*i,e=new Uint8Array(f),d=new A.d9(i,h,g,e)
B.j.cr(e,0,f,0)
d.b_(0,0)
t=i-7
d.b_(t,0)
d.b_(0,t)
d.cc()
d.cd()
d.by(0,!0)
if(h>=7)d.bz(!0)
s=new Uint8Array(f)
B.j.aD(s,0,f,e)
t=A.qy(a,0,s)
r=a.e
if(r==null){r=A.wd(h,g,a.d.a)
a.sbY(r)}t.c5(r)
q=new Uint8Array(f)
for(p=17976931348623157e292,o=0,n=null,m=0;m<8;++m){B.j.aD(q,0,f,s)
l=new A.d9(i,h,g,q)
l.bV(m,e)
k=A.wG(l)
if(k<p){if(n==null)n=new Uint8Array(f)
B.j.aD(n,0,f,q)
o=m
p=k}}n.toString
j=A.qy(a,o,n)
j.by(o,!1)
if(j.b>=7)j.bz(!1)
return j},
qy(a,b,c){return new A.d9(a.c,a.a,a.b,c)},
wG(a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a7.a,a6=a7.e
for(t=a5-1,s=a6.length,r=a5-6,q=2*a5,p=3*a5,o=4*a5,n=5*a5,m=6*a5,l=0,k=0,j=0;j<a5;++j){i=j*a5
for(h=j<t,g=j>0,f=j<r,e=0;e<a5;++e){d=i+e
if(!(d<s))return A.j(a6,d)
c=a6[d]
b=c===2
if(b)++k
if(g){a=d-a5
if(e>0){a0=a-1
if(!(a0>=0))return A.j(a6,a0)
a0=a6[a0]===c}else a0=!1
a1=a0?1:0
if(!(a>=0))return A.j(a6,a)
if(a6[a]===c)++a1
if(e<t&&a6[a+1]===c)++a1}else a1=0
a0=e>0
if(a0){a2=d-1
if(!(a2>=0))return A.j(a6,a2)
a2=a6[a2]===c}else a2=!1
if(a2)++a1
a2=e<t
if(a2){a3=d+1
if(!(a3<s))return A.j(a6,a3)
a3=a6[a3]===c}else a3=!1
if(a3)++a1
if(h){a4=d+a5
if(a0){a0=a4-1
if(!(a0<s))return A.j(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1
if(!(a4<s))return A.j(a6,a4)
if(a6[a4]===c)++a1
if(a2){a0=a4+1
if(!(a0<s))return A.j(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1}if(a1>5)l+=3+a1-5
if(h&&a2){a0=d+1
if(!(a0<s))return A.j(a6,a0)
a2=!1
if(c===a6[a0]){a0=d+a5
if(!(a0<s))return A.j(a6,a0)
if(c===a6[a0]){++a0
if(!(a0<s))return A.j(a6,a0)
a0=c===a6[a0]}else a0=a2}else a0=a2
if(a0)l+=3}if(b){b=!1
if(e<r){a0=d+1
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===1){a0=d+2
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===2){a0=d+3
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===2){a0=d+4
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===2){a0=d+5
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===1){b=d+6
if(!(b<s))return A.j(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40
b=!1
if(f){a0=d+a5
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===1){a0=d+q
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===2){a0=d+p
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===2){a0=d+o
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===2){a0=d+n
if(!(a0<s))return A.j(a6,a0)
if(a6[a0]===1){b=d+m
if(!(b<s))return A.j(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40}}}return l+Math.abs(100*k/a5/a5-50)/5*10},
wo(a){var t
switch(a){case 0:t=new A.nN()
break
case 1:t=new A.nO()
break
case 2:t=new A.nP()
break
case 3:t=new A.nQ()
break
case 4:t=new A.nR()
break
case 5:t=new A.nS()
break
case 6:t=new A.nT()
break
case 7:t=new A.nU()
break
default:t=A.ab(A.bz(a,"maskPattern","Invalid mask pattern"))}return t},
d9:function d9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=d},
nN:function nN(){},
nO:function nO(){},
nP:function nP(){},
nQ:function nQ(){},
nR:function nR(){},
nS:function nS(){},
nT:function nT(){},
nU:function nU(){},
uS(a,b){var t,s,r,q,p,o,n,m=A.rk(a,b),l=m.length,k=l/3|0,j=A.b([],u.fh)
for(t=0;t<k;++t){s=t*3
if(!(s<l))return A.j(m,s)
r=m[s]
q=s+1
if(!(q<l))return A.j(m,q)
p=m[q]
s+=2
if(!(s<l))return A.j(m,s)
o=m[s]
for(n=0;n<r;++n)B.a.n(j,new A.eL(p,o))}return j},
qz(a,b){var t,s,r,q,p=A.rk(a,b),o=p.length,n=o/3|0
for(t=0,s=0;s<n;++s){r=s*3
if(!(r<o))return A.j(p,r)
q=p[r]
r+=2
if(!(r<o))return A.j(p,r)
t+=q*p[r]*8}return t},
rk(a,b){var t
switch(b.a){case 1:t=(a-1)*4
if(!(t>=0&&t<160))return A.j(B.k,t)
t=B.k[t]
break
case 0:t=(a-1)*4+1
if(!(t>=0&&t<160))return A.j(B.k,t)
t=B.k[t]
break
case 3:t=(a-1)*4+2
if(!(t>=0&&t<160))return A.j(B.k,t)
t=B.k[t]
break
case 2:t=(a-1)*4+3
if(!(t>=0&&t<160))return A.j(B.k,t)
t=B.k[t]
break
default:t=null}return t},
eL:function eL(a,b){this.a=a
this.b=b},
e7(){var t=u.Y.a($.F.h(0,"farm"))
t=t==null?null:t.h(0,"settings")
return new A.di(u.f.b(t)?t:B.i)},
rq(a){return A.q(["icon",a.a,"title",a.b,"under",a.c],u.N,u.z)},
wM(a){var t,s=$.F.h(0,"standards")
A:{if(u.f.b(s)){t=u.c9.a(s.h(0,A.i(a.h(0,"standard_id"))))
break A}t=null
break A}return t},
nV(a){var t=a.a
return A.q(["icon",t[0],"title",t[1],"under",t[2],"value",t[3]],u.N,u.z)},
p8(a,b){var t,s,r=u.g.a($.F.h(0,a))
if(r==null)r=B.h
t=u.P
r=J.J(r,t)
s=r.$ti
return A.af(new A.C(r,s.i("t(h.E)").a(new A.nM(b)),s.i("C<h.E>")),t)},
rg(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.b([],u.X)
for(t=a.length,s=u.N,r=u.z,q=u.P,p=u.g,o=u.gT,n=0;n<a.length;a.length===t||(0,A.G)(a),++n){m=a[n]
if(m.b3(b)){l=m.aq()
k=A.aM(s,r)
k.B(0,l)
l=m.c
if(l==="qty")k.B(0,new A.nJ(b,m).$0())
if(l==="lines"){l=A.b([],o)
j=p.a(b.h(0,m.a))
j=J.J(j==null?B.h:j,q)
i=j.$ti
j=new A.l(j,j.gk(0),i.i("l<h.E>"))
h=m.Q
i=i.i("h.E")
while(j.j()){g=j.d
l.push(A.rg(h,g==null?i.a(g):g))}k.l(0,"rows",l)}f.push(k)}}return f},
xM(){var t,s=new A.o9()
if(typeof s=="function")A.ab(A.cL("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.wa,s)
t[$.pi()]=s
v.G.farmCore=t},
nM:function nM(a){this.a=a},
nJ:function nJ(a,b){this.a=a
this.b=b},
lY:function lY(){},
lZ:function lZ(){},
m_:function m_(){},
mh:function mh(){},
ms:function ms(){},
mD:function mD(){},
mO:function mO(){},
mZ:function mZ(){},
n9:function n9(){},
nk:function nk(){},
nv:function nv(){},
m0:function m0(){},
m8:function m8(){},
m9:function m9(){},
ma:function ma(){},
mb:function mb(){},
mc:function mc(){},
md:function md(){},
me:function me(){},
mf:function mf(){},
mg:function mg(){},
mi:function mi(){},
mj:function mj(){},
mk:function mk(){},
ml:function ml(){},
mm:function mm(){},
mn:function mn(){},
mo:function mo(){},
mp:function mp(){},
mq:function mq(){},
mr:function mr(){},
mt:function mt(){},
mu:function mu(){},
mv:function mv(){},
mw:function mw(){},
mx:function mx(){},
my:function my(){},
mz:function mz(){},
mA:function mA(){},
mB:function mB(){},
mC:function mC(){},
mE:function mE(){},
mF:function mF(){},
mG:function mG(){},
mH:function mH(){},
mI:function mI(){},
mJ:function mJ(){},
mK:function mK(){},
mL:function mL(){},
mM:function mM(){},
mN:function mN(){},
mP:function mP(){},
mQ:function mQ(){},
lX:function lX(a){this.a=a},
mR:function mR(){},
mS:function mS(){},
mT:function mT(){},
mU:function mU(){},
mV:function mV(){},
mW:function mW(){},
mX:function mX(){},
mY:function mY(){},
n_:function n_(){},
n0:function n0(){},
n1:function n1(){},
n2:function n2(){},
n3:function n3(){},
n4:function n4(){},
n5:function n5(){},
n6:function n6(){},
n7:function n7(){},
n8:function n8(){},
nH:function nH(){},
na:function na(){},
nG:function nG(){},
nb:function nb(){},
nc:function nc(){},
nd:function nd(){},
ne:function ne(){},
nf:function nf(){},
ng:function ng(){},
nh:function nh(){},
ni:function ni(){},
nj:function nj(){},
nl:function nl(){},
nm:function nm(){},
nn:function nn(){},
no:function no(){},
np:function np(){},
nq:function nq(){},
nr:function nr(){},
ns:function ns(){},
nt:function nt(){},
nu:function nu(){},
nw:function nw(){},
nx:function nx(){},
ny:function ny(){},
nz:function nz(){},
nA:function nA(){},
nB:function nB(){},
nC:function nC(){},
nD:function nD(){},
nE:function nE(){},
nF:function nF(){},
m1:function m1(){},
m2:function m2(){},
m3:function m3(){},
m4:function m4(){},
m5:function m5(){},
m6:function m6(){},
m7:function m7(){},
o9:function o9(){},
rB(a){return v.mangledGlobalNames[a]},
wa(a,b,c,d){u._.a(a)
A.e(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
wU(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="weightG"
switch(a){case"batchResult":t=A.e(b.h(0,"placed"))
s=A.e(b.h(0,"ageDays"))
r=A.e(b.h(0,"feedG"))
q=A.e(b.h(0,"costP"))
p=A.b([],u.ae)
for(o=J.a4(u.V.a(b.h(0,"sales")));o.j();){n=o.gm()
m=J.Q(n)
l=A.e(m.h(n,"birds"))
k=A.e(m.h(n,f))
p.push(new A.dF(A.e(m.h(n,"amountP")),l,k))}t=A.tg(s,q,r,t,p).a
return A.q(["birds",t[0],"weightG",t[6],"incomeP",t[4],"profitP",t[5],"fcrX100",t[3],"epef",t[2],"costPerKgP",t[1]],u.N,u.I)
case"keepOneDay":j=u.eq.a(A.cE(A.xa(),b))
return A.q(["gainP",j.b,"advice",j.a],u.N,u.K)
case"breedingDates":j=u.a5.a(A.cE(A.wY(),b))
t=u.N
return A.q(["returnCheck",j.c,"dryOff",j.b,"calving",j.a],t,t)
case"openDays":j=u.bP.a(A.cE(A.xf(),b))
return A.q(["open",j.b,"lost",j.a],u.N,u.S)
case"serveAt":j=u.gk.a(A.cE(A.xl(),b))
return A.q(["on",j.b,"minute",j.a],u.N,u.K)
case"creditCost":j=u.dX.a(A.cE(A.x_(),b))
return A.q(["extraP",j.a,"percentX10",j.b,"yearPercent",j.c],u.N,u.I)
case"withdrawal":j=u.fc.a(A.cE(A.xp(),b))
return A.q(["known",j.c,"heldThrough",j.b,"freeFrom",j.a],u.N,u.R)
case"trend":t=A.e(b.h(0,"today"))
t=A.fG(A.d2(u.V.a(b.h(0,"last7")),!0,u.I),A.e(b.h(0,"limitPercent")),t).a
return A.q(["average",t[0],"changeX10",t[1],"signal",t[3],"estimated",t[2]],u.N,u.R)
case"split":return A.tv(A.e(b.h(0,"amountP")),A.d2(u.V.a(b.h(0,"weights")),!0,u.S))
case"aging":t=A.te(A.nL(b.h(0,"lines")),A.f(b.h(0,"today"))).a
return A.q(["leftP",t[0],"to30",t[3],"to60",t[4],"to90",t[5],"over90",t[2],"oldestOn",t[1]],u.N,u.R)
case"matchLines":t=A.pG(A.nL(b.h(0,"ours")),A.nL(b.h(0,"theirs")),A.e(b.h(0,"within"))).a
return A.q(["pairs",t[3],"onlyOurs",t[1],"onlyTheirs",t[2],"differenceP",t[0]],u.N,u.K)
case"needed":t=A.e(b.h(0,"perDay"))
j=A.pI(A.e(b.h(0,"days")),A.e(b.h(0,"inStore")),A.o(b.h(0,"pack")),t)
return A.q(["total",j.c,"buy",j.a,"packs",j.b],u.N,u.I)
case"cashAhead":t=A.py(A.e(b.h(0,"cashP")),A.nL(b.h(0,"moves"))).a
return A.q(["endP",t[0],"lowP",t[2],"lowOn",t[1],"shortOn",t[3]],u.N,u.R)
case"wear":t=A.e(b.h(0,"priceP"))
s=A.e(b.h(0,"endP"))
r=A.e(b.h(0,"months"))
q=A.f(b.h(0,"boughtOn"))
p=A.f(b.h(0,"on"))
o=r<1
i=(o?1:r)*1461
h=B.c.bG(B.c.p(A.A(p+"T00:00:00Z").L(A.A(q+"T00:00:00Z")).a,864e8)*48,0,i)
s=t-s
q=u.t
p=A.b([s],q)
r=A.b([o?1:r],q)
r=A.D(A.m(p),A.m(r))
s=A.b([s,h],q)
q=A.b([i],q)
return A.q(["monthP",r,"worthP",t-A.D(A.m(s),A.m(q))],u.N,u.S)
case"contractPay":t=A.e(b.h(0,f))
s=A.e(b.h(0,"feeP"))
r=A.o(b.h(0,"fcrX100"))
q=A.o(b.h(0,"deathX10"))
p=A.b([],u.dT)
for(o=J.J(u.j.a(b.h(0,"steps")),u.f),m=o.$ti,o=new A.l(o,o.gk(0),m.i("l<h.E>")),m=m.i("h.E");o.j();){l=o.d
if(l==null)l=m.a(l)
k=A.f(l.h(0,"what"))
g=A.f(l.h(0,"way"))
p.push(new A.cA([A.e(l.h(0,"at")),A.e(l.h(0,"p")),g,k]))}t=A.pz(q,r,s,p,t).a
return A.q(["feeP",t[2],"bonusP",t[0],"cutP",t[1],"totalP",t[3]],u.N,u.S)
case"wage":t=A.f(b.h(0,"pay"))
s=A.e(b.h(0,"rateP"))
r=A.e(b.h(0,"monthDays"))
q=A.e(b.h(0,"countedDays"))
return A.pM(A.e(b.h(0,"absentX2")),q,r,t,A.e(b.h(0,"presentX2")),s)
case"whatIf":t=A.e(b.h(0,"profitP"))
s=A.e(b.h(0,"feedG"))
r=A.e(b.h(0,"feedMoreP"))
q=A.e(b.h(0,f))
j=A.pN(s,r,A.e(b.h(0,"priceMoreP")),t,q)
return A.q(["feedP",j.a,"saleP",j.c,"profitP",j.b],u.N,u.S)
case"milkUnexplained":return A.e(b.h(0,"totalMl"))-A.aV(A.d2(u.V.a(b.h(0,"usedMl")),!0,u.S))}t=$.rV().h(0,a)
t.toString
return A.cE(t,b)},
nL(a){var t,s,r,q=A.b([],u.e)
for(t=J.J(u.j.a(a),u.f),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q.push(new A.bL(A.f(r.h(0,"on")),A.e(r.h(0,"p"))))}return q},
cE(a,b){var t,s,r=A.M(u.fo,u.z)
for(t=b.gR(),t=t.gq(t);t.j();){s=t.gm()
r.l(0,new A.bq(s.a),s.b)}r=A.wP(r)
return A.uJ(a,B.h,r)},
qe(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.b([],u.X)
for(t=a.$ti,s=new A.l(a,a.gk(0),t.i("l<h.E>")),r=c!=null,t=t.i("h.E"),q=b!=null,p=e+"_days";s.j();){o=s.d
if(o==null)o=t.a(o)
if(!(r&&J.n(o.h(0,"batch_id"),c)))n=q&&J.n(o.h(0,"animal_id"),b)
else n=!0
m=!1
if(n){n=A.f(o.h(0,"starts_on"))
if(n===d)n=0
else n=n<d?-1:1
if(n<=0){n=A.f(o.h(0,"last_dose_on"))
m=A.o(o.h(0,p))
if(m!=null){n=B.e.v(A.A(n+"T00:00:00Z").H(864e8*m).G(),0,10)
if(d===n)n=0
else n=d<n?-1:1
n=n<=0}else n=!0}else n=m}else n=m
if(n)l.push(o)}return l},
oE(a){var t
A:{if("broiler"===a){t=$.a?"\u09ac\u09cd\u09b0\u09af\u09bc\u09b2\u09be\u09b0":"Broiler"
break A}if("sonali"===a){t=$.a?"\u09b8\u09cb\u09a8\u09be\u09b2\u09c0":"Sonali"
break A}if("layer"===a){t=$.a?"\u09b2\u09c7\u09af\u09bc\u09be\u09b0":"Layer"
break A}if("cock"===a){t=$.a?"\u0995\u0995":"Cockerel"
break A}if("duck"===a){t=$.a?"\u09b9\u09be\u0981\u09b8":"Duck"
break A}if("quail"===a){t=$.a?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break A}if("turkey"===a){t=$.a?"\u099f\u09be\u09b0\u09cd\u0995\u09bf":"Turkey"
break A}if("pigeon"===a){t=$.a?"\u0995\u09ac\u09c1\u09a4\u09b0":"Pigeon"
break A}if("dairy"===a||"cow"===a){t=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u0997\u09be\u09ad\u09c0":"Dairy cow"
break A}if("fattening"===a){t=$.a?"\u0997\u09b0\u09c1 \u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Beef fattening"
break A}if("buffalo"===a){t=$.a?"\u09ae\u09b9\u09bf\u09b7":"Buffalo"
break A}if("goat"===a){t=$.a?"\u099b\u09be\u0997\u09b2":"Goat"
break A}if("desk"===a){t=$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u09ac\u09be \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09aa\u09cd\u09af\u09be\u09a8\u09c7\u09b2":"Panel of a dealer or a company"
break A}t=$.a?"\u09ad\u09c7\u09a1\u09bc\u09be":"Sheep"
break A}return t},
uy(a){var t
switch(a){case"cock":t="farm/sonali"
break
case"desk":t="ui/storefront"
break
case"dairy":t="farm/cow"
break
case"fattening":t="farm/bull"
break
default:t="farm/"+a
break}return t},
uY(a){var t,s,r,q,p=u.j.a(u.P.a(a.h(0,"me")).h(0,"can")),o=A.b([],u.s)
for(t=B.f6.gR(),t=t.gq(t),s=J.Q(p);t.j();){r=t.gm()
q=r.a
if(J.fe(r.b,s.gab(p)))o.push(q)}return o},
oM(a){var t,s
switch(a){case"production":t=$.a
s=t?"\u0989\u09ce\u09aa\u09be\u09a6\u09a8":"Production"
s=new A.bw(t?"\u09a6\u09bf\u09a8\u09c7 \u09a6\u09bf\u09a8\u09c7 \u09ae\u09c3\u09a4\u09cd\u09af\u09c1, \u09a1\u09bf\u09ae, \u09a6\u09c1\u09a7 \u0993 \u0996\u09be\u09a6\u09cd\u09af, \u0986\u09b0 \u09aa\u09cd\u09b0\u09a4\u09bf\u099f\u09bf \u09ac\u09cd\u09af\u09be\u099a":"Deaths, eggs, milk and feed by day, and each batch","ui/chart-line-up",s)
t=s
break
case"feed":t=$.a
s=t?"\u0996\u09be\u09a6\u09cd\u09af":"Feed"
s=new A.bw(t?"\u0995\u09c7 \u0995\u09a4 \u0996\u09c7\u09af\u09bc\u09c7\u099b\u09c7, \u0995\u09a4 \u0995\u09c7\u09a8\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7, \u0995\u09a4 \u0986\u099b\u09c7":"What was eaten, bought and is left","farm/feed-sack",s)
t=s
break
case"health":t=$.a
s=t?"\u09b8\u09cd\u09ac\u09be\u09b8\u09cd\u09a5\u09cd\u09af":"Health"
s=new A.bw(t?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1, \u0993\u09b7\u09c1\u09a7, \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7\u09c7\u09b0 \u09a6\u09bf\u09a8 \u0993 \u099f\u09bf\u0995\u09be":"Deaths, medicines, days without sale and vaccines","ui/stethoscope",s)
t=s
break
case"money":t=$.a
s=t?"\u099f\u09be\u0995\u09be":"Money"
s=new A.bw(t?"\u0986\u09af\u09bc, \u0996\u09b0\u099a, \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09ab\u09b2, \u09aa\u09be\u0993\u09a8\u09be \u0993 \u09a6\u09c7\u09a8\u09be":"Income, costs, the result of batches and debts","ui/wallet",s)
t=s
break
default:t=$.a
s=t?"\u0985\u09ab\u09bf\u09b8\u09c7\u09b0 \u099c\u09a8\u09cd\u09af \u0995\u09be\u0997\u099c":"Record for the office"
s=new A.bw(t?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09bf\u099a\u09af\u09bc, \u09a8\u09bf\u09ac\u09a8\u09cd\u09a7\u09a8, \u099f\u09bf\u0995\u09be \u0993 \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u0996\u09be\u09a4\u09be, \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7\u09c7\u09b0 \u09a6\u09bf\u09a8":"The farm, its registration, the book of vaccines and medicines, days without sale","ui/file-text",s)
t=s
break}return t},
uX(a,b,c){var t,s,r,q,p,o
if(a==="week"){t=A.T(c,-B.c.C(B.c.p(A.A(c+"T00:00:00Z").L(A.A("2024-01-01T00:00:00Z")).a,864e8)+7-B.c.C(b-1,7),7))
return new A.al(t,A.T(t,-7),A.T(t,-1))}s=B.e.v(c,0,7)
r=""+b
q=s+"-"+B.e.ap(r,2,"0")
p=B.e.v(A.T(s+"-01",-1),0,7)
t=B.e.u(q,c)<=0?q:p+"-"+B.e.ap(r,2,"0")
o=A.T(B.e.v(t,0,7)+"-01",-1)
return new A.al(t,B.e.v(o,0,7)+"-01",o)},
xE(a){var t
if(a>=1){t=$.e8()
if(!(a<256))return A.j(t,a)
t=t[a]}else t=A.ab(A.bz(a,"n","must be >= 1"))
return t},
we(){var t,s,r,q,p,o=new Uint8Array(256)
for(t=0;t<8;++t){s=B.c.ce(1,t)
if(!(t<256))return A.j(o,t)
o[t]=s}for(t=8;t<256;++t){s=o[t-4]
r=o[t-5]
q=o[t-6]
p=o[t-8]
if(!(t<256))return A.j(o,t)
o[t]=s^r^q^p}return o},
wf(){var t,s,r=new Uint8Array(256)
for(t=0;t<255;++t){s=$.fb()[t]
if(!(s<256))return A.j(r,s)
r[s]=t}return r},
wS(a){var t,s=a<<10>>>0
for(t=s;B.c.ga4(t)>=11;)t=(t^B.c.a1(1335,B.c.ga4(t)-11))>>>0
return((s|t)^21522)>>>0},
wT(a){var t,s=a<<12>>>0
for(t=s;B.c.ga4(t)>=13;)t=(t^B.c.a1(7973,B.c.ga4(t)-13))>>>0
return(s|t)>>>0}},B={}
var w=[A,J,B]
var $={}
A.oC.prototype={}
J.er.prototype={
V(a,b){return a===b},
gN(a){return A.eF(a)},
t(a){return"Instance of '"+A.eG(a)+"'"},
bM(a,b){throw A.z(A.qr(a,u.c4.a(b)))},
ga5(a){return A.cg(A.p9(this))}}
J.cV.prototype={
t(a){return String(a)},
bS(a,b){return a!==b},
gN(a){return a?519018:218159},
ga5(a){return A.cg(u.y)},
$iaz:1,
$it:1}
J.cX.prototype={
V(a,b){return null==b},
t(a){return"null"},
gN(a){return 0},
$iaz:1}
J.cZ.prototype={$iaQ:1}
J.bE.prototype={
gN(a){return 0},
t(a){return String(a)}}
J.eD.prototype={}
J.c7.prototype={}
J.bl.prototype={
t(a){var t=a[$.rE()]
if(t==null)t=a[$.pi()]
if(t==null)return this.bQ(a)
return"JavaScript function for "+J.by(t)},
$ibV:1}
J.cq.prototype={
gN(a){return 0},
t(a){return String(a)}}
J.cr.prototype={
gN(a){return 0},
t(a){return String(a)}}
J.I.prototype={
an(a,b){return new A.aK(a,A.V(a).i("@<1>").O(b).i("aK<1,2>"))},
n(a,b){A.V(a).c.a(b)
a.$flags&1&&A.R(a,29)
a.push(b)},
T(a,b){var t
a.$flags&1&&A.R(a,"remove",1)
for(t=0;t<a.length;++t)if(J.n(a[t],b)){a.splice(t,1)
return!0}return!1},
bc(a,b){A.V(a).i("t(1)").a(b)
a.$flags&1&&A.R(a,16)
this.c8(a,b,!0)},
c8(a,b,c){var t,s,r,q,p
A.V(a).i("t(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.z(A.ac(a))}p=t.length
if(p===s)return
this.sk(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
al(a,b){var t=A.V(a)
return new A.C(a,t.i("t(1)").a(b),t.i("C<1>"))},
B(a,b){var t
A.V(a).i("p<1>").a(b)
a.$flags&1&&A.R(a,"addAll",2)
if(Array.isArray(b)){this.bU(a,b)
return}for(t=J.a4(b);t.j();)a.push(t.gm())},
bU(a,b){var t,s
u.q.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.z(A.ac(a))
for(s=0;s<t;++s)a.push(b[s])},
cl(a){a.$flags&1&&A.R(a,"clear","clear")
a.length=0},
J(a,b){var t,s=A.b_(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.l(s,t,A.i(a[t]))
return s.join(b)},
aI(a){return this.J(a,"")},
a0(a,b){return A.bp(a,b,null,A.V(a).c)},
az(a,b){var t,s,r
A.V(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.z(A.ae())
if(0>=t)return A.j(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.z(A.ac(a))}return s},
D(a,b,c,d){var t,s,r
d.a(b)
A.V(a).O(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.z(A.ac(a))}return s},
b6(a,b){var t,s,r
A.V(a).i("t(1)").a(b)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.z(A.ac(a))}throw A.z(A.ae())},
M(a,b){if(!(b>=0&&b<a.length))return A.j(a,b)
return a[b]},
aO(a,b){var t=a.length
if(b>t)throw A.z(A.ai(b,0,t,"start",null))
if(b===t)return A.b([],A.V(a))
return A.b(a.slice(b,t),A.V(a))},
gF(a){if(a.length>0)return a[0]
throw A.z(A.ae())},
gac(a){var t=a.length
if(t>0)return a[t-1]
throw A.z(A.ae())},
Y(a,b){var t,s
A.V(a).i("t(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.z(A.ac(a))}return!1},
ak(a,b){var t,s
A.V(a).i("t(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.z(A.ac(a))}return!0},
K(a,b){var t,s,r,q,p,o=A.V(a)
o.i("c(1,1)?").a(b)
a.$flags&2&&A.R(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.ws()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.W()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.xq(b,2))
if(q>0)this.c9(a,q)},
au(a){return this.K(a,null)},
c9(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
A(a,b){var t
for(t=0;t<a.length;++t)if(J.n(a[t],b))return!0
return!1},
gE(a){return a.length===0},
gP(a){return a.length!==0},
t(a){return A.oA(a,"[","]")},
gq(a){return new J.bf(a,a.length,A.V(a).i("bf<1>"))},
gN(a){return A.eF(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.R(a,"set length","change the length of")
if(b<0)throw A.z(A.ai(b,0,null,"newLength",null))
if(b>a.length)A.V(a).c.a(null)
a.length=b},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.z(A.f8(a,b))
return a[b]},
l(a,b,c){A.e(b)
A.V(a).c.a(c)
a.$flags&2&&A.R(a)
if(!(b>=0&&b<a.length))throw A.z(A.f8(a,b))
a[b]=c},
$iS:1,
$ip:1,
$iu:1}
J.es.prototype={
cG(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.eG(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.jj.prototype={}
J.bf.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.G(r)
throw A.z(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iX:1}
J.cp.prototype={
u(a,b){var t
A.p6(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gba(b)
if(this.gba(a)===t)return 0
if(this.gba(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gba(a){return a===0?1/a<0:a<0},
aA(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.z(A.b3(""+a+".toInt()"))},
cF(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.z(A.b3(""+a+".round()"))},
bG(a,b,c){if(B.c.u(b,c)>0)throw A.z(A.f6(b))
if(this.u(a,b)<0)return b
if(this.u(a,c)>0)return c
return a},
t(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gN(a){var t,s,r,q,p=a|0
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
X(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bA(a,b)},
p(a,b){return(a|0)===a?a/b|0:this.bA(a,b)},
bA(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.z(A.b3("Result of truncating division is "+A.i(t)+": "+A.i(a)+" ~/ "+b))},
a1(a,b){if(b<0)throw A.z(A.f6(b))
return b>31?0:a<<b>>>0},
ce(a,b){return b>31?0:a<<b>>>0},
ag(a,b){var t
if(b<0)throw A.z(A.f6(b))
if(a>0)t=this.ai(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
a3(a,b){var t
if(a>0)t=this.ai(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
b0(a,b){if(0>b)throw A.z(A.f6(b))
return this.ai(a,b)},
ai(a,b){return b>31?0:a>>>b},
ga5(a){return A.cg(u.H)},
$iaE:1,
$iU:1,
$iax:1}
J.cW.prototype={
ga4(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.p(r,4294967296)
t+=32}return t-Math.clz32(r)},
ga5(a){return A.cg(u.S)},
$iaz:1,
$ic:1}
J.eu.prototype={
ga5(a){return A.cg(u.i)},
$iaz:1}
J.bD.prototype={
aG(a,b,c){var t=b.length
if(c>t)throw A.z(A.ai(c,0,t,null,null))
return new A.f2(b,a,c)},
b2(a,b){return this.aG(a,b,0)},
bf(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
v(a,b,c){return a.substring(b,A.eM(b,c,a.length))},
ah(a,b){return this.v(a,b,null)},
aJ(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.j(q,0)
if(q.charCodeAt(0)===133){t=J.ut(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.j(q,s)
r=q.charCodeAt(s)===133?J.uu(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
ae(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.z(B.a1)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
ap(a,b,c){var t=b-a.length
if(t<=0)return a
return this.ae(c,t)+a},
b7(a,b){var t=a.indexOf(b,0)
return t},
A(a,b){return A.xO(a,b,0)},
u(a,b){var t
A.f(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
t(a){return a},
gN(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
ga5(a){return A.cg(u.N)},
gk(a){return a.length},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.z(A.f8(a,b))
return a[b]},
$iaz:1,
$iaE:1,
$ijT:1,
$id:1}
A.bt.prototype={
gq(a){return new A.cM(J.a4(this.ga8()),A.E(this).i("cM<1,2>"))},
gk(a){return J.aa(this.ga8())},
gE(a){return J.ff(this.ga8())},
gP(a){return J.of(this.ga8())},
a0(a,b){var t=A.E(this)
return A.ef(J.ea(this.ga8(),b),t.c,t.y[1])},
M(a,b){return A.E(this).y[1].a(J.e9(this.ga8(),b))},
gF(a){return A.E(this).y[1].a(J.cK(this.ga8()))},
A(a,b){return J.b8(this.ga8(),b)},
t(a){return J.by(this.ga8())}}
A.cM.prototype={
j(){return this.a.j()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iX:1}
A.bS.prototype={
an(a,b){return A.ef(this.a,A.E(this).c,b)},
ga8(){return this.a}}
A.dr.prototype={$iS:1}
A.dq.prototype={
h(a,b){return this.$ti.y[1].a(J.H(this.a,A.e(b)))},
l(a,b,c){var t=this.$ti
J.pn(this.a,A.e(b),t.c.a(t.y[1].a(c)))},
sk(a,b){J.t1(this.a,b)},
n(a,b){var t=this.$ti
J.fd(this.a,t.c.a(t.y[1].a(b)))},
$iS:1,
$iu:1}
A.aK.prototype={
an(a,b){return new A.aK(this.a,this.$ti.i("@<1>").O(b).i("aK<1,2>"))},
ga8(){return this.a}}
A.bB.prototype={
af(a,b,c){return new A.bB(this.a,this.$ti.i("@<1,2>").O(b).O(c).i("bB<1,2,3,4>"))},
I(a){return this.a.I(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
l(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.l(0,t.c.a(b),t.y[1].a(c))},
a_(a,b){var t=this.$ti
t.y[2].a(a)
t.i("4()").a(b)
return t.y[3].a(this.a.a_(t.c.a(a),new A.fJ(this,b)))},
T(a,b){return this.$ti.i("4?").a(this.a.T(0,b))},
U(a,b){this.a.U(0,new A.fI(this,this.$ti.i("~(3,4)").a(b)))},
gS(){var t=this.$ti
return A.ef(this.a.gS(),t.c,t.y[2])},
gaa(){var t=this.$ti
return A.ef(this.a.gaa(),t.y[1],t.y[3])},
gk(a){var t=this.a
return t.gk(t)},
gE(a){var t=this.a
return t.gE(t)},
gP(a){var t=this.a
return t.gP(t)},
gR(){return this.a.gR().bb(0,new A.fH(this),this.$ti.i("W<3,4>"))}}
A.fJ.prototype={
$0(){return this.a.$ti.y[1].a(this.b.$0())},
$S(){return this.a.$ti.i("2()")}}
A.fI.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.fH.prototype={
$1(a){var t=this.a.$ti
t.i("W<1,2>").a(a)
return new A.W(t.y[2].a(a.a),t.y[3].a(a.b),t.i("W<3,4>"))},
$S(){return this.a.$ti.i("W<3,4>(W<1,2>)")}}
A.d0.prototype={
t(a){return"LateInitializationError: "+this.a}}
A.cl.prototype={
gk(a){return this.a.length},
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.j(t,b)
return t.charCodeAt(b)}}
A.kj.prototype={}
A.S.prototype={}
A.a8.prototype={
gq(a){var t=this
return new A.l(t,t.gk(t),A.E(t).i("l<a8.E>"))},
gE(a){return this.gk(this)===0},
gF(a){if(this.gk(this)===0)throw A.z(A.ae())
return this.M(0,0)},
A(a,b){var t,s=this,r=s.gk(s)
for(t=0;t<r;++t){if(J.n(s.M(0,t),b))return!0
if(r!==s.gk(s))throw A.z(A.ac(s))}return!1},
J(a,b){var t,s,r,q=this,p=q.gk(q)
if(b.length!==0){if(p===0)return""
t=A.i(q.M(0,0))
if(p!==q.gk(q))throw A.z(A.ac(q))
for(s=t,r=1;r<p;++r){s=s+b+A.i(q.M(0,r))
if(p!==q.gk(q))throw A.z(A.ac(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.i(q.M(0,r))
if(p!==q.gk(q))throw A.z(A.ac(q))}return s.charCodeAt(0)==0?s:s}},
aI(a){return this.J(0,"")},
al(a,b){return this.bP(0,A.E(this).i("t(a8.E)").a(b))},
bb(a,b,c){var t=A.E(this)
return new A.b0(this,t.O(c).i("1(a8.E)").a(b),t.i("@<a8.E>").O(c).i("b0<1,2>"))},
D(a,b,c,d){var t,s,r,q=this
d.a(b)
A.E(q).O(d).i("1(1,a8.E)").a(c)
t=q.gk(q)
for(s=b,r=0;r<t;++r){s=c.$2(s,q.M(0,r))
if(t!==q.gk(q))throw A.z(A.ac(q))}return s},
a0(a,b){return A.bp(this,b,null,A.E(this).i("a8.E"))},
aC(a){var t,s=this,r=A.qo(A.E(s).i("a8.E"))
for(t=0;t<s.gk(s);++t)r.n(0,s.M(0,t))
return r}}
A.dg.prototype={
gc0(){var t=J.aa(this.a),s=this.c
if(s==null||s>t)return t
return s},
gcf(){var t=J.aa(this.a),s=this.b
if(s>t)return t
return s},
gk(a){var t,s=J.aa(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
M(a,b){var t=this,s=t.gcf()+b
if(b<0||s>=t.gc0())throw A.z(A.jh(b,t.gk(0),t,"index"))
return J.e9(t.a,s)},
a0(a,b){var t,s,r=this
A.aN(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.cS(r.$ti.i("cS<1>"))
return A.bp(r.a,t,s,r.$ti.c)},
aB(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.Q(o),m=n.gk(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.oB(0,o):J.qh(0,o)}s=A.b_(t,n.M(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.l(s,r,n.M(o,p+r))
if(n.gk(o)<m)throw A.z(A.ac(q))}return s},
ar(a){return this.aB(0,!0)}}
A.l.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=J.Q(r),p=q.gk(r)
if(s.b!==p)throw A.z(A.ac(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.M(r,t);++s.c
return!0},
$iX:1}
A.bm.prototype={
gq(a){return new A.d3(J.a4(this.a),this.b,A.E(this).i("d3<1,2>"))},
gk(a){return J.aa(this.a)},
gE(a){return J.ff(this.a)},
gF(a){return this.b.$1(J.cK(this.a))},
M(a,b){return this.b.$1(J.e9(this.a,b))}}
A.cQ.prototype={$iS:1}
A.d3.prototype={
j(){var t=this,s=t.b
if(s.j()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iX:1}
A.b0.prototype={
gk(a){return J.aa(this.a)},
M(a,b){return this.b.$1(J.e9(this.a,b))}}
A.C.prototype={
gq(a){return new A.aI(J.a4(this.a),this.b,this.$ti.i("aI<1>"))}}
A.aI.prototype={
j(){var t,s
for(t=this.a,s=this.b;t.j();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iX:1}
A.c5.prototype={
gq(a){var t=this.a
return new A.c6(t.gq(t),this.b,A.E(this).i("c6<1>"))}}
A.cR.prototype={
gk(a){var t=this.a,s=t.gk(t)
t=this.b
if(s>t)return t
return s},
$iS:1}
A.c6.prototype={
j(){if(--this.b>=0)return this.a.j()
this.b=-1
return!1},
gm(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gm()},
$iX:1}
A.bo.prototype={
a0(a,b){A.cj(b,"count",u.S)
A.aN(b,"count")
return new A.bo(this.a,this.b+b,A.E(this).i("bo<1>"))},
gq(a){var t=this.a
return new A.dd(t.gq(t),this.b,A.E(this).i("dd<1>"))}}
A.cn.prototype={
gk(a){var t=this.a,s=t.gk(t)-this.b
if(s>=0)return s
return 0},
a0(a,b){A.cj(b,"count",u.S)
A.aN(b,"count")
return new A.cn(this.a,this.b+b,this.$ti)},
$iS:1}
A.dd.prototype={
j(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.j()
this.b=0
return t.j()},
gm(){return this.a.gm()},
$iX:1}
A.cS.prototype={
gq(a){return B.V},
gE(a){return!0},
gk(a){return 0},
gF(a){throw A.z(A.ae())},
M(a,b){throw A.z(A.ai(b,0,0,"index",null))},
A(a,b){return!1},
a0(a,b){A.aN(b,"count")
return this}}
A.cT.prototype={
j(){return!1},
gm(){throw A.z(A.ae())},
$iX:1}
A.dl.prototype={
gq(a){return new A.dm(J.a4(this.a),this.$ti.i("dm<1>"))}}
A.dm.prototype={
j(){var t,s
for(t=this.a,s=this.$ti.c;t.j();)if(s.b(t.gm()))return!0
return!1},
gm(){return this.$ti.c.a(this.a.gm())},
$iX:1}
A.aW.prototype={
gaX(){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(q!=null)return q}return null},
gE(a){return this.gaX()==null},
gP(a){return this.gaX()!=null},
gF(a){var t=this.gaX()
return t==null?A.ab(A.ae()):t},
gq(a){var t=this.a
return new A.d6(new J.bf(t,t.length,A.V(t).i("bf<1>")),this.$ti.i("d6<1>"))}}
A.d6.prototype={
j(){var t,s,r
this.b=null
for(t=this.a,s=t.$ti.c;t.j();){r=t.d
if(r==null)r=s.a(r)
if(r!=null){this.b=r
return!0}}return!1},
gm(){var t=this.b
return t==null?A.ab(A.ae()):t},
$iX:1}
A.bW.prototype={
gk(a){return J.aa(this.a)},
gE(a){return J.ff(this.a)},
gP(a){return J.of(this.a)},
gF(a){return new A.x(this.b,J.cK(this.a))},
M(a,b){return new A.x(b+this.b,J.e9(this.a,b))},
A(a,b){var t,s,r,q=null,p=null,o=!1
if(u.G.b(b)){t=b.a
if(A.a1(t)){A.e(t)
s=b.b
o=t>=this.b
p=s
q=t}}if(o){if(typeof q!=="number")return q.a7()
o=J.ea(this.a,q-this.b)
r=o.gq(o)
return r.j()&&J.n(r.gm(),p)}return!1},
a0(a,b){A.cj(b,"count",u.S)
A.aN(b,"count")
return new A.bW(J.ea(this.a,b),b+this.b,A.E(this).i("bW<1>"))},
gq(a){return new A.aF(J.a4(this.a),this.b,A.E(this).i("aF<1>"))}}
A.cm.prototype={
A(a,b){var t,s,r,q,p=null,o=null,n=!1
if(u.G.b(b)){t=b.a
if(A.a1(t)){A.e(t)
s=b.b
n=t>=this.b
o=s
p=t}}if(n){if(typeof p!=="number")return p.a7()
r=p-this.b
n=this.a
q=J.Q(n)
return r<q.gk(n)&&J.n(q.M(n,r),o)}return!1},
a0(a,b){A.cj(b,"count",u.S)
A.aN(b,"count")
return new A.cm(J.ea(this.a,b),this.b+b,this.$ti)},
$iS:1}
A.aF.prototype={
j(){if(++this.c>=0&&this.a.j())return!0
this.c=-2
return!1},
gm(){var t=this.c
return t>=0?new A.x(this.b+t,this.a.gm()):A.ab(A.ae())},
$iX:1}
A.bi.prototype={
sk(a,b){throw A.z(A.b3("Cannot change the length of a fixed-length list"))},
n(a,b){A.aD(a).i("bi.E").a(b)
throw A.z(A.b3("Cannot add to a fixed-length list"))}}
A.bK.prototype={
l(a,b,c){A.e(b)
A.E(this).i("bK.E").a(c)
throw A.z(A.b3("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.z(A.b3("Cannot change the length of an unmodifiable list"))},
n(a,b){A.E(this).i("bK.E").a(b)
throw A.z(A.b3("Cannot add to an unmodifiable list"))}}
A.cx.prototype={}
A.b1.prototype={
gk(a){return J.aa(this.a)},
M(a,b){var t=this.a,s=J.Q(t)
return s.M(t,s.gk(t)-1-b)}}
A.bq.prototype={
gN(a){var t=this._hashCode
if(t!=null)return t
t=664597*B.e.gN(this.a)&536870911
this._hashCode=t
return t},
t(a){return'Symbol("'+A.vq(this)+'")'},
V(a,b){if(b==null)return!1
return b instanceof A.bq&&this.a===b.a},
$icu:1}
A.e6.prototype={}
A.x.prototype={$r:"+(1,2)",$s:1}
A.bu.prototype={$r:"+about,title(1,2)",$s:2}
A.dy.prototype={$r:"+advice,gainP(1,2)",$s:3}
A.dz.prototype={$r:"+books,shelf(1,2)",$s:4}
A.dA.prototype={$r:"+day,grams(1,2)",$s:5}
A.cd.prototype={$r:"+day,min(1,2)",$s:6}
A.dB.prototype={$r:"+lost,open(1,2)",$s:7}
A.dC.prototype={$r:"+minute,on(1,2)",$s:8}
A.bL.prototype={$r:"+on,p(1,2)",$s:10}
A.bv.prototype={$r:"+places,unit(1,2)",$s:11}
A.bM.prototype={$r:"+stop,words(1,2)",$s:12}
A.dD.prototype={$r:"+under,value(1,2)",$s:13}
A.cy.prototype={$r:"+value,what(1,2)",$s:14}
A.dE.prototype={$r:"+x,y(1,2)",$s:15}
A.al.prototype={$r:"+(1,2,3)",$s:16}
A.bw.prototype={$r:"+about,icon,title(1,2,3)",$s:17}
A.dF.prototype={$r:"+amountP,birds,weightG(1,2,3)",$s:18}
A.dG.prototype={$r:"+buy,packs,total(1,2,3)",$s:19}
A.dH.prototype={$r:"+calving,dryOff,returnCheck(1,2,3)",$s:20}
A.dI.prototype={$r:"+extraP,percentX10,yearPercent(1,2,3)",$s:21}
A.dJ.prototype={$r:"+feedP,profitP,saleP(1,2,3)",$s:22}
A.cz.prototype={$r:"+freeFrom,heldThrough,known(1,2,3)",$s:23}
A.bN.prototype={$r:"+from,to,words(1,2,3)",$s:24}
A.v.prototype={$r:"+icon,title,under(1,2,3)",$s:25}
A.av.prototype={$r:"+icon,value,words(1,2,3)",$s:26}
A.dK.prototype={$r:"+title,under,value(1,2,3)",$s:27}
A.aJ.prototype={$r:"+(1,2,3,4)",$s:28}
A.a0.prototype={$r:"+about,icon,title,type(1,2,3,4)",$s:29}
A.cA.prototype={$r:"+at,p,way,what(1,2,3,4)",$s:30}
A.cB.prototype={$r:"+average,changeX10,estimated,signal(1,2,3,4)",$s:31}
A.dL.prototype={$r:"+bonusP,cutP,feeP,totalP(1,2,3,4)",$s:32}
A.dM.prototype={$r:"+day,key,time,title(1,2,3,4)",$s:33}
A.dN.prototype={$r:"+differenceP,onlyOurs,onlyTheirs,pairs(1,2,3,4)",$s:35}
A.dO.prototype={$r:"+differenceP,onlyOurs,onlyTheirs,same(1,2,3,4)",$s:36}
A.dP.prototype={$r:"+difference,name,ours,theirs(1,2,3,4)",$s:34}
A.dQ.prototype={$r:"+endP,lowOn,lowP,shortOn(1,2,3,4)",$s:37}
A.dR.prototype={$r:"+given,icon,type,words(1,2,3,4)",$s:38}
A.dS.prototype={$r:"+holds,id,mostX10,priceP(1,2,3,4)",$s:39}
A.bx.prototype={$r:"+icon,title,under,value(1,2,3,4)",$s:40}
A.dT.prototype={$r:"+late,name,open,under(1,2,3,4)",$s:41}
A.dU.prototype={$r:"+absentX2,earnedP,leftP,paidP,presentX2(1,2,3,4,5)",$s:42}
A.dV.prototype={$r:"+check,cycle,dry,gestation,wait(1,2,3,4,5)",$s:43}
A.dW.prototype={$r:"+day,fcrX100,grams,noLossP,weighed(1,2,3,4,5)",$s:44}
A.cC.prototype={$r:"+fails,grams,holds,kgP,unknown(1,2,3,4,5)",$s:45}
A.dX.prototype={$r:"+late,name,open,under,work(1,2,3,4,5)",$s:46}
A.dY.prototype={$r:"+leftP,oldestOn,over90,to30,to60,to90(1,2,3,4,5,6)",$s:47}
A.dZ.prototype={$r:"+birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG(1,2,3,4,5,6,7)",$s:48}
A.cO.prototype={}
A.cN.prototype={
af(a,b,c){var t=A.E(this)
return A.qp(this,t.c,t.y[1],b,c)},
gE(a){return this.gk(this)===0},
gP(a){return this.gk(this)!==0},
t(a){return A.oG(this)},
l(a,b,c){var t=A.E(this)
t.c.a(b)
t.y[1].a(c)
A.ok()},
a_(a,b){var t=A.E(this)
t.c.a(a)
t.i("2()").a(b)
A.ok()},
T(a,b){A.ok()},
gR(){return new A.bO(this.cq(),A.E(this).i("bO<W<1,2>>"))},
cq(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gR(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gS(),p=p.gq(p),o=A.E(t),n=o.y[1],o=o.i("W<1,2>")
case 2:if(!p.j()){s=3
break}m=p.gm()
l=t.h(0,m)
s=4
return a.b=new A.W(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$ir:1}
A.ad.prototype={
gk(a){return this.b.length},
gbr(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
I(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.I(b))return null
return this.b[this.a[b]]},
U(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbr()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gS(){return new A.c9(this.gbr(),this.$ti.i("c9<1>"))},
gaa(){return new A.c9(this.b,this.$ti.i("c9<2>"))}}
A.c9.prototype={
gk(a){return this.a.length},
gE(a){return 0===this.a.length},
gP(a){return 0!==this.a.length},
gq(a){var t=this.a
return new A.ca(t,t.length,this.$ti.i("ca<1>"))}}
A.ca.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iX:1}
A.cP.prototype={
n(a,b){A.E(this).c.a(b)
A.tL()}}
A.ar.prototype={
gk(a){return this.b},
gE(a){return this.b===0},
gP(a){return this.b!==0},
gq(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.ca(t,t.length,s.$ti.i("ca<1>"))},
A(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
aC(a){return A.oF(this,this.$ti.c)}}
A.et.prototype={
gcA(){var t=this.a
if(t instanceof A.bq)return t
return this.a=new A.bq(A.f(t))},
gcE(){var t,s,r,q,p,o=this
if(o.c===1)return B.h
t=o.d
s=J.Q(t)
r=s.gk(t)-J.aa(o.e)-o.f
if(r===0)return B.h
q=[]
for(p=0;p<r;++p)q.push(s.h(t,p))
q.$flags=3
return q},
gcD(){var t,s,r,q,p,o,n,m,l=this
if(l.c!==0)return B.M
t=l.e
s=J.Q(t)
r=s.gk(t)
q=l.d
p=J.Q(q)
o=p.gk(q)-r-l.f
if(r===0)return B.M
n=new A.aL(u.aa)
for(m=0;m<r;++m)n.l(0,new A.bq(A.f(s.h(t,m))),p.h(q,o+m))
return new A.cO(n,u.gF)},
$iqg:1}
A.jW.prototype={
$2(a,b){var t
A.f(a)
t=this.a
t.b=t.b+"$"+a
B.a.n(this.b,a)
B.a.n(this.c,b);++t.a},
$S:76}
A.dc.prototype={}
A.li.prototype={
a9(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.d7.prototype={
t(a){return"Null check operator used on a null value"}}
A.ev.prototype={
t(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.eU.prototype={
t(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.jR.prototype={
t(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bC.prototype={
t(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.rC(s==null?"unknown":s)+"'"},
$ibV:1,
gcJ(){return this},
$C:"$1",
$R:1,
$D:null}
A.eg.prototype={$C:"$0",$R:0}
A.eh.prototype={$C:"$2",$R:2}
A.eS.prototype={}
A.eR.prototype={
t(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.rC(t)+"'"}}
A.ck.prototype={
V(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.ck))return!1
return this.$_target===b.$_target&&this.a===b.a},
gN(a){return(A.rv(this.a)^A.eF(this.$_target))>>>0},
t(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.eG(this.a)+"'")}}
A.eN.prototype={
t(a){return"RuntimeError: "+this.a}}
A.lR.prototype={}
A.aL.prototype={
gk(a){return this.a},
gE(a){return this.a===0},
gP(a){return this.a!==0},
gS(){return new A.ag(this,A.E(this).i("ag<1>"))},
gaa(){return new A.ah(this,A.E(this).i("ah<2>"))},
gR(){return new A.a6(this,A.E(this).i("a6<1,2>"))},
I(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.ct(a)},
ct(a){var t=this.d
if(t==null)return!1
return this.aH(this.bq(t,a),a)>=0},
B(a,b){A.E(this).i("r<1,2>").a(b).U(0,new A.jk(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.cu(b)},
cu(a){var t,s,r=this.d
if(r==null)return null
t=this.bq(r,a)
s=this.aH(t,a)
if(s<0)return null
return t[s].b},
l(a,b,c){var t,s,r=this,q=A.E(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.bh(t==null?r.b=r.aY():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.bh(s==null?r.c=r.aY():s,b,c)}else r.cw(b,c)},
cw(a,b){var t,s,r,q,p=this,o=A.E(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aY()
s=p.b8(a)
r=t[s]
if(r==null)t[s]=[p.aZ(a,b)]
else{q=p.aH(r,a)
if(q>=0)r[q].b=b
else r.push(p.aZ(a,b))}},
a_(a,b){var t,s,r=this,q=A.E(r)
q.c.a(a)
q.i("2()").a(b)
if(r.I(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.l(0,a,s)
return s},
T(a,b){var t=this
if(typeof b=="string")return t.bx(t.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return t.bx(t.c,b)
else return t.cv(b)},
cv(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.b8(a)
s=o[t]
r=p.aH(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.bC(q)
if(s.length===0)delete o[t]
return q.b},
U(a,b){var t,s,r=this
A.E(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.z(A.ac(r))
t=t.c}},
bh(a,b,c){var t,s=A.E(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aZ(b,c)
else t.b=c},
bx(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.bC(t)
delete a[b]
return t.b},
bs(){this.r=this.r+1&1073741823},
aZ(a,b){var t=this,s=A.E(t),r=new A.ju(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.bs()
return r},
bC(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.bs()},
b8(a){return J.b9(a)&1073741823},
bq(a,b){return a[this.b8(b)]},
aH(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.n(a[s].a,b))return s
return-1},
t(a){return A.oG(this)},
aY(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$iqm:1}
A.jk.prototype={
$2(a,b){var t=this.a,s=A.E(t)
t.l(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.E(this.a).i("~(1,2)")}}
A.ju.prototype={}
A.ag.prototype={
gk(a){return this.a.a},
gE(a){return this.a.a===0},
gq(a){var t=this.a
return new A.d1(t,t.r,t.e,this.$ti.i("d1<1>"))},
A(a,b){return this.a.I(b)}}
A.d1.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.z(A.ac(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iX:1}
A.ah.prototype={
gk(a){return this.a.a},
gE(a){return this.a.a===0},
gq(a){var t=this.a
return new A.bZ(t,t.r,t.e,this.$ti.i("bZ<1>"))}}
A.bZ.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.z(A.ac(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iX:1}
A.a6.prototype={
gk(a){return this.a.a},
gE(a){return this.a.a===0},
gq(a){var t=this.a
return new A.bY(t,t.r,t.e,this.$ti.i("bY<1,2>"))}}
A.bY.prototype={
gm(){var t=this.d
t.toString
return t},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.z(A.ac(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.W(t.a,t.b,s.$ti.i("W<1,2>"))
s.c=t.c
return!0}},
$iX:1}
A.o5.prototype={
$1(a){return this.a(a)},
$S:48}
A.o6.prototype={
$2(a,b){return this.a(a,b)},
$S:61}
A.o7.prototype={
$1(a){return this.a(A.f(a))},
$S:31}
A.P.prototype={
t(a){return this.bB(!1)},
bB(a){var t,s,r,q,p,o=this.c2(),n=this.aF(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.j(n,r)
p=n[r]
m=a?m+A.qx(p):m+A.i(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
c2(){var t,s=this.$s
while($.lQ.length<=s)B.a.n($.lQ,null)
t=$.lQ[s]
if(t==null){t=this.bW()
B.a.l($.lQ,s,t)}return t},
bW(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.b(new Array(m),u.e3)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.l(l,r,s[t])}}l=A.d2(l,!1,u.K)
l.$flags=3
return l}}
A.aq.prototype={
aF(){return[this.a,this.b]},
V(a,b){if(b==null)return!1
return b instanceof A.aq&&this.$s===b.$s&&J.n(this.a,b.a)&&J.n(this.b,b.b)},
gN(a){return A.jS(this.$s,this.a,this.b,B.l)}}
A.aB.prototype={
aF(){return[this.a,this.b,this.c]},
V(a,b){var t=this
if(b==null)return!1
return b instanceof A.aB&&t.$s===b.$s&&J.n(t.a,b.a)&&J.n(t.b,b.b)&&J.n(t.c,b.c)},
gN(a){var t=this
return A.jS(t.$s,t.a,t.b,t.c)}}
A.a9.prototype={
aF(){return this.a},
V(a,b){if(b==null)return!1
return b instanceof A.a9&&this.$s===b.$s&&A.vX(this.a,b.a)},
gN(a){return A.jS(this.$s,A.uF(this.a),B.l,B.l)}}
A.bX.prototype={
t(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbt(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.qj(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
cs(a){var t=this.b.exec(a)
if(t==null)return null
return new A.dv(t)},
aG(a,b,c){var t=b.length
if(c>t)throw A.z(A.ai(c,0,t,null,null))
return new A.eV(this,b,c)},
b2(a,b){return this.aG(0,b,0)},
bp(a,b){var t,s=this.gbt()
if(s==null)s=A.nI(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.dv(t)},
$ijT:1,
$iuT:1}
A.dv.prototype={
gaN(){return this.b.index},
gaw(){var t=this.b
return t.index+t[0].length},
h(a,b){var t
A.e(b)
t=this.b
if(!(b<t.length))return A.j(t,b)
return t[b]},
$ibc:1,
$idb:1}
A.eV.prototype={
gq(a){return new A.dn(this.a,this.b,this.c)}}
A.dn.prototype={
gm(){var t=this.d
return t==null?u.cz.a(t):t},
j(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.bp(m,t)
if(q!=null){n.d=q
p=q.gaw()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.j(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.j(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iX:1}
A.df.prototype={
gaw(){return this.a+this.c.length},
h(a,b){A.e(b)
if(b!==0)throw A.z(A.qA(b,null))
return this.c},
$ibc:1,
gaN(){return this.a}}
A.f2.prototype={
gq(a){return new A.f3(this.a,this.b,this.c)},
gF(a){var t=this.b,s=this.a.indexOf(t,this.c)
if(s>=0)return new A.df(s,t)
throw A.z(A.ae())}}
A.f3.prototype={
j(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.df(t,p)
r.c=s===r.c?s+1:s
return!0},
gm(){var t=this.d
t.toString
return t},
$iX:1}
A.lH.prototype={
a2(){var t=this.b
if(t===this)throw A.z(new A.d0("Field '"+this.a+"' has not been initialized."))
return t}}
A.c0.prototype={
ga5(a){return B.hZ},
cj(a,b,c){var t=new DataView(a,b)
return t},
bE(a){return this.cj(a,0,null)},
$iaz:1,
$ic0:1}
A.d4.prototype={
gck(a){if(((a.$flags|0)&2)!==0)return new A.lU(a.buffer)
else return a.buffer},
c4(a,b,c,d){var t=A.ai(b,0,c,d,null)
throw A.z(t)},
bi(a,b,c,d){if(b>>>0!==b||b>c)this.c4(a,b,c,d)}}
A.lU.prototype={
bE(a){var t=A.uD(this.a,0,null)
t.$flags=3
return t}}
A.ez.prototype={
ga5(a){return B.i_},
$iaz:1}
A.bn.prototype={
gk(a){return a.length},
$icY:1}
A.bG.prototype={
l(a,b,c){A.e(b)
A.e(c)
a.$flags&2&&A.R(a)
A.p7(b,a,a.length)
a[b]=c},
aM(a,b,c,d,e){var t,s,r,q
u.hb.a(d)
a.$flags&2&&A.R(a,5)
if(u.bc.b(d)){t=a.length
this.bi(a,b,t,"start")
this.bi(a,c,t,"end")
if(b>c)A.ab(A.ai(b,0,c,null,null))
s=c-b
r=d.length
if(r-e<s)A.ab(A.eQ("Not enough elements"))
q=e!==0||r!==s?d.subarray(e,e+s):d
a.set(q,b)
return}this.bR(a,b,c,d,e)},
aD(a,b,c,d){return this.aM(a,b,c,d,0)},
$iS:1,
$ip:1,
$iu:1}
A.eA.prototype={
ga5(a){return B.i1},
h(a,b){A.e(b)
A.p7(b,a,a.length)
return a[b]},
$iaz:1,
$ioX:1}
A.d5.prototype={
ga5(a){return B.i2},
gk(a){return a.length},
h(a,b){A.e(b)
A.p7(b,a,a.length)
return a[b]},
bg(a,b,c){return new Uint8Array(a.subarray(b,A.rh(b,c,a.length)))},
aO(a,b){return this.bg(a,b,null)},
$iaz:1,
$ioY:1}
A.dw.prototype={}
A.dx.prototype={}
A.b2.prototype={
i(a){return A.e4(v.typeUniverse,this,a)},
O(a){return A.rb(v.typeUniverse,this,a)}}
A.f_.prototype={}
A.lS.prototype={
t(a){return A.aS(this.a,null)}}
A.eZ.prototype={
t(a){return this.a}}
A.e0.prototype={}
A.ce.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
ca(a,b){var t,s,r
a=A.e(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
j(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.j()){p.b=t.gm()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.ca(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.r5
return!1}if(0>=q.length)return A.j(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.r5
throw o
return!1}if(0>=q.length)return A.j(q,-1)
p.a=q.pop()
n=1
continue}throw A.z(A.eQ("sync*"))}return!1},
cL(a){var t,s,r=this
if(a instanceof A.bO){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.n(s,r.a)
r.a=t
return 2}else{r.d=J.a4(a)
return 2}},
$iX:1}
A.bO.prototype={
gq(a){return new A.ce(this.a(),this.$ti.i("ce<1>"))}}
A.b4.prototype={
bu(){return new A.b4(A.E(this).i("b4<1>"))},
gq(a){var t=this,s=new A.cb(t,t.r,A.E(t).i("cb<1>"))
s.c=t.e
return s},
gk(a){return this.a},
gE(a){return this.a===0},
gP(a){return this.a!==0},
A(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.k.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.k.a(s[b])!=null}else return this.bX(b)},
bX(a){var t=this.d
if(t==null)return!1
return this.aW(t[this.aS(a)],a)>=0},
gF(a){var t=this.e
if(t==null)throw A.z(A.eQ("No elements"))
return A.E(this).c.a(t.a)},
n(a,b){var t,s,r=this
A.E(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.bj(t==null?r.b=A.p3():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.bj(s==null?r.c=A.p3():s,b)}else return r.bT(b)},
bT(a){var t,s,r,q=this
A.E(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.p3()
s=q.aS(a)
r=t[s]
if(r==null)t[s]=[q.aR(a)]
else{if(q.aW(r,a)>=0)return!1
r.push(q.aR(a))}return!0},
T(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bl(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bl(t.c,b)
else return t.c7(b)},
c7(a){var t,s,r,q,p=this,o=p.d
if(o==null)return!1
t=p.aS(a)
s=o[t]
r=p.aW(s,a)
if(r<0)return!1
q=s.splice(r,1)[0]
if(0===s.length)delete o[t]
p.bm(q)
return!0},
bj(a,b){A.E(this).c.a(b)
if(u.k.a(a[b])!=null)return!1
a[b]=this.aR(b)
return!0},
bl(a,b){var t
if(a==null)return!1
t=u.k.a(a[b])
if(t==null)return!1
this.bm(t)
delete a[b]
return!0},
bk(){this.r=this.r+1&1073741823},
aR(a){var t,s=this,r=new A.f1(A.E(s).c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.bk()
return r},
bm(a){var t=this,s=a.c,r=a.b
if(s==null)t.e=r
else s.b=r
if(r==null)t.f=s
else r.c=s;--t.a
t.bk()},
aS(a){return J.b9(a)&1073741823},
aW(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.n(a[s].a,b))return s
return-1},
$iqn:1}
A.f1.prototype={}
A.cb.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.z(A.ac(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iX:1}
A.h.prototype={
gq(a){return new A.l(a,this.gk(a),A.aD(a).i("l<h.E>"))},
M(a,b){return this.h(a,b)},
gE(a){return this.gk(a)===0},
gP(a){return!this.gE(a)},
gF(a){if(this.gk(a)===0)throw A.z(A.ae())
return this.h(a,0)},
gac(a){if(this.gk(a)===0)throw A.z(A.ae())
return this.h(a,this.gk(a)-1)},
A(a,b){var t,s=this.gk(a)
for(t=0;t<s;++t){if(J.n(this.h(a,t),b))return!0
if(s!==this.gk(a))throw A.z(A.ac(a))}return!1},
ak(a,b){var t,s
A.aD(a).i("t(h.E)").a(b)
t=this.gk(a)
for(s=0;s<t;++s){if(!b.$1(this.h(a,s)))return!1
if(t!==this.gk(a))throw A.z(A.ac(a))}return!0},
Y(a,b){var t,s
A.aD(a).i("t(h.E)").a(b)
t=this.gk(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gk(a))throw A.z(A.ac(a))}return!1},
J(a,b){var t
if(this.gk(a)===0)return""
t=A.oU("",a,b)
return t.charCodeAt(0)==0?t:t},
al(a,b){var t=A.aD(a)
return new A.C(a,t.i("t(h.E)").a(b),t.i("C<h.E>"))},
D(a,b,c,d){var t,s,r
d.a(b)
A.aD(a).O(d).i("1(1,h.E)").a(c)
t=this.gk(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gk(a))throw A.z(A.ac(a))}return s},
a0(a,b){return A.bp(a,b,null,A.aD(a).i("h.E"))},
aB(a,b){var t,s,r,q,p=this
if(p.gE(a)){t=J.oB(0,A.aD(a).i("h.E"))
return t}s=p.h(a,0)
r=A.b_(p.gk(a),s,!0,A.aD(a).i("h.E"))
for(q=1;q<p.gk(a);++q)B.a.l(r,q,p.h(a,q))
return r},
ar(a){return this.aB(a,!0)},
n(a,b){var t
A.aD(a).i("h.E").a(b)
t=this.gk(a)
this.sk(a,t+1)
this.l(a,t,b)},
an(a,b){return new A.aK(a,A.aD(a).i("@<h.E>").O(b).i("aK<1,2>"))},
cr(a,b,c,d){var t,s,r=A.aD(a)
r.i("h.E?").a(d)
t=d==null?r.i("h.E").a(d):d
A.eM(b,c,this.gk(a))
for(s=b;s<c;++s)this.l(a,s,t)},
aM(a,b,c,d,e){var t,s,r,q,p
A.aD(a).i("p<h.E>").a(d)
A.eM(b,c,this.gk(a))
t=c-b
if(t===0)return
A.aN(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.ea(d,e).aB(0,!1)
s=0}if(s+t>r.length)throw A.z(A.up())
if(s<b)for(q=t-1;q>=0;--q){p=s+q
if(!(p<r.length))return A.j(r,p)
this.l(a,b+q,r[p])}else for(q=0;q<t;++q){p=s+q
if(!(p<r.length))return A.j(r,p)
this.l(a,b+q,r[p])}},
t(a){return A.oA(a,"[","]")},
$iS:1,
$ip:1,
$iu:1}
A.Z.prototype={
af(a,b,c){var t=A.E(this)
return A.qp(this,t.i("Z.K"),t.i("Z.V"),b,c)},
U(a,b){var t,s,r,q=A.E(this)
q.i("~(Z.K,Z.V)").a(b)
for(t=this.gS(),t=t.gq(t),q=q.i("Z.V");t.j();){s=t.gm()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
a_(a,b){var t,s=this,r=A.E(s)
r.i("Z.K").a(a)
r.i("Z.V()").a(b)
if(s.I(a)){t=s.h(0,a)
return t==null?r.i("Z.V").a(t):t}r=b.$0()
s.l(0,a,r)
return r},
gR(){return this.gS().bb(0,new A.jv(this),A.E(this).i("W<Z.K,Z.V>"))},
bc(a,b){var t,s,r,q,p,o=this,n=A.E(o)
n.i("t(Z.K,Z.V)").a(b)
t=A.b([],n.i("I<Z.K>"))
for(s=o.gS(),s=s.gq(s),n=n.i("Z.V");s.j();){r=s.gm()
q=o.h(0,r)
if(b.$2(r,q==null?n.a(q):q))B.a.n(t,r)}for(n=t.length,p=0;p<t.length;t.length===n||(0,A.G)(t),++p)o.T(0,t[p])},
I(a){return this.gS().A(0,a)},
gk(a){var t=this.gS()
return t.gk(t)},
gE(a){var t=this.gS()
return t.gE(t)},
gP(a){var t=this.gS()
return t.gP(t)},
gaa(){return new A.dt(this,A.E(this).i("dt<Z.K,Z.V>"))},
t(a){return A.oG(this)},
$ir:1}
A.jv.prototype={
$1(a){var t=this.a,s=A.E(t)
s.i("Z.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("Z.V").a(t)
return new A.W(a,t,s.i("W<Z.K,Z.V>"))},
$S(){return A.E(this.a).i("W<Z.K,Z.V>(Z.K)")}}
A.jw.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.i(a)
s.a=(s.a+=t)+": "
t=A.i(b)
s.a+=t},
$S:33}
A.dt.prototype={
gk(a){var t=this.a
return t.gk(t)},
gE(a){var t=this.a
return t.gE(t)},
gP(a){var t=this.a
return t.gP(t)},
gF(a){var t=this.a,s=t.gS()
s=t.h(0,s.gF(s))
return s==null?this.$ti.y[1].a(s):s},
gq(a){var t=this.a,s=t.gS()
return new A.du(s.gq(s),t,this.$ti.i("du<1,2>"))}}
A.du.prototype={
j(){var t=this,s=t.a
if(s.j()){t.c=t.b.h(0,s.gm())
return!0}t.c=null
return!1},
gm(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iX:1}
A.e5.prototype={
l(a,b,c){var t=A.E(this)
t.c.a(b)
t.y[1].a(c)
throw A.z(A.b3("Cannot modify unmodifiable map"))},
a_(a,b){var t=A.E(this)
t.c.a(a)
t.i("2()").a(b)
throw A.z(A.b3("Cannot modify unmodifiable map"))}}
A.c_.prototype={
af(a,b,c){return this.a.af(0,b,c)},
h(a,b){return this.a.h(0,b)},
l(a,b,c){var t=A.E(this)
this.a.l(0,t.c.a(b),t.y[1].a(c))},
a_(a,b){var t=A.E(this)
return this.a.a_(t.c.a(a),t.i("2()").a(b))},
I(a){return this.a.I(a)},
U(a,b){this.a.U(0,A.E(this).i("~(1,2)").a(b))},
gE(a){var t=this.a
return t.gE(t)},
gP(a){var t=this.a
return t.gP(t)},
gk(a){var t=this.a
return t.gk(t)},
gS(){return this.a.gS()},
t(a){return this.a.t(0)},
gaa(){return this.a.gaa()},
gR(){return this.a.gR()},
$ir:1}
A.c8.prototype={
af(a,b,c){return new A.c8(this.a.af(0,b,c),b.i("@<0>").O(c).i("c8<1,2>"))}}
A.bI.prototype={
gE(a){return this.gk(this)===0},
gP(a){return this.gk(this)!==0},
B(a,b){var t
for(t=J.a4(A.E(this).i("p<1>").a(b));t.j();)this.n(0,t.gm())},
bL(a){var t,s,r=this.aC(0)
for(t=this.gq(this);t.j();){s=t.gm()
if(!a.A(0,s))r.T(0,s)}return r},
t(a){return A.oA(this,"{","}")},
ak(a,b){var t
A.E(this).i("t(1)").a(b)
for(t=this.gq(this);t.j();)if(!b.$1(t.gm()))return!1
return!0},
a0(a,b){return A.qI(this,b,A.E(this).c)},
gF(a){var t=this.gq(this)
if(!t.j())throw A.z(A.ae())
return t.gm()},
M(a,b){var t,s
A.aN(b,"index")
t=this.gq(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.z(A.jh(b,b-s,this,"index"))},
$iS:1,
$ip:1,
$iau:1}
A.e_.prototype={
bL(a){var t,s,r,q=this,p=q.bu()
for(t=A.vO(q,q.r,A.E(q).c),s=t.$ti.c;t.j();){r=t.d
if(r==null)r=s.a(r)
if(a.A(0,r))p.n(0,r)}return p},
aC(a){var t=this.bu()
t.B(0,this)
return t}}
A.cD.prototype={}
A.ds.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.c6(b):t}},
gk(a){return this.b==null?this.c.a:this.am().length},
gE(a){return this.gk(0)===0},
gP(a){return this.gk(0)>0},
gS(){if(this.b==null){var t=this.c
return new A.ag(t,A.E(t).i("ag<1>"))}return new A.f0(this)},
gaa(){var t,s=this
if(s.b==null){t=s.c
return new A.ah(t,A.E(t).i("ah<2>"))}return A.oH(s.am(),new A.lM(s),u.N,u.z)},
l(a,b,c){var t,s,r=this
A.f(b)
if(r.b==null)r.c.l(0,b,c)
else if(r.I(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.bD().l(0,b,c)},
I(a){if(this.b==null)return this.c.I(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
a_(a,b){var t
u.fO.a(b)
if(this.I(a))return this.h(0,a)
t=b.$0()
this.l(0,a,t)
return t},
T(a,b){if(this.b!=null&&!this.I(b))return null
return this.bD().T(0,b)},
U(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.U(0,b)
t=p.am()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.nK(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.z(A.ac(p))}},
am(){var t=u.g.a(this.c)
if(t==null)t=this.c=A.b(Object.keys(this.a),u.s)
return t},
bD(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.M(u.N,u.z)
s=o.am()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.l(0,p,o.h(0,p))}if(q===0)B.a.n(s,"")
else B.a.cl(s)
o.a=o.b=null
return o.c=t},
c6(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.nK(this.a[a])
return this.b[a]=t}}
A.lM.prototype={
$1(a){return this.a.h(0,A.f(a))},
$S:31}
A.f0.prototype={
gk(a){return this.a.gk(0)},
M(a,b){var t=this.a
if(t.b==null)t=t.gS().M(0,b)
else{t=t.am()
if(!(b>=0&&b<t.length))return A.j(t,b)
t=t[b]}return t},
gq(a){var t=this.a
if(t.b==null){t=t.gS()
t=t.gq(t)}else{t=t.am()
t=new J.bf(t,t.length,A.V(t).i("bf<1>"))}return t},
A(a,b){return this.a.I(b)}}
A.ei.prototype={}
A.ek.prototype={}
A.d_.prototype={
t(a){var t=A.bU(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.ew.prototype={
t(a){return"Cyclic error in JSON stringify"}}
A.jl.prototype={
cm(a,b){var t=A.wI(a,this.gcn().a)
return t},
co(a,b){var t=A.vN(a,this.gcp().b,null)
return t},
gcp(){return B.a7},
gcn(){return B.a6}}
A.jn.prototype={}
A.jm.prototype={}
A.lO.prototype={
bO(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.e.v(a,s,r)
s=r+1
p=A.ay(92)
t.a+=p
p=A.ay(117)
t.a+=p
p=A.ay(100)
t.a+=p
p=q>>>8&15
p=A.ay(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.ay(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ay(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.e.v(a,s,r)
s=r+1
p=A.ay(92)
t.a+=p
switch(q){case 8:p=A.ay(98)
t.a+=p
break
case 9:p=A.ay(116)
t.a+=p
break
case 10:p=A.ay(110)
t.a+=p
break
case 12:p=A.ay(102)
t.a+=p
break
case 13:p=A.ay(114)
t.a+=p
break
default:p=A.ay(117)
t.a+=p
p=A.ay(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.ay(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ay(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.e.v(a,s,r)
s=r+1
p=A.ay(92)
t.a+=p
p=A.ay(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.e.v(a,s,n)},
aQ(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.z(new A.ew(a,null))}B.a.n(t,a)},
aL(a){var t,s,r,q,p=this
if(p.bN(a))return
p.aQ(a)
try{t=p.b.$1(a)
if(!p.bN(t)){r=A.qk(a,null,p.gbv())
throw A.z(r)}r=p.a
if(0>=r.length)return A.j(r,-1)
r.pop()}catch(q){s=A.rD(q)
r=A.qk(a,s,p.gbv())
throw A.z(r)}},
bN(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.C.t(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bO(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.aQ(a)
r.cH(a)
t=r.a
if(0>=t.length)return A.j(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aQ(a)
s=r.cI(a)
t=r.a
if(0>=t.length)return A.j(t,-1)
t.pop()
return s}else return!1},
cH(a){var t,s,r=this.c
r.a+="["
t=J.Q(a)
if(t.gP(a)){this.aL(t.h(a,0))
for(s=1;s<t.gk(a);++s){r.a+=","
this.aL(t.h(a,s))}}r.a+="]"},
cI(a){var t,s,r,q,p,o,n=this,m={}
if(a.gE(a)){n.c.a+="{}"
return!0}t=a.gk(a)*2
s=A.b_(t,null,!1,u.R)
r=m.a=0
m.b=!0
a.U(0,new A.lP(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bO(A.f(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.j(s,o)
n.aL(s[o])}q.a+="}"
return!0}}
A.lP.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.l(t,s.a++,a)
B.a.l(t,s.a++,b)},
$S:33}
A.lN.prototype={
gbv(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.lk.prototype={
bH(a){var t,s,r,q=a.length,p=A.eM(0,null,q)
if(p===0)return new Uint8Array(0)
t=new Uint8Array(p*3)
s=new A.lV(t)
if(s.c3(a,0,p)!==p){r=p-1
if(!(r>=0&&r<q))return A.j(a,r)
s.b1()}return B.j.bg(t,0,s.b)}}
A.lV.prototype={
b1(){var t,s=this,r=s.c,q=s.b,p=s.b=q+1
r.$flags&2&&A.R(r)
t=r.length
if(!(q<t))return A.j(r,q)
r[q]=239
q=s.b=p+1
if(!(p<t))return A.j(r,p)
r[p]=191
s.b=q+1
if(!(q<t))return A.j(r,q)
r[q]=189},
cg(a,b){var t,s,r,q,p,o=this
if((b&64512)===56320){t=65536+((a&1023)<<10)|b&1023
s=o.c
r=o.b
q=o.b=r+1
s.$flags&2&&A.R(s)
p=s.length
if(!(r<p))return A.j(s,r)
s[r]=t>>>18|240
r=o.b=q+1
if(!(q<p))return A.j(s,q)
s[q]=t>>>12&63|128
q=o.b=r+1
if(!(r<p))return A.j(s,r)
s[r]=t>>>6&63|128
o.b=q+1
if(!(q<p))return A.j(s,q)
s[q]=t&63|128
return!0}else{o.b1()
return!1}},
c3(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(b!==c){t=c-1
if(!(t>=0&&t<a.length))return A.j(a,t)
t=(a.charCodeAt(t)&64512)===55296}else t=!1
if(t)--c
for(t=l.c,s=t.$flags|0,r=t.length,q=a.length,p=b;p<c;++p){if(!(p<q))return A.j(a,p)
o=a.charCodeAt(p)
if(o<=127){n=l.b
if(n>=r)break
l.b=n+1
s&2&&A.R(t)
t[n]=o}else{n=o&64512
if(n===55296){if(l.b+4>r)break
n=p+1
if(!(n<q))return A.j(a,n)
if(l.cg(o,a.charCodeAt(n)))p=n}else if(n===56320){if(l.b+3>r)break
l.b1()}else if(o<=2047){n=l.b
m=n+1
if(m>=r)break
l.b=m
s&2&&A.R(t)
if(!(n<r))return A.j(t,n)
t[n]=o>>>6|192
l.b=m+1
t[m]=o&63|128}else{n=l.b
if(n+2>=r)break
m=l.b=n+1
s&2&&A.R(t)
if(!(n<r))return A.j(t,n)
t[n]=o>>>12|224
n=l.b=m+1
if(!(m<r))return A.j(t,m)
t[m]=o>>>6&63|128
l.b=n+1
if(!(n<r))return A.j(t,n)
t[n]=o&63|128}}}return p}}
A.ak.prototype={
a6(a){var t,s,r=this,q=r.c
if(q===0)return r
t=!r.a
s=r.b
q=A.aR(q,s)
return new A.ak(q===0?!1:t,s,q)},
bZ(a){var t,s,r,q,p,o,n,m=this.c
if(m===0)return $.be()
t=m+a
s=this.b
r=new Uint16Array(t)
for(q=m-1,p=s.length;q>=0;--q){o=q+a
if(!(q<p))return A.j(s,q)
n=s[q]
if(!(o>=0&&o<t))return A.j(r,o)
r[o]=n}p=this.a
o=A.aR(t,r)
return new A.ak(o===0?!1:p,r,o)},
c_(a){var t,s,r,q,p,o,n,m,l=this,k=l.c
if(k===0)return $.be()
t=k-a
if(t<=0)return l.a?$.pl():$.be()
s=l.b
r=new Uint16Array(t)
for(q=s.length,p=a;p<k;++p){o=p-a
if(!(p>=0&&p<q))return A.j(s,p)
n=s[p]
if(!(o<t))return A.j(r,o)
r[o]=n}o=l.a
n=A.aR(t,r)
m=new A.ak(n===0?!1:o,r,n)
if(o)for(p=0;p<a;++p){if(!(p<q))return A.j(s,p)
if(s[p]!==0)return m.a7(0,$.cJ())}return m},
a1(a,b){var t,s,r,q,p,o=this
if(b<0)throw A.z(A.cL("shift-amount must be posititve "+b))
t=o.c
if(t===0)return o
s=B.c.p(b,16)
if(B.c.C(b,16)===0)return o.bZ(s)
r=t+s+1
q=new Uint16Array(r)
A.r_(o.b,t,b,q)
t=o.a
p=A.aR(r,q)
return new A.ak(p===0?!1:t,q,p)},
ag(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(b<0)throw A.z(A.cL("shift-amount must be posititve "+b))
t=k.c
if(t===0)return k
s=B.c.p(b,16)
r=B.c.C(b,16)
if(r===0)return k.c_(s)
q=t-s
if(q<=0)return k.a?$.pl():$.be()
p=k.b
o=new Uint16Array(q)
A.vL(p,t,b,o)
t=k.a
n=A.aR(q,o)
m=new A.ak(n===0?!1:t,o,n)
if(t){t=p.length
if(!(s>=0&&s<t))return A.j(p,s)
if((p[s]&B.c.a1(1,r)-1)>>>0!==0)return m.a7(0,$.cJ())
for(l=0;l<s;++l){if(!(l<t))return A.j(p,l)
if(p[l]!==0)return m.a7(0,$.cJ())}}return m},
u(a,b){var t,s
u.cl.a(b)
t=this.a
if(t===b.a){s=A.lE(this.b,this.c,b.b,b.c)
return t?0-s:s}return t?-1:1},
aP(a,b){var t,s,r,q=this,p=q.c,o=a.c
if(p<o)return a.aP(q,b)
if(p===0)return $.be()
if(o===0)return q.a===b?q:q.a6(0)
t=p+1
s=new Uint16Array(t)
A.vJ(q.b,p,a.b,o,s)
r=A.aR(t,s)
return new A.ak(r===0?!1:b,s,r)},
aE(a,b){var t,s,r,q=this,p=q.c
if(p===0)return $.be()
t=a.c
if(t===0)return q.a===b?q:q.a6(0)
s=new Uint16Array(p)
A.eY(q.b,p,a.b,t,s)
r=A.aR(p,s)
return new A.ak(r===0?!1:b,s,r)},
ad(a,b){var t,s,r=this,q=r.c
if(q===0)return b
t=b.c
if(t===0)return r
s=r.a
if(s===b.a)return r.aP(b,s)
if(A.lE(r.b,q,b.b,t)>=0)return r.aE(b,s)
return b.aE(r,!s)},
a7(a,b){var t,s,r=this,q=r.c
if(q===0)return b.a6(0)
t=b.c
if(t===0)return r
s=r.a
if(s!==b.a)return r.aP(b,s)
if(A.lE(r.b,q,b.b,t)>=0)return r.aE(b,s)
return b.aE(r,!s)},
ae(a,b){var t,s,r,q,p,o,n,m=this.c,l=b.c
if(m===0||l===0)return $.be()
t=m+l
s=this.b
r=b.b
q=new Uint16Array(t)
for(p=r.length,o=0;o<l;){if(!(o<p))return A.j(r,o)
A.r0(r[o],s,0,q,o,m);++o}p=this.a!==b.a
n=A.aR(t,q)
return new A.ak(n===0?!1:p,q,n)},
aT(a){var t,s,r,q
if(this.c<a.c)return $.be()
this.bn(a)
t=$.p_.a2()-$.dp.a2()
s=A.p1($.oZ.a2(),$.dp.a2(),$.p_.a2(),t)
r=A.aR(t,s)
q=new A.ak(!1,s,r)
return this.a!==a.a&&r>0?q.a6(0):q},
bw(a){var t,s,r,q=this
if(q.c<a.c)return q
q.bn(a)
t=A.p1($.oZ.a2(),0,$.dp.a2(),$.dp.a2())
s=A.aR($.dp.a2(),t)
r=new A.ak(!1,t,s)
if($.p0.a2()>0)r=r.ag(0,$.p0.a2())
return q.a&&r.c>0?r.a6(0):r},
bn(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c
if(c===$.qX&&a.c===$.qZ&&d.b===$.qW&&a.b===$.qY)return
t=a.b
s=a.c
r=s-1
if(!(r>=0&&r<t.length))return A.j(t,r)
q=16-B.c.ga4(t[r])
if(q>0){p=new Uint16Array(s+5)
o=A.qV(t,s,q,p)
n=new Uint16Array(c+5)
m=A.qV(d.b,c,q,n)}else{n=A.p1(d.b,0,c,c+2)
o=s
p=t
m=c}r=o-1
if(!(r>=0&&r<p.length))return A.j(p,r)
l=p[r]
k=m-o
j=new Uint16Array(m)
i=A.p2(p,o,k,j)
h=m+1
r=n.$flags|0
if(A.lE(n,m,j,i)>=0){r&2&&A.R(n)
if(!(m>=0&&m<n.length))return A.j(n,m)
n[m]=1
A.eY(n,h,j,i,n)}else{r&2&&A.R(n)
if(!(m>=0&&m<n.length))return A.j(n,m)
n[m]=0}r=o+2
g=new Uint16Array(r)
if(!(o>=0&&o<r))return A.j(g,o)
g[o]=1
A.eY(g,o+1,p,o,g)
f=m-1
for(r=n.length;k>0;){e=A.vK(l,n,f);--k
A.r0(e,g,0,n,k,o)
if(!(f>=0&&f<r))return A.j(n,f)
if(n[f]<e){i=A.p2(g,o,k,j)
A.eY(n,h,j,i,n)
while(--e,n[f]<e)A.eY(n,h,j,i,n)}--f}$.qW=d.b
$.qX=c
$.qY=t
$.qZ=s
$.oZ.b=n
$.p_.b=h
$.dp.b=o
$.p0.b=q},
gN(a){var t,s,r,q,p=new A.lF(),o=this.c
if(o===0)return 6707
t=this.a?83585:429689
for(s=this.b,r=s.length,q=0;q<o;++q){if(!(q<r))return A.j(s,q)
t=p.$2(t,s[q])}return new A.lG().$1(t)},
V(a,b){if(b==null)return!1
return b instanceof A.ak&&this.u(0,b)===0},
X(a,b){if(b.c===0)throw A.z(B.u)
return this.aT(b)},
gbe(a){if(this.c===0)return 0
return this.a?-1:1},
aA(a){var t,s,r,q
for(t=this.c-1,s=this.b,r=s.length,q=0;t>=0;--t){if(!(t<r))return A.j(s,t)
q=q*65536+s[t]}return this.a?-q:q},
t(a){var t,s,r,q,p,o=this,n=o.c
if(n===0)return"0"
if(n===1){if(o.a){n=o.b
if(0>=n.length)return A.j(n,0)
return B.c.t(-n[0])}n=o.b
if(0>=n.length)return A.j(n,0)
return B.c.t(n[0])}t=A.b([],u.s)
n=o.a
s=n?o.a6(0):o
while(s.c>1){r=$.rS()
if(r.c===0)A.ab(B.u)
q=s.bw(r).t(0)
B.a.n(t,q)
p=q.length
if(p===1)B.a.n(t,"000")
if(p===2)B.a.n(t,"00")
if(p===3)B.a.n(t,"0")
s=s.aT(r)}r=s.b
if(0>=r.length)return A.j(r,0)
B.a.n(t,B.c.t(r[0]))
if(n)B.a.n(t,"-")
return new A.b1(t,u.bJ).aI(0)},
$ibA:1,
$iaE:1}
A.lF.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:3}
A.lG.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:93}
A.nW.prototype={
$2(a,b){this.a.l(0,u.fo.a(a).a,b)},
$S:45}
A.jQ.prototype={
$2(a,b){var t,s,r
u.fo.a(a)
t=this.b
s=this.a
r=(t.a+=s.a)+a.a
t.a=r
t.a=r+": "
r=A.bU(b)
t.a+=r
s.a=", "},
$S:45}
A.bg.prototype={
H(a){var t=1000,s=B.c.C(a,t),r=B.c.p(a-s,t),q=this.b+s,p=B.c.C(q,t)
return new A.bg(A.pS(this.a+B.c.p(q-p,t)+r,p),p,this.c)},
L(a){return A.pT(0,this.b-a.b,this.a-a.a)},
V(a,b){if(b==null)return!1
return b instanceof A.bg&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gN(a){return A.jS(this.a,this.b,B.l,B.l)},
u(a,b){var t
u.df.a(b)
t=B.c.u(this.a,b.a)
if(t!==0)return t
return B.c.u(this.b,b.b)},
t(a){var t=this,s=A.pR(A.eE(t)),r=A.bh(A.oK(t)),q=A.bh(A.oJ(t)),p=A.bh(A.qt(t)),o=A.bh(A.qv(t)),n=A.bh(A.qw(t)),m=A.h6(A.qu(t)),l=t.b,k=l===0?"":A.h6(l)
l=s+"-"+r
if(t.c)return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
G(){var t=this,s=A.eE(t)>=-9999&&A.eE(t)<=9999?A.pR(A.eE(t)):A.tP(A.eE(t)),r=A.bh(A.oK(t)),q=A.bh(A.oJ(t)),p=A.bh(A.qt(t)),o=A.bh(A.qv(t)),n=A.bh(A.qw(t)),m=A.h6(A.qu(t)),l=t.b,k=l===0?"":A.h6(l)
l=s+"-"+r
if(t.c)return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k},
$iaE:1}
A.h7.prototype={
$1(a){if(a==null)return 0
return A.b7(a)},
$S:46}
A.h8.prototype={
$1(a){var t,s,r
if(a==null)return 0
for(t=a.length,s=0,r=0;r<6;++r){s*=10
if(r<t){if(!(r<t))return A.j(a,r)
s+=a.charCodeAt(r)^48}}return s},
$S:46}
A.bT.prototype={
V(a,b){if(b==null)return!1
return b instanceof A.bT&&this.a===b.a},
gN(a){return B.c.gN(this.a)},
u(a,b){return B.c.u(this.a,u.fu.a(b).a)},
t(a){var t,s,r,q,p,o=this.a,n=B.c.p(o,36e8),m=o%36e8
if(o<0){n=0-n
o=0-m
t="-"}else{o=m
t=""}s=B.c.p(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.c.p(o,1e6)
p=q<10?"0":""
return t+n+":"+r+s+":"+p+q+"."+B.e.ap(B.c.t(o%1e6),6,"0")},
$iaE:1}
A.lJ.prototype={
t(a){return this.bo()}}
A.a5.prototype={}
A.eb.prototype={
t(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bU(t)
return"Assertion failed"}}
A.dh.prototype={}
A.ba.prototype={
gaV(){return"Invalid argument"+(!this.a?"(s)":"")},
gaU(){return""},
t(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.i(q),o=t.gaV()+r+p
if(!t.a)return o
return o+t.gaU()+": "+A.bU(t.gb9())},
gb9(){return this.b}}
A.da.prototype={
gb9(){return A.rf(this.b)},
gaV(){return"RangeError"},
gaU(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.i(r):""
else if(r==null)t=": Not greater than or equal to "+A.i(s)
else if(r>s)t=": Not in inclusive range "+A.i(s)+".."+A.i(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.i(s)
return t}}
A.eo.prototype={
gb9(){return A.e(this.b)},
gaV(){return"RangeError"},
gaU(){if(A.e(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gk(a){return this.f}}
A.eB.prototype={
t(a){var t,s,r,q,p,o,n,m,l=this,k={},j=new A.c4("")
k.a=""
t=l.c
for(s=t.length,r=0,q="",p="";r<s;++r,p=", "){o=t[r]
j.a=q+p
q=A.bU(o)
q=j.a+=q
k.a=", "}l.d.U(0,new A.jQ(k,j))
n=A.bU(l.a)
m=j.t(0)
return"NoSuchMethodError: method not found: '"+l.b.a+"'\nReceiver: "+n+"\nArguments: ["+m+"]"}}
A.dk.prototype={
t(a){return"Unsupported operation: "+this.a}}
A.eT.prototype={
t(a){return"UnimplementedError: "+this.a}}
A.ct.prototype={
t(a){return"Bad state: "+this.a}}
A.ej.prototype={
t(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bU(t)+"."}}
A.eC.prototype={
t(a){return"Out of Memory"},
$ia5:1}
A.de.prototype={
t(a){return"Stack Overflow"},
$ia5:1}
A.lK.prototype={
t(a){return"Exception: "+this.a}}
A.hz.prototype={
t(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.e.v(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.eq.prototype={
t(a){return"IntegerDivisionByZeroException"},
$ia5:1}
A.p.prototype={
an(a,b){return A.ef(this,A.E(this).i("p.E"),b)},
bb(a,b,c){var t=A.E(this)
return A.oH(this,t.O(c).i("1(p.E)").a(b),t.i("p.E"),c)},
al(a,b){var t=A.E(this)
return new A.C(this,t.i("t(p.E)").a(b),t.i("C<p.E>"))},
A(a,b){var t
for(t=this.gq(this);t.j();)if(J.n(t.gm(),b))return!0
return!1},
az(a,b){var t,s
A.E(this).i("p.E(p.E,p.E)").a(b)
t=this.gq(this)
if(!t.j())throw A.z(A.ae())
s=t.gm()
while(t.j())s=b.$2(s,t.gm())
return s},
D(a,b,c,d){var t,s
d.a(b)
A.E(this).O(d).i("1(1,p.E)").a(c)
for(t=this.gq(this),s=b;t.j();)s=c.$2(s,t.gm())
return s},
J(a,b){var t,s,r=this.gq(this)
if(!r.j())return""
t=J.by(r.gm())
if(!r.j())return t
if(b.length===0){s=t
do s+=J.by(r.gm())
while(r.j())}else{s=t
do s=s+b+J.by(r.gm())
while(r.j())}return s.charCodeAt(0)==0?s:s},
Y(a,b){var t
A.E(this).i("t(p.E)").a(b)
for(t=this.gq(this);t.j();)if(b.$1(t.gm()))return!0
return!1},
aB(a,b){var t=A.E(this).i("p.E")
if(b)t=A.Y(this,t)
else{t=A.Y(this,t)
t.$flags=1
t=t}return t},
aC(a){return A.oF(this,A.E(this).i("p.E"))},
gk(a){var t,s=this.gq(this)
for(t=0;s.j();)++t
return t},
gE(a){return!this.gq(this).j()},
gP(a){return!this.gE(this)},
a0(a,b){return A.qI(this,b,A.E(this).i("p.E"))},
gF(a){var t=this.gq(this)
if(!t.j())throw A.z(A.ae())
return t.gm()},
cz(a,b,c){var t,s,r,q=A.E(this)
q.i("t(p.E)").a(b)
q.i("p.E()?").a(c)
t=this.gq(this)
do{if(!t.j()){if(c!=null)return c.$0()
throw A.z(A.ae())}s=t.gm()}while(!b.$1(s))
while(t.j()){r=t.gm()
if(b.$1(r))s=r}return s},
M(a,b){var t,s
A.aN(b,"index")
t=this.gq(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.z(A.jh(b,b-s,this,"index"))},
t(a){return A.uq(this,"(",")")}}
A.W.prototype={
t(a){return"MapEntry("+A.i(this.a)+": "+A.i(this.b)+")"}}
A.c1.prototype={
gN(a){return A.K.prototype.gN.call(this,0)},
t(a){return"null"}}
A.K.prototype={$iK:1,
V(a,b){return this===b},
gN(a){return A.eF(this)},
t(a){return"Instance of '"+A.eG(this)+"'"},
bM(a,b){throw A.z(A.qr(this,u.c4.a(b)))},
ga5(a){return A.xC(this)},
toString(){return this.t(this)}}
A.c4.prototype={
gk(a){return this.a.length},
t(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ivn:1}
A.fg.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a.h(0,"party_id"))},
$S:1}
A.fh.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.fi.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.fj.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.fk.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.fl.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.jV.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=this.a,a=A.cU(A.iH(b,"weight"),u.P),a0=A.o(a==null?c:J.H(a,"g"))
a=this.b
t=A.uh(a,A.f(b.h(0,"id")))
s=A.ui(a,b)
a=A.b([],u.X)
for(r=this.c,q=A.cF(r.h(0,"lines")),p=q.$ti,q=new A.l(q,q.gk(0),p.i("l<h.E>")),o=u.N,n=u.z,m=t==null,p=p.i("h.E");q.j();){l=q.d
if(l==null)l=p.a(l)
k=l.h(0,"name")
j=m?0:t
i=A.o(l.h(0,"per_100kg_g"))
if(i==null)i=0
h=A.o(l.h(0,"per_litre_g"))
if(h==null)h=0
g=A.o(l.h(0,"fixed_g"))
if(g==null)g=0
l=A.o(l.h(0,"pregnant_g"))
a.push(A.q(["name",k,"g",A.pK(g,j,i,h,s,l==null?0:l,a0)],o,n))}q=A.b([],u.l)
for(p=a.length,f=0;f<a.length;a.length===p||(0,A.G)(a),++f)q.push(A.o(a[f].h(0,"g")))
e=A.o(r.h(0,"morning"))
if(B.a.A(q,c))d=c
else{r=new A.aK(q,u.cg)
d=r.D(r,0,new A.jU(),u.S)}b=b.h(0,"id")
if(d==null||e==null)r=c
else{r=u.t
q=A.b([d,e],r)
r=A.b([100],r)
r=A.D(A.m(q),A.m(r))}return A.q(["animal_id",b,"weight_g",a0,"milk_ml",t,"pregnant",s,"lines",a,"g",d,"morning_g",r],o,n)},
$S:14}
A.jU.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.h9.prototype={
$2(a,b){var t=u.x
return B.e.u(t.a(a).a,t.a(b).a)},
$S:32}
A.jo.prototype={
$1(a){var t
u.P.a(a)
t=A.o(a.h(0,"feed_g"))
return(t==null?0:t)>0&&B.e.u(A.f(a.h(0,"on")),this.a)<0},
$S:1}
A.js.prototype={
$2(a,b){return J.oe(u.eo.a(a),0,new A.jt(b),u.S)},
$S:101}
A.jt.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.jp.prototype={
$2(a,b){var t
A.e(a)
t=this.a.h(0,u.P.a(b).h(0,"on"))
return a+(t==null?this.b:t)},
$S:7}
A.jq.prototype={
$1(a){return B.e.u(A.f(u.P.a(a).h(0,"on")),A.T(this.a,-7))>=0},
$S:1}
A.jr.prototype={
$1(a){return J.n(u.P.a(a).h(0,"written"),!0)},
$S:1}
A.fw.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return t==null?0:t},
$S:10}
A.fr.prototype={
$1(a){var t,s,r=u.P
r.a(a)
t=this.a
s=!1
if(J.n(a.h(0,"kind"),t.h(0,"kind")))if(!J.n(a.h(0,"id"),t.h(0,"id"))){r=u.g.a(r.a(a.h(0,"figures")).h(0,"weights"))
r=J.aa(r==null?B.h:r)>1}else r=s
else r=s
return r},
$S:1}
A.fs.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.ft.prototype={
$2(a,b){var t,s
A.f(a)
A.e(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.l(0,a,s)
return s},
$S:37}
A.fu.prototype={
$2(a,b){var t,s
A.f(a)
A.e(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.l(0,a,s)
return s},
$S:37}
A.fv.prototype={
$2(a,b){var t,s=u.B
s.a(a)
s.a(b)
s=b.b
t=a.b
return s!==t?s-t:B.e.u(a.a,b.a)},
$S:114}
A.k8.prototype={
$1(a){var t,s="placed_on"
u.P.a(a)
t=this.a
return J.n(a.h(0,"kind"),t.h(0,"kind"))&&!J.n(a.h(0,"id"),t.h(0,"id"))&&B.e.u(A.f(a.h(0,s)),A.f(t.h(0,s)))<0},
$S:1}
A.kc.prototype={
$2(a,b){var t,s,r="profit_p"
u.P.a(a)
switch(b){case"profit_each_p":if(A.a1(a.h(0,r))){t=u.t
s=A.b([A.e(a.h(0,r))],t)
t=A.b([A.e(a.h(0,"placed"))],t)
t=A.D(A.m(s),A.m(t))}else t=null
break
default:t=A.o(a.h(0,b))
break}return t},
$S:55}
A.k9.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.ka.prototype={
$1(a){return A.e(u.b.a(a).b)>0},
$S:41}
A.kb.prototype={
$2(a,b){var t=u.b
t.a(a)
return B.c.u(A.e(t.a(b).b),A.e(a.b))},
$S:42}
A.k6.prototype={
$1(a){return B.a.Y(this.a,new A.k7(a))},
$S:8}
A.k7.prototype={
$1(a){u.P.a(a)
return J.n(a.h(0,"key"),this.a)&&J.n(a.h(0,"better"),!1)},
$S:1}
A.k4.prototype={
$1(a){return!J.n(u.b.a(a).a,"unknown")},
$S:41}
A.k5.prototype={
$2(a,b){var t=u.b
t.a(a)
return B.c.u(A.e(t.a(b).b),A.e(a.b))},
$S:42}
A.fP.prototype={
$1(a){return J.n(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.fX.prototype={
$1(a){var t,s=this.a
switch(s){case"feed":s=a
break
case"season":s=A.oP(a)
break
default:s=s==="shed"?"units":"parties"
s=A.bQ(this.b.h(0,s))
t=s.$ti
t=A.af(new A.C(s,t.i("t(h.E)").a(new A.fY(a)),t.i("C<h.E>")),u.P)
s=A.B(t==null?null:J.H(t,"name"))
break}return s},
$S:20}
A.fY.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.fV.prototype={
$2(a,b){var t,s,r,q
u.D.a(a)
u.b5.a(b)
t=u.t
s=A.b([],t)
for(r=J.a4(a);r.j();){q=b.$1(r.gm())
if(q!=null)s.push(q)}if(s.length===0)t=null
else{r=A.b([B.a.D(s,0,new A.fW(),u.S)],t)
t=A.b([s.length],t)
t=A.D(A.m(r),A.m(t))}return t},
$S:100}
A.fW.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.fQ.prototype={
$1(a){return A.o(u.P.a(a).h(0,"fcr_x100"))},
$S:15}
A.fR.prototype={
$1(a){return A.o(u.P.a(a).h(0,"death_x10"))},
$S:15}
A.fS.prototype={
$1(a){var t,s,r="profit_p"
u.P.a(a)
if(A.a1(a.h(0,r))){t=u.t
s=A.b([A.e(a.h(0,r))],t)
t=A.b([A.e(a.h(0,"placed"))],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
$S:15}
A.fT.prototype={
$1(a){return J.n(u.P.a(a).h(0,"enough"),!0)},
$S:1}
A.fZ.prototype={
$1(a){var t
u.P.a(a)
t=A.o(a.h(0,"profit_each_p"))
if(t==null){t=A.o(a.h(0,"fcr_x100"))
t=-(t==null?1073741824:t)}return t},
$S:29}
A.fU.prototype={
$2(a,b){var t="enough",s=u.P
s.a(a)
s.a(b)
if(!J.n(a.h(0,t),b.h(0,t)))s=J.n(a.h(0,t),!0)?-1:1
else{s=this.a
s=J.od(s.$1(b),s.$1(a))}return s},
$S:5}
A.fN.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a.a)},
$S:1}
A.fO.prototype={
$2(a,b){var t=u.B
t.a(a)
t.a(b)
return b.b>a.b?b:a},
$S:49}
A.fm.prototype={
$1(a){return J.n(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.fn.prototype={
$1(a){var t=u.P
return t.a(t.a(a).h(0,"figures"))},
$S:106}
A.fp.prototype={
$1(a){var t,s,r
u.hb.a(a)
t=J.Q(a)
if(t.gE(a))t=null
else{s=u.t
r=A.b([t.D(a,0,new A.fq(),u.S)],s)
s=A.b([t.gk(a)],s)
s=A.D(A.m(r),A.m(s))
t=s}return t},
$S:108}
A.fq.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.fo.prototype={
$1(a){return A.e(u.P.a(a).h(0,"age_days"))},
$S:29}
A.fx.prototype={
$2(a,b){return u.dG.a(a).ae(0,A.eX(A.e(b)))},
$S:71}
A.fy.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.fA.prototype={
$1(a){return u.F.a(a).c},
$S:21}
A.fB.prototype={
$1(a){return u.F.a(a).a},
$S:21}
A.fC.prototype={
$1(a){return u.F.a(a).b},
$S:21}
A.fE.prototype={
$1(a){return A.e(a)<0},
$S:16}
A.fF.prototype={
$2(a,b){var t,s,r,q
A.e(a)
A.e(b)
t=this.a
s=t.length
if(!(b>=0&&b<s))return A.j(t,b)
r=t[b]
if(!(a>=0&&a<s))return A.j(t,a)
q=B.c.u(r,t[a])
return q!==0?q:B.c.u(a,b)},
$S:3}
A.fz.prototype={
$2(a,b){var t=u.x
return B.e.u(t.a(a).a,t.a(b).a)},
$S:32}
A.fD.prototype={
$1(a){var t,s=this.b.h(0,a)
s.toString
t=u.t
s=A.b([this.a,A.aV(new A.ah(s,A.E(s).i("ah<2>")))],t)
t=A.b([1000],t)
return A.D(A.m(s),A.m(t))},
$S:10}
A.h_.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a.h(0,"batch_id"))},
$S:1}
A.h4.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.h1.prototype={
$1(a){return A.w(A.y(A.e(a)),null)},
$S:17}
A.h2.prototype={
$0(){var t,s,r,q,p=null,o=this.a,n=A.o(this.b.h(0,o.c)),m=this.c,l=A.o(m==null?p:m.h(0,o.c))
m=n==null
t=m||l==null?0:l-n
m=m?p:o.a.$1(n)
s=l==null?p:o.a.$1(l)
if(t===0)r=p
else{r=o.a
if(t>0){r=A.i(r.$1(t))+" \u09ac\u09c7\u09b6\u09bf"
q=A.i(o.a.$1(t))+" more"
r=$.a?r:q}else{q=-t
r=A.i(r.$1(q))+" \u0995\u09ae"
q=A.i(o.a.$1(q))+" less"
r=$.a?r:q}}return new A.dP([r,o.b,m,s])},
$S:83}
A.fK.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.fM.prototype={
$2(a,b){var t,s,r="owes_us_p",q=u.P
q.a(a)
q.a(b)
q=this.a
t=B.c.u(A.oi(q,a),A.oi(q,b))
if(t!==0)q=t
else{q=A.o(b.h(0,r))
if(q==null)q=0
s=A.o(a.h(0,r))
q=B.c.u(q,s==null?0:s)}return q},
$S:5}
A.fL.prototype={
$1(a){return A.f(a).length!==0},
$S:8}
A.hh.prototype={
$1(a){return B.e.u(A.f(u.P.a(a).h(0,"on")),this.a)>=0},
$S:1}
A.hi.prototype={
$1(a){return B.a.D(this.a,0,new A.hj(a),u.S)},
$S:10}
A.hj.prototype={
$2(a,b){return A.e(a)+A.on(u.P.a(b),this.a)},
$S:7}
A.hq.prototype={
$2(a,b){var t,s=u.P
s.a(a)
s.a(b)
s=a.h(0,"on")
s=A.i(s==null?"":s)
t=b.h(0,"on")
return B.e.u(s,A.i(t==null?"":t))},
$S:5}
A.hk.prototype={
$3$times(a,b,c){var t,s,r=this.a,q=-a,p=A.T(r,q-6),o=A.T(r,q)
q=A.om(this.b)
r=q.$ti
t=r.i("C<h.E>")
s=A.Y(new A.C(q,r.i("t(h.E)").a(new A.hl(p,o,b)),t),t.i("p.E"))
if(s.length<3)r=null
else{r=u.t
q=A.b([B.a.D(s,0,new A.hm(b),u.S),c],r)
r=A.b([s.length],r)
r=A.D(A.m(q),A.m(r))}return r},
$2(a,b){return this.$3$times(a,b,1)},
$S:96}
A.hl.prototype={
$1(a){var t
u.P.a(a)
t=A.f(a.h(0,"on"))
return B.e.u(t,this.a)>=0&&B.e.u(t,this.b)<=0&&A.on(a,this.c)>0},
$S:1}
A.hm.prototype={
$2(a,b){return A.e(a)+A.on(u.P.a(b),this.a)},
$S:7}
A.hn.prototype={
$2(a,b){var t=u.f
t.a(a)
t.a(b)
return B.c.u(A.e(a.h(0,"day")),A.e(b.h(0,"day")))},
$S:99}
A.ho.prototype={
$1(a){return A.e(u.f.a(a).h(0,"day"))<=this.a},
$S:22}
A.hp.prototype={
$1(a){return A.e(u.f.a(a).h(0,"day"))>this.a},
$S:22}
A.o0.prototype={
$2(a,b){var t=this.a,s=t.$ti
return new A.C(t,s.i("t(h.E)").a(new A.o1(this.b,a)),s.i("C<h.E>")).D(0,0,new A.o2(b),u.S)},
$S:23}
A.o1.prototype={
$1(a){return B.c.p(A.A(A.f(u.P.a(a).h(0,"on"))+"T00:00:00Z").L(A.A(this.a+"T00:00:00Z")).a,864e8)<=this.b},
$S:1}
A.o2.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.o_.prototype={
$0(){var t,s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=l.length
if(!(k<j))return A.j(l,k)
t=l[k]
if(k===j-1)s=t
else{++k
if(!(k<j))return A.j(l,k)
s=l[k]}l=m.c
k=t.a
j=l===k
r=t.b
if(!j){q=s.b
p=u.t
o=A.b([Math.abs(q-r),l-k],p)
p=A.b([s.a-k],p)
p=A.D(A.m(o),A.m(p))
r+=p*(q<r?-1:1)}n=m.d?m.e.$2(l,"feed_g"):0
k=null
if(!(n===0)){q=m.e
p=q.$2(l,"dead")
if(typeof p!=="number")return A.aw(p)
q=q.$2(l,"culled")
if(typeof q!=="number")return A.aw(q)
q=(m.f-p-q)*r
if(q>0){k=u.t
p=A.b([n,100],k)
k=A.b([q],k)
k=A.D(A.m(p),A.m(k))}}return new A.dW([l,k,r,null,j])},
$S:62}
A.k.prototype={
b3(a){var t,s,r,q
u.P.a(a)
t=this.as
A:{if(t==null){s=!0
break A}r=t.a
q=t.b
s=q.length<=0
if(s){s=a.h(0,r)!=null
break A}s=B.a.A(q,a.h(0,r))
break A}return s},
aq(){var t,s,r,q,p,o,n=this,m=A.b([],u.fy)
for(t=n.y,s=t.length,r=u.N,q=u.T,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
m.push(A.q(["value",o.b,"words",o.c,"icon",o.a],r,q))}t=A.b([],u.X)
for(s=n.Q,q=s.length,p=0;p<s.length;s.length===q||(0,A.G)(s),++p)t.push(s[p].aq())
return A.q(["key",n.a,"title",n.b,"kind",n.c,"must",n.d,"unit",n.e,"places",n.f,"icon",n.w,"hint",n.x,"choices",m,"of",n.z,"lines",t,"least",n.r],r,u.z)}}
A.L.prototype={
aq(){var t,s,r,q=this,p=A.b([],u.X)
for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)p.push(t[r].aq())
return A.q(["type",q.a,"can",q.b,"icon",q.c,"title",q.d,"words",q.e,"dated",q.w,"asks",p],u.N,u.z)}}
A.iv.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.iw.prototype={
$1(a){return this.a.h(0,A.f(a))!=null},
$S:8}
A.hE.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09c7 \u09ac\u09be \u0995\u09c0 \u09a2\u09c1\u0995\u09b2":"Who or what came in"
t=t?"\u0995\u09c0 \u098f\u09b8\u09c7\u099b\u09c7?":"What came?"
r=A.aP("visitor",A.b(["person","vehicle","trays"],u.s))
q=$.a
p=q?"\u09a8\u09be\u09ae \u09ac\u09be \u0997\u09be\u09a1\u09bc\u09bf\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0":"Name, or number of the vehicle"
o=q?"\u0986\u0997\u09c7 \u0985\u09a8\u09cd\u09af \u0996\u09be\u09ae\u09be\u09b0\u09c7 \u0997\u09bf\u09af\u09bc\u09c7\u099b\u09bf\u09b2?":"Was it at another farm before?"
n=q?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7?":"Was it disinfected?"
m=q?"\u0995\u09c7\u09a8 \u098f\u09b8\u09c7\u099b\u09c7":"What for"
l=q?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
q=q?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7":"Which shed"
return new A.L("visitor.save","daily","ui/users-three",s,k,A.b([new A.k("what",t,"pick",!0,"",0,0,k,k,r,k,B.b,k),new A.k("who",p,"text",!0,"",0,0,k,k,B.d,k,B.b,k),new A.k("other_farm",o,"yes",!1,"",0,0,k,k,B.d,k,B.b,k),new A.k("cleaned",n,"yes",!1,"",0,0,k,k,B.d,k,B.b,k),new A.k("why",m,"text",!1,"",0,0,k,l,B.d,k,B.b,k),new A.k("unit_id",q,"unit",!1,"",0,0,k,k,B.d,k,B.b,k)],u.M),!0,!0)},
$S:0}
A.hF.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list of the week"
t=t?"\u0998\u09c1\u09b0\u09c7 \u09a6\u09c7\u0996\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"Walk round and write"
r=A.b([],u.Q)
for(q=0;q<8;++q){p=B.dI[q]
r.push(new A.av(m,p,A.or(p)))}o=$.a
n=o?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1":"Which shed"
o=o?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09c1\u09b0\u09cb \u0996\u09be\u09ae\u09be\u09b0":"Empty means the whole farm"
o=A.b([new A.k("checks",t,"checks",!0,"",0,0,m,m,r,m,B.b,m),new A.k("unit_id",n,"unit",!1,"",0,0,m,o,B.d,m,B.b,m),A.as(1)],u.M)
return new A.L("safety.save","daily","ui/list-checks",s,$.a?"\u09af\u09be \u09a6\u09c7\u0996\u09c7\u09a8\u09a8\u09bf \u09a4\u09be \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8\u0964 \u0996\u09be\u09b2\u09bf \u0998\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0\u09c7 \u09a7\u09b0\u09be \u09b9\u09af\u09bc \u09a8\u09be\u0964":"Leave out what you did not look at. It does not count.",o,!0,!0)},
$S:0}
A.hG.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=null
u.P.a(a)
t=$.a
s=t?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be":"Keep apart"
t=t?"\u0995\u09c7\u09a8?":"Why?"
r=A.aP("isolate",A.b(["new","sick","suspect"],u.s))
q=$.a
p=q?"\u0995\u09be\u0995\u09c7":"Whom"
o=q?"\u0995\u09a4 \u09a4\u09be\u09b0\u09bf\u0996 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Until which day"
n=q?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09af\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09b2\u09c7\u09a8":"As long as the vet says"
m=q?"\u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Who was told"
q=q?"\u09b8\u09a8\u09cd\u09a6\u09c7\u09b9 \u09b9\u09b2\u09c7 \u0989\u09aa\u099c\u09c7\u09b2\u09be \u09aa\u09cd\u09b0\u09be\u09a3\u09bf\u09b8\u09ae\u09cd\u09aa\u09a6 \u0985\u09ab\u09bf\u09b8\u09c7 \u099c\u09be\u09a8\u09be\u09a8":"When in doubt tell the livestock office"
return new A.L("isolate.save","look","ui/lock-key",s,l,A.b([new A.k("why",t,"pick",!0,"",0,0,l,l,r,l,B.b,l),new A.k("about",p,"about",!0,"",0,0,l,l,B.d,l,B.b,l),new A.k("until",o,"ahead",!1,"",0,0,l,n,B.d,l,B.b,l),new A.k("told",m,"text",!1,"",0,0,l,q,B.d,l,B.b,l),A.as(1)],u.M),!0,!0)},
$S:0}
A.hR.prototype={
$1(a){var t,s,r,q,p,o,n,m,l="ui/lightning",k=null,j="minutes",i="number"
u.P.a(a)
t=$.a
s=t?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u099b\u09bf\u09b2 \u09a8\u09be":"Power cut"
r=t?"\u0995\u09a4\u0995\u09cd\u09b7\u09a3 \u099b\u09bf\u09b2 \u09a8\u09be":"For how long"
q=t?"\u09ae\u09bf\u09a8\u09bf\u099f":j
p=t?"\u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0 \u099a\u09b2\u09c7\u099b\u09c7":"The generator ran"
o=t?"\u09ae\u09bf\u09a8\u09bf\u099f":j
n=t?"\u09a1\u09bf\u099c\u09c7\u09b2 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"Diesel used"
m=t?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
t=t?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7":"Which shed"
return new A.L("power.save","daily",l,s,k,A.b([new A.k(j,r,i,!0,q,0,1,"ui/clock-counter-clockwise",k,B.d,k,B.b,k),new A.k("generator_min",p,i,!1,o,0,0,l,k,B.d,k,B.b,k),new A.k("diesel_ml",n,i,!1,m,3,0,"ui/drop",k,B.d,k,B.b,k),new A.k("unit_id",t,"unit",!1,"",0,0,k,k,B.d,k,B.b,k),A.as(1)],u.M),!0,!0)},
$S:0}
A.i1.prototype={
$1(a){var t,s,r,q,p,o,n=null,m="number"
u.P.a(a)
t=$.a
s=t?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u09ac\u09be\u09a4\u09be\u09b8":"Air of the shed"
r=t?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1":"Which shed"
q=t?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be":"Temperature"
p=t?"\u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be":"Humidity"
o=t?"\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be":"Ammonia"
t=t?"\u09ae\u09be\u09aa\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09a5\u09be\u0995\u09b2\u09c7":"When you have a meter"
return new A.L("air.save","daily","ui/wind",s,n,A.b([new A.k("unit_id",r,"unit",!0,"",0,0,n,n,B.d,n,B.b,n),new A.k("temp_c10",q,m,!1,"\xb0C",1,0,"ui/thermometer-simple",n,B.d,n,B.b,n),new A.k("humid",p,m,!1,"%",0,0,"ui/drop",n,B.d,n,B.b,n),new A.k("ammonia_x10",o,m,!1,"ppm",1,0,"ui/wind",t,B.d,n,B.b,n)],u.M),!0,!0)},
$S:0}
A.ic.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null,i="what"
u.P.a(a)
t=$.a
s=t?"\u0997\u09cb\u09ac\u09b0, \u09b2\u09bf\u099f\u09be\u09b0 \u0993 \u09ae\u09c3\u09a4\u09a6\u09c7\u09b9":"Dung, litter and the dead"
t=t?"\u0995\u09c0?":"What?"
r=u.s
q=A.aP("waste",A.b(["dung","litter","dead"],r))
p=$.a?"\u0995\u09c0 \u0995\u09b0\u09be \u09b9\u09b2\u09cb?":"What was done with it?"
r=A.aP("way",A.b(["buried","burnt","compost","biogas","field","sold","given"],r))
o=$.a
n=o?"\u0993\u099c\u09a8":"Weight"
m=o?"\u0995\u09c7\u099c\u09bf":"kg"
l=o?"\u0995\u09a4\u099f\u09bf":"How many"
k=o?"\u099f\u09bf":""
o=o?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7\u09b0":"From which shed"
o=A.b([new A.k(i,t,"pick",!0,"",0,0,j,j,q,j,B.b,j),new A.k("way",p,"pick",!0,"",0,0,j,j,r,j,B.b,j),new A.k("g",n,"number",!1,m,3,0,"farm/weigh",j,B.d,j,B.b,new A.x(i,["dung","litter"])),new A.k("count",l,"number",!1,k,0,0,"farm/heap",j,B.d,j,B.b,new A.x(i,["dead"])),new A.k("unit_id",o,"unit",!1,"",0,0,j,j,B.d,j,B.b,j),A.as(1)],u.M)
return new A.L("waste.save","daily","ui/recycle",s,$.a?'\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u0995\u09b0\u09b2\u09c7 \u099f\u09be\u0995\u09be\u099f\u09be "\u0985\u09a8\u09cd\u09af \u09ac\u09bf\u0995\u09cd\u09b0\u09bf"-\u09a4\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964':"Money for it is written under other sales.",o,!0,!0)},
$S:0}
A.ip.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k=null
u.P.a(a)
t=$.a
s=t?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09ae\u09a8\u09c7 \u09b9\u099a\u09cd\u099b\u09c7":"Something looks ill"
r=t?"\u0995\u09be\u09b0":"Who"
t=t?"\u0995\u09c0 \u09a6\u09c7\u0996\u099b\u09c7\u09a8?":"What do you see?"
q=A.b([],u.Q)
p=A.b([],u.s)
if(A.pX(a,B.D))B.a.B(p,B.dn)
if(A.pX(a,B.v))B.a.B(p,B.du)
o=p.length
n=0
for(;n<p.length;p.length===o||(0,A.G)(p),++n){m=p[n]
l=A.iF(m)
q.push(new A.av(A.u6(m),m,l))}p=$.a
o=p?"\u0995\u09ac\u09c7 \u09a5\u09c7\u0995\u09c7":"Since when"
l=p?"\u0995\u09a4\u099f\u09bf\u09b0":"How many"
p=p?"\u099f\u09bf":""
p=A.b([new A.k("about",r,"about",!0,"",0,0,k,k,B.d,k,B.b,k),new A.k("signs",t,"many",!0,"",0,0,k,k,q,k,B.b,k),new A.k("since",o,"day",!1,"",0,0,k,k,B.d,k,B.b,k),new A.k("count",l,"number",!1,p,0,0,"farm/heap",k,B.d,k,B.b,k),A.as(3)],u.M)
return new A.L("sick.save","daily","ui/stethoscope",s,$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09b0\u09cb\u0997\u09c7\u09b0 \u09a8\u09be\u09ae \u09ac\u09be \u0993\u09b7\u09c1\u09a7 \u09ac\u09b2\u09c7 \u09a8\u09be\u0964 \u098f\u0987 \u09b2\u09c7\u0996\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09aa\u09be\u09a0\u09be\u09a4\u09c7 \u09aa\u09be\u09b0\u09ac\u09c7\u09a8\u0964":"The app names no disease and no medicine. You can send this to your vet.",p,!0,!0)},
$S:0}
A.ir.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",e="Optional"
u.P.a(a)
t=$.a
s=t?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09a4\u09a6\u09a8\u09cd\u09a4":"Why it died"
r=t?"\u0995\u09be\u09b0":"Who"
q=t?"\u0995\u09c0 \u09a6\u09c7\u0996\u09be \u0997\u09c7\u099b\u09c7":"What was seen"
p=t?"\u0995\u09a4\u099f\u09bf":"How many"
o=t?"\u099f\u09bf":""
n=t?"\u0995\u09c0 \u09a8\u09ae\u09c1\u09a8\u09be":"Which sample"
m=t?f:e
l=t?"\u0995\u09cb\u09a8 \u09b2\u09cd\u09af\u09be\u09ac\u09c7":"Which laboratory"
k=t?f:e
j=t?"\u09aa\u09be\u09a0\u09be\u09a8\u09cb\u09b0 \u09a6\u09bf\u09a8":"Sent on"
i=t?"\u09b2\u09cd\u09af\u09be\u09ac\u09c7\u09b0 \u09ab\u09b2":"What the laboratory found"
h=t?"\u098f\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"When it comes"
t=t?"\u09ab\u09b2 \u0986\u09b8\u09be\u09b0 \u09a6\u09bf\u09a8":"Result came on"
return new A.L("inquiry.save","look","farm/vial",s,g,A.b([new A.k("about",r,"about",!0,"",0,0,g,g,B.d,g,B.b,g),new A.k("seen",q,"long",!0,"",0,0,g,g,B.d,g,B.b,g),new A.k("count",p,"number",!1,o,0,0,"farm/heap",g,B.d,g,B.b,g),new A.k("sample",n,"text",!1,"",0,0,g,m,B.d,g,B.b,g),new A.k("lab",l,"text",!1,"",0,0,g,k,B.d,g,B.b,g),new A.k("sent_on",j,"day",!1,"",0,0,g,g,B.d,g,B.b,g),new A.k("result",i,"long",!1,"",0,0,g,h,B.d,g,B.b,g),new A.k("result_on",t,"day",!1,"",0,0,g,g,B.d,g,B.b,new A.x("result",[]))],u.M),!0,!0)},
$S:0}
A.is.prototype={
$1(a){var t,s,r,q,p,o,n=null
u.P.a(a)
t=$.a
s=t?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6":"Advice of the vet"
r=t?"\u0995\u09c0 \u0995\u09b0\u09a4\u09c7 \u09b9\u09ac\u09c7":"What to do"
q=t?"\u0995\u09c7 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"Who said it"
p=t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
o=t?"\u0995\u09be\u09b0 \u099c\u09a8\u09cd\u09af":"For whom"
t=t?"\u0995\u09a4 \u09a4\u09be\u09b0\u09bf\u0996 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Until which day"
return new A.L("advice.save","treat","ui/stethoscope",s,n,A.b([new A.k("text",r,"long",!0,"",0,0,n,n,B.d,n,B.b,n),new A.k("by",q,"text",!1,"",0,0,n,p,B.d,n,B.b,n),new A.k("about",o,"about",!1,"",0,0,n,n,B.d,n,B.b,n),new A.k("until",t,"ahead",!1,"",0,0,n,n,B.d,n,B.b,n)],u.M),!0,!0)},
$S:0}
A.it.prototype={
$1(a){var t,s,r,q,p=null,o="medicine",n="text",m="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",l="Optional",k="number",j="days",i="ui/lock-key",h="item_id"
u.P.a(a)
t=$.a
s=t?"\u0993\u09b7\u09c1\u09a7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Medicine given"
r=A.b([new A.k("about",t?"\u0995\u09be\u0995\u09c7":"To whom","about",!0,"",0,0,p,p,B.d,p,B.b,p)],u.M)
B.a.B(r,A.pY(a,o,$.a?"\u0985\u09a8\u09c1\u09ae\u09cb\u09a6\u09bf\u09a4 \u09a4\u09be\u09b2\u09bf\u0995\u09be \u09a5\u09c7\u0995\u09c7":"From the approved list"))
r.push(new A.k(o,$.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09a8\u09be\u09ae":"Name of the medicine",n,!0,"",0,0,p,p,B.d,p,B.b,p))
t=$.a
q=t?"\u0995\u09c7\u09a8":"Why"
r.push(new A.k("reason",q,n,!1,"",0,0,p,t?m:l,B.d,p,B.b,p))
t=$.a
q=t?"\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u09af\u09c7\u09ad\u09be\u09ac\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b2\u09bf\u0996\u09c7\u099b\u09c7\u09a8":"Dose, as the vet wrote it"
r.push(new A.k("dose",q,n,!1,"",0,0,p,t?m:l,B.d,p,B.b,p))
t=$.a
q=t?"\u0995\u09be\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6\u09c7":"Advised by"
r.push(new A.k("advised_by",q,n,!1,"",0,0,p,t?m:l,B.d,p,B.b,p))
r.push(new A.k("antibiotic",$.a?"\u0985\u09cd\u09af\u09be\u09a8\u09cd\u099f\u09bf\u09ac\u09be\u09af\u09bc\u09cb\u099f\u09bf\u0995?":"Is it an antibiotic?","yes",!1,"",0,0,p,p,B.d,p,B.b,p))
r.push(new A.k("starts_on",$.a?"\u09b6\u09c1\u09b0\u09c1\u09b0 \u09a6\u09bf\u09a8":"First day","any",!0,"",0,0,p,p,B.d,p,B.b,p))
r.push(new A.k("last_dose_on",$.a?"\u09b6\u09c7\u09b7 \u09a1\u09cb\u099c\u09c7\u09b0 \u09a6\u09bf\u09a8":"Day of the last dose","any",!0,"",0,0,p,p,B.d,p,B.b,p))
t=$.a
q=t?"\u09ae\u09be\u0982\u09b8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No meat for"
r.push(new A.k("meat_days",q,k,!1,t?"\u09a6\u09bf\u09a8":j,0,0,i,p,B.d,p,B.b,p))
t=$.a
q=t?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No milk for"
r.push(new A.k("milk_days",q,k,!1,t?"\u09a6\u09bf\u09a8":j,0,0,i,p,B.d,p,B.b,p))
t=$.a
q=t?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No eggs for"
r.push(new A.k("egg_days",q,k,!1,t?"\u09a6\u09bf\u09a8":j,0,0,i,p,B.d,p,B.b,p))
t=$.a
q=t?"\u098f\u0987 \u09a6\u09bf\u09a8\u0997\u09c1\u09b2\u09cb \u0995\u09cb\u09a5\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Where these days are written"
r.push(new A.k("period_source",q,n,!1,"",0,0,p,t?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09b2\u09c7\u09ac\u09c7\u09b2 \u09ac\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae":"The label, or the name of the vet",B.d,p,B.b,p))
r.push(new A.k(h,$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09ae\u099c\u09c1\u09a6 \u09a5\u09c7\u0995\u09c7":"From your own store","item",!1,"",0,0,p,p,B.d,o,B.b,p))
t=$.a?"\u0995\u09a4\u099f\u09c1\u0995\u09c1 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"How much was used"
r.push(new A.k("used",t,"qty",!0,"",0,1,p,p,B.d,h,B.b,new A.x(h,[])))
return new A.L("treatment.save","treat","farm/syringe",s,$.a?"\u09b6\u09c7\u09b7 \u09a1\u09cb\u099c\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u09b2\u09c7\u09ac\u09c7\u09b2\u09c7 \u09a5\u09be\u0995\u09c7\u0964 \u099c\u09be\u09a8\u09be \u09a8\u09be \u09a5\u09be\u0995\u09b2\u09c7 \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8: \u09a4\u0996\u09a8 \u099c\u09be\u09a8\u09be \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7 \u09a5\u09be\u0995\u09ac\u09c7\u0964":"The label says for how many days nothing is sold. Leave it empty if you do not know: then sale is held until you do.",r,!0,!1)},
$S:0}
A.iu.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0986\u09b0\u09c7\u0995 \u09a1\u09cb\u099c \u09ae\u099c\u09c1\u09a6 \u09a5\u09c7\u0995\u09c7":"One more dose from the store"
r=t?"\u0995\u09cb\u09a8 \u0993\u09b7\u09c1\u09a7":"Which medicine"
t=t?"\u0995\u09a4\u099f\u09c1\u0995\u09c1":"How much"
return new A.L("treatment.use","treat","farm/syringe",s,q,A.b([new A.k("item_id",r,"item",!0,"",0,0,q,q,B.d,"medicine",B.b,q),new A.k("used",t,"qty",!0,"",0,1,q,q,B.d,"item_id",B.b,q)],u.M),!1,!0)},
$S:0}
A.hH.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=null,h="text"
u.P.a(a)
t=$.a
s=t?"\u099f\u09bf\u0995\u09be\u09b0 \u09a6\u09bf\u09a8 \u09ac\u09b8\u09be\u09a8\u09cb":"Plan a vaccine"
r=t?"\u0995\u09be\u0995\u09c7":"For whom"
q=t?"\u099f\u09bf\u0995\u09be\u09b0 \u09a8\u09be\u09ae":"Name of the vaccine"
p=t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8":"On which day"
o=t?"\u0995\u09c0\u09ad\u09be\u09ac\u09c7 \u09a6\u09bf\u09a4\u09c7 \u09b9\u09ac\u09c7":"How it is given"
n=t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
m=t?"\u0995\u09c7 \u098f\u0987 \u09a6\u09bf\u09a8 \u09a0\u09bf\u0995 \u0995\u09b0\u09c7\u099b\u09c7\u09a8":"Who set this day"
l=t?"\u09af\u09c7\u09ae\u09a8: \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae, \u09b2\u09c7\u09ac\u09c7\u09b2":"Such as the vet, the label"
k=t?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u09aa\u09b0 \u09aa\u09b0 \u0986\u09ac\u09be\u09b0":"Again after"
j=t?"\u09a6\u09bf\u09a8":"days"
t=t?"\u098f\u0995\u09ac\u09be\u09b0\u09c7\u09b0 \u09b9\u09b2\u09c7 \u0996\u09be\u09b2\u09bf":"Empty when it is once"
return new A.L("vaccine.save","vaccine.plan","farm/vial",s,i,A.b([new A.k("about",r,"about",!0,"",0,0,i,i,B.d,i,B.b,i),new A.k("name",q,h,!0,"",0,0,i,i,B.d,i,B.b,i),new A.k("due_on",p,"ahead",!0,"",0,0,i,i,B.d,i,B.b,i),new A.k("way",o,h,!1,"",0,0,i,n,B.d,i,B.b,i),new A.k("source",m,h,!0,"",0,0,i,l,B.d,i,B.b,i),new A.k("repeat_days",k,"number",!1,j,0,0,"ui/arrows-clockwise",t,B.d,i,B.b,i)],u.M),!0,!1)},
$S:0}
A.hI.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="farm/vial",e=null,d="number",c="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",b="Optional"
u.P.a(a)
t=$.a
s=t?"\u099f\u09bf\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Vaccine given"
r=t?"\u0995\u09a4\u099f\u09bf\u0995\u09c7":"To how many"
q=t?"\u099f\u09bf":""
p=t?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09ae\u099c\u09c1\u09a6 \u09a5\u09c7\u0995\u09c7":"From your own store"
o=t?"\u0995\u09af\u09bc\u099f\u09bf \u09ad\u09be\u09af\u09bc\u09be\u09b2":"Vials"
n=t?"\u099f\u09bf":""
m=t?"\u0996\u09b0\u099a":"Cost"
l=t?"\u099f\u09be\u0995\u09be":"taka"
k=t?"\u09ad\u09be\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a \u09a8\u09ae\u09cd\u09ac\u09b0":"Lot number on the vial"
j=t?c:b
i=t?"\u09ad\u09be\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6":"The vial is good until"
h=t?"\u09b8\u09be\u09b0\u09be \u09aa\u09a5 \u09a0\u09be\u09a8\u09cd\u09a1\u09be\u09af\u09bc \u099b\u09bf\u09b2?":"Was it cold all the way?"
g=t?"\u0995\u09c7 \u09a6\u09bf\u09b2\u09c7\u09a8":"Who gave it"
t=t?c:b
return new A.L("vaccine.give","daily",f,s,e,A.b([new A.k("count",r,d,!1,q,0,0,"farm/chick",e,B.d,e,B.b,e),new A.k("item_id",p,"item",!1,"",0,0,e,e,B.d,"vaccine",B.b,e),new A.k("vials",o,d,!1,n,0,0,f,e,B.d,e,B.b,e),new A.k("cost_p",m,d,!1,l,2,0,"ui/coins",e,B.d,e,B.b,new A.x("item_id",[null])),new A.k("lot_no",k,"text",!1,"",0,0,e,j,B.d,e,B.b,e),new A.k("expires_on",i,"any",!1,"",0,0,e,e,B.d,e,B.b,e),new A.k("cold",h,"yes",!1,"",0,0,e,e,B.d,e,B.b,e),new A.k("given_by",g,"text",!1,"",0,0,e,t,B.d,e,B.b,e)],u.M),!1,!0)},
$S:0}
A.hJ.prototype={
$1(a){var t,s,r=null
u.P.a(a)
t=$.a
s=t?"\u098f\u0987 \u099f\u09bf\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09ac\u09c7 \u09a8\u09be":"This one is left out"
return new A.L("vaccine.skip","vaccine.plan","ui/x",s,r,A.b([new A.k("reason",t?"\u0995\u09c7\u09a8":"Why","text",!0,"",0,3,r,r,B.d,r,B.b,r)],u.M),!1,!0)},
$S:0}
A.hK.prototype={
$1(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="what",c="text",b="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",a="Optional",a0="ui/lock-key"
u.P.a(a1)
t=$.a
s=t?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995 \u0993 \u0996\u09c1\u09b0 \u0995\u09be\u099f\u09be":"Worms and hooves"
t=t?"\u0995\u09c0?":"What?"
r=A.aP("care",A.b(["worms","hooves","other"],u.s))
q=$.a
p=q?"\u0995\u09cb\u09a8 \u0995\u09cb\u09a8 \u09aa\u09b6\u09c1":"Which animals"
o=q?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09a8\u09be\u09ae":"Name of the medicine"
n=q?"\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u09af\u09c7\u09ad\u09be\u09ac\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"Dose, as the vet said"
m=q?b:a
l=q?"\u0995\u09be\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6\u09c7":"Advised by"
k=q?b:a
j=q?"\u09ae\u09be\u0982\u09b8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No meat for"
i=q?"\u09a6\u09bf\u09a8":"days"
h=q?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No milk for"
g=q?"\u09a6\u09bf\u09a8":"days"
f=q?"\u098f\u0987 \u09a6\u09bf\u09a8\u0997\u09c1\u09b2\u09cb \u0995\u09cb\u09a5\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Where these days are written"
q=q?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09b2\u09c7\u09ac\u09c7\u09b2 \u09ac\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae":"The label, or the name of the vet"
return new A.L("herd.care","look","farm/cow",s,e,A.b([new A.k(d,t,"pick",!0,"",0,0,e,e,r,e,B.b,e),new A.k("animals",p,"animals",!0,"",0,0,e,e,B.d,e,B.b,e),new A.k("medicine",o,c,!0,"",0,0,e,e,B.d,e,B.b,new A.x(d,["worms"])),new A.k("dose",n,c,!1,"",0,0,e,m,B.d,e,B.b,new A.x(d,["worms"])),new A.k("advised_by",l,c,!1,"",0,0,e,k,B.d,e,B.b,new A.x(d,["worms"])),new A.k("meat_days",j,"number",!1,i,0,0,a0,e,B.d,e,B.b,new A.x(d,["worms"])),new A.k("milk_days",h,"number",!1,g,0,0,a0,e,B.d,e,B.b,new A.x(d,["worms"])),new A.k("period_source",f,c,!1,"",0,0,e,q,B.d,e,B.b,new A.x(d,["worms"])),A.as(1)],u.M),!1,!0)},
$S:0}
A.hL.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="kind"
u.P.a(a)
t=$.a
s=t?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"A thing in the store"
t=t?"\u0995\u09c0?":"What is it?"
r=A.aP("item",B.eR)
q=$.a
p=q?"\u09a8\u09be\u09ae":"Name"
o=q?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Maker"
n=q?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
m=q?"\u098f\u0995 \u09ac\u09b8\u09cd\u09a4\u09be\u09af\u09bc":"One bag holds"
l=q?"\u0995\u09c7\u099c\u09bf":"kg"
k=q?"\u098f\u0995 \u09ad\u09be\u09af\u09bc\u09be\u09b2\u09c7":"One vial holds"
j=q?"\u09a1\u09cb\u099c":"doses"
i=q?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09b2\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7":"Tell me below"
q=q?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be\u09af\u09bc \u09b0\u09be\u0996\u09a4\u09c7 \u09b9\u09af\u09bc?":"Must it be kept cold?"
return new A.L("item.save","buy","farm/feed-sack",s,h,A.b([new A.k(g,t,"pick",!0,"",0,0,h,h,r,h,B.b,h),new A.k("name",p,"text",!0,"",0,0,h,h,B.d,h,B.b,h),new A.k("maker",o,"text",!1,"",0,0,h,n,B.d,h,B.b,h),new A.k("pack",m,"number",!1,l,3,0,"farm/weigh",h,B.d,h,B.b,new A.x(g,["feed"])),new A.k("pack",k,"number",!1,j,0,0,"farm/vial",h,B.d,h,B.b,new A.x(g,["vaccine"])),new A.k("low_qty",i,"qty",!1,"",0,0,"ui/bell",h,B.d,g,B.b,h),new A.k("cold",q,"yes",!1,"",0,0,h,h,B.d,h,B.b,new A.x(g,["medicine","vaccine"]))],u.M),!0,!1)},
$S:0}
A.hM.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09c7\u09a8\u09be":"Bought"
r=t?"\u0995\u09c0 \u0995\u09bf\u09a8\u09b2\u09c7\u09a8":"What you bought"
q=t?"\u0995\u09a4\u099f\u09c1\u0995\u09c1":"How much"
p=A.a7("cost_p",t?"\u09ae\u09cb\u099f \u09a6\u09be\u09ae":"Price of all",j,!0)
o=t?"\u09a8\u0997\u09a6\u09c7 \u0995\u09bf\u09a8\u09b2\u09c7 \u09ae\u09cb\u099f \u0995\u09a4 \u09b9\u09a4\u09cb":"What all of it costs in cash"
o=A.a7("cash_p",o,t?"\u09ac\u09be\u0995\u09bf\u09a4\u09c7 \u0995\u09c7\u09a8\u09be\u09b0 \u0986\u09b8\u09b2 \u09a6\u09be\u09ae \u09ac\u09c7\u09b0 \u09b9\u09ac\u09c7":"Shows what buying on credit really costs",!1)
n=t?"\u0995\u09a4 \u09a6\u09bf\u09a8\u09c7 \u09b6\u09cb\u09a7":"To be paid within"
m=t?"\u09a6\u09bf\u09a8":"days"
l=t?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6":"Good until"
k=t?"\u09ac\u09cd\u09af\u09be\u099a \u09a8\u09ae\u09cd\u09ac\u09b0":"Lot number"
t=t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
return new A.L("stock.buy","buy","ui/truck",s,j,A.b([new A.k("item_id",r,"item",!0,"",0,0,j,j,B.d,j,B.b,j),new A.k("qty",q,"qty",!0,"",0,1,j,j,B.d,"item_id",B.b,j),p,new A.k("pay","","pay",!1,"",0,0,j,j,B.d,"cost_p",B.b,j),o,new A.k("credit_days",n,"number",!1,m,0,0,"ui/calendar-blank",j,B.d,j,B.b,new A.x("cash_p",[])),new A.k("expires_on",l,"ahead",!1,"",0,0,j,j,B.d,j,B.b,j),new A.k("lot_no",k,"text",!1,"",0,0,j,t,B.d,j,B.b,j)],u.M),!1,!0)},
$S:0}
A.hN.prototype={
$1(a){var t,s,r,q,p=null
u.P.a(a)
t=$.a
s=t?"\u09ae\u099c\u09c1\u09a6 \u0997\u09c1\u09a8\u09c7 \u09a6\u09c7\u0996\u09be":"Count the store"
r=t?"\u0995\u09cb\u09a8 \u099c\u09bf\u09a8\u09bf\u09b8":"Which thing"
q=t?"\u09b8\u09a4\u09cd\u09af\u09bf \u0995\u09a4 \u0986\u099b\u09c7":"What is really there"
t=t?"\u09a8\u09be \u09ae\u09bf\u09b2\u09b2\u09c7 \u0995\u09c7\u09a8?":"If it differs, why?"
return new A.L("stock.count","buy","ui/scales",s,p,A.b([new A.k("item_id",r,"item",!0,"",0,0,p,p,B.d,p,B.b,p),new A.k("counted",q,"qty",!0,"",0,0,p,p,B.d,"item_id",B.b,p),new A.k("why",t,"pick",!1,"",0,0,p,p,A.aP("why",A.b(["wet","rats","torn","expired","wrong","unknown"],u.s)),p,B.b,p),A.as(1)],u.M),!1,!0)},
$S:0}
A.hO.prototype={
$1(a){var t,s,r,q,p=null
u.P.a(a)
t=$.a
s=t?"\u09ae\u09bf\u09b6\u09cd\u09b0\u09a3\u09c7\u09b0 \u09b0\u09c7\u09b8\u09bf\u09aa\u09bf":"Recipe of a mix"
r=t?"\u09a8\u09be\u09ae":"Name"
q=t?"\u0995\u09cb\u09a8 \u0996\u09be\u09a6\u09cd\u09af \u09a4\u09c8\u09b0\u09bf \u09b9\u09af\u09bc":"Which feed it makes"
t=t?"\u0989\u09aa\u0995\u09b0\u09a3":"Ingredients"
return new A.L("recipe.save","buy","ui/list-checks",s,p,A.b([new A.k("name",r,"text",!0,"",0,0,p,p,B.d,p,B.b,p),new A.k("item_id",q,"item",!0,"",0,0,p,p,B.d,"feed",B.b,p),new A.k("lines",t,"lines",!0,"",0,0,p,p,B.d,p,A.q_(),p)],u.M),!0,!1)},
$S:0}
A.hP.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u0996\u09be\u09a6\u09cd\u09af \u09ae\u09c7\u09b6\u09be\u09a8\u09cb":"Mix feed"
r=t?"\u0995\u09cb\u09a8 \u0996\u09be\u09a6\u09cd\u09af \u09a4\u09c8\u09b0\u09bf \u09b9\u09b2\u09cb":"Which feed was made"
q=t?"\u0995\u09c0 \u0995\u09c0 \u0997\u09c7\u09b2":"What went in"
p=A.q_()
o=t?"\u09a4\u09c8\u09b0\u09bf \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"What came out"
n=t?"\u0995\u09c7\u099c\u09bf":"kg"
return new A.L("feed.mix","buy","farm/feed-sack",s,m,A.b([new A.k("item_id",r,"item",!0,"",0,0,m,m,B.d,"feed",B.b,m),new A.k("lines",q,"lines",!0,"",0,0,m,m,B.d,m,p,m),new A.k("made_g",o,"number",!0,n,3,1,"farm/weigh",m,B.d,m,B.b,m),A.a7("extra_p",t?"\u09ae\u09c7\u09b6\u09be\u09a8\u09cb\u09b0 \u09ae\u099c\u09c1\u09b0\u09bf":"Paid for the mixing",m,!1),A.bj()],u.M),!1,!0)},
$S:0}
A.hQ.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u0989\u09aa\u0995\u09b0\u09a3\u09c7\u09b0 \u09aa\u09c1\u09b7\u09cd\u099f\u09bf\u09ae\u09be\u09a8":"What an ingredient holds"
r=A.b([new A.k("item_id",t?"\u0995\u09cb\u09a8 \u0989\u09aa\u0995\u09b0\u09a3":"Which ingredient","item",!0,"",0,0,m,m,B.d,"feed",B.b,m)],u.M)
B.a.B(r,A.pY(a,"nutrient",$.a?"\u0985\u09a8\u09c1\u09ae\u09cb\u09a6\u09bf\u09a4 \u09a4\u09be\u09b2\u09bf\u0995\u09be \u09a5\u09c7\u0995\u09c7":"From the approved list"))
for(q=0;q<8;++q){p=B.o[q]
t=A.iE(p)
o=p==="energy"
n=o?"":"%"
o=o?0:2
r.push(new A.k("values."+p,t,"number",!1,n,o,0,"farm/vial",m,B.d,m,B.b,m))}t=$.a
o=t?"\u09ae\u09bf\u09b6\u09cd\u09b0\u09a3\u09c7 \u09b8\u09b0\u09cd\u09ac\u09cb\u099a\u09cd\u099a \u0995\u09a4 \u09ad\u09be\u0997":"At most of the mix"
r.push(new A.k("most_x10",o,"number",!1,"%",1,0,"ui/warning",t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional",B.d,m,B.b,m))
t=$.a
o=t?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Where it is written"
r.push(new A.k("source",o,"text",!0,"",0,0,m,t?"\u09af\u09c7\u09ae\u09a8: \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae, \u09b2\u09c7\u09ac\u09c7\u09b2":"Such as the vet, the label",B.d,m,B.b,m))
return new A.L("nutrient.save","buy","ui/chart-line-up",s,$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09a8\u09bf\u099c\u09c7 \u09a5\u09c7\u0995\u09c7 \u0995\u09cb\u09a8\u09cb \u09ae\u09be\u09a8 \u099c\u09be\u09a8\u09c7 \u09a8\u09be\u0964 \u09aa\u09cd\u09af\u09be\u0995\u09c7\u099f, \u09b2\u09cd\u09af\u09be\u09ac \u09ac\u09be \u09ac\u09bf\u09b6\u09c7\u09b7\u099c\u09cd\u099e\u09c7\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09ae\u09be\u09a8 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"The app knows no values by itself. Write those of the bag, a laboratory or an expert.",r,!0,!1)},
$S:0}
A.hS.prototype={
$1(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c="text",b="number",a="\u0995\u09c7\u099c\u09bf",a0="kg"
u.P.a(a1)
t=$.a
s=t?"\u0997\u09b0\u09c1\u09b0 \u0996\u09be\u09a6\u09cd\u09af\u09a4\u09be\u09b2\u09bf\u0995\u09be":"Ration"
r=t?"\u09a8\u09be\u09ae":"Name"
t=t?"\u0995\u09be\u09a6\u09c7\u09b0 \u099c\u09a8\u09cd\u09af?":"For whom?"
q=A.aP("ration",A.b(["milking","dry","heifer","calf","fattening","bull"],u.s))
p=$.a
o=p?"\u0995\u09c0 \u0995\u09c0 \u0996\u09be\u09ac\u09c7":"What they eat"
n=p?"\u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a8\u09be\u09ae":"Name of the feed"
m=p?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u0995\u09cb\u09a8\u099f\u09bf":"Which one in the store"
l=p?"\u09aa\u09cd\u09b0\u09a4\u09bf \u09e7\u09e6\u09e6 \u0995\u09c7\u099c\u09bf \u0993\u099c\u09a8\u09c7":"For each 100 kg of weight"
k=p?a:a0
j=p?"\u09aa\u09cd\u09b0\u09a4\u09bf \u09b2\u09bf\u099f\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7":"For each litre of milk"
i=p?a:a0
h=p?"\u09b8\u09ac\u09be\u0987\u0995\u09c7 \u09b8\u09ae\u09be\u09a8":"The same for each"
g=p?a:a0
f=p?"\u0997\u09be\u09ad\u09bf\u09a8 \u09b9\u09b2\u09c7 \u09ac\u09be\u09a1\u09bc\u09a4\u09bf":"More when pregnant"
p=p?a:a0
e=u.M
p=A.b([new A.k("name",n,c,!0,"",0,0,d,d,B.d,d,B.b,d),new A.k("item_id",m,"item",!1,"",0,0,d,d,B.d,"feed",B.b,d),new A.k("per_100kg_g",l,b,!1,k,3,0,"farm/weigh",d,B.d,d,B.b,d),new A.k("per_litre_g",j,b,!1,i,3,0,"farm/milk-can",d,B.d,d,B.b,d),new A.k("fixed_g",h,b,!1,g,3,0,"farm/feed-sack",d,B.d,d,B.b,d),new A.k("pregnant_g",f,b,!1,p,3,0,"farm/calf",d,B.d,d,B.b,d)],e)
n=$.a
m=n?"\u09b8\u0995\u09be\u09b2\u09c7 \u0995\u09a4 \u09ad\u09be\u0997":"Part in the morning"
l=n?"\u0995\u09c7 \u09a0\u09bf\u0995 \u0995\u09b0\u09c7 \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8":"Who set it"
n=n?"\u09af\u09c7\u09ae\u09a8: \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae, \u09b2\u09c7\u09ac\u09c7\u09b2":"Such as the vet, the label"
return new A.L("ration.save","buy","farm/hay",s,d,A.b([new A.k("name",r,c,!0,"",0,0,d,d,B.d,d,B.b,d),new A.k("for",t,"pick",!0,"",0,0,d,d,q,d,B.b,d),new A.k("lines",o,"lines",!0,"",0,0,d,d,B.d,d,p,d),new A.k("morning",m,b,!1,"%",0,0,"ui/sun",d,B.d,d,B.b,d),new A.k("source",l,c,!0,"",0,0,d,n,B.d,d,B.b,d)],e),!0,!1)},
$S:0}
A.hT.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k=null
u.P.a(a)
t=$.a
s=t?"\u0998\u09be\u09b8\u09c7\u09b0 \u099c\u09ae\u09bf":"Field of grass"
r=t?"\u099c\u09ae\u09bf\u09b0 \u09a8\u09be\u09ae":"Name of the field"
q=t?"\u0995\u09c0 \u0998\u09be\u09b8":"Which grass"
p=t?"\u0995\u09a4 \u09b6\u09a4\u0995":"Size"
o=t?"\u09b6\u09a4\u0995":"decimals"
n=t?"\u0995\u09be\u099f\u09b2\u09c7 \u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u0995\u09cb\u09a8\u099f\u09bf\u09a4\u09c7 \u09af\u09be\u09ac\u09c7":"Into which thing of the store"
m=t?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u09aa\u09b0 \u09aa\u09b0 \u0995\u09be\u099f\u09be":"Cut every"
l=t?"\u09a6\u09bf\u09a8":"days"
t=t?"\u09aa\u09b0\u09c7\u09b0 \u0995\u09be\u099f\u09be\u09b0 \u09a6\u09bf\u09a8":"Next cut"
return new A.L("plot.save","buy","farm/grass",s,k,A.b([new A.k("name",r,"text",!0,"",0,0,k,k,B.d,k,B.b,k),new A.k("crop",q,"text",!0,"",0,0,k,k,B.d,k,B.b,k),new A.k("area_x100",p,"number",!1,o,2,0,"ui/map-trifold",k,B.d,k,B.b,k),new A.k("item_id",n,"item",!1,"",0,0,k,k,B.d,"feed",B.b,k),new A.k("cut_days",m,"number",!1,l,0,0,"ui/arrows-clockwise",k,B.d,k,B.b,k),new A.k("until",t,"ahead",!1,"",0,0,k,k,B.d,k,B.b,k)],u.M),!0,!1)},
$S:0}
A.hU.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be":"Grass cut"
r=t?"\u0995\u09a4 \u0998\u09be\u09b8 \u09b9\u09b2\u09cb":"How much it gave"
return new A.L("plot.cut","daily","farm/grass",s,q,A.b([new A.k("g",r,"number",!0,t?"\u0995\u09c7\u099c\u09bf":"kg",3,1,"farm/weigh",q,B.d,q,B.b,q)],u.M),!1,!0)},
$S:0}
A.hV.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b8\u09be\u0987\u09b2\u09c7\u099c":"Silage"
r=t?"\u09a8\u09be\u09ae":"Name"
q=t?"\u0995\u09a4 \u0995\u09c7\u099c\u09bf":"How much"
p=t?"\u0995\u09c7\u099c\u09bf":"kg"
o=t?"\u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8":"Open it on"
n=t?"\u0996\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Opened on"
t=t?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u0995\u09cb\u09a8\u099f\u09bf":"Which thing of the store"
return new A.L("silage.save","buy","farm/silage",s,m,A.b([new A.k("name",r,"text",!0,"",0,0,m,m,B.d,m,B.b,m),new A.k("g",q,"number",!0,p,3,1,"farm/weigh",m,B.d,m,B.b,m),new A.k("until",o,"any",!0,"",0,0,m,m,B.d,m,B.b,m),new A.k("opened_on",n,"day",!1,"",0,0,m,m,B.d,m,B.b,m),new A.k("item_id",t,"item",!1,"",0,0,m,m,B.d,"feed",B.b,m)],u.M),!0,!0)},
$S:0}
A.hW.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=null,k="item_id"
u.P.a(a)
t=$.a
s=t?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Order"
r=t?"\u0995\u09be\u09b0 \u0995\u09be\u099b\u09c7":"From whom"
q=t?"\u0995\u09c0 \u0995\u09c0 \u09b2\u09be\u0997\u09ac\u09c7":"What you need"
p=t?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing of the store"
o=t?"\u0995\u09a4 \u099a\u09be\u0987":"How much"
n=t?"\u0995\u09a4 \u098f\u09b8\u09c7\u099b\u09c7":"How much came"
t=t?"\u098f\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"When it comes"
m=u.M
t=A.b([new A.k(k,p,"item",!0,"",0,0,l,l,B.d,l,B.b,l),new A.k("qty",o,"qty",!0,"",0,1,l,l,B.d,k,B.b,l),new A.k("got",n,"qty",!1,"",0,0,l,t,B.d,k,B.b,l)],m)
p=$.a?"\u0995\u09ac\u09c7 \u0986\u09b8\u09be\u09b0 \u0995\u09a5\u09be":"To come on"
return new A.L("order.save","buy","ui/truck",s,l,A.b([new A.k("party_id",r,"party",!1,"",0,0,l,l,B.d,"dealer",B.b,l),new A.k("lines",q,"lines",!0,"",0,0,l,l,B.d,l,t,l),new A.k("until",p,"ahead",!1,"",0,0,l,l,B.d,l,B.b,l),A.as(1)],m),!0,!0)},
$S:0}
A.hX.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=null,h="How much"
u.P.a(a)
t=$.a
s=t?"\u098b\u09a3 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"A loan"
r=t?"\u0995\u09c7 \u09a7\u09be\u09b0 \u09a6\u09bf\u09b2\u09c7\u09a8":"Who lent it"
q=A.a7("amount_p",t?"\u0995\u09a4 \u099f\u09be\u0995\u09be":h,i,!0)
p=t?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0 \u098b\u09a3?":"From before the app?"
t=t?"\u09b9\u09cd\u09af\u09be\u0981 \u09b9\u09b2\u09c7 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u09ac\u09be\u09a1\u09bc\u09ac\u09c7 \u09a8\u09be":"Then no money comes in now"
o=A.bj()
n=A.bj()
m=$.a
l=m?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf":"Instalments"
k=m?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8":"Which day"
j=u.M
return new A.L("loan.save","see.money","ui/bank",s,i,A.b([new A.k("party_id",r,"party",!0,"",0,0,i,i,B.d,"lender",B.b,i),q,new A.k("before",p,"yes",!1,"",0,0,i,t,B.d,i,B.b,i),new A.k("account",o.b,"pick",!1,"",0,0,i,i,n.y,i,B.b,new A.x("before",[null,!1])),new A.k("dues",l,"lines",!1,"",0,0,i,i,B.d,i,A.b([new A.k("on",k,"any",!0,"",0,0,i,i,B.d,i,B.b,i),A.a7("p",m?"\u0995\u09a4 \u099f\u09be\u0995\u09be":h,i,!0)],j),i),A.as(1)],j),!0,!0)},
$S:0}
A.hY.prototype={
$1(a){var t,s,r
u.P.a(a)
t=$.a
s=t?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Pay an instalment"
r=A.a7("amount_p",t?"\u09ae\u09cb\u099f \u09a6\u09bf\u09b2\u09c7\u09a8":"Paid altogether",null,!0)
return new A.L("loan.pay","see.money","ui/bank",s,null,A.b([r,A.a7("interest_p",t?"\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09b8\u09c1\u09a6":"Interest in it",null,!1),A.bj()],u.M),!1,!0)},
$S:0}
A.hZ.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null
u.P.a(a)
t=$.a
s=t?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09ac\u09be \u09b6\u09c7\u09a1":"Machine or shed"
t=t?"\u0995\u09c0?":"What is it?"
r=A.aP("machine",A.b(["machine","building","vehicle","other"],u.s))
q=$.a
p=q?"\u09a8\u09be\u09ae":"Name"
o=A.a7("price_p",q?"\u09a6\u09be\u09ae":"Price",j,!0)
n=q?"\u0995\u09a4 \u09ae\u09be\u09b8 \u099f\u09bf\u0995\u09ac\u09c7":"It lasts for"
m=q?"\u09ae\u09be\u09b8":"months"
l=A.a7("end_p",q?"\u09b6\u09c7\u09b7\u09c7 \u0995\u09a4 \u09a6\u09be\u09ae\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7":"What it brings at the end",j,!1)
k=q?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7 \u0995\u09c7\u09a8\u09be?":"Bought before the app?"
q=q?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u0986\u099b\u09c7":"Where it stands"
q=A.b([new A.k("what",t,"pick",!0,"",0,0,j,j,r,j,B.b,j),new A.k("name",p,"text",!0,"",0,0,j,j,B.d,j,B.b,j),o,new A.k("months",n,"number",!0,m,0,1,"ui/calendar-blank",j,B.d,j,B.b,j),l,new A.k("before",k,"yes",!1,"",0,0,j,j,B.d,j,B.b,j),new A.k("pay","","pay",!1,"",0,0,j,j,B.d,"price_p",B.b,new A.x("before",[null,!1])),new A.k("unit_id",q,"unit",!1,"",0,0,j,j,B.d,j,B.b,j)],u.M)
return new A.L("machine.save","see.money","farm/fan",s,$.a?"\u09a6\u09be\u09ae\u099f\u09bf \u098f\u0995 \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09b9\u09ac\u09c7 \u09a8\u09be, \u09ae\u09be\u09b8\u09c7 \u09ae\u09be\u09b8\u09c7 \u09ad\u09be\u0997 \u09b9\u09af\u09bc\u09c7 \u0996\u09b0\u099a\u09c7 \u0986\u09b8\u09ac\u09c7\u0964":"Its price is no cost of one day. It is spread over the months.",q,!0,!0)},
$S:0}
A.i_.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0":"Partner"
r=t?"\u09a8\u09be\u09ae":"Name"
t=t?"\u09b2\u09be\u09ad\u09c7\u09b0 \u09ad\u09be\u0997":"Share of the profit"
return new A.L("partner.save","farm.manage","ui/handshake",s,q,A.b([new A.k("name",r,"text",!0,"",0,0,q,q,B.d,q,B.b,q),new A.k("share_x100",t,"number",!0,"%",2,0,"ui/chart-line-up",q,B.d,q,B.b,q)],u.M),!0,!1)},
$S:0}
A.i0.prototype={
$1(a){var t,s,r,q,p=null
u.P.a(a)
t=$.a
s=t?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0\u09c7\u09b0 \u099f\u09be\u0995\u09be":"Money of the partner"
r=t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
q=A.aO("in",t?"\u09ae\u09c2\u09b2\u09a7\u09a8 \u09a6\u09bf\u09b2\u09c7\u09a8":"Put in",p)
q=A.b([q,A.aO("out",t?"\u09a4\u09c1\u09b2\u09b2\u09c7\u09a8":"Took out",p)],u.Q)
return new A.L("partner.move","farm.manage","ui/handshake",s,p,A.b([new A.k("way",r,"pick",!0,"",0,0,p,p,q,p,B.b,p),A.a7("amount_p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",p,!0),A.bj()],u.M),!1,!0)},
$S:0}
A.i2.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a?"\u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7\u09c7 \u099f\u09be\u0995\u09be \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Count at the end of the day"
s=A.bj()
r=A.bj()
return new A.L("purse.count","see.money","ui/coins",t,q,A.b([new A.k("account",s.b,"pick",!0,"",0,0,q,q,r.y,q,B.b,q),A.a7("counted_p",$.a?"\u09b8\u09a4\u09cd\u09af\u09bf \u0995\u09a4 \u0986\u099b\u09c7":"What is really there",q,!0),A.as(1)],u.M),!1,!0)},
$S:0}
A.i3.prototype={
$1(a){var t,s,r,q,p,o=null,n="amount_p"
u.P.a(a)
t=$.a
s=t?"\u0985\u09a8\u09cd\u09af \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Other sale"
t=t?"\u0995\u09c0 \u09ac\u09c7\u099a\u09b2\u09c7\u09a8?":"What did you sell?"
r=A.aP("sale",A.b(["dung","litter","bags","grass","other"],u.s))
q=$.a
p=A.a7(n,q?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"For how much",o,!0)
q=q?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"Of which batch"
return new A.L("other.sell","sell","ui/hand-coins",s,o,A.b([new A.k("what",t,"pick",!0,"",0,0,o,o,r,o,B.b,o),p,new A.k("pay","","pay",!1,"",0,0,o,o,B.d,n,B.b,o),new A.k("batch_id",q,"batch",!1,"",0,0,o,o,B.d,o,B.b,o),A.as(1)],u.M),!1,!0)},
$S:0}
A.i4.prototype={
$1(a){var t,s,r,q,p,o=null
u.P.a(a)
t=$.a
s=t?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Money of a debt"
r=t?"\u0995\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7":"With whom"
q=t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
p=A.aO("receive",t?"\u099f\u09be\u0995\u09be \u09aa\u09c7\u09b2\u09be\u09ae":"Got money",o)
p=A.b([p,A.aO("give",t?"\u099f\u09be\u0995\u09be \u09a6\u09bf\u09b2\u09be\u09ae":"Gave money",o)],u.Q)
return new A.L("debt.pay","expense","ui/coins",s,o,A.b([new A.k("party_id",r,"party",!0,"",0,0,o,o,B.d,o,B.b,o),new A.k("way",q,"pick",!0,"",0,0,o,o,p,o,B.b,o),A.a7("amount_p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",o,!0),A.bj()],u.M),!1,!0)},
$S:0}
A.i5.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u09aa\u09be\u0993\u09a8\u09be \u09a6\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u09a8\u09be \u0995\u09be\u099f\u09be":"Set one debt against the other"
r=t?"\u0995\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7":"With whom"
r=A.b([new A.k("party_id",r,"party",!0,"",0,0,q,q,B.d,q,B.b,q),A.a7("amount_p",t?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",q,!0)],u.M)
return new A.L("debt.offset","expense","ui/arrows-clockwise",s,$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u09ae\u09c1\u09b0\u0997\u09bf \u09a8\u09bf\u09b2\u09c7 \u09a4\u09be\u09b0 \u09a6\u09be\u09ae \u09a6\u09bf\u09af\u09bc\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09ac\u09be\u0995\u09bf \u09b6\u09cb\u09a7 \u09b9\u09af\u09bc\u0964 \u09b9\u09be\u09a4\u09c7 \u099f\u09be\u0995\u09be \u0986\u09b8\u09c7 \u09a8\u09be\u0964":"When the dealer takes birds, their price pays for the feed. No money changes hands.",r,!1,!0)},
$S:0}
A.i6.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b0\u09cb\u099c\u0995\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"House with daily milk"
r=t?"\u0995\u09be\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"Whose house"
q=t?"\u09b8\u0995\u09be\u09b2\u09c7":"In the morning"
p=t?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
o=t?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7":"In the evening"
n=t?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return new A.L("customer.save","sell","farm/milk-can",s,m,A.b([new A.k("party_id",r,"party",!0,"",0,0,m,m,B.d,"buyer",B.b,m),new A.k("am_ml",q,"number",!0,p,3,0,"ui/sun",m,B.d,m,B.b,m),new A.k("pm_ml",o,"number",!0,n,3,0,"ui/moon-stars",m,B.d,m,B.b,m),A.a7("price_p",t?"\u09b2\u09bf\u099f\u09be\u09b0\u09c7\u09b0 \u09a6\u09be\u09ae":"Price of a litre",m,!0)],u.M),!0,!1)},
$S:0}
A.i7.prototype={
$1(a){var t,s,r,q,p,o=null
u.P.a(a)
t=$.a
s=t?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae \u0993 \u09a8\u09bf\u099c\u09c7\u09b0 \u0996\u09be\u0993\u09af\u09bc\u09be":"Family work and own use"
t=t?"\u0995\u09c0?":"What?"
r=A.aP("own",A.b(["labour","eggs","milk","birds","other"],u.s))
q=$.a
p=A.a7("amount_p",q?"\u09a6\u09be\u09ae \u0995\u09a4 \u09a7\u09b0\u09ac\u09c7\u09a8":"What it is worth",o,!0)
q=q?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"Of which batch"
q=A.b([new A.k("what",t,"pick",!0,"",0,0,o,o,r,o,B.b,o),p,new A.k("batch_id",q,"batch",!1,"",0,0,o,o,B.d,o,B.b,o),A.as(1)],u.M)
return new A.L("own.save","expense","ui/house-line",s,$.a?"\u098f\u09a4\u09c7 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u0995\u09ae\u09c7 \u09a8\u09be\u0964 \u09b2\u09be\u09ad \u09a6\u09c1\u0987\u09ad\u09be\u09ac\u09c7 \u09a6\u09c7\u0996\u09be\u09ac\u09c7: \u098f\u099f\u09be \u09a7\u09b0\u09c7 \u0986\u09b0 \u09a8\u09be \u09a7\u09b0\u09c7\u0964":"No money moves. The profit is shown both with and without it.",q,!0,!0)},
$S:0}
A.i8.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b8\u0999\u09cd\u0997\u09c7 \u099a\u09c1\u0995\u09cd\u09a4\u09bf":"Contract with a company"
r=t?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a":"Which batch"
q=t?"\u0995\u09cb\u09a8 \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Which company"
p=A.a7("fee_p",t?"\u09aa\u09cd\u09b0\u09a4\u09bf \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Fee for each kilogram",g,!0)
o=t?"\u09ac\u09cb\u09a8\u09be\u09b8 \u0993 \u0995\u09be\u099f\u09be\u09b0 \u09a8\u09bf\u09af\u09bc\u09ae":"Rules for a bonus or a cut"
n=t?"\u099a\u09c1\u0995\u09cd\u09a4\u09bf\u09b0 \u0995\u09be\u0997\u099c\u09c7 \u09af\u09c7\u09ae\u09a8 \u0986\u099b\u09c7":"As the paper of the contract says"
m=t?"\u0995\u09c0 \u09a6\u09c7\u0996\u09c7?":"By what?"
l=A.aO("fcr","FCR",g)
k=u.Q
l=A.b([l,A.aO("death",t?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b9\u09be\u09b0":"Deaths",g)],k)
t=$.a
j=t?"\u0995\u0996\u09a8?":"When?"
i=A.aO("under",t?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09b9\u09b2\u09c7 \u09ac\u09cb\u09a8\u09be\u09b8":"Under this: a bonus",g)
k=A.b([i,A.aO("over",t?"\u098f\u09b0 \u09ac\u09c7\u09b6\u09bf \u09b9\u09b2\u09c7 \u0995\u09be\u099f\u09be":"Over this: a cut",g)],k)
t=$.a
i=t?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1":"Deaths"
h=u.M
h=A.b([new A.k("batch_id",r,"batch",!0,"",0,0,g,g,B.d,g,B.b,g),new A.k("party_id",q,"party",!0,"",0,0,g,g,B.d,"company",B.b,g),p,new A.k("steps",o,"lines",!1,"",0,0,g,n,B.d,g,A.b([new A.k("what",m,"pick",!0,"",0,0,g,g,l,g,B.b,g),new A.k("way",j,"pick",!0,"",0,0,g,g,k,g,B.b,g),new A.k("at_fcr","FCR","number",!0,"",2,1,g,g,B.d,g,B.b,B.hH),new A.k("at_death",i,"number",!0,"%",1,1,g,g,B.d,g,B.b,B.hG),A.a7("p",t?"\u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0995\u09a4":"For each kilogram",g,!0)],h),g),A.as(1)],h)
return new A.L("contract.save","see.money","ui/handshake",s,$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u0993 \u0996\u09be\u09a6\u09cd\u09af \u0986\u09aa\u09a8\u09be\u09b0 \u0996\u09b0\u099a \u09a8\u09af\u09bc\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09b8\u09ae\u09af\u09bc \u09a6\u09be\u09ae \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8, \u0986\u09b0 \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u0987 \u099a\u09c1\u0995\u09cd\u09a4\u09bf\u09b0 \u09ad\u09c7\u09a4\u09b0 \u09a5\u09c7\u0995\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"Chicks and feed of the company are no cost of yours. Leave the price of the chicks empty, and write the feed of the company here in the contract.",h,!0,!1)},
$S:0}
A.i9.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u099c\u09bf\u09a8\u09bf\u09b8":"Things from the company"
r=t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
q=A.aO("in",t?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf \u09a6\u09bf\u09b2":"The company brought it",l)
q=A.b([q,A.aO("back",t?"\u09ab\u09c7\u09b0\u09a4 \u0997\u09c7\u09b2":"It went back",l)],u.Q)
t=$.a?"\u0995\u09c0?":"What?"
p=A.aP("item",A.b(["feed","medicine"],u.s))
o=$.a
n=o?"\u09a8\u09be\u09ae":"Name"
m=o?"\u09af\u09c7\u09ae\u09a8: \u09b8\u09cd\u099f\u09be\u09b0\u09cd\u099f\u09be\u09b0":"Such as starter"
o=o?"\u0995\u09a4":"How much"
return new A.L("contract.give","buy","farm/feed-sack",s,l,A.b([new A.k("way",r,"pick",!0,"",0,0,l,l,q,l,B.b,l),new A.k("kind",t,"pick",!0,"",0,0,l,l,p,l,B.b,l),new A.k("name",n,"text",!0,"",0,0,l,m,B.d,l,B.b,l),new A.k("qty",o,"qty",!0,"",0,1,"farm/weigh",l,B.d,"kind",B.b,l)],u.M),!1,!0)},
$S:0}
A.ia.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="number"
u.P.a(a)
t=$.a
s=t?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"Account of the company"
r=t?"\u0995\u09a4 \u09ae\u09c1\u09b0\u0997\u09bf \u09a8\u09bf\u09af\u09bc\u09c7\u099b\u09c7":"Birds taken"
q=t?"\u099f\u09bf":""
p=t?"\u09ae\u09cb\u099f \u0993\u099c\u09a8":"Weight"
o=t?"\u0995\u09c7\u099c\u09bf":"kg"
n=t?"\u0995\u09a4 \u0996\u09be\u09a6\u09cd\u09af \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7 \u09ac\u09b2\u099b\u09c7":"Feed it says it gave"
m=t?"\u0995\u09c7\u099c\u09bf":"kg"
l=A.a7("fee_p",t?"\u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Fee",h,!0)
k=A.a7("bonus_p",t?"\u09ac\u09cb\u09a8\u09be\u09b8":"Bonus",h,!1)
j=A.a7("cut_p",t?"\u0995\u09be\u099f\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Cut off",h,!1)
i=t?"\u098f\u0996\u09a8 \u0995\u09a4 \u09aa\u09c7\u09b2\u09c7\u09a8":"Paid now"
r=A.b([new A.k("birds",r,g,!1,q,0,0,"farm/chick",h,B.d,h,B.b,h),new A.k("weight_g",p,g,!0,o,3,1,"farm/weigh",h,B.d,h,B.b,h),new A.k("feed_g",n,g,!1,m,3,0,"farm/feed-sack",h,B.d,h,B.b,h),l,k,j,A.a7("paid_p",i,t?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09c1\u09b0\u09cb\u099f\u09be":"Empty means all of it",!1),A.bj(),A.as(1)],u.M)
return new A.L("contract.settle","see.money","ui/receipt",s,$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0995\u09be\u0997\u099c\u09c7 \u09af\u09be \u0986\u099b\u09c7 \u09a4\u09be\u0987 \u09b2\u09bf\u0996\u09c1\u09a8\u0964 \u0986\u09aa\u09a8\u09be\u09b0 \u0996\u09be\u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09aa\u09be\u09b6\u09be\u09aa\u09be\u09b6\u09bf \u09a6\u09c7\u0996\u09be\u09a8\u09cb \u09b9\u09ac\u09c7\u0964":"Write what the paper of the company says. Your own figures are shown beside it.",r,!1,!0)},
$S:0}
A.ib.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null
u.P.a(a)
t=$.a?"\u0996\u09be\u09ae\u09be\u09b0 \u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8":"Visit to a farm"
s=A.pV(a)
r=$.a
q=r?"\u0997\u09a1\u09bc \u0993\u099c\u09a8":"Average weight"
p=r?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
o=r?"\u0986\u099c \u09ae\u09c3\u09a4 \u09a6\u09c7\u0996\u09b2\u09c7\u09a8":"Dead today"
n=r?"\u099f\u09bf":""
m=r?"\u0995\u09c0 \u09a6\u09c7\u0996\u09b2\u09c7\u09a8":"What you saw"
l=r?"\u0996\u09be\u09ae\u09be\u09b0\u09bf\u0995\u09c7 \u0995\u09c0 \u09ac\u09b2\u09b2\u09c7\u09a8":"What you told the farmer"
k=r?"\u0996\u09be\u09ae\u09be\u09b0\u09bf \u098f\u099f\u09bf \u09a8\u09bf\u099c\u09c7\u09b0 \u0985\u09cd\u09af\u09be\u09aa\u09c7 \u09a6\u09c7\u0996\u09ac\u09c7\u09a8":"The farmer reads this in their app"
r=r?"\u0986\u09ac\u09be\u09b0 \u0995\u09ac\u09c7 \u09af\u09be\u09ac\u09c7\u09a8":"Next visit"
return new A.L("visit.save","visit","ui/note-pencil",t,j,A.b([s,new A.k("avg_g",q,"number",!1,p,0,0,"farm/weigh",j,B.d,j,B.b,j),new A.k("dead",o,"number",!1,n,0,0,"ui/warning",j,B.d,j,B.b,j),new A.k("seen",m,"long",!1,"",0,0,j,j,B.d,j,B.b,j),new A.k("advice",l,"long",!1,"",0,0,j,k,B.d,j,B.b,j),new A.k("until",r,"ahead",!1,"",0,0,j,j,B.d,j,B.b,j)],u.M),!0,!0)},
$S:0}
A.id.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=null
u.P.a(a)
t=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan to lift birds"
s=A.pV(a)
r=$.a
q=r?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8":"Which day"
p=r?"\u0995\u09a4\u099f\u09bf":"How many"
o=r?"\u099f\u09bf":""
n=r?"\u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995 \u0993\u099c\u09a8":"Weight, about"
m=r?"\u0995\u09c7\u099c\u09bf":"kg"
l=r?"\u0997\u09be\u09a1\u09bc\u09bf":"Vehicle"
k=r?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
j=r?"\u0995\u09cd\u09b0\u09c7\u09a4\u09be":"Buyer"
r=r?"\u0996\u09be\u09ae\u09be\u09b0\u09bf \u098f\u099f\u09bf \u09a6\u09c7\u0996\u09ac\u09c7\u09a8 \u09a8\u09be":"The farmer does not see this"
return new A.L("lift.save","lift","ui/truck",t,i,A.b([s,new A.k("until",q,"any",!0,"",0,0,i,i,B.d,i,B.b,i),new A.k("birds",p,"number",!0,o,0,1,"farm/chick",i,B.d,i,B.b,i),new A.k("g",n,"number",!1,m,3,0,"farm/weigh",i,B.d,i,B.b,i),new A.k("vehicle",l,"text",!1,"",0,0,i,k,B.d,i,B.b,i),new A.k("buyer",j,"text",!1,"",0,0,i,r,B.d,i,B.b,i),A.as(1)],u.M),!0,!1)},
$S:0}
A.ie.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Compare with the dealer"
r=t?"\u0995\u09cb\u09a8 \u09a1\u09bf\u09b2\u09be\u09b0":"Which dealer"
q=t?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u0996\u09be\u09a4\u09be\u09b0 \u09b2\u09be\u0987\u09a8":"Lines of the dealer\u2019s book"
p=t?"\u09a4\u09be\u09b0\u09bf\u0996":"Day"
o=t?"\u0995\u09c0?":"What?"
n=A.aO("took",t?"\u09ae\u09be\u09b2 \u09a8\u09bf\u09b2\u09be\u09ae":"We took goods",m)
n=A.b([n,A.aO("paid",t?"\u099f\u09be\u0995\u09be \u09ac\u09be \u09ae\u09c1\u09b0\u0997\u09bf \u09a6\u09bf\u09b2\u09be\u09ae":"We paid, or gave birds",m)],u.Q)
t=u.M
return new A.L("statement.save","see.debts","ui/receipt",s,m,A.b([new A.k("party_id",r,"party",!0,"",0,0,m,m,B.d,"dealer",B.b,m),new A.k("lines",q,"lines",!0,"",0,0,m,m,B.d,m,A.b([new A.k("on",p,"day",!0,"",0,0,m,m,B.d,m,B.b,m),new A.k("side",o,"pick",!0,"",0,0,m,m,n,m,B.b,m),A.a7("p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",m,!0)],t),m)],t),!0,!0)},
$S:0}
A.ig.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="text",f="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",e="Optional"
u.P.a(a)
t=$.a
s=t?"\u0995\u09b0\u09cd\u09ae\u09c0 \u09af\u09cb\u0997":"Somebody who works here"
r=t?"\u09a8\u09be\u09ae":"Name"
q=t?"\u0995\u09c0 \u0995\u09be\u099c":"What they do"
p=t?f:e
o=t?"\u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0":"Phone number"
n=t?f:e
m=t?"\u09ac\u09c7\u09a4\u09a8 \u0995\u09c0\u09ad\u09be\u09ac\u09c7":"Paid by"
l=A.aO("month",t?"\u09ae\u09be\u09b8\u09c7":"the month",h)
l=A.b([l,A.aO("day",t?"\u09a6\u09bf\u09a8\u09c7":"the day",h)],u.Q)
t=$.a
k=A.a7("rate_p",t?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",h,!0)
j=t?"\u0995\u09ac\u09c7 \u09a5\u09c7\u0995\u09c7 \u0995\u09be\u099c \u0995\u09b0\u09c7\u09a8":"Works here since"
i=t?"\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09b9\u0993\u09af\u09bc\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09aa\u09be\u0996\u09bf\u09a4\u09c7 \u09ac\u09cb\u09a8\u09be\u09b8":"Bonus for each bird sold"
return new A.L("hand.save","people","ui/user-check",s,h,A.b([new A.k("name",r,g,!0,"",0,0,h,h,B.d,h,B.b,h),new A.k("work",q,g,!1,"",0,0,h,p,B.d,h,B.b,h),new A.k("phone",o,g,!1,"",0,0,h,n,B.d,h,B.b,h),new A.k("pay",m,"pick",!0,"",0,0,h,h,l,h,B.b,h),k,new A.k("from",j,"day",!0,"",0,0,h,h,B.d,h,B.b,h),A.a7("bonus_p",i,t?"\u09ac\u09cd\u09af\u09be\u099a \u09b6\u09c7\u09b7\u09c7 \u09b9\u09bf\u09b8\u09be\u09ac \u09a6\u09c7\u0996\u09be\u09ac\u09c7":"Worked out when a batch ends",!1),A.as(1)],u.M),!0,!1)},
$S:0}
A.ih.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=null
u.P.a(a)
t=$.a?"\u09b9\u09be\u099c\u09bf\u09b0\u09be":"Who came"
s=A.b([],u.M)
if(A.kP(a).length!==0)s.push(new A.k("all",$.a?"\u09b8\u09ac\u09be\u0987 \u098f\u09b8\u09c7\u099b\u09c7\u09a8?":"Did everybody come?","yes",!0,"",0,0,h,h,B.d,h,B.b,h))
for(r=A.kP(a),q=r.length,p=u.Q,o=0;o<r.length;r.length===q||(0,A.G)(r),++o){n=r[o]
m=A.i(n.h(0,"id"))
l=A.i(n.h(0,"name"))
k=$.a
j=k?"\u098f\u09b8\u09c7\u099b\u09c7\u09a8":"Came"
i=k?"\u0986\u09a7\u09be \u09a6\u09bf\u09a8":"Half a day"
k=k?"\u0986\u09b8\u09c7\u09a8\u09a8\u09bf":"Did not come"
s.push(new A.k("marks."+m,l,"pick",!0,"",0,0,h,h,A.b([new A.av(h,"2",j),new A.av(h,"1",i),new A.av(h,"0",k)],p),h,B.b,B.hf))}if(A.kP(a).length===0)r=$.a?"\u0986\u0997\u09c7 \u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a8\u09be\u09ae \u0993 \u09ac\u09c7\u09a4\u09a8 \u09af\u09cb\u0997 \u0995\u09b0\u09c1\u09a8\u0964":"First add who works here and what they are paid."
else r=h
return new A.L("attend.save","accept","ui/calendar-check",t,r,s,!0,!0)},
$S:0}
A.ii.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09b0\u09cd\u09ae\u09c0\u0995\u09c7 \u099f\u09be\u0995\u09be":"Pay somebody"
t=t?"\u0995\u09c0\u09b8\u09c7\u09b0 \u099f\u09be\u0995\u09be":"What for"
r=u.Q
q=A.b([],r)
for(p=0;p<3;++p){o=B.eT[p]
q.push(new A.av(f,o,A.oT(o)))}n=$.a?"\u0995\u09cb\u09a8 \u09ae\u09be\u09b8\u09c7\u09b0":"For which month"
m=A.b([],r)
for(l=A.kT(a),k=l.length,p=0;p<l.length;l.length===k||(0,A.G)(l),++p){j=l[p]
m.push(new A.av(f,j,A.kg(j)))}l=$.a?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"For which batch"
r=A.b([],r)
for(k=A.kM(a),i=k.length,p=0;p<k.length;k.length===i||(0,A.G)(k),++p){h=k[p]
r.push(new A.av(f,A.f(h.h(0,"id")),A.i(h.h(0,"name"))))}k=$.a
i=A.a7("amount_p",k?"\u09ae\u09cb\u099f \u0995\u09a4":"How much in all",f,!0)
g=k?"\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a5\u09c7\u0995\u09c7 \u0995\u09be\u099f\u09be":"Of this, taken off the advance"
k=k?"\u099f\u09be\u0995\u09be":"taka"
return new A.L("wage.pay","see.money","ui/hand-coins",s,f,A.b([new A.k("what",t,"pick",!0,"",0,0,f,f,q,f,B.b,f),new A.k("month",n,"pick",!0,"",0,0,f,f,m,f,B.b,B.hI),new A.k("batch_id",l,"choose",!1,"",0,0,"farm/chick",f,r,f,B.b,B.hF),i,new A.k("less_p",g,"number",!1,k,2,0,"ui/coins",f,B.d,f,B.b,B.hJ),A.bj(),A.as(1)],u.M),!1,!0)},
$S:0}
A.ij.prototype={
$1(a){var t,s,r,q,p,o,n=null,m=u.P,l=u.Y.a(m.a(m.a(a).h(0,"farm")).h(0,"settings"))
if(l==null)l=B.i
m=u.c0
t=new A.C(new A.aW([l.h(0,"ill_name"),l.h(0,"ill_phone")],m),m.i("t(p.E)").a(new A.hD()),m.i("C<p.E>")).J(0,", ")
m=$.a
s=m?"\u0995\u09b0\u09cd\u09ae\u09c0 \u0985\u09b8\u09c1\u09b8\u09cd\u09a5":"Somebody who works here is ill"
r=m?"\u0995\u09c7":"Who"
q=m?"\u099c\u09cd\u09ac\u09b0 \u0986\u099b\u09c7?":"A fever?"
p=m?"\u0995\u09af\u09bc\u09c7\u0995 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09ac\u09be \u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1 \u09a7\u09b0\u09c7\u099b\u09c7\u09a8?":"Touched ill or dead birds or animals lately?"
o=m?"\u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Who was told"
m=m?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
m=A.b([new A.k("who",r,"text",!0,"",0,0,n,n,B.d,n,B.b,n),new A.k("fever",q,"yes",!0,"",0,0,n,n,B.d,n,B.b,n),new A.k("near",p,"yes",!1,"",0,0,n,n,B.d,n,B.b,n),new A.k("told",o,"text",!1,"",0,0,n,m,B.d,n,B.b,n),A.as(1)],u.M)
o=A.b([],u.s)
if(t!==""){r="\u099c\u09cd\u09ac\u09b0 \u09b9\u09b2\u09c7 \u0986\u0997\u09c7 \u099c\u09be\u09a8\u09be\u09a8: "+t+"\u0964"
q="With a fever, first tell: "+t+"."
o.push($.a?r:q)}o.push($.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u0995\u09be\u099b\u09c7 \u0997\u09c7\u09b2\u09c7 \u09ac\u09b2\u09c1\u09a8 \u09af\u09c7 \u0996\u09be\u09ae\u09be\u09b0\u09c7 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1 \u09a7\u09b0\u09c7\u09a8\u0964 \u098f\u0987 \u09b2\u09c7\u0996\u09be \u09b6\u09c1\u09a7\u09c1 \u09ae\u09be\u09b2\u09bf\u0995, \u09ae\u09cd\u09af\u09be\u09a8\u09c7\u099c\u09be\u09b0 \u0993 \u09af\u09bf\u09a8\u09bf \u09b2\u09bf\u0996\u099b\u09c7\u09a8 \u09a4\u09bf\u09a8\u09bf \u09a6\u09c7\u0996\u09c7\u09a8\u0964":"Tell the doctor that you handle birds or animals. Only the owner, the manager and who writes this can read it.")
return new A.L("ill.save","daily","ui/thermometer-simple",s,B.a.J(o," "),m,!0,!0)},
$S:0}
A.hD.prototype={
$1(a){return!J.n(A.nI(a),"")},
$S:81}
A.ik.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09b9\u09b2\u09c7 \u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7":"Whom to tell when ill"
r=t?"\u09a8\u09be\u09ae":"Name"
t=t?"\u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0":"Phone number"
return new A.L("farm.save","farm.manage","ui/phone",s,q,A.b([new A.k("settings.ill_name",r,"text",!0,"",0,0,q,q,B.d,q,B.b,q),new A.k("settings.ill_phone",t,"text",!0,"",0,0,q,q,B.d,q,B.b,q)],u.M),!1,!1)},
$S:0}
A.il.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=null,h="text",g="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",f="Optional"
u.P.a(a)
t=$.a
s=t?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u0995\u09be\u0997\u099c":"Paper of the farm"
t=t?"\u0995\u09cb\u09a8 \u0995\u09be\u0997\u099c":"Which paper"
r=A.aP("paper",A.b(["registration","licence","permit","insurance","test","other"],u.s))
q=$.a
p=q?"\u0995\u09be\u0997\u099c\u09c7\u09b0 \u09a8\u09be\u09ae":"Name of the paper"
o=q?"\u09a8\u09ae\u09cd\u09ac\u09b0":"Number"
n=q?g:f
m=q?"\u0995\u09cb\u09a8 \u0985\u09ab\u09bf\u09b8\u09c7\u09b0":"Which office"
l=q?g:f
k=q?"\u0995\u09ac\u09c7 \u09aa\u09c7\u09af\u09bc\u09c7\u099b\u09c7\u09a8":"Given on"
j=q?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u0995\u09ac\u09c7 \u09b6\u09c7\u09b7":"Good until"
q=q?"\u09e9\u09e6 \u09a6\u09bf\u09a8 \u0986\u0997\u09c7 \u09ae\u09a8\u09c7 \u0995\u09b0\u09be\u09ac\u09c7":"You are told 30 days before"
return new A.L("paper.save","farm.manage","ui/file-text",s,i,A.b([new A.k("what",t,"pick",!0,"",0,0,i,i,r,i,B.b,i),new A.k("name",p,h,!0,"",0,0,i,i,B.d,i,B.b,i),new A.k("number",o,h,!1,"",0,0,i,n,B.d,i,B.b,i),new A.k("office",m,h,!1,"",0,0,i,l,B.d,i,B.b,i),new A.k("given_on",k,"day",!1,"",0,0,i,i,B.d,i,B.b,i),new A.k("until",j,"any",!1,"",0,0,i,q,B.d,i,B.b,i),A.as(1)],u.M),!0,!1)},
$S:0}
A.im.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
t=t?"\u0995\u09c7?":"Who?"
r=A.aP("party",A.b(["dealer","hatchery","buyer","lender","company","technician","vet","centre","other"],u.s))
q=$.a
p=q?"\u09a8\u09be\u09ae":"Name"
o=q?"\u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0":"Phone number"
n=q?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
return new A.L("party.save","buy","ui/handshake",s,m,A.b([new A.k("kind",t,"pick",!0,"",0,0,m,m,r,m,B.b,m),new A.k("name",p,"text",!0,"",0,0,m,m,B.d,m,B.b,m),new A.k("phone",o,"text",!1,"",0,0,m,n,B.d,m,B.b,m),A.a7("credit_limit_p",q?"\u0995\u09a4 \u099f\u09be\u0995\u09be\u09b0 \u09ac\u09c7\u09b6\u09bf \u09ac\u09be\u0995\u09bf \u09a8\u09af\u09bc":"No more credit than",m,!1)],u.M),!0,!1)},
$S:0}
A.io.prototype={
$1(a){var t,s,r,q="month.lock",p=null
u.P.a(a)
t=$.a
s=t?"\u09ae\u09be\u09b8 \u09b2\u0995":"Close the month"
r=A.b([new A.k("until",t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Up to which day","day",!0,"",0,0,p,p,B.d,p,B.b,p)],u.M)
return new A.L(q,q,"ui/lock-key",s,$.a?"\u09b2\u0995\u09c7\u09b0 \u09aa\u09b0 \u0993\u0987 \u09a6\u09bf\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u0995\u09cb\u09a8\u09cb \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09ac\u09be \u09ac\u09a6\u09b2\u09be\u09a8\u09cb \u09af\u09be\u09ac\u09c7 \u09a8\u09be\u0964 \u09ae\u09be\u09b2\u09bf\u0995 \u0995\u09be\u09b0\u09a3 \u09b2\u09bf\u0996\u09c7 \u0996\u09c1\u09b2\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7\u09a8\u0964":"After it nothing up to that day can be written or changed. The owner can open it again with a reason.",r,!1,!1)},
$S:0}
A.iq.prototype={
$1(a){var t,s,r=null
u.P.a(a)
t=$.a
s=t?"\u09b2\u0995 \u0996\u09cb\u09b2\u09be":"Open the books again"
return new A.L("month.open","farm.manage","ui/lock-key-open",s,r,A.b([new A.k("reason",t?"\u0995\u09c7\u09a8":"Why","text",!0,"",0,5,r,r,B.d,r,B.b,r)],u.M),!1,!1)},
$S:0}
A.hA.prototype={
$1(a){var t
if(this.a){t=A.f9(a,"\u09b6\u09c7\u09a1","\u0997\u09cb\u09af\u09bc\u09be\u09b2")
t=A.f9(t,"Shed","Barn")
t=A.f9(t,"shed","barn")}else t=a
return t},
$S:34}
A.ix.prototype={
$1(a){return this.a.h(0,A.f(a))!=null},
$S:8}
A.iy.prototype={
$1(a){return u.f4.a(a).a==="period_source"},
$S:35}
A.iz.prototype={
$1(a){return u.f4.a(a).a==="last_dose_on"},
$S:35}
A.iA.prototype={
$1(a){return this.a.h(0,A.f(a))==null},
$S:8}
A.iB.prototype={
$1(a){return this.a.h(0,"values."+A.f(a))==null},
$S:8}
A.iC.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.iD.prototype={
$0(){var t,s,r,q,p=this.a,o=A.o(p.h(0,"credit_days"))
if(o==null)o=0
t=A.pA(A.e(p.h(0,"cash_p")),A.e(p.h(0,"cost_p")),o)
p=t.a
if(p<=0)return new A.bM(!1,$.a?"\u09ac\u09be\u0995\u09bf\u09a4\u09c7 \u0995\u09bf\u09a8\u09c7 \u09ac\u09be\u09a1\u09bc\u09a4\u09bf \u09a6\u09be\u09ae \u09aa\u09a1\u09bc\u099b\u09c7 \u09a8\u09be\u0964":"Credit costs nothing more here.")
s=t.c
r=A.O(p,null,!0)
q=t.b
q.toString
r="\u09ac\u09be\u0995\u09bf\u09a4\u09c7 "+r+" \u09ac\u09c7\u09b6\u09bf \u09aa\u09a1\u09bc\u099b\u09c7 ("+A.dj(q,1)+"%)\u0964"
q="Credit costs "+A.O(p,null,!0)+" more ("+A.dj(q,1)+"%)."
p=A.b([$.a?r:q],u.s)
if(s!=null){r="\u09ac\u099b\u09b0\u09c7\u09b0 \u09b8\u09c1\u09a6 \u09a7\u09b0\u09b2\u09c7 "+A.w(A.y(s),null)+"%\u0964"
q="As a yearly interest that is "+A.i(s)+"%."
p.push($.a?r:q)}return new A.bM(!1,B.a.J(p," "))},
$S:98}
A.hC.prototype={
$1(a){var t=this.a.f
return t===0?A.w(A.y(a),null):A.dj(a,t)},
$S:17}
A.hB.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.iG.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.j4.prototype={
$1(a){u.P.a(a)
return a.h(0,"ended_on")==null&&B.R.A(0,a.h(0,"state"))},
$S:1}
A.iZ.prototype={
$2(a,b){var t
A.e(a)
t=this.a.h(0,A.f(b))
t.toString
return a+t},
$S:23}
A.iL.prototype={
$0(){return A.b([],u.X)},
$S:36}
A.iM.prototype={
$2(a,b){var t
A.e(a)
u.P.a(b)
if(this.a==="calf")t=0
else{t=A.ow(this.b,A.f(b.h(0,"id")))
if(t==null)t=0}return a+t},
$S:7}
A.iO.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.c.u(A.e(t.a(b).h(0,"lost")),A.e(a.h(0,"lost")))},
$S:5}
A.j1.prototype={
$0(){var t=this.a.a
return A.q(["name",t==null?"?":t,"served",0,"took",0,"not",0],u.N,u.z)},
$S:14}
A.j2.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.c.u(A.e(t.a(b).h(0,"served")),A.e(a.h(0,"served")))},
$S:5}
A.iI.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.e.b7("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:12}
A.j_.prototype={
$1(a){u.P.a(a)
return J.n(a.h(0,"animal_id"),this.a.h(0,"id"))&&J.n(a.h(0,"state"),"pregnant")&&a.h(0,"ended_on")==null},
$S:1}
A.iN.prototype={
$1(a){var t,s,r,q
u.P.a(a)
t=A.e(a.h(0,"g"))
s=this.a
r=A.e(s.h(0,"g"))
q=A.f(a.h(0,"on"))
return A.pB(B.c.p(A.A(A.f(s.h(0,"on"))+"T00:00:00Z").L(A.A(q+"T00:00:00Z")).a,864e8),t,r)},
$S:15}
A.iS.prototype={
$0(){return A.b([],u.X)},
$S:36}
A.iT.prototype={
$2(a,b){var t,s="target_on",r=u.P
r.a(a)
r.a(b)
r=a.h(0,s)
r=A.i(r==null?"9":r)
t=b.h(0,s)
return B.e.u(r,A.i(t==null?"9":t))},
$S:5}
A.j9.prototype={
$1(a){return B.a.D(this.a,0,new A.ja(a),u.S)},
$S:10}
A.ja.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.j0.prototype={
$2(a,b){var t,s="profit_p",r=u.P
r.a(a)
r.a(b)
r=A.o(a.h(0,s))
if(r==null)r=0
t=A.o(b.h(0,s))
return B.c.u(r,t==null?0:t)},
$S:5}
A.j6.prototype={
$0(){return A.M(u.N,u.P)},
$S:102}
A.j7.prototype={
$0(){return this.a},
$S:14}
A.j8.prototype={
$1(a){return J.n(u.P.a(a).h(0,"on"),this.a.a)},
$S:1}
A.iP.prototype={
$4(a,b,c,d){if(a!=null)B.a.n(this.a,A.q(["on",a,"icon",b,"title",c,"under",d],u.N,u.z))},
$3(a,b,c){return this.$4(a,b,c,null)},
$S:103}
A.iQ.prototype={
$1(a){return J.n(u.P.a(a).h(0,"on"),this.a.h(0,"calved_on"))},
$S:1}
A.iR.prototype={
$2(a,b){var t,s=u.dU
s.a(a)
s.a(b)
t=B.e.u(A.f(b.b.h(0,"on")),A.f(a.b.h(0,"on")))
return t!==0?t:B.c.u(b.a,a.a)},
$S:105}
A.iW.prototype={
$1(a){return J.n(u.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:1}
A.iX.prototype={
$0(){var t,s=A.ao(this.a.h(0,"services")),r=this.b,q=s.$ti,p=q.i("C<h.E>"),o=A.Y(new A.C(s,q.i("t(h.E)").a(new A.iU(r)),p),p.i("p.E"))
s=new A.iY(o)
t=s.$1(B.T)
return A.q(["id",r.h(0,"id"),"name",A.bd(r),"species",r.h(0,"species"),"lot",r.h(0,"lot"),"served",o.length,"took",t,"not",s.$1(B.hU)],u.N,u.z)},
$S:14}
A.iU.prototype={
$1(a){return J.n(u.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:1}
A.iY.prototype={
$1(a){var t=this.a,s=A.V(t)
return new A.C(t,s.i("t(1)").a(new A.iV(u.cq.a(a))),s.i("C<1>")).gk(0)},
$S:110}
A.iV.prototype={
$1(a){return this.a.A(0,u.P.a(a).h(0,"state"))},
$S:1}
A.iJ.prototype={
$1(a){var t
u.P.a(a)
t=this.a
if(t!=null)t=J.n(a.h(0,"id"),t)
else{t=this.b
t=A.bb(A.B(a.h(0,"chip")))===t||A.bb(A.B(a.h(0,"tag")))===t}return t},
$S:1}
A.jg.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return t==null?0:t},
$S:10}
A.jb.prototype={
$1(a){var t,s,r=this.a
if(r==null)r=0
else{t=J.J(u.j.a(this.b.h(0,"days")),u.P)
s=t.$ti
s=new A.C(t,s.i("t(h.E)").a(new A.jc(r)),s.i("C<h.E>")).D(0,0,new A.jd(a),u.S)
r=s}return r},
$S:10}
A.jc.prototype={
$1(a){return B.e.u(A.f(u.P.a(a).h(0,"on")),this.a)>0},
$S:1}
A.jd.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.jf.prototype={
$3(a,b,c){return new A.cy(c,$.a?a:b)},
$S:111}
A.je.prototype={
$1(a){return u.P.a(a).h(0,"weight_g")!=null},
$S:1}
A.jJ.prototype={
$1(a){return new A.cC([u.dy.a(a),B.r,B.r,0,this.a])},
$S:78}
A.jL.prototype={
$3(a,b,c){var t,s,r,q,p,o,n,m
u.dg.a(a)
t=u.C
t.a(b)
t.a(c)
s=A.b([],u.fa)
t=this.a
r=new A.jP(s,t)
for(q=b.gR(),q=q.gq(q);q.j();){p={}
o=q.gm()
p.a=null
p.a=o.a
r.$2(new A.jM(p),-o.b)}for(q=c.gR(),q=q.gq(q);q.j();){p={}
o=q.gm()
p.a=null
p.a=o.a
r.$2(new A.jN(p),o.b)}for(q=t.length,n=0;n<t.length;t.length===q||(0,A.G)(t),++n){m=t[n]
p=m.a[2]
if(p!=null)r.$2(new A.jO(m),p/1000)}q=A.b([],u.n)
for(p=t.length,n=0;n<t.length;t.length===p||(0,A.G)(t),++n)q.push(1)
B.a.n(s,new A.al(q,1,!0))
return A.uA(a,s)},
$S:115}
A.jP.prototype={
$2(a,b){var t,s,r,q
u.c1.a(a)
t=A.b([],u.n)
for(s=this.b,r=s.length,q=0;q<s.length;s.length===r||(0,A.G)(s),++q)t.push(a.$1(s[q]))
return B.a.n(this.a,new A.al(t,b,!1))},
$S:117}
A.jM.prototype={
$1(a){var t=u.Z.a(a).a[0].h(0,this.a.a)
t.toString
return-t},
$S:24}
A.jN.prototype={
$1(a){var t=u.Z.a(a).a[0].h(0,this.a.a)
t.toString
return t},
$S:24}
A.jO.prototype={
$1(a){return u.Z.a(a)===this.a?1:0},
$S:24}
A.jB.prototype={
$2(a,b){A.f(a)
return A.e(b)===0},
$S:56}
A.jC.prototype={
$2(a,b){var t=u.B
t.a(a)
t.a(b)
return b.b>a.b?b:a},
$S:49}
A.jD.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.jK.prototype={
$1(a){var t,s,r,q,p,o
u.eC.a(a)
for(t=this.a,t=new A.a6(t,A.E(t).i("a6<1,2>")).gq(0),s=this.b,r=0;t.j();){q=t.d
p=q.a
o=q.b
q=s.h(0,p)
q.toString
q=a.$1(q)
if(typeof q!=="number")return q.ae()
r+=q*o}t=u.t
s=A.b([r],t)
t=A.b([1e5],t)
return A.D(A.m(s),A.m(t))},
$S:57}
A.jE.prototype={
$1(a){return this.a.I(u.Z.a(a).a[1])},
$S:58}
A.jF.prototype={
$1(a){return u.Z.a(a).a[0].gS().aC(0)},
$S:59}
A.jG.prototype={
$2(a,b){var t=u.cq
return t.a(a).bL(t.a(b))},
$S:60}
A.jH.prototype={
$1(a){return u.Z.a(a).a[3]},
$S:38}
A.jI.prototype={
$1(a){var t=u.Z.a(a).a[0].h(0,this.a)
t.toString
return t},
$S:38}
A.jx.prototype={
$2(a,b){var t
A.f5(a)
t=Math.abs(A.f5(b))
return t>a?t:a},
$S:39}
A.jA.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
u.dg.a(a)
for(t=d.c,s=d.b,r=d.a,q=d.d;;){p=s.length
o=a.length
n=t.length
m=-1
l=0
for(;;){if(!(l<b&&m<0))break
if(!(l<o))return A.j(a,l)
k=a[l]
for(j=0;j<r;++j){if(!(j<p))return A.j(s,j)
i=s[j]
if(!(i>=0&&i<o))return A.j(a,i)
i=a[i]
if(!(j<n))return A.j(t,j)
h=t[j]
if(!(l<h.length))return A.j(h,l)
k-=i*h[l]}if(k<-1e-9)m=l;++l}if(m<0)return!0
for(g=-1,j=0;j<r;++j){if(!(j<n))return A.j(t,j)
o=t[j]
i=o.length
if(!(m<i))return A.j(o,m)
h=o[m]
if(h<=1e-9)continue
if(!(q<i))return A.j(o,q)
f=o[q]/h
if(g<0)e=1/0
else{if(!(g<n))return A.j(t,g)
o=t[g]
i=o.length
if(!(q<i))return A.j(o,q)
h=o[q]
if(!(m<i))return A.j(o,m)
e=h/o[m]}if(!(f<e-1e-9)){o=!1
if(f<e+1e-9)if(g>=0){if(!(j<p))return A.j(s,j)
o=s[j]
if(!(g<p))return A.j(s,g)
o=o<s[g]}}else o=!0
if(o)g=j}if(g<0)return!1
A.qq(t,g,m)
B.a.l(s,g,m)}},
$S:63}
A.jz.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j=this
for(t=j.a,s=j.b,r=s.length,q=j.c+t,p=j.d,o=p.length,n=j.e,m=0,l=0;l<t;++l){if(!(l<r))return A.j(s,l)
if(s[l]>=q){if(!(l<o))return A.j(p,l)
k=p[l]
if(!(n<k.length))return A.j(k,n)
m+=k[n]}}return m},
$S:64}
A.jy.prototype={
$2(a,b){A.f5(a)
A.f5(b)
return b>a?b:a},
$S:39}
A.lr.prototype={
$1(a){return A.e(u.P.a(a).h(0,"loss_p"))<=0},
$S:1}
A.ls.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.c.u(A.e(t.a(b).h(0,"loss_p")),A.e(a.h(0,"loss_p")))},
$S:5}
A.lt.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.c.u(A.e(t.a(b).h(0,"stuck_p")),A.e(a.h(0,"stuck_p")))},
$S:5}
A.lu.prototype={
$2(a,b){return A.e(a)+A.e(u.P.a(b).h(0,"loss_p"))},
$S:7}
A.ll.prototype={
$1(a){return B.e.u(A.f(u.P.a(a).h(0,"on")),this.a)>=0},
$S:1}
A.lm.prototype={
$2(a,b){var t,s
A.e(a)
u.P.a(b)
t=A.o(b.h(0,"dead"))
if(t==null)t=0
s=A.o(b.h(0,"culled"))
if(s==null)s=0
return a+t+s},
$S:7}
A.lp.prototype={
$2(a,b){A.e(a)
u.P.a(b)
return a+(A.e(b.h(0,"lost"))<7?A.e(b.h(0,"lost")):7)},
$S:7}
A.lo.prototype={
$2(a,b){var t=A.i(a),s=this.a,r=s.h(0,A.i(a))
if(r==null)r=0
r+=A.e(b)
s.l(0,t,r)
return r},
$S:65}
A.lq.prototype={
$2(a,b){return A.e(a)-A.e(u.P.a(b).h(0,"profit_p"))},
$S:7}
A.lC.prototype={
$1(a){return J.n(u.P.a(a).h(0,"state"),"milking")},
$S:1}
A.ly.prototype={
$1(a){return J.n(u.P.a(a).h(0,"kind"),this.a.h(0,"kind"))},
$S:1}
A.lz.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.lv.prototype={
$1(a){return B.e.u(A.f(u.P.a(a).h(0,"on")),this.a)>=0},
$S:1}
A.lw.prototype={
$1(a){return B.a.D(this.a,0,new A.lx(a),u.S)},
$S:10}
A.lx.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.lA.prototype={
$1(a){return B.a.D(this.a,0,new A.lB(a),u.S)},
$S:10}
A.lB.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.f.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:66}
A.lD.prototype={
$2(a,b){var t=this,s=u.t,r=A.b([a,1000],s)
s=A.b([t.c],s)
return A.pN(t.b,A.D(A.m(r),A.m(s)),-b,t.a,t.d).b},
$S:3}
A.ki.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.l3.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.l5.prototype={
$2(a,b){return b==null?a:b+": "+a},
$S:67}
A.k3.prototype={
$2(a,b){var t=u.eD,s=t.a(a).a
t=t.a(b).a
return B.e.u(s[0]+s[2]+s[1],t[0]+t[2]+t[1])},
$S:68}
A.nZ.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return t==null?0:t},
$S:10}
A.nY.prototype={
$1(a){return u.eD.a(a).a[0]!==this.a.h(0,"today")},
$S:69}
A.hx.prototype={
$2(a,b){var t,s,r=u.g.a(this.a.h(0,a))
if(r==null)r=B.h
t=u.P
r=J.J(r,t)
s=r.$ti
t=A.af(new A.C(r,s.i("t(h.E)").a(new A.hy(b)),s.i("C<h.E>")),t)
return A.B(t==null?null:J.H(t,"name"))},
$S:70}
A.hy.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.hw.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return t==null?0:t},
$S:10}
A.ht.prototype={
$1(a){var t=u.E
return new A.C(new A.aW(u.eO.a(a),t),t.i("t(p.E)").a(new A.hu()),t.i("C<p.E>")).J(0,", ")},
$S:54}
A.hu.prototype={
$1(a){return A.f(a).length!==0},
$S:8}
A.hv.prototype={
$1(a){return A.a1(this.a.h(0,a))?A.O(this.b.$1(a),null,!0):null},
$S:20}
A.hr.prototype={
$2(a,b){return A.e(a)+A.e(u.f.a(b).h(0,"ml"))},
$S:72}
A.hs.prototype={
$0(){var t,s,r,q=this,p=q.a,o=A.em(p,$.bR().h(0,q.b).$1(p))
p=q.e
t=q.f
p=A.b([q.d,p.$2("parties",t.h(0,"party_id")),p.$2("items",t.h(0,"item_id"))],u.m)
for(s=0;s<6;++s)p.push(A.B(t.h(0,B.cC[s])))
r=q.r
p.push(r.$1("amount_p"))
p.push(r.$1("counted_p"))
if(typeof t.h(0,"until")=="string")p.push(A.N(A.f(t.h(0,"until"))))
return new A.v(o.c,o.d,q.c.$1(p))},
$S:73}
A.ko.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.kC.prototype={
$1(a){return A.v7(this.a,A.f(a))},
$S:8}
A.kn.prototype={
$1(a){return A.f(a).length!==0},
$S:8}
A.ky.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return A.O(t==null?0:t,null,!0)},
$S:34}
A.kx.prototype={
$3(a,b,c){return new A.bx([this.a,a,A.oQ(u.eO.a(b)),c])},
$2(a,b){return this.$3(a,b,null)},
$S:74}
A.kw.prototype={
$0(){if(J.n(this.a.h(0,"open"),!0))var t=null
else t=$.a?"\u09b6\u09c7\u09b7":"Over"
return t},
$S:75}
A.kt.prototype={
$0(){var t,s=this,r=s.b,q=A.vi(s.a,r)
r=A.i(r.h(0,"name"))
t=s.d.$0()
if(t==null)t=q.b
return s.c.$3(r,q.a,t)},
$S:40}
A.ku.prototype={
$0(){var t,s,r,q=this,p=u.f.a(q.a.h(0,"marks")).af(0,u.N,u.S),o=new A.kv(q.b),n=p.gaa(),m=A.E(n)
m=A.w(A.y(new A.C(n,m.i("t(p.E)").a(new A.kr()),m.i("C<p.E>")).gk(0)),null)+" \u099c\u09a8 \u098f\u09b8\u09c7\u099b\u09c7\u09a8"
n=p.gaa()
t=A.E(n)
t=""+new A.C(n,t.i("t(p.E)").a(new A.ks()),t.i("C<p.E>")).gk(0)+" came"
n=$.a?m:t
m=A.b([],u.m)
for(t=p.gR(),t=t.gq(t);t.j();){s=t.gm()
r=s.b
if(r===0){s=s.a
r=o.$1(s)
r="\u0986\u09b8\u09c7\u09a8\u09a8\u09bf: "+A.i(r==null?"":r)
s=o.$1(s)
s="away: "+A.i(s==null?"":s)
m.push($.a?r:s)}else if(r===1){s=s.a
r=o.$1(s)
r="\u0986\u09a7\u09be \u09a6\u09bf\u09a8: "+A.i(r==null?"":r)
s=o.$1(s)
s="half a day: "+A.i(s==null?"":s)
m.push($.a?r:s)}}return q.c.$3(n,m,q.d)},
$S:40}
A.kv.prototype={
$1(a){var t=A.kN(this.a,a)
return A.B(t==null?null:t.h(0,"name"))},
$S:20}
A.kr.prototype={
$1(a){return A.e(a)>0},
$S:16}
A.ks.prototype={
$1(a){return A.e(a)>0},
$S:16}
A.kp.prototype={
$1(a){u.P.a(a)
return a.h(0,"got")!=null&&A.e(a.h(0,"got"))<A.e(a.h(0,"qty"))},
$S:1}
A.kl.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.kA.prototype={
$0(){var t,s,r=$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09b2\u09cb \u09ac\u09be \u0997\u09c7\u09b2":"Feed of the company",q=this.a,p=new A.aJ(["farm/feed-sack",r,"contract.give",A.q(["id",q.h(0,"id")],u.N,u.z)])
r=$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8":"Settle with the company"
t=this.b
s=new A.aJ(["ui/receipt",r,"contract.settle",A.v8(t,q)])
q=A.bJ(t,"batches",q.h(0,"batch_id"))
r=q==null?null:q.h(0,"figures")
u.Y.a(r)
q=u.h
return J.n(r==null?null:r.h(0,"left"),0)?A.b([s,p],q):A.b([p,s],q)},
$S:77}
A.kB.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.kq.prototype={
$1(a){var t,s,r,q="batch_id",p="animal_id"
u.P.a(a)
if(a.h(0,"medicine")!=null){t=a.h(0,q)
if(t==null)t=a.h(0,p)
s=this.a
r=s.h(0,q)
t=J.n(t,r==null?s.h(0,p):r)}else t=!1
return t},
$S:1}
A.kz.prototype={
$1(a){return this.a.h(0,A.f(a)+"_days")==null},
$S:8}
A.kI.prototype={
$2(a,b){var t=A.o(a==null?null:a.h(0,b))
return t==null?0:t},
$S:156}
A.kG.prototype={
$2(a,b){var t,s,r=this.a.h(0,a),q=A.o(r==null?null:r.h(0,b))
if(q!=null){r=this.b.h(0,a)
r.toString
r=r>0}else r=!1
if(r){r=u.t
t=A.b([q,1000],r)
s=this.b.h(0,a)
s.toString
r=A.b([s],r)
r=A.D(A.m(t),A.m(r))}else r=null
return r},
$S:79}
A.kH.prototype={
$1(a){var t,s,r
u.ck.a(a)
t=A.b([],u.l)
for(s=this.a+"T00:00:00Z",r=7;r>0;--r)t.push(a.$1(B.e.v(A.A(s).H(864e8*-r).G(),0,10)))
return t},
$S:80}
A.kD.prototype={
$1(a){return this.b.$2(a,this.a.a)},
$S:25}
A.kJ.prototype={
$1(a){var t=this.a,s=t.h(0,a),r=A.o(s==null?null:s.h(0,"water_ml")),q=this.b.$2(t.h(0,a),"feed_g")
if(r!=null&&q>0){t=u.t
s=A.b([r,1000],t)
t=A.b([q],t)
t=A.D(A.m(s),A.m(t))}else t=null
return t},
$S:25}
A.kE.prototype={
$1(a){var t=this.a
return t.I(a)?this.b.$2(t.h(0,a),"dead"):null},
$S:25}
A.kF.prototype={
$2(a,b){return A.p6(a)+A.e(b)},
$S:82}
A.kQ.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.e.u(A.i(a.h(0,"from"))+" "+A.i(a.h(0,"name")),A.i(b.h(0,"from"))+" "+A.i(b.h(0,"name")))},
$S:5}
A.kO.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.kS.prototype={
$1(a){return J.n(u.P.a(a).h(0,"on"),this.a)},
$S:1}
A.kX.prototype={
$2(a,b){return B.e.u(a,b)>0?a:b},
$S:26}
A.kY.prototype={
$2(a,b){return B.e.u(a,b)<0?a:b},
$S:26}
A.kW.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:3}
A.kL.prototype={
$1(a){return B.e.u(A.f(a),B.e.v(A.f(this.a.h(0,"on")),0,7))>=0},
$S:8}
A.l_.prototype={
$1(a){return A.eP(this.a,this.b,A.f(a)).a[2]>0},
$S:8}
A.l0.prototype={
$0(){return B.a.gF(A.kT(this.a))},
$S:84}
A.kV.prototype={
$1(a){return A.O(a,null,!0)},
$S:17}
A.kU.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a.h(0,"batch_id"))},
$S:1}
A.kR.prototype={
$2(a,b){return A.e(a)+A.eP(this.a,this.b,A.f(b)).a[2]},
$S:23}
A.kZ.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a.h(0,"batch_id"))},
$S:1}
A.hb.prototype={
$1(a){var t=A.ha(this.a.h(0,a)),s=t.$ti
return A.af(new A.C(t,s.i("t(h.E)").a(new A.hc(this.b)),s.i("C<h.E>")),u.P)},
$S:85}
A.hc.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.he.prototype={
$0(){var t,s,r,q,p,o,n,m,l=this,k=l.a,j=u.g.a(k.h(0,"unit_ids"))
if(j==null)j=B.h
t=l.c
s=l.d
r=A.V(s)
q=r.i("C<1>")
p=A.Y(new A.C(s,r.i("t(1)").a(new A.hg(l.b,k,j,t)),q),q.i("p.E"))
s=A.V(p)
r=s.i("C<1>")
o=A.Y(new A.C(p,s.i("t(1)").a(new A.hd(l.e)),r),r.i("p.E"))
k=A.i(k.h(0,"name"))
s=J.Q(j)
r=s.gP(j)||p.length!==0
if(o.length!==0){s="\u0995\u09b0\u09be \u09b9\u09af\u09bc\u09a8\u09bf: "+A.ol(t,o)
t="Not done: "+A.ol(t,o)
if($.a)t=s}else if(p.length!==0)t=A.ol(t,p)
else{q=A.b([],u.s)
for(t=A.ha(t.h(0,"units")),n=t.$ti,t=new A.l(t,t.gk(0),n.i("l<h.E>")),n=n.i("h.E");t.j();){m=t.d
if(m==null)m=n.a(m)
if(s.A(j,m.h(0,"id")))q.push(A.i(m.h(0,"name")))}t=B.a.J(q,", ")}s=p.length
return new A.dX([o.length,k,s,t,r])},
$S:86}
A.hg.prototype={
$1(a){var t,s=this
u.P.a(a)
t=s.a
if(t.h(0,a.h(0,"task"))!=null)t=J.n(t.h(0,a.h(0,"task")),s.b.h(0,"id"))
else t=J.n(s.b.h(0,"role"),"worker")&&J.b8(s.c,A.tR(s.d,a.h(0,"about")))
return t},
$S:1}
A.hd.prototype={
$1(a){return B.e.u(A.f(u.P.a(a).h(0,"due_on")),this.a)<0},
$S:1}
A.hf.prototype={
$2(a,b){var t,s,r,q=u.fv
q.a(a)
q.a(b)
q=a.a
t=q[0]
s=b.a
r=s[0]
return t!==r?r-t:s[2]-q[2]},
$S:87}
A.ke.prototype={
$1(a){var t=a.h(0,0)
t.toString
t=A.b7(t)
if(!(t>=0&&t<10))return A.j("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)
return"\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef"[t]},
$S:12}
A.kh.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.e.b7("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:12}
A.kf.prototype={
$1(a){return A.i(a.h(0,1))+","},
$S:12}
A.di.prototype={
gbF(){var t=A.o(this.a.h(0,"bag_kg"))
return(t==null?50:t)*1000},
gbK(){var t=A.B(this.a.h(0,"feed_unit"))
return t==null?"bag":t},
gb4(){var t=A.B(this.a.h(0,"egg_unit"))
return t==null?"piece":t},
bJ(a,b){var t
switch(a){case"bag":t=b==null?this.gbF():b
break
case"mon":t=A.o(this.a.h(0,"mon_g"))
if(t==null)t=4e4
break
default:t=1000
break}return t},
bI(a,b){var t=this.gbK(),s=u.t,r=A.b([a,10],s)
s=A.b([this.bJ(t,b)],s)
return A.cw(A.D(A.m(r),A.m(s)),1)+" "+A.qU(t)},
b5(a){return this.bI(a,null)},
av(a){var t,s,r,q,p,o=null,n=B.L.h(0,this.gb4())
n.toString
t=B.c.X(a,n)
s=B.c.C(a,n)
if(n===1){n=A.w(A.y(a),o)+"\u099f\u09bf"
r=A.w(A.y(a),o)+" eggs"
return $.a?n:r}n=A.w(A.y(t),o)
r=A.qT(this.gb4())
if(s===0)q=""
else{q=" "+A.w(A.y(s),o)+"\u099f\u09bf"
p=" + "+A.w(A.y(s),o)
q=$.a?q:p}return n+" "+r+q}}
A.la.prototype={
$6$about$more$n$time(a,b,c,d,e,f){var t,s,r,q,p
u.P.a(d)
for(t=this.a,s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=this.b;t.j();){q=t.d
if(q==null)q=s.a(q)
p=!1
if(J.n(q.h(0,"task"),a))if(!(J.n(q.h(0,"state"),"done")&&J.n(q.h(0,"due_on"),b)))if(J.n(q.h(0,"state"),"later")){q=A.f(q.h(0,"until"))
if(q===r)q=0
else q=q<r?-1:1
q=q>0}else q=p
else q=!0
else q=p
if(q)return}t=A.M(u.N,u.z)
t.l(0,"task",a)
t.l(0,"kind",B.a.gF(a.split(":")))
t.l(0,"due_on",b)
t.l(0,"time",f)
t.l(0,"about",c)
t.l(0,"n",e)
t.B(0,d)
B.a.n(this.c,t)},
$2(a,b){return this.$6$about$more$n$time(a,b,null,B.n,null,null)},
$4$about$n(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.n,d,null)},
$4$about$time(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.n,null,d)},
$3$about(a,b,c){return this.$6$about$more$n$time(a,b,c,B.n,null,null)},
$4$about$more(a,b,c,d){return this.$6$about$more$n$time(a,b,c,d,null,null)},
$5$about$more$n(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,e,null)},
$4$more$n(a,b,c,d){return this.$6$about$more$n$time(a,b,null,c,d,null)},
$4$n$time(a,b,c,d){return this.$6$about$more$n$time(a,b,null,B.n,c,d)},
$5$about$more$time(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,null,e)},
$3$more(a,b,c){return this.$6$about$more$n$time(a,b,null,c,null,null)},
$S:88}
A.lb.prototype={
$1(a){var t=u.eB.a(a).a,s=this.a
return t<=s&&t>s-3},
$S:89}
A.lc.prototype={
$2(a,b){var t=u.eB
t.a(a)
t.a(b)
return b.a>a.a?b:a},
$S:90}
A.ld.prototype={
$1(a){return J.n(u.f.a(a).h(0,"day"),this.a.a)},
$S:22}
A.le.prototype={
$1(a){return J.n(u.P.a(a).h(0,"state"),"milking")},
$S:1}
A.lf.prototype={
$1(a){u.P.a(a)
return J.n(a.h(0,"on"),this.b)&&J.n(a.h(0,"session"),this.a.a)},
$S:1}
A.lh.prototype={
$1(a){var t,s
u.P.a(a)
t=A.i(a.h(0,"due_on"))
s=a.h(0,"time")
return t+" "+A.i(s==null?"99":s)+" "+A.i(a.h(0,"task"))},
$S:91}
A.lg.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
t=this.a
return J.od(t.$1(a),t.$1(b))},
$S:5}
A.l6.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.l7.prototype={
$1(a){return B.e.u(a,this.a)<=0},
$S:8}
A.l8.prototype={
$2(a,b){A.e(a)
A.e(b)
return a>b?a:b},
$S:3}
A.jY.prototype={
gk(a){return this.b},
Z(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b===0)return
t=g.b
s=t+b
g.c1(B.c.a3(s+7,3))
if(b===8&&(t&7)===0&&a>=0&&a<=255){r=g.a
q=B.c.a3(t,3)
r.$flags&2&&A.R(r)
if(!(q<r.length))return A.j(r,q)
r[q]=a
g.b=s
return}for(r=g.a,q=r.length,p=r.$flags|0,o=b;o>0;o=k){n=B.c.a3(t,3)
m=8-(t&7)
l=o<m?o:m
k=o-l
j=B.c.ag(a,k)
i=B.c.a1(1,l)
if(!(n<q))return A.j(r,n)
h=r[n]
i=B.c.a1((j&i-1)>>>0,m-l)
p&2&&A.R(r)
r[n]=(h|i)>>>0
t+=l}g.b=s},
t(a){var t,s,r,q,p,o,n,m,l,k=this.b,j=new Uint8Array(k),i=B.c.a3(k,3)
for(t=this.a,s=t.length,r=0,q=0;q<i;++q){if(!(q<s))return A.j(t,q)
p=t[q]
for(o=7;o>=0;--o,r=n){n=r+1
m=B.c.b0(p,o)
if(!(r>=0&&r<k))return A.j(j,r)
j[r]=(m&1)+48}}l=k&7
if(l>0){if(!(i<s))return A.j(t,i)
p=t[i]
for(q=0;q<l;++q,r=n){n=r+1
t=B.c.b0(p,7-q)
if(!(r>=0&&r<k))return A.j(j,r)
j[r]=(t&1)+48}}return A.vo(j)},
c1(a){var t,s,r=this.a,q=r.length
if(q<a){t=q===0?4:q*2
while(t<a)t*=2
s=new Uint8Array(t)
B.j.aD(s,0,q,r)
this.a=s}}}
A.k_.prototype={
$1(a){return A.e(a)>255},
$S:16}
A.d8.prototype={
gk(a){return this.b.length},
ga4(a){return this.b.length*8},
aK(a){var t,s,r
for(t=this.b,s=t.length,r=0;r<s;++r)a.Z(t[r],8)},
$ic2:1,
gao(){return B.fw}}
A.eJ.prototype={
aK(a){var t,s,r,q,p=this.a,o=p.length,n=B.c.C(o,3),m=o-n
for(t=0;t<m;t+=3){s=p[t]
r=t+1
if(!(r<o))return A.j(p,r)
r=p[r]
q=t+2
if(!(q<o))return A.j(p,q)
a.Z(s*100+r*10+p[q],10)}switch(n){case 2:s=o-2
if(!(s>=0))return A.j(p,s)
s=p[s]
r=o-1
if(!(r>=0))return A.j(p,r)
a.Z(s*10+p[r],7)
break
case 1:a.Z(B.j.gac(p),4)
break}},
gk(a){return this.a.length},
ga4(a){var t=this.a.length,s=B.c.C(t,3),r=(t/3|0)*10
if(s===1)r+=4
else if(s===2)r+=7
return r},
$ic2:1,
gao(){return B.fu}}
A.eH.prototype={
aK(a){var t,s,r,q,p,o=this.a,n=o.length,m=B.c.C(n,2),l=n-m
for(t=0;t<l;t+=2){s=$.pj()
r=J.Q(s)
q=r.h(s,o.charCodeAt(t))
q.toString
p=t+1
if(!(p<n))return A.j(o,p)
p=r.h(s,o.charCodeAt(p))
p.toString
a.Z(q*45+p,11)}if(m>0){s=$.pj()
r=n-1
if(!(r>=0))return A.j(o,r)
r=J.H(s,o.charCodeAt(r))
r.toString
a.Z(r,6)}},
gk(a){return this.a.length},
ga4(a){var t=this.a.length,s=B.c.C(t,2),r=B.c.p(t,2)*11
return s===1?r+6:r},
$ic2:1,
gao(){return B.fv}}
A.jX.prototype={
$0(){var t,s=A.b_(91,null,!1,u.I)
for(t=0;t<45;++t)B.a.l(s,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".charCodeAt(t),t)
return s},
$S:92}
A.eI.prototype={
gao(){return B.fx},
gk(a){return 0},
ga4(a){var t,s=this.a
A:{if(s<128){t=8
break A}if(s<16384){t=16
break A}t=24
break A}return t},
aK(a){var t=this.a
if(t<128)a.Z(t,8)
else if(t<16384)a.Z(t|32768,16)
else a.Z(t|12582912,24)},
$ic2:1}
A.k0.prototype={
bo(){return"QrErrorCorrectLevel."+this.b}}
A.ji.prototype={
t(a){return"Input too long. "+this.a+" > "+this.b}}
A.cs.prototype={
bo(){return"QrMode."+this.b},
bd(a){var t,s=null
if(a<1||a>40)throw A.z(A.ai(a,1,40,"type",s))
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
A.k1.prototype={
ci(a){var t,s,r,q
for(t=A.uP(a),s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.G)(t),++q)B.a.n(r,t[q])}}
A.eK.prototype={
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.j(t,b)
return t[b]},
gk(a){return this.a.length},
cC(a){var t,s,r,q,p,o,n,m,l="must be >= 1",k=a.a,j=k.length,i=this.a,h=i.length,g=h+j-1,f=new Uint8Array(g)
for(t=0;t<h;++t){s=i[t]
if(s===0)continue
if(s>=1){r=$.e8()
if(!(s<256))return A.j(r,s)
q=r[s]}else q=A.ab(A.bz(s,"n",l))
for(p=0;p<j;++p){o=k[p]
if(o===0)continue
r=t+p
if(!(r<g))return A.j(f,r)
n=f[r]
if(o>=1){m=$.e8()
if(!(o<256))return A.j(m,o)
m=m[o]}else m=A.ab(A.bz(o,"n",l))
m=$.fb()[B.c.C(q+m,255)]
if(!(r<g))return A.j(f,r)
f[r]=(n^m)>>>0}}return new A.eK(f)},
cB(a){var t,s,r,q,p,o,n,m,l,k,j="must be >= 1",i=a.a,h=i.length,g=this.a,f=g.length-h
if(f<0)return this
t=new Uint8Array(A.wi(g))
s=f+1
if(0>=h)return A.j(i,0)
r=A.xE(i[0])
for(g=t.length,q=0;q<s;++q){if(!(q<g))return A.j(t,q)
p=t[q]
if(p===0)continue
if(p>=1){f=$.e8()
if(!(p<256))return A.j(f,p)
f=f[p]}else f=A.ab(A.bz(p,"n",j))
o=f-r
for(n=0;n<h;++n){m=i[n]
if(m===0)continue
f=q+n
if(!(f<g))return A.j(t,f)
l=t[f]
if(m>=1){k=$.e8()
if(!(m<256))return A.j(k,m)
k=k[m]}else k=A.ab(A.bz(m,"n",j))
k=$.fb()[B.c.C(k+o,255)]
t.$flags&2&&A.R(t)
t[f]=(l^k)>>>0}}return A.k2(B.j.aO(t,s),0)}}
A.jZ.prototype={
sbY(a){this.e=u.eg.a(a)}}
A.d9.prototype={
cb(a,b,c){var t=this.e,s=a*this.a+b,r=c?2:1
t.$flags&2&&A.R(t)
if(!(s>=0&&s<t.length))return A.j(t,s)
t[s]=r},
b_(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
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
t.$flags&2&&A.R(t)
if(!(i>=0&&i<t.length))return A.j(t,i)
t[i]=h}}},
cc(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b-1
if(!(c>=0&&c<40))return A.j(B.E,c)
t=B.E[c]
for(c=t.length,s=this.e,r=this.a,q=s.length,p=0;p<c;++p)for(o=0;o<c;++o){n=t[p]
m=t[o]
l=n*r+m
if(!(l<q))return A.j(s,l)
if(s[l]!==0)continue
for(k=-2;k<=2;++k)for(l=(n+k)*r,j=k!==-2,i=k!==2,h=k===0,g=-2;g<=2;++g){f=!0
if(j)if(i){if(g!==-2)if(g!==2)e=h&&g===0
else e=f
else e=f
f=e}e=l+(m+g)
d=f?2:1
s.$flags&2&&A.R(s)
if(!(e>=0&&e<q))return A.j(s,e)
s[e]=d}}},
cd(){var t,s,r,q,p,o,n,m
for(t=this.a,s=t-8,r=this.e,q=r.length,p=8;p<s;++p){o=p*t+6
if(!(o<q))return A.j(r,o)
if(r[o]!==0)continue
n=(p&1)===0?2:1
r.$flags&2&&A.R(r)
r[o]=n}for(t=6*t,m=8;m<s;++m){o=t+m
if(!(o<q))return A.j(r,o)
if(r[o]!==0)continue
n=(m&1)===0?2:1
r.$flags&2&&A.R(r)
r[o]=n}},
by(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=A.wS((k.c.a<<3|a)>>>0)
for(t=k.a,s=t-15,r=k.e,q=!b,p=r.$flags|0,o=0;o<15;++o){n=q&&(B.c.ai(j,o)&1)===1
if(o<6){m=o*t+8
l=n?2:1
p&2&&A.R(r)
if(!(m<r.length))return A.j(r,m)
r[m]=l}else if(o<8){m=(o+1)*t+8
l=n?2:1
p&2&&A.R(r)
if(!(m<r.length))return A.j(r,m)
r[m]=l}else{m=(s+o)*t+8
l=n?2:1
p&2&&A.R(r)
if(!(m>=0&&m<r.length))return A.j(r,m)
r[m]=l}}for(s=8*t,o=0;o<15;++o){n=q&&(B.c.ai(j,o)&1)===1
if(o<8){m=s+(t-o-1)
l=n?2:1
p&2&&A.R(r)
if(!(m>=0&&m<r.length))return A.j(r,m)
r[m]=l}else{m=15-o-1
if(o<9){m=s+(m+1)
l=n?2:1
p&2&&A.R(r)
if(!(m<r.length))return A.j(r,m)
r[m]=l}else{m=s+m
l=n?2:1
p&2&&A.R(r)
if(!(m<r.length))return A.j(r,m)
r[m]=l}}}k.cb(t-8,8,q)},
bz(a){var t,s,r,q,p,o,n,m=A.wT(this.b)
for(t=this.a,s=this.e,r=!a,q=0;q<18;++q){p=r&&(B.c.ai(m,q)&1)===1
o=B.c.p(q,3)*t+(B.c.C(q,3)+t-8-3)
n=p?2:1
s.$flags&2&&A.R(s)
if(!(o>=0&&o<s.length))return A.j(s,o)
s[o]=n}for(q=0;q<18;++q){p=r&&(B.c.ai(m,q)&1)===1
o=(B.c.C(q,3)+t-8-3)*t+B.c.p(q,3)
n=p?2:1
s.$flags&2&&A.R(s)
if(!(o>=0&&o<s.length))return A.j(s,o)
s[o]=n}},
c5(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
u.bW.a(a)
t=this.a
s=t-1
for(r=this.e,q=a.length,p=r.length,o=r.$flags|0,n=s,m=-1,l=0;n>0;n-=2){if(n===6)--n
for(;;){if(!(0<=s&&s<t))break
for(k=s*t,j=0;j<2;++j){i=k+(n-j)
if(!(i>=0&&i<p))return A.j(r,i)
if(r[i]!==0)continue
h=l>>>3
g=l+1
f=h<q&&(B.c.b0(a[h],7-(l&7))&1)===1
e=B.a3.bS(f,!1)?2:1
o&2&&A.R(r)
r[i]=e
l=g}s+=m}s-=m
m=-m}},
bV(a,b){var t,s,r,q,p,o,n,m,l,k=A.wo(a)
for(t=this.a,s=b.length,r=this.e,q=r.length,p=r.$flags|0,o=0,n=0;n<t;++n)for(m=0;m<t;++m,++o){if(!(o>=0&&o<s))return A.j(b,o)
if(b[o]===0&&k.$2(n,m)){if(!(o<q))return A.j(r,o)
l=r[o]
p&2&&A.R(r)
r[o]=l^3}}}}
A.nN.prototype={
$2(a,b){return(a+b&1)===0},
$S:11}
A.nO.prototype={
$2(a,b){return(a&1)===0},
$S:11}
A.nP.prototype={
$2(a,b){return B.c.C(b,3)===0},
$S:11}
A.nQ.prototype={
$2(a,b){return B.c.C(a+b,3)===0},
$S:11}
A.nR.prototype={
$2(a,b){return(B.c.p(a,2)+B.c.p(b,3)&1)===0},
$S:11}
A.nS.prototype={
$2(a,b){var t=a*b
return B.c.C(t,2)+B.c.C(t,3)===0},
$S:11}
A.nT.prototype={
$2(a,b){var t=a*b
return(B.c.C(t,2)+B.c.C(t,3)&1)===0},
$S:11}
A.nU.prototype={
$2(a,b){return(B.c.C(a*b,3)+B.c.C(a+b,2)&1)===0},
$S:11}
A.eL.prototype={}
A.nM.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.nJ.prototype={
$0(){var t=this.b.z,s=this.a.h(0,t),r=A.q0(t==="kind"?A.q(["kind",s],u.N,u.z):A.p8("items",s))
return A.q(["unit",r.b,"places",r.a],u.N,u.K)},
$S:94}
A.lY.prototype={
$1(a){$.F=u.P.a(J.H(a,0))
return null},
$S:95}
A.lZ.prototype={
$1(a){return $.a=A.f4(J.H(a,0))},
$S:43}
A.m_.prototype={
$1(a){var t=J.Q(a)
return A.wU(A.f(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:97}
A.mh.prototype={
$1(a){var t=J.Q(a),s=u.j,r=u.S,q=A.d2(s.a(t.h(a,0)),!0,r)
r=A.d2(s.a(t.h(a,1)),!0,r)
return A.D(A.m(q),A.m(r))},
$S:44}
A.ms.prototype={
$1(a){var t=J.Q(a)
return A.T(A.f(t.h(a,0)),A.e(t.h(a,1)))},
$S:2}
A.mD.prototype={
$1(a){return A.qQ(u.P.a(J.H(a,0)),A.f($.F.h(0,"today")))},
$S:18}
A.mO.prototype={
$1(a){var t,s,r,q,p=u.g.a($.F.h(0,"holds"))
if(p==null)p=B.h
p=J.J(p,u.P)
t=J.Q(a)
s=A.f(t.h(a,0))
r=A.f(t.h(a,1))
q=A.B(t.h(a,2))
return A.qe(p,A.B(t.h(a,3)),q,r,s)},
$S:6}
A.mZ.prototype={
$1(a){var t,s,r,q,p,o,n=A.b([],u.d)
for(t=A.xz(u.P.a(J.H(a,0))),s=t.length,r=u.N,q=u.R,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p].a
n.push(A.q(["day",o[0],"grams",o[2],"weighed",o[4],"fcr_x100",o[1]],r,q))}return n},
$S:47}
A.n9.prototype={
$1(a){return A.t7($.F,u.P.a(J.H(a,0)))},
$S:27}
A.nk.prototype={
$1(a){return A.ql($.F,u.P.a(J.H(a,0)))},
$S:4}
A.nv.prototype={
$1(a){var t=J.Q(a),s=u.P,r=A.ux($.F,s.a(t.h(a,0)),s.a(t.h(a,1)))
if(r==null)t=null
else{t=A.bF(r,u.N,u.z)
t.l(0,"words",A.uw(r))}return t},
$S:27}
A.m0.prototype={
$1(a){var t,s,r,q=A.b([],u.o)
for(t=u.N,s=0;s<11;++s){r=B.el[s]
q.push(A.q(["id",r,"words",A.ed(r),"icon",A.pt(r)],t,t))}return q},
$S:13}
A.m8.prototype={
$1(a){var t=$.F,s=J.Q(a),r=A.B(s.h(a,0))
return A.ta(t,A.e(s.h(a,1)),r)},
$S:4}
A.m9.prototype={
$1(a){var t,s,r,q,p=A.b([],u.J)
for(t=u.N,s=u.K,r=0;r<4;++r){q=B.e4[r]
p.push(A.q(["id",q,"words",A.pr(q),"means",A.t9(q),"dots",A.t8(q)],t,s))}return p},
$S:28}
A.ma.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=A.b([],u.X)
for(t=u.P,s=J.Q(a),r=u.N,q=u.z,p=0;p<6;++p){o=B.d_[p]
n=t.a(s.h(a,0))
m=o==="gain_x10"?A.qf(n):A.o(t.a(n.h(0,"figures")).h(0,o))
if(A.a1(m)){n=A.M(r,q)
n.l(0,"key",o)
l=o==="no_loss_price_p"
if(l)k=$.a?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09ac\u09c7\u099a\u09b2\u09c7 \u09b2\u09cb\u0995\u09b8\u09be\u09a8, \u09e7 \u0995\u09c7\u099c\u09bf":"Below this a loss, 1 kg"
else k=A.qC(o)
n.l(0,"name",k)
n.l(0,"say",l?A.O(m,null,!1):A.kd(o,m))
n.B(0,A.un(t.a(s.h(a,0)),o))
j.push(n)}}return j},
$S:6}
A.mb.prototype={
$1(a){var t,s,r,q,p=A.uW($.F,u.P.a(J.H(a,0))),o=u.N,n=u.z,m=A.bF(p,o,n),l=A.b([],u.X)
for(t=u.j.a(p.h(0,"lines")),s=A.V(t).i("aK<1,r<d,@>>"),t=new A.aK(t,s),t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.aM(o,n)
q.B(0,r)
q.l(0,"name",A.qC(A.f(r.h(0,"key"))))
q.l(0,"say",A.kd(A.f(r.h(0,"key")),A.e(r.h(0,"value"))))
q.l(0,"say_before",r.h(0,"before")==null?null:A.kd(A.f(r.h(0,"key")),A.e(r.h(0,"before"))))
l.push(q)}m.l(0,"lines",l)
return m},
$S:4}
A.mc.prototype={
$1(a){var t=J.Q(a)
return A.tK($.F,A.f(t.h(a,0)),A.f(t.h(a,1)))},
$S:4}
A.md.prototype={
$1(a){var t=$.F,s=J.Q(a),r=A.f(s.h(a,0)),q=A.f(s.h(a,1))
return A.t6(t,A.e(s.h(a,2)),A.o(s.h(a,3)),r,q)},
$S:4}
A.me.prototype={
$1(a){return A.pq(A.f($.F.h(0,"today")))},
$S:6}
A.mf.prototype={
$1(a){var t,s,r,q=A.b([],u.o)
for(t=u.N,s=0;s<4;++s){r=B.G[s]
q.push(A.q(["id",r,"words",A.pU(r)],t,t))}return q},
$S:13}
A.mg.prototype={
$1(a){return B.L},
$S:107}
A.mi.prototype={
$1(a){var t,s,r,q="today",p=J.Q(a),o=u.P,n=o.a(p.h(a,0)),m=A.tU(n,A.f($.F.h(0,q)),A.o(p.h(a,1)))
o=A.cU(A.tY(n,A.f($.F.h(0,q))),o)
p=A.tZ(n,A.wM(n))
t=A.tT(n,A.f($.F.h(0,q)))
s=A.tX(n)
if(m==null)r=null
else{r=A.bF(m,u.N,u.z)
r.l(0,"words",A.tV(m,A.f($.F.h(0,q))))}return A.q(["rate",o,"weeks",p,"cost",t,"lots",s,"cull",r,"light",A.tW(n,A.f($.F.h(0,q)))],u.N,u.R)},
$S:19}
A.mj.prototype={
$1(a){return A.oo(A.e(J.H(a,0)))},
$S:2}
A.mk.prototype={
$1(a){var t,s,r,q,p=A.b([],u.d)
for(t=u.N,s=u.R,r=0;r<4;++r){q=B.eh[r]
p.push(A.q(["id",q,"words",A.q2(q),"days",B.f9.h(0,q)],t,s))}return p},
$S:47}
A.ml.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=u.P.a(J.H(a,0)),k=A.e(l.h(0,"eggs")),j=A.o(l.h(0,"clear")),i=A.o(l.h(0,"dead"))
if(i==null)i=0
t=A.o(l.h(0,"hatched"))
s=A.T(A.f(l.h(0,"set_on")),A.e(l.h(0,"check_day")))
l=A.T(A.f(l.h(0,"set_on")),A.e(l.h(0,"days")))
r=j==null
q=null
if(!r)if(k>0){q=u.t
p=A.b([k-j,1000],q)
q=A.b([k],q)
q=A.D(A.m(p),A.m(q))}p=t==null
o=null
if(!p)if(k>0){o=u.t
n=A.b([t,1000],o)
o=A.b([k],o)
o=A.D(A.m(n),A.m(o))}n=null
if(p||r)p=n
else{p=k-j
if(p>0){n=u.t
m=A.b([t,1000],n)
n=A.b([p],n)
n=A.D(A.m(m),A.m(n))
p=n}else p=n}return A.q(["check_on",s,"out_on",l,"fertile_x10",q,"of_all_x10",o,"of_fertile_x10",p,"left",k-(r?0:j)-i],u.N,u.z)},
$S:4}
A.mm.prototype={
$1(a){var t=u.Y.a($.F.h(0,"farm")),s=t==null?null:t.h(0,"settings")
t=u.f.b(s)?s:B.i
t=A.oy(t,A.f(J.H(a,0))).a
return A.q(["cycle",t[1],"gestation",t[3],"dry",t[2],"check",t[0],"wait",t[4]],u.N,u.I)},
$S:109}
A.mn.prototype={
$1(a){var t=u.P.a(J.H(a,0)),s=A.ul($.F,t),r=A.q9($.F,t),q=A.bF(A.oz($.F,t),u.N,u.z)
q.l(0,"standing",s)
q.l(0,"words",A.l1(s))
q.l(0,"group",r)
q.l(0,"group_name",A.en(r))
return q},
$S:4}
A.mo.prototype={
$1(a){return A.uc($.F)},
$S:6}
A.mp.prototype={
$1(a){var t,s,r,q=A.b([],u.o)
for(t=u.N,s=0;s<7;++s){r=B.c9[s]
q.push(A.q(["id",r,"words",A.en(r),"icon",A.q5(r)],t,t))}return q},
$S:13}
A.mq.prototype={
$1(a){return A.ow($.F,A.f(J.H(a,0)))},
$S:50}
A.mr.prototype={
$1(a){return A.q(["late",A.qa($.F),"day",A.ox($.F),"repeats",A.uj($.F),"sires",A.qc($.F,"sire"),"hands",A.qc($.F,"technician"),"males",A.ug($.F)],u.N,u.R)},
$S:19}
A.mt.prototype={
$1(a){var t=J.Q(a),s=A.ud($.F,u.P.a(t.h(a,0)),A.B(t.h(a,1)),A.B(t.h(a,2)))
A:{if(typeof s=="string"){t=A.u9(s)
break A}t=null
break A}return t},
$S:51}
A.mu.prototype={
$1(a){return A.ov($.F,u.P.a(J.H(a,0)))},
$S:4}
A.mv.prototype={
$1(a){return A.uf($.F)},
$S:6}
A.mw.prototype={
$1(a){return A.qd($.F,A.e(J.H(a,0)))},
$S:4}
A.mx.prototype={
$1(a){return A.qb($.F)},
$S:6}
A.my.prototype={
$1(a){return A.um($.F)},
$S:6}
A.mz.prototype={
$1(a){return A.ue($.F,u.P.a(J.H(a,0)))},
$S:6}
A.mA.prototype={
$1(a){return A.q7(A.f(J.H(a,0)))},
$S:2}
A.mB.prototype={
$1(a){var t=A.ub($.F,A.f(J.H(a,0)))
return t==null?null:t.h(0,"id")},
$S:112}
A.mC.prototype={
$1(a){return"animal:"},
$S:2}
A.mE.prototype={
$1(a){var t,s,r,q,p,o=A.b([],u.gy)
for(t=A.uk(A.e(J.H(a,0))),s=t.length,r=u.n,q=0;q<t.length;t.length===s||(0,A.G)(t),++q){p=t[q]
o.push(A.b([p.a,p.b],r))}return o},
$S:155}
A.mF.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.o,d=A.b([],e)
for(t=u.N,s=0;s<8;++s){r=B.dm[s]
d.push(A.q(["id",r,"words",A.q8(r)],t,t))}q=A.b([],e)
for(s=0;s<3;++s){r=B.dY[s]
q.push(A.q(["id",r,"words",A.q3(r)],t,t))}e=A.b([],e)
for(s=0;s<4;++s){r=B.J[s]
e.push(A.q(["id",r,"words",A.q6(r)],t,t))}p=A.b([],u.d)
for(o=u.K,s=0;s<5;++s){n=B.d1[s]
p.push(A.q(["mark",n,"words",A.ot(n),"means",A.u8(n)],t,o))}o=A.ot(null)
p.push(A.q(["mark",null,"words",o,"means",$.a?"\u098f\u0987 \u09ac\u09be\u0981\u099f \u09ac\u09a8\u09cd\u09a7":"This quarter is blind"],t,u.T))
o=u.s
m=A.b([],o)
for(n=1;n<=5;++n)m.push(A.ua(n))
l=$.a
k=l?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0, \u09b6\u09c1\u0995\u09a8\u09cb \u0993 \u0986\u09b2\u09be\u09a6\u09be \u099c\u09be\u09af\u09bc\u0997\u09be":"A clean, dry place of her own"
j=l?"\u09aa\u09c1\u09b0\u09c1 \u0996\u09a1\u09bc\u09c7\u09b0 \u09ac\u09bf\u099b\u09be\u09a8\u09be":"Thick straw to lie on"
i=l?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u0995\u09be\u09aa\u09a1\u09bc, \u0997\u09b0\u09ae \u09aa\u09be\u09a8\u09bf \u0993 \u09b8\u09be\u09ac\u09be\u09a8":"Clean cloths, warm water and soap"
h=l?"\u09a8\u09be\u09ad\u09bf\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6\u09ae\u09a4\u09cb":"Disinfectant for the navel, as the vet advised"
g=l?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7 \u0996\u09be\u0993\u09af\u09bc\u09be\u09a8\u09cb\u09b0 \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u09ac\u09cb\u09a4\u09b2 \u09ac\u09be \u09ac\u09be\u09b2\u09a4\u09bf":"A clean bottle or bucket for the first milk"
f=l?"\u09b0\u09be\u09a4\u09c7\u09b0 \u0986\u09b2\u09cb \u09ac\u09be \u099f\u09b0\u09cd\u099a":"A light for the night"
k=A.b([k,j,i,h,g,f,l?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0 \u09b9\u09be\u09a4\u09c7\u09b0 \u0995\u09be\u099b\u09c7":"The number of the vet at hand"],o)
l=$.a
j=l?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be \u0995\u09b0\u09c7 \u09a8\u09bf\u09a8, \u09aa\u09cd\u09b0\u09a6\u09be\u09b9 \u09a5\u09be\u0995\u09b2\u09c7 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a6\u09c7\u0996\u09be\u09a8":"Test the udder; see the vet first if a quarter is ill"
i=l?"\u09a6\u09be\u09a8\u09be\u09a6\u09be\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u0995\u09ae\u09be\u09a8, \u0996\u09a1\u09bc \u0993 \u09aa\u09be\u09a8\u09bf \u099a\u09b2\u09ac\u09c7":"Less concentrate; hay and water go on"
h=l?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb \u09a6\u09c1\u0987 \u09ac\u09c7\u09b2\u09be \u09a5\u09c7\u0995\u09c7 \u098f\u0995 \u09ac\u09c7\u09b2\u09be, \u09a4\u09be\u09b0\u09aa\u09b0 \u09ac\u09a8\u09cd\u09a7":"From two milkings to one, then stop"
g=l?"\u09b6\u09c7\u09b7 \u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u09aa\u09b0 \u09ac\u09be\u0981\u099f \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u09b0\u09be\u0996\u09c1\u09a8":"Keep the teats clean after the last milking"
return A.q(["signs",d,"eases",q,"quarters",e,"marks",p,"scores",m,"prepare",k,"drying",A.b([j,i,h,g,l?"\u0993\u09b2\u09be\u09a8\u09c7 \u0993\u09b7\u09c1\u09a7 \u09b2\u09be\u0997\u09ac\u09c7 \u0995\u09bf \u09a8\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"Ask the vet whether the udder needs medicine"],o)],t,u.ew)},
$S:52}
A.mG.prototype={
$1(a){return A.os($.F,A.f(J.H(a,0)))},
$S:43}
A.mH.prototype={
$1(a){var t=$.F,s=A.f(J.H(a,0)),r=A.em(t,$.bR().h(0,s).$1(t))
return A.q(["title",r.d,"icon",r.c,"words",r.e],u.N,u.T)},
$S:53}
A.mI.prototype={
$1(a){var t=J.Q(a)
return A.u3($.F,A.f(t.h(a,0)),A.f(t.h(a,1)))},
$S:4}
A.mJ.prototype={
$1(a){var t=J.Q(a)
return A.u7($.F,A.f(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:4}
A.mK.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=J.Q(a),k=A.f(l.h(a,0)),j=u.P.a(l.h(a,1))
l=$.F
t=A.em(l,$.bR().h(0,k).$1(l))
l=u.N
s=A.bF(t.aq(),l,u.z)
s.l(0,"asks",A.rg(t.f,j))
s.l(0,"lacks",A.u4($.F,k,j))
r=A.b([],u.J)
for(q=A.u5($.F,k,j),p=q.length,o=u.K,n=0;n<q.length;q.length===p||(0,A.G)(q),++n){m=q[n]
r.push(A.q(["stop",m.a,"words",m.b],l,o))}s.l(0,"notes",r)
return s},
$S:4}
A.mL.prototype={
$1(a){var t=J.Q(a)
return A.u2($.F,A.f(t.h(a,0)),u.P.a(t.h(a,1)),A.f(t.h(a,2)))},
$S:4}
A.mM.prototype={
$1(a){var t=J.Q(a)
return A.bk(A.f(t.h(a,0)),A.f(t.h(a,1)))},
$S:2}
A.mN.prototype={
$1(a){var t,s,r,q=A.b([],u.o)
for(t=u.N,s=0;s<8;++s){r=B.o[s]
q.push(A.q(["id",r,"words",A.iE(r)],t,t))}return q},
$S:13}
A.mP.prototype={
$1(a){var t=J.Q(a)
return A.oq(A.p8("items",t.h(a,0)),A.e(t.h(a,1)))},
$S:2}
A.mQ.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=A.b([],u.J)
for(t=A.vg($.F),s=t.length,r=u.N,q=u.K,p=u.o,o=0;o<t.length;t.length===s||(0,A.G)(t),++o){n=t[o]
m=n.b
l=A.vf(m)
k=A.b([],p)
for(j=J.a4(n.a);j.j();)k.push(new A.lX(j.gm()).$0())
i.push(A.q(["shelf",m,"title",l,"books",k],r,q))}return i},
$S:28}
A.lX.prototype={
$0(){var t=this.a,s=A.qH(t).a,r=u.N
return A.q(["book",t,"icon",s[1],"title",s[2],"about",s[0],"type",s[3]],r,r)},
$S:116}
A.mR.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.b([],u.X)
for(t=A.oS($.F,A.f(J.H(a,0))),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.N,q=u.z,s=s.i("h.E");t.j();){p=t.d
if(p==null)p=s.a(p)
o=A.nV(A.vc($.F,p))
n=A.aM(r,q)
n.B(0,o)
n.l(0,"record",p)
m.push(n)}return m},
$S:6}
A.mS.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h="kind",g=u.P.a(J.H(a,0)),f=A.b([],u.J)
for(t=A.ve($.F,g),s=t.length,r=u.N,q=u.K,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p].a
f.push(A.q(["icon",o[1],"words",o[3],"type",o[2],"given",o[0]],r,q))}t=A.v9($.F,g)
s=$.F
s=J.n(g.h(0,"open"),!0)&&!B.hW.A(0,g.h(0,h))&&A.os(s,A.i(g.h(0,h))+".save")&&A.aj(s,"daily")
q=A.b([],u.o)
if(J.n(g.h(0,h),"hand"))for(o=A.vk($.F,g),n=o.length,p=0;p<o.length;o.length===n||(0,A.G)(o),++p){m=o[p]
q.push(A.q(["title",m.a,"under",m.b,"value",m.c],r,r))}switch(g.h(0,h)){case"sick":o=A.vb($.F,g)
break
case"order":o=A.va($.F,g)
break
default:o=null
break}if(J.n(g.h(0,h),"contract")){n=A.b([],u.fy)
for(l=A.tN($.F,g),k=l.length,j=u.T,p=0;p<l.length;l.length===k||(0,A.G)(l),++p){i=l[p].a
n.push(A.q(["name",i[1],"ours",i[2],"theirs",i[3],"difference",i[0]],r,j))}}else n=null
return A.q(["next",f,"again",t,"ends",s,"paid",q,"text",o,"contract",n,"portions",J.n(g.h(0,h),"ration")?A.uH($.F,g):null],r,u.R)},
$S:19}
A.mT.prototype={
$1(a){var t,s,r,q=A.b([],u.o)
for(t=u.N,s=0;s<5;++s){r=B.bo[s]
q.push(A.q(["id",r,"title",A.pP(r).b,"about",A.pP(r).a],t,t))}return q},
$S:13}
A.mU.prototype={
$1(a){var t=A.tC(u.P.a(J.H(a,0)),A.f($.F.h(0,"today"))).a
return A.q(["icon",t[0],"title",t[1],"under",t[2],"value",t[3]],u.N,u.T)},
$S:53}
A.mV.prototype={
$1(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6="owes_us_p",a7="dead",a8="death_x10",a9="avg_g",b0="fcr_x100",b1="sell_on",b2=u.z,b3=A.ex(b2)
for(t=A.tD($.F),s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)b3.n(0,t[r].h(0,"id"))
t=u.X
s=A.b([],t)
for(q=A.oj($.F),p=q.length,o=u.P,n=u.s,m=u.N,l=u.t,k=u.g,r=0;r<q.length;q.length===p||(0,A.G)(q),++r){j=q[r]
i=A.aM(m,b2)
i.B(0,j)
i.l(0,"soon",b3.A(0,j.h(0,"id")))
i.l(0,"feed_words",A.tA(j))
h=A.o(j.h(0,a6))
if(h==null)h=0
g=A.o(j.h(0,"we_owe_p"))
if(g==null)g=0
if(j.h(0,a6)==null)f=a5
else{f=A.b([],n)
if(h>0||g===0){e="\u09aa\u09be\u09ac\u09c7\u09a8 "+A.O(h,a5,!0)
d=A.O(h,a5,!0)+" to get"
f.push($.a?e:d)}if(g>0){e="\u09a6\u09c7\u09ac\u09c7\u09a8 "+A.O(g,a5,!0)
d=A.O(g,a5,!0)+" to pay"
f.push($.a?e:d)}f=B.a.J(f,", ")}i.l(0,"debt",f)
f=A.b([],t)
e=k.a(j.h(0,"batches"))
e=J.J(e==null?B.h:e,o)
d=e.$ti
e=new A.l(e,e.gk(0),d.i("l<h.E>"))
d=d.i("h.E")
while(e.j()){c=e.d
if(c==null)c=d.a(c)
b=A.aM(m,b2)
b.B(0,c)
a=A.f($.F.h(0,"today"))
a0=A.e(c.h(0,"age_days"))
a1=A.w(A.y(a0),a5)+" \u09a6\u09bf\u09a8"
a0=a0===1?"1 day":A.w(A.y(a0),a5)+" days"
if($.a)a0=a1
a1=A.w(A.y(A.e(c.h(0,"left"))),a5)+"\u099f\u09bf \u0986\u099b\u09c7"
a2=A.w(A.y(A.e(c.h(0,"left"))),a5)+" birds"
a0=A.b([a0,$.a?a1:a2],n)
if(A.a1(c.h(0,a7))){a1=A.w(A.y(A.e(c.h(0,a7))),a5)+"\u099f\u09bf \u09ae\u09b0\u09c7\u099b\u09c7 ("+A.a_(A.e(c.h(0,a8)),1,a5)+"%)"
a2=A.i(c.h(0,a7))+" died ("+A.a_(A.e(c.h(0,a8)),1,a5)+"%)"
a0.push($.a?a1:a2)}if(A.a1(c.h(0,a9))){a1=A.b([A.e(c.h(0,a9))],l)
a2=A.b([10],l)
a2=A.cw(A.D(A.m(a1),A.m(a2)),2)
a1=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
a1="\u0997\u09a1\u09bc "+(a2+" "+a1)
a2=A.b([A.e(c.h(0,a9))],l)
a3=A.b([10],l)
a3=A.cw(A.D(A.m(a2),A.m(a3)),2)
a2=$.a
a4=a2?"\u0995\u09c7\u099c\u09bf":"kg"
a4="average "+(a3+" "+a4)
a0.push(a2?a1:a4)}if(A.a1(c.h(0,b0)))a0.push("FCR "+A.a_(A.e(c.h(0,b0)),2,a5))
if(typeof c.h(0,b1)=="string"){a1="\u09a4\u09c1\u09b2\u09ac\u09c7 "+A.at(A.f(c.h(0,b1)),a)
a="to be lifted "+A.at(A.f(c.h(0,b1)),a)
a0.push($.a?a1:a)}b.l(0,"words",a0)
f.push(b)}i.l(0,"batches",f)
s.push(i)}return s},
$S:6}
A.mW.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.o,f=A.b([],g)
for(t=A.uY($.F),s=t.length,r=u.N,q=0;q<t.length;t.length===s||(0,A.G)(t),++q){p=t[q]
f.push(A.q(["id",p,"icon",A.oM(p).b,"title",A.oM(p).c,"about",A.oM(p).a],r,r))}g=A.b([],g)
t=A.f($.F.h(0,"today"))
o=B.e.v(t,0,7)+"-01"
n=A.T(o,-1)
s=$.a
m=s?"\u0997\u09a4 \u09ae\u09be\u09b8":"Last month"
l=B.e.v(n,0,7)
k=s?"\u098f\u0987 \u09ae\u09be\u09b8":"This month"
s=s?"\u09b6\u09c7\u09b7 \u09ed \u09a6\u09bf\u09a8":"Last 7 days"
j=A.T(t,-6)
i=$.a?"\u098f\u0987 \u09ac\u099b\u09b0":"This year"
i=[new A.bN(l+"-01",n,m),new A.bN(o,t,k),new A.bN(j,t,s),new A.bN(B.e.v(t,0,4)+"-01-01",t,i)]
q=0
for(;q<4;++q){h=i[q]
g.push(A.q(["words",h.c,"from",h.a,"to",h.b],r,r))}t=$.a
s=t?"\u09b8\u09cb\u09ae\u09ac\u09be\u09b0":"Monday"
m=t?"\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0":"Tuesday"
l=t?"\u09ac\u09c1\u09a7\u09ac\u09be\u09b0":"Wednesday"
k=t?"\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0":"Thursday"
j=t?"\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0":"Friday"
i=t?"\u09b6\u09a8\u09bf\u09ac\u09be\u09b0":"Saturday"
return A.q(["kinds",f,"spans",g,"weekdays",A.b([s,m,l,k,j,i,t?"\u09b0\u09ac\u09bf\u09ac\u09be\u09b0":"Sunday"],u.s)],r,u.ew)},
$S:52}
A.mX.prototype={
$1(a){var t="name",s="owes_us_p",r=$.F,q=u.P.a(J.H(a,0)),p=u.f,o="\u0986\u09b8\u09b8\u09be\u09b2\u09be\u09ae\u09c1 \u0986\u09b2\u09be\u0987\u0995\u09c1\u09ae "+A.i(q.h(0,t))+"\u0964 "+A.i(p.a(r.h(0,"farm")).h(0,t))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u0986\u09aa\u09a8\u09be\u09b0 \u0995\u09be\u099b\u09c7 "+A.O(A.e(q.h(0,s)),null,!0)+" \u09ac\u09be\u0995\u09bf \u0986\u099b\u09c7\u0964 \u09b8\u09c1\u09ac\u09bf\u09a7\u09be\u09ae\u09a4\u09cb \u09a6\u09bf\u09b2\u09c7 \u0989\u09aa\u0995\u09be\u09b0 \u09b9\u09af\u09bc\u0964 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u0995\u09bf\u099b\u09c1 \u09a8\u09be \u09ae\u09bf\u09b2\u09b2\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7\u09a8\u0964"
q="Dear "+A.i(q.h(0,t))+", by the book of "+A.i(p.a(r.h(0,"farm")).h(0,t))+" "+A.O(A.e(q.h(0,s)),null,!0)+" is still open. Please pay when it suits you, and tell us if your book differs."
return $.a?o:q},
$S:2}
A.mY.prototype={
$1(a2){var t,s,r,q,p,o,n,m,l,k=null,j="state",i="count",h="lot_no",g="due_on",f=$.F,e=J.Q(a2),d=u.P,c=d.a(e.h(a2,0)),b=A.f(f.h(0,"today")),a=J.n(c.h(0,j),"done"),a0=A.B(c.h(0,"until_on")),a1=A.i(c.h(0,"name"))
f=A.kk(f,c)
if(f==null)if(c.h(0,"species")==null)f=k
else f=$.a?"\u09aa\u09c1\u09b0\u09cb \u09aa\u09be\u09b2":"The whole herd"
t=u.m
f=A.b([f,A.B(c.h(0,"way"))],t)
if(a){t=A.b([],t)
if(c.h(0,i)!=null){s=A.w(A.y(A.e(c.h(0,i))),k)+"\u099f\u09bf\u0995\u09c7"
r=A.i(c.h(0,i))+" given"
t.push($.a?s:r)}if(c.h(0,h)!=null){s="\u09ad\u09be\u09af\u09bc\u09be\u09b2 "+A.i(c.h(0,h))
r="vial "+A.i(c.h(0,h))
t.push($.a?s:r)}if(J.n(c.h(0,"cold"),!1))t.push($.a?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be\u09af\u09bc \u099b\u09bf\u09b2 \u09a8\u09be":"was not kept cold")
t.push(A.B(c.h(0,"given_by")))
B.a.B(f,t)}if(J.n(c.h(0,j),"skipped")){t="\u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09a8\u09bf: "+A.i(c.h(0,"reason"))
s="left out: "+A.i(c.h(0,"reason"))
f.push($.a?t:s)}if(J.n(c.h(0,j),"due")){t="\u09b8\u09c2\u09a4\u09cd\u09b0: "+A.i(c.h(0,"source"))
s="source: "+A.i(c.h(0,"source"))
f.push($.a?t:s)}f=A.oQ(f)
if(a||J.n(c.h(0,j),"skipped"))c=A.at(A.f(c.h(0,"done_on")),b)
else c=a0==null||a0===c.h(0,g)?A.at(A.f(c.h(0,g)),b):A.N(A.f(c.h(0,g)))+" \u2013 "+A.N(a0)
t=u.N
s=u.z
c=A.bF(A.nV(new A.bx(["farm/vial",a1,f,c])),t,s)
f=A.b([],u.X)
a1=u.g.a($.F.h(0,"items"))
a1=J.J(a1==null?B.h:a1,d)
r=a1.$ti
a1=new A.l(a1,a1.gk(0),r.i("l<h.E>"))
r=r.i("h.E")
q=u.Y
while(a1.j()){p=a1.d
if(p==null)p=r.a(p)
if(J.n(p.h(0,"kind"),"vaccine")&&p.h(0,"pack")!=null){o=A.bJ($.F,"batches",d.a(e.h(a2,0)).h(0,"batch_id"))
o=q.a(o==null?k:o.h(0,"figures"))
n=A.o(o==null?k:o.h(0,"left"))
m=A.o(p.h(0,"pack"))
l=n==null||m==null?k:B.c.X(n+m-1,m)
if(A.a1(l))f.push(A.q(["item_id",p.h(0,"id"),"n",l],t,s))}}c.l(0,"vials",f)
return c},
$S:4}
A.n_.prototype={
$1(a){var t,s,r,q=J.Q(a),p=u.P,o=u.N,n=A.bF(A.nV(A.vd($.F,p.a(q.h(a,0)))),o,u.z)
o=A.M(o,u.T)
for(t=0;t<3;++t){s=B.K[t]
r=A.f(p.a(q.h(a,0)).h(0,"last_dose_on"))
o.l(0,s,A.ee(A.o(p.a(q.h(a,0)).h(0,s+"_days")),r).a)}n.l(0,"free",o)
return n},
$S:4}
A.n0.prototype={
$1(a){var t=J.J(u.j.a(J.H(a,0)),u.N),s=A.b([],u.s)
if(t.A(t,"water")||t.A(t,"water_high"))s.push($.a?"\u09aa\u09be\u09a8\u09bf\u09b0 \u09b2\u09be\u0987\u09a8, \u09a8\u09bf\u09aa\u09b2 \u0993 \u099f\u09cd\u09af\u09be\u0982\u0995":"Water line, nipples and tank")
s.push($.a?"\u09aa\u09be\u0996\u09bf\u09b0 \u09a8\u09a1\u09bc\u09be\u099a\u09a1\u09bc\u09be \u0993 \u09a1\u09be\u0995":"How the birds move and sound")
s.push($.a?"\u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be\u09b0 \u09b0\u0982 \u0993 \u0998\u09a8\u09a4\u09cd\u09ac":"Colour and thickness of the droppings")
s.push($.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u0997\u09a8\u09cd\u09a7 \u0993 \u09ac\u09be\u09a4\u09be\u09b8":"Warmth, smell and air of the shed")
if(t.A(t,"feed")||t.A(t,"eggs"))s.push($.a?"\u0996\u09be\u09a6\u09cd\u09af \u09a8\u09a4\u09c1\u09a8 \u09ac\u09b8\u09cd\u09a4\u09be\u09b0 \u0995\u09bf \u09a8\u09be, \u09ad\u09c7\u099c\u09be \u09ac\u09be \u099b\u09a4\u09cd\u09b0\u09be\u0995 \u0986\u099b\u09c7 \u0995\u09bf \u09a8\u09be":"Whether the feed is a new bag, damp or mouldy")
if(t.A(t,"eggs"))s.push($.a?"\u0986\u09b2\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc \u09a0\u09bf\u0995 \u0986\u099b\u09c7 \u0995\u09bf \u09a8\u09be":"Whether the hours of light are right")
if(t.A(t,"dead"))s.push($.a?"\u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09bf\u0996\u09c7 \u09b0\u09be\u0996\u09c1\u09a8":"Write the signs on the dead")
return s},
$S:18}
A.n1.prototype={
$1(a){return A.t2($.F,A.e(J.H(a,0)))},
$S:4}
A.n2.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=A.b([],u.J)
for(t=A.tS($.F),s=t.length,r=u.N,q=u.K,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p].a
n=o[1]
m=o[3]
l=o[2]
k=o[0]
if(k>0){l=A.w(A.y(k),null)+"\u099f\u09bf \u09aa\u09a1\u09bc\u09c7 \u0986\u099b\u09c7"
k=""+k+" left"
l=$.a?l:k}else if(l>0){k=A.w(A.y(l),null)+"\u099f\u09bf \u09ac\u09be\u0995\u09bf"
l=""+l+" open"
if($.a)l=k}else l=$.a?"\u09b8\u09ac \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"All done"
j.push(A.q(["name",n,"under",m,"value",l,"open",o[2],"late",o[0]],r,q))}return j},
$S:28}
A.n3.prototype={
$1(a){return A.vC($.F)},
$S:4}
A.n4.prototype={
$1(a){return A.vG($.F)},
$S:6}
A.n5.prototype={
$1(a){var t=J.Q(a),s=u.P.a(t.h(a,0)),r=A.e(t.h(a,1))
t=A.e(t.h(a,2))
return A.vH(s,A.e7().gbF(),r,t)},
$S:27}
A.n6.prototype={
$1(a){return A.v1($.F,A.e(J.H(a,0)))},
$S:6}
A.n7.prototype={
$1(a){return A.v4($.F)},
$S:6}
A.n8.prototype={
$1(a){var t=J.Q(a),s=u.P,r=new A.nH()
s=A.tQ(s.a(t.h(a,0)),J.J(u.j.a(t.h(a,1)),s)).a
return A.q(["same",s[3],"ours",r.$1(s[1]),"theirs",r.$1(s[2]),"difference_p",s[0]],u.N,u.K)},
$S:30}
A.nH.prototype={
$1(a){var t,s,r,q,p,o
u.ce.a(a)
t=A.b([],u.X)
for(s=a.length,r=u.N,q=u.z,p=0;p<a.length;a.length===s||(0,A.G)(a),++p){o=a[p]
t.push(A.q(["on",o.a,"p",o.b],r,q))}return t},
$S:118}
A.na.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=new A.nG(),i=u.P.a(J.H(a,0)),h=A.b([],u.dY)
for(t=A.oS($.F,"nutrient"),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.f;t.j();){q=t.d
if(q==null)q=s.a(q)
if(J.n(q.h(0,"open"),!0)){p=A.p8("items",q.h(0,"item_id"))
if(r.b(p)){o=p.h(0,"price_p")!=null
n=p}else{n=null
o=!1}if(o){o=A.f(n.h(0,"id"))
m=A.e(n.h(0,"price_p"))
h.push(new A.dS([j.$1(q.h(0,"values")),o,A.o(q.h(0,"most_x10")),m]))}}}if(h.length===0)return null
h=A.uB(h,j.$1(i.h(0,"least")),j.$1(i.h(0,"most"))).a
t=h[1]
s=h[3]
r=h[2]
q=h[4]
o=A.b([],u.m)
for(h=h[0],m=h.length,l=0;l<h.length;h.length===m||(0,A.G)(h),++l){k=h[l]
o.push(k==="nothing"?null:A.iE(k))}return A.q(["grams",t,"kg_p",s,"holds",r,"unknown",q,"fails",o],u.N,u.K)},
$S:119}
A.nG.prototype={
$1(a){var t,s=A.M(u.N,u.S),r=(u.f.b(a)?a:B.i).gR()
r=r.gq(r)
while(r.j()){t=r.gm()
s.l(0,A.f(t.a),A.e(t.b))}return s},
$S:120}
A.nb.prototype={
$1(a){return A.uC(A.f(J.H(a,0)))},
$S:2}
A.nc.prototype={
$1(a){var t=J.Q(a)
return A.uZ($.F,A.f(t.h(a,0)),A.e(t.h(a,1)))},
$S:51}
A.nd.prototype={
$1(a){var t,s,r,q,p,o,n=u.P.a(J.H(a,0)),m=u.s,l=A.b([],m)
for(t=J.a4(u.j.a($.F.h(0,"units"))),s=u.f;t.j();){r=s.a(t.gm())
if(J.n(r.h(0,"id"),n.h(0,"unit_id")))l.push(A.i(r.h(0,"name")))}l=B.a.aI(l)
t=A.f($.F.h(0,"today"))
r=A.i(n.h(0,"name"))
m=A.b([l],m)
if(n.h(0,"at")==null)m.push($.a?"\u098f\u0996\u09a8\u0993 \u0995\u09bf\u099b\u09c1 \u09aa\u09be\u09a0\u09be\u09af\u09bc\u09a8\u09bf":"has sent nothing yet")
else if(J.n(n.h(0,"wrong"),"silent"))m.push($.a?"\u09e9 \u0998\u09a3\u09cd\u099f\u09be\u09b0 \u09ac\u09c7\u09b6\u09bf \u0996\u09ac\u09b0 \u09a8\u09c7\u0987":"no word for more than 3 hours")
else B.a.B(m,A.qG(s.a(n.h(0,"last"))))
m=B.a.J(m,", ")
if(n.h(0,"at")==null)l=null
else{l=A.e(n.h(0,"at"))
q=A.pD(l)
p=B.c.C(B.c.p(l,60)+360,1440)
o=A.oO(B.e.ap(""+B.c.p(p,60),2,"0")+":"+B.e.ap(""+B.c.C(p,60),2,"0"))
l=q===t?o:A.N(q)+", "+o}return A.nV(new A.bx(["ui/thermometer-simple",r,m,l]))},
$S:4}
A.ne.prototype={
$1(a){var t,s="\n\nHeader:\nAuthorization: Bearer ",r=J.Q(a),q=A.f(r.h(a,0))
r=A.f(r.h(a,1))
t="\u09af\u09a8\u09cd\u09a4\u09cd\u09b0\u099f\u09bf \u098f\u0987 \u09a0\u09bf\u0995\u09be\u09a8\u09be\u09af\u09bc POST \u0995\u09b0\u09ac\u09c7:\n"+q+s+r+'\nContent-Type: application/json\n\n\u09a4\u09a5\u09cd\u09af, \u09af\u09c7\u099f\u09bf \u09ae\u09be\u09aa\u09c7 \u09b6\u09c1\u09a7\u09c1 \u09b8\u09c7\u099f\u09bf:\n{"temp_c": 30.5, "humidity": 65, "ammonia_ppm": 12}\n\n\u09eb \u09a5\u09c7\u0995\u09c7 \u09e7\u09eb \u09ae\u09bf\u09a8\u09bf\u099f \u09aa\u09b0 \u09aa\u09b0 \u09aa\u09be\u09a0\u09be\u09b2\u09c7\u0987 \u09b9\u09ac\u09c7\u0964'
r="The device sends a POST to this address:\n"+q+s+r+'\nContent-Type: application/json\n\nWhat it measures, and only that:\n{"temp_c": 30.5, "humidity": 65, "ammonia_ppm": 12}\n\nOnce in 5 to 15 minutes is enough.'
return $.a?t:r},
$S:2}
A.nf.prototype={
$1(a){var t,s,r="low_p",q=u.P.a(J.H(a,0)),p=A.t4(A.f(q.h(0,"what"))),o=A.t3(A.f(q.h(0,"what"))),n=J.n(q.h(0,r),q.h(0,"high_p"))?A.O(A.e(q.h(0,r)),null,!0):A.O(A.e(q.h(0,r)),null,!0)+"\u2013"+A.O(A.e(q.h(0,"high_p")),null,!0)
if(q.h(0,"on")!=null){t=A.f($.F.h(0,"today"))
s=A.f(q.h(0,"on"))
s=B.c.p(A.A(t+"T00:00:00Z").L(A.A(s+"T00:00:00Z")).a,864e8)>3
t=s}else t=!1
return A.q(["what",p,"each",o,"price",n,"old",t],u.N,u.K)},
$S:30}
A.ng.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.b([],u.X)
for(t=A.l9($.F),s=t.length,r=u.N,q=u.z,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
n=A.aM(r,q)
n.B(0,o)
n.B(0,A.rq(A.l4($.F,o)))
m.push(n)}return m},
$S:6}
A.nh.prototype={
$1(a){return A.xw($.F)},
$S:2}
A.ni.prototype={
$1(a){var t=J.Q(a)
return A.rq(A.u_($.F,A.f(t.h(a,0)),u.P.a(t.h(a,1))))},
$S:4}
A.nj.prototype={
$1(a){return A.oI(A.f(J.H(a,0)))},
$S:2}
A.nl.prototype={
$1(a){return B.dL},
$S:18}
A.nm.prototype={
$1(a){return A.ey(A.f(J.H(a,0)))},
$S:2}
A.nn.prototype={
$1(a){return A.qM(A.f(J.H(a,0)))},
$S:2}
A.no.prototype={
$1(a){return A.l1(A.f(J.H(a,0)))},
$S:2}
A.np.prototype={
$1(a){return A.vm(A.f(J.H(a,0)))},
$S:2}
A.nq.prototype={
$1(a){var t=J.Q(a),s=u.N
return A.q(["name",A.oE(A.f(t.h(a,0))),"icon",A.uy(A.f(t.h(a,0)))],s,s)},
$S:121}
A.nr.prototype={
$1(a){return A.q(["birds",B.D,"cattle",B.v],u.N,u.dy)},
$S:122}
A.ns.prototype={
$1(a){return A.w(A.y(A.e(J.H(a,0))),null)},
$S:2}
A.nt.prototype={
$1(a){return A.w(A.f(J.H(a,0)),null)},
$S:2}
A.nu.prototype={
$1(a){var t=J.Q(a)
return A.a_(A.e(t.h(a,0)),A.e(t.h(a,1)),null)},
$S:2}
A.nw.prototype={
$1(a){return A.v0(A.f(J.H(a,0)))},
$S:50}
A.nx.prototype={
$1(a){var t=J.Q(a)
return A.O(A.e(t.h(a,0)),null,A.f4(t.h(a,1)))},
$S:2}
A.ny.prototype={
$1(a){return A.a2(A.e(J.H(a,0)))},
$S:2}
A.nz.prototype={
$1(a){return A.N(A.f(J.H(a,0)))},
$S:2}
A.nA.prototype={
$1(a){var t,s,r=A.uK(A.A(A.f(J.H(a,0))))-1
if(!(r>=0&&r<7))return A.j(B.I,r)
t=B.I[r]
r=t.a
s=t.b
return $.a?r:s},
$S:2}
A.nB.prototype={
$1(a){return A.at(A.f(J.H(a,0)),A.f($.F.h(0,"today")))},
$S:2}
A.nC.prototype={
$1(a){return A.oO(A.f(J.H(a,0)))},
$S:2}
A.nD.prototype={
$1(a){var t=J.Q(a)
return A.e7().bI(A.e(t.h(a,0)),A.o(t.h(a,1)))},
$S:2}
A.nE.prototype={
$1(a){var t=J.Q(a)
return A.e7().bJ(A.f(t.h(a,0)),A.o(t.h(a,1)))},
$S:44}
A.nF.prototype={
$1(a){return A.e7().gbK()},
$S:2}
A.m1.prototype={
$1(a){return A.qU(A.f(J.H(a,0)))},
$S:2}
A.m2.prototype={
$1(a){return A.e7().gb4()},
$S:2}
A.m3.prototype={
$1(a){return A.qT(A.f(J.H(a,0)))},
$S:2}
A.m4.prototype={
$1(a){return A.e7().av(A.e(J.H(a,0)))},
$S:2}
A.m5.prototype={
$1(a){return A.a3(A.e(J.H(a,0)))},
$S:2}
A.m6.prototype={
$1(a){return A.aA(A.e(J.H(a,0)))},
$S:2}
A.m7.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.f(J.H(a,0)),g=new A.k1(A.b([],u.v))
g.ci(h)
t=A.uO(B.O,g,1)
s=A.uQ(new A.jZ(t,B.O,t*4+17,g))
g=u.s
h=A.b([],g)
for(r=s.a,q=s.e,p=q.length,o=r-1,n=0;n<r;++n){m=A.b([],g)
for(l=n*r,k=r<=n,j=0;j<r;++j){if(k)A.ab(A.ai(n,0,o,"row",null))
if(r<=j)A.ab(A.ai(j,0,o,"col",null))
i=l+j
if(!(i<p))return A.j(q,i)
m.push(q[i]===2?"1":"0")}h.push(B.a.aI(m))}return h},
$S:18}
A.o9.prototype={
$2(a,b){var t
A.f(a)
A.f(b)
t=$.rU().h(0,a)
t.toString
return B.A.co(t.$1(u.j.a(B.A.cm(b,null))),null)},
$S:26};(function aliases(){var t=J.bE.prototype
t.bQ=t.t
t=A.h.prototype
t.bR=t.aM
t=A.p.prototype
t.bP=t.al})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1,p=hunkHelpers.installStaticTearOff
t(J,"ws","us",123)
s(J.I.prototype,"gab","A",9)
s(A.bt.prototype,"gab","A",9)
r(A.bB.prototype,"gaj","I",9)
q(A,"wF","wH",12)
r(A.ad.prototype,"gaj","I",9)
s(A.ar.prototype,"gab","A",9)
r(A.aL.prototype,"gaj","I",9)
s(A.h.prototype,"gab","A",9)
r(A.Z.prototype,"gaj","I",9)
r(A.c_.prototype,"gaj","I",9)
q(A,"xs","wg",48)
r(A.ds.prototype,"gaj","I",9)
s(A.p.prototype,"gab","A",9)
p(A,"wX",0,function(){return{culled:B.f,dead:B.f,moved:B.f,placed:B.f,sold:B.f}},["$5$culled$dead$moved$placed$sold"],["th"],124,0)
p(A,"xc",0,function(){return{avgG:B.f,birds:B.f}},["$2$avgG$birds"],["tq"],125,0)
p(A,"x8",0,function(){return{feedG:B.f,weightG:B.f}},["$2$feedG$weightG"],["tn"],126,0)
p(A,"x6",0,function(){return{ageDays:B.f,feedG:B.f,placed:B.f,weightG:B.f}},["$4$ageDays$feedG$placed$weightG"],["pE"],127,0)
p(A,"wZ",0,function(){return{costP:B.f,weightG:B.f}},["$2$costP$weightG"],["tj"],128,0)
p(A,"xk",0,function(){return{costP:B.f,priceP:B.f}},["$2$costP$priceP"],["tt"],129,0)
p(A,"xa",0,function(){return{avgG:B.f,birds:B.f,deathPer100k:B.f,feedG:B.f,feedPriceP:B.f,gainG:B.f,otherP:B.f,priceTodayP:B.f,priceTomorrowP:B.f}},["$9$avgG$birds$deathPer100k$feedG$feedPriceP$gainG$otherP$priceTodayP$priceTomorrowP"],["pF"],130,0)
p(A,"xb",0,function(){return{eggs:B.f,hens:B.f}},["$2$eggs$hens"],["tp"],131,0)
p(A,"x9",0,function(){return{eggs:B.f,feedG:B.f,feedPriceP:B.f,hens:B.f}},["$4$eggs$feedG$feedPriceP$hens"],["to"],132,0)
p(A,"x5",0,function(){return{eggs:B.f,feedP:B.f,otherP:B.f,rearP:B.f}},["$4$eggs$feedP$otherP$rearP"],["og"],133,0)
p(A,"xi",0,function(){return{costP:B.f,days:B.f,endP:B.f,months:B.f}},["$4$costP$days$endP$months"],["pL"],134,0)
p(A,"xg",0,function(){return{part:B.f,whole:B.f}},["$2$part$whole"],["tr"],135,0)
p(A,"x3",0,function(){return{apart:B.f,before:B.f,need:B.f,now:B.f}},["$4$apart$before$need$now"],["pC"],136,0)
p(A,"x7",0,function(){return{baseFatX100:B.f,baseP:B.f,fatX100:B.f,stepP:B.f}},["$4$baseFatX100$baseP$fatX100$stepP"],["tm"],137,0)
p(A,"wY",0,function(){return{cycleDays:B.f,dryDays:B.f,gestationDays:B.f,served:B.f}},["$4$cycleDays$dryDays$gestationDays$served"],["ti"],138,0)
p(A,"xf",0,function(){return{calved:B.f,goal:B.f,served:null,today:B.f}},["$4$calved$goal$served$today"],["pJ"],139,0)
p(A,"xe",0,function(){return{cycleDays:B.f,from:B.f,last:B.f}},["$3$cycleDays$from$last"],["oh"],140,0)
p(A,"xl",0,function(){return{minute:B.f,seen:B.f}},["$2$minute$seen"],["tu"],141,0)
p(A,"xm",0,function(){return{girthCm:B.f,lengthCm:B.f}},["$2$girthCm$lengthCm"],["tw"],142,0)
p(A,"x1",0,function(){return{days:B.f,fromG:B.f,toG:B.f}},["$3$days$fromG$toG"],["pB"],143,0)
p(A,"xd",0,function(){return{day:B.f,month:B.f,year:B.f}},["$3$day$month$year"],["pH"],144,0)
p(A,"x2",0,function(){return{perDay:B.f,stock:B.f}},["$2$perDay$stock"],["tl"],145,0)
p(A,"wW",0,function(){return{priceP:B.f,qty:B.f}},["$2$priceP$qty"],["tf"],146,0)
p(A,"x_",0,function(){return{cashP:B.f,creditP:B.f,days:B.f}},["$3$cashP$creditP$days"],["pA"],147,0)
p(A,"xh",0,function(){return{fixedG:B.f,milkMl:B.f,per100kgG:B.f,perLitreG:B.f,pregnant:B.f,pregnantG:B.f,weightG:B.f}},["$7$fixedG$milkMl$per100kgG$perLitreG$pregnant$pregnantG$weightG"],["pK"],148,0)
p(A,"xp",0,function(){return{days:B.f,lastDose:B.f}},["$2$days$lastDose"],["ee"],149,0)
p(A,"xj",0,function(){return{days:B.f,lastDose:B.f,today:B.f}},["$3$days$lastDose$today"],["ts"],150,0)
p(A,"x0",0,function(){return{birds:B.f,capacity:B.f,lengthCm:B.f,sqftX100:B.f,widthCm:B.f}},["$5$birds$capacity$lengthCm$sqftX100$widthCm"],["tk"],151,0)
p(A,"xo",0,function(){return{least:B.f,times:B.f,value:B.f,yesterday:B.f}},["$4$least$times$value$yesterday"],["ty"],152,0)
p(A,"wV",0,function(){return{on:B.f,placedOn:B.f}},["$2$on$placedOn"],["td"],153,0)
p(A,"x4",0,function(){return{utcSeconds:B.f}},["$1$utcSeconds"],["pD"],154,0)
p(A,"xn",0,function(){return{lastServerSeconds:B.f,phoneSeconds:B.f}},["$2$lastServerSeconds$phoneSeconds"],["tx"],113,0)
p(A,"oc",1,function(){return{bangla:null,short:!1}},["$3$bangla$short","$1"],["O",function(a){return A.O(a,null,!1)}],104,0)
q(A,"rA","a3",17)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.K,null)
r(A.K,[A.oC,J.er,A.dc,J.bf,A.p,A.cM,A.Z,A.bC,A.a5,A.h,A.kj,A.l,A.d3,A.aI,A.c6,A.dd,A.cT,A.dm,A.d6,A.aF,A.bi,A.bK,A.bq,A.P,A.c_,A.cN,A.ca,A.bI,A.et,A.li,A.jR,A.lR,A.ju,A.d1,A.bZ,A.bY,A.bX,A.dv,A.dn,A.df,A.f3,A.lH,A.lU,A.b2,A.f_,A.lS,A.ce,A.f1,A.cb,A.du,A.e5,A.ei,A.ek,A.lO,A.lV,A.ak,A.bg,A.bT,A.lJ,A.eC,A.de,A.lK,A.hz,A.eq,A.W,A.c1,A.c4,A.k,A.L,A.di,A.jY,A.d8,A.eJ,A.eH,A.eI,A.ji,A.k1,A.eK,A.jZ,A.d9,A.eL])
r(J.er,[J.cV,J.cX,J.cZ,J.cq,J.cr,J.cp,J.bD])
r(J.cZ,[J.bE,J.I,A.c0,A.d4])
r(J.bE,[J.eD,J.c7,J.bl])
s(J.es,A.dc)
s(J.jj,J.I)
r(J.cp,[J.cW,J.eu])
r(A.p,[A.bt,A.S,A.bm,A.C,A.c5,A.bo,A.dl,A.aW,A.bW,A.c9,A.eV,A.f2,A.bO])
r(A.bt,[A.bS,A.e6])
s(A.dr,A.bS)
s(A.dq,A.e6)
s(A.aK,A.dq)
r(A.Z,[A.bB,A.aL,A.ds])
r(A.bC,[A.eg,A.eh,A.fH,A.eS,A.o5,A.o7,A.jv,A.lM,A.lG,A.h7,A.h8,A.fg,A.jo,A.jq,A.jr,A.fw,A.fr,A.k8,A.ka,A.k6,A.k7,A.k4,A.fP,A.fX,A.fY,A.fQ,A.fR,A.fS,A.fT,A.fZ,A.fN,A.fm,A.fn,A.fp,A.fo,A.fA,A.fB,A.fC,A.fE,A.fD,A.h_,A.h1,A.fK,A.fL,A.hh,A.hi,A.hk,A.hl,A.ho,A.hp,A.o1,A.iv,A.iw,A.hE,A.hF,A.hG,A.hR,A.i1,A.ic,A.ip,A.ir,A.is,A.it,A.iu,A.hH,A.hI,A.hJ,A.hK,A.hL,A.hM,A.hN,A.hO,A.hP,A.hQ,A.hS,A.hT,A.hU,A.hV,A.hW,A.hX,A.hY,A.hZ,A.i_,A.i0,A.i2,A.i3,A.i4,A.i5,A.i6,A.i7,A.i8,A.i9,A.ia,A.ib,A.id,A.ie,A.ig,A.ih,A.ii,A.ij,A.hD,A.ik,A.il,A.im,A.io,A.iq,A.hA,A.ix,A.iy,A.iz,A.iA,A.iB,A.hC,A.hB,A.iG,A.j4,A.iI,A.j_,A.iN,A.j9,A.j8,A.iP,A.iQ,A.iW,A.iU,A.iY,A.iV,A.iJ,A.jg,A.jb,A.jc,A.jf,A.je,A.jJ,A.jL,A.jM,A.jN,A.jO,A.jK,A.jE,A.jF,A.jH,A.jI,A.lr,A.ll,A.lC,A.ly,A.lv,A.lw,A.lA,A.l3,A.nZ,A.nY,A.hy,A.hw,A.ht,A.hu,A.hv,A.ko,A.kC,A.kn,A.ky,A.kx,A.kv,A.kr,A.ks,A.kp,A.kq,A.kz,A.kH,A.kD,A.kJ,A.kE,A.kO,A.kS,A.kL,A.l_,A.kV,A.kU,A.kZ,A.hb,A.hc,A.hg,A.hd,A.ke,A.kh,A.kf,A.la,A.lb,A.ld,A.le,A.lf,A.lh,A.l7,A.k_,A.nM,A.lY,A.lZ,A.m_,A.mh,A.ms,A.mD,A.mO,A.mZ,A.n9,A.nk,A.nv,A.m0,A.m8,A.m9,A.ma,A.mb,A.mc,A.md,A.me,A.mf,A.mg,A.mi,A.mj,A.mk,A.ml,A.mm,A.mn,A.mo,A.mp,A.mq,A.mr,A.mt,A.mu,A.mv,A.mw,A.mx,A.my,A.mz,A.mA,A.mB,A.mC,A.mE,A.mF,A.mG,A.mH,A.mI,A.mJ,A.mK,A.mL,A.mM,A.mN,A.mP,A.mQ,A.mR,A.mS,A.mT,A.mU,A.mV,A.mW,A.mX,A.mY,A.n_,A.n0,A.n1,A.n2,A.n3,A.n4,A.n5,A.n6,A.n7,A.n8,A.nH,A.na,A.nG,A.nb,A.nc,A.nd,A.ne,A.nf,A.ng,A.nh,A.ni,A.nj,A.nl,A.nm,A.nn,A.no,A.np,A.nq,A.nr,A.ns,A.nt,A.nu,A.nw,A.nx,A.ny,A.nz,A.nA,A.nB,A.nC,A.nD,A.nE,A.nF,A.m1,A.m2,A.m3,A.m4,A.m5,A.m6,A.m7])
r(A.eg,[A.fJ,A.jV,A.h2,A.o_,A.iD,A.iL,A.j1,A.iS,A.j6,A.j7,A.iX,A.jz,A.hs,A.kw,A.kt,A.ku,A.kA,A.l0,A.he,A.jX,A.nJ,A.lX])
r(A.eh,[A.fI,A.jW,A.jk,A.o6,A.jw,A.lP,A.lF,A.nW,A.jQ,A.fh,A.fi,A.fj,A.fk,A.fl,A.jU,A.h9,A.js,A.jt,A.jp,A.fs,A.ft,A.fu,A.fv,A.kc,A.k9,A.kb,A.k5,A.fV,A.fW,A.fU,A.fO,A.fq,A.fx,A.fy,A.fF,A.fz,A.h4,A.fM,A.hj,A.hq,A.hm,A.hn,A.o0,A.o2,A.iC,A.iZ,A.iM,A.iO,A.j2,A.iT,A.ja,A.j0,A.iR,A.jd,A.jP,A.jB,A.jC,A.jD,A.jG,A.jx,A.jA,A.jy,A.ls,A.lt,A.lu,A.lm,A.lp,A.lo,A.lq,A.lz,A.lx,A.lB,A.lD,A.ki,A.l5,A.k3,A.hx,A.hr,A.kl,A.kB,A.kI,A.kG,A.kF,A.kQ,A.kX,A.kY,A.kW,A.kR,A.hf,A.lc,A.lg,A.l6,A.l8,A.nN,A.nO,A.nP,A.nQ,A.nR,A.nS,A.nT,A.nU,A.o9])
r(A.a5,[A.d0,A.dh,A.ev,A.eU,A.eN,A.eZ,A.d_,A.eb,A.ba,A.eB,A.dk,A.eT,A.ct,A.ej])
s(A.cx,A.h)
s(A.cl,A.cx)
r(A.S,[A.a8,A.cS,A.ag,A.ah,A.a6,A.dt])
r(A.a8,[A.dg,A.b0,A.b1,A.f0])
s(A.cQ,A.bm)
s(A.cR,A.c5)
s(A.cn,A.bo)
s(A.cm,A.bW)
r(A.P,[A.aq,A.aB,A.a9])
r(A.aq,[A.x,A.bu,A.dy,A.dz,A.dA,A.cd,A.dB,A.dC,A.bL,A.bv,A.bM,A.dD,A.cy,A.dE])
r(A.aB,[A.al,A.bw,A.dF,A.dG,A.dH,A.dI,A.dJ,A.cz,A.bN,A.v,A.av,A.dK])
r(A.a9,[A.aJ,A.a0,A.cA,A.cB,A.dL,A.dM,A.dN,A.dO,A.dP,A.dQ,A.dR,A.dS,A.bx,A.dT,A.dU,A.dV,A.dW,A.cC,A.dX,A.dY,A.dZ])
s(A.cD,A.c_)
s(A.c8,A.cD)
s(A.cO,A.c8)
s(A.ad,A.cN)
r(A.bI,[A.cP,A.e_])
s(A.ar,A.cP)
s(A.d7,A.dh)
r(A.eS,[A.eR,A.ck])
r(A.d4,[A.ez,A.bn])
s(A.dw,A.bn)
s(A.dx,A.dw)
s(A.bG,A.dx)
r(A.bG,[A.eA,A.d5])
s(A.e0,A.eZ)
s(A.b4,A.e_)
s(A.ew,A.d_)
s(A.jl,A.ei)
r(A.ek,[A.jn,A.jm,A.lk])
s(A.lN,A.lO)
r(A.ba,[A.da,A.eo])
r(A.lJ,[A.k0,A.cs])
t(A.cx,A.bK)
t(A.e6,A.h)
t(A.dw,A.h)
t(A.dx,A.bi)
t(A.cD,A.e5)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",U:"double",ax:"num",d:"String",t:"bool",c1:"Null",u:"List",K:"Object",r:"Map",aQ:"JSObject"},mangledNames:{},types:["L(r<d,@>)","t(r<d,@>)","d(u<@>)","c(c,c)","r<d,@>(u<@>)","c(r<d,@>,r<d,@>)","u<r<d,@>>(u<@>)","c(c,r<d,@>)","t(d)","t(K?)","c(d)","t(c,c)","d(bc)","u<r<d,d>>(u<@>)","r<d,@>()","c?(r<d,@>)","t(c)","d(c)","u<d>(u<@>)","r<d,K?>(u<@>)","d?(d)","c(+amountP,birds,weightG(c,c,c))","t(r<@,@>)","c(c,d)","U(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))","c?(d)","d(d,d)","r<d,@>?(u<@>)","u<r<d,K>>(u<@>)","c(r<d,@>)","r<d,K>(u<@>)","@(d)","c(+on,p(d,c),+on,p(d,c))","~(K?,K?)","d(d)","t(k)","u<r<d,@>>()","~(d,c)","c(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))","U(U,U)","+icon,title,under,value(d,d,d?,d?)()","t(W<@,@>)","c(W<@,@>,W<@,@>)","t(u<@>)","c(u<@>)","~(cu,@)","c(d?)","u<r<d,K?>>(u<@>)","@(@)","W<d,c>(W<d,c>,W<d,c>)","c?(u<@>)","d?(u<@>)","r<d,u<K>>(u<@>)","r<d,d?>(u<@>)","d(p<d?>)","c?(r<d,@>,d)","t(d,c)","c(c(+holds,id,mostX10,priceP(r<d,c>,d,c?,c)))","t(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))","au<d>(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))","au<d>(au<d>,au<d>)","@(@,d)","+day,fcrX100,grams,noLossP,weighed(c,c?,c,c?,t)()","t(u<U>,c)","U()","~(@,@)","c(c,r<@,@>)","d(d,d?)","c(+day,key,time,title(d,d,d,d),+day,key,time,title(d,d,d,d))","t(+day,key,time,title(d,d,d,d))","d?(d,K?)","bA(bA,c)","c(c,@)","+icon,title,under(d,d,d)()","+icon,title,under,value(d,d,d?,d?)(d,p<d?>[d?])","d?()","~(d,@)","u<+(d,d,d,r<d,@>)>()","+fails,grams,holds,kgP,unknown(u<d>,r<d,c>,r<d,c>,c,u<d>)(u<d>)","c?(d,d)","u<c?>(c?(d))","t(K)","ax(ax,c)","+difference,name,ours,theirs(d?,d,d?,d?)()","d()","r<d,@>?(d)","+late,name,open,under,work(c,d,c,d,t)()","c(+late,name,open,under,work(c,d,c,d,t),+late,name,open,under,work(c,d,c,d,t))","~(d,d{about:d?,more:r<d,@>,n:c?,time:d?})","t(+day,min(c,c?))","+day,min(c,c?)(+day,min(c,c?),+day,min(c,c?))","d(r<d,@>)","u<c?>()","c(c)","r<d,K>()","c1(u<@>)","c?(c,d{times:c})","K?(u<@>)","+stop,words(t,d)()","c(r<@,@>,r<@,@>)","c?(u<r<d,@>>,c?(r<d,@>))","c(p<r<d,@>>,d)","r<d,r<d,@>>()","~(d?,d,d[d?])","d(c{bangla:t?,short:t})","c(+(c,r<d,@>),+(c,r<d,@>))","r<d,@>(r<d,@>)","r<d,c>(u<@>)","c?(p<c>)","r<d,c?>(u<@>)","c(au<d>)","+value,what(d,d)(d,d,d)","@(u<@>)","c({lastServerSeconds!c,phoneSeconds!c})","c(W<d,c>,W<d,c>)","u<U>?(u<U>,r<d,c>,r<d,c>)","r<d,d>()","~(U(+holds,id,mostX10,priceP(r<d,c>,d,c?,c)),U)","u<r<d,@>>(u<+on,p(d,c)>)","r<d,K>?(u<@>)","r<d,c>(K?)","r<d,d>(u<@>)","r<d,u<d>>(u<@>)","c(@,@)","c({culled!c,dead!c,moved!c,placed!c,sold!c})","c({avgG!c,birds!c})","c?({feedG!c,weightG!c})","c?({ageDays!c,feedG!c,placed!c,weightG!c})","c?({costP!c,weightG!c})","d({costP!c,priceP!c})","+advice,gainP(d,c)({avgG!c,birds!c,deathPer100k!c,feedG!c,feedPriceP!c,gainG!c,otherP!c,priceTodayP!c,priceTomorrowP!c})","c?({eggs!c,hens!c})","c?({eggs!c,feedG!c,feedPriceP!c,hens!c})","c?({eggs!c,feedP!c,otherP!c,rearP!c})","c({costP!c,days!c,endP!c,months!c})","c?({part!c,whole!c})","c?({apart!c,before!c,need!c,now!c})","c({baseFatX100!c,baseP!c,fatX100!c,stepP!c})","+calving,dryOff,returnCheck(d,d,d)({cycleDays!c,dryDays!c,gestationDays!c,served!d})","+lost,open(c,c)({calved!d,goal!c,served:d?,today!d})","d({cycleDays!c,from!d,last!d})","+minute,on(c,d)({minute!c,seen!d})","c({girthCm!c,lengthCm!c})","c?({days!c,fromG!c,toG!c})","d({day!c,month!c,year!c})","c?({perDay!c,stock!c})","c({priceP!c,qty!c})","+extraP,percentX10,yearPercent(c,c?,c?)({cashP!c,creditP!c,days!c})","c?({fixedG!c,milkMl!c,per100kgG!c,perLitreG!c,pregnant!t,pregnantG!c,weightG!c?})","+freeFrom,heldThrough,known(d?,d?,t)({days!c?,lastDose!d})","t({days!c?,lastDose!d,today!d})","t({birds!c,capacity!c?,lengthCm!c?,sqftX100!c?,widthCm!c?})","t({least!c,times!c,value!c,yesterday!c?})","c({on!d,placedOn!d})","d({utcSeconds!c})","u<u<U>>(u<@>)","c(r<@,@>?,d)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.x&&a.b(c.a)&&b.b(c.b),"2;about,title":(a,b)=>c=>c instanceof A.bu&&a.b(c.a)&&b.b(c.b),"2;advice,gainP":(a,b)=>c=>c instanceof A.dy&&a.b(c.a)&&b.b(c.b),"2;books,shelf":(a,b)=>c=>c instanceof A.dz&&a.b(c.a)&&b.b(c.b),"2;day,grams":(a,b)=>c=>c instanceof A.dA&&a.b(c.a)&&b.b(c.b),"2;day,min":(a,b)=>c=>c instanceof A.cd&&a.b(c.a)&&b.b(c.b),"2;lost,open":(a,b)=>c=>c instanceof A.dB&&a.b(c.a)&&b.b(c.b),"2;minute,on":(a,b)=>c=>c instanceof A.dC&&a.b(c.a)&&b.b(c.b),"2;on,p":(a,b)=>c=>c instanceof A.bL&&a.b(c.a)&&b.b(c.b),"2;places,unit":(a,b)=>c=>c instanceof A.bv&&a.b(c.a)&&b.b(c.b),"2;stop,words":(a,b)=>c=>c instanceof A.bM&&a.b(c.a)&&b.b(c.b),"2;under,value":(a,b)=>c=>c instanceof A.dD&&a.b(c.a)&&b.b(c.b),"2;value,what":(a,b)=>c=>c instanceof A.cy&&a.b(c.a)&&b.b(c.b),"2;x,y":(a,b)=>c=>c instanceof A.dE&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.al&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;about,icon,title":(a,b,c)=>d=>d instanceof A.bw&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;amountP,birds,weightG":(a,b,c)=>d=>d instanceof A.dF&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;buy,packs,total":(a,b,c)=>d=>d instanceof A.dG&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;calving,dryOff,returnCheck":(a,b,c)=>d=>d instanceof A.dH&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;extraP,percentX10,yearPercent":(a,b,c)=>d=>d instanceof A.dI&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;feedP,profitP,saleP":(a,b,c)=>d=>d instanceof A.dJ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;freeFrom,heldThrough,known":(a,b,c)=>d=>d instanceof A.cz&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;from,to,words":(a,b,c)=>d=>d instanceof A.bN&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,title,under":(a,b,c)=>d=>d instanceof A.v&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,value,words":(a,b,c)=>d=>d instanceof A.av&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;title,under,value":(a,b,c)=>d=>d instanceof A.dK&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.aJ&&A.an(a,b.a),"4;about,icon,title,type":a=>b=>b instanceof A.a0&&A.an(a,b.a),"4;at,p,way,what":a=>b=>b instanceof A.cA&&A.an(a,b.a),"4;average,changeX10,estimated,signal":a=>b=>b instanceof A.cB&&A.an(a,b.a),"4;bonusP,cutP,feeP,totalP":a=>b=>b instanceof A.dL&&A.an(a,b.a),"4;day,key,time,title":a=>b=>b instanceof A.dM&&A.an(a,b.a),"4;difference,name,ours,theirs":a=>b=>b instanceof A.dP&&A.an(a,b.a),"4;differenceP,onlyOurs,onlyTheirs,pairs":a=>b=>b instanceof A.dN&&A.an(a,b.a),"4;differenceP,onlyOurs,onlyTheirs,same":a=>b=>b instanceof A.dO&&A.an(a,b.a),"4;endP,lowOn,lowP,shortOn":a=>b=>b instanceof A.dQ&&A.an(a,b.a),"4;given,icon,type,words":a=>b=>b instanceof A.dR&&A.an(a,b.a),"4;holds,id,mostX10,priceP":a=>b=>b instanceof A.dS&&A.an(a,b.a),"4;icon,title,under,value":a=>b=>b instanceof A.bx&&A.an(a,b.a),"4;late,name,open,under":a=>b=>b instanceof A.dT&&A.an(a,b.a),"5;absentX2,earnedP,leftP,paidP,presentX2":a=>b=>b instanceof A.dU&&A.an(a,b.a),"5;check,cycle,dry,gestation,wait":a=>b=>b instanceof A.dV&&A.an(a,b.a),"5;day,fcrX100,grams,noLossP,weighed":a=>b=>b instanceof A.dW&&A.an(a,b.a),"5;fails,grams,holds,kgP,unknown":a=>b=>b instanceof A.cC&&A.an(a,b.a),"5;late,name,open,under,work":a=>b=>b instanceof A.dX&&A.an(a,b.a),"6;leftP,oldestOn,over90,to30,to60,to90":a=>b=>b instanceof A.dY&&A.an(a,b.a),"7;birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG":a=>b=>b instanceof A.dZ&&A.an(a,b.a)}}
A.w3(v.typeUniverse,JSON.parse('{"bl":"bE","eD":"bE","c7":"bE","y0":"c0","cV":{"t":[],"az":[]},"cX":{"az":[]},"cZ":{"aQ":[]},"bE":{"aQ":[]},"I":{"u":["1"],"S":["1"],"aQ":[],"p":["1"]},"es":{"dc":[]},"jj":{"I":["1"],"u":["1"],"S":["1"],"aQ":[],"p":["1"]},"bf":{"X":["1"]},"cp":{"U":[],"ax":[],"aE":["ax"]},"cW":{"U":[],"c":[],"ax":[],"aE":["ax"],"az":[]},"eu":{"U":[],"ax":[],"aE":["ax"],"az":[]},"bD":{"d":[],"aE":["d"],"jT":[],"az":[]},"bt":{"p":["2"]},"cM":{"X":["2"]},"bS":{"bt":["1","2"],"p":["2"],"p.E":"2"},"dr":{"bS":["1","2"],"bt":["1","2"],"S":["2"],"p":["2"],"p.E":"2"},"dq":{"h":["2"],"u":["2"],"bt":["1","2"],"S":["2"],"p":["2"]},"aK":{"dq":["1","2"],"h":["2"],"u":["2"],"bt":["1","2"],"S":["2"],"p":["2"],"h.E":"2","p.E":"2"},"bB":{"Z":["3","4"],"r":["3","4"],"Z.K":"3","Z.V":"4"},"d0":{"a5":[]},"cl":{"h":["c"],"bK":["c"],"u":["c"],"S":["c"],"p":["c"],"h.E":"c","bK.E":"c"},"S":{"p":["1"]},"a8":{"S":["1"],"p":["1"]},"dg":{"a8":["1"],"S":["1"],"p":["1"],"a8.E":"1","p.E":"1"},"l":{"X":["1"]},"bm":{"p":["2"],"p.E":"2"},"cQ":{"bm":["1","2"],"S":["2"],"p":["2"],"p.E":"2"},"d3":{"X":["2"]},"b0":{"a8":["2"],"S":["2"],"p":["2"],"a8.E":"2","p.E":"2"},"C":{"p":["1"],"p.E":"1"},"aI":{"X":["1"]},"c5":{"p":["1"],"p.E":"1"},"cR":{"c5":["1"],"S":["1"],"p":["1"],"p.E":"1"},"c6":{"X":["1"]},"bo":{"p":["1"],"p.E":"1"},"cn":{"bo":["1"],"S":["1"],"p":["1"],"p.E":"1"},"dd":{"X":["1"]},"cS":{"S":["1"],"p":["1"],"p.E":"1"},"cT":{"X":["1"]},"dl":{"p":["1"],"p.E":"1"},"dm":{"X":["1"]},"aW":{"p":["1"],"p.E":"1"},"d6":{"X":["1"]},"bW":{"p":["+(c,1)"],"p.E":"+(c,1)"},"cm":{"bW":["1"],"S":["+(c,1)"],"p":["+(c,1)"],"p.E":"+(c,1)"},"aF":{"X":["+(c,1)"]},"cx":{"h":["1"],"bK":["1"],"u":["1"],"S":["1"],"p":["1"]},"b1":{"a8":["1"],"S":["1"],"p":["1"],"a8.E":"1","p.E":"1"},"bq":{"cu":[]},"x":{"aq":[],"P":[]},"bu":{"aq":[],"P":[]},"dy":{"aq":[],"P":[]},"dz":{"aq":[],"P":[]},"dA":{"aq":[],"P":[]},"cd":{"aq":[],"P":[]},"dB":{"aq":[],"P":[]},"dC":{"aq":[],"P":[]},"bL":{"aq":[],"P":[]},"bv":{"aq":[],"P":[]},"bM":{"aq":[],"P":[]},"dD":{"aq":[],"P":[]},"cy":{"aq":[],"P":[]},"dE":{"aq":[],"P":[]},"al":{"aB":[],"P":[]},"bw":{"aB":[],"P":[]},"dF":{"aB":[],"P":[]},"dG":{"aB":[],"P":[]},"dH":{"aB":[],"P":[]},"dI":{"aB":[],"P":[]},"dJ":{"aB":[],"P":[]},"cz":{"aB":[],"P":[]},"bN":{"aB":[],"P":[]},"v":{"aB":[],"P":[]},"av":{"aB":[],"P":[]},"dK":{"aB":[],"P":[]},"aJ":{"a9":[],"P":[]},"a0":{"a9":[],"P":[]},"cA":{"a9":[],"P":[]},"cB":{"a9":[],"P":[]},"dL":{"a9":[],"P":[]},"dM":{"a9":[],"P":[]},"dN":{"a9":[],"P":[]},"dO":{"a9":[],"P":[]},"dP":{"a9":[],"P":[]},"dQ":{"a9":[],"P":[]},"dR":{"a9":[],"P":[]},"dS":{"a9":[],"P":[]},"bx":{"a9":[],"P":[]},"dT":{"a9":[],"P":[]},"dU":{"a9":[],"P":[]},"dV":{"a9":[],"P":[]},"dW":{"a9":[],"P":[]},"cC":{"a9":[],"P":[]},"dX":{"a9":[],"P":[]},"dY":{"a9":[],"P":[]},"dZ":{"a9":[],"P":[]},"cO":{"c8":["1","2"],"cD":["1","2"],"c_":["1","2"],"e5":["1","2"],"r":["1","2"]},"cN":{"r":["1","2"]},"ad":{"cN":["1","2"],"r":["1","2"]},"c9":{"p":["1"],"p.E":"1"},"ca":{"X":["1"]},"cP":{"bI":["1"],"au":["1"],"S":["1"],"p":["1"]},"ar":{"cP":["1"],"bI":["1"],"au":["1"],"S":["1"],"p":["1"]},"et":{"qg":[]},"d7":{"a5":[]},"ev":{"a5":[]},"eU":{"a5":[]},"bC":{"bV":[]},"eg":{"bV":[]},"eh":{"bV":[]},"eS":{"bV":[]},"eR":{"bV":[]},"ck":{"bV":[]},"eN":{"a5":[]},"aL":{"Z":["1","2"],"qm":["1","2"],"r":["1","2"],"Z.K":"1","Z.V":"2"},"ag":{"S":["1"],"p":["1"],"p.E":"1"},"d1":{"X":["1"]},"ah":{"S":["1"],"p":["1"],"p.E":"1"},"bZ":{"X":["1"]},"a6":{"S":["W<1,2>"],"p":["W<1,2>"],"p.E":"W<1,2>"},"bY":{"X":["W<1,2>"]},"aq":{"P":[]},"aB":{"P":[]},"a9":{"P":[]},"bX":{"uT":[],"jT":[]},"dv":{"db":[],"bc":[]},"eV":{"p":["db"],"p.E":"db"},"dn":{"X":["db"]},"df":{"bc":[]},"f2":{"p":["bc"],"p.E":"bc"},"f3":{"X":["bc"]},"c0":{"aQ":[],"az":[]},"d4":{"aQ":[]},"ez":{"aQ":[],"az":[]},"bn":{"cY":["1"],"aQ":[]},"bG":{"h":["c"],"bn":["c"],"u":["c"],"cY":["c"],"S":["c"],"aQ":[],"p":["c"],"bi":["c"]},"eA":{"bG":[],"oX":[],"h":["c"],"bn":["c"],"u":["c"],"cY":["c"],"S":["c"],"aQ":[],"p":["c"],"bi":["c"],"az":[],"h.E":"c","bi.E":"c"},"d5":{"bG":[],"oY":[],"h":["c"],"bn":["c"],"u":["c"],"cY":["c"],"S":["c"],"aQ":[],"p":["c"],"bi":["c"],"az":[],"h.E":"c","bi.E":"c"},"eZ":{"a5":[]},"e0":{"a5":[]},"ce":{"X":["1"]},"bO":{"p":["1"],"p.E":"1"},"b4":{"e_":["1"],"bI":["1"],"qn":["1"],"au":["1"],"S":["1"],"p":["1"]},"cb":{"X":["1"]},"h":{"u":["1"],"S":["1"],"p":["1"]},"Z":{"r":["1","2"]},"dt":{"S":["2"],"p":["2"],"p.E":"2"},"du":{"X":["2"]},"c_":{"r":["1","2"]},"c8":{"cD":["1","2"],"c_":["1","2"],"e5":["1","2"],"r":["1","2"]},"bI":{"au":["1"],"S":["1"],"p":["1"]},"e_":{"bI":["1"],"au":["1"],"S":["1"],"p":["1"]},"ds":{"Z":["d","@"],"r":["d","@"],"Z.K":"d","Z.V":"@"},"f0":{"a8":["d"],"S":["d"],"p":["d"],"a8.E":"d","p.E":"d"},"d_":{"a5":[]},"ew":{"a5":[]},"bA":{"aE":["bA"]},"bg":{"aE":["bg"]},"U":{"ax":[],"aE":["ax"]},"bT":{"aE":["bT"]},"c":{"ax":[],"aE":["ax"]},"u":{"S":["1"],"p":["1"]},"ax":{"aE":["ax"]},"db":{"bc":[]},"au":{"S":["1"],"p":["1"]},"d":{"aE":["d"],"jT":[]},"ak":{"bA":[],"aE":["bA"]},"eb":{"a5":[]},"dh":{"a5":[]},"ba":{"a5":[]},"da":{"a5":[]},"eo":{"a5":[]},"eB":{"a5":[]},"dk":{"a5":[]},"eT":{"a5":[]},"ct":{"a5":[]},"ej":{"a5":[]},"eC":{"a5":[]},"de":{"a5":[]},"eq":{"a5":[]},"c4":{"vn":[]},"d8":{"c2":[]},"eJ":{"c2":[]},"eH":{"c2":[]},"eI":{"c2":[]},"oY":{"u":["c"],"S":["c"],"p":["c"]},"oX":{"u":["c"],"S":["c"],"p":["c"]}}'))
A.w2(v.typeUniverse,JSON.parse('{"cx":1,"e6":2,"bn":1,"ei":2,"ek":2}'))
var u=(function rtii(){var t=A.b5
return{f4:t("k"),dG:t("bA"),cg:t("aK<c?,c>"),e8:t("cl"),gb:t("aE<@>"),gF:t("cO<cu,@>"),aJ:t("ad<d,d>"),w:t("ad<d,c>"),f9:t("ad<d,u<d>>"),O:t("ar<d>"),df:t("bg"),fu:t("bT"),U:t("S<@>"),bU:t("a5"),_:t("bV"),c4:t("qg"),eo:t("p<r<d,@>>"),V:t("p<@>"),hb:t("p<c>"),eO:t("p<d?>"),M:t("I<k>"),gT:t("I<u<r<d,@>>>"),gy:t("I<u<U>>"),gP:t("I<u<@>>"),p:t("I<u<c>>"),J:t("I<r<d,K>>"),o:t("I<r<d,d>>"),X:t("I<r<d,@>>"),dm:t("I<r<@,@>>"),d:t("I<r<d,K?>>"),fy:t("I<r<d,d?>>"),e3:t("I<K>"),v:t("I<c2>"),fh:t("I<eL>"),gQ:t("I<+books,shelf(u<d>,d)>"),L:t("I<+(d,d)>"),e:t("I<+on,p(d,c)>"),cI:t("I<+value,what(d,d)>"),cr:t("I<+stop,words(t,d)>"),fD:t("I<+(U,U)>"),cZ:t("I<+x,y(U,U)>"),aV:t("I<+(c,r<d,@>)>"),dA:t("I<+day,grams(c,c)>"),b1:t("I<+day,min(c,c?)>"),fa:t("I<+(u<U>,U,t)>"),gH:t("I<+title,under,value(d,d,d)>"),ae:t("I<+amountP,birds,weightG(c,c,c)>"),Q:t("I<+icon,value,words(d?,d,d)>"),g7:t("I<+given,icon,type,words(r<d,@>,d,d,d)>"),dY:t("I<+holds,id,mostX10,priceP(r<d,c>,d,c?,c)>"),h:t("I<+(d,d,d,r<d,@>)>"),gd:t("I<+day,key,time,title(d,d,d,d)>"),dT:t("I<+at,p,way,what(c,c,d,d)>"),dL:t("I<+late,name,open,under(c,d,c,d)>"),fH:t("I<+difference,name,ours,theirs(d?,d,d?,d?)>"),f3:t("I<+day,fcrX100,grams,noLossP,weighed(c,c?,c,c?,t)>"),fW:t("I<+late,name,open,under,work(c,d,c,d,t)>"),s:t("I<d>"),n:t("I<U>"),q:t("I<@>"),t:t("I<c>"),c:t("I<K?>"),m:t("I<d?>"),l:t("I<c?>"),u:t("cX"),r:t("aQ"),cj:t("bl"),aU:t("cY<@>"),cV:t("aL<d,@>"),aa:t("aL<cu,@>"),D:t("u<r<d,@>>"),ew:t("u<K>"),ce:t("u<+on,p(d,c)>"),ab:t("u<+day,min(c,c?)>"),dy:t("u<d>"),dg:t("u<U>"),j:t("u<@>"),bW:t("u<c>"),B:t("W<d,c>"),b:t("W<@,@>"),P:t("r<d,@>"),C:t("r<d,c>"),f:t("r<@,@>"),bZ:t("r<d,r<d,@>>"),bc:t("bG"),c0:t("aW<K>"),E:t("aW<d>"),gU:t("aW<c>"),a:t("c1"),K:t("K"),fl:t("y4"),bQ:t("+()"),eq:t("+advice,gainP(d,c)"),x:t("+on,p(d,c)"),a6:t("+(U,U)"),dU:t("+(c,r<d,@>)"),eB:t("+day,min(c,c?)"),bP:t("+lost,open(c,c)"),gk:t("+minute,on(c,d)"),G:t("+(K?,K?)"),cs:t("+(u<U>,U,t)"),a5:t("+calving,dryOff,returnCheck(d,d,d)"),F:t("+amountP,birds,weightG(c,c,c)"),dX:t("+extraP,percentX10,yearPercent(c,c?,c?)"),fc:t("+freeFrom,heldThrough,known(d?,d?,t)"),Z:t("+holds,id,mostX10,priceP(r<d,c>,d,c?,c)"),eD:t("+day,key,time,title(d,d,d,d)"),fv:t("+late,name,open,under,work(c,d,c,d,t)"),cz:t("db"),bJ:t("b1<d>"),cq:t("au<d>"),N:t("d"),W:t("d(bc)"),fo:t("cu"),ci:t("az"),ak:t("c7"),dq:t("C<r<d,@>>"),gn:t("dl<c>"),cl:t("ak"),dj:t("bO<d>"),y:t("t"),h1:t("t(r<d,@>)"),i:t("U"),c1:t("U(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))"),z:t("@"),fO:t("@()"),S:t("c"),eC:t("c(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))"),eH:t("q1<c1>?"),an:t("aQ?"),g:t("u<@>?"),eg:t("u<c>?"),c9:t("r<d,@>?"),Y:t("r<@,@>?"),R:t("K?"),T:t("d?"),A:t("d(bc)?"),k:t("f1?"),fQ:t("t?"),cD:t("U?"),I:t("c?"),b5:t("c?(r<d,@>)"),ck:t("c?(d)"),e6:t("ax?"),H:t("ax"),cA:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a2=J.er.prototype
B.a=J.I.prototype
B.a3=J.cV.prototype
B.c=J.cW.prototype
B.C=J.cp.prototype
B.e=J.bD.prototype
B.a4=J.bl.prototype
B.a5=J.cZ.prototype
B.j=A.d5.prototype
B.N=J.eD.prototype
B.x=J.c7.prototype
B.V=new A.cT(A.b5("cT<0&>"))
B.u=new A.eq()
B.y=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.W=function() {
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
B.a0=function(getTagFallback) {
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
B.X=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.a_=function(hooks) {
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
B.Z=function(hooks) {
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
B.Y=function(hooks) {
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
B.z=function(hooks) { return hooks; }

B.A=new A.jl()
B.a1=new A.eC()
B.l=new A.kj()
B.B=new A.lk()
B.f=new A.lR()
B.a6=new A.jm(null)
B.a7=new A.jn(null)
B.D=t(["broiler","sonali","layer","cock","duck","quail","turkey","pigeon"],u.s)
B.o=t(["energy","protein","fibre","calcium","phosphorus","lysine","methionine","dry"],u.s)
B.fQ=new A.x("am","06:00")
B.hL=new A.x("pm","16:00")
B.b3=t([B.fQ,B.hL],u.L)
B.bo=t(["flocks","growth","feed","sale","debt"],u.s)
B.bp=t(["sold","calf","home","wasted","held"],u.s)
B.c9=t(["high","low","dry","pregnant","heifer","calf","fattening"],u.s)
B.b4=t([50,26],u.t)
B.bJ=t([70,20],u.t)
B.aH=t([30,21],u.t)
B.bZ=t([84,40],u.t)
B.ac=t([16,40],u.t)
B.bK=t([70,46],u.t)
B.aJ=t([31,47],u.t)
B.b7=t([50,70],u.t)
B.bm=t([68,66],u.t)
B.aI=t([30,68],u.t)
B.c_=t([84,62],u.t)
B.ab=t([15,62],u.t)
B.bg=t([62,86],u.t)
B.aQ=t([38,87],u.t)
B.ca=t([B.b4,B.bJ,B.aH,B.bZ,B.ac,B.bK,B.aJ,B.b7,B.bm,B.aI,B.c_,B.ab,B.bg,B.aQ],u.p)
B.hx=new A.x("profit_each_p",!1)
B.hm=new A.x("fcr_x100",!0)
B.hi=new A.x("death_x10",!0)
B.hl=new A.x("epef",!1)
B.hg=new A.x("cost_per_kg_p",!0)
B.he=new A.x("age_days",null)
B.cg=t([B.hx,B.hm,B.hi,B.hl,B.hg,B.he],A.b5("I<+(d,t?)>"))
B.hD=new A.x("\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","January")
B.fX=new A.x("\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","February")
B.fY=new A.x("\u09ae\u09be\u09b0\u09cd\u099a","March")
B.hp=new A.x("\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","April")
B.fM=new A.x("\u09ae\u09c7","May")
B.h7=new A.x("\u099c\u09c1\u09a8","June")
B.fW=new A.x("\u099c\u09c1\u09b2\u09be\u0987","July")
B.hz=new A.x("\u0986\u0997\u09b8\u09cd\u099f","August")
B.hu=new A.x("\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","September")
B.ho=new A.x("\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","October")
B.h0=new A.x("\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","November")
B.h2=new A.x("\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0","December")
B.p=t([B.hD,B.fX,B.fY,B.hp,B.fM,B.h7,B.fW,B.hz,B.hu,B.ho,B.h0,B.h2],u.L)
B.cC=t(["name","who","medicine","text","reason","seen"],u.s)
B.cK=t(["birds","weight_g","fee_p","bonus_p","cut_p"],u.s)
B.b8=t([50,8],u.t)
B.bk=t([68,12],u.t)
B.bX=t([83,23],u.t)
B.c5=t([92,39],u.t)
B.c7=t([93,57],u.t)
B.c0=t([85,75],u.t)
B.bL=t([70,88],u.t)
B.ba=t([51,93],u.t)
B.aM=t([32,89],u.t)
B.ad=t([16,77],u.t)
B.bU=t([7,59],u.t)
B.c3=t([8,40],u.t)
B.af=t([17,23],u.t)
B.aK=t([32,12],u.t)
B.cL=t([B.b8,B.bk,B.bX,B.c5,B.c7,B.c0,B.bL,B.ba,B.aM,B.ad,B.bU,B.c3,B.af,B.aK],u.p)
B.e3=t([],u.t)
B.bq=t([6,18],u.t)
B.br=t([6,22],u.t)
B.bu=t([6,26],u.t)
B.bA=t([6,30],u.t)
B.bG=t([6,34],u.t)
B.bs=t([6,22,38],u.t)
B.bt=t([6,24,42],u.t)
B.bv=t([6,26,46],u.t)
B.bz=t([6,28,50],u.t)
B.bB=t([6,30,54],u.t)
B.bF=t([6,32,58],u.t)
B.bH=t([6,34,62],u.t)
B.bw=t([6,26,46,66],u.t)
B.bx=t([6,26,48,70],u.t)
B.by=t([6,26,50,74],u.t)
B.bC=t([6,30,54,78],u.t)
B.bD=t([6,30,56,82],u.t)
B.bE=t([6,30,58,86],u.t)
B.bI=t([6,34,62,90],u.t)
B.be=t([6,28,50,72,94],u.t)
B.dl=t([6,26,50,74,98],u.t)
B.en=t([6,30,54,78,102],u.t)
B.cU=t([6,28,54,80,106],u.t)
B.dD=t([6,32,58,84,110],u.t)
B.cA=t([6,30,58,86,114],u.t)
B.co=t([6,34,62,90,118],u.t)
B.f2=t([6,26,50,74,98,122],u.t)
B.dZ=t([6,30,54,78,102,126],u.t)
B.eE=t([6,26,52,78,104,130],u.t)
B.dt=t([6,30,56,82,108,134],u.t)
B.eV=t([6,34,60,86,112,138],u.t)
B.c8=t([6,30,58,86,114,142],u.t)
B.eB=t([6,34,62,90,118,146],u.t)
B.dr=t([6,30,54,78,102,126,150],u.t)
B.dK=t([6,24,50,76,102,128,154],u.t)
B.d3=t([6,28,54,80,106,132,158],u.t)
B.dy=t([6,32,58,84,110,136,162],u.t)
B.a8=t([6,26,54,82,110,138,166],u.t)
B.cB=t([6,30,58,86,114,142,170],u.t)
B.E=t([B.e3,B.bq,B.br,B.bu,B.bA,B.bG,B.bs,B.bt,B.bv,B.bz,B.bB,B.bF,B.bH,B.bw,B.bx,B.by,B.bC,B.bD,B.bE,B.bI,B.be,B.dl,B.en,B.cU,B.dD,B.cA,B.co,B.f2,B.dZ,B.eE,B.dt,B.eV,B.c8,B.eB,B.dr,B.dK,B.d3,B.dy,B.a8,B.cB],u.p)
B.bY=t([84,34],u.t)
B.c4=t([90,45],u.t)
B.c6=t([92,57],u.t)
B.c1=t([86,68],u.t)
B.bQ=t([77,77],u.t)
B.bV=t([80,45],u.t)
B.bW=t([82,56],u.t)
B.bP=t([76,66],u.t)
B.bO=t([72,36],u.t)
B.bM=t([71,55],u.t)
B.bn=t([68,80],u.t)
B.bj=t([66,69],u.t)
B.bR=t([78,26],u.t)
B.bl=t([68,46],u.t)
B.cW=t([B.bY,B.c4,B.c6,B.c1,B.bQ,B.bV,B.bW,B.bP,B.bO,B.bM,B.bn,B.bj,B.bR,B.bl],u.p)
B.hn=new A.x("feed_g","feed")
B.hE=new A.x("water_ml","water")
B.hk=new A.x("eggs","eggs")
B.cZ=t([B.hn,B.hE,B.hk],u.L)
B.d_=t(["fcr_x100","epef","death_x10","gain_x10","cost_per_kg_p","no_loss_price_p"],u.s)
B.v=t(["dairy","fattening","buffalo","goat","sheep"],u.s)
B.d1=t([0,1,2,3,4],u.t)
B.fZ=new A.x("03-01","summer")
B.hK=new A.x("06-01","rains")
B.hc=new A.x("11-01","winter")
B.d8=t([B.fZ,B.hK,B.hc],u.L)
B.an=t([1,26,19],u.t)
B.am=t([1,26,16],u.t)
B.al=t([1,26,13],u.t)
B.ao=t([1,26,9],u.t)
B.as=t([1,44,34],u.t)
B.ar=t([1,44,28],u.t)
B.aq=t([1,44,22],u.t)
B.ap=t([1,44,16],u.t)
B.au=t([1,70,55],u.t)
B.at=t([1,70,44],u.t)
B.aB=t([2,35,17],u.t)
B.aA=t([2,35,13],u.t)
B.aj=t([1,100,80],u.t)
B.aD=t([2,50,32],u.t)
B.aC=t([2,50,24],u.t)
B.aZ=t([4,25,9],u.t)
B.ak=t([1,134,108],u.t)
B.aE=t([2,67,43],u.t)
B.cF=t([2,33,15,2,34,16],u.t)
B.cv=t([2,33,11,2,34,12],u.t)
B.aF=t([2,86,68],u.t)
B.b1=t([4,43,27],u.t)
B.b0=t([4,43,19],u.t)
B.b_=t([4,43,15],u.t)
B.aG=t([2,98,78],u.t)
B.b2=t([4,49,31],u.t)
B.dp=t([2,32,14,4,33,15],u.t)
B.d4=t([4,39,13,1,40,14],u.t)
B.ay=t([2,121,97],u.t)
B.dz=t([2,60,38,2,61,39],u.t)
B.eo=t([4,40,18,2,41,19],u.t)
B.eA=t([4,40,14,2,41,15],u.t)
B.az=t([2,146,116],u.t)
B.ax=t([3,58,36,2,59,37],u.t)
B.dc=t([4,36,16,4,37,17],u.t)
B.et=t([4,36,12,4,37,13],u.t)
B.dF=t([2,86,68,2,87,69],u.t)
B.cr=t([4,69,43,1,70,44],u.t)
B.eX=t([6,43,19,2,44,20],u.t)
B.dE=t([6,43,15,2,44,16],u.t)
B.aX=t([4,101,81],u.t)
B.dJ=t([1,80,50,4,81,51],u.t)
B.cN=t([4,50,22,4,51,23],u.t)
B.dT=t([3,36,12,8,37,13],u.t)
B.ep=t([2,116,92,2,117,93],u.t)
B.ci=t([6,58,36,2,59,37],u.t)
B.cY=t([4,46,20,6,47,21],u.t)
B.ck=t([7,42,14,4,43,15],u.t)
B.aY=t([4,133,107],u.t)
B.eH=t([8,59,37,1,60,38],u.t)
B.eN=t([8,44,20,4,45,21],u.t)
B.f_=t([12,33,11,4,34,12],u.t)
B.d7=t([3,145,115,1,146,116],u.t)
B.bT=t([4,64,40,5,65,41],u.t)
B.e9=t([11,36,16,5,37,17],u.t)
B.d5=t([11,36,12,5,37,13],u.t)
B.dj=t([5,109,87,1,110,88],u.t)
B.dA=t([5,65,41,5,66,42],u.t)
B.cM=t([5,54,24,7,55,25],u.t)
B.cP=t([11,36,12,7,37,13],u.t)
B.cx=t([5,122,98,1,123,99],u.t)
B.ed=t([7,73,45,3,74,46],u.t)
B.d6=t([15,43,19,2,44,20],u.t)
B.cQ=t([3,45,15,13,46,16],u.t)
B.dg=t([1,135,107,5,136,108],u.t)
B.a9=t([10,74,46,1,75,47],u.t)
B.dP=t([1,50,22,15,51,23],u.t)
B.cq=t([2,42,14,17,43,15],u.t)
B.dx=t([5,150,120,1,151,121],u.t)
B.cX=t([9,69,43,4,70,44],u.t)
B.dd=t([17,50,22,1,51,23],u.t)
B.ej=t([2,42,14,19,43,15],u.t)
B.cO=t([3,141,113,4,142,114],u.t)
B.eW=t([3,70,44,11,71,45],u.t)
B.ch=t([17,47,21,4,48,22],u.t)
B.aR=t([9,39,13,16,40,14],u.t)
B.cp=t([3,135,107,5,136,108],u.t)
B.cy=t([3,67,41,13,68,42],u.t)
B.eC=t([15,54,24,5,55,25],u.t)
B.eP=t([15,43,15,10,44,16],u.t)
B.av=t([4,144,116,4,145,117],u.t)
B.ag=t([17,68,42],u.t)
B.cb=t([17,50,22,6,51,23],u.t)
B.da=t([19,46,16,6,47,17],u.t)
B.d2=t([2,139,111,7,140,112],u.t)
B.ah=t([17,74,46],u.t)
B.cd=t([7,54,24,16,55,25],u.t)
B.aN=t([34,37,13],u.t)
B.dG=t([4,151,121,5,152,122],u.t)
B.dS=t([4,75,47,14,76,48],u.t)
B.cV=t([11,54,24,14,55,25],u.t)
B.aa=t([16,45,15,14,46,16],u.t)
B.eK=t([6,147,117,4,148,118],u.t)
B.cJ=t([6,73,45,14,74,46],u.t)
B.aw=t([11,54,24,16,55,25],u.t)
B.di=t([30,46,16,2,47,17],u.t)
B.cw=t([8,132,106,4,133,107],u.t)
B.aV=t([8,75,47,13,76,48],u.t)
B.ev=t([7,54,24,22,55,25],u.t)
B.ce=t([22,45,15,13,46,16],u.t)
B.eL=t([10,142,114,2,143,115],u.t)
B.de=t([19,74,46,4,75,47],u.t)
B.cn=t([28,50,22,6,51,23],u.t)
B.dv=t([33,46,16,4,47,17],u.t)
B.cl=t([8,152,122,4,153,123],u.t)
B.dC=t([22,73,45,3,74,46],u.t)
B.er=t([8,53,23,26,54,24],u.t)
B.cH=t([12,45,15,28,46,16],u.t)
B.cj=t([3,147,117,10,148,118],u.t)
B.ey=t([3,73,45,23,74,46],u.t)
B.db=t([4,54,24,31,55,25],u.t)
B.ei=t([11,45,15,31,46,16],u.t)
B.ds=t([7,146,116,7,147,117],u.t)
B.f0=t([21,73,45,7,74,46],u.t)
B.df=t([1,53,23,37,54,24],u.t)
B.d9=t([19,45,15,26,46,16],u.t)
B.eY=t([5,145,115,10,146,116],u.t)
B.cS=t([19,75,47,10,76,48],u.t)
B.ew=t([15,54,24,25,55,25],u.t)
B.es=t([23,45,15,25,46,16],u.t)
B.eZ=t([13,145,115,3,146,116],u.t)
B.eb=t([2,74,46,29,75,47],u.t)
B.bS=t([42,54,24,1,55,25],u.t)
B.ct=t([23,45,15,28,46,16],u.t)
B.ae=t([17,145,115],u.t)
B.ek=t([10,74,46,23,75,47],u.t)
B.aW=t([10,54,24,35,55,25],u.t)
B.dR=t([19,45,15,35,46,16],u.t)
B.dk=t([17,145,115,1,146,116],u.t)
B.f3=t([14,74,46,21,75,47],u.t)
B.cz=t([29,54,24,19,55,25],u.t)
B.ec=t([11,45,15,46,46,16],u.t)
B.cs=t([13,145,115,6,146,116],u.t)
B.ef=t([14,74,46,23,75,47],u.t)
B.dW=t([44,54,24,7,55,25],u.t)
B.e6=t([59,46,16,1,47,17],u.t)
B.dV=t([12,151,121,7,152,122],u.t)
B.cD=t([12,75,47,26,76,48],u.t)
B.c2=t([39,54,24,14,55,25],u.t)
B.dX=t([22,45,15,41,46,16],u.t)
B.cR=t([6,151,121,14,152,122],u.t)
B.ai=t([6,75,47,34,76,48],u.t)
B.e5=t([46,54,24,10,55,25],u.t)
B.cI=t([2,45,15,64,46,16],u.t)
B.eM=t([17,152,122,4,153,123],u.t)
B.bN=t([29,74,46,14,75,47],u.t)
B.dO=t([49,54,24,10,55,25],u.t)
B.eD=t([24,45,15,46,46,16],u.t)
B.dq=t([4,152,122,18,153,123],u.t)
B.dB=t([13,74,46,32,75,47],u.t)
B.cG=t([48,54,24,14,55,25],u.t)
B.f1=t([42,45,15,32,46,16],u.t)
B.eQ=t([20,147,117,4,148,118],u.t)
B.eG=t([40,75,47,7,76,48],u.t)
B.eI=t([43,54,24,22,55,25],u.t)
B.dH=t([10,45,15,67,46,16],u.t)
B.cm=t([19,148,118,6,149,119],u.t)
B.d0=t([18,75,47,31,76,48],u.t)
B.cu=t([34,54,24,34,55,25],u.t)
B.cT=t([20,45,15,61,46,16],u.t)
B.k=t([B.an,B.am,B.al,B.ao,B.as,B.ar,B.aq,B.ap,B.au,B.at,B.aB,B.aA,B.aj,B.aD,B.aC,B.aZ,B.ak,B.aE,B.cF,B.cv,B.aF,B.b1,B.b0,B.b_,B.aG,B.b2,B.dp,B.d4,B.ay,B.dz,B.eo,B.eA,B.az,B.ax,B.dc,B.et,B.dF,B.cr,B.eX,B.dE,B.aX,B.dJ,B.cN,B.dT,B.ep,B.ci,B.cY,B.ck,B.aY,B.eH,B.eN,B.f_,B.d7,B.bT,B.e9,B.d5,B.dj,B.dA,B.cM,B.cP,B.cx,B.ed,B.d6,B.cQ,B.dg,B.a9,B.dP,B.cq,B.dx,B.cX,B.dd,B.ej,B.cO,B.eW,B.ch,B.aR,B.cp,B.cy,B.eC,B.eP,B.av,B.ag,B.cb,B.da,B.d2,B.ah,B.cd,B.aN,B.dG,B.dS,B.cV,B.aa,B.eK,B.cJ,B.aw,B.di,B.cw,B.aV,B.ev,B.ce,B.eL,B.de,B.cn,B.dv,B.cl,B.dC,B.er,B.cH,B.cj,B.ey,B.db,B.ei,B.ds,B.f0,B.df,B.d9,B.eY,B.cS,B.ew,B.es,B.eZ,B.eb,B.bS,B.ct,B.ae,B.ek,B.aW,B.dR,B.dk,B.f3,B.cz,B.ec,B.cs,B.ef,B.dW,B.e6,B.dV,B.cD,B.c2,B.dX,B.cR,B.ai,B.e5,B.cI,B.eM,B.bN,B.dO,B.eD,B.dq,B.dB,B.cG,B.f1,B.eQ,B.eG,B.eI,B.dH,B.cm,B.d0,B.cu,B.cT],u.p)
B.dm=t(["stands","mounts","mucus","restless","bellows","swollen","less_milk","less_feed"],u.s)
B.dn=t(["heat","weak","legs","belly","droppings","breathing","injury"],u.s)
B.du=t(["eats_less","milk_less","hot","lying","limps","dung","bloat","cough","nose","mouth","skin","udder"],u.s)
B.h1=new A.x(0,0.05)
B.hb=new A.x(0.1,0.13)
B.h6=new A.x(0.24,0.27)
B.h8=new A.x(0.4,0.25)
B.h_=new A.x(0.56,0.1)
B.ht=new A.x(0.64,0.19)
B.fL=new A.x(0.6,0.4)
B.fF=new A.x(0.66,0.62)
B.h5=new A.x(0.6,1)
B.dw=t([B.h1,B.hb,B.h6,B.h8,B.h_,B.ht,B.fL,B.fF,B.h5],u.fD)
B.dI=t(["footbath","shoes","rats","wild_birds","fence","dead_out","water_clean","visitors"],u.s)
B.dL=t(["medicine","litter","labour","transport","power","rent","repair","fuel","vet","other"],u.s)
B.dM=t(["high","low","milk","open","dry","pregnant","heifer","calf","fattening"],u.s)
B.dQ=t(["cash","bkash","nagad","bank"],u.s)
B.dY=t(["easy","helped","hard"],u.s)
B.b=t([],u.M)
B.m=t([],u.X)
B.e_=t([],u.s)
B.h=t([],u.q)
B.d=t([],u.Q)
B.e1=t([],u.h)
B.e0=t([],u.fH)
B.e2=t([],u.f3)
B.e4=t(["even","huddled","far","side"],u.s)
B.ea=t(["antibiotic","meat_days","milk_days","egg_days"],u.s)
B.G=t(["good","cracked","small","dirty"],u.s)
B.hq=new A.x("isolate","isolated")
B.hv=new A.x("order","arrives")
B.hA=new A.x("silage","silage")
B.hw=new A.x("plot","cut")
B.hC=new A.x("visit","visit")
B.hr=new A.x("lift","lift")
B.ee=t([B.hq,B.hv,B.hA,B.hw,B.hC,B.hr],u.L)
B.fS=new A.x(0,0.1)
B.h3=new A.x(0.12,0.08)
B.fT=new A.x(0.28,0.07)
B.ha=new A.x(0.46,0.1)
B.h9=new A.x(0.64,0.17)
B.h4=new A.x(0.8,0.32)
B.hy=new A.x(0.88,0.5)
B.hB=new A.x(0.86,0.72)
B.hj=new A.x(0.78,1)
B.H=t([B.fS,B.h3,B.fT,B.ha,B.h9,B.h4,B.hy,B.hB,B.hj],u.fD)
B.eh=t(["hen","duck","quail","other"],u.s)
B.fP=new A.x("\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","Monday")
B.hh=new A.x("\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","Tuesday")
B.fR=new A.x("\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","Wednesday")
B.fK=new A.x("\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","Thursday")
B.fV=new A.x("\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","Friday")
B.fU=new A.x("\u09b6\u09a8\u09bf\u09ac\u09be\u09b0","Saturday")
B.hd=new A.x("\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","Sunday")
B.I=t([B.fP,B.hh,B.fR,B.fK,B.fV,B.fU,B.hd],u.L)
B.el=t(["unknown","sudden","heat","crushed","weak","legs","belly","droppings","breathing","injury","predator"],u.s)
B.J=t(["lf","rf","lr","rr"],u.s)
B.q=t(["loss","even","profit"],u.s)
B.K=t(["meat","milk","egg"],u.s)
B.b6=t([50,50],u.t)
B.aT=t([42,46],u.t)
B.bb=t([57,44],u.t)
B.aU=t([46,57],u.t)
B.bc=t([57,56],u.t)
B.aO=t([36,53],u.t)
B.b5=t([50,39],u.t)
B.bi=t([64,51],u.t)
B.b9=t([51,65],u.t)
B.aS=t([41,63],u.t)
B.bf=t([61,64],u.t)
B.aP=t([38,40],u.t)
B.bh=t([63,39],u.t)
B.aL=t([32,60],u.t)
B.eq=t([B.b6,B.aT,B.bb,B.aU,B.bc,B.aO,B.b5,B.bi,B.b9,B.aS,B.bf,B.aP,B.bh,B.aL],u.p)
B.eu=t(["nothing"],u.s)
B.hO=new A.al("ramadan",9,1)
B.hN=new A.al("fitr",10,1)
B.hM=new A.al("adha",12,10)
B.ez=t([B.hO,B.hN,B.hM],A.b5("I<+(d,c,c)>"))
B.eJ=t(["treatment_id","open"],u.s)
B.eR=t(["feed","medicine","vaccine","semen","other"],u.s)
B.eT=t(["wage","advance","bonus"],u.s)
B.ff={piece:0,hali:1,dozen:2,tray:3}
B.L=new A.ad(B.ff,[1,4,12,30],u.w)
B.fi={temp_c10:0,humid:1,ammonia_x10:2,minutes:3,generator_min:4,diesel_ml:5,meat_days:6,milk_days:7,egg_days:8,repeat_days:9,cut_days:10,credit_days:11,months:12,morning:13,share_x100:14,most_x10:15,vials:16,per_100kg_g:17,per_litre_g:18,fixed_g:19,pregnant_g:20}
B.hs=new A.x(-100,600)
B.P=new A.x(0,100)
B.fD=new A.x(0,2000)
B.fI=new A.x(1,1440)
B.fC=new A.x(0,1440)
B.fB=new A.x(0,1e6)
B.w=new A.x(0,400)
B.fN=new A.x(7,1100)
B.fO=new A.x(7,400)
B.fG=new A.x(1,1000)
B.fJ=new A.x(1,600)
B.fz=new A.x(0,1e4)
B.fy=new A.x(0,1000)
B.fH=new A.x(1,1e4)
B.Q=new A.x(0,2e4)
B.fE=new A.x(0,5000)
B.fA=new A.x(0,1e5)
B.f4=new A.ad(B.fi,[B.hs,B.P,B.fD,B.fI,B.fC,B.fB,B.w,B.w,B.w,B.fN,B.fO,B.fG,B.fJ,B.P,B.fz,B.fy,B.fH,B.Q,B.fE,B.fA,B.Q],A.b5("ad<d,+(c,c)>"))
B.fp={health:0,safety:1,store:2,clients:3,staff:4,office:5,money:6}
B.eF=t(["vaccines","medicines","sick","inquiry","advice","isolate","care"],u.s)
B.cc=t(["visitor","safety","power","air","waste"],u.s)
B.dh=t(["stock","recipe","ration","nutrient","order","plot","silage"],u.s)
B.eO=t(["visit","lift"],u.s)
B.eg=t(["hand","attend","ill"],u.s)
B.ex=t(["paper"],u.s)
B.cf=t(["parties","contract","customer","loan","machine","partner","statement","own"],u.s)
B.f5=new A.ad(B.fp,[B.eF,B.cc,B.dh,B.eO,B.eg,B.ex,B.cf],u.f9)
B.fd={production:0,feed:1,health:2,money:3,official:4}
B.F=t(["accept","see.money"],u.s)
B.cE=t(["see.health"],u.s)
B.bd=t(["see.money"],u.s)
B.em=t(["farm.manage"],u.s)
B.f6=new A.ad(B.fd,[B.F,B.F,B.cE,B.bd,B.em],u.f9)
B.ft={meat:0,milk:1,egg:2}
B.f7=new A.ad(B.ft,["\u09ae\u09be\u0982\u09b8","\u09a6\u09c1\u09a7","\u09a1\u09bf\u09ae"],u.aJ)
B.fk={feed:0,water:1}
B.f8=new A.ad(B.fk,["\u0996\u09be\u09a6\u09cd\u09af","\u09aa\u09be\u09a8\u09bf"],u.aJ)
B.t={}
B.r=new A.ad(B.t,[],u.w)
B.n=new A.ad(B.t,[],A.b5("ad<d,@>"))
B.M=new A.ad(B.t,[],A.b5("ad<cu,@>"))
B.i=new A.ad(B.t,[],A.b5("ad<@,@>"))
B.fa={hen:0,duck:1,quail:2,other:3}
B.f9=new A.ad(B.fa,[21,28,18,21],u.w)
B.O=new A.k0(0,"medium")
B.fu=new A.cs(1,0,"numeric")
B.fv=new A.cs(2,1,"alphaNumeric")
B.fw=new A.cs(4,2,"byte")
B.fx=new A.cs(7,4,"eci")
B.e7=t([!1],u.c)
B.hf=new A.x("all",B.e7)
B.dN=t(["bonus"],u.c)
B.hF=new A.x("what",B.dN)
B.dU=t(["death"],u.c)
B.hG=new A.x("what",B.dU)
B.e8=t(["fcr"],u.c)
B.hH=new A.x("what",B.e8)
B.eS=t(["wage"],u.c)
B.hI=new A.x("what",B.eS)
B.eU=t(["wage","bonus"],u.c)
B.hJ=new A.x("what",B.eU)
B.fe={batch_id:0,egg_days:1,eggs:2,birds:3,trays:4}
B.hP=new A.ar(B.fe,5,u.O)
B.fm={waiting:0,pregnant:1,unknown:2}
B.R=new A.ar(B.fm,3,u.O)
B.fh={broiler:0,sonali:1,layer:2,cock:3,duck:4,quail:5,turkey:6,pigeon:7}
B.S=new A.ar(B.fh,8,u.O)
B.fo={milk_days:0,milk:1}
B.hQ=new A.ar(B.fo,2,u.O)
B.fl={pregnant:0,calved:1,lost:2}
B.T=new A.ar(B.fl,3,u.O)
B.fs={running:0,selling:1}
B.hR=new A.ar(B.fs,2,u.O)
B.fc={"treatment.save":0,"herd.care":1}
B.hS=new A.ar(B.fc,2,u.O)
B.fq={dairy:0,fattening:1,buffalo:2,goat:3,sheep:4}
B.U=new A.ar(B.fq,5,u.O)
B.fn={loan:0,machine:1}
B.hT=new A.ar(B.fn,2,u.O)
B.fr={returned:0}
B.hU=new A.ar(B.fr,1,u.O)
B.fb={heifer:0,served:1,pregnant:2,open:3}
B.hV=new A.ar(B.fb,4,u.O)
B.fg={loan:0,machine:1,partner:2,attend:3}
B.hW=new A.ar(B.fg,4,u.O)
B.fj={calf:0,heifer:1}
B.hX=new A.ar(B.fj,2,u.O)
B.hY=new A.bq("call")
B.hZ=A.fa("xU")
B.i_=A.fa("xV")
B.i0=A.fa("K")
B.i1=A.fa("oX")
B.i2=A.fa("oY")})();(function staticFields(){$.lL=null
$.aT=A.b([],u.e3)
$.qs=null
$.pw=null
$.pv=null
$.ru=null
$.rr=null
$.rx=null
$.nX=null
$.o8=null
$.pe=null
$.lQ=A.b([],A.b5("I<u<K>?>"))
$.qW=null
$.qX=null
$.qY=null
$.qZ=null
$.oZ=A.lI("_lastQuoRemDigits")
$.p_=A.lI("_lastQuoRemUsed")
$.dp=A.lI("_lastRemUsed")
$.p0=A.lI("_lastRem_nsh")
$.a=!0
$.F=B.n})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"xX","rE",()=>A.o3("_$dart_dartClosure"))
t($,"xW","pi",()=>A.o3("_$dart_dartClosure_dartJSInterop"))
t($,"yq","rW",()=>A.b([new J.es()],A.b5("I<dc>")))
t($,"y5","rI",()=>A.bs(A.lj({
toString:function(){return"$receiver$"}})))
t($,"y6","rJ",()=>A.bs(A.lj({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"y7","rK",()=>A.bs(A.lj(null)))
t($,"y8","rL",()=>A.bs(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"yb","rO",()=>A.bs(A.lj(void 0)))
t($,"yc","rP",()=>A.bs(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"ya","rN",()=>A.bs(A.qR(null)))
t($,"y9","rM",()=>A.bs(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"ye","rR",()=>A.bs(A.qR(void 0)))
t($,"yd","rQ",()=>A.bs(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"yk","be",()=>A.eW(0))
t($,"yi","cJ",()=>A.eW(1))
t($,"yj","pm",()=>A.eW(2))
t($,"yh","pl",()=>$.cJ().a6(0))
t($,"yf","rS",()=>A.eW(1e4))
t($,"yg","rT",()=>A.uE(8))
t($,"xY","rF",()=>A.aX("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$",!0))
t($,"yn","fc",()=>A.rv(B.i0))
t($,"yp","rV",()=>A.q(["liveWeight",A.xc(),"birdsLeft",A.wX(),"fcrX100",A.x8(),"epef",A.x6(),"costPerKg",A.wZ(),"saleVerdict",A.xk(),"layRateX10",A.xb(),"feedCostPerEgg",A.x9(),"daysLeft",A.x2(),"fatPrice",A.x7(),"amount",A.wW(),"saleHeld",A.xj(),"dhakaDate",A.x4(),"trustedNow",A.xn(),"ageDays",A.wV(),"crowded",A.x0(),"unusual",A.xo(),"eggCost",A.x5(),"rearShare",A.xi(),"partX10",A.xg(),"daysUntil",A.x3(),"moonDay",A.xd(),"nextHeat",A.xe(),"tapeWeight",A.xm(),"dailyGain",A.x1(),"ration",A.xh()],u.N,u._))
t($,"xZ","bR",()=>A.q(["visitor.save",new A.hE(),"safety.save",new A.hF(),"isolate.save",new A.hG(),"power.save",new A.hR(),"air.save",new A.i1(),"waste.save",new A.ic(),"sick.save",new A.ip(),"inquiry.save",new A.ir(),"advice.save",new A.is(),"treatment.save",new A.it(),"treatment.use",new A.iu(),"vaccine.save",new A.hH(),"vaccine.give",new A.hI(),"vaccine.skip",new A.hJ(),"herd.care",new A.hK(),"item.save",new A.hL(),"stock.buy",new A.hM(),"stock.count",new A.hN(),"recipe.save",new A.hO(),"feed.mix",new A.hP(),"nutrient.save",new A.hQ(),"ration.save",new A.hS(),"plot.save",new A.hT(),"plot.cut",new A.hU(),"silage.save",new A.hV(),"order.save",new A.hW(),"loan.save",new A.hX(),"loan.pay",new A.hY(),"machine.save",new A.hZ(),"partner.save",new A.i_(),"partner.move",new A.i0(),"purse.count",new A.i2(),"other.sell",new A.i3(),"debt.pay",new A.i4(),"debt.offset",new A.i5(),"customer.save",new A.i6(),"own.save",new A.i7(),"contract.save",new A.i8(),"contract.give",new A.i9(),"contract.settle",new A.ia(),"visit.save",new A.ib(),"lift.save",new A.id(),"statement.save",new A.ie(),"hand.save",new A.ig(),"attend.save",new A.ih(),"wage.pay",new A.ii(),"ill.save",new A.ij(),"farm.save",new A.ik(),"paper.save",new A.il(),"party.save",new A.im(),"month.lock",new A.io(),"month.open",new A.iq()],u.N,A.b5("L(r<d,@>)")))
t($,"y_","rG",()=>A.aX("steroid|hormon|dexa ?met|dexason|prednis|betamet|cortison|cortan|testost|trenbol|oestra|estradiol|zeranol|nandrol|stanoz|decadur|growth ?promot|\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1|\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1|\u09b9\u09b0\u09ae\u09cb\u09a8|\u09a1\u09c7\u0995\u09cd\u09b8\u09be|\u09aa\u09cd\u09b0\u09c7\u09a1\u09a8\u09bf|\u09ac\u09c7\u099f\u09be\u09ae\u09c7\u09a5\u09be|\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be",!1))
t($,"y3","pk",()=>A.aX("^[0-9]+$",!0))
t($,"y2","rH",()=>A.aX("^[-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+./:]+$",!0))
t($,"y1","pj",()=>new A.jX().$0())
t($,"yo","e8",()=>A.wf())
t($,"ym","fb",()=>A.we())
t($,"yl","rU",()=>A.q(["use",new A.lY(),"bangla",new A.lZ(),"calc",new A.m_(),"ratio",new A.mh(),"addDays",new A.ms(),"missing",new A.mD(),"holds",new A.mO(),"flock",new A.mZ(),"earlier",new A.n9(),"keepGuess",new A.nk(),"keep",new A.nv(),"signs",new A.m0(),"deaths",new A.m8(),"broods",new A.m9(),"how",new A.ma(),"card",new A.mb(),"compare",new A.mc(),"plan",new A.md(),"feasts",new A.me(),"grades",new A.mf(),"eggUnits",new A.mg(),"eggs",new A.mi(),"hours",new A.mj(),"hatchings",new A.mk(),"hatch",new A.ml(),"rules",new A.mm(),"turn",new A.mn(),"groups",new A.mo(),"groupNames",new A.mp(),"mlPerDay",new A.mq(),"barn",new A.mr(),"kin",new A.mt(),"growth",new A.mu(),"lots",new A.mv(),"where",new A.mw(),"profits",new A.mx(),"milkTests",new A.my(),"life",new A.mz(),"service",new A.mA(),"byTag",new A.mB(),"tagMark",new A.mC(),"rump",new A.mE(),"cow",new A.mF(),"formMay",new A.mG(),"formTitle",new A.mH(),"formFill",new A.mI(),"formStart",new A.mJ(),"form",new A.mK(),"formData",new A.mL(),"word",new A.mM(),"nutrients",new A.mN(),"amount",new A.mP(),"shelves",new A.mQ(),"records",new A.mR(),"recordNext",new A.mS(),"grantParts",new A.mT(),"grantNote",new A.mU(),"clients",new A.mV(),"reports",new A.mW(),"reminder",new A.mX(),"vaccine",new A.mY(),"medicine",new A.n_(),"looks",new A.n0(),"ahead",new A.n1(),"duty",new A.n2(),"watch",new A.n3(),"whatIfs",new A.n4(),"whatIf",new A.n5(),"calendar",new A.n6(),"yearAgo",new A.n7(),"books",new A.n8(),"mix",new A.na(),"moneyLine",new A.nb(),"room",new A.nc(),"sensor",new A.nd(),"sensorSetup",new A.ne(),"around",new A.nf(),"tasks",new A.ng(),"evening",new A.nh(),"entry",new A.ni(),"expense",new A.nj(),"expenses",new A.nl(),"purse",new A.nm(),"shed",new A.nn(),"animal",new A.no(),"role",new A.np(),"kind",new A.nq(),"kinds",new A.nr(),"number",new A.ns(),"digits",new A.nt(),"fixed",new A.nu(),"read",new A.nw(),"taka",new A.nx(),"days",new A.ny(),"date",new A.nz(),"weekday",new A.nA(),"when",new A.nB(),"clock",new A.nC(),"feed",new A.nD(),"feedG",new A.nE(),"feedUnit",new A.nF(),"feedName",new A.m1(),"eggUnit",new A.m2(),"eggName",new A.m3(),"egg",new A.m4(),"kg",new A.m5(),"litre",new A.m6(),"qr",new A.m7()],u.N,A.b5("K?(u<@>)")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.c0,SharedArrayBuffer:A.c0,ArrayBufferView:A.d4,DataView:A.ez,Uint16Array:A.eA,Uint8Array:A.d5})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Uint16Array:true,Uint8Array:false})
A.bn.$nativeSuperclassTag="ArrayBufferView"
A.dw.$nativeSuperclassTag="ArrayBufferView"
A.dx.$nativeSuperclassTag="ArrayBufferView"
A.bG.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$2$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.xM
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
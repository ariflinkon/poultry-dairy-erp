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
if(a[b]!==t){A.wL(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.c(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.oh(b)
return new t(c,this)}:function(){if(t===null)t=A.oh(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.oh(a).prototype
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
ol(a,b,c,d){return{i:a,p:b,e:c,x:d}},
n9(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.oj==null){A.wz()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.x(A.pT("Return interceptor for "+A.j(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.kS
if(p==null)p=$.kS=A.n8(o)
q=r[p]}if(q!=null)return q
q=A.wE(a)
if(q!=null)return q
if(typeof a=="function")return B.a3
t=Object.getPrototypeOf(a)
if(t==null)return B.M
if(t===Object.prototype)return B.M
if(typeof r=="function"){p=$.kS
if(p==null)p=$.kS=A.n8(o)
Object.defineProperty(r,p,{value:B.w,enumerable:false,writable:true,configurable:true})
return B.w}return B.w},
pm(a,b){if(a<0||a>4294967295)throw A.x(A.ag(a,0,4294967295,"length",null))
return J.tq(new Array(a),b)},
nG(a,b){if(a<0)throw A.x(A.cF("Length must be a non-negative integer: "+a))
return A.c(new Array(a),b.i("H<0>"))},
tq(a,b){var t=A.c(a,b.i("H<0>"))
t.$flags=1
return t},
tr(a,b){var t=u.gb
return J.nj(t.a(a),t.a(b))},
pn(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
ts(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.pn(s))break;++b}return b},
tt(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.i(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.pn(r))break}return b},
b5(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cQ.prototype
return J.ek.prototype}if(typeof a=="string")return J.by.prototype
if(a==null)return J.cR.prototype
if(typeof a=="boolean")return J.cP.prototype
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bg.prototype
if(typeof a=="symbol")return J.ck.prototype
if(typeof a=="bigint")return J.cj.prototype
return a}if(a instanceof A.K)return a
return J.n9(a)},
Q(a){if(typeof a=="string")return J.by.prototype
if(a==null)return a
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bg.prototype
if(typeof a=="symbol")return J.ck.prototype
if(typeof a=="bigint")return J.cj.prototype
return a}if(a instanceof A.K)return a
return J.n9(a)},
aQ(a){if(a==null)return a
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bg.prototype
if(typeof a=="symbol")return J.ck.prototype
if(typeof a=="bigint")return J.cj.prototype
return a}if(a instanceof A.K)return a
return J.n9(a)},
wt(a){if(typeof a=="number")return J.ci.prototype
if(typeof a=="string")return J.by.prototype
if(a==null)return a
if(!(a instanceof A.K))return J.c1.prototype
return a},
qu(a){if(typeof a=="string")return J.by.prototype
if(a==null)return a
if(!(a instanceof A.K))return J.c1.prototype
return a},
wu(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bg.prototype
if(typeof a=="symbol")return J.ck.prototype
if(typeof a=="bigint")return J.cj.prototype
return a}if(a instanceof A.K)return a
return J.n9(a)},
n(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.b5(a).T(a,b)},
I(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.wC(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.Q(a).h(a,b)},
os(a,b,c){return J.aQ(a).l(a,b,c)},
f0(a,b){return J.aQ(a).n(a,b)},
ot(a,b){return J.qu(a).b1(a,b)},
qY(a,b,c){return J.qu(a).aD(a,b,c)},
ni(a,b){return J.aQ(a).X(a,b)},
qZ(a){return J.wu(a).bC(a)},
J(a,b){return J.aQ(a).aE(a,b)},
nj(a,b){return J.wt(a).u(a,b)},
bM(a,b){return J.Q(a).A(a,b)},
e0(a,b){return J.aQ(a).L(a,b)},
nk(a,b,c,d){return J.aQ(a).D(a,b,c,d)},
cE(a){return J.aQ(a).gF(a)},
b6(a){return J.b5(a).gM(a)},
f1(a){return J.Q(a).gE(a)},
nl(a){return J.Q(a).gR(a)},
a5(a){return J.aQ(a).gp(a)},
a6(a){return J.Q(a).gk(a)},
r_(a){return J.b5(a).ga5(a)},
r0(a,b){return J.aQ(a).J(a,b)},
r1(a,b){return J.b5(a).bL(a,b)},
r2(a,b){return J.Q(a).sk(a,b)},
e1(a,b){return J.aQ(a).a_(a,b)},
bs(a){return J.b5(a).t(a)},
ou(a,b){return J.aQ(a).ag(a,b)},
eh:function eh(){},
cP:function cP(){},
cR:function cR(){},
cT:function cT(){},
bz:function bz(){},
et:function et(){},
c1:function c1(){},
bg:function bg(){},
cj:function cj(){},
ck:function ck(){},
H:function H(a){this.$ti=a},
ei:function ei(){},
iP:function iP(a){this.$ti=a},
bc:function bc(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ci:function ci(){},
cQ:function cQ(){},
ek:function ek(){},
by:function by(){}},A={nH:function nH(){},
uj(a){var t,s=a.a
if(!B.f.bd(s,"_"))return s
t=B.f.b6(s,"@")
if(t===-1)return s
return B.f.B(s,0,t)},
no(a,b,c){if(u.R.b(a))return new A.dl(a,b.i("@<0>").O(c).i("dl<1,2>"))
return new A.bN(a,b.i("@<0>").O(c).i("bN<1,2>"))},
bm(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
kb(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
n0(a,b,c){return a},
ok(a){var t,s
for(t=$.aP.length,s=0;s<t;++s)if(a===$.aP[s])return!0
return!1},
bF(a,b,c,d){A.aK(b,"start")
if(c!=null){A.aK(c,"end")
if(b>c)A.a8(A.ag(b,0,c,"start",null))}return new A.da(a,b,c,d.i("da<0>"))},
nL(a,b,c,d){if(u.R.b(a))return new A.cK(a,b,c.i("@<0>").O(d).i("cK<1,2>"))
return new A.bh(a,b,c.i("@<0>").O(d).i("bh<1,2>"))},
nX(a,b,c){var t="takeCount"
A.cc(b,t,u.S)
A.aK(b,t)
if(u.R.b(a))return new A.cL(a,b,c.i("cL<0>"))
return new A.c_(a,b,c.i("c_<0>"))},
pM(a,b,c){var t="count"
if(u.R.b(a)){A.cc(b,t,u.S)
A.aK(b,t)
return new A.cg(a,b,c.i("cg<0>"))}A.cc(b,t,u.S)
A.aK(b,t)
return new A.bk(a,b,c.i("bk<0>"))},
ef(a,b,c){return new A.cf(a,b,c.i("cf<0>"))},
ah(){return new A.cm("No element")},
to(){return new A.cm("Too few elements")},
bH:function bH(){},
cG:function cG(a,b){this.a=a
this.$ti=b},
bN:function bN(a,b){this.a=a
this.$ti=b},
dl:function dl(a,b){this.a=a
this.$ti=b},
dk:function dk(){},
aG:function aG(a,b){this.a=a
this.$ti=b},
cV:function cV(a){this.a=a},
ce:function ce(a){this.a=a},
jP:function jP(){},
P:function P(){},
ae:function ae(){},
da:function da(a,b,c,d){var _=this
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
bh:function bh(a,b,c){this.a=a
this.b=b
this.$ti=c},
cK:function cK(a,b,c){this.a=a
this.b=b
this.$ti=c},
cY:function cY(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
b0:function b0(a,b,c){this.a=a
this.b=b
this.$ti=c},
D:function D(a,b,c){this.a=a
this.b=b
this.$ti=c},
aF:function aF(a,b,c){this.a=a
this.b=b
this.$ti=c},
c_:function c_(a,b,c){this.a=a
this.b=b
this.$ti=c},
cL:function cL(a,b,c){this.a=a
this.b=b
this.$ti=c},
c0:function c0(a,b,c){this.a=a
this.b=b
this.$ti=c},
bk:function bk(a,b,c){this.a=a
this.b=b
this.$ti=c},
cg:function cg(a,b,c){this.a=a
this.b=b
this.$ti=c},
d7:function d7(a,b,c){this.a=a
this.b=b
this.$ti=c},
cM:function cM(a){this.$ti=a},
cN:function cN(a){this.$ti=a},
dg:function dg(a,b){this.a=a
this.$ti=b},
dh:function dh(a,b){this.a=a
this.$ti=b},
b1:function b1(a,b){this.a=a
this.$ti=b},
d0:function d0(a,b){this.a=a
this.b=null
this.$ti=b},
bR:function bR(a,b,c){this.a=a
this.b=b
this.$ti=c},
cf:function cf(a,b,c){this.a=a
this.b=b
this.$ti=c},
aB:function aB(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
bf:function bf(){},
bG:function bG(){},
cq:function cq(){},
bj:function bj(a,b){this.a=a
this.$ti=b},
bl:function bl(a){this.a=a},
dY:function dY(){},
oV(){throw A.x(A.b3("Cannot modify unmodifiable Map"))},
rM(){throw A.x(A.b3("Cannot modify constant Set"))},
qD(a){var t=A.qC(a)
if(t!=null)return t
return"minified:"+a},
wC(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
j(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bs(a)
return t},
ev(a){var t,s=$.pw
if(s==null)s=$.pw=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
tK(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.i(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
ew(a){var t,s,r,q
if(a instanceof A.K)return A.aO(A.ax(a),null)
t=J.b5(a)
if(t===B.a1||t===B.a4||u.ak.b(a)){s=B.x(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.aO(A.ax(a),null)},
pB(a){var t,s,r
if(a==null||typeof a=="number"||A.of(a))return J.bs(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bv)return a.t(0)
if(a instanceof A.R)return a.bz(!0)
t=$.qX()
for(s=0;s<1;++s){r=t[s].cE(a)
if(r!=null)return r}return"Instance of '"+A.ew(a)+"'"},
tL(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
as(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.a2(t,10)|55296)>>>0,t&1023|56320)}throw A.x(A.ag(a,0,1114111,null,null))},
tM(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.c.C(h,1000)
g+=B.c.q(h-t,1000)
s=i?Date.UTC(a,q,c,d,e,f,g):new Date(a,q,c,d,e,f,g).valueOf()
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
aC(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
eu(a){return a.c?A.aC(a).getUTCFullYear()+0:A.aC(a).getFullYear()+0},
nO(a){return a.c?A.aC(a).getUTCMonth()+1:A.aC(a).getMonth()+1},
nN(a){return a.c?A.aC(a).getUTCDate()+0:A.aC(a).getDate()+0},
px(a){return a.c?A.aC(a).getUTCHours()+0:A.aC(a).getHours()+0},
pz(a){return a.c?A.aC(a).getUTCMinutes()+0:A.aC(a).getMinutes()+0},
pA(a){return a.c?A.aC(a).getUTCSeconds()+0:A.aC(a).getSeconds()+0},
py(a){return a.c?A.aC(a).getUTCMilliseconds()+0:A.aC(a).getMilliseconds()+0},
tJ(a){return B.c.C((a.c?A.aC(a).getUTCDay()+0:A.aC(a).getDay()+0)+6,7)+1},
bC(a,b,c){var t,s,r={}
r.a=0
t=[]
s=[]
r.a=b.length
B.a.v(t,b)
r.b=""
if(c!=null&&c.a!==0)c.V(0,new A.js(r,s,t))
return J.r1(a,new A.ej(B.hH,0,t,s,0))},
tI(a,b,c){var t,s=c==null||c.a===0
if(s){if(!!a.$0)return a.$0()
t=a[""+"$0"]
if(t!=null)return t.apply(a,b)}return A.tH(a,b,c)},
tH(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.$R
if(0<g)return A.bC(a,b,c)
t=a.$D
s=t==null
r=!s?t():null
q=J.b5(a)
p=q.$C
if(typeof p=="string")p=q[p]
if(s){if(c!=null&&c.a!==0)return A.bC(a,b,c)
if(0===g)return p.apply(a,b)
return A.bC(a,b,c)}if(Array.isArray(r)){if(c!=null&&c.a!==0)return A.bC(a,b,c)
o=g+r.length
if(0>o)return A.bC(a,b,null)
if(0<o){n=r.slice(0-g)
m=A.X(b,u.z)
B.a.v(m,n)}else m=b
return p.apply(a,m)}else{if(0>g)return A.bC(a,b,c)
m=A.X(b,u.z)
l=Object.keys(r)
if(c==null)for(s=l.length,k=0;k<l.length;l.length===s||(0,A.G)(l),++k){j=r[A.f(l[k])]
if(B.e===j)return A.bC(a,m,c)
B.a.n(m,j)}else{for(s=l.length,i=0,k=0;k<l.length;l.length===s||(0,A.G)(l),++k){h=A.f(l[k])
if(c.I(h)){++i
B.a.n(m,c.h(0,h))}else{j=r[h]
if(B.e===j)return A.bC(a,m,c)
B.a.n(m,j)}}if(i!==c.a)return A.bC(a,m,c)}return p.apply(a,m)}},
aq(a){throw A.x(A.eV(a))},
i(a,b){if(a==null)J.a6(a)
throw A.x(A.eW(a,b))},
eW(a,b){var t,s="index"
if(!A.a0(b))return new A.b7(!0,b,s,null)
t=J.a6(a)
if(b<0||b>=t)return A.iN(b,t,a,s)
return A.pE(b,s)},
wn(a,b,c){if(a<0||a>c)return A.ag(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ag(b,a,c,"end",null)
return new A.b7(!0,b,"end",null)},
eV(a){return new A.b7(!0,a,null,null)},
x(a){return A.aw(a,new Error())},
aw(a,b){var t
if(a==null)a=new A.db()
b.dartException=a
t=A.wM
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
wM(){return J.bs(this.dartException)},
a8(a,b){throw A.aw(a,b==null?new Error():b)},
O(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.a8(A.va(a,b,c),t)},
va(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.df("'"+t+"': Cannot "+p+" "+m+l+o)},
G(a){throw A.x(A.a9(a))},
bn(a){var t,s,r,q,p,o
a=A.qz(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.c([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.kp(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
kq(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
pS(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
nI(a,b){var t=b==null,s=t?null:b.method
return new A.el(a,s,t?null:b.receiver)},
qE(a){if(a==null)return new A.jn(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.cb(a,a.dartException)
return A.vK(a)},
cb(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
vK(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.a2(s,16)&8191)===10)switch(r){case 438:return A.cb(a,A.nI(A.j(t)+" (Error "+r+")",null))
case 445:case 5007:A.j(t)
return A.cb(a,new A.d1())}}if(a instanceof TypeError){q=$.qJ()
p=$.qK()
o=$.qL()
n=$.qM()
m=$.qP()
l=$.qQ()
k=$.qO()
$.qN()
j=$.qS()
i=$.qR()
h=q.a9(t)
if(h!=null)return A.cb(a,A.nI(A.f(t),h))
else{h=p.a9(t)
if(h!=null){h.method="call"
return A.cb(a,A.nI(A.f(t),h))}else if(o.a9(t)!=null||n.a9(t)!=null||m.a9(t)!=null||l.a9(t)!=null||k.a9(t)!=null||n.a9(t)!=null||j.a9(t)!=null||i.a9(t)!=null){A.f(t)
return A.cb(a,new A.d1())}}return A.cb(a,new A.eI(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.d8()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.cb(a,new A.b7(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.d8()
return a},
qw(a){if(a==null)return J.b6(a)
if(typeof a=="object")return A.ev(a)
return J.b6(a)},
wq(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.l(0,a[t],a[s])}return b},
wr(a,b){var t,s=a.length
for(t=0;t<s;++t)b.n(0,a[t])
return b},
vm(a,b,c,d,e,f){u._.a(a)
switch(A.e(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.x(new A.kR("Unsupported number of arguments for wrapped closure"))},
wj(a,b){var t=a.$identity
if(!!t)return t
t=A.wk(a,b)
a.$identity=t
return t},
wk(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.vm)},
rJ(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.eF().constructor.prototype):Object.create(new A.cd(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.oU(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.rF(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.oU(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
rF(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.x("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.rc)}throw A.x("Error in functionType of tearoff")},
rG(a,b,c,d){var t=A.oC
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
oU(a,b,c,d){if(c)return A.rI(a,b,d)
return A.rG(b.length,d,a,b)},
rH(a,b,c,d){var t=A.oC,s=A.rd
switch(b?-1:a){case 0:throw A.x(new A.eD("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
rI(a,b,c){var t,s
if($.oA==null)$.oA=A.oz("interceptor")
if($.oB==null)$.oB=A.oz("receiver")
t=b.length
s=A.rH(t,c,a,b)
return s},
oh(a){return A.rJ(a)},
rc(a,b){return A.dW(v.typeUniverse,A.ax(a.a),b)},
oC(a){return a.a},
rd(a){return a.b},
oz(a){var t,s,r,q=new A.cd("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.x(A.cF("Field name "+a+" not found."))},
n8(a){return v.getIsolateTag(a)},
xk(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
wE(a){var t,s,r,q,p,o=A.f($.qv.$1(a)),n=$.n1[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.nd[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.A($.qs.$2(a,o))
if(r!=null){n=$.n1[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.nd[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.nf(t)
$.n1[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.nd[o]=t
return t}if(q==="-"){p=A.nf(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.qx(a,t)
if(q==="*")throw A.x(A.pT(o))
if(v.leafTags[o]===true){p=A.nf(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.qx(a,t)},
qx(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.ol(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
nf(a){return J.ol(a,!1,null,!!a.$icS)},
wG(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.nf(t)
else return J.ol(t,c,null,null)},
wz(){if(!0===$.oj)return
$.oj=!0
A.wA()},
wA(){var t,s,r,q,p,o,n,m
$.n1=Object.create(null)
$.nd=Object.create(null)
A.wy()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.qy.$1(p)
if(o!=null){n=A.wG(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
wy(){var t,s,r,q,p,o,n=B.V()
n=A.cB(B.W,A.cB(B.X,A.cB(B.y,A.cB(B.y,A.cB(B.Y,A.cB(B.Z,A.cB(B.a_(B.x),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.qv=new A.na(q)
$.qs=new A.nb(p)
$.qy=new A.nc(o)},
cB(a,b){return a(b)||b},
uQ(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.i(b,t)
if(!J.n(s,b[t]))return!1}return!0},
wm(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
po(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.x(A.eb("Illegal RegExp pattern ("+String(p)+")",a))},
wH(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.bS){t=B.f.ah(a,c)
return b.b.test(t)}else return!J.ot(b,B.f.ah(a,c)).gE(0)},
oi(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
wK(a,b,c,d){var t=b.bn(a,d)
if(t==null)return a
return A.om(a,t.b.index,t.gaq(),c)},
qz(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
eX(a,b,c){var t
if(typeof b=="string")return A.wJ(a,b,c)
if(b instanceof A.bS){t=b.gbr()
t.lastIndex=0
return a.replace(t,A.oi(c))}return A.wI(a,b,c)},
wI(a,b,c){var t,s,r,q
for(t=J.ot(b,a),t=t.gp(t),s=0,r="";t.j();){q=t.gm()
r=r+a.substring(s,q.gaM())+c
s=q.gaq()}t=r+a.substring(s)
return t.charCodeAt(0)==0?t:t},
wJ(a,b,c){var t,s,r
if(b===""){if(a==="")return c
t=a.length
for(s=c,r=0;r<t;++r)s=s+a[r]+c
return s.charCodeAt(0)==0?s:s}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.qz(b),"g"),A.oi(c))},
vA(a){var t=a.h(0,0)
t.toString
return t},
qq(a){return a},
ng(a,b,c,d){var t,s,r,q,p,o,n
if(c==null)c=A.vy()
for(t=b.b1(0,a),t=new A.di(t.a,t.b,t.c),s=u.cz,r=0,q="";t.j();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.j(A.qq(B.f.B(a,r,n)))+A.j(c.$1(p))
r=n+o[0].length}t=q+A.j(A.qq(B.f.ah(a,r)))
return t.charCodeAt(0)==0?t:t},
qA(a,b,c,d){var t,s,r,q,p,o
if(typeof b=="string"){t=a.indexOf(b,d)
if(t<0)return a
return A.om(a,t,t+b.length,c)}if(b instanceof A.bS)return d===0?a.replace(b.b,A.oi(c)):A.wK(a,b,c,d)
s=J.qY(b,a,d)
r=s.gp(s)
if(!r.j())return a
q=r.gm()
s=q.gaM()
p=q.gaq()
o=A.eC(s,p,a.length)
return A.om(a,s,o,c)},
om(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
v:function v(a,b){this.a=a
this.b=b},
bo:function bo(a,b){this.a=a
this.b=b},
dt:function dt(a,b){this.a=a
this.b=b},
du:function du(a,b){this.a=a
this.b=b},
dv:function dv(a,b){this.a=a
this.b=b},
c6:function c6(a,b){this.a=a
this.b=b},
dw:function dw(a,b){this.a=a
this.b=b},
dx:function dx(a,b){this.a=a
this.b=b},
bI:function bI(a,b){this.a=a
this.b=b},
bp:function bp(a,b){this.a=a
this.b=b},
c7:function c7(a,b){this.a=a
this.b=b},
cr:function cr(a,b){this.a=a
this.b=b},
dy:function dy(a,b){this.a=a
this.b=b},
ap:function ap(a,b,c){this.a=a
this.b=b
this.c=c},
dz:function dz(a,b,c){this.a=a
this.b=b
this.c=c},
dA:function dA(a,b,c){this.a=a
this.b=b
this.c=c},
dB:function dB(a,b,c){this.a=a
this.b=b
this.c=c},
dC:function dC(a,b,c){this.a=a
this.b=b
this.c=c},
dD:function dD(a,b,c){this.a=a
this.b=b
this.c=c},
cs:function cs(a,b,c){this.a=a
this.b=b
this.c=c},
u:function u(a,b,c){this.a=a
this.b=b
this.c=c},
aU:function aU(a,b,c){this.a=a
this.b=b
this.c=c},
aV:function aV(a){this.a=a},
a_:function a_(a){this.a=a},
ct:function ct(a){this.a=a},
cu:function cu(a){this.a=a},
dE:function dE(a){this.a=a},
dF:function dF(a){this.a=a},
dG:function dG(a){this.a=a},
dH:function dH(a){this.a=a},
dI:function dI(a){this.a=a},
dJ:function dJ(a){this.a=a},
dK:function dK(a){this.a=a},
dL:function dL(a){this.a=a},
bq:function bq(a){this.a=a},
dM:function dM(a){this.a=a},
dN:function dN(a){this.a=a},
cv:function cv(a){this.a=a},
dO:function dO(a){this.a=a},
dP:function dP(a){this.a=a},
cI:function cI(a,b){this.a=a
this.$ti=b},
cH:function cH(){},
af:function af(a,b,c){this.a=a
this.b=b
this.$ti=c},
c2:function c2(a,b){this.a=a
this.$ti=b},
c3:function c3(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cJ:function cJ(){},
al:function al(a,b,c){this.a=a
this.b=b
this.$ti=c},
ej:function ej(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
js:function js(a,b,c){this.a=a
this.b=b
this.c=c},
d6:function d6(){},
kp:function kp(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
d1:function d1(){},
el:function el(a,b,c){this.a=a
this.b=b
this.c=c},
eI:function eI(a){this.a=a},
jn:function jn(a){this.a=a},
bv:function bv(){},
e6:function e6(){},
e7:function e7(){},
eG:function eG(){},
eF:function eF(){},
cd:function cd(a,b){this.a=a
this.b=b},
eD:function eD(a){this.a=a},
kY:function kY(){},
aI:function aI(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iQ:function iQ(a){this.a=a},
j_:function j_(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
ab:function ab(a,b){this.a=a
this.$ti=b},
cW:function cW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ac:function ac(a,b){this.a=a
this.$ti=b},
bU:function bU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a4:function a4(a,b){this.a=a
this.$ti=b},
bT:function bT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
na:function na(a){this.a=a},
nb:function nb(a){this.a=a},
nc:function nc(a){this.a=a},
R:function R(){},
ao:function ao(){},
aL:function aL(){},
ad:function ad(){},
bS:function bS(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
dq:function dq(a){this.b=a},
eJ:function eJ(a,b,c){this.a=a
this.b=b
this.c=c},
di:function di(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
d9:function d9(a,b){this.a=a
this.c=b},
eR:function eR(a,b,c){this.a=a
this.b=b
this.c=c},
eS:function eS(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
wL(a){throw A.aw(new A.cV("Field '"+a+"' has been assigned during initialization."),new Error())},
kP(a){var t=new A.kO(a)
return t.b=t},
kO:function kO(a){this.a=a
this.b=null},
vb(a){return a},
tC(a,b,c){var t=new DataView(a,b)
return t},
tD(a){return new Uint8Array(a)},
oc(a,b,c){if(a>>>0!==a||a>=c)throw A.x(A.eW(b,a))},
qi(a,b,c){var t
if(!(a>>>0!==a))if(b==null)t=a>c
else t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.x(A.wn(a,b,c))
if(b==null)return c
return b},
bW:function bW(){},
cZ:function cZ(){},
l0:function l0(a){this.a=a},
ep:function ep(){},
bi:function bi(){},
bB:function bB(){},
eq:function eq(){},
d_:function d_(){},
dr:function dr(){},
ds:function ds(){},
nQ(a,b){var t=b.c
return t==null?b.c=A.dU(a,"p6",[b.x]):t},
pH(a){var t=a.w
if(t===6||t===7)return A.pH(a.x)
return t===11||t===12},
tX(a){return a.as},
ay(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
aY(a){return A.l_(v.typeUniverse,a,!1)},
c8(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.c8(a0,t,a2,a3)
if(s===t)return a1
return A.q9(a0,s,!0)
case 7:t=a1.x
s=A.c8(a0,t,a2,a3)
if(s===t)return a1
return A.q8(a0,s,!0)
case 8:r=a1.y
q=A.cA(a0,r,a2,a3)
if(q===r)return a1
return A.dU(a0,a1.x,q)
case 9:p=a1.x
o=A.c8(a0,p,a2,a3)
n=a1.y
m=A.cA(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.o8(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.cA(a0,k,a2,a3)
if(j===k)return a1
return A.qa(a0,l,j)
case 11:i=a1.x
h=A.c8(a0,i,a2,a3)
g=a1.y
f=A.vG(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.q7(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.cA(a0,e,a2,a3)
p=a1.x
o=A.c8(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.o9(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.x(A.e3("Attempted to substitute unexpected RTI kind "+a))}},
cA(a,b,c,d){var t,s,r,q,p=b.length,o=A.l2(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.c8(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
vH(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.l2(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.c8(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
vG(a,b,c,d){var t,s=b.a,r=A.cA(a,s,c,d),q=b.b,p=A.cA(a,q,c,d),o=b.c,n=A.vH(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.eO()
t.a=r
t.b=p
t.c=n
return t},
c(a,b){a[v.arrayRti]=b
return a},
qt(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.ww(t)
return a.$S()}return null},
wB(a,b){var t
if(A.pH(b))if(a instanceof A.bv){t=A.qt(a)
if(t!=null)return t}return A.ax(a)},
ax(a){if(a instanceof A.K)return A.E(a)
if(Array.isArray(a))return A.Y(a)
return A.oe(J.b5(a))},
Y(a){var t=a[v.arrayRti],s=u.q
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
E(a){var t=a.$ti
return t!=null?t:A.oe(a)},
oe(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.vk(a,t)},
vk(a,b){var t=a instanceof A.bv?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.uY(v.typeUniverse,t.name)
b.$ccache=s
return s},
ww(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.l_(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
wv(a){return A.c9(A.E(a))},
og(a){var t
if(a instanceof A.R)return A.wo(a.$r,a.aC())
t=a instanceof A.bv?A.qt(a):null
if(t!=null)return t
if(u.ci.b(a))return J.r_(a).a
if(Array.isArray(a))return A.Y(a)
return A.ax(a)},
c9(a){var t=a.r
return t==null?a.r=new A.kZ(a):t},
wo(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.i(r,0)
t=A.dW(v.typeUniverse,A.og(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.i(r,s)
t=A.qc(v.typeUniverse,t,A.og(r[s]))}return A.dW(v.typeUniverse,t,a)},
eY(a){return A.c9(A.l_(v.typeUniverse,a,!1))},
vj(a){var t=this
t.b=A.vE(t)
return t.b(a)},
vE(a){var t,s,r,q,p
if(a===u.K)return A.vs
if(A.ca(a))return A.vw
t=a.w
if(t===6)return A.vg
if(t===1)return A.qo
if(t===7)return A.vn
s=A.vD(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.ca)){a.f="$i"+r
if(r==="t")return A.vq
if(a===u.r)return A.vp
return A.vv}}else if(t===10){q=A.wm(a.x,a.y)
p=q==null?A.qo:q
return p==null?A.ob(p):p}return A.ve},
vD(a){if(a.w===8){if(a===u.S)return A.a0
if(a===u.W||a===u.H)return A.vr
if(a===u.N)return A.vu
if(a===u.y)return A.of}return null},
vi(a){var t=this,s=A.vd
if(A.ca(t))s=A.v2
else if(t===u.K)s=A.ob
else if(A.cC(t)){s=A.vf
if(t===u.I)s=A.o
else if(t===u.T)s=A.A
else if(t===u.fQ)s=A.qf
else if(t===u.e6)s=A.qg
else if(t===u.cD)s=A.v_
else if(t===u.an)s=A.v1}else if(t===u.S)s=A.e
else if(t===u.N)s=A.f
else if(t===u.y)s=A.eT
else if(t===u.H)s=A.oa
else if(t===u.W)s=A.eU
else if(t===u.r)s=A.v0
t.a=s
return t.a(a)},
ve(a){var t=this
if(a==null)return A.cC(t)
return A.wD(v.typeUniverse,A.wB(a,t),t)},
vg(a){if(a==null)return!0
return this.x.b(a)},
vv(a){var t,s=this
if(a==null)return A.cC(s)
t=s.f
if(a instanceof A.K)return!!a[t]
return!!J.b5(a)[t]},
vq(a){var t,s=this
if(a==null)return A.cC(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.K)return!!a[t]
return!!J.b5(a)[t]},
vp(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.K)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
qn(a){if(typeof a=="object"){if(a instanceof A.K)return u.r.b(a)
return!0}if(typeof a=="function")return!0
return!1},
vd(a){var t=this
if(a==null){if(A.cC(t))return a}else if(t.b(a))return a
throw A.aw(A.qj(a,t),new Error())},
vf(a){var t=this
if(a==null||t.b(a))return a
throw A.aw(A.qj(a,t),new Error())},
qj(a,b){return new A.dS("TypeError: "+A.q2(a,A.aO(b,null)))},
q2(a,b){return A.bP(a)+": type '"+A.aO(A.og(a),null)+"' is not a subtype of type '"+b+"'"},
aW(a,b){return new A.dS("TypeError: "+A.q2(a,b))},
vn(a){var t=this
return t.x.b(a)||A.nQ(v.typeUniverse,t).b(a)},
vs(a){return a!=null},
ob(a){if(a!=null)return a
throw A.aw(A.aW(a,"Object"),new Error())},
vw(a){return!0},
v2(a){return a},
qo(a){return!1},
of(a){return!0===a||!1===a},
eT(a){if(!0===a)return!0
if(!1===a)return!1
throw A.aw(A.aW(a,"bool"),new Error())},
qf(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.aw(A.aW(a,"bool?"),new Error())},
eU(a){if(typeof a=="number")return a
throw A.aw(A.aW(a,"double"),new Error())},
v_(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aw(A.aW(a,"double?"),new Error())},
a0(a){return typeof a=="number"&&Math.floor(a)===a},
e(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.aw(A.aW(a,"int"),new Error())},
o(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.aw(A.aW(a,"int?"),new Error())},
vr(a){return typeof a=="number"},
oa(a){if(typeof a=="number")return a
throw A.aw(A.aW(a,"num"),new Error())},
qg(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aw(A.aW(a,"num?"),new Error())},
vu(a){return typeof a=="string"},
f(a){if(typeof a=="string")return a
throw A.aw(A.aW(a,"String"),new Error())},
A(a){if(typeof a=="string")return a
if(a==null)return a
throw A.aw(A.aW(a,"String?"),new Error())},
v0(a){if(A.qn(a))return a
throw A.aw(A.aW(a,"JSObject"),new Error())},
v1(a){if(a==null)return a
if(A.qn(a))return a
throw A.aw(A.aW(a,"JSObject?"),new Error())},
qp(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.aO(a[r],b)
return t},
vC(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.qp(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.aO(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
qk(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.c([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.n(a3,"T"+(s+r))
for(q=u.Q,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.i(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.aO(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.aO(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.aO(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.aO(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.aO(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
aO(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.aO(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.aO(a.x,b)+">"
if(m===8){q=A.vJ(a.x)
p=a.y
return p.length>0?q+("<"+A.qp(p,b)+">"):q}if(m===10)return A.vC(a,b)
if(m===11)return A.qk(a,b,null)
if(m===12)return A.qk(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.i(b,o)
return b[o]}return"?"},
vJ(a){var t=A.qC(a)
if(t!=null)return t
return"minified:"+a},
uZ(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
uY(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.l_(a,b,!1)
else if(typeof n=="number"){t=n
s=A.dV(a,5,"#")
r=A.l2(t)
for(q=0;q<t;++q)r[q]=s
p=A.dU(a,b,r)
o[b]=p
return p}else return n},
uX(a,b){return A.qd(a.tR,b)},
uW(a,b){return A.qd(a.eT,b)},
l_(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.qb(a,null,b,!1)
s.set(b,t)
return t},
dW(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.qb(a,b,c,!0)
r.set(c,s)
return s},
qc(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.o8(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
qb(a,b,c,d){return A.uO(A.uI(a,b,c,d))},
bJ(a,b){b.a=A.vi
b.b=A.vj
return b},
dV(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.b2(null,null)
t.w=b
t.as=c
s=A.bJ(a,t)
a.eC.set(c,s)
return s},
q9(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.uU(a,b,s,c)
a.eC.set(s,t)
return t},
uU(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.ca(b))if(!(b===u.a||b===u.u))if(t!==6)s=t===7&&A.cC(b.x)
if(s)return b
else if(t===1)return u.a}r=new A.b2(null,null)
r.w=6
r.x=b
r.as=c
return A.bJ(a,r)},
q8(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.uS(a,b,s,c)
a.eC.set(s,t)
return t},
uS(a,b,c,d){var t,s
if(d){t=b.w
if(A.ca(b)||b===u.K)return b
else if(t===1)return A.dU(a,"p6",[b])
else if(b===u.a||b===u.u)return u.eH}s=new A.b2(null,null)
s.w=7
s.x=b
s.as=c
return A.bJ(a,s)},
uV(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.b2(null,null)
t.w=13
t.x=b
t.as=r
s=A.bJ(a,t)
a.eC.set(r,s)
return s},
dT(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
uR(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
dU(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.dT(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.b2(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bJ(a,s)
a.eC.set(q,r)
return r},
o8(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.dT(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b2(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bJ(a,p)
a.eC.set(r,o)
return o},
qa(a,b,c){var t,s,r="+"+(b+"("+A.dT(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.b2(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bJ(a,t)
a.eC.set(r,s)
return s},
q7(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.dT(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.dT(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.uR(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.b2(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bJ(a,q)
a.eC.set(s,p)
return p},
o9(a,b,c,d){var t,s=b.as+("<"+A.dT(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.uT(a,b,c,s,d)
a.eC.set(s,t)
return t},
uT(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.l2(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.c8(a,b,s,0)
n=A.cA(a,c,s,0)
return A.o9(a,o,n,c!==n)}}m=new A.b2(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bJ(a,m)},
uI(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
uO(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.uK(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.q4(a,s,m,l,!1)
else if(r===46)s=A.q4(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.c5(a.u,a.e,l.pop()))
break
case 94:l.push(A.uV(a.u,l.pop()))
break
case 35:l.push(A.dV(a.u,5,"#"))
break
case 64:l.push(A.dV(a.u,2,"@"))
break
case 126:l.push(A.dV(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.uM(a,l)
break
case 38:A.uL(a,l)
break
case 63:q=a.u
l.push(A.q9(q,A.c5(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.q8(q,A.c5(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.uJ(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.q5(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.uP(a.u,a.e,p)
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
return A.c5(a.u,a.e,n)},
uK(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
q4(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.uZ(t,p.x)[q]
if(o==null)A.a8('No "'+q+'" in "'+A.tX(p)+'"')
d.push(A.dW(t,p,o))}else d.push(q)
return n},
uM(a,b){var t,s=a.u,r=A.q3(a,b),q=b.pop()
if(typeof q=="string")b.push(A.dU(s,q,r))
else{t=A.c5(s,a.e,q)
switch(t.w){case 11:b.push(A.o9(s,t,r,a.n))
break
default:b.push(A.o8(s,t,r))
break}}},
uJ(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.q3(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.c5(q,a.e,p)
r=new A.eO()
r.a=t
r.b=o
r.c=n
b.push(A.q7(q,s,r))
return
case-4:b.push(A.qa(q,b.pop(),t))
return
default:throw A.x(A.e3("Unexpected state under `()`: "+A.j(p)))}},
uL(a,b){var t=b.pop()
if(0===t){b.push(A.dV(a.u,1,"0&"))
return}if(1===t){b.push(A.dV(a.u,4,"1&"))
return}throw A.x(A.e3("Unexpected extended operation "+A.j(t)))},
q3(a,b){var t=b.splice(a.p)
A.q5(a.u,a.e,t)
a.p=b.pop()
return t},
c5(a,b,c){if(typeof c=="string")return A.dU(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.uN(a,b,c)}else return c},
q5(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.c5(a,b,c[t])},
uP(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.c5(a,b,c[t])},
uN(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.x(A.e3("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.x(A.e3("Bad index "+c+" for "+b.t(0)))},
wD(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.aj(a,b,null,c,null)
s.set(c,t)}return t},
aj(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.ca(d))return!0
t=b.w
if(t===4)return!0
if(A.ca(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.aj(a,c[b.x],c,d,e))return!0
r=d.w
q=u.a
if(b===q||b===u.u){if(r===7)return A.aj(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.aj(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.aj(a,b.x,c,d,e))return!1
return A.aj(a,A.nQ(a,b),c,d,e)}if(t===6)return A.aj(a,q,c,d,e)&&A.aj(a,b.x,c,d,e)
if(r===7){if(A.aj(a,b,c,d.x,e))return!0
return A.aj(a,b,c,A.nQ(a,d),e)}if(r===6)return A.aj(a,b,c,q,e)||A.aj(a,b,c,d.x,e)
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
if(!A.aj(a,k,c,j,e)||!A.aj(a,j,e,k,c))return!1}return A.qm(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.qm(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.vo(a,b,c,d,e)}if(p&&r===10)return A.vt(a,b,c,d,e)
return!1},
qm(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.aj(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.aj(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.aj(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.aj(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.aj(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
vo(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.dW(a,b,s[p])
return A.qe(a,q,null,c,d.y,e)}return A.qe(a,b.y,null,c,d.y,e)},
qe(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.aj(a,b[t],d,e[t],f))return!1
return!0},
vt(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.aj(a,s[t],c,r[t],e))return!1
return!0},
cC(a){var t=a.w,s=!0
if(!(a===u.a||a===u.u))if(!A.ca(a))if(t!==6)s=t===7&&A.cC(a.x)
return s},
ca(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.Q},
qd(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
l2(a){return a>0?new Array(a):v.typeUniverse.sEA},
b2:function b2(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
eO:function eO(){this.c=this.b=this.a=null},
kZ:function kZ(a){this.a=a},
eN:function eN(){},
dS:function dS(a){this.a=a},
q6(a,b,c){return 0},
dR:function dR(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
cw:function cw(a,b){this.a=a
this.$ti=b},
aJ(a,b){return new A.aI(a.i("@<0>").O(b).i("aI<1,2>"))},
r(a,b,c){return b.i("@<0>").O(c).i("pr<1,2>").a(A.wq(a,new A.aI(b.i("@<0>").O(c).i("aI<1,2>"))))},
M(a,b){return new A.aI(a.i("@<0>").O(b).i("aI<1,2>"))},
pt(a){return new A.b4(a.i("b4<0>"))},
en(a){return new A.b4(a.i("b4<0>"))},
ty(a,b){return b.i("ps<0>").a(A.wr(a,new A.b4(b.i("b4<0>"))))},
o7(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
uH(a,b,c){var t=new A.c4(a,b,c.i("c4<0>"))
t.c=a.e
return t},
aA(a,b){var t=J.a5(a)
if(t.j())return t.gm()
return null},
cO(a,b){var t,s,r
if(u.R.b(a)){t=J.Q(a)
if(t.gE(a))return null
return t.gac(a)}s=J.a5(a)
if(!s.j())return null
do r=s.gm()
while(s.j())
return r},
bA(a,b,c){var t=A.aJ(b,c)
t.v(0,a)
return t},
nK(a,b){var t=A.pt(b)
t.v(0,a)
return t},
j1(a){var t,s
if(A.ok(a))return"{...}"
t=new A.bZ("")
try{s={}
B.a.n($.aP,a)
t.a+="{"
s.a=!0
a.V(0,new A.j2(s,t))
t.a+="}"}finally{if(0>=$.aP.length)return A.i($.aP,-1)
$.aP.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
b4:function b4(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eQ:function eQ(a){this.a=a
this.c=this.b=null},
c4:function c4(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
h:function h(){},
a1:function a1(){},
j0:function j0(a){this.a=a},
j2:function j2(a,b){this.a=a
this.b=b},
dn:function dn(a,b){this.a=a
this.$ti=b},
dp:function dp(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
dX:function dX(){},
bV:function bV(){},
de:function de(){},
bD:function bD(){},
dQ:function dQ(){},
cx:function cx(){},
vB(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.qE(s)
r=A.eb(String(t),null)
throw A.x(r)}r=A.mO(q)
return r},
mO(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dm(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.mO(a[t])
return a},
pp(a,b,c){return new A.cU(a,b)},
v9(a){return a.al()},
uF(a,b){return new A.kU(a,[],A.wl())},
uG(a,b,c){var t,s=new A.bZ(""),r=A.uF(s,b)
r.aK(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dm:function dm(a,b){this.a=a
this.b=b
this.c=null},
kT:function kT(a){this.a=a},
eP:function eP(a){this.a=a},
e8:function e8(){},
ea:function ea(){},
cU:function cU(a,b){this.a=a
this.b=b},
em:function em(a,b){this.a=a
this.b=b},
iR:function iR(){},
iT:function iT(a){this.b=a},
iS:function iS(a){this.a=a},
kV:function kV(){},
kW:function kW(a,b){this.a=a
this.b=b},
kU:function kU(a,b,c){this.c=a
this.a=b
this.b=c},
kr:function kr(){},
l1:function l1(a){this.b=0
this.c=a},
aN(a,b){var t,s=b.length
for(;;){if(a>0){t=a-1
if(!(t<s))return A.i(b,t)
t=b[t]===0}else t=!1
if(!t)break;--a}return a},
o5(a,b,c,d){var t,s,r,q=new Uint16Array(d),p=c-b
for(t=a.length,s=0;s<p;++s){r=b+s
if(!(r>=0&&r<t))return A.i(a,r)
r=a[r]
if(!(s<d))return A.i(q,s)
q[s]=r}return q},
eL(a){var t
if(a===0)return $.bb()
if(a===1)return $.cD()
if(a===2)return $.or()
if(Math.abs(a)<4294967296)return A.eK(B.c.au(a))
t=A.uB(a)
return t},
eK(a){var t,s,r,q,p=a<0
if(p){if(a===-9223372036854776e3){t=new Uint16Array(4)
t[3]=32768
s=A.aN(4,t)
return new A.ai(s!==0,t,s)}a=-a}if(a<65536){t=new Uint16Array(1)
t[0]=a
s=A.aN(1,t)
return new A.ai(s===0?!1:p,t,s)}if(a<=4294967295){t=new Uint16Array(2)
t[0]=a&65535
t[1]=B.c.a2(a,16)
s=A.aN(2,t)
return new A.ai(s===0?!1:p,t,s)}s=B.c.q(B.c.ga3(a)-1,16)+1
t=new Uint16Array(s)
for(r=0;a!==0;r=q){q=r+1
if(!(r<s))return A.i(t,r)
t[r]=a&65535
a=B.c.q(a,65536)}s=A.aN(s,t)
return new A.ai(s===0?!1:p,t,s)},
uB(a){var t,s,r,q,p,o,n,m
if(isNaN(a)||a==1/0||a==-1/0)throw A.x(A.cF("Value must be finite: "+a))
t=a<0
if(t)a=-a
a=Math.floor(a)
if(a===0)return $.bb()
s=$.qU()
for(r=s.$flags|0,q=0;q<8;++q){r&2&&A.O(s)
if(!(q<8))return A.i(s,q)
s[q]=0}r=J.qZ(B.j.gcj(s))
r.$flags&2&&A.O(r,13)
r.setFloat64(0,a,!0)
p=(s[7]<<4>>>0)+(s[6]>>>4)-1075
o=new Uint16Array(4)
o[0]=(s[1]<<8>>>0)+s[0]
o[1]=(s[3]<<8>>>0)+s[2]
o[2]=(s[5]<<8>>>0)+s[4]
o[3]=s[6]&15|16
n=new A.ai(!1,o,4)
if(p<0)m=n.ad(0,-p)
else m=p>0?n.a0(0,p):n
if(t)return m.a6(0)
return m},
o6(a,b,c,d){var t,s,r,q,p
if(b===0)return 0
if(c===0&&d===a)return b
for(t=b-1,s=a.length,r=d.$flags|0;t>=0;--t){q=t+c
if(!(t<s))return A.i(a,t)
p=a[t]
r&2&&A.O(d)
if(!(q>=0&&q<d.length))return A.i(d,q)
d[q]=p}for(t=c-1;t>=0;--t){r&2&&A.O(d)
if(!(t<d.length))return A.i(d,t)
d[t]=0}return b+c},
q0(a,b,c,d){var t,s,r,q,p,o,n,m=B.c.q(c,16),l=B.c.C(c,16),k=16-l,j=B.c.a0(1,k)-1
for(t=b-1,s=a.length,r=d.$flags|0,q=0;t>=0;--t){if(!(t<s))return A.i(a,t)
p=a[t]
o=t+m+1
n=B.c.ad(p,k)
r&2&&A.O(d)
if(!(o>=0&&o<d.length))return A.i(d,o)
d[o]=(n|q)>>>0
q=B.c.a0((p&j)>>>0,l)}r&2&&A.O(d)
if(!(m>=0&&m<d.length))return A.i(d,m)
d[m]=q},
pW(a,b,c,d){var t,s,r,q=B.c.q(c,16)
if(B.c.C(c,16)===0)return A.o6(a,b,q,d)
t=b+q+1
A.q0(a,b,c,d)
for(s=d.$flags|0,r=q;--r,r>=0;){s&2&&A.O(d)
if(!(r<d.length))return A.i(d,r)
d[r]=0}s=t-1
if(!(s>=0&&s<d.length))return A.i(d,s)
if(d[s]===0)t=s
return t},
uE(a,b,c,d){var t,s,r,q,p,o,n=B.c.q(c,16),m=B.c.C(c,16),l=16-m,k=B.c.a0(1,m)-1,j=a.length
if(!(n>=0&&n<j))return A.i(a,n)
t=B.c.ad(a[n],m)
s=b-n-1
for(r=d.$flags|0,q=0;q<s;++q){p=q+n+1
if(!(p<j))return A.i(a,p)
o=a[p]
p=B.c.a0((o&k)>>>0,l)
r&2&&A.O(d)
if(!(q<d.length))return A.i(d,q)
d[q]=(p|t)>>>0
t=B.c.ad(o,m)}r&2&&A.O(d)
if(!(s>=0&&s<d.length))return A.i(d,s)
d[s]=t},
kL(a,b,c,d){var t,s,r,q,p=b-d
if(p===0)for(t=b-1,s=a.length,r=c.length;t>=0;--t){if(!(t<s))return A.i(a,t)
q=a[t]
if(!(t<r))return A.i(c,t)
p=q-c[t]
if(p!==0)return p}return p},
uC(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.i(a,p)
o=a[p]
if(!(p<s))return A.i(c,p)
q+=o+c[p]
r&2&&A.O(e)
if(!(p<e.length))return A.i(e,p)
e[p]=q&65535
q=B.c.a2(q,16)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.i(a,p)
q+=a[p]
r&2&&A.O(e)
if(!(p<e.length))return A.i(e,p)
e[p]=q&65535
q=B.c.a2(q,16)}r&2&&A.O(e)
if(!(b>=0&&b<e.length))return A.i(e,b)
e[b]=q},
eM(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.i(a,p)
o=a[p]
if(!(p<s))return A.i(c,p)
q+=o-c[p]
r&2&&A.O(e)
if(!(p<e.length))return A.i(e,p)
e[p]=q&65535
q=0-(B.c.a2(q,16)&1)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.i(a,p)
q+=a[p]
r&2&&A.O(e)
if(!(p<e.length))return A.i(e,p)
e[p]=q&65535
q=0-(B.c.a2(q,16)&1)}},
q1(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l
if(a===0)return
for(t=b.length,s=d.length,r=d.$flags|0,q=0;--f,f>=0;e=m,c=p){p=c+1
if(!(c<t))return A.i(b,c)
o=b[c]
if(!(e>=0&&e<s))return A.i(d,e)
n=a*o+d[e]+q
m=e+1
r&2&&A.O(d)
d[e]=n&65535
q=B.c.q(n,65536)}for(;q!==0;e=m){if(!(e>=0&&e<s))return A.i(d,e)
l=d[e]+q
m=e+1
r&2&&A.O(d)
d[e]=l&65535
q=B.c.q(l,65536)}},
uD(a,b,c){var t,s,r,q=b.length
if(!(c>=0&&c<q))return A.i(b,c)
t=b[c]
if(t===a)return 65535
s=c-1
if(!(s>=0&&s<q))return A.i(b,s)
r=B.c.W((t<<16|b[s])>>>0,a)
if(r>65535)return 65535
return r},
vI(a){var t=new A.aI(u.cV)
a.V(0,new A.n_(t))
return t},
br(a){var t=A.tK(a,null)
if(t!=null)return t
throw A.x(A.eb(a,null))},
b_(a,b,c,d){var t,s=c?J.nG(a,d):J.pm(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
cX(a,b,c){var t,s=A.c([],c.i("H<0>"))
for(t=J.a5(a);t.j();)B.a.n(s,c.a(t.gm()))
if(b)return s
s.$flags=1
return s},
X(a,b){var t,s
if(Array.isArray(a))return A.c(a.slice(0),b.i("H<0>"))
t=A.c([],b.i("H<0>"))
for(s=J.a5(a);s.j();)B.a.n(t,s.gm())
return t},
uh(a){var t
A.aK(0,"start")
t=A.ui(a,0,null)
return t},
ui(a,b,c){var t=a.length
if(b>=t)return""
return A.tL(a,b,t)},
aT(a,b){return new A.bS(a,A.po(a,!1,b,!1,!1,""))},
nW(a,b,c){var t=J.a5(b)
if(!t.j())return a
if(c.length===0){do a+=A.j(t.gm())
while(t.j())}else{a+=A.j(t.gm())
while(t.j())a=a+c+A.j(t.gm())}return a},
pv(a,b){return new A.er(a,b.gcw(),b.gcC(),b.gcB())},
oX(a,b){var t="microsecond"
if(b<0||b>999)throw A.x(A.ag(b,0,999,t,null))
if(a<-864e13||a>864e13)throw A.x(A.ag(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.x(A.bt(b,t,"Time including microseconds is outside valid range"))
return a},
rP(a,b,c,d,e,f,g,h,i){var t=A.tM(a,b,c,d,e,f,g,h,i)
if(t==null)return null
return new A.bd(A.oX(t,h),h,i)},
B(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=$.qG().cr(a)
if(d!=null){t=new A.fR()
s=d.b
if(1>=s.length)return A.i(s,1)
r=s[1]
r.toString
q=A.br(r)
if(2>=s.length)return A.i(s,2)
r=s[2]
r.toString
p=A.br(r)
if(3>=s.length)return A.i(s,3)
r=s[3]
r.toString
o=A.br(r)
if(4>=s.length)return A.i(s,4)
n=t.$1(s[4])
if(5>=s.length)return A.i(s,5)
m=t.$1(s[5])
if(6>=s.length)return A.i(s,6)
l=t.$1(s[6])
if(7>=s.length)return A.i(s,7)
k=new A.fS().$1(s[7])
j=B.c.q(k,1000)
r=s.length
if(8>=r)return A.i(s,8)
i=s[8]!=null
if(i){if(9>=r)return A.i(s,9)
h=s[9]
if(h!=null){g=h==="-"?-1:1
if(10>=r)return A.i(s,10)
r=s[10]
r.toString
f=A.br(r)
if(11>=s.length)return A.i(s,11)
m-=g*(t.$1(s[11])+60*f)}}e=A.rP(q,p,o,n,m,l,j,k%1000,i)
if(e==null)throw A.x(A.eb("Time out of range",a))
return e}else throw A.x(A.eb("Invalid date format",a))},
oW(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
rQ(a){var t=Math.abs(a),s=a<0?"-":"+"
if(t>=1e5)return s+t
return s+"0"+t},
fQ(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
be(a){if(a>=10)return""+a
return"0"+a},
oY(a,b,c){return new A.bO(b+1000*c+864e8*a)},
bP(a){if(typeof a=="number"||A.of(a)||a==null)return J.bs(a)
if(typeof a=="string")return JSON.stringify(a)
return A.pB(a)},
e3(a){return new A.e2(a)},
cF(a){return new A.b7(!1,null,null,a)},
bt(a,b,c){return new A.b7(!0,a,b,c)},
cc(a,b,c){return a},
pE(a,b){return new A.d4(null,null,!0,a,b,"Value not in range")},
ag(a,b,c,d,e){return new A.d4(b,c,!0,a,d,"Invalid value")},
pF(a,b,c,d){if(a<b||a>c)throw A.x(A.ag(a,b,c,d,null))
return a},
eC(a,b,c){if(0>a||a>c)throw A.x(A.ag(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.x(A.ag(b,a,c,"end",null))
return b}return c},
aK(a,b){if(a<0)throw A.x(A.ag(a,0,null,b,null))
return a},
iN(a,b,c,d){return new A.ee(b,!0,a,d,"Index out of range")},
b3(a){return new A.df(a)},
pT(a){return new A.eH(a)},
eE(a){return new A.cm(a)},
a9(a){return new A.e9(a)},
eb(a,b){return new A.hb(a,b)},
tp(a,b,c){var t,s
if(A.ok(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.c([],u.s)
B.a.n($.aP,a)
try{A.vx(a,t)}finally{if(0>=$.aP.length)return A.i($.aP,-1)
$.aP.pop()}s=A.nW(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
nF(a,b,c){var t,s
if(A.ok(a))return b+"..."+c
t=new A.bZ(b)
B.a.n($.aP,a)
try{s=t
s.a=A.nW(s.a,a,", ")}finally{if(0>=$.aP.length)return A.i($.aP,-1)
$.aP.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
vx(a,b){var t,s,r,q,p,o,n,m=a.gp(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.j())return
t=A.j(m.gm())
B.a.n(b,t)
l+=t.length+2;++k}if(!m.j()){if(k<=5)return
if(0>=b.length)return A.i(b,-1)
s=b.pop()
if(0>=b.length)return A.i(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.j()){if(k<=4){B.a.n(b,A.j(q))
return}s=A.j(q)
if(0>=b.length)return A.i(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.j();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.i(b,-1)
l-=b.pop().length+2;--k}B.a.n(b,"...")
return}}r=A.j(q)
s=A.j(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.i(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.n(b,n)
B.a.n(b,r)
B.a.n(b,s)},
jo(a,b,c,d){var t
if(B.l===c){t=B.c.gM(a)
b=J.b6(b)
return A.kb(A.bm(A.bm($.f_(),t),b))}if(B.l===d){t=B.c.gM(a)
b=J.b6(b)
c=J.b6(c)
return A.kb(A.bm(A.bm(A.bm($.f_(),t),b),c))}t=B.c.gM(a)
b=J.b6(b)
c=J.b6(c)
d=J.b6(d)
d=A.kb(A.bm(A.bm(A.bm(A.bm($.f_(),t),b),c),d))
return d},
tE(a){var t,s,r=$.f_()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.G)(a),++s)r=A.bm(r,J.b6(a[s]))
return A.kb(r)},
ai:function ai(a,b,c){this.a=a
this.b=b
this.c=c},
kM:function kM(){},
kN:function kN(){},
n_:function n_(a){this.a=a},
jm:function jm(a,b){this.a=a
this.b=b},
bd:function bd(a,b,c){this.a=a
this.b=b
this.c=c},
fR:function fR(){},
fS:function fS(){},
bO:function bO(a){this.a=a},
kQ:function kQ(){},
a3:function a3(){},
e2:function e2(a){this.a=a},
db:function db(){},
b7:function b7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d4:function d4(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
ee:function ee(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
er:function er(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
df:function df(a){this.a=a},
eH:function eH(a){this.a=a},
cm:function cm(a){this.a=a},
e9:function e9(a){this.a=a},
es:function es(){},
d8:function d8(){},
kR:function kR(a){this.a=a},
hb:function hb(a,b){this.a=a
this.b=b},
eg:function eg(){},
q:function q(){},
Z:function Z(a,b,c){this.a=a
this.b=b
this.$ti=c},
bX:function bX(){},
K:function K(){},
bZ:function bZ(a){this.a=a},
cz(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
r3(b3,b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="name",a7="parties",a8=A.f(b3.h(0,"today")),a9=A.U(a8,b4),b0=u.X,b1=A.c([],b0),b2=A.c([],b0)
for(b0=A.cz(b3.h(0,"items")),t=b0.$ti,b0=new A.l(b0,b0.gk(0),t.i("l<h.E>")),s=a8+"T00:00:00Z",r=u.N,q=u.z,p=u.t,t=t.i("h.E");b0.j();){o=b0.d
if(o==null)o=t.a(o)
n=A.o(o.h(0,"use_per_day"))
if(n==null)n=0
m=A.e(o.h(0,"in_store"))
l=A.o(o.h(0,"price_p"))
if(!J.n(o.h(0,"kind"),"feed")||n<=0)continue
k=A.oN(b4,m,A.o(o.h(0,"pack")),n)
j=k.a
if(j===0)continue
if(l==null)i=null
else{h=A.c([j,l],p)
g=A.c([1000],p)
i=A.C(A.m(h),A.m(g))}if(n>0)h=B.c.W(m>0?m:0,n)
else h=null
h.toString
f=B.f.B(A.B(s).H(864e8*h).G(),0,10)
B.a.n(b2,A.r(["item_id",o.h(0,"id"),"name",o.h(0,a6),"buy",j,"packs",k.b,"cost_p",i,"on",f],r,q))
if(i!=null){j=A.j(o.h(0,a6))+" \u0995\u09c7\u09a8\u09be"
o="Buy "+A.j(o.h(0,a6))
if($.a)o=j
B.a.n(b1,A.r(["on",f,"p",-i,"what",o],r,q))}}for(b0=A.nV(b3,"loan"),t=b0.$ti,b0=new A.l(b0,b0.gk(0),t.i("l<h.E>")),s=u.P,o=u.g,t=t.i("h.E");b0.j();){j=b0.d
if(j==null)j=t.a(j)
if(!J.n(j.h(0,"open"),!0))continue
e=A.e(j.h(0,"paid_p"))+A.e(j.h(0,"interest_p"))
h=o.a(b3.h(0,a7))
h=J.J(h==null?B.h:h,s)
g=h.$ti
g=A.aA(new A.D(h,g.i("z(h.E)").a(new A.f2(j)),g.i("D<h.E>")),s)
d=g==null?null:J.I(g,a6)
j=o.a(j.h(0,"dues"))
j=A.X(J.J(j==null?B.h:j,s),s)
B.a.K(j,new A.f3())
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
a1="\u0995\u09bf\u09b8\u09cd\u09a4\u09bf, "+A.j(d)
a2="Instalment, "+A.j(d)
a1=$.a?a1:a2
B.a.n(b1,A.r(["on",g,"p",-a0,"what",a1],r,q))}}for(b0=A.cz(b3.h(0,"plans")),t=b0.$ti,b0=new A.l(b0,b0.gk(0),t.i("l<h.E>")),t=t.i("h.E");b0.j();){s=b0.d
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
B.a.n(b1,A.r(["on",o,"p",-i,"what",A.j(s)],r,q))}B.a.K(b1,new A.f4())
a3=b3.h(0,"purses")
if(u.f.b(a3)){b0=a3.gaz()
t=u.S
a4=A.no(b0,A.E(b0).i("q.E"),t).D(0,0,new A.f5(),t)}else a4=0
b0=A.c([],u.e)
for(t=b1.length,c=0;c<b1.length;b1.length===t||(0,A.G)(b1),++c){a5=b1[c]
b0.push(new A.bI(A.f(a5.h(0,"on")),A.e(a5.h(0,"p"))))}b0=A.oD(a4,b0).a
t=b0[0]
s=b0[2]
o=b0[1]
b0=b0[3]
j=A.c([],p)
for(h=A.cz(b3.h(0,a7)),g=h.$ti,h=new A.l(h,h.gk(0),g.i("l<h.E>")),g=g.i("h.E");h.j();){a1=h.d
a1=A.o((a1==null?g.a(a1):a1).h(0,"we_owe_p"))
j.push(a1==null?0:a1)}h=u.S
j=B.a.D(j,0,new A.f6(),h)
p=A.c([],p)
for(g=A.cz(b3.h(0,a7)),a1=g.$ti,g=new A.l(g,g.gk(0),a1.i("l<h.E>")),a1=a1.i("h.E");g.j();){a2=g.d
a2=A.o((a2==null?a1.a(a2):a2).h(0,"owes_us_p"))
p.push(a2==null?0:a2)}return A.r(["days",b4,"cash_p",a4,"end_p",t,"low_p",s,"low_on",o,"short_on",b0,"moves",b1,"needs",b2,"we_owe_p",j,"owes_us_p",B.a.D(p,0,new A.f7(),h)],r,q)},
tF(a,b,c){var t,s="state"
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
default:t=J.n(b.h(0,"sex"),"f")&&b.h(0,"calved_on")==null&&B.hF.A(0,b.h(0,s))
break}return t},
tG(a,b){var t,s,r,q=A.c([],u.X)
for(t=A.cz(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(A.tF(a,r,A.f(b.h(0,"for"))))q.push(new A.jr(r,a,b).$0())}return q},
rR(a,b){var t,s,r,q,p,o,n,m,l,k,j="on",i=u.e,h=A.c([],i)
for(t=A.cz(a.h(0,"lines")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
h.push(new A.bI(A.f(r.h(0,j)),A.e(r.h(0,"p"))))}B.a.K(h,new A.fT())
q=A.U(B.a.gF(h).a,-3)
p=A.U(B.a.gac(h).a,3)
t=A.c([],i)
for(s=b.$ti,r=new A.l(b,b.gk(0),s.i("l<h.E>")),s=s.i("h.E");r.j();){o=r.d
if(o==null)o=s.a(o)
n=!1
if(J.n(o.h(0,"account"),"payable")){m=A.f(o.h(0,j))
if(m===q)m=0
else m=m<q?-1:1
if(m>=0){n=A.f(o.h(0,j))
if(n===p)n=0
else n=n<p?-1:1
n=n<=0}}if(n)t.push(new A.bI(A.f(o.h(0,j)),-A.e(o.h(0,"p"))))}s=A.oL(t,h,3).a
r=s[3].length
o=A.c([],i)
for(n=s[1],m=n.length,l=0;l<n.length;n.length===m||(0,A.G)(n),++l){k=n[l]
if(!(k>=0&&k<t.length))return A.i(t,k)
o.push(t[k])}i=A.c([],i)
for(t=s[2],n=t.length,l=0;l<t.length;t.length===n||(0,A.G)(t),++l){k=t[l]
if(!(k>=0&&k<h.length))return A.i(h,k)
i.push(h[k])}return new A.dH([s[0],o,i,r])},
f2:function f2(a){this.a=a},
f3:function f3(){},
f4:function f4(){},
f5:function f5(){},
f6:function f6(){},
f7:function f7(){},
jr:function jr(a,b,c){this.a=a
this.b=b
this.c=c},
jq:function jq(){},
fT:function fT(){},
bK(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
pq(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="weight_g",a1="on",a2=864e8,a3=u.P,a4=a3.a(a9.h(0,"figures")),a5=A.f(a8.h(0,"today")),a6=A.bK(a9.h(0,"days")),a7=A.c([],u.X)
for(t=a6.$ti,s=new A.l(a6,a6.gk(0),t.i("l<h.E>")),r=t.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,a0)!=null)a7.push(q)}p=A.cO(a7,a3)
a3=a7.length
o=a3>1?a7[a3-2]:a
a3=p==null
n=a
if(!a3&&o!=null){a7=A.f(o.h(0,a1))
m=B.c.q(A.B(A.f(p.h(0,a1))+"T00:00:00Z").N(A.B(a7+"T00:00:00Z")).a,a2)
l=A.e(p.h(0,a0))-A.e(o.h(0,a0))
if(m>0&&l>0){a7=u.t
s=A.c([l],a7)
a7=A.c([m],a7)
n=A.C(A.m(s),A.m(a7))}}if(a3)k=0
else{a7=A.f(p.h(0,a1))
k=B.c.q(A.B(a5+"T00:00:00Z").N(A.B(a7+"T00:00:00Z")).a,a2)}a7=t.i("z(h.E)")
t=t.i("D<h.E>")
j=A.X(new A.D(a6,a7.a(new A.iU(a5)),t),t.i("q.E"))
s=j.length
s=s>3?s-3:0
i=A.bF(j,s,a,A.Y(j).c).am(0)
s=new A.iY()
h=A.ox(a9,a5)
g=A.e(a4.h(0,"left"))
f=B.a.D(i,0,new A.iV(h,g),u.S)
e=new A.D(a6,a7.a(new A.iW(a5)),t)
d=new A.D(e,t.i("z(q.E)").a(new A.iX()),t.i("D<q.E>")).gk(0)
c=s.$2(i,"feed_g")
b=s.$2(i,"feed_p")
if(a3)a7=a
else{a7=A.e(p.h(0,a0))
a7+=(n==null?0:n)*k}a3=a3?a:p.h(0,a1)
if(f>0){t=u.t
r=A.c([c],t)
t=A.c([f],t)
t=A.C(A.m(r),A.m(t))}else t=a
if(c>0&&b>0){r=u.t
q=A.c([b,1000],r)
r=A.c([c],r)
r=A.C(A.m(q),A.m(r))}else r=a
if(d>0&&g>0){q=u.t
s=A.c([s.$2(e,"dead"),1e5],q)
q=A.c([g,d],q)
q=A.C(A.m(s),A.m(q))
s=q}else s=0
return A.r(["birds",g,"avg_g",a7,"weighed_on",a3,"gain_g",n,"feed_g",t,"feed_price_p",r,"death_100k",s,"other_p",0],u.N,u.z)},
tw(b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="no_loss_price_p",a7=A.o(b5.h(0,"birds")),a8=A.o(b5.h(0,"avg_g")),a9=A.o(b5.h(0,"gain_g")),b0=A.o(b5.h(0,"feed_g")),b1=A.o(b5.h(0,"feed_price_p")),b2=A.o(b5.h(0,"price_p"))
if(a7==null||a7<1||a8==null||a9==null||b0==null||b1==null||b2==null)return null
t=A.o(b5.h(0,"death_100k"))
if(t==null)t=0
s=A.o(b5.h(0,"step_p"))
if(s==null)s=0
r=A.f(b3.h(0,"today"))
q=A.c([],u.X)
p=A.tu(b3,b4,r)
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
a5=A.oK(a8+a9*a0,f,t,b0,b1,a9,a1,a2,a5).b
e+=a5
a2=A.c([f,h],g)
a1=A.c([1e5],g)
f=A.C(A.m(a2),A.m(a1))
if(e>c){c=e
d=a}a0=!1
if(j)if(a>=p)a0=n==null||e>b
if(a0){b=e
n=a}a0=B.f.B(A.B(i).H(864e8*a).G(),0,10)
a1=a4?0:a3
a2=!j||a<p
B.a.n(q,A.r(["day",a,"on",a0,"gain_p",a5,"sum_p",e,"avg_g",a8+a9*a,"price_p",a1,"held",a2],m,l))}j=A.c([a7*a8,b2],g)
g=A.c([1000],g)
g=A.C(A.m(j),A.m(g))
j=u.P
if(A.a0(j.a(b4.h(0,"figures")).h(0,a6))){j=B.c.u(b2,A.e(j.a(b4.h(0,"figures")).h(0,a6)))+1
if(!(j>=0&&j<3))return A.i(B.p,j)
j=B.p[j]}else j=null
return A.r(["rows",q,"best",d,"best_p",c,"held",!o,"unknown",k,"free_in",p,"best_free",n,"value_p",g,"verdict",j],m,l)},
tu(a,b,c){var t,s,r,q,p,o,n,m,l,k
for(t=A.pj(A.bK(a.h(0,"holds")),null,A.f(b.h(0,"id")),c,"meat"),s=t.length,r=c+"T00:00:00Z",q=0,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
n=A.f(o.h(0,"last_dose_on"))
m=A.e5(A.o(o.h(0,"meat_days")),n).a
if(m==null)return null
n=A.B(m+"T00:00:00Z")
l=A.B(r)
k=B.c.q(n.b-l.b+1000*(n.a-l.a),864e8)
if(k>q)q=k}return q},
tv(a){var t,s,r,q,p,o,n,m=null
if(a.h(0,"unknown")===!0)return $.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987\u0964 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"How long the medicine holds the sale is not known. Ask the vet first and write it down."
t=A.o(a.h(0,"best_free"))
if(t==null)return $.a?"\u0986\u0997\u09be\u09ae\u09c0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7 \u09a8\u09be, \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u099a\u09b2\u099b\u09c7\u0964":"No sale within 7 days, a withdrawal period is running."
if(t===0)return $.a?"\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, \u09b0\u09be\u0996\u09b2\u09c7 \u09b2\u09be\u09ad \u09ac\u09be\u09a1\u09bc\u09c7 \u09a8\u09be\u0964 \u0986\u099c \u09ac\u09c7\u099a\u09be \u09ad\u09be\u09b2\u09cb\u0964":"By this sum, keeping them brings nothing more."
s=u.j.a(a.h(0,"rows"))
r=t-1
if(!(r>=0&&r<s.length))return A.i(s,r)
q=A.e(J.I(A.Y(s).i("aG<1,p<d,@>>").y[1].a(s[r]),"sum_p"))
s=u.t
if(q>0){r=A.a7(t)
p=A.c([q],s)
o=A.c([1e4],s)
o="\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, "+r+" \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.S(A.C(A.m(p),A.m(o))*1e4,m,!0)+" \u09ac\u09c7\u09b6\u09bf \u09a5\u09be\u0995\u09c7\u0964"
p=A.a7(t)
r=A.c([q],s)
s=A.c([1e4],s)
s="By this sum, "+p+" more leave about "+A.S(A.C(A.m(r),A.m(s))*1e4,m,!0)+" more."
if($.a)s=o}else{r=A.a7(t)
p=-q
o=A.c([p],s)
n=A.c([1e4],s)
n="\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7\u09c7 "+r+" \u09aa\u09b0 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7, \u09a4\u09be\u09a4\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.S(A.C(A.m(o),A.m(n))*1e4,m,!0)+" \u0995\u09ae \u09a5\u09be\u0995\u09c7\u0964"
o=A.a7(t)
p=A.c([p],s)
s=A.c([1e4],s)
s="They may be sold in "+o+", and that leaves about "+A.S(A.C(A.m(p),A.m(s))*1e4,m,!0)+" less."
if($.a)s=n}return s},
ox(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=u.P,h=A.M(j,i)
for(t=A.bK(a.h(0,"days")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
h.l(0,A.f(r.h(0,"on")),r)}q=A.f(a.h(0,"placed_on"))
p=A.M(j,u.S)
o=A.e(i.a(a.h(0,"figures")).h(0,"left"))
for(j=b+"T00:00:00Z",n=0;n<=60;++n){m=B.f.B(A.B(j).H(864e8*-n).G(),0,10)
if(m===q)i=0
else i=m<q?-1:1
if(i<0)break
p.l(0,m,o)
l=h.h(0,m)
if(l==null)continue
i=new A.fi(l)
t=i.$1("dead")
s=i.$1("culled")
if(typeof t!=="number")return t.aa()
if(typeof s!=="number")return A.aq(s)
r=i.$1("sold")
if(typeof r!=="number")return A.aq(r)
k=i.$1("moved")
if(typeof k!=="number")return A.aq(k)
i=i.$1("came")
if(typeof i!=="number")return A.aq(i)
o+=t+s+r+k-i}return p},
r8(a,b){var t=A.bK(a.h(0,"past")),s=t.$ti
return A.aA(new A.D(t,s.i("z(h.E)").a(new A.fd(b)),s.i("D<h.E>")),u.P)},
e4(a){var t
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
oy(a){var t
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
rb(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=A.U(A.f(a8.h(0,"today")),-a9+1),a3=u.N,a4=u.S,a5=A.M(a3,a4),a6=u.X,a7=A.c([],a6)
for(t=A.bK(a8.h(0,"batches")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.z,q=u.P,p=u.f,o=u.g,s=s.i("h.E"),n=0;t.j();){m=t.d
if(m==null)m=s.a(m)
if(b0!=null&&!J.n(m.h(0,"id"),b0))continue
l=A.M(a3,a4)
k=A.c([],a6)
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
d=(p.b(g.h(0,"signs"))?p.a(g.h(0,"signs")):B.i).gP()
d=d.gp(d)
while(d.j()){c=d.gm()
e.l(0,A.f(c.a),A.e(c.b))}b=f-new A.ac(e,e.$ti.i("ac<2>")).D(0,0,new A.fe(),a4)
if(b>0){d=e.h(0,"unknown")
e.l(0,"unknown",(d==null?0:d)+b)}e.V(0,new A.ff(l))
B.a.n(k,A.r(["on",g.h(0,"on"),"dead",f,"signs",e],a3,r))
h+=f}if(h===0)continue
l.V(0,new A.fg(a5))
n+=h
B.a.n(a7,A.r(["batch_id",m.h(0,"id"),"dead",h,"signs",l,"days",k],a3,r))}a4=a5.$ti.i("a4<1,2>")
a=A.X(new A.a4(a5,a4),a4.i("q.E"))
B.a.K(a,new A.fh())
a4=A.c([],u.d)
for(a6=a.length,t=u.Q,s=n>0,q=u.t,a0=0;a0<a.length;a.length===a6||(0,A.G)(a),++a0){a1=a[a0]
p=a1.b
if(s){o=A.c([p,1000],q)
m=A.c([n],q)
m=A.C(A.m(o),A.m(m))
o=m}else o=null
a4.push(A.r(["sign",a1.a,"n",p,"x10",o],a3,t))}return A.r(["dead",n,"signs",a4,"sheds",a7],a3,r)},
r9(a){var t
switch(a){case"huddled":t=B.ej
break
case"far":t=B.cI
break
case"side":t=B.cT
break
default:t=B.c8
break}return t},
ow(a){var t
switch(a){case"huddled":t=$.a?"\u0997\u09be\u09a6\u09be\u0997\u09be\u09a6\u09bf \u0995\u09b0\u09c7 \u0986\u099b\u09c7":"Huddled together"
break
case"far":t=$.a?"\u09a4\u09be\u09aa \u09a5\u09c7\u0995\u09c7 \u09a6\u09c2\u09b0\u09c7 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Far from the heat"
break
case"side":t=$.a?"\u098f\u0995 \u09aa\u09be\u09b6\u09c7 \u099c\u09a1\u09bc\u09cb":"All on one side"
break
default:t=$.a?"\u09b8\u09ae\u09be\u09a8 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Spread evenly"
break}return t},
ra(a){var t
switch(a){case"huddled":t=$.a?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be \u09b2\u09be\u0997\u099b\u09c7\u0964 \u09a4\u09be\u09aa \u09ac\u09be\u09a1\u09bc\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a8\u09be\u09ae\u09be\u09a8\u0964":"They are cold. More heat, or the brooder lower."
break
case"far":t=$.a?"\u09ac\u09c7\u09b6\u09bf \u0997\u09b0\u09ae\u0964 \u09a4\u09be\u09aa \u0995\u09ae\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a4\u09c1\u09b2\u09c1\u09a8\u0964":"Too warm. Less heat, or the brooder higher."
break
case"side":t=$.a?"\u098f\u0995 \u09a6\u09bf\u0995 \u09a5\u09c7\u0995\u09c7 \u09ac\u09be\u09a4\u09be\u09b8 \u0986\u09b8\u099b\u09c7, \u09ac\u09be \u0986\u09b2\u09cb \u09b8\u09ae\u09be\u09a8 \u09a8\u09af\u09bc\u0964 \u09aa\u09b0\u09cd\u09a6\u09be \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"A draught, or uneven light. See to the curtains."
break
default:t=$.a?"\u09a4\u09be\u09aa \u09a0\u09bf\u0995 \u0986\u099b\u09c7\u0964":"The warmth is right."
break}return t},
tV(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=u.P,c=d.a(a3.h(0,"figures")),b=A.e(c.h(0,"placed")),a=A.bK(a2.h(0,"past")),a0=a.$ti,a1=a0.i("D<h.E>")
a1=A.nX(new A.D(a,a0.i("z(h.E)").a(new A.jF(a3)),a1),5,a1.i("q.E"))
t=A.X(a1,A.E(a1).i("q.E"))
s=new A.jJ()
a=u.X
r=A.c([],a)
for(a0=u.N,a1=u.z,q=u.S,p=u.t,o=0;o<6;++o){n=B.ce[o]
m=n.a
l=n.b
k=s.$2(c,m)
if(k==null)continue
n=A.c([],p)
for(j=t.length,i=0;i<t.length;t.length===j||(0,A.G)(t),++i){h=s.$2(d.a(t[i].h(0,"figures")),m)
if(h!=null)n.push(h)}if(n.length===0)g=null
else{j=A.c([B.a.D(n,0,new A.jG(),q)],p)
n=A.c([n.length],p)
g=A.C(A.m(j),A.m(n))}B.a.n(r,A.r(["key",m,"value",k,"before",g,"better",g==null||l==null||g===k?null:k<g===l],a0,a1))}d=u.f
d=(d.b(c.h(0,"costs_p"))?d.a(c.h(0,"costs_p")):B.i).gP().ag(0,new A.jH())
f=A.X(d,d.$ti.i("q.E"))
B.a.K(f,new A.jI())
d=t.length
a=A.c([],a)
for(q=f.length,o=0;o<f.length;f.length===q||(0,A.G)(f),++o){e=f[o]
n=A.e(e.b)
j=A.e(c.h(0,"cost_p"))
if(j>0){h=A.c([n,1000],p)
j=A.c([j],p)
j=A.C(A.m(h),A.m(j))}else j=null
a.push(A.r(["kind",e.a,"p",n,"x10",j],a0,a1))}return A.r(["lines",r,"earlier",d,"costs",a,"next",A.tU(a3,r,b)],a0,a1)},
pG(a){var t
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
jK(a,b){var t,s,r=null
A:{if("profit_each_p"===a||"cost_per_kg_p"===a){t=A.S(b,r,!1)
break A}if("fcr_x100"===a){t=A.W(b,2,r)
s=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
s=t+" "+s
t=s
break A}if("death_x10"===a){t=A.W(b,1,r)+"%"
break A}if("age_days"===a){t=A.a7(b)
break A}if("gain_x10"===a){t=A.W(b,1,r)
s=$.a?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
s=t+" "+s
t=s
break A}t=A.w(A.y(b),r)
break A}return t},
tU(a,b,c){var t,s,r="fcr_x100",q=u.P.a(a.h(0,"figures")),p=A.c([],u.s),o=new A.jD(b),n=u.f
n=(n.b(q.h(0,"signs"))?n.a(q.h(0,"signs")):B.i).gP().ag(0,new A.jB())
t=A.X(n,n.$ti.i("q.E"))
B.a.K(t,new A.jC())
if(o.$1("death_x10")){if(t.length===0)n=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf, \u0986\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987\u0964 \u09aa\u09b0\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a\u09c7 \u0995\u09c0 \u09a6\u09c7\u0996\u09c7 \u09ae\u09b0\u099b\u09c7 \u09a4\u09be \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"More died than before, and no signs were written. Write them in the next batch."
else{n="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf\u0964 \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.e4(A.j(B.a.gF(t).a))+" ("+A.w(A.y(A.e(B.a.gF(t).b)),null)+"\u099f\u09bf)\u0964"
s="More died than before. Seen most: "+A.e4(A.j(B.a.gF(t).a)).toLowerCase()+" ("+A.j(B.a.gF(t).b)+")."
n=$.a?n:s}B.a.n(p,n)}if(o.$1(r))B.a.n(p,$.a?"\u09e7 \u0995\u09c7\u099c\u09bf \u0993\u099c\u09a8\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0997\u09c7\u099b\u09c7\u0964 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09be\u09a4\u09cd\u09b0\u09c7\u09b0 \u0989\u099a\u09cd\u099a\u09a4\u09be, \u0985\u09aa\u099a\u09af\u09bc \u0986\u09b0 \u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram took more feed. Look at the height of the feeders, at waste, and weigh more often.")
if(o.$1("cost_per_kg_p")&&!o.$1(r))B.a.n(p,$.a?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7, \u0995\u09bf\u09a8\u09cd\u09a4\u09c1 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09b0\u09bf\u09ae\u09be\u09a3 \u09ac\u09be\u09a1\u09bc\u09c7\u09a8\u09bf\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be, \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0986\u09b0 \u0985\u09a8\u09cd\u09af \u0996\u09b0\u099a \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram cost more, though not for more feed. Compare the price of chicks, of feed and the other costs.")
o=A.o(q.h(0,"missing_days"))
if((o==null?0:o)>0)B.a.n(p,$.a?"\u0995\u09bf\u099b\u09c1 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09a8\u09bf, \u09a4\u09be\u0987 \u09ab\u09b2 \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995\u0964":"Some days were not written, so the figures are estimates.")
return p},
rL(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=u.N,h=A.M(i,u.D)
for(t=A.bK(a.h(0,"past")),s=t.$ti,r=s.i("z(h.E)").a(new A.fy(c)),t=t.gp(t),s=new A.aF(t,r,s.i("aF<h.E>")),r=u.P,q=u.X;s.j();){p=t.gm()
switch(b){case"hatchery":o=A.A(p.h(0,"hatchery_id"))
break
case"shed":o=A.A(p.h(0,"unit_id"))
break
case"season":o=A.u0(A.f(p.h(0,"placed_on")))
break
default:o=A.rK(a,p)
break}if(o!=null){n=h.h(0,o)
if(n==null){n=A.c([],q)
h.l(0,o,n)
o=n}else o=n
J.f0(o,r.a(p.h(0,"figures")))}}m=new A.fG(b,a)
l=new A.fE()
t=A.c([],q)
for(s=new A.a4(h,h.$ti.i("a4<1,2>")).gp(0),r=u.z;s.j();){k=s.d
q=k.a
p=m.$1(q)
if(p==null)p=$.a?"\u09a8\u09be\u09ae \u09a8\u09c7\u0987":"No name"
o=k.b
n=J.Q(o)
t.push(A.r(["key",q,"name",p,"batches",n.gk(o),"enough",n.gk(o)>=3,"fcr_x100",l.$2(o,new A.fz()),"death_x10",l.$2(o,new A.fA()),"profit_each_p",l.$2(o,new A.fB())],i,r))}s=u.dq
j=A.X(new A.D(t,u.h1.a(new A.fC()),s),s.i("q.E"))
B.a.K(t,new A.fD(new A.fI()))
return A.r(["rows",t,"enough",j.length>=2,"least",3],i,r)},
rK(a,b){var t,s,r,q,p,o,n,m=u.P,l=m.a(b.h(0,"figures")).h(0,"feeds"),k=A.M(u.N,u.S)
if(!u.f.b(l))return null
for(t=l.gP(),t=t.gp(t),s=u.g;t.j();){r=t.gm()
q=s.a(a.h(0,"items"))
q=J.J(q==null?B.h:q,m)
p=q.$ti
o=A.aA(new A.D(q,p.i("z(h.E)").a(new A.fw(r)),p.i("D<h.E>")),m)
if(o==null)continue
q=o.h(0,"maker")
n=A.f(q==null?o.h(0,"name"):q)
q=k.h(0,n)
if(q==null)q=0
k.l(0,n,q+A.e(r.b))}return k.a===0?null:new A.a4(k,k.$ti.i("a4<1,2>")).ar(0,new A.fx()).a},
r7(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.bK(a.h(0,"past")),k=l.$ti,j=k.i("D<h.E>")
j=A.nX(new A.D(l,k.i("z(h.E)").a(new A.f8(d)),j),5,j.i("q.E"))
k=A.E(j)
k=A.nL(j,k.i("p<d,@>(q.E)").a(new A.f9()),k.i("q.E"),u.P)
t=A.X(k,A.E(k).i("q.E"))
s=new A.fb()
if(c==null){l=A.Y(t)
r=s.$1(new A.b0(t,l.i("b(1)").a(new A.fa()),l.i("b0<1,b>")))}else r=c
l=u.t
k=A.c([],l)
for(j=t.length,q=0;q<t.length;t.length===j||(0,A.G)(t),++q){p=t[q]
if(A.a0(p.h(0,"cost_p"))&&A.e(p.h(0,"placed"))>0){o=A.c([A.e(p.h(0,"cost_p"))],l)
n=A.c([A.e(p.h(0,"placed"))],l)
k.push(A.C(A.m(o),A.m(n)))}}m=s.$1(k)
l=t.length
k=r==null
j=k?null:A.U(e,-r)
k=!k&&B.f.u(A.U(e,-r),A.f(a.h(0,"today")))<0
return A.r(["days",r,"batches",l,"place_on",j,"late",k,"each_p",m,"cost_p",m==null?null:m*b],u.N,u.z)},
ov(a){var t,s,r,q,p,o,n,m,l=B.c.q(B.c.q(A.B(a+"T00:00:00Z").N(A.B("0622-07-19T00:00:00Z")).a,864e8)*1e4,3543671),k=u.X,j=A.c([],k)
for(t=l+3,s=u.N,r=u.z,q=l;q<=t;++q)for(p=0;p<3;++p){o=B.er[p]
j.push(A.r(["what",o.a,"on",A.oM(o.c,o.b,q)],s,r))}n=A.U(a,540)
k=A.c([],k)
for(t=j.length,p=0;p<j.length;j.length===t||(0,A.G)(j),++p){m=j[p]
o=A.f(m.h(0,"on"))
if(o===a)o=0
else o=o<a?-1:1
if(o>0){o=A.f(m.h(0,"on"))
if(o===n)o=0
else o=o<n?-1:1
o=o<=0}else o=!1
if(o){o=A.aJ(s,r)
o.v(0,m)
o.l(0,"name",A.r6(A.f(m.h(0,"what"))))
k.push(o)}}return k},
r6(a){var t
switch(a){case"ramadan":t=$.a?"\u09b0\u09ae\u099c\u09be\u09a8 \u09b6\u09c1\u09b0\u09c1":"Ramadan begins"
break
case"fitr":t=$.a?"\u0988\u09a6\u09c1\u09b2 \u09ab\u09bf\u09a4\u09b0":"Eid al-Fitr"
break
default:t=$.a?"\u0988\u09a6\u09c1\u09b2 \u0986\u099c\u09b9\u09be":"Eid al-Adha"
break}return t},
iU:function iU(a){this.a=a},
iY:function iY(){},
iZ:function iZ(a){this.a=a},
iV:function iV(a,b){this.a=a
this.b=b},
iW:function iW(a){this.a=a},
iX:function iX(){},
fi:function fi(a){this.a=a},
fd:function fd(a){this.a=a},
fe:function fe(){},
ff:function ff(a){this.a=a},
fg:function fg(a){this.a=a},
fh:function fh(){},
jF:function jF(a){this.a=a},
jJ:function jJ(){},
jG:function jG(){},
jH:function jH(){},
jI:function jI(){},
jD:function jD(a){this.a=a},
jE:function jE(a){this.a=a},
jB:function jB(){},
jC:function jC(){},
fy:function fy(a){this.a=a},
fG:function fG(a,b){this.a=a
this.b=b},
fH:function fH(a){this.a=a},
fE:function fE(){},
fF:function fF(){},
fz:function fz(){},
fA:function fA(){},
fB:function fB(){},
fC:function fC(){},
fI:function fI(){},
fD:function fD(a){this.a=a},
fw:function fw(a){this.a=a},
fx:function fx(){},
f8:function f8(a){this.a=a},
f9:function f9(){},
fb:function fb(){},
fc:function fc(){},
fa:function fa(){},
m(a){return B.a.D(a,$.cD(),new A.fj(),u.dG)},
C(a,b){var t=a.gbc(0),s=b.gbc(0),r=a.a?a.a6(0):a,q=b.a?b.a6(0):b,p=$.or()
return t*s*r.ab(0,p).aa(0,q).W(0,q.ab(0,p)).au(0)},
aR(a){return J.nk(a,0,new A.fk(),u.S)},
ri(a,b,c,d,e){return A.e(d)-A.e(b)-A.e(a)-A.e(e)-A.e(c)},
rr(a,b){return A.e(b)*A.e(a)},
ro(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.c([a,100],t)
t=A.c([b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
oJ(a,b,c,d){var t,s
A.e(c)
A.e(d)
A.e(a)
A.e(b)
if(c>0&&a>0&&b>0){t=u.t
s=A.c([10,d,d],t)
t=A.c([c,a,b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
rk(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.c([a,1000],t)
t=A.c([b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
ru(a,b){var t=B.c.u(A.e(b),A.e(a))+1
if(!(t>=0&&t<3))return A.i(B.p,t)
return B.p[t]},
oK(a,b,c,d,e,f,g,h,i){var t,s
A.e(b)
A.e(a)
A.e(f)
A.e(d)
A.e(e)
A.e(g)
A.e(c)
A.e(h)
t=u.t
s=A.C(A.m(A.c([b,1e5-c,a+f,A.e(i)],t)).a7(0,A.m(A.c([b,1e5,a,h],t))).a7(0,A.m(A.c([b,1e5,d,e],t))).a7(0,A.m(A.c([g,1e8],t))),A.eL(1e8))
return new A.dt(s>0?"keep":"sell",s)},
rh(a,b,c,d,e){var t,s,r,q,p,o=A.Y(e),n=o.i("b(1)")
o=o.i("b0<1,b>")
t=A.aR(new A.b0(e,n.a(new A.fm()),o))
s=A.aR(new A.b0(e,n.a(new A.fn()),o))
o=A.aR(new A.b0(e,n.a(new A.fo()),o))
n=t>0
if(n){r=u.t
q=A.c([c,100],r)
r=A.c([t],r)
r=A.C(A.m(q),A.m(r))}else r=null
q=A.oJ(a,c,d,t)
if(n){n=u.t
p=A.c([b,1000],n)
n=A.c([t],n)
n=A.C(A.m(p),A.m(n))}else n=null
return new A.dP([o,n,q,r,s,s-b,t])},
rq(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.c([a,1000],t)
t=A.c([b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
rp(a,b,c,d){var t,s
A.e(d)
A.e(b)
A.e(c)
A.e(a)
if(a>0){t=u.t
s=A.c([d,b,c],t)
t=A.c([1000,a],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
nm(a,b,c,d){var t,s
A.e(a)
A.e(b)
A.e(c)
A.e(d)
if(a>0){t=u.t
s=A.c([b+c+d],t)
t=A.c([a],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
oQ(a,b,c,d){var t,s
A.e(a)
A.e(c)
A.e(d)
A.e(b)
t=a>c?a-c:0
s=u.t
t=A.c([t,b,12],s)
s=A.c([d,365],s)
return A.C(A.m(t),A.m(s))},
rs(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.c([a,1000],t)
t=A.c([b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
oH(a,b,c,d){A.e(b)
A.e(d)
A.e(a)
A.e(c)
if(d<=c)return 0
return b>d?B.c.W((d-c)*a+b-d-1,b-d):null},
rn(a,b,c,d){var t,s
A.e(b)
A.e(a)
A.e(d)
t=u.t
s=A.c([A.e(c)-a,d],t)
t=A.c([10],t)
return b+A.C(A.m(s),A.m(t))},
rj(a,b,c,d){var t,s
A.f(d)
A.e(a)
A.e(c)
A.e(b)
t=A.U(d,a)
s=A.U(d,c-b)
return new A.dB(A.U(d,c),s,t)},
oO(a,b,c,d){var t
A.f(a)
A.A(c)
A.f(d)
A.e(b)
t=B.c.q(A.B((c==null?d:c)+"T00:00:00Z").N(A.B(a+"T00:00:00Z")).a,864e8)
return new A.dw(t>b?t-b:0,t)},
nn(a,b,c){var t
A.f(c)
A.e(a)
t=B.c.q(A.B(A.f(b)+"T00:00:00Z").N(A.B(c+"T00:00:00Z")).a,864e8)
return A.U(c,(t<=0?1:B.c.W(t+a-1,a))*a)},
rv(a,b){var t,s
A.f(b)
t=A.e(a)+720
s=A.U(b,B.c.q(t,1440))
return new A.dx(B.c.C(t,1440),s)},
rx(a,b){var t,s
A.e(a)
t=u.t
s=A.c([a,a,A.e(b),45359237],t)
t=A.c([491611920],t)
return A.C(A.m(s),A.m(t))},
oG(a,b,c){var t,s
A.e(b)
A.e(c)
A.e(a)
if(a>0){t=u.t
s=A.c([c-b],t)
t=A.c([a],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
oM(a,b,c){A.e(c)
A.e(b)
A.e(a)
return A.U("1970-01-01",B.c.q(11*c+3,30)+354*c+30*b-B.c.q(b-1,2)+a+1948055-2440588)},
rm(a,b){var t
A.e(b)
A.e(a)
if(a>0)t=B.c.W(b>0?b:0,a)
else t=null
return t},
rg(a,b){var t=u.t,s=A.c([A.e(b),A.e(a)],t)
t=A.c([1000],t)
return A.C(A.m(s),A.m(t))},
oF(a,b,c){var t,s,r,q
A.e(a)
A.e(b)
A.e(c)
t=b-a
s=a>0
if(s){r=u.t
q=A.c([t,1000],r)
r=A.c([a],r)
r=A.C(A.m(q),A.m(r))}else r=null
if(s&&c>0){s=u.t
q=A.c([t,365,100],s)
s=A.c([a,c],s)
s=A.C(A.m(q),A.m(s))}else s=null
return new A.dC(t,r,s)},
rw(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.aR(b)
if(e<=0||B.a.X(b,new A.fq()))return null
t=a<0?-1:1
s=Math.abs(a)
r=A.eL(s)
q=A.eL(e)
p=u.t
o=A.c([],p)
n=A.c([],p)
for(m=b.length,l=q.c===0,k=q.a,j=0;j<b.length;b.length===m||(0,A.G)(b),++j){i=r.ab(0,A.eL(b[j]))
if(l)A.a8(B.t)
B.a.n(o,i.aS(q).au(0))
h=i.bu(q)
if(h.a)h=k?h.a7(0,q):h.aa(0,q)
B.a.n(n,h.au(0))}m=A.c([],p)
for(g=0;g<b.length;++g)m.push(g)
B.a.K(m,new A.fr(n))
f=s-A.aR(o)
for(g=0;g<f;++g){if(!(g<m.length))return A.i(m,g)
s=m[g]
if(!(s<o.length))return A.i(o,s)
B.a.l(o,s,o[s]+1)}s=A.c([],p)
for(p=o.length,j=0;j<o.length;o.length===p||(0,A.G)(o),++j)s.push(o[j]*t)
return s},
rf(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.t,d=A.c([],e)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.G)(a),++s){r=a[s].b
if(r<0)d.push(r)}q=-A.aR(d)
p=A.c([0,0,0,0],e)
d=A.c([],u.e)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.G)(a),++s){o=a[s]
if(o.b>0)d.push(o)}B.a.K(d,new A.fl())
for(t=d.length,r=b+"T00:00:00Z",n=null,s=0;s<d.length;d.length===t||(0,A.G)(d),++s){m=d[s]
l=m.b
k=q<l?q:l
j=l-k
q-=k
if(j===0)continue
i=m.a
h=A.B(r)
g=A.B(i+"T00:00:00Z")
f=B.c.q(h.b-g.b+1000*(h.a-g.a),864e8)
if(f<=30)h=0
else if(f<=60)h=1
else h=f<=90?2:3
B.a.l(p,h,p[h]+j)
if(n==null)n=i}e=A.c([],e)
for(d=a.length,s=0;s<a.length;a.length===d||(0,A.G)(a),++s)e.push(a[s].b)
e=A.aR(e)
d=p[0]
t=p[1]
r=p[2]
return new A.dO([e,n,p[3],d,t,r])},
oL(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.c([],u.p),c=u.t,b=A.c([],c),a=A.c([],c)
for(t=0;t<a1.length;++t)a.push(t)
for(s=A.ef(a0,0,u.x),r=J.a5(s.a),q=s.b,s=new A.aB(r,q,A.E(s).i("aB<1>")),p=a2+1;s.j();){o=s.c
o=o>=0?new A.v(q+o,r.gm()):A.a8(A.ah())
n=o.a
m=o.b
for(o=a.length,l=m.b,k=m.a+"T00:00:00Z",j=p,i=null,h=0;h<a.length;a.length===o||(0,A.G)(a),++h){t=a[h]
if(!(t>=0&&t<a1.length))return A.i(a1,t)
g=A.B(a1[t].a+"T00:00:00Z")
f=A.B(k)
e=Math.abs(B.c.q(g.b-f.b+1000*(g.a-f.a),864e8))
if(!(t<a1.length))return A.i(a1,t)
if(a1[t].b===l&&e<j){j=e
i=t}}if(i==null)B.a.n(b,n)
else{B.a.n(d,A.c([n,i],c))
B.a.Z(a,i)}}s=A.c([],c)
for(r=a1.length,h=0;h<a1.length;a1.length===r||(0,A.G)(a1),++h)s.push(a1[h].b)
s=A.aR(s)
c=A.c([],c)
for(r=a0.length,h=0;h<a0.length;a0.length===r||(0,A.G)(a0),++h)c.push(a0[h].b)
return new A.dG([s-A.aR(c),b,a,d])},
oN(a,b,c,d){var t=d*a,s=t-(b>0?b:0),r=s>0?s:0
return new A.dA(r,c==null?null:B.c.W(r+c-1,c),t)},
oD(a,b){var t,s,r,q,p,o,n,m,l,k,j=A.M(u.N,u.S)
for(t=b.length,s=0;s<b.length;b.length===t||(0,A.G)(b),++s){r=b[s]
q=r.a
p=j.h(0,q)
if(p==null)p=0
j.l(0,q,p+r.b)}t=j.$ti.i("ab<1>")
t=A.X(new A.ab(j,t),t.i("q.E"))
B.a.an(t)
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
o=n}if(n<0)l=l==null?k:l}return new A.dJ([n,m,o,l])},
oP(a,b,c,d,e,f,g){var t,s
A.o(g)
A.e(b)
A.eT(e)
A.e(c)
A.e(d)
A.e(a)
A.e(f)
if(c>0&&g==null)t=null
else{t=g==null?0:g
s=u.t
t=A.c([c*t+d*b*100],s)
s=A.c([1e5],s)
s=A.C(A.m(t),A.m(s))
t=e?f:0
t=s+a+t}return t},
oE(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=u.N,k=u.S,j=A.r(["under",A.M(l,k),"over",A.M(l,k)],l,u.g6)
for(l=d.length,t=0;t<d.length;d.length===l||(0,A.G)(d),++t){k=d[t].a
s=k[3]==="fcr"?b:a
r=j.h(0,k[2])
r.toString
q=!1
if(s!=null)if(k[2]==="under"?s<k[0]:s>k[0]){q=k[1]
p=r.h(0,k[3])
q=q>(p==null?0:p)}if(q)r.l(0,k[3],k[1])}l=new A.fp(e,j)
k=u.t
r=A.c([e,c],k)
k=A.c([1000],k)
o=A.C(A.m(r),A.m(k))
n=l.$1("under")
m=l.$1("over")
return new A.dE([n,m,o,o+n-m])},
oR(a,b,c,d,e){var t,s=u.t,r=A.c([a,b],s),q=A.c([1000],s),p=A.C(A.m(r),A.m(q))
q=A.c([e,c],s)
s=A.c([1000],s)
t=A.C(A.m(q),A.m(s))
return new A.dD(p,d-p+t,t)},
e5(a,b){var t
A.f(b)
A.o(a)
if(a==null)t=new A.cs(null,null,!1)
else{t=A.U(b,a)
t=new A.cs(A.U(b,a+1),t,!0)}return t},
rt(a,b,c){A.f(c)
A.f(b)
A.o(a)
return a==null||B.f.u(c,A.U(b,a))<=0},
fs(a,b,c){var t,s,r,q=u.gU,p=A.X(new A.b1(a,q),q.i("q.E")),o=p.length<7,n=A.aR(p)
q=p.length
if(q<3||n<=0)return new A.cu([null,null,o,"none"])
t=c*q-n
q=u.t
s=A.c([n],q)
r=A.c([p.length],q)
r=A.C(A.m(s),A.m(r))
s=A.c([t,1000],q)
q=A.c([n],q)
q=A.C(A.m(s),A.m(q))
if(Math.abs(t)*100>=n*b)s=t<0?"low":"high"
else s="none"
return new A.cu([r,q,o,s])},
rl(a,b,c,d,e){var t
A.e(a)
A.o(b)
A.o(c)
A.o(e)
A.o(d)
if(!(b!=null&&a>b))t=c!=null&&e!=null&&d!=null&&c*e*1e6<a*d*9290304
else t=!0
return t},
rz(a,b,c,d){var t
A.e(c)
A.o(d)
A.e(b)
A.e(a)
t=!1
if(d!=null)if(c>=a)t=c>=(d<1?1:d)*b
return t},
U(a,b){return B.f.B(A.B(a+"T00:00:00Z").H(A.oY(b,0,0).a).G(),0,10)},
re(a,b){A.f(b)
return B.c.q(A.B(A.f(a)+"T00:00:00Z").N(A.B(b+"T00:00:00Z")).a,864e8)},
oI(a){var t=(A.e(a)+21600)*1000
if(t<-864e13||t>864e13)A.a8(A.ag(t,-864e13,864e13,"millisecondsSinceEpoch",null))
return B.f.B(new A.bd(t,0,!0).G(),0,10)},
ry(a,b){A.e(b)
A.e(a)
return b>a?b:a},
fj:function fj(){},
fk:function fk(){},
fm:function fm(){},
fn:function fn(){},
fo:function fo(){},
fq:function fq(){},
fr:function fr(a){this.a=a},
fl:function fl(){},
fp:function fp(a,b){this.a=a
this.b=b},
fK(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
rN(a,b){var t,s=u.P,r=A.X(A.fK(a.h(0,"batches")),s)
B.a.v(r,A.fK(a.h(0,"past")))
t=A.Y(r)
return A.aA(new A.D(r,t.i("z(1)").a(new A.fJ(b)),t.i("D<1>")),s)},
fN(a){var t,s,r,q=A.c([],u.t)
for(t=A.fK(a.h(0,"gave")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.n(r.h(0,"kind"),"feed"))q.push(J.n(r.h(0,"way"),"in")?A.e(r.h(0,"qty")):-A.e(r.h(0,"qty")))}return B.a.D(q,0,new A.fO(),u.S)},
fP(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=b.h(0,"ours")
if(u.P.b(h))return h
t=A.rN(a,b)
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
o=A.c([],u.dT)
for(n=A.fK(b.h(0,"steps")),m=n.$ti,n=new A.l(n,n.gk(0),m.i("l<h.E>")),m=m.i("h.E");n.j();){l=n.d
if(l==null)l=m.a(l)
k=A.f(l.h(0,"what"))
j=A.f(l.h(0,"way"))
o.push(new A.ct([A.e(l.h(0,"at")),A.e(l.h(0,"p")),j,k]))}i=A.oE(q,s,r,o,p)
s=A.o(t.h(0,"sold"))
if(s==null)s=0
r=i.a
return A.r(["birds",s+A.e(t.h(0,"left")),"weight_g",p,"feed_g",A.fN(b),"fee_p",r[2],"bonus_p",r[0],"cut_p",r[1],"amount_p",r[3]],u.N,u.z)},
rO(a,b){var t,s,r,q,p,o,n,m,l,k=A.fP(a,b),j=u.c9.a(b.h(0,"settled"))
if(k==null)return B.dX
t=A.c([],u.fH)
s=$.a
r=s?"\u09ae\u09c1\u09b0\u0997\u09bf":"Birds"
q=s?"\u09ae\u09cb\u099f \u0993\u099c\u09a8":"Weight"
p=s?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af":"Feed of the company"
o=s?"\u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Fee"
n=s?"\u09ac\u09cb\u09a8\u09be\u09b8":"Bonus"
m=s?"\u0995\u09be\u099f\u09be":"Cut"
s=s?"\u09aa\u09be\u0993\u09a8\u09be":"To be paid"
s=[new A.ap("birds",r,new A.fL()),new A.ap("weight_g",q,A.qB()),new A.ap("feed_g",p,A.qB()),new A.ap("fee_p",o,A.nh()),new A.ap("bonus_p",n,A.nh()),new A.ap("cut_p",m,A.nh()),new A.ap("amount_p",s,A.nh())]
m=s.length
l=0
for(;l<m;++l){r={}
q=s[l]
r.a=r.b=r.c=null
r.c=q.a
r.b=q.b
r.a=q.c
t.push(new A.fM(r,k,j).$0())}return t},
oT(a){var t,s
switch(a){case"flocks":t=$.a
s=t?"\u09ac\u09cd\u09af\u09be\u099a \u0993 \u09ae\u09c3\u09a4\u09cd\u09af\u09c1":"Batches and deaths"
s=new A.bo(t?"\u09ac\u09af\u09bc\u09b8, \u0995\u09a4\u099f\u09bf \u0986\u099b\u09c7, \u0995\u09a4 \u09ae\u09b0\u09c7\u099b\u09c7":"Age, how many there are, how many died",s)
t=s
break
case"growth":t=$.a
s=t?"\u0993\u099c\u09a8 \u0993 FCR":"Weight and FCR"
s=new A.bo(t?"\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u0993 \u0996\u09be\u09a6\u09cd\u09af\u09c7 \u09ae\u09be\u0982\u09b8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"The last weight, and feed for meat",s)
t=s
break
case"feed":t=$.a
s=t?"\u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09ae\u099c\u09c1\u09a6":"Feed in store"
s=new A.bo(t?"\u0995\u09a4 \u0986\u099b\u09c7, \u0995\u09a4 \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7":"How much there is and for how many days",s)
t=s
break
case"sale":t=$.a
s=t?"\u0995\u09ac\u09c7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Day of sale"
s=new A.bo(t?"\u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8, \u09af\u09be \u0986\u09aa\u09a8\u09bf \u09a0\u09bf\u0995 \u0995\u09b0\u09c7\u099b\u09c7\u09a8":"The day on which you want to sell",s)
t=s
break
default:t=$.a
s=t?"\u09a4\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7 \u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be":"Debts with them"
s=new A.bo(t?"\u09b6\u09c1\u09a7\u09c1 \u09a4\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7 \u0986\u09aa\u09a8\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"Only the account between the two of you",s)
t=s
break}return t},
oS(a){var t=u.g.a(a.h(0,"clients"))
if(t==null)t=B.h
return J.J(t,u.P)},
rC(a,b){var t=A.oS(a),s=t.$ti
return A.aA(new A.D(t,s.i("z(h.E)").a(new A.ft(b)),s.i("D<h.E>")),u.P)},
rA(a){var t=u.g.a(a.h(0,"batches"))
if(t==null)t=B.h
return J.J(t,u.P)},
rB(a){var t,s,r,q="days",p=a.h(0,"feed")
A:{t=u.f.b(p)
if(t){s=A.a0(p.h(0,q))
r=p}else{r=null
s=!1}if(s){t="\u0996\u09be\u09a6\u09cd\u09af "+A.a7(A.e(r.h(0,q)))+" \u099a\u09b2\u09ac\u09c7"
s="feed for "+A.a7(A.e(r.h(0,q)))
t=$.a?t:s
break A}if(t){t="\u0996\u09be\u09a6\u09cd\u09af "+A.a2(A.e(p.h(0,"g")))
s="feed "+A.a2(A.e(p.h(0,"g")))
t=$.a?t:s
break A}t=null
break A}return t},
nq(a){var t=A.X(A.oS(a),u.P)
B.a.K(t,new A.fv(a))
return t},
rE(a){var t,s,r,q,p=A.c([],u.X)
for(t=A.nq(a),s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r){q=t[r]
if(A.np(a,q)<=13)p.push(q)}return p},
np(a,b){var t,s,r,q,p=u.Y.a(b.h(0,"feed")),o=A.o(p==null?null:p.h(0,"days"))
if(o!=null&&o<=3)return o
p=A.c([],u.t)
for(t=A.rA(b),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(typeof r.h(0,"sell_on")=="string"){q=A.f(a.h(0,"today"))
r=A.B(A.f(r.h(0,"sell_on"))+"T00:00:00Z")
q=A.B(q+"T00:00:00Z")
p.push(B.c.q(r.b-q.b+1000*(r.a-q.a),864e8))}}B.a.an(p)
if(p.length===0)p=1e5
else p=10+(B.a.gF(p)<0?0:B.a.gF(p))
return p},
rD(a,b){var t,s,r,q="avg_g",p=null,o="dead",n=J.n(a.h(0,"kind"),"visit"),m=A.c([A.A(a.h(0,"flock"))],u.m)
if(n)m.push(A.A(a.h(0,"who")))
if(A.a0(a.h(0,q))){t="\u0993\u099c\u09a8 "+A.a2(A.e(a.h(0,q)))
s="weight "+A.a2(A.e(a.h(0,q)))
m.push($.a?t:s)}if(A.a0(a.h(0,o))){t="\u09ae\u09c3\u09a4 "+A.w(A.y(A.e(a.h(0,o))),p)
s=A.j(a.h(0,o))+" dead"
m.push($.a?t:s)}if(A.a0(a.h(0,"g")))m.push(A.a2(A.e(a.h(0,"g"))))
m.push(A.A(a.h(0,"vehicle")))
t=u.B
r=new A.D(new A.b1(m,t),t.i("z(q.E)").a(new A.fu()),t.i("D<q.E>")).J(0,", ")
m=n?"ui/note-pencil":"ui/truck"
if(n){t=A.A(a.h(0,"advice"))
if(t==null)t=$.a?"\u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8":"A visit"}else{t=A.w(A.y(A.e(a.h(0,"birds"))),p)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be \u09b9\u09ac\u09c7"
s=A.w(A.y(A.e(a.h(0,"birds"))),p)+" birds are to be lifted"
t=$.a?t:s}s=r.length===0?p:r
return new A.bq([m,t,s,A.am(A.f(n?a.h(0,"on"):a.h(0,"until")),b)])},
fJ:function fJ(a){this.a=a},
fO:function fO(){},
fL:function fL(){},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
ft:function ft(a){this.a=a},
fv:function fv(a){this.a=a},
fu:function fu(){},
oZ(a){var t
switch(a){case"cracked":t=$.a?"\u09ab\u09be\u099f\u09be":"Cracked"
break
case"small":t=$.a?"\u099b\u09cb\u099f":"Small"
break
case"dirty":t=$.a?"\u09a8\u09cb\u0982\u09b0\u09be":"Dirty"
break
default:t=$.a?"\u09ad\u09be\u09b2\u09cb":"Good"
break}return t},
nr(a){return J.J(u.j.a(a.h(0,"days")),u.P)},
ns(a,b){var t=A.o(a.h(0,b))
return t==null?0:t},
rX(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="eggs",g=A.ox(a,b),f=A.o(u.P.a(a.h(0,"figures")).h(0,"lay_hens"))
if(f==null)f=0
t=A.c([],u.X)
for(s=A.nr(a),r=s.$ti,s=new A.l(s,s.gk(0),r.i("l<h.E>")),r=r.i("h.E"),q=u.N,p=u.z,o=f>0,n=u.t;s.j();){m=s.d
if(m==null)m=r.a(m)
l=A.o(m.h(0,h))
if((l==null?0:l)>0){l=m.h(0,"on")
k=m.h(0,h)
j=A.o(m.h(0,h))
if(j==null)j=0
i=g.h(0,m.h(0,"on"))
if(i==null)i=0
if(i>0){j=A.c([j,1000],n)
i=A.c([i],n)
i=A.C(A.m(j),A.m(i))
j=i}else j=null
m=A.o(m.h(0,h))
if(m==null)m=0
if(o){m=A.c([m,1000],n)
i=A.c([f],n)
i=A.C(A.m(m),A.m(i))
m=i}else m=null
t.push(A.r(["on",l,"eggs",k,"alive_x10",j,"start_x10",m],q,p))}}return t},
rY(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.S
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
if(q.h(0,"lay_x10")!=null)j.l(0,B.c.q(A.e(q.h(0,"day")),7),A.e(q.h(0,"lay_x10")))}t=A.c([],u.X)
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
if(k>0){l=A.c([l,1000],o)
k=A.c([k],o)
k=A.C(A.m(l),A.m(k))
l=k}else l=null
t.push(A.r(["week",m,"x10",l,"standard_x10",j.h(0,n.h(0,"week"))],q,p))}return t},
rS(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="feed_p",g=u.P.a(a.h(0,"figures")),f=u.f,e=f.b(a.h(0,"plan"))?f.a(a.h(0,"plan")):B.i,d=A.A(g.h(0,"lay_from"))
if(d==null||g.h(0,"cost_p")==null)return null
t=A.U(b,-29)
s=B.f.u(d,t)>0?d:t
f=A.nr(a)
r=f.$ti
q=r.i("D<h.E>")
p=A.X(new A.D(f,r.i("z(h.E)").a(new A.fU(s)),q),q.i("q.E"))
f=new A.fV(p)
o=f.$1("eggs")
n=B.c.q(A.B(b+"T00:00:00Z").N(A.B(s+"T00:00:00Z")).a,864e8)+1
m=A.o(e.h(0,"lay_months"))
l=A.o(g.h(0,"rear_p"))
if(l==null)l=0
if(m==null)k=null
else{r=A.o(e.h(0,"end_p"))
k=A.oQ(l,n,r==null?0:r,m)}r=f.$1(h)
q=f.$1("other_p")
j=f.$1(h)
i=f.$1("other_p")
return A.r(["days",n,"eggs",o,"feed_p",r,"other_p",q,"rear_p",k,"rear_all_p",l,"each_p",A.nm(o,j,i,k==null?0:k),"feed_each_p",A.nm(o,f.$1(h),0,0)],u.N,u.z)},
rW(a){var t,s,r,q,p,o,n,m,l,k,j=u.P,i=j.a(a.h(0,"figures")).h(0,"egg_store"),h=A.c([],u.X),g=u.f
if(!g.b(i))return h
for(t=u.j,s=u.N,r=u.z,q=0;q<4;++q){p=B.F[q]
o=A.o(i.h(0,p))
if(o==null)o=0
for(n=J.J(t.a(a.h(0,"days")),j),m=n.$ti.i("bj<h.E>"),n=new A.bj(n,m),n=new A.l(n,n.gk(0),m.i("l<ae.E>")),m=m.i("ae.E");n.j();){l=n.d
if(l==null)l=m.a(l)
if(o<=0)break
k=A.o((g.b(l.h(0,"grades"))?g.a(l.h(0,"grades")):B.i).h(0,p))
if(k==null)k=0
if(k<=0)continue
l=l.h(0,"on")
B.a.n(h,A.r(["grade",p,"on",l,"n",k<o?k:o],s,r))
o-=k}if(o>0)B.a.n(h,A.r(["grade",p,"on",null,"n",o],s,r))}B.a.K(h,new A.h2())
return h},
rT(a,b,c){var t,s,r,q,p,o,n
if(c==null||c<1)return null
t=new A.fX(b,a)
s=t.$3$times(0,"eggs",100)
r=t.$3$times(28,"eggs",100)
q=t.$2(0,"feed_p")
if(s==null||q==null)return null
t=u.t
p=A.c([q,100],t)
o=A.c([c],t)
n=A.C(A.m(p),A.m(o))
o=A.c([s,c],t)
t=A.c([100],t)
t=A.C(A.m(o),A.m(t))
o=r==null
if(o&&s>n)p=null
else p=A.oH(28,o?s:r,n,s)
return A.r(["eggs_x100",s,"need_x100",n,"feed_p",q,"income_p",t,"known",!o,"days",p],u.N,u.z)},
rU(a,b){var t,s,r=A.o(a.h(0,"days"))
if(r===0)return $.a?"\u098f\u0996\u09a8\u0987 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09b8\u09ae\u09be\u09a8 \u09ac\u09be \u09a8\u09bf\u099a\u09c7\u0964 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09a5\u09be \u09ad\u09be\u09ac\u09be\u09b0 \u09b8\u09ae\u09af\u09bc\u0964":"The eggs already bring no more than the feed costs. Time to think of selling the hens."
if(r==null){if(a.h(0,"known")===!0)t=$.a?"\u09a1\u09bf\u09ae \u0995\u09ae\u099b\u09c7 \u09a8\u09be, \u0986\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u098f\u0996\u09a8 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09be\u09b0\u09a3 \u09a8\u09c7\u0987\u0964":"The laying is not falling and pays the feed. No reason to sell the hens now."
else t=$.a?"\u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09a5\u09be\u0995\u09ac\u09c7 \u09a4\u09be \u09ac\u09b2\u09a4\u09c7 \u0986\u09b0\u0993 \u099a\u09be\u09b0 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09be\u0997\u09ac\u09c7\u0964":"The eggs pay the feed. For how long can be said after four more weeks."
return t}if(r>365)t=$.a?"\u098f\u0995 \u09ac\u099b\u09b0\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7 \u09a8\u09be\u0964":"It stays above the cost of feed for more than a year."
else{t="\u098f\u09ad\u09be\u09ac\u09c7 \u0995\u09ae\u09b2\u09c7 "+A.N(A.U(b,r))+"-\u098f\u09b0 \u09a6\u09bf\u0995\u09c7 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7\u0964"
s="Falling like this, the eggs stop paying the feed around "+A.N(A.U(b,r))+"."
t=$.a?t:s}return t},
rV(a,b){var t,s,r,q,p,o="placed_on",n=null,m=a.h(0,"plan"),l=A.f(a.h(0,o)),k=B.c.q(A.B(b+"T00:00:00Z").N(A.B(l+"T00:00:00Z")).a,864e8)
l=u.f
if(l.b(m)){t=u.g.a(m.h(0,"light"))
if(t==null)t=B.h}else t=B.h
t=A.X(J.J(t,l),l)
B.a.K(t,new A.h_())
if(t.length===0)return n
s=A.Y(t)
r=s.i("z(1)")
s=s.i("D<1>")
q=A.cO(new A.D(t,r.a(new A.h0(k)),s),l)
p=A.aA(new A.D(t,r.a(new A.h1(k)),s),l)
l=q==null?n:q.h(0,"min")
t=p==null
s=t?n:p.h(0,"min")
return A.r(["now_min",l,"next_min",s,"next_on",t?n:A.U(A.f(a.h(0,o)),A.e(p.h(0,"day")))],u.N,u.z)},
nt(a){var t,s,r=B.c.C(a,60)
if(r===0){r=B.c.q(a,60)
t=A.w(A.y(r),null)+" \u0998\u09a3\u09cd\u099f\u09be"
r=""+r+" hours"
if($.a)r=t}else{t=B.c.q(a,60)
s=A.w(A.y(t),null)+" \u0998\u09a3\u09cd\u099f\u09be "+A.w(A.y(r),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
r=""+t+" h "+r+" min"
if($.a)r=s}return r},
p7(a){var t
switch(a){case"hen":t=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf":"Hen"
break
case"duck":t=$.a?"\u09b9\u09be\u0981\u09b8":"Duck"
break
case"quail":t=$.a?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break
default:t=$.a?"\u0985\u09a8\u09cd\u09af \u09aa\u09be\u0996\u09bf":"Other birds"
break}return t},
fU:function fU(a){this.a=a},
fV:function fV(a){this.a=a},
fW:function fW(a){this.a=a},
h2:function h2(){},
fX:function fX(a,b){this.a=a
this.b=b},
fY:function fY(a,b,c){this.a=a
this.b=b
this.c=c},
fZ:function fZ(a){this.a=a},
h_:function h_(){},
h0:function h0(a){this.a=a},
h1:function h1(a){this.a=a},
ws(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="weight_g",f=A.f(a.h(0,"placed_on")),e=u.P,d=J.J(u.j.a(a.h(0,"days")),e),c=A.c([],u.dA)
for(t=d.$ti,s=new A.l(d,d.gk(0),t.i("l<h.E>")),t=t.i("h.E"),r=f+"T00:00:00Z";s.j();){q=s.d
if(q==null)q=t.a(q)
if(q.h(0,g)!=null){p=A.B(A.f(q.h(0,"on"))+"T00:00:00Z")
o=A.B(r)
c.push(new A.dv(B.c.q(p.b-o.b+1000*(p.a-o.a),864e8),A.e(q.h(0,g))))}}if(c.length===0)return B.dZ
n=e.a(a.h(0,"figures"))
m=A.e(n.h(0,"placed"))
l=!1
if(J.n(a.h(0,"counted_from"),f)){e=A.o(n.h(0,"sold"))
if((e==null?0:e)===0){e=A.o(n.h(0,"moved"))
e=(e==null?0:e)===0&&A.e(n.h(0,"age_days"))<=60
l=e}}k=new A.n5(d,f)
e=A.c([],u.f3)
for(j=0;j<c.length;j=h){i=c[j].a
h=j+1
for(;;){t=c.length
if(j===t-1){if(!(j<t))return A.i(c,j)
t=c[j].a+1}else{if(!(h<t))return A.i(c,h)
t=c[h].a}if(!(i<t))break
e.push(new A.n4(c,j,i,l,k,m).$0());++i}}return e},
n5:function n5(a,b){this.a=a
this.b=b},
n6:function n6(a,b){this.a=a
this.b=b},
n7:function n7(a){this.a=a},
n4:function n4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aZ(a,b,c){return new A.aU(c,a,b)},
aH(a){var t=$.a,s=t?"\u09ae\u09a8\u09c7 \u09b0\u09be\u0996\u09be\u09b0 \u0995\u09a5\u09be":"Note",r=a>1?"long":"text"
return new A.k("note",s,r,!1,"",0,0,null,t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional",B.d,null,B.b,null)},
aa(a,b,c,d){var t=$.a?"\u099f\u09be\u0995\u09be":"taka"
return new A.k(a,b,"number",d,t,2,d?1:0,"ui/coins",c,B.d,null,B.b,null)},
p2(a,b,c){var t="known",s=A.c([],u.M),r=u.Y.a(a.h(0,t))
r=r==null?null:r.h(0,b)
u.g.a(r)
if(J.nl(r==null?B.h:r))s.push(new A.k(t,c,t,!1,"",0,0,null,$.a?"\u09ac\u09c7\u099b\u09c7 \u09a8\u09bf\u09b2\u09c7 \u09a8\u09bf\u099a\u09c7\u09b0 \u0998\u09b0\u0997\u09c1\u09b2\u09cb \u09b8\u09c2\u09a4\u09cd\u09b0\u09b8\u09b9 \u09ad\u09b0\u09c7 \u09af\u09be\u09ac\u09c7":"Choose one and the fields below fill in, with their source",B.d,b,B.b,null))
return s},
t2(a,b,c){var t,s,r,q,p,o,n="medicine",m="source",l="most_x10",k=b==="treatment.save",j=k?n:"nutrient",i=u.Y.a(a.h(0,"known"))
j=i==null?null:i.h(0,j)
u.g.a(j)
if(j==null)j=B.h
i=u.P
j=J.J(j,i)
t=j.$ti
s=A.aA(new A.D(j,t.i("z(h.E)").a(new A.hZ(c)),t.i("D<h.E>")),i)
if(s==null)return A.r(["known",null],u.N,u.z)
r=u.f.a(s.h(0,"values"))
j=u.N
i=u.z
t=A.M(j,i)
t.l(0,"known",c)
if(k){j=A.M(j,i)
j.l(0,n,new A.b1([s.h(0,"name"),s.h(0,"maker")],u.c0).J(0,", "))
for(q=0;q<4;++q){p=B.e5[q]
j.l(0,p,r.h(0,p))}j.l(0,"period_source",B.a.X(A.c(["meat_days","milk_days","egg_days"],u.s),new A.i_(r))?s.h(0,m):null)
t.v(0,j)}else{j=A.M(j,i)
for(q=0;q<8;++q){o=B.n[q]
j.l(0,"values."+o,r.h(0,o))}j.l(0,l,r.h(0,l))
j.l(0,m,s.h(0,m))
t.v(0,j)}return t},
bw(){var t,s,r=null,q=$.a?"\u0995\u09cb\u09a8 \u09b9\u09be\u09a4\u09c7":"Which purse",p=A.c([],u.h)
for(t=0;t<4;++t){s=B.dM[t]
p.push(new A.aU(r,s,A.eo(s)))}return new A.k("account",q,"pick",!1,"",0,0,r,r,p,r,B.b,r)},
nw(a){var t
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
i8(a){var t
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
default:t=A.e4(a)
break}return t},
t5(a){var t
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
break A}t=A.oy(a)
break A}return t},
i7(a){var t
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
bx(a,b){var t,s=a+":"+b
A:{if("visitor:person"===s){t=$.a?"\u09ae\u09be\u09a8\u09c1\u09b7":"A person"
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
aS(a,b){var t,s,r,q=A.c([],u.h)
for(t=b.length,s=0;s<b.length;b.length===t||(0,A.G)(b),++s){r=b[s]
q.push(new A.aU(null,r,A.bx(a,r)))}return q},
p5(a){var t
switch(a==null?null:a.h(0,"kind")){case"feed":t=new A.bp(3,$.a?"\u0995\u09c7\u099c\u09bf":"kg")
break
case"vaccine":t=new A.bp(0,$.a?"\u09a1\u09cb\u099c":"doses")
break
case"semen":t=new A.bp(0,$.a?"\u09b8\u09cd\u099f\u09cd\u09b0":"straws")
break
case"medicine":t=new A.bp(0,$.a?"\u09ae\u09bf\u09b2\u09bf, \u0997\u09cd\u09b0\u09be\u09ae \u09ac\u09be \u09aa\u09bf\u09b8":"ml, g or pieces")
break
default:t=new A.bp(0,$.a?"\u09aa\u09bf\u09b8":"pieces")
break}return t},
nv(a,b){if(J.n(a==null?null:a.h(0,"kind"),"feed"))return A.a2(b)
return A.w(A.y(b),null)+" "+A.p5(a).b},
p_(a){var t,s,r,q,p,o,n,m,l,k=null,j="name",i=$.a?"\u0995\u09cb\u09a8 \u0996\u09be\u09ae\u09be\u09b0":"Which farm",h=A.c([],u.h)
for(t=A.nq(a),s=t.length,r=u.P,q=u.g,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
n=q.a(o.h(0,"batches"))
n=J.J(n==null?B.h:n,r)
m=n.gE(n)
if(!m)for(m=n.$ti,n=new A.l(n,n.gk(0),m.i("l<h.E>")),m=m.i("h.E");n.j();){l=n.d
if(l==null)l=m.a(l)
h.push(new A.aU(k,A.j(o.h(0,"id"))+"#"+A.j(l.h(0,j)),A.j(o.h(0,j))+", "+A.j(l.h(0,j))))}else h.push(new A.aU(k,A.j(o.h(0,"id"))+"#",A.j(o.h(0,j))))}return new A.k("client",i,"choose",!0,"",0,0,"farm/shed",k,h,k,B.b,k)},
p4(){var t=null,s=$.a,r=s?"\u0989\u09aa\u0995\u09b0\u09a3":"Ingredient",q=s?"\u0995\u09a4 \u0995\u09c7\u099c\u09bf":"How much"
s=s?"\u0995\u09c7\u099c\u09bf":"kg"
return A.c([new A.k("item_id",r,"item",!0,"",0,0,t,t,B.d,"feed",B.b,t),new A.k("g",q,"number",!0,s,3,1,"farm/weigh",t,B.d,t,B.b,t)],u.M)},
p1(a,b){var t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(t==null)t=B.h
return J.ni(t,B.a.gao(b))},
ec(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=u.g.a(u.P.a(a0.h(0,"farm")).h(0,"kinds"))
if(a==null)a=B.h
t=J.J(a,u.N)
a=B.a.gao(B.u)
s=t.X(t,a)
r=t.gk(0)===0||!t.af(t,a)
if(s&&r)return a1
q=s?B.hy:B.hA
p=new A.hc(s)
a=p.$1(a1.d)
o=A.c([],u.M)
for(n=a1.f,m=n.length,l=u.h,k=0;k<n.length;n.length===m||(0,A.G)(n),++k){j=n[k]
i=j.a
if(!q.A(0,i)){h=p.$1(j.b)
g=A.c([],l)
for(f=j.y,e=f.length,d=0;d<f.length;f.length===e||(0,A.G)(f),++d){c=f[d]
b=c.b
if(!q.A(0,b))g.push(new A.aU(c.a,b,p.$1(c.c)))}o.push(new A.k(i,h,j.c,j.d,j.e,j.f,j.r,j.w,j.x,g,j.z,j.Q,j.as))}}return new A.L(a1.a,a1.b,a1.c,a,a1.e,o,a1.r,a1.w)},
nx(a,b){return J.bM(u.j.a(u.P.a(a.h(0,"me")).h(0,"can")),$.bL().h(0,b).$1(a).b)},
t6(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h="grant_id",g=A.f(a.h(0,"today"))
A:{if("treatment.save"===b){t=u.N
t=A.r(["starts_on",g,"last_dose_on",g],t,t)
break A}if("loan.save"===b||"loan.pay"===b||"partner.move"===b||"debt.pay"===b||"feed.mix"===b||"purse.count"===b||"contract.settle"===b){t=u.N
t=A.r(["account","cash"],t,t)
break A}if("contract.give"===b){t=u.N
t=A.r(["way","in","kind","feed"],t,t)
break A}t=A.M(u.N,u.z)
break A}s=u.N
r=u.z
t=A.bA(t,s,r)
t.v(0,c)
q=t.Z(0,"values")
if(u.f.b(q))for(p=q.gP(),p=p.gp(p);p.j();){o=p.gm()
n=o.a
m=o.b
t.l(0,"values."+A.j(n),m)}if(b==="contract.save"){p=A.c([],u.X)
o=u.g.a(t.h(0,"steps"))
if(o==null)o=B.h
o=J.J(o,u.P)
l=o.$ti
o=new A.l(o,o.gk(0),l.i("l<h.E>"))
l=l.i("h.E")
while(o.j()){k=o.d
if(k==null)k=l.a(k)
j=A.aJ(s,r)
j.v(0,k)
i=A.j(k.h(0,"what"))
k=k.h(0,"at")
if(k!=null)j.l(0,"at_"+i,k)
j.Z(0,"at")
p.push(j)}t.l(0,"steps",p)}if(t.h(0,h)!=null){p=A.j(t.Z(0,h))
o=t.Z(0,"flock")
t.l(0,"client",p+"#"+A.j(o==null?"":o))}if(b==="statement.save"){p=A.c([],u.X)
o=u.g.a(t.h(0,"lines"))
if(o==null)o=B.h
o=J.J(o,u.P)
l=o.$ti
o=new A.l(o,o.gk(0),l.i("l<h.E>"))
l=l.i("h.E")
while(o.j()){k=o.d
if(k==null)k=l.a(k)
if(!(k.h(0,"side")!=null)){j=A.aJ(s,r)
j.v(0,k)
j.l(0,"side",A.e(k.h(0,"p"))<0?"paid":"took")
j.l(0,"p",Math.abs(A.e(k.h(0,"p"))))
k=j}p.push(k)}t.l(0,"lines",p)}return t},
nu(a){var t=!0
if(a!=null)if(!(typeof a=="string"&&B.f.aI(a).length===0))if(!(u.j.b(a)&&J.f1(a)))t=u.f.b(a)&&a.gE(a)
return t},
t3(a,b,c){var t,s,r,q,p=A.ec(a,$.bL().h(0,b).$1(a)).f,o=A.p3(p,c)
if(typeof o=="string")return o
if(B.hC.A(0,b)){if(B.a.X(A.c(["meat_days","milk_days","egg_days"],u.s),new A.i0(c))&&A.nu(c.h(0,"period_source")))return B.a.b5(p,new A.i1()).b
if(b==="treatment.save"&&B.f.u(A.f(c.h(0,"last_dose_on")),A.f(c.h(0,"starts_on")))<0)return B.a.b5(p,new A.i2()).b}if(b==="air.save"&&B.a.af(A.c(["temp_c10","humid","ammonia_x10"],u.s),new A.i3(c))){if(1>=p.length)return A.i(p,1)
return p[1].b}if(b==="nutrient.save"&&B.a.af(B.n,new A.i4(c))){if(1>=p.length)return A.i(p,1)
return p[1].b}if(b==="vaccine.give"&&c.h(0,"item_id")!=null&&c.h(0,"count")==null&&c.h(0,"vials")==null)return B.a.gF(p).b
if(b==="feed.mix"){p=A.c([],u.t)
for(t=J.J(u.j.a(c.h(0,"lines")),u.P),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
p.push(A.e((r==null?s.a(r):r).h(0,"g")))}q=B.a.D(p,0,new A.i5(),u.S)
if(A.e(c.h(0,"made_g"))>q)return $.a?"\u0989\u09aa\u0995\u09b0\u09a3\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf \u09a4\u09c8\u09b0\u09bf \u09b9\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7 \u09a8\u09be":"No more can come out than went in"}return null},
t4(a,b){var t,s,r,q,p=A.c([],u.cr)
if(a==="treatment.save"){t=b.h(0,"medicine")
t=A.j(t==null?"":t)
s=b.h(0,"reason")
s=A.j(s==null?"":s)
r=$.qH()
if(r.b.test(t+" "+s))q=$.a?"\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1 \u09ac\u09be \u09b9\u09b0\u09ae\u09cb\u09a8 \u09a6\u09bf\u09af\u09bc\u09c7 \u0997\u09b0\u09c1 \u09ae\u09cb\u099f\u09be \u0995\u09b0\u09be \u09a8\u09bf\u09b7\u09bf\u09a6\u09cd\u09a7, \u09aa\u09b6\u09c1 \u0993 \u09ae\u09be\u09a8\u09c1\u09b7 \u09a6\u09c1\u09af\u09bc\u09c7\u09b0\u0987 \u0995\u09cd\u09b7\u09a4\u09bf \u09b9\u09af\u09bc\u0964 \u09b6\u09c1\u09a7\u09c1 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b0\u09cb\u0997\u09c7\u09b0 \u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be\u09af\u09bc \u09b2\u09bf\u0996\u09c7 \u09a6\u09bf\u09b2\u09c7 \u09a6\u09bf\u09a8\u0964":"Fattening with steroids or hormones is forbidden and harms animals and people. Give this only when a vet prescribed it for an illness."
else q=null
if(typeof q=="string")p.push(new A.c7(!0,q))}if(a==="stock.buy"&&A.a0(b.h(0,"cash_p"))&&A.a0(b.h(0,"cost_p")))p.push(new A.i6(b).$0())
return p},
p3(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
for(t=a.length,s=u.G,r=u.j,q=u.P,p=u.f,o=0;o<a.length;a.length===t||(0,A.G)(a),++o){n=a[o]
if(!n.b2(a0))continue
m=n.a
l=a0.h(0,m)
k=n.c
if(k==="pay"){j=A.o(a0.h(0,n.z))
if(j==null)j=0
i=p.b(l)?l:B.i
h=i.h(0,"way")
if(h==null)h="all"
m=J.b5(h)
if(!m.T(h,"all")&&i.h(0,"party")==null)return $.a?"\u0995\u09be\u09b0 \u0995\u09be\u099b\u09c7 \u09ac\u09be\u0995\u09bf":"Who the debt is with"
if(m.T(h,"part"))m=i.h(0,"paid")==null||A.e(i.h(0,"paid"))>j
else m=!1
if(m)return $.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09cb":"How much was paid"
continue}if(A.nu(l)){if(n.d)return n.b
continue}g=A.a0(l)
if(g&&l<n.r)return n.b
f=B.eU.h(0,m)
e=null
m=!1
if(s.b(f)){d=f.a
e=f.b
if(g)m=l<d||l>e}else d=null
if(m){t=new A.he(n)
s=n.b+": "
r=s+A.j(t.$1(d))+" \u09a5\u09c7\u0995\u09c7 "+A.j(t.$1(e))
t=s+A.j(t.$1(d))+" to "+A.j(t.$1(e))
return $.a?r:t}if(typeof l=="string"&&B.f.aI(l).length<n.r)return n.b
if(k==="lines")for(m=J.J(r.a(l),q),k=m.$ti,m=new A.l(m,m.gk(0),k.i("l<h.E>")),g=n.Q,k=k.i("h.E");m.j();){c=m.d
b=A.p3(g,c==null?k.a(c):c)
if(typeof b=="string")return n.b+": "+b}}return null},
t1(a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="lines",d="what",c="until",b=A.ec(a1,$.bL().h(0,a2).$1(a1)),a=A.p0(a1,b.f,a3),a0=a3.h(0,"id")
if(a0==null)a0=b.r?a4:f
if(a0!=null)a.l(0,"id",a0)
for(t=0;t<2;++t){s=B.eB[t]
if(a3.h(0,s)!=null)a.l(0,s,a3.h(0,s))}if(a2==="statement.save"){r=A.c([],u.X)
for(q=J.J(u.j.a(a.h(0,e)),u.P),p=q.$ti,q=new A.l(q,q.gk(0),p.i("l<h.E>")),o=u.N,n=u.z,p=p.i("h.E");q.j();){m=q.d
if(m==null)m=p.a(m)
l=A.M(o,n)
l.l(0,"on",m.h(0,"on"))
l.l(0,"p",J.n(m.h(0,"side"),"paid")?-A.e(m.h(0,"p")):m.h(0,"p"))
m=m.h(0,d)
if(m!=null)l.l(0,d,m)
r.push(l)}a.l(0,e,r)}if(a2==="contract.save"){r=A.c([],u.X)
q=u.g.a(a.h(0,"steps"))
if(q==null)q=B.h
q=J.J(q,u.P)
p=q.$ti
q=new A.l(q,q.gk(0),p.i("l<h.E>"))
o=u.N
n=u.z
p=p.i("h.E")
while(q.j()){m=q.d
if(m==null)m=p.a(m)
r.push(A.r(["what",m.h(0,d),"way",m.h(0,"way"),"at",m.h(0,"at_"+A.j(m.h(0,d))),"p",m.h(0,"p")],o,n))}a.l(0,"steps",r)}k=a.Z(0,"client")
if(typeof k=="string"){j=A.c(k.split("#"),u.s)
r=j.length>=1
if(r){i=j[0]
h=B.a.aN(j,1)}else{h=f
i=h}if(!r)throw A.x(A.eE("Pattern matching error"))
a.l(0,"grant_id",i)
g=(h&&B.a).J(h,"#")
r=g.length!==0
if(r)a.l(0,"flock",g)}if(a2==="order.save"){r=A.c([],u.X)
for(q=J.J(u.j.a(a.h(0,e)),u.P),p=q.$ti,q=new A.l(q,q.gk(0),p.i("l<h.E>")),o=u.N,n=u.z,p=p.i("h.E");q.j();){m=q.d
if(m==null)m=p.a(m)
l=A.aJ(o,n)
l.v(0,m)
m=A.t_(a1,m.h(0,"item_id"))
m=m==null?f:m.h(0,"name")
l.l(0,"name",m==null?"-":m)
r.push(l)}a.l(0,e,r)}if(a2==="feed.mix"||a2==="recipe.save")a.l(0,e,A.t0(J.J(u.j.a(a.h(0,e)),u.P)))
if(a2==="month.open"&&a3.h(0,c)!=null)a.l(0,c,a3.h(0,c))
return a},
t0(a){var t,s,r,q,p,o,n=u.N,m=A.M(n,u.S)
for(t=a.$ti,s=new A.l(a,a.gk(0),t.i("l<h.E>")),t=t.i("h.E");s.j();){r=s.d
if(r==null)r=t.a(r)
q=A.f(r.h(0,"item_id"))
p=m.h(0,r.h(0,"item_id"))
if(p==null)p=0
m.l(0,q,p+A.e(r.h(0,"g")))}t=A.c([],u.X)
for(s=new A.a4(m,m.$ti.i("a4<1,2>")).gp(0),r=u.z;s.j();){o=s.d
t.push(A.r(["item_id",o.a,"g",o.b],n,r))}return t},
p0(a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=u.N,a2=u.z,a3=A.M(a1,a2)
for(t=a5.length,s=u.j,r=u.P,q=u.X,p=u.f,o=0;o<a5.length;a5.length===t||(0,A.G)(a5),++o){n=a5[o]
if(!n.b2(a6))continue
m=n.a
l=a6.h(0,m)
A:{k=n.c
if("pay"===k){j=A.o(a6.h(0,n.z))
if(j==null)j=0
i=p.b(l)?l:B.i
h=i.h(0,"way")
if(h==null)h="all"
m=J.b5(h)
if(!m.T(h,"all"))a3.l(0,"paid_p",m.T(h,"none")?0:i.h(0,"paid"))
if(j>0){m=i.h(0,"account")
a3.l(0,"account",m==null?"cash":m)}if(i.h(0,"party")!=null)a3.l(0,"party_id",i.h(0,"party"))
break A}g=k==="known"||A.nu(l)
if(g)break A
if("about"===k){a3.l(0,A.co(a4,"batches",l)!=null?"batch_id":"animal_id",l)
break A}if("lines"===k){g=A.c([],q)
for(f=J.J(s.a(l),r),e=f.$ti,f=new A.l(f,f.gk(0),e.i("l<h.E>")),d=n.Q,e=e.i("h.E");f.j();){c=f.d
g.push(A.p0(a4,d,c==null?e.a(c):c))}a3.l(0,m,g)
break A}g=B.f.A(m,".")
if(g){b=m.split(".")
m=b.length
g=m===2
if(g){if(0>=m)return A.i(b,0)
a=b[0]
if(1>=m)return A.i(b,1)
a0=b[1]}else{a=null
a0=null}if(!g)throw A.x(A.eE("Pattern matching error"))
m=a3.h(0,a)
if(m==null){m=A.M(a1,a2)
a3.l(0,a,m)}J.os(m,a0,l)
break A}a3.l(0,m,typeof l=="string"?B.f.aI(l):l)}}return a3},
t_(a,b){var t,s,r=u.g.a(a.h(0,"items"))
if(r==null)r=B.h
t=u.P
r=J.J(r,t)
s=r.$ti
return A.aA(new A.D(r,s.i("z(h.E)").a(new A.hd(b)),s.i("D<h.E>")),t)},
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
hZ:function hZ(a){this.a=a},
i_:function i_(a){this.a=a},
hf:function hf(){},
hg:function hg(){},
hh:function hh(){},
hs:function hs(){},
hD:function hD(){},
hO:function hO(){},
hU:function hU(){},
hV:function hV(){},
hW:function hW(){},
hX:function hX(){},
hY:function hY(){},
hi:function hi(){},
hj:function hj(){},
hk:function hk(){},
hl:function hl(){},
hm:function hm(){},
hn:function hn(){},
ho:function ho(){},
hp:function hp(){},
hq:function hq(){},
hr:function hr(){},
ht:function ht(){},
hu:function hu(){},
hv:function hv(){},
hw:function hw(){},
hx:function hx(){},
hy:function hy(){},
hz:function hz(){},
hA:function hA(){},
hB:function hB(){},
hC:function hC(){},
hE:function hE(){},
hF:function hF(){},
hG:function hG(){},
hH:function hH(){},
hI:function hI(){},
hJ:function hJ(){},
hK:function hK(){},
hL:function hL(){},
hM:function hM(){},
hN:function hN(){},
hP:function hP(){},
hQ:function hQ(){},
hR:function hR(){},
hS:function hS(){},
hT:function hT(){},
hc:function hc(a){this.a=a},
i0:function i0(a){this.a=a},
i1:function i1(){},
i2:function i2(){},
i3:function i3(a){this.a=a},
i4:function i4(a){this.a=a},
i5:function i5(){},
i6:function i6(a){this.a=a},
he:function he(a){this.a=a},
hd:function hd(a){this.a=a},
nD(a,b){var t,s,r,q,p,o,n=null,m=b==="cow",l=a.h(0,"species")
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
return new A.dM([p,s,q,r,o])},
ak(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
nz(a){var t=u.Y.a(a.h(0,"farm")),s=t==null?null:t.h(0,"settings")
A:{if(u.f.b(s)){t=s
break A}t=B.i
break A}return t},
ch(a,b,c){var t,s
if(c==null)t=null
else{t=A.ak(a.h(0,b))
s=t.$ti
s=A.aA(new A.D(t,s.i("z(h.E)").a(new A.i9(c)),s.i("D<h.E>")),u.P)
t=s}return t},
ia(a,b){var t,s,r,q=A.c([],u.X)
for(t=A.ak(a.h(0,"events")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.n(r.h(0,"kind"),b))q.push(r)}return q},
id(a,b){var t=A.ch(a,"animals",b)
return t==null?A.ch(a,"gone",b):t},
iB(a,b){var t,s,r,q=A.c([],u.X)
for(t=A.ak(a.h(0,"services")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.n(r.h(0,"animal_id"),b))q.push(r)}return q},
iz(a,b){var t=A.iB(a,b),s=A.Y(t)
return A.cO(new A.D(t,s.i("z(1)").a(new A.iA()),s.i("D<1>")),u.P)},
nE(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="served_on",a1=864e8,a2=A.f(a8.h(0,"today")),a3=A.nz(a8),a4=A.A(a9.h(0,"species")),a5=A.nD(a3,a4==null?"cow":a4),a6=A.iz(a8,A.f(a9.h(0,"id"))),a7=A.A(a9.h(0,"calved_on"))
a3=a6==null
t=A.A(a3?a:a6.h(0,a0))
s=J.n(a3?a:a6.h(0,"state"),"pregnant")
a4=a5.a
r=a4[3]
q=r==null
p=q?a:365-r
o=t==null
n=!o
m=!n||q?a:A.U(t,r)
r=a7==null
q=!r
l=!q||p==null?a:A.oO(a7,p,t,a2)
k=A.c([],u.s)
for(j=A.ia(a9,"heat"),i=j.length,h=0;h<j.length;j.length===i||(0,A.G)(j),++h)k.push(A.f(j[h].h(0,"on")))
for(j=A.iB(a8,A.f(a9.h(0,"id"))),i=j.length,h=0;h<j.length;j.length===i||(0,A.G)(j),++h)k.push(A.f(j[h].h(0,a0)))
j=k.length
g=""
h=0
for(;h<j;++h){f=k[h]
if(f===g)i=0
else i=f<g?-1:1
if(i>0)g=f}r=r?a:B.c.q(A.B(a2+"T00:00:00Z").N(A.B(a7+"T00:00:00Z")).a,a1)
q=!q||o?a:B.c.q(A.B(t+"T00:00:00Z").N(A.B(a7+"T00:00:00Z")).a,a1)
o=a3?a:a6.h(0,"id")
k=a3?a:a6.h(0,"state")
j=m==null
i=j?a:B.c.q(A.B(m+"T00:00:00Z").N(A.B(a2+"T00:00:00Z")).a,a1)
if(j||a4[2]==null)j=a
else{j=a4[2]
j.toString
j=A.U(m,-j)}if(!n||a4[1]==null)e=a
else{e=a4[1]
e.toString
e=A.U(t,e)}if(!n||a4[0]==null)n=a
else{n=a4[0]
n.toString
n=A.U(t,n)}if(a3&&g!==""&&a4[1]!=null){a3=a4[1]
a3.toString
a3=A.nn(a3,a2,g)}else a3=a
d=g===""?a:g
c=l==null
b=c?a:l.b
c=c?a:l.a
return A.r(["since",r,"served_on",t,"served_day",q,"service_id",o,"service_state",k,"pregnant",s,"calving_on",m,"days_left",i,"dry_on",j,"return_on",e,"check_on",n,"heat_on",a3,"last_heat",d,"open",b,"lost",c,"goal",p,"wait",a4[4],"gestation",a4[3],"dry",a4[2],"cycle",a4[1]],u.N,u.z)},
tk(a,b){var t,s="state",r=J.n(b.h(0,"sex"),"f")?A.iz(a,A.f(b.h(0,"id"))):null,q=r==null?null:r.h(0,s)
A:{if("pregnant"===q){t=J.n(b.h(0,s),"dry")?"dry":"pregnant"
break A}if("waiting"===q||"unknown"===q){t="served"
break A}t=A.f(b.h(0,s))
break A}return t},
nB(a,b){var t,s,r,q,p,o,n,m,l=A.f(a.h(0,"today")),k=u.S,j=A.M(u.N,k)
for(t=A.ak(a.h(0,"milk")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E");t.j();){q=t.d
if(q==null)q=s.a(q)
p=r.b(q.h(0,"cows"))?A.o(r.a(q.h(0,"cows")).h(0,b)):null
if(p!=null){o=A.f(q.h(0,"on"))
if(o===l)o=0
else o=o<l?-1:1
o=o<0}else o=!1
if(o){o=A.f(q.h(0,"on"))
q=j.h(0,q.h(0,"on"))
j.l(0,o,(q==null?0:q)+p)}}t=j.$ti.i("ab<1>")
n=A.X(new A.ab(j,t),t.i("q.E"))
B.a.an(n)
t=A.Y(n).i("bj<1>")
m=A.bF(new A.bj(n,t),0,A.n0(7,"count",k),t.i("ae.E")).am(0)
if(m.length===0)k=null
else{t=u.t
k=A.c([B.a.D(m,0,new A.iu(j),k)],t)
t=A.c([m.length],t)
t=A.C(A.m(k),A.m(t))
k=t}return k},
pe(a,b){var t,s,r,q="pregnant",p=A.A(b.h(0,"group")),o=A.f(b.h(0,"state"))
if(p!=null)return p
if(b.h(0,"lot")==null)t=J.n(b.h(0,"sex"),"m")&&o!=="calf"
else t=!0
if(t)return"fattening"
if(o==="calf"||o==="dry")return o
if(o==="milking"){s=A.o(A.nz(a).h(0,"high_ml"))
r=A.nB(a,A.f(b.h(0,"id")))
if(s==null||r==null)t="milk"
else t=r>=s?"high":"low"
return t}t=A.iz(a,A.f(b.h(0,"id")))
if(J.n(t==null?null:t.h(0,"state"),q))t=q
else t=o==="heifer"?"heifer":"open"
return t},
tb(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=u.N,g=A.M(h,u.D)
for(t=A.ak(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
J.f0(g.a4(A.pe(a,r),new A.ie()),r)}t=A.c([],u.X)
for(s=u.j,r=u.S,q=u.z,p=0;p<9;++p){o=B.dJ[p]
n=g.h(0,o)
if(s.b(n)){m=A.ed(o)
l=A.pa(o)
k=[]
for(j=J.aQ(n),i=j.gp(n);i.j();)k.push(i.gm().h(0,"id"))
t.push(A.r(["group",o,"name",m,"icon",l,"animals",k,"ml",j.D(n,0,new A.ig(o,a),r)],h,q))}}return t},
pf(a){var t,s,r,q,p,o,n,m,l,k,j="lost",i=A.nC(a),h=A.c([],u.X)
for(t=A.ak(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.N,q=u.z,p=i==null;t.j();){o=t.d
if(o==null)o=s.a(o)
if(J.n(o.h(0,"sex"),"f")&&!B.hG.A(0,o.h(0,"state"))){n=A.nE(a,o)
m=A.o(n.h(0,j))
m=(m==null?0:m)>0&&!J.n(n.h(0,"pregnant"),!0)
if(m){m=o.h(0,"id")
o=A.ba(o)
l=n.h(0,"open")
k=n.h(0,j)
h.push(A.r(["id",m,"name",o,"open",l,"lost",k,"loss_p",p?null:A.e(n.h(0,j))*A.e(i.h(0,"p"))],r,q))}}}B.a.K(h,new A.ii())
return h},
nC(a){var t,s,r,q,p,o,n,m,l=A.o(A.nz(a).h(0,"open_day_p"))
if(l!=null)return A.r(["p",l,"own",!0],u.N,u.z)
for(t=A.ak(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.f,q=0,p=0;t.j();){o=t.d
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
s=A.c([q],t)
t=A.c([p],t)
t=A.r(["p",A.C(A.m(s),A.m(t)),"own",!1],u.N,u.z)}return t},
ti(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.X,f=A.c([],g)
for(t=A.ak(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.N,q=u.z;t.j();){p=t.d
if(p==null)p=s.a(p)
if(J.n(p.h(0,"sex"),"f")){o=A.c([],g)
for(n=A.iB(a,A.f(p.h(0,"id"))),m=n.length,l=0;l<n.length;n.length===m||(0,A.G)(n),++l){k=n[l]
if(J.n(k.h(0,"state"),"returned")){j=A.f(k.h(0,"served_on"))
i=A.A(p.h(0,"calved_on"))
if(i==null)i=""
if(j===i)j=0
else j=j<i?-1:1
j=j>=0}else j=!1
if(j)o.push(k)}h=o.length
o=!1
if(h>=3){o=A.iz(a,A.f(p.h(0,"id")))
o=!J.n(o==null?null:o.h(0,"state"),"pregnant")}if(o)f.push(A.r(["id",p.h(0,"id"),"name",A.ba(p),"times",h],r,q))}}return f},
ph(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="technician_id",f="took",e="not",d=u.N,c=A.M(d,u.P)
for(t=A.ak(a.h(0,"services")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=b==="technician",s=s.i("h.E");t.j();){q=t.d
if(q==null)q=s.a(q)
p={}
p.a=null
if(r){o=A.A(q.h(0,g))
n=A.ch(a,"parties",q.h(0,g))
m=new A.v(o,A.A(n==null?null:n.h(0,"name")))}else{l=q.h(0,"sire_id")
A:{if(typeof l=="string"){o=A.ch(a,"animals",l)
if((o==null?A.ch(a,"gone",l):o)==null)o=null
else{o=A.ch(a,"animals",l)
if(o==null)o=A.ch(a,"gone",l)
o.toString
o=A.ba(o)}o=new A.v(l,o)
break A}o=new A.v(A.b8(A.A(q.h(0,"sire"))),A.A(q.h(0,"sire")))
break A}m=o}k=m.a
p.a=m.b
if(k==null||k==="")continue
j=c.a4(k,new A.ix(p))
j.l(0,"served",A.e(j.h(0,"served"))+1)
if(B.S.A(0,q.h(0,"state")))j.l(0,f,A.e(j.h(0,f))+1)
if(J.n(q.h(0,"state"),"returned"))j.l(0,e,A.e(j.h(0,e))+1)}t=A.c([],u.X)
for(s=new A.bU(c,c.r,c.e,c.$ti.i("bU<2>")),r=u.z,q=u.t;s.j();){o=s.d
n=A.aJ(d,r)
n.v(0,o)
i=A.e(o.h(0,f))
h=A.e(o.h(0,f))+A.e(o.h(0,e))
if(h>0){i=A.c([i,1000],q)
h=A.c([h],q)
h=A.C(A.m(i),A.m(h))
i=h}else i=null
n.l(0,"x10",i)
n.l(0,"few",A.e(o.h(0,f))+A.e(o.h(0,e))<10)
t.push(n)}B.a.K(t,new A.iy())
return t},
b8(a){var t,s
if(a==null)t=null
else{t=A.ng(a.toLowerCase(),A.aT("[\u09e6-\u09ef]",!0),u.A.a(u.V.a(new A.ib())),null)
s=A.aT("[\\s\\-_/.]",!0)
t=A.eX(t,s,"")}return t},
tc(a,b,c,d){var t,s,r,q,p,o="mother_id",n="father",m=A.id(a,d),l=A.b8(c),k=A.id(a,b.h(0,o)),j=A.en(u.N)
if(l!=null)j.n(0,l)
t=m!=null
if(t){s=A.c([],u.s)
r=A.b8(A.A(m.h(0,"name")))
if(r!=null)s.push(r)
r=A.b8(A.A(m.h(0,"tag")))
if(r!=null)s.push(r)
j.v(0,s)}j.Z(0,"")
if(j.A(0,A.b8(A.A(b.h(0,n)))))return n
if(t){if(J.n(m.h(0,o),b.h(0,"id")))return"son"
q=m.h(0,o)!=null&&J.n(m.h(0,o),b.h(0,o))
p=A.b8(A.A(m.h(0,n)))
if(!q)t=p!=null&&p!==""&&p===A.b8(A.A(b.h(0,n)))
else t=!0
if(t)return"brother"}return j.A(0,A.b8(A.A(k==null?null:k.h(0,n))))?"grandfather":null},
tg(a,b){var t,s,r,q,p,o,n=A.f(a.h(0,"today")),m=A.M(u.N,u.S)
for(t=A.ak(a.h(0,"milk")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E");t.j();){q=t.d
if(q==null)q=s.a(q)
p=r.b(q.h(0,"cows"))?A.o(r.a(q.h(0,"cows")).h(0,b)):null
o=A.f(q.h(0,"on"))
if(p!=null){if(o===n)q=0
else q=o<n?-1:1
q=q<0}else q=!1
if(q){q=m.h(0,o)
m.l(0,o,(q==null?0:q)+p)}}if(m.a===0)t=null
else{t=m.$ti.i("ab<1>")
t=A.X(new A.ab(m,t),t.i("q.E"))
B.a.an(t)
t=m.h(0,B.a.gac(t))}return t},
th(a,b){var t
if(!J.n(b.h(0,"state"),"pregnant")){t=A.ak(a.h(0,"services"))
t=t.X(t,new A.iv(b))}else t=!0
return t},
nA(b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3="on",a4=null,a5=864e8,a6="g",a7="gain_p",a8=u.N,a9=A.M(a8,u.P)
for(t=A.ia(b1,"weight"),s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r){q=t[r]
a9.l(0,A.f(q.h(0,a3)),q)}t=a9.$ti.i("ac<2>")
p=A.X(new A.ac(a9,t),t.i("q.E"))
if(p.length===0)return A.r(["last_g",null],a8,u.z)
o=B.a.gac(p)
n=B.a.gF(p)
m=A.f(b0.h(0,"today"))
l=A.o(b1.h(0,"target_g"))
k=new A.ih(o)
a9=p.length
j=a9<2?a4:k.$1(p[a9-2])
i=p.length<2?a4:k.$1(n)
h=A.A(b1.h(0,"target_on"))
a9=h==null
g=a9?a4:B.c.q(A.B(h+"T00:00:00Z").N(A.B(m+"T00:00:00Z")).a,a5)
f=l==null?a4:l-A.e(o.h(0,a6))
if(a9)e=a4
else{a9=A.f(o.h(0,a3))
e=B.c.q(A.B(h+"T00:00:00Z").N(A.B(a9+"T00:00:00Z")).a,a5)}d=A.e(o.h(0,a6))-A.e(n.h(0,a6))
a9=o.h(0,a6)
t=o.h(0,a3)
s=J.n(o.h(0,"guess"),!0)
c=A.c([],u.gP)
for(b=p.length,r=0;a=p.length,r<a;p.length===b||(0,A.G)(p),++r){q=p[r]
c.push([q.h(0,a3),q.h(0,a6),J.n(q.h(0,"guess"),!0)])}b=j!=null
if(b)if(!(j<=0))a=a>2&&i!=null&&j*2<i
else a=!0
else a=!1
a0=d>0
a1=a4
if(a0&&A.a0(b1.h(0,a7))&&!J.n(b1.h(0,a7),0)){a2=A.e(b1.h(0,a7))
if(a0){a0=u.t
a2=A.c([a2,1000],a0)
a0=A.c([d],a0)
a0=A.C(A.m(a2),A.m(a0))}else a0=a1}else a0=a1
if(f!=null&&f>0&&e!=null&&e>0){a1=u.t
a2=A.c([f],a1)
a1=A.c([e],a1)
a1=A.C(A.m(a2),A.m(a1))}else a1=a4
return A.r(["last_g",a9,"last_on",t,"guess",s,"weights",c,"gain_g",j,"gain_all_g",i,"stalled",a,"kg_cost_p",a0,"target_g",l,"target_on",h,"days_left",g,"more_g",f,"need_g",a1,"expect_g",!b||e==null||e<0?a4:A.e(o.h(0,a6))+j*e],a8,u.z)},
te(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="target_on",e=u.N,d=A.M(e,u.D)
for(t=A.ak(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(typeof r.h(0,"lot")=="string")J.f0(d.a4(A.f(r.h(0,"lot")),new A.im()),r)}t=u.X
s=A.c([],t)
for(r=new A.a4(d,d.$ti.i("a4<1,2>")).gp(0),q=u.z;r.j();){p=r.d
o=p.a
n=p.b
m=J.aQ(n)
l=J.I(m.gF(n),f)
k=J.I(m.gF(n),"target_g")
j=A.nA(a,m.gF(n)).h(0,"days_left")
if(j==null){i=J.I(m.gF(n),f)
A:{if(typeof i=="string"){j=A.f(a.h(0,"today"))
h=A.B(i+"T00:00:00Z")
j=A.B(j+"T00:00:00Z")
j=B.c.q(h.b-j.b+1000*(h.a-j.a),864e8)
break A}j=null
break A}}h=A.c([],t)
for(n=m.gp(n);n.j();){m=n.gm()
g=A.M(e,q)
g.l(0,"id",m.h(0,"id"))
g.l(0,"name",A.ba(m))
g.v(0,A.nA(a,m))
h.push(g)}s.push(A.r(["lot",o,"target_on",l,"target_g",k,"days_left",j,"animals",h],e,q))}B.a.K(s,new A.io())
return s},
pi(a,b){var t,s,r,q,p,o,n,m="milked",l=A.U(A.f(a.h(0,"today")),-b+1),k=A.c([],u.X)
for(t=A.ak(a.h(0,"milk_days")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.f(r.h(0,"on"))
if(q===l)q=0
else q=q<l?-1:1
if(q>=0)k.push(r)}p=new A.iF(k)
k=u.N
t=A.M(k,u.S)
for(o=0;o<5;++o){n=B.bn[o]
t.l(0,n,p.$1(n))}k=A.bA(t,k,u.z)
k.l(0,m,p.$1(m))
s=p.$1(m)
r=t.$ti.i("ac<2>")
t=A.X(new A.ac(t,r),r.i("q.E"))
k.l(0,"unexplained",s-A.aR(t))
k.l(0,"tank",a.h(0,"tank_ml"))
return k},
pg(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="feed_p",b="ml",a=A.o(a1.h(0,"milk_price_p")),a0=A.c([],u.X)
for(t=A.ak(a1.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E"),q=u.N,p=u.z,o=u.t,n=a==null;t.j();){m=t.d
if(m==null)m=s.a(m)
l=m.h(0,"month")
k=!1
if(r.b(l)){if(l.h(0,c)!=null){k=A.o(l.h(0,b))
k=(k==null?0:k)>0||J.n(m.h(0,"state"),"milking")}j=l}else j=null
if(k){k=m.h(0,"id")
m=A.ba(m)
i=j.h(0,b)
h=j.h(0,c)
g=j.h(0,"other_p")
if(n)f=null
else{f=A.c([A.e(j.h(0,b)),a],o)
e=A.c([1000],o)
e=A.C(A.m(f),A.m(e))
f=e}if(n)e=null
else{e=A.c([A.e(j.h(0,b)),a],o)
d=A.c([1000],o)
d=A.C(A.m(e),A.m(d))-A.e(j.h(0,c))-A.e(j.h(0,"other_p"))
e=d}a0.push(A.r(["id",k,"name",m,"ml",i,"feed_p",h,"other_p",g,"milk_p",f,"profit_p",e],q,p))}}B.a.K(a0,new A.iw())
return a0},
tl(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a="fat_x100",a0=u.N,a1=A.M(a0,u.bZ)
for(t=A.ak(a2.h(0,"milk_tests")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
a1.a4(A.f(r.h(0,"work_date")),new A.iC()).a4(A.f(r.h(0,"source")),new A.iD(r))}t=A.c([],u.X)
for(s=new A.a4(a1,a1.$ti.i("a4<1,2>")).gp(0),r=u.z,q=u.P,p=u.g;s.j();){o=s.d
n=o.a
m=o.b
l=m.h(0,"own")
k=m.h(0,"centre")
j=p.a(a2.h(0,"milk_days"))
j=J.J(j==null?B.h:j,q)
i=j.$ti
i=A.aA(new A.D(j,i.i("z(h.E)").a(new A.iE(o)),i.i("D<h.E>")),q)
j=i==null?b:J.I(i,"sold")
i=m.h(0,"own")
h=i==null?b:i.h(0,a)
m=m.h(0,"centre")
g=m==null?b:m.h(0,a)
A:{f=A.a0(h)
m=!1
if(f){m=A.a0(g)
e=h
d=g}else{e=b
d=e}if(m){c=A.e(f?d:g)
if(typeof e!=="number")return A.aq(e)
m=c-e
break A}m=b
break A}t.push(A.r(["on",n,"own",l,"centre",k,"sold_ml",j,"fat_gap_x100",m],a0,r))}return t},
td(a,b){var t,s,r,q,p,o,n,m,l="farm/calf",k=A.f(b.h(0,"id")),j=u.X,i=A.c([],j),h=new A.ij(i),g=A.id(a,b.h(0,"mother_id")),f=A.A(b.h(0,"born_on")),e=$.a?"\u099c\u09a8\u09cd\u09ae":"Born"
if(g==null)t=null
else{t="\u09ae\u09be "+A.ba(g)
s="Mother "+A.ba(g)
t=$.a?t:s}h.$4(f,l,e,t)
for(f=A.iB(a,k),e=f.length,t=u.s,r=0;r<f.length;f.length===e||(0,A.G)(f),++r){q=f[r]
s=A.f(q.h(0,"served_on"))
p=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
o=A.c([],t)
n=A.A(q.h(0,"sire"))
if(n!=null)o.push(n)
o.push(A.pc(A.f(q.h(0,"state"))))
h.$4(s,"farm/semen-straw",p,B.a.J(o,", "))}if(!B.a.X(A.ia(b,"calve"),new A.ik(b))){f=A.A(b.h(0,"calved_on"))
h.$3(f,l,$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved")}for(f=A.ak(b.h(0,"events")),e=f.$ti,f=new A.l(f,f.gk(0),e.i("l<h.E>")),e=e.i("h.E");f.j();){t=f.d
if(t==null)t=e.a(t)
m=A.p9(t)
h.$4(A.f(t.h(0,"on")),m.a,m.b,m.c)}for(f=A.ak(a.h(0,"holds")),e=f.$ti,f=new A.l(f,f.gk(0),e.i("l<h.E>")),e=e.i("h.E");f.j();){t=f.d
if(t==null)t=e.a(t)
if(J.n(t.h(0,"animal_id"),k)){s=A.f(t.h(0,"starts_on"))
p=$.a?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
h.$4(s,"farm/syringe",p,A.A(t.h(0,"medicine")))}}j=A.c([],j)
f=A.c([],u.aV)
for(e=A.ef(i,0,u.P),t=J.a5(e.a),s=e.b,e=new A.aB(t,s,A.E(e).i("aB<1>"));e.j();){p=e.c
p=p>=0?new A.v(s+p,t.gm()):A.a8(A.ah())
f.push(new A.v(p.a,p.b))}B.a.K(f,new A.il())
e=f.length
r=0
for(;r<f.length;f.length===e||(0,A.G)(f),++r)j.push(f[r].b)
return j},
tj(a){var t,s,r,q,p,o,n,m,l=(B.c.bE(a,100,500)-100)/400,k=A.c([],u.cZ)
for(t=A.ef(B.dt,0,u.aB),s=J.a5(t.a),r=t.b,t=new A.aB(s,r,A.E(t).i("aB<1>"));t.j();){q=t.c
q=q>=0?new A.v(r+q,s.gm()):A.a8(A.ah())
p=q.a
o=q.b
q=o.a
if(!(p>=0&&p<9))return A.i(B.G,p)
n=B.G[p]
m=o.b
k.push(new A.dy(q+(n.a-q)*l,m+(n.b-m)*l))}return k},
tf(a){var t,s,r,q,p,o,n=A.c([],u.X)
for(t=A.ak(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.P,q=u.g;t.j();){p=t.d
if(p==null)p=s.a(p)
o=!1
if(J.n(p.h(0,"sex"),"m"))if(!J.n(p.h(0,"state"),"calf"))if(p.h(0,"lot")!=null){o=q.a(a.h(0,"services"))
o=J.J(o==null?B.h:o,r)
o=o.X(o,new A.ir(p))}else o=!0
if(o)n.push(new A.is(a,p).$0())}return n},
ta(a,b){var t,s,r=B.f.bd(b,"animal:")?B.f.ah(b,7):null,q=A.b8(B.f.aI(b))
if(q==null||q==="")return null
t=A.ak(a.h(0,"animals"))
s=t.$ti
return A.aA(new A.D(t,s.i("z(h.E)").a(new A.ic(r,q)),s.i("D<h.E>")),u.P)},
ed(a){var t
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
pa(a){var t
A:{t="farm/calf"
if("high"===a||"low"===a||"milk"===a){t="farm/milk-can"
break A}if("heifer"===a){t="farm/heifer"
break A}if("calf"===a)break A
if("fattening"===a){t="farm/bull"
break A}if("pregnant"===a)break A
t="farm/cow"
break A}return t},
pc(a){var t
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
pd(a){var t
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
p8(a){var t
switch(a){case"easy":t=$.a?"\u09a8\u09bf\u099c\u09c7 \u09a8\u09bf\u099c\u09c7":"By herself"
break
case"helped":t=$.a?"\u09b8\u09be\u09b9\u09be\u09af\u09cd\u09af \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"With help"
break
default:t=$.a?"\u0995\u09a0\u09bf\u09a8, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"Hard, with a vet"
break}return t},
t8(a){var t
switch(a){case"father":t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ac\u09be\u09ac\u09be":"This bull is her father"
break
case"son":t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09bf\u099c\u09c7\u09b0 \u09ac\u09be\u099b\u09c1\u09b0":"This bull is her own son"
break
case"brother":t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ad\u09be\u0987":"This bull is her brother"
break
default:t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09be\u09a8\u09be":"This bull is her mother's father"
break}return t},
pb(a){var t
switch(a){case"lf":t=$.a?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09ac\u09be\u0981":"Front left"
break
case"rf":t=$.a?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09a1\u09be\u09a8":"Front right"
break
case"lr":t=$.a?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09ac\u09be\u0981":"Rear left"
break
default:t=$.a?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09a1\u09be\u09a8":"Rear right"
break}return t},
ny(a){var t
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
t7(a){var t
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
t9(a){var t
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
p9(a){var t,s,r,q,p,o,n=null,m="farm/cow",l="farm/calf"
switch(a.h(0,"kind")){case"heat":t=$.a?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"In heat"
s=A.c([],u.s)
if(typeof a.h(0,"time")=="string")s.push(A.nR(A.f(a.h(0,"time"))))
r=u.g.a(a.h(0,"signs"))
r=J.a5(r==null?B.h:r)
while(r.j())s.push(A.pd(A.j(r.gm())))
t=new A.u(m,t,B.a.J(s,", "))
break
case"check":t=$.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
switch(a.h(0,"result")){case"pregnant":s=$.a?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"empty":s=$.a?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break
default:s=$.a?"\u09ac\u09cb\u099d\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf":"Not clear"
break}s=new A.u("ui/stethoscope",t,s)
t=s
break
case"lost":t=$.a?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
t=new A.u("ui/warning",t,A.A(a.h(0,"note")))
break
case"calve":t=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved"
s=A.p8(A.j(a.h(0,"ease")))
r=A.o(a.h(0,"alive"))
r=A.w(A.y(r==null?0:r),n)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be \u099c\u09c0\u09ac\u09bf\u09a4"
q=A.j(a.h(0,"alive"))+" alive"
t=new A.u(l,t,B.a.J(A.c([s,$.a?r:q],u.s),", "))
break
case"dry":t=new A.u("farm/milk-can",$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",n)
break
case"wean":t=new A.u(l,$.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",n)
break
case"weight":t="\u0993\u099c\u09a8 "+A.a2(A.e(a.h(0,"g")))
s="Weight "+A.a2(A.e(a.h(0,"g")))
t=$.a?t:s
if(J.n(a.h(0,"guess"),!0))s=$.a?"\u09ab\u09bf\u09a4\u09be\u09af\u09bc, \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995":"By tape, a guess"
else s=n
s=new A.u("farm/weigh",t,s)
t=s
break
case"score":t="\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be "+A.W(A.e(a.h(0,"x100")),2,n)
s="Body condition "+A.W(A.e(a.h(0,"x100")),2,n)
t=new A.u(m,$.a?t:s,n)
break
case"udder":t=$.a?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test"
s=A.c([],u.s)
for(p=0;p<4;++p){o=B.I[p]
if(!J.n(a.h(0,o),0))s.push(A.pb(o)+" "+A.ny(A.o(a.h(0,o))))}t=new A.u("farm/drinker",t,B.a.J(s,", "))
break
default:t=new A.u("ui/info",A.ka(A.j(a.h(0,"kind"))),A.A(a.h(0,"reason")))
break}return t},
i9:function i9(a){this.a=a},
iA:function iA(){},
iu:function iu(a){this.a=a},
ie:function ie(){},
ig:function ig(a,b){this.a=a
this.b=b},
ii:function ii(){},
ix:function ix(a){this.a=a},
iy:function iy(){},
ib:function ib(){},
iv:function iv(a){this.a=a},
ih:function ih(a){this.a=a},
im:function im(){},
io:function io(){},
iF:function iF(a){this.a=a},
iG:function iG(a){this.a=a},
iw:function iw(){},
iC:function iC(){},
iD:function iD(a){this.a=a},
iE:function iE(a){this.a=a},
ij:function ij(a){this.a=a},
ik:function ik(a){this.a=a},
il:function il(){},
ir:function ir(a){this.a=a},
is:function is(a,b){this.a=a
this.b=b},
ip:function ip(a){this.a=a},
it:function it(a){this.a=a},
iq:function iq(a){this.a=a},
ic:function ic(a,b){this.a=a
this.b=b},
pk(a){var t,s,r,q,p,o="weight_g",n=u.P,m=n.a(a.h(0,"figures")),l=A.o(m.h(0,"avg_g")),k=A.A(m.h(0,"avg_on"))
if(l==null||k==null)return null
t=A.c([],u.X)
s=u.g.a(a.h(0,"days"))
s=J.J(s==null?B.h:s,n)
r=s.$ti
s=new A.l(s,s.gk(0),r.i("l<h.E>"))
r=r.i("h.E")
while(s.j()){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,o)!=null)t.push(q)}p=A.aA(t,n)
if(p==null||J.n(p.h(0,"on"),k))return null
n=u.t
t=A.c([l-A.e(p.h(0,o)),10],n)
s=A.f(p.h(0,"on"))
n=A.c([B.c.q(A.B(k+"T00:00:00Z").N(A.B(s+"T00:00:00Z")).a,864e8)],n)
return A.C(A.m(t),A.m(n))},
tn(a,b){return b==="gain_x10"?A.pk(a):A.o(u.P.a(a.h(0,"figures")).h(0,b))},
tm(b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="sold_g",f=null,e="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09b9\u0993\u09af\u09bc\u09be \u0993\u099c\u09a8",d="Weight sold",c="placed",b="All costs",a="live_g",a0="\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8",a1="Weight in the shed",a2=u.P,a3=a2.a(b1.h(0,"figures")),a4=new A.iM(a3),a5=A.A(a3.h(0,"basis_on")),a6=a4.$1("left"),a7=a4.$1("avg_g"),a8=new A.iH(a5,b1),a9=a4.$1("feed_g"),b0=a8.$1("feed_g")
if(typeof a9!=="number")return a9.a7()
if(typeof b0!=="number")return A.aq(b0)
t=a9-b0
b0=a8.$1("dead")
if(typeof b0!=="number")return A.aq(b0)
a9=a8.$1("culled")
if(typeof a9!=="number")return A.aq(a9)
s=a6+b0+a9
a9=a4.$1(g)
b0=s*a7
if(typeof a9!=="number")return a9.aa()
r=a9+b0
q=A.f(b1.h(0,"placed_on"))
a9=a5==null
p=a9?a4.$1("age_days"):B.c.q(A.B(a5+"T00:00:00Z").N(A.B(q+"T00:00:00Z")).a,864e8)
o=new A.iL()
if(a9)n=""
else{a9=" ("+A.N(a5)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4)"
m=" (until "+A.N(a5)+")"
n=$.a?a9:m}a9=u.cI
m=A.c([],a9)
l=a4.$1(g)
if(typeof l!=="number")return l.U()
if(l>0)m.push(o.$3(e,d,A.a2(a4.$1(g))))
if(s>0&&a7>0)m.push(o.$3("\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8: "+A.w(A.y(s),f)+"\u099f\u09bf \xd7 "+A.w(A.y(a7),f)+" \u0997\u09cd\u09b0\u09be\u09ae","In the shed: "+A.w(A.y(s),f)+" \xd7 "+A.w(A.y(a7),f)+" g",A.a2(b0)))
switch(b2){case"fcr_x100":a2=A.c([o.$3("\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af"+n,"All feed"+n,A.a2(t))],a9)
B.a.v(a2,m)
a2=new A.v(a2,$.a?"\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964 \u09af\u09a4 \u0995\u09ae, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"All feed \xf7 all weight. Lower is better.")
break
case"epef":a2=u.t
b0=A.c([r],a2)
m=a4.$1(c)
if(typeof m!=="number")return m.cI()
l=A.c([m<1?1:a4.$1(c),10],a2)
l=A.W(A.C(A.m(b0),A.m(l)),2,f)
b0=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
a9=A.c([o.$3("\u09ac\u09c7\u0981\u099a\u09c7 \u09a5\u09be\u0995\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u0993\u099c\u09a8, \u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7","Weight for each bird placed",l+" "+b0),o.$3("\u09ac\u09af\u09bc\u09b8"+n,"Age"+n,A.a7(p))],a9)
if(r>0){b0=A.c([t,100],a2)
a2=A.c([r],a2)
a2=A.C(A.m(b0),A.m(a2))
a2=a2
a2.toString
a9.push(o.$3("\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af","Feed for 1 kg",A.jK("fcr_x100",a2)))}a2=new A.v(a9,$.a?"\u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09b0 \u0993\u099c\u09a8 (\u0995\u09c7\u099c\u09bf) \xd7 \u09e7\u09e6,\u09e6\u09e6\u09e6 \xf7 (\u09ac\u09af\u09bc\u09b8 \xd7 \u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af)\u0964 \u09af\u09a4 \u09ac\u09c7\u09b6\u09bf, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"Weight for each bird placed (kg) \xd7 10,000 \xf7 (age \xd7 feed for 1 kg). Higher is better.")
break
case"death_x10":a2=A.c([o.$3("\u09ae\u09b0\u09c7\u099b\u09c7","Died",A.w(A.y(a4.$1("dead")),f)),o.$3("\u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2","Placed",A.w(A.y(a4.$1(c)),f))],a9)
a2=new A.v(a2,$.a?"\u09ae\u09b0\u09c7\u099b\u09c7 \xf7 \u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2 \xd7 \u09e7\u09e6\u09e6\u0964 \u09ac\u09be\u09a4\u09bf\u09b2 \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"Died \xf7 placed \xd7 100. Culled birds are not in it.")
break
case"gain_x10":a9=A.c([],a9)
b0=u.g.a(b1.h(0,"days"))
a2=J.J(b0==null?B.h:b0,a2)
b0=a2.$ti
m=b0.i("z(h.E)").a(new A.iK())
a2=a2.gp(a2)
b0=new A.aF(a2,m,b0.i("aF<h.E>"))
while(b0.j()){m=a2.gm()
l=A.N(A.f(m.h(0,"on")))
m=A.w(A.y(A.e(m.h(0,"weight_g"))),f)
k=$.a?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
a9.push(new A.cr(m+" "+k,l))}a2=new A.v(a9,$.a?"(\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u2212 \u09aa\u09cd\u09b0\u09a5\u09ae \u0993\u099c\u09a8) \xf7 \u09ae\u09be\u099d\u09c7\u09b0 \u09a6\u09bf\u09a8\u0964":"(Last weight \u2212 first weight) \xf7 the days between.")
break
case"cost_per_kg_p":a2=A.c([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.S(a4.$1("cost_p"),f,!0))],a9)
a9=a4.$1(g)
if(typeof a9!=="number")return a9.U()
if(a9>0)a2.push(o.$3(e,d,A.a2(a4.$1(g))))
a9=a4.$1(a)
if(typeof a9!=="number")return a9.U()
if(a9>0)a2.push(o.$3(a0,a1,A.a2(a4.$1(a))))
a2=new A.v(a2,$.a?"\u09ae\u09cb\u099f \u0996\u09b0\u099a \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964":"All costs \xf7 all weight.")
break
default:a2=A.c([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.S(a4.$1("cost_p"),f,!0)),o.$3("\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09a5\u09c7\u0995\u09c7 \u098f\u09b8\u09c7\u099b\u09c7","Came in from sales",A.S(a4.$1("income_p"),f,!0)),o.$3(a0,a1,A.a2(a4.$1(a)))],a9)
a2=new A.v(a2,$.a?"(\u09ae\u09cb\u099f \u0996\u09b0\u099a \u2212 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u099f\u09be\u0995\u09be) \xf7 \u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8\u0964 \u098f\u0996\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09af\u09be \u0996\u09b0\u099a \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac, \u09b8\u09be\u09ae\u09a8\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"(All costs \u2212 money from sales) \xf7 weight in the shed. Costs until now; the feed to come is not in it.")
break}j=a2.a
a9=A.tn(b1,b2)
b0=A.c([],u.o)
for(m=j.length,l=u.N,i=0;i<j.length;j.length===m||(0,A.G)(j),++i){h=j[i]
b0.push(A.r(["what",h.b,"value",h.a],l,l))}return A.r(["value",a9,"lines",b0,"rule",a2.b],l,u.z)},
iM:function iM(a){this.a=a},
iH:function iH(a,b){this.a=a
this.b=b},
iI:function iI(a){this.a=a},
iJ:function iJ(a){this.a=a},
iL:function iL(){},
iK:function iK(){},
tA(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.E(a1),c=u.N,b=A.nK(new A.ab(a1,d.i("ab<1>")),c),a=A.E(a2)
b.v(0,new A.ab(a2,a.i("ab<1>")))
t=A.c([],u.dY)
for(s=a0.length,r=0;r<a0.length;a0.length===s||(0,A.G)(a0),++r){q=a0[r]
if(b.af(0,q.a[0].gaj()))t.push(q)}s=u.s
p=A.c([],s)
for(o=a0.length,r=0;r<a0.length;a0.length===o||(0,A.G)(a0),++r){q=a0[r]
if(!B.a.A(t,q))p.push(q.a[1])}n=new A.jf(p)
if(t.length===0)return n.$1(B.en)
m=new A.jh(t)
o=A.c([],u.n)
for(l=t.length,r=0;r<t.length;t.length===l||(0,A.G)(t),++r)o.push(t[r].a[3])
k=m.$3(o,a1,a2)
if(k==null){t=A.c([],s)
for(d=new A.a4(a1,d.i("a4<1,2>")).gp(0),s=u.S;d.j();){p=d.d
j=p.a
if(m.$3(o,A.r([j,p.b],c,s),B.q)==null)t.push(j)}for(d=new A.a4(a2,a.i("a4<1,2>")).gp(0);d.j();){a=d.d
j=a.a
if(m.$3(o,B.q,A.r([j,a.b],c,s))==null)t.push(j)}if(t.length!==0)d=t
else{d=A.X(b,c)
if(b.a===0)d.push("together")}return n.$1(d)}d=u.S
b=A.M(c,d)
for(a=u.Z,s=A.ef(t,0,a),o=J.a5(s.a),l=s.b,s=new A.aB(o,l,A.E(s).i("aB<1>")),i=J.Q(k);s.j();){h=s.c
h=h>=0?new A.v(l+h,o.gm()):A.a8(A.ah())
b.l(0,h.b.a[1],B.B.cD(i.h(k,h.a)*1e5))}b.ba(0,new A.j7())
s=b.$ti
g=new A.a4(b,s.i("a4<1,2>")).ar(0,new A.j8()).a
o=b.h(0,g)
o.toString
b.l(0,g,o+1e5-new A.ac(b,s.i("ac<2>")).D(0,0,new A.j9(),d))
a=A.M(c,a)
for(s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r){q=t[r]
a.l(0,q.a[1],q)}f=new A.jg(b,a)
t=a.$ti.i("ac<2>")
e=new A.bh(new A.D(new A.ac(a,t),t.i("z(q.E)").a(new A.ja(b)),t.i("D<q.E>")),t.i("an<d>(q.E)").a(new A.jb()),t.i("bh<q.E,an<d>>")).ar(0,new A.jc())
t=f.$1(new A.jd())
d=A.M(c,d)
for(c=e.gp(e);c.j();){a=c.gm()
d.l(0,a,f.$1(new A.je(a)))}return new A.cv([B.dW,b,d,t,p])},
tz(a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a6.length,a1=a7.length,a2=2*a1,a3=a0+a2,a4=A.c([],u.gy),a5=A.c([],u.t)
for(t=A.ef(a7,0,u.cs),s=J.a5(t.a),r=t.b,t=new A.aB(s,r,A.E(t).i("aB<1>")),q=a0+a1,p=a3+1,o=u.W;t.j();){n=t.c
n=n>=0?new A.v(r+n,s.gm()):A.a8(A.ah())
m=n.a
l=n.b
k=l.a
j=l.b
n=J.aQ(k)
i=n.D(k,Math.abs(j),new A.j3(),o)
h=j<0?-1:1
g=h/(i===0?1:i)
f=A.b_(p,0,!1,o)
for(e=0;e<a0;++e)B.a.l(f,e,n.h(k,e)*g)
if(!l.c){n=g<0?-1:1
B.a.l(f,a0+m,n)}n=q+m
B.a.l(f,n,1)
B.a.l(f,a3,j*g)
B.a.n(a4,f)
B.a.n(a5,n)}d=new A.j6(a1,a5,a4,a3)
t=A.X(A.b_(q,0,!1,o),o)
B.a.v(t,A.b_(a1,1,!1,o))
d.$2(t,q)
t=new A.j5(a1,a5,a0,a4,a3).$0()
if(typeof t!=="number")return t.U()
if(t>1e-7)return null
for(m=0;m<a1;++m){if(!(m<a5.length))return A.i(a5,m)
if(a5[m]<q)continue
for(t=a4.length,e=0;e<q;++e){if(!(m<t))return A.i(a4,m)
s=a4[m]
if(!(e<s.length))return A.i(s,e)
if(Math.abs(s[e])>1e-7){A.pu(a4,m,e)
B.a.l(a5,m,e)
break}}}c=B.a.D(a6,1,new A.j4(),o)
t=A.c([],u.n)
for(s=a6.length,b=0;b<a6.length;a6.length===s||(0,A.G)(a6),++b)t.push(a6[b]/c)
B.a.v(t,A.b_(a2,0,!1,o))
d.$2(t,q)
a=A.b_(a0,0,!1,o)
for(m=0;m<a1;++m){if(!(m<a5.length))return A.i(a5,m)
a2=a5[m]
if(a2<a0){if(!(m<a4.length))return A.i(a4,m)
t=a4[m]
if(!(a3<t.length))return A.i(t,a3)
B.a.l(a,a2,t[a3])}}return a},
pu(a,b,c){var t,s,r,q,p,o,n
if(!(b>=0&&b<a.length))return A.i(a,b)
t=a[b]
if(!(c>=0&&c<t.length))return A.i(t,c)
s=t[c]
r=0
for(;;){t=a.length
if(!(b<t))return A.i(a,b)
q=a[b]
if(!(r<q.length))break
B.a.l(q,r,q[r]/s);++r}for(p=0;p<t;++p){if(!(p<t))return A.i(a,p)
q=a[p]
if(!(c<q.length))return A.i(q,c)
o=q[c]
if(p===b||o===0)continue
r=0
for(;;){t=a.length
if(!(p<t))return A.i(a,p)
q=a[p]
if(!(r<q.length))break
n=q[r]
if(!(b<t))return A.i(a,b)
t=a[b]
if(!(r<t.length))return A.i(t,r)
B.a.l(q,r,n-o*t[r]);++r}}},
jf:function jf(a){this.a=a},
jh:function jh(a){this.a=a},
jl:function jl(a,b){this.a=a
this.b=b},
ji:function ji(a){this.a=a},
jj:function jj(a){this.a=a},
jk:function jk(a){this.a=a},
j7:function j7(){},
j8:function j8(){},
j9:function j9(){},
jg:function jg(a,b){this.a=a
this.b=b},
ja:function ja(a){this.a=a},
jb:function jb(){},
jc:function jc(){},
jd:function jd(){},
je:function je(a){this.a=a},
j3:function j3(){},
j6:function j6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
j5:function j5(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
j4:function j4(){},
aX(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
uv(a){var t,s,r,q=u.P,p=A.X(A.uo(a),q)
B.a.v(p,A.uq(a))
B.a.v(p,A.up(a))
B.a.v(p,A.ut(a))
B.a.v(p,A.uu(a))
B.a.v(p,A.ur(a))
B.a.ba(p,new A.ky())
B.a.K(p,new A.kz())
t=u.S
s=A.bF(p,0,A.n0(5,"count",t),A.Y(p).c).am(0)
r=A.us(a)
B.a.K(r,new A.kA())
p=B.a.D(p,0,new A.kB(),t)
q=A.X(s,q)
B.a.v(q,A.bF(r,0,A.n0(5-s.length,"count",t),A.Y(r).c))
return A.r(["loss_p",p,"lines",q],u.N,u.z)},
ku(a,b,c,d,e,f,g){return A.r(["key",a,"to",b,"id",c,"icon",d,"title",e,"under",f,"loss_p",g],u.N,u.z)},
uo(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=A.U(A.f(a2.h(0,"today")),-6),a1=A.c([],u.X)
for(t=A.aX(a2.h(0,"batches")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.t,q=u.N,p=u.z,o=u.P,n=u.S,m=u.g,s=s.i("h.E");t.j();){l=t.d
if(l==null)l=s.a(l)
k=o.a(l.h(0,"figures"))
j=A.e(k.h(0,"placed"))
i=A.o(k.h(0,"lay_from")==null?k.h(0,"cost_p"):k.h(0,"rear_p"))
if(i==null||i<=0||j<=0)continue
h=m.a(l.h(0,"days"))
h=J.J(h==null?B.h:h,o)
g=h.$ti
f=new A.D(h,g.i("z(h.E)").a(new A.ks(a0)),g.i("D<h.E>")).D(0,0,new A.kt(),n)
if(f===0)continue
h=A.c([i],r)
g=A.c([j],r)
e=A.C(A.m(h),A.m(g))
g=A.j(l.h(0,"id"))
h=A.f(l.h(0,"id"))
d=A.j(l.h(0,"name"))+": \u09ed \u09a6\u09bf\u09a8\u09c7 "+A.w(A.y(f),a)+"\u099f\u09bf \u0997\u09c7\u099b\u09c7"
l=A.j(l.h(0,"name"))+": "+A.w(A.y(f),a)+" lost in 7 days"
if($.a)l=d
d="\u09aa\u09cd\u09b0\u09a4\u09bf\u099f\u09bf\u09b0 \u09aa\u09c7\u099b\u09a8\u09c7 \u0997\u09c7\u099b\u09c7 "+A.S(e,a,!0)
c="Each had cost "+A.S(e,a,!0)
d=$.a?d:c
c=A.c([i,f],r)
b=A.c([j],r)
B.a.n(a1,A.r(["key","deaths:"+g,"to","batch","id",h,"icon","farm/heap","title",l,"under",d,"loss_p",A.C(A.m(c),A.m(b))],q,p))}return a1},
uq(a){var t,s,r,q,p,o,n=null,m=A.pf(a),l=A.nC(a)
if(m.length===0||l==null)return B.o
t=B.a.D(m,0,new A.kw(),u.S)
s=m.length===1
r=s?"animal":"herd"
s=s?A.f(B.a.gF(m).h(0,"id")):n
q=m.length
if(q===1){q=A.j(B.a.gF(m).h(0,"name"))+"-\u098f\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a8\u09bf\u09a4\u09c7 \u09a6\u09c7\u09b0\u09bf \u09b9\u099a\u09cd\u099b\u09c7"
p=A.j(B.a.gF(m).h(0,"name"))+" is late to be in calf"
q=$.a?q:p}else{q=A.w(A.y(q),n)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a8\u09bf\u09a4\u09c7 \u09a6\u09c7\u09b0\u09bf"
p=""+m.length+" cows are late to be in calf"
q=$.a?q:p}p="\u098f\u0987 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7 "+A.a7(t)+", \u09a6\u09bf\u09a8\u09c7 "+A.S(A.e(l.h(0,"p")),n,!0)
o=A.a7(t)+" this week, "+A.S(A.e(l.h(0,"p")),n,!0)+" a day"
p=$.a?p:o
return A.c([A.ku("open",r,s,"farm/cow",q,p,t*A.e(l.h(0,"p")))],u.X)},
up(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="milk",e=A.o(a.h(0,"milk_price_p")),d=A.f(a.h(0,"today"))
if(e==null)return B.o
t=u.N
s=u.S
r=A.M(t,s)
q=A.M(t,s)
p=A.en(t)
o=A.en(t)
for(t=A.aX(a.h(0,f)),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),n=u.f,m=d+"T00:00:00Z",s=s.i("h.E");t.j();){l=t.d
if(l==null)l=s.a(l)
k=A.f(l.h(0,"on"))
j=A.B(m)
k=A.B(k+"T00:00:00Z")
i=B.c.q(j.b-k.b+1000*(j.a-k.a),864e8)
if(!n.b(l.h(0,"cows"))||i<1||i>14)continue
k=i<=7
j=k?p:o
j.n(0,A.j(l.h(0,"on"))+A.j(l.h(0,"session")))
h=k?r:q
n.a(l.h(0,"cows")).V(0,new A.kv(h))}t=p.a
if(t===0||t!==o.a)return B.o
for(t=r.$ti.i("ab<1>"),s=t.i("z(q.E)").a(q.gaj()),n=new A.ab(r,t).gp(0),t=new A.aF(n,s,t.i("aF<q.E>")),g=0;t.j();){s=n.gm()
m=q.h(0,s)
m.toString
s=r.h(0,s)
s.toString
g+=m-s}t="\u09a6\u09c1\u09a7 \u0995\u09ae\u09c7\u099b\u09c7 "+A.av(g)
s=A.av(g)+" less milk"
n=$.a
t=n?t:s
s=n?"\u0986\u0997\u09c7\u09b0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09a4\u09c1\u09b2\u09a8\u09be\u09af\u09bc, \u098f\u0995\u0987 \u0997\u09be\u09ad\u09c0\u09a4\u09c7":"Against the 7 days before, in the same cows"
n=g<0?0:g
m=u.t
n=A.c([n,e],m)
m=A.c([1000],m)
return A.c([A.ku(f,f,null,"farm/milk-can",t,s,A.C(A.m(n),A.m(m)))],u.X)},
ut(a){var t,s,r,q,p,o,n=A.o(a.h(0,"milk_price_p"))
if(n==null)return B.o
t=A.pi(a,7)
s=A.e(t.h(0,"wasted"))+A.e(t.h(0,"held"))
r=A.av(s)+" \u09a6\u09c1\u09a7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf"
q=A.av(s)+" of milk could not be sold"
p=$.a
r=p?r:q
q=p?"\u09ed \u09a6\u09bf\u09a8\u09c7 \u09a8\u09b7\u09cd\u099f \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09ac\u09be \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u099c\u09a8\u09cd\u09af \u09ab\u09c7\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Spoiled or thrown away for a medicine in 7 days"
p=u.t
o=A.c([s,n],p)
p=A.c([1000],p)
return A.c([A.ku("thrown","milk",null,"ui/drop",r,q,A.C(A.m(o),A.m(p)))],u.X)},
uu(a){var t,s,r,q,p,o,n,m,l=u.X,k=A.c([],l)
for(t=A.pg(a),s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r){q=t[r]
p=A.o(q.h(0,"profit_p"))
if((p==null?0:p)<0)k.push(q)}if(k.length===0)return B.o
o=B.a.D(k,0,new A.kx(),u.S)
t=k.length===1
s=t?"animal":"milk"
t=t?A.f(B.a.gF(k).h(0,"id")):null
p=k.length
if(p===1){p=A.j(B.a.gF(k).h(0,"name"))+"-\u098f\u09b0 \u09a6\u09c1\u09a7\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0993\u09a0\u09c7 \u09a8\u09be"
k="The milk of "+A.j(B.a.gF(k).h(0,"name"))+" does not pay her feed"
n=$.a
if(n)k=p
p=n}else{p=A.w(A.y(p),null)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0\u09b0 \u09a6\u09c1\u09a7\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0993\u09a0\u09c7 \u09a8\u09be"
k="The milk of "+k.length+" cows does not pay their feed"
n=$.a
if(n)k=p
p=n}p=p?"\u09b6\u09c7\u09b7 \u09e9\u09e6 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09a5\u09c7\u0995\u09c7 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ad\u09be\u0997":"Seven days of the last 30"
n=u.t
m=A.c([o,7],n)
n=A.c([30],n)
return A.c([A.ku("unpaid",s,t,"ui/scales",k,p,A.C(A.m(m),A.m(n)))],l)},
ur(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="name",b=A.f(a0.h(0,"today")),a=A.c([],u.X)
for(t=A.aX(a0.h(0,"items")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.t,q=u.N,p=u.z,o=b+"T00:00:00Z",s=s.i("h.E");t.j();){n=t.d
if(n==null)n=s.a(n)
m=A.A(n.h(0,"expires_on"))
l=A.e(n.h(0,"in_store"))
k=A.o(n.h(0,"price_p"))
j=!0
if(m!=null)if(k!=null)if(l>0){j=B.f.B(A.B(o).H(2592e9).G(),0,10)
if(m===j)j=0
else j=m<j?-1:1
j=j>0}if(j)continue
j=A.B(m+"T00:00:00Z")
i=A.B(o)
h=B.c.q(j.b-i.b+1000*(j.a-i.a),864e8)
i=A.o(n.h(0,"use_per_day"))
j=i==null?0:i
i=h<0
g=j*(i?0:h)
if(l<=g)continue
j=A.j(n.h(0,"id"))
f=A.f(n.h(0,"id"))
if(i){e=A.j(n.h(0,c))+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7"
n=A.j(n.h(0,c))+" has expired"
if($.a)n=e}else{e=A.j(n.h(0,c))+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7 \u09b9\u099a\u09cd\u099b\u09c7"
n=A.j(n.h(0,c))+" is about to expire"
if($.a)n=e}if(i){i=A.N(m)+"-\u098f \u09b6\u09c7\u09b7 \u09b9\u09af\u09bc\u09c7\u099b\u09c7"
e="It expired on "+A.N(m)
i=$.a?i:e}else{i=A.N(m)+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09af\u09be \u09b6\u09c7\u09b7 \u09b9\u09ac\u09c7 \u09a8\u09be"
e="What will not be used by "+A.N(m)
i=$.a?i:e}e=A.c([l-g,k],r)
d=A.c([1000],r)
B.a.n(a,A.r(["key","spoils:"+j,"to","store","id",f,"icon","ui/hourglass","title",n,"under",i,"loss_p",A.C(A.m(e),A.m(d))],q,p))}return a},
us(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.c([],u.X)
for(t=A.aX(a.h(0,"parties")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E"),q=u.N,p=u.z;t.j();){o=t.d
if(o==null)o=s.a(o)
n=o.h(0,"age")
if(r.b(n)){m=A.o(n.h(0,"to60"))
if(m==null)m=0
l=A.o(n.h(0,"to90"))
if(l==null)l=0
k=A.o(n.h(0,"over90"))
if(k==null)k=0
j=m+l+k
i=A.A(n.h(0,"oldestOn"))
if(j<=0||i==null)continue
m=A.j(o.h(0,"id"))
l=A.f(o.h(0,"id"))
k=A.j(o.h(0,"name"))+"-\u098f\u09b0 \u0995\u09be\u099b\u09c7 \u099f\u09be\u0995\u09be \u0986\u099f\u0995\u09c7 \u0986\u099b\u09c7"
o="Money waits with "+A.j(o.h(0,"name"))
if($.a)o=k
k="\u09e9\u09e6 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ac\u09c7\u09b6\u09bf \u09aa\u09c1\u09b0\u09cb\u09a8\u09cb \u09ac\u09be\u0995\u09bf, \u09b8\u09ac\u099a\u09c7\u09af\u09bc\u09c7 \u09aa\u09c1\u09b0\u09cb\u09a8\u09cb\u099f\u09bf "+A.N(i)+"-\u098f\u09b0"
h="Older than 30 days, the oldest from "+A.N(i)
k=$.a?k:h
k=A.r(["key","stuck:"+m,"to","party","id",l,"icon","ui/hand-coins","title",o,"under",k,"loss_p",0],q,p)
o=A.aJ(q,p)
o.v(0,k)
o.l(0,"stuck_p",j)
B.a.n(g,o)}}return g},
uz(a){var t,s,r,q,p=A.c([],u.X)
for(t=A.aX(a.h(0,"batches")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.P,s=s.i("h.E");t.j();){q=t.d
if(q==null)q=s.a(q)
if(A.e(r.a(q.h(0,"figures")).h(0,"left"))>0)p.push(r.a(q.h(0,"figures")).h(0,"lay_from")==null?A.ux(a,q):A.uw(a,q))}t=A.aX(a.h(0,"animals"))
if(t.X(t,new A.kJ()))p.push(A.uy(a))
return p},
ux(a,b){var t,s,r,q,p,o,n,m,l,k="age_days",j=u.P,i=j.a(b.h(0,"figures")),h=A.pq(a,b),g=A.e(i.h(0,"left")),f=u.t,e=A.c([],f)
for(t=A.aX(a.h(0,"past")),s=t.$ti,r=s.i("D<h.E>"),r=A.nX(new A.D(t,s.i("z(h.E)").a(new A.kF(b)),r),5,r.i("q.E")),s=r.a,r=new A.c0(s.gp(s),r.b,A.E(r).i("c0<1>"));r.j();)e.push(A.e(j.a(r.gm().h(0,"figures")).h(0,k)))
if(e.length===0)q=null
else{j=A.c([B.a.D(e,0,new A.kG(),u.S)],f)
e=A.c([e.length],f)
q=A.C(A.m(j),A.m(e))}p=q==null||q<A.e(i.h(0,k))?0:q-A.e(i.h(0,k))
o=A.o(h.h(0,"avg_g"))
n=A.o(h.h(0,"gain_g"))
m=A.o(h.h(0,"feed_g"))
j=A.c([g,1e5-A.e(h.h(0,"death_100k"))*p],f)
f=A.c([1e5],f)
l=A.C(A.m(j),A.m(f))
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
return A.r(["id",f,"what","meat","name",j,"days",p,"got_p",e,"spent_p",t,"qty",s,"feed_g",r,"feed_price_p",h.h(0,"feed_price_p"),"price_p",null],u.N,u.z)},
uw(a,b){var t,s,r,q,p,o="feed_g",n=A.U(A.f(a.h(0,"today")),-29),m=A.aX(b.h(0,"days")),l=m.$ti,k=l.i("D<h.E>"),j=A.X(new A.D(m,l.i("z(h.E)").a(new A.kC(n)),k),k.i("q.E"))
m=new A.kD(j)
l=b.h(0,"id")
k=b.h(0,"name")
t=m.$1("other_p")
s=m.$1("eggs")
if(typeof s!=="number")return s.ab()
r=m.$1(o)
q=m.$1(o)
if(typeof q!=="number")return q.U()
if(q>0){q=m.$1("feed_p")
if(typeof q!=="number")return q.U()
q=q>0}else q=!1
if(q){q=u.t
p=A.c([m.$1("feed_p"),1000],q)
q=A.c([m.$1(o)],q)
q=A.C(A.m(p),A.m(q))
m=q}else m=null
return A.r(["id",l,"what","eggs","name",k,"days",30,"got_p",0,"spent_p",t,"qty",s*1000,"feed_g",r,"feed_price_p",m,"price_p",null],u.N,u.z)},
uy(a){var t,s,r,q,p,o=A.c([],u.dm)
for(t=A.aX(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.f,s=s.i("h.E");t.j();){q=t.d
p=(q==null?s.a(q):q).h(0,"month")
if(r.b(p))o.push(p)}o=new A.kH(o)
t=$.a?"\u09a6\u09c1\u09a7":"Milk"
s=o.$1("other_p")
r=o.$1("feed_p")
if(typeof s!=="number")return s.aa()
if(typeof r!=="number")return A.aq(r)
return A.r(["id","milk","what","milk","name",t,"days",30,"got_p",0,"spent_p",s+r,"qty",o.$1("ml"),"feed_g",null,"feed_price_p",0,"price_p",a.h(0,"milk_price_p")],u.N,u.z)},
uA(a,b,c,d){var t,s,r,q,p,o,n,m=A.o(a.h(0,"qty")),l=A.o(a.h(0,"feed_g")),k=A.o(a.h(0,"price_p")),j=A.o(a.h(0,"feed_price_p")),i=A.o(a.h(0,"got_p")),h=A.o(a.h(0,"spent_p"))
if(m==null||l==null||k==null||j==null||i==null||h==null)return null
t=u.t
s=A.c([m,k],t)
r=A.c([1000],t)
r=A.C(A.m(s),A.m(r))
s=A.c([l,j],t)
q=A.c([1000],t)
p=i-h+r-A.C(A.m(s),A.m(q))
q=new A.kK(p,l,b,m)
o=q.$2(c,d)
if(m<=0)t=null
else{s=A.c([q.$2(c,0),1000],t)
t=A.c([m],t)
n=k-A.C(A.m(s),A.m(t))
t=n<0?null:n}return A.r(["base_p",p,"profit_p",o,"change_p",o-p,"floor_p",t],u.N,u.z)},
u0(a){var t,s=A.br(B.f.B(a,5,7))
A:{if(11===s||12===s||1===s||2===s){t="winter"
break A}if(s>=3&&s<=5){t="summer"
break A}t="rains"
break A}return t},
nS(a){var t
switch(a){case"winter":t=$.a?"\u09b6\u09c0\u09a4":"Winter"
break
case"summer":t=$.a?"\u0997\u09b0\u09ae":"Hot season"
break
default:t=$.a?"\u09ac\u09b0\u09cd\u09b7\u09be":"Rains"
break}return t},
u_(a){var t
switch(a){case"winter":t="ui/snowflake"
break
case"summer":t="ui/sun"
break
default:t="ui/cloud-rain"
break}return t},
tZ(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="title",d="place_on",c="due_on",b=A.f(a2.h(0,"today")),a=A.U(b,a3),a0=A.br(B.f.B(b,0,4)),a1=A.c([],u.X)
for(t=A.ov(b),s=t.length,r=u.N,q=u.z,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
n=A.f(o.h(0,"on"))
if(n===a)n=0
else n=n<a?-1:1
if(n<=0)a1.push(A.r(["on",o.h(0,"on"),"what","feast","title",o.h(0,"name"),"icon","ui/moon-stars"],r,q))}for(t=a0+1,m=a0;m<=t;++m)for(s=""+m+"-",p=0;p<3;++p){n=B.d5[p]
l=n.b
k=s+n.a
n=!1
if(k===b)j=0
else j=k<b?-1:1
if(j>0){if(k===a)n=0
else n=k<a?-1:1
n=n<=0}if(n){n=A.nS(l)+" \u09b6\u09c1\u09b0\u09c1"
j=A.nS(l)+" begins"
n=$.a?n:j
a1.push(A.r(["on",k,"what","season","title",n,"icon",A.u_(l)],r,q))}}for(t=A.aX(a2.h(0,"plans")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){n=t.d
if(n==null)n=s.a(n)
j=A.f(n.h(0,d))
if(j===a)j=0
else j=j<a?-1:1
if(j<=0){j=n.h(0,d)
i=A.w(A.y(A.e(n.h(0,"birds"))),null)
h=n.h(0,e)==null?"":", "+A.j(n.h(0,e))
h=i+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be"+h
i=A.j(n.h(0,"birds"))
n=n.h(0,e)==null?"":", "+A.j(n.h(0,e))
n="Place "+i+" chicks"+n
a1.push(A.r(["on",j,"what","plan","icon","farm/chick","title",$.a?h:n],r,q))}}for(t=A.aX(a2.h(0,"vaccinations")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){n=t.d
if(n==null)n=s.a(n)
j=!1
if(J.n(n.h(0,"state"),"due")){i=A.f(n.h(0,c))
if(i===b)i=0
else i=i<b?-1:1
if(i>=0){j=A.f(n.h(0,c))
if(j===a)j=0
else j=j<a?-1:1
j=j<=0}}if(j)a1.push(A.r(["on",n.h(0,c),"what","vaccine","icon","farm/syringe","title",A.j(n.h(0,"name"))],r,q))}for(t=A.aX(a2.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){n=t.d
if(n==null)n=s.a(n)
g=A.nE(a2,n).h(0,"calving_on")
j=!1
if(typeof g=="string"){if(g===b)i=0
else i=g<b?-1:1
if(i>=0){if(g===a)j=0
else j=g<a?-1:1
j=j<=0}f=g}else f=null
if(j){j=A.ba(n)+"-\u098f\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09b9\u0993\u09af\u09bc\u09be\u09b0 \u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8"
n=A.ba(n)+" is due to calve"
a1.push(A.r(["on",f,"what","calving","icon","farm/calf","title",$.a?j:n],r,q))}}B.a.K(a1,new A.jO())
return a1},
u1(a){var t,s,r,q,p=A.U(A.f(a.h(0,"today")),-365),o=A.c([],u.X)
for(t=A.aX(a.h(0,"past")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.f(r.h(0,"placed_on"))
if(q===p)q=0
else q=q<p?-1:1
if(q<=0){q=A.f(r.h(0,"closed_on"))
if(q===p)q=0
else q=q<p?-1:1
q=q>=0}else q=!1
if(q)o.push(r)}return o},
ky:function ky(){},
kz:function kz(){},
kA:function kA(){},
kB:function kB(){},
ks:function ks(a){this.a=a},
kt:function kt(){},
kw:function kw(){},
kv:function kv(a){this.a=a},
kx:function kx(){},
kJ:function kJ(){},
kF:function kF(a){this.a=a},
kG:function kG(){},
kC:function kC(a){this.a=a},
kD:function kD(a){this.a=a},
kE:function kE(a){this.a=a},
kH:function kH(a){this.a=a},
kI:function kI(a){this.a=a},
kK:function kK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jO:function jO(){},
co(a,b,c){var t,s,r=u.g.a(a.h(0,b))
if(r==null)r=B.h
t=u.P
r=J.J(r,t)
s=r.$ti
return A.aA(new A.D(r,s.i("z(h.E)").a(new A.kc(c)),s.i("D<h.E>")),t)},
nY(a,b){var t,s,r,q="name",p=b.h(0,"about")
if(p==null)return null
t=A.co(a,"batches",p)
if(t!=null){s=A.co(a,"units",t.h(0,"unit_id"))
s=s==null?null:s.h(0,q)
return A.j(s==null?t.h(0,q):s)}r=A.id(a,p)
if(r!=null)return A.ba(r)
s=A.co(a,"units",p)
if(s==null)s=A.co(a,"items",p)
if(s==null)s=A.co(a,"parties",p)
if(s==null)s=A.co(a,"clients",p)
return A.A(s==null?null:s.h(0,q))},
ba(a){var t,s,r="born_on",q=a.h(0,"name"),p=a.h(0,"tag")
A:{if(typeof q=="string"){t=q
break A}if(typeof p=="string"){t="\u099f\u09cd\u09af\u09be\u0997 "+p
s="Tag "+p
t=$.a?t:s
break A}if(a.h(0,r)==null)t=A.ka(A.j(a.h(0,"state")))
else{t=A.N(A.j(a.h(0,r)))+"-\u098f\u09b0 \u09ac\u09be\u099b\u09c1\u09b0"
s="Calf of "+A.N(A.j(a.h(0,r)))
t=$.a?t:s}break A}return t},
uk(a,b){var t,s,r,q,p
switch(a){case"dead":t="\u098f\u0995 \u09a6\u09bf\u09a8\u09c7 "+A.w(A.y(b),null)+"\u099f\u09bf \u09ae\u09b0\u09c7\u099b\u09c7"
s=A.w(A.y(b),null)+" died in one day"
t=$.a?t:s
break
case"water_high":t=$.a?"\u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a4\u09c1\u09b2\u09a8\u09be\u09af\u09bc \u09aa\u09be\u09a8\u09bf \u09ac\u09c7\u09b6\u09bf":"much water for the feed"
break
default:t=B.eW.h(0,a)
if(t==null)t="\u09a1\u09bf\u09ae"
s=-b
r=u.t
q=A.c([s],r)
p=A.c([10],r)
p=t+" "+A.w(A.y(A.C(A.m(q),A.m(p))),null)+"% \u0995\u09ae"
s=A.c([s],r)
r=A.c([10],r)
r=a+" down "+A.C(A.m(s),A.m(r))+"%"
t=$.a?p:r
break}return t},
pP(a){var t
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
pO(a){var t,s
A:{if(a>0){t="\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u0986\u09b0 "+A.a7(a)
s=A.a7(a)+" to calving"
t=$.a?t:s
break A}if(0===a){t=$.a?"\u0986\u099c \u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8":"she is due today"
break A}t=-a
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.a7(t)+" \u0986\u0997\u09c7 \u0997\u09c7\u099b\u09c7, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8"
t=A.a7(t)+" over, tell the vet"
if($.a)t=s
break A}return t},
nZ(a6,a7){var t,s,r,q,p,o,n,m=null,l="ui/note-pencil",k="due_on",j="farm/chick",i="on",h="title",g="farm/milk-can",f="farm/calf",e="ui/warning",d="what",c="farm/feed-sack",b="farm/vial",a="until",a0="ui/truck",a1="ui/thermometer-simple",a2="today",a3=A.o(a7.h(0,"n")),a4=A.nY(a6,a7),a5=new A.kd()
switch(a7.h(0,"kind")){case"daily":t=new A.u(l,a5.$2($.a?"\u0986\u099c\u0995\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09bf\u0996\u09c1\u09a8":"write today",a4),m)
break
case"missing":t=a3===1
if(t){s=A.N(A.f(a7.h(0,k)))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.N(A.f(a7.h(0,k)))+" is not written"
s=$.a?s:r}else{a3.toString
s=A.w(A.y(a3),m)+" \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.a7(a3)+" not written"
s=$.a?s:r}s=a5.$2(s,a4)
if(t)t=m
else{t=A.N(A.f(a7.h(0,k)))+" \u09a5\u09c7\u0995\u09c7"
r="since "+A.N(A.f(a7.h(0,k)))
t=$.a?t:r}t=new A.u("ui/calendar-blank",s,t)
break
case"weigh":t=new A.u("farm/weigh",a5.$2($.a?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8":"time to weigh",a4),m)
break
case"widen":t=new A.u("farm/brooder",a5.$2($.a?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0\u09c7\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u09ac\u09be\u09a1\u09bc\u09be\u09a8":"widen the brooder",a4),m)
break
case"light":t=a3==null
s="\u0986\u099c \u09a5\u09c7\u0995\u09c7 \u0986\u09b2\u09cb "+A.nt(t?0:a3)
r=A.nt(t?0:a3)+" of light from today"
t=a5.$2($.a?s:r,a4)
t=new A.u("farm/light",t,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u0986\u09b2\u09cb\u09b0 \u09b8\u09c2\u099a\u09bf \u09a5\u09c7\u0995\u09c7":"from your light plan")
break
case"rest":t=new A.u("farm/shed",a5.$2($.a?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7, \u09b6\u09c7\u09a1 \u09a4\u09c8\u09b0\u09bf \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"it has rested, see if it is ready",a4),m)
break
case"book":a3.toString
t="\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ac\u09c1\u0995\u09bf\u0982 \u09a6\u09bf\u09a8: "+A.w(A.y(a3),m)+"\u099f\u09bf"
s="Order the chicks: "+A.w(A.y(a3),m)
t=$.a?t:s
s="\u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8 "+A.N(A.j(a7.h(0,i)))
r="to come on "+A.N(A.j(a7.h(0,i)))
t=new A.u(j,t,$.a?s:r)
break
case"place":a3.toString
t="\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.w(A.y(a3),m)+"\u099f\u09bf"
s="day of the planned chicks: "+A.w(A.y(a3),m)
t=new A.u(j,a5.$2($.a?t:s,a4),m)
break
case"candle":a3.toString
t="\u09a1\u09bf\u09ae \u0986\u09b2\u09cb\u09af\u09bc \u09a7\u09b0\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: "+A.w(A.y(a3),m)+"\u099f\u09bf"
s="Look through the eggs: "+A.w(A.y(a3),m)
t=$.a?t:s
t=new A.u("farm/candle-egg",t,A.A(a7.h(0,h)))
break
case"hatch":a3.toString
t="\u0986\u099c \u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09cb\u099f\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.w(A.y(a3),m)+"\u099f\u09bf \u09a1\u09bf\u09ae"
s="Day of hatching: "+A.w(A.y(a3),m)+" eggs"
t=$.a?t:s
t=new A.u("farm/hatch",t,A.A(a7.h(0,h)))
break
case"milk":if(J.n(a7.h(0,"task"),"milk:am"))t=$.a?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the morning milk"
else t=$.a?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the evening milk"
a3.toString
s=A.w(A.y(a3),m)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0 \u09a6\u09c1\u09a7\u09c7"
r=a3===1?"1 cow in milk":A.w(A.y(a3),m)+" cows in milk"
t=new A.u(g,t,$.a?s:r)
break
case"heat":t=a5.$2($.a?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"watch for heat",a4)
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.N(A.j(a7.h(0,i)))
r="expected on "+A.N(A.j(a7.h(0,i)))
t=new A.u("farm/cow",t,$.a?s:r)
break
case"return":t=a5.$2($.a?"\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 \u09ab\u09bf\u09b0\u09c7 \u0997\u09b0\u09ae \u09b9\u09b2\u09cb \u0995\u09bf?":"did she come back into heat?",a4)
t=new A.u("farm/semen-straw",t,$.a?"\u09b8\u0995\u09be\u09b2-\u09ac\u09bf\u0995\u09be\u09b2 \u09a6\u09c7\u0996\u09c1\u09a8":"look in the morning and evening")
break
case"pregnancy":t=a5.$2($.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be\u09b0 \u09b8\u09ae\u09af\u09bc":"time for the pregnancy test",a4)
a3.toString
s="\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 "+A.a7(a3)
r=A.a7(a3)+" after the service"
t=new A.u("ui/stethoscope",t,$.a?s:r)
break
case"dry":t=a5.$2($.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc":"time to dry her off",a4)
a3.toString
t=new A.u(g,t,A.pO(a3))
break
case"calve":t=a5.$2($.a?"\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09aa\u09cd\u09b0\u09b8\u09cd\u09a4\u09c1\u09a4\u09bf \u09a8\u09bf\u09a8":"make ready for calving",a4)
a3.toString
t=new A.u(f,t,A.pO(a3))
break
case"placenta":t=a5.$2($.a?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7 \u0995\u09bf?":"is the afterbirth out?",a4)
t=new A.u(e,t,$.a?"\u09e8\u09ea \u0998\u09a3\u09cd\u099f\u09be\u09af\u09bc \u09a8\u09be \u09aa\u09a1\u09bc\u09b2\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a1\u09be\u0995\u09c1\u09a8":"call the vet if it is not out after 24 hours")
break
case"calf":t=A.c([],u.s)
s=u.j
if(J.bM(s.a(a7.h(0,d)),"colostrum"))t.push($.a?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7":"first milk")
if(J.bM(s.a(a7.h(0,d)),"navel"))t.push($.a?"\u09a8\u09be\u09ad\u09bf\u09b0 \u09af\u09a4\u09cd\u09a8":"care of the navel")
t=a5.$2(B.a.J(t,$.a?" \u0993 ":" and "),a4)
t=new A.u(f,t,$.a?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be\u099b\u09c1\u09b0, \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"newborn, write it when it is done")
break
case"wean":t=a5.$2($.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb\u09b0 \u09ac\u09af\u09bc\u09b8 \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"old enough to wean",a4)
a3.toString
s="\u09ac\u09af\u09bc\u09b8 "+A.a7(a3)
r=A.a7(a3)+" old"
t=new A.u(f,t,$.a?s:r)
break
case"milk_drop":a3.toString
t="\u09a6\u09c1\u09a7 "+A.w(A.y(a3),m)+"% \u0995\u09ae\u09c7\u099b\u09c7"
s="milk is down by "+A.w(A.y(a3),m)+"%"
t=a5.$2($.a?t:s,a4)
t=new A.u("ui/trend-down",t,$.a?"\u0997\u09be\u09ad\u09c0\u099f\u09bf\u0995\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: \u0996\u09be\u0993\u09af\u09bc\u09be, \u09aa\u09be\u09a8\u09bf, \u0993\u09b2\u09be\u09a8, \u099c\u09cd\u09ac\u09b0":"look at her: feed, water, udder, fever")
break
case"feed_low":t=A.j(a4)
if(a3===0){s=t+" \u09b6\u09c7\u09b7"
t+=" has run out"
r=$.a
if(r)t=s
s=r}else{a3.toString
s=t+" \u0986\u09b0 "+A.w(A.y(a3),m)+" \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7"
t=t+" lasts "+A.a7(a3)
r=$.a
if(r)t=s
s=r}t=new A.u(c,t,s?"\u0997\u09a4 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09a7\u09b0\u09c7":"at the use of the last 7 days")
break
case"hold_ends":t=A.c([],u.m)
for(s=u.j,r=J.a5(s.a(a7.h(0,d)));r.j();)t.push(B.eV.h(0,r.gm()))
t=B.a.J(t," \u0993 ")+" \u0986\u099c \u09a5\u09c7\u0995\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7"
s=J.r0(s.a(a7.h(0,d))," and ")+" may be sold from today"
t=a5.$2($.a?t:s,a4)
t=new A.u(b,t,$.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"The withdrawal period is over")
break
case"signal":t=a5.$2($.a?"\u09b8\u09cd\u09ac\u09be\u09ad\u09be\u09ac\u09bf\u0995\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u0986\u09b2\u09be\u09a6\u09be":"not as usual",a4)
s=A.c([],u.s)
for(r=J.J(u.j.a(a7.h(0,d)),u.N),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),p=u.f,q=q.i("h.E");r.j();){o=r.d
if(o==null)o=q.a(o)
s.push(A.uk(o,A.e(p.a(a7.h(0,"change")).h(0,o))))}t=new A.u(e,t,B.a.J(s,", "))
break
case"vaccine":t="\u099f\u09bf\u0995\u09be: "+A.j(a7.h(0,h))
s="vaccine: "+A.j(a7.h(0,h))
t=a5.$2($.a?t:s,a4)
if(a7.h(0,a)==null)s=m
else{s=A.N(A.j(a7.h(0,a)))+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7"
r="by "+A.N(A.j(a7.h(0,a)))
s=$.a?s:r}s=new A.u(b,t,s)
t=s
break
case"stock_low":t=A.j(a4)
s=t+" \u0995\u09ae\u09c7 \u098f\u09b8\u09c7\u099b\u09c7"
t+=" is running low"
r=$.a
if(r)t=s
t=new A.u(c,t,r?"\u0986\u09aa\u09a8\u09be\u09b0 \u09a0\u09bf\u0995 \u0995\u09b0\u09be \u09b8\u09c0\u09ae\u09be\u09b0 \u09a8\u09bf\u099a\u09c7":"below the mark you set")
break
case"expires":a3.toString
t=A.j(a4)
if(a3<0){s=t+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7"
t+=" is out of date"
if($.a)t=s}else{s=t+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u0986\u09b0 "+A.a7(a3)
t=t+": "+A.a7(a3)+" until it is out of date"
if($.a)t=s}t=new A.u(e,t,A.N(A.j(a7.h(0,k))))
break
case"feed_step":t=u.j
s="\u0996\u09be\u09a6\u09cd\u09af \u09ac\u09a6\u09b2\u09c7\u09b0 \u09a6\u09bf\u09a8: "+A.pP(A.j(J.cE(t.a(a7.h(0,d)))))
t="change the feed: "+A.pP(A.j(J.cE(t.a(a7.h(0,d)))))
t=a5.$2($.a?s:t,a4)
t=new A.u(c,t,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09a5\u09c7\u0995\u09c7":"from your plan")
break
case"isolated":t=a5.$2($.a?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7":"the days apart are over",a4)
t=new A.u("ui/lock-key-open",t,$.a?"\u09b8\u09c1\u09b8\u09cd\u09a5 \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c7 \u09a6\u09b2\u09c7 \u09a8\u09bf\u09a8":"look at them before they go back")
break
case"arrives":t=new A.u(a0,$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0 \u0986\u09b8\u09be\u09b0 \u0995\u09a5\u09be":"An order is to come",a4)
break
case"visit":t=new A.u(l,$.a?"\u0996\u09be\u09ae\u09be\u09b0\u09c7 \u09af\u09be\u0993\u09af\u09bc\u09be\u09b0 \u0995\u09a5\u09be":"A visit is due",a4)
break
case"lift":t=new A.u(a0,$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8":"Birds are to be lifted",a4)
break
case"silage":t="\u09b8\u09be\u0987\u09b2\u09c7\u099c \u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.j(a7.h(0,h))
s="Time to open the silage: "+A.j(a7.h(0,h))
t=new A.u("farm/silage",$.a?t:s,m)
break
case"cut":t="\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be\u09b0 \u09b8\u09ae\u09af\u09bc: "+A.j(a7.h(0,h))
s="Time to cut: "+A.j(a7.h(0,h))
t=new A.u("farm/grass",$.a?t:s,m)
break
case"loan":a3.toString
t="\u0995\u09bf\u09b8\u09cd\u09a4\u09bf "+A.S(a3,m,!0)
s="Instalment of "+A.S(a3,m,!0)
t=new A.u("ui/bank",$.a?t:s,a4)
break
case"safety":t=new A.u("ui/list-checks",$.a?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list of the week",m)
break
case"sensor":n=J.cE(u.j.a(a7.h(0,d)))
A:{if("silent"===n){t=A.j(a7.h(0,h))+" \u09a5\u09c7\u0995\u09c7 \u0996\u09ac\u09b0 \u0986\u09b8\u099b\u09c7 \u09a8\u09be"
s="No word from "+A.j(a7.h(0,h))
r=$.a
t=r?t:s
t=new A.u(a1,t,a5.$2(r?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0\u09c7\u09b0 \u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u0993 \u0987\u09a8\u09cd\u099f\u09be\u09b0\u09a8\u09c7\u099f \u09a6\u09c7\u0996\u09c1\u09a8":"see to its power and network",a4))
break A}if("ammonia"===n){a3.toString
t="\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be "+A.W(a3,1,m)+" ppm"
s="ammonia "+A.W(a3,1,m)+" ppm"
t=a5.$2($.a?t:s,a4)
t=new A.u("ui/wind",t,$.a?"\u09ac\u09be\u09a4\u09be\u09b8 \u099a\u09b2\u09be\u099a\u09b2 \u0993 \u09ad\u09c7\u099c\u09be \u09b2\u09bf\u099f\u09be\u09b0 \u09a6\u09c7\u0996\u09c1\u09a8":"see to the air and to wet litter")
break A}if(J.n(n,"hot")){a3.toString
t="\u098f\u0996\u09a8 \u0997\u09b0\u09ae "+A.W(a3,1,m)+"\xb0C"
s="now "+A.W(a3,1,m)+"\xb0C, too hot"
t=$.a?t:s}else{a3.toString
t="\u098f\u0996\u09a8 \u09a0\u09be\u09a8\u09cd\u09a1\u09be "+A.W(a3,1,m)+"\xb0C"
s="now "+A.W(a3,1,m)+"\xb0C, too cold"
t=$.a?t:s}t=a5.$2(t,a4)
t=new A.u(a1,t,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b8\u09c0\u09ae\u09be\u09b0 \u09ac\u09be\u0987\u09b0\u09c7":"outside the limits you gave")
break A}break
case"hot":t=A.am(A.j(a7.h(0,i)),A.j(a6.h(0,a2)))
a3.toString
t=t+" \u0997\u09b0\u09ae "+A.W(a3,1,m)+"\xb0C"
s=A.am(A.j(a7.h(0,i)),A.j(a6.h(0,a2)))+" up to "+A.W(a3,1,m)+"\xb0C"
r=$.a
t=r?t:s
t=new A.u("ui/sun",t,r?"\u09aa\u09be\u09a8\u09bf \u09ac\u09be\u09a1\u09bc\u09be\u09a8, \u09ab\u09cd\u09af\u09be\u09a8 \u0993 \u09ac\u09be\u09a4\u09be\u09b8 \u09a6\u09c7\u0996\u09c1\u09a8, \u09a6\u09c1\u09aa\u09c1\u09b0\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u0995\u09ae\u09be\u09a8":"more water, see to fans and air, less feed at noon")
break
case"cold":t=A.am(A.j(a7.h(0,i)),A.j(a6.h(0,a2)))
a3.toString
t=t+" \u09a0\u09be\u09a8\u09cd\u09a1\u09be "+A.W(a3,1,m)+"\xb0C"
s=A.am(A.j(a7.h(0,i)),A.j(a6.h(0,a2)))+" down to "+A.W(a3,1,m)+"\xb0C"
r=$.a
t=r?t:s
t=new A.u(a1,t,r?"\u09aa\u09b0\u09cd\u09a6\u09be, \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u0993 \u09b6\u09c1\u0995\u09a8\u09be \u09b2\u09bf\u099f\u09be\u09b0 \u09a6\u09c7\u0996\u09c1\u09a8":"see to curtains, brooder and dry litter")
break
default:t=new A.u("ui/check-circle",A.j(a7.h(0,h)),a4)
break}return t},
tT(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.f(a.h(0,"today")),g=A.c([],u.gd)
for(t=h+"T00:00:00Z",s=u.N,r=u.z,q=0;q<b;++q){p=B.f.B(A.B(t).H(864e8*q).G(),0,10)
o=A.aJ(s,r)
o.v(0,a)
o.l(0,"today",p)
for(n=A.o_(o),m=n.length,l=0;l<n.length;n.length===m||(0,A.G)(n),++l){k=n[l]
if(!J.n(k.h(0,"due_on"),p)||J.n(k.h(0,"kind"),"missing")||J.n(k.h(0,"kind"),"feed_low"))continue
j=A.j(k.h(0,"task"))
i=A.A(k.h(0,"time"))
if(i==null)i="09:00"
B.a.n(g,new A.dF([p,j+"@"+p,i,A.nZ(o,k).b]))}}B.a.K(g,new A.jA())
return A.bF(g,0,A.n0(60,"count",u.S),u.E).am(0)},
wp(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="dead",f="culled",e="feed_g",d="eggs",c="milk_ml",b="cost_p",a="income_p",a0=u.Y.a(a1.h(0,"day"))
if(a0==null)a0=B.i
t=u.f
s=t.a(a1.h(0,"farm")).h(0,"settings")
r=new A.dc(t.b(s)?s:B.i)
q=new A.n3(a0)
p=A.o_(a1)
s=A.tT(a1,2)
o=A.Y(s)
n=o.i("z(1)").a(new A.n2(a1))
m=u.s
t=A.c([A.j(t.a(a1.h(0,"farm")).h(0,"name"))+", "+A.N(A.f(a1.h(0,"today")))],m)
l=q.$1(g)
k=q.$1(f)
if(typeof l!=="number")return l.aa()
if(typeof k!=="number")return A.aq(k)
if(l+k>0){l=A.w(A.y(q.$1(g)),h)
k=q.$1(f)
if(typeof k!=="number")return k.U()
k=k>0?", \u09ac\u09be\u09a4\u09bf\u09b2 "+A.w(A.y(q.$1(f)),h)+"\u099f\u09bf":""
k="\u09ae\u09b0\u09c7\u099b\u09c7 "+l+"\u099f\u09bf"+k
l=A.w(A.y(q.$1(g)),h)
j=q.$1(f)
if(typeof j!=="number")return j.U()
j=j>0?", culled "+A.w(A.y(q.$1(f)),h):""
j="Died "+l+j
t.push($.a?k:j)}l=q.$1(e)
if(typeof l!=="number")return l.U()
if(l>0){l="\u0996\u09be\u09a6\u09cd\u09af "+r.b4(q.$1(e))
k="Feed "+r.b4(q.$1(e))
t.push($.a?l:k)}l=q.$1(d)
if(typeof l!=="number")return l.U()
if(l>0){l="\u09a1\u09bf\u09ae "+r.ap(q.$1(d))
k="Eggs "+r.ap(q.$1(d))
t.push($.a?l:k)}l=q.$1(c)
if(typeof l!=="number")return l.U()
if(l>0){l="\u09a6\u09c1\u09a7 "+A.av(q.$1(c))
k="Milk "+A.av(q.$1(c))
t.push($.a?l:k)}l=q.$1(b)
if(typeof l!=="number")return l.U()
if(l>0){l="\u0996\u09b0\u099a "+A.S(q.$1(b),h,!0)
k="Costs "+A.S(q.$1(b),h,!0)
t.push($.a?l:k)}l=q.$1(a)
if(typeof l!=="number")return l.U()
if(l>0){l="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.S(q.$1(a),h,!0)
k="Sales "+A.S(q.$1(a),h,!0)
t.push($.a?l:k)}if(p.length!==0){l=A.c([$.a?"\u0986\u099c \u09ac\u09be\u0995\u09bf:":"Still open:"],m)
for(k=p.length,i=0;i<p.length;p.length===k||(0,A.G)(p),++i)l.push("\u2022 "+A.nZ(a1,p[i]).b)
B.a.v(t,l)}if(!new A.D(s,n,o.i("D<1>")).gE(0)){m=A.c([$.a?"\u0995\u09be\u09b2:":"Tomorrow:"],m)
for(s=B.a.gp(s),o=new A.aF(s,n,o.i("aF<1>"));o.j();)m.push("\u2022 "+s.gm().a[3])
B.a.v(t,m)}return B.a.J(t,"\n")},
kc:function kc(a){this.a=a},
kd:function kd(){},
jA:function jA(){},
n3:function n3(a){this.a=a},
n2:function n2(a){this.a=a},
rZ(d5,d6,d7){var t,s,r,q,p,o,n,m,l=null,k="ui/note-pencil",j="dead",i="culled",h="water_ml",g="temp_c10",f="farm/weigh",e="weights",d="farm/chick",c="ui/calendar-check",b="kind",a="birds",a0="place_on",a1="farm/hatch",a2="name",a3="ui/hand-coins",a4="weight_g",a5="price_p",a6="ui/lock-key",a7="farm/milk-can",a8="cows",a9="amount_p",b0="note",b1="from",b2="owner",b3="farm/feed-sack",b4="party_id",b5="farm/cow",b6="ui/stethoscope",b7="ui/warning",b8="farm/calf",b9="girth_cm",c0="animals",c1="group",c2="target_g",c3="farm/vial",c4="fat_x100",c5="ui/share-network",c6="state",c7="farm/shed",c8="ui/check-circle",c9="ui/users-three",d0=new A.h9(d5),d1=new A.h8(d7),d2=u.f,d3=d2.a(d5.h(0,"farm")).h(0,"settings"),d4=new A.dc(d2.b(d3)?d3:B.i)
d3=d7.h(0,"batch_id")
if(d3==null)d3=d7.h(0,"animal_id")
if(d3==null)d3=d7.h(0,"unit_id")
t=u.N
s=u.z
r=A.nY(d5,A.r(["about",d3],t,s))
q=new A.h5()
p=new A.h7(d7,d1)
A:{if("batch.daily"===d6){d3=$.a?"\u09a6\u09c8\u09a8\u09bf\u0995 \u09b9\u09bf\u09b8\u09be\u09ac":"Daily entry"
t="\u09ae\u09b0\u09c7\u099b\u09c7 "+A.w(A.y(d1.$1(j)),l)
s=A.w(A.y(d1.$1(j)),l)+" died"
t=A.c([r,$.a?t:s],u.m)
s=d1.$1(i)
if(typeof s!=="number")return s.U()
if(s>0){s="\u09ac\u09be\u09a4\u09bf\u09b2 "+A.w(A.y(d1.$1(i)),l)
o=A.w(A.y(d1.$1(i)),l)+" culled"
t.push($.a?s:o)}s=u.g.a(d7.h(0,"feed"))
d2=J.J(s==null?B.h:s,d2)
s=d2.$ti
d2=new A.l(d2,d2.gk(0),s.i("l<h.E>"))
s=s.i("h.E")
while(d2.j()){o=d2.d
t.push(d4.b4(A.e((o==null?s.a(o):o).h(0,"g"))))}if(d7.h(0,h)!=null)t.push(A.av(d1.$1(h)))
if(d7.h(0,g)!=null)t.push(A.W(d1.$1(g),1,l)+"\xb0")
d2=new A.u(k,d3,q.$1(t))
break A}if("batch.weigh"===d6){d2=$.a?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"Weighing"
d3=A.c([r],u.m)
t=u.j
if(t.b(d7.h(0,e))){s=A.w(A.y(J.a6(t.a(d7.h(0,e)))),l)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf"
t=""+J.a6(t.a(d7.h(0,e)))+" birds"
d3.push($.a?s:t)}d2=new A.u(f,d2,q.$1(d3))
break A}if("batch.signs"===d6){d2=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3":"Signs on the dead"
d3=A.c([r],u.m)
t=u.Y.a(d7.h(0,"signs"))
t=(t==null?B.i:t).gP()
t=t.gp(t)
while(t.j()){s=t.gm()
o=s.b
if(!J.n(o,0))d3.push(A.e4(A.j(s.a))+" "+A.w(A.y(A.e(o)),l))}d2=new A.u(d,d2,q.$1(d3))
break A}if("batch.brood"===d6){d2=$.a?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a6\u09c7\u0996\u09be":"Brooder"
d3=A.c([r,A.ow(A.j(d7.h(0,"sign")))],u.m)
if(d7.h(0,g)!=null)d3.push(A.W(d1.$1(g),1,l)+"\xb0")
d2=new A.u("farm/brooder",d2,q.$1(d3))
break A}if("batch.set"===d6){d2=new A.u(c,$.a?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan of the batch",r)
break A}if("plan.save"===d6){d2=$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Batch planned"
d3=A.A(d7.h(0,"title"))
t=A.nJ(A.j(d7.h(0,b)))
s=A.w(A.y(d1.$1(a)),l)+"\u099f\u09bf"
o=A.w(A.y(d1.$1(a)),l)+" birds"
d3=A.c([d3,t,$.a?s:o],u.m)
if(typeof d7.h(0,a0)=="string")d3.push(A.N(A.f(d7.h(0,a0))))
d2=new A.u(c,d2,q.$1(d3))
break A}if("plan.end"===d6){d2=new A.u(c,$.a?"\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09b6\u09c7\u09b7":"Plan ended",l)
break A}if("hatch.save"===d6){d2=$.a?"\u09a1\u09bf\u09ae \u09ac\u09b8\u09be\u09a8\u09cb":"Eggs set"
d3=A.p7(A.j(d7.h(0,"species")))
t=A.w(A.y(d1.$1("eggs")),l)+"\u099f\u09bf"
s=A.w(A.y(d1.$1("eggs")),l)
d2=new A.u(a1,d2,q.$1(A.c([d3,$.a?t:s],u.m)))
break A}if("hatch.check"===d6){d2=$.a?"\u09a1\u09bf\u09ae \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Eggs looked through"
d3="\u0985\u09a8\u09c1\u09b0\u09cd\u09ac\u09b0 "+A.w(A.y(d1.$1("clear")),l)+", \u09a8\u09b7\u09cd\u099f "+A.w(A.y(d1.$1(j)),l)
t=A.w(A.y(d1.$1("clear")),l)+" not fertile, "+A.w(A.y(d1.$1(j)),l)+" dead"
d2=new A.u("farm/candle-egg",d2,$.a?d3:t)
break A}if("hatch.out"===d6){d2=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09c1\u099f\u09c7\u099b\u09c7":"Hatched"
d3=A.w(A.y(d1.$1("hatched")),l)+"\u099f\u09bf"
t=A.w(A.y(d1.$1("hatched")),l)
d2=new A.u(a1,d2,$.a?d3:t)
break A}if("batch.place"===d6){d2=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be":"New chicks"
d3=d0.$2("units",d7.h(0,"unit_id"))
t=A.A(d7.h(0,a2))
s=A.w(A.y(d1.$1("bought")),l)+"\u099f\u09bf"
o=A.w(A.y(d1.$1("bought")),l)
d2=new A.u(d,d2,q.$1(A.c([d3,t,$.a?s:o],u.m)))
break A}if("batch.sell"===d6){d2=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Birds sold"
d3=A.w(A.y(d1.$1(a)),l)+"\u099f\u09bf"
t=A.w(A.y(d1.$1(a)),l)+" birds"
d3=$.a?d3:t
d3=new A.u(a3,d2,q.$1(A.c([r,d3,A.a2(d1.$1(a4)),p.$1(a5)],u.m)))
d2=d3
break A}if("batch.move"===d6){d2=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09b8\u09b0\u09be\u09a8\u09cb":"Birds moved"
d3=A.w(A.y(d1.$1(a)),l)+"\u099f\u09bf"
t=A.w(A.y(d1.$1(a)),l)
d2=new A.u("ui/truck",d2,q.$1(A.c([r,$.a?d3:t],u.m)))
break A}if("batch.close"===d6){d2=new A.u(a6,$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7":"Batch closed",r)
break A}if("eggs.collect"===d6){d2=$.a?"\u09a1\u09bf\u09ae \u09a4\u09cb\u09b2\u09be":"Eggs collected"
d3=d1.$1("good")
t=d1.$1("cracked")
if(typeof d3!=="number")return d3.aa()
if(typeof t!=="number")return A.aq(t)
s=d1.$1("small")
if(typeof s!=="number")return A.aq(s)
o=d1.$1("dirty")
if(typeof o!=="number")return A.aq(o)
o=new A.u("farm/egg",d2,q.$1(A.c([r,d4.ap(d3+t+s+o)],u.m)))
d2=o
break A}if("eggs.out"===d6){switch(d7.h(0,"way")){case"home":d2=$.a?"\u09a1\u09bf\u09ae \u09a8\u09bf\u099c\u09c7 \u0996\u09be\u0993\u09af\u09bc\u09be":"Eggs used at home"
break
case"broken":d2=$.a?"\u09a1\u09bf\u09ae \u09ad\u09c7\u0999\u09c7\u099b\u09c7":"Eggs broken"
break
default:d2=$.a?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Eggs sold"
break}d2=new A.u("farm/egg-tray",d2,q.$1(A.c([r,d4.ap(d1.$1("pieces")),A.oZ(A.j(d7.h(0,"grade")))],u.m)))
break A}if("milk.record"===d6){if(J.n(d7.h(0,"session"),"pm"))d2=$.a?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Evening milk"
else d2=$.a?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Morning milk"
d3=A.c([],u.m)
t=u.j
if(t.b(d7.h(0,a8))){s=A.w(A.y(J.a6(t.a(d7.h(0,a8)))),l)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0"
t=""+J.a6(t.a(d7.h(0,a8)))+" cows"
d3.push($.a?s:t)}t=u.g.a(d7.h(0,a8))
if(t==null)t=B.h
d3.push(A.av(J.nk(t,d1.$1("total_ml"),new A.h3(),u.S)))
d3=new A.u(a7,d2,q.$1(d3))
d2=d3
break A}if("milk.use"===d6){d2=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0":"Milk used"
d2=new A.u(a7,d2,A.av(d1.$1("ml")))
break A}if("milk.sell"===d6){d2=$.a?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Milk sold"
d2=new A.u(a3,d2,q.$1(A.c([A.av(d1.$1("ml")),p.$1(a5)],u.m)))
break A}if("milk.order"===d6){d2=new A.u("ui/list-checks",$.a?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u0995\u09cd\u09b0\u09ae \u09ac\u09a6\u09b2":"Order of milking changed",l)
break A}if("expense.add"===d6){d2=$.a?"\u0996\u09b0\u099a":"Expense"
d2=new A.u(a3,d2,q.$1(A.c([A.nM(A.j(d7.h(0,b))),p.$1(a9),r,A.A(d7.h(0,b0))],u.m)))
break A}if("purse.move"===d6){if(J.n(d7.h(0,b1),b2))d2=$.a?"\u099f\u09be\u0995\u09be \u099c\u09ae\u09be":"Money put in"
else if(J.n(d7.h(0,"to"),b2))d2=$.a?"\u09ae\u09be\u09b2\u09bf\u0995 \u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8":"Taken out by the owner"
else d2=$.a?"\u099f\u09be\u0995\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Money moved"
d3=A.c([p.$1(a9)],u.m)
if(!J.n(d7.h(0,b1),b2))d3.push(A.eo(A.j(d7.h(0,b1))))
if(!J.n(d7.h(0,"to"),b2))d3.push(A.eo(A.j(d7.h(0,"to"))))
d3.push(A.A(d7.h(0,b0)))
d2=new A.u("ui/wallet",d2,q.$1(d3))
break A}if("stock.buy"===d6){d2=$.a?"\u0995\u09c7\u09a8\u09be":"Bought"
d3=A.c([d0.$2("items",d7.h(0,"item_id"))],u.m)
t=d1.$1("qty")
if(typeof t!=="number")return t.U()
if(t>0)d3.push(A.a2(d1.$1("qty")))
d3.push(p.$1("cost_p"))
d2=new A.u(b3,d2,q.$1(d3))
break A}if("debt.pay"===d6){d2=$.a?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Debt paid"
d2=new A.u("ui/coins",d2,q.$1(A.c([d0.$2("parties",d7.h(0,b4)),p.$1(a9)],u.m)))
break A}if("animal.save"===d6){d2=$.a?"\u09aa\u09b6\u09c1\u09b0 \u09a4\u09a5\u09cd\u09af":"Animal"
d3=d7.h(0,a2)
if(d3==null)d3=d7.h(0,"tag")
d2=new A.u("farm/ear-tag",d2,A.j(d3==null?"":d3))
break A}if("cow.heat"===d6){d2=new A.u(b5,$.a?"\u0997\u09b0\u09ae \u09a6\u09c7\u0996\u09be":"Heat seen",r)
break A}if("cow.serve"===d6){d2=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Service"
d2=new A.u("farm/semen-straw",d2,q.$1(A.c([r,A.A(d7.h(0,"sire")),p.$1("cost_p")],u.m)))
break A}if("cow.check"===d6){d2=$.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
s=new A.u(b6,d2,q.$1(A.c([r,A.p9(A.r(["kind","check","result",d7.h(0,"result")],t,s)).c],u.m)))
d2=s
break A}if("cow.lost"===d6){d2=$.a?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
d2=new A.u(b7,d2,A.A(d7.h(0,b0)))
break A}if("cow.calve"===d6){d2=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calving"
d3=u.g
t=d3.a(d7.h(0,"young"))
t=A.w(A.y(J.a6(t==null?B.h:t)),l)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be"
d3=d3.a(d7.h(0,"young"))
d3=""+J.a6(d3==null?B.h:d3)+" born"
d2=new A.u(b8,d2,q.$1(A.c([r,$.a?t:d3],u.m)))
break A}if("cow.placenta"===d6){d2=new A.u(b8,$.a?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Afterbirth is out",l)
break A}if("cow.dry"===d6){d2=new A.u(a7,$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",r)
break A}if("cow.udder"===d6){d2=new A.u("farm/drinker",$.a?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test",r)
break A}if("calf.care"===d6){d2=new A.u(b8,$.a?"\u09ac\u09be\u099b\u09c1\u09b0\u09c7\u09b0 \u09af\u09a4\u09cd\u09a8":"Care of the calf",r)
break A}if("calf.wean"===d6){d2=new A.u(b8,$.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",r)
break A}if("animal.weigh"===d6){d2=$.a?"\u09aa\u09b6\u09c1\u09b0 \u0993\u099c\u09a8":"Animal weighed"
d3=A.c([r],u.m)
if(A.a0(d7.h(0,a4)))d3.push(A.a2(d1.$1(a4)))
if(A.a0(d7.h(0,b9))){t="\u09ac\u09c1\u0995\u09c7\u09b0 \u09ac\u09c7\u09a1\u09bc "+A.w(A.y(d1.$1(b9)),l)+" \u09b8\u09c7\u09ae\u09bf"
s="girth "+A.j(d1.$1(b9))+" cm"
d3.push($.a?t:s)}d2=new A.u(f,d2,q.$1(d3))
break A}if("animal.score"===d6){d2=$.a?"\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Body condition"
d2=new A.u(b5,d2,q.$1(A.c([r,A.W(d1.$1("score_x100"),2,l)],u.m)))
break A}if("animal.group"===d6){d2=$.a?"\u09a6\u09b2 \u09ac\u09a6\u09b2":"Group changed"
d3=u.g
t=d3.a(d7.h(0,c0))
t=A.w(A.y(J.a6(t==null?B.h:t)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
d3=d3.a(d7.h(0,c0))
d3=""+J.a6(d3==null?B.h:d3)+" animals"
d3=A.c([$.a?t:d3],u.m)
if(typeof d7.h(0,c1)=="string")d3.push(A.ed(A.f(d7.h(0,c1))))
d2=new A.u(b5,d2,q.$1(d3))
break A}if("animal.target"===d6){d2=$.a?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be\u09b0 \u09b2\u0995\u09cd\u09b7\u09cd\u09af":"Fattening target"
d3=A.c([A.A(d7.h(0,"lot"))],u.m)
if(A.a0(d7.h(0,c2)))d3.push(A.a2(d1.$1(c2)))
d2=new A.u("farm/bull",d2,q.$1(d3))
break A}if("animal.sell"===d6){d2=$.a?"\u09aa\u09b6\u09c1 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Animal sold"
d2=new A.u(a3,d2,q.$1(A.c([r,p.$1(a5)],u.m)))
break A}if("animal.gone"===d6){if(J.n(d7.h(0,"way"),"stolen"))d2=$.a?"\u09aa\u09b6\u09c1 \u099a\u09c1\u09b0\u09bf":"Animal stolen"
else d2=$.a?"\u09aa\u09b6\u09c1 \u09ae\u09be\u09b0\u09be \u0997\u09c7\u099b\u09c7":"Animal died"
d2=new A.u(b7,d2,q.$1(A.c([r,A.A(d7.h(0,"reason"))],u.m)))
break A}if("herd.feed"===d6){d3=$.a?"\u0997\u09cb\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af":"Feed of the herd"
t=A.c([],u.m)
if(typeof d7.h(0,c1)=="string")t.push(A.ed(A.f(d7.h(0,c1))))
s=u.g
o=s.a(d7.h(0,c0))
o=A.w(A.y(J.a6(o==null?B.h:o)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
n=s.a(d7.h(0,c0))
n=""+J.a6(n==null?B.h:n)+" animals"
t.push($.a?o:n)
s=s.a(d7.h(0,"feed"))
d2=J.J(s==null?B.h:s,d2)
s=d2.$ti
d2=new A.l(d2,d2.gk(0),s.i("l<h.E>"))
o=u.t
s=s.i("h.E")
while(d2.j()){n=d2.d
n=A.c([A.e((n==null?s.a(n):n).h(0,"g"))],o)
m=A.c([10],o)
m=A.cp(A.C(A.m(n),A.m(m)),2)
n=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
t.push(m+" "+n)}d2=new A.u(b3,d3,q.$1(t))
break A}if("milk.test"===d6){d2=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ae\u09be\u09a8":"Milk quality"
if(J.n(d7.h(0,"source"),"centre"))d3=$.a?"\u09b8\u0982\u0997\u09cd\u09b0\u09b9 \u0995\u09c7\u09a8\u09cd\u09a6\u09cd\u09b0\u09c7\u09b0 \u09b0\u09b8\u09bf\u09a6":"Receipt of the centre"
else d3=$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Own test"
d3=A.c([d3],u.m)
if(A.a0(d7.h(0,c4))){t="\u09ab\u09cd\u09af\u09be\u099f "+A.W(d1.$1(c4),2,l)+"%"
s="fat "+A.W(d1.$1(c4),2,l)+"%"
d3.push($.a?t:s)}d2=new A.u(c3,d2,q.$1(d3))
break A}if("share.add"===d6){d2=new A.u(c5,$.a?"\u09b2\u09bf\u0982\u0995 \u09ac\u09be\u09a8\u09be\u09a8\u09cb":"Link made",r)
break A}if("share.end"===d6){d2=new A.u(c5,$.a?"\u09b2\u09bf\u0982\u0995 \u09ac\u09a8\u09cd\u09a7":"Link ended",l)
break A}if("vet.link"===d6||"vet.end"===d6){if(d6==="vet.link")d2=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09b2\u09bf\u0999\u09cd\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Link given to a vet"
else d2=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09b2\u09bf\u0999\u09cd\u0995 \u09ac\u09a8\u09cd\u09a7":"Link of a vet ended"
d2=new A.u(b6,d2,A.A(d7.h(0,a2)))
break A}if("grant.save"===d6||"grant.end"===d6||"grant.take"===d6){switch(d6){case"grant.save":d2=$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u09ac\u09be \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u0995\u09c7 \u09a6\u09c7\u0996\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"A dealer or a company may look"
break
case"grant.end":d2=$.a?"\u0996\u09be\u09ae\u09be\u09b0 \u09a6\u09c7\u0996\u09be \u09ac\u09a8\u09cd\u09a7":"May no longer look"
break
default:d2=$.a?"\u09a8\u09a4\u09c1\u09a8 \u0996\u09be\u09ae\u09be\u09b0 \u09af\u09cb\u0997 \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"A farm was added"
break}d2=new A.u("ui/eye",d2,d0.$2("parties",d7.h(0,b4)))
break A}if("support.open"===d6||"support.end"===d6||"support.look"===d6){switch(d6){case"support.open":d2=$.a?"\u09b8\u09be\u09aa\u09cb\u09b0\u09cd\u099f\u0995\u09c7 \u09e8\u09ea \u0998\u09a3\u09cd\u099f\u09be \u09a6\u09c7\u0996\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Support may look for 24 hours"
break
case"support.end":d2=$.a?"\u09b8\u09be\u09aa\u09cb\u09b0\u09cd\u099f\u09c7\u09b0 \u09a6\u09c7\u0996\u09be \u09ac\u09a8\u09cd\u09a7":"Support may no longer look"
break
default:d2=$.a?"\u09b8\u09be\u09aa\u09cb\u09b0\u09cd\u099f \u0996\u09be\u09ae\u09be\u09b0\u099f\u09bf \u09a6\u09c7\u0996\u09c7\u099b\u09c7":"Support looked at the farm"
break}d2=new A.u("ui/question",d2,l)
break A}if("message.send"===d6){d2=$.a?"\u09ac\u09be\u0995\u09bf \u09ae\u09a8\u09c7 \u0995\u09b0\u09be\u09a8\u09cb":"Reminder of a debt"
d3=A.j(d7.h(0,"channel"))==="sms"?"SMS":"WhatsApp"
switch(d7.h(0,c6)){case"sent":t=$.a?"\u09aa\u09be\u09a0\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"sent"
break
case"test":t=$.a?"\u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be, \u09af\u09be\u09af\u09bc\u09a8\u09bf":"a test, nothing went out"
break
default:t=$.a?"\u09af\u09be\u09af\u09bc\u09a8\u09bf":"did not go out"
break}t=new A.u(c5,d2,q.$1(A.c([d3,t],u.m)))
d2=t
break A}if("sensor.add"===d6||"sensor.end"===d6){if(d6==="sensor.add")d2=$.a?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09af\u09cb\u0997":"Device added"
else d2=$.a?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09ac\u09a8\u09cd\u09a7":"Device ended"
d2=new A.u("ui/thermometer-simple",d2,A.A(d7.h(0,a2)))
break A}if("treatment.save"===d6){d2=$.a?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
d2=new A.u("farm/syringe",d2,q.$1(A.c([r,A.A(d7.h(0,"medicine"))],u.m)))
break A}if("unit.save"===d6){d2=$.a?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0997\u09cb\u09af\u09bc\u09be\u09b2":"Shed or barn"
d2=new A.u(c7,d2,A.A(d7.h(0,a2)))
break A}if("unit.state"===d6){d2=$.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"State of a shed"
d2=new A.u(c7,d2,q.$1(A.c([d0.$2("units",d7.h(0,"id")),A.pN(A.j(d7.h(0,c6)))],u.m)))
break A}if("item.save"===d6){d2=$.a?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing in store"
d2=new A.u(b3,d2,A.A(d7.h(0,a2)))
break A}if("party.save"===d6){d2=$.a?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
d2=new A.u("ui/handshake",d2,A.A(d7.h(0,a2)))
break A}if("farm.save"===d6){d2=$.a?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c7\u099f\u09bf\u0982":"Settings of the farm"
d2=new A.u("ui/gear-six",d2,A.A(d7.h(0,a2)))
break A}if("task.save"===d6){d2=$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u0995\u09be\u099c":"Own task"
d2=new A.u(c,d2,A.A(d7.h(0,"title")))
break A}if("task.mark"===d6){if(J.n(d7.h(0,c6),"done"))d2=$.a?"\u0995\u09be\u099c \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Task done"
else d2=$.a?"\u0995\u09be\u099c \u09aa\u09b0\u09c7 \u09b0\u09be\u0996\u09be":"Task put off"
d2=new A.u(c8,d2,typeof d7.h(0,"due_on")=="string"?A.N(A.f(d7.h(0,"due_on"))):l)
break A}if("task.end"===d6){d2=new A.u(c,$.a?"\u0995\u09be\u099c \u09ac\u09be\u09a6":"Task ended",l)
break A}if("file.add"===d6){d2=J.n(d7.h(0,b),"voice")?"ui/microphone":"ui/camera"
if(J.n(d7.h(0,b),"voice"))d3=$.a?"\u0995\u09a5\u09be\u09b0 \u09a8\u09cb\u099f":"Spoken note"
else d3=$.a?"\u099b\u09ac\u09bf":"Photo"
d3=new A.u(d2,d3,r)
d2=d3
break A}if("file.remove"===d6){d2=new A.u("ui/trash",$.a?"\u099b\u09ac\u09bf \u09ac\u09be \u0995\u09a5\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Photo or note taken away",l)
break A}if("person.save"===d6){d2=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a4\u09a5\u09cd\u09af":"Person"
d2=new A.u(c9,d2,A.A(d7.h(0,a2)))
break A}if("person.stop"===d6){d2=new A.u(c9,$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09aa\u09cd\u09b0\u09ac\u09c7\u09b6 \u09ac\u09a8\u09cd\u09a7":"Access ended",l)
break A}if("person.pin"===d6){d2=new A.u(a6,$.a?"\u09a8\u09a4\u09c1\u09a8 PIN":"New PIN",l)
break A}if("phone.remove"===d6){d2=new A.u("ui/device-mobile",$.a?"\u09ab\u09cb\u09a8 \u09ac\u09be\u09a6":"Phone removed",l)
break A}if("review.decide"===d6){d2=new A.u("ui/check",$.a?"\u09b8\u09bf\u09a6\u09cd\u09a7\u09be\u09a8\u09cd\u09a4":"Decision",l)
break A}if("entry.correct"===d6){d2=$.a?"\u09ad\u09c1\u09b2 \u09a0\u09bf\u0995 \u0995\u09b0\u09be":"Correction"
d2=new A.u("ui/pencil-simple-line",d2,A.A(d7.h(0,"reason")))
break A}if("record.end"===d6){d2=$.a?"\u09b6\u09c7\u09b7 \u0995\u09b0\u09be":"Closed"
d2=new A.u(c8,d2,A.A(d7.h(0,b0)))
break A}if("vaccine.start"===d6){d2=new A.u(c3,$.a?"\u099f\u09bf\u0995\u09be\u09b0 \u09b8\u09c2\u099a\u09bf \u09ac\u09b8\u09be\u09a8\u09cb":"Vaccine plan put on",r)
break A}if("milk.round"===d6){d2=$.a?"\u09ac\u09be\u09a1\u09bc\u09bf \u09ac\u09be\u09a1\u09bc\u09bf \u09a6\u09c1\u09a7":"Milk round"
d3=u.g
t=d3.a(d7.h(0,"lines"))
t=A.w(A.y(J.a6(t==null?B.h:t)),l)+"\u099f\u09bf \u09ac\u09be\u09a1\u09bc\u09bf"
d3=d3.a(d7.h(0,"lines"))
d3=""+J.a6(d3==null?B.h:d3)+" houses"
d2=new A.u(a7,d2,$.a?t:d3)
break A}d2=$.bL().I(d6)
if(d2){d2=new A.h4(d5,d6,q,r,d0,d7,p).$0()
break A}d2=new A.u(k,$.a?"\u09b2\u09c7\u0996\u09be":"Entry",r)
break A}return d2},
nM(a){var t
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
tB(a){var t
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
break A}if("cash"===a||"bkash"===a||"nagad"===a||"bank"===a){t=A.eo(a)
break A}t=A.nM(a)
break A}return t},
eo(a){var t
switch(a){case"cash":t=$.a?"\u09b9\u09be\u09a4\u09c7 \u09a8\u0997\u09a6":"Cash in hand"
break
case"bkash":t=$.a?"\u09ac\u09bf\u0995\u09be\u09b6":"bKash"
break
case"nagad":t=$.a?"\u09a8\u0997\u09a6 \u09ae\u09cb\u09ac\u09be\u0987\u09b2":"Nagad mobile"
break
default:t=$.a?"\u09ac\u09cd\u09af\u09be\u0982\u0995":"Bank"
break}return t},
pN(a){var t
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
ka(a){var t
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
uf(a){var t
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
r5(a){var t
switch(a){case"eggs":t=$.a?"\u09a1\u09bf\u09ae":"Eggs"
break
case"milk":t=$.a?"\u09a6\u09c1\u09a7":"Milk"
break
case"beef":t=$.a?"\u0997\u09b0\u09c1, \u099c\u09c0\u09ac\u09a8\u09cd\u09a4":"Cattle, live"
break
default:t=A.nJ(a)
break}return t},
r4(a){var t
switch(a){case"eggs":t=$.a?"\u09aa\u09cd\u09b0\u09a4\u09bf\u099f\u09bf":"each"
break
case"milk":t=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"a litre"
break
default:t=$.a?"\u0995\u09c7\u099c\u09bf":"a kg"
break}return t},
tW(a,b,c){var t,s=null,r="\u098f\u0987 \u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c0\u09ae\u09be\u09af\u09bc \u0986\u09b0 ",q="There is room for ",p=u.Y.a(a.h(0,"room")),o=A.o(p==null?s:p.h(0,b))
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
h9:function h9(a){this.a=a},
ha:function ha(a){this.a=a},
h8:function h8(a){this.a=a},
h5:function h5(){},
h6:function h6(){},
h7:function h7(a,b){this.a=a
this.b=b},
h3:function h3(){},
h4:function h4(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
aE(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
nV(a,b){var t=u.f
return A.aE(t.b(a.h(0,"books"))?t.a(a.h(0,"books")).h(0,b):null)},
bE(a,b,c){var t=A.aE(a.h(0,b)),s=t.$ti
return A.aA(new A.D(t,s.i("z(h.E)").a(new A.jU(c)),s.i("D<h.E>")),u.P)},
aD(a,b){return J.bM(u.j.a(u.P.a(a.h(0,"me")).h(0,"can")),b)},
uc(a){var t
switch(a){case"health":t=$.a?"\u09b8\u09cd\u09ac\u09be\u09b8\u09cd\u09a5\u09cd\u09af":"Health"
break
case"safety":t=$.a?"\u099c\u09c8\u09ac \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u0993 \u0998\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Biosecurity and the houses"
break
case"store":t=$.a?"\u0996\u09be\u09a6\u09cd\u09af \u0993 \u09ae\u099c\u09c1\u09a6":"Feed and store"
break
case"clients":t=$.a?"\u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8 \u0993 \u09a4\u09cb\u09b2\u09be":"Visits and liftings"
break
default:t=$.a?"\u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be \u0993 \u09b8\u09ae\u09cd\u09aa\u09a6":"Debts and assets"
break}return t},
pL(a){var t,s
switch(a){case"vaccines":t=$.a
s=t?"\u099f\u09bf\u0995\u09be":"Vaccines"
s=new A.a_([t?"\u0995\u09ac\u09c7 \u0995\u09c0 \u09a6\u09bf\u09a4\u09c7 \u09b9\u09ac\u09c7, \u0995\u09c0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"What is due and what was given","farm/vial",s,"vaccine.save"])
t=s
break
case"medicines":t=$.a
s=t?"\u0993\u09b7\u09c1\u09a7":"Medicines"
s=new A.a_([t?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7\u09c7\u09b0 \u09a6\u09bf\u09a8":"Treatments and the days without sale","farm/syringe",s,"treatment.save"])
t=s
break
case"sick":t=$.a
s=t?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5\u09a4\u09be":"Illness"
s=new A.a_([t?"\u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09bf\u0996\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09aa\u09be\u09a0\u09be\u09a8":"Write what you see and send it to the vet","ui/stethoscope",s,"sick.save"])
t=s
break
case"inquiry":t=$.a
s=t?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09a4\u09a6\u09a8\u09cd\u09a4":"Why they died"
s=new A.a_([t?"\u09a8\u09ae\u09c1\u09a8\u09be \u0993 \u09b2\u09cd\u09af\u09be\u09ac\u09c7\u09b0 \u09ab\u09b2":"Samples and results","ui/magnifying-glass",s,"inquiry.save"])
t=s
break
case"advice":t=$.a
s=t?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6":"Advice of the vet"
s=new A.a_([t?"\u0995\u09c0 \u0995\u09b0\u09a4\u09c7 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"What to do","ui/note-pencil",s,"advice.save"])
t=s
break
case"isolate":t=$.a
s=t?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be":"Kept apart"
s=new A.a_([t?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be \u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09aa\u09b6\u09c1\u09b0 \u09a6\u09bf\u09a8 \u0997\u09a3\u09a8\u09be":"Days for the new and the sick","ui/lock-key",s,"isolate.save"])
t=s
break
case"care":t=$.a
s=t?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995 \u0993 \u0996\u09c1\u09b0":"Worms and hooves"
s=new A.a_([t?"\u09a6\u09b2 \u09ac\u09c7\u0981\u09a7\u09c7 \u098f\u0995\u09ac\u09be\u09b0\u09c7":"A group at once","farm/cow",s,"herd.care"])
t=s
break
case"visitor":t=$.a
s=t?"\u09aa\u09cd\u09b0\u09ac\u09c7\u09b6\u09c7\u09b0 \u0996\u09be\u09a4\u09be":"Visitors"
s=new A.a_([t?"\u09ae\u09be\u09a8\u09c1\u09b7, \u0997\u09be\u09a1\u09bc\u09bf, \u09ac\u09be\u0987\u09b0\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"People, vehicles, things from outside","ui/users-three",s,"visitor.save"])
t=s
break
case"safety":t=$.a
s=t?"\u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be\u09b0 \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list"
s=new A.a_([t?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7 \u098f\u0995\u09ac\u09be\u09b0, \u09a8\u09ae\u09cd\u09ac\u09b0\u09b8\u09b9":"Once a week, with a mark","ui/list-checks",s,"safety.save"])
t=s
break
case"power":t=$.a
s=t?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u0993 \u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0":"Power and generator"
s=new A.a_([t?"\u0995\u09a4\u0995\u09cd\u09b7\u09a3 \u099b\u09bf\u09b2 \u09a8\u09be, \u09a1\u09bf\u099c\u09c7\u09b2 \u0995\u09a4":"How long it was gone, and the diesel","ui/lightning",s,"power.save"])
t=s
break
case"air":t=$.a
s=t?"\u0998\u09b0\u09c7\u09b0 \u09ac\u09be\u09a4\u09be\u09b8":"Air of the houses"
s=new A.a_([t?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be, \u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be":"Temperature, humidity, ammonia","ui/wind",s,"air.save"])
t=s
break
case"waste":t=$.a
s=t?"\u0997\u09cb\u09ac\u09b0, \u09b2\u09bf\u099f\u09be\u09b0 \u0993 \u09ae\u09c3\u09a4\u09a6\u09c7\u09b9":"Dung, litter, the dead"
s=new A.a_([t?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u0997\u09c7\u09b2":"Where it went","ui/recycle",s,"waste.save"])
t=s
break
case"stock":t=$.a
s=t?"\u09ae\u099c\u09c1\u09a6":"Store"
s=new A.a_([t?"\u0996\u09be\u09a6\u09cd\u09af, \u0993\u09b7\u09c1\u09a7, \u099f\u09bf\u0995\u09be \u0993 \u09ae\u09c7\u09af\u09bc\u09be\u09a6":"Feed, medicine, vaccines and their dates","farm/feed-sack",s,"item.save"])
t=s
break
case"recipe":t=$.a
s=t?"\u0996\u09be\u09a6\u09cd\u09af \u09ae\u09c7\u09b6\u09be\u09a8\u09cb":"Mixing feed"
s=new A.a_([t?"\u09b0\u09c7\u09b8\u09bf\u09aa\u09bf \u0993 \u0995\u09c7\u099c\u09bf\u09b0 \u0986\u09b8\u09b2 \u0996\u09b0\u099a":"Recipes and the real cost of a kilogram","ui/scales",s,"recipe.save"])
t=s
break
case"ration":t=$.a
s=t?"\u0997\u09b0\u09c1\u09b0 \u0996\u09be\u09a6\u09cd\u09af\u09a4\u09be\u09b2\u09bf\u0995\u09be":"Rations"
s=new A.a_([t?"\u0993\u099c\u09a8 \u0993 \u09a6\u09c1\u09a7 \u09a7\u09b0\u09c7 \u0995\u09be\u09b0 \u0995\u09a4\u099f\u09c1\u0995\u09c1":"By weight and milk","farm/hay",s,"ration.save"])
t=s
break
case"nutrient":t=$.a
s=t?"\u09aa\u09c1\u09b7\u09cd\u099f\u09bf\u09ae\u09be\u09a8":"Nutrients"
s=new A.a_([t?"\u0995\u09ae \u0996\u09b0\u099a\u09c7 \u09ae\u09bf\u09b6\u09cd\u09b0\u09a3 \u09ac\u09c7\u09b0 \u0995\u09b0\u09a4\u09c7 \u09b2\u09be\u0997\u09c7":"Needed to find the cheapest mix","ui/chart-line-up",s,"nutrient.save"])
t=s
break
case"order":t=$.a
s=t?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Orders"
s=new A.a_([t?"\u09aa\u09be\u09a0\u09be\u09a8, \u098f\u09b2\u09c7 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a8\u09bf\u09a8":"Send it, and compare when it comes","ui/truck",s,"order.save"])
t=s
break
case"plot":t=$.a
s=t?"\u0998\u09be\u09b8\u09c7\u09b0 \u099c\u09ae\u09bf":"Fields of grass"
s=new A.a_([t?"\u0995\u09be\u099f\u09be\u09b0 \u09a6\u09bf\u09a8 \u0993 \u09ab\u09b2\u09a8":"Days of cutting and yield","farm/grass",s,"plot.save"])
t=s
break
case"silage":t=$.a
s=t?"\u09b8\u09be\u0987\u09b2\u09c7\u099c":"Silage"
s=new A.a_([t?"\u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8":"When to open it","farm/silage",s,"silage.save"])
t=s
break
case"parties":t=$.a
s=t?"\u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be":"Debts"
s=new A.a_([t?"\u09a1\u09bf\u09b2\u09be\u09b0, \u0995\u09cd\u09b0\u09c7\u09a4\u09be, \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Dealers, buyers, companies","ui/handshake",s,"party.save"])
t=s
break
case"contract":t=$.a
s=t?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u099a\u09c1\u0995\u09cd\u09a4\u09bf":"Contracts"
s=new A.a_([t?"\u09aa\u09be\u09b2\u09a8 \u09ab\u09bf, \u09ac\u09cb\u09a8\u09be\u09b8, \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Fee, bonus, and comparing the account","ui/handshake",s,"contract.save"])
t=s
break
case"visit":t=$.a
s=t?"\u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8":"Visits"
s=new A.a_([t?"\u0995\u09cb\u09a8 \u0996\u09be\u09ae\u09be\u09b0\u09c7 \u0995\u09ac\u09c7, \u0995\u09c0 \u09a6\u09c7\u0996\u09be \u0993 \u09ac\u09b2\u09be \u09b9\u09b2\u09cb":"Which farm, when, what was seen and said","ui/note-pencil",s,"visit.save"])
t=s
break
case"lift":t=$.a
s=t?"\u09a4\u09cb\u09b2\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Liftings"
s=new A.a_([t?"\u0995\u09cb\u09a8 \u0996\u09be\u09ae\u09be\u09b0 \u09a5\u09c7\u0995\u09c7 \u0995\u09cb\u09a8 \u09a6\u09bf\u09a8 \u0995\u09a4":"From which farm, on which day, how many","ui/truck",s,"lift.save"])
t=s
break
case"customer":t=$.a
s=t?"\u09b0\u09cb\u099c\u0995\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"Houses with daily milk"
s=new A.a_([t?"\u098f\u0995\u09ac\u09be\u09b0\u09c7 \u09b8\u09ac \u09ac\u09be\u09a1\u09bc\u09bf\u09b0 \u09a6\u09c1\u09a7, \u09ae\u09be\u09b8 \u09b6\u09c7\u09b7\u09c7 \u09ac\u09bf\u09b2":"All houses at once, a bill each month","farm/milk-can",s,"customer.save"])
t=s
break
case"loan":t=$.a
s=t?"\u098b\u09a3 \u0993 \u0995\u09bf\u09b8\u09cd\u09a4\u09bf":"Loans"
s=new A.a_([t?"\u09ac\u09cd\u09af\u09be\u0982\u0995, NGO, \u09ac\u09cd\u09af\u0995\u09cd\u09a4\u09bf":"Banks, NGOs, people","ui/bank",s,"loan.save"])
t=s
break
case"machine":t=$.a
s=t?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0":"Machines and buildings"
s=new A.a_([t?"\u09a6\u09be\u09ae \u0993 \u09ae\u09be\u09b8\u09bf\u0995 \u0995\u09cd\u09b7\u09af\u09bc":"Price and monthly wear","farm/fan",s,"machine.save"])
t=s
break
case"partner":t=$.a
s=t?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0":"Partners"
s=new A.a_([t?"\u09ae\u09c2\u09b2\u09a7\u09a8, \u09b2\u09be\u09ad\u09c7\u09b0 \u09ad\u09be\u0997, \u09a4\u09cb\u09b2\u09be":"Capital, share, taken out","ui/users-three",s,"partner.save"])
t=s
break
case"statement":t=$.a
s=t?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Compare with the dealer"
s=new A.a_([t?"\u09b2\u09be\u0987\u09a8 \u09a7\u09b0\u09c7 \u0985\u09ae\u09bf\u09b2":"Differences line by line","ui/receipt",s,"statement.save"])
t=s
break
default:t=$.a
s=t?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae \u0993 \u09a8\u09bf\u099c\u09c7\u09b0 \u0996\u09be\u0993\u09af\u09bc\u09be":"Family work and own use"
s=new A.a_([t?"\u09b2\u09be\u09ad \u09a6\u09c1\u0987\u09ad\u09be\u09ac\u09c7 \u09a6\u09c7\u0996\u09a4\u09c7":"To see the profit both ways","ui/house-line",s,"own.save"])
t=s
break}return t},
pK(a){var t,s,r="temp_c10",q=null,p="humid",o="ammonia_x10",n=A.c([],u.s)
if(a.h(0,r)!=null)n.push(A.W(A.e(a.h(0,r)),1,q)+"\xb0C")
if(a.h(0,p)!=null){t="\u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be "+A.w(A.y(A.e(a.h(0,p))),q)+"%"
s="humidity "+A.j(a.h(0,p))+"%"
n.push($.a?t:s)}if(a.h(0,o)!=null){t="\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be "+A.W(A.e(a.h(0,o)),1,q)+" ppm"
s="ammonia "+A.W(A.e(a.h(0,o)),1,q)+" ppm"
n.push($.a?t:s)}return n},
u4(a,b){var t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(J.bM(t==null?B.h:t,"desk"))A:{if("visit"===b){t=!0
break A}if("lift"===b){t=A.aD(a,"lift")
break A}if("parties"===b||"statement"===b){t=A.aD(a,"see.debts")
break A}if("loan"===b||"machine"===b){t=A.aD(a,"see.money")
break A}if("partner"===b){t=A.aD(a,"farm.manage")
break A}t=!1
break A}else t=A.u3(a,b)
return t},
u3(a,b){var t,s,r="see.money",q="see.health"
A:{t=!1
if("visit"===b||"lift"===b)break A
if("contract"===b){if(A.aD(a,r)||A.aD(a,"buy")){t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(t==null)t=B.h
t=J.ni(t,B.R.gao(B.R))}break A}if("vaccines"===b){t=a.h(0,"vaccinations")!=null
break A}if("medicines"===b){t=A.aD(a,q)
break A}if("care"===b||"ration"===b){s=A.aE(a.h(0,"animals"))
if(!s.gE(s))t=b==="ration"||A.aD(a,"look")
break A}if("sick"===b||"inquiry"===b||"advice"===b){t=A.aD(a,q)||A.aD(a,"look")
break A}if("stock"===b||"order"===b||"recipe"===b||"nutrient"===b){t=A.aD(a,"buy")
break A}if("parties"===b||"statement"===b){t=A.aD(a,"see.debts")
break A}if("customer"===b){t=A.aD(a,"sell")&&A.pJ(a)
break A}if("loan"===b||"machine"===b||"own"===b){t=A.aD(a,r)
break A}if("partner"===b){t=A.aD(a,"farm.manage")
break A}if("plot"===b||"silage"===b){t=A.pJ(a)
break A}t=!0
break A}return t},
pJ(a){var t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(t==null)t=B.h
return J.ni(t,B.T.gao(B.T))},
ud(a){var t,s,r,q,p=A.c([],u.gQ)
for(t=B.eX.gP(),t=t.gp(t);t.j();){s=t.gm()
r=s.a
s=J.ou(s.b,new A.k2(a))
q=A.X(s,s.$ti.i("q.E"))
s=q.length
if(s!==0)p.push(new A.du(q,r))}return p},
jQ(a,b){var t=b.h(0,"batch_id")
if(t==null)t=b.h(0,"animal_id")
t=A.nY(a,A.r(["about",t==null?b.h(0,"unit_id"):t],u.N,u.z))
if(t==null){t=A.bE(a,"parties",b.h(0,"party_id"))
t=A.A(t==null?null:t.h(0,"name"))}return t},
nT(a){var t=u.B
return new A.D(new A.b1(a,t),t.i("z(q.E)").a(new A.jT()),t.i("D<q.E>")).J(0,", ")},
u9(d5,d6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a="on",a0=null,a1="what",a2="told",a3="generator_min",a4="diesel_ml",a5="temp_low",a6="temp_high",a7="g",a8="count",a9="result",b0="sent_on",b1="advice",b2="name",b3="area_x100",b4="opened_on",b5="lines",b6="items",b7="item_id",b8="am_ml",b9="pm_ml",c0="price_p",c1="fee_p",c2="amount_p",c3="avg_g",c4="dead",c5="interest_p",c6=A.f(d6.h(0,"kind")),c7=A.f(d5.h(0,"today")),c8=A.am(A.f(d6.h(0,a)),c7),c9=A.jQ(d5,d6),d0=A.pL(c6).a[1],d1=A.A(d6.h(0,"until")),d2=new A.jZ(d6),d3=new A.jY(d0),d4=new A.jX(d6)
switch(c6){case"visitor":t=A.j(d6.h(0,"who"))
s=A.c([A.bx("visitor",A.j(d6.h(0,a1))),c9,A.A(d6.h(0,"why"))],u.m)
if(J.n(d6.h(0,"other_farm"),!0))s.push($.a?"\u0985\u09a8\u09cd\u09af \u0996\u09be\u09ae\u09be\u09b0 \u09a5\u09c7\u0995\u09c7":"came from another farm")
if(J.n(d6.h(0,"cleaned"),!1))s.push($.a?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09a8\u09bf":"not disinfected")
t=d3.$3(t,s,c8)
break
case"safety":t=A.w(A.y(A.e(d6.h(0,"of"))),a0)+"\u099f\u09bf\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 "+A.w(A.y(A.e(d6.h(0,"good"))),a0)+"\u099f\u09bf \u09a0\u09bf\u0995"
s=A.j(d6.h(0,"good"))+" of "+A.j(d6.h(0,"of"))+" in order"
t=$.a?t:s
s=A.c([],u.m)
for(r=u.f.a(d6.h(0,"checks")).gP(),r=r.gp(r);r.j();){q=r.gm()
if(!J.n(q.b,!0)){q=q.a
p="\u09a0\u09bf\u0995 \u09a8\u09c7\u0987: "+A.nw(A.j(q))
q="Not so: "+A.nw(A.j(q))
s.push($.a?p:q)}}t=d3.$3(t,s,c8)
break
case"isolate":t=c9==null?"":c9
s=A.bx("isolate",A.j(d6.h(0,"why")))
r=A.N(A.f(d6.h(0,a)))+" \u09a5\u09c7\u0995\u09c7"
q="since "+A.N(A.f(d6.h(0,a)))
s=A.c([s,$.a?r:q],u.m)
if(d1!=null){r=A.N(d1)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4"
q="until "+A.N(d1)
s.push($.a?r:q)}if(d6.h(0,a2)!=null){r="\u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.j(d6.h(0,a2))
q="told: "+A.j(d6.h(0,a2))
s.push($.a?r:q)}r=d4.$0()
if(r==null){r=A.f(d6.h(0,a))
r=A.a7(B.c.q(A.B(c7+"T00:00:00Z").N(A.B(r+"T00:00:00Z")).a,864e8))}r=d3.$3(t,s,r)
t=r
break
case"power":t=A.jS(A.e(d6.h(0,"minutes")))+" \u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u099b\u09bf\u09b2 \u09a8\u09be"
s="No power for "+A.jS(A.e(d6.h(0,"minutes")))
t=$.a?t:s
s=A.c([c9],u.m)
if(d6.h(0,a3)!=null){r="\u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0 "+A.jS(A.e(d6.h(0,a3)))
q="generator "+A.jS(A.e(d6.h(0,a3)))
s.push($.a?r:q)}if(d6.h(0,a4)!=null){r="\u09a1\u09bf\u099c\u09c7\u09b2 "+A.av(A.e(d6.h(0,a4)))
q="diesel "+A.av(A.e(d6.h(0,a4)))
s.push($.a?r:q)}t=d3.$3(t,s,c8)
break
case"air":t=c9==null?"":c9
s=A.X(A.pK(d6),u.T)
if(A.a0(d6.h(0,a5))&&!J.n(d6.h(0,a5),d6.h(0,a6))){r="\u09b8\u09be\u09b0\u09be \u09a6\u09bf\u09a8\u09c7 "+A.W(A.e(d6.h(0,a5)),1,a0)+" \u09a5\u09c7\u0995\u09c7 "+A.W(A.e(d6.h(0,a6)),1,a0)+"\xb0C"
q=A.W(A.e(d6.h(0,a5)),1,a0)+" to "+A.W(A.e(d6.h(0,a6)),1,a0)+"\xb0C that day"
s.push($.a?r:q)}s.push(A.A(d6.h(0,"sensor")))
t=d3.$3(t,s,c8)
break
case"waste":t=A.bx("waste",A.j(d6.h(0,a1)))
s=A.bx("way",A.j(d6.h(0,"way")))
r=A.c([c9],u.m)
if(d6.h(0,a7)!=null)r.push(A.a2(A.e(d6.h(0,a7))))
if(d6.h(0,a8)!=null){q=A.w(A.y(A.e(d6.h(0,a8))),a0)+"\u099f\u09bf"
p=A.j(d6.h(0,a8))
r.push($.a?q:p)}t=d3.$3(t+", "+s,r,c8)
break
case"sick":t=c9==null?"":c9
s=A.c([],u.m)
for(r=J.a5(u.j.a(d6.h(0,"signs")));r.j();)s.push(A.i8(A.j(r.gm())))
r=d4.$0()
t=d3.$3(t,s,r==null?c8:r)
break
case"inquiry":t=c9==null?"":c9
s=A.c([A.j(d6.h(0,"seen"))],u.m)
if(d6.h(0,a9)!=null){r="\u09ab\u09b2: "+A.j(d6.h(0,a9))
q="result: "+A.j(d6.h(0,a9))
s.push($.a?r:q)}else if(d6.h(0,b0)!=null){r="\u09a8\u09ae\u09c1\u09a8\u09be \u09aa\u09be\u09a0\u09be\u09a8\u09cb "+A.N(A.f(d6.h(0,b0)))+", \u09ab\u09b2 \u0986\u09b8\u09c7\u09a8\u09bf"
q="sample sent "+A.N(A.f(d6.h(0,b0)))+", no result yet"
s.push($.a?r:q)}r=d4.$0()
t=d3.$3(t,s,r==null?c8:r)
break
case"advice":t=A.j(d6.h(0,"text"))
s=A.c([A.A(d6.h(0,"by")),c9],u.m)
r=d4.$0()
t=d3.$3(t,s,r==null?c8:r)
break
case"plot":t=A.j(d6.h(0,b2))
s=A.c([A.A(d6.h(0,"crop"))],u.m)
if(d6.h(0,b3)!=null){r=A.dd(A.e(d6.h(0,b3)),2)+" \u09b6\u09a4\u0995"
q=A.dd(A.e(d6.h(0,b3)),2)+" decimals"
s.push($.a?r:q)}o=A.cO(A.aE(d6.h(0,"cuts")),u.P)
if(u.f.b(o)){r="\u09b6\u09c7\u09b7 \u0995\u09be\u099f\u09be\u09af\u09bc "+A.a2(A.e(o.h(0,a7)))
q="last cut "+A.a2(A.e(o.h(0,a7)))
s.push($.a?r:q)}t=d3.$3(t,s,d1==null?a0:A.am(d1,c7))
break
case"silage":t=A.j(d6.h(0,b2))
s=A.c([A.a2(A.e(d6.h(0,a7)))],u.m)
if(d6.h(0,b4)!=null){r=A.N(A.f(d6.h(0,b4)))+" \u0996\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7"
q="opened "+A.N(A.f(d6.h(0,b4)))
s.push($.a?r:q)}t=d3.$3(t,s,d6.h(0,b4)!=null||d1==null?a0:A.am(d1,c7))
break
case"ration":t=A.j(d6.h(0,b2))
s=A.c([A.bx("ration",A.j(d6.h(0,"for")))],u.m)
for(r=A.aE(d6.h(0,b5)),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),q=q.i("h.E");r.j();){p=r.d
s.push(A.f((p==null?q.a(p):p).h(0,b2)))}t=d3.$2(t,s)
break
case"recipe":t=A.j(d6.h(0,b2))
s=A.c([],u.m)
for(r=A.aE(d6.h(0,b5)),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),p=u.t,q=q.i("h.E");r.j();){n=r.d
if(n==null)n=q.a(n)
m=A.bE(d5,b6,n.h(0,b7))
m=m==null?a0:m.h(0,b2)
m=A.j(m==null?"":m)
n=A.c([A.e(n.h(0,a7))],p)
l=A.c([10],p)
l=A.cp(A.C(A.m(n),A.m(l)),2)
n=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
s.push(m+" "+(l+" "+n))}t=d3.$2(t,s)
break
case"nutrient":t=A.bE(d5,b6,d6.h(0,b7))
t=t==null?a0:t.h(0,b2)
t=A.j(t==null?"":t)
s=A.c([],u.m)
for(r=u.f,k=0;k<8;++k){j=B.n[k]
i=r.a(d6.h(0,"values")).h(0,j)
if(A.a0(i)){if(j==="energy")q=A.w(A.y(i),a0)
else{q=A.i7(j)
p=A.W(i,2,!1)
n=A.aT("\\.?0+$",!0)
q=q+" "+A.w(A.qA(p,n,"",0),a0)+"%"}s.push(q)}}t=d3.$2(t,s)
break
case"order":if(c9==null)t=$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Order"
else t=c9
s=A.c([],u.m)
for(r=A.aE(d6.h(0,b5)),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),q=q.i("h.E");r.j();){p=r.d
if(p==null)p=q.a(p)
s.push(A.j(p.h(0,b2))+" "+A.nv(A.bE(d5,b6,p.h(0,b7)),A.e(p.h(0,"qty"))))}if(A.nU(d6)>0){r=A.w(A.y(A.nU(d6)),a0)+"\u099f\u09bf \u0995\u09ae \u098f\u09b8\u09c7\u099b\u09c7"
q=""+A.nU(d6)+" came short"
s.push($.a?r:q)}r=d4.$0()
if(r==null)r=d1==null?c8:A.am(d1,c7)
r=d3.$3(t,s,r)
t=r
break
case"statement":t=c9==null?"":c9
s=A.w(A.y(J.a6(A.aE(d6.h(0,b5)).a)),a0)+"\u099f\u09bf \u09b2\u09be\u0987\u09a8"
r=""+J.a6(A.aE(d6.h(0,b5)).a)+" lines"
t=d3.$3(t,A.c([$.a?s:r],u.m),c8)
break
case"customer":t=c9==null?"":c9
s=A.c([],u.m)
if(!J.n(d6.h(0,b8),0)){r="\u09b8\u0995\u09be\u09b2\u09c7 "+A.av(A.e(d6.h(0,b8)))
q="morning "+A.av(A.e(d6.h(0,b8)))
s.push($.a?r:q)}if(!J.n(d6.h(0,b9),0)){r="\u09ac\u09bf\u0995\u09be\u09b2\u09c7 "+A.av(A.e(d6.h(0,b9)))
q="evening "+A.av(A.e(d6.h(0,b9)))
s.push($.a?r:q)}r=d4.$0()
t=d3.$3(t,s,r==null?d2.$1(c0):r)
break
case"contract":t=c9==null?"":c9
s=A.bE(d5,"parties",d6.h(0,"party_id"))
s=A.c([A.A(s==null?a0:s.h(0,b2))],u.m)
if(A.a0(d6.h(0,c1))){r="\u0995\u09c7\u099c\u09bf\u09a4\u09c7 "+A.j(d2.$1(c1))
q=A.j(d2.$1(c1))+" a kg"
s.push($.a?r:q)}for(r=A.aE(d6.h(0,"steps")),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<h.E>")),q=q.i("h.E");r.j();){p=r.d
if(p==null)p=q.a(p)
h=J.n(p.h(0,a1),"fcr")
n=A.e(p.h(0,"at"))
g=A.W(n,h?2:1,a0)
f=A.S(A.e(p.h(0,"p")),a0,!0)
if(h)e="FCR "+g
else{n="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 "+g+"%"
m="deaths "+g+"%"
e=$.a?n:m}if(J.n(p.h(0,"way"),"under")){p=e+"-\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09b9\u09b2\u09c7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 "+f+" \u09ac\u09cb\u09a8\u09be\u09b8"
n="under "+e+" a bonus of "+f+" a kg"
p=$.a?p:n}else{p=e+"-\u098f\u09b0 \u09ac\u09c7\u09b6\u09bf \u09b9\u09b2\u09c7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 "+f+" \u0995\u09be\u099f\u09be"
n="over "+e+" a cut of "+f+" a kg"
p=$.a?p:n}s.push(p)}if(A.fN(d6)>0){r="\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af "+A.a2(A.fN(d6))
q="feed of the company "+A.a2(A.fN(d6))
s.push($.a?r:q)}if(J.n(d6.h(0,"open"),!0)&&A.fP(d5,d6)!=null)s.push($.a?"\u09aa\u09be\u0993\u09a8\u09be \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995":"an estimate until now")
d=d6.h(0,"settled")
if(d==null)d=A.fP(d5,d6)
A:{if(u.f.b(d)){r=A.S(A.e(d.h(0,c2)),a0,!0)
break A}r=a0
break A}r=d3.$3(t,s,r)
t=r
break
case"visit":t=A.pI(d5,d6)
s=A.c([A.A(d6.h(0,"flock"))],u.m)
if(A.a0(d6.h(0,c3))){r="\u0993\u099c\u09a8 "+A.a2(A.e(d6.h(0,c3)))
q="weight "+A.a2(A.e(d6.h(0,c3)))
s.push($.a?r:q)}if(A.a0(d6.h(0,c4))){r="\u09ae\u09c3\u09a4 "+A.w(A.y(A.e(d6.h(0,c4))),a0)
q=A.j(d6.h(0,c4))+" dead"
s.push($.a?r:q)}s.push(A.A(d6.h(0,"seen")))
if(d6.h(0,b1)!=null){r="\u09ac\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.j(d6.h(0,b1))
q="told: "+A.j(d6.h(0,b1))
s.push($.a?r:q)}if(d1!=null&&J.n(d6.h(0,"open"),!0)){r="\u0986\u09ac\u09be\u09b0 \u09af\u09be\u09ac\u09c7\u09a8 "+A.am(d1,c7)
q="next visit "+A.am(d1,c7)
s.push($.a?r:q)}t=d3.$3(t,s,c8)
break
case"lift":t=A.pI(d5,d6)
s=A.A(d6.h(0,"flock"))
r=A.w(A.y(A.e(d6.h(0,"birds"))),a0)+"\u099f\u09bf"
q=A.w(A.y(A.e(d6.h(0,"birds"))),a0)+" birds"
s=A.c([s,$.a?r:q],u.m)
if(A.a0(d6.h(0,a7)))s.push(A.a2(A.e(d6.h(0,a7))))
s.push(A.A(d6.h(0,"vehicle")))
s.push(A.A(d6.h(0,"buyer")))
r=d4.$0()
if(r==null)r=d1==null?c8:A.am(d1,c7)
r=d3.$3(t,s,r)
t=r
break
case"own":t=d3.$3(A.bx("own",A.j(d6.h(0,a1))),A.c([c8,c9,A.A(d6.h(0,"note"))],u.m),d2.$1(c2))
break
case"loan":t=c9==null?"":c9
s="\u09ae\u09cb\u099f "+A.j(d2.$1(c2))
r="of "+A.j(d2.$1(c2))
s=A.c([$.a?s:r],u.m)
r=A.o(d6.h(0,c5))
if((r==null?0:r)>0){r="\u09b8\u09c1\u09a6 \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8 "+A.j(d2.$1(c5))
q="interest paid "+A.j(d2.$1(c5))
s.push($.a?r:q)}c=A.u2(d6)
if(u.G.b(c)){b=c.a
f=c.b
r="\u09aa\u09b0\u09c7\u09b0 \u0995\u09bf\u09b8\u09cd\u09a4\u09bf "+A.N(b)+", "+A.S(f,a0,!0)
q="next "+A.N(b)+", "+A.S(f,a0,!0)
s.push($.a?r:q)}r=d4.$0()
if(r==null){r="\u09ac\u09be\u0995\u09bf "+A.S(A.e(d6.h(0,c2))-A.e(d6.h(0,"paid_p")),a0,!0)
q=A.S(A.e(d6.h(0,c2))-A.e(d6.h(0,"paid_p")),a0,!0)+" open"
r=$.a?r:q}r=d3.$3(t,s,r)
t=r
break
case"machine":t=A.j(d6.h(0,b2))
s=A.bx("machine",A.j(d6.h(0,a1)))
r=A.e(d6.h(0,c0))
q=A.o(d6.h(0,"end_p"))
if(q==null)q=0
p=u.t
q=A.c([r-q],p)
r=A.c([A.e(d6.h(0,"months"))],p)
r="\u09ae\u09be\u09b8\u09c7 \u0995\u09cd\u09b7\u09af\u09bc "+A.S(A.C(A.m(q),A.m(r)),a0,!0)
q=A.e(d6.h(0,c0))
n=A.o(d6.h(0,"end_p"))
q=A.c([q-(n==null?0:n)],p)
p=A.c([A.e(d6.h(0,"months"))],p)
p="wears "+A.S(A.C(A.m(q),A.m(p)),a0,!0)+" a month"
t=d3.$3(t,A.c([s,c9,$.a?r:p],u.m),d2.$1(c0))
break
case"partner":t=A.j(d6.h(0,b2))
s="\u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8 "+A.j(d2.$1("in_p"))
r="put in "+A.j(d2.$1("in_p"))
s=$.a?s:r
r="\u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8 "+A.j(d2.$1("out_p"))
q="took out "+A.j(d2.$1("out_p"))
t=d3.$3(t,A.c([s,$.a?r:q],u.m),A.dd(A.e(d6.h(0,"share_x100")),2)+"%")
break
default:t=d6.h(0,b2)
t=d3.$3(A.j(t==null?"":t),A.c([c9],u.m),c8)
break}return t},
pI(a,b){var t=A.rC(a,b.h(0,"grant_id"))
t=A.A(t==null?null:t.h(0,"name"))
if(t==null)t=$.a?"\u098f\u0996\u09a8 \u09a6\u09c7\u0996\u09be\u09b0 \u0985\u09a8\u09c1\u09ae\u09a4\u09bf \u09a8\u09c7\u0987":"No longer open to you"
return t},
jS(a){var t,s,r,q,p
if(a<60){t=A.w(A.y(a),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
s=""+a+" minutes"
t=$.a?t:s}else{t=B.c.q(a,60)
s=A.w(A.y(t),null)
r=B.c.C(a,60)
q=r===0
p=q?"":" "+A.w(A.y(r),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
p=s+" \u0998\u09a3\u09cd\u099f\u09be"+p
s=q?"":" "+r+" min"
s=""+t+" h"+s
t=$.a?p:s}return t},
nU(a){var t=A.aE(a.h(0,"lines")),s=t.$ti
return new A.D(t,s.i("z(h.E)").a(new A.jV()),s.i("D<h.E>")).gk(0)},
u2(a){var t,s,r,q=A.e(a.h(0,"paid_p"))+A.e(a.h(0,"interest_p")),p=A.X(A.aE(a.h(0,"dues")),u.P)
B.a.K(p,new A.jR())
t=p.length
s=0
for(;s<p.length;p.length===t||(0,A.G)(p),++s){r=p[s]
q-=A.e(r.h(0,"p"))
if(q<0){p=A.f(r.h(0,"on"))
t=-q
return new A.v(p,t<A.e(r.h(0,"p"))?t:A.e(r.h(0,"p")))}}return null},
ub(a,b){var t,s,r,q,p,o,n,m,l,k,j,i="open",h="batch_id",g="animal_id",f=A.c([],u.g7),e=b.h(0,"kind")
A:{if("loan"===e&&J.n(b.h(0,i),!0)){t=$.a?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf \u09a6\u09bf\u09a8":"Pay an instalment"
t=A.c([new A.aV(["ui/coins",t,"loan.pay",A.r(["id",b.h(0,"id")],u.N,u.z)])],u.i)
break A}if("contract"===e&&J.n(b.h(0,i),!0)){t=new A.k0(b,a).$0()
break A}if("partner"===e){t=$.a?"\u099f\u09be\u0995\u09be \u09a6\u09bf\u09b2\u09c7\u09a8 \u09ac\u09be \u09a4\u09c1\u09b2\u09b2\u09c7\u09a8":"Put in or took out"
t=A.c([new A.aV(["ui/coins",t,"partner.move",A.r(["id",b.h(0,"id")],u.N,u.z)])],u.i)
break A}if("plot"===e){t=$.a?"\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"It was cut"
t=A.c([new A.aV(["farm/grass",t,"plot.cut",A.r(["id",b.h(0,"id")],u.N,u.z)])],u.i)
break A}if("recipe"===e){t=$.a?"\u098f\u0987 \u09b0\u09c7\u09b8\u09bf\u09aa\u09bf\u09a4\u09c7 \u09ae\u09c7\u09b6\u09be\u09a8":"Mix this"
s=b.h(0,"item_id")
r=b.h(0,"lines")
q=A.c([],u.t)
for(p=A.aE(b.h(0,"lines")),o=p.$ti,p=new A.l(p,p.gk(0),o.i("l<h.E>")),o=o.i("h.E");p.j();){n=p.d
q.push(A.e((n==null?o.a(n):n).h(0,"g")))}t=A.c([new A.aV(["farm/feed-sack",t,"feed.mix",A.r(["item_id",s,"lines",r,"made_g",B.a.D(q,0,new A.k1(),u.S)],u.N,u.z)])],u.i)
break A}if("sick"===e&&J.n(b.h(0,i),!0)){t=$.a?"\u0993\u09b7\u09c1\u09a7 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the medicine"
s=b.h(0,h)
if(s==null)s=b.h(0,g)
r=A.c([],u.s)
for(q=J.a5(u.j.a(b.h(0,"signs")));q.j();)r.push(A.i8(A.j(q.gm())))
q=u.N
p=u.z
r=A.r(["about",s,"reason",B.a.J(r,", ")],q,p)
s=$.a?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09c1\u09a8":"Keep apart"
o=b.h(0,h)
t=A.c([new A.aV(["farm/syringe",t,"treatment.save",r]),new A.aV(["ui/lock-key",s,"isolate.save",A.r(["about",o==null?b.h(0,g):o,"why","sick"],q,p)])],u.i)
break A}t=B.dY
break A}t=J.a5(t)
s=u.P
r=u.j
while(t.j()){q=t.gm().a
m=q[0]
l=q[1]
k=q[2]
j=q[3]
if(J.bM(r.a(s.a(a.h(0,"me")).h(0,"can")),$.bL().h(0,k).$1(a).b))f.push(new A.dK([j,m,k,l]))}return f},
u5(a,b){var t,s,r,q="feed_g",p=A.fP(a,b),o=A.M(u.N,u.z)
o.l(0,"id",b.h(0,"id"))
t=p!=null
if(t)for(s=0;s<5;++s){r=B.cH[s]
if(A.e(p.h(0,r))>0)o.l(0,r,p.h(0,r))}if(t&&A.e(p.h(0,q))>0)o.l(0,q,p.h(0,q))
return o},
u6(a,b){var t,s,r,q,p,o="kind",n="contract",m="batch_id",l="animal_id",k=A.j(b.h(0,o))
if(!B.hD.A(0,b.h(0,o)))k=J.n(b.h(0,o),n)&&!J.n(b.h(0,"open"),!0)||!A.nx(a,k+".save")
else k=!0
if(k)return null
k=u.N
t=A.M(k,u.z)
for(s=b.gP(),s=s.gp(s);s.j();){r=s.gm()
q=A.ty(["kind","on"],k)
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
p=r.a
if(!q.A(0,p))t.l(0,p,r.b)}if(!J.n(b.h(0,o),n)){k=b.h(0,m)
if(k==null)k=b.h(0,l)
if(k!=null)t.l(0,"about",k)}return t},
u8(a,b){var t,s,r,q,p,o,n,m,l=null,k="age_days",j="dead",i="since",h="count",g="water_ml",f=A.bE(a,"batches",b.h(0,"batch_id")),e=f==null,d=e?l:f.h(0,"figures")
u.Y.a(d)
t=A.f(a.h(0,"today"))
s=A.c([],u.X)
r=A.aE(e?l:f.h(0,"days"))
q=r.$ti
r=new A.l(r,r.gk(0),q.i("l<h.E>"))
q=q.i("h.E")
while(r.j()){e=r.d
if(e==null)e=q.a(e)
if(J.n(e.h(0,"written"),!0))s.push(e)}p=s.length===0?l:B.a.gac(s)
e=A.aE(a.h(0,"holds"))
s=e.$ti
r=s.i("z(h.E)").a(new A.jW(b))
q=A.j(u.f.a(a.h(0,"farm")).h(0,"name"))
o=A.jQ(a,b)
if(o==null)o=""
n=u.s
o=A.c([q+": "+o],n)
if(d!=null){q="\u09ac\u09af\u09bc\u09b8 "+A.a7(A.e(d.h(0,k)))+", \u0986\u099b\u09c7 "+A.w(A.y(A.e(d.h(0,"left"))),l)+"\u099f\u09bf, \u09ae\u09cb\u099f \u09ae\u09b0\u09c7\u099b\u09c7 "+A.w(A.y(A.e(d.h(0,j))),l)+"\u099f\u09bf"
d="Age "+A.a7(A.e(d.h(0,k)))+", "+A.w(A.y(A.e(d.h(0,"left"))),l)+" birds, "+A.w(A.y(A.e(d.h(0,j))),l)+" died so far"
o.push($.a?q:d)}d=$.a?"\u09af\u09be \u09a6\u09c7\u0996\u09be \u09af\u09be\u099a\u09cd\u099b\u09c7":"What is seen"
n=A.c([],n)
q=u.g.a(b.h(0,"signs"))
q=J.a5(q==null?B.h:q)
while(q.j())n.push(A.i8(A.j(q.gm())))
q=B.a.J(n,", ")
n=b.h(0,"seen")
o.push(d+": "+q+A.j(n==null?"":n))
if(b.h(0,i)!=null){d=A.N(A.f(b.h(0,i)))+" \u09a5\u09c7\u0995\u09c7"
q="Since "+A.N(A.f(b.h(0,i)))
o.push($.a?d:q)}if(b.h(0,h)!=null){d=A.w(A.y(A.e(b.h(0,h))),l)+"\u099f\u09bf\u09b0"
q=A.j(b.h(0,h))+" of them"
o.push($.a?d:q)}if(p!=null){d=A.am(A.f(p.h(0,"on")),t)
q=A.o(p.h(0,j))
q=A.w(A.y(q==null?0:q),l)
n=A.o(p.h(0,"feed_g"))
q="\u09ae\u09b0\u09c7\u099b\u09c7 "+q+", \u0996\u09be\u09a6\u09cd\u09af "+A.a2(n==null?0:n)
n=p.h(0,j)
n=A.j(n==null?0:n)
m=A.o(p.h(0,"feed_g"))
n="died "+n+", feed "+A.a2(m==null?0:m)
q=$.a?q:n
if(p.h(0,g)==null)n=""
else{n=$.a?"\u09aa\u09be\u09a8\u09bf":"water"
n=", "+n+" "+A.av(A.e(p.h(0,g)))}o.push(d+": "+q+n)}for(e=e.gp(e),s=new A.aF(e,r,s.i("aF<h.E>"));s.j();){d=e.gm()
r=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
o.push(r+": "+A.j(d.h(0,"medicine"))+", "+A.N(A.f(d.h(0,"starts_on")))+"\u2013"+A.N(A.f(d.h(0,"last_dose_on"))))}if(b.h(0,"note")!=null)o.push(A.j(b.h(0,"note")))
return B.a.J(o,"\n")},
u7(a,b){var t,s,r="until",q=A.j(u.f.a(a.h(0,"farm")).h(0,"name")),p=$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"order"
p=A.c([q+", "+p+" "+A.N(A.f(b.h(0,"on")))],u.s)
for(q=A.aE(b.h(0,"lines")),t=q.$ti,q=new A.l(q,q.gk(0),t.i("l<h.E>")),t=t.i("h.E");q.j();){s=q.d
if(s==null)s=t.a(s)
p.push("\u2022 "+A.j(s.h(0,"name"))+": "+A.nv(A.bE(a,"items",s.h(0,"item_id")),A.e(s.h(0,"qty"))))}if(b.h(0,r)!=null){q="\u09a6\u09b0\u0995\u09be\u09b0 "+A.N(A.f(b.h(0,r)))+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7"
t="Needed by "+A.N(A.f(b.h(0,r)))
p.push($.a?q:t)}if(b.h(0,"note")!=null)p.push(A.j(b.h(0,"note")))
return B.a.J(p,"\n")},
ua(a,b){var t,s,r,q,p,o="last_dose_on",n="antibiotic",m=u.s,l=A.c([],m),k=$.a,j=k?"\u09ae\u09be\u0982\u09b8":"meat",i=k?"\u09a6\u09c1\u09a7":"milk"
k=k?"\u09a1\u09bf\u09ae":"eggs"
k=[new A.v("meat",j),new A.v("milk",i),new A.v("egg",k)]
i=k.length
t=0
for(;t<i;++t){j=k[t]
s=j.b
r=A.f(b.h(0,o))
q=A.e5(A.o(b.h(0,j.a+"_days")),r).b
if(typeof q=="string"){j=A.f(a.h(0,"today"))
if(q===j)j=0
else j=q<j?-1:1
if(j>=0){j=s+" "+A.N(q)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09ac\u09a8\u09cd\u09a7"
r="no "+s+" through "+A.N(q)
l.push($.a?j:r)}}}p=B.a.af(A.c(["meat","milk","egg"],m),new A.k_(b))
m=b.h(0,"medicine")
if(m==null)m=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
m=A.j(m)
k=A.c([A.jQ(a,b),A.A(b.h(0,"reason")),A.A(b.h(0,"dose"))],u.m)
if(J.n(b.h(0,n),!0))k.push($.a?"\u0985\u09cd\u09af\u09be\u09a8\u09cd\u099f\u09bf\u09ac\u09be\u09af\u09bc\u09cb\u099f\u09bf\u0995":n)
if(p)k.push($.a?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7 \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"period not known, ask the vet")
B.a.v(k,l)
return new A.bq(["farm/syringe",m,A.nT(k),A.am(A.f(b.h(0,o)),A.f(a.h(0,"today")))])},
jU:function jU(a){this.a=a},
k2:function k2(a){this.a=a},
jT:function jT(){},
jZ:function jZ(a){this.a=a},
jY:function jY(a){this.a=a},
jX:function jX(a){this.a=a},
jV:function jV(){},
jR:function jR(){},
k0:function k0(a,b){this.a=a
this.b=b},
k1:function k1(){},
jW:function jW(a){this.a=a},
k_:function k_(a){this.a=a},
ue(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="dead",a4=u.N,a5=u.f,a6=A.M(a4,a5),a7=u.g.a(a8.h(0,"days"))
a7=J.J(a7==null?B.h:a7,a5)
t=a7.$ti
a7=new A.l(a7,a7.gk(0),t.i("l<h.E>"))
t=t.i("h.E")
while(a7.j()){s=a7.d
if(s==null)s=t.a(s)
a6.l(0,A.f(s.h(0,"on")),s)}a5=A.M(a4,a5)
for(a7=new A.a4(a6,a6.$ti.i("a4<1,2>")).gp(0);a7.j();){t=a7.d
r=t.a
q=t.b
if(J.n(q.h(0,"written"),!0)||q.h(0,"eggs")!=null)a5.l(0,r,q)}r=a5.I(a9)?a9:A.U(a9,-1)
a7=u.Y.a(a8.h(0,"figures"))
p=A.o(a7==null?a2:a7.h(0,"left"))
if(!a5.I(r)||p==null)return a2
o=new A.k8()
a7=u.S
n=A.M(a4,a7)
m=A.U(r,-7)
q=a9
l=p
for(;;){if(q===m)t=0
else t=q<m?-1:1
if(!(t>=0))break
k=a6.h(0,q)
t=o.$2(k,a3)
s=o.$2(k,"culled")
if(typeof t!=="number")return t.aa()
if(typeof s!=="number")return A.aq(s)
j=o.$2(k,"sold")
if(typeof j!=="number")return A.aq(j)
i=o.$2(k,"moved")
if(typeof i!=="number")return A.aq(i)
h=o.$2(k,"came")
if(typeof h!=="number")return A.aq(h)
l+=t+s+j+i-h
n.l(0,q,l)
q=B.f.B(A.B(q+"T00:00:00Z").H(-864e8).G(),0,10)}g=new A.k6(a5,n)
f=new A.k7(r)
e=A.M(a4,a7)
for(d=!1,c=0;c<3;++c){b={}
a6=B.cW[c]
b.a=null
a=a6.a
b.a=a
a0=g.$2(r,a)
if(a0==null)continue
t=A.fs(f.$1(new A.k3(b,g)),b0,a0).a
if(t[3]!=="low")continue
s=t[1]
s.toString
e.l(0,a6.b,s)
d=d||t[2]}a6=new A.k9(a5,o)
a0=e.I("feed")?a2:a6.$1(r)
if(a0!=null){a6=A.fs(f.$1(a6),2*b0,a0).a
if(a6[3]==="high"){t=a6[1]
t.toString
e.l(0,"water_high",t)
d=d||a6[2]}}a1=o.$2(a5.h(0,r),a3)
a5=A.X(new A.dg(f.$1(new A.k4(a5,o)),u.gn),a7)
if(a1>=5){a6=a5.length
a5=a6>=3&&a1*a6>=3*B.a.D(a5,0,new A.k5(),u.H)}else a5=!1
if(a5)e.l(0,a3,a1)
if(e.a===0)a4=a2
else{a5=A.X(new A.ab(e,e.$ti.i("ab<1>")),a4)
a4=A.r(["on",r,"what",a5,"change",e,"estimated",d],a4,u.z)}return a4},
k8:function k8(){},
k6:function k6(a,b){this.a=a
this.b=b},
k7:function k7(a){this.a=a},
k3:function k3(a,b){this.a=a
this.b=b},
k9:function k9(a,b){this.a=a
this.b=b},
k4:function k4(a,b){this.a=a
this.b=b},
k5:function k5(){},
w(a,b){return(b==null?$.a:b)?A.ng(a,A.aT("[0-9]",!0),u.A.a(u.V.a(new A.jL())),null):a},
tY(a){var t=A.ng(a,A.aT("[\u09e6-\u09ef]",!0),u.A.a(u.V.a(new A.jN())),null),s=A.aT("[,\\s]",!0),r=A.eX(t,s,"")
t=A.aT("^\\d{1,15}$",!0)
return t.b.test(r)?A.br(r):null},
y(a){var t,s,r=""+Math.abs(a),q=r.length
if(q<=3)return(a<0?"\u2212":"")+r
q-=3
t=A.ng(B.f.B(r,0,q),A.aT("(\\d)(?=(\\d\\d)+$)",!0),u.A.a(u.V.a(new A.jM())),null)
s=a<0?"\u2212":""
return s+t+","+B.f.ah(r,q)},
W(a,b,c){var t,s,r,q=[1,10,100,1000]
if(!(b>=0&&b<q.length))return A.i(q,b)
t=q[b]
s=Math.abs(a)
r=b===0?"":"."+B.f.aH(B.c.t(B.c.C(s,t)),b,"0")
q=a<0?"\u2212":""
return A.w(q+A.y(B.c.W(s,t))+r,c)},
S(a,b,c){var t,s,r
A.e(a)
A.eT(c)
A.qf(b)
t=c&&B.c.C(a,100)===0
s=Math.abs(a)
r=t?A.w(A.y(B.c.q(s,100)),b):A.W(s,2,b)
return(a<0?"\u2212":"")+"\u09f3"+r},
a7(a){var t=A.w(A.y(a),null)+" \u09a6\u09bf\u09a8",s=a===1?"1 day":A.w(A.y(a),null)+" days"
return $.a?t:s},
N(a){var t,s,r,q=A.B(a),p=A.nO(q)-1
if(!(p>=0&&p<12))return A.i(B.D,p)
t=B.D[p]
p=A.w(""+A.nN(q),null)
s=t.a
r=t.b
s=$.a?s:r
return p+" "+s},
am(a,b){var t
switch(B.c.q(A.B(b+"T00:00:00Z").N(A.B(a+"T00:00:00Z")).a,864e8)){case 0:t=$.a?"\u0986\u099c":"Today"
break
case 1:t=$.a?"\u0997\u09a4\u0995\u09be\u09b2":"Yesterday"
break
case-1:t=$.a?"\u0986\u0997\u09be\u09ae\u09c0\u0995\u09be\u09b2":"Tomorrow"
break
default:t=A.N(a)
break}return t},
nR(a){var t,s,r,q,p=A.br(B.f.B(a,0,2)),o=B.f.ah(a,3)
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
pV(a){var t
switch(a){case"bag":t=$.a?"\u09ac\u09b8\u09cd\u09a4\u09be":"bags"
break
case"mon":t=$.a?"\u09ae\u09a3":"maunds"
break
default:t=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
break}return t},
pU(a){var t
switch(a){case"hali":t=$.a?"\u09b9\u09be\u09b2\u09bf":"hali"
break
case"dozen":t=$.a?"\u09a1\u099c\u09a8":"dozen"
break
case"tray":t=$.a?"\u099f\u09cd\u09b0\u09c7":"trays"
break
default:t=$.a?"\u099f\u09bf":"eggs"
break}return t},
a2(a){var t=u.t,s=A.c([A.e(a)],t)
t=A.c([10],t)
t=A.cp(A.C(A.m(s),A.m(t)),2)
s=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
return t+" "+s},
av(a){var t=u.t,s=A.c([a],t)
t=A.c([100],t)
t=A.cp(A.C(A.m(s),A.m(t)),1)
s=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return t+" "+s},
dd(a,b){var t=A.W(a,b,!1),s=b===0?"":A.aT("\\.?0+$",!0)
A.pF(0,0,t.length,"startIndex")
return A.w(A.qA(t,s,"",0),null)},
cp(a,b){var t=b===1?10:100
if(B.c.C(a,t)===0)return A.w(A.y(B.c.W(a,t)),null)
if(b===2&&B.c.C(a,10)===0)return A.W(B.c.q(a,10),1,null)
return A.W(a,b,null)},
jL:function jL(){},
jN:function jN(){},
jM:function jM(){},
dc:function dc(a){this.a=a},
at(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.J(t,u.P)},
o_(e0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6="state",c7="id",c8="placed_on",c9=864e8,d0="batch_id",d1="animal_id",d2="name",d3="unit_id",d4="in_store",d5=u.P,d6=d5.a(e0.h(0,"me")),d7=u.j.a(d6.h(0,"can")),d8=A.f(e0.h(0,"today")),d9=J.Q(d7)
if(!d9.A(d7,"daily"))return A.c([],u.X)
t=d5.a(e0.h(0,"farm")).h(0,"settings")
s=u.f
r=s.b(t)?t:B.i
q=A.at(e0.h(0,"marks"))
p=A.c([],u.X)
if(J.n(d5.a(e0.h(0,"farm")).h(0,"mode"),"easy")){o=u.g.a(r.h(0,"extras"))
n=J.bM(o==null?B.h:o,"weigh")}else n=!0
m=new A.kh(q,d8,p)
for(o=A.at(e0.h(0,"batches")),l=o.$ti,o=new A.l(o,o.gk(0),l.i("l<h.E>")),k=u.N,j=u.z,i=u.ab,h=u.g,g=u.b1,f=d8+"T00:00:00Z",l=l.i("h.E");o.j();){e=o.d
if(e==null)e=l.a(e)
if(!B.hB.A(0,e.h(0,c6)))continue
d=A.f(e.h(0,c7))
c=A.pR(e,d8)
if(c.length!==0)m.$4$about$n("missing:"+d,B.a.gF(c),d,c.length)
if(!A.pQ(e).A(0,d8)){b=A.A(r.h(0,"time_daily"))
if(b==null)b="07:00"
m.$4$about$time("daily:"+d,d8,d,b)}b=A.A(d5.a(e.h(0,"figures")).h(0,"avg_on"))
if(b==null)b=A.f(e.h(0,c8))
a=A.o(r.h(0,"weigh_days"))
if(a==null)a=7
a0=B.f.B(A.B(b+"T00:00:00Z").H(864e8*a).G(),0,10)
if(n){if(a0===d8)b=0
else b=a0<d8?-1:1
b=b<=0}else b=!1
if(b)m.$3$about("weigh:"+d,a0,d)
b=A.o(r.h(0,"signal_percent"))
a1=A.ue(e,d8,b==null?15:b)
if(a1!=null){b=A.f(a1.h(0,"on"))
a=A.aJ(k,j)
a.v(0,a1)
a.Z(0,"on")
m.$4$about$more("signal:"+d,b,d,a)}a2=s.b(e.h(0,"plan"))?s.a(e.h(0,"plan")):B.i
a3=A.f(e.h(0,c8))
e=A.B(f)
b=a3+"T00:00:00Z"
a=A.B(b)
a4=B.c.q(e.b-a.b+1000*(e.a-a.a),c9)
a=h.a(a2.h(0,"feed"))
e=A.X(J.J(a==null?B.h:a,s),s)
a=A.c([],g)
for(a5=e.length,a6=0;a6<e.length;e.length===a5||(0,A.G)(e),++a6)a.push(new A.c6(A.e(e[a6].h(0,"day")),null))
a5=A.c([],g)
a7=h.a(a2.h(0,"widen"))
a7=J.a5(a7==null?B.h:a7)
while(a7.j())a5.push(new A.c6(A.e(a7.gm()),null))
a7=A.c([],g)
a8=h.a(a2.h(0,"light"))
a8=J.J(a8==null?B.h:a8,s)
a9=a8.$ti
a8=new A.l(a8,a8.gk(0),a9.i("l<h.E>"))
a9=a9.i("h.E")
while(a8.j()){b0=a8.d
if(b0==null)b0=a9.a(b0)
a7.push(new A.c6(A.e(b0.h(0,"day")),A.o(b0.h(0,"min"))))}b1=A.r(["feed_step",a,"widen",a5,"light",a7],k,i)
for(a=new A.bT(b1,b1.r,b1.e,A.E(b1).i("bT<1,2>"));a.j();){a5=a.d
b2=a5.a
a5=J.ou(a5.b,new A.ki(a4))
b3=A.X(a5,a5.$ti.i("q.E"))
if(b3.length===0)continue
b4=B.a.ar(b3,new A.kj())
a5=B.f.B(A.B(b).H(864e8*b4.a).G(),0,10)
a7=A.M(k,j)
if(b2==="feed_step")a7.l(0,"what",[B.a.b5(e,new A.kk(b4)).h(0,"stage")])
m.$5$about$more$n(b2+":"+d,a5,d,a7,b4.b)}}for(s=A.at(e0.h(0,"vaccinations")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<h.E>")),o=o.i("h.E");s.j();){l=s.d
if(l==null)l=o.a(l)
a0=A.f(l.h(0,"due_on"))
if(J.n(l.h(0,c6),"due")){i=B.f.B(A.B(f).H(1728e8).G(),0,10)
if(a0===i)i=0
else i=a0<i?-1:1
i=i<=0}else i=!1
if(i){i=A.j(l.h(0,c7))
g=l.h(0,d0)
m.$4$about$more("vaccine:"+i,a0,A.A(g==null?l.h(0,d1):g),A.r(["title",l.h(0,d2),"until",l.h(0,"until_on")],k,j))}}for(s=A.at(e0.h(0,"units")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<h.E>")),o=o.i("h.E");s.j();){l=s.d
if(l==null)l=o.a(l)
b5=A.A(l.h(0,"rest_until"))
i=!1
if(J.n(l.h(0,c6),"resting"))if(b5!=null){if(b5===d8)i=0
else i=b5<d8?-1:1
i=i<=0}if(i)m.$3$about("rest:"+A.j(l.h(0,c7)),b5,A.f(l.h(0,c7)))}for(s=A.at(e0.h(0,"plans")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<h.E>")),o=o.i("h.E");s.j();){l=s.d
if(l==null)l=o.a(l)
b6=A.f(l.h(0,"place_on"))
b7=B.f.B(A.B(b6+"T00:00:00Z").H(-6048e8).G(),0,10)
if(b6===d8)i=0
else i=b6<d8?-1:1
if(i<=0)m.$4$about$n("place:"+A.j(l.h(0,c7)),b6,A.A(l.h(0,d3)),A.e(l.h(0,"birds")))
else{if(b7===d8)i=0
else i=b7<d8?-1:1
if(i<=0){i=A.j(l.h(0,c7))
g=A.A(l.h(0,d3))
l=A.e(l.h(0,"birds"))
m.$5$about$more$n("book:"+i,b7,g,A.r(["on",b6],k,j),l)}}}for(s=A.at(e0.h(0,"hatches")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<h.E>")),o=o.i("h.E");s.j();){l=s.d
if(l==null)l=o.a(l)
if(l.h(0,"hatched_on")!=null)continue
i=A.f(l.h(0,"set_on"))
g=A.e(l.h(0,"days"))
b8=B.f.B(A.B(i+"T00:00:00Z").H(864e8*g).G(),0,10)
g=A.f(l.h(0,"set_on"))
i=A.e(l.h(0,"check_day"))
b9=B.f.B(A.B(g+"T00:00:00Z").H(864e8*i).G(),0,10)
if(b8===d8)i=0
else i=b8<d8?-1:1
if(i<=0){i=A.j(l.h(0,c7))
g=A.e(l.h(0,"eggs"))
m.$4$more$n("hatch:"+i,b8,A.r(["title",l.h(0,d2)],k,j),g)}else{if(b9===d8)i=0
else i=b9<d8?-1:1
if(i<=0&&l.h(0,"checked_on")==null){i=A.j(l.h(0,c7))
g=A.e(l.h(0,"eggs"))
m.$4$more$n("candle:"+i,b9,A.r(["title",l.h(0,d2)],k,j),g)}}}s=A.at(e0.h(0,"animals"))
o=s.$ti
c0=new A.D(s,o.i("z(h.E)").a(new A.kl()),o.i("D<h.E>")).gk(0)
if(c0>0)for(a6=0;a6<2;++a6){s={}
o=B.b2[a6]
s.a=null
s.a=o.a
c1=o.b
o=h.a(e0.h(0,"milk"))
o=J.J(o==null?B.h:o,d5)
if(!o.X(o,new A.km(s,d8))){s=s.a
o=A.A(r.h(0,"time_"+s))
if(o==null)o=c1
m.$4$n$time("milk:"+s,d8,c0,o)}}A.um(e0,r,m)
A.ul(e0,m)
for(d5=A.at(e0.h(0,"items")),s=d5.$ti,d5=new A.l(d5,d5.gk(0),s.i("l<h.E>")),s=s.i("h.E");d5.j();){o=d5.d
if(o==null)o=s.a(o)
l=A.e(o.h(0,d4))
i=A.o(o.h(0,"use_per_day"))
if(i==null)i=0
if(i>0)c2=B.c.W(l>0?l:0,i)
else c2=null
if(J.n(o.h(0,"kind"),"feed")&&c2!=null&&c2<=3)m.$4$about$n("feed_low:"+A.j(o.h(0,c7)),d8,A.f(o.h(0,c7)),c2)
else if(o.h(0,"low_qty")!=null&&A.e(o.h(0,d4))<A.e(o.h(0,"low_qty")))m.$4$about$n("stock_low:"+A.j(o.h(0,c7)),d8,A.f(o.h(0,c7)),A.e(o.h(0,d4)))
c3=A.A(o.h(0,"expires_on"))
l=!1
if(c3!=null)if(A.e(o.h(0,d4))>0){l=B.f.B(A.B(f).H(2592e9).G(),0,10)
if(c3===l)l=0
else l=c3<l?-1:1
l=l<=0}if(l){l=A.j(o.h(0,c7))
o=A.f(o.h(0,c7))
i=A.B(c3+"T00:00:00Z")
h=A.B(f)
m.$4$about$n("expires:"+l,c3,o,B.c.q(i.b-h.b+1000*(i.a-h.a),c9))}}for(d5=A.at(e0.h(0,"holds")),s=d5.$ti,d5=new A.l(d5,d5.gk(0),s.i("l<h.E>")),o=u.s,s=s.i("h.E");d5.j();){l=d5.d
if(l==null)l=s.a(l)
i=A.c([],o)
for(a6=0;a6<3;++a6){c4=B.J[a6]
h=c4+"_days"
g=A.o(l.h(0,h))
if((g==null?0:g)>0){g=A.f(l.h(0,"last_dose_on"))
g=A.e5(A.o(l.h(0,h)),g).a===d8
h=g}else h=!1
if(h)i.push(c4)}if(i.length!==0){h=A.j(l.h(0,c7))
g=l.h(0,d0)
m.$4$about$more("hold_ends:"+h,d8,A.A(g==null?l.h(0,d1):g),A.r(["what",i],k,j))}}for(d5=A.at(e0.h(0,"tasks")),s=d5.$ti,d5=new A.l(d5,d5.gk(0),s.i("l<h.E>")),s=s.i("h.E");d5.j();){o=d5.d
if(o==null)o=s.a(o)
if(o.h(0,"for_id")!=null&&!J.n(o.h(0,"for_id"),d6.h(0,c7))&&!d9.A(d7,"accept"))continue
a0=A.f(o.h(0,"due_on"))
c5=A.o(o.h(0,"repeat_days"))
if(c5!=null){if(a0===d8)l=0
else l=a0<d8?-1:1
l=l<0}else l=!1
if(l){l=A.B(f)
i=a0+"T00:00:00Z"
h=A.B(i)
h=B.c.W(B.c.q(l.b-h.b+1000*(l.a-h.a),c9),c5)
a0=B.f.B(A.B(i).H(864e8*(h*c5)).G(),0,10)}if(a0===d8)l=0
else l=a0<d8?-1:1
if(l<=0){l=A.j(o.h(0,c7))
i=A.A(o.h(0,"time"))
h=o.h(0,d3)
if(h==null)h=o.h(0,d0)
h=A.A(h==null?o.h(0,d1):h)
g=A.M(k,j)
g.l(0,"title",o.h(0,"title"))
o=o.h(0,"group")
if(o!=null)g.l(0,"group",o)
m.$5$about$more$time("own:"+l,a0,h,g,i)}}B.a.K(p,new A.kn(new A.ko()))
return p},
ul(b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="party_id",a8="name",a9=A.f(b2.h(0,"today")),b0=u.f,b1=b0.b(b2.h(0,"books"))?b0.a(b2.h(0,"books")):B.i
for(t=u.P,s=u.N,r=u.z,q=u.g,p=0;p<6;++p){o=B.e9[p]
n=q.a(b1.h(0,o.a))
n=J.J(n==null?B.h:n,t)
m=n.$ti
n=new A.l(n,n.gk(0),m.i("l<h.E>"))
m=m.i("h.E")
o=o.b+":"
while(n.j()){l=n.d
if(l==null)l=m.a(l)
k=A.A(l.h(0,"until"))
j=!1
if(J.n(l.h(0,"open"),!0))if(k!=null){if(k===a9)j=0
else j=k<a9?-1:1
j=j<=0&&l.h(0,"opened_on")==null}if(j){j=A.j(l.h(0,"id"))
i=l.h(0,"batch_id")
if(i==null)i=l.h(0,"animal_id")
if(i==null)i=l.h(0,"unit_id")
if(i==null)i=l.h(0,a7)
i=A.A(i==null?l.h(0,"grant_id"):i)
h=A.M(s,r)
if(l.h(0,a8)!=null)h.l(0,"title",l.h(0,a8))
b3.$4$about$more(o+j,k,i,h)}}}for(o=A.at(b1.h(0,"loan")),n=o.$ti,o=new A.l(o,o.gk(0),n.i("l<h.E>")),n=n.i("h.E"),m=a9+"T00:00:00Z";o.j();){l=o.d
if(l==null)l=n.a(l)
if(!J.n(l.h(0,"open"),!0))continue
g=A.e(l.h(0,"paid_p"))+A.e(l.h(0,"interest_p"))
j=q.a(l.h(0,"dues"))
j=J.J(j==null?B.h:j,t)
f=j.am(j)
B.a.K(f,new A.ke())
for(j=f.length,p=0;p<f.length;f.length===j||(0,A.G)(f),++p){e=f[p]
d=A.e(e.h(0,"p"))
c=A.f(e.h(0,"on"))
g-=d
if(g>=0)continue
j=B.f.B(A.B(m).H(2592e8).G(),0,10)
if(c===j)j=0
else j=c<j?-1:1
if(j<=0){j=A.j(l.h(0,"id"))
l=A.A(l.h(0,a7))
i=-g
i=i<d?i:d
b3.$4$about$n("loan:"+j,c,l,i)}break}}for(q=A.at(b2.h(0,"sensors")),o=q.$ti,q=new A.l(q,q.gk(0),o.i("l<h.E>")),o=o.i("h.E"),n=u.s;q.j();){l=q.d
if(l==null)l=o.a(l)
b=l.h(0,"wrong")
if(typeof b=="string"){a=b0.b(l.h(0,"last"))?b0.a(l.h(0,"last")):B.i
A:{if("hot"===b||"cold"===b){j=A.o(a.h(0,"temp_c10"))
break A}if("ammonia"===b){j=A.o(a.h(0,"ammonia_x10"))
break A}j=null
break A}b3.$5$about$more$n("sensor:"+A.j(l.h(0,"id")),a9,A.A(l.h(0,"unit_id")),A.r(["title",l.h(0,a8),"what",A.c([b],n)],s,r),j)}}a0=b2.h(0,"around")
a1=b0.b(a0)?a0.h(0,"weather"):null
a2=t.a(b2.h(0,"farm")).h(0,"settings")
a3=b0.b(a2)?a2:B.i
t=A.at(b0.b(a1)?a1.h(0,"days"):null)
q=t.$ti
t=new A.l(t,t.gk(0),q.i("l<h.E>"))
q=q.i("h.E")
while(t.j()){b0=t.d
if(b0==null)b0=q.a(b0)
c=A.f(b0.h(0,"on"))
if(c===a9)o=0
else o=c<a9?-1:1
if(o>=0){o=B.f.B(A.B(m).H(864e8).G(),0,10)
if(c===o)o=0
else o=c<o?-1:1
o=o>0}else o=!0
if(o)continue
for(b0=[new A.ap("hot",A.e(b0.h(0,"high_c10")),1),new A.ap("cold",A.e(b0.h(0,"low_c10")),-1)],o=b0.length,p=0;p<o;++p){l=b0[p]
a4=l.a
a5=l.b
a6=A.o(a3.h(0,a4+"_c10"))
if(a6!=null&&(a5-a6)*l.c>=0)b3.$4$more$n(a4+":"+c,a9,A.r(["on",c],s,r),a5)}}b0=A.c([],n)
for(t=A.at(b1.h(0,"safety")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
b0.push(A.f((r==null?s.a(r):r).h(0,"on")))}B.a.an(b0)
if(b0.length!==0){e=A.U(B.a.gac(b0),7)
if(B.f.u(e,a9)<=0)b3.$2("safety:week",e)}},
um(c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3="animal_id",b4="served_on",b5="state",b6="id",b7=864e8,b8="calved_on",b9=A.f(c5.h(0,"today")),c0=new A.kf(b9),c1=u.N,c2=u.P,c3=A.M(c1,c2),c4=A.M(c1,c1)
for(t=A.at(c5.h(0,"services")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.f(r.h(0,b3))
p=A.f(r.h(0,b4))
o=c4.h(0,q)
if(o==null)o=""
if(o===p)o=0
else o=o<p?-1:1
if(o<0)c4.l(0,q,p)
if(r.h(0,"ended_on")==null&&B.Q.A(0,r.h(0,b5)))c3.l(0,q,r)}for(t=A.at(c5.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=b9+"T00:00:00Z",o=u.z,n=u.g,m=u.s,l=u.f;t.j();){k=t.d
if(k==null)k=s.a(k)
j=A.A(k.h(0,"species"))
i=A.nD(c6,j==null?"cow":j)
h=A.f(k.h(0,b6))
if(J.n(k.h(0,b5),"calf")){g=l.b(k.h(0,"care"))?l.a(k.h(0,"care")):B.i
f=A.A(k.h(0,"born_on"))
k=A.c([],m)
if(g.h(0,"colostrum_min")==null)k.push("colostrum")
if(g.h(0,"navel_on")==null)k.push("navel")
if(f==null)continue
j=A.B(r)
e=f+"T00:00:00Z"
d=A.B(e)
c=B.c.q(j.b-d.b+1000*(j.a-d.a),b7)
b=A.o(c6.h(0,"wean_days"))
if(c<=3&&k.length!==0)c7.$4$about$more("calf:"+h,f,h,A.r(["what",k],c1,o))
if(b!=null&&c>=b)c7.$4$about$n("wean:"+h,B.f.B(A.B(e).H(864e8*b).G(),0,10),h,c)
continue}if(!J.n(k.h(0,"sex"),"f"))continue
a=c3.h(0,h)
a0=A.A(k.h(0,b8))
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
if(!j){e=A.B(r)
d=A.B(a0+"T00:00:00Z")
a3=B.c.q(e.b-d.b+1000*(e.a-d.a),b7)>=i.a[4]}else a3=!0
if(a1!==""){j=j?"":a0
if(a1===j)j=0
else j=a1<j?-1:1
j=j>=0&&a3&&i.a[1]!=null}else j=!1
if(j){j=i.a[1]
j.toString
a4=A.nn(j,B.f.B(A.B(r).H(-864e8).G(),0,10),a1)
j=B.f.B(A.B(r).H(b7).G(),0,10)
if(a4===j)j=0
else j=a4<j?-1:1
if(j<=0){if(a4===b9)j=0
else j=a4<b9?-1:1
j=j<0?a4:b9
c7.$4$about$more("heat:"+h,j,h,A.r(["on",a4],c1,o))}}}else{a5=A.f(a.h(0,b4))
if(!J.n(a.h(0,b5),"pregnant")){j=i.a
e=j[1]
a6=e==null?null:B.f.B(A.B(a5+"T00:00:00Z").H(864e8*e).G(),0,10)
j=j[0]
a7=j==null?null:B.f.B(A.B(a5+"T00:00:00Z").H(864e8*j).G(),0,10)
if(a7!=null&&c0.$1(a7)){if(J.n(a.h(0,b5),"waiting")){j=A.j(a.h(0,b6))
e=A.B(r)
d=A.B(a5+"T00:00:00Z")
c7.$4$about$n("pregnancy:"+j,a7,h,B.c.q(e.b-d.b+1000*(e.a-d.a),b7))}}else{j=!1
if(a6!=null)if(c0.$1(a6)){j=A.B(r)
e=A.B(a6+"T00:00:00Z")
e=B.c.q(j.b-e.b+1000*(j.a-e.a),b7)<=3
j=e}if(j)c7.$3$about("return:"+A.j(a.h(0,b6)),a6,h)}}else{j=i.a
e=j[3]
if(e!=null){a8=B.f.B(A.B(a5+"T00:00:00Z").H(864e8*e).G(),0,10)
e=a8+"T00:00:00Z"
d=A.B(e)
a2=A.B(r)
a9=B.c.q(d.b-a2.b+1000*(d.a-a2.a),b7)
if(J.n(k.h(0,b5),"milking")&&j[2]!=null){j=j[2]
j.toString
b0=B.f.B(A.B(e).H(864e8*-j).G(),0,10)
if(c0.$1(b0))c7.$4$about$n("dry:"+h,b0,h,a9)}b1=B.f.B(A.B(e).H(-12096e8).G(),0,10)
if(c0.$1(b1))c7.$5$about$more$n("calve:"+A.j(a.h(0,b6)),b1,h,A.r(["on",a8],c1,o),a9)}}}if(J.n(k.h(0,b5),"milking")){k=n.a(c5.h(0,"milk"))
k=J.J(k==null?B.h:k,c2)
j=A.o(c6.h(0,"signal_percent"))
b2=A.un(k,h,b9,j==null?15:j)
if(b2!=null)c7.$4$about$n("milk_drop:"+h,b9,h,b2)}}for(c1=A.at(c5.h(0,"calvings")),c2=c1.$ti,c1=new A.l(c1,c1.gk(0),c2.i("l<h.E>")),c2=c2.i("h.E");c1.j();){t=c1.d
if(t==null)t=c2.a(t)
if(J.n(t.h(0,"placenta"),"waiting")){s=A.j(t.h(0,b6))
r=A.f(t.h(0,b8))
o=A.A(t.h(0,"time"))
c7.$4$about$time("placenta:"+s,r,A.f(t.h(0,b3)),o)}}},
un(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=null,j=u.N,i=u.S,h=A.M(j,i),g=A.M(j,i)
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
g.l(0,q,(r==null?0:r)+1)}o=A.U(c,-1)
n=new A.ac(g,g.$ti.i("ac<2>")).D(0,0,new A.kg(),i)
if(h.h(0,o)!=null){j=g.h(0,o)
j.toString
j=j<n}else j=!0
if(j)return k
j=h.h(0,o)
j.toString
i=A.c([],u.k)
for(t=o+"T00:00:00Z",m=7;m>0;--m){l=B.f.B(A.B(t).H(864e8*-m).G(),0,10)
s=g.h(0,l)
i.push((s==null?0:s)===n?h.h(0,l):k)}j=A.fs(i,d,j).a
if(j[3]==="low"){j=j[1]
j.toString
i=u.t
j=A.c([-j],i)
i=A.c([10],i)
i=A.C(A.m(j),A.m(i))
j=i}else j=k
return j},
pR(a,b){var t,s,r=A.pQ(a),q=A.U(b,-30),p=a.h(0,"counted_from"),o=A.f(p==null?a.h(0,"placed_on"):p)
p=A.c([],u.s)
t=B.f.u(o,q)>0?o:q
for(;;){if(t===b)s=0
else s=t<b?-1:1
if(!(s<0))break
if(!r.A(0,t))p.push(t)
t=B.f.B(A.B(t+"T00:00:00Z").H(864e8).G(),0,10)}return p},
pQ(a){var t,s,r,q=A.en(u.N)
for(t=A.at(a.h(0,"days")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.n(r.h(0,"written"),!0))q.n(0,A.f(r.h(0,"on")))}return q},
kh:function kh(a,b,c){this.a=a
this.b=b
this.c=c},
ki:function ki(a){this.a=a},
kj:function kj(){},
kk:function kk(a){this.a=a},
kl:function kl(){},
km:function km(a,b){this.a=a
this.b=b},
ko:function ko(){},
kn:function kn(a){this.a=a},
ke:function ke(){},
kf:function kf(a){this.a=a},
kg:function kg(){},
ju:function ju(a){this.a=a
this.b=0},
tO(a){var t=$.op()
if(t.b.test(a))return A.c([A.tQ(a)],u.v)
t=$.qI()
if(t.b.test(a)){if(!B.f.A(a,t))A.a8(A.bt(a.length>10?B.f.B(a,0,10)+"...":a,"alphaNumeric","String does not contain valid ALPHA-NUM character set"))
return A.c([new A.ex(a)],u.v)}t=new A.ce(a)
if(t.X(t,new A.jw()))return A.c([new A.ey(26),new A.d2(B.A.bF(a))],u.v)
return A.c([new A.d2(B.A.bF(a))],u.v)},
tQ(a){var t,s,r,q,p,o,n=$.op()
if(!n.b.test(a))throw A.x(A.bt(a.length>10?B.f.B(a,0,10)+"...":a,"numberString","string can only contain digits 0-9"))
n=a.length
t=new Uint8Array(n)
for(s=new A.ce(a),r=u.e8,s=new A.l(s,s.gk(0),r.i("l<h.E>")),r=r.i("h.E"),q=0;s.j();q=o){p=s.d
if(p==null)p=r.a(p)
o=q+1
if(!(q<n))return A.i(t,q)
t[q]=p-48}return new A.ez(t)},
jw:function jw(){},
d2:function d2(a){this.b=a},
ez:function ez(a){this.a=a},
ex:function ex(a){this.a=a},
jt:function jt(){},
ey:function ey(a){this.a=a},
jx:function jx(a,b){this.a=a
this.b=b},
iO:function iO(a,b){this.a=a
this.b=b},
cl:function cl(a,b,c){this.c=a
this.a=b
this.b=c},
nP(a,b){var t,s,r,q,p
for(t=a.a,s=t.length,r=0,q=0;q<t.length;t.length===s||(0,A.G)(t),++q){p=t[q]
r+=4+p.gak().bb(b)+p.ga3(p)}return r},
jy:function jy(a){this.a=a},
jz(a,b){var t,s,r,q,p,o=a.length,n=0
for(;;){if(!(n<o&&a[n]===0))break;++n}t=o-n
s=t+b
r=new Uint8Array(s)
for(q=0;q<t;++q){p=q+n
if(!(p<o))return A.i(a,p)
p=a[p]
if(!(q<s))return A.i(r,q)
r[q]=p}return new A.eA(r)},
eA:function eA(a){this.a=a},
tN(a,b,c){var t,s,r,q,p,o
A.pF(c,1,40,"minTypeNumber")
t=A.nP(b,1)
s=A.nP(b,10)
r=A.nP(b,27)
for(q=c;q<=40;++q){p=A.pD(q,a)
A:{if(q<10){o=t
break A}if(q<27){o=s
break A}o=r
break A}if(o<=p)return q}throw A.x(new A.iO(r,A.pD(40,a)))},
v6(a,b,c){var t,s,r,q,p,o,n,m,l,k=A.tR(a,b)
for(t=k.length,s=0,r=0;r<t;++r)s+=k[r].b*8
q=new A.ju(new Uint8Array(32))
for(p=0;p<c.length;++p){o=c[p]
q.Y(o.gak().c,4)
q.Y(o.gk(o),o.gak().bb(a))
o.aJ(q)}if(q.b+4<=s)q.Y(0,4)
n=8-B.c.C(q.b,8)
if(n<8)q.Y(0,n)
for(m=0;;m=l){if(q.b>=s)break
l=m+1
q.Y((m&1)===0?236:17,8)}return A.v5(q,k)},
v5(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a1.length,d=u.eg,c=A.b_(e,null,!1,d),b=a1.length,a=A.b_(b,null,!1,d)
for(t=0,s=0,r=0,q=0;d=a1.length,q<d;++q,t=n){d=a1[q]
p=d.b
o=d.a-p
s=Math.max(s,p)
r=Math.max(r,o)
d=a0.a
n=t+p
m=new Uint8Array(d.subarray(t,A.qi(t,n,d.length)))
B.a.l(c,q,m)
B.a.l(a,q,A.v4(m,o))}for(l=0,k=0;k<d;++k)l+=a1[k].a
j=new Uint8Array(l)
for(i=0,k=0;k<s;++k)for(q=0;q<d;++q){if(!(q<e))return A.i(c,q)
m=c[q]
if(k<m.length){h=i+1
g=m[k]
if(!(i>=0&&i<l))return A.i(j,i)
j[i]=g
i=h}}for(k=0;k<r;++k)for(q=0;q<d;++q){if(!(q<b))return A.i(a,q)
f=a[q]
if(k<f.length){h=i+1
e=f[k]
if(!(i>=0&&i<l))return A.i(j,i)
j[i]=e
i=h}}return j},
v4(a,b){var t,s,r,q,p,o=A.vc(b),n=o.a.length-1,m=A.jz(a,n).cz(o),l=new Uint8Array(n)
for(t=m.a,s=t.length,r=0;r<n;++r){q=r+s-n
if(q>=0){if(!(q<s))return A.i(t,q)
p=t[q]}else p=0
if(!(r<n))return A.i(l,r)
l[r]=p}return l},
vc(a){var t,s=u.t,r=A.jz(A.c([1],s),0)
for(t=0;t<a;++t)r=r.cA(A.jz(A.c([1,$.eZ()[B.c.C(t,255)]],s),0))
return r},
jv:function jv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
tP(a){var t,s,r,q,p,o,n,m,l,k,j,i=a.c,h=a.a,g=a.b,f=i*i,e=new Uint8Array(f),d=new A.d3(i,h,g,e)
B.j.cq(e,0,f,0)
d.aZ(0,0)
t=i-7
d.aZ(t,0)
d.aZ(0,t)
d.cb()
d.cc()
d.bw(0,!0)
if(h>=7)d.bx(!0)
s=new Uint8Array(f)
B.j.aA(s,0,f,e)
t=A.pC(a,0,s)
r=a.e
if(r==null){r=A.v6(h,g,a.d.a)
a.sbX(r)}t.c4(r)
q=new Uint8Array(f)
for(p=17976931348623157e292,o=0,n=null,m=0;m<8;++m){B.j.aA(q,0,f,s)
l=new A.d3(i,h,g,q)
l.bU(m,e)
k=A.vz(l)
if(k<p){if(n==null)n=new Uint8Array(f)
B.j.aA(n,0,f,q)
o=m
p=k}}n.toString
j=A.pC(a,o,n)
j.bw(o,!1)
if(j.b>=7)j.bx(!1)
return j},
pC(a,b,c){return new A.d3(a.c,a.a,a.b,c)},
vz(a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a7.a,a6=a7.e
for(t=a5-1,s=a6.length,r=a5-6,q=2*a5,p=3*a5,o=4*a5,n=5*a5,m=6*a5,l=0,k=0,j=0;j<a5;++j){i=j*a5
for(h=j<t,g=j>0,f=j<r,e=0;e<a5;++e){d=i+e
if(!(d<s))return A.i(a6,d)
c=a6[d]
b=c===2
if(b)++k
if(g){a=d-a5
if(e>0){a0=a-1
if(!(a0>=0))return A.i(a6,a0)
a0=a6[a0]===c}else a0=!1
a1=a0?1:0
if(!(a>=0))return A.i(a6,a)
if(a6[a]===c)++a1
if(e<t&&a6[a+1]===c)++a1}else a1=0
a0=e>0
if(a0){a2=d-1
if(!(a2>=0))return A.i(a6,a2)
a2=a6[a2]===c}else a2=!1
if(a2)++a1
a2=e<t
if(a2){a3=d+1
if(!(a3<s))return A.i(a6,a3)
a3=a6[a3]===c}else a3=!1
if(a3)++a1
if(h){a4=d+a5
if(a0){a0=a4-1
if(!(a0<s))return A.i(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1
if(!(a4<s))return A.i(a6,a4)
if(a6[a4]===c)++a1
if(a2){a0=a4+1
if(!(a0<s))return A.i(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1}if(a1>5)l+=3+a1-5
if(h&&a2){a0=d+1
if(!(a0<s))return A.i(a6,a0)
a2=!1
if(c===a6[a0]){a0=d+a5
if(!(a0<s))return A.i(a6,a0)
if(c===a6[a0]){++a0
if(!(a0<s))return A.i(a6,a0)
a0=c===a6[a0]}else a0=a2}else a0=a2
if(a0)l+=3}if(b){b=!1
if(e<r){a0=d+1
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===1){a0=d+2
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===2){a0=d+3
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===2){a0=d+4
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===2){a0=d+5
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===1){b=d+6
if(!(b<s))return A.i(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40
b=!1
if(f){a0=d+a5
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===1){a0=d+q
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===2){a0=d+p
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===2){a0=d+o
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===2){a0=d+n
if(!(a0<s))return A.i(a6,a0)
if(a6[a0]===1){b=d+m
if(!(b<s))return A.i(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40}}}return l+Math.abs(100*k/a5/a5-50)/5*10},
vh(a){var t
switch(a){case 0:t=new A.mR()
break
case 1:t=new A.mS()
break
case 2:t=new A.mT()
break
case 3:t=new A.mU()
break
case 4:t=new A.mV()
break
case 5:t=new A.mW()
break
case 6:t=new A.mX()
break
case 7:t=new A.mY()
break
default:t=A.a8(A.bt(a,"maskPattern","Invalid mask pattern"))}return t},
d3:function d3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=d},
mR:function mR(){},
mS:function mS(){},
mT:function mT(){},
mU:function mU(){},
mV:function mV(){},
mW:function mW(){},
mX:function mX(){},
mY:function mY(){},
tR(a,b){var t,s,r,q,p,o,n,m=A.ql(a,b),l=m.length,k=l/3|0,j=A.c([],u.fh)
for(t=0;t<k;++t){s=t*3
if(!(s<l))return A.i(m,s)
r=m[s]
q=s+1
if(!(q<l))return A.i(m,q)
p=m[q]
s+=2
if(!(s<l))return A.i(m,s)
o=m[s]
for(n=0;n<r;++n)B.a.n(j,new A.eB(p,o))}return j},
pD(a,b){var t,s,r,q,p=A.ql(a,b),o=p.length,n=o/3|0
for(t=0,s=0;s<n;++s){r=s*3
if(!(r<o))return A.i(p,r)
q=p[r]
r+=2
if(!(r<o))return A.i(p,r)
t+=q*p[r]*8}return t},
ql(a,b){var t
switch(b.a){case 1:t=(a-1)*4
if(!(t>=0&&t<160))return A.i(B.k,t)
t=B.k[t]
break
case 0:t=(a-1)*4+1
if(!(t>=0&&t<160))return A.i(B.k,t)
t=B.k[t]
break
case 3:t=(a-1)*4+2
if(!(t>=0&&t<160))return A.i(B.k,t)
t=B.k[t]
break
case 2:t=(a-1)*4+3
if(!(t>=0&&t<160))return A.i(B.k,t)
t=B.k[t]
break
default:t=null}return t},
eB:function eB(a,b){this.a=a
this.b=b},
dZ(){var t=u.Y.a($.F.h(0,"farm"))
t=t==null?null:t.h(0,"settings")
return new A.dc(u.f.b(t)?t:B.i)},
qr(a){return A.r(["icon",a.a,"title",a.b,"under",a.c],u.N,u.z)},
vF(a){var t,s=$.F.h(0,"standards")
A:{if(u.f.b(s)){t=u.c9.a(s.h(0,A.j(a.h(0,"standard_id"))))
break A}t=null
break A}return t},
mZ(a){var t=a.a
return A.r(["icon",t[0],"title",t[1],"under",t[2],"value",t[3]],u.N,u.z)},
od(a,b){var t,s,r=u.g.a($.F.h(0,a))
if(r==null)r=B.h
t=u.P
r=J.J(r,t)
s=r.$ti
return A.aA(new A.D(r,s.i("z(h.E)").a(new A.mQ(b)),s.i("D<h.E>")),t)},
qh(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.c([],u.X)
for(t=a.length,s=u.N,r=u.z,q=u.P,p=u.g,o=u.gT,n=0;n<a.length;a.length===t||(0,A.G)(a),++n){m=a[n]
if(m.b2(b)){l=m.al()
k=A.aJ(s,r)
k.v(0,l)
l=m.c
if(l==="qty")k.v(0,new A.mN(b,m).$0())
if(l==="lines"){l=A.c([],o)
j=p.a(b.h(0,m.a))
j=J.J(j==null?B.h:j,q)
i=j.$ti
j=new A.l(j,j.gk(0),i.i("l<h.E>"))
h=m.Q
i=i.i("h.E")
while(j.j()){g=j.d
l.push(A.qh(h,g==null?i.a(g):g))}k.l(0,"rows",l)}f.push(k)}}return f},
wF(){var t,s=new A.ne()
if(typeof s=="function")A.a8(A.cF("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.v3,s)
t[$.on()]=s
v.G.farmCore=t},
mQ:function mQ(a){this.a=a},
mN:function mN(a,b){this.a=a
this.b=b},
l4:function l4(){},
l5:function l5(){},
l6:function l6(){},
lm:function lm(){},
lx:function lx(){},
lI:function lI(){},
lT:function lT(){},
m3:function m3(){},
me:function me(){},
mp:function mp(){},
mA:function mA(){},
l7:function l7(){},
ld:function ld(){},
le:function le(){},
lf:function lf(){},
lg:function lg(){},
lh:function lh(){},
li:function li(){},
lj:function lj(){},
lk:function lk(){},
ll:function ll(){},
ln:function ln(){},
lo:function lo(){},
lp:function lp(){},
lq:function lq(){},
lr:function lr(){},
ls:function ls(){},
lt:function lt(){},
lu:function lu(){},
lv:function lv(){},
lw:function lw(){},
ly:function ly(){},
lz:function lz(){},
lA:function lA(){},
lB:function lB(){},
lC:function lC(){},
lD:function lD(){},
lE:function lE(){},
lF:function lF(){},
lG:function lG(){},
lH:function lH(){},
lJ:function lJ(){},
lK:function lK(){},
lL:function lL(){},
lM:function lM(){},
lN:function lN(){},
lO:function lO(){},
lP:function lP(){},
lQ:function lQ(){},
lR:function lR(){},
lS:function lS(){},
lU:function lU(){},
lV:function lV(){},
l3:function l3(a){this.a=a},
lW:function lW(){},
lX:function lX(){},
lY:function lY(){},
lZ:function lZ(){},
m_:function m_(){},
m0:function m0(){},
m1:function m1(){},
m2:function m2(){},
m4:function m4(){},
m5:function m5(){},
m6:function m6(){},
m7:function m7(){},
m8:function m8(){},
m9:function m9(){},
ma:function ma(){},
mb:function mb(){},
mM:function mM(){},
mc:function mc(){},
mL:function mL(){},
md:function md(){},
mf:function mf(){},
mg:function mg(){},
mh:function mh(){},
mi:function mi(){},
mj:function mj(){},
mk:function mk(){},
ml:function ml(){},
mm:function mm(){},
mn:function mn(){},
mo:function mo(){},
mq:function mq(){},
mr:function mr(){},
ms:function ms(){},
mt:function mt(){},
mu:function mu(){},
mv:function mv(){},
mw:function mw(){},
mx:function mx(){},
my:function my(){},
mz:function mz(){},
mB:function mB(){},
mC:function mC(){},
mD:function mD(){},
mE:function mE(){},
mF:function mF(){},
mG:function mG(){},
mH:function mH(){},
mI:function mI(){},
mJ:function mJ(){},
mK:function mK(){},
l8:function l8(){},
l9:function l9(){},
la:function la(){},
lb:function lb(){},
lc:function lc(){},
ne:function ne(){},
qC(a){return v.mangledGlobalNames[a]},
v3(a,b,c,d){u._.a(a)
A.e(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
vN(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="weightG"
switch(a){case"batchResult":t=A.e(b.h(0,"placed"))
s=A.e(b.h(0,"ageDays"))
r=A.e(b.h(0,"feedG"))
q=A.e(b.h(0,"costP"))
p=A.c([],u.ae)
for(o=J.a5(u.U.a(b.h(0,"sales")));o.j();){n=o.gm()
m=J.Q(n)
l=A.e(m.h(n,"birds"))
k=A.e(m.h(n,f))
p.push(new A.dz(A.e(m.h(n,"amountP")),l,k))}t=A.rh(s,q,r,t,p).a
return A.r(["birds",t[0],"weightG",t[6],"incomeP",t[4],"profitP",t[5],"fcrX100",t[3],"epef",t[2],"costPerKgP",t[1]],u.N,u.I)
case"keepOneDay":j=u.eq.a(A.cy(A.w3(),b))
return A.r(["gainP",j.b,"advice",j.a],u.N,u.K)
case"breedingDates":j=u.a5.a(A.cy(A.vR(),b))
t=u.N
return A.r(["returnCheck",j.c,"dryOff",j.b,"calving",j.a],t,t)
case"openDays":j=u.bP.a(A.cy(A.w8(),b))
return A.r(["open",j.b,"lost",j.a],u.N,u.S)
case"serveAt":j=u.gk.a(A.cy(A.we(),b))
return A.r(["on",j.b,"minute",j.a],u.N,u.K)
case"creditCost":j=u.dX.a(A.cy(A.vT(),b))
return A.r(["extraP",j.a,"percentX10",j.b,"yearPercent",j.c],u.N,u.I)
case"withdrawal":j=u.fc.a(A.cy(A.wi(),b))
return A.r(["known",j.c,"heldThrough",j.b,"freeFrom",j.a],u.N,u.Q)
case"trend":t=A.e(b.h(0,"today"))
t=A.fs(A.cX(u.U.a(b.h(0,"last7")),!0,u.I),A.e(b.h(0,"limitPercent")),t).a
return A.r(["average",t[0],"changeX10",t[1],"signal",t[3],"estimated",t[2]],u.N,u.Q)
case"split":return A.rw(A.e(b.h(0,"amountP")),A.cX(u.U.a(b.h(0,"weights")),!0,u.S))
case"aging":t=A.rf(A.mP(b.h(0,"lines")),A.f(b.h(0,"today"))).a
return A.r(["leftP",t[0],"to30",t[3],"to60",t[4],"to90",t[5],"over90",t[2],"oldestOn",t[1]],u.N,u.Q)
case"matchLines":t=A.oL(A.mP(b.h(0,"ours")),A.mP(b.h(0,"theirs")),A.e(b.h(0,"within"))).a
return A.r(["pairs",t[3],"onlyOurs",t[1],"onlyTheirs",t[2],"differenceP",t[0]],u.N,u.K)
case"needed":t=A.e(b.h(0,"perDay"))
j=A.oN(A.e(b.h(0,"days")),A.e(b.h(0,"inStore")),A.o(b.h(0,"pack")),t)
return A.r(["total",j.c,"buy",j.a,"packs",j.b],u.N,u.I)
case"cashAhead":t=A.oD(A.e(b.h(0,"cashP")),A.mP(b.h(0,"moves"))).a
return A.r(["endP",t[0],"lowP",t[2],"lowOn",t[1],"shortOn",t[3]],u.N,u.Q)
case"wear":t=A.e(b.h(0,"priceP"))
s=A.e(b.h(0,"endP"))
r=A.e(b.h(0,"months"))
q=A.f(b.h(0,"boughtOn"))
p=A.f(b.h(0,"on"))
o=r<1
i=(o?1:r)*1461
h=B.c.bE(B.c.q(A.B(p+"T00:00:00Z").N(A.B(q+"T00:00:00Z")).a,864e8)*48,0,i)
s=t-s
q=u.t
p=A.c([s],q)
r=A.c([o?1:r],q)
r=A.C(A.m(p),A.m(r))
s=A.c([s,h],q)
q=A.c([i],q)
return A.r(["monthP",r,"worthP",t-A.C(A.m(s),A.m(q))],u.N,u.S)
case"contractPay":t=A.e(b.h(0,f))
s=A.e(b.h(0,"feeP"))
r=A.o(b.h(0,"fcrX100"))
q=A.o(b.h(0,"deathX10"))
p=A.c([],u.dT)
for(o=J.J(u.j.a(b.h(0,"steps")),u.f),m=o.$ti,o=new A.l(o,o.gk(0),m.i("l<h.E>")),m=m.i("h.E");o.j();){l=o.d
if(l==null)l=m.a(l)
k=A.f(l.h(0,"what"))
g=A.f(l.h(0,"way"))
p.push(new A.ct([A.e(l.h(0,"at")),A.e(l.h(0,"p")),g,k]))}t=A.oE(q,r,s,p,t).a
return A.r(["feeP",t[2],"bonusP",t[0],"cutP",t[1],"totalP",t[3]],u.N,u.S)
case"whatIf":t=A.e(b.h(0,"profitP"))
s=A.e(b.h(0,"feedG"))
r=A.e(b.h(0,"feedMoreP"))
q=A.e(b.h(0,f))
j=A.oR(s,r,A.e(b.h(0,"priceMoreP")),t,q)
return A.r(["feedP",j.a,"saleP",j.c,"profitP",j.b],u.N,u.S)
case"milkUnexplained":return A.e(b.h(0,"totalMl"))-A.aR(A.cX(u.U.a(b.h(0,"usedMl")),!0,u.S))}t=$.qW().h(0,a)
t.toString
return A.cy(t,b)},
mP(a){var t,s,r,q=A.c([],u.e)
for(t=J.J(u.j.a(a),u.f),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q.push(new A.bI(A.f(r.h(0,"on")),A.e(r.h(0,"p"))))}return q},
cy(a,b){var t,s,r=A.M(u.F,u.z)
for(t=b.gP(),t=t.gp(t);t.j();){s=t.gm()
r.l(0,new A.bl(s.a),s.b)}r=A.vI(r)
return A.tI(a,B.h,r)},
pj(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.c([],u.X)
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
if(m!=null){n=B.f.B(A.B(n+"T00:00:00Z").H(864e8*m).G(),0,10)
if(d===n)n=0
else n=d<n?-1:1
n=n<=0}else n=!0}else n=m}else n=m
if(n)l.push(o)}return l},
nJ(a){var t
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
tx(a){var t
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
wx(a){var t
if(a>=1){t=$.e_()
if(!(a<256))return A.i(t,a)
t=t[a]}else t=A.a8(A.bt(a,"n","must be >= 1"))
return t},
v7(){var t,s,r,q,p,o=new Uint8Array(256)
for(t=0;t<8;++t){s=B.c.cd(1,t)
if(!(t<256))return A.i(o,t)
o[t]=s}for(t=8;t<256;++t){s=o[t-4]
r=o[t-5]
q=o[t-6]
p=o[t-8]
if(!(t<256))return A.i(o,t)
o[t]=s^r^q^p}return o},
v8(){var t,s,r=new Uint8Array(256)
for(t=0;t<255;++t){s=$.eZ()[t]
if(!(s<256))return A.i(r,s)
r[s]=t}return r},
vL(a){var t,s=a<<10>>>0
for(t=s;B.c.ga3(t)>=11;)t=(t^B.c.a0(1335,B.c.ga3(t)-11))>>>0
return((s|t)^21522)>>>0},
vM(a){var t,s=a<<12>>>0
for(t=s;B.c.ga3(t)>=13;)t=(t^B.c.a0(7973,B.c.ga3(t)-13))>>>0
return(s|t)>>>0}},B={}
var w=[A,J,B]
var $={}
A.nH.prototype={}
J.eh.prototype={
T(a,b){return a===b},
gM(a){return A.ev(a)},
t(a){return"Instance of '"+A.ew(a)+"'"},
bL(a,b){throw A.x(A.pv(a,u.c4.a(b)))},
ga5(a){return A.c9(A.oe(this))}}
J.cP.prototype={
t(a){return String(a)},
bR(a,b){return a!==b},
gM(a){return a?519018:218159},
ga5(a){return A.c9(u.y)},
$iau:1,
$iz:1}
J.cR.prototype={
T(a,b){return null==b},
t(a){return"null"},
gM(a){return 0},
$iau:1}
J.cT.prototype={$iaM:1}
J.bz.prototype={
gM(a){return 0},
t(a){return String(a)}}
J.et.prototype={}
J.c1.prototype={}
J.bg.prototype={
t(a){var t=a[$.qF()]
if(t==null)t=a[$.on()]
if(t==null)return this.bP(a)
return"JavaScript function for "+J.bs(t)},
$ibQ:1}
J.cj.prototype={
gM(a){return 0},
t(a){return String(a)}}
J.ck.prototype={
gM(a){return 0},
t(a){return String(a)}}
J.H.prototype={
aE(a,b){return new A.aG(a,A.Y(a).i("@<1>").O(b).i("aG<1,2>"))},
n(a,b){A.Y(a).c.a(b)
a.$flags&1&&A.O(a,29)
a.push(b)},
Z(a,b){var t
a.$flags&1&&A.O(a,"remove",1)
for(t=0;t<a.length;++t)if(J.n(a[t],b)){a.splice(t,1)
return!0}return!1},
ba(a,b){A.Y(a).i("z(1)").a(b)
a.$flags&1&&A.O(a,16)
this.c7(a,b,!0)},
c7(a,b,c){var t,s,r,q,p
A.Y(a).i("z(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.x(A.a9(a))}p=t.length
if(p===s)return
this.sk(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
ag(a,b){var t=A.Y(a)
return new A.D(a,t.i("z(1)").a(b),t.i("D<1>"))},
v(a,b){var t
A.Y(a).i("q<1>").a(b)
a.$flags&1&&A.O(a,"addAll",2)
if(Array.isArray(b)){this.bT(a,b)
return}for(t=J.a5(b);t.j();)a.push(t.gm())},
bT(a,b){var t,s
u.q.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.x(A.a9(a))
for(s=0;s<t;++s)a.push(b[s])},
ck(a){a.$flags&1&&A.O(a,"clear","clear")
a.length=0},
J(a,b){var t,s=A.b_(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.l(s,t,A.j(a[t]))
return s.join(b)},
aG(a){return this.J(a,"")},
a_(a,b){return A.bF(a,b,null,A.Y(a).c)},
ar(a,b){var t,s,r
A.Y(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.x(A.ah())
if(0>=t)return A.i(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.x(A.a9(a))}return s},
D(a,b,c,d){var t,s,r
d.a(b)
A.Y(a).O(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.x(A.a9(a))}return s},
b5(a,b){var t,s,r
A.Y(a).i("z(1)").a(b)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.x(A.a9(a))}throw A.x(A.ah())},
L(a,b){if(!(b>=0&&b<a.length))return A.i(a,b)
return a[b]},
aN(a,b){var t=a.length
if(b>t)throw A.x(A.ag(b,0,t,"start",null))
if(b===t)return A.c([],A.Y(a))
return A.c(a.slice(b,t),A.Y(a))},
gF(a){if(a.length>0)return a[0]
throw A.x(A.ah())},
gac(a){var t=a.length
if(t>0)return a[t-1]
throw A.x(A.ah())},
X(a,b){var t,s
A.Y(a).i("z(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.x(A.a9(a))}return!1},
af(a,b){var t,s
A.Y(a).i("z(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.x(A.a9(a))}return!0},
K(a,b){var t,s,r,q,p,o=A.Y(a)
o.i("b(1,1)?").a(b)
a.$flags&2&&A.O(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.vl()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.U()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.wj(b,2))
if(q>0)this.c8(a,q)},
an(a){return this.K(a,null)},
c8(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
A(a,b){var t
for(t=0;t<a.length;++t)if(J.n(a[t],b))return!0
return!1},
gE(a){return a.length===0},
gR(a){return a.length!==0},
t(a){return A.nF(a,"[","]")},
gp(a){return new J.bc(a,a.length,A.Y(a).i("bc<1>"))},
gM(a){return A.ev(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.O(a,"set length","change the length of")
if(b<0)throw A.x(A.ag(b,0,null,"newLength",null))
if(b>a.length)A.Y(a).c.a(null)
a.length=b},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.x(A.eW(a,b))
return a[b]},
l(a,b,c){A.e(b)
A.Y(a).c.a(c)
a.$flags&2&&A.O(a)
if(!(b>=0&&b<a.length))throw A.x(A.eW(a,b))
a[b]=c},
$iP:1,
$iq:1,
$it:1}
J.ei.prototype={
cE(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.ew(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.iP.prototype={}
J.bc.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.G(r)
throw A.x(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iV:1}
J.ci.prototype={
u(a,b){var t
A.oa(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gb9(b)
if(this.gb9(a)===t)return 0
if(this.gb9(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gb9(a){return a===0?1/a<0:a<0},
au(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.x(A.b3(""+a+".toInt()"))},
cD(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.x(A.b3(""+a+".round()"))},
bE(a,b,c){if(B.c.u(b,c)>0)throw A.x(A.eV(b))
if(this.u(a,b)<0)return b
if(this.u(a,c)>0)return c
return a},
t(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gM(a){var t,s,r,q,p=a|0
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
W(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.by(a,b)},
q(a,b){return(a|0)===a?a/b|0:this.by(a,b)},
by(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.x(A.b3("Result of truncating division is "+A.j(t)+": "+A.j(a)+" ~/ "+b))},
a0(a,b){if(b<0)throw A.x(A.eV(b))
return b>31?0:a<<b>>>0},
cd(a,b){return b>31?0:a<<b>>>0},
ad(a,b){var t
if(b<0)throw A.x(A.eV(b))
if(a>0)t=this.ae(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
a2(a,b){var t
if(a>0)t=this.ae(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
b_(a,b){if(0>b)throw A.x(A.eV(b))
return this.ae(a,b)},
ae(a,b){return b>31?0:a>>>b},
ga5(a){return A.c9(u.H)},
$iaz:1,
$iT:1,
$iar:1}
J.cQ.prototype={
ga3(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.q(r,4294967296)
t+=32}return t-Math.clz32(r)},
ga5(a){return A.c9(u.S)},
$iau:1,
$ib:1}
J.ek.prototype={
ga5(a){return A.c9(u.W)},
$iau:1}
J.by.prototype={
aD(a,b,c){var t=b.length
if(c>t)throw A.x(A.ag(c,0,t,null,null))
return new A.eR(b,a,c)},
b1(a,b){return this.aD(a,b,0)},
bd(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
B(a,b,c){return a.substring(b,A.eC(b,c,a.length))},
ah(a,b){return this.B(a,b,null)},
aI(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.i(q,0)
if(q.charCodeAt(0)===133){t=J.ts(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.i(q,s)
r=q.charCodeAt(s)===133?J.tt(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
ab(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.x(B.a0)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
aH(a,b,c){var t=b-a.length
if(t<=0)return a
return this.ab(c,t)+a},
b6(a,b){var t=a.indexOf(b,0)
return t},
A(a,b){return A.wH(a,b,0)},
u(a,b){var t
A.f(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
t(a){return a},
gM(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
ga5(a){return A.c9(u.N)},
gk(a){return a.length},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.x(A.eW(a,b))
return a[b]},
$iau:1,
$iaz:1,
$ijp:1,
$id:1}
A.bH.prototype={
gp(a){return new A.cG(J.a5(this.ga8()),A.E(this).i("cG<1,2>"))},
gk(a){return J.a6(this.ga8())},
gE(a){return J.f1(this.ga8())},
gR(a){return J.nl(this.ga8())},
a_(a,b){var t=A.E(this)
return A.no(J.e1(this.ga8(),b),t.c,t.y[1])},
L(a,b){return A.E(this).y[1].a(J.e0(this.ga8(),b))},
gF(a){return A.E(this).y[1].a(J.cE(this.ga8()))},
A(a,b){return J.bM(this.ga8(),b)},
t(a){return J.bs(this.ga8())}}
A.cG.prototype={
j(){return this.a.j()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iV:1}
A.bN.prototype={
ga8(){return this.a}}
A.dl.prototype={$iP:1}
A.dk.prototype={
h(a,b){return this.$ti.y[1].a(J.I(this.a,A.e(b)))},
l(a,b,c){var t=this.$ti
J.os(this.a,A.e(b),t.c.a(t.y[1].a(c)))},
sk(a,b){J.r2(this.a,b)},
n(a,b){var t=this.$ti
J.f0(this.a,t.c.a(t.y[1].a(b)))},
$iP:1,
$it:1}
A.aG.prototype={
aE(a,b){return new A.aG(this.a,this.$ti.i("@<1>").O(b).i("aG<1,2>"))},
ga8(){return this.a}}
A.cV.prototype={
t(a){return"LateInitializationError: "+this.a}}
A.ce.prototype={
gk(a){return this.a.length},
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.i(t,b)
return t.charCodeAt(b)}}
A.jP.prototype={}
A.P.prototype={}
A.ae.prototype={
gp(a){var t=this
return new A.l(t,t.gk(t),A.E(t).i("l<ae.E>"))},
gE(a){return this.gk(this)===0},
gF(a){if(this.gk(this)===0)throw A.x(A.ah())
return this.L(0,0)},
A(a,b){var t,s=this,r=s.gk(s)
for(t=0;t<r;++t){if(J.n(s.L(0,t),b))return!0
if(r!==s.gk(s))throw A.x(A.a9(s))}return!1},
J(a,b){var t,s,r,q=this,p=q.gk(q)
if(b.length!==0){if(p===0)return""
t=A.j(q.L(0,0))
if(p!==q.gk(q))throw A.x(A.a9(q))
for(s=t,r=1;r<p;++r){s=s+b+A.j(q.L(0,r))
if(p!==q.gk(q))throw A.x(A.a9(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.j(q.L(0,r))
if(p!==q.gk(q))throw A.x(A.a9(q))}return s.charCodeAt(0)==0?s:s}},
aG(a){return this.J(0,"")},
ag(a,b){return this.bO(0,A.E(this).i("z(ae.E)").a(b))},
bK(a,b,c){var t=A.E(this)
return new A.b0(this,t.O(c).i("1(ae.E)").a(b),t.i("@<ae.E>").O(c).i("b0<1,2>"))},
D(a,b,c,d){var t,s,r,q=this
d.a(b)
A.E(q).O(d).i("1(1,ae.E)").a(c)
t=q.gk(q)
for(s=b,r=0;r<t;++r){s=c.$2(s,q.L(0,r))
if(t!==q.gk(q))throw A.x(A.a9(q))}return s},
a_(a,b){return A.bF(this,b,null,A.E(this).i("ae.E"))},
aw(a){var t,s=this,r=A.pt(A.E(s).i("ae.E"))
for(t=0;t<s.gk(s);++t)r.n(0,s.L(0,t))
return r}}
A.da.prototype={
gc_(){var t=J.a6(this.a),s=this.c
if(s==null||s>t)return t
return s},
gce(){var t=J.a6(this.a),s=this.b
if(s>t)return t
return s},
gk(a){var t,s=J.a6(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
L(a,b){var t=this,s=t.gce()+b
if(b<0||s>=t.gc_())throw A.x(A.iN(b,t.gk(0),t,"index"))
return J.e0(t.a,s)},
a_(a,b){var t,s,r=this
A.aK(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.cM(r.$ti.i("cM<1>"))
return A.bF(r.a,t,s,r.$ti.c)},
av(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.Q(o),m=n.gk(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.nG(0,o):J.pm(0,o)}s=A.b_(t,n.L(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.l(s,r,n.L(o,p+r))
if(n.gk(o)<m)throw A.x(A.a9(q))}return s},
am(a){return this.av(0,!0)}}
A.l.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=J.Q(r),p=q.gk(r)
if(s.b!==p)throw A.x(A.a9(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.L(r,t);++s.c
return!0},
$iV:1}
A.bh.prototype={
gp(a){return new A.cY(J.a5(this.a),this.b,A.E(this).i("cY<1,2>"))},
gk(a){return J.a6(this.a)},
gE(a){return J.f1(this.a)},
gF(a){return this.b.$1(J.cE(this.a))},
L(a,b){return this.b.$1(J.e0(this.a,b))}}
A.cK.prototype={$iP:1}
A.cY.prototype={
j(){var t=this,s=t.b
if(s.j()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iV:1}
A.b0.prototype={
gk(a){return J.a6(this.a)},
L(a,b){return this.b.$1(J.e0(this.a,b))}}
A.D.prototype={
gp(a){return new A.aF(J.a5(this.a),this.b,this.$ti.i("aF<1>"))}}
A.aF.prototype={
j(){var t,s
for(t=this.a,s=this.b;t.j();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iV:1}
A.c_.prototype={
gp(a){var t=this.a
return new A.c0(t.gp(t),this.b,A.E(this).i("c0<1>"))}}
A.cL.prototype={
gk(a){var t=this.a,s=t.gk(t)
t=this.b
if(s>t)return t
return s},
$iP:1}
A.c0.prototype={
j(){if(--this.b>=0)return this.a.j()
this.b=-1
return!1},
gm(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gm()},
$iV:1}
A.bk.prototype={
a_(a,b){A.cc(b,"count",u.S)
A.aK(b,"count")
return new A.bk(this.a,this.b+b,A.E(this).i("bk<1>"))},
gp(a){var t=this.a
return new A.d7(t.gp(t),this.b,A.E(this).i("d7<1>"))}}
A.cg.prototype={
gk(a){var t=this.a,s=t.gk(t)-this.b
if(s>=0)return s
return 0},
a_(a,b){A.cc(b,"count",u.S)
A.aK(b,"count")
return new A.cg(this.a,this.b+b,this.$ti)},
$iP:1}
A.d7.prototype={
j(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.j()
this.b=0
return t.j()},
gm(){return this.a.gm()},
$iV:1}
A.cM.prototype={
gp(a){return B.U},
gE(a){return!0},
gk(a){return 0},
gF(a){throw A.x(A.ah())},
L(a,b){throw A.x(A.ag(b,0,0,"index",null))},
A(a,b){return!1},
a_(a,b){A.aK(b,"count")
return this}}
A.cN.prototype={
j(){return!1},
gm(){throw A.x(A.ah())},
$iV:1}
A.dg.prototype={
gp(a){return new A.dh(J.a5(this.a),this.$ti.i("dh<1>"))}}
A.dh.prototype={
j(){var t,s
for(t=this.a,s=this.$ti.c;t.j();)if(s.b(t.gm()))return!0
return!1},
gm(){return this.$ti.c.a(this.a.gm())},
$iV:1}
A.b1.prototype={
gaW(){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(q!=null)return q}return null},
gE(a){return this.gaW()==null},
gR(a){return this.gaW()!=null},
gF(a){var t=this.gaW()
return t==null?A.a8(A.ah()):t},
gp(a){var t=this.a
return new A.d0(new J.bc(t,t.length,A.Y(t).i("bc<1>")),this.$ti.i("d0<1>"))}}
A.d0.prototype={
j(){var t,s,r
this.b=null
for(t=this.a,s=t.$ti.c;t.j();){r=t.d
if(r==null)r=s.a(r)
if(r!=null){this.b=r
return!0}}return!1},
gm(){var t=this.b
return t==null?A.a8(A.ah()):t},
$iV:1}
A.bR.prototype={
gk(a){return J.a6(this.a)},
gE(a){return J.f1(this.a)},
gR(a){return J.nl(this.a)},
gF(a){return new A.v(this.b,J.cE(this.a))},
L(a,b){return new A.v(b+this.b,J.e0(this.a,b))},
A(a,b){var t,s,r,q=null,p=null,o=!1
if(u.G.b(b)){t=b.a
if(A.a0(t)){A.e(t)
s=b.b
o=t>=this.b
p=s
q=t}}if(o){if(typeof q!=="number")return q.a7()
o=J.e1(this.a,q-this.b)
r=o.gp(o)
return r.j()&&J.n(r.gm(),p)}return!1},
a_(a,b){A.cc(b,"count",u.S)
A.aK(b,"count")
return new A.bR(J.e1(this.a,b),b+this.b,A.E(this).i("bR<1>"))},
gp(a){return new A.aB(J.a5(this.a),this.b,A.E(this).i("aB<1>"))}}
A.cf.prototype={
A(a,b){var t,s,r,q,p=null,o=null,n=!1
if(u.G.b(b)){t=b.a
if(A.a0(t)){A.e(t)
s=b.b
n=t>=this.b
o=s
p=t}}if(n){if(typeof p!=="number")return p.a7()
r=p-this.b
n=this.a
q=J.Q(n)
return r<q.gk(n)&&J.n(q.L(n,r),o)}return!1},
a_(a,b){A.cc(b,"count",u.S)
A.aK(b,"count")
return new A.cf(J.e1(this.a,b),this.b+b,this.$ti)},
$iP:1}
A.aB.prototype={
j(){if(++this.c>=0&&this.a.j())return!0
this.c=-2
return!1},
gm(){var t=this.c
return t>=0?new A.v(this.b+t,this.a.gm()):A.a8(A.ah())},
$iV:1}
A.bf.prototype={
sk(a,b){throw A.x(A.b3("Cannot change the length of a fixed-length list"))},
n(a,b){A.ax(a).i("bf.E").a(b)
throw A.x(A.b3("Cannot add to a fixed-length list"))}}
A.bG.prototype={
l(a,b,c){A.e(b)
A.E(this).i("bG.E").a(c)
throw A.x(A.b3("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.x(A.b3("Cannot change the length of an unmodifiable list"))},
n(a,b){A.E(this).i("bG.E").a(b)
throw A.x(A.b3("Cannot add to an unmodifiable list"))}}
A.cq.prototype={}
A.bj.prototype={
gk(a){return J.a6(this.a)},
L(a,b){var t=this.a,s=J.Q(t)
return s.L(t,s.gk(t)-1-b)}}
A.bl.prototype={
gM(a){var t=this._hashCode
if(t!=null)return t
t=664597*B.f.gM(this.a)&536870911
this._hashCode=t
return t},
t(a){return'Symbol("'+A.uj(this)+'")'},
T(a,b){if(b==null)return!1
return b instanceof A.bl&&this.a===b.a},
$icn:1}
A.dY.prototype={}
A.v.prototype={$r:"+(1,2)",$s:1}
A.bo.prototype={$r:"+about,title(1,2)",$s:2}
A.dt.prototype={$r:"+advice,gainP(1,2)",$s:3}
A.du.prototype={$r:"+books,shelf(1,2)",$s:4}
A.dv.prototype={$r:"+day,grams(1,2)",$s:5}
A.c6.prototype={$r:"+day,min(1,2)",$s:6}
A.dw.prototype={$r:"+lost,open(1,2)",$s:7}
A.dx.prototype={$r:"+minute,on(1,2)",$s:8}
A.bI.prototype={$r:"+on,p(1,2)",$s:10}
A.bp.prototype={$r:"+places,unit(1,2)",$s:11}
A.c7.prototype={$r:"+stop,words(1,2)",$s:12}
A.cr.prototype={$r:"+value,what(1,2)",$s:13}
A.dy.prototype={$r:"+x,y(1,2)",$s:14}
A.ap.prototype={$r:"+(1,2,3)",$s:15}
A.dz.prototype={$r:"+amountP,birds,weightG(1,2,3)",$s:16}
A.dA.prototype={$r:"+buy,packs,total(1,2,3)",$s:17}
A.dB.prototype={$r:"+calving,dryOff,returnCheck(1,2,3)",$s:18}
A.dC.prototype={$r:"+extraP,percentX10,yearPercent(1,2,3)",$s:19}
A.dD.prototype={$r:"+feedP,profitP,saleP(1,2,3)",$s:20}
A.cs.prototype={$r:"+freeFrom,heldThrough,known(1,2,3)",$s:21}
A.u.prototype={$r:"+icon,title,under(1,2,3)",$s:22}
A.aU.prototype={$r:"+icon,value,words(1,2,3)",$s:23}
A.aV.prototype={$r:"+(1,2,3,4)",$s:24}
A.a_.prototype={$r:"+about,icon,title,type(1,2,3,4)",$s:25}
A.ct.prototype={$r:"+at,p,way,what(1,2,3,4)",$s:26}
A.cu.prototype={$r:"+average,changeX10,estimated,signal(1,2,3,4)",$s:27}
A.dE.prototype={$r:"+bonusP,cutP,feeP,totalP(1,2,3,4)",$s:28}
A.dF.prototype={$r:"+day,key,time,title(1,2,3,4)",$s:29}
A.dG.prototype={$r:"+differenceP,onlyOurs,onlyTheirs,pairs(1,2,3,4)",$s:31}
A.dH.prototype={$r:"+differenceP,onlyOurs,onlyTheirs,same(1,2,3,4)",$s:32}
A.dI.prototype={$r:"+difference,name,ours,theirs(1,2,3,4)",$s:30}
A.dJ.prototype={$r:"+endP,lowOn,lowP,shortOn(1,2,3,4)",$s:33}
A.dK.prototype={$r:"+given,icon,type,words(1,2,3,4)",$s:34}
A.dL.prototype={$r:"+holds,id,mostX10,priceP(1,2,3,4)",$s:35}
A.bq.prototype={$r:"+icon,title,under,value(1,2,3,4)",$s:36}
A.dM.prototype={$r:"+check,cycle,dry,gestation,wait(1,2,3,4,5)",$s:37}
A.dN.prototype={$r:"+day,fcrX100,grams,noLossP,weighed(1,2,3,4,5)",$s:38}
A.cv.prototype={$r:"+fails,grams,holds,kgP,unknown(1,2,3,4,5)",$s:39}
A.dO.prototype={$r:"+leftP,oldestOn,over90,to30,to60,to90(1,2,3,4,5,6)",$s:40}
A.dP.prototype={$r:"+birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG(1,2,3,4,5,6,7)",$s:41}
A.cI.prototype={}
A.cH.prototype={
gE(a){return this.gk(this)===0},
t(a){return A.j1(this)},
l(a,b,c){var t=A.E(this)
t.c.a(b)
t.y[1].a(c)
A.oV()},
a4(a,b){var t=A.E(this)
t.c.a(a)
t.i("2()").a(b)
A.oV()},
gP(){return new A.cw(this.cp(),A.E(this).i("cw<Z<1,2>>"))},
cp(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gP(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gS(),p=p.gp(p),o=A.E(t),n=o.y[1],o=o.i("Z<1,2>")
case 2:if(!p.j()){s=3
break}m=p.gm()
l=t.h(0,m)
s=4
return a.b=new A.Z(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$ip:1}
A.af.prototype={
gk(a){return this.b.length},
gbp(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
I(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.I(b))return null
return this.b[this.a[b]]},
V(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbp()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gS(){return new A.c2(this.gbp(),this.$ti.i("c2<1>"))},
gaz(){return new A.c2(this.b,this.$ti.i("c2<2>"))}}
A.c2.prototype={
gk(a){return this.a.length},
gE(a){return 0===this.a.length},
gR(a){return 0!==this.a.length},
gp(a){var t=this.a
return new A.c3(t,t.length,this.$ti.i("c3<1>"))}}
A.c3.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iV:1}
A.cJ.prototype={
n(a,b){A.E(this).c.a(b)
A.rM()}}
A.al.prototype={
gk(a){return this.b},
gE(a){return this.b===0},
gR(a){return this.b!==0},
gp(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.c3(t,t.length,s.$ti.i("c3<1>"))},
A(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
aw(a){return A.nK(this,this.$ti.c)}}
A.ej.prototype={
gcw(){var t=this.a
if(t instanceof A.bl)return t
return this.a=new A.bl(A.f(t))},
gcC(){var t,s,r,q,p,o=this
if(o.c===1)return B.h
t=o.d
s=J.Q(t)
r=s.gk(t)-J.a6(o.e)-o.f
if(r===0)return B.h
q=[]
for(p=0;p<r;++p)q.push(s.h(t,p))
q.$flags=3
return q},
gcB(){var t,s,r,q,p,o,n,m,l=this
if(l.c!==0)return B.L
t=l.e
s=J.Q(t)
r=s.gk(t)
q=l.d
p=J.Q(q)
o=p.gk(q)-r-l.f
if(r===0)return B.L
n=new A.aI(u.aa)
for(m=0;m<r;++m)n.l(0,new A.bl(A.f(s.h(t,m))),p.h(q,o+m))
return new A.cI(n,u.gF)},
$ipl:1}
A.js.prototype={
$2(a,b){var t
A.f(a)
t=this.a
t.b=t.b+"$"+a
B.a.n(this.b,a)
B.a.n(this.c,b);++t.a},
$S:54}
A.d6.prototype={}
A.kp.prototype={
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
A.d1.prototype={
t(a){return"Null check operator used on a null value"}}
A.el.prototype={
t(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.eI.prototype={
t(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.jn.prototype={
t(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bv.prototype={
t(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.qD(s==null?"unknown":s)+"'"},
$ibQ:1,
gcH(){return this},
$C:"$1",
$R:1,
$D:null}
A.e6.prototype={$C:"$0",$R:0}
A.e7.prototype={$C:"$2",$R:2}
A.eG.prototype={}
A.eF.prototype={
t(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.qD(t)+"'"}}
A.cd.prototype={
T(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cd))return!1
return this.$_target===b.$_target&&this.a===b.a},
gM(a){return(A.qw(this.a)^A.ev(this.$_target))>>>0},
t(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ew(this.a)+"'")}}
A.eD.prototype={
t(a){return"RuntimeError: "+this.a}}
A.kY.prototype={}
A.aI.prototype={
gk(a){return this.a},
gE(a){return this.a===0},
gR(a){return this.a!==0},
gS(){return new A.ab(this,A.E(this).i("ab<1>"))},
gaz(){return new A.ac(this,A.E(this).i("ac<2>"))},
gP(){return new A.a4(this,A.E(this).i("a4<1,2>"))},
I(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.cs(a)},
cs(a){var t=this.d
if(t==null)return!1
return this.aF(this.bo(t,a),a)>=0},
v(a,b){A.E(this).i("p<1,2>").a(b).V(0,new A.iQ(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.ct(b)},
ct(a){var t,s,r=this.d
if(r==null)return null
t=this.bo(r,a)
s=this.aF(t,a)
if(s<0)return null
return t[s].b},
l(a,b,c){var t,s,r=this,q=A.E(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.bf(t==null?r.b=r.aX():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.bf(s==null?r.c=r.aX():s,b,c)}else r.cv(b,c)},
cv(a,b){var t,s,r,q,p=this,o=A.E(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aX()
s=p.b7(a)
r=t[s]
if(r==null)t[s]=[p.aY(a,b)]
else{q=p.aF(r,a)
if(q>=0)r[q].b=b
else r.push(p.aY(a,b))}},
a4(a,b){var t,s,r=this,q=A.E(r)
q.c.a(a)
q.i("2()").a(b)
if(r.I(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.l(0,a,s)
return s},
Z(a,b){var t=this
if(typeof b=="string")return t.bv(t.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return t.bv(t.c,b)
else return t.cu(b)},
cu(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.b7(a)
s=o[t]
r=p.aF(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.bA(q)
if(s.length===0)delete o[t]
return q.b},
V(a,b){var t,s,r=this
A.E(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.x(A.a9(r))
t=t.c}},
bf(a,b,c){var t,s=A.E(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aY(b,c)
else t.b=c},
bv(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.bA(t)
delete a[b]
return t.b},
bq(){this.r=this.r+1&1073741823},
aY(a,b){var t=this,s=A.E(t),r=new A.j_(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.bq()
return r},
bA(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.bq()},
b7(a){return J.b6(a)&1073741823},
bo(a,b){return a[this.b7(b)]},
aF(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.n(a[s].a,b))return s
return-1},
t(a){return A.j1(this)},
aX(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ipr:1}
A.iQ.prototype={
$2(a,b){var t=this.a,s=A.E(t)
t.l(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.E(this.a).i("~(1,2)")}}
A.j_.prototype={}
A.ab.prototype={
gk(a){return this.a.a},
gE(a){return this.a.a===0},
gp(a){var t=this.a
return new A.cW(t,t.r,t.e,this.$ti.i("cW<1>"))},
A(a,b){return this.a.I(b)}}
A.cW.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.x(A.a9(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iV:1}
A.ac.prototype={
gk(a){return this.a.a},
gE(a){return this.a.a===0},
gp(a){var t=this.a
return new A.bU(t,t.r,t.e,this.$ti.i("bU<1>"))}}
A.bU.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.x(A.a9(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iV:1}
A.a4.prototype={
gk(a){return this.a.a},
gE(a){return this.a.a===0},
gp(a){var t=this.a
return new A.bT(t,t.r,t.e,this.$ti.i("bT<1,2>"))}}
A.bT.prototype={
gm(){var t=this.d
t.toString
return t},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.x(A.a9(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.Z(t.a,t.b,s.$ti.i("Z<1,2>"))
s.c=t.c
return!0}},
$iV:1}
A.na.prototype={
$1(a){return this.a(a)},
$S:43}
A.nb.prototype={
$2(a,b){return this.a(a,b)},
$S:108}
A.nc.prototype={
$1(a){return this.a(A.f(a))},
$S:35}
A.R.prototype={
t(a){return this.bz(!1)},
bz(a){var t,s,r,q,p,o=this.c1(),n=this.aC(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.i(n,r)
p=n[r]
m=a?m+A.pB(p):m+A.j(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
c1(){var t,s=this.$s
while($.kX.length<=s)B.a.n($.kX,null)
t=$.kX[s]
if(t==null){t=this.bV()
B.a.l($.kX,s,t)}return t},
bV(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.c(new Array(m),u.e3)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.l(l,r,s[t])}}l=A.cX(l,!1,u.K)
l.$flags=3
return l}}
A.ao.prototype={
aC(){return[this.a,this.b]},
T(a,b){if(b==null)return!1
return b instanceof A.ao&&this.$s===b.$s&&J.n(this.a,b.a)&&J.n(this.b,b.b)},
gM(a){return A.jo(this.$s,this.a,this.b,B.l)}}
A.aL.prototype={
aC(){return[this.a,this.b,this.c]},
T(a,b){var t=this
if(b==null)return!1
return b instanceof A.aL&&t.$s===b.$s&&J.n(t.a,b.a)&&J.n(t.b,b.b)&&J.n(t.c,b.c)},
gM(a){var t=this
return A.jo(t.$s,t.a,t.b,t.c)}}
A.ad.prototype={
aC(){return this.a},
T(a,b){if(b==null)return!1
return b instanceof A.ad&&this.$s===b.$s&&A.uQ(this.a,b.a)},
gM(a){return A.jo(this.$s,A.tE(this.a),B.l,B.l)}}
A.bS.prototype={
t(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbr(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.po(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
cr(a){var t=this.b.exec(a)
if(t==null)return null
return new A.dq(t)},
aD(a,b,c){var t=b.length
if(c>t)throw A.x(A.ag(c,0,t,null,null))
return new A.eJ(this,b,c)},
b1(a,b){return this.aD(0,b,0)},
bn(a,b){var t,s=this.gbr()
if(s==null)s=A.ob(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.dq(t)},
$ijp:1,
$itS:1}
A.dq.prototype={
gaM(){return this.b.index},
gaq(){var t=this.b
return t.index+t[0].length},
h(a,b){var t
A.e(b)
t=this.b
if(!(b<t.length))return A.i(t,b)
return t[b]},
$ib9:1,
$id5:1}
A.eJ.prototype={
gp(a){return new A.di(this.a,this.b,this.c)}}
A.di.prototype={
gm(){var t=this.d
return t==null?u.cz.a(t):t},
j(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.bn(m,t)
if(q!=null){n.d=q
p=q.gaq()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.i(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.i(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iV:1}
A.d9.prototype={
gaq(){return this.a+this.c.length},
h(a,b){A.e(b)
if(b!==0)throw A.x(A.pE(b,null))
return this.c},
$ib9:1,
gaM(){return this.a}}
A.eR.prototype={
gp(a){return new A.eS(this.a,this.b,this.c)},
gF(a){var t=this.b,s=this.a.indexOf(t,this.c)
if(s>=0)return new A.d9(s,t)
throw A.x(A.ah())}}
A.eS.prototype={
j(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.d9(t,p)
r.c=s===r.c?s+1:s
return!0},
gm(){var t=this.d
t.toString
return t},
$iV:1}
A.kO.prototype={
a1(){var t=this.b
if(t===this)throw A.x(new A.cV("Field '"+this.a+"' has not been initialized."))
return t}}
A.bW.prototype={
ga5(a){return B.hI},
ci(a,b,c){var t=new DataView(a,b)
return t},
bC(a){return this.ci(a,0,null)},
$iau:1,
$ibW:1}
A.cZ.prototype={
gcj(a){if(((a.$flags|0)&2)!==0)return new A.l0(a.buffer)
else return a.buffer},
c3(a,b,c,d){var t=A.ag(b,0,c,d,null)
throw A.x(t)},
bg(a,b,c,d){if(b>>>0!==b||b>c)this.c3(a,b,c,d)}}
A.l0.prototype={
bC(a){var t=A.tC(this.a,0,null)
t.$flags=3
return t}}
A.ep.prototype={
ga5(a){return B.hJ},
$iau:1}
A.bi.prototype={
gk(a){return a.length},
$icS:1}
A.bB.prototype={
l(a,b,c){A.e(b)
A.e(c)
a.$flags&2&&A.O(a)
A.oc(b,a,a.length)
a[b]=c},
aL(a,b,c,d,e){var t,s,r,q
u.hb.a(d)
a.$flags&2&&A.O(a,5)
if(u.bc.b(d)){t=a.length
this.bg(a,b,t,"start")
this.bg(a,c,t,"end")
if(b>c)A.a8(A.ag(b,0,c,null,null))
s=c-b
r=d.length
if(r-e<s)A.a8(A.eE("Not enough elements"))
q=e!==0||r!==s?d.subarray(e,e+s):d
a.set(q,b)
return}this.bQ(a,b,c,d,e)},
aA(a,b,c,d){return this.aL(a,b,c,d,0)},
$iP:1,
$iq:1,
$it:1}
A.eq.prototype={
ga5(a){return B.hL},
h(a,b){A.e(b)
A.oc(b,a,a.length)
return a[b]},
$iau:1,
$io0:1}
A.d_.prototype={
ga5(a){return B.hM},
gk(a){return a.length},
h(a,b){A.e(b)
A.oc(b,a,a.length)
return a[b]},
be(a,b,c){return new Uint8Array(a.subarray(b,A.qi(b,c,a.length)))},
aN(a,b){return this.be(a,b,null)},
$iau:1,
$io1:1}
A.dr.prototype={}
A.ds.prototype={}
A.b2.prototype={
i(a){return A.dW(v.typeUniverse,this,a)},
O(a){return A.qc(v.typeUniverse,this,a)}}
A.eO.prototype={}
A.kZ.prototype={
t(a){return A.aO(this.a,null)}}
A.eN.prototype={
t(a){return this.a}}
A.dS.prototype={}
A.dR.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
c9(a,b){var t,s,r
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
p.d=null}r=p.c9(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.q6
return!1}if(0>=q.length)return A.i(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.q6
throw o
return!1}if(0>=q.length)return A.i(q,-1)
p.a=q.pop()
n=1
continue}throw A.x(A.eE("sync*"))}return!1},
cJ(a){var t,s,r=this
if(a instanceof A.cw){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.n(s,r.a)
r.a=t
return 2}else{r.d=J.a5(a)
return 2}},
$iV:1}
A.cw.prototype={
gp(a){return new A.dR(this.a(),this.$ti.i("dR<1>"))}}
A.b4.prototype={
bs(){return new A.b4(A.E(this).i("b4<1>"))},
gp(a){var t=this,s=new A.c4(t,t.r,A.E(t).i("c4<1>"))
s.c=t.e
return s},
gk(a){return this.a},
gE(a){return this.a===0},
gR(a){return this.a!==0},
A(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.c.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.c.a(s[b])!=null}else return this.bW(b)},
bW(a){var t=this.d
if(t==null)return!1
return this.aV(t[this.aR(a)],a)>=0},
gF(a){var t=this.e
if(t==null)throw A.x(A.eE("No elements"))
return A.E(this).c.a(t.a)},
n(a,b){var t,s,r=this
A.E(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.bh(t==null?r.b=A.o7():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.bh(s==null?r.c=A.o7():s,b)}else return r.bS(b)},
bS(a){var t,s,r,q=this
A.E(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.o7()
s=q.aR(a)
r=t[s]
if(r==null)t[s]=[q.aQ(a)]
else{if(q.aV(r,a)>=0)return!1
r.push(q.aQ(a))}return!0},
Z(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bj(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bj(t.c,b)
else return t.c6(b)},
c6(a){var t,s,r,q,p=this,o=p.d
if(o==null)return!1
t=p.aR(a)
s=o[t]
r=p.aV(s,a)
if(r<0)return!1
q=s.splice(r,1)[0]
if(0===s.length)delete o[t]
p.bk(q)
return!0},
bh(a,b){A.E(this).c.a(b)
if(u.c.a(a[b])!=null)return!1
a[b]=this.aQ(b)
return!0},
bj(a,b){var t
if(a==null)return!1
t=u.c.a(a[b])
if(t==null)return!1
this.bk(t)
delete a[b]
return!0},
bi(){this.r=this.r+1&1073741823},
aQ(a){var t,s=this,r=new A.eQ(A.E(s).c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.bi()
return r},
bk(a){var t=this,s=a.c,r=a.b
if(s==null)t.e=r
else s.b=r
if(r==null)t.f=s
else r.c=s;--t.a
t.bi()},
aR(a){return J.b6(a)&1073741823},
aV(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.n(a[s].a,b))return s
return-1},
$ips:1}
A.eQ.prototype={}
A.c4.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.x(A.a9(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iV:1}
A.h.prototype={
gp(a){return new A.l(a,this.gk(a),A.ax(a).i("l<h.E>"))},
L(a,b){return this.h(a,b)},
gE(a){return this.gk(a)===0},
gR(a){return!this.gE(a)},
gF(a){if(this.gk(a)===0)throw A.x(A.ah())
return this.h(a,0)},
gac(a){if(this.gk(a)===0)throw A.x(A.ah())
return this.h(a,this.gk(a)-1)},
A(a,b){var t,s=this.gk(a)
for(t=0;t<s;++t){if(J.n(this.h(a,t),b))return!0
if(s!==this.gk(a))throw A.x(A.a9(a))}return!1},
af(a,b){var t,s
A.ax(a).i("z(h.E)").a(b)
t=this.gk(a)
for(s=0;s<t;++s){if(!b.$1(this.h(a,s)))return!1
if(t!==this.gk(a))throw A.x(A.a9(a))}return!0},
X(a,b){var t,s
A.ax(a).i("z(h.E)").a(b)
t=this.gk(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gk(a))throw A.x(A.a9(a))}return!1},
J(a,b){var t
if(this.gk(a)===0)return""
t=A.nW("",a,b)
return t.charCodeAt(0)==0?t:t},
ag(a,b){var t=A.ax(a)
return new A.D(a,t.i("z(h.E)").a(b),t.i("D<h.E>"))},
D(a,b,c,d){var t,s,r
d.a(b)
A.ax(a).O(d).i("1(1,h.E)").a(c)
t=this.gk(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gk(a))throw A.x(A.a9(a))}return s},
a_(a,b){return A.bF(a,b,null,A.ax(a).i("h.E"))},
av(a,b){var t,s,r,q,p=this
if(p.gE(a)){t=J.nG(0,A.ax(a).i("h.E"))
return t}s=p.h(a,0)
r=A.b_(p.gk(a),s,!0,A.ax(a).i("h.E"))
for(q=1;q<p.gk(a);++q)B.a.l(r,q,p.h(a,q))
return r},
am(a){return this.av(a,!0)},
n(a,b){var t
A.ax(a).i("h.E").a(b)
t=this.gk(a)
this.sk(a,t+1)
this.l(a,t,b)},
aE(a,b){return new A.aG(a,A.ax(a).i("@<h.E>").O(b).i("aG<1,2>"))},
cq(a,b,c,d){var t,s,r=A.ax(a)
r.i("h.E?").a(d)
t=d==null?r.i("h.E").a(d):d
A.eC(b,c,this.gk(a))
for(s=b;s<c;++s)this.l(a,s,t)},
aL(a,b,c,d,e){var t,s,r,q,p
A.ax(a).i("q<h.E>").a(d)
A.eC(b,c,this.gk(a))
t=c-b
if(t===0)return
A.aK(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.e1(d,e).av(0,!1)
s=0}if(s+t>r.length)throw A.x(A.to())
if(s<b)for(q=t-1;q>=0;--q){p=s+q
if(!(p<r.length))return A.i(r,p)
this.l(a,b+q,r[p])}else for(q=0;q<t;++q){p=s+q
if(!(p<r.length))return A.i(r,p)
this.l(a,b+q,r[p])}},
t(a){return A.nF(a,"[","]")},
$iP:1,
$iq:1,
$it:1}
A.a1.prototype={
V(a,b){var t,s,r,q=A.E(this)
q.i("~(a1.K,a1.V)").a(b)
for(t=this.gS(),t=t.gp(t),q=q.i("a1.V");t.j();){s=t.gm()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
a4(a,b){var t,s=this,r=A.E(s)
r.i("a1.K").a(a)
r.i("a1.V()").a(b)
if(s.I(a)){t=s.h(0,a)
return t==null?r.i("a1.V").a(t):t}r=b.$0()
s.l(0,a,r)
return r},
gP(){return this.gS().bK(0,new A.j0(this),A.E(this).i("Z<a1.K,a1.V>"))},
ba(a,b){var t,s,r,q,p,o=this,n=A.E(o)
n.i("z(a1.K,a1.V)").a(b)
t=A.c([],n.i("H<a1.K>"))
for(s=o.gS(),s=s.gp(s),n=n.i("a1.V");s.j();){r=s.gm()
q=o.h(0,r)
if(b.$2(r,q==null?n.a(q):q))B.a.n(t,r)}for(n=t.length,p=0;p<t.length;t.length===n||(0,A.G)(t),++p)o.Z(0,t[p])},
I(a){return this.gS().A(0,a)},
gk(a){var t=this.gS()
return t.gk(t)},
gE(a){var t=this.gS()
return t.gE(t)},
gR(a){var t=this.gS()
return!t.gE(t)},
gaz(){return new A.dn(this,A.E(this).i("dn<a1.K,a1.V>"))},
t(a){return A.j1(this)},
$ip:1}
A.j0.prototype={
$1(a){var t=this.a,s=A.E(t)
s.i("a1.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("a1.V").a(t)
return new A.Z(a,t,s.i("Z<a1.K,a1.V>"))},
$S(){return A.E(this.a).i("Z<a1.K,a1.V>(a1.K)")}}
A.j2.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.j(a)
s.a=(s.a+=t)+": "
t=A.j(b)
s.a+=t},
$S:39}
A.dn.prototype={
gk(a){var t=this.a
return t.gk(t)},
gE(a){var t=this.a
return t.gE(t)},
gR(a){var t=this.a
return t.gR(t)},
gF(a){var t=this.a,s=t.gS()
s=t.h(0,s.gF(s))
return s==null?this.$ti.y[1].a(s):s},
gp(a){var t=this.a,s=t.gS()
return new A.dp(s.gp(s),t,this.$ti.i("dp<1,2>"))}}
A.dp.prototype={
j(){var t=this,s=t.a
if(s.j()){t.c=t.b.h(0,s.gm())
return!0}t.c=null
return!1},
gm(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iV:1}
A.dX.prototype={
l(a,b,c){var t=this.$ti
t.c.a(b)
t.y[1].a(c)
throw A.x(A.b3("Cannot modify unmodifiable map"))},
a4(a,b){var t=this.$ti
t.c.a(a)
t.i("2()").a(b)
throw A.x(A.b3("Cannot modify unmodifiable map"))}}
A.bV.prototype={
h(a,b){return this.a.h(0,b)},
l(a,b,c){var t=this.$ti
this.a.l(0,t.c.a(b),t.y[1].a(c))},
a4(a,b){var t=this.$ti
return this.a.a4(t.c.a(a),t.i("2()").a(b))},
I(a){return this.a.I(a)},
V(a,b){this.a.V(0,this.$ti.i("~(1,2)").a(b))},
gE(a){return this.a.a===0},
gk(a){return this.a.a},
gS(){var t=this.a
return new A.ab(t,t.$ti.i("ab<1>"))},
t(a){return A.j1(this.a)},
gaz(){var t=this.a
return new A.ac(t,t.$ti.i("ac<2>"))},
gP(){var t=this.a
return new A.a4(t,t.$ti.i("a4<1,2>"))},
$ip:1}
A.de.prototype={}
A.bD.prototype={
gE(a){return this.gk(this)===0},
gR(a){return this.gk(this)!==0},
v(a,b){var t
for(t=J.a5(A.E(this).i("q<1>").a(b));t.j();)this.n(0,t.gm())},
bJ(a){var t,s,r=this.aw(0)
for(t=this.gp(this);t.j();){s=t.gm()
if(!a.A(0,s))r.Z(0,s)}return r},
t(a){return A.nF(this,"{","}")},
af(a,b){var t
A.E(this).i("z(1)").a(b)
for(t=this.gp(this);t.j();)if(!b.$1(t.gm()))return!1
return!0},
a_(a,b){return A.pM(this,b,A.E(this).c)},
gF(a){var t=this.gp(this)
if(!t.j())throw A.x(A.ah())
return t.gm()},
L(a,b){var t,s
A.aK(b,"index")
t=this.gp(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.x(A.iN(b,b-s,this,"index"))},
$iP:1,
$iq:1,
$ian:1}
A.dQ.prototype={
bJ(a){var t,s,r,q=this,p=q.bs()
for(t=A.uH(q,q.r,A.E(q).c),s=t.$ti.c;t.j();){r=t.d
if(r==null)r=s.a(r)
if(a.A(0,r))p.n(0,r)}return p},
aw(a){var t=this.bs()
t.v(0,this)
return t}}
A.cx.prototype={}
A.dm.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.c5(b):t}},
gk(a){return this.b==null?this.c.a:this.ai().length},
gE(a){return this.gk(0)===0},
gR(a){return this.gk(0)>0},
gS(){if(this.b==null){var t=this.c
return new A.ab(t,A.E(t).i("ab<1>"))}return new A.eP(this)},
gaz(){var t,s=this
if(s.b==null){t=s.c
return new A.ac(t,A.E(t).i("ac<2>"))}return A.nL(s.ai(),new A.kT(s),u.N,u.z)},
l(a,b,c){var t,s,r=this
if(r.b==null)r.c.l(0,b,c)
else if(r.I(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.bB().l(0,b,c)},
I(a){if(this.b==null)return this.c.I(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
a4(a,b){var t
u.fO.a(b)
if(this.I(a))return this.h(0,a)
t=b.$0()
this.l(0,a,t)
return t},
Z(a,b){if(this.b!=null&&!this.I(b))return null
return this.bB().Z(0,b)},
V(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.V(0,b)
t=p.ai()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.mO(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.x(A.a9(p))}},
ai(){var t=u.g.a(this.c)
if(t==null)t=this.c=A.c(Object.keys(this.a),u.s)
return t},
bB(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.M(u.N,u.z)
s=o.ai()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.l(0,p,o.h(0,p))}if(q===0)B.a.n(s,"")
else B.a.ck(s)
o.a=o.b=null
return o.c=t},
c5(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.mO(this.a[a])
return this.b[a]=t}}
A.kT.prototype={
$1(a){return this.a.h(0,A.f(a))},
$S:35}
A.eP.prototype={
gk(a){return this.a.gk(0)},
L(a,b){var t=this.a
if(t.b==null)t=t.gS().L(0,b)
else{t=t.ai()
if(!(b>=0&&b<t.length))return A.i(t,b)
t=t[b]}return t},
gp(a){var t=this.a
if(t.b==null){t=t.gS()
t=t.gp(t)}else{t=t.ai()
t=new J.bc(t,t.length,A.Y(t).i("bc<1>"))}return t},
A(a,b){return this.a.I(b)}}
A.e8.prototype={}
A.ea.prototype={}
A.cU.prototype={
t(a){var t=A.bP(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.em.prototype={
t(a){return"Cyclic error in JSON stringify"}}
A.iR.prototype={
cl(a,b){var t=A.vB(a,this.gcm().a)
return t},
cn(a,b){var t=A.uG(a,this.gco().b,null)
return t},
gco(){return B.a6},
gcm(){return B.a5}}
A.iT.prototype={}
A.iS.prototype={}
A.kV.prototype={
bN(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.f.B(a,s,r)
s=r+1
p=A.as(92)
t.a+=p
p=A.as(117)
t.a+=p
p=A.as(100)
t.a+=p
p=q>>>8&15
p=A.as(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.as(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.as(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.f.B(a,s,r)
s=r+1
p=A.as(92)
t.a+=p
switch(q){case 8:p=A.as(98)
t.a+=p
break
case 9:p=A.as(116)
t.a+=p
break
case 10:p=A.as(110)
t.a+=p
break
case 12:p=A.as(102)
t.a+=p
break
case 13:p=A.as(114)
t.a+=p
break
default:p=A.as(117)
t.a+=p
p=A.as(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.as(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.as(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.f.B(a,s,r)
s=r+1
p=A.as(92)
t.a+=p
p=A.as(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.f.B(a,s,n)},
aP(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.x(new A.em(a,null))}B.a.n(t,a)},
aK(a){var t,s,r,q,p=this
if(p.bM(a))return
p.aP(a)
try{t=p.b.$1(a)
if(!p.bM(t)){r=A.pp(a,null,p.gbt())
throw A.x(r)}r=p.a
if(0>=r.length)return A.i(r,-1)
r.pop()}catch(q){s=A.qE(q)
r=A.pp(a,s,p.gbt())
throw A.x(r)}},
bM(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.B.t(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bN(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.aP(a)
r.cF(a)
t=r.a
if(0>=t.length)return A.i(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aP(a)
s=r.cG(a)
t=r.a
if(0>=t.length)return A.i(t,-1)
t.pop()
return s}else return!1},
cF(a){var t,s,r=this.c
r.a+="["
t=J.Q(a)
if(t.gR(a)){this.aK(t.h(a,0))
for(s=1;s<t.gk(a);++s){r.a+=","
this.aK(t.h(a,s))}}r.a+="]"},
cG(a){var t,s,r,q,p,o,n=this,m={}
if(a.gE(a)){n.c.a+="{}"
return!0}t=a.gk(a)*2
s=A.b_(t,null,!1,u.Q)
r=m.a=0
m.b=!0
a.V(0,new A.kW(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bN(A.f(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.i(s,o)
n.aK(s[o])}q.a+="}"
return!0}}
A.kW.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.l(t,s.a++,a)
B.a.l(t,s.a++,b)},
$S:39}
A.kU.prototype={
gbt(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.kr.prototype={
bF(a){var t,s,r,q=a.length,p=A.eC(0,null,q)
if(p===0)return new Uint8Array(0)
t=new Uint8Array(p*3)
s=new A.l1(t)
if(s.c2(a,0,p)!==p){r=p-1
if(!(r>=0&&r<q))return A.i(a,r)
s.b0()}return B.j.be(t,0,s.b)}}
A.l1.prototype={
b0(){var t,s=this,r=s.c,q=s.b,p=s.b=q+1
r.$flags&2&&A.O(r)
t=r.length
if(!(q<t))return A.i(r,q)
r[q]=239
q=s.b=p+1
if(!(p<t))return A.i(r,p)
r[p]=191
s.b=q+1
if(!(q<t))return A.i(r,q)
r[q]=189},
cf(a,b){var t,s,r,q,p,o=this
if((b&64512)===56320){t=65536+((a&1023)<<10)|b&1023
s=o.c
r=o.b
q=o.b=r+1
s.$flags&2&&A.O(s)
p=s.length
if(!(r<p))return A.i(s,r)
s[r]=t>>>18|240
r=o.b=q+1
if(!(q<p))return A.i(s,q)
s[q]=t>>>12&63|128
q=o.b=r+1
if(!(r<p))return A.i(s,r)
s[r]=t>>>6&63|128
o.b=q+1
if(!(q<p))return A.i(s,q)
s[q]=t&63|128
return!0}else{o.b0()
return!1}},
c2(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(b!==c){t=c-1
if(!(t>=0&&t<a.length))return A.i(a,t)
t=(a.charCodeAt(t)&64512)===55296}else t=!1
if(t)--c
for(t=l.c,s=t.$flags|0,r=t.length,q=a.length,p=b;p<c;++p){if(!(p<q))return A.i(a,p)
o=a.charCodeAt(p)
if(o<=127){n=l.b
if(n>=r)break
l.b=n+1
s&2&&A.O(t)
t[n]=o}else{n=o&64512
if(n===55296){if(l.b+4>r)break
n=p+1
if(!(n<q))return A.i(a,n)
if(l.cf(o,a.charCodeAt(n)))p=n}else if(n===56320){if(l.b+3>r)break
l.b0()}else if(o<=2047){n=l.b
m=n+1
if(m>=r)break
l.b=m
s&2&&A.O(t)
if(!(n<r))return A.i(t,n)
t[n]=o>>>6|192
l.b=m+1
t[m]=o&63|128}else{n=l.b
if(n+2>=r)break
m=l.b=n+1
s&2&&A.O(t)
if(!(n<r))return A.i(t,n)
t[n]=o>>>12|224
n=l.b=m+1
if(!(m<r))return A.i(t,m)
t[m]=o>>>6&63|128
l.b=n+1
if(!(n<r))return A.i(t,n)
t[n]=o&63|128}}}return p}}
A.ai.prototype={
a6(a){var t,s,r=this,q=r.c
if(q===0)return r
t=!r.a
s=r.b
q=A.aN(q,s)
return new A.ai(q===0?!1:t,s,q)},
bY(a){var t,s,r,q,p,o,n,m=this.c
if(m===0)return $.bb()
t=m+a
s=this.b
r=new Uint16Array(t)
for(q=m-1,p=s.length;q>=0;--q){o=q+a
if(!(q<p))return A.i(s,q)
n=s[q]
if(!(o>=0&&o<t))return A.i(r,o)
r[o]=n}p=this.a
o=A.aN(t,r)
return new A.ai(o===0?!1:p,r,o)},
bZ(a){var t,s,r,q,p,o,n,m,l=this,k=l.c
if(k===0)return $.bb()
t=k-a
if(t<=0)return l.a?$.oq():$.bb()
s=l.b
r=new Uint16Array(t)
for(q=s.length,p=a;p<k;++p){o=p-a
if(!(p>=0&&p<q))return A.i(s,p)
n=s[p]
if(!(o<t))return A.i(r,o)
r[o]=n}o=l.a
n=A.aN(t,r)
m=new A.ai(n===0?!1:o,r,n)
if(o)for(p=0;p<a;++p){if(!(p<q))return A.i(s,p)
if(s[p]!==0)return m.a7(0,$.cD())}return m},
a0(a,b){var t,s,r,q,p,o=this
if(b<0)throw A.x(A.cF("shift-amount must be posititve "+b))
t=o.c
if(t===0)return o
s=B.c.q(b,16)
if(B.c.C(b,16)===0)return o.bY(s)
r=t+s+1
q=new Uint16Array(r)
A.q0(o.b,t,b,q)
t=o.a
p=A.aN(r,q)
return new A.ai(p===0?!1:t,q,p)},
ad(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(b<0)throw A.x(A.cF("shift-amount must be posititve "+b))
t=k.c
if(t===0)return k
s=B.c.q(b,16)
r=B.c.C(b,16)
if(r===0)return k.bZ(s)
q=t-s
if(q<=0)return k.a?$.oq():$.bb()
p=k.b
o=new Uint16Array(q)
A.uE(p,t,b,o)
t=k.a
n=A.aN(q,o)
m=new A.ai(n===0?!1:t,o,n)
if(t){t=p.length
if(!(s>=0&&s<t))return A.i(p,s)
if((p[s]&B.c.a0(1,r)-1)>>>0!==0)return m.a7(0,$.cD())
for(l=0;l<s;++l){if(!(l<t))return A.i(p,l)
if(p[l]!==0)return m.a7(0,$.cD())}}return m},
u(a,b){var t,s
u.cl.a(b)
t=this.a
if(t===b.a){s=A.kL(this.b,this.c,b.b,b.c)
return t?0-s:s}return t?-1:1},
aO(a,b){var t,s,r,q=this,p=q.c,o=a.c
if(p<o)return a.aO(q,b)
if(p===0)return $.bb()
if(o===0)return q.a===b?q:q.a6(0)
t=p+1
s=new Uint16Array(t)
A.uC(q.b,p,a.b,o,s)
r=A.aN(t,s)
return new A.ai(r===0?!1:b,s,r)},
aB(a,b){var t,s,r,q=this,p=q.c
if(p===0)return $.bb()
t=a.c
if(t===0)return q.a===b?q:q.a6(0)
s=new Uint16Array(p)
A.eM(q.b,p,a.b,t,s)
r=A.aN(p,s)
return new A.ai(r===0?!1:b,s,r)},
aa(a,b){var t,s,r=this,q=r.c
if(q===0)return b
t=b.c
if(t===0)return r
s=r.a
if(s===b.a)return r.aO(b,s)
if(A.kL(r.b,q,b.b,t)>=0)return r.aB(b,s)
return b.aB(r,!s)},
a7(a,b){var t,s,r=this,q=r.c
if(q===0)return b.a6(0)
t=b.c
if(t===0)return r
s=r.a
if(s!==b.a)return r.aO(b,s)
if(A.kL(r.b,q,b.b,t)>=0)return r.aB(b,s)
return b.aB(r,!s)},
ab(a,b){var t,s,r,q,p,o,n,m=this.c,l=b.c
if(m===0||l===0)return $.bb()
t=m+l
s=this.b
r=b.b
q=new Uint16Array(t)
for(p=r.length,o=0;o<l;){if(!(o<p))return A.i(r,o)
A.q1(r[o],s,0,q,o,m);++o}p=this.a!==b.a
n=A.aN(t,q)
return new A.ai(n===0?!1:p,q,n)},
aS(a){var t,s,r,q
if(this.c<a.c)return $.bb()
this.bl(a)
t=$.o3.a1()-$.dj.a1()
s=A.o5($.o2.a1(),$.dj.a1(),$.o3.a1(),t)
r=A.aN(t,s)
q=new A.ai(!1,s,r)
return this.a!==a.a&&r>0?q.a6(0):q},
bu(a){var t,s,r,q=this
if(q.c<a.c)return q
q.bl(a)
t=A.o5($.o2.a1(),0,$.dj.a1(),$.dj.a1())
s=A.aN($.dj.a1(),t)
r=new A.ai(!1,t,s)
if($.o4.a1()>0)r=r.ad(0,$.o4.a1())
return q.a&&r.c>0?r.a6(0):r},
bl(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c
if(c===$.pY&&a.c===$.q_&&d.b===$.pX&&a.b===$.pZ)return
t=a.b
s=a.c
r=s-1
if(!(r>=0&&r<t.length))return A.i(t,r)
q=16-B.c.ga3(t[r])
if(q>0){p=new Uint16Array(s+5)
o=A.pW(t,s,q,p)
n=new Uint16Array(c+5)
m=A.pW(d.b,c,q,n)}else{n=A.o5(d.b,0,c,c+2)
o=s
p=t
m=c}r=o-1
if(!(r>=0&&r<p.length))return A.i(p,r)
l=p[r]
k=m-o
j=new Uint16Array(m)
i=A.o6(p,o,k,j)
h=m+1
r=n.$flags|0
if(A.kL(n,m,j,i)>=0){r&2&&A.O(n)
if(!(m>=0&&m<n.length))return A.i(n,m)
n[m]=1
A.eM(n,h,j,i,n)}else{r&2&&A.O(n)
if(!(m>=0&&m<n.length))return A.i(n,m)
n[m]=0}r=o+2
g=new Uint16Array(r)
if(!(o>=0&&o<r))return A.i(g,o)
g[o]=1
A.eM(g,o+1,p,o,g)
f=m-1
for(r=n.length;k>0;){e=A.uD(l,n,f);--k
A.q1(e,g,0,n,k,o)
if(!(f>=0&&f<r))return A.i(n,f)
if(n[f]<e){i=A.o6(g,o,k,j)
A.eM(n,h,j,i,n)
while(--e,n[f]<e)A.eM(n,h,j,i,n)}--f}$.pX=d.b
$.pY=c
$.pZ=t
$.q_=s
$.o2.b=n
$.o3.b=h
$.dj.b=o
$.o4.b=q},
gM(a){var t,s,r,q,p=new A.kM(),o=this.c
if(o===0)return 6707
t=this.a?83585:429689
for(s=this.b,r=s.length,q=0;q<o;++q){if(!(q<r))return A.i(s,q)
t=p.$2(t,s[q])}return new A.kN().$1(t)},
T(a,b){if(b==null)return!1
return b instanceof A.ai&&this.u(0,b)===0},
W(a,b){if(b.c===0)throw A.x(B.t)
return this.aS(b)},
gbc(a){if(this.c===0)return 0
return this.a?-1:1},
au(a){var t,s,r,q
for(t=this.c-1,s=this.b,r=s.length,q=0;t>=0;--t){if(!(t<r))return A.i(s,t)
q=q*65536+s[t]}return this.a?-q:q},
t(a){var t,s,r,q,p,o=this,n=o.c
if(n===0)return"0"
if(n===1){if(o.a){n=o.b
if(0>=n.length)return A.i(n,0)
return B.c.t(-n[0])}n=o.b
if(0>=n.length)return A.i(n,0)
return B.c.t(n[0])}t=A.c([],u.s)
n=o.a
s=n?o.a6(0):o
while(s.c>1){r=$.qT()
if(r.c===0)A.a8(B.t)
q=s.bu(r).t(0)
B.a.n(t,q)
p=q.length
if(p===1)B.a.n(t,"000")
if(p===2)B.a.n(t,"00")
if(p===3)B.a.n(t,"0")
s=s.aS(r)}r=s.b
if(0>=r.length)return A.i(r,0)
B.a.n(t,B.c.t(r[0]))
if(n)B.a.n(t,"-")
return new A.bj(t,u.bJ).aG(0)},
$ibu:1,
$iaz:1}
A.kM.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:4}
A.kN.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:60}
A.n_.prototype={
$2(a,b){this.a.l(0,u.F.a(a).a,b)},
$S:47}
A.jm.prototype={
$2(a,b){var t,s,r
u.F.a(a)
t=this.b
s=this.a
r=(t.a+=s.a)+a.a
t.a=r
t.a=r+": "
r=A.bP(b)
t.a+=r
s.a=", "},
$S:47}
A.bd.prototype={
H(a){var t=1000,s=B.c.C(a,t),r=B.c.q(a-s,t),q=this.b+s,p=B.c.C(q,t)
return new A.bd(A.oX(this.a+B.c.q(q-p,t)+r,p),p,this.c)},
N(a){return A.oY(0,this.b-a.b,this.a-a.a)},
T(a,b){if(b==null)return!1
return b instanceof A.bd&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gM(a){return A.jo(this.a,this.b,B.l,B.l)},
u(a,b){var t
u.df.a(b)
t=B.c.u(this.a,b.a)
if(t!==0)return t
return B.c.u(this.b,b.b)},
t(a){var t=this,s=A.oW(A.eu(t)),r=A.be(A.nO(t)),q=A.be(A.nN(t)),p=A.be(A.px(t)),o=A.be(A.pz(t)),n=A.be(A.pA(t)),m=A.fQ(A.py(t)),l=t.b,k=l===0?"":A.fQ(l)
l=s+"-"+r
if(t.c)return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
G(){var t=this,s=A.eu(t)>=-9999&&A.eu(t)<=9999?A.oW(A.eu(t)):A.rQ(A.eu(t)),r=A.be(A.nO(t)),q=A.be(A.nN(t)),p=A.be(A.px(t)),o=A.be(A.pz(t)),n=A.be(A.pA(t)),m=A.fQ(A.py(t)),l=t.b,k=l===0?"":A.fQ(l)
l=s+"-"+r
if(t.c)return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k},
$iaz:1}
A.fR.prototype={
$1(a){if(a==null)return 0
return A.br(a)},
$S:26}
A.fS.prototype={
$1(a){var t,s,r
if(a==null)return 0
for(t=a.length,s=0,r=0;r<6;++r){s*=10
if(r<t){if(!(r<t))return A.i(a,r)
s+=a.charCodeAt(r)^48}}return s},
$S:26}
A.bO.prototype={
T(a,b){if(b==null)return!1
return b instanceof A.bO&&this.a===b.a},
gM(a){return B.c.gM(this.a)},
u(a,b){return B.c.u(this.a,u.fu.a(b).a)},
t(a){var t,s,r,q,p,o=this.a,n=B.c.q(o,36e8),m=o%36e8
if(o<0){n=0-n
o=0-m
t="-"}else{o=m
t=""}s=B.c.q(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.c.q(o,1e6)
p=q<10?"0":""
return t+n+":"+r+s+":"+p+q+"."+B.f.aH(B.c.t(o%1e6),6,"0")},
$iaz:1}
A.kQ.prototype={
t(a){return this.bm()}}
A.a3.prototype={}
A.e2.prototype={
t(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bP(t)
return"Assertion failed"}}
A.db.prototype={}
A.b7.prototype={
gaU(){return"Invalid argument"+(!this.a?"(s)":"")},
gaT(){return""},
t(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.j(q),o=t.gaU()+r+p
if(!t.a)return o
return o+t.gaT()+": "+A.bP(t.gb8())},
gb8(){return this.b}}
A.d4.prototype={
gb8(){return A.qg(this.b)},
gaU(){return"RangeError"},
gaT(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.j(r):""
else if(r==null)t=": Not greater than or equal to "+A.j(s)
else if(r>s)t=": Not in inclusive range "+A.j(s)+".."+A.j(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.j(s)
return t}}
A.ee.prototype={
gb8(){return A.e(this.b)},
gaU(){return"RangeError"},
gaT(){if(A.e(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gk(a){return this.f}}
A.er.prototype={
t(a){var t,s,r,q,p,o,n,m,l=this,k={},j=new A.bZ("")
k.a=""
t=l.c
for(s=t.length,r=0,q="",p="";r<s;++r,p=", "){o=t[r]
j.a=q+p
q=A.bP(o)
q=j.a+=q
k.a=", "}l.d.V(0,new A.jm(k,j))
n=A.bP(l.a)
m=j.t(0)
return"NoSuchMethodError: method not found: '"+l.b.a+"'\nReceiver: "+n+"\nArguments: ["+m+"]"}}
A.df.prototype={
t(a){return"Unsupported operation: "+this.a}}
A.eH.prototype={
t(a){return"UnimplementedError: "+this.a}}
A.cm.prototype={
t(a){return"Bad state: "+this.a}}
A.e9.prototype={
t(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bP(t)+"."}}
A.es.prototype={
t(a){return"Out of Memory"},
$ia3:1}
A.d8.prototype={
t(a){return"Stack Overflow"},
$ia3:1}
A.kR.prototype={
t(a){return"Exception: "+this.a}}
A.hb.prototype={
t(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.f.B(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.eg.prototype={
t(a){return"IntegerDivisionByZeroException"},
$ia3:1}
A.q.prototype={
aE(a,b){return A.no(this,A.E(this).i("q.E"),b)},
bK(a,b,c){var t=A.E(this)
return A.nL(this,t.O(c).i("1(q.E)").a(b),t.i("q.E"),c)},
ag(a,b){var t=A.E(this)
return new A.D(this,t.i("z(q.E)").a(b),t.i("D<q.E>"))},
A(a,b){var t
for(t=this.gp(this);t.j();)if(J.n(t.gm(),b))return!0
return!1},
ar(a,b){var t,s
A.E(this).i("q.E(q.E,q.E)").a(b)
t=this.gp(this)
if(!t.j())throw A.x(A.ah())
s=t.gm()
while(t.j())s=b.$2(s,t.gm())
return s},
D(a,b,c,d){var t,s
d.a(b)
A.E(this).O(d).i("1(1,q.E)").a(c)
for(t=this.gp(this),s=b;t.j();)s=c.$2(s,t.gm())
return s},
J(a,b){var t,s,r=this.gp(this)
if(!r.j())return""
t=J.bs(r.gm())
if(!r.j())return t
if(b.length===0){s=t
do s+=J.bs(r.gm())
while(r.j())}else{s=t
do s=s+b+J.bs(r.gm())
while(r.j())}return s.charCodeAt(0)==0?s:s},
X(a,b){var t
A.E(this).i("z(q.E)").a(b)
for(t=this.gp(this);t.j();)if(b.$1(t.gm()))return!0
return!1},
av(a,b){var t=A.E(this).i("q.E")
if(b)t=A.X(this,t)
else{t=A.X(this,t)
t.$flags=1
t=t}return t},
aw(a){return A.nK(this,A.E(this).i("q.E"))},
gk(a){var t,s=this.gp(this)
for(t=0;s.j();)++t
return t},
gE(a){return!this.gp(this).j()},
gR(a){return!this.gE(this)},
a_(a,b){return A.pM(this,b,A.E(this).i("q.E"))},
gF(a){var t=this.gp(this)
if(!t.j())throw A.x(A.ah())
return t.gm()},
L(a,b){var t,s
A.aK(b,"index")
t=this.gp(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.x(A.iN(b,b-s,this,"index"))},
t(a){return A.tp(this,"(",")")}}
A.Z.prototype={
t(a){return"MapEntry("+A.j(this.a)+": "+A.j(this.b)+")"}}
A.bX.prototype={
gM(a){return A.K.prototype.gM.call(this,0)},
t(a){return"null"}}
A.K.prototype={$iK:1,
T(a,b){return this===b},
gM(a){return A.ev(this)},
t(a){return"Instance of '"+A.ew(this)+"'"},
bL(a,b){throw A.x(A.pv(this,u.c4.a(b)))},
ga5(a){return A.wv(this)},
toString(){return this.t(this)}}
A.bZ.prototype={
gk(a){return this.a.length},
t(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$iug:1}
A.f2.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a.h(0,"party_id"))},
$S:1}
A.f3.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.f.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.f4.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.f.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.f5.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.f6.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.f7.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.jr.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=this.a,a=A.cO(A.ia(b,"weight"),u.P),a0=A.o(a==null?c:J.I(a,"g"))
a=this.b
t=A.tg(a,A.f(b.h(0,"id")))
s=A.th(a,b)
a=A.c([],u.X)
for(r=this.c,q=A.cz(r.h(0,"lines")),p=q.$ti,q=new A.l(q,q.gk(0),p.i("l<h.E>")),o=u.N,n=u.z,m=t==null,p=p.i("h.E");q.j();){l=q.d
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
a.push(A.r(["name",k,"g",A.oP(g,j,i,h,s,l==null?0:l,a0)],o,n))}q=A.c([],u.k)
for(p=a.length,f=0;f<a.length;a.length===p||(0,A.G)(a),++f)q.push(A.o(a[f].h(0,"g")))
e=A.o(r.h(0,"morning"))
if(B.a.A(q,c))d=c
else{r=new A.aG(q,u.cg)
d=r.D(r,0,new A.jq(),u.S)}b=b.h(0,"id")
if(d==null||e==null)r=c
else{r=u.t
q=A.c([d,e],r)
r=A.c([100],r)
r=A.C(A.m(q),A.m(r))}return A.r(["animal_id",b,"weight_g",a0,"milk_ml",t,"pregnant",s,"lines",a,"g",d,"morning_g",r],o,n)},
$S:14}
A.jq.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fT.prototype={
$2(a,b){var t=u.x
return B.f.u(t.a(a).a,t.a(b).a)},
$S:45}
A.iU.prototype={
$1(a){var t
u.P.a(a)
t=A.o(a.h(0,"feed_g"))
return(t==null?0:t)>0&&B.f.u(A.f(a.h(0,"on")),this.a)<0},
$S:1}
A.iY.prototype={
$2(a,b){return J.nk(u.eo.a(a),0,new A.iZ(b),u.S)},
$S:94}
A.iZ.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.iV.prototype={
$2(a,b){var t
A.e(a)
t=this.a.h(0,u.P.a(b).h(0,"on"))
return a+(t==null?this.b:t)},
$S:7}
A.iW.prototype={
$1(a){return B.f.u(A.f(u.P.a(a).h(0,"on")),A.U(this.a,-7))>=0},
$S:1}
A.iX.prototype={
$1(a){return J.n(u.P.a(a).h(0,"written"),!0)},
$S:1}
A.fi.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return t==null?0:t},
$S:9}
A.fd.prototype={
$1(a){var t,s,r=u.P
r.a(a)
t=this.a
s=!1
if(J.n(a.h(0,"kind"),t.h(0,"kind")))if(!J.n(a.h(0,"id"),t.h(0,"id"))){r=u.g.a(r.a(a.h(0,"figures")).h(0,"weights"))
r=J.a6(r==null?B.h:r)>1}else r=s
else r=s
return r},
$S:1}
A.fe.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.ff.prototype={
$2(a,b){var t,s
A.f(a)
A.e(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.l(0,a,s)
return s},
$S:30}
A.fg.prototype={
$2(a,b){var t,s
A.f(a)
A.e(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.l(0,a,s)
return s},
$S:30}
A.fh.prototype={
$2(a,b){var t,s=u.l
s.a(a)
s.a(b)
s=b.b
t=a.b
return s!==t?s-t:B.f.u(a.a,b.a)},
$S:91}
A.jF.prototype={
$1(a){var t,s="placed_on"
u.P.a(a)
t=this.a
return J.n(a.h(0,"kind"),t.h(0,"kind"))&&!J.n(a.h(0,"id"),t.h(0,"id"))&&B.f.u(A.f(a.h(0,s)),A.f(t.h(0,s)))<0},
$S:1}
A.jJ.prototype={
$2(a,b){var t,s,r="profit_p"
u.P.a(a)
switch(b){case"profit_each_p":if(A.a0(a.h(0,r))){t=u.t
s=A.c([A.e(a.h(0,r))],t)
t=A.c([A.e(a.h(0,"placed"))],t)
t=A.C(A.m(s),A.m(t))}else t=null
break
default:t=A.o(a.h(0,b))
break}return t},
$S:93}
A.jG.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.jH.prototype={
$1(a){return A.e(u.b.a(a).b)>0},
$S:31}
A.jI.prototype={
$2(a,b){var t=u.b
t.a(a)
return B.c.u(A.e(t.a(b).b),A.e(a.b))},
$S:32}
A.jD.prototype={
$1(a){return B.a.X(this.a,new A.jE(a))},
$S:8}
A.jE.prototype={
$1(a){u.P.a(a)
return J.n(a.h(0,"key"),this.a)&&J.n(a.h(0,"better"),!1)},
$S:1}
A.jB.prototype={
$1(a){return!J.n(u.b.a(a).a,"unknown")},
$S:31}
A.jC.prototype={
$2(a,b){var t=u.b
t.a(a)
return B.c.u(A.e(t.a(b).b),A.e(a.b))},
$S:32}
A.fy.prototype={
$1(a){return J.n(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.fG.prototype={
$1(a){var t,s=this.a
switch(s){case"feed":s=a
break
case"season":s=A.nS(a)
break
default:s=s==="shed"?"units":"parties"
s=A.bK(this.b.h(0,s))
t=s.$ti
t=A.aA(new A.D(s,t.i("z(h.E)").a(new A.fH(a)),t.i("D<h.E>")),u.P)
s=A.A(t==null?null:J.I(t,"name"))
break}return s},
$S:24}
A.fH.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.fE.prototype={
$2(a,b){var t,s,r,q
u.D.a(a)
u.b5.a(b)
t=u.t
s=A.c([],t)
for(r=J.a5(a);r.j();){q=b.$1(r.gm())
if(q!=null)s.push(q)}if(s.length===0)t=null
else{r=A.c([B.a.D(s,0,new A.fF(),u.S)],t)
t=A.c([s.length],t)
t=A.C(A.m(r),A.m(t))}return t},
$S:89}
A.fF.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fz.prototype={
$1(a){return A.o(u.P.a(a).h(0,"fcr_x100"))},
$S:15}
A.fA.prototype={
$1(a){return A.o(u.P.a(a).h(0,"death_x10"))},
$S:15}
A.fB.prototype={
$1(a){var t,s,r="profit_p"
u.P.a(a)
if(A.a0(a.h(0,r))){t=u.t
s=A.c([A.e(a.h(0,r))],t)
t=A.c([A.e(a.h(0,"placed"))],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
$S:15}
A.fC.prototype={
$1(a){return J.n(u.P.a(a).h(0,"enough"),!0)},
$S:1}
A.fI.prototype={
$1(a){var t
u.P.a(a)
t=A.o(a.h(0,"profit_each_p"))
if(t==null){t=A.o(a.h(0,"fcr_x100"))
t=-(t==null?1073741824:t)}return t},
$S:40}
A.fD.prototype={
$2(a,b){var t="enough",s=u.P
s.a(a)
s.a(b)
if(!J.n(a.h(0,t),b.h(0,t)))s=J.n(a.h(0,t),!0)?-1:1
else{s=this.a
s=J.nj(s.$1(b),s.$1(a))}return s},
$S:5}
A.fw.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a.a)},
$S:1}
A.fx.prototype={
$2(a,b){var t=u.l
t.a(a)
t.a(b)
return b.b>a.b?b:a},
$S:41}
A.f8.prototype={
$1(a){return J.n(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.f9.prototype={
$1(a){var t=u.P
return t.a(t.a(a).h(0,"figures"))},
$S:95}
A.fb.prototype={
$1(a){var t,s,r
u.hb.a(a)
t=J.Q(a)
if(t.gE(a))t=null
else{s=u.t
r=A.c([t.D(a,0,new A.fc(),u.S)],s)
s=A.c([t.gk(a)],s)
s=A.C(A.m(r),A.m(s))
t=s}return t},
$S:97}
A.fc.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fa.prototype={
$1(a){return A.e(u.P.a(a).h(0,"age_days"))},
$S:40}
A.fj.prototype={
$2(a,b){return u.dG.a(a).ab(0,A.eL(A.e(b)))},
$S:98}
A.fk.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fm.prototype={
$1(a){return u.C.a(a).c},
$S:18}
A.fn.prototype={
$1(a){return u.C.a(a).a},
$S:18}
A.fo.prototype={
$1(a){return u.C.a(a).b},
$S:18}
A.fq.prototype={
$1(a){return A.e(a)<0},
$S:44}
A.fr.prototype={
$2(a,b){var t,s,r,q
A.e(a)
A.e(b)
t=this.a
s=t.length
if(!(b>=0&&b<s))return A.i(t,b)
r=t[b]
if(!(a>=0&&a<s))return A.i(t,a)
q=B.c.u(r,t[a])
return q!==0?q:B.c.u(a,b)},
$S:4}
A.fl.prototype={
$2(a,b){var t=u.x
return B.f.u(t.a(a).a,t.a(b).a)},
$S:45}
A.fp.prototype={
$1(a){var t,s=this.b.h(0,a)
s.toString
t=u.t
s=A.c([this.a,A.aR(new A.ac(s,A.E(s).i("ac<2>")))],t)
t=A.c([1000],t)
return A.C(A.m(s),A.m(t))},
$S:9}
A.fJ.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a.h(0,"batch_id"))},
$S:1}
A.fO.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fL.prototype={
$1(a){return A.w(A.y(A.e(a)),null)},
$S:19}
A.fM.prototype={
$0(){var t,s,r,q,p=null,o=this.a,n=A.o(this.b.h(0,o.c)),m=this.c,l=A.o(m==null?p:m.h(0,o.c))
m=n==null
t=m||l==null?0:l-n
m=m?p:o.a.$1(n)
s=l==null?p:o.a.$1(l)
if(t===0)r=p
else{r=o.a
if(t>0){r=A.j(r.$1(t))+" \u09ac\u09c7\u09b6\u09bf"
q=A.j(o.a.$1(t))+" more"
r=$.a?r:q}else{q=-t
r=A.j(r.$1(q))+" \u0995\u09ae"
q=A.j(o.a.$1(q))+" less"
r=$.a?r:q}}return new A.dI([r,o.b,m,s])},
$S:61}
A.ft.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.fv.prototype={
$2(a,b){var t,s,r="owes_us_p",q=u.P
q.a(a)
q.a(b)
q=this.a
t=B.c.u(A.np(q,a),A.np(q,b))
if(t!==0)q=t
else{q=A.o(b.h(0,r))
if(q==null)q=0
s=A.o(a.h(0,r))
q=B.c.u(q,s==null?0:s)}return q},
$S:5}
A.fu.prototype={
$1(a){return A.f(a).length!==0},
$S:8}
A.fU.prototype={
$1(a){return B.f.u(A.f(u.P.a(a).h(0,"on")),this.a)>=0},
$S:1}
A.fV.prototype={
$1(a){return B.a.D(this.a,0,new A.fW(a),u.S)},
$S:9}
A.fW.prototype={
$2(a,b){return A.e(a)+A.ns(u.P.a(b),this.a)},
$S:7}
A.h2.prototype={
$2(a,b){var t,s=u.P
s.a(a)
s.a(b)
s=a.h(0,"on")
s=A.j(s==null?"":s)
t=b.h(0,"on")
return B.f.u(s,A.j(t==null?"":t))},
$S:5}
A.fX.prototype={
$3$times(a,b,c){var t,s,r=this.a,q=-a,p=A.U(r,q-6),o=A.U(r,q)
q=A.nr(this.b)
r=q.$ti
t=r.i("D<h.E>")
s=A.X(new A.D(q,r.i("z(h.E)").a(new A.fY(p,o,b)),t),t.i("q.E"))
if(s.length<3)r=null
else{r=u.t
q=A.c([B.a.D(s,0,new A.fZ(b),u.S),c],r)
r=A.c([s.length],r)
r=A.C(A.m(q),A.m(r))}return r},
$2(a,b){return this.$3$times(a,b,1)},
$S:79}
A.fY.prototype={
$1(a){var t
u.P.a(a)
t=A.f(a.h(0,"on"))
return B.f.u(t,this.a)>=0&&B.f.u(t,this.b)<=0&&A.ns(a,this.c)>0},
$S:1}
A.fZ.prototype={
$2(a,b){return A.e(a)+A.ns(u.P.a(b),this.a)},
$S:7}
A.h_.prototype={
$2(a,b){var t=u.f
t.a(a)
t.a(b)
return B.c.u(A.e(a.h(0,"day")),A.e(b.h(0,"day")))},
$S:86}
A.h0.prototype={
$1(a){return A.e(u.f.a(a).h(0,"day"))<=this.a},
$S:20}
A.h1.prototype={
$1(a){return A.e(u.f.a(a).h(0,"day"))>this.a},
$S:20}
A.n5.prototype={
$2(a,b){var t=this.a,s=t.$ti
return new A.D(t,s.i("z(h.E)").a(new A.n6(this.b,a)),s.i("D<h.E>")).D(0,0,new A.n7(b),u.S)},
$S:25}
A.n6.prototype={
$1(a){return B.c.q(A.B(A.f(u.P.a(a).h(0,"on"))+"T00:00:00Z").N(A.B(this.a+"T00:00:00Z")).a,864e8)<=this.b},
$S:1}
A.n7.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.n4.prototype={
$0(){var t,s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=l.length
if(!(k<j))return A.i(l,k)
t=l[k]
if(k===j-1)s=t
else{++k
if(!(k<j))return A.i(l,k)
s=l[k]}l=m.c
k=t.a
j=l===k
r=t.b
if(!j){q=s.b
p=u.t
o=A.c([Math.abs(q-r),l-k],p)
p=A.c([s.a-k],p)
p=A.C(A.m(o),A.m(p))
r+=p*(q<r?-1:1)}n=m.d?m.e.$2(l,"feed_g"):0
k=null
if(!(n===0)){q=m.e
p=q.$2(l,"dead")
if(typeof p!=="number")return A.aq(p)
q=q.$2(l,"culled")
if(typeof q!=="number")return A.aq(q)
q=(m.f-p-q)*r
if(q>0){k=u.t
p=A.c([n,100],k)
k=A.c([q],k)
k=A.C(A.m(p),A.m(k))}}return new A.dN([l,k,r,null,j])},
$S:92}
A.k.prototype={
b2(a){var t,s,r,q
u.P.a(a)
t=this.as
A:{if(t==null){s=!0
break A}r=t.a
q=t.b
s=q.length<=0
if(s){s=a.h(0,r)!=null
break A}s=B.a.A(q,a.h(0,r))
break A}return s},
al(){var t,s,r,q,p,o,n=this,m=A.c([],u.fy)
for(t=n.y,s=t.length,r=u.N,q=u.T,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
m.push(A.r(["value",o.b,"words",o.c,"icon",o.a],r,q))}t=A.c([],u.X)
for(s=n.Q,q=s.length,p=0;p<s.length;s.length===q||(0,A.G)(s),++p)t.push(s[p].al())
return A.r(["key",n.a,"title",n.b,"kind",n.c,"must",n.d,"unit",n.e,"places",n.f,"icon",n.w,"hint",n.x,"choices",m,"of",n.z,"lines",t,"least",n.r],r,u.z)}}
A.L.prototype={
al(){var t,s,r,q=this,p=A.c([],u.X)
for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)p.push(t[r].al())
return A.r(["type",q.a,"can",q.b,"icon",q.c,"title",q.d,"words",q.e,"dated",q.w,"asks",p],u.N,u.z)}}
A.hZ.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.i_.prototype={
$1(a){return this.a.h(0,A.f(a))!=null},
$S:8}
A.hf.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09c7 \u09ac\u09be \u0995\u09c0 \u09a2\u09c1\u0995\u09b2":"Who or what came in"
t=t?"\u0995\u09c0 \u098f\u09b8\u09c7\u099b\u09c7?":"What came?"
r=A.aS("visitor",A.c(["person","vehicle","trays"],u.s))
q=$.a
p=q?"\u09a8\u09be\u09ae \u09ac\u09be \u0997\u09be\u09a1\u09bc\u09bf\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0":"Name, or number of the vehicle"
o=q?"\u0986\u0997\u09c7 \u0985\u09a8\u09cd\u09af \u0996\u09be\u09ae\u09be\u09b0\u09c7 \u0997\u09bf\u09af\u09bc\u09c7\u099b\u09bf\u09b2?":"Was it at another farm before?"
n=q?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7?":"Was it disinfected?"
m=q?"\u0995\u09c7\u09a8 \u098f\u09b8\u09c7\u099b\u09c7":"What for"
l=q?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
q=q?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7":"Which shed"
return new A.L("visitor.save","daily","ui/users-three",s,k,A.c([new A.k("what",t,"pick",!0,"",0,0,k,k,r,k,B.b,k),new A.k("who",p,"text",!0,"",0,0,k,k,B.d,k,B.b,k),new A.k("other_farm",o,"yes",!1,"",0,0,k,k,B.d,k,B.b,k),new A.k("cleaned",n,"yes",!1,"",0,0,k,k,B.d,k,B.b,k),new A.k("why",m,"text",!1,"",0,0,k,l,B.d,k,B.b,k),new A.k("unit_id",q,"unit",!1,"",0,0,k,k,B.d,k,B.b,k)],u.M),!0,!0)},
$S:0}
A.hg.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list of the week"
t=t?"\u0998\u09c1\u09b0\u09c7 \u09a6\u09c7\u0996\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"Walk round and write"
r=A.c([],u.h)
for(q=0;q<8;++q){p=B.dF[q]
r.push(new A.aU(m,p,A.nw(p)))}o=$.a
n=o?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1":"Which shed"
o=o?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09c1\u09b0\u09cb \u0996\u09be\u09ae\u09be\u09b0":"Empty means the whole farm"
o=A.c([new A.k("checks",t,"checks",!0,"",0,0,m,m,r,m,B.b,m),new A.k("unit_id",n,"unit",!1,"",0,0,m,o,B.d,m,B.b,m),A.aH(1)],u.M)
return new A.L("safety.save","daily","ui/list-checks",s,$.a?"\u09af\u09be \u09a6\u09c7\u0996\u09c7\u09a8\u09a8\u09bf \u09a4\u09be \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8\u0964 \u0996\u09be\u09b2\u09bf \u0998\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0\u09c7 \u09a7\u09b0\u09be \u09b9\u09af\u09bc \u09a8\u09be\u0964":"Leave out what you did not look at. It does not count.",o,!0,!0)},
$S:0}
A.hh.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=null
u.P.a(a)
t=$.a
s=t?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be":"Keep apart"
t=t?"\u0995\u09c7\u09a8?":"Why?"
r=A.aS("isolate",A.c(["new","sick","suspect"],u.s))
q=$.a
p=q?"\u0995\u09be\u0995\u09c7":"Whom"
o=q?"\u0995\u09a4 \u09a4\u09be\u09b0\u09bf\u0996 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Until which day"
n=q?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09af\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09b2\u09c7\u09a8":"As long as the vet says"
m=q?"\u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Who was told"
q=q?"\u09b8\u09a8\u09cd\u09a6\u09c7\u09b9 \u09b9\u09b2\u09c7 \u0989\u09aa\u099c\u09c7\u09b2\u09be \u09aa\u09cd\u09b0\u09be\u09a3\u09bf\u09b8\u09ae\u09cd\u09aa\u09a6 \u0985\u09ab\u09bf\u09b8\u09c7 \u099c\u09be\u09a8\u09be\u09a8":"When in doubt tell the livestock office"
return new A.L("isolate.save","look","ui/lock-key",s,l,A.c([new A.k("why",t,"pick",!0,"",0,0,l,l,r,l,B.b,l),new A.k("about",p,"about",!0,"",0,0,l,l,B.d,l,B.b,l),new A.k("until",o,"ahead",!1,"",0,0,l,n,B.d,l,B.b,l),new A.k("told",m,"text",!1,"",0,0,l,q,B.d,l,B.b,l),A.aH(1)],u.M),!0,!0)},
$S:0}
A.hs.prototype={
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
return new A.L("power.save","daily",l,s,k,A.c([new A.k(j,r,i,!0,q,0,1,"ui/clock-counter-clockwise",k,B.d,k,B.b,k),new A.k("generator_min",p,i,!1,o,0,0,l,k,B.d,k,B.b,k),new A.k("diesel_ml",n,i,!1,m,3,0,"ui/drop",k,B.d,k,B.b,k),new A.k("unit_id",t,"unit",!1,"",0,0,k,k,B.d,k,B.b,k),A.aH(1)],u.M),!0,!0)},
$S:0}
A.hD.prototype={
$1(a){var t,s,r,q,p,o,n=null,m="number"
u.P.a(a)
t=$.a
s=t?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u09ac\u09be\u09a4\u09be\u09b8":"Air of the shed"
r=t?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1":"Which shed"
q=t?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be":"Temperature"
p=t?"\u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be":"Humidity"
o=t?"\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be":"Ammonia"
t=t?"\u09ae\u09be\u09aa\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09a5\u09be\u0995\u09b2\u09c7":"When you have a meter"
return new A.L("air.save","daily","ui/wind",s,n,A.c([new A.k("unit_id",r,"unit",!0,"",0,0,n,n,B.d,n,B.b,n),new A.k("temp_c10",q,m,!1,"\xb0C",1,0,"ui/thermometer-simple",n,B.d,n,B.b,n),new A.k("humid",p,m,!1,"%",0,0,"ui/drop",n,B.d,n,B.b,n),new A.k("ammonia_x10",o,m,!1,"ppm",1,0,"ui/wind",t,B.d,n,B.b,n)],u.M),!0,!0)},
$S:0}
A.hO.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null,i="what"
u.P.a(a)
t=$.a
s=t?"\u0997\u09cb\u09ac\u09b0, \u09b2\u09bf\u099f\u09be\u09b0 \u0993 \u09ae\u09c3\u09a4\u09a6\u09c7\u09b9":"Dung, litter and the dead"
t=t?"\u0995\u09c0?":"What?"
r=u.s
q=A.aS("waste",A.c(["dung","litter","dead"],r))
p=$.a?"\u0995\u09c0 \u0995\u09b0\u09be \u09b9\u09b2\u09cb?":"What was done with it?"
r=A.aS("way",A.c(["buried","burnt","compost","biogas","field","sold","given"],r))
o=$.a
n=o?"\u0993\u099c\u09a8":"Weight"
m=o?"\u0995\u09c7\u099c\u09bf":"kg"
l=o?"\u0995\u09a4\u099f\u09bf":"How many"
k=o?"\u099f\u09bf":""
o=o?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7\u09b0":"From which shed"
o=A.c([new A.k(i,t,"pick",!0,"",0,0,j,j,q,j,B.b,j),new A.k("way",p,"pick",!0,"",0,0,j,j,r,j,B.b,j),new A.k("g",n,"number",!1,m,3,0,"farm/weigh",j,B.d,j,B.b,new A.v(i,["dung","litter"])),new A.k("count",l,"number",!1,k,0,0,"farm/heap",j,B.d,j,B.b,new A.v(i,["dead"])),new A.k("unit_id",o,"unit",!1,"",0,0,j,j,B.d,j,B.b,j),A.aH(1)],u.M)
return new A.L("waste.save","daily","ui/recycle",s,$.a?'\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u0995\u09b0\u09b2\u09c7 \u099f\u09be\u0995\u09be\u099f\u09be "\u0985\u09a8\u09cd\u09af \u09ac\u09bf\u0995\u09cd\u09b0\u09bf"-\u09a4\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964':"Money for it is written under other sales.",o,!0,!0)},
$S:0}
A.hU.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k=null
u.P.a(a)
t=$.a
s=t?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09ae\u09a8\u09c7 \u09b9\u099a\u09cd\u099b\u09c7":"Something looks ill"
r=t?"\u0995\u09be\u09b0":"Who"
t=t?"\u0995\u09c0 \u09a6\u09c7\u0996\u099b\u09c7\u09a8?":"What do you see?"
q=A.c([],u.h)
p=A.c([],u.s)
if(A.p1(a,B.C))B.a.v(p,B.dk)
if(A.p1(a,B.u))B.a.v(p,B.dr)
o=p.length
n=0
for(;n<p.length;p.length===o||(0,A.G)(p),++n){m=p[n]
l=A.i8(m)
q.push(new A.aU(A.t5(m),m,l))}p=$.a
o=p?"\u0995\u09ac\u09c7 \u09a5\u09c7\u0995\u09c7":"Since when"
l=p?"\u0995\u09a4\u099f\u09bf\u09b0":"How many"
p=p?"\u099f\u09bf":""
p=A.c([new A.k("about",r,"about",!0,"",0,0,k,k,B.d,k,B.b,k),new A.k("signs",t,"many",!0,"",0,0,k,k,q,k,B.b,k),new A.k("since",o,"day",!1,"",0,0,k,k,B.d,k,B.b,k),new A.k("count",l,"number",!1,p,0,0,"farm/heap",k,B.d,k,B.b,k),A.aH(3)],u.M)
return new A.L("sick.save","daily","ui/stethoscope",s,$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09b0\u09cb\u0997\u09c7\u09b0 \u09a8\u09be\u09ae \u09ac\u09be \u0993\u09b7\u09c1\u09a7 \u09ac\u09b2\u09c7 \u09a8\u09be\u0964 \u098f\u0987 \u09b2\u09c7\u0996\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09aa\u09be\u09a0\u09be\u09a4\u09c7 \u09aa\u09be\u09b0\u09ac\u09c7\u09a8\u0964":"The app names no disease and no medicine. You can send this to your vet.",p,!0,!0)},
$S:0}
A.hV.prototype={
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
return new A.L("inquiry.save","look","farm/vial",s,g,A.c([new A.k("about",r,"about",!0,"",0,0,g,g,B.d,g,B.b,g),new A.k("seen",q,"long",!0,"",0,0,g,g,B.d,g,B.b,g),new A.k("count",p,"number",!1,o,0,0,"farm/heap",g,B.d,g,B.b,g),new A.k("sample",n,"text",!1,"",0,0,g,m,B.d,g,B.b,g),new A.k("lab",l,"text",!1,"",0,0,g,k,B.d,g,B.b,g),new A.k("sent_on",j,"day",!1,"",0,0,g,g,B.d,g,B.b,g),new A.k("result",i,"long",!1,"",0,0,g,h,B.d,g,B.b,g),new A.k("result_on",t,"day",!1,"",0,0,g,g,B.d,g,B.b,new A.v("result",[]))],u.M),!0,!0)},
$S:0}
A.hW.prototype={
$1(a){var t,s,r,q,p,o,n=null
u.P.a(a)
t=$.a
s=t?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6":"Advice of the vet"
r=t?"\u0995\u09c0 \u0995\u09b0\u09a4\u09c7 \u09b9\u09ac\u09c7":"What to do"
q=t?"\u0995\u09c7 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"Who said it"
p=t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
o=t?"\u0995\u09be\u09b0 \u099c\u09a8\u09cd\u09af":"For whom"
t=t?"\u0995\u09a4 \u09a4\u09be\u09b0\u09bf\u0996 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Until which day"
return new A.L("advice.save","treat","ui/stethoscope",s,n,A.c([new A.k("text",r,"long",!0,"",0,0,n,n,B.d,n,B.b,n),new A.k("by",q,"text",!1,"",0,0,n,p,B.d,n,B.b,n),new A.k("about",o,"about",!1,"",0,0,n,n,B.d,n,B.b,n),new A.k("until",t,"ahead",!1,"",0,0,n,n,B.d,n,B.b,n)],u.M),!0,!0)},
$S:0}
A.hX.prototype={
$1(a){var t,s,r,q,p=null,o="medicine",n="text",m="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",l="Optional",k="number",j="days",i="ui/lock-key",h="item_id"
u.P.a(a)
t=$.a
s=t?"\u0993\u09b7\u09c1\u09a7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Medicine given"
r=A.c([new A.k("about",t?"\u0995\u09be\u0995\u09c7":"To whom","about",!0,"",0,0,p,p,B.d,p,B.b,p)],u.M)
B.a.v(r,A.p2(a,o,$.a?"\u0985\u09a8\u09c1\u09ae\u09cb\u09a6\u09bf\u09a4 \u09a4\u09be\u09b2\u09bf\u0995\u09be \u09a5\u09c7\u0995\u09c7":"From the approved list"))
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
r.push(new A.k("used",t,"qty",!0,"",0,1,p,p,B.d,h,B.b,new A.v(h,[])))
return new A.L("treatment.save","treat","farm/syringe",s,$.a?"\u09b6\u09c7\u09b7 \u09a1\u09cb\u099c\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u09b2\u09c7\u09ac\u09c7\u09b2\u09c7 \u09a5\u09be\u0995\u09c7\u0964 \u099c\u09be\u09a8\u09be \u09a8\u09be \u09a5\u09be\u0995\u09b2\u09c7 \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8: \u09a4\u0996\u09a8 \u099c\u09be\u09a8\u09be \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7 \u09a5\u09be\u0995\u09ac\u09c7\u0964":"The label says for how many days nothing is sold. Leave it empty if you do not know: then sale is held until you do.",r,!0,!1)},
$S:0}
A.hY.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0986\u09b0\u09c7\u0995 \u09a1\u09cb\u099c \u09ae\u099c\u09c1\u09a6 \u09a5\u09c7\u0995\u09c7":"One more dose from the store"
r=t?"\u0995\u09cb\u09a8 \u0993\u09b7\u09c1\u09a7":"Which medicine"
t=t?"\u0995\u09a4\u099f\u09c1\u0995\u09c1":"How much"
return new A.L("treatment.use","treat","farm/syringe",s,q,A.c([new A.k("item_id",r,"item",!0,"",0,0,q,q,B.d,"medicine",B.b,q),new A.k("used",t,"qty",!0,"",0,1,q,q,B.d,"item_id",B.b,q)],u.M),!1,!0)},
$S:0}
A.hi.prototype={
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
return new A.L("vaccine.save","vaccine.plan","farm/vial",s,i,A.c([new A.k("about",r,"about",!0,"",0,0,i,i,B.d,i,B.b,i),new A.k("name",q,h,!0,"",0,0,i,i,B.d,i,B.b,i),new A.k("due_on",p,"ahead",!0,"",0,0,i,i,B.d,i,B.b,i),new A.k("way",o,h,!1,"",0,0,i,n,B.d,i,B.b,i),new A.k("source",m,h,!0,"",0,0,i,l,B.d,i,B.b,i),new A.k("repeat_days",k,"number",!1,j,0,0,"ui/arrows-clockwise",t,B.d,i,B.b,i)],u.M),!0,!1)},
$S:0}
A.hj.prototype={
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
return new A.L("vaccine.give","daily",f,s,e,A.c([new A.k("count",r,d,!1,q,0,0,"farm/chick",e,B.d,e,B.b,e),new A.k("item_id",p,"item",!1,"",0,0,e,e,B.d,"vaccine",B.b,e),new A.k("vials",o,d,!1,n,0,0,f,e,B.d,e,B.b,e),new A.k("cost_p",m,d,!1,l,2,0,"ui/coins",e,B.d,e,B.b,new A.v("item_id",[null])),new A.k("lot_no",k,"text",!1,"",0,0,e,j,B.d,e,B.b,e),new A.k("expires_on",i,"any",!1,"",0,0,e,e,B.d,e,B.b,e),new A.k("cold",h,"yes",!1,"",0,0,e,e,B.d,e,B.b,e),new A.k("given_by",g,"text",!1,"",0,0,e,t,B.d,e,B.b,e)],u.M),!1,!0)},
$S:0}
A.hk.prototype={
$1(a){var t,s,r=null
u.P.a(a)
t=$.a
s=t?"\u098f\u0987 \u099f\u09bf\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09ac\u09c7 \u09a8\u09be":"This one is left out"
return new A.L("vaccine.skip","vaccine.plan","ui/x",s,r,A.c([new A.k("reason",t?"\u0995\u09c7\u09a8":"Why","text",!0,"",0,3,r,r,B.d,r,B.b,r)],u.M),!1,!0)},
$S:0}
A.hl.prototype={
$1(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="what",c="text",b="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",a="Optional",a0="ui/lock-key"
u.P.a(a1)
t=$.a
s=t?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995 \u0993 \u0996\u09c1\u09b0 \u0995\u09be\u099f\u09be":"Worms and hooves"
t=t?"\u0995\u09c0?":"What?"
r=A.aS("care",A.c(["worms","hooves","other"],u.s))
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
return new A.L("herd.care","look","farm/cow",s,e,A.c([new A.k(d,t,"pick",!0,"",0,0,e,e,r,e,B.b,e),new A.k("animals",p,"animals",!0,"",0,0,e,e,B.d,e,B.b,e),new A.k("medicine",o,c,!0,"",0,0,e,e,B.d,e,B.b,new A.v(d,["worms"])),new A.k("dose",n,c,!1,"",0,0,e,m,B.d,e,B.b,new A.v(d,["worms"])),new A.k("advised_by",l,c,!1,"",0,0,e,k,B.d,e,B.b,new A.v(d,["worms"])),new A.k("meat_days",j,"number",!1,i,0,0,a0,e,B.d,e,B.b,new A.v(d,["worms"])),new A.k("milk_days",h,"number",!1,g,0,0,a0,e,B.d,e,B.b,new A.v(d,["worms"])),new A.k("period_source",f,c,!1,"",0,0,e,q,B.d,e,B.b,new A.v(d,["worms"])),A.aH(1)],u.M),!1,!0)},
$S:0}
A.hm.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="kind"
u.P.a(a)
t=$.a
s=t?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"A thing in the store"
t=t?"\u0995\u09c0?":"What is it?"
r=A.aS("item",B.eJ)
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
return new A.L("item.save","buy","farm/feed-sack",s,h,A.c([new A.k(g,t,"pick",!0,"",0,0,h,h,r,h,B.b,h),new A.k("name",p,"text",!0,"",0,0,h,h,B.d,h,B.b,h),new A.k("maker",o,"text",!1,"",0,0,h,n,B.d,h,B.b,h),new A.k("pack",m,"number",!1,l,3,0,"farm/weigh",h,B.d,h,B.b,new A.v(g,["feed"])),new A.k("pack",k,"number",!1,j,0,0,"farm/vial",h,B.d,h,B.b,new A.v(g,["vaccine"])),new A.k("low_qty",i,"qty",!1,"",0,0,"ui/bell",h,B.d,g,B.b,h),new A.k("cold",q,"yes",!1,"",0,0,h,h,B.d,h,B.b,new A.v(g,["medicine","vaccine"]))],u.M),!0,!1)},
$S:0}
A.hn.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09c7\u09a8\u09be":"Bought"
r=t?"\u0995\u09c0 \u0995\u09bf\u09a8\u09b2\u09c7\u09a8":"What you bought"
q=t?"\u0995\u09a4\u099f\u09c1\u0995\u09c1":"How much"
p=A.aa("cost_p",t?"\u09ae\u09cb\u099f \u09a6\u09be\u09ae":"Price of all",j,!0)
o=t?"\u09a8\u0997\u09a6\u09c7 \u0995\u09bf\u09a8\u09b2\u09c7 \u09ae\u09cb\u099f \u0995\u09a4 \u09b9\u09a4\u09cb":"What all of it costs in cash"
o=A.aa("cash_p",o,t?"\u09ac\u09be\u0995\u09bf\u09a4\u09c7 \u0995\u09c7\u09a8\u09be\u09b0 \u0986\u09b8\u09b2 \u09a6\u09be\u09ae \u09ac\u09c7\u09b0 \u09b9\u09ac\u09c7":"Shows what buying on credit really costs",!1)
n=t?"\u0995\u09a4 \u09a6\u09bf\u09a8\u09c7 \u09b6\u09cb\u09a7":"To be paid within"
m=t?"\u09a6\u09bf\u09a8":"days"
l=t?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6":"Good until"
k=t?"\u09ac\u09cd\u09af\u09be\u099a \u09a8\u09ae\u09cd\u09ac\u09b0":"Lot number"
t=t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
return new A.L("stock.buy","buy","ui/truck",s,j,A.c([new A.k("item_id",r,"item",!0,"",0,0,j,j,B.d,j,B.b,j),new A.k("qty",q,"qty",!0,"",0,1,j,j,B.d,"item_id",B.b,j),p,new A.k("pay","","pay",!1,"",0,0,j,j,B.d,"cost_p",B.b,j),o,new A.k("credit_days",n,"number",!1,m,0,0,"ui/calendar-blank",j,B.d,j,B.b,new A.v("cash_p",[])),new A.k("expires_on",l,"ahead",!1,"",0,0,j,j,B.d,j,B.b,j),new A.k("lot_no",k,"text",!1,"",0,0,j,t,B.d,j,B.b,j)],u.M),!1,!0)},
$S:0}
A.ho.prototype={
$1(a){var t,s,r,q,p=null
u.P.a(a)
t=$.a
s=t?"\u09ae\u099c\u09c1\u09a6 \u0997\u09c1\u09a8\u09c7 \u09a6\u09c7\u0996\u09be":"Count the store"
r=t?"\u0995\u09cb\u09a8 \u099c\u09bf\u09a8\u09bf\u09b8":"Which thing"
q=t?"\u09b8\u09a4\u09cd\u09af\u09bf \u0995\u09a4 \u0986\u099b\u09c7":"What is really there"
t=t?"\u09a8\u09be \u09ae\u09bf\u09b2\u09b2\u09c7 \u0995\u09c7\u09a8?":"If it differs, why?"
return new A.L("stock.count","buy","ui/scales",s,p,A.c([new A.k("item_id",r,"item",!0,"",0,0,p,p,B.d,p,B.b,p),new A.k("counted",q,"qty",!0,"",0,0,p,p,B.d,"item_id",B.b,p),new A.k("why",t,"pick",!1,"",0,0,p,p,A.aS("why",A.c(["wet","rats","torn","expired","wrong","unknown"],u.s)),p,B.b,p),A.aH(1)],u.M),!1,!0)},
$S:0}
A.hp.prototype={
$1(a){var t,s,r,q,p=null
u.P.a(a)
t=$.a
s=t?"\u09ae\u09bf\u09b6\u09cd\u09b0\u09a3\u09c7\u09b0 \u09b0\u09c7\u09b8\u09bf\u09aa\u09bf":"Recipe of a mix"
r=t?"\u09a8\u09be\u09ae":"Name"
q=t?"\u0995\u09cb\u09a8 \u0996\u09be\u09a6\u09cd\u09af \u09a4\u09c8\u09b0\u09bf \u09b9\u09af\u09bc":"Which feed it makes"
t=t?"\u0989\u09aa\u0995\u09b0\u09a3":"Ingredients"
return new A.L("recipe.save","buy","ui/list-checks",s,p,A.c([new A.k("name",r,"text",!0,"",0,0,p,p,B.d,p,B.b,p),new A.k("item_id",q,"item",!0,"",0,0,p,p,B.d,"feed",B.b,p),new A.k("lines",t,"lines",!0,"",0,0,p,p,B.d,p,A.p4(),p)],u.M),!0,!1)},
$S:0}
A.hq.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u0996\u09be\u09a6\u09cd\u09af \u09ae\u09c7\u09b6\u09be\u09a8\u09cb":"Mix feed"
r=t?"\u0995\u09cb\u09a8 \u0996\u09be\u09a6\u09cd\u09af \u09a4\u09c8\u09b0\u09bf \u09b9\u09b2\u09cb":"Which feed was made"
q=t?"\u0995\u09c0 \u0995\u09c0 \u0997\u09c7\u09b2":"What went in"
p=A.p4()
o=t?"\u09a4\u09c8\u09b0\u09bf \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"What came out"
n=t?"\u0995\u09c7\u099c\u09bf":"kg"
return new A.L("feed.mix","buy","farm/feed-sack",s,m,A.c([new A.k("item_id",r,"item",!0,"",0,0,m,m,B.d,"feed",B.b,m),new A.k("lines",q,"lines",!0,"",0,0,m,m,B.d,m,p,m),new A.k("made_g",o,"number",!0,n,3,1,"farm/weigh",m,B.d,m,B.b,m),A.aa("extra_p",t?"\u09ae\u09c7\u09b6\u09be\u09a8\u09cb\u09b0 \u09ae\u099c\u09c1\u09b0\u09bf":"Paid for the mixing",m,!1),A.bw()],u.M),!1,!0)},
$S:0}
A.hr.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u0989\u09aa\u0995\u09b0\u09a3\u09c7\u09b0 \u09aa\u09c1\u09b7\u09cd\u099f\u09bf\u09ae\u09be\u09a8":"What an ingredient holds"
r=A.c([new A.k("item_id",t?"\u0995\u09cb\u09a8 \u0989\u09aa\u0995\u09b0\u09a3":"Which ingredient","item",!0,"",0,0,m,m,B.d,"feed",B.b,m)],u.M)
B.a.v(r,A.p2(a,"nutrient",$.a?"\u0985\u09a8\u09c1\u09ae\u09cb\u09a6\u09bf\u09a4 \u09a4\u09be\u09b2\u09bf\u0995\u09be \u09a5\u09c7\u0995\u09c7":"From the approved list"))
for(q=0;q<8;++q){p=B.n[q]
t=A.i7(p)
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
A.ht.prototype={
$1(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c="text",b="number",a="\u0995\u09c7\u099c\u09bf",a0="kg"
u.P.a(a1)
t=$.a
s=t?"\u0997\u09b0\u09c1\u09b0 \u0996\u09be\u09a6\u09cd\u09af\u09a4\u09be\u09b2\u09bf\u0995\u09be":"Ration"
r=t?"\u09a8\u09be\u09ae":"Name"
t=t?"\u0995\u09be\u09a6\u09c7\u09b0 \u099c\u09a8\u09cd\u09af?":"For whom?"
q=A.aS("ration",A.c(["milking","dry","heifer","calf","fattening","bull"],u.s))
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
p=A.c([new A.k("name",n,c,!0,"",0,0,d,d,B.d,d,B.b,d),new A.k("item_id",m,"item",!1,"",0,0,d,d,B.d,"feed",B.b,d),new A.k("per_100kg_g",l,b,!1,k,3,0,"farm/weigh",d,B.d,d,B.b,d),new A.k("per_litre_g",j,b,!1,i,3,0,"farm/milk-can",d,B.d,d,B.b,d),new A.k("fixed_g",h,b,!1,g,3,0,"farm/feed-sack",d,B.d,d,B.b,d),new A.k("pregnant_g",f,b,!1,p,3,0,"farm/calf",d,B.d,d,B.b,d)],e)
n=$.a
m=n?"\u09b8\u0995\u09be\u09b2\u09c7 \u0995\u09a4 \u09ad\u09be\u0997":"Part in the morning"
l=n?"\u0995\u09c7 \u09a0\u09bf\u0995 \u0995\u09b0\u09c7 \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8":"Who set it"
n=n?"\u09af\u09c7\u09ae\u09a8: \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae, \u09b2\u09c7\u09ac\u09c7\u09b2":"Such as the vet, the label"
return new A.L("ration.save","buy","farm/hay",s,d,A.c([new A.k("name",r,c,!0,"",0,0,d,d,B.d,d,B.b,d),new A.k("for",t,"pick",!0,"",0,0,d,d,q,d,B.b,d),new A.k("lines",o,"lines",!0,"",0,0,d,d,B.d,d,p,d),new A.k("morning",m,b,!1,"%",0,0,"ui/sun",d,B.d,d,B.b,d),new A.k("source",l,c,!0,"",0,0,d,n,B.d,d,B.b,d)],e),!0,!1)},
$S:0}
A.hu.prototype={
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
return new A.L("plot.save","buy","farm/grass",s,k,A.c([new A.k("name",r,"text",!0,"",0,0,k,k,B.d,k,B.b,k),new A.k("crop",q,"text",!0,"",0,0,k,k,B.d,k,B.b,k),new A.k("area_x100",p,"number",!1,o,2,0,"ui/map-trifold",k,B.d,k,B.b,k),new A.k("item_id",n,"item",!1,"",0,0,k,k,B.d,"feed",B.b,k),new A.k("cut_days",m,"number",!1,l,0,0,"ui/arrows-clockwise",k,B.d,k,B.b,k),new A.k("until",t,"ahead",!1,"",0,0,k,k,B.d,k,B.b,k)],u.M),!0,!1)},
$S:0}
A.hv.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be":"Grass cut"
r=t?"\u0995\u09a4 \u0998\u09be\u09b8 \u09b9\u09b2\u09cb":"How much it gave"
return new A.L("plot.cut","daily","farm/grass",s,q,A.c([new A.k("g",r,"number",!0,t?"\u0995\u09c7\u099c\u09bf":"kg",3,1,"farm/weigh",q,B.d,q,B.b,q)],u.M),!1,!0)},
$S:0}
A.hw.prototype={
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
return new A.L("silage.save","buy","farm/silage",s,m,A.c([new A.k("name",r,"text",!0,"",0,0,m,m,B.d,m,B.b,m),new A.k("g",q,"number",!0,p,3,1,"farm/weigh",m,B.d,m,B.b,m),new A.k("until",o,"any",!0,"",0,0,m,m,B.d,m,B.b,m),new A.k("opened_on",n,"day",!1,"",0,0,m,m,B.d,m,B.b,m),new A.k("item_id",t,"item",!1,"",0,0,m,m,B.d,"feed",B.b,m)],u.M),!0,!0)},
$S:0}
A.hx.prototype={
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
t=A.c([new A.k(k,p,"item",!0,"",0,0,l,l,B.d,l,B.b,l),new A.k("qty",o,"qty",!0,"",0,1,l,l,B.d,k,B.b,l),new A.k("got",n,"qty",!1,"",0,0,l,t,B.d,k,B.b,l)],m)
p=$.a?"\u0995\u09ac\u09c7 \u0986\u09b8\u09be\u09b0 \u0995\u09a5\u09be":"To come on"
return new A.L("order.save","buy","ui/truck",s,l,A.c([new A.k("party_id",r,"party",!1,"",0,0,l,l,B.d,"dealer",B.b,l),new A.k("lines",q,"lines",!0,"",0,0,l,l,B.d,l,t,l),new A.k("until",p,"ahead",!1,"",0,0,l,l,B.d,l,B.b,l),A.aH(1)],m),!0,!0)},
$S:0}
A.hy.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=null,h="How much"
u.P.a(a)
t=$.a
s=t?"\u098b\u09a3 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"A loan"
r=t?"\u0995\u09c7 \u09a7\u09be\u09b0 \u09a6\u09bf\u09b2\u09c7\u09a8":"Who lent it"
q=A.aa("amount_p",t?"\u0995\u09a4 \u099f\u09be\u0995\u09be":h,i,!0)
p=t?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0 \u098b\u09a3?":"From before the app?"
t=t?"\u09b9\u09cd\u09af\u09be\u0981 \u09b9\u09b2\u09c7 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u09ac\u09be\u09a1\u09bc\u09ac\u09c7 \u09a8\u09be":"Then no money comes in now"
o=A.bw()
n=A.bw()
m=$.a
l=m?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf":"Instalments"
k=m?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8":"Which day"
j=u.M
return new A.L("loan.save","see.money","ui/bank",s,i,A.c([new A.k("party_id",r,"party",!0,"",0,0,i,i,B.d,"lender",B.b,i),q,new A.k("before",p,"yes",!1,"",0,0,i,t,B.d,i,B.b,i),new A.k("account",o.b,"pick",!1,"",0,0,i,i,n.y,i,B.b,new A.v("before",[null,!1])),new A.k("dues",l,"lines",!1,"",0,0,i,i,B.d,i,A.c([new A.k("on",k,"any",!0,"",0,0,i,i,B.d,i,B.b,i),A.aa("p",m?"\u0995\u09a4 \u099f\u09be\u0995\u09be":h,i,!0)],j),i),A.aH(1)],j),!0,!0)},
$S:0}
A.hz.prototype={
$1(a){var t,s,r
u.P.a(a)
t=$.a
s=t?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Pay an instalment"
r=A.aa("amount_p",t?"\u09ae\u09cb\u099f \u09a6\u09bf\u09b2\u09c7\u09a8":"Paid altogether",null,!0)
return new A.L("loan.pay","see.money","ui/bank",s,null,A.c([r,A.aa("interest_p",t?"\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09b8\u09c1\u09a6":"Interest in it",null,!1),A.bw()],u.M),!1,!0)},
$S:0}
A.hA.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null
u.P.a(a)
t=$.a
s=t?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09ac\u09be \u09b6\u09c7\u09a1":"Machine or shed"
t=t?"\u0995\u09c0?":"What is it?"
r=A.aS("machine",A.c(["machine","building","vehicle","other"],u.s))
q=$.a
p=q?"\u09a8\u09be\u09ae":"Name"
o=A.aa("price_p",q?"\u09a6\u09be\u09ae":"Price",j,!0)
n=q?"\u0995\u09a4 \u09ae\u09be\u09b8 \u099f\u09bf\u0995\u09ac\u09c7":"It lasts for"
m=q?"\u09ae\u09be\u09b8":"months"
l=A.aa("end_p",q?"\u09b6\u09c7\u09b7\u09c7 \u0995\u09a4 \u09a6\u09be\u09ae\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7":"What it brings at the end",j,!1)
k=q?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7 \u0995\u09c7\u09a8\u09be?":"Bought before the app?"
q=q?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u0986\u099b\u09c7":"Where it stands"
q=A.c([new A.k("what",t,"pick",!0,"",0,0,j,j,r,j,B.b,j),new A.k("name",p,"text",!0,"",0,0,j,j,B.d,j,B.b,j),o,new A.k("months",n,"number",!0,m,0,1,"ui/calendar-blank",j,B.d,j,B.b,j),l,new A.k("before",k,"yes",!1,"",0,0,j,j,B.d,j,B.b,j),new A.k("pay","","pay",!1,"",0,0,j,j,B.d,"price_p",B.b,new A.v("before",[null,!1])),new A.k("unit_id",q,"unit",!1,"",0,0,j,j,B.d,j,B.b,j)],u.M)
return new A.L("machine.save","see.money","farm/fan",s,$.a?"\u09a6\u09be\u09ae\u099f\u09bf \u098f\u0995 \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09b9\u09ac\u09c7 \u09a8\u09be, \u09ae\u09be\u09b8\u09c7 \u09ae\u09be\u09b8\u09c7 \u09ad\u09be\u0997 \u09b9\u09af\u09bc\u09c7 \u0996\u09b0\u099a\u09c7 \u0986\u09b8\u09ac\u09c7\u0964":"Its price is no cost of one day. It is spread over the months.",q,!0,!0)},
$S:0}
A.hB.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0":"Partner"
r=t?"\u09a8\u09be\u09ae":"Name"
t=t?"\u09b2\u09be\u09ad\u09c7\u09b0 \u09ad\u09be\u0997":"Share of the profit"
return new A.L("partner.save","farm.manage","ui/handshake",s,q,A.c([new A.k("name",r,"text",!0,"",0,0,q,q,B.d,q,B.b,q),new A.k("share_x100",t,"number",!0,"%",2,0,"ui/chart-line-up",q,B.d,q,B.b,q)],u.M),!0,!1)},
$S:0}
A.hC.prototype={
$1(a){var t,s,r,q,p=null
u.P.a(a)
t=$.a
s=t?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0\u09c7\u09b0 \u099f\u09be\u0995\u09be":"Money of the partner"
r=t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
q=A.aZ("in",t?"\u09ae\u09c2\u09b2\u09a7\u09a8 \u09a6\u09bf\u09b2\u09c7\u09a8":"Put in",p)
q=A.c([q,A.aZ("out",t?"\u09a4\u09c1\u09b2\u09b2\u09c7\u09a8":"Took out",p)],u.h)
return new A.L("partner.move","farm.manage","ui/handshake",s,p,A.c([new A.k("way",r,"pick",!0,"",0,0,p,p,q,p,B.b,p),A.aa("amount_p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",p,!0),A.bw()],u.M),!1,!0)},
$S:0}
A.hE.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a?"\u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7\u09c7 \u099f\u09be\u0995\u09be \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Count at the end of the day"
s=A.bw()
r=A.bw()
return new A.L("purse.count","see.money","ui/coins",t,q,A.c([new A.k("account",s.b,"pick",!0,"",0,0,q,q,r.y,q,B.b,q),A.aa("counted_p",$.a?"\u09b8\u09a4\u09cd\u09af\u09bf \u0995\u09a4 \u0986\u099b\u09c7":"What is really there",q,!0),A.aH(1)],u.M),!1,!0)},
$S:0}
A.hF.prototype={
$1(a){var t,s,r,q,p,o=null,n="amount_p"
u.P.a(a)
t=$.a
s=t?"\u0985\u09a8\u09cd\u09af \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Other sale"
t=t?"\u0995\u09c0 \u09ac\u09c7\u099a\u09b2\u09c7\u09a8?":"What did you sell?"
r=A.aS("sale",A.c(["dung","litter","bags","grass","other"],u.s))
q=$.a
p=A.aa(n,q?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"For how much",o,!0)
q=q?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"Of which batch"
return new A.L("other.sell","sell","ui/hand-coins",s,o,A.c([new A.k("what",t,"pick",!0,"",0,0,o,o,r,o,B.b,o),p,new A.k("pay","","pay",!1,"",0,0,o,o,B.d,n,B.b,o),new A.k("batch_id",q,"batch",!1,"",0,0,o,o,B.d,o,B.b,o),A.aH(1)],u.M),!1,!0)},
$S:0}
A.hG.prototype={
$1(a){var t,s,r,q,p,o=null
u.P.a(a)
t=$.a
s=t?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Money of a debt"
r=t?"\u0995\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7":"With whom"
q=t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
p=A.aZ("receive",t?"\u099f\u09be\u0995\u09be \u09aa\u09c7\u09b2\u09be\u09ae":"Got money",o)
p=A.c([p,A.aZ("give",t?"\u099f\u09be\u0995\u09be \u09a6\u09bf\u09b2\u09be\u09ae":"Gave money",o)],u.h)
return new A.L("debt.pay","expense","ui/coins",s,o,A.c([new A.k("party_id",r,"party",!0,"",0,0,o,o,B.d,o,B.b,o),new A.k("way",q,"pick",!0,"",0,0,o,o,p,o,B.b,o),A.aa("amount_p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",o,!0),A.bw()],u.M),!1,!0)},
$S:0}
A.hH.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u09aa\u09be\u0993\u09a8\u09be \u09a6\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u09a8\u09be \u0995\u09be\u099f\u09be":"Set one debt against the other"
r=t?"\u0995\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7":"With whom"
r=A.c([new A.k("party_id",r,"party",!0,"",0,0,q,q,B.d,q,B.b,q),A.aa("amount_p",t?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",q,!0)],u.M)
return new A.L("debt.offset","expense","ui/arrows-clockwise",s,$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u09ae\u09c1\u09b0\u0997\u09bf \u09a8\u09bf\u09b2\u09c7 \u09a4\u09be\u09b0 \u09a6\u09be\u09ae \u09a6\u09bf\u09af\u09bc\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09ac\u09be\u0995\u09bf \u09b6\u09cb\u09a7 \u09b9\u09af\u09bc\u0964 \u09b9\u09be\u09a4\u09c7 \u099f\u09be\u0995\u09be \u0986\u09b8\u09c7 \u09a8\u09be\u0964":"When the dealer takes birds, their price pays for the feed. No money changes hands.",r,!1,!0)},
$S:0}
A.hI.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b0\u09cb\u099c\u0995\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"House with daily milk"
r=t?"\u0995\u09be\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"Whose house"
q=t?"\u09b8\u0995\u09be\u09b2\u09c7":"In the morning"
p=t?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
o=t?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7":"In the evening"
n=t?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return new A.L("customer.save","sell","farm/milk-can",s,m,A.c([new A.k("party_id",r,"party",!0,"",0,0,m,m,B.d,"buyer",B.b,m),new A.k("am_ml",q,"number",!0,p,3,0,"ui/sun",m,B.d,m,B.b,m),new A.k("pm_ml",o,"number",!0,n,3,0,"ui/moon-stars",m,B.d,m,B.b,m),A.aa("price_p",t?"\u09b2\u09bf\u099f\u09be\u09b0\u09c7\u09b0 \u09a6\u09be\u09ae":"Price of a litre",m,!0)],u.M),!0,!1)},
$S:0}
A.hJ.prototype={
$1(a){var t,s,r,q,p,o=null
u.P.a(a)
t=$.a
s=t?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae \u0993 \u09a8\u09bf\u099c\u09c7\u09b0 \u0996\u09be\u0993\u09af\u09bc\u09be":"Family work and own use"
t=t?"\u0995\u09c0?":"What?"
r=A.aS("own",A.c(["labour","eggs","milk","birds","other"],u.s))
q=$.a
p=A.aa("amount_p",q?"\u09a6\u09be\u09ae \u0995\u09a4 \u09a7\u09b0\u09ac\u09c7\u09a8":"What it is worth",o,!0)
q=q?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"Of which batch"
q=A.c([new A.k("what",t,"pick",!0,"",0,0,o,o,r,o,B.b,o),p,new A.k("batch_id",q,"batch",!1,"",0,0,o,o,B.d,o,B.b,o),A.aH(1)],u.M)
return new A.L("own.save","expense","ui/house-line",s,$.a?"\u098f\u09a4\u09c7 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u0995\u09ae\u09c7 \u09a8\u09be\u0964 \u09b2\u09be\u09ad \u09a6\u09c1\u0987\u09ad\u09be\u09ac\u09c7 \u09a6\u09c7\u0996\u09be\u09ac\u09c7: \u098f\u099f\u09be \u09a7\u09b0\u09c7 \u0986\u09b0 \u09a8\u09be \u09a7\u09b0\u09c7\u0964":"No money moves. The profit is shown both with and without it.",q,!0,!0)},
$S:0}
A.hK.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b8\u0999\u09cd\u0997\u09c7 \u099a\u09c1\u0995\u09cd\u09a4\u09bf":"Contract with a company"
r=t?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a":"Which batch"
q=t?"\u0995\u09cb\u09a8 \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Which company"
p=A.aa("fee_p",t?"\u09aa\u09cd\u09b0\u09a4\u09bf \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Fee for each kilogram",g,!0)
o=t?"\u09ac\u09cb\u09a8\u09be\u09b8 \u0993 \u0995\u09be\u099f\u09be\u09b0 \u09a8\u09bf\u09af\u09bc\u09ae":"Rules for a bonus or a cut"
n=t?"\u099a\u09c1\u0995\u09cd\u09a4\u09bf\u09b0 \u0995\u09be\u0997\u099c\u09c7 \u09af\u09c7\u09ae\u09a8 \u0986\u099b\u09c7":"As the paper of the contract says"
m=t?"\u0995\u09c0 \u09a6\u09c7\u0996\u09c7?":"By what?"
l=A.aZ("fcr","FCR",g)
k=u.h
l=A.c([l,A.aZ("death",t?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b9\u09be\u09b0":"Deaths",g)],k)
t=$.a
j=t?"\u0995\u0996\u09a8?":"When?"
i=A.aZ("under",t?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09b9\u09b2\u09c7 \u09ac\u09cb\u09a8\u09be\u09b8":"Under this: a bonus",g)
k=A.c([i,A.aZ("over",t?"\u098f\u09b0 \u09ac\u09c7\u09b6\u09bf \u09b9\u09b2\u09c7 \u0995\u09be\u099f\u09be":"Over this: a cut",g)],k)
t=$.a
i=t?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1":"Deaths"
h=u.M
h=A.c([new A.k("batch_id",r,"batch",!0,"",0,0,g,g,B.d,g,B.b,g),new A.k("party_id",q,"party",!0,"",0,0,g,g,B.d,"company",B.b,g),p,new A.k("steps",o,"lines",!1,"",0,0,g,n,B.d,g,A.c([new A.k("what",m,"pick",!0,"",0,0,g,g,l,g,B.b,g),new A.k("way",j,"pick",!0,"",0,0,g,g,k,g,B.b,g),new A.k("at_fcr","FCR","number",!0,"",2,1,g,g,B.d,g,B.b,B.hs),new A.k("at_death",i,"number",!0,"%",1,1,g,g,B.d,g,B.b,B.hr),A.aa("p",t?"\u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0995\u09a4":"For each kilogram",g,!0)],h),g),A.aH(1)],h)
return new A.L("contract.save","see.money","ui/handshake",s,$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u0993 \u0996\u09be\u09a6\u09cd\u09af \u0986\u09aa\u09a8\u09be\u09b0 \u0996\u09b0\u099a \u09a8\u09af\u09bc\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09b8\u09ae\u09af\u09bc \u09a6\u09be\u09ae \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8, \u0986\u09b0 \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u0987 \u099a\u09c1\u0995\u09cd\u09a4\u09bf\u09b0 \u09ad\u09c7\u09a4\u09b0 \u09a5\u09c7\u0995\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"Chicks and feed of the company are no cost of yours. Leave the price of the chicks empty, and write the feed of the company here in the contract.",h,!0,!1)},
$S:0}
A.hL.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u099c\u09bf\u09a8\u09bf\u09b8":"Things from the company"
r=t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
q=A.aZ("in",t?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf \u09a6\u09bf\u09b2":"The company brought it",l)
q=A.c([q,A.aZ("back",t?"\u09ab\u09c7\u09b0\u09a4 \u0997\u09c7\u09b2":"It went back",l)],u.h)
t=$.a?"\u0995\u09c0?":"What?"
p=A.aS("item",A.c(["feed","medicine"],u.s))
o=$.a
n=o?"\u09a8\u09be\u09ae":"Name"
m=o?"\u09af\u09c7\u09ae\u09a8: \u09b8\u09cd\u099f\u09be\u09b0\u09cd\u099f\u09be\u09b0":"Such as starter"
o=o?"\u0995\u09a4":"How much"
return new A.L("contract.give","buy","farm/feed-sack",s,l,A.c([new A.k("way",r,"pick",!0,"",0,0,l,l,q,l,B.b,l),new A.k("kind",t,"pick",!0,"",0,0,l,l,p,l,B.b,l),new A.k("name",n,"text",!0,"",0,0,l,m,B.d,l,B.b,l),new A.k("qty",o,"qty",!0,"",0,1,"farm/weigh",l,B.d,"kind",B.b,l)],u.M),!1,!0)},
$S:0}
A.hM.prototype={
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
l=A.aa("fee_p",t?"\u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Fee",h,!0)
k=A.aa("bonus_p",t?"\u09ac\u09cb\u09a8\u09be\u09b8":"Bonus",h,!1)
j=A.aa("cut_p",t?"\u0995\u09be\u099f\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Cut off",h,!1)
i=t?"\u098f\u0996\u09a8 \u0995\u09a4 \u09aa\u09c7\u09b2\u09c7\u09a8":"Paid now"
r=A.c([new A.k("birds",r,g,!1,q,0,0,"farm/chick",h,B.d,h,B.b,h),new A.k("weight_g",p,g,!0,o,3,1,"farm/weigh",h,B.d,h,B.b,h),new A.k("feed_g",n,g,!1,m,3,0,"farm/feed-sack",h,B.d,h,B.b,h),l,k,j,A.aa("paid_p",i,t?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09c1\u09b0\u09cb\u099f\u09be":"Empty means all of it",!1),A.bw(),A.aH(1)],u.M)
return new A.L("contract.settle","see.money","ui/receipt",s,$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0995\u09be\u0997\u099c\u09c7 \u09af\u09be \u0986\u099b\u09c7 \u09a4\u09be\u0987 \u09b2\u09bf\u0996\u09c1\u09a8\u0964 \u0986\u09aa\u09a8\u09be\u09b0 \u0996\u09be\u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09aa\u09be\u09b6\u09be\u09aa\u09be\u09b6\u09bf \u09a6\u09c7\u0996\u09be\u09a8\u09cb \u09b9\u09ac\u09c7\u0964":"Write what the paper of the company says. Your own figures are shown beside it.",r,!1,!0)},
$S:0}
A.hN.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null
u.P.a(a)
t=$.a?"\u0996\u09be\u09ae\u09be\u09b0 \u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8":"Visit to a farm"
s=A.p_(a)
r=$.a
q=r?"\u0997\u09a1\u09bc \u0993\u099c\u09a8":"Average weight"
p=r?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
o=r?"\u0986\u099c \u09ae\u09c3\u09a4 \u09a6\u09c7\u0996\u09b2\u09c7\u09a8":"Dead today"
n=r?"\u099f\u09bf":""
m=r?"\u0995\u09c0 \u09a6\u09c7\u0996\u09b2\u09c7\u09a8":"What you saw"
l=r?"\u0996\u09be\u09ae\u09be\u09b0\u09bf\u0995\u09c7 \u0995\u09c0 \u09ac\u09b2\u09b2\u09c7\u09a8":"What you told the farmer"
k=r?"\u0996\u09be\u09ae\u09be\u09b0\u09bf \u098f\u099f\u09bf \u09a8\u09bf\u099c\u09c7\u09b0 \u0985\u09cd\u09af\u09be\u09aa\u09c7 \u09a6\u09c7\u0996\u09ac\u09c7\u09a8":"The farmer reads this in their app"
r=r?"\u0986\u09ac\u09be\u09b0 \u0995\u09ac\u09c7 \u09af\u09be\u09ac\u09c7\u09a8":"Next visit"
return new A.L("visit.save","visit","ui/note-pencil",t,j,A.c([s,new A.k("avg_g",q,"number",!1,p,0,0,"farm/weigh",j,B.d,j,B.b,j),new A.k("dead",o,"number",!1,n,0,0,"ui/warning",j,B.d,j,B.b,j),new A.k("seen",m,"long",!1,"",0,0,j,j,B.d,j,B.b,j),new A.k("advice",l,"long",!1,"",0,0,j,k,B.d,j,B.b,j),new A.k("until",r,"ahead",!1,"",0,0,j,j,B.d,j,B.b,j)],u.M),!0,!0)},
$S:0}
A.hP.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=null
u.P.a(a)
t=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan to lift birds"
s=A.p_(a)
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
return new A.L("lift.save","lift","ui/truck",t,i,A.c([s,new A.k("until",q,"any",!0,"",0,0,i,i,B.d,i,B.b,i),new A.k("birds",p,"number",!0,o,0,1,"farm/chick",i,B.d,i,B.b,i),new A.k("g",n,"number",!1,m,3,0,"farm/weigh",i,B.d,i,B.b,i),new A.k("vehicle",l,"text",!1,"",0,0,i,k,B.d,i,B.b,i),new A.k("buyer",j,"text",!1,"",0,0,i,r,B.d,i,B.b,i),A.aH(1)],u.M),!0,!1)},
$S:0}
A.hQ.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Compare with the dealer"
r=t?"\u0995\u09cb\u09a8 \u09a1\u09bf\u09b2\u09be\u09b0":"Which dealer"
q=t?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u0996\u09be\u09a4\u09be\u09b0 \u09b2\u09be\u0987\u09a8":"Lines of the dealer\u2019s book"
p=t?"\u09a4\u09be\u09b0\u09bf\u0996":"Day"
o=t?"\u0995\u09c0?":"What?"
n=A.aZ("took",t?"\u09ae\u09be\u09b2 \u09a8\u09bf\u09b2\u09be\u09ae":"We took goods",m)
n=A.c([n,A.aZ("paid",t?"\u099f\u09be\u0995\u09be \u09ac\u09be \u09ae\u09c1\u09b0\u0997\u09bf \u09a6\u09bf\u09b2\u09be\u09ae":"We paid, or gave birds",m)],u.h)
t=u.M
return new A.L("statement.save","see.debts","ui/receipt",s,m,A.c([new A.k("party_id",r,"party",!0,"",0,0,m,m,B.d,"dealer",B.b,m),new A.k("lines",q,"lines",!0,"",0,0,m,m,B.d,m,A.c([new A.k("on",p,"day",!0,"",0,0,m,m,B.d,m,B.b,m),new A.k("side",o,"pick",!0,"",0,0,m,m,n,m,B.b,m),A.aa("p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",m,!0)],t),m)],t),!0,!0)},
$S:0}
A.hR.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
t=t?"\u0995\u09c7?":"Who?"
r=A.aS("party",A.c(["dealer","hatchery","buyer","lender","company","technician","vet","centre","other"],u.s))
q=$.a
p=q?"\u09a8\u09be\u09ae":"Name"
o=q?"\u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0":"Phone number"
n=q?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
return new A.L("party.save","buy","ui/handshake",s,m,A.c([new A.k("kind",t,"pick",!0,"",0,0,m,m,r,m,B.b,m),new A.k("name",p,"text",!0,"",0,0,m,m,B.d,m,B.b,m),new A.k("phone",o,"text",!1,"",0,0,m,n,B.d,m,B.b,m),A.aa("credit_limit_p",q?"\u0995\u09a4 \u099f\u09be\u0995\u09be\u09b0 \u09ac\u09c7\u09b6\u09bf \u09ac\u09be\u0995\u09bf \u09a8\u09af\u09bc":"No more credit than",m,!1)],u.M),!0,!1)},
$S:0}
A.hS.prototype={
$1(a){var t,s,r,q="month.lock",p=null
u.P.a(a)
t=$.a
s=t?"\u09ae\u09be\u09b8 \u09b2\u0995":"Close the month"
r=A.c([new A.k("until",t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Up to which day","day",!0,"",0,0,p,p,B.d,p,B.b,p)],u.M)
return new A.L(q,q,"ui/lock-key",s,$.a?"\u09b2\u0995\u09c7\u09b0 \u09aa\u09b0 \u0993\u0987 \u09a6\u09bf\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u0995\u09cb\u09a8\u09cb \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09ac\u09be \u09ac\u09a6\u09b2\u09be\u09a8\u09cb \u09af\u09be\u09ac\u09c7 \u09a8\u09be\u0964 \u09ae\u09be\u09b2\u09bf\u0995 \u0995\u09be\u09b0\u09a3 \u09b2\u09bf\u0996\u09c7 \u0996\u09c1\u09b2\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7\u09a8\u0964":"After it nothing up to that day can be written or changed. The owner can open it again with a reason.",r,!1,!1)},
$S:0}
A.hT.prototype={
$1(a){var t,s,r=null
u.P.a(a)
t=$.a
s=t?"\u09b2\u0995 \u0996\u09cb\u09b2\u09be":"Open the books again"
return new A.L("month.open","farm.manage","ui/lock-key-open",s,r,A.c([new A.k("reason",t?"\u0995\u09c7\u09a8":"Why","text",!0,"",0,5,r,r,B.d,r,B.b,r)],u.M),!1,!1)},
$S:0}
A.hc.prototype={
$1(a){var t
if(this.a){t=A.eX(a,"\u09b6\u09c7\u09a1","\u0997\u09cb\u09af\u09bc\u09be\u09b2")
t=A.eX(t,"Shed","Barn")
t=A.eX(t,"shed","barn")}else t=a
return t},
$S:27}
A.i0.prototype={
$1(a){return this.a.h(0,A.f(a))!=null},
$S:8}
A.i1.prototype={
$1(a){return u.f4.a(a).a==="period_source"},
$S:28}
A.i2.prototype={
$1(a){return u.f4.a(a).a==="last_dose_on"},
$S:28}
A.i3.prototype={
$1(a){return this.a.h(0,A.f(a))==null},
$S:8}
A.i4.prototype={
$1(a){return this.a.h(0,"values."+A.f(a))==null},
$S:8}
A.i5.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.i6.prototype={
$0(){var t,s,r,q,p=this.a,o=A.o(p.h(0,"credit_days"))
if(o==null)o=0
t=A.oF(A.e(p.h(0,"cash_p")),A.e(p.h(0,"cost_p")),o)
p=t.a
if(p<=0)return new A.c7(!1,$.a?"\u09ac\u09be\u0995\u09bf\u09a4\u09c7 \u0995\u09bf\u09a8\u09c7 \u09ac\u09be\u09a1\u09bc\u09a4\u09bf \u09a6\u09be\u09ae \u09aa\u09a1\u09bc\u099b\u09c7 \u09a8\u09be\u0964":"Credit costs nothing more here.")
s=t.c
r=A.S(p,null,!0)
q=t.b
q.toString
r="\u09ac\u09be\u0995\u09bf\u09a4\u09c7 "+r+" \u09ac\u09c7\u09b6\u09bf \u09aa\u09a1\u09bc\u099b\u09c7 ("+A.dd(q,1)+"%)\u0964"
q="Credit costs "+A.S(p,null,!0)+" more ("+A.dd(q,1)+"%)."
p=A.c([$.a?r:q],u.s)
if(s!=null){r="\u09ac\u099b\u09b0\u09c7\u09b0 \u09b8\u09c1\u09a6 \u09a7\u09b0\u09b2\u09c7 "+A.w(A.y(s),null)+"%\u0964"
q="As a yearly interest that is "+A.j(s)+"%."
p.push($.a?r:q)}return new A.c7(!1,B.a.J(p," "))},
$S:96}
A.he.prototype={
$1(a){var t=this.a.f
return t===0?A.w(A.y(a),null):A.dd(a,t)},
$S:19}
A.hd.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.i9.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.iA.prototype={
$1(a){u.P.a(a)
return a.h(0,"ended_on")==null&&B.Q.A(0,a.h(0,"state"))},
$S:1}
A.iu.prototype={
$2(a,b){var t
A.e(a)
t=this.a.h(0,A.f(b))
t.toString
return a+t},
$S:25}
A.ie.prototype={
$0(){return A.c([],u.X)},
$S:29}
A.ig.prototype={
$2(a,b){var t
A.e(a)
u.P.a(b)
if(this.a==="calf")t=0
else{t=A.nB(this.b,A.f(b.h(0,"id")))
if(t==null)t=0}return a+t},
$S:7}
A.ii.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.c.u(A.e(t.a(b).h(0,"lost")),A.e(a.h(0,"lost")))},
$S:5}
A.ix.prototype={
$0(){var t=this.a.a
return A.r(["name",t==null?"?":t,"served",0,"took",0,"not",0],u.N,u.z)},
$S:14}
A.iy.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.c.u(A.e(t.a(b).h(0,"served")),A.e(a.h(0,"served")))},
$S:5}
A.ib.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.f.b6("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:12}
A.iv.prototype={
$1(a){u.P.a(a)
return J.n(a.h(0,"animal_id"),this.a.h(0,"id"))&&J.n(a.h(0,"state"),"pregnant")&&a.h(0,"ended_on")==null},
$S:1}
A.ih.prototype={
$1(a){var t,s,r,q
u.P.a(a)
t=A.e(a.h(0,"g"))
s=this.a
r=A.e(s.h(0,"g"))
q=A.f(a.h(0,"on"))
return A.oG(B.c.q(A.B(A.f(s.h(0,"on"))+"T00:00:00Z").N(A.B(q+"T00:00:00Z")).a,864e8),t,r)},
$S:15}
A.im.prototype={
$0(){return A.c([],u.X)},
$S:29}
A.io.prototype={
$2(a,b){var t,s="target_on",r=u.P
r.a(a)
r.a(b)
r=a.h(0,s)
r=A.j(r==null?"9":r)
t=b.h(0,s)
return B.f.u(r,A.j(t==null?"9":t))},
$S:5}
A.iF.prototype={
$1(a){return B.a.D(this.a,0,new A.iG(a),u.S)},
$S:9}
A.iG.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.iw.prototype={
$2(a,b){var t,s="profit_p",r=u.P
r.a(a)
r.a(b)
r=A.o(a.h(0,s))
if(r==null)r=0
t=A.o(b.h(0,s))
return B.c.u(r,t==null?0:t)},
$S:5}
A.iC.prototype={
$0(){return A.M(u.N,u.P)},
$S:99}
A.iD.prototype={
$0(){return this.a},
$S:14}
A.iE.prototype={
$1(a){return J.n(u.P.a(a).h(0,"on"),this.a.a)},
$S:1}
A.ij.prototype={
$4(a,b,c,d){if(a!=null)B.a.n(this.a,A.r(["on",a,"icon",b,"title",c,"under",d],u.N,u.z))},
$3(a,b,c){return this.$4(a,b,c,null)},
$S:101}
A.ik.prototype={
$1(a){return J.n(u.P.a(a).h(0,"on"),this.a.h(0,"calved_on"))},
$S:1}
A.il.prototype={
$2(a,b){var t,s=u.dU
s.a(a)
s.a(b)
t=B.f.u(A.f(b.b.h(0,"on")),A.f(a.b.h(0,"on")))
return t!==0?t:B.c.u(b.a,a.a)},
$S:103}
A.ir.prototype={
$1(a){return J.n(u.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:1}
A.is.prototype={
$0(){var t,s=A.ak(this.a.h(0,"services")),r=this.b,q=s.$ti,p=q.i("D<h.E>"),o=A.X(new A.D(s,q.i("z(h.E)").a(new A.ip(r)),p),p.i("q.E"))
s=new A.it(o)
t=s.$1(B.S)
return A.r(["id",r.h(0,"id"),"name",A.ba(r),"species",r.h(0,"species"),"lot",r.h(0,"lot"),"served",o.length,"took",t,"not",s.$1(B.hE)],u.N,u.z)},
$S:14}
A.ip.prototype={
$1(a){return J.n(u.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:1}
A.it.prototype={
$1(a){var t=this.a,s=A.Y(t)
return new A.D(t,s.i("z(1)").a(new A.iq(u.cq.a(a))),s.i("D<1>")).gk(0)},
$S:104}
A.iq.prototype={
$1(a){return this.a.A(0,u.P.a(a).h(0,"state"))},
$S:1}
A.ic.prototype={
$1(a){var t
u.P.a(a)
t=this.a
if(t!=null)t=J.n(a.h(0,"id"),t)
else{t=this.b
t=A.b8(A.A(a.h(0,"chip")))===t||A.b8(A.A(a.h(0,"tag")))===t}return t},
$S:1}
A.iM.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return t==null?0:t},
$S:9}
A.iH.prototype={
$1(a){var t,s,r=this.a
if(r==null)r=0
else{t=J.J(u.j.a(this.b.h(0,"days")),u.P)
s=t.$ti
s=new A.D(t,s.i("z(h.E)").a(new A.iI(r)),s.i("D<h.E>")).D(0,0,new A.iJ(a),u.S)
r=s}return r},
$S:9}
A.iI.prototype={
$1(a){return B.f.u(A.f(u.P.a(a).h(0,"on")),this.a)>0},
$S:1}
A.iJ.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.iL.prototype={
$3(a,b,c){return new A.cr(c,$.a?a:b)},
$S:51}
A.iK.prototype={
$1(a){return u.P.a(a).h(0,"weight_g")!=null},
$S:1}
A.jf.prototype={
$1(a){return new A.cv([u.dy.a(a),B.q,B.q,0,this.a])},
$S:110}
A.jh.prototype={
$3(a,b,c){var t,s,r,q,p,o,n,m
u.dg.a(a)
t=u.g6
t.a(b)
t.a(c)
s=A.c([],u.fa)
t=this.a
r=new A.jl(s,t)
for(q=b.gP(),q=q.gp(q);q.j();){p={}
o=q.gm()
p.a=null
p.a=o.a
r.$2(new A.ji(p),-o.b)}for(q=c.gP(),q=q.gp(q);q.j();){p={}
o=q.gm()
p.a=null
p.a=o.a
r.$2(new A.jj(p),o.b)}for(q=t.length,n=0;n<t.length;t.length===q||(0,A.G)(t),++n){m=t[n]
p=m.a[2]
if(p!=null)r.$2(new A.jk(m),p/1000)}q=A.c([],u.n)
for(p=t.length,n=0;n<t.length;t.length===p||(0,A.G)(t),++n)q.push(1)
B.a.n(s,new A.ap(q,1,!0))
return A.tz(a,s)},
$S:52}
A.jl.prototype={
$2(a,b){var t,s,r,q
u.c1.a(a)
t=A.c([],u.n)
for(s=this.b,r=s.length,q=0;q<s.length;s.length===r||(0,A.G)(s),++q)t.push(a.$1(s[q]))
return B.a.n(this.a,new A.ap(t,b,!1))},
$S:53}
A.ji.prototype={
$1(a){var t=u.Z.a(a).a[0].h(0,this.a.a)
t.toString
return-t},
$S:21}
A.jj.prototype={
$1(a){var t=u.Z.a(a).a[0].h(0,this.a.a)
t.toString
return t},
$S:21}
A.jk.prototype={
$1(a){return u.Z.a(a)===this.a?1:0},
$S:21}
A.j7.prototype={
$2(a,b){A.f(a)
return A.e(b)===0},
$S:55}
A.j8.prototype={
$2(a,b){var t=u.l
t.a(a)
t.a(b)
return b.b>a.b?b:a},
$S:41}
A.j9.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.jg.prototype={
$1(a){var t,s,r,q,p,o
u.eC.a(a)
for(t=this.a,t=new A.a4(t,A.E(t).i("a4<1,2>")).gp(0),s=this.b,r=0;t.j();){q=t.d
p=q.a
o=q.b
q=s.h(0,p)
q.toString
q=a.$1(q)
if(typeof q!=="number")return q.ab()
r+=q*o}t=u.t
s=A.c([r],t)
t=A.c([1e5],t)
return A.C(A.m(s),A.m(t))},
$S:56}
A.ja.prototype={
$1(a){return this.a.I(u.Z.a(a).a[1])},
$S:57}
A.jb.prototype={
$1(a){return u.Z.a(a).a[0].gS().aw(0)},
$S:58}
A.jc.prototype={
$2(a,b){var t=u.cq
return t.a(a).bJ(t.a(b))},
$S:59}
A.jd.prototype={
$1(a){return u.Z.a(a).a[3]},
$S:50}
A.je.prototype={
$1(a){var t=u.Z.a(a).a[0].h(0,this.a)
t.toString
return t},
$S:50}
A.j3.prototype={
$2(a,b){var t
A.eU(a)
t=Math.abs(A.eU(b))
return t>a?t:a},
$S:34}
A.j6.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
u.dg.a(a)
for(t=d.c,s=d.b,r=d.a,q=d.d;;){p=s.length
o=a.length
n=t.length
m=-1
l=0
for(;;){if(!(l<b&&m<0))break
if(!(l<o))return A.i(a,l)
k=a[l]
for(j=0;j<r;++j){if(!(j<p))return A.i(s,j)
i=s[j]
if(!(i>=0&&i<o))return A.i(a,i)
i=a[i]
if(!(j<n))return A.i(t,j)
h=t[j]
if(!(l<h.length))return A.i(h,l)
k-=i*h[l]}if(k<-1e-9)m=l;++l}if(m<0)return!0
for(g=-1,j=0;j<r;++j){if(!(j<n))return A.i(t,j)
o=t[j]
i=o.length
if(!(m<i))return A.i(o,m)
h=o[m]
if(h<=1e-9)continue
if(!(q<i))return A.i(o,q)
f=o[q]/h
if(g<0)e=1/0
else{if(!(g<n))return A.i(t,g)
o=t[g]
i=o.length
if(!(q<i))return A.i(o,q)
h=o[q]
if(!(m<i))return A.i(o,m)
e=h/o[m]}if(!(f<e-1e-9)){o=!1
if(f<e+1e-9)if(g>=0){if(!(j<p))return A.i(s,j)
o=s[j]
if(!(g<p))return A.i(s,g)
o=o<s[g]}}else o=!0
if(o)g=j}if(g<0)return!1
A.pu(t,g,m)
B.a.l(s,g,m)}},
$S:62}
A.j5.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j=this
for(t=j.a,s=j.b,r=s.length,q=j.c+t,p=j.d,o=p.length,n=j.e,m=0,l=0;l<t;++l){if(!(l<r))return A.i(s,l)
if(s[l]>=q){if(!(l<o))return A.i(p,l)
k=p[l]
if(!(n<k.length))return A.i(k,n)
m+=k[n]}}return m},
$S:63}
A.j4.prototype={
$2(a,b){A.eU(a)
A.eU(b)
return b>a?b:a},
$S:34}
A.ky.prototype={
$1(a){return A.e(u.P.a(a).h(0,"loss_p"))<=0},
$S:1}
A.kz.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.c.u(A.e(t.a(b).h(0,"loss_p")),A.e(a.h(0,"loss_p")))},
$S:5}
A.kA.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.c.u(A.e(t.a(b).h(0,"stuck_p")),A.e(a.h(0,"stuck_p")))},
$S:5}
A.kB.prototype={
$2(a,b){return A.e(a)+A.e(u.P.a(b).h(0,"loss_p"))},
$S:7}
A.ks.prototype={
$1(a){return B.f.u(A.f(u.P.a(a).h(0,"on")),this.a)>=0},
$S:1}
A.kt.prototype={
$2(a,b){var t,s
A.e(a)
u.P.a(b)
t=A.o(b.h(0,"dead"))
if(t==null)t=0
s=A.o(b.h(0,"culled"))
if(s==null)s=0
return a+t+s},
$S:7}
A.kw.prototype={
$2(a,b){A.e(a)
u.P.a(b)
return a+(A.e(b.h(0,"lost"))<7?A.e(b.h(0,"lost")):7)},
$S:7}
A.kv.prototype={
$2(a,b){var t=A.j(a),s=this.a,r=s.h(0,A.j(a))
if(r==null)r=0
r+=A.e(b)
s.l(0,t,r)
return r},
$S:64}
A.kx.prototype={
$2(a,b){return A.e(a)-A.e(u.P.a(b).h(0,"profit_p"))},
$S:7}
A.kJ.prototype={
$1(a){return J.n(u.P.a(a).h(0,"state"),"milking")},
$S:1}
A.kF.prototype={
$1(a){return J.n(u.P.a(a).h(0,"kind"),this.a.h(0,"kind"))},
$S:1}
A.kG.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.kC.prototype={
$1(a){return B.f.u(A.f(u.P.a(a).h(0,"on")),this.a)>=0},
$S:1}
A.kD.prototype={
$1(a){return B.a.D(this.a,0,new A.kE(a),u.S)},
$S:9}
A.kE.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:7}
A.kH.prototype={
$1(a){return B.a.D(this.a,0,new A.kI(a),u.S)},
$S:9}
A.kI.prototype={
$2(a,b){var t
A.e(a)
t=A.o(u.f.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:65}
A.kK.prototype={
$2(a,b){var t=this,s=u.t,r=A.c([a,1000],s)
s=A.c([t.c],s)
return A.oR(t.b,A.C(A.m(r),A.m(s)),-b,t.a,t.d).b},
$S:4}
A.jO.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.f.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.kc.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.kd.prototype={
$2(a,b){return b==null?a:b+": "+a},
$S:66}
A.jA.prototype={
$2(a,b){var t=u.E,s=t.a(a).a
t=t.a(b).a
return B.f.u(s[0]+s[2]+s[1],t[0]+t[2]+t[1])},
$S:67}
A.n3.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return t==null?0:t},
$S:9}
A.n2.prototype={
$1(a){return u.E.a(a).a[0]!==this.a.h(0,"today")},
$S:68}
A.h9.prototype={
$2(a,b){var t,s,r=u.g.a(this.a.h(0,a))
if(r==null)r=B.h
t=u.P
r=J.J(r,t)
s=r.$ti
t=A.aA(new A.D(r,s.i("z(h.E)").a(new A.ha(b)),s.i("D<h.E>")),t)
return A.A(t==null?null:J.I(t,"name"))},
$S:69}
A.ha.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.h8.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return t==null?0:t},
$S:9}
A.h5.prototype={
$1(a){var t=u.B
return new A.D(new A.b1(u.eO.a(a),t),t.i("z(q.E)").a(new A.h6()),t.i("D<q.E>")).J(0,", ")},
$S:70}
A.h6.prototype={
$1(a){return A.f(a).length!==0},
$S:8}
A.h7.prototype={
$1(a){return A.a0(this.a.h(0,a))?A.S(this.b.$1(a),null,!0):null},
$S:24}
A.h3.prototype={
$2(a,b){return A.e(a)+A.e(u.f.a(b).h(0,"ml"))},
$S:71}
A.h4.prototype={
$0(){var t,s,r,q=this,p=q.a,o=A.ec(p,$.bL().h(0,q.b).$1(p))
p=q.e
t=q.f
p=A.c([q.d,p.$2("parties",t.h(0,"party_id")),p.$2("items",t.h(0,"item_id"))],u.m)
for(s=0;s<6;++s)p.push(A.A(t.h(0,B.cA[s])))
r=q.r
p.push(r.$1("amount_p"))
p.push(r.$1("counted_p"))
if(typeof t.h(0,"until")=="string")p.push(A.N(A.f(t.h(0,"until"))))
return new A.u(o.c,o.d,q.c.$1(p))},
$S:72}
A.jU.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.k2.prototype={
$1(a){return A.u4(this.a,A.f(a))},
$S:8}
A.jT.prototype={
$1(a){return A.f(a).length!==0},
$S:8}
A.jZ.prototype={
$1(a){var t=A.o(this.a.h(0,a))
return A.S(t==null?0:t,null,!0)},
$S:27}
A.jY.prototype={
$3(a,b,c){return new A.bq([this.a,a,A.nT(u.eO.a(b)),c])},
$2(a,b){return this.$3(a,b,null)},
$S:73}
A.jX.prototype={
$0(){if(J.n(this.a.h(0,"open"),!0))var t=null
else t=$.a?"\u09b6\u09c7\u09b7":"Over"
return t},
$S:74}
A.jV.prototype={
$1(a){u.P.a(a)
return a.h(0,"got")!=null&&A.e(a.h(0,"got"))<A.e(a.h(0,"qty"))},
$S:1}
A.jR.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.f.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.k0.prototype={
$0(){var t,s,r=$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09b2\u09cb \u09ac\u09be \u0997\u09c7\u09b2":"Feed of the company",q=this.a,p=new A.aV(["farm/feed-sack",r,"contract.give",A.r(["id",q.h(0,"id")],u.N,u.z)])
r=$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8":"Settle with the company"
t=this.b
s=new A.aV(["ui/receipt",r,"contract.settle",A.u5(t,q)])
q=A.bE(t,"batches",q.h(0,"batch_id"))
r=q==null?null:q.h(0,"figures")
u.Y.a(r)
q=u.i
return J.n(r==null?null:r.h(0,"left"),0)?A.c([s,p],q):A.c([p,s],q)},
$S:75}
A.k1.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.jW.prototype={
$1(a){var t,s,r,q="batch_id",p="animal_id"
u.P.a(a)
if(a.h(0,"medicine")!=null){t=a.h(0,q)
if(t==null)t=a.h(0,p)
s=this.a
r=s.h(0,q)
t=J.n(t,r==null?s.h(0,p):r)}else t=!1
return t},
$S:1}
A.k_.prototype={
$1(a){return this.a.h(0,A.f(a)+"_days")==null},
$S:8}
A.k8.prototype={
$2(a,b){var t=A.o(a==null?null:a.h(0,b))
return t==null?0:t},
$S:76}
A.k6.prototype={
$2(a,b){var t,s,r=this.a.h(0,a),q=A.o(r==null?null:r.h(0,b))
if(q!=null){r=this.b.h(0,a)
r.toString
r=r>0}else r=!1
if(r){r=u.t
t=A.c([q,1000],r)
s=this.b.h(0,a)
s.toString
r=A.c([s],r)
r=A.C(A.m(t),A.m(r))}else r=null
return r},
$S:77}
A.k7.prototype={
$1(a){var t,s,r
u.ck.a(a)
t=A.c([],u.k)
for(s=this.a+"T00:00:00Z",r=7;r>0;--r)t.push(a.$1(B.f.B(A.B(s).H(864e8*-r).G(),0,10)))
return t},
$S:78}
A.k3.prototype={
$1(a){return this.b.$2(a,this.a.a)},
$S:22}
A.k9.prototype={
$1(a){var t=this.a,s=t.h(0,a),r=A.o(s==null?null:s.h(0,"water_ml")),q=this.b.$2(t.h(0,a),"feed_g")
if(r!=null&&q>0){t=u.t
s=A.c([r,1000],t)
t=A.c([q],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
$S:22}
A.k4.prototype={
$1(a){var t=this.a
return t.I(a)?this.b.$2(t.h(0,a),"dead"):null},
$S:22}
A.k5.prototype={
$2(a,b){return A.oa(a)+A.e(b)},
$S:80}
A.jL.prototype={
$1(a){var t=a.h(0,0)
t.toString
t=A.br(t)
if(!(t>=0&&t<10))return A.i("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)
return"\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef"[t]},
$S:12}
A.jN.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.f.b6("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:12}
A.jM.prototype={
$1(a){return A.j(a.h(0,1))+","},
$S:12}
A.dc.prototype={
gbD(){var t=A.o(this.a.h(0,"bag_kg"))
return(t==null?50:t)*1000},
gbI(){var t=A.A(this.a.h(0,"feed_unit"))
return t==null?"bag":t},
gb3(){var t=A.A(this.a.h(0,"egg_unit"))
return t==null?"piece":t},
bH(a,b){var t
switch(a){case"bag":t=b==null?this.gbD():b
break
case"mon":t=A.o(this.a.h(0,"mon_g"))
if(t==null)t=4e4
break
default:t=1000
break}return t},
bG(a,b){var t=this.gbI(),s=u.t,r=A.c([a,10],s)
s=A.c([this.bH(t,b)],s)
return A.cp(A.C(A.m(r),A.m(s)),1)+" "+A.pV(t)},
b4(a){return this.bG(a,null)},
ap(a){var t,s,r,q,p,o=null,n=B.K.h(0,this.gb3())
n.toString
t=B.c.W(a,n)
s=B.c.C(a,n)
if(n===1){n=A.w(A.y(a),o)+"\u099f\u09bf"
r=A.w(A.y(a),o)+" eggs"
return $.a?n:r}n=A.w(A.y(t),o)
r=A.pU(this.gb3())
if(s===0)q=""
else{q=" "+A.w(A.y(s),o)+"\u099f\u09bf"
p=" + "+A.w(A.y(s),o)
q=$.a?q:p}return n+" "+r+q}}
A.kh.prototype={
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
t.v(0,d)
B.a.n(this.c,t)},
$2(a,b){return this.$6$about$more$n$time(a,b,null,B.m,null,null)},
$4$about$n(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.m,d,null)},
$4$about$time(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.m,null,d)},
$3$about(a,b,c){return this.$6$about$more$n$time(a,b,c,B.m,null,null)},
$4$about$more(a,b,c,d){return this.$6$about$more$n$time(a,b,c,d,null,null)},
$5$about$more$n(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,e,null)},
$4$more$n(a,b,c,d){return this.$6$about$more$n$time(a,b,null,c,d,null)},
$4$n$time(a,b,c,d){return this.$6$about$more$n$time(a,b,null,B.m,c,d)},
$5$about$more$time(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,null,e)},
$S:81}
A.ki.prototype={
$1(a){var t=u.eB.a(a).a,s=this.a
return t<=s&&t>s-3},
$S:82}
A.kj.prototype={
$2(a,b){var t=u.eB
t.a(a)
t.a(b)
return b.a>a.a?b:a},
$S:83}
A.kk.prototype={
$1(a){return J.n(u.f.a(a).h(0,"day"),this.a.a)},
$S:20}
A.kl.prototype={
$1(a){return J.n(u.P.a(a).h(0,"state"),"milking")},
$S:1}
A.km.prototype={
$1(a){u.P.a(a)
return J.n(a.h(0,"on"),this.b)&&J.n(a.h(0,"session"),this.a.a)},
$S:1}
A.ko.prototype={
$1(a){var t,s
u.P.a(a)
t=A.j(a.h(0,"due_on"))
s=a.h(0,"time")
return t+" "+A.j(s==null?"99":s)+" "+A.j(a.h(0,"task"))},
$S:84}
A.kn.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
t=this.a
return J.nj(t.$1(a),t.$1(b))},
$S:5}
A.ke.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.f.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.kf.prototype={
$1(a){return B.f.u(a,this.a)<=0},
$S:8}
A.kg.prototype={
$2(a,b){A.e(a)
A.e(b)
return a>b?a:b},
$S:4}
A.ju.prototype={
gk(a){return this.b},
Y(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b===0)return
t=g.b
s=t+b
g.c0(B.c.a2(s+7,3))
if(b===8&&(t&7)===0&&a>=0&&a<=255){r=g.a
q=B.c.a2(t,3)
r.$flags&2&&A.O(r)
if(!(q<r.length))return A.i(r,q)
r[q]=a
g.b=s
return}for(r=g.a,q=r.length,p=r.$flags|0,o=b;o>0;o=k){n=B.c.a2(t,3)
m=8-(t&7)
l=o<m?o:m
k=o-l
j=B.c.ad(a,k)
i=B.c.a0(1,l)
if(!(n<q))return A.i(r,n)
h=r[n]
i=B.c.a0((j&i-1)>>>0,m-l)
p&2&&A.O(r)
r[n]=(h|i)>>>0
t+=l}g.b=s},
t(a){var t,s,r,q,p,o,n,m,l,k=this.b,j=new Uint8Array(k),i=B.c.a2(k,3)
for(t=this.a,s=t.length,r=0,q=0;q<i;++q){if(!(q<s))return A.i(t,q)
p=t[q]
for(o=7;o>=0;--o,r=n){n=r+1
m=B.c.b_(p,o)
if(!(r>=0&&r<k))return A.i(j,r)
j[r]=(m&1)+48}}l=k&7
if(l>0){if(!(i<s))return A.i(t,i)
p=t[i]
for(q=0;q<l;++q,r=n){n=r+1
t=B.c.b_(p,7-q)
if(!(r>=0&&r<k))return A.i(j,r)
j[r]=(t&1)+48}}return A.uh(j)},
c0(a){var t,s,r=this.a,q=r.length
if(q<a){t=q===0?4:q*2
while(t<a)t*=2
s=new Uint8Array(t)
B.j.aA(s,0,q,r)
this.a=s}}}
A.jw.prototype={
$1(a){return A.e(a)>255},
$S:44}
A.d2.prototype={
gk(a){return this.b.length},
ga3(a){return this.b.length*8},
aJ(a){var t,s,r
for(t=this.b,s=t.length,r=0;r<s;++r)a.Y(t[r],8)},
$ibY:1,
gak(){return B.fj}}
A.ez.prototype={
aJ(a){var t,s,r,q,p=this.a,o=p.length,n=B.c.C(o,3),m=o-n
for(t=0;t<m;t+=3){s=p[t]
r=t+1
if(!(r<o))return A.i(p,r)
r=p[r]
q=t+2
if(!(q<o))return A.i(p,q)
a.Y(s*100+r*10+p[q],10)}switch(n){case 2:s=o-2
if(!(s>=0))return A.i(p,s)
s=p[s]
r=o-1
if(!(r>=0))return A.i(p,r)
a.Y(s*10+p[r],7)
break
case 1:a.Y(B.j.gac(p),4)
break}},
gk(a){return this.a.length},
ga3(a){var t=this.a.length,s=B.c.C(t,3),r=(t/3|0)*10
if(s===1)r+=4
else if(s===2)r+=7
return r},
$ibY:1,
gak(){return B.fh}}
A.ex.prototype={
aJ(a){var t,s,r,q,p,o=this.a,n=o.length,m=B.c.C(n,2),l=n-m
for(t=0;t<l;t+=2){s=$.oo()
r=J.Q(s)
q=r.h(s,o.charCodeAt(t))
q.toString
p=t+1
if(!(p<n))return A.i(o,p)
p=r.h(s,o.charCodeAt(p))
p.toString
a.Y(q*45+p,11)}if(m>0){s=$.oo()
r=n-1
if(!(r>=0))return A.i(o,r)
r=J.I(s,o.charCodeAt(r))
r.toString
a.Y(r,6)}},
gk(a){return this.a.length},
ga3(a){var t=this.a.length,s=B.c.C(t,2),r=B.c.q(t,2)*11
return s===1?r+6:r},
$ibY:1,
gak(){return B.fi}}
A.jt.prototype={
$0(){var t,s=A.b_(91,null,!1,u.I)
for(t=0;t<45;++t)B.a.l(s,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".charCodeAt(t),t)
return s},
$S:85}
A.ey.prototype={
gak(){return B.fk},
gk(a){return 0},
ga3(a){var t,s=this.a
A:{if(s<128){t=8
break A}if(s<16384){t=16
break A}t=24
break A}return t},
aJ(a){var t=this.a
if(t<128)a.Y(t,8)
else if(t<16384)a.Y(t|32768,16)
else a.Y(t|12582912,24)},
$ibY:1}
A.jx.prototype={
bm(){return"QrErrorCorrectLevel."+this.b}}
A.iO.prototype={
t(a){return"Input too long. "+this.a+" > "+this.b}}
A.cl.prototype={
bm(){return"QrMode."+this.b},
bb(a){var t,s=null
if(a<1||a>40)throw A.x(A.ag(a,1,40,"type",s))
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
A.jy.prototype={
cg(a){var t,s,r,q
for(t=A.tO(a),s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.G)(t),++q)B.a.n(r,t[q])}}
A.eA.prototype={
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.i(t,b)
return t[b]},
gk(a){return this.a.length},
cA(a){var t,s,r,q,p,o,n,m,l="must be >= 1",k=a.a,j=k.length,i=this.a,h=i.length,g=h+j-1,f=new Uint8Array(g)
for(t=0;t<h;++t){s=i[t]
if(s===0)continue
if(s>=1){r=$.e_()
if(!(s<256))return A.i(r,s)
q=r[s]}else q=A.a8(A.bt(s,"n",l))
for(p=0;p<j;++p){o=k[p]
if(o===0)continue
r=t+p
if(!(r<g))return A.i(f,r)
n=f[r]
if(o>=1){m=$.e_()
if(!(o<256))return A.i(m,o)
m=m[o]}else m=A.a8(A.bt(o,"n",l))
m=$.eZ()[B.c.C(q+m,255)]
if(!(r<g))return A.i(f,r)
f[r]=(n^m)>>>0}}return new A.eA(f)},
cz(a){var t,s,r,q,p,o,n,m,l,k,j="must be >= 1",i=a.a,h=i.length,g=this.a,f=g.length-h
if(f<0)return this
t=new Uint8Array(A.vb(g))
s=f+1
if(0>=h)return A.i(i,0)
r=A.wx(i[0])
for(g=t.length,q=0;q<s;++q){if(!(q<g))return A.i(t,q)
p=t[q]
if(p===0)continue
if(p>=1){f=$.e_()
if(!(p<256))return A.i(f,p)
f=f[p]}else f=A.a8(A.bt(p,"n",j))
o=f-r
for(n=0;n<h;++n){m=i[n]
if(m===0)continue
f=q+n
if(!(f<g))return A.i(t,f)
l=t[f]
if(m>=1){k=$.e_()
if(!(m<256))return A.i(k,m)
k=k[m]}else k=A.a8(A.bt(m,"n",j))
k=$.eZ()[B.c.C(k+o,255)]
t.$flags&2&&A.O(t)
t[f]=(l^k)>>>0}}return A.jz(B.j.aN(t,s),0)}}
A.jv.prototype={
sbX(a){this.e=u.eg.a(a)}}
A.d3.prototype={
ca(a,b,c){var t=this.e,s=a*this.a+b,r=c?2:1
t.$flags&2&&A.O(t)
if(!(s>=0&&s<t.length))return A.i(t,s)
t[s]=r},
aZ(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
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
t.$flags&2&&A.O(t)
if(!(i>=0&&i<t.length))return A.i(t,i)
t[i]=h}}},
cb(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b-1
if(!(c>=0&&c<40))return A.i(B.E,c)
t=B.E[c]
for(c=t.length,s=this.e,r=this.a,q=s.length,p=0;p<c;++p)for(o=0;o<c;++o){n=t[p]
m=t[o]
l=n*r+m
if(!(l<q))return A.i(s,l)
if(s[l]!==0)continue
for(k=-2;k<=2;++k)for(l=(n+k)*r,j=k!==-2,i=k!==2,h=k===0,g=-2;g<=2;++g){f=!0
if(j)if(i){if(g!==-2)if(g!==2)e=h&&g===0
else e=f
else e=f
f=e}e=l+(m+g)
d=f?2:1
s.$flags&2&&A.O(s)
if(!(e>=0&&e<q))return A.i(s,e)
s[e]=d}}},
cc(){var t,s,r,q,p,o,n,m
for(t=this.a,s=t-8,r=this.e,q=r.length,p=8;p<s;++p){o=p*t+6
if(!(o<q))return A.i(r,o)
if(r[o]!==0)continue
n=(p&1)===0?2:1
r.$flags&2&&A.O(r)
r[o]=n}for(t=6*t,m=8;m<s;++m){o=t+m
if(!(o<q))return A.i(r,o)
if(r[o]!==0)continue
n=(m&1)===0?2:1
r.$flags&2&&A.O(r)
r[o]=n}},
bw(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=A.vL((k.c.a<<3|a)>>>0)
for(t=k.a,s=t-15,r=k.e,q=!b,p=r.$flags|0,o=0;o<15;++o){n=q&&(B.c.ae(j,o)&1)===1
if(o<6){m=o*t+8
l=n?2:1
p&2&&A.O(r)
if(!(m<r.length))return A.i(r,m)
r[m]=l}else if(o<8){m=(o+1)*t+8
l=n?2:1
p&2&&A.O(r)
if(!(m<r.length))return A.i(r,m)
r[m]=l}else{m=(s+o)*t+8
l=n?2:1
p&2&&A.O(r)
if(!(m>=0&&m<r.length))return A.i(r,m)
r[m]=l}}for(s=8*t,o=0;o<15;++o){n=q&&(B.c.ae(j,o)&1)===1
if(o<8){m=s+(t-o-1)
l=n?2:1
p&2&&A.O(r)
if(!(m>=0&&m<r.length))return A.i(r,m)
r[m]=l}else{m=15-o-1
if(o<9){m=s+(m+1)
l=n?2:1
p&2&&A.O(r)
if(!(m<r.length))return A.i(r,m)
r[m]=l}else{m=s+m
l=n?2:1
p&2&&A.O(r)
if(!(m<r.length))return A.i(r,m)
r[m]=l}}}k.ca(t-8,8,q)},
bx(a){var t,s,r,q,p,o,n,m=A.vM(this.b)
for(t=this.a,s=this.e,r=!a,q=0;q<18;++q){p=r&&(B.c.ae(m,q)&1)===1
o=B.c.q(q,3)*t+(B.c.C(q,3)+t-8-3)
n=p?2:1
s.$flags&2&&A.O(s)
if(!(o>=0&&o<s.length))return A.i(s,o)
s[o]=n}for(q=0;q<18;++q){p=r&&(B.c.ae(m,q)&1)===1
o=(B.c.C(q,3)+t-8-3)*t+B.c.q(q,3)
n=p?2:1
s.$flags&2&&A.O(s)
if(!(o>=0&&o<s.length))return A.i(s,o)
s[o]=n}},
c4(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
u.bW.a(a)
t=this.a
s=t-1
for(r=this.e,q=a.length,p=r.length,o=r.$flags|0,n=s,m=-1,l=0;n>0;n-=2){if(n===6)--n
for(;;){if(!(0<=s&&s<t))break
for(k=s*t,j=0;j<2;++j){i=k+(n-j)
if(!(i>=0&&i<p))return A.i(r,i)
if(r[i]!==0)continue
h=l>>>3
g=l+1
f=h<q&&(B.c.b_(a[h],7-(l&7))&1)===1
e=B.a2.bR(f,!1)?2:1
o&2&&A.O(r)
r[i]=e
l=g}s+=m}s-=m
m=-m}},
bU(a,b){var t,s,r,q,p,o,n,m,l,k=A.vh(a)
for(t=this.a,s=b.length,r=this.e,q=r.length,p=r.$flags|0,o=0,n=0;n<t;++n)for(m=0;m<t;++m,++o){if(!(o>=0&&o<s))return A.i(b,o)
if(b[o]===0&&k.$2(n,m)){if(!(o<q))return A.i(r,o)
l=r[o]
p&2&&A.O(r)
r[o]=l^3}}}}
A.mR.prototype={
$2(a,b){return(a+b&1)===0},
$S:10}
A.mS.prototype={
$2(a,b){return(a&1)===0},
$S:10}
A.mT.prototype={
$2(a,b){return B.c.C(b,3)===0},
$S:10}
A.mU.prototype={
$2(a,b){return B.c.C(a+b,3)===0},
$S:10}
A.mV.prototype={
$2(a,b){return(B.c.q(a,2)+B.c.q(b,3)&1)===0},
$S:10}
A.mW.prototype={
$2(a,b){var t=a*b
return B.c.C(t,2)+B.c.C(t,3)===0},
$S:10}
A.mX.prototype={
$2(a,b){var t=a*b
return(B.c.C(t,2)+B.c.C(t,3)&1)===0},
$S:10}
A.mY.prototype={
$2(a,b){return(B.c.C(a*b,3)+B.c.C(a+b,2)&1)===0},
$S:10}
A.eB.prototype={}
A.mQ.prototype={
$1(a){return J.n(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.mN.prototype={
$0(){var t=this.b.z,s=this.a.h(0,t),r=A.p5(t==="kind"?A.r(["kind",s],u.N,u.z):A.od("items",s))
return A.r(["unit",r.b,"places",r.a],u.N,u.K)},
$S:87}
A.l4.prototype={
$1(a){$.F=u.P.a(J.I(a,0))
return null},
$S:88}
A.l5.prototype={
$1(a){return $.a=A.eT(J.I(a,0))},
$S:37}
A.l6.prototype={
$1(a){var t=J.Q(a)
return A.vN(A.f(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:90}
A.lm.prototype={
$1(a){var t=J.Q(a),s=u.j,r=u.S,q=A.cX(s.a(t.h(a,0)),!0,r)
r=A.cX(s.a(t.h(a,1)),!0,r)
return A.C(A.m(q),A.m(r))},
$S:38}
A.lx.prototype={
$1(a){var t=J.Q(a)
return A.U(A.f(t.h(a,0)),A.e(t.h(a,1)))},
$S:2}
A.lI.prototype={
$1(a){return A.pR(u.P.a(J.I(a,0)),A.f($.F.h(0,"today")))},
$S:16}
A.lT.prototype={
$1(a){var t,s,r,q,p=u.g.a($.F.h(0,"holds"))
if(p==null)p=B.h
p=J.J(p,u.P)
t=J.Q(a)
s=A.f(t.h(a,0))
r=A.f(t.h(a,1))
q=A.A(t.h(a,2))
return A.pj(p,A.A(t.h(a,3)),q,r,s)},
$S:6}
A.m3.prototype={
$1(a){var t,s,r,q,p,o,n=A.c([],u.d)
for(t=A.ws(u.P.a(J.I(a,0))),s=t.length,r=u.N,q=u.Q,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p].a
n.push(A.r(["day",o[0],"grams",o[2],"weighed",o[4],"fcr_x100",o[1]],r,q))}return n},
$S:42}
A.me.prototype={
$1(a){return A.r8($.F,u.P.a(J.I(a,0)))},
$S:23}
A.mp.prototype={
$1(a){return A.pq($.F,u.P.a(J.I(a,0)))},
$S:3}
A.mA.prototype={
$1(a){var t=J.Q(a),s=u.P,r=A.tw($.F,s.a(t.h(a,0)),s.a(t.h(a,1)))
if(r==null)t=null
else{t=A.bA(r,u.N,u.z)
t.l(0,"words",A.tv(r))}return t},
$S:23}
A.l7.prototype={
$1(a){var t,s,r,q=A.c([],u.o)
for(t=u.N,s=0;s<11;++s){r=B.ef[s]
q.push(A.r(["id",r,"words",A.e4(r),"icon",A.oy(r)],t,t))}return q},
$S:13}
A.ld.prototype={
$1(a){var t=$.F,s=J.Q(a),r=A.A(s.h(a,0))
return A.rb(t,A.e(s.h(a,1)),r)},
$S:3}
A.le.prototype={
$1(a){var t,s,r,q,p=A.c([],u.J)
for(t=u.N,s=u.K,r=0;r<4;++r){q=B.e0[r]
p.push(A.r(["id",q,"words",A.ow(q),"means",A.ra(q),"dots",A.r9(q)],t,s))}return p},
$S:46}
A.lf.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=A.c([],u.X)
for(t=u.P,s=J.Q(a),r=u.N,q=u.z,p=0;p<6;++p){o=B.cX[p]
n=t.a(s.h(a,0))
m=o==="gain_x10"?A.pk(n):A.o(t.a(n.h(0,"figures")).h(0,o))
if(A.a0(m)){n=A.M(r,q)
n.l(0,"key",o)
l=o==="no_loss_price_p"
if(l)k=$.a?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09ac\u09c7\u099a\u09b2\u09c7 \u09b2\u09cb\u0995\u09b8\u09be\u09a8, \u09e7 \u0995\u09c7\u099c\u09bf":"Below this a loss, 1 kg"
else k=A.pG(o)
n.l(0,"name",k)
n.l(0,"say",l?A.S(m,null,!1):A.jK(o,m))
n.v(0,A.tm(t.a(s.h(a,0)),o))
j.push(n)}}return j},
$S:6}
A.lg.prototype={
$1(a){var t,s,r,q,p=A.tV($.F,u.P.a(J.I(a,0))),o=u.N,n=u.z,m=A.bA(p,o,n),l=A.c([],u.X)
for(t=u.j.a(p.h(0,"lines")),s=A.Y(t).i("aG<1,p<d,@>>"),t=new A.aG(t,s),t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.aJ(o,n)
q.v(0,r)
q.l(0,"name",A.pG(A.f(r.h(0,"key"))))
q.l(0,"say",A.jK(A.f(r.h(0,"key")),A.e(r.h(0,"value"))))
q.l(0,"say_before",r.h(0,"before")==null?null:A.jK(A.f(r.h(0,"key")),A.e(r.h(0,"before"))))
l.push(q)}m.l(0,"lines",l)
return m},
$S:3}
A.lh.prototype={
$1(a){var t=J.Q(a)
return A.rL($.F,A.f(t.h(a,0)),A.f(t.h(a,1)))},
$S:3}
A.li.prototype={
$1(a){var t=$.F,s=J.Q(a),r=A.f(s.h(a,0)),q=A.f(s.h(a,1))
return A.r7(t,A.e(s.h(a,2)),A.o(s.h(a,3)),r,q)},
$S:3}
A.lj.prototype={
$1(a){return A.ov(A.f($.F.h(0,"today")))},
$S:6}
A.lk.prototype={
$1(a){var t,s,r,q=A.c([],u.o)
for(t=u.N,s=0;s<4;++s){r=B.F[s]
q.push(A.r(["id",r,"words",A.oZ(r)],t,t))}return q},
$S:13}
A.ll.prototype={
$1(a){return B.K},
$S:150}
A.ln.prototype={
$1(a){var t,s,r,q="today",p=J.Q(a),o=u.P,n=o.a(p.h(a,0)),m=A.rT(n,A.f($.F.h(0,q)),A.o(p.h(a,1)))
o=A.cO(A.rX(n,A.f($.F.h(0,q))),o)
p=A.rY(n,A.vF(n))
t=A.rS(n,A.f($.F.h(0,q)))
s=A.rW(n)
if(m==null)r=null
else{r=A.bA(m,u.N,u.z)
r.l(0,"words",A.rU(m,A.f($.F.h(0,q))))}return A.r(["rate",o,"weeks",p,"cost",t,"lots",s,"cull",r,"light",A.rV(n,A.f($.F.h(0,q)))],u.N,u.Q)},
$S:17}
A.lo.prototype={
$1(a){return A.nt(A.e(J.I(a,0)))},
$S:2}
A.lp.prototype={
$1(a){var t,s,r,q,p=A.c([],u.d)
for(t=u.N,s=u.Q,r=0;r<4;++r){q=B.eb[r]
p.push(A.r(["id",q,"words",A.p7(q),"days",B.eY.h(0,q)],t,s))}return p},
$S:42}
A.lq.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=u.P.a(J.I(a,0)),k=A.e(l.h(0,"eggs")),j=A.o(l.h(0,"clear")),i=A.o(l.h(0,"dead"))
if(i==null)i=0
t=A.o(l.h(0,"hatched"))
s=A.U(A.f(l.h(0,"set_on")),A.e(l.h(0,"check_day")))
l=A.U(A.f(l.h(0,"set_on")),A.e(l.h(0,"days")))
r=j==null
q=null
if(!r)if(k>0){q=u.t
p=A.c([k-j,1000],q)
q=A.c([k],q)
q=A.C(A.m(p),A.m(q))}p=t==null
o=null
if(!p)if(k>0){o=u.t
n=A.c([t,1000],o)
o=A.c([k],o)
o=A.C(A.m(n),A.m(o))}n=null
if(p||r)p=n
else{p=k-j
if(p>0){n=u.t
m=A.c([t,1000],n)
n=A.c([p],n)
n=A.C(A.m(m),A.m(n))
p=n}else p=n}return A.r(["check_on",s,"out_on",l,"fertile_x10",q,"of_all_x10",o,"of_fertile_x10",p,"left",k-(r?0:j)-i],u.N,u.z)},
$S:3}
A.lr.prototype={
$1(a){var t=u.Y.a($.F.h(0,"farm")),s=t==null?null:t.h(0,"settings")
t=u.f.b(s)?s:B.i
t=A.nD(t,A.f(J.I(a,0))).a
return A.r(["cycle",t[1],"gestation",t[3],"dry",t[2],"check",t[0],"wait",t[4]],u.N,u.I)},
$S:102}
A.ls.prototype={
$1(a){var t=u.P.a(J.I(a,0)),s=A.tk($.F,t),r=A.pe($.F,t),q=A.bA(A.nE($.F,t),u.N,u.z)
q.l(0,"standing",s)
q.l(0,"words",A.ka(s))
q.l(0,"group",r)
q.l(0,"group_name",A.ed(r))
return q},
$S:3}
A.lt.prototype={
$1(a){return A.tb($.F)},
$S:6}
A.lu.prototype={
$1(a){var t,s,r,q=A.c([],u.o)
for(t=u.N,s=0;s<7;++s){r=B.c7[s]
q.push(A.r(["id",r,"words",A.ed(r),"icon",A.pa(r)],t,t))}return q},
$S:13}
A.lv.prototype={
$1(a){return A.nB($.F,A.f(J.I(a,0)))},
$S:48}
A.lw.prototype={
$1(a){return A.r(["late",A.pf($.F),"day",A.nC($.F),"repeats",A.ti($.F),"sires",A.ph($.F,"sire"),"hands",A.ph($.F,"technician"),"males",A.tf($.F)],u.N,u.Q)},
$S:17}
A.ly.prototype={
$1(a){var t=J.Q(a),s=A.tc($.F,u.P.a(t.h(a,0)),A.A(t.h(a,1)),A.A(t.h(a,2)))
A:{if(typeof s=="string"){t=A.t8(s)
break A}t=null
break A}return t},
$S:49}
A.lz.prototype={
$1(a){return A.nA($.F,u.P.a(J.I(a,0)))},
$S:3}
A.lA.prototype={
$1(a){return A.te($.F)},
$S:6}
A.lB.prototype={
$1(a){return A.pi($.F,A.e(J.I(a,0)))},
$S:3}
A.lC.prototype={
$1(a){return A.pg($.F)},
$S:6}
A.lD.prototype={
$1(a){return A.tl($.F)},
$S:6}
A.lE.prototype={
$1(a){return A.td($.F,u.P.a(J.I(a,0)))},
$S:6}
A.lF.prototype={
$1(a){return A.pc(A.f(J.I(a,0)))},
$S:2}
A.lG.prototype={
$1(a){var t=A.ta($.F,A.f(J.I(a,0)))
return t==null?null:t.h(0,"id")},
$S:105}
A.lH.prototype={
$1(a){return"animal:"},
$S:2}
A.lJ.prototype={
$1(a){var t,s,r,q,p,o=A.c([],u.gy)
for(t=A.tj(A.e(J.I(a,0))),s=t.length,r=u.n,q=0;q<t.length;t.length===s||(0,A.G)(t),++q){p=t[q]
o.push(A.c([p.a,p.b],r))}return o},
$S:106}
A.lK.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.o,d=A.c([],e)
for(t=u.N,s=0;s<8;++s){r=B.dj[s]
d.push(A.r(["id",r,"words",A.pd(r)],t,t))}q=A.c([],e)
for(s=0;s<3;++s){r=B.dU[s]
q.push(A.r(["id",r,"words",A.p8(r)],t,t))}e=A.c([],e)
for(s=0;s<4;++s){r=B.I[s]
e.push(A.r(["id",r,"words",A.pb(r)],t,t))}p=A.c([],u.d)
for(o=u.K,s=0;s<5;++s){n=B.cZ[s]
p.push(A.r(["mark",n,"words",A.ny(n),"means",A.t7(n)],t,o))}o=A.ny(null)
p.push(A.r(["mark",null,"words",o,"means",$.a?"\u098f\u0987 \u09ac\u09be\u0981\u099f \u09ac\u09a8\u09cd\u09a7":"This quarter is blind"],t,u.T))
o=u.s
m=A.c([],o)
for(n=1;n<=5;++n)m.push(A.t9(n))
l=$.a
k=l?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0, \u09b6\u09c1\u0995\u09a8\u09cb \u0993 \u0986\u09b2\u09be\u09a6\u09be \u099c\u09be\u09af\u09bc\u0997\u09be":"A clean, dry place of her own"
j=l?"\u09aa\u09c1\u09b0\u09c1 \u0996\u09a1\u09bc\u09c7\u09b0 \u09ac\u09bf\u099b\u09be\u09a8\u09be":"Thick straw to lie on"
i=l?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u0995\u09be\u09aa\u09a1\u09bc, \u0997\u09b0\u09ae \u09aa\u09be\u09a8\u09bf \u0993 \u09b8\u09be\u09ac\u09be\u09a8":"Clean cloths, warm water and soap"
h=l?"\u09a8\u09be\u09ad\u09bf\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6\u09ae\u09a4\u09cb":"Disinfectant for the navel, as the vet advised"
g=l?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7 \u0996\u09be\u0993\u09af\u09bc\u09be\u09a8\u09cb\u09b0 \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u09ac\u09cb\u09a4\u09b2 \u09ac\u09be \u09ac\u09be\u09b2\u09a4\u09bf":"A clean bottle or bucket for the first milk"
f=l?"\u09b0\u09be\u09a4\u09c7\u09b0 \u0986\u09b2\u09cb \u09ac\u09be \u099f\u09b0\u09cd\u099a":"A light for the night"
k=A.c([k,j,i,h,g,f,l?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0 \u09b9\u09be\u09a4\u09c7\u09b0 \u0995\u09be\u099b\u09c7":"The number of the vet at hand"],o)
l=$.a
j=l?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be \u0995\u09b0\u09c7 \u09a8\u09bf\u09a8, \u09aa\u09cd\u09b0\u09a6\u09be\u09b9 \u09a5\u09be\u0995\u09b2\u09c7 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a6\u09c7\u0996\u09be\u09a8":"Test the udder; see the vet first if a quarter is ill"
i=l?"\u09a6\u09be\u09a8\u09be\u09a6\u09be\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u0995\u09ae\u09be\u09a8, \u0996\u09a1\u09bc \u0993 \u09aa\u09be\u09a8\u09bf \u099a\u09b2\u09ac\u09c7":"Less concentrate; hay and water go on"
h=l?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb \u09a6\u09c1\u0987 \u09ac\u09c7\u09b2\u09be \u09a5\u09c7\u0995\u09c7 \u098f\u0995 \u09ac\u09c7\u09b2\u09be, \u09a4\u09be\u09b0\u09aa\u09b0 \u09ac\u09a8\u09cd\u09a7":"From two milkings to one, then stop"
g=l?"\u09b6\u09c7\u09b7 \u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u09aa\u09b0 \u09ac\u09be\u0981\u099f \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u09b0\u09be\u0996\u09c1\u09a8":"Keep the teats clean after the last milking"
return A.r(["signs",d,"eases",q,"quarters",e,"marks",p,"scores",m,"prepare",k,"drying",A.c([j,i,h,g,l?"\u0993\u09b2\u09be\u09a8\u09c7 \u0993\u09b7\u09c1\u09a7 \u09b2\u09be\u0997\u09ac\u09c7 \u0995\u09bf \u09a8\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"Ask the vet whether the udder needs medicine"],o)],t,u.ew)},
$S:107}
A.lL.prototype={
$1(a){return A.nx($.F,A.f(J.I(a,0)))},
$S:37}
A.lM.prototype={
$1(a){var t=$.F,s=A.f(J.I(a,0)),r=A.ec(t,$.bL().h(0,s).$1(t))
return A.r(["title",r.d,"icon",r.c,"words",r.e],u.N,u.T)},
$S:33}
A.lN.prototype={
$1(a){var t=J.Q(a)
return A.t2($.F,A.f(t.h(a,0)),A.f(t.h(a,1)))},
$S:3}
A.lO.prototype={
$1(a){var t=J.Q(a)
return A.t6($.F,A.f(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:3}
A.lP.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=J.Q(a),k=A.f(l.h(a,0)),j=u.P.a(l.h(a,1))
l=$.F
t=A.ec(l,$.bL().h(0,k).$1(l))
l=u.N
s=A.bA(t.al(),l,u.z)
s.l(0,"asks",A.qh(t.f,j))
s.l(0,"lacks",A.t3($.F,k,j))
r=A.c([],u.J)
for(q=A.t4(k,j),p=q.length,o=u.K,n=0;n<q.length;q.length===p||(0,A.G)(q),++n){m=q[n]
r.push(A.r(["stop",m.a,"words",m.b],l,o))}s.l(0,"notes",r)
return s},
$S:3}
A.lQ.prototype={
$1(a){var t=J.Q(a)
return A.t1($.F,A.f(t.h(a,0)),u.P.a(t.h(a,1)),A.f(t.h(a,2)))},
$S:3}
A.lR.prototype={
$1(a){var t=J.Q(a)
return A.bx(A.f(t.h(a,0)),A.f(t.h(a,1)))},
$S:2}
A.lS.prototype={
$1(a){var t,s,r,q=A.c([],u.o)
for(t=u.N,s=0;s<8;++s){r=B.n[s]
q.push(A.r(["id",r,"words",A.i7(r)],t,t))}return q},
$S:13}
A.lU.prototype={
$1(a){var t=J.Q(a)
return A.nv(A.od("items",t.h(a,0)),A.e(t.h(a,1)))},
$S:2}
A.lV.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=A.c([],u.J)
for(t=A.ud($.F),s=t.length,r=u.N,q=u.K,p=u.o,o=0;o<t.length;t.length===s||(0,A.G)(t),++o){n=t[o]
m=n.b
l=A.uc(m)
k=A.c([],p)
for(j=J.a5(n.a);j.j();)k.push(new A.l3(j.gm()).$0())
i.push(A.r(["shelf",m,"title",l,"books",k],r,q))}return i},
$S:46}
A.l3.prototype={
$0(){var t=this.a,s=A.pL(t).a,r=u.N
return A.r(["book",t,"icon",s[1],"title",s[2],"about",s[0],"type",s[3]],r,r)},
$S:109}
A.lW.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.c([],u.X)
for(t=A.nV($.F,A.f(J.I(a,0))),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),r=u.N,q=u.z,s=s.i("h.E");t.j();){p=t.d
if(p==null)p=s.a(p)
o=A.mZ(A.u9($.F,p))
n=A.aJ(r,q)
n.v(0,o)
n.l(0,"record",p)
m.push(n)}return m},
$S:6}
A.lX.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j="kind",i=u.P.a(J.I(a,0)),h=A.c([],u.J)
for(t=A.ub($.F,i),s=t.length,r=u.N,q=u.K,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p].a
h.push(A.r(["icon",o[1],"words",o[3],"type",o[2],"given",o[0]],r,q))}t=A.u6($.F,i)
s=$.F
s=J.n(i.h(0,"open"),!0)&&!B.hz.A(0,i.h(0,j))&&A.nx(s,A.j(i.h(0,j))+".save")&&A.aD(s,"daily")
switch(i.h(0,j)){case"sick":q=A.u8($.F,i)
break
case"order":q=A.u7($.F,i)
break
default:q=null
break}if(J.n(i.h(0,j),"contract")){o=A.c([],u.fy)
for(n=A.rO($.F,i),m=n.length,l=u.T,p=0;p<n.length;n.length===m||(0,A.G)(n),++p){k=n[p].a
o.push(A.r(["name",k[1],"ours",k[2],"theirs",k[3],"difference",k[0]],r,l))}}else o=null
return A.r(["next",h,"again",t,"ends",s,"text",q,"contract",o,"portions",J.n(i.h(0,j),"ration")?A.tG($.F,i):null],r,u.Q)},
$S:17}
A.lY.prototype={
$1(a){var t,s,r,q=A.c([],u.o)
for(t=u.N,s=0;s<5;++s){r=B.bm[s]
q.push(A.r(["id",r,"title",A.oT(r).b,"about",A.oT(r).a],t,t))}return q},
$S:13}
A.lZ.prototype={
$1(a){var t=A.rD(u.P.a(J.I(a,0)),A.f($.F.h(0,"today"))).a
return A.r(["icon",t[0],"title",t[1],"under",t[2],"value",t[3]],u.N,u.T)},
$S:33}
A.m_.prototype={
$1(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6="owes_us_p",a7="dead",a8="death_x10",a9="avg_g",b0="fcr_x100",b1="sell_on",b2=u.z,b3=A.en(b2)
for(t=A.rE($.F),s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)b3.n(0,t[r].h(0,"id"))
t=u.X
s=A.c([],t)
for(q=A.nq($.F),p=q.length,o=u.P,n=u.s,m=u.N,l=u.t,k=u.g,r=0;r<q.length;q.length===p||(0,A.G)(q),++r){j=q[r]
i=A.aJ(m,b2)
i.v(0,j)
i.l(0,"soon",b3.A(0,j.h(0,"id")))
i.l(0,"feed_words",A.rB(j))
h=A.o(j.h(0,a6))
if(h==null)h=0
g=A.o(j.h(0,"we_owe_p"))
if(g==null)g=0
if(j.h(0,a6)==null)f=a5
else{f=A.c([],n)
if(h>0||g===0){e="\u09aa\u09be\u09ac\u09c7\u09a8 "+A.S(h,a5,!0)
d=A.S(h,a5,!0)+" to get"
f.push($.a?e:d)}if(g>0){e="\u09a6\u09c7\u09ac\u09c7\u09a8 "+A.S(g,a5,!0)
d=A.S(g,a5,!0)+" to pay"
f.push($.a?e:d)}f=B.a.J(f,", ")}i.l(0,"debt",f)
f=A.c([],t)
e=k.a(j.h(0,"batches"))
e=J.J(e==null?B.h:e,o)
d=e.$ti
e=new A.l(e,e.gk(0),d.i("l<h.E>"))
d=d.i("h.E")
while(e.j()){c=e.d
if(c==null)c=d.a(c)
b=A.aJ(m,b2)
b.v(0,c)
a=A.f($.F.h(0,"today"))
a0=A.e(c.h(0,"age_days"))
a1=A.w(A.y(a0),a5)+" \u09a6\u09bf\u09a8"
a0=a0===1?"1 day":A.w(A.y(a0),a5)+" days"
if($.a)a0=a1
a1=A.w(A.y(A.e(c.h(0,"left"))),a5)+"\u099f\u09bf \u0986\u099b\u09c7"
a2=A.w(A.y(A.e(c.h(0,"left"))),a5)+" birds"
a0=A.c([a0,$.a?a1:a2],n)
if(A.a0(c.h(0,a7))){a1=A.w(A.y(A.e(c.h(0,a7))),a5)+"\u099f\u09bf \u09ae\u09b0\u09c7\u099b\u09c7 ("+A.W(A.e(c.h(0,a8)),1,a5)+"%)"
a2=A.j(c.h(0,a7))+" died ("+A.W(A.e(c.h(0,a8)),1,a5)+"%)"
a0.push($.a?a1:a2)}if(A.a0(c.h(0,a9))){a1=A.c([A.e(c.h(0,a9))],l)
a2=A.c([10],l)
a2=A.cp(A.C(A.m(a1),A.m(a2)),2)
a1=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
a1="\u0997\u09a1\u09bc "+(a2+" "+a1)
a2=A.c([A.e(c.h(0,a9))],l)
a3=A.c([10],l)
a3=A.cp(A.C(A.m(a2),A.m(a3)),2)
a2=$.a
a4=a2?"\u0995\u09c7\u099c\u09bf":"kg"
a4="average "+(a3+" "+a4)
a0.push(a2?a1:a4)}if(A.a0(c.h(0,b0)))a0.push("FCR "+A.W(A.e(c.h(0,b0)),2,a5))
if(typeof c.h(0,b1)=="string"){a1="\u09a4\u09c1\u09b2\u09ac\u09c7 "+A.am(A.f(c.h(0,b1)),a)
a="to be lifted "+A.am(A.f(c.h(0,b1)),a)
a0.push($.a?a1:a)}b.l(0,"words",a0)
f.push(b)}i.l(0,"batches",f)
s.push(i)}return s},
$S:6}
A.m0.prototype={
$1(a){var t="name",s="owes_us_p",r=$.F,q=u.P.a(J.I(a,0)),p=u.f,o="\u0986\u09b8\u09b8\u09be\u09b2\u09be\u09ae\u09c1 \u0986\u09b2\u09be\u0987\u0995\u09c1\u09ae "+A.j(q.h(0,t))+"\u0964 "+A.j(p.a(r.h(0,"farm")).h(0,t))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u0986\u09aa\u09a8\u09be\u09b0 \u0995\u09be\u099b\u09c7 "+A.S(A.e(q.h(0,s)),null,!0)+" \u09ac\u09be\u0995\u09bf \u0986\u099b\u09c7\u0964 \u09b8\u09c1\u09ac\u09bf\u09a7\u09be\u09ae\u09a4\u09cb \u09a6\u09bf\u09b2\u09c7 \u0989\u09aa\u0995\u09be\u09b0 \u09b9\u09af\u09bc\u0964 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u0995\u09bf\u099b\u09c1 \u09a8\u09be \u09ae\u09bf\u09b2\u09b2\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7\u09a8\u0964"
q="Dear "+A.j(q.h(0,t))+", by the book of "+A.j(p.a(r.h(0,"farm")).h(0,t))+" "+A.S(A.e(q.h(0,s)),null,!0)+" is still open. Please pay when it suits you, and tell us if your book differs."
return $.a?o:q},
$S:2}
A.m1.prototype={
$1(a2){var t,s,r,q,p,o,n,m,l,k=null,j="state",i="count",h="lot_no",g="due_on",f=$.F,e=J.Q(a2),d=u.P,c=d.a(e.h(a2,0)),b=A.f(f.h(0,"today")),a=J.n(c.h(0,j),"done"),a0=A.A(c.h(0,"until_on")),a1=A.j(c.h(0,"name"))
f=A.jQ(f,c)
if(f==null)if(c.h(0,"species")==null)f=k
else f=$.a?"\u09aa\u09c1\u09b0\u09cb \u09aa\u09be\u09b2":"The whole herd"
t=u.m
f=A.c([f,A.A(c.h(0,"way"))],t)
if(a){t=A.c([],t)
if(c.h(0,i)!=null){s=A.w(A.y(A.e(c.h(0,i))),k)+"\u099f\u09bf\u0995\u09c7"
r=A.j(c.h(0,i))+" given"
t.push($.a?s:r)}if(c.h(0,h)!=null){s="\u09ad\u09be\u09af\u09bc\u09be\u09b2 "+A.j(c.h(0,h))
r="vial "+A.j(c.h(0,h))
t.push($.a?s:r)}if(J.n(c.h(0,"cold"),!1))t.push($.a?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be\u09af\u09bc \u099b\u09bf\u09b2 \u09a8\u09be":"was not kept cold")
t.push(A.A(c.h(0,"given_by")))
B.a.v(f,t)}if(J.n(c.h(0,j),"skipped")){t="\u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09a8\u09bf: "+A.j(c.h(0,"reason"))
s="left out: "+A.j(c.h(0,"reason"))
f.push($.a?t:s)}if(J.n(c.h(0,j),"due")){t="\u09b8\u09c2\u09a4\u09cd\u09b0: "+A.j(c.h(0,"source"))
s="source: "+A.j(c.h(0,"source"))
f.push($.a?t:s)}f=A.nT(f)
if(a||J.n(c.h(0,j),"skipped"))c=A.am(A.f(c.h(0,"done_on")),b)
else c=a0==null||a0===c.h(0,g)?A.am(A.f(c.h(0,g)),b):A.N(A.f(c.h(0,g)))+" \u2013 "+A.N(a0)
t=u.N
s=u.z
c=A.bA(A.mZ(new A.bq(["farm/vial",a1,f,c])),t,s)
f=A.c([],u.X)
a1=u.g.a($.F.h(0,"items"))
a1=J.J(a1==null?B.h:a1,d)
r=a1.$ti
a1=new A.l(a1,a1.gk(0),r.i("l<h.E>"))
r=r.i("h.E")
q=u.Y
while(a1.j()){p=a1.d
if(p==null)p=r.a(p)
if(J.n(p.h(0,"kind"),"vaccine")&&p.h(0,"pack")!=null){o=A.bE($.F,"batches",d.a(e.h(a2,0)).h(0,"batch_id"))
o=q.a(o==null?k:o.h(0,"figures"))
n=A.o(o==null?k:o.h(0,"left"))
m=A.o(p.h(0,"pack"))
l=n==null||m==null?k:B.c.W(n+m-1,m)
if(A.a0(l))f.push(A.r(["item_id",p.h(0,"id"),"n",l],t,s))}}c.l(0,"vials",f)
return c},
$S:3}
A.m2.prototype={
$1(a){var t,s,r,q=J.Q(a),p=u.P,o=u.N,n=A.bA(A.mZ(A.ua($.F,p.a(q.h(a,0)))),o,u.z)
o=A.M(o,u.T)
for(t=0;t<3;++t){s=B.J[t]
r=A.f(p.a(q.h(a,0)).h(0,"last_dose_on"))
o.l(0,s,A.e5(A.o(p.a(q.h(a,0)).h(0,s+"_days")),r).a)}n.l(0,"free",o)
return n},
$S:3}
A.m4.prototype={
$1(a){var t=J.J(u.j.a(J.I(a,0)),u.N),s=A.c([],u.s)
if(t.A(t,"water")||t.A(t,"water_high"))s.push($.a?"\u09aa\u09be\u09a8\u09bf\u09b0 \u09b2\u09be\u0987\u09a8, \u09a8\u09bf\u09aa\u09b2 \u0993 \u099f\u09cd\u09af\u09be\u0982\u0995":"Water line, nipples and tank")
s.push($.a?"\u09aa\u09be\u0996\u09bf\u09b0 \u09a8\u09a1\u09bc\u09be\u099a\u09a1\u09bc\u09be \u0993 \u09a1\u09be\u0995":"How the birds move and sound")
s.push($.a?"\u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be\u09b0 \u09b0\u0982 \u0993 \u0998\u09a8\u09a4\u09cd\u09ac":"Colour and thickness of the droppings")
s.push($.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u0997\u09a8\u09cd\u09a7 \u0993 \u09ac\u09be\u09a4\u09be\u09b8":"Warmth, smell and air of the shed")
if(t.A(t,"feed")||t.A(t,"eggs"))s.push($.a?"\u0996\u09be\u09a6\u09cd\u09af \u09a8\u09a4\u09c1\u09a8 \u09ac\u09b8\u09cd\u09a4\u09be\u09b0 \u0995\u09bf \u09a8\u09be, \u09ad\u09c7\u099c\u09be \u09ac\u09be \u099b\u09a4\u09cd\u09b0\u09be\u0995 \u0986\u099b\u09c7 \u0995\u09bf \u09a8\u09be":"Whether the feed is a new bag, damp or mouldy")
if(t.A(t,"eggs"))s.push($.a?"\u0986\u09b2\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc \u09a0\u09bf\u0995 \u0986\u099b\u09c7 \u0995\u09bf \u09a8\u09be":"Whether the hours of light are right")
if(t.A(t,"dead"))s.push($.a?"\u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09bf\u0996\u09c7 \u09b0\u09be\u0996\u09c1\u09a8":"Write the signs on the dead")
return s},
$S:16}
A.m5.prototype={
$1(a){return A.r3($.F,A.e(J.I(a,0)))},
$S:3}
A.m6.prototype={
$1(a){return A.uv($.F)},
$S:3}
A.m7.prototype={
$1(a){return A.uz($.F)},
$S:6}
A.m8.prototype={
$1(a){var t=J.Q(a),s=u.P.a(t.h(a,0)),r=A.e(t.h(a,1))
t=A.e(t.h(a,2))
return A.uA(s,A.dZ().gbD(),r,t)},
$S:23}
A.m9.prototype={
$1(a){return A.tZ($.F,A.e(J.I(a,0)))},
$S:6}
A.ma.prototype={
$1(a){return A.u1($.F)},
$S:6}
A.mb.prototype={
$1(a){var t=J.Q(a),s=u.P,r=new A.mM()
s=A.rR(s.a(t.h(a,0)),J.J(u.j.a(t.h(a,1)),s)).a
return A.r(["same",s[3],"ours",r.$1(s[1]),"theirs",r.$1(s[2]),"difference_p",s[0]],u.N,u.K)},
$S:36}
A.mM.prototype={
$1(a){var t,s,r,q,p,o
u.ce.a(a)
t=A.c([],u.X)
for(s=a.length,r=u.N,q=u.z,p=0;p<a.length;a.length===s||(0,A.G)(a),++p){o=a[p]
t.push(A.r(["on",o.a,"p",o.b],r,q))}return t},
$S:111}
A.mc.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=new A.mL(),i=u.P.a(J.I(a,0)),h=A.c([],u.dY)
for(t=A.nV($.F,"nutrient"),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<h.E>")),s=s.i("h.E"),r=u.f;t.j();){q=t.d
if(q==null)q=s.a(q)
if(J.n(q.h(0,"open"),!0)){p=A.od("items",q.h(0,"item_id"))
if(r.b(p)){o=p.h(0,"price_p")!=null
n=p}else{n=null
o=!1}if(o){o=A.f(n.h(0,"id"))
m=A.e(n.h(0,"price_p"))
h.push(new A.dL([j.$1(q.h(0,"values")),o,A.o(q.h(0,"most_x10")),m]))}}}if(h.length===0)return null
h=A.tA(h,j.$1(i.h(0,"least")),j.$1(i.h(0,"most"))).a
t=h[1]
s=h[3]
r=h[2]
q=h[4]
o=A.c([],u.m)
for(h=h[0],m=h.length,l=0;l<h.length;h.length===m||(0,A.G)(h),++l){k=h[l]
o.push(k==="nothing"?null:A.i7(k))}return A.r(["grams",t,"kg_p",s,"holds",r,"unknown",q,"fails",o],u.N,u.K)},
$S:112}
A.mL.prototype={
$1(a){var t,s=A.M(u.N,u.S),r=(u.f.b(a)?a:B.i).gP()
r=r.gp(r)
while(r.j()){t=r.gm()
s.l(0,A.f(t.a),A.e(t.b))}return s},
$S:113}
A.md.prototype={
$1(a){return A.tB(A.f(J.I(a,0)))},
$S:2}
A.mf.prototype={
$1(a){var t=J.Q(a)
return A.tW($.F,A.f(t.h(a,0)),A.e(t.h(a,1)))},
$S:49}
A.mg.prototype={
$1(a){var t,s,r,q,p,o,n=u.P.a(J.I(a,0)),m=u.s,l=A.c([],m)
for(t=J.a5(u.j.a($.F.h(0,"units"))),s=u.f;t.j();){r=s.a(t.gm())
if(J.n(r.h(0,"id"),n.h(0,"unit_id")))l.push(A.j(r.h(0,"name")))}l=B.a.aG(l)
t=A.f($.F.h(0,"today"))
r=A.j(n.h(0,"name"))
m=A.c([l],m)
if(n.h(0,"at")==null)m.push($.a?"\u098f\u0996\u09a8\u0993 \u0995\u09bf\u099b\u09c1 \u09aa\u09be\u09a0\u09be\u09af\u09bc\u09a8\u09bf":"has sent nothing yet")
else if(J.n(n.h(0,"wrong"),"silent"))m.push($.a?"\u09e9 \u0998\u09a3\u09cd\u099f\u09be\u09b0 \u09ac\u09c7\u09b6\u09bf \u0996\u09ac\u09b0 \u09a8\u09c7\u0987":"no word for more than 3 hours")
else B.a.v(m,A.pK(s.a(n.h(0,"last"))))
m=B.a.J(m,", ")
if(n.h(0,"at")==null)l=null
else{l=A.e(n.h(0,"at"))
q=A.oI(l)
p=B.c.C(B.c.q(l,60)+360,1440)
o=A.nR(B.f.aH(""+B.c.q(p,60),2,"0")+":"+B.f.aH(""+B.c.C(p,60),2,"0"))
l=q===t?o:A.N(q)+", "+o}return A.mZ(new A.bq(["ui/thermometer-simple",r,m,l]))},
$S:3}
A.mh.prototype={
$1(a){var t,s="\n\nHeader:\nAuthorization: Bearer ",r=J.Q(a),q=A.f(r.h(a,0))
r=A.f(r.h(a,1))
t="\u09af\u09a8\u09cd\u09a4\u09cd\u09b0\u099f\u09bf \u098f\u0987 \u09a0\u09bf\u0995\u09be\u09a8\u09be\u09af\u09bc POST \u0995\u09b0\u09ac\u09c7:\n"+q+s+r+'\nContent-Type: application/json\n\n\u09a4\u09a5\u09cd\u09af, \u09af\u09c7\u099f\u09bf \u09ae\u09be\u09aa\u09c7 \u09b6\u09c1\u09a7\u09c1 \u09b8\u09c7\u099f\u09bf:\n{"temp_c": 30.5, "humidity": 65, "ammonia_ppm": 12}\n\n\u09eb \u09a5\u09c7\u0995\u09c7 \u09e7\u09eb \u09ae\u09bf\u09a8\u09bf\u099f \u09aa\u09b0 \u09aa\u09b0 \u09aa\u09be\u09a0\u09be\u09b2\u09c7\u0987 \u09b9\u09ac\u09c7\u0964'
r="The device sends a POST to this address:\n"+q+s+r+'\nContent-Type: application/json\n\nWhat it measures, and only that:\n{"temp_c": 30.5, "humidity": 65, "ammonia_ppm": 12}\n\nOnce in 5 to 15 minutes is enough.'
return $.a?t:r},
$S:2}
A.mi.prototype={
$1(a){var t,s,r="low_p",q=u.P.a(J.I(a,0)),p=A.r5(A.f(q.h(0,"what"))),o=A.r4(A.f(q.h(0,"what"))),n=J.n(q.h(0,r),q.h(0,"high_p"))?A.S(A.e(q.h(0,r)),null,!0):A.S(A.e(q.h(0,r)),null,!0)+"\u2013"+A.S(A.e(q.h(0,"high_p")),null,!0)
if(q.h(0,"on")!=null){t=A.f($.F.h(0,"today"))
s=A.f(q.h(0,"on"))
s=B.c.q(A.B(t+"T00:00:00Z").N(A.B(s+"T00:00:00Z")).a,864e8)>3
t=s}else t=!1
return A.r(["what",p,"each",o,"price",n,"old",t],u.N,u.K)},
$S:36}
A.mj.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.c([],u.X)
for(t=A.o_($.F),s=t.length,r=u.N,q=u.z,p=0;p<t.length;t.length===s||(0,A.G)(t),++p){o=t[p]
n=A.aJ(r,q)
n.v(0,o)
n.v(0,A.qr(A.nZ($.F,o)))
m.push(n)}return m},
$S:6}
A.mk.prototype={
$1(a){return A.wp($.F)},
$S:2}
A.ml.prototype={
$1(a){var t=J.Q(a)
return A.qr(A.rZ($.F,A.f(t.h(a,0)),u.P.a(t.h(a,1))))},
$S:3}
A.mm.prototype={
$1(a){return A.nM(A.f(J.I(a,0)))},
$S:2}
A.mn.prototype={
$1(a){return B.dI},
$S:16}
A.mo.prototype={
$1(a){return A.eo(A.f(J.I(a,0)))},
$S:2}
A.mq.prototype={
$1(a){return A.pN(A.f(J.I(a,0)))},
$S:2}
A.mr.prototype={
$1(a){return A.ka(A.f(J.I(a,0)))},
$S:2}
A.ms.prototype={
$1(a){return A.uf(A.f(J.I(a,0)))},
$S:2}
A.mt.prototype={
$1(a){var t=J.Q(a),s=u.N
return A.r(["name",A.nJ(A.f(t.h(a,0))),"icon",A.tx(A.f(t.h(a,0)))],s,s)},
$S:114}
A.mu.prototype={
$1(a){return A.r(["birds",B.C,"cattle",B.u],u.N,u.dy)},
$S:115}
A.mv.prototype={
$1(a){return A.w(A.y(A.e(J.I(a,0))),null)},
$S:2}
A.mw.prototype={
$1(a){return A.w(A.f(J.I(a,0)),null)},
$S:2}
A.mx.prototype={
$1(a){var t=J.Q(a)
return A.W(A.e(t.h(a,0)),A.e(t.h(a,1)),null)},
$S:2}
A.my.prototype={
$1(a){return A.tY(A.f(J.I(a,0)))},
$S:48}
A.mz.prototype={
$1(a){var t=J.Q(a)
return A.S(A.e(t.h(a,0)),null,A.eT(t.h(a,1)))},
$S:2}
A.mB.prototype={
$1(a){return A.a7(A.e(J.I(a,0)))},
$S:2}
A.mC.prototype={
$1(a){return A.N(A.f(J.I(a,0)))},
$S:2}
A.mD.prototype={
$1(a){var t,s,r=A.tJ(A.B(A.f(J.I(a,0))))-1
if(!(r>=0&&r<7))return A.i(B.H,r)
t=B.H[r]
r=t.a
s=t.b
return $.a?r:s},
$S:2}
A.mE.prototype={
$1(a){return A.am(A.f(J.I(a,0)),A.f($.F.h(0,"today")))},
$S:2}
A.mF.prototype={
$1(a){return A.nR(A.f(J.I(a,0)))},
$S:2}
A.mG.prototype={
$1(a){var t=J.Q(a)
return A.dZ().bG(A.e(t.h(a,0)),A.o(t.h(a,1)))},
$S:2}
A.mH.prototype={
$1(a){var t=J.Q(a)
return A.dZ().bH(A.f(t.h(a,0)),A.o(t.h(a,1)))},
$S:38}
A.mI.prototype={
$1(a){return A.dZ().gbI()},
$S:2}
A.mJ.prototype={
$1(a){return A.pV(A.f(J.I(a,0)))},
$S:2}
A.mK.prototype={
$1(a){return A.dZ().gb3()},
$S:2}
A.l8.prototype={
$1(a){return A.pU(A.f(J.I(a,0)))},
$S:2}
A.l9.prototype={
$1(a){return A.dZ().ap(A.e(J.I(a,0)))},
$S:2}
A.la.prototype={
$1(a){return A.a2(A.e(J.I(a,0)))},
$S:2}
A.lb.prototype={
$1(a){return A.av(A.e(J.I(a,0)))},
$S:2}
A.lc.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.f(J.I(a,0)),g=new A.jy(A.c([],u.v))
g.cg(h)
t=A.tN(B.N,g,1)
s=A.tP(new A.jv(t,B.N,t*4+17,g))
g=u.s
h=A.c([],g)
for(r=s.a,q=s.e,p=q.length,o=r-1,n=0;n<r;++n){m=A.c([],g)
for(l=n*r,k=r<=n,j=0;j<r;++j){if(k)A.a8(A.ag(n,0,o,"row",null))
if(r<=j)A.a8(A.ag(j,0,o,"col",null))
i=l+j
if(!(i<p))return A.i(q,i)
m.push(q[i]===2?"1":"0")}h.push(B.a.aG(m))}return h},
$S:16}
A.ne.prototype={
$2(a,b){var t
A.f(a)
A.f(b)
t=$.qV().h(0,a)
t.toString
return B.z.cn(t.$1(u.j.a(B.z.cl(b,null))),null)},
$S:116};(function aliases(){var t=J.bz.prototype
t.bP=t.t
t=A.h.prototype
t.bQ=t.aL
t=A.q.prototype
t.bO=t.ag})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._static_1,q=hunkHelpers._instance_1u,p=hunkHelpers.installStaticTearOff
t(J,"vl","tr",117)
s(J.H.prototype,"gao","A",11)
r(A,"vy","vA",12)
q(A.af.prototype,"gaj","I",11)
s(A.al.prototype,"gao","A",11)
q(A.aI.prototype,"gaj","I",11)
q(A.a1.prototype,"gaj","I",11)
q(A.bV.prototype,"gaj","I",11)
r(A,"wl","v9",43)
q(A.dm.prototype,"gaj","I",11)
p(A,"vQ",0,function(){return{culled:B.e,dead:B.e,moved:B.e,placed:B.e,sold:B.e}},["$5$culled$dead$moved$placed$sold"],["ri"],118,0)
p(A,"w5",0,function(){return{avgG:B.e,birds:B.e}},["$2$avgG$birds"],["rr"],119,0)
p(A,"w1",0,function(){return{feedG:B.e,weightG:B.e}},["$2$feedG$weightG"],["ro"],120,0)
p(A,"w_",0,function(){return{ageDays:B.e,feedG:B.e,placed:B.e,weightG:B.e}},["$4$ageDays$feedG$placed$weightG"],["oJ"],121,0)
p(A,"vS",0,function(){return{costP:B.e,weightG:B.e}},["$2$costP$weightG"],["rk"],122,0)
p(A,"wd",0,function(){return{costP:B.e,priceP:B.e}},["$2$costP$priceP"],["ru"],123,0)
p(A,"w3",0,function(){return{avgG:B.e,birds:B.e,deathPer100k:B.e,feedG:B.e,feedPriceP:B.e,gainG:B.e,otherP:B.e,priceTodayP:B.e,priceTomorrowP:B.e}},["$9$avgG$birds$deathPer100k$feedG$feedPriceP$gainG$otherP$priceTodayP$priceTomorrowP"],["oK"],124,0)
p(A,"w4",0,function(){return{eggs:B.e,hens:B.e}},["$2$eggs$hens"],["rq"],125,0)
p(A,"w2",0,function(){return{eggs:B.e,feedG:B.e,feedPriceP:B.e,hens:B.e}},["$4$eggs$feedG$feedPriceP$hens"],["rp"],126,0)
p(A,"vZ",0,function(){return{eggs:B.e,feedP:B.e,otherP:B.e,rearP:B.e}},["$4$eggs$feedP$otherP$rearP"],["nm"],127,0)
p(A,"wb",0,function(){return{costP:B.e,days:B.e,endP:B.e,months:B.e}},["$4$costP$days$endP$months"],["oQ"],128,0)
p(A,"w9",0,function(){return{part:B.e,whole:B.e}},["$2$part$whole"],["rs"],129,0)
p(A,"vX",0,function(){return{apart:B.e,before:B.e,need:B.e,now:B.e}},["$4$apart$before$need$now"],["oH"],130,0)
p(A,"w0",0,function(){return{baseFatX100:B.e,baseP:B.e,fatX100:B.e,stepP:B.e}},["$4$baseFatX100$baseP$fatX100$stepP"],["rn"],131,0)
p(A,"vR",0,function(){return{cycleDays:B.e,dryDays:B.e,gestationDays:B.e,served:B.e}},["$4$cycleDays$dryDays$gestationDays$served"],["rj"],132,0)
p(A,"w8",0,function(){return{calved:B.e,goal:B.e,served:null,today:B.e}},["$4$calved$goal$served$today"],["oO"],133,0)
p(A,"w7",0,function(){return{cycleDays:B.e,from:B.e,last:B.e}},["$3$cycleDays$from$last"],["nn"],134,0)
p(A,"we",0,function(){return{minute:B.e,seen:B.e}},["$2$minute$seen"],["rv"],135,0)
p(A,"wf",0,function(){return{girthCm:B.e,lengthCm:B.e}},["$2$girthCm$lengthCm"],["rx"],136,0)
p(A,"vV",0,function(){return{days:B.e,fromG:B.e,toG:B.e}},["$3$days$fromG$toG"],["oG"],137,0)
p(A,"w6",0,function(){return{day:B.e,month:B.e,year:B.e}},["$3$day$month$year"],["oM"],138,0)
p(A,"vW",0,function(){return{perDay:B.e,stock:B.e}},["$2$perDay$stock"],["rm"],139,0)
p(A,"vP",0,function(){return{priceP:B.e,qty:B.e}},["$2$priceP$qty"],["rg"],140,0)
p(A,"vT",0,function(){return{cashP:B.e,creditP:B.e,days:B.e}},["$3$cashP$creditP$days"],["oF"],141,0)
p(A,"wa",0,function(){return{fixedG:B.e,milkMl:B.e,per100kgG:B.e,perLitreG:B.e,pregnant:B.e,pregnantG:B.e,weightG:B.e}},["$7$fixedG$milkMl$per100kgG$perLitreG$pregnant$pregnantG$weightG"],["oP"],142,0)
p(A,"wi",0,function(){return{days:B.e,lastDose:B.e}},["$2$days$lastDose"],["e5"],143,0)
p(A,"wc",0,function(){return{days:B.e,lastDose:B.e,today:B.e}},["$3$days$lastDose$today"],["rt"],144,0)
p(A,"vU",0,function(){return{birds:B.e,capacity:B.e,lengthCm:B.e,sqftX100:B.e,widthCm:B.e}},["$5$birds$capacity$lengthCm$sqftX100$widthCm"],["rl"],145,0)
p(A,"wh",0,function(){return{least:B.e,times:B.e,value:B.e,yesterday:B.e}},["$4$least$times$value$yesterday"],["rz"],146,0)
p(A,"vO",0,function(){return{on:B.e,placedOn:B.e}},["$2$on$placedOn"],["re"],147,0)
p(A,"vY",0,function(){return{utcSeconds:B.e}},["$1$utcSeconds"],["oI"],148,0)
p(A,"wg",0,function(){return{lastServerSeconds:B.e,phoneSeconds:B.e}},["$2$lastServerSeconds$phoneSeconds"],["ry"],149,0)
p(A,"nh",1,function(){return{bangla:null,short:!1}},["$3$bangla$short","$1"],["S",function(a){return A.S(a,null,!1)}],100,0)
r(A,"qB","a2",19)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.K,null)
r(A.K,[A.nH,J.eh,A.d6,J.bc,A.q,A.cG,A.a3,A.h,A.jP,A.l,A.cY,A.aF,A.c0,A.d7,A.cN,A.dh,A.d0,A.aB,A.bf,A.bG,A.bl,A.R,A.bV,A.cH,A.c3,A.bD,A.ej,A.bv,A.kp,A.jn,A.kY,A.a1,A.j_,A.cW,A.bU,A.bT,A.bS,A.dq,A.di,A.d9,A.eS,A.kO,A.l0,A.b2,A.eO,A.kZ,A.dR,A.eQ,A.c4,A.dp,A.dX,A.e8,A.ea,A.kV,A.l1,A.ai,A.bd,A.bO,A.kQ,A.es,A.d8,A.kR,A.hb,A.eg,A.Z,A.bX,A.bZ,A.k,A.L,A.dc,A.ju,A.d2,A.ez,A.ex,A.ey,A.iO,A.jy,A.eA,A.jv,A.d3,A.eB])
r(J.eh,[J.cP,J.cR,J.cT,J.cj,J.ck,J.ci,J.by])
r(J.cT,[J.bz,J.H,A.bW,A.cZ])
r(J.bz,[J.et,J.c1,J.bg])
s(J.ei,A.d6)
s(J.iP,J.H)
r(J.ci,[J.cQ,J.ek])
r(A.q,[A.bH,A.P,A.bh,A.D,A.c_,A.bk,A.dg,A.b1,A.bR,A.c2,A.eJ,A.eR,A.cw])
r(A.bH,[A.bN,A.dY])
s(A.dl,A.bN)
s(A.dk,A.dY)
s(A.aG,A.dk)
r(A.a3,[A.cV,A.db,A.el,A.eI,A.eD,A.eN,A.cU,A.e2,A.b7,A.er,A.df,A.eH,A.cm,A.e9])
s(A.cq,A.h)
s(A.ce,A.cq)
r(A.P,[A.ae,A.cM,A.ab,A.ac,A.a4,A.dn])
r(A.ae,[A.da,A.b0,A.bj,A.eP])
s(A.cK,A.bh)
s(A.cL,A.c_)
s(A.cg,A.bk)
s(A.cf,A.bR)
r(A.R,[A.ao,A.aL,A.ad])
r(A.ao,[A.v,A.bo,A.dt,A.du,A.dv,A.c6,A.dw,A.dx,A.bI,A.bp,A.c7,A.cr,A.dy])
r(A.aL,[A.ap,A.dz,A.dA,A.dB,A.dC,A.dD,A.cs,A.u,A.aU])
r(A.ad,[A.aV,A.a_,A.ct,A.cu,A.dE,A.dF,A.dG,A.dH,A.dI,A.dJ,A.dK,A.dL,A.bq,A.dM,A.dN,A.cv,A.dO,A.dP])
s(A.cx,A.bV)
s(A.de,A.cx)
s(A.cI,A.de)
s(A.af,A.cH)
r(A.bD,[A.cJ,A.dQ])
s(A.al,A.cJ)
r(A.bv,[A.e7,A.e6,A.eG,A.na,A.nc,A.j0,A.kT,A.kN,A.fR,A.fS,A.f2,A.iU,A.iW,A.iX,A.fi,A.fd,A.jF,A.jH,A.jD,A.jE,A.jB,A.fy,A.fG,A.fH,A.fz,A.fA,A.fB,A.fC,A.fI,A.fw,A.f8,A.f9,A.fb,A.fa,A.fm,A.fn,A.fo,A.fq,A.fp,A.fJ,A.fL,A.ft,A.fu,A.fU,A.fV,A.fX,A.fY,A.h0,A.h1,A.n6,A.hZ,A.i_,A.hf,A.hg,A.hh,A.hs,A.hD,A.hO,A.hU,A.hV,A.hW,A.hX,A.hY,A.hi,A.hj,A.hk,A.hl,A.hm,A.hn,A.ho,A.hp,A.hq,A.hr,A.ht,A.hu,A.hv,A.hw,A.hx,A.hy,A.hz,A.hA,A.hB,A.hC,A.hE,A.hF,A.hG,A.hH,A.hI,A.hJ,A.hK,A.hL,A.hM,A.hN,A.hP,A.hQ,A.hR,A.hS,A.hT,A.hc,A.i0,A.i1,A.i2,A.i3,A.i4,A.he,A.hd,A.i9,A.iA,A.ib,A.iv,A.ih,A.iF,A.iE,A.ij,A.ik,A.ir,A.ip,A.it,A.iq,A.ic,A.iM,A.iH,A.iI,A.iL,A.iK,A.jf,A.jh,A.ji,A.jj,A.jk,A.jg,A.ja,A.jb,A.jd,A.je,A.ky,A.ks,A.kJ,A.kF,A.kC,A.kD,A.kH,A.kc,A.n3,A.n2,A.ha,A.h8,A.h5,A.h6,A.h7,A.jU,A.k2,A.jT,A.jZ,A.jY,A.jV,A.jW,A.k_,A.k7,A.k3,A.k9,A.k4,A.jL,A.jN,A.jM,A.kh,A.ki,A.kk,A.kl,A.km,A.ko,A.kf,A.jw,A.mQ,A.l4,A.l5,A.l6,A.lm,A.lx,A.lI,A.lT,A.m3,A.me,A.mp,A.mA,A.l7,A.ld,A.le,A.lf,A.lg,A.lh,A.li,A.lj,A.lk,A.ll,A.ln,A.lo,A.lp,A.lq,A.lr,A.ls,A.lt,A.lu,A.lv,A.lw,A.ly,A.lz,A.lA,A.lB,A.lC,A.lD,A.lE,A.lF,A.lG,A.lH,A.lJ,A.lK,A.lL,A.lM,A.lN,A.lO,A.lP,A.lQ,A.lR,A.lS,A.lU,A.lV,A.lW,A.lX,A.lY,A.lZ,A.m_,A.m0,A.m1,A.m2,A.m4,A.m5,A.m6,A.m7,A.m8,A.m9,A.ma,A.mb,A.mM,A.mc,A.mL,A.md,A.mf,A.mg,A.mh,A.mi,A.mj,A.mk,A.ml,A.mm,A.mn,A.mo,A.mq,A.mr,A.ms,A.mt,A.mu,A.mv,A.mw,A.mx,A.my,A.mz,A.mB,A.mC,A.mD,A.mE,A.mF,A.mG,A.mH,A.mI,A.mJ,A.mK,A.l8,A.l9,A.la,A.lb,A.lc])
r(A.e7,[A.js,A.iQ,A.nb,A.j2,A.kW,A.kM,A.n_,A.jm,A.f3,A.f4,A.f5,A.f6,A.f7,A.jq,A.fT,A.iY,A.iZ,A.iV,A.fe,A.ff,A.fg,A.fh,A.jJ,A.jG,A.jI,A.jC,A.fE,A.fF,A.fD,A.fx,A.fc,A.fj,A.fk,A.fr,A.fl,A.fO,A.fv,A.fW,A.h2,A.fZ,A.h_,A.n5,A.n7,A.i5,A.iu,A.ig,A.ii,A.iy,A.io,A.iG,A.iw,A.il,A.iJ,A.jl,A.j7,A.j8,A.j9,A.jc,A.j3,A.j6,A.j4,A.kz,A.kA,A.kB,A.kt,A.kw,A.kv,A.kx,A.kG,A.kE,A.kI,A.kK,A.jO,A.kd,A.jA,A.h9,A.h3,A.jR,A.k1,A.k8,A.k6,A.k5,A.kj,A.kn,A.ke,A.kg,A.mR,A.mS,A.mT,A.mU,A.mV,A.mW,A.mX,A.mY,A.ne])
s(A.d1,A.db)
r(A.eG,[A.eF,A.cd])
r(A.a1,[A.aI,A.dm])
r(A.cZ,[A.ep,A.bi])
s(A.dr,A.bi)
s(A.ds,A.dr)
s(A.bB,A.ds)
r(A.bB,[A.eq,A.d_])
s(A.dS,A.eN)
s(A.b4,A.dQ)
s(A.em,A.cU)
s(A.iR,A.e8)
r(A.ea,[A.iT,A.iS,A.kr])
s(A.kU,A.kV)
r(A.b7,[A.d4,A.ee])
r(A.e6,[A.jr,A.fM,A.n4,A.i6,A.ie,A.ix,A.im,A.iC,A.iD,A.is,A.j5,A.h4,A.jX,A.k0,A.jt,A.mN,A.l3])
r(A.kQ,[A.jx,A.cl])
t(A.cq,A.bG)
t(A.dY,A.h)
t(A.dr,A.h)
t(A.ds,A.bf)
t(A.cx,A.dX)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",T:"double",ar:"num",d:"String",z:"bool",bX:"Null",t:"List",K:"Object",p:"Map",aM:"JSObject"},mangledNames:{},types:["L(p<d,@>)","z(p<d,@>)","d(t<@>)","p<d,@>(t<@>)","b(b,b)","b(p<d,@>,p<d,@>)","t<p<d,@>>(t<@>)","b(b,p<d,@>)","z(d)","b(d)","z(b,b)","z(K?)","d(b9)","t<p<d,d>>(t<@>)","p<d,@>()","b?(p<d,@>)","t<d>(t<@>)","p<d,K?>(t<@>)","b(+amountP,birds,weightG(b,b,b))","d(b)","z(p<@,@>)","T(+holds,id,mostX10,priceP(p<d,b>,d,b?,b))","b?(d)","p<d,@>?(t<@>)","d?(d)","b(b,d)","b(d?)","d(d)","z(k)","t<p<d,@>>()","~(d,b)","z(Z<@,@>)","b(Z<@,@>,Z<@,@>)","p<d,d?>(t<@>)","T(T,T)","@(d)","p<d,K>(t<@>)","z(t<@>)","b(t<@>)","~(K?,K?)","b(p<d,@>)","Z<d,b>(Z<d,b>,Z<d,b>)","t<p<d,K?>>(t<@>)","@(@)","z(b)","b(+on,p(d,b),+on,p(d,b))","t<p<d,K>>(t<@>)","~(cn,@)","b?(t<@>)","d?(t<@>)","b(+holds,id,mostX10,priceP(p<d,b>,d,b?,b))","+value,what(d,d)(d,d,d)","t<T>?(t<T>,p<d,b>,p<d,b>)","~(T(+holds,id,mostX10,priceP(p<d,b>,d,b?,b)),T)","~(d,@)","z(d,b)","b(b(+holds,id,mostX10,priceP(p<d,b>,d,b?,b)))","z(+holds,id,mostX10,priceP(p<d,b>,d,b?,b))","an<d>(+holds,id,mostX10,priceP(p<d,b>,d,b?,b))","an<d>(an<d>,an<d>)","b(b)","+difference,name,ours,theirs(d?,d,d?,d?)()","z(t<T>,b)","T()","~(@,@)","b(b,p<@,@>)","d(d,d?)","b(+day,key,time,title(d,d,d,d),+day,key,time,title(d,d,d,d))","z(+day,key,time,title(d,d,d,d))","d?(d,K?)","d(q<d?>)","b(b,@)","+icon,title,under(d,d,d)()","+icon,title,under,value(d,d,d?,d?)(d,q<d?>[d?])","d?()","t<+(d,d,d,p<d,@>)>()","b(p<@,@>?,d)","b?(d,d)","t<b?>(b?(d))","b?(b,d{times:b})","ar(ar,b)","~(d,d{about:d?,more:p<d,@>,n:b?,time:d?})","z(+day,min(b,b?))","+day,min(b,b?)(+day,min(b,b?),+day,min(b,b?))","d(p<d,@>)","t<b?>()","b(p<@,@>,p<@,@>)","p<d,K>()","bX(t<@>)","b?(t<p<d,@>>,b?(p<d,@>))","K?(t<@>)","b(Z<d,b>,Z<d,b>)","+day,fcrX100,grams,noLossP,weighed(b,b?,b,b?,z)()","b?(p<d,@>,d)","b(q<p<d,@>>,d)","p<d,@>(p<d,@>)","+stop,words(z,d)()","b?(q<b>)","bu(bu,b)","p<d,p<d,@>>()","d(b{bangla:z?,short:z})","~(d?,d,d[d?])","p<d,b?>(t<@>)","b(+(b,p<d,@>),+(b,p<d,@>))","b(an<d>)","@(t<@>)","t<t<T>>(t<@>)","p<d,t<K>>(t<@>)","@(@,d)","p<d,d>()","+fails,grams,holds,kgP,unknown(t<d>,p<d,b>,p<d,b>,b,t<d>)(t<d>)","t<p<d,@>>(t<+on,p(d,b)>)","p<d,K>?(t<@>)","p<d,b>(K?)","p<d,d>(t<@>)","p<d,t<d>>(t<@>)","d(d,d)","b(@,@)","b({culled!b,dead!b,moved!b,placed!b,sold!b})","b({avgG!b,birds!b})","b?({feedG!b,weightG!b})","b?({ageDays!b,feedG!b,placed!b,weightG!b})","b?({costP!b,weightG!b})","d({costP!b,priceP!b})","+advice,gainP(d,b)({avgG!b,birds!b,deathPer100k!b,feedG!b,feedPriceP!b,gainG!b,otherP!b,priceTodayP!b,priceTomorrowP!b})","b?({eggs!b,hens!b})","b?({eggs!b,feedG!b,feedPriceP!b,hens!b})","b?({eggs!b,feedP!b,otherP!b,rearP!b})","b({costP!b,days!b,endP!b,months!b})","b?({part!b,whole!b})","b?({apart!b,before!b,need!b,now!b})","b({baseFatX100!b,baseP!b,fatX100!b,stepP!b})","+calving,dryOff,returnCheck(d,d,d)({cycleDays!b,dryDays!b,gestationDays!b,served!d})","+lost,open(b,b)({calved!d,goal!b,served:d?,today!d})","d({cycleDays!b,from!d,last!d})","+minute,on(b,d)({minute!b,seen!d})","b({girthCm!b,lengthCm!b})","b?({days!b,fromG!b,toG!b})","d({day!b,month!b,year!b})","b?({perDay!b,stock!b})","b({priceP!b,qty!b})","+extraP,percentX10,yearPercent(b,b?,b?)({cashP!b,creditP!b,days!b})","b?({fixedG!b,milkMl!b,per100kgG!b,perLitreG!b,pregnant!z,pregnantG!b,weightG!b?})","+freeFrom,heldThrough,known(d?,d?,z)({days!b?,lastDose!d})","z({days!b?,lastDose!d,today!d})","z({birds!b,capacity!b?,lengthCm!b?,sqftX100!b?,widthCm!b?})","z({least!b,times!b,value!b,yesterday!b?})","b({on!d,placedOn!d})","d({utcSeconds!b})","b({lastServerSeconds!b,phoneSeconds!b})","p<d,b>(t<@>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.v&&a.b(c.a)&&b.b(c.b),"2;about,title":(a,b)=>c=>c instanceof A.bo&&a.b(c.a)&&b.b(c.b),"2;advice,gainP":(a,b)=>c=>c instanceof A.dt&&a.b(c.a)&&b.b(c.b),"2;books,shelf":(a,b)=>c=>c instanceof A.du&&a.b(c.a)&&b.b(c.b),"2;day,grams":(a,b)=>c=>c instanceof A.dv&&a.b(c.a)&&b.b(c.b),"2;day,min":(a,b)=>c=>c instanceof A.c6&&a.b(c.a)&&b.b(c.b),"2;lost,open":(a,b)=>c=>c instanceof A.dw&&a.b(c.a)&&b.b(c.b),"2;minute,on":(a,b)=>c=>c instanceof A.dx&&a.b(c.a)&&b.b(c.b),"2;on,p":(a,b)=>c=>c instanceof A.bI&&a.b(c.a)&&b.b(c.b),"2;places,unit":(a,b)=>c=>c instanceof A.bp&&a.b(c.a)&&b.b(c.b),"2;stop,words":(a,b)=>c=>c instanceof A.c7&&a.b(c.a)&&b.b(c.b),"2;value,what":(a,b)=>c=>c instanceof A.cr&&a.b(c.a)&&b.b(c.b),"2;x,y":(a,b)=>c=>c instanceof A.dy&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.ap&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;amountP,birds,weightG":(a,b,c)=>d=>d instanceof A.dz&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;buy,packs,total":(a,b,c)=>d=>d instanceof A.dA&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;calving,dryOff,returnCheck":(a,b,c)=>d=>d instanceof A.dB&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;extraP,percentX10,yearPercent":(a,b,c)=>d=>d instanceof A.dC&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;feedP,profitP,saleP":(a,b,c)=>d=>d instanceof A.dD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;freeFrom,heldThrough,known":(a,b,c)=>d=>d instanceof A.cs&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,title,under":(a,b,c)=>d=>d instanceof A.u&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,value,words":(a,b,c)=>d=>d instanceof A.aU&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.aV&&A.ay(a,b.a),"4;about,icon,title,type":a=>b=>b instanceof A.a_&&A.ay(a,b.a),"4;at,p,way,what":a=>b=>b instanceof A.ct&&A.ay(a,b.a),"4;average,changeX10,estimated,signal":a=>b=>b instanceof A.cu&&A.ay(a,b.a),"4;bonusP,cutP,feeP,totalP":a=>b=>b instanceof A.dE&&A.ay(a,b.a),"4;day,key,time,title":a=>b=>b instanceof A.dF&&A.ay(a,b.a),"4;difference,name,ours,theirs":a=>b=>b instanceof A.dI&&A.ay(a,b.a),"4;differenceP,onlyOurs,onlyTheirs,pairs":a=>b=>b instanceof A.dG&&A.ay(a,b.a),"4;differenceP,onlyOurs,onlyTheirs,same":a=>b=>b instanceof A.dH&&A.ay(a,b.a),"4;endP,lowOn,lowP,shortOn":a=>b=>b instanceof A.dJ&&A.ay(a,b.a),"4;given,icon,type,words":a=>b=>b instanceof A.dK&&A.ay(a,b.a),"4;holds,id,mostX10,priceP":a=>b=>b instanceof A.dL&&A.ay(a,b.a),"4;icon,title,under,value":a=>b=>b instanceof A.bq&&A.ay(a,b.a),"5;check,cycle,dry,gestation,wait":a=>b=>b instanceof A.dM&&A.ay(a,b.a),"5;day,fcrX100,grams,noLossP,weighed":a=>b=>b instanceof A.dN&&A.ay(a,b.a),"5;fails,grams,holds,kgP,unknown":a=>b=>b instanceof A.cv&&A.ay(a,b.a),"6;leftP,oldestOn,over90,to30,to60,to90":a=>b=>b instanceof A.dO&&A.ay(a,b.a),"7;birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG":a=>b=>b instanceof A.dP&&A.ay(a,b.a)}}
A.uX(v.typeUniverse,JSON.parse('{"bg":"bz","et":"bz","c1":"bz","wU":"bW","cP":{"z":[],"au":[]},"cR":{"au":[]},"cT":{"aM":[]},"bz":{"aM":[]},"H":{"t":["1"],"P":["1"],"aM":[],"q":["1"]},"ei":{"d6":[]},"iP":{"H":["1"],"t":["1"],"P":["1"],"aM":[],"q":["1"]},"bc":{"V":["1"]},"ci":{"T":[],"ar":[],"az":["ar"]},"cQ":{"T":[],"b":[],"ar":[],"az":["ar"],"au":[]},"ek":{"T":[],"ar":[],"az":["ar"],"au":[]},"by":{"d":[],"az":["d"],"jp":[],"au":[]},"bH":{"q":["2"]},"cG":{"V":["2"]},"bN":{"bH":["1","2"],"q":["2"],"q.E":"2"},"dl":{"bN":["1","2"],"bH":["1","2"],"P":["2"],"q":["2"],"q.E":"2"},"dk":{"h":["2"],"t":["2"],"bH":["1","2"],"P":["2"],"q":["2"]},"aG":{"dk":["1","2"],"h":["2"],"t":["2"],"bH":["1","2"],"P":["2"],"q":["2"],"h.E":"2","q.E":"2"},"cV":{"a3":[]},"ce":{"h":["b"],"bG":["b"],"t":["b"],"P":["b"],"q":["b"],"h.E":"b","bG.E":"b"},"P":{"q":["1"]},"ae":{"P":["1"],"q":["1"]},"da":{"ae":["1"],"P":["1"],"q":["1"],"ae.E":"1","q.E":"1"},"l":{"V":["1"]},"bh":{"q":["2"],"q.E":"2"},"cK":{"bh":["1","2"],"P":["2"],"q":["2"],"q.E":"2"},"cY":{"V":["2"]},"b0":{"ae":["2"],"P":["2"],"q":["2"],"ae.E":"2","q.E":"2"},"D":{"q":["1"],"q.E":"1"},"aF":{"V":["1"]},"c_":{"q":["1"],"q.E":"1"},"cL":{"c_":["1"],"P":["1"],"q":["1"],"q.E":"1"},"c0":{"V":["1"]},"bk":{"q":["1"],"q.E":"1"},"cg":{"bk":["1"],"P":["1"],"q":["1"],"q.E":"1"},"d7":{"V":["1"]},"cM":{"P":["1"],"q":["1"],"q.E":"1"},"cN":{"V":["1"]},"dg":{"q":["1"],"q.E":"1"},"dh":{"V":["1"]},"b1":{"q":["1"],"q.E":"1"},"d0":{"V":["1"]},"bR":{"q":["+(b,1)"],"q.E":"+(b,1)"},"cf":{"bR":["1"],"P":["+(b,1)"],"q":["+(b,1)"],"q.E":"+(b,1)"},"aB":{"V":["+(b,1)"]},"cq":{"h":["1"],"bG":["1"],"t":["1"],"P":["1"],"q":["1"]},"bj":{"ae":["1"],"P":["1"],"q":["1"],"ae.E":"1","q.E":"1"},"bl":{"cn":[]},"v":{"ao":[],"R":[]},"bo":{"ao":[],"R":[]},"dt":{"ao":[],"R":[]},"du":{"ao":[],"R":[]},"dv":{"ao":[],"R":[]},"c6":{"ao":[],"R":[]},"dw":{"ao":[],"R":[]},"dx":{"ao":[],"R":[]},"bI":{"ao":[],"R":[]},"bp":{"ao":[],"R":[]},"c7":{"ao":[],"R":[]},"cr":{"ao":[],"R":[]},"dy":{"ao":[],"R":[]},"ap":{"aL":[],"R":[]},"dz":{"aL":[],"R":[]},"dA":{"aL":[],"R":[]},"dB":{"aL":[],"R":[]},"dC":{"aL":[],"R":[]},"dD":{"aL":[],"R":[]},"cs":{"aL":[],"R":[]},"u":{"aL":[],"R":[]},"aU":{"aL":[],"R":[]},"aV":{"ad":[],"R":[]},"a_":{"ad":[],"R":[]},"ct":{"ad":[],"R":[]},"cu":{"ad":[],"R":[]},"dE":{"ad":[],"R":[]},"dF":{"ad":[],"R":[]},"dG":{"ad":[],"R":[]},"dH":{"ad":[],"R":[]},"dI":{"ad":[],"R":[]},"dJ":{"ad":[],"R":[]},"dK":{"ad":[],"R":[]},"dL":{"ad":[],"R":[]},"bq":{"ad":[],"R":[]},"dM":{"ad":[],"R":[]},"dN":{"ad":[],"R":[]},"cv":{"ad":[],"R":[]},"dO":{"ad":[],"R":[]},"dP":{"ad":[],"R":[]},"cI":{"de":["1","2"],"cx":["1","2"],"bV":["1","2"],"dX":["1","2"],"p":["1","2"]},"cH":{"p":["1","2"]},"af":{"cH":["1","2"],"p":["1","2"]},"c2":{"q":["1"],"q.E":"1"},"c3":{"V":["1"]},"cJ":{"bD":["1"],"an":["1"],"P":["1"],"q":["1"]},"al":{"cJ":["1"],"bD":["1"],"an":["1"],"P":["1"],"q":["1"]},"ej":{"pl":[]},"d1":{"a3":[]},"el":{"a3":[]},"eI":{"a3":[]},"bv":{"bQ":[]},"e6":{"bQ":[]},"e7":{"bQ":[]},"eG":{"bQ":[]},"eF":{"bQ":[]},"cd":{"bQ":[]},"eD":{"a3":[]},"aI":{"a1":["1","2"],"pr":["1","2"],"p":["1","2"],"a1.K":"1","a1.V":"2"},"ab":{"P":["1"],"q":["1"],"q.E":"1"},"cW":{"V":["1"]},"ac":{"P":["1"],"q":["1"],"q.E":"1"},"bU":{"V":["1"]},"a4":{"P":["Z<1,2>"],"q":["Z<1,2>"],"q.E":"Z<1,2>"},"bT":{"V":["Z<1,2>"]},"ao":{"R":[]},"aL":{"R":[]},"ad":{"R":[]},"bS":{"tS":[],"jp":[]},"dq":{"d5":[],"b9":[]},"eJ":{"q":["d5"],"q.E":"d5"},"di":{"V":["d5"]},"d9":{"b9":[]},"eR":{"q":["b9"],"q.E":"b9"},"eS":{"V":["b9"]},"bW":{"aM":[],"au":[]},"cZ":{"aM":[]},"ep":{"aM":[],"au":[]},"bi":{"cS":["1"],"aM":[]},"bB":{"h":["b"],"bi":["b"],"t":["b"],"cS":["b"],"P":["b"],"aM":[],"q":["b"],"bf":["b"]},"eq":{"bB":[],"o0":[],"h":["b"],"bi":["b"],"t":["b"],"cS":["b"],"P":["b"],"aM":[],"q":["b"],"bf":["b"],"au":[],"h.E":"b","bf.E":"b"},"d_":{"bB":[],"o1":[],"h":["b"],"bi":["b"],"t":["b"],"cS":["b"],"P":["b"],"aM":[],"q":["b"],"bf":["b"],"au":[],"h.E":"b","bf.E":"b"},"eN":{"a3":[]},"dS":{"a3":[]},"dR":{"V":["1"]},"cw":{"q":["1"],"q.E":"1"},"b4":{"dQ":["1"],"bD":["1"],"ps":["1"],"an":["1"],"P":["1"],"q":["1"]},"c4":{"V":["1"]},"h":{"t":["1"],"P":["1"],"q":["1"]},"a1":{"p":["1","2"]},"dn":{"P":["2"],"q":["2"],"q.E":"2"},"dp":{"V":["2"]},"bV":{"p":["1","2"]},"de":{"cx":["1","2"],"bV":["1","2"],"dX":["1","2"],"p":["1","2"]},"bD":{"an":["1"],"P":["1"],"q":["1"]},"dQ":{"bD":["1"],"an":["1"],"P":["1"],"q":["1"]},"dm":{"a1":["d","@"],"p":["d","@"],"a1.K":"d","a1.V":"@"},"eP":{"ae":["d"],"P":["d"],"q":["d"],"ae.E":"d","q.E":"d"},"cU":{"a3":[]},"em":{"a3":[]},"bu":{"az":["bu"]},"bd":{"az":["bd"]},"T":{"ar":[],"az":["ar"]},"bO":{"az":["bO"]},"b":{"ar":[],"az":["ar"]},"t":{"P":["1"],"q":["1"]},"ar":{"az":["ar"]},"d5":{"b9":[]},"an":{"P":["1"],"q":["1"]},"d":{"az":["d"],"jp":[]},"ai":{"bu":[],"az":["bu"]},"e2":{"a3":[]},"db":{"a3":[]},"b7":{"a3":[]},"d4":{"a3":[]},"ee":{"a3":[]},"er":{"a3":[]},"df":{"a3":[]},"eH":{"a3":[]},"cm":{"a3":[]},"e9":{"a3":[]},"es":{"a3":[]},"d8":{"a3":[]},"eg":{"a3":[]},"bZ":{"ug":[]},"d2":{"bY":[]},"ez":{"bY":[]},"ex":{"bY":[]},"ey":{"bY":[]},"o1":{"t":["b"],"P":["b"],"q":["b"]},"o0":{"t":["b"],"P":["b"],"q":["b"]}}'))
A.uW(v.typeUniverse,JSON.parse('{"cq":1,"dY":2,"bi":1,"e8":2,"ea":2}'))
var u=(function rtii(){var t=A.aY
return{f4:t("k"),dG:t("bu"),cg:t("aG<b?,b>"),e8:t("ce"),gb:t("az<@>"),gF:t("cI<cn,@>"),aJ:t("af<d,d>"),w:t("af<d,b>"),O:t("al<d>"),df:t("bd"),fu:t("bO"),R:t("P<@>"),bU:t("a3"),_:t("bQ"),c4:t("pl"),eo:t("q<p<d,@>>"),U:t("q<@>"),hb:t("q<b>"),eO:t("q<d?>"),M:t("H<k>"),gT:t("H<t<p<d,@>>>"),gy:t("H<t<T>>"),gP:t("H<t<@>>"),p:t("H<t<b>>"),J:t("H<p<d,K>>"),o:t("H<p<d,d>>"),X:t("H<p<d,@>>"),dm:t("H<p<@,@>>"),d:t("H<p<d,K?>>"),fy:t("H<p<d,d?>>"),e3:t("H<K>"),v:t("H<bY>"),fh:t("H<eB>"),gQ:t("H<+books,shelf(t<d>,d)>"),L:t("H<+(d,d)>"),e:t("H<+on,p(d,b)>"),cI:t("H<+value,what(d,d)>"),cr:t("H<+stop,words(z,d)>"),fD:t("H<+(T,T)>"),cZ:t("H<+x,y(T,T)>"),aV:t("H<+(b,p<d,@>)>"),dA:t("H<+day,grams(b,b)>"),b1:t("H<+day,min(b,b?)>"),fa:t("H<+(t<T>,T,z)>"),ae:t("H<+amountP,birds,weightG(b,b,b)>"),h:t("H<+icon,value,words(d?,d,d)>"),g7:t("H<+given,icon,type,words(p<d,@>,d,d,d)>"),dY:t("H<+holds,id,mostX10,priceP(p<d,b>,d,b?,b)>"),i:t("H<+(d,d,d,p<d,@>)>"),gd:t("H<+day,key,time,title(d,d,d,d)>"),dT:t("H<+at,p,way,what(b,b,d,d)>"),fH:t("H<+difference,name,ours,theirs(d?,d,d?,d?)>"),f3:t("H<+day,fcrX100,grams,noLossP,weighed(b,b?,b,b?,z)>"),s:t("H<d>"),n:t("H<T>"),q:t("H<@>"),t:t("H<b>"),a6:t("H<K?>"),m:t("H<d?>"),k:t("H<b?>"),u:t("cR"),r:t("aM"),cj:t("bg"),aU:t("cS<@>"),cV:t("aI<d,@>"),aa:t("aI<cn,@>"),D:t("t<p<d,@>>"),ew:t("t<K>"),ce:t("t<+on,p(d,b)>"),ab:t("t<+day,min(b,b?)>"),dy:t("t<d>"),dg:t("t<T>"),j:t("t<@>"),bW:t("t<b>"),l:t("Z<d,b>"),b:t("Z<@,@>"),P:t("p<d,@>"),g6:t("p<d,b>"),f:t("p<@,@>"),bZ:t("p<d,p<d,@>>"),bc:t("bB"),c0:t("b1<K>"),B:t("b1<d>"),gU:t("b1<b>"),a:t("bX"),K:t("K"),fl:t("wY"),bQ:t("+()"),eq:t("+advice,gainP(d,b)"),x:t("+on,p(d,b)"),aB:t("+(T,T)"),dU:t("+(b,p<d,@>)"),eB:t("+day,min(b,b?)"),bP:t("+lost,open(b,b)"),gk:t("+minute,on(b,d)"),G:t("+(K?,K?)"),cs:t("+(t<T>,T,z)"),a5:t("+calving,dryOff,returnCheck(d,d,d)"),C:t("+amountP,birds,weightG(b,b,b)"),dX:t("+extraP,percentX10,yearPercent(b,b?,b?)"),fc:t("+freeFrom,heldThrough,known(d?,d?,z)"),Z:t("+holds,id,mostX10,priceP(p<d,b>,d,b?,b)"),E:t("+day,key,time,title(d,d,d,d)"),cz:t("d5"),bJ:t("bj<d>"),cq:t("an<d>"),N:t("d"),V:t("d(b9)"),F:t("cn"),ci:t("au"),ak:t("c1"),dq:t("D<p<d,@>>"),gn:t("dg<b>"),cl:t("ai"),y:t("z"),h1:t("z(p<d,@>)"),W:t("T"),c1:t("T(+holds,id,mostX10,priceP(p<d,b>,d,b?,b))"),z:t("@"),fO:t("@()"),S:t("b"),eC:t("b(+holds,id,mostX10,priceP(p<d,b>,d,b?,b))"),eH:t("p6<bX>?"),an:t("aM?"),g:t("t<@>?"),eg:t("t<b>?"),c9:t("p<d,@>?"),Y:t("p<@,@>?"),Q:t("K?"),T:t("d?"),A:t("d(b9)?"),c:t("eQ?"),fQ:t("z?"),cD:t("T?"),I:t("b?"),b5:t("b?(p<d,@>)"),ck:t("b?(d)"),e6:t("ar?"),H:t("ar"),cA:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a1=J.eh.prototype
B.a=J.H.prototype
B.a2=J.cP.prototype
B.c=J.cQ.prototype
B.B=J.ci.prototype
B.f=J.by.prototype
B.a3=J.bg.prototype
B.a4=J.cT.prototype
B.j=A.d_.prototype
B.M=J.et.prototype
B.w=J.c1.prototype
B.U=new A.cN(A.aY("cN<0&>"))
B.t=new A.eg()
B.x=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.V=function() {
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
B.a_=function(getTagFallback) {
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
B.W=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.Z=function(hooks) {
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
B.Y=function(hooks) {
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
B.X=function(hooks) {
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
B.y=function(hooks) { return hooks; }

B.z=new A.iR()
B.a0=new A.es()
B.l=new A.jP()
B.A=new A.kr()
B.e=new A.kY()
B.a5=new A.iS(null)
B.a6=new A.iT(null)
B.C=t(["broiler","sonali","layer","cock","duck","quail","turkey","pigeon"],u.s)
B.n=t(["energy","protein","fibre","calcium","phosphorus","lysine","methionine","dry"],u.s)
B.fD=new A.v("am","06:00")
B.hu=new A.v("pm","16:00")
B.b2=t([B.fD,B.hu],u.L)
B.bm=t(["flocks","growth","feed","sale","debt"],u.s)
B.bn=t(["sold","calf","home","wasted","held"],u.s)
B.c7=t(["high","low","dry","pregnant","heifer","calf","fattening"],u.s)
B.b3=t([50,26],u.t)
B.bH=t([70,20],u.t)
B.aG=t([30,21],u.t)
B.bX=t([84,40],u.t)
B.ab=t([16,40],u.t)
B.bI=t([70,46],u.t)
B.aI=t([31,47],u.t)
B.b6=t([50,70],u.t)
B.bk=t([68,66],u.t)
B.aH=t([30,68],u.t)
B.bY=t([84,62],u.t)
B.aa=t([15,62],u.t)
B.be=t([62,86],u.t)
B.aP=t([38,87],u.t)
B.c8=t([B.b3,B.bH,B.aG,B.bX,B.ab,B.bI,B.aI,B.b6,B.bk,B.aH,B.bY,B.aa,B.be,B.aP],u.p)
B.hj=new A.v("profit_each_p",!1)
B.h8=new A.v("fcr_x100",!0)
B.h4=new A.v("death_x10",!0)
B.h7=new A.v("epef",!1)
B.h2=new A.v("cost_per_kg_p",!0)
B.h1=new A.v("age_days",null)
B.ce=t([B.hj,B.h8,B.h4,B.h7,B.h2,B.h1],A.aY("H<+(d,z?)>"))
B.hp=new A.v("\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","January")
B.fK=new A.v("\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","February")
B.fL=new A.v("\u09ae\u09be\u09b0\u09cd\u099a","March")
B.hb=new A.v("\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","April")
B.fz=new A.v("\u09ae\u09c7","May")
B.fV=new A.v("\u099c\u09c1\u09a8","June")
B.fJ=new A.v("\u099c\u09c1\u09b2\u09be\u0987","July")
B.hl=new A.v("\u0986\u0997\u09b8\u09cd\u099f","August")
B.hg=new A.v("\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","September")
B.ha=new A.v("\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","October")
B.fO=new A.v("\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","November")
B.fQ=new A.v("\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0","December")
B.D=t([B.hp,B.fK,B.fL,B.hb,B.fz,B.fV,B.fJ,B.hl,B.hg,B.ha,B.fO,B.fQ],u.L)
B.cA=t(["name","who","medicine","text","reason","seen"],u.s)
B.cH=t(["birds","weight_g","fee_p","bonus_p","cut_p"],u.s)
B.b7=t([50,8],u.t)
B.bi=t([68,12],u.t)
B.bV=t([83,23],u.t)
B.c3=t([92,39],u.t)
B.c5=t([93,57],u.t)
B.bZ=t([85,75],u.t)
B.bJ=t([70,88],u.t)
B.b9=t([51,93],u.t)
B.aL=t([32,89],u.t)
B.ac=t([16,77],u.t)
B.bS=t([7,59],u.t)
B.c1=t([8,40],u.t)
B.ae=t([17,23],u.t)
B.aJ=t([32,12],u.t)
B.cI=t([B.b7,B.bi,B.bV,B.c3,B.c5,B.bZ,B.bJ,B.b9,B.aL,B.ac,B.bS,B.c1,B.ae,B.aJ],u.p)
B.e_=t([],u.t)
B.bo=t([6,18],u.t)
B.bp=t([6,22],u.t)
B.bs=t([6,26],u.t)
B.by=t([6,30],u.t)
B.bE=t([6,34],u.t)
B.bq=t([6,22,38],u.t)
B.br=t([6,24,42],u.t)
B.bt=t([6,26,46],u.t)
B.bx=t([6,28,50],u.t)
B.bz=t([6,30,54],u.t)
B.bD=t([6,32,58],u.t)
B.bF=t([6,34,62],u.t)
B.bu=t([6,26,46,66],u.t)
B.bv=t([6,26,48,70],u.t)
B.bw=t([6,26,50,74],u.t)
B.bA=t([6,30,54,78],u.t)
B.bB=t([6,30,56,82],u.t)
B.bC=t([6,30,58,86],u.t)
B.bG=t([6,34,62,90],u.t)
B.bc=t([6,28,50,72,94],u.t)
B.di=t([6,26,50,74,98],u.t)
B.eg=t([6,30,54,78,102],u.t)
B.cR=t([6,28,54,80,106],u.t)
B.dA=t([6,32,58,84,110],u.t)
B.cy=t([6,30,58,86,114],u.t)
B.cm=t([6,34,62,90,118],u.t)
B.eS=t([6,26,50,74,98,122],u.t)
B.dV=t([6,30,54,78,102,126],u.t)
B.ew=t([6,26,52,78,104,130],u.t)
B.dq=t([6,30,56,82,108,134],u.t)
B.eK=t([6,34,60,86,112,138],u.t)
B.c6=t([6,30,58,86,114,142],u.t)
B.et=t([6,34,62,90,118,146],u.t)
B.dn=t([6,30,54,78,102,126,150],u.t)
B.dH=t([6,24,50,76,102,128,154],u.t)
B.d0=t([6,28,54,80,106,132,158],u.t)
B.dv=t([6,32,58,84,110,136,162],u.t)
B.a7=t([6,26,54,82,110,138,166],u.t)
B.cz=t([6,30,58,86,114,142,170],u.t)
B.E=t([B.e_,B.bo,B.bp,B.bs,B.by,B.bE,B.bq,B.br,B.bt,B.bx,B.bz,B.bD,B.bF,B.bu,B.bv,B.bw,B.bA,B.bB,B.bC,B.bG,B.bc,B.di,B.eg,B.cR,B.dA,B.cy,B.cm,B.eS,B.dV,B.ew,B.dq,B.eK,B.c6,B.et,B.dn,B.dH,B.d0,B.dv,B.a7,B.cz],u.p)
B.bW=t([84,34],u.t)
B.c2=t([90,45],u.t)
B.c4=t([92,57],u.t)
B.c_=t([86,68],u.t)
B.bO=t([77,77],u.t)
B.bT=t([80,45],u.t)
B.bU=t([82,56],u.t)
B.bN=t([76,66],u.t)
B.bM=t([72,36],u.t)
B.bK=t([71,55],u.t)
B.bl=t([68,80],u.t)
B.bh=t([66,69],u.t)
B.bP=t([78,26],u.t)
B.bj=t([68,46],u.t)
B.cT=t([B.bW,B.c2,B.c4,B.c_,B.bO,B.bT,B.bU,B.bN,B.bM,B.bK,B.bl,B.bh,B.bP,B.bj],u.p)
B.h9=new A.v("feed_g","feed")
B.hq=new A.v("water_ml","water")
B.h6=new A.v("eggs","eggs")
B.cW=t([B.h9,B.hq,B.h6],u.L)
B.cX=t(["fcr_x100","epef","death_x10","gain_x10","cost_per_kg_p","no_loss_price_p"],u.s)
B.u=t(["dairy","fattening","buffalo","goat","sheep"],u.s)
B.cZ=t([0,1,2,3,4],u.t)
B.fM=new A.v("03-01","summer")
B.ht=new A.v("06-01","rains")
B.h_=new A.v("11-01","winter")
B.d5=t([B.fM,B.ht,B.h_],u.L)
B.am=t([1,26,19],u.t)
B.al=t([1,26,16],u.t)
B.ak=t([1,26,13],u.t)
B.an=t([1,26,9],u.t)
B.ar=t([1,44,34],u.t)
B.aq=t([1,44,28],u.t)
B.ap=t([1,44,22],u.t)
B.ao=t([1,44,16],u.t)
B.at=t([1,70,55],u.t)
B.as=t([1,70,44],u.t)
B.aA=t([2,35,17],u.t)
B.az=t([2,35,13],u.t)
B.ai=t([1,100,80],u.t)
B.aC=t([2,50,32],u.t)
B.aB=t([2,50,24],u.t)
B.aY=t([4,25,9],u.t)
B.aj=t([1,134,108],u.t)
B.aD=t([2,67,43],u.t)
B.cC=t([2,33,15,2,34,16],u.t)
B.ct=t([2,33,11,2,34,12],u.t)
B.aE=t([2,86,68],u.t)
B.b0=t([4,43,27],u.t)
B.b_=t([4,43,19],u.t)
B.aZ=t([4,43,15],u.t)
B.aF=t([2,98,78],u.t)
B.b1=t([4,49,31],u.t)
B.dl=t([2,32,14,4,33,15],u.t)
B.d1=t([4,39,13,1,40,14],u.t)
B.ax=t([2,121,97],u.t)
B.dw=t([2,60,38,2,61,39],u.t)
B.eh=t([4,40,18,2,41,19],u.t)
B.es=t([4,40,14,2,41,15],u.t)
B.ay=t([2,146,116],u.t)
B.aw=t([3,58,36,2,59,37],u.t)
B.d9=t([4,36,16,4,37,17],u.t)
B.em=t([4,36,12,4,37,13],u.t)
B.dC=t([2,86,68,2,87,69],u.t)
B.cp=t([4,69,43,1,70,44],u.t)
B.eM=t([6,43,19,2,44,20],u.t)
B.dB=t([6,43,15,2,44,16],u.t)
B.aW=t([4,101,81],u.t)
B.dG=t([1,80,50,4,81,51],u.t)
B.cK=t([4,50,22,4,51,23],u.t)
B.dP=t([3,36,12,8,37,13],u.t)
B.ei=t([2,116,92,2,117,93],u.t)
B.cg=t([6,58,36,2,59,37],u.t)
B.cV=t([4,46,20,6,47,21],u.t)
B.ci=t([7,42,14,4,43,15],u.t)
B.aX=t([4,133,107],u.t)
B.ez=t([8,59,37,1,60,38],u.t)
B.eF=t([8,44,20,4,45,21],u.t)
B.eP=t([12,33,11,4,34,12],u.t)
B.d4=t([3,145,115,1,146,116],u.t)
B.bR=t([4,64,40,5,65,41],u.t)
B.e4=t([11,36,16,5,37,17],u.t)
B.d2=t([11,36,12,5,37,13],u.t)
B.dg=t([5,109,87,1,110,88],u.t)
B.dx=t([5,65,41,5,66,42],u.t)
B.cJ=t([5,54,24,7,55,25],u.t)
B.cM=t([11,36,12,7,37,13],u.t)
B.cv=t([5,122,98,1,123,99],u.t)
B.e8=t([7,73,45,3,74,46],u.t)
B.d3=t([15,43,19,2,44,20],u.t)
B.cN=t([3,45,15,13,46,16],u.t)
B.dd=t([1,135,107,5,136,108],u.t)
B.a8=t([10,74,46,1,75,47],u.t)
B.dL=t([1,50,22,15,51,23],u.t)
B.co=t([2,42,14,17,43,15],u.t)
B.du=t([5,150,120,1,151,121],u.t)
B.cU=t([9,69,43,4,70,44],u.t)
B.da=t([17,50,22,1,51,23],u.t)
B.ed=t([2,42,14,19,43,15],u.t)
B.cL=t([3,141,113,4,142,114],u.t)
B.eL=t([3,70,44,11,71,45],u.t)
B.cf=t([17,47,21,4,48,22],u.t)
B.aQ=t([9,39,13,16,40,14],u.t)
B.cn=t([3,135,107,5,136,108],u.t)
B.cw=t([3,67,41,13,68,42],u.t)
B.eu=t([15,54,24,5,55,25],u.t)
B.eH=t([15,43,15,10,44,16],u.t)
B.au=t([4,144,116,4,145,117],u.t)
B.af=t([17,68,42],u.t)
B.c9=t([17,50,22,6,51,23],u.t)
B.d7=t([19,46,16,6,47,17],u.t)
B.d_=t([2,139,111,7,140,112],u.t)
B.ag=t([17,74,46],u.t)
B.cb=t([7,54,24,16,55,25],u.t)
B.aM=t([34,37,13],u.t)
B.dD=t([4,151,121,5,152,122],u.t)
B.dO=t([4,75,47,14,76,48],u.t)
B.cS=t([11,54,24,14,55,25],u.t)
B.a9=t([16,45,15,14,46,16],u.t)
B.eC=t([6,147,117,4,148,118],u.t)
B.cG=t([6,73,45,14,74,46],u.t)
B.av=t([11,54,24,16,55,25],u.t)
B.df=t([30,46,16,2,47,17],u.t)
B.cu=t([8,132,106,4,133,107],u.t)
B.aU=t([8,75,47,13,76,48],u.t)
B.eo=t([7,54,24,22,55,25],u.t)
B.cc=t([22,45,15,13,46,16],u.t)
B.eD=t([10,142,114,2,143,115],u.t)
B.db=t([19,74,46,4,75,47],u.t)
B.cl=t([28,50,22,6,51,23],u.t)
B.ds=t([33,46,16,4,47,17],u.t)
B.cj=t([8,152,122,4,153,123],u.t)
B.dz=t([22,73,45,3,74,46],u.t)
B.ek=t([8,53,23,26,54,24],u.t)
B.cE=t([12,45,15,28,46,16],u.t)
B.ch=t([3,147,117,10,148,118],u.t)
B.eq=t([3,73,45,23,74,46],u.t)
B.d8=t([4,54,24,31,55,25],u.t)
B.ec=t([11,45,15,31,46,16],u.t)
B.dp=t([7,146,116,7,147,117],u.t)
B.eQ=t([21,73,45,7,74,46],u.t)
B.dc=t([1,53,23,37,54,24],u.t)
B.d6=t([19,45,15,26,46,16],u.t)
B.eN=t([5,145,115,10,146,116],u.t)
B.cP=t([19,75,47,10,76,48],u.t)
B.ep=t([15,54,24,25,55,25],u.t)
B.el=t([23,45,15,25,46,16],u.t)
B.eO=t([13,145,115,3,146,116],u.t)
B.e6=t([2,74,46,29,75,47],u.t)
B.bQ=t([42,54,24,1,55,25],u.t)
B.cr=t([23,45,15,28,46,16],u.t)
B.ad=t([17,145,115],u.t)
B.ee=t([10,74,46,23,75,47],u.t)
B.aV=t([10,54,24,35,55,25],u.t)
B.dN=t([19,45,15,35,46,16],u.t)
B.dh=t([17,145,115,1,146,116],u.t)
B.eT=t([14,74,46,21,75,47],u.t)
B.cx=t([29,54,24,19,55,25],u.t)
B.e7=t([11,45,15,46,46,16],u.t)
B.cq=t([13,145,115,6,146,116],u.t)
B.ea=t([14,74,46,23,75,47],u.t)
B.dS=t([44,54,24,7,55,25],u.t)
B.e2=t([59,46,16,1,47,17],u.t)
B.dR=t([12,151,121,7,152,122],u.t)
B.cB=t([12,75,47,26,76,48],u.t)
B.c0=t([39,54,24,14,55,25],u.t)
B.dT=t([22,45,15,41,46,16],u.t)
B.cO=t([6,151,121,14,152,122],u.t)
B.ah=t([6,75,47,34,76,48],u.t)
B.e1=t([46,54,24,10,55,25],u.t)
B.cF=t([2,45,15,64,46,16],u.t)
B.eE=t([17,152,122,4,153,123],u.t)
B.bL=t([29,74,46,14,75,47],u.t)
B.dK=t([49,54,24,10,55,25],u.t)
B.ev=t([24,45,15,46,46,16],u.t)
B.dm=t([4,152,122,18,153,123],u.t)
B.dy=t([13,74,46,32,75,47],u.t)
B.cD=t([48,54,24,14,55,25],u.t)
B.eR=t([42,45,15,32,46,16],u.t)
B.eI=t([20,147,117,4,148,118],u.t)
B.ey=t([40,75,47,7,76,48],u.t)
B.eA=t([43,54,24,22,55,25],u.t)
B.dE=t([10,45,15,67,46,16],u.t)
B.ck=t([19,148,118,6,149,119],u.t)
B.cY=t([18,75,47,31,76,48],u.t)
B.cs=t([34,54,24,34,55,25],u.t)
B.cQ=t([20,45,15,61,46,16],u.t)
B.k=t([B.am,B.al,B.ak,B.an,B.ar,B.aq,B.ap,B.ao,B.at,B.as,B.aA,B.az,B.ai,B.aC,B.aB,B.aY,B.aj,B.aD,B.cC,B.ct,B.aE,B.b0,B.b_,B.aZ,B.aF,B.b1,B.dl,B.d1,B.ax,B.dw,B.eh,B.es,B.ay,B.aw,B.d9,B.em,B.dC,B.cp,B.eM,B.dB,B.aW,B.dG,B.cK,B.dP,B.ei,B.cg,B.cV,B.ci,B.aX,B.ez,B.eF,B.eP,B.d4,B.bR,B.e4,B.d2,B.dg,B.dx,B.cJ,B.cM,B.cv,B.e8,B.d3,B.cN,B.dd,B.a8,B.dL,B.co,B.du,B.cU,B.da,B.ed,B.cL,B.eL,B.cf,B.aQ,B.cn,B.cw,B.eu,B.eH,B.au,B.af,B.c9,B.d7,B.d_,B.ag,B.cb,B.aM,B.dD,B.dO,B.cS,B.a9,B.eC,B.cG,B.av,B.df,B.cu,B.aU,B.eo,B.cc,B.eD,B.db,B.cl,B.ds,B.cj,B.dz,B.ek,B.cE,B.ch,B.eq,B.d8,B.ec,B.dp,B.eQ,B.dc,B.d6,B.eN,B.cP,B.ep,B.el,B.eO,B.e6,B.bQ,B.cr,B.ad,B.ee,B.aV,B.dN,B.dh,B.eT,B.cx,B.e7,B.cq,B.ea,B.dS,B.e2,B.dR,B.cB,B.c0,B.dT,B.cO,B.ah,B.e1,B.cF,B.eE,B.bL,B.dK,B.ev,B.dm,B.dy,B.cD,B.eR,B.eI,B.ey,B.eA,B.dE,B.ck,B.cY,B.cs,B.cQ],u.p)
B.dj=t(["stands","mounts","mucus","restless","bellows","swollen","less_milk","less_feed"],u.s)
B.dk=t(["heat","weak","legs","belly","droppings","breathing","injury"],u.s)
B.dr=t(["eats_less","milk_less","hot","lying","limps","dung","bloat","cough","nose","mouth","skin","udder"],u.s)
B.fP=new A.v(0,0.05)
B.fZ=new A.v(0.1,0.13)
B.fU=new A.v(0.24,0.27)
B.fW=new A.v(0.4,0.25)
B.fN=new A.v(0.56,0.1)
B.hf=new A.v(0.64,0.19)
B.fy=new A.v(0.6,0.4)
B.fs=new A.v(0.66,0.62)
B.fT=new A.v(0.6,1)
B.dt=t([B.fP,B.fZ,B.fU,B.fW,B.fN,B.hf,B.fy,B.fs,B.fT],u.fD)
B.dF=t(["footbath","shoes","rats","wild_birds","fence","dead_out","water_clean","visitors"],u.s)
B.dI=t(["medicine","litter","labour","transport","power","rent","repair","fuel","vet","other"],u.s)
B.dJ=t(["high","low","milk","open","dry","pregnant","heifer","calf","fattening"],u.s)
B.dM=t(["cash","bkash","nagad","bank"],u.s)
B.dU=t(["easy","helped","hard"],u.s)
B.b=t([],u.M)
B.o=t([],u.X)
B.dW=t([],u.s)
B.h=t([],u.q)
B.d=t([],u.h)
B.dY=t([],u.i)
B.dX=t([],u.fH)
B.dZ=t([],u.f3)
B.e0=t(["even","huddled","far","side"],u.s)
B.e5=t(["antibiotic","meat_days","milk_days","egg_days"],u.s)
B.F=t(["good","cracked","small","dirty"],u.s)
B.hc=new A.v("isolate","isolated")
B.hh=new A.v("order","arrives")
B.hm=new A.v("silage","silage")
B.hi=new A.v("plot","cut")
B.ho=new A.v("visit","visit")
B.hd=new A.v("lift","lift")
B.e9=t([B.hc,B.hh,B.hm,B.hi,B.ho,B.hd],u.L)
B.fF=new A.v(0,0.1)
B.fR=new A.v(0.12,0.08)
B.fG=new A.v(0.28,0.07)
B.fY=new A.v(0.46,0.1)
B.fX=new A.v(0.64,0.17)
B.fS=new A.v(0.8,0.32)
B.hk=new A.v(0.88,0.5)
B.hn=new A.v(0.86,0.72)
B.h5=new A.v(0.78,1)
B.G=t([B.fF,B.fR,B.fG,B.fY,B.fX,B.fS,B.hk,B.hn,B.h5],u.fD)
B.eb=t(["hen","duck","quail","other"],u.s)
B.fC=new A.v("\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","Monday")
B.h3=new A.v("\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","Tuesday")
B.fE=new A.v("\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","Wednesday")
B.fx=new A.v("\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","Thursday")
B.fI=new A.v("\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","Friday")
B.fH=new A.v("\u09b6\u09a8\u09bf\u09ac\u09be\u09b0","Saturday")
B.h0=new A.v("\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","Sunday")
B.H=t([B.fC,B.h3,B.fE,B.fx,B.fI,B.fH,B.h0],u.L)
B.ef=t(["unknown","sudden","heat","crushed","weak","legs","belly","droppings","breathing","injury","predator"],u.s)
B.I=t(["lf","rf","lr","rr"],u.s)
B.p=t(["loss","even","profit"],u.s)
B.J=t(["meat","milk","egg"],u.s)
B.b5=t([50,50],u.t)
B.aS=t([42,46],u.t)
B.ba=t([57,44],u.t)
B.aT=t([46,57],u.t)
B.bb=t([57,56],u.t)
B.aN=t([36,53],u.t)
B.b4=t([50,39],u.t)
B.bg=t([64,51],u.t)
B.b8=t([51,65],u.t)
B.aR=t([41,63],u.t)
B.bd=t([61,64],u.t)
B.aO=t([38,40],u.t)
B.bf=t([63,39],u.t)
B.aK=t([32,60],u.t)
B.ej=t([B.b5,B.aS,B.ba,B.aT,B.bb,B.aN,B.b4,B.bg,B.b8,B.aR,B.bd,B.aO,B.bf,B.aK],u.p)
B.en=t(["nothing"],u.s)
B.hx=new A.ap("ramadan",9,1)
B.hw=new A.ap("fitr",10,1)
B.hv=new A.ap("adha",12,10)
B.er=t([B.hx,B.hw,B.hv],A.aY("H<+(d,b,b)>"))
B.eB=t(["treatment_id","open"],u.s)
B.eJ=t(["feed","medicine","vaccine","semen","other"],u.s)
B.f4={piece:0,hali:1,dozen:2,tray:3}
B.K=new A.af(B.f4,[1,4,12,30],u.w)
B.f6={temp_c10:0,humid:1,ammonia_x10:2,minutes:3,generator_min:4,diesel_ml:5,meat_days:6,milk_days:7,egg_days:8,repeat_days:9,cut_days:10,credit_days:11,months:12,morning:13,share_x100:14,most_x10:15,vials:16,per_100kg_g:17,per_litre_g:18,fixed_g:19,pregnant_g:20}
B.he=new A.v(-100,600)
B.O=new A.v(0,100)
B.fq=new A.v(0,2000)
B.fv=new A.v(1,1440)
B.fp=new A.v(0,1440)
B.fo=new A.v(0,1e6)
B.v=new A.v(0,400)
B.fA=new A.v(7,1100)
B.fB=new A.v(7,400)
B.ft=new A.v(1,1000)
B.fw=new A.v(1,600)
B.fm=new A.v(0,1e4)
B.fl=new A.v(0,1000)
B.fu=new A.v(1,1e4)
B.P=new A.v(0,2e4)
B.fr=new A.v(0,5000)
B.fn=new A.v(0,1e5)
B.eU=new A.af(B.f6,[B.he,B.O,B.fq,B.fv,B.fp,B.fo,B.v,B.v,B.v,B.fA,B.fB,B.ft,B.fw,B.O,B.fm,B.fl,B.fu,B.P,B.fr,B.fn,B.P],A.aY("af<d,+(b,b)>"))
B.fg={meat:0,milk:1,egg:2}
B.eV=new A.af(B.fg,["\u09ae\u09be\u0982\u09b8","\u09a6\u09c1\u09a7","\u09a1\u09bf\u09ae"],u.aJ)
B.f8={feed:0,water:1}
B.eW=new A.af(B.f8,["\u0996\u09be\u09a6\u09cd\u09af","\u09aa\u09be\u09a8\u09bf"],u.aJ)
B.f2={health:0,safety:1,store:2,clients:3,money:4}
B.ex=t(["vaccines","medicines","sick","inquiry","advice","isolate","care"],u.s)
B.ca=t(["visitor","safety","power","air","waste"],u.s)
B.de=t(["stock","recipe","ration","nutrient","order","plot","silage"],u.s)
B.eG=t(["visit","lift"],u.s)
B.cd=t(["parties","contract","customer","loan","machine","partner","statement","own"],u.s)
B.eX=new A.af(B.f2,[B.ex,B.ca,B.de,B.eG,B.cd],A.aY("af<d,t<d>>"))
B.r={}
B.q=new A.af(B.r,[],u.w)
B.m=new A.af(B.r,[],A.aY("af<d,@>"))
B.L=new A.af(B.r,[],A.aY("af<cn,@>"))
B.i=new A.af(B.r,[],A.aY("af<@,@>"))
B.eZ={hen:0,duck:1,quail:2,other:3}
B.eY=new A.af(B.eZ,[21,28,18,21],u.w)
B.N=new A.jx(0,"medium")
B.fh=new A.cl(1,0,"numeric")
B.fi=new A.cl(2,1,"alphaNumeric")
B.fj=new A.cl(4,2,"byte")
B.fk=new A.cl(7,4,"eci")
B.dQ=t(["death"],u.a6)
B.hr=new A.v("what",B.dQ)
B.e3=t(["fcr"],u.a6)
B.hs=new A.v("what",B.e3)
B.f3={batch_id:0,egg_days:1,eggs:2,birds:3,trays:4}
B.hy=new A.al(B.f3,5,u.O)
B.fa={waiting:0,pregnant:1,unknown:2}
B.Q=new A.al(B.fa,3,u.O)
B.f_={loan:0,machine:1,partner:2}
B.hz=new A.al(B.f_,3,u.O)
B.f5={broiler:0,sonali:1,layer:2,cock:3,duck:4,quail:5,turkey:6,pigeon:7}
B.R=new A.al(B.f5,8,u.O)
B.fc={milk_days:0,milk:1}
B.hA=new A.al(B.fc,2,u.O)
B.f9={pregnant:0,calved:1,lost:2}
B.S=new A.al(B.f9,3,u.O)
B.ff={running:0,selling:1}
B.hB=new A.al(B.ff,2,u.O)
B.f1={"treatment.save":0,"herd.care":1}
B.hC=new A.al(B.f1,2,u.O)
B.fd={dairy:0,fattening:1,buffalo:2,goat:3,sheep:4}
B.T=new A.al(B.fd,5,u.O)
B.fb={loan:0,machine:1}
B.hD=new A.al(B.fb,2,u.O)
B.fe={returned:0}
B.hE=new A.al(B.fe,1,u.O)
B.f0={heifer:0,served:1,pregnant:2,open:3}
B.hF=new A.al(B.f0,4,u.O)
B.f7={calf:0,heifer:1}
B.hG=new A.al(B.f7,2,u.O)
B.hH=new A.bl("call")
B.hI=A.eY("wN")
B.hJ=A.eY("wO")
B.hK=A.eY("K")
B.hL=A.eY("o0")
B.hM=A.eY("o1")})();(function staticFields(){$.kS=null
$.aP=A.c([],u.e3)
$.pw=null
$.oB=null
$.oA=null
$.qv=null
$.qs=null
$.qy=null
$.n1=null
$.nd=null
$.oj=null
$.kX=A.c([],A.aY("H<t<K>?>"))
$.pX=null
$.pY=null
$.pZ=null
$.q_=null
$.o2=A.kP("_lastQuoRemDigits")
$.o3=A.kP("_lastQuoRemUsed")
$.dj=A.kP("_lastRemUsed")
$.o4=A.kP("_lastRem_nsh")
$.a=!0
$.F=B.m})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"wQ","qF",()=>A.n8("_$dart_dartClosure"))
t($,"wP","on",()=>A.n8("_$dart_dartClosure_dartJSInterop"))
t($,"xj","qX",()=>A.c([new J.ei()],A.aY("H<d6>")))
t($,"wZ","qJ",()=>A.bn(A.kq({
toString:function(){return"$receiver$"}})))
t($,"x_","qK",()=>A.bn(A.kq({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"x0","qL",()=>A.bn(A.kq(null)))
t($,"x1","qM",()=>A.bn(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"x4","qP",()=>A.bn(A.kq(void 0)))
t($,"x5","qQ",()=>A.bn(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"x3","qO",()=>A.bn(A.pS(null)))
t($,"x2","qN",()=>A.bn(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"x7","qS",()=>A.bn(A.pS(void 0)))
t($,"x6","qR",()=>A.bn(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"xd","bb",()=>A.eK(0))
t($,"xb","cD",()=>A.eK(1))
t($,"xc","or",()=>A.eK(2))
t($,"xa","oq",()=>$.cD().a6(0))
t($,"x8","qT",()=>A.eK(1e4))
t($,"x9","qU",()=>A.tD(8))
t($,"wR","qG",()=>A.aT("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$",!0))
t($,"xg","f_",()=>A.qw(B.hK))
t($,"xi","qW",()=>A.r(["liveWeight",A.w5(),"birdsLeft",A.vQ(),"fcrX100",A.w1(),"epef",A.w_(),"costPerKg",A.vS(),"saleVerdict",A.wd(),"layRateX10",A.w4(),"feedCostPerEgg",A.w2(),"daysLeft",A.vW(),"fatPrice",A.w0(),"amount",A.vP(),"saleHeld",A.wc(),"dhakaDate",A.vY(),"trustedNow",A.wg(),"ageDays",A.vO(),"crowded",A.vU(),"unusual",A.wh(),"eggCost",A.vZ(),"rearShare",A.wb(),"partX10",A.w9(),"daysUntil",A.vX(),"moonDay",A.w6(),"nextHeat",A.w7(),"tapeWeight",A.wf(),"dailyGain",A.vV(),"ration",A.wa()],u.N,u._))
t($,"wS","bL",()=>A.r(["visitor.save",new A.hf(),"safety.save",new A.hg(),"isolate.save",new A.hh(),"power.save",new A.hs(),"air.save",new A.hD(),"waste.save",new A.hO(),"sick.save",new A.hU(),"inquiry.save",new A.hV(),"advice.save",new A.hW(),"treatment.save",new A.hX(),"treatment.use",new A.hY(),"vaccine.save",new A.hi(),"vaccine.give",new A.hj(),"vaccine.skip",new A.hk(),"herd.care",new A.hl(),"item.save",new A.hm(),"stock.buy",new A.hn(),"stock.count",new A.ho(),"recipe.save",new A.hp(),"feed.mix",new A.hq(),"nutrient.save",new A.hr(),"ration.save",new A.ht(),"plot.save",new A.hu(),"plot.cut",new A.hv(),"silage.save",new A.hw(),"order.save",new A.hx(),"loan.save",new A.hy(),"loan.pay",new A.hz(),"machine.save",new A.hA(),"partner.save",new A.hB(),"partner.move",new A.hC(),"purse.count",new A.hE(),"other.sell",new A.hF(),"debt.pay",new A.hG(),"debt.offset",new A.hH(),"customer.save",new A.hI(),"own.save",new A.hJ(),"contract.save",new A.hK(),"contract.give",new A.hL(),"contract.settle",new A.hM(),"visit.save",new A.hN(),"lift.save",new A.hP(),"statement.save",new A.hQ(),"party.save",new A.hR(),"month.lock",new A.hS(),"month.open",new A.hT()],u.N,A.aY("L(p<d,@>)")))
t($,"wT","qH",()=>A.aT("steroid|hormon|dexa ?met|dexason|prednis|betamet|cortison|cortan|testost|trenbol|oestra|estradiol|zeranol|nandrol|stanoz|decadur|growth ?promot|\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1|\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1|\u09b9\u09b0\u09ae\u09cb\u09a8|\u09a1\u09c7\u0995\u09cd\u09b8\u09be|\u09aa\u09cd\u09b0\u09c7\u09a1\u09a8\u09bf|\u09ac\u09c7\u099f\u09be\u09ae\u09c7\u09a5\u09be|\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be",!1))
t($,"wX","op",()=>A.aT("^[0-9]+$",!0))
t($,"wW","qI",()=>A.aT("^[-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+./:]+$",!0))
t($,"wV","oo",()=>new A.jt().$0())
t($,"xh","e_",()=>A.v8())
t($,"xf","eZ",()=>A.v7())
t($,"xe","qV",()=>A.r(["use",new A.l4(),"bangla",new A.l5(),"calc",new A.l6(),"ratio",new A.lm(),"addDays",new A.lx(),"missing",new A.lI(),"holds",new A.lT(),"flock",new A.m3(),"earlier",new A.me(),"keepGuess",new A.mp(),"keep",new A.mA(),"signs",new A.l7(),"deaths",new A.ld(),"broods",new A.le(),"how",new A.lf(),"card",new A.lg(),"compare",new A.lh(),"plan",new A.li(),"feasts",new A.lj(),"grades",new A.lk(),"eggUnits",new A.ll(),"eggs",new A.ln(),"hours",new A.lo(),"hatchings",new A.lp(),"hatch",new A.lq(),"rules",new A.lr(),"turn",new A.ls(),"groups",new A.lt(),"groupNames",new A.lu(),"mlPerDay",new A.lv(),"barn",new A.lw(),"kin",new A.ly(),"growth",new A.lz(),"lots",new A.lA(),"where",new A.lB(),"profits",new A.lC(),"milkTests",new A.lD(),"life",new A.lE(),"service",new A.lF(),"byTag",new A.lG(),"tagMark",new A.lH(),"rump",new A.lJ(),"cow",new A.lK(),"formMay",new A.lL(),"formTitle",new A.lM(),"formFill",new A.lN(),"formStart",new A.lO(),"form",new A.lP(),"formData",new A.lQ(),"word",new A.lR(),"nutrients",new A.lS(),"amount",new A.lU(),"shelves",new A.lV(),"records",new A.lW(),"recordNext",new A.lX(),"grantParts",new A.lY(),"grantNote",new A.lZ(),"clients",new A.m_(),"reminder",new A.m0(),"vaccine",new A.m1(),"medicine",new A.m2(),"looks",new A.m4(),"ahead",new A.m5(),"watch",new A.m6(),"whatIfs",new A.m7(),"whatIf",new A.m8(),"calendar",new A.m9(),"yearAgo",new A.ma(),"books",new A.mb(),"mix",new A.mc(),"moneyLine",new A.md(),"room",new A.mf(),"sensor",new A.mg(),"sensorSetup",new A.mh(),"around",new A.mi(),"tasks",new A.mj(),"evening",new A.mk(),"entry",new A.ml(),"expense",new A.mm(),"expenses",new A.mn(),"purse",new A.mo(),"shed",new A.mq(),"animal",new A.mr(),"role",new A.ms(),"kind",new A.mt(),"kinds",new A.mu(),"number",new A.mv(),"digits",new A.mw(),"fixed",new A.mx(),"read",new A.my(),"taka",new A.mz(),"days",new A.mB(),"date",new A.mC(),"weekday",new A.mD(),"when",new A.mE(),"clock",new A.mF(),"feed",new A.mG(),"feedG",new A.mH(),"feedUnit",new A.mI(),"feedName",new A.mJ(),"eggUnit",new A.mK(),"eggName",new A.l8(),"egg",new A.l9(),"kg",new A.la(),"litre",new A.lb(),"qr",new A.lc()],u.N,A.aY("K?(t<@>)")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bW,SharedArrayBuffer:A.bW,ArrayBufferView:A.cZ,DataView:A.ep,Uint16Array:A.eq,Uint8Array:A.d_})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Uint16Array:true,Uint8Array:false})
A.bi.$nativeSuperclassTag="ArrayBufferView"
A.dr.$nativeSuperclassTag="ArrayBufferView"
A.ds.$nativeSuperclassTag="ArrayBufferView"
A.bB.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.wF
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
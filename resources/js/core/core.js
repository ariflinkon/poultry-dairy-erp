(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.yE(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.pJ(b)
return new s(c,this)}:function(){if(s===null)s=A.pJ(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.pJ(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
pN(a,b,c,d){return{i:a,p:b,e:c,x:d}},
oz(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.pL==null){A.yq()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.z(A.ru("Return interceptor for "+A.i(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.mc
if(o==null)o=$.mc=A.oy(n)
p=q[o]}if(p!=null)return p
p=A.yv(a)
if(p!=null)return p
if(typeof a=="function")return B.a6
s=Object.getPrototypeOf(a)
if(s==null)return B.O
if(s===Object.prototype)return B.O
if(typeof q=="function"){o=$.mc
if(o==null)o=$.mc=A.oy(n)
Object.defineProperty(q,o,{value:B.x,enumerable:false,writable:true,configurable:true})
return B.x}return B.x},
qS(a,b){if(a<0||a>4294967295)throw A.z(A.ai(a,0,4294967295,"length",null))
return J.vb(new Array(a),b)},
p6(a,b){if(a<0)throw A.z(A.cW("Length must be a non-negative integer: "+a))
return A.b(new Array(a),b.i("J<0>"))},
vb(a,b){var s=A.b(a,b.i("J<0>"))
s.$flags=1
return s},
vc(a,b){var s=t.gb
return J.oJ(s.a(a),s.a(b))},
qT(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
vd(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.qT(r))break;++b}return b},
ve(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.j(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.qT(q))break}return b},
ba(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cx.prototype
return J.d7.prototype}if(typeof a=="string")return J.bF.prototype
if(a==null)return J.d6.prototype
if(typeof a=="boolean")return J.d5.prototype
if(Array.isArray(a))return J.J.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bo.prototype
if(typeof a=="symbol")return J.cA.prototype
if(typeof a=="bigint")return J.cz.prototype
return a}if(a instanceof A.L)return a
return J.oz(a)},
Q(a){if(typeof a=="string")return J.bF.prototype
if(a==null)return a
if(Array.isArray(a))return J.J.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bo.prototype
if(typeof a=="symbol")return J.cA.prototype
if(typeof a=="bigint")return J.cz.prototype
return a}if(a instanceof A.L)return a
return J.oz(a)},
aZ(a){if(a==null)return a
if(Array.isArray(a))return J.J.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bo.prototype
if(typeof a=="symbol")return J.cA.prototype
if(typeof a=="bigint")return J.cz.prototype
return a}if(a instanceof A.L)return a
return J.oz(a)},
yj(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cx.prototype
return J.d7.prototype}if(a==null)return a
if(!(a instanceof A.L))return J.bM.prototype
return a},
yk(a){if(typeof a=="number")return J.cy.prototype
if(typeof a=="string")return J.bF.prototype
if(a==null)return a
if(!(a instanceof A.L))return J.bM.prototype
return a},
t4(a){if(typeof a=="string")return J.bF.prototype
if(a==null)return a
if(!(a instanceof A.L))return J.bM.prototype
return a},
yl(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bo.prototype
if(typeof a=="symbol")return J.cA.prototype
if(typeof a=="bigint")return J.cz.prototype
return a}if(a instanceof A.L)return a
return J.oz(a)},
n(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ba(a).W(a,b)},
H(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.yt(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.Q(a).h(a,b)},
pU(a,b,c){return J.aZ(a).l(a,b,c)},
oI(a){if(typeof a==="number")return Math.abs(a)
return J.yj(a).ci(a)},
fk(a,b){return J.aZ(a).n(a,b)},
pV(a,b){return J.t4(a).b3(a,b)},
ty(a,b,c){return J.t4(a).aH(a,b,c)},
fl(a,b){return J.aZ(a).V(a,b)},
tz(a){return J.yl(a).bE(a)},
I(a,b){return J.aZ(a).ap(a,b)},
oJ(a,b){return J.yk(a).u(a,b)},
b2(a,b){return J.Q(a).A(a,b)},
ek(a,b){return J.aZ(a).M(a,b)},
oK(a,b,c,d){return J.aZ(a).D(a,b,c,d)},
cV(a){return J.aZ(a).gC(a)},
bc(a){return J.ba(a).gN(a)},
fm(a){return J.Q(a).gF(a)},
oL(a){return J.Q(a).gR(a)},
a3(a){return J.aZ(a).gp(a)},
aa(a){return J.Q(a).gk(a)},
tA(a){return J.ba(a).ga5(a)},
tB(a,b){return J.aZ(a).G(a,b)},
tC(a,b){return J.ba(a).bM(a,b)},
tD(a,b){return J.Q(a).sk(a,b)},
el(a,b){return J.aZ(a).a0(a,b)},
bA(a){return J.ba(a).t(a)},
pW(a,b){return J.aZ(a).am(a,b)},
eB:function eB(){},
d5:function d5(){},
d6:function d6(){},
d9:function d9(){},
bG:function bG(){},
eL:function eL(){},
bM:function bM(){},
bo:function bo(){},
cz:function cz(){},
cA:function cA(){},
J:function J(a){this.$ti=a},
eC:function eC(){},
jK:function jK(a){this.$ti=a},
bY:function bY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cy:function cy(){},
cx:function cx(){},
d7:function d7(){},
bF:function bF(){}},A={p7:function p7(){},
w9(a){var s,r=a.a
if(!B.e.bf(r,"_"))return r
s=B.e.b7(r,"@")
if(s===-1)return r
return B.e.v(r,0,s)},
ep(a,b,c){if(t.U.b(a))return new A.dC(a,b.i("@<0>").O(c).i("dC<1,2>"))
return new A.bZ(a,b.i("@<0>").O(c).i("bZ<1,2>"))},
bt(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
lu(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
cS(a,b,c){return a},
pM(a){var s,r
for(s=$.aY.length,r=0;r<s;++r)if(a===$.aY[r])return!0
return!1},
b6(a,b,c,d){A.aP(b,"start")
if(c!=null){A.aP(c,"end")
if(b>c)A.ab(A.ai(b,0,c,"start",null))}return new A.dt(a,b,c,d.i("dt<0>"))},
pc(a,b,c,d){if(t.U.b(a))return new A.d0(a,b,c.i("@<0>").O(d).i("d0<1,2>"))
return new A.bp(a,b,c.i("@<0>").O(d).i("bp<1,2>"))},
pq(a,b,c){var s="takeCount"
A.cq(b,s,t.S)
A.aP(b,s)
if(t.U.b(a))return new A.d1(a,b,c.i("d1<0>"))
return new A.cd(a,b,c.i("cd<0>"))},
rk(a,b,c){var s="count"
if(t.U.b(a)){A.cq(b,s,t.S)
A.aP(b,s)
return new A.cv(a,b,c.i("cv<0>"))}A.cq(b,s,t.S)
A.aP(b,s)
return new A.br(a,b,c.i("br<0>"))},
ez(a,b,c){return new A.cu(a,b,c.i("cu<0>"))},
ag(){return new A.cC("No element")},
v9(){return new A.cC("Too few elements")},
bv:function bv(){},
cX:function cX(a,b){this.a=a
this.$ti=b},
bZ:function bZ(a,b){this.a=a
this.$ti=b},
dC:function dC(a,b){this.a=a
this.$ti=b},
dB:function dB(){},
aF:function aF(a,b){this.a=a
this.$ti=b},
bD:function bD(a,b){this.a=a
this.$ti=b},
h8:function h8(a,b){this.a=a
this.b=b},
h7:function h7(a,b){this.a=a
this.b=b},
h6:function h6(a){this.a=a},
db:function db(a){this.a=a},
ct:function ct(a){this.a=a},
kL:function kL(){},
S:function S(){},
a4:function a4(){},
dt:function dt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
k:function k(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bp:function bp(a,b,c){this.a=a
this.b=b
this.$ti=c},
d0:function d0(a,b,c){this.a=a
this.b=b
this.$ti=c},
de:function de(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aT:function aT(a,b,c){this.a=a
this.b=b
this.$ti=c},
B:function B(a,b,c){this.a=a
this.b=b
this.$ti=c},
aL:function aL(a,b,c){this.a=a
this.b=b
this.$ti=c},
cd:function cd(a,b,c){this.a=a
this.b=b
this.$ti=c},
d1:function d1(a,b,c){this.a=a
this.b=b
this.$ti=c},
ce:function ce(a,b,c){this.a=a
this.b=b
this.$ti=c},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
cv:function cv(a,b,c){this.a=a
this.b=b
this.$ti=c},
dq:function dq(a,b,c){this.a=a
this.b=b
this.$ti=c},
d2:function d2(a){this.$ti=a},
d3:function d3(a){this.$ti=a},
dx:function dx(a,b){this.a=a
this.$ti=b},
dy:function dy(a,b){this.a=a
this.$ti=b},
aU:function aU(a,b){this.a=a
this.$ti=b},
di:function di(a,b){this.a=a
this.b=null
this.$ti=b},
c2:function c2(a,b,c){this.a=a
this.b=b
this.$ti=c},
cu:function cu(a,b,c){this.a=a
this.b=b
this.$ti=c},
aI:function aI(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
bl:function bl(){},
bN:function bN(){},
cH:function cH(){},
aV:function aV(a,b){this.a=a
this.$ti=b},
bs:function bs(a){this.a=a},
eh:function eh(){},
oQ(){throw A.z(A.b7("Cannot modify unmodifiable Map"))},
uv(){throw A.z(A.b7("Cannot modify constant Set"))},
td(a){var s=A.tc(a)
if(s!=null)return s
return"minified:"+a},
yt(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
i(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bA(a)
return s},
eN(a){var s,r=$.r3
if(r==null)r=$.r3=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
vv(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.j(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
eO(a){var s,r,q,p
if(a instanceof A.L)return A.aX(A.aE(a),null)
s=J.ba(a)
if(s===B.a4||s===B.a7||t.ak.b(a)){r=B.y(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aX(A.aE(a),null)},
r8(a){var s,r,q
if(a==null||typeof a=="number"||A.pH(a))return J.bA(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bE)return a.t(0)
if(a instanceof A.P)return a.bB(!0)
s=$.tx()
for(r=0;r<1;++r){q=s[r].cH(a)
if(q!=null)return q}return"Instance of '"+A.eO(a)+"'"},
vw(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
aA(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.c.a3(s,10)|55296)>>>0,s&1023|56320)}throw A.z(A.ai(a,0,1114111,null,null))},
vx(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.c.E(h,1000)
g+=B.c.q(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
aJ(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
eM(a){return a.c?A.aJ(a).getUTCFullYear()+0:A.aJ(a).getFullYear()+0},
pf(a){return a.c?A.aJ(a).getUTCMonth()+1:A.aJ(a).getMonth()+1},
pe(a){return a.c?A.aJ(a).getUTCDate()+0:A.aJ(a).getDate()+0},
r4(a){return a.c?A.aJ(a).getUTCHours()+0:A.aJ(a).getHours()+0},
r6(a){return a.c?A.aJ(a).getUTCMinutes()+0:A.aJ(a).getMinutes()+0},
r7(a){return a.c?A.aJ(a).getUTCSeconds()+0:A.aJ(a).getSeconds()+0},
r5(a){return a.c?A.aJ(a).getUTCMilliseconds()+0:A.aJ(a).getMilliseconds()+0},
vu(a){return B.c.E((a.c?A.aJ(a).getUTCDay()+0:A.aJ(a).getDay()+0)+6,7)+1},
bJ(a,b,c){var s,r,q={}
q.a=0
s=[]
r=[]
q.a=b.length
B.a.B(s,b)
q.b=""
if(c!=null&&c.a!==0)c.U(0,new A.ko(q,r,s))
return J.tC(a,new A.eD(B.i_,0,s,r,0))},
vt(a,b,c){var s,r=c==null||c.a===0
if(r){if(!!a.$0)return a.$0()
s=a[""+"$0"]
if(s!=null)return s.apply(a,b)}return A.vs(a,b,c)},
vs(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.$R
if(0<f)return A.bJ(a,b,c)
s=a.$D
r=s==null
q=!r?s():null
p=J.ba(a)
o=p.$C
if(typeof o=="string")o=p[o]
if(r){if(c!=null&&c.a!==0)return A.bJ(a,b,c)
if(0===f)return o.apply(a,b)
return A.bJ(a,b,c)}if(Array.isArray(q)){if(c!=null&&c.a!==0)return A.bJ(a,b,c)
n=f+q.length
if(0>n)return A.bJ(a,b,null)
if(0<n){m=q.slice(0-f)
l=A.Y(b,t.z)
B.a.B(l,m)}else l=b
return o.apply(a,l)}else{if(0>f)return A.bJ(a,b,c)
l=A.Y(b,t.z)
k=Object.keys(q)
if(c==null)for(r=k.length,j=0;j<k.length;k.length===r||(0,A.F)(k),++j){i=q[A.f(k[j])]
if(B.f===i)return A.bJ(a,l,c)
B.a.n(l,i)}else{for(r=k.length,h=0,j=0;j<k.length;k.length===r||(0,A.F)(k),++j){g=A.f(k[j])
if(c.J(g)){++h
B.a.n(l,c.h(0,g))}else{i=q[g]
if(B.f===i)return A.bJ(a,l,c)
B.a.n(l,i)}}if(h!==c.a)return A.bJ(a,l,c)}return o.apply(a,l)}},
ay(a){throw A.z(A.ff(a))},
j(a,b){if(a==null)J.aa(a)
throw A.z(A.fg(a,b))},
fg(a,b){var s,r="index"
if(!A.a1(b))return new A.bd(!0,b,r,null)
s=J.aa(a)
if(b<0||b>=s)return A.jI(b,s,a,r)
return A.rb(b,r)},
yd(a,b,c){if(a<0||a>c)return A.ai(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ai(b,a,c,"end",null)
return new A.bd(!0,b,"end",null)},
ff(a){return new A.bd(!0,a,null,null)},
z(a){return A.aD(a,new Error())},
aD(a,b){var s
if(a==null)a=new A.du()
b.dartException=a
s=A.yF
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
yF(){return J.bA(this.dartException)},
ab(a,b){throw A.aD(a,b==null?new Error():b)},
R(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.ab(A.x0(a,b,c),s)},
x0(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.dw("'"+s+"': Cannot "+o+" "+l+k+n)},
F(a){throw A.z(A.ac(a))},
bu(a){var s,r,q,p,o,n
a=A.t9(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.lK(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
lL(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
rt(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
p8(a,b){var s=b==null,r=s?null:b.method
return new A.eE(a,r,s?null:b.receiver)},
te(a){if(a==null)return new A.kj(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.cp(a,a.dartException)
return A.xA(a)},
cp(a,b){if(t.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
xA(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.c.a3(r,16)&8191)===10)switch(q){case 438:return A.cp(a,A.p8(A.i(s)+" (Error "+q+")",null))
case 445:case 5007:A.i(s)
return A.cp(a,new A.dj())}}if(a instanceof TypeError){p=$.tj()
o=$.tk()
n=$.tl()
m=$.tm()
l=$.tp()
k=$.tq()
j=$.to()
$.tn()
i=$.ts()
h=$.tr()
g=p.a9(s)
if(g!=null)return A.cp(a,A.p8(A.f(s),g))
else{g=o.a9(s)
if(g!=null){g.method="call"
return A.cp(a,A.p8(A.f(s),g))}else if(n.a9(s)!=null||m.a9(s)!=null||l.a9(s)!=null||k.a9(s)!=null||j.a9(s)!=null||m.a9(s)!=null||i.a9(s)!=null||h.a9(s)!=null){A.f(s)
return A.cp(a,new A.dj())}}return A.cp(a,new A.f2(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.dr()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cp(a,new A.bd(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.dr()
return a},
t6(a){if(a==null)return J.bc(a)
if(typeof a=="object")return A.eN(a)
return J.bc(a)},
yg(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.l(0,a[s],a[r])}return b},
yh(a,b){var s,r=a.length
for(s=0;s<r;++s)b.n(0,a[s])
return b},
xc(a,b,c,d,e,f){t._.a(a)
switch(A.e(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.z(new A.mb("Unsupported number of arguments for wrapped closure"))},
y9(a,b){var s=a.$identity
if(!!s)return s
s=A.ya(a,b)
a.$identity=s
return s},
ya(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.xc)},
us(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.f_().constructor.prototype):Object.create(new A.cs(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.qq(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.uo(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.qq(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
uo(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.z("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.tX)}throw A.z("Error in functionType of tearoff")},
up(a,b,c,d){var s=A.q6
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
qq(a,b,c,d){if(c)return A.ur(a,b,d)
return A.up(b.length,d,a,b)},
uq(a,b,c,d){var s=A.q6,r=A.tY
switch(b?-1:a){case 0:throw A.z(new A.eW("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
ur(a,b,c){var s,r
if($.q4==null)$.q4=A.q3("interceptor")
if($.q5==null)$.q5=A.q3("receiver")
s=b.length
r=A.uq(s,c,a,b)
return r},
pJ(a){return A.us(a)},
tX(a,b){return A.ef(v.typeUniverse,A.aE(a.a),b)},
q6(a){return a.a},
tY(a){return a.b},
q3(a){var s,r,q,p=new A.cs("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.z(A.cW("Field name "+a+" not found."))},
oy(a){return v.getIsolateTag(a)},
zd(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
yv(a){var s,r,q,p,o,n=A.f($.t5.$1(a)),m=$.or[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.oD[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.C($.t2.$2(a,n))
if(q!=null){m=$.or[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.oD[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.oF(s)
$.or[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.oD[n]=s
return s}if(p==="-"){o=A.oF(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.t7(a,s)
if(p==="*")throw A.z(A.ru(n))
if(v.leafTags[n]===true){o=A.oF(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.t7(a,s)},
t7(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.pN(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
oF(a){return J.pN(a,!1,null,!!a.$id8)},
yx(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.oF(s)
else return J.pN(s,c,null,null)},
yq(){if(!0===$.pL)return
$.pL=!0
A.yr()},
yr(){var s,r,q,p,o,n,m,l
$.or=Object.create(null)
$.oD=Object.create(null)
A.yp()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.t8.$1(o)
if(n!=null){m=A.yx(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
yp(){var s,r,q,p,o,n,m=B.Y()
m=A.cR(B.Z,A.cR(B.a_,A.cR(B.z,A.cR(B.z,A.cR(B.a0,A.cR(B.a1,A.cR(B.a2(B.y),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.t5=new A.oA(p)
$.t2=new A.oB(o)
$.t8=new A.oC(n)},
cR(a,b){return a(b)||b},
wG(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.j(b,s)
if(!J.n(r,b[s]))return!1}return!0},
yc(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
qU(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.z(A.ev("Illegal RegExp pattern ("+String(o)+")",a))},
yy(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.c3){s=B.e.ah(a,c)
return b.b.test(s)}else return!J.pV(b,B.e.ah(a,c)).gF(0)},
pK(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
yB(a,b,c,d){var s=b.bp(a,d)
if(s==null)return a
return A.pO(a,s.b.index,s.gaz(),c)},
t9(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bU(a,b,c){var s
if(typeof b=="string")return A.yA(a,b,c)
if(b instanceof A.c3){s=b.gbt()
s.lastIndex=0
return a.replace(s,A.pK(c))}return A.yz(a,b,c)},
yz(a,b,c){var s,r,q,p
for(s=J.pV(b,a),s=s.gp(s),r=0,q="";s.j();){p=s.gm()
q=q+a.substring(r,p.gaO())+c
r=p.gaz()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
yA(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.t9(b),"g"),A.pK(c))},
xq(a){var s=a.h(0,0)
s.toString
return s},
t0(a){return a},
oG(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.xo()
for(s=b.b3(0,a),s=new A.dz(s.a,s.b,s.c),r=t.cz,q=0,p="";s.j();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.i(A.t0(B.e.v(a,q,m)))+A.i(c.$1(o))
q=m+n[0].length}s=p+A.i(A.t0(B.e.ah(a,q)))
return s.charCodeAt(0)==0?s:s},
ta(a,b,c,d){var s,r,q,p,o,n
if(typeof b=="string"){s=a.indexOf(b,d)
if(s<0)return a
return A.pO(a,s,s+b.length,c)}if(b instanceof A.c3)return d===0?a.replace(b.b,A.pK(c)):A.yB(a,b,c,d)
r=J.ty(b,a,d)
q=r.gp(r)
if(!q.j())return a
p=q.gm()
r=p.gaO()
o=p.gaz()
n=A.eU(r,o,a.length)
return A.pO(a,r,n,c)},
pO(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
y:function y(a,b){this.a=a
this.b=b},
bw:function bw(a,b){this.a=a
this.b=b},
dJ:function dJ(a,b){this.a=a
this.b=b},
dK:function dK(a,b){this.a=a
this.b=b},
dL:function dL(a,b){this.a=a
this.b=b},
ck:function ck(a,b){this.a=a
this.b=b},
dM:function dM(a,b){this.a=a
this.b=b},
dN:function dN(a,b){this.a=a
this.b=b},
bO:function bO(a,b){this.a=a
this.b=b},
bx:function bx(a,b){this.a=a
this.b=b},
bP:function bP(a,b){this.a=a
this.b=b},
dO:function dO(a,b){this.a=a
this.b=b},
cI:function cI(a,b){this.a=a
this.b=b},
dP:function dP(a,b){this.a=a
this.b=b},
al:function al(a,b,c){this.a=a
this.b=b
this.c=c},
bh:function bh(a,b,c){this.a=a
this.b=b
this.c=c},
dQ:function dQ(a,b,c){this.a=a
this.b=b
this.c=c},
dR:function dR(a,b,c){this.a=a
this.b=b
this.c=c},
dS:function dS(a,b,c){this.a=a
this.b=b
this.c=c},
dT:function dT(a,b,c){this.a=a
this.b=b
this.c=c},
dU:function dU(a,b,c){this.a=a
this.b=b
this.c=c},
cJ:function cJ(a,b,c){this.a=a
this.b=b
this.c=c},
bQ:function bQ(a,b,c){this.a=a
this.b=b
this.c=c},
v:function v(a,b,c){this.a=a
this.b=b
this.c=c},
ax:function ax(a,b,c){this.a=a
this.b=b
this.c=c},
dV:function dV(a,b,c){this.a=a
this.b=b
this.c=c},
aM:function aM(a){this.a=a},
a0:function a0(a){this.a=a},
cK:function cK(a){this.a=a},
cL:function cL(a){this.a=a},
dW:function dW(a){this.a=a},
dX:function dX(a){this.a=a},
dY:function dY(a){this.a=a},
dZ:function dZ(a){this.a=a},
e_:function e_(a){this.a=a},
e0:function e0(a){this.a=a},
e1:function e1(a){this.a=a},
e2:function e2(a){this.a=a},
by:function by(a){this.a=a},
e3:function e3(a){this.a=a},
e4:function e4(a){this.a=a},
e5:function e5(a){this.a=a},
e6:function e6(a){this.a=a},
cM:function cM(a){this.a=a},
e7:function e7(a){this.a=a},
e8:function e8(a){this.a=a},
e9:function e9(a){this.a=a},
cZ:function cZ(a,b){this.a=a
this.$ti=b},
cY:function cY(){},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
cg:function cg(a,b){this.a=a
this.$ti=b},
ch:function ch(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
d_:function d_(){},
ap:function ap(a,b,c){this.a=a
this.b=b
this.$ti=c},
eD:function eD(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
ko:function ko(a,b,c){this.a=a
this.b=b
this.c=c},
dp:function dp(){},
lK:function lK(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dj:function dj(){},
eE:function eE(a,b,c){this.a=a
this.b=b
this.c=c},
f2:function f2(a){this.a=a},
kj:function kj(a){this.a=a},
bE:function bE(){},
eq:function eq(){},
er:function er(){},
f0:function f0(){},
f_:function f_(){},
cs:function cs(a,b){this.a=a
this.b=b},
eW:function eW(a){this.a=a},
mi:function mi(){},
aN:function aN(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jL:function jL(a){this.a=a},
jW:function jW(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
ad:function ad(a,b){this.a=a
this.$ti=b},
dc:function dc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ah:function ah(a,b){this.a=a
this.$ti=b},
c5:function c5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a7:function a7(a,b){this.a=a
this.$ti=b},
c4:function c4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
oA:function oA(a){this.a=a},
oB:function oB(a){this.a=a},
oC:function oC(a){this.a=a},
P:function P(){},
au:function au(){},
aC:function aC(){},
a9:function a9(){},
c3:function c3(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
dG:function dG(a){this.b=a},
f3:function f3(a,b,c){this.a=a
this.b=b
this.c=c},
dz:function dz(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
ds:function ds(a,b){this.a=a
this.c=b},
fb:function fb(a,b,c){this.a=a
this.b=b
this.c=c},
fc:function fc(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
yE(a){throw A.aD(new A.db("Field '"+a+"' has been assigned during initialization."),new Error())},
m9(a){var s=new A.m8(a)
return s.b=s},
m8:function m8(a){this.a=a
this.b=null},
x1(a){return a},
vl(a,b,c){var s=new DataView(a,b)
return s},
vm(a){return new Uint8Array(a)},
pE(a,b,c){if(a>>>0!==a||a>=c)throw A.z(A.fg(b,a))},
rT(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.z(A.yd(a,b,c))
if(b==null)return c
return b},
c7:function c7(){},
dg:function dg(){},
ml:function ml(a){this.a=a},
eH:function eH(){},
bq:function bq(){},
bI:function bI(){},
eI:function eI(){},
dh:function dh(){},
dH:function dH(){},
dI:function dI(){},
pi(a,b){var s=b.c
return s==null?b.c=A.ed(a,"qC",[b.x]):s},
re(a){var s=a.w
if(s===6||s===7)return A.re(a.x)
return s===11||s===12},
vJ(a){return a.as},
an(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
b9(a){return A.mk(v.typeUniverse,a,!1)},
cm(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cm(a1,s,a3,a4)
if(r===s)return a2
return A.rL(a1,r,!0)
case 7:s=a2.x
r=A.cm(a1,s,a3,a4)
if(r===s)return a2
return A.rK(a1,r,!0)
case 8:q=a2.y
p=A.cQ(a1,q,a3,a4)
if(p===q)return a2
return A.ed(a1,a2.x,p)
case 9:o=a2.x
n=A.cm(a1,o,a3,a4)
m=a2.y
l=A.cQ(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.pA(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.cQ(a1,j,a3,a4)
if(i===j)return a2
return A.rM(a1,k,i)
case 11:h=a2.x
g=A.cm(a1,h,a3,a4)
f=a2.y
e=A.xw(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.rJ(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.cQ(a1,d,a3,a4)
o=a2.x
n=A.cm(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.pB(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.z(A.en("Attempted to substitute unexpected RTI kind "+a0))}},
cQ(a,b,c,d){var s,r,q,p,o=b.length,n=A.mn(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cm(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
xx(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.mn(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cm(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
xw(a,b,c,d){var s,r=b.a,q=A.cQ(a,r,c,d),p=b.b,o=A.cQ(a,p,c,d),n=b.c,m=A.xx(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.f8()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
t3(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.yn(s)
return a.$S()}return null},
ys(a,b){var s
if(A.re(b))if(a instanceof A.bE){s=A.t3(a)
if(s!=null)return s}return A.aE(a)},
aE(a){if(a instanceof A.L)return A.E(a)
if(Array.isArray(a))return A.X(a)
return A.pG(J.ba(a))},
X(a){var s=a[v.arrayRti],r=t.q
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
E(a){var s=a.$ti
return s!=null?s:A.pG(a)},
pG(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.xa(a,s)},
xa(a,b){var s=a instanceof A.bE?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.wO(v.typeUniverse,s.name)
b.$ccache=r
return r},
yn(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.mk(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
ym(a){return A.cn(A.E(a))},
pI(a){var s
if(a instanceof A.P)return A.ye(a.$r,a.aG())
s=a instanceof A.bE?A.t3(a):null
if(s!=null)return s
if(t.ci.b(a))return J.tA(a).a
if(Array.isArray(a))return A.X(a)
return A.aE(a)},
cn(a){var s=a.r
return s==null?a.r=new A.mj(a):s},
ye(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.j(q,0)
s=A.ef(v.typeUniverse,A.pI(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.j(q,r)
s=A.rO(v.typeUniverse,s,A.pI(q[r]))}return A.ef(v.typeUniverse,s,a)},
fh(a){return A.cn(A.mk(v.typeUniverse,a,!1))},
x9(a){var s=this
s.b=A.xu(s)
return s.b(a)},
xu(a){var s,r,q,p,o
if(a===t.K)return A.xi
if(A.co(a))return A.xm
s=a.w
if(s===6)return A.x6
if(s===1)return A.rZ
if(s===7)return A.xd
r=A.xt(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.co)){a.f="$i"+q
if(q==="w")return A.xg
if(a===t.B)return A.xf
return A.xl}}else if(s===10){p=A.yc(a.x,a.y)
o=p==null?A.rZ:p
return o==null?A.oc(o):o}return A.x4},
xt(a){if(a.w===8){if(a===t.S)return A.a1
if(a===t.i||a===t.H)return A.xh
if(a===t.N)return A.xk
if(a===t.y)return A.pH}return null},
x8(a){var s=this,r=A.x3
if(A.co(s))r=A.wT
else if(s===t.K)r=A.oc
else if(A.cT(s)){r=A.x5
if(s===t.I)r=A.o
else if(s===t.T)r=A.C
else if(s===t.fQ)r=A.pC
else if(s===t.e6)r=A.rR
else if(s===t.cD)r=A.wQ
else if(s===t.an)r=A.wS}else if(s===t.S)r=A.e
else if(s===t.N)r=A.f
else if(s===t.y)r=A.fd
else if(s===t.H)r=A.pD
else if(s===t.i)r=A.fe
else if(s===t.B)r=A.wR
s.a=r
return s.a(a)},
x4(a){var s=this
if(a==null)return A.cT(s)
return A.yu(v.typeUniverse,A.ys(a,s),s)},
x6(a){if(a==null)return!0
return this.x.b(a)},
xl(a){var s,r=this
if(a==null)return A.cT(r)
s=r.f
if(a instanceof A.L)return!!a[s]
return!!J.ba(a)[s]},
xg(a){var s,r=this
if(a==null)return A.cT(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.L)return!!a[s]
return!!J.ba(a)[s]},
xf(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.L)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
rY(a){if(typeof a=="object"){if(a instanceof A.L)return t.B.b(a)
return!0}if(typeof a=="function")return!0
return!1},
x3(a){var s=this
if(a==null){if(A.cT(s))return a}else if(s.b(a))return a
throw A.aD(A.rU(a,s),new Error())},
x5(a){var s=this
if(a==null||s.b(a))return a
throw A.aD(A.rU(a,s),new Error())},
rU(a,b){return new A.eb("TypeError: "+A.rE(a,A.aX(b,null)))},
rE(a,b){return A.c0(a)+": type '"+A.aX(A.pI(a),null)+"' is not a subtype of type '"+b+"'"},
b0(a,b){return new A.eb("TypeError: "+A.rE(a,b))},
xd(a){var s=this
return s.x.b(a)||A.pi(v.typeUniverse,s).b(a)},
xi(a){return a!=null},
oc(a){if(a!=null)return a
throw A.aD(A.b0(a,"Object"),new Error())},
xm(a){return!0},
wT(a){return a},
rZ(a){return!1},
pH(a){return!0===a||!1===a},
fd(a){if(!0===a)return!0
if(!1===a)return!1
throw A.aD(A.b0(a,"bool"),new Error())},
pC(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.aD(A.b0(a,"bool?"),new Error())},
fe(a){if(typeof a=="number")return a
throw A.aD(A.b0(a,"double"),new Error())},
wQ(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aD(A.b0(a,"double?"),new Error())},
a1(a){return typeof a=="number"&&Math.floor(a)===a},
e(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.aD(A.b0(a,"int"),new Error())},
o(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.aD(A.b0(a,"int?"),new Error())},
xh(a){return typeof a=="number"},
pD(a){if(typeof a=="number")return a
throw A.aD(A.b0(a,"num"),new Error())},
rR(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aD(A.b0(a,"num?"),new Error())},
xk(a){return typeof a=="string"},
f(a){if(typeof a=="string")return a
throw A.aD(A.b0(a,"String"),new Error())},
C(a){if(typeof a=="string")return a
if(a==null)return a
throw A.aD(A.b0(a,"String?"),new Error())},
wR(a){if(A.rY(a))return a
throw A.aD(A.b0(a,"JSObject"),new Error())},
wS(a){if(a==null)return a
if(A.rY(a))return a
throw A.aD(A.b0(a,"JSObject?"),new Error())},
t_(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aX(a[q],b)
return s},
xs(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.t_(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aX(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
rV(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.b([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.n(a4,"T"+(r+q))
for(p=t.R,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.j(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aX(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aX(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aX(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aX(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aX(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aX(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aX(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aX(a.x,b)+">"
if(l===8){p=A.xz(a.x)
o=a.y
return o.length>0?p+("<"+A.t_(o,b)+">"):p}if(l===10)return A.xs(a,b)
if(l===11)return A.rV(a,b,null)
if(l===12)return A.rV(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.j(b,n)
return b[n]}return"?"},
xz(a){var s=A.tc(a)
if(s!=null)return s
return"minified:"+a},
wP(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
wO(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.mk(a,b,!1)
else if(typeof m=="number"){s=m
r=A.ee(a,5,"#")
q=A.mn(s)
for(p=0;p<s;++p)q[p]=r
o=A.ed(a,b,q)
n[b]=o
return o}else return m},
wN(a,b){return A.rP(a.tR,b)},
wM(a,b){return A.rP(a.eT,b)},
mk(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.rN(a,null,b,!1)
r.set(b,s)
return s},
ef(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.rN(a,b,c,!0)
q.set(c,r)
return r},
rO(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.pA(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
rN(a,b,c,d){return A.wE(A.wy(a,b,c,d))},
bS(a,b){b.a=A.x8
b.b=A.x9
return b},
ee(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.b5(null,null)
s.w=b
s.as=c
r=A.bS(a,s)
a.eC.set(c,r)
return r},
rL(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.wK(a,b,r,c)
a.eC.set(r,s)
return s},
wK(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.co(b))if(!(b===t.a||b===t.u))if(s!==6)r=s===7&&A.cT(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.b5(null,null)
q.w=6
q.x=b
q.as=c
return A.bS(a,q)},
rK(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.wI(a,b,r,c)
a.eC.set(r,s)
return s},
wI(a,b,c,d){var s,r
if(d){s=b.w
if(A.co(b)||b===t.K)return b
else if(s===1)return A.ed(a,"qC",[b])
else if(b===t.a||b===t.u)return t.eH}r=new A.b5(null,null)
r.w=7
r.x=b
r.as=c
return A.bS(a,r)},
wL(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.b5(null,null)
s.w=13
s.x=b
s.as=q
r=A.bS(a,s)
a.eC.set(q,r)
return r},
ec(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
wH(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
ed(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.ec(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.b5(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bS(a,r)
a.eC.set(p,q)
return q},
pA(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.ec(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.b5(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bS(a,o)
a.eC.set(q,n)
return n},
rM(a,b,c){var s,r,q="+"+(b+"("+A.ec(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.b5(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bS(a,s)
a.eC.set(q,r)
return r},
rJ(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.ec(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.ec(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.wH(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b5(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bS(a,p)
a.eC.set(r,o)
return o},
pB(a,b,c,d){var s,r=b.as+("<"+A.ec(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.wJ(a,b,c,r,d)
a.eC.set(r,s)
return s},
wJ(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.mn(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cm(a,b,r,0)
m=A.cQ(a,c,r,0)
return A.pB(a,n,m,c!==m)}}l=new A.b5(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bS(a,l)},
wy(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
wE(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.wA(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.rG(a,r,l,k,!1)
else if(q===46)r=A.rG(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cj(a.u,a.e,k.pop()))
break
case 94:k.push(A.wL(a.u,k.pop()))
break
case 35:k.push(A.ee(a.u,5,"#"))
break
case 64:k.push(A.ee(a.u,2,"@"))
break
case 126:k.push(A.ee(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.wC(a,k)
break
case 38:A.wB(a,k)
break
case 63:p=a.u
k.push(A.rL(p,A.cj(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.rK(p,A.cj(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.wz(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.rH(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.wF(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.cj(a.u,a.e,m)},
wA(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
rG(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.wP(s,o.x)[p]
if(n==null)A.ab('No "'+p+'" in "'+A.vJ(o)+'"')
d.push(A.ef(s,o,n))}else d.push(p)
return m},
wC(a,b){var s,r=a.u,q=A.rF(a,b),p=b.pop()
if(typeof p=="string")b.push(A.ed(r,p,q))
else{s=A.cj(r,a.e,p)
switch(s.w){case 11:b.push(A.pB(r,s,q,a.n))
break
default:b.push(A.pA(r,s,q))
break}}},
wz(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.rF(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cj(p,a.e,o)
q=new A.f8()
q.a=s
q.b=n
q.c=m
b.push(A.rJ(p,r,q))
return
case-4:b.push(A.rM(p,b.pop(),s))
return
default:throw A.z(A.en("Unexpected state under `()`: "+A.i(o)))}},
wB(a,b){var s=b.pop()
if(0===s){b.push(A.ee(a.u,1,"0&"))
return}if(1===s){b.push(A.ee(a.u,4,"1&"))
return}throw A.z(A.en("Unexpected extended operation "+A.i(s)))},
rF(a,b){var s=b.splice(a.p)
A.rH(a.u,a.e,s)
a.p=b.pop()
return s},
cj(a,b,c){if(typeof c=="string")return A.ed(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.wD(a,b,c)}else return c},
rH(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cj(a,b,c[s])},
wF(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cj(a,b,c[s])},
wD(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.z(A.en("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.z(A.en("Bad index "+c+" for "+b.t(0)))},
yu(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.am(a,b,null,c,null)
r.set(c,s)}return s},
am(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.co(d))return!0
s=b.w
if(s===4)return!0
if(A.co(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.am(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.u){if(q===7)return A.am(a,b,c,d.x,e)
return d===p||d===t.u||q===6}if(d===t.K){if(s===7)return A.am(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.am(a,b.x,c,d,e))return!1
return A.am(a,A.pi(a,b),c,d,e)}if(s===6)return A.am(a,p,c,d,e)&&A.am(a,b.x,c,d,e)
if(q===7){if(A.am(a,b,c,d.x,e))return!0
return A.am(a,b,c,A.pi(a,d),e)}if(q===6)return A.am(a,b,c,p,e)||A.am(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t._)return!0
o=s===10
if(o&&d===t.fl)return!0
if(q===12){if(b===t.cj)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.am(a,j,c,i,e)||!A.am(a,i,e,j,c))return!1}return A.rX(a,b.x,c,d.x,e)}if(q===11){if(b===t.cj)return!0
if(p)return!1
return A.rX(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.xe(a,b,c,d,e)}if(o&&q===10)return A.xj(a,b,c,d,e)
return!1},
rX(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.am(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.am(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.am(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.am(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.am(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
xe(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.ef(a,b,r[o])
return A.rQ(a,p,null,c,d.y,e)}return A.rQ(a,b.y,null,c,d.y,e)},
rQ(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.am(a,b[s],d,e[s],f))return!1
return!0},
xj(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.am(a,r[s],c,q[s],e))return!1
return!0},
cT(a){var s=a.w,r=!0
if(!(a===t.a||a===t.u))if(!A.co(a))if(s!==6)r=s===7&&A.cT(a.x)
return r},
co(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.R},
rP(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
mn(a){return a>0?new Array(a):v.typeUniverse.sEA},
b5:function b5(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
f8:function f8(){this.c=this.b=this.a=null},
mj:function mj(a){this.a=a},
f7:function f7(){},
eb:function eb(a){this.a=a},
rI(a,b,c){return 0},
cl:function cl(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bR:function bR(a,b){this.a=a
this.$ti=b},
aO(a,b){return new A.aN(a.i("@<0>").O(b).i("aN<1,2>"))},
p(a,b,c){return b.i("@<0>").O(c).i("qX<1,2>").a(A.yg(a,new A.aN(b.i("@<0>").O(c).i("aN<1,2>"))))},
K(a,b){return new A.aN(a.i("@<0>").O(b).i("aN<1,2>"))},
qZ(a){return new A.b8(a.i("b8<0>"))},
eG(a){return new A.b8(a.i("b8<0>"))},
vi(a,b){return b.i("qY<0>").a(A.yh(a,new A.b8(b.i("b8<0>"))))},
pz(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
wx(a,b,c){var s=new A.ci(a,b,c.i("ci<0>"))
s.c=a.e
return s},
af(a,b){var s=J.a3(a)
if(s.j())return s.gm()
return null},
d4(a,b){var s,r,q
if(t.U.b(a)){s=J.Q(a)
if(s.gF(a))return null
return s.gac(a)}r=J.a3(a)
if(!r.j())return null
do q=r.gm()
while(r.j())
return q},
bH(a,b,c){var s=A.aO(b,c)
s.B(0,a)
return s},
pa(a,b){var s=A.qZ(b)
s.B(0,a)
return s},
pb(a){var s,r
if(A.pM(a))return"{...}"
s=new A.cc("")
try{r={}
B.a.n($.aY,a)
s.a+="{"
r.a=!0
a.U(0,new A.jY(r,s))
s.a+="}"}finally{if(0>=$.aY.length)return A.j($.aY,-1)
$.aY.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
b8:function b8(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fa:function fa(a){this.a=a
this.c=this.b=null},
ci:function ci(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
h:function h(){},
a_:function a_(){},
jX:function jX(a){this.a=a},
jY:function jY(a,b){this.a=a
this.b=b},
dE:function dE(a,b){this.a=a
this.$ti=b},
dF:function dF(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
eg:function eg(){},
c6:function c6(){},
cf:function cf(a,b){this.a=a
this.$ti=b},
bK:function bK(){},
ea:function ea(){},
cN:function cN(){},
xr(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.te(r)
q=A.ev(String(s),null)
throw A.z(q)}q=A.oe(p)
return q},
oe(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dD(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.oe(a[s])
return a},
qV(a,b,c){return new A.da(a,b)},
x_(a){return a.au()},
wv(a,b){return new A.me(a,[],A.yb())},
ww(a,b,c){var s,r=new A.cc(""),q=A.wv(r,b)
q.aM(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dD:function dD(a,b){this.a=a
this.b=b
this.c=null},
md:function md(a){this.a=a},
f9:function f9(a){this.a=a},
es:function es(){},
eu:function eu(){},
da:function da(a,b){this.a=a
this.b=b},
eF:function eF(a,b){this.a=a
this.b=b},
jM:function jM(){},
jO:function jO(a){this.b=a},
jN:function jN(a){this.a=a},
mf:function mf(){},
mg:function mg(a,b){this.a=a
this.b=b},
me:function me(a,b,c){this.c=a
this.a=b
this.b=c},
lM:function lM(){},
mm:function mm(a){this.b=0
this.c=a},
aW(a,b){var s,r=b.length
for(;;){if(a>0){s=a-1
if(!(s<r))return A.j(b,s)
s=b[s]===0}else s=!1
if(!s)break;--a}return a},
px(a,b,c,d){var s,r,q,p=new Uint16Array(d),o=c-b
for(s=a.length,r=0;r<o;++r){q=b+r
if(!(q>=0&&q<s))return A.j(a,q)
q=a[q]
if(!(r<d))return A.j(p,r)
p[r]=q}return p},
f5(a){var s
if(a===0)return $.bi()
if(a===1)return $.cU()
if(a===2)return $.pT()
if(Math.abs(a)<4294967296)return A.f4(B.c.aB(a))
s=A.wr(a)
return s},
f4(a){var s,r,q,p,o=a<0
if(o){if(a===-9223372036854776e3){s=new Uint16Array(4)
s[3]=32768
r=A.aW(4,s)
return new A.ak(r!==0,s,r)}a=-a}if(a<65536){s=new Uint16Array(1)
s[0]=a
r=A.aW(1,s)
return new A.ak(r===0?!1:o,s,r)}if(a<=4294967295){s=new Uint16Array(2)
s[0]=a&65535
s[1]=B.c.a3(a,16)
r=A.aW(2,s)
return new A.ak(r===0?!1:o,s,r)}r=B.c.q(B.c.ga4(a)-1,16)+1
s=new Uint16Array(r)
for(q=0;a!==0;q=p){p=q+1
if(!(q<r))return A.j(s,q)
s[q]=a&65535
a=B.c.q(a,65536)}r=A.aW(r,s)
return new A.ak(r===0?!1:o,s,r)},
wr(a){var s,r,q,p,o,n,m,l
if(isNaN(a)||a==1/0||a==-1/0)throw A.z(A.cW("Value must be finite: "+a))
s=a<0
if(s)a=-a
a=Math.floor(a)
if(a===0)return $.bi()
r=$.tu()
for(q=r.$flags|0,p=0;p<8;++p){q&2&&A.R(r)
if(!(p<8))return A.j(r,p)
r[p]=0}q=J.tz(B.k.gcl(r))
q.$flags&2&&A.R(q,13)
q.setFloat64(0,a,!0)
o=(r[7]<<4>>>0)+(r[6]>>>4)-1075
n=new Uint16Array(4)
n[0]=(r[1]<<8>>>0)+r[0]
n[1]=(r[3]<<8>>>0)+r[2]
n[2]=(r[5]<<8>>>0)+r[4]
n[3]=r[6]&15|16
m=new A.ak(!1,n,4)
if(o<0)l=m.ag(0,-o)
else l=o>0?m.a1(0,o):m
if(s)return l.a6(0)
return l},
py(a,b,c,d){var s,r,q,p,o
if(b===0)return 0
if(c===0&&d===a)return b
for(s=b-1,r=a.length,q=d.$flags|0;s>=0;--s){p=s+c
if(!(s<r))return A.j(a,s)
o=a[s]
q&2&&A.R(d)
if(!(p>=0&&p<d.length))return A.j(d,p)
d[p]=o}for(s=c-1;s>=0;--s){q&2&&A.R(d)
if(!(s<d.length))return A.j(d,s)
d[s]=0}return b+c},
rC(a,b,c,d){var s,r,q,p,o,n,m,l=B.c.q(c,16),k=B.c.E(c,16),j=16-k,i=B.c.a1(1,j)-1
for(s=b-1,r=a.length,q=d.$flags|0,p=0;s>=0;--s){if(!(s<r))return A.j(a,s)
o=a[s]
n=s+l+1
m=B.c.ag(o,j)
q&2&&A.R(d)
if(!(n>=0&&n<d.length))return A.j(d,n)
d[n]=(m|p)>>>0
p=B.c.a1((o&i)>>>0,k)}q&2&&A.R(d)
if(!(l>=0&&l<d.length))return A.j(d,l)
d[l]=p},
rx(a,b,c,d){var s,r,q,p=B.c.q(c,16)
if(B.c.E(c,16)===0)return A.py(a,b,p,d)
s=b+p+1
A.rC(a,b,c,d)
for(r=d.$flags|0,q=p;--q,q>=0;){r&2&&A.R(d)
if(!(q<d.length))return A.j(d,q)
d[q]=0}r=s-1
if(!(r>=0&&r<d.length))return A.j(d,r)
if(d[r]===0)s=r
return s},
wu(a,b,c,d){var s,r,q,p,o,n,m=B.c.q(c,16),l=B.c.E(c,16),k=16-l,j=B.c.a1(1,l)-1,i=a.length
if(!(m>=0&&m<i))return A.j(a,m)
s=B.c.ag(a[m],l)
r=b-m-1
for(q=d.$flags|0,p=0;p<r;++p){o=p+m+1
if(!(o<i))return A.j(a,o)
n=a[o]
o=B.c.a1((n&j)>>>0,k)
q&2&&A.R(d)
if(!(p<d.length))return A.j(d,p)
d[p]=(o|s)>>>0
s=B.c.ag(n,l)}q&2&&A.R(d)
if(!(r>=0&&r<d.length))return A.j(d,r)
d[r]=s},
m5(a,b,c,d){var s,r,q,p,o=b-d
if(o===0)for(s=b-1,r=a.length,q=c.length;s>=0;--s){if(!(s<r))return A.j(a,s)
p=a[s]
if(!(s<q))return A.j(c,s)
o=p-c[s]
if(o!==0)return o}return o},
ws(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.j(a,o)
n=a[o]
if(!(o<r))return A.j(c,o)
p+=n+c[o]
q&2&&A.R(e)
if(!(o<e.length))return A.j(e,o)
e[o]=p&65535
p=B.c.a3(p,16)}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.j(a,o)
p+=a[o]
q&2&&A.R(e)
if(!(o<e.length))return A.j(e,o)
e[o]=p&65535
p=B.c.a3(p,16)}q&2&&A.R(e)
if(!(b>=0&&b<e.length))return A.j(e,b)
e[b]=p},
f6(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.j(a,o)
n=a[o]
if(!(o<r))return A.j(c,o)
p+=n-c[o]
q&2&&A.R(e)
if(!(o<e.length))return A.j(e,o)
e[o]=p&65535
p=0-(B.c.a3(p,16)&1)}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.j(a,o)
p+=a[o]
q&2&&A.R(e)
if(!(o<e.length))return A.j(e,o)
e[o]=p&65535
p=0-(B.c.a3(p,16)&1)}},
rD(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k
if(a===0)return
for(s=b.length,r=d.length,q=d.$flags|0,p=0;--f,f>=0;e=l,c=o){o=c+1
if(!(c<s))return A.j(b,c)
n=b[c]
if(!(e>=0&&e<r))return A.j(d,e)
m=a*n+d[e]+p
l=e+1
q&2&&A.R(d)
d[e]=m&65535
p=B.c.q(m,65536)}for(;p!==0;e=l){if(!(e>=0&&e<r))return A.j(d,e)
k=d[e]+p
l=e+1
q&2&&A.R(d)
d[e]=k&65535
p=B.c.q(k,65536)}},
wt(a,b,c){var s,r,q,p=b.length
if(!(c>=0&&c<p))return A.j(b,c)
s=b[c]
if(s===a)return 65535
r=c-1
if(!(r>=0&&r<p))return A.j(b,r)
q=B.c.Y((s<<16|b[r])>>>0,a)
if(q>65535)return 65535
return q},
xy(a){var s=new A.aN(t.cV)
a.U(0,new A.oq(s))
return s},
bb(a){var s=A.vv(a,null)
if(s!=null)return s
throw A.z(A.ev(a,null))},
b4(a,b,c,d){var s,r=c?J.p6(a,d):J.qS(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
dd(a,b,c){var s,r=A.b([],c.i("J<0>"))
for(s=J.a3(a);s.j();)B.a.n(r,c.a(s.gm()))
if(b)return r
r.$flags=1
return r},
Y(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("J<0>"))
s=A.b([],b.i("J<0>"))
for(r=J.a3(a);r.j();)B.a.n(s,r.gm())
return s},
w7(a){var s
A.aP(0,"start")
s=A.w8(a,0,null)
return s},
w8(a,b,c){var s=a.length
if(b>=s)return""
return A.vw(a,b,s)},
aQ(a,b){return new A.c3(a,A.qU(a,!1,b,!1,!1,""))},
pp(a,b,c){var s=J.a3(b)
if(!s.j())return a
if(c.length===0){do a+=A.i(s.gm())
while(s.j())}else{a+=A.i(s.gm())
while(s.j())a=a+c+A.i(s.gm())}return a},
r1(a,b){return new A.eJ(a,b.gcB(),b.gcF(),b.gcE())},
qs(a,b){var s="microsecond"
if(b<0||b>999)throw A.z(A.ai(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.z(A.ai(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.z(A.bB(b,s,"Time including microseconds is outside valid range"))
return a},
uy(a,b,c,d,e,f,g,h,i){var s=A.vx(a,b,c,d,e,f,g,h,i)
if(s==null)return null
return new A.bj(A.qs(s,h),h,i)},
A(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=$.tg().ct(a)
if(c!=null){s=new A.hx()
r=c.b
if(1>=r.length)return A.j(r,1)
q=r[1]
q.toString
p=A.bb(q)
if(2>=r.length)return A.j(r,2)
q=r[2]
q.toString
o=A.bb(q)
if(3>=r.length)return A.j(r,3)
q=r[3]
q.toString
n=A.bb(q)
if(4>=r.length)return A.j(r,4)
m=s.$1(r[4])
if(5>=r.length)return A.j(r,5)
l=s.$1(r[5])
if(6>=r.length)return A.j(r,6)
k=s.$1(r[6])
if(7>=r.length)return A.j(r,7)
j=new A.hy().$1(r[7])
i=B.c.q(j,1000)
q=r.length
if(8>=q)return A.j(r,8)
h=r[8]!=null
if(h){if(9>=q)return A.j(r,9)
g=r[9]
if(g!=null){f=g==="-"?-1:1
if(10>=q)return A.j(r,10)
q=r[10]
q.toString
e=A.bb(q)
if(11>=r.length)return A.j(r,11)
l-=f*(s.$1(r[11])+60*e)}}d=A.uy(p,o,n,m,l,k,i,j%1000,h)
if(d==null)throw A.z(A.ev("Time out of range",a))
return d}else throw A.z(A.ev("Invalid date format",a))},
qr(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
uz(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
hw(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bk(a){if(a>=10)return""+a
return"0"+a},
qt(a,b,c){return new A.c_(b+1000*c+864e8*a)},
c0(a){if(typeof a=="number"||A.pH(a)||a==null)return J.bA(a)
if(typeof a=="string")return JSON.stringify(a)
return A.r8(a)},
en(a){return new A.em(a)},
cW(a){return new A.bd(!1,null,null,a)},
bB(a,b,c){return new A.bd(!0,a,b,c)},
cq(a,b,c){return a},
rb(a,b){return new A.dm(null,null,!0,a,b,"Value not in range")},
ai(a,b,c,d,e){return new A.dm(b,c,!0,a,d,"Invalid value")},
rc(a,b,c,d){if(a<b||a>c)throw A.z(A.ai(a,b,c,d,null))
return a},
eU(a,b,c){if(0>a||a>c)throw A.z(A.ai(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.z(A.ai(b,a,c,"end",null))
return b}return c},
aP(a,b){if(a<0)throw A.z(A.ai(a,0,null,b,null))
return a},
jI(a,b,c,d){return new A.ey(b,!0,a,d,"Index out of range")},
b7(a){return new A.dw(a)},
ru(a){return new A.f1(a)},
eZ(a){return new A.cC(a)},
ac(a){return new A.et(a)},
ev(a,b){return new A.hZ(a,b)},
va(a,b,c){var s,r
if(A.pM(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.n($.aY,a)
try{A.xn(a,s)}finally{if(0>=$.aY.length)return A.j($.aY,-1)
$.aY.pop()}r=A.pp(b,t.V.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
p5(a,b,c){var s,r
if(A.pM(a))return b+"..."+c
s=new A.cc(b)
B.a.n($.aY,a)
try{r=s
r.a=A.pp(r.a,a,", ")}finally{if(0>=$.aY.length)return A.j($.aY,-1)
$.aY.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
xn(a,b){var s,r,q,p,o,n,m,l=a.gp(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.j())return
s=A.i(l.gm())
B.a.n(b,s)
k+=s.length+2;++j}if(!l.j()){if(j<=5)return
if(0>=b.length)return A.j(b,-1)
r=b.pop()
if(0>=b.length)return A.j(b,-1)
q=b.pop()}else{p=l.gm();++j
if(!l.j()){if(j<=4){B.a.n(b,A.i(p))
return}r=A.i(p)
if(0>=b.length)return A.j(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gm();++j
for(;l.j();p=o,o=n){n=l.gm();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.j(b,-1)
k-=b.pop().length+2;--j}B.a.n(b,"...")
return}}q=A.i(p)
r=A.i(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.j(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.n(b,m)
B.a.n(b,q)
B.a.n(b,r)},
r_(a,b,c,d,e){return new A.bD(a,b.i("@<0>").O(c).O(d).O(e).i("bD<1,2,3,4>"))},
kk(a,b,c,d){var s
if(B.m===c){s=B.c.gN(a)
b=J.bc(b)
return A.lu(A.bt(A.bt($.fj(),s),b))}if(B.m===d){s=B.c.gN(a)
b=J.bc(b)
c=J.bc(c)
return A.lu(A.bt(A.bt(A.bt($.fj(),s),b),c))}s=B.c.gN(a)
b=J.bc(b)
c=J.bc(c)
d=J.bc(d)
d=A.lu(A.bt(A.bt(A.bt(A.bt($.fj(),s),b),c),d))
return d},
vn(a){var s,r,q=$.fj()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.F)(a),++r)q=A.bt(q,J.bc(a[r]))
return A.lu(q)},
ak:function ak(a,b,c){this.a=a
this.b=b
this.c=c},
m6:function m6(){},
m7:function m7(){},
oq:function oq(a){this.a=a},
ki:function ki(a,b){this.a=a
this.b=b},
bj:function bj(a,b,c){this.a=a
this.b=b
this.c=c},
hx:function hx(){},
hy:function hy(){},
c_:function c_(a){this.a=a},
ma:function ma(){},
a6:function a6(){},
em:function em(a){this.a=a},
du:function du(){},
bd:function bd(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dm:function dm(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
ey:function ey(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
eJ:function eJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dw:function dw(a){this.a=a},
f1:function f1(a){this.a=a},
cC:function cC(a){this.a=a},
et:function et(a){this.a=a},
eK:function eK(){},
dr:function dr(){},
mb:function mb(a){this.a=a},
hZ:function hZ(a,b){this.a=a
this.b=b},
eA:function eA(){},
q:function q(){},
V:function V(a,b,c){this.a=a
this.b=b
this.$ti=c},
c8:function c8(){},
L:function L(){},
cc:function cc(a){this.a=a},
cP(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
pX(b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="name",a8="parties",a9=A.f(b4.h(0,"today")),b0=A.T(a9,b5),b1=t.X,b2=A.b([],b1),b3=A.b([],b1)
for(b1=A.cP(b4.h(0,"items")),s=b1.$ti,b1=new A.k(b1,b1.gk(0),s.i("k<h.E>")),r=a9+"T00:00:00Z",q=t.N,p=t.z,o=t.t,s=s.i("h.E");b1.j();){n=b1.d
if(n==null)n=s.a(n)
m=A.o(n.h(0,"use_per_day"))
if(m==null)m=0
l=A.e(n.h(0,"in_store"))
k=A.o(n.h(0,"price_p"))
if(!J.n(n.h(0,"kind"),"feed")||m<=0)continue
j=A.qi(b5,l,A.o(n.h(0,"pack")),m)
i=j.a
if(i===0)continue
if(k==null)h=null
else{g=A.b([i,k],o)
f=A.b([1000],o)
h=A.D(A.m(g),A.m(f))}if(m>0)g=B.c.Y(l>0?l:0,m)
else g=null
g.toString
e=B.e.v(A.A(r).I(864e8*g).H(),0,10)
B.a.n(b3,A.p(["item_id",n.h(0,"id"),"name",n.h(0,a7),"buy",i,"packs",j.b,"cost_p",h,"on",e],q,p))
if(h!=null){i=A.i(n.h(0,a7))+" \u0995\u09c7\u09a8\u09be"
n="Buy "+A.i(n.h(0,a7))
if($.a)n=i
B.a.n(b2,A.p(["on",e,"p",-h,"what",n],q,p))}}for(b1=A.pn(b4,"loan"),s=b1.$ti,b1=new A.k(b1,b1.gk(0),s.i("k<h.E>")),r=t.P,n=t.g,s=s.i("h.E");b1.j();){i=b1.d
if(i==null)i=s.a(i)
if(!J.n(i.h(0,"open"),!0))continue
d=A.e(i.h(0,"paid_p"))+A.e(i.h(0,"interest_p"))
g=n.a(b4.h(0,a8))
g=J.I(g==null?B.h:g,r)
f=g.$ti
f=A.af(new A.B(g,f.i("t(h.E)").a(new A.fn(i)),f.i("B<h.E>")),r)
c=f==null?null:J.H(f,a7)
i=n.a(i.h(0,"dues"))
i=A.Y(J.I(i==null?B.h:i,r),r)
B.a.K(i,new A.fo())
g=i.length
b=0
for(;b<i.length;i.length===g||(0,A.F)(i),++b){a=i[b]
a0=A.e(a.h(0,"p"))
e=A.f(a.h(0,"on"))
f=d>=a0
a1=f?0:a0-d
d=f?d-a0:0
if(a1!==0){if(e===b0)f=0
else f=e<b0?-1:1
f=f>0}else f=!0
if(f)continue
if(e===a9)f=0
else f=e<a9?-1:1
f=f<0?a9:e
a2="\u0995\u09bf\u09b8\u09cd\u09a4\u09bf, "+A.i(c)
a3="Instalment, "+A.i(c)
a2=$.a?a2:a3
B.a.n(b2,A.p(["on",f,"p",-a1,"what",a2],q,p))}}for(b1=A.cP(b4.h(0,"plans")),s=b1.$ti,b1=new A.k(b1,b1.gk(0),s.i("k<h.E>")),s=s.i("h.E");b1.j();){r=b1.d
if(r==null)r=s.a(r)
e=A.f(r.h(0,"place_on"))
h=A.o(r.h(0,"cost_p"))
if(h!=null){if(e===b0)n=0
else n=e<b0?-1:1
n=n>0}else n=!0
if(n)continue
if(e===a9)n=0
else n=e<a9?-1:1
n=n<0?a9:e
r=r.h(0,"title")
if(r==null)r=$.a?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09cd\u09af\u09be\u099a":"New batch"
B.a.n(b2,A.p(["on",n,"p",-h,"what",A.i(r)],q,p))}B.a.K(b2,new A.fp())
a4=b4.h(0,"purses")
if(t.f.b(a4)){b1=a4.gaa()
s=t.S
b1=b1.ap(b1,s)
a5=b1.D(b1,0,new A.fq(),s)}else a5=0
b1=A.b([],t.e)
for(s=b2.length,b=0;b<b2.length;b2.length===s||(0,A.F)(b2),++b){a6=b2[b]
b1.push(new A.bO(A.f(a6.h(0,"on")),A.e(a6.h(0,"p"))))}b1=A.q7(a5,b1).a
s=b1[0]
r=b1[2]
n=b1[1]
b1=b1[3]
i=A.b([],o)
for(g=A.cP(b4.h(0,a8)),f=g.$ti,g=new A.k(g,g.gk(0),f.i("k<h.E>")),f=f.i("h.E");g.j();){a2=g.d
a2=A.o((a2==null?f.a(a2):a2).h(0,"we_owe_p"))
i.push(a2==null?0:a2)}g=t.S
i=B.a.D(i,0,new A.fr(),g)
o=A.b([],o)
for(f=A.cP(b4.h(0,a8)),a2=f.$ti,f=new A.k(f,f.gk(0),a2.i("k<h.E>")),a2=a2.i("h.E");f.j();){a3=f.d
a3=A.o((a3==null?a2.a(a3):a3).h(0,"owes_us_p"))
o.push(a3==null?0:a3)}return A.p(["days",b5,"cash_p",a5,"end_p",s,"low_p",r,"low_on",n,"short_on",b1,"moves",b2,"needs",b3,"we_owe_p",i,"owes_us_p",B.a.D(o,0,new A.fs(),g)],q,p)},
vq(a,b,c){var s,r="state"
switch(c){case"milking":s=J.n(b.h(0,r),"milking")
break
case"dry":s=J.n(b.h(0,r),"dry")
break
case"calf":s=J.n(b.h(0,r),"calf")
break
case"bull":s=J.n(b.h(0,r),"bull")&&b.h(0,"lot")==null
break
case"fattening":s=b.h(0,"lot")!=null
break
default:s=J.n(b.h(0,"sex"),"f")&&b.h(0,"calved_on")==null&&B.hX.A(0,b.h(0,r))
break}return s},
vr(a,b){var s,r,q,p=A.b([],t.X)
for(s=A.cP(a.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(A.vq(a,q,A.f(b.h(0,"for"))))p.push(new A.kn(q,a,b).$0())}return p},
uA(a,b){var s,r,q,p,o,n,m,l,k,j,i="on",h=t.e,g=A.b([],h)
for(s=A.cP(a.h(0,"lines")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
g.push(new A.bO(A.f(q.h(0,i)),A.e(q.h(0,"p"))))}B.a.K(g,new A.hz())
p=A.T(B.a.gC(g).a,-3)
o=A.T(B.a.gac(g).a,3)
s=A.b([],h)
for(r=b.$ti,q=new A.k(b,b.gk(0),r.i("k<h.E>")),r=r.i("h.E");q.j();){n=q.d
if(n==null)n=r.a(n)
m=!1
if(J.n(n.h(0,"account"),"payable")){l=A.f(n.h(0,i))
if(l===p)l=0
else l=l<p?-1:1
if(l>=0){m=A.f(n.h(0,i))
if(m===o)m=0
else m=m<o?-1:1
m=m<=0}}if(m)s.push(new A.bO(A.f(n.h(0,i)),-A.e(n.h(0,"p"))))}r=A.qg(s,g,3).a
q=r[3].length
n=A.b([],h)
for(m=r[1],l=m.length,k=0;k<m.length;m.length===l||(0,A.F)(m),++k){j=m[k]
if(!(j>=0&&j<s.length))return A.j(s,j)
n.push(s[j])}h=A.b([],h)
for(s=r[2],m=s.length,k=0;k<s.length;s.length===m||(0,A.F)(s),++k){j=s[k]
if(!(j>=0&&j<g.length))return A.j(g,j)
h.push(g[j])}return new A.dZ([r[0],n,h,q])},
fn:function fn(a){this.a=a},
fo:function fo(){},
fp:function fp(){},
fq:function fq(){},
fr:function fr(){},
fs:function fs(){},
kn:function kn(a,b,c){this.a=a
this.b=b
this.c=c},
km:function km(){},
hz:function hz(){},
bz(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
vo(a){var s
switch(a){case"lay_x10":s=$.a?"\u09e7\u09e6\u09e6 \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7 \u09a6\u09bf\u09a8\u09c7 \u09a1\u09bf\u09ae":"Eggs a day from 100 hens"
break
case"milk_ml":s=$.a?"\u098f\u0995 \u0997\u09be\u09ad\u09c0\u09b0 \u09a6\u09bf\u09a8\u09c7 \u09a6\u09c1\u09a7":"Milk of one cow in a day"
break
default:s=A.eV(a)
break}return s},
r2(a,b){var s
switch(a){case"lay_x10":s=A.U(b,1,null)
break
case"milk_ml":s=A.at(b)
break
default:s=A.ca(a,b)
break}return s},
vp(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.b([],t.X)
for(s=a.$ti,r=new A.k(a,a.gk(0),s.i("k<h.E>")),q=t.N,p=t.z,s=s.i("h.E");r.j();){o=r.d
if(o==null)o=s.a(o)
n=A.f(o.h(0,"figure"))
m=A.e(o.h(0,"own"))
l=A.e(o.h(0,"others"))
k=A.p9(A.f(o.h(0,"kind")))
o=A.jV(A.f(o.h(0,"kind")))
j=A.vo(n)
i=A.r2(n,m)
h=A.r2(n,l)
g.push(A.p(["icon",k,"kind",o,"title",j,"own",i,"others",h,"better",m===l?null:m<l===B.hS.A(0,n)],q,p))}return g},
tO(a){var s,r="see.money",q=A.b([],t.s)
if(A.bW(a,r)){s=A.bz(a.h(0,"past"))
s=!s.gF(s)}else s=!1
if(s)q.push($.a?"\u0997\u09a4 \u09ac\u09cd\u09af\u09be\u099a\u09c7 \u09b2\u09be\u09ad \u0995\u09ae \u0995\u09c7\u09a8?":"Why did the last batch earn less?")
if(A.bX(a).length!==0)q.push($.a?"\u09ed \u09a6\u09bf\u09a8\u09c7 \u0995\u09a4 \u09ae\u09b0\u09c7\u099b\u09c7?":"How many died in 7 days?")
s=A.bz(a.h(0,"items"))
if(s.V(s,new A.fI()))q.push($.a?"\u0996\u09be\u09a6\u09cd\u09af \u0995\u09a4 \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7?":"How long will the feed last?")
s=A.bz(a.h(0,"milk_days"))
if(!s.gF(s))q.push($.a?"\u09a6\u09c1\u09a7 \u0995\u09ae\u09c7\u099b\u09c7 \u09a8\u09be \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7?":"Is there more milk or less?")
if(B.a.V(A.bX(a),new A.fJ()))q.push($.a?"\u09a1\u09bf\u09ae \u0995\u09ae\u09c7\u099b\u09c7 \u09a8\u09be \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7?":"Are there more eggs or fewer?")
if(A.bW(a,"see.debts"))q.push($.a?"\u0995\u09be\u09b0 \u0995\u09be\u099b\u09c7 \u0995\u09a4 \u09aa\u09be\u09ac?":"Who owes the farm?")
if(A.bW(a,r))q.push($.a?"\u09b9\u09be\u09a4\u09c7 \u0995\u09a4 \u099f\u09be\u0995\u09be \u0986\u099b\u09c7?":"How much money is in hand?")
if(A.bW(a,r)&&A.bX(a).length!==0)q.push($.a?"\u0996\u09b0\u099a \u0995\u09cb\u09a5\u09be\u09af\u09bc \u09ac\u09c7\u09b6\u09bf?":"Where do the costs go?")
return q},
tP(a,b){var s=new A.fL(),r=s.$1(b.toLowerCase()),q=A.aQ("[?\u0964,.!]",!0)
s=new A.fK(s," "+A.bU(r,q," ")+" ")
if(!s.$1("\u0996\u09b0\u099a|\u099f\u09be\u0995\u09be|\u09a6\u09be\u09ae|cost|money|price")&&s.$1("\u0993\u09b7\u09c1\u09a7|\u0994\u09b7\u09a7|\u09a1\u09cb\u099c|\u09b0\u09cb\u0997|\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be|\u0985\u09b8\u09c1\u0996|\u0985\u09b8\u09c1\u09b8\u09cd\u09a5|\u099c\u09cd\u09ac\u09b0|\u099f\u09bf\u0995\u09be|\u09ad\u09cd\u09af\u09be\u0995\u09b8\u09bf\u09a8|\u0985\u09cd\u09af\u09be\u09a8\u09cd\u099f\u09bf\u09ac\u09be\u09af\u09bc\u09cb\u099f\u09bf\u0995|\u098f\u09a8\u09cd\u099f\u09bf\u09ac\u09be\u09af\u09bc\u09cb\u099f\u09bf\u0995|\u09b2\u0995\u09cd\u09b7\u09a3|\u0995\u09c0 \u0996\u09be\u0993\u09af\u09bc\u09be\u09ac|\u0995\u09bf \u0996\u09be\u0993\u09af\u09bc\u09be\u09ac|medicine|dose|disease|treat| ill | sick|fever|vaccin|antibiotic|symptom")){s=$.a
r=s?"\u098f\u099f\u09bf \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"Ask the vet about this"
return A.ao(r,s?"\u09b0\u09cb\u0997, \u0993\u09b7\u09c1\u09a7 \u09ac\u09be \u099f\u09bf\u0995\u09be\u09b0 \u09aa\u09cd\u09b0\u09b6\u09cd\u09a8\u09c7\u09b0 \u0989\u09a4\u09cd\u09a4\u09b0 \u0985\u09cd\u09af\u09be\u09aa \u09a6\u09c7\u09af\u09bc \u09a8\u09be\u0964 \u09b2\u0995\u09cd\u09b7\u09a3 \u0993 \u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u09b2\u09bf\u0996\u09c7 \u09b0\u09be\u0996\u09c1\u09a8, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b8\u09c7\u0997\u09c1\u09b2\u09cb \u09a6\u09c7\u0996\u09c7 \u09ac\u09b2\u09ac\u09c7\u09a8\u0964":"The app does not answer about illness, medicine or vaccines. Write the signs and deaths, and the vet will tell from them.",B.j,!0)}if(s.$1("\u09b2\u09be\u09ad|\u09b2\u09cb\u0995\u09b8\u09be\u09a8|profit|loss|earn"))return A.tL(a)
if(s.$1("\u09ae\u09b0\u09c7|\u09ae\u09b0\u099b\u09c7|\u09ae\u09c3\u09a4\u09cd\u09af\u09c1|\u09ae\u09be\u09b0\u09be|died|dead|death|die "))return A.tG(a,s.$1("\u0995\u09c7\u09a8|why"))
if(s.$1("\u09a6\u09c1\u09a7|milk"))return A.tK(a)
if(s.$1("\u09a1\u09bf\u09ae|egg"))return A.tI(a)
if(s.$1("\u09aa\u09be\u09ac|\u09aa\u09be\u0993\u09a8\u09be|\u09a6\u09c7\u09a8\u09be|\u09ac\u09be\u0995\u09bf|\u09a6\u09c7\u09ac|\u09a7\u09be\u09b0|owe|debt|credit"))return A.tH(a)
if(s.$1("\u0996\u09b0\u099a|cost|spend|spent"))return A.tF(a)
if(s.$1("\u0996\u09be\u09a6\u09cd\u09af|\u0996\u09be\u09ac\u09be\u09b0|\u09ab\u09bf\u09a1|feed"))return A.tJ(a)
if(s.$1("\u09b9\u09be\u09a4\u09c7|\u099f\u09be\u0995\u09be|cash|money|purse"))return A.tE(a)
if(s.$1("\u0993\u099c\u09a8|weight|weigh"))return A.tN(a)
s=$.a
r=s?"\u098f\u0987 \u09aa\u09cd\u09b0\u09b6\u09cd\u09a8\u09c7\u09b0 \u0989\u09a4\u09cd\u09a4\u09b0 \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987":"There is no answer to this"
return A.ao(r,s?"\u09b2\u09be\u09ad, \u09ae\u09c3\u09a4\u09cd\u09af\u09c1, \u0996\u09be\u09a6\u09cd\u09af, \u09a6\u09c1\u09a7, \u09a1\u09bf\u09ae, \u0993\u099c\u09a8, \u0996\u09b0\u099a, \u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be \u0993 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u09a8\u09bf\u09af\u09bc\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7\u09a8\u0964":"You can ask about profit, deaths, feed, milk, eggs, weight, costs, debts and money in hand.",B.j,!1)},
b3(a){var s=t.t,r=A.b([a],s)
s=A.b([100],s)
return A.N(A.D(A.m(r),A.m(s))*100,null,!0)},
bW(a,b){return J.b2(t.j.a(t.P.a(a.h(0,"me")).h(0,"can")),b)},
bX(a){var s,r,q,p=A.b([],t.X)
for(s=A.bz(a.h(0,"batches")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(B.V.A(0,q.h(0,"state")))p.push(q)}return p},
ao(a,b,c,d){return A.p(["title",a,"words",b,"lines",c,"vet",d],t.N,t.z)},
tL(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="better",a1="key",a2="name",a3="earlier",a4="before"
if(!A.bW(a5,"see.money")){s=$.a
r=s?"\u098f\u0987 \u09b9\u09bf\u09b8\u09be\u09ac \u0986\u09aa\u09a8\u09be\u09b0 \u09a6\u09c7\u0996\u09be\u09b0 \u09a8\u09af\u09bc":"These figures are not open to you"
return A.ao(r,s?u.f:u.g,B.j,!1)}q=A.bz(a5.h(0,"past"))
if(q.gk(0)===0){s=$.a
r=s?"\u098f\u0995\u099f\u09bf \u09ac\u09cd\u09af\u09be\u099a \u09b6\u09c7\u09b7 \u09b9\u09b2\u09c7 \u09a4\u09be\u09b0 \u09b2\u09be\u09ad \u098f\u0996\u09be\u09a8\u09c7 \u09ac\u09b2\u09be \u09af\u09be\u09ac\u09c7\u0964":"Once a batch has ended, its profit can be told here."
return A.ao(s?"\u098f\u0996\u09a8\u0993 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987":"Nothing is written yet",r,B.j,!1)}p=q.gC(q)
o=A.rd(a5,p)
n=A.bz(o.h(0,"lines"))
s=n.$ti
r=t.P
m=A.af(new A.B(n,s.i("t(h.E)").a(new A.fG()),s.i("B<h.E>")),r)
l=t.s
k=A.b([],l)
for(j=s.i("k<h.E>"),i=new A.k(n,n.gk(0),j),s=s.i("h.E");i.j();){h=i.d
if(h==null)h=s.a(h)
if(J.n(h.h(0,a0),!1)&&!J.n(h.h(0,a1),"profit_each_p"))k.push(A.eV(A.f(h.h(0,a1))))}g=A.e(r.a(p.h(0,"figures")).h(0,"profit_p"))
if(g<0){r=-g
i=A.i(p.h(0,a2))+": \u09b2\u09cb\u0995\u09b8\u09be\u09a8 "+A.b3(r)
r=A.i(p.h(0,a2))+": a loss of "+A.b3(r)
if($.a)r=i}else{r=A.i(p.h(0,a2))+": \u09b2\u09be\u09ad "+A.b3(g)
i=A.i(p.h(0,a2))+": a profit of "+A.b3(g)
r=$.a?r:i}l=A.b([],l)
if(o.h(0,a3)===0)l.push($.a?"\u09a4\u09c1\u09b2\u09a8\u09be\u09b0 \u099c\u09a8\u09cd\u09af \u098f\u09b0 \u0986\u0997\u09c7\u09b0 \u09b6\u09c7\u09b7 \u09b9\u0993\u09af\u09bc\u09be \u09ac\u09cd\u09af\u09be\u099a \u09a8\u09c7\u0987\u0964":"There is no earlier finished batch to compare with.")
else{i=m==null
if(J.n(i?a:m.h(0,a0),!1)&&k.length!==0){i="\u0986\u0997\u09c7\u09b0 "+A.u(A.x(A.e(o.h(0,a3))),a)+"\u099f\u09bf \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u0997\u09a1\u09bc\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09b2\u09be\u09ad \u0995\u09ae\u0964 \u09af\u09be \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u0996\u09be\u09b0\u09be\u09aa: "+B.a.G(k,", ")+"\u0964"
k="Less than the average of the "+A.i(o.h(0,a3))+" batches before. What was worse: "+B.a.G(k,", ")+"."
l.push($.a?i:k)}else if(J.n(i?a:m.h(0,a0),!1))l.push($.a?"\u0986\u0997\u09c7\u09b0 \u0997\u09a1\u09bc\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09b2\u09be\u09ad \u0995\u09ae, \u0995\u09bf\u09a8\u09cd\u09a4\u09c1 \u0996\u09be\u09a6\u09cd\u09af, \u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u09ac\u09be \u0996\u09b0\u099a \u0996\u09be\u09b0\u09be\u09aa \u09b9\u09af\u09bc\u09a8\u09bf\u0964 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u09a6\u09b0 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"Less than the average before, though feed, deaths and costs were not worse. Compare the prices of the sales.")
else if(J.n(i?a:m.h(0,a0),!0))l.push($.a?"\u0986\u0997\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a\u0997\u09c1\u09b2\u09cb\u09b0 \u0997\u09a1\u09bc\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09b2\u09be\u09ad \u09ac\u09c7\u09b6\u09bf\u0964":"More than the average of the batches before.")}k=t.j.a(o.h(0,"next"))
B.a.B(l,new A.aF(k,A.X(k).i("aF<1,d>")))
l=B.a.G(l," ")
k=A.b([],t.X)
for(j=new A.k(n,n.gk(0),j),i=t.N,h=t.z;j.j();){f=j.d
if(f==null)f=s.a(f)
e=J.n(f.h(0,a0),!1)?"ui/warning":"ui/check-circle"
d=A.eV(A.f(f.h(0,a1)))
if(f.h(0,a4)==null)c=a
else{c="\u0986\u0997\u09c7\u09b0 \u0997\u09a1\u09bc "+A.ca(A.f(f.h(0,a1)),A.e(f.h(0,a4)))
b="before: "+A.ca(A.f(f.h(0,a1)),A.e(f.h(0,a4)))
c=$.a?c:b}k.push(A.p(["icon",e,"title",d,"under",c,"value",A.ca(A.f(f.h(0,a1)),A.e(f.h(0,"value")))],i,h))}return A.ao(r,l,k,!1)},
tG(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1="death_x10"
if(A.bX(a2).length===0){s=$.a
r=s?"\u098f\u0996\u09a8 \u0995\u09cb\u09a8\u09cb \u09ac\u09cd\u09af\u09be\u099a \u099a\u09b2\u099b\u09c7 \u09a8\u09be\u0964":"No batch is running now."
return A.ao(s?"\u098f\u0996\u09a8\u0993 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987":"Nothing is written yet",r,B.j,!1)}q=A.q0(a2,7,a0)
s=A.bz(q.h(0,"signs"))
r=s.$ti
p=new A.B(s,r.i("t(h.E)").a(new A.fx()),r.i("B<h.E>"))
r="\u09ed \u09a6\u09bf\u09a8\u09c7 \u09ae\u09b0\u09c7\u099b\u09c7 "+A.u(A.x(A.e(q.h(0,"dead"))),a0)+"\u099f\u09bf"
s=A.u(A.x(A.e(q.h(0,"dead"))),a0)+" died in 7 days"
if($.a)s=r
r=A.b([],t.s)
if(!p.gp(0).j())r.push($.a?"\u0995\u09c0 \u09a6\u09c7\u0996\u09be \u0997\u09c7\u099b\u09c7 \u09a4\u09be \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987\u0964":"What was seen is not written.")
else{o="\u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.cr(A.i(p.gC(0).h(0,"sign")))+" ("+A.u(A.x(A.e(p.gC(0).h(0,"n"))),a0)+"\u099f\u09bf)\u0964"
n="Written most: "+A.cr(A.i(p.gC(0).h(0,"sign"))).toLowerCase()+" ("+A.i(p.gC(0).h(0,"n"))+")."
r.push($.a?o:n)}if(a3)r.push($.a?"\u0995\u09c7\u09a8 \u09ae\u09b0\u099b\u09c7 \u09a4\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a6\u09c7\u0996\u09c7 \u09ac\u09b2\u09ac\u09c7\u09a8\u0964":"Why they die is for the vet to say.")
r=B.a.G(r," ")
o=A.b([],t.X)
for(n=A.bX(a2),m=n.length,l=t.P,k=t.S,j=t.N,i=t.z,h=t.g,g=0;g<n.length;n.length===m||(0,A.F)(n),++g){f=n[g]
e=A.p9(A.i(f.h(0,"kind")))
d=A.i(f.h(0,"name"))
c="\u09b6\u09c1\u09b0\u09c1 \u09a5\u09c7\u0995\u09c7 "+A.U(A.e(l.a(f.h(0,"figures")).h(0,a1)),1,a0)+"%"
b=A.U(A.e(l.a(f.h(0,"figures")).h(0,a1)),1,a0)+"% since the start"
c=$.a?c:b
b=h.a(q.h(0,"sheds"))
b=J.I(b==null?B.h:b,l)
a=b.$ti
o.push(A.p(["icon",e,"title",d,"under",c,"value",A.u(A.x(new A.B(b,a.i("t(h.E)").a(new A.fy(f)),a.i("B<h.E>")).D(0,0,new A.fz(),k)),a0)],j,i))}return A.ao(s,r,o,a3)},
tM(a,b){var s=new A.fH(b,a),r=s.$1(1),q=s.$1(8)
return r==null||q==null?null:new A.y(r,q)},
pY(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.tM(a,d)
if(f==null){s=$.a
r=s?"\u098f\u0996\u09a8\u0993 \u09ac\u09b2\u09be \u09af\u09be\u099a\u09cd\u099b\u09c7 \u09a8\u09be":"It cannot be told yet"
q="\u09b6\u09c7\u09b7 \u09e7\u09ea \u09a6\u09bf\u09a8\u09c7\u09b0 \u09aa\u09cd\u09b0\u09a4\u09bf\u09a6\u09bf\u09a8\u09c7\u09b0 "+c+" \u09b2\u09c7\u0996\u09be \u09a5\u09be\u0995\u09b2\u09c7 \u0995\u09ae\u09c7\u099b\u09c7 \u09a8\u09be \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7 \u09a4\u09be \u09ac\u09b2\u09be \u09af\u09be\u09af\u09bc\u0964"
p="It can be told once the "+c+" of each of the last 14 days is written."
s=s?q:p
q=A.b([],t.X)
p=A.E(d).i("ad<1>")
p=A.Y(new A.ad(d,p),p.i("q.E"))
B.a.an(p)
o=A.X(p).i("aV<1>")
o=A.b6(new A.aV(p,o),0,A.cS(7,"count",t.S),o.i("a4.E"))
p=o.$ti
o=new A.k(o,o.gk(0),p.i("k<a4.E>"))
n=t.N
m=t.z
p=p.i("a4.E")
while(o.j()){l=o.d
if(l==null)l=p.a(l)
k=A.M(l)
l=d.h(0,l)
l.toString
q.push(A.p(["icon",b,"title",k,"under",null,"value",e.$1(l)],n,m))}return A.ao(r,s,q,!1)}j=f.a
i=f.b
if(i===0)h=0
else{s=t.t
r=A.b([Math.abs(j-i),1000],s)
s=A.b([i],s)
h=A.D(A.m(r),A.m(s))}if(j===i){s=c+" \u098f\u0995\u0987 \u0986\u099b\u09c7"
r="The "+c+" is the same"
q=$.a
s=q?s:r
r=q}else if(j<i){s=c+" \u0995\u09ae\u09c7\u099b\u09c7 "+A.U(h,1,g)+"%"
r=A.U(h,1,g)+"% less "+c
q=$.a
s=q?s:r
r=q}else{s=c+" \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7 "+A.U(h,1,g)+"%"
r=A.U(h,1,g)+"% more "+c
q=$.a
s=q?s:r
r=q}q=r?"\u09b6\u09c7\u09b7 \u09ed \u09aa\u09c1\u09b0\u09cb \u09a6\u09bf\u09a8 \u0986\u09b0 \u09a4\u09be\u09b0 \u0986\u0997\u09c7\u09b0 \u09ed \u09a6\u09bf\u09a8 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7\u0964":"The last 7 full days beside the 7 before them."
r=r?"\u09b6\u09c7\u09b7 \u09ed \u09a6\u09bf\u09a8":"Last 7 days"
p=t.N
o=t.z
r=A.p(["icon",b,"title",r,"under",null,"value",e.$1(j)],p,o)
n=$.a?"\u09a4\u09be\u09b0 \u0986\u0997\u09c7\u09b0 \u09ed \u09a6\u09bf\u09a8":"The 7 days before"
return A.ao(s,q,A.b([r,A.p(["icon",b,"title",n,"under",null,"value",e.$1(i)],p,o)],t.X),!1)},
tK(a){var s,r,q,p,o=$.a?"\u09a6\u09c1\u09a7":"milk",n=A.K(t.N,t.S)
for(s=A.bz(a.h(0,"milk_days")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
p=A.f(q.h(0,"on"))
q=A.o(q.h(0,"milked"))
n.l(0,p,q==null?0:q)}return A.pY(a,"farm/milk-can",o,n,A.yD())},
tI(a){var s,r,q,p,o,n,m,l,k,j,i=A.K(t.N,t.S)
for(s=A.bX(a),r=s.length,q=t.P,p=t.g,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){n=p.a(s[o].h(0,"days"))
n=J.I(n==null?B.h:n,q)
m=n.$ti
n=new A.k(n,n.gk(0),m.i("k<h.E>"))
m=m.i("h.E")
while(n.j()){l=n.d
if(l==null)l=m.a(l)
k=l.h(0,"eggs")
if(A.a1(k)){j=A.f(l.h(0,"on"))
l=i.h(0,l.h(0,"on"))
i.l(0,j,(l==null?0:l)+k)}}}return A.pY(a,"farm/egg",$.a?"\u09a1\u09bf\u09ae":"eggs",i,A.yC())},
tJ(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="in_store",c="use_per_day",b=t.X,a=A.b([],b)
for(s=A.bz(a0.h(0,"items")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(J.n(q.h(0,"kind"),"feed"))if(A.e(q.h(0,d))===0){p=A.o(q.h(0,c))
p=(p==null?0:p)>0}else p=!0
else p=!1
if(p)a.push(q)}if(a.length===0){b=$.a
a=b?"\u0996\u09be\u09a6\u09cd\u09af \u0995\u09c7\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7 \u0995\u09a4 \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7 \u09a4\u09be \u09ac\u09b2\u09be \u09af\u09be\u09ac\u09c7\u0964":"Write the feed that is bought to know."
return A.ao(b?"\u098f\u0996\u09a8\u0993 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987":"Nothing is written yet",a,B.j,!1)}s=t.P.a(a0.h(0,"farm")).h(0,"settings")
o=new A.cF(t.f.b(s)?s:B.i)
n=new A.fF()
m=new A.aU(new A.aT(a,t.b5.a(n),t.eP),t.gU).D(0,null,new A.fE(),t.I)
if(m==null){s=$.a
r=s?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7 \u09ac\u09b2\u09be \u09af\u09be\u099a\u09cd\u099b\u09c7 \u09a8\u09be":"It cannot be told how long it lasts"
l=r
r=s
s=l}else{s="\u09b8\u09ac\u099a\u09c7\u09af\u09bc\u09c7 \u0986\u0997\u09c7 \u09b6\u09c7\u09b7 \u09b9\u09ac\u09c7 "+A.a2(m)+" \u09aa\u09b0\u09c7"
r="The first to run out lasts "+A.a2(m)
q=$.a
s=q?s:r
r=q}r=r?"\u09b6\u09c7\u09b7 \u09ed \u09a6\u09bf\u09a8\u09c7 \u09a6\u09bf\u09a8\u09c7 \u09af\u09a4 \u09b2\u09c7\u0997\u09c7\u099b\u09c7 \u09a4\u09be \u09a7\u09b0\u09c7\u0964":"By what was used a day in the last 7 days."
b=A.b([],b)
for(q=a.length,p=t.N,k=t.z,j=0;j<a.length;a.length===q||(0,A.F)(a),++j){i=a[j]
h=A.i(i.h(0,"name"))
g=o.al(A.e(i.h(0,d)))
f=A.o(i.h(0,c))
g="\u0986\u099b\u09c7 "+g+", \u09a6\u09bf\u09a8\u09c7 \u09b2\u09be\u0997\u09c7 "+o.al(f==null?0:f)
f=o.al(A.e(i.h(0,d)))
e=A.o(i.h(0,c))
f=f+" left, "+o.al(e==null?0:e)+" a day"
g=$.a?g:f
if(n.$1(i)==null)f="\u2013"
else{f=n.$1(i)
f.toString
e=A.u(A.x(f),null)+" \u09a6\u09bf\u09a8"
f=f===1?"1 day":A.u(A.x(f),null)+" days"
if($.a)f=e}b.push(A.p(["icon","farm/feed-sack","title",h,"under",g,"value",f],p,k))}return A.ao(s,r,b,!1)},
tH(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="owes_us_p",d="we_owe_p"
if(!A.bW(a,"see.debts")){s=$.a
r=s?"\u098f\u0987 \u09b9\u09bf\u09b8\u09be\u09ac \u0986\u09aa\u09a8\u09be\u09b0 \u09a6\u09c7\u0996\u09be\u09b0 \u09a8\u09af\u09bc":"These figures are not open to you"
return A.ao(r,s?u.f:u.g,B.j,!1)}s=t.X
r=A.b([],s)
for(q=A.bz(a.h(0,"parties")),p=q.$ti,q=new A.k(q,q.gk(0),p.i("k<h.E>")),p=p.i("h.E");q.j();){o=q.d
if(o==null)o=p.a(o)
n=A.o(o.h(0,e))
if((n==null?0:n)===0){n=A.o(o.h(0,d))
n=(n==null?0:n)!==0}else n=!0
if(n)r.push(o)}m=new A.fB()
l=new A.fC(r)
B.a.K(r,new A.fA(m))
q="\u09aa\u09be\u09ac\u09c7\u09a8 "+A.b3(l.$1(e))+", \u09a6\u09c7\u09ac\u09c7\u09a8 "+A.b3(l.$1(d))
p="Owed to you "+A.b3(l.$1(e))+", you owe "+A.b3(l.$1(d))
o=$.a
q=o?q:p
p=o?"\u09af\u09be \u09ac\u09be\u0995\u09bf \u09b2\u09c7\u0996\u09be \u0986\u099b\u09c7 \u09a4\u09be \u09a7\u09b0\u09c7, \u09ac\u09a1\u09bc\u099f\u09bf \u0986\u0997\u09c7\u0964":"By what is written as open, the largest first."
s=A.b([],s)
for(r=A.b6(r,0,A.cS(10,"count",t.S),t.P),o=r.$ti,r=new A.k(r,r.gk(0),o.i("k<a4.E>")),n=t.t,k=t.N,j=t.z,o=o.i("a4.E");r.j();){i=r.d
if(i==null)i=o.a(i)
h=A.i(i.h(0,"name"))
g=m.$1(i)
if(typeof g!=="number")return g.cL()
if(g>=0)g=$.a?"\u09aa\u09be\u09ac":"owes you"
else g=$.a?"\u09a6\u09c7\u09ac":"you owe"
i=A.b([J.oI(m.$1(i))],n)
f=A.b([100],n)
s.push(A.p(["icon","ui/user","title",h,"under",g,"value",A.N(A.D(A.m(i),A.m(f))*100,null,!0)],k,j))}return A.ao(q,p,s,!1)},
tF(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(!A.bW(a,"see.money")){s=$.a
r=s?"\u098f\u0987 \u09b9\u09bf\u09b8\u09be\u09ac \u0986\u09aa\u09a8\u09be\u09b0 \u09a6\u09c7\u0996\u09be\u09b0 \u09a8\u09af\u09bc":"These figures are not open to you"
return A.ao(r,s?u.f:u.g,B.j,!1)}s=t.N
r=t.S
q=A.K(s,r)
for(p=A.bX(a),o=p.length,n=t.f,m=t.P,l=0;l<p.length;p.length===o||(0,A.F)(p),++l){k=m.a(p[l].h(0,"figures")).h(0,"costs_p")
if(n.b(k))k.U(0,new A.ft(q))}p=q.$ti.i("a7<1,2>")
o=p.i("B<q.E>")
j=A.Y(new A.B(new A.a7(q,p),p.i("t(q.E)").a(new A.fu()),o),o.i("q.E"))
B.a.K(j,new A.fv())
if(j.length===0){s=$.a
r=s?"\u099a\u09b2\u09a4\u09bf \u09ac\u09cd\u09af\u09be\u099a\u09c7 \u0995\u09cb\u09a8\u09cb \u0996\u09b0\u099a \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987\u0964":"No cost is written for a running batch."
return A.ao(s?"\u098f\u0996\u09a8\u0993 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987":"Nothing is written yet",r,B.j,!1)}i=B.a.D(j,0,new A.fw(),r)
r="\u09ac\u09c7\u09b6\u09bf \u0996\u09b0\u099a: "+A.kh(B.a.gC(j).a)
p="Most goes to: "+A.kh(B.a.gC(j).a).toLowerCase()
r=$.a?r:p
p="\u099a\u09b2\u09a4\u09bf \u09b8\u09ac \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09b6\u09c1\u09b0\u09c1 \u09a5\u09c7\u0995\u09c7 \u09ae\u09cb\u099f "+A.b3(i)+"\u0964"
o=A.b3(i)+" in all running batches since they began."
p=$.a?p:o
o=A.b([],t.X)
for(n=j.length,m=t.t,h=t.z,g=i>0,l=0;l<j.length;j.length===n||(0,A.F)(j),++l){f=j[l]
e=A.kh(f.a)
d=f.b
if(g){c=A.b([d,1000],m)
b=A.b([i],m)
b=A.D(A.m(c),A.m(b))
c=b}else c=null
c=A.U(c==null?0:c,1,null)
d=A.b([d],m)
b=A.b([100],m)
o.push(A.p(["icon","ui/receipt","title",e,"under",c+"%","value",A.N(A.D(A.m(d),A.m(b))*100,null,!0)],s,h))}return A.ao(r,p,o,!1)},
tE(a){var s,r,q,p,o,n,m,l,k,j,i,h,g="short_on"
if(!A.bW(a,"see.money")){s=$.a
r=s?"\u098f\u0987 \u09b9\u09bf\u09b8\u09be\u09ac \u0986\u09aa\u09a8\u09be\u09b0 \u09a6\u09c7\u0996\u09be\u09b0 \u09a8\u09af\u09bc":"These figures are not open to you"
return A.ao(r,s?u.f:u.g,B.j,!1)}q=A.pX(a,30)
p=a.h(0,"purses")
s="\u0986\u099b\u09c7 "+A.b3(A.e(q.h(0,"cash_p")))
r=A.b3(A.e(q.h(0,"cash_p")))+" in hand"
s=$.a?s:r
if(q.h(0,g)==null)r=$.a?"\u09b2\u09c7\u0996\u09be \u0996\u09b0\u099a \u09a7\u09b0\u09b2\u09c7 \u09e9\u09e6 \u09a6\u09bf\u09a8\u09c7 \u099f\u09be\u09a8 \u09aa\u09a1\u09bc\u09ac\u09c7 \u09a8\u09be\u0964":"By what is written, it lasts for 30 days."
else{r="\u09b2\u09c7\u0996\u09be \u0996\u09b0\u099a \u09a7\u09b0\u09b2\u09c7 "+A.M(A.f(q.h(0,g)))+" \u099f\u09be\u0995\u09be\u09af\u09bc \u099f\u09be\u09a8 \u09aa\u09a1\u09bc\u09ac\u09c7\u0964"
o="By what is written, it runs short on "+A.M(A.f(q.h(0,g)))+"."
r=$.a?r:o}o=A.b([],t.X)
if(t.f.b(p))for(n=p.gP(),n=n.gp(n),m=t.t,l=t.N,k=t.z;n.j();){j=n.gm()
i=A.df(A.i(j.a))
j=A.b([A.e(j.b)],m)
h=A.b([100],m)
o.push(A.p(["icon","ui/wallet","title",i,"under",null,"value",A.N(A.D(A.m(j),A.m(h))*100,null,!0)],l,k))}return A.ao(s,r,o,!1)},
tN(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.X,e=A.b([],f)
for(s=A.bX(a),r=s.length,q=t.P,p=0;p<s.length;s.length===r||(0,A.F)(s),++p){o=s[p]
if(q.a(o.h(0,"figures")).h(0,"avg_g")!=null)e.push(o)}if(e.length===0){f=$.a
e=f?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u0993\u099c\u09a8 \u09b2\u09bf\u0996\u09b2\u09c7 \u098f\u0996\u09be\u09a8\u09c7 \u09ac\u09b2\u09be \u09af\u09be\u09ac\u09c7\u0964":"Weigh a batch, and it can be told here."
return A.ao(f?"\u098f\u0996\u09a8\u0993 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987":"Nothing is written yet",e,B.j,!1)}s=$.a
r=s?"\u099a\u09b2\u09a4\u09bf \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u0997\u09a1\u09bc \u0993\u099c\u09a8":"Average weight of the running batches"
s=s?"\u09b6\u09c7\u09b7 \u09af\u09c7\u09a6\u09bf\u09a8 \u0993\u099c\u09a8 \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09b8\u09c7\u09a6\u09bf\u09a8\u09c7\u09b0\u0964":"On the day it was last written."
f=A.b([],f)
for(q=e.length,n=t.f,m=t.N,l=t.z,p=0;p<e.length;e.length===q||(0,A.F)(e),++p){o=e[p]
k=o.h(0,"figures")
if(n.b(k)){j=A.i(o.h(0,"name"))
i=A.M(A.i(k.h(0,"avg_on")))
h=A.u(A.x(A.e(k.h(0,"avg_g"))),null)
g=$.a?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
f.push(A.p(["icon","farm/weigh","title",j,"under",i,"value",h+" "+g],m,l))}}return A.ao(r,s,f,!1)},
fI:function fI(){},
fJ:function fJ(){},
fL:function fL(){},
fK:function fK(a,b){this.a=a
this.b=b},
fG:function fG(){},
fx:function fx(){},
fy:function fy(a){this.a=a},
fz:function fz(){},
fH:function fH(a,b){this.a=a
this.b=b},
fF:function fF(){},
fE:function fE(){},
fB:function fB(){},
fC:function fC(a){this.a=a},
fD:function fD(a){this.a=a},
fA:function fA(a){this.a=a},
ft:function ft(a){this.a=a},
fu:function fu(){},
fv:function fv(){},
fw:function fw(){},
bT(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
qW(a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1="weight_g",a2="on",a3=864e8,a4=t.P,a5=a4.a(b0.h(0,"figures")),a6=A.f(a9.h(0,"today")),a7=A.bT(b0.h(0,"days")),a8=A.b([],t.X)
for(s=a7.$ti,r=new A.k(a7,a7.gk(0),s.i("k<h.E>")),q=s.i("h.E");r.j();){p=r.d
if(p==null)p=q.a(p)
if(p.h(0,a1)!=null)a8.push(p)}o=A.d4(a8,a4)
a4=a8.length
n=a4>1?a8[a4-2]:a0
a4=o==null
m=a0
if(!a4&&n!=null){a8=A.f(n.h(0,a2))
l=B.c.q(A.A(A.f(o.h(0,a2))+"T00:00:00Z").L(A.A(a8+"T00:00:00Z")).a,a3)
k=A.e(o.h(0,a1))-A.e(n.h(0,a1))
if(l>0&&k>0){a8=t.t
r=A.b([k],a8)
a8=A.b([l],a8)
m=A.D(A.m(r),A.m(a8))}}if(a4)j=0
else{a8=A.f(o.h(0,a2))
j=B.c.q(A.A(a6+"T00:00:00Z").L(A.A(a8+"T00:00:00Z")).a,a3)}a8=s.i("t(h.E)")
s=s.i("B<h.E>")
i=A.Y(new A.B(a7,a8.a(new A.jP(a6)),s),s.i("q.E"))
r=i.length
r=r>3?r-3:0
h=A.b6(i,r,a0,A.X(i).c).av(0)
r=new A.jT()
g=A.q1(b0,a6)
f=A.e(a5.h(0,"left"))
e=B.a.D(h,0,new A.jQ(g,f),t.S)
d=new A.B(a7,a8.a(new A.jR(a6)),s)
c=new A.B(d,s.i("t(q.E)").a(new A.jS()),s.i("B<q.E>")).gk(0)
b=r.$2(h,"feed_g")
a=r.$2(h,"feed_p")
if(a4)a8=a0
else{a8=A.e(o.h(0,a1))
a8+=(m==null?0:m)*j}a4=a4?a0:o.h(0,a2)
if(e>0){s=t.t
q=A.b([b],s)
s=A.b([e],s)
s=A.D(A.m(q),A.m(s))}else s=a0
if(b>0&&a>0){q=t.t
p=A.b([a,1000],q)
q=A.b([b],q)
q=A.D(A.m(p),A.m(q))}else q=a0
if(c>0&&f>0){p=t.t
r=A.b([r.$2(d,"dead"),1e5],p)
p=A.b([f,c],p)
p=A.D(A.m(r),A.m(p))
r=p}else r=0
return A.p(["birds",f,"avg_g",a8,"weighed_on",a4,"gain_g",m,"feed_g",s,"feed_price_p",q,"death_100k",r,"other_p",0],t.N,t.z)},
vh(b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="no_loss_price_p",a8=A.o(b6.h(0,"birds")),a9=A.o(b6.h(0,"avg_g")),b0=A.o(b6.h(0,"gain_g")),b1=A.o(b6.h(0,"feed_g")),b2=A.o(b6.h(0,"feed_price_p")),b3=A.o(b6.h(0,"price_p"))
if(a8==null||a8<1||a9==null||b0==null||b1==null||b2==null||b3==null)return null
s=A.o(b6.h(0,"death_100k"))
if(s==null)s=0
r=A.o(b6.h(0,"step_p"))
if(r==null)r=0
q=A.f(b4.h(0,"today"))
p=A.b([],t.X)
o=A.vf(b4,b5,q)
n=o===0
m=n?0:null
for(l=t.N,k=t.z,j=o==null,i=!j,h=q+"T00:00:00Z",g=1e5-s,f=t.t,e=a8,d=0,c=0,b=0,a=0,a0=1;a0<=7;++a0){a1=a0-1
a2=A.o(b6.h(0,"other_p"))
if(a2==null)a2=0
a3=b3+r*a1
if(a3<0)a3=0
a4=b3+r*a0
a5=a4<0
a6=a5?0:a4
a6=A.qf(a9+b0*a1,e,s,b1,b2,b0,a2,a3,a6).b
d+=a6
a3=A.b([e,g],f)
a2=A.b([1e5],f)
e=A.D(A.m(a3),A.m(a2))
if(d>b){b=d
c=a0}a1=!1
if(i)if(a0>=o)a1=m==null||d>a
if(a1){a=d
m=a0}a1=B.e.v(A.A(h).I(864e8*a0).H(),0,10)
a2=a5?0:a4
a3=!i||a0<o
B.a.n(p,A.p(["day",a0,"on",a1,"gain_p",a6,"sum_p",d,"avg_g",a9+b0*a0,"price_p",a2,"held",a3],l,k))}i=A.b([a8*a9,b3],f)
f=A.b([1000],f)
f=A.D(A.m(i),A.m(f))
i=t.P
if(A.a1(i.a(b5.h(0,"figures")).h(0,a7))){i=B.c.u(b3,A.e(i.a(b5.h(0,"figures")).h(0,a7)))+1
if(!(i>=0&&i<3))return A.j(B.q,i)
i=B.q[i]}else i=null
return A.p(["rows",p,"best",c,"best_p",b,"held",!n,"unknown",j,"free_in",o,"best_free",m,"value_p",f,"verdict",i],l,k)},
vf(a,b,c){var s,r,q,p,o,n,m,l,k,j
for(s=A.qP(A.bT(a.h(0,"holds")),null,A.f(b.h(0,"id")),c,"meat"),r=s.length,q=c+"T00:00:00Z",p=0,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){n=s[o]
m=A.f(n.h(0,"last_dose_on"))
l=A.eo(A.o(n.h(0,"meat_days")),m).a
if(l==null)return null
m=A.A(l+"T00:00:00Z")
k=A.A(q)
j=B.c.q(m.b-k.b+1000*(m.a-k.a),864e8)
if(j>p)p=j}return p},
vg(a){var s,r,q,p,o,n,m,l=null
if(a.h(0,"unknown")===!0)return $.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987\u0964 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"How long the medicine holds the sale is not known. Ask the vet first and write it down."
s=A.o(a.h(0,"best_free"))
if(s==null)return $.a?"\u0986\u0997\u09be\u09ae\u09c0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7 \u09a8\u09be, \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u099a\u09b2\u099b\u09c7\u0964":"No sale within 7 days, a withdrawal period is running."
if(s===0)return $.a?"\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, \u09b0\u09be\u0996\u09b2\u09c7 \u09b2\u09be\u09ad \u09ac\u09be\u09a1\u09bc\u09c7 \u09a8\u09be\u0964 \u0986\u099c \u09ac\u09c7\u099a\u09be \u09ad\u09be\u09b2\u09cb\u0964":"By this sum, keeping them brings nothing more."
r=t.j.a(a.h(0,"rows"))
q=s-1
if(!(q>=0&&q<r.length))return A.j(r,q)
p=A.e(J.H(A.X(r).i("aF<1,r<d,@>>").y[1].a(r[q]),"sum_p"))
r=t.t
if(p>0){q=A.a2(s)
o=A.b([p],r)
n=A.b([1e4],r)
n="\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, "+q+" \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.N(A.D(A.m(o),A.m(n))*1e4,l,!0)+" \u09ac\u09c7\u09b6\u09bf \u09a5\u09be\u0995\u09c7\u0964"
o=A.a2(s)
q=A.b([p],r)
r=A.b([1e4],r)
r="By this sum, "+o+" more leave about "+A.N(A.D(A.m(q),A.m(r))*1e4,l,!0)+" more."
if($.a)r=n}else{q=A.a2(s)
o=-p
n=A.b([o],r)
m=A.b([1e4],r)
m="\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7\u09c7 "+q+" \u09aa\u09b0 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7, \u09a4\u09be\u09a4\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.N(A.D(A.m(n),A.m(m))*1e4,l,!0)+" \u0995\u09ae \u09a5\u09be\u0995\u09c7\u0964"
n=A.a2(s)
o=A.b([o],r)
r=A.b([1e4],r)
r="They may be sold in "+n+", and that leaves about "+A.N(A.D(A.m(o),A.m(r))*1e4,l,!0)+" less."
if($.a)r=m}return r},
q1(a,b){var s,r,q,p,o,n,m,l,k,j,i=t.N,h=t.P,g=A.K(i,h)
for(s=A.bT(a.h(0,"days")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
g.l(0,A.f(q.h(0,"on")),q)}p=A.f(a.h(0,"placed_on"))
o=A.K(i,t.S)
n=A.e(h.a(a.h(0,"figures")).h(0,"left"))
for(i=b+"T00:00:00Z",m=0;m<=60;++m){l=B.e.v(A.A(i).I(864e8*-m).H(),0,10)
if(l===p)h=0
else h=l<p?-1:1
if(h<0)break
o.l(0,l,n)
k=g.h(0,l)
if(k==null)continue
h=new A.fW(k)
s=h.$1("dead")
r=h.$1("culled")
if(typeof s!=="number")return s.ad()
if(typeof r!=="number")return A.ay(r)
q=h.$1("sold")
if(typeof q!=="number")return A.ay(q)
j=h.$1("moved")
if(typeof j!=="number")return A.ay(j)
h=h.$1("came")
if(typeof h!=="number")return A.ay(h)
n+=s+r+q+j-h}return o},
tU(a,b){var s=A.bT(a.h(0,"past")),r=s.$ti
return A.af(new A.B(s,r.i("t(h.E)").a(new A.fR(b)),r.i("B<h.E>")),t.P)},
cr(a){var s
switch(a){case"sudden":s=$.a?"\u09b9\u09a0\u09be\u09ce \u09ae\u09b0\u09c7\u099b\u09c7":"Died suddenly"
break
case"heat":s=$.a?"\u0997\u09b0\u09ae\u09c7 \u09b9\u09be\u0981\u09aa\u09be\u099a\u09cd\u099b\u09bf\u09b2":"Panting in the heat"
break
case"crushed":s=$.a?"\u099a\u09be\u09aa\u09be \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Crushed in a heap"
break
case"weak":s=$.a?"\u09a6\u09c1\u09b0\u09cd\u09ac\u09b2, \u099b\u09cb\u099f":"Weak and small"
break
case"legs":s=$.a?"\u09aa\u09be\u09af\u09bc\u09c7 \u09b8\u09ae\u09b8\u09cd\u09af\u09be":"Trouble with the legs"
break
case"belly":s=$.a?"\u09aa\u09c7\u099f \u09ab\u09cb\u09b2\u09be":"Swollen belly"
break
case"droppings":s=$.a?"\u09aa\u09be\u09a4\u09b2\u09be \u09ac\u09be \u09b0\u0995\u09cd\u09a4 \u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be":"Loose or bloody droppings"
break
case"breathing":s=$.a?"\u09b6\u09cd\u09ac\u09be\u09b8\u0995\u09b7\u09cd\u099f, \u0995\u09be\u09b6\u09bf":"Trouble breathing, cough"
break
case"injury":s=$.a?"\u0986\u0998\u09be\u09a4 \u09ac\u09be \u09a0\u09cb\u0995\u09b0":"Injury or pecking"
break
case"predator":s=$.a?"\u09b6\u09bf\u09af\u09bc\u09be\u09b2, \u09ac\u09c7\u099c\u09bf \u09ac\u09be \u0987\u0981\u09a6\u09c1\u09b0":"Fox, mongoose or rat"
break
default:s=$.a?"\u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987":"Not known"
break}return s},
q2(a){var s
switch(a){case"sudden":s="ui/lightning"
break
case"heat":s="ui/sun"
break
case"crushed":s="farm/heap"
break
case"weak":s="farm/chick"
break
case"legs":s="farm/bird-leg"
break
case"belly":s="farm/belly"
break
case"droppings":s="ui/drop"
break
case"breathing":s="ui/wind"
break
case"injury":s="ui/first-aid-kit"
break
case"predator":s="farm/fox"
break
default:s="ui/question"
break}return s},
q0(a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=A.T(A.f(a9.h(0,"today")),-b0+1),a4=t.N,a5=t.S,a6=A.K(a4,a5),a7=t.X,a8=A.b([],a7)
for(s=A.bT(a9.h(0,"batches")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.z,p=t.P,o=t.f,n=t.g,r=r.i("h.E"),m=0;s.j();){l=s.d
if(l==null)l=r.a(l)
if(b1!=null&&!J.n(l.h(0,"id"),b1))continue
k=A.K(a4,a5)
j=A.b([],a7)
i=n.a(l.h(0,"days"))
i=J.I(i==null?B.h:i,p)
h=i.$ti
i=new A.k(i,i.gk(0),h.i("k<h.E>"))
h=h.i("h.E")
g=0
while(i.j()){f=i.d
if(f==null)f=h.a(f)
e=A.o(f.h(0,"dead"))
if(e==null)e=0
if(e!==0){d=A.f(f.h(0,"on"))
if(d===a3)d=0
else d=d<a3?-1:1
d=d<0}else d=!0
if(d)continue
d=A.K(a4,a5)
c=(o.b(f.h(0,"signs"))?o.a(f.h(0,"signs")):B.i).gP()
c=c.gp(c)
while(c.j()){b=c.gm()
d.l(0,A.f(b.a),A.e(b.b))}a=e-new A.ah(d,d.$ti.i("ah<2>")).D(0,0,new A.fS(),a5)
if(a>0){c=d.h(0,"unknown")
d.l(0,"unknown",(c==null?0:c)+a)}d.U(0,new A.fT(k))
B.a.n(j,A.p(["on",f.h(0,"on"),"dead",e,"signs",d],a4,q))
g+=e}if(g===0)continue
k.U(0,new A.fU(a6))
m+=g
B.a.n(a8,A.p(["batch_id",l.h(0,"id"),"dead",g,"signs",k,"days",j],a4,q))}a5=a6.$ti.i("a7<1,2>")
a0=A.Y(new A.a7(a6,a5),a5.i("q.E"))
B.a.K(a0,new A.fV())
a5=A.b([],t.d)
for(a7=a0.length,s=t.R,r=m>0,p=t.t,a1=0;a1<a0.length;a0.length===a7||(0,A.F)(a0),++a1){a2=a0[a1]
o=a2.b
if(r){n=A.b([o,1000],p)
l=A.b([m],p)
l=A.D(A.m(n),A.m(l))
n=l}else n=null
a5.push(A.p(["sign",a2.a,"n",o,"x10",n],a4,s))}return A.p(["dead",m,"signs",a5,"sheds",a8],a4,q)},
tV(a){var s
switch(a){case"huddled":s=B.er
break
case"far":s=B.cN
break
case"side":s=B.cY
break
default:s=B.cc
break}return s},
q_(a){var s
switch(a){case"huddled":s=$.a?"\u0997\u09be\u09a6\u09be\u0997\u09be\u09a6\u09bf \u0995\u09b0\u09c7 \u0986\u099b\u09c7":"Huddled together"
break
case"far":s=$.a?"\u09a4\u09be\u09aa \u09a5\u09c7\u0995\u09c7 \u09a6\u09c2\u09b0\u09c7 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Far from the heat"
break
case"side":s=$.a?"\u098f\u0995 \u09aa\u09be\u09b6\u09c7 \u099c\u09a1\u09bc\u09cb":"All on one side"
break
default:s=$.a?"\u09b8\u09ae\u09be\u09a8 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Spread evenly"
break}return s},
tW(a){var s
switch(a){case"huddled":s=$.a?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be \u09b2\u09be\u0997\u099b\u09c7\u0964 \u09a4\u09be\u09aa \u09ac\u09be\u09a1\u09bc\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a8\u09be\u09ae\u09be\u09a8\u0964":"They are cold. More heat, or the brooder lower."
break
case"far":s=$.a?"\u09ac\u09c7\u09b6\u09bf \u0997\u09b0\u09ae\u0964 \u09a4\u09be\u09aa \u0995\u09ae\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a4\u09c1\u09b2\u09c1\u09a8\u0964":"Too warm. Less heat, or the brooder higher."
break
case"side":s=$.a?"\u098f\u0995 \u09a6\u09bf\u0995 \u09a5\u09c7\u0995\u09c7 \u09ac\u09be\u09a4\u09be\u09b8 \u0986\u09b8\u099b\u09c7, \u09ac\u09be \u0986\u09b2\u09cb \u09b8\u09ae\u09be\u09a8 \u09a8\u09af\u09bc\u0964 \u09aa\u09b0\u09cd\u09a6\u09be \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"A draught, or uneven light. See to the curtains."
break
default:s=$.a?"\u09a4\u09be\u09aa \u09a0\u09bf\u0995 \u0986\u099b\u09c7\u0964":"The warmth is right."
break}return s},
rd(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=t.P,b=c.a(a4.h(0,"figures")),a=A.e(b.h(0,"placed")),a0=A.bT(a3.h(0,"past")),a1=a0.$ti,a2=a1.i("B<h.E>")
a2=A.pq(new A.B(a0,a1.i("t(h.E)").a(new A.kB(a4)),a2),5,a2.i("q.E"))
s=A.Y(a2,A.E(a2).i("q.E"))
r=new A.kF()
a0=t.X
q=A.b([],a0)
for(a1=t.N,a2=t.z,p=t.S,o=t.t,n=0;n<6;++n){m=B.ci[n]
l=m.a
k=m.b
j=r.$2(b,l)
if(j==null)continue
m=A.b([],o)
for(i=s.length,h=0;h<s.length;s.length===i||(0,A.F)(s),++h){g=r.$2(c.a(s[h].h(0,"figures")),l)
if(g!=null)m.push(g)}if(m.length===0)f=null
else{i=A.b([B.a.D(m,0,new A.kC(),p)],o)
m=A.b([m.length],o)
f=A.D(A.m(i),A.m(m))}B.a.n(q,A.p(["key",l,"value",j,"before",f,"better",f==null||k==null||f===j?null:j<f===k],a1,a2))}c=t.f
c=(c.b(b.h(0,"costs_p"))?c.a(b.h(0,"costs_p")):B.i).gP().am(0,new A.kD())
e=A.Y(c,c.$ti.i("q.E"))
B.a.K(e,new A.kE())
c=s.length
a0=A.b([],a0)
for(p=e.length,n=0;n<e.length;e.length===p||(0,A.F)(e),++n){d=e[n]
m=A.e(d.b)
i=A.e(b.h(0,"cost_p"))
if(i>0){g=A.b([m,1000],o)
i=A.b([i],o)
i=A.D(A.m(g),A.m(i))}else i=null
a0.push(A.p(["kind",d.a,"p",m,"x10",i],a1,a2))}return A.p(["lines",q,"earlier",c,"costs",a0,"next",A.vF(a4,q,a)],a1,a2)},
eV(a){var s
switch(a){case"profit_each_p":s=$.a?"\u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7 \u09b2\u09be\u09ad":"Profit of one bird"
break
case"fcr_x100":s=$.a?"\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af":"Feed for 1 kg"
break
case"death_x10":s=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b9\u09be\u09b0":"Deaths"
break
case"epef":s=$.a?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0 (EPEF)":"Score of the batch (EPEF)"
break
case"cost_per_kg_p":s=$.a?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a":"Cost of 1 kg"
break
case"gain_x10":s=$.a?"\u09a6\u09bf\u09a8\u09c7 \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7":"Gain in a day"
break
default:s=$.a?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u099b\u09bf\u09b2":"Days"
break}return s},
ca(a,b){var s,r,q=null
A:{if("profit_each_p"===a||"cost_per_kg_p"===a){s=A.N(b,q,!1)
break A}if("fcr_x100"===a){s=A.U(b,2,q)
r=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
r=s+" "+r
s=r
break A}if("death_x10"===a){s=A.U(b,1,q)+"%"
break A}if("age_days"===a){s=A.a2(b)
break A}if("gain_x10"===a){s=A.U(b,1,q)
r=$.a?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
r=s+" "+r
s=r
break A}s=A.u(A.x(b),q)
break A}return s},
vF(a,b,c){var s,r,q="fcr_x100",p=t.P.a(a.h(0,"figures")),o=A.b([],t.s),n=new A.kz(b),m=t.f
m=(m.b(p.h(0,"signs"))?m.a(p.h(0,"signs")):B.i).gP().am(0,new A.kx())
s=A.Y(m,m.$ti.i("q.E"))
B.a.K(s,new A.ky())
if(n.$1("death_x10")){if(s.length===0)m=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf, \u0986\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987\u0964 \u09aa\u09b0\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a\u09c7 \u0995\u09c0 \u09a6\u09c7\u0996\u09c7 \u09ae\u09b0\u099b\u09c7 \u09a4\u09be \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"More died than before, and no signs were written. Write them in the next batch."
else{m="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf\u0964 \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.cr(A.i(B.a.gC(s).a))+" ("+A.u(A.x(A.e(B.a.gC(s).b)),null)+"\u099f\u09bf)\u0964"
r="More died than before. Seen most: "+A.cr(A.i(B.a.gC(s).a)).toLowerCase()+" ("+A.i(B.a.gC(s).b)+")."
m=$.a?m:r}B.a.n(o,m)}if(n.$1(q))B.a.n(o,$.a?"\u09e7 \u0995\u09c7\u099c\u09bf \u0993\u099c\u09a8\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0997\u09c7\u099b\u09c7\u0964 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09be\u09a4\u09cd\u09b0\u09c7\u09b0 \u0989\u099a\u09cd\u099a\u09a4\u09be, \u0985\u09aa\u099a\u09af\u09bc \u0986\u09b0 \u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram took more feed. Look at the height of the feeders, at waste, and weigh more often.")
if(n.$1("cost_per_kg_p")&&!n.$1(q))B.a.n(o,$.a?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7, \u0995\u09bf\u09a8\u09cd\u09a4\u09c1 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09b0\u09bf\u09ae\u09be\u09a3 \u09ac\u09be\u09a1\u09bc\u09c7\u09a8\u09bf\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be, \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0986\u09b0 \u0985\u09a8\u09cd\u09af \u0996\u09b0\u099a \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram cost more, though not for more feed. Compare the price of chicks, of feed and the other costs.")
n=A.o(p.h(0,"missing_days"))
if((n==null?0:n)>0)B.a.n(o,$.a?"\u0995\u09bf\u099b\u09c1 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09a8\u09bf, \u09a4\u09be\u0987 \u09ab\u09b2 \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995\u0964":"Some days were not written, so the figures are estimates.")
return o},
uu(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.N,g=A.K(h,t.D)
for(s=A.bT(a.h(0,"past")),r=s.$ti,q=r.i("t(h.E)").a(new A.he(c)),s=s.gp(s),r=new A.aL(s,q,r.i("aL<h.E>")),q=t.P,p=t.X;r.j();){o=s.gm()
switch(b){case"hatchery":n=A.C(o.h(0,"hatchery_id"))
break
case"shed":n=A.C(o.h(0,"unit_id"))
break
case"season":n=A.vN(A.f(o.h(0,"placed_on")))
break
default:n=A.ut(a,o)
break}if(n!=null){m=g.h(0,n)
if(m==null){m=A.b([],p)
g.l(0,n,m)
n=m}else n=m
J.fk(n,q.a(o.h(0,"figures")))}}l=new A.hm(b,a)
k=new A.hk()
s=A.b([],p)
for(r=new A.a7(g,g.$ti.i("a7<1,2>")).gp(0),q=t.z;r.j();){j=r.d
p=j.a
o=l.$1(p)
if(o==null)o=$.a?"\u09a8\u09be\u09ae \u09a8\u09c7\u0987":"No name"
n=j.b
m=J.Q(n)
s.push(A.p(["key",p,"name",o,"batches",m.gk(n),"enough",m.gk(n)>=3,"fcr_x100",k.$2(n,new A.hf()),"death_x10",k.$2(n,new A.hg()),"profit_each_p",k.$2(n,new A.hh())],h,q))}r=t.dq
i=A.Y(new A.B(s,t.h1.a(new A.hi()),r),r.i("q.E"))
B.a.K(s,new A.hj(new A.ho()))
return A.p(["rows",s,"enough",i.length>=2,"least",3],h,q)},
ut(a,b){var s,r,q,p,o,n,m,l=t.P,k=l.a(b.h(0,"figures")).h(0,"feeds"),j=A.K(t.N,t.S)
if(!t.f.b(k))return null
for(s=k.gP(),s=s.gp(s),r=t.g;s.j();){q=s.gm()
p=r.a(a.h(0,"items"))
p=J.I(p==null?B.h:p,l)
o=p.$ti
n=A.af(new A.B(p,o.i("t(h.E)").a(new A.hc(q)),o.i("B<h.E>")),l)
if(n==null)continue
p=n.h(0,"maker")
m=A.f(p==null?n.h(0,"name"):p)
p=j.h(0,m)
if(p==null)p=0
j.l(0,m,p+A.e(q.b))}return j.a===0?null:new A.a7(j,j.$ti.i("a7<1,2>")).aA(0,new A.hd()).a},
tT(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=A.bT(a.h(0,"past")),j=k.$ti,i=j.i("B<h.E>")
i=A.pq(new A.B(k,j.i("t(h.E)").a(new A.fM(d)),i),5,i.i("q.E"))
j=A.E(i)
j=A.pc(i,j.i("r<d,@>(q.E)").a(new A.fN()),j.i("q.E"),t.P)
s=A.Y(j,A.E(j).i("q.E"))
r=new A.fP()
if(c==null){k=A.X(s)
q=r.$1(new A.aT(s,k.i("c(1)").a(new A.fO()),k.i("aT<1,c>")))}else q=c
k=t.t
j=A.b([],k)
for(i=s.length,p=0;p<s.length;s.length===i||(0,A.F)(s),++p){o=s[p]
if(A.a1(o.h(0,"cost_p"))&&A.e(o.h(0,"placed"))>0){n=A.b([A.e(o.h(0,"cost_p"))],k)
m=A.b([A.e(o.h(0,"placed"))],k)
j.push(A.D(A.m(n),A.m(m)))}}l=r.$1(j)
k=s.length
j=q==null
i=j?null:A.T(e,-q)
j=!j&&B.e.u(A.T(e,-q),A.f(a.h(0,"today")))<0
return A.p(["days",q,"batches",k,"place_on",i,"late",j,"each_p",l,"cost_p",l==null?null:l*b],t.N,t.z)},
pZ(a){var s,r,q,p,o,n,m,l,k=B.c.q(B.c.q(A.A(a+"T00:00:00Z").L(A.A("0622-07-19T00:00:00Z")).a,864e8)*1e4,3543671),j=t.X,i=A.b([],j)
for(s=k+3,r=t.N,q=t.z,p=k;p<=s;++p)for(o=0;o<3;++o){n=B.eA[o]
i.push(A.p(["what",n.a,"on",A.qh(n.c,n.b,p)],r,q))}m=A.T(a,540)
j=A.b([],j)
for(s=i.length,o=0;o<i.length;i.length===s||(0,A.F)(i),++o){l=i[o]
n=A.f(l.h(0,"on"))
if(n===a)n=0
else n=n<a?-1:1
if(n>0){n=A.f(l.h(0,"on"))
if(n===m)n=0
else n=n<m?-1:1
n=n<=0}else n=!1
if(n){n=A.aO(r,q)
n.B(0,l)
n.l(0,"name",A.tS(A.f(l.h(0,"what"))))
j.push(n)}}return j},
tS(a){var s
switch(a){case"ramadan":s=$.a?"\u09b0\u09ae\u099c\u09be\u09a8 \u09b6\u09c1\u09b0\u09c1":"Ramadan begins"
break
case"fitr":s=$.a?"\u0988\u09a6\u09c1\u09b2 \u09ab\u09bf\u09a4\u09b0":"Eid al-Fitr"
break
default:s=$.a?"\u0988\u09a6\u09c1\u09b2 \u0986\u099c\u09b9\u09be":"Eid al-Adha"
break}return s},
jP:function jP(a){this.a=a},
jT:function jT(){},
jU:function jU(a){this.a=a},
jQ:function jQ(a,b){this.a=a
this.b=b},
jR:function jR(a){this.a=a},
jS:function jS(){},
fW:function fW(a){this.a=a},
fR:function fR(a){this.a=a},
fS:function fS(){},
fT:function fT(a){this.a=a},
fU:function fU(a){this.a=a},
fV:function fV(){},
kB:function kB(a){this.a=a},
kF:function kF(){},
kC:function kC(){},
kD:function kD(){},
kE:function kE(){},
kz:function kz(a){this.a=a},
kA:function kA(a){this.a=a},
kx:function kx(){},
ky:function ky(){},
he:function he(a){this.a=a},
hm:function hm(a,b){this.a=a
this.b=b},
hn:function hn(a){this.a=a},
hk:function hk(){},
hl:function hl(){},
hf:function hf(){},
hg:function hg(){},
hh:function hh(){},
hi:function hi(){},
ho:function ho(){},
hj:function hj(a){this.a=a},
hc:function hc(a){this.a=a},
hd:function hd(){},
fM:function fM(a){this.a=a},
fN:function fN(){},
fP:function fP(){},
fQ:function fQ(){},
fO:function fO(){},
m(a){return B.a.D(a,$.cU(),new A.fX(),t.dG)},
D(a,b){var s=a.gbe(0),r=b.gbe(0),q=a.a?a.a6(0):a,p=b.a?b.a6(0):b,o=$.pT()
return s*r*q.ae(0,o).ad(0,p).Y(0,p.ae(0,o)).aB(0)},
b_(a){return J.oK(a,0,new A.fY(),t.S)},
u2(a,b,c,d,e){return A.e(d)-A.e(b)-A.e(a)-A.e(e)-A.e(c)},
ua(a,b){return A.e(b)*A.e(a)},
u7(a,b){var s,r
A.e(a)
A.e(b)
if(b>0){s=t.t
r=A.b([a,100],s)
s=A.b([b],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
qe(a,b,c,d){var s,r
A.e(c)
A.e(d)
A.e(a)
A.e(b)
if(c>0&&a>0&&b>0){s=t.t
r=A.b([10,d,d],s)
s=A.b([c,a,b],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
u4(a,b){var s,r
A.e(a)
A.e(b)
if(b>0){s=t.t
r=A.b([a,1000],s)
s=A.b([b],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
ud(a,b){var s=B.c.u(A.e(b),A.e(a))+1
if(!(s>=0&&s<3))return A.j(B.q,s)
return B.q[s]},
qf(a,b,c,d,e,f,g,h,i){var s,r
A.e(b)
A.e(a)
A.e(f)
A.e(d)
A.e(e)
A.e(g)
A.e(c)
A.e(h)
s=t.t
r=A.D(A.m(A.b([b,1e5-c,a+f,A.e(i)],s)).a7(0,A.m(A.b([b,1e5,a,h],s))).a7(0,A.m(A.b([b,1e5,d,e],s))).a7(0,A.m(A.b([g,1e8],s))),A.f5(1e8))
return new A.dJ(r>0?"keep":"sell",r)},
u1(a,b,c,d,e){var s,r,q,p,o,n=A.X(e),m=n.i("c(1)")
n=n.i("aT<1,c>")
s=A.b_(new A.aT(e,m.a(new A.h_()),n))
r=A.b_(new A.aT(e,m.a(new A.h0()),n))
n=A.b_(new A.aT(e,m.a(new A.h1()),n))
m=s>0
if(m){q=t.t
p=A.b([c,100],q)
q=A.b([s],q)
q=A.D(A.m(p),A.m(q))}else q=null
p=A.qe(a,c,d,s)
if(m){m=t.t
o=A.b([b,1000],m)
m=A.b([s],m)
m=A.D(A.m(o),A.m(m))}else m=null
return new A.e9([n,m,p,q,r,r-b,s])},
u9(a,b){var s,r
A.e(a)
A.e(b)
if(b>0){s=t.t
r=A.b([a,1000],s)
s=A.b([b],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
u8(a,b,c,d){var s,r
A.e(d)
A.e(b)
A.e(c)
A.e(a)
if(a>0){s=t.t
r=A.b([d,b,c],s)
s=A.b([1000,a],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
oM(a,b,c,d){var s,r
A.e(a)
A.e(b)
A.e(c)
A.e(d)
if(a>0){s=t.t
r=A.b([b+c+d],s)
s=A.b([a],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
ql(a,b,c,d){var s,r
A.e(a)
A.e(c)
A.e(d)
A.e(b)
s=a>c?a-c:0
r=t.t
s=A.b([s,b,12],r)
r=A.b([d,365],r)
return A.D(A.m(s),A.m(r))},
ub(a,b){var s,r
A.e(a)
A.e(b)
if(b>0){s=t.t
r=A.b([a,1000],s)
s=A.b([b],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
qc(a,b,c,d){A.e(b)
A.e(d)
A.e(a)
A.e(c)
if(d<=c)return 0
return b>d?B.c.Y((d-c)*a+b-d-1,b-d):null},
u6(a,b,c,d){var s,r
A.e(b)
A.e(a)
A.e(d)
s=t.t
r=A.b([A.e(c)-a,d],s)
s=A.b([10],s)
return b+A.D(A.m(r),A.m(s))},
u3(a,b,c,d){var s,r
A.f(d)
A.e(a)
A.e(c)
A.e(b)
s=A.T(d,a)
r=A.T(d,c-b)
return new A.dS(A.T(d,c),r,s)},
qj(a,b,c,d){var s
A.f(a)
A.C(c)
A.f(d)
A.e(b)
s=B.c.q(A.A((c==null?d:c)+"T00:00:00Z").L(A.A(a+"T00:00:00Z")).a,864e8)
return new A.dM(s>b?s-b:0,s)},
oN(a,b,c){var s
A.f(c)
A.e(a)
s=B.c.q(A.A(A.f(b)+"T00:00:00Z").L(A.A(c+"T00:00:00Z")).a,864e8)
return A.T(c,(s<=0?1:B.c.Y(s+a-1,a))*a)},
ue(a,b){var s,r
A.f(b)
s=A.e(a)+720
r=A.T(b,B.c.q(s,1440))
return new A.dN(B.c.E(s,1440),r)},
ug(a,b){var s,r
A.e(a)
s=t.t
r=A.b([a,a,A.e(b),45359237],s)
s=A.b([491611920],s)
return A.D(A.m(r),A.m(s))},
qa(a,b,c){var s,r
A.e(b)
A.e(c)
A.e(a)
if(a>0){s=t.t
r=A.b([c-b],s)
s=A.b([a],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
qh(a,b,c){A.e(c)
A.e(b)
A.e(a)
return A.T("1970-01-01",B.c.q(11*c+3,30)+354*c+30*b-B.c.q(b-1,2)+a+1948055-2440588)},
qb(a,b){var s
A.e(b)
A.e(a)
if(a>0)s=B.c.Y(b>0?b:0,a)
else s=null
return s},
u0(a,b){var s=t.t,r=A.b([A.e(b),A.e(a)],s)
s=A.b([1000],s)
return A.D(A.m(r),A.m(s))},
q9(a,b,c){var s,r,q,p
A.e(a)
A.e(b)
A.e(c)
s=b-a
r=a>0
if(r){q=t.t
p=A.b([s,1000],q)
q=A.b([a],q)
q=A.D(A.m(p),A.m(q))}else q=null
if(r&&c>0){r=t.t
p=A.b([s,365,100],r)
r=A.b([a,c],r)
r=A.D(A.m(p),A.m(r))}else r=null
return new A.dT(s,q,r)},
uf(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.b_(b)
if(d<=0||B.a.V(b,new A.h3()))return null
s=a<0?-1:1
r=Math.abs(a)
q=A.f5(r)
p=A.f5(d)
o=t.t
n=A.b([],o)
m=A.b([],o)
for(l=b.length,k=p.c===0,j=p.a,i=0;i<b.length;b.length===l||(0,A.F)(b),++i){h=q.ae(0,A.f5(b[i]))
if(k)A.ab(B.u)
B.a.n(n,h.aU(p).aB(0))
g=h.bw(p)
if(g.a)g=j?g.a7(0,p):g.ad(0,p)
B.a.n(m,g.aB(0))}l=A.b([],o)
for(f=0;f<b.length;++f)l.push(f)
B.a.K(l,new A.h4(m))
e=r-A.b_(n)
for(f=0;f<e;++f){if(!(f<l.length))return A.j(l,f)
r=l[f]
if(!(r<n.length))return A.j(n,r)
B.a.l(n,r,n[r]+1)}r=A.b([],o)
for(o=n.length,i=0;i<n.length;n.length===o||(0,A.F)(n),++i)r.push(n[i]*s)
return r},
u_(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.t,c=A.b([],d)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.F)(a),++r){q=a[r].b
if(q<0)c.push(q)}p=-A.b_(c)
o=A.b([0,0,0,0],d)
c=A.b([],t.e)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.F)(a),++r){n=a[r]
if(n.b>0)c.push(n)}B.a.K(c,new A.fZ())
for(s=c.length,q=b+"T00:00:00Z",m=null,r=0;r<c.length;c.length===s||(0,A.F)(c),++r){l=c[r]
k=l.b
j=p<k?p:k
i=k-j
p-=j
if(i===0)continue
h=l.a
g=A.A(q)
f=A.A(h+"T00:00:00Z")
e=B.c.q(g.b-f.b+1000*(g.a-f.a),864e8)
if(e<=30)g=0
else if(e<=60)g=1
else g=e<=90?2:3
B.a.l(o,g,o[g]+i)
if(m==null)m=h}d=A.b([],d)
for(c=a.length,r=0;r<a.length;a.length===c||(0,A.F)(a),++r)d.push(a[r].b)
d=A.b_(d)
c=o[0]
s=o[1]
q=o[2]
return new A.e8([d,m,o[3],c,s,q])},
qg(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.b([],t.p),b=t.t,a=A.b([],b),a0=A.b([],b)
for(s=0;s<a2.length;++s)a0.push(s)
for(r=A.ez(a1,0,t.x),q=J.a3(r.a),p=r.b,r=new A.aI(q,p,A.E(r).i("aI<1>")),o=a3+1;r.j();){n=r.c
n=n>=0?new A.y(p+n,q.gm()):A.ab(A.ag())
m=n.a
l=n.b
for(n=a0.length,k=l.b,j=l.a+"T00:00:00Z",i=o,h=null,g=0;g<a0.length;a0.length===n||(0,A.F)(a0),++g){s=a0[g]
if(!(s>=0&&s<a2.length))return A.j(a2,s)
f=A.A(a2[s].a+"T00:00:00Z")
e=A.A(j)
d=Math.abs(B.c.q(f.b-e.b+1000*(f.a-e.a),864e8))
if(!(s<a2.length))return A.j(a2,s)
if(a2[s].b===k&&d<i){i=d
h=s}}if(h==null)B.a.n(a,m)
else{B.a.n(c,A.b([m,h],b))
B.a.T(a0,h)}}r=A.b([],b)
for(q=a2.length,g=0;g<a2.length;a2.length===q||(0,A.F)(a2),++g)r.push(a2[g].b)
r=A.b_(r)
b=A.b([],b)
for(q=a1.length,g=0;g<a1.length;a1.length===q||(0,A.F)(a1),++g)b.push(a1[g].b)
return new A.dY([r-A.b_(b),a,a0,c])},
qi(a,b,c,d){var s=d*a,r=s-(b>0?b:0),q=r>0?r:0
return new A.dR(q,c==null?null:B.c.Y(q+c-1,c),s)},
q7(a,b){var s,r,q,p,o,n,m,l,k,j,i=A.K(t.N,t.S)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.F)(b),++r){q=b[r]
p=q.a
o=i.h(0,p)
if(o==null)o=0
i.l(0,p,o+q.b)}s=i.$ti.i("ad<1>")
s=A.Y(new A.ad(i,s),s.i("q.E"))
B.a.an(s)
p=s.length
n=a
m=n
l=null
k=null
r=0
for(;r<s.length;s.length===p||(0,A.F)(s),++r){j=s[r]
o=i.h(0,j)
o.toString
m+=o
if(l==null||m<n){l=j
n=m}if(m<0)k=k==null?j:k}return new A.e0([m,l,n,k])},
qk(a,b,c,d,e,f,g){var s,r
A.o(g)
A.e(b)
A.fd(e)
A.e(c)
A.e(d)
A.e(a)
A.e(f)
if(c>0&&g==null)s=null
else{s=g==null?0:g
r=t.t
s=A.b([c*s+d*b*100],r)
r=A.b([1e5],r)
r=A.D(A.m(s),A.m(r))
s=e?f:0
s=r+a+s}return s},
q8(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=t.N,j=t.S,i=A.p(["under",A.K(k,j),"over",A.K(k,j)],k,t.C)
for(k=d.length,s=0;s<d.length;d.length===k||(0,A.F)(d),++s){j=d[s].a
r=j[3]==="fcr"?b:a
q=i.h(0,j[2])
q.toString
p=!1
if(r!=null)if(j[2]==="under"?r<j[0]:r>j[0]){p=j[1]
o=q.h(0,j[3])
p=p>(o==null?0:o)}if(p)q.l(0,j[3],j[1])}k=new A.h2(e,i)
j=t.t
q=A.b([e,c],j)
j=A.b([1000],j)
n=A.D(A.m(q),A.m(j))
m=k.$1("under")
l=k.$1("over")
return new A.dW([m,l,n,n+m-l])},
qm(a,b,c,d,e,f){var s,r
if(d==="day"){s=t.t
r=A.b([f,e],s)
s=A.b([2],s)
s=A.D(A.m(r),A.m(s))}else{s=2*b
s=s>a?s-a:0
r=t.t
s=A.b([f,s],r)
r=A.b([2*c],r)
r=A.D(A.m(s),A.m(r))
s=r}return s},
qn(a,b,c,d,e){var s,r=t.t,q=A.b([a,b],r),p=A.b([1000],r),o=A.D(A.m(q),A.m(p))
p=A.b([e,c],r)
r=A.b([1000],r)
s=A.D(A.m(p),A.m(r))
return new A.dU(o,d-o+s,s)},
eo(a,b){var s
A.f(b)
A.o(a)
if(a==null)s=new A.cJ(null,null,!1)
else{s=A.T(b,a)
s=new A.cJ(A.T(b,a+1),s,!0)}return s},
uc(a,b,c){A.f(c)
A.f(b)
A.o(a)
return a==null||B.e.u(c,A.T(b,a))<=0},
h5(a,b,c){var s,r,q,p=t.gU,o=A.Y(new A.aU(a,p),p.i("q.E")),n=o.length<7,m=A.b_(o)
p=o.length
if(p<3||m<=0)return new A.cL([null,null,n,"none"])
s=c*p-m
p=t.t
r=A.b([m],p)
q=A.b([o.length],p)
q=A.D(A.m(r),A.m(q))
r=A.b([s,1000],p)
p=A.b([m],p)
p=A.D(A.m(r),A.m(p))
if(Math.abs(s)*100>=m*b)r=s<0?"low":"high"
else r="none"
return new A.cL([q,p,n,r])},
u5(a,b,c,d,e){var s
A.e(a)
A.o(b)
A.o(c)
A.o(e)
A.o(d)
if(!(b!=null&&a>b))s=c!=null&&e!=null&&d!=null&&c*e*1e6<a*d*9290304
else s=!0
return s},
ui(a,b,c,d){var s
A.e(c)
A.o(d)
A.e(b)
A.e(a)
s=!1
if(d!=null)if(c>=a)s=c>=(d<1?1:d)*b
return s},
T(a,b){return B.e.v(A.A(a+"T00:00:00Z").I(A.qt(b,0,0).a).H(),0,10)},
tZ(a,b){A.f(b)
return B.c.q(A.A(A.f(a)+"T00:00:00Z").L(A.A(b+"T00:00:00Z")).a,864e8)},
qd(a){var s=(A.e(a)+21600)*1000
if(s<-864e13||s>864e13)A.ab(A.ai(s,-864e13,864e13,"millisecondsSinceEpoch",null))
return B.e.v(new A.bj(s,0,!0).H(),0,10)},
uh(a,b){A.e(b)
A.e(a)
return b>a?b:a},
fX:function fX(){},
fY:function fY(){},
h_:function h_(){},
h0:function h0(){},
h1:function h1(){},
h3:function h3(){},
h4:function h4(a){this.a=a},
fZ:function fZ(){},
h2:function h2(a,b){this.a=a
this.b=b},
hq(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
uw(a,b){var s,r=t.P,q=A.Y(A.hq(a.h(0,"batches")),r)
B.a.B(q,A.hq(a.h(0,"past")))
s=A.X(q)
return A.af(new A.B(q,s.i("t(1)").a(new A.hp(b)),s.i("B<1>")),r)},
ht(a){var s,r,q,p=A.b([],t.t)
for(s=A.hq(a.h(0,"gave")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(J.n(q.h(0,"kind"),"feed"))p.push(J.n(q.h(0,"way"),"in")?A.e(q.h(0,"qty")):-A.e(q.h(0,"qty")))}return B.a.D(p,0,new A.hu(),t.S)},
hv(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=b.h(0,"ours")
if(t.P.b(g))return g
s=A.uw(a,b)
s=s==null?null:s.h(0,"figures")
t.c9.a(s)
if(s==null||b.h(0,"fee_p")==null)return null
r=A.o(s.h(0,"sold_g"))
if(r==null)r=0
q=A.o(s.h(0,"live_g"))
if(q==null){q=A.e(s.h(0,"left"))
p=A.o(s.h(0,"avg_g"))
q*=p==null?0:p}o=r+q
q=A.e(b.h(0,"fee_p"))
r=A.o(s.h(0,"fcr_x100"))
p=A.o(s.h(0,"death_x10"))
n=A.b([],t.dT)
for(m=A.hq(b.h(0,"steps")),l=m.$ti,m=new A.k(m,m.gk(0),l.i("k<h.E>")),l=l.i("h.E");m.j();){k=m.d
if(k==null)k=l.a(k)
j=A.f(k.h(0,"what"))
i=A.f(k.h(0,"way"))
n.push(new A.cK([A.e(k.h(0,"at")),A.e(k.h(0,"p")),i,j]))}h=A.q8(p,r,q,n,o)
r=A.o(s.h(0,"sold"))
if(r==null)r=0
q=h.a
return A.p(["birds",r+A.e(s.h(0,"left")),"weight_g",o,"feed_g",A.ht(b),"fee_p",q[2],"bonus_p",q[0],"cut_p",q[1],"amount_p",q[3]],t.N,t.z)},
ux(a,b){var s,r,q,p,o,n,m,l,k,j=A.hv(a,b),i=t.c9.a(b.h(0,"settled"))
if(j==null)return B.e2
s=A.b([],t.fH)
r=$.a
q=r?"\u09ae\u09c1\u09b0\u0997\u09bf":"Birds"
p=r?"\u09ae\u09cb\u099f \u0993\u099c\u09a8":"Weight"
o=r?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af":"Feed of the company"
n=r?"\u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Fee"
m=r?"\u09ac\u09cb\u09a8\u09be\u09b8":"Bonus"
l=r?"\u0995\u09be\u099f\u09be":"Cut"
r=r?"\u09aa\u09be\u0993\u09a8\u09be":"To be paid"
r=[new A.al("birds",q,new A.hr()),new A.al("weight_g",p,A.tb()),new A.al("feed_g",o,A.tb()),new A.al("fee_p",n,A.oH()),new A.al("bonus_p",m,A.oH()),new A.al("cut_p",l,A.oH()),new A.al("amount_p",r,A.oH())]
l=r.length
k=0
for(;k<l;++k){q={}
p=r[k]
q.a=q.b=q.c=null
q.c=p.a
q.b=p.b
q.a=p.c
s.push(new A.hs(q,j,i).$0())}return s},
qp(a){var s,r
switch(a){case"flocks":s=$.a
r=s?"\u09ac\u09cd\u09af\u09be\u099a \u0993 \u09ae\u09c3\u09a4\u09cd\u09af\u09c1":"Batches and deaths"
r=new A.bw(s?"\u09ac\u09af\u09bc\u09b8, \u0995\u09a4\u099f\u09bf \u0986\u099b\u09c7, \u0995\u09a4 \u09ae\u09b0\u09c7\u099b\u09c7":"Age, how many there are, how many died",r)
s=r
break
case"growth":s=$.a
r=s?"\u0993\u099c\u09a8 \u0993 FCR":"Weight and FCR"
r=new A.bw(s?"\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u0993 \u0996\u09be\u09a6\u09cd\u09af\u09c7 \u09ae\u09be\u0982\u09b8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"The last weight, and feed for meat",r)
s=r
break
case"feed":s=$.a
r=s?"\u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09ae\u099c\u09c1\u09a6":"Feed in store"
r=new A.bw(s?"\u0995\u09a4 \u0986\u099b\u09c7, \u0995\u09a4 \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7":"How much there is and for how many days",r)
s=r
break
case"sale":s=$.a
r=s?"\u0995\u09ac\u09c7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Day of sale"
r=new A.bw(s?"\u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8, \u09af\u09be \u0986\u09aa\u09a8\u09bf \u09a0\u09bf\u0995 \u0995\u09b0\u09c7\u099b\u09c7\u09a8":"The day on which you want to sell",r)
s=r
break
default:s=$.a
r=s?"\u09a4\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7 \u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be":"Debts with them"
r=new A.bw(s?"\u09b6\u09c1\u09a7\u09c1 \u09a4\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7 \u0986\u09aa\u09a8\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"Only the account between the two of you",r)
s=r
break}return s},
qo(a){var s=t.g.a(a.h(0,"clients"))
if(s==null)s=B.h
return J.I(s,t.P)},
ul(a,b){var s=A.qo(a),r=s.$ti
return A.af(new A.B(s,r.i("t(h.E)").a(new A.h9(b)),r.i("B<h.E>")),t.P)},
uj(a){var s=t.g.a(a.h(0,"batches"))
if(s==null)s=B.h
return J.I(s,t.P)},
uk(a){var s,r,q,p="days",o=a.h(0,"feed")
A:{s=t.f.b(o)
if(s){r=A.a1(o.h(0,p))
q=o}else{q=null
r=!1}if(r){s="\u0996\u09be\u09a6\u09cd\u09af "+A.a2(A.e(q.h(0,p)))+" \u099a\u09b2\u09ac\u09c7"
r="feed for "+A.a2(A.e(q.h(0,p)))
s=$.a?s:r
break A}if(s){s="\u0996\u09be\u09a6\u09cd\u09af "+A.a5(A.e(o.h(0,"g")))
r="feed "+A.a5(A.e(o.h(0,"g")))
s=$.a?s:r
break A}s=null
break A}return s},
oP(a){var s=A.Y(A.qo(a),t.P)
B.a.K(s,new A.hb(a))
return s},
un(a){var s,r,q,p,o=A.b([],t.X)
for(s=A.oP(a),r=s.length,q=0;q<s.length;s.length===r||(0,A.F)(s),++q){p=s[q]
if(A.oO(a,p)<=13)o.push(p)}return o},
oO(a,b){var s,r,q,p,o=t.Y.a(b.h(0,"feed")),n=A.o(o==null?null:o.h(0,"days"))
if(n!=null&&n<=3)return n
o=A.b([],t.t)
for(s=A.uj(b),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(typeof q.h(0,"sell_on")=="string"){p=A.f(a.h(0,"today"))
q=A.A(A.f(q.h(0,"sell_on"))+"T00:00:00Z")
p=A.A(p+"T00:00:00Z")
o.push(B.c.q(q.b-p.b+1000*(q.a-p.a),864e8))}}B.a.an(o)
if(o.length===0)o=1e5
else o=10+(B.a.gC(o)<0?0:B.a.gC(o))
return o},
um(a,b){var s,r,q,p="avg_g",o=null,n="dead",m=J.n(a.h(0,"kind"),"visit"),l=A.b([A.C(a.h(0,"flock"))],t.m)
if(m)l.push(A.C(a.h(0,"who")))
if(A.a1(a.h(0,p))){s="\u0993\u099c\u09a8 "+A.a5(A.e(a.h(0,p)))
r="weight "+A.a5(A.e(a.h(0,p)))
l.push($.a?s:r)}if(A.a1(a.h(0,n))){s="\u09ae\u09c3\u09a4 "+A.u(A.x(A.e(a.h(0,n))),o)
r=A.i(a.h(0,n))+" dead"
l.push($.a?s:r)}if(A.a1(a.h(0,"g")))l.push(A.a5(A.e(a.h(0,"g"))))
l.push(A.C(a.h(0,"vehicle")))
s=t.E
q=new A.B(new A.aU(l,s),s.i("t(q.E)").a(new A.ha()),s.i("B<q.E>")).G(0,", ")
l=m?"ui/note-pencil":"ui/truck"
if(m){s=A.C(a.h(0,"advice"))
if(s==null)s=$.a?"\u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8":"A visit"}else{s=A.u(A.x(A.e(a.h(0,"birds"))),o)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be \u09b9\u09ac\u09c7"
r=A.u(A.x(A.e(a.h(0,"birds"))),o)+" birds are to be lifted"
s=$.a?s:r}r=q.length===0?o:q
return new A.by([l,s,r,A.av(A.f(m?a.h(0,"on"):a.h(0,"until")),b)])},
hp:function hp(a){this.a=a},
hu:function hu(){},
hr:function hr(){},
hs:function hs(a,b,c){this.a=a
this.b=b
this.c=c},
h9:function h9(a){this.a=a},
hb:function hb(a){this.a=a},
ha:function ha(){},
qu(a){var s
switch(a){case"cracked":s=$.a?"\u09ab\u09be\u099f\u09be":"Cracked"
break
case"small":s=$.a?"\u099b\u09cb\u099f":"Small"
break
case"dirty":s=$.a?"\u09a8\u09cb\u0982\u09b0\u09be":"Dirty"
break
default:s=$.a?"\u09ad\u09be\u09b2\u09cb":"Good"
break}return s},
oS(a){return J.I(t.j.a(a.h(0,"days")),t.P)},
oT(a,b){var s=A.o(a.h(0,b))
return s==null?0:s},
uI(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g="eggs",f=A.q1(a,b),e=A.o(t.P.a(a.h(0,"figures")).h(0,"lay_hens"))
if(e==null)e=0
s=A.b([],t.X)
for(r=A.oS(a),q=r.$ti,r=new A.k(r,r.gk(0),q.i("k<h.E>")),q=q.i("h.E"),p=t.N,o=t.z,n=e>0,m=t.t;r.j();){l=r.d
if(l==null)l=q.a(l)
k=A.o(l.h(0,g))
if((k==null?0:k)>0){k=l.h(0,"on")
j=l.h(0,g)
i=A.o(l.h(0,g))
if(i==null)i=0
h=f.h(0,l.h(0,"on"))
if(h==null)h=0
if(h>0){i=A.b([i,1000],m)
h=A.b([h],m)
h=A.D(A.m(i),A.m(h))
i=h}else i=null
l=A.o(l.h(0,g))
if(l==null)l=0
if(n){l=A.b([l,1000],m)
h=A.b([e],m)
h=A.D(A.m(l),A.m(h))
l=h}else l=null
s.push(A.p(["on",k,"eggs",j,"alive_x10",i,"start_x10",l],p,o))}}return s},
uJ(a,b){var s,r,q,p,o,n,m,l,k,j,i=t.S
i=A.K(i,i)
s=b==null?null:b.h(0,"days")
r=t.g
r.a(s)
if(s==null)s=B.h
s=J.I(s,t.f)
q=s.$ti
s=new A.k(s,s.gk(0),q.i("k<h.E>"))
q=q.i("h.E")
while(s.j()){p=s.d
if(p==null)p=q.a(p)
if(p.h(0,"lay_x10")!=null)i.l(0,B.c.q(A.e(p.h(0,"day")),7),A.e(p.h(0,"lay_x10")))}s=A.b([],t.X)
r=r.a(a.h(0,"lay_weeks"))
if(r==null)r=B.h
r=J.I(r,t.P)
q=r.$ti
r=new A.k(r,r.gk(0),q.i("k<h.E>"))
p=t.N
o=t.z
q=q.i("h.E")
n=t.t
while(r.j()){m=r.d
if(m==null)m=q.a(m)
l=m.h(0,"week")
k=A.e(m.h(0,"eggs"))
j=A.e(m.h(0,"hen_days"))
if(j>0){k=A.b([k,1000],n)
j=A.b([j],n)
j=A.D(A.m(k),A.m(j))
k=j}else k=null
s.push(A.p(["week",l,"x10",k,"standard_x10",i.h(0,m.h(0,"week"))],p,o))}return s},
uD(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g="feed_p",f=t.P.a(a.h(0,"figures")),e=t.f,d=e.b(a.h(0,"plan"))?e.a(a.h(0,"plan")):B.i,c=A.C(f.h(0,"lay_from"))
if(c==null||f.h(0,"cost_p")==null)return null
s=A.T(b,-29)
r=B.e.u(c,s)>0?c:s
e=A.oS(a)
q=e.$ti
p=q.i("B<h.E>")
o=A.Y(new A.B(e,q.i("t(h.E)").a(new A.hH(r)),p),p.i("q.E"))
e=new A.hI(o)
n=e.$1("eggs")
m=B.c.q(A.A(b+"T00:00:00Z").L(A.A(r+"T00:00:00Z")).a,864e8)+1
l=A.o(d.h(0,"lay_months"))
k=A.o(f.h(0,"rear_p"))
if(k==null)k=0
if(l==null)j=null
else{q=A.o(d.h(0,"end_p"))
j=A.ql(k,m,q==null?0:q,l)}q=e.$1(g)
p=e.$1("other_p")
i=e.$1(g)
h=e.$1("other_p")
return A.p(["days",m,"eggs",n,"feed_p",q,"other_p",p,"rear_p",j,"rear_all_p",k,"each_p",A.oM(n,i,h,j==null?0:j),"feed_each_p",A.oM(n,e.$1(g),0,0)],t.N,t.z)},
uH(a){var s,r,q,p,o,n,m,l,k,j,i=t.P,h=i.a(a.h(0,"figures")).h(0,"egg_store"),g=A.b([],t.X),f=t.f
if(!f.b(h))return g
for(s=t.j,r=t.N,q=t.z,p=0;p<4;++p){o=B.G[p]
n=A.o(h.h(0,o))
if(n==null)n=0
for(m=J.I(s.a(a.h(0,"days")),i),l=m.$ti.i("aV<h.E>"),m=new A.aV(m,l),m=new A.k(m,m.gk(0),l.i("k<a4.E>")),l=l.i("a4.E");m.j();){k=m.d
if(k==null)k=l.a(k)
if(n<=0)break
j=A.o((f.b(k.h(0,"grades"))?f.a(k.h(0,"grades")):B.i).h(0,o))
if(j==null)j=0
if(j<=0)continue
k=k.h(0,"on")
B.a.n(g,A.p(["grade",o,"on",k,"n",j<n?j:n],r,q))
n-=j}if(n>0)B.a.n(g,A.p(["grade",o,"on",null,"n",n],r,q))}B.a.K(g,new A.hQ())
return g},
uE(a,b,c){var s,r,q,p,o,n,m
if(c==null||c<1)return null
s=new A.hK(b,a)
r=s.$3$times(0,"eggs",100)
q=s.$3$times(28,"eggs",100)
p=s.$2(0,"feed_p")
if(r==null||p==null)return null
s=t.t
o=A.b([p,100],s)
n=A.b([c],s)
m=A.D(A.m(o),A.m(n))
n=A.b([r,c],s)
s=A.b([100],s)
s=A.D(A.m(n),A.m(s))
n=q==null
if(n&&r>m)o=null
else o=A.qc(28,n?r:q,m,r)
return A.p(["eggs_x100",r,"need_x100",m,"feed_p",p,"income_p",s,"known",!n,"days",o],t.N,t.z)},
uF(a,b){var s,r,q=A.o(a.h(0,"days"))
if(q===0)return $.a?"\u098f\u0996\u09a8\u0987 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09b8\u09ae\u09be\u09a8 \u09ac\u09be \u09a8\u09bf\u099a\u09c7\u0964 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09a5\u09be \u09ad\u09be\u09ac\u09be\u09b0 \u09b8\u09ae\u09af\u09bc\u0964":"The eggs already bring no more than the feed costs. Time to think of selling the hens."
if(q==null){if(a.h(0,"known")===!0)s=$.a?"\u09a1\u09bf\u09ae \u0995\u09ae\u099b\u09c7 \u09a8\u09be, \u0986\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u098f\u0996\u09a8 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09be\u09b0\u09a3 \u09a8\u09c7\u0987\u0964":"The laying is not falling and pays the feed. No reason to sell the hens now."
else s=$.a?"\u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09a5\u09be\u0995\u09ac\u09c7 \u09a4\u09be \u09ac\u09b2\u09a4\u09c7 \u0986\u09b0\u0993 \u099a\u09be\u09b0 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09be\u0997\u09ac\u09c7\u0964":"The eggs pay the feed. For how long can be said after four more weeks."
return s}if(q>365)s=$.a?"\u098f\u0995 \u09ac\u099b\u09b0\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7 \u09a8\u09be\u0964":"It stays above the cost of feed for more than a year."
else{s="\u098f\u09ad\u09be\u09ac\u09c7 \u0995\u09ae\u09b2\u09c7 "+A.M(A.T(b,q))+"-\u098f\u09b0 \u09a6\u09bf\u0995\u09c7 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7\u0964"
r="Falling like this, the eggs stop paying the feed around "+A.M(A.T(b,q))+"."
s=$.a?s:r}return s},
uG(a,b){var s,r,q,p,o,n="placed_on",m=null,l=a.h(0,"plan"),k=A.f(a.h(0,n)),j=B.c.q(A.A(b+"T00:00:00Z").L(A.A(k+"T00:00:00Z")).a,864e8)
k=t.f
if(k.b(l)){s=t.g.a(l.h(0,"light"))
if(s==null)s=B.h}else s=B.h
s=A.Y(J.I(s,k),k)
B.a.K(s,new A.hN())
if(s.length===0)return m
r=A.X(s)
q=r.i("t(1)")
r=r.i("B<1>")
p=A.d4(new A.B(s,q.a(new A.hO(j)),r),k)
o=A.af(new A.B(s,q.a(new A.hP(j)),r),k)
k=p==null?m:p.h(0,"min")
s=o==null
r=s?m:o.h(0,"min")
return A.p(["now_min",k,"next_min",r,"next_on",s?m:A.T(A.f(a.h(0,n)),A.e(o.h(0,"day")))],t.N,t.z)},
oU(a){var s,r,q=B.c.E(a,60)
if(q===0){q=B.c.q(a,60)
s=A.u(A.x(q),null)+" \u0998\u09a3\u09cd\u099f\u09be"
q=""+q+" hours"
if($.a)q=s}else{s=B.c.q(a,60)
r=A.u(A.x(s),null)+" \u0998\u09a3\u09cd\u099f\u09be "+A.u(A.x(q),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
q=""+s+" h "+q+" min"
if($.a)q=r}return q},
qD(a){var s
switch(a){case"hen":s=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf":"Hen"
break
case"duck":s=$.a?"\u09b9\u09be\u0981\u09b8":"Duck"
break
case"quail":s=$.a?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break
default:s=$.a?"\u0985\u09a8\u09cd\u09af \u09aa\u09be\u0996\u09bf":"Other birds"
break}return s},
hH:function hH(a){this.a=a},
hI:function hI(a){this.a=a},
hJ:function hJ(a){this.a=a},
hQ:function hQ(){},
hK:function hK(a,b){this.a=a
this.b=b},
hL:function hL(a,b,c){this.a=a
this.b=b
this.c=c},
hM:function hM(a){this.a=a},
hN:function hN(){},
hO:function hO(a){this.a=a},
hP:function hP(a){this.a=a},
yi(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="weight_g",e=A.f(a.h(0,"placed_on")),d=t.P,c=J.I(t.j.a(a.h(0,"days")),d),b=A.b([],t.dA)
for(s=c.$ti,r=new A.k(c,c.gk(0),s.i("k<h.E>")),s=s.i("h.E"),q=e+"T00:00:00Z";r.j();){p=r.d
if(p==null)p=s.a(p)
if(p.h(0,f)!=null){o=A.A(A.f(p.h(0,"on"))+"T00:00:00Z")
n=A.A(q)
b.push(new A.dL(B.c.q(o.b-n.b+1000*(o.a-n.a),864e8),A.e(p.h(0,f))))}}if(b.length===0)return B.e4
m=d.a(a.h(0,"figures"))
l=A.e(m.h(0,"placed"))
k=!1
if(J.n(a.h(0,"counted_from"),e)){d=A.o(m.h(0,"sold"))
if((d==null?0:d)===0){d=A.o(m.h(0,"moved"))
d=(d==null?0:d)===0&&A.e(m.h(0,"age_days"))<=60
k=d}}j=new A.ov(c,e)
d=A.b([],t.f3)
for(i=0;i<b.length;i=g){h=b[i].a
g=i+1
for(;;){s=b.length
if(i===s-1){if(!(i<s))return A.j(b,i)
s=b[i].a+1}else{if(!(g<s))return A.j(b,g)
s=b[g].a}if(!(h<s))break
d.push(new A.ou(b,i,h,k,j,l).$0());++h}}return d},
ov:function ov(a,b){this.a=a
this.b=b},
ow:function ow(a,b){this.a=a
this.b=b},
ox:function ox(a){this.a=a},
ou:function ou(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aH(a,b,c){return new A.ax(c,a,b)},
aq(a){var s=$.a,r=s?"\u09ae\u09a8\u09c7 \u09b0\u09be\u0996\u09be\u09b0 \u0995\u09a5\u09be":"Note",q=a>1?"long":"text"
return new A.l("note",r,q,!1,"",0,0,null,s?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional",B.d,null,B.b,null)},
a8(a,b,c,d){var s=$.a?"\u099f\u09be\u0995\u09be":"taka"
return new A.l(a,b,"number",d,s,2,d?1:0,"ui/coins",c,B.d,null,B.b,null)},
qy(a,b,c){var s="known",r=A.b([],t.M),q=t.Y.a(a.h(0,s))
q=q==null?null:q.h(0,b)
t.g.a(q)
if(J.oL(q==null?B.h:q))r.push(new A.l(s,c,s,!1,"",0,0,null,$.a?"\u09ac\u09c7\u099b\u09c7 \u09a8\u09bf\u09b2\u09c7 \u09a8\u09bf\u099a\u09c7\u09b0 \u0998\u09b0\u0997\u09c1\u09b2\u09cb \u09b8\u09c2\u09a4\u09cd\u09b0\u09b8\u09b9 \u09ad\u09b0\u09c7 \u09af\u09be\u09ac\u09c7":"Choose one and the fields below fill in, with their source",B.d,b,B.b,null))
return r},
uO(a,b,c){var s,r,q,p,o,n,m="medicine",l="source",k="most_x10",j=b==="treatment.save",i=j?m:"nutrient",h=t.Y.a(a.h(0,"known"))
i=h==null?null:h.h(0,i)
t.g.a(i)
if(i==null)i=B.h
h=t.P
i=J.I(i,h)
s=i.$ti
r=A.af(new A.B(i,s.i("t(h.E)").a(new A.iW(c)),s.i("B<h.E>")),h)
if(r==null)return A.p(["known",null],t.N,t.z)
q=t.f.a(r.h(0,"values"))
i=t.N
h=t.z
s=A.K(i,h)
s.l(0,"known",c)
if(j){i=A.K(i,h)
i.l(0,m,new A.aU([r.h(0,"name"),r.h(0,"maker")],t.c0).G(0,", "))
for(p=0;p<4;++p){o=B.ec[p]
i.l(0,o,q.h(0,o))}i.l(0,"period_source",B.a.V(A.b(["meat_days","milk_days","egg_days"],t.s),new A.iX(q))?r.h(0,l):null)
s.B(0,i)}else{i=A.K(i,h)
for(p=0;p<8;++p){n=B.o[p]
i.l(0,"values."+n,q.h(0,n))}i.l(0,k,q.h(0,k))
i.l(0,l,r.h(0,l))
s.B(0,i)}return s},
bm(){var s,r,q=null,p=$.a?"\u0995\u09cb\u09a8 \u09b9\u09be\u09a4\u09c7":"Which purse",o=A.b([],t.Q)
for(s=0;s<4;++s){r=B.dS[s]
o.push(new A.ax(q,r,A.df(r)))}return new A.l("account",p,"pick",!1,"",0,0,q,q,o,q,B.b,q)},
oX(a){var s
switch(a){case"footbath":s=$.a?"\u09ab\u09c1\u099f\u09ac\u09be\u09a5\u09c7 \u09a4\u09be\u099c\u09be \u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u0986\u099b\u09c7":"The footbath is fresh"
break
case"shoes":s=$.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u099c\u09a8\u09cd\u09af \u0986\u09b2\u09be\u09a6\u09be \u099c\u09c1\u09a4\u09be":"Shoes of its own for each shed"
break
case"rats":s=$.a?"\u0987\u0981\u09a6\u09c1\u09b0 \u09ac\u09be \u0987\u0981\u09a6\u09c1\u09b0\u09c7\u09b0 \u0997\u09b0\u09cd\u09a4 \u09a8\u09c7\u0987":"No rats and no holes of rats"
break
case"wild_birds":s=$.a?"\u09ac\u09c1\u09a8\u09cb \u09aa\u09be\u0996\u09bf \u09a2\u09c1\u0995\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7 \u09a8\u09be":"Wild birds cannot get in"
break
case"fence":s=$.a?"\u09ac\u09c7\u09a1\u09bc\u09be, \u099c\u09be\u09b2 \u0993 \u09a6\u09b0\u099c\u09be \u09a0\u09bf\u0995":"Fence, net and door are whole"
break
case"dead_out":s=$.a?"\u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1 \u09b8\u09b0\u09be\u09a8\u09cb":"The dead are taken away"
break
case"water_clean":s=$.a?"\u09aa\u09be\u09a8\u09bf\u09b0 \u099f\u09cd\u09af\u09be\u0982\u0995 \u0993 \u09aa\u09be\u09a4\u09cd\u09b0 \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0":"Water tank and drinkers are clean"
break
default:s=$.a?"\u09ac\u09be\u0987\u09b0\u09c7\u09b0 \u09b2\u09cb\u0995\u09c7\u09b0 \u09a8\u09be\u09ae \u0996\u09be\u09a4\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Visitors are in the book"
break}return s},
j5(a){var s
switch(a){case"eats_less":s=$.a?"\u0995\u09ae \u0996\u09be\u09af\u09bc, \u099c\u09be\u09ac\u09b0 \u0995\u09be\u099f\u09c7 \u09a8\u09be":"Eats less, no cud"
break
case"milk_less":s=$.a?"\u09a6\u09c1\u09a7 \u09b9\u09a0\u09be\u09ce \u0995\u09ae":"Suddenly less milk"
break
case"hot":s=$.a?"\u0997\u09be \u0997\u09b0\u09ae":"Hot to the touch"
break
case"lying":s=$.a?"\u09b6\u09c1\u09af\u09bc\u09c7 \u09a5\u09be\u0995\u09c7, \u0989\u09a0\u09a4\u09c7 \u099a\u09be\u09af\u09bc \u09a8\u09be":"Lies down and does not get up"
break
case"limps":s=$.a?"\u0996\u09c1\u0981\u09a1\u09bc\u09bf\u09af\u09bc\u09c7 \u09b9\u09be\u0981\u099f\u09c7":"Limps"
break
case"dung":s=$.a?"\u09aa\u09be\u09a4\u09b2\u09be \u09ac\u09be \u09b0\u0995\u09cd\u09a4 \u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be":"Loose or bloody dung"
break
case"bloat":s=$.a?"\u09aa\u09c7\u099f \u09ab\u09cb\u09b2\u09be":"Swollen belly"
break
case"cough":s=$.a?"\u0995\u09be\u09b6\u09bf, \u09b6\u09cd\u09ac\u09be\u09b8\u0995\u09b7\u09cd\u099f":"Cough, trouble breathing"
break
case"nose":s=$.a?"\u09a8\u09be\u0995 \u09ac\u09be \u099a\u09cb\u0996 \u09a6\u09bf\u09af\u09bc\u09c7 \u09aa\u09be\u09a8\u09bf":"Nose or eyes run"
break
case"mouth":s=$.a?"\u09ae\u09c1\u0996\u09c7 \u0998\u09be \u09ac\u09be \u09b2\u09be\u09b2\u09be":"Sores in the mouth, drooling"
break
case"skin":s=$.a?"\u099a\u09be\u09ae\u09a1\u09bc\u09be\u09af\u09bc \u0997\u09c1\u099f\u09bf \u09ac\u09be \u0998\u09be":"Lumps or sores on the skin"
break
case"udder":s=$.a?"\u0993\u09b2\u09be\u09a8 \u09ab\u09cb\u09b2\u09be \u09ac\u09be \u09b6\u0995\u09cd\u09a4":"Udder swollen or hard"
break
default:s=A.cr(a)
break}return s},
uR(a){var s
A:{if("eats_less"===a){s="farm/hay"
break A}if("milk_less"===a){s="farm/milk-can"
break A}if("hot"===a){s="ui/thermometer-simple"
break A}if("lying"===a||"limps"===a){s="farm/cow"
break A}if("dung"===a){s="farm/dung"
break A}if("bloat"===a){s="farm/belly"
break A}if("cough"===a){s="ui/wind"
break A}if("nose"===a){s="ui/drop"
break A}if("mouth"===a||"skin"===a){s="ui/first-aid-kit"
break A}if("udder"===a){s="farm/drinker"
break A}s=A.q2(a)
break A}return s},
j4(a){var s
switch(a){case"energy":s=$.a?"\u09b6\u0995\u09cd\u09a4\u09bf (\u0995\u09bf\u09b2\u09cb\u0995\u09cd\u09af\u09be\u09b2\u09b0\u09bf/\u0995\u09c7\u099c\u09bf)":"Energy (kcal/kg)"
break
case"protein":s=$.a?"\u0986\u09ae\u09bf\u09b7":"Protein"
break
case"fibre":s=$.a?"\u0986\u0981\u09b6":"Fibre"
break
case"calcium":s=$.a?"\u0995\u09cd\u09af\u09be\u09b2\u09b8\u09bf\u09af\u09bc\u09be\u09ae":"Calcium"
break
case"phosphorus":s=$.a?"\u09ab\u09b8\u09ab\u09b0\u09be\u09b8":"Phosphorus"
break
case"lysine":s=$.a?"\u09b2\u09be\u0987\u09b8\u09bf\u09a8":"Lysine"
break
case"methionine":s=$.a?"\u09ae\u09bf\u09a5\u09bf\u0993\u09a8\u09bf\u09a8":"Methionine"
break
default:s=$.a?"\u09b6\u09c1\u0995\u09a8\u09be \u0985\u0982\u09b6":"Dry matter"
break}return s},
bn(a,b){var s,r=a+":"+b
A:{if("paper:registration"===r){s=$.a?"\u0996\u09be\u09ae\u09be\u09b0 \u09a8\u09bf\u09ac\u09a8\u09cd\u09a7\u09a8":"Registration of the farm"
break A}if("paper:licence"===r){s=$.a?"\u099f\u09cd\u09b0\u09c7\u09a1 \u09b2\u09be\u0987\u09b8\u09c7\u09a8\u09cd\u09b8":"Trade licence"
break A}if("paper:permit"===r){s=$.a?"\u0985\u09a8\u09c1\u09ae\u09a4\u09bf \u09ac\u09be \u099b\u09be\u09a1\u09bc\u09aa\u09a4\u09cd\u09b0":"Permit"
break A}if("paper:insurance"===r){s=$.a?"\u09ac\u09bf\u09ae\u09be":"Insurance"
break A}if("paper:test"===r){s=$.a?"\u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be\u09b0 \u09b8\u09a8\u09a6":"Certificate of a test"
break A}if("visitor:person"===r){s=$.a?"\u09ae\u09be\u09a8\u09c1\u09b7":"A person"
break A}if("visitor:vehicle"===r){s=$.a?"\u0997\u09be\u09a1\u09bc\u09bf":"A vehicle"
break A}if("visitor:trays"===r){s=$.a?"\u09a1\u09bf\u09ae\u09c7\u09b0 \u099f\u09cd\u09b0\u09c7":"Egg trays"
break A}if("isolate:new"===r){s=$.a?"\u09a8\u09a4\u09c1\u09a8 \u098f\u09b8\u09c7\u099b\u09c7":"New here"
break A}if("isolate:sick"===r){s=$.a?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5":"Sick"
break A}if("isolate:suspect"===r){s=$.a?"\u09b0\u09cb\u0997\u09c7\u09b0 \u09b8\u09a8\u09cd\u09a6\u09c7\u09b9":"A disease is suspected"
break A}if("waste:dung"===r||"sale:dung"===r){s=$.a?"\u0997\u09cb\u09ac\u09b0":"Dung"
break A}if("waste:litter"===r||"sale:litter"===r){s=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"Litter"
break A}if("waste:dead"===r){s=$.a?"\u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1":"Dead birds or animals"
break A}if("sale:bags"===r){s=$.a?"\u0996\u09be\u09b2\u09bf \u09ac\u09b8\u09cd\u09a4\u09be":"Empty bags"
break A}if("sale:grass"===r){s=$.a?"\u0998\u09be\u09b8 \u09ac\u09be \u0996\u09a1\u09bc":"Grass or straw"
break A}if("way:buried"===r){s=$.a?"\u09aa\u09c1\u0981\u09a4\u09c7 \u09ab\u09c7\u09b2\u09be":"Buried"
break A}if("way:burnt"===r){s=$.a?"\u09aa\u09cb\u09a1\u09bc\u09be\u09a8\u09cb":"Burnt"
break A}if("way:compost"===r){s=$.a?"\u09b8\u09be\u09b0 \u09ac\u09be\u09a8\u09be\u09a8\u09cb":"Compost"
break A}if("way:biogas"===r){s=$.a?"\u09ac\u09be\u09af\u09bc\u09cb\u0997\u09cd\u09af\u09be\u09b8":"Biogas"
break A}if("way:field"===r){s=$.a?"\u099c\u09ae\u09bf\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"On the field"
break A}if("way:sold"===r){s=$.a?"\u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Sold"
break A}if("way:given"===r){s=$.a?"\u0995\u09be\u0989\u0995\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Given away"
break A}if("why:wet"===r){s=$.a?"\u09ad\u09bf\u099c\u09c7 \u09a8\u09b7\u09cd\u099f":"Wet and spoiled"
break A}if("why:rats"===r){s=$.a?"\u0987\u0981\u09a6\u09c1\u09b0":"Rats"
break A}if("why:torn"===r){s=$.a?"\u099b\u09c7\u0981\u09a1\u09bc\u09be \u09ac\u09b8\u09cd\u09a4\u09be":"Torn bags"
break A}if("why:expired"===r){s=$.a?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"Out of date"
break A}if("why:wrong"===r){s=$.a?"\u0986\u0997\u09c7\u09b0 \u09b2\u09c7\u0996\u09be\u09af\u09bc \u09ad\u09c1\u09b2":"Written wrong before"
break A}if("why:unknown"===r){s=$.a?"\u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987":"Not known"
break A}if("own:labour"===r){s=$.a?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae":"Work of the family"
break A}if("own:eggs"===r){s=$.a?"\u09a1\u09bf\u09ae \u0996\u09be\u0993\u09af\u09bc\u09be":"Eggs eaten"
break A}if("own:milk"===r){s=$.a?"\u09a6\u09c1\u09a7 \u0996\u09be\u0993\u09af\u09bc\u09be":"Milk drunk"
break A}if("own:birds"===r){s=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u0996\u09be\u0993\u09af\u09bc\u09be":"Birds eaten"
break A}if("care:worms"===r){s=$.a?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995":"Against worms"
break A}if("care:hooves"===r){s=$.a?"\u0996\u09c1\u09b0 \u0995\u09be\u099f\u09be":"Hooves trimmed"
break A}if("machine:machine"===r){s=$.a?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0":"Machine"
break A}if("machine:building"===r){s=$.a?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0998\u09b0":"Shed or building"
break A}if("machine:vehicle"===r){s=$.a?"\u0997\u09be\u09a1\u09bc\u09bf":"Vehicle"
break A}if("item:feed"===r){s=$.a?"\u0996\u09be\u09a6\u09cd\u09af":"Feed"
break A}if("item:medicine"===r){s=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
break A}if("item:vaccine"===r){s=$.a?"\u099f\u09bf\u0995\u09be":"Vaccine"
break A}if("item:semen"===r){s=$.a?"\u09ac\u09c0\u099c":"Semen"
break A}if("party:dealer"===r){s=$.a?"\u09a1\u09bf\u09b2\u09be\u09b0":"Dealer"
break A}if("party:hatchery"===r){s=$.a?"\u09b9\u09cd\u09af\u09be\u099a\u09be\u09b0\u09bf":"Hatchery"
break A}if("party:buyer"===r){s=$.a?"\u0995\u09cd\u09b0\u09c7\u09a4\u09be":"Buyer"
break A}if("party:lender"===r){s=$.a?"\u098b\u09a3\u09a6\u09be\u09a4\u09be":"Lender"
break A}if("party:company"===r){s=$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Company"
break A}if("party:technician"===r){s=$.a?"\u099f\u09c7\u0995\u09a8\u09bf\u09b6\u09bf\u09af\u09bc\u09be\u09a8":"Technician"
break A}if("party:vet"===r){s=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break A}if("party:centre"===r){s=$.a?"\u09a6\u09c1\u09a7 \u09b8\u0982\u0997\u09cd\u09b0\u09b9 \u0995\u09c7\u09a8\u09cd\u09a6\u09cd\u09b0":"Milk centre"
break A}if("ration:milking"===r){s=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u0997\u09be\u09ad\u09c0":"Cows in milk"
break A}if("ration:dry"===r){s=$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09a8\u09cb \u0997\u09be\u09ad\u09c0":"Dry cows"
break A}if("ration:heifer"===r){s=$.a?"\u09ac\u0995\u09a8\u09be":"Heifers"
break A}if("ration:calf"===r){s=$.a?"\u09ac\u09be\u099b\u09c1\u09b0":"Calves"
break A}if("ration:fattening"===r){s=$.a?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Fattening"
break A}if("ration:bull"===r){s=$.a?"\u09b7\u09be\u0981\u09a1\u09bc":"Bulls"
break A}s=$.a?"\u0985\u09a8\u09cd\u09af\u09be\u09a8\u09cd\u09af":"Other"
break A}return s},
aR(a,b){var s,r,q,p=A.b([],t.Q)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.F)(b),++r){q=b[r]
p.push(new A.ax(null,q,A.bn(a,q)))}return p},
qB(a){var s
switch(a==null?null:a.h(0,"kind")){case"feed":s=new A.bx(3,$.a?"\u0995\u09c7\u099c\u09bf":"kg")
break
case"vaccine":s=new A.bx(0,$.a?"\u09a1\u09cb\u099c":"doses")
break
case"semen":s=new A.bx(0,$.a?"\u09b8\u09cd\u099f\u09cd\u09b0":"straws")
break
case"medicine":s=new A.bx(0,$.a?"\u09ae\u09bf\u09b2\u09bf, \u0997\u09cd\u09b0\u09be\u09ae \u09ac\u09be \u09aa\u09bf\u09b8":"ml, g or pieces")
break
default:s=new A.bx(0,$.a?"\u09aa\u09bf\u09b8":"pieces")
break}return s},
oW(a,b){if(J.n(a==null?null:a.h(0,"kind"),"feed"))return A.a5(b)
return A.u(A.x(b),null)+" "+A.qB(a).b},
qv(a){var s,r,q,p,o,n,m,l,k,j=null,i="name",h=$.a?"\u0995\u09cb\u09a8 \u0996\u09be\u09ae\u09be\u09b0":"Which farm",g=A.b([],t.Q)
for(s=A.oP(a),r=s.length,q=t.P,p=t.g,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){n=s[o]
m=p.a(n.h(0,"batches"))
m=J.I(m==null?B.h:m,q)
l=m.gF(m)
if(!l)for(l=m.$ti,m=new A.k(m,m.gk(0),l.i("k<h.E>")),l=l.i("h.E");m.j();){k=m.d
if(k==null)k=l.a(k)
g.push(new A.ax(j,A.i(n.h(0,"id"))+"#"+A.i(k.h(0,i)),A.i(n.h(0,i))+", "+A.i(k.h(0,i))))}else g.push(new A.ax(j,A.i(n.h(0,"id"))+"#",A.i(n.h(0,i))))}return new A.l("client",h,"choose",!0,"",0,0,"farm/shed",j,g,j,B.b,j)},
qA(){var s=null,r=$.a,q=r?"\u0989\u09aa\u0995\u09b0\u09a3":"Ingredient",p=r?"\u0995\u09a4 \u0995\u09c7\u099c\u09bf":"How much"
r=r?"\u0995\u09c7\u099c\u09bf":"kg"
return A.b([new A.l("item_id",q,"item",!0,"",0,0,s,s,B.d,"feed",B.b,s),new A.l("g",p,"number",!0,r,3,1,"farm/weigh",s,B.d,s,B.b,s)],t.M)},
qx(a,b){var s=t.g.a(t.P.a(a.h(0,"farm")).h(0,"kinds"))
if(s==null)s=B.h
return J.fl(s,B.a.gab(b))},
ew(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.g.a(t.P.a(a1.h(0,"farm")).h(0,"kinds"))
if(a0==null)a0=B.h
s=J.I(a0,t.N)
a0=B.a.gab(B.v)
r=s.V(s,a0)
q=s.gk(0)===0||!s.ak(s,a0)
if(r&&q)return a2
p=r?B.hR:B.hT
o=new A.i_(r)
a0=o.$1(a2.d)
n=A.b([],t.M)
for(m=a2.f,l=m.length,k=t.Q,j=0;j<m.length;m.length===l||(0,A.F)(m),++j){i=m[j]
h=i.a
if(!p.A(0,h)){g=o.$1(i.b)
f=A.b([],k)
for(e=i.y,d=e.length,c=0;c<e.length;e.length===d||(0,A.F)(e),++c){b=e[c]
a=b.b
if(!p.A(0,a))f.push(new A.ax(b.a,a,o.$1(b.c)))}n.push(new A.l(h,g,i.c,i.d,i.e,i.f,i.r,i.w,i.x,f,i.z,i.Q,i.as))}}return new A.O(a2.a,a2.b,a2.c,a0,a2.e,n,a2.r,a2.w)},
oY(a,b){return J.b2(t.j.a(t.P.a(a.h(0,"me")).h(0,"can")),$.bV().h(0,b).$1(a).b)},
uS(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="grant_id",e=A.f(a.h(0,"today"))
A:{if("treatment.save"===b){s=t.N
s=A.p(["starts_on",e,"last_dose_on",e],s,s)
break A}if("loan.save"===b||"loan.pay"===b||"partner.move"===b||"debt.pay"===b||"feed.mix"===b||"purse.count"===b||"contract.settle"===b||"wage.pay"===b){s=t.N
s=A.p(["account","cash"],s,s)
break A}if("attend.save"===b){s=A.rm(a,e)
s=s.gR(s)}else s=!1
if(s){s=A.p(["marks",A.rm(a,e)],t.N,t.C)
break A}if("ill.save"===b){s=A.K(t.N,t.z)
r=t.P.a(a.h(0,"me")).h(0,"name")
if(r!=null)s.l(0,"who",r)
break A}if("contract.give"===b){s=t.N
s=A.p(["way","in","kind","feed"],s,s)
break A}s=A.K(t.N,t.z)
break A}r=t.N
q=t.z
s=A.bH(s,r,q)
s.B(0,c)
p=s.T(0,"values")
o=t.f
if(o.b(p))for(n=p.gP(),n=n.gp(n);n.j();){m=n.gm()
l=m.a
k=m.b
s.l(0,"values."+A.i(l),k)}j=s.T(0,"marks")
if(o.b(j)){for(o=j.gP(),o=o.gp(o);o.j();){n=o.gm()
l=n.a
k=n.b
s.l(0,"marks."+A.i(l),A.i(k))}s.l(0,"all",!1)}if(b==="contract.save"){o=A.b([],t.X)
n=t.g.a(s.h(0,"steps"))
if(n==null)n=B.h
n=J.I(n,t.P)
m=n.$ti
n=new A.k(n,n.gk(0),m.i("k<h.E>"))
m=m.i("h.E")
while(n.j()){i=n.d
if(i==null)i=m.a(i)
h=A.aO(r,q)
h.B(0,i)
g=A.i(i.h(0,"what"))
i=i.h(0,"at")
if(i!=null)h.l(0,"at_"+g,i)
h.T(0,"at")
o.push(h)}s.l(0,"steps",o)}if(s.h(0,f)!=null){o=A.i(s.T(0,f))
n=s.T(0,"flock")
s.l(0,"client",o+"#"+A.i(n==null?"":n))}if(b==="statement.save"){o=A.b([],t.X)
n=t.g.a(s.h(0,"lines"))
if(n==null)n=B.h
n=J.I(n,t.P)
m=n.$ti
n=new A.k(n,n.gk(0),m.i("k<h.E>"))
m=m.i("h.E")
while(n.j()){i=n.d
if(i==null)i=m.a(i)
if(!(i.h(0,"side")!=null)){h=A.aO(r,q)
h.B(0,i)
h.l(0,"side",A.e(i.h(0,"p"))<0?"paid":"took")
h.l(0,"p",Math.abs(A.e(i.h(0,"p"))))
i=h}o.push(i)}s.l(0,"lines",o)}return s},
oV(a){var s=!0
if(a!=null)if(!(typeof a=="string"&&B.e.aK(a).length===0))if(!(t.j.b(a)&&J.fm(a)))s=t.f.b(a)&&a.gF(a)
return s},
uP(a,b,c){var s,r,q,p,o,n,m=A.ew(a,$.bV().h(0,b).$1(a)).f,l=A.qz(m,c)
if(typeof l=="string")return l
if(B.hU.A(0,b)){if(B.a.V(A.b(["meat_days","milk_days","egg_days"],t.s),new A.iY(c))&&A.oV(c.h(0,"period_source")))return B.a.b6(m,new A.iZ()).b
if(b==="treatment.save"&&B.e.u(A.f(c.h(0,"last_dose_on")),A.f(c.h(0,"starts_on")))<0)return B.a.b6(m,new A.j_()).b}if(b==="attend.save"&&m.length===0)return $.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a8\u09be\u09ae":"Who works here"
if(b==="wage.pay"&&!J.n(c.h(0,"what"),"advance")&&A.a1(c.h(0,"less_p"))){s=A.e(c.h(0,"less_p"))
r=A.le(a,c.h(0,"id"))
q=A.o(r==null?null:r.h(0,"advance_p"))
if(s>(q==null?0:q))return $.a?"\u098f\u09a4 \u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a8\u09c7\u0993\u09af\u09bc\u09be \u09a8\u09c7\u0987":"The advance is smaller than that"
if(s>A.e(c.h(0,"amount_p")))return $.a?"\u0995\u09be\u099f\u09be \u099f\u09be\u0995\u09be \u09ae\u09cb\u099f\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf":"More is taken off than there is"}if(b==="air.save"&&B.a.ak(A.b(["temp_c10","humid","ammonia_x10"],t.s),new A.j0(c))){if(1>=m.length)return A.j(m,1)
return m[1].b}if(b==="nutrient.save"&&B.a.ak(B.o,new A.j1(c))){if(1>=m.length)return A.j(m,1)
return m[1].b}if(b==="vaccine.give"&&c.h(0,"item_id")!=null&&c.h(0,"count")==null&&c.h(0,"vials")==null)return B.a.gC(m).b
if(b==="feed.mix"){m=A.b([],t.t)
for(r=J.I(t.j.a(c.h(0,"lines")),t.P),p=r.$ti,r=new A.k(r,r.gk(0),p.i("k<h.E>")),p=p.i("h.E");r.j();){o=r.d
m.push(A.e((o==null?p.a(o):o).h(0,"g")))}n=B.a.D(m,0,new A.j2(),t.S)
if(A.e(c.h(0,"made_g"))>n)return $.a?"\u0989\u09aa\u0995\u09b0\u09a3\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf \u09a4\u09c8\u09b0\u09bf \u09b9\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7 \u09a8\u09be":"No more can come out than went in"}return null},
uQ(a,b,c){var s,r,q,p,o=A.b([],t.cr)
if(b==="wage.pay")for(s=A.rn(a,c),r=s.$ti,s=new A.cl(s.a(),r.i("cl<1>")),r=r.c;s.j();){q=s.b
o.push(new A.bP(!1,q==null?r.a(q):q))}if(b==="treatment.save"){s=c.h(0,"medicine")
s=A.i(s==null?"":s)
r=c.h(0,"reason")
r=A.i(r==null?"":r)
q=$.th()
if(q.b.test(s+" "+r))p=$.a?"\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1 \u09ac\u09be \u09b9\u09b0\u09ae\u09cb\u09a8 \u09a6\u09bf\u09af\u09bc\u09c7 \u0997\u09b0\u09c1 \u09ae\u09cb\u099f\u09be \u0995\u09b0\u09be \u09a8\u09bf\u09b7\u09bf\u09a6\u09cd\u09a7, \u09aa\u09b6\u09c1 \u0993 \u09ae\u09be\u09a8\u09c1\u09b7 \u09a6\u09c1\u09af\u09bc\u09c7\u09b0\u0987 \u0995\u09cd\u09b7\u09a4\u09bf \u09b9\u09af\u09bc\u0964 \u09b6\u09c1\u09a7\u09c1 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b0\u09cb\u0997\u09c7\u09b0 \u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be\u09af\u09bc \u09b2\u09bf\u0996\u09c7 \u09a6\u09bf\u09b2\u09c7 \u09a6\u09bf\u09a8\u0964":"Fattening with steroids or hormones is forbidden and harms animals and people. Give this only when a vet prescribed it for an illness."
else p=null
if(typeof p=="string")o.push(new A.bP(!0,p))}if(b==="stock.buy"&&A.a1(c.h(0,"cash_p"))&&A.a1(c.h(0,"cost_p")))o.push(new A.j3(c).$0())
return o},
qz(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
for(s=a0.length,r=t.G,q=t.j,p=t.P,o=t.f,n=0;n<a0.length;a0.length===s||(0,A.F)(a0),++n){m=a0[n]
if(!m.b4(a1))continue
l=m.a
k=a1.h(0,l)
j=m.c
if(j==="pay"){i=A.o(a1.h(0,m.z))
if(i==null)i=0
h=o.b(k)?k:B.i
g=h.h(0,"way")
if(g==null)g="all"
l=J.ba(g)
if(!l.W(g,"all")&&h.h(0,"party")==null)return $.a?"\u0995\u09be\u09b0 \u0995\u09be\u099b\u09c7 \u09ac\u09be\u0995\u09bf":"Who the debt is with"
if(l.W(g,"part"))l=h.h(0,"paid")==null||A.e(h.h(0,"paid"))>i
else l=!1
if(l)return $.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09cb":"How much was paid"
continue}if(A.oV(k)){if(m.d)return m.b
continue}f=A.a1(k)
if(f&&k<m.r)return m.b
e=B.f5.h(0,l)
d=null
l=!1
if(r.b(e)){c=e.a
d=e.b
if(f)l=k<c||k>d}else c=null
if(l){s=new A.i1(m)
r=m.b+": "
q=r+A.i(s.$1(c))+" \u09a5\u09c7\u0995\u09c7 "+A.i(s.$1(d))
s=r+A.i(s.$1(c))+" to "+A.i(s.$1(d))
return $.a?q:s}if(typeof k=="string"&&B.e.aK(k).length<m.r)return m.b
if(j==="lines")for(l=J.I(q.a(k),p),j=l.$ti,l=new A.k(l,l.gk(0),j.i("k<h.E>")),f=m.Q,j=j.i("h.E");l.j();){b=l.d
a=A.qz(f,b==null?j.a(b):b)
if(typeof a=="string")return m.b+": "+a}}return null},
uN(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b="id",a="lines",a0="what",a1="until",a2=A.ew(a5,$.bV().h(0,a6).$1(a5)),a3=A.qw(a5,a2.f,a7),a4=a7.h(0,b)
if(a4==null)a4=a2.r?a8:c
if(a4!=null)a3.l(0,b,a4)
for(s=0;s<2;++s){r=B.eK[s]
if(a7.h(0,r)!=null)a3.l(0,r,a7.h(0,r))}if(a6==="attend.save"){q=t.Y.a(a3.h(0,"marks"))
if(q==null)q=B.i
p=A.K(t.z,t.S)
for(o=A.lg(a5),n=o.length,s=0;s<o.length;o.length===n||(0,A.F)(o),++s){m=o[s]
l=m.h(0,b)
p.l(0,l,J.n(a3.h(0,"all"),!0)?2:A.bb(A.i(q.h(0,m.h(0,b)))))}a3.l(0,"marks",p)
a3.T(0,"all")}if(a6==="statement.save"){p=A.b([],t.X)
for(o=J.I(t.j.a(a3.h(0,a)),t.P),n=o.$ti,o=new A.k(o,o.gk(0),n.i("k<h.E>")),l=t.N,k=t.z,n=n.i("h.E");o.j();){j=o.d
if(j==null)j=n.a(j)
i=A.K(l,k)
i.l(0,"on",j.h(0,"on"))
i.l(0,"p",J.n(j.h(0,"side"),"paid")?-A.e(j.h(0,"p")):j.h(0,"p"))
j=j.h(0,a0)
if(j!=null)i.l(0,a0,j)
p.push(i)}a3.l(0,a,p)}if(a6==="contract.save"){p=A.b([],t.X)
o=t.g.a(a3.h(0,"steps"))
if(o==null)o=B.h
o=J.I(o,t.P)
n=o.$ti
o=new A.k(o,o.gk(0),n.i("k<h.E>"))
l=t.N
k=t.z
n=n.i("h.E")
while(o.j()){j=o.d
if(j==null)j=n.a(j)
p.push(A.p(["what",j.h(0,a0),"way",j.h(0,"way"),"at",j.h(0,"at_"+A.i(j.h(0,a0))),"p",j.h(0,"p")],l,k))}a3.l(0,"steps",p)}h=a3.T(0,"client")
if(typeof h=="string"){g=A.b(h.split("#"),t.s)
p=g.length>=1
if(p){f=g[0]
e=B.a.aP(g,1)}else{e=c
f=e}if(!p)throw A.z(A.eZ("Pattern matching error"))
a3.l(0,"grant_id",f)
d=(e&&B.a).G(e,"#")
p=d.length!==0
if(p)a3.l(0,"flock",d)}if(a6==="order.save"){p=A.b([],t.X)
for(o=J.I(t.j.a(a3.h(0,a)),t.P),n=o.$ti,o=new A.k(o,o.gk(0),n.i("k<h.E>")),l=t.N,k=t.z,n=n.i("h.E");o.j();){j=o.d
if(j==null)j=n.a(j)
i=A.aO(l,k)
i.B(0,j)
j=A.uL(a5,j.h(0,"item_id"))
j=j==null?c:j.h(0,"name")
i.l(0,"name",j==null?"-":j)
p.push(i)}a3.l(0,a,p)}if(a6==="feed.mix"||a6==="recipe.save")a3.l(0,a,A.uM(J.I(t.j.a(a3.h(0,a)),t.P)))
if(a6==="month.open"&&a7.h(0,a1)!=null)a3.l(0,a1,a7.h(0,a1))
return a3},
uM(a){var s,r,q,p,o,n,m=t.N,l=A.K(m,t.S)
for(s=a.$ti,r=new A.k(a,a.gk(0),s.i("k<h.E>")),s=s.i("h.E");r.j();){q=r.d
if(q==null)q=s.a(q)
p=A.f(q.h(0,"item_id"))
o=l.h(0,q.h(0,"item_id"))
if(o==null)o=0
l.l(0,p,o+A.e(q.h(0,"g")))}s=A.b([],t.X)
for(r=new A.a7(l,l.$ti.i("a7<1,2>")).gp(0),q=t.z;r.j();){n=r.d
s.push(A.p(["item_id",n.a,"g",n.b],m,q))}return s},
qw(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=t.N,a3=t.z,a4=A.K(a2,a3)
for(s=a6.length,r=t.j,q=t.P,p=t.X,o=t.f,n=0;n<a6.length;a6.length===s||(0,A.F)(a6),++n){m=a6[n]
if(!m.b4(a7))continue
l=m.a
k=a7.h(0,l)
A:{j=m.c
if("pay"===j){i=A.o(a7.h(0,m.z))
if(i==null)i=0
h=o.b(k)?k:B.i
g=h.h(0,"way")
if(g==null)g="all"
l=J.ba(g)
if(!l.W(g,"all"))a4.l(0,"paid_p",l.W(g,"none")?0:h.h(0,"paid"))
if(i>0){l=h.h(0,"account")
a4.l(0,"account",l==null?"cash":l)}if(h.h(0,"party")!=null)a4.l(0,"party_id",h.h(0,"party"))
break A}f=j==="known"||A.oV(k)
if(f)break A
if("about"===j){a4.l(0,A.cE(a5,"batches",k)!=null?"batch_id":"animal_id",k)
break A}if("lines"===j){f=A.b([],p)
for(e=J.I(r.a(k),q),d=e.$ti,e=new A.k(e,e.gk(0),d.i("k<h.E>")),c=m.Q,d=d.i("h.E");e.j();){b=e.d
f.push(A.qw(a5,c,b==null?d.a(b):b))}a4.l(0,l,f)
break A}f=B.e.A(l,".")
if(f){a=l.split(".")
l=a.length
f=l===2
if(f){if(0>=l)return A.j(a,0)
a0=a[0]
if(1>=l)return A.j(a,1)
a1=a[1]}else{a0=null
a1=null}if(!f)throw A.z(A.eZ("Pattern matching error"))
l=a4.h(0,a0)
if(l==null){l=A.K(a2,a3)
a4.l(0,a0,l)}J.pU(l,a1,k)
break A}a4.l(0,l,typeof k=="string"?B.e.aK(k):k)}}return a4},
uL(a,b){var s,r,q=t.g.a(a.h(0,"items"))
if(q==null)q=B.h
s=t.P
q=J.I(q,s)
r=q.$ti
return A.af(new A.B(q,r.i("t(h.E)").a(new A.i0(b)),r.i("B<h.E>")),s)},
l:function l(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
O:function O(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
iW:function iW(a){this.a=a},
iX:function iX(a){this.a=a},
i3:function i3(){},
i4:function i4(){},
i5:function i5(){},
ih:function ih(){},
it:function it(){},
iE:function iE(){},
iP:function iP(){},
iS:function iS(){},
iT:function iT(){},
iU:function iU(){},
iV:function iV(){},
i6:function i6(){},
i7:function i7(){},
i8:function i8(){},
i9:function i9(){},
ia:function ia(){},
ib:function ib(){},
ic:function ic(){},
id:function id(){},
ie:function ie(){},
ig:function ig(){},
ii:function ii(){},
ij:function ij(){},
ik:function ik(){},
il:function il(){},
im:function im(){},
io:function io(){},
ip:function ip(){},
iq:function iq(){},
ir:function ir(){},
is:function is(){},
iu:function iu(){},
iv:function iv(){},
iw:function iw(){},
ix:function ix(){},
iy:function iy(){},
iz:function iz(){},
iA:function iA(){},
iB:function iB(){},
iC:function iC(){},
iD:function iD(){},
iF:function iF(){},
iG:function iG(){},
iH:function iH(){},
iI:function iI(){},
iJ:function iJ(){},
iK:function iK(){},
iL:function iL(){},
i2:function i2(){},
iM:function iM(){},
iN:function iN(){},
iO:function iO(){},
iQ:function iQ(){},
iR:function iR(){},
i_:function i_(a){this.a=a},
iY:function iY(a){this.a=a},
iZ:function iZ(){},
j_:function j_(){},
j0:function j0(a){this.a=a},
j1:function j1(a){this.a=a},
j2:function j2(){},
j3:function j3(a){this.a=a},
i1:function i1(a){this.a=a},
i0:function i0(a){this.a=a},
p3(a,b){var s,r,q,p,o,n,m=null,l=b==="cow",k=a.h(0,"species")
if(l)s=a
else{r=t.f
s=r.b(k)&&r.b(k.h(0,b))?r.a(k.h(0,b)):B.i}r=A.o(s.h(0,"cycle_days"))
if(r==null)r=l?21:m
q=A.o(s.h(0,"gestation_days"))
if(q==null)q=l?283:m
p=A.o(s.h(0,"dry_days"))
if(p==null)p=l?60:m
o=A.o(s.h(0,"check_days"))
if(o==null)o=l?35:m
n=A.o(s.h(0,"wait_days"))
if(n==null)n=l?45:0
return new A.e5([o,r,p,q,n])},
ar(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
p_(a){var s=t.Y.a(a.h(0,"farm")),r=s==null?null:s.h(0,"settings")
A:{if(t.f.b(r)){s=r
break A}s=B.i
break A}return s},
cw(a,b,c){var s,r
if(c==null)s=null
else{s=A.ar(a.h(0,b))
r=s.$ti
r=A.af(new A.B(s,r.i("t(h.E)").a(new A.j6(c)),r.i("B<h.E>")),t.P)
s=r}return s},
j7(a,b){var s,r,q,p=A.b([],t.X)
for(s=A.ar(a.h(0,"events")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(J.n(q.h(0,"kind"),b))p.push(q)}return p},
ja(a,b){var s=A.cw(a,"animals",b)
return s==null?A.cw(a,"gone",b):s},
jw(a,b){var s,r,q,p=A.b([],t.X)
for(s=A.ar(a.h(0,"services")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(J.n(q.h(0,"animal_id"),b))p.push(q)}return p},
ju(a,b){var s=A.jw(a,b),r=A.X(s)
return A.d4(new A.B(s,r.i("t(1)").a(new A.jv()),r.i("B<1>")),t.P)},
p4(a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1="served_on",a2=864e8,a3=A.f(a9.h(0,"today")),a4=A.p_(a9),a5=A.C(b0.h(0,"species")),a6=A.p3(a4,a5==null?"cow":a5),a7=A.ju(a9,A.f(b0.h(0,"id"))),a8=A.C(b0.h(0,"calved_on"))
a4=a7==null
s=A.C(a4?a0:a7.h(0,a1))
r=J.n(a4?a0:a7.h(0,"state"),"pregnant")
a5=a6.a
q=a5[3]
p=q==null
o=p?a0:365-q
n=s==null
m=!n
l=!m||p?a0:A.T(s,q)
q=a8==null
p=!q
k=!p||o==null?a0:A.qj(a8,o,s,a3)
j=A.b([],t.s)
for(i=A.j7(b0,"heat"),h=i.length,g=0;g<i.length;i.length===h||(0,A.F)(i),++g)j.push(A.f(i[g].h(0,"on")))
for(i=A.jw(a9,A.f(b0.h(0,"id"))),h=i.length,g=0;g<i.length;i.length===h||(0,A.F)(i),++g)j.push(A.f(i[g].h(0,a1)))
i=j.length
f=""
g=0
for(;g<i;++g){e=j[g]
if(e===f)h=0
else h=e<f?-1:1
if(h>0)f=e}q=q?a0:B.c.q(A.A(a3+"T00:00:00Z").L(A.A(a8+"T00:00:00Z")).a,a2)
p=!p||n?a0:B.c.q(A.A(s+"T00:00:00Z").L(A.A(a8+"T00:00:00Z")).a,a2)
n=a4?a0:a7.h(0,"id")
j=a4?a0:a7.h(0,"state")
i=l==null
h=i?a0:B.c.q(A.A(l+"T00:00:00Z").L(A.A(a3+"T00:00:00Z")).a,a2)
if(i||a5[2]==null)i=a0
else{i=a5[2]
i.toString
i=A.T(l,-i)}if(!m||a5[1]==null)d=a0
else{d=a5[1]
d.toString
d=A.T(s,d)}if(!m||a5[0]==null)m=a0
else{m=a5[0]
m.toString
m=A.T(s,m)}if(a4&&f!==""&&a5[1]!=null){a4=a5[1]
a4.toString
a4=A.oN(a4,a3,f)}else a4=a0
c=f===""?a0:f
b=k==null
a=b?a0:k.b
b=b?a0:k.a
return A.p(["since",q,"served_on",s,"served_day",p,"service_id",n,"service_state",j,"pregnant",r,"calving_on",l,"days_left",h,"dry_on",i,"return_on",d,"check_on",m,"heat_on",a4,"last_heat",c,"open",a,"lost",b,"goal",o,"wait",a5[4],"gestation",a5[3],"dry",a5[2],"cycle",a5[1]],t.N,t.z)},
v5(a,b){var s,r="state",q=J.n(b.h(0,"sex"),"f")?A.ju(a,A.f(b.h(0,"id"))):null,p=q==null?null:q.h(0,r)
A:{if("pregnant"===p){s=J.n(b.h(0,r),"dry")?"dry":"pregnant"
break A}if("waiting"===p||"unknown"===p){s="served"
break A}s=A.f(b.h(0,r))
break A}return s},
p1(a,b){var s,r,q,p,o,n,m,l,k=A.f(a.h(0,"today")),j=t.S,i=A.K(t.N,j)
for(s=A.ar(a.h(0,"milk")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.f,r=r.i("h.E");s.j();){p=s.d
if(p==null)p=r.a(p)
o=q.b(p.h(0,"cows"))?A.o(q.a(p.h(0,"cows")).h(0,b)):null
if(o!=null){n=A.f(p.h(0,"on"))
if(n===k)n=0
else n=n<k?-1:1
n=n<0}else n=!1
if(n){n=A.f(p.h(0,"on"))
p=i.h(0,p.h(0,"on"))
i.l(0,n,(p==null?0:p)+o)}}s=i.$ti.i("ad<1>")
m=A.Y(new A.ad(i,s),s.i("q.E"))
B.a.an(m)
s=A.X(m).i("aV<1>")
l=A.b6(new A.aV(m,s),0,A.cS(7,"count",j),s.i("a4.E")).av(0)
if(l.length===0)j=null
else{s=t.t
j=A.b([B.a.D(l,0,new A.jp(i),j)],s)
s=A.b([l.length],s)
s=A.D(A.m(j),A.m(s))
j=s}return j},
qK(a,b){var s,r,q,p="pregnant",o=A.C(b.h(0,"group")),n=A.f(b.h(0,"state"))
if(o!=null)return o
if(b.h(0,"lot")==null)s=J.n(b.h(0,"sex"),"m")&&n!=="calf"
else s=!0
if(s)return"fattening"
if(n==="calf"||n==="dry")return n
if(n==="milking"){r=A.o(A.p_(a).h(0,"high_ml"))
q=A.p1(a,A.f(b.h(0,"id")))
if(r==null||q==null)s="milk"
else s=q>=r?"high":"low"
return s}s=A.ju(a,A.f(b.h(0,"id")))
if(J.n(s==null?null:s.h(0,"state"),p))s=p
else s=n==="heifer"?"heifer":"open"
return s},
uX(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=t.N,f=A.K(g,t.D)
for(s=A.ar(a.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
J.fk(f.a_(A.qK(a,q),new A.jb()),q)}s=A.b([],t.X)
for(r=t.j,q=t.S,p=t.z,o=0;o<9;++o){n=B.dO[o]
m=f.h(0,n)
if(r.b(m)){l=A.ex(n)
k=A.qG(n)
j=[]
for(i=J.aZ(m),h=i.gp(m);h.j();)j.push(h.gm().h(0,"id"))
s.push(A.p(["group",n,"name",l,"icon",k,"animals",j,"ml",i.D(m,0,new A.jc(n,a),q)],g,p))}}return s},
qL(a){var s,r,q,p,o,n,m,l,k,j,i="lost",h=A.p2(a),g=A.b([],t.X)
for(s=A.ar(a.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E"),q=t.N,p=t.z,o=h==null;s.j();){n=s.d
if(n==null)n=r.a(n)
if(J.n(n.h(0,"sex"),"f")&&!B.hZ.A(0,n.h(0,"state"))){m=A.p4(a,n)
l=A.o(m.h(0,i))
l=(l==null?0:l)>0&&!J.n(m.h(0,"pregnant"),!0)
if(l){l=n.h(0,"id")
n=A.bg(n)
k=m.h(0,"open")
j=m.h(0,i)
g.push(A.p(["id",l,"name",n,"open",k,"lost",j,"loss_p",o?null:A.e(m.h(0,i))*A.e(h.h(0,"p"))],q,p))}}}B.a.K(g,new A.je())
return g},
p2(a){var s,r,q,p,o,n,m,l,k=A.o(A.p_(a).h(0,"open_day_p"))
if(k!=null)return A.p(["p",k,"own",!0],t.N,t.z)
for(s=A.ar(a.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E"),q=t.f,p=0,o=0;s.j();){n=s.d
if(n==null)n=r.a(n)
m=n.h(0,"month")
l=!1
if(J.n(n.h(0,"state"),"milking"))if(q.b(m)){n=A.o(m.h(0,"feed_p"))
if((n==null?0:n)>0){n=A.o(m.h(0,"days"))
n=(n==null?0:n)>0}else n=l}else n=l
else n=l
if(n){p+=A.e(m.h(0,"feed_p"))
o+=A.e(m.h(0,"days"))}}if(o===0)s=null
else{s=t.t
r=A.b([p],s)
s=A.b([o],s)
s=A.p(["p",A.D(A.m(r),A.m(s)),"own",!1],t.N,t.z)}return s},
v3(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.X,e=A.b([],f)
for(s=A.ar(a.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E"),q=t.N,p=t.z;s.j();){o=s.d
if(o==null)o=r.a(o)
if(J.n(o.h(0,"sex"),"f")){n=A.b([],f)
for(m=A.jw(a,A.f(o.h(0,"id"))),l=m.length,k=0;k<m.length;m.length===l||(0,A.F)(m),++k){j=m[k]
if(J.n(j.h(0,"state"),"returned")){i=A.f(j.h(0,"served_on"))
h=A.C(o.h(0,"calved_on"))
if(h==null)h=""
if(i===h)i=0
else i=i<h?-1:1
i=i>=0}else i=!1
if(i)n.push(j)}g=n.length
n=!1
if(g>=3){n=A.ju(a,A.f(o.h(0,"id")))
n=!J.n(n==null?null:n.h(0,"state"),"pregnant")}if(n)e.push(A.p(["id",o.h(0,"id"),"name",A.bg(o),"times",g],q,p))}}return e},
qN(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="technician_id",e="took",d="not",c=t.N,b=A.K(c,t.P)
for(s=A.ar(a.h(0,"services")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=a0==="technician",r=r.i("h.E");s.j();){p=s.d
if(p==null)p=r.a(p)
o={}
o.a=null
if(q){n=A.C(p.h(0,f))
m=A.cw(a,"parties",p.h(0,f))
l=new A.y(n,A.C(m==null?null:m.h(0,"name")))}else{k=p.h(0,"sire_id")
A:{if(typeof k=="string"){n=A.cw(a,"animals",k)
if((n==null?A.cw(a,"gone",k):n)==null)n=null
else{n=A.cw(a,"animals",k)
if(n==null)n=A.cw(a,"gone",k)
n.toString
n=A.bg(n)}n=new A.y(k,n)
break A}n=new A.y(A.be(A.C(p.h(0,"sire"))),A.C(p.h(0,"sire")))
break A}l=n}j=l.a
o.a=l.b
if(j==null||j==="")continue
i=b.a_(j,new A.js(o))
i.l(0,"served",A.e(i.h(0,"served"))+1)
if(B.U.A(0,p.h(0,"state")))i.l(0,e,A.e(i.h(0,e))+1)
if(J.n(p.h(0,"state"),"returned"))i.l(0,d,A.e(i.h(0,d))+1)}s=A.b([],t.X)
for(r=new A.c5(b,b.r,b.e,b.$ti.i("c5<2>")),q=t.z,p=t.t;r.j();){n=r.d
m=A.aO(c,q)
m.B(0,n)
h=A.e(n.h(0,e))
g=A.e(n.h(0,e))+A.e(n.h(0,d))
if(g>0){h=A.b([h,1000],p)
g=A.b([g],p)
g=A.D(A.m(h),A.m(g))
h=g}else h=null
m.l(0,"x10",h)
m.l(0,"few",A.e(n.h(0,e))+A.e(n.h(0,d))<10)
s.push(m)}B.a.K(s,new A.jt())
return s},
be(a){var s,r
if(a==null)s=null
else{s=A.oG(a.toLowerCase(),A.aQ("[\u09e6-\u09ef]",!0),t.A.a(t.k.a(new A.j8())),null)
r=A.aQ("[\\s\\-_/.]",!0)
s=A.bU(s,r,"")}return s},
uY(a,b,c,d){var s,r,q,p,o,n="mother_id",m="father",l=A.ja(a,d),k=A.be(c),j=A.ja(a,b.h(0,n)),i=A.eG(t.N)
if(k!=null)i.n(0,k)
s=l!=null
if(s){r=A.b([],t.s)
q=A.be(A.C(l.h(0,"name")))
if(q!=null)r.push(q)
q=A.be(A.C(l.h(0,"tag")))
if(q!=null)r.push(q)
i.B(0,r)}i.T(0,"")
if(i.A(0,A.be(A.C(b.h(0,m)))))return m
if(s){if(J.n(l.h(0,n),b.h(0,"id")))return"son"
p=l.h(0,n)!=null&&J.n(l.h(0,n),b.h(0,n))
o=A.be(A.C(l.h(0,m)))
if(!p)s=o!=null&&o!==""&&o===A.be(A.C(b.h(0,m)))
else s=!0
if(s)return"brother"}return i.A(0,A.be(A.C(j==null?null:j.h(0,m))))?"grandfather":null},
v1(a,b){var s,r,q,p,o,n,m=A.f(a.h(0,"today")),l=A.K(t.N,t.S)
for(s=A.ar(a.h(0,"milk")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.f,r=r.i("h.E");s.j();){p=s.d
if(p==null)p=r.a(p)
o=q.b(p.h(0,"cows"))?A.o(q.a(p.h(0,"cows")).h(0,b)):null
n=A.f(p.h(0,"on"))
if(o!=null){if(n===m)p=0
else p=n<m?-1:1
p=p<0}else p=!1
if(p){p=l.h(0,n)
l.l(0,n,(p==null?0:p)+o)}}if(l.a===0)s=null
else{s=l.$ti.i("ad<1>")
s=A.Y(new A.ad(l,s),s.i("q.E"))
B.a.an(s)
s=l.h(0,B.a.gac(s))}return s},
v2(a,b){var s
if(!J.n(b.h(0,"state"),"pregnant")){s=A.ar(a.h(0,"services"))
s=s.V(s,new A.jq(b))}else s=!0
return s},
p0(b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="on",a5=null,a6=864e8,a7="g",a8="gain_p",a9=t.N,b0=A.K(a9,t.P)
for(s=A.j7(b2,"weight"),r=s.length,q=0;q<s.length;s.length===r||(0,A.F)(s),++q){p=s[q]
b0.l(0,A.f(p.h(0,a4)),p)}s=b0.$ti.i("ah<2>")
o=A.Y(new A.ah(b0,s),s.i("q.E"))
if(o.length===0)return A.p(["last_g",null],a9,t.z)
n=B.a.gac(o)
m=B.a.gC(o)
l=A.f(b1.h(0,"today"))
k=A.o(b2.h(0,"target_g"))
j=new A.jd(n)
b0=o.length
i=b0<2?a5:j.$1(o[b0-2])
h=o.length<2?a5:j.$1(m)
g=A.C(b2.h(0,"target_on"))
b0=g==null
f=b0?a5:B.c.q(A.A(g+"T00:00:00Z").L(A.A(l+"T00:00:00Z")).a,a6)
e=k==null?a5:k-A.e(n.h(0,a7))
if(b0)d=a5
else{b0=A.f(n.h(0,a4))
d=B.c.q(A.A(g+"T00:00:00Z").L(A.A(b0+"T00:00:00Z")).a,a6)}c=A.e(n.h(0,a7))-A.e(m.h(0,a7))
b0=n.h(0,a7)
s=n.h(0,a4)
r=J.n(n.h(0,"guess"),!0)
b=A.b([],t.gP)
for(a=o.length,q=0;a0=o.length,q<a0;o.length===a||(0,A.F)(o),++q){p=o[q]
b.push([p.h(0,a4),p.h(0,a7),J.n(p.h(0,"guess"),!0)])}a=i!=null
if(a)if(!(i<=0))a0=a0>2&&h!=null&&i*2<h
else a0=!0
else a0=!1
a1=c>0
a2=a5
if(a1&&A.a1(b2.h(0,a8))&&!J.n(b2.h(0,a8),0)){a3=A.e(b2.h(0,a8))
if(a1){a1=t.t
a3=A.b([a3,1000],a1)
a1=A.b([c],a1)
a1=A.D(A.m(a3),A.m(a1))}else a1=a2}else a1=a2
if(e!=null&&e>0&&d!=null&&d>0){a2=t.t
a3=A.b([e],a2)
a2=A.b([d],a2)
a2=A.D(A.m(a3),A.m(a2))}else a2=a5
return A.p(["last_g",b0,"last_on",s,"guess",r,"weights",b,"gain_g",i,"gain_all_g",h,"stalled",a0,"kg_cost_p",a1,"target_g",k,"target_on",g,"days_left",f,"more_g",e,"need_g",a2,"expect_g",!a||d==null||d<0?a5:A.e(n.h(0,a7))+i*d],a9,t.z)},
v_(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="target_on",d=t.N,c=A.K(d,t.D)
for(s=A.ar(a.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(typeof q.h(0,"lot")=="string")J.fk(c.a_(A.f(q.h(0,"lot")),new A.ji()),q)}s=t.X
r=A.b([],s)
for(q=new A.a7(c,c.$ti.i("a7<1,2>")).gp(0),p=t.z;q.j();){o=q.d
n=o.a
m=o.b
l=J.aZ(m)
k=J.H(l.gC(m),e)
j=J.H(l.gC(m),"target_g")
i=A.p0(a,l.gC(m)).h(0,"days_left")
if(i==null){h=J.H(l.gC(m),e)
A:{if(typeof h=="string"){i=A.f(a.h(0,"today"))
g=A.A(h+"T00:00:00Z")
i=A.A(i+"T00:00:00Z")
i=B.c.q(g.b-i.b+1000*(g.a-i.a),864e8)
break A}i=null
break A}}g=A.b([],s)
for(m=l.gp(m);m.j();){l=m.gm()
f=A.K(d,p)
f.l(0,"id",l.h(0,"id"))
f.l(0,"name",A.bg(l))
f.B(0,A.p0(a,l))
g.push(f)}r.push(A.p(["lot",n,"target_on",k,"target_g",j,"days_left",i,"animals",g],d,p))}B.a.K(r,new A.jj())
return r},
qO(a,b){var s,r,q,p,o,n,m,l="milked",k=A.T(A.f(a.h(0,"today")),-b+1),j=A.b([],t.X)
for(s=A.ar(a.h(0,"milk_days")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
p=A.f(q.h(0,"on"))
if(p===k)p=0
else p=p<k?-1:1
if(p>=0)j.push(q)}o=new A.jA(j)
j=t.N
s=A.K(j,t.S)
for(n=0;n<5;++n){m=B.br[n]
s.l(0,m,o.$1(m))}j=A.bH(s,j,t.z)
j.l(0,l,o.$1(l))
r=o.$1(l)
q=s.$ti.i("ah<2>")
s=A.Y(new A.ah(s,q),q.i("q.E"))
j.l(0,"unexplained",r-A.b_(s))
j.l(0,"tank",a.h(0,"tank_ml"))
return j},
qM(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="feed_p",a="ml",a0=A.o(a2.h(0,"milk_price_p")),a1=A.b([],t.X)
for(s=A.ar(a2.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.f,r=r.i("h.E"),p=t.N,o=t.z,n=t.t,m=a0==null;s.j();){l=s.d
if(l==null)l=r.a(l)
k=l.h(0,"month")
j=!1
if(q.b(k)){if(k.h(0,b)!=null){j=A.o(k.h(0,a))
j=(j==null?0:j)>0||J.n(l.h(0,"state"),"milking")}i=k}else i=null
if(j){j=l.h(0,"id")
l=A.bg(l)
h=i.h(0,a)
g=i.h(0,b)
f=i.h(0,"other_p")
if(m)e=null
else{e=A.b([A.e(i.h(0,a)),a0],n)
d=A.b([1000],n)
d=A.D(A.m(e),A.m(d))
e=d}if(m)d=null
else{d=A.b([A.e(i.h(0,a)),a0],n)
c=A.b([1000],n)
c=A.D(A.m(d),A.m(c))-A.e(i.h(0,b))-A.e(i.h(0,"other_p"))
d=c}a1.push(A.p(["id",j,"name",l,"ml",h,"feed_p",g,"other_p",f,"milk_p",e,"profit_p",d],p,o))}}B.a.K(a1,new A.jr())
return a1},
v6(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="fat_x100",a1=t.N,a2=A.K(a1,t.bZ)
for(s=A.ar(a3.h(0,"milk_tests")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
a2.a_(A.f(q.h(0,"work_date")),new A.jx()).a_(A.f(q.h(0,"source")),new A.jy(q))}s=A.b([],t.X)
for(r=new A.a7(a2,a2.$ti.i("a7<1,2>")).gp(0),q=t.z,p=t.P,o=t.g;r.j();){n=r.d
m=n.a
l=n.b
k=l.h(0,"own")
j=l.h(0,"centre")
i=o.a(a3.h(0,"milk_days"))
i=J.I(i==null?B.h:i,p)
h=i.$ti
h=A.af(new A.B(i,h.i("t(h.E)").a(new A.jz(n)),h.i("B<h.E>")),p)
i=h==null?a:J.H(h,"sold")
h=l.h(0,"own")
g=h==null?a:h.h(0,a0)
l=l.h(0,"centre")
f=l==null?a:l.h(0,a0)
A:{e=A.a1(g)
l=!1
if(e){l=A.a1(f)
d=g
c=f}else{d=a
c=d}if(l){b=A.e(e?c:f)
if(typeof d!=="number")return A.ay(d)
l=b-d
break A}l=a
break A}s.push(A.p(["on",m,"own",k,"centre",j,"sold_ml",i,"fat_gap_x100",l],a1,q))}return s},
uZ(a,b){var s,r,q,p,o,n,m,l,k="farm/calf",j=A.f(b.h(0,"id")),i=t.X,h=A.b([],i),g=new A.jf(h),f=A.ja(a,b.h(0,"mother_id")),e=A.C(b.h(0,"born_on")),d=$.a?"\u099c\u09a8\u09cd\u09ae":"Born"
if(f==null)s=null
else{s="\u09ae\u09be "+A.bg(f)
r="Mother "+A.bg(f)
s=$.a?s:r}g.$4(e,k,d,s)
for(e=A.jw(a,j),d=e.length,s=t.s,q=0;q<e.length;e.length===d||(0,A.F)(e),++q){p=e[q]
r=A.f(p.h(0,"served_on"))
o=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
n=A.b([],s)
m=A.C(p.h(0,"sire"))
if(m!=null)n.push(m)
n.push(A.qI(A.f(p.h(0,"state"))))
g.$4(r,"farm/semen-straw",o,B.a.G(n,", "))}if(!B.a.V(A.j7(b,"calve"),new A.jg(b))){e=A.C(b.h(0,"calved_on"))
g.$3(e,k,$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved")}for(e=A.ar(b.h(0,"events")),d=e.$ti,e=new A.k(e,e.gk(0),d.i("k<h.E>")),d=d.i("h.E");e.j();){s=e.d
if(s==null)s=d.a(s)
l=A.qF(s)
g.$4(A.f(s.h(0,"on")),l.a,l.b,l.c)}for(e=A.ar(a.h(0,"holds")),d=e.$ti,e=new A.k(e,e.gk(0),d.i("k<h.E>")),d=d.i("h.E");e.j();){s=e.d
if(s==null)s=d.a(s)
if(J.n(s.h(0,"animal_id"),j)){r=A.f(s.h(0,"starts_on"))
o=$.a?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
g.$4(r,"farm/syringe",o,A.C(s.h(0,"medicine")))}}i=A.b([],i)
e=A.b([],t.aV)
for(d=A.ez(h,0,t.P),s=J.a3(d.a),r=d.b,d=new A.aI(s,r,A.E(d).i("aI<1>"));d.j();){o=d.c
o=o>=0?new A.y(r+o,s.gm()):A.ab(A.ag())
e.push(new A.y(o.a,o.b))}B.a.K(e,new A.jh())
d=e.length
q=0
for(;q<e.length;e.length===d||(0,A.F)(e),++q)i.push(e[q].b)
return i},
v4(a){var s,r,q,p,o,n,m,l,k=(B.c.bG(a,100,500)-100)/400,j=A.b([],t.cZ)
for(s=A.ez(B.dy,0,t.a6),r=J.a3(s.a),q=s.b,s=new A.aI(r,q,A.E(s).i("aI<1>"));s.j();){p=s.c
p=p>=0?new A.y(q+p,r.gm()):A.ab(A.ag())
o=p.a
n=p.b
p=n.a
if(!(o>=0&&o<9))return A.j(B.H,o)
m=B.H[o]
l=n.b
j.push(new A.dP(p+(m.a-p)*k,l+(m.b-l)*k))}return j},
v0(a){var s,r,q,p,o,n,m=A.b([],t.X)
for(s=A.ar(a.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E"),q=t.P,p=t.g;s.j();){o=s.d
if(o==null)o=r.a(o)
n=!1
if(J.n(o.h(0,"sex"),"m"))if(!J.n(o.h(0,"state"),"calf"))if(o.h(0,"lot")!=null){n=p.a(a.h(0,"services"))
n=J.I(n==null?B.h:n,q)
n=n.V(n,new A.jm(o))}else n=!0
if(n)m.push(new A.jn(a,o).$0())}return m},
uW(a,b){var s,r,q=B.e.bf(b,"animal:")?B.e.ah(b,7):null,p=A.be(B.e.aK(b))
if(p==null||p==="")return null
s=A.ar(a.h(0,"animals"))
r=s.$ti
return A.af(new A.B(s,r.i("t(h.E)").a(new A.j9(q,p)),r.i("B<h.E>")),t.P)},
ex(a){var s
switch(a){case"high":s=$.a?"\u09ac\u09c7\u09b6\u09bf \u09a6\u09c1\u09a7":"High milk"
break
case"low":s=$.a?"\u0995\u09ae \u09a6\u09c1\u09a7":"Low milk"
break
case"milk":s=$.a?"\u09a6\u09c1\u09a7\u09c7":"In milk"
break
case"open":s=$.a?"\u0996\u09be\u09b2\u09bf":"Open"
break
case"dry":s=$.a?"\u09b6\u09c1\u0995\u09a8\u09cb":"Dry"
break
case"pregnant":s=$.a?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"heifer":s=$.a?"\u09ac\u0995\u09a8\u09be":"Heifers"
break
case"calf":s=$.a?"\u09ac\u09be\u099b\u09c1\u09b0":"Calves"
break
default:s=$.a?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Fattening"
break}return s},
qG(a){var s
A:{s="farm/calf"
if("high"===a||"low"===a||"milk"===a){s="farm/milk-can"
break A}if("heifer"===a){s="farm/heifer"
break A}if("calf"===a)break A
if("fattening"===a){s="farm/bull"
break A}if("pregnant"===a)break A
s="farm/cow"
break A}return s},
qI(a){var s
switch(a){case"waiting":s=$.a?"\u09ab\u09c7\u09b0\u09be\u09b0 \u0985\u09aa\u09c7\u0995\u09cd\u09b7\u09be":"Waiting to see"
break
case"pregnant":s=$.a?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"returned":s=$.a?"\u09ab\u09bf\u09b0\u09c7\u099b\u09c7":"Came back"
break
case"calved":s=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Calved"
break
case"lost":s=$.a?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
break
default:s=$.a?"\u0985\u099c\u09be\u09a8\u09be":"Not known"
break}return s},
qJ(a){var s
switch(a){case"stands":s=$.a?"\u0985\u09a8\u09cd\u09af\u09c7 \u0989\u09a0\u09b2\u09c7 \u09a6\u09be\u0981\u09a1\u09bc\u09bf\u09af\u09bc\u09c7 \u09a5\u09be\u0995\u09c7":"Stands to be mounted"
break
case"mounts":s=$.a?"\u0985\u09a8\u09cd\u09af\u09c7\u09b0 \u0993\u09aa\u09b0 \u0993\u09a0\u09c7":"Mounts others"
break
case"mucus":s=$.a?"\u09b8\u09cd\u09ac\u099a\u09cd\u099b \u09b2\u09be\u09b2\u09be":"Clear mucus"
break
case"restless":s=$.a?"\u0985\u09b8\u09cd\u09a5\u09bf\u09b0":"Restless"
break
case"bellows":s=$.a?"\u09a1\u09be\u0995\u09be\u09a1\u09be\u0995\u09bf":"Bellows"
break
case"swollen":s=$.a?"\u09af\u09cb\u09a8\u09bf\u09ae\u09c1\u0996 \u09ab\u09cb\u09b2\u09be":"Swollen vulva"
break
case"less_milk":s=$.a?"\u09a6\u09c1\u09a7 \u0995\u09ae":"Less milk"
break
default:s=$.a?"\u0996\u09be\u0993\u09af\u09bc\u09be \u0995\u09ae":"Eats less"
break}return s},
qE(a){var s
switch(a){case"easy":s=$.a?"\u09a8\u09bf\u099c\u09c7 \u09a8\u09bf\u099c\u09c7":"By herself"
break
case"helped":s=$.a?"\u09b8\u09be\u09b9\u09be\u09af\u09cd\u09af \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"With help"
break
default:s=$.a?"\u0995\u09a0\u09bf\u09a8, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"Hard, with a vet"
break}return s},
uU(a){var s
switch(a){case"father":s=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ac\u09be\u09ac\u09be":"This bull is her father"
break
case"son":s=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09bf\u099c\u09c7\u09b0 \u09ac\u09be\u099b\u09c1\u09b0":"This bull is her own son"
break
case"brother":s=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ad\u09be\u0987":"This bull is her brother"
break
default:s=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09be\u09a8\u09be":"This bull is her mother's father"
break}return s},
qH(a){var s
switch(a){case"lf":s=$.a?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09ac\u09be\u0981":"Front left"
break
case"rf":s=$.a?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09a1\u09be\u09a8":"Front right"
break
case"lr":s=$.a?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09ac\u09be\u0981":"Rear left"
break
default:s=$.a?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09a1\u09be\u09a8":"Rear right"
break}return s},
oZ(a){var s
switch(a){case 0:s=$.a?"\u09ad\u09be\u09b2\u09cb":"Clean"
break
case 1:s=$.a?"\u09b8\u09be\u09ae\u09be\u09a8\u09cd\u09af":"Trace"
break
case 2:s="+"
break
case 3:s="++"
break
case 4:s="+++"
break
default:s=$.a?"\u09a6\u09c1\u09a7 \u0986\u09b8\u09c7 \u09a8\u09be":"No milk"
break}return s},
uT(a){var s
switch(a){case 0:s=$.a?"\u09aa\u09be\u09a4\u09b2\u09be \u09a5\u09be\u0995\u09c7, \u0995\u09bf\u099b\u09c1 \u099c\u09ae\u09c7 \u09a8\u09be":"Stays liquid, nothing forms"
break
case 1:s=$.a?"\u09b8\u09be\u09ae\u09be\u09a8\u09cd\u09af \u099c\u09ae\u09c7, \u09a8\u09be\u09a1\u09bc\u09be\u09b2\u09c7 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09af\u09be\u09af\u09bc":"A little forms and goes when moved"
break
case 2:s=$.a?"\u09a6\u09be\u09a8\u09be \u09a6\u09be\u09a8\u09be \u09b8\u09cd\u09aa\u09b7\u09cd\u099f, \u099c\u09c7\u09b2\u09bf \u09b9\u09af\u09bc \u09a8\u09be":"Clear lumps, no gel"
break
case 3:s=$.a?"\u09b8\u09cd\u09aa\u09b7\u09cd\u099f \u099c\u09c7\u09b2\u09bf \u09b9\u09af\u09bc":"A clear gel"
break
default:s=$.a?"\u09b6\u0995\u09cd\u09a4 \u099c\u09c7\u09b2\u09bf, \u09aa\u09be\u09a4\u09cd\u09b0\u09c7 \u09b2\u09c7\u0997\u09c7 \u09a5\u09be\u0995\u09c7":"A strong gel that sticks to the paddle"
break}return s},
uV(a){var s
switch(a){case 1:s=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u0997\u09ad\u09c0\u09b0 \u0997\u09b0\u09cd\u09a4, \u09aa\u09be\u0981\u099c\u09b0\u09c7\u09b0 \u09b9\u09be\u09a1\u09bc \u09a7\u09be\u09b0\u09be\u09b2\u09cb":"Deep hollow at the tail head, sharp short ribs"
break
case 2:s=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u0997\u09b0\u09cd\u09a4 \u09a6\u09c7\u0996\u09be \u09af\u09be\u09af\u09bc, \u09b9\u09be\u09a1\u09bc \u098f\u0995\u099f\u09c1 \u0997\u09cb\u09b2":"A hollow at the tail head, ribs a little rounded"
break
case 3:s=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u09b9\u09be\u09b2\u0995\u09be \u099a\u09b0\u09cd\u09ac\u09bf, \u099a\u09be\u09aa \u09a6\u09bf\u09b2\u09c7 \u09b9\u09be\u09a1\u09bc \u09ac\u09cb\u099d\u09be \u09af\u09be\u09af\u09bc":"Some fat at the tail head, ribs felt with pressure"
break
case 4:s=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u099a\u09b0\u09cd\u09ac\u09bf\u09b0 \u099a\u09be\u0995\u09be, \u09b9\u09be\u09a1\u09bc \u09b9\u09be\u09a4\u09c7 \u09b2\u09be\u0997\u09c7 \u09a8\u09be":"Patches of fat at the tail head, ribs not felt"
break
default:s=$.a?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be \u099a\u09b0\u09cd\u09ac\u09bf\u09a4\u09c7 \u09a2\u09be\u0995\u09be, \u09b9\u09be\u09a1\u09bc \u09a6\u09c7\u0996\u09be \u09af\u09be\u09af\u09bc \u09a8\u09be":"Tail head buried in fat, no bones seen"
break}return s},
qF(a){var s,r,q,p,o,n,m=null,l="farm/cow",k="farm/calf"
switch(a.h(0,"kind")){case"heat":s=$.a?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"In heat"
r=A.b([],t.s)
if(typeof a.h(0,"time")=="string")r.push(A.pj(A.f(a.h(0,"time"))))
q=t.g.a(a.h(0,"signs"))
q=J.a3(q==null?B.h:q)
while(q.j())r.push(A.qJ(A.i(q.gm())))
s=new A.v(l,s,B.a.G(r,", "))
break
case"check":s=$.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
switch(a.h(0,"result")){case"pregnant":r=$.a?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"empty":r=$.a?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break
default:r=$.a?"\u09ac\u09cb\u099d\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf":"Not clear"
break}r=new A.v("ui/stethoscope",s,r)
s=r
break
case"lost":s=$.a?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
s=new A.v("ui/warning",s,A.C(a.h(0,"note")))
break
case"calve":s=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved"
r=A.qE(A.i(a.h(0,"ease")))
q=A.o(a.h(0,"alive"))
q=A.u(A.x(q==null?0:q),m)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be \u099c\u09c0\u09ac\u09bf\u09a4"
p=A.i(a.h(0,"alive"))+" alive"
s=new A.v(k,s,B.a.G(A.b([r,$.a?q:p],t.s),", "))
break
case"dry":s=new A.v("farm/milk-can",$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",m)
break
case"wean":s=new A.v(k,$.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",m)
break
case"weight":s="\u0993\u099c\u09a8 "+A.a5(A.e(a.h(0,"g")))
r="Weight "+A.a5(A.e(a.h(0,"g")))
s=$.a?s:r
if(J.n(a.h(0,"guess"),!0))r=$.a?"\u09ab\u09bf\u09a4\u09be\u09af\u09bc, \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995":"By tape, a guess"
else r=m
r=new A.v("farm/weigh",s,r)
s=r
break
case"score":s="\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be "+A.U(A.e(a.h(0,"x100")),2,m)
r="Body condition "+A.U(A.e(a.h(0,"x100")),2,m)
s=new A.v(l,$.a?s:r,m)
break
case"udder":s=$.a?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test"
r=A.b([],t.s)
for(o=0;o<4;++o){n=B.K[o]
if(!J.n(a.h(0,n),0))r.push(A.qH(n)+" "+A.oZ(A.o(a.h(0,n))))}s=new A.v("farm/drinker",s,B.a.G(r,", "))
break
default:s=new A.v("ui/info",A.lt(A.i(a.h(0,"kind"))),A.C(a.h(0,"reason")))
break}return s},
j6:function j6(a){this.a=a},
jv:function jv(){},
jp:function jp(a){this.a=a},
jb:function jb(){},
jc:function jc(a,b){this.a=a
this.b=b},
je:function je(){},
js:function js(a){this.a=a},
jt:function jt(){},
j8:function j8(){},
jq:function jq(a){this.a=a},
jd:function jd(a){this.a=a},
ji:function ji(){},
jj:function jj(){},
jA:function jA(a){this.a=a},
jB:function jB(a){this.a=a},
jr:function jr(){},
jx:function jx(){},
jy:function jy(a){this.a=a},
jz:function jz(a){this.a=a},
jf:function jf(a){this.a=a},
jg:function jg(a){this.a=a},
jh:function jh(){},
jm:function jm(a){this.a=a},
jn:function jn(a,b){this.a=a
this.b=b},
jk:function jk(a){this.a=a},
jo:function jo(a){this.a=a},
jl:function jl(a){this.a=a},
j9:function j9(a,b){this.a=a
this.b=b},
qQ(a){var s,r,q,p,o,n="weight_g",m=t.P,l=m.a(a.h(0,"figures")),k=A.o(l.h(0,"avg_g")),j=A.C(l.h(0,"avg_on"))
if(k==null||j==null)return null
s=A.b([],t.X)
r=t.g.a(a.h(0,"days"))
r=J.I(r==null?B.h:r,m)
q=r.$ti
r=new A.k(r,r.gk(0),q.i("k<h.E>"))
q=q.i("h.E")
while(r.j()){p=r.d
if(p==null)p=q.a(p)
if(p.h(0,n)!=null)s.push(p)}o=A.af(s,m)
if(o==null||J.n(o.h(0,"on"),j))return null
m=t.t
s=A.b([k-A.e(o.h(0,n)),10],m)
r=A.f(o.h(0,"on"))
m=A.b([B.c.q(A.A(j+"T00:00:00Z").L(A.A(r+"T00:00:00Z")).a,864e8)],m)
return A.D(A.m(s),A.m(m))},
v8(a,b){return b==="gain_x10"?A.qQ(a):A.o(t.P.a(a.h(0,"figures")).h(0,b))},
v7(b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="sold_g",e=null,d="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09b9\u0993\u09af\u09bc\u09be \u0993\u099c\u09a8",c="Weight sold",b="placed",a="All costs",a0="live_g",a1="\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8",a2="Weight in the shed",a3=t.P,a4=a3.a(b2.h(0,"figures")),a5=new A.jH(a4),a6=A.C(a4.h(0,"basis_on")),a7=a5.$1("left"),a8=a5.$1("avg_g"),a9=new A.jC(a6,b2),b0=a5.$1("feed_g"),b1=a9.$1("feed_g")
if(typeof b0!=="number")return b0.a7()
if(typeof b1!=="number")return A.ay(b1)
s=b0-b1
b1=a9.$1("dead")
if(typeof b1!=="number")return A.ay(b1)
b0=a9.$1("culled")
if(typeof b0!=="number")return A.ay(b0)
r=a7+b1+b0
b0=a5.$1(f)
b1=r*a8
if(typeof b0!=="number")return b0.ad()
q=b0+b1
p=A.f(b2.h(0,"placed_on"))
b0=a6==null
o=b0?a5.$1("age_days"):B.c.q(A.A(a6+"T00:00:00Z").L(A.A(p+"T00:00:00Z")).a,864e8)
n=new A.jG()
if(b0)m=""
else{b0=" ("+A.M(a6)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4)"
l=" (until "+A.M(a6)+")"
m=$.a?b0:l}b0=t.cI
l=A.b([],b0)
k=a5.$1(f)
if(typeof k!=="number")return k.X()
if(k>0)l.push(n.$3(d,c,A.a5(a5.$1(f))))
if(r>0&&a8>0)l.push(n.$3("\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8: "+A.u(A.x(r),e)+"\u099f\u09bf \xd7 "+A.u(A.x(a8),e)+" \u0997\u09cd\u09b0\u09be\u09ae","In the shed: "+A.u(A.x(r),e)+" \xd7 "+A.u(A.x(a8),e)+" g",A.a5(b1)))
switch(b3){case"fcr_x100":a3=A.b([n.$3("\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af"+m,"All feed"+m,A.a5(s))],b0)
B.a.B(a3,l)
a3=new A.y(a3,$.a?"\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964 \u09af\u09a4 \u0995\u09ae, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"All feed \xf7 all weight. Lower is better.")
break
case"epef":a3=t.t
b1=A.b([q],a3)
l=a5.$1(b)
if(typeof l!=="number")return l.cM()
k=A.b([l<1?1:a5.$1(b),10],a3)
k=A.U(A.D(A.m(b1),A.m(k)),2,e)
b1=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
b0=A.b([n.$3("\u09ac\u09c7\u0981\u099a\u09c7 \u09a5\u09be\u0995\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u0993\u099c\u09a8, \u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7","Weight for each bird placed",k+" "+b1),n.$3("\u09ac\u09af\u09bc\u09b8"+m,"Age"+m,A.a2(o))],b0)
if(q>0){b1=A.b([s,100],a3)
a3=A.b([q],a3)
a3=A.D(A.m(b1),A.m(a3))
a3=a3
a3.toString
b0.push(n.$3("\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af","Feed for 1 kg",A.ca("fcr_x100",a3)))}a3=new A.y(b0,$.a?"\u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09b0 \u0993\u099c\u09a8 (\u0995\u09c7\u099c\u09bf) \xd7 \u09e7\u09e6,\u09e6\u09e6\u09e6 \xf7 (\u09ac\u09af\u09bc\u09b8 \xd7 \u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af)\u0964 \u09af\u09a4 \u09ac\u09c7\u09b6\u09bf, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"Weight for each bird placed (kg) \xd7 10,000 \xf7 (age \xd7 feed for 1 kg). Higher is better.")
break
case"death_x10":a3=A.b([n.$3("\u09ae\u09b0\u09c7\u099b\u09c7","Died",A.u(A.x(a5.$1("dead")),e)),n.$3("\u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2","Placed",A.u(A.x(a5.$1(b)),e))],b0)
a3=new A.y(a3,$.a?"\u09ae\u09b0\u09c7\u099b\u09c7 \xf7 \u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2 \xd7 \u09e7\u09e6\u09e6\u0964 \u09ac\u09be\u09a4\u09bf\u09b2 \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"Died \xf7 placed \xd7 100. Culled birds are not in it.")
break
case"gain_x10":b0=A.b([],b0)
b1=t.g.a(b2.h(0,"days"))
a3=J.I(b1==null?B.h:b1,a3)
b1=a3.$ti
l=b1.i("t(h.E)").a(new A.jF())
a3=a3.gp(a3)
b1=new A.aL(a3,l,b1.i("aL<h.E>"))
while(b1.j()){l=a3.gm()
k=A.M(A.f(l.h(0,"on")))
l=A.u(A.x(A.e(l.h(0,"weight_g"))),e)
j=$.a?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
b0.push(new A.cI(l+" "+j,k))}a3=new A.y(b0,$.a?"(\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u2212 \u09aa\u09cd\u09b0\u09a5\u09ae \u0993\u099c\u09a8) \xf7 \u09ae\u09be\u099d\u09c7\u09b0 \u09a6\u09bf\u09a8\u0964":"(Last weight \u2212 first weight) \xf7 the days between.")
break
case"cost_per_kg_p":a3=A.b([n.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",a,A.N(a5.$1("cost_p"),e,!0))],b0)
b0=a5.$1(f)
if(typeof b0!=="number")return b0.X()
if(b0>0)a3.push(n.$3(d,c,A.a5(a5.$1(f))))
b0=a5.$1(a0)
if(typeof b0!=="number")return b0.X()
if(b0>0)a3.push(n.$3(a1,a2,A.a5(a5.$1(a0))))
a3=new A.y(a3,$.a?"\u09ae\u09cb\u099f \u0996\u09b0\u099a \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964":"All costs \xf7 all weight.")
break
default:a3=A.b([n.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",a,A.N(a5.$1("cost_p"),e,!0)),n.$3("\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09a5\u09c7\u0995\u09c7 \u098f\u09b8\u09c7\u099b\u09c7","Came in from sales",A.N(a5.$1("income_p"),e,!0)),n.$3(a1,a2,A.a5(a5.$1(a0)))],b0)
a3=new A.y(a3,$.a?"(\u09ae\u09cb\u099f \u0996\u09b0\u099a \u2212 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u099f\u09be\u0995\u09be) \xf7 \u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8\u0964 \u098f\u0996\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09af\u09be \u0996\u09b0\u099a \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac, \u09b8\u09be\u09ae\u09a8\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"(All costs \u2212 money from sales) \xf7 weight in the shed. Costs until now; the feed to come is not in it.")
break}i=a3.a
b0=A.v8(b2,b3)
b1=A.b([],t.o)
for(l=i.length,k=t.N,h=0;h<i.length;i.length===l||(0,A.F)(i),++h){g=i[h]
b1.push(A.p(["what",g.b,"value",g.a],k,k))}return A.p(["value",b0,"lines",b1,"rule",a3.b],k,t.z)},
jH:function jH(a){this.a=a},
jC:function jC(a,b){this.a=a
this.b=b},
jD:function jD(a){this.a=a},
jE:function jE(a){this.a=a},
jG:function jG(){},
jF:function jF(){},
vk(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.E(a2),b=t.N,a=A.pa(new A.ad(a2,c.i("ad<1>")),b),a0=A.E(a3)
a.B(0,new A.ad(a3,a0.i("ad<1>")))
s=A.b([],t.dY)
for(r=a1.length,q=0;q<a1.length;a1.length===r||(0,A.F)(a1),++q){p=a1[q]
if(a.ak(0,p.a[0].gaj()))s.push(p)}r=t.s
o=A.b([],r)
for(n=a1.length,q=0;q<a1.length;a1.length===n||(0,A.F)(a1),++q){p=a1[q]
if(!B.a.A(s,p))o.push(p.a[1])}m=new A.ka(o)
if(s.length===0)return m.$1(B.ev)
l=new A.kc(s)
n=A.b([],t.n)
for(k=s.length,q=0;q<s.length;s.length===k||(0,A.F)(s),++q)n.push(s[q].a[3])
j=l.$3(n,a2,a3)
if(j==null){s=A.b([],r)
for(c=new A.a7(a2,c.i("a7<1,2>")).gp(0),r=t.S;c.j();){o=c.d
i=o.a
if(l.$3(n,A.p([i,o.b],b,r),B.r)==null)s.push(i)}for(c=new A.a7(a3,a0.i("a7<1,2>")).gp(0);c.j();){a0=c.d
i=a0.a
if(l.$3(n,B.r,A.p([i,a0.b],b,r))==null)s.push(i)}if(s.length!==0)c=s
else{c=A.Y(a,b)
if(a.a===0)c.push("together")}return m.$1(c)}c=t.S
a=A.K(b,c)
for(a0=t.Z,r=A.ez(s,0,a0),n=J.a3(r.a),k=r.b,r=new A.aI(n,k,A.E(r).i("aI<1>")),h=J.Q(j);r.j();){g=r.c
g=g>=0?new A.y(k+g,n.gm()):A.ab(A.ag())
a.l(0,g.b.a[1],B.C.cG(h.h(j,g.a)*1e5))}a.bc(0,new A.k2())
r=a.$ti
f=new A.a7(a,r.i("a7<1,2>")).aA(0,new A.k3()).a
n=a.h(0,f)
n.toString
a.l(0,f,n+1e5-new A.ah(a,r.i("ah<2>")).D(0,0,new A.k4(),c))
a0=A.K(b,a0)
for(r=s.length,q=0;q<s.length;s.length===r||(0,A.F)(s),++q){p=s[q]
a0.l(0,p.a[1],p)}e=new A.kb(a,a0)
s=a0.$ti.i("ah<2>")
d=new A.bp(new A.B(new A.ah(a0,s),s.i("t(q.E)").a(new A.k5(a)),s.i("B<q.E>")),s.i("aw<d>(q.E)").a(new A.k6()),s.i("bp<q.E,aw<d>>")).aA(0,new A.k7())
s=e.$1(new A.k8())
c=A.K(b,c)
for(b=d.gp(d);b.j();){a0=b.gm()
c.l(0,a0,e.$1(new A.k9(a0)))}return new A.cM([B.e1,a,c,s,o])},
vj(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a7.length,a2=a8.length,a3=2*a2,a4=a1+a3,a5=A.b([],t.gy),a6=A.b([],t.t)
for(s=A.ez(a8,0,t.cs),r=J.a3(s.a),q=s.b,s=new A.aI(r,q,A.E(s).i("aI<1>")),p=a1+a2,o=a4+1,n=t.i;s.j();){m=s.c
m=m>=0?new A.y(q+m,r.gm()):A.ab(A.ag())
l=m.a
k=m.b
j=k.a
i=k.b
m=J.aZ(j)
h=m.D(j,Math.abs(i),new A.jZ(),n)
g=i<0?-1:1
f=g/(h===0?1:h)
e=A.b4(o,0,!1,n)
for(d=0;d<a1;++d)B.a.l(e,d,m.h(j,d)*f)
if(!k.c){m=f<0?-1:1
B.a.l(e,a1+l,m)}m=p+l
B.a.l(e,m,1)
B.a.l(e,a4,i*f)
B.a.n(a5,e)
B.a.n(a6,m)}c=new A.k1(a2,a6,a5,a4)
s=A.Y(A.b4(p,0,!1,n),n)
B.a.B(s,A.b4(a2,1,!1,n))
c.$2(s,p)
s=new A.k0(a2,a6,a1,a5,a4).$0()
if(typeof s!=="number")return s.X()
if(s>1e-7)return null
for(l=0;l<a2;++l){if(!(l<a6.length))return A.j(a6,l)
if(a6[l]<p)continue
for(s=a5.length,d=0;d<p;++d){if(!(l<s))return A.j(a5,l)
r=a5[l]
if(!(d<r.length))return A.j(r,d)
if(Math.abs(r[d])>1e-7){A.r0(a5,l,d)
B.a.l(a6,l,d)
break}}}b=B.a.D(a7,1,new A.k_(),n)
s=A.b([],t.n)
for(r=a7.length,a=0;a<a7.length;a7.length===r||(0,A.F)(a7),++a)s.push(a7[a]/b)
B.a.B(s,A.b4(a3,0,!1,n))
c.$2(s,p)
a0=A.b4(a1,0,!1,n)
for(l=0;l<a2;++l){if(!(l<a6.length))return A.j(a6,l)
a3=a6[l]
if(a3<a1){if(!(l<a5.length))return A.j(a5,l)
s=a5[l]
if(!(a4<s.length))return A.j(s,a4)
B.a.l(a0,a3,s[a4])}}return a0},
r0(a,b,c){var s,r,q,p,o,n,m
if(!(b>=0&&b<a.length))return A.j(a,b)
s=a[b]
if(!(c>=0&&c<s.length))return A.j(s,c)
r=s[c]
q=0
for(;;){s=a.length
if(!(b<s))return A.j(a,b)
p=a[b]
if(!(q<p.length))break
B.a.l(p,q,p[q]/r);++q}for(o=0;o<s;++o){if(!(o<s))return A.j(a,o)
p=a[o]
if(!(c<p.length))return A.j(p,c)
n=p[c]
if(o===b||n===0)continue
q=0
for(;;){s=a.length
if(!(o<s))return A.j(a,o)
p=a[o]
if(!(q<p.length))break
m=p[q]
if(!(b<s))return A.j(a,b)
s=a[b]
if(!(q<s.length))return A.j(s,q)
B.a.l(p,q,m-n*s[q]);++q}}},
ka:function ka(a){this.a=a},
kc:function kc(a){this.a=a},
kg:function kg(a,b){this.a=a
this.b=b},
kd:function kd(a){this.a=a},
ke:function ke(a){this.a=a},
kf:function kf(a){this.a=a},
k2:function k2(){},
k3:function k3(){},
k4:function k4(){},
kb:function kb(a,b){this.a=a
this.b=b},
k5:function k5(a){this.a=a},
k6:function k6(){},
k7:function k7(){},
k8:function k8(){},
k9:function k9(a){this.a=a},
jZ:function jZ(){},
k1:function k1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k0:function k0(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
k_:function k_(){},
b1(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
wl(a){var s,r,q,p=t.P,o=A.Y(A.we(a),p)
B.a.B(o,A.wg(a))
B.a.B(o,A.wf(a))
B.a.B(o,A.wj(a))
B.a.B(o,A.wk(a))
B.a.B(o,A.wh(a))
B.a.bc(o,new A.lT())
B.a.K(o,new A.lU())
s=t.S
r=A.b6(o,0,A.cS(5,"count",s),A.X(o).c).av(0)
q=A.wi(a)
B.a.K(q,new A.lV())
o=B.a.D(o,0,new A.lW(),s)
p=A.Y(r,p)
B.a.B(p,A.b6(q,0,A.cS(5-r.length,"count",s),A.X(q).c))
return A.p(["loss_p",o,"lines",p],t.N,t.z)},
lP(a,b,c,d,e,f,g){return A.p(["key",a,"to",b,"id",c,"icon",d,"title",e,"under",f,"loss_p",g],t.N,t.z)},
we(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1=A.T(A.f(a3.h(0,"today")),-6),a2=A.b([],t.X)
for(s=A.b1(a3.h(0,"batches")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.t,p=t.N,o=t.z,n=t.P,m=t.S,l=t.g,r=r.i("h.E");s.j();){k=s.d
if(k==null)k=r.a(k)
j=n.a(k.h(0,"figures"))
i=A.e(j.h(0,"placed"))
h=A.o(j.h(0,"lay_from")==null?j.h(0,"cost_p"):j.h(0,"rear_p"))
if(h==null||h<=0||i<=0)continue
g=l.a(k.h(0,"days"))
g=J.I(g==null?B.h:g,n)
f=g.$ti
e=new A.B(g,f.i("t(h.E)").a(new A.lN(a1)),f.i("B<h.E>")).D(0,0,new A.lO(),m)
if(e===0)continue
g=A.b([h],q)
f=A.b([i],q)
d=A.D(A.m(g),A.m(f))
f=A.i(k.h(0,"id"))
g=A.f(k.h(0,"id"))
c=A.i(k.h(0,"name"))+": \u09ed \u09a6\u09bf\u09a8\u09c7 "+A.u(A.x(e),a0)+"\u099f\u09bf \u0997\u09c7\u099b\u09c7"
k=A.i(k.h(0,"name"))+": "+A.u(A.x(e),a0)+" lost in 7 days"
if($.a)k=c
c="\u09aa\u09cd\u09b0\u09a4\u09bf\u099f\u09bf\u09b0 \u09aa\u09c7\u099b\u09a8\u09c7 \u0997\u09c7\u099b\u09c7 "+A.N(d,a0,!0)
b="Each had cost "+A.N(d,a0,!0)
c=$.a?c:b
b=A.b([h,e],q)
a=A.b([i],q)
B.a.n(a2,A.p(["key","deaths:"+f,"to","batch","id",g,"icon","farm/heap","title",k,"under",c,"loss_p",A.D(A.m(b),A.m(a))],p,o))}return a2},
wg(a){var s,r,q,p,o,n,m=null,l=A.qL(a),k=A.p2(a)
if(l.length===0||k==null)return B.j
s=B.a.D(l,0,new A.lR(),t.S)
r=l.length===1
q=r?"animal":"herd"
r=r?A.f(B.a.gC(l).h(0,"id")):m
p=l.length
if(p===1){p=A.i(B.a.gC(l).h(0,"name"))+"-\u098f\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a8\u09bf\u09a4\u09c7 \u09a6\u09c7\u09b0\u09bf \u09b9\u099a\u09cd\u099b\u09c7"
o=A.i(B.a.gC(l).h(0,"name"))+" is late to be in calf"
p=$.a?p:o}else{p=A.u(A.x(p),m)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a8\u09bf\u09a4\u09c7 \u09a6\u09c7\u09b0\u09bf"
o=""+l.length+" cows are late to be in calf"
p=$.a?p:o}o="\u098f\u0987 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7 "+A.a2(s)+", \u09a6\u09bf\u09a8\u09c7 "+A.N(A.e(k.h(0,"p")),m,!0)
n=A.a2(s)+" this week, "+A.N(A.e(k.h(0,"p")),m,!0)+" a day"
o=$.a?o:n
return A.b([A.lP("open",q,r,"farm/cow",p,o,s*A.e(k.h(0,"p")))],t.X)},
wf(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="milk",d=A.o(a.h(0,"milk_price_p")),c=A.f(a.h(0,"today"))
if(d==null)return B.j
s=t.N
r=t.S
q=A.K(s,r)
p=A.K(s,r)
o=A.eG(s)
n=A.eG(s)
for(s=A.b1(a.h(0,e)),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),m=t.f,l=c+"T00:00:00Z",r=r.i("h.E");s.j();){k=s.d
if(k==null)k=r.a(k)
j=A.f(k.h(0,"on"))
i=A.A(l)
j=A.A(j+"T00:00:00Z")
h=B.c.q(i.b-j.b+1000*(i.a-j.a),864e8)
if(!m.b(k.h(0,"cows"))||h<1||h>14)continue
j=h<=7
i=j?o:n
i.n(0,A.i(k.h(0,"on"))+A.i(k.h(0,"session")))
g=j?q:p
m.a(k.h(0,"cows")).U(0,new A.lQ(g))}s=o.a
if(s===0||s!==n.a)return B.j
for(s=q.$ti.i("ad<1>"),r=s.i("t(q.E)").a(p.gaj()),m=new A.ad(q,s).gp(0),s=new A.aL(m,r,s.i("aL<q.E>")),f=0;s.j();){r=m.gm()
l=p.h(0,r)
l.toString
r=q.h(0,r)
r.toString
f+=l-r}s="\u09a6\u09c1\u09a7 \u0995\u09ae\u09c7\u099b\u09c7 "+A.at(f)
r=A.at(f)+" less milk"
m=$.a
s=m?s:r
r=m?"\u0986\u0997\u09c7\u09b0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09a4\u09c1\u09b2\u09a8\u09be\u09af\u09bc, \u098f\u0995\u0987 \u0997\u09be\u09ad\u09c0\u09a4\u09c7":"Against the 7 days before, in the same cows"
m=f<0?0:f
l=t.t
m=A.b([m,d],l)
l=A.b([1000],l)
return A.b([A.lP(e,e,null,"farm/milk-can",s,r,A.D(A.m(m),A.m(l)))],t.X)},
wj(a){var s,r,q,p,o,n,m=A.o(a.h(0,"milk_price_p"))
if(m==null)return B.j
s=A.qO(a,7)
r=A.e(s.h(0,"wasted"))+A.e(s.h(0,"held"))
q=A.at(r)+" \u09a6\u09c1\u09a7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf"
p=A.at(r)+" of milk could not be sold"
o=$.a
q=o?q:p
p=o?"\u09ed \u09a6\u09bf\u09a8\u09c7 \u09a8\u09b7\u09cd\u099f \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09ac\u09be \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u099c\u09a8\u09cd\u09af \u09ab\u09c7\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Spoiled or thrown away for a medicine in 7 days"
o=t.t
n=A.b([r,m],o)
o=A.b([1000],o)
return A.b([A.lP("thrown","milk",null,"ui/drop",q,p,A.D(A.m(n),A.m(o)))],t.X)},
wk(a){var s,r,q,p,o,n,m,l,k=t.X,j=A.b([],k)
for(s=A.qM(a),r=s.length,q=0;q<s.length;s.length===r||(0,A.F)(s),++q){p=s[q]
o=A.o(p.h(0,"profit_p"))
if((o==null?0:o)<0)j.push(p)}if(j.length===0)return B.j
n=B.a.D(j,0,new A.lS(),t.S)
s=j.length===1
r=s?"animal":"milk"
s=s?A.f(B.a.gC(j).h(0,"id")):null
o=j.length
if(o===1){o=A.i(B.a.gC(j).h(0,"name"))+"-\u098f\u09b0 \u09a6\u09c1\u09a7\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0993\u09a0\u09c7 \u09a8\u09be"
j="The milk of "+A.i(B.a.gC(j).h(0,"name"))+" does not pay her feed"
m=$.a
if(m)j=o
o=m}else{o=A.u(A.x(o),null)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0\u09b0 \u09a6\u09c1\u09a7\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0993\u09a0\u09c7 \u09a8\u09be"
j="The milk of "+j.length+" cows does not pay their feed"
m=$.a
if(m)j=o
o=m}o=o?"\u09b6\u09c7\u09b7 \u09e9\u09e6 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09a5\u09c7\u0995\u09c7 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ad\u09be\u0997":"Seven days of the last 30"
m=t.t
l=A.b([n,7],m)
m=A.b([30],m)
return A.b([A.lP("unpaid",r,s,"ui/scales",j,o,A.D(A.m(l),A.m(m)))],k)},
wh(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="name",a=A.f(a1.h(0,"today")),a0=A.b([],t.X)
for(s=A.b1(a1.h(0,"items")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.t,p=t.N,o=t.z,n=a+"T00:00:00Z",r=r.i("h.E");s.j();){m=s.d
if(m==null)m=r.a(m)
l=A.C(m.h(0,"expires_on"))
k=A.e(m.h(0,"in_store"))
j=A.o(m.h(0,"price_p"))
i=!0
if(l!=null)if(j!=null)if(k>0){i=B.e.v(A.A(n).I(2592e9).H(),0,10)
if(l===i)i=0
else i=l<i?-1:1
i=i>0}if(i)continue
i=A.A(l+"T00:00:00Z")
h=A.A(n)
g=B.c.q(i.b-h.b+1000*(i.a-h.a),864e8)
h=A.o(m.h(0,"use_per_day"))
i=h==null?0:h
h=g<0
f=i*(h?0:g)
if(k<=f)continue
i=A.i(m.h(0,"id"))
e=A.f(m.h(0,"id"))
if(h){d=A.i(m.h(0,b))+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7"
m=A.i(m.h(0,b))+" has expired"
if($.a)m=d}else{d=A.i(m.h(0,b))+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7 \u09b9\u099a\u09cd\u099b\u09c7"
m=A.i(m.h(0,b))+" is about to expire"
if($.a)m=d}if(h){h=A.M(l)+"-\u098f \u09b6\u09c7\u09b7 \u09b9\u09af\u09bc\u09c7\u099b\u09c7"
d="It expired on "+A.M(l)
h=$.a?h:d}else{h=A.M(l)+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09af\u09be \u09b6\u09c7\u09b7 \u09b9\u09ac\u09c7 \u09a8\u09be"
d="What will not be used by "+A.M(l)
h=$.a?h:d}d=A.b([k-f,j],q)
c=A.b([1000],q)
B.a.n(a0,A.p(["key","spoils:"+i,"to","store","id",e,"icon","ui/hourglass","title",m,"under",h,"loss_p",A.D(A.m(d),A.m(c))],p,o))}return a0},
wi(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.b([],t.X)
for(s=A.b1(a.h(0,"parties")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.f,r=r.i("h.E"),p=t.N,o=t.z;s.j();){n=s.d
if(n==null)n=r.a(n)
m=n.h(0,"age")
if(q.b(m)){l=A.o(m.h(0,"to60"))
if(l==null)l=0
k=A.o(m.h(0,"to90"))
if(k==null)k=0
j=A.o(m.h(0,"over90"))
if(j==null)j=0
i=l+k+j
h=A.C(m.h(0,"oldestOn"))
if(i<=0||h==null)continue
l=A.i(n.h(0,"id"))
k=A.f(n.h(0,"id"))
j=A.i(n.h(0,"name"))+"-\u098f\u09b0 \u0995\u09be\u099b\u09c7 \u099f\u09be\u0995\u09be \u0986\u099f\u0995\u09c7 \u0986\u099b\u09c7"
n="Money waits with "+A.i(n.h(0,"name"))
if($.a)n=j
j="\u09e9\u09e6 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ac\u09c7\u09b6\u09bf \u09aa\u09c1\u09b0\u09cb\u09a8\u09cb \u09ac\u09be\u0995\u09bf, \u09b8\u09ac\u099a\u09c7\u09af\u09bc\u09c7 \u09aa\u09c1\u09b0\u09cb\u09a8\u09cb\u099f\u09bf "+A.M(h)+"-\u098f\u09b0"
g="Older than 30 days, the oldest from "+A.M(h)
j=$.a?j:g
j=A.p(["key","stuck:"+l,"to","party","id",k,"icon","ui/hand-coins","title",n,"under",j,"loss_p",0],p,o)
n=A.aO(p,o)
n.B(0,j)
n.l(0,"stuck_p",i)
B.a.n(f,n)}}return f},
wp(a){var s,r,q,p,o=A.b([],t.X)
for(s=A.b1(a.h(0,"batches")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.P,r=r.i("h.E");s.j();){p=s.d
if(p==null)p=r.a(p)
if(A.e(q.a(p.h(0,"figures")).h(0,"left"))>0)o.push(q.a(p.h(0,"figures")).h(0,"lay_from")==null?A.wn(a,p):A.wm(a,p))}s=A.b1(a.h(0,"animals"))
if(s.V(s,new A.m3()))o.push(A.wo(a))
return o},
wn(a,b){var s,r,q,p,o,n,m,l,k,j="age_days",i=t.P,h=i.a(b.h(0,"figures")),g=A.qW(a,b),f=A.e(h.h(0,"left")),e=t.t,d=A.b([],e)
for(s=A.b1(a.h(0,"past")),r=s.$ti,q=r.i("B<h.E>"),q=A.pq(new A.B(s,r.i("t(h.E)").a(new A.m_(b)),q),5,q.i("q.E")),r=q.a,q=new A.ce(r.gp(r),q.b,A.E(q).i("ce<1>"));q.j();)d.push(A.e(i.a(q.gm().h(0,"figures")).h(0,j)))
if(d.length===0)p=null
else{i=A.b([B.a.D(d,0,new A.m0(),t.S)],e)
d=A.b([d.length],e)
p=A.D(A.m(i),A.m(d))}o=p==null||p<A.e(h.h(0,j))?0:p-A.e(h.h(0,j))
n=A.o(g.h(0,"avg_g"))
m=A.o(g.h(0,"gain_g"))
l=A.o(g.h(0,"feed_g"))
i=A.b([f,1e5-A.e(g.h(0,"death_100k"))*o],e)
e=A.b([1e5],e)
k=A.D(A.m(i),A.m(e))
e=b.h(0,"id")
i=b.h(0,"name")
d=h.h(0,"income_p")
s=h.h(0,"cost_p")
if(n!=null)r=m==null&&o>0
else r=!0
if(r)r=null
else r=k*(n+(m==null?0:m)*o)
if(o===0)q=0
else q=l==null?null:f*l*o
return A.p(["id",e,"what","meat","name",i,"days",o,"got_p",d,"spent_p",s,"qty",r,"feed_g",q,"feed_price_p",g.h(0,"feed_price_p"),"price_p",null],t.N,t.z)},
wm(a,b){var s,r,q,p,o,n="feed_g",m=A.T(A.f(a.h(0,"today")),-29),l=A.b1(b.h(0,"days")),k=l.$ti,j=k.i("B<h.E>"),i=A.Y(new A.B(l,k.i("t(h.E)").a(new A.lX(m)),j),j.i("q.E"))
l=new A.lY(i)
k=b.h(0,"id")
j=b.h(0,"name")
s=l.$1("other_p")
r=l.$1("eggs")
if(typeof r!=="number")return r.ae()
q=l.$1(n)
p=l.$1(n)
if(typeof p!=="number")return p.X()
if(p>0){p=l.$1("feed_p")
if(typeof p!=="number")return p.X()
p=p>0}else p=!1
if(p){p=t.t
o=A.b([l.$1("feed_p"),1000],p)
p=A.b([l.$1(n)],p)
p=A.D(A.m(o),A.m(p))
l=p}else l=null
return A.p(["id",k,"what","eggs","name",j,"days",30,"got_p",0,"spent_p",s,"qty",r*1000,"feed_g",q,"feed_price_p",l,"price_p",null],t.N,t.z)},
wo(a){var s,r,q,p,o,n=A.b([],t.dm)
for(s=A.b1(a.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.f,r=r.i("h.E");s.j();){p=s.d
o=(p==null?r.a(p):p).h(0,"month")
if(q.b(o))n.push(o)}n=new A.m1(n)
s=$.a?"\u09a6\u09c1\u09a7":"Milk"
r=n.$1("other_p")
q=n.$1("feed_p")
if(typeof r!=="number")return r.ad()
if(typeof q!=="number")return A.ay(q)
return A.p(["id","milk","what","milk","name",s,"days",30,"got_p",0,"spent_p",r+q,"qty",n.$1("ml"),"feed_g",null,"feed_price_p",0,"price_p",a.h(0,"milk_price_p")],t.N,t.z)},
wq(a,b,c,d){var s,r,q,p,o,n,m,l=A.o(a.h(0,"qty")),k=A.o(a.h(0,"feed_g")),j=A.o(a.h(0,"price_p")),i=A.o(a.h(0,"feed_price_p")),h=A.o(a.h(0,"got_p")),g=A.o(a.h(0,"spent_p"))
if(l==null||k==null||j==null||i==null||h==null||g==null)return null
s=t.t
r=A.b([l,j],s)
q=A.b([1000],s)
q=A.D(A.m(r),A.m(q))
r=A.b([k,i],s)
p=A.b([1000],s)
o=h-g+q-A.D(A.m(r),A.m(p))
p=new A.m4(o,k,b,l)
n=p.$2(c,d)
if(l<=0)s=null
else{r=A.b([p.$2(c,0),1000],s)
s=A.b([l],s)
m=j-A.D(A.m(r),A.m(s))
s=m<0?null:m}return A.p(["base_p",o,"profit_p",n,"change_p",n-o,"floor_p",s],t.N,t.z)},
vN(a){var s,r=A.bb(B.e.v(a,5,7))
A:{if(11===r||12===r||1===r||2===r){s="winter"
break A}if(r>=3&&r<=5){s="summer"
break A}s="rains"
break A}return s},
pk(a){var s
switch(a){case"winter":s=$.a?"\u09b6\u09c0\u09a4":"Winter"
break
case"summer":s=$.a?"\u0997\u09b0\u09ae":"Hot season"
break
default:s=$.a?"\u09ac\u09b0\u09cd\u09b7\u09be":"Rains"
break}return s},
vM(a){var s
switch(a){case"winter":s="ui/snowflake"
break
case"summer":s="ui/sun"
break
default:s="ui/cloud-rain"
break}return s},
vL(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="title",c="place_on",b="due_on",a=A.f(a3.h(0,"today")),a0=A.T(a,a4),a1=A.bb(B.e.v(a,0,4)),a2=A.b([],t.X)
for(s=A.pZ(a),r=s.length,q=t.N,p=t.z,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){n=s[o]
m=A.f(n.h(0,"on"))
if(m===a0)m=0
else m=m<a0?-1:1
if(m<=0)a2.push(A.p(["on",n.h(0,"on"),"what","feast","title",n.h(0,"name"),"icon","ui/moon-stars"],q,p))}for(s=a1+1,l=a1;l<=s;++l)for(r=""+l+"-",o=0;o<3;++o){m=B.da[o]
k=m.b
j=r+m.a
m=!1
if(j===a)i=0
else i=j<a?-1:1
if(i>0){if(j===a0)m=0
else m=j<a0?-1:1
m=m<=0}if(m){m=A.pk(k)+" \u09b6\u09c1\u09b0\u09c1"
i=A.pk(k)+" begins"
m=$.a?m:i
a2.push(A.p(["on",j,"what","season","title",m,"icon",A.vM(k)],q,p))}}for(s=A.b1(a3.h(0,"plans")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){m=s.d
if(m==null)m=r.a(m)
i=A.f(m.h(0,c))
if(i===a0)i=0
else i=i<a0?-1:1
if(i<=0){i=m.h(0,c)
h=A.u(A.x(A.e(m.h(0,"birds"))),null)
g=m.h(0,d)==null?"":", "+A.i(m.h(0,d))
g=h+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be"+g
h=A.i(m.h(0,"birds"))
m=m.h(0,d)==null?"":", "+A.i(m.h(0,d))
m="Place "+h+" chicks"+m
a2.push(A.p(["on",i,"what","plan","icon","farm/chick","title",$.a?g:m],q,p))}}for(s=A.b1(a3.h(0,"vaccinations")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){m=s.d
if(m==null)m=r.a(m)
i=!1
if(J.n(m.h(0,"state"),"due")){h=A.f(m.h(0,b))
if(h===a)h=0
else h=h<a?-1:1
if(h>=0){i=A.f(m.h(0,b))
if(i===a0)i=0
else i=i<a0?-1:1
i=i<=0}}if(i)a2.push(A.p(["on",m.h(0,b),"what","vaccine","icon","farm/syringe","title",A.i(m.h(0,"name"))],q,p))}for(s=A.b1(a3.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){m=s.d
if(m==null)m=r.a(m)
f=A.p4(a3,m).h(0,"calving_on")
i=!1
if(typeof f=="string"){if(f===a)h=0
else h=f<a?-1:1
if(h>=0){if(f===a0)i=0
else i=f<a0?-1:1
i=i<=0}e=f}else e=null
if(i){i=A.bg(m)+"-\u098f\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09b9\u0993\u09af\u09bc\u09be\u09b0 \u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8"
m=A.bg(m)+" is due to calve"
a2.push(A.p(["on",e,"what","calving","icon","farm/calf","title",$.a?i:m],q,p))}}B.a.K(a2,new A.kK())
return a2},
vO(a){var s,r,q,p,o=A.T(A.f(a.h(0,"today")),-365),n=A.b([],t.X)
for(s=A.b1(a.h(0,"past")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
p=A.f(q.h(0,"placed_on"))
if(p===o)p=0
else p=p<o?-1:1
if(p<=0){p=A.f(q.h(0,"closed_on"))
if(p===o)p=0
else p=p<o?-1:1
p=p>=0}else p=!1
if(p)n.push(q)}return n},
lT:function lT(){},
lU:function lU(){},
lV:function lV(){},
lW:function lW(){},
lN:function lN(a){this.a=a},
lO:function lO(){},
lR:function lR(){},
lQ:function lQ(a){this.a=a},
lS:function lS(){},
m3:function m3(){},
m_:function m_(a){this.a=a},
m0:function m0(){},
lX:function lX(a){this.a=a},
lY:function lY(a){this.a=a},
lZ:function lZ(a){this.a=a},
m1:function m1(a){this.a=a},
m2:function m2(a){this.a=a},
m4:function m4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kK:function kK(){},
cE(a,b,c){var s,r,q=t.g.a(a.h(0,b))
if(q==null)q=B.h
s=t.P
q=J.I(q,s)
r=q.$ti
return A.af(new A.B(q,r.i("t(h.E)").a(new A.lv(c)),r.i("B<h.E>")),s)},
pr(a,b){var s,r,q,p="name",o=b.h(0,"about")
if(o==null)return null
s=A.cE(a,"batches",o)
if(s!=null){r=A.cE(a,"units",s.h(0,"unit_id"))
r=r==null?null:r.h(0,p)
return A.i(r==null?s.h(0,p):r)}q=A.ja(a,o)
if(q!=null)return A.bg(q)
r=A.cE(a,"units",o)
if(r==null)r=A.cE(a,"items",o)
if(r==null)r=A.cE(a,"parties",o)
if(r==null)r=A.cE(a,"clients",o)
return A.C(r==null?null:r.h(0,p))},
bg(a){var s,r,q="born_on",p=a.h(0,"name"),o=a.h(0,"tag")
A:{if(typeof p=="string"){s=p
break A}if(typeof o=="string"){s="\u099f\u09cd\u09af\u09be\u0997 "+o
r="Tag "+o
s=$.a?s:r
break A}if(a.h(0,q)==null)s=A.lt(A.i(a.h(0,"state")))
else{s=A.M(A.i(a.h(0,q)))+"-\u098f\u09b0 \u09ac\u09be\u099b\u09c1\u09b0"
r="Calf of "+A.M(A.i(a.h(0,q)))
s=$.a?s:r}break A}return s},
wa(a,b){var s,r,q,p,o
switch(a){case"dead":s="\u098f\u0995 \u09a6\u09bf\u09a8\u09c7 "+A.u(A.x(b),null)+"\u099f\u09bf \u09ae\u09b0\u09c7\u099b\u09c7"
r=A.u(A.x(b),null)+" died in one day"
s=$.a?s:r
break
case"water_high":s=$.a?"\u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a4\u09c1\u09b2\u09a8\u09be\u09af\u09bc \u09aa\u09be\u09a8\u09bf \u09ac\u09c7\u09b6\u09bf":"much water for the feed"
break
default:s=B.f8.h(0,a)
if(s==null)s="\u09a1\u09bf\u09ae"
r=-b
q=t.t
p=A.b([r],q)
o=A.b([10],q)
o=s+" "+A.u(A.x(A.D(A.m(p),A.m(o))),null)+"% \u0995\u09ae"
r=A.b([r],q)
q=A.b([10],q)
q=a+" down "+A.D(A.m(r),A.m(q))+"%"
s=$.a?o:q
break}return s},
rq(a){var s
switch(a){case"starter":s=$.a?"\u09b8\u09cd\u099f\u09be\u09b0\u09cd\u099f\u09be\u09b0":"starter"
break
case"grower":s=$.a?"\u0997\u09cd\u09b0\u09cb\u09af\u09bc\u09be\u09b0":"grower"
break
case"finisher":s=$.a?"\u09ab\u09bf\u09a8\u09bf\u09b6\u09be\u09b0":"finisher"
break
case"layer":s=$.a?"\u09b2\u09c7\u09af\u09bc\u09be\u09b0":"layer"
break
case"milk":s=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u0997\u09be\u09ad\u09c0\u09b0":"milk"
break
default:s=$.a?"\u0985\u09a8\u09cd\u09af":"other"
break}return s},
rp(a){var s,r
A:{if(a>0){s="\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u0986\u09b0 "+A.a2(a)
r=A.a2(a)+" to calving"
s=$.a?s:r
break A}if(0===a){s=$.a?"\u0986\u099c \u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8":"she is due today"
break A}s=-a
r="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.a2(s)+" \u0986\u0997\u09c7 \u0997\u09c7\u099b\u09c7, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8"
s=A.a2(s)+" over, tell the vet"
if($.a)s=r
break A}return s},
lw(a7,a8){var s,r,q,p,o,n,m,l=null,k="ui/note-pencil",j="due_on",i="farm/chick",h="on",g="title",f="farm/milk-can",e="farm/calf",d="ui/warning",c="what",b="farm/feed-sack",a="farm/vial",a0="until",a1="ui/truck",a2="ui/thermometer-simple",a3="today",a4=A.o(a8.h(0,"n")),a5=A.pr(a7,a8),a6=new A.lx()
switch(a8.h(0,"kind")){case"daily":s=new A.v(k,a6.$2($.a?"\u0986\u099c\u0995\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09bf\u0996\u09c1\u09a8":"write today",a5),l)
break
case"missing":s=a4===1
if(s){r=A.M(A.f(a8.h(0,j)))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
q=A.M(A.f(a8.h(0,j)))+" is not written"
r=$.a?r:q}else{a4.toString
r=A.u(A.x(a4),l)+" \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
q=A.a2(a4)+" not written"
r=$.a?r:q}r=a6.$2(r,a5)
if(s)s=l
else{s=A.M(A.f(a8.h(0,j)))+" \u09a5\u09c7\u0995\u09c7"
q="since "+A.M(A.f(a8.h(0,j)))
s=$.a?s:q}s=new A.v("ui/calendar-blank",r,s)
break
case"weigh":s=new A.v("farm/weigh",a6.$2($.a?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8":"time to weigh",a5),l)
break
case"widen":s=new A.v("farm/brooder",a6.$2($.a?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0\u09c7\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u09ac\u09be\u09a1\u09bc\u09be\u09a8":"widen the brooder",a5),l)
break
case"light":s=a4==null
r="\u0986\u099c \u09a5\u09c7\u0995\u09c7 \u0986\u09b2\u09cb "+A.oU(s?0:a4)
q=A.oU(s?0:a4)+" of light from today"
s=a6.$2($.a?r:q,a5)
s=new A.v("farm/light",s,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u0986\u09b2\u09cb\u09b0 \u09b8\u09c2\u099a\u09bf \u09a5\u09c7\u0995\u09c7":"from your light plan")
break
case"rest":s=new A.v("farm/shed",a6.$2($.a?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7, \u09b6\u09c7\u09a1 \u09a4\u09c8\u09b0\u09bf \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"it has rested, see if it is ready",a5),l)
break
case"book":a4.toString
s="\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ac\u09c1\u0995\u09bf\u0982 \u09a6\u09bf\u09a8: "+A.u(A.x(a4),l)+"\u099f\u09bf"
r="Order the chicks: "+A.u(A.x(a4),l)
s=$.a?s:r
r="\u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8 "+A.M(A.i(a8.h(0,h)))
q="to come on "+A.M(A.i(a8.h(0,h)))
s=new A.v(i,s,$.a?r:q)
break
case"place":a4.toString
s="\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.u(A.x(a4),l)+"\u099f\u09bf"
r="day of the planned chicks: "+A.u(A.x(a4),l)
s=new A.v(i,a6.$2($.a?s:r,a5),l)
break
case"candle":a4.toString
s="\u09a1\u09bf\u09ae \u0986\u09b2\u09cb\u09af\u09bc \u09a7\u09b0\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: "+A.u(A.x(a4),l)+"\u099f\u09bf"
r="Look through the eggs: "+A.u(A.x(a4),l)
s=$.a?s:r
s=new A.v("farm/candle-egg",s,A.C(a8.h(0,g)))
break
case"hatch":a4.toString
s="\u0986\u099c \u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09cb\u099f\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.u(A.x(a4),l)+"\u099f\u09bf \u09a1\u09bf\u09ae"
r="Day of hatching: "+A.u(A.x(a4),l)+" eggs"
s=$.a?s:r
s=new A.v("farm/hatch",s,A.C(a8.h(0,g)))
break
case"milk":if(J.n(a8.h(0,"task"),"milk:am"))s=$.a?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the morning milk"
else s=$.a?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the evening milk"
a4.toString
r=A.u(A.x(a4),l)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0 \u09a6\u09c1\u09a7\u09c7"
q=a4===1?"1 cow in milk":A.u(A.x(a4),l)+" cows in milk"
s=new A.v(f,s,$.a?r:q)
break
case"heat":s=a6.$2($.a?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"watch for heat",a5)
r="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.M(A.i(a8.h(0,h)))
q="expected on "+A.M(A.i(a8.h(0,h)))
s=new A.v("farm/cow",s,$.a?r:q)
break
case"return":s=a6.$2($.a?"\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 \u09ab\u09bf\u09b0\u09c7 \u0997\u09b0\u09ae \u09b9\u09b2\u09cb \u0995\u09bf?":"did she come back into heat?",a5)
s=new A.v("farm/semen-straw",s,$.a?"\u09b8\u0995\u09be\u09b2-\u09ac\u09bf\u0995\u09be\u09b2 \u09a6\u09c7\u0996\u09c1\u09a8":"look in the morning and evening")
break
case"pregnancy":s=a6.$2($.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be\u09b0 \u09b8\u09ae\u09af\u09bc":"time for the pregnancy test",a5)
a4.toString
r="\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 "+A.a2(a4)
q=A.a2(a4)+" after the service"
s=new A.v("ui/stethoscope",s,$.a?r:q)
break
case"dry":s=a6.$2($.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc":"time to dry her off",a5)
a4.toString
s=new A.v(f,s,A.rp(a4))
break
case"calve":s=a6.$2($.a?"\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09aa\u09cd\u09b0\u09b8\u09cd\u09a4\u09c1\u09a4\u09bf \u09a8\u09bf\u09a8":"make ready for calving",a5)
a4.toString
s=new A.v(e,s,A.rp(a4))
break
case"placenta":s=a6.$2($.a?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7 \u0995\u09bf?":"is the afterbirth out?",a5)
s=new A.v(d,s,$.a?"\u09e8\u09ea \u0998\u09a3\u09cd\u099f\u09be\u09af\u09bc \u09a8\u09be \u09aa\u09a1\u09bc\u09b2\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a1\u09be\u0995\u09c1\u09a8":"call the vet if it is not out after 24 hours")
break
case"calf":s=A.b([],t.s)
r=t.j
if(J.b2(r.a(a8.h(0,c)),"colostrum"))s.push($.a?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7":"first milk")
if(J.b2(r.a(a8.h(0,c)),"navel"))s.push($.a?"\u09a8\u09be\u09ad\u09bf\u09b0 \u09af\u09a4\u09cd\u09a8":"care of the navel")
s=a6.$2(B.a.G(s,$.a?" \u0993 ":" and "),a5)
s=new A.v(e,s,$.a?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be\u099b\u09c1\u09b0, \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"newborn, write it when it is done")
break
case"wean":s=a6.$2($.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb\u09b0 \u09ac\u09af\u09bc\u09b8 \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"old enough to wean",a5)
a4.toString
r="\u09ac\u09af\u09bc\u09b8 "+A.a2(a4)
q=A.a2(a4)+" old"
s=new A.v(e,s,$.a?r:q)
break
case"milk_drop":a4.toString
s="\u09a6\u09c1\u09a7 "+A.u(A.x(a4),l)+"% \u0995\u09ae\u09c7\u099b\u09c7"
r="milk is down by "+A.u(A.x(a4),l)+"%"
s=a6.$2($.a?s:r,a5)
s=new A.v("ui/trend-down",s,$.a?"\u0997\u09be\u09ad\u09c0\u099f\u09bf\u0995\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: \u0996\u09be\u0993\u09af\u09bc\u09be, \u09aa\u09be\u09a8\u09bf, \u0993\u09b2\u09be\u09a8, \u099c\u09cd\u09ac\u09b0":"look at her: feed, water, udder, fever")
break
case"feed_low":s=A.i(a5)
if(a4===0){r=s+" \u09b6\u09c7\u09b7"
s+=" has run out"
q=$.a
if(q)s=r
r=q}else{a4.toString
r=s+" \u0986\u09b0 "+A.u(A.x(a4),l)+" \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7"
s=s+" lasts "+A.a2(a4)
q=$.a
if(q)s=r
r=q}s=new A.v(b,s,r?"\u0997\u09a4 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09a7\u09b0\u09c7":"at the use of the last 7 days")
break
case"hold_ends":s=A.b([],t.m)
for(r=t.j,q=J.a3(r.a(a8.h(0,c)));q.j();)s.push(B.f7.h(0,q.gm()))
s=B.a.G(s," \u0993 ")+" \u0986\u099c \u09a5\u09c7\u0995\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7"
r=J.tB(r.a(a8.h(0,c))," and ")+" may be sold from today"
s=a6.$2($.a?s:r,a5)
s=new A.v(a,s,$.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"The withdrawal period is over")
break
case"signal":s=a6.$2($.a?"\u09b8\u09cd\u09ac\u09be\u09ad\u09be\u09ac\u09bf\u0995\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u0986\u09b2\u09be\u09a6\u09be":"not as usual",a5)
r=A.b([],t.s)
for(q=J.I(t.j.a(a8.h(0,c)),t.N),p=q.$ti,q=new A.k(q,q.gk(0),p.i("k<h.E>")),o=t.f,p=p.i("h.E");q.j();){n=q.d
if(n==null)n=p.a(n)
r.push(A.wa(n,A.e(o.a(a8.h(0,"change")).h(0,n))))}s=new A.v(d,s,B.a.G(r,", "))
break
case"vaccine":s="\u099f\u09bf\u0995\u09be: "+A.i(a8.h(0,g))
r="vaccine: "+A.i(a8.h(0,g))
s=a6.$2($.a?s:r,a5)
if(a8.h(0,a0)==null)r=l
else{r=A.M(A.i(a8.h(0,a0)))+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7"
q="by "+A.M(A.i(a8.h(0,a0)))
r=$.a?r:q}r=new A.v(a,s,r)
s=r
break
case"stock_low":s=A.i(a5)
r=s+" \u0995\u09ae\u09c7 \u098f\u09b8\u09c7\u099b\u09c7"
s+=" is running low"
q=$.a
if(q)s=r
s=new A.v(b,s,q?"\u0986\u09aa\u09a8\u09be\u09b0 \u09a0\u09bf\u0995 \u0995\u09b0\u09be \u09b8\u09c0\u09ae\u09be\u09b0 \u09a8\u09bf\u099a\u09c7":"below the mark you set")
break
case"expires":a4.toString
s=A.i(a5)
if(a4<0){r=s+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7"
s+=" is out of date"
if($.a)s=r}else{r=s+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u0986\u09b0 "+A.a2(a4)
s=s+": "+A.a2(a4)+" until it is out of date"
if($.a)s=r}s=new A.v(d,s,A.M(A.i(a8.h(0,j))))
break
case"feed_step":s=t.j
r="\u0996\u09be\u09a6\u09cd\u09af \u09ac\u09a6\u09b2\u09c7\u09b0 \u09a6\u09bf\u09a8: "+A.rq(A.i(J.cV(s.a(a8.h(0,c)))))
s="change the feed: "+A.rq(A.i(J.cV(s.a(a8.h(0,c)))))
s=a6.$2($.a?r:s,a5)
s=new A.v(b,s,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09a5\u09c7\u0995\u09c7":"from your plan")
break
case"isolated":s=a6.$2($.a?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7":"the days apart are over",a5)
s=new A.v("ui/lock-key-open",s,$.a?"\u09b8\u09c1\u09b8\u09cd\u09a5 \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c7 \u09a6\u09b2\u09c7 \u09a8\u09bf\u09a8":"look at them before they go back")
break
case"arrives":s=new A.v(a1,$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0 \u0986\u09b8\u09be\u09b0 \u0995\u09a5\u09be":"An order is to come",a5)
break
case"visit":s=new A.v(k,$.a?"\u0996\u09be\u09ae\u09be\u09b0\u09c7 \u09af\u09be\u0993\u09af\u09bc\u09be\u09b0 \u0995\u09a5\u09be":"A visit is due",a5)
break
case"lift":s=new A.v(a1,$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8":"Birds are to be lifted",a5)
break
case"paper":a4.toString
if(a4<0){s=A.i(a8.h(0,g))+": \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7"
r=A.i(a8.h(0,g))+" has ended"
q=$.a
s=q?s:r
r=q}else{s=A.i(a8.h(0,g))+": \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u0986\u09b0 "+A.a2(a4)
r=A.i(a8.h(0,g))+": "+A.a2(a4)+" left"
q=$.a
s=q?s:r
r=q}s=new A.v("ui/file-text",s,r?"\u09a8\u09a4\u09c1\u09a8 \u0995\u09b0\u09c7 \u0995\u09b0\u09be\u09a8\u09cb\u09b0 \u09ac\u09cd\u09af\u09ac\u09b8\u09cd\u09a5\u09be \u0995\u09b0\u09c1\u09a8":"see to renewing it")
break
case"report":if(J.n(a8.h(0,"task"),"report:week"))s=$.a?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09b0\u09bf\u09aa\u09cb\u09b0\u09cd\u099f \u09a8\u09bf\u09a8":"Take the report of the week"
else s=$.a?"\u09ae\u09be\u09b8\u09c7\u09b0 \u09b0\u09bf\u09aa\u09cb\u09b0\u09cd\u099f \u09a8\u09bf\u09a8":"Take the report of the month"
s=new A.v("ui/file-pdf",s,A.M(A.f(a8.h(0,"from")))+" \u2013 "+A.M(A.f(a8.h(0,"to"))))
break
case"ill":s=A.i(a8.h(0,g))+" \u0985\u09b8\u09c1\u09b8\u09cd\u09a5"
r=A.i(a8.h(0,g))+" is ill"
q=$.a
s=q?s:r
s=new A.v(a2,s,q?"\u0996\u09cb\u0981\u099c \u09a8\u09bf\u09a8, \u0995\u09be\u099c \u0985\u09a8\u09cd\u09af \u0995\u09be\u0989\u0995\u09c7 \u09a6\u09bf\u09a8":"ask after them and give the work to somebody else")
break
case"silage":s="\u09b8\u09be\u0987\u09b2\u09c7\u099c \u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.i(a8.h(0,g))
r="Time to open the silage: "+A.i(a8.h(0,g))
s=new A.v("farm/silage",$.a?s:r,l)
break
case"cut":s="\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be\u09b0 \u09b8\u09ae\u09af\u09bc: "+A.i(a8.h(0,g))
r="Time to cut: "+A.i(a8.h(0,g))
s=new A.v("farm/grass",$.a?s:r,l)
break
case"loan":a4.toString
s="\u0995\u09bf\u09b8\u09cd\u09a4\u09bf "+A.N(a4,l,!0)
r="Instalment of "+A.N(a4,l,!0)
s=new A.v("ui/bank",$.a?s:r,a5)
break
case"safety":s=new A.v("ui/list-checks",$.a?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list of the week",l)
break
case"sensor":m=J.cV(t.j.a(a8.h(0,c)))
A:{if("silent"===m){s=A.i(a8.h(0,g))+" \u09a5\u09c7\u0995\u09c7 \u0996\u09ac\u09b0 \u0986\u09b8\u099b\u09c7 \u09a8\u09be"
r="No word from "+A.i(a8.h(0,g))
q=$.a
s=q?s:r
s=new A.v(a2,s,a6.$2(q?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0\u09c7\u09b0 \u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u0993 \u0987\u09a8\u09cd\u099f\u09be\u09b0\u09a8\u09c7\u099f \u09a6\u09c7\u0996\u09c1\u09a8":"see to its power and network",a5))
break A}if("ammonia"===m){a4.toString
s="\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be "+A.U(a4,1,l)+" ppm"
r="ammonia "+A.U(a4,1,l)+" ppm"
s=a6.$2($.a?s:r,a5)
s=new A.v("ui/wind",s,$.a?"\u09ac\u09be\u09a4\u09be\u09b8 \u099a\u09b2\u09be\u099a\u09b2 \u0993 \u09ad\u09c7\u099c\u09be \u09b2\u09bf\u099f\u09be\u09b0 \u09a6\u09c7\u0996\u09c1\u09a8":"see to the air and to wet litter")
break A}if(J.n(m,"hot")){a4.toString
s="\u098f\u0996\u09a8 \u0997\u09b0\u09ae "+A.U(a4,1,l)+"\xb0C"
r="now "+A.U(a4,1,l)+"\xb0C, too hot"
s=$.a?s:r}else{a4.toString
s="\u098f\u0996\u09a8 \u09a0\u09be\u09a8\u09cd\u09a1\u09be "+A.U(a4,1,l)+"\xb0C"
r="now "+A.U(a4,1,l)+"\xb0C, too cold"
s=$.a?s:r}s=a6.$2(s,a5)
s=new A.v(a2,s,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b8\u09c0\u09ae\u09be\u09b0 \u09ac\u09be\u0987\u09b0\u09c7":"outside the limits you gave")
break A}break
case"hot":s=A.av(A.i(a8.h(0,h)),A.i(a7.h(0,a3)))
a4.toString
s=s+" \u0997\u09b0\u09ae "+A.U(a4,1,l)+"\xb0C"
r=A.av(A.i(a8.h(0,h)),A.i(a7.h(0,a3)))+" up to "+A.U(a4,1,l)+"\xb0C"
q=$.a
s=q?s:r
s=new A.v("ui/sun",s,q?"\u09aa\u09be\u09a8\u09bf \u09ac\u09be\u09a1\u09bc\u09be\u09a8, \u09ab\u09cd\u09af\u09be\u09a8 \u0993 \u09ac\u09be\u09a4\u09be\u09b8 \u09a6\u09c7\u0996\u09c1\u09a8, \u09a6\u09c1\u09aa\u09c1\u09b0\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u0995\u09ae\u09be\u09a8":"more water, see to fans and air, less feed at noon")
break
case"cold":s=A.av(A.i(a8.h(0,h)),A.i(a7.h(0,a3)))
a4.toString
s=s+" \u09a0\u09be\u09a8\u09cd\u09a1\u09be "+A.U(a4,1,l)+"\xb0C"
r=A.av(A.i(a8.h(0,h)),A.i(a7.h(0,a3)))+" down to "+A.U(a4,1,l)+"\xb0C"
q=$.a
s=q?s:r
s=new A.v(a2,s,q?"\u09aa\u09b0\u09cd\u09a6\u09be, \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u0993 \u09b6\u09c1\u0995\u09a8\u09be \u09b2\u09bf\u099f\u09be\u09b0 \u09a6\u09c7\u0996\u09c1\u09a8":"see to curtains, brooder and dry litter")
break
default:s=new A.v("ui/check-circle",A.i(a8.h(0,g)),a5)
break}return s},
vE(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.f(a.h(0,"today")),f=A.b([],t.gd)
for(s=g+"T00:00:00Z",r=t.N,q=t.z,p=0;p<b;++p){o=B.e.v(A.A(s).I(864e8*p).H(),0,10)
n=A.aO(r,q)
n.B(0,a)
n.l(0,"today",o)
for(m=A.lB(n),l=m.length,k=0;k<m.length;m.length===l||(0,A.F)(m),++k){j=m[k]
if(!J.n(j.h(0,"due_on"),o)||J.n(j.h(0,"kind"),"missing")||J.n(j.h(0,"kind"),"feed_low"))continue
i=A.i(j.h(0,"task"))
h=A.C(j.h(0,"time"))
if(h==null)h="09:00"
B.a.n(f,new A.dX([o,i+"@"+o,h,A.lw(n,j).b]))}}B.a.K(f,new A.kw())
return A.b6(f,0,A.cS(60,"count",t.S),t.eD).av(0)},
yf(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="dead",e="culled",d="feed_g",c="eggs",b="milk_ml",a="cost_p",a0="income_p",a1=t.Y.a(a2.h(0,"day"))
if(a1==null)a1=B.i
s=t.f
r=s.a(a2.h(0,"farm")).h(0,"settings")
q=new A.cF(s.b(r)?r:B.i)
p=new A.ot(a1)
o=A.lB(a2)
r=A.vE(a2,2)
n=A.X(r)
m=n.i("t(1)").a(new A.os(a2))
l=t.s
s=A.b([A.i(s.a(a2.h(0,"farm")).h(0,"name"))+", "+A.M(A.f(a2.h(0,"today")))],l)
k=p.$1(f)
j=p.$1(e)
if(typeof k!=="number")return k.ad()
if(typeof j!=="number")return A.ay(j)
if(k+j>0){k=A.u(A.x(p.$1(f)),g)
j=p.$1(e)
if(typeof j!=="number")return j.X()
j=j>0?", \u09ac\u09be\u09a4\u09bf\u09b2 "+A.u(A.x(p.$1(e)),g)+"\u099f\u09bf":""
j="\u09ae\u09b0\u09c7\u099b\u09c7 "+k+"\u099f\u09bf"+j
k=A.u(A.x(p.$1(f)),g)
i=p.$1(e)
if(typeof i!=="number")return i.X()
i=i>0?", culled "+A.u(A.x(p.$1(e)),g):""
i="Died "+k+i
s.push($.a?j:i)}k=p.$1(d)
if(typeof k!=="number")return k.X()
if(k>0){k="\u0996\u09be\u09a6\u09cd\u09af "+q.al(p.$1(d))
j="Feed "+q.al(p.$1(d))
s.push($.a?k:j)}k=p.$1(c)
if(typeof k!=="number")return k.X()
if(k>0){k="\u09a1\u09bf\u09ae "+q.aw(p.$1(c))
j="Eggs "+q.aw(p.$1(c))
s.push($.a?k:j)}k=p.$1(b)
if(typeof k!=="number")return k.X()
if(k>0){k="\u09a6\u09c1\u09a7 "+A.at(p.$1(b))
j="Milk "+A.at(p.$1(b))
s.push($.a?k:j)}k=p.$1(a)
if(typeof k!=="number")return k.X()
if(k>0){k="\u0996\u09b0\u099a "+A.N(p.$1(a),g,!0)
j="Costs "+A.N(p.$1(a),g,!0)
s.push($.a?k:j)}k=p.$1(a0)
if(typeof k!=="number")return k.X()
if(k>0){k="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.N(p.$1(a0),g,!0)
j="Sales "+A.N(p.$1(a0),g,!0)
s.push($.a?k:j)}if(o.length!==0){k=A.b([$.a?"\u0986\u099c \u09ac\u09be\u0995\u09bf:":"Still open:"],l)
for(j=o.length,h=0;h<o.length;o.length===j||(0,A.F)(o),++h)k.push("\u2022 "+A.lw(a2,o[h]).b)
B.a.B(s,k)}if(!new A.B(r,m,n.i("B<1>")).gF(0)){l=A.b([$.a?"\u0995\u09be\u09b2:":"Tomorrow:"],l)
for(r=B.a.gp(r),n=new A.aL(r,m,n.i("aL<1>"));n.j();)l.push("\u2022 "+r.gm().a[3])
B.a.B(s,l)}return B.a.G(s,"\n")},
lv:function lv(a){this.a=a},
lx:function lx(){},
kw:function kw(){},
ot:function ot(a){this.a=a},
os:function os(a){this.a=a},
uK(d8,d9,e0){var s,r,q,p,o,n,m,l,k=null,j="ui/note-pencil",i="dead",h="culled",g="water_ml",f="temp_c10",e="farm/weigh",d="weights",c="farm/chick",b="ui/calendar-check",a="kind",a0="birds",a1="place_on",a2="farm/hatch",a3="name",a4="ui/hand-coins",a5="weight_g",a6="price_p",a7="ui/lock-key",a8="farm/milk-can",a9="cows",b0="amount_p",b1="note",b2="from",b3="owner",b4="farm/feed-sack",b5="ui/coins",b6="parties",b7="party_id",b8="farm/cow",b9="ui/stethoscope",c0="ui/warning",c1="farm/calf",c2="girth_cm",c3="animals",c4="group",c5="target_g",c6="farm/vial",c7="fat_x100",c8="ui/share-network",c9="state",d0="farm/shed",d1="ui/check-circle",d2="ui/users-three",d3=new A.hX(d8),d4=new A.hW(e0),d5=t.f,d6=d5.a(d8.h(0,"farm")).h(0,"settings"),d7=new A.cF(d5.b(d6)?d6:B.i)
d6=e0.h(0,"batch_id")
if(d6==null)d6=e0.h(0,"animal_id")
if(d6==null)d6=e0.h(0,"unit_id")
s=t.N
r=t.z
q=A.pr(d8,A.p(["about",d6],s,r))
p=new A.hT()
o=new A.hV(e0,d4)
A:{if("batch.daily"===d9){d6=$.a?"\u09a6\u09c8\u09a8\u09bf\u0995 \u09b9\u09bf\u09b8\u09be\u09ac":"Daily entry"
s="\u09ae\u09b0\u09c7\u099b\u09c7 "+A.u(A.x(d4.$1(i)),k)
r=A.u(A.x(d4.$1(i)),k)+" died"
s=A.b([q,$.a?s:r],t.m)
r=d4.$1(h)
if(typeof r!=="number")return r.X()
if(r>0){r="\u09ac\u09be\u09a4\u09bf\u09b2 "+A.u(A.x(d4.$1(h)),k)
n=A.u(A.x(d4.$1(h)),k)+" culled"
s.push($.a?r:n)}r=t.g.a(e0.h(0,"feed"))
d5=J.I(r==null?B.h:r,d5)
r=d5.$ti
d5=new A.k(d5,d5.gk(0),r.i("k<h.E>"))
r=r.i("h.E")
while(d5.j()){n=d5.d
s.push(d7.al(A.e((n==null?r.a(n):n).h(0,"g"))))}if(e0.h(0,g)!=null)s.push(A.at(d4.$1(g)))
if(e0.h(0,f)!=null)s.push(A.U(d4.$1(f),1,k)+"\xb0")
d5=new A.v(j,d6,p.$1(s))
break A}if("batch.weigh"===d9){d5=$.a?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"Weighing"
d6=A.b([q],t.m)
s=t.j
if(s.b(e0.h(0,d))){r=A.u(A.x(J.aa(s.a(e0.h(0,d)))),k)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf"
s=""+J.aa(s.a(e0.h(0,d)))+" birds"
d6.push($.a?r:s)}d5=new A.v(e,d5,p.$1(d6))
break A}if("batch.signs"===d9){d5=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3":"Signs on the dead"
d6=A.b([q],t.m)
s=t.Y.a(e0.h(0,"signs"))
s=(s==null?B.i:s).gP()
s=s.gp(s)
while(s.j()){r=s.gm()
n=r.b
if(!J.n(n,0))d6.push(A.cr(A.i(r.a))+" "+A.u(A.x(A.e(n)),k))}d5=new A.v(c,d5,p.$1(d6))
break A}if("batch.brood"===d9){d5=$.a?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a6\u09c7\u0996\u09be":"Brooder"
d6=A.b([q,A.q_(A.i(e0.h(0,"sign")))],t.m)
if(e0.h(0,f)!=null)d6.push(A.U(d4.$1(f),1,k)+"\xb0")
d5=new A.v("farm/brooder",d5,p.$1(d6))
break A}if("batch.set"===d9){d5=new A.v(b,$.a?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan of the batch",q)
break A}if("plan.save"===d9){d5=$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Batch planned"
d6=A.C(e0.h(0,"title"))
s=A.jV(A.i(e0.h(0,a)))
r=A.u(A.x(d4.$1(a0)),k)+"\u099f\u09bf"
n=A.u(A.x(d4.$1(a0)),k)+" birds"
d6=A.b([d6,s,$.a?r:n],t.m)
if(typeof e0.h(0,a1)=="string")d6.push(A.M(A.f(e0.h(0,a1))))
d5=new A.v(b,d5,p.$1(d6))
break A}if("plan.end"===d9){d5=new A.v(b,$.a?"\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09b6\u09c7\u09b7":"Plan ended",k)
break A}if("hatch.save"===d9){d5=$.a?"\u09a1\u09bf\u09ae \u09ac\u09b8\u09be\u09a8\u09cb":"Eggs set"
d6=A.qD(A.i(e0.h(0,"species")))
s=A.u(A.x(d4.$1("eggs")),k)+"\u099f\u09bf"
r=A.u(A.x(d4.$1("eggs")),k)
d5=new A.v(a2,d5,p.$1(A.b([d6,$.a?s:r],t.m)))
break A}if("hatch.check"===d9){d5=$.a?"\u09a1\u09bf\u09ae \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Eggs looked through"
d6="\u0985\u09a8\u09c1\u09b0\u09cd\u09ac\u09b0 "+A.u(A.x(d4.$1("clear")),k)+", \u09a8\u09b7\u09cd\u099f "+A.u(A.x(d4.$1(i)),k)
s=A.u(A.x(d4.$1("clear")),k)+" not fertile, "+A.u(A.x(d4.$1(i)),k)+" dead"
d5=new A.v("farm/candle-egg",d5,$.a?d6:s)
break A}if("hatch.out"===d9){d5=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09c1\u099f\u09c7\u099b\u09c7":"Hatched"
d6=A.u(A.x(d4.$1("hatched")),k)+"\u099f\u09bf"
s=A.u(A.x(d4.$1("hatched")),k)
d5=new A.v(a2,d5,$.a?d6:s)
break A}if("batch.place"===d9){d5=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be":"New chicks"
d6=d3.$2("units",e0.h(0,"unit_id"))
s=A.C(e0.h(0,a3))
r=A.u(A.x(d4.$1("bought")),k)+"\u099f\u09bf"
n=A.u(A.x(d4.$1("bought")),k)
d5=new A.v(c,d5,p.$1(A.b([d6,s,$.a?r:n],t.m)))
break A}if("batch.sell"===d9){d5=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Birds sold"
d6=A.u(A.x(d4.$1(a0)),k)+"\u099f\u09bf"
s=A.u(A.x(d4.$1(a0)),k)+" birds"
d6=$.a?d6:s
d6=new A.v(a4,d5,p.$1(A.b([q,d6,A.a5(d4.$1(a5)),o.$1(a6)],t.m)))
d5=d6
break A}if("batch.move"===d9){d5=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09b8\u09b0\u09be\u09a8\u09cb":"Birds moved"
d6=A.u(A.x(d4.$1(a0)),k)+"\u099f\u09bf"
s=A.u(A.x(d4.$1(a0)),k)
d5=new A.v("ui/truck",d5,p.$1(A.b([q,$.a?d6:s],t.m)))
break A}if("batch.close"===d9){d5=new A.v(a7,$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7":"Batch closed",q)
break A}if("eggs.collect"===d9){d5=$.a?"\u09a1\u09bf\u09ae \u09a4\u09cb\u09b2\u09be":"Eggs collected"
d6=d4.$1("good")
s=d4.$1("cracked")
if(typeof d6!=="number")return d6.ad()
if(typeof s!=="number")return A.ay(s)
r=d4.$1("small")
if(typeof r!=="number")return A.ay(r)
n=d4.$1("dirty")
if(typeof n!=="number")return A.ay(n)
n=new A.v("farm/egg",d5,p.$1(A.b([q,d7.aw(d6+s+r+n)],t.m)))
d5=n
break A}if("eggs.out"===d9){switch(e0.h(0,"way")){case"home":d5=$.a?"\u09a1\u09bf\u09ae \u09a8\u09bf\u099c\u09c7 \u0996\u09be\u0993\u09af\u09bc\u09be":"Eggs used at home"
break
case"broken":d5=$.a?"\u09a1\u09bf\u09ae \u09ad\u09c7\u0999\u09c7\u099b\u09c7":"Eggs broken"
break
default:d5=$.a?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Eggs sold"
break}d5=new A.v("farm/egg-tray",d5,p.$1(A.b([q,d7.aw(d4.$1("pieces")),A.qu(A.i(e0.h(0,"grade")))],t.m)))
break A}if("milk.record"===d9){if(J.n(e0.h(0,"session"),"pm"))d5=$.a?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Evening milk"
else d5=$.a?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Morning milk"
d6=A.b([],t.m)
s=t.j
if(s.b(e0.h(0,a9))){r=A.u(A.x(J.aa(s.a(e0.h(0,a9)))),k)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0"
s=""+J.aa(s.a(e0.h(0,a9)))+" cows"
d6.push($.a?r:s)}s=t.g.a(e0.h(0,a9))
if(s==null)s=B.h
d6.push(A.at(J.oK(s,d4.$1("total_ml"),new A.hR(),t.S)))
d6=new A.v(a8,d5,p.$1(d6))
d5=d6
break A}if("milk.use"===d9){d5=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0":"Milk used"
d5=new A.v(a8,d5,A.at(d4.$1("ml")))
break A}if("milk.sell"===d9){d5=$.a?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Milk sold"
d5=new A.v(a4,d5,p.$1(A.b([A.at(d4.$1("ml")),o.$1(a6)],t.m)))
break A}if("milk.order"===d9){d5=new A.v("ui/list-checks",$.a?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u0995\u09cd\u09b0\u09ae \u09ac\u09a6\u09b2":"Order of milking changed",k)
break A}if("expense.add"===d9){d5=$.a?"\u0996\u09b0\u099a":"Expense"
d5=new A.v(a4,d5,p.$1(A.b([A.pd(A.i(e0.h(0,a))),o.$1(b0),q,A.C(e0.h(0,b1))],t.m)))
break A}if("purse.move"===d9){if(J.n(e0.h(0,b2),b3))d5=$.a?"\u099f\u09be\u0995\u09be \u099c\u09ae\u09be":"Money put in"
else if(J.n(e0.h(0,"to"),b3))d5=$.a?"\u09ae\u09be\u09b2\u09bf\u0995 \u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8":"Taken out by the owner"
else d5=$.a?"\u099f\u09be\u0995\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Money moved"
d6=A.b([o.$1(b0)],t.m)
if(!J.n(e0.h(0,b2),b3))d6.push(A.df(A.i(e0.h(0,b2))))
if(!J.n(e0.h(0,"to"),b3))d6.push(A.df(A.i(e0.h(0,"to"))))
d6.push(A.C(e0.h(0,b1)))
d5=new A.v("ui/wallet",d5,p.$1(d6))
break A}if("stock.buy"===d9){d5=$.a?"\u0995\u09c7\u09a8\u09be":"Bought"
d6=A.b([d3.$2("items",e0.h(0,"item_id"))],t.m)
s=d4.$1("qty")
if(typeof s!=="number")return s.X()
if(s>0)d6.push(A.a5(d4.$1("qty")))
d6.push(o.$1("cost_p"))
d5=new A.v(b4,d5,p.$1(d6))
break A}if("debt.open"===d9){if(J.n(e0.h(0,"way"),"owes_us"))d5=$.a?"\u0986\u0997\u09c7\u09b0 \u09aa\u09be\u0993\u09a8\u09be":"Owed to us before"
else d5=$.a?"\u0986\u0997\u09c7\u09b0 \u09a6\u09c7\u09a8\u09be":"Owed by us before"
d5=new A.v(b5,d5,p.$1(A.b([d3.$2(b6,e0.h(0,b7)),o.$1(b0)],t.m)))
break A}if("bring.save"===d9){d5=$.a?"\u09ab\u09be\u0987\u09b2 \u09a5\u09c7\u0995\u09c7 \u0986\u09a8\u09be":"Brought from a file"
d5=new A.v("ui/file-text",d5,A.C(e0.h(0,"file")))
break A}if("debt.pay"===d9){d5=$.a?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Debt paid"
d5=new A.v(b5,d5,p.$1(A.b([d3.$2(b6,e0.h(0,b7)),o.$1(b0)],t.m)))
break A}if("animal.save"===d9){d5=$.a?"\u09aa\u09b6\u09c1\u09b0 \u09a4\u09a5\u09cd\u09af":"Animal"
d6=e0.h(0,a3)
if(d6==null)d6=e0.h(0,"tag")
d5=new A.v("farm/ear-tag",d5,A.i(d6==null?"":d6))
break A}if("cow.heat"===d9){d5=new A.v(b8,$.a?"\u0997\u09b0\u09ae \u09a6\u09c7\u0996\u09be":"Heat seen",q)
break A}if("cow.serve"===d9){d5=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Service"
d5=new A.v("farm/semen-straw",d5,p.$1(A.b([q,A.C(e0.h(0,"sire")),o.$1("cost_p")],t.m)))
break A}if("cow.check"===d9){d5=$.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
r=new A.v(b9,d5,p.$1(A.b([q,A.qF(A.p(["kind","check","result",e0.h(0,"result")],s,r)).c],t.m)))
d5=r
break A}if("cow.lost"===d9){d5=$.a?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
d5=new A.v(c0,d5,A.C(e0.h(0,b1)))
break A}if("cow.calve"===d9){d5=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calving"
d6=t.g
s=d6.a(e0.h(0,"young"))
s=A.u(A.x(J.aa(s==null?B.h:s)),k)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be"
d6=d6.a(e0.h(0,"young"))
d6=""+J.aa(d6==null?B.h:d6)+" born"
d5=new A.v(c1,d5,p.$1(A.b([q,$.a?s:d6],t.m)))
break A}if("cow.placenta"===d9){d5=new A.v(c1,$.a?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Afterbirth is out",k)
break A}if("cow.dry"===d9){d5=new A.v(a8,$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",q)
break A}if("cow.udder"===d9){d5=new A.v("farm/drinker",$.a?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test",q)
break A}if("calf.care"===d9){d5=new A.v(c1,$.a?"\u09ac\u09be\u099b\u09c1\u09b0\u09c7\u09b0 \u09af\u09a4\u09cd\u09a8":"Care of the calf",q)
break A}if("calf.wean"===d9){d5=new A.v(c1,$.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",q)
break A}if("animal.weigh"===d9){d5=$.a?"\u09aa\u09b6\u09c1\u09b0 \u0993\u099c\u09a8":"Animal weighed"
d6=A.b([q],t.m)
if(A.a1(e0.h(0,a5)))d6.push(A.a5(d4.$1(a5)))
if(A.a1(e0.h(0,c2))){s="\u09ac\u09c1\u0995\u09c7\u09b0 \u09ac\u09c7\u09a1\u09bc "+A.u(A.x(d4.$1(c2)),k)+" \u09b8\u09c7\u09ae\u09bf"
r="girth "+A.i(d4.$1(c2))+" cm"
d6.push($.a?s:r)}d5=new A.v(e,d5,p.$1(d6))
break A}if("animal.score"===d9){d5=$.a?"\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Body condition"
d5=new A.v(b8,d5,p.$1(A.b([q,A.U(d4.$1("score_x100"),2,k)],t.m)))
break A}if("animal.group"===d9){d5=$.a?"\u09a6\u09b2 \u09ac\u09a6\u09b2":"Group changed"
d6=t.g
s=d6.a(e0.h(0,c3))
s=A.u(A.x(J.aa(s==null?B.h:s)),k)+"\u099f\u09bf \u09aa\u09b6\u09c1"
d6=d6.a(e0.h(0,c3))
d6=""+J.aa(d6==null?B.h:d6)+" animals"
d6=A.b([$.a?s:d6],t.m)
if(typeof e0.h(0,c4)=="string")d6.push(A.ex(A.f(e0.h(0,c4))))
d5=new A.v(b8,d5,p.$1(d6))
break A}if("animal.target"===d9){d5=$.a?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be\u09b0 \u09b2\u0995\u09cd\u09b7\u09cd\u09af":"Fattening target"
d6=A.b([A.C(e0.h(0,"lot"))],t.m)
if(A.a1(e0.h(0,c5)))d6.push(A.a5(d4.$1(c5)))
d5=new A.v("farm/bull",d5,p.$1(d6))
break A}if("animal.sell"===d9){d5=$.a?"\u09aa\u09b6\u09c1 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Animal sold"
d5=new A.v(a4,d5,p.$1(A.b([q,o.$1(a6)],t.m)))
break A}if("animal.gone"===d9){if(J.n(e0.h(0,"way"),"stolen"))d5=$.a?"\u09aa\u09b6\u09c1 \u099a\u09c1\u09b0\u09bf":"Animal stolen"
else d5=$.a?"\u09aa\u09b6\u09c1 \u09ae\u09be\u09b0\u09be \u0997\u09c7\u099b\u09c7":"Animal died"
d5=new A.v(c0,d5,p.$1(A.b([q,A.C(e0.h(0,"reason"))],t.m)))
break A}if("herd.feed"===d9){d6=$.a?"\u0997\u09cb\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af":"Feed of the herd"
s=A.b([],t.m)
if(typeof e0.h(0,c4)=="string")s.push(A.ex(A.f(e0.h(0,c4))))
r=t.g
n=r.a(e0.h(0,c3))
n=A.u(A.x(J.aa(n==null?B.h:n)),k)+"\u099f\u09bf \u09aa\u09b6\u09c1"
m=r.a(e0.h(0,c3))
m=""+J.aa(m==null?B.h:m)+" animals"
s.push($.a?n:m)
r=r.a(e0.h(0,"feed"))
d5=J.I(r==null?B.h:r,d5)
r=d5.$ti
d5=new A.k(d5,d5.gk(0),r.i("k<h.E>"))
n=t.t
r=r.i("h.E")
while(d5.j()){m=d5.d
m=A.b([A.e((m==null?r.a(m):m).h(0,"g"))],n)
l=A.b([10],n)
l=A.cG(A.D(A.m(m),A.m(l)),2)
m=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
s.push(l+" "+m)}d5=new A.v(b4,d6,p.$1(s))
break A}if("milk.test"===d9){d5=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ae\u09be\u09a8":"Milk quality"
if(J.n(e0.h(0,"source"),"centre"))d6=$.a?"\u09b8\u0982\u0997\u09cd\u09b0\u09b9 \u0995\u09c7\u09a8\u09cd\u09a6\u09cd\u09b0\u09c7\u09b0 \u09b0\u09b8\u09bf\u09a6":"Receipt of the centre"
else d6=$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Own test"
d6=A.b([d6],t.m)
if(A.a1(e0.h(0,c7))){s="\u09ab\u09cd\u09af\u09be\u099f "+A.U(d4.$1(c7),2,k)+"%"
r="fat "+A.U(d4.$1(c7),2,k)+"%"
d6.push($.a?s:r)}d5=new A.v(c6,d5,p.$1(d6))
break A}if("share.add"===d9){d5=new A.v(c8,$.a?"\u09b2\u09bf\u0982\u0995 \u09ac\u09be\u09a8\u09be\u09a8\u09cb":"Link made",q)
break A}if("share.end"===d9){d5=new A.v(c8,$.a?"\u09b2\u09bf\u0982\u0995 \u09ac\u09a8\u09cd\u09a7":"Link ended",k)
break A}if("vet.link"===d9||"vet.end"===d9){if(d9==="vet.link")d5=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09b2\u09bf\u0999\u09cd\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Link given to a vet"
else d5=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09b2\u09bf\u0999\u09cd\u0995 \u09ac\u09a8\u09cd\u09a7":"Link of a vet ended"
d5=new A.v(b9,d5,A.C(e0.h(0,a3)))
break A}if("grant.save"===d9||"grant.end"===d9||"grant.take"===d9){switch(d9){case"grant.save":d5=$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u09ac\u09be \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u0995\u09c7 \u09a6\u09c7\u0996\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"A dealer or a company may look"
break
case"grant.end":d5=$.a?"\u0996\u09be\u09ae\u09be\u09b0 \u09a6\u09c7\u0996\u09be \u09ac\u09a8\u09cd\u09a7":"May no longer look"
break
default:d5=$.a?"\u09a8\u09a4\u09c1\u09a8 \u0996\u09be\u09ae\u09be\u09b0 \u09af\u09cb\u0997 \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"A farm was added"
break}d5=new A.v("ui/eye",d5,d3.$2(b6,e0.h(0,b7)))
break A}if("support.open"===d9||"support.end"===d9||"support.look"===d9){switch(d9){case"support.open":d5=$.a?"\u09b8\u09be\u09aa\u09cb\u09b0\u09cd\u099f\u0995\u09c7 \u09e8\u09ea \u0998\u09a3\u09cd\u099f\u09be \u09a6\u09c7\u0996\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Support may look for 24 hours"
break
case"support.end":d5=$.a?"\u09b8\u09be\u09aa\u09cb\u09b0\u09cd\u099f\u09c7\u09b0 \u09a6\u09c7\u0996\u09be \u09ac\u09a8\u09cd\u09a7":"Support may no longer look"
break
default:d5=$.a?"\u09b8\u09be\u09aa\u09cb\u09b0\u09cd\u099f \u0996\u09be\u09ae\u09be\u09b0\u099f\u09bf \u09a6\u09c7\u0996\u09c7\u099b\u09c7":"Support looked at the farm"
break}d5=new A.v("ui/question",d5,k)
break A}if("message.send"===d9){d5=$.a?"\u09ac\u09be\u0995\u09bf \u09ae\u09a8\u09c7 \u0995\u09b0\u09be\u09a8\u09cb":"Reminder of a debt"
d6=A.i(e0.h(0,"channel"))==="sms"?"SMS":"WhatsApp"
switch(e0.h(0,c9)){case"sent":s=$.a?"\u09aa\u09be\u09a0\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"sent"
break
case"test":s=$.a?"\u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be, \u09af\u09be\u09af\u09bc\u09a8\u09bf":"a test, nothing went out"
break
default:s=$.a?"\u09af\u09be\u09af\u09bc\u09a8\u09bf":"did not go out"
break}s=new A.v(c8,d5,p.$1(A.b([d6,s],t.m)))
d5=s
break A}if("sensor.add"===d9||"sensor.end"===d9){if(d9==="sensor.add")d5=$.a?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09af\u09cb\u0997":"Device added"
else d5=$.a?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09ac\u09a8\u09cd\u09a7":"Device ended"
d5=new A.v("ui/thermometer-simple",d5,A.C(e0.h(0,a3)))
break A}if("treatment.save"===d9){d5=$.a?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
d5=new A.v("farm/syringe",d5,p.$1(A.b([q,A.C(e0.h(0,"medicine"))],t.m)))
break A}if("unit.save"===d9){d5=$.a?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0997\u09cb\u09af\u09bc\u09be\u09b2":"Shed or barn"
d5=new A.v(d0,d5,A.C(e0.h(0,a3)))
break A}if("unit.state"===d9){d5=$.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"State of a shed"
d5=new A.v(d0,d5,p.$1(A.b([d3.$2("units",e0.h(0,"id")),A.ro(A.i(e0.h(0,c9)))],t.m)))
break A}if("item.save"===d9){d5=$.a?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing in store"
d5=new A.v(b4,d5,A.C(e0.h(0,a3)))
break A}if("party.save"===d9){d5=$.a?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
d5=new A.v("ui/handshake",d5,A.C(e0.h(0,a3)))
break A}if("farm.save"===d9){d5=$.a?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c7\u099f\u09bf\u0982":"Settings of the farm"
d5=new A.v("ui/gear-six",d5,A.C(e0.h(0,a3)))
break A}if("task.save"===d9){d5=$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u0995\u09be\u099c":"Own task"
d5=new A.v(b,d5,A.C(e0.h(0,"title")))
break A}if("task.mark"===d9){if(J.n(e0.h(0,c9),"done"))d5=$.a?"\u0995\u09be\u099c \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Task done"
else d5=$.a?"\u0995\u09be\u099c \u09aa\u09b0\u09c7 \u09b0\u09be\u0996\u09be":"Task put off"
d5=new A.v(d1,d5,typeof e0.h(0,"due_on")=="string"?A.M(A.f(e0.h(0,"due_on"))):k)
break A}if("task.end"===d9){d5=new A.v(b,$.a?"\u0995\u09be\u099c \u09ac\u09be\u09a6":"Task ended",k)
break A}if("file.add"===d9){d5=J.n(e0.h(0,a),"voice")?"ui/microphone":"ui/camera"
if(J.n(e0.h(0,a),"voice"))d6=$.a?"\u0995\u09a5\u09be\u09b0 \u09a8\u09cb\u099f":"Spoken note"
else d6=$.a?"\u099b\u09ac\u09bf":"Photo"
d6=new A.v(d5,d6,q)
d5=d6
break A}if("file.remove"===d9){d5=new A.v("ui/trash",$.a?"\u099b\u09ac\u09bf \u09ac\u09be \u0995\u09a5\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Photo or note taken away",k)
break A}if("person.save"===d9){d5=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a4\u09a5\u09cd\u09af":"Person"
d5=new A.v(d2,d5,A.C(e0.h(0,a3)))
break A}if("person.stop"===d9){d5=new A.v(d2,$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09aa\u09cd\u09b0\u09ac\u09c7\u09b6 \u09ac\u09a8\u09cd\u09a7":"Access ended",k)
break A}if("person.pin"===d9){d5=new A.v(a7,$.a?"\u09a8\u09a4\u09c1\u09a8 PIN":"New PIN",k)
break A}if("phone.remove"===d9){d5=new A.v("ui/device-mobile",$.a?"\u09ab\u09cb\u09a8 \u09ac\u09be\u09a6":"Phone removed",k)
break A}if("review.decide"===d9){d5=new A.v("ui/check",$.a?"\u09b8\u09bf\u09a6\u09cd\u09a7\u09be\u09a8\u09cd\u09a4":"Decision",k)
break A}if("entry.correct"===d9){d5=$.a?"\u09ad\u09c1\u09b2 \u09a0\u09bf\u0995 \u0995\u09b0\u09be":"Correction"
d5=new A.v("ui/pencil-simple-line",d5,A.C(e0.h(0,"reason")))
break A}if("record.end"===d9){d5=$.a?"\u09b6\u09c7\u09b7 \u0995\u09b0\u09be":"Closed"
d5=new A.v(d1,d5,A.C(e0.h(0,b1)))
break A}if("vaccine.start"===d9){d5=new A.v(c6,$.a?"\u099f\u09bf\u0995\u09be\u09b0 \u09b8\u09c2\u099a\u09bf \u09ac\u09b8\u09be\u09a8\u09cb":"Vaccine plan put on",q)
break A}if("milk.round"===d9){d5=$.a?"\u09ac\u09be\u09a1\u09bc\u09bf \u09ac\u09be\u09a1\u09bc\u09bf \u09a6\u09c1\u09a7":"Milk round"
d6=t.g
s=d6.a(e0.h(0,"lines"))
s=A.u(A.x(J.aa(s==null?B.h:s)),k)+"\u099f\u09bf \u09ac\u09be\u09a1\u09bc\u09bf"
d6=d6.a(e0.h(0,"lines"))
d6=""+J.aa(d6==null?B.h:d6)+" houses"
d5=new A.v(a8,d5,$.a?s:d6)
break A}if("wage.pay"===d9){d5=A.po(A.i(e0.h(0,"what")))
d6=A.le(d8,e0.h(0,"id"))
d5=new A.v(a4,d5,p.$1(A.b([A.C(d6==null?k:d6.h(0,a3)),o.$1(b0),A.C(e0.h(0,b1))],t.m)))
break A}d5=$.bV().J(d9)
if(d5){d5=new A.hS(d8,d9,p,q,d3,e0,o).$0()
break A}d5=new A.v(j,$.a?"\u09b2\u09c7\u0996\u09be":"Entry",q)
break A}return d5},
pd(a){var s
switch(a){case"medicine":s=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
break
case"litter":s=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"Litter"
break
case"labour":s=$.a?"\u09ae\u099c\u09c1\u09b0\u09bf":"Wages"
break
case"transport":s=$.a?"\u09aa\u09b0\u09bf\u09ac\u09b9\u09a8":"Transport"
break
case"power":s=$.a?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce":"Electricity"
break
case"rent":s=$.a?"\u09ad\u09be\u09a1\u09bc\u09be":"Rent"
break
case"repair":s=$.a?"\u09ae\u09c7\u09b0\u09be\u09ae\u09a4":"Repair"
break
case"fuel":s=$.a?"\u099c\u09cd\u09ac\u09be\u09b2\u09be\u09a8\u09bf":"Fuel"
break
case"vet":s=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
case"chick":s=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be":"Chicks"
break
case"feed":s=$.a?"\u0996\u09be\u09a6\u09cd\u09af":"Feed"
break
case"before":s=$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0":"Before the app"
break
case"moved":s=$.a?"\u09b8\u09cd\u09a5\u09be\u09a8\u09be\u09a8\u09cd\u09a4\u09b0":"Moved"
break
default:s=$.a?"\u0985\u09a8\u09cd\u09af\u09be\u09a8\u09cd\u09af":"Other"
break}return s},
kh(a){var s
A:{if("birds"===a){s=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf":"Birds"
break A}if("eggs"===a){s=$.a?"\u09a1\u09bf\u09ae":"Eggs"
break A}if("milk"===a){s=$.a?"\u09a6\u09c1\u09a7":"Milk"
break A}if("animal"===a){s=$.a?"\u09aa\u09b6\u09c1":"Animals"
break A}if("interest"===a){s=$.a?"\u09b8\u09c1\u09a6":"Interest"
break A}if("contract"===a){s=$.a?"\u099a\u09c1\u0995\u09cd\u09a4\u09bf\u09b0 \u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Contract fee"
break A}if("lost"===a){s=$.a?"\u09a8\u09b7\u09cd\u099f \u0993 \u0998\u09be\u099f\u09a4\u09bf":"Lost from the store"
break A}if("count"===a){s=$.a?"\u0997\u09cb\u09a8\u09be\u09b0 \u0985\u09ae\u09bf\u09b2":"Difference when counted"
break A}if("dung"===a){s=$.a?"\u0997\u09cb\u09ac\u09b0":"Dung"
break A}if("bags"===a){s=$.a?"\u0996\u09be\u09b2\u09bf \u09ac\u09b8\u09cd\u09a4\u09be":"Empty bags"
break A}if("grass"===a){s=$.a?"\u0998\u09be\u09b8":"Grass"
break A}if("bought"===a){s=$.a?"\u09aa\u09b6\u09c1 \u0995\u09c7\u09a8\u09be":"Animals bought"
break A}if("service"===a){s=$.a?"\u09aa\u09cd\u09b0\u099c\u09a8\u09a8":"Breeding"
break A}if("medicine"===a){s=$.a?"\u0993\u09b7\u09c1\u09a7 \u0993 \u099f\u09bf\u0995\u09be":"Medicine and vaccines"
break A}if("machine"===a){s=$.a?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0":"Machines and buildings"
break A}if("result"===a){s=$.a?"\u098f \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09b2\u09be\u09ad":"Result until now"
break A}if("put_in"===a){s=$.a?"\u09ae\u09c2\u09b2\u09a7\u09a8":"Capital"
break A}if("advance"===a){s=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u0995\u09be\u099b\u09c7 \u0985\u0997\u09cd\u09b0\u09bf\u09ae":"Advances to workers"
break A}if("receivable"===a){s=$.a?"\u0995\u09cd\u09b0\u09c7\u09a4\u09be\u09b0 \u0995\u09be\u099b\u09c7 \u09ac\u09be\u0995\u09bf":"Buyers owe"
break A}if("payable"===a){s=$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u0993 \u0985\u09a8\u09cd\u09af\u09c7\u09b0 \u09aa\u09be\u0993\u09a8\u09be":"Owed to dealers and others"
break A}if("loan"===a){s=$.a?"\u098b\u09a3":"Loans"
break A}if("store"===a){s=$.a?"\u09ae\u099c\u09c1\u09a6":"Store"
break A}if("machines"===a){s=$.a?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0 (\u09ac\u09b0\u09cd\u09a4\u09ae\u09be\u09a8 \u09ae\u09c2\u09b2\u09cd\u09af)":"Machines and buildings, worth now"
break A}if("asset"===a){s=$.a?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0 \u0995\u09c7\u09a8\u09be":"Machines and buildings bought"
break A}if("income"===a){s=$.a?"\u0986\u09af\u09bc":"Income"
break A}if("batch"===a){s=$.a?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u0996\u09b0\u099a":"Costs of batches"
break A}if("shared"===a){s=$.a?"\u09af\u09cc\u09a5 \u0996\u09b0\u099a":"Shared costs"
break A}if("owner"===a){s=$.a?"\u09ae\u09be\u09b2\u09bf\u0995\u09c7\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be-\u09a8\u09c7\u0993\u09af\u09bc\u09be":"Owner in and out"
break A}if("opening"===a){s=$.a?"\u09b6\u09c1\u09b0\u09c1\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"Opening"
break A}if("price_difference"===a){s=$.a?"\u09a6\u09be\u09ae\u09c7\u09b0 \u09aa\u09be\u09b0\u09cd\u09a5\u0995\u09cd\u09af":"Difference of prices"
break A}if("mixing"===a){s=$.a?"\u09ae\u09bf\u09b6\u09cd\u09b0\u09a3":"Mixing"
break A}if("buying"===a){s=$.a?"\u0995\u09c7\u09a8\u09be":"Buying"
break A}if("cash"===a||"bkash"===a||"nagad"===a||"bank"===a){s=A.df(a)
break A}s=A.pd(a)
break A}return s},
df(a){var s
switch(a){case"cash":s=$.a?"\u09b9\u09be\u09a4\u09c7 \u09a8\u0997\u09a6":"Cash in hand"
break
case"bkash":s=$.a?"\u09ac\u09bf\u0995\u09be\u09b6":"bKash"
break
case"nagad":s=$.a?"\u09a8\u0997\u09a6 \u09ae\u09cb\u09ac\u09be\u0987\u09b2":"Nagad mobile"
break
case"opening":s=$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0":"From before the app"
break
default:s=$.a?"\u09ac\u09cd\u09af\u09be\u0982\u0995":"Bank"
break}return s},
ro(a){var s
switch(a){case"running":s=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u0986\u099b\u09c7":"In use"
break
case"cleaning":s=$.a?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u099a\u09b2\u099b\u09c7":"Being cleaned"
break
case"disinfecting":s=$.a?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6 \u099a\u09b2\u099b\u09c7":"Being disinfected"
break
case"resting":s=$.a?"\u09ac\u09bf\u09b0\u09a4\u09bf \u099a\u09b2\u099b\u09c7":"Resting"
break
case"ready":s=$.a?"\u09a4\u09c8\u09b0\u09bf":"Ready"
break
default:s=$.a?"\u0996\u09be\u09b2\u09bf":"Empty"
break}return s},
lt(a){var s
switch(a){case"calf":s=$.a?"\u09ac\u09be\u099b\u09c1\u09b0":"Calf"
break
case"heifer":s=$.a?"\u09ac\u0995\u09a8\u09be":"Heifer"
break
case"served":s=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
break
case"pregnant":s=$.a?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"milking":s=$.a?"\u09a6\u09c1\u09a7\u09c7":"In milk"
break
case"dry":s=$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09a8\u09cb":"Dry"
break
case"bull":s=$.a?"\u09b7\u09be\u0981\u09a1\u09bc":"Bull"
break
case"sold":s=$.a?"\u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Sold"
break
case"dead":s=$.a?"\u09ae\u09c3\u09a4":"Dead"
break
case"stolen":s=$.a?"\u099a\u09c1\u09b0\u09bf":"Stolen"
break
case"open":s=$.a?"\u0996\u09be\u09b2\u09bf":"Open"
break
default:s=$.a?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break}return s},
w5(a){var s
switch(a){case"owner":s=$.a?"\u09ae\u09be\u09b2\u09bf\u0995":"Owner"
break
case"manager":s=$.a?"\u09ae\u09cd\u09af\u09be\u09a8\u09c7\u099c\u09be\u09b0":"Manager"
break
case"worker":s=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0":"Worker"
break
case"vet":s=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
case"field":s=$.a?"\u09ae\u09be\u09a0\u0995\u09b0\u09cd\u09ae\u09c0":"Field staff"
break
default:s=$.a?"\u09b9\u09bf\u09b8\u09be\u09ac\u09b0\u0995\u09cd\u09b7\u0995":"Accountant"
break}return s},
tR(a){var s
switch(a){case"eggs":s=$.a?"\u09a1\u09bf\u09ae":"Eggs"
break
case"milk":s=$.a?"\u09a6\u09c1\u09a7":"Milk"
break
case"beef":s=$.a?"\u0997\u09b0\u09c1, \u099c\u09c0\u09ac\u09a8\u09cd\u09a4":"Cattle, live"
break
default:s=A.jV(a)
break}return s},
tQ(a){var s
switch(a){case"eggs":s=$.a?"\u09aa\u09cd\u09b0\u09a4\u09bf\u099f\u09bf":"each"
break
case"milk":s=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"a litre"
break
default:s=$.a?"\u0995\u09c7\u099c\u09bf":"a kg"
break}return s},
vI(a,b,c){var s,r=null,q="\u098f\u0987 \u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c0\u09ae\u09be\u09af\u09bc \u0986\u09b0 ",p="There is room for ",o=t.Y.a(a.h(0,"room")),n=A.o(o==null?r:o.h(0,b))
if(n==null||c<=n)return r
switch(b){case"birds":o=q+A.u(A.x(n),r)+" \u09aa\u09be\u0996\u09bf\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u0986\u099b\u09c7\u0964"
s=p+A.u(A.x(n),r)+" more birds on this farm."
o=$.a?o:s
break
case"cattle":o=q+A.u(A.x(n),r)+" \u09aa\u09b6\u09c1\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u0986\u099b\u09c7\u0964"
s=p+A.u(A.x(n),r)+" more animals on this farm."
o=$.a?o:s
break
default:o=$.a?"\u099a\u09b2\u09a4\u09bf \u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7 \u0995\u09b0\u09c7 \u09a8\u09a4\u09c1\u09a8\u099f\u09bf \u09a4\u09c1\u09b2\u09c1\u09a8\u0964":"Close the running batch and then place the next."
break}return o},
hX:function hX(a){this.a=a},
hY:function hY(a){this.a=a},
hW:function hW(a){this.a=a},
hT:function hT(){},
hU:function hU(){},
hV:function hV(a,b){this.a=a
this.b=b},
hR:function hR(){},
hS:function hS(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
aK(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
pn(a,b){var s=t.f
return A.aK(s.b(a.h(0,"books"))?s.a(a.h(0,"books")).h(0,b):null)},
bL(a,b,c){var s=A.aK(a.h(0,b)),r=s.$ti
return A.af(new A.B(s,r.i("t(h.E)").a(new A.kQ(c)),r.i("B<h.E>")),t.P)},
aj(a,b){return J.b2(t.j.a(t.P.a(a.h(0,"me")).h(0,"can")),b)},
vZ(a){var s
switch(a){case"health":s=$.a?"\u09b8\u09cd\u09ac\u09be\u09b8\u09cd\u09a5\u09cd\u09af":"Health"
break
case"safety":s=$.a?"\u099c\u09c8\u09ac \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u0993 \u0998\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Biosecurity and the houses"
break
case"store":s=$.a?"\u0996\u09be\u09a6\u09cd\u09af \u0993 \u09ae\u099c\u09c1\u09a6":"Feed and store"
break
case"clients":s=$.a?"\u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8 \u0993 \u09a4\u09cb\u09b2\u09be":"Visits and liftings"
break
case"staff":s=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0 \u0993 \u09b9\u09be\u099c\u09bf\u09b0\u09be":"Workers"
break
case"office":s=$.a?"\u0995\u09be\u0997\u099c\u09aa\u09a4\u09cd\u09b0":"Papers"
break
default:s=$.a?"\u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be \u0993 \u09b8\u09ae\u09cd\u09aa\u09a6":"Debts and assets"
break}return s},
rj(a){var s,r
switch(a){case"vaccines":s=$.a
r=s?"\u099f\u09bf\u0995\u09be":"Vaccines"
r=new A.a0([s?"\u0995\u09ac\u09c7 \u0995\u09c0 \u09a6\u09bf\u09a4\u09c7 \u09b9\u09ac\u09c7, \u0995\u09c0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"What is due and what was given","farm/vial",r,"vaccine.save"])
s=r
break
case"medicines":s=$.a
r=s?"\u0993\u09b7\u09c1\u09a7":"Medicines"
r=new A.a0([s?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7\u09c7\u09b0 \u09a6\u09bf\u09a8":"Treatments and the days without sale","farm/syringe",r,"treatment.save"])
s=r
break
case"sick":s=$.a
r=s?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5\u09a4\u09be":"Illness"
r=new A.a0([s?"\u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09bf\u0996\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09aa\u09be\u09a0\u09be\u09a8":"Write what you see and send it to the vet","ui/stethoscope",r,"sick.save"])
s=r
break
case"inquiry":s=$.a
r=s?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09a4\u09a6\u09a8\u09cd\u09a4":"Why they died"
r=new A.a0([s?"\u09a8\u09ae\u09c1\u09a8\u09be \u0993 \u09b2\u09cd\u09af\u09be\u09ac\u09c7\u09b0 \u09ab\u09b2":"Samples and results","ui/magnifying-glass",r,"inquiry.save"])
s=r
break
case"advice":s=$.a
r=s?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6":"Advice of the vet"
r=new A.a0([s?"\u0995\u09c0 \u0995\u09b0\u09a4\u09c7 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"What to do","ui/note-pencil",r,"advice.save"])
s=r
break
case"isolate":s=$.a
r=s?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be":"Kept apart"
r=new A.a0([s?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be \u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09aa\u09b6\u09c1\u09b0 \u09a6\u09bf\u09a8 \u0997\u09a3\u09a8\u09be":"Days for the new and the sick","ui/lock-key",r,"isolate.save"])
s=r
break
case"care":s=$.a
r=s?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995 \u0993 \u0996\u09c1\u09b0":"Worms and hooves"
r=new A.a0([s?"\u09a6\u09b2 \u09ac\u09c7\u0981\u09a7\u09c7 \u098f\u0995\u09ac\u09be\u09b0\u09c7":"A group at once","farm/cow",r,"herd.care"])
s=r
break
case"visitor":s=$.a
r=s?"\u09aa\u09cd\u09b0\u09ac\u09c7\u09b6\u09c7\u09b0 \u0996\u09be\u09a4\u09be":"Visitors"
r=new A.a0([s?"\u09ae\u09be\u09a8\u09c1\u09b7, \u0997\u09be\u09a1\u09bc\u09bf, \u09ac\u09be\u0987\u09b0\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"People, vehicles, things from outside","ui/users-three",r,"visitor.save"])
s=r
break
case"safety":s=$.a
r=s?"\u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be\u09b0 \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list"
r=new A.a0([s?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7 \u098f\u0995\u09ac\u09be\u09b0, \u09a8\u09ae\u09cd\u09ac\u09b0\u09b8\u09b9":"Once a week, with a mark","ui/list-checks",r,"safety.save"])
s=r
break
case"power":s=$.a
r=s?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u0993 \u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0":"Power and generator"
r=new A.a0([s?"\u0995\u09a4\u0995\u09cd\u09b7\u09a3 \u099b\u09bf\u09b2 \u09a8\u09be, \u09a1\u09bf\u099c\u09c7\u09b2 \u0995\u09a4":"How long it was gone, and the diesel","ui/lightning",r,"power.save"])
s=r
break
case"air":s=$.a
r=s?"\u0998\u09b0\u09c7\u09b0 \u09ac\u09be\u09a4\u09be\u09b8":"Air of the houses"
r=new A.a0([s?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be, \u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be":"Temperature, humidity, ammonia","ui/wind",r,"air.save"])
s=r
break
case"waste":s=$.a
r=s?"\u0997\u09cb\u09ac\u09b0, \u09b2\u09bf\u099f\u09be\u09b0 \u0993 \u09ae\u09c3\u09a4\u09a6\u09c7\u09b9":"Dung, litter, the dead"
r=new A.a0([s?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u0997\u09c7\u09b2":"Where it went","ui/recycle",r,"waste.save"])
s=r
break
case"stock":s=$.a
r=s?"\u09ae\u099c\u09c1\u09a6":"Store"
r=new A.a0([s?"\u0996\u09be\u09a6\u09cd\u09af, \u0993\u09b7\u09c1\u09a7, \u099f\u09bf\u0995\u09be \u0993 \u09ae\u09c7\u09af\u09bc\u09be\u09a6":"Feed, medicine, vaccines and their dates","farm/feed-sack",r,"item.save"])
s=r
break
case"recipe":s=$.a
r=s?"\u0996\u09be\u09a6\u09cd\u09af \u09ae\u09c7\u09b6\u09be\u09a8\u09cb":"Mixing feed"
r=new A.a0([s?"\u09b0\u09c7\u09b8\u09bf\u09aa\u09bf \u0993 \u0995\u09c7\u099c\u09bf\u09b0 \u0986\u09b8\u09b2 \u0996\u09b0\u099a":"Recipes and the real cost of a kilogram","ui/scales",r,"recipe.save"])
s=r
break
case"ration":s=$.a
r=s?"\u0997\u09b0\u09c1\u09b0 \u0996\u09be\u09a6\u09cd\u09af\u09a4\u09be\u09b2\u09bf\u0995\u09be":"Rations"
r=new A.a0([s?"\u0993\u099c\u09a8 \u0993 \u09a6\u09c1\u09a7 \u09a7\u09b0\u09c7 \u0995\u09be\u09b0 \u0995\u09a4\u099f\u09c1\u0995\u09c1":"By weight and milk","farm/hay",r,"ration.save"])
s=r
break
case"nutrient":s=$.a
r=s?"\u09aa\u09c1\u09b7\u09cd\u099f\u09bf\u09ae\u09be\u09a8":"Nutrients"
r=new A.a0([s?"\u0995\u09ae \u0996\u09b0\u099a\u09c7 \u09ae\u09bf\u09b6\u09cd\u09b0\u09a3 \u09ac\u09c7\u09b0 \u0995\u09b0\u09a4\u09c7 \u09b2\u09be\u0997\u09c7":"Needed to find the cheapest mix","ui/chart-line-up",r,"nutrient.save"])
s=r
break
case"order":s=$.a
r=s?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Orders"
r=new A.a0([s?"\u09aa\u09be\u09a0\u09be\u09a8, \u098f\u09b2\u09c7 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a8\u09bf\u09a8":"Send it, and compare when it comes","ui/truck",r,"order.save"])
s=r
break
case"plot":s=$.a
r=s?"\u0998\u09be\u09b8\u09c7\u09b0 \u099c\u09ae\u09bf":"Fields of grass"
r=new A.a0([s?"\u0995\u09be\u099f\u09be\u09b0 \u09a6\u09bf\u09a8 \u0993 \u09ab\u09b2\u09a8":"Days of cutting and yield","farm/grass",r,"plot.save"])
s=r
break
case"silage":s=$.a
r=s?"\u09b8\u09be\u0987\u09b2\u09c7\u099c":"Silage"
r=new A.a0([s?"\u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8":"When to open it","farm/silage",r,"silage.save"])
s=r
break
case"parties":s=$.a
r=s?"\u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be":"Debts"
r=new A.a0([s?"\u09a1\u09bf\u09b2\u09be\u09b0, \u0995\u09cd\u09b0\u09c7\u09a4\u09be, \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Dealers, buyers, companies","ui/handshake",r,"party.save"])
s=r
break
case"contract":s=$.a
r=s?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u099a\u09c1\u0995\u09cd\u09a4\u09bf":"Contracts"
r=new A.a0([s?"\u09aa\u09be\u09b2\u09a8 \u09ab\u09bf, \u09ac\u09cb\u09a8\u09be\u09b8, \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Fee, bonus, and comparing the account","ui/handshake",r,"contract.save"])
s=r
break
case"visit":s=$.a
r=s?"\u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8":"Visits"
r=new A.a0([s?"\u0995\u09cb\u09a8 \u0996\u09be\u09ae\u09be\u09b0\u09c7 \u0995\u09ac\u09c7, \u0995\u09c0 \u09a6\u09c7\u0996\u09be \u0993 \u09ac\u09b2\u09be \u09b9\u09b2\u09cb":"Which farm, when, what was seen and said","ui/note-pencil",r,"visit.save"])
s=r
break
case"lift":s=$.a
r=s?"\u09a4\u09cb\u09b2\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Liftings"
r=new A.a0([s?"\u0995\u09cb\u09a8 \u0996\u09be\u09ae\u09be\u09b0 \u09a5\u09c7\u0995\u09c7 \u0995\u09cb\u09a8 \u09a6\u09bf\u09a8 \u0995\u09a4":"From which farm, on which day, how many","ui/truck",r,"lift.save"])
s=r
break
case"hand":s=$.a
r=s?"\u0995\u09b0\u09cd\u09ae\u09c0 \u0993 \u09ac\u09c7\u09a4\u09a8":"Workers and wages"
r=new A.a0([s?"\u09ac\u09c7\u09a4\u09a8, \u0985\u0997\u09cd\u09b0\u09bf\u09ae, \u09ac\u09cb\u09a8\u09be\u09b8 \u0993 \u0995\u09a4 \u09ac\u09be\u0995\u09bf":"Wage, advance, bonus and what is open","ui/users-three",r,"hand.save"])
s=r
break
case"attend":s=$.a
r=s?"\u09b9\u09be\u099c\u09bf\u09b0\u09be":"Attendance"
r=new A.a0([s?"\u09a6\u09bf\u09a8\u09c7 \u098f\u0995\u09ac\u09be\u09b0, \u09b8\u09ac\u09be\u09b0 \u098f\u0995\u09b8\u0999\u09cd\u0997\u09c7":"Once a day, everybody at once","ui/calendar-check",r,"attend.save"])
s=r
break
case"ill":s=$.a
r=s?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u0985\u09b8\u09c1\u09b8\u09cd\u09a5\u09a4\u09be":"Illness of workers"
r=new A.a0([s?"\u099c\u09cd\u09ac\u09b0 \u09b9\u09b2\u09c7 \u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7\u09a8":"Whom to tell about a fever","ui/thermometer-simple",r,"ill.save"])
s=r
break
case"paper":s=$.a
r=s?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u0995\u09be\u0997\u099c":"Papers of the farm"
r=new A.a0([s?"\u09a8\u09bf\u09ac\u09a8\u09cd\u09a7\u09a8, \u09b2\u09be\u0987\u09b8\u09c7\u09a8\u09cd\u09b8 \u0993 \u09ae\u09c7\u09af\u09bc\u09be\u09a6\u09c7\u09b0 \u09a6\u09bf\u09a8":"Registration, licences and when they end","ui/file-text",r,"paper.save"])
s=r
break
case"customer":s=$.a
r=s?"\u09b0\u09cb\u099c\u0995\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"Houses with daily milk"
r=new A.a0([s?"\u098f\u0995\u09ac\u09be\u09b0\u09c7 \u09b8\u09ac \u09ac\u09be\u09a1\u09bc\u09bf\u09b0 \u09a6\u09c1\u09a7, \u09ae\u09be\u09b8 \u09b6\u09c7\u09b7\u09c7 \u09ac\u09bf\u09b2":"All houses at once, a bill each month","farm/milk-can",r,"customer.save"])
s=r
break
case"loan":s=$.a
r=s?"\u098b\u09a3 \u0993 \u0995\u09bf\u09b8\u09cd\u09a4\u09bf":"Loans"
r=new A.a0([s?"\u09ac\u09cd\u09af\u09be\u0982\u0995, NGO, \u09ac\u09cd\u09af\u0995\u09cd\u09a4\u09bf":"Banks, NGOs, people","ui/bank",r,"loan.save"])
s=r
break
case"machine":s=$.a
r=s?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0":"Machines and buildings"
r=new A.a0([s?"\u09a6\u09be\u09ae \u0993 \u09ae\u09be\u09b8\u09bf\u0995 \u0995\u09cd\u09b7\u09af\u09bc":"Price and monthly wear","farm/fan",r,"machine.save"])
s=r
break
case"partner":s=$.a
r=s?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0":"Partners"
r=new A.a0([s?"\u09ae\u09c2\u09b2\u09a7\u09a8, \u09b2\u09be\u09ad\u09c7\u09b0 \u09ad\u09be\u0997, \u09a4\u09cb\u09b2\u09be":"Capital, share, taken out","ui/users-three",r,"partner.save"])
s=r
break
case"statement":s=$.a
r=s?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Compare with the dealer"
r=new A.a0([s?"\u09b2\u09be\u0987\u09a8 \u09a7\u09b0\u09c7 \u0985\u09ae\u09bf\u09b2":"Differences line by line","ui/receipt",r,"statement.save"])
s=r
break
default:s=$.a
r=s?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae \u0993 \u09a8\u09bf\u099c\u09c7\u09b0 \u0996\u09be\u0993\u09af\u09bc\u09be":"Family work and own use"
r=new A.a0([s?"\u09b2\u09be\u09ad \u09a6\u09c1\u0987\u09ad\u09be\u09ac\u09c7 \u09a6\u09c7\u0996\u09a4\u09c7":"To see the profit both ways","ui/house-line",r,"own.save"])
s=r
break}return s},
ri(a){var s,r,q="temp_c10",p=null,o="humid",n="ammonia_x10",m=A.b([],t.s)
if(a.h(0,q)!=null)m.push(A.U(A.e(a.h(0,q)),1,p)+"\xb0C")
if(a.h(0,o)!=null){s="\u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be "+A.u(A.x(A.e(a.h(0,o))),p)+"%"
r="humidity "+A.i(a.h(0,o))+"%"
m.push($.a?s:r)}if(a.h(0,n)!=null){s="\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be "+A.U(A.e(a.h(0,n)),1,p)+" ppm"
r="ammonia "+A.U(A.e(a.h(0,n)),1,p)+" ppm"
m.push($.a?s:r)}return m},
vR(a,b){var s=t.g.a(t.P.a(a.h(0,"farm")).h(0,"kinds"))
if(J.b2(s==null?B.h:s,"desk"))A:{if("visit"===b){s=!0
break A}if("lift"===b){s=A.aj(a,"lift")
break A}if("parties"===b||"statement"===b){s=A.aj(a,"see.debts")
break A}if("loan"===b||"machine"===b){s=A.aj(a,"see.money")
break A}if("partner"===b){s=A.aj(a,"farm.manage")
break A}s=!1
break A}else s=A.vQ(a,b)
return s},
vQ(a,b){var s,r,q="see.money",p="farm.manage",o="see.health"
A:{s=!1
if("visit"===b||"lift"===b)break A
if("hand"===b||"attend"===b){s=A.aj(a,"accept")||A.aj(a,q)
break A}if("ill"===b){s=A.aj(a,"daily")||A.aj(a,"accept")
break A}if("paper"===b){s=A.aj(a,p)
break A}if("contract"===b){if(A.aj(a,q)||A.aj(a,"buy")){s=t.g.a(t.P.a(a.h(0,"farm")).h(0,"kinds"))
if(s==null)s=B.h
s=J.fl(s,B.T.gab(B.T))}break A}if("vaccines"===b){s=a.h(0,"vaccinations")!=null
break A}if("medicines"===b){s=A.aj(a,o)
break A}if("care"===b||"ration"===b){r=A.aK(a.h(0,"animals"))
if(!r.gF(r))s=b==="ration"||A.aj(a,"look")
break A}if("sick"===b||"inquiry"===b||"advice"===b){s=A.aj(a,o)||A.aj(a,"look")
break A}if("stock"===b||"order"===b||"recipe"===b||"nutrient"===b){s=A.aj(a,"buy")
break A}if("parties"===b||"statement"===b){s=A.aj(a,"see.debts")
break A}if("customer"===b){s=A.aj(a,"sell")&&A.rh(a)
break A}if("loan"===b||"machine"===b||"own"===b){s=A.aj(a,q)
break A}if("partner"===b){s=A.aj(a,p)
break A}if("plot"===b||"silage"===b){s=A.rh(a)
break A}s=!0
break A}return s},
rh(a){var s=t.g.a(t.P.a(a.h(0,"farm")).h(0,"kinds"))
if(s==null)s=B.h
return J.fl(s,B.W.gab(B.W))},
w_(a){var s,r,q,p,o=A.b([],t.gQ)
for(s=B.f6.gP(),s=s.gp(s);s.j();){r=s.gm()
q=r.a
r=J.pW(r.b,new A.l3(a))
p=A.Y(r,r.$ti.i("q.E"))
r=p.length
if(r!==0)o.push(new A.dK(p,q))}return o},
kM(a,b){var s=b.h(0,"batch_id")
if(s==null)s=b.h(0,"animal_id")
s=A.pr(a,A.p(["about",s==null?b.h(0,"unit_id"):s],t.N,t.z))
if(s==null){s=A.bL(a,"parties",b.h(0,"party_id"))
s=A.C(s==null?null:s.h(0,"name"))}return s},
pl(a){var s=t.E
return new A.B(new A.aU(a,s),s.i("t(q.E)").a(new A.kP()),s.i("B<q.E>")).G(0,", ")},
vW(d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="on",a2=null,a3="what",a4="told",a5=864e8,a6="generator_min",a7="diesel_ml",a8="temp_low",a9="temp_high",b0="g",b1="count",b2="result",b3="sent_on",b4="advice",b5="name",b6="area_x100",b7="opened_on",b8="lines",b9="items",c0="item_id",c1="am_ml",c2="pm_ml",c3="price_p",c4="fee_p",c5="amount_p",c6="avg_g",c7="dead",c8="number",c9="interest_p",d0=A.f(e0.h(0,"kind")),d1=A.f(d9.h(0,"today")),d2=A.av(A.f(e0.h(0,a1)),d1),d3=A.kM(d9,e0),d4=A.rj(d0).a[1],d5=A.C(e0.h(0,"until")),d6=new A.l_(e0),d7=new A.kZ(d4),d8=new A.kY(e0)
switch(d0){case"visitor":s=A.i(e0.h(0,"who"))
r=A.b([A.bn("visitor",A.i(e0.h(0,a3))),d3,A.C(e0.h(0,"why"))],t.m)
if(J.n(e0.h(0,"other_farm"),!0))r.push($.a?"\u0985\u09a8\u09cd\u09af \u0996\u09be\u09ae\u09be\u09b0 \u09a5\u09c7\u0995\u09c7":"came from another farm")
if(J.n(e0.h(0,"cleaned"),!1))r.push($.a?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09a8\u09bf":"not disinfected")
s=d7.$3(s,r,d2)
break
case"safety":s=A.u(A.x(A.e(e0.h(0,"of"))),a2)+"\u099f\u09bf\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 "+A.u(A.x(A.e(e0.h(0,"good"))),a2)+"\u099f\u09bf \u09a0\u09bf\u0995"
r=A.i(e0.h(0,"good"))+" of "+A.i(e0.h(0,"of"))+" in order"
s=$.a?s:r
r=A.b([],t.m)
for(q=t.f.a(e0.h(0,"checks")).gP(),q=q.gp(q);q.j();){p=q.gm()
if(!J.n(p.b,!0)){p=p.a
o="\u09a0\u09bf\u0995 \u09a8\u09c7\u0987: "+A.oX(A.i(p))
p="Not so: "+A.oX(A.i(p))
r.push($.a?o:p)}}s=d7.$3(s,r,d2)
break
case"isolate":s=d3==null?"":d3
r=A.bn("isolate",A.i(e0.h(0,"why")))
q=A.M(A.f(e0.h(0,a1)))+" \u09a5\u09c7\u0995\u09c7"
p="since "+A.M(A.f(e0.h(0,a1)))
r=A.b([r,$.a?q:p],t.m)
if(d5!=null){q=A.M(d5)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4"
p="until "+A.M(d5)
r.push($.a?q:p)}if(e0.h(0,a4)!=null){q="\u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.i(e0.h(0,a4))
p="told: "+A.i(e0.h(0,a4))
r.push($.a?q:p)}q=d8.$0()
if(q==null){q=A.f(e0.h(0,a1))
q=A.a2(B.c.q(A.A(d1+"T00:00:00Z").L(A.A(q+"T00:00:00Z")).a,a5))}q=d7.$3(s,r,q)
s=q
break
case"power":s=A.kO(A.e(e0.h(0,"minutes")))+" \u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u099b\u09bf\u09b2 \u09a8\u09be"
r="No power for "+A.kO(A.e(e0.h(0,"minutes")))
s=$.a?s:r
r=A.b([d3],t.m)
if(e0.h(0,a6)!=null){q="\u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0 "+A.kO(A.e(e0.h(0,a6)))
p="generator "+A.kO(A.e(e0.h(0,a6)))
r.push($.a?q:p)}if(e0.h(0,a7)!=null){q="\u09a1\u09bf\u099c\u09c7\u09b2 "+A.at(A.e(e0.h(0,a7)))
p="diesel "+A.at(A.e(e0.h(0,a7)))
r.push($.a?q:p)}s=d7.$3(s,r,d2)
break
case"air":s=d3==null?"":d3
r=A.Y(A.ri(e0),t.T)
if(A.a1(e0.h(0,a8))&&!J.n(e0.h(0,a8),e0.h(0,a9))){q="\u09b8\u09be\u09b0\u09be \u09a6\u09bf\u09a8\u09c7 "+A.U(A.e(e0.h(0,a8)),1,a2)+" \u09a5\u09c7\u0995\u09c7 "+A.U(A.e(e0.h(0,a9)),1,a2)+"\xb0C"
p=A.U(A.e(e0.h(0,a8)),1,a2)+" to "+A.U(A.e(e0.h(0,a9)),1,a2)+"\xb0C that day"
r.push($.a?q:p)}r.push(A.C(e0.h(0,"sensor")))
s=d7.$3(s,r,d2)
break
case"waste":s=A.bn("waste",A.i(e0.h(0,a3)))
r=A.bn("way",A.i(e0.h(0,"way")))
q=A.b([d3],t.m)
if(e0.h(0,b0)!=null)q.push(A.a5(A.e(e0.h(0,b0))))
if(e0.h(0,b1)!=null){p=A.u(A.x(A.e(e0.h(0,b1))),a2)+"\u099f\u09bf"
o=A.i(e0.h(0,b1))
q.push($.a?p:o)}s=d7.$3(s+", "+r,q,d2)
break
case"sick":s=d3==null?"":d3
r=A.b([],t.m)
for(q=J.a3(t.j.a(e0.h(0,"signs")));q.j();)r.push(A.j5(A.i(q.gm())))
q=d8.$0()
s=d7.$3(s,r,q==null?d2:q)
break
case"inquiry":s=d3==null?"":d3
r=A.b([A.i(e0.h(0,"seen"))],t.m)
if(e0.h(0,b2)!=null){q="\u09ab\u09b2: "+A.i(e0.h(0,b2))
p="result: "+A.i(e0.h(0,b2))
r.push($.a?q:p)}else if(e0.h(0,b3)!=null){q="\u09a8\u09ae\u09c1\u09a8\u09be \u09aa\u09be\u09a0\u09be\u09a8\u09cb "+A.M(A.f(e0.h(0,b3)))+", \u09ab\u09b2 \u0986\u09b8\u09c7\u09a8\u09bf"
p="sample sent "+A.M(A.f(e0.h(0,b3)))+", no result yet"
r.push($.a?q:p)}q=d8.$0()
s=d7.$3(s,r,q==null?d2:q)
break
case"advice":s=A.i(e0.h(0,"text"))
r=A.b([A.C(e0.h(0,"by")),d3],t.m)
q=d8.$0()
s=d7.$3(s,r,q==null?d2:q)
break
case"plot":s=A.i(e0.h(0,b5))
r=A.b([A.C(e0.h(0,"crop"))],t.m)
if(e0.h(0,b6)!=null){q=A.dv(A.e(e0.h(0,b6)),2)+" \u09b6\u09a4\u0995"
p=A.dv(A.e(e0.h(0,b6)),2)+" decimals"
r.push($.a?q:p)}n=A.d4(A.aK(e0.h(0,"cuts")),t.P)
if(t.f.b(n)){q="\u09b6\u09c7\u09b7 \u0995\u09be\u099f\u09be\u09af\u09bc "+A.a5(A.e(n.h(0,b0)))
p="last cut "+A.a5(A.e(n.h(0,b0)))
r.push($.a?q:p)}s=d7.$3(s,r,d5==null?a2:A.av(d5,d1))
break
case"silage":s=A.i(e0.h(0,b5))
r=A.b([A.a5(A.e(e0.h(0,b0)))],t.m)
if(e0.h(0,b7)!=null){q=A.M(A.f(e0.h(0,b7)))+" \u0996\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7"
p="opened "+A.M(A.f(e0.h(0,b7)))
r.push($.a?q:p)}s=d7.$3(s,r,e0.h(0,b7)!=null||d5==null?a2:A.av(d5,d1))
break
case"ration":s=A.i(e0.h(0,b5))
r=A.b([A.bn("ration",A.i(e0.h(0,"for")))],t.m)
for(q=A.aK(e0.h(0,b8)),p=q.$ti,q=new A.k(q,q.gk(0),p.i("k<h.E>")),p=p.i("h.E");q.j();){o=q.d
r.push(A.f((o==null?p.a(o):o).h(0,b5)))}s=d7.$2(s,r)
break
case"recipe":s=A.i(e0.h(0,b5))
r=A.b([],t.m)
for(q=A.aK(e0.h(0,b8)),p=q.$ti,q=new A.k(q,q.gk(0),p.i("k<h.E>")),o=t.t,p=p.i("h.E");q.j();){m=q.d
if(m==null)m=p.a(m)
l=A.bL(d9,b9,m.h(0,c0))
l=l==null?a2:l.h(0,b5)
l=A.i(l==null?"":l)
m=A.b([A.e(m.h(0,b0))],o)
k=A.b([10],o)
k=A.cG(A.D(A.m(m),A.m(k)),2)
m=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
r.push(l+" "+(k+" "+m))}s=d7.$2(s,r)
break
case"nutrient":s=A.bL(d9,b9,e0.h(0,c0))
s=s==null?a2:s.h(0,b5)
s=A.i(s==null?"":s)
r=A.b([],t.m)
for(q=t.f,j=0;j<8;++j){i=B.o[j]
h=q.a(e0.h(0,"values")).h(0,i)
if(A.a1(h)){if(i==="energy")p=A.u(A.x(h),a2)
else{p=A.j4(i)
o=A.U(h,2,!1)
m=A.aQ("\\.?0+$",!0)
p=p+" "+A.u(A.ta(o,m,"",0),a2)+"%"}r.push(p)}}s=d7.$2(s,r)
break
case"order":if(d3==null)s=$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Order"
else s=d3
r=A.b([],t.m)
for(q=A.aK(e0.h(0,b8)),p=q.$ti,q=new A.k(q,q.gk(0),p.i("k<h.E>")),p=p.i("h.E");q.j();){o=q.d
if(o==null)o=p.a(o)
r.push(A.i(o.h(0,b5))+" "+A.oW(A.bL(d9,b9,o.h(0,c0)),A.e(o.h(0,"qty"))))}if(A.pm(e0)>0){q=A.u(A.x(A.pm(e0)),a2)+"\u099f\u09bf \u0995\u09ae \u098f\u09b8\u09c7\u099b\u09c7"
p=""+A.pm(e0)+" came short"
r.push($.a?q:p)}q=d8.$0()
if(q==null)q=d5==null?d2:A.av(d5,d1)
q=d7.$3(s,r,q)
s=q
break
case"statement":s=d3==null?"":d3
r=A.u(A.x(J.aa(A.aK(e0.h(0,b8)).a)),a2)+"\u099f\u09bf \u09b2\u09be\u0987\u09a8"
q=""+J.aa(A.aK(e0.h(0,b8)).a)+" lines"
s=d7.$3(s,A.b([$.a?r:q],t.m),d2)
break
case"customer":s=d3==null?"":d3
r=A.b([],t.m)
if(!J.n(e0.h(0,c1),0)){q="\u09b8\u0995\u09be\u09b2\u09c7 "+A.at(A.e(e0.h(0,c1)))
p="morning "+A.at(A.e(e0.h(0,c1)))
r.push($.a?q:p)}if(!J.n(e0.h(0,c2),0)){q="\u09ac\u09bf\u0995\u09be\u09b2\u09c7 "+A.at(A.e(e0.h(0,c2)))
p="evening "+A.at(A.e(e0.h(0,c2)))
r.push($.a?q:p)}q=d8.$0()
s=d7.$3(s,r,q==null?d6.$1(c3):q)
break
case"contract":s=d3==null?"":d3
r=A.bL(d9,"parties",e0.h(0,"party_id"))
r=A.b([A.C(r==null?a2:r.h(0,b5))],t.m)
if(A.a1(e0.h(0,c4))){q="\u0995\u09c7\u099c\u09bf\u09a4\u09c7 "+A.i(d6.$1(c4))
p=A.i(d6.$1(c4))+" a kg"
r.push($.a?q:p)}for(q=A.aK(e0.h(0,"steps")),p=q.$ti,q=new A.k(q,q.gk(0),p.i("k<h.E>")),p=p.i("h.E");q.j();){o=q.d
if(o==null)o=p.a(o)
g=J.n(o.h(0,a3),"fcr")
m=A.e(o.h(0,"at"))
f=A.U(m,g?2:1,a2)
e=A.N(A.e(o.h(0,"p")),a2,!0)
if(g)d="FCR "+f
else{m="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 "+f+"%"
l="deaths "+f+"%"
d=$.a?m:l}if(J.n(o.h(0,"way"),"under")){o=d+"-\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09b9\u09b2\u09c7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 "+e+" \u09ac\u09cb\u09a8\u09be\u09b8"
m="under "+d+" a bonus of "+e+" a kg"
o=$.a?o:m}else{o=d+"-\u098f\u09b0 \u09ac\u09c7\u09b6\u09bf \u09b9\u09b2\u09c7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 "+e+" \u0995\u09be\u099f\u09be"
m="over "+d+" a cut of "+e+" a kg"
o=$.a?o:m}r.push(o)}if(A.ht(e0)>0){q="\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af "+A.a5(A.ht(e0))
p="feed of the company "+A.a5(A.ht(e0))
r.push($.a?q:p)}if(J.n(e0.h(0,"open"),!0)&&A.hv(d9,e0)!=null)r.push($.a?"\u09aa\u09be\u0993\u09a8\u09be \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995":"an estimate until now")
c=e0.h(0,"settled")
if(c==null)c=A.hv(d9,e0)
A:{if(t.f.b(c)){q=A.N(A.e(c.h(0,c5)),a2,!0)
break A}q=a2
break A}q=d7.$3(s,r,q)
s=q
break
case"visit":s=A.rg(d9,e0)
r=A.b([A.C(e0.h(0,"flock"))],t.m)
if(A.a1(e0.h(0,c6))){q="\u0993\u099c\u09a8 "+A.a5(A.e(e0.h(0,c6)))
p="weight "+A.a5(A.e(e0.h(0,c6)))
r.push($.a?q:p)}if(A.a1(e0.h(0,c7))){q="\u09ae\u09c3\u09a4 "+A.u(A.x(A.e(e0.h(0,c7))),a2)
p=A.i(e0.h(0,c7))+" dead"
r.push($.a?q:p)}r.push(A.C(e0.h(0,"seen")))
if(e0.h(0,b4)!=null){q="\u09ac\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.i(e0.h(0,b4))
p="told: "+A.i(e0.h(0,b4))
r.push($.a?q:p)}if(d5!=null&&J.n(e0.h(0,"open"),!0)){q="\u0986\u09ac\u09be\u09b0 \u09af\u09be\u09ac\u09c7\u09a8 "+A.av(d5,d1)
p="next visit "+A.av(d5,d1)
r.push($.a?q:p)}s=d7.$3(s,r,d2)
break
case"lift":s=A.rg(d9,e0)
r=A.C(e0.h(0,"flock"))
q=A.u(A.x(A.e(e0.h(0,"birds"))),a2)+"\u099f\u09bf"
p=A.u(A.x(A.e(e0.h(0,"birds"))),a2)+" birds"
r=A.b([r,$.a?q:p],t.m)
if(A.a1(e0.h(0,b0)))r.push(A.a5(A.e(e0.h(0,b0))))
r.push(A.C(e0.h(0,"vehicle")))
r.push(A.C(e0.h(0,"buyer")))
q=d8.$0()
if(q==null)q=d5==null?d2:A.av(d5,d1)
q=d7.$3(s,r,q)
s=q
break
case"hand":s=new A.kV(d9,e0,d7,d8).$0()
break
case"attend":s=new A.kW(e0,d9,d7,d2).$0()
break
case"ill":s=A.i(e0.h(0,"who"))
if(J.n(e0.h(0,"fever"),!0))r=$.a?"\u099c\u09cd\u09ac\u09b0 \u0986\u099b\u09c7":"has a fever"
else r=$.a?"\u099c\u09cd\u09ac\u09b0 \u09a8\u09c7\u0987":"no fever"
r=A.b([r],t.m)
if(J.n(e0.h(0,"near"),!0))r.push($.a?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09ac\u09be \u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1 \u09a7\u09b0\u09c7\u099b\u09c7\u09a8":"touched ill or dead birds or animals")
if(e0.h(0,a4)!=null){q="\u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.i(e0.h(0,a4))
p="told: "+A.i(e0.h(0,a4))
r.push($.a?q:p)}q=d8.$0()
s=d7.$3(s,r,q==null?d2:q)
break
case"paper":s=A.i(e0.h(0,b5))
r=A.b([],t.m)
if(!J.n(e0.h(0,a3),"other"))r.push(A.bn("paper",A.i(e0.h(0,a3))))
if(e0.h(0,c8)!=null){q="\u09a8\u09ae\u09cd\u09ac\u09b0 "+A.i(e0.h(0,c8))
p="number "+A.i(e0.h(0,c8))
r.push($.a?q:p)}r.push(A.C(e0.h(0,"office")))
q=d5==null
if(!q){p="\u09ae\u09c7\u09af\u09bc\u09be\u09a6 "+A.M(d5)
o="good until "+A.M(d5)
r.push($.a?p:o)}p=d8.$0()
if(p==null){p=a2
b=q?a2:B.c.q(A.A(d5+"T00:00:00Z").L(A.A(d1+"T00:00:00Z")).a,a5)
B:{if(b==null){q=p
break B}q=b<0
if(q){q=$.a?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"Ended"
break B}q="\u0986\u09b0 "+A.a2(b)
o=A.a2(b)+" left"
q=$.a?q:o
break B}}else q=p
q=d7.$3(s,r,q)
s=q
break
case"own":s=d7.$3(A.bn("own",A.i(e0.h(0,a3))),A.b([d2,d3,A.C(e0.h(0,"note"))],t.m),d6.$1(c5))
break
case"loan":s=d3==null?"":d3
r="\u09ae\u09cb\u099f "+A.i(d6.$1(c5))
q="of "+A.i(d6.$1(c5))
r=A.b([$.a?r:q],t.m)
q=A.o(e0.h(0,c9))
if((q==null?0:q)>0){q="\u09b8\u09c1\u09a6 \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8 "+A.i(d6.$1(c9))
p="interest paid "+A.i(d6.$1(c9))
r.push($.a?q:p)}a=A.vP(e0)
if(t.G.b(a)){a0=a.a
e=a.b
q="\u09aa\u09b0\u09c7\u09b0 \u0995\u09bf\u09b8\u09cd\u09a4\u09bf "+A.M(a0)+", "+A.N(e,a2,!0)
p="next "+A.M(a0)+", "+A.N(e,a2,!0)
r.push($.a?q:p)}q=d8.$0()
if(q==null){q="\u09ac\u09be\u0995\u09bf "+A.N(A.e(e0.h(0,c5))-A.e(e0.h(0,"paid_p")),a2,!0)
p=A.N(A.e(e0.h(0,c5))-A.e(e0.h(0,"paid_p")),a2,!0)+" open"
q=$.a?q:p}q=d7.$3(s,r,q)
s=q
break
case"machine":s=A.i(e0.h(0,b5))
r=A.bn("machine",A.i(e0.h(0,a3)))
q=A.e(e0.h(0,c3))
p=A.o(e0.h(0,"end_p"))
if(p==null)p=0
o=t.t
p=A.b([q-p],o)
q=A.b([A.e(e0.h(0,"months"))],o)
q="\u09ae\u09be\u09b8\u09c7 \u0995\u09cd\u09b7\u09af\u09bc "+A.N(A.D(A.m(p),A.m(q)),a2,!0)
p=A.e(e0.h(0,c3))
m=A.o(e0.h(0,"end_p"))
p=A.b([p-(m==null?0:m)],o)
o=A.b([A.e(e0.h(0,"months"))],o)
o="wears "+A.N(A.D(A.m(p),A.m(o)),a2,!0)+" a month"
s=d7.$3(s,A.b([r,d3,$.a?q:o],t.m),d6.$1(c3))
break
case"partner":s=A.i(e0.h(0,b5))
r="\u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8 "+A.i(d6.$1("in_p"))
q="put in "+A.i(d6.$1("in_p"))
r=$.a?r:q
q="\u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8 "+A.i(d6.$1("out_p"))
p="took out "+A.i(d6.$1("out_p"))
s=d7.$3(s,A.b([r,$.a?q:p],t.m),A.dv(A.e(e0.h(0,"share_x100")),2)+"%")
break
default:s=e0.h(0,b5)
s=d7.$3(A.i(s==null?"":s),A.b([d3],t.m),d2)
break}return s},
rg(a,b){var s=A.ul(a,b.h(0,"grant_id"))
s=A.C(s==null?null:s.h(0,"name"))
if(s==null)s=$.a?"\u098f\u0996\u09a8 \u09a6\u09c7\u0996\u09be\u09b0 \u0985\u09a8\u09c1\u09ae\u09a4\u09bf \u09a8\u09c7\u0987":"No longer open to you"
return s},
kO(a){var s,r,q,p,o
if(a<60){s=A.u(A.x(a),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
r=""+a+" minutes"
s=$.a?s:r}else{s=B.c.q(a,60)
r=A.u(A.x(s),null)
q=B.c.E(a,60)
p=q===0
o=p?"":" "+A.u(A.x(q),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
o=r+" \u0998\u09a3\u09cd\u099f\u09be"+o
r=p?"":" "+q+" min"
r=""+s+" h"+r
s=$.a?o:r}return s},
pm(a){var s=A.aK(a.h(0,"lines")),r=s.$ti
return new A.B(s,r.i("t(h.E)").a(new A.kR()),r.i("B<h.E>")).gk(0)},
vP(a){var s,r,q,p=A.e(a.h(0,"paid_p"))+A.e(a.h(0,"interest_p")),o=A.Y(A.aK(a.h(0,"dues")),t.P)
B.a.K(o,new A.kN())
s=o.length
r=0
for(;r<o.length;o.length===s||(0,A.F)(o),++r){q=o[r]
p-=A.e(q.h(0,"p"))
if(p<0){o=A.f(q.h(0,"on"))
s=-p
return new A.y(o,s<A.e(q.h(0,"p"))?s:A.e(q.h(0,"p")))}}return null},
vY(a,b){var s,r,q,p,o,n,m,l,k,j,i,h="open",g="id",f="batch_id",e="animal_id",d=A.b([],t.g7),c=b.h(0,"kind")
A:{if("loan"===c&&J.n(b.h(0,h),!0)){s=$.a?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf \u09a6\u09bf\u09a8":"Pay an instalment"
s=A.b([new A.aM(["ui/coins",s,"loan.pay",A.p(["id",b.h(0,g)],t.N,t.z)])],t.h)
break A}if("contract"===c&&J.n(b.h(0,h),!0)){s=new A.l1(b,a).$0()
break A}if("hand"===c&&J.n(b.h(0,h),!0)){s=$.a?"\u09ac\u09c7\u09a4\u09a8 \u09a6\u09bf\u09a8":"Pay the wage"
r=A.w4(a,b)
q=$.a?"\u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a6\u09bf\u09a8":"Give an advance"
p=t.N
o=t.z
q=A.b([new A.aM(["ui/hand-coins",s,"wage.pay",r]),new A.aM(["ui/coins",q,"wage.pay",A.p(["id",b.h(0,g),"what","advance"],p,o)])],t.h)
if(A.ld(a).length!==0){s=$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09cb\u09a8\u09be\u09b8 \u09a6\u09bf\u09a8":"Give a bonus"
q.push(new A.aM(["ui/coins",s,"wage.pay",A.p(["id",b.h(0,g),"what","bonus"],p,o)]))}s=q
break A}if("partner"===c){s=$.a?"\u099f\u09be\u0995\u09be \u09a6\u09bf\u09b2\u09c7\u09a8 \u09ac\u09be \u09a4\u09c1\u09b2\u09b2\u09c7\u09a8":"Put in or took out"
s=A.b([new A.aM(["ui/coins",s,"partner.move",A.p(["id",b.h(0,g)],t.N,t.z)])],t.h)
break A}if("plot"===c){s=$.a?"\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"It was cut"
s=A.b([new A.aM(["farm/grass",s,"plot.cut",A.p(["id",b.h(0,g)],t.N,t.z)])],t.h)
break A}if("recipe"===c){s=$.a?"\u098f\u0987 \u09b0\u09c7\u09b8\u09bf\u09aa\u09bf\u09a4\u09c7 \u09ae\u09c7\u09b6\u09be\u09a8":"Mix this"
r=b.h(0,"item_id")
q=b.h(0,"lines")
p=A.b([],t.t)
for(o=A.aK(b.h(0,"lines")),n=o.$ti,o=new A.k(o,o.gk(0),n.i("k<h.E>")),n=n.i("h.E");o.j();){m=o.d
p.push(A.e((m==null?n.a(m):m).h(0,"g")))}s=A.b([new A.aM(["farm/feed-sack",s,"feed.mix",A.p(["item_id",r,"lines",q,"made_g",B.a.D(p,0,new A.l2(),t.S)],t.N,t.z)])],t.h)
break A}if("sick"===c&&J.n(b.h(0,h),!0)){s=$.a?"\u0993\u09b7\u09c1\u09a7 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the medicine"
r=b.h(0,f)
if(r==null)r=b.h(0,e)
q=A.b([],t.s)
for(p=J.a3(t.j.a(b.h(0,"signs")));p.j();)q.push(A.j5(A.i(p.gm())))
p=t.N
o=t.z
q=A.p(["about",r,"reason",B.a.G(q,", ")],p,o)
r=$.a?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09c1\u09a8":"Keep apart"
n=b.h(0,f)
s=A.b([new A.aM(["farm/syringe",s,"treatment.save",q]),new A.aM(["ui/lock-key",r,"isolate.save",A.p(["about",n==null?b.h(0,e):n,"why","sick"],p,o)])],t.h)
break A}s=B.e3
break A}s=J.a3(s)
r=t.P
q=t.j
while(s.j()){p=s.gm().a
l=p[0]
k=p[1]
j=p[2]
i=p[3]
if(J.b2(q.a(r.a(a.h(0,"me")).h(0,"can")),$.bV().h(0,j).$1(a).b))d.push(new A.e1([i,l,j,k]))}return d},
vS(a,b){var s,r,q,p="feed_g",o=A.hv(a,b),n=A.K(t.N,t.z)
n.l(0,"id",b.h(0,"id"))
s=o!=null
if(s)for(r=0;r<5;++r){q=B.cM[r]
if(A.e(o.h(0,q))>0)n.l(0,q,o.h(0,q))}if(s&&A.e(o.h(0,p))>0)n.l(0,p,o.h(0,p))
return n},
vT(a,b){var s,r,q,p,o,n="kind",m="contract",l="batch_id",k="animal_id",j=A.i(b.h(0,n))
if(!B.hV.A(0,b.h(0,n)))j=J.n(b.h(0,n),m)&&!J.n(b.h(0,"open"),!0)||!A.oY(a,j+".save")
else j=!0
if(j)return null
j=t.N
s=A.K(j,t.z)
for(r=b.gP(),r=r.gp(r);r.j();){q=r.gm()
p=A.vi(["kind","on"],j)
if(!J.n(b.h(0,n),m))p.n(0,l)
p.n(0,k)
p.n(0,"good")
p.n(0,"of")
p.n(0,"cuts")
p.n(0,"in_p")
p.n(0,"out_p")
p.n(0,"open")
p.n(0,"ended_on")
p.n(0,"end_note")
p.n(0,"gave")
p.n(0,"settled")
p.n(0,"ours")
p.n(0,"advance_p")
p.n(0,"paid")
if(J.n(b.h(0,n),"attend"))p.n(0,"id")
o=q.a
if(!p.A(0,o))s.l(0,o,q.b)}if(!J.n(b.h(0,n),m)){j=b.h(0,l)
if(j==null)j=b.h(0,k)
if(j!=null)s.l(0,"about",j)}return s},
vV(a,b){var s,r,q,p,o,n,m,l,k=null,j="age_days",i="dead",h="since",g="count",f="water_ml",e=A.bL(a,"batches",b.h(0,"batch_id")),d=e==null,c=d?k:e.h(0,"figures")
t.Y.a(c)
s=A.f(a.h(0,"today"))
r=A.b([],t.X)
q=A.aK(d?k:e.h(0,"days"))
p=q.$ti
q=new A.k(q,q.gk(0),p.i("k<h.E>"))
p=p.i("h.E")
while(q.j()){d=q.d
if(d==null)d=p.a(d)
if(J.n(d.h(0,"written"),!0))r.push(d)}o=r.length===0?k:B.a.gac(r)
d=A.aK(a.h(0,"holds"))
r=d.$ti
q=r.i("t(h.E)").a(new A.kS(b))
p=A.i(t.f.a(a.h(0,"farm")).h(0,"name"))
n=A.kM(a,b)
if(n==null)n=""
m=t.s
n=A.b([p+": "+n],m)
if(c!=null){p="\u09ac\u09af\u09bc\u09b8 "+A.a2(A.e(c.h(0,j)))+", \u0986\u099b\u09c7 "+A.u(A.x(A.e(c.h(0,"left"))),k)+"\u099f\u09bf, \u09ae\u09cb\u099f \u09ae\u09b0\u09c7\u099b\u09c7 "+A.u(A.x(A.e(c.h(0,i))),k)+"\u099f\u09bf"
c="Age "+A.a2(A.e(c.h(0,j)))+", "+A.u(A.x(A.e(c.h(0,"left"))),k)+" birds, "+A.u(A.x(A.e(c.h(0,i))),k)+" died so far"
n.push($.a?p:c)}c=$.a?"\u09af\u09be \u09a6\u09c7\u0996\u09be \u09af\u09be\u099a\u09cd\u099b\u09c7":"What is seen"
m=A.b([],m)
p=t.g.a(b.h(0,"signs"))
p=J.a3(p==null?B.h:p)
while(p.j())m.push(A.j5(A.i(p.gm())))
p=B.a.G(m,", ")
m=b.h(0,"seen")
n.push(c+": "+p+A.i(m==null?"":m))
if(b.h(0,h)!=null){c=A.M(A.f(b.h(0,h)))+" \u09a5\u09c7\u0995\u09c7"
p="Since "+A.M(A.f(b.h(0,h)))
n.push($.a?c:p)}if(b.h(0,g)!=null){c=A.u(A.x(A.e(b.h(0,g))),k)+"\u099f\u09bf\u09b0"
p=A.i(b.h(0,g))+" of them"
n.push($.a?c:p)}if(o!=null){c=A.av(A.f(o.h(0,"on")),s)
p=A.o(o.h(0,i))
p=A.u(A.x(p==null?0:p),k)
m=A.o(o.h(0,"feed_g"))
p="\u09ae\u09b0\u09c7\u099b\u09c7 "+p+", \u0996\u09be\u09a6\u09cd\u09af "+A.a5(m==null?0:m)
m=o.h(0,i)
m=A.i(m==null?0:m)
l=A.o(o.h(0,"feed_g"))
m="died "+m+", feed "+A.a5(l==null?0:l)
p=$.a?p:m
if(o.h(0,f)==null)m=""
else{m=$.a?"\u09aa\u09be\u09a8\u09bf":"water"
m=", "+m+" "+A.at(A.e(o.h(0,f)))}n.push(c+": "+p+m)}for(d=d.gp(d),r=new A.aL(d,q,r.i("aL<h.E>"));r.j();){c=d.gm()
q=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
n.push(q+": "+A.i(c.h(0,"medicine"))+", "+A.M(A.f(c.h(0,"starts_on")))+"\u2013"+A.M(A.f(c.h(0,"last_dose_on"))))}if(b.h(0,"note")!=null)n.push(A.i(b.h(0,"note")))
return B.a.G(n,"\n")},
vU(a,b){var s,r,q="until",p=A.i(t.f.a(a.h(0,"farm")).h(0,"name")),o=$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"order"
o=A.b([p+", "+o+" "+A.M(A.f(b.h(0,"on")))],t.s)
for(p=A.aK(b.h(0,"lines")),s=p.$ti,p=new A.k(p,p.gk(0),s.i("k<h.E>")),s=s.i("h.E");p.j();){r=p.d
if(r==null)r=s.a(r)
o.push("\u2022 "+A.i(r.h(0,"name"))+": "+A.oW(A.bL(a,"items",r.h(0,"item_id")),A.e(r.h(0,"qty"))))}if(b.h(0,q)!=null){p="\u09a6\u09b0\u0995\u09be\u09b0 "+A.M(A.f(b.h(0,q)))+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7"
s="Needed by "+A.M(A.f(b.h(0,q)))
o.push($.a?p:s)}if(b.h(0,"note")!=null)o.push(A.i(b.h(0,"note")))
return B.a.G(o,"\n")},
vX(a,b){var s,r,q,p,o,n="last_dose_on",m="antibiotic",l=t.s,k=A.b([],l),j=$.a,i=j?"\u09ae\u09be\u0982\u09b8":"meat",h=j?"\u09a6\u09c1\u09a7":"milk"
j=j?"\u09a1\u09bf\u09ae":"eggs"
j=[new A.y("meat",i),new A.y("milk",h),new A.y("egg",j)]
h=j.length
s=0
for(;s<h;++s){i=j[s]
r=i.b
q=A.f(b.h(0,n))
p=A.eo(A.o(b.h(0,i.a+"_days")),q).b
if(typeof p=="string"){i=A.f(a.h(0,"today"))
if(p===i)i=0
else i=p<i?-1:1
if(i>=0){i=r+" "+A.M(p)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09ac\u09a8\u09cd\u09a7"
q="no "+r+" through "+A.M(p)
k.push($.a?i:q)}}}o=B.a.ak(A.b(["meat","milk","egg"],l),new A.l0(b))
l=b.h(0,"medicine")
if(l==null)l=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
l=A.i(l)
j=A.b([A.kM(a,b),A.C(b.h(0,"reason")),A.C(b.h(0,"dose"))],t.m)
if(J.n(b.h(0,m),!0))j.push($.a?"\u0985\u09cd\u09af\u09be\u09a8\u09cd\u099f\u09bf\u09ac\u09be\u09af\u09bc\u09cb\u099f\u09bf\u0995":m)
if(o)j.push($.a?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7 \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"period not known, ask the vet")
B.a.B(j,k)
return new A.by(["farm/syringe",l,A.pl(j),A.av(A.f(b.h(0,n)),A.f(a.h(0,"today")))])},
kQ:function kQ(a){this.a=a},
l3:function l3(a){this.a=a},
kP:function kP(){},
l_:function l_(a){this.a=a},
kZ:function kZ(a){this.a=a},
kY:function kY(a){this.a=a},
kV:function kV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kW:function kW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kX:function kX(a){this.a=a},
kT:function kT(){},
kU:function kU(){},
kR:function kR(){},
kN:function kN(){},
l1:function l1(a,b){this.a=a
this.b=b},
l2:function l2(){},
kS:function kS(a){this.a=a},
l0:function l0(a){this.a=a},
w0(a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4="dead",a5=t.N,a6=t.f,a7=A.K(a5,a6),a8=t.g.a(a9.h(0,"days"))
a8=J.I(a8==null?B.h:a8,a6)
s=a8.$ti
a8=new A.k(a8,a8.gk(0),s.i("k<h.E>"))
s=s.i("h.E")
while(a8.j()){r=a8.d
if(r==null)r=s.a(r)
a7.l(0,A.f(r.h(0,"on")),r)}a6=A.K(a5,a6)
for(a8=new A.a7(a7,a7.$ti.i("a7<1,2>")).gp(0);a8.j();){s=a8.d
q=s.a
p=s.b
if(J.n(p.h(0,"written"),!0)||p.h(0,"eggs")!=null)a6.l(0,q,p)}q=a6.J(b0)?b0:A.T(b0,-1)
a8=t.Y.a(a9.h(0,"figures"))
o=A.o(a8==null?a3:a8.h(0,"left"))
if(!a6.J(q)||o==null)return a3
n=new A.l9()
a8=t.S
m=A.K(a5,a8)
l=A.T(q,-7)
p=b0
k=o
for(;;){if(p===l)s=0
else s=p<l?-1:1
if(!(s>=0))break
j=a7.h(0,p)
s=n.$2(j,a4)
r=n.$2(j,"culled")
if(typeof s!=="number")return s.ad()
if(typeof r!=="number")return A.ay(r)
i=n.$2(j,"sold")
if(typeof i!=="number")return A.ay(i)
h=n.$2(j,"moved")
if(typeof h!=="number")return A.ay(h)
g=n.$2(j,"came")
if(typeof g!=="number")return A.ay(g)
k+=s+r+i+h-g
m.l(0,p,k)
p=B.e.v(A.A(p+"T00:00:00Z").I(-864e8).H(),0,10)}f=new A.l7(a6,m)
e=new A.l8(q)
d=A.K(a5,a8)
for(c=!1,b=0;b<3;++b){a={}
a7=B.d0[b]
a.a=null
a0=a7.a
a.a=a0
a1=f.$2(q,a0)
if(a1==null)continue
s=A.h5(e.$1(new A.l4(a,f)),b1,a1).a
if(s[3]!=="low")continue
r=s[1]
r.toString
d.l(0,a7.b,r)
c=c||s[2]}a7=new A.la(a6,n)
a1=d.J("feed")?a3:a7.$1(q)
if(a1!=null){a7=A.h5(e.$1(a7),2*b1,a1).a
if(a7[3]==="high"){s=a7[1]
s.toString
d.l(0,"water_high",s)
c=c||a7[2]}}a2=n.$2(a6.h(0,q),a4)
a6=A.Y(new A.dx(e.$1(new A.l5(a6,n)),t.gn),a8)
if(a2>=5){a7=a6.length
a6=a7>=3&&a2*a7>=3*B.a.D(a6,0,new A.l6(),t.H)}else a6=!1
if(a6)d.l(0,a4,a2)
if(d.a===0)a5=a3
else{a6=A.Y(new A.ad(d,d.$ti.i("ad<1>")),a5)
a5=A.p(["on",q,"what",a6,"change",d,"estimated",c],a5,t.z)}return a5},
l9:function l9(){},
l7:function l7(a,b){this.a=a
this.b=b},
l8:function l8(a){this.a=a},
l4:function l4(a,b){this.a=a
this.b=b},
la:function la(a,b){this.a=a
this.b=b},
l5:function l5(a,b){this.a=a
this.b=b},
l6:function l6(){},
eX(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
lb(a,b){var s=t.f
return A.eX(s.b(a.h(0,"books"))?s.a(a.h(0,"books")).h(0,b):null)},
lg(a){var s,r,q,p=A.b([],t.X)
for(s=A.lb(a,"hand"),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(J.n(q.h(0,"open"),!0))p.push(q)}B.a.K(p,new A.lh())
return p},
le(a,b){var s=A.lb(a,"hand"),r=s.$ti
return A.af(new A.B(s,r.i("t(h.E)").a(new A.lf(b)),r.i("B<h.E>")),t.P)},
rm(a,b){var s=A.lb(a,"attend"),r=s.$ti
r=A.af(new A.B(s,r.i("t(h.E)").a(new A.lj(b)),r.i("B<h.E>")),t.P)
s=r==null?null:J.H(r,"marks")
t.Y.a(s)
if(s==null)s=B.i
return s.af(0,t.N,t.S)},
lk(a){var s=A.b([B.e.v(A.f(a.h(0,"today")),0,7)],t.s)
while(s.length<3)B.a.n(s,B.e.v(B.e.v(A.A(B.a.gac(s)+"-01T00:00:00Z").I(-864e8).H(),0,10),0,7))
return s},
eY(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i=864e8,h=a2+"-01",g=A.T(B.e.v(A.T(h,32),0,7)+"-01",-1),f=B.c.q(A.A(g+"T00:00:00Z").L(A.A(h+"T00:00:00Z")).a,i),e=new A.lp(),d=new A.lo().$2(h,A.f(a1.h(0,"from"))),c=e.$2(g,A.f(a0.h(0,"today"))),b=A.C(a1.h(0,"ended_on")),a=e.$2(c,b==null?g:b)
for(c=A.lb(a0,"attend"),b=c.$ti,c=new A.k(c,c.gk(0),b.i("k<h.E>")),s=t.f,b=b.i("h.E"),r=0,q=0;c.j();){p=c.d
if(p==null)p=b.a(p)
o=A.f(p.h(0,"on"))
n=A.o(s.a(p.h(0,"marks")).h(0,a1.h(0,"id")))
p=!0
if(n!=null){if(o===d)m=0
else m=o<d?-1:1
if(m>=0){if(o===a)p=0
else p=o<a?-1:1
p=p>0}}if(p)continue
r+=n
q+=2-n}l=A.o(a1.h(0,"rate_p"))
if(l==null)k=null
else{c=A.f(a1.h(0,"pay"))
b=B.e.u(d,a)>0?0:B.c.q(A.A(a+"T00:00:00Z").L(A.A(d+"T00:00:00Z")).a,i)+1
k=A.qm(q,b,f+1,c,r,l)}f=A.b([],t.t)
for(c=A.eX(a1.h(0,"paid")),b=c.$ti,c=new A.k(c,c.gk(0),b.i("k<h.E>")),b=b.i("h.E");c.j();){s=c.d
if(s==null)s=b.a(s)
if(J.n(s.h(0,"what"),"wage")&&J.n(s.h(0,"month"),a2))f.push(A.e(s.h(0,"amount_p")))}j=B.a.D(f,0,new A.ln(),t.S)
return new A.e4([q,k,k!=null&&k>j?k-j:0,j,r])},
cb(a){var s,r,q
if((a&1)===0)s=A.a2(B.c.q(a,2))
else{s=a===1
r=(s?"":A.u(A.x(B.c.q(a,2)),null)+" \u09a6\u09bf\u09a8 \u0993 ")+"\u0986\u09a7\u09be \u09a6\u09bf\u09a8"
q=(s?"":""+B.c.q(a,2)+" and ")+"a half day"
s=$.a?r:q}return s},
rl(a,b){var s=A.lk(a),r=A.X(s)
return new A.B(s,r.i("t(1)").a(new A.lc(b)),r.i("B<1>"))},
w4(a,b){var s,r,q=A.rl(a,b).cA(0,new A.lr(a,b),new A.ls(a)),p=t.N,o=t.z,n=A.K(p,o)
n.l(0,"id",b.h(0,"id"))
n.l(0,"what","wage")
s=A.eY(a,b,q).a[2]
r=A.o(b.h(0,"advance_p"))
if(r==null)r=0
p=A.K(p,o)
p.l(0,"month",q)
o=s>0
if(o)p.l(0,"amount_p",s)
if(o&&r>0)p.l(0,"less_p",r<s?r:s)
n.B(0,p)
return n},
ld(a){var s=A.Y(A.eX(a.h(0,"batches")),t.P)
B.a.B(s,A.eX(a.h(0,"past")))
return s},
rn(a,b){return new A.bR(A.w2(a,b),t.dj)},
w2(a,b){return function(){var s=a,r=b
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,a0,a1
return function $async$rn(a2,a3,a4){if(a3===1){o.push(a4)
q=p}for(;;)switch(q){case 0:a1=A.le(s,r.h(0,"id"))
if(a1==null){q=1
break}n=A.o(a1.h(0,"advance_p"))
if(n==null)n=0
m=A.o(r.h(0,"amount_p"))
l=A.o(r.h(0,"less_p"))
if(l==null)l=0
k=new A.lm()
q=J.n(r.h(0,"what"),"wage")&&typeof r.h(0,"month")=="string"?3:4
break
case 3:j=A.kI(A.f(r.h(0,"month")))
i=A.eY(s,a1,A.f(r.h(0,"month"))).a
h=A.cb(i[4])
g=A.cb(i[0])
f=i[1]
j=j+": \u0995\u09be\u099c "+h+", \u0985\u09a8\u09c1\u09aa\u09b8\u09cd\u09a5\u09bf\u09a4 "+g+"\u0964 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u09b9\u09af\u09bc "+A.i(k.$1(f==null?0:f))+", \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7 "+A.i(k.$1(i[3]))+", \u09ac\u09be\u0995\u09bf "+A.i(k.$1(i[2]))+"\u0964"
h=A.kI(A.f(r.h(0,"month")))
g=A.cb(i[4])
f=A.cb(i[0])
e=i[1]
i=h+": came "+g+", away "+f+". That makes "+A.i(k.$1(e==null?0:e))+"; paid "+A.i(k.$1(i[3]))+", open "+A.i(k.$1(i[2]))+"."
q=5
return a2.b=$.a?j:i,1
case 5:case 4:if(J.n(r.h(0,"what"),"bonus")){j=A.o(a1.h(0,"bonus_p"))
j=(j==null?0:j)>0}else j=!1
q=j?6:7
break
case 6:j=A.ld(s)
i=A.X(j)
d=A.af(new A.B(j,i.i("t(1)").a(new A.ll(r)),i.i("B<1>")),t.P)
j=d==null
i=j?null:d.h(0,"figures")
t.Y.a(i)
c=A.o(i==null?null:i.h(0,"sold"))
if(c==null)c=0
a0=A.e(a1.h(0,"bonus_p"))
q=!j?8:9
break
case 8:j=c*a0
i="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.u(A.x(c),null)+"\u099f\u09bf \xd7 "+A.N(a0,null,!1)+" = "+A.i(k.$1(j))
j=A.u(A.x(c),null)+" sold \xd7 "+A.N(a0,null,!1)+" = "+A.i(k.$1(j))
q=10
return a2.b=$.a?i:j,1
case 10:case 9:case 7:q=n>0?11:12
break
case 11:j="\u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a8\u09c7\u0993\u09af\u09bc\u09be \u0986\u099b\u09c7 "+A.i(k.$1(n))+"\u0964"
i="Advance still open: "+A.i(k.$1(n))+"."
q=13
return a2.b=$.a?j:i,1
case 13:case 12:q=!J.n(r.h(0,"what"),"advance")&&m!=null&&l>0&&l<=m?14:15
break
case 14:j=m-l
i="\u09b9\u09be\u09a4\u09c7 \u09a6\u09c7\u09ac\u09c7\u09a8 "+A.i(k.$1(j))+"\u0964"
j="You hand over "+A.i(k.$1(j))+"."
q=16
return a2.b=$.a?i:j,1
case 16:case 15:case 1:return 0
case 2:return a2.c=o.at(-1),3}}}},
w1(a,b){var s,r,q,p,o,n,m=null,l=A.eY(a,b,B.a.gC(A.lk(a))),k=A.o(b.h(0,"rate_p")),j=A.o(b.h(0,"advance_p"))
if(j==null)j=0
s=A.rl(a,b).D(0,0,new A.li(a,b),t.S)
r=A.b([],t.s)
q=A.C(b.h(0,"work"))
if(q!=null)r.push(q)
q=k==null
if(!q){if(J.n(b.h(0,"pay"),"day")){p="\u09a6\u09bf\u09a8\u09c7 "+A.N(k,m,!0)
o=A.N(k,m,!0)+" a day"
p=$.a?p:o}else{p="\u09ae\u09be\u09b8\u09c7 "+A.N(k,m,!0)
o=A.N(k,m,!0)+" a month"
p=$.a?p:o}r.push(p)}p=l.a
o=p[4]
if(o>0){o="\u098f \u09ae\u09be\u09b8\u09c7 \u0995\u09be\u099c "+A.cb(o)
n="came "+A.cb(p[4])+" this month"
r.push($.a?o:n)}o=p[0]
if(o>0){o="\u0985\u09a8\u09c1\u09aa\u09b8\u09cd\u09a5\u09bf\u09a4 "+A.cb(o)
p="away "+A.cb(p[0])
r.push($.a?o:p)}if(j>0){p="\u0985\u0997\u09cd\u09b0\u09bf\u09ae "+A.N(j,m,!0)
o="advance "+A.N(j,m,!0)
r.push($.a?p:o)}if(q)q=m
else{q="\u09ac\u09be\u0995\u09bf "+A.N(s,m,!0)
p=A.N(s,m,!0)+" open"
q=$.a?q:p}return new A.dO(r,q)},
w3(a,b){var s,r,q,p,o,n,m,l,k,j=null,i="less_p",h=A.b([],t.gH)
for(s=A.eX(b.h(0,"paid")),r=s.$ti.i("aV<h.E>"),s=new A.aV(s,r),s=new A.k(s,s.gk(0),r.i("k<a4.E>")),q=t.P,p=t.s,r=r.i("a4.E");s.j();){o=s.d
if(o==null)o=r.a(o)
n=A.po(A.i(o.h(0,"what")))
m=A.b([A.M(A.f(o.h(0,"on")))],p)
if(typeof o.h(0,"month")=="string")m.push(A.kI(A.f(o.h(0,"month"))))
l=A.ld(a)
k=A.X(l)
k=A.af(new A.B(l,k.i("t(1)").a(new A.lq(o)),k.i("B<1>")),q)
l=A.C(k==null?j:J.H(k,"name"))
if(l!=null)m.push(l)
l=A.o(o.h(0,i))
if((l==null?0:l)>0){l="\u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a5\u09c7\u0995\u09c7 \u0995\u09be\u099f\u09be "+A.N(A.e(o.h(0,i)),j,!0)
k=A.N(A.e(o.h(0,i)),j,!0)+" off the advance"
m.push($.a?l:k)}h.push(new A.dV(n,B.a.G(m,", "),A.N(A.e(o.h(0,"amount_p")),j,!0)))}return h},
po(a){var s
switch(a){case"wage":s=$.a?"\u09ac\u09c7\u09a4\u09a8":"Wage"
break
case"advance":s=$.a?"\u0985\u0997\u09cd\u09b0\u09bf\u09ae":"Advance"
break
default:s=$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09cb\u09a8\u09be\u09b8":"Bonus for a batch"
break}return s},
hA(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
uB(a,b){var s=new A.hB(a,b),r=s.$1("batches")
r=r==null?null:J.H(r,"unit_id")
if(r==null){r=s.$1("animals")
r=r==null?null:J.H(r,"unit_id")}if(r==null){s=s.$1("units")
s=s==null?null:J.H(s,"id")}else s=r
return s},
uC(a){var s,r,q,p,o,n,m,l=A.f(a.h(0,"today")),k=A.lB(a),j=A.K(t.N,t.z)
for(s=A.hA(a.h(0,"tasks")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
j.l(0,"own:"+A.i(q.h(0,"id")),q.h(0,"for_id"))}s=A.b([],t.fW)
for(r=A.hA(a.h(0,"people")),q=r.$ti,r=new A.k(r,r.gk(0),q.i("k<h.E>")),q=q.i("h.E");r.j();){p=r.d
s.push(new A.hE(p==null?q.a(p):p,j,a,k,l).$0())}j=A.b([],t.dL)
for(B.a.K(s,new A.hF()),r=s.length,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){q=s[o].a
if(q[4]){p=q[1]
n=q[3]
m=q[2]
j.push(new A.e3([q[0],p,m,n]))}}return j},
oR(a,b){var s,r,q,p=A.b([],t.s)
for(s=A.b6(b,0,A.cS(3,"count",t.S),A.X(b).c),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<a4.E>")),r=r.i("a4.E");s.j();){q=s.d
p.push(A.lw(a,q==null?r.a(q):q).b)}s=b.length
if(s>3){s="\u0986\u09b0\u0993 "+A.u(A.x(s-3),null)+"\u099f\u09bf"
r=""+(b.length-3)+" more"
p.push($.a?s:r)}return B.a.G(p,", ")},
lh:function lh(){},
lf:function lf(a){this.a=a},
lj:function lj(a){this.a=a},
lo:function lo(){},
lp:function lp(){},
ln:function ln(){},
lc:function lc(a){this.a=a},
lr:function lr(a,b){this.a=a
this.b=b},
ls:function ls(a){this.a=a},
lm:function lm(){},
ll:function ll(a){this.a=a},
li:function li(a,b){this.a=a
this.b=b},
lq:function lq(a){this.a=a},
hB:function hB(a,b){this.a=a
this.b=b},
hC:function hC(a){this.a=a},
hE:function hE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hG:function hG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hD:function hD(a){this.a=a},
hF:function hF(){},
u(a,b){return(b==null?$.a:b)?A.oG(a,A.aQ("[0-9]",!0),t.A.a(t.k.a(new A.kG())),null):a},
vK(a){var s=A.oG(a,A.aQ("[\u09e6-\u09ef]",!0),t.A.a(t.k.a(new A.kJ())),null),r=A.aQ("[,\\s]",!0),q=A.bU(s,r,"")
s=A.aQ("^\\d{1,15}$",!0)
return s.b.test(q)?A.bb(q):null},
x(a){var s,r,q=""+Math.abs(a),p=q.length
if(p<=3)return(a<0?"\u2212":"")+q
p-=3
s=A.oG(B.e.v(q,0,p),A.aQ("(\\d)(?=(\\d\\d)+$)",!0),t.A.a(t.k.a(new A.kH())),null)
r=a<0?"\u2212":""
return r+s+","+B.e.ah(q,p)},
rf(a,b){A.e(a)
A.pC(b)
return A.u(A.x(a),b)},
U(a,b,c){var s,r,q,p=[1,10,100,1000]
if(!(b>=0&&b<p.length))return A.j(p,b)
s=p[b]
r=Math.abs(a)
q=b===0?"":"."+B.e.ar(B.c.t(B.c.E(r,s)),b,"0")
p=a<0?"\u2212":""
return A.u(p+A.x(B.c.Y(r,s))+q,c)},
N(a,b,c){var s,r,q
A.e(a)
A.fd(c)
A.pC(b)
s=c&&B.c.E(a,100)===0
r=Math.abs(a)
q=s?A.u(A.x(B.c.q(r,100)),b):A.U(r,2,b)
return(a<0?"\u2212":"")+"\u09f3"+q},
a2(a){var s=A.u(A.x(a),null)+" \u09a6\u09bf\u09a8",r=a===1?"1 day":A.u(A.x(a),null)+" days"
return $.a?s:r},
M(a){var s,r,q,p=A.A(a),o=A.pf(p)-1
if(!(o>=0&&o<12))return A.j(B.p,o)
s=B.p[o]
o=A.u(""+A.pe(p),null)
r=s.a
q=s.b
r=$.a?r:q
return o+" "+r},
kI(a){var s,r,q,p=A.bb(B.e.ah(a,5))-1
if(!(p>=0&&p<12))return A.j(B.p,p)
s=B.p[p]
r=B.e.v(a,0,4)
p=s.a
q=s.b
p=$.a?p:q
return p+" "+A.u(r,null)},
av(a,b){var s
switch(B.c.q(A.A(b+"T00:00:00Z").L(A.A(a+"T00:00:00Z")).a,864e8)){case 0:s=$.a?"\u0986\u099c":"Today"
break
case 1:s=$.a?"\u0997\u09a4\u0995\u09be\u09b2":"Yesterday"
break
case-1:s=$.a?"\u0986\u0997\u09be\u09ae\u09c0\u0995\u09be\u09b2":"Tomorrow"
break
default:s=A.M(a)
break}return s},
pj(a){var s,r,q,p,o=A.bb(B.e.v(a,0,2)),n=B.e.ah(a,3)
if(o<4||o>=20)s="\u09b0\u09be\u09a4"
else if(o<6)s="\u09ad\u09cb\u09b0"
else{if(o<12)r="\u09b8\u0995\u09be\u09b2"
else if(o<15)r="\u09a6\u09c1\u09aa\u09c1\u09b0"
else r=o<18?"\u09ac\u09bf\u0995\u09be\u09b2":"\u09b8\u09a8\u09cd\u09a7\u09cd\u09af\u09be"
s=r}q=B.c.E(o,12)
if(q===0)q=12
r=""+q+":"
if($.a)r=s+" "+A.u(r+n,null)
else{p=o<12?"am":"pm"
p=r+n+" "+p
r=p}return r},
rw(a){var s
switch(a){case"bag":s=$.a?"\u09ac\u09b8\u09cd\u09a4\u09be":"bags"
break
case"mon":s=$.a?"\u09ae\u09a3":"maunds"
break
default:s=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
break}return s},
rv(a){var s
switch(a){case"hali":s=$.a?"\u09b9\u09be\u09b2\u09bf":"hali"
break
case"dozen":s=$.a?"\u09a1\u099c\u09a8":"dozen"
break
case"tray":s=$.a?"\u099f\u09cd\u09b0\u09c7":"trays"
break
default:s=$.a?"\u099f\u09bf":"eggs"
break}return s},
a5(a){var s=t.t,r=A.b([A.e(a)],s)
s=A.b([10],s)
s=A.cG(A.D(A.m(r),A.m(s)),2)
r=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
return s+" "+r},
at(a){var s=t.t,r=A.b([A.e(a)],s)
s=A.b([100],s)
s=A.cG(A.D(A.m(r),A.m(s)),1)
r=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return s+" "+r},
dv(a,b){var s=A.U(a,b,!1),r=b===0?"":A.aQ("\\.?0+$",!0)
A.rc(0,0,s.length,"startIndex")
return A.u(A.ta(s,r,"",0),null)},
cG(a,b){var s=b===1?10:100
if(B.c.E(a,s)===0)return A.u(A.x(B.c.Y(a,s)),null)
if(b===2&&B.c.E(a,10)===0)return A.U(B.c.q(a,10),1,null)
return A.U(a,b,null)},
kG:function kG(){},
kJ:function kJ(){},
kH:function kH(){},
cF:function cF(a){this.a=a},
as(a){var s
t.g.a(a)
s=a==null?B.h:a
return J.I(s,t.P)},
lB(e1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7="state",c8="id",c9="placed_on",d0=864e8,d1="batch_id",d2="animal_id",d3="name",d4="unit_id",d5="in_store",d6=t.P,d7=d6.a(e1.h(0,"me")),d8=t.j.a(d7.h(0,"can")),d9=A.f(e1.h(0,"today")),e0=J.Q(d8)
if(!e0.A(d8,"daily"))return A.b([],t.X)
s=d6.a(e1.h(0,"farm")).h(0,"settings")
r=t.f
q=r.b(s)?s:B.i
p=A.as(e1.h(0,"marks"))
o=A.b([],t.X)
if(J.n(d6.a(e1.h(0,"farm")).h(0,"mode"),"easy")){n=t.g.a(q.h(0,"extras"))
m=J.b2(n==null?B.h:n,"weigh")}else m=!0
l=new A.lC(p,d9,o)
for(n=A.as(e1.h(0,"batches")),k=n.$ti,n=new A.k(n,n.gk(0),k.i("k<h.E>")),j=t.N,i=t.z,h=t.ab,g=t.g,f=t.b1,e=d9+"T00:00:00Z",k=k.i("h.E");n.j();){d=n.d
if(d==null)d=k.a(d)
if(!B.V.A(0,d.h(0,c7)))continue
c=A.f(d.h(0,c8))
b=A.rs(d,d9)
if(b.length!==0)l.$4$about$n("missing:"+c,B.a.gC(b),c,b.length)
if(!A.rr(d).A(0,d9)){a=A.C(q.h(0,"time_daily"))
if(a==null)a="07:00"
l.$4$about$time("daily:"+c,d9,c,a)}a=A.C(d6.a(d.h(0,"figures")).h(0,"avg_on"))
if(a==null)a=A.f(d.h(0,c9))
a0=A.o(q.h(0,"weigh_days"))
if(a0==null)a0=7
a1=B.e.v(A.A(a+"T00:00:00Z").I(864e8*a0).H(),0,10)
if(m){if(a1===d9)a=0
else a=a1<d9?-1:1
a=a<=0}else a=!1
if(a)l.$3$about("weigh:"+c,a1,c)
a=A.o(q.h(0,"signal_percent"))
a2=A.w0(d,d9,a==null?15:a)
if(a2!=null){a=A.f(a2.h(0,"on"))
a0=A.aO(j,i)
a0.B(0,a2)
a0.T(0,"on")
l.$4$about$more("signal:"+c,a,c,a0)}a3=r.b(d.h(0,"plan"))?r.a(d.h(0,"plan")):B.i
a4=A.f(d.h(0,c9))
d=A.A(e)
a=a4+"T00:00:00Z"
a0=A.A(a)
a5=B.c.q(d.b-a0.b+1000*(d.a-a0.a),d0)
a0=g.a(a3.h(0,"feed"))
d=A.Y(J.I(a0==null?B.h:a0,r),r)
a0=A.b([],f)
for(a6=d.length,a7=0;a7<d.length;d.length===a6||(0,A.F)(d),++a7)a0.push(new A.ck(A.e(d[a7].h(0,"day")),null))
a6=A.b([],f)
a8=g.a(a3.h(0,"widen"))
a8=J.a3(a8==null?B.h:a8)
while(a8.j())a6.push(new A.ck(A.e(a8.gm()),null))
a8=A.b([],f)
a9=g.a(a3.h(0,"light"))
a9=J.I(a9==null?B.h:a9,r)
b0=a9.$ti
a9=new A.k(a9,a9.gk(0),b0.i("k<h.E>"))
b0=b0.i("h.E")
while(a9.j()){b1=a9.d
if(b1==null)b1=b0.a(b1)
a8.push(new A.ck(A.e(b1.h(0,"day")),A.o(b1.h(0,"min"))))}b2=A.p(["feed_step",a0,"widen",a6,"light",a8],j,h)
for(a0=new A.c4(b2,b2.r,b2.e,A.E(b2).i("c4<1,2>"));a0.j();){a6=a0.d
b3=a6.a
a6=J.pW(a6.b,new A.lD(a5))
b4=A.Y(a6,a6.$ti.i("q.E"))
if(b4.length===0)continue
b5=B.a.aA(b4,new A.lE())
a6=B.e.v(A.A(a).I(864e8*b5.a).H(),0,10)
a8=A.K(j,i)
if(b3==="feed_step")a8.l(0,"what",[B.a.b6(d,new A.lF(b5)).h(0,"stage")])
l.$5$about$more$n(b3+":"+c,a6,c,a8,b5.b)}}for(r=A.as(e1.h(0,"vaccinations")),n=r.$ti,r=new A.k(r,r.gk(0),n.i("k<h.E>")),n=n.i("h.E");r.j();){k=r.d
if(k==null)k=n.a(k)
a1=A.f(k.h(0,"due_on"))
if(J.n(k.h(0,c7),"due")){h=B.e.v(A.A(e).I(1728e8).H(),0,10)
if(a1===h)h=0
else h=a1<h?-1:1
h=h<=0}else h=!1
if(h){h=A.i(k.h(0,c8))
f=k.h(0,d1)
l.$4$about$more("vaccine:"+h,a1,A.C(f==null?k.h(0,d2):f),A.p(["title",k.h(0,d3),"until",k.h(0,"until_on")],j,i))}}for(r=A.as(e1.h(0,"units")),n=r.$ti,r=new A.k(r,r.gk(0),n.i("k<h.E>")),n=n.i("h.E");r.j();){k=r.d
if(k==null)k=n.a(k)
b6=A.C(k.h(0,"rest_until"))
h=!1
if(J.n(k.h(0,c7),"resting"))if(b6!=null){if(b6===d9)h=0
else h=b6<d9?-1:1
h=h<=0}if(h)l.$3$about("rest:"+A.i(k.h(0,c8)),b6,A.f(k.h(0,c8)))}for(r=A.as(e1.h(0,"plans")),n=r.$ti,r=new A.k(r,r.gk(0),n.i("k<h.E>")),n=n.i("h.E");r.j();){k=r.d
if(k==null)k=n.a(k)
b7=A.f(k.h(0,"place_on"))
b8=B.e.v(A.A(b7+"T00:00:00Z").I(-6048e8).H(),0,10)
if(b7===d9)h=0
else h=b7<d9?-1:1
if(h<=0)l.$4$about$n("place:"+A.i(k.h(0,c8)),b7,A.C(k.h(0,d4)),A.e(k.h(0,"birds")))
else{if(b8===d9)h=0
else h=b8<d9?-1:1
if(h<=0){h=A.i(k.h(0,c8))
f=A.C(k.h(0,d4))
k=A.e(k.h(0,"birds"))
l.$5$about$more$n("book:"+h,b8,f,A.p(["on",b7],j,i),k)}}}for(r=A.as(e1.h(0,"hatches")),n=r.$ti,r=new A.k(r,r.gk(0),n.i("k<h.E>")),n=n.i("h.E");r.j();){k=r.d
if(k==null)k=n.a(k)
if(k.h(0,"hatched_on")!=null)continue
h=A.f(k.h(0,"set_on"))
f=A.e(k.h(0,"days"))
b9=B.e.v(A.A(h+"T00:00:00Z").I(864e8*f).H(),0,10)
f=A.f(k.h(0,"set_on"))
h=A.e(k.h(0,"check_day"))
c0=B.e.v(A.A(f+"T00:00:00Z").I(864e8*h).H(),0,10)
if(b9===d9)h=0
else h=b9<d9?-1:1
if(h<=0){h=A.i(k.h(0,c8))
f=A.e(k.h(0,"eggs"))
l.$4$more$n("hatch:"+h,b9,A.p(["title",k.h(0,d3)],j,i),f)}else{if(c0===d9)h=0
else h=c0<d9?-1:1
if(h<=0&&k.h(0,"checked_on")==null){h=A.i(k.h(0,c8))
f=A.e(k.h(0,"eggs"))
l.$4$more$n("candle:"+h,c0,A.p(["title",k.h(0,d3)],j,i),f)}}}r=A.as(e1.h(0,"animals"))
n=r.$ti
c1=new A.B(r,n.i("t(h.E)").a(new A.lG()),n.i("B<h.E>")).gk(0)
if(c1>0)for(a7=0;a7<2;++a7){r={}
n=B.b5[a7]
r.a=null
r.a=n.a
c2=n.b
n=g.a(e1.h(0,"milk"))
n=J.I(n==null?B.h:n,d6)
if(!n.V(n,new A.lH(r,d9))){r=r.a
n=A.C(q.h(0,"time_"+r))
if(n==null)n=c2
l.$4$n$time("milk:"+r,d9,c1,n)}}A.wc(e1,q,l)
A.wb(e1,l)
for(d6=A.as(e1.h(0,"items")),r=d6.$ti,d6=new A.k(d6,d6.gk(0),r.i("k<h.E>")),r=r.i("h.E");d6.j();){n=d6.d
if(n==null)n=r.a(n)
k=A.e(n.h(0,d5))
h=A.o(n.h(0,"use_per_day"))
if(h==null)h=0
if(h>0)c3=B.c.Y(k>0?k:0,h)
else c3=null
if(J.n(n.h(0,"kind"),"feed")&&c3!=null&&c3<=3)l.$4$about$n("feed_low:"+A.i(n.h(0,c8)),d9,A.f(n.h(0,c8)),c3)
else if(n.h(0,"low_qty")!=null&&A.e(n.h(0,d5))<A.e(n.h(0,"low_qty")))l.$4$about$n("stock_low:"+A.i(n.h(0,c8)),d9,A.f(n.h(0,c8)),A.e(n.h(0,d5)))
c4=A.C(n.h(0,"expires_on"))
k=!1
if(c4!=null)if(A.e(n.h(0,d5))>0){k=B.e.v(A.A(e).I(2592e9).H(),0,10)
if(c4===k)k=0
else k=c4<k?-1:1
k=k<=0}if(k){k=A.i(n.h(0,c8))
n=A.f(n.h(0,c8))
h=A.A(c4+"T00:00:00Z")
g=A.A(e)
l.$4$about$n("expires:"+k,c4,n,B.c.q(h.b-g.b+1000*(h.a-g.a),d0))}}for(d6=A.as(e1.h(0,"holds")),r=d6.$ti,d6=new A.k(d6,d6.gk(0),r.i("k<h.E>")),n=t.s,r=r.i("h.E");d6.j();){k=d6.d
if(k==null)k=r.a(k)
h=A.b([],n)
for(a7=0;a7<3;++a7){c5=B.L[a7]
g=c5+"_days"
f=A.o(k.h(0,g))
if((f==null?0:f)>0){f=A.f(k.h(0,"last_dose_on"))
f=A.eo(A.o(k.h(0,g)),f).a===d9
g=f}else g=!1
if(g)h.push(c5)}if(h.length!==0){g=A.i(k.h(0,c8))
f=k.h(0,d1)
l.$4$about$more("hold_ends:"+g,d9,A.C(f==null?k.h(0,d2):f),A.p(["what",h],j,i))}}for(d6=A.as(e1.h(0,"tasks")),r=d6.$ti,d6=new A.k(d6,d6.gk(0),r.i("k<h.E>")),r=r.i("h.E");d6.j();){n=d6.d
if(n==null)n=r.a(n)
if(n.h(0,"for_id")!=null&&!J.n(n.h(0,"for_id"),d7.h(0,c8))&&!e0.A(d8,"accept"))continue
a1=A.f(n.h(0,"due_on"))
c6=A.o(n.h(0,"repeat_days"))
if(c6!=null){if(a1===d9)k=0
else k=a1<d9?-1:1
k=k<0}else k=!1
if(k){k=A.A(e)
h=a1+"T00:00:00Z"
g=A.A(h)
g=B.c.Y(B.c.q(k.b-g.b+1000*(k.a-g.a),d0),c6)
a1=B.e.v(A.A(h).I(864e8*(g*c6)).H(),0,10)}if(a1===d9)k=0
else k=a1<d9?-1:1
if(k<=0){k=A.i(n.h(0,c8))
h=A.C(n.h(0,"time"))
g=n.h(0,d4)
if(g==null)g=n.h(0,d1)
g=A.C(g==null?n.h(0,d2):g)
f=A.K(j,i)
f.l(0,"title",n.h(0,"title"))
n=n.h(0,"group")
if(n!=null)f.l(0,"group",n)
l.$5$about$more$time("own:"+k,a1,g,f,h)}}B.a.K(o,new A.lI(new A.lJ()))
return o},
wb(c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="open",b7="id",b8="party_id",b9="name",c0="on",c1=864e8,c2=A.f(c5.h(0,"today")),c3=t.f,c4=c3.b(c5.h(0,"books"))?c3.a(c5.h(0,"books")):B.i
for(s=t.P,r=t.N,q=t.z,p=t.g,o=0;o<6;++o){n=B.eg[o]
m=p.a(c4.h(0,n.a))
m=J.I(m==null?B.h:m,s)
l=m.$ti
m=new A.k(m,m.gk(0),l.i("k<h.E>"))
l=l.i("h.E")
n=n.b+":"
while(m.j()){k=m.d
if(k==null)k=l.a(k)
j=A.C(k.h(0,"until"))
i=!1
if(J.n(k.h(0,b6),!0))if(j!=null){if(j===c2)i=0
else i=j<c2?-1:1
i=i<=0&&k.h(0,"opened_on")==null}if(i){i=A.i(k.h(0,b7))
h=k.h(0,"batch_id")
if(h==null)h=k.h(0,"animal_id")
if(h==null)h=k.h(0,"unit_id")
if(h==null)h=k.h(0,b8)
h=A.C(h==null?k.h(0,"grant_id"):h)
g=A.K(r,q)
if(k.h(0,b9)!=null)g.l(0,"title",k.h(0,b9))
c6.$4$about$more(n+i,j,h,g)}}}for(n=A.as(c4.h(0,"loan")),m=n.$ti,n=new A.k(n,n.gk(0),m.i("k<h.E>")),m=m.i("h.E"),l=c2+"T00:00:00Z";n.j();){k=n.d
if(k==null)k=m.a(k)
if(!J.n(k.h(0,b6),!0))continue
f=A.e(k.h(0,"paid_p"))+A.e(k.h(0,"interest_p"))
i=p.a(k.h(0,"dues"))
i=J.I(i==null?B.h:i,s)
e=i.av(i)
B.a.K(e,new A.ly())
for(i=e.length,o=0;o<e.length;e.length===i||(0,A.F)(e),++o){d=e[o]
c=A.e(d.h(0,"p"))
b=A.f(d.h(0,c0))
f-=c
if(f>=0)continue
i=B.e.v(A.A(l).I(2592e8).H(),0,10)
if(b===i)i=0
else i=b<i?-1:1
if(i<=0){i=A.i(k.h(0,b7))
k=A.C(k.h(0,b8))
h=-f
h=h<c?h:c
c6.$4$about$n("loan:"+i,b,k,h)}break}}for(p=A.as(c5.h(0,"sensors")),n=p.$ti,p=new A.k(p,p.gk(0),n.i("k<h.E>")),n=n.i("h.E"),m=t.s;p.j();){k=p.d
if(k==null)k=n.a(k)
a=k.h(0,"wrong")
if(typeof a=="string"){a0=c3.b(k.h(0,"last"))?c3.a(k.h(0,"last")):B.i
A:{if("hot"===a||"cold"===a){i=A.o(a0.h(0,"temp_c10"))
break A}if("ammonia"===a){i=A.o(a0.h(0,"ammonia_x10"))
break A}i=b5
break A}c6.$5$about$more$n("sensor:"+A.i(k.h(0,b7)),c2,A.C(k.h(0,"unit_id")),A.p(["title",k.h(0,b9),"what",A.b([a],m)],r,q),i)}}a1=c5.h(0,"around")
a2=c3.b(a1)?a1.h(0,"weather"):b5
a3=s.a(c5.h(0,"farm")).h(0,"settings")
a4=c3.b(a3)?a3:B.i
p=A.as(c3.b(a2)?a2.h(0,"days"):b5)
n=p.$ti
p=new A.k(p,p.gk(0),n.i("k<h.E>"))
n=n.i("h.E")
while(p.j()){k=p.d
if(k==null)k=n.a(k)
b=A.f(k.h(0,c0))
if(b===c2)i=0
else i=b<c2?-1:1
if(i>=0){i=B.e.v(A.A(l).I(c1).H(),0,10)
if(b===i)i=0
else i=b<i?-1:1
i=i>0}else i=!0
if(i)continue
for(k=[new A.al("hot",A.e(k.h(0,"high_c10")),1),new A.al("cold",A.e(k.h(0,"low_c10")),-1)],i=k.length,o=0;o<i;++o){h=k[o]
a5=h.a
a6=h.b
a7=A.o(a4.h(0,a5+"_c10"))
if(a7!=null&&(a6-a7)*h.c>=0)c6.$4$more$n(a5+":"+b,c2,A.p(["on",b],r,q),a6)}}for(p=A.as(c4.h(0,"paper")),n=p.$ti,p=new A.k(p,p.gk(0),n.i("k<h.E>")),n=n.i("h.E");p.j();){k=p.d
if(k==null)k=n.a(k)
j=A.C(k.h(0,"until"))
if(!J.n(k.h(0,b6),!0)||j==null)continue
i=j+"T00:00:00Z"
a8=B.e.v(A.A(i).I(-2592e9).H(),0,10)
if(a8===c2)h=0
else h=a8<c2?-1:1
if(h<=0){h=A.i(k.h(0,b7))
i=A.A(i)
g=A.A(l)
g=B.c.q(i.b-g.b+1000*(i.a-g.a),c1)
c6.$4$more$n("paper:"+h,a8,A.p(["title",k.h(0,b9)],r,q),g)}}p=t.j
n=J.a3(J.b2(p.a(s.a(c5.h(0,"me")).h(0,"can")),"accept")?A.as(c4.h(0,"ill")):B.j)
while(n.j()){l=n.gm()
if(J.n(l.h(0,b6),!0))c6.$3$more("ill:"+A.i(l.h(0,b7)),A.f(l.h(0,c0)),A.p(["title",l.h(0,"who")],r,q))}a9=a4.h(0,"report")
b0=b5
b1=b5
n=!1
if(c3.b(a9)){b2=a9.h(0,"every")
if(b2==null)c3=a9.J("every")
else c3=!0
if(c3)if(typeof b2=="string"){b3=a9.h(0,"day")
if(b3==null)c3=a9.J("day")
else c3=!0
if(c3)if(A.a1(b3)){c3=J.b2(p.a(s.a(c5.h(0,"me")).h(0,"can")),"accept")
b1=b3}else c3=n
else c3=n
b0=b2}else c3=n
else c3=n}else c3=n
if(c3){b4=A.vG(b0,b1,c2)
c6.$3$more("report:"+A.i(b0),b4.a,A.p(["from",b4.b,"to",b4.c],r,q))}c3=A.b([],m)
for(s=A.as(c4.h(0,"safety")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
c3.push(A.f((q==null?r.a(q):q).h(0,c0)))}B.a.an(c3)
if(c3.length!==0){d=A.T(B.a.gac(c3),7)
if(B.e.u(d,c2)<=0)c6.$2("safety:week",d)}},
wc(c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4="animal_id",b5="served_on",b6="state",b7="id",b8=864e8,b9="calved_on",c0=A.f(c6.h(0,"today")),c1=new A.lz(c0),c2=t.N,c3=t.P,c4=A.K(c2,c3),c5=A.K(c2,c2)
for(s=A.as(c6.h(0,"services")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
p=A.f(q.h(0,b4))
o=A.f(q.h(0,b5))
n=c5.h(0,p)
if(n==null)n=""
if(n===o)n=0
else n=n<o?-1:1
if(n<0)c5.l(0,p,o)
if(q.h(0,"ended_on")==null&&B.S.A(0,q.h(0,b6)))c4.l(0,p,q)}for(s=A.as(c6.h(0,"animals")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E"),q=c0+"T00:00:00Z",n=t.z,m=t.g,l=t.s,k=t.f;s.j();){j=s.d
if(j==null)j=r.a(j)
i=A.C(j.h(0,"species"))
h=A.p3(c7,i==null?"cow":i)
g=A.f(j.h(0,b7))
if(J.n(j.h(0,b6),"calf")){f=k.b(j.h(0,"care"))?k.a(j.h(0,"care")):B.i
e=A.C(j.h(0,"born_on"))
j=A.b([],l)
if(f.h(0,"colostrum_min")==null)j.push("colostrum")
if(f.h(0,"navel_on")==null)j.push("navel")
if(e==null)continue
i=A.A(q)
d=e+"T00:00:00Z"
c=A.A(d)
b=B.c.q(i.b-c.b+1000*(i.a-c.a),b8)
a=A.o(c7.h(0,"wean_days"))
if(b<=3&&j.length!==0)c8.$4$about$more("calf:"+g,e,g,A.p(["what",j],c2,n))
if(a!=null&&b>=a)c8.$4$about$n("wean:"+g,B.e.v(A.A(d).I(864e8*a).H(),0,10),g,b)
continue}if(!J.n(j.h(0,"sex"),"f"))continue
a0=c4.h(0,g)
a1=A.C(j.h(0,b9))
if(a0==null){a2=c5.h(0,g)
if(a2==null)a2=""
i=m.a(j.h(0,"events"))
i=J.I(i==null?B.h:i,c3)
d=i.$ti
i=new A.k(i,i.gk(0),d.i("k<h.E>"))
d=d.i("h.E")
while(i.j()){c=i.d
if(c==null)c=d.a(c)
if(J.n(c.h(0,"kind"),"heat")){a3=A.f(c.h(0,"on"))
if(a3===a2)a3=0
else a3=a3<a2?-1:1
a3=a3>0}else a3=!1
if(a3)a2=A.f(c.h(0,"on"))}i=a1==null
if(!i){d=A.A(q)
c=A.A(a1+"T00:00:00Z")
a4=B.c.q(d.b-c.b+1000*(d.a-c.a),b8)>=h.a[4]}else a4=!0
if(a2!==""){i=i?"":a1
if(a2===i)i=0
else i=a2<i?-1:1
i=i>=0&&a4&&h.a[1]!=null}else i=!1
if(i){i=h.a[1]
i.toString
a5=A.oN(i,B.e.v(A.A(q).I(-864e8).H(),0,10),a2)
i=B.e.v(A.A(q).I(b8).H(),0,10)
if(a5===i)i=0
else i=a5<i?-1:1
if(i<=0){if(a5===c0)i=0
else i=a5<c0?-1:1
i=i<0?a5:c0
c8.$4$about$more("heat:"+g,i,g,A.p(["on",a5],c2,n))}}}else{a6=A.f(a0.h(0,b5))
if(!J.n(a0.h(0,b6),"pregnant")){i=h.a
d=i[1]
a7=d==null?null:B.e.v(A.A(a6+"T00:00:00Z").I(864e8*d).H(),0,10)
i=i[0]
a8=i==null?null:B.e.v(A.A(a6+"T00:00:00Z").I(864e8*i).H(),0,10)
if(a8!=null&&c1.$1(a8)){if(J.n(a0.h(0,b6),"waiting")){i=A.i(a0.h(0,b7))
d=A.A(q)
c=A.A(a6+"T00:00:00Z")
c8.$4$about$n("pregnancy:"+i,a8,g,B.c.q(d.b-c.b+1000*(d.a-c.a),b8))}}else{i=!1
if(a7!=null)if(c1.$1(a7)){i=A.A(q)
d=A.A(a7+"T00:00:00Z")
d=B.c.q(i.b-d.b+1000*(i.a-d.a),b8)<=3
i=d}if(i)c8.$3$about("return:"+A.i(a0.h(0,b7)),a7,g)}}else{i=h.a
d=i[3]
if(d!=null){a9=B.e.v(A.A(a6+"T00:00:00Z").I(864e8*d).H(),0,10)
d=a9+"T00:00:00Z"
c=A.A(d)
a3=A.A(q)
b0=B.c.q(c.b-a3.b+1000*(c.a-a3.a),b8)
if(J.n(j.h(0,b6),"milking")&&i[2]!=null){i=i[2]
i.toString
b1=B.e.v(A.A(d).I(864e8*-i).H(),0,10)
if(c1.$1(b1))c8.$4$about$n("dry:"+g,b1,g,b0)}b2=B.e.v(A.A(d).I(-12096e8).H(),0,10)
if(c1.$1(b2))c8.$5$about$more$n("calve:"+A.i(a0.h(0,b7)),b2,g,A.p(["on",a9],c2,n),b0)}}}if(J.n(j.h(0,b6),"milking")){j=m.a(c6.h(0,"milk"))
j=J.I(j==null?B.h:j,c3)
i=A.o(c7.h(0,"signal_percent"))
b3=A.wd(j,g,c0,i==null?15:i)
if(b3!=null)c8.$4$about$n("milk_drop:"+g,c0,g,b3)}}for(c2=A.as(c6.h(0,"calvings")),c3=c2.$ti,c2=new A.k(c2,c2.gk(0),c3.i("k<h.E>")),c3=c3.i("h.E");c2.j();){s=c2.d
if(s==null)s=c3.a(s)
if(J.n(s.h(0,"placenta"),"waiting")){r=A.i(s.h(0,b7))
q=A.f(s.h(0,b9))
n=A.C(s.h(0,"time"))
c8.$4$about$time("placenta:"+r,q,A.f(s.h(0,b4)),n)}}},
wd(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=t.N,h=t.S,g=A.K(i,h),f=A.K(i,h)
for(i=a.$ti,s=new A.k(a,a.gk(0),i.i("k<h.E>")),r=t.f,i=i.i("h.E");s.j();){q=s.d
if(q==null)q=i.a(q)
p=A.f(q.h(0,"on"))
o=r.b(q.h(0,"cows"))?A.o(r.a(q.h(0,"cows")).h(0,b)):j
if(o!=null){if(p===c)q=0
else q=p<c?-1:1
q=q>=0}else q=!0
if(q)continue
q=g.h(0,p)
g.l(0,p,(q==null?0:q)+o)
q=f.h(0,p)
f.l(0,p,(q==null?0:q)+1)}n=A.T(c,-1)
m=new A.ah(f,f.$ti.i("ah<2>")).D(0,0,new A.lA(),h)
if(g.h(0,n)!=null){i=f.h(0,n)
i.toString
i=i<m}else i=!0
if(i)return j
i=g.h(0,n)
i.toString
h=A.b([],t.r)
for(s=n+"T00:00:00Z",l=7;l>0;--l){k=B.e.v(A.A(s).I(864e8*-l).H(),0,10)
r=f.h(0,k)
h.push((r==null?0:r)===m?g.h(0,k):j)}i=A.h5(h,d,i).a
if(i[3]==="low"){i=i[1]
i.toString
h=t.t
i=A.b([-i],h)
h=A.b([10],h)
h=A.D(A.m(i),A.m(h))
i=h}else i=j
return i},
rs(a,b){var s,r,q=A.rr(a),p=A.T(b,-30),o=a.h(0,"counted_from"),n=A.f(o==null?a.h(0,"placed_on"):o)
o=A.b([],t.s)
s=B.e.u(n,p)>0?n:p
for(;;){if(s===b)r=0
else r=s<b?-1:1
if(!(r<0))break
if(!q.A(0,s))o.push(s)
s=B.e.v(A.A(s+"T00:00:00Z").I(864e8).H(),0,10)}return o},
rr(a){var s,r,q,p=A.eG(t.N)
for(s=A.as(a.h(0,"days")),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(J.n(q.h(0,"written"),!0))p.n(0,A.f(q.h(0,"on")))}return p},
lC:function lC(a,b,c){this.a=a
this.b=b
this.c=c},
lD:function lD(a){this.a=a},
lE:function lE(){},
lF:function lF(a){this.a=a},
lG:function lG(){},
lH:function lH(a,b){this.a=a
this.b=b},
lJ:function lJ(){},
lI:function lI(a){this.a=a},
ly:function ly(){},
lz:function lz(a){this.a=a},
lA:function lA(){},
kq:function kq(a){this.a=a
this.b=0},
vz(a){var s=$.pR()
if(s.b.test(a))return A.b([A.vB(a)],t.v)
s=$.ti()
if(s.b.test(a)){if(!B.e.A(a,s))A.ab(A.bB(a.length>10?B.e.v(a,0,10)+"...":a,"alphaNumeric","String does not contain valid ALPHA-NUM character set"))
return A.b([new A.eP(a)],t.v)}s=new A.ct(a)
if(s.V(s,new A.ks()))return A.b([new A.eQ(26),new A.dk(B.B.bH(a))],t.v)
return A.b([new A.dk(B.B.bH(a))],t.v)},
vB(a){var s,r,q,p,o,n,m=$.pR()
if(!m.b.test(a))throw A.z(A.bB(a.length>10?B.e.v(a,0,10)+"...":a,"numberString","string can only contain digits 0-9"))
m=a.length
s=new Uint8Array(m)
for(r=new A.ct(a),q=t.e8,r=new A.k(r,r.gk(0),q.i("k<h.E>")),q=q.i("h.E"),p=0;r.j();p=n){o=r.d
if(o==null)o=q.a(o)
n=p+1
if(!(p<m))return A.j(s,p)
s[p]=o-48}return new A.eR(s)},
ks:function ks(){},
dk:function dk(a){this.b=a},
eR:function eR(a){this.a=a},
eP:function eP(a){this.a=a},
kp:function kp(){},
eQ:function eQ(a){this.a=a},
kt:function kt(a,b){this.a=a
this.b=b},
jJ:function jJ(a,b){this.a=a
this.b=b},
cB:function cB(a,b,c){this.c=a
this.a=b
this.b=c},
pg(a,b){var s,r,q,p,o
for(s=a.a,r=s.length,q=0,p=0;p<s.length;s.length===r||(0,A.F)(s),++p){o=s[p]
q+=4+o.gaq().bd(b)+o.ga4(o)}return q},
ku:function ku(a){this.a=a},
kv(a,b){var s,r,q,p,o,n=a.length,m=0
for(;;){if(!(m<n&&a[m]===0))break;++m}s=n-m
r=s+b
q=new Uint8Array(r)
for(p=0;p<s;++p){o=p+m
if(!(o<n))return A.j(a,o)
o=a[o]
if(!(p<r))return A.j(q,p)
q[p]=o}return new A.eS(q)},
eS:function eS(a){this.a=a},
vy(a,b,c){var s,r,q,p,o,n
A.rc(c,1,40,"minTypeNumber")
s=A.pg(b,1)
r=A.pg(b,10)
q=A.pg(b,27)
for(p=c;p<=40;++p){o=A.ra(p,a)
A:{if(p<10){n=s
break A}if(p<27){n=r
break A}n=q
break A}if(n<=o)return p}throw A.z(new A.jJ(q,A.ra(40,a)))},
wX(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.vC(a,b)
for(s=j.length,r=0,q=0;q<s;++q)r+=j[q].b*8
p=new A.kq(new Uint8Array(32))
for(o=0;o<c.length;++o){n=c[o]
p.Z(n.gaq().c,4)
p.Z(n.gk(n),n.gaq().bd(a))
n.aL(p)}if(p.b+4<=r)p.Z(0,4)
m=8-B.c.E(p.b,8)
if(m<8)p.Z(0,m)
for(l=0;;l=k){if(p.b>=r)break
k=l+1
p.Z((l&1)===0?236:17,8)}return A.wW(p,j)},
wW(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a2.length,c=t.eg,b=A.b4(d,null,!1,c),a=a2.length,a0=A.b4(a,null,!1,c)
for(s=0,r=0,q=0,p=0;c=a2.length,p<c;++p,s=m){c=a2[p]
o=c.b
n=c.a-o
r=Math.max(r,o)
q=Math.max(q,n)
c=a1.a
m=s+o
l=new Uint8Array(c.subarray(s,A.rT(s,m,c.length)))
B.a.l(b,p,l)
B.a.l(a0,p,A.wV(l,n))}for(k=0,j=0;j<c;++j)k+=a2[j].a
i=new Uint8Array(k)
for(h=0,j=0;j<r;++j)for(p=0;p<c;++p){if(!(p<d))return A.j(b,p)
l=b[p]
if(j<l.length){g=h+1
f=l[j]
if(!(h>=0&&h<k))return A.j(i,h)
i[h]=f
h=g}}for(j=0;j<q;++j)for(p=0;p<c;++p){if(!(p<a))return A.j(a0,p)
e=a0[p]
if(j<e.length){g=h+1
d=e[j]
if(!(h>=0&&h<k))return A.j(i,h)
i[h]=d
h=g}}return i},
wV(a,b){var s,r,q,p,o,n=A.x2(b),m=n.a.length-1,l=A.kv(a,m).cC(n),k=new Uint8Array(m)
for(s=l.a,r=s.length,q=0;q<m;++q){p=q+r-m
if(p>=0){if(!(p<r))return A.j(s,p)
o=s[p]}else o=0
if(!(q<m))return A.j(k,q)
k[q]=o}return k},
x2(a){var s,r=t.t,q=A.kv(A.b([1],r),0)
for(s=0;s<a;++s)q=q.cD(A.kv(A.b([1,$.fi()[B.c.E(s,255)]],r),0))
return q},
kr:function kr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
vA(a){var s,r,q,p,o,n,m,l,k,j,i,h=a.c,g=a.a,f=a.b,e=h*h,d=new Uint8Array(e),c=new A.dl(h,g,f,d)
B.k.cs(d,0,e,0)
c.b0(0,0)
s=h-7
c.b0(s,0)
c.b0(0,s)
c.cc()
c.cd()
c.by(0,!0)
if(g>=7)c.bz(!0)
r=new Uint8Array(e)
B.k.aE(r,0,e,d)
s=A.r9(a,0,r)
q=a.e
if(q==null){q=A.wX(g,f,a.d.a)
a.sbY(q)}s.c5(q)
p=new Uint8Array(e)
for(o=17976931348623157e292,n=0,m=null,l=0;l<8;++l){B.k.aE(p,0,e,r)
k=new A.dl(h,g,f,p)
k.bV(l,d)
j=A.xp(k)
if(j<o){if(m==null)m=new Uint8Array(e)
B.k.aE(m,0,e,p)
n=l
o=j}}m.toString
i=A.r9(a,n,m)
i.by(n,!1)
if(i.b>=7)i.bz(!1)
return i},
r9(a,b,c){return new A.dl(a.c,a.a,a.b,c)},
xp(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=a8.a,a7=a8.e
for(s=a6-1,r=a7.length,q=a6-6,p=2*a6,o=3*a6,n=4*a6,m=5*a6,l=6*a6,k=0,j=0,i=0;i<a6;++i){h=i*a6
for(g=i<s,f=i>0,e=i<q,d=0;d<a6;++d){c=h+d
if(!(c<r))return A.j(a7,c)
b=a7[c]
a=b===2
if(a)++j
if(f){a0=c-a6
if(d>0){a1=a0-1
if(!(a1>=0))return A.j(a7,a1)
a1=a7[a1]===b}else a1=!1
a2=a1?1:0
if(!(a0>=0))return A.j(a7,a0)
if(a7[a0]===b)++a2
if(d<s&&a7[a0+1]===b)++a2}else a2=0
a1=d>0
if(a1){a3=c-1
if(!(a3>=0))return A.j(a7,a3)
a3=a7[a3]===b}else a3=!1
if(a3)++a2
a3=d<s
if(a3){a4=c+1
if(!(a4<r))return A.j(a7,a4)
a4=a7[a4]===b}else a4=!1
if(a4)++a2
if(g){a5=c+a6
if(a1){a1=a5-1
if(!(a1<r))return A.j(a7,a1)
a1=a7[a1]===b}else a1=!1
if(a1)++a2
if(!(a5<r))return A.j(a7,a5)
if(a7[a5]===b)++a2
if(a3){a1=a5+1
if(!(a1<r))return A.j(a7,a1)
a1=a7[a1]===b}else a1=!1
if(a1)++a2}if(a2>5)k+=3+a2-5
if(g&&a3){a1=c+1
if(!(a1<r))return A.j(a7,a1)
a3=!1
if(b===a7[a1]){a1=c+a6
if(!(a1<r))return A.j(a7,a1)
if(b===a7[a1]){++a1
if(!(a1<r))return A.j(a7,a1)
a1=b===a7[a1]}else a1=a3}else a1=a3
if(a1)k+=3}if(a){a=!1
if(d<q){a1=c+1
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===1){a1=c+2
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===2){a1=c+3
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===2){a1=c+4
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===2){a1=c+5
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===1){a=c+6
if(!(a<r))return A.j(a7,a)
a=a7[a]===2}}}}}}if(a)k+=40
a=!1
if(e){a1=c+a6
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===1){a1=c+p
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===2){a1=c+o
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===2){a1=c+n
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===2){a1=c+m
if(!(a1<r))return A.j(a7,a1)
if(a7[a1]===1){a=c+l
if(!(a<r))return A.j(a7,a)
a=a7[a]===2}}}}}}if(a)k+=40}}}return k+Math.abs(100*j/a6/a6-50)/5*10},
x7(a){var s
switch(a){case 0:s=new A.oh()
break
case 1:s=new A.oi()
break
case 2:s=new A.oj()
break
case 3:s=new A.ok()
break
case 4:s=new A.ol()
break
case 5:s=new A.om()
break
case 6:s=new A.on()
break
case 7:s=new A.oo()
break
default:s=A.ab(A.bB(a,"maskPattern","Invalid mask pattern"))}return s},
dl:function dl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=d},
oh:function oh(){},
oi:function oi(){},
oj:function oj(){},
ok:function ok(){},
ol:function ol(){},
om:function om(){},
on:function on(){},
oo:function oo(){},
vC(a,b){var s,r,q,p,o,n,m,l=A.rW(a,b),k=l.length,j=k/3|0,i=A.b([],t.fh)
for(s=0;s<j;++s){r=s*3
if(!(r<k))return A.j(l,r)
q=l[r]
p=r+1
if(!(p<k))return A.j(l,p)
o=l[p]
r+=2
if(!(r<k))return A.j(l,r)
n=l[r]
for(m=0;m<q;++m)B.a.n(i,new A.eT(o,n))}return i},
ra(a,b){var s,r,q,p,o=A.rW(a,b),n=o.length,m=n/3|0
for(s=0,r=0;r<m;++r){q=r*3
if(!(q<n))return A.j(o,q)
p=o[q]
q+=2
if(!(q<n))return A.j(o,q)
s+=p*o[q]*8}return s},
rW(a,b){var s
switch(b.a){case 1:s=(a-1)*4
if(!(s>=0&&s<160))return A.j(B.l,s)
s=B.l[s]
break
case 0:s=(a-1)*4+1
if(!(s>=0&&s<160))return A.j(B.l,s)
s=B.l[s]
break
case 3:s=(a-1)*4+2
if(!(s>=0&&s<160))return A.j(B.l,s)
s=B.l[s]
break
case 2:s=(a-1)*4+3
if(!(s>=0&&s<160))return A.j(B.l,s)
s=B.l[s]
break
default:s=null}return s},
eT:function eT(a,b){this.a=a
this.b=b},
ei(){var s=t.Y.a($.G.h(0,"farm"))
s=s==null?null:s.h(0,"settings")
return new A.cF(t.f.b(s)?s:B.i)},
t1(a){return A.p(["icon",a.a,"title",a.b,"under",a.c],t.N,t.z)},
xv(a){var s,r=$.G.h(0,"standards")
A:{if(t.f.b(r)){s=t.c9.a(r.h(0,A.i(a.h(0,"standard_id"))))
break A}s=null
break A}return s},
op(a){var s=a.a
return A.p(["icon",s[0],"title",s[1],"under",s[2],"value",s[3]],t.N,t.z)},
pF(a,b){var s,r,q=t.g.a($.G.h(0,a))
if(q==null)q=B.h
s=t.P
q=J.I(q,s)
r=q.$ti
return A.af(new A.B(q,r.i("t(h.E)").a(new A.og(b)),r.i("B<h.E>")),s)},
rS(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.b([],t.X)
for(s=a.length,r=t.N,q=t.z,p=t.P,o=t.g,n=t.gT,m=0;m<a.length;a.length===s||(0,A.F)(a),++m){l=a[m]
if(l.b4(b)){k=l.au()
j=A.aO(r,q)
j.B(0,k)
k=l.c
if(k==="qty")j.B(0,new A.od(b,l).$0())
if(k==="lines"){k=A.b([],n)
i=o.a(b.h(0,l.a))
i=J.I(i==null?B.h:i,p)
h=i.$ti
i=new A.k(i,i.gk(0),h.i("k<h.E>"))
g=l.Q
h=h.i("h.E")
while(i.j()){f=i.d
k.push(A.rS(g,f==null?h.a(f):f))}j.l(0,"rows",k)}e.push(j)}}return e},
yw(){var s,r=new A.oE()
if(typeof r=="function")A.ab(A.cW("Attempting to rewrap a JS function."))
s=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.wU,r)
s[$.pP()]=r
v.G.farmCore=s},
og:function og(a){this.a=a},
od:function od(a,b){this.a=a
this.b=b},
mp:function mp(){},
mq:function mq(){},
mr:function mr(){},
mM:function mM(){},
mX:function mX(){},
n7:function n7(){},
ni:function ni(){},
nt:function nt(){},
nE:function nE(){},
nP:function nP(){},
o_:function o_(){},
ms:function ms(){},
mD:function mD(){},
mE:function mE(){},
mF:function mF(){},
mG:function mG(){},
mH:function mH(){},
mI:function mI(){},
mJ:function mJ(){},
mK:function mK(){},
mL:function mL(){},
mN:function mN(){},
mO:function mO(){},
mP:function mP(){},
mQ:function mQ(){},
mR:function mR(){},
mS:function mS(){},
mT:function mT(){},
mU:function mU(){},
mV:function mV(){},
mW:function mW(){},
mY:function mY(){},
mZ:function mZ(){},
n_:function n_(){},
n0:function n0(){},
n1:function n1(){},
n2:function n2(){},
n3:function n3(){},
n4:function n4(){},
n5:function n5(){},
n6:function n6(){},
n8:function n8(){},
n9:function n9(){},
na:function na(){},
nb:function nb(){},
nc:function nc(){},
nd:function nd(){},
ne:function ne(){},
nf:function nf(){},
ng:function ng(){},
nh:function nh(){},
nj:function nj(){},
nk:function nk(){},
mo:function mo(a){this.a=a},
nl:function nl(){},
nm:function nm(){},
nn:function nn(){},
no:function no(){},
np:function np(){},
nq:function nq(){},
nr:function nr(){},
ns:function ns(){},
nu:function nu(){},
nv:function nv(){},
nw:function nw(){},
nx:function nx(){},
ny:function ny(){},
nz:function nz(){},
nA:function nA(){},
nB:function nB(){},
nC:function nC(){},
nD:function nD(){},
nF:function nF(){},
nG:function nG(){},
nH:function nH(){},
ob:function ob(){},
nI:function nI(){},
oa:function oa(){},
nJ:function nJ(){},
nK:function nK(){},
nL:function nL(){},
nM:function nM(){},
nN:function nN(){},
nO:function nO(){},
nQ:function nQ(){},
nR:function nR(){},
nS:function nS(){},
nT:function nT(){},
nU:function nU(){},
nV:function nV(){},
nW:function nW(){},
nX:function nX(){},
nY:function nY(){},
nZ:function nZ(){},
o0:function o0(){},
o1:function o1(){},
o2:function o2(){},
o3:function o3(){},
o4:function o4(){},
o5:function o5(){},
o6:function o6(){},
o7:function o7(){},
o8:function o8(){},
o9:function o9(){},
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
oE:function oE(){},
tc(a){return v.mangledGlobalNames[a]},
wU(a,b,c,d){t._.a(a)
A.e(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
xD(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="weightG"
switch(a){case"batchResult":s=A.e(b.h(0,"placed"))
r=A.e(b.h(0,"ageDays"))
q=A.e(b.h(0,"feedG"))
p=A.e(b.h(0,"costP"))
o=A.b([],t.ae)
for(n=J.a3(t.V.a(b.h(0,"sales")));n.j();){m=n.gm()
l=J.Q(m)
k=A.e(l.h(m,"birds"))
j=A.e(l.h(m,e))
o.push(new A.dQ(A.e(l.h(m,"amountP")),k,j))}s=A.u1(r,p,q,s,o).a
return A.p(["birds",s[0],"weightG",s[6],"incomeP",s[4],"profitP",s[5],"fcrX100",s[3],"epef",s[2],"costPerKgP",s[1]],t.N,t.I)
case"keepOneDay":i=t.eq.a(A.cO(A.xU(),b))
return A.p(["gainP",i.b,"advice",i.a],t.N,t.K)
case"breedingDates":i=t.a5.a(A.cO(A.xH(),b))
s=t.N
return A.p(["returnCheck",i.c,"dryOff",i.b,"calving",i.a],s,s)
case"openDays":i=t.bP.a(A.cO(A.xZ(),b))
return A.p(["open",i.b,"lost",i.a],t.N,t.S)
case"serveAt":i=t.gk.a(A.cO(A.y4(),b))
return A.p(["on",i.b,"minute",i.a],t.N,t.K)
case"creditCost":i=t.dX.a(A.cO(A.xJ(),b))
return A.p(["extraP",i.a,"percentX10",i.b,"yearPercent",i.c],t.N,t.I)
case"withdrawal":i=t.fc.a(A.cO(A.y8(),b))
return A.p(["known",i.c,"heldThrough",i.b,"freeFrom",i.a],t.N,t.R)
case"trend":s=A.e(b.h(0,"today"))
s=A.h5(A.dd(t.V.a(b.h(0,"last7")),!0,t.I),A.e(b.h(0,"limitPercent")),s).a
return A.p(["average",s[0],"changeX10",s[1],"signal",s[3],"estimated",s[2]],t.N,t.R)
case"split":return A.uf(A.e(b.h(0,"amountP")),A.dd(t.V.a(b.h(0,"weights")),!0,t.S))
case"aging":s=A.u_(A.of(b.h(0,"lines")),A.f(b.h(0,"today"))).a
return A.p(["leftP",s[0],"to30",s[3],"to60",s[4],"to90",s[5],"over90",s[2],"oldestOn",s[1]],t.N,t.R)
case"matchLines":s=A.qg(A.of(b.h(0,"ours")),A.of(b.h(0,"theirs")),A.e(b.h(0,"within"))).a
return A.p(["pairs",s[3],"onlyOurs",s[1],"onlyTheirs",s[2],"differenceP",s[0]],t.N,t.K)
case"needed":s=A.e(b.h(0,"perDay"))
i=A.qi(A.e(b.h(0,"days")),A.e(b.h(0,"inStore")),A.o(b.h(0,"pack")),s)
return A.p(["total",i.c,"buy",i.a,"packs",i.b],t.N,t.I)
case"cashAhead":s=A.q7(A.e(b.h(0,"cashP")),A.of(b.h(0,"moves"))).a
return A.p(["endP",s[0],"lowP",s[2],"lowOn",s[1],"shortOn",s[3]],t.N,t.R)
case"wear":s=A.e(b.h(0,"priceP"))
r=A.e(b.h(0,"endP"))
q=A.e(b.h(0,"months"))
p=A.f(b.h(0,"boughtOn"))
o=A.f(b.h(0,"on"))
n=q<1
h=(n?1:q)*1461
g=B.c.bG(B.c.q(A.A(o+"T00:00:00Z").L(A.A(p+"T00:00:00Z")).a,864e8)*48,0,h)
r=s-r
p=t.t
o=A.b([r],p)
q=A.b([n?1:q],p)
q=A.D(A.m(o),A.m(q))
r=A.b([r,g],p)
p=A.b([h],p)
return A.p(["monthP",q,"worthP",s-A.D(A.m(r),A.m(p))],t.N,t.S)
case"contractPay":s=A.e(b.h(0,e))
r=A.e(b.h(0,"feeP"))
q=A.o(b.h(0,"fcrX100"))
p=A.o(b.h(0,"deathX10"))
o=A.b([],t.dT)
for(n=J.I(t.j.a(b.h(0,"steps")),t.f),l=n.$ti,n=new A.k(n,n.gk(0),l.i("k<h.E>")),l=l.i("h.E");n.j();){k=n.d
if(k==null)k=l.a(k)
j=A.f(k.h(0,"what"))
f=A.f(k.h(0,"way"))
o.push(new A.cK([A.e(k.h(0,"at")),A.e(k.h(0,"p")),f,j]))}s=A.q8(p,q,r,o,s).a
return A.p(["feeP",s[2],"bonusP",s[0],"cutP",s[1],"totalP",s[3]],t.N,t.S)
case"wage":s=A.f(b.h(0,"pay"))
r=A.e(b.h(0,"rateP"))
q=A.e(b.h(0,"monthDays"))
p=A.e(b.h(0,"countedDays"))
return A.qm(A.e(b.h(0,"absentX2")),p,q,s,A.e(b.h(0,"presentX2")),r)
case"whatIf":s=A.e(b.h(0,"profitP"))
r=A.e(b.h(0,"feedG"))
q=A.e(b.h(0,"feedMoreP"))
p=A.e(b.h(0,e))
i=A.qn(r,q,A.e(b.h(0,"priceMoreP")),s,p)
return A.p(["feedP",i.a,"saleP",i.c,"profitP",i.b],t.N,t.S)
case"milkUnexplained":return A.e(b.h(0,"totalMl"))-A.b_(A.dd(t.V.a(b.h(0,"usedMl")),!0,t.S))}s=$.tw().h(0,a)
s.toString
return A.cO(s,b)},
of(a){var s,r,q,p=A.b([],t.e)
for(s=J.I(t.j.a(a),t.f),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
p.push(new A.bO(A.f(q.h(0,"on")),A.e(q.h(0,"p"))))}return p},
cO(a,b){var s,r,q=A.K(t.fo,t.z)
for(s=b.gP(),s=s.gp(s);s.j();){r=s.gm()
q.l(0,new A.bs(r.a),r.b)}q=A.xy(q)
return A.vt(a,B.h,q)},
qP(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=A.b([],t.X)
for(s=a.$ti,r=new A.k(a,a.gk(0),s.i("k<h.E>")),q=c!=null,s=s.i("h.E"),p=b!=null,o=e+"_days";r.j();){n=r.d
if(n==null)n=s.a(n)
if(!(q&&J.n(n.h(0,"batch_id"),c)))m=p&&J.n(n.h(0,"animal_id"),b)
else m=!0
l=!1
if(m){m=A.f(n.h(0,"starts_on"))
if(m===d)m=0
else m=m<d?-1:1
if(m<=0){m=A.f(n.h(0,"last_dose_on"))
l=A.o(n.h(0,o))
if(l!=null){m=B.e.v(A.A(m+"T00:00:00Z").I(864e8*l).H(),0,10)
if(d===m)m=0
else m=d<m?-1:1
m=m<=0}else m=!0}else m=l}else m=l
if(m)k.push(n)}return k},
jV(a){var s
A:{if("broiler"===a){s=$.a?"\u09ac\u09cd\u09b0\u09af\u09bc\u09b2\u09be\u09b0":"Broiler"
break A}if("sonali"===a){s=$.a?"\u09b8\u09cb\u09a8\u09be\u09b2\u09c0":"Sonali"
break A}if("layer"===a){s=$.a?"\u09b2\u09c7\u09af\u09bc\u09be\u09b0":"Layer"
break A}if("cock"===a){s=$.a?"\u0995\u0995":"Cockerel"
break A}if("duck"===a){s=$.a?"\u09b9\u09be\u0981\u09b8":"Duck"
break A}if("quail"===a){s=$.a?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break A}if("turkey"===a){s=$.a?"\u099f\u09be\u09b0\u09cd\u0995\u09bf":"Turkey"
break A}if("pigeon"===a){s=$.a?"\u0995\u09ac\u09c1\u09a4\u09b0":"Pigeon"
break A}if("dairy"===a||"cow"===a){s=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u0997\u09be\u09ad\u09c0":"Dairy cow"
break A}if("fattening"===a){s=$.a?"\u0997\u09b0\u09c1 \u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Beef fattening"
break A}if("buffalo"===a){s=$.a?"\u09ae\u09b9\u09bf\u09b7":"Buffalo"
break A}if("goat"===a){s=$.a?"\u099b\u09be\u0997\u09b2":"Goat"
break A}if("desk"===a){s=$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u09ac\u09be \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09aa\u09cd\u09af\u09be\u09a8\u09c7\u09b2":"Panel of a dealer or a company"
break A}s=$.a?"\u09ad\u09c7\u09a1\u09bc\u09be":"Sheep"
break A}return s},
p9(a){var s
switch(a){case"cock":s="farm/sonali"
break
case"desk":s="ui/storefront"
break
case"dairy":s="farm/cow"
break
case"fattening":s="farm/bull"
break
default:s="farm/"+a
break}return s},
vH(a){var s,r,q,p,o=t.j.a(t.P.a(a.h(0,"me")).h(0,"can")),n=A.b([],t.s)
for(s=B.f9.gP(),s=s.gp(s),r=J.Q(o);s.j();){q=s.gm()
p=q.a
if(J.fl(q.b,r.gab(o)))n.push(p)}return n},
ph(a){var s,r
switch(a){case"production":s=$.a
r=s?"\u0989\u09ce\u09aa\u09be\u09a6\u09a8":"Production"
r=new A.bh(s?"\u09a6\u09bf\u09a8\u09c7 \u09a6\u09bf\u09a8\u09c7 \u09ae\u09c3\u09a4\u09cd\u09af\u09c1, \u09a1\u09bf\u09ae, \u09a6\u09c1\u09a7 \u0993 \u0996\u09be\u09a6\u09cd\u09af, \u0986\u09b0 \u09aa\u09cd\u09b0\u09a4\u09bf\u099f\u09bf \u09ac\u09cd\u09af\u09be\u099a":"Deaths, eggs, milk and feed by day, and each batch","ui/chart-line-up",r)
s=r
break
case"feed":s=$.a
r=s?"\u0996\u09be\u09a6\u09cd\u09af":"Feed"
r=new A.bh(s?"\u0995\u09c7 \u0995\u09a4 \u0996\u09c7\u09af\u09bc\u09c7\u099b\u09c7, \u0995\u09a4 \u0995\u09c7\u09a8\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7, \u0995\u09a4 \u0986\u099b\u09c7":"What was eaten, bought and is left","farm/feed-sack",r)
s=r
break
case"health":s=$.a
r=s?"\u09b8\u09cd\u09ac\u09be\u09b8\u09cd\u09a5\u09cd\u09af":"Health"
r=new A.bh(s?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1, \u0993\u09b7\u09c1\u09a7, \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7\u09c7\u09b0 \u09a6\u09bf\u09a8 \u0993 \u099f\u09bf\u0995\u09be":"Deaths, medicines, days without sale and vaccines","ui/stethoscope",r)
s=r
break
case"money":s=$.a
r=s?"\u099f\u09be\u0995\u09be":"Money"
r=new A.bh(s?"\u0986\u09af\u09bc, \u0996\u09b0\u099a, \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09ab\u09b2, \u09aa\u09be\u0993\u09a8\u09be \u0993 \u09a6\u09c7\u09a8\u09be":"Income, costs, the result of batches and debts","ui/wallet",r)
s=r
break
case"all":s=$.a
r=s?"\u09b8\u09ac \u09b0\u09bf\u09aa\u09cb\u09b0\u09cd\u099f \u098f\u0995\u09b8\u0999\u09cd\u0997\u09c7":"All reports together"
r=new A.bh(s?"\u0989\u09ce\u09aa\u09be\u09a6\u09a8, \u0996\u09be\u09a6\u09cd\u09af, \u09b8\u09cd\u09ac\u09be\u09b8\u09cd\u09a5\u09cd\u09af \u0993 \u099f\u09be\u0995\u09be \u098f\u0995 \u09ab\u09be\u0987\u09b2\u09c7":"Production, feed, health and money in one file","ui/stack",r)
s=r
break
default:s=$.a
r=s?"\u0985\u09ab\u09bf\u09b8\u09c7\u09b0 \u099c\u09a8\u09cd\u09af \u0995\u09be\u0997\u099c":"Record for the office"
r=new A.bh(s?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09bf\u099a\u09af\u09bc, \u09a8\u09bf\u09ac\u09a8\u09cd\u09a7\u09a8, \u099f\u09bf\u0995\u09be \u0993 \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u0996\u09be\u09a4\u09be, \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7\u09c7\u09b0 \u09a6\u09bf\u09a8":"The farm, its registration, the book of vaccines and medicines, days without sale","ui/file-text",r)
s=r
break}return s},
vG(a,b,c){var s,r,q,p,o,n
if(a==="week"){s=A.T(c,-B.c.E(B.c.q(A.A(c+"T00:00:00Z").L(A.A("2024-01-01T00:00:00Z")).a,864e8)+7-B.c.E(b-1,7),7))
return new A.al(s,A.T(s,-7),A.T(s,-1))}r=B.e.v(c,0,7)
q=""+b
p=r+"-"+B.e.ar(q,2,"0")
o=B.e.v(A.T(r+"-01",-1),0,7)
s=B.e.u(p,c)<=0?p:o+"-"+B.e.ar(q,2,"0")
n=A.T(B.e.v(s,0,7)+"-01",-1)
return new A.al(s,B.e.v(n,0,7)+"-01",n)},
yo(a){var s
if(a>=1){s=$.ej()
if(!(a<256))return A.j(s,a)
s=s[a]}else s=A.ab(A.bB(a,"n","must be >= 1"))
return s},
wY(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0;s<8;++s){r=B.c.ce(1,s)
if(!(s<256))return A.j(n,s)
n[s]=r}for(s=8;s<256;++s){r=n[s-4]
q=n[s-5]
p=n[s-6]
o=n[s-8]
if(!(s<256))return A.j(n,s)
n[s]=r^q^p^o}return n},
wZ(){var s,r,q=new Uint8Array(256)
for(s=0;s<255;++s){r=$.fi()[s]
if(!(r<256))return A.j(q,r)
q[r]=s}return q},
xB(a){var s,r=a<<10>>>0
for(s=r;B.c.ga4(s)>=11;)s=(s^B.c.a1(1335,B.c.ga4(s)-11))>>>0
return((r|s)^21522)>>>0},
xC(a){var s,r=a<<12>>>0
for(s=r;B.c.ga4(s)>=13;)s=(s^B.c.a1(7973,B.c.ga4(s)-13))>>>0
return(r|s)>>>0}},B={}
var w=[A,J,B]
var $={}
A.p7.prototype={}
J.eB.prototype={
W(a,b){return a===b},
gN(a){return A.eN(a)},
t(a){return"Instance of '"+A.eO(a)+"'"},
bM(a,b){throw A.z(A.r1(a,t.c4.a(b)))},
ga5(a){return A.cn(A.pG(this))}}
J.d5.prototype={
t(a){return String(a)},
bS(a,b){return a!==b},
gN(a){return a?519018:218159},
ga5(a){return A.cn(t.y)},
$iaB:1,
$it:1}
J.d6.prototype={
W(a,b){return null==b},
t(a){return"null"},
gN(a){return 0},
$iaB:1}
J.d9.prototype={$iaS:1}
J.bG.prototype={
gN(a){return 0},
t(a){return String(a)}}
J.eL.prototype={}
J.bM.prototype={}
J.bo.prototype={
t(a){var s=a[$.tf()]
if(s==null)s=a[$.pP()]
if(s==null)return this.bQ(a)
return"JavaScript function for "+J.bA(s)},
$ic1:1}
J.cz.prototype={
gN(a){return 0},
t(a){return String(a)}}
J.cA.prototype={
gN(a){return 0},
t(a){return String(a)}}
J.J.prototype={
ap(a,b){return new A.aF(a,A.X(a).i("@<1>").O(b).i("aF<1,2>"))},
n(a,b){A.X(a).c.a(b)
a.$flags&1&&A.R(a,29)
a.push(b)},
T(a,b){var s
a.$flags&1&&A.R(a,"remove",1)
for(s=0;s<a.length;++s)if(J.n(a[s],b)){a.splice(s,1)
return!0}return!1},
bc(a,b){A.X(a).i("t(1)").a(b)
a.$flags&1&&A.R(a,16)
this.c8(a,b,!0)},
c8(a,b,c){var s,r,q,p,o
A.X(a).i("t(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.z(A.ac(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
am(a,b){var s=A.X(a)
return new A.B(a,s.i("t(1)").a(b),s.i("B<1>"))},
B(a,b){var s
A.X(a).i("q<1>").a(b)
a.$flags&1&&A.R(a,"addAll",2)
if(Array.isArray(b)){this.bU(a,b)
return}for(s=J.a3(b);s.j();)a.push(s.gm())},
bU(a,b){var s,r
t.q.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.z(A.ac(a))
for(r=0;r<s;++r)a.push(b[r])},
cm(a){a.$flags&1&&A.R(a,"clear","clear")
a.length=0},
G(a,b){var s,r=A.b4(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.l(r,s,A.i(a[s]))
return r.join(b)},
aJ(a){return this.G(a,"")},
a0(a,b){return A.b6(a,b,null,A.X(a).c)},
aA(a,b){var s,r,q
A.X(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.z(A.ag())
if(0>=s)return A.j(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.z(A.ac(a))}return r},
D(a,b,c,d){var s,r,q
d.a(b)
A.X(a).O(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.z(A.ac(a))}return r},
b6(a,b){var s,r,q
A.X(a).i("t(1)").a(b)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.z(A.ac(a))}throw A.z(A.ag())},
M(a,b){if(!(b>=0&&b<a.length))return A.j(a,b)
return a[b]},
aP(a,b){var s=a.length
if(b>s)throw A.z(A.ai(b,0,s,"start",null))
if(b===s)return A.b([],A.X(a))
return A.b(a.slice(b,s),A.X(a))},
gC(a){if(a.length>0)return a[0]
throw A.z(A.ag())},
gac(a){var s=a.length
if(s>0)return a[s-1]
throw A.z(A.ag())},
V(a,b){var s,r
A.X(a).i("t(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.z(A.ac(a))}return!1},
ak(a,b){var s,r
A.X(a).i("t(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.z(A.ac(a))}return!0},
K(a,b){var s,r,q,p,o,n=A.X(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.R(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.xb()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.X()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.y9(b,2))
if(p>0)this.c9(a,p)},
an(a){return this.K(a,null)},
c9(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
A(a,b){var s
for(s=0;s<a.length;++s)if(J.n(a[s],b))return!0
return!1},
gF(a){return a.length===0},
gR(a){return a.length!==0},
t(a){return A.p5(a,"[","]")},
gp(a){return new J.bY(a,a.length,A.X(a).i("bY<1>"))},
gN(a){return A.eN(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.R(a,"set length","change the length of")
if(b<0)throw A.z(A.ai(b,0,null,"newLength",null))
if(b>a.length)A.X(a).c.a(null)
a.length=b},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.z(A.fg(a,b))
return a[b]},
l(a,b,c){A.e(b)
A.X(a).c.a(c)
a.$flags&2&&A.R(a)
if(!(b>=0&&b<a.length))throw A.z(A.fg(a,b))
a[b]=c},
$iS:1,
$iq:1,
$iw:1}
J.eC.prototype={
cH(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.eO(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.jK.prototype={}
J.bY.prototype={
gm(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.F(q)
throw A.z(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iZ:1}
J.cy.prototype={
u(a,b){var s
A.pD(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gba(b)
if(this.gba(a)===s)return 0
if(this.gba(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gba(a){return a===0?1/a<0:a<0},
aB(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.z(A.b7(""+a+".toInt()"))},
cG(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.z(A.b7(""+a+".round()"))},
bG(a,b,c){if(B.c.u(b,c)>0)throw A.z(A.ff(b))
if(this.u(a,b)<0)return b
if(this.u(a,c)>0)return c
return a},
t(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gN(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
E(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
Y(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bA(a,b)},
q(a,b){return(a|0)===a?a/b|0:this.bA(a,b)},
bA(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.z(A.b7("Result of truncating division is "+A.i(s)+": "+A.i(a)+" ~/ "+b))},
a1(a,b){if(b<0)throw A.z(A.ff(b))
return b>31?0:a<<b>>>0},
ce(a,b){return b>31?0:a<<b>>>0},
ag(a,b){var s
if(b<0)throw A.z(A.ff(b))
if(a>0)s=this.ai(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
a3(a,b){var s
if(a>0)s=this.ai(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
b1(a,b){if(0>b)throw A.z(A.ff(b))
return this.ai(a,b)},
ai(a,b){return b>31?0:a>>>b},
ga5(a){return A.cn(t.H)},
$iaG:1,
$iW:1,
$iaz:1}
J.cx.prototype={
ci(a){return Math.abs(a)},
ga4(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.q(q,4294967296)
s+=32}return s-Math.clz32(q)},
ga5(a){return A.cn(t.S)},
$iaB:1,
$ic:1}
J.d7.prototype={
ga5(a){return A.cn(t.i)},
$iaB:1}
J.bF.prototype={
aH(a,b,c){var s=b.length
if(c>s)throw A.z(A.ai(c,0,s,null,null))
return new A.fb(b,a,c)},
b3(a,b){return this.aH(a,b,0)},
bf(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
v(a,b,c){return a.substring(b,A.eU(b,c,a.length))},
ah(a,b){return this.v(a,b,null)},
aK(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.j(p,0)
if(p.charCodeAt(0)===133){s=J.vd(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.j(p,r)
q=p.charCodeAt(r)===133?J.ve(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
ae(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.z(B.a3)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
ar(a,b,c){var s=b-a.length
if(s<=0)return a
return this.ae(c,s)+a},
b7(a,b){var s=a.indexOf(b,0)
return s},
A(a,b){return A.yy(a,b,0)},
u(a,b){var s
A.f(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
t(a){return a},
gN(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga5(a){return A.cn(t.N)},
gk(a){return a.length},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.z(A.fg(a,b))
return a[b]},
$iaB:1,
$iaG:1,
$ikl:1,
$id:1}
A.bv.prototype={
gp(a){return new A.cX(J.a3(this.ga8()),A.E(this).i("cX<1,2>"))},
gk(a){return J.aa(this.ga8())},
gF(a){return J.fm(this.ga8())},
gR(a){return J.oL(this.ga8())},
a0(a,b){var s=A.E(this)
return A.ep(J.el(this.ga8(),b),s.c,s.y[1])},
M(a,b){return A.E(this).y[1].a(J.ek(this.ga8(),b))},
gC(a){return A.E(this).y[1].a(J.cV(this.ga8()))},
A(a,b){return J.b2(this.ga8(),b)},
t(a){return J.bA(this.ga8())}}
A.cX.prototype={
j(){return this.a.j()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iZ:1}
A.bZ.prototype={
ap(a,b){return A.ep(this.a,A.E(this).c,b)},
ga8(){return this.a}}
A.dC.prototype={$iS:1}
A.dB.prototype={
h(a,b){return this.$ti.y[1].a(J.H(this.a,A.e(b)))},
l(a,b,c){var s=this.$ti
J.pU(this.a,A.e(b),s.c.a(s.y[1].a(c)))},
sk(a,b){J.tD(this.a,b)},
n(a,b){var s=this.$ti
J.fk(this.a,s.c.a(s.y[1].a(b)))},
$iS:1,
$iw:1}
A.aF.prototype={
ap(a,b){return new A.aF(this.a,this.$ti.i("@<1>").O(b).i("aF<1,2>"))},
ga8(){return this.a}}
A.bD.prototype={
af(a,b,c){return new A.bD(this.a,this.$ti.i("@<1,2>").O(b).O(c).i("bD<1,2,3,4>"))},
J(a){return this.a.J(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
l(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.l(0,s.c.a(b),s.y[1].a(c))},
a_(a,b){var s=this.$ti
s.y[2].a(a)
s.i("4()").a(b)
return s.y[3].a(this.a.a_(s.c.a(a),new A.h8(this,b)))},
T(a,b){return this.$ti.i("4?").a(this.a.T(0,b))},
U(a,b){this.a.U(0,new A.h7(this,this.$ti.i("~(3,4)").a(b)))},
gS(){var s=this.$ti
return A.ep(this.a.gS(),s.c,s.y[2])},
gaa(){var s=this.$ti
return A.ep(this.a.gaa(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gF(a){var s=this.a
return s.gF(s)},
gR(a){var s=this.a
return s.gR(s)},
gP(){return this.a.gP().bb(0,new A.h6(this),this.$ti.i("V<3,4>"))}}
A.h8.prototype={
$0(){return this.a.$ti.y[1].a(this.b.$0())},
$S(){return this.a.$ti.i("2()")}}
A.h7.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.h6.prototype={
$1(a){var s=this.a.$ti
s.i("V<1,2>").a(a)
return new A.V(s.y[2].a(a.a),s.y[3].a(a.b),s.i("V<3,4>"))},
$S(){return this.a.$ti.i("V<3,4>(V<1,2>)")}}
A.db.prototype={
t(a){return"LateInitializationError: "+this.a}}
A.ct.prototype={
gk(a){return this.a.length},
h(a,b){var s
A.e(b)
s=this.a
if(!(b>=0&&b<s.length))return A.j(s,b)
return s.charCodeAt(b)}}
A.kL.prototype={}
A.S.prototype={}
A.a4.prototype={
gp(a){var s=this
return new A.k(s,s.gk(s),A.E(s).i("k<a4.E>"))},
gF(a){return this.gk(this)===0},
gC(a){if(this.gk(this)===0)throw A.z(A.ag())
return this.M(0,0)},
A(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.n(r.M(0,s),b))return!0
if(q!==r.gk(r))throw A.z(A.ac(r))}return!1},
G(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.i(p.M(0,0))
if(o!==p.gk(p))throw A.z(A.ac(p))
for(r=s,q=1;q<o;++q){r=r+b+A.i(p.M(0,q))
if(o!==p.gk(p))throw A.z(A.ac(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.i(p.M(0,q))
if(o!==p.gk(p))throw A.z(A.ac(p))}return r.charCodeAt(0)==0?r:r}},
aJ(a){return this.G(0,"")},
am(a,b){return this.bP(0,A.E(this).i("t(a4.E)").a(b))},
bb(a,b,c){var s=A.E(this)
return new A.aT(this,s.O(c).i("1(a4.E)").a(b),s.i("@<a4.E>").O(c).i("aT<1,2>"))},
D(a,b,c,d){var s,r,q,p=this
d.a(b)
A.E(p).O(d).i("1(1,a4.E)").a(c)
s=p.gk(p)
for(r=b,q=0;q<s;++q){r=c.$2(r,p.M(0,q))
if(s!==p.gk(p))throw A.z(A.ac(p))}return r},
a0(a,b){return A.b6(this,b,null,A.E(this).i("a4.E"))},
aD(a){var s,r=this,q=A.qZ(A.E(r).i("a4.E"))
for(s=0;s<r.gk(r);++s)q.n(0,r.M(0,s))
return q}}
A.dt.prototype={
gc0(){var s=J.aa(this.a),r=this.c
if(r==null||r>s)return s
return r},
gcf(){var s=J.aa(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.aa(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
M(a,b){var s=this,r=s.gcf()+b
if(b<0||r>=s.gc0())throw A.z(A.jI(b,s.gk(0),s,"index"))
return J.ek(s.a,r)},
a0(a,b){var s,r,q=this
A.aP(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.d2(q.$ti.i("d2<1>"))
return A.b6(q.a,s,r,q.$ti.c)},
aC(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.Q(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.p6(0,n):J.qS(0,n)}r=A.b4(s,m.M(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.l(r,q,m.M(n,o+q))
if(m.gk(n)<l)throw A.z(A.ac(p))}return r},
av(a){return this.aC(0,!0)}}
A.k.prototype={
gm(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=J.Q(q),o=p.gk(q)
if(r.b!==o)throw A.z(A.ac(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.M(q,s);++r.c
return!0},
$iZ:1}
A.bp.prototype={
gp(a){return new A.de(J.a3(this.a),this.b,A.E(this).i("de<1,2>"))},
gk(a){return J.aa(this.a)},
gF(a){return J.fm(this.a)},
gC(a){return this.b.$1(J.cV(this.a))},
M(a,b){return this.b.$1(J.ek(this.a,b))}}
A.d0.prototype={$iS:1}
A.de.prototype={
j(){var s=this,r=s.b
if(r.j()){s.a=s.c.$1(r.gm())
return!0}s.a=null
return!1},
gm(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iZ:1}
A.aT.prototype={
gk(a){return J.aa(this.a)},
M(a,b){return this.b.$1(J.ek(this.a,b))}}
A.B.prototype={
gp(a){return new A.aL(J.a3(this.a),this.b,this.$ti.i("aL<1>"))}}
A.aL.prototype={
j(){var s,r
for(s=this.a,r=this.b;s.j();)if(r.$1(s.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iZ:1}
A.cd.prototype={
gp(a){var s=this.a
return new A.ce(s.gp(s),this.b,A.E(this).i("ce<1>"))}}
A.d1.prototype={
gk(a){var s=this.a,r=s.gk(s)
s=this.b
if(r>s)return s
return r},
$iS:1}
A.ce.prototype={
j(){if(--this.b>=0)return this.a.j()
this.b=-1
return!1},
gm(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gm()},
$iZ:1}
A.br.prototype={
a0(a,b){A.cq(b,"count",t.S)
A.aP(b,"count")
return new A.br(this.a,this.b+b,A.E(this).i("br<1>"))},
gp(a){var s=this.a
return new A.dq(s.gp(s),this.b,A.E(this).i("dq<1>"))}}
A.cv.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
a0(a,b){A.cq(b,"count",t.S)
A.aP(b,"count")
return new A.cv(this.a,this.b+b,this.$ti)},
$iS:1}
A.dq.prototype={
j(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.j()
this.b=0
return s.j()},
gm(){return this.a.gm()},
$iZ:1}
A.d2.prototype={
gp(a){return B.X},
gF(a){return!0},
gk(a){return 0},
gC(a){throw A.z(A.ag())},
M(a,b){throw A.z(A.ai(b,0,0,"index",null))},
A(a,b){return!1},
a0(a,b){A.aP(b,"count")
return this}}
A.d3.prototype={
j(){return!1},
gm(){throw A.z(A.ag())},
$iZ:1}
A.dx.prototype={
gp(a){return new A.dy(J.a3(this.a),this.$ti.i("dy<1>"))}}
A.dy.prototype={
j(){var s,r
for(s=this.a,r=this.$ti.c;s.j();)if(r.b(s.gm()))return!0
return!1},
gm(){return this.$ti.c.a(this.a.gm())},
$iZ:1}
A.aU.prototype={
gaY(){var s,r
for(s=J.a3(this.a);s.j();){r=s.gm()
if(r!=null)return r}return null},
gF(a){return this.gaY()==null},
gR(a){return this.gaY()!=null},
gC(a){var s=this.gaY()
return s==null?A.ab(A.ag()):s},
gp(a){return new A.di(J.a3(this.a),this.$ti.i("di<1>"))}}
A.di.prototype={
j(){var s,r
this.b=null
for(s=this.a;s.j();){r=s.gm()
if(r!=null){this.b=r
return!0}}return!1},
gm(){var s=this.b
return s==null?A.ab(A.ag()):s},
$iZ:1}
A.c2.prototype={
gk(a){return J.aa(this.a)},
gF(a){return J.fm(this.a)},
gR(a){return J.oL(this.a)},
gC(a){return new A.y(this.b,J.cV(this.a))},
M(a,b){return new A.y(b+this.b,J.ek(this.a,b))},
A(a,b){var s,r,q,p=null,o=null,n=!1
if(t.G.b(b)){s=b.a
if(A.a1(s)){A.e(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.a7()
n=J.el(this.a,p-this.b)
q=n.gp(n)
return q.j()&&J.n(q.gm(),o)}return!1},
a0(a,b){A.cq(b,"count",t.S)
A.aP(b,"count")
return new A.c2(J.el(this.a,b),b+this.b,A.E(this).i("c2<1>"))},
gp(a){return new A.aI(J.a3(this.a),this.b,A.E(this).i("aI<1>"))}}
A.cu.prototype={
A(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.G.b(b)){s=b.a
if(A.a1(s)){A.e(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.a7()
q=o-this.b
m=this.a
p=J.Q(m)
return q<p.gk(m)&&J.n(p.M(m,q),n)}return!1},
a0(a,b){A.cq(b,"count",t.S)
A.aP(b,"count")
return new A.cu(J.el(this.a,b),this.b+b,this.$ti)},
$iS:1}
A.aI.prototype={
j(){if(++this.c>=0&&this.a.j())return!0
this.c=-2
return!1},
gm(){var s=this.c
return s>=0?new A.y(this.b+s,this.a.gm()):A.ab(A.ag())},
$iZ:1}
A.bl.prototype={
sk(a,b){throw A.z(A.b7("Cannot change the length of a fixed-length list"))},
n(a,b){A.aE(a).i("bl.E").a(b)
throw A.z(A.b7("Cannot add to a fixed-length list"))}}
A.bN.prototype={
l(a,b,c){A.e(b)
A.E(this).i("bN.E").a(c)
throw A.z(A.b7("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.z(A.b7("Cannot change the length of an unmodifiable list"))},
n(a,b){A.E(this).i("bN.E").a(b)
throw A.z(A.b7("Cannot add to an unmodifiable list"))}}
A.cH.prototype={}
A.aV.prototype={
gk(a){return J.aa(this.a)},
M(a,b){var s=this.a,r=J.Q(s)
return r.M(s,r.gk(s)-1-b)}}
A.bs.prototype={
gN(a){var s=this._hashCode
if(s!=null)return s
s=664597*B.e.gN(this.a)&536870911
this._hashCode=s
return s},
t(a){return'Symbol("'+A.w9(this)+'")'},
W(a,b){if(b==null)return!1
return b instanceof A.bs&&this.a===b.a},
$icD:1}
A.eh.prototype={}
A.y.prototype={$r:"+(1,2)",$s:1}
A.bw.prototype={$r:"+about,title(1,2)",$s:2}
A.dJ.prototype={$r:"+advice,gainP(1,2)",$s:3}
A.dK.prototype={$r:"+books,shelf(1,2)",$s:4}
A.dL.prototype={$r:"+day,grams(1,2)",$s:5}
A.ck.prototype={$r:"+day,min(1,2)",$s:6}
A.dM.prototype={$r:"+lost,open(1,2)",$s:7}
A.dN.prototype={$r:"+minute,on(1,2)",$s:8}
A.bO.prototype={$r:"+on,p(1,2)",$s:10}
A.bx.prototype={$r:"+places,unit(1,2)",$s:11}
A.bP.prototype={$r:"+stop,words(1,2)",$s:12}
A.dO.prototype={$r:"+under,value(1,2)",$s:13}
A.cI.prototype={$r:"+value,what(1,2)",$s:14}
A.dP.prototype={$r:"+x,y(1,2)",$s:15}
A.al.prototype={$r:"+(1,2,3)",$s:16}
A.bh.prototype={$r:"+about,icon,title(1,2,3)",$s:17}
A.dQ.prototype={$r:"+amountP,birds,weightG(1,2,3)",$s:18}
A.dR.prototype={$r:"+buy,packs,total(1,2,3)",$s:19}
A.dS.prototype={$r:"+calving,dryOff,returnCheck(1,2,3)",$s:20}
A.dT.prototype={$r:"+extraP,percentX10,yearPercent(1,2,3)",$s:21}
A.dU.prototype={$r:"+feedP,profitP,saleP(1,2,3)",$s:22}
A.cJ.prototype={$r:"+freeFrom,heldThrough,known(1,2,3)",$s:23}
A.bQ.prototype={$r:"+from,to,words(1,2,3)",$s:24}
A.v.prototype={$r:"+icon,title,under(1,2,3)",$s:25}
A.ax.prototype={$r:"+icon,value,words(1,2,3)",$s:26}
A.dV.prototype={$r:"+title,under,value(1,2,3)",$s:27}
A.aM.prototype={$r:"+(1,2,3,4)",$s:28}
A.a0.prototype={$r:"+about,icon,title,type(1,2,3,4)",$s:29}
A.cK.prototype={$r:"+at,p,way,what(1,2,3,4)",$s:30}
A.cL.prototype={$r:"+average,changeX10,estimated,signal(1,2,3,4)",$s:31}
A.dW.prototype={$r:"+bonusP,cutP,feeP,totalP(1,2,3,4)",$s:32}
A.dX.prototype={$r:"+day,key,time,title(1,2,3,4)",$s:33}
A.dY.prototype={$r:"+differenceP,onlyOurs,onlyTheirs,pairs(1,2,3,4)",$s:35}
A.dZ.prototype={$r:"+differenceP,onlyOurs,onlyTheirs,same(1,2,3,4)",$s:36}
A.e_.prototype={$r:"+difference,name,ours,theirs(1,2,3,4)",$s:34}
A.e0.prototype={$r:"+endP,lowOn,lowP,shortOn(1,2,3,4)",$s:37}
A.e1.prototype={$r:"+given,icon,type,words(1,2,3,4)",$s:38}
A.e2.prototype={$r:"+holds,id,mostX10,priceP(1,2,3,4)",$s:39}
A.by.prototype={$r:"+icon,title,under,value(1,2,3,4)",$s:40}
A.e3.prototype={$r:"+late,name,open,under(1,2,3,4)",$s:41}
A.e4.prototype={$r:"+absentX2,earnedP,leftP,paidP,presentX2(1,2,3,4,5)",$s:42}
A.e5.prototype={$r:"+check,cycle,dry,gestation,wait(1,2,3,4,5)",$s:43}
A.e6.prototype={$r:"+day,fcrX100,grams,noLossP,weighed(1,2,3,4,5)",$s:44}
A.cM.prototype={$r:"+fails,grams,holds,kgP,unknown(1,2,3,4,5)",$s:45}
A.e7.prototype={$r:"+late,name,open,under,work(1,2,3,4,5)",$s:46}
A.e8.prototype={$r:"+leftP,oldestOn,over90,to30,to60,to90(1,2,3,4,5,6)",$s:47}
A.e9.prototype={$r:"+birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG(1,2,3,4,5,6,7)",$s:48}
A.cZ.prototype={}
A.cY.prototype={
af(a,b,c){var s=A.E(this)
return A.r_(this,s.c,s.y[1],b,c)},
gF(a){return this.gk(this)===0},
gR(a){return this.gk(this)!==0},
t(a){return A.pb(this)},
l(a,b,c){var s=A.E(this)
s.c.a(b)
s.y[1].a(c)
A.oQ()},
a_(a,b){var s=A.E(this)
s.c.a(a)
s.i("2()").a(b)
A.oQ()},
T(a,b){A.oQ()},
gP(){return new A.bR(this.cr(),A.E(this).i("bR<V<1,2>>"))},
cr(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gP(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gS(),o=o.gp(o),n=A.E(s),m=n.y[1],n=n.i("V<1,2>")
case 2:if(!o.j()){r=3
break}l=o.gm()
k=s.h(0,l)
r=4
return a.b=new A.V(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$ir:1}
A.ae.prototype={
gk(a){return this.b.length},
gbr(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
J(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.J(b))return null
return this.b[this.a[b]]},
U(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.gbr()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gS(){return new A.cg(this.gbr(),this.$ti.i("cg<1>"))},
gaa(){return new A.cg(this.b,this.$ti.i("cg<2>"))}}
A.cg.prototype={
gk(a){return this.a.length},
gF(a){return 0===this.a.length},
gR(a){return 0!==this.a.length},
gp(a){var s=this.a
return new A.ch(s,s.length,this.$ti.i("ch<1>"))}}
A.ch.prototype={
gm(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iZ:1}
A.d_.prototype={
n(a,b){A.E(this).c.a(b)
A.uv()}}
A.ap.prototype={
gk(a){return this.b},
gF(a){return this.b===0},
gR(a){return this.b!==0},
gp(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.ch(s,s.length,r.$ti.i("ch<1>"))},
A(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
aD(a){return A.pa(this,this.$ti.c)}}
A.eD.prototype={
gcB(){var s=this.a
if(s instanceof A.bs)return s
return this.a=new A.bs(A.f(s))},
gcF(){var s,r,q,p,o,n=this
if(n.c===1)return B.h
s=n.d
r=J.Q(s)
q=r.gk(s)-J.aa(n.e)-n.f
if(q===0)return B.h
p=[]
for(o=0;o<q;++o)p.push(r.h(s,o))
p.$flags=3
return p},
gcE(){var s,r,q,p,o,n,m,l,k=this
if(k.c!==0)return B.N
s=k.e
r=J.Q(s)
q=r.gk(s)
p=k.d
o=J.Q(p)
n=o.gk(p)-q-k.f
if(q===0)return B.N
m=new A.aN(t.aa)
for(l=0;l<q;++l)m.l(0,new A.bs(A.f(r.h(s,l))),o.h(p,n+l))
return new A.cZ(m,t.gF)},
$iqR:1}
A.ko.prototype={
$2(a,b){var s
A.f(a)
s=this.a
s.b=s.b+"$"+a
B.a.n(this.b,a)
B.a.n(this.c,b);++s.a},
$S:115}
A.dp.prototype={}
A.lK.prototype={
a9(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.dj.prototype={
t(a){return"Null check operator used on a null value"}}
A.eE.prototype={
t(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.f2.prototype={
t(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.kj.prototype={
t(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bE.prototype={
t(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.td(r==null?"unknown":r)+"'"},
$ic1:1,
gcK(){return this},
$C:"$1",
$R:1,
$D:null}
A.eq.prototype={$C:"$0",$R:0}
A.er.prototype={$C:"$2",$R:2}
A.f0.prototype={}
A.f_.prototype={
t(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.td(s)+"'"}}
A.cs.prototype={
W(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cs))return!1
return this.$_target===b.$_target&&this.a===b.a},
gN(a){return(A.t6(this.a)^A.eN(this.$_target))>>>0},
t(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.eO(this.a)+"'")}}
A.eW.prototype={
t(a){return"RuntimeError: "+this.a}}
A.mi.prototype={}
A.aN.prototype={
gk(a){return this.a},
gF(a){return this.a===0},
gR(a){return this.a!==0},
gS(){return new A.ad(this,A.E(this).i("ad<1>"))},
gaa(){return new A.ah(this,A.E(this).i("ah<2>"))},
gP(){return new A.a7(this,A.E(this).i("a7<1,2>"))},
J(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.cu(a)},
cu(a){var s=this.d
if(s==null)return!1
return this.aI(this.bq(s,a),a)>=0},
B(a,b){A.E(this).i("r<1,2>").a(b).U(0,new A.jL(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.cv(b)},
cv(a){var s,r,q=this.d
if(q==null)return null
s=this.bq(q,a)
r=this.aI(s,a)
if(r<0)return null
return s[r].b},
l(a,b,c){var s,r,q=this,p=A.E(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bh(s==null?q.b=q.aZ():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bh(r==null?q.c=q.aZ():r,b,c)}else q.cz(b,c)},
cz(a,b){var s,r,q,p,o=this,n=A.E(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aZ()
r=o.b8(a)
q=s[r]
if(q==null)s[r]=[o.b_(a,b)]
else{p=o.aI(q,a)
if(p>=0)q[p].b=b
else q.push(o.b_(a,b))}},
a_(a,b){var s,r,q=this,p=A.E(q)
p.c.a(a)
p.i("2()").a(b)
if(q.J(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.l(0,a,r)
return r},
T(a,b){var s=this
if(typeof b=="string")return s.bx(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.bx(s.c,b)
else return s.cw(b)},
cw(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.b8(a)
r=n[s]
q=o.aI(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.bC(p)
if(r.length===0)delete n[s]
return p.b},
U(a,b){var s,r,q=this
A.E(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.z(A.ac(q))
s=s.c}},
bh(a,b,c){var s,r=A.E(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.b_(b,c)
else s.b=c},
bx(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.bC(s)
delete a[b]
return s.b},
bs(){this.r=this.r+1&1073741823},
b_(a,b){var s=this,r=A.E(s),q=new A.jW(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bs()
return q},
bC(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bs()},
b8(a){return J.bc(a)&1073741823},
bq(a,b){return a[this.b8(b)]},
aI(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.n(a[r].a,b))return r
return-1},
t(a){return A.pb(this)},
aZ(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iqX:1}
A.jL.prototype={
$2(a,b){var s=this.a,r=A.E(s)
s.l(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.E(this.a).i("~(1,2)")}}
A.jW.prototype={}
A.ad.prototype={
gk(a){return this.a.a},
gF(a){return this.a.a===0},
gp(a){var s=this.a
return new A.dc(s,s.r,s.e,this.$ti.i("dc<1>"))},
A(a,b){return this.a.J(b)}}
A.dc.prototype={
gm(){return this.d},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.z(A.ac(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iZ:1}
A.ah.prototype={
gk(a){return this.a.a},
gF(a){return this.a.a===0},
gp(a){var s=this.a
return new A.c5(s,s.r,s.e,this.$ti.i("c5<1>"))}}
A.c5.prototype={
gm(){return this.d},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.z(A.ac(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iZ:1}
A.a7.prototype={
gk(a){return this.a.a},
gF(a){return this.a.a===0},
gp(a){var s=this.a
return new A.c4(s,s.r,s.e,this.$ti.i("c4<1,2>"))}}
A.c4.prototype={
gm(){var s=this.d
s.toString
return s},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.z(A.ac(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.V(s.a,s.b,r.$ti.i("V<1,2>"))
r.c=s.c
return!0}},
$iZ:1}
A.oA.prototype={
$1(a){return this.a(a)},
$S:40}
A.oB.prototype={
$2(a,b){return this.a(a,b)},
$S:105}
A.oC.prototype={
$1(a){return this.a(A.f(a))},
$S:51}
A.P.prototype={
t(a){return this.bB(!1)},
bB(a){var s,r,q,p,o,n=this.c2(),m=this.aG(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.j(m,q)
o=m[q]
l=a?l+A.r8(o):l+A.i(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
c2(){var s,r=this.$s
while($.mh.length<=r)B.a.n($.mh,null)
s=$.mh[r]
if(s==null){s=this.bW()
B.a.l($.mh,r,s)}return s},
bW(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.b(new Array(l),t.e3)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.l(k,q,r[s])}}k=A.dd(k,!1,t.K)
k.$flags=3
return k}}
A.au.prototype={
aG(){return[this.a,this.b]},
W(a,b){if(b==null)return!1
return b instanceof A.au&&this.$s===b.$s&&J.n(this.a,b.a)&&J.n(this.b,b.b)},
gN(a){return A.kk(this.$s,this.a,this.b,B.m)}}
A.aC.prototype={
aG(){return[this.a,this.b,this.c]},
W(a,b){var s=this
if(b==null)return!1
return b instanceof A.aC&&s.$s===b.$s&&J.n(s.a,b.a)&&J.n(s.b,b.b)&&J.n(s.c,b.c)},
gN(a){var s=this
return A.kk(s.$s,s.a,s.b,s.c)}}
A.a9.prototype={
aG(){return this.a},
W(a,b){if(b==null)return!1
return b instanceof A.a9&&this.$s===b.$s&&A.wG(this.a,b.a)},
gN(a){return A.kk(this.$s,A.vn(this.a),B.m,B.m)}}
A.c3.prototype={
t(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbt(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.qU(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
ct(a){var s=this.b.exec(a)
if(s==null)return null
return new A.dG(s)},
aH(a,b,c){var s=b.length
if(c>s)throw A.z(A.ai(c,0,s,null,null))
return new A.f3(this,b,c)},
b3(a,b){return this.aH(0,b,0)},
bp(a,b){var s,r=this.gbt()
if(r==null)r=A.oc(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.dG(s)},
$ikl:1,
$ivD:1}
A.dG.prototype={
gaO(){return this.b.index},
gaz(){var s=this.b
return s.index+s[0].length},
h(a,b){var s
A.e(b)
s=this.b
if(!(b<s.length))return A.j(s,b)
return s[b]},
$ibf:1,
$idn:1}
A.f3.prototype={
gp(a){return new A.dz(this.a,this.b,this.c)}}
A.dz.prototype={
gm(){var s=this.d
return s==null?t.cz.a(s):s},
j(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.bp(l,s)
if(p!=null){m.d=p
o=p.gaz()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.j(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.j(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iZ:1}
A.ds.prototype={
gaz(){return this.a+this.c.length},
h(a,b){A.e(b)
if(b!==0)throw A.z(A.rb(b,null))
return this.c},
$ibf:1,
gaO(){return this.a}}
A.fb.prototype={
gp(a){return new A.fc(this.a,this.b,this.c)},
gC(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.ds(r,s)
throw A.z(A.ag())}}
A.fc.prototype={
j(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.ds(s,o)
q.c=r===q.c?r+1:r
return!0},
gm(){var s=this.d
s.toString
return s},
$iZ:1}
A.m8.prototype={
a2(){var s=this.b
if(s===this)throw A.z(new A.db("Field '"+this.a+"' has not been initialized."))
return s}}
A.c7.prototype={
ga5(a){return B.i0},
ck(a,b,c){var s=new DataView(a,b)
return s},
bE(a){return this.ck(a,0,null)},
$iaB:1,
$ic7:1}
A.dg.prototype={
gcl(a){if(((a.$flags|0)&2)!==0)return new A.ml(a.buffer)
else return a.buffer},
c4(a,b,c,d){var s=A.ai(b,0,c,d,null)
throw A.z(s)},
bi(a,b,c,d){if(b>>>0!==b||b>c)this.c4(a,b,c,d)}}
A.ml.prototype={
bE(a){var s=A.vl(this.a,0,null)
s.$flags=3
return s}}
A.eH.prototype={
ga5(a){return B.i1},
$iaB:1}
A.bq.prototype={
gk(a){return a.length},
$id8:1}
A.bI.prototype={
l(a,b,c){A.e(b)
A.e(c)
a.$flags&2&&A.R(a)
A.pE(b,a,a.length)
a[b]=c},
aN(a,b,c,d,e){var s,r,q,p
t.hb.a(d)
a.$flags&2&&A.R(a,5)
if(t.bc.b(d)){s=a.length
this.bi(a,b,s,"start")
this.bi(a,c,s,"end")
if(b>c)A.ab(A.ai(b,0,c,null,null))
r=c-b
q=d.length
if(q-e<r)A.ab(A.eZ("Not enough elements"))
p=e!==0||q!==r?d.subarray(e,e+r):d
a.set(p,b)
return}this.bR(a,b,c,d,e)},
aE(a,b,c,d){return this.aN(a,b,c,d,0)},
$iS:1,
$iq:1,
$iw:1}
A.eI.prototype={
ga5(a){return B.i3},
h(a,b){A.e(b)
A.pE(b,a,a.length)
return a[b]},
$iaB:1,
$ips:1}
A.dh.prototype={
ga5(a){return B.i4},
gk(a){return a.length},
h(a,b){A.e(b)
A.pE(b,a,a.length)
return a[b]},
bg(a,b,c){return new Uint8Array(a.subarray(b,A.rT(b,c,a.length)))},
aP(a,b){return this.bg(a,b,null)},
$iaB:1,
$ipt:1}
A.dH.prototype={}
A.dI.prototype={}
A.b5.prototype={
i(a){return A.ef(v.typeUniverse,this,a)},
O(a){return A.rO(v.typeUniverse,this,a)}}
A.f8.prototype={}
A.mj.prototype={
t(a){return A.aX(this.a,null)}}
A.f7.prototype={
t(a){return this.a}}
A.eb.prototype={}
A.cl.prototype={
gm(){var s=this.b
return s==null?this.$ti.c.a(s):s},
ca(a,b){var s,r,q
a=A.e(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
j(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.j()){o.b=s.gm()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.ca(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.rI
return!1}if(0>=p.length)return A.j(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.rI
throw n
return!1}if(0>=p.length)return A.j(p,-1)
o.a=p.pop()
m=1
continue}throw A.z(A.eZ("sync*"))}return!1},
cN(a){var s,r,q=this
if(a instanceof A.bR){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.n(r,q.a)
q.a=s
return 2}else{q.d=J.a3(a)
return 2}},
$iZ:1}
A.bR.prototype={
gp(a){return new A.cl(this.a(),this.$ti.i("cl<1>"))}}
A.b8.prototype={
bu(){return new A.b8(A.E(this).i("b8<1>"))},
gp(a){var s=this,r=new A.ci(s,s.r,A.E(s).i("ci<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gF(a){return this.a===0},
gR(a){return this.a!==0},
A(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.l.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.l.a(r[b])!=null}else return this.bX(b)},
bX(a){var s=this.d
if(s==null)return!1
return this.aX(s[this.aT(a)],a)>=0},
gC(a){var s=this.e
if(s==null)throw A.z(A.eZ("No elements"))
return A.E(this).c.a(s.a)},
n(a,b){var s,r,q=this
A.E(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bj(s==null?q.b=A.pz():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bj(r==null?q.c=A.pz():r,b)}else return q.bT(b)},
bT(a){var s,r,q,p=this
A.E(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.pz()
r=p.aT(a)
q=s[r]
if(q==null)s[r]=[p.aS(a)]
else{if(p.aX(q,a)>=0)return!1
q.push(p.aS(a))}return!0},
T(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.bl(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.bl(s.c,b)
else return s.c7(b)},
c7(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.aT(a)
r=n[s]
q=o.aX(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.bm(p)
return!0},
bj(a,b){A.E(this).c.a(b)
if(t.l.a(a[b])!=null)return!1
a[b]=this.aS(b)
return!0},
bl(a,b){var s
if(a==null)return!1
s=t.l.a(a[b])
if(s==null)return!1
this.bm(s)
delete a[b]
return!0},
bk(){this.r=this.r+1&1073741823},
aS(a){var s,r=this,q=new A.fa(A.E(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bk()
return q},
bm(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bk()},
aT(a){return J.bc(a)&1073741823},
aX(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.n(a[r].a,b))return r
return-1},
$iqY:1}
A.fa.prototype={}
A.ci.prototype={
gm(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.z(A.ac(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iZ:1}
A.h.prototype={
gp(a){return new A.k(a,this.gk(a),A.aE(a).i("k<h.E>"))},
M(a,b){return this.h(a,b)},
gF(a){return this.gk(a)===0},
gR(a){return!this.gF(a)},
gC(a){if(this.gk(a)===0)throw A.z(A.ag())
return this.h(a,0)},
gac(a){if(this.gk(a)===0)throw A.z(A.ag())
return this.h(a,this.gk(a)-1)},
A(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.n(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.z(A.ac(a))}return!1},
ak(a,b){var s,r
A.aE(a).i("t(h.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(!b.$1(this.h(a,r)))return!1
if(s!==this.gk(a))throw A.z(A.ac(a))}return!0},
V(a,b){var s,r
A.aE(a).i("t(h.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.z(A.ac(a))}return!1},
G(a,b){var s
if(this.gk(a)===0)return""
s=A.pp("",a,b)
return s.charCodeAt(0)==0?s:s},
am(a,b){var s=A.aE(a)
return new A.B(a,s.i("t(h.E)").a(b),s.i("B<h.E>"))},
D(a,b,c,d){var s,r,q
d.a(b)
A.aE(a).O(d).i("1(1,h.E)").a(c)
s=this.gk(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.h(a,q))
if(s!==this.gk(a))throw A.z(A.ac(a))}return r},
a0(a,b){return A.b6(a,b,null,A.aE(a).i("h.E"))},
aC(a,b){var s,r,q,p,o=this
if(o.gF(a)){s=J.p6(0,A.aE(a).i("h.E"))
return s}r=o.h(a,0)
q=A.b4(o.gk(a),r,!0,A.aE(a).i("h.E"))
for(p=1;p<o.gk(a);++p)B.a.l(q,p,o.h(a,p))
return q},
av(a){return this.aC(a,!0)},
n(a,b){var s
A.aE(a).i("h.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.l(a,s,b)},
ap(a,b){return new A.aF(a,A.aE(a).i("@<h.E>").O(b).i("aF<1,2>"))},
cs(a,b,c,d){var s,r,q=A.aE(a)
q.i("h.E?").a(d)
s=d==null?q.i("h.E").a(d):d
A.eU(b,c,this.gk(a))
for(r=b;r<c;++r)this.l(a,r,s)},
aN(a,b,c,d,e){var s,r,q,p,o
A.aE(a).i("q<h.E>").a(d)
A.eU(b,c,this.gk(a))
s=c-b
if(s===0)return
A.aP(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.el(d,e).aC(0,!1)
r=0}if(r+s>q.length)throw A.z(A.v9())
if(r<b)for(p=s-1;p>=0;--p){o=r+p
if(!(o<q.length))return A.j(q,o)
this.l(a,b+p,q[o])}else for(p=0;p<s;++p){o=r+p
if(!(o<q.length))return A.j(q,o)
this.l(a,b+p,q[o])}},
t(a){return A.p5(a,"[","]")},
$iS:1,
$iq:1,
$iw:1}
A.a_.prototype={
af(a,b,c){var s=A.E(this)
return A.r_(this,s.i("a_.K"),s.i("a_.V"),b,c)},
U(a,b){var s,r,q,p=A.E(this)
p.i("~(a_.K,a_.V)").a(b)
for(s=this.gS(),s=s.gp(s),p=p.i("a_.V");s.j();){r=s.gm()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
a_(a,b){var s,r=this,q=A.E(r)
q.i("a_.K").a(a)
q.i("a_.V()").a(b)
if(r.J(a)){s=r.h(0,a)
return s==null?q.i("a_.V").a(s):s}q=b.$0()
r.l(0,a,q)
return q},
gP(){return this.gS().bb(0,new A.jX(this),A.E(this).i("V<a_.K,a_.V>"))},
bc(a,b){var s,r,q,p,o,n=this,m=A.E(n)
m.i("t(a_.K,a_.V)").a(b)
s=A.b([],m.i("J<a_.K>"))
for(r=n.gS(),r=r.gp(r),m=m.i("a_.V");r.j();){q=r.gm()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.n(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.F)(s),++o)n.T(0,s[o])},
J(a){return this.gS().A(0,a)},
gk(a){var s=this.gS()
return s.gk(s)},
gF(a){var s=this.gS()
return s.gF(s)},
gR(a){var s=this.gS()
return s.gR(s)},
gaa(){return new A.dE(this,A.E(this).i("dE<a_.K,a_.V>"))},
t(a){return A.pb(this)},
$ir:1}
A.jX.prototype={
$1(a){var s=this.a,r=A.E(s)
r.i("a_.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("a_.V").a(s)
return new A.V(a,s,r.i("V<a_.K,a_.V>"))},
$S(){return A.E(this.a).i("V<a_.K,a_.V>(a_.K)")}}
A.jY.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.i(a)
r.a=(r.a+=s)+": "
s=A.i(b)
r.a+=s},
$S:35}
A.dE.prototype={
gk(a){var s=this.a
return s.gk(s)},
gF(a){var s=this.a
return s.gF(s)},
gR(a){var s=this.a
return s.gR(s)},
gC(a){var s=this.a,r=s.gS()
r=s.h(0,r.gC(r))
return r==null?this.$ti.y[1].a(r):r},
gp(a){var s=this.a,r=s.gS()
return new A.dF(r.gp(r),s,this.$ti.i("dF<1,2>"))}}
A.dF.prototype={
j(){var s=this,r=s.a
if(r.j()){s.c=s.b.h(0,r.gm())
return!0}s.c=null
return!1},
gm(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iZ:1}
A.eg.prototype={
l(a,b,c){var s=A.E(this)
s.c.a(b)
s.y[1].a(c)
throw A.z(A.b7("Cannot modify unmodifiable map"))},
a_(a,b){var s=A.E(this)
s.c.a(a)
s.i("2()").a(b)
throw A.z(A.b7("Cannot modify unmodifiable map"))}}
A.c6.prototype={
af(a,b,c){return this.a.af(0,b,c)},
h(a,b){return this.a.h(0,b)},
l(a,b,c){var s=A.E(this)
this.a.l(0,s.c.a(b),s.y[1].a(c))},
a_(a,b){var s=A.E(this)
return this.a.a_(s.c.a(a),s.i("2()").a(b))},
J(a){return this.a.J(a)},
U(a,b){this.a.U(0,A.E(this).i("~(1,2)").a(b))},
gF(a){var s=this.a
return s.gF(s)},
gR(a){var s=this.a
return s.gR(s)},
gk(a){var s=this.a
return s.gk(s)},
gS(){return this.a.gS()},
t(a){return this.a.t(0)},
gaa(){return this.a.gaa()},
gP(){return this.a.gP()},
$ir:1}
A.cf.prototype={
af(a,b,c){return new A.cf(this.a.af(0,b,c),b.i("@<0>").O(c).i("cf<1,2>"))}}
A.bK.prototype={
gF(a){return this.gk(this)===0},
gR(a){return this.gk(this)!==0},
B(a,b){var s
for(s=J.a3(A.E(this).i("q<1>").a(b));s.j();)this.n(0,s.gm())},
bL(a){var s,r,q=this.aD(0)
for(s=this.gp(this);s.j();){r=s.gm()
if(!a.A(0,r))q.T(0,r)}return q},
t(a){return A.p5(this,"{","}")},
ak(a,b){var s
A.E(this).i("t(1)").a(b)
for(s=this.gp(this);s.j();)if(!b.$1(s.gm()))return!1
return!0},
a0(a,b){return A.rk(this,b,A.E(this).c)},
gC(a){var s=this.gp(this)
if(!s.j())throw A.z(A.ag())
return s.gm()},
M(a,b){var s,r
A.aP(b,"index")
s=this.gp(this)
for(r=b;s.j();){if(r===0)return s.gm();--r}throw A.z(A.jI(b,b-r,this,"index"))},
$iS:1,
$iq:1,
$iaw:1}
A.ea.prototype={
bL(a){var s,r,q,p=this,o=p.bu()
for(s=A.wx(p,p.r,A.E(p).c),r=s.$ti.c;s.j();){q=s.d
if(q==null)q=r.a(q)
if(a.A(0,q))o.n(0,q)}return o},
aD(a){var s=this.bu()
s.B(0,this)
return s}}
A.cN.prototype={}
A.dD.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.c6(b):s}},
gk(a){return this.b==null?this.c.a:this.ao().length},
gF(a){return this.gk(0)===0},
gR(a){return this.gk(0)>0},
gS(){if(this.b==null){var s=this.c
return new A.ad(s,A.E(s).i("ad<1>"))}return new A.f9(this)},
gaa(){var s,r=this
if(r.b==null){s=r.c
return new A.ah(s,A.E(s).i("ah<2>"))}return A.pc(r.ao(),new A.md(r),t.N,t.z)},
l(a,b,c){var s,r,q=this
A.f(b)
if(q.b==null)q.c.l(0,b,c)
else if(q.J(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.bD().l(0,b,c)},
J(a){if(this.b==null)return this.c.J(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
a_(a,b){var s
t.fO.a(b)
if(this.J(a))return this.h(0,a)
s=b.$0()
this.l(0,a,s)
return s},
T(a,b){if(this.b!=null&&!this.J(b))return null
return this.bD().T(0,b)},
U(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.U(0,b)
s=o.ao()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.oe(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.z(A.ac(o))}},
ao(){var s=t.g.a(this.c)
if(s==null)s=this.c=A.b(Object.keys(this.a),t.s)
return s},
bD(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.K(t.N,t.z)
r=n.ao()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.l(0,o,n.h(0,o))}if(p===0)B.a.n(r,"")
else B.a.cm(r)
n.a=n.b=null
return n.c=s},
c6(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.oe(this.a[a])
return this.b[a]=s}}
A.md.prototype={
$1(a){return this.a.h(0,A.f(a))},
$S:51}
A.f9.prototype={
gk(a){return this.a.gk(0)},
M(a,b){var s=this.a
if(s.b==null)s=s.gS().M(0,b)
else{s=s.ao()
if(!(b>=0&&b<s.length))return A.j(s,b)
s=s[b]}return s},
gp(a){var s=this.a
if(s.b==null){s=s.gS()
s=s.gp(s)}else{s=s.ao()
s=new J.bY(s,s.length,A.X(s).i("bY<1>"))}return s},
A(a,b){return this.a.J(b)}}
A.es.prototype={}
A.eu.prototype={}
A.da.prototype={
t(a){var s=A.c0(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.eF.prototype={
t(a){return"Cyclic error in JSON stringify"}}
A.jM.prototype={
cn(a,b){var s=A.xr(a,this.gco().a)
return s},
cp(a,b){var s=A.ww(a,this.gcq().b,null)
return s},
gcq(){return B.a9},
gco(){return B.a8}}
A.jO.prototype={}
A.jN.prototype={}
A.mf.prototype={
bO(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.e.v(a,r,q)
r=q+1
o=A.aA(92)
s.a+=o
o=A.aA(117)
s.a+=o
o=A.aA(100)
s.a+=o
o=p>>>8&15
o=A.aA(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.aA(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.aA(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.e.v(a,r,q)
r=q+1
o=A.aA(92)
s.a+=o
switch(p){case 8:o=A.aA(98)
s.a+=o
break
case 9:o=A.aA(116)
s.a+=o
break
case 10:o=A.aA(110)
s.a+=o
break
case 12:o=A.aA(102)
s.a+=o
break
case 13:o=A.aA(114)
s.a+=o
break
default:o=A.aA(117)
s.a+=o
o=A.aA(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.aA(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.aA(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.e.v(a,r,q)
r=q+1
o=A.aA(92)
s.a+=o
o=A.aA(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.e.v(a,r,m)},
aR(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.z(new A.eF(a,null))}B.a.n(s,a)},
aM(a){var s,r,q,p,o=this
if(o.bN(a))return
o.aR(a)
try{s=o.b.$1(a)
if(!o.bN(s)){q=A.qV(a,null,o.gbv())
throw A.z(q)}q=o.a
if(0>=q.length)return A.j(q,-1)
q.pop()}catch(p){r=A.te(p)
q=A.qV(a,r,o.gbv())
throw A.z(q)}},
bN(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.C.t(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bO(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.aR(a)
q.cI(a)
s=q.a
if(0>=s.length)return A.j(s,-1)
s.pop()
return!0}else if(t.f.b(a)){q.aR(a)
r=q.cJ(a)
s=q.a
if(0>=s.length)return A.j(s,-1)
s.pop()
return r}else return!1},
cI(a){var s,r,q=this.c
q.a+="["
s=J.Q(a)
if(s.gR(a)){this.aM(s.h(a,0))
for(r=1;r<s.gk(a);++r){q.a+=","
this.aM(s.h(a,r))}}q.a+="]"},
cJ(a){var s,r,q,p,o,n,m=this,l={}
if(a.gF(a)){m.c.a+="{}"
return!0}s=a.gk(a)*2
r=A.b4(s,null,!1,t.R)
q=l.a=0
l.b=!0
a.U(0,new A.mg(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bO(A.f(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.j(r,n)
m.aM(r[n])}p.a+="}"
return!0}}
A.mg.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.l(s,r.a++,a)
B.a.l(s,r.a++,b)},
$S:35}
A.me.prototype={
gbv(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.lM.prototype={
bH(a){var s,r,q,p=a.length,o=A.eU(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.mm(s)
if(r.c3(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.j(a,q)
r.b2()}return B.k.bg(s,0,r.b)}}
A.mm.prototype={
b2(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.R(q)
s=q.length
if(!(p<s))return A.j(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.j(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.j(q,p)
q[p]=189},
cg(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.R(r)
o=r.length
if(!(q<o))return A.j(r,q)
r[q]=s>>>18|240
q=n.b=p+1
if(!(p<o))return A.j(r,p)
r[p]=s>>>12&63|128
p=n.b=q+1
if(!(q<o))return A.j(r,q)
r[q]=s>>>6&63|128
n.b=p+1
if(!(p<o))return A.j(r,p)
r[p]=s&63|128
return!0}else{n.b2()
return!1}},
c3(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.j(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.j(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.R(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.j(a,m)
if(k.cg(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.b2()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.R(s)
if(!(m<q))return A.j(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.R(s)
if(!(m<q))return A.j(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.j(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.j(s,m)
s[m]=n&63|128}}}return o}}
A.ak.prototype={
a6(a){var s,r,q=this,p=q.c
if(p===0)return q
s=!q.a
r=q.b
p=A.aW(p,r)
return new A.ak(p===0?!1:s,r,p)},
bZ(a){var s,r,q,p,o,n,m,l=this.c
if(l===0)return $.bi()
s=l+a
r=this.b
q=new Uint16Array(s)
for(p=l-1,o=r.length;p>=0;--p){n=p+a
if(!(p<o))return A.j(r,p)
m=r[p]
if(!(n>=0&&n<s))return A.j(q,n)
q[n]=m}o=this.a
n=A.aW(s,q)
return new A.ak(n===0?!1:o,q,n)},
c_(a){var s,r,q,p,o,n,m,l,k=this,j=k.c
if(j===0)return $.bi()
s=j-a
if(s<=0)return k.a?$.pS():$.bi()
r=k.b
q=new Uint16Array(s)
for(p=r.length,o=a;o<j;++o){n=o-a
if(!(o>=0&&o<p))return A.j(r,o)
m=r[o]
if(!(n<s))return A.j(q,n)
q[n]=m}n=k.a
m=A.aW(s,q)
l=new A.ak(m===0?!1:n,q,m)
if(n)for(o=0;o<a;++o){if(!(o<p))return A.j(r,o)
if(r[o]!==0)return l.a7(0,$.cU())}return l},
a1(a,b){var s,r,q,p,o,n=this
if(b<0)throw A.z(A.cW("shift-amount must be posititve "+b))
s=n.c
if(s===0)return n
r=B.c.q(b,16)
if(B.c.E(b,16)===0)return n.bZ(r)
q=s+r+1
p=new Uint16Array(q)
A.rC(n.b,s,b,p)
s=n.a
o=A.aW(q,p)
return new A.ak(o===0?!1:s,p,o)},
ag(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(b<0)throw A.z(A.cW("shift-amount must be posititve "+b))
s=j.c
if(s===0)return j
r=B.c.q(b,16)
q=B.c.E(b,16)
if(q===0)return j.c_(r)
p=s-r
if(p<=0)return j.a?$.pS():$.bi()
o=j.b
n=new Uint16Array(p)
A.wu(o,s,b,n)
s=j.a
m=A.aW(p,n)
l=new A.ak(m===0?!1:s,n,m)
if(s){s=o.length
if(!(r>=0&&r<s))return A.j(o,r)
if((o[r]&B.c.a1(1,q)-1)>>>0!==0)return l.a7(0,$.cU())
for(k=0;k<r;++k){if(!(k<s))return A.j(o,k)
if(o[k]!==0)return l.a7(0,$.cU())}}return l},
u(a,b){var s,r
t.cl.a(b)
s=this.a
if(s===b.a){r=A.m5(this.b,this.c,b.b,b.c)
return s?0-r:r}return s?-1:1},
aQ(a,b){var s,r,q,p=this,o=p.c,n=a.c
if(o<n)return a.aQ(p,b)
if(o===0)return $.bi()
if(n===0)return p.a===b?p:p.a6(0)
s=o+1
r=new Uint16Array(s)
A.ws(p.b,o,a.b,n,r)
q=A.aW(s,r)
return new A.ak(q===0?!1:b,r,q)},
aF(a,b){var s,r,q,p=this,o=p.c
if(o===0)return $.bi()
s=a.c
if(s===0)return p.a===b?p:p.a6(0)
r=new Uint16Array(o)
A.f6(p.b,o,a.b,s,r)
q=A.aW(o,r)
return new A.ak(q===0?!1:b,r,q)},
ad(a,b){var s,r,q=this,p=q.c
if(p===0)return b
s=b.c
if(s===0)return q
r=q.a
if(r===b.a)return q.aQ(b,r)
if(A.m5(q.b,p,b.b,s)>=0)return q.aF(b,r)
return b.aF(q,!r)},
a7(a,b){var s,r,q=this,p=q.c
if(p===0)return b.a6(0)
s=b.c
if(s===0)return q
r=q.a
if(r!==b.a)return q.aQ(b,r)
if(A.m5(q.b,p,b.b,s)>=0)return q.aF(b,r)
return b.aF(q,!r)},
ae(a,b){var s,r,q,p,o,n,m,l=this.c,k=b.c
if(l===0||k===0)return $.bi()
s=l+k
r=this.b
q=b.b
p=new Uint16Array(s)
for(o=q.length,n=0;n<k;){if(!(n<o))return A.j(q,n)
A.rD(q[n],r,0,p,n,l);++n}o=this.a!==b.a
m=A.aW(s,p)
return new A.ak(m===0?!1:o,p,m)},
aU(a){var s,r,q,p
if(this.c<a.c)return $.bi()
this.bn(a)
s=$.pv.a2()-$.dA.a2()
r=A.px($.pu.a2(),$.dA.a2(),$.pv.a2(),s)
q=A.aW(s,r)
p=new A.ak(!1,r,q)
return this.a!==a.a&&q>0?p.a6(0):p},
bw(a){var s,r,q,p=this
if(p.c<a.c)return p
p.bn(a)
s=A.px($.pu.a2(),0,$.dA.a2(),$.dA.a2())
r=A.aW($.dA.a2(),s)
q=new A.ak(!1,s,r)
if($.pw.a2()>0)q=q.ag(0,$.pw.a2())
return p.a&&q.c>0?q.a6(0):q},
bn(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.c
if(b===$.rz&&a.c===$.rB&&c.b===$.ry&&a.b===$.rA)return
s=a.b
r=a.c
q=r-1
if(!(q>=0&&q<s.length))return A.j(s,q)
p=16-B.c.ga4(s[q])
if(p>0){o=new Uint16Array(r+5)
n=A.rx(s,r,p,o)
m=new Uint16Array(b+5)
l=A.rx(c.b,b,p,m)}else{m=A.px(c.b,0,b,b+2)
n=r
o=s
l=b}q=n-1
if(!(q>=0&&q<o.length))return A.j(o,q)
k=o[q]
j=l-n
i=new Uint16Array(l)
h=A.py(o,n,j,i)
g=l+1
q=m.$flags|0
if(A.m5(m,l,i,h)>=0){q&2&&A.R(m)
if(!(l>=0&&l<m.length))return A.j(m,l)
m[l]=1
A.f6(m,g,i,h,m)}else{q&2&&A.R(m)
if(!(l>=0&&l<m.length))return A.j(m,l)
m[l]=0}q=n+2
f=new Uint16Array(q)
if(!(n>=0&&n<q))return A.j(f,n)
f[n]=1
A.f6(f,n+1,o,n,f)
e=l-1
for(q=m.length;j>0;){d=A.wt(k,m,e);--j
A.rD(d,f,0,m,j,n)
if(!(e>=0&&e<q))return A.j(m,e)
if(m[e]<d){h=A.py(f,n,j,i)
A.f6(m,g,i,h,m)
while(--d,m[e]<d)A.f6(m,g,i,h,m)}--e}$.ry=c.b
$.rz=b
$.rA=s
$.rB=r
$.pu.b=m
$.pv.b=g
$.dA.b=n
$.pw.b=p},
gN(a){var s,r,q,p,o=new A.m6(),n=this.c
if(n===0)return 6707
s=this.a?83585:429689
for(r=this.b,q=r.length,p=0;p<n;++p){if(!(p<q))return A.j(r,p)
s=o.$2(s,r[p])}return new A.m7().$1(s)},
W(a,b){if(b==null)return!1
return b instanceof A.ak&&this.u(0,b)===0},
Y(a,b){if(b.c===0)throw A.z(B.u)
return this.aU(b)},
gbe(a){if(this.c===0)return 0
return this.a?-1:1},
aB(a){var s,r,q,p
for(s=this.c-1,r=this.b,q=r.length,p=0;s>=0;--s){if(!(s<q))return A.j(r,s)
p=p*65536+r[s]}return this.a?-p:p},
t(a){var s,r,q,p,o,n=this,m=n.c
if(m===0)return"0"
if(m===1){if(n.a){m=n.b
if(0>=m.length)return A.j(m,0)
return B.c.t(-m[0])}m=n.b
if(0>=m.length)return A.j(m,0)
return B.c.t(m[0])}s=A.b([],t.s)
m=n.a
r=m?n.a6(0):n
while(r.c>1){q=$.tt()
if(q.c===0)A.ab(B.u)
p=r.bw(q).t(0)
B.a.n(s,p)
o=p.length
if(o===1)B.a.n(s,"000")
if(o===2)B.a.n(s,"00")
if(o===3)B.a.n(s,"0")
r=r.aU(q)}q=r.b
if(0>=q.length)return A.j(q,0)
B.a.n(s,B.c.t(q[0]))
if(m)B.a.n(s,"-")
return new A.aV(s,t.bJ).aJ(0)},
$ibC:1,
$iaG:1}
A.m6.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:4}
A.m7.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:80}
A.oq.prototype={
$2(a,b){this.a.l(0,t.fo.a(a).a,b)},
$S:36}
A.ki.prototype={
$2(a,b){var s,r,q
t.fo.a(a)
s=this.b
r=this.a
q=(s.a+=r.a)+a.a
s.a=q
s.a=q+": "
q=A.c0(b)
s.a+=q
r.a=", "},
$S:36}
A.bj.prototype={
I(a){var s=1000,r=B.c.E(a,s),q=B.c.q(a-r,s),p=this.b+r,o=B.c.E(p,s)
return new A.bj(A.qs(this.a+B.c.q(p-o,s)+q,o),o,this.c)},
L(a){return A.qt(0,this.b-a.b,this.a-a.a)},
W(a,b){if(b==null)return!1
return b instanceof A.bj&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gN(a){return A.kk(this.a,this.b,B.m,B.m)},
u(a,b){var s
t.df.a(b)
s=B.c.u(this.a,b.a)
if(s!==0)return s
return B.c.u(this.b,b.b)},
t(a){var s=this,r=A.qr(A.eM(s)),q=A.bk(A.pf(s)),p=A.bk(A.pe(s)),o=A.bk(A.r4(s)),n=A.bk(A.r6(s)),m=A.bk(A.r7(s)),l=A.hw(A.r5(s)),k=s.b,j=k===0?"":A.hw(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
H(){var s=this,r=A.eM(s)>=-9999&&A.eM(s)<=9999?A.qr(A.eM(s)):A.uz(A.eM(s)),q=A.bk(A.pf(s)),p=A.bk(A.pe(s)),o=A.bk(A.r4(s)),n=A.bk(A.r6(s)),m=A.bk(A.r7(s)),l=A.hw(A.r5(s)),k=s.b,j=k===0?"":A.hw(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$iaG:1}
A.hx.prototype={
$1(a){if(a==null)return 0
return A.bb(a)},
$S:39}
A.hy.prototype={
$1(a){var s,r,q
if(a==null)return 0
for(s=a.length,r=0,q=0;q<6;++q){r*=10
if(q<s){if(!(q<s))return A.j(a,q)
r+=a.charCodeAt(q)^48}}return r},
$S:39}
A.c_.prototype={
W(a,b){if(b==null)return!1
return b instanceof A.c_&&this.a===b.a},
gN(a){return B.c.gN(this.a)},
u(a,b){return B.c.u(this.a,t.fu.a(b).a)},
t(a){var s,r,q,p,o,n=this.a,m=B.c.q(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.c.q(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.c.q(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.e.ar(B.c.t(n%1e6),6,"0")},
$iaG:1}
A.ma.prototype={
t(a){return this.bo()}}
A.a6.prototype={}
A.em.prototype={
t(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.c0(s)
return"Assertion failed"}}
A.du.prototype={}
A.bd.prototype={
gaW(){return"Invalid argument"+(!this.a?"(s)":"")},
gaV(){return""},
t(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.i(p),n=s.gaW()+q+o
if(!s.a)return n
return n+s.gaV()+": "+A.c0(s.gb9())},
gb9(){return this.b}}
A.dm.prototype={
gb9(){return A.rR(this.b)},
gaW(){return"RangeError"},
gaV(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.i(q):""
else if(q==null)s=": Not greater than or equal to "+A.i(r)
else if(q>r)s=": Not in inclusive range "+A.i(r)+".."+A.i(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.i(r)
return s}}
A.ey.prototype={
gb9(){return A.e(this.b)},
gaW(){return"RangeError"},
gaV(){if(A.e(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.eJ.prototype={
t(a){var s,r,q,p,o,n,m,l,k=this,j={},i=new A.cc("")
j.a=""
s=k.c
for(r=s.length,q=0,p="",o="";q<r;++q,o=", "){n=s[q]
i.a=p+o
p=A.c0(n)
p=i.a+=p
j.a=", "}k.d.U(0,new A.ki(j,i))
m=A.c0(k.a)
l=i.t(0)
return"NoSuchMethodError: method not found: '"+k.b.a+"'\nReceiver: "+m+"\nArguments: ["+l+"]"}}
A.dw.prototype={
t(a){return"Unsupported operation: "+this.a}}
A.f1.prototype={
t(a){return"UnimplementedError: "+this.a}}
A.cC.prototype={
t(a){return"Bad state: "+this.a}}
A.et.prototype={
t(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.c0(s)+"."}}
A.eK.prototype={
t(a){return"Out of Memory"},
$ia6:1}
A.dr.prototype={
t(a){return"Stack Overflow"},
$ia6:1}
A.mb.prototype={
t(a){return"Exception: "+this.a}}
A.hZ.prototype={
t(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.e.v(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.eA.prototype={
t(a){return"IntegerDivisionByZeroException"},
$ia6:1}
A.q.prototype={
ap(a,b){return A.ep(this,A.E(this).i("q.E"),b)},
bb(a,b,c){var s=A.E(this)
return A.pc(this,s.O(c).i("1(q.E)").a(b),s.i("q.E"),c)},
am(a,b){var s=A.E(this)
return new A.B(this,s.i("t(q.E)").a(b),s.i("B<q.E>"))},
A(a,b){var s
for(s=this.gp(this);s.j();)if(J.n(s.gm(),b))return!0
return!1},
aA(a,b){var s,r
A.E(this).i("q.E(q.E,q.E)").a(b)
s=this.gp(this)
if(!s.j())throw A.z(A.ag())
r=s.gm()
while(s.j())r=b.$2(r,s.gm())
return r},
D(a,b,c,d){var s,r
d.a(b)
A.E(this).O(d).i("1(1,q.E)").a(c)
for(s=this.gp(this),r=b;s.j();)r=c.$2(r,s.gm())
return r},
G(a,b){var s,r,q=this.gp(this)
if(!q.j())return""
s=J.bA(q.gm())
if(!q.j())return s
if(b.length===0){r=s
do r+=J.bA(q.gm())
while(q.j())}else{r=s
do r=r+b+J.bA(q.gm())
while(q.j())}return r.charCodeAt(0)==0?r:r},
V(a,b){var s
A.E(this).i("t(q.E)").a(b)
for(s=this.gp(this);s.j();)if(b.$1(s.gm()))return!0
return!1},
aC(a,b){var s=A.E(this).i("q.E")
if(b)s=A.Y(this,s)
else{s=A.Y(this,s)
s.$flags=1
s=s}return s},
aD(a){return A.pa(this,A.E(this).i("q.E"))},
gk(a){var s,r=this.gp(this)
for(s=0;r.j();)++s
return s},
gF(a){return!this.gp(this).j()},
gR(a){return!this.gF(this)},
a0(a,b){return A.rk(this,b,A.E(this).i("q.E"))},
gC(a){var s=this.gp(this)
if(!s.j())throw A.z(A.ag())
return s.gm()},
cA(a,b,c){var s,r,q,p=A.E(this)
p.i("t(q.E)").a(b)
p.i("q.E()?").a(c)
s=this.gp(this)
do{if(!s.j()){if(c!=null)return c.$0()
throw A.z(A.ag())}r=s.gm()}while(!b.$1(r))
while(s.j()){q=s.gm()
if(b.$1(q))r=q}return r},
M(a,b){var s,r
A.aP(b,"index")
s=this.gp(this)
for(r=b;s.j();){if(r===0)return s.gm();--r}throw A.z(A.jI(b,b-r,this,"index"))},
t(a){return A.va(this,"(",")")}}
A.V.prototype={
t(a){return"MapEntry("+A.i(this.a)+": "+A.i(this.b)+")"}}
A.c8.prototype={
gN(a){return A.L.prototype.gN.call(this,0)},
t(a){return"null"}}
A.L.prototype={$iL:1,
W(a,b){return this===b},
gN(a){return A.eN(this)},
t(a){return"Instance of '"+A.eO(this)+"'"},
bM(a,b){throw A.z(A.r1(this,t.c4.a(b)))},
ga5(a){return A.ym(this)},
toString(){return this.t(this)}}
A.cc.prototype={
gk(a){return this.a.length},
t(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$iw6:1}
A.fn.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a.h(0,"party_id"))},
$S:0}
A.fo.prototype={
$2(a,b){var s=t.P
s.a(a)
s.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.fp.prototype={
$2(a,b){var s=t.P
s.a(a)
s.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.fq.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fr.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fs.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.kn.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a=this.a,a0=A.d4(A.j7(a,"weight"),t.P),a1=A.o(a0==null?b:J.H(a0,"g"))
a0=this.b
s=A.v1(a0,A.f(a.h(0,"id")))
r=A.v2(a0,a)
a0=A.b([],t.X)
for(q=this.c,p=A.cP(q.h(0,"lines")),o=p.$ti,p=new A.k(p,p.gk(0),o.i("k<h.E>")),n=t.N,m=t.z,l=s==null,o=o.i("h.E");p.j();){k=p.d
if(k==null)k=o.a(k)
j=k.h(0,"name")
i=l?0:s
h=A.o(k.h(0,"per_100kg_g"))
if(h==null)h=0
g=A.o(k.h(0,"per_litre_g"))
if(g==null)g=0
f=A.o(k.h(0,"fixed_g"))
if(f==null)f=0
k=A.o(k.h(0,"pregnant_g"))
a0.push(A.p(["name",j,"g",A.qk(f,i,h,g,r,k==null?0:k,a1)],n,m))}p=A.b([],t.r)
for(o=a0.length,e=0;e<a0.length;a0.length===o||(0,A.F)(a0),++e)p.push(A.o(a0[e].h(0,"g")))
d=A.o(q.h(0,"morning"))
if(B.a.A(p,b))c=b
else{q=new A.aF(p,t.cg)
c=q.D(q,0,new A.km(),t.S)}a=a.h(0,"id")
if(c==null||d==null)q=b
else{q=t.t
p=A.b([c,d],q)
q=A.b([100],q)
q=A.D(A.m(p),A.m(q))}return A.p(["animal_id",a,"weight_g",a1,"milk_ml",s,"pregnant",r,"lines",a0,"g",c,"morning_g",q],n,m)},
$S:17}
A.km.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.hz.prototype={
$2(a,b){var s=t.x
return B.e.u(s.a(a).a,s.a(b).a)},
$S:34}
A.fI.prototype={
$1(a){return J.n(t.P.a(a).h(0,"kind"),"feed")},
$S:0}
A.fJ.prototype={
$1(a){var s=t.P
return s.a(s.a(a).h(0,"figures")).h(0,"lay_from")!=null},
$S:0}
A.fL.prototype={
$1(a){var s=A.bU(a,"\u09af\u09bc","\u09df")
s=A.bU(s,"\u09a1\u09bc","\u09dc")
return A.bU(s,"\u09a2\u09bc","\u09dd")},
$S:20}
A.fK.prototype={
$1(a){var s=A.aQ(this.a.$1(a),!0)
return s.b.test(this.b)},
$S:8}
A.fG.prototype={
$1(a){return J.n(t.P.a(a).h(0,"key"),"profit_each_p")},
$S:0}
A.fx.prototype={
$1(a){return!J.n(t.P.a(a).h(0,"sign"),"unknown")},
$S:0}
A.fy.prototype={
$1(a){return J.n(t.P.a(a).h(0,"batch_id"),this.a.h(0,"id"))},
$S:0}
A.fz.prototype={
$2(a,b){return A.e(a)+A.e(t.P.a(b).h(0,"dead"))},
$S:6}
A.fH.prototype={
$1(a){var s,r,q,p,o,n
for(s=a+7,r=this.a,q=this.b,p=a,o=0;p<s;++p){n=r.h(0,B.e.v(A.A(A.f(q.h(0,"today"))+"T00:00:00Z").I(864e8*-p).H(),0,10))
if(n==null)return null
o+=n}return o},
$S:85}
A.fF.prototype={
$1(a){var s,r
t.P.a(a)
s=A.e(a.h(0,"in_store"))
r=A.o(a.h(0,"use_per_day"))
return A.qb(r==null?0:r,s)},
$S:12}
A.fE.prototype={
$2(a,b){A.o(a)
A.e(b)
return a==null||b<a?b:a},
$S:112}
A.fB.prototype={
$1(a){var s,r
t.P.a(a)
s=A.o(a.h(0,"owes_us_p"))
if(s==null)s=0
r=A.o(a.h(0,"we_owe_p"))
return s-(r==null?0:r)},
$S:21}
A.fC.prototype={
$1(a){return B.a.D(this.a,0,new A.fD(a),t.S)},
$S:9}
A.fD.prototype={
$2(a,b){var s
A.e(a)
s=A.o(t.P.a(b).h(0,this.a))
return a+(s==null?0:s)},
$S:6}
A.fA.prototype={
$2(a,b){var s,r=t.P
r.a(a)
s=this.a
return B.c.u(J.oI(s.$1(r.a(b))),J.oI(s.$1(a)))},
$S:5}
A.ft.prototype={
$2(a,b){var s=A.i(a),r=this.a,q=r.h(0,A.i(a))
if(q==null)q=0
q+=A.e(b)
r.l(0,s,q)
return q},
$S:44}
A.fu.prototype={
$1(a){return t.W.a(a).b>0},
$S:87}
A.fv.prototype={
$2(a,b){var s=t.W
s.a(a)
return B.c.u(s.a(b).b,a.b)},
$S:45}
A.fw.prototype={
$2(a,b){return A.e(a)+t.W.a(b).b},
$S:103}
A.jP.prototype={
$1(a){var s
t.P.a(a)
s=A.o(a.h(0,"feed_g"))
return(s==null?0:s)>0&&B.e.u(A.f(a.h(0,"on")),this.a)<0},
$S:0}
A.jT.prototype={
$2(a,b){return J.oK(t.eo.a(a),0,new A.jU(b),t.S)},
$S:104}
A.jU.prototype={
$2(a,b){var s
A.e(a)
s=A.o(t.P.a(b).h(0,this.a))
return a+(s==null?0:s)},
$S:6}
A.jQ.prototype={
$2(a,b){var s
A.e(a)
s=this.a.h(0,t.P.a(b).h(0,"on"))
return a+(s==null?this.b:s)},
$S:6}
A.jR.prototype={
$1(a){return B.e.u(A.f(t.P.a(a).h(0,"on")),A.T(this.a,-7))>=0},
$S:0}
A.jS.prototype={
$1(a){return J.n(t.P.a(a).h(0,"written"),!0)},
$S:0}
A.fW.prototype={
$1(a){var s=A.o(this.a.h(0,a))
return s==null?0:s},
$S:9}
A.fR.prototype={
$1(a){var s,r,q=t.P
q.a(a)
s=this.a
r=!1
if(J.n(a.h(0,"kind"),s.h(0,"kind")))if(!J.n(a.h(0,"id"),s.h(0,"id"))){q=t.g.a(q.a(a.h(0,"figures")).h(0,"weights"))
q=J.aa(q==null?B.h:q)>1}else q=r
else q=r
return q},
$S:0}
A.fS.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fT.prototype={
$2(a,b){var s,r
A.f(a)
A.e(b)
s=this.a
r=s.h(0,a)
r=(r==null?0:r)+b
s.l(0,a,r)
return r},
$S:43}
A.fU.prototype={
$2(a,b){var s,r
A.f(a)
A.e(b)
s=this.a
r=s.h(0,a)
r=(r==null?0:r)+b
s.l(0,a,r)
return r},
$S:43}
A.fV.prototype={
$2(a,b){var s,r=t.W
r.a(a)
r.a(b)
r=b.b
s=a.b
return r!==s?r-s:B.e.u(a.a,b.a)},
$S:45}
A.kB.prototype={
$1(a){var s,r="placed_on"
t.P.a(a)
s=this.a
return J.n(a.h(0,"kind"),s.h(0,"kind"))&&!J.n(a.h(0,"id"),s.h(0,"id"))&&B.e.u(A.f(a.h(0,r)),A.f(s.h(0,r)))<0},
$S:0}
A.kF.prototype={
$2(a,b){var s,r,q="profit_p"
t.P.a(a)
switch(b){case"profit_each_p":if(A.a1(a.h(0,q))){s=t.t
r=A.b([A.e(a.h(0,q))],s)
s=A.b([A.e(a.h(0,"placed"))],s)
s=A.D(A.m(r),A.m(s))}else s=null
break
default:s=A.o(a.h(0,b))
break}return s},
$S:108}
A.kC.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.kD.prototype={
$1(a){return A.e(t.b.a(a).b)>0},
$S:49}
A.kE.prototype={
$2(a,b){var s=t.b
s.a(a)
return B.c.u(A.e(s.a(b).b),A.e(a.b))},
$S:50}
A.kz.prototype={
$1(a){return B.a.V(this.a,new A.kA(a))},
$S:8}
A.kA.prototype={
$1(a){t.P.a(a)
return J.n(a.h(0,"key"),this.a)&&J.n(a.h(0,"better"),!1)},
$S:0}
A.kx.prototype={
$1(a){return!J.n(t.b.a(a).a,"unknown")},
$S:49}
A.ky.prototype={
$2(a,b){var s=t.b
s.a(a)
return B.c.u(A.e(s.a(b).b),A.e(a.b))},
$S:50}
A.he.prototype={
$1(a){return J.n(t.P.a(a).h(0,"kind"),this.a)},
$S:0}
A.hm.prototype={
$1(a){var s,r=this.a
switch(r){case"feed":r=a
break
case"season":r=A.pk(a)
break
default:r=r==="shed"?"units":"parties"
r=A.bT(this.b.h(0,r))
s=r.$ti
s=A.af(new A.B(r,s.i("t(h.E)").a(new A.hn(a)),s.i("B<h.E>")),t.P)
r=A.C(s==null?null:J.H(s,"name"))
break}return r},
$S:23}
A.hn.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.hk.prototype={
$2(a,b){var s,r,q,p
t.D.a(a)
t.b5.a(b)
s=t.t
r=A.b([],s)
for(q=J.a3(a);q.j();){p=b.$1(q.gm())
if(p!=null)r.push(p)}if(r.length===0)s=null
else{q=A.b([B.a.D(r,0,new A.hl(),t.S)],s)
s=A.b([r.length],s)
s=A.D(A.m(q),A.m(s))}return s},
$S:75}
A.hl.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.hf.prototype={
$1(a){return A.o(t.P.a(a).h(0,"fcr_x100"))},
$S:12}
A.hg.prototype={
$1(a){return A.o(t.P.a(a).h(0,"death_x10"))},
$S:12}
A.hh.prototype={
$1(a){var s,r,q="profit_p"
t.P.a(a)
if(A.a1(a.h(0,q))){s=t.t
r=A.b([A.e(a.h(0,q))],s)
s=A.b([A.e(a.h(0,"placed"))],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
$S:12}
A.hi.prototype={
$1(a){return J.n(t.P.a(a).h(0,"enough"),!0)},
$S:0}
A.ho.prototype={
$1(a){var s
t.P.a(a)
s=A.o(a.h(0,"profit_each_p"))
if(s==null){s=A.o(a.h(0,"fcr_x100"))
s=-(s==null?1073741824:s)}return s},
$S:21}
A.hj.prototype={
$2(a,b){var s="enough",r=t.P
r.a(a)
r.a(b)
if(!J.n(a.h(0,s),b.h(0,s)))r=J.n(a.h(0,s),!0)?-1:1
else{r=this.a
r=J.oJ(r.$1(b),r.$1(a))}return r},
$S:5}
A.hc.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a.a)},
$S:0}
A.hd.prototype={
$2(a,b){var s=t.W
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:33}
A.fM.prototype={
$1(a){return J.n(t.P.a(a).h(0,"kind"),this.a)},
$S:0}
A.fN.prototype={
$1(a){var s=t.P
return s.a(s.a(a).h(0,"figures"))},
$S:106}
A.fP.prototype={
$1(a){var s,r,q
t.hb.a(a)
s=J.Q(a)
if(s.gF(a))s=null
else{r=t.t
q=A.b([s.D(a,0,new A.fQ(),t.S)],r)
r=A.b([s.gk(a)],r)
r=A.D(A.m(q),A.m(r))
s=r}return s},
$S:110}
A.fQ.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fO.prototype={
$1(a){return A.e(t.P.a(a).h(0,"age_days"))},
$S:21}
A.fX.prototype={
$2(a,b){return t.dG.a(a).ae(0,A.f5(A.e(b)))},
$S:100}
A.fY.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.h_.prototype={
$1(a){return t.F.a(a).c},
$S:24}
A.h0.prototype={
$1(a){return t.F.a(a).a},
$S:24}
A.h1.prototype={
$1(a){return t.F.a(a).b},
$S:24}
A.h3.prototype={
$1(a){return A.e(a)<0},
$S:18}
A.h4.prototype={
$2(a,b){var s,r,q,p
A.e(a)
A.e(b)
s=this.a
r=s.length
if(!(b>=0&&b<r))return A.j(s,b)
q=s[b]
if(!(a>=0&&a<r))return A.j(s,a)
p=B.c.u(q,s[a])
return p!==0?p:B.c.u(a,b)},
$S:4}
A.fZ.prototype={
$2(a,b){var s=t.x
return B.e.u(s.a(a).a,s.a(b).a)},
$S:34}
A.h2.prototype={
$1(a){var s,r=this.b.h(0,a)
r.toString
s=t.t
r=A.b([this.a,A.b_(new A.ah(r,A.E(r).i("ah<2>")))],s)
s=A.b([1000],s)
return A.D(A.m(r),A.m(s))},
$S:9}
A.hp.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a.h(0,"batch_id"))},
$S:0}
A.hu.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.hr.prototype={
$1(a){return A.u(A.x(A.e(a)),null)},
$S:13}
A.hs.prototype={
$0(){var s,r,q,p,o=null,n=this.a,m=A.o(this.b.h(0,n.c)),l=this.c,k=A.o(l==null?o:l.h(0,n.c))
l=m==null
s=l||k==null?0:k-m
l=l?o:n.a.$1(m)
r=k==null?o:n.a.$1(k)
if(s===0)q=o
else{q=n.a
if(s>0){q=A.i(q.$1(s))+" \u09ac\u09c7\u09b6\u09bf"
p=A.i(n.a.$1(s))+" more"
q=$.a?q:p}else{p=-s
q=A.i(q.$1(p))+" \u0995\u09ae"
p=A.i(n.a.$1(p))+" less"
q=$.a?q:p}}return new A.e_([q,n.b,l,r])},
$S:60}
A.h9.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.hb.prototype={
$2(a,b){var s,r,q="owes_us_p",p=t.P
p.a(a)
p.a(b)
p=this.a
s=B.c.u(A.oO(p,a),A.oO(p,b))
if(s!==0)p=s
else{p=A.o(b.h(0,q))
if(p==null)p=0
r=A.o(a.h(0,q))
p=B.c.u(p,r==null?0:r)}return p},
$S:5}
A.ha.prototype={
$1(a){return A.f(a).length!==0},
$S:8}
A.hH.prototype={
$1(a){return B.e.u(A.f(t.P.a(a).h(0,"on")),this.a)>=0},
$S:0}
A.hI.prototype={
$1(a){return B.a.D(this.a,0,new A.hJ(a),t.S)},
$S:9}
A.hJ.prototype={
$2(a,b){return A.e(a)+A.oT(t.P.a(b),this.a)},
$S:6}
A.hQ.prototype={
$2(a,b){var s,r=t.P
r.a(a)
r.a(b)
r=a.h(0,"on")
r=A.i(r==null?"":r)
s=b.h(0,"on")
return B.e.u(r,A.i(s==null?"":s))},
$S:5}
A.hK.prototype={
$3$times(a,b,c){var s,r,q=this.a,p=-a,o=A.T(q,p-6),n=A.T(q,p)
p=A.oS(this.b)
q=p.$ti
s=q.i("B<h.E>")
r=A.Y(new A.B(p,q.i("t(h.E)").a(new A.hL(o,n,b)),s),s.i("q.E"))
if(r.length<3)q=null
else{q=t.t
p=A.b([B.a.D(r,0,new A.hM(b),t.S),c],q)
q=A.b([r.length],q)
q=A.D(A.m(p),A.m(q))}return q},
$2(a,b){return this.$3$times(a,b,1)},
$S:66}
A.hL.prototype={
$1(a){var s
t.P.a(a)
s=A.f(a.h(0,"on"))
return B.e.u(s,this.a)>=0&&B.e.u(s,this.b)<=0&&A.oT(a,this.c)>0},
$S:0}
A.hM.prototype={
$2(a,b){return A.e(a)+A.oT(t.P.a(b),this.a)},
$S:6}
A.hN.prototype={
$2(a,b){var s=t.f
s.a(a)
s.a(b)
return B.c.u(A.e(a.h(0,"day")),A.e(b.h(0,"day")))},
$S:67}
A.hO.prototype={
$1(a){return A.e(t.f.a(a).h(0,"day"))<=this.a},
$S:25}
A.hP.prototype={
$1(a){return A.e(t.f.a(a).h(0,"day"))>this.a},
$S:25}
A.ov.prototype={
$2(a,b){var s=this.a,r=s.$ti
return new A.B(s,r.i("t(h.E)").a(new A.ow(this.b,a)),r.i("B<h.E>")).D(0,0,new A.ox(b),t.S)},
$S:26}
A.ow.prototype={
$1(a){return B.c.q(A.A(A.f(t.P.a(a).h(0,"on"))+"T00:00:00Z").L(A.A(this.a+"T00:00:00Z")).a,864e8)<=this.b},
$S:0}
A.ox.prototype={
$2(a,b){var s
A.e(a)
s=A.o(t.P.a(b).h(0,this.a))
return a+(s==null?0:s)},
$S:6}
A.ou.prototype={
$0(){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b,i=k.length
if(!(j<i))return A.j(k,j)
s=k[j]
if(j===i-1)r=s
else{++j
if(!(j<i))return A.j(k,j)
r=k[j]}k=l.c
j=s.a
i=k===j
q=s.b
if(!i){p=r.b
o=t.t
n=A.b([Math.abs(p-q),k-j],o)
o=A.b([r.a-j],o)
o=A.D(A.m(n),A.m(o))
q+=o*(p<q?-1:1)}m=l.d?l.e.$2(k,"feed_g"):0
j=null
if(!(m===0)){p=l.e
o=p.$2(k,"dead")
if(typeof o!=="number")return A.ay(o)
p=p.$2(k,"culled")
if(typeof p!=="number")return A.ay(p)
p=(l.f-o-p)*q
if(p>0){j=t.t
o=A.b([m,100],j)
j=A.b([p],j)
j=A.D(A.m(o),A.m(j))}}return new A.e6([k,j,q,null,i])},
$S:97}
A.l.prototype={
b4(a){var s,r,q,p
t.P.a(a)
s=this.as
A:{if(s==null){r=!0
break A}q=s.a
p=s.b
r=p.length<=0
if(r){r=a.h(0,q)!=null
break A}r=B.a.A(p,a.h(0,q))
break A}return r},
au(){var s,r,q,p,o,n,m=this,l=A.b([],t.fy)
for(s=m.y,r=s.length,q=t.N,p=t.T,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){n=s[o]
l.push(A.p(["value",n.b,"words",n.c,"icon",n.a],q,p))}s=A.b([],t.X)
for(r=m.Q,p=r.length,o=0;o<r.length;r.length===p||(0,A.F)(r),++o)s.push(r[o].au())
return A.p(["key",m.a,"title",m.b,"kind",m.c,"must",m.d,"unit",m.e,"places",m.f,"icon",m.w,"hint",m.x,"choices",l,"of",m.z,"lines",s,"least",m.r],q,t.z)}}
A.O.prototype={
au(){var s,r,q,p=this,o=A.b([],t.X)
for(s=p.f,r=s.length,q=0;q<s.length;s.length===r||(0,A.F)(s),++q)o.push(s[q].au())
return A.p(["type",p.a,"can",p.b,"icon",p.c,"title",p.d,"words",p.e,"dated",p.w,"asks",o],t.N,t.z)}}
A.iW.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.iX.prototype={
$1(a){return this.a.h(0,A.f(a))!=null},
$S:8}
A.i3.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=null
t.P.a(a)
s=$.a
r=s?"\u0995\u09c7 \u09ac\u09be \u0995\u09c0 \u09a2\u09c1\u0995\u09b2":"Who or what came in"
s=s?"\u0995\u09c0 \u098f\u09b8\u09c7\u099b\u09c7?":"What came?"
q=A.aR("visitor",A.b(["person","vehicle","trays"],t.s))
p=$.a
o=p?"\u09a8\u09be\u09ae \u09ac\u09be \u0997\u09be\u09a1\u09bc\u09bf\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0":"Name, or number of the vehicle"
n=p?"\u0986\u0997\u09c7 \u0985\u09a8\u09cd\u09af \u0996\u09be\u09ae\u09be\u09b0\u09c7 \u0997\u09bf\u09af\u09bc\u09c7\u099b\u09bf\u09b2?":"Was it at another farm before?"
m=p?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7?":"Was it disinfected?"
l=p?"\u0995\u09c7\u09a8 \u098f\u09b8\u09c7\u099b\u09c7":"What for"
k=p?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
p=p?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7":"Which shed"
return new A.O("visitor.save","daily","ui/users-three",r,j,A.b([new A.l("what",s,"pick",!0,"",0,0,j,j,q,j,B.b,j),new A.l("who",o,"text",!0,"",0,0,j,j,B.d,j,B.b,j),new A.l("other_farm",n,"yes",!1,"",0,0,j,j,B.d,j,B.b,j),new A.l("cleaned",m,"yes",!1,"",0,0,j,j,B.d,j,B.b,j),new A.l("why",l,"text",!1,"",0,0,j,k,B.d,j,B.b,j),new A.l("unit_id",p,"unit",!1,"",0,0,j,j,B.d,j,B.b,j)],t.M),!0,!0)},
$S:1}
A.i4.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
t.P.a(a)
s=$.a
r=s?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list of the week"
s=s?"\u0998\u09c1\u09b0\u09c7 \u09a6\u09c7\u0996\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"Walk round and write"
q=A.b([],t.Q)
for(p=0;p<8;++p){o=B.dK[p]
q.push(new A.ax(l,o,A.oX(o)))}n=$.a
m=n?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1":"Which shed"
n=n?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09c1\u09b0\u09cb \u0996\u09be\u09ae\u09be\u09b0":"Empty means the whole farm"
n=A.b([new A.l("checks",s,"checks",!0,"",0,0,l,l,q,l,B.b,l),new A.l("unit_id",m,"unit",!1,"",0,0,l,n,B.d,l,B.b,l),A.aq(1)],t.M)
return new A.O("safety.save","daily","ui/list-checks",r,$.a?"\u09af\u09be \u09a6\u09c7\u0996\u09c7\u09a8\u09a8\u09bf \u09a4\u09be \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8\u0964 \u0996\u09be\u09b2\u09bf \u0998\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0\u09c7 \u09a7\u09b0\u09be \u09b9\u09af\u09bc \u09a8\u09be\u0964":"Leave out what you did not look at. It does not count.",n,!0,!0)},
$S:1}
A.i5.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=null
t.P.a(a)
s=$.a
r=s?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be":"Keep apart"
s=s?"\u0995\u09c7\u09a8?":"Why?"
q=A.aR("isolate",A.b(["new","sick","suspect"],t.s))
p=$.a
o=p?"\u0995\u09be\u0995\u09c7":"Whom"
n=p?"\u0995\u09a4 \u09a4\u09be\u09b0\u09bf\u0996 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Until which day"
m=p?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09af\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09b2\u09c7\u09a8":"As long as the vet says"
l=p?"\u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Who was told"
p=p?"\u09b8\u09a8\u09cd\u09a6\u09c7\u09b9 \u09b9\u09b2\u09c7 \u0989\u09aa\u099c\u09c7\u09b2\u09be \u09aa\u09cd\u09b0\u09be\u09a3\u09bf\u09b8\u09ae\u09cd\u09aa\u09a6 \u0985\u09ab\u09bf\u09b8\u09c7 \u099c\u09be\u09a8\u09be\u09a8":"When in doubt tell the livestock office"
return new A.O("isolate.save","look","ui/lock-key",r,k,A.b([new A.l("why",s,"pick",!0,"",0,0,k,k,q,k,B.b,k),new A.l("about",o,"about",!0,"",0,0,k,k,B.d,k,B.b,k),new A.l("until",n,"ahead",!1,"",0,0,k,m,B.d,k,B.b,k),new A.l("told",l,"text",!1,"",0,0,k,p,B.d,k,B.b,k),A.aq(1)],t.M),!0,!0)},
$S:1}
A.ih.prototype={
$1(a){var s,r,q,p,o,n,m,l,k="ui/lightning",j=null,i="minutes",h="number"
t.P.a(a)
s=$.a
r=s?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u099b\u09bf\u09b2 \u09a8\u09be":"Power cut"
q=s?"\u0995\u09a4\u0995\u09cd\u09b7\u09a3 \u099b\u09bf\u09b2 \u09a8\u09be":"For how long"
p=s?"\u09ae\u09bf\u09a8\u09bf\u099f":i
o=s?"\u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0 \u099a\u09b2\u09c7\u099b\u09c7":"The generator ran"
n=s?"\u09ae\u09bf\u09a8\u09bf\u099f":i
m=s?"\u09a1\u09bf\u099c\u09c7\u09b2 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"Diesel used"
l=s?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
s=s?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7":"Which shed"
return new A.O("power.save","daily",k,r,j,A.b([new A.l(i,q,h,!0,p,0,1,"ui/clock-counter-clockwise",j,B.d,j,B.b,j),new A.l("generator_min",o,h,!1,n,0,0,k,j,B.d,j,B.b,j),new A.l("diesel_ml",m,h,!1,l,3,0,"ui/drop",j,B.d,j,B.b,j),new A.l("unit_id",s,"unit",!1,"",0,0,j,j,B.d,j,B.b,j),A.aq(1)],t.M),!0,!0)},
$S:1}
A.it.prototype={
$1(a){var s,r,q,p,o,n,m=null,l="number"
t.P.a(a)
s=$.a
r=s?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u09ac\u09be\u09a4\u09be\u09b8":"Air of the shed"
q=s?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1":"Which shed"
p=s?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be":"Temperature"
o=s?"\u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be":"Humidity"
n=s?"\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be":"Ammonia"
s=s?"\u09ae\u09be\u09aa\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09a5\u09be\u0995\u09b2\u09c7":"When you have a meter"
return new A.O("air.save","daily","ui/wind",r,m,A.b([new A.l("unit_id",q,"unit",!0,"",0,0,m,m,B.d,m,B.b,m),new A.l("temp_c10",p,l,!1,"\xb0C",1,0,"ui/thermometer-simple",m,B.d,m,B.b,m),new A.l("humid",o,l,!1,"%",0,0,"ui/drop",m,B.d,m,B.b,m),new A.l("ammonia_x10",n,l,!1,"ppm",1,0,"ui/wind",s,B.d,m,B.b,m)],t.M),!0,!0)},
$S:1}
A.iE.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=null,h="what"
t.P.a(a)
s=$.a
r=s?"\u0997\u09cb\u09ac\u09b0, \u09b2\u09bf\u099f\u09be\u09b0 \u0993 \u09ae\u09c3\u09a4\u09a6\u09c7\u09b9":"Dung, litter and the dead"
s=s?"\u0995\u09c0?":"What?"
q=t.s
p=A.aR("waste",A.b(["dung","litter","dead"],q))
o=$.a?"\u0995\u09c0 \u0995\u09b0\u09be \u09b9\u09b2\u09cb?":"What was done with it?"
q=A.aR("way",A.b(["buried","burnt","compost","biogas","field","sold","given"],q))
n=$.a
m=n?"\u0993\u099c\u09a8":"Weight"
l=n?"\u0995\u09c7\u099c\u09bf":"kg"
k=n?"\u0995\u09a4\u099f\u09bf":"How many"
j=n?"\u099f\u09bf":""
n=n?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7\u09b0":"From which shed"
n=A.b([new A.l(h,s,"pick",!0,"",0,0,i,i,p,i,B.b,i),new A.l("way",o,"pick",!0,"",0,0,i,i,q,i,B.b,i),new A.l("g",m,"number",!1,l,3,0,"farm/weigh",i,B.d,i,B.b,new A.y(h,["dung","litter"])),new A.l("count",k,"number",!1,j,0,0,"farm/heap",i,B.d,i,B.b,new A.y(h,["dead"])),new A.l("unit_id",n,"unit",!1,"",0,0,i,i,B.d,i,B.b,i),A.aq(1)],t.M)
return new A.O("waste.save","daily","ui/recycle",r,$.a?'\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u0995\u09b0\u09b2\u09c7 \u099f\u09be\u0995\u09be\u099f\u09be "\u0985\u09a8\u09cd\u09af \u09ac\u09bf\u0995\u09cd\u09b0\u09bf"-\u09a4\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964':"Money for it is written under other sales.",n,!0,!0)},
$S:1}
A.iP.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=null
t.P.a(a)
s=$.a
r=s?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09ae\u09a8\u09c7 \u09b9\u099a\u09cd\u099b\u09c7":"Something looks ill"
q=s?"\u0995\u09be\u09b0":"Who"
s=s?"\u0995\u09c0 \u09a6\u09c7\u0996\u099b\u09c7\u09a8?":"What do you see?"
p=A.b([],t.Q)
o=A.b([],t.s)
if(A.qx(a,B.D))B.a.B(o,B.dq)
if(A.qx(a,B.v))B.a.B(o,B.dw)
n=o.length
m=0
for(;m<o.length;o.length===n||(0,A.F)(o),++m){l=o[m]
k=A.j5(l)
p.push(new A.ax(A.uR(l),l,k))}o=$.a
n=o?"\u0995\u09ac\u09c7 \u09a5\u09c7\u0995\u09c7":"Since when"
k=o?"\u0995\u09a4\u099f\u09bf\u09b0":"How many"
o=o?"\u099f\u09bf":""
o=A.b([new A.l("about",q,"about",!0,"",0,0,j,j,B.d,j,B.b,j),new A.l("signs",s,"many",!0,"",0,0,j,j,p,j,B.b,j),new A.l("since",n,"day",!1,"",0,0,j,j,B.d,j,B.b,j),new A.l("count",k,"number",!1,o,0,0,"farm/heap",j,B.d,j,B.b,j),A.aq(3)],t.M)
return new A.O("sick.save","daily","ui/stethoscope",r,$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09b0\u09cb\u0997\u09c7\u09b0 \u09a8\u09be\u09ae \u09ac\u09be \u0993\u09b7\u09c1\u09a7 \u09ac\u09b2\u09c7 \u09a8\u09be\u0964 \u098f\u0987 \u09b2\u09c7\u0996\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09aa\u09be\u09a0\u09be\u09a4\u09c7 \u09aa\u09be\u09b0\u09ac\u09c7\u09a8\u0964":"The app names no disease and no medicine. You can send this to your vet.",o,!0,!0)},
$S:1}
A.iS.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",d="Optional"
t.P.a(a)
s=$.a
r=s?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09a4\u09a6\u09a8\u09cd\u09a4":"Why it died"
q=s?"\u0995\u09be\u09b0":"Who"
p=s?"\u0995\u09c0 \u09a6\u09c7\u0996\u09be \u0997\u09c7\u099b\u09c7":"What was seen"
o=s?"\u0995\u09a4\u099f\u09bf":"How many"
n=s?"\u099f\u09bf":""
m=s?"\u0995\u09c0 \u09a8\u09ae\u09c1\u09a8\u09be":"Which sample"
l=s?e:d
k=s?"\u0995\u09cb\u09a8 \u09b2\u09cd\u09af\u09be\u09ac\u09c7":"Which laboratory"
j=s?e:d
i=s?"\u09aa\u09be\u09a0\u09be\u09a8\u09cb\u09b0 \u09a6\u09bf\u09a8":"Sent on"
h=s?"\u09b2\u09cd\u09af\u09be\u09ac\u09c7\u09b0 \u09ab\u09b2":"What the laboratory found"
g=s?"\u098f\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"When it comes"
s=s?"\u09ab\u09b2 \u0986\u09b8\u09be\u09b0 \u09a6\u09bf\u09a8":"Result came on"
return new A.O("inquiry.save","look","farm/vial",r,f,A.b([new A.l("about",q,"about",!0,"",0,0,f,f,B.d,f,B.b,f),new A.l("seen",p,"long",!0,"",0,0,f,f,B.d,f,B.b,f),new A.l("count",o,"number",!1,n,0,0,"farm/heap",f,B.d,f,B.b,f),new A.l("sample",m,"text",!1,"",0,0,f,l,B.d,f,B.b,f),new A.l("lab",k,"text",!1,"",0,0,f,j,B.d,f,B.b,f),new A.l("sent_on",i,"day",!1,"",0,0,f,f,B.d,f,B.b,f),new A.l("result",h,"long",!1,"",0,0,f,g,B.d,f,B.b,f),new A.l("result_on",s,"day",!1,"",0,0,f,f,B.d,f,B.b,new A.y("result",[]))],t.M),!0,!0)},
$S:1}
A.iT.prototype={
$1(a){var s,r,q,p,o,n,m=null
t.P.a(a)
s=$.a
r=s?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6":"Advice of the vet"
q=s?"\u0995\u09c0 \u0995\u09b0\u09a4\u09c7 \u09b9\u09ac\u09c7":"What to do"
p=s?"\u0995\u09c7 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"Who said it"
o=s?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
n=s?"\u0995\u09be\u09b0 \u099c\u09a8\u09cd\u09af":"For whom"
s=s?"\u0995\u09a4 \u09a4\u09be\u09b0\u09bf\u0996 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Until which day"
return new A.O("advice.save","treat","ui/stethoscope",r,m,A.b([new A.l("text",q,"long",!0,"",0,0,m,m,B.d,m,B.b,m),new A.l("by",p,"text",!1,"",0,0,m,o,B.d,m,B.b,m),new A.l("about",n,"about",!1,"",0,0,m,m,B.d,m,B.b,m),new A.l("until",s,"ahead",!1,"",0,0,m,m,B.d,m,B.b,m)],t.M),!0,!0)},
$S:1}
A.iU.prototype={
$1(a){var s,r,q,p,o=null,n="medicine",m="text",l="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",k="Optional",j="number",i="days",h="ui/lock-key",g="item_id"
t.P.a(a)
s=$.a
r=s?"\u0993\u09b7\u09c1\u09a7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Medicine given"
q=A.b([new A.l("about",s?"\u0995\u09be\u0995\u09c7":"To whom","about",!0,"",0,0,o,o,B.d,o,B.b,o)],t.M)
B.a.B(q,A.qy(a,n,$.a?"\u0985\u09a8\u09c1\u09ae\u09cb\u09a6\u09bf\u09a4 \u09a4\u09be\u09b2\u09bf\u0995\u09be \u09a5\u09c7\u0995\u09c7":"From the approved list"))
q.push(new A.l(n,$.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09a8\u09be\u09ae":"Name of the medicine",m,!0,"",0,0,o,o,B.d,o,B.b,o))
s=$.a
p=s?"\u0995\u09c7\u09a8":"Why"
q.push(new A.l("reason",p,m,!1,"",0,0,o,s?l:k,B.d,o,B.b,o))
s=$.a
p=s?"\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u09af\u09c7\u09ad\u09be\u09ac\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b2\u09bf\u0996\u09c7\u099b\u09c7\u09a8":"Dose, as the vet wrote it"
q.push(new A.l("dose",p,m,!1,"",0,0,o,s?l:k,B.d,o,B.b,o))
s=$.a
p=s?"\u0995\u09be\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6\u09c7":"Advised by"
q.push(new A.l("advised_by",p,m,!1,"",0,0,o,s?l:k,B.d,o,B.b,o))
q.push(new A.l("antibiotic",$.a?"\u0985\u09cd\u09af\u09be\u09a8\u09cd\u099f\u09bf\u09ac\u09be\u09af\u09bc\u09cb\u099f\u09bf\u0995?":"Is it an antibiotic?","yes",!1,"",0,0,o,o,B.d,o,B.b,o))
q.push(new A.l("starts_on",$.a?"\u09b6\u09c1\u09b0\u09c1\u09b0 \u09a6\u09bf\u09a8":"First day","any",!0,"",0,0,o,o,B.d,o,B.b,o))
q.push(new A.l("last_dose_on",$.a?"\u09b6\u09c7\u09b7 \u09a1\u09cb\u099c\u09c7\u09b0 \u09a6\u09bf\u09a8":"Day of the last dose","any",!0,"",0,0,o,o,B.d,o,B.b,o))
s=$.a
p=s?"\u09ae\u09be\u0982\u09b8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No meat for"
q.push(new A.l("meat_days",p,j,!1,s?"\u09a6\u09bf\u09a8":i,0,0,h,o,B.d,o,B.b,o))
s=$.a
p=s?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No milk for"
q.push(new A.l("milk_days",p,j,!1,s?"\u09a6\u09bf\u09a8":i,0,0,h,o,B.d,o,B.b,o))
s=$.a
p=s?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No eggs for"
q.push(new A.l("egg_days",p,j,!1,s?"\u09a6\u09bf\u09a8":i,0,0,h,o,B.d,o,B.b,o))
s=$.a
p=s?"\u098f\u0987 \u09a6\u09bf\u09a8\u0997\u09c1\u09b2\u09cb \u0995\u09cb\u09a5\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Where these days are written"
q.push(new A.l("period_source",p,m,!1,"",0,0,o,s?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09b2\u09c7\u09ac\u09c7\u09b2 \u09ac\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae":"The label, or the name of the vet",B.d,o,B.b,o))
q.push(new A.l(g,$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09ae\u099c\u09c1\u09a6 \u09a5\u09c7\u0995\u09c7":"From your own store","item",!1,"",0,0,o,o,B.d,n,B.b,o))
s=$.a?"\u0995\u09a4\u099f\u09c1\u0995\u09c1 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"How much was used"
q.push(new A.l("used",s,"qty",!0,"",0,1,o,o,B.d,g,B.b,new A.y(g,[])))
return new A.O("treatment.save","treat","farm/syringe",r,$.a?"\u09b6\u09c7\u09b7 \u09a1\u09cb\u099c\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u09b2\u09c7\u09ac\u09c7\u09b2\u09c7 \u09a5\u09be\u0995\u09c7\u0964 \u099c\u09be\u09a8\u09be \u09a8\u09be \u09a5\u09be\u0995\u09b2\u09c7 \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8: \u09a4\u0996\u09a8 \u099c\u09be\u09a8\u09be \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7 \u09a5\u09be\u0995\u09ac\u09c7\u0964":"The label says for how many days nothing is sold. Leave it empty if you do not know: then sale is held until you do.",q,!0,!1)},
$S:1}
A.iV.prototype={
$1(a){var s,r,q,p=null
t.P.a(a)
s=$.a
r=s?"\u0986\u09b0\u09c7\u0995 \u09a1\u09cb\u099c \u09ae\u099c\u09c1\u09a6 \u09a5\u09c7\u0995\u09c7":"One more dose from the store"
q=s?"\u0995\u09cb\u09a8 \u0993\u09b7\u09c1\u09a7":"Which medicine"
s=s?"\u0995\u09a4\u099f\u09c1\u0995\u09c1":"How much"
return new A.O("treatment.use","treat","farm/syringe",r,p,A.b([new A.l("item_id",q,"item",!0,"",0,0,p,p,B.d,"medicine",B.b,p),new A.l("used",s,"qty",!0,"",0,1,p,p,B.d,"item_id",B.b,p)],t.M),!1,!0)},
$S:1}
A.i6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="text"
t.P.a(a)
s=$.a
r=s?"\u099f\u09bf\u0995\u09be\u09b0 \u09a6\u09bf\u09a8 \u09ac\u09b8\u09be\u09a8\u09cb":"Plan a vaccine"
q=s?"\u0995\u09be\u0995\u09c7":"For whom"
p=s?"\u099f\u09bf\u0995\u09be\u09b0 \u09a8\u09be\u09ae":"Name of the vaccine"
o=s?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8":"On which day"
n=s?"\u0995\u09c0\u09ad\u09be\u09ac\u09c7 \u09a6\u09bf\u09a4\u09c7 \u09b9\u09ac\u09c7":"How it is given"
m=s?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
l=s?"\u0995\u09c7 \u098f\u0987 \u09a6\u09bf\u09a8 \u09a0\u09bf\u0995 \u0995\u09b0\u09c7\u099b\u09c7\u09a8":"Who set this day"
k=s?"\u09af\u09c7\u09ae\u09a8: \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae, \u09b2\u09c7\u09ac\u09c7\u09b2":"Such as the vet, the label"
j=s?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u09aa\u09b0 \u09aa\u09b0 \u0986\u09ac\u09be\u09b0":"Again after"
i=s?"\u09a6\u09bf\u09a8":"days"
s=s?"\u098f\u0995\u09ac\u09be\u09b0\u09c7\u09b0 \u09b9\u09b2\u09c7 \u0996\u09be\u09b2\u09bf":"Empty when it is once"
return new A.O("vaccine.save","vaccine.plan","farm/vial",r,h,A.b([new A.l("about",q,"about",!0,"",0,0,h,h,B.d,h,B.b,h),new A.l("name",p,g,!0,"",0,0,h,h,B.d,h,B.b,h),new A.l("due_on",o,"ahead",!0,"",0,0,h,h,B.d,h,B.b,h),new A.l("way",n,g,!1,"",0,0,h,m,B.d,h,B.b,h),new A.l("source",l,g,!0,"",0,0,h,k,B.d,h,B.b,h),new A.l("repeat_days",j,"number",!1,i,0,0,"ui/arrows-clockwise",s,B.d,h,B.b,h)],t.M),!0,!1)},
$S:1}
A.i7.prototype={
$1(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="farm/vial",d=null,c="number",b="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",a="Optional"
t.P.a(a0)
s=$.a
r=s?"\u099f\u09bf\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Vaccine given"
q=s?"\u0995\u09a4\u099f\u09bf\u0995\u09c7":"To how many"
p=s?"\u099f\u09bf":""
o=s?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09ae\u099c\u09c1\u09a6 \u09a5\u09c7\u0995\u09c7":"From your own store"
n=s?"\u0995\u09af\u09bc\u099f\u09bf \u09ad\u09be\u09af\u09bc\u09be\u09b2":"Vials"
m=s?"\u099f\u09bf":""
l=s?"\u0996\u09b0\u099a":"Cost"
k=s?"\u099f\u09be\u0995\u09be":"taka"
j=s?"\u09ad\u09be\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a \u09a8\u09ae\u09cd\u09ac\u09b0":"Lot number on the vial"
i=s?b:a
h=s?"\u09ad\u09be\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6":"The vial is good until"
g=s?"\u09b8\u09be\u09b0\u09be \u09aa\u09a5 \u09a0\u09be\u09a8\u09cd\u09a1\u09be\u09af\u09bc \u099b\u09bf\u09b2?":"Was it cold all the way?"
f=s?"\u0995\u09c7 \u09a6\u09bf\u09b2\u09c7\u09a8":"Who gave it"
s=s?b:a
return new A.O("vaccine.give","daily",e,r,d,A.b([new A.l("count",q,c,!1,p,0,0,"farm/chick",d,B.d,d,B.b,d),new A.l("item_id",o,"item",!1,"",0,0,d,d,B.d,"vaccine",B.b,d),new A.l("vials",n,c,!1,m,0,0,e,d,B.d,d,B.b,d),new A.l("cost_p",l,c,!1,k,2,0,"ui/coins",d,B.d,d,B.b,new A.y("item_id",[null])),new A.l("lot_no",j,"text",!1,"",0,0,d,i,B.d,d,B.b,d),new A.l("expires_on",h,"any",!1,"",0,0,d,d,B.d,d,B.b,d),new A.l("cold",g,"yes",!1,"",0,0,d,d,B.d,d,B.b,d),new A.l("given_by",f,"text",!1,"",0,0,d,s,B.d,d,B.b,d)],t.M),!1,!0)},
$S:1}
A.i8.prototype={
$1(a){var s,r,q=null
t.P.a(a)
s=$.a
r=s?"\u098f\u0987 \u099f\u09bf\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09ac\u09c7 \u09a8\u09be":"This one is left out"
return new A.O("vaccine.skip","vaccine.plan","ui/x",r,q,A.b([new A.l("reason",s?"\u0995\u09c7\u09a8":"Why","text",!0,"",0,3,q,q,B.d,q,B.b,q)],t.M),!1,!0)},
$S:1}
A.i9.prototype={
$1(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c="what",b="text",a="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",a0="Optional",a1="ui/lock-key"
t.P.a(a2)
s=$.a
r=s?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995 \u0993 \u0996\u09c1\u09b0 \u0995\u09be\u099f\u09be":"Worms and hooves"
s=s?"\u0995\u09c0?":"What?"
q=A.aR("care",A.b(["worms","hooves","other"],t.s))
p=$.a
o=p?"\u0995\u09cb\u09a8 \u0995\u09cb\u09a8 \u09aa\u09b6\u09c1":"Which animals"
n=p?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09a8\u09be\u09ae":"Name of the medicine"
m=p?"\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u09af\u09c7\u09ad\u09be\u09ac\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"Dose, as the vet said"
l=p?a:a0
k=p?"\u0995\u09be\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6\u09c7":"Advised by"
j=p?a:a0
i=p?"\u09ae\u09be\u0982\u09b8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No meat for"
h=p?"\u09a6\u09bf\u09a8":"days"
g=p?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No milk for"
f=p?"\u09a6\u09bf\u09a8":"days"
e=p?"\u098f\u0987 \u09a6\u09bf\u09a8\u0997\u09c1\u09b2\u09cb \u0995\u09cb\u09a5\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Where these days are written"
p=p?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09b2\u09c7\u09ac\u09c7\u09b2 \u09ac\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae":"The label, or the name of the vet"
return new A.O("herd.care","look","farm/cow",r,d,A.b([new A.l(c,s,"pick",!0,"",0,0,d,d,q,d,B.b,d),new A.l("animals",o,"animals",!0,"",0,0,d,d,B.d,d,B.b,d),new A.l("medicine",n,b,!0,"",0,0,d,d,B.d,d,B.b,new A.y(c,["worms"])),new A.l("dose",m,b,!1,"",0,0,d,l,B.d,d,B.b,new A.y(c,["worms"])),new A.l("advised_by",k,b,!1,"",0,0,d,j,B.d,d,B.b,new A.y(c,["worms"])),new A.l("meat_days",i,"number",!1,h,0,0,a1,d,B.d,d,B.b,new A.y(c,["worms"])),new A.l("milk_days",g,"number",!1,f,0,0,a1,d,B.d,d,B.b,new A.y(c,["worms"])),new A.l("period_source",e,b,!1,"",0,0,d,p,B.d,d,B.b,new A.y(c,["worms"])),A.aq(1)],t.M),!1,!0)},
$S:1}
A.ia.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="kind"
t.P.a(a)
s=$.a
r=s?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"A thing in the store"
s=s?"\u0995\u09c0?":"What is it?"
q=A.aR("item",B.eS)
p=$.a
o=p?"\u09a8\u09be\u09ae":"Name"
n=p?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Maker"
m=p?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
l=p?"\u098f\u0995 \u09ac\u09b8\u09cd\u09a4\u09be\u09af\u09bc":"One bag holds"
k=p?"\u0995\u09c7\u099c\u09bf":"kg"
j=p?"\u098f\u0995 \u09ad\u09be\u09af\u09bc\u09be\u09b2\u09c7":"One vial holds"
i=p?"\u09a1\u09cb\u099c":"doses"
h=p?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09b2\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7":"Tell me below"
p=p?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be\u09af\u09bc \u09b0\u09be\u0996\u09a4\u09c7 \u09b9\u09af\u09bc?":"Must it be kept cold?"
return new A.O("item.save","buy","farm/feed-sack",r,g,A.b([new A.l(f,s,"pick",!0,"",0,0,g,g,q,g,B.b,g),new A.l("name",o,"text",!0,"",0,0,g,g,B.d,g,B.b,g),new A.l("maker",n,"text",!1,"",0,0,g,m,B.d,g,B.b,g),new A.l("pack",l,"number",!1,k,3,0,"farm/weigh",g,B.d,g,B.b,new A.y(f,["feed"])),new A.l("pack",j,"number",!1,i,0,0,"farm/vial",g,B.d,g,B.b,new A.y(f,["vaccine"])),new A.l("low_qty",h,"qty",!1,"",0,0,"ui/bell",g,B.d,f,B.b,g),new A.l("cold",p,"yes",!1,"",0,0,g,g,B.d,g,B.b,new A.y(f,["medicine","vaccine"]))],t.M),!0,!1)},
$S:1}
A.ib.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=null
t.P.a(a)
s=$.a
r=s?"\u0995\u09c7\u09a8\u09be":"Bought"
q=s?"\u0995\u09c0 \u0995\u09bf\u09a8\u09b2\u09c7\u09a8":"What you bought"
p=s?"\u0995\u09a4\u099f\u09c1\u0995\u09c1":"How much"
o=A.a8("cost_p",s?"\u09ae\u09cb\u099f \u09a6\u09be\u09ae":"Price of all",i,!0)
n=s?"\u09a8\u0997\u09a6\u09c7 \u0995\u09bf\u09a8\u09b2\u09c7 \u09ae\u09cb\u099f \u0995\u09a4 \u09b9\u09a4\u09cb":"What all of it costs in cash"
n=A.a8("cash_p",n,s?"\u09ac\u09be\u0995\u09bf\u09a4\u09c7 \u0995\u09c7\u09a8\u09be\u09b0 \u0986\u09b8\u09b2 \u09a6\u09be\u09ae \u09ac\u09c7\u09b0 \u09b9\u09ac\u09c7":"Shows what buying on credit really costs",!1)
m=s?"\u0995\u09a4 \u09a6\u09bf\u09a8\u09c7 \u09b6\u09cb\u09a7":"To be paid within"
l=s?"\u09a6\u09bf\u09a8":"days"
k=s?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6":"Good until"
j=s?"\u09ac\u09cd\u09af\u09be\u099a \u09a8\u09ae\u09cd\u09ac\u09b0":"Lot number"
s=s?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
return new A.O("stock.buy","buy","ui/truck",r,i,A.b([new A.l("item_id",q,"item",!0,"",0,0,i,i,B.d,i,B.b,i),new A.l("qty",p,"qty",!0,"",0,1,i,i,B.d,"item_id",B.b,i),o,new A.l("pay","","pay",!1,"",0,0,i,i,B.d,"cost_p",B.b,i),n,new A.l("credit_days",m,"number",!1,l,0,0,"ui/calendar-blank",i,B.d,i,B.b,new A.y("cash_p",[])),new A.l("expires_on",k,"ahead",!1,"",0,0,i,i,B.d,i,B.b,i),new A.l("lot_no",j,"text",!1,"",0,0,i,s,B.d,i,B.b,i)],t.M),!1,!0)},
$S:1}
A.ic.prototype={
$1(a){var s,r,q,p,o=null
t.P.a(a)
s=$.a
r=s?"\u09ae\u099c\u09c1\u09a6 \u0997\u09c1\u09a8\u09c7 \u09a6\u09c7\u0996\u09be":"Count the store"
q=s?"\u0995\u09cb\u09a8 \u099c\u09bf\u09a8\u09bf\u09b8":"Which thing"
p=s?"\u09b8\u09a4\u09cd\u09af\u09bf \u0995\u09a4 \u0986\u099b\u09c7":"What is really there"
s=s?"\u09a8\u09be \u09ae\u09bf\u09b2\u09b2\u09c7 \u0995\u09c7\u09a8?":"If it differs, why?"
return new A.O("stock.count","buy","ui/scales",r,o,A.b([new A.l("item_id",q,"item",!0,"",0,0,o,o,B.d,o,B.b,o),new A.l("counted",p,"qty",!0,"",0,0,o,o,B.d,"item_id",B.b,o),new A.l("why",s,"pick",!1,"",0,0,o,o,A.aR("why",A.b(["wet","rats","torn","expired","wrong","unknown"],t.s)),o,B.b,o),A.aq(1)],t.M),!1,!0)},
$S:1}
A.id.prototype={
$1(a){var s,r,q,p,o=null
t.P.a(a)
s=$.a
r=s?"\u09ae\u09bf\u09b6\u09cd\u09b0\u09a3\u09c7\u09b0 \u09b0\u09c7\u09b8\u09bf\u09aa\u09bf":"Recipe of a mix"
q=s?"\u09a8\u09be\u09ae":"Name"
p=s?"\u0995\u09cb\u09a8 \u0996\u09be\u09a6\u09cd\u09af \u09a4\u09c8\u09b0\u09bf \u09b9\u09af\u09bc":"Which feed it makes"
s=s?"\u0989\u09aa\u0995\u09b0\u09a3":"Ingredients"
return new A.O("recipe.save","buy","ui/list-checks",r,o,A.b([new A.l("name",q,"text",!0,"",0,0,o,o,B.d,o,B.b,o),new A.l("item_id",p,"item",!0,"",0,0,o,o,B.d,"feed",B.b,o),new A.l("lines",s,"lines",!0,"",0,0,o,o,B.d,o,A.qA(),o)],t.M),!0,!1)},
$S:1}
A.ie.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
t.P.a(a)
s=$.a
r=s?"\u0996\u09be\u09a6\u09cd\u09af \u09ae\u09c7\u09b6\u09be\u09a8\u09cb":"Mix feed"
q=s?"\u0995\u09cb\u09a8 \u0996\u09be\u09a6\u09cd\u09af \u09a4\u09c8\u09b0\u09bf \u09b9\u09b2\u09cb":"Which feed was made"
p=s?"\u0995\u09c0 \u0995\u09c0 \u0997\u09c7\u09b2":"What went in"
o=A.qA()
n=s?"\u09a4\u09c8\u09b0\u09bf \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"What came out"
m=s?"\u0995\u09c7\u099c\u09bf":"kg"
return new A.O("feed.mix","buy","farm/feed-sack",r,l,A.b([new A.l("item_id",q,"item",!0,"",0,0,l,l,B.d,"feed",B.b,l),new A.l("lines",p,"lines",!0,"",0,0,l,l,B.d,l,o,l),new A.l("made_g",n,"number",!0,m,3,1,"farm/weigh",l,B.d,l,B.b,l),A.a8("extra_p",s?"\u09ae\u09c7\u09b6\u09be\u09a8\u09cb\u09b0 \u09ae\u099c\u09c1\u09b0\u09bf":"Paid for the mixing",l,!1),A.bm()],t.M),!1,!0)},
$S:1}
A.ig.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
t.P.a(a)
s=$.a
r=s?"\u0989\u09aa\u0995\u09b0\u09a3\u09c7\u09b0 \u09aa\u09c1\u09b7\u09cd\u099f\u09bf\u09ae\u09be\u09a8":"What an ingredient holds"
q=A.b([new A.l("item_id",s?"\u0995\u09cb\u09a8 \u0989\u09aa\u0995\u09b0\u09a3":"Which ingredient","item",!0,"",0,0,l,l,B.d,"feed",B.b,l)],t.M)
B.a.B(q,A.qy(a,"nutrient",$.a?"\u0985\u09a8\u09c1\u09ae\u09cb\u09a6\u09bf\u09a4 \u09a4\u09be\u09b2\u09bf\u0995\u09be \u09a5\u09c7\u0995\u09c7":"From the approved list"))
for(p=0;p<8;++p){o=B.o[p]
s=A.j4(o)
n=o==="energy"
m=n?"":"%"
n=n?0:2
q.push(new A.l("values."+o,s,"number",!1,m,n,0,"farm/vial",l,B.d,l,B.b,l))}s=$.a
n=s?"\u09ae\u09bf\u09b6\u09cd\u09b0\u09a3\u09c7 \u09b8\u09b0\u09cd\u09ac\u09cb\u099a\u09cd\u099a \u0995\u09a4 \u09ad\u09be\u0997":"At most of the mix"
q.push(new A.l("most_x10",n,"number",!1,"%",1,0,"ui/warning",s?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional",B.d,l,B.b,l))
s=$.a
n=s?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Where it is written"
q.push(new A.l("source",n,"text",!0,"",0,0,l,s?"\u09af\u09c7\u09ae\u09a8: \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae, \u09b2\u09c7\u09ac\u09c7\u09b2":"Such as the vet, the label",B.d,l,B.b,l))
return new A.O("nutrient.save","buy","ui/chart-line-up",r,$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09a8\u09bf\u099c\u09c7 \u09a5\u09c7\u0995\u09c7 \u0995\u09cb\u09a8\u09cb \u09ae\u09be\u09a8 \u099c\u09be\u09a8\u09c7 \u09a8\u09be\u0964 \u09aa\u09cd\u09af\u09be\u0995\u09c7\u099f, \u09b2\u09cd\u09af\u09be\u09ac \u09ac\u09be \u09ac\u09bf\u09b6\u09c7\u09b7\u099c\u09cd\u099e\u09c7\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09ae\u09be\u09a8 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"The app knows no values by itself. Write those of the bag, a laboratory or an expert.",q,!0,!1)},
$S:1}
A.ii.prototype={
$1(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b="text",a="number",a0="\u0995\u09c7\u099c\u09bf",a1="kg"
t.P.a(a2)
s=$.a
r=s?"\u0997\u09b0\u09c1\u09b0 \u0996\u09be\u09a6\u09cd\u09af\u09a4\u09be\u09b2\u09bf\u0995\u09be":"Ration"
q=s?"\u09a8\u09be\u09ae":"Name"
s=s?"\u0995\u09be\u09a6\u09c7\u09b0 \u099c\u09a8\u09cd\u09af?":"For whom?"
p=A.aR("ration",A.b(["milking","dry","heifer","calf","fattening","bull"],t.s))
o=$.a
n=o?"\u0995\u09c0 \u0995\u09c0 \u0996\u09be\u09ac\u09c7":"What they eat"
m=o?"\u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a8\u09be\u09ae":"Name of the feed"
l=o?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u0995\u09cb\u09a8\u099f\u09bf":"Which one in the store"
k=o?"\u09aa\u09cd\u09b0\u09a4\u09bf \u09e7\u09e6\u09e6 \u0995\u09c7\u099c\u09bf \u0993\u099c\u09a8\u09c7":"For each 100 kg of weight"
j=o?a0:a1
i=o?"\u09aa\u09cd\u09b0\u09a4\u09bf \u09b2\u09bf\u099f\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7":"For each litre of milk"
h=o?a0:a1
g=o?"\u09b8\u09ac\u09be\u0987\u0995\u09c7 \u09b8\u09ae\u09be\u09a8":"The same for each"
f=o?a0:a1
e=o?"\u0997\u09be\u09ad\u09bf\u09a8 \u09b9\u09b2\u09c7 \u09ac\u09be\u09a1\u09bc\u09a4\u09bf":"More when pregnant"
o=o?a0:a1
d=t.M
o=A.b([new A.l("name",m,b,!0,"",0,0,c,c,B.d,c,B.b,c),new A.l("item_id",l,"item",!1,"",0,0,c,c,B.d,"feed",B.b,c),new A.l("per_100kg_g",k,a,!1,j,3,0,"farm/weigh",c,B.d,c,B.b,c),new A.l("per_litre_g",i,a,!1,h,3,0,"farm/milk-can",c,B.d,c,B.b,c),new A.l("fixed_g",g,a,!1,f,3,0,"farm/feed-sack",c,B.d,c,B.b,c),new A.l("pregnant_g",e,a,!1,o,3,0,"farm/calf",c,B.d,c,B.b,c)],d)
m=$.a
l=m?"\u09b8\u0995\u09be\u09b2\u09c7 \u0995\u09a4 \u09ad\u09be\u0997":"Part in the morning"
k=m?"\u0995\u09c7 \u09a0\u09bf\u0995 \u0995\u09b0\u09c7 \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8":"Who set it"
m=m?"\u09af\u09c7\u09ae\u09a8: \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae, \u09b2\u09c7\u09ac\u09c7\u09b2":"Such as the vet, the label"
return new A.O("ration.save","buy","farm/hay",r,c,A.b([new A.l("name",q,b,!0,"",0,0,c,c,B.d,c,B.b,c),new A.l("for",s,"pick",!0,"",0,0,c,c,p,c,B.b,c),new A.l("lines",n,"lines",!0,"",0,0,c,c,B.d,c,o,c),new A.l("morning",l,a,!1,"%",0,0,"ui/sun",c,B.d,c,B.b,c),new A.l("source",k,b,!0,"",0,0,c,m,B.d,c,B.b,c)],d),!0,!1)},
$S:1}
A.ij.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=null
t.P.a(a)
s=$.a
r=s?"\u0998\u09be\u09b8\u09c7\u09b0 \u099c\u09ae\u09bf":"Field of grass"
q=s?"\u099c\u09ae\u09bf\u09b0 \u09a8\u09be\u09ae":"Name of the field"
p=s?"\u0995\u09c0 \u0998\u09be\u09b8":"Which grass"
o=s?"\u0995\u09a4 \u09b6\u09a4\u0995":"Size"
n=s?"\u09b6\u09a4\u0995":"decimals"
m=s?"\u0995\u09be\u099f\u09b2\u09c7 \u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u0995\u09cb\u09a8\u099f\u09bf\u09a4\u09c7 \u09af\u09be\u09ac\u09c7":"Into which thing of the store"
l=s?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u09aa\u09b0 \u09aa\u09b0 \u0995\u09be\u099f\u09be":"Cut every"
k=s?"\u09a6\u09bf\u09a8":"days"
s=s?"\u09aa\u09b0\u09c7\u09b0 \u0995\u09be\u099f\u09be\u09b0 \u09a6\u09bf\u09a8":"Next cut"
return new A.O("plot.save","buy","farm/grass",r,j,A.b([new A.l("name",q,"text",!0,"",0,0,j,j,B.d,j,B.b,j),new A.l("crop",p,"text",!0,"",0,0,j,j,B.d,j,B.b,j),new A.l("area_x100",o,"number",!1,n,2,0,"ui/map-trifold",j,B.d,j,B.b,j),new A.l("item_id",m,"item",!1,"",0,0,j,j,B.d,"feed",B.b,j),new A.l("cut_days",l,"number",!1,k,0,0,"ui/arrows-clockwise",j,B.d,j,B.b,j),new A.l("until",s,"ahead",!1,"",0,0,j,j,B.d,j,B.b,j)],t.M),!0,!1)},
$S:1}
A.ik.prototype={
$1(a){var s,r,q,p=null
t.P.a(a)
s=$.a
r=s?"\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be":"Grass cut"
q=s?"\u0995\u09a4 \u0998\u09be\u09b8 \u09b9\u09b2\u09cb":"How much it gave"
return new A.O("plot.cut","daily","farm/grass",r,p,A.b([new A.l("g",q,"number",!0,s?"\u0995\u09c7\u099c\u09bf":"kg",3,1,"farm/weigh",p,B.d,p,B.b,p)],t.M),!1,!0)},
$S:1}
A.il.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
t.P.a(a)
s=$.a
r=s?"\u09b8\u09be\u0987\u09b2\u09c7\u099c":"Silage"
q=s?"\u09a8\u09be\u09ae":"Name"
p=s?"\u0995\u09a4 \u0995\u09c7\u099c\u09bf":"How much"
o=s?"\u0995\u09c7\u099c\u09bf":"kg"
n=s?"\u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8":"Open it on"
m=s?"\u0996\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Opened on"
s=s?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u0995\u09cb\u09a8\u099f\u09bf":"Which thing of the store"
return new A.O("silage.save","buy","farm/silage",r,l,A.b([new A.l("name",q,"text",!0,"",0,0,l,l,B.d,l,B.b,l),new A.l("g",p,"number",!0,o,3,1,"farm/weigh",l,B.d,l,B.b,l),new A.l("until",n,"any",!0,"",0,0,l,l,B.d,l,B.b,l),new A.l("opened_on",m,"day",!1,"",0,0,l,l,B.d,l,B.b,l),new A.l("item_id",s,"item",!1,"",0,0,l,l,B.d,"feed",B.b,l)],t.M),!0,!0)},
$S:1}
A.im.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=null,j="item_id"
t.P.a(a)
s=$.a
r=s?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Order"
q=s?"\u0995\u09be\u09b0 \u0995\u09be\u099b\u09c7":"From whom"
p=s?"\u0995\u09c0 \u0995\u09c0 \u09b2\u09be\u0997\u09ac\u09c7":"What you need"
o=s?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing of the store"
n=s?"\u0995\u09a4 \u099a\u09be\u0987":"How much"
m=s?"\u0995\u09a4 \u098f\u09b8\u09c7\u099b\u09c7":"How much came"
s=s?"\u098f\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"When it comes"
l=t.M
s=A.b([new A.l(j,o,"item",!0,"",0,0,k,k,B.d,k,B.b,k),new A.l("qty",n,"qty",!0,"",0,1,k,k,B.d,j,B.b,k),new A.l("got",m,"qty",!1,"",0,0,k,s,B.d,j,B.b,k)],l)
o=$.a?"\u0995\u09ac\u09c7 \u0986\u09b8\u09be\u09b0 \u0995\u09a5\u09be":"To come on"
return new A.O("order.save","buy","ui/truck",r,k,A.b([new A.l("party_id",q,"party",!1,"",0,0,k,k,B.d,"dealer",B.b,k),new A.l("lines",p,"lines",!0,"",0,0,k,k,B.d,k,s,k),new A.l("until",o,"ahead",!1,"",0,0,k,k,B.d,k,B.b,k),A.aq(1)],l),!0,!0)},
$S:1}
A.io.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="How much"
t.P.a(a)
s=$.a
r=s?"\u098b\u09a3 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"A loan"
q=s?"\u0995\u09c7 \u09a7\u09be\u09b0 \u09a6\u09bf\u09b2\u09c7\u09a8":"Who lent it"
p=A.a8("amount_p",s?"\u0995\u09a4 \u099f\u09be\u0995\u09be":g,h,!0)
o=s?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0 \u098b\u09a3?":"From before the app?"
s=s?"\u09b9\u09cd\u09af\u09be\u0981 \u09b9\u09b2\u09c7 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u09ac\u09be\u09a1\u09bc\u09ac\u09c7 \u09a8\u09be":"Then no money comes in now"
n=A.bm()
m=A.bm()
l=$.a
k=l?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf":"Instalments"
j=l?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8":"Which day"
i=t.M
return new A.O("loan.save","see.money","ui/bank",r,h,A.b([new A.l("party_id",q,"party",!0,"",0,0,h,h,B.d,"lender",B.b,h),p,new A.l("before",o,"yes",!1,"",0,0,h,s,B.d,h,B.b,h),new A.l("account",n.b,"pick",!1,"",0,0,h,h,m.y,h,B.b,new A.y("before",[null,!1])),new A.l("dues",k,"lines",!1,"",0,0,h,h,B.d,h,A.b([new A.l("on",j,"any",!0,"",0,0,h,h,B.d,h,B.b,h),A.a8("p",l?"\u0995\u09a4 \u099f\u09be\u0995\u09be":g,h,!0)],i),h),A.aq(1)],i),!0,!0)},
$S:1}
A.ip.prototype={
$1(a){var s,r,q
t.P.a(a)
s=$.a
r=s?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Pay an instalment"
q=A.a8("amount_p",s?"\u09ae\u09cb\u099f \u09a6\u09bf\u09b2\u09c7\u09a8":"Paid altogether",null,!0)
return new A.O("loan.pay","see.money","ui/bank",r,null,A.b([q,A.a8("interest_p",s?"\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09b8\u09c1\u09a6":"Interest in it",null,!1),A.bm()],t.M),!1,!0)},
$S:1}
A.iq.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=null
t.P.a(a)
s=$.a
r=s?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09ac\u09be \u09b6\u09c7\u09a1":"Machine or shed"
s=s?"\u0995\u09c0?":"What is it?"
q=A.aR("machine",A.b(["machine","building","vehicle","other"],t.s))
p=$.a
o=p?"\u09a8\u09be\u09ae":"Name"
n=A.a8("price_p",p?"\u09a6\u09be\u09ae":"Price",i,!0)
m=p?"\u0995\u09a4 \u09ae\u09be\u09b8 \u099f\u09bf\u0995\u09ac\u09c7":"It lasts for"
l=p?"\u09ae\u09be\u09b8":"months"
k=A.a8("end_p",p?"\u09b6\u09c7\u09b7\u09c7 \u0995\u09a4 \u09a6\u09be\u09ae\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7":"What it brings at the end",i,!1)
j=p?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7 \u0995\u09c7\u09a8\u09be?":"Bought before the app?"
p=p?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u0986\u099b\u09c7":"Where it stands"
p=A.b([new A.l("what",s,"pick",!0,"",0,0,i,i,q,i,B.b,i),new A.l("name",o,"text",!0,"",0,0,i,i,B.d,i,B.b,i),n,new A.l("months",m,"number",!0,l,0,1,"ui/calendar-blank",i,B.d,i,B.b,i),k,new A.l("before",j,"yes",!1,"",0,0,i,i,B.d,i,B.b,i),new A.l("pay","","pay",!1,"",0,0,i,i,B.d,"price_p",B.b,new A.y("before",[null,!1])),new A.l("unit_id",p,"unit",!1,"",0,0,i,i,B.d,i,B.b,i)],t.M)
return new A.O("machine.save","see.money","farm/fan",r,$.a?"\u09a6\u09be\u09ae\u099f\u09bf \u098f\u0995 \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09b9\u09ac\u09c7 \u09a8\u09be, \u09ae\u09be\u09b8\u09c7 \u09ae\u09be\u09b8\u09c7 \u09ad\u09be\u0997 \u09b9\u09af\u09bc\u09c7 \u0996\u09b0\u099a\u09c7 \u0986\u09b8\u09ac\u09c7\u0964":"Its price is no cost of one day. It is spread over the months.",p,!0,!0)},
$S:1}
A.ir.prototype={
$1(a){var s,r,q,p=null
t.P.a(a)
s=$.a
r=s?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0":"Partner"
q=s?"\u09a8\u09be\u09ae":"Name"
s=s?"\u09b2\u09be\u09ad\u09c7\u09b0 \u09ad\u09be\u0997":"Share of the profit"
return new A.O("partner.save","farm.manage","ui/handshake",r,p,A.b([new A.l("name",q,"text",!0,"",0,0,p,p,B.d,p,B.b,p),new A.l("share_x100",s,"number",!0,"%",2,0,"ui/chart-line-up",p,B.d,p,B.b,p)],t.M),!0,!1)},
$S:1}
A.is.prototype={
$1(a){var s,r,q,p,o=null
t.P.a(a)
s=$.a
r=s?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0\u09c7\u09b0 \u099f\u09be\u0995\u09be":"Money of the partner"
q=s?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
p=A.aH("in",s?"\u09ae\u09c2\u09b2\u09a7\u09a8 \u09a6\u09bf\u09b2\u09c7\u09a8":"Put in",o)
p=A.b([p,A.aH("out",s?"\u09a4\u09c1\u09b2\u09b2\u09c7\u09a8":"Took out",o)],t.Q)
return new A.O("partner.move","farm.manage","ui/handshake",r,o,A.b([new A.l("way",q,"pick",!0,"",0,0,o,o,p,o,B.b,o),A.a8("amount_p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",o,!0),A.bm()],t.M),!1,!0)},
$S:1}
A.iu.prototype={
$1(a){var s,r,q,p=null
t.P.a(a)
s=$.a?"\u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7\u09c7 \u099f\u09be\u0995\u09be \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Count at the end of the day"
r=A.bm()
q=A.bm()
return new A.O("purse.count","see.money","ui/coins",s,p,A.b([new A.l("account",r.b,"pick",!0,"",0,0,p,p,q.y,p,B.b,p),A.a8("counted_p",$.a?"\u09b8\u09a4\u09cd\u09af\u09bf \u0995\u09a4 \u0986\u099b\u09c7":"What is really there",p,!0),A.aq(1)],t.M),!1,!0)},
$S:1}
A.iv.prototype={
$1(a){var s,r,q,p,o,n=null,m="amount_p"
t.P.a(a)
s=$.a
r=s?"\u0985\u09a8\u09cd\u09af \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Other sale"
s=s?"\u0995\u09c0 \u09ac\u09c7\u099a\u09b2\u09c7\u09a8?":"What did you sell?"
q=A.aR("sale",A.b(["dung","litter","bags","grass","other"],t.s))
p=$.a
o=A.a8(m,p?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"For how much",n,!0)
p=p?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"Of which batch"
return new A.O("other.sell","sell","ui/hand-coins",r,n,A.b([new A.l("what",s,"pick",!0,"",0,0,n,n,q,n,B.b,n),o,new A.l("pay","","pay",!1,"",0,0,n,n,B.d,m,B.b,n),new A.l("batch_id",p,"batch",!1,"",0,0,n,n,B.d,n,B.b,n),A.aq(1)],t.M),!1,!0)},
$S:1}
A.iw.prototype={
$1(a){var s,r,q,p,o,n=null
t.P.a(a)
s=$.a
r=s?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Money of a debt"
q=s?"\u0995\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7":"With whom"
p=s?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
o=A.aH("receive",s?"\u099f\u09be\u0995\u09be \u09aa\u09c7\u09b2\u09be\u09ae":"Got money",n)
o=A.b([o,A.aH("give",s?"\u099f\u09be\u0995\u09be \u09a6\u09bf\u09b2\u09be\u09ae":"Gave money",n)],t.Q)
return new A.O("debt.pay","expense","ui/coins",r,n,A.b([new A.l("party_id",q,"party",!0,"",0,0,n,n,B.d,n,B.b,n),new A.l("way",p,"pick",!0,"",0,0,n,n,o,n,B.b,n),A.a8("amount_p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",n,!0),A.bm()],t.M),!1,!0)},
$S:1}
A.ix.prototype={
$1(a){var s,r,q,p,o,n=null
t.P.a(a)
s=$.a
r=s?"\u0986\u0997\u09c7\u09b0 \u09ac\u09be\u0995\u09bf":"A debt from before"
q=s?"\u0995\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7":"With whom"
p=s?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
o=A.aH("owes_us",s?"\u0986\u09ae\u09b0\u09be \u09aa\u09be\u09ac":"They owe us",n)
o=A.b([o,A.aH("we_owe",s?"\u0986\u09ae\u09b0\u09be \u09a6\u09c7\u09ac":"We owe them",n)],t.Q)
s=A.b([new A.l("party_id",q,"party",!0,"",0,0,n,n,B.d,n,B.b,n),new A.l("way",p,"pick",!0,"",0,0,n,n,o,n,B.b,n),A.a8("amount_p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",n,!0),A.aq(1)],t.M)
return new A.O("debt.open","see.money","ui/coins",r,$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0 \u09ac\u09be\u0995\u09bf \u098f\u0996\u09be\u09a8\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u09ac\u09a6\u09b2\u09be\u09ac\u09c7 \u09a8\u09be\u0964":"Debts from before you began with the app. No purse changes.",s,!1,!0)},
$S:1}
A.iy.prototype={
$1(a){var s,r,q,p=null
t.P.a(a)
s=$.a
r=s?"\u09aa\u09be\u0993\u09a8\u09be \u09a6\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u09a8\u09be \u0995\u09be\u099f\u09be":"Set one debt against the other"
q=s?"\u0995\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7":"With whom"
q=A.b([new A.l("party_id",q,"party",!0,"",0,0,p,p,B.d,p,B.b,p),A.a8("amount_p",s?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",p,!0)],t.M)
return new A.O("debt.offset","expense","ui/arrows-clockwise",r,$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u09ae\u09c1\u09b0\u0997\u09bf \u09a8\u09bf\u09b2\u09c7 \u09a4\u09be\u09b0 \u09a6\u09be\u09ae \u09a6\u09bf\u09af\u09bc\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09ac\u09be\u0995\u09bf \u09b6\u09cb\u09a7 \u09b9\u09af\u09bc\u0964 \u09b9\u09be\u09a4\u09c7 \u099f\u09be\u0995\u09be \u0986\u09b8\u09c7 \u09a8\u09be\u0964":"When the dealer takes birds, their price pays for the feed. No money changes hands.",q,!1,!0)},
$S:1}
A.iz.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
t.P.a(a)
s=$.a
r=s?"\u09b0\u09cb\u099c\u0995\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"House with daily milk"
q=s?"\u0995\u09be\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"Whose house"
p=s?"\u09b8\u0995\u09be\u09b2\u09c7":"In the morning"
o=s?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
n=s?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7":"In the evening"
m=s?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return new A.O("customer.save","sell","farm/milk-can",r,l,A.b([new A.l("party_id",q,"party",!0,"",0,0,l,l,B.d,"buyer",B.b,l),new A.l("am_ml",p,"number",!0,o,3,0,"ui/sun",l,B.d,l,B.b,l),new A.l("pm_ml",n,"number",!0,m,3,0,"ui/moon-stars",l,B.d,l,B.b,l),A.a8("price_p",s?"\u09b2\u09bf\u099f\u09be\u09b0\u09c7\u09b0 \u09a6\u09be\u09ae":"Price of a litre",l,!0)],t.M),!0,!1)},
$S:1}
A.iA.prototype={
$1(a){var s,r,q,p,o,n=null
t.P.a(a)
s=$.a
r=s?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae \u0993 \u09a8\u09bf\u099c\u09c7\u09b0 \u0996\u09be\u0993\u09af\u09bc\u09be":"Family work and own use"
s=s?"\u0995\u09c0?":"What?"
q=A.aR("own",A.b(["labour","eggs","milk","birds","other"],t.s))
p=$.a
o=A.a8("amount_p",p?"\u09a6\u09be\u09ae \u0995\u09a4 \u09a7\u09b0\u09ac\u09c7\u09a8":"What it is worth",n,!0)
p=p?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"Of which batch"
p=A.b([new A.l("what",s,"pick",!0,"",0,0,n,n,q,n,B.b,n),o,new A.l("batch_id",p,"batch",!1,"",0,0,n,n,B.d,n,B.b,n),A.aq(1)],t.M)
return new A.O("own.save","expense","ui/house-line",r,$.a?"\u098f\u09a4\u09c7 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u0995\u09ae\u09c7 \u09a8\u09be\u0964 \u09b2\u09be\u09ad \u09a6\u09c1\u0987\u09ad\u09be\u09ac\u09c7 \u09a6\u09c7\u0996\u09be\u09ac\u09c7: \u098f\u099f\u09be \u09a7\u09b0\u09c7 \u0986\u09b0 \u09a8\u09be \u09a7\u09b0\u09c7\u0964":"No money moves. The profit is shown both with and without it.",p,!0,!0)},
$S:1}
A.iB.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
t.P.a(a)
s=$.a
r=s?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b8\u0999\u09cd\u0997\u09c7 \u099a\u09c1\u0995\u09cd\u09a4\u09bf":"Contract with a company"
q=s?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a":"Which batch"
p=s?"\u0995\u09cb\u09a8 \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Which company"
o=A.a8("fee_p",s?"\u09aa\u09cd\u09b0\u09a4\u09bf \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Fee for each kilogram",f,!0)
n=s?"\u09ac\u09cb\u09a8\u09be\u09b8 \u0993 \u0995\u09be\u099f\u09be\u09b0 \u09a8\u09bf\u09af\u09bc\u09ae":"Rules for a bonus or a cut"
m=s?"\u099a\u09c1\u0995\u09cd\u09a4\u09bf\u09b0 \u0995\u09be\u0997\u099c\u09c7 \u09af\u09c7\u09ae\u09a8 \u0986\u099b\u09c7":"As the paper of the contract says"
l=s?"\u0995\u09c0 \u09a6\u09c7\u0996\u09c7?":"By what?"
k=A.aH("fcr","FCR",f)
j=t.Q
k=A.b([k,A.aH("death",s?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b9\u09be\u09b0":"Deaths",f)],j)
s=$.a
i=s?"\u0995\u0996\u09a8?":"When?"
h=A.aH("under",s?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09b9\u09b2\u09c7 \u09ac\u09cb\u09a8\u09be\u09b8":"Under this: a bonus",f)
j=A.b([h,A.aH("over",s?"\u098f\u09b0 \u09ac\u09c7\u09b6\u09bf \u09b9\u09b2\u09c7 \u0995\u09be\u099f\u09be":"Over this: a cut",f)],j)
s=$.a
h=s?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1":"Deaths"
g=t.M
g=A.b([new A.l("batch_id",q,"batch",!0,"",0,0,f,f,B.d,f,B.b,f),new A.l("party_id",p,"party",!0,"",0,0,f,f,B.d,"company",B.b,f),o,new A.l("steps",n,"lines",!1,"",0,0,f,m,B.d,f,A.b([new A.l("what",l,"pick",!0,"",0,0,f,f,k,f,B.b,f),new A.l("way",i,"pick",!0,"",0,0,f,f,j,f,B.b,f),new A.l("at_fcr","FCR","number",!0,"",2,1,f,f,B.d,f,B.b,B.hJ),new A.l("at_death",h,"number",!0,"%",1,1,f,f,B.d,f,B.b,B.hI),A.a8("p",s?"\u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0995\u09a4":"For each kilogram",f,!0)],g),f),A.aq(1)],g)
return new A.O("contract.save","see.money","ui/handshake",r,$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u0993 \u0996\u09be\u09a6\u09cd\u09af \u0986\u09aa\u09a8\u09be\u09b0 \u0996\u09b0\u099a \u09a8\u09af\u09bc\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09b8\u09ae\u09af\u09bc \u09a6\u09be\u09ae \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8, \u0986\u09b0 \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u0987 \u099a\u09c1\u0995\u09cd\u09a4\u09bf\u09b0 \u09ad\u09c7\u09a4\u09b0 \u09a5\u09c7\u0995\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"Chicks and feed of the company are no cost of yours. Leave the price of the chicks empty, and write the feed of the company here in the contract.",g,!0,!1)},
$S:1}
A.iC.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=null
t.P.a(a)
s=$.a
r=s?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u099c\u09bf\u09a8\u09bf\u09b8":"Things from the company"
q=s?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
p=A.aH("in",s?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf \u09a6\u09bf\u09b2":"The company brought it",k)
p=A.b([p,A.aH("back",s?"\u09ab\u09c7\u09b0\u09a4 \u0997\u09c7\u09b2":"It went back",k)],t.Q)
s=$.a?"\u0995\u09c0?":"What?"
o=A.aR("item",A.b(["feed","medicine"],t.s))
n=$.a
m=n?"\u09a8\u09be\u09ae":"Name"
l=n?"\u09af\u09c7\u09ae\u09a8: \u09b8\u09cd\u099f\u09be\u09b0\u09cd\u099f\u09be\u09b0":"Such as starter"
n=n?"\u0995\u09a4":"How much"
return new A.O("contract.give","buy","farm/feed-sack",r,k,A.b([new A.l("way",q,"pick",!0,"",0,0,k,k,p,k,B.b,k),new A.l("kind",s,"pick",!0,"",0,0,k,k,o,k,B.b,k),new A.l("name",m,"text",!0,"",0,0,k,l,B.d,k,B.b,k),new A.l("qty",n,"qty",!0,"",0,1,"farm/weigh",k,B.d,"kind",B.b,k)],t.M),!1,!0)},
$S:1}
A.iD.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="number"
t.P.a(a)
s=$.a
r=s?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac":"Account of the company"
q=s?"\u0995\u09a4 \u09ae\u09c1\u09b0\u0997\u09bf \u09a8\u09bf\u09af\u09bc\u09c7\u099b\u09c7":"Birds taken"
p=s?"\u099f\u09bf":""
o=s?"\u09ae\u09cb\u099f \u0993\u099c\u09a8":"Weight"
n=s?"\u0995\u09c7\u099c\u09bf":"kg"
m=s?"\u0995\u09a4 \u0996\u09be\u09a6\u09cd\u09af \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7 \u09ac\u09b2\u099b\u09c7":"Feed it says it gave"
l=s?"\u0995\u09c7\u099c\u09bf":"kg"
k=A.a8("fee_p",s?"\u09aa\u09be\u09b2\u09a8 \u09ab\u09bf":"Fee",g,!0)
j=A.a8("bonus_p",s?"\u09ac\u09cb\u09a8\u09be\u09b8":"Bonus",g,!1)
i=A.a8("cut_p",s?"\u0995\u09be\u099f\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Cut off",g,!1)
h=s?"\u098f\u0996\u09a8 \u0995\u09a4 \u09aa\u09c7\u09b2\u09c7\u09a8":"Paid now"
q=A.b([new A.l("birds",q,f,!1,p,0,0,"farm/chick",g,B.d,g,B.b,g),new A.l("weight_g",o,f,!0,n,3,1,"farm/weigh",g,B.d,g,B.b,g),new A.l("feed_g",m,f,!1,l,3,0,"farm/feed-sack",g,B.d,g,B.b,g),k,j,i,A.a8("paid_p",h,s?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09c1\u09b0\u09cb\u099f\u09be":"Empty means all of it",!1),A.bm(),A.aq(1)],t.M)
return new A.O("contract.settle","see.money","ui/receipt",r,$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0995\u09be\u0997\u099c\u09c7 \u09af\u09be \u0986\u099b\u09c7 \u09a4\u09be\u0987 \u09b2\u09bf\u0996\u09c1\u09a8\u0964 \u0986\u09aa\u09a8\u09be\u09b0 \u0996\u09be\u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09aa\u09be\u09b6\u09be\u09aa\u09be\u09b6\u09bf \u09a6\u09c7\u0996\u09be\u09a8\u09cb \u09b9\u09ac\u09c7\u0964":"Write what the paper of the company says. Your own figures are shown beside it.",q,!1,!0)},
$S:1}
A.iF.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=null
t.P.a(a)
s=$.a?"\u0996\u09be\u09ae\u09be\u09b0 \u09aa\u09b0\u09bf\u09a6\u09b0\u09cd\u09b6\u09a8":"Visit to a farm"
r=A.qv(a)
q=$.a
p=q?"\u0997\u09a1\u09bc \u0993\u099c\u09a8":"Average weight"
o=q?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
n=q?"\u0986\u099c \u09ae\u09c3\u09a4 \u09a6\u09c7\u0996\u09b2\u09c7\u09a8":"Dead today"
m=q?"\u099f\u09bf":""
l=q?"\u0995\u09c0 \u09a6\u09c7\u0996\u09b2\u09c7\u09a8":"What you saw"
k=q?"\u0996\u09be\u09ae\u09be\u09b0\u09bf\u0995\u09c7 \u0995\u09c0 \u09ac\u09b2\u09b2\u09c7\u09a8":"What you told the farmer"
j=q?"\u0996\u09be\u09ae\u09be\u09b0\u09bf \u098f\u099f\u09bf \u09a8\u09bf\u099c\u09c7\u09b0 \u0985\u09cd\u09af\u09be\u09aa\u09c7 \u09a6\u09c7\u0996\u09ac\u09c7\u09a8":"The farmer reads this in their app"
q=q?"\u0986\u09ac\u09be\u09b0 \u0995\u09ac\u09c7 \u09af\u09be\u09ac\u09c7\u09a8":"Next visit"
return new A.O("visit.save","visit","ui/note-pencil",s,i,A.b([r,new A.l("avg_g",p,"number",!1,o,0,0,"farm/weigh",i,B.d,i,B.b,i),new A.l("dead",n,"number",!1,m,0,0,"ui/warning",i,B.d,i,B.b,i),new A.l("seen",l,"long",!1,"",0,0,i,i,B.d,i,B.b,i),new A.l("advice",k,"long",!1,"",0,0,i,j,B.d,i,B.b,i),new A.l("until",q,"ahead",!1,"",0,0,i,i,B.d,i,B.b,i)],t.M),!0,!0)},
$S:1}
A.iG.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null
t.P.a(a)
s=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09a4\u09cb\u09b2\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan to lift birds"
r=A.qv(a)
q=$.a
p=q?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8":"Which day"
o=q?"\u0995\u09a4\u099f\u09bf":"How many"
n=q?"\u099f\u09bf":""
m=q?"\u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995 \u0993\u099c\u09a8":"Weight, about"
l=q?"\u0995\u09c7\u099c\u09bf":"kg"
k=q?"\u0997\u09be\u09a1\u09bc\u09bf":"Vehicle"
j=q?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
i=q?"\u0995\u09cd\u09b0\u09c7\u09a4\u09be":"Buyer"
q=q?"\u0996\u09be\u09ae\u09be\u09b0\u09bf \u098f\u099f\u09bf \u09a6\u09c7\u0996\u09ac\u09c7\u09a8 \u09a8\u09be":"The farmer does not see this"
return new A.O("lift.save","lift","ui/truck",s,h,A.b([r,new A.l("until",p,"any",!0,"",0,0,h,h,B.d,h,B.b,h),new A.l("birds",o,"number",!0,n,0,1,"farm/chick",h,B.d,h,B.b,h),new A.l("g",m,"number",!1,l,3,0,"farm/weigh",h,B.d,h,B.b,h),new A.l("vehicle",k,"text",!1,"",0,0,h,j,B.d,h,B.b,h),new A.l("buyer",i,"text",!1,"",0,0,h,q,B.d,h,B.b,h),A.aq(1)],t.M),!0,!1)},
$S:1}
A.iH.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
t.P.a(a)
s=$.a
r=s?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Compare with the dealer"
q=s?"\u0995\u09cb\u09a8 \u09a1\u09bf\u09b2\u09be\u09b0":"Which dealer"
p=s?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u0996\u09be\u09a4\u09be\u09b0 \u09b2\u09be\u0987\u09a8":"Lines of the dealer\u2019s book"
o=s?"\u09a4\u09be\u09b0\u09bf\u0996":"Day"
n=s?"\u0995\u09c0?":"What?"
m=A.aH("took",s?"\u09ae\u09be\u09b2 \u09a8\u09bf\u09b2\u09be\u09ae":"We took goods",l)
m=A.b([m,A.aH("paid",s?"\u099f\u09be\u0995\u09be \u09ac\u09be \u09ae\u09c1\u09b0\u0997\u09bf \u09a6\u09bf\u09b2\u09be\u09ae":"We paid, or gave birds",l)],t.Q)
s=t.M
return new A.O("statement.save","see.debts","ui/receipt",r,l,A.b([new A.l("party_id",q,"party",!0,"",0,0,l,l,B.d,"dealer",B.b,l),new A.l("lines",p,"lines",!0,"",0,0,l,l,B.d,l,A.b([new A.l("on",o,"day",!0,"",0,0,l,l,B.d,l,B.b,l),new A.l("side",n,"pick",!0,"",0,0,l,l,m,l,B.b,l),A.a8("p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",l,!0)],s),l)],s),!0,!0)},
$S:1}
A.iI.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="text",e="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",d="Optional"
t.P.a(a)
s=$.a
r=s?"\u0995\u09b0\u09cd\u09ae\u09c0 \u09af\u09cb\u0997":"Somebody who works here"
q=s?"\u09a8\u09be\u09ae":"Name"
p=s?"\u0995\u09c0 \u0995\u09be\u099c":"What they do"
o=s?e:d
n=s?"\u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0":"Phone number"
m=s?e:d
l=s?"\u09ac\u09c7\u09a4\u09a8 \u0995\u09c0\u09ad\u09be\u09ac\u09c7":"Paid by"
k=A.aH("month",s?"\u09ae\u09be\u09b8\u09c7":"the month",g)
k=A.b([k,A.aH("day",s?"\u09a6\u09bf\u09a8\u09c7":"the day",g)],t.Q)
s=$.a
j=A.a8("rate_p",s?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",g,!0)
i=s?"\u0995\u09ac\u09c7 \u09a5\u09c7\u0995\u09c7 \u0995\u09be\u099c \u0995\u09b0\u09c7\u09a8":"Works here since"
h=s?"\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09b9\u0993\u09af\u09bc\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09aa\u09be\u0996\u09bf\u09a4\u09c7 \u09ac\u09cb\u09a8\u09be\u09b8":"Bonus for each bird sold"
return new A.O("hand.save","people","ui/user-check",r,g,A.b([new A.l("name",q,f,!0,"",0,0,g,g,B.d,g,B.b,g),new A.l("work",p,f,!1,"",0,0,g,o,B.d,g,B.b,g),new A.l("phone",n,f,!1,"",0,0,g,m,B.d,g,B.b,g),new A.l("pay",l,"pick",!0,"",0,0,g,g,k,g,B.b,g),j,new A.l("from",i,"day",!0,"",0,0,g,g,B.d,g,B.b,g),A.a8("bonus_p",h,s?"\u09ac\u09cd\u09af\u09be\u099a \u09b6\u09c7\u09b7\u09c7 \u09b9\u09bf\u09b8\u09be\u09ac \u09a6\u09c7\u0996\u09be\u09ac\u09c7":"Worked out when a batch ends",!1),A.aq(1)],t.M),!0,!1)},
$S:1}
A.iJ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=null
t.P.a(a)
s=$.a?"\u09b9\u09be\u099c\u09bf\u09b0\u09be":"Who came"
r=A.b([],t.M)
if(A.lg(a).length!==0)r.push(new A.l("all",$.a?"\u09b8\u09ac\u09be\u0987 \u098f\u09b8\u09c7\u099b\u09c7\u09a8?":"Did everybody come?","yes",!0,"",0,0,g,g,B.d,g,B.b,g))
for(q=A.lg(a),p=q.length,o=t.Q,n=0;n<q.length;q.length===p||(0,A.F)(q),++n){m=q[n]
l=A.i(m.h(0,"id"))
k=A.i(m.h(0,"name"))
j=$.a
i=j?"\u098f\u09b8\u09c7\u099b\u09c7\u09a8":"Came"
h=j?"\u0986\u09a7\u09be \u09a6\u09bf\u09a8":"Half a day"
j=j?"\u0986\u09b8\u09c7\u09a8\u09a8\u09bf":"Did not come"
r.push(new A.l("marks."+l,k,"pick",!0,"",0,0,g,g,A.b([new A.ax(g,"2",i),new A.ax(g,"1",h),new A.ax(g,"0",j)],o),g,B.b,B.hh))}if(A.lg(a).length===0)q=$.a?"\u0986\u0997\u09c7 \u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a8\u09be\u09ae \u0993 \u09ac\u09c7\u09a4\u09a8 \u09af\u09cb\u0997 \u0995\u09b0\u09c1\u09a8\u0964":"First add who works here and what they are paid."
else q=g
return new A.O("attend.save","accept","ui/calendar-check",s,q,r,!0,!0)},
$S:1}
A.iK.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
t.P.a(a)
s=$.a
r=s?"\u0995\u09b0\u09cd\u09ae\u09c0\u0995\u09c7 \u099f\u09be\u0995\u09be":"Pay somebody"
s=s?"\u0995\u09c0\u09b8\u09c7\u09b0 \u099f\u09be\u0995\u09be":"What for"
q=t.Q
p=A.b([],q)
for(o=0;o<3;++o){n=B.eU[o]
p.push(new A.ax(e,n,A.po(n)))}m=$.a?"\u0995\u09cb\u09a8 \u09ae\u09be\u09b8\u09c7\u09b0":"For which month"
l=A.b([],q)
for(k=A.lk(a),j=k.length,o=0;o<k.length;k.length===j||(0,A.F)(k),++o){i=k[o]
l.push(new A.ax(e,i,A.kI(i)))}k=$.a?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"For which batch"
q=A.b([],q)
for(j=A.ld(a),h=j.length,o=0;o<j.length;j.length===h||(0,A.F)(j),++o){g=j[o]
q.push(new A.ax(e,A.f(g.h(0,"id")),A.i(g.h(0,"name"))))}j=$.a
h=A.a8("amount_p",j?"\u09ae\u09cb\u099f \u0995\u09a4":"How much in all",e,!0)
f=j?"\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0985\u0997\u09cd\u09b0\u09bf\u09ae \u09a5\u09c7\u0995\u09c7 \u0995\u09be\u099f\u09be":"Of this, taken off the advance"
j=j?"\u099f\u09be\u0995\u09be":"taka"
return new A.O("wage.pay","see.money","ui/hand-coins",r,e,A.b([new A.l("what",s,"pick",!0,"",0,0,e,e,p,e,B.b,e),new A.l("month",m,"pick",!0,"",0,0,e,e,l,e,B.b,B.hK),new A.l("batch_id",k,"choose",!1,"",0,0,"farm/chick",e,q,e,B.b,B.hH),h,new A.l("less_p",f,"number",!1,j,2,0,"ui/coins",e,B.d,e,B.b,B.hL),A.bm(),A.aq(1)],t.M),!1,!0)},
$S:1}
A.iL.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=t.P,k=t.Y.a(l.a(l.a(a).h(0,"farm")).h(0,"settings"))
if(k==null)k=B.i
l=t.c0
s=new A.B(new A.aU([k.h(0,"ill_name"),k.h(0,"ill_phone")],l),l.i("t(q.E)").a(new A.i2()),l.i("B<q.E>")).G(0,", ")
l=$.a
r=l?"\u0995\u09b0\u09cd\u09ae\u09c0 \u0985\u09b8\u09c1\u09b8\u09cd\u09a5":"Somebody who works here is ill"
q=l?"\u0995\u09c7":"Who"
p=l?"\u099c\u09cd\u09ac\u09b0 \u0986\u099b\u09c7?":"A fever?"
o=l?"\u0995\u09af\u09bc\u09c7\u0995 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09ac\u09be \u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1 \u09a7\u09b0\u09c7\u099b\u09c7\u09a8?":"Touched ill or dead birds or animals lately?"
n=l?"\u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Who was told"
l=l?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
l=A.b([new A.l("who",q,"text",!0,"",0,0,m,m,B.d,m,B.b,m),new A.l("fever",p,"yes",!0,"",0,0,m,m,B.d,m,B.b,m),new A.l("near",o,"yes",!1,"",0,0,m,m,B.d,m,B.b,m),new A.l("told",n,"text",!1,"",0,0,m,l,B.d,m,B.b,m),A.aq(1)],t.M)
n=A.b([],t.s)
if(s!==""){q="\u099c\u09cd\u09ac\u09b0 \u09b9\u09b2\u09c7 \u0986\u0997\u09c7 \u099c\u09be\u09a8\u09be\u09a8: "+s+"\u0964"
p="With a fever, first tell: "+s+"."
n.push($.a?q:p)}n.push($.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u0995\u09be\u099b\u09c7 \u0997\u09c7\u09b2\u09c7 \u09ac\u09b2\u09c1\u09a8 \u09af\u09c7 \u0996\u09be\u09ae\u09be\u09b0\u09c7 \u09aa\u09be\u0996\u09bf \u09ac\u09be \u09aa\u09b6\u09c1 \u09a7\u09b0\u09c7\u09a8\u0964 \u098f\u0987 \u09b2\u09c7\u0996\u09be \u09b6\u09c1\u09a7\u09c1 \u09ae\u09be\u09b2\u09bf\u0995, \u09ae\u09cd\u09af\u09be\u09a8\u09c7\u099c\u09be\u09b0 \u0993 \u09af\u09bf\u09a8\u09bf \u09b2\u09bf\u0996\u099b\u09c7\u09a8 \u09a4\u09bf\u09a8\u09bf \u09a6\u09c7\u0996\u09c7\u09a8\u0964":"Tell the doctor that you handle birds or animals. Only the owner, the manager and who writes this can read it.")
return new A.O("ill.save","daily","ui/thermometer-simple",r,B.a.G(n," "),l,!0,!0)},
$S:1}
A.i2.prototype={
$1(a){return!J.n(A.oc(a),"")},
$S:102}
A.iM.prototype={
$1(a){var s,r,q,p=null
t.P.a(a)
s=$.a
r=s?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09b9\u09b2\u09c7 \u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7":"Whom to tell when ill"
q=s?"\u09a8\u09be\u09ae":"Name"
s=s?"\u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0":"Phone number"
return new A.O("farm.save","farm.manage","ui/phone",r,p,A.b([new A.l("settings.ill_name",q,"text",!0,"",0,0,p,p,B.d,p,B.b,p),new A.l("settings.ill_phone",s,"text",!0,"",0,0,p,p,B.d,p,B.b,p)],t.M),!1,!1)},
$S:1}
A.iN.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="text",f="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",e="Optional"
t.P.a(a)
s=$.a
r=s?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u0995\u09be\u0997\u099c":"Paper of the farm"
s=s?"\u0995\u09cb\u09a8 \u0995\u09be\u0997\u099c":"Which paper"
q=A.aR("paper",A.b(["registration","licence","permit","insurance","test","other"],t.s))
p=$.a
o=p?"\u0995\u09be\u0997\u099c\u09c7\u09b0 \u09a8\u09be\u09ae":"Name of the paper"
n=p?"\u09a8\u09ae\u09cd\u09ac\u09b0":"Number"
m=p?f:e
l=p?"\u0995\u09cb\u09a8 \u0985\u09ab\u09bf\u09b8\u09c7\u09b0":"Which office"
k=p?f:e
j=p?"\u0995\u09ac\u09c7 \u09aa\u09c7\u09af\u09bc\u09c7\u099b\u09c7\u09a8":"Given on"
i=p?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u0995\u09ac\u09c7 \u09b6\u09c7\u09b7":"Good until"
p=p?"\u09e9\u09e6 \u09a6\u09bf\u09a8 \u0986\u0997\u09c7 \u09ae\u09a8\u09c7 \u0995\u09b0\u09be\u09ac\u09c7":"You are told 30 days before"
return new A.O("paper.save","farm.manage","ui/file-text",r,h,A.b([new A.l("what",s,"pick",!0,"",0,0,h,h,q,h,B.b,h),new A.l("name",o,g,!0,"",0,0,h,h,B.d,h,B.b,h),new A.l("number",n,g,!1,"",0,0,h,m,B.d,h,B.b,h),new A.l("office",l,g,!1,"",0,0,h,k,B.d,h,B.b,h),new A.l("given_on",j,"day",!1,"",0,0,h,h,B.d,h,B.b,h),new A.l("until",i,"any",!1,"",0,0,h,p,B.d,h,B.b,h),A.aq(1)],t.M),!0,!1)},
$S:1}
A.iO.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
t.P.a(a)
s=$.a
r=s?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
s=s?"\u0995\u09c7?":"Who?"
q=A.aR("party",A.b(["dealer","hatchery","buyer","lender","company","technician","vet","centre","other"],t.s))
p=$.a
o=p?"\u09a8\u09be\u09ae":"Name"
n=p?"\u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0":"Phone number"
m=p?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
return new A.O("party.save","buy","ui/handshake",r,l,A.b([new A.l("kind",s,"pick",!0,"",0,0,l,l,q,l,B.b,l),new A.l("name",o,"text",!0,"",0,0,l,l,B.d,l,B.b,l),new A.l("phone",n,"text",!1,"",0,0,l,m,B.d,l,B.b,l),A.a8("credit_limit_p",p?"\u0995\u09a4 \u099f\u09be\u0995\u09be\u09b0 \u09ac\u09c7\u09b6\u09bf \u09ac\u09be\u0995\u09bf \u09a8\u09af\u09bc":"No more credit than",l,!1)],t.M),!0,!1)},
$S:1}
A.iQ.prototype={
$1(a){var s,r,q,p="month.lock",o=null
t.P.a(a)
s=$.a
r=s?"\u09ae\u09be\u09b8 \u09b2\u0995":"Close the month"
q=A.b([new A.l("until",s?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Up to which day","day",!0,"",0,0,o,o,B.d,o,B.b,o)],t.M)
return new A.O(p,p,"ui/lock-key",r,$.a?"\u09b2\u0995\u09c7\u09b0 \u09aa\u09b0 \u0993\u0987 \u09a6\u09bf\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u0995\u09cb\u09a8\u09cb \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09ac\u09be \u09ac\u09a6\u09b2\u09be\u09a8\u09cb \u09af\u09be\u09ac\u09c7 \u09a8\u09be\u0964 \u09ae\u09be\u09b2\u09bf\u0995 \u0995\u09be\u09b0\u09a3 \u09b2\u09bf\u0996\u09c7 \u0996\u09c1\u09b2\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7\u09a8\u0964":"After it nothing up to that day can be written or changed. The owner can open it again with a reason.",q,!1,!1)},
$S:1}
A.iR.prototype={
$1(a){var s,r,q=null
t.P.a(a)
s=$.a
r=s?"\u09b2\u0995 \u0996\u09cb\u09b2\u09be":"Open the books again"
return new A.O("month.open","farm.manage","ui/lock-key-open",r,q,A.b([new A.l("reason",s?"\u0995\u09c7\u09a8":"Why","text",!0,"",0,5,q,q,B.d,q,B.b,q)],t.M),!1,!1)},
$S:1}
A.i_.prototype={
$1(a){var s
if(this.a){s=A.bU(a,"\u09b6\u09c7\u09a1","\u0997\u09cb\u09af\u09bc\u09be\u09b2")
s=A.bU(s,"Shed","Barn")
s=A.bU(s,"shed","barn")}else s=a
return s},
$S:20}
A.iY.prototype={
$1(a){return this.a.h(0,A.f(a))!=null},
$S:8}
A.iZ.prototype={
$1(a){return t.f4.a(a).a==="period_source"},
$S:37}
A.j_.prototype={
$1(a){return t.f4.a(a).a==="last_dose_on"},
$S:37}
A.j0.prototype={
$1(a){return this.a.h(0,A.f(a))==null},
$S:8}
A.j1.prototype={
$1(a){return this.a.h(0,"values."+A.f(a))==null},
$S:8}
A.j2.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.j3.prototype={
$0(){var s,r,q,p,o=this.a,n=A.o(o.h(0,"credit_days"))
if(n==null)n=0
s=A.q9(A.e(o.h(0,"cash_p")),A.e(o.h(0,"cost_p")),n)
o=s.a
if(o<=0)return new A.bP(!1,$.a?"\u09ac\u09be\u0995\u09bf\u09a4\u09c7 \u0995\u09bf\u09a8\u09c7 \u09ac\u09be\u09a1\u09bc\u09a4\u09bf \u09a6\u09be\u09ae \u09aa\u09a1\u09bc\u099b\u09c7 \u09a8\u09be\u0964":"Credit costs nothing more here.")
r=s.c
q=A.N(o,null,!0)
p=s.b
p.toString
q="\u09ac\u09be\u0995\u09bf\u09a4\u09c7 "+q+" \u09ac\u09c7\u09b6\u09bf \u09aa\u09a1\u09bc\u099b\u09c7 ("+A.dv(p,1)+"%)\u0964"
p="Credit costs "+A.N(o,null,!0)+" more ("+A.dv(p,1)+"%)."
o=A.b([$.a?q:p],t.s)
if(r!=null){q="\u09ac\u099b\u09b0\u09c7\u09b0 \u09b8\u09c1\u09a6 \u09a7\u09b0\u09b2\u09c7 "+A.u(A.x(r),null)+"%\u0964"
p="As a yearly interest that is "+A.i(r)+"%."
o.push($.a?q:p)}return new A.bP(!1,B.a.G(o," "))},
$S:109}
A.i1.prototype={
$1(a){var s=this.a.f
return s===0?A.u(A.x(a),null):A.dv(a,s)},
$S:13}
A.i0.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.j6.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.jv.prototype={
$1(a){t.P.a(a)
return a.h(0,"ended_on")==null&&B.S.A(0,a.h(0,"state"))},
$S:0}
A.jp.prototype={
$2(a,b){var s
A.e(a)
s=this.a.h(0,A.f(b))
s.toString
return a+s},
$S:26}
A.jb.prototype={
$0(){return A.b([],t.X)},
$S:38}
A.jc.prototype={
$2(a,b){var s
A.e(a)
t.P.a(b)
if(this.a==="calf")s=0
else{s=A.p1(this.b,A.f(b.h(0,"id")))
if(s==null)s=0}return a+s},
$S:6}
A.je.prototype={
$2(a,b){var s=t.P
s.a(a)
return B.c.u(A.e(s.a(b).h(0,"lost")),A.e(a.h(0,"lost")))},
$S:5}
A.js.prototype={
$0(){var s=this.a.a
return A.p(["name",s==null?"?":s,"served",0,"took",0,"not",0],t.N,t.z)},
$S:17}
A.jt.prototype={
$2(a,b){var s=t.P
s.a(a)
return B.c.u(A.e(s.a(b).h(0,"served")),A.e(a.h(0,"served")))},
$S:5}
A.j8.prototype={
$1(a){var s=a.h(0,0)
s.toString
return""+B.e.b7("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",s)},
$S:14}
A.jq.prototype={
$1(a){t.P.a(a)
return J.n(a.h(0,"animal_id"),this.a.h(0,"id"))&&J.n(a.h(0,"state"),"pregnant")&&a.h(0,"ended_on")==null},
$S:0}
A.jd.prototype={
$1(a){var s,r,q,p
t.P.a(a)
s=A.e(a.h(0,"g"))
r=this.a
q=A.e(r.h(0,"g"))
p=A.f(a.h(0,"on"))
return A.qa(B.c.q(A.A(A.f(r.h(0,"on"))+"T00:00:00Z").L(A.A(p+"T00:00:00Z")).a,864e8),s,q)},
$S:12}
A.ji.prototype={
$0(){return A.b([],t.X)},
$S:38}
A.jj.prototype={
$2(a,b){var s,r="target_on",q=t.P
q.a(a)
q.a(b)
q=a.h(0,r)
q=A.i(q==null?"9":q)
s=b.h(0,r)
return B.e.u(q,A.i(s==null?"9":s))},
$S:5}
A.jA.prototype={
$1(a){return B.a.D(this.a,0,new A.jB(a),t.S)},
$S:9}
A.jB.prototype={
$2(a,b){var s
A.e(a)
s=A.o(t.P.a(b).h(0,this.a))
return a+(s==null?0:s)},
$S:6}
A.jr.prototype={
$2(a,b){var s,r="profit_p",q=t.P
q.a(a)
q.a(b)
q=A.o(a.h(0,r))
if(q==null)q=0
s=A.o(b.h(0,r))
return B.c.u(q,s==null?0:s)},
$S:5}
A.jx.prototype={
$0(){return A.K(t.N,t.P)},
$S:114}
A.jy.prototype={
$0(){return this.a},
$S:17}
A.jz.prototype={
$1(a){return J.n(t.P.a(a).h(0,"on"),this.a.a)},
$S:0}
A.jf.prototype={
$4(a,b,c,d){if(a!=null)B.a.n(this.a,A.p(["on",a,"icon",b,"title",c,"under",d],t.N,t.z))},
$3(a,b,c){return this.$4(a,b,c,null)},
$S:161}
A.jg.prototype={
$1(a){return J.n(t.P.a(a).h(0,"on"),this.a.h(0,"calved_on"))},
$S:0}
A.jh.prototype={
$2(a,b){var s,r=t.dU
r.a(a)
r.a(b)
s=B.e.u(A.f(b.b.h(0,"on")),A.f(a.b.h(0,"on")))
return s!==0?s:B.c.u(b.a,a.a)},
$S:118}
A.jm.prototype={
$1(a){return J.n(t.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:0}
A.jn.prototype={
$0(){var s,r=A.ar(this.a.h(0,"services")),q=this.b,p=r.$ti,o=p.i("B<h.E>"),n=A.Y(new A.B(r,p.i("t(h.E)").a(new A.jk(q)),o),o.i("q.E"))
r=new A.jo(n)
s=r.$1(B.U)
return A.p(["id",q.h(0,"id"),"name",A.bg(q),"species",q.h(0,"species"),"lot",q.h(0,"lot"),"served",n.length,"took",s,"not",r.$1(B.hW)],t.N,t.z)},
$S:17}
A.jk.prototype={
$1(a){return J.n(t.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:0}
A.jo.prototype={
$1(a){var s=this.a,r=A.X(s)
return new A.B(s,r.i("t(1)").a(new A.jl(t.cq.a(a))),r.i("B<1>")).gk(0)},
$S:119}
A.jl.prototype={
$1(a){return this.a.A(0,t.P.a(a).h(0,"state"))},
$S:0}
A.j9.prototype={
$1(a){var s
t.P.a(a)
s=this.a
if(s!=null)s=J.n(a.h(0,"id"),s)
else{s=this.b
s=A.be(A.C(a.h(0,"chip")))===s||A.be(A.C(a.h(0,"tag")))===s}return s},
$S:0}
A.jH.prototype={
$1(a){var s=A.o(this.a.h(0,a))
return s==null?0:s},
$S:9}
A.jC.prototype={
$1(a){var s,r,q=this.a
if(q==null)q=0
else{s=J.I(t.j.a(this.b.h(0,"days")),t.P)
r=s.$ti
r=new A.B(s,r.i("t(h.E)").a(new A.jD(q)),r.i("B<h.E>")).D(0,0,new A.jE(a),t.S)
q=r}return q},
$S:9}
A.jD.prototype={
$1(a){return B.e.u(A.f(t.P.a(a).h(0,"on")),this.a)>0},
$S:0}
A.jE.prototype={
$2(a,b){var s
A.e(a)
s=A.o(t.P.a(b).h(0,this.a))
return a+(s==null?0:s)},
$S:6}
A.jG.prototype={
$3(a,b,c){return new A.cI(c,$.a?a:b)},
$S:121}
A.jF.prototype={
$1(a){return t.P.a(a).h(0,"weight_g")!=null},
$S:0}
A.ka.prototype={
$1(a){return new A.cM([t.dy.a(a),B.r,B.r,0,this.a])},
$S:57}
A.kc.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l
t.dg.a(a)
s=t.C
s.a(b)
s.a(c)
r=A.b([],t.fa)
s=this.a
q=new A.kg(r,s)
for(p=b.gP(),p=p.gp(p);p.j();){o={}
n=p.gm()
o.a=null
o.a=n.a
q.$2(new A.kd(o),-n.b)}for(p=c.gP(),p=p.gp(p);p.j();){o={}
n=p.gm()
o.a=null
o.a=n.a
q.$2(new A.ke(o),n.b)}for(p=s.length,m=0;m<s.length;s.length===p||(0,A.F)(s),++m){l=s[m]
o=l.a[2]
if(o!=null)q.$2(new A.kf(l),o/1000)}p=A.b([],t.n)
for(o=s.length,m=0;m<s.length;s.length===o||(0,A.F)(s),++m)p.push(1)
B.a.n(r,new A.al(p,1,!0))
return A.vj(a,r)},
$S:58}
A.kg.prototype={
$2(a,b){var s,r,q,p
t.c1.a(a)
s=A.b([],t.n)
for(r=this.b,q=r.length,p=0;p<r.length;r.length===q||(0,A.F)(r),++p)s.push(a.$1(r[p]))
return B.a.n(this.a,new A.al(s,b,!1))},
$S:59}
A.kd.prototype={
$1(a){var s=t.Z.a(a).a[0].h(0,this.a.a)
s.toString
return-s},
$S:27}
A.ke.prototype={
$1(a){var s=t.Z.a(a).a[0].h(0,this.a.a)
s.toString
return s},
$S:27}
A.kf.prototype={
$1(a){return t.Z.a(a)===this.a?1:0},
$S:27}
A.k2.prototype={
$2(a,b){A.f(a)
return A.e(b)===0},
$S:61}
A.k3.prototype={
$2(a,b){var s=t.W
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:33}
A.k4.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.kb.prototype={
$1(a){var s,r,q,p,o,n
t.eC.a(a)
for(s=this.a,s=new A.a7(s,A.E(s).i("a7<1,2>")).gp(0),r=this.b,q=0;s.j();){p=s.d
o=p.a
n=p.b
p=r.h(0,o)
p.toString
p=a.$1(p)
if(typeof p!=="number")return p.ae()
q+=p*n}s=t.t
r=A.b([q],s)
s=A.b([1e5],s)
return A.D(A.m(r),A.m(s))},
$S:62}
A.k5.prototype={
$1(a){return this.a.J(t.Z.a(a).a[1])},
$S:63}
A.k6.prototype={
$1(a){return t.Z.a(a).a[0].gS().aD(0)},
$S:64}
A.k7.prototype={
$2(a,b){var s=t.cq
return s.a(a).bL(s.a(b))},
$S:65}
A.k8.prototype={
$1(a){return t.Z.a(a).a[3]},
$S:41}
A.k9.prototype={
$1(a){var s=t.Z.a(a).a[0].h(0,this.a)
s.toString
return s},
$S:41}
A.jZ.prototype={
$2(a,b){var s
A.fe(a)
s=Math.abs(A.fe(b))
return s>a?s:a},
$S:42}
A.k1.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
t.dg.a(a)
for(s=c.c,r=c.b,q=c.a,p=c.d;;){o=r.length
n=a.length
m=s.length
l=-1
k=0
for(;;){if(!(k<b&&l<0))break
if(!(k<n))return A.j(a,k)
j=a[k]
for(i=0;i<q;++i){if(!(i<o))return A.j(r,i)
h=r[i]
if(!(h>=0&&h<n))return A.j(a,h)
h=a[h]
if(!(i<m))return A.j(s,i)
g=s[i]
if(!(k<g.length))return A.j(g,k)
j-=h*g[k]}if(j<-1e-9)l=k;++k}if(l<0)return!0
for(f=-1,i=0;i<q;++i){if(!(i<m))return A.j(s,i)
n=s[i]
h=n.length
if(!(l<h))return A.j(n,l)
g=n[l]
if(g<=1e-9)continue
if(!(p<h))return A.j(n,p)
e=n[p]/g
if(f<0)d=1/0
else{if(!(f<m))return A.j(s,f)
n=s[f]
h=n.length
if(!(p<h))return A.j(n,p)
g=n[p]
if(!(l<h))return A.j(n,l)
d=g/n[l]}if(!(e<d-1e-9)){n=!1
if(e<d+1e-9)if(f>=0){if(!(i<o))return A.j(r,i)
n=r[i]
if(!(f<o))return A.j(r,f)
n=n<r[f]}}else n=!0
if(n)f=i}if(f<0)return!1
A.r0(s,f,l)
B.a.l(r,f,l)}},
$S:68}
A.k0.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=i.a,r=i.b,q=r.length,p=i.c+s,o=i.d,n=o.length,m=i.e,l=0,k=0;k<s;++k){if(!(k<q))return A.j(r,k)
if(r[k]>=p){if(!(k<n))return A.j(o,k)
j=o[k]
if(!(m<j.length))return A.j(j,m)
l+=j[m]}}return l},
$S:69}
A.k_.prototype={
$2(a,b){A.fe(a)
A.fe(b)
return b>a?b:a},
$S:42}
A.lT.prototype={
$1(a){return A.e(t.P.a(a).h(0,"loss_p"))<=0},
$S:0}
A.lU.prototype={
$2(a,b){var s=t.P
s.a(a)
return B.c.u(A.e(s.a(b).h(0,"loss_p")),A.e(a.h(0,"loss_p")))},
$S:5}
A.lV.prototype={
$2(a,b){var s=t.P
s.a(a)
return B.c.u(A.e(s.a(b).h(0,"stuck_p")),A.e(a.h(0,"stuck_p")))},
$S:5}
A.lW.prototype={
$2(a,b){return A.e(a)+A.e(t.P.a(b).h(0,"loss_p"))},
$S:6}
A.lN.prototype={
$1(a){return B.e.u(A.f(t.P.a(a).h(0,"on")),this.a)>=0},
$S:0}
A.lO.prototype={
$2(a,b){var s,r
A.e(a)
t.P.a(b)
s=A.o(b.h(0,"dead"))
if(s==null)s=0
r=A.o(b.h(0,"culled"))
if(r==null)r=0
return a+s+r},
$S:6}
A.lR.prototype={
$2(a,b){A.e(a)
t.P.a(b)
return a+(A.e(b.h(0,"lost"))<7?A.e(b.h(0,"lost")):7)},
$S:6}
A.lQ.prototype={
$2(a,b){var s=A.i(a),r=this.a,q=r.h(0,A.i(a))
if(q==null)q=0
q+=A.e(b)
r.l(0,s,q)
return q},
$S:44}
A.lS.prototype={
$2(a,b){return A.e(a)-A.e(t.P.a(b).h(0,"profit_p"))},
$S:6}
A.m3.prototype={
$1(a){return J.n(t.P.a(a).h(0,"state"),"milking")},
$S:0}
A.m_.prototype={
$1(a){return J.n(t.P.a(a).h(0,"kind"),this.a.h(0,"kind"))},
$S:0}
A.m0.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.lX.prototype={
$1(a){return B.e.u(A.f(t.P.a(a).h(0,"on")),this.a)>=0},
$S:0}
A.lY.prototype={
$1(a){return B.a.D(this.a,0,new A.lZ(a),t.S)},
$S:9}
A.lZ.prototype={
$2(a,b){var s
A.e(a)
s=A.o(t.P.a(b).h(0,this.a))
return a+(s==null?0:s)},
$S:6}
A.m1.prototype={
$1(a){return B.a.D(this.a,0,new A.m2(a),t.S)},
$S:9}
A.m2.prototype={
$2(a,b){var s
A.e(a)
s=A.o(t.f.a(b).h(0,this.a))
return a+(s==null?0:s)},
$S:70}
A.m4.prototype={
$2(a,b){var s=this,r=t.t,q=A.b([a,1000],r)
r=A.b([s.c],r)
return A.qn(s.b,A.D(A.m(q),A.m(r)),-b,s.a,s.d).b},
$S:4}
A.kK.prototype={
$2(a,b){var s=t.P
s.a(a)
s.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.lv.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.lx.prototype={
$2(a,b){return b==null?a:b+": "+a},
$S:71}
A.kw.prototype={
$2(a,b){var s=t.eD,r=s.a(a).a
s=s.a(b).a
return B.e.u(r[0]+r[2]+r[1],s[0]+s[2]+s[1])},
$S:72}
A.ot.prototype={
$1(a){var s=A.o(this.a.h(0,a))
return s==null?0:s},
$S:9}
A.os.prototype={
$1(a){return t.eD.a(a).a[0]!==this.a.h(0,"today")},
$S:73}
A.hX.prototype={
$2(a,b){var s,r,q=t.g.a(this.a.h(0,a))
if(q==null)q=B.h
s=t.P
q=J.I(q,s)
r=q.$ti
s=A.af(new A.B(q,r.i("t(h.E)").a(new A.hY(b)),r.i("B<h.E>")),s)
return A.C(s==null?null:J.H(s,"name"))},
$S:74}
A.hY.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.hW.prototype={
$1(a){var s=A.o(this.a.h(0,a))
return s==null?0:s},
$S:9}
A.hT.prototype={
$1(a){var s=t.E
return new A.B(new A.aU(t.eO.a(a),s),s.i("t(q.E)").a(new A.hU()),s.i("B<q.E>")).G(0,", ")},
$S:56}
A.hU.prototype={
$1(a){return A.f(a).length!==0},
$S:8}
A.hV.prototype={
$1(a){return A.a1(this.a.h(0,a))?A.N(this.b.$1(a),null,!0):null},
$S:23}
A.hR.prototype={
$2(a,b){return A.e(a)+A.e(t.f.a(b).h(0,"ml"))},
$S:76}
A.hS.prototype={
$0(){var s,r,q,p=this,o=p.a,n=A.ew(o,$.bV().h(0,p.b).$1(o))
o=p.e
s=p.f
o=A.b([p.d,o.$2("parties",s.h(0,"party_id")),o.$2("items",s.h(0,"item_id"))],t.m)
for(r=0;r<6;++r)o.push(A.C(s.h(0,B.cE[r])))
q=p.r
o.push(q.$1("amount_p"))
o.push(q.$1("counted_p"))
if(typeof s.h(0,"until")=="string")o.push(A.M(A.f(s.h(0,"until"))))
return new A.v(n.c,n.d,p.c.$1(o))},
$S:77}
A.kQ.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.l3.prototype={
$1(a){return A.vR(this.a,A.f(a))},
$S:8}
A.kP.prototype={
$1(a){return A.f(a).length!==0},
$S:8}
A.l_.prototype={
$1(a){var s=A.o(this.a.h(0,a))
return A.N(s==null?0:s,null,!0)},
$S:20}
A.kZ.prototype={
$3(a,b,c){return new A.by([this.a,a,A.pl(t.eO.a(b)),c])},
$2(a,b){return this.$3(a,b,null)},
$S:78}
A.kY.prototype={
$0(){if(J.n(this.a.h(0,"open"),!0))var s=null
else s=$.a?"\u09b6\u09c7\u09b7":"Over"
return s},
$S:79}
A.kV.prototype={
$0(){var s,r=this,q=r.b,p=A.w1(r.a,q)
q=A.i(q.h(0,"name"))
s=r.d.$0()
if(s==null)s=p.b
return r.c.$3(q,p.a,s)},
$S:31}
A.kW.prototype={
$0(){var s,r,q,p=this,o=t.f.a(p.a.h(0,"marks")).af(0,t.N,t.S),n=new A.kX(p.b),m=o.gaa(),l=A.E(m)
l=A.u(A.x(new A.B(m,l.i("t(q.E)").a(new A.kT()),l.i("B<q.E>")).gk(0)),null)+" \u099c\u09a8 \u098f\u09b8\u09c7\u099b\u09c7\u09a8"
m=o.gaa()
s=A.E(m)
s=""+new A.B(m,s.i("t(q.E)").a(new A.kU()),s.i("B<q.E>")).gk(0)+" came"
m=$.a?l:s
l=A.b([],t.m)
for(s=o.gP(),s=s.gp(s);s.j();){r=s.gm()
q=r.b
if(q===0){r=r.a
q=n.$1(r)
q="\u0986\u09b8\u09c7\u09a8\u09a8\u09bf: "+A.i(q==null?"":q)
r=n.$1(r)
r="away: "+A.i(r==null?"":r)
l.push($.a?q:r)}else if(q===1){r=r.a
q=n.$1(r)
q="\u0986\u09a7\u09be \u09a6\u09bf\u09a8: "+A.i(q==null?"":q)
r=n.$1(r)
r="half a day: "+A.i(r==null?"":r)
l.push($.a?q:r)}}return p.c.$3(m,l,p.d)},
$S:31}
A.kX.prototype={
$1(a){var s=A.le(this.a,a)
return A.C(s==null?null:s.h(0,"name"))},
$S:23}
A.kT.prototype={
$1(a){return A.e(a)>0},
$S:18}
A.kU.prototype={
$1(a){return A.e(a)>0},
$S:18}
A.kR.prototype={
$1(a){t.P.a(a)
return a.h(0,"got")!=null&&A.e(a.h(0,"got"))<A.e(a.h(0,"qty"))},
$S:0}
A.kN.prototype={
$2(a,b){var s=t.P
s.a(a)
s.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.l1.prototype={
$0(){var s,r,q=$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09b2\u09cb \u09ac\u09be \u0997\u09c7\u09b2":"Feed of the company",p=this.a,o=new A.aM(["farm/feed-sack",q,"contract.give",A.p(["id",p.h(0,"id")],t.N,t.z)])
q=$.a?"\u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8":"Settle with the company"
s=this.b
r=new A.aM(["ui/receipt",q,"contract.settle",A.vS(s,p)])
p=A.bL(s,"batches",p.h(0,"batch_id"))
q=p==null?null:p.h(0,"figures")
t.Y.a(q)
p=t.h
return J.n(q==null?null:q.h(0,"left"),0)?A.b([r,o],p):A.b([o,r],p)},
$S:81}
A.l2.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.kS.prototype={
$1(a){var s,r,q,p="batch_id",o="animal_id"
t.P.a(a)
if(a.h(0,"medicine")!=null){s=a.h(0,p)
if(s==null)s=a.h(0,o)
r=this.a
q=r.h(0,p)
s=J.n(s,q==null?r.h(0,o):q)}else s=!1
return s},
$S:0}
A.l0.prototype={
$1(a){return this.a.h(0,A.f(a)+"_days")==null},
$S:8}
A.l9.prototype={
$2(a,b){var s=A.o(a==null?null:a.h(0,b))
return s==null?0:s},
$S:82}
A.l7.prototype={
$2(a,b){var s,r,q=this.a.h(0,a),p=A.o(q==null?null:q.h(0,b))
if(p!=null){q=this.b.h(0,a)
q.toString
q=q>0}else q=!1
if(q){q=t.t
s=A.b([p,1000],q)
r=this.b.h(0,a)
r.toString
q=A.b([r],q)
q=A.D(A.m(s),A.m(q))}else q=null
return q},
$S:83}
A.l8.prototype={
$1(a){var s,r,q
t.ck.a(a)
s=A.b([],t.r)
for(r=this.a+"T00:00:00Z",q=7;q>0;--q)s.push(a.$1(B.e.v(A.A(r).I(864e8*-q).H(),0,10)))
return s},
$S:84}
A.l4.prototype={
$1(a){return this.b.$2(a,this.a.a)},
$S:28}
A.la.prototype={
$1(a){var s=this.a,r=s.h(0,a),q=A.o(r==null?null:r.h(0,"water_ml")),p=this.b.$2(s.h(0,a),"feed_g")
if(q!=null&&p>0){s=t.t
r=A.b([q,1000],s)
s=A.b([p],s)
s=A.D(A.m(r),A.m(s))}else s=null
return s},
$S:28}
A.l5.prototype={
$1(a){var s=this.a
return s.J(a)?this.b.$2(s.h(0,a),"dead"):null},
$S:28}
A.l6.prototype={
$2(a,b){return A.pD(a)+A.e(b)},
$S:86}
A.lh.prototype={
$2(a,b){var s=t.P
s.a(a)
s.a(b)
return B.e.u(A.i(a.h(0,"from"))+" "+A.i(a.h(0,"name")),A.i(b.h(0,"from"))+" "+A.i(b.h(0,"name")))},
$S:5}
A.lf.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.lj.prototype={
$1(a){return J.n(t.P.a(a).h(0,"on"),this.a)},
$S:0}
A.lo.prototype={
$2(a,b){return B.e.u(a,b)>0?a:b},
$S:29}
A.lp.prototype={
$2(a,b){return B.e.u(a,b)<0?a:b},
$S:29}
A.ln.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.lc.prototype={
$1(a){return B.e.u(A.f(a),B.e.v(A.f(this.a.h(0,"on")),0,7))>=0},
$S:8}
A.lr.prototype={
$1(a){return A.eY(this.a,this.b,A.f(a)).a[2]>0},
$S:8}
A.ls.prototype={
$0(){return B.a.gC(A.lk(this.a))},
$S:88}
A.lm.prototype={
$1(a){return A.N(a,null,!0)},
$S:13}
A.ll.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a.h(0,"batch_id"))},
$S:0}
A.li.prototype={
$2(a,b){return A.e(a)+A.eY(this.a,this.b,A.f(b)).a[2]},
$S:26}
A.lq.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a.h(0,"batch_id"))},
$S:0}
A.hB.prototype={
$1(a){var s=A.hA(this.a.h(0,a)),r=s.$ti
return A.af(new A.B(s,r.i("t(h.E)").a(new A.hC(this.b)),r.i("B<h.E>")),t.P)},
$S:89}
A.hC.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.hE.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=k.a,i=t.g.a(j.h(0,"unit_ids"))
if(i==null)i=B.h
s=k.c
r=k.d
q=A.X(r)
p=q.i("B<1>")
o=A.Y(new A.B(r,q.i("t(1)").a(new A.hG(k.b,j,i,s)),p),p.i("q.E"))
r=A.X(o)
q=r.i("B<1>")
n=A.Y(new A.B(o,r.i("t(1)").a(new A.hD(k.e)),q),q.i("q.E"))
j=A.i(j.h(0,"name"))
r=J.Q(i)
q=r.gR(i)||o.length!==0
if(n.length!==0){r="\u0995\u09b0\u09be \u09b9\u09af\u09bc\u09a8\u09bf: "+A.oR(s,n)
s="Not done: "+A.oR(s,n)
if($.a)s=r}else if(o.length!==0)s=A.oR(s,o)
else{p=A.b([],t.s)
for(s=A.hA(s.h(0,"units")),m=s.$ti,s=new A.k(s,s.gk(0),m.i("k<h.E>")),m=m.i("h.E");s.j();){l=s.d
if(l==null)l=m.a(l)
if(r.A(i,l.h(0,"id")))p.push(A.i(l.h(0,"name")))}s=B.a.G(p,", ")}r=o.length
return new A.e7([n.length,j,r,s,q])},
$S:90}
A.hG.prototype={
$1(a){var s,r=this
t.P.a(a)
s=r.a
if(s.h(0,a.h(0,"task"))!=null)s=J.n(s.h(0,a.h(0,"task")),r.b.h(0,"id"))
else s=J.n(r.b.h(0,"role"),"worker")&&J.b2(r.c,A.uB(r.d,a.h(0,"about")))
return s},
$S:0}
A.hD.prototype={
$1(a){return B.e.u(A.f(t.P.a(a).h(0,"due_on")),this.a)<0},
$S:0}
A.hF.prototype={
$2(a,b){var s,r,q,p=t.fv
p.a(a)
p.a(b)
p=a.a
s=p[0]
r=b.a
q=r[0]
return s!==q?q-s:r[2]-p[2]},
$S:91}
A.kG.prototype={
$1(a){var s=a.h(0,0)
s.toString
s=A.bb(s)
if(!(s>=0&&s<10))return A.j("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",s)
return"\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef"[s]},
$S:14}
A.kJ.prototype={
$1(a){var s=a.h(0,0)
s.toString
return""+B.e.b7("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",s)},
$S:14}
A.kH.prototype={
$1(a){return A.i(a.h(0,1))+","},
$S:14}
A.cF.prototype={
gbF(){var s=A.o(this.a.h(0,"bag_kg"))
return(s==null?50:s)*1000},
gbK(){var s=A.C(this.a.h(0,"feed_unit"))
return s==null?"bag":s},
gb5(){var s=A.C(this.a.h(0,"egg_unit"))
return s==null?"piece":s},
bJ(a,b){var s
switch(a){case"bag":s=b==null?this.gbF():b
break
case"mon":s=A.o(this.a.h(0,"mon_g"))
if(s==null)s=4e4
break
default:s=1000
break}return s},
bI(a,b){var s=this.gbK(),r=t.t,q=A.b([a,10],r)
r=A.b([this.bJ(s,b)],r)
return A.cG(A.D(A.m(q),A.m(r)),1)+" "+A.rw(s)},
al(a){return this.bI(a,null)},
aw(a){var s,r,q,p,o,n=null,m=B.M.h(0,this.gb5())
m.toString
s=B.c.Y(a,m)
r=B.c.E(a,m)
if(m===1){m=A.u(A.x(a),n)+"\u099f\u09bf"
q=A.u(A.x(a),n)+" eggs"
return $.a?m:q}m=A.u(A.x(s),n)
q=A.rv(this.gb5())
if(r===0)p=""
else{p=" "+A.u(A.x(r),n)+"\u099f\u09bf"
o=" + "+A.u(A.x(r),n)
p=$.a?p:o}return m+" "+q+p}}
A.lC.prototype={
$6$about$more$n$time(a,b,c,d,e,f){var s,r,q,p,o
t.P.a(d)
for(s=this.a,r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E"),q=this.b;s.j();){p=s.d
if(p==null)p=r.a(p)
o=!1
if(J.n(p.h(0,"task"),a))if(!(J.n(p.h(0,"state"),"done")&&J.n(p.h(0,"due_on"),b)))if(J.n(p.h(0,"state"),"later")){p=A.f(p.h(0,"until"))
if(p===q)p=0
else p=p<q?-1:1
p=p>0}else p=o
else p=!0
else p=o
if(p)return}s=A.K(t.N,t.z)
s.l(0,"task",a)
s.l(0,"kind",B.a.gC(a.split(":")))
s.l(0,"due_on",b)
s.l(0,"time",f)
s.l(0,"about",c)
s.l(0,"n",e)
s.B(0,d)
B.a.n(this.c,s)},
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
$S:92}
A.lD.prototype={
$1(a){var s=t.eB.a(a).a,r=this.a
return s<=r&&s>r-3},
$S:93}
A.lE.prototype={
$2(a,b){var s=t.eB
s.a(a)
s.a(b)
return b.a>a.a?b:a},
$S:94}
A.lF.prototype={
$1(a){return J.n(t.f.a(a).h(0,"day"),this.a.a)},
$S:25}
A.lG.prototype={
$1(a){return J.n(t.P.a(a).h(0,"state"),"milking")},
$S:0}
A.lH.prototype={
$1(a){t.P.a(a)
return J.n(a.h(0,"on"),this.b)&&J.n(a.h(0,"session"),this.a.a)},
$S:0}
A.lJ.prototype={
$1(a){var s,r
t.P.a(a)
s=A.i(a.h(0,"due_on"))
r=a.h(0,"time")
return s+" "+A.i(r==null?"99":r)+" "+A.i(a.h(0,"task"))},
$S:95}
A.lI.prototype={
$2(a,b){var s=t.P
s.a(a)
s.a(b)
s=this.a
return J.oJ(s.$1(a),s.$1(b))},
$S:5}
A.ly.prototype={
$2(a,b){var s=t.P
s.a(a)
s.a(b)
return B.e.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.lz.prototype={
$1(a){return B.e.u(a,this.a)<=0},
$S:8}
A.lA.prototype={
$2(a,b){A.e(a)
A.e(b)
return a>b?a:b},
$S:4}
A.kq.prototype={
gk(a){return this.b},
Z(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
if(b===0)return
s=f.b
r=s+b
f.c1(B.c.a3(r+7,3))
if(b===8&&(s&7)===0&&a>=0&&a<=255){q=f.a
p=B.c.a3(s,3)
q.$flags&2&&A.R(q)
if(!(p<q.length))return A.j(q,p)
q[p]=a
f.b=r
return}for(q=f.a,p=q.length,o=q.$flags|0,n=b;n>0;n=j){m=B.c.a3(s,3)
l=8-(s&7)
k=n<l?n:l
j=n-k
i=B.c.ag(a,j)
h=B.c.a1(1,k)
if(!(m<p))return A.j(q,m)
g=q[m]
h=B.c.a1((i&h-1)>>>0,l-k)
o&2&&A.R(q)
q[m]=(g|h)>>>0
s+=k}f.b=r},
t(a){var s,r,q,p,o,n,m,l,k,j=this.b,i=new Uint8Array(j),h=B.c.a3(j,3)
for(s=this.a,r=s.length,q=0,p=0;p<h;++p){if(!(p<r))return A.j(s,p)
o=s[p]
for(n=7;n>=0;--n,q=m){m=q+1
l=B.c.b1(o,n)
if(!(q>=0&&q<j))return A.j(i,q)
i[q]=(l&1)+48}}k=j&7
if(k>0){if(!(h<r))return A.j(s,h)
o=s[h]
for(p=0;p<k;++p,q=m){m=q+1
s=B.c.b1(o,7-p)
if(!(q>=0&&q<j))return A.j(i,q)
i[q]=(s&1)+48}}return A.w7(i)},
c1(a){var s,r,q=this.a,p=q.length
if(p<a){s=p===0?4:p*2
while(s<a)s*=2
r=new Uint8Array(s)
B.k.aE(r,0,p,q)
this.a=r}}}
A.ks.prototype={
$1(a){return A.e(a)>255},
$S:18}
A.dk.prototype={
gk(a){return this.b.length},
ga4(a){return this.b.length*8},
aL(a){var s,r,q
for(s=this.b,r=s.length,q=0;q<r;++q)a.Z(s[q],8)},
$ic9:1,
gaq(){return B.fy}}
A.eR.prototype={
aL(a){var s,r,q,p,o=this.a,n=o.length,m=B.c.E(n,3),l=n-m
for(s=0;s<l;s+=3){r=o[s]
q=s+1
if(!(q<n))return A.j(o,q)
q=o[q]
p=s+2
if(!(p<n))return A.j(o,p)
a.Z(r*100+q*10+o[p],10)}switch(m){case 2:r=n-2
if(!(r>=0))return A.j(o,r)
r=o[r]
q=n-1
if(!(q>=0))return A.j(o,q)
a.Z(r*10+o[q],7)
break
case 1:a.Z(B.k.gac(o),4)
break}},
gk(a){return this.a.length},
ga4(a){var s=this.a.length,r=B.c.E(s,3),q=(s/3|0)*10
if(r===1)q+=4
else if(r===2)q+=7
return q},
$ic9:1,
gaq(){return B.fw}}
A.eP.prototype={
aL(a){var s,r,q,p,o,n=this.a,m=n.length,l=B.c.E(m,2),k=m-l
for(s=0;s<k;s+=2){r=$.pQ()
q=J.Q(r)
p=q.h(r,n.charCodeAt(s))
p.toString
o=s+1
if(!(o<m))return A.j(n,o)
o=q.h(r,n.charCodeAt(o))
o.toString
a.Z(p*45+o,11)}if(l>0){r=$.pQ()
q=m-1
if(!(q>=0))return A.j(n,q)
q=J.H(r,n.charCodeAt(q))
q.toString
a.Z(q,6)}},
gk(a){return this.a.length},
ga4(a){var s=this.a.length,r=B.c.E(s,2),q=B.c.q(s,2)*11
return r===1?q+6:q},
$ic9:1,
gaq(){return B.fx}}
A.kp.prototype={
$0(){var s,r=A.b4(91,null,!1,t.I)
for(s=0;s<45;++s)B.a.l(r,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".charCodeAt(s),s)
return r},
$S:96}
A.eQ.prototype={
gaq(){return B.fz},
gk(a){return 0},
ga4(a){var s,r=this.a
A:{if(r<128){s=8
break A}if(r<16384){s=16
break A}s=24
break A}return s},
aL(a){var s=this.a
if(s<128)a.Z(s,8)
else if(s<16384)a.Z(s|32768,16)
else a.Z(s|12582912,24)},
$ic9:1}
A.kt.prototype={
bo(){return"QrErrorCorrectLevel."+this.b}}
A.jJ.prototype={
t(a){return"Input too long. "+this.a+" > "+this.b}}
A.cB.prototype={
bo(){return"QrMode."+this.b},
bd(a){var s,r=null
if(a<1||a>40)throw A.z(A.ai(a,1,40,"type",r))
if(a<10){s=8
switch(this.a){case 0:s=10
break
case 1:s=9
break
case 2:break
case 3:break
case 4:s=0
break
default:s=r}return s}else if(a<27){switch(this.a){case 0:s=12
break
case 1:s=11
break
case 2:s=16
break
case 3:s=10
break
case 4:s=0
break
default:s=r}return s}else{switch(this.a){case 0:s=14
break
case 1:s=13
break
case 2:s=16
break
case 3:s=12
break
case 4:s=0
break
default:s=r}return s}}}
A.ku.prototype={
cj(a){var s,r,q,p
for(s=A.vz(a),r=s.length,q=this.a,p=0;p<s.length;s.length===r||(0,A.F)(s),++p)B.a.n(q,s[p])}}
A.eS.prototype={
h(a,b){var s
A.e(b)
s=this.a
if(!(b>=0&&b<s.length))return A.j(s,b)
return s[b]},
gk(a){return this.a.length},
cD(a){var s,r,q,p,o,n,m,l,k="must be >= 1",j=a.a,i=j.length,h=this.a,g=h.length,f=g+i-1,e=new Uint8Array(f)
for(s=0;s<g;++s){r=h[s]
if(r===0)continue
if(r>=1){q=$.ej()
if(!(r<256))return A.j(q,r)
p=q[r]}else p=A.ab(A.bB(r,"n",k))
for(o=0;o<i;++o){n=j[o]
if(n===0)continue
q=s+o
if(!(q<f))return A.j(e,q)
m=e[q]
if(n>=1){l=$.ej()
if(!(n<256))return A.j(l,n)
l=l[n]}else l=A.ab(A.bB(n,"n",k))
l=$.fi()[B.c.E(p+l,255)]
if(!(q<f))return A.j(e,q)
e[q]=(m^l)>>>0}}return new A.eS(e)},
cC(a){var s,r,q,p,o,n,m,l,k,j,i="must be >= 1",h=a.a,g=h.length,f=this.a,e=f.length-g
if(e<0)return this
s=new Uint8Array(A.x1(f))
r=e+1
if(0>=g)return A.j(h,0)
q=A.yo(h[0])
for(f=s.length,p=0;p<r;++p){if(!(p<f))return A.j(s,p)
o=s[p]
if(o===0)continue
if(o>=1){e=$.ej()
if(!(o<256))return A.j(e,o)
e=e[o]}else e=A.ab(A.bB(o,"n",i))
n=e-q
for(m=0;m<g;++m){l=h[m]
if(l===0)continue
e=p+m
if(!(e<f))return A.j(s,e)
k=s[e]
if(l>=1){j=$.ej()
if(!(l<256))return A.j(j,l)
j=j[l]}else j=A.ab(A.bB(l,"n",i))
j=$.fi()[B.c.E(j+n,255)]
s.$flags&2&&A.R(s)
s[e]=(k^j)>>>0}}return A.kv(B.k.aP(s,r),0)}}
A.kr.prototype={
sbY(a){this.e=t.eg.a(a)}}
A.dl.prototype={
cb(a,b,c){var s=this.e,r=a*this.a+b,q=c?2:1
s.$flags&2&&A.R(s)
if(!(r>=0&&r<s.length))return A.j(s,r)
s[r]=q},
b0(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
for(s=this.e,r=this.a,q=-1;q<=7;++q){p=a+q
if(p<=-1||r<=p)continue
for(p*=r,o=0<=q,n=q<=6,m=q!==0,l=q===6,k=2<=q,j=q<=4,i=-1;i<=7;++i){h=b+i
if(h<=-1||r<=h)continue
g=!1
if(o)if(n)g=i===0||i===6
f=!0
if(!g){g=!1
if(0<=i)if(i<=6)g=!m||l
if(!g){g=k&&j&&2<=i&&i<=4
f=g}}h=p+h
g=f?2:1
s.$flags&2&&A.R(s)
if(!(h>=0&&h<s.length))return A.j(s,h)
s[h]=g}}},
cc(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this.b-1
if(!(b>=0&&b<40))return A.j(B.E,b)
s=B.E[b]
for(b=s.length,r=this.e,q=this.a,p=r.length,o=0;o<b;++o)for(n=0;n<b;++n){m=s[o]
l=s[n]
k=m*q+l
if(!(k<p))return A.j(r,k)
if(r[k]!==0)continue
for(j=-2;j<=2;++j)for(k=(m+j)*q,i=j!==-2,h=j!==2,g=j===0,f=-2;f<=2;++f){e=!0
if(i)if(h){if(f!==-2)if(f!==2)d=g&&f===0
else d=e
else d=e
e=d}d=k+(l+f)
c=e?2:1
r.$flags&2&&A.R(r)
if(!(d>=0&&d<p))return A.j(r,d)
r[d]=c}}},
cd(){var s,r,q,p,o,n,m,l
for(s=this.a,r=s-8,q=this.e,p=q.length,o=8;o<r;++o){n=o*s+6
if(!(n<p))return A.j(q,n)
if(q[n]!==0)continue
m=(o&1)===0?2:1
q.$flags&2&&A.R(q)
q[n]=m}for(s=6*s,l=8;l<r;++l){n=s+l
if(!(n<p))return A.j(q,n)
if(q[n]!==0)continue
m=(l&1)===0?2:1
q.$flags&2&&A.R(q)
q[n]=m}},
by(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=A.xB((j.c.a<<3|a)>>>0)
for(s=j.a,r=s-15,q=j.e,p=!b,o=q.$flags|0,n=0;n<15;++n){m=p&&(B.c.ai(i,n)&1)===1
if(n<6){l=n*s+8
k=m?2:1
o&2&&A.R(q)
if(!(l<q.length))return A.j(q,l)
q[l]=k}else if(n<8){l=(n+1)*s+8
k=m?2:1
o&2&&A.R(q)
if(!(l<q.length))return A.j(q,l)
q[l]=k}else{l=(r+n)*s+8
k=m?2:1
o&2&&A.R(q)
if(!(l>=0&&l<q.length))return A.j(q,l)
q[l]=k}}for(r=8*s,n=0;n<15;++n){m=p&&(B.c.ai(i,n)&1)===1
if(n<8){l=r+(s-n-1)
k=m?2:1
o&2&&A.R(q)
if(!(l>=0&&l<q.length))return A.j(q,l)
q[l]=k}else{l=15-n-1
if(n<9){l=r+(l+1)
k=m?2:1
o&2&&A.R(q)
if(!(l<q.length))return A.j(q,l)
q[l]=k}else{l=r+l
k=m?2:1
o&2&&A.R(q)
if(!(l<q.length))return A.j(q,l)
q[l]=k}}}j.cb(s-8,8,p)},
bz(a){var s,r,q,p,o,n,m,l=A.xC(this.b)
for(s=this.a,r=this.e,q=!a,p=0;p<18;++p){o=q&&(B.c.ai(l,p)&1)===1
n=B.c.q(p,3)*s+(B.c.E(p,3)+s-8-3)
m=o?2:1
r.$flags&2&&A.R(r)
if(!(n>=0&&n<r.length))return A.j(r,n)
r[n]=m}for(p=0;p<18;++p){o=q&&(B.c.ai(l,p)&1)===1
n=(B.c.E(p,3)+s-8-3)*s+B.c.q(p,3)
m=o?2:1
r.$flags&2&&A.R(r)
if(!(n>=0&&n<r.length))return A.j(r,n)
r[n]=m}},
c5(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
t.bW.a(a)
s=this.a
r=s-1
for(q=this.e,p=a.length,o=q.length,n=q.$flags|0,m=r,l=-1,k=0;m>0;m-=2){if(m===6)--m
for(;;){if(!(0<=r&&r<s))break
for(j=r*s,i=0;i<2;++i){h=j+(m-i)
if(!(h>=0&&h<o))return A.j(q,h)
if(q[h]!==0)continue
g=k>>>3
f=k+1
e=g<p&&(B.c.b1(a[g],7-(k&7))&1)===1
d=B.a5.bS(e,!1)?2:1
n&2&&A.R(q)
q[h]=d
k=f}r+=l}r-=l
l=-l}},
bV(a,b){var s,r,q,p,o,n,m,l,k,j=A.x7(a)
for(s=this.a,r=b.length,q=this.e,p=q.length,o=q.$flags|0,n=0,m=0;m<s;++m)for(l=0;l<s;++l,++n){if(!(n>=0&&n<r))return A.j(b,n)
if(b[n]===0&&j.$2(m,l)){if(!(n<p))return A.j(q,n)
k=q[n]
o&2&&A.R(q)
q[n]=k^3}}}}
A.oh.prototype={
$2(a,b){return(a+b&1)===0},
$S:11}
A.oi.prototype={
$2(a,b){return(a&1)===0},
$S:11}
A.oj.prototype={
$2(a,b){return B.c.E(b,3)===0},
$S:11}
A.ok.prototype={
$2(a,b){return B.c.E(a+b,3)===0},
$S:11}
A.ol.prototype={
$2(a,b){return(B.c.q(a,2)+B.c.q(b,3)&1)===0},
$S:11}
A.om.prototype={
$2(a,b){var s=a*b
return B.c.E(s,2)+B.c.E(s,3)===0},
$S:11}
A.on.prototype={
$2(a,b){var s=a*b
return(B.c.E(s,2)+B.c.E(s,3)&1)===0},
$S:11}
A.oo.prototype={
$2(a,b){return(B.c.E(a*b,3)+B.c.E(a+b,2)&1)===0},
$S:11}
A.eT.prototype={}
A.og.prototype={
$1(a){return J.n(t.P.a(a).h(0,"id"),this.a)},
$S:0}
A.od.prototype={
$0(){var s=this.b.z,r=this.a.h(0,s),q=A.qB(s==="kind"?A.p(["kind",r],t.N,t.z):A.pF("items",r))
return A.p(["unit",q.b,"places",q.a],t.N,t.K)},
$S:98}
A.mp.prototype={
$1(a){$.G=t.P.a(J.H(a,0))
return null},
$S:99}
A.mq.prototype={
$1(a){return $.a=A.fd(J.H(a,0))},
$S:46}
A.mr.prototype={
$1(a){var s=J.Q(a)
return A.xD(A.f(s.h(a,0)),t.P.a(s.h(a,1)))},
$S:101}
A.mM.prototype={
$1(a){var s=J.Q(a),r=t.j,q=t.S,p=A.dd(r.a(s.h(a,0)),!0,q)
q=A.dd(r.a(s.h(a,1)),!0,q)
return A.D(A.m(p),A.m(q))},
$S:47}
A.mX.prototype={
$1(a){var s=J.Q(a)
return A.T(A.f(s.h(a,0)),A.e(s.h(a,1)))},
$S:2}
A.n7.prototype={
$1(a){return A.rs(t.P.a(J.H(a,0)),A.f($.G.h(0,"today")))},
$S:15}
A.ni.prototype={
$1(a){var s,r,q,p,o=t.g.a($.G.h(0,"holds"))
if(o==null)o=B.h
o=J.I(o,t.P)
s=J.Q(a)
r=A.f(s.h(a,0))
q=A.f(s.h(a,1))
p=A.C(s.h(a,2))
return A.qP(o,A.C(s.h(a,3)),p,q,r)},
$S:7}
A.nt.prototype={
$1(a){var s,r,q,p,o,n,m=A.b([],t.d)
for(s=A.yi(t.P.a(J.H(a,0))),r=s.length,q=t.N,p=t.R,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){n=s[o].a
m.push(A.p(["day",n[0],"grams",n[2],"weighed",n[4],"fcr_x100",n[1]],q,p))}return m},
$S:48}
A.nE.prototype={
$1(a){return A.tU($.G,t.P.a(J.H(a,0)))},
$S:22}
A.nP.prototype={
$1(a){return A.qW($.G,t.P.a(J.H(a,0)))},
$S:3}
A.o_.prototype={
$1(a){var s=J.Q(a),r=t.P,q=A.vh($.G,r.a(s.h(a,0)),r.a(s.h(a,1)))
if(q==null)s=null
else{s=A.bH(q,t.N,t.z)
s.l(0,"words",A.vg(q))}return s},
$S:22}
A.ms.prototype={
$1(a){var s,r,q,p=A.b([],t.o)
for(s=t.N,r=0;r<11;++r){q=B.en[r]
p.push(A.p(["id",q,"words",A.cr(q),"icon",A.q2(q)],s,s))}return p},
$S:16}
A.mD.prototype={
$1(a){var s=$.G,r=J.Q(a),q=A.C(r.h(a,0))
return A.q0(s,A.e(r.h(a,1)),q)},
$S:3}
A.mE.prototype={
$1(a){var s,r,q,p,o=A.b([],t.J)
for(s=t.N,r=t.K,q=0;q<4;++q){p=B.e6[q]
o.push(A.p(["id",p,"words",A.q_(p),"means",A.tW(p),"dots",A.tV(p)],s,r))}return o},
$S:30}
A.mF.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.X)
for(s=t.P,r=J.Q(a),q=t.N,p=t.z,o=0;o<6;++o){n=B.d1[o]
m=s.a(r.h(a,0))
l=n==="gain_x10"?A.qQ(m):A.o(s.a(m.h(0,"figures")).h(0,n))
if(A.a1(l)){m=A.K(q,p)
m.l(0,"key",n)
k=n==="no_loss_price_p"
if(k)j=$.a?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09ac\u09c7\u099a\u09b2\u09c7 \u09b2\u09cb\u0995\u09b8\u09be\u09a8, \u09e7 \u0995\u09c7\u099c\u09bf":"Below this a loss, 1 kg"
else j=A.eV(n)
m.l(0,"name",j)
m.l(0,"say",k?A.N(l,null,!1):A.ca(n,l))
m.B(0,A.v7(s.a(r.h(a,0)),n))
i.push(m)}}return i},
$S:7}
A.mG.prototype={
$1(a){var s,r,q,p,o=A.rd($.G,t.P.a(J.H(a,0))),n=t.N,m=t.z,l=A.bH(o,n,m),k=A.b([],t.X)
for(s=t.j.a(o.h(0,"lines")),r=A.X(s).i("aF<1,r<d,@>>"),s=new A.aF(s,r),s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E");s.j();){q=s.d
if(q==null)q=r.a(q)
p=A.aO(n,m)
p.B(0,q)
p.l(0,"name",A.eV(A.f(q.h(0,"key"))))
p.l(0,"say",A.ca(A.f(q.h(0,"key")),A.e(q.h(0,"value"))))
p.l(0,"say_before",q.h(0,"before")==null?null:A.ca(A.f(q.h(0,"key")),A.e(q.h(0,"before"))))
k.push(p)}l.l(0,"lines",k)
return l},
$S:3}
A.mH.prototype={
$1(a){var s=J.Q(a)
return A.uu($.G,A.f(s.h(a,0)),A.f(s.h(a,1)))},
$S:3}
A.mI.prototype={
$1(a){var s=$.G,r=J.Q(a),q=A.f(r.h(a,0)),p=A.f(r.h(a,1))
return A.tT(s,A.e(r.h(a,2)),A.o(r.h(a,3)),q,p)},
$S:3}
A.mJ.prototype={
$1(a){return A.pZ(A.f($.G.h(0,"today")))},
$S:7}
A.mK.prototype={
$1(a){var s,r,q,p=A.b([],t.o)
for(s=t.N,r=0;r<4;++r){q=B.G[r]
p.push(A.p(["id",q,"words",A.qu(q)],s,s))}return p},
$S:16}
A.mL.prototype={
$1(a){return B.M},
$S:111}
A.mN.prototype={
$1(a){var s,r,q,p="today",o=J.Q(a),n=t.P,m=n.a(o.h(a,0)),l=A.uE(m,A.f($.G.h(0,p)),A.o(o.h(a,1)))
n=A.d4(A.uI(m,A.f($.G.h(0,p))),n)
o=A.uJ(m,A.xv(m))
s=A.uD(m,A.f($.G.h(0,p)))
r=A.uH(m)
if(l==null)q=null
else{q=A.bH(l,t.N,t.z)
q.l(0,"words",A.uF(l,A.f($.G.h(0,p))))}return A.p(["rate",n,"weeks",o,"cost",s,"lots",r,"cull",q,"light",A.uG(m,A.f($.G.h(0,p)))],t.N,t.R)},
$S:19}
A.mO.prototype={
$1(a){return A.oU(A.e(J.H(a,0)))},
$S:2}
A.mP.prototype={
$1(a){var s,r,q,p,o=A.b([],t.d)
for(s=t.N,r=t.R,q=0;q<4;++q){p=B.ej[q]
o.push(A.p(["id",p,"words",A.qD(p),"days",B.fa.h(0,p)],s,r))}return o},
$S:48}
A.mQ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=t.P.a(J.H(a,0)),j=A.e(k.h(0,"eggs")),i=A.o(k.h(0,"clear")),h=A.o(k.h(0,"dead"))
if(h==null)h=0
s=A.o(k.h(0,"hatched"))
r=A.T(A.f(k.h(0,"set_on")),A.e(k.h(0,"check_day")))
k=A.T(A.f(k.h(0,"set_on")),A.e(k.h(0,"days")))
q=i==null
p=null
if(!q)if(j>0){p=t.t
o=A.b([j-i,1000],p)
p=A.b([j],p)
p=A.D(A.m(o),A.m(p))}o=s==null
n=null
if(!o)if(j>0){n=t.t
m=A.b([s,1000],n)
n=A.b([j],n)
n=A.D(A.m(m),A.m(n))}m=null
if(o||q)o=m
else{o=j-i
if(o>0){m=t.t
l=A.b([s,1000],m)
m=A.b([o],m)
m=A.D(A.m(l),A.m(m))
o=m}else o=m}return A.p(["check_on",r,"out_on",k,"fertile_x10",p,"of_all_x10",n,"of_fertile_x10",o,"left",j-(q?0:i)-h],t.N,t.z)},
$S:3}
A.mR.prototype={
$1(a){var s=t.Y.a($.G.h(0,"farm")),r=s==null?null:s.h(0,"settings")
s=t.f.b(r)?r:B.i
s=A.p3(s,A.f(J.H(a,0))).a
return A.p(["cycle",s[1],"gestation",s[3],"dry",s[2],"check",s[0],"wait",s[4]],t.N,t.I)},
$S:113}
A.mS.prototype={
$1(a){var s=t.P.a(J.H(a,0)),r=A.v5($.G,s),q=A.qK($.G,s),p=A.bH(A.p4($.G,s),t.N,t.z)
p.l(0,"standing",r)
p.l(0,"words",A.lt(r))
p.l(0,"group",q)
p.l(0,"group_name",A.ex(q))
return p},
$S:3}
A.mT.prototype={
$1(a){return A.uX($.G)},
$S:7}
A.mU.prototype={
$1(a){var s,r,q,p=A.b([],t.o)
for(s=t.N,r=0;r<7;++r){q=B.cb[r]
p.push(A.p(["id",q,"words",A.ex(q),"icon",A.qG(q)],s,s))}return p},
$S:16}
A.mV.prototype={
$1(a){return A.p1($.G,A.f(J.H(a,0)))},
$S:52}
A.mW.prototype={
$1(a){return A.p(["late",A.qL($.G),"day",A.p2($.G),"repeats",A.v3($.G),"sires",A.qN($.G,"sire"),"hands",A.qN($.G,"technician"),"males",A.v0($.G)],t.N,t.R)},
$S:19}
A.mY.prototype={
$1(a){var s=J.Q(a),r=A.uY($.G,t.P.a(s.h(a,0)),A.C(s.h(a,1)),A.C(s.h(a,2)))
A:{if(typeof r=="string"){s=A.uU(r)
break A}s=null
break A}return s},
$S:53}
A.mZ.prototype={
$1(a){return A.p0($.G,t.P.a(J.H(a,0)))},
$S:3}
A.n_.prototype={
$1(a){return A.v_($.G)},
$S:7}
A.n0.prototype={
$1(a){return A.qO($.G,A.e(J.H(a,0)))},
$S:3}
A.n1.prototype={
$1(a){return A.qM($.G)},
$S:7}
A.n2.prototype={
$1(a){return A.v6($.G)},
$S:7}
A.n3.prototype={
$1(a){return A.uZ($.G,t.P.a(J.H(a,0)))},
$S:7}
A.n4.prototype={
$1(a){return A.qI(A.f(J.H(a,0)))},
$S:2}
A.n5.prototype={
$1(a){var s=A.uW($.G,A.f(J.H(a,0)))
return s==null?null:s.h(0,"id")},
$S:116}
A.n6.prototype={
$1(a){return"animal:"},
$S:2}
A.n8.prototype={
$1(a){var s,r,q,p,o,n=A.b([],t.gy)
for(s=A.v4(A.e(J.H(a,0))),r=s.length,q=t.n,p=0;p<s.length;s.length===r||(0,A.F)(s),++p){o=s[p]
n.push(A.b([o.a,o.b],q))}return n},
$S:160}
A.n9.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.o,c=A.b([],d)
for(s=t.N,r=0;r<8;++r){q=B.dp[r]
c.push(A.p(["id",q,"words",A.qJ(q)],s,s))}p=A.b([],d)
for(r=0;r<3;++r){q=B.e_[r]
p.push(A.p(["id",q,"words",A.qE(q)],s,s))}d=A.b([],d)
for(r=0;r<4;++r){q=B.K[r]
d.push(A.p(["id",q,"words",A.qH(q)],s,s))}o=A.b([],t.d)
for(n=t.K,r=0;r<5;++r){m=B.d3[r]
o.push(A.p(["mark",m,"words",A.oZ(m),"means",A.uT(m)],s,n))}n=A.oZ(null)
o.push(A.p(["mark",null,"words",n,"means",$.a?"\u098f\u0987 \u09ac\u09be\u0981\u099f \u09ac\u09a8\u09cd\u09a7":"This quarter is blind"],s,t.T))
n=t.s
l=A.b([],n)
for(m=1;m<=5;++m)l.push(A.uV(m))
k=$.a
j=k?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0, \u09b6\u09c1\u0995\u09a8\u09cb \u0993 \u0986\u09b2\u09be\u09a6\u09be \u099c\u09be\u09af\u09bc\u0997\u09be":"A clean, dry place of her own"
i=k?"\u09aa\u09c1\u09b0\u09c1 \u0996\u09a1\u09bc\u09c7\u09b0 \u09ac\u09bf\u099b\u09be\u09a8\u09be":"Thick straw to lie on"
h=k?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u0995\u09be\u09aa\u09a1\u09bc, \u0997\u09b0\u09ae \u09aa\u09be\u09a8\u09bf \u0993 \u09b8\u09be\u09ac\u09be\u09a8":"Clean cloths, warm water and soap"
g=k?"\u09a8\u09be\u09ad\u09bf\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6\u09ae\u09a4\u09cb":"Disinfectant for the navel, as the vet advised"
f=k?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7 \u0996\u09be\u0993\u09af\u09bc\u09be\u09a8\u09cb\u09b0 \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u09ac\u09cb\u09a4\u09b2 \u09ac\u09be \u09ac\u09be\u09b2\u09a4\u09bf":"A clean bottle or bucket for the first milk"
e=k?"\u09b0\u09be\u09a4\u09c7\u09b0 \u0986\u09b2\u09cb \u09ac\u09be \u099f\u09b0\u09cd\u099a":"A light for the night"
j=A.b([j,i,h,g,f,e,k?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0 \u09b9\u09be\u09a4\u09c7\u09b0 \u0995\u09be\u099b\u09c7":"The number of the vet at hand"],n)
k=$.a
i=k?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be \u0995\u09b0\u09c7 \u09a8\u09bf\u09a8, \u09aa\u09cd\u09b0\u09a6\u09be\u09b9 \u09a5\u09be\u0995\u09b2\u09c7 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a6\u09c7\u0996\u09be\u09a8":"Test the udder; see the vet first if a quarter is ill"
h=k?"\u09a6\u09be\u09a8\u09be\u09a6\u09be\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u0995\u09ae\u09be\u09a8, \u0996\u09a1\u09bc \u0993 \u09aa\u09be\u09a8\u09bf \u099a\u09b2\u09ac\u09c7":"Less concentrate; hay and water go on"
g=k?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb \u09a6\u09c1\u0987 \u09ac\u09c7\u09b2\u09be \u09a5\u09c7\u0995\u09c7 \u098f\u0995 \u09ac\u09c7\u09b2\u09be, \u09a4\u09be\u09b0\u09aa\u09b0 \u09ac\u09a8\u09cd\u09a7":"From two milkings to one, then stop"
f=k?"\u09b6\u09c7\u09b7 \u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u09aa\u09b0 \u09ac\u09be\u0981\u099f \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u09b0\u09be\u0996\u09c1\u09a8":"Keep the teats clean after the last milking"
return A.p(["signs",c,"eases",p,"quarters",d,"marks",o,"scores",l,"prepare",j,"drying",A.b([i,h,g,f,k?"\u0993\u09b2\u09be\u09a8\u09c7 \u0993\u09b7\u09c1\u09a7 \u09b2\u09be\u0997\u09ac\u09c7 \u0995\u09bf \u09a8\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"Ask the vet whether the udder needs medicine"],n)],s,t.ew)},
$S:54}
A.na.prototype={
$1(a){return A.oY($.G,A.f(J.H(a,0)))},
$S:46}
A.nb.prototype={
$1(a){var s=$.G,r=A.f(J.H(a,0)),q=A.ew(s,$.bV().h(0,r).$1(s))
return A.p(["title",q.d,"icon",q.c,"words",q.e],t.N,t.T)},
$S:55}
A.nc.prototype={
$1(a){var s=J.Q(a)
return A.uO($.G,A.f(s.h(a,0)),A.f(s.h(a,1)))},
$S:3}
A.nd.prototype={
$1(a){var s=J.Q(a)
return A.uS($.G,A.f(s.h(a,0)),t.P.a(s.h(a,1)))},
$S:3}
A.ne.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=J.Q(a),j=A.f(k.h(a,0)),i=t.P.a(k.h(a,1))
k=$.G
s=A.ew(k,$.bV().h(0,j).$1(k))
k=t.N
r=A.bH(s.au(),k,t.z)
r.l(0,"asks",A.rS(s.f,i))
r.l(0,"lacks",A.uP($.G,j,i))
q=A.b([],t.J)
for(p=A.uQ($.G,j,i),o=p.length,n=t.K,m=0;m<p.length;p.length===o||(0,A.F)(p),++m){l=p[m]
q.push(A.p(["stop",l.a,"words",l.b],k,n))}r.l(0,"notes",q)
return r},
$S:3}
A.nf.prototype={
$1(a){var s=J.Q(a)
return A.uN($.G,A.f(s.h(a,0)),t.P.a(s.h(a,1)),A.f(s.h(a,2)))},
$S:3}
A.ng.prototype={
$1(a){var s=J.Q(a)
return A.bn(A.f(s.h(a,0)),A.f(s.h(a,1)))},
$S:2}
A.nh.prototype={
$1(a){var s,r,q,p=A.b([],t.o)
for(s=t.N,r=0;r<8;++r){q=B.o[r]
p.push(A.p(["id",q,"words",A.j4(q)],s,s))}return p},
$S:16}
A.nj.prototype={
$1(a){var s=J.Q(a)
return A.oW(A.pF("items",s.h(a,0)),A.e(s.h(a,1)))},
$S:2}
A.nk.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=A.b([],t.J)
for(s=A.w_($.G),r=s.length,q=t.N,p=t.K,o=t.o,n=0;n<s.length;s.length===r||(0,A.F)(s),++n){m=s[n]
l=m.b
k=A.vZ(l)
j=A.b([],o)
for(i=J.a3(m.a);i.j();)j.push(new A.mo(i.gm()).$0())
h.push(A.p(["shelf",l,"title",k,"books",j],q,p))}return h},
$S:30}
A.mo.prototype={
$0(){var s=this.a,r=A.rj(s).a,q=t.N
return A.p(["book",s,"icon",r[1],"title",r[2],"about",r[0],"type",r[3]],q,q)},
$S:120}
A.nl.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.X)
for(s=A.pn($.G,A.f(J.H(a,0))),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),q=t.N,p=t.z,r=r.i("h.E");s.j();){o=s.d
if(o==null)o=r.a(o)
n=A.op(A.vW($.G,o))
m=A.aO(q,p)
m.B(0,n)
m.l(0,"record",o)
l.push(m)}return l},
$S:7}
A.nm.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g="kind",f=t.P.a(J.H(a,0)),e=A.b([],t.J)
for(s=A.vY($.G,f),r=s.length,q=t.N,p=t.K,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){n=s[o].a
e.push(A.p(["icon",n[1],"words",n[3],"type",n[2],"given",n[0]],q,p))}s=A.vT($.G,f)
r=$.G
r=J.n(f.h(0,"open"),!0)&&!B.hY.A(0,f.h(0,g))&&A.oY(r,A.i(f.h(0,g))+".save")&&A.aj(r,"daily")
p=A.b([],t.o)
if(J.n(f.h(0,g),"hand"))for(n=A.w3($.G,f),m=n.length,o=0;o<n.length;n.length===m||(0,A.F)(n),++o){l=n[o]
p.push(A.p(["title",l.a,"under",l.b,"value",l.c],q,q))}switch(f.h(0,g)){case"sick":n=A.vV($.G,f)
break
case"order":n=A.vU($.G,f)
break
default:n=null
break}if(J.n(f.h(0,g),"contract")){m=A.b([],t.fy)
for(k=A.ux($.G,f),j=k.length,i=t.T,o=0;o<k.length;k.length===j||(0,A.F)(k),++o){h=k[o].a
m.push(A.p(["name",h[1],"ours",h[2],"theirs",h[3],"difference",h[0]],q,i))}}else m=null
return A.p(["next",e,"again",s,"ends",r,"paid",p,"text",n,"contract",m,"portions",J.n(f.h(0,g),"ration")?A.vr($.G,f):null],q,t.R)},
$S:19}
A.nn.prototype={
$1(a){var s,r,q,p=A.b([],t.o)
for(s=t.N,r=0;r<5;++r){q=B.bq[r]
p.push(A.p(["id",q,"title",A.qp(q).b,"about",A.qp(q).a],s,s))}return p},
$S:16}
A.no.prototype={
$1(a){var s=A.um(t.P.a(J.H(a,0)),A.f($.G.h(0,"today"))).a
return A.p(["icon",s[0],"title",s[1],"under",s[2],"value",s[3]],t.N,t.T)},
$S:55}
A.np.prototype={
$1(b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=null,a7="owes_us_p",a8="dead",a9="death_x10",b0="avg_g",b1="fcr_x100",b2="sell_on",b3=t.z,b4=A.eG(b3)
for(s=A.un($.G),r=s.length,q=0;q<s.length;s.length===r||(0,A.F)(s),++q)b4.n(0,s[q].h(0,"id"))
s=t.X
r=A.b([],s)
for(p=A.oP($.G),o=p.length,n=t.P,m=t.s,l=t.N,k=t.t,j=t.g,q=0;q<p.length;p.length===o||(0,A.F)(p),++q){i=p[q]
h=A.aO(l,b3)
h.B(0,i)
h.l(0,"soon",b4.A(0,i.h(0,"id")))
h.l(0,"feed_words",A.uk(i))
g=A.o(i.h(0,a7))
if(g==null)g=0
f=A.o(i.h(0,"we_owe_p"))
if(f==null)f=0
if(i.h(0,a7)==null)e=a6
else{e=A.b([],m)
if(g>0||f===0){d="\u09aa\u09be\u09ac\u09c7\u09a8 "+A.N(g,a6,!0)
c=A.N(g,a6,!0)+" to get"
e.push($.a?d:c)}if(f>0){d="\u09a6\u09c7\u09ac\u09c7\u09a8 "+A.N(f,a6,!0)
c=A.N(f,a6,!0)+" to pay"
e.push($.a?d:c)}e=B.a.G(e,", ")}h.l(0,"debt",e)
e=A.b([],s)
d=j.a(i.h(0,"batches"))
d=J.I(d==null?B.h:d,n)
c=d.$ti
d=new A.k(d,d.gk(0),c.i("k<h.E>"))
c=c.i("h.E")
while(d.j()){b=d.d
if(b==null)b=c.a(b)
a=A.aO(l,b3)
a.B(0,b)
a0=A.f($.G.h(0,"today"))
a1=A.e(b.h(0,"age_days"))
a2=A.u(A.x(a1),a6)+" \u09a6\u09bf\u09a8"
a1=a1===1?"1 day":A.u(A.x(a1),a6)+" days"
if($.a)a1=a2
a2=A.u(A.x(A.e(b.h(0,"left"))),a6)+"\u099f\u09bf \u0986\u099b\u09c7"
a3=A.u(A.x(A.e(b.h(0,"left"))),a6)+" birds"
a1=A.b([a1,$.a?a2:a3],m)
if(A.a1(b.h(0,a8))){a2=A.u(A.x(A.e(b.h(0,a8))),a6)+"\u099f\u09bf \u09ae\u09b0\u09c7\u099b\u09c7 ("+A.U(A.e(b.h(0,a9)),1,a6)+"%)"
a3=A.i(b.h(0,a8))+" died ("+A.U(A.e(b.h(0,a9)),1,a6)+"%)"
a1.push($.a?a2:a3)}if(A.a1(b.h(0,b0))){a2=A.b([A.e(b.h(0,b0))],k)
a3=A.b([10],k)
a3=A.cG(A.D(A.m(a2),A.m(a3)),2)
a2=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
a2="\u0997\u09a1\u09bc "+(a3+" "+a2)
a3=A.b([A.e(b.h(0,b0))],k)
a4=A.b([10],k)
a4=A.cG(A.D(A.m(a3),A.m(a4)),2)
a3=$.a
a5=a3?"\u0995\u09c7\u099c\u09bf":"kg"
a5="average "+(a4+" "+a5)
a1.push(a3?a2:a5)}if(A.a1(b.h(0,b1)))a1.push("FCR "+A.U(A.e(b.h(0,b1)),2,a6))
if(typeof b.h(0,b2)=="string"){a2="\u09a4\u09c1\u09b2\u09ac\u09c7 "+A.av(A.f(b.h(0,b2)),a0)
a0="to be lifted "+A.av(A.f(b.h(0,b2)),a0)
a1.push($.a?a2:a0)}a.l(0,"words",a1)
e.push(a)}h.l(0,"batches",e)
r.push(h)}return r},
$S:7}
A.nq.prototype={
$1(a){return A.vp(J.I(t.j.a(J.H(a,0)),t.P))},
$S:7}
A.nr.prototype={
$1(a){return A.tO($.G)},
$S:15}
A.ns.prototype={
$1(a){return A.tP($.G,A.f(J.H(a,0)))},
$S:3}
A.nu.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.o,e=A.b([],f)
for(s=A.vH($.G),r=s.length,q=t.N,p=0;p<s.length;s.length===r||(0,A.F)(s),++p){o=s[p]
e.push(A.p(["id",o,"icon",A.ph(o).b,"title",A.ph(o).c,"about",A.ph(o).a],q,q))}f=A.b([],f)
s=A.f($.G.h(0,"today"))
n=B.e.v(s,0,7)+"-01"
m=A.T(n,-1)
r=$.a
l=r?"\u0997\u09a4 \u09ae\u09be\u09b8":"Last month"
k=B.e.v(m,0,7)
j=r?"\u098f\u0987 \u09ae\u09be\u09b8":"This month"
r=r?"\u09b6\u09c7\u09b7 \u09ed \u09a6\u09bf\u09a8":"Last 7 days"
i=A.T(s,-6)
h=$.a?"\u098f\u0987 \u09ac\u099b\u09b0":"This year"
h=[new A.bQ(k+"-01",m,l),new A.bQ(n,s,j),new A.bQ(i,s,r),new A.bQ(B.e.v(s,0,4)+"-01-01",s,h)]
p=0
for(;p<4;++p){g=h[p]
f.push(A.p(["words",g.c,"from",g.a,"to",g.b],q,q))}s=$.a
r=s?"\u09b8\u09cb\u09ae\u09ac\u09be\u09b0":"Monday"
l=s?"\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0":"Tuesday"
k=s?"\u09ac\u09c1\u09a7\u09ac\u09be\u09b0":"Wednesday"
j=s?"\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0":"Thursday"
i=s?"\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0":"Friday"
h=s?"\u09b6\u09a8\u09bf\u09ac\u09be\u09b0":"Saturday"
return A.p(["kinds",e,"spans",f,"weekdays",A.b([r,l,k,j,i,h,s?"\u09b0\u09ac\u09bf\u09ac\u09be\u09b0":"Sunday"],t.s)],q,t.ew)},
$S:54}
A.nv.prototype={
$1(a){var s="name",r="owes_us_p",q=$.G,p=t.P.a(J.H(a,0)),o=t.f,n="\u0986\u09b8\u09b8\u09be\u09b2\u09be\u09ae\u09c1 \u0986\u09b2\u09be\u0987\u0995\u09c1\u09ae "+A.i(p.h(0,s))+"\u0964 "+A.i(o.a(q.h(0,"farm")).h(0,s))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u0986\u09aa\u09a8\u09be\u09b0 \u0995\u09be\u099b\u09c7 "+A.N(A.e(p.h(0,r)),null,!0)+" \u09ac\u09be\u0995\u09bf \u0986\u099b\u09c7\u0964 \u09b8\u09c1\u09ac\u09bf\u09a7\u09be\u09ae\u09a4\u09cb \u09a6\u09bf\u09b2\u09c7 \u0989\u09aa\u0995\u09be\u09b0 \u09b9\u09af\u09bc\u0964 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u0995\u09bf\u099b\u09c1 \u09a8\u09be \u09ae\u09bf\u09b2\u09b2\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7\u09a8\u0964"
p="Dear "+A.i(p.h(0,s))+", by the book of "+A.i(o.a(q.h(0,"farm")).h(0,s))+" "+A.N(A.e(p.h(0,r)),null,!0)+" is still open. Please pay when it suits you, and tell us if your book differs."
return $.a?n:p},
$S:2}
A.nw.prototype={
$1(a3){var s,r,q,p,o,n,m,l,k,j=null,i="state",h="count",g="lot_no",f="due_on",e=$.G,d=J.Q(a3),c=t.P,b=c.a(d.h(a3,0)),a=A.f(e.h(0,"today")),a0=J.n(b.h(0,i),"done"),a1=A.C(b.h(0,"until_on")),a2=A.i(b.h(0,"name"))
e=A.kM(e,b)
if(e==null)if(b.h(0,"species")==null)e=j
else e=$.a?"\u09aa\u09c1\u09b0\u09cb \u09aa\u09be\u09b2":"The whole herd"
s=t.m
e=A.b([e,A.C(b.h(0,"way"))],s)
if(a0){s=A.b([],s)
if(b.h(0,h)!=null){r=A.u(A.x(A.e(b.h(0,h))),j)+"\u099f\u09bf\u0995\u09c7"
q=A.i(b.h(0,h))+" given"
s.push($.a?r:q)}if(b.h(0,g)!=null){r="\u09ad\u09be\u09af\u09bc\u09be\u09b2 "+A.i(b.h(0,g))
q="vial "+A.i(b.h(0,g))
s.push($.a?r:q)}if(J.n(b.h(0,"cold"),!1))s.push($.a?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be\u09af\u09bc \u099b\u09bf\u09b2 \u09a8\u09be":"was not kept cold")
s.push(A.C(b.h(0,"given_by")))
B.a.B(e,s)}if(J.n(b.h(0,i),"skipped")){s="\u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09a8\u09bf: "+A.i(b.h(0,"reason"))
r="left out: "+A.i(b.h(0,"reason"))
e.push($.a?s:r)}if(J.n(b.h(0,i),"due")){s="\u09b8\u09c2\u09a4\u09cd\u09b0: "+A.i(b.h(0,"source"))
r="source: "+A.i(b.h(0,"source"))
e.push($.a?s:r)}e=A.pl(e)
if(a0||J.n(b.h(0,i),"skipped"))b=A.av(A.f(b.h(0,"done_on")),a)
else b=a1==null||a1===b.h(0,f)?A.av(A.f(b.h(0,f)),a):A.M(A.f(b.h(0,f)))+" \u2013 "+A.M(a1)
s=t.N
r=t.z
b=A.bH(A.op(new A.by(["farm/vial",a2,e,b])),s,r)
e=A.b([],t.X)
a2=t.g.a($.G.h(0,"items"))
a2=J.I(a2==null?B.h:a2,c)
q=a2.$ti
a2=new A.k(a2,a2.gk(0),q.i("k<h.E>"))
q=q.i("h.E")
p=t.Y
while(a2.j()){o=a2.d
if(o==null)o=q.a(o)
if(J.n(o.h(0,"kind"),"vaccine")&&o.h(0,"pack")!=null){n=A.bL($.G,"batches",c.a(d.h(a3,0)).h(0,"batch_id"))
n=p.a(n==null?j:n.h(0,"figures"))
m=A.o(n==null?j:n.h(0,"left"))
l=A.o(o.h(0,"pack"))
k=m==null||l==null?j:B.c.Y(m+l-1,l)
if(A.a1(k))e.push(A.p(["item_id",o.h(0,"id"),"n",k],s,r))}}b.l(0,"vials",e)
return b},
$S:3}
A.nx.prototype={
$1(a){var s,r,q,p=J.Q(a),o=t.P,n=t.N,m=A.bH(A.op(A.vX($.G,o.a(p.h(a,0)))),n,t.z)
n=A.K(n,t.T)
for(s=0;s<3;++s){r=B.L[s]
q=A.f(o.a(p.h(a,0)).h(0,"last_dose_on"))
n.l(0,r,A.eo(A.o(o.a(p.h(a,0)).h(0,r+"_days")),q).a)}m.l(0,"free",n)
return m},
$S:3}
A.ny.prototype={
$1(a){var s=J.I(t.j.a(J.H(a,0)),t.N),r=A.b([],t.s)
if(s.A(s,"water")||s.A(s,"water_high"))r.push($.a?"\u09aa\u09be\u09a8\u09bf\u09b0 \u09b2\u09be\u0987\u09a8, \u09a8\u09bf\u09aa\u09b2 \u0993 \u099f\u09cd\u09af\u09be\u0982\u0995":"Water line, nipples and tank")
r.push($.a?"\u09aa\u09be\u0996\u09bf\u09b0 \u09a8\u09a1\u09bc\u09be\u099a\u09a1\u09bc\u09be \u0993 \u09a1\u09be\u0995":"How the birds move and sound")
r.push($.a?"\u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be\u09b0 \u09b0\u0982 \u0993 \u0998\u09a8\u09a4\u09cd\u09ac":"Colour and thickness of the droppings")
r.push($.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u0997\u09a8\u09cd\u09a7 \u0993 \u09ac\u09be\u09a4\u09be\u09b8":"Warmth, smell and air of the shed")
if(s.A(s,"feed")||s.A(s,"eggs"))r.push($.a?"\u0996\u09be\u09a6\u09cd\u09af \u09a8\u09a4\u09c1\u09a8 \u09ac\u09b8\u09cd\u09a4\u09be\u09b0 \u0995\u09bf \u09a8\u09be, \u09ad\u09c7\u099c\u09be \u09ac\u09be \u099b\u09a4\u09cd\u09b0\u09be\u0995 \u0986\u099b\u09c7 \u0995\u09bf \u09a8\u09be":"Whether the feed is a new bag, damp or mouldy")
if(s.A(s,"eggs"))r.push($.a?"\u0986\u09b2\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc \u09a0\u09bf\u0995 \u0986\u099b\u09c7 \u0995\u09bf \u09a8\u09be":"Whether the hours of light are right")
if(s.A(s,"dead"))r.push($.a?"\u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09bf\u0996\u09c7 \u09b0\u09be\u0996\u09c1\u09a8":"Write the signs on the dead")
return r},
$S:15}
A.nz.prototype={
$1(a){return A.pX($.G,A.e(J.H(a,0)))},
$S:3}
A.nA.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.J)
for(s=A.uC($.G),r=s.length,q=t.N,p=t.K,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){n=s[o].a
m=n[1]
l=n[3]
k=n[2]
j=n[0]
if(j>0){k=A.u(A.x(j),null)+"\u099f\u09bf \u09aa\u09a1\u09bc\u09c7 \u0986\u099b\u09c7"
j=""+j+" left"
k=$.a?k:j}else if(k>0){j=A.u(A.x(k),null)+"\u099f\u09bf \u09ac\u09be\u0995\u09bf"
k=""+k+" open"
if($.a)k=j}else k=$.a?"\u09b8\u09ac \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"All done"
i.push(A.p(["name",m,"under",l,"value",k,"open",n[2],"late",n[0]],q,p))}return i},
$S:30}
A.nB.prototype={
$1(a){return A.wl($.G)},
$S:3}
A.nC.prototype={
$1(a){return A.wp($.G)},
$S:7}
A.nD.prototype={
$1(a){var s=J.Q(a),r=t.P.a(s.h(a,0)),q=A.e(s.h(a,1))
s=A.e(s.h(a,2))
return A.wq(r,A.ei().gbF(),q,s)},
$S:22}
A.nF.prototype={
$1(a){return A.vL($.G,A.e(J.H(a,0)))},
$S:7}
A.nG.prototype={
$1(a){return A.vO($.G)},
$S:7}
A.nH.prototype={
$1(a){var s=J.Q(a),r=t.P,q=new A.ob()
r=A.uA(r.a(s.h(a,0)),J.I(t.j.a(s.h(a,1)),r)).a
return A.p(["same",r[3],"ours",q.$1(r[1]),"theirs",q.$1(r[2]),"difference_p",r[0]],t.N,t.K)},
$S:32}
A.ob.prototype={
$1(a){var s,r,q,p,o,n
t.ce.a(a)
s=A.b([],t.X)
for(r=a.length,q=t.N,p=t.z,o=0;o<a.length;a.length===r||(0,A.F)(a),++o){n=a[o]
s.push(A.p(["on",n.a,"p",n.b],q,p))}return s},
$S:122}
A.nI.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=new A.oa(),h=t.P.a(J.H(a,0)),g=A.b([],t.dY)
for(s=A.pn($.G,"nutrient"),r=s.$ti,s=new A.k(s,s.gk(0),r.i("k<h.E>")),r=r.i("h.E"),q=t.f;s.j();){p=s.d
if(p==null)p=r.a(p)
if(J.n(p.h(0,"open"),!0)){o=A.pF("items",p.h(0,"item_id"))
if(q.b(o)){n=o.h(0,"price_p")!=null
m=o}else{m=null
n=!1}if(n){n=A.f(m.h(0,"id"))
l=A.e(m.h(0,"price_p"))
g.push(new A.e2([i.$1(p.h(0,"values")),n,A.o(p.h(0,"most_x10")),l]))}}}if(g.length===0)return null
g=A.vk(g,i.$1(h.h(0,"least")),i.$1(h.h(0,"most"))).a
s=g[1]
r=g[3]
q=g[2]
p=g[4]
n=A.b([],t.m)
for(g=g[0],l=g.length,k=0;k<g.length;g.length===l||(0,A.F)(g),++k){j=g[k]
n.push(j==="nothing"?null:A.j4(j))}return A.p(["grams",s,"kg_p",r,"holds",q,"unknown",p,"fails",n],t.N,t.K)},
$S:123}
A.oa.prototype={
$1(a){var s,r=A.K(t.N,t.S),q=(t.f.b(a)?a:B.i).gP()
q=q.gp(q)
while(q.j()){s=q.gm()
r.l(0,A.f(s.a),A.e(s.b))}return r},
$S:124}
A.nJ.prototype={
$1(a){return A.kh(A.f(J.H(a,0)))},
$S:2}
A.nK.prototype={
$1(a){var s=J.Q(a)
return A.vI($.G,A.f(s.h(a,0)),A.e(s.h(a,1)))},
$S:53}
A.nL.prototype={
$1(a){var s,r,q,p,o,n,m=t.P.a(J.H(a,0)),l=t.s,k=A.b([],l)
for(s=J.a3(t.j.a($.G.h(0,"units"))),r=t.f;s.j();){q=r.a(s.gm())
if(J.n(q.h(0,"id"),m.h(0,"unit_id")))k.push(A.i(q.h(0,"name")))}k=B.a.aJ(k)
s=A.f($.G.h(0,"today"))
q=A.i(m.h(0,"name"))
l=A.b([k],l)
if(m.h(0,"at")==null)l.push($.a?"\u098f\u0996\u09a8\u0993 \u0995\u09bf\u099b\u09c1 \u09aa\u09be\u09a0\u09be\u09af\u09bc\u09a8\u09bf":"has sent nothing yet")
else if(J.n(m.h(0,"wrong"),"silent"))l.push($.a?"\u09e9 \u0998\u09a3\u09cd\u099f\u09be\u09b0 \u09ac\u09c7\u09b6\u09bf \u0996\u09ac\u09b0 \u09a8\u09c7\u0987":"no word for more than 3 hours")
else B.a.B(l,A.ri(r.a(m.h(0,"last"))))
l=B.a.G(l,", ")
if(m.h(0,"at")==null)k=null
else{k=A.e(m.h(0,"at"))
p=A.qd(k)
o=B.c.E(B.c.q(k,60)+360,1440)
n=A.pj(B.e.ar(""+B.c.q(o,60),2,"0")+":"+B.e.ar(""+B.c.E(o,60),2,"0"))
k=p===s?n:A.M(p)+", "+n}return A.op(new A.by(["ui/thermometer-simple",q,l,k]))},
$S:3}
A.nM.prototype={
$1(a){var s,r="\n\nHeader:\nAuthorization: Bearer ",q=J.Q(a),p=A.f(q.h(a,0))
q=A.f(q.h(a,1))
s="\u09af\u09a8\u09cd\u09a4\u09cd\u09b0\u099f\u09bf \u098f\u0987 \u09a0\u09bf\u0995\u09be\u09a8\u09be\u09af\u09bc POST \u0995\u09b0\u09ac\u09c7:\n"+p+r+q+'\nContent-Type: application/json\n\n\u09a4\u09a5\u09cd\u09af, \u09af\u09c7\u099f\u09bf \u09ae\u09be\u09aa\u09c7 \u09b6\u09c1\u09a7\u09c1 \u09b8\u09c7\u099f\u09bf:\n{"temp_c": 30.5, "humidity": 65, "ammonia_ppm": 12}\n\n\u09eb \u09a5\u09c7\u0995\u09c7 \u09e7\u09eb \u09ae\u09bf\u09a8\u09bf\u099f \u09aa\u09b0 \u09aa\u09b0 \u09aa\u09be\u09a0\u09be\u09b2\u09c7\u0987 \u09b9\u09ac\u09c7\u0964'
q="The device sends a POST to this address:\n"+p+r+q+'\nContent-Type: application/json\n\nWhat it measures, and only that:\n{"temp_c": 30.5, "humidity": 65, "ammonia_ppm": 12}\n\nOnce in 5 to 15 minutes is enough.'
return $.a?s:q},
$S:2}
A.nN.prototype={
$1(a){var s,r,q="low_p",p=t.P.a(J.H(a,0)),o=A.tR(A.f(p.h(0,"what"))),n=A.tQ(A.f(p.h(0,"what"))),m=J.n(p.h(0,q),p.h(0,"high_p"))?A.N(A.e(p.h(0,q)),null,!0):A.N(A.e(p.h(0,q)),null,!0)+"\u2013"+A.N(A.e(p.h(0,"high_p")),null,!0)
if(p.h(0,"on")!=null){s=A.f($.G.h(0,"today"))
r=A.f(p.h(0,"on"))
r=B.c.q(A.A(s+"T00:00:00Z").L(A.A(r+"T00:00:00Z")).a,864e8)>3
s=r}else s=!1
return A.p(["what",o,"each",n,"price",m,"old",s],t.N,t.K)},
$S:32}
A.nO.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.X)
for(s=A.lB($.G),r=s.length,q=t.N,p=t.z,o=0;o<s.length;s.length===r||(0,A.F)(s),++o){n=s[o]
m=A.aO(q,p)
m.B(0,n)
m.B(0,A.t1(A.lw($.G,n)))
l.push(m)}return l},
$S:7}
A.nQ.prototype={
$1(a){return A.yf($.G)},
$S:2}
A.nR.prototype={
$1(a){var s=J.Q(a)
return A.t1(A.uK($.G,A.f(s.h(a,0)),t.P.a(s.h(a,1))))},
$S:3}
A.nS.prototype={
$1(a){return A.pd(A.f(J.H(a,0)))},
$S:2}
A.nT.prototype={
$1(a){return B.dN},
$S:15}
A.nU.prototype={
$1(a){return A.df(A.f(J.H(a,0)))},
$S:2}
A.nV.prototype={
$1(a){return A.ro(A.f(J.H(a,0)))},
$S:2}
A.nW.prototype={
$1(a){return A.lt(A.f(J.H(a,0)))},
$S:2}
A.nX.prototype={
$1(a){return A.w5(A.f(J.H(a,0)))},
$S:2}
A.nY.prototype={
$1(a){var s=J.Q(a),r=t.N
return A.p(["name",A.jV(A.f(s.h(a,0))),"icon",A.p9(A.f(s.h(a,0)))],r,r)},
$S:125}
A.nZ.prototype={
$1(a){return A.p(["birds",B.D,"cattle",B.v],t.N,t.dy)},
$S:126}
A.o0.prototype={
$1(a){return A.u(A.x(A.e(J.H(a,0))),null)},
$S:2}
A.o1.prototype={
$1(a){return A.u(A.f(J.H(a,0)),null)},
$S:2}
A.o2.prototype={
$1(a){var s=J.Q(a)
return A.U(A.e(s.h(a,0)),A.e(s.h(a,1)),null)},
$S:2}
A.o3.prototype={
$1(a){return A.vK(A.f(J.H(a,0)))},
$S:52}
A.o4.prototype={
$1(a){var s=J.Q(a)
return A.N(A.e(s.h(a,0)),null,A.fd(s.h(a,1)))},
$S:2}
A.o5.prototype={
$1(a){return A.a2(A.e(J.H(a,0)))},
$S:2}
A.o6.prototype={
$1(a){return A.M(A.f(J.H(a,0)))},
$S:2}
A.o7.prototype={
$1(a){var s,r,q=A.vu(A.A(A.f(J.H(a,0))))-1
if(!(q>=0&&q<7))return A.j(B.I,q)
s=B.I[q]
q=s.a
r=s.b
return $.a?q:r},
$S:2}
A.o8.prototype={
$1(a){return A.av(A.f(J.H(a,0)),A.f($.G.h(0,"today")))},
$S:2}
A.o9.prototype={
$1(a){return A.pj(A.f(J.H(a,0)))},
$S:2}
A.mt.prototype={
$1(a){var s=J.Q(a)
return A.ei().bI(A.e(s.h(a,0)),A.o(s.h(a,1)))},
$S:2}
A.mu.prototype={
$1(a){var s=J.Q(a)
return A.ei().bJ(A.f(s.h(a,0)),A.o(s.h(a,1)))},
$S:47}
A.mv.prototype={
$1(a){return A.ei().gbK()},
$S:2}
A.mw.prototype={
$1(a){return A.rw(A.f(J.H(a,0)))},
$S:2}
A.mx.prototype={
$1(a){return A.ei().gb5()},
$S:2}
A.my.prototype={
$1(a){return A.rv(A.f(J.H(a,0)))},
$S:2}
A.mz.prototype={
$1(a){return A.ei().aw(A.e(J.H(a,0)))},
$S:2}
A.mA.prototype={
$1(a){return A.a5(A.e(J.H(a,0)))},
$S:2}
A.mB.prototype={
$1(a){return A.at(A.e(J.H(a,0)))},
$S:2}
A.mC.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.f(J.H(a,0)),f=new A.ku(A.b([],t.v))
f.cj(g)
s=A.vy(B.P,f,1)
r=A.vA(new A.kr(s,B.P,s*4+17,f))
f=t.s
g=A.b([],f)
for(q=r.a,p=r.e,o=p.length,n=q-1,m=0;m<q;++m){l=A.b([],f)
for(k=m*q,j=q<=m,i=0;i<q;++i){if(j)A.ab(A.ai(m,0,n,"row",null))
if(q<=i)A.ab(A.ai(i,0,n,"col",null))
h=k+i
if(!(h<o))return A.j(p,h)
l.push(p[h]===2?"1":"0")}g.push(B.a.aJ(l))}return g},
$S:15}
A.oE.prototype={
$2(a,b){var s
A.f(a)
A.f(b)
s=$.tv().h(0,a)
s.toString
return B.A.cp(s.$1(t.j.a(B.A.cn(b,null))),null)},
$S:29};(function aliases(){var s=J.bG.prototype
s.bQ=s.t
s=A.h.prototype
s.bR=s.aN
s=A.q.prototype
s.bP=s.am})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_1,o=hunkHelpers.installStaticTearOff
s(J,"xb","vc",127)
r(J.J.prototype,"gab","A",10)
r(A.bv.prototype,"gab","A",10)
q(A.bD.prototype,"gaj","J",10)
p(A,"xo","xq",14)
q(A.ae.prototype,"gaj","J",10)
r(A.ap.prototype,"gab","A",10)
q(A.aN.prototype,"gaj","J",10)
r(A.h.prototype,"gab","A",10)
q(A.a_.prototype,"gaj","J",10)
q(A.c6.prototype,"gaj","J",10)
p(A,"yb","x_",40)
q(A.dD.prototype,"gaj","J",10)
r(A.q.prototype,"gab","A",10)
o(A,"xG",0,function(){return{culled:B.f,dead:B.f,moved:B.f,placed:B.f,sold:B.f}},["$5$culled$dead$moved$placed$sold"],["u2"],128,0)
o(A,"xW",0,function(){return{avgG:B.f,birds:B.f}},["$2$avgG$birds"],["ua"],129,0)
o(A,"xS",0,function(){return{feedG:B.f,weightG:B.f}},["$2$feedG$weightG"],["u7"],130,0)
o(A,"xQ",0,function(){return{ageDays:B.f,feedG:B.f,placed:B.f,weightG:B.f}},["$4$ageDays$feedG$placed$weightG"],["qe"],131,0)
o(A,"xI",0,function(){return{costP:B.f,weightG:B.f}},["$2$costP$weightG"],["u4"],132,0)
o(A,"y3",0,function(){return{costP:B.f,priceP:B.f}},["$2$costP$priceP"],["ud"],133,0)
o(A,"xU",0,function(){return{avgG:B.f,birds:B.f,deathPer100k:B.f,feedG:B.f,feedPriceP:B.f,gainG:B.f,otherP:B.f,priceTodayP:B.f,priceTomorrowP:B.f}},["$9$avgG$birds$deathPer100k$feedG$feedPriceP$gainG$otherP$priceTodayP$priceTomorrowP"],["qf"],134,0)
o(A,"xV",0,function(){return{eggs:B.f,hens:B.f}},["$2$eggs$hens"],["u9"],135,0)
o(A,"xT",0,function(){return{eggs:B.f,feedG:B.f,feedPriceP:B.f,hens:B.f}},["$4$eggs$feedG$feedPriceP$hens"],["u8"],136,0)
o(A,"xP",0,function(){return{eggs:B.f,feedP:B.f,otherP:B.f,rearP:B.f}},["$4$eggs$feedP$otherP$rearP"],["oM"],137,0)
o(A,"y1",0,function(){return{costP:B.f,days:B.f,endP:B.f,months:B.f}},["$4$costP$days$endP$months"],["ql"],138,0)
o(A,"y_",0,function(){return{part:B.f,whole:B.f}},["$2$part$whole"],["ub"],139,0)
o(A,"xN",0,function(){return{apart:B.f,before:B.f,need:B.f,now:B.f}},["$4$apart$before$need$now"],["qc"],140,0)
o(A,"xR",0,function(){return{baseFatX100:B.f,baseP:B.f,fatX100:B.f,stepP:B.f}},["$4$baseFatX100$baseP$fatX100$stepP"],["u6"],141,0)
o(A,"xH",0,function(){return{cycleDays:B.f,dryDays:B.f,gestationDays:B.f,served:B.f}},["$4$cycleDays$dryDays$gestationDays$served"],["u3"],142,0)
o(A,"xZ",0,function(){return{calved:B.f,goal:B.f,served:null,today:B.f}},["$4$calved$goal$served$today"],["qj"],143,0)
o(A,"xY",0,function(){return{cycleDays:B.f,from:B.f,last:B.f}},["$3$cycleDays$from$last"],["oN"],144,0)
o(A,"y4",0,function(){return{minute:B.f,seen:B.f}},["$2$minute$seen"],["ue"],145,0)
o(A,"y5",0,function(){return{girthCm:B.f,lengthCm:B.f}},["$2$girthCm$lengthCm"],["ug"],146,0)
o(A,"xL",0,function(){return{days:B.f,fromG:B.f,toG:B.f}},["$3$days$fromG$toG"],["qa"],147,0)
o(A,"xX",0,function(){return{day:B.f,month:B.f,year:B.f}},["$3$day$month$year"],["qh"],148,0)
o(A,"xM",0,function(){return{perDay:B.f,stock:B.f}},["$2$perDay$stock"],["qb"],149,0)
o(A,"xF",0,function(){return{priceP:B.f,qty:B.f}},["$2$priceP$qty"],["u0"],150,0)
o(A,"xJ",0,function(){return{cashP:B.f,creditP:B.f,days:B.f}},["$3$cashP$creditP$days"],["q9"],151,0)
o(A,"y0",0,function(){return{fixedG:B.f,milkMl:B.f,per100kgG:B.f,perLitreG:B.f,pregnant:B.f,pregnantG:B.f,weightG:B.f}},["$7$fixedG$milkMl$per100kgG$perLitreG$pregnant$pregnantG$weightG"],["qk"],152,0)
o(A,"y8",0,function(){return{days:B.f,lastDose:B.f}},["$2$days$lastDose"],["eo"],153,0)
o(A,"y2",0,function(){return{days:B.f,lastDose:B.f,today:B.f}},["$3$days$lastDose$today"],["uc"],154,0)
o(A,"xK",0,function(){return{birds:B.f,capacity:B.f,lengthCm:B.f,sqftX100:B.f,widthCm:B.f}},["$5$birds$capacity$lengthCm$sqftX100$widthCm"],["u5"],155,0)
o(A,"y7",0,function(){return{least:B.f,times:B.f,value:B.f,yesterday:B.f}},["$4$least$times$value$yesterday"],["ui"],156,0)
o(A,"xE",0,function(){return{on:B.f,placedOn:B.f}},["$2$on$placedOn"],["tZ"],157,0)
o(A,"xO",0,function(){return{utcSeconds:B.f}},["$1$utcSeconds"],["qd"],158,0)
o(A,"y6",0,function(){return{lastServerSeconds:B.f,phoneSeconds:B.f}},["$2$lastServerSeconds$phoneSeconds"],["uh"],159,0)
o(A,"yC",1,function(){return{bangla:null}},["$2$bangla","$1"],["rf",function(a){return A.rf(a,null)}],117,0)
o(A,"oH",1,function(){return{bangla:null,short:!1}},["$3$bangla$short","$1"],["N",function(a){return A.N(a,null,!1)}],107,0)
p(A,"tb","a5",13)
p(A,"yD","at",13)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.L,null)
q(A.L,[A.p7,J.eB,A.dp,J.bY,A.q,A.cX,A.a_,A.bE,A.a6,A.h,A.kL,A.k,A.de,A.aL,A.ce,A.dq,A.d3,A.dy,A.di,A.aI,A.bl,A.bN,A.bs,A.P,A.c6,A.cY,A.ch,A.bK,A.eD,A.lK,A.kj,A.mi,A.jW,A.dc,A.c5,A.c4,A.c3,A.dG,A.dz,A.ds,A.fc,A.m8,A.ml,A.b5,A.f8,A.mj,A.cl,A.fa,A.ci,A.dF,A.eg,A.es,A.eu,A.mf,A.mm,A.ak,A.bj,A.c_,A.ma,A.eK,A.dr,A.mb,A.hZ,A.eA,A.V,A.c8,A.cc,A.l,A.O,A.cF,A.kq,A.dk,A.eR,A.eP,A.eQ,A.jJ,A.ku,A.eS,A.kr,A.dl,A.eT])
q(J.eB,[J.d5,J.d6,J.d9,J.cz,J.cA,J.cy,J.bF])
q(J.d9,[J.bG,J.J,A.c7,A.dg])
q(J.bG,[J.eL,J.bM,J.bo])
r(J.eC,A.dp)
r(J.jK,J.J)
q(J.cy,[J.cx,J.d7])
q(A.q,[A.bv,A.S,A.bp,A.B,A.cd,A.br,A.dx,A.aU,A.c2,A.cg,A.f3,A.fb,A.bR])
q(A.bv,[A.bZ,A.eh])
r(A.dC,A.bZ)
r(A.dB,A.eh)
r(A.aF,A.dB)
q(A.a_,[A.bD,A.aN,A.dD])
q(A.bE,[A.eq,A.er,A.h6,A.f0,A.oA,A.oC,A.jX,A.md,A.m7,A.hx,A.hy,A.fn,A.fI,A.fJ,A.fL,A.fK,A.fG,A.fx,A.fy,A.fH,A.fF,A.fB,A.fC,A.fu,A.jP,A.jR,A.jS,A.fW,A.fR,A.kB,A.kD,A.kz,A.kA,A.kx,A.he,A.hm,A.hn,A.hf,A.hg,A.hh,A.hi,A.ho,A.hc,A.fM,A.fN,A.fP,A.fO,A.h_,A.h0,A.h1,A.h3,A.h2,A.hp,A.hr,A.h9,A.ha,A.hH,A.hI,A.hK,A.hL,A.hO,A.hP,A.ow,A.iW,A.iX,A.i3,A.i4,A.i5,A.ih,A.it,A.iE,A.iP,A.iS,A.iT,A.iU,A.iV,A.i6,A.i7,A.i8,A.i9,A.ia,A.ib,A.ic,A.id,A.ie,A.ig,A.ii,A.ij,A.ik,A.il,A.im,A.io,A.ip,A.iq,A.ir,A.is,A.iu,A.iv,A.iw,A.ix,A.iy,A.iz,A.iA,A.iB,A.iC,A.iD,A.iF,A.iG,A.iH,A.iI,A.iJ,A.iK,A.iL,A.i2,A.iM,A.iN,A.iO,A.iQ,A.iR,A.i_,A.iY,A.iZ,A.j_,A.j0,A.j1,A.i1,A.i0,A.j6,A.jv,A.j8,A.jq,A.jd,A.jA,A.jz,A.jf,A.jg,A.jm,A.jk,A.jo,A.jl,A.j9,A.jH,A.jC,A.jD,A.jG,A.jF,A.ka,A.kc,A.kd,A.ke,A.kf,A.kb,A.k5,A.k6,A.k8,A.k9,A.lT,A.lN,A.m3,A.m_,A.lX,A.lY,A.m1,A.lv,A.ot,A.os,A.hY,A.hW,A.hT,A.hU,A.hV,A.kQ,A.l3,A.kP,A.l_,A.kZ,A.kX,A.kT,A.kU,A.kR,A.kS,A.l0,A.l8,A.l4,A.la,A.l5,A.lf,A.lj,A.lc,A.lr,A.lm,A.ll,A.lq,A.hB,A.hC,A.hG,A.hD,A.kG,A.kJ,A.kH,A.lC,A.lD,A.lF,A.lG,A.lH,A.lJ,A.lz,A.ks,A.og,A.mp,A.mq,A.mr,A.mM,A.mX,A.n7,A.ni,A.nt,A.nE,A.nP,A.o_,A.ms,A.mD,A.mE,A.mF,A.mG,A.mH,A.mI,A.mJ,A.mK,A.mL,A.mN,A.mO,A.mP,A.mQ,A.mR,A.mS,A.mT,A.mU,A.mV,A.mW,A.mY,A.mZ,A.n_,A.n0,A.n1,A.n2,A.n3,A.n4,A.n5,A.n6,A.n8,A.n9,A.na,A.nb,A.nc,A.nd,A.ne,A.nf,A.ng,A.nh,A.nj,A.nk,A.nl,A.nm,A.nn,A.no,A.np,A.nq,A.nr,A.ns,A.nu,A.nv,A.nw,A.nx,A.ny,A.nz,A.nA,A.nB,A.nC,A.nD,A.nF,A.nG,A.nH,A.ob,A.nI,A.oa,A.nJ,A.nK,A.nL,A.nM,A.nN,A.nO,A.nQ,A.nR,A.nS,A.nT,A.nU,A.nV,A.nW,A.nX,A.nY,A.nZ,A.o0,A.o1,A.o2,A.o3,A.o4,A.o5,A.o6,A.o7,A.o8,A.o9,A.mt,A.mu,A.mv,A.mw,A.mx,A.my,A.mz,A.mA,A.mB,A.mC])
q(A.eq,[A.h8,A.kn,A.hs,A.ou,A.j3,A.jb,A.js,A.ji,A.jx,A.jy,A.jn,A.k0,A.hS,A.kY,A.kV,A.kW,A.l1,A.ls,A.hE,A.kp,A.od,A.mo])
q(A.er,[A.h7,A.ko,A.jL,A.oB,A.jY,A.mg,A.m6,A.oq,A.ki,A.fo,A.fp,A.fq,A.fr,A.fs,A.km,A.hz,A.fz,A.fE,A.fD,A.fA,A.ft,A.fv,A.fw,A.jT,A.jU,A.jQ,A.fS,A.fT,A.fU,A.fV,A.kF,A.kC,A.kE,A.ky,A.hk,A.hl,A.hj,A.hd,A.fQ,A.fX,A.fY,A.h4,A.fZ,A.hu,A.hb,A.hJ,A.hQ,A.hM,A.hN,A.ov,A.ox,A.j2,A.jp,A.jc,A.je,A.jt,A.jj,A.jB,A.jr,A.jh,A.jE,A.kg,A.k2,A.k3,A.k4,A.k7,A.jZ,A.k1,A.k_,A.lU,A.lV,A.lW,A.lO,A.lR,A.lQ,A.lS,A.m0,A.lZ,A.m2,A.m4,A.kK,A.lx,A.kw,A.hX,A.hR,A.kN,A.l2,A.l9,A.l7,A.l6,A.lh,A.lo,A.lp,A.ln,A.li,A.hF,A.lE,A.lI,A.ly,A.lA,A.oh,A.oi,A.oj,A.ok,A.ol,A.om,A.on,A.oo,A.oE])
q(A.a6,[A.db,A.du,A.eE,A.f2,A.eW,A.f7,A.da,A.em,A.bd,A.eJ,A.dw,A.f1,A.cC,A.et])
r(A.cH,A.h)
r(A.ct,A.cH)
q(A.S,[A.a4,A.d2,A.ad,A.ah,A.a7,A.dE])
q(A.a4,[A.dt,A.aT,A.aV,A.f9])
r(A.d0,A.bp)
r(A.d1,A.cd)
r(A.cv,A.br)
r(A.cu,A.c2)
q(A.P,[A.au,A.aC,A.a9])
q(A.au,[A.y,A.bw,A.dJ,A.dK,A.dL,A.ck,A.dM,A.dN,A.bO,A.bx,A.bP,A.dO,A.cI,A.dP])
q(A.aC,[A.al,A.bh,A.dQ,A.dR,A.dS,A.dT,A.dU,A.cJ,A.bQ,A.v,A.ax,A.dV])
q(A.a9,[A.aM,A.a0,A.cK,A.cL,A.dW,A.dX,A.dY,A.dZ,A.e_,A.e0,A.e1,A.e2,A.by,A.e3,A.e4,A.e5,A.e6,A.cM,A.e7,A.e8,A.e9])
r(A.cN,A.c6)
r(A.cf,A.cN)
r(A.cZ,A.cf)
r(A.ae,A.cY)
q(A.bK,[A.d_,A.ea])
r(A.ap,A.d_)
r(A.dj,A.du)
q(A.f0,[A.f_,A.cs])
q(A.dg,[A.eH,A.bq])
r(A.dH,A.bq)
r(A.dI,A.dH)
r(A.bI,A.dI)
q(A.bI,[A.eI,A.dh])
r(A.eb,A.f7)
r(A.b8,A.ea)
r(A.eF,A.da)
r(A.jM,A.es)
q(A.eu,[A.jO,A.jN,A.lM])
r(A.me,A.mf)
q(A.bd,[A.dm,A.ey])
q(A.ma,[A.kt,A.cB])
s(A.cH,A.bN)
s(A.eh,A.h)
s(A.dH,A.h)
s(A.dI,A.bl)
s(A.cN,A.eg)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",W:"double",az:"num",d:"String",t:"bool",c8:"Null",w:"List",L:"Object",r:"Map",aS:"JSObject"},mangledNames:{},types:["t(r<d,@>)","O(r<d,@>)","d(w<@>)","r<d,@>(w<@>)","c(c,c)","c(r<d,@>,r<d,@>)","c(c,r<d,@>)","w<r<d,@>>(w<@>)","t(d)","c(d)","t(L?)","t(c,c)","c?(r<d,@>)","d(c)","d(bf)","w<d>(w<@>)","w<r<d,d>>(w<@>)","r<d,@>()","t(c)","r<d,L?>(w<@>)","d(d)","c(r<d,@>)","r<d,@>?(w<@>)","d?(d)","c(+amountP,birds,weightG(c,c,c))","t(r<@,@>)","c(c,d)","W(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))","c?(d)","d(d,d)","w<r<d,L>>(w<@>)","+icon,title,under,value(d,d,d?,d?)()","r<d,L>(w<@>)","V<d,c>(V<d,c>,V<d,c>)","c(+on,p(d,c),+on,p(d,c))","~(L?,L?)","~(cD,@)","t(l)","w<r<d,@>>()","c(d?)","@(@)","c(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))","W(W,W)","~(d,c)","~(@,@)","c(V<d,c>,V<d,c>)","t(w<@>)","c(w<@>)","w<r<d,L?>>(w<@>)","t(V<@,@>)","c(V<@,@>,V<@,@>)","@(d)","c?(w<@>)","d?(w<@>)","r<d,w<L>>(w<@>)","r<d,d?>(w<@>)","d(q<d?>)","+fails,grams,holds,kgP,unknown(w<d>,r<d,c>,r<d,c>,c,w<d>)(w<d>)","w<W>?(w<W>,r<d,c>,r<d,c>)","~(W(+holds,id,mostX10,priceP(r<d,c>,d,c?,c)),W)","+difference,name,ours,theirs(d?,d,d?,d?)()","t(d,c)","c(c(+holds,id,mostX10,priceP(r<d,c>,d,c?,c)))","t(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))","aw<d>(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))","aw<d>(aw<d>,aw<d>)","c?(c,d{times:c})","c(r<@,@>,r<@,@>)","t(w<W>,c)","W()","c(c,r<@,@>)","d(d,d?)","c(+day,key,time,title(d,d,d,d),+day,key,time,title(d,d,d,d))","t(+day,key,time,title(d,d,d,d))","d?(d,L?)","c?(w<r<d,@>>,c?(r<d,@>))","c(c,@)","+icon,title,under(d,d,d)()","+icon,title,under,value(d,d,d?,d?)(d,q<d?>[d?])","d?()","c(c)","w<+(d,d,d,r<d,@>)>()","c(r<@,@>?,d)","c?(d,d)","w<c?>(c?(d))","c?(c)","az(az,c)","t(V<d,c>)","d()","r<d,@>?(d)","+late,name,open,under,work(c,d,c,d,t)()","c(+late,name,open,under,work(c,d,c,d,t),+late,name,open,under,work(c,d,c,d,t))","~(d,d{about:d?,more:r<d,@>,n:c?,time:d?})","t(+day,min(c,c?))","+day,min(c,c?)(+day,min(c,c?),+day,min(c,c?))","d(r<d,@>)","w<c?>()","+day,fcrX100,grams,noLossP,weighed(c,c?,c,c?,t)()","r<d,L>()","c8(w<@>)","bC(bC,c)","L?(w<@>)","t(L)","c(c,V<d,c>)","c(q<r<d,@>>,d)","@(@,d)","r<d,@>(r<d,@>)","d(c{bangla:t?,short:t})","c?(r<d,@>,d)","+stop,words(t,d)()","c?(q<c>)","r<d,c>(w<@>)","c(c?,c)","r<d,c?>(w<@>)","r<d,r<d,@>>()","~(d,@)","@(w<@>)","d(c{bangla:t?})","c(+(c,r<d,@>),+(c,r<d,@>))","c(aw<d>)","r<d,d>()","+value,what(d,d)(d,d,d)","w<r<d,@>>(w<+on,p(d,c)>)","r<d,L>?(w<@>)","r<d,c>(L?)","r<d,d>(w<@>)","r<d,w<d>>(w<@>)","c(@,@)","c({culled!c,dead!c,moved!c,placed!c,sold!c})","c({avgG!c,birds!c})","c?({feedG!c,weightG!c})","c?({ageDays!c,feedG!c,placed!c,weightG!c})","c?({costP!c,weightG!c})","d({costP!c,priceP!c})","+advice,gainP(d,c)({avgG!c,birds!c,deathPer100k!c,feedG!c,feedPriceP!c,gainG!c,otherP!c,priceTodayP!c,priceTomorrowP!c})","c?({eggs!c,hens!c})","c?({eggs!c,feedG!c,feedPriceP!c,hens!c})","c?({eggs!c,feedP!c,otherP!c,rearP!c})","c({costP!c,days!c,endP!c,months!c})","c?({part!c,whole!c})","c?({apart!c,before!c,need!c,now!c})","c({baseFatX100!c,baseP!c,fatX100!c,stepP!c})","+calving,dryOff,returnCheck(d,d,d)({cycleDays!c,dryDays!c,gestationDays!c,served!d})","+lost,open(c,c)({calved!d,goal!c,served:d?,today!d})","d({cycleDays!c,from!d,last!d})","+minute,on(c,d)({minute!c,seen!d})","c({girthCm!c,lengthCm!c})","c?({days!c,fromG!c,toG!c})","d({day!c,month!c,year!c})","c?({perDay!c,stock!c})","c({priceP!c,qty!c})","+extraP,percentX10,yearPercent(c,c?,c?)({cashP!c,creditP!c,days!c})","c?({fixedG!c,milkMl!c,per100kgG!c,perLitreG!c,pregnant!t,pregnantG!c,weightG!c?})","+freeFrom,heldThrough,known(d?,d?,t)({days!c?,lastDose!d})","t({days!c?,lastDose!d,today!d})","t({birds!c,capacity!c?,lengthCm!c?,sqftX100!c?,widthCm!c?})","t({least!c,times!c,value!c,yesterday!c?})","c({on!d,placedOn!d})","d({utcSeconds!c})","c({lastServerSeconds!c,phoneSeconds!c})","w<w<W>>(w<@>)","~(d?,d,d[d?])"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.y&&a.b(c.a)&&b.b(c.b),"2;about,title":(a,b)=>c=>c instanceof A.bw&&a.b(c.a)&&b.b(c.b),"2;advice,gainP":(a,b)=>c=>c instanceof A.dJ&&a.b(c.a)&&b.b(c.b),"2;books,shelf":(a,b)=>c=>c instanceof A.dK&&a.b(c.a)&&b.b(c.b),"2;day,grams":(a,b)=>c=>c instanceof A.dL&&a.b(c.a)&&b.b(c.b),"2;day,min":(a,b)=>c=>c instanceof A.ck&&a.b(c.a)&&b.b(c.b),"2;lost,open":(a,b)=>c=>c instanceof A.dM&&a.b(c.a)&&b.b(c.b),"2;minute,on":(a,b)=>c=>c instanceof A.dN&&a.b(c.a)&&b.b(c.b),"2;on,p":(a,b)=>c=>c instanceof A.bO&&a.b(c.a)&&b.b(c.b),"2;places,unit":(a,b)=>c=>c instanceof A.bx&&a.b(c.a)&&b.b(c.b),"2;stop,words":(a,b)=>c=>c instanceof A.bP&&a.b(c.a)&&b.b(c.b),"2;under,value":(a,b)=>c=>c instanceof A.dO&&a.b(c.a)&&b.b(c.b),"2;value,what":(a,b)=>c=>c instanceof A.cI&&a.b(c.a)&&b.b(c.b),"2;x,y":(a,b)=>c=>c instanceof A.dP&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.al&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;about,icon,title":(a,b,c)=>d=>d instanceof A.bh&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;amountP,birds,weightG":(a,b,c)=>d=>d instanceof A.dQ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;buy,packs,total":(a,b,c)=>d=>d instanceof A.dR&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;calving,dryOff,returnCheck":(a,b,c)=>d=>d instanceof A.dS&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;extraP,percentX10,yearPercent":(a,b,c)=>d=>d instanceof A.dT&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;feedP,profitP,saleP":(a,b,c)=>d=>d instanceof A.dU&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;freeFrom,heldThrough,known":(a,b,c)=>d=>d instanceof A.cJ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;from,to,words":(a,b,c)=>d=>d instanceof A.bQ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,title,under":(a,b,c)=>d=>d instanceof A.v&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,value,words":(a,b,c)=>d=>d instanceof A.ax&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;title,under,value":(a,b,c)=>d=>d instanceof A.dV&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.aM&&A.an(a,b.a),"4;about,icon,title,type":a=>b=>b instanceof A.a0&&A.an(a,b.a),"4;at,p,way,what":a=>b=>b instanceof A.cK&&A.an(a,b.a),"4;average,changeX10,estimated,signal":a=>b=>b instanceof A.cL&&A.an(a,b.a),"4;bonusP,cutP,feeP,totalP":a=>b=>b instanceof A.dW&&A.an(a,b.a),"4;day,key,time,title":a=>b=>b instanceof A.dX&&A.an(a,b.a),"4;difference,name,ours,theirs":a=>b=>b instanceof A.e_&&A.an(a,b.a),"4;differenceP,onlyOurs,onlyTheirs,pairs":a=>b=>b instanceof A.dY&&A.an(a,b.a),"4;differenceP,onlyOurs,onlyTheirs,same":a=>b=>b instanceof A.dZ&&A.an(a,b.a),"4;endP,lowOn,lowP,shortOn":a=>b=>b instanceof A.e0&&A.an(a,b.a),"4;given,icon,type,words":a=>b=>b instanceof A.e1&&A.an(a,b.a),"4;holds,id,mostX10,priceP":a=>b=>b instanceof A.e2&&A.an(a,b.a),"4;icon,title,under,value":a=>b=>b instanceof A.by&&A.an(a,b.a),"4;late,name,open,under":a=>b=>b instanceof A.e3&&A.an(a,b.a),"5;absentX2,earnedP,leftP,paidP,presentX2":a=>b=>b instanceof A.e4&&A.an(a,b.a),"5;check,cycle,dry,gestation,wait":a=>b=>b instanceof A.e5&&A.an(a,b.a),"5;day,fcrX100,grams,noLossP,weighed":a=>b=>b instanceof A.e6&&A.an(a,b.a),"5;fails,grams,holds,kgP,unknown":a=>b=>b instanceof A.cM&&A.an(a,b.a),"5;late,name,open,under,work":a=>b=>b instanceof A.e7&&A.an(a,b.a),"6;leftP,oldestOn,over90,to30,to60,to90":a=>b=>b instanceof A.e8&&A.an(a,b.a),"7;birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG":a=>b=>b instanceof A.e9&&A.an(a,b.a)}}
A.wN(v.typeUniverse,JSON.parse('{"bo":"bG","eL":"bG","bM":"bG","yN":"c7","d5":{"t":[],"aB":[]},"d6":{"aB":[]},"d9":{"aS":[]},"bG":{"aS":[]},"J":{"w":["1"],"S":["1"],"aS":[],"q":["1"]},"eC":{"dp":[]},"jK":{"J":["1"],"w":["1"],"S":["1"],"aS":[],"q":["1"]},"bY":{"Z":["1"]},"cy":{"W":[],"az":[],"aG":["az"]},"cx":{"W":[],"c":[],"az":[],"aG":["az"],"aB":[]},"d7":{"W":[],"az":[],"aG":["az"],"aB":[]},"bF":{"d":[],"aG":["d"],"kl":[],"aB":[]},"bv":{"q":["2"]},"cX":{"Z":["2"]},"bZ":{"bv":["1","2"],"q":["2"],"q.E":"2"},"dC":{"bZ":["1","2"],"bv":["1","2"],"S":["2"],"q":["2"],"q.E":"2"},"dB":{"h":["2"],"w":["2"],"bv":["1","2"],"S":["2"],"q":["2"]},"aF":{"dB":["1","2"],"h":["2"],"w":["2"],"bv":["1","2"],"S":["2"],"q":["2"],"h.E":"2","q.E":"2"},"bD":{"a_":["3","4"],"r":["3","4"],"a_.K":"3","a_.V":"4"},"db":{"a6":[]},"ct":{"h":["c"],"bN":["c"],"w":["c"],"S":["c"],"q":["c"],"h.E":"c","bN.E":"c"},"S":{"q":["1"]},"a4":{"S":["1"],"q":["1"]},"dt":{"a4":["1"],"S":["1"],"q":["1"],"a4.E":"1","q.E":"1"},"k":{"Z":["1"]},"bp":{"q":["2"],"q.E":"2"},"d0":{"bp":["1","2"],"S":["2"],"q":["2"],"q.E":"2"},"de":{"Z":["2"]},"aT":{"a4":["2"],"S":["2"],"q":["2"],"a4.E":"2","q.E":"2"},"B":{"q":["1"],"q.E":"1"},"aL":{"Z":["1"]},"cd":{"q":["1"],"q.E":"1"},"d1":{"cd":["1"],"S":["1"],"q":["1"],"q.E":"1"},"ce":{"Z":["1"]},"br":{"q":["1"],"q.E":"1"},"cv":{"br":["1"],"S":["1"],"q":["1"],"q.E":"1"},"dq":{"Z":["1"]},"d2":{"S":["1"],"q":["1"],"q.E":"1"},"d3":{"Z":["1"]},"dx":{"q":["1"],"q.E":"1"},"dy":{"Z":["1"]},"aU":{"q":["1"],"q.E":"1"},"di":{"Z":["1"]},"c2":{"q":["+(c,1)"],"q.E":"+(c,1)"},"cu":{"c2":["1"],"S":["+(c,1)"],"q":["+(c,1)"],"q.E":"+(c,1)"},"aI":{"Z":["+(c,1)"]},"cH":{"h":["1"],"bN":["1"],"w":["1"],"S":["1"],"q":["1"]},"aV":{"a4":["1"],"S":["1"],"q":["1"],"a4.E":"1","q.E":"1"},"bs":{"cD":[]},"y":{"au":[],"P":[]},"bw":{"au":[],"P":[]},"dJ":{"au":[],"P":[]},"dK":{"au":[],"P":[]},"dL":{"au":[],"P":[]},"ck":{"au":[],"P":[]},"dM":{"au":[],"P":[]},"dN":{"au":[],"P":[]},"bO":{"au":[],"P":[]},"bx":{"au":[],"P":[]},"bP":{"au":[],"P":[]},"dO":{"au":[],"P":[]},"cI":{"au":[],"P":[]},"dP":{"au":[],"P":[]},"al":{"aC":[],"P":[]},"bh":{"aC":[],"P":[]},"dQ":{"aC":[],"P":[]},"dR":{"aC":[],"P":[]},"dS":{"aC":[],"P":[]},"dT":{"aC":[],"P":[]},"dU":{"aC":[],"P":[]},"cJ":{"aC":[],"P":[]},"bQ":{"aC":[],"P":[]},"v":{"aC":[],"P":[]},"ax":{"aC":[],"P":[]},"dV":{"aC":[],"P":[]},"aM":{"a9":[],"P":[]},"a0":{"a9":[],"P":[]},"cK":{"a9":[],"P":[]},"cL":{"a9":[],"P":[]},"dW":{"a9":[],"P":[]},"dX":{"a9":[],"P":[]},"dY":{"a9":[],"P":[]},"dZ":{"a9":[],"P":[]},"e_":{"a9":[],"P":[]},"e0":{"a9":[],"P":[]},"e1":{"a9":[],"P":[]},"e2":{"a9":[],"P":[]},"by":{"a9":[],"P":[]},"e3":{"a9":[],"P":[]},"e4":{"a9":[],"P":[]},"e5":{"a9":[],"P":[]},"e6":{"a9":[],"P":[]},"cM":{"a9":[],"P":[]},"e7":{"a9":[],"P":[]},"e8":{"a9":[],"P":[]},"e9":{"a9":[],"P":[]},"cZ":{"cf":["1","2"],"cN":["1","2"],"c6":["1","2"],"eg":["1","2"],"r":["1","2"]},"cY":{"r":["1","2"]},"ae":{"cY":["1","2"],"r":["1","2"]},"cg":{"q":["1"],"q.E":"1"},"ch":{"Z":["1"]},"d_":{"bK":["1"],"aw":["1"],"S":["1"],"q":["1"]},"ap":{"d_":["1"],"bK":["1"],"aw":["1"],"S":["1"],"q":["1"]},"eD":{"qR":[]},"dj":{"a6":[]},"eE":{"a6":[]},"f2":{"a6":[]},"bE":{"c1":[]},"eq":{"c1":[]},"er":{"c1":[]},"f0":{"c1":[]},"f_":{"c1":[]},"cs":{"c1":[]},"eW":{"a6":[]},"aN":{"a_":["1","2"],"qX":["1","2"],"r":["1","2"],"a_.K":"1","a_.V":"2"},"ad":{"S":["1"],"q":["1"],"q.E":"1"},"dc":{"Z":["1"]},"ah":{"S":["1"],"q":["1"],"q.E":"1"},"c5":{"Z":["1"]},"a7":{"S":["V<1,2>"],"q":["V<1,2>"],"q.E":"V<1,2>"},"c4":{"Z":["V<1,2>"]},"au":{"P":[]},"aC":{"P":[]},"a9":{"P":[]},"c3":{"vD":[],"kl":[]},"dG":{"dn":[],"bf":[]},"f3":{"q":["dn"],"q.E":"dn"},"dz":{"Z":["dn"]},"ds":{"bf":[]},"fb":{"q":["bf"],"q.E":"bf"},"fc":{"Z":["bf"]},"c7":{"aS":[],"aB":[]},"dg":{"aS":[]},"eH":{"aS":[],"aB":[]},"bq":{"d8":["1"],"aS":[]},"bI":{"h":["c"],"bq":["c"],"w":["c"],"d8":["c"],"S":["c"],"aS":[],"q":["c"],"bl":["c"]},"eI":{"bI":[],"ps":[],"h":["c"],"bq":["c"],"w":["c"],"d8":["c"],"S":["c"],"aS":[],"q":["c"],"bl":["c"],"aB":[],"h.E":"c","bl.E":"c"},"dh":{"bI":[],"pt":[],"h":["c"],"bq":["c"],"w":["c"],"d8":["c"],"S":["c"],"aS":[],"q":["c"],"bl":["c"],"aB":[],"h.E":"c","bl.E":"c"},"f7":{"a6":[]},"eb":{"a6":[]},"cl":{"Z":["1"]},"bR":{"q":["1"],"q.E":"1"},"b8":{"ea":["1"],"bK":["1"],"qY":["1"],"aw":["1"],"S":["1"],"q":["1"]},"ci":{"Z":["1"]},"h":{"w":["1"],"S":["1"],"q":["1"]},"a_":{"r":["1","2"]},"dE":{"S":["2"],"q":["2"],"q.E":"2"},"dF":{"Z":["2"]},"c6":{"r":["1","2"]},"cf":{"cN":["1","2"],"c6":["1","2"],"eg":["1","2"],"r":["1","2"]},"bK":{"aw":["1"],"S":["1"],"q":["1"]},"ea":{"bK":["1"],"aw":["1"],"S":["1"],"q":["1"]},"dD":{"a_":["d","@"],"r":["d","@"],"a_.K":"d","a_.V":"@"},"f9":{"a4":["d"],"S":["d"],"q":["d"],"a4.E":"d","q.E":"d"},"da":{"a6":[]},"eF":{"a6":[]},"bC":{"aG":["bC"]},"bj":{"aG":["bj"]},"W":{"az":[],"aG":["az"]},"c_":{"aG":["c_"]},"c":{"az":[],"aG":["az"]},"w":{"S":["1"],"q":["1"]},"az":{"aG":["az"]},"dn":{"bf":[]},"aw":{"S":["1"],"q":["1"]},"d":{"aG":["d"],"kl":[]},"ak":{"bC":[],"aG":["bC"]},"em":{"a6":[]},"du":{"a6":[]},"bd":{"a6":[]},"dm":{"a6":[]},"ey":{"a6":[]},"eJ":{"a6":[]},"dw":{"a6":[]},"f1":{"a6":[]},"cC":{"a6":[]},"et":{"a6":[]},"eK":{"a6":[]},"dr":{"a6":[]},"eA":{"a6":[]},"cc":{"w6":[]},"dk":{"c9":[]},"eR":{"c9":[]},"eP":{"c9":[]},"eQ":{"c9":[]},"pt":{"w":["c"],"S":["c"],"q":["c"]},"ps":{"w":["c"],"S":["c"],"q":["c"]}}'))
A.wM(v.typeUniverse,JSON.parse('{"cH":1,"eh":2,"bq":1,"es":2,"eu":2}'))
var u={g:"The owner of the farm can let you see them.",f:"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09ae\u09be\u09b2\u09bf\u0995 \u099a\u09be\u0987\u09b2\u09c7 \u0986\u09aa\u09a8\u09be\u0995\u09c7 \u09a6\u09c7\u0996\u09a4\u09c7 \u09a6\u09bf\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7\u09a8\u0964"}
var t=(function rtii(){var s=A.b9
return{f4:s("l"),dG:s("bC"),cg:s("aF<c?,c>"),e8:s("ct"),gb:s("aG<@>"),gF:s("cZ<cD,@>"),aJ:s("ae<d,d>"),w:s("ae<d,c>"),f9:s("ae<d,w<d>>"),O:s("ap<d>"),df:s("bj"),fu:s("c_"),U:s("S<@>"),bU:s("a6"),_:s("c1"),c4:s("qR"),eo:s("q<r<d,@>>"),V:s("q<@>"),hb:s("q<c>"),eO:s("q<d?>"),M:s("J<l>"),gT:s("J<w<r<d,@>>>"),gy:s("J<w<W>>"),gP:s("J<w<@>>"),p:s("J<w<c>>"),J:s("J<r<d,L>>"),o:s("J<r<d,d>>"),X:s("J<r<d,@>>"),dm:s("J<r<@,@>>"),d:s("J<r<d,L?>>"),fy:s("J<r<d,d?>>"),e3:s("J<L>"),v:s("J<c9>"),fh:s("J<eT>"),gQ:s("J<+books,shelf(w<d>,d)>"),L:s("J<+(d,d)>"),e:s("J<+on,p(d,c)>"),cI:s("J<+value,what(d,d)>"),cr:s("J<+stop,words(t,d)>"),fD:s("J<+(W,W)>"),cZ:s("J<+x,y(W,W)>"),aV:s("J<+(c,r<d,@>)>"),dA:s("J<+day,grams(c,c)>"),b1:s("J<+day,min(c,c?)>"),fa:s("J<+(w<W>,W,t)>"),gH:s("J<+title,under,value(d,d,d)>"),ae:s("J<+amountP,birds,weightG(c,c,c)>"),Q:s("J<+icon,value,words(d?,d,d)>"),g7:s("J<+given,icon,type,words(r<d,@>,d,d,d)>"),dY:s("J<+holds,id,mostX10,priceP(r<d,c>,d,c?,c)>"),h:s("J<+(d,d,d,r<d,@>)>"),gd:s("J<+day,key,time,title(d,d,d,d)>"),dT:s("J<+at,p,way,what(c,c,d,d)>"),dL:s("J<+late,name,open,under(c,d,c,d)>"),fH:s("J<+difference,name,ours,theirs(d?,d,d?,d?)>"),f3:s("J<+day,fcrX100,grams,noLossP,weighed(c,c?,c,c?,t)>"),fW:s("J<+late,name,open,under,work(c,d,c,d,t)>"),s:s("J<d>"),n:s("J<W>"),q:s("J<@>"),t:s("J<c>"),c:s("J<L?>"),m:s("J<d?>"),r:s("J<c?>"),u:s("d6"),B:s("aS"),cj:s("bo"),aU:s("d8<@>"),cV:s("aN<d,@>"),aa:s("aN<cD,@>"),D:s("w<r<d,@>>"),ew:s("w<L>"),ce:s("w<+on,p(d,c)>"),ab:s("w<+day,min(c,c?)>"),dy:s("w<d>"),dg:s("w<W>"),j:s("w<@>"),bW:s("w<c>"),W:s("V<d,c>"),b:s("V<@,@>"),P:s("r<d,@>"),C:s("r<d,c>"),f:s("r<@,@>"),bZ:s("r<d,r<d,@>>"),eP:s("aT<r<d,@>,c?>"),bc:s("bI"),c0:s("aU<L>"),E:s("aU<d>"),gU:s("aU<c>"),a:s("c8"),K:s("L"),fl:s("yR"),bQ:s("+()"),eq:s("+advice,gainP(d,c)"),x:s("+on,p(d,c)"),a6:s("+(W,W)"),dU:s("+(c,r<d,@>)"),eB:s("+day,min(c,c?)"),bP:s("+lost,open(c,c)"),gk:s("+minute,on(c,d)"),G:s("+(L?,L?)"),cs:s("+(w<W>,W,t)"),a5:s("+calving,dryOff,returnCheck(d,d,d)"),F:s("+amountP,birds,weightG(c,c,c)"),dX:s("+extraP,percentX10,yearPercent(c,c?,c?)"),fc:s("+freeFrom,heldThrough,known(d?,d?,t)"),Z:s("+holds,id,mostX10,priceP(r<d,c>,d,c?,c)"),eD:s("+day,key,time,title(d,d,d,d)"),fv:s("+late,name,open,under,work(c,d,c,d,t)"),cz:s("dn"),bJ:s("aV<d>"),cq:s("aw<d>"),N:s("d"),k:s("d(bf)"),fo:s("cD"),ci:s("aB"),ak:s("bM"),dq:s("B<r<d,@>>"),gn:s("dx<c>"),cl:s("ak"),dj:s("bR<d>"),y:s("t"),h1:s("t(r<d,@>)"),i:s("W"),c1:s("W(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))"),z:s("@"),fO:s("@()"),S:s("c"),eC:s("c(+holds,id,mostX10,priceP(r<d,c>,d,c?,c))"),eH:s("qC<c8>?"),an:s("aS?"),g:s("w<@>?"),eg:s("w<c>?"),c9:s("r<d,@>?"),Y:s("r<@,@>?"),R:s("L?"),T:s("d?"),A:s("d(bf)?"),l:s("fa?"),fQ:s("t?"),cD:s("W?"),I:s("c?"),b5:s("c?(r<d,@>)"),ck:s("c?(d)"),e6:s("az?"),H:s("az"),cA:s("~(d,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.a4=J.eB.prototype
B.a=J.J.prototype
B.a5=J.d5.prototype
B.c=J.cx.prototype
B.C=J.cy.prototype
B.e=J.bF.prototype
B.a6=J.bo.prototype
B.a7=J.d9.prototype
B.k=A.dh.prototype
B.O=J.eL.prototype
B.x=J.bM.prototype
B.X=new A.d3(A.b9("d3<0&>"))
B.u=new A.eA()
B.y=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.Y=function() {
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
B.a2=function(getTagFallback) {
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
B.Z=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.a1=function(hooks) {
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
B.a0=function(hooks) {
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
B.a_=function(hooks) {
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

B.A=new A.jM()
B.a3=new A.eK()
B.m=new A.kL()
B.B=new A.lM()
B.f=new A.mi()
B.a8=new A.jN(null)
B.a9=new A.jO(null)
B.D=s(["broiler","sonali","layer","cock","duck","quail","turkey","pigeon"],t.s)
B.o=s(["energy","protein","fibre","calcium","phosphorus","lysine","methionine","dry"],t.s)
B.fS=new A.y("am","06:00")
B.hN=new A.y("pm","16:00")
B.b5=s([B.fS,B.hN],t.L)
B.bq=s(["flocks","growth","feed","sale","debt"],t.s)
B.br=s(["sold","calf","home","wasted","held"],t.s)
B.cb=s(["high","low","dry","pregnant","heifer","calf","fattening"],t.s)
B.b6=s([50,26],t.t)
B.bL=s([70,20],t.t)
B.aJ=s([30,21],t.t)
B.c0=s([84,40],t.t)
B.ae=s([16,40],t.t)
B.bM=s([70,46],t.t)
B.aL=s([31,47],t.t)
B.b9=s([50,70],t.t)
B.bo=s([68,66],t.t)
B.aK=s([30,68],t.t)
B.c1=s([84,62],t.t)
B.ad=s([15,62],t.t)
B.bi=s([62,86],t.t)
B.aS=s([38,87],t.t)
B.cc=s([B.b6,B.bL,B.aJ,B.c0,B.ae,B.bM,B.aL,B.b9,B.bo,B.aK,B.c1,B.ad,B.bi,B.aS],t.p)
B.hz=new A.y("profit_each_p",!1)
B.ho=new A.y("fcr_x100",!0)
B.hk=new A.y("death_x10",!0)
B.hn=new A.y("epef",!1)
B.hi=new A.y("cost_per_kg_p",!0)
B.hg=new A.y("age_days",null)
B.ci=s([B.hz,B.ho,B.hk,B.hn,B.hi,B.hg],A.b9("J<+(d,t?)>"))
B.hF=new A.y("\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","January")
B.fZ=new A.y("\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","February")
B.h_=new A.y("\u09ae\u09be\u09b0\u09cd\u099a","March")
B.hr=new A.y("\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","April")
B.fO=new A.y("\u09ae\u09c7","May")
B.h9=new A.y("\u099c\u09c1\u09a8","June")
B.fY=new A.y("\u099c\u09c1\u09b2\u09be\u0987","July")
B.hB=new A.y("\u0986\u0997\u09b8\u09cd\u099f","August")
B.hw=new A.y("\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","September")
B.hq=new A.y("\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","October")
B.h2=new A.y("\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","November")
B.h4=new A.y("\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0","December")
B.p=s([B.hF,B.fZ,B.h_,B.hr,B.fO,B.h9,B.fY,B.hB,B.hw,B.hq,B.h2,B.h4],t.L)
B.cE=s(["name","who","medicine","text","reason","seen"],t.s)
B.cM=s(["birds","weight_g","fee_p","bonus_p","cut_p"],t.s)
B.ba=s([50,8],t.t)
B.bm=s([68,12],t.t)
B.bZ=s([83,23],t.t)
B.c7=s([92,39],t.t)
B.c9=s([93,57],t.t)
B.c2=s([85,75],t.t)
B.bN=s([70,88],t.t)
B.bc=s([51,93],t.t)
B.aO=s([32,89],t.t)
B.af=s([16,77],t.t)
B.bW=s([7,59],t.t)
B.c5=s([8,40],t.t)
B.ah=s([17,23],t.t)
B.aM=s([32,12],t.t)
B.cN=s([B.ba,B.bm,B.bZ,B.c7,B.c9,B.c2,B.bN,B.bc,B.aO,B.af,B.bW,B.c5,B.ah,B.aM],t.p)
B.e5=s([],t.t)
B.bs=s([6,18],t.t)
B.bt=s([6,22],t.t)
B.bw=s([6,26],t.t)
B.bC=s([6,30],t.t)
B.bI=s([6,34],t.t)
B.bu=s([6,22,38],t.t)
B.bv=s([6,24,42],t.t)
B.bx=s([6,26,46],t.t)
B.bB=s([6,28,50],t.t)
B.bD=s([6,30,54],t.t)
B.bH=s([6,32,58],t.t)
B.bJ=s([6,34,62],t.t)
B.by=s([6,26,46,66],t.t)
B.bz=s([6,26,48,70],t.t)
B.bA=s([6,26,50,74],t.t)
B.bE=s([6,30,54,78],t.t)
B.bF=s([6,30,56,82],t.t)
B.bG=s([6,30,58,86],t.t)
B.bK=s([6,34,62,90],t.t)
B.bg=s([6,28,50,72,94],t.t)
B.dn=s([6,26,50,74,98],t.t)
B.eo=s([6,30,54,78,102],t.t)
B.cW=s([6,28,54,80,106],t.t)
B.dF=s([6,32,58,84,110],t.t)
B.cC=s([6,30,58,86,114],t.t)
B.cq=s([6,34,62,90,118],t.t)
B.f3=s([6,26,50,74,98,122],t.t)
B.e0=s([6,30,54,78,102,126],t.t)
B.eF=s([6,26,52,78,104,130],t.t)
B.dv=s([6,30,56,82,108,134],t.t)
B.eW=s([6,34,60,86,112,138],t.t)
B.ca=s([6,30,58,86,114,142],t.t)
B.eC=s([6,34,62,90,118,146],t.t)
B.dt=s([6,30,54,78,102,126,150],t.t)
B.dM=s([6,24,50,76,102,128,154],t.t)
B.d5=s([6,28,54,80,106,132,158],t.t)
B.dA=s([6,32,58,84,110,136,162],t.t)
B.aa=s([6,26,54,82,110,138,166],t.t)
B.cD=s([6,30,58,86,114,142,170],t.t)
B.E=s([B.e5,B.bs,B.bt,B.bw,B.bC,B.bI,B.bu,B.bv,B.bx,B.bB,B.bD,B.bH,B.bJ,B.by,B.bz,B.bA,B.bE,B.bF,B.bG,B.bK,B.bg,B.dn,B.eo,B.cW,B.dF,B.cC,B.cq,B.f3,B.e0,B.eF,B.dv,B.eW,B.ca,B.eC,B.dt,B.dM,B.d5,B.dA,B.aa,B.cD],t.p)
B.c_=s([84,34],t.t)
B.c6=s([90,45],t.t)
B.c8=s([92,57],t.t)
B.c3=s([86,68],t.t)
B.bS=s([77,77],t.t)
B.bX=s([80,45],t.t)
B.bY=s([82,56],t.t)
B.bR=s([76,66],t.t)
B.bQ=s([72,36],t.t)
B.bO=s([71,55],t.t)
B.bp=s([68,80],t.t)
B.bl=s([66,69],t.t)
B.bT=s([78,26],t.t)
B.bn=s([68,46],t.t)
B.cY=s([B.c_,B.c6,B.c8,B.c3,B.bS,B.bX,B.bY,B.bR,B.bQ,B.bO,B.bp,B.bl,B.bT,B.bn],t.p)
B.hp=new A.y("feed_g","feed")
B.hG=new A.y("water_ml","water")
B.hm=new A.y("eggs","eggs")
B.d0=s([B.hp,B.hG,B.hm],t.L)
B.d1=s(["fcr_x100","epef","death_x10","gain_x10","cost_per_kg_p","no_loss_price_p"],t.s)
B.v=s(["dairy","fattening","buffalo","goat","sheep"],t.s)
B.d3=s([0,1,2,3,4],t.t)
B.h0=new A.y("03-01","summer")
B.hM=new A.y("06-01","rains")
B.he=new A.y("11-01","winter")
B.da=s([B.h0,B.hM,B.he],t.L)
B.ap=s([1,26,19],t.t)
B.ao=s([1,26,16],t.t)
B.an=s([1,26,13],t.t)
B.aq=s([1,26,9],t.t)
B.au=s([1,44,34],t.t)
B.at=s([1,44,28],t.t)
B.as=s([1,44,22],t.t)
B.ar=s([1,44,16],t.t)
B.aw=s([1,70,55],t.t)
B.av=s([1,70,44],t.t)
B.aD=s([2,35,17],t.t)
B.aC=s([2,35,13],t.t)
B.al=s([1,100,80],t.t)
B.aF=s([2,50,32],t.t)
B.aE=s([2,50,24],t.t)
B.b0=s([4,25,9],t.t)
B.am=s([1,134,108],t.t)
B.aG=s([2,67,43],t.t)
B.cH=s([2,33,15,2,34,16],t.t)
B.cx=s([2,33,11,2,34,12],t.t)
B.aH=s([2,86,68],t.t)
B.b3=s([4,43,27],t.t)
B.b2=s([4,43,19],t.t)
B.b1=s([4,43,15],t.t)
B.aI=s([2,98,78],t.t)
B.b4=s([4,49,31],t.t)
B.dr=s([2,32,14,4,33,15],t.t)
B.d6=s([4,39,13,1,40,14],t.t)
B.aA=s([2,121,97],t.t)
B.dB=s([2,60,38,2,61,39],t.t)
B.ep=s([4,40,18,2,41,19],t.t)
B.eB=s([4,40,14,2,41,15],t.t)
B.aB=s([2,146,116],t.t)
B.az=s([3,58,36,2,59,37],t.t)
B.de=s([4,36,16,4,37,17],t.t)
B.eu=s([4,36,12,4,37,13],t.t)
B.dH=s([2,86,68,2,87,69],t.t)
B.ct=s([4,69,43,1,70,44],t.t)
B.eY=s([6,43,19,2,44,20],t.t)
B.dG=s([6,43,15,2,44,16],t.t)
B.aZ=s([4,101,81],t.t)
B.dL=s([1,80,50,4,81,51],t.t)
B.cP=s([4,50,22,4,51,23],t.t)
B.dV=s([3,36,12,8,37,13],t.t)
B.eq=s([2,116,92,2,117,93],t.t)
B.ck=s([6,58,36,2,59,37],t.t)
B.d_=s([4,46,20,6,47,21],t.t)
B.cm=s([7,42,14,4,43,15],t.t)
B.b_=s([4,133,107],t.t)
B.eI=s([8,59,37,1,60,38],t.t)
B.eO=s([8,44,20,4,45,21],t.t)
B.f0=s([12,33,11,4,34,12],t.t)
B.d9=s([3,145,115,1,146,116],t.t)
B.bV=s([4,64,40,5,65,41],t.t)
B.eb=s([11,36,16,5,37,17],t.t)
B.d7=s([11,36,12,5,37,13],t.t)
B.dl=s([5,109,87,1,110,88],t.t)
B.dC=s([5,65,41,5,66,42],t.t)
B.cO=s([5,54,24,7,55,25],t.t)
B.cR=s([11,36,12,7,37,13],t.t)
B.cz=s([5,122,98,1,123,99],t.t)
B.ef=s([7,73,45,3,74,46],t.t)
B.d8=s([15,43,19,2,44,20],t.t)
B.cS=s([3,45,15,13,46,16],t.t)
B.di=s([1,135,107,5,136,108],t.t)
B.ab=s([10,74,46,1,75,47],t.t)
B.dR=s([1,50,22,15,51,23],t.t)
B.cs=s([2,42,14,17,43,15],t.t)
B.dz=s([5,150,120,1,151,121],t.t)
B.cZ=s([9,69,43,4,70,44],t.t)
B.df=s([17,50,22,1,51,23],t.t)
B.el=s([2,42,14,19,43,15],t.t)
B.cQ=s([3,141,113,4,142,114],t.t)
B.eX=s([3,70,44,11,71,45],t.t)
B.cj=s([17,47,21,4,48,22],t.t)
B.aT=s([9,39,13,16,40,14],t.t)
B.cr=s([3,135,107,5,136,108],t.t)
B.cA=s([3,67,41,13,68,42],t.t)
B.eD=s([15,54,24,5,55,25],t.t)
B.eQ=s([15,43,15,10,44,16],t.t)
B.ax=s([4,144,116,4,145,117],t.t)
B.ai=s([17,68,42],t.t)
B.cd=s([17,50,22,6,51,23],t.t)
B.dc=s([19,46,16,6,47,17],t.t)
B.d4=s([2,139,111,7,140,112],t.t)
B.aj=s([17,74,46],t.t)
B.cf=s([7,54,24,16,55,25],t.t)
B.aP=s([34,37,13],t.t)
B.dI=s([4,151,121,5,152,122],t.t)
B.dU=s([4,75,47,14,76,48],t.t)
B.cX=s([11,54,24,14,55,25],t.t)
B.ac=s([16,45,15,14,46,16],t.t)
B.eL=s([6,147,117,4,148,118],t.t)
B.cL=s([6,73,45,14,74,46],t.t)
B.ay=s([11,54,24,16,55,25],t.t)
B.dk=s([30,46,16,2,47,17],t.t)
B.cy=s([8,132,106,4,133,107],t.t)
B.aX=s([8,75,47,13,76,48],t.t)
B.ew=s([7,54,24,22,55,25],t.t)
B.cg=s([22,45,15,13,46,16],t.t)
B.eM=s([10,142,114,2,143,115],t.t)
B.dg=s([19,74,46,4,75,47],t.t)
B.cp=s([28,50,22,6,51,23],t.t)
B.dx=s([33,46,16,4,47,17],t.t)
B.cn=s([8,152,122,4,153,123],t.t)
B.dE=s([22,73,45,3,74,46],t.t)
B.es=s([8,53,23,26,54,24],t.t)
B.cJ=s([12,45,15,28,46,16],t.t)
B.cl=s([3,147,117,10,148,118],t.t)
B.ez=s([3,73,45,23,74,46],t.t)
B.dd=s([4,54,24,31,55,25],t.t)
B.ek=s([11,45,15,31,46,16],t.t)
B.du=s([7,146,116,7,147,117],t.t)
B.f1=s([21,73,45,7,74,46],t.t)
B.dh=s([1,53,23,37,54,24],t.t)
B.db=s([19,45,15,26,46,16],t.t)
B.eZ=s([5,145,115,10,146,116],t.t)
B.cU=s([19,75,47,10,76,48],t.t)
B.ex=s([15,54,24,25,55,25],t.t)
B.et=s([23,45,15,25,46,16],t.t)
B.f_=s([13,145,115,3,146,116],t.t)
B.ed=s([2,74,46,29,75,47],t.t)
B.bU=s([42,54,24,1,55,25],t.t)
B.cv=s([23,45,15,28,46,16],t.t)
B.ag=s([17,145,115],t.t)
B.em=s([10,74,46,23,75,47],t.t)
B.aY=s([10,54,24,35,55,25],t.t)
B.dT=s([19,45,15,35,46,16],t.t)
B.dm=s([17,145,115,1,146,116],t.t)
B.f4=s([14,74,46,21,75,47],t.t)
B.cB=s([29,54,24,19,55,25],t.t)
B.ee=s([11,45,15,46,46,16],t.t)
B.cu=s([13,145,115,6,146,116],t.t)
B.eh=s([14,74,46,23,75,47],t.t)
B.dY=s([44,54,24,7,55,25],t.t)
B.e8=s([59,46,16,1,47,17],t.t)
B.dX=s([12,151,121,7,152,122],t.t)
B.cF=s([12,75,47,26,76,48],t.t)
B.c4=s([39,54,24,14,55,25],t.t)
B.dZ=s([22,45,15,41,46,16],t.t)
B.cT=s([6,151,121,14,152,122],t.t)
B.ak=s([6,75,47,34,76,48],t.t)
B.e7=s([46,54,24,10,55,25],t.t)
B.cK=s([2,45,15,64,46,16],t.t)
B.eN=s([17,152,122,4,153,123],t.t)
B.bP=s([29,74,46,14,75,47],t.t)
B.dQ=s([49,54,24,10,55,25],t.t)
B.eE=s([24,45,15,46,46,16],t.t)
B.ds=s([4,152,122,18,153,123],t.t)
B.dD=s([13,74,46,32,75,47],t.t)
B.cI=s([48,54,24,14,55,25],t.t)
B.f2=s([42,45,15,32,46,16],t.t)
B.eR=s([20,147,117,4,148,118],t.t)
B.eH=s([40,75,47,7,76,48],t.t)
B.eJ=s([43,54,24,22,55,25],t.t)
B.dJ=s([10,45,15,67,46,16],t.t)
B.co=s([19,148,118,6,149,119],t.t)
B.d2=s([18,75,47,31,76,48],t.t)
B.cw=s([34,54,24,34,55,25],t.t)
B.cV=s([20,45,15,61,46,16],t.t)
B.l=s([B.ap,B.ao,B.an,B.aq,B.au,B.at,B.as,B.ar,B.aw,B.av,B.aD,B.aC,B.al,B.aF,B.aE,B.b0,B.am,B.aG,B.cH,B.cx,B.aH,B.b3,B.b2,B.b1,B.aI,B.b4,B.dr,B.d6,B.aA,B.dB,B.ep,B.eB,B.aB,B.az,B.de,B.eu,B.dH,B.ct,B.eY,B.dG,B.aZ,B.dL,B.cP,B.dV,B.eq,B.ck,B.d_,B.cm,B.b_,B.eI,B.eO,B.f0,B.d9,B.bV,B.eb,B.d7,B.dl,B.dC,B.cO,B.cR,B.cz,B.ef,B.d8,B.cS,B.di,B.ab,B.dR,B.cs,B.dz,B.cZ,B.df,B.el,B.cQ,B.eX,B.cj,B.aT,B.cr,B.cA,B.eD,B.eQ,B.ax,B.ai,B.cd,B.dc,B.d4,B.aj,B.cf,B.aP,B.dI,B.dU,B.cX,B.ac,B.eL,B.cL,B.ay,B.dk,B.cy,B.aX,B.ew,B.cg,B.eM,B.dg,B.cp,B.dx,B.cn,B.dE,B.es,B.cJ,B.cl,B.ez,B.dd,B.ek,B.du,B.f1,B.dh,B.db,B.eZ,B.cU,B.ex,B.et,B.f_,B.ed,B.bU,B.cv,B.ag,B.em,B.aY,B.dT,B.dm,B.f4,B.cB,B.ee,B.cu,B.eh,B.dY,B.e8,B.dX,B.cF,B.c4,B.dZ,B.cT,B.ak,B.e7,B.cK,B.eN,B.bP,B.dQ,B.eE,B.ds,B.dD,B.cI,B.f2,B.eR,B.eH,B.eJ,B.dJ,B.co,B.d2,B.cw,B.cV],t.p)
B.dp=s(["stands","mounts","mucus","restless","bellows","swollen","less_milk","less_feed"],t.s)
B.dq=s(["heat","weak","legs","belly","droppings","breathing","injury"],t.s)
B.dw=s(["eats_less","milk_less","hot","lying","limps","dung","bloat","cough","nose","mouth","skin","udder"],t.s)
B.h3=new A.y(0,0.05)
B.hd=new A.y(0.1,0.13)
B.h8=new A.y(0.24,0.27)
B.ha=new A.y(0.4,0.25)
B.h1=new A.y(0.56,0.1)
B.hv=new A.y(0.64,0.19)
B.fN=new A.y(0.6,0.4)
B.fH=new A.y(0.66,0.62)
B.h7=new A.y(0.6,1)
B.dy=s([B.h3,B.hd,B.h8,B.ha,B.h1,B.hv,B.fN,B.fH,B.h7],t.fD)
B.dK=s(["footbath","shoes","rats","wild_birds","fence","dead_out","water_clean","visitors"],t.s)
B.dN=s(["medicine","litter","labour","transport","power","rent","repair","fuel","vet","other"],t.s)
B.dO=s(["high","low","milk","open","dry","pregnant","heifer","calf","fattening"],t.s)
B.dS=s(["cash","bkash","nagad","bank"],t.s)
B.e_=s(["easy","helped","hard"],t.s)
B.b=s([],t.M)
B.j=s([],t.X)
B.e1=s([],t.s)
B.h=s([],t.q)
B.d=s([],t.Q)
B.e3=s([],t.h)
B.e2=s([],t.fH)
B.e4=s([],t.f3)
B.e6=s(["even","huddled","far","side"],t.s)
B.ec=s(["antibiotic","meat_days","milk_days","egg_days"],t.s)
B.G=s(["good","cracked","small","dirty"],t.s)
B.hs=new A.y("isolate","isolated")
B.hx=new A.y("order","arrives")
B.hC=new A.y("silage","silage")
B.hy=new A.y("plot","cut")
B.hE=new A.y("visit","visit")
B.ht=new A.y("lift","lift")
B.eg=s([B.hs,B.hx,B.hC,B.hy,B.hE,B.ht],t.L)
B.fU=new A.y(0,0.1)
B.h5=new A.y(0.12,0.08)
B.fV=new A.y(0.28,0.07)
B.hc=new A.y(0.46,0.1)
B.hb=new A.y(0.64,0.17)
B.h6=new A.y(0.8,0.32)
B.hA=new A.y(0.88,0.5)
B.hD=new A.y(0.86,0.72)
B.hl=new A.y(0.78,1)
B.H=s([B.fU,B.h5,B.fV,B.hc,B.hb,B.h6,B.hA,B.hD,B.hl],t.fD)
B.ej=s(["hen","duck","quail","other"],t.s)
B.fR=new A.y("\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","Monday")
B.hj=new A.y("\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","Tuesday")
B.fT=new A.y("\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","Wednesday")
B.fM=new A.y("\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","Thursday")
B.fX=new A.y("\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","Friday")
B.fW=new A.y("\u09b6\u09a8\u09bf\u09ac\u09be\u09b0","Saturday")
B.hf=new A.y("\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","Sunday")
B.I=s([B.fR,B.hj,B.fT,B.fM,B.fX,B.fW,B.hf],t.L)
B.en=s(["unknown","sudden","heat","crushed","weak","legs","belly","droppings","breathing","injury","predator"],t.s)
B.K=s(["lf","rf","lr","rr"],t.s)
B.q=s(["loss","even","profit"],t.s)
B.L=s(["meat","milk","egg"],t.s)
B.b8=s([50,50],t.t)
B.aV=s([42,46],t.t)
B.bd=s([57,44],t.t)
B.aW=s([46,57],t.t)
B.be=s([57,56],t.t)
B.aQ=s([36,53],t.t)
B.b7=s([50,39],t.t)
B.bk=s([64,51],t.t)
B.bb=s([51,65],t.t)
B.aU=s([41,63],t.t)
B.bh=s([61,64],t.t)
B.aR=s([38,40],t.t)
B.bj=s([63,39],t.t)
B.aN=s([32,60],t.t)
B.er=s([B.b8,B.aV,B.bd,B.aW,B.be,B.aQ,B.b7,B.bk,B.bb,B.aU,B.bh,B.aR,B.bj,B.aN],t.p)
B.ev=s(["nothing"],t.s)
B.hQ=new A.al("ramadan",9,1)
B.hP=new A.al("fitr",10,1)
B.hO=new A.al("adha",12,10)
B.eA=s([B.hQ,B.hP,B.hO],A.b9("J<+(d,c,c)>"))
B.eK=s(["treatment_id","open"],t.s)
B.eS=s(["feed","medicine","vaccine","semen","other"],t.s)
B.eU=s(["wage","advance","bonus"],t.s)
B.fg={piece:0,hali:1,dozen:2,tray:3}
B.M=new A.ae(B.fg,[1,4,12,30],t.w)
B.fj={temp_c10:0,humid:1,ammonia_x10:2,minutes:3,generator_min:4,diesel_ml:5,meat_days:6,milk_days:7,egg_days:8,repeat_days:9,cut_days:10,credit_days:11,months:12,morning:13,share_x100:14,most_x10:15,vials:16,per_100kg_g:17,per_litre_g:18,fixed_g:19,pregnant_g:20}
B.hu=new A.y(-100,600)
B.Q=new A.y(0,100)
B.fF=new A.y(0,2000)
B.fK=new A.y(1,1440)
B.fE=new A.y(0,1440)
B.fD=new A.y(0,1e6)
B.w=new A.y(0,400)
B.fP=new A.y(7,1100)
B.fQ=new A.y(7,400)
B.fI=new A.y(1,1000)
B.fL=new A.y(1,600)
B.fB=new A.y(0,1e4)
B.fA=new A.y(0,1000)
B.fJ=new A.y(1,1e4)
B.R=new A.y(0,2e4)
B.fG=new A.y(0,5000)
B.fC=new A.y(0,1e5)
B.f5=new A.ae(B.fj,[B.hu,B.Q,B.fF,B.fK,B.fE,B.fD,B.w,B.w,B.w,B.fP,B.fQ,B.fI,B.fL,B.Q,B.fB,B.fA,B.fJ,B.R,B.fG,B.fC,B.R],A.b9("ae<d,+(c,c)>"))
B.fr={health:0,safety:1,store:2,clients:3,staff:4,office:5,money:6}
B.eG=s(["vaccines","medicines","sick","inquiry","advice","isolate","care"],t.s)
B.ce=s(["visitor","safety","power","air","waste"],t.s)
B.dj=s(["stock","recipe","ration","nutrient","order","plot","silage"],t.s)
B.eP=s(["visit","lift"],t.s)
B.ei=s(["hand","attend","ill"],t.s)
B.ey=s(["paper"],t.s)
B.ch=s(["parties","contract","customer","loan","machine","partner","statement","own"],t.s)
B.f6=new A.ae(B.fr,[B.eG,B.ce,B.dj,B.eP,B.ei,B.ey,B.ch],t.f9)
B.fv={meat:0,milk:1,egg:2}
B.f7=new A.ae(B.fv,["\u09ae\u09be\u0982\u09b8","\u09a6\u09c1\u09a7","\u09a1\u09bf\u09ae"],t.aJ)
B.fl={feed:0,water:1}
B.f8=new A.ae(B.fl,["\u0996\u09be\u09a6\u09cd\u09af","\u09aa\u09be\u09a8\u09bf"],t.aJ)
B.fq={production:0,feed:1,health:2,money:3,official:4,all:5}
B.F=s(["accept","see.money"],t.s)
B.cG=s(["see.health"],t.s)
B.bf=s(["see.money"],t.s)
B.J=s(["farm.manage"],t.s)
B.f9=new A.ae(B.fq,[B.F,B.F,B.cG,B.bf,B.J,B.J],t.f9)
B.t={}
B.r=new A.ae(B.t,[],t.w)
B.n=new A.ae(B.t,[],A.b9("ae<d,@>"))
B.N=new A.ae(B.t,[],A.b9("ae<cD,@>"))
B.i=new A.ae(B.t,[],A.b9("ae<@,@>"))
B.fb={hen:0,duck:1,quail:2,other:3}
B.fa=new A.ae(B.fb,[21,28,18,21],t.w)
B.P=new A.kt(0,"medium")
B.fw=new A.cB(1,0,"numeric")
B.fx=new A.cB(2,1,"alphaNumeric")
B.fy=new A.cB(4,2,"byte")
B.fz=new A.cB(7,4,"eci")
B.e9=s([!1],t.c)
B.hh=new A.y("all",B.e9)
B.dP=s(["bonus"],t.c)
B.hH=new A.y("what",B.dP)
B.dW=s(["death"],t.c)
B.hI=new A.y("what",B.dW)
B.ea=s(["fcr"],t.c)
B.hJ=new A.y("what",B.ea)
B.eT=s(["wage"],t.c)
B.hK=new A.y("what",B.eT)
B.eV=s(["wage","bonus"],t.c)
B.hL=new A.y("what",B.eV)
B.ff={batch_id:0,egg_days:1,eggs:2,birds:3,trays:4}
B.hR=new A.ap(B.ff,5,t.O)
B.fn={waiting:0,pregnant:1,unknown:2}
B.S=new A.ap(B.fn,3,t.O)
B.fi={broiler:0,sonali:1,layer:2,cock:3,duck:4,quail:5,turkey:6,pigeon:7}
B.T=new A.ap(B.fi,8,t.O)
B.fc={fcr_x100:0,death_x10:1,cost_per_kg_p:2}
B.hS=new A.ap(B.fc,3,t.O)
B.fp={milk_days:0,milk:1}
B.hT=new A.ap(B.fp,2,t.O)
B.fm={pregnant:0,calved:1,lost:2}
B.U=new A.ap(B.fm,3,t.O)
B.fu={running:0,selling:1}
B.V=new A.ap(B.fu,2,t.O)
B.fe={"treatment.save":0,"herd.care":1}
B.hU=new A.ap(B.fe,2,t.O)
B.fs={dairy:0,fattening:1,buffalo:2,goat:3,sheep:4}
B.W=new A.ap(B.fs,5,t.O)
B.fo={loan:0,machine:1}
B.hV=new A.ap(B.fo,2,t.O)
B.ft={returned:0}
B.hW=new A.ap(B.ft,1,t.O)
B.fd={heifer:0,served:1,pregnant:2,open:3}
B.hX=new A.ap(B.fd,4,t.O)
B.fh={loan:0,machine:1,partner:2,attend:3}
B.hY=new A.ap(B.fh,4,t.O)
B.fk={calf:0,heifer:1}
B.hZ=new A.ap(B.fk,2,t.O)
B.i_=new A.bs("call")
B.i0=A.fh("yG")
B.i1=A.fh("yH")
B.i2=A.fh("L")
B.i3=A.fh("ps")
B.i4=A.fh("pt")})();(function staticFields(){$.mc=null
$.aY=A.b([],t.e3)
$.r3=null
$.q5=null
$.q4=null
$.t5=null
$.t2=null
$.t8=null
$.or=null
$.oD=null
$.pL=null
$.mh=A.b([],A.b9("J<w<L>?>"))
$.ry=null
$.rz=null
$.rA=null
$.rB=null
$.pu=A.m9("_lastQuoRemDigits")
$.pv=A.m9("_lastQuoRemUsed")
$.dA=A.m9("_lastRemUsed")
$.pw=A.m9("_lastRem_nsh")
$.a=!0
$.G=B.n})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"yJ","tf",()=>A.oy("_$dart_dartClosure"))
s($,"yI","pP",()=>A.oy("_$dart_dartClosure_dartJSInterop"))
s($,"zc","tx",()=>A.b([new J.eC()],A.b9("J<dp>")))
s($,"yS","tj",()=>A.bu(A.lL({
toString:function(){return"$receiver$"}})))
s($,"yT","tk",()=>A.bu(A.lL({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"yU","tl",()=>A.bu(A.lL(null)))
s($,"yV","tm",()=>A.bu(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"yY","tp",()=>A.bu(A.lL(void 0)))
s($,"yZ","tq",()=>A.bu(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"yX","to",()=>A.bu(A.rt(null)))
s($,"yW","tn",()=>A.bu(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"z0","ts",()=>A.bu(A.rt(void 0)))
s($,"z_","tr",()=>A.bu(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"z6","bi",()=>A.f4(0))
s($,"z4","cU",()=>A.f4(1))
s($,"z5","pT",()=>A.f4(2))
s($,"z3","pS",()=>$.cU().a6(0))
s($,"z1","tt",()=>A.f4(1e4))
s($,"z2","tu",()=>A.vm(8))
s($,"yK","tg",()=>A.aQ("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$",!0))
s($,"z9","fj",()=>A.t6(B.i2))
s($,"zb","tw",()=>A.p(["liveWeight",A.xW(),"birdsLeft",A.xG(),"fcrX100",A.xS(),"epef",A.xQ(),"costPerKg",A.xI(),"saleVerdict",A.y3(),"layRateX10",A.xV(),"feedCostPerEgg",A.xT(),"daysLeft",A.xM(),"fatPrice",A.xR(),"amount",A.xF(),"saleHeld",A.y2(),"dhakaDate",A.xO(),"trustedNow",A.y6(),"ageDays",A.xE(),"crowded",A.xK(),"unusual",A.y7(),"eggCost",A.xP(),"rearShare",A.y1(),"partX10",A.y_(),"daysUntil",A.xN(),"moonDay",A.xX(),"nextHeat",A.xY(),"tapeWeight",A.y5(),"dailyGain",A.xL(),"ration",A.y0()],t.N,t._))
s($,"yL","bV",()=>A.p(["visitor.save",new A.i3(),"safety.save",new A.i4(),"isolate.save",new A.i5(),"power.save",new A.ih(),"air.save",new A.it(),"waste.save",new A.iE(),"sick.save",new A.iP(),"inquiry.save",new A.iS(),"advice.save",new A.iT(),"treatment.save",new A.iU(),"treatment.use",new A.iV(),"vaccine.save",new A.i6(),"vaccine.give",new A.i7(),"vaccine.skip",new A.i8(),"herd.care",new A.i9(),"item.save",new A.ia(),"stock.buy",new A.ib(),"stock.count",new A.ic(),"recipe.save",new A.id(),"feed.mix",new A.ie(),"nutrient.save",new A.ig(),"ration.save",new A.ii(),"plot.save",new A.ij(),"plot.cut",new A.ik(),"silage.save",new A.il(),"order.save",new A.im(),"loan.save",new A.io(),"loan.pay",new A.ip(),"machine.save",new A.iq(),"partner.save",new A.ir(),"partner.move",new A.is(),"purse.count",new A.iu(),"other.sell",new A.iv(),"debt.pay",new A.iw(),"debt.open",new A.ix(),"debt.offset",new A.iy(),"customer.save",new A.iz(),"own.save",new A.iA(),"contract.save",new A.iB(),"contract.give",new A.iC(),"contract.settle",new A.iD(),"visit.save",new A.iF(),"lift.save",new A.iG(),"statement.save",new A.iH(),"hand.save",new A.iI(),"attend.save",new A.iJ(),"wage.pay",new A.iK(),"ill.save",new A.iL(),"farm.save",new A.iM(),"paper.save",new A.iN(),"party.save",new A.iO(),"month.lock",new A.iQ(),"month.open",new A.iR()],t.N,A.b9("O(r<d,@>)")))
s($,"yM","th",()=>A.aQ("steroid|hormon|dexa ?met|dexason|prednis|betamet|cortison|cortan|testost|trenbol|oestra|estradiol|zeranol|nandrol|stanoz|decadur|growth ?promot|\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1|\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1|\u09b9\u09b0\u09ae\u09cb\u09a8|\u09a1\u09c7\u0995\u09cd\u09b8\u09be|\u09aa\u09cd\u09b0\u09c7\u09a1\u09a8\u09bf|\u09ac\u09c7\u099f\u09be\u09ae\u09c7\u09a5\u09be|\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be",!1))
s($,"yQ","pR",()=>A.aQ("^[0-9]+$",!0))
s($,"yP","ti",()=>A.aQ("^[-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+./:]+$",!0))
s($,"yO","pQ",()=>new A.kp().$0())
s($,"za","ej",()=>A.wZ())
s($,"z8","fi",()=>A.wY())
s($,"z7","tv",()=>A.p(["use",new A.mp(),"bangla",new A.mq(),"calc",new A.mr(),"ratio",new A.mM(),"addDays",new A.mX(),"missing",new A.n7(),"holds",new A.ni(),"flock",new A.nt(),"earlier",new A.nE(),"keepGuess",new A.nP(),"keep",new A.o_(),"signs",new A.ms(),"deaths",new A.mD(),"broods",new A.mE(),"how",new A.mF(),"card",new A.mG(),"compare",new A.mH(),"plan",new A.mI(),"feasts",new A.mJ(),"grades",new A.mK(),"eggUnits",new A.mL(),"eggs",new A.mN(),"hours",new A.mO(),"hatchings",new A.mP(),"hatch",new A.mQ(),"rules",new A.mR(),"turn",new A.mS(),"groups",new A.mT(),"groupNames",new A.mU(),"mlPerDay",new A.mV(),"barn",new A.mW(),"kin",new A.mY(),"growth",new A.mZ(),"lots",new A.n_(),"where",new A.n0(),"profits",new A.n1(),"milkTests",new A.n2(),"life",new A.n3(),"service",new A.n4(),"byTag",new A.n5(),"tagMark",new A.n6(),"rump",new A.n8(),"cow",new A.n9(),"formMay",new A.na(),"formTitle",new A.nb(),"formFill",new A.nc(),"formStart",new A.nd(),"form",new A.ne(),"formData",new A.nf(),"word",new A.ng(),"nutrients",new A.nh(),"amount",new A.nj(),"shelves",new A.nk(),"records",new A.nl(),"recordNext",new A.nm(),"grantParts",new A.nn(),"grantNote",new A.no(),"clients",new A.np(),"others",new A.nq(),"examples",new A.nr(),"answer",new A.ns(),"reports",new A.nu(),"reminder",new A.nv(),"vaccine",new A.nw(),"medicine",new A.nx(),"looks",new A.ny(),"ahead",new A.nz(),"duty",new A.nA(),"watch",new A.nB(),"whatIfs",new A.nC(),"whatIf",new A.nD(),"calendar",new A.nF(),"yearAgo",new A.nG(),"books",new A.nH(),"mix",new A.nI(),"moneyLine",new A.nJ(),"room",new A.nK(),"sensor",new A.nL(),"sensorSetup",new A.nM(),"around",new A.nN(),"tasks",new A.nO(),"evening",new A.nQ(),"entry",new A.nR(),"expense",new A.nS(),"expenses",new A.nT(),"purse",new A.nU(),"shed",new A.nV(),"animal",new A.nW(),"role",new A.nX(),"kind",new A.nY(),"kinds",new A.nZ(),"number",new A.o0(),"digits",new A.o1(),"fixed",new A.o2(),"read",new A.o3(),"taka",new A.o4(),"days",new A.o5(),"date",new A.o6(),"weekday",new A.o7(),"when",new A.o8(),"clock",new A.o9(),"feed",new A.mt(),"feedG",new A.mu(),"feedUnit",new A.mv(),"feedName",new A.mw(),"eggUnit",new A.mx(),"eggName",new A.my(),"egg",new A.mz(),"kg",new A.mA(),"litre",new A.mB(),"qr",new A.mC()],t.N,A.b9("L?(w<@>)")))})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.c7,SharedArrayBuffer:A.c7,ArrayBufferView:A.dg,DataView:A.eH,Uint16Array:A.eI,Uint8Array:A.dh})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Uint16Array:true,Uint8Array:false})
A.bq.$nativeSuperclassTag="ArrayBufferView"
A.dH.$nativeSuperclassTag="ArrayBufferView"
A.dI.$nativeSuperclassTag="ArrayBufferView"
A.bI.$nativeSuperclassTag="ArrayBufferView"})()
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
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.yw
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
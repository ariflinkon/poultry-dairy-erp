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
if(a[b]!==t){A.qk(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.d(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.k5(b)
return new t(c,this)}:function(){if(t===null)t=A.k5(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.k5(a).prototype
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
k8(a,b,c,d){return{i:a,p:b,e:c,x:d}},
jf(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.k6==null){A.qa()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.l(A.li("Return interceptor for "+A.t(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.hA
if(p==null)p=$.hA=A.je(o)
q=r[p]}if(q!=null)return q
q=A.qf(a)
if(q!=null)return q
if(typeof a=="function")return B.R
t=Object.getPrototypeOf(a)
if(t==null)return B.C
if(t===Object.prototype)return B.C
if(typeof r=="function"){p=$.hA
if(p==null)p=$.hA=A.je(o)
Object.defineProperty(r,p,{value:B.o,enumerable:false,writable:true,configurable:true})
return B.o}return B.o},
kP(a,b){if(a<0||a>4294967295)throw A.l(A.a1(a,0,4294967295,"length",null))
return J.nB(new Array(a),b)},
kQ(a,b){if(a<0)throw A.l(A.bW("Length must be a non-negative integer: "+a))
return A.d(new Array(a),b.i("H<0>"))},
nB(a,b){var t=A.d(a,b.i("H<0>"))
t.$flags=1
return t},
nC(a,b){var t=u.gb
return J.jn(t.a(a),t.a(b))},
kR(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
nD(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.kR(s))break;++b}return b},
nE(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.f(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.kR(r))break}return b},
aY(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.c7.prototype
return J.dm.prototype}if(typeof a=="string")return J.b2.prototype
if(a==null)return J.c8.prototype
if(typeof a=="boolean")return J.c6.prototype
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.I)return a
return J.jf(a)},
K(a){if(typeof a=="string")return J.b2.prototype
if(a==null)return a
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.I)return a
return J.jf(a)},
aB(a){if(a==null)return a
if(Array.isArray(a))return J.H.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.I)return a
return J.jf(a)},
q3(a){if(typeof a=="number")return J.bD.prototype
if(typeof a=="string")return J.b2.prototype
if(a==null)return a
if(!(a instanceof A.I))return J.br.prototype
return a},
q4(a){if(typeof a=="string")return J.b2.prototype
if(a==null)return a
if(!(a instanceof A.I))return J.br.prototype
return a},
q5(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.I)return a
return J.jf(a)},
m(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aY(a).T(a,b)},
G(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.qd(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.K(a).h(a,b)},
mj(a,b,c){return J.aB(a).l(a,b,c)},
e1(a,b){return J.aB(a).q(a,b)},
mk(a,b){return J.q4(a).aH(a,b)},
ml(a){return J.q5(a).ba(a)},
U(a,b){return J.aB(a).al(a,b)},
jn(a,b){return J.q3(a).u(a,b)},
e2(a,b){return J.K(a).C(a,b)},
d7(a,b){return J.aB(a).E(a,b)},
jo(a,b,c,d){return J.aB(a).L(a,b,c,d)},
jp(a){return J.aB(a).gF(a)},
av(a){return J.aY(a).gD(a)},
jq(a){return J.K(a).gB(a)},
ke(a){return J.K(a).gZ(a)},
a2(a){return J.aB(a).gt(a)},
W(a){return J.K(a).gj(a)},
mm(a){return J.aY(a).ga0(a)},
mn(a,b){return J.aB(a).O(a,b)},
mo(a,b){return J.aY(a).bh(a,b)},
mp(a,b){return J.K(a).sj(a,b)},
mq(a,b){return J.aB(a).ap(a,b)},
aZ(a){return J.aY(a).m(a)},
mr(a,b){return J.aB(a).aa(a,b)},
dj:function dj(){},
c6:function c6(){},
c8:function c8(){},
cb:function cb(){},
b3:function b3(){},
dv:function dv(){},
br:function br(){},
aQ:function aQ(){},
bE:function bE(){},
bF:function bF(){},
H:function H(a){this.$ti=a},
dk:function dk(){},
fw:function fw(a){this.$ti=a},
aJ:function aJ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bD:function bD(){},
c7:function c7(){},
dm:function dm(){},
b2:function b2(){}},A={jE:function jE(){},
o8(a){var t,s=a.a
if(!B.d.aT(s,"_"))return s
t=B.d.aK(s,"@")
if(t===-1)return s
return B.d.A(s,0,t)},
n_(a,b,c){if(u.Q.b(a))return new A.cF(a,b.i("@<0>").I(c).i("cF<1,2>"))
return new A.bd(a,b.i("@<0>").I(c).i("bd<1,2>"))},
aW(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hc(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
lS(a,b,c){return a},
k7(a){var t,s
for(t=$.ao.length,s=0;s<t;++s)if(a===$.ao[s])return!0
return!1},
dG(a,b,c,d){A.bo(b,"start")
if(c!=null){A.bo(c,"end")
if(b>c)A.V(A.a1(b,0,c,"start",null))}return new A.cw(a,b,c,d.i("cw<0>"))},
kX(a,b,c,d){if(u.Q.b(a))return new A.c1(a,b,c.i("@<0>").I(d).i("c1<1,2>"))
return new A.bj(a,b,c.i("@<0>").I(d).i("bj<1,2>"))},
lc(a,b,c){var t="takeCount"
A.ms(b,t,u.S)
A.bo(b,t)
if(u.Q.b(a))return new A.c2(a,b,c.i("c2<0>"))
return new A.bq(a,b,c.i("bq<0>"))},
kN(a,b,c){return new A.c0(a,b,c.i("c0<0>"))},
aa(){return new A.cu("No element")},
b9:function b9(){},
bX:function bX(a,b){this.a=a
this.$ti=b},
bd:function bd(a,b){this.a=a
this.$ti=b},
cF:function cF(a,b){this.a=a
this.$ti=b},
cE:function cE(){},
aq:function aq(a,b){this.a=a
this.$ti=b},
cd:function cd(a){this.a=a},
bB:function bB(a){this.a=a},
ha:function ha(){},
F:function F(){},
Y:function Y(){},
cw:function cw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
q:function q(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bj:function bj(a,b,c){this.a=a
this.b=b
this.$ti=c},
c1:function c1(a,b,c){this.a=a
this.b=b
this.$ti=c},
ci:function ci(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
ax:function ax(a,b,c){this.a=a
this.b=b
this.$ti=c},
C:function C(a,b,c){this.a=a
this.b=b
this.$ti=c},
az:function az(a,b,c){this.a=a
this.b=b
this.$ti=c},
bq:function bq(a,b,c){this.a=a
this.b=b
this.$ti=c},
c2:function c2(a,b,c){this.a=a
this.b=b
this.$ti=c},
cx:function cx(a,b,c){this.a=a
this.b=b
this.$ti=c},
c3:function c3(a){this.$ti=a},
c4:function c4(a){this.$ti=a},
bl:function bl(a,b){this.a=a
this.$ti=b},
cm:function cm(a,b){this.a=a
this.b=null
this.$ti=b},
c5:function c5(a,b,c){this.a=a
this.b=b
this.$ti=c},
c0:function c0(a,b,c){this.a=a
this.b=b
this.$ti=c},
aO:function aO(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
aN:function aN(){},
b8:function b8(){},
bK:function bK(){},
aU:function aU(a,b){this.a=a
this.$ti=b},
aV:function aV(a){this.a=a},
d5:function d5(){},
ku(){throw A.l(A.aF("Cannot modify unmodifiable Map"))},
n7(){throw A.l(A.aF("Cannot modify constant Set"))},
m_(a){var t=A.lZ(a)
if(t!=null)return t
return"minified:"+a},
qd(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
t(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.aZ(a)
return t},
dx(a){var t,s=$.l_
if(s==null)s=$.l_=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
nQ(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.f(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
dy(a){var t,s,r,q
if(a instanceof A.I)return A.an(A.au(a),null)
t=J.aY(a)
if(t===B.O||t===B.S||u.ak.b(a)){s=B.p(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.an(A.au(a),null)},
l4(a){var t,s,r
if(a==null||typeof a=="number"||A.k3(a))return J.aZ(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.b1)return a.m(0)
if(a instanceof A.P)return a.b8(!0)
t=$.mi()
for(s=0;s<1;++s){r=t[s].ce(a)
if(r!=null)return r}return"Instance of '"+A.dy(a)+"'"},
nR(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
a6(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.a.X(t,10)|55296)>>>0,t&1023|56320)}throw A.l(A.a1(a,0,1114111,null,null))},
nS(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.a.v(h,1000)
g+=B.a.p(h-t,1000)
s=i?Date.UTC(a,q,c,d,e,f,g):new Date(a,q,c,d,e,f,g).valueOf()
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
ae(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
dw(a){return a.c?A.ae(a).getUTCFullYear()+0:A.ae(a).getFullYear()+0},
jI(a){return a.c?A.ae(a).getUTCMonth()+1:A.ae(a).getMonth()+1},
jH(a){return a.c?A.ae(a).getUTCDate()+0:A.ae(a).getDate()+0},
l0(a){return a.c?A.ae(a).getUTCHours()+0:A.ae(a).getHours()+0},
l2(a){return a.c?A.ae(a).getUTCMinutes()+0:A.ae(a).getMinutes()+0},
l3(a){return a.c?A.ae(a).getUTCSeconds()+0:A.ae(a).getSeconds()+0},
l1(a){return a.c?A.ae(a).getUTCMilliseconds()+0:A.ae(a).getMilliseconds()+0},
nP(a){return B.a.v((a.c?A.ae(a).getUTCDay()+0:A.ae(a).getDay()+0)+6,7)+1},
b4(a,b,c){var t,s,r={}
r.a=0
t=[]
s=[]
r.a=b.length
B.b.J(t,b)
r.b=""
if(c!=null&&c.a!==0)c.N(0,new A.fP(r,s,t))
return J.mo(a,new A.dl(B.fo,0,t,s,0))},
nO(a,b,c){var t,s=c==null||c.a===0
if(s){if(!!a.$0)return a.$0()
t=a[""+"$0"]
if(t!=null)return t.apply(a,b)}return A.nN(a,b,c)},
nN(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.$R
if(0<g)return A.b4(a,b,c)
t=a.$D
s=t==null
r=!s?t():null
q=J.aY(a)
p=q.$C
if(typeof p=="string")p=q[p]
if(s){if(c!=null&&c.a!==0)return A.b4(a,b,c)
if(0===g)return p.apply(a,b)
return A.b4(a,b,c)}if(Array.isArray(r)){if(c!=null&&c.a!==0)return A.b4(a,b,c)
o=g+r.length
if(0>o)return A.b4(a,b,null)
if(0<o){n=r.slice(0-g)
m=A.a5(b,u.z)
B.b.J(m,n)}else m=b
return p.apply(a,m)}else{if(0>g)return A.b4(a,b,c)
m=A.a5(b,u.z)
l=Object.keys(r)
if(c==null)for(s=l.length,k=0;k<l.length;l.length===s||(0,A.Q)(l),++k){j=r[A.h(l[k])]
if(B.c===j)return A.b4(a,m,c)
B.b.q(m,j)}else{for(s=l.length,i=0,k=0;k<l.length;l.length===s||(0,A.Q)(l),++k){h=A.h(l[k])
if(c.S(h)){++i
B.b.q(m,c.h(0,h))}else{j=r[h]
if(B.c===j)return A.b4(a,m,c)
B.b.q(m,j)}}if(i!==c.a)return A.b4(a,m,c)}return p.apply(a,m)}},
ap(a){throw A.l(A.dW(a))},
f(a,b){if(a==null)J.W(a)
throw A.l(A.dX(a,b))},
dX(a,b){var t,s="index"
if(!A.ac(b))return new A.aC(!0,b,s,null)
t=J.W(a)
if(b<0||b>=t)return A.ft(b,t,a,s)
return A.l7(b,s)},
pY(a,b,c){if(a<0||a>c)return A.a1(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.a1(b,a,c,"end",null)
return new A.aC(!0,b,"end",null)},
dW(a){return new A.aC(!0,a,null,null)},
l(a){return A.a8(a,new Error())},
a8(a,b){var t
if(a==null)a=new A.cy()
b.dartException=a
t=A.ql
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
ql(){return J.aZ(this.dartException)},
V(a,b){throw A.a8(a,b==null?new Error():b)},
D(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.V(A.oM(a,b,c),t)},
oM(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.cB("'"+t+"': Cannot "+p+" "+m+l+o)},
Q(a){throw A.l(A.X(a))},
aX(a){var t,s,r,q,p,o
a=A.qi(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.d([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.hp(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
hq(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
lh(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
jF(a,b){var t=b==null,s=t?null:b.method
return new A.dn(a,s,t?null:b.receiver)},
m0(a){if(a==null)return new A.fM(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bz(a,a.dartException)
return A.pl(a)},
bz(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
pl(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.a.X(s,16)&8191)===10)switch(r){case 438:return A.bz(a,A.jF(A.t(t)+" (Error "+r+")",null))
case 445:case 5007:A.t(t)
return A.bz(a,new A.cn())}}if(a instanceof TypeError){q=$.m4()
p=$.m5()
o=$.m6()
n=$.m7()
m=$.ma()
l=$.mb()
k=$.m9()
$.m8()
j=$.md()
i=$.mc()
h=q.a5(t)
if(h!=null)return A.bz(a,A.jF(A.h(t),h))
else{h=p.a5(t)
if(h!=null){h.method="call"
return A.bz(a,A.jF(A.h(t),h))}else if(o.a5(t)!=null||n.a5(t)!=null||m.a5(t)!=null||l.a5(t)!=null||k.a5(t)!=null||n.a5(t)!=null||j.a5(t)!=null||i.a5(t)!=null){A.h(t)
return A.bz(a,new A.cn())}}return A.bz(a,new A.dJ(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.ct()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bz(a,new A.aC(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.ct()
return a},
lV(a){if(a==null)return J.av(a)
if(typeof a=="object")return A.dx(a)
return J.av(a)},
q1(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.l(0,a[t],a[s])}return b},
oY(a,b,c,d,e,f){u.Z.a(a)
switch(A.e(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.l(new A.hz("Unsupported number of arguments for wrapped closure"))},
pU(a,b){var t=a.$identity
if(!!t)return t
t=A.pV(a,b)
a.$identity=t
return t},
pV(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.oY)},
n4(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.dF().constructor.prototype):Object.create(new A.bA(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.kt(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.n0(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.kt(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
n0(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.l("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.mB)}throw A.l("Error in functionType of tearoff")},
n1(a,b,c,d){var t=A.kk
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
kt(a,b,c,d){if(c)return A.n3(a,b,d)
return A.n1(b.length,d,a,b)},
n2(a,b,c,d){var t=A.kk,s=A.mC
switch(b?-1:a){case 0:throw A.l(new A.dE("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
n3(a,b,c){var t,s
if($.ki==null)$.ki=A.kh("interceptor")
if($.kj==null)$.kj=A.kh("receiver")
t=b.length
s=A.n2(t,c,a,b)
return s},
k5(a){return A.n4(a)},
mB(a,b){return A.d3(v.typeUniverse,A.au(a.a),b)},
kk(a){return a.a},
mC(a){return a.b},
kh(a){var t,s,r,q=new A.bA("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.l(A.bW("Field name "+a+" not found."))},
je(a){return v.getIsolateTag(a)},
qS(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
qf(a){var t,s,r,q,p,o=A.h($.lU.$1(a)),n=$.j7[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.jj[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.w($.lR.$2(a,o))
if(r!=null){n=$.j7[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.jj[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.jl(t)
$.j7[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.jj[o]=t
return t}if(q==="-"){p=A.jl(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.lW(a,t)
if(q==="*")throw A.l(A.li(o))
if(v.leafTags[o]===true){p=A.jl(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.lW(a,t)},
lW(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.k8(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
jl(a){return J.k8(a,!1,null,!!a.$ica)},
qh(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.jl(t)
else return J.k8(t,c,null,null)},
qa(){if(!0===$.k6)return
$.k6=!0
A.qb()},
qb(){var t,s,r,q,p,o,n,m
$.j7=Object.create(null)
$.jj=Object.create(null)
A.q9()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.lX.$1(p)
if(o!=null){n=A.qh(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
q9(){var t,s,r,q,p,o,n=B.H()
n=A.bT(B.I,A.bT(B.J,A.bT(B.q,A.bT(B.q,A.bT(B.K,A.bT(B.L,A.bT(B.M(B.p),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.lU=new A.jg(q)
$.lR=new A.jh(p)
$.lX=new A.ji(o)},
bT(a,b){return a(b)||b},
op(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.f(b,t)
if(!J.m(s,b[t]))return!1}return!0},
pX(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
kS(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.l(A.df("Illegal RegExp pattern ("+String(p)+")",a))},
qj(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.c9){t=B.d.ad(a,c)
return b.b.test(t)}else return!J.mk(b,B.d.ad(a,c)).gB(0)},
pZ(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
qi(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
lY(a,b,c){var t,s=b.gb2()
s.lastIndex=0
t=a.replace(s,A.pZ(c))
return t},
pb(a){var t=a.h(0,0)
t.toString
return t},
lP(a){return a},
jm(a,b,c,d){var t,s,r,q,p,o,n
if(c==null)c=A.p9()
for(t=b.aH(0,a),t=new A.cC(t.a,t.b,t.c),s=u.F,r=0,q="";t.k();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.t(A.lP(B.d.A(a,r,n)))+A.t(c.$1(p))
r=n+o[0].length}t=q+A.t(A.lP(B.d.ad(a,r)))
return t.charCodeAt(0)==0?t:t},
A:function A(a,b){this.a=a
this.b=b},
cM:function cM(a,b){this.a=a
this.b=b},
cN:function cN(a,b){this.a=a
this.b=b},
bL:function bL(a,b){this.a=a
this.b=b},
cO:function cO(a,b){this.a=a
this.b=b},
cP:function cP(a,b){this.a=a
this.b=b},
bM:function bM(a,b){this.a=a
this.b=b},
cQ:function cQ(a,b){this.a=a
this.b=b},
bu:function bu(a,b,c){this.a=a
this.b=b
this.c=c},
cR:function cR(a,b,c){this.a=a
this.b=b
this.c=c},
cS:function cS(a,b,c){this.a=a
this.b=b
this.c=c},
cT:function cT(a,b,c){this.a=a
this.b=b
this.c=c},
bN:function bN(a,b,c){this.a=a
this.b=b
this.c=c},
o:function o(a,b,c){this.a=a
this.b=b
this.c=c},
bO:function bO(a){this.a=a},
cU:function cU(a){this.a=a},
cV:function cV(a){this.a=a},
cW:function cW(a){this.a=a},
cX:function cX(a){this.a=a},
bZ:function bZ(a,b){this.a=a
this.$ti=b},
bY:function bY(){},
af:function af(a,b,c){this.a=a
this.b=b
this.$ti=c},
cG:function cG(a,b){this.a=a
this.$ti=b},
bs:function bs(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c_:function c_(){},
aK:function aK(a,b,c){this.a=a
this.b=b
this.$ti=c},
dl:function dl(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
fP:function fP(a,b,c){this.a=a
this.b=b
this.c=c},
cs:function cs(){},
hp:function hp(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cn:function cn(){},
dn:function dn(a,b,c){this.a=a
this.b=b
this.c=c},
dJ:function dJ(a){this.a=a},
fM:function fM(a){this.a=a},
b1:function b1(){},
da:function da(){},
db:function db(){},
dH:function dH(){},
dF:function dF(){},
bA:function bA(a,b){this.a=a
this.b=b},
dE:function dE(a){this.a=a},
hF:function hF(){},
ak:function ak(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fx:function fx(a){this.a=a},
fH:function fH(a,b){this.a=a
this.b=b
this.c=null},
aR:function aR(a,b){this.a=a
this.$ti=b},
ce:function ce(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aw:function aw(a,b){this.a=a
this.$ti=b},
bi:function bi(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a4:function a4(a,b){this.a=a
this.$ti=b},
bh:function bh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
jg:function jg(a){this.a=a},
jh:function jh(a){this.a=a},
ji:function ji(a){this.a=a},
P:function P(){},
am:function am(){},
aA:function aA(){},
aG:function aG(){},
c9:function c9(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cJ:function cJ(a){this.b=a},
dK:function dK(a,b,c){this.a=a
this.b=b
this.c=c},
cC:function cC(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
cv:function cv(a,b){this.a=a
this.c=b},
dT:function dT(a,b,c){this.a=a
this.b=b
this.c=c},
dU:function dU(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
qk(a){throw A.a8(new A.cd("Field '"+a+"' has been assigned during initialization."),new Error())},
hx(a){var t=new A.hw(a)
return t.b=t},
hw:function hw(a){this.a=a
this.b=null},
oN(a){return a},
nK(a,b,c){var t=new DataView(a,b)
return t},
nL(a){return new Uint8Array(a)},
k1(a,b,c){if(a>>>0!==a||a>=c)throw A.l(A.dX(b,a))},
lH(a,b,c){var t
if(!(a>>>0!==a))if(b==null)t=a>c
else t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.l(A.pY(a,b,c))
if(b==null)return c
return b},
bk:function bk(){},
ck:function ck(){},
hI:function hI(a){this.a=a},
dr:function dr(){},
aS:function aS(){},
cj:function cj(){},
ds:function ds(){},
cl:function cl(){},
cK:function cK(){},
cL:function cL(){},
jL(a,b){var t=b.c
return t==null?b.c=A.d1(a,"kz",[b.x]):t},
l9(a){var t=a.w
if(t===6||t===7)return A.l9(a.x)
return t===11||t===12},
o1(a){return a.as},
dY(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
aH(a){return A.hH(v.typeUniverse,a,!1)},
bv(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bv(a0,t,a2,a3)
if(s===t)return a1
return A.lz(a0,s,!0)
case 7:t=a1.x
s=A.bv(a0,t,a2,a3)
if(s===t)return a1
return A.ly(a0,s,!0)
case 8:r=a1.y
q=A.bS(a0,r,a2,a3)
if(q===r)return a1
return A.d1(a0,a1.x,q)
case 9:p=a1.x
o=A.bv(a0,p,a2,a3)
n=a1.y
m=A.bS(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.jY(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.bS(a0,k,a2,a3)
if(j===k)return a1
return A.lA(a0,l,j)
case 11:i=a1.x
h=A.bv(a0,i,a2,a3)
g=a1.y
f=A.ph(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.lx(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.bS(a0,e,a2,a3)
p=a1.x
o=A.bv(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.jZ(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.l(A.d9("Attempted to substitute unexpected RTI kind "+a))}},
bS(a,b,c,d){var t,s,r,q,p=b.length,o=A.hK(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bv(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
pi(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.hK(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bv(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
ph(a,b,c,d){var t,s=b.a,r=A.bS(a,s,c,d),q=b.b,p=A.bS(a,q,c,d),o=b.c,n=A.pi(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dP()
t.a=r
t.b=p
t.c=n
return t},
d(a,b){a[v.arrayRti]=b
return a},
lT(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.q7(t)
return a.$S()}return null},
qc(a,b){var t
if(A.l9(b))if(a instanceof A.b1){t=A.lT(a)
if(t!=null)return t}return A.au(a)},
au(a){if(a instanceof A.I)return A.E(a)
if(Array.isArray(a))return A.T(a)
return A.k2(J.aY(a))},
T(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
E(a){var t=a.$ti
return t!=null?t:A.k2(a)},
k2(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.oW(a,t)},
oW(a,b){var t=a instanceof A.b1?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.ox(v.typeUniverse,t.name)
b.$ccache=s
return s},
q7(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.hH(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
q6(a){return A.bw(A.E(a))},
k4(a){var t
if(a instanceof A.P)return A.q_(a.$r,a.ak())
t=a instanceof A.b1?A.lT(a):null
if(t!=null)return t
if(u.dm.b(a))return J.mm(a).a
if(Array.isArray(a))return A.T(a)
return A.au(a)},
bw(a){var t=a.r
return t==null?a.r=new A.hG(a):t},
q_(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.f(r,0)
t=A.d3(v.typeUniverse,A.k4(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.f(r,s)
t=A.lC(v.typeUniverse,t,A.k4(r[s]))}return A.d3(v.typeUniverse,t,a)},
dZ(a){return A.bw(A.hH(v.typeUniverse,a,!1))},
oV(a){var t=this
t.b=A.pf(t)
return t.b(a)},
pf(a){var t,s,r,q,p
if(a===u.K)return A.p3
if(A.by(a))return A.p7
t=a.w
if(t===6)return A.oS
if(t===1)return A.lN
if(t===7)return A.oZ
s=A.pe(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.by)){a.f="$i"+r
if(r==="p")return A.p1
if(a===u.q)return A.p0
return A.p6}}else if(t===10){q=A.pX(a.x,a.y)
p=q==null?A.lN:q
return p==null?A.k0(p):p}return A.oQ},
pe(a){if(a.w===8){if(a===u.S)return A.ac
if(a===u.i||a===u.H)return A.p2
if(a===u.N)return A.p5
if(a===u.y)return A.k3}return null},
oU(a){var t=this,s=A.oP
if(A.by(t))s=A.oE
else if(t===u.K)s=A.k0
else if(A.bU(t)){s=A.oR
if(t===u.I)s=A.r
else if(t===u.x)s=A.w
else if(t===u.fQ)s=A.oz
else if(t===u.cg)s=A.lG
else if(t===u.cD)s=A.oB
else if(t===u.an)s=A.oD}else if(t===u.S)s=A.e
else if(t===u.N)s=A.h
else if(t===u.y)s=A.k_
else if(t===u.H)s=A.lF
else if(t===u.i)s=A.oA
else if(t===u.q)s=A.oC
t.a=s
return t.a(a)},
oQ(a){var t=this
if(a==null)return A.bU(t)
return A.qe(v.typeUniverse,A.qc(a,t),t)},
oS(a){if(a==null)return!0
return this.x.b(a)},
p6(a){var t,s=this
if(a==null)return A.bU(s)
t=s.f
if(a instanceof A.I)return!!a[t]
return!!J.aY(a)[t]},
p1(a){var t,s=this
if(a==null)return A.bU(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.I)return!!a[t]
return!!J.aY(a)[t]},
p0(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.I)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
lM(a){if(typeof a=="object"){if(a instanceof A.I)return u.q.b(a)
return!0}if(typeof a=="function")return!0
return!1},
oP(a){var t=this
if(a==null){if(A.bU(t))return a}else if(t.b(a))return a
throw A.a8(A.lI(a,t),new Error())},
oR(a){var t=this
if(a==null||t.b(a))return a
throw A.a8(A.lI(a,t),new Error())},
lI(a,b){return new A.d_("TypeError: "+A.ls(a,A.an(b,null)))},
ls(a,b){return A.bf(a)+": type '"+A.an(A.k4(a),null)+"' is not a subtype of type '"+b+"'"},
at(a,b){return new A.d_("TypeError: "+A.ls(a,b))},
oZ(a){var t=this
return t.x.b(a)||A.jL(v.typeUniverse,t).b(a)},
p3(a){return a!=null},
k0(a){if(a!=null)return a
throw A.a8(A.at(a,"Object"),new Error())},
p7(a){return!0},
oE(a){return a},
lN(a){return!1},
k3(a){return!0===a||!1===a},
k_(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a8(A.at(a,"bool"),new Error())},
oz(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a8(A.at(a,"bool?"),new Error())},
oA(a){if(typeof a=="number")return a
throw A.a8(A.at(a,"double"),new Error())},
oB(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a8(A.at(a,"double?"),new Error())},
ac(a){return typeof a=="number"&&Math.floor(a)===a},
e(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a8(A.at(a,"int"),new Error())},
r(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a8(A.at(a,"int?"),new Error())},
p2(a){return typeof a=="number"},
lF(a){if(typeof a=="number")return a
throw A.a8(A.at(a,"num"),new Error())},
lG(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a8(A.at(a,"num?"),new Error())},
p5(a){return typeof a=="string"},
h(a){if(typeof a=="string")return a
throw A.a8(A.at(a,"String"),new Error())},
w(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a8(A.at(a,"String?"),new Error())},
oC(a){if(A.lM(a))return a
throw A.a8(A.at(a,"JSObject"),new Error())},
oD(a){if(a==null)return a
if(A.lM(a))return a
throw A.a8(A.at(a,"JSObject?"),new Error())},
lO(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.an(a[r],b)
return t},
pd(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.lO(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.an(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
lJ(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.d([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.q(a3,"T"+(s+r))
for(q=u.O,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.f(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.an(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.an(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.an(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.an(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.an(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
an(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.an(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.an(a.x,b)+">"
if(m===8){q=A.pk(a.x)
p=a.y
return p.length>0?q+("<"+A.lO(p,b)+">"):q}if(m===10)return A.pd(a,b)
if(m===11)return A.lJ(a,b,null)
if(m===12)return A.lJ(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.f(b,o)
return b[o]}return"?"},
pk(a){var t=A.lZ(a)
if(t!=null)return t
return"minified:"+a},
oy(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
ox(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.hH(a,b,!1)
else if(typeof n=="number"){t=n
s=A.d2(a,5,"#")
r=A.hK(t)
for(q=0;q<t;++q)r[q]=s
p=A.d1(a,b,r)
o[b]=p
return p}else return n},
ow(a,b){return A.lD(a.tR,b)},
ov(a,b){return A.lD(a.eT,b)},
hH(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.lB(a,null,b,!1)
s.set(b,t)
return t},
d3(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.lB(a,b,c,!0)
r.set(c,s)
return s},
lC(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.jY(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
lB(a,b,c,d){return A.on(A.oh(a,b,c,d))},
ba(a,b){b.a=A.oU
b.b=A.oV
return b},
d2(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.ay(null,null)
t.w=b
t.as=c
s=A.ba(a,t)
a.eC.set(c,s)
return s},
lz(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.ot(a,b,s,c)
a.eC.set(s,t)
return t},
ot(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.by(b))if(!(b===u.a||b===u.T))if(t!==6)s=t===7&&A.bU(b.x)
if(s)return b
else if(t===1)return u.a}r=new A.ay(null,null)
r.w=6
r.x=b
r.as=c
return A.ba(a,r)},
ly(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.or(a,b,s,c)
a.eC.set(s,t)
return t},
or(a,b,c,d){var t,s
if(d){t=b.w
if(A.by(b)||b===u.K)return b
else if(t===1)return A.d1(a,"kz",[b])
else if(b===u.a||b===u.T)return u.eH}s=new A.ay(null,null)
s.w=7
s.x=b
s.as=c
return A.ba(a,s)},
ou(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.ay(null,null)
t.w=13
t.x=b
t.as=r
s=A.ba(a,t)
a.eC.set(r,s)
return s},
d0(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
oq(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
d1(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.d0(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.ay(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.ba(a,s)
a.eC.set(q,r)
return r},
jY(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.d0(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ay(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.ba(a,p)
a.eC.set(r,o)
return o},
lA(a,b,c){var t,s,r="+"+(b+"("+A.d0(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.ay(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.ba(a,t)
a.eC.set(r,s)
return s},
lx(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.d0(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.d0(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.oq(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.ay(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.ba(a,q)
a.eC.set(s,p)
return p},
jZ(a,b,c,d){var t,s=b.as+("<"+A.d0(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.os(a,b,c,s,d)
a.eC.set(s,t)
return t},
os(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.hK(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bv(a,b,s,0)
n=A.bS(a,c,s,0)
return A.jZ(a,o,n,c!==n)}}m=new A.ay(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.ba(a,m)},
oh(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
on(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.oj(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.lu(a,s,m,l,!1)
else if(r===46)s=A.lu(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bt(a.u,a.e,l.pop()))
break
case 94:l.push(A.ou(a.u,l.pop()))
break
case 35:l.push(A.d2(a.u,5,"#"))
break
case 64:l.push(A.d2(a.u,2,"@"))
break
case 126:l.push(A.d2(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.ol(a,l)
break
case 38:A.ok(a,l)
break
case 63:q=a.u
l.push(A.lz(q,A.bt(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.ly(q,A.bt(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.oi(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.lv(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.oo(a.u,a.e,p)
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
return A.bt(a.u,a.e,n)},
oj(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
lu(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.oy(t,p.x)[q]
if(o==null)A.V('No "'+q+'" in "'+A.o1(p)+'"')
d.push(A.d3(t,p,o))}else d.push(q)
return n},
ol(a,b){var t,s=a.u,r=A.lt(a,b),q=b.pop()
if(typeof q=="string")b.push(A.d1(s,q,r))
else{t=A.bt(s,a.e,q)
switch(t.w){case 11:b.push(A.jZ(s,t,r,a.n))
break
default:b.push(A.jY(s,t,r))
break}}},
oi(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.lt(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bt(q,a.e,p)
r=new A.dP()
r.a=t
r.b=o
r.c=n
b.push(A.lx(q,s,r))
return
case-4:b.push(A.lA(q,b.pop(),t))
return
default:throw A.l(A.d9("Unexpected state under `()`: "+A.t(p)))}},
ok(a,b){var t=b.pop()
if(0===t){b.push(A.d2(a.u,1,"0&"))
return}if(1===t){b.push(A.d2(a.u,4,"1&"))
return}throw A.l(A.d9("Unexpected extended operation "+A.t(t)))},
lt(a,b){var t=b.splice(a.p)
A.lv(a.u,a.e,t)
a.p=b.pop()
return t},
bt(a,b,c){if(typeof c=="string")return A.d1(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.om(a,b,c)}else return c},
lv(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bt(a,b,c[t])},
oo(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bt(a,b,c[t])},
om(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.l(A.d9("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.l(A.d9("Bad index "+c+" for "+b.m(0)))},
qe(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.a_(a,b,null,c,null)
s.set(c,t)}return t},
a_(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.by(d))return!0
t=b.w
if(t===4)return!0
if(A.by(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.a_(a,c[b.x],c,d,e))return!0
r=d.w
q=u.a
if(b===q||b===u.T){if(r===7)return A.a_(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.a_(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.a_(a,b.x,c,d,e))return!1
return A.a_(a,A.jL(a,b),c,d,e)}if(t===6)return A.a_(a,q,c,d,e)&&A.a_(a,b.x,c,d,e)
if(r===7){if(A.a_(a,b,c,d.x,e))return!0
return A.a_(a,b,c,A.jL(a,d),e)}if(r===6)return A.a_(a,b,c,q,e)||A.a_(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.gT)return!0
if(r===12){if(b===u.l)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.a_(a,k,c,j,e)||!A.a_(a,j,e,k,c))return!1}return A.lL(a,b.x,c,d.x,e)}if(r===11){if(b===u.l)return!0
if(q)return!1
return A.lL(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.p_(a,b,c,d,e)}if(p&&r===10)return A.p4(a,b,c,d,e)
return!1},
lL(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.a_(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.a_(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.a_(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.a_(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.a_(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
p_(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.d3(a,b,s[p])
return A.lE(a,q,null,c,d.y,e)}return A.lE(a,b.y,null,c,d.y,e)},
lE(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.a_(a,b[t],d,e[t],f))return!1
return!0},
p4(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.a_(a,s[t],c,r[t],e))return!1
return!0},
bU(a){var t=a.w,s=!0
if(!(a===u.a||a===u.T))if(!A.by(a))if(t!==6)s=t===7&&A.bU(a.x)
return s},
by(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.O},
lD(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
hK(a){return a>0?new Array(a):v.typeUniverse.sEA},
ay:function ay(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dP:function dP(){this.c=this.b=this.a=null},
hG:function hG(a){this.a=a},
dO:function dO(){},
d_:function d_(a){this.a=a},
lw(a,b,c){return 0},
cZ:function cZ(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bP:function bP(a,b){this.a=a
this.$ti=b},
cf(a,b){return new A.ak(a.i("@<0>").I(b).i("ak<1,2>"))},
v(a,b,c){return b.i("@<0>").I(c).i("kV<1,2>").a(A.q1(a,new A.ak(b.i("@<0>").I(c).i("ak<1,2>"))))},
R(a,b){return new A.ak(a.i("@<0>").I(b).i("ak<1,2>"))},
kW(a){return new A.cH(a.i("cH<0>"))},
jX(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
aP(a,b){var t=J.a2(a)
if(t.k())return t.gn()
return null},
fv(a,b){var t,s
if(u.Q.b(a)){if(a.length===0)return null
return B.b.gam(a)}t=J.a2(a)
if(!t.k())return null
do s=t.gn()
while(t.k())
return s},
dq(a,b,c){var t=A.cf(b,c)
t.J(0,a)
return t},
fJ(a){var t,s
if(A.k7(a))return"{...}"
t=new A.bp("")
try{s={}
B.b.q($.ao,a)
t.a+="{"
s.a=!0
a.N(0,new A.fK(s,t))
t.a+="}"}finally{if(0>=$.ao.length)return A.f($.ao,-1)
$.ao.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
cH:function cH(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dS:function dS(a){this.a=a
this.c=this.b=null},
cI:function cI(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
i:function i(){},
S:function S(){},
fI:function fI(a){this.a=a},
fK:function fK(a,b){this.a=a
this.b=b},
d4:function d4(){},
bG:function bG(){},
cA:function cA(){},
b6:function b6(){},
cY:function cY(){},
bQ:function bQ(){},
pc(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.m0(s)
r=A.df(String(t),null)
throw A.l(r)}r=A.iY(q)
return r},
iY(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dQ(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.iY(a[t])
return a},
kT(a,b,c){return new A.cc(a,b)},
oL(a){return a.cl()},
of(a,b){return new A.hB(a,[],A.pW())},
og(a,b,c){var t,s=new A.bp(""),r=A.of(s,b)
r.ao(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dQ:function dQ(a,b){this.a=a
this.b=b
this.c=null},
dR:function dR(a){this.a=a},
dc:function dc(){},
de:function de(){},
cc:function cc(a,b){this.a=a
this.b=b},
dp:function dp(a,b){this.a=a
this.b=b},
fy:function fy(){},
fA:function fA(a){this.b=a},
fz:function fz(a){this.a=a},
hC:function hC(){},
hD:function hD(a,b){this.a=a
this.b=b},
hB:function hB(a,b,c){this.c=a
this.a=b
this.b=c},
hs:function hs(){},
hJ:function hJ(a){this.b=0
this.c=a},
al(a,b){var t,s=b.length
for(;;){if(a>0){t=a-1
if(!(t<s))return A.f(b,t)
t=b[t]===0}else t=!1
if(!t)break;--a}return a},
jV(a,b,c,d){var t,s,r,q=new Uint16Array(d),p=c-b
for(t=a.length,s=0;s<p;++s){r=b+s
if(!(r>=0&&r<t))return A.f(a,r)
r=a[r]
if(!(s<d))return A.f(q,s)
q[s]=r}return q},
dM(a){var t
if(a===0)return $.aI()
if(a===1)return $.bV()
if(a===2)return $.kd()
if(Math.abs(a)<4294967296)return A.dL(B.a.ah(a))
t=A.ob(a)
return t},
dL(a){var t,s,r,q,p=a<0
if(p){if(a===-9223372036854776e3){t=new Uint16Array(4)
t[3]=32768
s=A.al(4,t)
return new A.Z(s!==0,t,s)}a=-a}if(a<65536){t=new Uint16Array(1)
t[0]=a
s=A.al(1,t)
return new A.Z(s===0?!1:p,t,s)}if(a<=4294967295){t=new Uint16Array(2)
t[0]=a&65535
t[1]=B.a.X(a,16)
s=A.al(2,t)
return new A.Z(s===0?!1:p,t,s)}s=B.a.p(B.a.gY(a)-1,16)+1
t=new Uint16Array(s)
for(r=0;a!==0;r=q){q=r+1
if(!(r<s))return A.f(t,r)
t[r]=a&65535
a=B.a.p(a,65536)}s=A.al(s,t)
return new A.Z(s===0?!1:p,t,s)},
ob(a){var t,s,r,q,p,o,n,m
if(isNaN(a)||a==1/0||a==-1/0)throw A.l(A.bW("Value must be finite: "+a))
t=a<0
if(t)a=-a
a=Math.floor(a)
if(a===0)return $.aI()
s=$.mf()
for(r=s.$flags|0,q=0;q<8;++q){r&2&&A.D(s)
if(!(q<8))return A.f(s,q)
s[q]=0}r=J.ml(B.h.gbT(s))
r.$flags&2&&A.D(r,13)
r.setFloat64(0,a,!0)
p=(s[7]<<4>>>0)+(s[6]>>>4)-1075
o=new Uint16Array(4)
o[0]=(s[1]<<8>>>0)+s[0]
o[1]=(s[3]<<8>>>0)+s[2]
o[2]=(s[5]<<8>>>0)+s[4]
o[3]=s[6]&15|16
n=new A.Z(!1,o,4)
if(p<0)m=n.a7(0,-p)
else m=p>0?n.U(0,p):n
if(t)return m.a1(0)
return m},
jW(a,b,c,d){var t,s,r,q,p
if(b===0)return 0
if(c===0&&d===a)return b
for(t=b-1,s=a.length,r=d.$flags|0;t>=0;--t){q=t+c
if(!(t<s))return A.f(a,t)
p=a[t]
r&2&&A.D(d)
if(!(q>=0&&q<d.length))return A.f(d,q)
d[q]=p}for(t=c-1;t>=0;--t){r&2&&A.D(d)
if(!(t<d.length))return A.f(d,t)
d[t]=0}return b+c},
lq(a,b,c,d){var t,s,r,q,p,o,n,m=B.a.p(c,16),l=B.a.v(c,16),k=16-l,j=B.a.U(1,k)-1
for(t=b-1,s=a.length,r=d.$flags|0,q=0;t>=0;--t){if(!(t<s))return A.f(a,t)
p=a[t]
o=t+m+1
n=B.a.a7(p,k)
r&2&&A.D(d)
if(!(o>=0&&o<d.length))return A.f(d,o)
d[o]=(n|q)>>>0
q=B.a.U((p&j)>>>0,l)}r&2&&A.D(d)
if(!(m>=0&&m<d.length))return A.f(d,m)
d[m]=q},
ll(a,b,c,d){var t,s,r,q=B.a.p(c,16)
if(B.a.v(c,16)===0)return A.jW(a,b,q,d)
t=b+q+1
A.lq(a,b,c,d)
for(s=d.$flags|0,r=q;--r,r>=0;){s&2&&A.D(d)
if(!(r<d.length))return A.f(d,r)
d[r]=0}s=t-1
if(!(s>=0&&s<d.length))return A.f(d,s)
if(d[s]===0)t=s
return t},
oe(a,b,c,d){var t,s,r,q,p,o,n=B.a.p(c,16),m=B.a.v(c,16),l=16-m,k=B.a.U(1,m)-1,j=a.length
if(!(n>=0&&n<j))return A.f(a,n)
t=B.a.a7(a[n],m)
s=b-n-1
for(r=d.$flags|0,q=0;q<s;++q){p=q+n+1
if(!(p<j))return A.f(a,p)
o=a[p]
p=B.a.U((o&k)>>>0,l)
r&2&&A.D(d)
if(!(q<d.length))return A.f(d,q)
d[q]=(p|t)>>>0
t=B.a.a7(o,m)}r&2&&A.D(d)
if(!(s>=0&&s<d.length))return A.f(d,s)
d[s]=t},
ht(a,b,c,d){var t,s,r,q,p=b-d
if(p===0)for(t=b-1,s=a.length,r=c.length;t>=0;--t){if(!(t<s))return A.f(a,t)
q=a[t]
if(!(t<r))return A.f(c,t)
p=q-c[t]
if(p!==0)return p}return p},
oc(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.f(a,p)
o=a[p]
if(!(p<s))return A.f(c,p)
q+=o+c[p]
r&2&&A.D(e)
if(!(p<e.length))return A.f(e,p)
e[p]=q&65535
q=B.a.X(q,16)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.f(a,p)
q+=a[p]
r&2&&A.D(e)
if(!(p<e.length))return A.f(e,p)
e[p]=q&65535
q=B.a.X(q,16)}r&2&&A.D(e)
if(!(b>=0&&b<e.length))return A.f(e,b)
e[b]=q},
dN(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.f(a,p)
o=a[p]
if(!(p<s))return A.f(c,p)
q+=o-c[p]
r&2&&A.D(e)
if(!(p<e.length))return A.f(e,p)
e[p]=q&65535
q=0-(B.a.X(q,16)&1)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.f(a,p)
q+=a[p]
r&2&&A.D(e)
if(!(p<e.length))return A.f(e,p)
e[p]=q&65535
q=0-(B.a.X(q,16)&1)}},
lr(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l
if(a===0)return
for(t=b.length,s=d.length,r=d.$flags|0,q=0;--f,f>=0;e=m,c=p){p=c+1
if(!(c<t))return A.f(b,c)
o=b[c]
if(!(e>=0&&e<s))return A.f(d,e)
n=a*o+d[e]+q
m=e+1
r&2&&A.D(d)
d[e]=n&65535
q=B.a.p(n,65536)}for(;q!==0;e=m){if(!(e>=0&&e<s))return A.f(d,e)
l=d[e]+q
m=e+1
r&2&&A.D(d)
d[e]=l&65535
q=B.a.p(l,65536)}},
od(a,b,c){var t,s,r,q=b.length
if(!(c>=0&&c<q))return A.f(b,c)
t=b[c]
if(t===a)return 65535
s=c-1
if(!(s>=0&&s<q))return A.f(b,s)
r=B.a.V((t<<16|b[s])>>>0,a)
if(r>65535)return 65535
return r},
pj(a){var t=new A.ak(u.cV)
a.N(0,new A.j6(t))
return t},
bx(a){var t=A.nQ(a,null)
if(t!=null)return t
throw A.l(A.df(a,null))},
cg(a,b,c,d){var t,s=c?J.kQ(a,d):J.kP(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
ch(a,b,c){var t,s=A.d([],c.i("H<0>"))
for(t=J.a2(a);t.k();)B.b.q(s,c.a(t.gn()))
if(b)return s
s.$flags=1
return s},
a5(a,b){var t,s
if(Array.isArray(a))return A.d(a.slice(0),b.i("H<0>"))
t=A.d([],b.i("H<0>"))
for(s=J.a2(a);s.k();)B.b.q(t,s.gn())
return t},
o6(a){var t
A.bo(0,"start")
t=A.o7(a,0,null)
return t},
o7(a,b,c){var t=a.length
if(b>=t)return""
return A.nR(a,b,t)},
aT(a){return new A.c9(a,A.kS(a,!1,!0,!1,!1,""))},
jN(a,b,c){var t=J.a2(b)
if(!t.k())return a
if(c.length===0){do a+=A.t(t.gn())
while(t.k())}else{a+=A.t(t.gn())
while(t.k())a=a+c+A.t(t.gn())}return a},
kZ(a,b){return new A.dt(a,b.gc6(),b.gca(),b.gc9())},
kw(a,b){var t="microsecond"
if(b<0||b>999)throw A.l(A.a1(b,0,999,t,null))
if(a<-864e13||a>864e13)throw A.l(A.a1(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.l(A.b_(b,t,"Time including microseconds is outside valid range"))
return a},
n8(a,b,c,d,e,f,g,h,i){var t=A.nS(a,b,c,d,e,f,g,h,i)
if(t==null)return null
return new A.aL(A.kw(t,h),h,i)},
u(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=$.m2().c2(a)
if(d!=null){t=new A.eA()
s=d.b
if(1>=s.length)return A.f(s,1)
r=s[1]
r.toString
q=A.bx(r)
if(2>=s.length)return A.f(s,2)
r=s[2]
r.toString
p=A.bx(r)
if(3>=s.length)return A.f(s,3)
r=s[3]
r.toString
o=A.bx(r)
if(4>=s.length)return A.f(s,4)
n=t.$1(s[4])
if(5>=s.length)return A.f(s,5)
m=t.$1(s[5])
if(6>=s.length)return A.f(s,6)
l=t.$1(s[6])
if(7>=s.length)return A.f(s,7)
k=new A.eB().$1(s[7])
j=B.a.p(k,1000)
r=s.length
if(8>=r)return A.f(s,8)
i=s[8]!=null
if(i){if(9>=r)return A.f(s,9)
h=s[9]
if(h!=null){g=h==="-"?-1:1
if(10>=r)return A.f(s,10)
r=s[10]
r.toString
f=A.bx(r)
if(11>=s.length)return A.f(s,11)
m-=g*(t.$1(s[11])+60*f)}}e=A.n8(q,p,o,n,m,l,j,k%1000,i)
if(e==null)throw A.l(A.df("Time out of range",a))
return e}else throw A.l(A.df("Invalid date format",a))},
kv(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
n9(a){var t=Math.abs(a),s=a<0?"-":"+"
if(t>=1e5)return s+t
return s+"0"+t},
ez(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
aM(a){if(a>=10)return""+a
return"0"+a},
kx(a,b,c){return new A.be(b+1000*c+864e8*a)},
bf(a){if(typeof a=="number"||A.k3(a)||a==null)return J.aZ(a)
if(typeof a=="string")return JSON.stringify(a)
return A.l4(a)},
d9(a){return new A.d8(a)},
bW(a){return new A.aC(!1,null,null,a)},
b_(a,b,c){return new A.aC(!0,a,b,c)},
ms(a,b,c){return a},
l7(a,b){return new A.cq(null,null,!0,a,b,"Value not in range")},
a1(a,b,c,d,e){return new A.cq(b,c,!0,a,d,"Invalid value")},
jK(a,b,c){if(0>a||a>c)throw A.l(A.a1(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.l(A.a1(b,a,c,"end",null))
return b}return c},
bo(a,b){if(a<0)throw A.l(A.a1(a,0,null,b,null))
return a},
ft(a,b,c,d){return new A.dh(b,!0,a,d,"Index out of range")},
aF(a){return new A.cB(a)},
li(a){return new A.dI(a)},
jM(a){return new A.cu(a)},
X(a){return new A.dd(a)},
df(a,b){return new A.eT(a,b)},
nA(a,b,c){var t,s
if(A.k7(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.d([],u.s)
B.b.q($.ao,a)
try{A.p8(a,t)}finally{if(0>=$.ao.length)return A.f($.ao,-1)
$.ao.pop()}s=A.jN(b,u.R.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
jD(a,b,c){var t,s
if(A.k7(a))return b+"..."+c
t=new A.bp(b)
B.b.q($.ao,a)
try{s=t
s.a=A.jN(s.a,a,", ")}finally{if(0>=$.ao.length)return A.f($.ao,-1)
$.ao.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
p8(a,b){var t,s,r,q,p,o,n,m=a.gt(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.t(m.gn())
B.b.q(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.f(b,-1)
s=b.pop()
if(0>=b.length)return A.f(b,-1)
r=b.pop()}else{q=m.gn();++k
if(!m.k()){if(k<=4){B.b.q(b,A.t(q))
return}s=A.t(q)
if(0>=b.length)return A.f(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gn();++k
for(;m.k();q=p,p=o){o=m.gn();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.f(b,-1)
l-=b.pop().length+2;--k}B.b.q(b,"...")
return}}r=A.t(q)
s=A.t(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.f(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.b.q(b,n)
B.b.q(b,r)
B.b.q(b,s)},
fN(a,b,c,d){var t
if(B.j===c){t=B.a.gD(a)
b=J.av(b)
return A.hc(A.aW(A.aW($.e0(),t),b))}if(B.j===d){t=B.a.gD(a)
b=J.av(b)
c=J.av(c)
return A.hc(A.aW(A.aW(A.aW($.e0(),t),b),c))}t=B.a.gD(a)
b=J.av(b)
c=J.av(c)
d=J.av(d)
d=A.hc(A.aW(A.aW(A.aW(A.aW($.e0(),t),b),c),d))
return d},
nM(a){var t,s,r=$.e0()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.Q)(a),++s)r=A.aW(r,J.av(a[s]))
return A.hc(r)},
Z:function Z(a,b,c){this.a=a
this.b=b
this.c=c},
hu:function hu(){},
hv:function hv(){},
j6:function j6(a){this.a=a},
fL:function fL(a,b){this.a=a
this.b=b},
aL:function aL(a,b,c){this.a=a
this.b=b
this.c=c},
eA:function eA(){},
eB:function eB(){},
be:function be(a){this.a=a},
hy:function hy(){},
O:function O(){},
d8:function d8(a){this.a=a},
cy:function cy(){},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cq:function cq(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dh:function dh(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
dt:function dt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cB:function cB(a){this.a=a},
dI:function dI(a){this.a=a},
cu:function cu(a){this.a=a},
dd:function dd(a){this.a=a},
du:function du(){},
ct:function ct(){},
hz:function hz(a){this.a=a},
eT:function eT(a,b){this.a=a
this.b=b},
di:function di(){},
k:function k(){},
L:function L(a,b,c){this.a=a
this.b=b
this.$ti=c},
bm:function bm(){},
I:function I(){},
bp:function bp(a){this.a=a},
bb(a){var t
u.g.a(a)
t=a==null?B.e:a
return J.U(t,u.P)},
nG(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="weight_g",a1="on",a2=864e8,a3=u.P,a4=a3.a(a9.h(0,"figures")),a5=A.h(a8.h(0,"today")),a6=A.bb(a9.h(0,"days")),a7=A.d([],u.X)
for(t=a6.$ti,s=new A.q(a6,a6.gj(0),t.i("q<i.E>")),r=t.i("i.E");s.k();){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,a0)!=null)a7.push(q)}p=A.fv(a7,a3)
a3=a7.length
o=a3>1?a7[a3-2]:a
a3=p==null
n=a
if(!a3&&o!=null){a7=A.h(o.h(0,a1))
m=B.a.p(A.u(A.h(p.h(0,a1))+"T00:00:00Z").K(A.u(a7+"T00:00:00Z")).a,a2)
l=A.e(p.h(0,a0))-A.e(o.h(0,a0))
if(m>0&&l>0){a7=u.t
s=A.d([l],a7)
a7=A.d([m],a7)
n=A.B(A.j(s),A.j(a7))}}if(a3)k=0
else{a7=A.h(p.h(0,a1))
k=B.a.p(A.u(a5+"T00:00:00Z").K(A.u(a7+"T00:00:00Z")).a,a2)}a7=t.i("z(i.E)")
t=t.i("C<i.E>")
j=A.a5(new A.C(a6,a7.a(new A.fB(a5)),t),t.i("k.E"))
s=j.length
s=s>3?s-3:0
i=A.dG(j,s,a,A.T(j).c).aQ(0)
s=new A.fF()
h=A.kg(a9,a5)
g=A.e(a4.h(0,"left"))
f=B.b.L(i,0,new A.fC(h,g),u.S)
e=new A.C(a6,a7.a(new A.fD(a5)),t)
d=new A.C(e,t.i("z(k.E)").a(new A.fE()),t.i("C<k.E>")).gj(0)
c=s.$2(i,"feed_g")
b=s.$2(i,"feed_p")
if(a3)a7=a
else{a7=A.e(p.h(0,a0))
a7+=(n==null?0:n)*k}a3=a3?a:p.h(0,a1)
if(f>0){t=u.t
r=A.d([c],t)
t=A.d([f],t)
t=A.B(A.j(r),A.j(t))}else t=a
if(c>0&&b>0){r=u.t
q=A.d([b,1000],r)
r=A.d([c],r)
r=A.B(A.j(q),A.j(r))}else r=a
if(d>0&&g>0){q=u.t
s=A.d([s.$2(e,"dead"),1e5],q)
q=A.d([g,d],q)
q=A.B(A.j(s),A.j(q))
s=q}else s=0
return A.v(["birds",g,"avg_g",a7,"weighed_on",a3,"gain_g",n,"feed_g",t,"feed_price_p",r,"death_100k",s,"other_p",0],u.N,u.z)},
nI(b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="no_loss_price_p",a7=A.r(b5.h(0,"birds")),a8=A.r(b5.h(0,"avg_g")),a9=A.r(b5.h(0,"gain_g")),b0=A.r(b5.h(0,"feed_g")),b1=A.r(b5.h(0,"feed_price_p")),b2=A.r(b5.h(0,"price_p"))
if(a7==null||a7<1||a8==null||a9==null||b0==null||b1==null||b2==null)return null
t=A.r(b5.h(0,"death_100k"))
if(t==null)t=0
s=A.r(b5.h(0,"step_p"))
if(s==null)s=0
r=A.h(b3.h(0,"today"))
q=A.d([],u.X)
p=A.nF(b3,b4,r)
o=p===0
n=o?0:null
for(m=u.N,l=u.z,k=p==null,j=!k,i=r+"T00:00:00Z",h=1e5-t,g=u.t,f=a7,e=0,d=0,c=0,b=0,a=1;a<=7;++a){a0=a-1
a1=A.r(b5.h(0,"other_p"))
if(a1==null)a1=0
a2=b2+s*a0
if(a2<0)a2=0
a3=b2+s*a
a4=a3<0
a5=a4?0:a3
a5=A.ko(a8+a9*a0,f,t,b0,b1,a9,a1,a2,a5).b
e+=a5
a2=A.d([f,h],g)
a1=A.d([1e5],g)
f=A.B(A.j(a2),A.j(a1))
if(e>c){c=e
d=a}a0=!1
if(j)if(a>=p)a0=n==null||e>b
if(a0){b=e
n=a}a0=B.d.A(A.u(i).H(864e8*a).G(),0,10)
a1=a4?0:a3
a2=!j||a<p
B.b.q(q,A.v(["day",a,"on",a0,"gain_p",a5,"sum_p",e,"avg_g",a8+a9*a,"price_p",a1,"held",a2],m,l))}j=A.d([a7*a8,b2],g)
g=A.d([1000],g)
g=A.B(A.j(j),A.j(g))
j=u.P
if(A.ac(j.a(b4.h(0,"figures")).h(0,a6))){j=B.a.u(b2,A.e(j.a(b4.h(0,"figures")).h(0,a6)))+1
if(!(j>=0&&j<3))return A.f(B.l,j)
j=B.l[j]}else j=null
return A.v(["rows",q,"best",d,"best_p",c,"held",!o,"unknown",k,"free_in",p,"best_free",n,"value_p",g,"verdict",j],m,l)},
nF(a,b,c){var t,s,r,q,p,o,n,m,l,k
for(t=A.kL(A.bb(a.h(0,"holds")),null,A.h(b.h(0,"id")),c,"meat"),s=t.length,r=c+"T00:00:00Z",q=0,p=0;p<t.length;t.length===s||(0,A.Q)(t),++p){o=t[p]
n=A.h(o.h(0,"last_dose_on"))
m=A.jt(A.r(o.h(0,"meat_days")),n).a
if(m==null)return null
n=A.u(m+"T00:00:00Z")
l=A.u(r)
k=B.a.p(n.b-l.b+1000*(n.a-l.a),864e8)
if(k>q)q=k}return q},
nH(a){var t,s,r,q,p,o,n
if(a.h(0,"unknown")===!0)return $.b?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987\u0964 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"How long the medicine holds the sale is not known. Ask the vet first and write it down."
t=A.r(a.h(0,"best_free"))
if(t==null)return $.b?"\u0986\u0997\u09be\u09ae\u09c0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7 \u09a8\u09be, \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u099a\u09b2\u099b\u09c7\u0964":"No sale within 7 days, a withdrawal period is running."
if(t===0)return $.b?"\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, \u09b0\u09be\u0996\u09b2\u09c7 \u09b2\u09be\u09ad \u09ac\u09be\u09a1\u09bc\u09c7 \u09a8\u09be\u0964 \u0986\u099c \u09ac\u09c7\u099a\u09be \u09ad\u09be\u09b2\u09cb\u0964":"By this sum, keeping them brings nothing more."
s=u.j.a(a.h(0,"rows"))
r=t-1
if(!(r>=0&&r<s.length))return A.f(s,r)
q=A.e(J.G(A.T(s).i("aq<1,n<c,@>>").y[1].a(s[r]),"sum_p"))
s=u.t
if(q>0){r=A.ab(t)
p=A.d([q],s)
o=A.d([1e4],s)
o="\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, "+r+" \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.ah(A.B(A.j(p),A.j(o))*1e4,!0)+" \u09ac\u09c7\u09b6\u09bf \u09a5\u09be\u0995\u09c7\u0964"
p=A.ab(t)
r=A.d([q],s)
s=A.d([1e4],s)
s="By this sum, "+p+" more leave about "+A.ah(A.B(A.j(r),A.j(s))*1e4,!0)+" more."
if($.b)s=o}else{r=A.ab(t)
p=-q
o=A.d([p],s)
n=A.d([1e4],s)
n="\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7\u09c7 "+r+" \u09aa\u09b0 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7, \u09a4\u09be\u09a4\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.ah(A.B(A.j(o),A.j(n))*1e4,!0)+" \u0995\u09ae \u09a5\u09be\u0995\u09c7\u0964"
o=A.ab(t)
p=A.d([p],s)
s=A.d([1e4],s)
s="They may be sold in "+o+", and that leaves about "+A.ah(A.B(A.j(p),A.j(s))*1e4,!0)+" less."
if($.b)s=n}return s},
kg(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=u.P,h=A.R(j,i)
for(t=A.bb(a.h(0,"days")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
h.l(0,A.h(r.h(0,"on")),r)}q=A.h(a.h(0,"placed_on"))
p=A.R(j,u.S)
o=A.e(i.a(a.h(0,"figures")).h(0,"left"))
for(j=b+"T00:00:00Z",n=0;n<=60;++n){m=B.d.A(A.u(j).H(864e8*-n).G(),0,10)
if(m===q)i=0
else i=m<q?-1:1
if(i<0)break
p.l(0,m,o)
l=h.h(0,m)
if(l==null)continue
i=new A.ed(l)
t=i.$1("dead")
s=i.$1("culled")
if(typeof t!=="number")return t.ab()
if(typeof s!=="number")return A.ap(s)
r=i.$1("sold")
if(typeof r!=="number")return A.ap(r)
k=i.$1("moved")
if(typeof k!=="number")return A.ap(k)
i=i.$1("came")
if(typeof i!=="number")return A.ap(i)
o+=t+s+r+k-i}return p},
mw(a,b){var t=A.bb(a.h(0,"past")),s=t.$ti
return A.aP(new A.C(t,s.i("z(i.E)").a(new A.e8(b)),s.i("C<i.E>")),u.P)},
ee(a){var t
switch(a){case"sudden":t=$.b?"\u09b9\u09a0\u09be\u09ce \u09ae\u09b0\u09c7\u099b\u09c7":"Died suddenly"
break
case"heat":t=$.b?"\u0997\u09b0\u09ae\u09c7 \u09b9\u09be\u0981\u09aa\u09be\u099a\u09cd\u099b\u09bf\u09b2":"Panting in the heat"
break
case"crushed":t=$.b?"\u099a\u09be\u09aa\u09be \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Crushed in a heap"
break
case"weak":t=$.b?"\u09a6\u09c1\u09b0\u09cd\u09ac\u09b2, \u099b\u09cb\u099f":"Weak and small"
break
case"legs":t=$.b?"\u09aa\u09be\u09af\u09bc\u09c7 \u09b8\u09ae\u09b8\u09cd\u09af\u09be":"Trouble with the legs"
break
case"belly":t=$.b?"\u09aa\u09c7\u099f \u09ab\u09cb\u09b2\u09be":"Swollen belly"
break
case"droppings":t=$.b?"\u09aa\u09be\u09a4\u09b2\u09be \u09ac\u09be \u09b0\u0995\u09cd\u09a4 \u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be":"Loose or bloody droppings"
break
case"breathing":t=$.b?"\u09b6\u09cd\u09ac\u09be\u09b8\u0995\u09b7\u09cd\u099f, \u0995\u09be\u09b6\u09bf":"Trouble breathing, cough"
break
case"injury":t=$.b?"\u0986\u0998\u09be\u09a4 \u09ac\u09be \u09a0\u09cb\u0995\u09b0":"Injury or pecking"
break
case"predator":t=$.b?"\u09b6\u09bf\u09af\u09bc\u09be\u09b2, \u09ac\u09c7\u099c\u09bf \u09ac\u09be \u0987\u0981\u09a6\u09c1\u09b0":"Fox, mongoose or rat"
break
default:t=$.b?"\u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987":"Not known"
break}return t},
mA(a){var t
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
mz(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=A.N(A.h(a8.h(0,"today")),-a9+1),a3=u.N,a4=u.S,a5=A.R(a3,a4),a6=u.X,a7=A.d([],a6)
for(t=A.bb(a8.h(0,"batches")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),r=u.z,q=u.P,p=u.f,o=u.g,s=s.i("i.E"),n=0;t.k();){m=t.d
if(m==null)m=s.a(m)
if(b0!=null&&!J.m(m.h(0,"id"),b0))continue
l=A.R(a3,a4)
k=A.d([],a6)
j=o.a(m.h(0,"days"))
j=J.U(j==null?B.e:j,q)
i=j.$ti
j=new A.q(j,j.gj(0),i.i("q<i.E>"))
i=i.i("i.E")
h=0
while(j.k()){g=j.d
if(g==null)g=i.a(g)
f=A.r(g.h(0,"dead"))
if(f==null)f=0
if(f!==0){e=A.h(g.h(0,"on"))
if(e===a2)e=0
else e=e<a2?-1:1
e=e<0}else e=!0
if(e)continue
e=A.R(a3,a4)
d=(p.b(g.h(0,"signs"))?p.a(g.h(0,"signs")):B.f).ga3()
d=d.gt(d)
while(d.k()){c=d.gn()
e.l(0,A.h(c.a),A.e(c.b))}b=f-new A.aw(e,e.$ti.i("aw<2>")).L(0,0,new A.e9(),a4)
if(b>0){d=e.h(0,"unknown")
e.l(0,"unknown",(d==null?0:d)+b)}e.N(0,new A.ea(l))
B.b.q(k,A.v(["on",g.h(0,"on"),"dead",f,"signs",e],a3,r))
h+=f}if(h===0)continue
l.N(0,new A.eb(a5))
n+=h
B.b.q(a7,A.v(["batch_id",m.h(0,"id"),"dead",h,"signs",l,"days",k],a3,r))}a4=a5.$ti.i("a4<1,2>")
a=A.a5(new A.a4(a5,a4),a4.i("k.E"))
B.b.M(a,new A.ec())
a4=A.d([],u.d)
for(a6=a.length,t=u.O,s=n>0,q=u.t,a0=0;a0<a.length;a.length===a6||(0,A.Q)(a),++a0){a1=a[a0]
p=a1.b
if(s){o=A.d([p,1000],q)
m=A.d([n],q)
m=A.B(A.j(o),A.j(m))
o=m}else o=null
a4.push(A.v(["sign",a1.a,"n",p,"x10",o],a3,t))}return A.v(["dead",n,"signs",a4,"sheds",a7],a3,r)},
mx(a){var t
switch(a){case"huddled":t=B.dR
break
case"far":t=B.cr
break
case"side":t=B.cC
break
default:t=B.bW
break}return t},
kf(a){var t
switch(a){case"huddled":t=$.b?"\u0997\u09be\u09a6\u09be\u0997\u09be\u09a6\u09bf \u0995\u09b0\u09c7 \u0986\u099b\u09c7":"Huddled together"
break
case"far":t=$.b?"\u09a4\u09be\u09aa \u09a5\u09c7\u0995\u09c7 \u09a6\u09c2\u09b0\u09c7 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Far from the heat"
break
case"side":t=$.b?"\u098f\u0995 \u09aa\u09be\u09b6\u09c7 \u099c\u09a1\u09bc\u09cb":"All on one side"
break
default:t=$.b?"\u09b8\u09ae\u09be\u09a8 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Spread evenly"
break}return t},
my(a){var t
switch(a){case"huddled":t=$.b?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be \u09b2\u09be\u0997\u099b\u09c7\u0964 \u09a4\u09be\u09aa \u09ac\u09be\u09a1\u09bc\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a8\u09be\u09ae\u09be\u09a8\u0964":"They are cold. More heat, or the brooder lower."
break
case"far":t=$.b?"\u09ac\u09c7\u09b6\u09bf \u0997\u09b0\u09ae\u0964 \u09a4\u09be\u09aa \u0995\u09ae\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a4\u09c1\u09b2\u09c1\u09a8\u0964":"Too warm. Less heat, or the brooder higher."
break
case"side":t=$.b?"\u098f\u0995 \u09a6\u09bf\u0995 \u09a5\u09c7\u0995\u09c7 \u09ac\u09be\u09a4\u09be\u09b8 \u0986\u09b8\u099b\u09c7, \u09ac\u09be \u0986\u09b2\u09cb \u09b8\u09ae\u09be\u09a8 \u09a8\u09af\u09bc\u0964 \u09aa\u09b0\u09cd\u09a6\u09be \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"A draught, or uneven light. See to the curtains."
break
default:t=$.b?"\u09a4\u09be\u09aa \u09a0\u09bf\u0995 \u0986\u099b\u09c7\u0964":"The warmth is right."
break}return t},
o0(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=u.P,c=d.a(a3.h(0,"figures")),b=A.e(c.h(0,"placed")),a=A.bb(a2.h(0,"past")),a0=a.$ti,a1=a0.i("C<i.E>")
a1=A.lc(new A.C(a,a0.i("z(i.E)").a(new A.h1(a3)),a1),5,a1.i("k.E"))
t=A.a5(a1,A.E(a1).i("k.E"))
s=new A.h5()
a=u.X
r=A.d([],a)
for(a0=u.N,a1=u.z,q=u.S,p=u.t,o=0;o<6;++o){n=B.c_[o]
m=n.a
l=n.b
k=s.$2(c,m)
if(k==null)continue
n=A.d([],p)
for(j=t.length,i=0;i<t.length;t.length===j||(0,A.Q)(t),++i){h=s.$2(d.a(t[i].h(0,"figures")),m)
if(h!=null)n.push(h)}if(n.length===0)g=null
else{j=A.d([B.b.L(n,0,new A.h2(),q)],p)
n=A.d([n.length],p)
g=A.B(A.j(j),A.j(n))}B.b.q(r,A.v(["key",m,"value",k,"before",g,"better",g==null||l==null||g===k?null:k<g===l],a0,a1))}d=u.f
d=(d.b(c.h(0,"costs_p"))?d.a(c.h(0,"costs_p")):B.f).ga3().aa(0,new A.h3())
f=A.a5(d,d.$ti.i("k.E"))
B.b.M(f,new A.h4())
d=t.length
a=A.d([],a)
for(q=f.length,o=0;o<f.length;f.length===q||(0,A.Q)(f),++o){e=f[o]
n=A.e(e.b)
j=A.e(c.h(0,"cost_p"))
if(j>0){h=A.d([n,1000],p)
j=A.d([j],p)
j=A.B(A.j(h),A.j(j))}else j=null
a.push(A.v(["kind",e.a,"p",n,"x10",j],a0,a1))}return A.v(["lines",r,"earlier",d,"costs",a,"next",A.o_(a3,r,b)],a0,a1)},
l8(a){var t
switch(a){case"profit_each_p":t=$.b?"\u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7 \u09b2\u09be\u09ad":"Profit of one bird"
break
case"fcr_x100":t=$.b?"\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af":"Feed for 1 kg"
break
case"death_x10":t=$.b?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b9\u09be\u09b0":"Deaths"
break
case"epef":t=$.b?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0 (EPEF)":"Score of the batch (EPEF)"
break
case"cost_per_kg_p":t=$.b?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a":"Cost of 1 kg"
break
case"gain_x10":t=$.b?"\u09a6\u09bf\u09a8\u09c7 \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7":"Gain in a day"
break
default:t=$.b?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u099b\u09bf\u09b2":"Days"
break}return t},
h6(a,b){var t,s,r=null
A:{if("profit_each_p"===a||"cost_per_kg_p"===a){t=A.ah(b,!1)
break A}if("fcr_x100"===a){t=A.ag(b,2,r)
s=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
s=t+" "+s
t=s
break A}if("death_x10"===a){t=A.ag(b,1,r)+"%"
break A}if("age_days"===a){t=A.ab(b)
break A}if("gain_x10"===a){t=A.ag(b,1,r)
s=$.b?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
s=t+" "+s
t=s
break A}t=A.x(A.y(b),r)
break A}return t},
o_(a,b,c){var t,s,r="fcr_x100",q=u.P.a(a.h(0,"figures")),p=A.d([],u.s),o=new A.h_(b),n=u.f
n=(n.b(q.h(0,"signs"))?n.a(q.h(0,"signs")):B.f).ga3().aa(0,new A.fY())
t=A.a5(n,n.$ti.i("k.E"))
B.b.M(t,new A.fZ())
if(o.$1("death_x10")){if(t.length===0)n=$.b?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf, \u0986\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987\u0964 \u09aa\u09b0\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a\u09c7 \u0995\u09c0 \u09a6\u09c7\u0996\u09c7 \u09ae\u09b0\u099b\u09c7 \u09a4\u09be \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"More died than before, and no signs were written. Write them in the next batch."
else{n="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf\u0964 \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.ee(A.t(B.b.gF(t).a))+" ("+A.x(A.y(A.e(B.b.gF(t).b)),null)+"\u099f\u09bf)\u0964"
s="More died than before. Seen most: "+A.ee(A.t(B.b.gF(t).a)).toLowerCase()+" ("+A.t(B.b.gF(t).b)+")."
n=$.b?n:s}B.b.q(p,n)}if(o.$1(r))B.b.q(p,$.b?"\u09e7 \u0995\u09c7\u099c\u09bf \u0993\u099c\u09a8\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0997\u09c7\u099b\u09c7\u0964 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09be\u09a4\u09cd\u09b0\u09c7\u09b0 \u0989\u099a\u09cd\u099a\u09a4\u09be, \u0985\u09aa\u099a\u09af\u09bc \u0986\u09b0 \u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram took more feed. Look at the height of the feeders, at waste, and weigh more often.")
if(o.$1("cost_per_kg_p")&&!o.$1(r))B.b.q(p,$.b?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7, \u0995\u09bf\u09a8\u09cd\u09a4\u09c1 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09b0\u09bf\u09ae\u09be\u09a3 \u09ac\u09be\u09a1\u09bc\u09c7\u09a8\u09bf\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be, \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0986\u09b0 \u0985\u09a8\u09cd\u09af \u0996\u09b0\u099a \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram cost more, though not for more feed. Compare the price of chicks, of feed and the other costs.")
o=A.r(q.h(0,"missing_days"))
if((o==null?0:o)>0)B.b.q(p,$.b?"\u0995\u09bf\u099b\u09c1 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09a8\u09bf, \u09a4\u09be\u0987 \u09ab\u09b2 \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995\u0964":"Some days were not written, so the figures are estimates.")
return p},
n6(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h=u.N,g=A.R(h,u.D)
for(t=A.bb(a.h(0,"past")),s=t.$ti,r=s.i("z(i.E)").a(new A.eo(c)),t=t.gt(t),s=new A.az(t,r,s.i("az<i.E>")),r=b==="hatchery",q=u.P,p=u.X;s.k();){o=t.gn()
n=r?A.w(o.h(0,"hatchery_id")):A.n5(a,o)
if(n!=null){m=g.h(0,n)
if(m==null){m=A.d([],p)
g.l(0,n,m)}J.e1(m,q.a(o.h(0,"figures")))}}l=new A.ew(b,a)
k=new A.eu()
t=A.d([],p)
for(s=new A.a4(g,g.$ti.i("a4<1,2>")).gt(0),r=u.z;s.k();){j=s.d
q=l.$1(j.a)
if(q==null)q=$.b?"\u09a8\u09be\u09ae \u09a8\u09c7\u0987":"No name"
p=j.b
o=J.K(p)
t.push(A.v(["name",q,"batches",o.gj(p),"enough",o.gj(p)>=3,"fcr_x100",k.$2(p,new A.ep()),"death_x10",k.$2(p,new A.eq()),"profit_each_p",k.$2(p,new A.er())],h,r))}s=u.dq
i=A.a5(new A.C(t,u.h1.a(new A.es()),s),s.i("k.E"))
B.b.M(t,new A.et(new A.ey()))
return A.v(["rows",t,"enough",i.length>=2,"least",3],h,r)},
n5(a,b){var t,s,r,q,p,o,n,m=u.P,l=m.a(b.h(0,"figures")).h(0,"feeds"),k=A.R(u.N,u.S)
if(!u.f.b(l))return null
for(t=l.ga3(),t=t.gt(t),s=u.g;t.k();){r=t.gn()
q=s.a(a.h(0,"items"))
q=J.U(q==null?B.e:q,m)
p=q.$ti
o=A.aP(new A.C(q,p.i("z(i.E)").a(new A.em(r)),p.i("C<i.E>")),m)
if(o==null)continue
q=o.h(0,"maker")
n=A.h(q==null?o.h(0,"name"):q)
q=k.h(0,n)
if(q==null)q=0
k.l(0,n,q+A.e(r.b))}return k.a===0?null:new A.a4(k,k.$ti.i("a4<1,2>")).aP(0,new A.en()).a},
mv(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.bb(a.h(0,"past")),k=l.$ti,j=k.i("C<i.E>")
j=A.lc(new A.C(l,k.i("z(i.E)").a(new A.e3(d)),j),5,j.i("k.E"))
k=A.E(j)
k=A.kX(j,k.i("n<c,@>(k.E)").a(new A.e4()),k.i("k.E"),u.P)
t=A.a5(k,A.E(k).i("k.E"))
s=new A.e6()
if(c==null){l=A.T(t)
r=s.$1(new A.ax(t,l.i("a(1)").a(new A.e5()),l.i("ax<1,a>")))}else r=c
l=u.t
k=A.d([],l)
for(j=t.length,q=0;q<t.length;t.length===j||(0,A.Q)(t),++q){p=t[q]
if(A.ac(p.h(0,"cost_p"))&&A.e(p.h(0,"placed"))>0){o=A.d([A.e(p.h(0,"cost_p"))],l)
n=A.d([A.e(p.h(0,"placed"))],l)
k.push(A.B(A.j(o),A.j(n)))}}m=s.$1(k)
l=t.length
k=r==null
j=k?null:A.N(e,-r)
k=!k&&B.d.u(A.N(e,-r),A.h(a.h(0,"today")))<0
return A.v(["days",r,"batches",l,"place_on",j,"late",k,"each_p",m,"cost_p",m==null?null:m*b],u.N,u.z)},
mu(a){var t,s,r,q,p,o,n,m,l=B.a.p(B.a.p(A.u(a+"T00:00:00Z").K(A.u("0622-07-19T00:00:00Z")).a,864e8)*1e4,3543671),k=u.X,j=A.d([],k)
for(t=l+3,s=u.N,r=u.z,q=l;q<=t;++q)for(p=0;p<3;++p){o=B.dY[p]
j.push(A.v(["what",o.a,"on",A.kp(o.c,o.b,q)],s,r))}n=A.N(a,540)
k=A.d([],k)
for(t=j.length,p=0;p<j.length;j.length===t||(0,A.Q)(j),++p){m=j[p]
o=A.h(m.h(0,"on"))
if(o===a)o=0
else o=o<a?-1:1
if(o>0){o=A.h(m.h(0,"on"))
if(o===n)o=0
else o=o<n?-1:1
o=o<=0}else o=!1
if(o){o=A.cf(s,r)
o.J(0,m)
o.l(0,"name",A.mt(A.h(m.h(0,"what"))))
k.push(o)}}return k},
mt(a){var t
switch(a){case"ramadan":t=$.b?"\u09b0\u09ae\u099c\u09be\u09a8 \u09b6\u09c1\u09b0\u09c1":"Ramadan begins"
break
case"fitr":t=$.b?"\u0988\u09a6\u09c1\u09b2 \u09ab\u09bf\u09a4\u09b0":"Eid al-Fitr"
break
default:t=$.b?"\u0988\u09a6\u09c1\u09b2 \u0986\u099c\u09b9\u09be":"Eid al-Adha"
break}return t},
fB:function fB(a){this.a=a},
fF:function fF(){},
fG:function fG(a){this.a=a},
fC:function fC(a,b){this.a=a
this.b=b},
fD:function fD(a){this.a=a},
fE:function fE(){},
ed:function ed(a){this.a=a},
e8:function e8(a){this.a=a},
e9:function e9(){},
ea:function ea(a){this.a=a},
eb:function eb(a){this.a=a},
ec:function ec(){},
h1:function h1(a){this.a=a},
h5:function h5(){},
h2:function h2(){},
h3:function h3(){},
h4:function h4(){},
h_:function h_(a){this.a=a},
h0:function h0(a){this.a=a},
fY:function fY(){},
fZ:function fZ(){},
eo:function eo(a){this.a=a},
ew:function ew(a,b){this.a=a
this.b=b},
ex:function ex(a){this.a=a},
eu:function eu(){},
ev:function ev(){},
ep:function ep(){},
eq:function eq(){},
er:function er(){},
es:function es(){},
ey:function ey(){},
et:function et(a){this.a=a},
em:function em(a){this.a=a},
en:function en(){},
e3:function e3(a){this.a=a},
e4:function e4(){},
e6:function e6(){},
e7:function e7(){},
e5:function e5(){},
j(a){return B.b.L(a,$.bV(),new A.ef(),u.c)},
B(a,b){var t=a.gaS(0),s=b.gaS(0),r=a.a?a.a1(0):a,q=b.a?b.a1(0):b,p=$.kd()
return t*s*r.ac(0,p).ab(0,q).V(0,q.ac(0,p)).ah(0)},
bc(a){return J.jo(a,0,new A.eg(),u.S)},
mG(a,b,c,d,e){return A.e(d)-A.e(b)-A.e(a)-A.e(e)-A.e(c)},
mR(a,b){return A.e(b)*A.e(a)},
mO(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.d([a,100],t)
t=A.d([b],t)
t=A.B(A.j(s),A.j(t))}else t=null
return t},
kn(a,b,c,d){var t,s
A.e(c)
A.e(d)
A.e(a)
A.e(b)
if(c>0&&a>0&&b>0){t=u.t
s=A.d([10,d,d],t)
t=A.d([c,a,b],t)
t=A.B(A.j(s),A.j(t))}else t=null
return t},
mI(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.d([a,1000],t)
t=A.d([b],t)
t=A.B(A.j(s),A.j(t))}else t=null
return t},
mU(a,b){var t=B.a.u(A.e(b),A.e(a))+1
if(!(t>=0&&t<3))return A.f(B.l,t)
return B.l[t]},
ko(a,b,c,d,e,f,g,h,i){var t,s
A.e(b)
A.e(a)
A.e(f)
A.e(d)
A.e(e)
A.e(g)
A.e(c)
A.e(h)
t=u.t
s=A.B(A.j(A.d([b,1e5-c,a+f,A.e(i)],t)).a2(0,A.j(A.d([b,1e5,a,h],t))).a2(0,A.j(A.d([b,1e5,d,e],t))).a2(0,A.j(A.d([g,1e8],t))),A.dM(1e8))
return new A.cM(s>0?"keep":"sell",s)},
mF(a,b,c,d,e){var t,s,r,q,p,o=A.T(e),n=o.i("a(1)")
o=o.i("ax<1,a>")
t=A.bc(new A.ax(e,n.a(new A.eh()),o))
s=A.bc(new A.ax(e,n.a(new A.ei()),o))
o=A.bc(new A.ax(e,n.a(new A.ej()),o))
n=t>0
if(n){r=u.t
q=A.d([c,100],r)
r=A.d([t],r)
r=A.B(A.j(q),A.j(r))}else r=null
q=A.kn(a,c,d,t)
if(n){n=u.t
p=A.d([b,1000],n)
n=A.d([t],n)
n=A.B(A.j(p),A.j(n))}else n=null
return new A.cX([o,n,q,r,s,s-b,t])},
mQ(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.d([a,1000],t)
t=A.d([b],t)
t=A.B(A.j(s),A.j(t))}else t=null
return t},
mP(a,b,c,d){var t,s
A.e(d)
A.e(b)
A.e(c)
A.e(a)
if(a>0){t=u.t
s=A.d([d,b,c],t)
t=A.d([1000,a],t)
t=A.B(A.j(s),A.j(t))}else t=null
return t},
jr(a,b,c,d){var t,s
A.e(a)
A.e(b)
A.e(c)
A.e(d)
if(a>0){t=u.t
s=A.d([b+c+d],t)
t=A.d([a],t)
t=A.B(A.j(s),A.j(t))}else t=null
return t},
kr(a,b,c,d){var t,s
A.e(a)
A.e(c)
A.e(d)
A.e(b)
t=a>c?a-c:0
s=u.t
t=A.d([t,b,12],s)
s=A.d([d,365],s)
return A.B(A.j(t),A.j(s))},
mS(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.d([a,1000],t)
t=A.d([b],t)
t=A.B(A.j(s),A.j(t))}else t=null
return t},
km(a,b,c,d){A.e(b)
A.e(d)
A.e(a)
A.e(c)
if(d<=c)return 0
return b>d?B.a.V((d-c)*a+b-d-1,b-d):null},
mN(a,b,c,d){var t,s
A.e(b)
A.e(a)
A.e(d)
t=u.t
s=A.d([A.e(c)-a,d],t)
t=A.d([10],t)
return b+A.B(A.j(s),A.j(t))},
mH(a,b,c,d){var t,s
A.h(d)
A.e(a)
A.e(c)
A.e(b)
t=A.N(d,a)
s=A.N(d,c-b)
return new A.cS(A.N(d,c),s,t)},
kq(a,b,c,d){var t
A.h(a)
A.w(c)
A.h(d)
A.e(b)
t=B.a.p(A.u((c==null?d:c)+"T00:00:00Z").K(A.u(a+"T00:00:00Z")).a,864e8)
return new A.cO(t>b?t-b:0,t)},
js(a,b,c){var t
A.h(c)
A.e(a)
t=B.a.p(A.u(A.h(b)+"T00:00:00Z").K(A.u(c+"T00:00:00Z")).a,864e8)
return A.N(c,(t<=0?1:B.a.V(t+a-1,a))*a)},
mV(a,b){var t,s
A.h(b)
t=A.e(a)+720
s=A.N(b,B.a.p(t,1440))
return new A.cP(B.a.v(t,1440),s)},
mX(a,b){var t,s
A.e(a)
t=u.t
s=A.d([a,a,A.e(b),45359237],t)
t=A.d([491611920],t)
return A.B(A.j(s),A.j(t))},
kl(a,b,c){var t,s
A.e(b)
A.e(c)
A.e(a)
if(a>0){t=u.t
s=A.d([c-b],t)
t=A.d([a],t)
t=A.B(A.j(s),A.j(t))}else t=null
return t},
kp(a,b,c){A.e(c)
A.e(b)
A.e(a)
return A.N("1970-01-01",B.a.p(11*c+3,30)+354*c+30*b-B.a.p(b-1,2)+a+1948055-2440588)},
mL(a,b){var t
A.e(b)
A.e(a)
if(a>0)t=B.a.V(b>0?b:0,a)
else t=null
return t},
mE(a,b){var t=u.t,s=A.d([A.e(b),A.e(a)],t)
t=A.d([1000],t)
return A.B(A.j(s),A.j(t))},
mJ(a,b,c){var t,s,r,q
A.e(a)
A.e(b)
A.e(c)
t=b-a
s=a>0
if(s){r=u.t
q=A.d([t,1000],r)
r=A.d([a],r)
r=A.B(A.j(q),A.j(r))}else r=null
if(s&&c>0){s=u.t
q=A.d([t,365,100],s)
s=A.d([a,c],s)
s=A.B(A.j(q),A.j(s))}else s=null
return new A.cT(t,r,s)},
mW(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.bc(b)
if(e<=0||B.b.a9(b,new A.ek()))return null
t=a<0?-1:1
s=Math.abs(a)
r=A.dM(s)
q=A.dM(e)
p=u.t
o=A.d([],p)
n=A.d([],p)
for(m=b.length,l=q.c===0,k=q.a,j=0;j<b.length;b.length===m||(0,A.Q)(b),++j){i=r.ac(0,A.dM(b[j]))
if(l)A.V(B.m)
B.b.q(o,i.av(q).ah(0))
h=i.b4(q)
if(h.a)h=k?h.a2(0,q):h.ab(0,q)
B.b.q(n,h.ah(0))}m=A.d([],p)
for(g=0;g<b.length;++g)m.push(g)
B.b.M(m,new A.el(n))
f=s-A.bc(o)
for(g=0;g<f;++g){if(!(g<m.length))return A.f(m,g)
s=m[g]
if(!(s<o.length))return A.f(o,s)
B.b.l(o,s,o[s]+1)}s=A.d([],p)
for(p=o.length,j=0;j<o.length;o.length===p||(0,A.Q)(o),++j)s.push(o[j]*t)
return s},
jt(a,b){var t
A.h(b)
A.r(a)
if(a==null)t=new A.bN(null,null,!1)
else{t=A.N(b,a)
t=new A.bN(A.N(b,a+1),t,!0)}return t},
mT(a,b,c){A.h(c)
A.h(b)
A.r(a)
return a==null||B.d.u(c,A.N(b,a))<=0},
ks(a,b,c){var t,s,r,q=u.gU,p=A.a5(new A.bl(a,q),q.i("k.E")),o=p.length<7,n=A.bc(p)
q=p.length
if(q<3||n<=0)return new A.bO([null,null,o,"none"])
t=c*q-n
q=u.t
s=A.d([n],q)
r=A.d([p.length],q)
r=A.B(A.j(s),A.j(r))
s=A.d([t,1000],q)
q=A.d([n],q)
q=A.B(A.j(s),A.j(q))
if(Math.abs(t)*100>=n*b)s=t<0?"low":"high"
else s="none"
return new A.bO([r,q,o,s])},
mK(a,b,c,d,e){var t
A.e(a)
A.r(b)
A.r(c)
A.r(e)
A.r(d)
if(!(b!=null&&a>b))t=c!=null&&e!=null&&d!=null&&c*e*1e6<a*d*9290304
else t=!0
return t},
mZ(a,b,c,d){var t
A.e(c)
A.r(d)
A.e(b)
A.e(a)
t=!1
if(d!=null)if(c>=a)t=c>=(d<1?1:d)*b
return t},
N(a,b){return B.d.A(A.u(a+"T00:00:00Z").H(A.kx(b,0,0).a).G(),0,10)},
mD(a,b){A.h(b)
return B.a.p(A.u(A.h(a)+"T00:00:00Z").K(A.u(b+"T00:00:00Z")).a,864e8)},
mM(a){var t=(A.e(a)+21600)*1000
if(t<-864e13||t>864e13)A.V(A.a1(t,-864e13,864e13,"millisecondsSinceEpoch",null))
return B.d.A(new A.aL(t,0,!0).G(),0,10)},
mY(a,b){A.e(b)
A.e(a)
return b>a?b:a},
ef:function ef(){},
eg:function eg(){},
eh:function eh(){},
ei:function ei(){},
ej:function ej(){},
ek:function ek(){},
el:function el(a){this.a=a},
ky(a){var t
switch(a){case"cracked":t=$.b?"\u09ab\u09be\u099f\u09be":"Cracked"
break
case"small":t=$.b?"\u099b\u09cb\u099f":"Small"
break
case"dirty":t=$.b?"\u09a8\u09cb\u0982\u09b0\u09be":"Dirty"
break
default:t=$.b?"\u09ad\u09be\u09b2\u09cb":"Good"
break}return t},
ju(a){return J.U(u.j.a(a.h(0,"days")),u.P)},
jv(a,b){var t=A.r(a.h(0,b))
return t==null?0:t},
nf(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="eggs",g=A.kg(a,b),f=A.r(u.P.a(a.h(0,"figures")).h(0,"lay_hens"))
if(f==null)f=0
t=A.d([],u.X)
for(s=A.ju(a),r=s.$ti,s=new A.q(s,s.gj(0),r.i("q<i.E>")),r=r.i("i.E"),q=u.N,p=u.z,o=f>0,n=u.t;s.k();){m=s.d
if(m==null)m=r.a(m)
l=A.r(m.h(0,h))
if((l==null?0:l)>0){l=m.h(0,"on")
k=m.h(0,h)
j=A.r(m.h(0,h))
if(j==null)j=0
i=g.h(0,m.h(0,"on"))
if(i==null)i=0
if(i>0){j=A.d([j,1000],n)
i=A.d([i],n)
i=A.B(A.j(j),A.j(i))
j=i}else j=null
m=A.r(m.h(0,h))
if(m==null)m=0
if(o){m=A.d([m,1000],n)
i=A.d([f],n)
i=A.B(A.j(m),A.j(i))
m=i}else m=null
t.push(A.v(["on",l,"eggs",k,"alive_x10",j,"start_x10",m],q,p))}}return t},
ng(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.S
j=A.R(j,j)
t=b==null?null:b.h(0,"days")
s=u.g
s.a(t)
if(t==null)t=B.e
t=J.U(t,u.f)
r=t.$ti
t=new A.q(t,t.gj(0),r.i("q<i.E>"))
r=r.i("i.E")
while(t.k()){q=t.d
if(q==null)q=r.a(q)
if(q.h(0,"lay_x10")!=null)j.l(0,B.a.p(A.e(q.h(0,"day")),7),A.e(q.h(0,"lay_x10")))}t=A.d([],u.X)
s=s.a(a.h(0,"lay_weeks"))
if(s==null)s=B.e
s=J.U(s,u.P)
r=s.$ti
s=new A.q(s,s.gj(0),r.i("q<i.E>"))
q=u.N
p=u.z
r=r.i("i.E")
o=u.t
while(s.k()){n=s.d
if(n==null)n=r.a(n)
m=n.h(0,"week")
l=A.e(n.h(0,"eggs"))
k=A.e(n.h(0,"hen_days"))
if(k>0){l=A.d([l,1000],o)
k=A.d([k],o)
k=A.B(A.j(l),A.j(k))
l=k}else l=null
t.push(A.v(["week",m,"x10",l,"standard_x10",j.h(0,n.h(0,"week"))],q,p))}return t},
na(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="feed_p",g=u.P.a(a.h(0,"figures")),f=u.f,e=f.b(a.h(0,"plan"))?f.a(a.h(0,"plan")):B.f,d=A.w(g.h(0,"lay_from"))
if(d==null||g.h(0,"cost_p")==null)return null
t=A.N(b,-29)
s=B.d.u(d,t)>0?d:t
f=A.ju(a)
r=f.$ti
q=r.i("C<i.E>")
p=A.a5(new A.C(f,r.i("z(i.E)").a(new A.eC(s)),q),q.i("k.E"))
f=new A.eD(p)
o=f.$1("eggs")
n=B.a.p(A.u(b+"T00:00:00Z").K(A.u(s+"T00:00:00Z")).a,864e8)+1
m=A.r(e.h(0,"lay_months"))
l=A.r(g.h(0,"rear_p"))
if(l==null)l=0
if(m==null)k=null
else{r=A.r(e.h(0,"end_p"))
k=A.kr(l,n,r==null?0:r,m)}r=f.$1(h)
q=f.$1("other_p")
j=f.$1(h)
i=f.$1("other_p")
return A.v(["days",n,"eggs",o,"feed_p",r,"other_p",q,"rear_p",k,"rear_all_p",l,"each_p",A.jr(o,j,i,k==null?0:k),"feed_each_p",A.jr(o,f.$1(h),0,0)],u.N,u.z)},
ne(a){var t,s,r,q,p,o,n,m,l,k,j=u.P,i=j.a(a.h(0,"figures")).h(0,"egg_store"),h=A.d([],u.X),g=u.f
if(!g.b(i))return h
for(t=u.j,s=u.N,r=u.z,q=0;q<4;++q){p=B.w[q]
o=A.r(i.h(0,p))
if(o==null)o=0
for(n=J.U(t.a(a.h(0,"days")),j),m=n.$ti.i("aU<i.E>"),n=new A.aU(n,m),n=new A.q(n,n.gj(0),m.i("q<Y.E>")),m=m.i("Y.E");n.k();){l=n.d
if(l==null)l=m.a(l)
if(o<=0)break
k=A.r((g.b(l.h(0,"grades"))?g.a(l.h(0,"grades")):B.f).h(0,p))
if(k==null)k=0
if(k<=0)continue
l=l.h(0,"on")
B.b.q(h,A.v(["grade",p,"on",l,"n",k<o?k:o],s,r))
o-=k}if(o>0)B.b.q(h,A.v(["grade",p,"on",null,"n",o],s,r))}B.b.M(h,new A.eL())
return h},
nb(a,b,c){var t,s,r,q,p,o,n
if(c==null||c<1)return null
t=new A.eF(b,a)
s=t.$3$times(0,"eggs",100)
r=t.$3$times(28,"eggs",100)
q=t.$2(0,"feed_p")
if(s==null||q==null)return null
t=u.t
p=A.d([q,100],t)
o=A.d([c],t)
n=A.B(A.j(p),A.j(o))
o=A.d([s,c],t)
t=A.d([100],t)
t=A.B(A.j(o),A.j(t))
o=r==null
if(o&&s>n)p=null
else p=A.km(28,o?s:r,n,s)
return A.v(["eggs_x100",s,"need_x100",n,"feed_p",q,"income_p",t,"known",!o,"days",p],u.N,u.z)},
nc(a,b){var t,s,r=A.r(a.h(0,"days"))
if(r===0)return $.b?"\u098f\u0996\u09a8\u0987 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09b8\u09ae\u09be\u09a8 \u09ac\u09be \u09a8\u09bf\u099a\u09c7\u0964 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09a5\u09be \u09ad\u09be\u09ac\u09be\u09b0 \u09b8\u09ae\u09af\u09bc\u0964":"The eggs already bring no more than the feed costs. Time to think of selling the hens."
if(r==null){if(a.h(0,"known")===!0)t=$.b?"\u09a1\u09bf\u09ae \u0995\u09ae\u099b\u09c7 \u09a8\u09be, \u0986\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u098f\u0996\u09a8 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09be\u09b0\u09a3 \u09a8\u09c7\u0987\u0964":"The laying is not falling and pays the feed. No reason to sell the hens now."
else t=$.b?"\u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09a5\u09be\u0995\u09ac\u09c7 \u09a4\u09be \u09ac\u09b2\u09a4\u09c7 \u0986\u09b0\u0993 \u099a\u09be\u09b0 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09be\u0997\u09ac\u09c7\u0964":"The eggs pay the feed. For how long can be said after four more weeks."
return t}if(r>365)t=$.b?"\u098f\u0995 \u09ac\u099b\u09b0\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7 \u09a8\u09be\u0964":"It stays above the cost of feed for more than a year."
else{t="\u098f\u09ad\u09be\u09ac\u09c7 \u0995\u09ae\u09b2\u09c7 "+A.a0(A.N(b,r))+"-\u098f\u09b0 \u09a6\u09bf\u0995\u09c7 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7\u0964"
s="Falling like this, the eggs stop paying the feed around "+A.a0(A.N(b,r))+"."
t=$.b?t:s}return t},
nd(a,b){var t,s,r,q,p,o="placed_on",n=null,m=a.h(0,"plan"),l=A.h(a.h(0,o)),k=B.a.p(A.u(b+"T00:00:00Z").K(A.u(l+"T00:00:00Z")).a,864e8)
l=u.f
if(l.b(m)){t=u.g.a(m.h(0,"light"))
if(t==null)t=B.e}else t=B.e
t=A.a5(J.U(t,l),l)
B.b.M(t,new A.eI())
if(t.length===0)return n
s=A.T(t)
r=s.i("z(1)")
s=s.i("C<1>")
q=A.fv(new A.C(t,r.a(new A.eJ(k)),s),l)
p=A.aP(new A.C(t,r.a(new A.eK(k)),s),l)
l=q==null?n:q.h(0,"min")
t=p==null
s=t?n:p.h(0,"min")
return A.v(["now_min",l,"next_min",s,"next_on",t?n:A.N(A.h(a.h(0,o)),A.e(p.h(0,"day")))],u.N,u.z)},
jw(a){var t,s,r=B.a.v(a,60)
if(r===0){r=B.a.p(a,60)
t=A.x(A.y(r),null)+" \u0998\u09a3\u09cd\u099f\u09be"
r=""+r+" hours"
if($.b)r=t}else{t=B.a.p(a,60)
s=A.x(A.y(t),null)+" \u0998\u09a3\u09cd\u099f\u09be "+A.x(A.y(r),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
r=""+t+" h "+r+" min"
if($.b)r=s}return r},
kA(a){var t
switch(a){case"hen":t=$.b?"\u09ae\u09c1\u09b0\u0997\u09bf":"Hen"
break
case"duck":t=$.b?"\u09b9\u09be\u0981\u09b8":"Duck"
break
case"quail":t=$.b?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break
default:t=$.b?"\u0985\u09a8\u09cd\u09af \u09aa\u09be\u0996\u09bf":"Other birds"
break}return t},
eC:function eC(a){this.a=a},
eD:function eD(a){this.a=a},
eE:function eE(a){this.a=a},
eL:function eL(){},
eF:function eF(a,b){this.a=a
this.b=b},
eG:function eG(a,b,c){this.a=a
this.b=b
this.c=c},
eH:function eH(a){this.a=a},
eI:function eI(){},
eJ:function eJ(a){this.a=a},
eK:function eK(a){this.a=a},
q2(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="weight_g",f=A.h(a.h(0,"placed_on")),e=u.P,d=J.U(u.j.a(a.h(0,"days")),e),c=A.d([],u.dA)
for(t=d.$ti,s=new A.q(d,d.gj(0),t.i("q<i.E>")),t=t.i("i.E"),r=f+"T00:00:00Z";s.k();){q=s.d
if(q==null)q=t.a(q)
if(q.h(0,g)!=null){p=A.u(A.h(q.h(0,"on"))+"T00:00:00Z")
o=A.u(r)
c.push(new A.cN(B.a.p(p.b-o.b+1000*(p.a-o.a),864e8),A.e(q.h(0,g))))}}if(c.length===0)return B.dy
n=e.a(a.h(0,"figures"))
m=A.e(n.h(0,"placed"))
l=!1
if(J.m(a.h(0,"counted_from"),f)){e=A.r(n.h(0,"sold"))
if((e==null?0:e)===0){e=A.r(n.h(0,"moved"))
e=(e==null?0:e)===0&&A.e(n.h(0,"age_days"))<=60
l=e}}k=new A.jb(d,f)
e=A.d([],u.k)
for(j=0;j<c.length;j=h){i=c[j].a
h=j+1
for(;;){t=c.length
if(j===t-1){if(!(j<t))return A.f(c,j)
t=c[j].a+1}else{if(!(h<t))return A.f(c,h)
t=c[h].a}if(!(i<t))break
e.push(new A.ja(c,j,i,l,k,m).$0());++i}}return e},
jb:function jb(a,b){this.a=a
this.b=b},
jc:function jc(a,b){this.a=a
this.b=b},
jd:function jd(a){this.a=a},
ja:function ja(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
jC(a,b){var t,s,r,q,p,o,n=null,m=b==="cow",l=a.h(0,"species")
if(m)t=a
else{s=u.f
t=s.b(l)&&s.b(l.h(0,b))?s.a(l.h(0,b)):B.f}s=A.r(t.h(0,"cycle_days"))
if(s==null)s=m?21:n
r=A.r(t.h(0,"gestation_days"))
if(r==null)r=m?283:n
q=A.r(t.h(0,"dry_days"))
if(q==null)q=m?60:n
p=A.r(t.h(0,"check_days"))
if(p==null)p=m?35:n
o=A.r(t.h(0,"wait_days"))
if(o==null)o=m?45:0
return new A.cV([p,s,q,r,o])},
a3(a){var t
u.g.a(a)
t=a==null?B.e:a
return J.U(t,u.P)},
jz(a){var t=u.Y.a(a.h(0,"farm")),s=t==null?null:t.h(0,"settings")
A:{if(u.f.b(s)){t=s
break A}t=B.f
break A}return t},
bC(a,b,c){var t,s
if(c==null)t=null
else{t=A.a3(a.h(0,b))
s=t.$ti
s=A.aP(new A.C(t,s.i("z(i.E)").a(new A.eU(c)),s.i("C<i.E>")),u.P)
t=s}return t},
jy(a,b){var t,s,r,q=A.d([],u.X)
for(t=A.a3(a.h(0,"events")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
if(J.m(r.h(0,"kind"),b))q.push(r)}return q},
eX(a,b){var t=A.bC(a,"animals",b)
return t==null?A.bC(a,"gone",b):t},
fh(a,b){var t,s,r,q=A.d([],u.X)
for(t=A.a3(a.h(0,"services")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
if(J.m(r.h(0,"animal_id"),b))q.push(r)}return q},
ff(a,b){var t=A.fh(a,b),s=A.T(t)
return A.fv(new A.C(t,s.i("z(1)").a(new A.fg()),s.i("C<1>")),u.P)},
kK(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="served_on",a1=864e8,a2=A.h(a8.h(0,"today")),a3=A.jz(a8),a4=A.w(a9.h(0,"species")),a5=A.jC(a3,a4==null?"cow":a4),a6=A.ff(a8,A.h(a9.h(0,"id"))),a7=A.w(a9.h(0,"calved_on"))
a3=a6==null
t=A.w(a3?a:a6.h(0,a0))
s=J.m(a3?a:a6.h(0,"state"),"pregnant")
a4=a5.a
r=a4[3]
q=r==null
p=q?a:365-r
o=t==null
n=!o
m=!n||q?a:A.N(t,r)
r=a7==null
q=!r
l=!q||p==null?a:A.kq(a7,p,t,a2)
k=A.d([],u.s)
for(j=A.jy(a9,"heat"),i=j.length,h=0;h<j.length;j.length===i||(0,A.Q)(j),++h)k.push(A.h(j[h].h(0,"on")))
for(j=A.fh(a8,A.h(a9.h(0,"id"))),i=j.length,h=0;h<j.length;j.length===i||(0,A.Q)(j),++h)k.push(A.h(j[h].h(0,a0)))
j=k.length
g=""
h=0
for(;h<j;++h){f=k[h]
if(f===g)i=0
else i=f<g?-1:1
if(i>0)g=f}r=r?a:B.a.p(A.u(a2+"T00:00:00Z").K(A.u(a7+"T00:00:00Z")).a,a1)
q=!q||o?a:B.a.p(A.u(t+"T00:00:00Z").K(A.u(a7+"T00:00:00Z")).a,a1)
o=a3?a:a6.h(0,"id")
k=a3?a:a6.h(0,"state")
j=m==null
i=j?a:B.a.p(A.u(m+"T00:00:00Z").K(A.u(a2+"T00:00:00Z")).a,a1)
if(j||a4[2]==null)j=a
else{j=a4[2]
j.toString
j=A.N(m,-j)}if(!n||a4[1]==null)e=a
else{e=a4[1]
e.toString
e=A.N(t,e)}if(!n||a4[0]==null)n=a
else{n=a4[0]
n.toString
n=A.N(t,n)}if(a3&&g!==""&&a4[1]!=null){a3=a4[1]
a3.toString
a3=A.js(a3,a2,g)}else a3=a
d=g===""?a:g
c=l==null
b=c?a:l.b
c=c?a:l.a
return A.v(["since",r,"served_on",t,"served_day",q,"service_id",o,"service_state",k,"pregnant",s,"calving_on",m,"days_left",i,"dry_on",j,"return_on",e,"check_on",n,"heat_on",a3,"last_heat",d,"open",b,"lost",c,"goal",p,"wait",a4[4],"gestation",a4[3],"dry",a4[2],"cycle",a4[1]],u.N,u.z)},
nv(a,b){var t,s="state",r=J.m(b.h(0,"sex"),"f")?A.ff(a,A.h(b.h(0,"id"))):null,q=r==null?null:r.h(0,s)
A:{if("pregnant"===q){t=J.m(b.h(0,s),"dry")?"dry":"pregnant"
break A}if("waiting"===q||"unknown"===q){t="served"
break A}t=A.h(b.h(0,s))
break A}return t},
jB(a,b){var t,s,r,q,p,o,n,m,l=A.h(a.h(0,"today")),k=u.S,j=A.R(u.N,k)
for(t=A.a3(a.h(0,"milk")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),r=u.f,s=s.i("i.E");t.k();){q=t.d
if(q==null)q=s.a(q)
p=r.b(q.h(0,"cows"))?A.r(r.a(q.h(0,"cows")).h(0,b)):null
if(p!=null){o=A.h(q.h(0,"on"))
if(o===l)o=0
else o=o<l?-1:1
o=o<0}else o=!1
if(o){o=A.h(q.h(0,"on"))
q=j.h(0,q.h(0,"on"))
j.l(0,o,(q==null?0:q)+p)}}t=j.$ti.i("aR<1>")
n=A.a5(new A.aR(j,t),t.i("k.E"))
B.b.bl(n)
t=A.T(n).i("aU<1>")
m=A.dG(new A.aU(n,t),0,A.lS(7,"count",k),t.i("Y.E")).aQ(0)
if(m.length===0)k=null
else{t=u.t
k=A.d([B.b.L(m,0,new A.fb(j),k)],t)
t=A.d([m.length],t)
t=A.B(A.j(k),A.j(t))
k=t}return k},
kH(a,b){var t,s,r,q="pregnant",p=A.w(b.h(0,"group")),o=A.h(b.h(0,"state"))
if(p!=null)return p
if(b.h(0,"lot")==null)t=J.m(b.h(0,"sex"),"m")&&o!=="calf"
else t=!0
if(t)return"fattening"
if(o==="calf"||o==="dry")return o
if(o==="milking"){s=A.r(A.jz(a).h(0,"high_ml"))
r=A.jB(a,A.h(b.h(0,"id")))
if(s==null||r==null)t="milk"
else t=r>=s?"high":"low"
return t}t=A.ff(a,A.h(b.h(0,"id")))
if(J.m(t==null?null:t.h(0,"state"),q))t=q
else t=o==="heifer"?"heifer":"open"
return t},
nm(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=u.N,g=A.R(h,u.D)
for(t=A.a3(a.h(0,"animals")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
J.e1(g.a_(A.kH(a,r),new A.eY()),r)}t=A.d([],u.X)
for(s=u.j,r=u.S,q=u.z,p=0;p<9;++p){o=B.dm[p]
n=g.h(0,o)
if(s.b(n)){m=A.dg(o)
l=A.kD(o)
k=[]
for(j=J.aB(n),i=j.gt(n);i.k();)k.push(i.gn().h(0,"id"))
t.push(A.v(["group",o,"name",m,"icon",l,"animals",k,"ml",j.L(n,0,new A.eZ(o,a),r)],h,q))}}return t},
no(a){var t,s,r,q,p,o,n,m,l,k,j="lost",i=A.kI(a),h=A.d([],u.X)
for(t=A.a3(a.h(0,"animals")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E"),r=u.N,q=u.z,p=i==null;t.k();){o=t.d
if(o==null)o=s.a(o)
if(J.m(o.h(0,"sex"),"f")&&!B.fn.C(0,o.h(0,"state"))){n=A.kK(a,o)
m=A.r(n.h(0,j))
m=(m==null?0:m)>0&&!J.m(n.h(0,"pregnant"),!0)
if(m){m=o.h(0,"id")
o=A.b7(o)
l=n.h(0,"open")
k=n.h(0,j)
h.push(A.v(["id",m,"name",o,"open",l,"lost",k,"loss_p",p?null:A.e(n.h(0,j))*A.e(i.h(0,"p"))],r,q))}}}B.b.M(h,new A.f0())
return h},
kI(a){var t,s,r,q,p,o,n,m,l=A.r(A.jz(a).h(0,"open_day_p"))
if(l!=null)return A.v(["p",l,"own",!0],u.N,u.z)
for(t=A.a3(a.h(0,"animals")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E"),r=u.f,q=0,p=0;t.k();){o=t.d
if(o==null)o=s.a(o)
n=o.h(0,"month")
m=!1
if(J.m(o.h(0,"state"),"milking"))if(r.b(n)){o=A.r(n.h(0,"feed_p"))
if((o==null?0:o)>0){o=A.r(n.h(0,"days"))
o=(o==null?0:o)>0}else o=m}else o=m
else o=m
if(o){q+=A.e(n.h(0,"feed_p"))
p+=A.e(n.h(0,"days"))}}if(p===0)t=null
else{t=u.t
s=A.d([q],t)
t=A.d([p],t)
t=A.v(["p",A.B(A.j(s),A.j(t)),"own",!1],u.N,u.z)}return t},
nt(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.X,f=A.d([],g)
for(t=A.a3(a.h(0,"animals")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E"),r=u.N,q=u.z;t.k();){p=t.d
if(p==null)p=s.a(p)
if(J.m(p.h(0,"sex"),"f")){o=A.d([],g)
for(n=A.fh(a,A.h(p.h(0,"id"))),m=n.length,l=0;l<n.length;n.length===m||(0,A.Q)(n),++l){k=n[l]
if(J.m(k.h(0,"state"),"returned")){j=A.h(k.h(0,"served_on"))
i=A.w(p.h(0,"calved_on"))
if(i==null)i=""
if(j===i)j=0
else j=j<i?-1:1
j=j>=0}else j=!1
if(j)o.push(k)}h=o.length
o=!1
if(h>=3){o=A.ff(a,A.h(p.h(0,"id")))
o=!J.m(o==null?null:o.h(0,"state"),"pregnant")}if(o)f.push(A.v(["id",p.h(0,"id"),"name",A.b7(p),"times",h],r,q))}}return f},
kJ(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="technician_id",f="took",e="not",d=u.N,c=A.R(d,u.P)
for(t=A.a3(a.h(0,"services")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),r=b==="technician",s=s.i("i.E");t.k();){q=t.d
if(q==null)q=s.a(q)
p={}
p.a=null
if(r){o=A.w(q.h(0,g))
n=A.bC(a,"parties",q.h(0,g))
m=new A.A(o,A.w(n==null?null:n.h(0,"name")))}else{l=q.h(0,"sire_id")
A:{if(typeof l=="string"){o=A.bC(a,"animals",l)
if((o==null?A.bC(a,"gone",l):o)==null)o=null
else{o=A.bC(a,"animals",l)
if(o==null)o=A.bC(a,"gone",l)
o.toString
o=A.b7(o)}o=new A.A(l,o)
break A}o=new A.A(A.aD(A.w(q.h(0,"sire"))),A.w(q.h(0,"sire")))
break A}m=o}k=m.a
p.a=m.b
if(k==null||k==="")continue
j=c.a_(k,new A.fd(p))
j.l(0,"served",A.e(j.h(0,"served"))+1)
if(B.F.C(0,q.h(0,"state")))j.l(0,f,A.e(j.h(0,f))+1)
if(J.m(q.h(0,"state"),"returned"))j.l(0,e,A.e(j.h(0,e))+1)}t=A.d([],u.X)
for(s=new A.bi(c,c.r,c.e,c.$ti.i("bi<2>")),r=u.z,q=u.t;s.k();){o=s.d
n=A.cf(d,r)
n.J(0,o)
i=A.e(o.h(0,f))
h=A.e(o.h(0,f))+A.e(o.h(0,e))
if(h>0){i=A.d([i,1000],q)
h=A.d([h],q)
h=A.B(A.j(i),A.j(h))
i=h}else i=null
n.l(0,"x10",i)
n.l(0,"few",A.e(o.h(0,f))+A.e(o.h(0,e))<10)
t.push(n)}B.b.M(t,new A.fe())
return t},
aD(a){var t,s
if(a==null)t=null
else{t=A.jm(a.toLowerCase(),A.aT("[\u09e6-\u09ef]"),u.A.a(u.L.a(new A.eV())),null)
s=A.aT("[\\s\\-_/.]")
t=A.lY(t,s,"")}return t},
nn(a,b,c,d){var t,s,r,q,p,o="mother_id",n="father",m=A.eX(a,d),l=A.aD(c),k=A.eX(a,b.h(0,o)),j=A.kW(u.N)
if(l!=null)j.q(0,l)
t=m!=null
if(t){s=A.d([],u.s)
r=A.aD(A.w(m.h(0,"name")))
if(r!=null)s.push(r)
r=A.aD(A.w(m.h(0,"tag")))
if(r!=null)s.push(r)
j.J(0,s)}j.cb(0,"")
if(j.C(0,A.aD(A.w(b.h(0,n)))))return n
if(t){if(J.m(m.h(0,o),b.h(0,"id")))return"son"
q=m.h(0,o)!=null&&J.m(m.h(0,o),b.h(0,o))
p=A.aD(A.w(m.h(0,n)))
if(!q)t=p!=null&&p!==""&&p===A.aD(A.w(b.h(0,n)))
else t=!0
if(t)return"brother"}return j.C(0,A.aD(A.w(k==null?null:k.h(0,n))))?"grandfather":null},
jA(b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3="on",a4=null,a5=864e8,a6="g",a7="gain_p",a8=u.N,a9=A.R(a8,u.P)
for(t=A.jy(b1,"weight"),s=t.length,r=0;r<t.length;t.length===s||(0,A.Q)(t),++r){q=t[r]
a9.l(0,A.h(q.h(0,a3)),q)}t=a9.$ti.i("aw<2>")
p=A.a5(new A.aw(a9,t),t.i("k.E"))
if(p.length===0)return A.v(["last_g",null],a8,u.z)
o=B.b.gam(p)
n=B.b.gF(p)
m=A.h(b0.h(0,"today"))
l=A.r(b1.h(0,"target_g"))
k=new A.f_(o)
a9=p.length
j=a9<2?a4:k.$1(p[a9-2])
i=p.length<2?a4:k.$1(n)
h=A.w(b1.h(0,"target_on"))
a9=h==null
g=a9?a4:B.a.p(A.u(h+"T00:00:00Z").K(A.u(m+"T00:00:00Z")).a,a5)
f=l==null?a4:l-A.e(o.h(0,a6))
if(a9)e=a4
else{a9=A.h(o.h(0,a3))
e=B.a.p(A.u(h+"T00:00:00Z").K(A.u(a9+"T00:00:00Z")).a,a5)}d=A.e(o.h(0,a6))-A.e(n.h(0,a6))
a9=o.h(0,a6)
t=o.h(0,a3)
s=J.m(o.h(0,"guess"),!0)
c=A.d([],u.gP)
for(b=p.length,r=0;a=p.length,r<a;p.length===b||(0,A.Q)(p),++r){q=p[r]
c.push([q.h(0,a3),q.h(0,a6),J.m(q.h(0,"guess"),!0)])}b=j!=null
if(b)if(!(j<=0))a=a>2&&i!=null&&j*2<i
else a=!0
else a=!1
a0=d>0
a1=a4
if(a0&&A.ac(b1.h(0,a7))&&!J.m(b1.h(0,a7),0)){a2=A.e(b1.h(0,a7))
if(a0){a0=u.t
a2=A.d([a2,1000],a0)
a0=A.d([d],a0)
a0=A.B(A.j(a2),A.j(a0))}else a0=a1}else a0=a1
if(f!=null&&f>0&&e!=null&&e>0){a1=u.t
a2=A.d([f],a1)
a1=A.d([e],a1)
a1=A.B(A.j(a2),A.j(a1))}else a1=a4
return A.v(["last_g",a9,"last_on",t,"guess",s,"weights",c,"gain_g",j,"gain_all_g",i,"stalled",a,"kg_cost_p",a0,"target_g",l,"target_on",h,"days_left",g,"more_g",f,"need_g",a1,"expect_g",!b||e==null||e<0?a4:A.e(o.h(0,a6))+j*e],a8,u.z)},
nq(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="target_on",e=u.N,d=A.R(e,u.D)
for(t=A.a3(a.h(0,"animals")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
if(typeof r.h(0,"lot")=="string")J.e1(d.a_(A.h(r.h(0,"lot")),new A.f4()),r)}t=u.X
s=A.d([],t)
for(r=new A.a4(d,d.$ti.i("a4<1,2>")).gt(0),q=u.z;r.k();){p=r.d
o=p.a
n=p.b
m=J.aB(n)
l=J.G(m.gF(n),f)
k=J.G(m.gF(n),"target_g")
j=A.jA(a,m.gF(n)).h(0,"days_left")
if(j==null){i=J.G(m.gF(n),f)
A:{if(typeof i=="string"){j=A.h(a.h(0,"today"))
h=A.u(i+"T00:00:00Z")
j=A.u(j+"T00:00:00Z")
j=B.a.p(h.b-j.b+1000*(h.a-j.a),864e8)
break A}j=null
break A}}h=A.d([],t)
for(n=m.gt(n);n.k();){m=n.gn()
g=A.R(e,q)
g.l(0,"id",m.h(0,"id"))
g.l(0,"name",A.b7(m))
g.J(0,A.jA(a,m))
h.push(g)}s.push(A.v(["lot",o,"target_on",l,"target_g",k,"days_left",j,"animals",h],e,q))}B.b.M(s,new A.f5())
return s},
nx(a,b){var t,s,r,q,p,o,n,m="milked",l=A.N(A.h(a.h(0,"today")),-b+1),k=A.d([],u.X)
for(t=A.a3(a.h(0,"milk_days")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
q=A.h(r.h(0,"on"))
if(q===l)q=0
else q=q<l?-1:1
if(q>=0)k.push(r)}p=new A.fl(k)
k=u.N
t=A.R(k,u.S)
for(o=0;o<5;++o){n=B.ba[o]
t.l(0,n,p.$1(n))}k=A.dq(t,k,u.z)
k.l(0,m,p.$1(m))
s=p.$1(m)
r=t.$ti.i("aw<2>")
t=A.a5(new A.aw(t,r),r.i("k.E"))
k.l(0,"unexplained",s-A.bc(t))
k.l(0,"tank",a.h(0,"tank_ml"))
return k},
ns(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="feed_p",b="ml",a=A.r(a1.h(0,"milk_price_p")),a0=A.d([],u.X)
for(t=A.a3(a1.h(0,"animals")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),r=u.f,s=s.i("i.E"),q=u.N,p=u.z,o=u.t,n=a==null;t.k();){m=t.d
if(m==null)m=s.a(m)
l=m.h(0,"month")
k=!1
if(r.b(l)){if(l.h(0,c)!=null){k=A.r(l.h(0,b))
k=(k==null?0:k)>0||J.m(m.h(0,"state"),"milking")}j=l}else j=null
if(k){k=m.h(0,"id")
m=A.b7(m)
i=j.h(0,b)
h=j.h(0,c)
g=j.h(0,"other_p")
if(n)f=null
else{f=A.d([A.e(j.h(0,b)),a],o)
e=A.d([1000],o)
e=A.B(A.j(f),A.j(e))
f=e}if(n)e=null
else{e=A.d([A.e(j.h(0,b)),a],o)
d=A.d([1000],o)
d=A.B(A.j(e),A.j(d))-A.e(j.h(0,c))-A.e(j.h(0,"other_p"))
e=d}a0.push(A.v(["id",k,"name",m,"ml",i,"feed_p",h,"other_p",g,"milk_p",f,"profit_p",e],q,p))}}B.b.M(a0,new A.fc())
return a0},
nw(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a="fat_x100",a0=u.N,a1=A.R(a0,u.bZ)
for(t=A.a3(a2.h(0,"milk_tests")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
a1.a_(A.h(r.h(0,"work_date")),new A.fi()).a_(A.h(r.h(0,"source")),new A.fj(r))}t=A.d([],u.X)
for(s=new A.a4(a1,a1.$ti.i("a4<1,2>")).gt(0),r=u.z,q=u.P,p=u.g;s.k();){o=s.d
n=o.a
m=o.b
l=m.h(0,"own")
k=m.h(0,"centre")
j=p.a(a2.h(0,"milk_days"))
j=J.U(j==null?B.e:j,q)
i=j.$ti
i=A.aP(new A.C(j,i.i("z(i.E)").a(new A.fk(o)),i.i("C<i.E>")),q)
j=i==null?b:J.G(i,"sold")
i=m.h(0,"own")
h=i==null?b:i.h(0,a)
m=m.h(0,"centre")
g=m==null?b:m.h(0,a)
A:{f=A.ac(h)
m=!1
if(f){m=A.ac(g)
e=h
d=g}else{e=b
d=e}if(m){c=A.e(f?d:g)
if(typeof e!=="number")return A.ap(e)
m=c-e
break A}m=b
break A}t.push(A.v(["on",n,"own",l,"centre",k,"sold_ml",j,"fat_gap_x100",m],a0,r))}return t},
np(a,b){var t,s,r,q,p,o,n,m,l="farm/calf",k=A.h(b.h(0,"id")),j=u.X,i=A.d([],j),h=new A.f1(i),g=A.eX(a,b.h(0,"mother_id")),f=A.w(b.h(0,"born_on")),e=$.b?"\u099c\u09a8\u09cd\u09ae":"Born"
if(g==null)t=null
else{t="\u09ae\u09be "+A.b7(g)
s="Mother "+A.b7(g)
t=$.b?t:s}h.$4(f,l,e,t)
for(f=A.fh(a,k),e=f.length,t=u.s,r=0;r<f.length;f.length===e||(0,A.Q)(f),++r){q=f[r]
s=A.h(q.h(0,"served_on"))
p=$.b?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
o=A.d([],t)
n=A.w(q.h(0,"sire"))
if(n!=null)o.push(n)
o.push(A.kF(A.h(q.h(0,"state"))))
h.$4(s,"farm/semen-straw",p,B.b.O(o,", "))}if(!B.b.a9(A.jy(b,"calve"),new A.f2(b))){f=A.w(b.h(0,"calved_on"))
h.$3(f,l,$.b?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved")}for(f=A.a3(b.h(0,"events")),e=f.$ti,f=new A.q(f,f.gj(0),e.i("q<i.E>")),e=e.i("i.E");f.k();){t=f.d
if(t==null)t=e.a(t)
m=A.kC(t)
h.$4(A.h(t.h(0,"on")),m.a,m.b,m.c)}for(f=A.a3(a.h(0,"holds")),e=f.$ti,f=new A.q(f,f.gj(0),e.i("q<i.E>")),e=e.i("i.E");f.k();){t=f.d
if(t==null)t=e.a(t)
if(J.m(t.h(0,"animal_id"),k)){s=A.h(t.h(0,"starts_on"))
p=$.b?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
h.$4(s,"farm/syringe",p,A.w(t.h(0,"medicine")))}}j=A.d([],j)
f=A.d([],u.aV)
for(e=A.kN(i,0,u.P),t=J.a2(e.a),s=e.b,e=new A.aO(t,s,A.E(e).i("aO<1>"));e.k();){p=e.c
p=p>=0?new A.A(s+p,t.gn()):A.V(A.aa())
f.push(new A.A(p.a,p.b))}B.b.M(f,new A.f3())
e=f.length
r=0
for(;r<f.length;f.length===e||(0,A.Q)(f),++r)j.push(f[r].b)
return j},
nu(a){var t,s,r,q,p,o,n,m,l=(B.a.bU(a,100,500)-100)/400,k=A.d([],u.cZ)
for(t=A.kN(B.d7,0,u.a6),s=J.a2(t.a),r=t.b,t=new A.aO(s,r,A.E(t).i("aO<1>"));t.k();){q=t.c
q=q>=0?new A.A(r+q,s.gn()):A.V(A.aa())
p=q.a
o=q.b
q=o.a
if(!(p>=0&&p<9))return A.f(B.x,p)
n=B.x[p]
m=o.b
k.push(new A.cQ(q+(n.a-q)*l,m+(n.b-m)*l))}return k},
nr(a){var t,s,r,q,p,o,n=A.d([],u.X)
for(t=A.a3(a.h(0,"animals")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E"),r=u.P,q=u.g;t.k();){p=t.d
if(p==null)p=s.a(p)
o=!1
if(J.m(p.h(0,"sex"),"m"))if(!J.m(p.h(0,"state"),"calf"))if(p.h(0,"lot")!=null){o=q.a(a.h(0,"services"))
o=J.U(o==null?B.e:o,r)
o=o.a9(o,new A.f8(p))}else o=!0
if(o)n.push(new A.f9(a,p).$0())}return n},
nl(a,b){var t,s,r=B.d.aT(b,"animal:")?B.d.ad(b,7):null,q=A.aD(B.d.cd(b))
if(q==null||q==="")return null
t=A.a3(a.h(0,"animals"))
s=t.$ti
return A.aP(new A.C(t,s.i("z(i.E)").a(new A.eW(r,q)),s.i("C<i.E>")),u.P)},
dg(a){var t
switch(a){case"high":t=$.b?"\u09ac\u09c7\u09b6\u09bf \u09a6\u09c1\u09a7":"High milk"
break
case"low":t=$.b?"\u0995\u09ae \u09a6\u09c1\u09a7":"Low milk"
break
case"milk":t=$.b?"\u09a6\u09c1\u09a7\u09c7":"In milk"
break
case"open":t=$.b?"\u0996\u09be\u09b2\u09bf":"Open"
break
case"dry":t=$.b?"\u09b6\u09c1\u0995\u09a8\u09cb":"Dry"
break
case"pregnant":t=$.b?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"heifer":t=$.b?"\u09ac\u0995\u09a8\u09be":"Heifers"
break
case"calf":t=$.b?"\u09ac\u09be\u099b\u09c1\u09b0":"Calves"
break
default:t=$.b?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Fattening"
break}return t},
kD(a){var t
A:{t="farm/calf"
if("high"===a||"low"===a||"milk"===a){t="farm/milk-can"
break A}if("heifer"===a){t="farm/heifer"
break A}if("calf"===a)break A
if("fattening"===a){t="farm/bull"
break A}if("pregnant"===a)break A
t="farm/cow"
break A}return t},
kF(a){var t
switch(a){case"waiting":t=$.b?"\u09ab\u09c7\u09b0\u09be\u09b0 \u0985\u09aa\u09c7\u0995\u09cd\u09b7\u09be":"Waiting to see"
break
case"pregnant":t=$.b?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"returned":t=$.b?"\u09ab\u09bf\u09b0\u09c7\u099b\u09c7":"Came back"
break
case"calved":t=$.b?"\u09aa\u09cd\u09b0\u09b8\u09ac \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Calved"
break
case"lost":t=$.b?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
break
default:t=$.b?"\u0985\u099c\u09be\u09a8\u09be":"Not known"
break}return t},
kG(a){var t
switch(a){case"stands":t=$.b?"\u0985\u09a8\u09cd\u09af\u09c7 \u0989\u09a0\u09b2\u09c7 \u09a6\u09be\u0981\u09a1\u09bc\u09bf\u09af\u09bc\u09c7 \u09a5\u09be\u0995\u09c7":"Stands to be mounted"
break
case"mounts":t=$.b?"\u0985\u09a8\u09cd\u09af\u09c7\u09b0 \u0993\u09aa\u09b0 \u0993\u09a0\u09c7":"Mounts others"
break
case"mucus":t=$.b?"\u09b8\u09cd\u09ac\u099a\u09cd\u099b \u09b2\u09be\u09b2\u09be":"Clear mucus"
break
case"restless":t=$.b?"\u0985\u09b8\u09cd\u09a5\u09bf\u09b0":"Restless"
break
case"bellows":t=$.b?"\u09a1\u09be\u0995\u09be\u09a1\u09be\u0995\u09bf":"Bellows"
break
case"swollen":t=$.b?"\u09af\u09cb\u09a8\u09bf\u09ae\u09c1\u0996 \u09ab\u09cb\u09b2\u09be":"Swollen vulva"
break
case"less_milk":t=$.b?"\u09a6\u09c1\u09a7 \u0995\u09ae":"Less milk"
break
default:t=$.b?"\u0996\u09be\u0993\u09af\u09bc\u09be \u0995\u09ae":"Eats less"
break}return t},
kB(a){var t
switch(a){case"easy":t=$.b?"\u09a8\u09bf\u099c\u09c7 \u09a8\u09bf\u099c\u09c7":"By herself"
break
case"helped":t=$.b?"\u09b8\u09be\u09b9\u09be\u09af\u09cd\u09af \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"With help"
break
default:t=$.b?"\u0995\u09a0\u09bf\u09a8, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"Hard, with a vet"
break}return t},
nj(a){var t
switch(a){case"father":t=$.b?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ac\u09be\u09ac\u09be":"This bull is her father"
break
case"son":t=$.b?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09bf\u099c\u09c7\u09b0 \u09ac\u09be\u099b\u09c1\u09b0":"This bull is her own son"
break
case"brother":t=$.b?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ad\u09be\u0987":"This bull is her brother"
break
default:t=$.b?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09be\u09a8\u09be":"This bull is her mother's father"
break}return t},
kE(a){var t
switch(a){case"lf":t=$.b?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09ac\u09be\u0981":"Front left"
break
case"rf":t=$.b?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09a1\u09be\u09a8":"Front right"
break
case"lr":t=$.b?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09ac\u09be\u0981":"Rear left"
break
default:t=$.b?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09a1\u09be\u09a8":"Rear right"
break}return t},
jx(a){var t
switch(a){case 0:t=$.b?"\u09ad\u09be\u09b2\u09cb":"Clean"
break
case 1:t=$.b?"\u09b8\u09be\u09ae\u09be\u09a8\u09cd\u09af":"Trace"
break
case 2:t="+"
break
case 3:t="++"
break
case 4:t="+++"
break
default:t=$.b?"\u09a6\u09c1\u09a7 \u0986\u09b8\u09c7 \u09a8\u09be":"No milk"
break}return t},
ni(a){var t
switch(a){case 0:t=$.b?"\u09aa\u09be\u09a4\u09b2\u09be \u09a5\u09be\u0995\u09c7, \u0995\u09bf\u099b\u09c1 \u099c\u09ae\u09c7 \u09a8\u09be":"Stays liquid, nothing forms"
break
case 1:t=$.b?"\u09b8\u09be\u09ae\u09be\u09a8\u09cd\u09af \u099c\u09ae\u09c7, \u09a8\u09be\u09a1\u09bc\u09be\u09b2\u09c7 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09af\u09be\u09af\u09bc":"A little forms and goes when moved"
break
case 2:t=$.b?"\u09a6\u09be\u09a8\u09be \u09a6\u09be\u09a8\u09be \u09b8\u09cd\u09aa\u09b7\u09cd\u099f, \u099c\u09c7\u09b2\u09bf \u09b9\u09af\u09bc \u09a8\u09be":"Clear lumps, no gel"
break
case 3:t=$.b?"\u09b8\u09cd\u09aa\u09b7\u09cd\u099f \u099c\u09c7\u09b2\u09bf \u09b9\u09af\u09bc":"A clear gel"
break
default:t=$.b?"\u09b6\u0995\u09cd\u09a4 \u099c\u09c7\u09b2\u09bf, \u09aa\u09be\u09a4\u09cd\u09b0\u09c7 \u09b2\u09c7\u0997\u09c7 \u09a5\u09be\u0995\u09c7":"A strong gel that sticks to the paddle"
break}return t},
nk(a){var t
switch(a){case 1:t=$.b?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u0997\u09ad\u09c0\u09b0 \u0997\u09b0\u09cd\u09a4, \u09aa\u09be\u0981\u099c\u09b0\u09c7\u09b0 \u09b9\u09be\u09a1\u09bc \u09a7\u09be\u09b0\u09be\u09b2\u09cb":"Deep hollow at the tail head, sharp short ribs"
break
case 2:t=$.b?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u0997\u09b0\u09cd\u09a4 \u09a6\u09c7\u0996\u09be \u09af\u09be\u09af\u09bc, \u09b9\u09be\u09a1\u09bc \u098f\u0995\u099f\u09c1 \u0997\u09cb\u09b2":"A hollow at the tail head, ribs a little rounded"
break
case 3:t=$.b?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u09b9\u09be\u09b2\u0995\u09be \u099a\u09b0\u09cd\u09ac\u09bf, \u099a\u09be\u09aa \u09a6\u09bf\u09b2\u09c7 \u09b9\u09be\u09a1\u09bc \u09ac\u09cb\u099d\u09be \u09af\u09be\u09af\u09bc":"Some fat at the tail head, ribs felt with pressure"
break
case 4:t=$.b?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be\u09af\u09bc \u099a\u09b0\u09cd\u09ac\u09bf\u09b0 \u099a\u09be\u0995\u09be, \u09b9\u09be\u09a1\u09bc \u09b9\u09be\u09a4\u09c7 \u09b2\u09be\u0997\u09c7 \u09a8\u09be":"Patches of fat at the tail head, ribs not felt"
break
default:t=$.b?"\u09b2\u09c7\u099c\u09c7\u09b0 \u0997\u09cb\u09a1\u09bc\u09be \u099a\u09b0\u09cd\u09ac\u09bf\u09a4\u09c7 \u09a2\u09be\u0995\u09be, \u09b9\u09be\u09a1\u09bc \u09a6\u09c7\u0996\u09be \u09af\u09be\u09af\u09bc \u09a8\u09be":"Tail head buried in fat, no bones seen"
break}return t},
kC(a){var t,s,r,q,p,o,n=null,m="farm/cow",l="farm/calf"
switch(a.h(0,"kind")){case"heat":t=$.b?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"In heat"
s=A.d([],u.s)
if(typeof a.h(0,"time")=="string")s.push(A.la(A.h(a.h(0,"time"))))
r=u.g.a(a.h(0,"signs"))
r=J.a2(r==null?B.e:r)
while(r.k())s.push(A.kG(A.t(r.gn())))
t=new A.o(m,t,B.b.O(s,", "))
break
case"check":t=$.b?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
switch(a.h(0,"result")){case"pregnant":s=$.b?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"empty":s=$.b?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break
default:s=$.b?"\u09ac\u09cb\u099d\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf":"Not clear"
break}s=new A.o("ui/stethoscope",t,s)
t=s
break
case"lost":t=$.b?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
t=new A.o("ui/warning",t,A.w(a.h(0,"note")))
break
case"calve":t=$.b?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved"
s=A.kB(A.t(a.h(0,"ease")))
r=A.r(a.h(0,"alive"))
r=A.x(A.y(r==null?0:r),n)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be \u099c\u09c0\u09ac\u09bf\u09a4"
q=A.t(a.h(0,"alive"))+" alive"
t=new A.o(l,t,B.b.O(A.d([s,$.b?r:q],u.s),", "))
break
case"dry":t=new A.o("farm/milk-can",$.b?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",n)
break
case"wean":t=new A.o(l,$.b?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",n)
break
case"weight":t="\u0993\u099c\u09a8 "+A.as(A.e(a.h(0,"g")))
s="Weight "+A.as(A.e(a.h(0,"g")))
t=$.b?t:s
if(J.m(a.h(0,"guess"),!0))s=$.b?"\u09ab\u09bf\u09a4\u09be\u09af\u09bc, \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995":"By tape, a guess"
else s=n
s=new A.o("farm/weigh",t,s)
t=s
break
case"score":t="\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be "+A.ag(A.e(a.h(0,"x100")),2,n)
s="Body condition "+A.ag(A.e(a.h(0,"x100")),2,n)
t=new A.o(m,$.b?t:s,n)
break
case"udder":t=$.b?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test"
s=A.d([],u.s)
for(p=0;p<4;++p){o=B.z[p]
if(!J.m(a.h(0,o),0))s.push(A.kE(o)+" "+A.jx(A.r(a.h(0,o))))}t=new A.o("farm/drinker",t,B.b.O(s,", "))
break
default:t=new A.o("ui/info",A.hb(A.t(a.h(0,"kind"))),A.w(a.h(0,"reason")))
break}return t},
eU:function eU(a){this.a=a},
fg:function fg(){},
fb:function fb(a){this.a=a},
eY:function eY(){},
eZ:function eZ(a,b){this.a=a
this.b=b},
f0:function f0(){},
fd:function fd(a){this.a=a},
fe:function fe(){},
eV:function eV(){},
f_:function f_(a){this.a=a},
f4:function f4(){},
f5:function f5(){},
fl:function fl(a){this.a=a},
fm:function fm(a){this.a=a},
fc:function fc(){},
fi:function fi(){},
fj:function fj(a){this.a=a},
fk:function fk(a){this.a=a},
f1:function f1(a){this.a=a},
f2:function f2(a){this.a=a},
f3:function f3(){},
f8:function f8(a){this.a=a},
f9:function f9(a,b){this.a=a
this.b=b},
f6:function f6(a){this.a=a},
fa:function fa(a){this.a=a},
f7:function f7(a){this.a=a},
eW:function eW(a,b){this.a=a
this.b=b},
kM(a){var t,s,r,q,p,o="weight_g",n=u.P,m=n.a(a.h(0,"figures")),l=A.r(m.h(0,"avg_g")),k=A.w(m.h(0,"avg_on"))
if(l==null||k==null)return null
t=A.d([],u.X)
s=u.g.a(a.h(0,"days"))
s=J.U(s==null?B.e:s,n)
r=s.$ti
s=new A.q(s,s.gj(0),r.i("q<i.E>"))
r=r.i("i.E")
while(s.k()){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,o)!=null)t.push(q)}p=A.aP(t,n)
if(p==null||J.m(p.h(0,"on"),k))return null
n=u.t
t=A.d([l-A.e(p.h(0,o)),10],n)
s=A.h(p.h(0,"on"))
n=A.d([B.a.p(A.u(k+"T00:00:00Z").K(A.u(s+"T00:00:00Z")).a,864e8)],n)
return A.B(A.j(t),A.j(n))},
nz(a,b){return b==="gain_x10"?A.kM(a):A.r(u.P.a(a.h(0,"figures")).h(0,b))},
ny(b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="sold_g",f=null,e="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09b9\u0993\u09af\u09bc\u09be \u0993\u099c\u09a8",d="Weight sold",c="placed",b="All costs",a="live_g",a0="\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8",a1="Weight in the shed",a2=u.P,a3=a2.a(b1.h(0,"figures")),a4=new A.fs(a3),a5=A.w(a3.h(0,"basis_on")),a6=a4.$1("left"),a7=a4.$1("avg_g"),a8=new A.fn(a5,b1),a9=a4.$1("feed_g"),b0=a8.$1("feed_g")
if(typeof a9!=="number")return a9.a2()
if(typeof b0!=="number")return A.ap(b0)
t=a9-b0
b0=a8.$1("dead")
if(typeof b0!=="number")return A.ap(b0)
a9=a8.$1("culled")
if(typeof a9!=="number")return A.ap(a9)
s=a6+b0+a9
a9=a4.$1(g)
b0=s*a7
if(typeof a9!=="number")return a9.ab()
r=a9+b0
q=A.h(b1.h(0,"placed_on"))
a9=a5==null
p=a9?a4.$1("age_days"):B.a.p(A.u(a5+"T00:00:00Z").K(A.u(q+"T00:00:00Z")).a,864e8)
o=new A.fr()
if(a9)n=""
else{a9=" ("+A.a0(a5)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4)"
m=" (until "+A.a0(a5)+")"
n=$.b?a9:m}a9=u.E
m=A.d([],a9)
l=a4.$1(g)
if(typeof l!=="number")return l.R()
if(l>0)m.push(o.$3(e,d,A.as(a4.$1(g))))
if(s>0&&a7>0)m.push(o.$3("\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8: "+A.x(A.y(s),f)+"\u099f\u09bf \xd7 "+A.x(A.y(a7),f)+" \u0997\u09cd\u09b0\u09be\u09ae","In the shed: "+A.x(A.y(s),f)+" \xd7 "+A.x(A.y(a7),f)+" g",A.as(b0)))
switch(b2){case"fcr_x100":a2=A.d([o.$3("\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af"+n,"All feed"+n,A.as(t))],a9)
B.b.J(a2,m)
a2=new A.A(a2,$.b?"\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964 \u09af\u09a4 \u0995\u09ae, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"All feed \xf7 all weight. Lower is better.")
break
case"epef":a2=u.t
b0=A.d([r],a2)
m=a4.$1(c)
if(typeof m!=="number")return m.cj()
l=A.d([m<1?1:a4.$1(c),10],a2)
l=A.ag(A.B(A.j(b0),A.j(l)),2,f)
b0=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
a9=A.d([o.$3("\u09ac\u09c7\u0981\u099a\u09c7 \u09a5\u09be\u0995\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u0993\u099c\u09a8, \u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7","Weight for each bird placed",l+" "+b0),o.$3("\u09ac\u09af\u09bc\u09b8"+n,"Age"+n,A.ab(p))],a9)
if(r>0){b0=A.d([t,100],a2)
a2=A.d([r],a2)
a2=A.B(A.j(b0),A.j(a2))
a2=a2
a2.toString
a9.push(o.$3("\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af","Feed for 1 kg",A.h6("fcr_x100",a2)))}a2=new A.A(a9,$.b?"\u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09b0 \u0993\u099c\u09a8 (\u0995\u09c7\u099c\u09bf) \xd7 \u09e7\u09e6,\u09e6\u09e6\u09e6 \xf7 (\u09ac\u09af\u09bc\u09b8 \xd7 \u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af)\u0964 \u09af\u09a4 \u09ac\u09c7\u09b6\u09bf, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"Weight for each bird placed (kg) \xd7 10,000 \xf7 (age \xd7 feed for 1 kg). Higher is better.")
break
case"death_x10":a2=A.d([o.$3("\u09ae\u09b0\u09c7\u099b\u09c7","Died",A.x(A.y(a4.$1("dead")),f)),o.$3("\u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2","Placed",A.x(A.y(a4.$1(c)),f))],a9)
a2=new A.A(a2,$.b?"\u09ae\u09b0\u09c7\u099b\u09c7 \xf7 \u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2 \xd7 \u09e7\u09e6\u09e6\u0964 \u09ac\u09be\u09a4\u09bf\u09b2 \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"Died \xf7 placed \xd7 100. Culled birds are not in it.")
break
case"gain_x10":a9=A.d([],a9)
b0=u.g.a(b1.h(0,"days"))
a2=J.U(b0==null?B.e:b0,a2)
b0=a2.$ti
m=b0.i("z(i.E)").a(new A.fq())
a2=a2.gt(a2)
b0=new A.az(a2,m,b0.i("az<i.E>"))
while(b0.k()){m=a2.gn()
l=A.a0(A.h(m.h(0,"on")))
m=A.x(A.y(A.e(m.h(0,"weight_g"))),f)
k=$.b?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
a9.push(new A.bM(m+" "+k,l))}a2=new A.A(a9,$.b?"(\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u2212 \u09aa\u09cd\u09b0\u09a5\u09ae \u0993\u099c\u09a8) \xf7 \u09ae\u09be\u099d\u09c7\u09b0 \u09a6\u09bf\u09a8\u0964":"(Last weight \u2212 first weight) \xf7 the days between.")
break
case"cost_per_kg_p":a2=A.d([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.ah(a4.$1("cost_p"),!0))],a9)
a9=a4.$1(g)
if(typeof a9!=="number")return a9.R()
if(a9>0)a2.push(o.$3(e,d,A.as(a4.$1(g))))
a9=a4.$1(a)
if(typeof a9!=="number")return a9.R()
if(a9>0)a2.push(o.$3(a0,a1,A.as(a4.$1(a))))
a2=new A.A(a2,$.b?"\u09ae\u09cb\u099f \u0996\u09b0\u099a \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964":"All costs \xf7 all weight.")
break
default:a2=A.d([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.ah(a4.$1("cost_p"),!0)),o.$3("\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09a5\u09c7\u0995\u09c7 \u098f\u09b8\u09c7\u099b\u09c7","Came in from sales",A.ah(a4.$1("income_p"),!0)),o.$3(a0,a1,A.as(a4.$1(a)))],a9)
a2=new A.A(a2,$.b?"(\u09ae\u09cb\u099f \u0996\u09b0\u099a \u2212 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u099f\u09be\u0995\u09be) \xf7 \u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8\u0964 \u098f\u0996\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09af\u09be \u0996\u09b0\u099a \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac, \u09b8\u09be\u09ae\u09a8\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"(All costs \u2212 money from sales) \xf7 weight in the shed. Costs until now; the feed to come is not in it.")
break}j=a2.a
a9=A.nz(b1,b2)
b0=A.d([],u.o)
for(m=j.length,l=u.N,i=0;i<j.length;j.length===m||(0,A.Q)(j),++i){h=j[i]
b0.push(A.v(["what",h.b,"value",h.a],l,l))}return A.v(["value",a9,"lines",b0,"rule",a2.b],l,u.z)},
fs:function fs(a){this.a=a},
fn:function fn(a,b){this.a=a
this.b=b},
fo:function fo(a){this.a=a},
fp:function fp(a){this.a=a},
fr:function fr(){},
fq:function fq(){},
hd(a,b,c){var t,s,r=u.g.a(a.h(0,b))
if(r==null)r=B.e
t=u.P
r=J.U(r,t)
s=r.$ti
return A.aP(new A.C(r,s.i("z(i.E)").a(new A.he(c)),s.i("C<i.E>")),t)},
le(a,b){var t,s,r,q="name",p=b.h(0,"about")
if(p==null)return null
t=A.hd(a,"batches",p)
if(t!=null){s=A.hd(a,"units",t.h(0,"unit_id"))
s=s==null?null:s.h(0,q)
return A.t(s==null?t.h(0,q):s)}r=A.eX(a,p)
if(r!=null)return A.b7(r)
s=A.hd(a,"units",p)
if(s==null)s=A.hd(a,"items",p)
return A.w(s==null?null:s.h(0,q))},
b7(a){var t,s,r="born_on",q=a.h(0,"name"),p=a.h(0,"tag")
A:{if(typeof q=="string"){t=q
break A}if(typeof p=="string"){t="\u099f\u09cd\u09af\u09be\u0997 "+p
s="Tag "+p
t=$.b?t:s
break A}if(a.h(0,r)==null)t=A.hb(A.t(a.h(0,"state")))
else{t=A.a0(A.t(a.h(0,r)))+"-\u098f\u09b0 \u09ac\u09be\u099b\u09c1\u09b0"
s="Calf of "+A.a0(A.t(a.h(0,r)))
t=$.b?t:s}break A}return t},
ld(a){var t,s
A:{if(a>0){t="\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u0986\u09b0 "+A.ab(a)
s=A.ab(a)+" to calving"
t=$.b?t:s
break A}if(0===a){t=$.b?"\u0986\u099c \u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8":"she is due today"
break A}t=-a
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.ab(t)+" \u0986\u0997\u09c7 \u0997\u09c7\u099b\u09c7, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8"
t=A.ab(t)+" over, tell the vet"
if($.b)t=s
break A}return t},
jO(a,b){var t,s,r,q=null,p="due_on",o="farm/chick",n="on",m="title",l="farm/milk-can",k="farm/calf",j="what",i=A.r(b.h(0,"n")),h=A.le(a,b),g=new A.hf()
switch(b.h(0,"kind")){case"daily":t=new A.o("ui/note-pencil",g.$2($.b?"\u0986\u099c\u0995\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09bf\u0996\u09c1\u09a8":"write today",h),q)
break
case"missing":t=i===1
if(t){s=A.a0(A.h(b.h(0,p)))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.a0(A.h(b.h(0,p)))+" is not written"
s=$.b?s:r}else{i.toString
s=A.x(A.y(i),q)+" \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.ab(i)+" not written"
s=$.b?s:r}s=g.$2(s,h)
if(t)t=q
else{t=A.a0(A.h(b.h(0,p)))+" \u09a5\u09c7\u0995\u09c7"
r="since "+A.a0(A.h(b.h(0,p)))
t=$.b?t:r}t=new A.o("ui/calendar-blank",s,t)
break
case"weigh":t=new A.o("farm/weigh",g.$2($.b?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8":"time to weigh",h),q)
break
case"widen":t=new A.o("farm/brooder",g.$2($.b?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0\u09c7\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u09ac\u09be\u09a1\u09bc\u09be\u09a8":"widen the brooder",h),q)
break
case"light":t=i==null
s="\u0986\u099c \u09a5\u09c7\u0995\u09c7 \u0986\u09b2\u09cb "+A.jw(t?0:i)
r=A.jw(t?0:i)+" of light from today"
t=g.$2($.b?s:r,h)
t=new A.o("farm/light",t,$.b?"\u0986\u09aa\u09a8\u09be\u09b0 \u0986\u09b2\u09cb\u09b0 \u09b8\u09c2\u099a\u09bf \u09a5\u09c7\u0995\u09c7":"from your light plan")
break
case"rest":t=new A.o("farm/shed",g.$2($.b?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7, \u09b6\u09c7\u09a1 \u09a4\u09c8\u09b0\u09bf \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"it has rested, see if it is ready",h),q)
break
case"book":i.toString
t="\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ac\u09c1\u0995\u09bf\u0982 \u09a6\u09bf\u09a8: "+A.x(A.y(i),q)+"\u099f\u09bf"
s="Order the chicks: "+A.x(A.y(i),q)
t=$.b?t:s
s="\u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8 "+A.a0(A.t(b.h(0,n)))
r="to come on "+A.a0(A.t(b.h(0,n)))
t=new A.o(o,t,$.b?s:r)
break
case"place":i.toString
t="\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.x(A.y(i),q)+"\u099f\u09bf"
s="day of the planned chicks: "+A.x(A.y(i),q)
t=new A.o(o,g.$2($.b?t:s,h),q)
break
case"candle":i.toString
t="\u09a1\u09bf\u09ae \u0986\u09b2\u09cb\u09af\u09bc \u09a7\u09b0\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: "+A.x(A.y(i),q)+"\u099f\u09bf"
s="Look through the eggs: "+A.x(A.y(i),q)
t=$.b?t:s
t=new A.o("farm/candle-egg",t,A.w(b.h(0,m)))
break
case"hatch":i.toString
t="\u0986\u099c \u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09cb\u099f\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.x(A.y(i),q)+"\u099f\u09bf \u09a1\u09bf\u09ae"
s="Day of hatching: "+A.x(A.y(i),q)+" eggs"
t=$.b?t:s
t=new A.o("farm/hatch",t,A.w(b.h(0,m)))
break
case"milk":if(J.m(b.h(0,"task"),"milk:am"))t=$.b?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the morning milk"
else t=$.b?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the evening milk"
i.toString
s=A.x(A.y(i),q)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0 \u09a6\u09c1\u09a7\u09c7"
r=i===1?"1 cow in milk":A.x(A.y(i),q)+" cows in milk"
t=new A.o(l,t,$.b?s:r)
break
case"heat":t=g.$2($.b?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"watch for heat",h)
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.a0(A.t(b.h(0,n)))
r="expected on "+A.a0(A.t(b.h(0,n)))
t=new A.o("farm/cow",t,$.b?s:r)
break
case"return":t=g.$2($.b?"\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 \u09ab\u09bf\u09b0\u09c7 \u0997\u09b0\u09ae \u09b9\u09b2\u09cb \u0995\u09bf?":"did she come back into heat?",h)
t=new A.o("farm/semen-straw",t,$.b?"\u09b8\u0995\u09be\u09b2-\u09ac\u09bf\u0995\u09be\u09b2 \u09a6\u09c7\u0996\u09c1\u09a8":"look in the morning and evening")
break
case"pregnancy":t=g.$2($.b?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be\u09b0 \u09b8\u09ae\u09af\u09bc":"time for the pregnancy test",h)
i.toString
s="\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 "+A.ab(i)
r=A.ab(i)+" after the service"
t=new A.o("ui/stethoscope",t,$.b?s:r)
break
case"dry":t=g.$2($.b?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc":"time to dry her off",h)
i.toString
t=new A.o(l,t,A.ld(i))
break
case"calve":t=g.$2($.b?"\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09aa\u09cd\u09b0\u09b8\u09cd\u09a4\u09c1\u09a4\u09bf \u09a8\u09bf\u09a8":"make ready for calving",h)
i.toString
t=new A.o(k,t,A.ld(i))
break
case"placenta":t=g.$2($.b?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7 \u0995\u09bf?":"is the afterbirth out?",h)
t=new A.o("ui/warning",t,$.b?"\u09e8\u09ea \u0998\u09a3\u09cd\u099f\u09be\u09af\u09bc \u09a8\u09be \u09aa\u09a1\u09bc\u09b2\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a1\u09be\u0995\u09c1\u09a8":"call the vet if it is not out after 24 hours")
break
case"calf":t=A.d([],u.s)
s=u.j
if(J.e2(s.a(b.h(0,j)),"colostrum"))t.push($.b?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7":"first milk")
if(J.e2(s.a(b.h(0,j)),"navel"))t.push($.b?"\u09a8\u09be\u09ad\u09bf\u09b0 \u09af\u09a4\u09cd\u09a8":"care of the navel")
t=g.$2(B.b.O(t,$.b?" \u0993 ":" and "),h)
t=new A.o(k,t,$.b?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be\u099b\u09c1\u09b0, \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"newborn, write it when it is done")
break
case"wean":t=g.$2($.b?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb\u09b0 \u09ac\u09af\u09bc\u09b8 \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"old enough to wean",h)
i.toString
s="\u09ac\u09af\u09bc\u09b8 "+A.ab(i)
r=A.ab(i)+" old"
t=new A.o(k,t,$.b?s:r)
break
case"milk_drop":i.toString
t="\u09a6\u09c1\u09a7 "+A.x(A.y(i),q)+"% \u0995\u09ae\u09c7\u099b\u09c7"
s="milk is down by "+A.x(A.y(i),q)+"%"
t=g.$2($.b?t:s,h)
t=new A.o("ui/trend-down",t,$.b?"\u0997\u09be\u09ad\u09c0\u099f\u09bf\u0995\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: \u0996\u09be\u0993\u09af\u09bc\u09be, \u09aa\u09be\u09a8\u09bf, \u0993\u09b2\u09be\u09a8, \u099c\u09cd\u09ac\u09b0":"look at her: feed, water, udder, fever")
break
case"feed_low":t=A.t(h)
if(i===0){s=t+" \u09b6\u09c7\u09b7"
t+=" has run out"
r=$.b
if(r)t=s
s=r}else{i.toString
s=t+" \u0986\u09b0 "+A.x(A.y(i),q)+" \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7"
t=t+" lasts "+A.ab(i)
r=$.b
if(r)t=s
s=r}t=new A.o("farm/feed-sack",t,s?"\u0997\u09a4 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09a7\u09b0\u09c7":"at the use of the last 7 days")
break
case"hold_ends":t=A.d([],u.m)
for(s=u.j,r=J.a2(s.a(b.h(0,j)));r.k();)t.push(B.em.h(0,r.gn()))
t=B.b.O(t," \u0993 ")+" \u0986\u099c \u09a5\u09c7\u0995\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7"
s=J.mn(s.a(b.h(0,j))," and ")+" may be sold from today"
t=g.$2($.b?t:s,h)
t=new A.o("farm/vial",t,$.b?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"The withdrawal period is over")
break
default:t=new A.o("ui/check-circle",A.t(b.h(0,m)),h)
break}return t},
nZ(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.h(a.h(0,"today")),g=A.d([],u.gd)
for(t=h+"T00:00:00Z",s=u.N,r=u.z,q=0;q<b;++q){p=B.d.A(A.u(t).H(864e8*q).G(),0,10)
o=A.cf(s,r)
o.J(0,a)
o.l(0,"today",p)
for(n=A.jP(o),m=n.length,l=0;l<n.length;n.length===m||(0,A.Q)(n),++l){k=n[l]
if(!J.m(k.h(0,"due_on"),p)||J.m(k.h(0,"kind"),"missing")||J.m(k.h(0,"kind"),"feed_low"))continue
j=A.t(k.h(0,"task"))
i=A.w(k.h(0,"time"))
if(i==null)i="09:00"
B.b.q(g,new A.cU([p,j+"@"+p,i,A.jO(o,k).b]))}}B.b.M(g,new A.fX())
return A.dG(g,0,A.lS(60,"count",u.S),u.B).aQ(0)},
q0(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="dead",f="culled",e="feed_g",d="eggs",c="milk_ml",b="cost_p",a="income_p",a0=u.Y.a(a1.h(0,"day"))
if(a0==null)a0=B.f
t=u.f
s=t.a(a1.h(0,"farm")).h(0,"settings")
r=new A.cz(t.b(s)?s:B.f)
q=new A.j9(a0)
p=A.jP(a1)
s=A.nZ(a1,2)
o=A.T(s)
n=o.i("z(1)").a(new A.j8(a1))
m=u.s
t=A.d([A.t(t.a(a1.h(0,"farm")).h(0,"name"))+", "+A.a0(A.h(a1.h(0,"today")))],m)
l=q.$1(g)
k=q.$1(f)
if(typeof l!=="number")return l.ab()
if(typeof k!=="number")return A.ap(k)
if(l+k>0){l=A.x(A.y(q.$1(g)),h)
k=q.$1(f)
if(typeof k!=="number")return k.R()
k=k>0?", \u09ac\u09be\u09a4\u09bf\u09b2 "+A.x(A.y(q.$1(f)),h)+"\u099f\u09bf":""
k="\u09ae\u09b0\u09c7\u099b\u09c7 "+l+"\u099f\u09bf"+k
l=A.x(A.y(q.$1(g)),h)
j=q.$1(f)
if(typeof j!=="number")return j.R()
j=j>0?", culled "+A.x(A.y(q.$1(f)),h):""
j="Died "+l+j
t.push($.b?k:j)}l=q.$1(e)
if(typeof l!=="number")return l.R()
if(l>0){l="\u0996\u09be\u09a6\u09cd\u09af "+r.aJ(q.$1(e))
k="Feed "+r.aJ(q.$1(e))
t.push($.b?l:k)}l=q.$1(d)
if(typeof l!=="number")return l.R()
if(l>0){l="\u09a1\u09bf\u09ae "+r.ag(q.$1(d))
k="Eggs "+r.ag(q.$1(d))
t.push($.b?l:k)}l=q.$1(c)
if(typeof l!=="number")return l.R()
if(l>0){l="\u09a6\u09c1\u09a7 "+A.bJ(q.$1(c))
k="Milk "+A.bJ(q.$1(c))
t.push($.b?l:k)}l=q.$1(b)
if(typeof l!=="number")return l.R()
if(l>0){l="\u0996\u09b0\u099a "+A.ah(q.$1(b),!0)
k="Costs "+A.ah(q.$1(b),!0)
t.push($.b?l:k)}l=q.$1(a)
if(typeof l!=="number")return l.R()
if(l>0){l="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.ah(q.$1(a),!0)
k="Sales "+A.ah(q.$1(a),!0)
t.push($.b?l:k)}if(p.length!==0){l=A.d([$.b?"\u0986\u099c \u09ac\u09be\u0995\u09bf:":"Still open:"],m)
for(k=p.length,i=0;i<p.length;p.length===k||(0,A.Q)(p),++i)l.push("\u2022 "+A.jO(a1,p[i]).b)
B.b.J(t,l)}if(!new A.C(s,n,o.i("C<1>")).gB(0)){m=A.d([$.b?"\u0995\u09be\u09b2:":"Tomorrow:"],m)
for(s=B.b.gt(s),o=new A.az(s,n,o.i("az<1>"));o.k();)m.push("\u2022 "+s.gn().a[3])
B.b.J(t,m)}return B.b.O(t,"\n")},
he:function he(a){this.a=a},
hf:function hf(){},
fX:function fX(){},
j9:function j9(a){this.a=a},
j8:function j8(a){this.a=a},
nh(d0,d1,d2){var t,s,r,q,p,o,n,m,l=null,k="ui/note-pencil",j="dead",i="culled",h="water_ml",g="temp_c10",f="farm/weigh",e="weights",d="farm/chick",c="ui/calendar-check",b="kind",a="birds",a0="place_on",a1="farm/hatch",a2="name",a3="ui/hand-coins",a4="weight_g",a5="price_p",a6="ui/lock-key",a7="farm/milk-can",a8="cows",a9="amount_p",b0="note",b1="from",b2="owner",b3="farm/feed-sack",b4="farm/cow",b5="ui/warning",b6="farm/calf",b7="girth_cm",b8="animals",b9="group",c0="target_g",c1="fat_x100",c2="ui/share-network",c3="farm/shed",c4="ui/users-three",c5=new A.eR(d0),c6=new A.eQ(d2),c7=u.f,c8=c7.a(d0.h(0,"farm")).h(0,"settings"),c9=new A.cz(c7.b(c8)?c8:B.f)
c8=d2.h(0,"batch_id")
if(c8==null)c8=d2.h(0,"animal_id")
if(c8==null)c8=d2.h(0,"unit_id")
t=u.N
s=u.z
r=A.le(d0,A.v(["about",c8],t,s))
q=new A.eN()
p=new A.eP(d2,c6)
switch(d1){case"batch.daily":c8=$.b?"\u09a6\u09c8\u09a8\u09bf\u0995 \u09b9\u09bf\u09b8\u09be\u09ac":"Daily entry"
t="\u09ae\u09b0\u09c7\u099b\u09c7 "+A.x(A.y(c6.$1(j)),l)
s=A.x(A.y(c6.$1(j)),l)+" died"
t=A.d([r,$.b?t:s],u.m)
s=c6.$1(i)
if(typeof s!=="number")return s.R()
if(s>0){s="\u09ac\u09be\u09a4\u09bf\u09b2 "+A.x(A.y(c6.$1(i)),l)
o=A.x(A.y(c6.$1(i)),l)+" culled"
t.push($.b?s:o)}s=u.g.a(d2.h(0,"feed"))
c7=J.U(s==null?B.e:s,c7)
s=c7.$ti
c7=new A.q(c7,c7.gj(0),s.i("q<i.E>"))
s=s.i("i.E")
while(c7.k()){o=c7.d
t.push(c9.aJ(A.e((o==null?s.a(o):o).h(0,"g"))))}if(d2.h(0,h)!=null)t.push(A.bJ(c6.$1(h)))
if(d2.h(0,g)!=null)t.push(A.ag(c6.$1(g),1,l)+"\xb0")
c7=new A.o(k,c8,q.$1(t))
break
case"batch.weigh":c7=$.b?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"Weighing"
c8=A.d([r],u.m)
t=u.j
if(t.b(d2.h(0,e))){s=A.x(A.y(J.W(t.a(d2.h(0,e)))),l)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf"
t=""+J.W(t.a(d2.h(0,e)))+" birds"
c8.push($.b?s:t)}c7=new A.o(f,c7,q.$1(c8))
break
case"batch.signs":c7=$.b?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3":"Signs on the dead"
c8=A.d([r],u.m)
t=u.Y.a(d2.h(0,"signs"))
t=(t==null?B.f:t).ga3()
t=t.gt(t)
while(t.k()){s=t.gn()
o=s.b
if(!J.m(o,0))c8.push(A.ee(A.t(s.a))+" "+A.x(A.y(A.e(o)),l))}c7=new A.o(d,c7,q.$1(c8))
break
case"batch.brood":c7=$.b?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a6\u09c7\u0996\u09be":"Brooder"
c8=A.d([r,A.kf(A.t(d2.h(0,"sign")))],u.m)
if(d2.h(0,g)!=null)c8.push(A.ag(c6.$1(g),1,l)+"\xb0")
c7=new A.o("farm/brooder",c7,q.$1(c8))
break
case"batch.set":c7=new A.o(c,$.b?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan of the batch",r)
break
case"plan.save":c7=$.b?"\u09ac\u09cd\u09af\u09be\u099a \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Batch planned"
c8=A.w(d2.h(0,"title"))
t=A.kU(A.t(d2.h(0,b)))
s=A.x(A.y(c6.$1(a)),l)+"\u099f\u09bf"
o=A.x(A.y(c6.$1(a)),l)+" birds"
c8=A.d([c8,t,$.b?s:o],u.m)
if(typeof d2.h(0,a0)=="string")c8.push(A.a0(A.h(d2.h(0,a0))))
c7=new A.o(c,c7,q.$1(c8))
break
case"plan.end":c7=new A.o(c,$.b?"\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09b6\u09c7\u09b7":"Plan ended",l)
break
case"hatch.save":c7=$.b?"\u09a1\u09bf\u09ae \u09ac\u09b8\u09be\u09a8\u09cb":"Eggs set"
c8=A.kA(A.t(d2.h(0,"species")))
t=A.x(A.y(c6.$1("eggs")),l)+"\u099f\u09bf"
s=A.x(A.y(c6.$1("eggs")),l)
c7=new A.o(a1,c7,q.$1(A.d([c8,$.b?t:s],u.m)))
break
case"hatch.check":c7=$.b?"\u09a1\u09bf\u09ae \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Eggs looked through"
c8="\u0985\u09a8\u09c1\u09b0\u09cd\u09ac\u09b0 "+A.x(A.y(c6.$1("clear")),l)+", \u09a8\u09b7\u09cd\u099f "+A.x(A.y(c6.$1(j)),l)
t=A.x(A.y(c6.$1("clear")),l)+" not fertile, "+A.x(A.y(c6.$1(j)),l)+" dead"
c7=new A.o("farm/candle-egg",c7,$.b?c8:t)
break
case"hatch.out":c7=$.b?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09c1\u099f\u09c7\u099b\u09c7":"Hatched"
c8=A.x(A.y(c6.$1("hatched")),l)+"\u099f\u09bf"
t=A.x(A.y(c6.$1("hatched")),l)
c7=new A.o(a1,c7,$.b?c8:t)
break
case"batch.place":c7=$.b?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be":"New chicks"
c8=c5.$2("units",d2.h(0,"unit_id"))
t=A.w(d2.h(0,a2))
s=A.x(A.y(c6.$1("bought")),l)+"\u099f\u09bf"
o=A.x(A.y(c6.$1("bought")),l)
c7=new A.o(d,c7,q.$1(A.d([c8,t,$.b?s:o],u.m)))
break
case"batch.sell":c7=$.b?"\u09ae\u09c1\u09b0\u0997\u09bf \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Birds sold"
c8=A.x(A.y(c6.$1(a)),l)+"\u099f\u09bf"
t=A.x(A.y(c6.$1(a)),l)+" birds"
c8=$.b?c8:t
c8=new A.o(a3,c7,q.$1(A.d([r,c8,A.as(c6.$1(a4)),p.$1(a5)],u.m)))
c7=c8
break
case"batch.move":c7=$.b?"\u09ae\u09c1\u09b0\u0997\u09bf \u09b8\u09b0\u09be\u09a8\u09cb":"Birds moved"
c8=A.x(A.y(c6.$1(a)),l)+"\u099f\u09bf"
t=A.x(A.y(c6.$1(a)),l)
c7=new A.o("ui/truck",c7,q.$1(A.d([r,$.b?c8:t],u.m)))
break
case"batch.close":c7=new A.o(a6,$.b?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7":"Batch closed",r)
break
case"eggs.collect":c7=$.b?"\u09a1\u09bf\u09ae \u09a4\u09cb\u09b2\u09be":"Eggs collected"
c8=c6.$1("good")
t=c6.$1("cracked")
if(typeof c8!=="number")return c8.ab()
if(typeof t!=="number")return A.ap(t)
s=c6.$1("small")
if(typeof s!=="number")return A.ap(s)
o=c6.$1("dirty")
if(typeof o!=="number")return A.ap(o)
o=new A.o("farm/egg",c7,q.$1(A.d([r,c9.ag(c8+t+s+o)],u.m)))
c7=o
break
case"eggs.out":switch(d2.h(0,"way")){case"home":c7=$.b?"\u09a1\u09bf\u09ae \u09a8\u09bf\u099c\u09c7 \u0996\u09be\u0993\u09af\u09bc\u09be":"Eggs used at home"
break
case"broken":c7=$.b?"\u09a1\u09bf\u09ae \u09ad\u09c7\u0999\u09c7\u099b\u09c7":"Eggs broken"
break
default:c7=$.b?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Eggs sold"
break}c7=new A.o("farm/egg-tray",c7,q.$1(A.d([r,c9.ag(c6.$1("pieces")),A.ky(A.t(d2.h(0,"grade")))],u.m)))
break
case"milk.record":if(J.m(d2.h(0,"session"),"pm"))c7=$.b?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Evening milk"
else c7=$.b?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Morning milk"
c8=A.d([],u.m)
t=u.j
if(t.b(d2.h(0,a8))){s=A.x(A.y(J.W(t.a(d2.h(0,a8)))),l)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0"
t=""+J.W(t.a(d2.h(0,a8)))+" cows"
c8.push($.b?s:t)}t=u.g.a(d2.h(0,a8))
if(t==null)t=B.e
c8.push(A.bJ(J.jo(t,c6.$1("total_ml"),new A.eM(),u.S)))
c8=new A.o(a7,c7,q.$1(c8))
c7=c8
break
case"milk.use":c7=$.b?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0":"Milk used"
c7=new A.o(a7,c7,A.bJ(c6.$1("ml")))
break
case"milk.sell":c7=$.b?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Milk sold"
c7=new A.o(a3,c7,q.$1(A.d([A.bJ(c6.$1("ml")),p.$1(a5)],u.m)))
break
case"milk.order":c7=new A.o("ui/list-checks",$.b?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u0995\u09cd\u09b0\u09ae \u09ac\u09a6\u09b2":"Order of milking changed",l)
break
case"expense.add":c7=$.b?"\u0996\u09b0\u099a":"Expense"
c7=new A.o(a3,c7,q.$1(A.d([A.kY(A.t(d2.h(0,b))),p.$1(a9),r,A.w(d2.h(0,b0))],u.m)))
break
case"purse.move":if(J.m(d2.h(0,b1),b2))c7=$.b?"\u099f\u09be\u0995\u09be \u099c\u09ae\u09be":"Money put in"
else if(J.m(d2.h(0,"to"),b2))c7=$.b?"\u09ae\u09be\u09b2\u09bf\u0995 \u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8":"Taken out by the owner"
else c7=$.b?"\u099f\u09be\u0995\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Money moved"
c8=A.d([p.$1(a9)],u.m)
if(!J.m(d2.h(0,b1),b2))c8.push(A.jG(A.t(d2.h(0,b1))))
if(!J.m(d2.h(0,"to"),b2))c8.push(A.jG(A.t(d2.h(0,"to"))))
c8.push(A.w(d2.h(0,b0)))
c7=new A.o("ui/wallet",c7,q.$1(c8))
break
case"stock.buy":c7=$.b?"\u0995\u09c7\u09a8\u09be":"Bought"
c8=A.d([c5.$2("items",d2.h(0,"item_id"))],u.m)
t=c6.$1("qty")
if(typeof t!=="number")return t.R()
if(t>0)c8.push(A.as(c6.$1("qty")))
c8.push(p.$1("cost_p"))
c7=new A.o(b3,c7,q.$1(c8))
break
case"debt.pay":c7=$.b?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Debt paid"
c7=new A.o("ui/coins",c7,q.$1(A.d([c5.$2("parties",d2.h(0,"party_id")),p.$1(a9)],u.m)))
break
case"animal.save":c7=$.b?"\u09aa\u09b6\u09c1\u09b0 \u09a4\u09a5\u09cd\u09af":"Animal"
c8=d2.h(0,a2)
if(c8==null)c8=d2.h(0,"tag")
c7=new A.o("farm/ear-tag",c7,A.t(c8==null?"":c8))
break
case"cow.heat":c7=new A.o(b4,$.b?"\u0997\u09b0\u09ae \u09a6\u09c7\u0996\u09be":"Heat seen",r)
break
case"cow.serve":c7=$.b?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Service"
c7=new A.o("farm/semen-straw",c7,q.$1(A.d([r,A.w(d2.h(0,"sire")),p.$1("cost_p")],u.m)))
break
case"cow.check":c7=$.b?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
s=new A.o("ui/stethoscope",c7,q.$1(A.d([r,A.kC(A.v(["kind","check","result",d2.h(0,"result")],t,s)).c],u.m)))
c7=s
break
case"cow.lost":c7=$.b?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
c7=new A.o(b5,c7,A.w(d2.h(0,b0)))
break
case"cow.calve":c7=$.b?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calving"
c8=u.g
t=c8.a(d2.h(0,"young"))
t=A.x(A.y(J.W(t==null?B.e:t)),l)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be"
c8=c8.a(d2.h(0,"young"))
c8=""+J.W(c8==null?B.e:c8)+" born"
c7=new A.o(b6,c7,q.$1(A.d([r,$.b?t:c8],u.m)))
break
case"cow.placenta":c7=new A.o(b6,$.b?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Afterbirth is out",l)
break
case"cow.dry":c7=new A.o(a7,$.b?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",r)
break
case"cow.udder":c7=new A.o("farm/drinker",$.b?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test",r)
break
case"calf.care":c7=new A.o(b6,$.b?"\u09ac\u09be\u099b\u09c1\u09b0\u09c7\u09b0 \u09af\u09a4\u09cd\u09a8":"Care of the calf",r)
break
case"calf.wean":c7=new A.o(b6,$.b?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",r)
break
case"animal.weigh":c7=$.b?"\u09aa\u09b6\u09c1\u09b0 \u0993\u099c\u09a8":"Animal weighed"
c8=A.d([r],u.m)
if(A.ac(d2.h(0,a4)))c8.push(A.as(c6.$1(a4)))
if(A.ac(d2.h(0,b7))){t="\u09ac\u09c1\u0995\u09c7\u09b0 \u09ac\u09c7\u09a1\u09bc "+A.x(A.y(c6.$1(b7)),l)+" \u09b8\u09c7\u09ae\u09bf"
s="girth "+A.t(c6.$1(b7))+" cm"
c8.push($.b?t:s)}c7=new A.o(f,c7,q.$1(c8))
break
case"animal.score":c7=$.b?"\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Body condition"
c7=new A.o(b4,c7,q.$1(A.d([r,A.ag(c6.$1("score_x100"),2,l)],u.m)))
break
case"animal.group":c7=$.b?"\u09a6\u09b2 \u09ac\u09a6\u09b2":"Group changed"
c8=u.g
t=c8.a(d2.h(0,b8))
t=A.x(A.y(J.W(t==null?B.e:t)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
c8=c8.a(d2.h(0,b8))
c8=""+J.W(c8==null?B.e:c8)+" animals"
c8=A.d([$.b?t:c8],u.m)
if(typeof d2.h(0,b9)=="string")c8.push(A.dg(A.h(d2.h(0,b9))))
c7=new A.o(b4,c7,q.$1(c8))
break
case"animal.target":c7=$.b?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be\u09b0 \u09b2\u0995\u09cd\u09b7\u09cd\u09af":"Fattening target"
c8=A.d([A.w(d2.h(0,"lot"))],u.m)
if(A.ac(d2.h(0,c0)))c8.push(A.as(c6.$1(c0)))
c7=new A.o("farm/bull",c7,q.$1(c8))
break
case"animal.sell":c7=$.b?"\u09aa\u09b6\u09c1 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Animal sold"
c7=new A.o(a3,c7,q.$1(A.d([r,p.$1(a5)],u.m)))
break
case"animal.gone":if(J.m(d2.h(0,"way"),"stolen"))c7=$.b?"\u09aa\u09b6\u09c1 \u099a\u09c1\u09b0\u09bf":"Animal stolen"
else c7=$.b?"\u09aa\u09b6\u09c1 \u09ae\u09be\u09b0\u09be \u0997\u09c7\u099b\u09c7":"Animal died"
c7=new A.o(b5,c7,q.$1(A.d([r,A.w(d2.h(0,"reason"))],u.m)))
break
case"herd.feed":c8=$.b?"\u0997\u09cb\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af":"Feed of the herd"
t=A.d([],u.m)
if(typeof d2.h(0,b9)=="string")t.push(A.dg(A.h(d2.h(0,b9))))
s=u.g
o=s.a(d2.h(0,b8))
o=A.x(A.y(J.W(o==null?B.e:o)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
n=s.a(d2.h(0,b8))
n=""+J.W(n==null?B.e:n)+" animals"
t.push($.b?o:n)
s=s.a(d2.h(0,"feed"))
c7=J.U(s==null?B.e:s,c7)
s=c7.$ti
c7=new A.q(c7,c7.gj(0),s.i("q<i.E>"))
o=u.t
s=s.i("i.E")
while(c7.k()){n=c7.d
n=A.d([A.e((n==null?s.a(n):n).h(0,"g"))],o)
m=A.d([10],o)
m=A.hr(A.B(A.j(n),A.j(m)),2)
n=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
t.push(m+" "+n)}c7=new A.o(b3,c8,q.$1(t))
break
case"milk.test":c7=$.b?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ae\u09be\u09a8":"Milk quality"
if(J.m(d2.h(0,"source"),"centre"))c8=$.b?"\u09b8\u0982\u0997\u09cd\u09b0\u09b9 \u0995\u09c7\u09a8\u09cd\u09a6\u09cd\u09b0\u09c7\u09b0 \u09b0\u09b8\u09bf\u09a6":"Receipt of the centre"
else c8=$.b?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Own test"
c8=A.d([c8],u.m)
if(A.ac(d2.h(0,c1))){t="\u09ab\u09cd\u09af\u09be\u099f "+A.ag(c6.$1(c1),2,l)+"%"
s="fat "+A.ag(c6.$1(c1),2,l)+"%"
c8.push($.b?t:s)}c7=new A.o("farm/vial",c7,q.$1(c8))
break
case"share.add":c7=new A.o(c2,$.b?"\u09b2\u09bf\u0982\u0995 \u09ac\u09be\u09a8\u09be\u09a8\u09cb":"Link made",r)
break
case"share.end":c7=new A.o(c2,$.b?"\u09b2\u09bf\u0982\u0995 \u09ac\u09a8\u09cd\u09a7":"Link ended",l)
break
case"treatment.save":c7=$.b?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
c7=new A.o("farm/syringe",c7,q.$1(A.d([r,A.w(d2.h(0,"medicine"))],u.m)))
break
case"unit.save":c7=$.b?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0997\u09cb\u09af\u09bc\u09be\u09b2":"Shed or barn"
c7=new A.o(c3,c7,A.w(d2.h(0,a2)))
break
case"unit.state":c7=$.b?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"State of a shed"
c7=new A.o(c3,c7,q.$1(A.d([c5.$2("units",d2.h(0,"id")),A.lb(A.t(d2.h(0,"state")))],u.m)))
break
case"item.save":c7=$.b?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing in store"
c7=new A.o(b3,c7,A.w(d2.h(0,a2)))
break
case"party.save":c7=$.b?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
c7=new A.o("ui/handshake",c7,A.w(d2.h(0,a2)))
break
case"farm.save":c7=$.b?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c7\u099f\u09bf\u0982":"Settings of the farm"
c7=new A.o("ui/gear-six",c7,A.w(d2.h(0,a2)))
break
case"task.save":c7=$.b?"\u09a8\u09bf\u099c\u09c7\u09b0 \u0995\u09be\u099c":"Own task"
c7=new A.o(c,c7,A.w(d2.h(0,"title")))
break
case"task.mark":if(J.m(d2.h(0,"state"),"done"))c7=$.b?"\u0995\u09be\u099c \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Task done"
else c7=$.b?"\u0995\u09be\u099c \u09aa\u09b0\u09c7 \u09b0\u09be\u0996\u09be":"Task put off"
c7=new A.o("ui/check-circle",c7,typeof d2.h(0,"due_on")=="string"?A.a0(A.h(d2.h(0,"due_on"))):l)
break
case"task.end":c7=new A.o(c,$.b?"\u0995\u09be\u099c \u09ac\u09be\u09a6":"Task ended",l)
break
case"file.add":c7=J.m(d2.h(0,b),"voice")?"ui/microphone":"ui/camera"
if(J.m(d2.h(0,b),"voice"))c8=$.b?"\u0995\u09a5\u09be\u09b0 \u09a8\u09cb\u099f":"Spoken note"
else c8=$.b?"\u099b\u09ac\u09bf":"Photo"
c8=new A.o(c7,c8,r)
c7=c8
break
case"file.remove":c7=new A.o("ui/trash",$.b?"\u099b\u09ac\u09bf \u09ac\u09be \u0995\u09a5\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Photo or note taken away",l)
break
case"person.save":c7=$.b?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a4\u09a5\u09cd\u09af":"Person"
c7=new A.o(c4,c7,A.w(d2.h(0,a2)))
break
case"person.stop":c7=new A.o(c4,$.b?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09aa\u09cd\u09b0\u09ac\u09c7\u09b6 \u09ac\u09a8\u09cd\u09a7":"Access ended",l)
break
case"person.pin":c7=new A.o(a6,$.b?"\u09a8\u09a4\u09c1\u09a8 PIN":"New PIN",l)
break
case"phone.remove":c7=new A.o("ui/device-mobile",$.b?"\u09ab\u09cb\u09a8 \u09ac\u09be\u09a6":"Phone removed",l)
break
case"review.decide":c7=new A.o("ui/check",$.b?"\u09b8\u09bf\u09a6\u09cd\u09a7\u09be\u09a8\u09cd\u09a4":"Decision",l)
break
case"entry.correct":c7=$.b?"\u09ad\u09c1\u09b2 \u09a0\u09bf\u0995 \u0995\u09b0\u09be":"Correction"
c7=new A.o("ui/pencil-simple-line",c7,A.w(d2.h(0,"reason")))
break
default:c7=new A.o(k,$.b?"\u09b2\u09c7\u0996\u09be":"Entry",r)
break}return c7},
kY(a){var t
switch(a){case"medicine":t=$.b?"\u0993\u09b7\u09c1\u09a7":"Medicine"
break
case"litter":t=$.b?"\u09b2\u09bf\u099f\u09be\u09b0":"Litter"
break
case"labour":t=$.b?"\u09ae\u099c\u09c1\u09b0\u09bf":"Wages"
break
case"transport":t=$.b?"\u09aa\u09b0\u09bf\u09ac\u09b9\u09a8":"Transport"
break
case"power":t=$.b?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce":"Electricity"
break
case"rent":t=$.b?"\u09ad\u09be\u09a1\u09bc\u09be":"Rent"
break
case"repair":t=$.b?"\u09ae\u09c7\u09b0\u09be\u09ae\u09a4":"Repair"
break
case"fuel":t=$.b?"\u099c\u09cd\u09ac\u09be\u09b2\u09be\u09a8\u09bf":"Fuel"
break
case"vet":t=$.b?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
case"chick":t=$.b?"\u09ac\u09be\u099a\u09cd\u099a\u09be":"Chicks"
break
case"feed":t=$.b?"\u0996\u09be\u09a6\u09cd\u09af":"Feed"
break
case"before":t=$.b?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0":"Before the app"
break
case"moved":t=$.b?"\u09b8\u09cd\u09a5\u09be\u09a8\u09be\u09a8\u09cd\u09a4\u09b0":"Moved"
break
default:t=$.b?"\u0985\u09a8\u09cd\u09af\u09be\u09a8\u09cd\u09af":"Other"
break}return t},
jG(a){var t
switch(a){case"cash":t=$.b?"\u09b9\u09be\u09a4\u09c7 \u09a8\u0997\u09a6":"Cash in hand"
break
case"bkash":t=$.b?"\u09ac\u09bf\u0995\u09be\u09b6":"bKash"
break
case"nagad":t=$.b?"\u09a8\u0997\u09a6 \u09ae\u09cb\u09ac\u09be\u0987\u09b2":"Nagad mobile"
break
default:t=$.b?"\u09ac\u09cd\u09af\u09be\u0982\u0995":"Bank"
break}return t},
lb(a){var t
switch(a){case"running":t=$.b?"\u09ae\u09c1\u09b0\u0997\u09bf \u0986\u099b\u09c7":"In use"
break
case"cleaning":t=$.b?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u099a\u09b2\u099b\u09c7":"Being cleaned"
break
case"disinfecting":t=$.b?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6 \u099a\u09b2\u099b\u09c7":"Being disinfected"
break
case"resting":t=$.b?"\u09ac\u09bf\u09b0\u09a4\u09bf \u099a\u09b2\u099b\u09c7":"Resting"
break
case"ready":t=$.b?"\u09a4\u09c8\u09b0\u09bf":"Ready"
break
default:t=$.b?"\u0996\u09be\u09b2\u09bf":"Empty"
break}return t},
hb(a){var t
switch(a){case"calf":t=$.b?"\u09ac\u09be\u099b\u09c1\u09b0":"Calf"
break
case"heifer":t=$.b?"\u09ac\u0995\u09a8\u09be":"Heifer"
break
case"served":t=$.b?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
break
case"pregnant":t=$.b?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"milking":t=$.b?"\u09a6\u09c1\u09a7\u09c7":"In milk"
break
case"dry":t=$.b?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09a8\u09cb":"Dry"
break
case"bull":t=$.b?"\u09b7\u09be\u0981\u09a1\u09bc":"Bull"
break
case"sold":t=$.b?"\u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Sold"
break
case"dead":t=$.b?"\u09ae\u09c3\u09a4":"Dead"
break
case"stolen":t=$.b?"\u099a\u09c1\u09b0\u09bf":"Stolen"
break
case"open":t=$.b?"\u0996\u09be\u09b2\u09bf":"Open"
break
default:t=$.b?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break}return t},
o4(a){var t
switch(a){case"owner":t=$.b?"\u09ae\u09be\u09b2\u09bf\u0995":"Owner"
break
case"manager":t=$.b?"\u09ae\u09cd\u09af\u09be\u09a8\u09c7\u099c\u09be\u09b0":"Manager"
break
case"worker":t=$.b?"\u0995\u09b0\u09cd\u09ae\u09c0":"Worker"
break
case"vet":t=$.b?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
default:t=$.b?"\u09b9\u09bf\u09b8\u09be\u09ac\u09b0\u0995\u09cd\u09b7\u0995":"Accountant"
break}return t},
eR:function eR(a){this.a=a},
eS:function eS(a){this.a=a},
eQ:function eQ(a){this.a=a},
eN:function eN(){},
eO:function eO(){},
eP:function eP(a,b){this.a=a
this.b=b},
eM:function eM(){},
x(a,b){var t=$.b
return t?A.jm(a,A.aT("[0-9]"),u.A.a(u.L.a(new A.h7())),null):a},
o2(a){var t=A.jm(a,A.aT("[\u09e6-\u09ef]"),u.A.a(u.L.a(new A.h9())),null),s=A.aT("[,\\s]"),r=A.lY(t,s,"")
t=A.aT("^\\d{1,15}$")
return t.b.test(r)?A.bx(r):null},
y(a){var t,s,r=""+Math.abs(a),q=r.length
if(q<=3)return(a<0?"\u2212":"")+r
q-=3
t=A.jm(B.d.A(r,0,q),A.aT("(\\d)(?=(\\d\\d)+$)"),u.A.a(u.L.a(new A.h8())),null)
s=a<0?"\u2212":""
return s+t+","+B.d.ad(r,q)},
ag(a,b,c){var t,s,r,q=[1,10,100,1000]
if(!(b>=0&&b<q.length))return A.f(q,b)
t=q[b]
s=Math.abs(a)
r=b===0?"":"."+B.d.bi(B.a.m(B.a.v(s,t)),b,"0")
q=a<0?"\u2212":""
return A.x(q+A.y(B.a.V(s,t))+r,c)},
ah(a,b){var t=b&&B.a.v(a,100)===0,s=Math.abs(a),r=t?A.x(A.y(B.a.p(s,100)),null):A.ag(s,2,null)
return(a<0?"\u2212":"")+"\u09f3"+r},
ab(a){var t=A.x(A.y(a),null)+" \u09a6\u09bf\u09a8",s=a===1?"1 day":A.x(A.y(a),null)+" days"
return $.b?t:s},
a0(a){var t,s,r,q=A.u(a),p=A.jI(q)-1
if(!(p>=0&&p<12))return A.f(B.u,p)
t=B.u[p]
p=A.x(""+A.jH(q),null)
s=t.a
r=t.b
s=$.b?s:r
return p+" "+s},
o3(a,b){var t
switch(B.a.p(A.u(b+"T00:00:00Z").K(A.u(a+"T00:00:00Z")).a,864e8)){case 0:t=$.b?"\u0986\u099c":"Today"
break
case 1:t=$.b?"\u0997\u09a4\u0995\u09be\u09b2":"Yesterday"
break
case-1:t=$.b?"\u0986\u0997\u09be\u09ae\u09c0\u0995\u09be\u09b2":"Tomorrow"
break
default:t=A.a0(a)
break}return t},
la(a){var t,s,r,q,p=A.bx(B.d.A(a,0,2)),o=B.d.ad(a,3)
if(p<4||p>=20)t="\u09b0\u09be\u09a4"
else if(p<6)t="\u09ad\u09cb\u09b0"
else{if(p<12)s="\u09b8\u0995\u09be\u09b2"
else if(p<15)s="\u09a6\u09c1\u09aa\u09c1\u09b0"
else s=p<18?"\u09ac\u09bf\u0995\u09be\u09b2":"\u09b8\u09a8\u09cd\u09a7\u09cd\u09af\u09be"
t=s}r=B.a.v(p,12)
if(r===0)r=12
s=""+r+":"
if($.b)s=t+" "+A.x(s+o,null)
else{q=p<12?"am":"pm"
q=s+o+" "+q
s=q}return s},
lk(a){var t
switch(a){case"bag":t=$.b?"\u09ac\u09b8\u09cd\u09a4\u09be":"bags"
break
case"mon":t=$.b?"\u09ae\u09a3":"maunds"
break
default:t=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
break}return t},
lj(a){var t
switch(a){case"hali":t=$.b?"\u09b9\u09be\u09b2\u09bf":"hali"
break
case"dozen":t=$.b?"\u09a1\u099c\u09a8":"dozen"
break
case"tray":t=$.b?"\u099f\u09cd\u09b0\u09c7":"trays"
break
default:t=$.b?"\u099f\u09bf":"eggs"
break}return t},
as(a){var t=u.t,s=A.d([a],t)
t=A.d([10],t)
t=A.hr(A.B(A.j(s),A.j(t)),2)
s=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
return t+" "+s},
bJ(a){var t=u.t,s=A.d([a],t)
t=A.d([100],t)
t=A.hr(A.B(A.j(s),A.j(t)),1)
s=$.b?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return t+" "+s},
hr(a,b){var t=b===1?10:100
if(B.a.v(a,t)===0)return A.x(A.y(B.a.V(a,t)),null)
if(b===2&&B.a.v(a,10)===0)return A.ag(B.a.p(a,10),1,null)
return A.ag(a,b,null)},
h7:function h7(){},
h9:function h9(){},
h8:function h8(){},
cz:function cz(a){this.a=a},
ar(a){var t
u.g.a(a)
t=a==null?B.e:a
return J.U(t,u.P)},
jP(d2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1="id",c2="placed_on",c3=864e8,c4="unit_id",c5="batch_id",c6="animal_id",c7=u.P,c8=c7.a(d2.h(0,"me")),c9=u.j.a(c8.h(0,"can")),d0=A.h(d2.h(0,"today")),d1=J.K(c9)
if(!d1.C(c9,"daily"))return A.d([],u.X)
t=c7.a(d2.h(0,"farm")).h(0,"settings")
s=u.f
r=s.b(t)?t:B.f
q=A.ar(d2.h(0,"marks"))
p=A.d([],u.X)
if(J.m(c7.a(d2.h(0,"farm")).h(0,"mode"),"easy")){o=u.g.a(r.h(0,"extras"))
n=J.e2(o==null?B.e:o,"weigh")}else n=!0
m=new A.hi(q,d0,p)
for(o=A.ar(d2.h(0,"batches")),l=o.$ti,o=new A.q(o,o.gj(0),l.i("q<i.E>")),k=u.N,j=u.ab,i=u.g,h=u.b1,g=d0+"T00:00:00Z",l=l.i("i.E");o.k();){f=o.d
if(f==null)f=l.a(f)
if(!B.fl.C(0,f.h(0,"state")))continue
e=A.h(f.h(0,c1))
d=A.lg(f,d0)
if(d.length!==0)m.$4$about$n("missing:"+e,B.b.gF(d),e,d.length)
if(!A.lf(f).C(0,d0)){c=A.w(r.h(0,"time_daily"))
if(c==null)c="07:00"
m.$4$about$time("daily:"+e,d0,e,c)}c=A.w(c7.a(f.h(0,"figures")).h(0,"avg_on"))
if(c==null)c=A.h(f.h(0,c2))
b=A.r(r.h(0,"weigh_days"))
if(b==null)b=7
a=B.d.A(A.u(c+"T00:00:00Z").H(864e8*b).G(),0,10)
if(n){if(a===d0)c=0
else c=a<d0?-1:1
c=c<=0}else c=!1
if(c)m.$3$about("weigh:"+e,a,e)
a0=s.b(f.h(0,"plan"))?s.a(f.h(0,"plan")):B.f
a1=A.h(f.h(0,c2))
f=A.u(g)
c=a1+"T00:00:00Z"
b=A.u(c)
a2=B.a.p(f.b-b.b+1000*(f.a-b.a),c3)
b=A.d([],h)
f=i.a(a0.h(0,"widen"))
f=J.a2(f==null?B.e:f)
while(f.k())b.push(new A.bL(A.e(f.gn()),null))
f=A.d([],h)
a3=i.a(a0.h(0,"light"))
a3=J.U(a3==null?B.e:a3,s)
a4=a3.$ti
a3=new A.q(a3,a3.gj(0),a4.i("q<i.E>"))
a4=a4.i("i.E")
while(a3.k()){a5=a3.d
if(a5==null)a5=a4.a(a5)
f.push(new A.bL(A.e(a5.h(0,"day")),A.r(a5.h(0,"min"))))}a6=A.v(["widen",b,"light",f],k,j)
for(f=new A.bh(a6,a6.r,a6.e,A.E(a6).i("bh<1,2>"));f.k();){b=f.d
a7=b.a
b=J.mr(b.b,new A.hj(a2))
a8=A.a5(b,b.$ti.i("k.E"))
if(a8.length===0)continue
a9=B.b.aP(a8,new A.hk())
m.$4$about$n(a7+":"+e,B.d.A(A.u(c).H(864e8*a9.a).G(),0,10),e,a9.b)}}for(s=A.ar(d2.h(0,"units")),o=s.$ti,s=new A.q(s,s.gj(0),o.i("q<i.E>")),o=o.i("i.E");s.k();){l=s.d
if(l==null)l=o.a(l)
b0=A.w(l.h(0,"rest_until"))
j=!1
if(J.m(l.h(0,"state"),"resting"))if(b0!=null){if(b0===d0)j=0
else j=b0<d0?-1:1
j=j<=0}if(j)m.$3$about("rest:"+A.t(l.h(0,c1)),b0,A.h(l.h(0,c1)))}for(s=A.ar(d2.h(0,"plans")),o=s.$ti,s=new A.q(s,s.gj(0),o.i("q<i.E>")),o=o.i("i.E"),l=u.z;s.k();){j=s.d
if(j==null)j=o.a(j)
b1=A.h(j.h(0,"place_on"))
b2=B.d.A(A.u(b1+"T00:00:00Z").H(-6048e8).G(),0,10)
if(b1===d0)h=0
else h=b1<d0?-1:1
if(h<=0)m.$4$about$n("place:"+A.t(j.h(0,c1)),b1,A.w(j.h(0,c4)),A.e(j.h(0,"birds")))
else{if(b2===d0)h=0
else h=b2<d0?-1:1
if(h<=0){h=A.t(j.h(0,c1))
f=A.w(j.h(0,c4))
j=A.e(j.h(0,"birds"))
m.$5$about$more$n("book:"+h,b2,f,A.v(["on",b1],k,l),j)}}}for(s=A.ar(d2.h(0,"hatches")),o=s.$ti,s=new A.q(s,s.gj(0),o.i("q<i.E>")),o=o.i("i.E");s.k();){j=s.d
if(j==null)j=o.a(j)
if(j.h(0,"hatched_on")!=null)continue
h=A.h(j.h(0,"set_on"))
f=A.e(j.h(0,"days"))
b3=B.d.A(A.u(h+"T00:00:00Z").H(864e8*f).G(),0,10)
f=A.h(j.h(0,"set_on"))
h=A.e(j.h(0,"check_day"))
b4=B.d.A(A.u(f+"T00:00:00Z").H(864e8*h).G(),0,10)
if(b3===d0)h=0
else h=b3<d0?-1:1
if(h<=0){h=A.t(j.h(0,c1))
f=A.e(j.h(0,"eggs"))
m.$4$more$n("hatch:"+h,b3,A.v(["title",j.h(0,"name")],k,l),f)}else{if(b4===d0)h=0
else h=b4<d0?-1:1
if(h<=0&&j.h(0,"checked_on")==null){h=A.t(j.h(0,c1))
f=A.e(j.h(0,"eggs"))
m.$4$more$n("candle:"+h,b4,A.v(["title",j.h(0,"name")],k,l),f)}}}s=A.ar(d2.h(0,"animals"))
o=s.$ti
b5=new A.C(s,o.i("z(i.E)").a(new A.hl()),o.i("C<i.E>")).gj(0)
if(b5>0)for(b6=0;b6<2;++b6){s={}
o=B.aR[b6]
s.a=null
s.a=o.a
b7=o.b
o=i.a(d2.h(0,"milk"))
o=J.U(o==null?B.e:o,c7)
if(!o.a9(o,new A.hm(s,d0))){s=s.a
o=A.w(r.h(0,"time_"+s))
if(o==null)o=b7
m.$4$n$time("milk:"+s,d0,b5,o)}}A.o9(d2,r,m)
for(c7=A.ar(d2.h(0,"items")),s=c7.$ti,c7=new A.q(c7,c7.gj(0),s.i("q<i.E>")),s=s.i("i.E");c7.k();){o=c7.d
if(o==null)o=s.a(o)
j=A.e(o.h(0,"in_store"))
i=A.r(o.h(0,"use_per_day"))
if(i==null)i=0
if(i>0)b8=B.a.V(j>0?j:0,i)
else b8=null
if(J.m(o.h(0,"kind"),"feed")&&b8!=null&&b8<=3)m.$4$about$n("feed_low:"+A.t(o.h(0,c1)),d0,A.h(o.h(0,c1)),b8)}for(c7=A.ar(d2.h(0,"holds")),s=c7.$ti,c7=new A.q(c7,c7.gj(0),s.i("q<i.E>")),o=u.s,s=s.i("i.E");c7.k();){j=c7.d
if(j==null)j=s.a(j)
i=A.d([],o)
for(b6=0;b6<3;++b6){b9=B.dQ[b6]
h=b9+"_days"
f=A.r(j.h(0,h))
if((f==null?0:f)>0){f=A.h(j.h(0,"last_dose_on"))
f=A.jt(A.r(j.h(0,h)),f).a===d0
h=f}else h=!1
if(h)i.push(b9)}if(i.length!==0){h=A.t(j.h(0,c1))
f=j.h(0,c5)
m.$4$about$more("hold_ends:"+h,d0,A.w(f==null?j.h(0,c6):f),A.v(["what",i],k,l))}}for(c7=A.ar(d2.h(0,"tasks")),s=c7.$ti,c7=new A.q(c7,c7.gj(0),s.i("q<i.E>")),s=s.i("i.E");c7.k();){o=c7.d
if(o==null)o=s.a(o)
if(o.h(0,"for_id")!=null&&!J.m(o.h(0,"for_id"),c8.h(0,c1))&&!d1.C(c9,"accept"))continue
a=A.h(o.h(0,"due_on"))
c0=A.r(o.h(0,"repeat_days"))
if(c0!=null){if(a===d0)j=0
else j=a<d0?-1:1
j=j<0}else j=!1
if(j){j=A.u(g)
i=a+"T00:00:00Z"
h=A.u(i)
h=B.a.V(B.a.p(j.b-h.b+1000*(j.a-h.a),c3),c0)
a=B.d.A(A.u(i).H(864e8*(h*c0)).G(),0,10)}if(a===d0)j=0
else j=a<d0?-1:1
if(j<=0){j=A.t(o.h(0,c1))
i=A.w(o.h(0,"time"))
h=o.h(0,c4)
if(h==null)h=o.h(0,c5)
h=A.w(h==null?o.h(0,c6):h)
f=A.R(k,l)
f.l(0,"title",o.h(0,"title"))
o=o.h(0,"group")
if(o!=null)f.l(0,"group",o)
m.$5$about$more$time("own:"+j,a,h,f,i)}}B.b.M(p,new A.hn(new A.ho()))
return p},
o9(c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3="animal_id",b4="served_on",b5="state",b6="id",b7=864e8,b8="calved_on",b9=A.h(c5.h(0,"today")),c0=new A.hg(b9),c1=u.N,c2=u.P,c3=A.R(c1,c2),c4=A.R(c1,c1)
for(t=A.ar(c5.h(0,"services")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
q=A.h(r.h(0,b3))
p=A.h(r.h(0,b4))
o=c4.h(0,q)
if(o==null)o=""
if(o===p)o=0
else o=o<p?-1:1
if(o<0)c4.l(0,q,p)
if(r.h(0,"ended_on")==null&&B.E.C(0,r.h(0,b5)))c3.l(0,q,r)}for(t=A.ar(c5.h(0,"animals")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E"),r=b9+"T00:00:00Z",o=u.z,n=u.g,m=u.s,l=u.f;t.k();){k=t.d
if(k==null)k=s.a(k)
j=A.w(k.h(0,"species"))
i=A.jC(c6,j==null?"cow":j)
h=A.h(k.h(0,b6))
if(J.m(k.h(0,b5),"calf")){g=l.b(k.h(0,"care"))?l.a(k.h(0,"care")):B.f
f=A.w(k.h(0,"born_on"))
k=A.d([],m)
if(g.h(0,"colostrum_min")==null)k.push("colostrum")
if(g.h(0,"navel_on")==null)k.push("navel")
if(f==null)continue
j=A.u(r)
e=f+"T00:00:00Z"
d=A.u(e)
c=B.a.p(j.b-d.b+1000*(j.a-d.a),b7)
b=A.r(c6.h(0,"wean_days"))
if(c<=3&&k.length!==0)c7.$4$about$more("calf:"+h,f,h,A.v(["what",k],c1,o))
if(b!=null&&c>=b)c7.$4$about$n("wean:"+h,B.d.A(A.u(e).H(864e8*b).G(),0,10),h,c)
continue}if(!J.m(k.h(0,"sex"),"f"))continue
a=c3.h(0,h)
a0=A.w(k.h(0,b8))
if(a==null){a1=c4.h(0,h)
if(a1==null)a1=""
j=n.a(k.h(0,"events"))
j=J.U(j==null?B.e:j,c2)
e=j.$ti
j=new A.q(j,j.gj(0),e.i("q<i.E>"))
e=e.i("i.E")
while(j.k()){d=j.d
if(d==null)d=e.a(d)
if(J.m(d.h(0,"kind"),"heat")){a2=A.h(d.h(0,"on"))
if(a2===a1)a2=0
else a2=a2<a1?-1:1
a2=a2>0}else a2=!1
if(a2)a1=A.h(d.h(0,"on"))}j=a0==null
if(!j){e=A.u(r)
d=A.u(a0+"T00:00:00Z")
a3=B.a.p(e.b-d.b+1000*(e.a-d.a),b7)>=i.a[4]}else a3=!0
if(a1!==""){j=j?"":a0
if(a1===j)j=0
else j=a1<j?-1:1
j=j>=0&&a3&&i.a[1]!=null}else j=!1
if(j){j=i.a[1]
j.toString
a4=A.js(j,B.d.A(A.u(r).H(-864e8).G(),0,10),a1)
j=B.d.A(A.u(r).H(b7).G(),0,10)
if(a4===j)j=0
else j=a4<j?-1:1
if(j<=0){if(a4===b9)j=0
else j=a4<b9?-1:1
j=j<0?a4:b9
c7.$4$about$more("heat:"+h,j,h,A.v(["on",a4],c1,o))}}}else{a5=A.h(a.h(0,b4))
if(!J.m(a.h(0,b5),"pregnant")){j=i.a
e=j[1]
a6=e==null?null:B.d.A(A.u(a5+"T00:00:00Z").H(864e8*e).G(),0,10)
j=j[0]
a7=j==null?null:B.d.A(A.u(a5+"T00:00:00Z").H(864e8*j).G(),0,10)
if(a7!=null&&c0.$1(a7)){if(J.m(a.h(0,b5),"waiting")){j=A.t(a.h(0,b6))
e=A.u(r)
d=A.u(a5+"T00:00:00Z")
c7.$4$about$n("pregnancy:"+j,a7,h,B.a.p(e.b-d.b+1000*(e.a-d.a),b7))}}else{j=!1
if(a6!=null)if(c0.$1(a6)){j=A.u(r)
e=A.u(a6+"T00:00:00Z")
e=B.a.p(j.b-e.b+1000*(j.a-e.a),b7)<=3
j=e}if(j)c7.$3$about("return:"+A.t(a.h(0,b6)),a6,h)}}else{j=i.a
e=j[3]
if(e!=null){a8=B.d.A(A.u(a5+"T00:00:00Z").H(864e8*e).G(),0,10)
e=a8+"T00:00:00Z"
d=A.u(e)
a2=A.u(r)
a9=B.a.p(d.b-a2.b+1000*(d.a-a2.a),b7)
if(J.m(k.h(0,b5),"milking")&&j[2]!=null){j=j[2]
j.toString
b0=B.d.A(A.u(e).H(864e8*-j).G(),0,10)
if(c0.$1(b0))c7.$4$about$n("dry:"+h,b0,h,a9)}b1=B.d.A(A.u(e).H(-12096e8).G(),0,10)
if(c0.$1(b1))c7.$5$about$more$n("calve:"+A.t(a.h(0,b6)),b1,h,A.v(["on",a8],c1,o),a9)}}}if(J.m(k.h(0,b5),"milking")){k=n.a(c5.h(0,"milk"))
k=J.U(k==null?B.e:k,c2)
j=A.r(c6.h(0,"signal_percent"))
b2=A.oa(k,h,b9,j==null?15:j)
if(b2!=null)c7.$4$about$n("milk_drop:"+h,b9,h,b2)}}for(c1=A.ar(c5.h(0,"calvings")),c2=c1.$ti,c1=new A.q(c1,c1.gj(0),c2.i("q<i.E>")),c2=c2.i("i.E");c1.k();){t=c1.d
if(t==null)t=c2.a(t)
if(J.m(t.h(0,"placenta"),"waiting")){s=A.t(t.h(0,b6))
r=A.h(t.h(0,b8))
o=A.w(t.h(0,"time"))
c7.$4$about$time("placenta:"+s,r,A.h(t.h(0,b3)),o)}}},
oa(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=null,j=u.N,i=u.S,h=A.R(j,i),g=A.R(j,i)
for(j=a.$ti,t=new A.q(a,a.gj(0),j.i("q<i.E>")),s=u.f,j=j.i("i.E");t.k();){r=t.d
if(r==null)r=j.a(r)
q=A.h(r.h(0,"on"))
p=s.b(r.h(0,"cows"))?A.r(s.a(r.h(0,"cows")).h(0,b)):k
if(p!=null){if(q===c)r=0
else r=q<c?-1:1
r=r>=0}else r=!0
if(r)continue
r=h.h(0,q)
h.l(0,q,(r==null?0:r)+p)
r=g.h(0,q)
g.l(0,q,(r==null?0:r)+1)}o=A.N(c,-1)
n=new A.aw(g,g.$ti.i("aw<2>")).L(0,0,new A.hh(),i)
if(h.h(0,o)!=null){j=g.h(0,o)
j.toString
j=j<n}else j=!0
if(j)return k
j=h.h(0,o)
j.toString
i=A.d([],u.bN)
for(t=o+"T00:00:00Z",m=7;m>0;--m){l=B.d.A(A.u(t).H(864e8*-m).G(),0,10)
s=g.h(0,l)
i.push((s==null?0:s)===n?h.h(0,l):k)}j=A.ks(i,d,j).a
if(j[3]==="low"){j=j[1]
j.toString
i=u.t
j=A.d([-j],i)
i=A.d([10],i)
i=A.B(A.j(j),A.j(i))
j=i}else j=k
return j},
lg(a,b){var t,s,r=A.lf(a),q=A.N(b,-30),p=a.h(0,"counted_from"),o=A.h(p==null?a.h(0,"placed_on"):p)
p=A.d([],u.s)
t=B.d.u(o,q)>0?o:q
for(;;){if(t===b)s=0
else s=t<b?-1:1
if(!(s<0))break
if(!r.C(0,t))p.push(t)
t=B.d.A(A.u(t+"T00:00:00Z").H(864e8).G(),0,10)}return p},
lf(a){var t,s,r,q=A.kW(u.N)
for(t=A.ar(a.h(0,"days")),s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
if(J.m(r.h(0,"written"),!0))q.q(0,A.h(r.h(0,"on")))}return q},
hi:function hi(a,b,c){this.a=a
this.b=b
this.c=c},
hj:function hj(a){this.a=a},
hk:function hk(){},
hl:function hl(){},
hm:function hm(a,b){this.a=a
this.b=b},
ho:function ho(){},
hn:function hn(a){this.a=a},
hg:function hg(a){this.a=a},
hh:function hh(){},
fR:function fR(a){this.a=a
this.b=0},
nU(a){var t=$.kb()
if(t.b.test(a))return A.d([A.nW(a)],u.v)
t=$.m3()
if(t.b.test(a)){if(!B.d.C(a,t))A.V(A.b_(a.length>10?B.d.A(a,0,10)+"...":a,"alphaNumeric","String does not contain valid ALPHA-NUM character set"))
return A.d([new A.dz(a)],u.v)}t=new A.bB(a)
if(t.a9(t,new A.fT()))return A.d([new A.dA(26),new A.co(B.t.bb(a))],u.v)
return A.d([new A.co(B.t.bb(a))],u.v)},
nW(a){var t,s,r,q,p,o,n=$.kb()
if(!n.b.test(a))throw A.l(A.b_(a.length>10?B.d.A(a,0,10)+"...":a,"numberString","string can only contain digits 0-9"))
n=a.length
t=new Uint8Array(n)
for(s=new A.bB(a),r=u.e8,s=new A.q(s,s.gj(0),r.i("q<i.E>")),r=r.i("i.E"),q=0;s.k();q=o){p=s.d
if(p==null)p=r.a(p)
o=q+1
if(!(q<n))return A.f(t,q)
t[q]=p-48}return new A.dB(t)},
fT:function fT(){},
co:function co(a){this.b=a},
dB:function dB(a){this.a=a},
dz:function dz(a){this.a=a},
fQ:function fQ(){},
dA:function dA(a){this.a=a},
fU:function fU(a,b){this.a=a
this.b=b},
fu:function fu(a,b){this.a=a
this.b=b},
bH:function bH(a,b,c){this.c=a
this.a=b
this.b=c},
jJ(a,b){var t,s,r,q,p
for(t=a.a,s=t.length,r=0,q=0;q<t.length;t.length===s||(0,A.Q)(t),++q){p=t[q]
r+=4+p.gae().aR(b)+p.gY(p)}return r},
fV:function fV(a){this.a=a},
fW(a,b){var t,s,r,q,p,o=a.length,n=0
for(;;){if(!(n<o&&a[n]===0))break;++n}t=o-n
s=t+b
r=new Uint8Array(s)
for(q=0;q<t;++q){p=q+n
if(!(p<o))return A.f(a,p)
p=a[p]
if(!(q<s))return A.f(r,q)
r[q]=p}return new A.dC(r)},
dC:function dC(a){this.a=a},
nT(a,b,c){var t,s,r,q,p,o
if(c<1||c>40)A.V(A.a1(c,1,40,"minTypeNumber",null))
t=A.jJ(b,1)
s=A.jJ(b,10)
r=A.jJ(b,27)
for(q=c;q<=40;++q){p=A.l6(q,a)
A:{if(q<10){o=t
break A}if(q<27){o=s
break A}o=r
break A}if(o<=p)return q}throw A.l(new A.fu(r,A.l6(40,a)))},
oI(a,b,c){var t,s,r,q,p,o,n,m,l,k=A.nX(a,b)
for(t=k.length,s=0,r=0;r<t;++r)s+=k[r].b*8
q=new A.fR(new Uint8Array(32))
for(p=0;p<c.length;++p){o=c[p]
q.P(o.gae().c,4)
q.P(o.gj(o),o.gae().aR(a))
o.an(q)}if(q.b+4<=s)q.P(0,4)
n=8-B.a.v(q.b,8)
if(n<8)q.P(0,n)
for(m=0;;m=l){if(q.b>=s)break
l=m+1
q.P((m&1)===0?236:17,8)}return A.oH(q,k)},
oH(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a1.length,d=u.w,c=A.cg(e,null,!1,d),b=a1.length,a=A.cg(b,null,!1,d)
for(t=0,s=0,r=0,q=0;d=a1.length,q<d;++q,t=n){d=a1[q]
p=d.b
o=d.a-p
s=Math.max(s,p)
r=Math.max(r,o)
d=a0.a
n=t+p
m=new Uint8Array(d.subarray(t,A.lH(t,n,d.length)))
B.b.l(c,q,m)
B.b.l(a,q,A.oG(m,o))}for(l=0,k=0;k<d;++k)l+=a1[k].a
j=new Uint8Array(l)
for(i=0,k=0;k<s;++k)for(q=0;q<d;++q){if(!(q<e))return A.f(c,q)
m=c[q]
if(k<m.length){h=i+1
g=m[k]
if(!(i>=0&&i<l))return A.f(j,i)
j[i]=g
i=h}}for(k=0;k<r;++k)for(q=0;q<d;++q){if(!(q<b))return A.f(a,q)
f=a[q]
if(k<f.length){h=i+1
e=f[k]
if(!(i>=0&&i<l))return A.f(j,i)
j[i]=e
i=h}}return j},
oG(a,b){var t,s,r,q,p,o=A.oO(b),n=o.a.length-1,m=A.fW(a,n).c7(o),l=new Uint8Array(n)
for(t=m.a,s=t.length,r=0;r<n;++r){q=r+s-n
if(q>=0){if(!(q<s))return A.f(t,q)
p=t[q]}else p=0
if(!(r<n))return A.f(l,r)
l[r]=p}return l},
oO(a){var t,s=u.t,r=A.fW(A.d([1],s),0)
for(t=0;t<a;++t)r=r.c8(A.fW(A.d([1,$.e_()[B.a.v(t,255)]],s),0))
return r},
fS:function fS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
nV(a){var t,s,r,q,p,o,n,m,l,k,j,i=a.c,h=a.a,g=a.b,f=i*i,e=new Uint8Array(f),d=new A.cp(i,h,g,e)
B.h.c1(e,0,f,0)
d.aE(0,0)
t=i-7
d.aE(t,0)
d.aE(0,t)
d.bL()
d.bM()
d.b5(0,!0)
if(h>=7)d.b6(!0)
s=new Uint8Array(f)
B.h.ai(s,0,f,e)
t=A.l5(a,0,s)
r=a.e
if(r==null){r=A.oI(h,g,a.d.a)
a.sbv(r)}t.bE(r)
q=new Uint8Array(f)
for(p=17976931348623157e292,o=0,n=null,m=0;m<8;++m){B.h.ai(q,0,f,s)
l=new A.cp(i,h,g,q)
l.bs(m,e)
k=A.pa(l)
if(k<p){if(n==null)n=new Uint8Array(f)
B.h.ai(n,0,f,q)
o=m
p=k}}n.toString
j=A.l5(a,o,n)
j.b5(o,!1)
if(j.b>=7)j.b6(!1)
return j},
l5(a,b,c){return new A.cp(a.c,a.a,a.b,c)},
pa(a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a7.a,a6=a7.e
for(t=a5-1,s=a6.length,r=a5-6,q=2*a5,p=3*a5,o=4*a5,n=5*a5,m=6*a5,l=0,k=0,j=0;j<a5;++j){i=j*a5
for(h=j<t,g=j>0,f=j<r,e=0;e<a5;++e){d=i+e
if(!(d<s))return A.f(a6,d)
c=a6[d]
b=c===2
if(b)++k
if(g){a=d-a5
if(e>0){a0=a-1
if(!(a0>=0))return A.f(a6,a0)
a0=a6[a0]===c}else a0=!1
a1=a0?1:0
if(!(a>=0))return A.f(a6,a)
if(a6[a]===c)++a1
if(e<t&&a6[a+1]===c)++a1}else a1=0
a0=e>0
if(a0){a2=d-1
if(!(a2>=0))return A.f(a6,a2)
a2=a6[a2]===c}else a2=!1
if(a2)++a1
a2=e<t
if(a2){a3=d+1
if(!(a3<s))return A.f(a6,a3)
a3=a6[a3]===c}else a3=!1
if(a3)++a1
if(h){a4=d+a5
if(a0){a0=a4-1
if(!(a0<s))return A.f(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1
if(!(a4<s))return A.f(a6,a4)
if(a6[a4]===c)++a1
if(a2){a0=a4+1
if(!(a0<s))return A.f(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1}if(a1>5)l+=3+a1-5
if(h&&a2){a0=d+1
if(!(a0<s))return A.f(a6,a0)
a2=!1
if(c===a6[a0]){a0=d+a5
if(!(a0<s))return A.f(a6,a0)
if(c===a6[a0]){++a0
if(!(a0<s))return A.f(a6,a0)
a0=c===a6[a0]}else a0=a2}else a0=a2
if(a0)l+=3}if(b){b=!1
if(e<r){a0=d+1
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===1){a0=d+2
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===2){a0=d+3
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===2){a0=d+4
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===2){a0=d+5
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===1){b=d+6
if(!(b<s))return A.f(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40
b=!1
if(f){a0=d+a5
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===1){a0=d+q
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===2){a0=d+p
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===2){a0=d+o
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===2){a0=d+n
if(!(a0<s))return A.f(a6,a0)
if(a6[a0]===1){b=d+m
if(!(b<s))return A.f(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40}}}return l+Math.abs(100*k/a5/a5-50)/5*10},
oT(a){var t
switch(a){case 0:t=new A.iZ()
break
case 1:t=new A.j_()
break
case 2:t=new A.j0()
break
case 3:t=new A.j1()
break
case 4:t=new A.j2()
break
case 5:t=new A.j3()
break
case 6:t=new A.j4()
break
case 7:t=new A.j5()
break
default:t=A.V(A.b_(a,"maskPattern","Invalid mask pattern"))}return t},
cp:function cp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=d},
iZ:function iZ(){},
j_:function j_(){},
j0:function j0(){},
j1:function j1(){},
j2:function j2(){},
j3:function j3(){},
j4:function j4(){},
j5:function j5(){},
nX(a,b){var t,s,r,q,p,o,n,m=A.lK(a,b),l=m.length,k=l/3|0,j=A.d([],u.fh)
for(t=0;t<k;++t){s=t*3
if(!(s<l))return A.f(m,s)
r=m[s]
q=s+1
if(!(q<l))return A.f(m,q)
p=m[q]
s+=2
if(!(s<l))return A.f(m,s)
o=m[s]
for(n=0;n<r;++n)B.b.q(j,new A.dD(p,o))}return j},
l6(a,b){var t,s,r,q,p=A.lK(a,b),o=p.length,n=o/3|0
for(t=0,s=0;s<n;++s){r=s*3
if(!(r<o))return A.f(p,r)
q=p[r]
r+=2
if(!(r<o))return A.f(p,r)
t+=q*p[r]*8}return t},
lK(a,b){var t
switch(b.a){case 1:t=(a-1)*4
if(!(t>=0&&t<160))return A.f(B.i,t)
t=B.i[t]
break
case 0:t=(a-1)*4+1
if(!(t>=0&&t<160))return A.f(B.i,t)
t=B.i[t]
break
case 3:t=(a-1)*4+2
if(!(t>=0&&t<160))return A.f(B.i,t)
t=B.i[t]
break
case 2:t=(a-1)*4+3
if(!(t>=0&&t<160))return A.f(B.i,t)
t=B.i[t]
break
default:t=null}return t},
dD:function dD(a,b){this.a=a
this.b=b},
dV(){var t=u.Y.a($.J.h(0,"farm"))
t=t==null?null:t.h(0,"settings")
return new A.cz(u.f.b(t)?t:B.f)},
lQ(a){return A.v(["icon",a.a,"title",a.b,"under",a.c],u.N,u.z)},
pg(a){var t,s=$.J.h(0,"standards")
A:{if(u.f.b(s)){t=u.c9.a(s.h(0,A.t(a.h(0,"standard_id"))))
break A}t=null
break A}return t},
qg(){var t,s=new A.jk()
if(typeof s=="function")A.V(A.bW("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.oF,s)
t[$.k9()]=s
v.G.farmCore=t},
hL:function hL(){},
hM:function hM(){},
hN:function hN(){},
hY:function hY(){},
i8:function i8(){},
ik:function ik(){},
iw:function iw(){},
iH:function iH(){},
iS:function iS(){},
iW:function iW(){},
iX:function iX(){},
hO:function hO(){},
hP:function hP(){},
hQ:function hQ(){},
hR:function hR(){},
hS:function hS(){},
hT:function hT(){},
hU:function hU(){},
hV:function hV(){},
hW:function hW(){},
hX:function hX(){},
hZ:function hZ(){},
i_:function i_(){},
i0:function i0(){},
i1:function i1(){},
i2:function i2(){},
i3:function i3(){},
i4:function i4(){},
i5:function i5(){},
i6:function i6(){},
i7:function i7(){},
i9:function i9(){},
ia:function ia(){},
ib:function ib(){},
ic:function ic(){},
id:function id(){},
ie:function ie(){},
ig:function ig(){},
ih:function ih(){},
ii:function ii(){},
ij:function ij(){},
il:function il(){},
im:function im(){},
io:function io(){},
ip:function ip(){},
iq:function iq(){},
ir:function ir(){},
is:function is(){},
it:function it(){},
iu:function iu(){},
iv:function iv(){},
ix:function ix(){},
iy:function iy(){},
iz:function iz(){},
iA:function iA(){},
iB:function iB(){},
iC:function iC(){},
iD:function iD(){},
iE:function iE(){},
iF:function iF(){},
iG:function iG(){},
iI:function iI(){},
iJ:function iJ(){},
iK:function iK(){},
iL:function iL(){},
iM:function iM(){},
iN:function iN(){},
iO:function iO(){},
iP:function iP(){},
iQ:function iQ(){},
iR:function iR(){},
iT:function iT(){},
iU:function iU(){},
iV:function iV(){},
jk:function jk(){},
lZ(a){return v.mangledGlobalNames[a]},
oF(a,b,c,d){u.Z.a(a)
A.e(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
po(a,b){var t,s,r,q,p,o,n,m,l,k,j
switch(a){case"batchResult":t=A.e(b.h(0,"placed"))
s=A.e(b.h(0,"ageDays"))
r=A.e(b.h(0,"feedG"))
q=A.e(b.h(0,"costP"))
p=A.d([],u.ae)
for(o=J.a2(u.R.a(b.h(0,"sales")));o.k();){n=o.gn()
m=J.K(n)
l=A.e(m.h(n,"birds"))
k=A.e(m.h(n,"weightG"))
p.push(new A.cR(A.e(m.h(n,"amountP")),l,k))}t=A.mF(s,q,r,t,p).a
return A.v(["birds",t[0],"weightG",t[6],"incomeP",t[4],"profitP",t[5],"fcrX100",t[3],"epef",t[2],"costPerKgP",t[1]],u.N,u.I)
case"keepOneDay":j=u.eq.a(A.bR(A.pF(),b))
return A.v(["gainP",j.b,"advice",j.a],u.N,u.K)
case"breedingDates":j=u.a5.a(A.bR(A.ps(),b))
t=u.N
return A.v(["returnCheck",j.c,"dryOff",j.b,"calving",j.a],t,t)
case"openDays":j=u.bP.a(A.bR(A.pK(),b))
return A.v(["open",j.b,"lost",j.a],u.N,u.S)
case"serveAt":j=u.cI.a(A.bR(A.pP(),b))
return A.v(["on",j.b,"minute",j.a],u.N,u.K)
case"creditCost":j=u.dX.a(A.bR(A.pu(),b))
return A.v(["extraP",j.a,"percentX10",j.b,"yearPercent",j.c],u.N,u.I)
case"withdrawal":j=u.fc.a(A.bR(A.pT(),b))
return A.v(["known",j.c,"heldThrough",j.b,"freeFrom",j.a],u.N,u.O)
case"trend":t=A.e(b.h(0,"today"))
t=A.ks(A.ch(u.R.a(b.h(0,"last7")),!0,u.I),A.e(b.h(0,"limitPercent")),t).a
return A.v(["average",t[0],"changeX10",t[1],"signal",t[3],"estimated",t[2]],u.N,u.O)
case"split":return A.mW(A.e(b.h(0,"amountP")),A.ch(u.R.a(b.h(0,"weights")),!0,u.S))
case"milkUnexplained":return A.e(b.h(0,"totalMl"))-A.bc(A.ch(u.R.a(b.h(0,"usedMl")),!0,u.S))}t=$.mh().h(0,a)
t.toString
return A.bR(t,b)},
bR(a,b){var t,s,r=A.R(u.h,u.z)
for(t=b.ga3(),t=t.gt(t);t.k();){s=t.gn()
r.l(0,new A.aV(s.a),s.b)}r=A.pj(r)
return A.nO(a,B.e,r)},
kL(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.d([],u.X)
for(t=a.$ti,s=new A.q(a,a.gj(0),t.i("q<i.E>")),r=c!=null,t=t.i("i.E"),q=b!=null,p=e+"_days";s.k();){o=s.d
if(o==null)o=t.a(o)
if(!(r&&J.m(o.h(0,"batch_id"),c)))n=q&&J.m(o.h(0,"animal_id"),b)
else n=!0
m=!1
if(n){n=A.h(o.h(0,"starts_on"))
if(n===d)n=0
else n=n<d?-1:1
if(n<=0){n=A.h(o.h(0,"last_dose_on"))
m=A.r(o.h(0,p))
if(m!=null){n=B.d.A(A.u(n+"T00:00:00Z").H(864e8*m).G(),0,10)
if(d===n)n=0
else n=d<n?-1:1
n=n<=0}else n=!0}else n=m}else n=m
if(n)l.push(o)}return l},
kU(a){var t
A:{if("broiler"===a){t=$.b?"\u09ac\u09cd\u09b0\u09af\u09bc\u09b2\u09be\u09b0":"Broiler"
break A}if("sonali"===a){t=$.b?"\u09b8\u09cb\u09a8\u09be\u09b2\u09c0":"Sonali"
break A}if("layer"===a){t=$.b?"\u09b2\u09c7\u09af\u09bc\u09be\u09b0":"Layer"
break A}if("cock"===a){t=$.b?"\u0995\u0995":"Cockerel"
break A}if("duck"===a){t=$.b?"\u09b9\u09be\u0981\u09b8":"Duck"
break A}if("quail"===a){t=$.b?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break A}if("turkey"===a){t=$.b?"\u099f\u09be\u09b0\u09cd\u0995\u09bf":"Turkey"
break A}if("pigeon"===a){t=$.b?"\u0995\u09ac\u09c1\u09a4\u09b0":"Pigeon"
break A}if("dairy"===a||"cow"===a){t=$.b?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u0997\u09be\u09ad\u09c0":"Dairy cow"
break A}if("fattening"===a){t=$.b?"\u0997\u09b0\u09c1 \u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Beef fattening"
break A}if("buffalo"===a){t=$.b?"\u09ae\u09b9\u09bf\u09b7":"Buffalo"
break A}if("goat"===a){t=$.b?"\u099b\u09be\u0997\u09b2":"Goat"
break A}t=$.b?"\u09ad\u09c7\u09a1\u09bc\u09be":"Sheep"
break A}return t},
nJ(a){var t
switch(a){case"cock":t="farm/sonali"
break
case"dairy":t="farm/cow"
break
case"fattening":t="farm/bull"
break
default:t="farm/"+a
break}return t},
q8(a){var t
if(a>=1){t=$.d6()
if(!(a<256))return A.f(t,a)
t=t[a]}else t=A.V(A.b_(a,"n","must be >= 1"))
return t},
oJ(){var t,s,r,q,p,o=new Uint8Array(256)
for(t=0;t<8;++t){s=B.a.bN(1,t)
if(!(t<256))return A.f(o,t)
o[t]=s}for(t=8;t<256;++t){s=o[t-4]
r=o[t-5]
q=o[t-6]
p=o[t-8]
if(!(t<256))return A.f(o,t)
o[t]=s^r^q^p}return o},
oK(){var t,s,r=new Uint8Array(256)
for(t=0;t<255;++t){s=$.e_()[t]
if(!(s<256))return A.f(r,s)
r[s]=t}return r},
pm(a){var t,s=a<<10>>>0
for(t=s;B.a.gY(t)>=11;)t=(t^B.a.U(1335,B.a.gY(t)-11))>>>0
return((s|t)^21522)>>>0},
pn(a){var t,s=a<<12>>>0
for(t=s;B.a.gY(t)>=13;)t=(t^B.a.U(7973,B.a.gY(t)-13))>>>0
return(s|t)>>>0}},B={}
var w=[A,J,B]
var $={}
A.jE.prototype={}
J.dj.prototype={
T(a,b){return a===b},
gD(a){return A.dx(a)},
m(a){return"Instance of '"+A.dy(a)+"'"},
bh(a,b){throw A.l(A.kZ(a,u.C.a(b)))},
ga0(a){return A.bw(A.k2(this))}}
J.c6.prototype={
m(a){return String(a)},
bp(a,b){return a!==b},
gD(a){return a?519018:218159},
ga0(a){return A.bw(u.y)},
$ia7:1,
$iz:1}
J.c8.prototype={
T(a,b){return null==b},
m(a){return"null"},
gD(a){return 0},
$ia7:1}
J.cb.prototype={$iaj:1}
J.b3.prototype={
gD(a){return 0},
m(a){return String(a)}}
J.dv.prototype={}
J.br.prototype={}
J.aQ.prototype={
m(a){var t=a[$.m1()]
if(t==null)t=a[$.k9()]
if(t==null)return this.bo(a)
return"JavaScript function for "+J.aZ(t)},
$ibg:1}
J.bE.prototype={
gD(a){return 0},
m(a){return String(a)}}
J.bF.prototype={
gD(a){return 0},
m(a){return String(a)}}
J.H.prototype={
al(a,b){return new A.aq(a,A.T(a).i("@<1>").I(b).i("aq<1,2>"))},
q(a,b){A.T(a).c.a(b)
a.$flags&1&&A.D(a,29)
a.push(b)},
aa(a,b){var t=A.T(a)
return new A.C(a,t.i("z(1)").a(b),t.i("C<1>"))},
J(a,b){var t
A.T(a).i("k<1>").a(b)
a.$flags&1&&A.D(a,"addAll",2)
if(Array.isArray(b)){this.br(a,b)
return}for(t=J.a2(b);t.k();)a.push(t.gn())},
br(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.l(A.X(a))
for(s=0;s<t;++s)a.push(b[s])},
bV(a){a.$flags&1&&A.D(a,"clear","clear")
a.length=0},
O(a,b){var t,s=A.cg(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.l(s,t,A.t(a[t]))
return s.join(b)},
aO(a){return this.O(a,"")},
ap(a,b){return A.dG(a,b,null,A.T(a).c)},
aP(a,b){var t,s,r
A.T(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.l(A.aa())
if(0>=t)return A.f(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.l(A.X(a))}return s},
L(a,b,c,d){var t,s,r
d.a(b)
A.T(a).I(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.l(A.X(a))}return s},
E(a,b){if(!(b>=0&&b<a.length))return A.f(a,b)
return a[b]},
gF(a){if(a.length>0)return a[0]
throw A.l(A.aa())},
gam(a){var t=a.length
if(t>0)return a[t-1]
throw A.l(A.aa())},
a9(a,b){var t,s
A.T(a).i("z(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.l(A.X(a))}return!1},
M(a,b){var t,s,r,q,p,o=A.T(a)
o.i("a(1,1)?").a(b)
a.$flags&2&&A.D(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.oX()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.R()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.pU(b,2))
if(q>0)this.bI(a,q)},
bl(a){return this.M(a,null)},
bI(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
C(a,b){var t
for(t=0;t<a.length;++t)if(J.m(a[t],b))return!0
return!1},
gB(a){return a.length===0},
gZ(a){return a.length!==0},
m(a){return A.jD(a,"[","]")},
gt(a){return new J.aJ(a,a.length,A.T(a).i("aJ<1>"))},
gD(a){return A.dx(a)},
gj(a){return a.length},
sj(a,b){a.$flags&1&&A.D(a,"set length","change the length of")
if(b<0)throw A.l(A.a1(b,0,null,"newLength",null))
if(b>a.length)A.T(a).c.a(null)
a.length=b},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.l(A.dX(a,b))
return a[b]},
l(a,b,c){A.T(a).c.a(c)
a.$flags&2&&A.D(a)
if(!(b>=0&&b<a.length))throw A.l(A.dX(a,b))
a[b]=c},
$iF:1,
$ik:1,
$ip:1}
J.dk.prototype={
ce(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.dy(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.fw.prototype={}
J.aJ.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.Q(r)
throw A.l(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iM:1}
J.bD.prototype={
u(a,b){var t
A.lF(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gaN(b)
if(this.gaN(a)===t)return 0
if(this.gaN(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaN(a){return a===0?1/a<0:a<0},
ah(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.l(A.aF(""+a+".toInt()"))},
bU(a,b,c){if(B.a.u(b,c)>0)throw A.l(A.dW(b))
if(this.u(a,b)<0)return b
if(this.u(a,c)>0)return c
return a},
m(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
v(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
V(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.b7(a,b)},
p(a,b){return(a|0)===a?a/b|0:this.b7(a,b)},
b7(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.l(A.aF("Result of truncating division is "+A.t(t)+": "+A.t(a)+" ~/ "+b))},
U(a,b){if(b<0)throw A.l(A.dW(b))
return b>31?0:a<<b>>>0},
bN(a,b){return b>31?0:a<<b>>>0},
a7(a,b){var t
if(b<0)throw A.l(A.dW(b))
if(a>0)t=this.a8(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
X(a,b){var t
if(a>0)t=this.a8(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aF(a,b){if(0>b)throw A.l(A.dW(b))
return this.a8(a,b)},
a8(a,b){return b>31?0:a>>>b},
ga0(a){return A.bw(u.H)},
$ia9:1,
$iad:1,
$iai:1}
J.c7.prototype={
gY(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.p(r,4294967296)
t+=32}return t-Math.clz32(r)},
ga0(a){return A.bw(u.S)},
$ia7:1,
$ia:1}
J.dm.prototype={
ga0(a){return A.bw(u.i)},
$ia7:1}
J.b2.prototype={
aH(a,b){return new A.dT(b,a,0)},
aT(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
A(a,b,c){return a.substring(b,A.jK(b,c,a.length))},
ad(a,b){return this.A(a,b,null)},
cd(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.f(q,0)
if(q.charCodeAt(0)===133){t=J.nD(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.f(q,s)
r=q.charCodeAt(s)===133?J.nE(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
ac(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.l(B.N)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
bi(a,b,c){var t=b-a.length
if(t<=0)return a
return this.ac(c,t)+a},
aK(a,b){var t=a.indexOf(b,0)
return t},
C(a,b){return A.qj(a,b,0)},
u(a,b){var t
A.h(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
m(a){return a},
gD(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
ga0(a){return A.bw(u.N)},
gj(a){return a.length},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.l(A.dX(a,b))
return a[b]},
$ia7:1,
$ia9:1,
$ifO:1,
$ic:1}
A.b9.prototype={
gt(a){return new A.bX(J.a2(this.ga6()),A.E(this).i("bX<1,2>"))},
gj(a){return J.W(this.ga6())},
gB(a){return J.jq(this.ga6())},
gZ(a){return J.ke(this.ga6())},
E(a,b){return A.E(this).y[1].a(J.d7(this.ga6(),b))},
gF(a){return A.E(this).y[1].a(J.jp(this.ga6()))},
C(a,b){return J.e2(this.ga6(),b)},
m(a){return J.aZ(this.ga6())}}
A.bX.prototype={
k(){return this.a.k()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iM:1}
A.bd.prototype={
ga6(){return this.a}}
A.cF.prototype={$iF:1}
A.cE.prototype={
h(a,b){return this.$ti.y[1].a(J.G(this.a,A.e(b)))},
l(a,b,c){var t=this.$ti
J.mj(this.a,b,t.c.a(t.y[1].a(c)))},
sj(a,b){J.mp(this.a,b)},
q(a,b){var t=this.$ti
J.e1(this.a,t.c.a(t.y[1].a(b)))},
$iF:1,
$ip:1}
A.aq.prototype={
al(a,b){return new A.aq(this.a,this.$ti.i("@<1>").I(b).i("aq<1,2>"))},
ga6(){return this.a}}
A.cd.prototype={
m(a){return"LateInitializationError: "+this.a}}
A.bB.prototype={
gj(a){return this.a.length},
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.f(t,b)
return t.charCodeAt(b)}}
A.ha.prototype={}
A.F.prototype={}
A.Y.prototype={
gt(a){var t=this
return new A.q(t,t.gj(t),A.E(t).i("q<Y.E>"))},
gB(a){return this.gj(this)===0},
gF(a){if(this.gj(this)===0)throw A.l(A.aa())
return this.E(0,0)},
C(a,b){var t,s=this,r=s.gj(s)
for(t=0;t<r;++t){if(J.m(s.E(0,t),b))return!0
if(r!==s.gj(s))throw A.l(A.X(s))}return!1},
O(a,b){var t,s,r,q=this,p=q.gj(q)
if(b.length!==0){if(p===0)return""
t=A.t(q.E(0,0))
if(p!==q.gj(q))throw A.l(A.X(q))
for(s=t,r=1;r<p;++r){s=s+b+A.t(q.E(0,r))
if(p!==q.gj(q))throw A.l(A.X(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.t(q.E(0,r))
if(p!==q.gj(q))throw A.l(A.X(q))}return s.charCodeAt(0)==0?s:s}},
aO(a){return this.O(0,"")},
aa(a,b){return this.bn(0,A.E(this).i("z(Y.E)").a(b))},
bg(a,b,c){var t=A.E(this)
return new A.ax(this,t.I(c).i("1(Y.E)").a(b),t.i("@<Y.E>").I(c).i("ax<1,2>"))},
L(a,b,c,d){var t,s,r,q=this
d.a(b)
A.E(q).I(d).i("1(1,Y.E)").a(c)
t=q.gj(q)
for(s=b,r=0;r<t;++r){s=c.$2(s,q.E(0,r))
if(t!==q.gj(q))throw A.l(A.X(q))}return s}}
A.cw.prototype={
gby(){var t=J.W(this.a),s=this.c
if(s==null||s>t)return t
return s},
gbO(){var t=J.W(this.a),s=this.b
if(s>t)return t
return s},
gj(a){var t,s=J.W(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
E(a,b){var t=this,s=t.gbO()+b
if(b<0||s>=t.gby())throw A.l(A.ft(b,t.gj(0),t,"index"))
return J.d7(t.a,s)},
ap(a,b){var t,s,r=this
A.bo(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.c3(r.$ti.i("c3<1>"))
return A.dG(r.a,t,s,r.$ti.c)},
cc(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.K(o),m=n.gj(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.kQ(0,o):J.kP(0,o)}s=A.cg(t,n.E(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.b.l(s,r,n.E(o,p+r))
if(n.gj(o)<m)throw A.l(A.X(q))}return s},
aQ(a){return this.cc(0,!0)}}
A.q.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.K(r),p=q.gj(r)
if(s.b!==p)throw A.l(A.X(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.E(r,t);++s.c
return!0},
$iM:1}
A.bj.prototype={
gt(a){return new A.ci(J.a2(this.a),this.b,A.E(this).i("ci<1,2>"))},
gj(a){return J.W(this.a)},
gB(a){return J.jq(this.a)},
gF(a){return this.b.$1(J.jp(this.a))},
E(a,b){return this.b.$1(J.d7(this.a,b))}}
A.c1.prototype={$iF:1}
A.ci.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gn())
return!0}t.a=null
return!1},
gn(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iM:1}
A.ax.prototype={
gj(a){return J.W(this.a)},
E(a,b){return this.b.$1(J.d7(this.a,b))}}
A.C.prototype={
gt(a){return new A.az(J.a2(this.a),this.b,this.$ti.i("az<1>"))}}
A.az.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iM:1}
A.bq.prototype={
gt(a){var t=this.a
return new A.cx(t.gt(t),this.b,A.E(this).i("cx<1>"))}}
A.c2.prototype={
gj(a){var t=this.a,s=t.gj(t)
t=this.b
if(s>t)return t
return s},
$iF:1}
A.cx.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iM:1}
A.c3.prototype={
gt(a){return B.G},
gB(a){return!0},
gj(a){return 0},
gF(a){throw A.l(A.aa())},
E(a,b){throw A.l(A.a1(b,0,0,"index",null))},
C(a,b){return!1},
ap(a,b){A.bo(b,"count")
return this}}
A.c4.prototype={
k(){return!1},
gn(){throw A.l(A.aa())},
$iM:1}
A.bl.prototype={
gaB(){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(q!=null)return q}return null},
gB(a){return this.gaB()==null},
gZ(a){return this.gaB()!=null},
gF(a){var t=this.gaB()
return t==null?A.V(A.aa()):t},
gt(a){var t=this.a
return new A.cm(new J.aJ(t,t.length,A.T(t).i("aJ<1>")),this.$ti.i("cm<1>"))}}
A.cm.prototype={
k(){var t,s,r
this.b=null
for(t=this.a,s=t.$ti.c;t.k();){r=t.d
if(r==null)r=s.a(r)
if(r!=null){this.b=r
return!0}}return!1},
gn(){var t=this.b
return t==null?A.V(A.aa()):t},
$iM:1}
A.c5.prototype={
gj(a){return J.W(this.a)},
gB(a){return J.jq(this.a)},
gZ(a){return J.ke(this.a)},
gF(a){return new A.A(this.b,J.jp(this.a))},
E(a,b){return new A.A(b+this.b,J.d7(this.a,b))},
C(a,b){var t,s,r=null,q=null,p=!1,o=b.a
if(A.ac(o)){A.e(o)
t=b.b
p=o>=this.b
q=t
r=o}if(p){if(typeof r!=="number")return r.a2()
p=J.mq(this.a,r-this.b)
s=p.gt(p)
return s.k()&&J.m(s.gn(),q)}return!1},
gt(a){return new A.aO(J.a2(this.a),this.b,A.E(this).i("aO<1>"))}}
A.c0.prototype={
C(a,b){var t,s,r,q=null,p=null,o=!1,n=b.a
if(A.ac(n)){A.e(n)
t=b.b
o=n>=this.b
p=t
q=n}if(o){if(typeof q!=="number")return q.a2()
s=q-this.b
o=this.a
r=J.K(o)
return s<r.gj(o)&&J.m(r.E(o,s),p)}return!1},
$iF:1}
A.aO.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gn(){var t=this.c
return t>=0?new A.A(this.b+t,this.a.gn()):A.V(A.aa())},
$iM:1}
A.aN.prototype={
sj(a,b){throw A.l(A.aF("Cannot change the length of a fixed-length list"))},
q(a,b){A.au(a).i("aN.E").a(b)
throw A.l(A.aF("Cannot add to a fixed-length list"))}}
A.b8.prototype={
l(a,b,c){A.E(this).i("b8.E").a(c)
throw A.l(A.aF("Cannot modify an unmodifiable list"))},
sj(a,b){throw A.l(A.aF("Cannot change the length of an unmodifiable list"))},
q(a,b){A.E(this).i("b8.E").a(b)
throw A.l(A.aF("Cannot add to an unmodifiable list"))}}
A.bK.prototype={}
A.aU.prototype={
gj(a){return J.W(this.a)},
E(a,b){var t=this.a,s=J.K(t)
return s.E(t,s.gj(t)-1-b)}}
A.aV.prototype={
gD(a){var t=this._hashCode
if(t!=null)return t
t=664597*B.d.gD(this.a)&536870911
this._hashCode=t
return t},
m(a){return'Symbol("'+A.o8(this)+'")'},
T(a,b){if(b==null)return!1
return b instanceof A.aV&&this.a===b.a},
$ibI:1}
A.d5.prototype={}
A.A.prototype={$r:"+(1,2)",$s:1}
A.cM.prototype={$r:"+advice,gainP(1,2)",$s:2}
A.cN.prototype={$r:"+day,grams(1,2)",$s:3}
A.bL.prototype={$r:"+day,min(1,2)",$s:4}
A.cO.prototype={$r:"+lost,open(1,2)",$s:5}
A.cP.prototype={$r:"+minute,on(1,2)",$s:6}
A.bM.prototype={$r:"+value,what(1,2)",$s:7}
A.cQ.prototype={$r:"+x,y(1,2)",$s:8}
A.bu.prototype={$r:"+(1,2,3)",$s:9}
A.cR.prototype={$r:"+amountP,birds,weightG(1,2,3)",$s:10}
A.cS.prototype={$r:"+calving,dryOff,returnCheck(1,2,3)",$s:11}
A.cT.prototype={$r:"+extraP,percentX10,yearPercent(1,2,3)",$s:12}
A.bN.prototype={$r:"+freeFrom,heldThrough,known(1,2,3)",$s:13}
A.o.prototype={$r:"+icon,title,under(1,2,3)",$s:14}
A.bO.prototype={$r:"+average,changeX10,estimated,signal(1,2,3,4)",$s:15}
A.cU.prototype={$r:"+day,key,time,title(1,2,3,4)",$s:16}
A.cV.prototype={$r:"+check,cycle,dry,gestation,wait(1,2,3,4,5)",$s:17}
A.cW.prototype={$r:"+day,fcrX100,grams,noLossP,weighed(1,2,3,4,5)",$s:18}
A.cX.prototype={$r:"+birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG(1,2,3,4,5,6,7)",$s:19}
A.bZ.prototype={}
A.bY.prototype={
gB(a){return this.gj(this)===0},
m(a){return A.fJ(this)},
l(a,b,c){var t=A.E(this)
t.c.a(b)
t.y[1].a(c)
A.ku()},
a_(a,b){var t=A.E(this)
t.c.a(a)
t.i("2()").a(b)
A.ku()},
ga3(){return new A.bP(this.c0(),A.E(this).i("bP<L<1,2>>"))},
c0(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$ga3(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.ga4(),p=p.gt(p),o=A.E(t),n=o.y[1],o=o.i("L<1,2>")
case 2:if(!p.k()){s=3
break}m=p.gn()
l=t.h(0,m)
s=4
return a.b=new A.L(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$in:1}
A.af.prototype={
gj(a){return this.b.length},
gb0(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
S(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.S(b))return null
return this.b[this.a[b]]},
N(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gb0()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
ga4(){return new A.cG(this.gb0(),this.$ti.i("cG<1>"))}}
A.cG.prototype={
gj(a){return this.a.length},
gB(a){return 0===this.a.length},
gZ(a){return 0!==this.a.length},
gt(a){var t=this.a
return new A.bs(t,t.length,this.$ti.i("bs<1>"))}}
A.bs.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iM:1}
A.c_.prototype={
q(a,b){A.E(this).c.a(b)
A.n7()}}
A.aK.prototype={
gj(a){return this.b},
gB(a){return this.b===0},
gZ(a){return this.b!==0},
gt(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bs(t,t.length,s.$ti.i("bs<1>"))},
C(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.dl.prototype={
gc6(){var t=this.a
if(t instanceof A.aV)return t
return this.a=new A.aV(A.h(t))},
gca(){var t,s,r,q,p,o=this
if(o.c===1)return B.e
t=o.d
s=J.K(t)
r=s.gj(t)-J.W(o.e)-o.f
if(r===0)return B.e
q=[]
for(p=0;p<r;++p)q.push(s.h(t,p))
q.$flags=3
return q},
gc9(){var t,s,r,q,p,o,n,m,l=this
if(l.c!==0)return B.B
t=l.e
s=J.K(t)
r=s.gj(t)
q=l.d
p=J.K(q)
o=p.gj(q)-r-l.f
if(r===0)return B.B
n=new A.ak(u.aa)
for(m=0;m<r;++m)n.l(0,new A.aV(A.h(s.h(t,m))),p.h(q,o+m))
return new A.bZ(n,u.gF)},
$ikO:1}
A.fP.prototype={
$2(a,b){var t
A.h(a)
t=this.a
t.b=t.b+"$"+a
B.b.q(this.b,a)
B.b.q(this.c,b);++t.a},
$S:36}
A.cs.prototype={}
A.hp.prototype={
a5(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.cn.prototype={
m(a){return"Null check operator used on a null value"}}
A.dn.prototype={
m(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.dJ.prototype={
m(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.fM.prototype={
m(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.b1.prototype={
m(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.m_(s==null?"unknown":s)+"'"},
$ibg:1,
gci(){return this},
$C:"$1",
$R:1,
$D:null}
A.da.prototype={$C:"$0",$R:0}
A.db.prototype={$C:"$2",$R:2}
A.dH.prototype={}
A.dF.prototype={
m(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.m_(t)+"'"}}
A.bA.prototype={
T(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bA))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.lV(this.a)^A.dx(this.$_target))>>>0},
m(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dy(this.a)+"'")}}
A.dE.prototype={
m(a){return"RuntimeError: "+this.a}}
A.hF.prototype={}
A.ak.prototype={
gj(a){return this.a},
gB(a){return this.a===0},
ga4(){return new A.aR(this,A.E(this).i("aR<1>"))},
ga3(){return new A.a4(this,A.E(this).i("a4<1,2>"))},
S(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.c3(a)},
c3(a){var t=this.d
if(t==null)return!1
return this.aL(this.b_(t,a),a)>=0},
J(a,b){A.E(this).i("n<1,2>").a(b).N(0,new A.fx(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.c4(b)},
c4(a){var t,s,r=this.d
if(r==null)return null
t=this.b_(r,a)
s=this.aL(t,a)
if(s<0)return null
return t[s].b},
l(a,b,c){var t,s,r=this,q=A.E(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.aV(t==null?r.b=r.aC():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.aV(s==null?r.c=r.aC():s,b,c)}else r.c5(b,c)},
c5(a,b){var t,s,r,q,p=this,o=A.E(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aC()
s=p.bf(a)
r=t[s]
if(r==null)t[s]=[p.aD(a,b)]
else{q=p.aL(r,a)
if(q>=0)r[q].b=b
else r.push(p.aD(a,b))}},
a_(a,b){var t,s,r=this,q=A.E(r)
q.c.a(a)
q.i("2()").a(b)
if(r.S(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.l(0,a,s)
return s},
N(a,b){var t,s,r=this
A.E(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.l(A.X(r))
t=t.c}},
aV(a,b,c){var t,s=A.E(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aD(b,c)
else t.b=c},
aD(a,b){var t=this,s=A.E(t),r=new A.fH(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
bf(a){return J.av(a)&1073741823},
b_(a,b){return a[this.bf(b)]},
aL(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.m(a[s].a,b))return s
return-1},
m(a){return A.fJ(this)},
aC(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ikV:1}
A.fx.prototype={
$2(a,b){var t=this.a,s=A.E(t)
t.l(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.E(this.a).i("~(1,2)")}}
A.fH.prototype={}
A.aR.prototype={
gj(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var t=this.a
return new A.ce(t,t.r,t.e,this.$ti.i("ce<1>"))},
C(a,b){return this.a.S(b)}}
A.ce.prototype={
gn(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.l(A.X(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iM:1}
A.aw.prototype={
gj(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var t=this.a
return new A.bi(t,t.r,t.e,this.$ti.i("bi<1>"))}}
A.bi.prototype={
gn(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.l(A.X(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iM:1}
A.a4.prototype={
gj(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var t=this.a
return new A.bh(t,t.r,t.e,this.$ti.i("bh<1,2>"))}}
A.bh.prototype={
gn(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.l(A.X(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.L(t.a,t.b,s.$ti.i("L<1,2>"))
s.c=t.c
return!0}},
$iM:1}
A.jg.prototype={
$1(a){return this.a(a)},
$S:21}
A.jh.prototype={
$2(a,b){return this.a(a,b)},
$S:59}
A.ji.prototype={
$1(a){return this.a(A.h(a))},
$S:64}
A.P.prototype={
m(a){return this.b8(!1)},
b8(a){var t,s,r,q,p,o=this.bB(),n=this.ak(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.f(n,r)
p=n[r]
m=a?m+A.l4(p):m+A.t(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
bB(){var t,s=this.$s
while($.hE.length<=s)B.b.q($.hE,null)
t=$.hE[s]
if(t==null){t=this.bt()
B.b.l($.hE,s,t)}return t},
bt(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.d(new Array(m),u.G)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.b.l(l,r,s[t])}}l=A.ch(l,!1,u.K)
l.$flags=3
return l}}
A.am.prototype={
ak(){return[this.a,this.b]},
T(a,b){if(b==null)return!1
return b instanceof A.am&&this.$s===b.$s&&J.m(this.a,b.a)&&J.m(this.b,b.b)},
gD(a){return A.fN(this.$s,this.a,this.b,B.j)}}
A.aA.prototype={
ak(){return[this.a,this.b,this.c]},
T(a,b){var t=this
if(b==null)return!1
return b instanceof A.aA&&t.$s===b.$s&&J.m(t.a,b.a)&&J.m(t.b,b.b)&&J.m(t.c,b.c)},
gD(a){var t=this
return A.fN(t.$s,t.a,t.b,t.c)}}
A.aG.prototype={
ak(){return this.a},
T(a,b){if(b==null)return!1
return b instanceof A.aG&&this.$s===b.$s&&A.op(this.a,b.a)},
gD(a){return A.fN(this.$s,A.nM(this.a),B.j,B.j)}}
A.c9.prototype={
m(a){return"RegExp/"+this.a+"/"+this.b.flags},
gb2(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.kS(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
c2(a){var t=this.b.exec(a)
if(t==null)return null
return new A.cJ(t)},
aH(a,b){return new A.dK(this,b,0)},
bA(a,b){var t,s=this.gb2()
if(s==null)s=A.k0(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.cJ(t)},
$ifO:1,
$inY:1}
A.cJ.prototype={
gc_(){var t=this.b
return t.index+t[0].length},
h(a,b){var t
A.e(b)
t=this.b
if(!(b<t.length))return A.f(t,b)
return t[b]},
$iaE:1,
$icr:1}
A.dK.prototype={
gt(a){return new A.cC(this.a,this.b,this.c)}}
A.cC.prototype={
gn(){var t=this.d
return t==null?u.F.a(t):t},
k(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.bA(m,t)
if(q!=null){n.d=q
p=q.gc_()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.f(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.f(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iM:1}
A.cv.prototype={
h(a,b){A.e(b)
if(b!==0)throw A.l(A.l7(b,null))
return this.c},
$iaE:1}
A.dT.prototype={
gt(a){return new A.dU(this.a,this.b,this.c)},
gF(a){var t=this.b,s=this.a.indexOf(t,this.c)
if(s>=0)return new A.cv(s,t)
throw A.l(A.aa())}}
A.dU.prototype={
k(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.cv(t,p)
r.c=s===r.c?s+1:s
return!0},
gn(){var t=this.d
t.toString
return t},
$iM:1}
A.hw.prototype={
W(){var t=this.b
if(t===this)throw A.l(new A.cd("Field '"+this.a+"' has not been initialized."))
return t}}
A.bk.prototype={
ga0(a){return B.fp},
bS(a,b,c){var t=new DataView(a,b)
return t},
ba(a){return this.bS(a,0,null)},
$ia7:1,
$ibk:1}
A.ck.prototype={
gbT(a){if(((a.$flags|0)&2)!==0)return new A.hI(a.buffer)
else return a.buffer},
bD(a,b,c,d){var t=A.a1(b,0,c,d,null)
throw A.l(t)},
aW(a,b,c,d){if(b>>>0!==b||b>c)this.bD(a,b,c,d)}}
A.hI.prototype={
ba(a){var t=A.nK(this.a,0,null)
t.$flags=3
return t}}
A.dr.prototype={
ga0(a){return B.fq},
$ia7:1}
A.aS.prototype={
gj(a){return a.length},
$ica:1}
A.cj.prototype={
l(a,b,c){A.e(c)
a.$flags&2&&A.D(a)
A.k1(b,a,a.length)
a[b]=c},
ai(a,b,c,d){var t,s,r,q
u.W.a(d)
a.$flags&2&&A.D(a,5)
t=a.length
this.aW(a,b,t,"start")
this.aW(a,c,t,"end")
if(b>c)A.V(A.a1(b,0,c,null,null))
s=c-b
r=d.length
if(r<s)A.V(A.jM("Not enough elements"))
q=r!==s?d.subarray(0,s):d
a.set(q,b)
return},
$iF:1,
$ik:1,
$ip:1}
A.ds.prototype={
ga0(a){return B.fs},
h(a,b){A.e(b)
A.k1(b,a,a.length)
return a[b]},
$ia7:1,
$ijQ:1}
A.cl.prototype={
ga0(a){return B.ft},
gj(a){return a.length},
h(a,b){A.e(b)
A.k1(b,a,a.length)
return a[b]},
aU(a,b,c){return new Uint8Array(a.subarray(b,A.lH(b,c,a.length)))},
bm(a,b){return this.aU(a,b,null)},
$ia7:1,
$ijR:1}
A.cK.prototype={}
A.cL.prototype={}
A.ay.prototype={
i(a){return A.d3(v.typeUniverse,this,a)},
I(a){return A.lC(v.typeUniverse,this,a)}}
A.dP.prototype={}
A.hG.prototype={
m(a){return A.an(this.a,null)}}
A.dO.prototype={
m(a){return this.a}}
A.d_.prototype={}
A.cZ.prototype={
gn(){var t=this.b
return t==null?this.$ti.c.a(t):t},
bJ(a,b){var t,s,r
a=A.e(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
k(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.k()){p.b=t.gn()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.bJ(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.lw
return!1}if(0>=q.length)return A.f(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.lw
throw o
return!1}if(0>=q.length)return A.f(q,-1)
p.a=q.pop()
n=1
continue}throw A.l(A.jM("sync*"))}return!1},
ck(a){var t,s,r=this
if(a instanceof A.bP){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.b.q(s,r.a)
r.a=t
return 2}else{r.d=J.a2(a)
return 2}},
$iM:1}
A.bP.prototype={
gt(a){return new A.cZ(this.a(),this.$ti.i("cZ<1>"))}}
A.cH.prototype={
gt(a){var t=this,s=new A.cI(t,t.r,t.$ti.i("cI<1>"))
s.c=t.e
return s},
gj(a){return this.a},
gB(a){return this.a===0},
gZ(a){return this.a!==0},
C(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.U.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.U.a(s[b])!=null}else return this.bu(b)},
bu(a){var t=this.d
if(t==null)return!1
return this.aA(t[J.av(a)&1073741823],a)>=0},
gF(a){var t=this.e
if(t==null)throw A.l(A.jM("No elements"))
return this.$ti.c.a(t.a)},
q(a,b){var t,s,r=this
r.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.aX(t==null?r.b=A.jX():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.aX(s==null?r.c=A.jX():s,b)}else return r.bq(b)},
bq(a){var t,s,r,q=this
q.$ti.c.a(a)
t=q.d
if(t==null)t=q.d=A.jX()
s=J.av(a)&1073741823
r=t[s]
if(r==null)t[s]=[q.au(a)]
else{if(q.aA(r,a)>=0)return!1
r.push(q.au(a))}return!0},
cb(a,b){var t
if(b!=="__proto__")return this.bH(this.b,b)
else{t=this.bG(b)
return t}},
bG(a){var t,s,r,q,p=this.d
if(p==null)return!1
t=B.d.gD(a)&1073741823
s=p[t]
r=this.aA(s,a)
if(r<0)return!1
q=s.splice(r,1)[0]
if(0===s.length)delete p[t]
this.b9(q)
return!0},
aX(a,b){this.$ti.c.a(b)
if(u.U.a(a[b])!=null)return!1
a[b]=this.au(b)
return!0},
bH(a,b){var t
if(a==null)return!1
t=u.U.a(a[b])
if(t==null)return!1
this.b9(t)
delete a[b]
return!0},
b1(){this.r=this.r+1&1073741823},
au(a){var t,s=this,r=new A.dS(s.$ti.c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.b1()
return r},
b9(a){var t=this,s=a.c,r=a.b
if(s==null)t.e=r
else s.b=r
if(r==null)t.f=s
else r.c=s;--t.a
t.b1()},
aA(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.m(a[s].a,b))return s
return-1}}
A.dS.prototype={}
A.cI.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.l(A.X(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iM:1}
A.i.prototype={
gt(a){return new A.q(a,this.gj(a),A.au(a).i("q<i.E>"))},
E(a,b){return this.h(a,b)},
gB(a){return this.gj(a)===0},
gZ(a){return!this.gB(a)},
gF(a){if(this.gj(a)===0)throw A.l(A.aa())
return this.h(a,0)},
gam(a){if(this.gj(a)===0)throw A.l(A.aa())
return this.h(a,this.gj(a)-1)},
C(a,b){var t,s=this.gj(a)
for(t=0;t<s;++t){if(J.m(this.h(a,t),b))return!0
if(s!==this.gj(a))throw A.l(A.X(a))}return!1},
a9(a,b){var t,s
A.au(a).i("z(i.E)").a(b)
t=this.gj(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gj(a))throw A.l(A.X(a))}return!1},
O(a,b){var t
if(this.gj(a)===0)return""
t=A.jN("",a,b)
return t.charCodeAt(0)==0?t:t},
aa(a,b){var t=A.au(a)
return new A.C(a,t.i("z(i.E)").a(b),t.i("C<i.E>"))},
L(a,b,c,d){var t,s,r
d.a(b)
A.au(a).I(d).i("1(1,i.E)").a(c)
t=this.gj(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gj(a))throw A.l(A.X(a))}return s},
q(a,b){var t
A.au(a).i("i.E").a(b)
t=this.gj(a)
this.sj(a,t+1)
this.l(a,t,b)},
al(a,b){return new A.aq(a,A.au(a).i("@<i.E>").I(b).i("aq<1,2>"))},
c1(a,b,c,d){var t,s,r=A.au(a)
r.i("i.E?").a(d)
t=d==null?r.i("i.E").a(d):d
A.jK(b,c,this.gj(a))
for(s=b;s<c;++s)this.l(a,s,t)},
m(a){return A.jD(a,"[","]")},
$iF:1,
$ik:1,
$ip:1}
A.S.prototype={
N(a,b){var t,s,r,q=A.E(this)
q.i("~(S.K,S.V)").a(b)
for(t=this.ga4(),t=t.gt(t),q=q.i("S.V");t.k();){s=t.gn()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
a_(a,b){var t,s=this,r=A.E(s)
r.i("S.K").a(a)
r.i("S.V()").a(b)
if(s.S(a)){t=s.h(0,a)
return t==null?r.i("S.V").a(t):t}r=b.$0()
s.l(0,a,r)
return r},
ga3(){return this.ga4().bg(0,new A.fI(this),A.E(this).i("L<S.K,S.V>"))},
S(a){return this.ga4().C(0,a)},
gj(a){var t=this.ga4()
return t.gj(t)},
gB(a){var t=this.ga4()
return t.gB(t)},
m(a){return A.fJ(this)},
$in:1}
A.fI.prototype={
$1(a){var t=this.a,s=A.E(t)
s.i("S.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("S.V").a(t)
return new A.L(a,t,s.i("L<S.K,S.V>"))},
$S(){return A.E(this.a).i("L<S.K,S.V>(S.K)")}}
A.fK.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.t(a)
s.a=(s.a+=t)+": "
t=A.t(b)
s.a+=t},
$S:28}
A.d4.prototype={
l(a,b,c){var t=this.$ti
t.c.a(b)
t.y[1].a(c)
throw A.l(A.aF("Cannot modify unmodifiable map"))},
a_(a,b){var t=this.$ti
t.c.a(a)
t.i("2()").a(b)
throw A.l(A.aF("Cannot modify unmodifiable map"))}}
A.bG.prototype={
h(a,b){return this.a.h(0,b)},
l(a,b,c){var t=this.$ti
this.a.l(0,t.c.a(b),t.y[1].a(c))},
a_(a,b){var t=this.$ti
return this.a.a_(t.c.a(a),t.i("2()").a(b))},
N(a,b){this.a.N(0,this.$ti.i("~(1,2)").a(b))},
gB(a){return this.a.a===0},
gj(a){return this.a.a},
m(a){return A.fJ(this.a)},
ga3(){var t=this.a
return new A.a4(t,t.$ti.i("a4<1,2>"))},
$in:1}
A.cA.prototype={}
A.b6.prototype={
gB(a){return this.gj(this)===0},
gZ(a){return this.gj(this)!==0},
J(a,b){var t,s
A.E(this).i("k<1>").a(b)
for(t=b.length,s=0;s<b.length;b.length===t||(0,A.Q)(b),++s)this.q(0,b[s])},
m(a){return A.jD(this,"{","}")},
gF(a){var t=this.gt(this)
if(!t.k())throw A.l(A.aa())
return t.gn()},
E(a,b){var t,s
A.bo(b,"index")
t=this.gt(this)
for(s=b;t.k();){if(s===0)return t.gn();--s}throw A.l(A.ft(b,b-s,this,"index"))},
$iF:1,
$ik:1,
$ib5:1}
A.cY.prototype={}
A.bQ.prototype={}
A.dQ.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.bF(b):t}},
gj(a){return this.b==null?this.c.a:this.af().length},
gB(a){return this.gj(0)===0},
ga4(){if(this.b==null){var t=this.c
return new A.aR(t,A.E(t).i("aR<1>"))}return new A.dR(this)},
l(a,b,c){var t,s,r=this
if(r.b==null)r.c.l(0,b,c)
else if(r.S(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.bP().l(0,b,c)},
S(a){if(this.b==null)return this.c.S(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
a_(a,b){var t
u.fO.a(b)
if(this.S(a))return this.h(0,a)
t=b.$0()
this.l(0,a,t)
return t},
N(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.N(0,b)
t=p.af()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.iY(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.l(A.X(p))}},
af(){var t=u.g.a(this.c)
if(t==null)t=this.c=A.d(Object.keys(this.a),u.s)
return t},
bP(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.R(u.N,u.z)
s=o.af()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.l(0,p,o.h(0,p))}if(q===0)B.b.q(s,"")
else B.b.bV(s)
o.a=o.b=null
return o.c=t},
bF(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.iY(this.a[a])
return this.b[a]=t}}
A.dR.prototype={
gj(a){return this.a.gj(0)},
E(a,b){var t=this.a
if(t.b==null)t=t.ga4().E(0,b)
else{t=t.af()
if(!(b>=0&&b<t.length))return A.f(t,b)
t=t[b]}return t},
gt(a){var t=this.a
if(t.b==null){t=t.ga4()
t=t.gt(t)}else{t=t.af()
t=new J.aJ(t,t.length,A.T(t).i("aJ<1>"))}return t},
C(a,b){return this.a.S(b)}}
A.dc.prototype={}
A.de.prototype={}
A.cc.prototype={
m(a){var t=A.bf(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.dp.prototype={
m(a){return"Cyclic error in JSON stringify"}}
A.fy.prototype={
bW(a,b){var t=A.pc(a,this.gbX().a)
return t},
bY(a,b){var t=A.og(a,this.gbZ().b,null)
return t},
gbZ(){return B.U},
gbX(){return B.T}}
A.fA.prototype={}
A.fz.prototype={}
A.hC.prototype={
bk(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.d.A(a,s,r)
s=r+1
p=A.a6(92)
t.a+=p
p=A.a6(117)
t.a+=p
p=A.a6(100)
t.a+=p
p=q>>>8&15
p=A.a6(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.a6(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.a6(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.d.A(a,s,r)
s=r+1
p=A.a6(92)
t.a+=p
switch(q){case 8:p=A.a6(98)
t.a+=p
break
case 9:p=A.a6(116)
t.a+=p
break
case 10:p=A.a6(110)
t.a+=p
break
case 12:p=A.a6(102)
t.a+=p
break
case 13:p=A.a6(114)
t.a+=p
break
default:p=A.a6(117)
t.a+=p
p=A.a6(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.a6(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.a6(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.d.A(a,s,r)
s=r+1
p=A.a6(92)
t.a+=p
p=A.a6(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.d.A(a,s,n)},
ar(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.l(new A.dp(a,null))}B.b.q(t,a)},
ao(a){var t,s,r,q,p=this
if(p.bj(a))return
p.ar(a)
try{t=p.b.$1(a)
if(!p.bj(t)){r=A.kT(a,null,p.gb3())
throw A.l(r)}r=p.a
if(0>=r.length)return A.f(r,-1)
r.pop()}catch(q){s=A.m0(q)
r=A.kT(a,s,p.gb3())
throw A.l(r)}},
bj(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.Q.m(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bk(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.ar(a)
r.cf(a)
t=r.a
if(0>=t.length)return A.f(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.ar(a)
s=r.cg(a)
t=r.a
if(0>=t.length)return A.f(t,-1)
t.pop()
return s}else return!1},
cf(a){var t,s,r=this.c
r.a+="["
t=J.K(a)
if(t.gZ(a)){this.ao(t.h(a,0))
for(s=1;s<t.gj(a);++s){r.a+=","
this.ao(t.h(a,s))}}r.a+="]"},
cg(a){var t,s,r,q,p,o,n=this,m={}
if(a.gB(a)){n.c.a+="{}"
return!0}t=a.gj(a)*2
s=A.cg(t,null,!1,u.O)
r=m.a=0
m.b=!0
a.N(0,new A.hD(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bk(A.h(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.f(s,o)
n.ao(s[o])}q.a+="}"
return!0}}
A.hD.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.b.l(t,s.a++,a)
B.b.l(t,s.a++,b)},
$S:28}
A.hB.prototype={
gb3(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.hs.prototype={
bb(a){var t,s,r,q=a.length,p=A.jK(0,null,q)
if(p===0)return new Uint8Array(0)
t=new Uint8Array(p*3)
s=new A.hJ(t)
if(s.bC(a,0,p)!==p){r=p-1
if(!(r>=0&&r<q))return A.f(a,r)
s.aG()}return B.h.aU(t,0,s.b)}}
A.hJ.prototype={
aG(){var t,s=this,r=s.c,q=s.b,p=s.b=q+1
r.$flags&2&&A.D(r)
t=r.length
if(!(q<t))return A.f(r,q)
r[q]=239
q=s.b=p+1
if(!(p<t))return A.f(r,p)
r[p]=191
s.b=q+1
if(!(q<t))return A.f(r,q)
r[q]=189},
bQ(a,b){var t,s,r,q,p,o=this
if((b&64512)===56320){t=65536+((a&1023)<<10)|b&1023
s=o.c
r=o.b
q=o.b=r+1
s.$flags&2&&A.D(s)
p=s.length
if(!(r<p))return A.f(s,r)
s[r]=t>>>18|240
r=o.b=q+1
if(!(q<p))return A.f(s,q)
s[q]=t>>>12&63|128
q=o.b=r+1
if(!(r<p))return A.f(s,r)
s[r]=t>>>6&63|128
o.b=q+1
if(!(q<p))return A.f(s,q)
s[q]=t&63|128
return!0}else{o.aG()
return!1}},
bC(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(b!==c){t=c-1
if(!(t>=0&&t<a.length))return A.f(a,t)
t=(a.charCodeAt(t)&64512)===55296}else t=!1
if(t)--c
for(t=l.c,s=t.$flags|0,r=t.length,q=a.length,p=b;p<c;++p){if(!(p<q))return A.f(a,p)
o=a.charCodeAt(p)
if(o<=127){n=l.b
if(n>=r)break
l.b=n+1
s&2&&A.D(t)
t[n]=o}else{n=o&64512
if(n===55296){if(l.b+4>r)break
n=p+1
if(!(n<q))return A.f(a,n)
if(l.bQ(o,a.charCodeAt(n)))p=n}else if(n===56320){if(l.b+3>r)break
l.aG()}else if(o<=2047){n=l.b
m=n+1
if(m>=r)break
l.b=m
s&2&&A.D(t)
if(!(n<r))return A.f(t,n)
t[n]=o>>>6|192
l.b=m+1
t[m]=o&63|128}else{n=l.b
if(n+2>=r)break
m=l.b=n+1
s&2&&A.D(t)
if(!(n<r))return A.f(t,n)
t[n]=o>>>12|224
n=l.b=m+1
if(!(m<r))return A.f(t,m)
t[m]=o>>>6&63|128
l.b=n+1
if(!(n<r))return A.f(t,n)
t[n]=o&63|128}}}return p}}
A.Z.prototype={
a1(a){var t,s,r=this,q=r.c
if(q===0)return r
t=!r.a
s=r.b
q=A.al(q,s)
return new A.Z(q===0?!1:t,s,q)},
bw(a){var t,s,r,q,p,o,n,m=this.c
if(m===0)return $.aI()
t=m+a
s=this.b
r=new Uint16Array(t)
for(q=m-1,p=s.length;q>=0;--q){o=q+a
if(!(q<p))return A.f(s,q)
n=s[q]
if(!(o>=0&&o<t))return A.f(r,o)
r[o]=n}p=this.a
o=A.al(t,r)
return new A.Z(o===0?!1:p,r,o)},
bx(a){var t,s,r,q,p,o,n,m,l=this,k=l.c
if(k===0)return $.aI()
t=k-a
if(t<=0)return l.a?$.kc():$.aI()
s=l.b
r=new Uint16Array(t)
for(q=s.length,p=a;p<k;++p){o=p-a
if(!(p>=0&&p<q))return A.f(s,p)
n=s[p]
if(!(o<t))return A.f(r,o)
r[o]=n}o=l.a
n=A.al(t,r)
m=new A.Z(n===0?!1:o,r,n)
if(o)for(p=0;p<a;++p){if(!(p<q))return A.f(s,p)
if(s[p]!==0)return m.a2(0,$.bV())}return m},
U(a,b){var t,s,r,q,p,o=this
if(b<0)throw A.l(A.bW("shift-amount must be posititve "+b))
t=o.c
if(t===0)return o
s=B.a.p(b,16)
if(B.a.v(b,16)===0)return o.bw(s)
r=t+s+1
q=new Uint16Array(r)
A.lq(o.b,t,b,q)
t=o.a
p=A.al(r,q)
return new A.Z(p===0?!1:t,q,p)},
a7(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(b<0)throw A.l(A.bW("shift-amount must be posititve "+b))
t=k.c
if(t===0)return k
s=B.a.p(b,16)
r=B.a.v(b,16)
if(r===0)return k.bx(s)
q=t-s
if(q<=0)return k.a?$.kc():$.aI()
p=k.b
o=new Uint16Array(q)
A.oe(p,t,b,o)
t=k.a
n=A.al(q,o)
m=new A.Z(n===0?!1:t,o,n)
if(t){t=p.length
if(!(s>=0&&s<t))return A.f(p,s)
if((p[s]&B.a.U(1,r)-1)>>>0!==0)return m.a2(0,$.bV())
for(l=0;l<s;++l){if(!(l<t))return A.f(p,l)
if(p[l]!==0)return m.a2(0,$.bV())}}return m},
u(a,b){var t,s
u.cl.a(b)
t=this.a
if(t===b.a){s=A.ht(this.b,this.c,b.b,b.c)
return t?0-s:s}return t?-1:1},
aq(a,b){var t,s,r,q=this,p=q.c,o=a.c
if(p<o)return a.aq(q,b)
if(p===0)return $.aI()
if(o===0)return q.a===b?q:q.a1(0)
t=p+1
s=new Uint16Array(t)
A.oc(q.b,p,a.b,o,s)
r=A.al(t,s)
return new A.Z(r===0?!1:b,s,r)},
aj(a,b){var t,s,r,q=this,p=q.c
if(p===0)return $.aI()
t=a.c
if(t===0)return q.a===b?q:q.a1(0)
s=new Uint16Array(p)
A.dN(q.b,p,a.b,t,s)
r=A.al(p,s)
return new A.Z(r===0?!1:b,s,r)},
ab(a,b){var t,s,r=this,q=r.c
if(q===0)return b
t=b.c
if(t===0)return r
s=r.a
if(s===b.a)return r.aq(b,s)
if(A.ht(r.b,q,b.b,t)>=0)return r.aj(b,s)
return b.aj(r,!s)},
a2(a,b){var t,s,r=this,q=r.c
if(q===0)return b.a1(0)
t=b.c
if(t===0)return r
s=r.a
if(s!==b.a)return r.aq(b,s)
if(A.ht(r.b,q,b.b,t)>=0)return r.aj(b,s)
return b.aj(r,!s)},
ac(a,b){var t,s,r,q,p,o,n,m=this.c,l=b.c
if(m===0||l===0)return $.aI()
t=m+l
s=this.b
r=b.b
q=new Uint16Array(t)
for(p=r.length,o=0;o<l;){if(!(o<p))return A.f(r,o)
A.lr(r[o],s,0,q,o,m);++o}p=this.a!==b.a
n=A.al(t,q)
return new A.Z(n===0?!1:p,q,n)},
av(a){var t,s,r,q
if(this.c<a.c)return $.aI()
this.aY(a)
t=$.jT.W()-$.cD.W()
s=A.jV($.jS.W(),$.cD.W(),$.jT.W(),t)
r=A.al(t,s)
q=new A.Z(!1,s,r)
return this.a!==a.a&&r>0?q.a1(0):q},
b4(a){var t,s,r,q=this
if(q.c<a.c)return q
q.aY(a)
t=A.jV($.jS.W(),0,$.cD.W(),$.cD.W())
s=A.al($.cD.W(),t)
r=new A.Z(!1,t,s)
if($.jU.W()>0)r=r.a7(0,$.jU.W())
return q.a&&r.c>0?r.a1(0):r},
aY(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c
if(c===$.ln&&a.c===$.lp&&d.b===$.lm&&a.b===$.lo)return
t=a.b
s=a.c
r=s-1
if(!(r>=0&&r<t.length))return A.f(t,r)
q=16-B.a.gY(t[r])
if(q>0){p=new Uint16Array(s+5)
o=A.ll(t,s,q,p)
n=new Uint16Array(c+5)
m=A.ll(d.b,c,q,n)}else{n=A.jV(d.b,0,c,c+2)
o=s
p=t
m=c}r=o-1
if(!(r>=0&&r<p.length))return A.f(p,r)
l=p[r]
k=m-o
j=new Uint16Array(m)
i=A.jW(p,o,k,j)
h=m+1
r=n.$flags|0
if(A.ht(n,m,j,i)>=0){r&2&&A.D(n)
if(!(m>=0&&m<n.length))return A.f(n,m)
n[m]=1
A.dN(n,h,j,i,n)}else{r&2&&A.D(n)
if(!(m>=0&&m<n.length))return A.f(n,m)
n[m]=0}r=o+2
g=new Uint16Array(r)
if(!(o>=0&&o<r))return A.f(g,o)
g[o]=1
A.dN(g,o+1,p,o,g)
f=m-1
for(r=n.length;k>0;){e=A.od(l,n,f);--k
A.lr(e,g,0,n,k,o)
if(!(f>=0&&f<r))return A.f(n,f)
if(n[f]<e){i=A.jW(g,o,k,j)
A.dN(n,h,j,i,n)
while(--e,n[f]<e)A.dN(n,h,j,i,n)}--f}$.lm=d.b
$.ln=c
$.lo=t
$.lp=s
$.jS.b=n
$.jT.b=h
$.cD.b=o
$.jU.b=q},
gD(a){var t,s,r,q,p=new A.hu(),o=this.c
if(o===0)return 6707
t=this.a?83585:429689
for(s=this.b,r=s.length,q=0;q<o;++q){if(!(q<r))return A.f(s,q)
t=p.$2(t,s[q])}return new A.hv().$1(t)},
T(a,b){if(b==null)return!1
return b instanceof A.Z&&this.u(0,b)===0},
V(a,b){if(b.c===0)throw A.l(B.m)
return this.av(b)},
gaS(a){if(this.c===0)return 0
return this.a?-1:1},
ah(a){var t,s,r,q
for(t=this.c-1,s=this.b,r=s.length,q=0;t>=0;--t){if(!(t<r))return A.f(s,t)
q=q*65536+s[t]}return this.a?-q:q},
m(a){var t,s,r,q,p,o=this,n=o.c
if(n===0)return"0"
if(n===1){if(o.a){n=o.b
if(0>=n.length)return A.f(n,0)
return B.a.m(-n[0])}n=o.b
if(0>=n.length)return A.f(n,0)
return B.a.m(n[0])}t=A.d([],u.s)
n=o.a
s=n?o.a1(0):o
while(s.c>1){r=$.me()
if(r.c===0)A.V(B.m)
q=s.b4(r).m(0)
B.b.q(t,q)
p=q.length
if(p===1)B.b.q(t,"000")
if(p===2)B.b.q(t,"00")
if(p===3)B.b.q(t,"0")
s=s.av(r)}r=s.b
if(0>=r.length)return A.f(r,0)
B.b.q(t,B.a.m(r[0]))
if(n)B.b.q(t,"-")
return new A.aU(t,u.bJ).aO(0)},
$ib0:1,
$ia9:1}
A.hu.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:4}
A.hv.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:63}
A.j6.prototype={
$2(a,b){this.a.l(0,u.h.a(a).a,b)},
$S:25}
A.fL.prototype={
$2(a,b){var t,s,r
u.h.a(a)
t=this.b
s=this.a
r=(t.a+=s.a)+a.a
t.a=r
t.a=r+": "
r=A.bf(b)
t.a+=r
s.a=", "},
$S:25}
A.aL.prototype={
H(a){var t=1000,s=B.a.v(a,t),r=B.a.p(a-s,t),q=this.b+s,p=B.a.v(q,t)
return new A.aL(A.kw(this.a+B.a.p(q-p,t)+r,p),p,this.c)},
K(a){return A.kx(0,this.b-a.b,this.a-a.a)},
T(a,b){if(b==null)return!1
return b instanceof A.aL&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gD(a){return A.fN(this.a,this.b,B.j,B.j)},
u(a,b){var t
u.dy.a(b)
t=B.a.u(this.a,b.a)
if(t!==0)return t
return B.a.u(this.b,b.b)},
m(a){var t=this,s=A.kv(A.dw(t)),r=A.aM(A.jI(t)),q=A.aM(A.jH(t)),p=A.aM(A.l0(t)),o=A.aM(A.l2(t)),n=A.aM(A.l3(t)),m=A.ez(A.l1(t)),l=t.b,k=l===0?"":A.ez(l)
l=s+"-"+r
if(t.c)return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
G(){var t=this,s=A.dw(t)>=-9999&&A.dw(t)<=9999?A.kv(A.dw(t)):A.n9(A.dw(t)),r=A.aM(A.jI(t)),q=A.aM(A.jH(t)),p=A.aM(A.l0(t)),o=A.aM(A.l2(t)),n=A.aM(A.l3(t)),m=A.ez(A.l1(t)),l=t.b,k=l===0?"":A.ez(l)
l=s+"-"+r
if(t.c)return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k},
$ia9:1}
A.eA.prototype={
$1(a){if(a==null)return 0
return A.bx(a)},
$S:30}
A.eB.prototype={
$1(a){var t,s,r
if(a==null)return 0
for(t=a.length,s=0,r=0;r<6;++r){s*=10
if(r<t){if(!(r<t))return A.f(a,r)
s+=a.charCodeAt(r)^48}}return s},
$S:30}
A.be.prototype={
T(a,b){if(b==null)return!1
return b instanceof A.be&&this.a===b.a},
gD(a){return B.a.gD(this.a)},
u(a,b){return B.a.u(this.a,u.fu.a(b).a)},
m(a){var t,s,r,q,p,o=this.a,n=B.a.p(o,36e8),m=o%36e8
if(o<0){n=0-n
o=0-m
t="-"}else{o=m
t=""}s=B.a.p(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.a.p(o,1e6)
p=q<10?"0":""
return t+n+":"+r+s+":"+p+q+"."+B.d.bi(B.a.m(o%1e6),6,"0")},
$ia9:1}
A.hy.prototype={
m(a){return this.aZ()}}
A.O.prototype={}
A.d8.prototype={
m(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bf(t)
return"Assertion failed"}}
A.cy.prototype={}
A.aC.prototype={
gaz(){return"Invalid argument"+(!this.a?"(s)":"")},
gaw(){return""},
m(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.t(q),o=t.gaz()+r+p
if(!t.a)return o
return o+t.gaw()+": "+A.bf(t.gaM())},
gaM(){return this.b}}
A.cq.prototype={
gaM(){return A.lG(this.b)},
gaz(){return"RangeError"},
gaw(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.t(r):""
else if(r==null)t=": Not greater than or equal to "+A.t(s)
else if(r>s)t=": Not in inclusive range "+A.t(s)+".."+A.t(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.t(s)
return t}}
A.dh.prototype={
gaM(){return A.e(this.b)},
gaz(){return"RangeError"},
gaw(){if(A.e(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gj(a){return this.f}}
A.dt.prototype={
m(a){var t,s,r,q,p,o,n,m,l=this,k={},j=new A.bp("")
k.a=""
t=l.c
for(s=t.length,r=0,q="",p="";r<s;++r,p=", "){o=t[r]
j.a=q+p
q=A.bf(o)
q=j.a+=q
k.a=", "}l.d.N(0,new A.fL(k,j))
n=A.bf(l.a)
m=j.m(0)
return"NoSuchMethodError: method not found: '"+l.b.a+"'\nReceiver: "+n+"\nArguments: ["+m+"]"}}
A.cB.prototype={
m(a){return"Unsupported operation: "+this.a}}
A.dI.prototype={
m(a){return"UnimplementedError: "+this.a}}
A.cu.prototype={
m(a){return"Bad state: "+this.a}}
A.dd.prototype={
m(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bf(t)+"."}}
A.du.prototype={
m(a){return"Out of Memory"},
$iO:1}
A.ct.prototype={
m(a){return"Stack Overflow"},
$iO:1}
A.hz.prototype={
m(a){return"Exception: "+this.a}}
A.eT.prototype={
m(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.d.A(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.di.prototype={
m(a){return"IntegerDivisionByZeroException"},
$iO:1}
A.k.prototype={
al(a,b){return A.n_(this,A.E(this).i("k.E"),b)},
bg(a,b,c){var t=A.E(this)
return A.kX(this,t.I(c).i("1(k.E)").a(b),t.i("k.E"),c)},
aa(a,b){var t=A.E(this)
return new A.C(this,t.i("z(k.E)").a(b),t.i("C<k.E>"))},
C(a,b){var t
for(t=this.gt(this);t.k();)if(J.m(t.gn(),b))return!0
return!1},
aP(a,b){var t,s
A.E(this).i("k.E(k.E,k.E)").a(b)
t=this.gt(this)
if(!t.k())throw A.l(A.aa())
s=t.gn()
while(t.k())s=b.$2(s,t.gn())
return s},
L(a,b,c,d){var t,s
d.a(b)
A.E(this).I(d).i("1(1,k.E)").a(c)
for(t=this.gt(this),s=b;t.k();)s=c.$2(s,t.gn())
return s},
O(a,b){var t,s,r=this.gt(this)
if(!r.k())return""
t=J.aZ(r.gn())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.aZ(r.gn())
while(r.k())}else{s=t
do s=s+b+J.aZ(r.gn())
while(r.k())}return s.charCodeAt(0)==0?s:s},
gj(a){var t,s=this.gt(this)
for(t=0;s.k();)++t
return t},
gB(a){return!this.gt(this).k()},
gZ(a){return!this.gB(this)},
gF(a){var t=this.gt(this)
if(!t.k())throw A.l(A.aa())
return t.gn()},
E(a,b){var t,s
A.bo(b,"index")
t=this.gt(this)
for(s=b;t.k();){if(s===0)return t.gn();--s}throw A.l(A.ft(b,b-s,this,"index"))},
m(a){return A.nA(this,"(",")")}}
A.L.prototype={
m(a){return"MapEntry("+A.t(this.a)+": "+A.t(this.b)+")"}}
A.bm.prototype={
gD(a){return A.I.prototype.gD.call(this,0)},
m(a){return"null"}}
A.I.prototype={$iI:1,
T(a,b){return this===b},
gD(a){return A.dx(this)},
m(a){return"Instance of '"+A.dy(this)+"'"},
bh(a,b){throw A.l(A.kZ(this,u.C.a(b)))},
ga0(a){return A.q6(this)},
toString(){return this.m(this)}}
A.bp.prototype={
gj(a){return this.a.length},
m(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$io5:1}
A.fB.prototype={
$1(a){var t
u.P.a(a)
t=A.r(a.h(0,"feed_g"))
return(t==null?0:t)>0&&B.d.u(A.h(a.h(0,"on")),this.a)<0},
$S:0}
A.fF.prototype={
$2(a,b){return J.jo(u.eo.a(a),0,new A.fG(b),u.S)},
$S:61}
A.fG.prototype={
$2(a,b){var t
A.e(a)
t=A.r(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.fC.prototype={
$2(a,b){var t
A.e(a)
t=this.a.h(0,u.P.a(b).h(0,"on"))
return a+(t==null?this.b:t)},
$S:5}
A.fD.prototype={
$1(a){return B.d.u(A.h(u.P.a(a).h(0,"on")),A.N(this.a,-7))>=0},
$S:0}
A.fE.prototype={
$1(a){return J.m(u.P.a(a).h(0,"written"),!0)},
$S:0}
A.ed.prototype={
$1(a){var t=A.r(this.a.h(0,a))
return t==null?0:t},
$S:7}
A.e8.prototype={
$1(a){var t,s,r=u.P
r.a(a)
t=this.a
s=!1
if(J.m(a.h(0,"kind"),t.h(0,"kind")))if(!J.m(a.h(0,"id"),t.h(0,"id"))){r=u.g.a(r.a(a.h(0,"figures")).h(0,"weights"))
r=J.W(r==null?B.e:r)>1}else r=s
else r=s
return r},
$S:0}
A.e9.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.ea.prototype={
$2(a,b){var t,s
A.h(a)
A.e(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.l(0,a,s)
return s},
$S:16}
A.eb.prototype={
$2(a,b){var t,s
A.h(a)
A.e(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.l(0,a,s)
return s},
$S:16}
A.ec.prototype={
$2(a,b){var t,s=u.n
s.a(a)
s.a(b)
s=b.b
t=a.b
return s!==t?s-t:B.d.u(a.a,b.a)},
$S:70}
A.h1.prototype={
$1(a){var t,s="placed_on"
u.P.a(a)
t=this.a
return J.m(a.h(0,"kind"),t.h(0,"kind"))&&!J.m(a.h(0,"id"),t.h(0,"id"))&&B.d.u(A.h(a.h(0,s)),A.h(t.h(0,s)))<0},
$S:0}
A.h5.prototype={
$2(a,b){var t,s,r="profit_p"
u.P.a(a)
switch(b){case"profit_each_p":if(A.ac(a.h(0,r))){t=u.t
s=A.d([A.e(a.h(0,r))],t)
t=A.d([A.e(a.h(0,"placed"))],t)
t=A.B(A.j(s),A.j(t))}else t=null
break
default:t=A.r(a.h(0,b))
break}return t},
$S:68}
A.h2.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.h3.prototype={
$1(a){return A.e(u._.a(a).b)>0},
$S:19}
A.h4.prototype={
$2(a,b){var t=u._
t.a(a)
return B.a.u(A.e(t.a(b).b),A.e(a.b))},
$S:20}
A.h_.prototype={
$1(a){return B.b.a9(this.a,new A.h0(a))},
$S:15}
A.h0.prototype={
$1(a){u.P.a(a)
return J.m(a.h(0,"key"),this.a)&&J.m(a.h(0,"better"),!1)},
$S:0}
A.fY.prototype={
$1(a){return!J.m(u._.a(a).a,"unknown")},
$S:19}
A.fZ.prototype={
$2(a,b){var t=u._
t.a(a)
return B.a.u(A.e(t.a(b).b),A.e(a.b))},
$S:20}
A.eo.prototype={
$1(a){return J.m(u.P.a(a).h(0,"kind"),this.a)},
$S:0}
A.ew.prototype={
$1(a){var t,s
if(this.a==="feed")t=a
else{t=A.bb(this.b.h(0,"parties"))
s=t.$ti
s=A.aP(new A.C(t,s.i("z(i.E)").a(new A.ex(a)),s.i("C<i.E>")),u.P)
t=A.w(s==null?null:J.G(s,"name"))}return t},
$S:22}
A.ex.prototype={
$1(a){return J.m(u.P.a(a).h(0,"id"),this.a)},
$S:0}
A.eu.prototype={
$2(a,b){var t,s,r,q
u.D.a(a)
u.b5.a(b)
t=u.t
s=A.d([],t)
for(r=J.a2(a);r.k();){q=b.$1(r.gn())
if(q!=null)s.push(q)}if(s.length===0)t=null
else{r=A.d([B.b.L(s,0,new A.ev(),u.S)],t)
t=A.d([s.length],t)
t=A.B(A.j(r),A.j(t))}return t},
$S:65}
A.ev.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.ep.prototype={
$1(a){return A.r(u.P.a(a).h(0,"fcr_x100"))},
$S:10}
A.eq.prototype={
$1(a){return A.r(u.P.a(a).h(0,"death_x10"))},
$S:10}
A.er.prototype={
$1(a){var t,s,r="profit_p"
u.P.a(a)
if(A.ac(a.h(0,r))){t=u.t
s=A.d([A.e(a.h(0,r))],t)
t=A.d([A.e(a.h(0,"placed"))],t)
t=A.B(A.j(s),A.j(t))}else t=null
return t},
$S:10}
A.es.prototype={
$1(a){return J.m(u.P.a(a).h(0,"enough"),!0)},
$S:0}
A.ey.prototype={
$1(a){var t
u.P.a(a)
t=A.r(a.h(0,"profit_each_p"))
if(t==null){t=A.r(a.h(0,"fcr_x100"))
t=-(t==null?1073741824:t)}return t},
$S:24}
A.et.prototype={
$2(a,b){var t="enough",s=u.P
s.a(a)
s.a(b)
if(!J.m(a.h(0,t),b.h(0,t)))s=J.m(a.h(0,t),!0)?-1:1
else{s=this.a
s=J.jn(s.$1(b),s.$1(a))}return s},
$S:8}
A.em.prototype={
$1(a){return J.m(u.P.a(a).h(0,"id"),this.a.a)},
$S:0}
A.en.prototype={
$2(a,b){var t=u.n
t.a(a)
t.a(b)
return b.b>a.b?b:a},
$S:62}
A.e3.prototype={
$1(a){return J.m(u.P.a(a).h(0,"kind"),this.a)},
$S:0}
A.e4.prototype={
$1(a){var t=u.P
return t.a(t.a(a).h(0,"figures"))},
$S:60}
A.e6.prototype={
$1(a){var t,s,r
u.W.a(a)
t=J.K(a)
if(t.gB(a))t=null
else{s=u.t
r=A.d([t.L(a,0,new A.e7(),u.S)],s)
s=A.d([t.gj(a)],s)
s=A.B(A.j(r),A.j(s))
t=s}return t},
$S:58}
A.e7.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.e5.prototype={
$1(a){return A.e(u.P.a(a).h(0,"age_days"))},
$S:24}
A.ef.prototype={
$2(a,b){return u.c.a(a).ac(0,A.dM(A.e(b)))},
$S:54}
A.eg.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.eh.prototype={
$1(a){return u.J.a(a).c},
$S:12}
A.ei.prototype={
$1(a){return u.J.a(a).a},
$S:12}
A.ej.prototype={
$1(a){return u.J.a(a).b},
$S:12}
A.ek.prototype={
$1(a){return A.e(a)<0},
$S:29}
A.el.prototype={
$2(a,b){var t,s,r,q
A.e(a)
A.e(b)
t=this.a
s=t.length
if(!(b>=0&&b<s))return A.f(t,b)
r=t[b]
if(!(a>=0&&a<s))return A.f(t,a)
q=B.a.u(r,t[a])
return q!==0?q:B.a.u(a,b)},
$S:4}
A.eC.prototype={
$1(a){return B.d.u(A.h(u.P.a(a).h(0,"on")),this.a)>=0},
$S:0}
A.eD.prototype={
$1(a){return B.b.L(this.a,0,new A.eE(a),u.S)},
$S:7}
A.eE.prototype={
$2(a,b){return A.e(a)+A.jv(u.P.a(b),this.a)},
$S:5}
A.eL.prototype={
$2(a,b){var t,s=u.P
s.a(a)
s.a(b)
s=a.h(0,"on")
s=A.t(s==null?"":s)
t=b.h(0,"on")
return B.d.u(s,A.t(t==null?"":t))},
$S:8}
A.eF.prototype={
$3$times(a,b,c){var t,s,r=this.a,q=-a,p=A.N(r,q-6),o=A.N(r,q)
q=A.ju(this.b)
r=q.$ti
t=r.i("C<i.E>")
s=A.a5(new A.C(q,r.i("z(i.E)").a(new A.eG(p,o,b)),t),t.i("k.E"))
if(s.length<3)r=null
else{r=u.t
q=A.d([B.b.L(s,0,new A.eH(b),u.S),c],r)
r=A.d([s.length],r)
r=A.B(A.j(q),A.j(r))}return r},
$2(a,b){return this.$3$times(a,b,1)},
$S:37}
A.eG.prototype={
$1(a){var t
u.P.a(a)
t=A.h(a.h(0,"on"))
return B.d.u(t,this.a)>=0&&B.d.u(t,this.b)<=0&&A.jv(a,this.c)>0},
$S:0}
A.eH.prototype={
$2(a,b){return A.e(a)+A.jv(u.P.a(b),this.a)},
$S:5}
A.eI.prototype={
$2(a,b){var t=u.f
t.a(a)
t.a(b)
return B.a.u(A.e(a.h(0,"day")),A.e(b.h(0,"day")))},
$S:35}
A.eJ.prototype={
$1(a){return A.e(u.f.a(a).h(0,"day"))<=this.a},
$S:32}
A.eK.prototype={
$1(a){return A.e(u.f.a(a).h(0,"day"))>this.a},
$S:32}
A.jb.prototype={
$2(a,b){var t=this.a,s=t.$ti
return new A.C(t,s.i("z(i.E)").a(new A.jc(this.b,a)),s.i("C<i.E>")).L(0,0,new A.jd(b),u.S)},
$S:33}
A.jc.prototype={
$1(a){return B.a.p(A.u(A.h(u.P.a(a).h(0,"on"))+"T00:00:00Z").K(A.u(this.a+"T00:00:00Z")).a,864e8)<=this.b},
$S:0}
A.jd.prototype={
$2(a,b){var t
A.e(a)
t=A.r(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.ja.prototype={
$0(){var t,s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=l.length
if(!(k<j))return A.f(l,k)
t=l[k]
if(k===j-1)s=t
else{++k
if(!(k<j))return A.f(l,k)
s=l[k]}l=m.c
k=t.a
j=l===k
r=t.b
if(!j){q=s.b
p=u.t
o=A.d([Math.abs(q-r),l-k],p)
p=A.d([s.a-k],p)
p=A.B(A.j(o),A.j(p))
r+=p*(q<r?-1:1)}n=m.d?m.e.$2(l,"feed_g"):0
k=null
if(!(n===0)){q=m.e
p=q.$2(l,"dead")
if(typeof p!=="number")return A.ap(p)
q=q.$2(l,"culled")
if(typeof q!=="number")return A.ap(q)
q=(m.f-p-q)*r
if(q>0){k=u.t
p=A.d([n,100],k)
k=A.d([q],k)
k=A.B(A.j(p),A.j(k))}}return new A.cW([l,k,r,null,j])},
$S:34}
A.eU.prototype={
$1(a){return J.m(u.P.a(a).h(0,"id"),this.a)},
$S:0}
A.fg.prototype={
$1(a){u.P.a(a)
return a.h(0,"ended_on")==null&&B.E.C(0,a.h(0,"state"))},
$S:0}
A.fb.prototype={
$2(a,b){var t
A.e(a)
t=this.a.h(0,A.h(b))
t.toString
return a+t},
$S:33}
A.eY.prototype={
$0(){return A.d([],u.X)},
$S:31}
A.eZ.prototype={
$2(a,b){var t
A.e(a)
u.P.a(b)
if(this.a==="calf")t=0
else{t=A.jB(this.b,A.h(b.h(0,"id")))
if(t==null)t=0}return a+t},
$S:5}
A.f0.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.a.u(A.e(t.a(b).h(0,"lost")),A.e(a.h(0,"lost")))},
$S:8}
A.fd.prototype={
$0(){var t=this.a.a
return A.v(["name",t==null?"?":t,"served",0,"took",0,"not",0],u.N,u.z)},
$S:11}
A.fe.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.a.u(A.e(t.a(b).h(0,"served")),A.e(a.h(0,"served")))},
$S:8}
A.eV.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.d.aK("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:9}
A.f_.prototype={
$1(a){var t,s,r,q
u.P.a(a)
t=A.e(a.h(0,"g"))
s=this.a
r=A.e(s.h(0,"g"))
q=A.h(a.h(0,"on"))
return A.kl(B.a.p(A.u(A.h(s.h(0,"on"))+"T00:00:00Z").K(A.u(q+"T00:00:00Z")).a,864e8),t,r)},
$S:10}
A.f4.prototype={
$0(){return A.d([],u.X)},
$S:31}
A.f5.prototype={
$2(a,b){var t,s="target_on",r=u.P
r.a(a)
r.a(b)
r=a.h(0,s)
r=A.t(r==null?"9":r)
t=b.h(0,s)
return B.d.u(r,A.t(t==null?"9":t))},
$S:8}
A.fl.prototype={
$1(a){return B.b.L(this.a,0,new A.fm(a),u.S)},
$S:7}
A.fm.prototype={
$2(a,b){var t
A.e(a)
t=A.r(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.fc.prototype={
$2(a,b){var t,s="profit_p",r=u.P
r.a(a)
r.a(b)
r=A.r(a.h(0,s))
if(r==null)r=0
t=A.r(b.h(0,s))
return B.a.u(r,t==null?0:t)},
$S:8}
A.fi.prototype={
$0(){return A.R(u.N,u.P)},
$S:38}
A.fj.prototype={
$0(){return this.a},
$S:11}
A.fk.prototype={
$1(a){return J.m(u.P.a(a).h(0,"on"),this.a.a)},
$S:0}
A.f1.prototype={
$4(a,b,c,d){if(a!=null)B.b.q(this.a,A.v(["on",a,"icon",b,"title",c,"under",d],u.N,u.z))},
$3(a,b,c){return this.$4(a,b,c,null)},
$S:39}
A.f2.prototype={
$1(a){return J.m(u.P.a(a).h(0,"on"),this.a.h(0,"calved_on"))},
$S:0}
A.f3.prototype={
$2(a,b){var t,s=u.dU
s.a(a)
s.a(b)
t=B.d.u(A.h(b.b.h(0,"on")),A.h(a.b.h(0,"on")))
return t!==0?t:B.a.u(b.a,a.a)},
$S:40}
A.f8.prototype={
$1(a){return J.m(u.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:0}
A.f9.prototype={
$0(){var t,s=A.a3(this.a.h(0,"services")),r=this.b,q=s.$ti,p=q.i("C<i.E>"),o=A.a5(new A.C(s,q.i("z(i.E)").a(new A.f6(r)),p),p.i("k.E"))
s=new A.fa(o)
t=s.$1(B.F)
return A.v(["id",r.h(0,"id"),"name",A.b7(r),"species",r.h(0,"species"),"lot",r.h(0,"lot"),"served",o.length,"took",t,"not",s.$1(B.fm)],u.N,u.z)},
$S:11}
A.f6.prototype={
$1(a){return J.m(u.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:0}
A.fa.prototype={
$1(a){var t=this.a,s=A.T(t)
return new A.C(t,s.i("z(1)").a(new A.f7(u.cq.a(a))),s.i("C<1>")).gj(0)},
$S:41}
A.f7.prototype={
$1(a){return this.a.C(0,u.P.a(a).h(0,"state"))},
$S:0}
A.eW.prototype={
$1(a){var t
u.P.a(a)
t=this.a
if(t!=null)t=J.m(a.h(0,"id"),t)
else{t=this.b
t=A.aD(A.w(a.h(0,"chip")))===t||A.aD(A.w(a.h(0,"tag")))===t}return t},
$S:0}
A.fs.prototype={
$1(a){var t=A.r(this.a.h(0,a))
return t==null?0:t},
$S:7}
A.fn.prototype={
$1(a){var t,s,r=this.a
if(r==null)r=0
else{t=J.U(u.j.a(this.b.h(0,"days")),u.P)
s=t.$ti
s=new A.C(t,s.i("z(i.E)").a(new A.fo(r)),s.i("C<i.E>")).L(0,0,new A.fp(a),u.S)
r=s}return r},
$S:7}
A.fo.prototype={
$1(a){return B.d.u(A.h(u.P.a(a).h(0,"on")),this.a)>0},
$S:0}
A.fp.prototype={
$2(a,b){var t
A.e(a)
t=A.r(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.fr.prototype={
$3(a,b,c){return new A.bM(c,$.b?a:b)},
$S:42}
A.fq.prototype={
$1(a){return u.P.a(a).h(0,"weight_g")!=null},
$S:0}
A.he.prototype={
$1(a){return J.m(u.P.a(a).h(0,"id"),this.a)},
$S:0}
A.hf.prototype={
$2(a,b){return b==null?a:b+": "+a},
$S:43}
A.fX.prototype={
$2(a,b){var t=u.B,s=t.a(a).a
t=t.a(b).a
return B.d.u(s[0]+s[2]+s[1],t[0]+t[2]+t[1])},
$S:44}
A.j9.prototype={
$1(a){var t=A.r(this.a.h(0,a))
return t==null?0:t},
$S:7}
A.j8.prototype={
$1(a){return u.B.a(a).a[0]!==this.a.h(0,"today")},
$S:45}
A.eR.prototype={
$2(a,b){var t,s,r=u.g.a(this.a.h(0,a))
if(r==null)r=B.e
t=u.P
r=J.U(r,t)
s=r.$ti
t=A.aP(new A.C(r,s.i("z(i.E)").a(new A.eS(b)),s.i("C<i.E>")),t)
return A.w(t==null?null:J.G(t,"name"))},
$S:46}
A.eS.prototype={
$1(a){return J.m(u.P.a(a).h(0,"id"),this.a)},
$S:0}
A.eQ.prototype={
$1(a){var t=A.r(this.a.h(0,a))
return t==null?0:t},
$S:7}
A.eN.prototype={
$1(a){var t=u.hc
return new A.C(new A.bl(u.eO.a(a),t),t.i("z(k.E)").a(new A.eO()),t.i("C<k.E>")).O(0,", ")},
$S:47}
A.eO.prototype={
$1(a){return A.h(a).length!==0},
$S:15}
A.eP.prototype={
$1(a){return A.ac(this.a.h(0,a))?A.ah(this.b.$1(a),!0):null},
$S:22}
A.eM.prototype={
$2(a,b){return A.e(a)+A.e(u.f.a(b).h(0,"ml"))},
$S:48}
A.h7.prototype={
$1(a){var t=a.h(0,0)
t.toString
t=A.bx(t)
if(!(t>=0&&t<10))return A.f("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)
return"\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef"[t]},
$S:9}
A.h9.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.d.aK("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:9}
A.h8.prototype={
$1(a){return A.t(a.h(0,1))+","},
$S:9}
A.cz.prototype={
gbe(){var t=A.w(this.a.h(0,"feed_unit"))
return t==null?"bag":t},
gaI(){var t=A.w(this.a.h(0,"egg_unit"))
return t==null?"piece":t},
bd(a,b){var t
switch(a){case"bag":if(b==null){t=A.r(this.a.h(0,"bag_kg"))
t=(t==null?50:t)*1000}else t=b
break
case"mon":t=A.r(this.a.h(0,"mon_g"))
if(t==null)t=4e4
break
default:t=1000
break}return t},
bc(a,b){var t=this.gbe(),s=u.t,r=A.d([a,10],s)
s=A.d([this.bd(t,b)],s)
return A.hr(A.B(A.j(r),A.j(s)),1)+" "+A.lk(t)},
aJ(a){return this.bc(a,null)},
ag(a){var t,s,r,q,p,o=null,n=B.A.h(0,this.gaI())
n.toString
t=B.a.V(a,n)
s=B.a.v(a,n)
if(n===1){n=A.x(A.y(a),o)+"\u099f\u09bf"
r=A.x(A.y(a),o)+" eggs"
return $.b?n:r}n=A.x(A.y(t),o)
r=A.lj(this.gaI())
if(s===0)q=""
else{q=" "+A.x(A.y(s),o)+"\u099f\u09bf"
p=" + "+A.x(A.y(s),o)
q=$.b?q:p}return n+" "+r+q}}
A.hi.prototype={
$6$about$more$n$time(a,b,c,d,e,f){var t,s,r,q,p
u.P.a(d)
for(t=this.a,s=t.$ti,t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E"),r=this.b;t.k();){q=t.d
if(q==null)q=s.a(q)
p=!1
if(J.m(q.h(0,"task"),a))if(!(J.m(q.h(0,"state"),"done")&&J.m(q.h(0,"due_on"),b)))if(J.m(q.h(0,"state"),"later")){q=A.h(q.h(0,"until"))
if(q===r)q=0
else q=q<r?-1:1
q=q>0}else q=p
else q=!0
else q=p
if(q)return}t=A.R(u.N,u.z)
t.l(0,"task",a)
t.l(0,"kind",B.b.gF(a.split(":")))
t.l(0,"due_on",b)
t.l(0,"time",f)
t.l(0,"about",c)
t.l(0,"n",e)
t.J(0,d)
B.b.q(this.c,t)},
$2(a,b){return this.$6$about$more$n$time(a,b,null,B.k,null,null)},
$4$about$n(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.k,d,null)},
$4$about$time(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.k,null,d)},
$3$about(a,b,c){return this.$6$about$more$n$time(a,b,c,B.k,null,null)},
$5$about$more$n(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,e,null)},
$4$more$n(a,b,c,d){return this.$6$about$more$n$time(a,b,null,c,d,null)},
$4$n$time(a,b,c,d){return this.$6$about$more$n$time(a,b,null,B.k,c,d)},
$4$about$more(a,b,c,d){return this.$6$about$more$n$time(a,b,c,d,null,null)},
$5$about$more$time(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,null,e)},
$S:49}
A.hj.prototype={
$1(a){var t=u.r.a(a).a,s=this.a
return t<=s&&t>s-3},
$S:50}
A.hk.prototype={
$2(a,b){var t=u.r
t.a(a)
t.a(b)
return b.a>a.a?b:a},
$S:51}
A.hl.prototype={
$1(a){return J.m(u.P.a(a).h(0,"state"),"milking")},
$S:0}
A.hm.prototype={
$1(a){u.P.a(a)
return J.m(a.h(0,"on"),this.b)&&J.m(a.h(0,"session"),this.a.a)},
$S:0}
A.ho.prototype={
$1(a){var t,s
u.P.a(a)
t=A.t(a.h(0,"due_on"))
s=a.h(0,"time")
return t+" "+A.t(s==null?"99":s)+" "+A.t(a.h(0,"task"))},
$S:52}
A.hn.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
t=this.a
return J.jn(t.$1(a),t.$1(b))},
$S:8}
A.hg.prototype={
$1(a){return B.d.u(a,this.a)<=0},
$S:15}
A.hh.prototype={
$2(a,b){A.e(a)
A.e(b)
return a>b?a:b},
$S:4}
A.fR.prototype={
gj(a){return this.b},
P(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b===0)return
t=g.b
s=t+b
g.bz(B.a.X(s+7,3))
if(b===8&&(t&7)===0&&a>=0&&a<=255){r=g.a
q=B.a.X(t,3)
r.$flags&2&&A.D(r)
if(!(q<r.length))return A.f(r,q)
r[q]=a
g.b=s
return}for(r=g.a,q=r.length,p=r.$flags|0,o=b;o>0;o=k){n=B.a.X(t,3)
m=8-(t&7)
l=o<m?o:m
k=o-l
j=B.a.a7(a,k)
i=B.a.U(1,l)
if(!(n<q))return A.f(r,n)
h=r[n]
i=B.a.U((j&i-1)>>>0,m-l)
p&2&&A.D(r)
r[n]=(h|i)>>>0
t+=l}g.b=s},
m(a){var t,s,r,q,p,o,n,m,l,k=this.b,j=new Uint8Array(k),i=B.a.X(k,3)
for(t=this.a,s=t.length,r=0,q=0;q<i;++q){if(!(q<s))return A.f(t,q)
p=t[q]
for(o=7;o>=0;--o,r=n){n=r+1
m=B.a.aF(p,o)
if(!(r>=0&&r<k))return A.f(j,r)
j[r]=(m&1)+48}}l=k&7
if(l>0){if(!(i<s))return A.f(t,i)
p=t[i]
for(q=0;q<l;++q,r=n){n=r+1
t=B.a.aF(p,7-q)
if(!(r>=0&&r<k))return A.f(j,r)
j[r]=(t&1)+48}}return A.o6(j)},
bz(a){var t,s,r=this.a,q=r.length
if(q<a){t=q===0?4:q*2
while(t<a)t*=2
s=new Uint8Array(t)
B.h.ai(s,0,q,r)
this.a=s}}}
A.fT.prototype={
$1(a){return A.e(a)>255},
$S:29}
A.co.prototype={
gj(a){return this.b.length},
gY(a){return this.b.length*8},
an(a){var t,s,r
for(t=this.b,s=t.length,r=0;r<s;++r)a.P(t[r],8)},
$ibn:1,
gae(){return B.ey}}
A.dB.prototype={
an(a){var t,s,r,q,p=this.a,o=p.length,n=B.a.v(o,3),m=o-n
for(t=0;t<m;t+=3){s=p[t]
r=t+1
if(!(r<o))return A.f(p,r)
r=p[r]
q=t+2
if(!(q<o))return A.f(p,q)
a.P(s*100+r*10+p[q],10)}switch(n){case 2:s=o-2
if(!(s>=0))return A.f(p,s)
s=p[s]
r=o-1
if(!(r>=0))return A.f(p,r)
a.P(s*10+p[r],7)
break
case 1:a.P(B.h.gam(p),4)
break}},
gj(a){return this.a.length},
gY(a){var t=this.a.length,s=B.a.v(t,3),r=(t/3|0)*10
if(s===1)r+=4
else if(s===2)r+=7
return r},
$ibn:1,
gae(){return B.ew}}
A.dz.prototype={
an(a){var t,s,r,q,p,o=this.a,n=o.length,m=B.a.v(n,2),l=n-m
for(t=0;t<l;t+=2){s=$.ka()
r=J.K(s)
q=r.h(s,o.charCodeAt(t))
q.toString
p=t+1
if(!(p<n))return A.f(o,p)
p=r.h(s,o.charCodeAt(p))
p.toString
a.P(q*45+p,11)}if(m>0){s=$.ka()
r=n-1
if(!(r>=0))return A.f(o,r)
r=J.G(s,o.charCodeAt(r))
r.toString
a.P(r,6)}},
gj(a){return this.a.length},
gY(a){var t=this.a.length,s=B.a.v(t,2),r=B.a.p(t,2)*11
return s===1?r+6:r},
$ibn:1,
gae(){return B.ex}}
A.fQ.prototype={
$0(){var t,s=A.cg(91,null,!1,u.I)
for(t=0;t<45;++t)B.b.l(s,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".charCodeAt(t),t)
return s},
$S:53}
A.dA.prototype={
gae(){return B.ez},
gj(a){return 0},
gY(a){var t,s=this.a
A:{if(s<128){t=8
break A}if(s<16384){t=16
break A}t=24
break A}return t},
an(a){var t=this.a
if(t<128)a.P(t,8)
else if(t<16384)a.P(t|32768,16)
else a.P(t|12582912,24)},
$ibn:1}
A.fU.prototype={
aZ(){return"QrErrorCorrectLevel."+this.b}}
A.fu.prototype={
m(a){return"Input too long. "+this.a+" > "+this.b}}
A.bH.prototype={
aZ(){return"QrMode."+this.b},
aR(a){var t,s=null
if(a<1||a>40)throw A.l(A.a1(a,1,40,"type",s))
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
A.fV.prototype={
bR(a){var t,s,r,q
for(t=A.nU(a),s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.Q)(t),++q)B.b.q(r,t[q])}}
A.dC.prototype={
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.f(t,b)
return t[b]},
gj(a){return this.a.length},
c8(a){var t,s,r,q,p,o,n,m,l="must be >= 1",k=a.a,j=k.length,i=this.a,h=i.length,g=h+j-1,f=new Uint8Array(g)
for(t=0;t<h;++t){s=i[t]
if(s===0)continue
if(s>=1){r=$.d6()
if(!(s<256))return A.f(r,s)
q=r[s]}else q=A.V(A.b_(s,"n",l))
for(p=0;p<j;++p){o=k[p]
if(o===0)continue
r=t+p
if(!(r<g))return A.f(f,r)
n=f[r]
if(o>=1){m=$.d6()
if(!(o<256))return A.f(m,o)
m=m[o]}else m=A.V(A.b_(o,"n",l))
m=$.e_()[B.a.v(q+m,255)]
if(!(r<g))return A.f(f,r)
f[r]=(n^m)>>>0}}return new A.dC(f)},
c7(a){var t,s,r,q,p,o,n,m,l,k,j="must be >= 1",i=a.a,h=i.length,g=this.a,f=g.length-h
if(f<0)return this
t=new Uint8Array(A.oN(g))
s=f+1
if(0>=h)return A.f(i,0)
r=A.q8(i[0])
for(g=t.length,q=0;q<s;++q){if(!(q<g))return A.f(t,q)
p=t[q]
if(p===0)continue
if(p>=1){f=$.d6()
if(!(p<256))return A.f(f,p)
f=f[p]}else f=A.V(A.b_(p,"n",j))
o=f-r
for(n=0;n<h;++n){m=i[n]
if(m===0)continue
f=q+n
if(!(f<g))return A.f(t,f)
l=t[f]
if(m>=1){k=$.d6()
if(!(m<256))return A.f(k,m)
k=k[m]}else k=A.V(A.b_(m,"n",j))
k=$.e_()[B.a.v(k+o,255)]
t.$flags&2&&A.D(t)
t[f]=(l^k)>>>0}}return A.fW(B.h.bm(t,s),0)}}
A.fS.prototype={
sbv(a){this.e=u.w.a(a)}}
A.cp.prototype={
bK(a,b,c){var t=this.e,s=a*this.a+b,r=c?2:1
t.$flags&2&&A.D(t)
if(!(s>=0&&s<t.length))return A.f(t,s)
t[s]=r},
aE(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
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
t.$flags&2&&A.D(t)
if(!(i>=0&&i<t.length))return A.f(t,i)
t[i]=h}}},
bL(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b-1
if(!(c>=0&&c<40))return A.f(B.v,c)
t=B.v[c]
for(c=t.length,s=this.e,r=this.a,q=s.length,p=0;p<c;++p)for(o=0;o<c;++o){n=t[p]
m=t[o]
l=n*r+m
if(!(l<q))return A.f(s,l)
if(s[l]!==0)continue
for(k=-2;k<=2;++k)for(l=(n+k)*r,j=k!==-2,i=k!==2,h=k===0,g=-2;g<=2;++g){f=!0
if(j)if(i){if(g!==-2)if(g!==2)e=h&&g===0
else e=f
else e=f
f=e}e=l+(m+g)
d=f?2:1
s.$flags&2&&A.D(s)
if(!(e>=0&&e<q))return A.f(s,e)
s[e]=d}}},
bM(){var t,s,r,q,p,o,n,m
for(t=this.a,s=t-8,r=this.e,q=r.length,p=8;p<s;++p){o=p*t+6
if(!(o<q))return A.f(r,o)
if(r[o]!==0)continue
n=(p&1)===0?2:1
r.$flags&2&&A.D(r)
r[o]=n}for(t=6*t,m=8;m<s;++m){o=t+m
if(!(o<q))return A.f(r,o)
if(r[o]!==0)continue
n=(m&1)===0?2:1
r.$flags&2&&A.D(r)
r[o]=n}},
b5(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=A.pm((k.c.a<<3|a)>>>0)
for(t=k.a,s=t-15,r=k.e,q=!b,p=r.$flags|0,o=0;o<15;++o){n=q&&(B.a.a8(j,o)&1)===1
if(o<6){m=o*t+8
l=n?2:1
p&2&&A.D(r)
if(!(m<r.length))return A.f(r,m)
r[m]=l}else if(o<8){m=(o+1)*t+8
l=n?2:1
p&2&&A.D(r)
if(!(m<r.length))return A.f(r,m)
r[m]=l}else{m=(s+o)*t+8
l=n?2:1
p&2&&A.D(r)
if(!(m>=0&&m<r.length))return A.f(r,m)
r[m]=l}}for(s=8*t,o=0;o<15;++o){n=q&&(B.a.a8(j,o)&1)===1
if(o<8){m=s+(t-o-1)
l=n?2:1
p&2&&A.D(r)
if(!(m>=0&&m<r.length))return A.f(r,m)
r[m]=l}else{m=15-o-1
if(o<9){m=s+(m+1)
l=n?2:1
p&2&&A.D(r)
if(!(m<r.length))return A.f(r,m)
r[m]=l}else{m=s+m
l=n?2:1
p&2&&A.D(r)
if(!(m<r.length))return A.f(r,m)
r[m]=l}}}k.bK(t-8,8,q)},
b6(a){var t,s,r,q,p,o,n,m=A.pn(this.b)
for(t=this.a,s=this.e,r=!a,q=0;q<18;++q){p=r&&(B.a.a8(m,q)&1)===1
o=B.a.p(q,3)*t+(B.a.v(q,3)+t-8-3)
n=p?2:1
s.$flags&2&&A.D(s)
if(!(o>=0&&o<s.length))return A.f(s,o)
s[o]=n}for(q=0;q<18;++q){p=r&&(B.a.a8(m,q)&1)===1
o=(B.a.v(q,3)+t-8-3)*t+B.a.p(q,3)
n=p?2:1
s.$flags&2&&A.D(s)
if(!(o>=0&&o<s.length))return A.f(s,o)
s[o]=n}},
bE(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
u.bW.a(a)
t=this.a
s=t-1
for(r=this.e,q=a.length,p=r.length,o=r.$flags|0,n=s,m=-1,l=0;n>0;n-=2){if(n===6)--n
for(;;){if(!(0<=s&&s<t))break
for(k=s*t,j=0;j<2;++j){i=k+(n-j)
if(!(i>=0&&i<p))return A.f(r,i)
if(r[i]!==0)continue
h=l>>>3
g=l+1
f=h<q&&(B.a.aF(a[h],7-(l&7))&1)===1
e=B.P.bp(f,!1)?2:1
o&2&&A.D(r)
r[i]=e
l=g}s+=m}s-=m
m=-m}},
bs(a,b){var t,s,r,q,p,o,n,m,l,k=A.oT(a)
for(t=this.a,s=b.length,r=this.e,q=r.length,p=r.$flags|0,o=0,n=0;n<t;++n)for(m=0;m<t;++m,++o){if(!(o>=0&&o<s))return A.f(b,o)
if(b[o]===0&&k.$2(n,m)){if(!(o<q))return A.f(r,o)
l=r[o]
p&2&&A.D(r)
r[o]=l^3}}}}
A.iZ.prototype={
$2(a,b){return(a+b&1)===0},
$S:6}
A.j_.prototype={
$2(a,b){return(a&1)===0},
$S:6}
A.j0.prototype={
$2(a,b){return B.a.v(b,3)===0},
$S:6}
A.j1.prototype={
$2(a,b){return B.a.v(a+b,3)===0},
$S:6}
A.j2.prototype={
$2(a,b){return(B.a.p(a,2)+B.a.p(b,3)&1)===0},
$S:6}
A.j3.prototype={
$2(a,b){var t=a*b
return B.a.v(t,2)+B.a.v(t,3)===0},
$S:6}
A.j4.prototype={
$2(a,b){var t=a*b
return(B.a.v(t,2)+B.a.v(t,3)&1)===0},
$S:6}
A.j5.prototype={
$2(a,b){return(B.a.v(a*b,3)+B.a.v(a+b,2)&1)===0},
$S:6}
A.dD.prototype={}
A.hL.prototype={
$1(a){$.J=u.P.a(J.G(a,0))
return null},
$S:55}
A.hM.prototype={
$1(a){return $.b=A.k_(J.G(a,0))},
$S:56}
A.hN.prototype={
$1(a){var t=J.K(a)
return A.po(A.h(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:57}
A.hY.prototype={
$1(a){var t=J.K(a),s=u.j,r=u.S,q=A.ch(s.a(t.h(a,0)),!0,r)
r=A.ch(s.a(t.h(a,1)),!0,r)
return A.B(A.j(q),A.j(r))},
$S:27}
A.i8.prototype={
$1(a){var t=J.K(a)
return A.N(A.h(t.h(a,0)),A.e(t.h(a,1)))},
$S:1}
A.ik.prototype={
$1(a){return A.lg(u.P.a(J.G(a,0)),A.h($.J.h(0,"today")))},
$S:14}
A.iw.prototype={
$1(a){var t,s,r,q,p=u.g.a($.J.h(0,"holds"))
if(p==null)p=B.e
p=J.U(p,u.P)
t=J.K(a)
s=A.h(t.h(a,0))
r=A.h(t.h(a,1))
q=A.w(t.h(a,2))
return A.kL(p,A.w(t.h(a,3)),q,r,s)},
$S:3}
A.iH.prototype={
$1(a){var t,s,r,q,p,o,n=A.d([],u.d)
for(t=A.q2(u.P.a(J.G(a,0))),s=t.length,r=u.N,q=u.O,p=0;p<t.length;t.length===s||(0,A.Q)(t),++p){o=t[p].a
n.push(A.v(["day",o[0],"grams",o[2],"weighed",o[4],"fcr_x100",o[1]],r,q))}return n},
$S:26}
A.iS.prototype={
$1(a){return A.mw($.J,u.P.a(J.G(a,0)))},
$S:23}
A.iW.prototype={
$1(a){return A.nG($.J,u.P.a(J.G(a,0)))},
$S:2}
A.iX.prototype={
$1(a){var t=J.K(a),s=u.P,r=A.nI($.J,s.a(t.h(a,0)),s.a(t.h(a,1)))
if(r==null)t=null
else{t=A.dq(r,u.N,u.z)
t.l(0,"words",A.nH(r))}return t},
$S:23}
A.hO.prototype={
$1(a){var t,s,r,q=A.d([],u.o)
for(t=u.N,s=0;s<11;++s){r=B.dM[s]
q.push(A.v(["id",r,"words",A.ee(r),"icon",A.mA(r)],t,t))}return q},
$S:13}
A.hP.prototype={
$1(a){var t=$.J,s=J.K(a),r=A.w(s.h(a,0))
return A.mz(t,A.e(s.h(a,1)),r)},
$S:2}
A.hQ.prototype={
$1(a){var t,s,r,q,p=A.d([],u.ez)
for(t=u.N,s=u.K,r=0;r<4;++r){q=B.dA[r]
p.push(A.v(["id",q,"words",A.kf(q),"means",A.my(q),"dots",A.mx(q)],t,s))}return p},
$S:66}
A.hR.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=A.d([],u.X)
for(t=u.P,s=J.K(a),r=u.N,q=u.z,p=0;p<6;++p){o=B.cF[p]
n=t.a(s.h(a,0))
m=o==="gain_x10"?A.kM(n):A.r(t.a(n.h(0,"figures")).h(0,o))
if(A.ac(m)){n=A.R(r,q)
n.l(0,"key",o)
l=o==="no_loss_price_p"
if(l)k=$.b?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09ac\u09c7\u099a\u09b2\u09c7 \u09b2\u09cb\u0995\u09b8\u09be\u09a8, \u09e7 \u0995\u09c7\u099c\u09bf":"Below this a loss, 1 kg"
else k=A.l8(o)
n.l(0,"name",k)
n.l(0,"say",l?A.ah(m,!1):A.h6(o,m))
n.J(0,A.ny(t.a(s.h(a,0)),o))
j.push(n)}}return j},
$S:3}
A.hS.prototype={
$1(a){var t,s,r,q,p=A.o0($.J,u.P.a(J.G(a,0))),o=u.N,n=u.z,m=A.dq(p,o,n),l=A.d([],u.X)
for(t=u.j.a(p.h(0,"lines")),s=A.T(t).i("aq<1,n<c,@>>"),t=new A.aq(t,s),t=new A.q(t,t.gj(0),s.i("q<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
q=A.cf(o,n)
q.J(0,r)
q.l(0,"name",A.l8(A.h(r.h(0,"key"))))
q.l(0,"say",A.h6(A.h(r.h(0,"key")),A.e(r.h(0,"value"))))
q.l(0,"say_before",r.h(0,"before")==null?null:A.h6(A.h(r.h(0,"key")),A.e(r.h(0,"before"))))
l.push(q)}m.l(0,"lines",l)
return m},
$S:2}
A.hT.prototype={
$1(a){var t=J.K(a)
return A.n6($.J,A.h(t.h(a,0)),A.h(t.h(a,1)))},
$S:2}
A.hU.prototype={
$1(a){var t=$.J,s=J.K(a),r=A.h(s.h(a,0)),q=A.h(s.h(a,1))
return A.mv(t,A.e(s.h(a,2)),A.r(s.h(a,3)),r,q)},
$S:2}
A.hV.prototype={
$1(a){return A.mu(A.h($.J.h(0,"today")))},
$S:3}
A.hW.prototype={
$1(a){var t,s,r,q=A.d([],u.o)
for(t=u.N,s=0;s<4;++s){r=B.w[s]
q.push(A.v(["id",r,"words",A.ky(r)],t,t))}return q},
$S:13}
A.hX.prototype={
$1(a){return B.A},
$S:67}
A.hZ.prototype={
$1(a){var t,s,r,q="today",p=J.K(a),o=u.P,n=o.a(p.h(a,0)),m=A.nb(n,A.h($.J.h(0,q)),A.r(p.h(a,1)))
o=A.fv(A.nf(n,A.h($.J.h(0,q))),o)
p=A.ng(n,A.pg(n))
t=A.na(n,A.h($.J.h(0,q)))
s=A.ne(n)
if(m==null)r=null
else{r=A.dq(m,u.N,u.z)
r.l(0,"words",A.nc(m,A.h($.J.h(0,q))))}return A.v(["rate",o,"weeks",p,"cost",t,"lots",s,"cull",r,"light",A.nd(n,A.h($.J.h(0,q)))],u.N,u.O)},
$S:18}
A.i_.prototype={
$1(a){return A.jw(A.e(J.G(a,0)))},
$S:1}
A.i0.prototype={
$1(a){var t,s,r,q,p=A.d([],u.d)
for(t=u.N,s=u.O,r=0;r<4;++r){q=B.dI[r]
p.push(A.v(["id",q,"words",A.kA(q),"days",B.en.h(0,q)],t,s))}return p},
$S:26}
A.i1.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=u.P.a(J.G(a,0)),k=A.e(l.h(0,"eggs")),j=A.r(l.h(0,"clear")),i=A.r(l.h(0,"dead"))
if(i==null)i=0
t=A.r(l.h(0,"hatched"))
s=A.N(A.h(l.h(0,"set_on")),A.e(l.h(0,"check_day")))
l=A.N(A.h(l.h(0,"set_on")),A.e(l.h(0,"days")))
r=j==null
q=null
if(!r)if(k>0){q=u.t
p=A.d([k-j,1000],q)
q=A.d([k],q)
q=A.B(A.j(p),A.j(q))}p=t==null
o=null
if(!p)if(k>0){o=u.t
n=A.d([t,1000],o)
o=A.d([k],o)
o=A.B(A.j(n),A.j(o))}n=null
if(p||r)p=n
else{p=k-j
if(p>0){n=u.t
m=A.d([t,1000],n)
n=A.d([p],n)
n=A.B(A.j(m),A.j(n))
p=n}else p=n}return A.v(["check_on",s,"out_on",l,"fertile_x10",q,"of_all_x10",o,"of_fertile_x10",p,"left",k-(r?0:j)-i],u.N,u.z)},
$S:2}
A.i2.prototype={
$1(a){var t=u.Y.a($.J.h(0,"farm")),s=t==null?null:t.h(0,"settings")
t=u.f.b(s)?s:B.f
t=A.jC(t,A.h(J.G(a,0))).a
return A.v(["cycle",t[1],"gestation",t[3],"dry",t[2],"check",t[0],"wait",t[4]],u.N,u.I)},
$S:69}
A.i3.prototype={
$1(a){var t=u.P.a(J.G(a,0)),s=A.nv($.J,t),r=A.kH($.J,t),q=A.dq(A.kK($.J,t),u.N,u.z)
q.l(0,"standing",s)
q.l(0,"words",A.hb(s))
q.l(0,"group",r)
q.l(0,"group_name",A.dg(r))
return q},
$S:2}
A.i4.prototype={
$1(a){return A.nm($.J)},
$S:3}
A.i5.prototype={
$1(a){var t,s,r,q=A.d([],u.o)
for(t=u.N,s=0;s<7;++s){r=B.bV[s]
q.push(A.v(["id",r,"words",A.dg(r),"icon",A.kD(r)],t,t))}return q},
$S:13}
A.i6.prototype={
$1(a){return A.jB($.J,A.h(J.G(a,0)))},
$S:17}
A.i7.prototype={
$1(a){return A.v(["late",A.no($.J),"day",A.kI($.J),"repeats",A.nt($.J),"sires",A.kJ($.J,"sire"),"hands",A.kJ($.J,"technician"),"males",A.nr($.J)],u.N,u.O)},
$S:18}
A.i9.prototype={
$1(a){var t=J.K(a),s=A.nn($.J,u.P.a(t.h(a,0)),A.w(t.h(a,1)),A.w(t.h(a,2)))
A:{if(typeof s=="string"){t=A.nj(s)
break A}t=null
break A}return t},
$S:71}
A.ia.prototype={
$1(a){return A.jA($.J,u.P.a(J.G(a,0)))},
$S:2}
A.ib.prototype={
$1(a){return A.nq($.J)},
$S:3}
A.ic.prototype={
$1(a){return A.nx($.J,A.e(J.G(a,0)))},
$S:2}
A.id.prototype={
$1(a){return A.ns($.J)},
$S:3}
A.ie.prototype={
$1(a){return A.nw($.J)},
$S:3}
A.ig.prototype={
$1(a){return A.np($.J,u.P.a(J.G(a,0)))},
$S:3}
A.ih.prototype={
$1(a){return A.kF(A.h(J.G(a,0)))},
$S:1}
A.ii.prototype={
$1(a){var t=A.nl($.J,A.h(J.G(a,0)))
return t==null?null:t.h(0,"id")},
$S:109}
A.ij.prototype={
$1(a){return"animal:"},
$S:1}
A.il.prototype={
$1(a){var t,s,r,q,p,o=A.d([],u.gy)
for(t=A.nu(A.e(J.G(a,0))),s=t.length,r=u.eQ,q=0;q<t.length;t.length===s||(0,A.Q)(t),++q){p=t[q]
o.push(A.d([p.a,p.b],r))}return o},
$S:73}
A.im.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.o,d=A.d([],e)
for(t=u.N,s=0;s<8;++s){r=B.d0[s]
d.push(A.v(["id",r,"words",A.kG(r)],t,t))}q=A.d([],e)
for(s=0;s<3;++s){r=B.dw[s]
q.push(A.v(["id",r,"words",A.kB(r)],t,t))}e=A.d([],e)
for(s=0;s<4;++s){r=B.z[s]
e.push(A.v(["id",r,"words",A.kE(r)],t,t))}p=A.d([],u.d)
for(o=u.K,s=0;s<5;++s){n=B.cI[s]
p.push(A.v(["mark",n,"words",A.jx(n),"means",A.ni(n)],t,o))}o=A.jx(null)
p.push(A.v(["mark",null,"words",o,"means",$.b?"\u098f\u0987 \u09ac\u09be\u0981\u099f \u09ac\u09a8\u09cd\u09a7":"This quarter is blind"],t,u.x))
o=u.s
m=A.d([],o)
for(n=1;n<=5;++n)m.push(A.nk(n))
l=$.b
k=l?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0, \u09b6\u09c1\u0995\u09a8\u09cb \u0993 \u0986\u09b2\u09be\u09a6\u09be \u099c\u09be\u09af\u09bc\u0997\u09be":"A clean, dry place of her own"
j=l?"\u09aa\u09c1\u09b0\u09c1 \u0996\u09a1\u09bc\u09c7\u09b0 \u09ac\u09bf\u099b\u09be\u09a8\u09be":"Thick straw to lie on"
i=l?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u0995\u09be\u09aa\u09a1\u09bc, \u0997\u09b0\u09ae \u09aa\u09be\u09a8\u09bf \u0993 \u09b8\u09be\u09ac\u09be\u09a8":"Clean cloths, warm water and soap"
h=l?"\u09a8\u09be\u09ad\u09bf\u09a4\u09c7 \u09a6\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6\u09ae\u09a4\u09cb":"Disinfectant for the navel, as the vet advised"
g=l?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7 \u0996\u09be\u0993\u09af\u09bc\u09be\u09a8\u09cb\u09b0 \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u09ac\u09cb\u09a4\u09b2 \u09ac\u09be \u09ac\u09be\u09b2\u09a4\u09bf":"A clean bottle or bucket for the first milk"
f=l?"\u09b0\u09be\u09a4\u09c7\u09b0 \u0986\u09b2\u09cb \u09ac\u09be \u099f\u09b0\u09cd\u099a":"A light for the night"
k=A.d([k,j,i,h,g,f,l?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0 \u09b9\u09be\u09a4\u09c7\u09b0 \u0995\u09be\u099b\u09c7":"The number of the vet at hand"],o)
l=$.b
j=l?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be \u0995\u09b0\u09c7 \u09a8\u09bf\u09a8, \u09aa\u09cd\u09b0\u09a6\u09be\u09b9 \u09a5\u09be\u0995\u09b2\u09c7 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a6\u09c7\u0996\u09be\u09a8":"Test the udder; see the vet first if a quarter is ill"
i=l?"\u09a6\u09be\u09a8\u09be\u09a6\u09be\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u0995\u09ae\u09be\u09a8, \u0996\u09a1\u09bc \u0993 \u09aa\u09be\u09a8\u09bf \u099a\u09b2\u09ac\u09c7":"Less concentrate; hay and water go on"
h=l?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb \u09a6\u09c1\u0987 \u09ac\u09c7\u09b2\u09be \u09a5\u09c7\u0995\u09c7 \u098f\u0995 \u09ac\u09c7\u09b2\u09be, \u09a4\u09be\u09b0\u09aa\u09b0 \u09ac\u09a8\u09cd\u09a7":"From two milkings to one, then stop"
g=l?"\u09b6\u09c7\u09b7 \u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u09aa\u09b0 \u09ac\u09be\u0981\u099f \u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u09b0\u09be\u0996\u09c1\u09a8":"Keep the teats clean after the last milking"
return A.v(["signs",d,"eases",q,"quarters",e,"marks",p,"scores",m,"prepare",k,"drying",A.d([j,i,h,g,l?"\u0993\u09b2\u09be\u09a8\u09c7 \u0993\u09b7\u09c1\u09a7 \u09b2\u09be\u0997\u09ac\u09c7 \u0995\u09bf \u09a8\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"Ask the vet whether the udder needs medicine"],o)],t,u.ew)},
$S:74}
A.io.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.d([],u.X)
for(t=A.jP($.J),s=t.length,r=u.N,q=u.z,p=0;p<t.length;t.length===s||(0,A.Q)(t),++p){o=t[p]
n=A.cf(r,q)
n.J(0,o)
n.J(0,A.lQ(A.jO($.J,o)))
m.push(n)}return m},
$S:3}
A.ip.prototype={
$1(a){return A.q0($.J)},
$S:1}
A.iq.prototype={
$1(a){var t=J.K(a)
return A.lQ(A.nh($.J,A.h(t.h(a,0)),u.P.a(t.h(a,1))))},
$S:2}
A.ir.prototype={
$1(a){return A.kY(A.h(J.G(a,0)))},
$S:1}
A.is.prototype={
$1(a){return B.dl},
$S:14}
A.it.prototype={
$1(a){return A.jG(A.h(J.G(a,0)))},
$S:1}
A.iu.prototype={
$1(a){return A.lb(A.h(J.G(a,0)))},
$S:1}
A.iv.prototype={
$1(a){return A.hb(A.h(J.G(a,0)))},
$S:1}
A.ix.prototype={
$1(a){return A.o4(A.h(J.G(a,0)))},
$S:1}
A.iy.prototype={
$1(a){var t=J.K(a),s=u.N
return A.v(["name",A.kU(A.h(t.h(a,0))),"icon",A.nJ(A.h(t.h(a,0)))],s,s)},
$S:75}
A.iz.prototype={
$1(a){return A.v(["birds",B.X,"cattle",B.cG],u.N,u.df)},
$S:76}
A.iA.prototype={
$1(a){return A.x(A.y(A.e(J.G(a,0))),null)},
$S:1}
A.iB.prototype={
$1(a){return A.x(A.h(J.G(a,0)),null)},
$S:1}
A.iC.prototype={
$1(a){var t=J.K(a)
return A.ag(A.e(t.h(a,0)),A.e(t.h(a,1)),null)},
$S:1}
A.iD.prototype={
$1(a){return A.o2(A.h(J.G(a,0)))},
$S:17}
A.iE.prototype={
$1(a){var t=J.K(a)
return A.ah(A.e(t.h(a,0)),A.k_(t.h(a,1)))},
$S:1}
A.iF.prototype={
$1(a){return A.ab(A.e(J.G(a,0)))},
$S:1}
A.iG.prototype={
$1(a){return A.a0(A.h(J.G(a,0)))},
$S:1}
A.iI.prototype={
$1(a){var t,s,r=A.nP(A.u(A.h(J.G(a,0))))-1
if(!(r>=0&&r<7))return A.f(B.y,r)
t=B.y[r]
r=t.a
s=t.b
return $.b?r:s},
$S:1}
A.iJ.prototype={
$1(a){return A.o3(A.h(J.G(a,0)),A.h($.J.h(0,"today")))},
$S:1}
A.iK.prototype={
$1(a){return A.la(A.h(J.G(a,0)))},
$S:1}
A.iL.prototype={
$1(a){var t=J.K(a)
return A.dV().bc(A.e(t.h(a,0)),A.r(t.h(a,1)))},
$S:1}
A.iM.prototype={
$1(a){var t=J.K(a)
return A.dV().bd(A.h(t.h(a,0)),A.r(t.h(a,1)))},
$S:27}
A.iN.prototype={
$1(a){return A.dV().gbe()},
$S:1}
A.iO.prototype={
$1(a){return A.lk(A.h(J.G(a,0)))},
$S:1}
A.iP.prototype={
$1(a){return A.dV().gaI()},
$S:1}
A.iQ.prototype={
$1(a){return A.lj(A.h(J.G(a,0)))},
$S:1}
A.iR.prototype={
$1(a){return A.dV().ag(A.e(J.G(a,0)))},
$S:1}
A.iT.prototype={
$1(a){return A.as(A.e(J.G(a,0)))},
$S:1}
A.iU.prototype={
$1(a){return A.bJ(A.e(J.G(a,0)))},
$S:1}
A.iV.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.h(J.G(a,0)),g=new A.fV(A.d([],u.v))
g.bR(h)
t=A.nT(B.D,g,1)
s=A.nV(new A.fS(t,B.D,t*4+17,g))
g=u.s
h=A.d([],g)
for(r=s.a,q=s.e,p=q.length,o=r-1,n=0;n<r;++n){m=A.d([],g)
for(l=n*r,k=r<=n,j=0;j<r;++j){if(k)A.V(A.a1(n,0,o,"row",null))
if(r<=j)A.V(A.a1(j,0,o,"col",null))
i=l+j
if(!(i<p))return A.f(q,i)
m.push(q[i]===2?"1":"0")}h.push(B.b.aO(m))}return h},
$S:14}
A.jk.prototype={
$2(a,b){var t
A.h(a)
A.h(b)
t=$.mg().h(0,a)
t.toString
return B.r.bY(t.$1(u.j.a(B.r.bW(b,null))),null)},
$S:77};(function aliases(){var t=J.b3.prototype
t.bo=t.m
t=A.k.prototype
t.bn=t.aa})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1,r=hunkHelpers.installStaticTearOff
t(J,"oX","nC",78)
s(A,"p9","pb",9)
s(A,"pW","oL",21)
r(A,"pr",0,function(){return{culled:B.c,dead:B.c,moved:B.c,placed:B.c,sold:B.c}},["$5$culled$dead$moved$placed$sold"],["mG"],79,0)
r(A,"pH",0,function(){return{avgG:B.c,birds:B.c}},["$2$avgG$birds"],["mR"],80,0)
r(A,"pD",0,function(){return{feedG:B.c,weightG:B.c}},["$2$feedG$weightG"],["mO"],81,0)
r(A,"pB",0,function(){return{ageDays:B.c,feedG:B.c,placed:B.c,weightG:B.c}},["$4$ageDays$feedG$placed$weightG"],["kn"],82,0)
r(A,"pt",0,function(){return{costP:B.c,weightG:B.c}},["$2$costP$weightG"],["mI"],83,0)
r(A,"pO",0,function(){return{costP:B.c,priceP:B.c}},["$2$costP$priceP"],["mU"],84,0)
r(A,"pF",0,function(){return{avgG:B.c,birds:B.c,deathPer100k:B.c,feedG:B.c,feedPriceP:B.c,gainG:B.c,otherP:B.c,priceTodayP:B.c,priceTomorrowP:B.c}},["$9$avgG$birds$deathPer100k$feedG$feedPriceP$gainG$otherP$priceTodayP$priceTomorrowP"],["ko"],85,0)
r(A,"pG",0,function(){return{eggs:B.c,hens:B.c}},["$2$eggs$hens"],["mQ"],86,0)
r(A,"pE",0,function(){return{eggs:B.c,feedG:B.c,feedPriceP:B.c,hens:B.c}},["$4$eggs$feedG$feedPriceP$hens"],["mP"],87,0)
r(A,"pA",0,function(){return{eggs:B.c,feedP:B.c,otherP:B.c,rearP:B.c}},["$4$eggs$feedP$otherP$rearP"],["jr"],88,0)
r(A,"pM",0,function(){return{costP:B.c,days:B.c,endP:B.c,months:B.c}},["$4$costP$days$endP$months"],["kr"],89,0)
r(A,"pL",0,function(){return{part:B.c,whole:B.c}},["$2$part$whole"],["mS"],90,0)
r(A,"py",0,function(){return{apart:B.c,before:B.c,need:B.c,now:B.c}},["$4$apart$before$need$now"],["km"],91,0)
r(A,"pC",0,function(){return{baseFatX100:B.c,baseP:B.c,fatX100:B.c,stepP:B.c}},["$4$baseFatX100$baseP$fatX100$stepP"],["mN"],92,0)
r(A,"ps",0,function(){return{cycleDays:B.c,dryDays:B.c,gestationDays:B.c,served:B.c}},["$4$cycleDays$dryDays$gestationDays$served"],["mH"],93,0)
r(A,"pK",0,function(){return{calved:B.c,goal:B.c,served:null,today:B.c}},["$4$calved$goal$served$today"],["kq"],94,0)
r(A,"pJ",0,function(){return{cycleDays:B.c,from:B.c,last:B.c}},["$3$cycleDays$from$last"],["js"],95,0)
r(A,"pP",0,function(){return{minute:B.c,seen:B.c}},["$2$minute$seen"],["mV"],96,0)
r(A,"pQ",0,function(){return{girthCm:B.c,lengthCm:B.c}},["$2$girthCm$lengthCm"],["mX"],97,0)
r(A,"pw",0,function(){return{days:B.c,fromG:B.c,toG:B.c}},["$3$days$fromG$toG"],["kl"],98,0)
r(A,"pI",0,function(){return{day:B.c,month:B.c,year:B.c}},["$3$day$month$year"],["kp"],99,0)
r(A,"px",0,function(){return{perDay:B.c,stock:B.c}},["$2$perDay$stock"],["mL"],100,0)
r(A,"pq",0,function(){return{priceP:B.c,qty:B.c}},["$2$priceP$qty"],["mE"],101,0)
r(A,"pu",0,function(){return{cashP:B.c,creditP:B.c,days:B.c}},["$3$cashP$creditP$days"],["mJ"],102,0)
r(A,"pT",0,function(){return{days:B.c,lastDose:B.c}},["$2$days$lastDose"],["jt"],103,0)
r(A,"pN",0,function(){return{days:B.c,lastDose:B.c,today:B.c}},["$3$days$lastDose$today"],["mT"],104,0)
r(A,"pv",0,function(){return{birds:B.c,capacity:B.c,lengthCm:B.c,sqftX100:B.c,widthCm:B.c}},["$5$birds$capacity$lengthCm$sqftX100$widthCm"],["mK"],105,0)
r(A,"pS",0,function(){return{least:B.c,times:B.c,value:B.c,yesterday:B.c}},["$4$least$times$value$yesterday"],["mZ"],106,0)
r(A,"pp",0,function(){return{on:B.c,placedOn:B.c}},["$2$on$placedOn"],["mD"],107,0)
r(A,"pz",0,function(){return{utcSeconds:B.c}},["$1$utcSeconds"],["mM"],108,0)
r(A,"pR",0,function(){return{lastServerSeconds:B.c,phoneSeconds:B.c}},["$2$lastServerSeconds$phoneSeconds"],["mY"],72,0)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.I,null)
r(A.I,[A.jE,J.dj,A.cs,J.aJ,A.k,A.bX,A.O,A.i,A.ha,A.q,A.ci,A.az,A.cx,A.c4,A.cm,A.aO,A.aN,A.b8,A.aV,A.P,A.bG,A.bY,A.bs,A.b6,A.dl,A.b1,A.hp,A.fM,A.hF,A.S,A.fH,A.ce,A.bi,A.bh,A.c9,A.cJ,A.cC,A.cv,A.dU,A.hw,A.hI,A.ay,A.dP,A.hG,A.cZ,A.dS,A.cI,A.d4,A.dc,A.de,A.hC,A.hJ,A.Z,A.aL,A.be,A.hy,A.du,A.ct,A.hz,A.eT,A.di,A.L,A.bm,A.bp,A.cz,A.fR,A.co,A.dB,A.dz,A.dA,A.fu,A.fV,A.dC,A.fS,A.cp,A.dD])
r(J.dj,[J.c6,J.c8,J.cb,J.bE,J.bF,J.bD,J.b2])
r(J.cb,[J.b3,J.H,A.bk,A.ck])
r(J.b3,[J.dv,J.br,J.aQ])
s(J.dk,A.cs)
s(J.fw,J.H)
r(J.bD,[J.c7,J.dm])
r(A.k,[A.b9,A.F,A.bj,A.C,A.bq,A.bl,A.c5,A.cG,A.dK,A.dT,A.bP])
r(A.b9,[A.bd,A.d5])
s(A.cF,A.bd)
s(A.cE,A.d5)
s(A.aq,A.cE)
r(A.O,[A.cd,A.cy,A.dn,A.dJ,A.dE,A.dO,A.cc,A.d8,A.aC,A.dt,A.cB,A.dI,A.cu,A.dd])
s(A.bK,A.i)
s(A.bB,A.bK)
r(A.F,[A.Y,A.c3,A.aR,A.aw,A.a4])
r(A.Y,[A.cw,A.ax,A.aU,A.dR])
s(A.c1,A.bj)
s(A.c2,A.bq)
s(A.c0,A.c5)
r(A.P,[A.am,A.aA,A.aG])
r(A.am,[A.A,A.cM,A.cN,A.bL,A.cO,A.cP,A.bM,A.cQ])
r(A.aA,[A.bu,A.cR,A.cS,A.cT,A.bN,A.o])
r(A.aG,[A.bO,A.cU,A.cV,A.cW,A.cX])
s(A.bQ,A.bG)
s(A.cA,A.bQ)
s(A.bZ,A.cA)
s(A.af,A.bY)
r(A.b6,[A.c_,A.cY])
s(A.aK,A.c_)
r(A.b1,[A.db,A.da,A.dH,A.jg,A.ji,A.fI,A.hv,A.eA,A.eB,A.fB,A.fD,A.fE,A.ed,A.e8,A.h1,A.h3,A.h_,A.h0,A.fY,A.eo,A.ew,A.ex,A.ep,A.eq,A.er,A.es,A.ey,A.em,A.e3,A.e4,A.e6,A.e5,A.eh,A.ei,A.ej,A.ek,A.eC,A.eD,A.eF,A.eG,A.eJ,A.eK,A.jc,A.eU,A.fg,A.eV,A.f_,A.fl,A.fk,A.f1,A.f2,A.f8,A.f6,A.fa,A.f7,A.eW,A.fs,A.fn,A.fo,A.fr,A.fq,A.he,A.j9,A.j8,A.eS,A.eQ,A.eN,A.eO,A.eP,A.h7,A.h9,A.h8,A.hi,A.hj,A.hl,A.hm,A.ho,A.hg,A.fT,A.hL,A.hM,A.hN,A.hY,A.i8,A.ik,A.iw,A.iH,A.iS,A.iW,A.iX,A.hO,A.hP,A.hQ,A.hR,A.hS,A.hT,A.hU,A.hV,A.hW,A.hX,A.hZ,A.i_,A.i0,A.i1,A.i2,A.i3,A.i4,A.i5,A.i6,A.i7,A.i9,A.ia,A.ib,A.ic,A.id,A.ie,A.ig,A.ih,A.ii,A.ij,A.il,A.im,A.io,A.ip,A.iq,A.ir,A.is,A.it,A.iu,A.iv,A.ix,A.iy,A.iz,A.iA,A.iB,A.iC,A.iD,A.iE,A.iF,A.iG,A.iI,A.iJ,A.iK,A.iL,A.iM,A.iN,A.iO,A.iP,A.iQ,A.iR,A.iT,A.iU,A.iV])
r(A.db,[A.fP,A.fx,A.jh,A.fK,A.hD,A.hu,A.j6,A.fL,A.fF,A.fG,A.fC,A.e9,A.ea,A.eb,A.ec,A.h5,A.h2,A.h4,A.fZ,A.eu,A.ev,A.et,A.en,A.e7,A.ef,A.eg,A.el,A.eE,A.eL,A.eH,A.eI,A.jb,A.jd,A.fb,A.eZ,A.f0,A.fe,A.f5,A.fm,A.fc,A.f3,A.fp,A.hf,A.fX,A.eR,A.eM,A.hk,A.hn,A.hh,A.iZ,A.j_,A.j0,A.j1,A.j2,A.j3,A.j4,A.j5,A.jk])
s(A.cn,A.cy)
r(A.dH,[A.dF,A.bA])
r(A.S,[A.ak,A.dQ])
r(A.ck,[A.dr,A.aS])
s(A.cK,A.aS)
s(A.cL,A.cK)
s(A.cj,A.cL)
r(A.cj,[A.ds,A.cl])
s(A.d_,A.dO)
s(A.cH,A.cY)
s(A.dp,A.cc)
s(A.fy,A.dc)
r(A.de,[A.fA,A.fz,A.hs])
s(A.hB,A.hC)
r(A.aC,[A.cq,A.dh])
r(A.da,[A.ja,A.eY,A.fd,A.f4,A.fi,A.fj,A.f9,A.fQ])
r(A.hy,[A.fU,A.bH])
t(A.bK,A.b8)
t(A.d5,A.i)
t(A.cK,A.i)
t(A.cL,A.aN)
t(A.bQ,A.d4)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",ad:"double",ai:"num",c:"String",z:"bool",bm:"Null",p:"List",I:"Object",n:"Map",aj:"JSObject"},mangledNames:{},types:["z(n<c,@>)","c(p<@>)","n<c,@>(p<@>)","p<n<c,@>>(p<@>)","a(a,a)","a(a,n<c,@>)","z(a,a)","a(c)","a(n<c,@>,n<c,@>)","c(aE)","a?(n<c,@>)","n<c,@>()","a(+amountP,birds,weightG(a,a,a))","p<n<c,c>>(p<@>)","p<c>(p<@>)","z(c)","~(c,a)","a?(p<@>)","n<c,I?>(p<@>)","z(L<@,@>)","a(L<@,@>,L<@,@>)","@(@)","c?(c)","n<c,@>?(p<@>)","a(n<c,@>)","~(bI,@)","p<n<c,I?>>(p<@>)","a(p<@>)","~(I?,I?)","z(a)","a(c?)","p<n<c,@>>()","z(n<@,@>)","a(a,c)","+day,fcrX100,grams,noLossP,weighed(a,a?,a,a?,z)()","a(n<@,@>,n<@,@>)","~(c,@)","a?(a,c{times:a})","n<c,n<c,@>>()","~(c?,c,c[c?])","a(+(a,n<c,@>),+(a,n<c,@>))","a(b5<c>)","+value,what(c,c)(c,c,c)","c(c,c?)","a(+day,key,time,title(c,c,c,c),+day,key,time,title(c,c,c,c))","z(+day,key,time,title(c,c,c,c))","c?(c,I?)","c(k<c?>)","a(a,@)","~(c,c{about:c?,more:n<c,@>,n:a?,time:c?})","z(+day,min(a,a?))","+day,min(a,a?)(+day,min(a,a?),+day,min(a,a?))","c(n<c,@>)","p<a?>()","b0(b0,a)","bm(p<@>)","z(p<@>)","I?(p<@>)","a?(k<a>)","@(@,c)","n<c,@>(n<c,@>)","a(k<n<c,@>>,c)","L<c,a>(L<c,a>,L<c,a>)","a(a)","@(c)","a?(p<n<c,@>>,a?(n<c,@>))","p<n<c,I>>(p<@>)","n<c,a>(p<@>)","a?(n<c,@>,c)","n<c,a?>(p<@>)","a(L<c,a>,L<c,a>)","c?(p<@>)","a({lastServerSeconds!a,phoneSeconds!a})","p<p<ad>>(p<@>)","n<c,p<I>>(p<@>)","n<c,c>(p<@>)","n<c,p<c>>(p<@>)","c(c,c)","a(@,@)","a({culled!a,dead!a,moved!a,placed!a,sold!a})","a({avgG!a,birds!a})","a?({feedG!a,weightG!a})","a?({ageDays!a,feedG!a,placed!a,weightG!a})","a?({costP!a,weightG!a})","c({costP!a,priceP!a})","+advice,gainP(c,a)({avgG!a,birds!a,deathPer100k!a,feedG!a,feedPriceP!a,gainG!a,otherP!a,priceTodayP!a,priceTomorrowP!a})","a?({eggs!a,hens!a})","a?({eggs!a,feedG!a,feedPriceP!a,hens!a})","a?({eggs!a,feedP!a,otherP!a,rearP!a})","a({costP!a,days!a,endP!a,months!a})","a?({part!a,whole!a})","a?({apart!a,before!a,need!a,now!a})","a({baseFatX100!a,baseP!a,fatX100!a,stepP!a})","+calving,dryOff,returnCheck(c,c,c)({cycleDays!a,dryDays!a,gestationDays!a,served!c})","+lost,open(a,a)({calved!c,goal!a,served:c?,today!c})","c({cycleDays!a,from!c,last!c})","+minute,on(a,c)({minute!a,seen!c})","a({girthCm!a,lengthCm!a})","a?({days!a,fromG!a,toG!a})","c({day!a,month!a,year!a})","a?({perDay!a,stock!a})","a({priceP!a,qty!a})","+extraP,percentX10,yearPercent(a,a?,a?)({cashP!a,creditP!a,days!a})","+freeFrom,heldThrough,known(c?,c?,z)({days!a?,lastDose!c})","z({days!a?,lastDose!c,today!c})","z({birds!a,capacity!a?,lengthCm!a?,sqftX100!a?,widthCm!a?})","z({least!a,times!a,value!a,yesterday!a?})","a({on!c,placedOn!c})","c({utcSeconds!a})","@(p<@>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.A&&a.b(c.a)&&b.b(c.b),"2;advice,gainP":(a,b)=>c=>c instanceof A.cM&&a.b(c.a)&&b.b(c.b),"2;day,grams":(a,b)=>c=>c instanceof A.cN&&a.b(c.a)&&b.b(c.b),"2;day,min":(a,b)=>c=>c instanceof A.bL&&a.b(c.a)&&b.b(c.b),"2;lost,open":(a,b)=>c=>c instanceof A.cO&&a.b(c.a)&&b.b(c.b),"2;minute,on":(a,b)=>c=>c instanceof A.cP&&a.b(c.a)&&b.b(c.b),"2;value,what":(a,b)=>c=>c instanceof A.bM&&a.b(c.a)&&b.b(c.b),"2;x,y":(a,b)=>c=>c instanceof A.cQ&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.bu&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;amountP,birds,weightG":(a,b,c)=>d=>d instanceof A.cR&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;calving,dryOff,returnCheck":(a,b,c)=>d=>d instanceof A.cS&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;extraP,percentX10,yearPercent":(a,b,c)=>d=>d instanceof A.cT&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;freeFrom,heldThrough,known":(a,b,c)=>d=>d instanceof A.bN&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,title,under":(a,b,c)=>d=>d instanceof A.o&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;average,changeX10,estimated,signal":a=>b=>b instanceof A.bO&&A.dY(a,b.a),"4;day,key,time,title":a=>b=>b instanceof A.cU&&A.dY(a,b.a),"5;check,cycle,dry,gestation,wait":a=>b=>b instanceof A.cV&&A.dY(a,b.a),"5;day,fcrX100,grams,noLossP,weighed":a=>b=>b instanceof A.cW&&A.dY(a,b.a),"7;birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG":a=>b=>b instanceof A.cX&&A.dY(a,b.a)}}
A.ow(v.typeUniverse,JSON.parse('{"aQ":"b3","dv":"b3","br":"b3","qr":"bk","c6":{"z":[],"a7":[]},"c8":{"a7":[]},"cb":{"aj":[]},"b3":{"aj":[]},"H":{"p":["1"],"F":["1"],"aj":[],"k":["1"]},"dk":{"cs":[]},"fw":{"H":["1"],"p":["1"],"F":["1"],"aj":[],"k":["1"]},"aJ":{"M":["1"]},"bD":{"ad":[],"ai":[],"a9":["ai"]},"c7":{"ad":[],"a":[],"ai":[],"a9":["ai"],"a7":[]},"dm":{"ad":[],"ai":[],"a9":["ai"],"a7":[]},"b2":{"c":[],"a9":["c"],"fO":[],"a7":[]},"b9":{"k":["2"]},"bX":{"M":["2"]},"bd":{"b9":["1","2"],"k":["2"],"k.E":"2"},"cF":{"bd":["1","2"],"b9":["1","2"],"F":["2"],"k":["2"],"k.E":"2"},"cE":{"i":["2"],"p":["2"],"b9":["1","2"],"F":["2"],"k":["2"]},"aq":{"cE":["1","2"],"i":["2"],"p":["2"],"b9":["1","2"],"F":["2"],"k":["2"],"i.E":"2","k.E":"2"},"cd":{"O":[]},"bB":{"i":["a"],"b8":["a"],"p":["a"],"F":["a"],"k":["a"],"i.E":"a","b8.E":"a"},"F":{"k":["1"]},"Y":{"F":["1"],"k":["1"]},"cw":{"Y":["1"],"F":["1"],"k":["1"],"Y.E":"1","k.E":"1"},"q":{"M":["1"]},"bj":{"k":["2"],"k.E":"2"},"c1":{"bj":["1","2"],"F":["2"],"k":["2"],"k.E":"2"},"ci":{"M":["2"]},"ax":{"Y":["2"],"F":["2"],"k":["2"],"Y.E":"2","k.E":"2"},"C":{"k":["1"],"k.E":"1"},"az":{"M":["1"]},"bq":{"k":["1"],"k.E":"1"},"c2":{"bq":["1"],"F":["1"],"k":["1"],"k.E":"1"},"cx":{"M":["1"]},"c3":{"F":["1"],"k":["1"],"k.E":"1"},"c4":{"M":["1"]},"bl":{"k":["1"],"k.E":"1"},"cm":{"M":["1"]},"c5":{"k":["+(a,1)"],"k.E":"+(a,1)"},"c0":{"c5":["1"],"F":["+(a,1)"],"k":["+(a,1)"],"k.E":"+(a,1)"},"aO":{"M":["+(a,1)"]},"bK":{"i":["1"],"b8":["1"],"p":["1"],"F":["1"],"k":["1"]},"aU":{"Y":["1"],"F":["1"],"k":["1"],"Y.E":"1","k.E":"1"},"aV":{"bI":[]},"A":{"am":[],"P":[]},"cM":{"am":[],"P":[]},"cN":{"am":[],"P":[]},"bL":{"am":[],"P":[]},"cO":{"am":[],"P":[]},"cP":{"am":[],"P":[]},"bM":{"am":[],"P":[]},"cQ":{"am":[],"P":[]},"bu":{"aA":[],"P":[]},"cR":{"aA":[],"P":[]},"cS":{"aA":[],"P":[]},"cT":{"aA":[],"P":[]},"bN":{"aA":[],"P":[]},"o":{"aA":[],"P":[]},"bO":{"aG":[],"P":[]},"cU":{"aG":[],"P":[]},"cV":{"aG":[],"P":[]},"cW":{"aG":[],"P":[]},"cX":{"aG":[],"P":[]},"bZ":{"cA":["1","2"],"bQ":["1","2"],"bG":["1","2"],"d4":["1","2"],"n":["1","2"]},"bY":{"n":["1","2"]},"af":{"bY":["1","2"],"n":["1","2"]},"cG":{"k":["1"],"k.E":"1"},"bs":{"M":["1"]},"c_":{"b6":["1"],"b5":["1"],"F":["1"],"k":["1"]},"aK":{"c_":["1"],"b6":["1"],"b5":["1"],"F":["1"],"k":["1"]},"dl":{"kO":[]},"cn":{"O":[]},"dn":{"O":[]},"dJ":{"O":[]},"b1":{"bg":[]},"da":{"bg":[]},"db":{"bg":[]},"dH":{"bg":[]},"dF":{"bg":[]},"bA":{"bg":[]},"dE":{"O":[]},"ak":{"S":["1","2"],"kV":["1","2"],"n":["1","2"],"S.K":"1","S.V":"2"},"aR":{"F":["1"],"k":["1"],"k.E":"1"},"ce":{"M":["1"]},"aw":{"F":["1"],"k":["1"],"k.E":"1"},"bi":{"M":["1"]},"a4":{"F":["L<1,2>"],"k":["L<1,2>"],"k.E":"L<1,2>"},"bh":{"M":["L<1,2>"]},"am":{"P":[]},"aA":{"P":[]},"aG":{"P":[]},"c9":{"nY":[],"fO":[]},"cJ":{"cr":[],"aE":[]},"dK":{"k":["cr"],"k.E":"cr"},"cC":{"M":["cr"]},"cv":{"aE":[]},"dT":{"k":["aE"],"k.E":"aE"},"dU":{"M":["aE"]},"bk":{"aj":[],"a7":[]},"ck":{"aj":[]},"dr":{"aj":[],"a7":[]},"aS":{"ca":["1"],"aj":[]},"cj":{"i":["a"],"aS":["a"],"p":["a"],"ca":["a"],"F":["a"],"aj":[],"k":["a"],"aN":["a"]},"ds":{"jQ":[],"i":["a"],"aS":["a"],"p":["a"],"ca":["a"],"F":["a"],"aj":[],"k":["a"],"aN":["a"],"a7":[],"i.E":"a","aN.E":"a"},"cl":{"jR":[],"i":["a"],"aS":["a"],"p":["a"],"ca":["a"],"F":["a"],"aj":[],"k":["a"],"aN":["a"],"a7":[],"i.E":"a","aN.E":"a"},"dO":{"O":[]},"d_":{"O":[]},"cZ":{"M":["1"]},"bP":{"k":["1"],"k.E":"1"},"cH":{"b6":["1"],"b5":["1"],"F":["1"],"k":["1"]},"cI":{"M":["1"]},"i":{"p":["1"],"F":["1"],"k":["1"]},"S":{"n":["1","2"]},"bG":{"n":["1","2"]},"cA":{"bQ":["1","2"],"bG":["1","2"],"d4":["1","2"],"n":["1","2"]},"b6":{"b5":["1"],"F":["1"],"k":["1"]},"cY":{"b6":["1"],"b5":["1"],"F":["1"],"k":["1"]},"dQ":{"S":["c","@"],"n":["c","@"],"S.K":"c","S.V":"@"},"dR":{"Y":["c"],"F":["c"],"k":["c"],"Y.E":"c","k.E":"c"},"cc":{"O":[]},"dp":{"O":[]},"b0":{"a9":["b0"]},"aL":{"a9":["aL"]},"ad":{"ai":[],"a9":["ai"]},"be":{"a9":["be"]},"a":{"ai":[],"a9":["ai"]},"p":{"F":["1"],"k":["1"]},"ai":{"a9":["ai"]},"cr":{"aE":[]},"b5":{"F":["1"],"k":["1"]},"c":{"a9":["c"],"fO":[]},"Z":{"b0":[],"a9":["b0"]},"d8":{"O":[]},"cy":{"O":[]},"aC":{"O":[]},"cq":{"O":[]},"dh":{"O":[]},"dt":{"O":[]},"cB":{"O":[]},"dI":{"O":[]},"cu":{"O":[]},"dd":{"O":[]},"du":{"O":[]},"ct":{"O":[]},"di":{"O":[]},"bp":{"o5":[]},"co":{"bn":[]},"dB":{"bn":[]},"dz":{"bn":[]},"dA":{"bn":[]},"jR":{"p":["a"],"F":["a"],"k":["a"]},"jQ":{"p":["a"],"F":["a"],"k":["a"]}}'))
A.ov(v.typeUniverse,JSON.parse('{"bK":1,"d5":2,"aS":1,"cY":1,"dc":2,"de":2}'))
var u=(function rtii(){var t=A.aH
return{c:t("b0"),e8:t("bB"),gb:t("a9<@>"),gF:t("bZ<bI,@>"),u:t("af<c,a>"),M:t("aK<c>"),dy:t("aL"),fu:t("be"),Q:t("F<@>"),bU:t("O"),Z:t("bg"),C:t("kO"),eo:t("k<n<c,@>>"),R:t("k<@>"),W:t("k<a>"),eO:t("k<c?>"),gy:t("H<p<ad>>"),gP:t("H<p<@>>"),p:t("H<p<a>>"),ez:t("H<n<c,I>>"),o:t("H<n<c,c>>"),X:t("H<n<c,@>>"),d:t("H<n<c,I?>>"),G:t("H<I>"),v:t("H<bn>"),fh:t("H<dD>"),V:t("H<+(c,c)>"),E:t("H<+value,what(c,c)>"),e:t("H<+(ad,ad)>"),cZ:t("H<+x,y(ad,ad)>"),aV:t("H<+(a,n<c,@>)>"),dA:t("H<+day,grams(a,a)>"),b1:t("H<+day,min(a,a?)>"),ae:t("H<+amountP,birds,weightG(a,a,a)>"),gd:t("H<+day,key,time,title(c,c,c,c)>"),k:t("H<+day,fcrX100,grams,noLossP,weighed(a,a?,a,a?,z)>"),s:t("H<c>"),eQ:t("H<ad>"),b:t("H<@>"),t:t("H<a>"),m:t("H<c?>"),bN:t("H<a?>"),T:t("c8"),q:t("aj"),l:t("aQ"),aU:t("ca<@>"),cV:t("ak<c,@>"),aa:t("ak<bI,@>"),D:t("p<n<c,@>>"),ew:t("p<I>"),ab:t("p<+day,min(a,a?)>"),df:t("p<c>"),j:t("p<@>"),bW:t("p<a>"),n:t("L<c,a>"),_:t("L<@,@>"),P:t("n<c,@>"),f:t("n<@,@>"),bZ:t("n<c,n<c,@>>"),hc:t("bl<c>"),gU:t("bl<a>"),a:t("bm"),K:t("I"),gT:t("qv"),bQ:t("+()"),eq:t("+advice,gainP(c,a)"),a6:t("+(ad,ad)"),dU:t("+(a,n<c,@>)"),r:t("+day,min(a,a?)"),bP:t("+lost,open(a,a)"),cI:t("+minute,on(a,c)"),a5:t("+calving,dryOff,returnCheck(c,c,c)"),J:t("+amountP,birds,weightG(a,a,a)"),dX:t("+extraP,percentX10,yearPercent(a,a?,a?)"),fc:t("+freeFrom,heldThrough,known(c?,c?,z)"),B:t("+day,key,time,title(c,c,c,c)"),F:t("cr"),bJ:t("aU<c>"),cq:t("b5<c>"),N:t("c"),L:t("c(aE)"),h:t("bI"),dm:t("a7"),ak:t("br"),dq:t("C<n<c,@>>"),cl:t("Z"),y:t("z"),h1:t("z(n<c,@>)"),i:t("ad"),z:t("@"),fO:t("@()"),S:t("a"),eH:t("kz<bm>?"),an:t("aj?"),g:t("p<@>?"),w:t("p<a>?"),c9:t("n<c,@>?"),Y:t("n<@,@>?"),O:t("I?"),x:t("c?"),A:t("c(aE)?"),U:t("dS?"),fQ:t("z?"),cD:t("ad?"),I:t("a?"),b5:t("a?(n<c,@>)"),cg:t("ai?"),H:t("ai"),cA:t("~(c,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.O=J.dj.prototype
B.b=J.H.prototype
B.P=J.c6.prototype
B.a=J.c7.prototype
B.Q=J.bD.prototype
B.d=J.b2.prototype
B.R=J.aQ.prototype
B.S=J.cb.prototype
B.h=A.cl.prototype
B.C=J.dv.prototype
B.o=J.br.prototype
B.G=new A.c4(A.aH("c4<0&>"))
B.m=new A.di()
B.p=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.H=function() {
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
B.M=function(getTagFallback) {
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
B.I=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.L=function(hooks) {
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
B.K=function(hooks) {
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
B.J=function(hooks) {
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
B.q=function(hooks) { return hooks; }

B.r=new A.fy()
B.N=new A.du()
B.j=new A.ha()
B.t=new A.hs()
B.c=new A.hF()
B.T=new A.fz(null)
B.U=new A.fA(null)
B.X=t(["broiler","sonali","layer","cock","duck","quail","turkey","pigeon"],u.s)
B.eF=new A.A("am","06:00")
B.fh=new A.A("pm","16:00")
B.aR=t([B.eF,B.fh],u.V)
B.ba=t(["sold","calf","home","wasted","held"],u.s)
B.bV=t(["high","low","dry","pregnant","heifer","calf","fattening"],u.s)
B.aS=t([50,26],u.t)
B.bu=t([70,20],u.t)
B.au=t([30,21],u.t)
B.bK=t([84,40],u.t)
B.a_=t([16,40],u.t)
B.bv=t([70,46],u.t)
B.aw=t([31,47],u.t)
B.aV=t([50,70],u.t)
B.b8=t([68,66],u.t)
B.av=t([30,68],u.t)
B.bL=t([84,62],u.t)
B.Z=t([15,62],u.t)
B.b2=t([62,86],u.t)
B.aD=t([38,87],u.t)
B.bW=t([B.aS,B.bu,B.au,B.bK,B.a_,B.bv,B.aw,B.aV,B.b8,B.av,B.bL,B.Z,B.b2,B.aD],u.p)
B.fc=new A.A("profit_each_p",!1)
B.f7=new A.A("fcr_x100",!0)
B.f4=new A.A("death_x10",!0)
B.f6=new A.A("epef",!1)
B.f2=new A.A("cost_per_kg_p",!0)
B.f1=new A.A("age_days",null)
B.c_=t([B.fc,B.f7,B.f4,B.f6,B.f2,B.f1],A.aH("H<+(c,z?)>"))
B.fg=new A.A("\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","January")
B.eM=new A.A("\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","February")
B.eN=new A.A("\u09ae\u09be\u09b0\u09cd\u099a","March")
B.f9=new A.A("\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","April")
B.eD=new A.A("\u09ae\u09c7","May")
B.eW=new A.A("\u099c\u09c1\u09a8","June")
B.eL=new A.A("\u099c\u09c1\u09b2\u09be\u0987","July")
B.fe=new A.A("\u0986\u0997\u09b8\u09cd\u099f","August")
B.fb=new A.A("\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","September")
B.f8=new A.A("\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","October")
B.eP=new A.A("\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","November")
B.eR=new A.A("\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0","December")
B.u=t([B.fg,B.eM,B.eN,B.f9,B.eD,B.eW,B.eL,B.fe,B.fb,B.f8,B.eP,B.eR],u.V)
B.aW=t([50,8],u.t)
B.b6=t([68,12],u.t)
B.bI=t([83,23],u.t)
B.bR=t([92,39],u.t)
B.bT=t([93,57],u.t)
B.bM=t([85,75],u.t)
B.bw=t([70,88],u.t)
B.aY=t([51,93],u.t)
B.az=t([32,89],u.t)
B.a0=t([16,77],u.t)
B.bF=t([7,59],u.t)
B.bP=t([8,40],u.t)
B.a2=t([17,23],u.t)
B.ax=t([32,12],u.t)
B.cr=t([B.aW,B.b6,B.bI,B.bR,B.bT,B.bM,B.bw,B.aY,B.az,B.a0,B.bF,B.bP,B.a2,B.ax],u.p)
B.dz=t([],u.t)
B.bb=t([6,18],u.t)
B.bc=t([6,22],u.t)
B.bf=t([6,26],u.t)
B.bl=t([6,30],u.t)
B.br=t([6,34],u.t)
B.bd=t([6,22,38],u.t)
B.be=t([6,24,42],u.t)
B.bg=t([6,26,46],u.t)
B.bk=t([6,28,50],u.t)
B.bm=t([6,30,54],u.t)
B.bq=t([6,32,58],u.t)
B.bs=t([6,34,62],u.t)
B.bh=t([6,26,46,66],u.t)
B.bi=t([6,26,48,70],u.t)
B.bj=t([6,26,50,74],u.t)
B.bn=t([6,30,54,78],u.t)
B.bo=t([6,30,56,82],u.t)
B.bp=t([6,30,58,86],u.t)
B.bt=t([6,34,62,90],u.t)
B.b0=t([6,28,50,72,94],u.t)
B.d_=t([6,26,50,74,98],u.t)
B.dN=t([6,30,54,78,102],u.t)
B.cA=t([6,28,54,80,106],u.t)
B.de=t([6,32,58,84,110],u.t)
B.cj=t([6,30,58,86,114],u.t)
B.c7=t([6,34,62,90,118],u.t)
B.ek=t([6,26,50,74,98,122],u.t)
B.dx=t([6,30,54,78,102,126],u.t)
B.e2=t([6,26,52,78,104,130],u.t)
B.d5=t([6,30,56,82,108,134],u.t)
B.ec=t([6,34,60,86,112,138],u.t)
B.bU=t([6,30,58,86,114,142],u.t)
B.e_=t([6,34,62,90,118,146],u.t)
B.d3=t([6,30,54,78,102,126,150],u.t)
B.dk=t([6,24,50,76,102,128,154],u.t)
B.cK=t([6,28,54,80,106,132,158],u.t)
B.d9=t([6,32,58,84,110,136,162],u.t)
B.V=t([6,26,54,82,110,138,166],u.t)
B.ck=t([6,30,58,86,114,142,170],u.t)
B.v=t([B.dz,B.bb,B.bc,B.bf,B.bl,B.br,B.bd,B.be,B.bg,B.bk,B.bm,B.bq,B.bs,B.bh,B.bi,B.bj,B.bn,B.bo,B.bp,B.bt,B.b0,B.d_,B.dN,B.cA,B.de,B.cj,B.c7,B.ek,B.dx,B.e2,B.d5,B.ec,B.bU,B.e_,B.d3,B.dk,B.cK,B.d9,B.V,B.ck],u.p)
B.bJ=t([84,34],u.t)
B.bQ=t([90,45],u.t)
B.bS=t([92,57],u.t)
B.bN=t([86,68],u.t)
B.bB=t([77,77],u.t)
B.bG=t([80,45],u.t)
B.bH=t([82,56],u.t)
B.bA=t([76,66],u.t)
B.bz=t([72,36],u.t)
B.bx=t([71,55],u.t)
B.b9=t([68,80],u.t)
B.b5=t([66,69],u.t)
B.bC=t([78,26],u.t)
B.b7=t([68,46],u.t)
B.cC=t([B.bJ,B.bQ,B.bS,B.bN,B.bB,B.bG,B.bH,B.bA,B.bz,B.bx,B.b9,B.b5,B.bC,B.b7],u.p)
B.cF=t(["fcr_x100","epef","death_x10","gain_x10","cost_per_kg_p","no_loss_price_p"],u.s)
B.cG=t(["dairy","fattening","buffalo","goat","sheep"],u.s)
B.cI=t([0,1,2,3,4],u.t)
B.aa=t([1,26,19],u.t)
B.a9=t([1,26,16],u.t)
B.a8=t([1,26,13],u.t)
B.ab=t([1,26,9],u.t)
B.af=t([1,44,34],u.t)
B.ae=t([1,44,28],u.t)
B.ad=t([1,44,22],u.t)
B.ac=t([1,44,16],u.t)
B.ah=t([1,70,55],u.t)
B.ag=t([1,70,44],u.t)
B.ao=t([2,35,17],u.t)
B.an=t([2,35,13],u.t)
B.a6=t([1,100,80],u.t)
B.aq=t([2,50,32],u.t)
B.ap=t([2,50,24],u.t)
B.aM=t([4,25,9],u.t)
B.a7=t([1,134,108],u.t)
B.ar=t([2,67,43],u.t)
B.cm=t([2,33,15,2,34,16],u.t)
B.ce=t([2,33,11,2,34,12],u.t)
B.as=t([2,86,68],u.t)
B.aP=t([4,43,27],u.t)
B.aO=t([4,43,19],u.t)
B.aN=t([4,43,15],u.t)
B.at=t([2,98,78],u.t)
B.aQ=t([4,49,31],u.t)
B.d1=t([2,32,14,4,33,15],u.t)
B.cL=t([4,39,13,1,40,14],u.t)
B.al=t([2,121,97],u.t)
B.da=t([2,60,38,2,61,39],u.t)
B.dO=t([4,40,18,2,41,19],u.t)
B.dZ=t([4,40,14,2,41,15],u.t)
B.am=t([2,146,116],u.t)
B.ak=t([3,58,36,2,59,37],u.t)
B.cS=t([4,36,16,4,37,17],u.t)
B.dU=t([4,36,12,4,37,13],u.t)
B.dg=t([2,86,68,2,87,69],u.t)
B.ca=t([4,69,43,1,70,44],u.t)
B.ee=t([6,43,19,2,44,20],u.t)
B.df=t([6,43,15,2,44,16],u.t)
B.aK=t([4,101,81],u.t)
B.dj=t([1,80,50,4,81,51],u.t)
B.ct=t([4,50,22,4,51,23],u.t)
B.ds=t([3,36,12,8,37,13],u.t)
B.dP=t([2,116,92,2,117,93],u.t)
B.c1=t([6,58,36,2,59,37],u.t)
B.cE=t([4,46,20,6,47,21],u.t)
B.c3=t([7,42,14,4,43,15],u.t)
B.aL=t([4,133,107],u.t)
B.e4=t([8,59,37,1,60,38],u.t)
B.e9=t([8,44,20,4,45,21],u.t)
B.eh=t([12,33,11,4,34,12],u.t)
B.cO=t([3,145,115,1,146,116],u.t)
B.bE=t([4,64,40,5,65,41],u.t)
B.dD=t([11,36,16,5,37,17],u.t)
B.cM=t([11,36,12,5,37,13],u.t)
B.cY=t([5,109,87,1,110,88],u.t)
B.db=t([5,65,41,5,66,42],u.t)
B.cs=t([5,54,24,7,55,25],u.t)
B.cv=t([11,36,12,7,37,13],u.t)
B.cg=t([5,122,98,1,123,99],u.t)
B.dG=t([7,73,45,3,74,46],u.t)
B.cN=t([15,43,19,2,44,20],u.t)
B.cw=t([3,45,15,13,46,16],u.t)
B.cW=t([1,135,107,5,136,108],u.t)
B.W=t([10,74,46,1,75,47],u.t)
B.dp=t([1,50,22,15,51,23],u.t)
B.c9=t([2,42,14,17,43,15],u.t)
B.d8=t([5,150,120,1,151,121],u.t)
B.cD=t([9,69,43,4,70,44],u.t)
B.cT=t([17,50,22,1,51,23],u.t)
B.dK=t([2,42,14,19,43,15],u.t)
B.cu=t([3,141,113,4,142,114],u.t)
B.ed=t([3,70,44,11,71,45],u.t)
B.c0=t([17,47,21,4,48,22],u.t)
B.aE=t([9,39,13,16,40,14],u.t)
B.c8=t([3,135,107,5,136,108],u.t)
B.ch=t([3,67,41,13,68,42],u.t)
B.e0=t([15,54,24,5,55,25],u.t)
B.ea=t([15,43,15,10,44,16],u.t)
B.ai=t([4,144,116,4,145,117],u.t)
B.a3=t([17,68,42],u.t)
B.bX=t([17,50,22,6,51,23],u.t)
B.cQ=t([19,46,16,6,47,17],u.t)
B.cJ=t([2,139,111,7,140,112],u.t)
B.a4=t([17,74,46],u.t)
B.bY=t([7,54,24,16,55,25],u.t)
B.aA=t([34,37,13],u.t)
B.dh=t([4,151,121,5,152,122],u.t)
B.dr=t([4,75,47,14,76,48],u.t)
B.cB=t([11,54,24,14,55,25],u.t)
B.Y=t([16,45,15,14,46,16],u.t)
B.e6=t([6,147,117,4,148,118],u.t)
B.cq=t([6,73,45,14,74,46],u.t)
B.aj=t([11,54,24,16,55,25],u.t)
B.cX=t([30,46,16,2,47,17],u.t)
B.cf=t([8,132,106,4,133,107],u.t)
B.aI=t([8,75,47,13,76,48],u.t)
B.dV=t([7,54,24,22,55,25],u.t)
B.bZ=t([22,45,15,13,46,16],u.t)
B.e7=t([10,142,114,2,143,115],u.t)
B.cU=t([19,74,46,4,75,47],u.t)
B.c6=t([28,50,22,6,51,23],u.t)
B.d6=t([33,46,16,4,47,17],u.t)
B.c4=t([8,152,122,4,153,123],u.t)
B.dd=t([22,73,45,3,74,46],u.t)
B.dS=t([8,53,23,26,54,24],u.t)
B.co=t([12,45,15,28,46,16],u.t)
B.c2=t([3,147,117,10,148,118],u.t)
B.dX=t([3,73,45,23,74,46],u.t)
B.cR=t([4,54,24,31,55,25],u.t)
B.dJ=t([11,45,15,31,46,16],u.t)
B.d4=t([7,146,116,7,147,117],u.t)
B.ei=t([21,73,45,7,74,46],u.t)
B.cV=t([1,53,23,37,54,24],u.t)
B.cP=t([19,45,15,26,46,16],u.t)
B.ef=t([5,145,115,10,146,116],u.t)
B.cy=t([19,75,47,10,76,48],u.t)
B.dW=t([15,54,24,25,55,25],u.t)
B.dT=t([23,45,15,25,46,16],u.t)
B.eg=t([13,145,115,3,146,116],u.t)
B.dE=t([2,74,46,29,75,47],u.t)
B.bD=t([42,54,24,1,55,25],u.t)
B.cc=t([23,45,15,28,46,16],u.t)
B.a1=t([17,145,115],u.t)
B.dL=t([10,74,46,23,75,47],u.t)
B.aJ=t([10,54,24,35,55,25],u.t)
B.dq=t([19,45,15,35,46,16],u.t)
B.cZ=t([17,145,115,1,146,116],u.t)
B.el=t([14,74,46,21,75,47],u.t)
B.ci=t([29,54,24,19,55,25],u.t)
B.dF=t([11,45,15,46,46,16],u.t)
B.cb=t([13,145,115,6,146,116],u.t)
B.dH=t([14,74,46,23,75,47],u.t)
B.du=t([44,54,24,7,55,25],u.t)
B.dC=t([59,46,16,1,47,17],u.t)
B.dt=t([12,151,121,7,152,122],u.t)
B.cl=t([12,75,47,26,76,48],u.t)
B.bO=t([39,54,24,14,55,25],u.t)
B.dv=t([22,45,15,41,46,16],u.t)
B.cx=t([6,151,121,14,152,122],u.t)
B.a5=t([6,75,47,34,76,48],u.t)
B.dB=t([46,54,24,10,55,25],u.t)
B.cp=t([2,45,15,64,46,16],u.t)
B.e8=t([17,152,122,4,153,123],u.t)
B.by=t([29,74,46,14,75,47],u.t)
B.dn=t([49,54,24,10,55,25],u.t)
B.e1=t([24,45,15,46,46,16],u.t)
B.d2=t([4,152,122,18,153,123],u.t)
B.dc=t([13,74,46,32,75,47],u.t)
B.cn=t([48,54,24,14,55,25],u.t)
B.ej=t([42,45,15,32,46,16],u.t)
B.eb=t([20,147,117,4,148,118],u.t)
B.e3=t([40,75,47,7,76,48],u.t)
B.e5=t([43,54,24,22,55,25],u.t)
B.di=t([10,45,15,67,46,16],u.t)
B.c5=t([19,148,118,6,149,119],u.t)
B.cH=t([18,75,47,31,76,48],u.t)
B.cd=t([34,54,24,34,55,25],u.t)
B.cz=t([20,45,15,61,46,16],u.t)
B.i=t([B.aa,B.a9,B.a8,B.ab,B.af,B.ae,B.ad,B.ac,B.ah,B.ag,B.ao,B.an,B.a6,B.aq,B.ap,B.aM,B.a7,B.ar,B.cm,B.ce,B.as,B.aP,B.aO,B.aN,B.at,B.aQ,B.d1,B.cL,B.al,B.da,B.dO,B.dZ,B.am,B.ak,B.cS,B.dU,B.dg,B.ca,B.ee,B.df,B.aK,B.dj,B.ct,B.ds,B.dP,B.c1,B.cE,B.c3,B.aL,B.e4,B.e9,B.eh,B.cO,B.bE,B.dD,B.cM,B.cY,B.db,B.cs,B.cv,B.cg,B.dG,B.cN,B.cw,B.cW,B.W,B.dp,B.c9,B.d8,B.cD,B.cT,B.dK,B.cu,B.ed,B.c0,B.aE,B.c8,B.ch,B.e0,B.ea,B.ai,B.a3,B.bX,B.cQ,B.cJ,B.a4,B.bY,B.aA,B.dh,B.dr,B.cB,B.Y,B.e6,B.cq,B.aj,B.cX,B.cf,B.aI,B.dV,B.bZ,B.e7,B.cU,B.c6,B.d6,B.c4,B.dd,B.dS,B.co,B.c2,B.dX,B.cR,B.dJ,B.d4,B.ei,B.cV,B.cP,B.ef,B.cy,B.dW,B.dT,B.eg,B.dE,B.bD,B.cc,B.a1,B.dL,B.aJ,B.dq,B.cZ,B.el,B.ci,B.dF,B.cb,B.dH,B.du,B.dC,B.dt,B.cl,B.bO,B.dv,B.cx,B.a5,B.dB,B.cp,B.e8,B.by,B.dn,B.e1,B.d2,B.dc,B.cn,B.ej,B.eb,B.e3,B.e5,B.di,B.c5,B.cH,B.cd,B.cz],u.p)
B.d0=t(["stands","mounts","mucus","restless","bellows","swollen","less_milk","less_feed"],u.s)
B.eQ=new A.A(0,0.05)
B.f_=new A.A(0.1,0.13)
B.eV=new A.A(0.24,0.27)
B.eX=new A.A(0.4,0.25)
B.eO=new A.A(0.56,0.1)
B.fa=new A.A(0.64,0.19)
B.eC=new A.A(0.6,0.4)
B.eA=new A.A(0.66,0.62)
B.eU=new A.A(0.6,1)
B.d7=t([B.eQ,B.f_,B.eV,B.eX,B.eO,B.fa,B.eC,B.eA,B.eU],u.e)
B.dl=t(["medicine","litter","labour","transport","power","rent","repair","fuel","vet","other"],u.s)
B.dm=t(["high","low","milk","open","dry","pregnant","heifer","calf","fattening"],u.s)
B.dw=t(["easy","helped","hard"],u.s)
B.e=t([],u.b)
B.dy=t([],u.k)
B.dA=t(["even","huddled","far","side"],u.s)
B.w=t(["good","cracked","small","dirty"],u.s)
B.eH=new A.A(0,0.1)
B.eS=new A.A(0.12,0.08)
B.eI=new A.A(0.28,0.07)
B.eZ=new A.A(0.46,0.1)
B.eY=new A.A(0.64,0.17)
B.eT=new A.A(0.8,0.32)
B.fd=new A.A(0.88,0.5)
B.ff=new A.A(0.86,0.72)
B.f5=new A.A(0.78,1)
B.x=t([B.eH,B.eS,B.eI,B.eZ,B.eY,B.eT,B.fd,B.ff,B.f5],u.e)
B.dI=t(["hen","duck","quail","other"],u.s)
B.eE=new A.A("\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","Monday")
B.f3=new A.A("\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","Tuesday")
B.eG=new A.A("\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","Wednesday")
B.eB=new A.A("\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","Thursday")
B.eK=new A.A("\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","Friday")
B.eJ=new A.A("\u09b6\u09a8\u09bf\u09ac\u09be\u09b0","Saturday")
B.f0=new A.A("\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","Sunday")
B.y=t([B.eE,B.f3,B.eG,B.eB,B.eK,B.eJ,B.f0],u.V)
B.dM=t(["unknown","sudden","heat","crushed","weak","legs","belly","droppings","breathing","injury","predator"],u.s)
B.z=t(["lf","rf","lr","rr"],u.s)
B.l=t(["loss","even","profit"],u.s)
B.dQ=t(["meat","milk","egg"],u.s)
B.aU=t([50,50],u.t)
B.aG=t([42,46],u.t)
B.aZ=t([57,44],u.t)
B.aH=t([46,57],u.t)
B.b_=t([57,56],u.t)
B.aB=t([36,53],u.t)
B.aT=t([50,39],u.t)
B.b4=t([64,51],u.t)
B.aX=t([51,65],u.t)
B.aF=t([41,63],u.t)
B.b1=t([61,64],u.t)
B.aC=t([38,40],u.t)
B.b3=t([63,39],u.t)
B.ay=t([32,60],u.t)
B.dR=t([B.aU,B.aG,B.aZ,B.aH,B.b_,B.aB,B.aT,B.b4,B.aX,B.aF,B.b1,B.aC,B.b3,B.ay],u.p)
B.fk=new A.bu("ramadan",9,1)
B.fj=new A.bu("fitr",10,1)
B.fi=new A.bu("adha",12,10)
B.dY=t([B.fk,B.fj,B.fi],A.aH("H<+(c,a,a)>"))
B.ep={piece:0,hali:1,dozen:2,tray:3}
B.A=new A.af(B.ep,[1,4,12,30],u.u)
B.ev={meat:0,milk:1,egg:2}
B.em=new A.af(B.ev,["\u09ae\u09be\u0982\u09b8","\u09a6\u09c1\u09a7","\u09a1\u09bf\u09ae"],A.aH("af<c,c>"))
B.n={}
B.k=new A.af(B.n,[],A.aH("af<c,@>"))
B.B=new A.af(B.n,[],A.aH("af<bI,@>"))
B.f=new A.af(B.n,[],A.aH("af<@,@>"))
B.eo={hen:0,duck:1,quail:2,other:3}
B.en=new A.af(B.eo,[21,28,18,21],u.u)
B.D=new A.fU(0,"medium")
B.ew=new A.bH(1,0,"numeric")
B.ex=new A.bH(2,1,"alphaNumeric")
B.ey=new A.bH(4,2,"byte")
B.ez=new A.bH(7,4,"eci")
B.es={waiting:0,pregnant:1,unknown:2}
B.E=new A.aK(B.es,3,u.M)
B.er={pregnant:0,calved:1,lost:2}
B.F=new A.aK(B.er,3,u.M)
B.eu={running:0,selling:1}
B.fl=new A.aK(B.eu,2,u.M)
B.et={returned:0}
B.fm=new A.aK(B.et,1,u.M)
B.eq={calf:0,heifer:1}
B.fn=new A.aK(B.eq,2,u.M)
B.fo=new A.aV("call")
B.fp=A.dZ("qm")
B.fq=A.dZ("qn")
B.fr=A.dZ("I")
B.fs=A.dZ("jQ")
B.ft=A.dZ("jR")})();(function staticFields(){$.hA=null
$.ao=A.d([],u.G)
$.l_=null
$.kj=null
$.ki=null
$.lU=null
$.lR=null
$.lX=null
$.j7=null
$.jj=null
$.k6=null
$.hE=A.d([],A.aH("H<p<I>?>"))
$.lm=null
$.ln=null
$.lo=null
$.lp=null
$.jS=A.hx("_lastQuoRemDigits")
$.jT=A.hx("_lastQuoRemUsed")
$.cD=A.hx("_lastRemUsed")
$.jU=A.hx("_lastRem_nsh")
$.b=!0
$.J=B.k})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"qp","m1",()=>A.je("_$dart_dartClosure"))
t($,"qo","k9",()=>A.je("_$dart_dartClosure_dartJSInterop"))
t($,"qR","mi",()=>A.d([new J.dk()],A.aH("H<cs>")))
t($,"qw","m4",()=>A.aX(A.hq({
toString:function(){return"$receiver$"}})))
t($,"qx","m5",()=>A.aX(A.hq({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"qy","m6",()=>A.aX(A.hq(null)))
t($,"qz","m7",()=>A.aX(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"qC","ma",()=>A.aX(A.hq(void 0)))
t($,"qD","mb",()=>A.aX(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"qB","m9",()=>A.aX(A.lh(null)))
t($,"qA","m8",()=>A.aX(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"qF","md",()=>A.aX(A.lh(void 0)))
t($,"qE","mc",()=>A.aX(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"qL","aI",()=>A.dL(0))
t($,"qJ","bV",()=>A.dL(1))
t($,"qK","kd",()=>A.dL(2))
t($,"qI","kc",()=>$.bV().a1(0))
t($,"qG","me",()=>A.dL(1e4))
t($,"qH","mf",()=>A.nL(8))
t($,"qq","m2",()=>A.aT("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$"))
t($,"qO","e0",()=>A.lV(B.fr))
t($,"qQ","mh",()=>A.v(["liveWeight",A.pH(),"birdsLeft",A.pr(),"fcrX100",A.pD(),"epef",A.pB(),"costPerKg",A.pt(),"saleVerdict",A.pO(),"layRateX10",A.pG(),"feedCostPerEgg",A.pE(),"daysLeft",A.px(),"fatPrice",A.pC(),"amount",A.pq(),"saleHeld",A.pN(),"dhakaDate",A.pz(),"trustedNow",A.pR(),"ageDays",A.pp(),"crowded",A.pv(),"unusual",A.pS(),"eggCost",A.pA(),"rearShare",A.pM(),"partX10",A.pL(),"daysUntil",A.py(),"moonDay",A.pI(),"nextHeat",A.pJ(),"tapeWeight",A.pQ(),"dailyGain",A.pw()],u.N,u.Z))
t($,"qu","kb",()=>A.aT("^[0-9]+$"))
t($,"qt","m3",()=>A.aT("^[-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+./:]+$"))
t($,"qs","ka",()=>new A.fQ().$0())
t($,"qP","d6",()=>A.oK())
t($,"qN","e_",()=>A.oJ())
t($,"qM","mg",()=>A.v(["use",new A.hL(),"bangla",new A.hM(),"calc",new A.hN(),"ratio",new A.hY(),"addDays",new A.i8(),"missing",new A.ik(),"holds",new A.iw(),"flock",new A.iH(),"earlier",new A.iS(),"keepGuess",new A.iW(),"keep",new A.iX(),"signs",new A.hO(),"deaths",new A.hP(),"broods",new A.hQ(),"how",new A.hR(),"card",new A.hS(),"compare",new A.hT(),"plan",new A.hU(),"feasts",new A.hV(),"grades",new A.hW(),"eggUnits",new A.hX(),"eggs",new A.hZ(),"hours",new A.i_(),"hatchings",new A.i0(),"hatch",new A.i1(),"rules",new A.i2(),"turn",new A.i3(),"groups",new A.i4(),"groupNames",new A.i5(),"mlPerDay",new A.i6(),"barn",new A.i7(),"kin",new A.i9(),"growth",new A.ia(),"lots",new A.ib(),"where",new A.ic(),"profits",new A.id(),"milkTests",new A.ie(),"life",new A.ig(),"service",new A.ih(),"byTag",new A.ii(),"tagMark",new A.ij(),"rump",new A.il(),"cow",new A.im(),"tasks",new A.io(),"evening",new A.ip(),"entry",new A.iq(),"expense",new A.ir(),"expenses",new A.is(),"purse",new A.it(),"shed",new A.iu(),"animal",new A.iv(),"role",new A.ix(),"kind",new A.iy(),"kinds",new A.iz(),"number",new A.iA(),"digits",new A.iB(),"fixed",new A.iC(),"read",new A.iD(),"taka",new A.iE(),"days",new A.iF(),"date",new A.iG(),"weekday",new A.iI(),"when",new A.iJ(),"clock",new A.iK(),"feed",new A.iL(),"feedG",new A.iM(),"feedUnit",new A.iN(),"feedName",new A.iO(),"eggUnit",new A.iP(),"eggName",new A.iQ(),"egg",new A.iR(),"kg",new A.iT(),"litre",new A.iU(),"qr",new A.iV()],u.N,A.aH("I?(p<@>)")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bk,SharedArrayBuffer:A.bk,ArrayBufferView:A.ck,DataView:A.dr,Uint16Array:A.ds,Uint8Array:A.cl})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Uint16Array:true,Uint8Array:false})
A.aS.$nativeSuperclassTag="ArrayBufferView"
A.cK.$nativeSuperclassTag="ArrayBufferView"
A.cL.$nativeSuperclassTag="ArrayBufferView"
A.cj.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.qg
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
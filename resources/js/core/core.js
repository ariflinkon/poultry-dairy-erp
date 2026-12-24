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
if(a[b]!==t){A.v4(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.c(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.n5(b)
return new t(c,this)}:function(){if(t===null)t=A.n5(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.n5(a).prototype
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
n9(a,b,c,d){return{i:a,p:b,e:c,x:d}},
m7(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.n7==null){A.uT()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.v(A.oz("Return interceptor for "+A.j(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.k2
if(p==null)p=$.k2=A.m6(o)
q=r[p]}if(q!=null)return q
q=A.uY(a)
if(q!=null)return q
if(typeof a=="function")return B.a1
t=Object.getPrototypeOf(a)
if(t==null)return B.L
if(t===Object.prototype)return B.L
if(typeof r=="function"){p=$.k2
if(p==null)p=$.k2=A.m6(o)
Object.defineProperty(r,p,{value:B.v,enumerable:false,writable:true,configurable:true})
return B.v}return B.v},
o4(a,b){if(a<0||a>4294967295)throw A.v(A.ae(a,0,4294967295,"length",null))
return J.r3(new Array(a),b)},
mw(a,b){if(a<0)throw A.v(A.cp("Length must be a non-negative integer: "+a))
return A.c(new Array(a),b.i("I<0>"))},
r3(a,b){var t=A.c(a,b.i("I<0>"))
t.$flags=1
return t},
r4(a,b){var t=u.gb
return J.mf(t.a(a),t.a(b))},
o5(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
r5(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.o5(s))break;++b}return b},
r6(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.h(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.o5(r))break}return b},
aX(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cD.prototype
return J.e6.prototype}if(typeof a=="string")return J.bo.prototype
if(a==null)return J.cE.prototype
if(typeof a=="boolean")return J.cC.prototype
if(Array.isArray(a))return J.I.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b9.prototype
if(typeof a=="symbol")return J.c8.prototype
if(typeof a=="bigint")return J.c7.prototype
return a}if(a instanceof A.J)return a
return J.m7(a)},
O(a){if(typeof a=="string")return J.bo.prototype
if(a==null)return a
if(Array.isArray(a))return J.I.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b9.prototype
if(typeof a=="symbol")return J.c8.prototype
if(typeof a=="bigint")return J.c7.prototype
return a}if(a instanceof A.J)return a
return J.m7(a)},
aK(a){if(a==null)return a
if(Array.isArray(a))return J.I.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b9.prototype
if(typeof a=="symbol")return J.c8.prototype
if(typeof a=="bigint")return J.c7.prototype
return a}if(a instanceof A.J)return a
return J.m7(a)},
uN(a){if(typeof a=="number")return J.c6.prototype
if(typeof a=="string")return J.bo.prototype
if(a==null)return a
if(!(a instanceof A.J))return J.bQ.prototype
return a},
pa(a){if(typeof a=="string")return J.bo.prototype
if(a==null)return a
if(!(a instanceof A.J))return J.bQ.prototype
return a},
uO(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.b9.prototype
if(typeof a=="symbol")return J.c8.prototype
if(typeof a=="bigint")return J.c7.prototype
return a}if(a instanceof A.J)return a
return J.m7(a)},
o(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aX(a).T(a,b)},
H(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.uW(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.O(a).h(a,b)},
ng(a,b,c){return J.aK(a).l(a,b,c)},
eM(a,b){return J.aK(a).q(a,b)},
nh(a,b){return J.pa(a).aX(a,b)},
pD(a,b,c){return J.pa(a).aA(a,b,c)},
ni(a,b){return J.aK(a).Y(a,b)},
pE(a){return J.uO(a).by(a)},
L(a,b){return J.aK(a).aB(a,b)},
mf(a,b){return J.uN(a).u(a,b)},
c2(a,b){return J.O(a).v(a,b)},
dN(a,b){return J.aK(a).J(a,b)},
mg(a,b,c,d){return J.aK(a).G(a,b,c,d)},
dO(a){return J.aK(a).gH(a)},
aY(a){return J.aX(a).gK(a)},
eN(a){return J.O(a).gC(a)},
nj(a){return J.O(a).gR(a)},
a2(a){return J.aK(a).gn(a)},
a3(a){return J.O(a).gk(a)},
pF(a){return J.aX(a).ga3(a)},
pG(a,b){return J.aK(a).N(a,b)},
pH(a,b){return J.aX(a).bG(a,b)},
pI(a,b){return J.O(a).sk(a,b)},
pJ(a,b){return J.aK(a).aH(a,b)},
bj(a){return J.aX(a).p(a)},
nk(a,b){return J.aK(a).af(a,b)},
e3:function e3(){},
cC:function cC(){},
cE:function cE(){},
cG:function cG(){},
bp:function bp(){},
ee:function ee(){},
bQ:function bQ(){},
b9:function b9(){},
c7:function c7(){},
c8:function c8(){},
I:function I(a){this.$ti=a},
e4:function e4(){},
ih:function ih(a){this.$ti=a},
b5:function b5(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c6:function c6(){},
cD:function cD(){},
e6:function e6(){},
bo:function bo(){}},A={mx:function mx(){},
rQ(a){var t,s=a.a
if(!B.f.b9(s,"_"))return s
t=B.f.b1(s,"@")
if(t===-1)return s
return B.f.A(s,0,t)},
nE(a,b,c){if(u.U.b(a))return new A.db(a,b.i("@<0>").O(c).i("db<1,2>"))
return new A.bB(a,b.i("@<0>").O(c).i("bB<1,2>"))},
bf(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
jF(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
p8(a,b,c){return a},
n8(a){var t,s
for(t=$.aJ.length,s=0;s<t;++s)if(a===$.aJ[s])return!0
return!1},
ep(a,b,c,d){A.bN(b,"start")
if(c!=null){A.bN(c,"end")
if(b>c)A.a4(A.ae(b,0,c,"start",null))}return new A.cZ(a,b,c,d.i("cZ<0>"))},
mB(a,b,c,d){if(u.U.b(a))return new A.cv(a,b,c.i("@<0>").O(d).i("cv<1,2>"))
return new A.ba(a,b,c.i("@<0>").O(d).i("ba<1,2>"))},
ot(a,b,c){var t="takeCount"
A.pL(b,t,u.S)
A.bN(b,t)
if(u.U.b(a))return new A.cw(a,b,c.i("cw<0>"))
return new A.bP(a,b,c.i("bP<0>"))},
e1(a,b,c){return new A.cu(a,b,c.i("cu<0>"))},
ad(){return new A.cX("No element")},
bw:function bw(){},
cq:function cq(a,b){this.a=a
this.$ti=b},
bB:function bB(a,b){this.a=a
this.$ti=b},
db:function db(a,b){this.a=a
this.$ti=b},
da:function da(){},
ay:function ay(a,b){this.a=a
this.$ti=b},
cI:function cI(a){this.a=a},
c4:function c4(a){this.a=a},
ji:function ji(){},
M:function M(){},
aa:function aa(){},
cZ:function cZ(a,b,c,d){var _=this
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
ba:function ba(a,b,c){this.a=a
this.b=b
this.$ti=c},
cv:function cv(a,b,c){this.a=a
this.b=b
this.$ti=c},
cL:function cL(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aT:function aT(a,b,c){this.a=a
this.b=b
this.$ti=c},
D:function D(a,b,c){this.a=a
this.b=b
this.$ti=c},
aF:function aF(a,b,c){this.a=a
this.b=b
this.$ti=c},
bP:function bP(a,b,c){this.a=a
this.b=b
this.$ti=c},
cw:function cw(a,b,c){this.a=a
this.b=b
this.$ti=c},
d_:function d_(a,b,c){this.a=a
this.b=b
this.$ti=c},
cx:function cx(a){this.$ti=a},
cy:function cy(a){this.$ti=a},
d6:function d6(a,b){this.a=a
this.$ti=b},
d7:function d7(a,b){this.a=a
this.$ti=b},
br:function br(a,b){this.a=a
this.$ti=b},
cP:function cP(a,b){this.a=a
this.b=null
this.$ti=b},
cA:function cA(a,b,c){this.a=a
this.b=b
this.$ti=c},
cu:function cu(a,b,c){this.a=a
this.b=b
this.$ti=c},
av:function av(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
b8:function b8(){},
bv:function bv(){},
cc:function cc(){},
bc:function bc(a,b){this.a=a
this.$ti=b},
be:function be(a){this.a=a},
dL:function dL(){},
nG(){throw A.v(A.aV("Cannot modify unmodifiable Map"))},
qq(){throw A.v(A.aV("Cannot modify constant Set"))},
pi(a){var t=A.ph(a)
if(t!=null)return t
return"minified:"+a},
uW(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
j(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bj(a)
return t},
eg(a){var t,s=$.od
if(s==null)s=$.od=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
rn(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.h(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
eh(a){var t,s,r,q
if(a instanceof A.J)return A.aI(A.ax(a),null)
t=J.aX(a)
if(t===B.a_||t===B.a2||u.ak.b(a)){s=B.w(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.aI(A.ax(a),null)},
oi(a){var t,s,r
if(a==null||typeof a=="number"||A.n2(a))return J.bj(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bm)return a.p(0)
if(a instanceof A.R)return a.bv(!0)
t=$.pC()
for(s=0;s<1;++s){r=t[s].cA(a)
if(r!=null)return r}return"Instance of '"+A.eh(a)+"'"},
ro(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
ao(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.a.a0(t,10)|55296)>>>0,t&1023|56320)}throw A.v(A.ae(a,0,1114111,null,null))},
rp(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.a.B(h,1000)
g+=B.a.t(h-t,1000)
s=i?Date.UTC(a,q,c,d,e,f,g):new Date(a,q,c,d,e,f,g).valueOf()
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
aw(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
ef(a){return a.c?A.aw(a).getUTCFullYear()+0:A.aw(a).getFullYear()+0},
mE(a){return a.c?A.aw(a).getUTCMonth()+1:A.aw(a).getMonth()+1},
mD(a){return a.c?A.aw(a).getUTCDate()+0:A.aw(a).getDate()+0},
oe(a){return a.c?A.aw(a).getUTCHours()+0:A.aw(a).getHours()+0},
og(a){return a.c?A.aw(a).getUTCMinutes()+0:A.aw(a).getMinutes()+0},
oh(a){return a.c?A.aw(a).getUTCSeconds()+0:A.aw(a).getSeconds()+0},
of(a){return a.c?A.aw(a).getUTCMilliseconds()+0:A.aw(a).getMilliseconds()+0},
rm(a){return B.a.B((a.c?A.aw(a).getUTCDay()+0:A.aw(a).getDay()+0)+6,7)+1},
bs(a,b,c){var t,s,r={}
r.a=0
t=[]
s=[]
r.a=b.length
B.b.D(t,b)
r.b=""
if(c!=null&&c.a!==0)c.V(0,new A.iW(r,s,t))
return J.pH(a,new A.e5(B.hr,0,t,s,0))},
rl(a,b,c){var t,s=c==null||c.a===0
if(s){if(!!a.$0)return a.$0()
t=a[""+"$0"]
if(t!=null)return t.apply(a,b)}return A.rk(a,b,c)},
rk(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.$R
if(0<g)return A.bs(a,b,c)
t=a.$D
s=t==null
r=!s?t():null
q=J.aX(a)
p=q.$C
if(typeof p=="string")p=q[p]
if(s){if(c!=null&&c.a!==0)return A.bs(a,b,c)
if(0===g)return p.apply(a,b)
return A.bs(a,b,c)}if(Array.isArray(r)){if(c!=null&&c.a!==0)return A.bs(a,b,c)
o=g+r.length
if(0>o)return A.bs(a,b,null)
if(0<o){n=r.slice(0-g)
m=A.a0(b,u.z)
B.b.D(m,n)}else m=b
return p.apply(a,m)}else{if(0>g)return A.bs(a,b,c)
m=A.a0(b,u.z)
l=Object.keys(r)
if(c==null)for(s=l.length,k=0;k<l.length;l.length===s||(0,A.F)(l),++k){j=r[A.f(l[k])]
if(B.e===j)return A.bs(a,m,c)
B.b.q(m,j)}else{for(s=l.length,i=0,k=0;k<l.length;l.length===s||(0,A.F)(l),++k){h=A.f(l[k])
if(c.I(h)){++i
B.b.q(m,c.h(0,h))}else{j=r[h]
if(B.e===j)return A.bs(a,m,c)
B.b.q(m,j)}}if(i!==c.a)return A.bs(a,m,c)}return p.apply(a,m)}},
ar(a){throw A.v(A.eG(a))},
h(a,b){if(a==null)J.a3(a)
throw A.v(A.eH(a,b))},
eH(a,b){var t,s="index"
if(!A.ac(b))return new A.aZ(!0,b,s,null)
t=J.a3(a)
if(b<0||b>=t)return A.ie(b,t,a,s)
return A.ol(b,s)},
uI(a,b,c){if(a<0||a>c)return A.ae(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ae(b,a,c,"end",null)
return new A.aZ(!0,b,"end",null)},
eG(a){return new A.aZ(!0,a,null,null)},
v(a){return A.as(a,new Error())},
as(a,b){var t
if(a==null)a=new A.d1()
b.dartException=a
t=A.v5
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
v5(){return J.bj(this.dartException)},
a4(a,b){throw A.as(a,b==null?new Error():b)},
K(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.a4(A.tv(a,b,c),t)},
tv(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.d5("'"+t+"': Cannot "+p+" "+m+l+o)},
F(a){throw A.v(A.a5(a))},
bg(a){var t,s,r,q,p,o
a=A.pf(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.c([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.jT(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
jU(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
oy(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
my(a,b){var t=b==null,s=t?null:b.method
return new A.e7(a,s,t?null:b.receiver)},
pj(a){if(a==null)return new A.iR(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.c1(a,a.dartException)
return A.u4(a)},
c1(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
u4(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.a.a0(s,16)&8191)===10)switch(r){case 438:return A.c1(a,A.my(A.j(t)+" (Error "+r+")",null))
case 445:case 5007:A.j(t)
return A.c1(a,new A.cQ())}}if(a instanceof TypeError){q=$.po()
p=$.pp()
o=$.pq()
n=$.pr()
m=$.pu()
l=$.pv()
k=$.pt()
$.ps()
j=$.px()
i=$.pw()
h=q.a6(t)
if(h!=null)return A.c1(a,A.my(A.f(t),h))
else{h=p.a6(t)
if(h!=null){h.method="call"
return A.c1(a,A.my(A.f(t),h))}else if(o.a6(t)!=null||n.a6(t)!=null||m.a6(t)!=null||l.a6(t)!=null||k.a6(t)!=null||n.a6(t)!=null||j.a6(t)!=null||i.a6(t)!=null){A.f(t)
return A.c1(a,new A.cQ())}}return A.c1(a,new A.et(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cW()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.c1(a,new A.aZ(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cW()
return a},
pc(a){if(a==null)return J.aY(a)
if(typeof a=="object")return A.eg(a)
return J.aY(a)},
uL(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.l(0,a[t],a[s])}return b},
tH(a,b,c,d,e,f){u._.a(a)
switch(A.e(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.v(new A.k1("Unsupported number of arguments for wrapped closure"))},
uE(a,b){var t=a.$identity
if(!!t)return t
t=A.uF(a,b)
a.$identity=t
return t},
uF(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.tH)},
qn(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.eo().constructor.prototype):Object.create(new A.c3(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.nF(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.qj(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.nF(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
qj(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.v("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.pV)}throw A.v("Error in functionType of tearoff")},
qk(a,b,c,d){var t=A.nr
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
nF(a,b,c,d){if(c)return A.qm(a,b,d)
return A.qk(b.length,d,a,b)},
ql(a,b,c,d){var t=A.nr,s=A.pW
switch(b?-1:a){case 0:throw A.v(new A.en("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
qm(a,b,c){var t,s
if($.np==null)$.np=A.no("interceptor")
if($.nq==null)$.nq=A.no("receiver")
t=b.length
s=A.ql(t,c,a,b)
return s},
n5(a){return A.qn(a)},
pV(a,b){return A.dJ(v.typeUniverse,A.ax(a.a),b)},
nr(a){return a.a},
pW(a){return a.b},
no(a){var t,s,r,q=new A.c3("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.v(A.cp("Field name "+a+" not found."))},
m6(a){return v.getIsolateTag(a)},
vE(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
uY(a){var t,s,r,q,p,o=A.f($.pb.$1(a)),n=$.m_[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.mb[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.B($.p7.$2(a,o))
if(r!=null){n=$.m_[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.mb[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.md(t)
$.m_[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.mb[o]=t
return t}if(q==="-"){p=A.md(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.pd(a,t)
if(q==="*")throw A.v(A.oz(o))
if(v.leafTags[o]===true){p=A.md(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.pd(a,t)},
pd(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.n9(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
md(a){return J.n9(a,!1,null,!!a.$icF)},
v_(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.md(t)
else return J.n9(t,c,null,null)},
uT(){if(!0===$.n7)return
$.n7=!0
A.uU()},
uU(){var t,s,r,q,p,o,n,m
$.m_=Object.create(null)
$.mb=Object.create(null)
A.uS()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.pe.$1(p)
if(o!=null){n=A.v_(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
uS(){var t,s,r,q,p,o,n=B.T()
n=A.cm(B.U,A.cm(B.V,A.cm(B.x,A.cm(B.x,A.cm(B.W,A.cm(B.X,A.cm(B.Y(B.w),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.pb=new A.m8(q)
$.p7=new A.m9(p)
$.pe=new A.ma(o)},
cm(a,b){return a(b)||b},
t9(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.h(b,t)
if(!J.o(s,b[t]))return!1}return!0},
uH(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
o6(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.v(A.dY("Illegal RegExp pattern ("+String(p)+")",a))},
v0(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.bG){t=B.f.ag(a,c)
return b.b.test(t)}else return!J.nh(b,B.f.ag(a,c)).gC(0)},
n6(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
v3(a,b,c,d){var t=b.bj(a,d)
if(t==null)return a
return A.na(a,t.b.index,t.gam(),c)},
pf(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
eI(a,b,c){var t
if(typeof b=="string")return A.v2(a,b,c)
if(b instanceof A.bG){t=b.gbn()
t.lastIndex=0
return a.replace(t,A.n6(c))}return A.v1(a,b,c)},
v1(a,b,c){var t,s,r,q
for(t=J.nh(b,a),t=t.gn(t),s=0,r="";t.j();){q=t.gm()
r=r+a.substring(s,q.gaI())+c
s=q.gam()}t=r+a.substring(s)
return t.charCodeAt(0)==0?t:t},
v2(a,b,c){var t,s,r
if(b===""){if(a==="")return c
t=a.length
for(s=c,r=0;r<t;++r)s=s+a[r]+c
return s.charCodeAt(0)==0?s:s}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.pf(b),"g"),A.n6(c))},
tV(a){var t=a.h(0,0)
t.toString
return t},
p5(a){return a},
me(a,b,c,d){var t,s,r,q,p,o,n
if(c==null)c=A.tT()
for(t=b.aX(0,a),t=new A.d8(t.a,t.b,t.c),s=u.F,r=0,q="";t.j();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.j(A.p5(B.f.A(a,r,n)))+A.j(c.$1(p))
r=n+o[0].length}t=q+A.j(A.p5(B.f.ag(a,r)))
return t.charCodeAt(0)==0?t:t},
pg(a,b,c,d){var t,s,r,q,p,o
if(typeof b=="string"){t=a.indexOf(b,d)
if(t<0)return a
return A.na(a,t,t+b.length,c)}if(b instanceof A.bG)return d===0?a.replace(b.b,A.n6(c)):A.v3(a,b,c,d)
s=J.pD(b,a,d)
r=s.gn(s)
if(!r.j())return a
q=r.gm()
s=q.gaI()
p=q.gam()
o=A.j3(s,p,a.length)
return A.na(a,s,o,c)},
na(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
w:function w(a,b){this.a=a
this.b=b},
di:function di(a,b){this.a=a
this.b=b},
dj:function dj(a,b){this.a=a
this.b=b},
dk:function dk(a,b){this.a=a
this.b=b},
bV:function bV(a,b){this.a=a
this.b=b},
dl:function dl(a,b){this.a=a
this.b=b},
dm:function dm(a,b){this.a=a
this.b=b},
bx:function bx(a,b){this.a=a
this.b=b},
bi:function bi(a,b){this.a=a
this.b=b},
bW:function bW(a,b){this.a=a
this.b=b},
cd:function cd(a,b){this.a=a
this.b=b},
dn:function dn(a,b){this.a=a
this.b=b},
aW:function aW(a,b,c){this.a=a
this.b=b
this.c=c},
dp:function dp(a,b,c){this.a=a
this.b=b
this.c=c},
dq:function dq(a,b,c){this.a=a
this.b=b
this.c=c},
dr:function dr(a,b,c){this.a=a
this.b=b
this.c=c},
ds:function ds(a,b,c){this.a=a
this.b=b
this.c=c},
ce:function ce(a,b,c){this.a=a
this.b=b
this.c=c},
u:function u(a,b,c){this.a=a
this.b=b
this.c=c},
b2:function b2(a,b,c){this.a=a
this.b=b
this.c=c},
b3:function b3(a){this.a=a},
Y:function Y(a){this.a=a},
cf:function cf(a){this.a=a},
dt:function dt(a){this.a=a},
du:function du(a){this.a=a},
dv:function dv(a){this.a=a},
dw:function dw(a){this.a=a},
dx:function dx(a){this.a=a},
dy:function dy(a){this.a=a},
bX:function bX(a){this.a=a},
dz:function dz(a){this.a=a},
dA:function dA(a){this.a=a},
cg:function cg(a){this.a=a},
dB:function dB(a){this.a=a},
dC:function dC(a){this.a=a},
cs:function cs(a,b){this.a=a
this.$ti=b},
cr:function cr(){},
a7:function a7(a,b,c){this.a=a
this.b=b
this.$ti=c},
bR:function bR(a,b){this.a=a
this.$ti=b},
bS:function bS(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ct:function ct(){},
ak:function ak(a,b,c){this.a=a
this.b=b
this.$ti=c},
e5:function e5(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
iW:function iW(a,b,c){this.a=a
this.b=b
this.c=c},
cV:function cV(){},
jT:function jT(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cQ:function cQ(){},
e7:function e7(a,b,c){this.a=a
this.b=b
this.c=c},
et:function et(a){this.a=a},
iR:function iR(a){this.a=a},
bm:function bm(){},
dT:function dT(){},
dU:function dU(){},
eq:function eq(){},
eo:function eo(){},
c3:function c3(a,b){this.a=a
this.b=b},
en:function en(a){this.a=a},
k8:function k8(){},
az:function az(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ii:function ii(a){this.a=a},
it:function it(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a8:function a8(a,b){this.a=a
this.$ti=b},
cJ:function cJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a9:function a9(a,b){this.a=a
this.$ti=b},
bI:function bI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a_:function a_(a,b){this.a=a
this.$ti=b},
bH:function bH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
m8:function m8(a){this.a=a},
m9:function m9(a){this.a=a},
ma:function ma(a){this.a=a},
R:function R(){},
aq:function aq(){},
aH:function aH(){},
ag:function ag(){},
bG:function bG(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
df:function df(a){this.b=a},
eu:function eu(a,b,c){this.a=a
this.b=b
this.c=c},
d8:function d8(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
cY:function cY(a,b){this.a=a
this.c=b},
eC:function eC(a,b,c){this.a=a
this.b=b
this.c=c},
eD:function eD(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
v4(a){throw A.as(new A.cI("Field '"+a+"' has been assigned during initialization."),new Error())},
k_(a){var t=new A.jZ(a)
return t.b=t},
jZ:function jZ(a){this.a=a
this.b=null},
tw(a){return a},
rf(a,b,c){var t=new DataView(a,b)
return t},
rg(a){return new Uint8Array(a)},
n_(a,b,c){if(a>>>0!==a||a>=c)throw A.v(A.eH(b,a))},
oY(a,b,c){var t
if(!(a>>>0!==a))if(b==null)t=a>c
else t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.v(A.uI(a,b,c))
if(b==null)return c
return b},
bK:function bK(){},
cN:function cN(){},
kb:function kb(a){this.a=a},
ea:function ea(){},
bb:function bb(){},
cM:function cM(){},
eb:function eb(){},
cO:function cO(){},
dg:function dg(){},
dh:function dh(){},
mG(a,b){var t=b.c
return t==null?b.c=A.dH(a,"nQ",[b.x]):t},
oo(a){var t=a.w
if(t===6||t===7)return A.oo(a.x)
return t===11||t===12},
rz(a){return a.as},
aB(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
aO(a){return A.ka(v.typeUniverse,a,!1)},
bY(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bY(a0,t,a2,a3)
if(s===t)return a1
return A.oQ(a0,s,!0)
case 7:t=a1.x
s=A.bY(a0,t,a2,a3)
if(s===t)return a1
return A.oP(a0,s,!0)
case 8:r=a1.y
q=A.cl(a0,r,a2,a3)
if(q===r)return a1
return A.dH(a0,a1.x,q)
case 9:p=a1.x
o=A.bY(a0,p,a2,a3)
n=a1.y
m=A.cl(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.mW(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.cl(a0,k,a2,a3)
if(j===k)return a1
return A.oR(a0,l,j)
case 11:i=a1.x
h=A.bY(a0,i,a2,a3)
g=a1.y
f=A.u0(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.oO(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.cl(a0,e,a2,a3)
p=a1.x
o=A.bY(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.mX(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.v(A.dQ("Attempted to substitute unexpected RTI kind "+a))}},
cl(a,b,c,d){var t,s,r,q,p=b.length,o=A.kd(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bY(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
u1(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.kd(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bY(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
u0(a,b,c,d){var t,s=b.a,r=A.cl(a,s,c,d),q=b.b,p=A.cl(a,q,c,d),o=b.c,n=A.u1(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.ez()
t.a=r
t.b=p
t.c=n
return t},
c(a,b){a[v.arrayRti]=b
return a},
p9(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.uQ(t)
return a.$S()}return null},
uV(a,b){var t
if(A.oo(b))if(a instanceof A.bm){t=A.p9(a)
if(t!=null)return t}return A.ax(a)},
ax(a){if(a instanceof A.J)return A.E(a)
if(Array.isArray(a))return A.a1(a)
return A.n1(J.aX(a))},
a1(a){var t=a[v.arrayRti],s=u.q
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
E(a){var t=a.$ti
return t!=null?t:A.n1(a)},
n1(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.tF(a,t)},
tF(a,b){var t=a instanceof A.bm?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.th(v.typeUniverse,t.name)
b.$ccache=s
return s},
uQ(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.ka(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
uP(a){return A.bZ(A.E(a))},
n4(a){var t
if(a instanceof A.R)return A.uJ(a.$r,a.az())
t=a instanceof A.bm?A.p9(a):null
if(t!=null)return t
if(u.dm.b(a))return J.pF(a).a
if(Array.isArray(a))return A.a1(a)
return A.ax(a)},
bZ(a){var t=a.r
return t==null?a.r=new A.k9(a):t},
uJ(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.h(r,0)
t=A.dJ(v.typeUniverse,A.n4(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.h(r,s)
t=A.oT(v.typeUniverse,t,A.n4(r[s]))}return A.dJ(v.typeUniverse,t,a)},
eJ(a){return A.bZ(A.ka(v.typeUniverse,a,!1))},
tE(a){var t=this
t.b=A.tZ(t)
return t.b(a)},
tZ(a){var t,s,r,q,p
if(a===u.K)return A.tN
if(A.c0(a))return A.tR
t=a.w
if(t===6)return A.tB
if(t===1)return A.p3
if(t===7)return A.tI
s=A.tY(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.c0)){a.f="$i"+r
if(r==="q")return A.tL
if(a===u.r)return A.tK
return A.tQ}}else if(t===10){q=A.uH(a.x,a.y)
p=q==null?A.p3:q
return p==null?A.mZ(p):p}return A.tz},
tY(a){if(a.w===8){if(a===u.S)return A.ac
if(a===u.W||a===u.H)return A.tM
if(a===u.N)return A.tP
if(a===u.y)return A.n2}return null},
tD(a){var t=this,s=A.ty
if(A.c0(t))s=A.tn
else if(t===u.K)s=A.mZ
else if(A.cn(t)){s=A.tA
if(t===u.I)s=A.r
else if(t===u.u)s=A.B
else if(t===u.fQ)s=A.tj
else if(t===u.e6)s=A.oW
else if(t===u.cD)s=A.tk
else if(t===u.an)s=A.tm}else if(t===u.S)s=A.e
else if(t===u.N)s=A.f
else if(t===u.y)s=A.lM
else if(t===u.H)s=A.mY
else if(t===u.W)s=A.eE
else if(t===u.r)s=A.tl
t.a=s
return t.a(a)},
tz(a){var t=this
if(a==null)return A.cn(t)
return A.uX(v.typeUniverse,A.uV(a,t),t)},
tB(a){if(a==null)return!0
return this.x.b(a)},
tQ(a){var t,s=this
if(a==null)return A.cn(s)
t=s.f
if(a instanceof A.J)return!!a[t]
return!!J.aX(a)[t]},
tL(a){var t,s=this
if(a==null)return A.cn(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.J)return!!a[t]
return!!J.aX(a)[t]},
tK(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.J)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
p2(a){if(typeof a=="object"){if(a instanceof A.J)return u.r.b(a)
return!0}if(typeof a=="function")return!0
return!1},
ty(a){var t=this
if(a==null){if(A.cn(t))return a}else if(t.b(a))return a
throw A.as(A.oZ(a,t),new Error())},
tA(a){var t=this
if(a==null||t.b(a))return a
throw A.as(A.oZ(a,t),new Error())},
oZ(a,b){return new A.dF("TypeError: "+A.oJ(a,A.aI(b,null)))},
oJ(a,b){return A.bD(a)+": type '"+A.aI(A.n4(a),null)+"' is not a subtype of type '"+b+"'"},
aN(a,b){return new A.dF("TypeError: "+A.oJ(a,b))},
tI(a){var t=this
return t.x.b(a)||A.mG(v.typeUniverse,t).b(a)},
tN(a){return a!=null},
mZ(a){if(a!=null)return a
throw A.as(A.aN(a,"Object"),new Error())},
tR(a){return!0},
tn(a){return a},
p3(a){return!1},
n2(a){return!0===a||!1===a},
lM(a){if(!0===a)return!0
if(!1===a)return!1
throw A.as(A.aN(a,"bool"),new Error())},
tj(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.as(A.aN(a,"bool?"),new Error())},
eE(a){if(typeof a=="number")return a
throw A.as(A.aN(a,"double"),new Error())},
tk(a){if(typeof a=="number")return a
if(a==null)return a
throw A.as(A.aN(a,"double?"),new Error())},
ac(a){return typeof a=="number"&&Math.floor(a)===a},
e(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.as(A.aN(a,"int"),new Error())},
r(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.as(A.aN(a,"int?"),new Error())},
tM(a){return typeof a=="number"},
mY(a){if(typeof a=="number")return a
throw A.as(A.aN(a,"num"),new Error())},
oW(a){if(typeof a=="number")return a
if(a==null)return a
throw A.as(A.aN(a,"num?"),new Error())},
tP(a){return typeof a=="string"},
f(a){if(typeof a=="string")return a
throw A.as(A.aN(a,"String"),new Error())},
B(a){if(typeof a=="string")return a
if(a==null)return a
throw A.as(A.aN(a,"String?"),new Error())},
tl(a){if(A.p2(a))return a
throw A.as(A.aN(a,"JSObject"),new Error())},
tm(a){if(a==null)return a
if(A.p2(a))return a
throw A.as(A.aN(a,"JSObject?"),new Error())},
p4(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.aI(a[r],b)
return t},
tX(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.p4(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.aI(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
p_(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.c([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.q(a3,"T"+(s+r))
for(q=u.Q,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.h(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.aI(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.aI(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.aI(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.aI(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.aI(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
aI(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.aI(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.aI(a.x,b)+">"
if(m===8){q=A.u3(a.x)
p=a.y
return p.length>0?q+("<"+A.p4(p,b)+">"):q}if(m===10)return A.tX(a,b)
if(m===11)return A.p_(a,b,null)
if(m===12)return A.p_(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.h(b,o)
return b[o]}return"?"},
u3(a){var t=A.ph(a)
if(t!=null)return t
return"minified:"+a},
ti(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
th(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.ka(a,b,!1)
else if(typeof n=="number"){t=n
s=A.dI(a,5,"#")
r=A.kd(t)
for(q=0;q<t;++q)r[q]=s
p=A.dH(a,b,r)
o[b]=p
return p}else return n},
tg(a,b){return A.oU(a.tR,b)},
tf(a,b){return A.oU(a.eT,b)},
ka(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.oS(a,null,b,!1)
s.set(b,t)
return t},
dJ(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.oS(a,b,c,!0)
r.set(c,s)
return s},
oT(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.mW(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
oS(a,b,c,d){return A.t7(A.t1(a,b,c,d))},
by(a,b){b.a=A.tD
b.b=A.tE
return b},
dI(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aU(null,null)
t.w=b
t.as=c
s=A.by(a,t)
a.eC.set(c,s)
return s},
oQ(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.td(a,b,s,c)
a.eC.set(s,t)
return t},
td(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.c0(b))if(!(b===u.a||b===u.T))if(t!==6)s=t===7&&A.cn(b.x)
if(s)return b
else if(t===1)return u.a}r=new A.aU(null,null)
r.w=6
r.x=b
r.as=c
return A.by(a,r)},
oP(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.tb(a,b,s,c)
a.eC.set(s,t)
return t},
tb(a,b,c,d){var t,s
if(d){t=b.w
if(A.c0(b)||b===u.K)return b
else if(t===1)return A.dH(a,"nQ",[b])
else if(b===u.a||b===u.T)return u.eH}s=new A.aU(null,null)
s.w=7
s.x=b
s.as=c
return A.by(a,s)},
te(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aU(null,null)
t.w=13
t.x=b
t.as=r
s=A.by(a,t)
a.eC.set(r,s)
return s},
dG(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
ta(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
dH(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.dG(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aU(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.by(a,s)
a.eC.set(q,r)
return r},
mW(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.dG(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aU(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.by(a,p)
a.eC.set(r,o)
return o},
oR(a,b,c){var t,s,r="+"+(b+"("+A.dG(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aU(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.by(a,t)
a.eC.set(r,s)
return s},
oO(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.dG(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.dG(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.ta(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aU(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.by(a,q)
a.eC.set(s,p)
return p},
mX(a,b,c,d){var t,s=b.as+("<"+A.dG(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.tc(a,b,c,s,d)
a.eC.set(s,t)
return t},
tc(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.kd(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bY(a,b,s,0)
n=A.cl(a,c,s,0)
return A.mX(a,o,n,c!==n)}}m=new A.aU(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.by(a,m)},
t1(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
t7(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.t3(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.oL(a,s,m,l,!1)
else if(r===46)s=A.oL(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bU(a.u,a.e,l.pop()))
break
case 94:l.push(A.te(a.u,l.pop()))
break
case 35:l.push(A.dI(a.u,5,"#"))
break
case 64:l.push(A.dI(a.u,2,"@"))
break
case 126:l.push(A.dI(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.t5(a,l)
break
case 38:A.t4(a,l)
break
case 63:q=a.u
l.push(A.oQ(q,A.bU(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.oP(q,A.bU(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.t2(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.oM(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.t8(a.u,a.e,p)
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
return A.bU(a.u,a.e,n)},
t3(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
oL(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.ti(t,p.x)[q]
if(o==null)A.a4('No "'+q+'" in "'+A.rz(p)+'"')
d.push(A.dJ(t,p,o))}else d.push(q)
return n},
t5(a,b){var t,s=a.u,r=A.oK(a,b),q=b.pop()
if(typeof q=="string")b.push(A.dH(s,q,r))
else{t=A.bU(s,a.e,q)
switch(t.w){case 11:b.push(A.mX(s,t,r,a.n))
break
default:b.push(A.mW(s,t,r))
break}}},
t2(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.oK(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bU(q,a.e,p)
r=new A.ez()
r.a=t
r.b=o
r.c=n
b.push(A.oO(q,s,r))
return
case-4:b.push(A.oR(q,b.pop(),t))
return
default:throw A.v(A.dQ("Unexpected state under `()`: "+A.j(p)))}},
t4(a,b){var t=b.pop()
if(0===t){b.push(A.dI(a.u,1,"0&"))
return}if(1===t){b.push(A.dI(a.u,4,"1&"))
return}throw A.v(A.dQ("Unexpected extended operation "+A.j(t)))},
oK(a,b){var t=b.splice(a.p)
A.oM(a.u,a.e,t)
a.p=b.pop()
return t},
bU(a,b,c){if(typeof c=="string")return A.dH(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.t6(a,b,c)}else return c},
oM(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bU(a,b,c[t])},
t8(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bU(a,b,c[t])},
t6(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.v(A.dQ("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.v(A.dQ("Bad index "+c+" for "+b.p(0)))},
uX(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.ah(a,b,null,c,null)
s.set(c,t)}return t},
ah(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.c0(d))return!0
t=b.w
if(t===4)return!0
if(A.c0(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.ah(a,c[b.x],c,d,e))return!0
r=d.w
q=u.a
if(b===q||b===u.T){if(r===7)return A.ah(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.ah(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.ah(a,b.x,c,d,e))return!1
return A.ah(a,A.mG(a,b),c,d,e)}if(t===6)return A.ah(a,q,c,d,e)&&A.ah(a,b.x,c,d,e)
if(r===7){if(A.ah(a,b,c,d.x,e))return!0
return A.ah(a,b,c,A.mG(a,d),e)}if(r===6)return A.ah(a,b,c,q,e)||A.ah(a,b,c,d.x,e)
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
if(!A.ah(a,k,c,j,e)||!A.ah(a,j,e,k,c))return!1}return A.p1(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.p1(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.tJ(a,b,c,d,e)}if(p&&r===10)return A.tO(a,b,c,d,e)
return!1},
p1(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.ah(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.ah(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.ah(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.ah(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.ah(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
tJ(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.dJ(a,b,s[p])
return A.oV(a,q,null,c,d.y,e)}return A.oV(a,b.y,null,c,d.y,e)},
oV(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.ah(a,b[t],d,e[t],f))return!1
return!0},
tO(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.ah(a,s[t],c,r[t],e))return!1
return!0},
cn(a){var t=a.w,s=!0
if(!(a===u.a||a===u.T))if(!A.c0(a))if(t!==6)s=t===7&&A.cn(a.x)
return s},
c0(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.Q},
oU(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
kd(a){return a>0?new Array(a):v.typeUniverse.sEA},
aU:function aU(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ez:function ez(){this.c=this.b=this.a=null},
k9:function k9(a){this.a=a},
ey:function ey(){},
dF:function dF(a){this.a=a},
oN(a,b,c){return 0},
dE:function dE(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
ch:function ch(a,b){this.a=a
this.$ti=b},
b0(a,b){return new A.az(a.i("@<0>").O(b).i("az<1,2>"))},
t(a,b,c){return b.i("@<0>").O(c).i("o8<1,2>").a(A.uL(a,new A.az(b.i("@<0>").O(c).i("az<1,2>"))))},
P(a,b){return new A.az(a.i("@<0>").O(b).i("az<1,2>"))},
o9(a){return new A.bh(a.i("bh<0>"))},
oa(a){return new A.bh(a.i("bh<0>"))},
mV(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
t0(a,b,c){var t=new A.bT(a,b,c.i("bT<0>"))
t.c=a.e
return t},
aC(a,b){var t=J.a2(a)
if(t.j())return t.gm()
return null},
cB(a,b){var t,s,r
if(u.U.b(a)){t=J.O(a)
if(t.gC(a))return null
return t.ga9(a)}s=J.a2(a)
if(!s.j())return null
do r=s.gm()
while(s.j())
return r},
bq(a,b,c){var t=A.b0(b,c)
t.D(0,a)
return t},
mA(a,b){var t=A.o9(b)
t.D(0,a)
return t},
iv(a){var t,s
if(A.n8(a))return"{...}"
t=new A.bO("")
try{s={}
B.b.q($.aJ,a)
t.a+="{"
s.a=!0
a.V(0,new A.iw(s,t))
t.a+="}"}finally{if(0>=$.aJ.length)return A.h($.aJ,-1)
$.aJ.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
bh:function bh(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eB:function eB(a){this.a=a
this.c=this.b=null},
bT:function bT(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
i:function i(){},
W:function W(){},
iu:function iu(a){this.a=a},
iw:function iw(a,b){this.a=a
this.b=b},
dd:function dd(a,b){this.a=a
this.$ti=b},
de:function de(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
dK:function dK(){},
bJ:function bJ(){},
d4:function d4(){},
bt:function bt(){},
dD:function dD(){},
ci:function ci(){},
tW(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.pj(s)
r=A.dY(String(t),null)
throw A.v(r)}r=A.lO(q)
return r},
lO(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dc(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.lO(a[t])
return a},
o7(a,b,c){return new A.cH(a,b)},
tu(a){return a.aj()},
rZ(a,b){return new A.k4(a,[],A.uG())},
t_(a,b,c){var t,s=new A.bO(""),r=A.rZ(s,b)
r.aG(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dc:function dc(a,b){this.a=a
this.b=b
this.c=null},
k3:function k3(a){this.a=a},
eA:function eA(a){this.a=a},
dV:function dV(){},
dX:function dX(){},
cH:function cH(a,b){this.a=a
this.b=b},
e8:function e8(a,b){this.a=a
this.b=b},
ij:function ij(){},
il:function il(a){this.b=a},
ik:function ik(a){this.a=a},
k5:function k5(){},
k6:function k6(a,b){this.a=a
this.b=b},
k4:function k4(a,b,c){this.c=a
this.a=b
this.b=c},
jV:function jV(){},
kc:function kc(a){this.b=0
this.c=a},
aG(a,b){var t,s=b.length
for(;;){if(a>0){t=a-1
if(!(t<s))return A.h(b,t)
t=b[t]===0}else t=!1
if(!t)break;--a}return a},
mT(a,b,c,d){var t,s,r,q=new Uint16Array(d),p=c-b
for(t=a.length,s=0;s<p;++s){r=b+s
if(!(r>=0&&r<t))return A.h(a,r)
r=a[r]
if(!(s<d))return A.h(q,s)
q[s]=r}return q},
ew(a){var t
if(a===0)return $.b4()
if(a===1)return $.co()
if(a===2)return $.nf()
if(Math.abs(a)<4294967296)return A.ev(B.a.ao(a))
t=A.rV(a)
return t},
ev(a){var t,s,r,q,p=a<0
if(p){if(a===-9223372036854776e3){t=new Uint16Array(4)
t[3]=32768
s=A.aG(4,t)
return new A.af(s!==0,t,s)}a=-a}if(a<65536){t=new Uint16Array(1)
t[0]=a
s=A.aG(1,t)
return new A.af(s===0?!1:p,t,s)}if(a<=4294967295){t=new Uint16Array(2)
t[0]=a&65535
t[1]=B.a.a0(a,16)
s=A.aG(2,t)
return new A.af(s===0?!1:p,t,s)}s=B.a.t(B.a.ga1(a)-1,16)+1
t=new Uint16Array(s)
for(r=0;a!==0;r=q){q=r+1
if(!(r<s))return A.h(t,r)
t[r]=a&65535
a=B.a.t(a,65536)}s=A.aG(s,t)
return new A.af(s===0?!1:p,t,s)},
rV(a){var t,s,r,q,p,o,n,m
if(isNaN(a)||a==1/0||a==-1/0)throw A.v(A.cp("Value must be finite: "+a))
t=a<0
if(t)a=-a
a=Math.floor(a)
if(a===0)return $.b4()
s=$.pz()
for(r=s.$flags|0,q=0;q<8;++q){r&2&&A.K(s)
if(!(q<8))return A.h(s,q)
s[q]=0}r=J.pE(B.j.gcd(s))
r.$flags&2&&A.K(r,13)
r.setFloat64(0,a,!0)
p=(s[7]<<4>>>0)+(s[6]>>>4)-1075
o=new Uint16Array(4)
o[0]=(s[1]<<8>>>0)+s[0]
o[1]=(s[3]<<8>>>0)+s[2]
o[2]=(s[5]<<8>>>0)+s[4]
o[3]=s[6]&15|16
n=new A.af(!1,o,4)
if(p<0)m=n.ac(0,-p)
else m=p>0?n.Z(0,p):n
if(t)return m.a4(0)
return m},
mU(a,b,c,d){var t,s,r,q,p
if(b===0)return 0
if(c===0&&d===a)return b
for(t=b-1,s=a.length,r=d.$flags|0;t>=0;--t){q=t+c
if(!(t<s))return A.h(a,t)
p=a[t]
r&2&&A.K(d)
if(!(q>=0&&q<d.length))return A.h(d,q)
d[q]=p}for(t=c-1;t>=0;--t){r&2&&A.K(d)
if(!(t<d.length))return A.h(d,t)
d[t]=0}return b+c},
oH(a,b,c,d){var t,s,r,q,p,o,n,m=B.a.t(c,16),l=B.a.B(c,16),k=16-l,j=B.a.Z(1,k)-1
for(t=b-1,s=a.length,r=d.$flags|0,q=0;t>=0;--t){if(!(t<s))return A.h(a,t)
p=a[t]
o=t+m+1
n=B.a.ac(p,k)
r&2&&A.K(d)
if(!(o>=0&&o<d.length))return A.h(d,o)
d[o]=(n|q)>>>0
q=B.a.Z((p&j)>>>0,l)}r&2&&A.K(d)
if(!(m>=0&&m<d.length))return A.h(d,m)
d[m]=q},
oC(a,b,c,d){var t,s,r,q=B.a.t(c,16)
if(B.a.B(c,16)===0)return A.mU(a,b,q,d)
t=b+q+1
A.oH(a,b,c,d)
for(s=d.$flags|0,r=q;--r,r>=0;){s&2&&A.K(d)
if(!(r<d.length))return A.h(d,r)
d[r]=0}s=t-1
if(!(s>=0&&s<d.length))return A.h(d,s)
if(d[s]===0)t=s
return t},
rY(a,b,c,d){var t,s,r,q,p,o,n=B.a.t(c,16),m=B.a.B(c,16),l=16-m,k=B.a.Z(1,m)-1,j=a.length
if(!(n>=0&&n<j))return A.h(a,n)
t=B.a.ac(a[n],m)
s=b-n-1
for(r=d.$flags|0,q=0;q<s;++q){p=q+n+1
if(!(p<j))return A.h(a,p)
o=a[p]
p=B.a.Z((o&k)>>>0,l)
r&2&&A.K(d)
if(!(q<d.length))return A.h(d,q)
d[q]=(p|t)>>>0
t=B.a.ac(o,m)}r&2&&A.K(d)
if(!(s>=0&&s<d.length))return A.h(d,s)
d[s]=t},
jW(a,b,c,d){var t,s,r,q,p=b-d
if(p===0)for(t=b-1,s=a.length,r=c.length;t>=0;--t){if(!(t<s))return A.h(a,t)
q=a[t]
if(!(t<r))return A.h(c,t)
p=q-c[t]
if(p!==0)return p}return p},
rW(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.h(a,p)
o=a[p]
if(!(p<s))return A.h(c,p)
q+=o+c[p]
r&2&&A.K(e)
if(!(p<e.length))return A.h(e,p)
e[p]=q&65535
q=B.a.a0(q,16)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.h(a,p)
q+=a[p]
r&2&&A.K(e)
if(!(p<e.length))return A.h(e,p)
e[p]=q&65535
q=B.a.a0(q,16)}r&2&&A.K(e)
if(!(b>=0&&b<e.length))return A.h(e,b)
e[b]=q},
ex(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.h(a,p)
o=a[p]
if(!(p<s))return A.h(c,p)
q+=o-c[p]
r&2&&A.K(e)
if(!(p<e.length))return A.h(e,p)
e[p]=q&65535
q=0-(B.a.a0(q,16)&1)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.h(a,p)
q+=a[p]
r&2&&A.K(e)
if(!(p<e.length))return A.h(e,p)
e[p]=q&65535
q=0-(B.a.a0(q,16)&1)}},
oI(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l
if(a===0)return
for(t=b.length,s=d.length,r=d.$flags|0,q=0;--f,f>=0;e=m,c=p){p=c+1
if(!(c<t))return A.h(b,c)
o=b[c]
if(!(e>=0&&e<s))return A.h(d,e)
n=a*o+d[e]+q
m=e+1
r&2&&A.K(d)
d[e]=n&65535
q=B.a.t(n,65536)}for(;q!==0;e=m){if(!(e>=0&&e<s))return A.h(d,e)
l=d[e]+q
m=e+1
r&2&&A.K(d)
d[e]=l&65535
q=B.a.t(l,65536)}},
rX(a,b,c){var t,s,r,q=b.length
if(!(c>=0&&c<q))return A.h(b,c)
t=b[c]
if(t===a)return 65535
s=c-1
if(!(s>=0&&s<q))return A.h(b,s)
r=B.a.U((t<<16|b[s])>>>0,a)
if(r>65535)return 65535
return r},
u2(a){var t=new A.az(u.cV)
a.V(0,new A.lZ(t))
return t},
c_(a){var t=A.rn(a,null)
if(t!=null)return t
throw A.v(A.dY(a,null))},
aS(a,b,c,d){var t,s=c?J.mw(a,d):J.o4(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
cK(a,b,c){var t,s=A.c([],c.i("I<0>"))
for(t=J.a2(a);t.j();)B.b.q(s,c.a(t.gm()))
if(b)return s
s.$flags=1
return s},
a0(a,b){var t,s
if(Array.isArray(a))return A.c(a.slice(0),b.i("I<0>"))
t=A.c([],b.i("I<0>"))
for(s=J.a2(a);s.j();)B.b.q(t,s.gm())
return t},
rO(a){var t
A.bN(0,"start")
t=A.rP(a,0,null)
return t},
rP(a,b,c){var t=a.length
if(b>=t)return""
return A.ro(a,b,t)},
aL(a,b){return new A.bG(a,A.o6(a,!1,b,!1,!1,""))},
mK(a,b,c){var t=J.a2(b)
if(!t.j())return a
if(c.length===0){do a+=A.j(t.gm())
while(t.j())}else{a+=A.j(t.gm())
while(t.j())a=a+c+A.j(t.gm())}return a},
oc(a,b){return new A.ec(a,b.gcr(),b.gcv(),b.gcu())},
nI(a,b){var t="microsecond"
if(b<0||b>999)throw A.v(A.ae(b,0,999,t,null))
if(a<-864e13||a>864e13)throw A.v(A.ae(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.v(A.bk(b,t,"Time including microseconds is outside valid range"))
return a},
qr(a,b,c,d,e,f,g,h,i){var t=A.rp(a,b,c,d,e,f,g,h,i)
if(t==null)return null
return new A.b6(A.nI(t,h),h,i)},
x(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=$.pl().cm(a)
if(d!=null){t=new A.fr()
s=d.b
if(1>=s.length)return A.h(s,1)
r=s[1]
r.toString
q=A.c_(r)
if(2>=s.length)return A.h(s,2)
r=s[2]
r.toString
p=A.c_(r)
if(3>=s.length)return A.h(s,3)
r=s[3]
r.toString
o=A.c_(r)
if(4>=s.length)return A.h(s,4)
n=t.$1(s[4])
if(5>=s.length)return A.h(s,5)
m=t.$1(s[5])
if(6>=s.length)return A.h(s,6)
l=t.$1(s[6])
if(7>=s.length)return A.h(s,7)
k=new A.fs().$1(s[7])
j=B.a.t(k,1000)
r=s.length
if(8>=r)return A.h(s,8)
i=s[8]!=null
if(i){if(9>=r)return A.h(s,9)
h=s[9]
if(h!=null){g=h==="-"?-1:1
if(10>=r)return A.h(s,10)
r=s[10]
r.toString
f=A.c_(r)
if(11>=s.length)return A.h(s,11)
m-=g*(t.$1(s[11])+60*f)}}e=A.qr(q,p,o,n,m,l,j,k%1000,i)
if(e==null)throw A.v(A.dY("Time out of range",a))
return e}else throw A.v(A.dY("Invalid date format",a))},
nH(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
qs(a){var t=Math.abs(a),s=a<0?"-":"+"
if(t>=1e5)return s+t
return s+"0"+t},
fq(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
b7(a){if(a>=10)return""+a
return"0"+a},
nJ(a,b,c){return new A.bC(b+1000*c+864e8*a)},
bD(a){if(typeof a=="number"||A.n2(a)||a==null)return J.bj(a)
if(typeof a=="string")return JSON.stringify(a)
return A.oi(a)},
dQ(a){return new A.dP(a)},
cp(a){return new A.aZ(!1,null,null,a)},
bk(a,b,c){return new A.aZ(!0,a,b,c)},
pL(a,b,c){return a},
ol(a,b){return new A.cT(null,null,!0,a,b,"Value not in range")},
ae(a,b,c,d,e){return new A.cT(b,c,!0,a,d,"Invalid value")},
om(a,b,c,d){if(a<b||a>c)throw A.v(A.ae(a,b,c,d,null))
return a},
j3(a,b,c){if(0>a||a>c)throw A.v(A.ae(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.v(A.ae(b,a,c,"end",null))
return b}return c},
bN(a,b){if(a<0)throw A.v(A.ae(a,0,null,b,null))
return a},
ie(a,b,c,d){return new A.e0(b,!0,a,d,"Index out of range")},
aV(a){return new A.d5(a)},
oz(a){return new A.er(a)},
jD(a){return new A.cX(a)},
a5(a){return new A.dW(a)},
dY(a,b){return new A.fM(a,b)},
r2(a,b,c){var t,s
if(A.n8(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.c([],u.s)
B.b.q($.aJ,a)
try{A.tS(a,t)}finally{if(0>=$.aJ.length)return A.h($.aJ,-1)
$.aJ.pop()}s=A.mK(b,u.R.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
mv(a,b,c){var t,s
if(A.n8(a))return b+"..."+c
t=new A.bO(b)
B.b.q($.aJ,a)
try{s=t
s.a=A.mK(s.a,a,", ")}finally{if(0>=$.aJ.length)return A.h($.aJ,-1)
$.aJ.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
tS(a,b){var t,s,r,q,p,o,n,m=a.gn(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.j())return
t=A.j(m.gm())
B.b.q(b,t)
l+=t.length+2;++k}if(!m.j()){if(k<=5)return
if(0>=b.length)return A.h(b,-1)
s=b.pop()
if(0>=b.length)return A.h(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.j()){if(k<=4){B.b.q(b,A.j(q))
return}s=A.j(q)
if(0>=b.length)return A.h(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.j();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.h(b,-1)
l-=b.pop().length+2;--k}B.b.q(b,"...")
return}}r=A.j(q)
s=A.j(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.h(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.b.q(b,n)
B.b.q(b,r)
B.b.q(b,s)},
iS(a,b,c,d){var t
if(B.l===c){t=B.a.gK(a)
b=J.aY(b)
return A.jF(A.bf(A.bf($.eL(),t),b))}if(B.l===d){t=B.a.gK(a)
b=J.aY(b)
c=J.aY(c)
return A.jF(A.bf(A.bf(A.bf($.eL(),t),b),c))}t=B.a.gK(a)
b=J.aY(b)
c=J.aY(c)
d=J.aY(d)
d=A.jF(A.bf(A.bf(A.bf(A.bf($.eL(),t),b),c),d))
return d},
rh(a){var t,s,r=$.eL()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.F)(a),++s)r=A.bf(r,J.aY(a[s]))
return A.jF(r)},
af:function af(a,b,c){this.a=a
this.b=b
this.c=c},
jX:function jX(){},
jY:function jY(){},
lZ:function lZ(a){this.a=a},
iQ:function iQ(a,b){this.a=a
this.b=b},
b6:function b6(a,b,c){this.a=a
this.b=b
this.c=c},
fr:function fr(){},
fs:function fs(){},
bC:function bC(a){this.a=a},
k0:function k0(){},
Z:function Z(){},
dP:function dP(a){this.a=a},
d1:function d1(){},
aZ:function aZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cT:function cT(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
e0:function e0(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ec:function ec(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d5:function d5(a){this.a=a},
er:function er(a){this.a=a},
cX:function cX(a){this.a=a},
dW:function dW(a){this.a=a},
ed:function ed(){},
cW:function cW(){},
k1:function k1(a){this.a=a},
fM:function fM(a,b){this.a=a
this.b=b},
e2:function e2(){},
p:function p(){},
V:function V(a,b,c){this.a=a
this.b=b
this.$ti=c},
bL:function bL(){},
J:function J(){},
bO:function bO(a){this.a=a},
ck(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.L(t,u.P)},
pK(b3,b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="name",a7="parties",a8=A.f(b3.h(0,"today")),a9=A.U(a8,b4),b0=u.X,b1=A.c([],b0),b2=A.c([],b0)
for(b0=A.ck(b3.h(0,"items")),t=b0.$ti,b0=new A.l(b0,b0.gk(0),t.i("l<i.E>")),s=a8+"T00:00:00Z",r=u.N,q=u.z,p=u.t,t=t.i("i.E");b0.j();){o=b0.d
if(o==null)o=t.a(o)
n=A.r(o.h(0,"use_per_day"))
if(n==null)n=0
m=A.e(o.h(0,"in_store"))
l=A.r(o.h(0,"price_p"))
if(!J.o(o.h(0,"kind"),"feed")||n<=0)continue
k=A.nA(b4,m,A.r(o.h(0,"pack")),n)
j=k.a
if(j===0)continue
if(l==null)i=null
else{h=A.c([j,l],p)
g=A.c([1000],p)
i=A.C(A.m(h),A.m(g))}if(n>0)h=B.a.U(m>0?m:0,n)
else h=null
h.toString
f=B.f.A(A.x(s).F(864e8*h).E(),0,10)
B.b.q(b2,A.t(["item_id",o.h(0,"id"),"name",o.h(0,a6),"buy",j,"packs",k.b,"cost_p",i,"on",f],r,q))
if(i!=null){j=A.j(o.h(0,a6))+" \u0995\u09c7\u09a8\u09be"
o="Buy "+A.j(o.h(0,a6))
if($.a)o=j
B.b.q(b1,A.t(["on",f,"p",-i,"what",o],r,q))}}for(b0=A.mJ(b3,"loan"),t=b0.$ti,b0=new A.l(b0,b0.gk(0),t.i("l<i.E>")),s=u.P,o=u.g,t=t.i("i.E");b0.j();){j=b0.d
if(j==null)j=t.a(j)
if(!J.o(j.h(0,"open"),!0))continue
e=A.e(j.h(0,"paid_p"))+A.e(j.h(0,"interest_p"))
h=o.a(b3.h(0,a7))
h=J.L(h==null?B.h:h,s)
g=h.$ti
g=A.aC(new A.D(h,g.i("z(i.E)").a(new A.eO(j)),g.i("D<i.E>")),s)
d=g==null?null:J.H(g,a6)
j=o.a(j.h(0,"dues"))
j=A.a0(J.L(j==null?B.h:j,s),s)
B.b.L(j,new A.eP())
h=j.length
c=0
for(;c<j.length;j.length===h||(0,A.F)(j),++c){b=j[c]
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
B.b.q(b1,A.t(["on",g,"p",-a0,"what",a1],r,q))}}for(b0=A.ck(b3.h(0,"plans")),t=b0.$ti,b0=new A.l(b0,b0.gk(0),t.i("l<i.E>")),t=t.i("i.E");b0.j();){s=b0.d
if(s==null)s=t.a(s)
f=A.f(s.h(0,"place_on"))
i=A.r(s.h(0,"cost_p"))
if(i!=null){if(f===a9)o=0
else o=f<a9?-1:1
o=o>0}else o=!0
if(o)continue
if(f===a8)o=0
else o=f<a8?-1:1
o=o<0?a8:f
s=s.h(0,"title")
if(s==null)s=$.a?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09cd\u09af\u09be\u099a":"New batch"
B.b.q(b1,A.t(["on",o,"p",-i,"what",A.j(s)],r,q))}B.b.L(b1,new A.eQ())
a3=b3.h(0,"purses")
if(u.f.b(a3)){b0=a3.gar()
t=u.S
a4=A.nE(b0,A.E(b0).i("p.E"),t).G(0,0,new A.eR(),t)}else a4=0
b0=A.c([],u.e)
for(t=b1.length,c=0;c<b1.length;b1.length===t||(0,A.F)(b1),++c){a5=b1[c]
b0.push(new A.bx(A.f(a5.h(0,"on")),A.e(a5.h(0,"p"))))}b0=A.ns(a4,b0).a
t=b0[0]
s=b0[2]
o=b0[1]
b0=b0[3]
j=A.c([],p)
for(h=A.ck(b3.h(0,a7)),g=h.$ti,h=new A.l(h,h.gk(0),g.i("l<i.E>")),g=g.i("i.E");h.j();){a1=h.d
a1=A.r((a1==null?g.a(a1):a1).h(0,"we_owe_p"))
j.push(a1==null?0:a1)}h=u.S
j=B.b.G(j,0,new A.eS(),h)
p=A.c([],p)
for(g=A.ck(b3.h(0,a7)),a1=g.$ti,g=new A.l(g,g.gk(0),a1.i("l<i.E>")),a1=a1.i("i.E");g.j();){a2=g.d
a2=A.r((a2==null?a1.a(a2):a2).h(0,"owes_us_p"))
p.push(a2==null?0:a2)}return A.t(["days",b4,"cash_p",a4,"end_p",t,"low_p",s,"low_on",o,"short_on",b0,"moves",b1,"needs",b2,"we_owe_p",j,"owes_us_p",B.b.G(p,0,new A.eT(),h)],r,q)},
ri(a,b,c){var t,s="state"
switch(c){case"milking":t=J.o(b.h(0,s),"milking")
break
case"dry":t=J.o(b.h(0,s),"dry")
break
case"calf":t=J.o(b.h(0,s),"calf")
break
case"bull":t=J.o(b.h(0,s),"bull")&&b.h(0,"lot")==null
break
case"fattening":t=b.h(0,"lot")!=null
break
default:t=J.o(b.h(0,"sex"),"f")&&b.h(0,"calved_on")==null&&B.ho.v(0,b.h(0,s))
break}return t},
rj(a,b){var t,s,r,q=A.c([],u.X)
for(t=A.ck(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(A.ri(a,r,A.f(b.h(0,"for"))))q.push(new A.iV(r,a,b).$0())}return q},
qt(a,b){var t,s,r,q,p,o,n,m,l,k,j="on",i=u.e,h=A.c([],i)
for(t=A.ck(a.h(0,"lines")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
h.push(new A.bx(A.f(r.h(0,j)),A.e(r.h(0,"p"))))}B.b.L(h,new A.ft())
q=A.U(B.b.gH(h).a,-3)
p=A.U(B.b.ga9(h).a,3)
t=A.c([],i)
for(s=b.$ti,r=new A.l(b,b.gk(0),s.i("l<i.E>")),s=s.i("i.E");r.j();){o=r.d
if(o==null)o=s.a(o)
n=!1
if(J.o(o.h(0,"account"),"payable")){m=A.f(o.h(0,j))
if(m===q)m=0
else m=m<q?-1:1
if(m>=0){n=A.f(o.h(0,j))
if(n===p)n=0
else n=n<p?-1:1
n=n<=0}}if(n)t.push(new A.bx(A.f(o.h(0,j)),-A.e(o.h(0,"p"))))}s=A.ny(t,h,3).a
r=s[3].length
o=A.c([],i)
for(n=s[1],m=n.length,l=0;l<n.length;n.length===m||(0,A.F)(n),++l){k=n[l]
if(!(k>=0&&k<t.length))return A.h(t,k)
o.push(t[k])}i=A.c([],i)
for(t=s[2],n=t.length,l=0;l<t.length;t.length===n||(0,A.F)(t),++l){k=t[l]
if(!(k>=0&&k<h.length))return A.h(h,k)
i.push(h[k])}return new A.dv([s[0],o,i,r])},
eO:function eO(a){this.a=a},
eP:function eP(){},
eQ:function eQ(){},
eR:function eR(){},
eS:function eS(){},
eT:function eT(){},
iV:function iV(a,b,c){this.a=a
this.b=b
this.c=c},
iU:function iU(){},
ft:function ft(){},
bz(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.L(t,u.P)},
r8(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="weight_g",a1="on",a2=864e8,a3=u.P,a4=a3.a(a9.h(0,"figures")),a5=A.f(a8.h(0,"today")),a6=A.bz(a9.h(0,"days")),a7=A.c([],u.X)
for(t=a6.$ti,s=new A.l(a6,a6.gk(0),t.i("l<i.E>")),r=t.i("i.E");s.j();){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,a0)!=null)a7.push(q)}p=A.cB(a7,a3)
a3=a7.length
o=a3>1?a7[a3-2]:a
a3=p==null
n=a
if(!a3&&o!=null){a7=A.f(o.h(0,a1))
m=B.a.t(A.x(A.f(p.h(0,a1))+"T00:00:00Z").M(A.x(a7+"T00:00:00Z")).a,a2)
l=A.e(p.h(0,a0))-A.e(o.h(0,a0))
if(m>0&&l>0){a7=u.t
s=A.c([l],a7)
a7=A.c([m],a7)
n=A.C(A.m(s),A.m(a7))}}if(a3)k=0
else{a7=A.f(p.h(0,a1))
k=B.a.t(A.x(a5+"T00:00:00Z").M(A.x(a7+"T00:00:00Z")).a,a2)}a7=t.i("z(i.E)")
t=t.i("D<i.E>")
j=A.a0(new A.D(a6,a7.a(new A.im(a5)),t),t.i("p.E"))
s=j.length
s=s>3?s-3:0
i=A.ep(j,s,a,A.a1(j).c).ap(0)
s=new A.ir()
h=A.nm(a9,a5)
g=A.e(a4.h(0,"left"))
f=B.b.G(i,0,new A.io(h,g),u.S)
e=new A.D(a6,a7.a(new A.ip(a5)),t)
d=new A.D(e,t.i("z(p.E)").a(new A.iq()),t.i("D<p.E>")).gk(0)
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
return A.t(["birds",g,"avg_g",a7,"weighed_on",a3,"gain_g",n,"feed_g",t,"feed_price_p",r,"death_100k",s,"other_p",0],u.N,u.z)},
ra(b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="no_loss_price_p",a7=A.r(b5.h(0,"birds")),a8=A.r(b5.h(0,"avg_g")),a9=A.r(b5.h(0,"gain_g")),b0=A.r(b5.h(0,"feed_g")),b1=A.r(b5.h(0,"feed_price_p")),b2=A.r(b5.h(0,"price_p"))
if(a7==null||a7<1||a8==null||a9==null||b0==null||b1==null||b2==null)return null
t=A.r(b5.h(0,"death_100k"))
if(t==null)t=0
s=A.r(b5.h(0,"step_p"))
if(s==null)s=0
r=A.f(b3.h(0,"today"))
q=A.c([],u.X)
p=A.r7(b3,b4,r)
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
a5=A.nx(a8+a9*a0,f,t,b0,b1,a9,a1,a2,a5).b
e+=a5
a2=A.c([f,h],g)
a1=A.c([1e5],g)
f=A.C(A.m(a2),A.m(a1))
if(e>c){c=e
d=a}a0=!1
if(j)if(a>=p)a0=n==null||e>b
if(a0){b=e
n=a}a0=B.f.A(A.x(i).F(864e8*a).E(),0,10)
a1=a4?0:a3
a2=!j||a<p
B.b.q(q,A.t(["day",a,"on",a0,"gain_p",a5,"sum_p",e,"avg_g",a8+a9*a,"price_p",a1,"held",a2],m,l))}j=A.c([a7*a8,b2],g)
g=A.c([1000],g)
g=A.C(A.m(j),A.m(g))
j=u.P
if(A.ac(j.a(b4.h(0,"figures")).h(0,a6))){j=B.a.u(b2,A.e(j.a(b4.h(0,"figures")).h(0,a6)))+1
if(!(j>=0&&j<3))return A.h(B.o,j)
j=B.o[j]}else j=null
return A.t(["rows",q,"best",d,"best_p",c,"held",!o,"unknown",k,"free_in",p,"best_free",n,"value_p",g,"verdict",j],m,l)},
r7(a,b,c){var t,s,r,q,p,o,n,m,l,k
for(t=A.o1(A.bz(a.h(0,"holds")),null,A.f(b.h(0,"id")),c,"meat"),s=t.length,r=c+"T00:00:00Z",q=0,p=0;p<t.length;t.length===s||(0,A.F)(t),++p){o=t[p]
n=A.f(o.h(0,"last_dose_on"))
m=A.dS(A.r(o.h(0,"meat_days")),n).a
if(m==null)return null
n=A.x(m+"T00:00:00Z")
l=A.x(r)
k=B.a.t(n.b-l.b+1000*(n.a-l.a),864e8)
if(k>q)q=k}return q},
r9(a){var t,s,r,q,p,o,n
if(a.h(0,"unknown")===!0)return $.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987\u0964 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"How long the medicine holds the sale is not known. Ask the vet first and write it down."
t=A.r(a.h(0,"best_free"))
if(t==null)return $.a?"\u0986\u0997\u09be\u09ae\u09c0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7 \u09a8\u09be, \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u099a\u09b2\u099b\u09c7\u0964":"No sale within 7 days, a withdrawal period is running."
if(t===0)return $.a?"\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, \u09b0\u09be\u0996\u09b2\u09c7 \u09b2\u09be\u09ad \u09ac\u09be\u09a1\u09bc\u09c7 \u09a8\u09be\u0964 \u0986\u099c \u09ac\u09c7\u099a\u09be \u09ad\u09be\u09b2\u09cb\u0964":"By this sum, keeping them brings nothing more."
s=u.j.a(a.h(0,"rows"))
r=t-1
if(!(r>=0&&r<s.length))return A.h(s,r)
q=A.e(J.H(A.a1(s).i("ay<1,n<d,@>>").y[1].a(s[r]),"sum_p"))
s=u.t
if(q>0){r=A.ab(t)
p=A.c([q],s)
o=A.c([1e4],s)
o="\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, "+r+" \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.X(A.C(A.m(p),A.m(o))*1e4,!0)+" \u09ac\u09c7\u09b6\u09bf \u09a5\u09be\u0995\u09c7\u0964"
p=A.ab(t)
r=A.c([q],s)
s=A.c([1e4],s)
s="By this sum, "+p+" more leave about "+A.X(A.C(A.m(r),A.m(s))*1e4,!0)+" more."
if($.a)s=o}else{r=A.ab(t)
p=-q
o=A.c([p],s)
n=A.c([1e4],s)
n="\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7\u09c7 "+r+" \u09aa\u09b0 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7, \u09a4\u09be\u09a4\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.X(A.C(A.m(o),A.m(n))*1e4,!0)+" \u0995\u09ae \u09a5\u09be\u0995\u09c7\u0964"
o=A.ab(t)
p=A.c([p],s)
s=A.c([1e4],s)
s="They may be sold in "+o+", and that leaves about "+A.X(A.C(A.m(p),A.m(s))*1e4,!0)+" less."
if($.a)s=n}return s},
nm(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=u.P,h=A.P(j,i)
for(t=A.bz(a.h(0,"days")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
h.l(0,A.f(r.h(0,"on")),r)}q=A.f(a.h(0,"placed_on"))
p=A.P(j,u.S)
o=A.e(i.a(a.h(0,"figures")).h(0,"left"))
for(j=b+"T00:00:00Z",n=0;n<=60;++n){m=B.f.A(A.x(j).F(864e8*-n).E(),0,10)
if(m===q)i=0
else i=m<q?-1:1
if(i<0)break
p.l(0,m,o)
l=h.h(0,m)
if(l==null)continue
i=new A.f3(l)
t=i.$1("dead")
s=i.$1("culled")
if(typeof t!=="number")return t.aa()
if(typeof s!=="number")return A.ar(s)
r=i.$1("sold")
if(typeof r!=="number")return A.ar(r)
k=i.$1("moved")
if(typeof k!=="number")return A.ar(k)
i=i.$1("came")
if(typeof i!=="number")return A.ar(i)
o+=t+s+r+k-i}return p},
pR(a,b){var t=A.bz(a.h(0,"past")),s=t.$ti
return A.aC(new A.D(t,s.i("z(i.E)").a(new A.eZ(b)),s.i("D<i.E>")),u.P)},
dR(a){var t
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
nn(a){var t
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
pU(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=A.U(A.f(a8.h(0,"today")),-a9+1),a3=u.N,a4=u.S,a5=A.P(a3,a4),a6=u.X,a7=A.c([],a6)
for(t=A.bz(a8.h(0,"batches")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),r=u.z,q=u.P,p=u.f,o=u.g,s=s.i("i.E"),n=0;t.j();){m=t.d
if(m==null)m=s.a(m)
if(b0!=null&&!J.o(m.h(0,"id"),b0))continue
l=A.P(a3,a4)
k=A.c([],a6)
j=o.a(m.h(0,"days"))
j=J.L(j==null?B.h:j,q)
i=j.$ti
j=new A.l(j,j.gk(0),i.i("l<i.E>"))
i=i.i("i.E")
h=0
while(j.j()){g=j.d
if(g==null)g=i.a(g)
f=A.r(g.h(0,"dead"))
if(f==null)f=0
if(f!==0){e=A.f(g.h(0,"on"))
if(e===a2)e=0
else e=e<a2?-1:1
e=e<0}else e=!0
if(e)continue
e=A.P(a3,a4)
d=(p.b(g.h(0,"signs"))?p.a(g.h(0,"signs")):B.i).gP()
d=d.gn(d)
while(d.j()){c=d.gm()
e.l(0,A.f(c.a),A.e(c.b))}b=f-new A.a9(e,e.$ti.i("a9<2>")).G(0,0,new A.f_(),a4)
if(b>0){d=e.h(0,"unknown")
e.l(0,"unknown",(d==null?0:d)+b)}e.V(0,new A.f0(l))
B.b.q(k,A.t(["on",g.h(0,"on"),"dead",f,"signs",e],a3,r))
h+=f}if(h===0)continue
l.V(0,new A.f1(a5))
n+=h
B.b.q(a7,A.t(["batch_id",m.h(0,"id"),"dead",h,"signs",l,"days",k],a3,r))}a4=a5.$ti.i("a_<1,2>")
a=A.a0(new A.a_(a5,a4),a4.i("p.E"))
B.b.L(a,new A.f2())
a4=A.c([],u.d)
for(a6=a.length,t=u.Q,s=n>0,q=u.t,a0=0;a0<a.length;a.length===a6||(0,A.F)(a),++a0){a1=a[a0]
p=a1.b
if(s){o=A.c([p,1000],q)
m=A.c([n],q)
m=A.C(A.m(o),A.m(m))
o=m}else o=null
a4.push(A.t(["sign",a1.a,"n",p,"x10",o],a3,t))}return A.t(["dead",n,"signs",a4,"sheds",a7],a3,r)},
pS(a){var t
switch(a){case"huddled":t=B.ea
break
case"far":t=B.cD
break
case"side":t=B.cO
break
default:t=B.c5
break}return t},
nl(a){var t
switch(a){case"huddled":t=$.a?"\u0997\u09be\u09a6\u09be\u0997\u09be\u09a6\u09bf \u0995\u09b0\u09c7 \u0986\u099b\u09c7":"Huddled together"
break
case"far":t=$.a?"\u09a4\u09be\u09aa \u09a5\u09c7\u0995\u09c7 \u09a6\u09c2\u09b0\u09c7 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Far from the heat"
break
case"side":t=$.a?"\u098f\u0995 \u09aa\u09be\u09b6\u09c7 \u099c\u09a1\u09bc\u09cb":"All on one side"
break
default:t=$.a?"\u09b8\u09ae\u09be\u09a8 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Spread evenly"
break}return t},
pT(a){var t
switch(a){case"huddled":t=$.a?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be \u09b2\u09be\u0997\u099b\u09c7\u0964 \u09a4\u09be\u09aa \u09ac\u09be\u09a1\u09bc\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a8\u09be\u09ae\u09be\u09a8\u0964":"They are cold. More heat, or the brooder lower."
break
case"far":t=$.a?"\u09ac\u09c7\u09b6\u09bf \u0997\u09b0\u09ae\u0964 \u09a4\u09be\u09aa \u0995\u09ae\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a4\u09c1\u09b2\u09c1\u09a8\u0964":"Too warm. Less heat, or the brooder higher."
break
case"side":t=$.a?"\u098f\u0995 \u09a6\u09bf\u0995 \u09a5\u09c7\u0995\u09c7 \u09ac\u09be\u09a4\u09be\u09b8 \u0986\u09b8\u099b\u09c7, \u09ac\u09be \u0986\u09b2\u09cb \u09b8\u09ae\u09be\u09a8 \u09a8\u09af\u09bc\u0964 \u09aa\u09b0\u09cd\u09a6\u09be \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"A draught, or uneven light. See to the curtains."
break
default:t=$.a?"\u09a4\u09be\u09aa \u09a0\u09bf\u0995 \u0986\u099b\u09c7\u0964":"The warmth is right."
break}return t},
ry(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=u.P,c=d.a(a3.h(0,"figures")),b=A.e(c.h(0,"placed")),a=A.bz(a2.h(0,"past")),a0=a.$ti,a1=a0.i("D<i.E>")
a1=A.ot(new A.D(a,a0.i("z(i.E)").a(new A.j9(a3)),a1),5,a1.i("p.E"))
t=A.a0(a1,A.E(a1).i("p.E"))
s=new A.jd()
a=u.X
r=A.c([],a)
for(a0=u.N,a1=u.z,q=u.S,p=u.t,o=0;o<6;++o){n=B.ca[o]
m=n.a
l=n.b
k=s.$2(c,m)
if(k==null)continue
n=A.c([],p)
for(j=t.length,i=0;i<t.length;t.length===j||(0,A.F)(t),++i){h=s.$2(d.a(t[i].h(0,"figures")),m)
if(h!=null)n.push(h)}if(n.length===0)g=null
else{j=A.c([B.b.G(n,0,new A.ja(),q)],p)
n=A.c([n.length],p)
g=A.C(A.m(j),A.m(n))}B.b.q(r,A.t(["key",m,"value",k,"before",g,"better",g==null||l==null||g===k?null:k<g===l],a0,a1))}d=u.f
d=(d.b(c.h(0,"costs_p"))?d.a(c.h(0,"costs_p")):B.i).gP().af(0,new A.jb())
f=A.a0(d,d.$ti.i("p.E"))
B.b.L(f,new A.jc())
d=t.length
a=A.c([],a)
for(q=f.length,o=0;o<f.length;f.length===q||(0,A.F)(f),++o){e=f[o]
n=A.e(e.b)
j=A.e(c.h(0,"cost_p"))
if(j>0){h=A.c([n,1000],p)
j=A.c([j],p)
j=A.C(A.m(h),A.m(j))}else j=null
a.push(A.t(["kind",e.a,"p",n,"x10",j],a0,a1))}return A.t(["lines",r,"earlier",d,"costs",a,"next",A.rx(a3,r,b)],a0,a1)},
on(a){var t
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
je(a,b){var t,s,r=null
A:{if("profit_each_p"===a||"cost_per_kg_p"===a){t=A.X(b,!1)
break A}if("fcr_x100"===a){t=A.a6(b,2,r)
s=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
s=t+" "+s
t=s
break A}if("death_x10"===a){t=A.a6(b,1,r)+"%"
break A}if("age_days"===a){t=A.ab(b)
break A}if("gain_x10"===a){t=A.a6(b,1,r)
s=$.a?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
s=t+" "+s
t=s
break A}t=A.y(A.A(b),r)
break A}return t},
rx(a,b,c){var t,s,r="fcr_x100",q=u.P.a(a.h(0,"figures")),p=A.c([],u.s),o=new A.j7(b),n=u.f
n=(n.b(q.h(0,"signs"))?n.a(q.h(0,"signs")):B.i).gP().af(0,new A.j5())
t=A.a0(n,n.$ti.i("p.E"))
B.b.L(t,new A.j6())
if(o.$1("death_x10")){if(t.length===0)n=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf, \u0986\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987\u0964 \u09aa\u09b0\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a\u09c7 \u0995\u09c0 \u09a6\u09c7\u0996\u09c7 \u09ae\u09b0\u099b\u09c7 \u09a4\u09be \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"More died than before, and no signs were written. Write them in the next batch."
else{n="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf\u0964 \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.dR(A.j(B.b.gH(t).a))+" ("+A.y(A.A(A.e(B.b.gH(t).b)),null)+"\u099f\u09bf)\u0964"
s="More died than before. Seen most: "+A.dR(A.j(B.b.gH(t).a)).toLowerCase()+" ("+A.j(B.b.gH(t).b)+")."
n=$.a?n:s}B.b.q(p,n)}if(o.$1(r))B.b.q(p,$.a?"\u09e7 \u0995\u09c7\u099c\u09bf \u0993\u099c\u09a8\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0997\u09c7\u099b\u09c7\u0964 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09be\u09a4\u09cd\u09b0\u09c7\u09b0 \u0989\u099a\u09cd\u099a\u09a4\u09be, \u0985\u09aa\u099a\u09af\u09bc \u0986\u09b0 \u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram took more feed. Look at the height of the feeders, at waste, and weigh more often.")
if(o.$1("cost_per_kg_p")&&!o.$1(r))B.b.q(p,$.a?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7, \u0995\u09bf\u09a8\u09cd\u09a4\u09c1 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09b0\u09bf\u09ae\u09be\u09a3 \u09ac\u09be\u09a1\u09bc\u09c7\u09a8\u09bf\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be, \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0986\u09b0 \u0985\u09a8\u09cd\u09af \u0996\u09b0\u099a \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram cost more, though not for more feed. Compare the price of chicks, of feed and the other costs.")
o=A.r(q.h(0,"missing_days"))
if((o==null?0:o)>0)B.b.q(p,$.a?"\u0995\u09bf\u099b\u09c1 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09a8\u09bf, \u09a4\u09be\u0987 \u09ab\u09b2 \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995\u0964":"Some days were not written, so the figures are estimates.")
return p},
qp(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h=u.N,g=A.P(h,u.D)
for(t=A.bz(a.h(0,"past")),s=t.$ti,r=s.i("z(i.E)").a(new A.ff(c)),t=t.gn(t),s=new A.aF(t,r,s.i("aF<i.E>")),r=b==="hatchery",q=u.P,p=u.X;s.j();){o=t.gm()
n=r?A.B(o.h(0,"hatchery_id")):A.qo(a,o)
if(n!=null){m=g.h(0,n)
if(m==null){m=A.c([],p)
g.l(0,n,m)}J.eM(m,q.a(o.h(0,"figures")))}}l=new A.fn(b,a)
k=new A.fl()
t=A.c([],p)
for(s=new A.a_(g,g.$ti.i("a_<1,2>")).gn(0),r=u.z;s.j();){j=s.d
q=l.$1(j.a)
if(q==null)q=$.a?"\u09a8\u09be\u09ae \u09a8\u09c7\u0987":"No name"
p=j.b
o=J.O(p)
t.push(A.t(["name",q,"batches",o.gk(p),"enough",o.gk(p)>=3,"fcr_x100",k.$2(p,new A.fg()),"death_x10",k.$2(p,new A.fh()),"profit_each_p",k.$2(p,new A.fi())],h,r))}s=u.dq
i=A.a0(new A.D(t,u.h1.a(new A.fj()),s),s.i("p.E"))
B.b.L(t,new A.fk(new A.fp()))
return A.t(["rows",t,"enough",i.length>=2,"least",3],h,r)},
qo(a,b){var t,s,r,q,p,o,n,m=u.P,l=m.a(b.h(0,"figures")).h(0,"feeds"),k=A.P(u.N,u.S)
if(!u.f.b(l))return null
for(t=l.gP(),t=t.gn(t),s=u.g;t.j();){r=t.gm()
q=s.a(a.h(0,"items"))
q=J.L(q==null?B.h:q,m)
p=q.$ti
o=A.aC(new A.D(q,p.i("z(i.E)").a(new A.fd(r)),p.i("D<i.E>")),m)
if(o==null)continue
q=o.h(0,"maker")
n=A.f(q==null?o.h(0,"name"):q)
q=k.h(0,n)
if(q==null)q=0
k.l(0,n,q+A.e(r.b))}return k.a===0?null:new A.a_(k,k.$ti.i("a_<1,2>")).an(0,new A.fe()).a},
pQ(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.bz(a.h(0,"past")),k=l.$ti,j=k.i("D<i.E>")
j=A.ot(new A.D(l,k.i("z(i.E)").a(new A.eU(d)),j),5,j.i("p.E"))
k=A.E(j)
k=A.mB(j,k.i("n<d,@>(p.E)").a(new A.eV()),k.i("p.E"),u.P)
t=A.a0(k,A.E(k).i("p.E"))
s=new A.eX()
if(c==null){l=A.a1(t)
r=s.$1(new A.aT(t,l.i("b(1)").a(new A.eW()),l.i("aT<1,b>")))}else r=c
l=u.t
k=A.c([],l)
for(j=t.length,q=0;q<t.length;t.length===j||(0,A.F)(t),++q){p=t[q]
if(A.ac(p.h(0,"cost_p"))&&A.e(p.h(0,"placed"))>0){o=A.c([A.e(p.h(0,"cost_p"))],l)
n=A.c([A.e(p.h(0,"placed"))],l)
k.push(A.C(A.m(o),A.m(n)))}}m=s.$1(k)
l=t.length
k=r==null
j=k?null:A.U(e,-r)
k=!k&&B.f.u(A.U(e,-r),A.f(a.h(0,"today")))<0
return A.t(["days",r,"batches",l,"place_on",j,"late",k,"each_p",m,"cost_p",m==null?null:m*b],u.N,u.z)},
pP(a){var t,s,r,q,p,o,n,m,l=B.a.t(B.a.t(A.x(a+"T00:00:00Z").M(A.x("0622-07-19T00:00:00Z")).a,864e8)*1e4,3543671),k=u.X,j=A.c([],k)
for(t=l+3,s=u.N,r=u.z,q=l;q<=t;++q)for(p=0;p<3;++p){o=B.ei[p]
j.push(A.t(["what",o.a,"on",A.nz(o.c,o.b,q)],s,r))}n=A.U(a,540)
k=A.c([],k)
for(t=j.length,p=0;p<j.length;j.length===t||(0,A.F)(j),++p){m=j[p]
o=A.f(m.h(0,"on"))
if(o===a)o=0
else o=o<a?-1:1
if(o>0){o=A.f(m.h(0,"on"))
if(o===n)o=0
else o=o<n?-1:1
o=o<=0}else o=!1
if(o){o=A.b0(s,r)
o.D(0,m)
o.l(0,"name",A.pO(A.f(m.h(0,"what"))))
k.push(o)}}return k},
pO(a){var t
switch(a){case"ramadan":t=$.a?"\u09b0\u09ae\u099c\u09be\u09a8 \u09b6\u09c1\u09b0\u09c1":"Ramadan begins"
break
case"fitr":t=$.a?"\u0988\u09a6\u09c1\u09b2 \u09ab\u09bf\u09a4\u09b0":"Eid al-Fitr"
break
default:t=$.a?"\u0988\u09a6\u09c1\u09b2 \u0986\u099c\u09b9\u09be":"Eid al-Adha"
break}return t},
im:function im(a){this.a=a},
ir:function ir(){},
is:function is(a){this.a=a},
io:function io(a,b){this.a=a
this.b=b},
ip:function ip(a){this.a=a},
iq:function iq(){},
f3:function f3(a){this.a=a},
eZ:function eZ(a){this.a=a},
f_:function f_(){},
f0:function f0(a){this.a=a},
f1:function f1(a){this.a=a},
f2:function f2(){},
j9:function j9(a){this.a=a},
jd:function jd(){},
ja:function ja(){},
jb:function jb(){},
jc:function jc(){},
j7:function j7(a){this.a=a},
j8:function j8(a){this.a=a},
j5:function j5(){},
j6:function j6(){},
ff:function ff(a){this.a=a},
fn:function fn(a,b){this.a=a
this.b=b},
fo:function fo(a){this.a=a},
fl:function fl(){},
fm:function fm(){},
fg:function fg(){},
fh:function fh(){},
fi:function fi(){},
fj:function fj(){},
fp:function fp(){},
fk:function fk(a){this.a=a},
fd:function fd(a){this.a=a},
fe:function fe(){},
eU:function eU(a){this.a=a},
eV:function eV(){},
eX:function eX(){},
eY:function eY(){},
eW:function eW(){},
m(a){return B.b.G(a,$.co(),new A.f4(),u.dG)},
C(a,b){var t=a.gb8(0),s=b.gb8(0),r=a.a?a.a4(0):a,q=b.a?b.a4(0):b,p=$.nf()
return t*s*r.ab(0,p).aa(0,q).U(0,q.ab(0,p)).ao(0)},
aP(a){return J.mg(a,0,new A.f5(),u.S)},
q0(a,b,c,d,e){return A.e(d)-A.e(b)-A.e(a)-A.e(e)-A.e(c)},
qa(a,b){return A.e(b)*A.e(a)},
q7(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.c([a,100],t)
t=A.c([b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
nw(a,b,c,d){var t,s
A.e(c)
A.e(d)
A.e(a)
A.e(b)
if(c>0&&a>0&&b>0){t=u.t
s=A.c([10,d,d],t)
t=A.c([c,a,b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
q2(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.c([a,1000],t)
t=A.c([b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
qd(a,b){var t=B.a.u(A.e(b),A.e(a))+1
if(!(t>=0&&t<3))return A.h(B.o,t)
return B.o[t]},
nx(a,b,c,d,e,f,g,h,i){var t,s
A.e(b)
A.e(a)
A.e(f)
A.e(d)
A.e(e)
A.e(g)
A.e(c)
A.e(h)
t=u.t
s=A.C(A.m(A.c([b,1e5-c,a+f,A.e(i)],t)).a5(0,A.m(A.c([b,1e5,a,h],t))).a5(0,A.m(A.c([b,1e5,d,e],t))).a5(0,A.m(A.c([g,1e8],t))),A.ew(1e8))
return new A.di(s>0?"keep":"sell",s)},
q_(a,b,c,d,e){var t,s,r,q,p,o=A.a1(e),n=o.i("b(1)")
o=o.i("aT<1,b>")
t=A.aP(new A.aT(e,n.a(new A.f7()),o))
s=A.aP(new A.aT(e,n.a(new A.f8()),o))
o=A.aP(new A.aT(e,n.a(new A.f9()),o))
n=t>0
if(n){r=u.t
q=A.c([c,100],r)
r=A.c([t],r)
r=A.C(A.m(q),A.m(r))}else r=null
q=A.nw(a,c,d,t)
if(n){n=u.t
p=A.c([b,1000],n)
n=A.c([t],n)
n=A.C(A.m(p),A.m(n))}else n=null
return new A.dC([o,n,q,r,s,s-b,t])},
q9(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.c([a,1000],t)
t=A.c([b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
q8(a,b,c,d){var t,s
A.e(d)
A.e(b)
A.e(c)
A.e(a)
if(a>0){t=u.t
s=A.c([d,b,c],t)
t=A.c([1000,a],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
mh(a,b,c,d){var t,s
A.e(a)
A.e(b)
A.e(c)
A.e(d)
if(a>0){t=u.t
s=A.c([b+c+d],t)
t=A.c([a],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
nD(a,b,c,d){var t,s
A.e(a)
A.e(c)
A.e(d)
A.e(b)
t=a>c?a-c:0
s=u.t
t=A.c([t,b,12],s)
s=A.c([d,365],s)
return A.C(A.m(t),A.m(s))},
qb(a,b){var t,s
A.e(a)
A.e(b)
if(b>0){t=u.t
s=A.c([a,1000],t)
t=A.c([b],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
nv(a,b,c,d){A.e(b)
A.e(d)
A.e(a)
A.e(c)
if(d<=c)return 0
return b>d?B.a.U((d-c)*a+b-d-1,b-d):null},
q6(a,b,c,d){var t,s
A.e(b)
A.e(a)
A.e(d)
t=u.t
s=A.c([A.e(c)-a,d],t)
t=A.c([10],t)
return b+A.C(A.m(s),A.m(t))},
q1(a,b,c,d){var t,s
A.f(d)
A.e(a)
A.e(c)
A.e(b)
t=A.U(d,a)
s=A.U(d,c-b)
return new A.dr(A.U(d,c),s,t)},
nB(a,b,c,d){var t
A.f(a)
A.B(c)
A.f(d)
A.e(b)
t=B.a.t(A.x((c==null?d:c)+"T00:00:00Z").M(A.x(a+"T00:00:00Z")).a,864e8)
return new A.dl(t>b?t-b:0,t)},
mi(a,b,c){var t
A.f(c)
A.e(a)
t=B.a.t(A.x(A.f(b)+"T00:00:00Z").M(A.x(c+"T00:00:00Z")).a,864e8)
return A.U(c,(t<=0?1:B.a.U(t+a-1,a))*a)},
qe(a,b){var t,s
A.f(b)
t=A.e(a)+720
s=A.U(b,B.a.t(t,1440))
return new A.dm(B.a.B(t,1440),s)},
qg(a,b){var t,s
A.e(a)
t=u.t
s=A.c([a,a,A.e(b),45359237],t)
t=A.c([491611920],t)
return A.C(A.m(s),A.m(t))},
nu(a,b,c){var t,s
A.e(b)
A.e(c)
A.e(a)
if(a>0){t=u.t
s=A.c([c-b],t)
t=A.c([a],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
nz(a,b,c){A.e(c)
A.e(b)
A.e(a)
return A.U("1970-01-01",B.a.t(11*c+3,30)+354*c+30*b-B.a.t(b-1,2)+a+1948055-2440588)},
q4(a,b){var t
A.e(b)
A.e(a)
if(a>0)t=B.a.U(b>0?b:0,a)
else t=null
return t},
pZ(a,b){var t=u.t,s=A.c([A.e(b),A.e(a)],t)
t=A.c([1000],t)
return A.C(A.m(s),A.m(t))},
nt(a,b,c){var t,s,r,q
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
return new A.ds(t,r,s)},
qf(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.aP(b)
if(e<=0||B.b.Y(b,new A.fa()))return null
t=a<0?-1:1
s=Math.abs(a)
r=A.ew(s)
q=A.ew(e)
p=u.t
o=A.c([],p)
n=A.c([],p)
for(m=b.length,l=q.c===0,k=q.a,j=0;j<b.length;b.length===m||(0,A.F)(b),++j){i=r.ab(0,A.ew(b[j]))
if(l)A.a4(B.r)
B.b.q(o,i.aN(q).ao(0))
h=i.bq(q)
if(h.a)h=k?h.a5(0,q):h.aa(0,q)
B.b.q(n,h.ao(0))}m=A.c([],p)
for(g=0;g<b.length;++g)m.push(g)
B.b.L(m,new A.fb(n))
f=s-A.aP(o)
for(g=0;g<f;++g){if(!(g<m.length))return A.h(m,g)
s=m[g]
if(!(s<o.length))return A.h(o,s)
B.b.l(o,s,o[s]+1)}s=A.c([],p)
for(p=o.length,j=0;j<o.length;o.length===p||(0,A.F)(o),++j)s.push(o[j]*t)
return s},
pY(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.t,d=A.c([],e)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.F)(a),++s){r=a[s].b
if(r<0)d.push(r)}q=-A.aP(d)
p=A.c([0,0,0,0],e)
d=A.c([],u.e)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.F)(a),++s){o=a[s]
if(o.b>0)d.push(o)}B.b.L(d,new A.f6())
for(t=d.length,r=b+"T00:00:00Z",n=null,s=0;s<d.length;d.length===t||(0,A.F)(d),++s){m=d[s]
l=m.b
k=q<l?q:l
j=l-k
q-=k
if(j===0)continue
i=m.a
h=A.x(r)
g=A.x(i+"T00:00:00Z")
f=B.a.t(h.b-g.b+1000*(h.a-g.a),864e8)
if(f<=30)h=0
else if(f<=60)h=1
else h=f<=90?2:3
B.b.l(p,h,p[h]+j)
if(n==null)n=i}e=A.c([],e)
for(d=a.length,s=0;s<a.length;a.length===d||(0,A.F)(a),++s)e.push(a[s].b)
e=A.aP(e)
d=p[0]
t=p[1]
r=p[2]
return new A.dB([e,n,p[3],d,t,r])},
ny(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.c([],u.p),c=u.t,b=A.c([],c),a=A.c([],c)
for(t=0;t<a1.length;++t)a.push(t)
for(s=A.e1(a0,0,u.x),r=J.a2(s.a),q=s.b,s=new A.av(r,q,A.E(s).i("av<1>")),p=a2+1;s.j();){o=s.c
o=o>=0?new A.w(q+o,r.gm()):A.a4(A.ad())
n=o.a
m=o.b
for(o=a.length,l=m.b,k=m.a+"T00:00:00Z",j=p,i=null,h=0;h<a.length;a.length===o||(0,A.F)(a),++h){t=a[h]
if(!(t>=0&&t<a1.length))return A.h(a1,t)
g=A.x(a1[t].a+"T00:00:00Z")
f=A.x(k)
e=Math.abs(B.a.t(g.b-f.b+1000*(g.a-f.a),864e8))
if(!(t<a1.length))return A.h(a1,t)
if(a1[t].b===l&&e<j){j=e
i=t}}if(i==null)B.b.q(b,n)
else{B.b.q(d,A.c([n,i],c))
B.b.a7(a,i)}}s=A.c([],c)
for(r=a1.length,h=0;h<a1.length;a1.length===r||(0,A.F)(a1),++h)s.push(a1[h].b)
s=A.aP(s)
c=A.c([],c)
for(r=a0.length,h=0;h<a0.length;a0.length===r||(0,A.F)(a0),++h)c.push(a0[h].b)
return new A.du([s-A.aP(c),b,a,d])},
nA(a,b,c,d){var t=d*a,s=t-(b>0?b:0),r=s>0?s:0
return new A.dq(r,c==null?null:B.a.U(r+c-1,c),t)},
ns(a,b){var t,s,r,q,p,o,n,m,l,k,j=A.P(u.N,u.S)
for(t=b.length,s=0;s<b.length;b.length===t||(0,A.F)(b),++s){r=b[s]
q=r.a
p=j.h(0,q)
if(p==null)p=0
j.l(0,q,p+r.b)}t=j.$ti.i("a8<1>")
t=A.a0(new A.a8(j,t),t.i("p.E"))
B.b.av(t)
q=t.length
o=a
n=o
m=null
l=null
s=0
for(;s<t.length;t.length===q||(0,A.F)(t),++s){k=t[s]
p=j.h(0,k)
p.toString
n+=p
if(m==null||n<o){m=k
o=n}if(n<0)l=l==null?k:l}return new A.dw([n,m,o,l])},
nC(a,b,c,d,e,f,g){var t,s
A.r(g)
A.e(b)
A.lM(e)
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
dS(a,b){var t
A.f(b)
A.r(a)
if(a==null)t=new A.ce(null,null,!1)
else{t=A.U(b,a)
t=new A.ce(A.U(b,a+1),t,!0)}return t},
qc(a,b,c){A.f(c)
A.f(b)
A.r(a)
return a==null||B.f.u(c,A.U(b,a))<=0},
fc(a,b,c){var t,s,r,q=u.gU,p=A.a0(new A.br(a,q),q.i("p.E")),o=p.length<7,n=A.aP(p)
q=p.length
if(q<3||n<=0)return new A.cf([null,null,o,"none"])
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
return new A.cf([r,q,o,s])},
q3(a,b,c,d,e){var t
A.e(a)
A.r(b)
A.r(c)
A.r(e)
A.r(d)
if(!(b!=null&&a>b))t=c!=null&&e!=null&&d!=null&&c*e*1e6<a*d*9290304
else t=!0
return t},
qi(a,b,c,d){var t
A.e(c)
A.r(d)
A.e(b)
A.e(a)
t=!1
if(d!=null)if(c>=a)t=c>=(d<1?1:d)*b
return t},
U(a,b){return B.f.A(A.x(a+"T00:00:00Z").F(A.nJ(b,0,0).a).E(),0,10)},
pX(a,b){A.f(b)
return B.a.t(A.x(A.f(a)+"T00:00:00Z").M(A.x(b+"T00:00:00Z")).a,864e8)},
q5(a){var t=(A.e(a)+21600)*1000
if(t<-864e13||t>864e13)A.a4(A.ae(t,-864e13,864e13,"millisecondsSinceEpoch",null))
return B.f.A(new A.b6(t,0,!0).E(),0,10)},
qh(a,b){A.e(b)
A.e(a)
return b>a?b:a},
f4:function f4(){},
f5:function f5(){},
f7:function f7(){},
f8:function f8(){},
f9:function f9(){},
fa:function fa(){},
fb:function fb(a){this.a=a},
f6:function f6(){},
nK(a){var t
switch(a){case"cracked":t=$.a?"\u09ab\u09be\u099f\u09be":"Cracked"
break
case"small":t=$.a?"\u099b\u09cb\u099f":"Small"
break
case"dirty":t=$.a?"\u09a8\u09cb\u0982\u09b0\u09be":"Dirty"
break
default:t=$.a?"\u09ad\u09be\u09b2\u09cb":"Good"
break}return t},
mj(a){return J.L(u.j.a(a.h(0,"days")),u.P)},
mk(a,b){var t=A.r(a.h(0,b))
return t==null?0:t},
qz(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="eggs",g=A.nm(a,b),f=A.r(u.P.a(a.h(0,"figures")).h(0,"lay_hens"))
if(f==null)f=0
t=A.c([],u.X)
for(s=A.mj(a),r=s.$ti,s=new A.l(s,s.gk(0),r.i("l<i.E>")),r=r.i("i.E"),q=u.N,p=u.z,o=f>0,n=u.t;s.j();){m=s.d
if(m==null)m=r.a(m)
l=A.r(m.h(0,h))
if((l==null?0:l)>0){l=m.h(0,"on")
k=m.h(0,h)
j=A.r(m.h(0,h))
if(j==null)j=0
i=g.h(0,m.h(0,"on"))
if(i==null)i=0
if(i>0){j=A.c([j,1000],n)
i=A.c([i],n)
i=A.C(A.m(j),A.m(i))
j=i}else j=null
m=A.r(m.h(0,h))
if(m==null)m=0
if(o){m=A.c([m,1000],n)
i=A.c([f],n)
i=A.C(A.m(m),A.m(i))
m=i}else m=null
t.push(A.t(["on",l,"eggs",k,"alive_x10",j,"start_x10",m],q,p))}}return t},
qA(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.S
j=A.P(j,j)
t=b==null?null:b.h(0,"days")
s=u.g
s.a(t)
if(t==null)t=B.h
t=J.L(t,u.f)
r=t.$ti
t=new A.l(t,t.gk(0),r.i("l<i.E>"))
r=r.i("i.E")
while(t.j()){q=t.d
if(q==null)q=r.a(q)
if(q.h(0,"lay_x10")!=null)j.l(0,B.a.t(A.e(q.h(0,"day")),7),A.e(q.h(0,"lay_x10")))}t=A.c([],u.X)
s=s.a(a.h(0,"lay_weeks"))
if(s==null)s=B.h
s=J.L(s,u.P)
r=s.$ti
s=new A.l(s,s.gk(0),r.i("l<i.E>"))
q=u.N
p=u.z
r=r.i("i.E")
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
t.push(A.t(["week",m,"x10",l,"standard_x10",j.h(0,n.h(0,"week"))],q,p))}return t},
qu(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="feed_p",g=u.P.a(a.h(0,"figures")),f=u.f,e=f.b(a.h(0,"plan"))?f.a(a.h(0,"plan")):B.i,d=A.B(g.h(0,"lay_from"))
if(d==null||g.h(0,"cost_p")==null)return null
t=A.U(b,-29)
s=B.f.u(d,t)>0?d:t
f=A.mj(a)
r=f.$ti
q=r.i("D<i.E>")
p=A.a0(new A.D(f,r.i("z(i.E)").a(new A.fu(s)),q),q.i("p.E"))
f=new A.fv(p)
o=f.$1("eggs")
n=B.a.t(A.x(b+"T00:00:00Z").M(A.x(s+"T00:00:00Z")).a,864e8)+1
m=A.r(e.h(0,"lay_months"))
l=A.r(g.h(0,"rear_p"))
if(l==null)l=0
if(m==null)k=null
else{r=A.r(e.h(0,"end_p"))
k=A.nD(l,n,r==null?0:r,m)}r=f.$1(h)
q=f.$1("other_p")
j=f.$1(h)
i=f.$1("other_p")
return A.t(["days",n,"eggs",o,"feed_p",r,"other_p",q,"rear_p",k,"rear_all_p",l,"each_p",A.mh(o,j,i,k==null?0:k),"feed_each_p",A.mh(o,f.$1(h),0,0)],u.N,u.z)},
qy(a){var t,s,r,q,p,o,n,m,l,k,j=u.P,i=j.a(a.h(0,"figures")).h(0,"egg_store"),h=A.c([],u.X),g=u.f
if(!g.b(i))return h
for(t=u.j,s=u.N,r=u.z,q=0;q<4;++q){p=B.E[q]
o=A.r(i.h(0,p))
if(o==null)o=0
for(n=J.L(t.a(a.h(0,"days")),j),m=n.$ti.i("bc<i.E>"),n=new A.bc(n,m),n=new A.l(n,n.gk(0),m.i("l<aa.E>")),m=m.i("aa.E");n.j();){l=n.d
if(l==null)l=m.a(l)
if(o<=0)break
k=A.r((g.b(l.h(0,"grades"))?g.a(l.h(0,"grades")):B.i).h(0,p))
if(k==null)k=0
if(k<=0)continue
l=l.h(0,"on")
B.b.q(h,A.t(["grade",p,"on",l,"n",k<o?k:o],s,r))
o-=k}if(o>0)B.b.q(h,A.t(["grade",p,"on",null,"n",o],s,r))}B.b.L(h,new A.fD())
return h},
qv(a,b,c){var t,s,r,q,p,o,n
if(c==null||c<1)return null
t=new A.fx(b,a)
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
else p=A.nv(28,o?s:r,n,s)
return A.t(["eggs_x100",s,"need_x100",n,"feed_p",q,"income_p",t,"known",!o,"days",p],u.N,u.z)},
qw(a,b){var t,s,r=A.r(a.h(0,"days"))
if(r===0)return $.a?"\u098f\u0996\u09a8\u0987 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09b8\u09ae\u09be\u09a8 \u09ac\u09be \u09a8\u09bf\u099a\u09c7\u0964 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09a5\u09be \u09ad\u09be\u09ac\u09be\u09b0 \u09b8\u09ae\u09af\u09bc\u0964":"The eggs already bring no more than the feed costs. Time to think of selling the hens."
if(r==null){if(a.h(0,"known")===!0)t=$.a?"\u09a1\u09bf\u09ae \u0995\u09ae\u099b\u09c7 \u09a8\u09be, \u0986\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u098f\u0996\u09a8 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09be\u09b0\u09a3 \u09a8\u09c7\u0987\u0964":"The laying is not falling and pays the feed. No reason to sell the hens now."
else t=$.a?"\u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09a5\u09be\u0995\u09ac\u09c7 \u09a4\u09be \u09ac\u09b2\u09a4\u09c7 \u0986\u09b0\u0993 \u099a\u09be\u09b0 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09be\u0997\u09ac\u09c7\u0964":"The eggs pay the feed. For how long can be said after four more weeks."
return t}if(r>365)t=$.a?"\u098f\u0995 \u09ac\u099b\u09b0\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7 \u09a8\u09be\u0964":"It stays above the cost of feed for more than a year."
else{t="\u098f\u09ad\u09be\u09ac\u09c7 \u0995\u09ae\u09b2\u09c7 "+A.Q(A.U(b,r))+"-\u098f\u09b0 \u09a6\u09bf\u0995\u09c7 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7\u0964"
s="Falling like this, the eggs stop paying the feed around "+A.Q(A.U(b,r))+"."
t=$.a?t:s}return t},
qx(a,b){var t,s,r,q,p,o="placed_on",n=null,m=a.h(0,"plan"),l=A.f(a.h(0,o)),k=B.a.t(A.x(b+"T00:00:00Z").M(A.x(l+"T00:00:00Z")).a,864e8)
l=u.f
if(l.b(m)){t=u.g.a(m.h(0,"light"))
if(t==null)t=B.h}else t=B.h
t=A.a0(J.L(t,l),l)
B.b.L(t,new A.fA())
if(t.length===0)return n
s=A.a1(t)
r=s.i("z(1)")
s=s.i("D<1>")
q=A.cB(new A.D(t,r.a(new A.fB(k)),s),l)
p=A.aC(new A.D(t,r.a(new A.fC(k)),s),l)
l=q==null?n:q.h(0,"min")
t=p==null
s=t?n:p.h(0,"min")
return A.t(["now_min",l,"next_min",s,"next_on",t?n:A.U(A.f(a.h(0,o)),A.e(p.h(0,"day")))],u.N,u.z)},
ml(a){var t,s,r=B.a.B(a,60)
if(r===0){r=B.a.t(a,60)
t=A.y(A.A(r),null)+" \u0998\u09a3\u09cd\u099f\u09be"
r=""+r+" hours"
if($.a)r=t}else{t=B.a.t(a,60)
s=A.y(A.A(t),null)+" \u0998\u09a3\u09cd\u099f\u09be "+A.y(A.A(r),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
r=""+t+" h "+r+" min"
if($.a)r=s}return r},
nR(a){var t
switch(a){case"hen":t=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf":"Hen"
break
case"duck":t=$.a?"\u09b9\u09be\u0981\u09b8":"Duck"
break
case"quail":t=$.a?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break
default:t=$.a?"\u0985\u09a8\u09cd\u09af \u09aa\u09be\u0996\u09bf":"Other birds"
break}return t},
fu:function fu(a){this.a=a},
fv:function fv(a){this.a=a},
fw:function fw(a){this.a=a},
fD:function fD(){},
fx:function fx(a,b){this.a=a
this.b=b},
fy:function fy(a,b,c){this.a=a
this.b=b
this.c=c},
fz:function fz(a){this.a=a},
fA:function fA(){},
fB:function fB(a){this.a=a},
fC:function fC(a){this.a=a},
uM(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="weight_g",f=A.f(a.h(0,"placed_on")),e=u.P,d=J.L(u.j.a(a.h(0,"days")),e),c=A.c([],u.dA)
for(t=d.$ti,s=new A.l(d,d.gk(0),t.i("l<i.E>")),t=t.i("i.E"),r=f+"T00:00:00Z";s.j();){q=s.d
if(q==null)q=t.a(q)
if(q.h(0,g)!=null){p=A.x(A.f(q.h(0,"on"))+"T00:00:00Z")
o=A.x(r)
c.push(new A.dk(B.a.t(p.b-o.b+1000*(p.a-o.a),864e8),A.e(q.h(0,g))))}}if(c.length===0)return B.dR
n=e.a(a.h(0,"figures"))
m=A.e(n.h(0,"placed"))
l=!1
if(J.o(a.h(0,"counted_from"),f)){e=A.r(n.h(0,"sold"))
if((e==null?0:e)===0){e=A.r(n.h(0,"moved"))
e=(e==null?0:e)===0&&A.e(n.h(0,"age_days"))<=60
l=e}}k=new A.m3(d,f)
e=A.c([],u.f3)
for(j=0;j<c.length;j=h){i=c[j].a
h=j+1
for(;;){t=c.length
if(j===t-1){if(!(j<t))return A.h(c,j)
t=c[j].a+1}else{if(!(h<t))return A.h(c,h)
t=c[h].a}if(!(i<t))break
e.push(new A.m2(c,j,i,l,k,m).$0());++i}}return e},
m3:function m3(a,b){this.a=a
this.b=b},
m4:function m4(a,b){this.a=a
this.b=b},
m5:function m5(a){this.a=a},
m2:function m2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cz(a,b,c){return new A.b2(c,a,b)},
aQ(a){var t=$.a,s=t?"\u09ae\u09a8\u09c7 \u09b0\u09be\u0996\u09be\u09b0 \u0995\u09a5\u09be":"Note",r=a>1?"long":"text"
return new A.k("note",s,r,!1,"",0,0,null,t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional",B.d,null,B.c,null)},
an(a,b,c,d){var t=$.a?"\u099f\u09be\u0995\u09be":"taka"
return new A.k(a,b,"number",d,t,2,d?1:0,"ui/coins",c,B.d,null,B.c,null)},
bE(){var t,s,r=null,q=$.a?"\u0995\u09cb\u09a8 \u09b9\u09be\u09a4\u09c7":"Which purse",p=A.c([],u.h)
for(t=0;t<4;++t){s=B.dG[t]
p.push(new A.b2(r,s,A.e9(s)))}return new A.k("account",q,"pick",!1,"",0,0,r,r,p,r,B.c,r)},
mo(a){var t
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
hC(a){var t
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
default:t=A.dR(a)
break}return t},
qH(a){var t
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
break A}t=A.nn(a)
break A}return t},
hB(a){var t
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
bn(a,b){var t,s=a+":"+b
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
aR(a,b){var t,s,r,q=A.c([],u.h)
for(t=b.length,s=0;s<b.length;b.length===t||(0,A.F)(b),++s){r=b[s]
q.push(new A.b2(null,r,A.bn(a,r)))}return q},
nP(a){var t
switch(a==null?null:a.h(0,"kind")){case"feed":t=new A.bi(3,$.a?"\u0995\u09c7\u099c\u09bf":"kg")
break
case"vaccine":t=new A.bi(0,$.a?"\u09a1\u09cb\u099c":"doses")
break
case"semen":t=new A.bi(0,$.a?"\u09b8\u09cd\u099f\u09cd\u09b0":"straws")
break
case"medicine":t=new A.bi(0,$.a?"\u09ae\u09bf\u09b2\u09bf, \u0997\u09cd\u09b0\u09be\u09ae \u09ac\u09be \u09aa\u09bf\u09b8":"ml, g or pieces")
break
default:t=new A.bi(0,$.a?"\u09aa\u09bf\u09b8":"pieces")
break}return t},
mn(a,b){if(J.o(a==null?null:a.h(0,"kind"),"feed"))return A.aj(b)
return A.y(A.A(b),null)+" "+A.nP(a).b},
nO(){var t=null,s=$.a,r=s?"\u0989\u09aa\u0995\u09b0\u09a3":"Ingredient",q=s?"\u0995\u09a4 \u0995\u09c7\u099c\u09bf":"How much"
s=s?"\u0995\u09c7\u099c\u09bf":"kg"
return A.c([new A.k("item_id",r,"item",!0,"",0,0,t,t,B.d,"feed",B.c,t),new A.k("g",q,"number",!0,s,3,1,"farm/weigh",t,B.d,t,B.c,t)],u.M)},
nM(a,b){var t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(t==null)t=B.h
return J.ni(t,B.b.gaC(b))},
dZ(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=u.g.a(u.P.a(a0.h(0,"farm")).h(0,"kinds"))
if(a==null)a=B.h
t=J.L(a,u.N)
a=B.b.gaC(B.t)
s=t.Y(t,a)
r=t.gk(0)===0||!t.ae(t,a)
if(s&&r)return a1
q=s?B.hh:B.hj
p=new A.fN(s)
a=p.$1(a1.d)
o=A.c([],u.M)
for(n=a1.f,m=n.length,l=u.h,k=0;k<n.length;n.length===m||(0,A.F)(n),++k){j=n[k]
i=j.a
if(!q.v(0,i)){h=p.$1(j.b)
g=A.c([],l)
for(f=j.y,e=f.length,d=0;d<f.length;f.length===e||(0,A.F)(f),++d){c=f[d]
b=c.b
if(!q.v(0,b))g.push(new A.b2(c.a,b,p.$1(c.c)))}o.push(new A.k(i,h,j.c,j.d,j.e,j.f,j.r,j.w,j.x,g,j.z,j.Q,j.as))}}return new A.N(a1.a,a1.b,a1.c,a,a1.e,o,a1.r,a1.w)},
mp(a,b){return J.c2(u.j.a(u.P.a(a.h(0,"me")).h(0,"can")),$.bA().h(0,b).$1(a).b)},
qI(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i=A.f(a.h(0,"today"))
A:{if("treatment.save"===b){t=u.N
t=A.t(["starts_on",i,"last_dose_on",i],t,t)
break A}if("loan.save"===b||"loan.pay"===b||"partner.move"===b||"debt.pay"===b||"feed.mix"===b||"purse.count"===b){t=u.N
t=A.t(["account","cash"],t,t)
break A}t=A.P(u.N,u.z)
break A}s=u.N
r=u.z
t=A.bq(t,s,r)
t.D(0,c)
q=t.a7(0,"values")
if(u.f.b(q))for(p=q.gP(),p=p.gn(p);p.j();){o=p.gm()
n=o.a
m=o.b
t.l(0,"values."+A.j(n),m)}if(b==="statement.save"){p=A.c([],u.X)
o=u.g.a(t.h(0,"lines"))
if(o==null)o=B.h
o=J.L(o,u.P)
l=o.$ti
o=new A.l(o,o.gk(0),l.i("l<i.E>"))
l=l.i("i.E")
while(o.j()){k=o.d
if(k==null)k=l.a(k)
if(!(k.h(0,"side")!=null)){j=A.b0(s,r)
j.D(0,k)
j.l(0,"side",A.e(k.h(0,"p"))<0?"paid":"took")
j.l(0,"p",Math.abs(A.e(k.h(0,"p"))))
k=j}p.push(k)}t.l(0,"lines",p)}return t},
mm(a){var t=!0
if(a!=null)if(!(typeof a=="string"&&B.f.aE(a).length===0))if(!(u.j.b(a)&&J.eN(a)))t=u.f.b(a)&&a.gC(a)
return t},
qF(a,b,c){var t,s,r,q,p=A.dZ(a,$.bA().h(0,b).$1(a)).f,o=A.nN(p,c)
if(typeof o=="string")return o
if(B.hl.v(0,b)){if(B.b.Y(A.c(["meat_days","milk_days","egg_days"],u.s),new A.hu(c))&&A.mm(c.h(0,"period_source")))return B.b.b0(p,new A.hv()).b
if(b==="treatment.save"&&B.f.u(A.f(c.h(0,"last_dose_on")),A.f(c.h(0,"starts_on")))<0)return B.b.b0(p,new A.hw()).b}if(b==="air.save"&&B.b.ae(A.c(["temp_c10","humid","ammonia_x10"],u.s),new A.hx(c))){if(1>=p.length)return A.h(p,1)
return p[1].b}if(b==="nutrient.save"&&B.b.ae(B.n,new A.hy(c))){if(1>=p.length)return A.h(p,1)
return p[1].b}if(b==="vaccine.give"&&c.h(0,"item_id")!=null&&c.h(0,"count")==null&&c.h(0,"vials")==null)return B.b.gH(p).b
if(b==="feed.mix"){p=A.c([],u.t)
for(t=J.L(u.j.a(c.h(0,"lines")),u.P),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
p.push(A.e((r==null?s.a(r):r).h(0,"g")))}q=B.b.G(p,0,new A.hz(),u.S)
if(A.e(c.h(0,"made_g"))>q)return $.a?"\u0989\u09aa\u0995\u09b0\u09a3\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf \u09a4\u09c8\u09b0\u09bf \u09b9\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7 \u09a8\u09be":"No more can come out than went in"}return null},
qG(a,b){var t,s,r,q,p=A.c([],u.cr)
if(a==="treatment.save"){t=b.h(0,"medicine")
t=A.j(t==null?"":t)
s=b.h(0,"reason")
s=A.j(s==null?"":s)
r=$.pm()
if(r.b.test(t+" "+s))q=$.a?"\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1 \u09ac\u09be \u09b9\u09b0\u09ae\u09cb\u09a8 \u09a6\u09bf\u09af\u09bc\u09c7 \u0997\u09b0\u09c1 \u09ae\u09cb\u099f\u09be \u0995\u09b0\u09be \u09a8\u09bf\u09b7\u09bf\u09a6\u09cd\u09a7, \u09aa\u09b6\u09c1 \u0993 \u09ae\u09be\u09a8\u09c1\u09b7 \u09a6\u09c1\u09af\u09bc\u09c7\u09b0\u0987 \u0995\u09cd\u09b7\u09a4\u09bf \u09b9\u09af\u09bc\u0964 \u09b6\u09c1\u09a7\u09c1 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b0\u09cb\u0997\u09c7\u09b0 \u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be\u09af\u09bc \u09b2\u09bf\u0996\u09c7 \u09a6\u09bf\u09b2\u09c7 \u09a6\u09bf\u09a8\u0964":"Fattening with steroids or hormones is forbidden and harms animals and people. Give this only when a vet prescribed it for an illness."
else q=null
if(typeof q=="string")p.push(new A.bW(!0,q))}if(a==="stock.buy"&&A.ac(b.h(0,"cash_p"))&&A.ac(b.h(0,"cost_p")))p.push(new A.hA(b).$0())
return p},
nN(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
for(t=a.length,s=u.G,r=u.j,q=u.P,p=u.f,o=0;o<a.length;a.length===t||(0,A.F)(a),++o){n=a[o]
if(!n.aY(a0))continue
m=n.a
l=a0.h(0,m)
k=n.c
if(k==="pay"){j=A.r(a0.h(0,n.z))
if(j==null)j=0
i=p.b(l)?l:B.i
h=i.h(0,"way")
if(h==null)h="all"
m=J.aX(h)
if(!m.T(h,"all")&&i.h(0,"party")==null)return $.a?"\u0995\u09be\u09b0 \u0995\u09be\u099b\u09c7 \u09ac\u09be\u0995\u09bf":"Who the debt is with"
if(m.T(h,"part"))m=i.h(0,"paid")==null||A.e(i.h(0,"paid"))>j
else m=!1
if(m)return $.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09cb":"How much was paid"
continue}if(A.mm(l)){if(n.d)return n.b
continue}g=A.ac(l)
if(g&&l<n.r)return n.b
f=B.eL.h(0,m)
e=null
m=!1
if(s.b(f)){d=f.a
e=f.b
if(g)m=l<d||l>e}else d=null
if(m){t=new A.fP(n)
s=n.b+": "
r=s+A.j(t.$1(d))+" \u09a5\u09c7\u0995\u09c7 "+A.j(t.$1(e))
t=s+A.j(t.$1(d))+" to "+A.j(t.$1(e))
return $.a?r:t}if(typeof l=="string"&&B.f.aE(l).length<n.r)return n.b
if(k==="lines")for(m=J.L(r.a(l),q),k=m.$ti,m=new A.l(m,m.gk(0),k.i("l<i.E>")),g=n.Q,k=k.i("i.E");m.j();){c=m.d
b=A.nN(g,c==null?k.a(c):c)
if(typeof b=="string")return n.b+": "+b}}return null},
qE(a,b,c,d){var t,s,r,q,p,o,n,m,l,k="lines",j="until",i=A.dZ(a,$.bA().h(0,b).$1(a)),h=A.nL(a,i.f,c),g=c.h(0,"id")
if(g==null)g=i.r?d:null
if(g!=null)h.l(0,"id",g)
for(t=0;t<2;++t){s=B.es[t]
if(c.h(0,s)!=null)h.l(0,s,c.h(0,s))}if(b==="statement.save"){r=A.c([],u.X)
for(q=J.L(u.j.a(h.h(0,k)),u.P),p=q.$ti,q=new A.l(q,q.gk(0),p.i("l<i.E>")),o=u.N,n=u.z,p=p.i("i.E");q.j();){m=q.d
if(m==null)m=p.a(m)
l=A.P(o,n)
l.l(0,"on",m.h(0,"on"))
l.l(0,"p",J.o(m.h(0,"side"),"paid")?-A.e(m.h(0,"p")):m.h(0,"p"))
m=m.h(0,"what")
if(m!=null)l.l(0,"what",m)
r.push(l)}h.l(0,k,r)}if(b==="order.save"){r=A.c([],u.X)
for(q=J.L(u.j.a(h.h(0,k)),u.P),p=q.$ti,q=new A.l(q,q.gk(0),p.i("l<i.E>")),o=u.N,n=u.z,p=p.i("i.E");q.j();){m=q.d
if(m==null)m=p.a(m)
l=A.b0(o,n)
l.D(0,m)
m=A.qC(a,m.h(0,"item_id"))
m=m==null?null:m.h(0,"name")
l.l(0,"name",m==null?"-":m)
r.push(l)}h.l(0,k,r)}if(b==="feed.mix"||b==="recipe.save")h.l(0,k,A.qD(J.L(u.j.a(h.h(0,k)),u.P)))
if(b==="month.open"&&c.h(0,j)!=null)h.l(0,j,c.h(0,j))
return h},
qD(a){var t,s,r,q,p,o,n=u.N,m=A.P(n,u.S)
for(t=a.$ti,s=new A.l(a,a.gk(0),t.i("l<i.E>")),t=t.i("i.E");s.j();){r=s.d
if(r==null)r=t.a(r)
q=A.f(r.h(0,"item_id"))
p=m.h(0,r.h(0,"item_id"))
if(p==null)p=0
m.l(0,q,p+A.e(r.h(0,"g")))}t=A.c([],u.X)
for(s=new A.a_(m,m.$ti.i("a_<1,2>")).gn(0),r=u.z;s.j();){o=s.d
t.push(A.t(["item_id",o.a,"g",o.b],n,r))}return t},
nL(a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=u.N,a2=u.z,a3=A.P(a1,a2)
for(t=a5.length,s=u.j,r=u.P,q=u.X,p=u.f,o=0;o<a5.length;a5.length===t||(0,A.F)(a5),++o){n=a5[o]
if(!n.aY(a6))continue
m=n.a
l=a6.h(0,m)
A:{k=n.c
if("pay"===k){j=A.r(a6.h(0,n.z))
if(j==null)j=0
i=p.b(l)?l:B.i
h=i.h(0,"way")
if(h==null)h="all"
m=J.aX(h)
if(!m.T(h,"all"))a3.l(0,"paid_p",m.T(h,"none")?0:i.h(0,"paid"))
if(j>0){m=i.h(0,"account")
a3.l(0,"account",m==null?"cash":m)}if(i.h(0,"party")!=null)a3.l(0,"party_id",i.h(0,"party"))
break A}g=A.mm(l)
if(g)break A
if("about"===k){a3.l(0,A.d0(a4,"batches",l)!=null?"batch_id":"animal_id",l)
break A}if("lines"===k){g=A.c([],q)
for(f=J.L(s.a(l),r),e=f.$ti,f=new A.l(f,f.gk(0),e.i("l<i.E>")),d=n.Q,e=e.i("i.E");f.j();){c=f.d
g.push(A.nL(a4,d,c==null?e.a(c):c))}a3.l(0,m,g)
break A}g=B.f.v(m,".")
if(g){b=m.split(".")
m=b.length
g=m===2
if(g){if(0>=m)return A.h(b,0)
a=b[0]
if(1>=m)return A.h(b,1)
a0=b[1]}else{a=null
a0=null}if(!g)throw A.v(A.jD("Pattern matching error"))
m=a3.h(0,a)
if(m==null){m=A.P(a1,a2)
a3.l(0,a,m)}J.ng(m,a0,l)
break A}a3.l(0,m,typeof l=="string"?B.f.aE(l):l)}}return a3},
qC(a,b){var t,s,r=u.g.a(a.h(0,"items"))
if(r==null)r=B.h
t=u.P
r=J.L(r,t)
s=r.$ti
return A.aC(new A.D(r,s.i("z(i.E)").a(new A.fO(b)),s.i("D<i.E>")),t)},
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
N:function N(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
fQ:function fQ(){},
fR:function fR(){},
fS:function fS(){},
h2:function h2(){},
hd:function hd(){},
ho:function ho(){},
hp:function hp(){},
hq:function hq(){},
hr:function hr(){},
hs:function hs(){},
ht:function ht(){},
fT:function fT(){},
fU:function fU(){},
fV:function fV(){},
fW:function fW(){},
fX:function fX(){},
fY:function fY(){},
fZ:function fZ(){},
h_:function h_(){},
h0:function h0(){},
h1:function h1(){},
h3:function h3(){},
h4:function h4(){},
h5:function h5(){},
h6:function h6(){},
h7:function h7(){},
h8:function h8(){},
h9:function h9(){},
ha:function ha(){},
hb:function hb(){},
hc:function hc(){},
he:function he(){},
hf:function hf(){},
hg:function hg(){},
hh:function hh(){},
hi:function hi(){},
hj:function hj(){},
hk:function hk(){},
hl:function hl(){},
hm:function hm(){},
hn:function hn(){},
fN:function fN(a){this.a=a},
hu:function hu(a){this.a=a},
hv:function hv(){},
hw:function hw(){},
hx:function hx(a){this.a=a},
hy:function hy(a){this.a=a},
hz:function hz(){},
hA:function hA(a){this.a=a},
fP:function fP(a){this.a=a},
fO:function fO(a){this.a=a},
mu(a,b){var t,s,r,q,p,o,n=null,m=b==="cow",l=a.h(0,"species")
if(m)t=a
else{s=u.f
t=s.b(l)&&s.b(l.h(0,b))?s.a(l.h(0,b)):B.i}s=A.r(t.h(0,"cycle_days"))
if(s==null)s=m?21:n
r=A.r(t.h(0,"gestation_days"))
if(r==null)r=m?283:n
q=A.r(t.h(0,"dry_days"))
if(q==null)q=m?60:n
p=A.r(t.h(0,"check_days"))
if(p==null)p=m?35:n
o=A.r(t.h(0,"wait_days"))
if(o==null)o=m?45:0
return new A.dz([p,s,q,r,o])},
ai(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.L(t,u.P)},
mr(a){var t=u.Y.a(a.h(0,"farm")),s=t==null?null:t.h(0,"settings")
A:{if(u.f.b(s)){t=s
break A}t=B.i
break A}return t},
c5(a,b,c){var t,s
if(c==null)t=null
else{t=A.ai(a.h(0,b))
s=t.$ti
s=A.aC(new A.D(t,s.i("z(i.E)").a(new A.hD(c)),s.i("D<i.E>")),u.P)
t=s}return t},
hE(a,b){var t,s,r,q=A.c([],u.X)
for(t=A.ai(a.h(0,"events")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.o(r.h(0,"kind"),b))q.push(r)}return q},
hH(a,b){var t=A.c5(a,"animals",b)
return t==null?A.c5(a,"gone",b):t},
i2(a,b){var t,s,r,q=A.c([],u.X)
for(t=A.ai(a.h(0,"services")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.o(r.h(0,"animal_id"),b))q.push(r)}return q},
i0(a,b){var t=A.i2(a,b),s=A.a1(t)
return A.cB(new A.D(t,s.i("z(1)").a(new A.i1()),s.i("D<1>")),u.P)},
o0(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="served_on",a1=864e8,a2=A.f(a8.h(0,"today")),a3=A.mr(a8),a4=A.B(a9.h(0,"species")),a5=A.mu(a3,a4==null?"cow":a4),a6=A.i0(a8,A.f(a9.h(0,"id"))),a7=A.B(a9.h(0,"calved_on"))
a3=a6==null
t=A.B(a3?a:a6.h(0,a0))
s=J.o(a3?a:a6.h(0,"state"),"pregnant")
a4=a5.a
r=a4[3]
q=r==null
p=q?a:365-r
o=t==null
n=!o
m=!n||q?a:A.U(t,r)
r=a7==null
q=!r
l=!q||p==null?a:A.nB(a7,p,t,a2)
k=A.c([],u.s)
for(j=A.hE(a9,"heat"),i=j.length,h=0;h<j.length;j.length===i||(0,A.F)(j),++h)k.push(A.f(j[h].h(0,"on")))
for(j=A.i2(a8,A.f(a9.h(0,"id"))),i=j.length,h=0;h<j.length;j.length===i||(0,A.F)(j),++h)k.push(A.f(j[h].h(0,a0)))
j=k.length
g=""
h=0
for(;h<j;++h){f=k[h]
if(f===g)i=0
else i=f<g?-1:1
if(i>0)g=f}r=r?a:B.a.t(A.x(a2+"T00:00:00Z").M(A.x(a7+"T00:00:00Z")).a,a1)
q=!q||o?a:B.a.t(A.x(t+"T00:00:00Z").M(A.x(a7+"T00:00:00Z")).a,a1)
o=a3?a:a6.h(0,"id")
k=a3?a:a6.h(0,"state")
j=m==null
i=j?a:B.a.t(A.x(m+"T00:00:00Z").M(A.x(a2+"T00:00:00Z")).a,a1)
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
a3=A.mi(a3,a2,g)}else a3=a
d=g===""?a:g
c=l==null
b=c?a:l.b
c=c?a:l.a
return A.t(["since",r,"served_on",t,"served_day",q,"service_id",o,"service_state",k,"pregnant",s,"calving_on",m,"days_left",i,"dry_on",j,"return_on",e,"check_on",n,"heat_on",a3,"last_heat",d,"open",b,"lost",c,"goal",p,"wait",a4[4],"gestation",a4[3],"dry",a4[2],"cycle",a4[1]],u.N,u.z)},
qY(a,b){var t,s="state",r=J.o(b.h(0,"sex"),"f")?A.i0(a,A.f(b.h(0,"id"))):null,q=r==null?null:r.h(0,s)
A:{if("pregnant"===q){t=J.o(b.h(0,s),"dry")?"dry":"pregnant"
break A}if("waiting"===q||"unknown"===q){t="served"
break A}t=A.f(b.h(0,s))
break A}return t},
mt(a,b){var t,s,r,q,p,o,n,m,l=A.f(a.h(0,"today")),k=u.S,j=A.P(u.N,k)
for(t=A.ai(a.h(0,"milk")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),r=u.f,s=s.i("i.E");t.j();){q=t.d
if(q==null)q=s.a(q)
p=r.b(q.h(0,"cows"))?A.r(r.a(q.h(0,"cows")).h(0,b)):null
if(p!=null){o=A.f(q.h(0,"on"))
if(o===l)o=0
else o=o<l?-1:1
o=o<0}else o=!1
if(o){o=A.f(q.h(0,"on"))
q=j.h(0,q.h(0,"on"))
j.l(0,o,(q==null?0:q)+p)}}t=j.$ti.i("a8<1>")
n=A.a0(new A.a8(j,t),t.i("p.E"))
B.b.av(n)
t=A.a1(n).i("bc<1>")
m=A.ep(new A.bc(n,t),0,A.p8(7,"count",k),t.i("aa.E")).ap(0)
if(m.length===0)k=null
else{t=u.t
k=A.c([B.b.G(m,0,new A.hW(j),k)],t)
t=A.c([m.length],t)
t=A.C(A.m(k),A.m(t))
k=t}return k},
nY(a,b){var t,s,r,q="pregnant",p=A.B(b.h(0,"group")),o=A.f(b.h(0,"state"))
if(p!=null)return p
if(b.h(0,"lot")==null)t=J.o(b.h(0,"sex"),"m")&&o!=="calf"
else t=!0
if(t)return"fattening"
if(o==="calf"||o==="dry")return o
if(o==="milking"){s=A.r(A.mr(a).h(0,"high_ml"))
r=A.mt(a,A.f(b.h(0,"id")))
if(s==null||r==null)t="milk"
else t=r>=s?"high":"low"
return t}t=A.i0(a,A.f(b.h(0,"id")))
if(J.o(t==null?null:t.h(0,"state"),q))t=q
else t=o==="heifer"?"heifer":"open"
return t},
qN(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=u.N,g=A.P(h,u.D)
for(t=A.ai(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
J.eM(g.a2(A.nY(a,r),new A.hI()),r)}t=A.c([],u.X)
for(s=u.j,r=u.S,q=u.z,p=0;p<9;++p){o=B.dD[p]
n=g.h(0,o)
if(s.b(n)){m=A.e_(o)
l=A.nU(o)
k=[]
for(j=J.aK(n),i=j.gn(n);i.j();)k.push(i.gm().h(0,"id"))
t.push(A.t(["group",o,"name",m,"icon",l,"animals",k,"ml",j.G(n,0,new A.hJ(o,a),r)],h,q))}}return t},
qP(a){var t,s,r,q,p,o,n,m,l,k,j="lost",i=A.nZ(a),h=A.c([],u.X)
for(t=A.ai(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E"),r=u.N,q=u.z,p=i==null;t.j();){o=t.d
if(o==null)o=s.a(o)
if(J.o(o.h(0,"sex"),"f")&&!B.hq.v(0,o.h(0,"state"))){n=A.o0(a,o)
m=A.r(n.h(0,j))
m=(m==null?0:m)>0&&!J.o(n.h(0,"pregnant"),!0)
if(m){m=o.h(0,"id")
o=A.bu(o)
l=n.h(0,"open")
k=n.h(0,j)
h.push(A.t(["id",m,"name",o,"open",l,"lost",k,"loss_p",p?null:A.e(n.h(0,j))*A.e(i.h(0,"p"))],r,q))}}}B.b.L(h,new A.hL())
return h},
nZ(a){var t,s,r,q,p,o,n,m,l=A.r(A.mr(a).h(0,"open_day_p"))
if(l!=null)return A.t(["p",l,"own",!0],u.N,u.z)
for(t=A.ai(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E"),r=u.f,q=0,p=0;t.j();){o=t.d
if(o==null)o=s.a(o)
n=o.h(0,"month")
m=!1
if(J.o(o.h(0,"state"),"milking"))if(r.b(n)){o=A.r(n.h(0,"feed_p"))
if((o==null?0:o)>0){o=A.r(n.h(0,"days"))
o=(o==null?0:o)>0}else o=m}else o=m
else o=m
if(o){q+=A.e(n.h(0,"feed_p"))
p+=A.e(n.h(0,"days"))}}if(p===0)t=null
else{t=u.t
s=A.c([q],t)
t=A.c([p],t)
t=A.t(["p",A.C(A.m(s),A.m(t)),"own",!1],u.N,u.z)}return t},
qW(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.X,f=A.c([],g)
for(t=A.ai(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E"),r=u.N,q=u.z;t.j();){p=t.d
if(p==null)p=s.a(p)
if(J.o(p.h(0,"sex"),"f")){o=A.c([],g)
for(n=A.i2(a,A.f(p.h(0,"id"))),m=n.length,l=0;l<n.length;n.length===m||(0,A.F)(n),++l){k=n[l]
if(J.o(k.h(0,"state"),"returned")){j=A.f(k.h(0,"served_on"))
i=A.B(p.h(0,"calved_on"))
if(i==null)i=""
if(j===i)j=0
else j=j<i?-1:1
j=j>=0}else j=!1
if(j)o.push(k)}h=o.length
o=!1
if(h>=3){o=A.i0(a,A.f(p.h(0,"id")))
o=!J.o(o==null?null:o.h(0,"state"),"pregnant")}if(o)f.push(A.t(["id",p.h(0,"id"),"name",A.bu(p),"times",h],r,q))}}return f},
o_(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="technician_id",f="took",e="not",d=u.N,c=A.P(d,u.P)
for(t=A.ai(a.h(0,"services")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),r=b==="technician",s=s.i("i.E");t.j();){q=t.d
if(q==null)q=s.a(q)
p={}
p.a=null
if(r){o=A.B(q.h(0,g))
n=A.c5(a,"parties",q.h(0,g))
m=new A.w(o,A.B(n==null?null:n.h(0,"name")))}else{l=q.h(0,"sire_id")
A:{if(typeof l=="string"){o=A.c5(a,"animals",l)
if((o==null?A.c5(a,"gone",l):o)==null)o=null
else{o=A.c5(a,"animals",l)
if(o==null)o=A.c5(a,"gone",l)
o.toString
o=A.bu(o)}o=new A.w(l,o)
break A}o=new A.w(A.b_(A.B(q.h(0,"sire"))),A.B(q.h(0,"sire")))
break A}m=o}k=m.a
p.a=m.b
if(k==null||k==="")continue
j=c.a2(k,new A.hZ(p))
j.l(0,"served",A.e(j.h(0,"served"))+1)
if(B.Q.v(0,q.h(0,"state")))j.l(0,f,A.e(j.h(0,f))+1)
if(J.o(q.h(0,"state"),"returned"))j.l(0,e,A.e(j.h(0,e))+1)}t=A.c([],u.X)
for(s=new A.bI(c,c.r,c.e,c.$ti.i("bI<2>")),r=u.z,q=u.t;s.j();){o=s.d
n=A.b0(d,r)
n.D(0,o)
i=A.e(o.h(0,f))
h=A.e(o.h(0,f))+A.e(o.h(0,e))
if(h>0){i=A.c([i,1000],q)
h=A.c([h],q)
h=A.C(A.m(i),A.m(h))
i=h}else i=null
n.l(0,"x10",i)
n.l(0,"few",A.e(o.h(0,f))+A.e(o.h(0,e))<10)
t.push(n)}B.b.L(t,new A.i_())
return t},
b_(a){var t,s
if(a==null)t=null
else{t=A.me(a.toLowerCase(),A.aL("[\u09e6-\u09ef]",!0),u.A.a(u.V.a(new A.hF())),null)
s=A.aL("[\\s\\-_/.]",!0)
t=A.eI(t,s,"")}return t},
qO(a,b,c,d){var t,s,r,q,p,o="mother_id",n="father",m=A.hH(a,d),l=A.b_(c),k=A.hH(a,b.h(0,o)),j=A.oa(u.N)
if(l!=null)j.q(0,l)
t=m!=null
if(t){s=A.c([],u.s)
r=A.b_(A.B(m.h(0,"name")))
if(r!=null)s.push(r)
r=A.b_(A.B(m.h(0,"tag")))
if(r!=null)s.push(r)
j.D(0,s)}j.a7(0,"")
if(j.v(0,A.b_(A.B(b.h(0,n)))))return n
if(t){if(J.o(m.h(0,o),b.h(0,"id")))return"son"
q=m.h(0,o)!=null&&J.o(m.h(0,o),b.h(0,o))
p=A.b_(A.B(m.h(0,n)))
if(!q)t=p!=null&&p!==""&&p===A.b_(A.B(b.h(0,n)))
else t=!0
if(t)return"brother"}return j.v(0,A.b_(A.B(k==null?null:k.h(0,n))))?"grandfather":null},
qT(a,b){var t,s,r,q,p,o,n=A.f(a.h(0,"today")),m=A.P(u.N,u.S)
for(t=A.ai(a.h(0,"milk")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),r=u.f,s=s.i("i.E");t.j();){q=t.d
if(q==null)q=s.a(q)
p=r.b(q.h(0,"cows"))?A.r(r.a(q.h(0,"cows")).h(0,b)):null
o=A.f(q.h(0,"on"))
if(p!=null){if(o===n)q=0
else q=o<n?-1:1
q=q<0}else q=!1
if(q){q=m.h(0,o)
m.l(0,o,(q==null?0:q)+p)}}if(m.a===0)t=null
else{t=m.$ti.i("a8<1>")
t=A.a0(new A.a8(m,t),t.i("p.E"))
B.b.av(t)
t=m.h(0,B.b.ga9(t))}return t},
qU(a,b){var t
if(!J.o(b.h(0,"state"),"pregnant")){t=A.ai(a.h(0,"services"))
t=t.Y(t,new A.hX(b))}else t=!0
return t},
ms(b0,b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3="on",a4=null,a5=864e8,a6="g",a7="gain_p",a8=u.N,a9=A.P(a8,u.P)
for(t=A.hE(b1,"weight"),s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r){q=t[r]
a9.l(0,A.f(q.h(0,a3)),q)}t=a9.$ti.i("a9<2>")
p=A.a0(new A.a9(a9,t),t.i("p.E"))
if(p.length===0)return A.t(["last_g",null],a8,u.z)
o=B.b.ga9(p)
n=B.b.gH(p)
m=A.f(b0.h(0,"today"))
l=A.r(b1.h(0,"target_g"))
k=new A.hK(o)
a9=p.length
j=a9<2?a4:k.$1(p[a9-2])
i=p.length<2?a4:k.$1(n)
h=A.B(b1.h(0,"target_on"))
a9=h==null
g=a9?a4:B.a.t(A.x(h+"T00:00:00Z").M(A.x(m+"T00:00:00Z")).a,a5)
f=l==null?a4:l-A.e(o.h(0,a6))
if(a9)e=a4
else{a9=A.f(o.h(0,a3))
e=B.a.t(A.x(h+"T00:00:00Z").M(A.x(a9+"T00:00:00Z")).a,a5)}d=A.e(o.h(0,a6))-A.e(n.h(0,a6))
a9=o.h(0,a6)
t=o.h(0,a3)
s=J.o(o.h(0,"guess"),!0)
c=A.c([],u.gP)
for(b=p.length,r=0;a=p.length,r<a;p.length===b||(0,A.F)(p),++r){q=p[r]
c.push([q.h(0,a3),q.h(0,a6),J.o(q.h(0,"guess"),!0)])}b=j!=null
if(b)if(!(j<=0))a=a>2&&i!=null&&j*2<i
else a=!0
else a=!1
a0=d>0
a1=a4
if(a0&&A.ac(b1.h(0,a7))&&!J.o(b1.h(0,a7),0)){a2=A.e(b1.h(0,a7))
if(a0){a0=u.t
a2=A.c([a2,1000],a0)
a0=A.c([d],a0)
a0=A.C(A.m(a2),A.m(a0))}else a0=a1}else a0=a1
if(f!=null&&f>0&&e!=null&&e>0){a1=u.t
a2=A.c([f],a1)
a1=A.c([e],a1)
a1=A.C(A.m(a2),A.m(a1))}else a1=a4
return A.t(["last_g",a9,"last_on",t,"guess",s,"weights",c,"gain_g",j,"gain_all_g",i,"stalled",a,"kg_cost_p",a0,"target_g",l,"target_on",h,"days_left",g,"more_g",f,"need_g",a1,"expect_g",!b||e==null||e<0?a4:A.e(o.h(0,a6))+j*e],a8,u.z)},
qR(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f="target_on",e=u.N,d=A.P(e,u.D)
for(t=A.ai(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(typeof r.h(0,"lot")=="string")J.eM(d.a2(A.f(r.h(0,"lot")),new A.hP()),r)}t=u.X
s=A.c([],t)
for(r=new A.a_(d,d.$ti.i("a_<1,2>")).gn(0),q=u.z;r.j();){p=r.d
o=p.a
n=p.b
m=J.aK(n)
l=J.H(m.gH(n),f)
k=J.H(m.gH(n),"target_g")
j=A.ms(a,m.gH(n)).h(0,"days_left")
if(j==null){i=J.H(m.gH(n),f)
A:{if(typeof i=="string"){j=A.f(a.h(0,"today"))
h=A.x(i+"T00:00:00Z")
j=A.x(j+"T00:00:00Z")
j=B.a.t(h.b-j.b+1000*(h.a-j.a),864e8)
break A}j=null
break A}}h=A.c([],t)
for(n=m.gn(n);n.j();){m=n.gm()
g=A.P(e,q)
g.l(0,"id",m.h(0,"id"))
g.l(0,"name",A.bu(m))
g.D(0,A.ms(a,m))
h.push(g)}s.push(A.t(["lot",o,"target_on",l,"target_g",k,"days_left",j,"animals",h],e,q))}B.b.L(s,new A.hQ())
return s},
r_(a,b){var t,s,r,q,p,o,n,m="milked",l=A.U(A.f(a.h(0,"today")),-b+1),k=A.c([],u.X)
for(t=A.ai(a.h(0,"milk_days")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.f(r.h(0,"on"))
if(q===l)q=0
else q=q<l?-1:1
if(q>=0)k.push(r)}p=new A.i6(k)
k=u.N
t=A.P(k,u.S)
for(o=0;o<5;++o){n=B.bk[o]
t.l(0,n,p.$1(n))}k=A.bq(t,k,u.z)
k.l(0,m,p.$1(m))
s=p.$1(m)
r=t.$ti.i("a9<2>")
t=A.a0(new A.a9(t,r),r.i("p.E"))
k.l(0,"unexplained",s-A.aP(t))
k.l(0,"tank",a.h(0,"tank_ml"))
return k},
qV(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="feed_p",b="ml",a=A.r(a1.h(0,"milk_price_p")),a0=A.c([],u.X)
for(t=A.ai(a1.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),r=u.f,s=s.i("i.E"),q=u.N,p=u.z,o=u.t,n=a==null;t.j();){m=t.d
if(m==null)m=s.a(m)
l=m.h(0,"month")
k=!1
if(r.b(l)){if(l.h(0,c)!=null){k=A.r(l.h(0,b))
k=(k==null?0:k)>0||J.o(m.h(0,"state"),"milking")}j=l}else j=null
if(k){k=m.h(0,"id")
m=A.bu(m)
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
e=d}a0.push(A.t(["id",k,"name",m,"ml",i,"feed_p",h,"other_p",g,"milk_p",f,"profit_p",e],q,p))}}B.b.L(a0,new A.hY())
return a0},
qZ(a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a="fat_x100",a0=u.N,a1=A.P(a0,u.bZ)
for(t=A.ai(a2.h(0,"milk_tests")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
a1.a2(A.f(r.h(0,"work_date")),new A.i3()).a2(A.f(r.h(0,"source")),new A.i4(r))}t=A.c([],u.X)
for(s=new A.a_(a1,a1.$ti.i("a_<1,2>")).gn(0),r=u.z,q=u.P,p=u.g;s.j();){o=s.d
n=o.a
m=o.b
l=m.h(0,"own")
k=m.h(0,"centre")
j=p.a(a2.h(0,"milk_days"))
j=J.L(j==null?B.h:j,q)
i=j.$ti
i=A.aC(new A.D(j,i.i("z(i.E)").a(new A.i5(o)),i.i("D<i.E>")),q)
j=i==null?b:J.H(i,"sold")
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
if(typeof e!=="number")return A.ar(e)
m=c-e
break A}m=b
break A}t.push(A.t(["on",n,"own",l,"centre",k,"sold_ml",j,"fat_gap_x100",m],a0,r))}return t},
qQ(a,b){var t,s,r,q,p,o,n,m,l="farm/calf",k=A.f(b.h(0,"id")),j=u.X,i=A.c([],j),h=new A.hM(i),g=A.hH(a,b.h(0,"mother_id")),f=A.B(b.h(0,"born_on")),e=$.a?"\u099c\u09a8\u09cd\u09ae":"Born"
if(g==null)t=null
else{t="\u09ae\u09be "+A.bu(g)
s="Mother "+A.bu(g)
t=$.a?t:s}h.$4(f,l,e,t)
for(f=A.i2(a,k),e=f.length,t=u.s,r=0;r<f.length;f.length===e||(0,A.F)(f),++r){q=f[r]
s=A.f(q.h(0,"served_on"))
p=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
o=A.c([],t)
n=A.B(q.h(0,"sire"))
if(n!=null)o.push(n)
o.push(A.nW(A.f(q.h(0,"state"))))
h.$4(s,"farm/semen-straw",p,B.b.N(o,", "))}if(!B.b.Y(A.hE(b,"calve"),new A.hN(b))){f=A.B(b.h(0,"calved_on"))
h.$3(f,l,$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved")}for(f=A.ai(b.h(0,"events")),e=f.$ti,f=new A.l(f,f.gk(0),e.i("l<i.E>")),e=e.i("i.E");f.j();){t=f.d
if(t==null)t=e.a(t)
m=A.nT(t)
h.$4(A.f(t.h(0,"on")),m.a,m.b,m.c)}for(f=A.ai(a.h(0,"holds")),e=f.$ti,f=new A.l(f,f.gk(0),e.i("l<i.E>")),e=e.i("i.E");f.j();){t=f.d
if(t==null)t=e.a(t)
if(J.o(t.h(0,"animal_id"),k)){s=A.f(t.h(0,"starts_on"))
p=$.a?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
h.$4(s,"farm/syringe",p,A.B(t.h(0,"medicine")))}}j=A.c([],j)
f=A.c([],u.aV)
for(e=A.e1(i,0,u.P),t=J.a2(e.a),s=e.b,e=new A.av(t,s,A.E(e).i("av<1>"));e.j();){p=e.c
p=p>=0?new A.w(s+p,t.gm()):A.a4(A.ad())
f.push(new A.w(p.a,p.b))}B.b.L(f,new A.hO())
e=f.length
r=0
for(;r<f.length;f.length===e||(0,A.F)(f),++r)j.push(f[r].b)
return j},
qX(a){var t,s,r,q,p,o,n,m,l=(B.a.bz(a,100,500)-100)/400,k=A.c([],u.cZ)
for(t=A.e1(B.dm,0,u.a6),s=J.a2(t.a),r=t.b,t=new A.av(s,r,A.E(t).i("av<1>"));t.j();){q=t.c
q=q>=0?new A.w(r+q,s.gm()):A.a4(A.ad())
p=q.a
o=q.b
q=o.a
if(!(p>=0&&p<9))return A.h(B.F,p)
n=B.F[p]
m=o.b
k.push(new A.dn(q+(n.a-q)*l,m+(n.b-m)*l))}return k},
qS(a){var t,s,r,q,p,o,n=A.c([],u.X)
for(t=A.ai(a.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E"),r=u.P,q=u.g;t.j();){p=t.d
if(p==null)p=s.a(p)
o=!1
if(J.o(p.h(0,"sex"),"m"))if(!J.o(p.h(0,"state"),"calf"))if(p.h(0,"lot")!=null){o=q.a(a.h(0,"services"))
o=J.L(o==null?B.h:o,r)
o=o.Y(o,new A.hT(p))}else o=!0
if(o)n.push(new A.hU(a,p).$0())}return n},
qM(a,b){var t,s,r=B.f.b9(b,"animal:")?B.f.ag(b,7):null,q=A.b_(B.f.aE(b))
if(q==null||q==="")return null
t=A.ai(a.h(0,"animals"))
s=t.$ti
return A.aC(new A.D(t,s.i("z(i.E)").a(new A.hG(r,q)),s.i("D<i.E>")),u.P)},
e_(a){var t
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
nU(a){var t
A:{t="farm/calf"
if("high"===a||"low"===a||"milk"===a){t="farm/milk-can"
break A}if("heifer"===a){t="farm/heifer"
break A}if("calf"===a)break A
if("fattening"===a){t="farm/bull"
break A}if("pregnant"===a)break A
t="farm/cow"
break A}return t},
nW(a){var t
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
nX(a){var t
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
nS(a){var t
switch(a){case"easy":t=$.a?"\u09a8\u09bf\u099c\u09c7 \u09a8\u09bf\u099c\u09c7":"By herself"
break
case"helped":t=$.a?"\u09b8\u09be\u09b9\u09be\u09af\u09cd\u09af \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"With help"
break
default:t=$.a?"\u0995\u09a0\u09bf\u09a8, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"Hard, with a vet"
break}return t},
qK(a){var t
switch(a){case"father":t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ac\u09be\u09ac\u09be":"This bull is her father"
break
case"son":t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09bf\u099c\u09c7\u09b0 \u09ac\u09be\u099b\u09c1\u09b0":"This bull is her own son"
break
case"brother":t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09ad\u09be\u0987":"This bull is her brother"
break
default:t=$.a?"\u098f\u0987 \u09b7\u09be\u0981\u09a1\u09bc \u09a4\u09be\u09b0 \u09a8\u09be\u09a8\u09be":"This bull is her mother's father"
break}return t},
nV(a){var t
switch(a){case"lf":t=$.a?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09ac\u09be\u0981":"Front left"
break
case"rf":t=$.a?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09a1\u09be\u09a8":"Front right"
break
case"lr":t=$.a?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09ac\u09be\u0981":"Rear left"
break
default:t=$.a?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09a1\u09be\u09a8":"Rear right"
break}return t},
mq(a){var t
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
qJ(a){var t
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
qL(a){var t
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
nT(a){var t,s,r,q,p,o,n=null,m="farm/cow",l="farm/calf"
switch(a.h(0,"kind")){case"heat":t=$.a?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"In heat"
s=A.c([],u.s)
if(typeof a.h(0,"time")=="string")s.push(A.op(A.f(a.h(0,"time"))))
r=u.g.a(a.h(0,"signs"))
r=J.a2(r==null?B.h:r)
while(r.j())s.push(A.nX(A.j(r.gm())))
t=new A.u(m,t,B.b.N(s,", "))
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
t=new A.u("ui/warning",t,A.B(a.h(0,"note")))
break
case"calve":t=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved"
s=A.nS(A.j(a.h(0,"ease")))
r=A.r(a.h(0,"alive"))
r=A.y(A.A(r==null?0:r),n)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be \u099c\u09c0\u09ac\u09bf\u09a4"
q=A.j(a.h(0,"alive"))+" alive"
t=new A.u(l,t,B.b.N(A.c([s,$.a?r:q],u.s),", "))
break
case"dry":t=new A.u("farm/milk-can",$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",n)
break
case"wean":t=new A.u(l,$.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",n)
break
case"weight":t="\u0993\u099c\u09a8 "+A.aj(A.e(a.h(0,"g")))
s="Weight "+A.aj(A.e(a.h(0,"g")))
t=$.a?t:s
if(J.o(a.h(0,"guess"),!0))s=$.a?"\u09ab\u09bf\u09a4\u09be\u09af\u09bc, \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995":"By tape, a guess"
else s=n
s=new A.u("farm/weigh",t,s)
t=s
break
case"score":t="\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be "+A.a6(A.e(a.h(0,"x100")),2,n)
s="Body condition "+A.a6(A.e(a.h(0,"x100")),2,n)
t=new A.u(m,$.a?t:s,n)
break
case"udder":t=$.a?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test"
s=A.c([],u.s)
for(p=0;p<4;++p){o=B.H[p]
if(!J.o(a.h(0,o),0))s.push(A.nV(o)+" "+A.mq(A.r(a.h(0,o))))}t=new A.u("farm/drinker",t,B.b.N(s,", "))
break
default:t=new A.u("ui/info",A.jE(A.j(a.h(0,"kind"))),A.B(a.h(0,"reason")))
break}return t},
hD:function hD(a){this.a=a},
i1:function i1(){},
hW:function hW(a){this.a=a},
hI:function hI(){},
hJ:function hJ(a,b){this.a=a
this.b=b},
hL:function hL(){},
hZ:function hZ(a){this.a=a},
i_:function i_(){},
hF:function hF(){},
hX:function hX(a){this.a=a},
hK:function hK(a){this.a=a},
hP:function hP(){},
hQ:function hQ(){},
i6:function i6(a){this.a=a},
i7:function i7(a){this.a=a},
hY:function hY(){},
i3:function i3(){},
i4:function i4(a){this.a=a},
i5:function i5(a){this.a=a},
hM:function hM(a){this.a=a},
hN:function hN(a){this.a=a},
hO:function hO(){},
hT:function hT(a){this.a=a},
hU:function hU(a,b){this.a=a
this.b=b},
hR:function hR(a){this.a=a},
hV:function hV(a){this.a=a},
hS:function hS(a){this.a=a},
hG:function hG(a,b){this.a=a
this.b=b},
o2(a){var t,s,r,q,p,o="weight_g",n=u.P,m=n.a(a.h(0,"figures")),l=A.r(m.h(0,"avg_g")),k=A.B(m.h(0,"avg_on"))
if(l==null||k==null)return null
t=A.c([],u.X)
s=u.g.a(a.h(0,"days"))
s=J.L(s==null?B.h:s,n)
r=s.$ti
s=new A.l(s,s.gk(0),r.i("l<i.E>"))
r=r.i("i.E")
while(s.j()){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,o)!=null)t.push(q)}p=A.aC(t,n)
if(p==null||J.o(p.h(0,"on"),k))return null
n=u.t
t=A.c([l-A.e(p.h(0,o)),10],n)
s=A.f(p.h(0,"on"))
n=A.c([B.a.t(A.x(k+"T00:00:00Z").M(A.x(s+"T00:00:00Z")).a,864e8)],n)
return A.C(A.m(t),A.m(n))},
r1(a,b){return b==="gain_x10"?A.o2(a):A.r(u.P.a(a.h(0,"figures")).h(0,b))},
r0(b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="sold_g",f=null,e="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09b9\u0993\u09af\u09bc\u09be \u0993\u099c\u09a8",d="Weight sold",c="placed",b="All costs",a="live_g",a0="\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8",a1="Weight in the shed",a2=u.P,a3=a2.a(b1.h(0,"figures")),a4=new A.id(a3),a5=A.B(a3.h(0,"basis_on")),a6=a4.$1("left"),a7=a4.$1("avg_g"),a8=new A.i8(a5,b1),a9=a4.$1("feed_g"),b0=a8.$1("feed_g")
if(typeof a9!=="number")return a9.a5()
if(typeof b0!=="number")return A.ar(b0)
t=a9-b0
b0=a8.$1("dead")
if(typeof b0!=="number")return A.ar(b0)
a9=a8.$1("culled")
if(typeof a9!=="number")return A.ar(a9)
s=a6+b0+a9
a9=a4.$1(g)
b0=s*a7
if(typeof a9!=="number")return a9.aa()
r=a9+b0
q=A.f(b1.h(0,"placed_on"))
a9=a5==null
p=a9?a4.$1("age_days"):B.a.t(A.x(a5+"T00:00:00Z").M(A.x(q+"T00:00:00Z")).a,864e8)
o=new A.ic()
if(a9)n=""
else{a9=" ("+A.Q(a5)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4)"
m=" (until "+A.Q(a5)+")"
n=$.a?a9:m}a9=u.cI
m=A.c([],a9)
l=a4.$1(g)
if(typeof l!=="number")return l.X()
if(l>0)m.push(o.$3(e,d,A.aj(a4.$1(g))))
if(s>0&&a7>0)m.push(o.$3("\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8: "+A.y(A.A(s),f)+"\u099f\u09bf \xd7 "+A.y(A.A(a7),f)+" \u0997\u09cd\u09b0\u09be\u09ae","In the shed: "+A.y(A.A(s),f)+" \xd7 "+A.y(A.A(a7),f)+" g",A.aj(b0)))
switch(b2){case"fcr_x100":a2=A.c([o.$3("\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af"+n,"All feed"+n,A.aj(t))],a9)
B.b.D(a2,m)
a2=new A.w(a2,$.a?"\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964 \u09af\u09a4 \u0995\u09ae, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"All feed \xf7 all weight. Lower is better.")
break
case"epef":a2=u.t
b0=A.c([r],a2)
m=a4.$1(c)
if(typeof m!=="number")return m.cE()
l=A.c([m<1?1:a4.$1(c),10],a2)
l=A.a6(A.C(A.m(b0),A.m(l)),2,f)
b0=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
a9=A.c([o.$3("\u09ac\u09c7\u0981\u099a\u09c7 \u09a5\u09be\u0995\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u0993\u099c\u09a8, \u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7","Weight for each bird placed",l+" "+b0),o.$3("\u09ac\u09af\u09bc\u09b8"+n,"Age"+n,A.ab(p))],a9)
if(r>0){b0=A.c([t,100],a2)
a2=A.c([r],a2)
a2=A.C(A.m(b0),A.m(a2))
a2=a2
a2.toString
a9.push(o.$3("\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af","Feed for 1 kg",A.je("fcr_x100",a2)))}a2=new A.w(a9,$.a?"\u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09b0 \u0993\u099c\u09a8 (\u0995\u09c7\u099c\u09bf) \xd7 \u09e7\u09e6,\u09e6\u09e6\u09e6 \xf7 (\u09ac\u09af\u09bc\u09b8 \xd7 \u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af)\u0964 \u09af\u09a4 \u09ac\u09c7\u09b6\u09bf, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"Weight for each bird placed (kg) \xd7 10,000 \xf7 (age \xd7 feed for 1 kg). Higher is better.")
break
case"death_x10":a2=A.c([o.$3("\u09ae\u09b0\u09c7\u099b\u09c7","Died",A.y(A.A(a4.$1("dead")),f)),o.$3("\u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2","Placed",A.y(A.A(a4.$1(c)),f))],a9)
a2=new A.w(a2,$.a?"\u09ae\u09b0\u09c7\u099b\u09c7 \xf7 \u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2 \xd7 \u09e7\u09e6\u09e6\u0964 \u09ac\u09be\u09a4\u09bf\u09b2 \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"Died \xf7 placed \xd7 100. Culled birds are not in it.")
break
case"gain_x10":a9=A.c([],a9)
b0=u.g.a(b1.h(0,"days"))
a2=J.L(b0==null?B.h:b0,a2)
b0=a2.$ti
m=b0.i("z(i.E)").a(new A.ib())
a2=a2.gn(a2)
b0=new A.aF(a2,m,b0.i("aF<i.E>"))
while(b0.j()){m=a2.gm()
l=A.Q(A.f(m.h(0,"on")))
m=A.y(A.A(A.e(m.h(0,"weight_g"))),f)
k=$.a?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
a9.push(new A.cd(m+" "+k,l))}a2=new A.w(a9,$.a?"(\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u2212 \u09aa\u09cd\u09b0\u09a5\u09ae \u0993\u099c\u09a8) \xf7 \u09ae\u09be\u099d\u09c7\u09b0 \u09a6\u09bf\u09a8\u0964":"(Last weight \u2212 first weight) \xf7 the days between.")
break
case"cost_per_kg_p":a2=A.c([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.X(a4.$1("cost_p"),!0))],a9)
a9=a4.$1(g)
if(typeof a9!=="number")return a9.X()
if(a9>0)a2.push(o.$3(e,d,A.aj(a4.$1(g))))
a9=a4.$1(a)
if(typeof a9!=="number")return a9.X()
if(a9>0)a2.push(o.$3(a0,a1,A.aj(a4.$1(a))))
a2=new A.w(a2,$.a?"\u09ae\u09cb\u099f \u0996\u09b0\u099a \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964":"All costs \xf7 all weight.")
break
default:a2=A.c([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.X(a4.$1("cost_p"),!0)),o.$3("\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09a5\u09c7\u0995\u09c7 \u098f\u09b8\u09c7\u099b\u09c7","Came in from sales",A.X(a4.$1("income_p"),!0)),o.$3(a0,a1,A.aj(a4.$1(a)))],a9)
a2=new A.w(a2,$.a?"(\u09ae\u09cb\u099f \u0996\u09b0\u099a \u2212 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u099f\u09be\u0995\u09be) \xf7 \u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8\u0964 \u098f\u0996\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09af\u09be \u0996\u09b0\u099a \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac, \u09b8\u09be\u09ae\u09a8\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"(All costs \u2212 money from sales) \xf7 weight in the shed. Costs until now; the feed to come is not in it.")
break}j=a2.a
a9=A.r1(b1,b2)
b0=A.c([],u.o)
for(m=j.length,l=u.N,i=0;i<j.length;j.length===m||(0,A.F)(j),++i){h=j[i]
b0.push(A.t(["what",h.b,"value",h.a],l,l))}return A.t(["value",a9,"lines",b0,"rule",a2.b],l,u.z)},
id:function id(a){this.a=a},
i8:function i8(a,b){this.a=a
this.b=b},
i9:function i9(a){this.a=a},
ia:function ia(a){this.a=a},
ic:function ic(){},
ib:function ib(){},
rd(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.E(a1),c=u.N,b=A.mA(new A.a8(a1,d.i("a8<1>")),c),a=A.E(a2)
b.D(0,new A.a8(a2,a.i("a8<1>")))
t=A.c([],u.dY)
for(s=a0.length,r=0;r<a0.length;a0.length===s||(0,A.F)(a0),++r){q=a0[r]
if(b.ae(0,q.a[0].gak()))t.push(q)}s=u.s
p=A.c([],s)
for(o=a0.length,r=0;r<a0.length;a0.length===o||(0,A.F)(a0),++r){q=a0[r]
if(!B.b.v(t,q))p.push(q.a[1])}n=new A.iJ(p)
if(t.length===0)return n.$1(B.ee)
m=new A.iL(t)
o=A.c([],u.n)
for(l=t.length,r=0;r<t.length;t.length===l||(0,A.F)(t),++r)o.push(t[r].a[3])
k=m.$3(o,a1,a2)
if(k==null){t=A.c([],s)
for(d=new A.a_(a1,d.i("a_<1,2>")).gn(0),s=u.S;d.j();){p=d.d
j=p.a
if(m.$3(o,A.t([j,p.b],c,s),B.p)==null)t.push(j)}for(d=new A.a_(a2,a.i("a_<1,2>")).gn(0);d.j();){a=d.d
j=a.a
if(m.$3(o,B.p,A.t([j,a.b],c,s))==null)t.push(j)}if(t.length!==0)d=t
else{d=A.a0(b,c)
if(b.a===0)d.push("together")}return n.$1(d)}d=u.S
b=A.P(c,d)
for(a=u.Z,s=A.e1(t,0,a),o=J.a2(s.a),l=s.b,s=new A.av(o,l,A.E(s).i("av<1>")),i=J.O(k);s.j();){h=s.c
h=h>=0?new A.w(l+h,o.gm()):A.a4(A.ad())
b.l(0,h.b.a[1],B.A.cz(i.h(k,h.a)*1e5))}b.cw(0,new A.iB())
s=b.$ti
g=new A.a_(b,s.i("a_<1,2>")).an(0,new A.iC()).a
o=b.h(0,g)
o.toString
b.l(0,g,o+1e5-new A.a9(b,s.i("a9<2>")).G(0,0,new A.iD(),d))
a=A.P(c,a)
for(s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r){q=t[r]
a.l(0,q.a[1],q)}f=new A.iK(b,a)
t=a.$ti.i("a9<2>")
e=new A.ba(new A.D(new A.a9(a,t),t.i("z(p.E)").a(new A.iE(b)),t.i("D<p.E>")),t.i("al<d>(p.E)").a(new A.iF()),t.i("ba<p.E,al<d>>")).an(0,new A.iG())
t=f.$1(new A.iH())
d=A.P(c,d)
for(c=e.gn(e);c.j();){a=c.gm()
d.l(0,a,f.$1(new A.iI(a)))}return new A.cg([B.dP,b,d,t,p])},
rc(a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a6.length,a1=a7.length,a2=2*a1,a3=a0+a2,a4=A.c([],u.gy),a5=A.c([],u.t)
for(t=A.e1(a7,0,u.cs),s=J.a2(t.a),r=t.b,t=new A.av(s,r,A.E(t).i("av<1>")),q=a0+a1,p=a3+1,o=u.W;t.j();){n=t.c
n=n>=0?new A.w(r+n,s.gm()):A.a4(A.ad())
m=n.a
l=n.b
k=l.a
j=l.b
n=J.aK(k)
i=n.G(k,Math.abs(j),new A.ix(),o)
h=j<0?-1:1
g=h/(i===0?1:i)
f=A.aS(p,0,!1,o)
for(e=0;e<a0;++e)B.b.l(f,e,n.h(k,e)*g)
if(!l.c){n=g<0?-1:1
B.b.l(f,a0+m,n)}n=q+m
B.b.l(f,n,1)
B.b.l(f,a3,j*g)
B.b.q(a4,f)
B.b.q(a5,n)}d=new A.iA(a1,a5,a4,a3)
t=A.a0(A.aS(q,0,!1,o),o)
B.b.D(t,A.aS(a1,1,!1,o))
d.$2(t,q)
t=new A.iz(a1,a5,a0,a4,a3).$0()
if(typeof t!=="number")return t.X()
if(t>1e-7)return null
for(m=0;m<a1;++m){if(!(m<a5.length))return A.h(a5,m)
if(a5[m]<q)continue
for(t=a4.length,e=0;e<q;++e){if(!(m<t))return A.h(a4,m)
s=a4[m]
if(!(e<s.length))return A.h(s,e)
if(Math.abs(s[e])>1e-7){A.ob(a4,m,e)
B.b.l(a5,m,e)
break}}}c=B.b.G(a6,1,new A.iy(),o)
t=A.c([],u.n)
for(s=a6.length,b=0;b<a6.length;a6.length===s||(0,A.F)(a6),++b)t.push(a6[b]/c)
B.b.D(t,A.aS(a2,0,!1,o))
d.$2(t,q)
a=A.aS(a0,0,!1,o)
for(m=0;m<a1;++m){if(!(m<a5.length))return A.h(a5,m)
a2=a5[m]
if(a2<a0){if(!(m<a4.length))return A.h(a4,m)
t=a4[m]
if(!(a3<t.length))return A.h(t,a3)
B.b.l(a,a2,t[a3])}}return a},
ob(a,b,c){var t,s,r,q,p,o,n
if(!(b>=0&&b<a.length))return A.h(a,b)
t=a[b]
if(!(c>=0&&c<t.length))return A.h(t,c)
s=t[c]
r=0
for(;;){t=a.length
if(!(b<t))return A.h(a,b)
q=a[b]
if(!(r<q.length))break
B.b.l(q,r,q[r]/s);++r}for(p=0;p<t;++p){if(!(p<t))return A.h(a,p)
q=a[p]
if(!(c<q.length))return A.h(q,c)
o=q[c]
if(p===b||o===0)continue
r=0
for(;;){t=a.length
if(!(p<t))return A.h(a,p)
q=a[p]
if(!(r<q.length))break
n=q[r]
if(!(b<t))return A.h(a,b)
t=a[b]
if(!(r<t.length))return A.h(t,r)
B.b.l(q,r,n-o*t[r]);++r}}},
iJ:function iJ(a){this.a=a},
iL:function iL(a){this.a=a},
iP:function iP(a,b){this.a=a
this.b=b},
iM:function iM(a){this.a=a},
iN:function iN(a){this.a=a},
iO:function iO(a){this.a=a},
iB:function iB(){},
iC:function iC(){},
iD:function iD(){},
iK:function iK(a,b){this.a=a
this.b=b},
iE:function iE(a){this.a=a},
iF:function iF(){},
iG:function iG(){},
iH:function iH(){},
iI:function iI(a){this.a=a},
ix:function ix(){},
iA:function iA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iz:function iz(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iy:function iy(){},
d0(a,b,c){var t,s,r=u.g.a(a.h(0,b))
if(r==null)r=B.h
t=u.P
r=J.L(r,t)
s=r.$ti
return A.aC(new A.D(r,s.i("z(i.E)").a(new A.jG(c)),s.i("D<i.E>")),t)},
mL(a,b){var t,s,r,q="name",p=b.h(0,"about")
if(p==null)return null
t=A.d0(a,"batches",p)
if(t!=null){s=A.d0(a,"units",t.h(0,"unit_id"))
s=s==null?null:s.h(0,q)
return A.j(s==null?t.h(0,q):s)}r=A.hH(a,p)
if(r!=null)return A.bu(r)
s=A.d0(a,"units",p)
if(s==null)s=A.d0(a,"items",p)
if(s==null)s=A.d0(a,"parties",p)
return A.B(s==null?null:s.h(0,q))},
bu(a){var t,s,r="born_on",q=a.h(0,"name"),p=a.h(0,"tag")
A:{if(typeof q=="string"){t=q
break A}if(typeof p=="string"){t="\u099f\u09cd\u09af\u09be\u0997 "+p
s="Tag "+p
t=$.a?t:s
break A}if(a.h(0,r)==null)t=A.jE(A.j(a.h(0,"state")))
else{t=A.Q(A.j(a.h(0,r)))+"-\u098f\u09b0 \u09ac\u09be\u099b\u09c1\u09b0"
s="Calf of "+A.Q(A.j(a.h(0,r)))
t=$.a?t:s}break A}return t},
rR(a,b){var t,s,r,q,p
switch(a){case"dead":t="\u098f\u0995 \u09a6\u09bf\u09a8\u09c7 "+A.y(A.A(b),null)+"\u099f\u09bf \u09ae\u09b0\u09c7\u099b\u09c7"
s=A.y(A.A(b),null)+" died in one day"
t=$.a?t:s
break
case"water_high":t=$.a?"\u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a4\u09c1\u09b2\u09a8\u09be\u09af\u09bc \u09aa\u09be\u09a8\u09bf \u09ac\u09c7\u09b6\u09bf":"much water for the feed"
break
default:t=B.eN.h(0,a)
if(t==null)t="\u09a1\u09bf\u09ae"
s=-b
r=u.t
q=A.c([s],r)
p=A.c([10],r)
p=t+" "+A.y(A.A(A.C(A.m(q),A.m(p))),null)+"% \u0995\u09ae"
s=A.c([s],r)
r=A.c([10],r)
r=a+" down "+A.C(A.m(s),A.m(r))+"%"
t=$.a?p:r
break}return t},
ov(a){var t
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
ou(a){var t,s
A:{if(a>0){t="\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u0986\u09b0 "+A.ab(a)
s=A.ab(a)+" to calving"
t=$.a?t:s
break A}if(0===a){t=$.a?"\u0986\u099c \u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8":"she is due today"
break A}t=-a
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.ab(t)+" \u0986\u0997\u09c7 \u0997\u09c7\u099b\u09c7, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8"
t=A.ab(t)+" over, tell the vet"
if($.a)t=s
break A}return t},
mM(a2,a3){var t,s,r,q,p,o,n=null,m="due_on",l="farm/chick",k="on",j="title",i="farm/milk-can",h="farm/calf",g="ui/warning",f="what",e="farm/feed-sack",d="farm/vial",c="until",b="today",a=A.r(a3.h(0,"n")),a0=A.mL(a2,a3),a1=new A.jH()
switch(a3.h(0,"kind")){case"daily":t=new A.u("ui/note-pencil",a1.$2($.a?"\u0986\u099c\u0995\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09bf\u0996\u09c1\u09a8":"write today",a0),n)
break
case"missing":t=a===1
if(t){s=A.Q(A.f(a3.h(0,m)))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.Q(A.f(a3.h(0,m)))+" is not written"
s=$.a?s:r}else{a.toString
s=A.y(A.A(a),n)+" \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.ab(a)+" not written"
s=$.a?s:r}s=a1.$2(s,a0)
if(t)t=n
else{t=A.Q(A.f(a3.h(0,m)))+" \u09a5\u09c7\u0995\u09c7"
r="since "+A.Q(A.f(a3.h(0,m)))
t=$.a?t:r}t=new A.u("ui/calendar-blank",s,t)
break
case"weigh":t=new A.u("farm/weigh",a1.$2($.a?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8":"time to weigh",a0),n)
break
case"widen":t=new A.u("farm/brooder",a1.$2($.a?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0\u09c7\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u09ac\u09be\u09a1\u09bc\u09be\u09a8":"widen the brooder",a0),n)
break
case"light":t=a==null
s="\u0986\u099c \u09a5\u09c7\u0995\u09c7 \u0986\u09b2\u09cb "+A.ml(t?0:a)
r=A.ml(t?0:a)+" of light from today"
t=a1.$2($.a?s:r,a0)
t=new A.u("farm/light",t,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u0986\u09b2\u09cb\u09b0 \u09b8\u09c2\u099a\u09bf \u09a5\u09c7\u0995\u09c7":"from your light plan")
break
case"rest":t=new A.u("farm/shed",a1.$2($.a?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7, \u09b6\u09c7\u09a1 \u09a4\u09c8\u09b0\u09bf \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"it has rested, see if it is ready",a0),n)
break
case"book":a.toString
t="\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ac\u09c1\u0995\u09bf\u0982 \u09a6\u09bf\u09a8: "+A.y(A.A(a),n)+"\u099f\u09bf"
s="Order the chicks: "+A.y(A.A(a),n)
t=$.a?t:s
s="\u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8 "+A.Q(A.j(a3.h(0,k)))
r="to come on "+A.Q(A.j(a3.h(0,k)))
t=new A.u(l,t,$.a?s:r)
break
case"place":a.toString
t="\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.y(A.A(a),n)+"\u099f\u09bf"
s="day of the planned chicks: "+A.y(A.A(a),n)
t=new A.u(l,a1.$2($.a?t:s,a0),n)
break
case"candle":a.toString
t="\u09a1\u09bf\u09ae \u0986\u09b2\u09cb\u09af\u09bc \u09a7\u09b0\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: "+A.y(A.A(a),n)+"\u099f\u09bf"
s="Look through the eggs: "+A.y(A.A(a),n)
t=$.a?t:s
t=new A.u("farm/candle-egg",t,A.B(a3.h(0,j)))
break
case"hatch":a.toString
t="\u0986\u099c \u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09cb\u099f\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.y(A.A(a),n)+"\u099f\u09bf \u09a1\u09bf\u09ae"
s="Day of hatching: "+A.y(A.A(a),n)+" eggs"
t=$.a?t:s
t=new A.u("farm/hatch",t,A.B(a3.h(0,j)))
break
case"milk":if(J.o(a3.h(0,"task"),"milk:am"))t=$.a?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the morning milk"
else t=$.a?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the evening milk"
a.toString
s=A.y(A.A(a),n)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0 \u09a6\u09c1\u09a7\u09c7"
r=a===1?"1 cow in milk":A.y(A.A(a),n)+" cows in milk"
t=new A.u(i,t,$.a?s:r)
break
case"heat":t=a1.$2($.a?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"watch for heat",a0)
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.Q(A.j(a3.h(0,k)))
r="expected on "+A.Q(A.j(a3.h(0,k)))
t=new A.u("farm/cow",t,$.a?s:r)
break
case"return":t=a1.$2($.a?"\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 \u09ab\u09bf\u09b0\u09c7 \u0997\u09b0\u09ae \u09b9\u09b2\u09cb \u0995\u09bf?":"did she come back into heat?",a0)
t=new A.u("farm/semen-straw",t,$.a?"\u09b8\u0995\u09be\u09b2-\u09ac\u09bf\u0995\u09be\u09b2 \u09a6\u09c7\u0996\u09c1\u09a8":"look in the morning and evening")
break
case"pregnancy":t=a1.$2($.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be\u09b0 \u09b8\u09ae\u09af\u09bc":"time for the pregnancy test",a0)
a.toString
s="\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 "+A.ab(a)
r=A.ab(a)+" after the service"
t=new A.u("ui/stethoscope",t,$.a?s:r)
break
case"dry":t=a1.$2($.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc":"time to dry her off",a0)
a.toString
t=new A.u(i,t,A.ou(a))
break
case"calve":t=a1.$2($.a?"\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09aa\u09cd\u09b0\u09b8\u09cd\u09a4\u09c1\u09a4\u09bf \u09a8\u09bf\u09a8":"make ready for calving",a0)
a.toString
t=new A.u(h,t,A.ou(a))
break
case"placenta":t=a1.$2($.a?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7 \u0995\u09bf?":"is the afterbirth out?",a0)
t=new A.u(g,t,$.a?"\u09e8\u09ea \u0998\u09a3\u09cd\u099f\u09be\u09af\u09bc \u09a8\u09be \u09aa\u09a1\u09bc\u09b2\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a1\u09be\u0995\u09c1\u09a8":"call the vet if it is not out after 24 hours")
break
case"calf":t=A.c([],u.s)
s=u.j
if(J.c2(s.a(a3.h(0,f)),"colostrum"))t.push($.a?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7":"first milk")
if(J.c2(s.a(a3.h(0,f)),"navel"))t.push($.a?"\u09a8\u09be\u09ad\u09bf\u09b0 \u09af\u09a4\u09cd\u09a8":"care of the navel")
t=a1.$2(B.b.N(t,$.a?" \u0993 ":" and "),a0)
t=new A.u(h,t,$.a?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be\u099b\u09c1\u09b0, \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"newborn, write it when it is done")
break
case"wean":t=a1.$2($.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb\u09b0 \u09ac\u09af\u09bc\u09b8 \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"old enough to wean",a0)
a.toString
s="\u09ac\u09af\u09bc\u09b8 "+A.ab(a)
r=A.ab(a)+" old"
t=new A.u(h,t,$.a?s:r)
break
case"milk_drop":a.toString
t="\u09a6\u09c1\u09a7 "+A.y(A.A(a),n)+"% \u0995\u09ae\u09c7\u099b\u09c7"
s="milk is down by "+A.y(A.A(a),n)+"%"
t=a1.$2($.a?t:s,a0)
t=new A.u("ui/trend-down",t,$.a?"\u0997\u09be\u09ad\u09c0\u099f\u09bf\u0995\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: \u0996\u09be\u0993\u09af\u09bc\u09be, \u09aa\u09be\u09a8\u09bf, \u0993\u09b2\u09be\u09a8, \u099c\u09cd\u09ac\u09b0":"look at her: feed, water, udder, fever")
break
case"feed_low":t=A.j(a0)
if(a===0){s=t+" \u09b6\u09c7\u09b7"
t+=" has run out"
r=$.a
if(r)t=s
s=r}else{a.toString
s=t+" \u0986\u09b0 "+A.y(A.A(a),n)+" \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7"
t=t+" lasts "+A.ab(a)
r=$.a
if(r)t=s
s=r}t=new A.u(e,t,s?"\u0997\u09a4 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09a7\u09b0\u09c7":"at the use of the last 7 days")
break
case"hold_ends":t=A.c([],u.m)
for(s=u.j,r=J.a2(s.a(a3.h(0,f)));r.j();)t.push(B.eM.h(0,r.gm()))
t=B.b.N(t," \u0993 ")+" \u0986\u099c \u09a5\u09c7\u0995\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7"
s=J.pG(s.a(a3.h(0,f))," and ")+" may be sold from today"
t=a1.$2($.a?t:s,a0)
t=new A.u(d,t,$.a?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"The withdrawal period is over")
break
case"signal":t=a1.$2($.a?"\u09b8\u09cd\u09ac\u09be\u09ad\u09be\u09ac\u09bf\u0995\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u0986\u09b2\u09be\u09a6\u09be":"not as usual",a0)
s=A.c([],u.s)
for(r=J.L(u.j.a(a3.h(0,f)),u.N),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<i.E>")),p=u.f,q=q.i("i.E");r.j();){o=r.d
if(o==null)o=q.a(o)
s.push(A.rR(o,A.e(p.a(a3.h(0,"change")).h(0,o))))}t=new A.u(g,t,B.b.N(s,", "))
break
case"vaccine":t="\u099f\u09bf\u0995\u09be: "+A.j(a3.h(0,j))
s="vaccine: "+A.j(a3.h(0,j))
t=a1.$2($.a?t:s,a0)
if(a3.h(0,c)==null)s=n
else{s=A.Q(A.j(a3.h(0,c)))+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7"
r="by "+A.Q(A.j(a3.h(0,c)))
s=$.a?s:r}s=new A.u(d,t,s)
t=s
break
case"stock_low":t=A.j(a0)
s=t+" \u0995\u09ae\u09c7 \u098f\u09b8\u09c7\u099b\u09c7"
t+=" is running low"
r=$.a
if(r)t=s
t=new A.u(e,t,r?"\u0986\u09aa\u09a8\u09be\u09b0 \u09a0\u09bf\u0995 \u0995\u09b0\u09be \u09b8\u09c0\u09ae\u09be\u09b0 \u09a8\u09bf\u099a\u09c7":"below the mark you set")
break
case"expires":a.toString
t=A.j(a0)
if(a<0){s=t+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7"
t+=" is out of date"
if($.a)t=s}else{s=t+"-\u098f\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u0986\u09b0 "+A.ab(a)
t=t+": "+A.ab(a)+" until it is out of date"
if($.a)t=s}t=new A.u(g,t,A.Q(A.j(a3.h(0,m))))
break
case"feed_step":t=u.j
s="\u0996\u09be\u09a6\u09cd\u09af \u09ac\u09a6\u09b2\u09c7\u09b0 \u09a6\u09bf\u09a8: "+A.ov(A.j(J.dO(t.a(a3.h(0,f)))))
t="change the feed: "+A.ov(A.j(J.dO(t.a(a3.h(0,f)))))
t=a1.$2($.a?s:t,a0)
t=new A.u(e,t,$.a?"\u0986\u09aa\u09a8\u09be\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09a5\u09c7\u0995\u09c7":"from your plan")
break
case"isolated":t=a1.$2($.a?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7":"the days apart are over",a0)
t=new A.u("ui/lock-key-open",t,$.a?"\u09b8\u09c1\u09b8\u09cd\u09a5 \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c7 \u09a6\u09b2\u09c7 \u09a8\u09bf\u09a8":"look at them before they go back")
break
case"arrives":t=new A.u("ui/truck",$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0 \u0986\u09b8\u09be\u09b0 \u0995\u09a5\u09be":"An order is to come",a0)
break
case"silage":t="\u09b8\u09be\u0987\u09b2\u09c7\u099c \u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.j(a3.h(0,j))
s="Time to open the silage: "+A.j(a3.h(0,j))
t=new A.u("farm/silage",$.a?t:s,n)
break
case"cut":t="\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be\u09b0 \u09b8\u09ae\u09af\u09bc: "+A.j(a3.h(0,j))
s="Time to cut: "+A.j(a3.h(0,j))
t=new A.u("farm/grass",$.a?t:s,n)
break
case"loan":a.toString
t="\u0995\u09bf\u09b8\u09cd\u09a4\u09bf "+A.X(a,!0)
s="Instalment of "+A.X(a,!0)
t=new A.u("ui/bank",$.a?t:s,a0)
break
case"safety":t=new A.u("ui/list-checks",$.a?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list of the week",n)
break
case"hot":t=A.aM(A.j(a3.h(0,k)),A.j(a2.h(0,b)))
a.toString
t=t+" \u0997\u09b0\u09ae "+A.a6(a,1,n)+"\xb0C"
s=A.aM(A.j(a3.h(0,k)),A.j(a2.h(0,b)))+" up to "+A.a6(a,1,n)+"\xb0C"
r=$.a
t=r?t:s
t=new A.u("ui/sun",t,r?"\u09aa\u09be\u09a8\u09bf \u09ac\u09be\u09a1\u09bc\u09be\u09a8, \u09ab\u09cd\u09af\u09be\u09a8 \u0993 \u09ac\u09be\u09a4\u09be\u09b8 \u09a6\u09c7\u0996\u09c1\u09a8, \u09a6\u09c1\u09aa\u09c1\u09b0\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u0995\u09ae\u09be\u09a8":"more water, see to fans and air, less feed at noon")
break
case"cold":t=A.aM(A.j(a3.h(0,k)),A.j(a2.h(0,b)))
a.toString
t=t+" \u09a0\u09be\u09a8\u09cd\u09a1\u09be "+A.a6(a,1,n)+"\xb0C"
s=A.aM(A.j(a3.h(0,k)),A.j(a2.h(0,b)))+" down to "+A.a6(a,1,n)+"\xb0C"
r=$.a
t=r?t:s
t=new A.u("ui/thermometer-simple",t,r?"\u09aa\u09b0\u09cd\u09a6\u09be, \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u0993 \u09b6\u09c1\u0995\u09a8\u09be \u09b2\u09bf\u099f\u09be\u09b0 \u09a6\u09c7\u0996\u09c1\u09a8":"see to curtains, brooder and dry litter")
break
default:t=new A.u("ui/check-circle",A.j(a3.h(0,j)),a0)
break}return t},
rw(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.f(a.h(0,"today")),g=A.c([],u.gd)
for(t=h+"T00:00:00Z",s=u.N,r=u.z,q=0;q<b;++q){p=B.f.A(A.x(t).F(864e8*q).E(),0,10)
o=A.b0(s,r)
o.D(0,a)
o.l(0,"today",p)
for(n=A.mN(o),m=n.length,l=0;l<n.length;n.length===m||(0,A.F)(n),++l){k=n[l]
if(!J.o(k.h(0,"due_on"),p)||J.o(k.h(0,"kind"),"missing")||J.o(k.h(0,"kind"),"feed_low"))continue
j=A.j(k.h(0,"task"))
i=A.B(k.h(0,"time"))
if(i==null)i="09:00"
B.b.q(g,new A.dt([p,j+"@"+p,i,A.mM(o,k).b]))}}B.b.L(g,new A.j4())
return A.ep(g,0,A.p8(60,"count",u.S),u.C).ap(0)},
uK(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="dead",f="culled",e="feed_g",d="eggs",c="milk_ml",b="cost_p",a="income_p",a0=u.Y.a(a1.h(0,"day"))
if(a0==null)a0=B.i
t=u.f
s=t.a(a1.h(0,"farm")).h(0,"settings")
r=new A.d2(t.b(s)?s:B.i)
q=new A.m1(a0)
p=A.mN(a1)
s=A.rw(a1,2)
o=A.a1(s)
n=o.i("z(1)").a(new A.m0(a1))
m=u.s
t=A.c([A.j(t.a(a1.h(0,"farm")).h(0,"name"))+", "+A.Q(A.f(a1.h(0,"today")))],m)
l=q.$1(g)
k=q.$1(f)
if(typeof l!=="number")return l.aa()
if(typeof k!=="number")return A.ar(k)
if(l+k>0){l=A.y(A.A(q.$1(g)),h)
k=q.$1(f)
if(typeof k!=="number")return k.X()
k=k>0?", \u09ac\u09be\u09a4\u09bf\u09b2 "+A.y(A.A(q.$1(f)),h)+"\u099f\u09bf":""
k="\u09ae\u09b0\u09c7\u099b\u09c7 "+l+"\u099f\u09bf"+k
l=A.y(A.A(q.$1(g)),h)
j=q.$1(f)
if(typeof j!=="number")return j.X()
j=j>0?", culled "+A.y(A.A(q.$1(f)),h):""
j="Died "+l+j
t.push($.a?k:j)}l=q.$1(e)
if(typeof l!=="number")return l.X()
if(l>0){l="\u0996\u09be\u09a6\u09cd\u09af "+r.b_(q.$1(e))
k="Feed "+r.b_(q.$1(e))
t.push($.a?l:k)}l=q.$1(d)
if(typeof l!=="number")return l.X()
if(l>0){l="\u09a1\u09bf\u09ae "+r.al(q.$1(d))
k="Eggs "+r.al(q.$1(d))
t.push($.a?l:k)}l=q.$1(c)
if(typeof l!=="number")return l.X()
if(l>0){l="\u09a6\u09c1\u09a7 "+A.aE(q.$1(c))
k="Milk "+A.aE(q.$1(c))
t.push($.a?l:k)}l=q.$1(b)
if(typeof l!=="number")return l.X()
if(l>0){l="\u0996\u09b0\u099a "+A.X(q.$1(b),!0)
k="Costs "+A.X(q.$1(b),!0)
t.push($.a?l:k)}l=q.$1(a)
if(typeof l!=="number")return l.X()
if(l>0){l="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.X(q.$1(a),!0)
k="Sales "+A.X(q.$1(a),!0)
t.push($.a?l:k)}if(p.length!==0){l=A.c([$.a?"\u0986\u099c \u09ac\u09be\u0995\u09bf:":"Still open:"],m)
for(k=p.length,i=0;i<p.length;p.length===k||(0,A.F)(p),++i)l.push("\u2022 "+A.mM(a1,p[i]).b)
B.b.D(t,l)}if(!new A.D(s,n,o.i("D<1>")).gC(0)){m=A.c([$.a?"\u0995\u09be\u09b2:":"Tomorrow:"],m)
for(s=B.b.gn(s),o=new A.aF(s,n,o.i("aF<1>"));o.j();)m.push("\u2022 "+s.gm().a[3])
B.b.D(t,m)}return B.b.N(t,"\n")},
jG:function jG(a){this.a=a},
jH:function jH(){},
j4:function j4(){},
m1:function m1(a){this.a=a},
m0:function m0(a){this.a=a},
qB(d2,d3,d4){var t,s,r,q,p,o,n,m,l=null,k="ui/note-pencil",j="dead",i="culled",h="water_ml",g="temp_c10",f="farm/weigh",e="weights",d="farm/chick",c="ui/calendar-check",b="kind",a="birds",a0="place_on",a1="farm/hatch",a2="name",a3="ui/hand-coins",a4="weight_g",a5="price_p",a6="ui/lock-key",a7="farm/milk-can",a8="cows",a9="amount_p",b0="note",b1="from",b2="owner",b3="farm/feed-sack",b4="farm/cow",b5="ui/warning",b6="farm/calf",b7="girth_cm",b8="animals",b9="group",c0="target_g",c1="farm/vial",c2="fat_x100",c3="ui/share-network",c4="farm/shed",c5="ui/check-circle",c6="ui/users-three",c7=new A.fK(d2),c8=new A.fJ(d4),c9=u.f,d0=c9.a(d2.h(0,"farm")).h(0,"settings"),d1=new A.d2(c9.b(d0)?d0:B.i)
d0=d4.h(0,"batch_id")
if(d0==null)d0=d4.h(0,"animal_id")
if(d0==null)d0=d4.h(0,"unit_id")
t=u.N
s=u.z
r=A.mL(d2,A.t(["about",d0],t,s))
q=new A.fG()
p=new A.fI(d4,c8)
A:{if("batch.daily"===d3){d0=$.a?"\u09a6\u09c8\u09a8\u09bf\u0995 \u09b9\u09bf\u09b8\u09be\u09ac":"Daily entry"
t="\u09ae\u09b0\u09c7\u099b\u09c7 "+A.y(A.A(c8.$1(j)),l)
s=A.y(A.A(c8.$1(j)),l)+" died"
t=A.c([r,$.a?t:s],u.m)
s=c8.$1(i)
if(typeof s!=="number")return s.X()
if(s>0){s="\u09ac\u09be\u09a4\u09bf\u09b2 "+A.y(A.A(c8.$1(i)),l)
o=A.y(A.A(c8.$1(i)),l)+" culled"
t.push($.a?s:o)}s=u.g.a(d4.h(0,"feed"))
c9=J.L(s==null?B.h:s,c9)
s=c9.$ti
c9=new A.l(c9,c9.gk(0),s.i("l<i.E>"))
s=s.i("i.E")
while(c9.j()){o=c9.d
t.push(d1.b_(A.e((o==null?s.a(o):o).h(0,"g"))))}if(d4.h(0,h)!=null)t.push(A.aE(c8.$1(h)))
if(d4.h(0,g)!=null)t.push(A.a6(c8.$1(g),1,l)+"\xb0")
c9=new A.u(k,d0,q.$1(t))
break A}if("batch.weigh"===d3){c9=$.a?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"Weighing"
d0=A.c([r],u.m)
t=u.j
if(t.b(d4.h(0,e))){s=A.y(A.A(J.a3(t.a(d4.h(0,e)))),l)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf"
t=""+J.a3(t.a(d4.h(0,e)))+" birds"
d0.push($.a?s:t)}c9=new A.u(f,c9,q.$1(d0))
break A}if("batch.signs"===d3){c9=$.a?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3":"Signs on the dead"
d0=A.c([r],u.m)
t=u.Y.a(d4.h(0,"signs"))
t=(t==null?B.i:t).gP()
t=t.gn(t)
while(t.j()){s=t.gm()
o=s.b
if(!J.o(o,0))d0.push(A.dR(A.j(s.a))+" "+A.y(A.A(A.e(o)),l))}c9=new A.u(d,c9,q.$1(d0))
break A}if("batch.brood"===d3){c9=$.a?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a6\u09c7\u0996\u09be":"Brooder"
d0=A.c([r,A.nl(A.j(d4.h(0,"sign")))],u.m)
if(d4.h(0,g)!=null)d0.push(A.a6(c8.$1(g),1,l)+"\xb0")
c9=new A.u("farm/brooder",c9,q.$1(d0))
break A}if("batch.set"===d3){c9=new A.u(c,$.a?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan of the batch",r)
break A}if("plan.save"===d3){c9=$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Batch planned"
d0=A.B(d4.h(0,"title"))
t=A.mz(A.j(d4.h(0,b)))
s=A.y(A.A(c8.$1(a)),l)+"\u099f\u09bf"
o=A.y(A.A(c8.$1(a)),l)+" birds"
d0=A.c([d0,t,$.a?s:o],u.m)
if(typeof d4.h(0,a0)=="string")d0.push(A.Q(A.f(d4.h(0,a0))))
c9=new A.u(c,c9,q.$1(d0))
break A}if("plan.end"===d3){c9=new A.u(c,$.a?"\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09b6\u09c7\u09b7":"Plan ended",l)
break A}if("hatch.save"===d3){c9=$.a?"\u09a1\u09bf\u09ae \u09ac\u09b8\u09be\u09a8\u09cb":"Eggs set"
d0=A.nR(A.j(d4.h(0,"species")))
t=A.y(A.A(c8.$1("eggs")),l)+"\u099f\u09bf"
s=A.y(A.A(c8.$1("eggs")),l)
c9=new A.u(a1,c9,q.$1(A.c([d0,$.a?t:s],u.m)))
break A}if("hatch.check"===d3){c9=$.a?"\u09a1\u09bf\u09ae \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Eggs looked through"
d0="\u0985\u09a8\u09c1\u09b0\u09cd\u09ac\u09b0 "+A.y(A.A(c8.$1("clear")),l)+", \u09a8\u09b7\u09cd\u099f "+A.y(A.A(c8.$1(j)),l)
t=A.y(A.A(c8.$1("clear")),l)+" not fertile, "+A.y(A.A(c8.$1(j)),l)+" dead"
c9=new A.u("farm/candle-egg",c9,$.a?d0:t)
break A}if("hatch.out"===d3){c9=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09c1\u099f\u09c7\u099b\u09c7":"Hatched"
d0=A.y(A.A(c8.$1("hatched")),l)+"\u099f\u09bf"
t=A.y(A.A(c8.$1("hatched")),l)
c9=new A.u(a1,c9,$.a?d0:t)
break A}if("batch.place"===d3){c9=$.a?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be":"New chicks"
d0=c7.$2("units",d4.h(0,"unit_id"))
t=A.B(d4.h(0,a2))
s=A.y(A.A(c8.$1("bought")),l)+"\u099f\u09bf"
o=A.y(A.A(c8.$1("bought")),l)
c9=new A.u(d,c9,q.$1(A.c([d0,t,$.a?s:o],u.m)))
break A}if("batch.sell"===d3){c9=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Birds sold"
d0=A.y(A.A(c8.$1(a)),l)+"\u099f\u09bf"
t=A.y(A.A(c8.$1(a)),l)+" birds"
d0=$.a?d0:t
d0=new A.u(a3,c9,q.$1(A.c([r,d0,A.aj(c8.$1(a4)),p.$1(a5)],u.m)))
c9=d0
break A}if("batch.move"===d3){c9=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf \u09b8\u09b0\u09be\u09a8\u09cb":"Birds moved"
d0=A.y(A.A(c8.$1(a)),l)+"\u099f\u09bf"
t=A.y(A.A(c8.$1(a)),l)
c9=new A.u("ui/truck",c9,q.$1(A.c([r,$.a?d0:t],u.m)))
break A}if("batch.close"===d3){c9=new A.u(a6,$.a?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7":"Batch closed",r)
break A}if("eggs.collect"===d3){c9=$.a?"\u09a1\u09bf\u09ae \u09a4\u09cb\u09b2\u09be":"Eggs collected"
d0=c8.$1("good")
t=c8.$1("cracked")
if(typeof d0!=="number")return d0.aa()
if(typeof t!=="number")return A.ar(t)
s=c8.$1("small")
if(typeof s!=="number")return A.ar(s)
o=c8.$1("dirty")
if(typeof o!=="number")return A.ar(o)
o=new A.u("farm/egg",c9,q.$1(A.c([r,d1.al(d0+t+s+o)],u.m)))
c9=o
break A}if("eggs.out"===d3){switch(d4.h(0,"way")){case"home":c9=$.a?"\u09a1\u09bf\u09ae \u09a8\u09bf\u099c\u09c7 \u0996\u09be\u0993\u09af\u09bc\u09be":"Eggs used at home"
break
case"broken":c9=$.a?"\u09a1\u09bf\u09ae \u09ad\u09c7\u0999\u09c7\u099b\u09c7":"Eggs broken"
break
default:c9=$.a?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Eggs sold"
break}c9=new A.u("farm/egg-tray",c9,q.$1(A.c([r,d1.al(c8.$1("pieces")),A.nK(A.j(d4.h(0,"grade")))],u.m)))
break A}if("milk.record"===d3){if(J.o(d4.h(0,"session"),"pm"))c9=$.a?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Evening milk"
else c9=$.a?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Morning milk"
d0=A.c([],u.m)
t=u.j
if(t.b(d4.h(0,a8))){s=A.y(A.A(J.a3(t.a(d4.h(0,a8)))),l)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0"
t=""+J.a3(t.a(d4.h(0,a8)))+" cows"
d0.push($.a?s:t)}t=u.g.a(d4.h(0,a8))
if(t==null)t=B.h
d0.push(A.aE(J.mg(t,c8.$1("total_ml"),new A.fE(),u.S)))
d0=new A.u(a7,c9,q.$1(d0))
c9=d0
break A}if("milk.use"===d3){c9=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0":"Milk used"
c9=new A.u(a7,c9,A.aE(c8.$1("ml")))
break A}if("milk.sell"===d3){c9=$.a?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Milk sold"
c9=new A.u(a3,c9,q.$1(A.c([A.aE(c8.$1("ml")),p.$1(a5)],u.m)))
break A}if("milk.order"===d3){c9=new A.u("ui/list-checks",$.a?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u0995\u09cd\u09b0\u09ae \u09ac\u09a6\u09b2":"Order of milking changed",l)
break A}if("expense.add"===d3){c9=$.a?"\u0996\u09b0\u099a":"Expense"
c9=new A.u(a3,c9,q.$1(A.c([A.mC(A.j(d4.h(0,b))),p.$1(a9),r,A.B(d4.h(0,b0))],u.m)))
break A}if("purse.move"===d3){if(J.o(d4.h(0,b1),b2))c9=$.a?"\u099f\u09be\u0995\u09be \u099c\u09ae\u09be":"Money put in"
else if(J.o(d4.h(0,"to"),b2))c9=$.a?"\u09ae\u09be\u09b2\u09bf\u0995 \u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8":"Taken out by the owner"
else c9=$.a?"\u099f\u09be\u0995\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Money moved"
d0=A.c([p.$1(a9)],u.m)
if(!J.o(d4.h(0,b1),b2))d0.push(A.e9(A.j(d4.h(0,b1))))
if(!J.o(d4.h(0,"to"),b2))d0.push(A.e9(A.j(d4.h(0,"to"))))
d0.push(A.B(d4.h(0,b0)))
c9=new A.u("ui/wallet",c9,q.$1(d0))
break A}if("stock.buy"===d3){c9=$.a?"\u0995\u09c7\u09a8\u09be":"Bought"
d0=A.c([c7.$2("items",d4.h(0,"item_id"))],u.m)
t=c8.$1("qty")
if(typeof t!=="number")return t.X()
if(t>0)d0.push(A.aj(c8.$1("qty")))
d0.push(p.$1("cost_p"))
c9=new A.u(b3,c9,q.$1(d0))
break A}if("debt.pay"===d3){c9=$.a?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Debt paid"
c9=new A.u("ui/coins",c9,q.$1(A.c([c7.$2("parties",d4.h(0,"party_id")),p.$1(a9)],u.m)))
break A}if("animal.save"===d3){c9=$.a?"\u09aa\u09b6\u09c1\u09b0 \u09a4\u09a5\u09cd\u09af":"Animal"
d0=d4.h(0,a2)
if(d0==null)d0=d4.h(0,"tag")
c9=new A.u("farm/ear-tag",c9,A.j(d0==null?"":d0))
break A}if("cow.heat"===d3){c9=new A.u(b4,$.a?"\u0997\u09b0\u09ae \u09a6\u09c7\u0996\u09be":"Heat seen",r)
break A}if("cow.serve"===d3){c9=$.a?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Service"
c9=new A.u("farm/semen-straw",c9,q.$1(A.c([r,A.B(d4.h(0,"sire")),p.$1("cost_p")],u.m)))
break A}if("cow.check"===d3){c9=$.a?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
s=new A.u("ui/stethoscope",c9,q.$1(A.c([r,A.nT(A.t(["kind","check","result",d4.h(0,"result")],t,s)).c],u.m)))
c9=s
break A}if("cow.lost"===d3){c9=$.a?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
c9=new A.u(b5,c9,A.B(d4.h(0,b0)))
break A}if("cow.calve"===d3){c9=$.a?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calving"
d0=u.g
t=d0.a(d4.h(0,"young"))
t=A.y(A.A(J.a3(t==null?B.h:t)),l)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be"
d0=d0.a(d4.h(0,"young"))
d0=""+J.a3(d0==null?B.h:d0)+" born"
c9=new A.u(b6,c9,q.$1(A.c([r,$.a?t:d0],u.m)))
break A}if("cow.placenta"===d3){c9=new A.u(b6,$.a?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Afterbirth is out",l)
break A}if("cow.dry"===d3){c9=new A.u(a7,$.a?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",r)
break A}if("cow.udder"===d3){c9=new A.u("farm/drinker",$.a?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test",r)
break A}if("calf.care"===d3){c9=new A.u(b6,$.a?"\u09ac\u09be\u099b\u09c1\u09b0\u09c7\u09b0 \u09af\u09a4\u09cd\u09a8":"Care of the calf",r)
break A}if("calf.wean"===d3){c9=new A.u(b6,$.a?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",r)
break A}if("animal.weigh"===d3){c9=$.a?"\u09aa\u09b6\u09c1\u09b0 \u0993\u099c\u09a8":"Animal weighed"
d0=A.c([r],u.m)
if(A.ac(d4.h(0,a4)))d0.push(A.aj(c8.$1(a4)))
if(A.ac(d4.h(0,b7))){t="\u09ac\u09c1\u0995\u09c7\u09b0 \u09ac\u09c7\u09a1\u09bc "+A.y(A.A(c8.$1(b7)),l)+" \u09b8\u09c7\u09ae\u09bf"
s="girth "+A.j(c8.$1(b7))+" cm"
d0.push($.a?t:s)}c9=new A.u(f,c9,q.$1(d0))
break A}if("animal.score"===d3){c9=$.a?"\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Body condition"
c9=new A.u(b4,c9,q.$1(A.c([r,A.a6(c8.$1("score_x100"),2,l)],u.m)))
break A}if("animal.group"===d3){c9=$.a?"\u09a6\u09b2 \u09ac\u09a6\u09b2":"Group changed"
d0=u.g
t=d0.a(d4.h(0,b8))
t=A.y(A.A(J.a3(t==null?B.h:t)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
d0=d0.a(d4.h(0,b8))
d0=""+J.a3(d0==null?B.h:d0)+" animals"
d0=A.c([$.a?t:d0],u.m)
if(typeof d4.h(0,b9)=="string")d0.push(A.e_(A.f(d4.h(0,b9))))
c9=new A.u(b4,c9,q.$1(d0))
break A}if("animal.target"===d3){c9=$.a?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be\u09b0 \u09b2\u0995\u09cd\u09b7\u09cd\u09af":"Fattening target"
d0=A.c([A.B(d4.h(0,"lot"))],u.m)
if(A.ac(d4.h(0,c0)))d0.push(A.aj(c8.$1(c0)))
c9=new A.u("farm/bull",c9,q.$1(d0))
break A}if("animal.sell"===d3){c9=$.a?"\u09aa\u09b6\u09c1 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Animal sold"
c9=new A.u(a3,c9,q.$1(A.c([r,p.$1(a5)],u.m)))
break A}if("animal.gone"===d3){if(J.o(d4.h(0,"way"),"stolen"))c9=$.a?"\u09aa\u09b6\u09c1 \u099a\u09c1\u09b0\u09bf":"Animal stolen"
else c9=$.a?"\u09aa\u09b6\u09c1 \u09ae\u09be\u09b0\u09be \u0997\u09c7\u099b\u09c7":"Animal died"
c9=new A.u(b5,c9,q.$1(A.c([r,A.B(d4.h(0,"reason"))],u.m)))
break A}if("herd.feed"===d3){d0=$.a?"\u0997\u09cb\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af":"Feed of the herd"
t=A.c([],u.m)
if(typeof d4.h(0,b9)=="string")t.push(A.e_(A.f(d4.h(0,b9))))
s=u.g
o=s.a(d4.h(0,b8))
o=A.y(A.A(J.a3(o==null?B.h:o)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
n=s.a(d4.h(0,b8))
n=""+J.a3(n==null?B.h:n)+" animals"
t.push($.a?o:n)
s=s.a(d4.h(0,"feed"))
c9=J.L(s==null?B.h:s,c9)
s=c9.$ti
c9=new A.l(c9,c9.gk(0),s.i("l<i.E>"))
o=u.t
s=s.i("i.E")
while(c9.j()){n=c9.d
n=A.c([A.e((n==null?s.a(n):n).h(0,"g"))],o)
m=A.c([10],o)
m=A.es(A.C(A.m(n),A.m(m)),2)
n=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
t.push(m+" "+n)}c9=new A.u(b3,d0,q.$1(t))
break A}if("milk.test"===d3){c9=$.a?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ae\u09be\u09a8":"Milk quality"
if(J.o(d4.h(0,"source"),"centre"))d0=$.a?"\u09b8\u0982\u0997\u09cd\u09b0\u09b9 \u0995\u09c7\u09a8\u09cd\u09a6\u09cd\u09b0\u09c7\u09b0 \u09b0\u09b8\u09bf\u09a6":"Receipt of the centre"
else d0=$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Own test"
d0=A.c([d0],u.m)
if(A.ac(d4.h(0,c2))){t="\u09ab\u09cd\u09af\u09be\u099f "+A.a6(c8.$1(c2),2,l)+"%"
s="fat "+A.a6(c8.$1(c2),2,l)+"%"
d0.push($.a?t:s)}c9=new A.u(c1,c9,q.$1(d0))
break A}if("share.add"===d3){c9=new A.u(c3,$.a?"\u09b2\u09bf\u0982\u0995 \u09ac\u09be\u09a8\u09be\u09a8\u09cb":"Link made",r)
break A}if("share.end"===d3){c9=new A.u(c3,$.a?"\u09b2\u09bf\u0982\u0995 \u09ac\u09a8\u09cd\u09a7":"Link ended",l)
break A}if("treatment.save"===d3){c9=$.a?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
c9=new A.u("farm/syringe",c9,q.$1(A.c([r,A.B(d4.h(0,"medicine"))],u.m)))
break A}if("unit.save"===d3){c9=$.a?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0997\u09cb\u09af\u09bc\u09be\u09b2":"Shed or barn"
c9=new A.u(c4,c9,A.B(d4.h(0,a2)))
break A}if("unit.state"===d3){c9=$.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"State of a shed"
c9=new A.u(c4,c9,q.$1(A.c([c7.$2("units",d4.h(0,"id")),A.os(A.j(d4.h(0,"state")))],u.m)))
break A}if("item.save"===d3){c9=$.a?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing in store"
c9=new A.u(b3,c9,A.B(d4.h(0,a2)))
break A}if("party.save"===d3){c9=$.a?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
c9=new A.u("ui/handshake",c9,A.B(d4.h(0,a2)))
break A}if("farm.save"===d3){c9=$.a?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c7\u099f\u09bf\u0982":"Settings of the farm"
c9=new A.u("ui/gear-six",c9,A.B(d4.h(0,a2)))
break A}if("task.save"===d3){c9=$.a?"\u09a8\u09bf\u099c\u09c7\u09b0 \u0995\u09be\u099c":"Own task"
c9=new A.u(c,c9,A.B(d4.h(0,"title")))
break A}if("task.mark"===d3){if(J.o(d4.h(0,"state"),"done"))c9=$.a?"\u0995\u09be\u099c \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Task done"
else c9=$.a?"\u0995\u09be\u099c \u09aa\u09b0\u09c7 \u09b0\u09be\u0996\u09be":"Task put off"
c9=new A.u(c5,c9,typeof d4.h(0,"due_on")=="string"?A.Q(A.f(d4.h(0,"due_on"))):l)
break A}if("task.end"===d3){c9=new A.u(c,$.a?"\u0995\u09be\u099c \u09ac\u09be\u09a6":"Task ended",l)
break A}if("file.add"===d3){c9=J.o(d4.h(0,b),"voice")?"ui/microphone":"ui/camera"
if(J.o(d4.h(0,b),"voice"))d0=$.a?"\u0995\u09a5\u09be\u09b0 \u09a8\u09cb\u099f":"Spoken note"
else d0=$.a?"\u099b\u09ac\u09bf":"Photo"
d0=new A.u(c9,d0,r)
c9=d0
break A}if("file.remove"===d3){c9=new A.u("ui/trash",$.a?"\u099b\u09ac\u09bf \u09ac\u09be \u0995\u09a5\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Photo or note taken away",l)
break A}if("person.save"===d3){c9=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a4\u09a5\u09cd\u09af":"Person"
c9=new A.u(c6,c9,A.B(d4.h(0,a2)))
break A}if("person.stop"===d3){c9=new A.u(c6,$.a?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09aa\u09cd\u09b0\u09ac\u09c7\u09b6 \u09ac\u09a8\u09cd\u09a7":"Access ended",l)
break A}if("person.pin"===d3){c9=new A.u(a6,$.a?"\u09a8\u09a4\u09c1\u09a8 PIN":"New PIN",l)
break A}if("phone.remove"===d3){c9=new A.u("ui/device-mobile",$.a?"\u09ab\u09cb\u09a8 \u09ac\u09be\u09a6":"Phone removed",l)
break A}if("review.decide"===d3){c9=new A.u("ui/check",$.a?"\u09b8\u09bf\u09a6\u09cd\u09a7\u09be\u09a8\u09cd\u09a4":"Decision",l)
break A}if("entry.correct"===d3){c9=$.a?"\u09ad\u09c1\u09b2 \u09a0\u09bf\u0995 \u0995\u09b0\u09be":"Correction"
c9=new A.u("ui/pencil-simple-line",c9,A.B(d4.h(0,"reason")))
break A}if("record.end"===d3){c9=$.a?"\u09b6\u09c7\u09b7 \u0995\u09b0\u09be":"Closed"
c9=new A.u(c5,c9,A.B(d4.h(0,b0)))
break A}if("vaccine.start"===d3){c9=new A.u(c1,$.a?"\u099f\u09bf\u0995\u09be\u09b0 \u09b8\u09c2\u099a\u09bf \u09ac\u09b8\u09be\u09a8\u09cb":"Vaccine plan put on",r)
break A}if("milk.round"===d3){c9=$.a?"\u09ac\u09be\u09a1\u09bc\u09bf \u09ac\u09be\u09a1\u09bc\u09bf \u09a6\u09c1\u09a7":"Milk round"
d0=u.g
t=d0.a(d4.h(0,"lines"))
t=A.y(A.A(J.a3(t==null?B.h:t)),l)+"\u099f\u09bf \u09ac\u09be\u09a1\u09bc\u09bf"
d0=d0.a(d4.h(0,"lines"))
d0=""+J.a3(d0==null?B.h:d0)+" houses"
c9=new A.u(a7,c9,$.a?t:d0)
break A}c9=$.bA().I(d3)
if(c9){c9=new A.fF(d2,d3,q,r,c7,d4,p).$0()
break A}c9=new A.u(k,$.a?"\u09b2\u09c7\u0996\u09be":"Entry",r)
break A}return c9},
mC(a){var t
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
re(a){var t
A:{if("birds"===a){t=$.a?"\u09ae\u09c1\u09b0\u0997\u09bf":"Birds"
break A}if("eggs"===a){t=$.a?"\u09a1\u09bf\u09ae":"Eggs"
break A}if("milk"===a){t=$.a?"\u09a6\u09c1\u09a7":"Milk"
break A}if("animal"===a){t=$.a?"\u09aa\u09b6\u09c1":"Animals"
break A}if("interest"===a){t=$.a?"\u09b8\u09c1\u09a6":"Interest"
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
break A}if("cash"===a||"bkash"===a||"nagad"===a||"bank"===a){t=A.e9(a)
break A}t=A.mC(a)
break A}return t},
e9(a){var t
switch(a){case"cash":t=$.a?"\u09b9\u09be\u09a4\u09c7 \u09a8\u0997\u09a6":"Cash in hand"
break
case"bkash":t=$.a?"\u09ac\u09bf\u0995\u09be\u09b6":"bKash"
break
case"nagad":t=$.a?"\u09a8\u0997\u09a6 \u09ae\u09cb\u09ac\u09be\u0987\u09b2":"Nagad mobile"
break
default:t=$.a?"\u09ac\u09cd\u09af\u09be\u0982\u0995":"Bank"
break}return t},
os(a){var t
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
jE(a){var t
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
rM(a){var t
switch(a){case"owner":t=$.a?"\u09ae\u09be\u09b2\u09bf\u0995":"Owner"
break
case"manager":t=$.a?"\u09ae\u09cd\u09af\u09be\u09a8\u09c7\u099c\u09be\u09b0":"Manager"
break
case"worker":t=$.a?"\u0995\u09b0\u09cd\u09ae\u09c0":"Worker"
break
case"vet":t=$.a?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
default:t=$.a?"\u09b9\u09bf\u09b8\u09be\u09ac\u09b0\u0995\u09cd\u09b7\u0995":"Accountant"
break}return t},
pN(a){var t
switch(a){case"eggs":t=$.a?"\u09a1\u09bf\u09ae":"Eggs"
break
case"milk":t=$.a?"\u09a6\u09c1\u09a7":"Milk"
break
case"beef":t=$.a?"\u0997\u09b0\u09c1, \u099c\u09c0\u09ac\u09a8\u09cd\u09a4":"Cattle, live"
break
default:t=A.mz(a)
break}return t},
pM(a){var t
switch(a){case"eggs":t=$.a?"\u09aa\u09cd\u09b0\u09a4\u09bf\u099f\u09bf":"each"
break
case"milk":t=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"a litre"
break
default:t=$.a?"\u0995\u09c7\u099c\u09bf":"a kg"
break}return t},
fK:function fK(a){this.a=a},
fL:function fL(a){this.a=a},
fJ:function fJ(a){this.a=a},
fG:function fG(){},
fH:function fH(){},
fI:function fI(a,b){this.a=a
this.b=b},
fE:function fE(){},
fF:function fF(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
aA(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.L(t,u.P)},
mJ(a,b){var t=u.f
return A.aA(t.b(a.h(0,"books"))?t.a(a.h(0,"books")).h(0,b):null)},
ca(a,b,c){var t=A.aA(a.h(0,b)),s=t.$ti
return A.aC(new A.D(t,s.i("z(i.E)").a(new A.jn(c)),s.i("D<i.E>")),u.P)},
bd(a,b){return J.c2(u.j.a(u.P.a(a.h(0,"me")).h(0,"can")),b)},
rJ(a){var t
switch(a){case"health":t=$.a?"\u09b8\u09cd\u09ac\u09be\u09b8\u09cd\u09a5\u09cd\u09af":"Health"
break
case"safety":t=$.a?"\u099c\u09c8\u09ac \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u0993 \u0998\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Biosecurity and the houses"
break
case"store":t=$.a?"\u0996\u09be\u09a6\u09cd\u09af \u0993 \u09ae\u099c\u09c1\u09a6":"Feed and store"
break
default:t=$.a?"\u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be \u0993 \u09b8\u09ae\u09cd\u09aa\u09a6":"Debts and assets"
break}return t},
or(a){var t,s
switch(a){case"vaccines":t=$.a
s=t?"\u099f\u09bf\u0995\u09be":"Vaccines"
s=new A.Y([t?"\u0995\u09ac\u09c7 \u0995\u09c0 \u09a6\u09bf\u09a4\u09c7 \u09b9\u09ac\u09c7, \u0995\u09c0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"What is due and what was given","farm/vial",s,"vaccine.save"])
t=s
break
case"medicines":t=$.a
s=t?"\u0993\u09b7\u09c1\u09a7":"Medicines"
s=new A.Y([t?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7\u09c7\u09b0 \u09a6\u09bf\u09a8":"Treatments and the days without sale","farm/syringe",s,"treatment.save"])
t=s
break
case"sick":t=$.a
s=t?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5\u09a4\u09be":"Illness"
s=new A.Y([t?"\u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09bf\u0996\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09aa\u09be\u09a0\u09be\u09a8":"Write what you see and send it to the vet","ui/stethoscope",s,"sick.save"])
t=s
break
case"inquiry":t=$.a
s=t?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09a4\u09a6\u09a8\u09cd\u09a4":"Why they died"
s=new A.Y([t?"\u09a8\u09ae\u09c1\u09a8\u09be \u0993 \u09b2\u09cd\u09af\u09be\u09ac\u09c7\u09b0 \u09ab\u09b2":"Samples and results","ui/magnifying-glass",s,"inquiry.save"])
t=s
break
case"advice":t=$.a
s=t?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6":"Advice of the vet"
s=new A.Y([t?"\u0995\u09c0 \u0995\u09b0\u09a4\u09c7 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"What to do","ui/note-pencil",s,"advice.save"])
t=s
break
case"isolate":t=$.a
s=t?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be":"Kept apart"
s=new A.Y([t?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be \u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09aa\u09b6\u09c1\u09b0 \u09a6\u09bf\u09a8 \u0997\u09a3\u09a8\u09be":"Days for the new and the sick","ui/lock-key",s,"isolate.save"])
t=s
break
case"care":t=$.a
s=t?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995 \u0993 \u0996\u09c1\u09b0":"Worms and hooves"
s=new A.Y([t?"\u09a6\u09b2 \u09ac\u09c7\u0981\u09a7\u09c7 \u098f\u0995\u09ac\u09be\u09b0\u09c7":"A group at once","farm/cow",s,"herd.care"])
t=s
break
case"visitor":t=$.a
s=t?"\u09aa\u09cd\u09b0\u09ac\u09c7\u09b6\u09c7\u09b0 \u0996\u09be\u09a4\u09be":"Visitors"
s=new A.Y([t?"\u09ae\u09be\u09a8\u09c1\u09b7, \u0997\u09be\u09a1\u09bc\u09bf, \u09ac\u09be\u0987\u09b0\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"People, vehicles, things from outside","ui/users-three",s,"visitor.save"])
t=s
break
case"safety":t=$.a
s=t?"\u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be\u09b0 \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list"
s=new A.Y([t?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7 \u098f\u0995\u09ac\u09be\u09b0, \u09a8\u09ae\u09cd\u09ac\u09b0\u09b8\u09b9":"Once a week, with a mark","ui/list-checks",s,"safety.save"])
t=s
break
case"power":t=$.a
s=t?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u0993 \u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0":"Power and generator"
s=new A.Y([t?"\u0995\u09a4\u0995\u09cd\u09b7\u09a3 \u099b\u09bf\u09b2 \u09a8\u09be, \u09a1\u09bf\u099c\u09c7\u09b2 \u0995\u09a4":"How long it was gone, and the diesel","ui/lightning",s,"power.save"])
t=s
break
case"air":t=$.a
s=t?"\u0998\u09b0\u09c7\u09b0 \u09ac\u09be\u09a4\u09be\u09b8":"Air of the houses"
s=new A.Y([t?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be, \u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be":"Temperature, humidity, ammonia","ui/wind",s,"air.save"])
t=s
break
case"waste":t=$.a
s=t?"\u0997\u09cb\u09ac\u09b0, \u09b2\u09bf\u099f\u09be\u09b0 \u0993 \u09ae\u09c3\u09a4\u09a6\u09c7\u09b9":"Dung, litter, the dead"
s=new A.Y([t?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u0997\u09c7\u09b2":"Where it went","ui/recycle",s,"waste.save"])
t=s
break
case"stock":t=$.a
s=t?"\u09ae\u099c\u09c1\u09a6":"Store"
s=new A.Y([t?"\u0996\u09be\u09a6\u09cd\u09af, \u0993\u09b7\u09c1\u09a7, \u099f\u09bf\u0995\u09be \u0993 \u09ae\u09c7\u09af\u09bc\u09be\u09a6":"Feed, medicine, vaccines and their dates","farm/feed-sack",s,"item.save"])
t=s
break
case"recipe":t=$.a
s=t?"\u0996\u09be\u09a6\u09cd\u09af \u09ae\u09c7\u09b6\u09be\u09a8\u09cb":"Mixing feed"
s=new A.Y([t?"\u09b0\u09c7\u09b8\u09bf\u09aa\u09bf \u0993 \u0995\u09c7\u099c\u09bf\u09b0 \u0986\u09b8\u09b2 \u0996\u09b0\u099a":"Recipes and the real cost of a kilogram","ui/scales",s,"recipe.save"])
t=s
break
case"ration":t=$.a
s=t?"\u0997\u09b0\u09c1\u09b0 \u0996\u09be\u09a6\u09cd\u09af\u09a4\u09be\u09b2\u09bf\u0995\u09be":"Rations"
s=new A.Y([t?"\u0993\u099c\u09a8 \u0993 \u09a6\u09c1\u09a7 \u09a7\u09b0\u09c7 \u0995\u09be\u09b0 \u0995\u09a4\u099f\u09c1\u0995\u09c1":"By weight and milk","farm/hay",s,"ration.save"])
t=s
break
case"nutrient":t=$.a
s=t?"\u09aa\u09c1\u09b7\u09cd\u099f\u09bf\u09ae\u09be\u09a8":"Nutrients"
s=new A.Y([t?"\u0995\u09ae \u0996\u09b0\u099a\u09c7 \u09ae\u09bf\u09b6\u09cd\u09b0\u09a3 \u09ac\u09c7\u09b0 \u0995\u09b0\u09a4\u09c7 \u09b2\u09be\u0997\u09c7":"Needed to find the cheapest mix","ui/chart-line-up",s,"nutrient.save"])
t=s
break
case"order":t=$.a
s=t?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Orders"
s=new A.Y([t?"\u09aa\u09be\u09a0\u09be\u09a8, \u098f\u09b2\u09c7 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a8\u09bf\u09a8":"Send it, and compare when it comes","ui/truck",s,"order.save"])
t=s
break
case"plot":t=$.a
s=t?"\u0998\u09be\u09b8\u09c7\u09b0 \u099c\u09ae\u09bf":"Fields of grass"
s=new A.Y([t?"\u0995\u09be\u099f\u09be\u09b0 \u09a6\u09bf\u09a8 \u0993 \u09ab\u09b2\u09a8":"Days of cutting and yield","farm/grass",s,"plot.save"])
t=s
break
case"silage":t=$.a
s=t?"\u09b8\u09be\u0987\u09b2\u09c7\u099c":"Silage"
s=new A.Y([t?"\u0996\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8":"When to open it","farm/silage",s,"silage.save"])
t=s
break
case"parties":t=$.a
s=t?"\u09a6\u09c7\u09a8\u09be-\u09aa\u09be\u0993\u09a8\u09be":"Debts"
s=new A.Y([t?"\u09a1\u09bf\u09b2\u09be\u09b0, \u0995\u09cd\u09b0\u09c7\u09a4\u09be, \u0995\u09cb\u09ae\u09cd\u09aa\u09be\u09a8\u09bf":"Dealers, buyers, companies","ui/handshake",s,"party.save"])
t=s
break
case"customer":t=$.a
s=t?"\u09b0\u09cb\u099c\u0995\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"Houses with daily milk"
s=new A.Y([t?"\u098f\u0995\u09ac\u09be\u09b0\u09c7 \u09b8\u09ac \u09ac\u09be\u09a1\u09bc\u09bf\u09b0 \u09a6\u09c1\u09a7, \u09ae\u09be\u09b8 \u09b6\u09c7\u09b7\u09c7 \u09ac\u09bf\u09b2":"All houses at once, a bill each month","farm/milk-can",s,"customer.save"])
t=s
break
case"loan":t=$.a
s=t?"\u098b\u09a3 \u0993 \u0995\u09bf\u09b8\u09cd\u09a4\u09bf":"Loans"
s=new A.Y([t?"\u09ac\u09cd\u09af\u09be\u0982\u0995, NGO, \u09ac\u09cd\u09af\u0995\u09cd\u09a4\u09bf":"Banks, NGOs, people","ui/bank",s,"loan.save"])
t=s
break
case"machine":t=$.a
s=t?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u0993 \u0998\u09b0":"Machines and buildings"
s=new A.Y([t?"\u09a6\u09be\u09ae \u0993 \u09ae\u09be\u09b8\u09bf\u0995 \u0995\u09cd\u09b7\u09af\u09bc":"Price and monthly wear","farm/fan",s,"machine.save"])
t=s
break
case"partner":t=$.a
s=t?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0":"Partners"
s=new A.Y([t?"\u09ae\u09c2\u09b2\u09a7\u09a8, \u09b2\u09be\u09ad\u09c7\u09b0 \u09ad\u09be\u0997, \u09a4\u09cb\u09b2\u09be":"Capital, share, taken out","ui/users-three",s,"partner.save"])
t=s
break
case"statement":t=$.a
s=t?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Compare with the dealer"
s=new A.Y([t?"\u09b2\u09be\u0987\u09a8 \u09a7\u09b0\u09c7 \u0985\u09ae\u09bf\u09b2":"Differences line by line","ui/receipt",s,"statement.save"])
t=s
break
default:t=$.a
s=t?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae \u0993 \u09a8\u09bf\u099c\u09c7\u09b0 \u0996\u09be\u0993\u09af\u09bc\u09be":"Family work and own use"
s=new A.Y([t?"\u09b2\u09be\u09ad \u09a6\u09c1\u0987\u09ad\u09be\u09ac\u09c7 \u09a6\u09c7\u0996\u09a4\u09c7":"To see the profit both ways","ui/house-line",s,"own.save"])
t=s
break}return t},
rC(a,b){var t,s="see.health"
A:{if("vaccines"===b){t=a.h(0,"vaccinations")!=null
break A}if("medicines"===b){t=A.bd(a,s)
break A}if("care"===b||"ration"===b){t=A.aA(a.h(0,"animals"))
if(!t.gC(t))t=b==="ration"||A.bd(a,"look")
else t=!1
break A}if("sick"===b||"inquiry"===b||"advice"===b){t=A.bd(a,s)||A.bd(a,"look")
break A}if("stock"===b||"order"===b||"recipe"===b||"nutrient"===b){t=A.bd(a,"buy")
break A}if("parties"===b||"statement"===b){t=A.bd(a,"see.debts")
break A}if("customer"===b){t=A.bd(a,"sell")&&A.oq(a)
break A}if("loan"===b||"machine"===b||"own"===b){t=A.bd(a,"see.money")
break A}if("partner"===b){t=A.bd(a,"farm.manage")
break A}if("plot"===b||"silage"===b){t=A.oq(a)
break A}t=!0
break A}return t},
oq(a){var t=u.g.a(u.P.a(a.h(0,"farm")).h(0,"kinds"))
if(t==null)t=B.h
return J.ni(t,B.R.gaC(B.R))},
rK(a){var t,s,r,q,p=A.c([],u.gQ)
for(t=B.eK.gP(),t=t.gn(t);t.j();){s=t.gm()
r=s.a
s=J.nk(s.b,new A.jv(a))
q=A.a0(s,s.$ti.i("p.E"))
s=q.length
if(s!==0)p.push(new A.dj(q,r))}return p},
jj(a,b){var t=b.h(0,"batch_id")
if(t==null)t=b.h(0,"animal_id")
t=A.mL(a,A.t(["about",t==null?b.h(0,"unit_id"):t],u.N,u.z))
if(t==null){t=A.ca(a,"parties",b.h(0,"party_id"))
t=A.B(t==null?null:t.h(0,"name"))}return t},
mH(a){var t=u.hc
return new A.D(new A.br(a,t),t.i("z(p.E)").a(new A.jm()),t.i("D<p.E>")).N(0,", ")},
rG(c8,c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="on",d=null,c="what",b="told",a="generator_min",a0="diesel_ml",a1="temp_c10",a2="humid",a3="ammonia_x10",a4="g",a5="count",a6="result",a7="sent_on",a8="name",a9="area_x100",b0="opened_on",b1="lines",b2="items",b3="item_id",b4="am_ml",b5="pm_ml",b6="price_p",b7="amount_p",b8="interest_p",b9=A.f(c9.h(0,"kind")),c0=A.f(c8.h(0,"today")),c1=A.aM(A.f(c9.h(0,e)),c0),c2=A.jj(c8,c9),c3=A.or(b9).a[1],c4=A.B(c9.h(0,"until")),c5=new A.js(c9),c6=new A.jr(c3),c7=new A.jq(c9)
switch(b9){case"visitor":t=A.j(c9.h(0,"who"))
s=A.c([A.bn("visitor",A.j(c9.h(0,c))),c2,A.B(c9.h(0,"why"))],u.m)
if(J.o(c9.h(0,"other_farm"),!0))s.push($.a?"\u0985\u09a8\u09cd\u09af \u0996\u09be\u09ae\u09be\u09b0 \u09a5\u09c7\u0995\u09c7":"came from another farm")
if(J.o(c9.h(0,"cleaned"),!1))s.push($.a?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09a8\u09bf":"not disinfected")
t=c6.$3(t,s,c1)
break
case"safety":t=A.y(A.A(A.e(c9.h(0,"of"))),d)+"\u099f\u09bf\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 "+A.y(A.A(A.e(c9.h(0,"good"))),d)+"\u099f\u09bf \u09a0\u09bf\u0995"
s=A.j(c9.h(0,"good"))+" of "+A.j(c9.h(0,"of"))+" in order"
t=$.a?t:s
s=A.c([],u.m)
for(r=u.f.a(c9.h(0,"checks")).gP(),r=r.gn(r);r.j();){q=r.gm()
if(!J.o(q.b,!0)){q=q.a
p="\u09a0\u09bf\u0995 \u09a8\u09c7\u0987: "+A.mo(A.j(q))
q="Not so: "+A.mo(A.j(q))
s.push($.a?p:q)}}t=c6.$3(t,s,c1)
break
case"isolate":t=c2==null?"":c2
s=A.bn("isolate",A.j(c9.h(0,"why")))
r=A.Q(A.f(c9.h(0,e)))+" \u09a5\u09c7\u0995\u09c7"
q="since "+A.Q(A.f(c9.h(0,e)))
s=A.c([s,$.a?r:q],u.m)
if(c4!=null){r=A.Q(c4)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4"
q="until "+A.Q(c4)
s.push($.a?r:q)}if(c9.h(0,b)!=null){r="\u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.j(c9.h(0,b))
q="told: "+A.j(c9.h(0,b))
s.push($.a?r:q)}r=c7.$0()
if(r==null){r=A.f(c9.h(0,e))
r=A.ab(B.a.t(A.x(c0+"T00:00:00Z").M(A.x(r+"T00:00:00Z")).a,864e8))}r=c6.$3(t,s,r)
t=r
break
case"power":t=A.jl(A.e(c9.h(0,"minutes")))+" \u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce \u099b\u09bf\u09b2 \u09a8\u09be"
s="No power for "+A.jl(A.e(c9.h(0,"minutes")))
t=$.a?t:s
s=A.c([c2],u.m)
if(c9.h(0,a)!=null){r="\u099c\u09c7\u09a8\u09be\u09b0\u09c7\u099f\u09b0 "+A.jl(A.e(c9.h(0,a)))
q="generator "+A.jl(A.e(c9.h(0,a)))
s.push($.a?r:q)}if(c9.h(0,a0)!=null){r="\u09a1\u09bf\u099c\u09c7\u09b2 "+A.aE(A.e(c9.h(0,a0)))
q="diesel "+A.aE(A.e(c9.h(0,a0)))
s.push($.a?r:q)}t=c6.$3(t,s,c1)
break
case"air":t=c2==null?"":c2
s=A.c([],u.m)
if(c9.h(0,a1)!=null)s.push(A.a6(A.e(c9.h(0,a1)),1,d)+"\xb0C")
if(c9.h(0,a2)!=null){r="\u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be "+A.y(A.A(A.e(c9.h(0,a2))),d)+"%"
q="humidity "+A.j(c9.h(0,a2))+"%"
s.push($.a?r:q)}if(c9.h(0,a3)!=null){r="\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be "+A.a6(A.e(c9.h(0,a3)),1,d)+" ppm"
q="ammonia "+A.a6(A.e(c9.h(0,a3)),1,d)+" ppm"
s.push($.a?r:q)}t=c6.$3(t,s,c1)
break
case"waste":t=A.bn("waste",A.j(c9.h(0,c)))
s=A.bn("way",A.j(c9.h(0,"way")))
r=A.c([c2],u.m)
if(c9.h(0,a4)!=null)r.push(A.aj(A.e(c9.h(0,a4))))
if(c9.h(0,a5)!=null){q=A.y(A.A(A.e(c9.h(0,a5))),d)+"\u099f\u09bf"
p=A.j(c9.h(0,a5))
r.push($.a?q:p)}t=c6.$3(t+", "+s,r,c1)
break
case"sick":t=c2==null?"":c2
s=A.c([],u.m)
for(r=J.a2(u.j.a(c9.h(0,"signs")));r.j();)s.push(A.hC(A.j(r.gm())))
r=c7.$0()
t=c6.$3(t,s,r==null?c1:r)
break
case"inquiry":t=c2==null?"":c2
s=A.c([A.j(c9.h(0,"seen"))],u.m)
if(c9.h(0,a6)!=null){r="\u09ab\u09b2: "+A.j(c9.h(0,a6))
q="result: "+A.j(c9.h(0,a6))
s.push($.a?r:q)}else if(c9.h(0,a7)!=null){r="\u09a8\u09ae\u09c1\u09a8\u09be \u09aa\u09be\u09a0\u09be\u09a8\u09cb "+A.Q(A.f(c9.h(0,a7)))+", \u09ab\u09b2 \u0986\u09b8\u09c7\u09a8\u09bf"
q="sample sent "+A.Q(A.f(c9.h(0,a7)))+", no result yet"
s.push($.a?r:q)}r=c7.$0()
t=c6.$3(t,s,r==null?c1:r)
break
case"advice":t=A.j(c9.h(0,"text"))
s=A.c([A.B(c9.h(0,"by")),c2],u.m)
r=c7.$0()
t=c6.$3(t,s,r==null?c1:r)
break
case"plot":t=A.j(c9.h(0,a8))
s=A.c([A.B(c9.h(0,"crop"))],u.m)
if(c9.h(0,a9)!=null){r=A.d3(A.e(c9.h(0,a9)),2)+" \u09b6\u09a4\u0995"
q=A.d3(A.e(c9.h(0,a9)),2)+" decimals"
s.push($.a?r:q)}o=A.cB(A.aA(c9.h(0,"cuts")),u.P)
if(u.f.b(o)){r="\u09b6\u09c7\u09b7 \u0995\u09be\u099f\u09be\u09af\u09bc "+A.aj(A.e(o.h(0,a4)))
q="last cut "+A.aj(A.e(o.h(0,a4)))
s.push($.a?r:q)}t=c6.$3(t,s,c4==null?d:A.aM(c4,c0))
break
case"silage":t=A.j(c9.h(0,a8))
s=A.c([A.aj(A.e(c9.h(0,a4)))],u.m)
if(c9.h(0,b0)!=null){r=A.Q(A.f(c9.h(0,b0)))+" \u0996\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7"
q="opened "+A.Q(A.f(c9.h(0,b0)))
s.push($.a?r:q)}t=c6.$3(t,s,c9.h(0,b0)!=null||c4==null?d:A.aM(c4,c0))
break
case"ration":t=A.j(c9.h(0,a8))
s=A.c([A.bn("ration",A.j(c9.h(0,"for")))],u.m)
for(r=A.aA(c9.h(0,b1)),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<i.E>")),q=q.i("i.E");r.j();){p=r.d
s.push(A.f((p==null?q.a(p):p).h(0,a8)))}t=c6.$2(t,s)
break
case"recipe":t=A.j(c9.h(0,a8))
s=A.c([],u.m)
for(r=A.aA(c9.h(0,b1)),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<i.E>")),p=u.t,q=q.i("i.E");r.j();){n=r.d
if(n==null)n=q.a(n)
m=A.ca(c8,b2,n.h(0,b3))
m=m==null?d:m.h(0,a8)
m=A.j(m==null?"":m)
n=A.c([A.e(n.h(0,a4))],p)
l=A.c([10],p)
l=A.es(A.C(A.m(n),A.m(l)),2)
n=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
s.push(m+" "+(l+" "+n))}t=c6.$2(t,s)
break
case"nutrient":t=A.ca(c8,b2,c9.h(0,b3))
t=t==null?d:t.h(0,a8)
t=A.j(t==null?"":t)
s=A.c([],u.m)
for(r=u.f,k=0;k<8;++k){j=B.n[k]
i=r.a(c9.h(0,"values")).h(0,j)
if(A.ac(i)){if(j==="energy")q=A.y(A.A(i),d)
else{q=A.hB(j)
p=A.a6(i,2,!1)
n=A.aL("\\.?0+$",!0)
q=q+" "+A.y(A.pg(p,n,"",0),d)+"%"}s.push(q)}}t=c6.$2(t,s)
break
case"order":if(c2==null)t=$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"Order"
else t=c2
s=A.c([],u.m)
for(r=A.aA(c9.h(0,b1)),q=r.$ti,r=new A.l(r,r.gk(0),q.i("l<i.E>")),q=q.i("i.E");r.j();){p=r.d
if(p==null)p=q.a(p)
s.push(A.j(p.h(0,a8))+" "+A.mn(A.ca(c8,b2,p.h(0,b3)),A.e(p.h(0,"qty"))))}if(A.mI(c9)>0){r=A.y(A.A(A.mI(c9)),d)+"\u099f\u09bf \u0995\u09ae \u098f\u09b8\u09c7\u099b\u09c7"
q=""+A.mI(c9)+" came short"
s.push($.a?r:q)}r=c7.$0()
if(r==null)r=c4==null?c1:A.aM(c4,c0)
r=c6.$3(t,s,r)
t=r
break
case"statement":t=c2==null?"":c2
s=A.y(A.A(J.a3(A.aA(c9.h(0,b1)).a)),d)+"\u099f\u09bf \u09b2\u09be\u0987\u09a8"
r=""+J.a3(A.aA(c9.h(0,b1)).a)+" lines"
t=c6.$3(t,A.c([$.a?s:r],u.m),c1)
break
case"customer":t=c2==null?"":c2
s=A.c([],u.m)
if(!J.o(c9.h(0,b4),0)){r="\u09b8\u0995\u09be\u09b2\u09c7 "+A.aE(A.e(c9.h(0,b4)))
q="morning "+A.aE(A.e(c9.h(0,b4)))
s.push($.a?r:q)}if(!J.o(c9.h(0,b5),0)){r="\u09ac\u09bf\u0995\u09be\u09b2\u09c7 "+A.aE(A.e(c9.h(0,b5)))
q="evening "+A.aE(A.e(c9.h(0,b5)))
s.push($.a?r:q)}r=c7.$0()
t=c6.$3(t,s,r==null?c5.$1(b6):r)
break
case"own":t=c6.$3(A.bn("own",A.j(c9.h(0,c))),A.c([c1,c2,A.B(c9.h(0,"note"))],u.m),c5.$1(b7))
break
case"loan":t=c2==null?"":c2
s="\u09ae\u09cb\u099f "+A.j(c5.$1(b7))
r="of "+A.j(c5.$1(b7))
s=A.c([$.a?s:r],u.m)
r=A.r(c9.h(0,b8))
if((r==null?0:r)>0){r="\u09b8\u09c1\u09a6 \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8 "+A.j(c5.$1(b8))
q="interest paid "+A.j(c5.$1(b8))
s.push($.a?r:q)}h=A.rB(c9)
if(u.G.b(h)){g=h.a
f=h.b
r="\u09aa\u09b0\u09c7\u09b0 \u0995\u09bf\u09b8\u09cd\u09a4\u09bf "+A.Q(g)+", "+A.X(f,!0)
q="next "+A.Q(g)+", "+A.X(f,!0)
s.push($.a?r:q)}r=c7.$0()
if(r==null){r="\u09ac\u09be\u0995\u09bf "+A.X(A.e(c9.h(0,b7))-A.e(c9.h(0,"paid_p")),!0)
q=A.X(A.e(c9.h(0,b7))-A.e(c9.h(0,"paid_p")),!0)+" open"
r=$.a?r:q}r=c6.$3(t,s,r)
t=r
break
case"machine":t=A.j(c9.h(0,a8))
s=A.bn("machine",A.j(c9.h(0,c)))
r=A.e(c9.h(0,b6))
q=A.r(c9.h(0,"end_p"))
if(q==null)q=0
p=u.t
q=A.c([r-q],p)
r=A.c([A.e(c9.h(0,"months"))],p)
r="\u09ae\u09be\u09b8\u09c7 \u0995\u09cd\u09b7\u09af\u09bc "+A.X(A.C(A.m(q),A.m(r)),!0)
q=A.e(c9.h(0,b6))
n=A.r(c9.h(0,"end_p"))
q=A.c([q-(n==null?0:n)],p)
p=A.c([A.e(c9.h(0,"months"))],p)
p="wears "+A.X(A.C(A.m(q),A.m(p)),!0)+" a month"
t=c6.$3(t,A.c([s,c2,$.a?r:p],u.m),c5.$1(b6))
break
case"partner":t=A.j(c9.h(0,a8))
s="\u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8 "+A.j(c5.$1("in_p"))
r="put in "+A.j(c5.$1("in_p"))
s=$.a?s:r
r="\u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8 "+A.j(c5.$1("out_p"))
q="took out "+A.j(c5.$1("out_p"))
t=c6.$3(t,A.c([s,$.a?r:q],u.m),A.d3(A.e(c9.h(0,"share_x100")),2)+"%")
break
default:t=c9.h(0,a8)
t=c6.$3(A.j(t==null?"":t),A.c([c2],u.m),c1)
break}return t},
jl(a){var t,s,r,q,p
if(a<60){t=A.y(A.A(a),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
s=""+a+" minutes"
t=$.a?t:s}else{t=B.a.t(a,60)
s=A.y(A.A(t),null)
r=B.a.B(a,60)
q=r===0
p=q?"":" "+A.y(A.A(r),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
p=s+" \u0998\u09a3\u09cd\u099f\u09be"+p
s=q?"":" "+r+" min"
s=""+t+" h"+s
t=$.a?p:s}return t},
mI(a){var t=A.aA(a.h(0,"lines")),s=t.$ti
return new A.D(t,s.i("z(i.E)").a(new A.jo()),s.i("D<i.E>")).gk(0)},
rB(a){var t,s,r,q=A.e(a.h(0,"paid_p"))+A.e(a.h(0,"interest_p")),p=A.a0(A.aA(a.h(0,"dues")),u.P)
B.b.L(p,new A.jk())
t=p.length
s=0
for(;s<p.length;p.length===t||(0,A.F)(p),++s){r=p[s]
q-=A.e(r.h(0,"p"))
if(q<0){p=A.f(r.h(0,"on"))
t=-q
return new A.w(p,t<A.e(r.h(0,"p"))?t:A.e(r.h(0,"p")))}}return null},
rI(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="batch_id",g="animal_id",f=A.c([],u.g7),e=b.h(0,"kind")
A:{if("loan"===e&&J.o(b.h(0,"open"),!0)){t=$.a?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf \u09a6\u09bf\u09a8":"Pay an instalment"
t=A.c([new A.b3(["ui/coins",t,"loan.pay",A.t(["id",b.h(0,"id")],u.N,u.z)])],u.i)
break A}if("partner"===e){t=$.a?"\u099f\u09be\u0995\u09be \u09a6\u09bf\u09b2\u09c7\u09a8 \u09ac\u09be \u09a4\u09c1\u09b2\u09b2\u09c7\u09a8":"Put in or took out"
t=A.c([new A.b3(["ui/coins",t,"partner.move",A.t(["id",b.h(0,"id")],u.N,u.z)])],u.i)
break A}if("plot"===e){t=$.a?"\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"It was cut"
t=A.c([new A.b3(["farm/grass",t,"plot.cut",A.t(["id",b.h(0,"id")],u.N,u.z)])],u.i)
break A}if("recipe"===e){t=$.a?"\u098f\u0987 \u09b0\u09c7\u09b8\u09bf\u09aa\u09bf\u09a4\u09c7 \u09ae\u09c7\u09b6\u09be\u09a8":"Mix this"
s=b.h(0,"item_id")
r=b.h(0,"lines")
q=A.c([],u.t)
for(p=A.aA(b.h(0,"lines")),o=p.$ti,p=new A.l(p,p.gk(0),o.i("l<i.E>")),o=o.i("i.E");p.j();){n=p.d
q.push(A.e((n==null?o.a(n):n).h(0,"g")))}t=A.c([new A.b3(["farm/feed-sack",t,"feed.mix",A.t(["item_id",s,"lines",r,"made_g",B.b.G(q,0,new A.ju(),u.S)],u.N,u.z)])],u.i)
break A}if("sick"===e&&J.o(b.h(0,"open"),!0)){t=$.a?"\u0993\u09b7\u09c1\u09a7 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the medicine"
s=b.h(0,h)
if(s==null)s=b.h(0,g)
r=A.c([],u.s)
for(q=J.a2(u.j.a(b.h(0,"signs")));q.j();)r.push(A.hC(A.j(q.gm())))
q=u.N
p=u.z
r=A.t(["about",s,"reason",B.b.N(r,", ")],q,p)
s=$.a?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09c1\u09a8":"Keep apart"
o=b.h(0,h)
t=A.c([new A.b3(["farm/syringe",t,"treatment.save",r]),new A.b3(["ui/lock-key",s,"isolate.save",A.t(["about",o==null?b.h(0,g):o,"why","sick"],q,p)])],u.i)
break A}t=B.dQ
break A}s=t.length
r=u.P
q=u.j
m=0
for(;m<t.length;t.length===s||(0,A.F)(t),++m){p=t[m].a
l=p[0]
k=p[1]
j=p[2]
i=p[3]
if(J.c2(q.a(r.a(a.h(0,"me")).h(0,"can")),$.bA().h(0,j).$1(a).b))f.push(new A.dx([i,l,j,k]))}return f},
rD(a,b){var t,s,r,q=A.j(b.h(0,"kind"))
if(B.hm.v(0,b.h(0,"kind"))||!A.mp(a,q+".save"))return null
q=A.P(u.N,u.z)
for(t=b.gP(),t=t.gn(t);t.j();){s=t.gm()
r=s.a
if(!B.hp.v(0,r))q.l(0,r,s.b)}t=b.h(0,"batch_id")
if(t==null)t=b.h(0,"animal_id")
if(t!=null)q.l(0,"about",t)
return q},
rF(a,b){var t,s,r,q,p,o,n,m,l=null,k="age_days",j="dead",i="since",h="count",g="water_ml",f=A.ca(a,"batches",b.h(0,"batch_id")),e=f==null,d=e?l:f.h(0,"figures")
u.Y.a(d)
t=A.f(a.h(0,"today"))
s=A.c([],u.X)
r=A.aA(e?l:f.h(0,"days"))
q=r.$ti
r=new A.l(r,r.gk(0),q.i("l<i.E>"))
q=q.i("i.E")
while(r.j()){e=r.d
if(e==null)e=q.a(e)
if(J.o(e.h(0,"written"),!0))s.push(e)}p=s.length===0?l:B.b.ga9(s)
e=A.aA(a.h(0,"holds"))
s=e.$ti
r=s.i("z(i.E)").a(new A.jp(b))
q=A.j(u.f.a(a.h(0,"farm")).h(0,"name"))
o=A.jj(a,b)
if(o==null)o=""
n=u.s
o=A.c([q+": "+o],n)
if(d!=null){q="\u09ac\u09af\u09bc\u09b8 "+A.ab(A.e(d.h(0,k)))+", \u0986\u099b\u09c7 "+A.y(A.A(A.e(d.h(0,"left"))),l)+"\u099f\u09bf, \u09ae\u09cb\u099f \u09ae\u09b0\u09c7\u099b\u09c7 "+A.y(A.A(A.e(d.h(0,j))),l)+"\u099f\u09bf"
d="Age "+A.ab(A.e(d.h(0,k)))+", "+A.y(A.A(A.e(d.h(0,"left"))),l)+" birds, "+A.y(A.A(A.e(d.h(0,j))),l)+" died so far"
o.push($.a?q:d)}d=$.a?"\u09af\u09be \u09a6\u09c7\u0996\u09be \u09af\u09be\u099a\u09cd\u099b\u09c7":"What is seen"
n=A.c([],n)
q=u.g.a(b.h(0,"signs"))
q=J.a2(q==null?B.h:q)
while(q.j())n.push(A.hC(A.j(q.gm())))
q=B.b.N(n,", ")
n=b.h(0,"seen")
o.push(d+": "+q+A.j(n==null?"":n))
if(b.h(0,i)!=null){d=A.Q(A.f(b.h(0,i)))+" \u09a5\u09c7\u0995\u09c7"
q="Since "+A.Q(A.f(b.h(0,i)))
o.push($.a?d:q)}if(b.h(0,h)!=null){d=A.y(A.A(A.e(b.h(0,h))),l)+"\u099f\u09bf\u09b0"
q=A.j(b.h(0,h))+" of them"
o.push($.a?d:q)}if(p!=null){d=A.aM(A.f(p.h(0,"on")),t)
q=A.r(p.h(0,j))
q=A.y(A.A(q==null?0:q),l)
n=A.r(p.h(0,"feed_g"))
q="\u09ae\u09b0\u09c7\u099b\u09c7 "+q+", \u0996\u09be\u09a6\u09cd\u09af "+A.aj(n==null?0:n)
n=p.h(0,j)
n=A.j(n==null?0:n)
m=A.r(p.h(0,"feed_g"))
n="died "+n+", feed "+A.aj(m==null?0:m)
q=$.a?q:n
if(p.h(0,g)==null)n=""
else{n=$.a?"\u09aa\u09be\u09a8\u09bf":"water"
n=", "+n+" "+A.aE(A.e(p.h(0,g)))}o.push(d+": "+q+n)}for(e=e.gn(e),s=new A.aF(e,r,s.i("aF<i.E>"));s.j();){d=e.gm()
r=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
o.push(r+": "+A.j(d.h(0,"medicine"))+", "+A.Q(A.f(d.h(0,"starts_on")))+"\u2013"+A.Q(A.f(d.h(0,"last_dose_on"))))}if(b.h(0,"note")!=null)o.push(A.j(b.h(0,"note")))
return B.b.N(o,"\n")},
rE(a,b){var t,s,r="until",q=A.j(u.f.a(a.h(0,"farm")).h(0,"name")),p=$.a?"\u0985\u09b0\u09cd\u09a1\u09be\u09b0":"order"
p=A.c([q+", "+p+" "+A.Q(A.f(b.h(0,"on")))],u.s)
for(q=A.aA(b.h(0,"lines")),t=q.$ti,q=new A.l(q,q.gk(0),t.i("l<i.E>")),t=t.i("i.E");q.j();){s=q.d
if(s==null)s=t.a(s)
p.push("\u2022 "+A.j(s.h(0,"name"))+": "+A.mn(A.ca(a,"items",s.h(0,"item_id")),A.e(s.h(0,"qty"))))}if(b.h(0,r)!=null){q="\u09a6\u09b0\u0995\u09be\u09b0 "+A.Q(A.f(b.h(0,r)))+"-\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7"
t="Needed by "+A.Q(A.f(b.h(0,r)))
p.push($.a?q:t)}if(b.h(0,"note")!=null)p.push(A.j(b.h(0,"note")))
return B.b.N(p,"\n")},
rH(a,b){var t,s,r,q,p,o="last_dose_on",n="antibiotic",m=u.s,l=A.c([],m),k=$.a,j=k?"\u09ae\u09be\u0982\u09b8":"meat",i=k?"\u09a6\u09c1\u09a7":"milk"
k=k?"\u09a1\u09bf\u09ae":"eggs"
k=[new A.w("meat",j),new A.w("milk",i),new A.w("egg",k)]
i=k.length
t=0
for(;t<i;++t){j=k[t]
s=j.b
r=A.f(b.h(0,o))
q=A.dS(A.r(b.h(0,j.a+"_days")),r).b
if(typeof q=="string"){j=A.f(a.h(0,"today"))
if(q===j)j=0
else j=q<j?-1:1
if(j>=0){j=s+" "+A.Q(q)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09ac\u09a8\u09cd\u09a7"
r="no "+s+" through "+A.Q(q)
l.push($.a?j:r)}}}p=B.b.ae(A.c(["meat","milk","egg"],m),new A.jt(b))
m=b.h(0,"medicine")
if(m==null)m=$.a?"\u0993\u09b7\u09c1\u09a7":"Medicine"
m=A.j(m)
k=A.c([A.jj(a,b),A.B(b.h(0,"reason")),A.B(b.h(0,"dose"))],u.m)
if(J.o(b.h(0,n),!0))k.push($.a?"\u0985\u09cd\u09af\u09be\u09a8\u09cd\u099f\u09bf\u09ac\u09be\u09af\u09bc\u09cb\u099f\u09bf\u0995":n)
if(p)k.push($.a?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7 \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"period not known, ask the vet")
B.b.D(k,l)
return new A.bX(["farm/syringe",m,A.mH(k),A.aM(A.f(b.h(0,o)),A.f(a.h(0,"today")))])},
jn:function jn(a){this.a=a},
jv:function jv(a){this.a=a},
jm:function jm(){},
js:function js(a){this.a=a},
jr:function jr(a){this.a=a},
jq:function jq(a){this.a=a},
jo:function jo(){},
jk:function jk(){},
ju:function ju(){},
jp:function jp(a){this.a=a},
jt:function jt(a){this.a=a},
rL(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="dead",a4=u.N,a5=u.f,a6=A.P(a4,a5),a7=u.g.a(a8.h(0,"days"))
a7=J.L(a7==null?B.h:a7,a5)
t=a7.$ti
a7=new A.l(a7,a7.gk(0),t.i("l<i.E>"))
t=t.i("i.E")
while(a7.j()){s=a7.d
if(s==null)s=t.a(s)
a6.l(0,A.f(s.h(0,"on")),s)}a5=A.P(a4,a5)
for(a7=new A.a_(a6,a6.$ti.i("a_<1,2>")).gn(0);a7.j();){t=a7.d
r=t.a
q=t.b
if(J.o(q.h(0,"written"),!0)||q.h(0,"eggs")!=null)a5.l(0,r,q)}r=a5.I(a9)?a9:A.U(a9,-1)
a7=u.Y.a(a8.h(0,"figures"))
p=A.r(a7==null?a2:a7.h(0,"left"))
if(!a5.I(r)||p==null)return a2
o=new A.jB()
a7=u.S
n=A.P(a4,a7)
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
if(typeof s!=="number")return A.ar(s)
j=o.$2(k,"sold")
if(typeof j!=="number")return A.ar(j)
i=o.$2(k,"moved")
if(typeof i!=="number")return A.ar(i)
h=o.$2(k,"came")
if(typeof h!=="number")return A.ar(h)
l+=t+s+j+i-h
n.l(0,q,l)
q=B.f.A(A.x(q+"T00:00:00Z").F(-864e8).E(),0,10)}g=new A.jz(a5,n)
f=new A.jA(r)
e=A.P(a4,a7)
for(d=!1,c=0;c<3;++c){b={}
a6=B.cR[c]
b.a=null
a=a6.a
b.a=a
a0=g.$2(r,a)
if(a0==null)continue
t=A.fc(f.$1(new A.jw(b,g)),b0,a0).a
if(t[3]!=="low")continue
s=t[1]
s.toString
e.l(0,a6.b,s)
d=d||t[2]}a6=new A.jC(a5,o)
a0=e.I("feed")?a2:a6.$1(r)
if(a0!=null){a6=A.fc(f.$1(a6),2*b0,a0).a
if(a6[3]==="high"){t=a6[1]
t.toString
e.l(0,"water_high",t)
d=d||a6[2]}}a1=o.$2(a5.h(0,r),a3)
a5=A.a0(new A.d6(f.$1(new A.jx(a5,o)),u.gn),a7)
if(a1>=5){a6=a5.length
a5=a6>=3&&a1*a6>=3*B.b.G(a5,0,new A.jy(),u.H)}else a5=!1
if(a5)e.l(0,a3,a1)
if(e.a===0)a4=a2
else{a5=A.a0(new A.a8(e,e.$ti.i("a8<1>")),a4)
a4=A.t(["on",r,"what",a5,"change",e,"estimated",d],a4,u.z)}return a4},
jB:function jB(){},
jz:function jz(a,b){this.a=a
this.b=b},
jA:function jA(a){this.a=a},
jw:function jw(a,b){this.a=a
this.b=b},
jC:function jC(a,b){this.a=a
this.b=b},
jx:function jx(a,b){this.a=a
this.b=b},
jy:function jy(){},
y(a,b){return(b==null?$.a:b)?A.me(a,A.aL("[0-9]",!0),u.A.a(u.V.a(new A.jf())),null):a},
rA(a){var t=A.me(a,A.aL("[\u09e6-\u09ef]",!0),u.A.a(u.V.a(new A.jh())),null),s=A.aL("[,\\s]",!0),r=A.eI(t,s,"")
t=A.aL("^\\d{1,15}$",!0)
return t.b.test(r)?A.c_(r):null},
A(a){var t,s,r=""+Math.abs(a),q=r.length
if(q<=3)return(a<0?"\u2212":"")+r
q-=3
t=A.me(B.f.A(r,0,q),A.aL("(\\d)(?=(\\d\\d)+$)",!0),u.A.a(u.V.a(new A.jg())),null)
s=a<0?"\u2212":""
return s+t+","+B.f.ag(r,q)},
a6(a,b,c){var t,s,r,q=[1,10,100,1000]
if(!(b>=0&&b<q.length))return A.h(q,b)
t=q[b]
s=Math.abs(a)
r=b===0?"":"."+B.f.bH(B.a.p(B.a.B(s,t)),b,"0")
q=a<0?"\u2212":""
return A.y(q+A.A(B.a.U(s,t))+r,c)},
X(a,b){var t=b&&B.a.B(a,100)===0,s=Math.abs(a),r=t?A.y(A.A(B.a.t(s,100)),null):A.a6(s,2,null)
return(a<0?"\u2212":"")+"\u09f3"+r},
ab(a){var t=A.y(A.A(a),null)+" \u09a6\u09bf\u09a8",s=a===1?"1 day":A.y(A.A(a),null)+" days"
return $.a?t:s},
Q(a){var t,s,r,q=A.x(a),p=A.mE(q)-1
if(!(p>=0&&p<12))return A.h(B.C,p)
t=B.C[p]
p=A.y(""+A.mD(q),null)
s=t.a
r=t.b
s=$.a?s:r
return p+" "+s},
aM(a,b){var t
switch(B.a.t(A.x(b+"T00:00:00Z").M(A.x(a+"T00:00:00Z")).a,864e8)){case 0:t=$.a?"\u0986\u099c":"Today"
break
case 1:t=$.a?"\u0997\u09a4\u0995\u09be\u09b2":"Yesterday"
break
case-1:t=$.a?"\u0986\u0997\u09be\u09ae\u09c0\u0995\u09be\u09b2":"Tomorrow"
break
default:t=A.Q(a)
break}return t},
op(a){var t,s,r,q,p=A.c_(B.f.A(a,0,2)),o=B.f.ag(a,3)
if(p<4||p>=20)t="\u09b0\u09be\u09a4"
else if(p<6)t="\u09ad\u09cb\u09b0"
else{if(p<12)s="\u09b8\u0995\u09be\u09b2"
else if(p<15)s="\u09a6\u09c1\u09aa\u09c1\u09b0"
else s=p<18?"\u09ac\u09bf\u0995\u09be\u09b2":"\u09b8\u09a8\u09cd\u09a7\u09cd\u09af\u09be"
t=s}r=B.a.B(p,12)
if(r===0)r=12
s=""+r+":"
if($.a)s=t+" "+A.y(s+o,null)
else{q=p<12?"am":"pm"
q=s+o+" "+q
s=q}return s},
oB(a){var t
switch(a){case"bag":t=$.a?"\u09ac\u09b8\u09cd\u09a4\u09be":"bags"
break
case"mon":t=$.a?"\u09ae\u09a3":"maunds"
break
default:t=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
break}return t},
oA(a){var t
switch(a){case"hali":t=$.a?"\u09b9\u09be\u09b2\u09bf":"hali"
break
case"dozen":t=$.a?"\u09a1\u099c\u09a8":"dozen"
break
case"tray":t=$.a?"\u099f\u09cd\u09b0\u09c7":"trays"
break
default:t=$.a?"\u099f\u09bf":"eggs"
break}return t},
aj(a){var t=u.t,s=A.c([a],t)
t=A.c([10],t)
t=A.es(A.C(A.m(s),A.m(t)),2)
s=$.a?"\u0995\u09c7\u099c\u09bf":"kg"
return t+" "+s},
aE(a){var t=u.t,s=A.c([a],t)
t=A.c([100],t)
t=A.es(A.C(A.m(s),A.m(t)),1)
s=$.a?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return t+" "+s},
d3(a,b){var t=A.a6(a,b,!1),s=b===0?"":A.aL("\\.?0+$",!0)
A.om(0,0,t.length,"startIndex")
return A.y(A.pg(t,s,"",0),null)},
es(a,b){var t=b===1?10:100
if(B.a.B(a,t)===0)return A.y(A.A(B.a.U(a,t)),null)
if(b===2&&B.a.B(a,10)===0)return A.a6(B.a.t(a,10),1,null)
return A.a6(a,b,null)},
jf:function jf(){},
jh:function jh(){},
jg:function jg(){},
d2:function d2(a){this.a=a},
au(a){var t
u.g.a(a)
t=a==null?B.h:a
return J.L(t,u.P)},
mN(e0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6="state",c7="id",c8="placed_on",c9=864e8,d0="batch_id",d1="animal_id",d2="name",d3="unit_id",d4="in_store",d5=u.P,d6=d5.a(e0.h(0,"me")),d7=u.j.a(d6.h(0,"can")),d8=A.f(e0.h(0,"today")),d9=J.O(d7)
if(!d9.v(d7,"daily"))return A.c([],u.X)
t=d5.a(e0.h(0,"farm")).h(0,"settings")
s=u.f
r=s.b(t)?t:B.i
q=A.au(e0.h(0,"marks"))
p=A.c([],u.X)
if(J.o(d5.a(e0.h(0,"farm")).h(0,"mode"),"easy")){o=u.g.a(r.h(0,"extras"))
n=J.c2(o==null?B.h:o,"weigh")}else n=!0
m=new A.jL(q,d8,p)
for(o=A.au(e0.h(0,"batches")),l=o.$ti,o=new A.l(o,o.gk(0),l.i("l<i.E>")),k=u.N,j=u.z,i=u.ab,h=u.g,g=u.b1,f=d8+"T00:00:00Z",l=l.i("i.E");o.j();){e=o.d
if(e==null)e=l.a(e)
if(!B.hk.v(0,e.h(0,c6)))continue
d=A.f(e.h(0,c7))
c=A.ox(e,d8)
if(c.length!==0)m.$4$about$n("missing:"+d,B.b.gH(c),d,c.length)
if(!A.ow(e).v(0,d8)){b=A.B(r.h(0,"time_daily"))
if(b==null)b="07:00"
m.$4$about$time("daily:"+d,d8,d,b)}b=A.B(d5.a(e.h(0,"figures")).h(0,"avg_on"))
if(b==null)b=A.f(e.h(0,c8))
a=A.r(r.h(0,"weigh_days"))
if(a==null)a=7
a0=B.f.A(A.x(b+"T00:00:00Z").F(864e8*a).E(),0,10)
if(n){if(a0===d8)b=0
else b=a0<d8?-1:1
b=b<=0}else b=!1
if(b)m.$3$about("weigh:"+d,a0,d)
b=A.r(r.h(0,"signal_percent"))
a1=A.rL(e,d8,b==null?15:b)
if(a1!=null){b=A.f(a1.h(0,"on"))
a=A.b0(k,j)
a.D(0,a1)
a.a7(0,"on")
m.$4$about$more("signal:"+d,b,d,a)}a2=s.b(e.h(0,"plan"))?s.a(e.h(0,"plan")):B.i
a3=A.f(e.h(0,c8))
e=A.x(f)
b=a3+"T00:00:00Z"
a=A.x(b)
a4=B.a.t(e.b-a.b+1000*(e.a-a.a),c9)
a=h.a(a2.h(0,"feed"))
e=A.a0(J.L(a==null?B.h:a,s),s)
a=A.c([],g)
for(a5=e.length,a6=0;a6<e.length;e.length===a5||(0,A.F)(e),++a6)a.push(new A.bV(A.e(e[a6].h(0,"day")),null))
a5=A.c([],g)
a7=h.a(a2.h(0,"widen"))
a7=J.a2(a7==null?B.h:a7)
while(a7.j())a5.push(new A.bV(A.e(a7.gm()),null))
a7=A.c([],g)
a8=h.a(a2.h(0,"light"))
a8=J.L(a8==null?B.h:a8,s)
a9=a8.$ti
a8=new A.l(a8,a8.gk(0),a9.i("l<i.E>"))
a9=a9.i("i.E")
while(a8.j()){b0=a8.d
if(b0==null)b0=a9.a(b0)
a7.push(new A.bV(A.e(b0.h(0,"day")),A.r(b0.h(0,"min"))))}b1=A.t(["feed_step",a,"widen",a5,"light",a7],k,i)
for(a=new A.bH(b1,b1.r,b1.e,A.E(b1).i("bH<1,2>"));a.j();){a5=a.d
b2=a5.a
a5=J.nk(a5.b,new A.jM(a4))
b3=A.a0(a5,a5.$ti.i("p.E"))
if(b3.length===0)continue
b4=B.b.an(b3,new A.jN())
a5=B.f.A(A.x(b).F(864e8*b4.a).E(),0,10)
a7=A.P(k,j)
if(b2==="feed_step")a7.l(0,"what",[B.b.b0(e,new A.jO(b4)).h(0,"stage")])
m.$5$about$more$n(b2+":"+d,a5,d,a7,b4.b)}}for(s=A.au(e0.h(0,"vaccinations")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<i.E>")),o=o.i("i.E");s.j();){l=s.d
if(l==null)l=o.a(l)
a0=A.f(l.h(0,"due_on"))
if(J.o(l.h(0,c6),"due")){i=B.f.A(A.x(f).F(1728e8).E(),0,10)
if(a0===i)i=0
else i=a0<i?-1:1
i=i<=0}else i=!1
if(i){i=A.j(l.h(0,c7))
g=l.h(0,d0)
m.$4$about$more("vaccine:"+i,a0,A.B(g==null?l.h(0,d1):g),A.t(["title",l.h(0,d2),"until",l.h(0,"until_on")],k,j))}}for(s=A.au(e0.h(0,"units")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<i.E>")),o=o.i("i.E");s.j();){l=s.d
if(l==null)l=o.a(l)
b5=A.B(l.h(0,"rest_until"))
i=!1
if(J.o(l.h(0,c6),"resting"))if(b5!=null){if(b5===d8)i=0
else i=b5<d8?-1:1
i=i<=0}if(i)m.$3$about("rest:"+A.j(l.h(0,c7)),b5,A.f(l.h(0,c7)))}for(s=A.au(e0.h(0,"plans")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<i.E>")),o=o.i("i.E");s.j();){l=s.d
if(l==null)l=o.a(l)
b6=A.f(l.h(0,"place_on"))
b7=B.f.A(A.x(b6+"T00:00:00Z").F(-6048e8).E(),0,10)
if(b6===d8)i=0
else i=b6<d8?-1:1
if(i<=0)m.$4$about$n("place:"+A.j(l.h(0,c7)),b6,A.B(l.h(0,d3)),A.e(l.h(0,"birds")))
else{if(b7===d8)i=0
else i=b7<d8?-1:1
if(i<=0){i=A.j(l.h(0,c7))
g=A.B(l.h(0,d3))
l=A.e(l.h(0,"birds"))
m.$5$about$more$n("book:"+i,b7,g,A.t(["on",b6],k,j),l)}}}for(s=A.au(e0.h(0,"hatches")),o=s.$ti,s=new A.l(s,s.gk(0),o.i("l<i.E>")),o=o.i("i.E");s.j();){l=s.d
if(l==null)l=o.a(l)
if(l.h(0,"hatched_on")!=null)continue
i=A.f(l.h(0,"set_on"))
g=A.e(l.h(0,"days"))
b8=B.f.A(A.x(i+"T00:00:00Z").F(864e8*g).E(),0,10)
g=A.f(l.h(0,"set_on"))
i=A.e(l.h(0,"check_day"))
b9=B.f.A(A.x(g+"T00:00:00Z").F(864e8*i).E(),0,10)
if(b8===d8)i=0
else i=b8<d8?-1:1
if(i<=0){i=A.j(l.h(0,c7))
g=A.e(l.h(0,"eggs"))
m.$4$more$n("hatch:"+i,b8,A.t(["title",l.h(0,d2)],k,j),g)}else{if(b9===d8)i=0
else i=b9<d8?-1:1
if(i<=0&&l.h(0,"checked_on")==null){i=A.j(l.h(0,c7))
g=A.e(l.h(0,"eggs"))
m.$4$more$n("candle:"+i,b9,A.t(["title",l.h(0,d2)],k,j),g)}}}s=A.au(e0.h(0,"animals"))
o=s.$ti
c0=new A.D(s,o.i("z(i.E)").a(new A.jP()),o.i("D<i.E>")).gk(0)
if(c0>0)for(a6=0;a6<2;++a6){s={}
o=B.b0[a6]
s.a=null
s.a=o.a
c1=o.b
o=h.a(e0.h(0,"milk"))
o=J.L(o==null?B.h:o,d5)
if(!o.Y(o,new A.jQ(s,d8))){s=s.a
o=A.B(r.h(0,"time_"+s))
if(o==null)o=c1
m.$4$n$time("milk:"+s,d8,c0,o)}}A.rT(e0,r,m)
A.rS(e0,m)
for(d5=A.au(e0.h(0,"items")),s=d5.$ti,d5=new A.l(d5,d5.gk(0),s.i("l<i.E>")),s=s.i("i.E");d5.j();){o=d5.d
if(o==null)o=s.a(o)
l=A.e(o.h(0,d4))
i=A.r(o.h(0,"use_per_day"))
if(i==null)i=0
if(i>0)c2=B.a.U(l>0?l:0,i)
else c2=null
if(J.o(o.h(0,"kind"),"feed")&&c2!=null&&c2<=3)m.$4$about$n("feed_low:"+A.j(o.h(0,c7)),d8,A.f(o.h(0,c7)),c2)
else if(o.h(0,"low_qty")!=null&&A.e(o.h(0,d4))<A.e(o.h(0,"low_qty")))m.$4$about$n("stock_low:"+A.j(o.h(0,c7)),d8,A.f(o.h(0,c7)),A.e(o.h(0,d4)))
c3=A.B(o.h(0,"expires_on"))
l=!1
if(c3!=null)if(A.e(o.h(0,d4))>0){l=B.f.A(A.x(f).F(2592e9).E(),0,10)
if(c3===l)l=0
else l=c3<l?-1:1
l=l<=0}if(l){l=A.j(o.h(0,c7))
o=A.f(o.h(0,c7))
i=A.x(c3+"T00:00:00Z")
h=A.x(f)
m.$4$about$n("expires:"+l,c3,o,B.a.t(i.b-h.b+1000*(i.a-h.a),c9))}}for(d5=A.au(e0.h(0,"holds")),s=d5.$ti,d5=new A.l(d5,d5.gk(0),s.i("l<i.E>")),o=u.s,s=s.i("i.E");d5.j();){l=d5.d
if(l==null)l=s.a(l)
i=A.c([],o)
for(a6=0;a6<3;++a6){c4=B.I[a6]
h=c4+"_days"
g=A.r(l.h(0,h))
if((g==null?0:g)>0){g=A.f(l.h(0,"last_dose_on"))
g=A.dS(A.r(l.h(0,h)),g).a===d8
h=g}else h=!1
if(h)i.push(c4)}if(i.length!==0){h=A.j(l.h(0,c7))
g=l.h(0,d0)
m.$4$about$more("hold_ends:"+h,d8,A.B(g==null?l.h(0,d1):g),A.t(["what",i],k,j))}}for(d5=A.au(e0.h(0,"tasks")),s=d5.$ti,d5=new A.l(d5,d5.gk(0),s.i("l<i.E>")),s=s.i("i.E");d5.j();){o=d5.d
if(o==null)o=s.a(o)
if(o.h(0,"for_id")!=null&&!J.o(o.h(0,"for_id"),d6.h(0,c7))&&!d9.v(d7,"accept"))continue
a0=A.f(o.h(0,"due_on"))
c5=A.r(o.h(0,"repeat_days"))
if(c5!=null){if(a0===d8)l=0
else l=a0<d8?-1:1
l=l<0}else l=!1
if(l){l=A.x(f)
i=a0+"T00:00:00Z"
h=A.x(i)
h=B.a.U(B.a.t(l.b-h.b+1000*(l.a-h.a),c9),c5)
a0=B.f.A(A.x(i).F(864e8*(h*c5)).E(),0,10)}if(a0===d8)l=0
else l=a0<d8?-1:1
if(l<=0){l=A.j(o.h(0,c7))
i=A.B(o.h(0,"time"))
h=o.h(0,d3)
if(h==null)h=o.h(0,d0)
h=A.B(h==null?o.h(0,d1):h)
g=A.P(k,j)
g.l(0,"title",o.h(0,"title"))
o=o.h(0,"group")
if(o!=null)g.l(0,"group",o)
m.$5$about$more$time("own:"+l,a0,h,g,i)}}B.b.L(p,new A.jR(new A.jS()))
return p},
rS(a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5="party_id",a6=A.f(a9.h(0,"today")),a7=u.f,a8=a7.b(a9.h(0,"books"))?a7.a(a9.h(0,"books")):B.i
for(t=u.P,s=u.N,r=u.z,q=u.g,p=0;p<4;++p){o=B.e9[p]
n=q.a(a8.h(0,o.a))
n=J.L(n==null?B.h:n,t)
m=n.$ti
n=new A.l(n,n.gk(0),m.i("l<i.E>"))
m=m.i("i.E")
o=o.b+":"
while(n.j()){l=n.d
if(l==null)l=m.a(l)
k=A.B(l.h(0,"until"))
j=!1
if(J.o(l.h(0,"open"),!0))if(k!=null){if(k===a6)j=0
else j=k<a6?-1:1
j=j<=0&&l.h(0,"opened_on")==null}if(j){j=A.j(l.h(0,"id"))
i=l.h(0,"batch_id")
if(i==null)i=l.h(0,"animal_id")
if(i==null)i=l.h(0,"unit_id")
i=A.B(i==null?l.h(0,a5):i)
h=A.P(s,r)
if(l.h(0,"name")!=null)h.l(0,"title",l.h(0,"name"))
b0.$4$about$more(o+j,k,i,h)}}}for(o=A.au(a8.h(0,"loan")),n=o.$ti,o=new A.l(o,o.gk(0),n.i("l<i.E>")),n=n.i("i.E"),m=a6+"T00:00:00Z";o.j();){l=o.d
if(l==null)l=n.a(l)
if(!J.o(l.h(0,"open"),!0))continue
g=A.e(l.h(0,"paid_p"))+A.e(l.h(0,"interest_p"))
j=q.a(l.h(0,"dues"))
j=J.L(j==null?B.h:j,t)
f=j.ap(j)
B.b.L(f,new A.jI())
for(j=f.length,p=0;p<f.length;f.length===j||(0,A.F)(f),++p){e=f[p]
d=A.e(e.h(0,"p"))
c=A.f(e.h(0,"on"))
g-=d
if(g>=0)continue
j=B.f.A(A.x(m).F(2592e8).E(),0,10)
if(c===j)j=0
else j=c<j?-1:1
if(j<=0){j=A.j(l.h(0,"id"))
l=A.B(l.h(0,a5))
i=-g
i=i<d?i:d
b0.$4$about$n("loan:"+j,c,l,i)}break}}b=a9.h(0,"around")
a=a7.b(b)?b.h(0,"weather"):null
a0=t.a(a9.h(0,"farm")).h(0,"settings")
a1=a7.b(a0)?a0:B.i
t=A.au(a7.b(a)?a.h(0,"days"):null)
q=t.$ti
t=new A.l(t,t.gk(0),q.i("l<i.E>"))
q=q.i("i.E")
while(t.j()){a7=t.d
if(a7==null)a7=q.a(a7)
c=A.f(a7.h(0,"on"))
if(c===a6)o=0
else o=c<a6?-1:1
if(o>=0){o=B.f.A(A.x(m).F(864e8).E(),0,10)
if(c===o)o=0
else o=c<o?-1:1
o=o>0}else o=!0
if(o)continue
for(a7=[new A.aW("hot",A.e(a7.h(0,"high_c10")),1),new A.aW("cold",A.e(a7.h(0,"low_c10")),-1)],o=a7.length,p=0;p<o;++p){n=a7[p]
a2=n.a
a3=n.b
a4=A.r(a1.h(0,a2+"_c10"))
if(a4!=null&&(a3-a4)*n.c>=0)b0.$4$more$n(a2+":"+c,a6,A.t(["on",c],s,r),a3)}}a7=A.c([],u.s)
for(t=A.au(a8.h(0,"safety")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
a7.push(A.f((r==null?s.a(r):r).h(0,"on")))}B.b.av(a7)
if(a7.length!==0){e=A.U(B.b.ga9(a7),7)
if(B.f.u(e,a6)<=0)b0.$2("safety:week",e)}},
rT(c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3="animal_id",b4="served_on",b5="state",b6="id",b7=864e8,b8="calved_on",b9=A.f(c5.h(0,"today")),c0=new A.jJ(b9),c1=u.N,c2=u.P,c3=A.P(c1,c2),c4=A.P(c1,c1)
for(t=A.au(c5.h(0,"services")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.f(r.h(0,b3))
p=A.f(r.h(0,b4))
o=c4.h(0,q)
if(o==null)o=""
if(o===p)o=0
else o=o<p?-1:1
if(o<0)c4.l(0,q,p)
if(r.h(0,"ended_on")==null&&B.P.v(0,r.h(0,b5)))c3.l(0,q,r)}for(t=A.au(c5.h(0,"animals")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E"),r=b9+"T00:00:00Z",o=u.z,n=u.g,m=u.s,l=u.f;t.j();){k=t.d
if(k==null)k=s.a(k)
j=A.B(k.h(0,"species"))
i=A.mu(c6,j==null?"cow":j)
h=A.f(k.h(0,b6))
if(J.o(k.h(0,b5),"calf")){g=l.b(k.h(0,"care"))?l.a(k.h(0,"care")):B.i
f=A.B(k.h(0,"born_on"))
k=A.c([],m)
if(g.h(0,"colostrum_min")==null)k.push("colostrum")
if(g.h(0,"navel_on")==null)k.push("navel")
if(f==null)continue
j=A.x(r)
e=f+"T00:00:00Z"
d=A.x(e)
c=B.a.t(j.b-d.b+1000*(j.a-d.a),b7)
b=A.r(c6.h(0,"wean_days"))
if(c<=3&&k.length!==0)c7.$4$about$more("calf:"+h,f,h,A.t(["what",k],c1,o))
if(b!=null&&c>=b)c7.$4$about$n("wean:"+h,B.f.A(A.x(e).F(864e8*b).E(),0,10),h,c)
continue}if(!J.o(k.h(0,"sex"),"f"))continue
a=c3.h(0,h)
a0=A.B(k.h(0,b8))
if(a==null){a1=c4.h(0,h)
if(a1==null)a1=""
j=n.a(k.h(0,"events"))
j=J.L(j==null?B.h:j,c2)
e=j.$ti
j=new A.l(j,j.gk(0),e.i("l<i.E>"))
e=e.i("i.E")
while(j.j()){d=j.d
if(d==null)d=e.a(d)
if(J.o(d.h(0,"kind"),"heat")){a2=A.f(d.h(0,"on"))
if(a2===a1)a2=0
else a2=a2<a1?-1:1
a2=a2>0}else a2=!1
if(a2)a1=A.f(d.h(0,"on"))}j=a0==null
if(!j){e=A.x(r)
d=A.x(a0+"T00:00:00Z")
a3=B.a.t(e.b-d.b+1000*(e.a-d.a),b7)>=i.a[4]}else a3=!0
if(a1!==""){j=j?"":a0
if(a1===j)j=0
else j=a1<j?-1:1
j=j>=0&&a3&&i.a[1]!=null}else j=!1
if(j){j=i.a[1]
j.toString
a4=A.mi(j,B.f.A(A.x(r).F(-864e8).E(),0,10),a1)
j=B.f.A(A.x(r).F(b7).E(),0,10)
if(a4===j)j=0
else j=a4<j?-1:1
if(j<=0){if(a4===b9)j=0
else j=a4<b9?-1:1
j=j<0?a4:b9
c7.$4$about$more("heat:"+h,j,h,A.t(["on",a4],c1,o))}}}else{a5=A.f(a.h(0,b4))
if(!J.o(a.h(0,b5),"pregnant")){j=i.a
e=j[1]
a6=e==null?null:B.f.A(A.x(a5+"T00:00:00Z").F(864e8*e).E(),0,10)
j=j[0]
a7=j==null?null:B.f.A(A.x(a5+"T00:00:00Z").F(864e8*j).E(),0,10)
if(a7!=null&&c0.$1(a7)){if(J.o(a.h(0,b5),"waiting")){j=A.j(a.h(0,b6))
e=A.x(r)
d=A.x(a5+"T00:00:00Z")
c7.$4$about$n("pregnancy:"+j,a7,h,B.a.t(e.b-d.b+1000*(e.a-d.a),b7))}}else{j=!1
if(a6!=null)if(c0.$1(a6)){j=A.x(r)
e=A.x(a6+"T00:00:00Z")
e=B.a.t(j.b-e.b+1000*(j.a-e.a),b7)<=3
j=e}if(j)c7.$3$about("return:"+A.j(a.h(0,b6)),a6,h)}}else{j=i.a
e=j[3]
if(e!=null){a8=B.f.A(A.x(a5+"T00:00:00Z").F(864e8*e).E(),0,10)
e=a8+"T00:00:00Z"
d=A.x(e)
a2=A.x(r)
a9=B.a.t(d.b-a2.b+1000*(d.a-a2.a),b7)
if(J.o(k.h(0,b5),"milking")&&j[2]!=null){j=j[2]
j.toString
b0=B.f.A(A.x(e).F(864e8*-j).E(),0,10)
if(c0.$1(b0))c7.$4$about$n("dry:"+h,b0,h,a9)}b1=B.f.A(A.x(e).F(-12096e8).E(),0,10)
if(c0.$1(b1))c7.$5$about$more$n("calve:"+A.j(a.h(0,b6)),b1,h,A.t(["on",a8],c1,o),a9)}}}if(J.o(k.h(0,b5),"milking")){k=n.a(c5.h(0,"milk"))
k=J.L(k==null?B.h:k,c2)
j=A.r(c6.h(0,"signal_percent"))
b2=A.rU(k,h,b9,j==null?15:j)
if(b2!=null)c7.$4$about$n("milk_drop:"+h,b9,h,b2)}}for(c1=A.au(c5.h(0,"calvings")),c2=c1.$ti,c1=new A.l(c1,c1.gk(0),c2.i("l<i.E>")),c2=c2.i("i.E");c1.j();){t=c1.d
if(t==null)t=c2.a(t)
if(J.o(t.h(0,"placenta"),"waiting")){s=A.j(t.h(0,b6))
r=A.f(t.h(0,b8))
o=A.B(t.h(0,"time"))
c7.$4$about$time("placenta:"+s,r,A.f(t.h(0,b3)),o)}}},
rU(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=null,j=u.N,i=u.S,h=A.P(j,i),g=A.P(j,i)
for(j=a.$ti,t=new A.l(a,a.gk(0),j.i("l<i.E>")),s=u.f,j=j.i("i.E");t.j();){r=t.d
if(r==null)r=j.a(r)
q=A.f(r.h(0,"on"))
p=s.b(r.h(0,"cows"))?A.r(s.a(r.h(0,"cows")).h(0,b)):k
if(p!=null){if(q===c)r=0
else r=q<c?-1:1
r=r>=0}else r=!0
if(r)continue
r=h.h(0,q)
h.l(0,q,(r==null?0:r)+p)
r=g.h(0,q)
g.l(0,q,(r==null?0:r)+1)}o=A.U(c,-1)
n=new A.a9(g,g.$ti.i("a9<2>")).G(0,0,new A.jK(),i)
if(h.h(0,o)!=null){j=g.h(0,o)
j.toString
j=j<n}else j=!0
if(j)return k
j=h.h(0,o)
j.toString
i=A.c([],u.k)
for(t=o+"T00:00:00Z",m=7;m>0;--m){l=B.f.A(A.x(t).F(864e8*-m).E(),0,10)
s=g.h(0,l)
i.push((s==null?0:s)===n?h.h(0,l):k)}j=A.fc(i,d,j).a
if(j[3]==="low"){j=j[1]
j.toString
i=u.t
j=A.c([-j],i)
i=A.c([10],i)
i=A.C(A.m(j),A.m(i))
j=i}else j=k
return j},
ox(a,b){var t,s,r=A.ow(a),q=A.U(b,-30),p=a.h(0,"counted_from"),o=A.f(p==null?a.h(0,"placed_on"):p)
p=A.c([],u.s)
t=B.f.u(o,q)>0?o:q
for(;;){if(t===b)s=0
else s=t<b?-1:1
if(!(s<0))break
if(!r.v(0,t))p.push(t)
t=B.f.A(A.x(t+"T00:00:00Z").F(864e8).E(),0,10)}return p},
ow(a){var t,s,r,q=A.oa(u.N)
for(t=A.au(a.h(0,"days")),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
if(J.o(r.h(0,"written"),!0))q.q(0,A.f(r.h(0,"on")))}return q},
jL:function jL(a,b,c){this.a=a
this.b=b
this.c=c},
jM:function jM(a){this.a=a},
jN:function jN(){},
jO:function jO(a){this.a=a},
jP:function jP(){},
jQ:function jQ(a,b){this.a=a
this.b=b},
jS:function jS(){},
jR:function jR(a){this.a=a},
jI:function jI(){},
jJ:function jJ(a){this.a=a},
jK:function jK(){},
iY:function iY(a){this.a=a
this.b=0},
rr(a){var t=$.nd()
if(t.b.test(a))return A.c([A.rt(a)],u.v)
t=$.pn()
if(t.b.test(a)){if(!B.f.v(a,t))A.a4(A.bk(a.length>10?B.f.A(a,0,10)+"...":a,"alphaNumeric","String does not contain valid ALPHA-NUM character set"))
return A.c([new A.ei(a)],u.v)}t=new A.c4(a)
if(t.Y(t,new A.j_()))return A.c([new A.ej(26),new A.cR(B.z.bA(a))],u.v)
return A.c([new A.cR(B.z.bA(a))],u.v)},
rt(a){var t,s,r,q,p,o,n=$.nd()
if(!n.b.test(a))throw A.v(A.bk(a.length>10?B.f.A(a,0,10)+"...":a,"numberString","string can only contain digits 0-9"))
n=a.length
t=new Uint8Array(n)
for(s=new A.c4(a),r=u.e8,s=new A.l(s,s.gk(0),r.i("l<i.E>")),r=r.i("i.E"),q=0;s.j();q=o){p=s.d
if(p==null)p=r.a(p)
o=q+1
if(!(q<n))return A.h(t,q)
t[q]=p-48}return new A.ek(t)},
j_:function j_(){},
cR:function cR(a){this.b=a},
ek:function ek(a){this.a=a},
ei:function ei(a){this.a=a},
iX:function iX(){},
ej:function ej(a){this.a=a},
j0:function j0(a,b){this.a=a
this.b=b},
ig:function ig(a,b){this.a=a
this.b=b},
c9:function c9(a,b,c){this.c=a
this.a=b
this.b=c},
mF(a,b){var t,s,r,q,p
for(t=a.a,s=t.length,r=0,q=0;q<t.length;t.length===s||(0,A.F)(t),++q){p=t[q]
r+=4+p.gai().b7(b)+p.ga1(p)}return r},
j1:function j1(a){this.a=a},
j2(a,b){var t,s,r,q,p,o=a.length,n=0
for(;;){if(!(n<o&&a[n]===0))break;++n}t=o-n
s=t+b
r=new Uint8Array(s)
for(q=0;q<t;++q){p=q+n
if(!(p<o))return A.h(a,p)
p=a[p]
if(!(q<s))return A.h(r,q)
r[q]=p}return new A.el(r)},
el:function el(a){this.a=a},
rq(a,b,c){var t,s,r,q,p,o
A.om(c,1,40,"minTypeNumber")
t=A.mF(b,1)
s=A.mF(b,10)
r=A.mF(b,27)
for(q=c;q<=40;++q){p=A.ok(q,a)
A:{if(q<10){o=t
break A}if(q<27){o=s
break A}o=r
break A}if(o<=p)return q}throw A.v(new A.ig(r,A.ok(40,a)))},
tr(a,b,c){var t,s,r,q,p,o,n,m,l,k=A.ru(a,b)
for(t=k.length,s=0,r=0;r<t;++r)s+=k[r].b*8
q=new A.iY(new Uint8Array(32))
for(p=0;p<c.length;++p){o=c[p]
q.W(o.gai().c,4)
q.W(o.gk(o),o.gai().b7(a))
o.aF(q)}if(q.b+4<=s)q.W(0,4)
n=8-B.a.B(q.b,8)
if(n<8)q.W(0,n)
for(m=0;;m=l){if(q.b>=s)break
l=m+1
q.W((m&1)===0?236:17,8)}return A.tq(q,k)},
tq(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a1.length,d=u.eg,c=A.aS(e,null,!1,d),b=a1.length,a=A.aS(b,null,!1,d)
for(t=0,s=0,r=0,q=0;d=a1.length,q<d;++q,t=n){d=a1[q]
p=d.b
o=d.a-p
s=Math.max(s,p)
r=Math.max(r,o)
d=a0.a
n=t+p
m=new Uint8Array(d.subarray(t,A.oY(t,n,d.length)))
B.b.l(c,q,m)
B.b.l(a,q,A.tp(m,o))}for(l=0,k=0;k<d;++k)l+=a1[k].a
j=new Uint8Array(l)
for(i=0,k=0;k<s;++k)for(q=0;q<d;++q){if(!(q<e))return A.h(c,q)
m=c[q]
if(k<m.length){h=i+1
g=m[k]
if(!(i>=0&&i<l))return A.h(j,i)
j[i]=g
i=h}}for(k=0;k<r;++k)for(q=0;q<d;++q){if(!(q<b))return A.h(a,q)
f=a[q]
if(k<f.length){h=i+1
e=f[k]
if(!(i>=0&&i<l))return A.h(j,i)
j[i]=e
i=h}}return j},
tp(a,b){var t,s,r,q,p,o=A.tx(b),n=o.a.length-1,m=A.j2(a,n).cs(o),l=new Uint8Array(n)
for(t=m.a,s=t.length,r=0;r<n;++r){q=r+s-n
if(q>=0){if(!(q<s))return A.h(t,q)
p=t[q]}else p=0
if(!(r<n))return A.h(l,r)
l[r]=p}return l},
tx(a){var t,s=u.t,r=A.j2(A.c([1],s),0)
for(t=0;t<a;++t)r=r.ct(A.j2(A.c([1,$.eK()[B.a.B(t,255)]],s),0))
return r},
iZ:function iZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
rs(a){var t,s,r,q,p,o,n,m,l,k,j,i=a.c,h=a.a,g=a.b,f=i*i,e=new Uint8Array(f),d=new A.cS(i,h,g,e)
B.j.cl(e,0,f,0)
d.aU(0,0)
t=i-7
d.aU(t,0)
d.aU(0,t)
d.c6()
d.c7()
d.bs(0,!0)
if(h>=7)d.bt(!0)
s=new Uint8Array(f)
B.j.au(s,0,f,e)
t=A.oj(a,0,s)
r=a.e
if(r==null){r=A.tr(h,g,a.d.a)
a.sbT(r)}t.c0(r)
q=new Uint8Array(f)
for(p=17976931348623157e292,o=0,n=null,m=0;m<8;++m){B.j.au(q,0,f,s)
l=new A.cS(i,h,g,q)
l.bQ(m,e)
k=A.tU(l)
if(k<p){if(n==null)n=new Uint8Array(f)
B.j.au(n,0,f,q)
o=m
p=k}}n.toString
j=A.oj(a,o,n)
j.bs(o,!1)
if(j.b>=7)j.bt(!1)
return j},
oj(a,b,c){return new A.cS(a.c,a.a,a.b,c)},
tU(a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a7.a,a6=a7.e
for(t=a5-1,s=a6.length,r=a5-6,q=2*a5,p=3*a5,o=4*a5,n=5*a5,m=6*a5,l=0,k=0,j=0;j<a5;++j){i=j*a5
for(h=j<t,g=j>0,f=j<r,e=0;e<a5;++e){d=i+e
if(!(d<s))return A.h(a6,d)
c=a6[d]
b=c===2
if(b)++k
if(g){a=d-a5
if(e>0){a0=a-1
if(!(a0>=0))return A.h(a6,a0)
a0=a6[a0]===c}else a0=!1
a1=a0?1:0
if(!(a>=0))return A.h(a6,a)
if(a6[a]===c)++a1
if(e<t&&a6[a+1]===c)++a1}else a1=0
a0=e>0
if(a0){a2=d-1
if(!(a2>=0))return A.h(a6,a2)
a2=a6[a2]===c}else a2=!1
if(a2)++a1
a2=e<t
if(a2){a3=d+1
if(!(a3<s))return A.h(a6,a3)
a3=a6[a3]===c}else a3=!1
if(a3)++a1
if(h){a4=d+a5
if(a0){a0=a4-1
if(!(a0<s))return A.h(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1
if(!(a4<s))return A.h(a6,a4)
if(a6[a4]===c)++a1
if(a2){a0=a4+1
if(!(a0<s))return A.h(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1}if(a1>5)l+=3+a1-5
if(h&&a2){a0=d+1
if(!(a0<s))return A.h(a6,a0)
a2=!1
if(c===a6[a0]){a0=d+a5
if(!(a0<s))return A.h(a6,a0)
if(c===a6[a0]){++a0
if(!(a0<s))return A.h(a6,a0)
a0=c===a6[a0]}else a0=a2}else a0=a2
if(a0)l+=3}if(b){b=!1
if(e<r){a0=d+1
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===1){a0=d+2
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===2){a0=d+3
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===2){a0=d+4
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===2){a0=d+5
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===1){b=d+6
if(!(b<s))return A.h(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40
b=!1
if(f){a0=d+a5
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===1){a0=d+q
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===2){a0=d+p
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===2){a0=d+o
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===2){a0=d+n
if(!(a0<s))return A.h(a6,a0)
if(a6[a0]===1){b=d+m
if(!(b<s))return A.h(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40}}}return l+Math.abs(100*k/a5/a5-50)/5*10},
tC(a){var t
switch(a){case 0:t=new A.lR()
break
case 1:t=new A.lS()
break
case 2:t=new A.lT()
break
case 3:t=new A.lU()
break
case 4:t=new A.lV()
break
case 5:t=new A.lW()
break
case 6:t=new A.lX()
break
case 7:t=new A.lY()
break
default:t=A.a4(A.bk(a,"maskPattern","Invalid mask pattern"))}return t},
cS:function cS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=d},
lR:function lR(){},
lS:function lS(){},
lT:function lT(){},
lU:function lU(){},
lV:function lV(){},
lW:function lW(){},
lX:function lX(){},
lY:function lY(){},
ru(a,b){var t,s,r,q,p,o,n,m=A.p0(a,b),l=m.length,k=l/3|0,j=A.c([],u.fh)
for(t=0;t<k;++t){s=t*3
if(!(s<l))return A.h(m,s)
r=m[s]
q=s+1
if(!(q<l))return A.h(m,q)
p=m[q]
s+=2
if(!(s<l))return A.h(m,s)
o=m[s]
for(n=0;n<r;++n)B.b.q(j,new A.em(p,o))}return j},
ok(a,b){var t,s,r,q,p=A.p0(a,b),o=p.length,n=o/3|0
for(t=0,s=0;s<n;++s){r=s*3
if(!(r<o))return A.h(p,r)
q=p[r]
r+=2
if(!(r<o))return A.h(p,r)
t+=q*p[r]*8}return t},
p0(a,b){var t
switch(b.a){case 1:t=(a-1)*4
if(!(t>=0&&t<160))return A.h(B.k,t)
t=B.k[t]
break
case 0:t=(a-1)*4+1
if(!(t>=0&&t<160))return A.h(B.k,t)
t=B.k[t]
break
case 3:t=(a-1)*4+2
if(!(t>=0&&t<160))return A.h(B.k,t)
t=B.k[t]
break
case 2:t=(a-1)*4+3
if(!(t>=0&&t<160))return A.h(B.k,t)
t=B.k[t]
break
default:t=null}return t},
em:function em(a,b){this.a=a
this.b=b},
eF(){var t=u.Y.a($.G.h(0,"farm"))
t=t==null?null:t.h(0,"settings")
return new A.d2(u.f.b(t)?t:B.i)},
p6(a){return A.t(["icon",a.a,"title",a.b,"under",a.c],u.N,u.z)},
u_(a){var t,s=$.G.h(0,"standards")
A:{if(u.f.b(s)){t=u.c9.a(s.h(0,A.j(a.h(0,"standard_id"))))
break A}t=null
break A}return t},
n3(a){var t=a.a
return A.t(["icon",t[0],"title",t[1],"under",t[2],"value",t[3]],u.N,u.z)},
n0(a,b){var t,s,r=u.g.a($.G.h(0,a))
if(r==null)r=B.h
t=u.P
r=J.L(r,t)
s=r.$ti
return A.aC(new A.D(r,s.i("z(i.E)").a(new A.lQ(b)),s.i("D<i.E>")),t)},
oX(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.c([],u.X)
for(t=a.length,s=u.N,r=u.z,q=u.P,p=u.g,o=u.gT,n=0;n<a.length;a.length===t||(0,A.F)(a),++n){m=a[n]
if(m.aY(b)){l=m.aj()
k=A.b0(s,r)
k.D(0,l)
l=m.c
if(l==="qty")k.D(0,new A.lN(b,m).$0())
if(l==="lines"){l=A.c([],o)
j=p.a(b.h(0,m.a))
j=J.L(j==null?B.h:j,q)
i=j.$ti
j=new A.l(j,j.gk(0),i.i("l<i.E>"))
h=m.Q
i=i.i("i.E")
while(j.j()){g=j.d
l.push(A.oX(h,g==null?i.a(g):g))}k.l(0,"rows",l)}f.push(k)}}return f},
uZ(){var t,s=new A.mc()
if(typeof s=="function")A.a4(A.cp("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.to,s)
t[$.nb()]=s
v.G.farmCore=t},
lQ:function lQ(a){this.a=a},
lN:function lN(a,b){this.a=a
this.b=b},
kf:function kf(){},
kg:function kg(){},
kh:function kh(){},
ks:function ks(){},
kD:function kD(){},
kO:function kO(){},
kZ:function kZ(){},
l9:function l9(){},
lk:function lk(){},
lv:function lv(){},
lG:function lG(){},
ki:function ki(){},
kj:function kj(){},
kk:function kk(){},
kl:function kl(){},
km:function km(){},
kn:function kn(){},
ko:function ko(){},
kp:function kp(){},
kq:function kq(){},
kr:function kr(){},
kt:function kt(){},
ku:function ku(){},
kv:function kv(){},
kw:function kw(){},
kx:function kx(){},
ky:function ky(){},
kz:function kz(){},
kA:function kA(){},
kB:function kB(){},
kC:function kC(){},
kE:function kE(){},
kF:function kF(){},
kG:function kG(){},
kH:function kH(){},
kI:function kI(){},
kJ:function kJ(){},
kK:function kK(){},
kL:function kL(){},
kM:function kM(){},
kN:function kN(){},
kP:function kP(){},
kQ:function kQ(){},
kR:function kR(){},
kS:function kS(){},
kT:function kT(){},
kU:function kU(){},
kV:function kV(){},
kW:function kW(){},
kX:function kX(){},
kY:function kY(){},
l_:function l_(){},
ke:function ke(a){this.a=a},
l0:function l0(){},
l1:function l1(){},
l2:function l2(){},
l3:function l3(){},
l4:function l4(){},
l5:function l5(){},
l6:function l6(){},
l7:function l7(){},
lL:function lL(){},
l8:function l8(){},
lK:function lK(){},
la:function la(){},
lb:function lb(){},
lc:function lc(){},
ld:function ld(){},
le:function le(){},
lf:function lf(){},
lg:function lg(){},
lh:function lh(){},
li:function li(){},
lj:function lj(){},
ll:function ll(){},
lm:function lm(){},
ln:function ln(){},
lo:function lo(){},
lp:function lp(){},
lq:function lq(){},
lr:function lr(){},
ls:function ls(){},
lt:function lt(){},
lu:function lu(){},
lw:function lw(){},
lx:function lx(){},
ly:function ly(){},
lz:function lz(){},
lA:function lA(){},
lB:function lB(){},
lC:function lC(){},
lD:function lD(){},
lE:function lE(){},
lF:function lF(){},
lH:function lH(){},
lI:function lI(){},
lJ:function lJ(){},
mc:function mc(){},
ph(a){return v.mangledGlobalNames[a]},
to(a,b,c,d){u._.a(a)
A.e(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
u7(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h
switch(a){case"batchResult":t=A.e(b.h(0,"placed"))
s=A.e(b.h(0,"ageDays"))
r=A.e(b.h(0,"feedG"))
q=A.e(b.h(0,"costP"))
p=A.c([],u.ae)
for(o=J.a2(u.R.a(b.h(0,"sales")));o.j();){n=o.gm()
m=J.O(n)
l=A.e(m.h(n,"birds"))
k=A.e(m.h(n,"weightG"))
p.push(new A.dp(A.e(m.h(n,"amountP")),l,k))}t=A.q_(s,q,r,t,p).a
return A.t(["birds",t[0],"weightG",t[6],"incomeP",t[4],"profitP",t[5],"fcrX100",t[3],"epef",t[2],"costPerKgP",t[1]],u.N,u.I)
case"keepOneDay":j=u.eq.a(A.cj(A.uo(),b))
return A.t(["gainP",j.b,"advice",j.a],u.N,u.K)
case"breedingDates":j=u.a5.a(A.cj(A.ub(),b))
t=u.N
return A.t(["returnCheck",j.c,"dryOff",j.b,"calving",j.a],t,t)
case"openDays":j=u.bP.a(A.cj(A.ut(),b))
return A.t(["open",j.b,"lost",j.a],u.N,u.S)
case"serveAt":j=u.gk.a(A.cj(A.uz(),b))
return A.t(["on",j.b,"minute",j.a],u.N,u.K)
case"creditCost":j=u.dX.a(A.cj(A.ud(),b))
return A.t(["extraP",j.a,"percentX10",j.b,"yearPercent",j.c],u.N,u.I)
case"withdrawal":j=u.fc.a(A.cj(A.uD(),b))
return A.t(["known",j.c,"heldThrough",j.b,"freeFrom",j.a],u.N,u.Q)
case"trend":t=A.e(b.h(0,"today"))
t=A.fc(A.cK(u.R.a(b.h(0,"last7")),!0,u.I),A.e(b.h(0,"limitPercent")),t).a
return A.t(["average",t[0],"changeX10",t[1],"signal",t[3],"estimated",t[2]],u.N,u.Q)
case"split":return A.qf(A.e(b.h(0,"amountP")),A.cK(u.R.a(b.h(0,"weights")),!0,u.S))
case"aging":t=A.pY(A.lP(b.h(0,"lines")),A.f(b.h(0,"today"))).a
return A.t(["leftP",t[0],"to30",t[3],"to60",t[4],"to90",t[5],"over90",t[2],"oldestOn",t[1]],u.N,u.Q)
case"matchLines":t=A.ny(A.lP(b.h(0,"ours")),A.lP(b.h(0,"theirs")),A.e(b.h(0,"within"))).a
return A.t(["pairs",t[3],"onlyOurs",t[1],"onlyTheirs",t[2],"differenceP",t[0]],u.N,u.K)
case"needed":t=A.e(b.h(0,"perDay"))
j=A.nA(A.e(b.h(0,"days")),A.e(b.h(0,"inStore")),A.r(b.h(0,"pack")),t)
return A.t(["total",j.c,"buy",j.a,"packs",j.b],u.N,u.I)
case"cashAhead":t=A.ns(A.e(b.h(0,"cashP")),A.lP(b.h(0,"moves"))).a
return A.t(["endP",t[0],"lowP",t[2],"lowOn",t[1],"shortOn",t[3]],u.N,u.Q)
case"wear":t=A.e(b.h(0,"priceP"))
s=A.e(b.h(0,"endP"))
r=A.e(b.h(0,"months"))
q=A.f(b.h(0,"boughtOn"))
p=A.f(b.h(0,"on"))
o=r<1
i=(o?1:r)*1461
h=B.a.bz(B.a.t(A.x(p+"T00:00:00Z").M(A.x(q+"T00:00:00Z")).a,864e8)*48,0,i)
s=t-s
q=u.t
p=A.c([s],q)
r=A.c([o?1:r],q)
r=A.C(A.m(p),A.m(r))
s=A.c([s,h],q)
q=A.c([i],q)
return A.t(["monthP",r,"worthP",t-A.C(A.m(s),A.m(q))],u.N,u.S)
case"milkUnexplained":return A.e(b.h(0,"totalMl"))-A.aP(A.cK(u.R.a(b.h(0,"usedMl")),!0,u.S))}t=$.pB().h(0,a)
t.toString
return A.cj(t,b)},
lP(a){var t,s,r,q=A.c([],u.e)
for(t=J.L(u.j.a(a),u.f),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q.push(new A.bx(A.f(r.h(0,"on")),A.e(r.h(0,"p"))))}return q},
cj(a,b){var t,s,r=A.P(u.E,u.z)
for(t=b.gP(),t=t.gn(t);t.j();){s=t.gm()
r.l(0,new A.be(s.a),s.b)}r=A.u2(r)
return A.rl(a,B.h,r)},
o1(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.c([],u.X)
for(t=a.$ti,s=new A.l(a,a.gk(0),t.i("l<i.E>")),r=c!=null,t=t.i("i.E"),q=b!=null,p=e+"_days";s.j();){o=s.d
if(o==null)o=t.a(o)
if(!(r&&J.o(o.h(0,"batch_id"),c)))n=q&&J.o(o.h(0,"animal_id"),b)
else n=!0
m=!1
if(n){n=A.f(o.h(0,"starts_on"))
if(n===d)n=0
else n=n<d?-1:1
if(n<=0){n=A.f(o.h(0,"last_dose_on"))
m=A.r(o.h(0,p))
if(m!=null){n=B.f.A(A.x(n+"T00:00:00Z").F(864e8*m).E(),0,10)
if(d===n)n=0
else n=d<n?-1:1
n=n<=0}else n=!0}else n=m}else n=m
if(n)l.push(o)}return l},
mz(a){var t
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
break A}t=$.a?"\u09ad\u09c7\u09a1\u09bc\u09be":"Sheep"
break A}return t},
rb(a){var t
switch(a){case"cock":t="farm/sonali"
break
case"dairy":t="farm/cow"
break
case"fattening":t="farm/bull"
break
default:t="farm/"+a
break}return t},
uR(a){var t
if(a>=1){t=$.dM()
if(!(a<256))return A.h(t,a)
t=t[a]}else t=A.a4(A.bk(a,"n","must be >= 1"))
return t},
ts(){var t,s,r,q,p,o=new Uint8Array(256)
for(t=0;t<8;++t){s=B.a.c8(1,t)
if(!(t<256))return A.h(o,t)
o[t]=s}for(t=8;t<256;++t){s=o[t-4]
r=o[t-5]
q=o[t-6]
p=o[t-8]
if(!(t<256))return A.h(o,t)
o[t]=s^r^q^p}return o},
tt(){var t,s,r=new Uint8Array(256)
for(t=0;t<255;++t){s=$.eK()[t]
if(!(s<256))return A.h(r,s)
r[s]=t}return r},
u5(a){var t,s=a<<10>>>0
for(t=s;B.a.ga1(t)>=11;)t=(t^B.a.Z(1335,B.a.ga1(t)-11))>>>0
return((s|t)^21522)>>>0},
u6(a){var t,s=a<<12>>>0
for(t=s;B.a.ga1(t)>=13;)t=(t^B.a.Z(7973,B.a.ga1(t)-13))>>>0
return(s|t)>>>0}},B={}
var w=[A,J,B]
var $={}
A.mx.prototype={}
J.e3.prototype={
T(a,b){return a===b},
gK(a){return A.eg(a)},
p(a){return"Instance of '"+A.eh(a)+"'"},
bG(a,b){throw A.v(A.oc(a,u.c4.a(b)))},
ga3(a){return A.bZ(A.n1(this))}}
J.cC.prototype={
p(a){return String(a)},
bN(a,b){return a!==b},
gK(a){return a?519018:218159},
ga3(a){return A.bZ(u.y)},
$iap:1,
$iz:1}
J.cE.prototype={
T(a,b){return null==b},
p(a){return"null"},
gK(a){return 0},
$iap:1}
J.cG.prototype={$iaD:1}
J.bp.prototype={
gK(a){return 0},
p(a){return String(a)}}
J.ee.prototype={}
J.bQ.prototype={}
J.b9.prototype={
p(a){var t=a[$.pk()]
if(t==null)t=a[$.nb()]
if(t==null)return this.bM(a)
return"JavaScript function for "+J.bj(t)},
$ibF:1}
J.c7.prototype={
gK(a){return 0},
p(a){return String(a)}}
J.c8.prototype={
gK(a){return 0},
p(a){return String(a)}}
J.I.prototype={
aB(a,b){return new A.ay(a,A.a1(a).i("@<1>").O(b).i("ay<1,2>"))},
q(a,b){A.a1(a).c.a(b)
a.$flags&1&&A.K(a,29)
a.push(b)},
a7(a,b){var t
a.$flags&1&&A.K(a,"remove",1)
for(t=0;t<a.length;++t)if(J.o(a[t],b)){a.splice(t,1)
return!0}return!1},
af(a,b){var t=A.a1(a)
return new A.D(a,t.i("z(1)").a(b),t.i("D<1>"))},
D(a,b){var t
A.a1(a).i("p<1>").a(b)
a.$flags&1&&A.K(a,"addAll",2)
if(Array.isArray(b)){this.bP(a,b)
return}for(t=J.a2(b);t.j();)a.push(t.gm())},
bP(a,b){var t,s
u.q.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.v(A.a5(a))
for(s=0;s<t;++s)a.push(b[s])},
ce(a){a.$flags&1&&A.K(a,"clear","clear")
a.length=0},
N(a,b){var t,s=A.aS(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.l(s,t,A.j(a[t]))
return s.join(b)},
b5(a){return this.N(a,"")},
aH(a,b){return A.ep(a,b,null,A.a1(a).c)},
an(a,b){var t,s,r
A.a1(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.v(A.ad())
if(0>=t)return A.h(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.v(A.a5(a))}return s},
G(a,b,c,d){var t,s,r
d.a(b)
A.a1(a).O(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.v(A.a5(a))}return s},
b0(a,b){var t,s,r
A.a1(a).i("z(1)").a(b)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.v(A.a5(a))}throw A.v(A.ad())},
J(a,b){if(!(b>=0&&b<a.length))return A.h(a,b)
return a[b]},
gH(a){if(a.length>0)return a[0]
throw A.v(A.ad())},
ga9(a){var t=a.length
if(t>0)return a[t-1]
throw A.v(A.ad())},
Y(a,b){var t,s
A.a1(a).i("z(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.v(A.a5(a))}return!1},
ae(a,b){var t,s
A.a1(a).i("z(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.v(A.a5(a))}return!0},
L(a,b){var t,s,r,q,p,o=A.a1(a)
o.i("b(1,1)?").a(b)
a.$flags&2&&A.K(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.tG()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.X()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.uE(b,2))
if(q>0)this.c3(a,q)},
av(a){return this.L(a,null)},
c3(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
v(a,b){var t
for(t=0;t<a.length;++t)if(J.o(a[t],b))return!0
return!1},
gC(a){return a.length===0},
gR(a){return a.length!==0},
p(a){return A.mv(a,"[","]")},
gn(a){return new J.b5(a,a.length,A.a1(a).i("b5<1>"))},
gK(a){return A.eg(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.K(a,"set length","change the length of")
if(b<0)throw A.v(A.ae(b,0,null,"newLength",null))
if(b>a.length)A.a1(a).c.a(null)
a.length=b},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.v(A.eH(a,b))
return a[b]},
l(a,b,c){A.e(b)
A.a1(a).c.a(c)
a.$flags&2&&A.K(a)
if(!(b>=0&&b<a.length))throw A.v(A.eH(a,b))
a[b]=c},
$iM:1,
$ip:1,
$iq:1}
J.e4.prototype={
cA(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.eh(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.ih.prototype={}
J.b5.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.F(r)
throw A.v(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iT:1}
J.c6.prototype={
u(a,b){var t
A.mY(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gb4(b)
if(this.gb4(a)===t)return 0
if(this.gb4(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gb4(a){return a===0?1/a<0:a<0},
ao(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.v(A.aV(""+a+".toInt()"))},
cz(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.v(A.aV(""+a+".round()"))},
bz(a,b,c){if(B.a.u(b,c)>0)throw A.v(A.eG(b))
if(this.u(a,b)<0)return b
if(this.u(a,c)>0)return c
return a},
p(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gK(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
B(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
U(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bu(a,b)},
t(a,b){return(a|0)===a?a/b|0:this.bu(a,b)},
bu(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.v(A.aV("Result of truncating division is "+A.j(t)+": "+A.j(a)+" ~/ "+b))},
Z(a,b){if(b<0)throw A.v(A.eG(b))
return b>31?0:a<<b>>>0},
c8(a,b){return b>31?0:a<<b>>>0},
ac(a,b){var t
if(b<0)throw A.v(A.eG(b))
if(a>0)t=this.ad(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
a0(a,b){var t
if(a>0)t=this.ad(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aV(a,b){if(0>b)throw A.v(A.eG(b))
return this.ad(a,b)},
ad(a,b){return b>31?0:a>>>b},
ga3(a){return A.bZ(u.H)},
$iat:1,
$iS:1,
$iam:1}
J.cD.prototype={
ga1(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.t(r,4294967296)
t+=32}return t-Math.clz32(r)},
ga3(a){return A.bZ(u.S)},
$iap:1,
$ib:1}
J.e6.prototype={
ga3(a){return A.bZ(u.W)},
$iap:1}
J.bo.prototype={
aA(a,b,c){var t=b.length
if(c>t)throw A.v(A.ae(c,0,t,null,null))
return new A.eC(b,a,c)},
aX(a,b){return this.aA(a,b,0)},
b9(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
A(a,b,c){return a.substring(b,A.j3(b,c,a.length))},
ag(a,b){return this.A(a,b,null)},
aE(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.h(q,0)
if(q.charCodeAt(0)===133){t=J.r5(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.h(q,s)
r=q.charCodeAt(s)===133?J.r6(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
ab(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.v(B.Z)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
bH(a,b,c){var t=b-a.length
if(t<=0)return a
return this.ab(c,t)+a},
b1(a,b){var t=a.indexOf(b,0)
return t},
v(a,b){return A.v0(a,b,0)},
u(a,b){var t
A.f(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
p(a){return a},
gK(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
ga3(a){return A.bZ(u.N)},
gk(a){return a.length},
h(a,b){A.e(b)
if(!(b>=0&&b<a.length))throw A.v(A.eH(a,b))
return a[b]},
$iap:1,
$iat:1,
$iiT:1,
$id:1}
A.bw.prototype={
gn(a){return new A.cq(J.a2(this.ga8()),A.E(this).i("cq<1,2>"))},
gk(a){return J.a3(this.ga8())},
gC(a){return J.eN(this.ga8())},
gR(a){return J.nj(this.ga8())},
J(a,b){return A.E(this).y[1].a(J.dN(this.ga8(),b))},
gH(a){return A.E(this).y[1].a(J.dO(this.ga8()))},
v(a,b){return J.c2(this.ga8(),b)},
p(a){return J.bj(this.ga8())}}
A.cq.prototype={
j(){return this.a.j()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iT:1}
A.bB.prototype={
ga8(){return this.a}}
A.db.prototype={$iM:1}
A.da.prototype={
h(a,b){return this.$ti.y[1].a(J.H(this.a,A.e(b)))},
l(a,b,c){var t=this.$ti
J.ng(this.a,A.e(b),t.c.a(t.y[1].a(c)))},
sk(a,b){J.pI(this.a,b)},
q(a,b){var t=this.$ti
J.eM(this.a,t.c.a(t.y[1].a(b)))},
$iM:1,
$iq:1}
A.ay.prototype={
aB(a,b){return new A.ay(this.a,this.$ti.i("@<1>").O(b).i("ay<1,2>"))},
ga8(){return this.a}}
A.cI.prototype={
p(a){return"LateInitializationError: "+this.a}}
A.c4.prototype={
gk(a){return this.a.length},
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.h(t,b)
return t.charCodeAt(b)}}
A.ji.prototype={}
A.M.prototype={}
A.aa.prototype={
gn(a){var t=this
return new A.l(t,t.gk(t),A.E(t).i("l<aa.E>"))},
gC(a){return this.gk(this)===0},
gH(a){if(this.gk(this)===0)throw A.v(A.ad())
return this.J(0,0)},
v(a,b){var t,s=this,r=s.gk(s)
for(t=0;t<r;++t){if(J.o(s.J(0,t),b))return!0
if(r!==s.gk(s))throw A.v(A.a5(s))}return!1},
N(a,b){var t,s,r,q=this,p=q.gk(q)
if(b.length!==0){if(p===0)return""
t=A.j(q.J(0,0))
if(p!==q.gk(q))throw A.v(A.a5(q))
for(s=t,r=1;r<p;++r){s=s+b+A.j(q.J(0,r))
if(p!==q.gk(q))throw A.v(A.a5(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.j(q.J(0,r))
if(p!==q.gk(q))throw A.v(A.a5(q))}return s.charCodeAt(0)==0?s:s}},
b5(a){return this.N(0,"")},
af(a,b){return this.bL(0,A.E(this).i("z(aa.E)").a(b))},
bF(a,b,c){var t=A.E(this)
return new A.aT(this,t.O(c).i("1(aa.E)").a(b),t.i("@<aa.E>").O(c).i("aT<1,2>"))},
G(a,b,c,d){var t,s,r,q=this
d.a(b)
A.E(q).O(d).i("1(1,aa.E)").a(c)
t=q.gk(q)
for(s=b,r=0;r<t;++r){s=c.$2(s,q.J(0,r))
if(t!==q.gk(q))throw A.v(A.a5(q))}return s},
aq(a){var t,s=this,r=A.o9(A.E(s).i("aa.E"))
for(t=0;t<s.gk(s);++t)r.q(0,s.J(0,t))
return r}}
A.cZ.prototype={
gbW(){var t=J.a3(this.a),s=this.c
if(s==null||s>t)return t
return s},
gc9(){var t=J.a3(this.a),s=this.b
if(s>t)return t
return s},
gk(a){var t,s=J.a3(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
J(a,b){var t=this,s=t.gc9()+b
if(b<0||s>=t.gbW())throw A.v(A.ie(b,t.gk(0),t,"index"))
return J.dN(t.a,s)},
aH(a,b){var t,s,r=this
A.bN(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.cx(r.$ti.i("cx<1>"))
return A.ep(r.a,t,s,r.$ti.c)},
b6(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.O(o),m=n.gk(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.mw(0,o):J.o4(0,o)}s=A.aS(t,n.J(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.b.l(s,r,n.J(o,p+r))
if(n.gk(o)<m)throw A.v(A.a5(q))}return s},
ap(a){return this.b6(0,!0)}}
A.l.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t,s=this,r=s.a,q=J.O(r),p=q.gk(r)
if(s.b!==p)throw A.v(A.a5(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.J(r,t);++s.c
return!0},
$iT:1}
A.ba.prototype={
gn(a){return new A.cL(J.a2(this.a),this.b,A.E(this).i("cL<1,2>"))},
gk(a){return J.a3(this.a)},
gC(a){return J.eN(this.a)},
gH(a){return this.b.$1(J.dO(this.a))},
J(a,b){return this.b.$1(J.dN(this.a,b))}}
A.cv.prototype={$iM:1}
A.cL.prototype={
j(){var t=this,s=t.b
if(s.j()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iT:1}
A.aT.prototype={
gk(a){return J.a3(this.a)},
J(a,b){return this.b.$1(J.dN(this.a,b))}}
A.D.prototype={
gn(a){return new A.aF(J.a2(this.a),this.b,this.$ti.i("aF<1>"))}}
A.aF.prototype={
j(){var t,s
for(t=this.a,s=this.b;t.j();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iT:1}
A.bP.prototype={
gn(a){var t=this.a
return new A.d_(t.gn(t),this.b,A.E(this).i("d_<1>"))}}
A.cw.prototype={
gk(a){var t=this.a,s=t.gk(t)
t=this.b
if(s>t)return t
return s},
$iM:1}
A.d_.prototype={
j(){if(--this.b>=0)return this.a.j()
this.b=-1
return!1},
gm(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gm()},
$iT:1}
A.cx.prototype={
gn(a){return B.S},
gC(a){return!0},
gk(a){return 0},
gH(a){throw A.v(A.ad())},
J(a,b){throw A.v(A.ae(b,0,0,"index",null))},
v(a,b){return!1},
aH(a,b){A.bN(b,"count")
return this}}
A.cy.prototype={
j(){return!1},
gm(){throw A.v(A.ad())},
$iT:1}
A.d6.prototype={
gn(a){return new A.d7(J.a2(this.a),this.$ti.i("d7<1>"))}}
A.d7.prototype={
j(){var t,s
for(t=this.a,s=this.$ti.c;t.j();)if(s.b(t.gm()))return!0
return!1},
gm(){return this.$ti.c.a(this.a.gm())},
$iT:1}
A.br.prototype={
gaR(){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(q!=null)return q}return null},
gC(a){return this.gaR()==null},
gR(a){return this.gaR()!=null},
gH(a){var t=this.gaR()
return t==null?A.a4(A.ad()):t},
gn(a){var t=this.a
return new A.cP(new J.b5(t,t.length,A.a1(t).i("b5<1>")),this.$ti.i("cP<1>"))}}
A.cP.prototype={
j(){var t,s,r
this.b=null
for(t=this.a,s=t.$ti.c;t.j();){r=t.d
if(r==null)r=s.a(r)
if(r!=null){this.b=r
return!0}}return!1},
gm(){var t=this.b
return t==null?A.a4(A.ad()):t},
$iT:1}
A.cA.prototype={
gk(a){return J.a3(this.a)},
gC(a){return J.eN(this.a)},
gR(a){return J.nj(this.a)},
gH(a){return new A.w(this.b,J.dO(this.a))},
J(a,b){return new A.w(b+this.b,J.dN(this.a,b))},
v(a,b){var t,s,r,q=null,p=null,o=!1
if(u.G.b(b)){t=b.a
if(A.ac(t)){A.e(t)
s=b.b
o=t>=this.b
p=s
q=t}}if(o){if(typeof q!=="number")return q.a5()
o=J.pJ(this.a,q-this.b)
r=o.gn(o)
return r.j()&&J.o(r.gm(),p)}return!1},
gn(a){return new A.av(J.a2(this.a),this.b,A.E(this).i("av<1>"))}}
A.cu.prototype={
v(a,b){var t,s,r,q,p=null,o=null,n=!1
if(u.G.b(b)){t=b.a
if(A.ac(t)){A.e(t)
s=b.b
n=t>=this.b
o=s
p=t}}if(n){if(typeof p!=="number")return p.a5()
r=p-this.b
n=this.a
q=J.O(n)
return r<q.gk(n)&&J.o(q.J(n,r),o)}return!1},
$iM:1}
A.av.prototype={
j(){if(++this.c>=0&&this.a.j())return!0
this.c=-2
return!1},
gm(){var t=this.c
return t>=0?new A.w(this.b+t,this.a.gm()):A.a4(A.ad())},
$iT:1}
A.b8.prototype={
sk(a,b){throw A.v(A.aV("Cannot change the length of a fixed-length list"))},
q(a,b){A.ax(a).i("b8.E").a(b)
throw A.v(A.aV("Cannot add to a fixed-length list"))}}
A.bv.prototype={
l(a,b,c){A.e(b)
A.E(this).i("bv.E").a(c)
throw A.v(A.aV("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.v(A.aV("Cannot change the length of an unmodifiable list"))},
q(a,b){A.E(this).i("bv.E").a(b)
throw A.v(A.aV("Cannot add to an unmodifiable list"))}}
A.cc.prototype={}
A.bc.prototype={
gk(a){return J.a3(this.a)},
J(a,b){var t=this.a,s=J.O(t)
return s.J(t,s.gk(t)-1-b)}}
A.be.prototype={
gK(a){var t=this._hashCode
if(t!=null)return t
t=664597*B.f.gK(this.a)&536870911
this._hashCode=t
return t},
p(a){return'Symbol("'+A.rQ(this)+'")'},
T(a,b){if(b==null)return!1
return b instanceof A.be&&this.a===b.a},
$icb:1}
A.dL.prototype={}
A.w.prototype={$r:"+(1,2)",$s:1}
A.di.prototype={$r:"+advice,gainP(1,2)",$s:2}
A.dj.prototype={$r:"+books,shelf(1,2)",$s:3}
A.dk.prototype={$r:"+day,grams(1,2)",$s:4}
A.bV.prototype={$r:"+day,min(1,2)",$s:5}
A.dl.prototype={$r:"+lost,open(1,2)",$s:6}
A.dm.prototype={$r:"+minute,on(1,2)",$s:7}
A.bx.prototype={$r:"+on,p(1,2)",$s:9}
A.bi.prototype={$r:"+places,unit(1,2)",$s:10}
A.bW.prototype={$r:"+stop,words(1,2)",$s:11}
A.cd.prototype={$r:"+value,what(1,2)",$s:12}
A.dn.prototype={$r:"+x,y(1,2)",$s:13}
A.aW.prototype={$r:"+(1,2,3)",$s:14}
A.dp.prototype={$r:"+amountP,birds,weightG(1,2,3)",$s:15}
A.dq.prototype={$r:"+buy,packs,total(1,2,3)",$s:16}
A.dr.prototype={$r:"+calving,dryOff,returnCheck(1,2,3)",$s:17}
A.ds.prototype={$r:"+extraP,percentX10,yearPercent(1,2,3)",$s:18}
A.ce.prototype={$r:"+freeFrom,heldThrough,known(1,2,3)",$s:19}
A.u.prototype={$r:"+icon,title,under(1,2,3)",$s:20}
A.b2.prototype={$r:"+icon,value,words(1,2,3)",$s:21}
A.b3.prototype={$r:"+(1,2,3,4)",$s:22}
A.Y.prototype={$r:"+about,icon,title,type(1,2,3,4)",$s:23}
A.cf.prototype={$r:"+average,changeX10,estimated,signal(1,2,3,4)",$s:24}
A.dt.prototype={$r:"+day,key,time,title(1,2,3,4)",$s:25}
A.du.prototype={$r:"+differenceP,onlyOurs,onlyTheirs,pairs(1,2,3,4)",$s:26}
A.dv.prototype={$r:"+differenceP,onlyOurs,onlyTheirs,same(1,2,3,4)",$s:27}
A.dw.prototype={$r:"+endP,lowOn,lowP,shortOn(1,2,3,4)",$s:28}
A.dx.prototype={$r:"+given,icon,type,words(1,2,3,4)",$s:29}
A.dy.prototype={$r:"+holds,id,mostX10,priceP(1,2,3,4)",$s:30}
A.bX.prototype={$r:"+icon,title,under,value(1,2,3,4)",$s:31}
A.dz.prototype={$r:"+check,cycle,dry,gestation,wait(1,2,3,4,5)",$s:32}
A.dA.prototype={$r:"+day,fcrX100,grams,noLossP,weighed(1,2,3,4,5)",$s:33}
A.cg.prototype={$r:"+fails,grams,holds,kgP,unknown(1,2,3,4,5)",$s:34}
A.dB.prototype={$r:"+leftP,oldestOn,over90,to30,to60,to90(1,2,3,4,5,6)",$s:35}
A.dC.prototype={$r:"+birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG(1,2,3,4,5,6,7)",$s:36}
A.cs.prototype={}
A.cr.prototype={
gC(a){return this.gk(this)===0},
p(a){return A.iv(this)},
l(a,b,c){var t=A.E(this)
t.c.a(b)
t.y[1].a(c)
A.nG()},
a2(a,b){var t=A.E(this)
t.c.a(a)
t.i("2()").a(b)
A.nG()},
gP(){return new A.ch(this.ck(),A.E(this).i("ch<V<1,2>>"))},
ck(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gP(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gS(),p=p.gn(p),o=A.E(t),n=o.y[1],o=o.i("V<1,2>")
case 2:if(!p.j()){s=3
break}m=p.gm()
l=t.h(0,m)
s=4
return a.b=new A.V(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$in:1}
A.a7.prototype={
gk(a){return this.b.length},
gbl(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
I(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.I(b))return null
return this.b[this.a[b]]},
V(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbl()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gS(){return new A.bR(this.gbl(),this.$ti.i("bR<1>"))},
gar(){return new A.bR(this.b,this.$ti.i("bR<2>"))}}
A.bR.prototype={
gk(a){return this.a.length},
gC(a){return 0===this.a.length},
gR(a){return 0!==this.a.length},
gn(a){var t=this.a
return new A.bS(t,t.length,this.$ti.i("bS<1>"))}}
A.bS.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iT:1}
A.ct.prototype={
q(a,b){A.E(this).c.a(b)
A.qq()}}
A.ak.prototype={
gk(a){return this.b},
gC(a){return this.b===0},
gR(a){return this.b!==0},
gn(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bS(t,t.length,s.$ti.i("bS<1>"))},
v(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
aq(a){return A.mA(this,this.$ti.c)}}
A.e5.prototype={
gcr(){var t=this.a
if(t instanceof A.be)return t
return this.a=new A.be(A.f(t))},
gcv(){var t,s,r,q,p,o=this
if(o.c===1)return B.h
t=o.d
s=J.O(t)
r=s.gk(t)-J.a3(o.e)-o.f
if(r===0)return B.h
q=[]
for(p=0;p<r;++p)q.push(s.h(t,p))
q.$flags=3
return q},
gcu(){var t,s,r,q,p,o,n,m,l=this
if(l.c!==0)return B.K
t=l.e
s=J.O(t)
r=s.gk(t)
q=l.d
p=J.O(q)
o=p.gk(q)-r-l.f
if(r===0)return B.K
n=new A.az(u.aa)
for(m=0;m<r;++m)n.l(0,new A.be(A.f(s.h(t,m))),p.h(q,o+m))
return new A.cs(n,u.gF)},
$io3:1}
A.iW.prototype={
$2(a,b){var t
A.f(a)
t=this.a
t.b=t.b+"$"+a
B.b.q(this.b,a)
B.b.q(this.c,b);++t.a},
$S:59}
A.cV.prototype={}
A.jT.prototype={
a6(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.cQ.prototype={
p(a){return"Null check operator used on a null value"}}
A.e7.prototype={
p(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.et.prototype={
p(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.iR.prototype={
p(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bm.prototype={
p(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.pi(s==null?"unknown":s)+"'"},
$ibF:1,
gcD(){return this},
$C:"$1",
$R:1,
$D:null}
A.dT.prototype={$C:"$0",$R:0}
A.dU.prototype={$C:"$2",$R:2}
A.eq.prototype={}
A.eo.prototype={
p(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.pi(t)+"'"}}
A.c3.prototype={
T(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.c3))return!1
return this.$_target===b.$_target&&this.a===b.a},
gK(a){return(A.pc(this.a)^A.eg(this.$_target))>>>0},
p(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.eh(this.a)+"'")}}
A.en.prototype={
p(a){return"RuntimeError: "+this.a}}
A.k8.prototype={}
A.az.prototype={
gk(a){return this.a},
gC(a){return this.a===0},
gR(a){return this.a!==0},
gS(){return new A.a8(this,A.E(this).i("a8<1>"))},
gar(){return new A.a9(this,A.E(this).i("a9<2>"))},
gP(){return new A.a_(this,A.E(this).i("a_<1,2>"))},
I(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.cn(a)},
cn(a){var t=this.d
if(t==null)return!1
return this.aD(this.bk(t,a),a)>=0},
D(a,b){A.E(this).i("n<1,2>").a(b).V(0,new A.ii(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.co(b)},
co(a){var t,s,r=this.d
if(r==null)return null
t=this.bk(r,a)
s=this.aD(t,a)
if(s<0)return null
return t[s].b},
l(a,b,c){var t,s,r=this,q=A.E(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.bb(t==null?r.b=r.aS():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.bb(s==null?r.c=r.aS():s,b,c)}else r.cq(b,c)},
cq(a,b){var t,s,r,q,p=this,o=A.E(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aS()
s=p.b2(a)
r=t[s]
if(r==null)t[s]=[p.aT(a,b)]
else{q=p.aD(r,a)
if(q>=0)r[q].b=b
else r.push(p.aT(a,b))}},
a2(a,b){var t,s,r=this,q=A.E(r)
q.c.a(a)
q.i("2()").a(b)
if(r.I(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.l(0,a,s)
return s},
a7(a,b){var t=this
if(typeof b=="string")return t.br(t.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return t.br(t.c,b)
else return t.cp(b)},
cp(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.b2(a)
s=o[t]
r=p.aD(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.bw(q)
if(s.length===0)delete o[t]
return q.b},
V(a,b){var t,s,r=this
A.E(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.v(A.a5(r))
t=t.c}},
bb(a,b,c){var t,s=A.E(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aT(b,c)
else t.b=c},
br(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.bw(t)
delete a[b]
return t.b},
bm(){this.r=this.r+1&1073741823},
aT(a,b){var t=this,s=A.E(t),r=new A.it(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.bm()
return r},
bw(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.bm()},
b2(a){return J.aY(a)&1073741823},
bk(a,b){return a[this.b2(b)]},
aD(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.o(a[s].a,b))return s
return-1},
p(a){return A.iv(this)},
aS(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$io8:1}
A.ii.prototype={
$2(a,b){var t=this.a,s=A.E(t)
t.l(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.E(this.a).i("~(1,2)")}}
A.it.prototype={}
A.a8.prototype={
gk(a){return this.a.a},
gC(a){return this.a.a===0},
gn(a){var t=this.a
return new A.cJ(t,t.r,t.e,this.$ti.i("cJ<1>"))},
v(a,b){return this.a.I(b)}}
A.cJ.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.v(A.a5(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iT:1}
A.a9.prototype={
gk(a){return this.a.a},
gC(a){return this.a.a===0},
gn(a){var t=this.a
return new A.bI(t,t.r,t.e,this.$ti.i("bI<1>"))}}
A.bI.prototype={
gm(){return this.d},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.v(A.a5(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iT:1}
A.a_.prototype={
gk(a){return this.a.a},
gC(a){return this.a.a===0},
gn(a){var t=this.a
return new A.bH(t,t.r,t.e,this.$ti.i("bH<1,2>"))}}
A.bH.prototype={
gm(){var t=this.d
t.toString
return t},
j(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.v(A.a5(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.V(t.a,t.b,s.$ti.i("V<1,2>"))
s.c=t.c
return!0}},
$iT:1}
A.m8.prototype={
$1(a){return this.a(a)},
$S:46}
A.m9.prototype={
$2(a,b){return this.a(a,b)},
$S:53}
A.ma.prototype={
$1(a){return this.a(A.f(a))},
$S:44}
A.R.prototype={
p(a){return this.bv(!1)},
bv(a){var t,s,r,q,p,o=this.bY(),n=this.az(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.h(n,r)
p=n[r]
m=a?m+A.oi(p):m+A.j(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
bY(){var t,s=this.$s
while($.k7.length<=s)B.b.q($.k7,null)
t=$.k7[s]
if(t==null){t=this.bR()
B.b.l($.k7,s,t)}return t},
bR(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.c(new Array(m),u.e3)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.b.l(l,r,s[t])}}l=A.cK(l,!1,u.K)
l.$flags=3
return l}}
A.aq.prototype={
az(){return[this.a,this.b]},
T(a,b){if(b==null)return!1
return b instanceof A.aq&&this.$s===b.$s&&J.o(this.a,b.a)&&J.o(this.b,b.b)},
gK(a){return A.iS(this.$s,this.a,this.b,B.l)}}
A.aH.prototype={
az(){return[this.a,this.b,this.c]},
T(a,b){var t=this
if(b==null)return!1
return b instanceof A.aH&&t.$s===b.$s&&J.o(t.a,b.a)&&J.o(t.b,b.b)&&J.o(t.c,b.c)},
gK(a){var t=this
return A.iS(t.$s,t.a,t.b,t.c)}}
A.ag.prototype={
az(){return this.a},
T(a,b){if(b==null)return!1
return b instanceof A.ag&&this.$s===b.$s&&A.t9(this.a,b.a)},
gK(a){return A.iS(this.$s,A.rh(this.a),B.l,B.l)}}
A.bG.prototype={
p(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbn(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.o6(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
cm(a){var t=this.b.exec(a)
if(t==null)return null
return new A.df(t)},
aA(a,b,c){var t=b.length
if(c>t)throw A.v(A.ae(c,0,t,null,null))
return new A.eu(this,b,c)},
aX(a,b){return this.aA(0,b,0)},
bj(a,b){var t,s=this.gbn()
if(s==null)s=A.mZ(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.df(t)},
$iiT:1,
$irv:1}
A.df.prototype={
gaI(){return this.b.index},
gam(){var t=this.b
return t.index+t[0].length},
h(a,b){var t
A.e(b)
t=this.b
if(!(b<t.length))return A.h(t,b)
return t[b]},
$ib1:1,
$icU:1}
A.eu.prototype={
gn(a){return new A.d8(this.a,this.b,this.c)}}
A.d8.prototype={
gm(){var t=this.d
return t==null?u.F.a(t):t},
j(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.bj(m,t)
if(q!=null){n.d=q
p=q.gam()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.h(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.h(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iT:1}
A.cY.prototype={
gam(){return this.a+this.c.length},
h(a,b){A.e(b)
if(b!==0)throw A.v(A.ol(b,null))
return this.c},
$ib1:1,
gaI(){return this.a}}
A.eC.prototype={
gn(a){return new A.eD(this.a,this.b,this.c)},
gH(a){var t=this.b,s=this.a.indexOf(t,this.c)
if(s>=0)return new A.cY(s,t)
throw A.v(A.ad())}}
A.eD.prototype={
j(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.cY(t,p)
r.c=s===r.c?s+1:s
return!0},
gm(){var t=this.d
t.toString
return t},
$iT:1}
A.jZ.prototype={
a_(){var t=this.b
if(t===this)throw A.v(new A.cI("Field '"+this.a+"' has not been initialized."))
return t}}
A.bK.prototype={
ga3(a){return B.hs},
cc(a,b,c){var t=new DataView(a,b)
return t},
by(a){return this.cc(a,0,null)},
$iap:1,
$ibK:1}
A.cN.prototype={
gcd(a){if(((a.$flags|0)&2)!==0)return new A.kb(a.buffer)
else return a.buffer},
c_(a,b,c,d){var t=A.ae(b,0,c,d,null)
throw A.v(t)},
bc(a,b,c,d){if(b>>>0!==b||b>c)this.c_(a,b,c,d)}}
A.kb.prototype={
by(a){var t=A.rf(this.a,0,null)
t.$flags=3
return t}}
A.ea.prototype={
ga3(a){return B.ht},
$iap:1}
A.bb.prototype={
gk(a){return a.length},
$icF:1}
A.cM.prototype={
l(a,b,c){A.e(b)
A.e(c)
a.$flags&2&&A.K(a)
A.n_(b,a,a.length)
a[b]=c},
au(a,b,c,d){var t,s,r,q
u.hb.a(d)
a.$flags&2&&A.K(a,5)
t=a.length
this.bc(a,b,t,"start")
this.bc(a,c,t,"end")
if(b>c)A.a4(A.ae(b,0,c,null,null))
s=c-b
r=d.length
if(r<s)A.a4(A.jD("Not enough elements"))
q=r!==s?d.subarray(0,s):d
a.set(q,b)
return},
$iM:1,
$ip:1,
$iq:1}
A.eb.prototype={
ga3(a){return B.hv},
h(a,b){A.e(b)
A.n_(b,a,a.length)
return a[b]},
$iap:1,
$imO:1}
A.cO.prototype={
ga3(a){return B.hw},
gk(a){return a.length},
h(a,b){A.e(b)
A.n_(b,a,a.length)
return a[b]},
ba(a,b,c){return new Uint8Array(a.subarray(b,A.oY(b,c,a.length)))},
bK(a,b){return this.ba(a,b,null)},
$iap:1,
$imP:1}
A.dg.prototype={}
A.dh.prototype={}
A.aU.prototype={
i(a){return A.dJ(v.typeUniverse,this,a)},
O(a){return A.oT(v.typeUniverse,this,a)}}
A.ez.prototype={}
A.k9.prototype={
p(a){return A.aI(this.a,null)}}
A.ey.prototype={
p(a){return this.a}}
A.dF.prototype={}
A.dE.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
c4(a,b){var t,s,r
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
p.d=null}r=p.c4(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.oN
return!1}if(0>=q.length)return A.h(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.oN
throw o
return!1}if(0>=q.length)return A.h(q,-1)
p.a=q.pop()
n=1
continue}throw A.v(A.jD("sync*"))}return!1},
cF(a){var t,s,r=this
if(a instanceof A.ch){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.b.q(s,r.a)
r.a=t
return 2}else{r.d=J.a2(a)
return 2}},
$iT:1}
A.ch.prototype={
gn(a){return new A.dE(this.a(),this.$ti.i("dE<1>"))}}
A.bh.prototype={
bo(){return new A.bh(A.E(this).i("bh<1>"))},
gn(a){var t=this,s=new A.bT(t,t.r,A.E(t).i("bT<1>"))
s.c=t.e
return s},
gk(a){return this.a},
gC(a){return this.a===0},
gR(a){return this.a!==0},
v(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.c.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.c.a(s[b])!=null}else return this.bS(b)},
bS(a){var t=this.d
if(t==null)return!1
return this.aQ(t[this.aM(a)],a)>=0},
gH(a){var t=this.e
if(t==null)throw A.v(A.jD("No elements"))
return A.E(this).c.a(t.a)},
q(a,b){var t,s,r=this
A.E(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.bd(t==null?r.b=A.mV():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.bd(s==null?r.c=A.mV():s,b)}else return r.bO(b)},
bO(a){var t,s,r,q=this
A.E(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.mV()
s=q.aM(a)
r=t[s]
if(r==null)t[s]=[q.aL(a)]
else{if(q.aQ(r,a)>=0)return!1
r.push(q.aL(a))}return!0},
a7(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bf(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bf(t.c,b)
else return t.c2(b)},
c2(a){var t,s,r,q,p=this,o=p.d
if(o==null)return!1
t=p.aM(a)
s=o[t]
r=p.aQ(s,a)
if(r<0)return!1
q=s.splice(r,1)[0]
if(0===s.length)delete o[t]
p.bg(q)
return!0},
bd(a,b){A.E(this).c.a(b)
if(u.c.a(a[b])!=null)return!1
a[b]=this.aL(b)
return!0},
bf(a,b){var t
if(a==null)return!1
t=u.c.a(a[b])
if(t==null)return!1
this.bg(t)
delete a[b]
return!0},
be(){this.r=this.r+1&1073741823},
aL(a){var t,s=this,r=new A.eB(A.E(s).c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.be()
return r},
bg(a){var t=this,s=a.c,r=a.b
if(s==null)t.e=r
else s.b=r
if(r==null)t.f=s
else r.c=s;--t.a
t.be()},
aM(a){return J.aY(a)&1073741823},
aQ(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.o(a[s].a,b))return s
return-1}}
A.eB.prototype={}
A.bT.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
j(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.v(A.a5(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iT:1}
A.i.prototype={
gn(a){return new A.l(a,this.gk(a),A.ax(a).i("l<i.E>"))},
J(a,b){return this.h(a,b)},
gC(a){return this.gk(a)===0},
gR(a){return!this.gC(a)},
gH(a){if(this.gk(a)===0)throw A.v(A.ad())
return this.h(a,0)},
ga9(a){if(this.gk(a)===0)throw A.v(A.ad())
return this.h(a,this.gk(a)-1)},
v(a,b){var t,s=this.gk(a)
for(t=0;t<s;++t){if(J.o(this.h(a,t),b))return!0
if(s!==this.gk(a))throw A.v(A.a5(a))}return!1},
ae(a,b){var t,s
A.ax(a).i("z(i.E)").a(b)
t=this.gk(a)
for(s=0;s<t;++s){if(!b.$1(this.h(a,s)))return!1
if(t!==this.gk(a))throw A.v(A.a5(a))}return!0},
Y(a,b){var t,s
A.ax(a).i("z(i.E)").a(b)
t=this.gk(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gk(a))throw A.v(A.a5(a))}return!1},
N(a,b){var t
if(this.gk(a)===0)return""
t=A.mK("",a,b)
return t.charCodeAt(0)==0?t:t},
af(a,b){var t=A.ax(a)
return new A.D(a,t.i("z(i.E)").a(b),t.i("D<i.E>"))},
G(a,b,c,d){var t,s,r
d.a(b)
A.ax(a).O(d).i("1(1,i.E)").a(c)
t=this.gk(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gk(a))throw A.v(A.a5(a))}return s},
b6(a,b){var t,s,r,q,p=this
if(p.gC(a)){t=J.mw(0,A.ax(a).i("i.E"))
return t}s=p.h(a,0)
r=A.aS(p.gk(a),s,!0,A.ax(a).i("i.E"))
for(q=1;q<p.gk(a);++q)B.b.l(r,q,p.h(a,q))
return r},
ap(a){return this.b6(a,!0)},
q(a,b){var t
A.ax(a).i("i.E").a(b)
t=this.gk(a)
this.sk(a,t+1)
this.l(a,t,b)},
aB(a,b){return new A.ay(a,A.ax(a).i("@<i.E>").O(b).i("ay<1,2>"))},
cl(a,b,c,d){var t,s,r=A.ax(a)
r.i("i.E?").a(d)
t=d==null?r.i("i.E").a(d):d
A.j3(b,c,this.gk(a))
for(s=b;s<c;++s)this.l(a,s,t)},
p(a){return A.mv(a,"[","]")},
$iM:1,
$ip:1,
$iq:1}
A.W.prototype={
V(a,b){var t,s,r,q=A.E(this)
q.i("~(W.K,W.V)").a(b)
for(t=this.gS(),t=t.gn(t),q=q.i("W.V");t.j();){s=t.gm()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
a2(a,b){var t,s=this,r=A.E(s)
r.i("W.K").a(a)
r.i("W.V()").a(b)
if(s.I(a)){t=s.h(0,a)
return t==null?r.i("W.V").a(t):t}r=b.$0()
s.l(0,a,r)
return r},
gP(){return this.gS().bF(0,new A.iu(this),A.E(this).i("V<W.K,W.V>"))},
cw(a,b){var t,s,r,q,p,o=this,n=A.E(o)
n.i("z(W.K,W.V)").a(b)
t=A.c([],n.i("I<W.K>"))
for(s=o.gS(),s=s.gn(s),n=n.i("W.V");s.j();){r=s.gm()
q=o.h(0,r)
if(b.$2(r,q==null?n.a(q):q))B.b.q(t,r)}for(n=t.length,p=0;p<t.length;t.length===n||(0,A.F)(t),++p)o.a7(0,t[p])},
I(a){return this.gS().v(0,a)},
gk(a){var t=this.gS()
return t.gk(t)},
gC(a){var t=this.gS()
return t.gC(t)},
gR(a){var t=this.gS()
return!t.gC(t)},
gar(){return new A.dd(this,A.E(this).i("dd<W.K,W.V>"))},
p(a){return A.iv(this)},
$in:1}
A.iu.prototype={
$1(a){var t=this.a,s=A.E(t)
s.i("W.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("W.V").a(t)
return new A.V(a,t,s.i("V<W.K,W.V>"))},
$S(){return A.E(this.a).i("V<W.K,W.V>(W.K)")}}
A.iw.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.j(a)
s.a=(s.a+=t)+": "
t=A.j(b)
s.a+=t},
$S:43}
A.dd.prototype={
gk(a){var t=this.a
return t.gk(t)},
gC(a){var t=this.a
return t.gC(t)},
gR(a){var t=this.a
return t.gR(t)},
gH(a){var t=this.a,s=t.gS()
s=t.h(0,s.gH(s))
return s==null?this.$ti.y[1].a(s):s},
gn(a){var t=this.a,s=t.gS()
return new A.de(s.gn(s),t,this.$ti.i("de<1,2>"))}}
A.de.prototype={
j(){var t=this,s=t.a
if(s.j()){t.c=t.b.h(0,s.gm())
return!0}t.c=null
return!1},
gm(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iT:1}
A.dK.prototype={
l(a,b,c){var t=this.$ti
t.c.a(b)
t.y[1].a(c)
throw A.v(A.aV("Cannot modify unmodifiable map"))},
a2(a,b){var t=this.$ti
t.c.a(a)
t.i("2()").a(b)
throw A.v(A.aV("Cannot modify unmodifiable map"))}}
A.bJ.prototype={
h(a,b){return this.a.h(0,b)},
l(a,b,c){var t=this.$ti
this.a.l(0,t.c.a(b),t.y[1].a(c))},
a2(a,b){var t=this.$ti
return this.a.a2(t.c.a(a),t.i("2()").a(b))},
I(a){return this.a.I(a)},
V(a,b){this.a.V(0,this.$ti.i("~(1,2)").a(b))},
gC(a){return this.a.a===0},
gk(a){return this.a.a},
gS(){var t=this.a
return new A.a8(t,t.$ti.i("a8<1>"))},
p(a){return A.iv(this.a)},
gar(){var t=this.a
return new A.a9(t,t.$ti.i("a9<2>"))},
gP(){var t=this.a
return new A.a_(t,t.$ti.i("a_<1,2>"))},
$in:1}
A.d4.prototype={}
A.bt.prototype={
gC(a){return this.gk(this)===0},
gR(a){return this.gk(this)!==0},
D(a,b){var t
for(t=J.a2(A.E(this).i("p<1>").a(b));t.j();)this.q(0,t.gm())},
bE(a){var t,s,r=this.aq(0)
for(t=this.gn(this);t.j();){s=t.gm()
if(!a.v(0,s))r.a7(0,s)}return r},
p(a){return A.mv(this,"{","}")},
ae(a,b){var t
A.E(this).i("z(1)").a(b)
for(t=this.gn(this);t.j();)if(!b.$1(t.gm()))return!1
return!0},
gH(a){var t=this.gn(this)
if(!t.j())throw A.v(A.ad())
return t.gm()},
J(a,b){var t,s
A.bN(b,"index")
t=this.gn(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.v(A.ie(b,b-s,this,"index"))},
$iM:1,
$ip:1,
$ial:1}
A.dD.prototype={
bE(a){var t,s,r,q=this,p=q.bo()
for(t=A.t0(q,q.r,A.E(q).c),s=t.$ti.c;t.j();){r=t.d
if(r==null)r=s.a(r)
if(a.v(0,r))p.q(0,r)}return p},
aq(a){var t=this.bo()
t.D(0,this)
return t}}
A.ci.prototype={}
A.dc.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.c1(b):t}},
gk(a){return this.b==null?this.c.a:this.ah().length},
gC(a){return this.gk(0)===0},
gR(a){return this.gk(0)>0},
gS(){if(this.b==null){var t=this.c
return new A.a8(t,A.E(t).i("a8<1>"))}return new A.eA(this)},
gar(){var t,s=this
if(s.b==null){t=s.c
return new A.a9(t,A.E(t).i("a9<2>"))}return A.mB(s.ah(),new A.k3(s),u.N,u.z)},
l(a,b,c){var t,s,r=this
if(r.b==null)r.c.l(0,b,c)
else if(r.I(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.bx().l(0,b,c)},
I(a){if(this.b==null)return this.c.I(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
a2(a,b){var t
u.fO.a(b)
if(this.I(a))return this.h(0,a)
t=b.$0()
this.l(0,a,t)
return t},
a7(a,b){if(this.b!=null&&!this.I(b))return null
return this.bx().a7(0,b)},
V(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.V(0,b)
t=p.ah()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.lO(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.v(A.a5(p))}},
ah(){var t=u.g.a(this.c)
if(t==null)t=this.c=A.c(Object.keys(this.a),u.s)
return t},
bx(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.P(u.N,u.z)
s=o.ah()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.l(0,p,o.h(0,p))}if(q===0)B.b.q(s,"")
else B.b.ce(s)
o.a=o.b=null
return o.c=t},
c1(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.lO(this.a[a])
return this.b[a]=t}}
A.k3.prototype={
$1(a){return this.a.h(0,A.f(a))},
$S:44}
A.eA.prototype={
gk(a){return this.a.gk(0)},
J(a,b){var t=this.a
if(t.b==null)t=t.gS().J(0,b)
else{t=t.ah()
if(!(b>=0&&b<t.length))return A.h(t,b)
t=t[b]}return t},
gn(a){var t=this.a
if(t.b==null){t=t.gS()
t=t.gn(t)}else{t=t.ah()
t=new J.b5(t,t.length,A.a1(t).i("b5<1>"))}return t},
v(a,b){return this.a.I(b)}}
A.dV.prototype={}
A.dX.prototype={}
A.cH.prototype={
p(a){var t=A.bD(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.e8.prototype={
p(a){return"Cyclic error in JSON stringify"}}
A.ij.prototype={
cf(a,b){var t=A.tW(a,this.gcg().a)
return t},
ci(a,b){var t=A.t_(a,this.gcj().b,null)
return t},
gcj(){return B.a4},
gcg(){return B.a3}}
A.il.prototype={}
A.ik.prototype={}
A.k5.prototype={
bJ(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.f.A(a,s,r)
s=r+1
p=A.ao(92)
t.a+=p
p=A.ao(117)
t.a+=p
p=A.ao(100)
t.a+=p
p=q>>>8&15
p=A.ao(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.ao(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ao(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.f.A(a,s,r)
s=r+1
p=A.ao(92)
t.a+=p
switch(q){case 8:p=A.ao(98)
t.a+=p
break
case 9:p=A.ao(116)
t.a+=p
break
case 10:p=A.ao(110)
t.a+=p
break
case 12:p=A.ao(102)
t.a+=p
break
case 13:p=A.ao(114)
t.a+=p
break
default:p=A.ao(117)
t.a+=p
p=A.ao(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.ao(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ao(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.f.A(a,s,r)
s=r+1
p=A.ao(92)
t.a+=p
p=A.ao(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.f.A(a,s,n)},
aK(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.v(new A.e8(a,null))}B.b.q(t,a)},
aG(a){var t,s,r,q,p=this
if(p.bI(a))return
p.aK(a)
try{t=p.b.$1(a)
if(!p.bI(t)){r=A.o7(a,null,p.gbp())
throw A.v(r)}r=p.a
if(0>=r.length)return A.h(r,-1)
r.pop()}catch(q){s=A.pj(q)
r=A.o7(a,s,p.gbp())
throw A.v(r)}},
bI(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.A.p(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bJ(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.aK(a)
r.cB(a)
t=r.a
if(0>=t.length)return A.h(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aK(a)
s=r.cC(a)
t=r.a
if(0>=t.length)return A.h(t,-1)
t.pop()
return s}else return!1},
cB(a){var t,s,r=this.c
r.a+="["
t=J.O(a)
if(t.gR(a)){this.aG(t.h(a,0))
for(s=1;s<t.gk(a);++s){r.a+=","
this.aG(t.h(a,s))}}r.a+="]"},
cC(a){var t,s,r,q,p,o,n=this,m={}
if(a.gC(a)){n.c.a+="{}"
return!0}t=a.gk(a)*2
s=A.aS(t,null,!1,u.Q)
r=m.a=0
m.b=!0
a.V(0,new A.k6(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bJ(A.f(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.h(s,o)
n.aG(s[o])}q.a+="}"
return!0}}
A.k6.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.b.l(t,s.a++,a)
B.b.l(t,s.a++,b)},
$S:43}
A.k4.prototype={
gbp(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.jV.prototype={
bA(a){var t,s,r,q=a.length,p=A.j3(0,null,q)
if(p===0)return new Uint8Array(0)
t=new Uint8Array(p*3)
s=new A.kc(t)
if(s.bZ(a,0,p)!==p){r=p-1
if(!(r>=0&&r<q))return A.h(a,r)
s.aW()}return B.j.ba(t,0,s.b)}}
A.kc.prototype={
aW(){var t,s=this,r=s.c,q=s.b,p=s.b=q+1
r.$flags&2&&A.K(r)
t=r.length
if(!(q<t))return A.h(r,q)
r[q]=239
q=s.b=p+1
if(!(p<t))return A.h(r,p)
r[p]=191
s.b=q+1
if(!(q<t))return A.h(r,q)
r[q]=189},
ca(a,b){var t,s,r,q,p,o=this
if((b&64512)===56320){t=65536+((a&1023)<<10)|b&1023
s=o.c
r=o.b
q=o.b=r+1
s.$flags&2&&A.K(s)
p=s.length
if(!(r<p))return A.h(s,r)
s[r]=t>>>18|240
r=o.b=q+1
if(!(q<p))return A.h(s,q)
s[q]=t>>>12&63|128
q=o.b=r+1
if(!(r<p))return A.h(s,r)
s[r]=t>>>6&63|128
o.b=q+1
if(!(q<p))return A.h(s,q)
s[q]=t&63|128
return!0}else{o.aW()
return!1}},
bZ(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(b!==c){t=c-1
if(!(t>=0&&t<a.length))return A.h(a,t)
t=(a.charCodeAt(t)&64512)===55296}else t=!1
if(t)--c
for(t=l.c,s=t.$flags|0,r=t.length,q=a.length,p=b;p<c;++p){if(!(p<q))return A.h(a,p)
o=a.charCodeAt(p)
if(o<=127){n=l.b
if(n>=r)break
l.b=n+1
s&2&&A.K(t)
t[n]=o}else{n=o&64512
if(n===55296){if(l.b+4>r)break
n=p+1
if(!(n<q))return A.h(a,n)
if(l.ca(o,a.charCodeAt(n)))p=n}else if(n===56320){if(l.b+3>r)break
l.aW()}else if(o<=2047){n=l.b
m=n+1
if(m>=r)break
l.b=m
s&2&&A.K(t)
if(!(n<r))return A.h(t,n)
t[n]=o>>>6|192
l.b=m+1
t[m]=o&63|128}else{n=l.b
if(n+2>=r)break
m=l.b=n+1
s&2&&A.K(t)
if(!(n<r))return A.h(t,n)
t[n]=o>>>12|224
n=l.b=m+1
if(!(m<r))return A.h(t,m)
t[m]=o>>>6&63|128
l.b=n+1
if(!(n<r))return A.h(t,n)
t[n]=o&63|128}}}return p}}
A.af.prototype={
a4(a){var t,s,r=this,q=r.c
if(q===0)return r
t=!r.a
s=r.b
q=A.aG(q,s)
return new A.af(q===0?!1:t,s,q)},
bU(a){var t,s,r,q,p,o,n,m=this.c
if(m===0)return $.b4()
t=m+a
s=this.b
r=new Uint16Array(t)
for(q=m-1,p=s.length;q>=0;--q){o=q+a
if(!(q<p))return A.h(s,q)
n=s[q]
if(!(o>=0&&o<t))return A.h(r,o)
r[o]=n}p=this.a
o=A.aG(t,r)
return new A.af(o===0?!1:p,r,o)},
bV(a){var t,s,r,q,p,o,n,m,l=this,k=l.c
if(k===0)return $.b4()
t=k-a
if(t<=0)return l.a?$.ne():$.b4()
s=l.b
r=new Uint16Array(t)
for(q=s.length,p=a;p<k;++p){o=p-a
if(!(p>=0&&p<q))return A.h(s,p)
n=s[p]
if(!(o<t))return A.h(r,o)
r[o]=n}o=l.a
n=A.aG(t,r)
m=new A.af(n===0?!1:o,r,n)
if(o)for(p=0;p<a;++p){if(!(p<q))return A.h(s,p)
if(s[p]!==0)return m.a5(0,$.co())}return m},
Z(a,b){var t,s,r,q,p,o=this
if(b<0)throw A.v(A.cp("shift-amount must be posititve "+b))
t=o.c
if(t===0)return o
s=B.a.t(b,16)
if(B.a.B(b,16)===0)return o.bU(s)
r=t+s+1
q=new Uint16Array(r)
A.oH(o.b,t,b,q)
t=o.a
p=A.aG(r,q)
return new A.af(p===0?!1:t,q,p)},
ac(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(b<0)throw A.v(A.cp("shift-amount must be posititve "+b))
t=k.c
if(t===0)return k
s=B.a.t(b,16)
r=B.a.B(b,16)
if(r===0)return k.bV(s)
q=t-s
if(q<=0)return k.a?$.ne():$.b4()
p=k.b
o=new Uint16Array(q)
A.rY(p,t,b,o)
t=k.a
n=A.aG(q,o)
m=new A.af(n===0?!1:t,o,n)
if(t){t=p.length
if(!(s>=0&&s<t))return A.h(p,s)
if((p[s]&B.a.Z(1,r)-1)>>>0!==0)return m.a5(0,$.co())
for(l=0;l<s;++l){if(!(l<t))return A.h(p,l)
if(p[l]!==0)return m.a5(0,$.co())}}return m},
u(a,b){var t,s
u.cl.a(b)
t=this.a
if(t===b.a){s=A.jW(this.b,this.c,b.b,b.c)
return t?0-s:s}return t?-1:1},
aJ(a,b){var t,s,r,q=this,p=q.c,o=a.c
if(p<o)return a.aJ(q,b)
if(p===0)return $.b4()
if(o===0)return q.a===b?q:q.a4(0)
t=p+1
s=new Uint16Array(t)
A.rW(q.b,p,a.b,o,s)
r=A.aG(t,s)
return new A.af(r===0?!1:b,s,r)},
aw(a,b){var t,s,r,q=this,p=q.c
if(p===0)return $.b4()
t=a.c
if(t===0)return q.a===b?q:q.a4(0)
s=new Uint16Array(p)
A.ex(q.b,p,a.b,t,s)
r=A.aG(p,s)
return new A.af(r===0?!1:b,s,r)},
aa(a,b){var t,s,r=this,q=r.c
if(q===0)return b
t=b.c
if(t===0)return r
s=r.a
if(s===b.a)return r.aJ(b,s)
if(A.jW(r.b,q,b.b,t)>=0)return r.aw(b,s)
return b.aw(r,!s)},
a5(a,b){var t,s,r=this,q=r.c
if(q===0)return b.a4(0)
t=b.c
if(t===0)return r
s=r.a
if(s!==b.a)return r.aJ(b,s)
if(A.jW(r.b,q,b.b,t)>=0)return r.aw(b,s)
return b.aw(r,!s)},
ab(a,b){var t,s,r,q,p,o,n,m=this.c,l=b.c
if(m===0||l===0)return $.b4()
t=m+l
s=this.b
r=b.b
q=new Uint16Array(t)
for(p=r.length,o=0;o<l;){if(!(o<p))return A.h(r,o)
A.oI(r[o],s,0,q,o,m);++o}p=this.a!==b.a
n=A.aG(t,q)
return new A.af(n===0?!1:p,q,n)},
aN(a){var t,s,r,q
if(this.c<a.c)return $.b4()
this.bh(a)
t=$.mR.a_()-$.d9.a_()
s=A.mT($.mQ.a_(),$.d9.a_(),$.mR.a_(),t)
r=A.aG(t,s)
q=new A.af(!1,s,r)
return this.a!==a.a&&r>0?q.a4(0):q},
bq(a){var t,s,r,q=this
if(q.c<a.c)return q
q.bh(a)
t=A.mT($.mQ.a_(),0,$.d9.a_(),$.d9.a_())
s=A.aG($.d9.a_(),t)
r=new A.af(!1,t,s)
if($.mS.a_()>0)r=r.ac(0,$.mS.a_())
return q.a&&r.c>0?r.a4(0):r},
bh(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c
if(c===$.oE&&a.c===$.oG&&d.b===$.oD&&a.b===$.oF)return
t=a.b
s=a.c
r=s-1
if(!(r>=0&&r<t.length))return A.h(t,r)
q=16-B.a.ga1(t[r])
if(q>0){p=new Uint16Array(s+5)
o=A.oC(t,s,q,p)
n=new Uint16Array(c+5)
m=A.oC(d.b,c,q,n)}else{n=A.mT(d.b,0,c,c+2)
o=s
p=t
m=c}r=o-1
if(!(r>=0&&r<p.length))return A.h(p,r)
l=p[r]
k=m-o
j=new Uint16Array(m)
i=A.mU(p,o,k,j)
h=m+1
r=n.$flags|0
if(A.jW(n,m,j,i)>=0){r&2&&A.K(n)
if(!(m>=0&&m<n.length))return A.h(n,m)
n[m]=1
A.ex(n,h,j,i,n)}else{r&2&&A.K(n)
if(!(m>=0&&m<n.length))return A.h(n,m)
n[m]=0}r=o+2
g=new Uint16Array(r)
if(!(o>=0&&o<r))return A.h(g,o)
g[o]=1
A.ex(g,o+1,p,o,g)
f=m-1
for(r=n.length;k>0;){e=A.rX(l,n,f);--k
A.oI(e,g,0,n,k,o)
if(!(f>=0&&f<r))return A.h(n,f)
if(n[f]<e){i=A.mU(g,o,k,j)
A.ex(n,h,j,i,n)
while(--e,n[f]<e)A.ex(n,h,j,i,n)}--f}$.oD=d.b
$.oE=c
$.oF=t
$.oG=s
$.mQ.b=n
$.mR.b=h
$.d9.b=o
$.mS.b=q},
gK(a){var t,s,r,q,p=new A.jX(),o=this.c
if(o===0)return 6707
t=this.a?83585:429689
for(s=this.b,r=s.length,q=0;q<o;++q){if(!(q<r))return A.h(s,q)
t=p.$2(t,s[q])}return new A.jY().$1(t)},
T(a,b){if(b==null)return!1
return b instanceof A.af&&this.u(0,b)===0},
U(a,b){if(b.c===0)throw A.v(B.r)
return this.aN(b)},
gb8(a){if(this.c===0)return 0
return this.a?-1:1},
ao(a){var t,s,r,q
for(t=this.c-1,s=this.b,r=s.length,q=0;t>=0;--t){if(!(t<r))return A.h(s,t)
q=q*65536+s[t]}return this.a?-q:q},
p(a){var t,s,r,q,p,o=this,n=o.c
if(n===0)return"0"
if(n===1){if(o.a){n=o.b
if(0>=n.length)return A.h(n,0)
return B.a.p(-n[0])}n=o.b
if(0>=n.length)return A.h(n,0)
return B.a.p(n[0])}t=A.c([],u.s)
n=o.a
s=n?o.a4(0):o
while(s.c>1){r=$.py()
if(r.c===0)A.a4(B.r)
q=s.bq(r).p(0)
B.b.q(t,q)
p=q.length
if(p===1)B.b.q(t,"000")
if(p===2)B.b.q(t,"00")
if(p===3)B.b.q(t,"0")
s=s.aN(r)}r=s.b
if(0>=r.length)return A.h(r,0)
B.b.q(t,B.a.p(r[0]))
if(n)B.b.q(t,"-")
return new A.bc(t,u.bJ).b5(0)},
$ibl:1,
$iat:1}
A.jX.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:4}
A.jY.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:82}
A.lZ.prototype={
$2(a,b){this.a.l(0,u.E.a(a).a,b)},
$S:40}
A.iQ.prototype={
$2(a,b){var t,s,r
u.E.a(a)
t=this.b
s=this.a
r=(t.a+=s.a)+a.a
t.a=r
t.a=r+": "
r=A.bD(b)
t.a+=r
s.a=", "},
$S:40}
A.b6.prototype={
F(a){var t=1000,s=B.a.B(a,t),r=B.a.t(a-s,t),q=this.b+s,p=B.a.B(q,t)
return new A.b6(A.nI(this.a+B.a.t(q-p,t)+r,p),p,this.c)},
M(a){return A.nJ(0,this.b-a.b,this.a-a.a)},
T(a,b){if(b==null)return!1
return b instanceof A.b6&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gK(a){return A.iS(this.a,this.b,B.l,B.l)},
u(a,b){var t
u.df.a(b)
t=B.a.u(this.a,b.a)
if(t!==0)return t
return B.a.u(this.b,b.b)},
p(a){var t=this,s=A.nH(A.ef(t)),r=A.b7(A.mE(t)),q=A.b7(A.mD(t)),p=A.b7(A.oe(t)),o=A.b7(A.og(t)),n=A.b7(A.oh(t)),m=A.fq(A.of(t)),l=t.b,k=l===0?"":A.fq(l)
l=s+"-"+r
if(t.c)return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
E(){var t=this,s=A.ef(t)>=-9999&&A.ef(t)<=9999?A.nH(A.ef(t)):A.qs(A.ef(t)),r=A.b7(A.mE(t)),q=A.b7(A.mD(t)),p=A.b7(A.oe(t)),o=A.b7(A.og(t)),n=A.b7(A.oh(t)),m=A.fq(A.of(t)),l=t.b,k=l===0?"":A.fq(l)
l=s+"-"+r
if(t.c)return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k},
$iat:1}
A.fr.prototype={
$1(a){if(a==null)return 0
return A.c_(a)},
$S:38}
A.fs.prototype={
$1(a){var t,s,r
if(a==null)return 0
for(t=a.length,s=0,r=0;r<6;++r){s*=10
if(r<t){if(!(r<t))return A.h(a,r)
s+=a.charCodeAt(r)^48}}return s},
$S:38}
A.bC.prototype={
T(a,b){if(b==null)return!1
return b instanceof A.bC&&this.a===b.a},
gK(a){return B.a.gK(this.a)},
u(a,b){return B.a.u(this.a,u.fu.a(b).a)},
p(a){var t,s,r,q,p,o=this.a,n=B.a.t(o,36e8),m=o%36e8
if(o<0){n=0-n
o=0-m
t="-"}else{o=m
t=""}s=B.a.t(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.a.t(o,1e6)
p=q<10?"0":""
return t+n+":"+r+s+":"+p+q+"."+B.f.bH(B.a.p(o%1e6),6,"0")},
$iat:1}
A.k0.prototype={
p(a){return this.bi()}}
A.Z.prototype={}
A.dP.prototype={
p(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bD(t)
return"Assertion failed"}}
A.d1.prototype={}
A.aZ.prototype={
gaP(){return"Invalid argument"+(!this.a?"(s)":"")},
gaO(){return""},
p(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.j(q),o=t.gaP()+r+p
if(!t.a)return o
return o+t.gaO()+": "+A.bD(t.gb3())},
gb3(){return this.b}}
A.cT.prototype={
gb3(){return A.oW(this.b)},
gaP(){return"RangeError"},
gaO(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.j(r):""
else if(r==null)t=": Not greater than or equal to "+A.j(s)
else if(r>s)t=": Not in inclusive range "+A.j(s)+".."+A.j(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.j(s)
return t}}
A.e0.prototype={
gb3(){return A.e(this.b)},
gaP(){return"RangeError"},
gaO(){if(A.e(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gk(a){return this.f}}
A.ec.prototype={
p(a){var t,s,r,q,p,o,n,m,l=this,k={},j=new A.bO("")
k.a=""
t=l.c
for(s=t.length,r=0,q="",p="";r<s;++r,p=", "){o=t[r]
j.a=q+p
q=A.bD(o)
q=j.a+=q
k.a=", "}l.d.V(0,new A.iQ(k,j))
n=A.bD(l.a)
m=j.p(0)
return"NoSuchMethodError: method not found: '"+l.b.a+"'\nReceiver: "+n+"\nArguments: ["+m+"]"}}
A.d5.prototype={
p(a){return"Unsupported operation: "+this.a}}
A.er.prototype={
p(a){return"UnimplementedError: "+this.a}}
A.cX.prototype={
p(a){return"Bad state: "+this.a}}
A.dW.prototype={
p(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bD(t)+"."}}
A.ed.prototype={
p(a){return"Out of Memory"},
$iZ:1}
A.cW.prototype={
p(a){return"Stack Overflow"},
$iZ:1}
A.k1.prototype={
p(a){return"Exception: "+this.a}}
A.fM.prototype={
p(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.f.A(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.e2.prototype={
p(a){return"IntegerDivisionByZeroException"},
$iZ:1}
A.p.prototype={
aB(a,b){return A.nE(this,A.E(this).i("p.E"),b)},
bF(a,b,c){var t=A.E(this)
return A.mB(this,t.O(c).i("1(p.E)").a(b),t.i("p.E"),c)},
af(a,b){var t=A.E(this)
return new A.D(this,t.i("z(p.E)").a(b),t.i("D<p.E>"))},
v(a,b){var t
for(t=this.gn(this);t.j();)if(J.o(t.gm(),b))return!0
return!1},
an(a,b){var t,s
A.E(this).i("p.E(p.E,p.E)").a(b)
t=this.gn(this)
if(!t.j())throw A.v(A.ad())
s=t.gm()
while(t.j())s=b.$2(s,t.gm())
return s},
G(a,b,c,d){var t,s
d.a(b)
A.E(this).O(d).i("1(1,p.E)").a(c)
for(t=this.gn(this),s=b;t.j();)s=c.$2(s,t.gm())
return s},
N(a,b){var t,s,r=this.gn(this)
if(!r.j())return""
t=J.bj(r.gm())
if(!r.j())return t
if(b.length===0){s=t
do s+=J.bj(r.gm())
while(r.j())}else{s=t
do s=s+b+J.bj(r.gm())
while(r.j())}return s.charCodeAt(0)==0?s:s},
Y(a,b){var t
A.E(this).i("z(p.E)").a(b)
for(t=this.gn(this);t.j();)if(b.$1(t.gm()))return!0
return!1},
aq(a){return A.mA(this,A.E(this).i("p.E"))},
gk(a){var t,s=this.gn(this)
for(t=0;s.j();)++t
return t},
gC(a){return!this.gn(this).j()},
gR(a){return!this.gC(this)},
gH(a){var t=this.gn(this)
if(!t.j())throw A.v(A.ad())
return t.gm()},
J(a,b){var t,s
A.bN(b,"index")
t=this.gn(this)
for(s=b;t.j();){if(s===0)return t.gm();--s}throw A.v(A.ie(b,b-s,this,"index"))},
p(a){return A.r2(this,"(",")")}}
A.V.prototype={
p(a){return"MapEntry("+A.j(this.a)+": "+A.j(this.b)+")"}}
A.bL.prototype={
gK(a){return A.J.prototype.gK.call(this,0)},
p(a){return"null"}}
A.J.prototype={$iJ:1,
T(a,b){return this===b},
gK(a){return A.eg(this)},
p(a){return"Instance of '"+A.eh(this)+"'"},
bG(a,b){throw A.v(A.oc(this,u.c4.a(b)))},
ga3(a){return A.uP(this)},
toString(){return this.p(this)}}
A.bO.prototype={
gk(a){return this.a.length},
p(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$irN:1}
A.eO.prototype={
$1(a){return J.o(u.P.a(a).h(0,"id"),this.a.h(0,"party_id"))},
$S:1}
A.eP.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.f.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.eQ.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.f.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.eR.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.eS.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.eT.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.iV.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=this.a,a=A.cB(A.hE(b,"weight"),u.P),a0=A.r(a==null?c:J.H(a,"g"))
a=this.b
t=A.qT(a,A.f(b.h(0,"id")))
s=A.qU(a,b)
a=A.c([],u.X)
for(r=this.c,q=A.ck(r.h(0,"lines")),p=q.$ti,q=new A.l(q,q.gk(0),p.i("l<i.E>")),o=u.N,n=u.z,m=t==null,p=p.i("i.E");q.j();){l=q.d
if(l==null)l=p.a(l)
k=l.h(0,"name")
j=m?0:t
i=A.r(l.h(0,"per_100kg_g"))
if(i==null)i=0
h=A.r(l.h(0,"per_litre_g"))
if(h==null)h=0
g=A.r(l.h(0,"fixed_g"))
if(g==null)g=0
l=A.r(l.h(0,"pregnant_g"))
a.push(A.t(["name",k,"g",A.nC(g,j,i,h,s,l==null?0:l,a0)],o,n))}q=A.c([],u.k)
for(p=a.length,f=0;f<a.length;a.length===p||(0,A.F)(a),++f)q.push(A.r(a[f].h(0,"g")))
e=A.r(r.h(0,"morning"))
if(B.b.v(q,c))d=c
else{r=new A.ay(q,u.cg)
d=r.G(r,0,new A.iU(),u.S)}b=b.h(0,"id")
if(d==null||e==null)r=c
else{r=u.t
q=A.c([d,e],r)
r=A.c([100],r)
r=A.C(A.m(q),A.m(r))}return A.t(["animal_id",b,"weight_g",a0,"milk_ml",t,"pregnant",s,"lines",a,"g",d,"morning_g",r],o,n)},
$S:15}
A.iU.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.ft.prototype={
$2(a,b){var t=u.x
return B.f.u(t.a(a).a,t.a(b).a)},
$S:35}
A.im.prototype={
$1(a){var t
u.P.a(a)
t=A.r(a.h(0,"feed_g"))
return(t==null?0:t)>0&&B.f.u(A.f(a.h(0,"on")),this.a)<0},
$S:1}
A.ir.prototype={
$2(a,b){return J.mg(u.eo.a(a),0,new A.is(b),u.S)},
$S:90}
A.is.prototype={
$2(a,b){var t
A.e(a)
t=A.r(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:9}
A.io.prototype={
$2(a,b){var t
A.e(a)
t=this.a.h(0,u.P.a(b).h(0,"on"))
return a+(t==null?this.b:t)},
$S:9}
A.ip.prototype={
$1(a){return B.f.u(A.f(u.P.a(a).h(0,"on")),A.U(this.a,-7))>=0},
$S:1}
A.iq.prototype={
$1(a){return J.o(u.P.a(a).h(0,"written"),!0)},
$S:1}
A.f3.prototype={
$1(a){var t=A.r(this.a.h(0,a))
return t==null?0:t},
$S:10}
A.eZ.prototype={
$1(a){var t,s,r=u.P
r.a(a)
t=this.a
s=!1
if(J.o(a.h(0,"kind"),t.h(0,"kind")))if(!J.o(a.h(0,"id"),t.h(0,"id"))){r=u.g.a(r.a(a.h(0,"figures")).h(0,"weights"))
r=J.a3(r==null?B.h:r)>1}else r=s
else r=s
return r},
$S:1}
A.f_.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.f0.prototype={
$2(a,b){var t,s
A.f(a)
A.e(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.l(0,a,s)
return s},
$S:34}
A.f1.prototype={
$2(a,b){var t,s
A.f(a)
A.e(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.l(0,a,s)
return s},
$S:34}
A.f2.prototype={
$2(a,b){var t,s=u.l
s.a(a)
s.a(b)
s=b.b
t=a.b
return s!==t?s-t:B.f.u(a.a,b.a)},
$S:88}
A.j9.prototype={
$1(a){var t,s="placed_on"
u.P.a(a)
t=this.a
return J.o(a.h(0,"kind"),t.h(0,"kind"))&&!J.o(a.h(0,"id"),t.h(0,"id"))&&B.f.u(A.f(a.h(0,s)),A.f(t.h(0,s)))<0},
$S:1}
A.jd.prototype={
$2(a,b){var t,s,r="profit_p"
u.P.a(a)
switch(b){case"profit_each_p":if(A.ac(a.h(0,r))){t=u.t
s=A.c([A.e(a.h(0,r))],t)
t=A.c([A.e(a.h(0,"placed"))],t)
t=A.C(A.m(s),A.m(t))}else t=null
break
default:t=A.r(a.h(0,b))
break}return t},
$S:89}
A.ja.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.jb.prototype={
$1(a){return A.e(u.b.a(a).b)>0},
$S:30}
A.jc.prototype={
$2(a,b){var t=u.b
t.a(a)
return B.a.u(A.e(t.a(b).b),A.e(a.b))},
$S:39}
A.j7.prototype={
$1(a){return B.b.Y(this.a,new A.j8(a))},
$S:7}
A.j8.prototype={
$1(a){u.P.a(a)
return J.o(a.h(0,"key"),this.a)&&J.o(a.h(0,"better"),!1)},
$S:1}
A.j5.prototype={
$1(a){return!J.o(u.b.a(a).a,"unknown")},
$S:30}
A.j6.prototype={
$2(a,b){var t=u.b
t.a(a)
return B.a.u(A.e(t.a(b).b),A.e(a.b))},
$S:39}
A.ff.prototype={
$1(a){return J.o(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.fn.prototype={
$1(a){var t,s
if(this.a==="feed")t=a
else{t=A.bz(this.b.h(0,"parties"))
s=t.$ti
s=A.aC(new A.D(t,s.i("z(i.E)").a(new A.fo(a)),s.i("D<i.E>")),u.P)
t=A.B(s==null?null:J.H(s,"name"))}return t},
$S:25}
A.fo.prototype={
$1(a){return J.o(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.fl.prototype={
$2(a,b){var t,s,r,q
u.D.a(a)
u.b5.a(b)
t=u.t
s=A.c([],t)
for(r=J.a2(a);r.j();){q=b.$1(r.gm())
if(q!=null)s.push(q)}if(s.length===0)t=null
else{r=A.c([B.b.G(s,0,new A.fm(),u.S)],t)
t=A.c([s.length],t)
t=A.C(A.m(r),A.m(t))}return t},
$S:85}
A.fm.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.fg.prototype={
$1(a){return A.r(u.P.a(a).h(0,"fcr_x100"))},
$S:16}
A.fh.prototype={
$1(a){return A.r(u.P.a(a).h(0,"death_x10"))},
$S:16}
A.fi.prototype={
$1(a){var t,s,r="profit_p"
u.P.a(a)
if(A.ac(a.h(0,r))){t=u.t
s=A.c([A.e(a.h(0,r))],t)
t=A.c([A.e(a.h(0,"placed"))],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
$S:16}
A.fj.prototype={
$1(a){return J.o(u.P.a(a).h(0,"enough"),!0)},
$S:1}
A.fp.prototype={
$1(a){var t
u.P.a(a)
t=A.r(a.h(0,"profit_each_p"))
if(t==null){t=A.r(a.h(0,"fcr_x100"))
t=-(t==null?1073741824:t)}return t},
$S:23}
A.fk.prototype={
$2(a,b){var t="enough",s=u.P
s.a(a)
s.a(b)
if(!J.o(a.h(0,t),b.h(0,t)))s=J.o(a.h(0,t),!0)?-1:1
else{s=this.a
s=J.mf(s.$1(b),s.$1(a))}return s},
$S:5}
A.fd.prototype={
$1(a){return J.o(u.P.a(a).h(0,"id"),this.a.a)},
$S:1}
A.fe.prototype={
$2(a,b){var t=u.l
t.a(a)
t.a(b)
return b.b>a.b?b:a},
$S:47}
A.eU.prototype={
$1(a){return J.o(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.eV.prototype={
$1(a){var t=u.P
return t.a(t.a(a).h(0,"figures"))},
$S:93}
A.eX.prototype={
$1(a){var t,s,r
u.hb.a(a)
t=J.O(a)
if(t.gC(a))t=null
else{s=u.t
r=A.c([t.G(a,0,new A.eY(),u.S)],s)
s=A.c([t.gk(a)],s)
s=A.C(A.m(r),A.m(s))
t=s}return t},
$S:94}
A.eY.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.eW.prototype={
$1(a){return A.e(u.P.a(a).h(0,"age_days"))},
$S:23}
A.f4.prototype={
$2(a,b){return u.dG.a(a).ab(0,A.ew(A.e(b)))},
$S:106}
A.f5.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.f7.prototype={
$1(a){return u.B.a(a).c},
$S:20}
A.f8.prototype={
$1(a){return u.B.a(a).a},
$S:20}
A.f9.prototype={
$1(a){return u.B.a(a).b},
$S:20}
A.fa.prototype={
$1(a){return A.e(a)<0},
$S:22}
A.fb.prototype={
$2(a,b){var t,s,r,q
A.e(a)
A.e(b)
t=this.a
s=t.length
if(!(b>=0&&b<s))return A.h(t,b)
r=t[b]
if(!(a>=0&&a<s))return A.h(t,a)
q=B.a.u(r,t[a])
return q!==0?q:B.a.u(a,b)},
$S:4}
A.f6.prototype={
$2(a,b){var t=u.x
return B.f.u(t.a(a).a,t.a(b).a)},
$S:35}
A.fu.prototype={
$1(a){return B.f.u(A.f(u.P.a(a).h(0,"on")),this.a)>=0},
$S:1}
A.fv.prototype={
$1(a){return B.b.G(this.a,0,new A.fw(a),u.S)},
$S:10}
A.fw.prototype={
$2(a,b){return A.e(a)+A.mk(u.P.a(b),this.a)},
$S:9}
A.fD.prototype={
$2(a,b){var t,s=u.P
s.a(a)
s.a(b)
s=a.h(0,"on")
s=A.j(s==null?"":s)
t=b.h(0,"on")
return B.f.u(s,A.j(t==null?"":t))},
$S:5}
A.fx.prototype={
$3$times(a,b,c){var t,s,r=this.a,q=-a,p=A.U(r,q-6),o=A.U(r,q)
q=A.mj(this.b)
r=q.$ti
t=r.i("D<i.E>")
s=A.a0(new A.D(q,r.i("z(i.E)").a(new A.fy(p,o,b)),t),t.i("p.E"))
if(s.length<3)r=null
else{r=u.t
q=A.c([B.b.G(s,0,new A.fz(b),u.S),c],r)
r=A.c([s.length],r)
r=A.C(A.m(q),A.m(r))}return r},
$2(a,b){return this.$3$times(a,b,1)},
$S:60}
A.fy.prototype={
$1(a){var t
u.P.a(a)
t=A.f(a.h(0,"on"))
return B.f.u(t,this.a)>=0&&B.f.u(t,this.b)<=0&&A.mk(a,this.c)>0},
$S:1}
A.fz.prototype={
$2(a,b){return A.e(a)+A.mk(u.P.a(b),this.a)},
$S:9}
A.fA.prototype={
$2(a,b){var t=u.f
t.a(a)
t.a(b)
return B.a.u(A.e(a.h(0,"day")),A.e(b.h(0,"day")))},
$S:75}
A.fB.prototype={
$1(a){return A.e(u.f.a(a).h(0,"day"))<=this.a},
$S:19}
A.fC.prototype={
$1(a){return A.e(u.f.a(a).h(0,"day"))>this.a},
$S:19}
A.m3.prototype={
$2(a,b){var t=this.a,s=t.$ti
return new A.D(t,s.i("z(i.E)").a(new A.m4(this.b,a)),s.i("D<i.E>")).G(0,0,new A.m5(b),u.S)},
$S:24}
A.m4.prototype={
$1(a){return B.a.t(A.x(A.f(u.P.a(a).h(0,"on"))+"T00:00:00Z").M(A.x(this.a+"T00:00:00Z")).a,864e8)<=this.b},
$S:1}
A.m5.prototype={
$2(a,b){var t
A.e(a)
t=A.r(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:9}
A.m2.prototype={
$0(){var t,s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=l.length
if(!(k<j))return A.h(l,k)
t=l[k]
if(k===j-1)s=t
else{++k
if(!(k<j))return A.h(l,k)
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
if(typeof p!=="number")return A.ar(p)
q=q.$2(l,"culled")
if(typeof q!=="number")return A.ar(q)
q=(m.f-p-q)*r
if(q>0){k=u.t
p=A.c([n,100],k)
k=A.c([q],k)
k=A.C(A.m(p),A.m(k))}}return new A.dA([l,k,r,null,j])},
$S:87}
A.k.prototype={
aY(a){var t,s,r,q
u.P.a(a)
t=this.as
A:{if(t==null){s=!0
break A}r=t.a
q=t.b
s=q.length<=0
if(s){s=a.h(0,r)!=null
break A}s=B.b.v(q,a.h(0,r))
break A}return s},
aj(){var t,s,r,q,p,o,n=this,m=A.c([],u.fy)
for(t=n.y,s=t.length,r=u.N,q=u.u,p=0;p<t.length;t.length===s||(0,A.F)(t),++p){o=t[p]
m.push(A.t(["value",o.b,"words",o.c,"icon",o.a],r,q))}t=A.c([],u.X)
for(s=n.Q,q=s.length,p=0;p<s.length;s.length===q||(0,A.F)(s),++p)t.push(s[p].aj())
return A.t(["key",n.a,"title",n.b,"kind",n.c,"must",n.d,"unit",n.e,"places",n.f,"icon",n.w,"hint",n.x,"choices",m,"of",n.z,"lines",t,"least",n.r],r,u.z)}}
A.N.prototype={
aj(){var t,s,r,q=this,p=A.c([],u.X)
for(t=q.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)p.push(t[r].aj())
return A.t(["type",q.a,"can",q.b,"icon",q.c,"title",q.d,"words",q.e,"dated",q.w,"asks",p],u.N,u.z)}}
A.fQ.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09c7 \u09ac\u09be \u0995\u09c0 \u09a2\u09c1\u0995\u09b2":"Who or what came in"
t=t?"\u0995\u09c0 \u098f\u09b8\u09c7\u099b\u09c7?":"What came?"
r=A.aR("visitor",A.c(["person","vehicle","trays"],u.s))
q=$.a
p=q?"\u09a8\u09be\u09ae \u09ac\u09be \u0997\u09be\u09a1\u09bc\u09bf\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0":"Name, or number of the vehicle"
o=q?"\u0986\u0997\u09c7 \u0985\u09a8\u09cd\u09af \u0996\u09be\u09ae\u09be\u09b0\u09c7 \u0997\u09bf\u09af\u09bc\u09c7\u099b\u09bf\u09b2?":"Was it at another farm before?"
n=q?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6\u0995 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7?":"Was it disinfected?"
m=q?"\u0995\u09c7\u09a8 \u098f\u09b8\u09c7\u099b\u09c7":"What for"
l=q?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
q=q?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7":"Which shed"
return new A.N("visitor.save","daily","ui/users-three",s,k,A.c([new A.k("what",t,"pick",!0,"",0,0,k,k,r,k,B.c,k),new A.k("who",p,"text",!0,"",0,0,k,k,B.d,k,B.c,k),new A.k("other_farm",o,"yes",!1,"",0,0,k,k,B.d,k,B.c,k),new A.k("cleaned",n,"yes",!1,"",0,0,k,k,B.d,k,B.c,k),new A.k("why",m,"text",!1,"",0,0,k,l,B.d,k,B.c,k),new A.k("unit_id",q,"unit",!1,"",0,0,k,k,B.d,k,B.c,k)],u.M),!0,!0)},
$S:0}
A.fR.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09a8\u09bf\u09b0\u09be\u09aa\u09a4\u09cd\u09a4\u09be \u09a4\u09be\u09b2\u09bf\u0995\u09be":"Safety list of the week"
t=t?"\u0998\u09c1\u09b0\u09c7 \u09a6\u09c7\u0996\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"Walk round and write"
r=A.c([],u.h)
for(q=0;q<8;++q){p=B.dz[q]
r.push(new A.b2(m,p,A.mo(p)))}o=$.a
n=o?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1":"Which shed"
o=o?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09c1\u09b0\u09cb \u0996\u09be\u09ae\u09be\u09b0":"Empty means the whole farm"
o=A.c([new A.k("checks",t,"checks",!0,"",0,0,m,m,r,m,B.c,m),new A.k("unit_id",n,"unit",!1,"",0,0,m,o,B.d,m,B.c,m),A.aQ(1)],u.M)
return new A.N("safety.save","daily","ui/list-checks",s,$.a?"\u09af\u09be \u09a6\u09c7\u0996\u09c7\u09a8\u09a8\u09bf \u09a4\u09be \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8\u0964 \u0996\u09be\u09b2\u09bf \u0998\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0\u09c7 \u09a7\u09b0\u09be \u09b9\u09af\u09bc \u09a8\u09be\u0964":"Leave out what you did not look at. It does not count.",o,!0,!0)},
$S:0}
A.fS.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=null
u.P.a(a)
t=$.a
s=t?"\u0986\u09b2\u09be\u09a6\u09be \u09b0\u09be\u0996\u09be":"Keep apart"
t=t?"\u0995\u09c7\u09a8?":"Why?"
r=A.aR("isolate",A.c(["new","sick","suspect"],u.s))
q=$.a
p=q?"\u0995\u09be\u0995\u09c7":"Whom"
o=q?"\u0995\u09a4 \u09a4\u09be\u09b0\u09bf\u0996 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Until which day"
n=q?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09af\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09b2\u09c7\u09a8":"As long as the vet says"
m=q?"\u0995\u09be\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8\u09cb \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Who was told"
q=q?"\u09b8\u09a8\u09cd\u09a6\u09c7\u09b9 \u09b9\u09b2\u09c7 \u0989\u09aa\u099c\u09c7\u09b2\u09be \u09aa\u09cd\u09b0\u09be\u09a3\u09bf\u09b8\u09ae\u09cd\u09aa\u09a6 \u0985\u09ab\u09bf\u09b8\u09c7 \u099c\u09be\u09a8\u09be\u09a8":"When in doubt tell the livestock office"
return new A.N("isolate.save","look","ui/lock-key",s,l,A.c([new A.k("why",t,"pick",!0,"",0,0,l,l,r,l,B.c,l),new A.k("about",p,"about",!0,"",0,0,l,l,B.d,l,B.c,l),new A.k("until",o,"ahead",!1,"",0,0,l,n,B.d,l,B.c,l),new A.k("told",m,"text",!1,"",0,0,l,q,B.d,l,B.c,l),A.aQ(1)],u.M),!0,!0)},
$S:0}
A.h2.prototype={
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
return new A.N("power.save","daily",l,s,k,A.c([new A.k(j,r,i,!0,q,0,1,"ui/clock-counter-clockwise",k,B.d,k,B.c,k),new A.k("generator_min",p,i,!1,o,0,0,l,k,B.d,k,B.c,k),new A.k("diesel_ml",n,i,!1,m,3,0,"ui/drop",k,B.d,k,B.c,k),new A.k("unit_id",t,"unit",!1,"",0,0,k,k,B.d,k,B.c,k),A.aQ(1)],u.M),!0,!0)},
$S:0}
A.hd.prototype={
$1(a){var t,s,r,q,p,o,n=null,m="number"
u.P.a(a)
t=$.a
s=t?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u09ac\u09be\u09a4\u09be\u09b8":"Air of the shed"
r=t?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1":"Which shed"
q=t?"\u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be":"Temperature"
p=t?"\u0986\u09b0\u09cd\u09a6\u09cd\u09b0\u09a4\u09be":"Humidity"
o=t?"\u0985\u09cd\u09af\u09be\u09ae\u09cb\u09a8\u09bf\u09af\u09bc\u09be":"Ammonia"
t=t?"\u09ae\u09be\u09aa\u09be\u09b0 \u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09a5\u09be\u0995\u09b2\u09c7":"When you have a meter"
return new A.N("air.save","daily","ui/wind",s,n,A.c([new A.k("unit_id",r,"unit",!0,"",0,0,n,n,B.d,n,B.c,n),new A.k("temp_c10",q,m,!1,"\xb0C",1,0,"ui/thermometer-simple",n,B.d,n,B.c,n),new A.k("humid",p,m,!1,"%",0,0,"ui/drop",n,B.d,n,B.c,n),new A.k("ammonia_x10",o,m,!1,"ppm",1,0,"ui/wind",t,B.d,n,B.c,n)],u.M),!0,!0)},
$S:0}
A.ho.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null,i="what"
u.P.a(a)
t=$.a
s=t?"\u0997\u09cb\u09ac\u09b0, \u09b2\u09bf\u099f\u09be\u09b0 \u0993 \u09ae\u09c3\u09a4\u09a6\u09c7\u09b9":"Dung, litter and the dead"
t=t?"\u0995\u09c0?":"What?"
r=u.s
q=A.aR("waste",A.c(["dung","litter","dead"],r))
p=$.a?"\u0995\u09c0 \u0995\u09b0\u09be \u09b9\u09b2\u09cb?":"What was done with it?"
r=A.aR("way",A.c(["buried","burnt","compost","biogas","field","sold","given"],r))
o=$.a
n=o?"\u0993\u099c\u09a8":"Weight"
m=o?"\u0995\u09c7\u099c\u09bf":"kg"
l=o?"\u0995\u09a4\u099f\u09bf":"How many"
k=o?"\u099f\u09bf":""
o=o?"\u0995\u09cb\u09a8 \u09b6\u09c7\u09a1\u09c7\u09b0":"From which shed"
o=A.c([new A.k(i,t,"pick",!0,"",0,0,j,j,q,j,B.c,j),new A.k("way",p,"pick",!0,"",0,0,j,j,r,j,B.c,j),new A.k("g",n,"number",!1,m,3,0,"farm/weigh",j,B.d,j,B.c,new A.w(i,["dung","litter"])),new A.k("count",l,"number",!1,k,0,0,"farm/heap",j,B.d,j,B.c,new A.w(i,["dead"])),new A.k("unit_id",o,"unit",!1,"",0,0,j,j,B.d,j,B.c,j),A.aQ(1)],u.M)
return new A.N("waste.save","daily","ui/recycle",s,$.a?'\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u0995\u09b0\u09b2\u09c7 \u099f\u09be\u0995\u09be\u099f\u09be "\u0985\u09a8\u09cd\u09af \u09ac\u09bf\u0995\u09cd\u09b0\u09bf"-\u09a4\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964':"Money for it is written under other sales.",o,!0,!0)},
$S:0}
A.hp.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k=null
u.P.a(a)
t=$.a
s=t?"\u0985\u09b8\u09c1\u09b8\u09cd\u09a5 \u09ae\u09a8\u09c7 \u09b9\u099a\u09cd\u099b\u09c7":"Something looks ill"
r=t?"\u0995\u09be\u09b0":"Who"
t=t?"\u0995\u09c0 \u09a6\u09c7\u0996\u099b\u09c7\u09a8?":"What do you see?"
q=A.c([],u.h)
p=A.c([],u.s)
if(A.nM(a,B.B))B.b.D(p,B.de)
if(A.nM(a,B.t))B.b.D(p,B.dk)
o=p.length
n=0
for(;n<p.length;p.length===o||(0,A.F)(p),++n){m=p[n]
l=A.hC(m)
q.push(new A.b2(A.qH(m),m,l))}p=$.a
o=p?"\u0995\u09ac\u09c7 \u09a5\u09c7\u0995\u09c7":"Since when"
l=p?"\u0995\u09a4\u099f\u09bf\u09b0":"How many"
p=p?"\u099f\u09bf":""
p=A.c([new A.k("about",r,"about",!0,"",0,0,k,k,B.d,k,B.c,k),new A.k("signs",t,"many",!0,"",0,0,k,k,q,k,B.c,k),new A.k("since",o,"day",!1,"",0,0,k,k,B.d,k,B.c,k),new A.k("count",l,"number",!1,p,0,0,"farm/heap",k,B.d,k,B.c,k),A.aQ(3)],u.M)
return new A.N("sick.save","daily","ui/stethoscope",s,$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09b0\u09cb\u0997\u09c7\u09b0 \u09a8\u09be\u09ae \u09ac\u09be \u0993\u09b7\u09c1\u09a7 \u09ac\u09b2\u09c7 \u09a8\u09be\u0964 \u098f\u0987 \u09b2\u09c7\u0996\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u09aa\u09be\u09a0\u09be\u09a4\u09c7 \u09aa\u09be\u09b0\u09ac\u09c7\u09a8\u0964":"The app names no disease and no medicine. You can send this to your vet.",p,!0,!0)},
$S:0}
A.hq.prototype={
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
return new A.N("inquiry.save","look","farm/vial",s,g,A.c([new A.k("about",r,"about",!0,"",0,0,g,g,B.d,g,B.c,g),new A.k("seen",q,"long",!0,"",0,0,g,g,B.d,g,B.c,g),new A.k("count",p,"number",!1,o,0,0,"farm/heap",g,B.d,g,B.c,g),new A.k("sample",n,"text",!1,"",0,0,g,m,B.d,g,B.c,g),new A.k("lab",l,"text",!1,"",0,0,g,k,B.d,g,B.c,g),new A.k("sent_on",j,"day",!1,"",0,0,g,g,B.d,g,B.c,g),new A.k("result",i,"long",!1,"",0,0,g,h,B.d,g,B.c,g),new A.k("result_on",t,"day",!1,"",0,0,g,g,B.d,g,B.c,new A.w("result",[]))],u.M),!0,!0)},
$S:0}
A.hr.prototype={
$1(a){var t,s,r,q,p,o,n=null
u.P.a(a)
t=$.a
s=t?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6":"Advice of the vet"
r=t?"\u0995\u09c0 \u0995\u09b0\u09a4\u09c7 \u09b9\u09ac\u09c7":"What to do"
q=t?"\u0995\u09c7 \u09ac\u09b2\u09c7\u099b\u09c7\u09a8":"Who said it"
p=t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
o=t?"\u0995\u09be\u09b0 \u099c\u09a8\u09cd\u09af":"For whom"
t=t?"\u0995\u09a4 \u09a4\u09be\u09b0\u09bf\u0996 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Until which day"
return new A.N("advice.save","treat","ui/stethoscope",s,n,A.c([new A.k("text",r,"long",!0,"",0,0,n,n,B.d,n,B.c,n),new A.k("by",q,"text",!1,"",0,0,n,p,B.d,n,B.c,n),new A.k("about",o,"about",!1,"",0,0,n,n,B.d,n,B.c,n),new A.k("until",t,"ahead",!1,"",0,0,n,n,B.d,n,B.c,n)],u.M),!0,!0)},
$S:0}
A.hs.prototype={
$1(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="medicine",a4="text",a5="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",a6="Optional",a7="number",a8="days",a9="ui/lock-key",b0="item_id"
u.P.a(b1)
t=$.a
s=t?"\u0993\u09b7\u09c1\u09a7 \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Medicine given"
r=t?"\u0995\u09be\u0995\u09c7":"To whom"
q=t?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09a8\u09be\u09ae":"Name of the medicine"
p=t?"\u0995\u09c7\u09a8":"Why"
o=t?a5:a6
n=t?"\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u09af\u09c7\u09ad\u09be\u09ac\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b2\u09bf\u0996\u09c7\u099b\u09c7\u09a8":"Dose, as the vet wrote it"
m=t?a5:a6
l=t?"\u0995\u09be\u09b0 \u09aa\u09b0\u09be\u09ae\u09b0\u09cd\u09b6\u09c7":"Advised by"
k=t?a5:a6
j=t?"\u0985\u09cd\u09af\u09be\u09a8\u09cd\u099f\u09bf\u09ac\u09be\u09af\u09bc\u09cb\u099f\u09bf\u0995?":"Is it an antibiotic?"
i=t?"\u09b6\u09c1\u09b0\u09c1\u09b0 \u09a6\u09bf\u09a8":"First day"
h=t?"\u09b6\u09c7\u09b7 \u09a1\u09cb\u099c\u09c7\u09b0 \u09a6\u09bf\u09a8":"Day of the last dose"
g=t?"\u09ae\u09be\u0982\u09b8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No meat for"
f=t?"\u09a6\u09bf\u09a8":a8
e=t?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No milk for"
d=t?"\u09a6\u09bf\u09a8":a8
c=t?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7":"No eggs for"
b=t?"\u09a6\u09bf\u09a8":a8
a=t?"\u098f\u0987 \u09a6\u09bf\u09a8\u0997\u09c1\u09b2\u09cb \u0995\u09cb\u09a5\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Where these days are written"
a0=t?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09b2\u09c7\u09ac\u09c7\u09b2 \u09ac\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae":"The label, or the name of the vet"
a1=t?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09ae\u099c\u09c1\u09a6 \u09a5\u09c7\u0995\u09c7":"From your own store"
t=t?"\u0995\u09a4\u099f\u09c1\u0995\u09c1 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"How much was used"
t=A.c([new A.k("about",r,"about",!0,"",0,0,a2,a2,B.d,a2,B.c,a2),new A.k(a3,q,a4,!0,"",0,0,a2,a2,B.d,a2,B.c,a2),new A.k("reason",p,a4,!1,"",0,0,a2,o,B.d,a2,B.c,a2),new A.k("dose",n,a4,!1,"",0,0,a2,m,B.d,a2,B.c,a2),new A.k("advised_by",l,a4,!1,"",0,0,a2,k,B.d,a2,B.c,a2),new A.k("antibiotic",j,"yes",!1,"",0,0,a2,a2,B.d,a2,B.c,a2),new A.k("starts_on",i,"any",!0,"",0,0,a2,a2,B.d,a2,B.c,a2),new A.k("last_dose_on",h,"any",!0,"",0,0,a2,a2,B.d,a2,B.c,a2),new A.k("meat_days",g,a7,!1,f,0,0,a9,a2,B.d,a2,B.c,a2),new A.k("milk_days",e,a7,!1,d,0,0,a9,a2,B.d,a2,B.c,a2),new A.k("egg_days",c,a7,!1,b,0,0,a9,a2,B.d,a2,B.c,a2),new A.k("period_source",a,a4,!1,"",0,0,a2,a0,B.d,a2,B.c,a2),new A.k(b0,a1,"item",!1,"",0,0,a2,a2,B.d,a3,B.c,a2),new A.k("used",t,"qty",!0,"",0,1,a2,a2,B.d,b0,B.c,new A.w(b0,[]))],u.M)
return new A.N("treatment.save","treat","farm/syringe",s,$.a?"\u09b6\u09c7\u09b7 \u09a1\u09cb\u099c\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u09b2\u09c7\u09ac\u09c7\u09b2\u09c7 \u09a5\u09be\u0995\u09c7\u0964 \u099c\u09be\u09a8\u09be \u09a8\u09be \u09a5\u09be\u0995\u09b2\u09c7 \u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09c1\u09a8: \u09a4\u0996\u09a8 \u099c\u09be\u09a8\u09be \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7 \u09a5\u09be\u0995\u09ac\u09c7\u0964":"The label says for how many days nothing is sold. Leave it empty if you do not know: then sale is held until you do.",t,!0,!1)},
$S:0}
A.ht.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0986\u09b0\u09c7\u0995 \u09a1\u09cb\u099c \u09ae\u099c\u09c1\u09a6 \u09a5\u09c7\u0995\u09c7":"One more dose from the store"
r=t?"\u0995\u09cb\u09a8 \u0993\u09b7\u09c1\u09a7":"Which medicine"
t=t?"\u0995\u09a4\u099f\u09c1\u0995\u09c1":"How much"
return new A.N("treatment.use","treat","farm/syringe",s,q,A.c([new A.k("item_id",r,"item",!0,"",0,0,q,q,B.d,"medicine",B.c,q),new A.k("used",t,"qty",!0,"",0,1,q,q,B.d,"item_id",B.c,q)],u.M),!1,!0)},
$S:0}
A.fT.prototype={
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
return new A.N("vaccine.save","vaccine.plan","farm/vial",s,i,A.c([new A.k("about",r,"about",!0,"",0,0,i,i,B.d,i,B.c,i),new A.k("name",q,h,!0,"",0,0,i,i,B.d,i,B.c,i),new A.k("due_on",p,"ahead",!0,"",0,0,i,i,B.d,i,B.c,i),new A.k("way",o,h,!1,"",0,0,i,n,B.d,i,B.c,i),new A.k("source",m,h,!0,"",0,0,i,l,B.d,i,B.c,i),new A.k("repeat_days",k,"number",!1,j,0,0,"ui/arrows-clockwise",t,B.d,i,B.c,i)],u.M),!0,!1)},
$S:0}
A.fU.prototype={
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
return new A.N("vaccine.give","daily",f,s,e,A.c([new A.k("count",r,d,!1,q,0,0,"farm/chick",e,B.d,e,B.c,e),new A.k("item_id",p,"item",!1,"",0,0,e,e,B.d,"vaccine",B.c,e),new A.k("vials",o,d,!1,n,0,0,f,e,B.d,e,B.c,e),new A.k("cost_p",m,d,!1,l,2,0,"ui/coins",e,B.d,e,B.c,new A.w("item_id",[null])),new A.k("lot_no",k,"text",!1,"",0,0,e,j,B.d,e,B.c,e),new A.k("expires_on",i,"any",!1,"",0,0,e,e,B.d,e,B.c,e),new A.k("cold",h,"yes",!1,"",0,0,e,e,B.d,e,B.c,e),new A.k("given_by",g,"text",!1,"",0,0,e,t,B.d,e,B.c,e)],u.M),!1,!0)},
$S:0}
A.fV.prototype={
$1(a){var t,s,r=null
u.P.a(a)
t=$.a
s=t?"\u098f\u0987 \u099f\u09bf\u0995\u09be \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09ac\u09c7 \u09a8\u09be":"This one is left out"
return new A.N("vaccine.skip","vaccine.plan","ui/x",s,r,A.c([new A.k("reason",t?"\u0995\u09c7\u09a8":"Why","text",!0,"",0,3,r,r,B.d,r,B.c,r)],u.M),!1,!0)},
$S:0}
A.fW.prototype={
$1(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="what",c="text",b="\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7",a="Optional",a0="ui/lock-key"
u.P.a(a1)
t=$.a
s=t?"\u0995\u09c3\u09ae\u09bf\u09a8\u09be\u09b6\u0995 \u0993 \u0996\u09c1\u09b0 \u0995\u09be\u099f\u09be":"Worms and hooves"
t=t?"\u0995\u09c0?":"What?"
r=A.aR("care",A.c(["worms","hooves","other"],u.s))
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
return new A.N("herd.care","look","farm/cow",s,e,A.c([new A.k(d,t,"pick",!0,"",0,0,e,e,r,e,B.c,e),new A.k("animals",p,"animals",!0,"",0,0,e,e,B.d,e,B.c,e),new A.k("medicine",o,c,!0,"",0,0,e,e,B.d,e,B.c,new A.w(d,["worms"])),new A.k("dose",n,c,!1,"",0,0,e,m,B.d,e,B.c,new A.w(d,["worms"])),new A.k("advised_by",l,c,!1,"",0,0,e,k,B.d,e,B.c,new A.w(d,["worms"])),new A.k("meat_days",j,"number",!1,i,0,0,a0,e,B.d,e,B.c,new A.w(d,["worms"])),new A.k("milk_days",h,"number",!1,g,0,0,a0,e,B.d,e,B.c,new A.w(d,["worms"])),new A.k("period_source",f,c,!1,"",0,0,e,q,B.d,e,B.c,new A.w(d,["worms"])),A.aQ(1)],u.M),!1,!0)},
$S:0}
A.fX.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="kind"
u.P.a(a)
t=$.a
s=t?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"A thing in the store"
t=t?"\u0995\u09c0?":"What is it?"
r=A.aR("item",B.ez)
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
return new A.N("item.save","buy","farm/feed-sack",s,h,A.c([new A.k(g,t,"pick",!0,"",0,0,h,h,r,h,B.c,h),new A.k("name",p,"text",!0,"",0,0,h,h,B.d,h,B.c,h),new A.k("maker",o,"text",!1,"",0,0,h,n,B.d,h,B.c,h),new A.k("pack",m,"number",!1,l,3,0,"farm/weigh",h,B.d,h,B.c,new A.w(g,["feed"])),new A.k("pack",k,"number",!1,j,0,0,"farm/vial",h,B.d,h,B.c,new A.w(g,["vaccine"])),new A.k("low_qty",i,"qty",!1,"",0,0,"ui/bell",h,B.d,g,B.c,h),new A.k("cold",q,"yes",!1,"",0,0,h,h,B.d,h,B.c,new A.w(g,["medicine","vaccine"]))],u.M),!0,!1)},
$S:0}
A.fY.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null
u.P.a(a)
t=$.a
s=t?"\u0995\u09c7\u09a8\u09be":"Bought"
r=t?"\u0995\u09c0 \u0995\u09bf\u09a8\u09b2\u09c7\u09a8":"What you bought"
q=t?"\u0995\u09a4\u099f\u09c1\u0995\u09c1":"How much"
p=A.an("cost_p",t?"\u09ae\u09cb\u099f \u09a6\u09be\u09ae":"Price of all",j,!0)
o=t?"\u09a8\u0997\u09a6\u09c7 \u0995\u09bf\u09a8\u09b2\u09c7 \u09ae\u09cb\u099f \u0995\u09a4 \u09b9\u09a4\u09cb":"What all of it costs in cash"
o=A.an("cash_p",o,t?"\u09ac\u09be\u0995\u09bf\u09a4\u09c7 \u0995\u09c7\u09a8\u09be\u09b0 \u0986\u09b8\u09b2 \u09a6\u09be\u09ae \u09ac\u09c7\u09b0 \u09b9\u09ac\u09c7":"Shows what buying on credit really costs",!1)
n=t?"\u0995\u09a4 \u09a6\u09bf\u09a8\u09c7 \u09b6\u09cb\u09a7":"To be paid within"
m=t?"\u09a6\u09bf\u09a8":"days"
l=t?"\u09ae\u09c7\u09af\u09bc\u09be\u09a6":"Good until"
k=t?"\u09ac\u09cd\u09af\u09be\u099a \u09a8\u09ae\u09cd\u09ac\u09b0":"Lot number"
t=t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
return new A.N("stock.buy","buy","ui/truck",s,j,A.c([new A.k("item_id",r,"item",!0,"",0,0,j,j,B.d,j,B.c,j),new A.k("qty",q,"qty",!0,"",0,1,j,j,B.d,"item_id",B.c,j),p,new A.k("pay","","pay",!1,"",0,0,j,j,B.d,"cost_p",B.c,j),o,new A.k("credit_days",n,"number",!1,m,0,0,"ui/calendar-blank",j,B.d,j,B.c,new A.w("cash_p",[])),new A.k("expires_on",l,"ahead",!1,"",0,0,j,j,B.d,j,B.c,j),new A.k("lot_no",k,"text",!1,"",0,0,j,t,B.d,j,B.c,j)],u.M),!1,!0)},
$S:0}
A.fZ.prototype={
$1(a){var t,s,r,q,p=null
u.P.a(a)
t=$.a
s=t?"\u09ae\u099c\u09c1\u09a6 \u0997\u09c1\u09a8\u09c7 \u09a6\u09c7\u0996\u09be":"Count the store"
r=t?"\u0995\u09cb\u09a8 \u099c\u09bf\u09a8\u09bf\u09b8":"Which thing"
q=t?"\u09b8\u09a4\u09cd\u09af\u09bf \u0995\u09a4 \u0986\u099b\u09c7":"What is really there"
t=t?"\u09a8\u09be \u09ae\u09bf\u09b2\u09b2\u09c7 \u0995\u09c7\u09a8?":"If it differs, why?"
return new A.N("stock.count","buy","ui/scales",s,p,A.c([new A.k("item_id",r,"item",!0,"",0,0,p,p,B.d,p,B.c,p),new A.k("counted",q,"qty",!0,"",0,0,p,p,B.d,"item_id",B.c,p),new A.k("why",t,"pick",!1,"",0,0,p,p,A.aR("why",A.c(["wet","rats","torn","expired","wrong","unknown"],u.s)),p,B.c,p),A.aQ(1)],u.M),!1,!0)},
$S:0}
A.h_.prototype={
$1(a){var t,s,r,q,p=null
u.P.a(a)
t=$.a
s=t?"\u09ae\u09bf\u09b6\u09cd\u09b0\u09a3\u09c7\u09b0 \u09b0\u09c7\u09b8\u09bf\u09aa\u09bf":"Recipe of a mix"
r=t?"\u09a8\u09be\u09ae":"Name"
q=t?"\u0995\u09cb\u09a8 \u0996\u09be\u09a6\u09cd\u09af \u09a4\u09c8\u09b0\u09bf \u09b9\u09af\u09bc":"Which feed it makes"
t=t?"\u0989\u09aa\u0995\u09b0\u09a3":"Ingredients"
return new A.N("recipe.save","buy","ui/list-checks",s,p,A.c([new A.k("name",r,"text",!0,"",0,0,p,p,B.d,p,B.c,p),new A.k("item_id",q,"item",!0,"",0,0,p,p,B.d,"feed",B.c,p),new A.k("lines",t,"lines",!0,"",0,0,p,p,B.d,p,A.nO(),p)],u.M),!0,!1)},
$S:0}
A.h0.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u0996\u09be\u09a6\u09cd\u09af \u09ae\u09c7\u09b6\u09be\u09a8\u09cb":"Mix feed"
r=t?"\u0995\u09cb\u09a8 \u0996\u09be\u09a6\u09cd\u09af \u09a4\u09c8\u09b0\u09bf \u09b9\u09b2\u09cb":"Which feed was made"
q=t?"\u0995\u09c0 \u0995\u09c0 \u0997\u09c7\u09b2":"What went in"
p=A.nO()
o=t?"\u09a4\u09c8\u09b0\u09bf \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"What came out"
n=t?"\u0995\u09c7\u099c\u09bf":"kg"
return new A.N("feed.mix","buy","farm/feed-sack",s,m,A.c([new A.k("item_id",r,"item",!0,"",0,0,m,m,B.d,"feed",B.c,m),new A.k("lines",q,"lines",!0,"",0,0,m,m,B.d,m,p,m),new A.k("made_g",o,"number",!0,n,3,1,"farm/weigh",m,B.d,m,B.c,m),A.an("extra_p",t?"\u09ae\u09c7\u09b6\u09be\u09a8\u09cb\u09b0 \u09ae\u099c\u09c1\u09b0\u09bf":"Paid for the mixing",m,!1),A.bE()],u.M),!1,!0)},
$S:0}
A.h1.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u0989\u09aa\u0995\u09b0\u09a3\u09c7\u09b0 \u09aa\u09c1\u09b7\u09cd\u099f\u09bf\u09ae\u09be\u09a8":"What an ingredient holds"
r=A.c([new A.k("item_id",t?"\u0995\u09cb\u09a8 \u0989\u09aa\u0995\u09b0\u09a3":"Which ingredient","item",!0,"",0,0,m,m,B.d,"feed",B.c,m)],u.M)
for(q=0;q<8;++q){p=B.n[q]
t=A.hB(p)
o=p==="energy"
n=o?"":"%"
o=o?0:2
r.push(new A.k("values."+p,t,"number",!1,n,o,0,"farm/vial",m,B.d,m,B.c,m))}t=$.a
o=t?"\u09ae\u09bf\u09b6\u09cd\u09b0\u09a3\u09c7 \u09b8\u09b0\u09cd\u09ac\u09cb\u099a\u09cd\u099a \u0995\u09a4 \u09ad\u09be\u0997":"At most of the mix"
r.push(new A.k("most_x10",o,"number",!1,"%",1,0,"ui/warning",t?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional",B.d,m,B.c,m))
t=$.a
o=t?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u09b2\u09c7\u0996\u09be":"Where it is written"
r.push(new A.k("source",o,"text",!0,"",0,0,m,t?"\u09af\u09c7\u09ae\u09a8: \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae, \u09b2\u09c7\u09ac\u09c7\u09b2":"Such as the vet, the label",B.d,m,B.c,m))
return new A.N("nutrient.save","buy","ui/chart-line-up",s,$.a?"\u0985\u09cd\u09af\u09be\u09aa \u09a8\u09bf\u099c\u09c7 \u09a5\u09c7\u0995\u09c7 \u0995\u09cb\u09a8\u09cb \u09ae\u09be\u09a8 \u099c\u09be\u09a8\u09c7 \u09a8\u09be\u0964 \u09aa\u09cd\u09af\u09be\u0995\u09c7\u099f, \u09b2\u09cd\u09af\u09be\u09ac \u09ac\u09be \u09ac\u09bf\u09b6\u09c7\u09b7\u099c\u09cd\u099e\u09c7\u09b0 \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09ae\u09be\u09a8 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"The app knows no values by itself. Write those of the bag, a laboratory or an expert.",r,!0,!1)},
$S:0}
A.h3.prototype={
$1(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c="text",b="number",a="\u0995\u09c7\u099c\u09bf",a0="kg"
u.P.a(a1)
t=$.a
s=t?"\u0997\u09b0\u09c1\u09b0 \u0996\u09be\u09a6\u09cd\u09af\u09a4\u09be\u09b2\u09bf\u0995\u09be":"Ration"
r=t?"\u09a8\u09be\u09ae":"Name"
t=t?"\u0995\u09be\u09a6\u09c7\u09b0 \u099c\u09a8\u09cd\u09af?":"For whom?"
q=A.aR("ration",A.c(["milking","dry","heifer","calf","fattening","bull"],u.s))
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
p=A.c([new A.k("name",n,c,!0,"",0,0,d,d,B.d,d,B.c,d),new A.k("item_id",m,"item",!1,"",0,0,d,d,B.d,"feed",B.c,d),new A.k("per_100kg_g",l,b,!1,k,3,0,"farm/weigh",d,B.d,d,B.c,d),new A.k("per_litre_g",j,b,!1,i,3,0,"farm/milk-can",d,B.d,d,B.c,d),new A.k("fixed_g",h,b,!1,g,3,0,"farm/feed-sack",d,B.d,d,B.c,d),new A.k("pregnant_g",f,b,!1,p,3,0,"farm/calf",d,B.d,d,B.c,d)],e)
n=$.a
m=n?"\u09b8\u0995\u09be\u09b2\u09c7 \u0995\u09a4 \u09ad\u09be\u0997":"Part in the morning"
l=n?"\u0995\u09c7 \u09a0\u09bf\u0995 \u0995\u09b0\u09c7 \u09a6\u09bf\u09af\u09bc\u09c7\u099b\u09c7\u09a8":"Who set it"
n=n?"\u09af\u09c7\u09ae\u09a8: \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u09c7\u09b0 \u09a8\u09be\u09ae, \u09b2\u09c7\u09ac\u09c7\u09b2":"Such as the vet, the label"
return new A.N("ration.save","buy","farm/hay",s,d,A.c([new A.k("name",r,c,!0,"",0,0,d,d,B.d,d,B.c,d),new A.k("for",t,"pick",!0,"",0,0,d,d,q,d,B.c,d),new A.k("lines",o,"lines",!0,"",0,0,d,d,B.d,d,p,d),new A.k("morning",m,b,!1,"%",0,0,"ui/sun",d,B.d,d,B.c,d),new A.k("source",l,c,!0,"",0,0,d,n,B.d,d,B.c,d)],e),!0,!1)},
$S:0}
A.h4.prototype={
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
return new A.N("plot.save","buy","farm/grass",s,k,A.c([new A.k("name",r,"text",!0,"",0,0,k,k,B.d,k,B.c,k),new A.k("crop",q,"text",!0,"",0,0,k,k,B.d,k,B.c,k),new A.k("area_x100",p,"number",!1,o,2,0,"ui/map-trifold",k,B.d,k,B.c,k),new A.k("item_id",n,"item",!1,"",0,0,k,k,B.d,"feed",B.c,k),new A.k("cut_days",m,"number",!1,l,0,0,"ui/arrows-clockwise",k,B.d,k,B.c,k),new A.k("until",t,"ahead",!1,"",0,0,k,k,B.d,k,B.c,k)],u.M),!0,!1)},
$S:0}
A.h5.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0998\u09be\u09b8 \u0995\u09be\u099f\u09be":"Grass cut"
r=t?"\u0995\u09a4 \u0998\u09be\u09b8 \u09b9\u09b2\u09cb":"How much it gave"
return new A.N("plot.cut","daily","farm/grass",s,q,A.c([new A.k("g",r,"number",!0,t?"\u0995\u09c7\u099c\u09bf":"kg",3,1,"farm/weigh",q,B.d,q,B.c,q)],u.M),!1,!0)},
$S:0}
A.h6.prototype={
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
return new A.N("silage.save","buy","farm/silage",s,m,A.c([new A.k("name",r,"text",!0,"",0,0,m,m,B.d,m,B.c,m),new A.k("g",q,"number",!0,p,3,1,"farm/weigh",m,B.d,m,B.c,m),new A.k("until",o,"any",!0,"",0,0,m,m,B.d,m,B.c,m),new A.k("opened_on",n,"day",!1,"",0,0,m,m,B.d,m,B.c,m),new A.k("item_id",t,"item",!1,"",0,0,m,m,B.d,"feed",B.c,m)],u.M),!0,!0)},
$S:0}
A.h7.prototype={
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
t=A.c([new A.k(k,p,"item",!0,"",0,0,l,l,B.d,l,B.c,l),new A.k("qty",o,"qty",!0,"",0,1,l,l,B.d,k,B.c,l),new A.k("got",n,"qty",!1,"",0,0,l,t,B.d,k,B.c,l)],m)
p=$.a?"\u0995\u09ac\u09c7 \u0986\u09b8\u09be\u09b0 \u0995\u09a5\u09be":"To come on"
return new A.N("order.save","buy","ui/truck",s,l,A.c([new A.k("party_id",r,"party",!1,"",0,0,l,l,B.d,"dealer",B.c,l),new A.k("lines",q,"lines",!0,"",0,0,l,l,B.d,l,t,l),new A.k("until",p,"ahead",!1,"",0,0,l,l,B.d,l,B.c,l),A.aQ(1)],m),!0,!0)},
$S:0}
A.h8.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=null,h="How much"
u.P.a(a)
t=$.a
s=t?"\u098b\u09a3 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"A loan"
r=t?"\u0995\u09c7 \u09a7\u09be\u09b0 \u09a6\u09bf\u09b2\u09c7\u09a8":"Who lent it"
q=A.an("amount_p",t?"\u0995\u09a4 \u099f\u09be\u0995\u09be":h,i,!0)
p=t?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0 \u098b\u09a3?":"From before the app?"
t=t?"\u09b9\u09cd\u09af\u09be\u0981 \u09b9\u09b2\u09c7 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u09ac\u09be\u09a1\u09bc\u09ac\u09c7 \u09a8\u09be":"Then no money comes in now"
o=A.bE()
n=A.bE()
m=$.a
l=m?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf":"Instalments"
k=m?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8":"Which day"
j=u.M
return new A.N("loan.save","see.money","ui/bank",s,i,A.c([new A.k("party_id",r,"party",!0,"",0,0,i,i,B.d,"lender",B.c,i),q,new A.k("before",p,"yes",!1,"",0,0,i,t,B.d,i,B.c,i),new A.k("account",o.b,"pick",!1,"",0,0,i,i,n.y,i,B.c,new A.w("before",[null,!1])),new A.k("dues",l,"lines",!1,"",0,0,i,i,B.d,i,A.c([new A.k("on",k,"any",!0,"",0,0,i,i,B.d,i,B.c,i),A.an("p",m?"\u0995\u09a4 \u099f\u09be\u0995\u09be":h,i,!0)],j),i),A.aQ(1)],j),!0,!0)},
$S:0}
A.h9.prototype={
$1(a){var t,s,r
u.P.a(a)
t=$.a
s=t?"\u0995\u09bf\u09b8\u09cd\u09a4\u09bf \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Pay an instalment"
r=A.an("amount_p",t?"\u09ae\u09cb\u099f \u09a6\u09bf\u09b2\u09c7\u09a8":"Paid altogether",null,!0)
return new A.N("loan.pay","see.money","ui/bank",s,null,A.c([r,A.an("interest_p",t?"\u098f\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09b8\u09c1\u09a6":"Interest in it",null,!1),A.bE()],u.M),!1,!0)},
$S:0}
A.ha.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=null
u.P.a(a)
t=$.a
s=t?"\u09af\u09a8\u09cd\u09a4\u09cd\u09b0 \u09ac\u09be \u09b6\u09c7\u09a1":"Machine or shed"
t=t?"\u0995\u09c0?":"What is it?"
r=A.aR("machine",A.c(["machine","building","vehicle","other"],u.s))
q=$.a
p=q?"\u09a8\u09be\u09ae":"Name"
o=A.an("price_p",q?"\u09a6\u09be\u09ae":"Price",j,!0)
n=q?"\u0995\u09a4 \u09ae\u09be\u09b8 \u099f\u09bf\u0995\u09ac\u09c7":"It lasts for"
m=q?"\u09ae\u09be\u09b8":"months"
l=A.an("end_p",q?"\u09b6\u09c7\u09b7\u09c7 \u0995\u09a4 \u09a6\u09be\u09ae\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7":"What it brings at the end",j,!1)
k=q?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7 \u0995\u09c7\u09a8\u09be?":"Bought before the app?"
q=q?"\u0995\u09cb\u09a5\u09be\u09af\u09bc \u0986\u099b\u09c7":"Where it stands"
q=A.c([new A.k("what",t,"pick",!0,"",0,0,j,j,r,j,B.c,j),new A.k("name",p,"text",!0,"",0,0,j,j,B.d,j,B.c,j),o,new A.k("months",n,"number",!0,m,0,1,"ui/calendar-blank",j,B.d,j,B.c,j),l,new A.k("before",k,"yes",!1,"",0,0,j,j,B.d,j,B.c,j),new A.k("pay","","pay",!1,"",0,0,j,j,B.d,"price_p",B.c,new A.w("before",[null,!1])),new A.k("unit_id",q,"unit",!1,"",0,0,j,j,B.d,j,B.c,j)],u.M)
return new A.N("machine.save","see.money","farm/fan",s,$.a?"\u09a6\u09be\u09ae\u099f\u09bf \u098f\u0995 \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09b9\u09ac\u09c7 \u09a8\u09be, \u09ae\u09be\u09b8\u09c7 \u09ae\u09be\u09b8\u09c7 \u09ad\u09be\u0997 \u09b9\u09af\u09bc\u09c7 \u0996\u09b0\u099a\u09c7 \u0986\u09b8\u09ac\u09c7\u0964":"Its price is no cost of one day. It is spread over the months.",q,!0,!0)},
$S:0}
A.hb.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0":"Partner"
r=t?"\u09a8\u09be\u09ae":"Name"
t=t?"\u09b2\u09be\u09ad\u09c7\u09b0 \u09ad\u09be\u0997":"Share of the profit"
return new A.N("partner.save","farm.manage","ui/handshake",s,q,A.c([new A.k("name",r,"text",!0,"",0,0,q,q,B.d,q,B.c,q),new A.k("share_x100",t,"number",!0,"%",2,0,"ui/chart-line-up",q,B.d,q,B.c,q)],u.M),!0,!1)},
$S:0}
A.hc.prototype={
$1(a){var t,s,r,q,p=null
u.P.a(a)
t=$.a
s=t?"\u0985\u0982\u09b6\u09c0\u09a6\u09be\u09b0\u09c7\u09b0 \u099f\u09be\u0995\u09be":"Money of the partner"
r=t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
q=A.cz("in",t?"\u09ae\u09c2\u09b2\u09a7\u09a8 \u09a6\u09bf\u09b2\u09c7\u09a8":"Put in",p)
q=A.c([q,A.cz("out",t?"\u09a4\u09c1\u09b2\u09b2\u09c7\u09a8":"Took out",p)],u.h)
return new A.N("partner.move","farm.manage","ui/handshake",s,p,A.c([new A.k("way",r,"pick",!0,"",0,0,p,p,q,p,B.c,p),A.an("amount_p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",p,!0),A.bE()],u.M),!1,!0)},
$S:0}
A.he.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a?"\u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7\u09c7 \u099f\u09be\u0995\u09be \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Count at the end of the day"
s=A.bE()
r=A.bE()
return new A.N("purse.count","see.money","ui/coins",t,q,A.c([new A.k("account",s.b,"pick",!0,"",0,0,q,q,r.y,q,B.c,q),A.an("counted_p",$.a?"\u09b8\u09a4\u09cd\u09af\u09bf \u0995\u09a4 \u0986\u099b\u09c7":"What is really there",q,!0),A.aQ(1)],u.M),!1,!0)},
$S:0}
A.hf.prototype={
$1(a){var t,s,r,q,p,o=null,n="amount_p"
u.P.a(a)
t=$.a
s=t?"\u0985\u09a8\u09cd\u09af \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Other sale"
t=t?"\u0995\u09c0 \u09ac\u09c7\u099a\u09b2\u09c7\u09a8?":"What did you sell?"
r=A.aR("sale",A.c(["dung","litter","bags","grass","other"],u.s))
q=$.a
p=A.an(n,q?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"For how much",o,!0)
q=q?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"Of which batch"
return new A.N("other.sell","sell","ui/hand-coins",s,o,A.c([new A.k("what",t,"pick",!0,"",0,0,o,o,r,o,B.c,o),p,new A.k("pay","","pay",!1,"",0,0,o,o,B.d,n,B.c,o),new A.k("batch_id",q,"batch",!1,"",0,0,o,o,B.d,o,B.c,o),A.aQ(1)],u.M),!1,!0)},
$S:0}
A.hg.prototype={
$1(a){var t,s,r,q,p,o=null
u.P.a(a)
t=$.a
s=t?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Money of a debt"
r=t?"\u0995\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7":"With whom"
q=t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u0995\u09c7?":"Which way?"
p=A.cz("receive",t?"\u099f\u09be\u0995\u09be \u09aa\u09c7\u09b2\u09be\u09ae":"Got money",o)
p=A.c([p,A.cz("give",t?"\u099f\u09be\u0995\u09be \u09a6\u09bf\u09b2\u09be\u09ae":"Gave money",o)],u.h)
return new A.N("debt.pay","expense","ui/coins",s,o,A.c([new A.k("party_id",r,"party",!0,"",0,0,o,o,B.d,o,B.c,o),new A.k("way",q,"pick",!0,"",0,0,o,o,p,o,B.c,o),A.an("amount_p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",o,!0),A.bE()],u.M),!1,!0)},
$S:0}
A.hh.prototype={
$1(a){var t,s,r,q=null
u.P.a(a)
t=$.a
s=t?"\u09aa\u09be\u0993\u09a8\u09be \u09a6\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u09a8\u09be \u0995\u09be\u099f\u09be":"Set one debt against the other"
r=t?"\u0995\u09be\u09b0 \u09b8\u0999\u09cd\u0997\u09c7":"With whom"
r=A.c([new A.k("party_id",r,"party",!0,"",0,0,q,q,B.d,q,B.c,q),A.an("amount_p",t?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",q,!0)],u.M)
return new A.N("debt.offset","expense","ui/arrows-clockwise",s,$.a?"\u09a1\u09bf\u09b2\u09be\u09b0 \u09ae\u09c1\u09b0\u0997\u09bf \u09a8\u09bf\u09b2\u09c7 \u09a4\u09be\u09b0 \u09a6\u09be\u09ae \u09a6\u09bf\u09af\u09bc\u09c7 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09ac\u09be\u0995\u09bf \u09b6\u09cb\u09a7 \u09b9\u09af\u09bc\u0964 \u09b9\u09be\u09a4\u09c7 \u099f\u09be\u0995\u09be \u0986\u09b8\u09c7 \u09a8\u09be\u0964":"When the dealer takes birds, their price pays for the feed. No money changes hands.",r,!1,!0)},
$S:0}
A.hi.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b0\u09cb\u099c\u0995\u09be\u09b0 \u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"House with daily milk"
r=t?"\u0995\u09be\u09b0 \u09ac\u09be\u09a1\u09bc\u09bf":"Whose house"
q=t?"\u09b8\u0995\u09be\u09b2\u09c7":"In the morning"
p=t?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
o=t?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7":"In the evening"
n=t?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return new A.N("customer.save","sell","farm/milk-can",s,m,A.c([new A.k("party_id",r,"party",!0,"",0,0,m,m,B.d,"buyer",B.c,m),new A.k("am_ml",q,"number",!0,p,3,0,"ui/sun",m,B.d,m,B.c,m),new A.k("pm_ml",o,"number",!0,n,3,0,"ui/moon-stars",m,B.d,m,B.c,m),A.an("price_p",t?"\u09b2\u09bf\u099f\u09be\u09b0\u09c7\u09b0 \u09a6\u09be\u09ae":"Price of a litre",m,!0)],u.M),!0,!1)},
$S:0}
A.hj.prototype={
$1(a){var t,s,r,q,p,o=null
u.P.a(a)
t=$.a
s=t?"\u09aa\u09b0\u09bf\u09ac\u09be\u09b0\u09c7\u09b0 \u09b6\u09cd\u09b0\u09ae \u0993 \u09a8\u09bf\u099c\u09c7\u09b0 \u0996\u09be\u0993\u09af\u09bc\u09be":"Family work and own use"
t=t?"\u0995\u09c0?":"What?"
r=A.aR("own",A.c(["labour","eggs","milk","birds","other"],u.s))
q=$.a
p=A.an("amount_p",q?"\u09a6\u09be\u09ae \u0995\u09a4 \u09a7\u09b0\u09ac\u09c7\u09a8":"What it is worth",o,!0)
q=q?"\u0995\u09cb\u09a8 \u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0":"Of which batch"
q=A.c([new A.k("what",t,"pick",!0,"",0,0,o,o,r,o,B.c,o),p,new A.k("batch_id",q,"batch",!1,"",0,0,o,o,B.d,o,B.c,o),A.aQ(1)],u.M)
return new A.N("own.save","expense","ui/house-line",s,$.a?"\u098f\u09a4\u09c7 \u09b9\u09be\u09a4\u09c7\u09b0 \u099f\u09be\u0995\u09be \u0995\u09ae\u09c7 \u09a8\u09be\u0964 \u09b2\u09be\u09ad \u09a6\u09c1\u0987\u09ad\u09be\u09ac\u09c7 \u09a6\u09c7\u0996\u09be\u09ac\u09c7: \u098f\u099f\u09be \u09a7\u09b0\u09c7 \u0986\u09b0 \u09a8\u09be \u09a7\u09b0\u09c7\u0964":"No money moves. The profit is shown both with and without it.",q,!0,!0)},
$S:0}
A.hk.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09ae\u09c7\u09b2\u09be\u09a8\u09cb":"Compare with the dealer"
r=t?"\u0995\u09cb\u09a8 \u09a1\u09bf\u09b2\u09be\u09b0":"Which dealer"
q=t?"\u09a1\u09bf\u09b2\u09be\u09b0\u09c7\u09b0 \u0996\u09be\u09a4\u09be\u09b0 \u09b2\u09be\u0987\u09a8":"Lines of the dealer\u2019s book"
p=t?"\u09a4\u09be\u09b0\u09bf\u0996":"Day"
o=t?"\u0995\u09c0?":"What?"
n=A.cz("took",t?"\u09ae\u09be\u09b2 \u09a8\u09bf\u09b2\u09be\u09ae":"We took goods",m)
n=A.c([n,A.cz("paid",t?"\u099f\u09be\u0995\u09be \u09ac\u09be \u09ae\u09c1\u09b0\u0997\u09bf \u09a6\u09bf\u09b2\u09be\u09ae":"We paid, or gave birds",m)],u.h)
t=u.M
return new A.N("statement.save","see.debts","ui/receipt",s,m,A.c([new A.k("party_id",r,"party",!0,"",0,0,m,m,B.d,"dealer",B.c,m),new A.k("lines",q,"lines",!0,"",0,0,m,m,B.d,m,A.c([new A.k("on",p,"day",!0,"",0,0,m,m,B.d,m,B.c,m),new A.k("side",o,"pick",!0,"",0,0,m,m,n,m,B.c,m),A.an("p",$.a?"\u0995\u09a4 \u099f\u09be\u0995\u09be":"How much",m,!0)],t),m)],t),!0,!0)},
$S:0}
A.hl.prototype={
$1(a){var t,s,r,q,p,o,n,m=null
u.P.a(a)
t=$.a
s=t?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
t=t?"\u0995\u09c7?":"Who?"
r=A.aR("party",A.c(["dealer","hatchery","buyer","lender","company","technician","vet","centre","other"],u.s))
q=$.a
p=q?"\u09a8\u09be\u09ae":"Name"
o=q?"\u09ab\u09cb\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0":"Phone number"
n=q?"\u09a8\u09be \u09b2\u09bf\u0996\u09b2\u09c7\u0993 \u099a\u09b2\u09c7":"Optional"
return new A.N("party.save","buy","ui/handshake",s,m,A.c([new A.k("kind",t,"pick",!0,"",0,0,m,m,r,m,B.c,m),new A.k("name",p,"text",!0,"",0,0,m,m,B.d,m,B.c,m),new A.k("phone",o,"text",!1,"",0,0,m,n,B.d,m,B.c,m),A.an("credit_limit_p",q?"\u0995\u09a4 \u099f\u09be\u0995\u09be\u09b0 \u09ac\u09c7\u09b6\u09bf \u09ac\u09be\u0995\u09bf \u09a8\u09af\u09bc":"No more credit than",m,!1)],u.M),!0,!1)},
$S:0}
A.hm.prototype={
$1(a){var t,s,r,q="month.lock",p=null
u.P.a(a)
t=$.a
s=t?"\u09ae\u09be\u09b8 \u09b2\u0995":"Close the month"
r=A.c([new A.k("until",t?"\u0995\u09cb\u09a8 \u09a6\u09bf\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4":"Up to which day","day",!0,"",0,0,p,p,B.d,p,B.c,p)],u.M)
return new A.N(q,q,"ui/lock-key",s,$.a?"\u09b2\u0995\u09c7\u09b0 \u09aa\u09b0 \u0993\u0987 \u09a6\u09bf\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u0995\u09cb\u09a8\u09cb \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09ac\u09be \u09ac\u09a6\u09b2\u09be\u09a8\u09cb \u09af\u09be\u09ac\u09c7 \u09a8\u09be\u0964 \u09ae\u09be\u09b2\u09bf\u0995 \u0995\u09be\u09b0\u09a3 \u09b2\u09bf\u0996\u09c7 \u0996\u09c1\u09b2\u09a4\u09c7 \u09aa\u09be\u09b0\u09c7\u09a8\u0964":"After it nothing up to that day can be written or changed. The owner can open it again with a reason.",r,!1,!1)},
$S:0}
A.hn.prototype={
$1(a){var t,s,r=null
u.P.a(a)
t=$.a
s=t?"\u09b2\u0995 \u0996\u09cb\u09b2\u09be":"Open the books again"
return new A.N("month.open","farm.manage","ui/lock-key-open",s,r,A.c([new A.k("reason",t?"\u0995\u09c7\u09a8":"Why","text",!0,"",0,5,r,r,B.d,r,B.c,r)],u.M),!1,!1)},
$S:0}
A.fN.prototype={
$1(a){var t
if(this.a){t=A.eI(a,"\u09b6\u09c7\u09a1","\u0997\u09cb\u09af\u09bc\u09be\u09b2")
t=A.eI(t,"Shed","Barn")
t=A.eI(t,"shed","barn")}else t=a
return t},
$S:26}
A.hu.prototype={
$1(a){return this.a.h(0,A.f(a))!=null},
$S:7}
A.hv.prototype={
$1(a){return u.f4.a(a).a==="period_source"},
$S:27}
A.hw.prototype={
$1(a){return u.f4.a(a).a==="last_dose_on"},
$S:27}
A.hx.prototype={
$1(a){return this.a.h(0,A.f(a))==null},
$S:7}
A.hy.prototype={
$1(a){return this.a.h(0,"values."+A.f(a))==null},
$S:7}
A.hz.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.hA.prototype={
$0(){var t,s,r,q,p=this.a,o=A.r(p.h(0,"credit_days"))
if(o==null)o=0
t=A.nt(A.e(p.h(0,"cash_p")),A.e(p.h(0,"cost_p")),o)
p=t.a
if(p<=0)return new A.bW(!1,$.a?"\u09ac\u09be\u0995\u09bf\u09a4\u09c7 \u0995\u09bf\u09a8\u09c7 \u09ac\u09be\u09a1\u09bc\u09a4\u09bf \u09a6\u09be\u09ae \u09aa\u09a1\u09bc\u099b\u09c7 \u09a8\u09be\u0964":"Credit costs nothing more here.")
s=t.c
r=A.X(p,!0)
q=t.b
q.toString
r="\u09ac\u09be\u0995\u09bf\u09a4\u09c7 "+r+" \u09ac\u09c7\u09b6\u09bf \u09aa\u09a1\u09bc\u099b\u09c7 ("+A.d3(q,1)+"%)\u0964"
q="Credit costs "+A.X(p,!0)+" more ("+A.d3(q,1)+"%)."
p=A.c([$.a?r:q],u.s)
if(s!=null){r="\u09ac\u099b\u09b0\u09c7\u09b0 \u09b8\u09c1\u09a6 \u09a7\u09b0\u09b2\u09c7 "+A.y(A.A(s),null)+"%\u0964"
q="As a yearly interest that is "+A.j(s)+"%."
p.push($.a?r:q)}return new A.bW(!1,B.b.N(p," "))},
$S:91}
A.fP.prototype={
$1(a){var t=this.a.f
return t===0?A.y(A.A(a),null):A.d3(a,t)},
$S:92}
A.fO.prototype={
$1(a){return J.o(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.hD.prototype={
$1(a){return J.o(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.i1.prototype={
$1(a){u.P.a(a)
return a.h(0,"ended_on")==null&&B.P.v(0,a.h(0,"state"))},
$S:1}
A.hW.prototype={
$2(a,b){var t
A.e(a)
t=this.a.h(0,A.f(b))
t.toString
return a+t},
$S:24}
A.hI.prototype={
$0(){return A.c([],u.X)},
$S:28}
A.hJ.prototype={
$2(a,b){var t
A.e(a)
u.P.a(b)
if(this.a==="calf")t=0
else{t=A.mt(this.b,A.f(b.h(0,"id")))
if(t==null)t=0}return a+t},
$S:9}
A.hL.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.a.u(A.e(t.a(b).h(0,"lost")),A.e(a.h(0,"lost")))},
$S:5}
A.hZ.prototype={
$0(){var t=this.a.a
return A.t(["name",t==null?"?":t,"served",0,"took",0,"not",0],u.N,u.z)},
$S:15}
A.i_.prototype={
$2(a,b){var t=u.P
t.a(a)
return B.a.u(A.e(t.a(b).h(0,"served")),A.e(a.h(0,"served")))},
$S:5}
A.hF.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.f.b1("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:12}
A.hX.prototype={
$1(a){u.P.a(a)
return J.o(a.h(0,"animal_id"),this.a.h(0,"id"))&&J.o(a.h(0,"state"),"pregnant")&&a.h(0,"ended_on")==null},
$S:1}
A.hK.prototype={
$1(a){var t,s,r,q
u.P.a(a)
t=A.e(a.h(0,"g"))
s=this.a
r=A.e(s.h(0,"g"))
q=A.f(a.h(0,"on"))
return A.nu(B.a.t(A.x(A.f(s.h(0,"on"))+"T00:00:00Z").M(A.x(q+"T00:00:00Z")).a,864e8),t,r)},
$S:16}
A.hP.prototype={
$0(){return A.c([],u.X)},
$S:28}
A.hQ.prototype={
$2(a,b){var t,s="target_on",r=u.P
r.a(a)
r.a(b)
r=a.h(0,s)
r=A.j(r==null?"9":r)
t=b.h(0,s)
return B.f.u(r,A.j(t==null?"9":t))},
$S:5}
A.i6.prototype={
$1(a){return B.b.G(this.a,0,new A.i7(a),u.S)},
$S:10}
A.i7.prototype={
$2(a,b){var t
A.e(a)
t=A.r(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:9}
A.hY.prototype={
$2(a,b){var t,s="profit_p",r=u.P
r.a(a)
r.a(b)
r=A.r(a.h(0,s))
if(r==null)r=0
t=A.r(b.h(0,s))
return B.a.u(r,t==null?0:t)},
$S:5}
A.i3.prototype={
$0(){return A.P(u.N,u.P)},
$S:95}
A.i4.prototype={
$0(){return this.a},
$S:15}
A.i5.prototype={
$1(a){return J.o(u.P.a(a).h(0,"on"),this.a.a)},
$S:1}
A.hM.prototype={
$4(a,b,c,d){if(a!=null)B.b.q(this.a,A.t(["on",a,"icon",b,"title",c,"under",d],u.N,u.z))},
$3(a,b,c){return this.$4(a,b,c,null)},
$S:97}
A.hN.prototype={
$1(a){return J.o(u.P.a(a).h(0,"on"),this.a.h(0,"calved_on"))},
$S:1}
A.hO.prototype={
$2(a,b){var t,s=u.dU
s.a(a)
s.a(b)
t=B.f.u(A.f(b.b.h(0,"on")),A.f(a.b.h(0,"on")))
return t!==0?t:B.a.u(b.a,a.a)},
$S:99}
A.hT.prototype={
$1(a){return J.o(u.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:1}
A.hU.prototype={
$0(){var t,s=A.ai(this.a.h(0,"services")),r=this.b,q=s.$ti,p=q.i("D<i.E>"),o=A.a0(new A.D(s,q.i("z(i.E)").a(new A.hR(r)),p),p.i("p.E"))
s=new A.hV(o)
t=s.$1(B.Q)
return A.t(["id",r.h(0,"id"),"name",A.bu(r),"species",r.h(0,"species"),"lot",r.h(0,"lot"),"served",o.length,"took",t,"not",s.$1(B.hn)],u.N,u.z)},
$S:15}
A.hR.prototype={
$1(a){return J.o(u.P.a(a).h(0,"sire_id"),this.a.h(0,"id"))},
$S:1}
A.hV.prototype={
$1(a){var t=this.a,s=A.a1(t)
return new A.D(t,s.i("z(1)").a(new A.hS(u.cq.a(a))),s.i("D<1>")).gk(0)},
$S:48}
A.hS.prototype={
$1(a){return this.a.v(0,u.P.a(a).h(0,"state"))},
$S:1}
A.hG.prototype={
$1(a){var t
u.P.a(a)
t=this.a
if(t!=null)t=J.o(a.h(0,"id"),t)
else{t=this.b
t=A.b_(A.B(a.h(0,"chip")))===t||A.b_(A.B(a.h(0,"tag")))===t}return t},
$S:1}
A.id.prototype={
$1(a){var t=A.r(this.a.h(0,a))
return t==null?0:t},
$S:10}
A.i8.prototype={
$1(a){var t,s,r=this.a
if(r==null)r=0
else{t=J.L(u.j.a(this.b.h(0,"days")),u.P)
s=t.$ti
s=new A.D(t,s.i("z(i.E)").a(new A.i9(r)),s.i("D<i.E>")).G(0,0,new A.ia(a),u.S)
r=s}return r},
$S:10}
A.i9.prototype={
$1(a){return B.f.u(A.f(u.P.a(a).h(0,"on")),this.a)>0},
$S:1}
A.ia.prototype={
$2(a,b){var t
A.e(a)
t=A.r(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:9}
A.ic.prototype={
$3(a,b,c){return new A.cd(c,$.a?a:b)},
$S:49}
A.ib.prototype={
$1(a){return u.P.a(a).h(0,"weight_g")!=null},
$S:1}
A.iJ.prototype={
$1(a){return new A.cg([u.dy.a(a),B.p,B.p,0,this.a])},
$S:50}
A.iL.prototype={
$3(a,b,c){var t,s,r,q,p,o,n,m
u.dg.a(a)
t=u.g6
t.a(b)
t.a(c)
s=A.c([],u.fa)
t=this.a
r=new A.iP(s,t)
for(q=b.gP(),q=q.gn(q);q.j();){p={}
o=q.gm()
p.a=null
p.a=o.a
r.$2(new A.iM(p),-o.b)}for(q=c.gP(),q=q.gn(q);q.j();){p={}
o=q.gm()
p.a=null
p.a=o.a
r.$2(new A.iN(p),o.b)}for(q=t.length,n=0;n<t.length;t.length===q||(0,A.F)(t),++n){m=t[n]
p=m.a[2]
if(p!=null)r.$2(new A.iO(m),p/1000)}q=A.c([],u.n)
for(p=t.length,n=0;n<t.length;t.length===p||(0,A.F)(t),++n)q.push(1)
B.b.q(s,new A.aW(q,1,!0))
return A.rc(a,s)},
$S:51}
A.iP.prototype={
$2(a,b){var t,s,r,q
u.c1.a(a)
t=A.c([],u.n)
for(s=this.b,r=s.length,q=0;q<s.length;s.length===r||(0,A.F)(s),++q)t.push(a.$1(s[q]))
return B.b.q(this.a,new A.aW(t,b,!1))},
$S:52}
A.iM.prototype={
$1(a){var t=u.Z.a(a).a[0].h(0,this.a.a)
t.toString
return-t},
$S:21}
A.iN.prototype={
$1(a){var t=u.Z.a(a).a[0].h(0,this.a.a)
t.toString
return t},
$S:21}
A.iO.prototype={
$1(a){return u.Z.a(a)===this.a?1:0},
$S:21}
A.iB.prototype={
$2(a,b){A.f(a)
return A.e(b)===0},
$S:54}
A.iC.prototype={
$2(a,b){var t=u.l
t.a(a)
t.a(b)
return b.b>a.b?b:a},
$S:47}
A.iD.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.iK.prototype={
$1(a){var t,s,r,q,p,o
u.eC.a(a)
for(t=this.a,t=new A.a_(t,A.E(t).i("a_<1,2>")).gn(0),s=this.b,r=0;t.j();){q=t.d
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
$S:55}
A.iE.prototype={
$1(a){return this.a.I(u.Z.a(a).a[1])},
$S:56}
A.iF.prototype={
$1(a){return u.Z.a(a).a[0].gS().aq(0)},
$S:57}
A.iG.prototype={
$2(a,b){var t=u.cq
return t.a(a).bE(t.a(b))},
$S:58}
A.iH.prototype={
$1(a){return u.Z.a(a).a[3]},
$S:32}
A.iI.prototype={
$1(a){var t=u.Z.a(a).a[0].h(0,this.a)
t.toString
return t},
$S:32}
A.ix.prototype={
$2(a,b){var t
A.eE(a)
t=Math.abs(A.eE(b))
return t>a?t:a},
$S:33}
A.iA.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
u.dg.a(a)
for(t=d.c,s=d.b,r=d.a,q=d.d;;){p=s.length
o=a.length
n=t.length
m=-1
l=0
for(;;){if(!(l<b&&m<0))break
if(!(l<o))return A.h(a,l)
k=a[l]
for(j=0;j<r;++j){if(!(j<p))return A.h(s,j)
i=s[j]
if(!(i>=0&&i<o))return A.h(a,i)
i=a[i]
if(!(j<n))return A.h(t,j)
h=t[j]
if(!(l<h.length))return A.h(h,l)
k-=i*h[l]}if(k<-1e-9)m=l;++l}if(m<0)return!0
for(g=-1,j=0;j<r;++j){if(!(j<n))return A.h(t,j)
o=t[j]
i=o.length
if(!(m<i))return A.h(o,m)
h=o[m]
if(h<=1e-9)continue
if(!(q<i))return A.h(o,q)
f=o[q]/h
if(g<0)e=1/0
else{if(!(g<n))return A.h(t,g)
o=t[g]
i=o.length
if(!(q<i))return A.h(o,q)
h=o[q]
if(!(m<i))return A.h(o,m)
e=h/o[m]}if(!(f<e-1e-9)){o=!1
if(f<e+1e-9)if(g>=0){if(!(j<p))return A.h(s,j)
o=s[j]
if(!(g<p))return A.h(s,g)
o=o<s[g]}}else o=!0
if(o)g=j}if(g<0)return!1
A.ob(t,g,m)
B.b.l(s,g,m)}},
$S:61}
A.iz.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j=this
for(t=j.a,s=j.b,r=s.length,q=j.c+t,p=j.d,o=p.length,n=j.e,m=0,l=0;l<t;++l){if(!(l<r))return A.h(s,l)
if(s[l]>=q){if(!(l<o))return A.h(p,l)
k=p[l]
if(!(n<k.length))return A.h(k,n)
m+=k[n]}}return m},
$S:62}
A.iy.prototype={
$2(a,b){A.eE(a)
A.eE(b)
return b>a?b:a},
$S:33}
A.jG.prototype={
$1(a){return J.o(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.jH.prototype={
$2(a,b){return b==null?a:b+": "+a},
$S:63}
A.j4.prototype={
$2(a,b){var t=u.C,s=t.a(a).a
t=t.a(b).a
return B.f.u(s[0]+s[2]+s[1],t[0]+t[2]+t[1])},
$S:64}
A.m1.prototype={
$1(a){var t=A.r(this.a.h(0,a))
return t==null?0:t},
$S:10}
A.m0.prototype={
$1(a){return u.C.a(a).a[0]!==this.a.h(0,"today")},
$S:65}
A.fK.prototype={
$2(a,b){var t,s,r=u.g.a(this.a.h(0,a))
if(r==null)r=B.h
t=u.P
r=J.L(r,t)
s=r.$ti
t=A.aC(new A.D(r,s.i("z(i.E)").a(new A.fL(b)),s.i("D<i.E>")),t)
return A.B(t==null?null:J.H(t,"name"))},
$S:66}
A.fL.prototype={
$1(a){return J.o(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.fJ.prototype={
$1(a){var t=A.r(this.a.h(0,a))
return t==null?0:t},
$S:10}
A.fG.prototype={
$1(a){var t=u.hc
return new A.D(new A.br(u.eO.a(a),t),t.i("z(p.E)").a(new A.fH()),t.i("D<p.E>")).N(0,", ")},
$S:67}
A.fH.prototype={
$1(a){return A.f(a).length!==0},
$S:7}
A.fI.prototype={
$1(a){return A.ac(this.a.h(0,a))?A.X(this.b.$1(a),!0):null},
$S:25}
A.fE.prototype={
$2(a,b){return A.e(a)+A.e(u.f.a(b).h(0,"ml"))},
$S:68}
A.fF.prototype={
$0(){var t,s,r,q=this,p=q.a,o=A.dZ(p,$.bA().h(0,q.b).$1(p))
p=q.e
t=q.f
p=A.c([q.d,p.$2("parties",t.h(0,"party_id")),p.$2("items",t.h(0,"item_id"))],u.m)
for(s=0;s<6;++s)p.push(A.B(t.h(0,B.cw[s])))
r=q.r
p.push(r.$1("amount_p"))
p.push(r.$1("counted_p"))
if(typeof t.h(0,"until")=="string")p.push(A.Q(A.f(t.h(0,"until"))))
return new A.u(o.c,o.d,q.c.$1(p))},
$S:69}
A.jn.prototype={
$1(a){return J.o(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.jv.prototype={
$1(a){return A.rC(this.a,A.f(a))},
$S:7}
A.jm.prototype={
$1(a){return A.f(a).length!==0},
$S:7}
A.js.prototype={
$1(a){var t=A.r(this.a.h(0,a))
return A.X(t==null?0:t,!0)},
$S:26}
A.jr.prototype={
$3(a,b,c){return new A.bX([this.a,a,A.mH(u.eO.a(b)),c])},
$2(a,b){return this.$3(a,b,null)},
$S:70}
A.jq.prototype={
$0(){if(J.o(this.a.h(0,"open"),!0))var t=null
else t=$.a?"\u09b6\u09c7\u09b7":"Over"
return t},
$S:71}
A.jo.prototype={
$1(a){u.P.a(a)
return a.h(0,"got")!=null&&A.e(a.h(0,"got"))<A.e(a.h(0,"qty"))},
$S:1}
A.jk.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.f.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.ju.prototype={
$2(a,b){return A.e(a)+A.e(b)},
$S:4}
A.jp.prototype={
$1(a){var t,s,r,q="batch_id",p="animal_id"
u.P.a(a)
if(a.h(0,"medicine")!=null){t=a.h(0,q)
if(t==null)t=a.h(0,p)
s=this.a
r=s.h(0,q)
t=J.o(t,r==null?s.h(0,p):r)}else t=!1
return t},
$S:1}
A.jt.prototype={
$1(a){return this.a.h(0,A.f(a)+"_days")==null},
$S:7}
A.jB.prototype={
$2(a,b){var t=A.r(a==null?null:a.h(0,b))
return t==null?0:t},
$S:72}
A.jz.prototype={
$2(a,b){var t,s,r=this.a.h(0,a),q=A.r(r==null?null:r.h(0,b))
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
$S:73}
A.jA.prototype={
$1(a){var t,s,r
u.ck.a(a)
t=A.c([],u.k)
for(s=this.a+"T00:00:00Z",r=7;r>0;--r)t.push(a.$1(B.f.A(A.x(s).F(864e8*-r).E(),0,10)))
return t},
$S:74}
A.jw.prototype={
$1(a){return this.b.$2(a,this.a.a)},
$S:18}
A.jC.prototype={
$1(a){var t=this.a,s=t.h(0,a),r=A.r(s==null?null:s.h(0,"water_ml")),q=this.b.$2(t.h(0,a),"feed_g")
if(r!=null&&q>0){t=u.t
s=A.c([r,1000],t)
t=A.c([q],t)
t=A.C(A.m(s),A.m(t))}else t=null
return t},
$S:18}
A.jx.prototype={
$1(a){var t=this.a
return t.I(a)?this.b.$2(t.h(0,a),"dead"):null},
$S:18}
A.jy.prototype={
$2(a,b){return A.mY(a)+A.e(b)},
$S:76}
A.jf.prototype={
$1(a){var t=a.h(0,0)
t.toString
t=A.c_(t)
if(!(t>=0&&t<10))return A.h("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)
return"\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef"[t]},
$S:12}
A.jh.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.f.b1("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:12}
A.jg.prototype={
$1(a){return A.j(a.h(0,1))+","},
$S:12}
A.d2.prototype={
gbD(){var t=A.B(this.a.h(0,"feed_unit"))
return t==null?"bag":t},
gaZ(){var t=A.B(this.a.h(0,"egg_unit"))
return t==null?"piece":t},
bC(a,b){var t
switch(a){case"bag":if(b==null){t=A.r(this.a.h(0,"bag_kg"))
t=(t==null?50:t)*1000}else t=b
break
case"mon":t=A.r(this.a.h(0,"mon_g"))
if(t==null)t=4e4
break
default:t=1000
break}return t},
bB(a,b){var t=this.gbD(),s=u.t,r=A.c([a,10],s)
s=A.c([this.bC(t,b)],s)
return A.es(A.C(A.m(r),A.m(s)),1)+" "+A.oB(t)},
b_(a){return this.bB(a,null)},
al(a){var t,s,r,q,p,o=null,n=B.J.h(0,this.gaZ())
n.toString
t=B.a.U(a,n)
s=B.a.B(a,n)
if(n===1){n=A.y(A.A(a),o)+"\u099f\u09bf"
r=A.y(A.A(a),o)+" eggs"
return $.a?n:r}n=A.y(A.A(t),o)
r=A.oA(this.gaZ())
if(s===0)q=""
else{q=" "+A.y(A.A(s),o)+"\u099f\u09bf"
p=" + "+A.y(A.A(s),o)
q=$.a?q:p}return n+" "+r+q}}
A.jL.prototype={
$6$about$more$n$time(a,b,c,d,e,f){var t,s,r,q,p
u.P.a(d)
for(t=this.a,s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E"),r=this.b;t.j();){q=t.d
if(q==null)q=s.a(q)
p=!1
if(J.o(q.h(0,"task"),a))if(!(J.o(q.h(0,"state"),"done")&&J.o(q.h(0,"due_on"),b)))if(J.o(q.h(0,"state"),"later")){q=A.f(q.h(0,"until"))
if(q===r)q=0
else q=q<r?-1:1
q=q>0}else q=p
else q=!0
else q=p
if(q)return}t=A.P(u.N,u.z)
t.l(0,"task",a)
t.l(0,"kind",B.b.gH(a.split(":")))
t.l(0,"due_on",b)
t.l(0,"time",f)
t.l(0,"about",c)
t.l(0,"n",e)
t.D(0,d)
B.b.q(this.c,t)},
$2(a,b){return this.$6$about$more$n$time(a,b,null,B.m,null,null)},
$4$about$n(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.m,d,null)},
$4$about$time(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.m,null,d)},
$3$about(a,b,c){return this.$6$about$more$n$time(a,b,c,B.m,null,null)},
$4$about$more(a,b,c,d){return this.$6$about$more$n$time(a,b,c,d,null,null)},
$5$about$more$n(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,e,null)},
$4$more$n(a,b,c,d){return this.$6$about$more$n$time(a,b,null,c,d,null)},
$4$n$time(a,b,c,d){return this.$6$about$more$n$time(a,b,null,B.m,c,d)},
$5$about$more$time(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,null,e)},
$S:77}
A.jM.prototype={
$1(a){var t=u.eB.a(a).a,s=this.a
return t<=s&&t>s-3},
$S:78}
A.jN.prototype={
$2(a,b){var t=u.eB
t.a(a)
t.a(b)
return b.a>a.a?b:a},
$S:79}
A.jO.prototype={
$1(a){return J.o(u.f.a(a).h(0,"day"),this.a.a)},
$S:19}
A.jP.prototype={
$1(a){return J.o(u.P.a(a).h(0,"state"),"milking")},
$S:1}
A.jQ.prototype={
$1(a){u.P.a(a)
return J.o(a.h(0,"on"),this.b)&&J.o(a.h(0,"session"),this.a.a)},
$S:1}
A.jS.prototype={
$1(a){var t,s
u.P.a(a)
t=A.j(a.h(0,"due_on"))
s=a.h(0,"time")
return t+" "+A.j(s==null?"99":s)+" "+A.j(a.h(0,"task"))},
$S:80}
A.jR.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
t=this.a
return J.mf(t.$1(a),t.$1(b))},
$S:5}
A.jI.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
return B.f.u(A.f(a.h(0,"on")),A.f(b.h(0,"on")))},
$S:5}
A.jJ.prototype={
$1(a){return B.f.u(a,this.a)<=0},
$S:7}
A.jK.prototype={
$2(a,b){A.e(a)
A.e(b)
return a>b?a:b},
$S:4}
A.iY.prototype={
gk(a){return this.b},
W(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b===0)return
t=g.b
s=t+b
g.bX(B.a.a0(s+7,3))
if(b===8&&(t&7)===0&&a>=0&&a<=255){r=g.a
q=B.a.a0(t,3)
r.$flags&2&&A.K(r)
if(!(q<r.length))return A.h(r,q)
r[q]=a
g.b=s
return}for(r=g.a,q=r.length,p=r.$flags|0,o=b;o>0;o=k){n=B.a.a0(t,3)
m=8-(t&7)
l=o<m?o:m
k=o-l
j=B.a.ac(a,k)
i=B.a.Z(1,l)
if(!(n<q))return A.h(r,n)
h=r[n]
i=B.a.Z((j&i-1)>>>0,m-l)
p&2&&A.K(r)
r[n]=(h|i)>>>0
t+=l}g.b=s},
p(a){var t,s,r,q,p,o,n,m,l,k=this.b,j=new Uint8Array(k),i=B.a.a0(k,3)
for(t=this.a,s=t.length,r=0,q=0;q<i;++q){if(!(q<s))return A.h(t,q)
p=t[q]
for(o=7;o>=0;--o,r=n){n=r+1
m=B.a.aV(p,o)
if(!(r>=0&&r<k))return A.h(j,r)
j[r]=(m&1)+48}}l=k&7
if(l>0){if(!(i<s))return A.h(t,i)
p=t[i]
for(q=0;q<l;++q,r=n){n=r+1
t=B.a.aV(p,7-q)
if(!(r>=0&&r<k))return A.h(j,r)
j[r]=(t&1)+48}}return A.rO(j)},
bX(a){var t,s,r=this.a,q=r.length
if(q<a){t=q===0?4:q*2
while(t<a)t*=2
s=new Uint8Array(t)
B.j.au(s,0,q,r)
this.a=s}}}
A.j_.prototype={
$1(a){return A.e(a)>255},
$S:22}
A.cR.prototype={
gk(a){return this.b.length},
ga1(a){return this.b.length*8},
aF(a){var t,s,r
for(t=this.b,s=t.length,r=0;r<s;++r)a.W(t[r],8)},
$ibM:1,
gai(){return B.f9}}
A.ek.prototype={
aF(a){var t,s,r,q,p=this.a,o=p.length,n=B.a.B(o,3),m=o-n
for(t=0;t<m;t+=3){s=p[t]
r=t+1
if(!(r<o))return A.h(p,r)
r=p[r]
q=t+2
if(!(q<o))return A.h(p,q)
a.W(s*100+r*10+p[q],10)}switch(n){case 2:s=o-2
if(!(s>=0))return A.h(p,s)
s=p[s]
r=o-1
if(!(r>=0))return A.h(p,r)
a.W(s*10+p[r],7)
break
case 1:a.W(B.j.ga9(p),4)
break}},
gk(a){return this.a.length},
ga1(a){var t=this.a.length,s=B.a.B(t,3),r=(t/3|0)*10
if(s===1)r+=4
else if(s===2)r+=7
return r},
$ibM:1,
gai(){return B.f7}}
A.ei.prototype={
aF(a){var t,s,r,q,p,o=this.a,n=o.length,m=B.a.B(n,2),l=n-m
for(t=0;t<l;t+=2){s=$.nc()
r=J.O(s)
q=r.h(s,o.charCodeAt(t))
q.toString
p=t+1
if(!(p<n))return A.h(o,p)
p=r.h(s,o.charCodeAt(p))
p.toString
a.W(q*45+p,11)}if(m>0){s=$.nc()
r=n-1
if(!(r>=0))return A.h(o,r)
r=J.H(s,o.charCodeAt(r))
r.toString
a.W(r,6)}},
gk(a){return this.a.length},
ga1(a){var t=this.a.length,s=B.a.B(t,2),r=B.a.t(t,2)*11
return s===1?r+6:r},
$ibM:1,
gai(){return B.f8}}
A.iX.prototype={
$0(){var t,s=A.aS(91,null,!1,u.I)
for(t=0;t<45;++t)B.b.l(s,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".charCodeAt(t),t)
return s},
$S:81}
A.ej.prototype={
gai(){return B.fa},
gk(a){return 0},
ga1(a){var t,s=this.a
A:{if(s<128){t=8
break A}if(s<16384){t=16
break A}t=24
break A}return t},
aF(a){var t=this.a
if(t<128)a.W(t,8)
else if(t<16384)a.W(t|32768,16)
else a.W(t|12582912,24)},
$ibM:1}
A.j0.prototype={
bi(){return"QrErrorCorrectLevel."+this.b}}
A.ig.prototype={
p(a){return"Input too long. "+this.a+" > "+this.b}}
A.c9.prototype={
bi(){return"QrMode."+this.b},
b7(a){var t,s=null
if(a<1||a>40)throw A.v(A.ae(a,1,40,"type",s))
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
A.j1.prototype={
cb(a){var t,s,r,q
for(t=A.rr(a),s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.F)(t),++q)B.b.q(r,t[q])}}
A.el.prototype={
h(a,b){var t
A.e(b)
t=this.a
if(!(b>=0&&b<t.length))return A.h(t,b)
return t[b]},
gk(a){return this.a.length},
ct(a){var t,s,r,q,p,o,n,m,l="must be >= 1",k=a.a,j=k.length,i=this.a,h=i.length,g=h+j-1,f=new Uint8Array(g)
for(t=0;t<h;++t){s=i[t]
if(s===0)continue
if(s>=1){r=$.dM()
if(!(s<256))return A.h(r,s)
q=r[s]}else q=A.a4(A.bk(s,"n",l))
for(p=0;p<j;++p){o=k[p]
if(o===0)continue
r=t+p
if(!(r<g))return A.h(f,r)
n=f[r]
if(o>=1){m=$.dM()
if(!(o<256))return A.h(m,o)
m=m[o]}else m=A.a4(A.bk(o,"n",l))
m=$.eK()[B.a.B(q+m,255)]
if(!(r<g))return A.h(f,r)
f[r]=(n^m)>>>0}}return new A.el(f)},
cs(a){var t,s,r,q,p,o,n,m,l,k,j="must be >= 1",i=a.a,h=i.length,g=this.a,f=g.length-h
if(f<0)return this
t=new Uint8Array(A.tw(g))
s=f+1
if(0>=h)return A.h(i,0)
r=A.uR(i[0])
for(g=t.length,q=0;q<s;++q){if(!(q<g))return A.h(t,q)
p=t[q]
if(p===0)continue
if(p>=1){f=$.dM()
if(!(p<256))return A.h(f,p)
f=f[p]}else f=A.a4(A.bk(p,"n",j))
o=f-r
for(n=0;n<h;++n){m=i[n]
if(m===0)continue
f=q+n
if(!(f<g))return A.h(t,f)
l=t[f]
if(m>=1){k=$.dM()
if(!(m<256))return A.h(k,m)
k=k[m]}else k=A.a4(A.bk(m,"n",j))
k=$.eK()[B.a.B(k+o,255)]
t.$flags&2&&A.K(t)
t[f]=(l^k)>>>0}}return A.j2(B.j.bK(t,s),0)}}
A.iZ.prototype={
sbT(a){this.e=u.eg.a(a)}}
A.cS.prototype={
c5(a,b,c){var t=this.e,s=a*this.a+b,r=c?2:1
t.$flags&2&&A.K(t)
if(!(s>=0&&s<t.length))return A.h(t,s)
t[s]=r},
aU(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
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
t.$flags&2&&A.K(t)
if(!(i>=0&&i<t.length))return A.h(t,i)
t[i]=h}}},
c6(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b-1
if(!(c>=0&&c<40))return A.h(B.D,c)
t=B.D[c]
for(c=t.length,s=this.e,r=this.a,q=s.length,p=0;p<c;++p)for(o=0;o<c;++o){n=t[p]
m=t[o]
l=n*r+m
if(!(l<q))return A.h(s,l)
if(s[l]!==0)continue
for(k=-2;k<=2;++k)for(l=(n+k)*r,j=k!==-2,i=k!==2,h=k===0,g=-2;g<=2;++g){f=!0
if(j)if(i){if(g!==-2)if(g!==2)e=h&&g===0
else e=f
else e=f
f=e}e=l+(m+g)
d=f?2:1
s.$flags&2&&A.K(s)
if(!(e>=0&&e<q))return A.h(s,e)
s[e]=d}}},
c7(){var t,s,r,q,p,o,n,m
for(t=this.a,s=t-8,r=this.e,q=r.length,p=8;p<s;++p){o=p*t+6
if(!(o<q))return A.h(r,o)
if(r[o]!==0)continue
n=(p&1)===0?2:1
r.$flags&2&&A.K(r)
r[o]=n}for(t=6*t,m=8;m<s;++m){o=t+m
if(!(o<q))return A.h(r,o)
if(r[o]!==0)continue
n=(m&1)===0?2:1
r.$flags&2&&A.K(r)
r[o]=n}},
bs(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=A.u5((k.c.a<<3|a)>>>0)
for(t=k.a,s=t-15,r=k.e,q=!b,p=r.$flags|0,o=0;o<15;++o){n=q&&(B.a.ad(j,o)&1)===1
if(o<6){m=o*t+8
l=n?2:1
p&2&&A.K(r)
if(!(m<r.length))return A.h(r,m)
r[m]=l}else if(o<8){m=(o+1)*t+8
l=n?2:1
p&2&&A.K(r)
if(!(m<r.length))return A.h(r,m)
r[m]=l}else{m=(s+o)*t+8
l=n?2:1
p&2&&A.K(r)
if(!(m>=0&&m<r.length))return A.h(r,m)
r[m]=l}}for(s=8*t,o=0;o<15;++o){n=q&&(B.a.ad(j,o)&1)===1
if(o<8){m=s+(t-o-1)
l=n?2:1
p&2&&A.K(r)
if(!(m>=0&&m<r.length))return A.h(r,m)
r[m]=l}else{m=15-o-1
if(o<9){m=s+(m+1)
l=n?2:1
p&2&&A.K(r)
if(!(m<r.length))return A.h(r,m)
r[m]=l}else{m=s+m
l=n?2:1
p&2&&A.K(r)
if(!(m<r.length))return A.h(r,m)
r[m]=l}}}k.c5(t-8,8,q)},
bt(a){var t,s,r,q,p,o,n,m=A.u6(this.b)
for(t=this.a,s=this.e,r=!a,q=0;q<18;++q){p=r&&(B.a.ad(m,q)&1)===1
o=B.a.t(q,3)*t+(B.a.B(q,3)+t-8-3)
n=p?2:1
s.$flags&2&&A.K(s)
if(!(o>=0&&o<s.length))return A.h(s,o)
s[o]=n}for(q=0;q<18;++q){p=r&&(B.a.ad(m,q)&1)===1
o=(B.a.B(q,3)+t-8-3)*t+B.a.t(q,3)
n=p?2:1
s.$flags&2&&A.K(s)
if(!(o>=0&&o<s.length))return A.h(s,o)
s[o]=n}},
c0(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
u.bW.a(a)
t=this.a
s=t-1
for(r=this.e,q=a.length,p=r.length,o=r.$flags|0,n=s,m=-1,l=0;n>0;n-=2){if(n===6)--n
for(;;){if(!(0<=s&&s<t))break
for(k=s*t,j=0;j<2;++j){i=k+(n-j)
if(!(i>=0&&i<p))return A.h(r,i)
if(r[i]!==0)continue
h=l>>>3
g=l+1
f=h<q&&(B.a.aV(a[h],7-(l&7))&1)===1
e=B.a0.bN(f,!1)?2:1
o&2&&A.K(r)
r[i]=e
l=g}s+=m}s-=m
m=-m}},
bQ(a,b){var t,s,r,q,p,o,n,m,l,k=A.tC(a)
for(t=this.a,s=b.length,r=this.e,q=r.length,p=r.$flags|0,o=0,n=0;n<t;++n)for(m=0;m<t;++m,++o){if(!(o>=0&&o<s))return A.h(b,o)
if(b[o]===0&&k.$2(n,m)){if(!(o<q))return A.h(r,o)
l=r[o]
p&2&&A.K(r)
r[o]=l^3}}}}
A.lR.prototype={
$2(a,b){return(a+b&1)===0},
$S:8}
A.lS.prototype={
$2(a,b){return(a&1)===0},
$S:8}
A.lT.prototype={
$2(a,b){return B.a.B(b,3)===0},
$S:8}
A.lU.prototype={
$2(a,b){return B.a.B(a+b,3)===0},
$S:8}
A.lV.prototype={
$2(a,b){return(B.a.t(a,2)+B.a.t(b,3)&1)===0},
$S:8}
A.lW.prototype={
$2(a,b){var t=a*b
return B.a.B(t,2)+B.a.B(t,3)===0},
$S:8}
A.lX.prototype={
$2(a,b){var t=a*b
return(B.a.B(t,2)+B.a.B(t,3)&1)===0},
$S:8}
A.lY.prototype={
$2(a,b){return(B.a.B(a*b,3)+B.a.B(a+b,2)&1)===0},
$S:8}
A.em.prototype={}
A.lQ.prototype={
$1(a){return J.o(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.lN.prototype={
$0(){var t=this.b.z,s=this.a.h(0,t),r=A.nP(t==="kind"?A.t(["kind",s],u.N,u.z):A.n0("items",s))
return A.t(["unit",r.b,"places",r.a],u.N,u.K)},
$S:83}
A.kf.prototype={
$1(a){$.G=u.P.a(J.H(a,0))
return null},
$S:84}
A.kg.prototype={
$1(a){return $.a=A.lM(J.H(a,0))},
$S:36}
A.kh.prototype={
$1(a){var t=J.O(a)
return A.u7(A.f(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:86}
A.ks.prototype={
$1(a){var t=J.O(a),s=u.j,r=u.S,q=A.cK(s.a(t.h(a,0)),!0,r)
r=A.cK(s.a(t.h(a,1)),!0,r)
return A.C(A.m(q),A.m(r))},
$S:37}
A.kD.prototype={
$1(a){var t=J.O(a)
return A.U(A.f(t.h(a,0)),A.e(t.h(a,1)))},
$S:2}
A.kO.prototype={
$1(a){return A.ox(u.P.a(J.H(a,0)),A.f($.G.h(0,"today")))},
$S:13}
A.kZ.prototype={
$1(a){var t,s,r,q,p=u.g.a($.G.h(0,"holds"))
if(p==null)p=B.h
p=J.L(p,u.P)
t=J.O(a)
s=A.f(t.h(a,0))
r=A.f(t.h(a,1))
q=A.B(t.h(a,2))
return A.o1(p,A.B(t.h(a,3)),q,r,s)},
$S:6}
A.l9.prototype={
$1(a){var t,s,r,q,p,o,n=A.c([],u.d)
for(t=A.uM(u.P.a(J.H(a,0))),s=t.length,r=u.N,q=u.Q,p=0;p<t.length;t.length===s||(0,A.F)(t),++p){o=t[p].a
n.push(A.t(["day",o[0],"grams",o[2],"weighed",o[4],"fcr_x100",o[1]],r,q))}return n},
$S:41}
A.lk.prototype={
$1(a){return A.pR($.G,u.P.a(J.H(a,0)))},
$S:42}
A.lv.prototype={
$1(a){return A.r8($.G,u.P.a(J.H(a,0)))},
$S:3}
A.lG.prototype={
$1(a){var t=J.O(a),s=u.P,r=A.ra($.G,s.a(t.h(a,0)),s.a(t.h(a,1)))
if(r==null)t=null
else{t=A.bq(r,u.N,u.z)
t.l(0,"words",A.r9(r))}return t},
$S:42}
A.ki.prototype={
$1(a){var t,s,r,q=A.c([],u.o)
for(t=u.N,s=0;s<11;++s){r=B.e5[s]
q.push(A.t(["id",r,"words",A.dR(r),"icon",A.nn(r)],t,t))}return q},
$S:14}
A.kj.prototype={
$1(a){var t=$.G,s=J.O(a),r=A.B(s.h(a,0))
return A.pU(t,A.e(s.h(a,1)),r)},
$S:3}
A.kk.prototype={
$1(a){var t,s,r,q,p=A.c([],u.J)
for(t=u.N,s=u.K,r=0;r<4;++r){q=B.dT[r]
p.push(A.t(["id",q,"words",A.nl(q),"means",A.pT(q),"dots",A.pS(q)],t,s))}return p},
$S:45}
A.kl.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=A.c([],u.X)
for(t=u.P,s=J.O(a),r=u.N,q=u.z,p=0;p<6;++p){o=B.cS[p]
n=t.a(s.h(a,0))
m=o==="gain_x10"?A.o2(n):A.r(t.a(n.h(0,"figures")).h(0,o))
if(A.ac(m)){n=A.P(r,q)
n.l(0,"key",o)
l=o==="no_loss_price_p"
if(l)k=$.a?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09ac\u09c7\u099a\u09b2\u09c7 \u09b2\u09cb\u0995\u09b8\u09be\u09a8, \u09e7 \u0995\u09c7\u099c\u09bf":"Below this a loss, 1 kg"
else k=A.on(o)
n.l(0,"name",k)
n.l(0,"say",l?A.X(m,!1):A.je(o,m))
n.D(0,A.r0(t.a(s.h(a,0)),o))
j.push(n)}}return j},
$S:6}
A.km.prototype={
$1(a){var t,s,r,q,p=A.ry($.G,u.P.a(J.H(a,0))),o=u.N,n=u.z,m=A.bq(p,o,n),l=A.c([],u.X)
for(t=u.j.a(p.h(0,"lines")),s=A.a1(t).i("ay<1,n<d,@>>"),t=new A.ay(t,s),t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E");t.j();){r=t.d
if(r==null)r=s.a(r)
q=A.b0(o,n)
q.D(0,r)
q.l(0,"name",A.on(A.f(r.h(0,"key"))))
q.l(0,"say",A.je(A.f(r.h(0,"key")),A.e(r.h(0,"value"))))
q.l(0,"say_before",r.h(0,"before")==null?null:A.je(A.f(r.h(0,"key")),A.e(r.h(0,"before"))))
l.push(q)}m.l(0,"lines",l)
return m},
$S:3}
A.kn.prototype={
$1(a){var t=J.O(a)
return A.qp($.G,A.f(t.h(a,0)),A.f(t.h(a,1)))},
$S:3}
A.ko.prototype={
$1(a){var t=$.G,s=J.O(a),r=A.f(s.h(a,0)),q=A.f(s.h(a,1))
return A.pQ(t,A.e(s.h(a,2)),A.r(s.h(a,3)),r,q)},
$S:3}
A.kp.prototype={
$1(a){return A.pP(A.f($.G.h(0,"today")))},
$S:6}
A.kq.prototype={
$1(a){var t,s,r,q=A.c([],u.o)
for(t=u.N,s=0;s<4;++s){r=B.E[s]
q.push(A.t(["id",r,"words",A.nK(r)],t,t))}return q},
$S:14}
A.kr.prototype={
$1(a){return B.J},
$S:145}
A.kt.prototype={
$1(a){var t,s,r,q="today",p=J.O(a),o=u.P,n=o.a(p.h(a,0)),m=A.qv(n,A.f($.G.h(0,q)),A.r(p.h(a,1)))
o=A.cB(A.qz(n,A.f($.G.h(0,q))),o)
p=A.qA(n,A.u_(n))
t=A.qu(n,A.f($.G.h(0,q)))
s=A.qy(n)
if(m==null)r=null
else{r=A.bq(m,u.N,u.z)
r.l(0,"words",A.qw(m,A.f($.G.h(0,q))))}return A.t(["rate",o,"weeks",p,"cost",t,"lots",s,"cull",r,"light",A.qx(n,A.f($.G.h(0,q)))],u.N,u.Q)},
$S:17}
A.ku.prototype={
$1(a){return A.ml(A.e(J.H(a,0)))},
$S:2}
A.kv.prototype={
$1(a){var t,s,r,q,p=A.c([],u.d)
for(t=u.N,s=u.Q,r=0;r<4;++r){q=B.e0[r]
p.push(A.t(["id",q,"words",A.nR(q),"days",B.eO.h(0,q)],t,s))}return p},
$S:41}
A.kw.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=u.P.a(J.H(a,0)),k=A.e(l.h(0,"eggs")),j=A.r(l.h(0,"clear")),i=A.r(l.h(0,"dead"))
if(i==null)i=0
t=A.r(l.h(0,"hatched"))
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
p=n}else p=n}return A.t(["check_on",s,"out_on",l,"fertile_x10",q,"of_all_x10",o,"of_fertile_x10",p,"left",k-(r?0:j)-i],u.N,u.z)},
$S:3}
A.kx.prototype={
$1(a){var t=u.Y.a($.G.h(0,"farm")),s=t==null?null:t.h(0,"settings")
t=u.f.b(s)?s:B.i
t=A.mu(t,A.f(J.H(a,0))).a
return A.t(["cycle",t[1],"gestation",t[3],"dry",t[2],"check",t[0],"wait",t[4]],u.N,u.I)},
$S:98}
A.ky.prototype={
$1(a){var t=u.P.a(J.H(a,0)),s=A.qY($.G,t),r=A.nY($.G,t),q=A.bq(A.o0($.G,t),u.N,u.z)
q.l(0,"standing",s)
q.l(0,"words",A.jE(s))
q.l(0,"group",r)
q.l(0,"group_name",A.e_(r))
return q},
$S:3}
A.kz.prototype={
$1(a){return A.qN($.G)},
$S:6}
A.kA.prototype={
$1(a){var t,s,r,q=A.c([],u.o)
for(t=u.N,s=0;s<7;++s){r=B.c4[s]
q.push(A.t(["id",r,"words",A.e_(r),"icon",A.nU(r)],t,t))}return q},
$S:14}
A.kB.prototype={
$1(a){return A.mt($.G,A.f(J.H(a,0)))},
$S:31}
A.kC.prototype={
$1(a){return A.t(["late",A.qP($.G),"day",A.nZ($.G),"repeats",A.qW($.G),"sires",A.o_($.G,"sire"),"hands",A.o_($.G,"technician"),"males",A.qS($.G)],u.N,u.Q)},
$S:17}
A.kE.prototype={
$1(a){var t=J.O(a),s=A.qO($.G,u.P.a(t.h(a,0)),A.B(t.h(a,1)),A.B(t.h(a,2)))
A:{if(typeof s=="string"){t=A.qK(s)
break A}t=null
break A}return t},
$S:100}
A.kF.prototype={
$1(a){return A.ms($.G,u.P.a(J.H(a,0)))},
$S:3}
A.kG.prototype={
$1(a){return A.qR($.G)},
$S:6}
A.kH.prototype={
$1(a){return A.r_($.G,A.e(J.H(a,0)))},
$S:3}
A.kI.prototype={
$1(a){return A.qV($.G)},
$S:6}
A.kJ.prototype={
$1(a){return A.qZ($.G)},
$S:6}
A.kK.prototype={
$1(a){return A.qQ($.G,u.P.a(J.H(a,0)))},
$S:6}
A.kL.prototype={
$1(a){return A.nW(A.f(J.H(a,0)))},
$S:2}
A.kM.prototype={
$1(a){var t=A.qM($.G,A.f(J.H(a,0)))
return t==null?null:t.h(0,"id")},
$S:101}
A.kN.prototype={
$1(a){return"animal:"},
$S:2}
A.kP.prototype={
$1(a){var t,s,r,q,p,o=A.c([],u.gy)
for(t=A.qX(A.e(J.H(a,0))),s=t.length,r=u.n,q=0;q<t.length;t.length===s||(0,A.F)(t),++q){p=t[q]
o.push(A.c([p.a,p.b],r))}return o},
$S:102}
A.kQ.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.o,d=A.c([],e)
for(t=u.N,s=0;s<8;++s){r=B.dd[s]
d.push(A.t(["id",r,"words",A.nX(r)],t,t))}q=A.c([],e)
for(s=0;s<3;++s){r=B.dN[s]
q.push(A.t(["id",r,"words",A.nS(r)],t,t))}e=A.c([],e)
for(s=0;s<4;++s){r=B.H[s]
e.push(A.t(["id",r,"words",A.nV(r)],t,t))}p=A.c([],u.d)
for(o=u.K,s=0;s<5;++s){n=B.cU[s]
p.push(A.t(["mark",n,"words",A.mq(n),"means",A.qJ(n)],t,o))}o=A.mq(null)
p.push(A.t(["mark",null,"words",o,"means",$.a?"\u098f\u0987 \u09ac\u09be\u0981\u099f \u09ac\u09a8\u09cd\u09a7":"This quarter is blind"],t,u.u))
o=u.s
m=A.c([],o)
for(n=1;n<=5;++n)m.push(A.qL(n))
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
return A.t(["signs",d,"eases",q,"quarters",e,"marks",p,"scores",m,"prepare",k,"drying",A.c([j,i,h,g,l?"\u0993\u09b2\u09be\u09a8\u09c7 \u0993\u09b7\u09c1\u09a7 \u09b2\u09be\u0997\u09ac\u09c7 \u0995\u09bf \u09a8\u09be \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c1\u09a8":"Ask the vet whether the udder needs medicine"],o)],t,u.ew)},
$S:103}
A.kR.prototype={
$1(a){return A.mp($.G,A.f(J.H(a,0)))},
$S:36}
A.kS.prototype={
$1(a){var t=$.G,s=A.f(J.H(a,0)),r=A.dZ(t,$.bA().h(0,s).$1(t))
return A.t(["title",r.d,"icon",r.c,"words",r.e],u.N,u.u)},
$S:104}
A.kT.prototype={
$1(a){var t=J.O(a)
return A.qI($.G,A.f(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:3}
A.kU.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=J.O(a),k=A.f(l.h(a,0)),j=u.P.a(l.h(a,1))
l=$.G
t=A.dZ(l,$.bA().h(0,k).$1(l))
l=u.N
s=A.bq(t.aj(),l,u.z)
s.l(0,"asks",A.oX(t.f,j))
s.l(0,"lacks",A.qF($.G,k,j))
r=A.c([],u.J)
for(q=A.qG(k,j),p=q.length,o=u.K,n=0;n<q.length;q.length===p||(0,A.F)(q),++n){m=q[n]
r.push(A.t(["stop",m.a,"words",m.b],l,o))}s.l(0,"notes",r)
return s},
$S:3}
A.kV.prototype={
$1(a){var t=J.O(a)
return A.qE($.G,A.f(t.h(a,0)),u.P.a(t.h(a,1)),A.f(t.h(a,2)))},
$S:3}
A.kW.prototype={
$1(a){var t=J.O(a)
return A.bn(A.f(t.h(a,0)),A.f(t.h(a,1)))},
$S:2}
A.kX.prototype={
$1(a){var t,s,r,q=A.c([],u.o)
for(t=u.N,s=0;s<8;++s){r=B.n[s]
q.push(A.t(["id",r,"words",A.hB(r)],t,t))}return q},
$S:14}
A.kY.prototype={
$1(a){var t=J.O(a)
return A.mn(A.n0("items",t.h(a,0)),A.e(t.h(a,1)))},
$S:2}
A.l_.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i=A.c([],u.J)
for(t=A.rK($.G),s=t.length,r=u.N,q=u.K,p=u.o,o=0;o<t.length;t.length===s||(0,A.F)(t),++o){n=t[o]
m=n.b
l=A.rJ(m)
k=A.c([],p)
for(j=J.a2(n.a);j.j();)k.push(new A.ke(j.gm()).$0())
i.push(A.t(["shelf",m,"title",l,"books",k],r,q))}return i},
$S:45}
A.ke.prototype={
$0(){var t=this.a,s=A.or(t).a,r=u.N
return A.t(["book",t,"icon",s[1],"title",s[2],"about",s[0],"type",s[3]],r,r)},
$S:105}
A.l0.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.c([],u.X)
for(t=A.mJ($.G,A.f(J.H(a,0))),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),r=u.N,q=u.z,s=s.i("i.E");t.j();){p=t.d
if(p==null)p=s.a(p)
o=A.n3(A.rG($.G,p))
n=A.b0(r,q)
n.D(0,o)
n.l(0,"record",p)
m.push(n)}return m},
$S:6}
A.l1.prototype={
$1(a){var t,s,r,q,p,o,n="kind",m=u.P.a(J.H(a,0)),l=A.c([],u.J)
for(t=A.rI($.G,m),s=t.length,r=u.N,q=u.K,p=0;p<t.length;t.length===s||(0,A.F)(t),++p){o=t[p].a
l.push(A.t(["icon",o[1],"words",o[3],"type",o[2],"given",o[0]],r,q))}t=A.rD($.G,m)
s=$.G
s=J.o(m.h(0,"open"),!0)&&!B.hi.v(0,m.h(0,n))&&A.mp(s,A.j(m.h(0,n))+".save")&&A.bd(s,"daily")
switch(m.h(0,n)){case"sick":q=A.rF($.G,m)
break
case"order":q=A.rE($.G,m)
break
default:q=null
break}return A.t(["next",l,"again",t,"ends",s,"text",q,"portions",J.o(m.h(0,n),"ration")?A.rj($.G,m):null],r,u.Q)},
$S:17}
A.l2.prototype={
$1(a){var t="name",s="owes_us_p",r=$.G,q=u.P.a(J.H(a,0)),p=u.f,o="\u0986\u09b8\u09b8\u09be\u09b2\u09be\u09ae\u09c1 \u0986\u09b2\u09be\u0987\u0995\u09c1\u09ae "+A.j(q.h(0,t))+"\u0964 "+A.j(p.a(r.h(0,"farm")).h(0,t))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u0986\u09aa\u09a8\u09be\u09b0 \u0995\u09be\u099b\u09c7 "+A.X(A.e(q.h(0,s)),!0)+" \u09ac\u09be\u0995\u09bf \u0986\u099b\u09c7\u0964 \u09b8\u09c1\u09ac\u09bf\u09a7\u09be\u09ae\u09a4\u09cb \u09a6\u09bf\u09b2\u09c7 \u0989\u09aa\u0995\u09be\u09b0 \u09b9\u09af\u09bc\u0964 \u09b9\u09bf\u09b8\u09be\u09ac\u09c7 \u0995\u09bf\u099b\u09c1 \u09a8\u09be \u09ae\u09bf\u09b2\u09b2\u09c7 \u099c\u09be\u09a8\u09be\u09ac\u09c7\u09a8\u0964"
q="Dear "+A.j(q.h(0,t))+", by the book of "+A.j(p.a(r.h(0,"farm")).h(0,t))+" "+A.X(A.e(q.h(0,s)),!0)+" is still open. Please pay when it suits you, and tell us if your book differs."
return $.a?o:q},
$S:2}
A.l3.prototype={
$1(a2){var t,s,r,q,p,o,n,m,l,k=null,j="state",i="count",h="lot_no",g="due_on",f=$.G,e=J.O(a2),d=u.P,c=d.a(e.h(a2,0)),b=A.f(f.h(0,"today")),a=J.o(c.h(0,j),"done"),a0=A.B(c.h(0,"until_on")),a1=A.j(c.h(0,"name"))
f=A.jj(f,c)
if(f==null)if(c.h(0,"species")==null)f=k
else f=$.a?"\u09aa\u09c1\u09b0\u09cb \u09aa\u09be\u09b2":"The whole herd"
t=u.m
f=A.c([f,A.B(c.h(0,"way"))],t)
if(a){t=A.c([],t)
if(c.h(0,i)!=null){s=A.y(A.A(A.e(c.h(0,i))),k)+"\u099f\u09bf\u0995\u09c7"
r=A.j(c.h(0,i))+" given"
t.push($.a?s:r)}if(c.h(0,h)!=null){s="\u09ad\u09be\u09af\u09bc\u09be\u09b2 "+A.j(c.h(0,h))
r="vial "+A.j(c.h(0,h))
t.push($.a?s:r)}if(J.o(c.h(0,"cold"),!1))t.push($.a?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be\u09af\u09bc \u099b\u09bf\u09b2 \u09a8\u09be":"was not kept cold")
t.push(A.B(c.h(0,"given_by")))
B.b.D(f,t)}if(J.o(c.h(0,j),"skipped")){t="\u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09af\u09bc\u09a8\u09bf: "+A.j(c.h(0,"reason"))
s="left out: "+A.j(c.h(0,"reason"))
f.push($.a?t:s)}if(J.o(c.h(0,j),"due")){t="\u09b8\u09c2\u09a4\u09cd\u09b0: "+A.j(c.h(0,"source"))
s="source: "+A.j(c.h(0,"source"))
f.push($.a?t:s)}f=A.mH(f)
if(a||J.o(c.h(0,j),"skipped"))c=A.aM(A.f(c.h(0,"done_on")),b)
else c=a0==null||a0===c.h(0,g)?A.aM(A.f(c.h(0,g)),b):A.Q(A.f(c.h(0,g)))+" \u2013 "+A.Q(a0)
t=u.N
s=u.z
c=A.bq(A.n3(new A.bX(["farm/vial",a1,f,c])),t,s)
f=A.c([],u.X)
a1=u.g.a($.G.h(0,"items"))
a1=J.L(a1==null?B.h:a1,d)
r=a1.$ti
a1=new A.l(a1,a1.gk(0),r.i("l<i.E>"))
r=r.i("i.E")
q=u.Y
while(a1.j()){p=a1.d
if(p==null)p=r.a(p)
if(J.o(p.h(0,"kind"),"vaccine")&&p.h(0,"pack")!=null){o=A.ca($.G,"batches",d.a(e.h(a2,0)).h(0,"batch_id"))
o=q.a(o==null?k:o.h(0,"figures"))
n=A.r(o==null?k:o.h(0,"left"))
m=A.r(p.h(0,"pack"))
l=n==null||m==null?k:B.a.U(n+m-1,m)
if(A.ac(l))f.push(A.t(["item_id",p.h(0,"id"),"n",l],t,s))}}c.l(0,"vials",f)
return c},
$S:3}
A.l4.prototype={
$1(a){var t,s,r,q=J.O(a),p=u.P,o=u.N,n=A.bq(A.n3(A.rH($.G,p.a(q.h(a,0)))),o,u.z)
o=A.P(o,u.u)
for(t=0;t<3;++t){s=B.I[t]
r=A.f(p.a(q.h(a,0)).h(0,"last_dose_on"))
o.l(0,s,A.dS(A.r(p.a(q.h(a,0)).h(0,s+"_days")),r).a)}n.l(0,"free",o)
return n},
$S:3}
A.l5.prototype={
$1(a){var t=J.L(u.j.a(J.H(a,0)),u.N),s=A.c([],u.s)
if(t.v(t,"water")||t.v(t,"water_high"))s.push($.a?"\u09aa\u09be\u09a8\u09bf\u09b0 \u09b2\u09be\u0987\u09a8, \u09a8\u09bf\u09aa\u09b2 \u0993 \u099f\u09cd\u09af\u09be\u0982\u0995":"Water line, nipples and tank")
s.push($.a?"\u09aa\u09be\u0996\u09bf\u09b0 \u09a8\u09a1\u09bc\u09be\u099a\u09a1\u09bc\u09be \u0993 \u09a1\u09be\u0995":"How the birds move and sound")
s.push($.a?"\u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be\u09b0 \u09b0\u0982 \u0993 \u0998\u09a8\u09a4\u09cd\u09ac":"Colour and thickness of the droppings")
s.push($.a?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u09a4\u09be\u09aa\u09ae\u09be\u09a4\u09cd\u09b0\u09be, \u0997\u09a8\u09cd\u09a7 \u0993 \u09ac\u09be\u09a4\u09be\u09b8":"Warmth, smell and air of the shed")
if(t.v(t,"feed")||t.v(t,"eggs"))s.push($.a?"\u0996\u09be\u09a6\u09cd\u09af \u09a8\u09a4\u09c1\u09a8 \u09ac\u09b8\u09cd\u09a4\u09be\u09b0 \u0995\u09bf \u09a8\u09be, \u09ad\u09c7\u099c\u09be \u09ac\u09be \u099b\u09a4\u09cd\u09b0\u09be\u0995 \u0986\u099b\u09c7 \u0995\u09bf \u09a8\u09be":"Whether the feed is a new bag, damp or mouldy")
if(t.v(t,"eggs"))s.push($.a?"\u0986\u09b2\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc \u09a0\u09bf\u0995 \u0986\u099b\u09c7 \u0995\u09bf \u09a8\u09be":"Whether the hours of light are right")
if(t.v(t,"dead"))s.push($.a?"\u09ae\u09c3\u09a4 \u09aa\u09be\u0996\u09bf\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09bf\u0996\u09c7 \u09b0\u09be\u0996\u09c1\u09a8":"Write the signs on the dead")
return s},
$S:13}
A.l6.prototype={
$1(a){return A.pK($.G,A.e(J.H(a,0)))},
$S:3}
A.l7.prototype={
$1(a){var t=J.O(a),s=u.P,r=new A.lL()
s=A.qt(s.a(t.h(a,0)),J.L(u.j.a(t.h(a,1)),s)).a
return A.t(["same",s[3],"ours",r.$1(s[1]),"theirs",r.$1(s[2]),"difference_p",s[0]],u.N,u.K)},
$S:29}
A.lL.prototype={
$1(a){var t,s,r,q,p,o
u.ce.a(a)
t=A.c([],u.X)
for(s=a.length,r=u.N,q=u.z,p=0;p<a.length;a.length===s||(0,A.F)(a),++p){o=a[p]
t.push(A.t(["on",o.a,"p",o.b],r,q))}return t},
$S:107}
A.l8.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=new A.lK(),i=u.P.a(J.H(a,0)),h=A.c([],u.dY)
for(t=A.mJ($.G,"nutrient"),s=t.$ti,t=new A.l(t,t.gk(0),s.i("l<i.E>")),s=s.i("i.E"),r=u.f;t.j();){q=t.d
if(q==null)q=s.a(q)
if(J.o(q.h(0,"open"),!0)){p=A.n0("items",q.h(0,"item_id"))
if(r.b(p)){o=p.h(0,"price_p")!=null
n=p}else{n=null
o=!1}if(o){o=A.f(n.h(0,"id"))
m=A.e(n.h(0,"price_p"))
h.push(new A.dy([j.$1(q.h(0,"values")),o,A.r(q.h(0,"most_x10")),m]))}}}if(h.length===0)return null
h=A.rd(h,j.$1(i.h(0,"least")),j.$1(i.h(0,"most"))).a
t=h[1]
s=h[3]
r=h[2]
q=h[4]
o=A.c([],u.m)
for(h=h[0],m=h.length,l=0;l<h.length;h.length===m||(0,A.F)(h),++l){k=h[l]
o.push(k==="nothing"?null:A.hB(k))}return A.t(["grams",t,"kg_p",s,"holds",r,"unknown",q,"fails",o],u.N,u.K)},
$S:108}
A.lK.prototype={
$1(a){var t,s=A.P(u.N,u.S),r=(u.f.b(a)?a:B.i).gP()
r=r.gn(r)
while(r.j()){t=r.gm()
s.l(0,A.f(t.a),A.e(t.b))}return s},
$S:109}
A.la.prototype={
$1(a){return A.re(A.f(J.H(a,0)))},
$S:2}
A.lb.prototype={
$1(a){var t,s,r="low_p",q=u.P.a(J.H(a,0)),p=A.pN(A.f(q.h(0,"what"))),o=A.pM(A.f(q.h(0,"what"))),n=J.o(q.h(0,r),q.h(0,"high_p"))?A.X(A.e(q.h(0,r)),!0):A.X(A.e(q.h(0,r)),!0)+"\u2013"+A.X(A.e(q.h(0,"high_p")),!0)
if(q.h(0,"on")!=null){t=A.f($.G.h(0,"today"))
s=A.f(q.h(0,"on"))
s=B.a.t(A.x(t+"T00:00:00Z").M(A.x(s+"T00:00:00Z")).a,864e8)>3
t=s}else t=!1
return A.t(["what",p,"each",o,"price",n,"old",t],u.N,u.K)},
$S:29}
A.lc.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.c([],u.X)
for(t=A.mN($.G),s=t.length,r=u.N,q=u.z,p=0;p<t.length;t.length===s||(0,A.F)(t),++p){o=t[p]
n=A.b0(r,q)
n.D(0,o)
n.D(0,A.p6(A.mM($.G,o)))
m.push(n)}return m},
$S:6}
A.ld.prototype={
$1(a){return A.uK($.G)},
$S:2}
A.le.prototype={
$1(a){var t=J.O(a)
return A.p6(A.qB($.G,A.f(t.h(a,0)),u.P.a(t.h(a,1))))},
$S:3}
A.lf.prototype={
$1(a){return A.mC(A.f(J.H(a,0)))},
$S:2}
A.lg.prototype={
$1(a){return B.dC},
$S:13}
A.lh.prototype={
$1(a){return A.e9(A.f(J.H(a,0)))},
$S:2}
A.li.prototype={
$1(a){return A.os(A.f(J.H(a,0)))},
$S:2}
A.lj.prototype={
$1(a){return A.jE(A.f(J.H(a,0)))},
$S:2}
A.ll.prototype={
$1(a){return A.rM(A.f(J.H(a,0)))},
$S:2}
A.lm.prototype={
$1(a){var t=J.O(a),s=u.N
return A.t(["name",A.mz(A.f(t.h(a,0))),"icon",A.rb(A.f(t.h(a,0)))],s,s)},
$S:110}
A.ln.prototype={
$1(a){return A.t(["birds",B.B,"cattle",B.t],u.N,u.dy)},
$S:111}
A.lo.prototype={
$1(a){return A.y(A.A(A.e(J.H(a,0))),null)},
$S:2}
A.lp.prototype={
$1(a){return A.y(A.f(J.H(a,0)),null)},
$S:2}
A.lq.prototype={
$1(a){var t=J.O(a)
return A.a6(A.e(t.h(a,0)),A.e(t.h(a,1)),null)},
$S:2}
A.lr.prototype={
$1(a){return A.rA(A.f(J.H(a,0)))},
$S:31}
A.ls.prototype={
$1(a){var t=J.O(a)
return A.X(A.e(t.h(a,0)),A.lM(t.h(a,1)))},
$S:2}
A.lt.prototype={
$1(a){return A.ab(A.e(J.H(a,0)))},
$S:2}
A.lu.prototype={
$1(a){return A.Q(A.f(J.H(a,0)))},
$S:2}
A.lw.prototype={
$1(a){var t,s,r=A.rm(A.x(A.f(J.H(a,0))))-1
if(!(r>=0&&r<7))return A.h(B.G,r)
t=B.G[r]
r=t.a
s=t.b
return $.a?r:s},
$S:2}
A.lx.prototype={
$1(a){return A.aM(A.f(J.H(a,0)),A.f($.G.h(0,"today")))},
$S:2}
A.ly.prototype={
$1(a){return A.op(A.f(J.H(a,0)))},
$S:2}
A.lz.prototype={
$1(a){var t=J.O(a)
return A.eF().bB(A.e(t.h(a,0)),A.r(t.h(a,1)))},
$S:2}
A.lA.prototype={
$1(a){var t=J.O(a)
return A.eF().bC(A.f(t.h(a,0)),A.r(t.h(a,1)))},
$S:37}
A.lB.prototype={
$1(a){return A.eF().gbD()},
$S:2}
A.lC.prototype={
$1(a){return A.oB(A.f(J.H(a,0)))},
$S:2}
A.lD.prototype={
$1(a){return A.eF().gaZ()},
$S:2}
A.lE.prototype={
$1(a){return A.oA(A.f(J.H(a,0)))},
$S:2}
A.lF.prototype={
$1(a){return A.eF().al(A.e(J.H(a,0)))},
$S:2}
A.lH.prototype={
$1(a){return A.aj(A.e(J.H(a,0)))},
$S:2}
A.lI.prototype={
$1(a){return A.aE(A.e(J.H(a,0)))},
$S:2}
A.lJ.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.f(J.H(a,0)),g=new A.j1(A.c([],u.v))
g.cb(h)
t=A.rq(B.M,g,1)
s=A.rs(new A.iZ(t,B.M,t*4+17,g))
g=u.s
h=A.c([],g)
for(r=s.a,q=s.e,p=q.length,o=r-1,n=0;n<r;++n){m=A.c([],g)
for(l=n*r,k=r<=n,j=0;j<r;++j){if(k)A.a4(A.ae(n,0,o,"row",null))
if(r<=j)A.a4(A.ae(j,0,o,"col",null))
i=l+j
if(!(i<p))return A.h(q,i)
m.push(q[i]===2?"1":"0")}h.push(B.b.b5(m))}return h},
$S:13}
A.mc.prototype={
$2(a,b){var t
A.f(a)
A.f(b)
t=$.pA().h(0,a)
t.toString
return B.y.ci(t.$1(u.j.a(B.y.cf(b,null))),null)},
$S:112};(function aliases(){var t=J.bp.prototype
t.bM=t.p
t=A.p.prototype
t.bL=t.af})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._static_1,q=hunkHelpers._instance_1u,p=hunkHelpers.installStaticTearOff
t(J,"tG","r4",113)
s(J.I.prototype,"gaC","v",11)
r(A,"tT","tV",12)
q(A.a7.prototype,"gak","I",11)
s(A.ak.prototype,"gaC","v",11)
q(A.az.prototype,"gak","I",11)
q(A.W.prototype,"gak","I",11)
q(A.bJ.prototype,"gak","I",11)
r(A,"uG","tu",46)
q(A.dc.prototype,"gak","I",11)
p(A,"ua",0,function(){return{culled:B.e,dead:B.e,moved:B.e,placed:B.e,sold:B.e}},["$5$culled$dead$moved$placed$sold"],["q0"],114,0)
p(A,"uq",0,function(){return{avgG:B.e,birds:B.e}},["$2$avgG$birds"],["qa"],115,0)
p(A,"um",0,function(){return{feedG:B.e,weightG:B.e}},["$2$feedG$weightG"],["q7"],116,0)
p(A,"uk",0,function(){return{ageDays:B.e,feedG:B.e,placed:B.e,weightG:B.e}},["$4$ageDays$feedG$placed$weightG"],["nw"],117,0)
p(A,"uc",0,function(){return{costP:B.e,weightG:B.e}},["$2$costP$weightG"],["q2"],118,0)
p(A,"uy",0,function(){return{costP:B.e,priceP:B.e}},["$2$costP$priceP"],["qd"],119,0)
p(A,"uo",0,function(){return{avgG:B.e,birds:B.e,deathPer100k:B.e,feedG:B.e,feedPriceP:B.e,gainG:B.e,otherP:B.e,priceTodayP:B.e,priceTomorrowP:B.e}},["$9$avgG$birds$deathPer100k$feedG$feedPriceP$gainG$otherP$priceTodayP$priceTomorrowP"],["nx"],120,0)
p(A,"up",0,function(){return{eggs:B.e,hens:B.e}},["$2$eggs$hens"],["q9"],121,0)
p(A,"un",0,function(){return{eggs:B.e,feedG:B.e,feedPriceP:B.e,hens:B.e}},["$4$eggs$feedG$feedPriceP$hens"],["q8"],122,0)
p(A,"uj",0,function(){return{eggs:B.e,feedP:B.e,otherP:B.e,rearP:B.e}},["$4$eggs$feedP$otherP$rearP"],["mh"],123,0)
p(A,"uw",0,function(){return{costP:B.e,days:B.e,endP:B.e,months:B.e}},["$4$costP$days$endP$months"],["nD"],124,0)
p(A,"uu",0,function(){return{part:B.e,whole:B.e}},["$2$part$whole"],["qb"],125,0)
p(A,"uh",0,function(){return{apart:B.e,before:B.e,need:B.e,now:B.e}},["$4$apart$before$need$now"],["nv"],126,0)
p(A,"ul",0,function(){return{baseFatX100:B.e,baseP:B.e,fatX100:B.e,stepP:B.e}},["$4$baseFatX100$baseP$fatX100$stepP"],["q6"],127,0)
p(A,"ub",0,function(){return{cycleDays:B.e,dryDays:B.e,gestationDays:B.e,served:B.e}},["$4$cycleDays$dryDays$gestationDays$served"],["q1"],128,0)
p(A,"ut",0,function(){return{calved:B.e,goal:B.e,served:null,today:B.e}},["$4$calved$goal$served$today"],["nB"],129,0)
p(A,"us",0,function(){return{cycleDays:B.e,from:B.e,last:B.e}},["$3$cycleDays$from$last"],["mi"],130,0)
p(A,"uz",0,function(){return{minute:B.e,seen:B.e}},["$2$minute$seen"],["qe"],131,0)
p(A,"uA",0,function(){return{girthCm:B.e,lengthCm:B.e}},["$2$girthCm$lengthCm"],["qg"],132,0)
p(A,"uf",0,function(){return{days:B.e,fromG:B.e,toG:B.e}},["$3$days$fromG$toG"],["nu"],133,0)
p(A,"ur",0,function(){return{day:B.e,month:B.e,year:B.e}},["$3$day$month$year"],["nz"],134,0)
p(A,"ug",0,function(){return{perDay:B.e,stock:B.e}},["$2$perDay$stock"],["q4"],135,0)
p(A,"u9",0,function(){return{priceP:B.e,qty:B.e}},["$2$priceP$qty"],["pZ"],136,0)
p(A,"ud",0,function(){return{cashP:B.e,creditP:B.e,days:B.e}},["$3$cashP$creditP$days"],["nt"],137,0)
p(A,"uv",0,function(){return{fixedG:B.e,milkMl:B.e,per100kgG:B.e,perLitreG:B.e,pregnant:B.e,pregnantG:B.e,weightG:B.e}},["$7$fixedG$milkMl$per100kgG$perLitreG$pregnant$pregnantG$weightG"],["nC"],138,0)
p(A,"uD",0,function(){return{days:B.e,lastDose:B.e}},["$2$days$lastDose"],["dS"],139,0)
p(A,"ux",0,function(){return{days:B.e,lastDose:B.e,today:B.e}},["$3$days$lastDose$today"],["qc"],140,0)
p(A,"ue",0,function(){return{birds:B.e,capacity:B.e,lengthCm:B.e,sqftX100:B.e,widthCm:B.e}},["$5$birds$capacity$lengthCm$sqftX100$widthCm"],["q3"],141,0)
p(A,"uC",0,function(){return{least:B.e,times:B.e,value:B.e,yesterday:B.e}},["$4$least$times$value$yesterday"],["qi"],142,0)
p(A,"u8",0,function(){return{on:B.e,placedOn:B.e}},["$2$on$placedOn"],["pX"],143,0)
p(A,"ui",0,function(){return{utcSeconds:B.e}},["$1$utcSeconds"],["q5"],144,0)
p(A,"uB",0,function(){return{lastServerSeconds:B.e,phoneSeconds:B.e}},["$2$lastServerSeconds$phoneSeconds"],["qh"],96,0)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.J,null)
r(A.J,[A.mx,J.e3,A.cV,J.b5,A.p,A.cq,A.Z,A.i,A.ji,A.l,A.cL,A.aF,A.d_,A.cy,A.d7,A.cP,A.av,A.b8,A.bv,A.be,A.R,A.bJ,A.cr,A.bS,A.bt,A.e5,A.bm,A.jT,A.iR,A.k8,A.W,A.it,A.cJ,A.bI,A.bH,A.bG,A.df,A.d8,A.cY,A.eD,A.jZ,A.kb,A.aU,A.ez,A.k9,A.dE,A.eB,A.bT,A.de,A.dK,A.dV,A.dX,A.k5,A.kc,A.af,A.b6,A.bC,A.k0,A.ed,A.cW,A.k1,A.fM,A.e2,A.V,A.bL,A.bO,A.k,A.N,A.d2,A.iY,A.cR,A.ek,A.ei,A.ej,A.ig,A.j1,A.el,A.iZ,A.cS,A.em])
r(J.e3,[J.cC,J.cE,J.cG,J.c7,J.c8,J.c6,J.bo])
r(J.cG,[J.bp,J.I,A.bK,A.cN])
r(J.bp,[J.ee,J.bQ,J.b9])
s(J.e4,A.cV)
s(J.ih,J.I)
r(J.c6,[J.cD,J.e6])
r(A.p,[A.bw,A.M,A.ba,A.D,A.bP,A.d6,A.br,A.cA,A.bR,A.eu,A.eC,A.ch])
r(A.bw,[A.bB,A.dL])
s(A.db,A.bB)
s(A.da,A.dL)
s(A.ay,A.da)
r(A.Z,[A.cI,A.d1,A.e7,A.et,A.en,A.ey,A.cH,A.dP,A.aZ,A.ec,A.d5,A.er,A.cX,A.dW])
s(A.cc,A.i)
s(A.c4,A.cc)
r(A.M,[A.aa,A.cx,A.a8,A.a9,A.a_,A.dd])
r(A.aa,[A.cZ,A.aT,A.bc,A.eA])
s(A.cv,A.ba)
s(A.cw,A.bP)
s(A.cu,A.cA)
r(A.R,[A.aq,A.aH,A.ag])
r(A.aq,[A.w,A.di,A.dj,A.dk,A.bV,A.dl,A.dm,A.bx,A.bi,A.bW,A.cd,A.dn])
r(A.aH,[A.aW,A.dp,A.dq,A.dr,A.ds,A.ce,A.u,A.b2])
r(A.ag,[A.b3,A.Y,A.cf,A.dt,A.du,A.dv,A.dw,A.dx,A.dy,A.bX,A.dz,A.dA,A.cg,A.dB,A.dC])
s(A.ci,A.bJ)
s(A.d4,A.ci)
s(A.cs,A.d4)
s(A.a7,A.cr)
r(A.bt,[A.ct,A.dD])
s(A.ak,A.ct)
r(A.bm,[A.dU,A.dT,A.eq,A.m8,A.ma,A.iu,A.k3,A.jY,A.fr,A.fs,A.eO,A.im,A.ip,A.iq,A.f3,A.eZ,A.j9,A.jb,A.j7,A.j8,A.j5,A.ff,A.fn,A.fo,A.fg,A.fh,A.fi,A.fj,A.fp,A.fd,A.eU,A.eV,A.eX,A.eW,A.f7,A.f8,A.f9,A.fa,A.fu,A.fv,A.fx,A.fy,A.fB,A.fC,A.m4,A.fQ,A.fR,A.fS,A.h2,A.hd,A.ho,A.hp,A.hq,A.hr,A.hs,A.ht,A.fT,A.fU,A.fV,A.fW,A.fX,A.fY,A.fZ,A.h_,A.h0,A.h1,A.h3,A.h4,A.h5,A.h6,A.h7,A.h8,A.h9,A.ha,A.hb,A.hc,A.he,A.hf,A.hg,A.hh,A.hi,A.hj,A.hk,A.hl,A.hm,A.hn,A.fN,A.hu,A.hv,A.hw,A.hx,A.hy,A.fP,A.fO,A.hD,A.i1,A.hF,A.hX,A.hK,A.i6,A.i5,A.hM,A.hN,A.hT,A.hR,A.hV,A.hS,A.hG,A.id,A.i8,A.i9,A.ic,A.ib,A.iJ,A.iL,A.iM,A.iN,A.iO,A.iK,A.iE,A.iF,A.iH,A.iI,A.jG,A.m1,A.m0,A.fL,A.fJ,A.fG,A.fH,A.fI,A.jn,A.jv,A.jm,A.js,A.jr,A.jo,A.jp,A.jt,A.jA,A.jw,A.jC,A.jx,A.jf,A.jh,A.jg,A.jL,A.jM,A.jO,A.jP,A.jQ,A.jS,A.jJ,A.j_,A.lQ,A.kf,A.kg,A.kh,A.ks,A.kD,A.kO,A.kZ,A.l9,A.lk,A.lv,A.lG,A.ki,A.kj,A.kk,A.kl,A.km,A.kn,A.ko,A.kp,A.kq,A.kr,A.kt,A.ku,A.kv,A.kw,A.kx,A.ky,A.kz,A.kA,A.kB,A.kC,A.kE,A.kF,A.kG,A.kH,A.kI,A.kJ,A.kK,A.kL,A.kM,A.kN,A.kP,A.kQ,A.kR,A.kS,A.kT,A.kU,A.kV,A.kW,A.kX,A.kY,A.l_,A.l0,A.l1,A.l2,A.l3,A.l4,A.l5,A.l6,A.l7,A.lL,A.l8,A.lK,A.la,A.lb,A.lc,A.ld,A.le,A.lf,A.lg,A.lh,A.li,A.lj,A.ll,A.lm,A.ln,A.lo,A.lp,A.lq,A.lr,A.ls,A.lt,A.lu,A.lw,A.lx,A.ly,A.lz,A.lA,A.lB,A.lC,A.lD,A.lE,A.lF,A.lH,A.lI,A.lJ])
r(A.dU,[A.iW,A.ii,A.m9,A.iw,A.k6,A.jX,A.lZ,A.iQ,A.eP,A.eQ,A.eR,A.eS,A.eT,A.iU,A.ft,A.ir,A.is,A.io,A.f_,A.f0,A.f1,A.f2,A.jd,A.ja,A.jc,A.j6,A.fl,A.fm,A.fk,A.fe,A.eY,A.f4,A.f5,A.fb,A.f6,A.fw,A.fD,A.fz,A.fA,A.m3,A.m5,A.hz,A.hW,A.hJ,A.hL,A.i_,A.hQ,A.i7,A.hY,A.hO,A.ia,A.iP,A.iB,A.iC,A.iD,A.iG,A.ix,A.iA,A.iy,A.jH,A.j4,A.fK,A.fE,A.jk,A.ju,A.jB,A.jz,A.jy,A.jN,A.jR,A.jI,A.jK,A.lR,A.lS,A.lT,A.lU,A.lV,A.lW,A.lX,A.lY,A.mc])
s(A.cQ,A.d1)
r(A.eq,[A.eo,A.c3])
r(A.W,[A.az,A.dc])
r(A.cN,[A.ea,A.bb])
s(A.dg,A.bb)
s(A.dh,A.dg)
s(A.cM,A.dh)
r(A.cM,[A.eb,A.cO])
s(A.dF,A.ey)
s(A.bh,A.dD)
s(A.e8,A.cH)
s(A.ij,A.dV)
r(A.dX,[A.il,A.ik,A.jV])
s(A.k4,A.k5)
r(A.aZ,[A.cT,A.e0])
r(A.dT,[A.iV,A.m2,A.hA,A.hI,A.hZ,A.hP,A.i3,A.i4,A.hU,A.iz,A.fF,A.jq,A.iX,A.lN,A.ke])
r(A.k0,[A.j0,A.c9])
t(A.cc,A.bv)
t(A.dL,A.i)
t(A.dg,A.i)
t(A.dh,A.b8)
t(A.ci,A.dK)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",S:"double",am:"num",d:"String",z:"bool",bL:"Null",q:"List",J:"Object",n:"Map",aD:"JSObject"},mangledNames:{},types:["N(n<d,@>)","z(n<d,@>)","d(q<@>)","n<d,@>(q<@>)","b(b,b)","b(n<d,@>,n<d,@>)","q<n<d,@>>(q<@>)","z(d)","z(b,b)","b(b,n<d,@>)","b(d)","z(J?)","d(b1)","q<d>(q<@>)","q<n<d,d>>(q<@>)","n<d,@>()","b?(n<d,@>)","n<d,J?>(q<@>)","b?(d)","z(n<@,@>)","b(+amountP,birds,weightG(b,b,b))","S(+holds,id,mostX10,priceP(n<d,b>,d,b?,b))","z(b)","b(n<d,@>)","b(b,d)","d?(d)","d(d)","z(k)","q<n<d,@>>()","n<d,J>(q<@>)","z(V<@,@>)","b?(q<@>)","b(+holds,id,mostX10,priceP(n<d,b>,d,b?,b))","S(S,S)","~(d,b)","b(+on,p(d,b),+on,p(d,b))","z(q<@>)","b(q<@>)","b(d?)","b(V<@,@>,V<@,@>)","~(cb,@)","q<n<d,J?>>(q<@>)","n<d,@>?(q<@>)","~(J?,J?)","@(d)","q<n<d,J>>(q<@>)","@(@)","V<d,b>(V<d,b>,V<d,b>)","b(al<d>)","+value,what(d,d)(d,d,d)","+fails,grams,holds,kgP,unknown(q<d>,n<d,b>,n<d,b>,b,q<d>)(q<d>)","q<S>?(q<S>,n<d,b>,n<d,b>)","~(S(+holds,id,mostX10,priceP(n<d,b>,d,b?,b)),S)","@(@,d)","z(d,b)","b(b(+holds,id,mostX10,priceP(n<d,b>,d,b?,b)))","z(+holds,id,mostX10,priceP(n<d,b>,d,b?,b))","al<d>(+holds,id,mostX10,priceP(n<d,b>,d,b?,b))","al<d>(al<d>,al<d>)","~(d,@)","b?(b,d{times:b})","z(q<S>,b)","S()","d(d,d?)","b(+day,key,time,title(d,d,d,d),+day,key,time,title(d,d,d,d))","z(+day,key,time,title(d,d,d,d))","d?(d,J?)","d(p<d?>)","b(b,@)","+icon,title,under(d,d,d)()","+icon,title,under,value(d,d,d?,d?)(d,p<d?>[d?])","d?()","b(n<@,@>?,d)","b?(d,d)","q<b?>(b?(d))","b(n<@,@>,n<@,@>)","am(am,b)","~(d,d{about:d?,more:n<d,@>,n:b?,time:d?})","z(+day,min(b,b?))","+day,min(b,b?)(+day,min(b,b?),+day,min(b,b?))","d(n<d,@>)","q<b?>()","b(b)","n<d,J>()","bL(q<@>)","b?(q<n<d,@>>,b?(n<d,@>))","J?(q<@>)","+day,fcrX100,grams,noLossP,weighed(b,b?,b,b?,z)()","b(V<d,b>,V<d,b>)","b?(n<d,@>,d)","b(p<n<d,@>>,d)","+stop,words(z,d)()","d(b)","n<d,@>(n<d,@>)","b?(p<b>)","n<d,n<d,@>>()","b({lastServerSeconds!b,phoneSeconds!b})","~(d?,d,d[d?])","n<d,b?>(q<@>)","b(+(b,n<d,@>),+(b,n<d,@>))","d?(q<@>)","@(q<@>)","q<q<S>>(q<@>)","n<d,q<J>>(q<@>)","n<d,d?>(q<@>)","n<d,d>()","bl(bl,b)","q<n<d,@>>(q<+on,p(d,b)>)","n<d,J>?(q<@>)","n<d,b>(J?)","n<d,d>(q<@>)","n<d,q<d>>(q<@>)","d(d,d)","b(@,@)","b({culled!b,dead!b,moved!b,placed!b,sold!b})","b({avgG!b,birds!b})","b?({feedG!b,weightG!b})","b?({ageDays!b,feedG!b,placed!b,weightG!b})","b?({costP!b,weightG!b})","d({costP!b,priceP!b})","+advice,gainP(d,b)({avgG!b,birds!b,deathPer100k!b,feedG!b,feedPriceP!b,gainG!b,otherP!b,priceTodayP!b,priceTomorrowP!b})","b?({eggs!b,hens!b})","b?({eggs!b,feedG!b,feedPriceP!b,hens!b})","b?({eggs!b,feedP!b,otherP!b,rearP!b})","b({costP!b,days!b,endP!b,months!b})","b?({part!b,whole!b})","b?({apart!b,before!b,need!b,now!b})","b({baseFatX100!b,baseP!b,fatX100!b,stepP!b})","+calving,dryOff,returnCheck(d,d,d)({cycleDays!b,dryDays!b,gestationDays!b,served!d})","+lost,open(b,b)({calved!d,goal!b,served:d?,today!d})","d({cycleDays!b,from!d,last!d})","+minute,on(b,d)({minute!b,seen!d})","b({girthCm!b,lengthCm!b})","b?({days!b,fromG!b,toG!b})","d({day!b,month!b,year!b})","b?({perDay!b,stock!b})","b({priceP!b,qty!b})","+extraP,percentX10,yearPercent(b,b?,b?)({cashP!b,creditP!b,days!b})","b?({fixedG!b,milkMl!b,per100kgG!b,perLitreG!b,pregnant!z,pregnantG!b,weightG!b?})","+freeFrom,heldThrough,known(d?,d?,z)({days!b?,lastDose!d})","z({days!b?,lastDose!d,today!d})","z({birds!b,capacity!b?,lengthCm!b?,sqftX100!b?,widthCm!b?})","z({least!b,times!b,value!b,yesterday!b?})","b({on!d,placedOn!d})","d({utcSeconds!b})","n<d,b>(q<@>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.w&&a.b(c.a)&&b.b(c.b),"2;advice,gainP":(a,b)=>c=>c instanceof A.di&&a.b(c.a)&&b.b(c.b),"2;books,shelf":(a,b)=>c=>c instanceof A.dj&&a.b(c.a)&&b.b(c.b),"2;day,grams":(a,b)=>c=>c instanceof A.dk&&a.b(c.a)&&b.b(c.b),"2;day,min":(a,b)=>c=>c instanceof A.bV&&a.b(c.a)&&b.b(c.b),"2;lost,open":(a,b)=>c=>c instanceof A.dl&&a.b(c.a)&&b.b(c.b),"2;minute,on":(a,b)=>c=>c instanceof A.dm&&a.b(c.a)&&b.b(c.b),"2;on,p":(a,b)=>c=>c instanceof A.bx&&a.b(c.a)&&b.b(c.b),"2;places,unit":(a,b)=>c=>c instanceof A.bi&&a.b(c.a)&&b.b(c.b),"2;stop,words":(a,b)=>c=>c instanceof A.bW&&a.b(c.a)&&b.b(c.b),"2;value,what":(a,b)=>c=>c instanceof A.cd&&a.b(c.a)&&b.b(c.b),"2;x,y":(a,b)=>c=>c instanceof A.dn&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.aW&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;amountP,birds,weightG":(a,b,c)=>d=>d instanceof A.dp&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;buy,packs,total":(a,b,c)=>d=>d instanceof A.dq&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;calving,dryOff,returnCheck":(a,b,c)=>d=>d instanceof A.dr&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;extraP,percentX10,yearPercent":(a,b,c)=>d=>d instanceof A.ds&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;freeFrom,heldThrough,known":(a,b,c)=>d=>d instanceof A.ce&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,title,under":(a,b,c)=>d=>d instanceof A.u&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,value,words":(a,b,c)=>d=>d instanceof A.b2&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.b3&&A.aB(a,b.a),"4;about,icon,title,type":a=>b=>b instanceof A.Y&&A.aB(a,b.a),"4;average,changeX10,estimated,signal":a=>b=>b instanceof A.cf&&A.aB(a,b.a),"4;day,key,time,title":a=>b=>b instanceof A.dt&&A.aB(a,b.a),"4;differenceP,onlyOurs,onlyTheirs,pairs":a=>b=>b instanceof A.du&&A.aB(a,b.a),"4;differenceP,onlyOurs,onlyTheirs,same":a=>b=>b instanceof A.dv&&A.aB(a,b.a),"4;endP,lowOn,lowP,shortOn":a=>b=>b instanceof A.dw&&A.aB(a,b.a),"4;given,icon,type,words":a=>b=>b instanceof A.dx&&A.aB(a,b.a),"4;holds,id,mostX10,priceP":a=>b=>b instanceof A.dy&&A.aB(a,b.a),"4;icon,title,under,value":a=>b=>b instanceof A.bX&&A.aB(a,b.a),"5;check,cycle,dry,gestation,wait":a=>b=>b instanceof A.dz&&A.aB(a,b.a),"5;day,fcrX100,grams,noLossP,weighed":a=>b=>b instanceof A.dA&&A.aB(a,b.a),"5;fails,grams,holds,kgP,unknown":a=>b=>b instanceof A.cg&&A.aB(a,b.a),"6;leftP,oldestOn,over90,to30,to60,to90":a=>b=>b instanceof A.dB&&A.aB(a,b.a),"7;birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG":a=>b=>b instanceof A.dC&&A.aB(a,b.a)}}
A.tg(v.typeUniverse,JSON.parse('{"b9":"bp","ee":"bp","bQ":"bp","vd":"bK","cC":{"z":[],"ap":[]},"cE":{"ap":[]},"cG":{"aD":[]},"bp":{"aD":[]},"I":{"q":["1"],"M":["1"],"aD":[],"p":["1"]},"e4":{"cV":[]},"ih":{"I":["1"],"q":["1"],"M":["1"],"aD":[],"p":["1"]},"b5":{"T":["1"]},"c6":{"S":[],"am":[],"at":["am"]},"cD":{"S":[],"b":[],"am":[],"at":["am"],"ap":[]},"e6":{"S":[],"am":[],"at":["am"],"ap":[]},"bo":{"d":[],"at":["d"],"iT":[],"ap":[]},"bw":{"p":["2"]},"cq":{"T":["2"]},"bB":{"bw":["1","2"],"p":["2"],"p.E":"2"},"db":{"bB":["1","2"],"bw":["1","2"],"M":["2"],"p":["2"],"p.E":"2"},"da":{"i":["2"],"q":["2"],"bw":["1","2"],"M":["2"],"p":["2"]},"ay":{"da":["1","2"],"i":["2"],"q":["2"],"bw":["1","2"],"M":["2"],"p":["2"],"i.E":"2","p.E":"2"},"cI":{"Z":[]},"c4":{"i":["b"],"bv":["b"],"q":["b"],"M":["b"],"p":["b"],"i.E":"b","bv.E":"b"},"M":{"p":["1"]},"aa":{"M":["1"],"p":["1"]},"cZ":{"aa":["1"],"M":["1"],"p":["1"],"aa.E":"1","p.E":"1"},"l":{"T":["1"]},"ba":{"p":["2"],"p.E":"2"},"cv":{"ba":["1","2"],"M":["2"],"p":["2"],"p.E":"2"},"cL":{"T":["2"]},"aT":{"aa":["2"],"M":["2"],"p":["2"],"aa.E":"2","p.E":"2"},"D":{"p":["1"],"p.E":"1"},"aF":{"T":["1"]},"bP":{"p":["1"],"p.E":"1"},"cw":{"bP":["1"],"M":["1"],"p":["1"],"p.E":"1"},"d_":{"T":["1"]},"cx":{"M":["1"],"p":["1"],"p.E":"1"},"cy":{"T":["1"]},"d6":{"p":["1"],"p.E":"1"},"d7":{"T":["1"]},"br":{"p":["1"],"p.E":"1"},"cP":{"T":["1"]},"cA":{"p":["+(b,1)"],"p.E":"+(b,1)"},"cu":{"cA":["1"],"M":["+(b,1)"],"p":["+(b,1)"],"p.E":"+(b,1)"},"av":{"T":["+(b,1)"]},"cc":{"i":["1"],"bv":["1"],"q":["1"],"M":["1"],"p":["1"]},"bc":{"aa":["1"],"M":["1"],"p":["1"],"aa.E":"1","p.E":"1"},"be":{"cb":[]},"w":{"aq":[],"R":[]},"di":{"aq":[],"R":[]},"dj":{"aq":[],"R":[]},"dk":{"aq":[],"R":[]},"bV":{"aq":[],"R":[]},"dl":{"aq":[],"R":[]},"dm":{"aq":[],"R":[]},"bx":{"aq":[],"R":[]},"bi":{"aq":[],"R":[]},"bW":{"aq":[],"R":[]},"cd":{"aq":[],"R":[]},"dn":{"aq":[],"R":[]},"aW":{"aH":[],"R":[]},"dp":{"aH":[],"R":[]},"dq":{"aH":[],"R":[]},"dr":{"aH":[],"R":[]},"ds":{"aH":[],"R":[]},"ce":{"aH":[],"R":[]},"u":{"aH":[],"R":[]},"b2":{"aH":[],"R":[]},"b3":{"ag":[],"R":[]},"Y":{"ag":[],"R":[]},"cf":{"ag":[],"R":[]},"dt":{"ag":[],"R":[]},"du":{"ag":[],"R":[]},"dv":{"ag":[],"R":[]},"dw":{"ag":[],"R":[]},"dx":{"ag":[],"R":[]},"dy":{"ag":[],"R":[]},"bX":{"ag":[],"R":[]},"dz":{"ag":[],"R":[]},"dA":{"ag":[],"R":[]},"cg":{"ag":[],"R":[]},"dB":{"ag":[],"R":[]},"dC":{"ag":[],"R":[]},"cs":{"d4":["1","2"],"ci":["1","2"],"bJ":["1","2"],"dK":["1","2"],"n":["1","2"]},"cr":{"n":["1","2"]},"a7":{"cr":["1","2"],"n":["1","2"]},"bR":{"p":["1"],"p.E":"1"},"bS":{"T":["1"]},"ct":{"bt":["1"],"al":["1"],"M":["1"],"p":["1"]},"ak":{"ct":["1"],"bt":["1"],"al":["1"],"M":["1"],"p":["1"]},"e5":{"o3":[]},"cQ":{"Z":[]},"e7":{"Z":[]},"et":{"Z":[]},"bm":{"bF":[]},"dT":{"bF":[]},"dU":{"bF":[]},"eq":{"bF":[]},"eo":{"bF":[]},"c3":{"bF":[]},"en":{"Z":[]},"az":{"W":["1","2"],"o8":["1","2"],"n":["1","2"],"W.K":"1","W.V":"2"},"a8":{"M":["1"],"p":["1"],"p.E":"1"},"cJ":{"T":["1"]},"a9":{"M":["1"],"p":["1"],"p.E":"1"},"bI":{"T":["1"]},"a_":{"M":["V<1,2>"],"p":["V<1,2>"],"p.E":"V<1,2>"},"bH":{"T":["V<1,2>"]},"aq":{"R":[]},"aH":{"R":[]},"ag":{"R":[]},"bG":{"rv":[],"iT":[]},"df":{"cU":[],"b1":[]},"eu":{"p":["cU"],"p.E":"cU"},"d8":{"T":["cU"]},"cY":{"b1":[]},"eC":{"p":["b1"],"p.E":"b1"},"eD":{"T":["b1"]},"bK":{"aD":[],"ap":[]},"cN":{"aD":[]},"ea":{"aD":[],"ap":[]},"bb":{"cF":["1"],"aD":[]},"cM":{"i":["b"],"bb":["b"],"q":["b"],"cF":["b"],"M":["b"],"aD":[],"p":["b"],"b8":["b"]},"eb":{"mO":[],"i":["b"],"bb":["b"],"q":["b"],"cF":["b"],"M":["b"],"aD":[],"p":["b"],"b8":["b"],"ap":[],"i.E":"b","b8.E":"b"},"cO":{"mP":[],"i":["b"],"bb":["b"],"q":["b"],"cF":["b"],"M":["b"],"aD":[],"p":["b"],"b8":["b"],"ap":[],"i.E":"b","b8.E":"b"},"ey":{"Z":[]},"dF":{"Z":[]},"dE":{"T":["1"]},"ch":{"p":["1"],"p.E":"1"},"bh":{"dD":["1"],"bt":["1"],"al":["1"],"M":["1"],"p":["1"]},"bT":{"T":["1"]},"i":{"q":["1"],"M":["1"],"p":["1"]},"W":{"n":["1","2"]},"dd":{"M":["2"],"p":["2"],"p.E":"2"},"de":{"T":["2"]},"bJ":{"n":["1","2"]},"d4":{"ci":["1","2"],"bJ":["1","2"],"dK":["1","2"],"n":["1","2"]},"bt":{"al":["1"],"M":["1"],"p":["1"]},"dD":{"bt":["1"],"al":["1"],"M":["1"],"p":["1"]},"dc":{"W":["d","@"],"n":["d","@"],"W.K":"d","W.V":"@"},"eA":{"aa":["d"],"M":["d"],"p":["d"],"aa.E":"d","p.E":"d"},"cH":{"Z":[]},"e8":{"Z":[]},"bl":{"at":["bl"]},"b6":{"at":["b6"]},"S":{"am":[],"at":["am"]},"bC":{"at":["bC"]},"b":{"am":[],"at":["am"]},"q":{"M":["1"],"p":["1"]},"am":{"at":["am"]},"cU":{"b1":[]},"al":{"M":["1"],"p":["1"]},"d":{"at":["d"],"iT":[]},"af":{"bl":[],"at":["bl"]},"dP":{"Z":[]},"d1":{"Z":[]},"aZ":{"Z":[]},"cT":{"Z":[]},"e0":{"Z":[]},"ec":{"Z":[]},"d5":{"Z":[]},"er":{"Z":[]},"cX":{"Z":[]},"dW":{"Z":[]},"ed":{"Z":[]},"cW":{"Z":[]},"e2":{"Z":[]},"bO":{"rN":[]},"cR":{"bM":[]},"ek":{"bM":[]},"ei":{"bM":[]},"ej":{"bM":[]},"mP":{"q":["b"],"M":["b"],"p":["b"]},"mO":{"q":["b"],"M":["b"],"p":["b"]}}'))
A.tf(v.typeUniverse,JSON.parse('{"cc":1,"dL":2,"bb":1,"dV":2,"dX":2}'))
var u=(function rtii(){var t=A.aO
return{f4:t("k"),dG:t("bl"),cg:t("ay<b?,b>"),e8:t("c4"),gb:t("at<@>"),gF:t("cs<cb,@>"),aJ:t("a7<d,d>"),w:t("a7<d,b>"),O:t("ak<d>"),df:t("b6"),fu:t("bC"),U:t("M<@>"),bU:t("Z"),_:t("bF"),c4:t("o3"),eo:t("p<n<d,@>>"),R:t("p<@>"),hb:t("p<b>"),eO:t("p<d?>"),M:t("I<k>"),gT:t("I<q<n<d,@>>>"),gy:t("I<q<S>>"),gP:t("I<q<@>>"),p:t("I<q<b>>"),J:t("I<n<d,J>>"),o:t("I<n<d,d>>"),X:t("I<n<d,@>>"),d:t("I<n<d,J?>>"),fy:t("I<n<d,d?>>"),e3:t("I<J>"),v:t("I<bM>"),fh:t("I<em>"),gQ:t("I<+books,shelf(q<d>,d)>"),L:t("I<+(d,d)>"),e:t("I<+on,p(d,b)>"),cI:t("I<+value,what(d,d)>"),cr:t("I<+stop,words(z,d)>"),fD:t("I<+(S,S)>"),cZ:t("I<+x,y(S,S)>"),aV:t("I<+(b,n<d,@>)>"),dA:t("I<+day,grams(b,b)>"),b1:t("I<+day,min(b,b?)>"),fa:t("I<+(q<S>,S,z)>"),ae:t("I<+amountP,birds,weightG(b,b,b)>"),h:t("I<+icon,value,words(d?,d,d)>"),g7:t("I<+given,icon,type,words(n<d,@>,d,d,d)>"),dY:t("I<+holds,id,mostX10,priceP(n<d,b>,d,b?,b)>"),i:t("I<+(d,d,d,n<d,@>)>"),gd:t("I<+day,key,time,title(d,d,d,d)>"),f3:t("I<+day,fcrX100,grams,noLossP,weighed(b,b?,b,b?,z)>"),s:t("I<d>"),n:t("I<S>"),q:t("I<@>"),t:t("I<b>"),m:t("I<d?>"),k:t("I<b?>"),T:t("cE"),r:t("aD"),cj:t("b9"),aU:t("cF<@>"),cV:t("az<d,@>"),aa:t("az<cb,@>"),D:t("q<n<d,@>>"),ew:t("q<J>"),ce:t("q<+on,p(d,b)>"),ab:t("q<+day,min(b,b?)>"),dy:t("q<d>"),dg:t("q<S>"),j:t("q<@>"),bW:t("q<b>"),l:t("V<d,b>"),b:t("V<@,@>"),P:t("n<d,@>"),g6:t("n<d,b>"),f:t("n<@,@>"),bZ:t("n<d,n<d,@>>"),hc:t("br<d>"),gU:t("br<b>"),a:t("bL"),K:t("J"),fl:t("vh"),bQ:t("+()"),eq:t("+advice,gainP(d,b)"),x:t("+on,p(d,b)"),a6:t("+(S,S)"),dU:t("+(b,n<d,@>)"),eB:t("+day,min(b,b?)"),bP:t("+lost,open(b,b)"),gk:t("+minute,on(b,d)"),G:t("+(J?,J?)"),cs:t("+(q<S>,S,z)"),a5:t("+calving,dryOff,returnCheck(d,d,d)"),B:t("+amountP,birds,weightG(b,b,b)"),dX:t("+extraP,percentX10,yearPercent(b,b?,b?)"),fc:t("+freeFrom,heldThrough,known(d?,d?,z)"),Z:t("+holds,id,mostX10,priceP(n<d,b>,d,b?,b)"),C:t("+day,key,time,title(d,d,d,d)"),F:t("cU"),bJ:t("bc<d>"),cq:t("al<d>"),N:t("d"),V:t("d(b1)"),E:t("cb"),dm:t("ap"),ak:t("bQ"),dq:t("D<n<d,@>>"),gn:t("d6<b>"),cl:t("af"),y:t("z"),h1:t("z(n<d,@>)"),W:t("S"),c1:t("S(+holds,id,mostX10,priceP(n<d,b>,d,b?,b))"),z:t("@"),fO:t("@()"),S:t("b"),eC:t("b(+holds,id,mostX10,priceP(n<d,b>,d,b?,b))"),eH:t("nQ<bL>?"),an:t("aD?"),g:t("q<@>?"),eg:t("q<b>?"),c9:t("n<d,@>?"),Y:t("n<@,@>?"),Q:t("J?"),u:t("d?"),A:t("d(b1)?"),c:t("eB?"),fQ:t("z?"),cD:t("S?"),I:t("b?"),b5:t("b?(n<d,@>)"),ck:t("b?(d)"),e6:t("am?"),H:t("am"),cA:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a_=J.e3.prototype
B.b=J.I.prototype
B.a0=J.cC.prototype
B.a=J.cD.prototype
B.A=J.c6.prototype
B.f=J.bo.prototype
B.a1=J.b9.prototype
B.a2=J.cG.prototype
B.j=A.cO.prototype
B.L=J.ee.prototype
B.v=J.bQ.prototype
B.S=new A.cy(A.aO("cy<0&>"))
B.r=new A.e2()
B.w=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.T=function() {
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
B.Y=function(getTagFallback) {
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
B.U=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.X=function(hooks) {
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
B.W=function(hooks) {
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
B.V=function(hooks) {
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
B.x=function(hooks) { return hooks; }

B.y=new A.ij()
B.Z=new A.ed()
B.l=new A.ji()
B.z=new A.jV()
B.e=new A.k8()
B.a3=new A.ik(null)
B.a4=new A.il(null)
B.B=t(["broiler","sonali","layer","cock","duck","quail","turkey","pigeon"],u.s)
B.n=t(["energy","protein","fibre","calcium","phosphorus","lysine","methionine","dry"],u.s)
B.ft=new A.w("am","06:00")
B.hd=new A.w("pm","16:00")
B.b0=t([B.ft,B.hd],u.L)
B.bk=t(["sold","calf","home","wasted","held"],u.s)
B.c4=t(["high","low","dry","pregnant","heifer","calf","fattening"],u.s)
B.b1=t([50,26],u.t)
B.bE=t([70,20],u.t)
B.aE=t([30,21],u.t)
B.bU=t([84,40],u.t)
B.a9=t([16,40],u.t)
B.bF=t([70,46],u.t)
B.aG=t([31,47],u.t)
B.b4=t([50,70],u.t)
B.bi=t([68,66],u.t)
B.aF=t([30,68],u.t)
B.bV=t([84,62],u.t)
B.a8=t([15,62],u.t)
B.bc=t([62,86],u.t)
B.aN=t([38,87],u.t)
B.c5=t([B.b1,B.bE,B.aE,B.bU,B.a9,B.bF,B.aG,B.b4,B.bi,B.aF,B.bV,B.a8,B.bc,B.aN],u.p)
B.h6=new A.w("profit_each_p",!1)
B.fX=new A.w("fcr_x100",!0)
B.fT=new A.w("death_x10",!0)
B.fW=new A.w("epef",!1)
B.fR=new A.w("cost_per_kg_p",!0)
B.fQ=new A.w("age_days",null)
B.ca=t([B.h6,B.fX,B.fT,B.fW,B.fR,B.fQ],A.aO("I<+(d,z?)>"))
B.hb=new A.w("\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","January")
B.fA=new A.w("\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","February")
B.fB=new A.w("\u09ae\u09be\u09b0\u09cd\u099a","March")
B.h_=new A.w("\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","April")
B.fp=new A.w("\u09ae\u09c7","May")
B.fK=new A.w("\u099c\u09c1\u09a8","June")
B.fz=new A.w("\u099c\u09c1\u09b2\u09be\u0987","July")
B.h8=new A.w("\u0986\u0997\u09b8\u09cd\u099f","August")
B.h3=new A.w("\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","September")
B.fZ=new A.w("\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","October")
B.fD=new A.w("\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","November")
B.fF=new A.w("\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0","December")
B.C=t([B.hb,B.fA,B.fB,B.h_,B.fp,B.fK,B.fz,B.h8,B.h3,B.fZ,B.fD,B.fF],u.L)
B.cw=t(["name","who","medicine","text","reason","seen"],u.s)
B.b5=t([50,8],u.t)
B.bg=t([68,12],u.t)
B.bS=t([83,23],u.t)
B.c0=t([92,39],u.t)
B.c2=t([93,57],u.t)
B.bW=t([85,75],u.t)
B.bG=t([70,88],u.t)
B.b7=t([51,93],u.t)
B.aJ=t([32,89],u.t)
B.aa=t([16,77],u.t)
B.bP=t([7,59],u.t)
B.bZ=t([8,40],u.t)
B.ac=t([17,23],u.t)
B.aH=t([32,12],u.t)
B.cD=t([B.b5,B.bg,B.bS,B.c0,B.c2,B.bW,B.bG,B.b7,B.aJ,B.aa,B.bP,B.bZ,B.ac,B.aH],u.p)
B.dS=t([],u.t)
B.bl=t([6,18],u.t)
B.bm=t([6,22],u.t)
B.bp=t([6,26],u.t)
B.bv=t([6,30],u.t)
B.bB=t([6,34],u.t)
B.bn=t([6,22,38],u.t)
B.bo=t([6,24,42],u.t)
B.bq=t([6,26,46],u.t)
B.bu=t([6,28,50],u.t)
B.bw=t([6,30,54],u.t)
B.bA=t([6,32,58],u.t)
B.bC=t([6,34,62],u.t)
B.br=t([6,26,46,66],u.t)
B.bs=t([6,26,48,70],u.t)
B.bt=t([6,26,50,74],u.t)
B.bx=t([6,30,54,78],u.t)
B.by=t([6,30,56,82],u.t)
B.bz=t([6,30,58,86],u.t)
B.bD=t([6,34,62,90],u.t)
B.ba=t([6,28,50,72,94],u.t)
B.dc=t([6,26,50,74,98],u.t)
B.e6=t([6,30,54,78,102],u.t)
B.cM=t([6,28,54,80,106],u.t)
B.du=t([6,32,58,84,110],u.t)
B.cu=t([6,30,58,86,114],u.t)
B.ci=t([6,34,62,90,118],u.t)
B.eI=t([6,26,50,74,98,122],u.t)
B.dO=t([6,30,54,78,102,126],u.t)
B.en=t([6,26,52,78,104,130],u.t)
B.dj=t([6,30,56,82,108,134],u.t)
B.eA=t([6,34,60,86,112,138],u.t)
B.c3=t([6,30,58,86,114,142],u.t)
B.ek=t([6,34,62,90,118,146],u.t)
B.dh=t([6,30,54,78,102,126,150],u.t)
B.dB=t([6,24,50,76,102,128,154],u.t)
B.cW=t([6,28,54,80,106,132,158],u.t)
B.dp=t([6,32,58,84,110,136,162],u.t)
B.a5=t([6,26,54,82,110,138,166],u.t)
B.cv=t([6,30,58,86,114,142,170],u.t)
B.D=t([B.dS,B.bl,B.bm,B.bp,B.bv,B.bB,B.bn,B.bo,B.bq,B.bu,B.bw,B.bA,B.bC,B.br,B.bs,B.bt,B.bx,B.by,B.bz,B.bD,B.ba,B.dc,B.e6,B.cM,B.du,B.cu,B.ci,B.eI,B.dO,B.en,B.dj,B.eA,B.c3,B.ek,B.dh,B.dB,B.cW,B.dp,B.a5,B.cv],u.p)
B.bT=t([84,34],u.t)
B.c_=t([90,45],u.t)
B.c1=t([92,57],u.t)
B.bX=t([86,68],u.t)
B.bL=t([77,77],u.t)
B.bQ=t([80,45],u.t)
B.bR=t([82,56],u.t)
B.bK=t([76,66],u.t)
B.bJ=t([72,36],u.t)
B.bH=t([71,55],u.t)
B.bj=t([68,80],u.t)
B.bf=t([66,69],u.t)
B.bM=t([78,26],u.t)
B.bh=t([68,46],u.t)
B.cO=t([B.bT,B.c_,B.c1,B.bX,B.bL,B.bQ,B.bR,B.bK,B.bJ,B.bH,B.bj,B.bf,B.bM,B.bh],u.p)
B.fY=new A.w("feed_g","feed")
B.hc=new A.w("water_ml","water")
B.fV=new A.w("eggs","eggs")
B.cR=t([B.fY,B.hc,B.fV],u.L)
B.cS=t(["fcr_x100","epef","death_x10","gain_x10","cost_per_kg_p","no_loss_price_p"],u.s)
B.t=t(["dairy","fattening","buffalo","goat","sheep"],u.s)
B.cU=t([0,1,2,3,4],u.t)
B.ak=t([1,26,19],u.t)
B.aj=t([1,26,16],u.t)
B.ai=t([1,26,13],u.t)
B.al=t([1,26,9],u.t)
B.ap=t([1,44,34],u.t)
B.ao=t([1,44,28],u.t)
B.an=t([1,44,22],u.t)
B.am=t([1,44,16],u.t)
B.ar=t([1,70,55],u.t)
B.aq=t([1,70,44],u.t)
B.ay=t([2,35,17],u.t)
B.ax=t([2,35,13],u.t)
B.ag=t([1,100,80],u.t)
B.aA=t([2,50,32],u.t)
B.az=t([2,50,24],u.t)
B.aW=t([4,25,9],u.t)
B.ah=t([1,134,108],u.t)
B.aB=t([2,67,43],u.t)
B.cy=t([2,33,15,2,34,16],u.t)
B.cp=t([2,33,11,2,34,12],u.t)
B.aC=t([2,86,68],u.t)
B.aZ=t([4,43,27],u.t)
B.aY=t([4,43,19],u.t)
B.aX=t([4,43,15],u.t)
B.aD=t([2,98,78],u.t)
B.b_=t([4,49,31],u.t)
B.df=t([2,32,14,4,33,15],u.t)
B.cX=t([4,39,13,1,40,14],u.t)
B.av=t([2,121,97],u.t)
B.dq=t([2,60,38,2,61,39],u.t)
B.e7=t([4,40,18,2,41,19],u.t)
B.ej=t([4,40,14,2,41,15],u.t)
B.aw=t([2,146,116],u.t)
B.au=t([3,58,36,2,59,37],u.t)
B.d3=t([4,36,16,4,37,17],u.t)
B.ed=t([4,36,12,4,37,13],u.t)
B.dw=t([2,86,68,2,87,69],u.t)
B.cl=t([4,69,43,1,70,44],u.t)
B.eC=t([6,43,19,2,44,20],u.t)
B.dv=t([6,43,15,2,44,16],u.t)
B.aU=t([4,101,81],u.t)
B.dA=t([1,80,50,4,81,51],u.t)
B.cF=t([4,50,22,4,51,23],u.t)
B.dJ=t([3,36,12,8,37,13],u.t)
B.e8=t([2,116,92,2,117,93],u.t)
B.cc=t([6,58,36,2,59,37],u.t)
B.cQ=t([4,46,20,6,47,21],u.t)
B.ce=t([7,42,14,4,43,15],u.t)
B.aV=t([4,133,107],u.t)
B.eq=t([8,59,37,1,60,38],u.t)
B.ew=t([8,44,20,4,45,21],u.t)
B.eF=t([12,33,11,4,34,12],u.t)
B.d_=t([3,145,115,1,146,116],u.t)
B.bO=t([4,64,40,5,65,41],u.t)
B.dW=t([11,36,16,5,37,17],u.t)
B.cY=t([11,36,12,5,37,13],u.t)
B.da=t([5,109,87,1,110,88],u.t)
B.dr=t([5,65,41,5,66,42],u.t)
B.cE=t([5,54,24,7,55,25],u.t)
B.cH=t([11,36,12,7,37,13],u.t)
B.cr=t([5,122,98,1,123,99],u.t)
B.dZ=t([7,73,45,3,74,46],u.t)
B.cZ=t([15,43,19,2,44,20],u.t)
B.cI=t([3,45,15,13,46,16],u.t)
B.d7=t([1,135,107,5,136,108],u.t)
B.a6=t([10,74,46,1,75,47],u.t)
B.dF=t([1,50,22,15,51,23],u.t)
B.ck=t([2,42,14,17,43,15],u.t)
B.dn=t([5,150,120,1,151,121],u.t)
B.cP=t([9,69,43,4,70,44],u.t)
B.d4=t([17,50,22,1,51,23],u.t)
B.e2=t([2,42,14,19,43,15],u.t)
B.cG=t([3,141,113,4,142,114],u.t)
B.eB=t([3,70,44,11,71,45],u.t)
B.cb=t([17,47,21,4,48,22],u.t)
B.aO=t([9,39,13,16,40,14],u.t)
B.cj=t([3,135,107,5,136,108],u.t)
B.cs=t([3,67,41,13,68,42],u.t)
B.el=t([15,54,24,5,55,25],u.t)
B.ex=t([15,43,15,10,44,16],u.t)
B.as=t([4,144,116,4,145,117],u.t)
B.ad=t([17,68,42],u.t)
B.c6=t([17,50,22,6,51,23],u.t)
B.d1=t([19,46,16,6,47,17],u.t)
B.cV=t([2,139,111,7,140,112],u.t)
B.ae=t([17,74,46],u.t)
B.c8=t([7,54,24,16,55,25],u.t)
B.aK=t([34,37,13],u.t)
B.dx=t([4,151,121,5,152,122],u.t)
B.dI=t([4,75,47,14,76,48],u.t)
B.cN=t([11,54,24,14,55,25],u.t)
B.a7=t([16,45,15,14,46,16],u.t)
B.et=t([6,147,117,4,148,118],u.t)
B.cC=t([6,73,45,14,74,46],u.t)
B.at=t([11,54,24,16,55,25],u.t)
B.d9=t([30,46,16,2,47,17],u.t)
B.cq=t([8,132,106,4,133,107],u.t)
B.aS=t([8,75,47,13,76,48],u.t)
B.ef=t([7,54,24,22,55,25],u.t)
B.c9=t([22,45,15,13,46,16],u.t)
B.eu=t([10,142,114,2,143,115],u.t)
B.d5=t([19,74,46,4,75,47],u.t)
B.ch=t([28,50,22,6,51,23],u.t)
B.dl=t([33,46,16,4,47,17],u.t)
B.cf=t([8,152,122,4,153,123],u.t)
B.dt=t([22,73,45,3,74,46],u.t)
B.eb=t([8,53,23,26,54,24],u.t)
B.cA=t([12,45,15,28,46,16],u.t)
B.cd=t([3,147,117,10,148,118],u.t)
B.eh=t([3,73,45,23,74,46],u.t)
B.d2=t([4,54,24,31,55,25],u.t)
B.e1=t([11,45,15,31,46,16],u.t)
B.di=t([7,146,116,7,147,117],u.t)
B.eG=t([21,73,45,7,74,46],u.t)
B.d6=t([1,53,23,37,54,24],u.t)
B.d0=t([19,45,15,26,46,16],u.t)
B.eD=t([5,145,115,10,146,116],u.t)
B.cK=t([19,75,47,10,76,48],u.t)
B.eg=t([15,54,24,25,55,25],u.t)
B.ec=t([23,45,15,25,46,16],u.t)
B.eE=t([13,145,115,3,146,116],u.t)
B.dX=t([2,74,46,29,75,47],u.t)
B.bN=t([42,54,24,1,55,25],u.t)
B.cn=t([23,45,15,28,46,16],u.t)
B.ab=t([17,145,115],u.t)
B.e3=t([10,74,46,23,75,47],u.t)
B.aT=t([10,54,24,35,55,25],u.t)
B.dH=t([19,45,15,35,46,16],u.t)
B.db=t([17,145,115,1,146,116],u.t)
B.eJ=t([14,74,46,21,75,47],u.t)
B.ct=t([29,54,24,19,55,25],u.t)
B.dY=t([11,45,15,46,46,16],u.t)
B.cm=t([13,145,115,6,146,116],u.t)
B.e_=t([14,74,46,23,75,47],u.t)
B.dL=t([44,54,24,7,55,25],u.t)
B.dV=t([59,46,16,1,47,17],u.t)
B.dK=t([12,151,121,7,152,122],u.t)
B.cx=t([12,75,47,26,76,48],u.t)
B.bY=t([39,54,24,14,55,25],u.t)
B.dM=t([22,45,15,41,46,16],u.t)
B.cJ=t([6,151,121,14,152,122],u.t)
B.af=t([6,75,47,34,76,48],u.t)
B.dU=t([46,54,24,10,55,25],u.t)
B.cB=t([2,45,15,64,46,16],u.t)
B.ev=t([17,152,122,4,153,123],u.t)
B.bI=t([29,74,46,14,75,47],u.t)
B.dE=t([49,54,24,10,55,25],u.t)
B.em=t([24,45,15,46,46,16],u.t)
B.dg=t([4,152,122,18,153,123],u.t)
B.ds=t([13,74,46,32,75,47],u.t)
B.cz=t([48,54,24,14,55,25],u.t)
B.eH=t([42,45,15,32,46,16],u.t)
B.ey=t([20,147,117,4,148,118],u.t)
B.ep=t([40,75,47,7,76,48],u.t)
B.er=t([43,54,24,22,55,25],u.t)
B.dy=t([10,45,15,67,46,16],u.t)
B.cg=t([19,148,118,6,149,119],u.t)
B.cT=t([18,75,47,31,76,48],u.t)
B.co=t([34,54,24,34,55,25],u.t)
B.cL=t([20,45,15,61,46,16],u.t)
B.k=t([B.ak,B.aj,B.ai,B.al,B.ap,B.ao,B.an,B.am,B.ar,B.aq,B.ay,B.ax,B.ag,B.aA,B.az,B.aW,B.ah,B.aB,B.cy,B.cp,B.aC,B.aZ,B.aY,B.aX,B.aD,B.b_,B.df,B.cX,B.av,B.dq,B.e7,B.ej,B.aw,B.au,B.d3,B.ed,B.dw,B.cl,B.eC,B.dv,B.aU,B.dA,B.cF,B.dJ,B.e8,B.cc,B.cQ,B.ce,B.aV,B.eq,B.ew,B.eF,B.d_,B.bO,B.dW,B.cY,B.da,B.dr,B.cE,B.cH,B.cr,B.dZ,B.cZ,B.cI,B.d7,B.a6,B.dF,B.ck,B.dn,B.cP,B.d4,B.e2,B.cG,B.eB,B.cb,B.aO,B.cj,B.cs,B.el,B.ex,B.as,B.ad,B.c6,B.d1,B.cV,B.ae,B.c8,B.aK,B.dx,B.dI,B.cN,B.a7,B.et,B.cC,B.at,B.d9,B.cq,B.aS,B.ef,B.c9,B.eu,B.d5,B.ch,B.dl,B.cf,B.dt,B.eb,B.cA,B.cd,B.eh,B.d2,B.e1,B.di,B.eG,B.d6,B.d0,B.eD,B.cK,B.eg,B.ec,B.eE,B.dX,B.bN,B.cn,B.ab,B.e3,B.aT,B.dH,B.db,B.eJ,B.ct,B.dY,B.cm,B.e_,B.dL,B.dV,B.dK,B.cx,B.bY,B.dM,B.cJ,B.af,B.dU,B.cB,B.ev,B.bI,B.dE,B.em,B.dg,B.ds,B.cz,B.eH,B.ey,B.ep,B.er,B.dy,B.cg,B.cT,B.co,B.cL],u.p)
B.dd=t(["stands","mounts","mucus","restless","bellows","swollen","less_milk","less_feed"],u.s)
B.de=t(["heat","weak","legs","belly","droppings","breathing","injury"],u.s)
B.dk=t(["eats_less","milk_less","hot","lying","limps","dung","bloat","cough","nose","mouth","skin","udder"],u.s)
B.fE=new A.w(0,0.05)
B.fO=new A.w(0.1,0.13)
B.fJ=new A.w(0.24,0.27)
B.fL=new A.w(0.4,0.25)
B.fC=new A.w(0.56,0.1)
B.h2=new A.w(0.64,0.19)
B.fo=new A.w(0.6,0.4)
B.fi=new A.w(0.66,0.62)
B.fI=new A.w(0.6,1)
B.dm=t([B.fE,B.fO,B.fJ,B.fL,B.fC,B.h2,B.fo,B.fi,B.fI],u.fD)
B.dz=t(["footbath","shoes","rats","wild_birds","fence","dead_out","water_clean","visitors"],u.s)
B.dC=t(["medicine","litter","labour","transport","power","rent","repair","fuel","vet","other"],u.s)
B.dD=t(["high","low","milk","open","dry","pregnant","heifer","calf","fattening"],u.s)
B.dG=t(["cash","bkash","nagad","bank"],u.s)
B.dN=t(["easy","helped","hard"],u.s)
B.c=t([],u.M)
B.dP=t([],u.s)
B.h=t([],u.q)
B.d=t([],u.h)
B.dQ=t([],u.i)
B.dR=t([],u.f3)
B.dT=t(["even","huddled","far","side"],u.s)
B.E=t(["good","cracked","small","dirty"],u.s)
B.fv=new A.w(0,0.1)
B.fG=new A.w(0.12,0.08)
B.fw=new A.w(0.28,0.07)
B.fN=new A.w(0.46,0.1)
B.fM=new A.w(0.64,0.17)
B.fH=new A.w(0.8,0.32)
B.h7=new A.w(0.88,0.5)
B.ha=new A.w(0.86,0.72)
B.fU=new A.w(0.78,1)
B.F=t([B.fv,B.fG,B.fw,B.fN,B.fM,B.fH,B.h7,B.ha,B.fU],u.fD)
B.e0=t(["hen","duck","quail","other"],u.s)
B.fs=new A.w("\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","Monday")
B.fS=new A.w("\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","Tuesday")
B.fu=new A.w("\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","Wednesday")
B.fn=new A.w("\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","Thursday")
B.fy=new A.w("\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","Friday")
B.fx=new A.w("\u09b6\u09a8\u09bf\u09ac\u09be\u09b0","Saturday")
B.fP=new A.w("\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","Sunday")
B.G=t([B.fs,B.fS,B.fu,B.fn,B.fy,B.fx,B.fP],u.L)
B.e5=t(["unknown","sudden","heat","crushed","weak","legs","belly","droppings","breathing","injury","predator"],u.s)
B.h0=new A.w("isolate","isolated")
B.h4=new A.w("order","arrives")
B.h9=new A.w("silage","silage")
B.h5=new A.w("plot","cut")
B.e9=t([B.h0,B.h4,B.h9,B.h5],u.L)
B.H=t(["lf","rf","lr","rr"],u.s)
B.o=t(["loss","even","profit"],u.s)
B.I=t(["meat","milk","egg"],u.s)
B.b3=t([50,50],u.t)
B.aQ=t([42,46],u.t)
B.b8=t([57,44],u.t)
B.aR=t([46,57],u.t)
B.b9=t([57,56],u.t)
B.aL=t([36,53],u.t)
B.b2=t([50,39],u.t)
B.be=t([64,51],u.t)
B.b6=t([51,65],u.t)
B.aP=t([41,63],u.t)
B.bb=t([61,64],u.t)
B.aM=t([38,40],u.t)
B.bd=t([63,39],u.t)
B.aI=t([32,60],u.t)
B.ea=t([B.b3,B.aQ,B.b8,B.aR,B.b9,B.aL,B.b2,B.be,B.b6,B.aP,B.bb,B.aM,B.bd,B.aI],u.p)
B.ee=t(["nothing"],u.s)
B.hg=new A.aW("ramadan",9,1)
B.hf=new A.aW("fitr",10,1)
B.he=new A.aW("adha",12,10)
B.ei=t([B.hg,B.hf,B.he],A.aO("I<+(d,b,b)>"))
B.es=t(["treatment_id","open"],u.s)
B.ez=t(["feed","medicine","vaccine","semen","other"],u.s)
B.eV={health:0,safety:1,store:2,money:3}
B.eo=t(["vaccines","medicines","sick","inquiry","advice","isolate","care"],u.s)
B.c7=t(["visitor","safety","power","air","waste"],u.s)
B.d8=t(["stock","recipe","ration","nutrient","order","plot","silage"],u.s)
B.e4=t(["parties","customer","loan","machine","partner","statement","own"],u.s)
B.eK=new A.a7(B.eV,[B.eo,B.c7,B.d8,B.e4],A.aO("a7<d,q<d>>"))
B.eU={piece:0,hali:1,dozen:2,tray:3}
B.J=new A.a7(B.eU,[1,4,12,30],u.w)
B.eW={temp_c10:0,humid:1,ammonia_x10:2,minutes:3,generator_min:4,diesel_ml:5,meat_days:6,milk_days:7,egg_days:8,repeat_days:9,cut_days:10,credit_days:11,months:12,morning:13,share_x100:14,most_x10:15,vials:16,per_100kg_g:17,per_litre_g:18,fixed_g:19,pregnant_g:20}
B.h1=new A.w(-100,600)
B.N=new A.w(0,100)
B.fg=new A.w(0,2000)
B.fl=new A.w(1,1440)
B.ff=new A.w(0,1440)
B.fe=new A.w(0,1e6)
B.u=new A.w(0,400)
B.fq=new A.w(7,1100)
B.fr=new A.w(7,400)
B.fj=new A.w(1,1000)
B.fm=new A.w(1,600)
B.fc=new A.w(0,1e4)
B.fb=new A.w(0,1000)
B.fk=new A.w(1,1e4)
B.O=new A.w(0,2e4)
B.fh=new A.w(0,5000)
B.fd=new A.w(0,1e5)
B.eL=new A.a7(B.eW,[B.h1,B.N,B.fg,B.fl,B.ff,B.fe,B.u,B.u,B.u,B.fq,B.fr,B.fj,B.fm,B.N,B.fc,B.fb,B.fk,B.O,B.fh,B.fd,B.O],A.aO("a7<d,+(b,b)>"))
B.f6={meat:0,milk:1,egg:2}
B.eM=new A.a7(B.f6,["\u09ae\u09be\u0982\u09b8","\u09a6\u09c1\u09a7","\u09a1\u09bf\u09ae"],u.aJ)
B.eZ={feed:0,water:1}
B.eN=new A.a7(B.eZ,["\u0996\u09be\u09a6\u09cd\u09af","\u09aa\u09be\u09a8\u09bf"],u.aJ)
B.q={}
B.p=new A.a7(B.q,[],u.w)
B.m=new A.a7(B.q,[],A.aO("a7<d,@>"))
B.K=new A.a7(B.q,[],A.aO("a7<cb,@>"))
B.i=new A.a7(B.q,[],A.aO("a7<@,@>"))
B.eP={hen:0,duck:1,quail:2,other:3}
B.eO=new A.a7(B.eP,[21,28,18,21],u.w)
B.M=new A.j0(0,"medium")
B.f7=new A.c9(1,0,"numeric")
B.f8=new A.c9(2,1,"alphaNumeric")
B.f9=new A.c9(4,2,"byte")
B.fa=new A.c9(7,4,"eci")
B.eT={batch_id:0,egg_days:1,eggs:2,birds:3,trays:4}
B.hh=new A.ak(B.eT,5,u.O)
B.f0={waiting:0,pregnant:1,unknown:2}
B.P=new A.ak(B.f0,3,u.O)
B.eQ={loan:0,machine:1,partner:2}
B.hi=new A.ak(B.eQ,3,u.O)
B.f2={milk_days:0,milk:1}
B.hj=new A.ak(B.f2,2,u.O)
B.f_={pregnant:0,calved:1,lost:2}
B.Q=new A.ak(B.f_,3,u.O)
B.f5={running:0,selling:1}
B.hk=new A.ak(B.f5,2,u.O)
B.eS={"treatment.save":0,"herd.care":1}
B.hl=new A.ak(B.eS,2,u.O)
B.f3={dairy:0,fattening:1,buffalo:2,goat:3,sheep:4}
B.R=new A.ak(B.f3,5,u.O)
B.f1={loan:0,machine:1}
B.hm=new A.ak(B.f1,2,u.O)
B.f4={returned:0}
B.hn=new A.ak(B.f4,1,u.O)
B.eR={heifer:0,served:1,pregnant:2,open:3}
B.ho=new A.ak(B.eR,4,u.O)
B.eX={kind:0,on:1,batch_id:2,animal_id:3,good:4,of:5,cuts:6,in_p:7,out_p:8,open:9,ended_on:10,end_note:11}
B.hp=new A.ak(B.eX,12,u.O)
B.eY={calf:0,heifer:1}
B.hq=new A.ak(B.eY,2,u.O)
B.hr=new A.be("call")
B.hs=A.eJ("v6")
B.ht=A.eJ("v7")
B.hu=A.eJ("J")
B.hv=A.eJ("mO")
B.hw=A.eJ("mP")})();(function staticFields(){$.k2=null
$.aJ=A.c([],u.e3)
$.od=null
$.nq=null
$.np=null
$.pb=null
$.p7=null
$.pe=null
$.m_=null
$.mb=null
$.n7=null
$.k7=A.c([],A.aO("I<q<J>?>"))
$.oD=null
$.oE=null
$.oF=null
$.oG=null
$.mQ=A.k_("_lastQuoRemDigits")
$.mR=A.k_("_lastQuoRemUsed")
$.d9=A.k_("_lastRemUsed")
$.mS=A.k_("_lastRem_nsh")
$.a=!0
$.G=B.m})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"v9","pk",()=>A.m6("_$dart_dartClosure"))
t($,"v8","nb",()=>A.m6("_$dart_dartClosure_dartJSInterop"))
t($,"vD","pC",()=>A.c([new J.e4()],A.aO("I<cV>")))
t($,"vi","po",()=>A.bg(A.jU({
toString:function(){return"$receiver$"}})))
t($,"vj","pp",()=>A.bg(A.jU({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"vk","pq",()=>A.bg(A.jU(null)))
t($,"vl","pr",()=>A.bg(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"vo","pu",()=>A.bg(A.jU(void 0)))
t($,"vp","pv",()=>A.bg(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"vn","pt",()=>A.bg(A.oy(null)))
t($,"vm","ps",()=>A.bg(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"vr","px",()=>A.bg(A.oy(void 0)))
t($,"vq","pw",()=>A.bg(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"vx","b4",()=>A.ev(0))
t($,"vv","co",()=>A.ev(1))
t($,"vw","nf",()=>A.ev(2))
t($,"vu","ne",()=>$.co().a4(0))
t($,"vs","py",()=>A.ev(1e4))
t($,"vt","pz",()=>A.rg(8))
t($,"va","pl",()=>A.aL("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$",!0))
t($,"vA","eL",()=>A.pc(B.hu))
t($,"vC","pB",()=>A.t(["liveWeight",A.uq(),"birdsLeft",A.ua(),"fcrX100",A.um(),"epef",A.uk(),"costPerKg",A.uc(),"saleVerdict",A.uy(),"layRateX10",A.up(),"feedCostPerEgg",A.un(),"daysLeft",A.ug(),"fatPrice",A.ul(),"amount",A.u9(),"saleHeld",A.ux(),"dhakaDate",A.ui(),"trustedNow",A.uB(),"ageDays",A.u8(),"crowded",A.ue(),"unusual",A.uC(),"eggCost",A.uj(),"rearShare",A.uw(),"partX10",A.uu(),"daysUntil",A.uh(),"moonDay",A.ur(),"nextHeat",A.us(),"tapeWeight",A.uA(),"dailyGain",A.uf(),"ration",A.uv()],u.N,u._))
t($,"vb","bA",()=>A.t(["visitor.save",new A.fQ(),"safety.save",new A.fR(),"isolate.save",new A.fS(),"power.save",new A.h2(),"air.save",new A.hd(),"waste.save",new A.ho(),"sick.save",new A.hp(),"inquiry.save",new A.hq(),"advice.save",new A.hr(),"treatment.save",new A.hs(),"treatment.use",new A.ht(),"vaccine.save",new A.fT(),"vaccine.give",new A.fU(),"vaccine.skip",new A.fV(),"herd.care",new A.fW(),"item.save",new A.fX(),"stock.buy",new A.fY(),"stock.count",new A.fZ(),"recipe.save",new A.h_(),"feed.mix",new A.h0(),"nutrient.save",new A.h1(),"ration.save",new A.h3(),"plot.save",new A.h4(),"plot.cut",new A.h5(),"silage.save",new A.h6(),"order.save",new A.h7(),"loan.save",new A.h8(),"loan.pay",new A.h9(),"machine.save",new A.ha(),"partner.save",new A.hb(),"partner.move",new A.hc(),"purse.count",new A.he(),"other.sell",new A.hf(),"debt.pay",new A.hg(),"debt.offset",new A.hh(),"customer.save",new A.hi(),"own.save",new A.hj(),"statement.save",new A.hk(),"party.save",new A.hl(),"month.lock",new A.hm(),"month.open",new A.hn()],u.N,A.aO("N(n<d,@>)")))
t($,"vc","pm",()=>A.aL("steroid|hormon|dexa ?met|dexason|prednis|betamet|cortison|cortan|testost|trenbol|oestra|estradiol|zeranol|nandrol|stanoz|decadur|growth ?promot|\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1|\u09b8\u09cd\u099f\u09c7\u09b0\u09af\u09bc\u09c7\u09a1|\u09b9\u09b0\u09ae\u09cb\u09a8|\u09a1\u09c7\u0995\u09cd\u09b8\u09be|\u09aa\u09cd\u09b0\u09c7\u09a1\u09a8\u09bf|\u09ac\u09c7\u099f\u09be\u09ae\u09c7\u09a5\u09be|\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be",!1))
t($,"vg","nd",()=>A.aL("^[0-9]+$",!0))
t($,"vf","pn",()=>A.aL("^[-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+./:]+$",!0))
t($,"ve","nc",()=>new A.iX().$0())
t($,"vB","dM",()=>A.tt())
t($,"vz","eK",()=>A.ts())
t($,"vy","pA",()=>A.t(["use",new A.kf(),"bangla",new A.kg(),"calc",new A.kh(),"ratio",new A.ks(),"addDays",new A.kD(),"missing",new A.kO(),"holds",new A.kZ(),"flock",new A.l9(),"earlier",new A.lk(),"keepGuess",new A.lv(),"keep",new A.lG(),"signs",new A.ki(),"deaths",new A.kj(),"broods",new A.kk(),"how",new A.kl(),"card",new A.km(),"compare",new A.kn(),"plan",new A.ko(),"feasts",new A.kp(),"grades",new A.kq(),"eggUnits",new A.kr(),"eggs",new A.kt(),"hours",new A.ku(),"hatchings",new A.kv(),"hatch",new A.kw(),"rules",new A.kx(),"turn",new A.ky(),"groups",new A.kz(),"groupNames",new A.kA(),"mlPerDay",new A.kB(),"barn",new A.kC(),"kin",new A.kE(),"growth",new A.kF(),"lots",new A.kG(),"where",new A.kH(),"profits",new A.kI(),"milkTests",new A.kJ(),"life",new A.kK(),"service",new A.kL(),"byTag",new A.kM(),"tagMark",new A.kN(),"rump",new A.kP(),"cow",new A.kQ(),"formMay",new A.kR(),"formTitle",new A.kS(),"formStart",new A.kT(),"form",new A.kU(),"formData",new A.kV(),"word",new A.kW(),"nutrients",new A.kX(),"amount",new A.kY(),"shelves",new A.l_(),"records",new A.l0(),"recordNext",new A.l1(),"reminder",new A.l2(),"vaccine",new A.l3(),"medicine",new A.l4(),"looks",new A.l5(),"ahead",new A.l6(),"books",new A.l7(),"mix",new A.l8(),"moneyLine",new A.la(),"around",new A.lb(),"tasks",new A.lc(),"evening",new A.ld(),"entry",new A.le(),"expense",new A.lf(),"expenses",new A.lg(),"purse",new A.lh(),"shed",new A.li(),"animal",new A.lj(),"role",new A.ll(),"kind",new A.lm(),"kinds",new A.ln(),"number",new A.lo(),"digits",new A.lp(),"fixed",new A.lq(),"read",new A.lr(),"taka",new A.ls(),"days",new A.lt(),"date",new A.lu(),"weekday",new A.lw(),"when",new A.lx(),"clock",new A.ly(),"feed",new A.lz(),"feedG",new A.lA(),"feedUnit",new A.lB(),"feedName",new A.lC(),"eggUnit",new A.lD(),"eggName",new A.lE(),"egg",new A.lF(),"kg",new A.lH(),"litre",new A.lI(),"qr",new A.lJ()],u.N,A.aO("J?(q<@>)")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bK,SharedArrayBuffer:A.bK,ArrayBufferView:A.cN,DataView:A.ea,Uint16Array:A.eb,Uint8Array:A.cO})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Uint16Array:true,Uint8Array:false})
A.bb.$nativeSuperclassTag="ArrayBufferView"
A.dg.$nativeSuperclassTag="ArrayBufferView"
A.dh.$nativeSuperclassTag="ArrayBufferView"
A.cM.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.uZ
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
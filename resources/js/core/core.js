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
if(a[b]!==t){A.or(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.iO(b)
return new t(c,this)}:function(){if(t===null)t=A.iO(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.iO(a).prototype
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
iR(a,b,c,d){return{i:a,p:b,e:c,x:d}},
i2(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.iP==null){A.og()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.l(A.jN("Return interceptor for "+A.o(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.fG
if(p==null)p=$.fG=A.i1(o)
q=r[p]}if(q!=null)return q
q=A.ol(a)
if(q!=null)return q
if(typeof a=="function")return B.M
t=Object.getPrototypeOf(a)
if(t==null)return B.A
if(t===Object.prototype)return B.A
if(typeof r=="function"){p=$.fG
if(p==null)p=$.fG=A.i1(o)
Object.defineProperty(r,p,{value:B.o,enumerable:false,writable:true,configurable:true})
return B.o}return B.o},
jl(a,b){if(a<0||a>4294967295)throw A.l(A.a_(a,0,4294967295,"length",null))
return J.lN(new Array(a),b)},
jm(a,b){if(a<0)throw A.l(A.bJ("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.i("F<0>"))},
lN(a,b){var t=A.e(a,b.i("F<0>"))
t.$flags=1
return t},
lO(a,b){var t=u.e8
return J.ia(t.a(a),t.a(b))},
aI(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bT.prototype
return J.d2.prototype}if(typeof a=="string")return J.aN.prototype
if(a==null)return J.bU.prototype
if(typeof a=="boolean")return J.bS.prototype
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.bs.prototype
if(typeof a=="bigint")return J.br.prototype
return a}if(a instanceof A.D)return a
return J.i2(a)},
J(a){if(typeof a=="string")return J.aN.prototype
if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.bs.prototype
if(typeof a=="bigint")return J.br.prototype
return a}if(a instanceof A.D)return a
return J.i2(a)},
bi(a){if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.bs.prototype
if(typeof a=="bigint")return J.br.prototype
return a}if(a instanceof A.D)return a
return J.i2(a)},
o9(a){if(typeof a=="number")return J.bq.prototype
if(typeof a=="string")return J.aN.prototype
if(a==null)return a
if(!(a instanceof A.D))return J.bb.prototype
return a},
oa(a){if(typeof a=="string")return J.aN.prototype
if(a==null)return a
if(!(a instanceof A.D))return J.bb.prototype
return a},
ob(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.aA.prototype
if(typeof a=="symbol")return J.bs.prototype
if(typeof a=="bigint")return J.br.prototype
return a}if(a instanceof A.D)return a
return J.i2(a)},
v(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aI(a).N(a,b)},
K(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.oj(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.J(a).h(a,b)},
kN(a,b,c){return J.bi(a).p(a,b,c)},
iY(a,b){return J.bi(a).n(a,b)},
kO(a,b){return J.oa(a).aC(a,b)},
kP(a){return J.ob(a).b3(a)},
X(a,b){return J.bi(a).ak(a,b)},
ia(a,b){return J.o9(a).v(a,b)},
iZ(a,b){return J.J(a).F(a,b)},
dI(a,b){return J.bi(a).D(a,b)},
ib(a,b,c,d){return J.bi(a).H(a,b,c,d)},
al(a){return J.aI(a).gC(a)},
j_(a){return J.J(a).gA(a)},
kQ(a){return J.J(a).gY(a)},
a8(a){return J.bi(a).gt(a)},
a5(a){return J.J(a).gj(a)},
kR(a){return J.aI(a).gT(a)},
kS(a,b){return J.bi(a).a0(a,b)},
kT(a,b){return J.aI(a).bb(a,b)},
kU(a,b){return J.J(a).sj(a,b)},
aJ(a){return J.aI(a).l(a)},
kV(a,b){return J.bi(a).a7(a,b)},
d_:function d_(){},
bS:function bS(){},
bU:function bU(){},
bX:function bX(){},
aO:function aO(){},
da:function da(){},
bb:function bb(){},
aA:function aA(){},
br:function br(){},
bs:function bs(){},
F:function F(a){this.$ti=a},
d0:function d0(){},
eH:function eH(a){this.$ti=a},
aw:function aw(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bq:function bq(){},
bT:function bT(){},
d2:function d2(){},
aN:function aN(){}},A={ik:function ik(){},
mk(a){var t,s=a.a
if(!B.d.bg(s,"_"))return s
t=B.d.b8(s,"@")
if(t===-1)return s
return B.d.B(s,0,t)},
ls(a,b,c){if(u.Q.b(a))return new A.cr(a,b.i("@<0>").E(c).i("cr<1,2>"))
return new A.aX(a,b.i("@<0>").E(c).i("aX<1,2>"))},
aE(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fm(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
nZ(a,b,c){return a},
iQ(a){var t,s
for(t=$.af.length,s=0;s<t;++s)if(a===$.af[s])return!0
return!1},
jH(a,b,c,d){A.cd(b,"start")
if(c!=null){A.cd(c,"end")
if(b>c)A.W(A.a_(b,0,c,"start",null))}return new A.ci(a,b,c,d.i("ci<0>"))},
jr(a,b,c,d){if(u.Q.b(a))return new A.bP(a,b,c.i("@<0>").E(d).i("bP<1,2>"))
return new A.b2(a,b,c.i("@<0>").E(d).i("b2<1,2>"))},
jI(a,b,c){var t="takeCount"
A.kW(b,t,u.S)
A.cd(b,t)
if(u.Q.b(a))return new A.bQ(a,b,c.i("bQ<0>"))
return new A.ba(a,b,c.i("ba<0>"))},
bR(){return new A.ch("No element")},
aU:function aU(){},
bK:function bK(a,b){this.a=a
this.$ti=b},
aX:function aX(a,b){this.a=a
this.$ti=b},
cr:function cr(a,b){this.a=a
this.$ti=b},
cq:function cq(){},
ag:function ag(a,b){this.a=a
this.$ti=b},
bZ:function bZ(a){this.a=a},
bo:function bo(a){this.a=a},
fl:function fl(){},
B:function B(){},
V:function V(){},
ci:function ci(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
w:function w(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b2:function b2(a,b,c){this.a=a
this.b=b
this.$ti=c},
bP:function bP(a,b,c){this.a=a
this.b=b
this.$ti=c},
c4:function c4(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
am:function am(a,b,c){this.a=a
this.b=b
this.$ti=c},
z:function z(a,b,c){this.a=a
this.b=b
this.$ti=c},
ao:function ao(a,b,c){this.a=a
this.b=b
this.$ti=c},
ba:function ba(a,b,c){this.a=a
this.b=b
this.$ti=c},
bQ:function bQ(a,b,c){this.a=a
this.b=b
this.$ti=c},
cj:function cj(a,b,c){this.a=a
this.b=b
this.$ti=c},
b4:function b4(a,b){this.a=a
this.$ti=b},
c8:function c8(a,b){this.a=a
this.b=null
this.$ti=b},
az:function az(){},
aT:function aT(){},
bx:function bx(){},
b8:function b8(a,b){this.a=a
this.$ti=b},
aD:function aD(a){this.a=a},
cO:function cO(){},
kt(a){var t=A.ks(a)
if(t!=null)return t
return"minified:"+a},
oj(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
o(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.aJ(a)
return t},
dc(a){var t,s=$.ju
if(s==null)s=$.ju=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
m0(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.d(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
dd(a){var t,s,r,q
if(a instanceof A.D)return A.ae(A.aj(a),null)
t=J.aI(a)
if(t===B.J||t===B.N||u.ak.b(a)){s=B.p(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.ae(A.aj(a),null)},
jz(a){var t,s,r
if(a==null||typeof a=="number"||A.iM(a))return J.aJ(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aM)return a.l(0)
if(a instanceof A.N)return a.b2(!0)
t=$.kM()
for(s=0;s<1;++s){r=t[s].c2(a)
if(r!=null)return r}return"Instance of '"+A.dd(a)+"'"},
m1(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
Z(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.a.R(t,10)|55296)>>>0,t&1023|56320)}throw A.l(A.a_(a,0,1114111,null,null))},
m2(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.a.u(h,1000)
g+=B.a.q(h-t,1000)
s=i?Date.UTC(a,q,c,d,e,f,g):new Date(a,q,c,d,e,f,g).valueOf()
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
a3(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
db(a){return a.c?A.a3(a).getUTCFullYear()+0:A.a3(a).getFullYear()+0},
iq(a){return a.c?A.a3(a).getUTCMonth()+1:A.a3(a).getMonth()+1},
ip(a){return a.c?A.a3(a).getUTCDate()+0:A.a3(a).getDate()+0},
jv(a){return a.c?A.a3(a).getUTCHours()+0:A.a3(a).getHours()+0},
jx(a){return a.c?A.a3(a).getUTCMinutes()+0:A.a3(a).getMinutes()+0},
jy(a){return a.c?A.a3(a).getUTCSeconds()+0:A.a3(a).getSeconds()+0},
jw(a){return a.c?A.a3(a).getUTCMilliseconds()+0:A.a3(a).getMilliseconds()+0},
m_(a){return B.a.u((a.c?A.a3(a).getUTCDay()+0:A.a3(a).getDay()+0)+6,7)+1},
aP(a,b,c){var t,s,r={}
r.a=0
t=[]
s=[]
r.a=b.length
B.c.G(t,b)
r.b=""
if(c!=null&&c.a!==0)c.I(0,new A.f_(r,s,t))
return J.kT(a,new A.d1(B.eP,0,t,s,0))},
lZ(a,b,c){var t,s=c==null||c.a===0
if(s){if(!!a.$0)return a.$0()
t=a[""+"$0"]
if(t!=null)return t.apply(a,b)}return A.lY(a,b,c)},
lY(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.$R
if(0<g)return A.aP(a,b,c)
t=a.$D
s=t==null
r=!s?t():null
q=J.aI(a)
p=q.$C
if(typeof p=="string")p=q[p]
if(s){if(c!=null&&c.a!==0)return A.aP(a,b,c)
if(0===g)return p.apply(a,b)
return A.aP(a,b,c)}if(Array.isArray(r)){if(c!=null&&c.a!==0)return A.aP(a,b,c)
o=g+r.length
if(0>o)return A.aP(a,b,null)
if(0<o){n=r.slice(0-g)
m=A.ac(b,u.z)
B.c.G(m,n)}else m=b
return p.apply(a,m)}else{if(0>g)return A.aP(a,b,c)
m=A.ac(b,u.z)
l=Object.keys(r)
if(c==null)for(s=l.length,k=0;k<l.length;l.length===s||(0,A.Y)(l),++k){j=r[A.h(l[k])]
if(B.b===j)return A.aP(a,m,c)
B.c.n(m,j)}else{for(s=l.length,i=0,k=0;k<l.length;l.length===s||(0,A.Y)(l),++k){h=A.h(l[k])
if(c.a6(h)){++i
B.c.n(m,c.h(0,h))}else{j=r[h]
if(B.b===j)return A.aP(a,m,c)
B.c.n(m,j)}}if(i!==c.a)return A.aP(a,m,c)}return p.apply(a,m)}},
ai(a){throw A.l(A.hU(a))},
d(a,b){if(a==null)J.a5(a)
throw A.l(A.dE(a,b))},
dE(a,b){var t,s="index"
if(!A.bf(b))return new A.aq(!0,b,s,null)
t=J.a5(a)
if(b<0||b>=t)return A.eF(b,t,a,s)
return A.jC(b,s)},
o3(a,b,c){if(a<0||a>c)return A.a_(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.a_(b,a,c,"end",null)
return new A.aq(!0,b,"end",null)},
hU(a){return new A.aq(!0,a,null,null)},
l(a){return A.a1(a,new Error())},
a1(a,b){var t
if(a==null)a=new A.ck()
b.dartException=a
t=A.os
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
os(){return J.aJ(this.dartException)},
W(a,b){throw A.a1(a,b==null?new Error():b)},
A(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.W(A.mW(a,b,c),t)},
mW(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.cn("'"+t+"': Cannot "+p+" "+m+l+o)},
Y(a){throw A.l(A.S(a))},
aG(a){var t,s,r,q,p,o
a=A.oo(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.e([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.fw(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
fx(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
jM(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
il(a,b){var t=b==null,s=t?null:b.method
return new A.d3(a,s,t?null:b.receiver)},
ku(a){if(a==null)return new A.eX(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bl(a,a.dartException)
return A.nv(a)},
bl(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
nv(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.a.R(s,16)&8191)===10)switch(r){case 438:return A.bl(a,A.il(A.o(t)+" (Error "+r+")",null))
case 445:case 5007:A.o(t)
return A.bl(a,new A.c9())}}if(a instanceof TypeError){q=$.ky()
p=$.kz()
o=$.kA()
n=$.kB()
m=$.kE()
l=$.kF()
k=$.kD()
$.kC()
j=$.kH()
i=$.kG()
h=q.Z(t)
if(h!=null)return A.bl(a,A.il(A.h(t),h))
else{h=p.Z(t)
if(h!=null){h.method="call"
return A.bl(a,A.il(A.h(t),h))}else if(o.Z(t)!=null||n.Z(t)!=null||m.Z(t)!=null||l.Z(t)!=null||k.Z(t)!=null||n.Z(t)!=null||j.Z(t)!=null||i.Z(t)!=null){A.h(t)
return A.bl(a,new A.c9())}}return A.bl(a,new A.dq(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cg()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bl(a,new A.aq(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cg()
return a},
kp(a){if(a==null)return J.al(a)
if(typeof a=="object")return A.dc(a)
return J.al(a)},
o7(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.p(0,a[t],a[s])}return b},
n7(a,b,c,d,e,f){u.Z.a(a)
switch(A.f(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.l(new A.fF("Unsupported number of arguments for wrapped closure"))},
o_(a,b){var t=a.$identity
if(!!t)return t
t=A.o0(a,b)
a.$identity=t
return t},
o0(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.n7)},
lx(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.dk().constructor.prototype):Object.create(new A.bm(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.jb(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.lt(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.jb(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
lt(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.l("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.l4)}throw A.l("Error in functionType of tearoff")},
lu(a,b,c,d){var t=A.j5
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
jb(a,b,c,d){if(c)return A.lw(a,b,d)
return A.lu(b.length,d,a,b)},
lv(a,b,c,d){var t=A.j5,s=A.l5
switch(b?-1:a){case 0:throw A.l(new A.dj("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
lw(a,b,c){var t,s
if($.j3==null)$.j3=A.j2("interceptor")
if($.j4==null)$.j4=A.j2("receiver")
t=b.length
s=A.lv(t,c,a,b)
return s},
iO(a){return A.lx(a)},
l4(a,b){return A.cM(v.typeUniverse,A.aj(a.a),b)},
j5(a){return a.a},
l5(a){return a.b},
j2(a){var t,s,r,q=new A.bm("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.l(A.bJ("Field name "+a+" not found."))},
i1(a){return v.getIsolateTag(a)},
oZ(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
ol(a){var t,s,r,q,p,o=A.h($.ko.$1(a)),n=$.hV[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.i6[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.E($.kl.$2(a,o))
if(r!=null){n=$.hV[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.i6[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.i8(t)
$.hV[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.i6[o]=t
return t}if(q==="-"){p=A.i8(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.kq(a,t)
if(q==="*")throw A.l(A.jN(o))
if(v.leafTags[o]===true){p=A.i8(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.kq(a,t)},
kq(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.iR(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
i8(a){return J.iR(a,!1,null,!!a.$ibW)},
on(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.i8(t)
else return J.iR(t,c,null,null)},
og(){if(!0===$.iP)return
$.iP=!0
A.oh()},
oh(){var t,s,r,q,p,o,n,m
$.hV=Object.create(null)
$.i6=Object.create(null)
A.of()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.kr.$1(p)
if(o!=null){n=A.on(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
of(){var t,s,r,q,p,o,n=B.C()
n=A.bG(B.D,A.bG(B.E,A.bG(B.q,A.bG(B.q,A.bG(B.F,A.bG(B.G,A.bG(B.H(B.p),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.ko=new A.i3(q)
$.kl=new A.i4(p)
$.kr=new A.i5(o)},
bG(a,b){return a(b)||b},
mz(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.d(b,t)
if(!J.v(s,b[t]))return!1}return!0},
o2(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
jn(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.l(A.cX("Illegal RegExp pattern ("+String(p)+")",a))},
op(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.bV){t=B.d.ac(a,c)
return b.b.test(t)}else return!J.kO(b,B.d.ac(a,c)).gA(0)},
o4(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
oo(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
oq(a,b,c){var t,s=b.gaX()
s.lastIndex=0
t=a.replace(s,A.o4(c))
return t},
nl(a){var t=a.h(0,0)
t.toString
return t},
kj(a){return a},
iS(a,b,c,d){var t,s,r,q,p,o,n
if(c==null)c=A.nj()
for(t=b.aC(0,a),t=new A.co(t.a,t.b,t.c),s=u.F,r=0,q="";t.k();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.o(A.kj(B.d.B(a,r,n)))+A.o(c.$1(p))
r=n+o[0].length}t=q+A.o(A.kj(B.d.ac(a,r)))
return t.charCodeAt(0)==0?t:t},
G:function G(a,b){this.a=a
this.b=b},
cy:function cy(a,b){this.a=a
this.b=b},
cz:function cz(a,b){this.a=a
this.b=b},
bz:function bz(a,b){this.a=a
this.b=b},
bA:function bA(a,b){this.a=a
this.b=b},
be:function be(a,b,c){this.a=a
this.b=b
this.c=c},
cA:function cA(a,b,c){this.a=a
this.b=b
this.c=c},
cB:function cB(a,b,c){this.a=a
this.b=b
this.c=c},
cC:function cC(a,b,c){this.a=a
this.b=b
this.c=c},
bB:function bB(a,b,c){this.a=a
this.b=b
this.c=c},
t:function t(a,b,c){this.a=a
this.b=b
this.c=c},
bC:function bC(a){this.a=a},
cD:function cD(a){this.a=a},
cE:function cE(a){this.a=a},
cF:function cF(a){this.a=a},
bM:function bM(a,b){this.a=a
this.$ti=b},
bL:function bL(){},
a6:function a6(a,b,c){this.a=a
this.b=b
this.$ti=c},
cs:function cs(a,b){this.a=a
this.$ti=b},
bc:function bc(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bN:function bN(){},
bO:function bO(a,b,c){this.a=a
this.b=b
this.$ti=c},
d1:function d1(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
f_:function f_(a,b,c){this.a=a
this.b=b
this.c=c},
cf:function cf(){},
fw:function fw(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
c9:function c9(){},
d3:function d3(a,b,c){this.a=a
this.b=b
this.c=c},
dq:function dq(a){this.a=a},
eX:function eX(a){this.a=a},
aM:function aM(){},
cS:function cS(){},
cT:function cT(){},
dn:function dn(){},
dk:function dk(){},
bm:function bm(a,b){this.a=a
this.b=b},
dj:function dj(a){this.a=a},
fL:function fL(){},
aa:function aa(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eI:function eI(a){this.a=a},
eS:function eS(a,b){this.a=a
this.b=b
this.c=null},
b1:function b1(a,b){this.a=a
this.$ti=b},
c_:function c_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
c1:function c1(a,b){this.a=a
this.$ti=b},
c0:function c0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ab:function ab(a,b){this.a=a
this.$ti=b},
b0:function b0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
i3:function i3(a){this.a=a},
i4:function i4(a){this.a=a},
i5:function i5(a){this.a=a},
N:function N(){},
at:function at(){},
ap:function ap(){},
aH:function aH(){},
bV:function bV(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cv:function cv(a){this.b=a},
dr:function dr(a,b,c){this.a=a
this.b=b
this.c=c},
co:function co(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dl:function dl(a,b){this.a=a
this.c=b},
dA:function dA(a,b,c){this.a=a
this.b=b
this.c=c},
dB:function dB(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
or(a){throw A.a1(new A.bZ("Field '"+a+"' has been assigned during initialization."),new Error())},
fD(a){var t=new A.fC(a)
return t.b=t},
fC:function fC(a){this.a=a
this.b=null},
mX(a){return a},
lV(a,b,c){var t=new DataView(a,b)
return t},
lW(a){return new Uint8Array(a)},
iK(a,b,c){if(a>>>0!==a||a>=c)throw A.l(A.dE(b,a))},
kb(a,b,c){var t
if(!(a>>>0!==a))if(b==null)t=a>c
else t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.l(A.o3(a,b,c))
if(b==null)return c
return b},
b3:function b3(){},
c6:function c6(){},
fO:function fO(a){this.a=a},
d6:function d6(){},
aB:function aB(){},
c5:function c5(){},
d7:function d7(){},
c7:function c7(){},
cw:function cw(){},
cx:function cx(){},
it(a,b){var t=b.c
return t==null?b.c=A.cK(a,"jg",[b.x]):t},
jE(a){var t=a.w
if(t===6||t===7)return A.jE(a.x)
return t===11||t===12},
mc(a){return a.as},
i9(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
au(a){return A.fN(v.typeUniverse,a,!1)},
bg(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bg(a0,t,a2,a3)
if(s===t)return a1
return A.k3(a0,s,!0)
case 7:t=a1.x
s=A.bg(a0,t,a2,a3)
if(s===t)return a1
return A.k2(a0,s,!0)
case 8:r=a1.y
q=A.bF(a0,r,a2,a3)
if(q===r)return a1
return A.cK(a0,a1.x,q)
case 9:p=a1.x
o=A.bg(a0,p,a2,a3)
n=a1.y
m=A.bF(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.iG(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.bF(a0,k,a2,a3)
if(j===k)return a1
return A.k4(a0,l,j)
case 11:i=a1.x
h=A.bg(a0,i,a2,a3)
g=a1.y
f=A.nr(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.k1(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.bF(a0,e,a2,a3)
p=a1.x
o=A.bg(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.iH(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.l(A.cR("Attempted to substitute unexpected RTI kind "+a))}},
bF(a,b,c,d){var t,s,r,q,p=b.length,o=A.fQ(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bg(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
ns(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.fQ(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bg(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
nr(a,b,c,d){var t,s=b.a,r=A.bF(a,s,c,d),q=b.b,p=A.bF(a,q,c,d),o=b.c,n=A.ns(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dw()
t.a=r
t.b=p
t.c=n
return t},
e(a,b){a[v.arrayRti]=b
return a},
km(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.od(t)
return a.$S()}return null},
oi(a,b){var t
if(A.jE(b))if(a instanceof A.aM){t=A.km(a)
if(t!=null)return t}return A.aj(a)},
aj(a){if(a instanceof A.D)return A.H(a)
if(Array.isArray(a))return A.R(a)
return A.iL(J.aI(a))},
R(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
H(a){var t=a.$ti
return t!=null?t:A.iL(a)},
iL(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.n5(a,t)},
n5(a,b){var t=a instanceof A.aM?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.mH(v.typeUniverse,t.name)
b.$ccache=s
return s},
od(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.fN(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
oc(a){return A.bh(A.H(a))},
iN(a){var t
if(a instanceof A.N)return A.o5(a.$r,a.aj())
t=a instanceof A.aM?A.km(a):null
if(t!=null)return t
if(u.dm.b(a))return J.kR(a).a
if(Array.isArray(a))return A.R(a)
return A.aj(a)},
bh(a){var t=a.r
return t==null?a.r=new A.fM(a):t},
o5(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.d(r,0)
t=A.cM(v.typeUniverse,A.iN(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.d(r,s)
t=A.k6(v.typeUniverse,t,A.iN(r[s]))}return A.cM(v.typeUniverse,t,a)},
dF(a){return A.bh(A.fN(v.typeUniverse,a,!1))},
n4(a){var t=this
t.b=A.np(t)
return t.b(a)},
np(a){var t,s,r,q,p
if(a===u.K)return A.nd
if(A.bk(a))return A.nh
t=a.w
if(t===6)return A.n1
if(t===1)return A.kh
if(t===7)return A.n8
s=A.no(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.bk)){a.f="$i"+r
if(r==="n")return A.nb
if(a===u.q)return A.na
return A.ng}}else if(t===10){q=A.o2(a.x,a.y)
p=q==null?A.kh:q
return p==null?A.iJ(p):p}return A.n_},
no(a){if(a.w===8){if(a===u.S)return A.bf
if(a===u.i||a===u.H)return A.nc
if(a===u.N)return A.nf
if(a===u.y)return A.iM}return null},
n3(a){var t=this,s=A.mZ
if(A.bk(t))s=A.mO
else if(t===u.K)s=A.iJ
else if(A.bH(t)){s=A.n0
if(t===u.I)s=A.p
else if(t===u.dk)s=A.E
else if(t===u.fQ)s=A.mJ
else if(t===u.cg)s=A.ka
else if(t===u.cD)s=A.mL
else if(t===u.an)s=A.mN}else if(t===u.S)s=A.f
else if(t===u.N)s=A.h
else if(t===u.y)s=A.iI
else if(t===u.H)s=A.k9
else if(t===u.i)s=A.mK
else if(t===u.q)s=A.mM
t.a=s
return t.a(a)},
n_(a){var t=this
if(a==null)return A.bH(t)
return A.ok(v.typeUniverse,A.oi(a,t),t)},
n1(a){if(a==null)return!0
return this.x.b(a)},
ng(a){var t,s=this
if(a==null)return A.bH(s)
t=s.f
if(a instanceof A.D)return!!a[t]
return!!J.aI(a)[t]},
nb(a){var t,s=this
if(a==null)return A.bH(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.D)return!!a[t]
return!!J.aI(a)[t]},
na(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.D)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
kg(a){if(typeof a=="object"){if(a instanceof A.D)return u.q.b(a)
return!0}if(typeof a=="function")return!0
return!1},
mZ(a){var t=this
if(a==null){if(A.bH(t))return a}else if(t.b(a))return a
throw A.a1(A.kc(a,t),new Error())},
n0(a){var t=this
if(a==null||t.b(a))return a
throw A.a1(A.kc(a,t),new Error())},
kc(a,b){return new A.cI("TypeError: "+A.jX(a,A.ae(b,null)))},
jX(a,b){return A.aZ(a)+": type '"+A.ae(A.iN(a),null)+"' is not a subtype of type '"+b+"'"},
ah(a,b){return new A.cI("TypeError: "+A.jX(a,b))},
n8(a){var t=this
return t.x.b(a)||A.it(v.typeUniverse,t).b(a)},
nd(a){return a!=null},
iJ(a){if(a!=null)return a
throw A.a1(A.ah(a,"Object"),new Error())},
nh(a){return!0},
mO(a){return a},
kh(a){return!1},
iM(a){return!0===a||!1===a},
iI(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.ah(a,"bool"),new Error())},
mJ(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.ah(a,"bool?"),new Error())},
mK(a){if(typeof a=="number")return a
throw A.a1(A.ah(a,"double"),new Error())},
mL(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.ah(a,"double?"),new Error())},
bf(a){return typeof a=="number"&&Math.floor(a)===a},
f(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.ah(a,"int"),new Error())},
p(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.ah(a,"int?"),new Error())},
nc(a){return typeof a=="number"},
k9(a){if(typeof a=="number")return a
throw A.a1(A.ah(a,"num"),new Error())},
ka(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.ah(a,"num?"),new Error())},
nf(a){return typeof a=="string"},
h(a){if(typeof a=="string")return a
throw A.a1(A.ah(a,"String"),new Error())},
E(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.ah(a,"String?"),new Error())},
mM(a){if(A.kg(a))return a
throw A.a1(A.ah(a,"JSObject"),new Error())},
mN(a){if(a==null)return a
if(A.kg(a))return a
throw A.a1(A.ah(a,"JSObject?"),new Error())},
ki(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.ae(a[r],b)
return t},
nn(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.ki(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.ae(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
kd(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.e([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.c.n(a3,"T"+(s+r))
for(q=u.O,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.d(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.ae(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.ae(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.ae(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.ae(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.ae(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
ae(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.ae(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.ae(a.x,b)+">"
if(m===8){q=A.nu(a.x)
p=a.y
return p.length>0?q+("<"+A.ki(p,b)+">"):q}if(m===10)return A.nn(a,b)
if(m===11)return A.kd(a,b,null)
if(m===12)return A.kd(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.d(b,o)
return b[o]}return"?"},
nu(a){var t=A.ks(a)
if(t!=null)return t
return"minified:"+a},
mI(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
mH(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.fN(a,b,!1)
else if(typeof n=="number"){t=n
s=A.cL(a,5,"#")
r=A.fQ(t)
for(q=0;q<t;++q)r[q]=s
p=A.cK(a,b,r)
o[b]=p
return p}else return n},
mG(a,b){return A.k7(a.tR,b)},
mF(a,b){return A.k7(a.eT,b)},
fN(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.k5(a,null,b,!1)
s.set(b,t)
return t},
cM(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.k5(a,b,c,!0)
r.set(c,s)
return s},
k6(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.iG(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
k5(a,b,c,d){return A.mx(A.mr(a,b,c,d))},
aV(a,b){b.a=A.n3
b.b=A.n4
return b},
cL(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.an(null,null)
t.w=b
t.as=c
s=A.aV(a,t)
a.eC.set(c,s)
return s},
k3(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.mD(a,b,s,c)
a.eC.set(s,t)
return t},
mD(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.bk(b))if(!(b===u.a||b===u.T))if(t!==6)s=t===7&&A.bH(b.x)
if(s)return b
else if(t===1)return u.a}r=new A.an(null,null)
r.w=6
r.x=b
r.as=c
return A.aV(a,r)},
k2(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.mB(a,b,s,c)
a.eC.set(s,t)
return t},
mB(a,b,c,d){var t,s
if(d){t=b.w
if(A.bk(b)||b===u.K)return b
else if(t===1)return A.cK(a,"jg",[b])
else if(b===u.a||b===u.T)return u.eH}s=new A.an(null,null)
s.w=7
s.x=b
s.as=c
return A.aV(a,s)},
mE(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.an(null,null)
t.w=13
t.x=b
t.as=r
s=A.aV(a,t)
a.eC.set(r,s)
return s},
cJ(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
mA(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
cK(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cJ(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.an(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.aV(a,s)
a.eC.set(q,r)
return r},
iG(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cJ(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.an(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.aV(a,p)
a.eC.set(r,o)
return o},
k4(a,b,c){var t,s,r="+"+(b+"("+A.cJ(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.an(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.aV(a,t)
a.eC.set(r,s)
return s},
k1(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cJ(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cJ(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.mA(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.an(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.aV(a,q)
a.eC.set(s,p)
return p},
iH(a,b,c,d){var t,s=b.as+("<"+A.cJ(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.mC(a,b,c,s,d)
a.eC.set(s,t)
return t},
mC(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.fQ(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bg(a,b,s,0)
n=A.bF(a,c,s,0)
return A.iH(a,o,n,c!==n)}}m=new A.an(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.aV(a,m)},
mr(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
mx(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.mt(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.jZ(a,s,m,l,!1)
else if(r===46)s=A.jZ(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bd(a.u,a.e,l.pop()))
break
case 94:l.push(A.mE(a.u,l.pop()))
break
case 35:l.push(A.cL(a.u,5,"#"))
break
case 64:l.push(A.cL(a.u,2,"@"))
break
case 126:l.push(A.cL(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.mv(a,l)
break
case 38:A.mu(a,l)
break
case 63:q=a.u
l.push(A.k3(q,A.bd(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.k2(q,A.bd(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.ms(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.k_(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.my(a.u,a.e,p)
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
return A.bd(a.u,a.e,n)},
mt(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
jZ(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.mI(t,p.x)[q]
if(o==null)A.W('No "'+q+'" in "'+A.mc(p)+'"')
d.push(A.cM(t,p,o))}else d.push(q)
return n},
mv(a,b){var t,s=a.u,r=A.jY(a,b),q=b.pop()
if(typeof q=="string")b.push(A.cK(s,q,r))
else{t=A.bd(s,a.e,q)
switch(t.w){case 11:b.push(A.iH(s,t,r,a.n))
break
default:b.push(A.iG(s,t,r))
break}}},
ms(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.jY(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bd(q,a.e,p)
r=new A.dw()
r.a=t
r.b=o
r.c=n
b.push(A.k1(q,s,r))
return
case-4:b.push(A.k4(q,b.pop(),t))
return
default:throw A.l(A.cR("Unexpected state under `()`: "+A.o(p)))}},
mu(a,b){var t=b.pop()
if(0===t){b.push(A.cL(a.u,1,"0&"))
return}if(1===t){b.push(A.cL(a.u,4,"1&"))
return}throw A.l(A.cR("Unexpected extended operation "+A.o(t)))},
jY(a,b){var t=b.splice(a.p)
A.k_(a.u,a.e,t)
a.p=b.pop()
return t},
bd(a,b,c){if(typeof c=="string")return A.cK(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.mw(a,b,c)}else return c},
k_(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bd(a,b,c[t])},
my(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bd(a,b,c[t])},
mw(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.l(A.cR("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.l(A.cR("Bad index "+c+" for "+b.l(0)))},
ok(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.U(a,b,null,c,null)
s.set(c,t)}return t},
U(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.bk(d))return!0
t=b.w
if(t===4)return!0
if(A.bk(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.U(a,c[b.x],c,d,e))return!0
r=d.w
q=u.a
if(b===q||b===u.T){if(r===7)return A.U(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.U(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.U(a,b.x,c,d,e))return!1
return A.U(a,A.it(a,b),c,d,e)}if(t===6)return A.U(a,q,c,d,e)&&A.U(a,b.x,c,d,e)
if(r===7){if(A.U(a,b,c,d.x,e))return!0
return A.U(a,b,c,A.it(a,d),e)}if(r===6)return A.U(a,b,c,q,e)||A.U(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.gT)return!0
if(r===12){if(b===u.k)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.U(a,k,c,j,e)||!A.U(a,j,e,k,c))return!1}return A.kf(a,b.x,c,d.x,e)}if(r===11){if(b===u.k)return!0
if(q)return!1
return A.kf(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.n9(a,b,c,d,e)}if(p&&r===10)return A.ne(a,b,c,d,e)
return!1},
kf(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.U(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.U(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.U(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.U(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.U(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
n9(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cM(a,b,s[p])
return A.k8(a,q,null,c,d.y,e)}return A.k8(a,b.y,null,c,d.y,e)},
k8(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.U(a,b[t],d,e[t],f))return!1
return!0},
ne(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.U(a,s[t],c,r[t],e))return!1
return!0},
bH(a){var t=a.w,s=!0
if(!(a===u.a||a===u.T))if(!A.bk(a))if(t!==6)s=t===7&&A.bH(a.x)
return s},
bk(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.O},
k7(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
fQ(a){return a>0?new Array(a):v.typeUniverse.sEA},
an:function an(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dw:function dw(){this.c=this.b=this.a=null},
fM:function fM(a){this.a=a},
dv:function dv(){},
cI:function cI(a){this.a=a},
k0(a,b,c){return 0},
cH:function cH(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bD:function bD(a,b){this.a=a
this.$ti=b},
d5(a,b){return new A.aa(a.i("@<0>").E(b).i("aa<1,2>"))},
y(a,b,c){return b.i("@<0>").E(c).i("jq<1,2>").a(A.o7(a,new A.aa(b.i("@<0>").E(c).i("aa<1,2>"))))},
ar(a,b){return new A.aa(a.i("@<0>").E(b).i("aa<1,2>"))},
lU(a){return new A.ct(a.i("ct<0>"))},
iF(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
bp(a,b){var t=J.a8(a)
if(t.k())return t.gm()
return null},
ii(a,b){var t,s
if(u.Q.b(a)){if(a.length===0)return null
return B.c.gaJ(a)}t=J.a8(a)
if(!t.k())return null
do s=t.gm()
while(t.k())
return s},
im(a,b,c){var t=A.d5(b,c)
t.G(0,a)
return t},
eU(a){var t,s
if(A.iQ(a))return"{...}"
t=new A.b9("")
try{s={}
B.c.n($.af,a)
t.a+="{"
s.a=!0
a.I(0,new A.eV(s,t))
t.a+="}"}finally{if(0>=$.af.length)return A.d($.af,-1)
$.af.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
ct:function ct(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dz:function dz(a){this.a=a
this.b=null},
cu:function cu(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
k:function k(){},
O:function O(){},
eT:function eT(a){this.a=a},
eV:function eV(a,b){this.a=a
this.b=b},
cN:function cN(){},
bt:function bt(){},
cm:function cm(){},
aR:function aR(){},
cG:function cG(){},
bE:function bE(){},
nm(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.ku(s)
r=A.cX(String(t),null)
throw A.l(r)}r=A.hK(q)
return r},
hK(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dx(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.hK(a[t])
return a},
jo(a,b,c){return new A.bY(a,b)},
mV(a){return a.c8()},
mp(a,b){return new A.fH(a,[],A.o1())},
mq(a,b,c){var t,s=new A.b9(""),r=A.mp(s,b)
r.am(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dx:function dx(a,b){this.a=a
this.b=b
this.c=null},
dy:function dy(a){this.a=a},
cU:function cU(){},
cW:function cW(){},
bY:function bY(a,b){this.a=a
this.b=b},
d4:function d4(a,b){this.a=a
this.b=b},
eJ:function eJ(){},
eL:function eL(a){this.b=a},
eK:function eK(a){this.a=a},
fI:function fI(){},
fJ:function fJ(a,b){this.a=a
this.b=b},
fH:function fH(a,b,c){this.c=a
this.a=b
this.b=c},
fy:function fy(){},
fP:function fP(a){this.b=0
this.c=a},
ad(a,b){var t,s=b.length
for(;;){if(a>0){t=a-1
if(!(t<s))return A.d(b,t)
t=b[t]===0}else t=!1
if(!t)break;--a}return a},
iD(a,b,c,d){var t,s,r,q=new Uint16Array(d),p=c-b
for(t=a.length,s=0;s<p;++s){r=b+s
if(!(r>=0&&r<t))return A.d(a,r)
r=a[r]
if(!(s<d))return A.d(q,s)
q[s]=r}return q},
dt(a){var t
if(a===0)return $.av()
if(a===1)return $.bI()
if(a===2)return $.iX()
if(Math.abs(a)<4294967296)return A.ds(B.a.af(a))
t=A.ml(a)
return t},
ds(a){var t,s,r,q,p=a<0
if(p){if(a===-9223372036854776e3){t=new Uint16Array(4)
t[3]=32768
s=A.ad(4,t)
return new A.T(s!==0,t,s)}a=-a}if(a<65536){t=new Uint16Array(1)
t[0]=a
s=A.ad(1,t)
return new A.T(s===0?!1:p,t,s)}if(a<=4294967295){t=new Uint16Array(2)
t[0]=a&65535
t[1]=B.a.R(a,16)
s=A.ad(2,t)
return new A.T(s===0?!1:p,t,s)}s=B.a.q(B.a.gS(a)-1,16)+1
t=new Uint16Array(s)
for(r=0;a!==0;r=q){q=r+1
if(!(r<s))return A.d(t,r)
t[r]=a&65535
a=B.a.q(a,65536)}s=A.ad(s,t)
return new A.T(s===0?!1:p,t,s)},
ml(a){var t,s,r,q,p,o,n,m
if(isNaN(a)||a==1/0||a==-1/0)throw A.l(A.bJ("Value must be finite: "+a))
t=a<0
if(t)a=-a
a=Math.floor(a)
if(a===0)return $.av()
s=$.kJ()
for(r=s.$flags|0,q=0;q<8;++q){r&2&&A.A(s)
if(!(q<8))return A.d(s,q)
s[q]=0}r=J.kP(B.h.gbL(s))
r.$flags&2&&A.A(r,13)
r.setFloat64(0,a,!0)
p=(s[7]<<4>>>0)+(s[6]>>>4)-1075
o=new Uint16Array(4)
o[0]=(s[1]<<8>>>0)+s[0]
o[1]=(s[3]<<8>>>0)+s[2]
o[2]=(s[5]<<8>>>0)+s[4]
o[3]=s[6]&15|16
n=new A.T(!1,o,4)
if(p<0)m=n.a4(0,-p)
else m=p>0?n.O(0,p):n
if(t)return m.U(0)
return m},
iE(a,b,c,d){var t,s,r,q,p
if(b===0)return 0
if(c===0&&d===a)return b
for(t=b-1,s=a.length,r=d.$flags|0;t>=0;--t){q=t+c
if(!(t<s))return A.d(a,t)
p=a[t]
r&2&&A.A(d)
if(!(q>=0&&q<d.length))return A.d(d,q)
d[q]=p}for(t=c-1;t>=0;--t){r&2&&A.A(d)
if(!(t<d.length))return A.d(d,t)
d[t]=0}return b+c},
jV(a,b,c,d){var t,s,r,q,p,o,n,m=B.a.q(c,16),l=B.a.u(c,16),k=16-l,j=B.a.O(1,k)-1
for(t=b-1,s=a.length,r=d.$flags|0,q=0;t>=0;--t){if(!(t<s))return A.d(a,t)
p=a[t]
o=t+m+1
n=B.a.a4(p,k)
r&2&&A.A(d)
if(!(o>=0&&o<d.length))return A.d(d,o)
d[o]=(n|q)>>>0
q=B.a.O((p&j)>>>0,l)}r&2&&A.A(d)
if(!(m>=0&&m<d.length))return A.d(d,m)
d[m]=q},
jQ(a,b,c,d){var t,s,r,q=B.a.q(c,16)
if(B.a.u(c,16)===0)return A.iE(a,b,q,d)
t=b+q+1
A.jV(a,b,c,d)
for(s=d.$flags|0,r=q;--r,r>=0;){s&2&&A.A(d)
if(!(r<d.length))return A.d(d,r)
d[r]=0}s=t-1
if(!(s>=0&&s<d.length))return A.d(d,s)
if(d[s]===0)t=s
return t},
mo(a,b,c,d){var t,s,r,q,p,o,n=B.a.q(c,16),m=B.a.u(c,16),l=16-m,k=B.a.O(1,m)-1,j=a.length
if(!(n>=0&&n<j))return A.d(a,n)
t=B.a.a4(a[n],m)
s=b-n-1
for(r=d.$flags|0,q=0;q<s;++q){p=q+n+1
if(!(p<j))return A.d(a,p)
o=a[p]
p=B.a.O((o&k)>>>0,l)
r&2&&A.A(d)
if(!(q<d.length))return A.d(d,q)
d[q]=(p|t)>>>0
t=B.a.a4(o,m)}r&2&&A.A(d)
if(!(s>=0&&s<d.length))return A.d(d,s)
d[s]=t},
fz(a,b,c,d){var t,s,r,q,p=b-d
if(p===0)for(t=b-1,s=a.length,r=c.length;t>=0;--t){if(!(t<s))return A.d(a,t)
q=a[t]
if(!(t<r))return A.d(c,t)
p=q-c[t]
if(p!==0)return p}return p},
mm(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.d(a,p)
o=a[p]
if(!(p<s))return A.d(c,p)
q+=o+c[p]
r&2&&A.A(e)
if(!(p<e.length))return A.d(e,p)
e[p]=q&65535
q=B.a.R(q,16)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.d(a,p)
q+=a[p]
r&2&&A.A(e)
if(!(p<e.length))return A.d(e,p)
e[p]=q&65535
q=B.a.R(q,16)}r&2&&A.A(e)
if(!(b>=0&&b<e.length))return A.d(e,b)
e[b]=q},
du(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.d(a,p)
o=a[p]
if(!(p<s))return A.d(c,p)
q+=o-c[p]
r&2&&A.A(e)
if(!(p<e.length))return A.d(e,p)
e[p]=q&65535
q=0-(B.a.R(q,16)&1)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.d(a,p)
q+=a[p]
r&2&&A.A(e)
if(!(p<e.length))return A.d(e,p)
e[p]=q&65535
q=0-(B.a.R(q,16)&1)}},
jW(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l
if(a===0)return
for(t=b.length,s=d.length,r=d.$flags|0,q=0;--f,f>=0;e=m,c=p){p=c+1
if(!(c<t))return A.d(b,c)
o=b[c]
if(!(e>=0&&e<s))return A.d(d,e)
n=a*o+d[e]+q
m=e+1
r&2&&A.A(d)
d[e]=n&65535
q=B.a.q(n,65536)}for(;q!==0;e=m){if(!(e>=0&&e<s))return A.d(d,e)
l=d[e]+q
m=e+1
r&2&&A.A(d)
d[e]=l&65535
q=B.a.q(l,65536)}},
mn(a,b,c){var t,s,r,q=b.length
if(!(c>=0&&c<q))return A.d(b,c)
t=b[c]
if(t===a)return 65535
s=c-1
if(!(s>=0&&s<q))return A.d(b,s)
r=B.a.V((t<<16|b[s])>>>0,a)
if(r>65535)return 65535
return r},
nt(a){var t=new A.aa(u.cV)
a.I(0,new A.hT(t))
return t},
bj(a){var t=A.m0(a,null)
if(t!=null)return t
throw A.l(A.cX(a,null))},
c2(a,b,c,d){var t,s=c?J.jm(a,d):J.jl(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
c3(a,b,c){var t,s=A.e([],c.i("F<0>"))
for(t=J.a8(a);t.k();)B.c.n(s,c.a(t.gm()))
if(b)return s
s.$flags=1
return s},
ac(a,b){var t,s
if(Array.isArray(a))return A.e(a.slice(0),b.i("F<0>"))
t=A.e([],b.i("F<0>"))
for(s=J.a8(a);s.k();)B.c.n(t,s.gm())
return t},
mi(a){var t
A.cd(0,"start")
t=A.mj(a,0,null)
return t},
mj(a,b,c){var t=a.length
if(b>=t)return""
return A.m1(a,b,t)},
b7(a){return new A.bV(a,A.jn(a,!1,!0,!1,!1,""))},
iu(a,b,c){var t=J.a8(b)
if(!t.k())return a
if(c.length===0){do a+=A.o(t.gm())
while(t.k())}else{a+=A.o(t.gm())
while(t.k())a=a+c+A.o(t.gm())}return a},
jt(a,b){return new A.d8(a,b.gbX(),b.gc0(),b.gc_())},
jd(a,b){var t="microsecond"
if(b<0||b>999)throw A.l(A.a_(b,0,999,t,null))
if(a<-864e13||a>864e13)throw A.l(A.a_(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.l(A.aK(b,t,"Time including microseconds is outside valid range"))
return a},
lA(a,b,c,d,e,f,g,h,i){var t=A.m2(a,b,c,d,e,f,g,h,i)
if(t==null)return null
return new A.ax(A.jd(t,h),h,i)},
C(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=$.kw().bT(a)
if(d!=null){t=new A.ef()
s=d.b
if(1>=s.length)return A.d(s,1)
r=s[1]
r.toString
q=A.bj(r)
if(2>=s.length)return A.d(s,2)
r=s[2]
r.toString
p=A.bj(r)
if(3>=s.length)return A.d(s,3)
r=s[3]
r.toString
o=A.bj(r)
if(4>=s.length)return A.d(s,4)
n=t.$1(s[4])
if(5>=s.length)return A.d(s,5)
m=t.$1(s[5])
if(6>=s.length)return A.d(s,6)
l=t.$1(s[6])
if(7>=s.length)return A.d(s,7)
k=new A.eg().$1(s[7])
j=B.a.q(k,1000)
r=s.length
if(8>=r)return A.d(s,8)
i=s[8]!=null
if(i){if(9>=r)return A.d(s,9)
h=s[9]
if(h!=null){g=h==="-"?-1:1
if(10>=r)return A.d(s,10)
r=s[10]
r.toString
f=A.bj(r)
if(11>=s.length)return A.d(s,11)
m-=g*(t.$1(s[11])+60*f)}}e=A.lA(q,p,o,n,m,l,j,k%1000,i)
if(e==null)throw A.l(A.cX("Time out of range",a))
return e}else throw A.l(A.cX("Invalid date format",a))},
jc(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
lB(a){var t=Math.abs(a),s=a<0?"-":"+"
if(t>=1e5)return s+t
return s+"0"+t},
ee(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
ay(a){if(a>=10)return""+a
return"0"+a},
je(a,b,c){return new A.aY(b+1000*c+864e8*a)},
aZ(a){if(typeof a=="number"||A.iM(a)||a==null)return J.aJ(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jz(a)},
cR(a){return new A.cQ(a)},
bJ(a){return new A.aq(!1,null,null,a)},
aK(a,b,c){return new A.aq(!0,a,b,c)},
kW(a,b,c){return a},
jC(a,b){return new A.cc(null,null,!0,a,b,"Value not in range")},
a_(a,b,c,d,e){return new A.cc(b,c,!0,a,d,"Invalid value")},
is(a,b,c){if(0>a||a>c)throw A.l(A.a_(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.l(A.a_(b,a,c,"end",null))
return b}return c},
cd(a,b){if(a<0)throw A.l(A.a_(a,0,null,b,null))
return a},
eF(a,b,c,d){return new A.cY(b,!0,a,d,"Index out of range")},
by(a){return new A.cn(a)},
jN(a){return new A.dp(a)},
jF(a){return new A.ch(a)},
S(a){return new A.cV(a)},
cX(a,b){return new A.ey(a,b)},
lM(a,b,c){var t,s
if(A.iQ(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.e([],u.s)
B.c.n($.af,a)
try{A.ni(a,t)}finally{if(0>=$.af.length)return A.d($.af,-1)
$.af.pop()}s=A.iu(b,u.R.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
ij(a,b,c){var t,s
if(A.iQ(a))return b+"..."+c
t=new A.b9(b)
B.c.n($.af,a)
try{s=t
s.a=A.iu(s.a,a,", ")}finally{if(0>=$.af.length)return A.d($.af,-1)
$.af.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
ni(a,b){var t,s,r,q,p,o,n,m=a.gt(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.o(m.gm())
B.c.n(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.d(b,-1)
s=b.pop()
if(0>=b.length)return A.d(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.k()){if(k<=4){B.c.n(b,A.o(q))
return}s=A.o(q)
if(0>=b.length)return A.d(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.k();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.d(b,-1)
l-=b.pop().length+2;--k}B.c.n(b,"...")
return}}r=A.o(q)
s=A.o(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.d(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.c.n(b,n)
B.c.n(b,r)
B.c.n(b,s)},
eY(a,b,c,d){var t
if(B.j===c){t=B.a.gC(a)
b=J.al(b)
return A.fm(A.aE(A.aE($.dH(),t),b))}if(B.j===d){t=B.a.gC(a)
b=J.al(b)
c=J.al(c)
return A.fm(A.aE(A.aE(A.aE($.dH(),t),b),c))}t=B.a.gC(a)
b=J.al(b)
c=J.al(c)
d=J.al(d)
d=A.fm(A.aE(A.aE(A.aE(A.aE($.dH(),t),b),c),d))
return d},
lX(a){var t,s,r=$.dH()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.Y)(a),++s)r=A.aE(r,J.al(a[s]))
return A.fm(r)},
T:function T(a,b,c){this.a=a
this.b=b
this.c=c},
fA:function fA(){},
fB:function fB(){},
hT:function hT(a){this.a=a},
eW:function eW(a,b){this.a=a
this.b=b},
ax:function ax(a,b,c){this.a=a
this.b=b
this.c=c},
ef:function ef(){},
eg:function eg(){},
aY:function aY(a){this.a=a},
fE:function fE(){},
L:function L(){},
cQ:function cQ(a){this.a=a},
ck:function ck(){},
aq:function aq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cc:function cc(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cY:function cY(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
d8:function d8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cn:function cn(a){this.a=a},
dp:function dp(a){this.a=a},
ch:function ch(a){this.a=a},
cV:function cV(a){this.a=a},
d9:function d9(){},
cg:function cg(){},
fF:function fF(a){this.a=a},
ey:function ey(a,b){this.a=a
this.b=b},
cZ:function cZ(){},
j:function j(){},
I:function I(a,b,c){this.a=a
this.b=b
this.$ti=c},
b5:function b5(){},
D:function D(){},
b9:function b9(a){this.a=a},
aW(a){var t
u.g.a(a)
t=a==null?B.e:a
return J.X(t,u.P)},
lQ(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="weight_g",a1="on",a2=864e8,a3=u.P,a4=a3.a(a9.h(0,"figures")),a5=A.h(a8.h(0,"today")),a6=A.aW(a9.h(0,"days")),a7=A.e([],u.X)
for(t=a6.$ti,s=new A.w(a6,a6.gj(0),t.i("w<k.E>")),r=t.i("k.E");s.k();){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,a0)!=null)a7.push(q)}p=A.ii(a7,a3)
a3=a7.length
o=a3>1?a7[a3-2]:a
a3=p==null
n=a
if(!a3&&o!=null){a7=A.h(o.h(0,a1))
m=B.a.q(A.C(A.h(p.h(0,a1))+"T00:00:00Z").W(A.C(a7+"T00:00:00Z")).a,a2)
l=A.f(p.h(0,a0))-A.f(o.h(0,a0))
if(m>0&&l>0){a7=u.t
s=A.e([l],a7)
a7=A.e([m],a7)
n=A.x(A.i(s),A.i(a7))}}if(a3)k=0
else{a7=A.h(p.h(0,a1))
k=B.a.q(A.C(a5+"T00:00:00Z").W(A.C(a7+"T00:00:00Z")).a,a2)}a7=t.i("u(k.E)")
t=t.i("z<k.E>")
j=A.ac(new A.z(a6,a7.a(new A.eM(a5)),t),t.i("j.E"))
s=j.length
s=s>3?s-3:0
i=A.jH(j,s,a,A.R(j).c).bd(0)
s=new A.eQ()
h=A.j1(a9,a5)
g=A.f(a4.h(0,"left"))
f=B.c.H(i,0,new A.eN(h,g),u.S)
e=new A.z(a6,a7.a(new A.eO(a5)),t)
d=new A.z(e,t.i("u(j.E)").a(new A.eP()),t.i("z<j.E>")).gj(0)
c=s.$2(i,"feed_g")
b=s.$2(i,"feed_p")
if(a3)a7=a
else{a7=A.f(p.h(0,a0))
a7+=(n==null?0:n)*k}a3=a3?a:p.h(0,a1)
if(f>0){t=u.t
r=A.e([c],t)
t=A.e([f],t)
t=A.x(A.i(r),A.i(t))}else t=a
if(c>0&&b>0){r=u.t
q=A.e([b,1000],r)
r=A.e([c],r)
r=A.x(A.i(q),A.i(r))}else r=a
if(d>0&&g>0){q=u.t
s=A.e([s.$2(e,"dead"),1e5],q)
q=A.e([g,d],q)
q=A.x(A.i(s),A.i(q))
s=q}else s=0
return A.y(["birds",g,"avg_g",a7,"weighed_on",a3,"gain_g",n,"feed_g",t,"feed_price_p",r,"death_100k",s,"other_p",0],u.N,u.z)},
lS(b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="no_loss_price_p",a7=A.p(b5.h(0,"birds")),a8=A.p(b5.h(0,"avg_g")),a9=A.p(b5.h(0,"gain_g")),b0=A.p(b5.h(0,"feed_g")),b1=A.p(b5.h(0,"feed_price_p")),b2=A.p(b5.h(0,"price_p"))
if(a7==null||a7<1||a8==null||a9==null||b0==null||b1==null||b2==null)return null
t=A.p(b5.h(0,"death_100k"))
if(t==null)t=0
s=A.p(b5.h(0,"step_p"))
if(s==null)s=0
r=A.h(b3.h(0,"today"))
q=A.e([],u.X)
p=A.lP(b3,b4,r)
o=p===0
n=o?0:null
for(m=u.N,l=u.z,k=p==null,j=!k,i=r+"T00:00:00Z",h=1e5-t,g=u.t,f=a7,e=0,d=0,c=0,b=0,a=1;a<=7;++a){a0=a-1
a1=A.p(b5.h(0,"other_p"))
if(a1==null)a1=0
a2=b2+s*a0
if(a2<0)a2=0
a3=b2+s*a
a4=a3<0
a5=a4?0:a3
a5=A.j8(a8+a9*a0,f,t,b0,b1,a9,a1,a2,a5).b
e+=a5
a2=A.e([f,h],g)
a1=A.e([1e5],g)
f=A.x(A.i(a2),A.i(a1))
if(e>c){c=e
d=a}a0=!1
if(j)if(a>=p)a0=n==null||e>b
if(a0){b=e
n=a}a0=B.d.B(A.C(i).M(864e8*a).K(),0,10)
a1=a4?0:a3
a2=!j||a<p
B.c.n(q,A.y(["day",a,"on",a0,"gain_p",a5,"sum_p",e,"avg_g",a8+a9*a,"price_p",a1,"held",a2],m,l))}j=A.e([a7*a8,b2],g)
g=A.e([1000],g)
g=A.x(A.i(j),A.i(g))
j=u.P
if(A.bf(j.a(b4.h(0,"figures")).h(0,a6))){j=B.a.v(b2,A.f(j.a(b4.h(0,"figures")).h(0,a6)))+1
if(!(j>=0&&j<3))return A.d(B.l,j)
j=B.l[j]}else j=null
return A.y(["rows",q,"best",d,"best_p",c,"held",!o,"unknown",k,"free_in",p,"best_free",n,"value_p",g,"verdict",j],m,l)},
lP(a,b,c){var t,s,r,q,p,o,n,m,l,k
for(t=A.ji(A.aW(a.h(0,"holds")),null,A.h(b.h(0,"id")),c,"meat"),s=t.length,r=c+"T00:00:00Z",q=0,p=0;p<t.length;t.length===s||(0,A.Y)(t),++p){o=t[p]
n=A.h(o.h(0,"last_dose_on"))
m=A.id(A.p(o.h(0,"meat_days")),n).a
if(m==null)return null
n=A.C(m+"T00:00:00Z")
l=A.C(r)
k=B.a.q(n.b-l.b+1000*(n.a-l.a),864e8)
if(k>q)q=k}return q},
lR(a){var t,s,r,q,p,o,n
if(a.h(0,"unknown")===!0)return $.c?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987\u0964 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"How long the medicine holds the sale is not known. Ask the vet first and write it down."
t=A.p(a.h(0,"best_free"))
if(t==null)return $.c?"\u0986\u0997\u09be\u09ae\u09c0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7 \u09a8\u09be, \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u099a\u09b2\u099b\u09c7\u0964":"No sale within 7 days, a withdrawal period is running."
if(t===0)return $.c?"\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, \u09b0\u09be\u0996\u09b2\u09c7 \u09b2\u09be\u09ad \u09ac\u09be\u09a1\u09bc\u09c7 \u09a8\u09be\u0964 \u0986\u099c \u09ac\u09c7\u099a\u09be \u09ad\u09be\u09b2\u09cb\u0964":"By this sum, keeping them brings nothing more."
s=u.j.a(a.h(0,"rows"))
r=t-1
if(!(r>=0&&r<s.length))return A.d(s,r)
q=A.f(J.K(A.R(s).i("ag<1,m<b,@>>").y[1].a(s[r]),"sum_p"))
s=u.t
if(q>0){r=A.aQ(t)
p=A.e([q],s)
o=A.e([1e4],s)
o="\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, "+r+" \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.a7(A.x(A.i(p),A.i(o))*1e4,!0)+" \u09ac\u09c7\u09b6\u09bf \u09a5\u09be\u0995\u09c7\u0964"
p=A.aQ(t)
r=A.e([q],s)
s=A.e([1e4],s)
s="By this sum, "+p+" more leave about "+A.a7(A.x(A.i(r),A.i(s))*1e4,!0)+" more."
if($.c)s=o}else{r=A.aQ(t)
p=-q
o=A.e([p],s)
n=A.e([1e4],s)
n="\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7\u09c7 "+r+" \u09aa\u09b0 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7, \u09a4\u09be\u09a4\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.a7(A.x(A.i(o),A.i(n))*1e4,!0)+" \u0995\u09ae \u09a5\u09be\u0995\u09c7\u0964"
o=A.aQ(t)
p=A.e([p],s)
s=A.e([1e4],s)
s="They may be sold in "+o+", and that leaves about "+A.a7(A.x(A.i(p),A.i(s))*1e4,!0)+" less."
if($.c)s=n}return s},
j1(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=u.P,h=A.ar(j,i)
for(t=A.aW(a.h(0,"days")),s=t.$ti,t=new A.w(t,t.gj(0),s.i("w<k.E>")),s=s.i("k.E");t.k();){r=t.d
if(r==null)r=s.a(r)
h.p(0,A.h(r.h(0,"on")),r)}q=A.h(a.h(0,"placed_on"))
p=A.ar(j,u.S)
o=A.f(i.a(a.h(0,"figures")).h(0,"left"))
for(j=b+"T00:00:00Z",n=0;n<=60;++n){m=B.d.B(A.C(j).M(864e8*-n).K(),0,10)
if(m===q)i=0
else i=m<q?-1:1
if(i<0)break
p.p(0,m,o)
l=h.h(0,m)
if(l==null)continue
i=new A.dT(l)
t=i.$1("dead")
s=i.$1("culled")
if(typeof t!=="number")return t.a8()
if(typeof s!=="number")return A.ai(s)
r=i.$1("sold")
if(typeof r!=="number")return A.ai(r)
k=i.$1("moved")
if(typeof k!=="number")return A.ai(k)
i=i.$1("came")
if(typeof i!=="number")return A.ai(i)
o+=t+s+r+k-i}return p},
l_(a,b){var t=A.aW(a.h(0,"past")),s=t.$ti
return A.bp(new A.z(t,s.i("u(k.E)").a(new A.dO(b)),s.i("z<k.E>")),u.P)},
dU(a){var t
switch(a){case"sudden":t=$.c?"\u09b9\u09a0\u09be\u09ce \u09ae\u09b0\u09c7\u099b\u09c7":"Died suddenly"
break
case"heat":t=$.c?"\u0997\u09b0\u09ae\u09c7 \u09b9\u09be\u0981\u09aa\u09be\u099a\u09cd\u099b\u09bf\u09b2":"Panting in the heat"
break
case"crushed":t=$.c?"\u099a\u09be\u09aa\u09be \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Crushed in a heap"
break
case"weak":t=$.c?"\u09a6\u09c1\u09b0\u09cd\u09ac\u09b2, \u099b\u09cb\u099f":"Weak and small"
break
case"legs":t=$.c?"\u09aa\u09be\u09af\u09bc\u09c7 \u09b8\u09ae\u09b8\u09cd\u09af\u09be":"Trouble with the legs"
break
case"belly":t=$.c?"\u09aa\u09c7\u099f \u09ab\u09cb\u09b2\u09be":"Swollen belly"
break
case"droppings":t=$.c?"\u09aa\u09be\u09a4\u09b2\u09be \u09ac\u09be \u09b0\u0995\u09cd\u09a4 \u09aa\u09be\u09af\u09bc\u0996\u09be\u09a8\u09be":"Loose or bloody droppings"
break
case"breathing":t=$.c?"\u09b6\u09cd\u09ac\u09be\u09b8\u0995\u09b7\u09cd\u099f, \u0995\u09be\u09b6\u09bf":"Trouble breathing, cough"
break
case"injury":t=$.c?"\u0986\u0998\u09be\u09a4 \u09ac\u09be \u09a0\u09cb\u0995\u09b0":"Injury or pecking"
break
case"predator":t=$.c?"\u09b6\u09bf\u09af\u09bc\u09be\u09b2, \u09ac\u09c7\u099c\u09bf \u09ac\u09be \u0987\u0981\u09a6\u09c1\u09b0":"Fox, mongoose or rat"
break
default:t=$.c?"\u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987":"Not known"
break}return t},
l3(a){var t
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
l2(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=A.Q(A.h(a8.h(0,"today")),-a9+1),a3=u.N,a4=u.S,a5=A.ar(a3,a4),a6=u.X,a7=A.e([],a6)
for(t=A.aW(a8.h(0,"batches")),s=t.$ti,t=new A.w(t,t.gj(0),s.i("w<k.E>")),r=u.z,q=u.P,p=u.f,o=u.g,s=s.i("k.E"),n=0;t.k();){m=t.d
if(m==null)m=s.a(m)
if(b0!=null&&!J.v(m.h(0,"id"),b0))continue
l=A.ar(a3,a4)
k=A.e([],a6)
j=o.a(m.h(0,"days"))
j=J.X(j==null?B.e:j,q)
i=j.$ti
j=new A.w(j,j.gj(0),i.i("w<k.E>"))
i=i.i("k.E")
h=0
while(j.k()){g=j.d
if(g==null)g=i.a(g)
f=A.p(g.h(0,"dead"))
if(f==null)f=0
if(f!==0){e=A.h(g.h(0,"on"))
if(e===a2)e=0
else e=e<a2?-1:1
e=e<0}else e=!0
if(e)continue
e=A.ar(a3,a4)
d=(p.b(g.h(0,"signs"))?p.a(g.h(0,"signs")):B.f).gX()
d=d.gt(d)
while(d.k()){c=d.gm()
e.p(0,A.h(c.a),A.f(c.b))}b=f-new A.c1(e,e.$ti.i("c1<2>")).H(0,0,new A.dP(),a4)
if(b>0){d=e.h(0,"unknown")
e.p(0,"unknown",(d==null?0:d)+b)}e.I(0,new A.dQ(l))
B.c.n(k,A.y(["on",g.h(0,"on"),"dead",f,"signs",e],a3,r))
h+=f}if(h===0)continue
l.I(0,new A.dR(a5))
n+=h
B.c.n(a7,A.y(["batch_id",m.h(0,"id"),"dead",h,"signs",l,"days",k],a3,r))}a4=a5.$ti.i("ab<1,2>")
a=A.ac(new A.ab(a5,a4),a4.i("j.E"))
B.c.a_(a,new A.dS())
a4=A.e([],u.d)
for(a6=a.length,t=u.O,s=n>0,q=u.t,a0=0;a0<a.length;a.length===a6||(0,A.Y)(a),++a0){a1=a[a0]
p=a1.b
if(s){o=A.e([p,1000],q)
m=A.e([n],q)
m=A.x(A.i(o),A.i(m))
o=m}else o=null
a4.push(A.y(["sign",a1.a,"n",p,"x10",o],a3,t))}return A.y(["dead",n,"signs",a4,"sheds",a7],a3,r)},
l0(a){var t
switch(a){case"huddled":t=B.dF
break
case"far":t=B.ck
break
case"side":t=B.cv
break
default:t=B.bP
break}return t},
j0(a){var t
switch(a){case"huddled":t=$.c?"\u0997\u09be\u09a6\u09be\u0997\u09be\u09a6\u09bf \u0995\u09b0\u09c7 \u0986\u099b\u09c7":"Huddled together"
break
case"far":t=$.c?"\u09a4\u09be\u09aa \u09a5\u09c7\u0995\u09c7 \u09a6\u09c2\u09b0\u09c7 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Far from the heat"
break
case"side":t=$.c?"\u098f\u0995 \u09aa\u09be\u09b6\u09c7 \u099c\u09a1\u09bc\u09cb":"All on one side"
break
default:t=$.c?"\u09b8\u09ae\u09be\u09a8 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Spread evenly"
break}return t},
l1(a){var t
switch(a){case"huddled":t=$.c?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be \u09b2\u09be\u0997\u099b\u09c7\u0964 \u09a4\u09be\u09aa \u09ac\u09be\u09a1\u09bc\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a8\u09be\u09ae\u09be\u09a8\u0964":"They are cold. More heat, or the brooder lower."
break
case"far":t=$.c?"\u09ac\u09c7\u09b6\u09bf \u0997\u09b0\u09ae\u0964 \u09a4\u09be\u09aa \u0995\u09ae\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a4\u09c1\u09b2\u09c1\u09a8\u0964":"Too warm. Less heat, or the brooder higher."
break
case"side":t=$.c?"\u098f\u0995 \u09a6\u09bf\u0995 \u09a5\u09c7\u0995\u09c7 \u09ac\u09be\u09a4\u09be\u09b8 \u0986\u09b8\u099b\u09c7, \u09ac\u09be \u0986\u09b2\u09cb \u09b8\u09ae\u09be\u09a8 \u09a8\u09af\u09bc\u0964 \u09aa\u09b0\u09cd\u09a6\u09be \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"A draught, or uneven light. See to the curtains."
break
default:t=$.c?"\u09a4\u09be\u09aa \u09a0\u09bf\u0995 \u0986\u099b\u09c7\u0964":"The warmth is right."
break}return t},
mb(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=u.P,c=d.a(a3.h(0,"figures")),b=A.f(c.h(0,"placed")),a=A.aW(a2.h(0,"past")),a0=a.$ti,a1=a0.i("z<k.E>")
a1=A.jI(new A.z(a,a0.i("u(k.E)").a(new A.fc(a3)),a1),5,a1.i("j.E"))
t=A.ac(a1,A.H(a1).i("j.E"))
s=new A.fg()
a=u.X
r=A.e([],a)
for(a0=u.N,a1=u.z,q=u.S,p=u.t,o=0;o<6;++o){n=B.bT[o]
m=n.a
l=n.b
k=s.$2(c,m)
if(k==null)continue
n=A.e([],p)
for(j=t.length,i=0;i<t.length;t.length===j||(0,A.Y)(t),++i){h=s.$2(d.a(t[i].h(0,"figures")),m)
if(h!=null)n.push(h)}if(n.length===0)g=null
else{j=A.e([B.c.H(n,0,new A.fd(),q)],p)
n=A.e([n.length],p)
g=A.x(A.i(j),A.i(n))}B.c.n(r,A.y(["key",m,"value",k,"before",g,"better",g==null||l==null||g===k?null:k<g===l],a0,a1))}d=u.f
d=(d.b(c.h(0,"costs_p"))?d.a(c.h(0,"costs_p")):B.f).gX().a7(0,new A.fe())
f=A.ac(d,d.$ti.i("j.E"))
B.c.a_(f,new A.ff())
d=t.length
a=A.e([],a)
for(q=f.length,o=0;o<f.length;f.length===q||(0,A.Y)(f),++o){e=f[o]
n=A.f(e.b)
j=A.f(c.h(0,"cost_p"))
if(j>0){h=A.e([n,1000],p)
j=A.e([j],p)
j=A.x(A.i(h),A.i(j))}else j=null
a.push(A.y(["kind",e.a,"p",n,"x10",j],a0,a1))}return A.y(["lines",r,"earlier",d,"costs",a,"next",A.ma(a3,r,b)],a0,a1)},
jD(a){var t
switch(a){case"profit_each_p":t=$.c?"\u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7 \u09b2\u09be\u09ad":"Profit of one bird"
break
case"fcr_x100":t=$.c?"\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af":"Feed for 1 kg"
break
case"death_x10":t=$.c?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b9\u09be\u09b0":"Deaths"
break
case"epef":t=$.c?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09a8\u09ae\u09cd\u09ac\u09b0 (EPEF)":"Score of the batch (EPEF)"
break
case"cost_per_kg_p":t=$.c?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a":"Cost of 1 kg"
break
case"gain_x10":t=$.c?"\u09a6\u09bf\u09a8\u09c7 \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7":"Gain in a day"
break
default:t=$.c?"\u0995\u09a4 \u09a6\u09bf\u09a8 \u099b\u09bf\u09b2":"Days"
break}return t},
fh(a,b){var t,s,r=null
A:{if("profit_each_p"===a||"cost_per_kg_p"===a){t=A.a7(b,!1)
break A}if("fcr_x100"===a){t=A.aC(b,2,r)
s=$.c?"\u0995\u09c7\u099c\u09bf":"kg"
s=t+" "+s
t=s
break A}if("death_x10"===a){t=A.aC(b,1,r)+"%"
break A}if("age_days"===a){t=A.aQ(b)
break A}if("gain_x10"===a){t=A.aC(b,1,r)
s=$.c?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
s=t+" "+s
t=s
break A}t=A.q(A.r(b),r)
break A}return t},
ma(a,b,c){var t,s,r="fcr_x100",q=u.P.a(a.h(0,"figures")),p=A.e([],u.s),o=new A.fa(b),n=u.f
n=(n.b(q.h(0,"signs"))?n.a(q.h(0,"signs")):B.f).gX().a7(0,new A.f8())
t=A.ac(n,n.$ti.i("j.E"))
B.c.a_(t,new A.f9())
if(o.$1("death_x10")){if(t.length===0)n=$.c?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf, \u0986\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987\u0964 \u09aa\u09b0\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a\u09c7 \u0995\u09c0 \u09a6\u09c7\u0996\u09c7 \u09ae\u09b0\u099b\u09c7 \u09a4\u09be \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"More died than before, and no signs were written. Write them in the next batch."
else{n="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf\u0964 \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.dU(A.o(B.c.gaa(t).a))+" ("+A.q(A.r(A.f(B.c.gaa(t).b)),null)+"\u099f\u09bf)\u0964"
s="More died than before. Seen most: "+A.dU(A.o(B.c.gaa(t).a)).toLowerCase()+" ("+A.o(B.c.gaa(t).b)+")."
n=$.c?n:s}B.c.n(p,n)}if(o.$1(r))B.c.n(p,$.c?"\u09e7 \u0995\u09c7\u099c\u09bf \u0993\u099c\u09a8\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0997\u09c7\u099b\u09c7\u0964 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09be\u09a4\u09cd\u09b0\u09c7\u09b0 \u0989\u099a\u09cd\u099a\u09a4\u09be, \u0985\u09aa\u099a\u09af\u09bc \u0986\u09b0 \u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram took more feed. Look at the height of the feeders, at waste, and weigh more often.")
if(o.$1("cost_per_kg_p")&&!o.$1(r))B.c.n(p,$.c?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7, \u0995\u09bf\u09a8\u09cd\u09a4\u09c1 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09b0\u09bf\u09ae\u09be\u09a3 \u09ac\u09be\u09a1\u09bc\u09c7\u09a8\u09bf\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be, \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0986\u09b0 \u0985\u09a8\u09cd\u09af \u0996\u09b0\u099a \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram cost more, though not for more feed. Compare the price of chicks, of feed and the other costs.")
o=A.p(q.h(0,"missing_days"))
if((o==null?0:o)>0)B.c.n(p,$.c?"\u0995\u09bf\u099b\u09c1 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09a8\u09bf, \u09a4\u09be\u0987 \u09ab\u09b2 \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995\u0964":"Some days were not written, so the figures are estimates.")
return p},
lz(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h=u.N,g=A.ar(h,u.D)
for(t=A.aW(a.h(0,"past")),s=t.$ti,r=s.i("u(k.E)").a(new A.e3(c)),t=t.gt(t),s=new A.ao(t,r,s.i("ao<k.E>")),r=b==="hatchery",q=u.P,p=u.X;s.k();){o=t.gm()
n=r?A.E(o.h(0,"hatchery_id")):A.ly(a,o)
if(n!=null){m=g.h(0,n)
if(m==null){m=A.e([],p)
g.p(0,n,m)}J.iY(m,q.a(o.h(0,"figures")))}}l=new A.eb(b,a)
k=new A.e9()
t=A.e([],p)
for(s=new A.ab(g,g.$ti.i("ab<1,2>")).gt(0),r=u.z;s.k();){j=s.d
q=l.$1(j.a)
if(q==null)q=$.c?"\u09a8\u09be\u09ae \u09a8\u09c7\u0987":"No name"
p=j.b
o=J.J(p)
t.push(A.y(["name",q,"batches",o.gj(p),"enough",o.gj(p)>=3,"fcr_x100",k.$2(p,new A.e4()),"death_x10",k.$2(p,new A.e5()),"profit_each_p",k.$2(p,new A.e6())],h,r))}s=u.r
i=A.ac(new A.z(t,u.h1.a(new A.e7()),s),s.i("j.E"))
B.c.a_(t,new A.e8(new A.ed()))
return A.y(["rows",t,"enough",i.length>=2,"least",3],h,r)},
ly(a,b){var t,s,r,q,p,o,n,m=u.P,l=m.a(b.h(0,"figures")).h(0,"feeds"),k=A.ar(u.N,u.S)
if(!u.f.b(l))return null
for(t=l.gX(),t=t.gt(t),s=u.g;t.k();){r=t.gm()
q=s.a(a.h(0,"items"))
q=J.X(q==null?B.e:q,m)
p=q.$ti
o=A.bp(new A.z(q,p.i("u(k.E)").a(new A.e1(r)),p.i("z<k.E>")),m)
if(o==null)continue
q=o.h(0,"maker")
n=A.h(q==null?o.h(0,"name"):q)
q=k.h(0,n)
if(q==null)q=0
k.p(0,n,q+A.f(r.b))}return k.a===0?null:new A.ab(k,k.$ti.i("ab<1,2>")).aK(0,new A.e2()).a},
kZ(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.aW(a.h(0,"past")),k=l.$ti,j=k.i("z<k.E>")
j=A.jI(new A.z(l,k.i("u(k.E)").a(new A.dJ(d)),j),5,j.i("j.E"))
k=A.H(j)
k=A.jr(j,k.i("m<b,@>(j.E)").a(new A.dK()),k.i("j.E"),u.P)
t=A.ac(k,A.H(k).i("j.E"))
s=new A.dM()
if(c==null){l=A.R(t)
r=s.$1(new A.am(t,l.i("a(1)").a(new A.dL()),l.i("am<1,a>")))}else r=c
l=u.t
k=A.e([],l)
for(j=t.length,q=0;q<t.length;t.length===j||(0,A.Y)(t),++q){p=t[q]
if(A.bf(p.h(0,"cost_p"))&&A.f(p.h(0,"placed"))>0){o=A.e([A.f(p.h(0,"cost_p"))],l)
n=A.e([A.f(p.h(0,"placed"))],l)
k.push(A.x(A.i(o),A.i(n)))}}m=s.$1(k)
l=t.length
k=r==null
j=k?null:A.Q(e,-r)
k=!k&&B.d.v(A.Q(e,-r),A.h(a.h(0,"today")))<0
return A.y(["days",r,"batches",l,"place_on",j,"late",k,"each_p",m,"cost_p",m==null?null:m*b],u.N,u.z)},
kY(a){var t,s,r,q,p,o,n,m,l=B.a.q(B.a.q(A.C(a+"T00:00:00Z").W(A.C("0622-07-19T00:00:00Z")).a,864e8)*1e4,3543671),k=u.X,j=A.e([],k)
for(t=l+3,s=u.N,r=u.z,q=l;q<=t;++q)for(p=0;p<3;++p){o=B.dM[p]
j.push(A.y(["what",o.a,"on",A.j9(o.c,o.b,q)],s,r))}n=A.Q(a,540)
k=A.e([],k)
for(t=j.length,p=0;p<j.length;j.length===t||(0,A.Y)(j),++p){m=j[p]
o=A.h(m.h(0,"on"))
if(o===a)o=0
else o=o<a?-1:1
if(o>0){o=A.h(m.h(0,"on"))
if(o===n)o=0
else o=o<n?-1:1
o=o<=0}else o=!1
if(o){o=A.d5(s,r)
o.G(0,m)
o.p(0,"name",A.kX(A.h(m.h(0,"what"))))
k.push(o)}}return k},
kX(a){var t
switch(a){case"ramadan":t=$.c?"\u09b0\u09ae\u099c\u09be\u09a8 \u09b6\u09c1\u09b0\u09c1":"Ramadan begins"
break
case"fitr":t=$.c?"\u0988\u09a6\u09c1\u09b2 \u09ab\u09bf\u09a4\u09b0":"Eid al-Fitr"
break
default:t=$.c?"\u0988\u09a6\u09c1\u09b2 \u0986\u099c\u09b9\u09be":"Eid al-Adha"
break}return t},
eM:function eM(a){this.a=a},
eQ:function eQ(){},
eR:function eR(a){this.a=a},
eN:function eN(a,b){this.a=a
this.b=b},
eO:function eO(a){this.a=a},
eP:function eP(){},
dT:function dT(a){this.a=a},
dO:function dO(a){this.a=a},
dP:function dP(){},
dQ:function dQ(a){this.a=a},
dR:function dR(a){this.a=a},
dS:function dS(){},
fc:function fc(a){this.a=a},
fg:function fg(){},
fd:function fd(){},
fe:function fe(){},
ff:function ff(){},
fa:function fa(a){this.a=a},
fb:function fb(a){this.a=a},
f8:function f8(){},
f9:function f9(){},
e3:function e3(a){this.a=a},
eb:function eb(a,b){this.a=a
this.b=b},
ec:function ec(a){this.a=a},
e9:function e9(){},
ea:function ea(){},
e4:function e4(){},
e5:function e5(){},
e6:function e6(){},
e7:function e7(){},
ed:function ed(){},
e8:function e8(a){this.a=a},
e1:function e1(a){this.a=a},
e2:function e2(){},
dJ:function dJ(a){this.a=a},
dK:function dK(){},
dM:function dM(){},
dN:function dN(){},
dL:function dL(){},
i(a){return B.c.H(a,$.bI(),new A.dV(),u._)},
x(a,b){var t=a.gaM(0),s=b.gaM(0),r=a.a?a.U(0):a,q=b.a?b.U(0):b,p=$.iX()
return t*s*r.a9(0,p).a8(0,q).V(0,q.a9(0,p)).af(0)},
bn(a){return J.ib(a,0,new A.dW(),u.S)},
l9(a,b,c,d,e){return A.f(d)-A.f(b)-A.f(a)-A.f(e)-A.f(c)},
lk(a,b){return A.f(b)*A.f(a)},
lh(a,b){var t,s
A.f(a)
A.f(b)
if(b>0){t=u.t
s=A.e([a,100],t)
t=A.e([b],t)
t=A.x(A.i(s),A.i(t))}else t=null
return t},
j7(a,b,c,d){var t,s
A.f(c)
A.f(d)
A.f(a)
A.f(b)
if(c>0&&a>0&&b>0){t=u.t
s=A.e([10,d,d],t)
t=A.e([c,a,b],t)
t=A.x(A.i(s),A.i(t))}else t=null
return t},
lb(a,b){var t,s
A.f(a)
A.f(b)
if(b>0){t=u.t
s=A.e([a,1000],t)
t=A.e([b],t)
t=A.x(A.i(s),A.i(t))}else t=null
return t},
ln(a,b){var t=B.a.v(A.f(b),A.f(a))+1
if(!(t>=0&&t<3))return A.d(B.l,t)
return B.l[t]},
j8(a,b,c,d,e,f,g,h,i){var t,s
A.f(b)
A.f(a)
A.f(f)
A.f(d)
A.f(e)
A.f(g)
A.f(c)
A.f(h)
t=u.t
s=A.x(A.i(A.e([b,1e5-c,a+f,A.f(i)],t)).a2(0,A.i(A.e([b,1e5,a,h],t))).a2(0,A.i(A.e([b,1e5,d,e],t))).a2(0,A.i(A.e([g,1e8],t))),A.dt(1e8))
return new A.cy(s>0?"keep":"sell",s)},
l8(a,b,c,d,e){var t,s,r,q,p,o=A.R(e),n=o.i("a(1)")
o=o.i("am<1,a>")
t=A.bn(new A.am(e,n.a(new A.dX()),o))
s=A.bn(new A.am(e,n.a(new A.dY()),o))
o=A.bn(new A.am(e,n.a(new A.dZ()),o))
n=t>0
if(n){r=u.t
q=A.e([c,100],r)
r=A.e([t],r)
r=A.x(A.i(q),A.i(r))}else r=null
q=A.j7(a,c,d,t)
if(n){n=u.t
p=A.e([b,1000],n)
n=A.e([t],n)
n=A.x(A.i(p),A.i(n))}else n=null
return new A.cF([o,n,q,r,s,s-b,t])},
lj(a,b){var t,s
A.f(a)
A.f(b)
if(b>0){t=u.t
s=A.e([a,1000],t)
t=A.e([b],t)
t=A.x(A.i(s),A.i(t))}else t=null
return t},
li(a,b,c,d){var t,s
A.f(d)
A.f(b)
A.f(c)
A.f(a)
if(a>0){t=u.t
s=A.e([d,b,c],t)
t=A.e([1000,a],t)
t=A.x(A.i(s),A.i(t))}else t=null
return t},
ic(a,b,c,d){var t,s
A.f(a)
A.f(b)
A.f(c)
A.f(d)
if(a>0){t=u.t
s=A.e([b+c+d],t)
t=A.e([a],t)
t=A.x(A.i(s),A.i(t))}else t=null
return t},
ja(a,b,c,d){var t,s
A.f(a)
A.f(c)
A.f(d)
A.f(b)
t=a>c?a-c:0
s=u.t
t=A.e([t,b,12],s)
s=A.e([d,365],s)
return A.x(A.i(t),A.i(s))},
ll(a,b){var t,s
A.f(a)
A.f(b)
if(b>0){t=u.t
s=A.e([a,1000],t)
t=A.e([b],t)
t=A.x(A.i(s),A.i(t))}else t=null
return t},
j6(a,b,c,d){A.f(b)
A.f(d)
A.f(a)
A.f(c)
if(d<=c)return 0
return b>d?B.a.V((d-c)*a+b-d-1,b-d):null},
lg(a,b,c,d){var t,s
A.f(b)
A.f(a)
A.f(d)
t=u.t
s=A.e([A.f(c)-a,d],t)
t=A.e([10],t)
return b+A.x(A.i(s),A.i(t))},
la(a,b,c,d){var t,s
A.h(d)
A.f(a)
A.f(c)
A.f(b)
t=A.Q(d,a)
s=A.Q(d,c-b)
return new A.cB(A.Q(d,c),s,t)},
j9(a,b,c){A.f(c)
A.f(b)
A.f(a)
return A.Q("1970-01-01",B.a.q(11*c+3,30)+354*c+30*b-B.a.q(b-1,2)+a+1948055-2440588)},
le(a,b){var t
A.f(b)
A.f(a)
if(a>0)t=B.a.V(b>0?b:0,a)
else t=null
return t},
l7(a,b){var t=u.t,s=A.e([A.f(b),A.f(a)],t)
t=A.e([1000],t)
return A.x(A.i(s),A.i(t))},
lc(a,b,c){var t,s,r,q
A.f(a)
A.f(b)
A.f(c)
t=b-a
s=a>0
if(s){r=u.t
q=A.e([t,1000],r)
r=A.e([a],r)
r=A.x(A.i(q),A.i(r))}else r=null
if(s&&c>0){s=u.t
q=A.e([t,365,100],s)
s=A.e([a,c],s)
s=A.x(A.i(q),A.i(s))}else s=null
return new A.cC(t,r,s)},
lo(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.bn(b)
if(e<=0||B.c.ad(b,new A.e_()))return null
t=a<0?-1:1
s=Math.abs(a)
r=A.dt(s)
q=A.dt(e)
p=u.t
o=A.e([],p)
n=A.e([],p)
for(m=b.length,l=q.c===0,k=q.a,j=0;j<b.length;b.length===m||(0,A.Y)(b),++j){i=r.a9(0,A.dt(b[j]))
if(l)A.W(B.m)
B.c.n(o,i.aq(q).af(0))
h=i.aZ(q)
if(h.a)h=k?h.a2(0,q):h.a8(0,q)
B.c.n(n,h.af(0))}m=A.e([],p)
for(g=0;g<b.length;++g)m.push(g)
B.c.a_(m,new A.e0(n))
f=s-A.bn(o)
for(g=0;g<f;++g){if(!(g<m.length))return A.d(m,g)
s=m[g]
if(!(s<o.length))return A.d(o,s)
B.c.p(o,s,o[s]+1)}s=A.e([],p)
for(p=o.length,j=0;j<o.length;o.length===p||(0,A.Y)(o),++j)s.push(o[j]*t)
return s},
id(a,b){var t
A.h(b)
A.p(a)
if(a==null)t=new A.bB(null,null,!1)
else{t=A.Q(b,a)
t=new A.bB(A.Q(b,a+1),t,!0)}return t},
lm(a,b,c){A.h(c)
A.h(b)
A.p(a)
return a==null||B.d.v(c,A.Q(b,a))<=0},
lp(a,b,c){var t,s,r,q=u.gU,p=A.ac(new A.b4(a,q),q.i("j.E")),o=p.length<7,n=A.bn(p)
q=p.length
if(q<3||n<=0)return new A.bC([null,null,o,"none"])
t=c*q-n
q=u.t
s=A.e([n],q)
r=A.e([p.length],q)
r=A.x(A.i(s),A.i(r))
s=A.e([t,1000],q)
q=A.e([n],q)
q=A.x(A.i(s),A.i(q))
if(Math.abs(t)*100>=n*b)s=t<0?"low":"high"
else s="none"
return new A.bC([r,q,o,s])},
ld(a,b,c,d,e){var t
A.f(a)
A.p(b)
A.p(c)
A.p(e)
A.p(d)
if(!(b!=null&&a>b))t=c!=null&&e!=null&&d!=null&&c*e*1e6<a*d*9290304
else t=!0
return t},
lr(a,b,c,d){var t
A.f(c)
A.p(d)
A.f(b)
A.f(a)
t=!1
if(d!=null)if(c>=a)t=c>=(d<1?1:d)*b
return t},
Q(a,b){return B.d.B(A.C(a+"T00:00:00Z").M(A.je(b,0,0).a).K(),0,10)},
l6(a,b){A.h(b)
return B.a.q(A.C(A.h(a)+"T00:00:00Z").W(A.C(b+"T00:00:00Z")).a,864e8)},
lf(a){var t=(A.f(a)+21600)*1000
if(t<-864e13||t>864e13)A.W(A.a_(t,-864e13,864e13,"millisecondsSinceEpoch",null))
return B.d.B(new A.ax(t,0,!0).K(),0,10)},
lq(a,b){A.f(b)
A.f(a)
return b>a?b:a},
dV:function dV(){},
dW:function dW(){},
dX:function dX(){},
dY:function dY(){},
dZ:function dZ(){},
e_:function e_(){},
e0:function e0(a){this.a=a},
jf(a){var t
switch(a){case"cracked":t=$.c?"\u09ab\u09be\u099f\u09be":"Cracked"
break
case"small":t=$.c?"\u099b\u09cb\u099f":"Small"
break
case"dirty":t=$.c?"\u09a8\u09cb\u0982\u09b0\u09be":"Dirty"
break
default:t=$.c?"\u09ad\u09be\u09b2\u09cb":"Good"
break}return t},
ie(a){return J.X(u.j.a(a.h(0,"days")),u.P)},
ig(a,b){var t=A.p(a.h(0,b))
return t==null?0:t},
lH(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="eggs",g=A.j1(a,b),f=A.p(u.P.a(a.h(0,"figures")).h(0,"lay_hens"))
if(f==null)f=0
t=A.e([],u.X)
for(s=A.ie(a),r=s.$ti,s=new A.w(s,s.gj(0),r.i("w<k.E>")),r=r.i("k.E"),q=u.N,p=u.z,o=f>0,n=u.t;s.k();){m=s.d
if(m==null)m=r.a(m)
l=A.p(m.h(0,h))
if((l==null?0:l)>0){l=m.h(0,"on")
k=m.h(0,h)
j=A.p(m.h(0,h))
if(j==null)j=0
i=g.h(0,m.h(0,"on"))
if(i==null)i=0
if(i>0){j=A.e([j,1000],n)
i=A.e([i],n)
i=A.x(A.i(j),A.i(i))
j=i}else j=null
m=A.p(m.h(0,h))
if(m==null)m=0
if(o){m=A.e([m,1000],n)
i=A.e([f],n)
i=A.x(A.i(m),A.i(i))
m=i}else m=null
t.push(A.y(["on",l,"eggs",k,"alive_x10",j,"start_x10",m],q,p))}}return t},
lI(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.S
j=A.ar(j,j)
t=b==null?null:b.h(0,"days")
s=u.g
s.a(t)
if(t==null)t=B.e
t=J.X(t,u.f)
r=t.$ti
t=new A.w(t,t.gj(0),r.i("w<k.E>"))
r=r.i("k.E")
while(t.k()){q=t.d
if(q==null)q=r.a(q)
if(q.h(0,"lay_x10")!=null)j.p(0,B.a.q(A.f(q.h(0,"day")),7),A.f(q.h(0,"lay_x10")))}t=A.e([],u.X)
s=s.a(a.h(0,"lay_weeks"))
if(s==null)s=B.e
s=J.X(s,u.P)
r=s.$ti
s=new A.w(s,s.gj(0),r.i("w<k.E>"))
q=u.N
p=u.z
r=r.i("k.E")
o=u.t
while(s.k()){n=s.d
if(n==null)n=r.a(n)
m=n.h(0,"week")
l=A.f(n.h(0,"eggs"))
k=A.f(n.h(0,"hen_days"))
if(k>0){l=A.e([l,1000],o)
k=A.e([k],o)
k=A.x(A.i(l),A.i(k))
l=k}else l=null
t.push(A.y(["week",m,"x10",l,"standard_x10",j.h(0,n.h(0,"week"))],q,p))}return t},
lC(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="feed_p",g=u.P.a(a.h(0,"figures")),f=u.f,e=f.b(a.h(0,"plan"))?f.a(a.h(0,"plan")):B.f,d=A.E(g.h(0,"lay_from"))
if(d==null||g.h(0,"cost_p")==null)return null
t=A.Q(b,-29)
s=B.d.v(d,t)>0?d:t
f=A.ie(a)
r=f.$ti
q=r.i("z<k.E>")
p=A.ac(new A.z(f,r.i("u(k.E)").a(new A.eh(s)),q),q.i("j.E"))
f=new A.ei(p)
o=f.$1("eggs")
n=B.a.q(A.C(b+"T00:00:00Z").W(A.C(s+"T00:00:00Z")).a,864e8)+1
m=A.p(e.h(0,"lay_months"))
l=A.p(g.h(0,"rear_p"))
if(l==null)l=0
if(m==null)k=null
else{r=A.p(e.h(0,"end_p"))
k=A.ja(l,n,r==null?0:r,m)}r=f.$1(h)
q=f.$1("other_p")
j=f.$1(h)
i=f.$1("other_p")
return A.y(["days",n,"eggs",o,"feed_p",r,"other_p",q,"rear_p",k,"rear_all_p",l,"each_p",A.ic(o,j,i,k==null?0:k),"feed_each_p",A.ic(o,f.$1(h),0,0)],u.N,u.z)},
lG(a){var t,s,r,q,p,o,n,m,l,k,j=u.P,i=j.a(a.h(0,"figures")).h(0,"egg_store"),h=A.e([],u.X),g=u.f
if(!g.b(i))return h
for(t=u.j,s=u.N,r=u.z,q=0;q<4;++q){p=B.w[q]
o=A.p(i.h(0,p))
if(o==null)o=0
for(n=J.X(t.a(a.h(0,"days")),j),m=n.$ti.i("b8<k.E>"),n=new A.b8(n,m),n=new A.w(n,n.gj(0),m.i("w<V.E>")),m=m.i("V.E");n.k();){l=n.d
if(l==null)l=m.a(l)
if(o<=0)break
k=A.p((g.b(l.h(0,"grades"))?g.a(l.h(0,"grades")):B.f).h(0,p))
if(k==null)k=0
if(k<=0)continue
l=l.h(0,"on")
B.c.n(h,A.y(["grade",p,"on",l,"n",k<o?k:o],s,r))
o-=k}if(o>0)B.c.n(h,A.y(["grade",p,"on",null,"n",o],s,r))}B.c.a_(h,new A.eq())
return h},
lD(a,b,c){var t,s,r,q,p,o,n
if(c==null||c<1)return null
t=new A.ek(b,a)
s=t.$3$times(0,"eggs",100)
r=t.$3$times(28,"eggs",100)
q=t.$2(0,"feed_p")
if(s==null||q==null)return null
t=u.t
p=A.e([q,100],t)
o=A.e([c],t)
n=A.x(A.i(p),A.i(o))
o=A.e([s,c],t)
t=A.e([100],t)
t=A.x(A.i(o),A.i(t))
o=r==null
if(o&&s>n)p=null
else p=A.j6(28,o?s:r,n,s)
return A.y(["eggs_x100",s,"need_x100",n,"feed_p",q,"income_p",t,"known",!o,"days",p],u.N,u.z)},
lE(a,b){var t,s,r=A.p(a.h(0,"days"))
if(r===0)return $.c?"\u098f\u0996\u09a8\u0987 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09b8\u09ae\u09be\u09a8 \u09ac\u09be \u09a8\u09bf\u099a\u09c7\u0964 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09a5\u09be \u09ad\u09be\u09ac\u09be\u09b0 \u09b8\u09ae\u09af\u09bc\u0964":"The eggs already bring no more than the feed costs. Time to think of selling the hens."
if(r==null){if(a.h(0,"known")===!0)t=$.c?"\u09a1\u09bf\u09ae \u0995\u09ae\u099b\u09c7 \u09a8\u09be, \u0986\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u098f\u0996\u09a8 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09be\u09b0\u09a3 \u09a8\u09c7\u0987\u0964":"The laying is not falling and pays the feed. No reason to sell the hens now."
else t=$.c?"\u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09a5\u09be\u0995\u09ac\u09c7 \u09a4\u09be \u09ac\u09b2\u09a4\u09c7 \u0986\u09b0\u0993 \u099a\u09be\u09b0 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09be\u0997\u09ac\u09c7\u0964":"The eggs pay the feed. For how long can be said after four more weeks."
return t}if(r>365)t=$.c?"\u098f\u0995 \u09ac\u099b\u09b0\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7 \u09a8\u09be\u0964":"It stays above the cost of feed for more than a year."
else{t="\u098f\u09ad\u09be\u09ac\u09c7 \u0995\u09ae\u09b2\u09c7 "+A.a4(A.Q(b,r))+"-\u098f\u09b0 \u09a6\u09bf\u0995\u09c7 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7\u0964"
s="Falling like this, the eggs stop paying the feed around "+A.a4(A.Q(b,r))+"."
t=$.c?t:s}return t},
lF(a,b){var t,s,r,q,p,o="placed_on",n=null,m=a.h(0,"plan"),l=A.h(a.h(0,o)),k=B.a.q(A.C(b+"T00:00:00Z").W(A.C(l+"T00:00:00Z")).a,864e8)
l=u.f
if(l.b(m)){t=u.g.a(m.h(0,"light"))
if(t==null)t=B.e}else t=B.e
t=A.ac(J.X(t,l),l)
B.c.a_(t,new A.en())
if(t.length===0)return n
s=A.R(t)
r=s.i("u(1)")
s=s.i("z<1>")
q=A.ii(new A.z(t,r.a(new A.eo(k)),s),l)
p=A.bp(new A.z(t,r.a(new A.ep(k)),s),l)
l=q==null?n:q.h(0,"min")
t=p==null
s=t?n:p.h(0,"min")
return A.y(["now_min",l,"next_min",s,"next_on",t?n:A.Q(A.h(a.h(0,o)),A.f(p.h(0,"day")))],u.N,u.z)},
ih(a){var t,s,r=B.a.u(a,60)
if(r===0){r=B.a.q(a,60)
t=A.q(A.r(r),null)+" \u0998\u09a3\u09cd\u099f\u09be"
r=""+r+" hours"
if($.c)r=t}else{t=B.a.q(a,60)
s=A.q(A.r(t),null)+" \u0998\u09a3\u09cd\u099f\u09be "+A.q(A.r(r),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
r=""+t+" h "+r+" min"
if($.c)r=s}return r},
jh(a){var t
switch(a){case"hen":t=$.c?"\u09ae\u09c1\u09b0\u0997\u09bf":"Hen"
break
case"duck":t=$.c?"\u09b9\u09be\u0981\u09b8":"Duck"
break
case"quail":t=$.c?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break
default:t=$.c?"\u0985\u09a8\u09cd\u09af \u09aa\u09be\u0996\u09bf":"Other birds"
break}return t},
eh:function eh(a){this.a=a},
ei:function ei(a){this.a=a},
ej:function ej(a){this.a=a},
eq:function eq(){},
ek:function ek(a,b){this.a=a
this.b=b},
el:function el(a,b,c){this.a=a
this.b=b
this.c=c},
em:function em(a){this.a=a},
en:function en(){},
eo:function eo(a){this.a=a},
ep:function ep(a){this.a=a},
o8(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="weight_g",f=A.h(a.h(0,"placed_on")),e=u.P,d=J.X(u.j.a(a.h(0,"days")),e),c=A.e([],u.dA)
for(t=d.$ti,s=new A.w(d,d.gj(0),t.i("w<k.E>")),t=t.i("k.E"),r=f+"T00:00:00Z";s.k();){q=s.d
if(q==null)q=t.a(q)
if(q.h(0,g)!=null){p=A.C(A.h(q.h(0,"on"))+"T00:00:00Z")
o=A.C(r)
c.push(new A.cz(B.a.q(p.b-o.b+1000*(p.a-o.a),864e8),A.f(q.h(0,g))))}}if(c.length===0)return B.dl
n=e.a(a.h(0,"figures"))
m=A.f(n.h(0,"placed"))
l=!1
if(J.v(a.h(0,"counted_from"),f)){e=A.p(n.h(0,"sold"))
if((e==null?0:e)===0){e=A.p(n.h(0,"moved"))
e=(e==null?0:e)===0&&A.f(n.h(0,"age_days"))<=60
l=e}}k=new A.hZ(d,f)
e=A.e([],u.e)
for(j=0;j<c.length;j=h){i=c[j].a
h=j+1
for(;;){t=c.length
if(j===t-1){if(!(j<t))return A.d(c,j)
t=c[j].a+1}else{if(!(h<t))return A.d(c,h)
t=c[h].a}if(!(i<t))break
e.push(new A.hY(c,j,i,l,k,m).$0());++i}}return e},
hZ:function hZ(a,b){this.a=a
this.b=b},
i_:function i_(a,b){this.a=a
this.b=b},
i0:function i0(a){this.a=a},
hY:function hY(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
jj(a){var t,s,r,q,p,o="weight_g",n=u.P,m=n.a(a.h(0,"figures")),l=A.p(m.h(0,"avg_g")),k=A.E(m.h(0,"avg_on"))
if(l==null||k==null)return null
t=A.e([],u.X)
s=u.g.a(a.h(0,"days"))
s=J.X(s==null?B.e:s,n)
r=s.$ti
s=new A.w(s,s.gj(0),r.i("w<k.E>"))
r=r.i("k.E")
while(s.k()){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,o)!=null)t.push(q)}p=A.bp(t,n)
if(p==null||J.v(p.h(0,"on"),k))return null
n=u.t
t=A.e([l-A.f(p.h(0,o)),10],n)
s=A.h(p.h(0,"on"))
n=A.e([B.a.q(A.C(k+"T00:00:00Z").W(A.C(s+"T00:00:00Z")).a,864e8)],n)
return A.x(A.i(t),A.i(n))},
lL(a,b){return b==="gain_x10"?A.jj(a):A.p(u.P.a(a.h(0,"figures")).h(0,b))},
lK(b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="sold_g",f=null,e="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09b9\u0993\u09af\u09bc\u09be \u0993\u099c\u09a8",d="Weight sold",c="placed",b="All costs",a="live_g",a0="\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8",a1="Weight in the shed",a2=u.P,a3=a2.a(b1.h(0,"figures")),a4=new A.eE(a3),a5=A.E(a3.h(0,"basis_on")),a6=a4.$1("left"),a7=a4.$1("avg_g"),a8=new A.ez(a5,b1),a9=a4.$1("feed_g"),b0=a8.$1("feed_g")
if(typeof a9!=="number")return a9.a2()
if(typeof b0!=="number")return A.ai(b0)
t=a9-b0
b0=a8.$1("dead")
if(typeof b0!=="number")return A.ai(b0)
a9=a8.$1("culled")
if(typeof a9!=="number")return A.ai(a9)
s=a6+b0+a9
a9=a4.$1(g)
b0=s*a7
if(typeof a9!=="number")return a9.a8()
r=a9+b0
q=A.h(b1.h(0,"placed_on"))
a9=a5==null
p=a9?a4.$1("age_days"):B.a.q(A.C(a5+"T00:00:00Z").W(A.C(q+"T00:00:00Z")).a,864e8)
o=new A.eD()
if(a9)n=""
else{a9=" ("+A.a4(a5)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4)"
m=" (until "+A.a4(a5)+")"
n=$.c?a9:m}a9=u.E
m=A.e([],a9)
l=a4.$1(g)
if(typeof l!=="number")return l.L()
if(l>0)m.push(o.$3(e,d,A.aS(a4.$1(g))))
if(s>0&&a7>0)m.push(o.$3("\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8: "+A.q(A.r(s),f)+"\u099f\u09bf \xd7 "+A.q(A.r(a7),f)+" \u0997\u09cd\u09b0\u09be\u09ae","In the shed: "+A.q(A.r(s),f)+" \xd7 "+A.q(A.r(a7),f)+" g",A.aS(b0)))
switch(b2){case"fcr_x100":a2=A.e([o.$3("\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af"+n,"All feed"+n,A.aS(t))],a9)
B.c.G(a2,m)
a2=new A.G(a2,$.c?"\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964 \u09af\u09a4 \u0995\u09ae, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"All feed \xf7 all weight. Lower is better.")
break
case"epef":a2=u.t
b0=A.e([r],a2)
m=a4.$1(c)
if(typeof m!=="number")return m.c6()
l=A.e([m<1?1:a4.$1(c),10],a2)
l=A.aC(A.x(A.i(b0),A.i(l)),2,f)
b0=$.c?"\u0995\u09c7\u099c\u09bf":"kg"
a9=A.e([o.$3("\u09ac\u09c7\u0981\u099a\u09c7 \u09a5\u09be\u0995\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u0993\u099c\u09a8, \u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7","Weight for each bird placed",l+" "+b0),o.$3("\u09ac\u09af\u09bc\u09b8"+n,"Age"+n,A.aQ(p))],a9)
if(r>0){b0=A.e([t,100],a2)
a2=A.e([r],a2)
a2=A.x(A.i(b0),A.i(a2))
a2=a2
a2.toString
a9.push(o.$3("\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af","Feed for 1 kg",A.fh("fcr_x100",a2)))}a2=new A.G(a9,$.c?"\u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09b0 \u0993\u099c\u09a8 (\u0995\u09c7\u099c\u09bf) \xd7 \u09e7\u09e6,\u09e6\u09e6\u09e6 \xf7 (\u09ac\u09af\u09bc\u09b8 \xd7 \u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af)\u0964 \u09af\u09a4 \u09ac\u09c7\u09b6\u09bf, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"Weight for each bird placed (kg) \xd7 10,000 \xf7 (age \xd7 feed for 1 kg). Higher is better.")
break
case"death_x10":a2=A.e([o.$3("\u09ae\u09b0\u09c7\u099b\u09c7","Died",A.q(A.r(a4.$1("dead")),f)),o.$3("\u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2","Placed",A.q(A.r(a4.$1(c)),f))],a9)
a2=new A.G(a2,$.c?"\u09ae\u09b0\u09c7\u099b\u09c7 \xf7 \u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2 \xd7 \u09e7\u09e6\u09e6\u0964 \u09ac\u09be\u09a4\u09bf\u09b2 \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"Died \xf7 placed \xd7 100. Culled birds are not in it.")
break
case"gain_x10":a9=A.e([],a9)
b0=u.g.a(b1.h(0,"days"))
a2=J.X(b0==null?B.e:b0,a2)
b0=a2.$ti
m=b0.i("u(k.E)").a(new A.eC())
a2=a2.gt(a2)
b0=new A.ao(a2,m,b0.i("ao<k.E>"))
while(b0.k()){m=a2.gm()
l=A.a4(A.h(m.h(0,"on")))
m=A.q(A.r(A.f(m.h(0,"weight_g"))),f)
k=$.c?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
a9.push(new A.bA(m+" "+k,l))}a2=new A.G(a9,$.c?"(\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u2212 \u09aa\u09cd\u09b0\u09a5\u09ae \u0993\u099c\u09a8) \xf7 \u09ae\u09be\u099d\u09c7\u09b0 \u09a6\u09bf\u09a8\u0964":"(Last weight \u2212 first weight) \xf7 the days between.")
break
case"cost_per_kg_p":a2=A.e([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.a7(a4.$1("cost_p"),!0))],a9)
a9=a4.$1(g)
if(typeof a9!=="number")return a9.L()
if(a9>0)a2.push(o.$3(e,d,A.aS(a4.$1(g))))
a9=a4.$1(a)
if(typeof a9!=="number")return a9.L()
if(a9>0)a2.push(o.$3(a0,a1,A.aS(a4.$1(a))))
a2=new A.G(a2,$.c?"\u09ae\u09cb\u099f \u0996\u09b0\u099a \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964":"All costs \xf7 all weight.")
break
default:a2=A.e([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.a7(a4.$1("cost_p"),!0)),o.$3("\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09a5\u09c7\u0995\u09c7 \u098f\u09b8\u09c7\u099b\u09c7","Came in from sales",A.a7(a4.$1("income_p"),!0)),o.$3(a0,a1,A.aS(a4.$1(a)))],a9)
a2=new A.G(a2,$.c?"(\u09ae\u09cb\u099f \u0996\u09b0\u099a \u2212 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u099f\u09be\u0995\u09be) \xf7 \u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8\u0964 \u098f\u0996\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09af\u09be \u0996\u09b0\u099a \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac, \u09b8\u09be\u09ae\u09a8\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"(All costs \u2212 money from sales) \xf7 weight in the shed. Costs until now; the feed to come is not in it.")
break}j=a2.a
a9=A.lL(b1,b2)
b0=A.e([],u.o)
for(m=j.length,l=u.N,i=0;i<j.length;j.length===m||(0,A.Y)(j),++i){h=j[i]
b0.push(A.y(["what",h.b,"value",h.a],l,l))}return A.y(["value",a9,"lines",b0,"rule",a2.b],l,u.z)},
eE:function eE(a){this.a=a},
ez:function ez(a,b){this.a=a
this.b=b},
eA:function eA(a){this.a=a},
eB:function eB(a){this.a=a},
eD:function eD(){},
eC:function eC(){},
dm(a,b,c){var t,s,r=u.g.a(a.h(0,b))
if(r==null)r=B.e
t=u.P
r=J.X(r,t)
s=r.$ti
return A.bp(new A.z(r,s.i("u(k.E)").a(new A.fn(c)),s.i("z<k.E>")),t)},
jJ(a,b){var t,s,r,q,p=null,o="name",n=b.h(0,"about")
if(n==null)return p
t=A.dm(a,"batches",n)
if(t!=null){s=A.dm(a,"units",t.h(0,"unit_id"))
s=s==null?p:s.h(0,o)
return A.o(s==null?t.h(0,o):s)}r=A.dm(a,"animals",n)
if(r!=null){s=A.E(r.h(0,o))
if(s==null){s="\u099f\u09cd\u09af\u09be\u0997 "+A.q(A.o(r.h(0,"tag")),p)
q="Tag "+A.o(r.h(0,"tag"))
s=$.c?s:q}return s}s=A.dm(a,"units",n)
if(s==null)s=A.dm(a,"items",n)
return A.E(s==null?p:s.h(0,o))},
iv(a,b){var t,s,r,q=null,p="due_on",o="farm/chick",n="title",m=A.p(b.h(0,"n")),l=A.jJ(a,b),k=new A.fo()
switch(b.h(0,"kind")){case"daily":t=new A.t("ui/note-pencil",k.$2($.c?"\u0986\u099c\u0995\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09bf\u0996\u09c1\u09a8":"write today",l),q)
break
case"missing":t=m===1
if(t){s=A.a4(A.h(b.h(0,p)))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.a4(A.h(b.h(0,p)))+" is not written"
s=$.c?s:r}else{m.toString
s=A.q(A.r(m),q)+" \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.aQ(m)+" not written"
s=$.c?s:r}s=k.$2(s,l)
if(t)t=q
else{t=A.a4(A.h(b.h(0,p)))+" \u09a5\u09c7\u0995\u09c7"
r="since "+A.a4(A.h(b.h(0,p)))
t=$.c?t:r}t=new A.t("ui/calendar-blank",s,t)
break
case"weigh":t=new A.t("farm/weigh",k.$2($.c?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8":"time to weigh",l),q)
break
case"widen":t=new A.t("farm/brooder",k.$2($.c?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0\u09c7\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u09ac\u09be\u09a1\u09bc\u09be\u09a8":"widen the brooder",l),q)
break
case"light":t=m==null
s="\u0986\u099c \u09a5\u09c7\u0995\u09c7 \u0986\u09b2\u09cb "+A.ih(t?0:m)
r=A.ih(t?0:m)+" of light from today"
t=k.$2($.c?s:r,l)
t=new A.t("farm/light",t,$.c?"\u0986\u09aa\u09a8\u09be\u09b0 \u0986\u09b2\u09cb\u09b0 \u09b8\u09c2\u099a\u09bf \u09a5\u09c7\u0995\u09c7":"from your light plan")
break
case"rest":t=new A.t("farm/shed",k.$2($.c?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7, \u09b6\u09c7\u09a1 \u09a4\u09c8\u09b0\u09bf \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"it has rested, see if it is ready",l),q)
break
case"book":m.toString
t="\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ac\u09c1\u0995\u09bf\u0982 \u09a6\u09bf\u09a8: "+A.q(A.r(m),q)+"\u099f\u09bf"
s="Order the chicks: "+A.q(A.r(m),q)
t=$.c?t:s
s="\u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8 "+A.a4(A.o(b.h(0,"on")))
r="to come on "+A.a4(A.o(b.h(0,"on")))
t=new A.t(o,t,$.c?s:r)
break
case"place":m.toString
t="\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.q(A.r(m),q)+"\u099f\u09bf"
s="day of the planned chicks: "+A.q(A.r(m),q)
t=new A.t(o,k.$2($.c?t:s,l),q)
break
case"candle":m.toString
t="\u09a1\u09bf\u09ae \u0986\u09b2\u09cb\u09af\u09bc \u09a7\u09b0\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: "+A.q(A.r(m),q)+"\u099f\u09bf"
s="Look through the eggs: "+A.q(A.r(m),q)
t=$.c?t:s
t=new A.t("farm/candle-egg",t,A.E(b.h(0,n)))
break
case"hatch":m.toString
t="\u0986\u099c \u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09cb\u099f\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.q(A.r(m),q)+"\u099f\u09bf \u09a1\u09bf\u09ae"
s="Day of hatching: "+A.q(A.r(m),q)+" eggs"
t=$.c?t:s
t=new A.t("farm/hatch",t,A.E(b.h(0,n)))
break
case"milk":if(J.v(b.h(0,"task"),"milk:am"))t=$.c?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the morning milk"
else t=$.c?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the evening milk"
m.toString
s=A.q(A.r(m),q)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0 \u09a6\u09c1\u09a7\u09c7"
r=m===1?"1 cow in milk":A.q(A.r(m),q)+" cows in milk"
t=new A.t("farm/milk-can",t,$.c?s:r)
break
case"feed_low":t=A.o(l)
if(m===0){s=t+" \u09b6\u09c7\u09b7"
t+=" has run out"
r=$.c
if(r)t=s
s=r}else{m.toString
s=t+" \u0986\u09b0 "+A.q(A.r(m),q)+" \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7"
t=t+" lasts "+A.aQ(m)
r=$.c
if(r)t=s
s=r}t=new A.t("farm/feed-sack",t,s?"\u0997\u09a4 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09a7\u09b0\u09c7":"at the use of the last 7 days")
break
case"hold_ends":t=A.e([],u.m)
for(s=u.j,r=J.a8(s.a(b.h(0,"what")));r.k();)t.push(B.ea.h(0,r.gm()))
t=B.c.a0(t," \u0993 ")+" \u0986\u099c \u09a5\u09c7\u0995\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7"
s=J.kS(s.a(b.h(0,"what"))," and ")+" may be sold from today"
t=k.$2($.c?t:s,l)
t=new A.t("farm/vial",t,$.c?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"The withdrawal period is over")
break
default:t=new A.t("ui/check-circle",A.o(b.h(0,n)),l)
break}return t},
m9(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.h(a.h(0,"today")),g=A.e([],u.gd)
for(t=h+"T00:00:00Z",s=u.N,r=u.z,q=0;q<b;++q){p=B.d.B(A.C(t).M(864e8*q).K(),0,10)
o=A.d5(s,r)
o.G(0,a)
o.p(0,"today",p)
for(n=A.iw(o),m=n.length,l=0;l<n.length;n.length===m||(0,A.Y)(n),++l){k=n[l]
if(!J.v(k.h(0,"due_on"),p)||J.v(k.h(0,"kind"),"missing")||J.v(k.h(0,"kind"),"feed_low"))continue
j=A.o(k.h(0,"task"))
i=A.E(k.h(0,"time"))
if(i==null)i="09:00"
B.c.n(g,new A.cD([p,j+"@"+p,i,A.iv(o,k).b]))}}B.c.a_(g,new A.f7())
return A.jH(g,0,A.nZ(60,"count",u.S),u.U).bd(0)},
o6(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="dead",f="culled",e="feed_g",d="eggs",c="milk_ml",b="cost_p",a="income_p",a0=u.V.a(a1.h(0,"day"))
if(a0==null)a0=B.f
t=u.f
s=t.a(a1.h(0,"farm")).h(0,"settings")
r=new A.cl(t.b(s)?s:B.f)
q=new A.hX(a0)
p=A.iw(a1)
s=A.m9(a1,2)
o=A.R(s)
n=o.i("u(1)").a(new A.hW(a1))
m=u.s
t=A.e([A.o(t.a(a1.h(0,"farm")).h(0,"name"))+", "+A.a4(A.h(a1.h(0,"today")))],m)
l=q.$1(g)
k=q.$1(f)
if(typeof l!=="number")return l.a8()
if(typeof k!=="number")return A.ai(k)
if(l+k>0){l=A.q(A.r(q.$1(g)),h)
k=q.$1(f)
if(typeof k!=="number")return k.L()
k=k>0?", \u09ac\u09be\u09a4\u09bf\u09b2 "+A.q(A.r(q.$1(f)),h)+"\u099f\u09bf":""
k="\u09ae\u09b0\u09c7\u099b\u09c7 "+l+"\u099f\u09bf"+k
l=A.q(A.r(q.$1(g)),h)
j=q.$1(f)
if(typeof j!=="number")return j.L()
j=j>0?", culled "+A.q(A.r(q.$1(f)),h):""
j="Died "+l+j
t.push($.c?k:j)}l=q.$1(e)
if(typeof l!=="number")return l.L()
if(l>0){l="\u0996\u09be\u09a6\u09cd\u09af "+r.aE(q.$1(e))
k="Feed "+r.aE(q.$1(e))
t.push($.c?l:k)}l=q.$1(d)
if(typeof l!=="number")return l.L()
if(l>0){l="\u09a1\u09bf\u09ae "+r.ae(q.$1(d))
k="Eggs "+r.ae(q.$1(d))
t.push($.c?l:k)}l=q.$1(c)
if(typeof l!=="number")return l.L()
if(l>0){l="\u09a6\u09c1\u09a7 "+A.bw(q.$1(c))
k="Milk "+A.bw(q.$1(c))
t.push($.c?l:k)}l=q.$1(b)
if(typeof l!=="number")return l.L()
if(l>0){l="\u0996\u09b0\u099a "+A.a7(q.$1(b),!0)
k="Costs "+A.a7(q.$1(b),!0)
t.push($.c?l:k)}l=q.$1(a)
if(typeof l!=="number")return l.L()
if(l>0){l="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.a7(q.$1(a),!0)
k="Sales "+A.a7(q.$1(a),!0)
t.push($.c?l:k)}if(p.length!==0){l=A.e([$.c?"\u0986\u099c \u09ac\u09be\u0995\u09bf:":"Still open:"],m)
for(k=p.length,i=0;i<p.length;p.length===k||(0,A.Y)(p),++i)l.push("\u2022 "+A.iv(a1,p[i]).b)
B.c.G(t,l)}if(!new A.z(s,n,o.i("z<1>")).gA(0)){m=A.e([$.c?"\u0995\u09be\u09b2:":"Tomorrow:"],m)
for(s=B.c.gt(s),o=new A.ao(s,n,o.i("ao<1>"));o.k();)m.push("\u2022 "+s.gm().a[3])
B.c.G(t,m)}return B.c.a0(t,"\n")},
fn:function fn(a){this.a=a},
fo:function fo(){},
f7:function f7(){},
hX:function hX(a){this.a=a},
hW:function hW(a){this.a=a},
lJ(b5,b6,b7){var t,s,r,q,p,o,n=null,m="ui/note-pencil",l="dead",k="culled",j="water_ml",i="temp_c10",h="weights",g="farm/chick",f="ui/calendar-check",e="kind",d="birds",c="place_on",b="farm/hatch",a="name",a0="ui/hand-coins",a1="ui/lock-key",a2="farm/milk-can",a3="cows",a4="amount_p",a5="from",a6="owner",a7="farm/feed-sack",a8="farm/shed",a9="ui/users-three",b0=new A.ew(b5),b1=new A.ev(b7),b2=u.f,b3=b2.a(b5.h(0,"farm")).h(0,"settings"),b4=new A.cl(b2.b(b3)?b3:B.f)
b3=b7.h(0,"batch_id")
if(b3==null)b3=b7.h(0,"animal_id")
t=A.jJ(b5,A.y(["about",b3==null?b7.h(0,"unit_id"):b3],u.N,u.z))
s=new A.es()
r=new A.eu(b7,b1)
switch(b6){case"batch.daily":b3=$.c?"\u09a6\u09c8\u09a8\u09bf\u0995 \u09b9\u09bf\u09b8\u09be\u09ac":"Daily entry"
q="\u09ae\u09b0\u09c7\u099b\u09c7 "+A.q(A.r(b1.$1(l)),n)
p=A.q(A.r(b1.$1(l)),n)+" died"
q=A.e([t,$.c?q:p],u.m)
p=b1.$1(k)
if(typeof p!=="number")return p.L()
if(p>0){p="\u09ac\u09be\u09a4\u09bf\u09b2 "+A.q(A.r(b1.$1(k)),n)
o=A.q(A.r(b1.$1(k)),n)+" culled"
q.push($.c?p:o)}p=u.g.a(b7.h(0,"feed"))
b2=J.X(p==null?B.e:p,b2)
p=b2.$ti
b2=new A.w(b2,b2.gj(0),p.i("w<k.E>"))
p=p.i("k.E")
while(b2.k()){o=b2.d
q.push(b4.aE(A.f((o==null?p.a(o):o).h(0,"g"))))}if(b7.h(0,j)!=null)q.push(A.bw(b1.$1(j)))
if(b7.h(0,i)!=null)q.push(A.aC(b1.$1(i),1,n)+"\xb0")
b2=new A.t(m,b3,s.$1(q))
break
case"batch.weigh":b2=$.c?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"Weighing"
b3=A.e([t],u.m)
q=u.j
if(q.b(b7.h(0,h))){p=A.q(A.r(J.a5(q.a(b7.h(0,h)))),n)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf"
q=""+J.a5(q.a(b7.h(0,h)))+" birds"
b3.push($.c?p:q)}b2=new A.t("farm/weigh",b2,s.$1(b3))
break
case"batch.signs":b2=$.c?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3":"Signs on the dead"
b3=A.e([t],u.m)
q=u.V.a(b7.h(0,"signs"))
q=(q==null?B.f:q).gX()
q=q.gt(q)
while(q.k()){p=q.gm()
o=p.b
if(!J.v(o,0))b3.push(A.dU(A.o(p.a))+" "+A.q(A.r(A.f(o)),n))}b2=new A.t(g,b2,s.$1(b3))
break
case"batch.brood":b2=$.c?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a6\u09c7\u0996\u09be":"Brooder"
b3=A.e([t,A.j0(A.o(b7.h(0,"sign")))],u.m)
if(b7.h(0,i)!=null)b3.push(A.aC(b1.$1(i),1,n)+"\xb0")
b2=new A.t("farm/brooder",b2,s.$1(b3))
break
case"batch.set":b2=new A.t(f,$.c?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan of the batch",t)
break
case"plan.save":b2=$.c?"\u09ac\u09cd\u09af\u09be\u099a \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Batch planned"
b3=A.E(b7.h(0,"title"))
q=A.jp(A.o(b7.h(0,e)))
p=A.q(A.r(b1.$1(d)),n)+"\u099f\u09bf"
o=A.q(A.r(b1.$1(d)),n)+" birds"
b3=A.e([b3,q,$.c?p:o],u.m)
if(typeof b7.h(0,c)=="string")b3.push(A.a4(A.h(b7.h(0,c))))
b2=new A.t(f,b2,s.$1(b3))
break
case"plan.end":b2=new A.t(f,$.c?"\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09b6\u09c7\u09b7":"Plan ended",n)
break
case"hatch.save":b2=$.c?"\u09a1\u09bf\u09ae \u09ac\u09b8\u09be\u09a8\u09cb":"Eggs set"
b3=A.jh(A.o(b7.h(0,"species")))
q=A.q(A.r(b1.$1("eggs")),n)+"\u099f\u09bf"
p=A.q(A.r(b1.$1("eggs")),n)
b2=new A.t(b,b2,s.$1(A.e([b3,$.c?q:p],u.m)))
break
case"hatch.check":b2=$.c?"\u09a1\u09bf\u09ae \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Eggs looked through"
b3="\u0985\u09a8\u09c1\u09b0\u09cd\u09ac\u09b0 "+A.q(A.r(b1.$1("clear")),n)+", \u09a8\u09b7\u09cd\u099f "+A.q(A.r(b1.$1(l)),n)
q=A.q(A.r(b1.$1("clear")),n)+" not fertile, "+A.q(A.r(b1.$1(l)),n)+" dead"
b2=new A.t("farm/candle-egg",b2,$.c?b3:q)
break
case"hatch.out":b2=$.c?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09c1\u099f\u09c7\u099b\u09c7":"Hatched"
b3=A.q(A.r(b1.$1("hatched")),n)+"\u099f\u09bf"
q=A.q(A.r(b1.$1("hatched")),n)
b2=new A.t(b,b2,$.c?b3:q)
break
case"batch.place":b2=$.c?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be":"New chicks"
b3=b0.$2("units",b7.h(0,"unit_id"))
q=A.E(b7.h(0,a))
p=A.q(A.r(b1.$1("bought")),n)+"\u099f\u09bf"
o=A.q(A.r(b1.$1("bought")),n)
b2=new A.t(g,b2,s.$1(A.e([b3,q,$.c?p:o],u.m)))
break
case"batch.sell":b2=$.c?"\u09ae\u09c1\u09b0\u0997\u09bf \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Birds sold"
b3=A.q(A.r(b1.$1(d)),n)+"\u099f\u09bf"
q=A.q(A.r(b1.$1(d)),n)+" birds"
b3=$.c?b3:q
b3=new A.t(a0,b2,s.$1(A.e([t,b3,A.aS(b1.$1("weight_g")),r.$1("price_p")],u.m)))
b2=b3
break
case"batch.move":b2=$.c?"\u09ae\u09c1\u09b0\u0997\u09bf \u09b8\u09b0\u09be\u09a8\u09cb":"Birds moved"
b3=A.q(A.r(b1.$1(d)),n)+"\u099f\u09bf"
q=A.q(A.r(b1.$1(d)),n)
b2=new A.t("ui/truck",b2,s.$1(A.e([t,$.c?b3:q],u.m)))
break
case"batch.close":b2=new A.t(a1,$.c?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7":"Batch closed",t)
break
case"eggs.collect":b2=$.c?"\u09a1\u09bf\u09ae \u09a4\u09cb\u09b2\u09be":"Eggs collected"
b3=b1.$1("good")
q=b1.$1("cracked")
if(typeof b3!=="number")return b3.a8()
if(typeof q!=="number")return A.ai(q)
p=b1.$1("small")
if(typeof p!=="number")return A.ai(p)
o=b1.$1("dirty")
if(typeof o!=="number")return A.ai(o)
o=new A.t("farm/egg",b2,s.$1(A.e([t,b4.ae(b3+q+p+o)],u.m)))
b2=o
break
case"eggs.out":switch(b7.h(0,"way")){case"home":b2=$.c?"\u09a1\u09bf\u09ae \u09a8\u09bf\u099c\u09c7 \u0996\u09be\u0993\u09af\u09bc\u09be":"Eggs used at home"
break
case"broken":b2=$.c?"\u09a1\u09bf\u09ae \u09ad\u09c7\u0999\u09c7\u099b\u09c7":"Eggs broken"
break
default:b2=$.c?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Eggs sold"
break}b2=new A.t("farm/egg-tray",b2,s.$1(A.e([t,b4.ae(b1.$1("pieces")),A.jf(A.o(b7.h(0,"grade")))],u.m)))
break
case"milk.record":if(J.v(b7.h(0,"session"),"pm"))b2=$.c?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Evening milk"
else b2=$.c?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Morning milk"
b3=A.e([],u.m)
q=u.j
if(q.b(b7.h(0,a3))){p=A.q(A.r(J.a5(q.a(b7.h(0,a3)))),n)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0"
q=""+J.a5(q.a(b7.h(0,a3)))+" cows"
b3.push($.c?p:q)}q=u.g.a(b7.h(0,a3))
if(q==null)q=B.e
b3.push(A.bw(J.ib(q,b1.$1("total_ml"),new A.er(),u.S)))
b3=new A.t(a2,b2,s.$1(b3))
b2=b3
break
case"milk.use":b2=$.c?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0":"Milk used"
b2=new A.t(a2,b2,A.bw(b1.$1("ml")))
break
case"milk.sell":b2=$.c?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Milk sold"
b2=new A.t(a0,b2,s.$1(A.e([A.bw(b1.$1("ml")),r.$1("price_p")],u.m)))
break
case"milk.order":b2=new A.t("ui/list-checks",$.c?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u0995\u09cd\u09b0\u09ae \u09ac\u09a6\u09b2":"Order of milking changed",n)
break
case"expense.add":b2=$.c?"\u0996\u09b0\u099a":"Expense"
b2=new A.t(a0,b2,s.$1(A.e([A.js(A.o(b7.h(0,e))),r.$1(a4),t,A.E(b7.h(0,"note"))],u.m)))
break
case"purse.move":if(J.v(b7.h(0,a5),a6))b2=$.c?"\u099f\u09be\u0995\u09be \u099c\u09ae\u09be":"Money put in"
else if(J.v(b7.h(0,"to"),a6))b2=$.c?"\u09ae\u09be\u09b2\u09bf\u0995 \u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8":"Taken out by the owner"
else b2=$.c?"\u099f\u09be\u0995\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Money moved"
b3=A.e([r.$1(a4)],u.m)
if(!J.v(b7.h(0,a5),a6))b3.push(A.io(A.o(b7.h(0,a5))))
if(!J.v(b7.h(0,"to"),a6))b3.push(A.io(A.o(b7.h(0,"to"))))
b3.push(A.E(b7.h(0,"note")))
b2=new A.t("ui/wallet",b2,s.$1(b3))
break
case"stock.buy":b2=$.c?"\u0995\u09c7\u09a8\u09be":"Bought"
b3=A.e([b0.$2("items",b7.h(0,"item_id"))],u.m)
q=b1.$1("qty")
if(typeof q!=="number")return q.L()
if(q>0)b3.push(A.aS(b1.$1("qty")))
b3.push(r.$1("cost_p"))
b2=new A.t(a7,b2,s.$1(b3))
break
case"debt.pay":b2=$.c?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Debt paid"
b2=new A.t("ui/coins",b2,s.$1(A.e([b0.$2("parties",b7.h(0,"party_id")),r.$1(a4)],u.m)))
break
case"animal.save":b2=$.c?"\u09aa\u09b6\u09c1\u09b0 \u09a4\u09a5\u09cd\u09af":"Animal"
b3=b7.h(0,a)
if(b3==null)b3=b7.h(0,"tag")
b2=new A.t("farm/ear-tag",b2,A.o(b3==null?"":b3))
break
case"treatment.save":b2=$.c?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
b2=new A.t("farm/syringe",b2,s.$1(A.e([t,A.E(b7.h(0,"medicine"))],u.m)))
break
case"unit.save":b2=$.c?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0997\u09cb\u09af\u09bc\u09be\u09b2":"Shed or barn"
b2=new A.t(a8,b2,A.E(b7.h(0,a)))
break
case"unit.state":b2=$.c?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"State of a shed"
b2=new A.t(a8,b2,s.$1(A.e([b0.$2("units",b7.h(0,"id")),A.jG(A.o(b7.h(0,"state")))],u.m)))
break
case"item.save":b2=$.c?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing in store"
b2=new A.t(a7,b2,A.E(b7.h(0,a)))
break
case"party.save":b2=$.c?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
b2=new A.t("ui/handshake",b2,A.E(b7.h(0,a)))
break
case"farm.save":b2=$.c?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c7\u099f\u09bf\u0982":"Settings of the farm"
b2=new A.t("ui/gear-six",b2,A.E(b7.h(0,a)))
break
case"task.save":b2=$.c?"\u09a8\u09bf\u099c\u09c7\u09b0 \u0995\u09be\u099c":"Own task"
b2=new A.t(f,b2,A.E(b7.h(0,"title")))
break
case"task.mark":if(J.v(b7.h(0,"state"),"done"))b2=$.c?"\u0995\u09be\u099c \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Task done"
else b2=$.c?"\u0995\u09be\u099c \u09aa\u09b0\u09c7 \u09b0\u09be\u0996\u09be":"Task put off"
b2=new A.t("ui/check-circle",b2,typeof b7.h(0,"due_on")=="string"?A.a4(A.h(b7.h(0,"due_on"))):n)
break
case"task.end":b2=new A.t(f,$.c?"\u0995\u09be\u099c \u09ac\u09be\u09a6":"Task ended",n)
break
case"file.add":b2=J.v(b7.h(0,e),"voice")?"ui/microphone":"ui/camera"
if(J.v(b7.h(0,e),"voice"))b3=$.c?"\u0995\u09a5\u09be\u09b0 \u09a8\u09cb\u099f":"Spoken note"
else b3=$.c?"\u099b\u09ac\u09bf":"Photo"
b3=new A.t(b2,b3,t)
b2=b3
break
case"file.remove":b2=new A.t("ui/trash",$.c?"\u099b\u09ac\u09bf \u09ac\u09be \u0995\u09a5\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Photo or note taken away",n)
break
case"person.save":b2=$.c?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a4\u09a5\u09cd\u09af":"Person"
b2=new A.t(a9,b2,A.E(b7.h(0,a)))
break
case"person.stop":b2=new A.t(a9,$.c?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09aa\u09cd\u09b0\u09ac\u09c7\u09b6 \u09ac\u09a8\u09cd\u09a7":"Access ended",n)
break
case"person.pin":b2=new A.t(a1,$.c?"\u09a8\u09a4\u09c1\u09a8 PIN":"New PIN",n)
break
case"phone.remove":b2=new A.t("ui/device-mobile",$.c?"\u09ab\u09cb\u09a8 \u09ac\u09be\u09a6":"Phone removed",n)
break
case"review.decide":b2=new A.t("ui/check",$.c?"\u09b8\u09bf\u09a6\u09cd\u09a7\u09be\u09a8\u09cd\u09a4":"Decision",n)
break
case"entry.correct":b2=$.c?"\u09ad\u09c1\u09b2 \u09a0\u09bf\u0995 \u0995\u09b0\u09be":"Correction"
b2=new A.t("ui/pencil-simple-line",b2,A.E(b7.h(0,"reason")))
break
default:b2=new A.t(m,$.c?"\u09b2\u09c7\u0996\u09be":"Entry",t)
break}return b2},
js(a){var t
switch(a){case"medicine":t=$.c?"\u0993\u09b7\u09c1\u09a7":"Medicine"
break
case"litter":t=$.c?"\u09b2\u09bf\u099f\u09be\u09b0":"Litter"
break
case"labour":t=$.c?"\u09ae\u099c\u09c1\u09b0\u09bf":"Wages"
break
case"transport":t=$.c?"\u09aa\u09b0\u09bf\u09ac\u09b9\u09a8":"Transport"
break
case"power":t=$.c?"\u09ac\u09bf\u09a6\u09cd\u09af\u09c1\u09ce":"Electricity"
break
case"rent":t=$.c?"\u09ad\u09be\u09a1\u09bc\u09be":"Rent"
break
case"repair":t=$.c?"\u09ae\u09c7\u09b0\u09be\u09ae\u09a4":"Repair"
break
case"fuel":t=$.c?"\u099c\u09cd\u09ac\u09be\u09b2\u09be\u09a8\u09bf":"Fuel"
break
case"vet":t=$.c?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
case"chick":t=$.c?"\u09ac\u09be\u099a\u09cd\u099a\u09be":"Chicks"
break
case"feed":t=$.c?"\u0996\u09be\u09a6\u09cd\u09af":"Feed"
break
case"before":t=$.c?"\u0985\u09cd\u09af\u09be\u09aa \u09b6\u09c1\u09b0\u09c1\u09b0 \u0986\u0997\u09c7\u09b0":"Before the app"
break
case"moved":t=$.c?"\u09b8\u09cd\u09a5\u09be\u09a8\u09be\u09a8\u09cd\u09a4\u09b0":"Moved"
break
default:t=$.c?"\u0985\u09a8\u09cd\u09af\u09be\u09a8\u09cd\u09af":"Other"
break}return t},
io(a){var t
switch(a){case"cash":t=$.c?"\u09b9\u09be\u09a4\u09c7 \u09a8\u0997\u09a6":"Cash in hand"
break
case"bkash":t=$.c?"\u09ac\u09bf\u0995\u09be\u09b6":"bKash"
break
case"nagad":t=$.c?"\u09a8\u0997\u09a6 \u09ae\u09cb\u09ac\u09be\u0987\u09b2":"Nagad mobile"
break
default:t=$.c?"\u09ac\u09cd\u09af\u09be\u0982\u0995":"Bank"
break}return t},
jG(a){var t
switch(a){case"running":t=$.c?"\u09ae\u09c1\u09b0\u0997\u09bf \u0986\u099b\u09c7":"In use"
break
case"cleaning":t=$.c?"\u09aa\u09b0\u09bf\u09b7\u09cd\u0995\u09be\u09b0 \u099a\u09b2\u099b\u09c7":"Being cleaned"
break
case"disinfecting":t=$.c?"\u099c\u09c0\u09ac\u09be\u09a3\u09c1\u09a8\u09be\u09b6 \u099a\u09b2\u099b\u09c7":"Being disinfected"
break
case"resting":t=$.c?"\u09ac\u09bf\u09b0\u09a4\u09bf \u099a\u09b2\u099b\u09c7":"Resting"
break
case"ready":t=$.c?"\u09a4\u09c8\u09b0\u09bf":"Ready"
break
default:t=$.c?"\u0996\u09be\u09b2\u09bf":"Empty"
break}return t},
mf(a){var t
switch(a){case"calf":t=$.c?"\u09ac\u09be\u099b\u09c1\u09b0":"Calf"
break
case"heifer":t=$.c?"\u09ac\u0995\u09a8\u09be":"Heifer"
break
case"served":t=$.c?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Served"
break
case"pregnant":t=$.c?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"milking":t=$.c?"\u09a6\u09c1\u09a7\u09c7":"In milk"
break
case"dry":t=$.c?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09a8\u09cb":"Dry"
break
case"bull":t=$.c?"\u09b7\u09be\u0981\u09a1\u09bc":"Bull"
break
case"sold":t=$.c?"\u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Sold"
break
case"dead":t=$.c?"\u09ae\u09c3\u09a4":"Dead"
break
default:t=$.c?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break}return t},
mg(a){var t
switch(a){case"owner":t=$.c?"\u09ae\u09be\u09b2\u09bf\u0995":"Owner"
break
case"manager":t=$.c?"\u09ae\u09cd\u09af\u09be\u09a8\u09c7\u099c\u09be\u09b0":"Manager"
break
case"worker":t=$.c?"\u0995\u09b0\u09cd\u09ae\u09c0":"Worker"
break
case"vet":t=$.c?"\u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0":"Vet"
break
default:t=$.c?"\u09b9\u09bf\u09b8\u09be\u09ac\u09b0\u0995\u09cd\u09b7\u0995":"Accountant"
break}return t},
ew:function ew(a){this.a=a},
ex:function ex(a){this.a=a},
ev:function ev(a){this.a=a},
es:function es(){},
et:function et(){},
eu:function eu(a,b){this.a=a
this.b=b},
er:function er(){},
q(a,b){var t=$.c
return t?A.iS(a,A.b7("[0-9]"),u.A.a(u.M.a(new A.fi())),null):a},
md(a){var t=A.iS(a,A.b7("[\u09e6-\u09ef]"),u.A.a(u.M.a(new A.fk())),null),s=A.b7("[,\\s]"),r=A.oq(t,s,"")
t=A.b7("^\\d{1,15}$")
return t.b.test(r)?A.bj(r):null},
r(a){var t,s,r=""+Math.abs(a),q=r.length
if(q<=3)return(a<0?"\u2212":"")+r
q-=3
t=A.iS(B.d.B(r,0,q),A.b7("(\\d)(?=(\\d\\d)+$)"),u.A.a(u.M.a(new A.fj())),null)
s=a<0?"\u2212":""
return s+t+","+B.d.ac(r,q)},
aC(a,b,c){var t,s,r,q=[1,10,100,1000]
if(!(b>=0&&b<q.length))return A.d(q,b)
t=q[b]
s=Math.abs(a)
r=b===0?"":"."+B.d.bc(B.a.l(B.a.u(s,t)),b,"0")
q=a<0?"\u2212":""
return A.q(q+A.r(B.a.V(s,t))+r,c)},
a7(a,b){var t=b&&B.a.u(a,100)===0,s=Math.abs(a),r=t?A.q(A.r(B.a.q(s,100)),null):A.aC(s,2,null)
return(a<0?"\u2212":"")+"\u09f3"+r},
aQ(a){var t=A.q(A.r(a),null)+" \u09a6\u09bf\u09a8",s=a===1?"1 day":A.q(A.r(a),null)+" days"
return $.c?t:s},
a4(a){var t,s,r,q=A.C(a),p=A.iq(q)-1
if(!(p>=0&&p<12))return A.d(B.u,p)
t=B.u[p]
p=A.q(""+A.ip(q),null)
s=t.a
r=t.b
s=$.c?s:r
return p+" "+s},
me(a,b){var t
switch(B.a.q(A.C(b+"T00:00:00Z").W(A.C(a+"T00:00:00Z")).a,864e8)){case 0:t=$.c?"\u0986\u099c":"Today"
break
case 1:t=$.c?"\u0997\u09a4\u0995\u09be\u09b2":"Yesterday"
break
case-1:t=$.c?"\u0986\u0997\u09be\u09ae\u09c0\u0995\u09be\u09b2":"Tomorrow"
break
default:t=A.a4(a)
break}return t},
jP(a){var t
switch(a){case"bag":t=$.c?"\u09ac\u09b8\u09cd\u09a4\u09be":"bags"
break
case"mon":t=$.c?"\u09ae\u09a3":"maunds"
break
default:t=$.c?"\u0995\u09c7\u099c\u09bf":"kg"
break}return t},
jO(a){var t
switch(a){case"hali":t=$.c?"\u09b9\u09be\u09b2\u09bf":"hali"
break
case"dozen":t=$.c?"\u09a1\u099c\u09a8":"dozen"
break
case"tray":t=$.c?"\u099f\u09cd\u09b0\u09c7":"trays"
break
default:t=$.c?"\u099f\u09bf":"eggs"
break}return t},
aS(a){var t=u.t,s=A.e([a],t)
t=A.e([10],t)
t=A.iz(A.x(A.i(s),A.i(t)),2)
s=$.c?"\u0995\u09c7\u099c\u09bf":"kg"
return t+" "+s},
bw(a){var t=u.t,s=A.e([a],t)
t=A.e([100],t)
t=A.iz(A.x(A.i(s),A.i(t)),1)
s=$.c?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return t+" "+s},
iz(a,b){var t=b===1?10:100
if(B.a.u(a,t)===0)return A.q(A.r(B.a.V(a,t)),null)
if(b===2&&B.a.u(a,10)===0)return A.aC(B.a.q(a,10),1,null)
return A.aC(a,b,null)},
fi:function fi(){},
fk:function fk(){},
fj:function fj(){},
cl:function cl(a){this.a=a},
aF(a){var t
u.g.a(a)
t=a==null?B.e:a
return J.X(t,u.P)},
iw(d2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1="id",c2="placed_on",c3=864e8,c4="unit_id",c5="batch_id",c6="animal_id",c7=u.P,c8=c7.a(d2.h(0,"me")),c9=u.j.a(c8.h(0,"can")),d0=A.h(d2.h(0,"today")),d1=J.J(c9)
if(!d1.F(c9,"daily"))return A.e([],u.X)
t=c7.a(d2.h(0,"farm")).h(0,"settings")
s=u.f
r=s.b(t)?t:B.f
q=A.aF(d2.h(0,"marks"))
p=A.e([],u.X)
if(J.v(c7.a(d2.h(0,"farm")).h(0,"mode"),"easy")){o=u.g.a(r.h(0,"extras"))
n=J.iZ(o==null?B.e:o,"weigh")}else n=!0
m=new A.fp(q,d0,p)
for(o=A.aF(d2.h(0,"batches")),l=o.$ti,o=new A.w(o,o.gj(0),l.i("w<k.E>")),k=u.N,j=u.ab,i=u.g,h=u.b1,g=d0+"T00:00:00Z",l=l.i("k.E");o.k();){f=o.d
if(f==null)f=l.a(f)
if(!B.eO.F(0,f.h(0,"state")))continue
e=A.h(f.h(0,c1))
d=A.jL(f,d0)
if(d.length!==0)m.$4$about$n("missing:"+e,B.c.gaa(d),e,d.length)
if(!A.jK(f).F(0,d0)){c=A.E(r.h(0,"time_daily"))
if(c==null)c="07:00"
m.$4$about$time("daily:"+e,d0,e,c)}c=A.E(c7.a(f.h(0,"figures")).h(0,"avg_on"))
if(c==null)c=A.h(f.h(0,c2))
b=A.p(r.h(0,"weigh_days"))
if(b==null)b=7
a=B.d.B(A.C(c+"T00:00:00Z").M(864e8*b).K(),0,10)
if(n){if(a===d0)c=0
else c=a<d0?-1:1
c=c<=0}else c=!1
if(c)m.$3$about("weigh:"+e,a,e)
a0=s.b(f.h(0,"plan"))?s.a(f.h(0,"plan")):B.f
a1=A.h(f.h(0,c2))
f=A.C(g)
c=a1+"T00:00:00Z"
b=A.C(c)
a2=B.a.q(f.b-b.b+1000*(f.a-b.a),c3)
b=A.e([],h)
f=i.a(a0.h(0,"widen"))
f=J.a8(f==null?B.e:f)
while(f.k())b.push(new A.bz(A.f(f.gm()),null))
f=A.e([],h)
a3=i.a(a0.h(0,"light"))
a3=J.X(a3==null?B.e:a3,s)
a4=a3.$ti
a3=new A.w(a3,a3.gj(0),a4.i("w<k.E>"))
a4=a4.i("k.E")
while(a3.k()){a5=a3.d
if(a5==null)a5=a4.a(a5)
f.push(new A.bz(A.f(a5.h(0,"day")),A.p(a5.h(0,"min"))))}a6=A.y(["widen",b,"light",f],k,j)
for(f=new A.b0(a6,a6.r,a6.e,A.H(a6).i("b0<1,2>"));f.k();){b=f.d
a7=b.a
b=J.kV(b.b,new A.fq(a2))
a8=A.ac(b,b.$ti.i("j.E"))
if(a8.length===0)continue
a9=B.c.aK(a8,new A.fr())
m.$4$about$n(a7+":"+e,B.d.B(A.C(c).M(864e8*a9.a).K(),0,10),e,a9.b)}}for(s=A.aF(d2.h(0,"units")),o=s.$ti,s=new A.w(s,s.gj(0),o.i("w<k.E>")),o=o.i("k.E");s.k();){l=s.d
if(l==null)l=o.a(l)
b0=A.E(l.h(0,"rest_until"))
j=!1
if(J.v(l.h(0,"state"),"resting"))if(b0!=null){if(b0===d0)j=0
else j=b0<d0?-1:1
j=j<=0}if(j)m.$3$about("rest:"+A.o(l.h(0,c1)),b0,A.h(l.h(0,c1)))}for(s=A.aF(d2.h(0,"plans")),o=s.$ti,s=new A.w(s,s.gj(0),o.i("w<k.E>")),o=o.i("k.E"),l=u.z;s.k();){j=s.d
if(j==null)j=o.a(j)
b1=A.h(j.h(0,"place_on"))
b2=B.d.B(A.C(b1+"T00:00:00Z").M(-6048e8).K(),0,10)
if(b1===d0)h=0
else h=b1<d0?-1:1
if(h<=0)m.$4$about$n("place:"+A.o(j.h(0,c1)),b1,A.E(j.h(0,c4)),A.f(j.h(0,"birds")))
else{if(b2===d0)h=0
else h=b2<d0?-1:1
if(h<=0){h=A.o(j.h(0,c1))
f=A.E(j.h(0,c4))
j=A.f(j.h(0,"birds"))
m.$5$about$more$n("book:"+h,b2,f,A.y(["on",b1],k,l),j)}}}for(s=A.aF(d2.h(0,"hatches")),o=s.$ti,s=new A.w(s,s.gj(0),o.i("w<k.E>")),o=o.i("k.E");s.k();){j=s.d
if(j==null)j=o.a(j)
if(j.h(0,"hatched_on")!=null)continue
h=A.h(j.h(0,"set_on"))
f=A.f(j.h(0,"days"))
b3=B.d.B(A.C(h+"T00:00:00Z").M(864e8*f).K(),0,10)
f=A.h(j.h(0,"set_on"))
h=A.f(j.h(0,"check_day"))
b4=B.d.B(A.C(f+"T00:00:00Z").M(864e8*h).K(),0,10)
if(b3===d0)h=0
else h=b3<d0?-1:1
if(h<=0){h=A.o(j.h(0,c1))
f=A.f(j.h(0,"eggs"))
m.$4$more$n("hatch:"+h,b3,A.y(["title",j.h(0,"name")],k,l),f)}else{if(b4===d0)h=0
else h=b4<d0?-1:1
if(h<=0&&j.h(0,"checked_on")==null){h=A.o(j.h(0,c1))
f=A.f(j.h(0,"eggs"))
m.$4$more$n("candle:"+h,b4,A.y(["title",j.h(0,"name")],k,l),f)}}}s=A.aF(d2.h(0,"animals"))
o=s.$ti
b5=new A.z(s,o.i("u(k.E)").a(new A.fs()),o.i("z<k.E>")).gj(0)
if(b5>0)for(b6=0;b6<2;++b6){s={}
o=B.aM[b6]
s.a=null
s.a=o.a
b7=o.b
o=i.a(d2.h(0,"milk"))
o=J.X(o==null?B.e:o,c7)
if(!o.ad(o,new A.ft(s,d0))){s=s.a
o=A.E(r.h(0,"time_"+s))
if(o==null)o=b7
m.$4$n$time("milk:"+s,d0,b5,o)}}for(c7=A.aF(d2.h(0,"items")),s=c7.$ti,c7=new A.w(c7,c7.gj(0),s.i("w<k.E>")),s=s.i("k.E");c7.k();){o=c7.d
if(o==null)o=s.a(o)
j=A.f(o.h(0,"in_store"))
i=A.p(o.h(0,"use_per_day"))
if(i==null)i=0
if(i>0)b8=B.a.V(j>0?j:0,i)
else b8=null
if(J.v(o.h(0,"kind"),"feed")&&b8!=null&&b8<=3)m.$4$about$n("feed_low:"+A.o(o.h(0,c1)),d0,A.h(o.h(0,c1)),b8)}for(c7=A.aF(d2.h(0,"holds")),s=c7.$ti,c7=new A.w(c7,c7.gj(0),s.i("w<k.E>")),o=u.s,s=s.i("k.E");c7.k();){j=c7.d
if(j==null)j=s.a(j)
i=A.e([],o)
for(b6=0;b6<3;++b6){b9=B.dE[b6]
h=b9+"_days"
f=A.p(j.h(0,h))
if((f==null?0:f)>0){f=A.h(j.h(0,"last_dose_on"))
f=A.id(A.p(j.h(0,h)),f).a===d0
h=f}else h=!1
if(h)i.push(b9)}if(i.length!==0){h=A.o(j.h(0,c1))
f=j.h(0,c5)
m.$4$about$more("hold_ends:"+h,d0,A.E(f==null?j.h(0,c6):f),A.y(["what",i],k,l))}}for(c7=A.aF(d2.h(0,"tasks")),s=c7.$ti,c7=new A.w(c7,c7.gj(0),s.i("w<k.E>")),s=s.i("k.E");c7.k();){o=c7.d
if(o==null)o=s.a(o)
if(o.h(0,"for_id")!=null&&!J.v(o.h(0,"for_id"),c8.h(0,c1))&&!d1.F(c9,"accept"))continue
a=A.h(o.h(0,"due_on"))
c0=A.p(o.h(0,"repeat_days"))
if(c0!=null){if(a===d0)j=0
else j=a<d0?-1:1
j=j<0}else j=!1
if(j){j=A.C(g)
i=a+"T00:00:00Z"
h=A.C(i)
h=B.a.V(B.a.q(j.b-h.b+1000*(j.a-h.a),c3),c0)
a=B.d.B(A.C(i).M(864e8*(h*c0)).K(),0,10)}if(a===d0)j=0
else j=a<d0?-1:1
if(j<=0){j=A.o(o.h(0,c1))
i=A.E(o.h(0,"time"))
h=o.h(0,c4)
if(h==null)h=o.h(0,c5)
m.$5$about$more$time("own:"+j,a,A.E(h==null?o.h(0,c6):h),A.y(["title",o.h(0,"title")],k,l),i)}}B.c.a_(p,new A.fu(new A.fv()))
return p},
jL(a,b){var t,s,r=A.jK(a),q=A.Q(b,-30),p=a.h(0,"counted_from"),o=A.h(p==null?a.h(0,"placed_on"):p)
p=A.e([],u.s)
t=B.d.v(o,q)>0?o:q
for(;;){if(t===b)s=0
else s=t<b?-1:1
if(!(s<0))break
if(!r.F(0,t))p.push(t)
t=B.d.B(A.C(t+"T00:00:00Z").M(864e8).K(),0,10)}return p},
jK(a){var t,s,r,q=A.lU(u.N)
for(t=A.aF(a.h(0,"days")),s=t.$ti,t=new A.w(t,t.gj(0),s.i("w<k.E>")),s=s.i("k.E");t.k();){r=t.d
if(r==null)r=s.a(r)
if(J.v(r.h(0,"written"),!0))q.n(0,A.h(r.h(0,"on")))}return q},
fp:function fp(a,b,c){this.a=a
this.b=b
this.c=c},
fq:function fq(a){this.a=a},
fr:function fr(){},
fs:function fs(){},
ft:function ft(a,b){this.a=a
this.b=b},
fv:function fv(){},
fu:function fu(a){this.a=a},
f1:function f1(a){this.a=a
this.b=0},
m4(a){var t=$.iV()
if(t.b.test(a))return A.e([A.m6(a)],u.v)
t=$.kx()
if(t.b.test(a)){if(!B.d.F(a,t))A.W(A.aK(a.length>10?B.d.B(a,0,10)+"...":a,"alphaNumeric","String does not contain valid ALPHA-NUM character set"))
return A.e([new A.de(a)],u.v)}t=new A.bo(a)
if(t.ad(t,new A.f3()))return A.e([new A.df(26),new A.ca(B.t.b4(a))],u.v)
return A.e([new A.ca(B.t.b4(a))],u.v)},
m6(a){var t,s,r,q,p,o,n=$.iV()
if(!n.b.test(a))throw A.l(A.aK(a.length>10?B.d.B(a,0,10)+"...":a,"numberString","string can only contain digits 0-9"))
n=a.length
t=new Uint8Array(n)
for(s=new A.bo(a),r=u.x,s=new A.w(s,s.gj(0),r.i("w<k.E>")),r=r.i("k.E"),q=0;s.k();q=o){p=s.d
if(p==null)p=r.a(p)
o=q+1
if(!(q<n))return A.d(t,q)
t[q]=p-48}return new A.dg(t)},
f3:function f3(){},
ca:function ca(a){this.b=a},
dg:function dg(a){this.a=a},
de:function de(a){this.a=a},
f0:function f0(){},
df:function df(a){this.a=a},
f4:function f4(a,b){this.a=a
this.b=b},
eG:function eG(a,b){this.a=a
this.b=b},
bu:function bu(a,b,c){this.c=a
this.a=b
this.b=c},
ir(a,b){var t,s,r,q,p
for(t=a.a,s=t.length,r=0,q=0;q<t.length;t.length===s||(0,A.Y)(t),++q){p=t[q]
r+=4+p.gab().aL(b)+p.gS(p)}return r},
f5:function f5(a){this.a=a},
f6(a,b){var t,s,r,q,p,o=a.length,n=0
for(;;){if(!(n<o&&a[n]===0))break;++n}t=o-n
s=t+b
r=new Uint8Array(s)
for(q=0;q<t;++q){p=q+n
if(!(p<o))return A.d(a,p)
p=a[p]
if(!(q<s))return A.d(r,q)
r[q]=p}return new A.dh(r)},
dh:function dh(a){this.a=a},
m3(a,b,c){var t,s,r,q,p,o
if(c<1||c>40)A.W(A.a_(c,1,40,"minTypeNumber",null))
t=A.ir(b,1)
s=A.ir(b,10)
r=A.ir(b,27)
for(q=c;q<=40;++q){p=A.jB(q,a)
A:{if(q<10){o=t
break A}if(q<27){o=s
break A}o=r
break A}if(o<=p)return q}throw A.l(new A.eG(r,A.jB(40,a)))},
mS(a,b,c){var t,s,r,q,p,o,n,m,l,k=A.m7(a,b)
for(t=k.length,s=0,r=0;r<t;++r)s+=k[r].b*8
q=new A.f1(new Uint8Array(32))
for(p=0;p<c.length;++p){o=c[p]
q.J(o.gab().c,4)
q.J(o.gj(o),o.gab().aL(a))
o.al(q)}if(q.b+4<=s)q.J(0,4)
n=8-B.a.u(q.b,8)
if(n<8)q.J(0,n)
for(m=0;;m=l){if(q.b>=s)break
l=m+1
q.J((m&1)===0?236:17,8)}return A.mR(q,k)},
mR(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a1.length,d=u.w,c=A.c2(e,null,!1,d),b=a1.length,a=A.c2(b,null,!1,d)
for(t=0,s=0,r=0,q=0;d=a1.length,q<d;++q,t=n){d=a1[q]
p=d.b
o=d.a-p
s=Math.max(s,p)
r=Math.max(r,o)
d=a0.a
n=t+p
m=new Uint8Array(d.subarray(t,A.kb(t,n,d.length)))
B.c.p(c,q,m)
B.c.p(a,q,A.mQ(m,o))}for(l=0,k=0;k<d;++k)l+=a1[k].a
j=new Uint8Array(l)
for(i=0,k=0;k<s;++k)for(q=0;q<d;++q){if(!(q<e))return A.d(c,q)
m=c[q]
if(k<m.length){h=i+1
g=m[k]
if(!(i>=0&&i<l))return A.d(j,i)
j[i]=g
i=h}}for(k=0;k<r;++k)for(q=0;q<d;++q){if(!(q<b))return A.d(a,q)
f=a[q]
if(k<f.length){h=i+1
e=f[k]
if(!(i>=0&&i<l))return A.d(j,i)
j[i]=e
i=h}}return j},
mQ(a,b){var t,s,r,q,p,o=A.mY(b),n=o.a.length-1,m=A.f6(a,n).bY(o),l=new Uint8Array(n)
for(t=m.a,s=t.length,r=0;r<n;++r){q=r+s-n
if(q>=0){if(!(q<s))return A.d(t,q)
p=t[q]}else p=0
if(!(r<n))return A.d(l,r)
l[r]=p}return l},
mY(a){var t,s=u.t,r=A.f6(A.e([1],s),0)
for(t=0;t<a;++t)r=r.bZ(A.f6(A.e([1,$.dG()[B.a.u(t,255)]],s),0))
return r},
f2:function f2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
m5(a){var t,s,r,q,p,o,n,m,l,k,j,i=a.c,h=a.a,g=a.b,f=i*i,e=new Uint8Array(f),d=new A.cb(i,h,g,e)
B.h.bS(e,0,f,0)
d.az(0,0)
t=i-7
d.az(t,0)
d.az(0,t)
d.bE()
d.bF()
d.b_(0,!0)
if(h>=7)d.b0(!0)
s=new Uint8Array(f)
B.h.ag(s,0,f,e)
t=A.jA(a,0,s)
r=a.e
if(r==null){r=A.mS(h,g,a.d.a)
a.sbq(r)}t.bz(r)
q=new Uint8Array(f)
for(p=17976931348623157e292,o=0,n=null,m=0;m<8;++m){B.h.ag(q,0,f,s)
l=new A.cb(i,h,g,q)
l.bn(m,e)
k=A.nk(l)
if(k<p){if(n==null)n=new Uint8Array(f)
B.h.ag(n,0,f,q)
o=m
p=k}}n.toString
j=A.jA(a,o,n)
j.b_(o,!1)
if(j.b>=7)j.b0(!1)
return j},
jA(a,b,c){return new A.cb(a.c,a.a,a.b,c)},
nk(a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a7.a,a6=a7.e
for(t=a5-1,s=a6.length,r=a5-6,q=2*a5,p=3*a5,o=4*a5,n=5*a5,m=6*a5,l=0,k=0,j=0;j<a5;++j){i=j*a5
for(h=j<t,g=j>0,f=j<r,e=0;e<a5;++e){d=i+e
if(!(d<s))return A.d(a6,d)
c=a6[d]
b=c===2
if(b)++k
if(g){a=d-a5
if(e>0){a0=a-1
if(!(a0>=0))return A.d(a6,a0)
a0=a6[a0]===c}else a0=!1
a1=a0?1:0
if(!(a>=0))return A.d(a6,a)
if(a6[a]===c)++a1
if(e<t&&a6[a+1]===c)++a1}else a1=0
a0=e>0
if(a0){a2=d-1
if(!(a2>=0))return A.d(a6,a2)
a2=a6[a2]===c}else a2=!1
if(a2)++a1
a2=e<t
if(a2){a3=d+1
if(!(a3<s))return A.d(a6,a3)
a3=a6[a3]===c}else a3=!1
if(a3)++a1
if(h){a4=d+a5
if(a0){a0=a4-1
if(!(a0<s))return A.d(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1
if(!(a4<s))return A.d(a6,a4)
if(a6[a4]===c)++a1
if(a2){a0=a4+1
if(!(a0<s))return A.d(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1}if(a1>5)l+=3+a1-5
if(h&&a2){a0=d+1
if(!(a0<s))return A.d(a6,a0)
a2=!1
if(c===a6[a0]){a0=d+a5
if(!(a0<s))return A.d(a6,a0)
if(c===a6[a0]){++a0
if(!(a0<s))return A.d(a6,a0)
a0=c===a6[a0]}else a0=a2}else a0=a2
if(a0)l+=3}if(b){b=!1
if(e<r){a0=d+1
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===1){a0=d+2
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===2){a0=d+3
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===2){a0=d+4
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===2){a0=d+5
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===1){b=d+6
if(!(b<s))return A.d(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40
b=!1
if(f){a0=d+a5
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===1){a0=d+q
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===2){a0=d+p
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===2){a0=d+o
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===2){a0=d+n
if(!(a0<s))return A.d(a6,a0)
if(a6[a0]===1){b=d+m
if(!(b<s))return A.d(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40}}}return l+Math.abs(100*k/a5/a5-50)/5*10},
n2(a){var t
switch(a){case 0:t=new A.hL()
break
case 1:t=new A.hM()
break
case 2:t=new A.hN()
break
case 3:t=new A.hO()
break
case 4:t=new A.hP()
break
case 5:t=new A.hQ()
break
case 6:t=new A.hR()
break
case 7:t=new A.hS()
break
default:t=A.W(A.aK(a,"maskPattern","Invalid mask pattern"))}return t},
cb:function cb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=d},
hL:function hL(){},
hM:function hM(){},
hN:function hN(){},
hO:function hO(){},
hP:function hP(){},
hQ:function hQ(){},
hR:function hR(){},
hS:function hS(){},
m7(a,b){var t,s,r,q,p,o,n,m=A.ke(a,b),l=m.length,k=l/3|0,j=A.e([],u.fh)
for(t=0;t<k;++t){s=t*3
if(!(s<l))return A.d(m,s)
r=m[s]
q=s+1
if(!(q<l))return A.d(m,q)
p=m[q]
s+=2
if(!(s<l))return A.d(m,s)
o=m[s]
for(n=0;n<r;++n)B.c.n(j,new A.di(p,o))}return j},
jB(a,b){var t,s,r,q,p=A.ke(a,b),o=p.length,n=o/3|0
for(t=0,s=0;s<n;++s){r=s*3
if(!(r<o))return A.d(p,r)
q=p[r]
r+=2
if(!(r<o))return A.d(p,r)
t+=q*p[r]*8}return t},
ke(a,b){var t
switch(b.a){case 1:t=(a-1)*4
if(!(t>=0&&t<160))return A.d(B.i,t)
t=B.i[t]
break
case 0:t=(a-1)*4+1
if(!(t>=0&&t<160))return A.d(B.i,t)
t=B.i[t]
break
case 3:t=(a-1)*4+2
if(!(t>=0&&t<160))return A.d(B.i,t)
t=B.i[t]
break
case 2:t=(a-1)*4+3
if(!(t>=0&&t<160))return A.d(B.i,t)
t=B.i[t]
break
default:t=null}return t},
di:function di(a,b){this.a=a
this.b=b},
dD(){var t=u.V.a($.P.h(0,"farm"))
t=t==null?null:t.h(0,"settings")
return new A.cl(u.f.b(t)?t:B.f)},
kk(a){return A.y(["icon",a.a,"title",a.b,"under",a.c],u.N,u.z)},
nq(a){var t,s=$.P.h(0,"standards")
A:{if(u.f.b(s)){t=u.c9.a(s.h(0,A.o(a.h(0,"standard_id"))))
break A}t=null
break A}return t},
om(){var t,s=new A.i7()
if(typeof s=="function")A.W(A.bJ("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.mP,s)
t[$.iT()]=s
v.G.farmCore=t},
fR:function fR(){},
fS:function fS(){},
fT:function fT(){},
h3:function h3(){},
he:function he(){},
hp:function hp(){},
hA:function hA(){},
hG:function hG(){},
hH:function hH(){},
hI:function hI(){},
hJ:function hJ(){},
fU:function fU(){},
fV:function fV(){},
fW:function fW(){},
fX:function fX(){},
fY:function fY(){},
fZ:function fZ(){},
h_:function h_(){},
h0:function h0(){},
h1:function h1(){},
h2:function h2(){},
h4:function h4(){},
h5:function h5(){},
h6:function h6(){},
h7:function h7(){},
h8:function h8(){},
h9:function h9(){},
ha:function ha(){},
hb:function hb(){},
hc:function hc(){},
hd:function hd(){},
hf:function hf(){},
hg:function hg(){},
hh:function hh(){},
hi:function hi(){},
hj:function hj(){},
hk:function hk(){},
hl:function hl(){},
hm:function hm(){},
hn:function hn(){},
ho:function ho(){},
hq:function hq(){},
hr:function hr(){},
hs:function hs(){},
ht:function ht(){},
hu:function hu(){},
hv:function hv(){},
hw:function hw(){},
hx:function hx(){},
hy:function hy(){},
hz:function hz(){},
hB:function hB(){},
hC:function hC(){},
hD:function hD(){},
hE:function hE(){},
hF:function hF(){},
i7:function i7(){},
ks(a){return v.mangledGlobalNames[a]},
mP(a,b,c,d){u.Z.a(a)
A.f(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
ny(a,b){var t,s,r,q,p,o,n,m,l,k,j
switch(a){case"batchResult":t=A.f(b.h(0,"placed"))
s=A.f(b.h(0,"ageDays"))
r=A.f(b.h(0,"feedG"))
q=A.f(b.h(0,"costP"))
p=A.e([],u.ae)
for(o=J.a8(u.R.a(b.h(0,"sales")));o.k();){n=o.gm()
m=J.J(n)
l=A.f(m.h(n,"birds"))
k=A.f(m.h(n,"weightG"))
p.push(new A.cA(A.f(m.h(n,"amountP")),l,k))}t=A.l8(s,q,r,t,p).a
return A.y(["birds",t[0],"weightG",t[6],"incomeP",t[4],"profitP",t[5],"fcrX100",t[3],"epef",t[2],"costPerKgP",t[1]],u.N,u.I)
case"keepOneDay":j=u.eq.a(A.dC(A.nO(),b))
return A.y(["gainP",j.b,"advice",j.a],u.N,u.K)
case"breedingDates":j=u.a5.a(A.dC(A.nC(),b))
t=u.N
return A.y(["returnCheck",j.c,"dryOff",j.b,"calving",j.a],t,t)
case"creditCost":j=u.dX.a(A.dC(A.nE(),b))
return A.y(["extraP",j.a,"percentX10",j.b,"yearPercent",j.c],u.N,u.I)
case"withdrawal":j=u.fc.a(A.dC(A.nY(),b))
return A.y(["known",j.c,"heldThrough",j.b,"freeFrom",j.a],u.N,u.O)
case"trend":t=A.f(b.h(0,"today"))
t=A.lp(A.c3(u.R.a(b.h(0,"last7")),!0,u.I),A.f(b.h(0,"limitPercent")),t).a
return A.y(["average",t[0],"changeX10",t[1],"signal",t[3],"estimated",t[2]],u.N,u.O)
case"split":return A.lo(A.f(b.h(0,"amountP")),A.c3(u.R.a(b.h(0,"weights")),!0,u.S))
case"milkUnexplained":return A.f(b.h(0,"totalMl"))-A.bn(A.c3(u.R.a(b.h(0,"usedMl")),!0,u.S))}t=$.kL().h(0,a)
t.toString
return A.dC(t,b)},
dC(a,b){var t,s,r=A.ar(u.h,u.z)
for(t=b.gX(),t=t.gt(t);t.k();){s=t.gm()
r.p(0,new A.aD(s.a),s.b)}r=A.nt(r)
return A.lZ(a,B.e,r)},
ji(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.e([],u.X)
for(t=a.$ti,s=new A.w(a,a.gj(0),t.i("w<k.E>")),r=c!=null,t=t.i("k.E"),q=b!=null,p=e+"_days";s.k();){o=s.d
if(o==null)o=t.a(o)
if(!(r&&J.v(o.h(0,"batch_id"),c)))n=q&&J.v(o.h(0,"animal_id"),b)
else n=!0
m=!1
if(n){n=A.h(o.h(0,"starts_on"))
if(n===d)n=0
else n=n<d?-1:1
if(n<=0){n=A.h(o.h(0,"last_dose_on"))
m=A.p(o.h(0,p))
if(m!=null){n=B.d.B(A.C(n+"T00:00:00Z").M(864e8*m).K(),0,10)
if(d===n)n=0
else n=d<n?-1:1
n=n<=0}else n=!0}else n=m}else n=m
if(n)l.push(o)}return l},
jp(a){var t
A:{if("broiler"===a){t=$.c?"\u09ac\u09cd\u09b0\u09af\u09bc\u09b2\u09be\u09b0":"Broiler"
break A}if("sonali"===a){t=$.c?"\u09b8\u09cb\u09a8\u09be\u09b2\u09c0":"Sonali"
break A}if("layer"===a){t=$.c?"\u09b2\u09c7\u09af\u09bc\u09be\u09b0":"Layer"
break A}if("cock"===a){t=$.c?"\u0995\u0995":"Cockerel"
break A}if("duck"===a){t=$.c?"\u09b9\u09be\u0981\u09b8":"Duck"
break A}if("quail"===a){t=$.c?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break A}if("turkey"===a){t=$.c?"\u099f\u09be\u09b0\u09cd\u0995\u09bf":"Turkey"
break A}if("pigeon"===a){t=$.c?"\u0995\u09ac\u09c1\u09a4\u09b0":"Pigeon"
break A}if("dairy"===a||"cow"===a){t=$.c?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u0997\u09be\u09ad\u09c0":"Dairy cow"
break A}if("fattening"===a){t=$.c?"\u0997\u09b0\u09c1 \u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be":"Beef fattening"
break A}if("buffalo"===a){t=$.c?"\u09ae\u09b9\u09bf\u09b7":"Buffalo"
break A}if("goat"===a){t=$.c?"\u099b\u09be\u0997\u09b2":"Goat"
break A}t=$.c?"\u09ad\u09c7\u09a1\u09bc\u09be":"Sheep"
break A}return t},
lT(a){var t
switch(a){case"cock":t="farm/sonali"
break
case"dairy":t="farm/cow"
break
case"fattening":t="farm/bull"
break
default:t="farm/"+a
break}return t},
oe(a){var t
if(a>=1){t=$.cP()
if(!(a<256))return A.d(t,a)
t=t[a]}else t=A.W(A.aK(a,"n","must be >= 1"))
return t},
mT(){var t,s,r,q,p,o=new Uint8Array(256)
for(t=0;t<8;++t){s=B.a.bG(1,t)
if(!(t<256))return A.d(o,t)
o[t]=s}for(t=8;t<256;++t){s=o[t-4]
r=o[t-5]
q=o[t-6]
p=o[t-8]
if(!(t<256))return A.d(o,t)
o[t]=s^r^q^p}return o},
mU(){var t,s,r=new Uint8Array(256)
for(t=0;t<255;++t){s=$.dG()[t]
if(!(s<256))return A.d(r,s)
r[s]=t}return r},
nw(a){var t,s=a<<10>>>0
for(t=s;B.a.gS(t)>=11;)t=(t^B.a.O(1335,B.a.gS(t)-11))>>>0
return((s|t)^21522)>>>0},
nx(a){var t,s=a<<12>>>0
for(t=s;B.a.gS(t)>=13;)t=(t^B.a.O(7973,B.a.gS(t)-13))>>>0
return(s|t)>>>0}},B={}
var w=[A,J,B]
var $={}
A.ik.prototype={}
J.d_.prototype={
N(a,b){return a===b},
gC(a){return A.dc(a)},
l(a){return"Instance of '"+A.dd(a)+"'"},
bb(a,b){throw A.l(A.jt(a,u.B.a(b)))},
gT(a){return A.bh(A.iL(this))}}
J.bS.prototype={
l(a){return String(a)},
bk(a,b){return a!==b},
gC(a){return a?519018:218159},
gT(a){return A.bh(u.y)},
$ia0:1,
$iu:1}
J.bU.prototype={
N(a,b){return null==b},
l(a){return"null"},
gC(a){return 0},
$ia0:1}
J.bX.prototype={$ia9:1}
J.aO.prototype={
gC(a){return 0},
l(a){return String(a)}}
J.da.prototype={}
J.bb.prototype={}
J.aA.prototype={
l(a){var t=a[$.kv()]
if(t==null)t=a[$.iT()]
if(t==null)return this.bj(a)
return"JavaScript function for "+J.aJ(t)},
$ib_:1}
J.br.prototype={
gC(a){return 0},
l(a){return String(a)}}
J.bs.prototype={
gC(a){return 0},
l(a){return String(a)}}
J.F.prototype={
ak(a,b){return new A.ag(a,A.R(a).i("@<1>").E(b).i("ag<1,2>"))},
n(a,b){A.R(a).c.a(b)
a.$flags&1&&A.A(a,29)
a.push(b)},
a7(a,b){var t=A.R(a)
return new A.z(a,t.i("u(1)").a(b),t.i("z<1>"))},
G(a,b){var t
A.R(a).i("j<1>").a(b)
a.$flags&1&&A.A(a,"addAll",2)
if(Array.isArray(b)){this.bm(a,b)
return}for(t=J.a8(b);t.k();)a.push(t.gm())},
bm(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.l(A.S(a))
for(s=0;s<t;++s)a.push(b[s])},
a0(a,b){var t,s=A.c2(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.p(s,t,A.o(a[t]))
return s.join(b)},
aI(a){return this.a0(a,"")},
aK(a,b){var t,s,r
A.R(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.l(A.bR())
if(0>=t)return A.d(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.l(A.S(a))}return s},
H(a,b,c,d){var t,s,r
d.a(b)
A.R(a).E(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.l(A.S(a))}return s},
D(a,b){if(!(b>=0&&b<a.length))return A.d(a,b)
return a[b]},
gaa(a){if(a.length>0)return a[0]
throw A.l(A.bR())},
gaJ(a){var t=a.length
if(t>0)return a[t-1]
throw A.l(A.bR())},
ad(a,b){var t,s
A.R(a).i("u(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.l(A.S(a))}return!1},
a_(a,b){var t,s,r,q,p,o=A.R(a)
o.i("a(1,1)?").a(b)
a.$flags&2&&A.A(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.n6()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.L()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.o_(b,2))
if(q>0)this.bB(a,q)},
bB(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
F(a,b){var t
for(t=0;t<a.length;++t)if(J.v(a[t],b))return!0
return!1},
gA(a){return a.length===0},
gY(a){return a.length!==0},
l(a){return A.ij(a,"[","]")},
gt(a){return new J.aw(a,a.length,A.R(a).i("aw<1>"))},
gC(a){return A.dc(a)},
gj(a){return a.length},
sj(a,b){a.$flags&1&&A.A(a,"set length","change the length of")
if(b<0)throw A.l(A.a_(b,0,null,"newLength",null))
if(b>a.length)A.R(a).c.a(null)
a.length=b},
h(a,b){A.f(b)
if(!(b>=0&&b<a.length))throw A.l(A.dE(a,b))
return a[b]},
p(a,b,c){A.R(a).c.a(c)
a.$flags&2&&A.A(a)
if(!(b>=0&&b<a.length))throw A.l(A.dE(a,b))
a[b]=c},
$iB:1,
$ij:1,
$in:1}
J.d0.prototype={
c2(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.dd(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.eH.prototype={}
J.aw.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.Y(r)
throw A.l(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iM:1}
J.bq.prototype={
v(a,b){var t
A.k9(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gaH(b)
if(this.gaH(a)===t)return 0
if(this.gaH(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaH(a){return a===0?1/a<0:a<0},
af(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.l(A.by(""+a+".toInt()"))},
l(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gC(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
u(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
V(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.b1(a,b)},
q(a,b){return(a|0)===a?a/b|0:this.b1(a,b)},
b1(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.l(A.by("Result of truncating division is "+A.o(t)+": "+A.o(a)+" ~/ "+b))},
O(a,b){if(b<0)throw A.l(A.hU(b))
return b>31?0:a<<b>>>0},
bG(a,b){return b>31?0:a<<b>>>0},
a4(a,b){var t
if(b<0)throw A.l(A.hU(b))
if(a>0)t=this.a5(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
R(a,b){var t
if(a>0)t=this.a5(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aA(a,b){if(0>b)throw A.l(A.hU(b))
return this.a5(a,b)},
a5(a,b){return b>31?0:a>>>b},
gT(a){return A.bh(u.H)},
$ia2:1,
$iak:1}
J.bT.prototype={
gS(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.q(r,4294967296)
t+=32}return t-Math.clz32(r)},
gT(a){return A.bh(u.S)},
$ia0:1,
$ia:1}
J.d2.prototype={
gT(a){return A.bh(u.i)},
$ia0:1}
J.aN.prototype={
aC(a,b){return new A.dA(b,a,0)},
bg(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
B(a,b,c){return a.substring(b,A.is(b,c,a.length))},
ac(a,b){return this.B(a,b,null)},
a9(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.l(B.I)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
bc(a,b,c){var t=b-a.length
if(t<=0)return a
return this.a9(c,t)+a},
b8(a,b){var t=a.indexOf(b,0)
return t},
F(a,b){return A.op(a,b,0)},
v(a,b){var t
A.h(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
l(a){return a},
gC(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gT(a){return A.bh(u.N)},
gj(a){return a.length},
h(a,b){A.f(b)
if(!(b>=0&&b<a.length))throw A.l(A.dE(a,b))
return a[b]},
$ia0:1,
$ia2:1,
$ieZ:1,
$ib:1}
A.aU.prototype={
gt(a){return new A.bK(J.a8(this.ga3()),A.H(this).i("bK<1,2>"))},
gj(a){return J.a5(this.ga3())},
gA(a){return J.j_(this.ga3())},
gY(a){return J.kQ(this.ga3())},
D(a,b){return A.H(this).y[1].a(J.dI(this.ga3(),b))},
F(a,b){return J.iZ(this.ga3(),b)},
l(a){return J.aJ(this.ga3())}}
A.bK.prototype={
k(){return this.a.k()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iM:1}
A.aX.prototype={
ga3(){return this.a}}
A.cr.prototype={$iB:1}
A.cq.prototype={
h(a,b){return this.$ti.y[1].a(J.K(this.a,A.f(b)))},
p(a,b,c){var t=this.$ti
J.kN(this.a,b,t.c.a(t.y[1].a(c)))},
sj(a,b){J.kU(this.a,b)},
n(a,b){var t=this.$ti
J.iY(this.a,t.c.a(t.y[1].a(b)))},
$iB:1,
$in:1}
A.ag.prototype={
ak(a,b){return new A.ag(this.a,this.$ti.i("@<1>").E(b).i("ag<1,2>"))},
ga3(){return this.a}}
A.bZ.prototype={
l(a){return"LateInitializationError: "+this.a}}
A.bo.prototype={
gj(a){return this.a.length},
h(a,b){var t
A.f(b)
t=this.a
if(!(b>=0&&b<t.length))return A.d(t,b)
return t.charCodeAt(b)}}
A.fl.prototype={}
A.B.prototype={}
A.V.prototype={
gt(a){var t=this
return new A.w(t,t.gj(t),A.H(t).i("w<V.E>"))},
gA(a){return this.gj(this)===0},
F(a,b){var t,s=this,r=s.gj(s)
for(t=0;t<r;++t){if(J.v(s.D(0,t),b))return!0
if(r!==s.gj(s))throw A.l(A.S(s))}return!1},
a0(a,b){var t,s,r,q=this,p=q.gj(q)
if(b.length!==0){if(p===0)return""
t=A.o(q.D(0,0))
if(p!==q.gj(q))throw A.l(A.S(q))
for(s=t,r=1;r<p;++r){s=s+b+A.o(q.D(0,r))
if(p!==q.gj(q))throw A.l(A.S(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.o(q.D(0,r))
if(p!==q.gj(q))throw A.l(A.S(q))}return s.charCodeAt(0)==0?s:s}},
aI(a){return this.a0(0,"")},
a7(a,b){return this.bi(0,A.H(this).i("u(V.E)").a(b))},
ba(a,b,c){var t=A.H(this)
return new A.am(this,t.E(c).i("1(V.E)").a(b),t.i("@<V.E>").E(c).i("am<1,2>"))},
H(a,b,c,d){var t,s,r,q=this
d.a(b)
A.H(q).E(d).i("1(1,V.E)").a(c)
t=q.gj(q)
for(s=b,r=0;r<t;++r){s=c.$2(s,q.D(0,r))
if(t!==q.gj(q))throw A.l(A.S(q))}return s}}
A.ci.prototype={
gbt(){var t=J.a5(this.a),s=this.c
if(s==null||s>t)return t
return s},
gbH(){var t=J.a5(this.a),s=this.b
if(s>t)return t
return s},
gj(a){var t,s=J.a5(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
D(a,b){var t=this,s=t.gbH()+b
if(b<0||s>=t.gbt())throw A.l(A.eF(b,t.gj(0),t,"index"))
return J.dI(t.a,s)},
c1(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.J(o),m=n.gj(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.jm(0,o):J.jl(0,o)}s=A.c2(t,n.D(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.c.p(s,r,n.D(o,p+r))
if(n.gj(o)<m)throw A.l(A.S(q))}return s},
bd(a){return this.c1(0,!0)}}
A.w.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.J(r),p=q.gj(r)
if(s.b!==p)throw A.l(A.S(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.D(r,t);++s.c
return!0},
$iM:1}
A.b2.prototype={
gt(a){return new A.c4(J.a8(this.a),this.b,A.H(this).i("c4<1,2>"))},
gj(a){return J.a5(this.a)},
gA(a){return J.j_(this.a)},
D(a,b){return this.b.$1(J.dI(this.a,b))}}
A.bP.prototype={$iB:1}
A.c4.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iM:1}
A.am.prototype={
gj(a){return J.a5(this.a)},
D(a,b){return this.b.$1(J.dI(this.a,b))}}
A.z.prototype={
gt(a){return new A.ao(J.a8(this.a),this.b,this.$ti.i("ao<1>"))}}
A.ao.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iM:1}
A.ba.prototype={
gt(a){var t=this.a
return new A.cj(t.gt(t),this.b,A.H(this).i("cj<1>"))}}
A.bQ.prototype={
gj(a){var t=this.a,s=t.gj(t)
t=this.b
if(s>t)return t
return s},
$iB:1}
A.cj.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gm(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gm()},
$iM:1}
A.b4.prototype={
gaU(){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(q!=null)return q}return null},
gA(a){return this.gaU()==null},
gY(a){return this.gaU()!=null},
gt(a){var t=this.a
return new A.c8(new J.aw(t,t.length,A.R(t).i("aw<1>")),this.$ti.i("c8<1>"))}}
A.c8.prototype={
k(){var t,s,r
this.b=null
for(t=this.a,s=t.$ti.c;t.k();){r=t.d
if(r==null)r=s.a(r)
if(r!=null){this.b=r
return!0}}return!1},
gm(){var t=this.b
return t==null?A.W(A.bR()):t},
$iM:1}
A.az.prototype={
sj(a,b){throw A.l(A.by("Cannot change the length of a fixed-length list"))},
n(a,b){A.aj(a).i("az.E").a(b)
throw A.l(A.by("Cannot add to a fixed-length list"))}}
A.aT.prototype={
p(a,b,c){A.H(this).i("aT.E").a(c)
throw A.l(A.by("Cannot modify an unmodifiable list"))},
sj(a,b){throw A.l(A.by("Cannot change the length of an unmodifiable list"))},
n(a,b){A.H(this).i("aT.E").a(b)
throw A.l(A.by("Cannot add to an unmodifiable list"))}}
A.bx.prototype={}
A.b8.prototype={
gj(a){return J.a5(this.a)},
D(a,b){var t=this.a,s=J.J(t)
return s.D(t,s.gj(t)-1-b)}}
A.aD.prototype={
gC(a){var t=this._hashCode
if(t!=null)return t
t=664597*B.d.gC(this.a)&536870911
this._hashCode=t
return t},
l(a){return'Symbol("'+A.mk(this)+'")'},
N(a,b){if(b==null)return!1
return b instanceof A.aD&&this.a===b.a},
$ibv:1}
A.cO.prototype={}
A.G.prototype={$r:"+(1,2)",$s:1}
A.cy.prototype={$r:"+advice,gainP(1,2)",$s:2}
A.cz.prototype={$r:"+day,grams(1,2)",$s:3}
A.bz.prototype={$r:"+day,min(1,2)",$s:4}
A.bA.prototype={$r:"+value,what(1,2)",$s:5}
A.be.prototype={$r:"+(1,2,3)",$s:6}
A.cA.prototype={$r:"+amountP,birds,weightG(1,2,3)",$s:7}
A.cB.prototype={$r:"+calving,dryOff,returnCheck(1,2,3)",$s:8}
A.cC.prototype={$r:"+extraP,percentX10,yearPercent(1,2,3)",$s:9}
A.bB.prototype={$r:"+freeFrom,heldThrough,known(1,2,3)",$s:10}
A.t.prototype={$r:"+icon,title,under(1,2,3)",$s:11}
A.bC.prototype={$r:"+average,changeX10,estimated,signal(1,2,3,4)",$s:12}
A.cD.prototype={$r:"+day,key,time,title(1,2,3,4)",$s:13}
A.cE.prototype={$r:"+day,fcrX100,grams,noLossP,weighed(1,2,3,4,5)",$s:14}
A.cF.prototype={$r:"+birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG(1,2,3,4,5,6,7)",$s:15}
A.bM.prototype={}
A.bL.prototype={
gA(a){return this.gj(this)===0},
l(a){return A.eU(this)},
gX(){return new A.bD(this.bR(),A.H(this).i("bD<I<1,2>>"))},
bR(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gX(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.ga1(),p=p.gt(p),o=A.H(t),n=o.y[1],o=o.i("I<1,2>")
case 2:if(!p.k()){s=3
break}m=p.gm()
l=t.h(0,m)
s=4
return a.b=new A.I(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$im:1}
A.a6.prototype={
gj(a){return this.b.length},
gaW(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
a6(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.a6(b))return null
return this.b[this.a[b]]},
I(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gaW()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
ga1(){return new A.cs(this.gaW(),this.$ti.i("cs<1>"))}}
A.cs.prototype={
gj(a){return this.a.length},
gA(a){return 0===this.a.length},
gY(a){return 0!==this.a.length},
gt(a){var t=this.a
return new A.bc(t,t.length,this.$ti.i("bc<1>"))}}
A.bc.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iM:1}
A.bN.prototype={}
A.bO.prototype={
gj(a){return this.b},
gA(a){return this.b===0},
gY(a){return this.b!==0},
gt(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bc(t,t.length,s.$ti.i("bc<1>"))},
F(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.d1.prototype={
gbX(){var t=this.a
if(t instanceof A.aD)return t
return this.a=new A.aD(A.h(t))},
gc0(){var t,s,r,q,p,o=this
if(o.c===1)return B.e
t=o.d
s=J.J(t)
r=s.gj(t)-J.a5(o.e)-o.f
if(r===0)return B.e
q=[]
for(p=0;p<r;++p)q.push(s.h(t,p))
q.$flags=3
return q},
gc_(){var t,s,r,q,p,o,n,m,l=this
if(l.c!==0)return B.z
t=l.e
s=J.J(t)
r=s.gj(t)
q=l.d
p=J.J(q)
o=p.gj(q)-r-l.f
if(r===0)return B.z
n=new A.aa(u.aa)
for(m=0;m<r;++m)n.p(0,new A.aD(A.h(s.h(t,m))),p.h(q,o+m))
return new A.bM(n,u.gF)},
$ijk:1}
A.f_.prototype={
$2(a,b){var t
A.h(a)
t=this.a
t.b=t.b+"$"+a
B.c.n(this.b,a)
B.c.n(this.c,b);++t.a},
$S:31}
A.cf.prototype={}
A.fw.prototype={
Z(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.c9.prototype={
l(a){return"Null check operator used on a null value"}}
A.d3.prototype={
l(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.dq.prototype={
l(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.eX.prototype={
l(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.aM.prototype={
l(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.kt(s==null?"unknown":s)+"'"},
$ib_:1,
gc5(){return this},
$C:"$1",
$R:1,
$D:null}
A.cS.prototype={$C:"$0",$R:0}
A.cT.prototype={$C:"$2",$R:2}
A.dn.prototype={}
A.dk.prototype={
l(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.kt(t)+"'"}}
A.bm.prototype={
N(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bm))return!1
return this.$_target===b.$_target&&this.a===b.a},
gC(a){return(A.kp(this.a)^A.dc(this.$_target))>>>0},
l(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dd(this.a)+"'")}}
A.dj.prototype={
l(a){return"RuntimeError: "+this.a}}
A.fL.prototype={}
A.aa.prototype={
gj(a){return this.a},
gA(a){return this.a===0},
ga1(){return new A.b1(this,A.H(this).i("b1<1>"))},
gX(){return new A.ab(this,A.H(this).i("ab<1,2>"))},
a6(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.bU(a)},
bU(a){var t=this.d
if(t==null)return!1
return this.aF(this.aV(t,a),a)>=0},
G(a,b){A.H(this).i("m<1,2>").a(b).I(0,new A.eI(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.bV(b)},
bV(a){var t,s,r=this.d
if(r==null)return null
t=this.aV(r,a)
s=this.aF(t,a)
if(s<0)return null
return t[s].b},
p(a,b,c){var t,s,r=this,q=A.H(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.aO(t==null?r.b=r.av():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.aO(s==null?r.c=r.av():s,b,c)}else r.bW(b,c)},
bW(a,b){var t,s,r,q,p=this,o=A.H(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.av()
s=p.b9(a)
r=t[s]
if(r==null)t[s]=[p.aw(a,b)]
else{q=p.aF(r,a)
if(q>=0)r[q].b=b
else r.push(p.aw(a,b))}},
I(a,b){var t,s,r=this
A.H(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.l(A.S(r))
t=t.c}},
aO(a,b,c){var t,s=A.H(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aw(b,c)
else t.b=c},
aw(a,b){var t=this,s=A.H(t),r=new A.eS(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
b9(a){return J.al(a)&1073741823},
aV(a,b){return a[this.b9(b)]},
aF(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.v(a[s].a,b))return s
return-1},
l(a){return A.eU(this)},
av(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ijq:1}
A.eI.prototype={
$2(a,b){var t=this.a,s=A.H(t)
t.p(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.H(this.a).i("~(1,2)")}}
A.eS.prototype={}
A.b1.prototype={
gj(a){return this.a.a},
gA(a){return this.a.a===0},
gt(a){var t=this.a
return new A.c_(t,t.r,t.e,this.$ti.i("c_<1>"))},
F(a,b){return this.a.a6(b)}}
A.c_.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.l(A.S(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iM:1}
A.c1.prototype={
gj(a){return this.a.a},
gA(a){return this.a.a===0},
gt(a){var t=this.a
return new A.c0(t,t.r,t.e,this.$ti.i("c0<1>"))}}
A.c0.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.l(A.S(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iM:1}
A.ab.prototype={
gj(a){return this.a.a},
gA(a){return this.a.a===0},
gt(a){var t=this.a
return new A.b0(t,t.r,t.e,this.$ti.i("b0<1,2>"))}}
A.b0.prototype={
gm(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.l(A.S(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.I(t.a,t.b,s.$ti.i("I<1,2>"))
s.c=t.c
return!0}},
$iM:1}
A.i3.prototype={
$1(a){return this.a(a)},
$S:14}
A.i4.prototype={
$2(a,b){return this.a(a,b)},
$S:58}
A.i5.prototype={
$1(a){return this.a(A.h(a))},
$S:59}
A.N.prototype={
l(a){return this.b2(!1)},
b2(a){var t,s,r,q,p,o=this.bw(),n=this.aj(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.d(n,r)
p=n[r]
m=a?m+A.jz(p):m+A.o(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
bw(){var t,s=this.$s
while($.fK.length<=s)B.c.n($.fK,null)
t=$.fK[s]
if(t==null){t=this.bo()
B.c.p($.fK,s,t)}return t},
bo(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.e(new Array(m),u.G)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.c.p(l,r,s[t])}}l=A.c3(l,!1,u.K)
l.$flags=3
return l}}
A.at.prototype={
aj(){return[this.a,this.b]},
N(a,b){if(b==null)return!1
return b instanceof A.at&&this.$s===b.$s&&J.v(this.a,b.a)&&J.v(this.b,b.b)},
gC(a){return A.eY(this.$s,this.a,this.b,B.j)}}
A.ap.prototype={
aj(){return[this.a,this.b,this.c]},
N(a,b){var t=this
if(b==null)return!1
return b instanceof A.ap&&t.$s===b.$s&&J.v(t.a,b.a)&&J.v(t.b,b.b)&&J.v(t.c,b.c)},
gC(a){var t=this
return A.eY(t.$s,t.a,t.b,t.c)}}
A.aH.prototype={
aj(){return this.a},
N(a,b){if(b==null)return!1
return b instanceof A.aH&&this.$s===b.$s&&A.mz(this.a,b.a)},
gC(a){return A.eY(this.$s,A.lX(this.a),B.j,B.j)}}
A.bV.prototype={
l(a){return"RegExp/"+this.a+"/"+this.b.flags},
gaX(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.jn(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
bT(a){var t=this.b.exec(a)
if(t==null)return null
return new A.cv(t)},
aC(a,b){return new A.dr(this,b,0)},
bv(a,b){var t,s=this.gaX()
if(s==null)s=A.iJ(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.cv(t)},
$ieZ:1,
$im8:1}
A.cv.prototype={
gbQ(){var t=this.b
return t.index+t[0].length},
h(a,b){var t
A.f(b)
t=this.b
if(!(b<t.length))return A.d(t,b)
return t[b]},
$ias:1,
$ice:1}
A.dr.prototype={
gt(a){return new A.co(this.a,this.b,this.c)}}
A.co.prototype={
gm(){var t=this.d
return t==null?u.F.a(t):t},
k(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.bv(m,t)
if(q!=null){n.d=q
p=q.gbQ()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.d(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.d(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iM:1}
A.dl.prototype={
h(a,b){A.f(b)
if(b!==0)throw A.l(A.jC(b,null))
return this.c},
$ias:1}
A.dA.prototype={
gt(a){return new A.dB(this.a,this.b,this.c)}}
A.dB.prototype={
k(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.dl(t,p)
r.c=s===r.c?s+1:s
return!0},
gm(){var t=this.d
t.toString
return t},
$iM:1}
A.fC.prototype={
P(){var t=this.b
if(t===this)throw A.l(new A.bZ("Field '"+this.a+"' has not been initialized."))
return t}}
A.b3.prototype={
gT(a){return B.eQ},
bK(a,b,c){var t=new DataView(a,b)
return t},
b3(a){return this.bK(a,0,null)},
$ia0:1,
$ib3:1}
A.c6.prototype={
gbL(a){if(((a.$flags|0)&2)!==0)return new A.fO(a.buffer)
else return a.buffer},
by(a,b,c,d){var t=A.a_(b,0,c,d,null)
throw A.l(t)},
aP(a,b,c,d){if(b>>>0!==b||b>c)this.by(a,b,c,d)}}
A.fO.prototype={
b3(a){var t=A.lV(this.a,0,null)
t.$flags=3
return t}}
A.d6.prototype={
gT(a){return B.eR},
$ia0:1}
A.aB.prototype={
gj(a){return a.length},
$ibW:1}
A.c5.prototype={
p(a,b,c){A.f(c)
a.$flags&2&&A.A(a)
A.iK(b,a,a.length)
a[b]=c},
ag(a,b,c,d){var t,s,r,q
u.c.a(d)
a.$flags&2&&A.A(a,5)
t=a.length
this.aP(a,b,t,"start")
this.aP(a,c,t,"end")
if(b>c)A.W(A.a_(b,0,c,null,null))
s=c-b
r=d.length
if(r<s)A.W(A.jF("Not enough elements"))
q=r!==s?d.subarray(0,s):d
a.set(q,b)
return},
$iB:1,
$ij:1,
$in:1}
A.d7.prototype={
gT(a){return B.eT},
h(a,b){A.f(b)
A.iK(b,a,a.length)
return a[b]},
$ia0:1,
$iix:1}
A.c7.prototype={
gT(a){return B.eU},
gj(a){return a.length},
h(a,b){A.f(b)
A.iK(b,a,a.length)
return a[b]},
aN(a,b,c){return new Uint8Array(a.subarray(b,A.kb(b,c,a.length)))},
bh(a,b){return this.aN(a,b,null)},
$ia0:1,
$iiy:1}
A.cw.prototype={}
A.cx.prototype={}
A.an.prototype={
i(a){return A.cM(v.typeUniverse,this,a)},
E(a){return A.k6(v.typeUniverse,this,a)}}
A.dw.prototype={}
A.fM.prototype={
l(a){return A.ae(this.a,null)}}
A.dv.prototype={
l(a){return this.a}}
A.cI.prototype={}
A.cH.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
bC(a,b){var t,s,r
a=A.f(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
k(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.k()){p.b=t.gm()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.bC(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.k0
return!1}if(0>=q.length)return A.d(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.k0
throw o
return!1}if(0>=q.length)return A.d(q,-1)
p.a=q.pop()
n=1
continue}throw A.l(A.jF("sync*"))}return!1},
c7(a){var t,s,r=this
if(a instanceof A.bD){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.c.n(s,r.a)
r.a=t
return 2}else{r.d=J.a8(a)
return 2}},
$iM:1}
A.bD.prototype={
gt(a){return new A.cH(this.a(),this.$ti.i("cH<1>"))}}
A.ct.prototype={
gt(a){var t=this,s=new A.cu(t,t.r,t.$ti.i("cu<1>"))
s.c=t.e
return s},
gj(a){return this.a},
gA(a){return this.a===0},
gY(a){return this.a!==0},
F(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.W.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.W.a(s[b])!=null}else return this.bp(b)},
bp(a){var t=this.d
if(t==null)return!1
return this.aT(t[J.al(a)&1073741823],a)>=0},
n(a,b){var t,s,r=this
r.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.aQ(t==null?r.b=A.iF():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.aQ(s==null?r.c=A.iF():s,b)}else return r.bl(b)},
bl(a){var t,s,r,q=this
q.$ti.c.a(a)
t=q.d
if(t==null)t=q.d=A.iF()
s=J.al(a)&1073741823
r=t[s]
if(r==null)t[s]=[q.ap(a)]
else{if(q.aT(r,a)>=0)return!1
r.push(q.ap(a))}return!0},
aQ(a,b){this.$ti.c.a(b)
if(u.W.a(a[b])!=null)return!1
a[b]=this.ap(b)
return!0},
ap(a){var t=this,s=new A.dz(t.$ti.c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
aT(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.v(a[s].a,b))return s
return-1}}
A.dz.prototype={}
A.cu.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.l(A.S(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iM:1}
A.k.prototype={
gt(a){return new A.w(a,this.gj(a),A.aj(a).i("w<k.E>"))},
D(a,b){return this.h(a,b)},
gA(a){return this.gj(a)===0},
gY(a){return!this.gA(a)},
gaJ(a){if(this.gj(a)===0)throw A.l(A.bR())
return this.h(a,this.gj(a)-1)},
F(a,b){var t,s=this.gj(a)
for(t=0;t<s;++t){if(J.v(this.h(a,t),b))return!0
if(s!==this.gj(a))throw A.l(A.S(a))}return!1},
ad(a,b){var t,s
A.aj(a).i("u(k.E)").a(b)
t=this.gj(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gj(a))throw A.l(A.S(a))}return!1},
a0(a,b){var t
if(this.gj(a)===0)return""
t=A.iu("",a,b)
return t.charCodeAt(0)==0?t:t},
a7(a,b){var t=A.aj(a)
return new A.z(a,t.i("u(k.E)").a(b),t.i("z<k.E>"))},
H(a,b,c,d){var t,s,r
d.a(b)
A.aj(a).E(d).i("1(1,k.E)").a(c)
t=this.gj(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gj(a))throw A.l(A.S(a))}return s},
n(a,b){var t
A.aj(a).i("k.E").a(b)
t=this.gj(a)
this.sj(a,t+1)
this.p(a,t,b)},
ak(a,b){return new A.ag(a,A.aj(a).i("@<k.E>").E(b).i("ag<1,2>"))},
bS(a,b,c,d){var t,s,r=A.aj(a)
r.i("k.E?").a(d)
t=d==null?r.i("k.E").a(d):d
A.is(b,c,this.gj(a))
for(s=b;s<c;++s)this.p(a,s,t)},
l(a){return A.ij(a,"[","]")},
$iB:1,
$ij:1,
$in:1}
A.O.prototype={
I(a,b){var t,s,r,q=A.H(this)
q.i("~(O.K,O.V)").a(b)
for(t=this.ga1(),t=t.gt(t),q=q.i("O.V");t.k();){s=t.gm()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gX(){return this.ga1().ba(0,new A.eT(this),A.H(this).i("I<O.K,O.V>"))},
gj(a){var t=this.ga1()
return t.gj(t)},
gA(a){var t=this.ga1()
return t.gA(t)},
l(a){return A.eU(this)},
$im:1}
A.eT.prototype={
$1(a){var t=this.a,s=A.H(t)
s.i("O.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("O.V").a(t)
return new A.I(a,t,s.i("I<O.K,O.V>"))},
$S(){return A.H(this.a).i("I<O.K,O.V>(O.K)")}}
A.eV.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.o(a)
s.a=(s.a+=t)+": "
t=A.o(b)
s.a+=t},
$S:15}
A.cN.prototype={}
A.bt.prototype={
h(a,b){return this.a.h(0,b)},
I(a,b){this.a.I(0,this.$ti.i("~(1,2)").a(b))},
gA(a){return this.a.a===0},
gj(a){return this.a.a},
l(a){return A.eU(this.a)},
gX(){var t=this.a
return new A.ab(t,t.$ti.i("ab<1,2>"))},
$im:1}
A.cm.prototype={}
A.aR.prototype={
gA(a){return this.gj(this)===0},
gY(a){return this.gj(this)!==0},
l(a){return A.ij(this,"{","}")},
D(a,b){var t,s
A.cd(b,"index")
t=this.gt(this)
for(s=b;t.k();){if(s===0)return t.gm();--s}throw A.l(A.eF(b,b-s,this,"index"))},
$iB:1,
$ij:1}
A.cG.prototype={}
A.bE.prototype={}
A.dx.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.bA(b):t}},
gj(a){return this.b==null?this.c.a:this.ai().length},
gA(a){return this.gj(0)===0},
ga1(){if(this.b==null){var t=this.c
return new A.b1(t,A.H(t).i("b1<1>"))}return new A.dy(this)},
a6(a){if(this.b==null)return this.c.a6(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
I(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.I(0,b)
t=p.ai()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.hK(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.l(A.S(p))}},
ai(){var t=u.g.a(this.c)
if(t==null)t=this.c=A.e(Object.keys(this.a),u.s)
return t},
bA(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.hK(this.a[a])
return this.b[a]=t}}
A.dy.prototype={
gj(a){return this.a.gj(0)},
D(a,b){var t=this.a
if(t.b==null)t=t.ga1().D(0,b)
else{t=t.ai()
if(!(b>=0&&b<t.length))return A.d(t,b)
t=t[b]}return t},
gt(a){var t=this.a
if(t.b==null){t=t.ga1()
t=t.gt(t)}else{t=t.ai()
t=new J.aw(t,t.length,A.R(t).i("aw<1>"))}return t},
F(a,b){return this.a.a6(b)}}
A.cU.prototype={}
A.cW.prototype={}
A.bY.prototype={
l(a){var t=A.aZ(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.d4.prototype={
l(a){return"Cyclic error in JSON stringify"}}
A.eJ.prototype={
bM(a,b){var t=A.nm(a,this.gbN().a)
return t},
bO(a,b){var t=A.mq(a,this.gbP().b,null)
return t},
gbP(){return B.P},
gbN(){return B.O}}
A.eL.prototype={}
A.eK.prototype={}
A.fI.prototype={
bf(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.d.B(a,s,r)
s=r+1
p=A.Z(92)
t.a+=p
p=A.Z(117)
t.a+=p
p=A.Z(100)
t.a+=p
p=q>>>8&15
p=A.Z(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.Z(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.Z(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.d.B(a,s,r)
s=r+1
p=A.Z(92)
t.a+=p
switch(q){case 8:p=A.Z(98)
t.a+=p
break
case 9:p=A.Z(116)
t.a+=p
break
case 10:p=A.Z(110)
t.a+=p
break
case 12:p=A.Z(102)
t.a+=p
break
case 13:p=A.Z(114)
t.a+=p
break
default:p=A.Z(117)
t.a+=p
p=A.Z(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.Z(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.Z(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.d.B(a,s,r)
s=r+1
p=A.Z(92)
t.a+=p
p=A.Z(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.d.B(a,s,n)},
ao(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.l(new A.d4(a,null))}B.c.n(t,a)},
am(a){var t,s,r,q,p=this
if(p.be(a))return
p.ao(a)
try{t=p.b.$1(a)
if(!p.be(t)){r=A.jo(a,null,p.gaY())
throw A.l(r)}r=p.a
if(0>=r.length)return A.d(r,-1)
r.pop()}catch(q){s=A.ku(q)
r=A.jo(a,s,p.gaY())
throw A.l(r)}},
be(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.L.l(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bf(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.ao(a)
r.c3(a)
t=r.a
if(0>=t.length)return A.d(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.ao(a)
s=r.c4(a)
t=r.a
if(0>=t.length)return A.d(t,-1)
t.pop()
return s}else return!1},
c3(a){var t,s,r=this.c
r.a+="["
t=J.J(a)
if(t.gY(a)){this.am(t.h(a,0))
for(s=1;s<t.gj(a);++s){r.a+=","
this.am(t.h(a,s))}}r.a+="]"},
c4(a){var t,s,r,q,p,o,n=this,m={}
if(a.gA(a)){n.c.a+="{}"
return!0}t=a.gj(a)*2
s=A.c2(t,null,!1,u.O)
r=m.a=0
m.b=!0
a.I(0,new A.fJ(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bf(A.h(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.d(s,o)
n.am(s[o])}q.a+="}"
return!0}}
A.fJ.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.c.p(t,s.a++,a)
B.c.p(t,s.a++,b)},
$S:15}
A.fH.prototype={
gaY(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.fy.prototype={
b4(a){var t,s,r,q=a.length,p=A.is(0,null,q)
if(p===0)return new Uint8Array(0)
t=new Uint8Array(p*3)
s=new A.fP(t)
if(s.bx(a,0,p)!==p){r=p-1
if(!(r>=0&&r<q))return A.d(a,r)
s.aB()}return B.h.aN(t,0,s.b)}}
A.fP.prototype={
aB(){var t,s=this,r=s.c,q=s.b,p=s.b=q+1
r.$flags&2&&A.A(r)
t=r.length
if(!(q<t))return A.d(r,q)
r[q]=239
q=s.b=p+1
if(!(p<t))return A.d(r,p)
r[p]=191
s.b=q+1
if(!(q<t))return A.d(r,q)
r[q]=189},
bI(a,b){var t,s,r,q,p,o=this
if((b&64512)===56320){t=65536+((a&1023)<<10)|b&1023
s=o.c
r=o.b
q=o.b=r+1
s.$flags&2&&A.A(s)
p=s.length
if(!(r<p))return A.d(s,r)
s[r]=t>>>18|240
r=o.b=q+1
if(!(q<p))return A.d(s,q)
s[q]=t>>>12&63|128
q=o.b=r+1
if(!(r<p))return A.d(s,r)
s[r]=t>>>6&63|128
o.b=q+1
if(!(q<p))return A.d(s,q)
s[q]=t&63|128
return!0}else{o.aB()
return!1}},
bx(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(b!==c){t=c-1
if(!(t>=0&&t<a.length))return A.d(a,t)
t=(a.charCodeAt(t)&64512)===55296}else t=!1
if(t)--c
for(t=l.c,s=t.$flags|0,r=t.length,q=a.length,p=b;p<c;++p){if(!(p<q))return A.d(a,p)
o=a.charCodeAt(p)
if(o<=127){n=l.b
if(n>=r)break
l.b=n+1
s&2&&A.A(t)
t[n]=o}else{n=o&64512
if(n===55296){if(l.b+4>r)break
n=p+1
if(!(n<q))return A.d(a,n)
if(l.bI(o,a.charCodeAt(n)))p=n}else if(n===56320){if(l.b+3>r)break
l.aB()}else if(o<=2047){n=l.b
m=n+1
if(m>=r)break
l.b=m
s&2&&A.A(t)
if(!(n<r))return A.d(t,n)
t[n]=o>>>6|192
l.b=m+1
t[m]=o&63|128}else{n=l.b
if(n+2>=r)break
m=l.b=n+1
s&2&&A.A(t)
if(!(n<r))return A.d(t,n)
t[n]=o>>>12|224
n=l.b=m+1
if(!(m<r))return A.d(t,m)
t[m]=o>>>6&63|128
l.b=n+1
if(!(n<r))return A.d(t,n)
t[n]=o&63|128}}}return p}}
A.T.prototype={
U(a){var t,s,r=this,q=r.c
if(q===0)return r
t=!r.a
s=r.b
q=A.ad(q,s)
return new A.T(q===0?!1:t,s,q)},
br(a){var t,s,r,q,p,o,n,m=this.c
if(m===0)return $.av()
t=m+a
s=this.b
r=new Uint16Array(t)
for(q=m-1,p=s.length;q>=0;--q){o=q+a
if(!(q<p))return A.d(s,q)
n=s[q]
if(!(o>=0&&o<t))return A.d(r,o)
r[o]=n}p=this.a
o=A.ad(t,r)
return new A.T(o===0?!1:p,r,o)},
bs(a){var t,s,r,q,p,o,n,m,l=this,k=l.c
if(k===0)return $.av()
t=k-a
if(t<=0)return l.a?$.iW():$.av()
s=l.b
r=new Uint16Array(t)
for(q=s.length,p=a;p<k;++p){o=p-a
if(!(p>=0&&p<q))return A.d(s,p)
n=s[p]
if(!(o<t))return A.d(r,o)
r[o]=n}o=l.a
n=A.ad(t,r)
m=new A.T(n===0?!1:o,r,n)
if(o)for(p=0;p<a;++p){if(!(p<q))return A.d(s,p)
if(s[p]!==0)return m.a2(0,$.bI())}return m},
O(a,b){var t,s,r,q,p,o=this
if(b<0)throw A.l(A.bJ("shift-amount must be posititve "+b))
t=o.c
if(t===0)return o
s=B.a.q(b,16)
if(B.a.u(b,16)===0)return o.br(s)
r=t+s+1
q=new Uint16Array(r)
A.jV(o.b,t,b,q)
t=o.a
p=A.ad(r,q)
return new A.T(p===0?!1:t,q,p)},
a4(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(b<0)throw A.l(A.bJ("shift-amount must be posititve "+b))
t=k.c
if(t===0)return k
s=B.a.q(b,16)
r=B.a.u(b,16)
if(r===0)return k.bs(s)
q=t-s
if(q<=0)return k.a?$.iW():$.av()
p=k.b
o=new Uint16Array(q)
A.mo(p,t,b,o)
t=k.a
n=A.ad(q,o)
m=new A.T(n===0?!1:t,o,n)
if(t){t=p.length
if(!(s>=0&&s<t))return A.d(p,s)
if((p[s]&B.a.O(1,r)-1)>>>0!==0)return m.a2(0,$.bI())
for(l=0;l<s;++l){if(!(l<t))return A.d(p,l)
if(p[l]!==0)return m.a2(0,$.bI())}}return m},
v(a,b){var t,s
u.cl.a(b)
t=this.a
if(t===b.a){s=A.fz(this.b,this.c,b.b,b.c)
return t?0-s:s}return t?-1:1},
an(a,b){var t,s,r,q=this,p=q.c,o=a.c
if(p<o)return a.an(q,b)
if(p===0)return $.av()
if(o===0)return q.a===b?q:q.U(0)
t=p+1
s=new Uint16Array(t)
A.mm(q.b,p,a.b,o,s)
r=A.ad(t,s)
return new A.T(r===0?!1:b,s,r)},
ah(a,b){var t,s,r,q=this,p=q.c
if(p===0)return $.av()
t=a.c
if(t===0)return q.a===b?q:q.U(0)
s=new Uint16Array(p)
A.du(q.b,p,a.b,t,s)
r=A.ad(p,s)
return new A.T(r===0?!1:b,s,r)},
a8(a,b){var t,s,r=this,q=r.c
if(q===0)return b
t=b.c
if(t===0)return r
s=r.a
if(s===b.a)return r.an(b,s)
if(A.fz(r.b,q,b.b,t)>=0)return r.ah(b,s)
return b.ah(r,!s)},
a2(a,b){var t,s,r=this,q=r.c
if(q===0)return b.U(0)
t=b.c
if(t===0)return r
s=r.a
if(s!==b.a)return r.an(b,s)
if(A.fz(r.b,q,b.b,t)>=0)return r.ah(b,s)
return b.ah(r,!s)},
a9(a,b){var t,s,r,q,p,o,n,m=this.c,l=b.c
if(m===0||l===0)return $.av()
t=m+l
s=this.b
r=b.b
q=new Uint16Array(t)
for(p=r.length,o=0;o<l;){if(!(o<p))return A.d(r,o)
A.jW(r[o],s,0,q,o,m);++o}p=this.a!==b.a
n=A.ad(t,q)
return new A.T(n===0?!1:p,q,n)},
aq(a){var t,s,r,q
if(this.c<a.c)return $.av()
this.aR(a)
t=$.iB.P()-$.cp.P()
s=A.iD($.iA.P(),$.cp.P(),$.iB.P(),t)
r=A.ad(t,s)
q=new A.T(!1,s,r)
return this.a!==a.a&&r>0?q.U(0):q},
aZ(a){var t,s,r,q=this
if(q.c<a.c)return q
q.aR(a)
t=A.iD($.iA.P(),0,$.cp.P(),$.cp.P())
s=A.ad($.cp.P(),t)
r=new A.T(!1,t,s)
if($.iC.P()>0)r=r.a4(0,$.iC.P())
return q.a&&r.c>0?r.U(0):r},
aR(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c
if(c===$.jS&&a.c===$.jU&&d.b===$.jR&&a.b===$.jT)return
t=a.b
s=a.c
r=s-1
if(!(r>=0&&r<t.length))return A.d(t,r)
q=16-B.a.gS(t[r])
if(q>0){p=new Uint16Array(s+5)
o=A.jQ(t,s,q,p)
n=new Uint16Array(c+5)
m=A.jQ(d.b,c,q,n)}else{n=A.iD(d.b,0,c,c+2)
o=s
p=t
m=c}r=o-1
if(!(r>=0&&r<p.length))return A.d(p,r)
l=p[r]
k=m-o
j=new Uint16Array(m)
i=A.iE(p,o,k,j)
h=m+1
r=n.$flags|0
if(A.fz(n,m,j,i)>=0){r&2&&A.A(n)
if(!(m>=0&&m<n.length))return A.d(n,m)
n[m]=1
A.du(n,h,j,i,n)}else{r&2&&A.A(n)
if(!(m>=0&&m<n.length))return A.d(n,m)
n[m]=0}r=o+2
g=new Uint16Array(r)
if(!(o>=0&&o<r))return A.d(g,o)
g[o]=1
A.du(g,o+1,p,o,g)
f=m-1
for(r=n.length;k>0;){e=A.mn(l,n,f);--k
A.jW(e,g,0,n,k,o)
if(!(f>=0&&f<r))return A.d(n,f)
if(n[f]<e){i=A.iE(g,o,k,j)
A.du(n,h,j,i,n)
while(--e,n[f]<e)A.du(n,h,j,i,n)}--f}$.jR=d.b
$.jS=c
$.jT=t
$.jU=s
$.iA.b=n
$.iB.b=h
$.cp.b=o
$.iC.b=q},
gC(a){var t,s,r,q,p=new A.fA(),o=this.c
if(o===0)return 6707
t=this.a?83585:429689
for(s=this.b,r=s.length,q=0;q<o;++q){if(!(q<r))return A.d(s,q)
t=p.$2(t,s[q])}return new A.fB().$1(t)},
N(a,b){if(b==null)return!1
return b instanceof A.T&&this.v(0,b)===0},
V(a,b){if(b.c===0)throw A.l(B.m)
return this.aq(b)},
gaM(a){if(this.c===0)return 0
return this.a?-1:1},
af(a){var t,s,r,q
for(t=this.c-1,s=this.b,r=s.length,q=0;t>=0;--t){if(!(t<r))return A.d(s,t)
q=q*65536+s[t]}return this.a?-q:q},
l(a){var t,s,r,q,p,o=this,n=o.c
if(n===0)return"0"
if(n===1){if(o.a){n=o.b
if(0>=n.length)return A.d(n,0)
return B.a.l(-n[0])}n=o.b
if(0>=n.length)return A.d(n,0)
return B.a.l(n[0])}t=A.e([],u.s)
n=o.a
s=n?o.U(0):o
while(s.c>1){r=$.kI()
if(r.c===0)A.W(B.m)
q=s.aZ(r).l(0)
B.c.n(t,q)
p=q.length
if(p===1)B.c.n(t,"000")
if(p===2)B.c.n(t,"00")
if(p===3)B.c.n(t,"0")
s=s.aq(r)}r=s.b
if(0>=r.length)return A.d(r,0)
B.c.n(t,B.a.l(r[0]))
if(n)B.c.n(t,"-")
return new A.b8(t,u.bJ).aI(0)},
$iaL:1,
$ia2:1}
A.fA.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:3}
A.fB.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:32}
A.hT.prototype={
$2(a,b){this.a.p(0,u.h.a(a).a,b)},
$S:16}
A.eW.prototype={
$2(a,b){var t,s,r
u.h.a(a)
t=this.b
s=this.a
r=(t.a+=s.a)+a.a
t.a=r
t.a=r+": "
r=A.aZ(b)
t.a+=r
s.a=", "},
$S:16}
A.ax.prototype={
M(a){var t=1000,s=B.a.u(a,t),r=B.a.q(a-s,t),q=this.b+s,p=B.a.u(q,t)
return new A.ax(A.jd(this.a+B.a.q(q-p,t)+r,p),p,this.c)},
W(a){return A.je(0,this.b-a.b,this.a-a.a)},
N(a,b){if(b==null)return!1
return b instanceof A.ax&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gC(a){return A.eY(this.a,this.b,B.j,B.j)},
v(a,b){var t
u.dy.a(b)
t=B.a.v(this.a,b.a)
if(t!==0)return t
return B.a.v(this.b,b.b)},
l(a){var t=this,s=A.jc(A.db(t)),r=A.ay(A.iq(t)),q=A.ay(A.ip(t)),p=A.ay(A.jv(t)),o=A.ay(A.jx(t)),n=A.ay(A.jy(t)),m=A.ee(A.jw(t)),l=t.b,k=l===0?"":A.ee(l)
l=s+"-"+r
if(t.c)return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
K(){var t=this,s=A.db(t)>=-9999&&A.db(t)<=9999?A.jc(A.db(t)):A.lB(A.db(t)),r=A.ay(A.iq(t)),q=A.ay(A.ip(t)),p=A.ay(A.jv(t)),o=A.ay(A.jx(t)),n=A.ay(A.jy(t)),m=A.ee(A.jw(t)),l=t.b,k=l===0?"":A.ee(l)
l=s+"-"+r
if(t.c)return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k},
$ia2:1}
A.ef.prototype={
$1(a){if(a==null)return 0
return A.bj(a)},
$S:17}
A.eg.prototype={
$1(a){var t,s,r
if(a==null)return 0
for(t=a.length,s=0,r=0;r<6;++r){s*=10
if(r<t){if(!(r<t))return A.d(a,r)
s+=a.charCodeAt(r)^48}}return s},
$S:17}
A.aY.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.aY&&this.a===b.a},
gC(a){return B.a.gC(this.a)},
v(a,b){return B.a.v(this.a,u.fu.a(b).a)},
l(a){var t,s,r,q,p,o=this.a,n=B.a.q(o,36e8),m=o%36e8
if(o<0){n=0-n
o=0-m
t="-"}else{o=m
t=""}s=B.a.q(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.a.q(o,1e6)
p=q<10?"0":""
return t+n+":"+r+s+":"+p+q+"."+B.d.bc(B.a.l(o%1e6),6,"0")},
$ia2:1}
A.fE.prototype={
l(a){return this.aS()}}
A.L.prototype={}
A.cQ.prototype={
l(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.aZ(t)
return"Assertion failed"}}
A.ck.prototype={}
A.aq.prototype={
gau(){return"Invalid argument"+(!this.a?"(s)":"")},
gar(){return""},
l(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.o(q),o=t.gau()+r+p
if(!t.a)return o
return o+t.gar()+": "+A.aZ(t.gaG())},
gaG(){return this.b}}
A.cc.prototype={
gaG(){return A.ka(this.b)},
gau(){return"RangeError"},
gar(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.o(r):""
else if(r==null)t=": Not greater than or equal to "+A.o(s)
else if(r>s)t=": Not in inclusive range "+A.o(s)+".."+A.o(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.o(s)
return t}}
A.cY.prototype={
gaG(){return A.f(this.b)},
gau(){return"RangeError"},
gar(){if(A.f(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gj(a){return this.f}}
A.d8.prototype={
l(a){var t,s,r,q,p,o,n,m,l=this,k={},j=new A.b9("")
k.a=""
t=l.c
for(s=t.length,r=0,q="",p="";r<s;++r,p=", "){o=t[r]
j.a=q+p
q=A.aZ(o)
q=j.a+=q
k.a=", "}l.d.I(0,new A.eW(k,j))
n=A.aZ(l.a)
m=j.l(0)
return"NoSuchMethodError: method not found: '"+l.b.a+"'\nReceiver: "+n+"\nArguments: ["+m+"]"}}
A.cn.prototype={
l(a){return"Unsupported operation: "+this.a}}
A.dp.prototype={
l(a){return"UnimplementedError: "+this.a}}
A.ch.prototype={
l(a){return"Bad state: "+this.a}}
A.cV.prototype={
l(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.aZ(t)+"."}}
A.d9.prototype={
l(a){return"Out of Memory"},
$iL:1}
A.cg.prototype={
l(a){return"Stack Overflow"},
$iL:1}
A.fF.prototype={
l(a){return"Exception: "+this.a}}
A.ey.prototype={
l(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.d.B(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.cZ.prototype={
l(a){return"IntegerDivisionByZeroException"},
$iL:1}
A.j.prototype={
ak(a,b){return A.ls(this,A.H(this).i("j.E"),b)},
ba(a,b,c){var t=A.H(this)
return A.jr(this,t.E(c).i("1(j.E)").a(b),t.i("j.E"),c)},
a7(a,b){var t=A.H(this)
return new A.z(this,t.i("u(j.E)").a(b),t.i("z<j.E>"))},
F(a,b){var t
for(t=this.gt(this);t.k();)if(J.v(t.gm(),b))return!0
return!1},
aK(a,b){var t,s
A.H(this).i("j.E(j.E,j.E)").a(b)
t=this.gt(this)
if(!t.k())throw A.l(A.bR())
s=t.gm()
while(t.k())s=b.$2(s,t.gm())
return s},
H(a,b,c,d){var t,s
d.a(b)
A.H(this).E(d).i("1(1,j.E)").a(c)
for(t=this.gt(this),s=b;t.k();)s=c.$2(s,t.gm())
return s},
a0(a,b){var t,s,r=this.gt(this)
if(!r.k())return""
t=J.aJ(r.gm())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.aJ(r.gm())
while(r.k())}else{s=t
do s=s+b+J.aJ(r.gm())
while(r.k())}return s.charCodeAt(0)==0?s:s},
gj(a){var t,s=this.gt(this)
for(t=0;s.k();)++t
return t},
gA(a){return!this.gt(this).k()},
gY(a){return!this.gA(this)},
D(a,b){var t,s
A.cd(b,"index")
t=this.gt(this)
for(s=b;t.k();){if(s===0)return t.gm();--s}throw A.l(A.eF(b,b-s,this,"index"))},
l(a){return A.lM(this,"(",")")}}
A.I.prototype={
l(a){return"MapEntry("+A.o(this.a)+": "+A.o(this.b)+")"}}
A.b5.prototype={
gC(a){return A.D.prototype.gC.call(this,0)},
l(a){return"null"}}
A.D.prototype={$iD:1,
N(a,b){return this===b},
gC(a){return A.dc(this)},
l(a){return"Instance of '"+A.dd(this)+"'"},
bb(a,b){throw A.l(A.jt(this,u.B.a(b)))},
gT(a){return A.oc(this)},
toString(){return this.l(this)}}
A.b9.prototype={
gj(a){return this.a.length},
l(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$imh:1}
A.eM.prototype={
$1(a){var t
u.P.a(a)
t=A.p(a.h(0,"feed_g"))
return(t==null?0:t)>0&&B.d.v(A.h(a.h(0,"on")),this.a)<0},
$S:1}
A.eQ.prototype={
$2(a,b){return J.ib(u.eo.a(a),0,new A.eR(b),u.S)},
$S:53}
A.eR.prototype={
$2(a,b){var t
A.f(a)
t=A.p(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.eN.prototype={
$2(a,b){var t
A.f(a)
t=this.a.h(0,u.P.a(b).h(0,"on"))
return a+(t==null?this.b:t)},
$S:5}
A.eO.prototype={
$1(a){return B.d.v(A.h(u.P.a(a).h(0,"on")),A.Q(this.a,-7))>=0},
$S:1}
A.eP.prototype={
$1(a){return J.v(u.P.a(a).h(0,"written"),!0)},
$S:1}
A.dT.prototype={
$1(a){var t=A.p(this.a.h(0,a))
return t==null?0:t},
$S:6}
A.dO.prototype={
$1(a){var t,s,r=u.P
r.a(a)
t=this.a
s=!1
if(J.v(a.h(0,"kind"),t.h(0,"kind")))if(!J.v(a.h(0,"id"),t.h(0,"id"))){r=u.g.a(r.a(a.h(0,"figures")).h(0,"weights"))
r=J.a5(r==null?B.e:r)>1}else r=s
else r=s
return r},
$S:1}
A.dP.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:3}
A.dQ.prototype={
$2(a,b){var t,s
A.h(a)
A.f(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.p(0,a,s)
return s},
$S:18}
A.dR.prototype={
$2(a,b){var t,s
A.h(a)
A.f(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.p(0,a,s)
return s},
$S:18}
A.dS.prototype={
$2(a,b){var t,s=u.l
s.a(a)
s.a(b)
s=b.b
t=a.b
return s!==t?s-t:B.d.v(a.a,b.a)},
$S:48}
A.fc.prototype={
$1(a){var t,s="placed_on"
u.P.a(a)
t=this.a
return J.v(a.h(0,"kind"),t.h(0,"kind"))&&!J.v(a.h(0,"id"),t.h(0,"id"))&&B.d.v(A.h(a.h(0,s)),A.h(t.h(0,s)))<0},
$S:1}
A.fg.prototype={
$2(a,b){var t,s,r="profit_p"
u.P.a(a)
switch(b){case"profit_each_p":if(A.bf(a.h(0,r))){t=u.t
s=A.e([A.f(a.h(0,r))],t)
t=A.e([A.f(a.h(0,"placed"))],t)
t=A.x(A.i(s),A.i(t))}else t=null
break
default:t=A.p(a.h(0,b))
break}return t},
$S:52}
A.fd.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:3}
A.fe.prototype={
$1(a){return A.f(u.Y.a(a).b)>0},
$S:19}
A.ff.prototype={
$2(a,b){var t=u.Y
t.a(a)
return B.a.v(A.f(t.a(b).b),A.f(a.b))},
$S:20}
A.fa.prototype={
$1(a){return B.c.ad(this.a,new A.fb(a))},
$S:21}
A.fb.prototype={
$1(a){u.P.a(a)
return J.v(a.h(0,"key"),this.a)&&J.v(a.h(0,"better"),!1)},
$S:1}
A.f8.prototype={
$1(a){return!J.v(u.Y.a(a).a,"unknown")},
$S:19}
A.f9.prototype={
$2(a,b){var t=u.Y
t.a(a)
return B.a.v(A.f(t.a(b).b),A.f(a.b))},
$S:20}
A.e3.prototype={
$1(a){return J.v(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.eb.prototype={
$1(a){var t,s
if(this.a==="feed")t=a
else{t=A.aW(this.b.h(0,"parties"))
s=t.$ti
s=A.bp(new A.z(t,s.i("u(k.E)").a(new A.ec(a)),s.i("z<k.E>")),u.P)
t=A.E(s==null?null:J.K(s,"name"))}return t},
$S:22}
A.ec.prototype={
$1(a){return J.v(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.e9.prototype={
$2(a,b){var t,s,r,q
u.D.a(a)
u.b5.a(b)
t=u.t
s=A.e([],t)
for(r=J.a8(a);r.k();){q=b.$1(r.gm())
if(q!=null)s.push(q)}if(s.length===0)t=null
else{r=A.e([B.c.H(s,0,new A.ea(),u.S)],t)
t=A.e([s.length],t)
t=A.x(A.i(r),A.i(t))}return t},
$S:42}
A.ea.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:3}
A.e4.prototype={
$1(a){return A.p(u.P.a(a).h(0,"fcr_x100"))},
$S:9}
A.e5.prototype={
$1(a){return A.p(u.P.a(a).h(0,"death_x10"))},
$S:9}
A.e6.prototype={
$1(a){var t,s,r="profit_p"
u.P.a(a)
if(A.bf(a.h(0,r))){t=u.t
s=A.e([A.f(a.h(0,r))],t)
t=A.e([A.f(a.h(0,"placed"))],t)
t=A.x(A.i(s),A.i(t))}else t=null
return t},
$S:9}
A.e7.prototype={
$1(a){return J.v(u.P.a(a).h(0,"enough"),!0)},
$S:1}
A.ed.prototype={
$1(a){var t
u.P.a(a)
t=A.p(a.h(0,"profit_each_p"))
if(t==null){t=A.p(a.h(0,"fcr_x100"))
t=-(t==null?1073741824:t)}return t},
$S:23}
A.e8.prototype={
$2(a,b){var t="enough",s=u.P
s.a(a)
s.a(b)
if(!J.v(a.h(0,t),b.h(0,t)))s=J.v(a.h(0,t),!0)?-1:1
else{s=this.a
s=J.ia(s.$1(b),s.$1(a))}return s},
$S:10}
A.e1.prototype={
$1(a){return J.v(u.P.a(a).h(0,"id"),this.a.a)},
$S:1}
A.e2.prototype={
$2(a,b){var t=u.l
t.a(a)
t.a(b)
return b.b>a.b?b:a},
$S:54}
A.dJ.prototype={
$1(a){return J.v(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.dK.prototype={
$1(a){var t=u.P
return t.a(t.a(a).h(0,"figures"))},
$S:55}
A.dM.prototype={
$1(a){var t,s,r
u.c.a(a)
t=J.J(a)
if(t.gA(a))t=null
else{s=u.t
r=A.e([t.H(a,0,new A.dN(),u.S)],s)
s=A.e([t.gj(a)],s)
s=A.x(A.i(r),A.i(s))
t=s}return t},
$S:56}
A.dN.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:3}
A.dL.prototype={
$1(a){return A.f(u.P.a(a).h(0,"age_days"))},
$S:23}
A.dV.prototype={
$2(a,b){return u._.a(a).a9(0,A.dt(A.f(b)))},
$S:57}
A.dW.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:3}
A.dX.prototype={
$1(a){return u.J.a(a).c},
$S:11}
A.dY.prototype={
$1(a){return u.J.a(a).a},
$S:11}
A.dZ.prototype={
$1(a){return u.J.a(a).b},
$S:11}
A.e_.prototype={
$1(a){return A.f(a)<0},
$S:24}
A.e0.prototype={
$2(a,b){var t,s,r,q
A.f(a)
A.f(b)
t=this.a
s=t.length
if(!(b>=0&&b<s))return A.d(t,b)
r=t[b]
if(!(a>=0&&a<s))return A.d(t,a)
q=B.a.v(r,t[a])
return q!==0?q:B.a.v(a,b)},
$S:3}
A.eh.prototype={
$1(a){return B.d.v(A.h(u.P.a(a).h(0,"on")),this.a)>=0},
$S:1}
A.ei.prototype={
$1(a){return B.c.H(this.a,0,new A.ej(a),u.S)},
$S:6}
A.ej.prototype={
$2(a,b){return A.f(a)+A.ig(u.P.a(b),this.a)},
$S:5}
A.eq.prototype={
$2(a,b){var t,s=u.P
s.a(a)
s.a(b)
s=a.h(0,"on")
s=A.o(s==null?"":s)
t=b.h(0,"on")
return B.d.v(s,A.o(t==null?"":t))},
$S:10}
A.ek.prototype={
$3$times(a,b,c){var t,s,r=this.a,q=-a,p=A.Q(r,q-6),o=A.Q(r,q)
q=A.ie(this.b)
r=q.$ti
t=r.i("z<k.E>")
s=A.ac(new A.z(q,r.i("u(k.E)").a(new A.el(p,o,b)),t),t.i("j.E"))
if(s.length<3)r=null
else{r=u.t
q=A.e([B.c.H(s,0,new A.em(b),u.S),c],r)
r=A.e([s.length],r)
r=A.x(A.i(q),A.i(r))}return r},
$2(a,b){return this.$3$times(a,b,1)},
$S:30}
A.el.prototype={
$1(a){var t
u.P.a(a)
t=A.h(a.h(0,"on"))
return B.d.v(t,this.a)>=0&&B.d.v(t,this.b)<=0&&A.ig(a,this.c)>0},
$S:1}
A.em.prototype={
$2(a,b){return A.f(a)+A.ig(u.P.a(b),this.a)},
$S:5}
A.en.prototype={
$2(a,b){var t=u.f
t.a(a)
t.a(b)
return B.a.v(A.f(a.h(0,"day")),A.f(b.h(0,"day")))},
$S:29}
A.eo.prototype={
$1(a){return A.f(u.f.a(a).h(0,"day"))<=this.a},
$S:25}
A.ep.prototype={
$1(a){return A.f(u.f.a(a).h(0,"day"))>this.a},
$S:25}
A.hZ.prototype={
$2(a,b){var t=this.a,s=t.$ti
return new A.z(t,s.i("u(k.E)").a(new A.i_(this.b,a)),s.i("z<k.E>")).H(0,0,new A.i0(b),u.S)},
$S:33}
A.i_.prototype={
$1(a){return B.a.q(A.C(A.h(u.P.a(a).h(0,"on"))+"T00:00:00Z").W(A.C(this.a+"T00:00:00Z")).a,864e8)<=this.b},
$S:1}
A.i0.prototype={
$2(a,b){var t
A.f(a)
t=A.p(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.hY.prototype={
$0(){var t,s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=l.length
if(!(k<j))return A.d(l,k)
t=l[k]
if(k===j-1)s=t
else{++k
if(!(k<j))return A.d(l,k)
s=l[k]}l=m.c
k=t.a
j=l===k
r=t.b
if(!j){q=s.b
p=u.t
o=A.e([Math.abs(q-r),l-k],p)
p=A.e([s.a-k],p)
p=A.x(A.i(o),A.i(p))
r+=p*(q<r?-1:1)}n=m.d?m.e.$2(l,"feed_g"):0
k=null
if(!(n===0)){q=m.e
p=q.$2(l,"dead")
if(typeof p!=="number")return A.ai(p)
q=q.$2(l,"culled")
if(typeof q!=="number")return A.ai(q)
q=(m.f-p-q)*r
if(q>0){k=u.t
p=A.e([n,100],k)
k=A.e([q],k)
k=A.x(A.i(p),A.i(k))}}return new A.cE([l,k,r,null,j])},
$S:34}
A.eE.prototype={
$1(a){var t=A.p(this.a.h(0,a))
return t==null?0:t},
$S:6}
A.ez.prototype={
$1(a){var t,s,r=this.a
if(r==null)r=0
else{t=J.X(u.j.a(this.b.h(0,"days")),u.P)
s=t.$ti
s=new A.z(t,s.i("u(k.E)").a(new A.eA(r)),s.i("z<k.E>")).H(0,0,new A.eB(a),u.S)
r=s}return r},
$S:6}
A.eA.prototype={
$1(a){return B.d.v(A.h(u.P.a(a).h(0,"on")),this.a)>0},
$S:1}
A.eB.prototype={
$2(a,b){var t
A.f(a)
t=A.p(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.eD.prototype={
$3(a,b,c){return new A.bA(c,$.c?a:b)},
$S:35}
A.eC.prototype={
$1(a){return u.P.a(a).h(0,"weight_g")!=null},
$S:1}
A.fn.prototype={
$1(a){return J.v(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.fo.prototype={
$2(a,b){return b==null?a:b+": "+a},
$S:36}
A.f7.prototype={
$2(a,b){var t=u.U,s=t.a(a).a
t=t.a(b).a
return B.d.v(s[0]+s[2]+s[1],t[0]+t[2]+t[1])},
$S:37}
A.hX.prototype={
$1(a){var t=A.p(this.a.h(0,a))
return t==null?0:t},
$S:6}
A.hW.prototype={
$1(a){return u.U.a(a).a[0]!==this.a.h(0,"today")},
$S:38}
A.ew.prototype={
$2(a,b){var t,s,r=u.g.a(this.a.h(0,a))
if(r==null)r=B.e
t=u.P
r=J.X(r,t)
s=r.$ti
t=A.bp(new A.z(r,s.i("u(k.E)").a(new A.ex(b)),s.i("z<k.E>")),t)
return A.E(t==null?null:J.K(t,"name"))},
$S:39}
A.ex.prototype={
$1(a){return J.v(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.ev.prototype={
$1(a){var t=A.p(this.a.h(0,a))
return t==null?0:t},
$S:6}
A.es.prototype={
$1(a){var t=u.hc
return new A.z(new A.b4(u.eO.a(a),t),t.i("u(j.E)").a(new A.et()),t.i("z<j.E>")).a0(0,", ")},
$S:40}
A.et.prototype={
$1(a){return A.h(a).length!==0},
$S:21}
A.eu.prototype={
$1(a){return A.bf(this.a.h(0,a))?A.a7(this.b.$1(a),!0):null},
$S:22}
A.er.prototype={
$2(a,b){return A.f(a)+A.f(u.f.a(b).h(0,"ml"))},
$S:41}
A.fi.prototype={
$1(a){var t=a.h(0,0)
t.toString
t=A.bj(t)
if(!(t>=0&&t<10))return A.d("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)
return"\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef"[t]},
$S:7}
A.fk.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.d.b8("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:7}
A.fj.prototype={
$1(a){return A.o(a.h(0,1))+","},
$S:7}
A.cl.prototype={
gb7(){var t=A.E(this.a.h(0,"feed_unit"))
return t==null?"bag":t},
gaD(){var t=A.E(this.a.h(0,"egg_unit"))
return t==null?"piece":t},
b6(a,b){var t
switch(a){case"bag":if(b==null){t=A.p(this.a.h(0,"bag_kg"))
t=(t==null?50:t)*1000}else t=b
break
case"mon":t=A.p(this.a.h(0,"mon_g"))
if(t==null)t=4e4
break
default:t=1000
break}return t},
b5(a,b){var t=this.gb7(),s=u.t,r=A.e([a,10],s)
s=A.e([this.b6(t,b)],s)
return A.iz(A.x(A.i(r),A.i(s)),1)+" "+A.jP(t)},
aE(a){return this.b5(a,null)},
ae(a){var t,s,r,q,p,o=null,n=B.y.h(0,this.gaD())
n.toString
t=B.a.V(a,n)
s=B.a.u(a,n)
if(n===1){n=A.q(A.r(a),o)+"\u099f\u09bf"
r=A.q(A.r(a),o)+" eggs"
return $.c?n:r}n=A.q(A.r(t),o)
r=A.jO(this.gaD())
if(s===0)q=""
else{q=" "+A.q(A.r(s),o)+"\u099f\u09bf"
p=" + "+A.q(A.r(s),o)
q=$.c?q:p}return n+" "+r+q}}
A.fp.prototype={
$6$about$more$n$time(a,b,c,d,e,f){var t,s,r,q,p
u.P.a(d)
for(t=this.a,s=t.$ti,t=new A.w(t,t.gj(0),s.i("w<k.E>")),s=s.i("k.E"),r=this.b;t.k();){q=t.d
if(q==null)q=s.a(q)
p=!1
if(J.v(q.h(0,"task"),a))if(!(J.v(q.h(0,"state"),"done")&&J.v(q.h(0,"due_on"),b)))if(J.v(q.h(0,"state"),"later")){q=A.h(q.h(0,"until"))
if(q===r)q=0
else q=q<r?-1:1
q=q>0}else q=p
else q=!0
else q=p
if(q)return}t=A.ar(u.N,u.z)
t.p(0,"task",a)
t.p(0,"kind",B.c.gaa(a.split(":")))
t.p(0,"due_on",b)
t.p(0,"time",f)
t.p(0,"about",c)
t.p(0,"n",e)
t.G(0,d)
B.c.n(this.c,t)},
$2(a,b){return this.$6$about$more$n$time(a,b,null,B.k,null,null)},
$4$about$n(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.k,d,null)},
$4$about$time(a,b,c,d){return this.$6$about$more$n$time(a,b,c,B.k,null,d)},
$3$about(a,b,c){return this.$6$about$more$n$time(a,b,c,B.k,null,null)},
$5$about$more$n(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,e,null)},
$4$more$n(a,b,c,d){return this.$6$about$more$n$time(a,b,null,c,d,null)},
$4$n$time(a,b,c,d){return this.$6$about$more$n$time(a,b,null,B.k,c,d)},
$4$about$more(a,b,c,d){return this.$6$about$more$n$time(a,b,c,d,null,null)},
$5$about$more$time(a,b,c,d,e){return this.$6$about$more$n$time(a,b,c,d,null,e)},
$S:43}
A.fq.prototype={
$1(a){var t=u.n.a(a).a,s=this.a
return t<=s&&t>s-3},
$S:44}
A.fr.prototype={
$2(a,b){var t=u.n
t.a(a)
t.a(b)
return b.a>a.a?b:a},
$S:45}
A.fs.prototype={
$1(a){return J.v(u.P.a(a).h(0,"state"),"milking")},
$S:1}
A.ft.prototype={
$1(a){u.P.a(a)
return J.v(a.h(0,"on"),this.b)&&J.v(a.h(0,"session"),this.a.a)},
$S:1}
A.fv.prototype={
$1(a){var t,s
u.P.a(a)
t=A.o(a.h(0,"due_on"))
s=a.h(0,"time")
return t+" "+A.o(s==null?"99":s)+" "+A.o(a.h(0,"task"))},
$S:46}
A.fu.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
t=this.a
return J.ia(t.$1(a),t.$1(b))},
$S:10}
A.f1.prototype={
gj(a){return this.b},
J(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b===0)return
t=g.b
s=t+b
g.bu(B.a.R(s+7,3))
if(b===8&&(t&7)===0&&a>=0&&a<=255){r=g.a
q=B.a.R(t,3)
r.$flags&2&&A.A(r)
if(!(q<r.length))return A.d(r,q)
r[q]=a
g.b=s
return}for(r=g.a,q=r.length,p=r.$flags|0,o=b;o>0;o=k){n=B.a.R(t,3)
m=8-(t&7)
l=o<m?o:m
k=o-l
j=B.a.a4(a,k)
i=B.a.O(1,l)
if(!(n<q))return A.d(r,n)
h=r[n]
i=B.a.O((j&i-1)>>>0,m-l)
p&2&&A.A(r)
r[n]=(h|i)>>>0
t+=l}g.b=s},
l(a){var t,s,r,q,p,o,n,m,l,k=this.b,j=new Uint8Array(k),i=B.a.R(k,3)
for(t=this.a,s=t.length,r=0,q=0;q<i;++q){if(!(q<s))return A.d(t,q)
p=t[q]
for(o=7;o>=0;--o,r=n){n=r+1
m=B.a.aA(p,o)
if(!(r>=0&&r<k))return A.d(j,r)
j[r]=(m&1)+48}}l=k&7
if(l>0){if(!(i<s))return A.d(t,i)
p=t[i]
for(q=0;q<l;++q,r=n){n=r+1
t=B.a.aA(p,7-q)
if(!(r>=0&&r<k))return A.d(j,r)
j[r]=(t&1)+48}}return A.mi(j)},
bu(a){var t,s,r=this.a,q=r.length
if(q<a){t=q===0?4:q*2
while(t<a)t*=2
s=new Uint8Array(t)
B.h.ag(s,0,q,r)
this.a=s}}}
A.f3.prototype={
$1(a){return A.f(a)>255},
$S:24}
A.ca.prototype={
gj(a){return this.b.length},
gS(a){return this.b.length*8},
al(a){var t,s,r
for(t=this.b,s=t.length,r=0;r<s;++r)a.J(t[r],8)},
$ib6:1,
gab(){return B.ei}}
A.dg.prototype={
al(a){var t,s,r,q,p=this.a,o=p.length,n=B.a.u(o,3),m=o-n
for(t=0;t<m;t+=3){s=p[t]
r=t+1
if(!(r<o))return A.d(p,r)
r=p[r]
q=t+2
if(!(q<o))return A.d(p,q)
a.J(s*100+r*10+p[q],10)}switch(n){case 2:s=o-2
if(!(s>=0))return A.d(p,s)
s=p[s]
r=o-1
if(!(r>=0))return A.d(p,r)
a.J(s*10+p[r],7)
break
case 1:a.J(B.h.gaJ(p),4)
break}},
gj(a){return this.a.length},
gS(a){var t=this.a.length,s=B.a.u(t,3),r=(t/3|0)*10
if(s===1)r+=4
else if(s===2)r+=7
return r},
$ib6:1,
gab(){return B.eg}}
A.de.prototype={
al(a){var t,s,r,q,p,o=this.a,n=o.length,m=B.a.u(n,2),l=n-m
for(t=0;t<l;t+=2){s=$.iU()
r=J.J(s)
q=r.h(s,o.charCodeAt(t))
q.toString
p=t+1
if(!(p<n))return A.d(o,p)
p=r.h(s,o.charCodeAt(p))
p.toString
a.J(q*45+p,11)}if(m>0){s=$.iU()
r=n-1
if(!(r>=0))return A.d(o,r)
r=J.K(s,o.charCodeAt(r))
r.toString
a.J(r,6)}},
gj(a){return this.a.length},
gS(a){var t=this.a.length,s=B.a.u(t,2),r=B.a.q(t,2)*11
return s===1?r+6:r},
$ib6:1,
gab(){return B.eh}}
A.f0.prototype={
$0(){var t,s=A.c2(91,null,!1,u.I)
for(t=0;t<45;++t)B.c.p(s,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".charCodeAt(t),t)
return s},
$S:47}
A.df.prototype={
gab(){return B.ej},
gj(a){return 0},
gS(a){var t,s=this.a
A:{if(s<128){t=8
break A}if(s<16384){t=16
break A}t=24
break A}return t},
al(a){var t=this.a
if(t<128)a.J(t,8)
else if(t<16384)a.J(t|32768,16)
else a.J(t|12582912,24)},
$ib6:1}
A.f4.prototype={
aS(){return"QrErrorCorrectLevel."+this.b}}
A.eG.prototype={
l(a){return"Input too long. "+this.a+" > "+this.b}}
A.bu.prototype={
aS(){return"QrMode."+this.b},
aL(a){var t,s=null
if(a<1||a>40)throw A.l(A.a_(a,1,40,"type",s))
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
A.f5.prototype={
bJ(a){var t,s,r,q
for(t=A.m4(a),s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.Y)(t),++q)B.c.n(r,t[q])}}
A.dh.prototype={
h(a,b){var t
A.f(b)
t=this.a
if(!(b>=0&&b<t.length))return A.d(t,b)
return t[b]},
gj(a){return this.a.length},
bZ(a){var t,s,r,q,p,o,n,m,l="must be >= 1",k=a.a,j=k.length,i=this.a,h=i.length,g=h+j-1,f=new Uint8Array(g)
for(t=0;t<h;++t){s=i[t]
if(s===0)continue
if(s>=1){r=$.cP()
if(!(s<256))return A.d(r,s)
q=r[s]}else q=A.W(A.aK(s,"n",l))
for(p=0;p<j;++p){o=k[p]
if(o===0)continue
r=t+p
if(!(r<g))return A.d(f,r)
n=f[r]
if(o>=1){m=$.cP()
if(!(o<256))return A.d(m,o)
m=m[o]}else m=A.W(A.aK(o,"n",l))
m=$.dG()[B.a.u(q+m,255)]
if(!(r<g))return A.d(f,r)
f[r]=(n^m)>>>0}}return new A.dh(f)},
bY(a){var t,s,r,q,p,o,n,m,l,k,j="must be >= 1",i=a.a,h=i.length,g=this.a,f=g.length-h
if(f<0)return this
t=new Uint8Array(A.mX(g))
s=f+1
if(0>=h)return A.d(i,0)
r=A.oe(i[0])
for(g=t.length,q=0;q<s;++q){if(!(q<g))return A.d(t,q)
p=t[q]
if(p===0)continue
if(p>=1){f=$.cP()
if(!(p<256))return A.d(f,p)
f=f[p]}else f=A.W(A.aK(p,"n",j))
o=f-r
for(n=0;n<h;++n){m=i[n]
if(m===0)continue
f=q+n
if(!(f<g))return A.d(t,f)
l=t[f]
if(m>=1){k=$.cP()
if(!(m<256))return A.d(k,m)
k=k[m]}else k=A.W(A.aK(m,"n",j))
k=$.dG()[B.a.u(k+o,255)]
t.$flags&2&&A.A(t)
t[f]=(l^k)>>>0}}return A.f6(B.h.bh(t,s),0)}}
A.f2.prototype={
sbq(a){this.e=u.w.a(a)}}
A.cb.prototype={
bD(a,b,c){var t=this.e,s=a*this.a+b,r=c?2:1
t.$flags&2&&A.A(t)
if(!(s>=0&&s<t.length))return A.d(t,s)
t[s]=r},
az(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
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
t.$flags&2&&A.A(t)
if(!(i>=0&&i<t.length))return A.d(t,i)
t[i]=h}}},
bE(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b-1
if(!(c>=0&&c<40))return A.d(B.v,c)
t=B.v[c]
for(c=t.length,s=this.e,r=this.a,q=s.length,p=0;p<c;++p)for(o=0;o<c;++o){n=t[p]
m=t[o]
l=n*r+m
if(!(l<q))return A.d(s,l)
if(s[l]!==0)continue
for(k=-2;k<=2;++k)for(l=(n+k)*r,j=k!==-2,i=k!==2,h=k===0,g=-2;g<=2;++g){f=!0
if(j)if(i){if(g!==-2)if(g!==2)e=h&&g===0
else e=f
else e=f
f=e}e=l+(m+g)
d=f?2:1
s.$flags&2&&A.A(s)
if(!(e>=0&&e<q))return A.d(s,e)
s[e]=d}}},
bF(){var t,s,r,q,p,o,n,m
for(t=this.a,s=t-8,r=this.e,q=r.length,p=8;p<s;++p){o=p*t+6
if(!(o<q))return A.d(r,o)
if(r[o]!==0)continue
n=(p&1)===0?2:1
r.$flags&2&&A.A(r)
r[o]=n}for(t=6*t,m=8;m<s;++m){o=t+m
if(!(o<q))return A.d(r,o)
if(r[o]!==0)continue
n=(m&1)===0?2:1
r.$flags&2&&A.A(r)
r[o]=n}},
b_(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=A.nw((k.c.a<<3|a)>>>0)
for(t=k.a,s=t-15,r=k.e,q=!b,p=r.$flags|0,o=0;o<15;++o){n=q&&(B.a.a5(j,o)&1)===1
if(o<6){m=o*t+8
l=n?2:1
p&2&&A.A(r)
if(!(m<r.length))return A.d(r,m)
r[m]=l}else if(o<8){m=(o+1)*t+8
l=n?2:1
p&2&&A.A(r)
if(!(m<r.length))return A.d(r,m)
r[m]=l}else{m=(s+o)*t+8
l=n?2:1
p&2&&A.A(r)
if(!(m>=0&&m<r.length))return A.d(r,m)
r[m]=l}}for(s=8*t,o=0;o<15;++o){n=q&&(B.a.a5(j,o)&1)===1
if(o<8){m=s+(t-o-1)
l=n?2:1
p&2&&A.A(r)
if(!(m>=0&&m<r.length))return A.d(r,m)
r[m]=l}else{m=15-o-1
if(o<9){m=s+(m+1)
l=n?2:1
p&2&&A.A(r)
if(!(m<r.length))return A.d(r,m)
r[m]=l}else{m=s+m
l=n?2:1
p&2&&A.A(r)
if(!(m<r.length))return A.d(r,m)
r[m]=l}}}k.bD(t-8,8,q)},
b0(a){var t,s,r,q,p,o,n,m=A.nx(this.b)
for(t=this.a,s=this.e,r=!a,q=0;q<18;++q){p=r&&(B.a.a5(m,q)&1)===1
o=B.a.q(q,3)*t+(B.a.u(q,3)+t-8-3)
n=p?2:1
s.$flags&2&&A.A(s)
if(!(o>=0&&o<s.length))return A.d(s,o)
s[o]=n}for(q=0;q<18;++q){p=r&&(B.a.a5(m,q)&1)===1
o=(B.a.u(q,3)+t-8-3)*t+B.a.q(q,3)
n=p?2:1
s.$flags&2&&A.A(s)
if(!(o>=0&&o<s.length))return A.d(s,o)
s[o]=n}},
bz(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
u.bW.a(a)
t=this.a
s=t-1
for(r=this.e,q=a.length,p=r.length,o=r.$flags|0,n=s,m=-1,l=0;n>0;n-=2){if(n===6)--n
for(;;){if(!(0<=s&&s<t))break
for(k=s*t,j=0;j<2;++j){i=k+(n-j)
if(!(i>=0&&i<p))return A.d(r,i)
if(r[i]!==0)continue
h=l>>>3
g=l+1
f=h<q&&(B.a.aA(a[h],7-(l&7))&1)===1
e=B.K.bk(f,!1)?2:1
o&2&&A.A(r)
r[i]=e
l=g}s+=m}s-=m
m=-m}},
bn(a,b){var t,s,r,q,p,o,n,m,l,k=A.n2(a)
for(t=this.a,s=b.length,r=this.e,q=r.length,p=r.$flags|0,o=0,n=0;n<t;++n)for(m=0;m<t;++m,++o){if(!(o>=0&&o<s))return A.d(b,o)
if(b[o]===0&&k.$2(n,m)){if(!(o<q))return A.d(r,o)
l=r[o]
p&2&&A.A(r)
r[o]=l^3}}}}
A.hL.prototype={
$2(a,b){return(a+b&1)===0},
$S:2}
A.hM.prototype={
$2(a,b){return(a&1)===0},
$S:2}
A.hN.prototype={
$2(a,b){return B.a.u(b,3)===0},
$S:2}
A.hO.prototype={
$2(a,b){return B.a.u(a+b,3)===0},
$S:2}
A.hP.prototype={
$2(a,b){return(B.a.q(a,2)+B.a.q(b,3)&1)===0},
$S:2}
A.hQ.prototype={
$2(a,b){var t=a*b
return B.a.u(t,2)+B.a.u(t,3)===0},
$S:2}
A.hR.prototype={
$2(a,b){var t=a*b
return(B.a.u(t,2)+B.a.u(t,3)&1)===0},
$S:2}
A.hS.prototype={
$2(a,b){return(B.a.u(a*b,3)+B.a.u(a+b,2)&1)===0},
$S:2}
A.di.prototype={}
A.fR.prototype={
$1(a){$.P=u.P.a(J.K(a,0))
return null},
$S:49}
A.fS.prototype={
$1(a){return $.c=A.iI(J.K(a,0))},
$S:50}
A.fT.prototype={
$1(a){var t=J.J(a)
return A.ny(A.h(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:51}
A.h3.prototype={
$1(a){var t=J.J(a),s=u.j,r=u.S,q=A.c3(s.a(t.h(a,0)),!0,r)
r=A.c3(s.a(t.h(a,1)),!0,r)
return A.x(A.i(q),A.i(r))},
$S:26}
A.he.prototype={
$1(a){var t=J.J(a)
return A.Q(A.h(t.h(a,0)),A.f(t.h(a,1)))},
$S:0}
A.hp.prototype={
$1(a){return A.jL(u.P.a(J.K(a,0)),A.h($.P.h(0,"today")))},
$S:12}
A.hA.prototype={
$1(a){var t,s,r,q,p=u.g.a($.P.h(0,"holds"))
if(p==null)p=B.e
p=J.X(p,u.P)
t=J.J(a)
s=A.h(t.h(a,0))
r=A.h(t.h(a,1))
q=A.E(t.h(a,2))
return A.ji(p,A.E(t.h(a,3)),q,r,s)},
$S:8}
A.hG.prototype={
$1(a){var t,s,r,q,p,o,n=A.e([],u.d)
for(t=A.o8(u.P.a(J.K(a,0))),s=t.length,r=u.N,q=u.O,p=0;p<t.length;t.length===s||(0,A.Y)(t),++p){o=t[p].a
n.push(A.y(["day",o[0],"grams",o[2],"weighed",o[4],"fcr_x100",o[1]],r,q))}return n},
$S:27}
A.hH.prototype={
$1(a){return A.l_($.P,u.P.a(J.K(a,0)))},
$S:28}
A.hI.prototype={
$1(a){return A.lQ($.P,u.P.a(J.K(a,0)))},
$S:4}
A.hJ.prototype={
$1(a){var t=J.J(a),s=u.P,r=A.lS($.P,s.a(t.h(a,0)),s.a(t.h(a,1)))
if(r==null)t=null
else{t=A.im(r,u.N,u.z)
t.p(0,"words",A.lR(r))}return t},
$S:28}
A.fU.prototype={
$1(a){var t,s,r,q=A.e([],u.o)
for(t=u.N,s=0;s<11;++s){r=B.dA[s]
q.push(A.y(["id",r,"words",A.dU(r),"icon",A.l3(r)],t,t))}return q},
$S:13}
A.fV.prototype={
$1(a){var t=$.P,s=J.J(a),r=A.E(s.h(a,0))
return A.l2(t,A.f(s.h(a,1)),r)},
$S:4}
A.fW.prototype={
$1(a){var t,s,r,q,p=A.e([],u.ez)
for(t=u.N,s=u.K,r=0;r<4;++r){q=B.dn[r]
p.push(A.y(["id",q,"words",A.j0(q),"means",A.l1(q),"dots",A.l0(q)],t,s))}return p},
$S:60}
A.fX.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=A.e([],u.X)
for(t=u.P,s=J.J(a),r=u.N,q=u.z,p=0;p<6;++p){o=B.cy[p]
n=t.a(s.h(a,0))
m=o==="gain_x10"?A.jj(n):A.p(t.a(n.h(0,"figures")).h(0,o))
if(A.bf(m)){n=A.ar(r,q)
n.p(0,"key",o)
l=o==="no_loss_price_p"
if(l)k=$.c?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09ac\u09c7\u099a\u09b2\u09c7 \u09b2\u09cb\u0995\u09b8\u09be\u09a8, \u09e7 \u0995\u09c7\u099c\u09bf":"Below this a loss, 1 kg"
else k=A.jD(o)
n.p(0,"name",k)
n.p(0,"say",l?A.a7(m,!1):A.fh(o,m))
n.G(0,A.lK(t.a(s.h(a,0)),o))
j.push(n)}}return j},
$S:8}
A.fY.prototype={
$1(a){var t,s,r,q,p=A.mb($.P,u.P.a(J.K(a,0))),o=u.N,n=u.z,m=A.im(p,o,n),l=A.e([],u.X)
for(t=u.j.a(p.h(0,"lines")),s=A.R(t).i("ag<1,m<b,@>>"),t=new A.ag(t,s),t=new A.w(t,t.gj(0),s.i("w<k.E>")),s=s.i("k.E");t.k();){r=t.d
if(r==null)r=s.a(r)
q=A.d5(o,n)
q.G(0,r)
q.p(0,"name",A.jD(A.h(r.h(0,"key"))))
q.p(0,"say",A.fh(A.h(r.h(0,"key")),A.f(r.h(0,"value"))))
q.p(0,"say_before",r.h(0,"before")==null?null:A.fh(A.h(r.h(0,"key")),A.f(r.h(0,"before"))))
l.push(q)}m.p(0,"lines",l)
return m},
$S:4}
A.fZ.prototype={
$1(a){var t=J.J(a)
return A.lz($.P,A.h(t.h(a,0)),A.h(t.h(a,1)))},
$S:4}
A.h_.prototype={
$1(a){var t=$.P,s=J.J(a),r=A.h(s.h(a,0)),q=A.h(s.h(a,1))
return A.kZ(t,A.f(s.h(a,2)),A.p(s.h(a,3)),r,q)},
$S:4}
A.h0.prototype={
$1(a){return A.kY(A.h($.P.h(0,"today")))},
$S:8}
A.h1.prototype={
$1(a){var t,s,r,q=A.e([],u.o)
for(t=u.N,s=0;s<4;++s){r=B.w[s]
q.push(A.y(["id",r,"words",A.jf(r)],t,t))}return q},
$S:13}
A.h2.prototype={
$1(a){return B.y},
$S:93}
A.h4.prototype={
$1(a){var t,s,r,q="today",p=J.J(a),o=u.P,n=o.a(p.h(a,0)),m=A.lD(n,A.h($.P.h(0,q)),A.p(p.h(a,1)))
o=A.ii(A.lH(n,A.h($.P.h(0,q))),o)
p=A.lI(n,A.nq(n))
t=A.lC(n,A.h($.P.h(0,q)))
s=A.lG(n)
if(m==null)r=null
else{r=A.im(m,u.N,u.z)
r.p(0,"words",A.lE(m,A.h($.P.h(0,q))))}return A.y(["rate",o,"weeks",p,"cost",t,"lots",s,"cull",r,"light",A.lF(n,A.h($.P.h(0,q)))],u.N,u.O)},
$S:62}
A.h5.prototype={
$1(a){return A.ih(A.f(J.K(a,0)))},
$S:0}
A.h6.prototype={
$1(a){var t,s,r,q,p=A.e([],u.d)
for(t=u.N,s=u.O,r=0;r<4;++r){q=B.dw[r]
p.push(A.y(["id",q,"words",A.jh(q),"days",B.eb.h(0,q)],t,s))}return p},
$S:27}
A.h7.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=u.P.a(J.K(a,0)),k=A.f(l.h(0,"eggs")),j=A.p(l.h(0,"clear")),i=A.p(l.h(0,"dead"))
if(i==null)i=0
t=A.p(l.h(0,"hatched"))
s=A.Q(A.h(l.h(0,"set_on")),A.f(l.h(0,"check_day")))
l=A.Q(A.h(l.h(0,"set_on")),A.f(l.h(0,"days")))
r=j==null
q=null
if(!r)if(k>0){q=u.t
p=A.e([k-j,1000],q)
q=A.e([k],q)
q=A.x(A.i(p),A.i(q))}p=t==null
o=null
if(!p)if(k>0){o=u.t
n=A.e([t,1000],o)
o=A.e([k],o)
o=A.x(A.i(n),A.i(o))}n=null
if(p||r)p=n
else{p=k-j
if(p>0){n=u.t
m=A.e([t,1000],n)
n=A.e([p],n)
n=A.x(A.i(m),A.i(n))
p=n}else p=n}return A.y(["check_on",s,"out_on",l,"fertile_x10",q,"of_all_x10",o,"of_fertile_x10",p,"left",k-(r?0:j)-i],u.N,u.z)},
$S:4}
A.h8.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.e([],u.X)
for(t=A.iw($.P),s=t.length,r=u.N,q=u.z,p=0;p<t.length;t.length===s||(0,A.Y)(t),++p){o=t[p]
n=A.d5(r,q)
n.G(0,o)
n.G(0,A.kk(A.iv($.P,o)))
m.push(n)}return m},
$S:8}
A.h9.prototype={
$1(a){return A.o6($.P)},
$S:0}
A.ha.prototype={
$1(a){var t=J.J(a)
return A.kk(A.lJ($.P,A.h(t.h(a,0)),u.P.a(t.h(a,1))))},
$S:4}
A.hb.prototype={
$1(a){return A.js(A.h(J.K(a,0)))},
$S:0}
A.hc.prototype={
$1(a){return B.db},
$S:12}
A.hd.prototype={
$1(a){return A.io(A.h(J.K(a,0)))},
$S:0}
A.hf.prototype={
$1(a){return A.jG(A.h(J.K(a,0)))},
$S:0}
A.hg.prototype={
$1(a){return A.mf(A.h(J.K(a,0)))},
$S:0}
A.hh.prototype={
$1(a){return A.mg(A.h(J.K(a,0)))},
$S:0}
A.hi.prototype={
$1(a){var t=J.J(a),s=u.N
return A.y(["name",A.jp(A.h(t.h(a,0))),"icon",A.lT(A.h(t.h(a,0)))],s,s)},
$S:63}
A.hj.prototype={
$1(a){return A.y(["birds",B.S,"cattle",B.cz],u.N,u.df)},
$S:64}
A.hk.prototype={
$1(a){return A.q(A.r(A.f(J.K(a,0))),null)},
$S:0}
A.hl.prototype={
$1(a){return A.q(A.h(J.K(a,0)),null)},
$S:0}
A.hm.prototype={
$1(a){var t=J.J(a)
return A.aC(A.f(t.h(a,0)),A.f(t.h(a,1)),null)},
$S:0}
A.hn.prototype={
$1(a){return A.md(A.h(J.K(a,0)))},
$S:65}
A.ho.prototype={
$1(a){var t=J.J(a)
return A.a7(A.f(t.h(a,0)),A.iI(t.h(a,1)))},
$S:0}
A.hq.prototype={
$1(a){return A.aQ(A.f(J.K(a,0)))},
$S:0}
A.hr.prototype={
$1(a){return A.a4(A.h(J.K(a,0)))},
$S:0}
A.hs.prototype={
$1(a){var t,s,r=A.m_(A.C(A.h(J.K(a,0))))-1
if(!(r>=0&&r<7))return A.d(B.x,r)
t=B.x[r]
r=t.a
s=t.b
return $.c?r:s},
$S:0}
A.ht.prototype={
$1(a){return A.me(A.h(J.K(a,0)),A.h($.P.h(0,"today")))},
$S:0}
A.hu.prototype={
$1(a){var t,s,r,q=A.h(J.K(a,0)),p=A.bj(B.d.B(q,0,2)),o=B.d.ac(q,3)
if(p<4||p>=20)t="\u09b0\u09be\u09a4"
else if(p<6)t="\u09ad\u09cb\u09b0"
else{if(p<12)q="\u09b8\u0995\u09be\u09b2"
else if(p<15)q="\u09a6\u09c1\u09aa\u09c1\u09b0"
else q=p<18?"\u09ac\u09bf\u0995\u09be\u09b2":"\u09b8\u09a8\u09cd\u09a7\u09cd\u09af\u09be"
t=q}s=B.a.u(p,12)
if(s===0)s=12
q=""+s+":"
if($.c)q=t+" "+A.q(q+o,null)
else{r=p<12?"am":"pm"
r=q+o+" "+r
q=r}return q},
$S:0}
A.hv.prototype={
$1(a){var t=J.J(a)
return A.dD().b5(A.f(t.h(a,0)),A.p(t.h(a,1)))},
$S:0}
A.hw.prototype={
$1(a){var t=J.J(a)
return A.dD().b6(A.h(t.h(a,0)),A.p(t.h(a,1)))},
$S:26}
A.hx.prototype={
$1(a){return A.dD().gb7()},
$S:0}
A.hy.prototype={
$1(a){return A.jP(A.h(J.K(a,0)))},
$S:0}
A.hz.prototype={
$1(a){return A.dD().gaD()},
$S:0}
A.hB.prototype={
$1(a){return A.jO(A.h(J.K(a,0)))},
$S:0}
A.hC.prototype={
$1(a){return A.dD().ae(A.f(J.K(a,0)))},
$S:0}
A.hD.prototype={
$1(a){return A.aS(A.f(J.K(a,0)))},
$S:0}
A.hE.prototype={
$1(a){return A.bw(A.f(J.K(a,0)))},
$S:0}
A.hF.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.h(J.K(a,0)),g=new A.f5(A.e([],u.v))
g.bJ(h)
t=A.m3(B.B,g,1)
s=A.m5(new A.f2(t,B.B,t*4+17,g))
g=u.s
h=A.e([],g)
for(r=s.a,q=s.e,p=q.length,o=r-1,n=0;n<r;++n){m=A.e([],g)
for(l=n*r,k=r<=n,j=0;j<r;++j){if(k)A.W(A.a_(n,0,o,"row",null))
if(r<=j)A.W(A.a_(j,0,o,"col",null))
i=l+j
if(!(i<p))return A.d(q,i)
m.push(q[i]===2?"1":"0")}h.push(B.c.aI(m))}return h},
$S:12}
A.i7.prototype={
$2(a,b){var t
A.h(a)
A.h(b)
t=$.kK().h(0,a)
t.toString
return B.r.bO(t.$1(u.j.a(B.r.bM(b,null))),null)},
$S:66};(function aliases(){var t=J.aO.prototype
t.bj=t.l
t=A.j.prototype
t.bi=t.a7})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1,r=hunkHelpers.installStaticTearOff
t(J,"n6","lO",67)
s(A,"nj","nl",7)
s(A,"o1","mV",14)
r(A,"nB",0,function(){return{culled:B.b,dead:B.b,moved:B.b,placed:B.b,sold:B.b}},["$5$culled$dead$moved$placed$sold"],["l9"],68,0)
r(A,"nQ",0,function(){return{avgG:B.b,birds:B.b}},["$2$avgG$birds"],["lk"],69,0)
r(A,"nM",0,function(){return{feedG:B.b,weightG:B.b}},["$2$feedG$weightG"],["lh"],70,0)
r(A,"nK",0,function(){return{ageDays:B.b,feedG:B.b,placed:B.b,weightG:B.b}},["$4$ageDays$feedG$placed$weightG"],["j7"],71,0)
r(A,"nD",0,function(){return{costP:B.b,weightG:B.b}},["$2$costP$weightG"],["lb"],72,0)
r(A,"nV",0,function(){return{costP:B.b,priceP:B.b}},["$2$costP$priceP"],["ln"],73,0)
r(A,"nO",0,function(){return{avgG:B.b,birds:B.b,deathPer100k:B.b,feedG:B.b,feedPriceP:B.b,gainG:B.b,otherP:B.b,priceTodayP:B.b,priceTomorrowP:B.b}},["$9$avgG$birds$deathPer100k$feedG$feedPriceP$gainG$otherP$priceTodayP$priceTomorrowP"],["j8"],74,0)
r(A,"nP",0,function(){return{eggs:B.b,hens:B.b}},["$2$eggs$hens"],["lj"],75,0)
r(A,"nN",0,function(){return{eggs:B.b,feedG:B.b,feedPriceP:B.b,hens:B.b}},["$4$eggs$feedG$feedPriceP$hens"],["li"],76,0)
r(A,"nJ",0,function(){return{eggs:B.b,feedP:B.b,otherP:B.b,rearP:B.b}},["$4$eggs$feedP$otherP$rearP"],["ic"],77,0)
r(A,"nT",0,function(){return{costP:B.b,days:B.b,endP:B.b,months:B.b}},["$4$costP$days$endP$months"],["ja"],78,0)
r(A,"nS",0,function(){return{part:B.b,whole:B.b}},["$2$part$whole"],["ll"],79,0)
r(A,"nH",0,function(){return{apart:B.b,before:B.b,need:B.b,now:B.b}},["$4$apart$before$need$now"],["j6"],80,0)
r(A,"nL",0,function(){return{baseFatX100:B.b,baseP:B.b,fatX100:B.b,stepP:B.b}},["$4$baseFatX100$baseP$fatX100$stepP"],["lg"],81,0)
r(A,"nC",0,function(){return{cycleDays:B.b,dryDays:B.b,gestationDays:B.b,served:B.b}},["$4$cycleDays$dryDays$gestationDays$served"],["la"],82,0)
r(A,"nR",0,function(){return{day:B.b,month:B.b,year:B.b}},["$3$day$month$year"],["j9"],83,0)
r(A,"nG",0,function(){return{perDay:B.b,stock:B.b}},["$2$perDay$stock"],["le"],84,0)
r(A,"nA",0,function(){return{priceP:B.b,qty:B.b}},["$2$priceP$qty"],["l7"],85,0)
r(A,"nE",0,function(){return{cashP:B.b,creditP:B.b,days:B.b}},["$3$cashP$creditP$days"],["lc"],86,0)
r(A,"nY",0,function(){return{days:B.b,lastDose:B.b}},["$2$days$lastDose"],["id"],87,0)
r(A,"nU",0,function(){return{days:B.b,lastDose:B.b,today:B.b}},["$3$days$lastDose$today"],["lm"],88,0)
r(A,"nF",0,function(){return{birds:B.b,capacity:B.b,lengthCm:B.b,sqftX100:B.b,widthCm:B.b}},["$5$birds$capacity$lengthCm$sqftX100$widthCm"],["ld"],89,0)
r(A,"nX",0,function(){return{least:B.b,times:B.b,value:B.b,yesterday:B.b}},["$4$least$times$value$yesterday"],["lr"],90,0)
r(A,"nz",0,function(){return{on:B.b,placedOn:B.b}},["$2$on$placedOn"],["l6"],91,0)
r(A,"nI",0,function(){return{utcSeconds:B.b}},["$1$utcSeconds"],["lf"],92,0)
r(A,"nW",0,function(){return{lastServerSeconds:B.b,phoneSeconds:B.b}},["$2$lastServerSeconds$phoneSeconds"],["lq"],61,0)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.D,null)
r(A.D,[A.ik,J.d_,A.cf,J.aw,A.j,A.bK,A.L,A.k,A.fl,A.w,A.c4,A.ao,A.cj,A.c8,A.az,A.aT,A.aD,A.N,A.bt,A.bL,A.bc,A.aR,A.d1,A.aM,A.fw,A.eX,A.fL,A.O,A.eS,A.c_,A.c0,A.b0,A.bV,A.cv,A.co,A.dl,A.dB,A.fC,A.fO,A.an,A.dw,A.fM,A.cH,A.dz,A.cu,A.cN,A.cU,A.cW,A.fI,A.fP,A.T,A.ax,A.aY,A.fE,A.d9,A.cg,A.fF,A.ey,A.cZ,A.I,A.b5,A.b9,A.cl,A.f1,A.ca,A.dg,A.de,A.df,A.eG,A.f5,A.dh,A.f2,A.cb,A.di])
r(J.d_,[J.bS,J.bU,J.bX,J.br,J.bs,J.bq,J.aN])
r(J.bX,[J.aO,J.F,A.b3,A.c6])
r(J.aO,[J.da,J.bb,J.aA])
s(J.d0,A.cf)
s(J.eH,J.F)
r(J.bq,[J.bT,J.d2])
r(A.j,[A.aU,A.B,A.b2,A.z,A.ba,A.b4,A.cs,A.dr,A.dA,A.bD])
r(A.aU,[A.aX,A.cO])
s(A.cr,A.aX)
s(A.cq,A.cO)
s(A.ag,A.cq)
r(A.L,[A.bZ,A.ck,A.d3,A.dq,A.dj,A.dv,A.bY,A.cQ,A.aq,A.d8,A.cn,A.dp,A.ch,A.cV])
s(A.bx,A.k)
s(A.bo,A.bx)
r(A.B,[A.V,A.b1,A.c1,A.ab])
r(A.V,[A.ci,A.am,A.b8,A.dy])
s(A.bP,A.b2)
s(A.bQ,A.ba)
r(A.N,[A.at,A.ap,A.aH])
r(A.at,[A.G,A.cy,A.cz,A.bz,A.bA])
r(A.ap,[A.be,A.cA,A.cB,A.cC,A.bB,A.t])
r(A.aH,[A.bC,A.cD,A.cE,A.cF])
s(A.bE,A.bt)
s(A.cm,A.bE)
s(A.bM,A.cm)
s(A.a6,A.bL)
r(A.aR,[A.bN,A.cG])
s(A.bO,A.bN)
r(A.aM,[A.cT,A.cS,A.dn,A.i3,A.i5,A.eT,A.fB,A.ef,A.eg,A.eM,A.eO,A.eP,A.dT,A.dO,A.fc,A.fe,A.fa,A.fb,A.f8,A.e3,A.eb,A.ec,A.e4,A.e5,A.e6,A.e7,A.ed,A.e1,A.dJ,A.dK,A.dM,A.dL,A.dX,A.dY,A.dZ,A.e_,A.eh,A.ei,A.ek,A.el,A.eo,A.ep,A.i_,A.eE,A.ez,A.eA,A.eD,A.eC,A.fn,A.hX,A.hW,A.ex,A.ev,A.es,A.et,A.eu,A.fi,A.fk,A.fj,A.fp,A.fq,A.fs,A.ft,A.fv,A.f3,A.fR,A.fS,A.fT,A.h3,A.he,A.hp,A.hA,A.hG,A.hH,A.hI,A.hJ,A.fU,A.fV,A.fW,A.fX,A.fY,A.fZ,A.h_,A.h0,A.h1,A.h2,A.h4,A.h5,A.h6,A.h7,A.h8,A.h9,A.ha,A.hb,A.hc,A.hd,A.hf,A.hg,A.hh,A.hi,A.hj,A.hk,A.hl,A.hm,A.hn,A.ho,A.hq,A.hr,A.hs,A.ht,A.hu,A.hv,A.hw,A.hx,A.hy,A.hz,A.hB,A.hC,A.hD,A.hE,A.hF])
r(A.cT,[A.f_,A.eI,A.i4,A.eV,A.fJ,A.fA,A.hT,A.eW,A.eQ,A.eR,A.eN,A.dP,A.dQ,A.dR,A.dS,A.fg,A.fd,A.ff,A.f9,A.e9,A.ea,A.e8,A.e2,A.dN,A.dV,A.dW,A.e0,A.ej,A.eq,A.em,A.en,A.hZ,A.i0,A.eB,A.fo,A.f7,A.ew,A.er,A.fr,A.fu,A.hL,A.hM,A.hN,A.hO,A.hP,A.hQ,A.hR,A.hS,A.i7])
s(A.c9,A.ck)
r(A.dn,[A.dk,A.bm])
r(A.O,[A.aa,A.dx])
r(A.c6,[A.d6,A.aB])
s(A.cw,A.aB)
s(A.cx,A.cw)
s(A.c5,A.cx)
r(A.c5,[A.d7,A.c7])
s(A.cI,A.dv)
s(A.ct,A.cG)
s(A.d4,A.bY)
s(A.eJ,A.cU)
r(A.cW,[A.eL,A.eK,A.fy])
s(A.fH,A.fI)
r(A.aq,[A.cc,A.cY])
r(A.cS,[A.hY,A.f0])
r(A.fE,[A.f4,A.bu])
t(A.bx,A.aT)
t(A.cO,A.k)
t(A.cw,A.k)
t(A.cx,A.az)
t(A.bE,A.cN)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",kn:"double",ak:"num",b:"String",u:"bool",b5:"Null",n:"List",D:"Object",m:"Map",a9:"JSObject"},mangledNames:{},types:["b(n<@>)","u(m<b,@>)","u(a,a)","a(a,a)","m<b,@>(n<@>)","a(a,m<b,@>)","a(b)","b(as)","n<m<b,@>>(n<@>)","a?(m<b,@>)","a(m<b,@>,m<b,@>)","a(+amountP,birds,weightG(a,a,a))","n<b>(n<@>)","n<m<b,b>>(n<@>)","@(@)","~(D?,D?)","~(bv,@)","a(b?)","~(b,a)","u(I<@,@>)","a(I<@,@>,I<@,@>)","u(b)","b?(b)","a(m<b,@>)","u(a)","u(m<@,@>)","a(n<@>)","n<m<b,D?>>(n<@>)","m<b,@>?(n<@>)","a(m<@,@>,m<@,@>)","a?(a,b{times:a})","~(b,@)","a(a)","a(a,b)","+day,fcrX100,grams,noLossP,weighed(a,a?,a,a?,u)()","+value,what(b,b)(b,b,b)","b(b,b?)","a(+day,key,time,title(b,b,b,b),+day,key,time,title(b,b,b,b))","u(+day,key,time,title(b,b,b,b))","b?(b,D?)","b(j<b?>)","a(a,@)","a?(n<m<b,@>>,a?(m<b,@>))","~(b,b{about:b?,more:m<b,@>,n:a?,time:b?})","u(+day,min(a,a?))","+day,min(a,a?)(+day,min(a,a?),+day,min(a,a?))","b(m<b,@>)","n<a?>()","a(I<b,a>,I<b,a>)","b5(n<@>)","u(n<@>)","D?(n<@>)","a?(m<b,@>,b)","a(j<m<b,@>>,b)","I<b,a>(I<b,a>,I<b,a>)","m<b,@>(m<b,@>)","a?(j<a>)","aL(aL,a)","@(@,b)","@(b)","n<m<b,D>>(n<@>)","a({lastServerSeconds!a,phoneSeconds!a})","m<b,D?>(n<@>)","m<b,b>(n<@>)","m<b,n<b>>(n<@>)","a?(n<@>)","b(b,b)","a(@,@)","a({culled!a,dead!a,moved!a,placed!a,sold!a})","a({avgG!a,birds!a})","a?({feedG!a,weightG!a})","a?({ageDays!a,feedG!a,placed!a,weightG!a})","a?({costP!a,weightG!a})","b({costP!a,priceP!a})","+advice,gainP(b,a)({avgG!a,birds!a,deathPer100k!a,feedG!a,feedPriceP!a,gainG!a,otherP!a,priceTodayP!a,priceTomorrowP!a})","a?({eggs!a,hens!a})","a?({eggs!a,feedG!a,feedPriceP!a,hens!a})","a?({eggs!a,feedP!a,otherP!a,rearP!a})","a({costP!a,days!a,endP!a,months!a})","a?({part!a,whole!a})","a?({apart!a,before!a,need!a,now!a})","a({baseFatX100!a,baseP!a,fatX100!a,stepP!a})","+calving,dryOff,returnCheck(b,b,b)({cycleDays!a,dryDays!a,gestationDays!a,served!b})","b({day!a,month!a,year!a})","a?({perDay!a,stock!a})","a({priceP!a,qty!a})","+extraP,percentX10,yearPercent(a,a?,a?)({cashP!a,creditP!a,days!a})","+freeFrom,heldThrough,known(b?,b?,u)({days!a?,lastDose!b})","u({days!a?,lastDose!b,today!b})","u({birds!a,capacity!a?,lengthCm!a?,sqftX100!a?,widthCm!a?})","u({least!a,times!a,value!a,yesterday!a?})","a({on!b,placedOn!b})","b({utcSeconds!a})","m<b,a>(n<@>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.G&&a.b(c.a)&&b.b(c.b),"2;advice,gainP":(a,b)=>c=>c instanceof A.cy&&a.b(c.a)&&b.b(c.b),"2;day,grams":(a,b)=>c=>c instanceof A.cz&&a.b(c.a)&&b.b(c.b),"2;day,min":(a,b)=>c=>c instanceof A.bz&&a.b(c.a)&&b.b(c.b),"2;value,what":(a,b)=>c=>c instanceof A.bA&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.be&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;amountP,birds,weightG":(a,b,c)=>d=>d instanceof A.cA&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;calving,dryOff,returnCheck":(a,b,c)=>d=>d instanceof A.cB&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;extraP,percentX10,yearPercent":(a,b,c)=>d=>d instanceof A.cC&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;freeFrom,heldThrough,known":(a,b,c)=>d=>d instanceof A.bB&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,title,under":(a,b,c)=>d=>d instanceof A.t&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;average,changeX10,estimated,signal":a=>b=>b instanceof A.bC&&A.i9(a,b.a),"4;day,key,time,title":a=>b=>b instanceof A.cD&&A.i9(a,b.a),"5;day,fcrX100,grams,noLossP,weighed":a=>b=>b instanceof A.cE&&A.i9(a,b.a),"7;birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG":a=>b=>b instanceof A.cF&&A.i9(a,b.a)}}
A.mG(v.typeUniverse,JSON.parse('{"aA":"aO","da":"aO","bb":"aO","oy":"b3","bS":{"u":[],"a0":[]},"bU":{"a0":[]},"bX":{"a9":[]},"aO":{"a9":[]},"F":{"n":["1"],"B":["1"],"a9":[],"j":["1"]},"d0":{"cf":[]},"eH":{"F":["1"],"n":["1"],"B":["1"],"a9":[],"j":["1"]},"aw":{"M":["1"]},"bq":{"ak":[],"a2":["ak"]},"bT":{"a":[],"ak":[],"a2":["ak"],"a0":[]},"d2":{"ak":[],"a2":["ak"],"a0":[]},"aN":{"b":[],"a2":["b"],"eZ":[],"a0":[]},"aU":{"j":["2"]},"bK":{"M":["2"]},"aX":{"aU":["1","2"],"j":["2"],"j.E":"2"},"cr":{"aX":["1","2"],"aU":["1","2"],"B":["2"],"j":["2"],"j.E":"2"},"cq":{"k":["2"],"n":["2"],"aU":["1","2"],"B":["2"],"j":["2"]},"ag":{"cq":["1","2"],"k":["2"],"n":["2"],"aU":["1","2"],"B":["2"],"j":["2"],"k.E":"2","j.E":"2"},"bZ":{"L":[]},"bo":{"k":["a"],"aT":["a"],"n":["a"],"B":["a"],"j":["a"],"k.E":"a","aT.E":"a"},"B":{"j":["1"]},"V":{"B":["1"],"j":["1"]},"ci":{"V":["1"],"B":["1"],"j":["1"],"V.E":"1","j.E":"1"},"w":{"M":["1"]},"b2":{"j":["2"],"j.E":"2"},"bP":{"b2":["1","2"],"B":["2"],"j":["2"],"j.E":"2"},"c4":{"M":["2"]},"am":{"V":["2"],"B":["2"],"j":["2"],"V.E":"2","j.E":"2"},"z":{"j":["1"],"j.E":"1"},"ao":{"M":["1"]},"ba":{"j":["1"],"j.E":"1"},"bQ":{"ba":["1"],"B":["1"],"j":["1"],"j.E":"1"},"cj":{"M":["1"]},"b4":{"j":["1"],"j.E":"1"},"c8":{"M":["1"]},"bx":{"k":["1"],"aT":["1"],"n":["1"],"B":["1"],"j":["1"]},"b8":{"V":["1"],"B":["1"],"j":["1"],"V.E":"1","j.E":"1"},"aD":{"bv":[]},"G":{"at":[],"N":[]},"cy":{"at":[],"N":[]},"cz":{"at":[],"N":[]},"bz":{"at":[],"N":[]},"bA":{"at":[],"N":[]},"be":{"ap":[],"N":[]},"cA":{"ap":[],"N":[]},"cB":{"ap":[],"N":[]},"cC":{"ap":[],"N":[]},"bB":{"ap":[],"N":[]},"t":{"ap":[],"N":[]},"bC":{"aH":[],"N":[]},"cD":{"aH":[],"N":[]},"cE":{"aH":[],"N":[]},"cF":{"aH":[],"N":[]},"bM":{"cm":["1","2"],"bE":["1","2"],"bt":["1","2"],"cN":["1","2"],"m":["1","2"]},"bL":{"m":["1","2"]},"a6":{"bL":["1","2"],"m":["1","2"]},"cs":{"j":["1"],"j.E":"1"},"bc":{"M":["1"]},"bN":{"aR":["1"],"B":["1"],"j":["1"]},"bO":{"bN":["1"],"aR":["1"],"B":["1"],"j":["1"]},"d1":{"jk":[]},"c9":{"L":[]},"d3":{"L":[]},"dq":{"L":[]},"aM":{"b_":[]},"cS":{"b_":[]},"cT":{"b_":[]},"dn":{"b_":[]},"dk":{"b_":[]},"bm":{"b_":[]},"dj":{"L":[]},"aa":{"O":["1","2"],"jq":["1","2"],"m":["1","2"],"O.K":"1","O.V":"2"},"b1":{"B":["1"],"j":["1"],"j.E":"1"},"c_":{"M":["1"]},"c1":{"B":["1"],"j":["1"],"j.E":"1"},"c0":{"M":["1"]},"ab":{"B":["I<1,2>"],"j":["I<1,2>"],"j.E":"I<1,2>"},"b0":{"M":["I<1,2>"]},"at":{"N":[]},"ap":{"N":[]},"aH":{"N":[]},"bV":{"m8":[],"eZ":[]},"cv":{"ce":[],"as":[]},"dr":{"j":["ce"],"j.E":"ce"},"co":{"M":["ce"]},"dl":{"as":[]},"dA":{"j":["as"],"j.E":"as"},"dB":{"M":["as"]},"b3":{"a9":[],"a0":[]},"c6":{"a9":[]},"d6":{"a9":[],"a0":[]},"aB":{"bW":["1"],"a9":[]},"c5":{"k":["a"],"aB":["a"],"n":["a"],"bW":["a"],"B":["a"],"a9":[],"j":["a"],"az":["a"]},"d7":{"ix":[],"k":["a"],"aB":["a"],"n":["a"],"bW":["a"],"B":["a"],"a9":[],"j":["a"],"az":["a"],"a0":[],"k.E":"a","az.E":"a"},"c7":{"iy":[],"k":["a"],"aB":["a"],"n":["a"],"bW":["a"],"B":["a"],"a9":[],"j":["a"],"az":["a"],"a0":[],"k.E":"a","az.E":"a"},"dv":{"L":[]},"cI":{"L":[]},"cH":{"M":["1"]},"bD":{"j":["1"],"j.E":"1"},"ct":{"aR":["1"],"B":["1"],"j":["1"]},"cu":{"M":["1"]},"k":{"n":["1"],"B":["1"],"j":["1"]},"O":{"m":["1","2"]},"bt":{"m":["1","2"]},"cm":{"bE":["1","2"],"bt":["1","2"],"cN":["1","2"],"m":["1","2"]},"aR":{"B":["1"],"j":["1"]},"cG":{"aR":["1"],"B":["1"],"j":["1"]},"dx":{"O":["b","@"],"m":["b","@"],"O.K":"b","O.V":"@"},"dy":{"V":["b"],"B":["b"],"j":["b"],"V.E":"b","j.E":"b"},"bY":{"L":[]},"d4":{"L":[]},"aL":{"a2":["aL"]},"ax":{"a2":["ax"]},"aY":{"a2":["aY"]},"a":{"ak":[],"a2":["ak"]},"n":{"B":["1"],"j":["1"]},"ak":{"a2":["ak"]},"ce":{"as":[]},"b":{"a2":["b"],"eZ":[]},"T":{"aL":[],"a2":["aL"]},"cQ":{"L":[]},"ck":{"L":[]},"aq":{"L":[]},"cc":{"L":[]},"cY":{"L":[]},"d8":{"L":[]},"cn":{"L":[]},"dp":{"L":[]},"ch":{"L":[]},"cV":{"L":[]},"d9":{"L":[]},"cg":{"L":[]},"cZ":{"L":[]},"b9":{"mh":[]},"ca":{"b6":[]},"dg":{"b6":[]},"de":{"b6":[]},"df":{"b6":[]},"iy":{"n":["a"],"B":["a"],"j":["a"]},"ix":{"n":["a"],"B":["a"],"j":["a"]}}'))
A.mF(v.typeUniverse,JSON.parse('{"bx":1,"cO":2,"aB":1,"cG":1,"cU":2,"cW":2}'))
var u=(function rtii(){var t=A.au
return{_:t("aL"),x:t("bo"),e8:t("a2<@>"),gF:t("bM<bv,@>"),u:t("a6<b,a>"),dy:t("ax"),fu:t("aY"),Q:t("B<@>"),C:t("L"),Z:t("b_"),B:t("jk"),eo:t("j<m<b,@>>"),R:t("j<@>"),c:t("j<a>"),eO:t("j<b?>"),p:t("F<n<a>>"),ez:t("F<m<b,D>>"),o:t("F<m<b,b>>"),X:t("F<m<b,@>>"),d:t("F<m<b,D?>>"),G:t("F<D>"),v:t("F<b6>"),fh:t("F<di>"),L:t("F<+(b,b)>"),E:t("F<+value,what(b,b)>"),dA:t("F<+day,grams(a,a)>"),b1:t("F<+day,min(a,a?)>"),ae:t("F<+amountP,birds,weightG(a,a,a)>"),gd:t("F<+day,key,time,title(b,b,b,b)>"),e:t("F<+day,fcrX100,grams,noLossP,weighed(a,a?,a,a?,u)>"),s:t("F<b>"),b:t("F<@>"),t:t("F<a>"),m:t("F<b?>"),T:t("bU"),q:t("a9"),k:t("aA"),aU:t("bW<@>"),cV:t("aa<b,@>"),aa:t("aa<bv,@>"),D:t("n<m<b,@>>"),ab:t("n<+day,min(a,a?)>"),df:t("n<b>"),j:t("n<@>"),bW:t("n<a>"),l:t("I<b,a>"),Y:t("I<@,@>"),P:t("m<b,@>"),f:t("m<@,@>"),hc:t("b4<b>"),gU:t("b4<a>"),a:t("b5"),K:t("D"),gT:t("oC"),bQ:t("+()"),eq:t("+advice,gainP(b,a)"),n:t("+day,min(a,a?)"),a5:t("+calving,dryOff,returnCheck(b,b,b)"),J:t("+amountP,birds,weightG(a,a,a)"),dX:t("+extraP,percentX10,yearPercent(a,a?,a?)"),fc:t("+freeFrom,heldThrough,known(b?,b?,u)"),U:t("+day,key,time,title(b,b,b,b)"),F:t("ce"),bJ:t("b8<b>"),N:t("b"),M:t("b(as)"),h:t("bv"),dm:t("a0"),ak:t("bb"),r:t("z<m<b,@>>"),cl:t("T"),y:t("u"),h1:t("u(m<b,@>)"),i:t("kn"),z:t("@"),S:t("a"),eH:t("jg<b5>?"),an:t("a9?"),g:t("n<@>?"),w:t("n<a>?"),c9:t("m<b,@>?"),V:t("m<@,@>?"),O:t("D?"),dk:t("b?"),A:t("b(as)?"),W:t("dz?"),fQ:t("u?"),cD:t("kn?"),I:t("a?"),b5:t("a?(m<b,@>)"),cg:t("ak?"),H:t("ak"),cA:t("~(b,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.J=J.d_.prototype
B.c=J.F.prototype
B.K=J.bS.prototype
B.a=J.bT.prototype
B.L=J.bq.prototype
B.d=J.aN.prototype
B.M=J.aA.prototype
B.N=J.bX.prototype
B.h=A.c7.prototype
B.A=J.da.prototype
B.o=J.bb.prototype
B.m=new A.cZ()
B.p=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.C=function() {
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
B.H=function(getTagFallback) {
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
B.D=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.G=function(hooks) {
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
B.F=function(hooks) {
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
B.E=function(hooks) {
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

B.r=new A.eJ()
B.I=new A.d9()
B.j=new A.fl()
B.t=new A.fy()
B.b=new A.fL()
B.O=new A.eK(null)
B.P=new A.eL(null)
B.S=t(["broiler","sonali","layer","cock","duck","quail","turkey","pigeon"],u.s)
B.en=new A.G("am","06:00")
B.eK=new A.G("pm","16:00")
B.aM=t([B.en,B.eK],u.L)
B.aN=t([50,26],u.t)
B.bo=t([70,20],u.t)
B.ap=t([30,21],u.t)
B.bE=t([84,40],u.t)
B.V=t([16,40],u.t)
B.bp=t([70,46],u.t)
B.ar=t([31,47],u.t)
B.aQ=t([50,70],u.t)
B.b3=t([68,66],u.t)
B.aq=t([30,68],u.t)
B.bF=t([84,62],u.t)
B.U=t([15,62],u.t)
B.aY=t([62,86],u.t)
B.ay=t([38,87],u.t)
B.bP=t([B.aN,B.bo,B.ap,B.bE,B.V,B.bp,B.ar,B.aQ,B.b3,B.aq,B.bF,B.U,B.aY,B.ay],u.p)
B.eH=new A.G("profit_each_p",!1)
B.eD=new A.G("fcr_x100",!0)
B.eB=new A.G("death_x10",!0)
B.eC=new A.G("epef",!1)
B.ez=new A.G("cost_per_kg_p",!0)
B.ey=new A.G("age_days",null)
B.bT=t([B.eH,B.eD,B.eB,B.eC,B.ez,B.ey],A.au("F<+(b,u?)>"))
B.eJ=new A.G("\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","January")
B.es=new A.G("\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","February")
B.et=new A.G("\u09ae\u09be\u09b0\u09cd\u099a","March")
B.eF=new A.G("\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","April")
B.el=new A.G("\u09ae\u09c7","May")
B.ew=new A.G("\u099c\u09c1\u09a8","June")
B.er=new A.G("\u099c\u09c1\u09b2\u09be\u0987","July")
B.eI=new A.G("\u0986\u0997\u09b8\u09cd\u099f","August")
B.eG=new A.G("\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","September")
B.eE=new A.G("\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","October")
B.eu=new A.G("\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","November")
B.ev=new A.G("\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0","December")
B.u=t([B.eJ,B.es,B.et,B.eF,B.el,B.ew,B.er,B.eI,B.eG,B.eE,B.eu,B.ev],u.L)
B.aR=t([50,8],u.t)
B.b1=t([68,12],u.t)
B.bC=t([83,23],u.t)
B.bL=t([92,39],u.t)
B.bN=t([93,57],u.t)
B.bG=t([85,75],u.t)
B.bq=t([70,88],u.t)
B.aT=t([51,93],u.t)
B.au=t([32,89],u.t)
B.W=t([16,77],u.t)
B.bz=t([7,59],u.t)
B.bJ=t([8,40],u.t)
B.Y=t([17,23],u.t)
B.as=t([32,12],u.t)
B.ck=t([B.aR,B.b1,B.bC,B.bL,B.bN,B.bG,B.bq,B.aT,B.au,B.W,B.bz,B.bJ,B.Y,B.as],u.p)
B.dm=t([],u.t)
B.b5=t([6,18],u.t)
B.b6=t([6,22],u.t)
B.b9=t([6,26],u.t)
B.bf=t([6,30],u.t)
B.bl=t([6,34],u.t)
B.b7=t([6,22,38],u.t)
B.b8=t([6,24,42],u.t)
B.ba=t([6,26,46],u.t)
B.be=t([6,28,50],u.t)
B.bg=t([6,30,54],u.t)
B.bk=t([6,32,58],u.t)
B.bm=t([6,34,62],u.t)
B.bb=t([6,26,46,66],u.t)
B.bc=t([6,26,48,70],u.t)
B.bd=t([6,26,50,74],u.t)
B.bh=t([6,30,54,78],u.t)
B.bi=t([6,30,56,82],u.t)
B.bj=t([6,30,58,86],u.t)
B.bn=t([6,34,62,90],u.t)
B.aW=t([6,28,50,72,94],u.t)
B.cS=t([6,26,50,74,98],u.t)
B.dB=t([6,30,54,78,102],u.t)
B.ct=t([6,28,54,80,106],u.t)
B.d4=t([6,32,58,84,110],u.t)
B.cc=t([6,30,58,86,114],u.t)
B.c0=t([6,34,62,90,118],u.t)
B.e8=t([6,26,50,74,98,122],u.t)
B.dk=t([6,30,54,78,102,126],u.t)
B.dR=t([6,26,52,78,104,130],u.t)
B.cX=t([6,30,56,82,108,134],u.t)
B.e0=t([6,34,60,86,112,138],u.t)
B.bO=t([6,30,58,86,114,142],u.t)
B.dO=t([6,34,62,90,118,146],u.t)
B.cV=t([6,30,54,78,102,126,150],u.t)
B.da=t([6,24,50,76,102,128,154],u.t)
B.cC=t([6,28,54,80,106,132,158],u.t)
B.d_=t([6,32,58,84,110,136,162],u.t)
B.Q=t([6,26,54,82,110,138,166],u.t)
B.cd=t([6,30,58,86,114,142,170],u.t)
B.v=t([B.dm,B.b5,B.b6,B.b9,B.bf,B.bl,B.b7,B.b8,B.ba,B.be,B.bg,B.bk,B.bm,B.bb,B.bc,B.bd,B.bh,B.bi,B.bj,B.bn,B.aW,B.cS,B.dB,B.ct,B.d4,B.cc,B.c0,B.e8,B.dk,B.dR,B.cX,B.e0,B.bO,B.dO,B.cV,B.da,B.cC,B.d_,B.Q,B.cd],u.p)
B.bD=t([84,34],u.t)
B.bK=t([90,45],u.t)
B.bM=t([92,57],u.t)
B.bH=t([86,68],u.t)
B.bv=t([77,77],u.t)
B.bA=t([80,45],u.t)
B.bB=t([82,56],u.t)
B.bu=t([76,66],u.t)
B.bt=t([72,36],u.t)
B.br=t([71,55],u.t)
B.b4=t([68,80],u.t)
B.b0=t([66,69],u.t)
B.bw=t([78,26],u.t)
B.b2=t([68,46],u.t)
B.cv=t([B.bD,B.bK,B.bM,B.bH,B.bv,B.bA,B.bB,B.bu,B.bt,B.br,B.b4,B.b0,B.bw,B.b2],u.p)
B.cy=t(["fcr_x100","epef","death_x10","gain_x10","cost_per_kg_p","no_loss_price_p"],u.s)
B.cz=t(["dairy","fattening","buffalo","goat","sheep"],u.s)
B.a5=t([1,26,19],u.t)
B.a4=t([1,26,16],u.t)
B.a3=t([1,26,13],u.t)
B.a6=t([1,26,9],u.t)
B.aa=t([1,44,34],u.t)
B.a9=t([1,44,28],u.t)
B.a8=t([1,44,22],u.t)
B.a7=t([1,44,16],u.t)
B.ac=t([1,70,55],u.t)
B.ab=t([1,70,44],u.t)
B.aj=t([2,35,17],u.t)
B.ai=t([2,35,13],u.t)
B.a1=t([1,100,80],u.t)
B.al=t([2,50,32],u.t)
B.ak=t([2,50,24],u.t)
B.aH=t([4,25,9],u.t)
B.a2=t([1,134,108],u.t)
B.am=t([2,67,43],u.t)
B.cf=t([2,33,15,2,34,16],u.t)
B.c7=t([2,33,11,2,34,12],u.t)
B.an=t([2,86,68],u.t)
B.aK=t([4,43,27],u.t)
B.aJ=t([4,43,19],u.t)
B.aI=t([4,43,15],u.t)
B.ao=t([2,98,78],u.t)
B.aL=t([4,49,31],u.t)
B.cT=t([2,32,14,4,33,15],u.t)
B.cD=t([4,39,13,1,40,14],u.t)
B.ag=t([2,121,97],u.t)
B.d0=t([2,60,38,2,61,39],u.t)
B.dC=t([4,40,18,2,41,19],u.t)
B.dN=t([4,40,14,2,41,15],u.t)
B.ah=t([2,146,116],u.t)
B.af=t([3,58,36,2,59,37],u.t)
B.cK=t([4,36,16,4,37,17],u.t)
B.dI=t([4,36,12,4,37,13],u.t)
B.d6=t([2,86,68,2,87,69],u.t)
B.c3=t([4,69,43,1,70,44],u.t)
B.e2=t([6,43,19,2,44,20],u.t)
B.d5=t([6,43,15,2,44,16],u.t)
B.aF=t([4,101,81],u.t)
B.d9=t([1,80,50,4,81,51],u.t)
B.cm=t([4,50,22,4,51,23],u.t)
B.dg=t([3,36,12,8,37,13],u.t)
B.dD=t([2,116,92,2,117,93],u.t)
B.bV=t([6,58,36,2,59,37],u.t)
B.cx=t([4,46,20,6,47,21],u.t)
B.bX=t([7,42,14,4,43,15],u.t)
B.aG=t([4,133,107],u.t)
B.dT=t([8,59,37,1,60,38],u.t)
B.dY=t([8,44,20,4,45,21],u.t)
B.e5=t([12,33,11,4,34,12],u.t)
B.cG=t([3,145,115,1,146,116],u.t)
B.by=t([4,64,40,5,65,41],u.t)
B.dr=t([11,36,16,5,37,17],u.t)
B.cE=t([11,36,12,5,37,13],u.t)
B.cQ=t([5,109,87,1,110,88],u.t)
B.d1=t([5,65,41,5,66,42],u.t)
B.cl=t([5,54,24,7,55,25],u.t)
B.co=t([11,36,12,7,37,13],u.t)
B.c9=t([5,122,98,1,123,99],u.t)
B.du=t([7,73,45,3,74,46],u.t)
B.cF=t([15,43,19,2,44,20],u.t)
B.cp=t([3,45,15,13,46,16],u.t)
B.cO=t([1,135,107,5,136,108],u.t)
B.R=t([10,74,46,1,75,47],u.t)
B.dd=t([1,50,22,15,51,23],u.t)
B.c2=t([2,42,14,17,43,15],u.t)
B.cZ=t([5,150,120,1,151,121],u.t)
B.cw=t([9,69,43,4,70,44],u.t)
B.cL=t([17,50,22,1,51,23],u.t)
B.dy=t([2,42,14,19,43,15],u.t)
B.cn=t([3,141,113,4,142,114],u.t)
B.e1=t([3,70,44,11,71,45],u.t)
B.bU=t([17,47,21,4,48,22],u.t)
B.az=t([9,39,13,16,40,14],u.t)
B.c1=t([3,135,107,5,136,108],u.t)
B.ca=t([3,67,41,13,68,42],u.t)
B.dP=t([15,54,24,5,55,25],u.t)
B.dZ=t([15,43,15,10,44,16],u.t)
B.ad=t([4,144,116,4,145,117],u.t)
B.Z=t([17,68,42],u.t)
B.bQ=t([17,50,22,6,51,23],u.t)
B.cI=t([19,46,16,6,47,17],u.t)
B.cB=t([2,139,111,7,140,112],u.t)
B.a_=t([17,74,46],u.t)
B.bR=t([7,54,24,16,55,25],u.t)
B.av=t([34,37,13],u.t)
B.d7=t([4,151,121,5,152,122],u.t)
B.df=t([4,75,47,14,76,48],u.t)
B.cu=t([11,54,24,14,55,25],u.t)
B.T=t([16,45,15,14,46,16],u.t)
B.dV=t([6,147,117,4,148,118],u.t)
B.cj=t([6,73,45,14,74,46],u.t)
B.ae=t([11,54,24,16,55,25],u.t)
B.cP=t([30,46,16,2,47,17],u.t)
B.c8=t([8,132,106,4,133,107],u.t)
B.aD=t([8,75,47,13,76,48],u.t)
B.dJ=t([7,54,24,22,55,25],u.t)
B.bS=t([22,45,15,13,46,16],u.t)
B.dW=t([10,142,114,2,143,115],u.t)
B.cM=t([19,74,46,4,75,47],u.t)
B.c_=t([28,50,22,6,51,23],u.t)
B.cY=t([33,46,16,4,47,17],u.t)
B.bY=t([8,152,122,4,153,123],u.t)
B.d3=t([22,73,45,3,74,46],u.t)
B.dG=t([8,53,23,26,54,24],u.t)
B.ch=t([12,45,15,28,46,16],u.t)
B.bW=t([3,147,117,10,148,118],u.t)
B.dL=t([3,73,45,23,74,46],u.t)
B.cJ=t([4,54,24,31,55,25],u.t)
B.dx=t([11,45,15,31,46,16],u.t)
B.cW=t([7,146,116,7,147,117],u.t)
B.e6=t([21,73,45,7,74,46],u.t)
B.cN=t([1,53,23,37,54,24],u.t)
B.cH=t([19,45,15,26,46,16],u.t)
B.e3=t([5,145,115,10,146,116],u.t)
B.cr=t([19,75,47,10,76,48],u.t)
B.dK=t([15,54,24,25,55,25],u.t)
B.dH=t([23,45,15,25,46,16],u.t)
B.e4=t([13,145,115,3,146,116],u.t)
B.ds=t([2,74,46,29,75,47],u.t)
B.bx=t([42,54,24,1,55,25],u.t)
B.c5=t([23,45,15,28,46,16],u.t)
B.X=t([17,145,115],u.t)
B.dz=t([10,74,46,23,75,47],u.t)
B.aE=t([10,54,24,35,55,25],u.t)
B.de=t([19,45,15,35,46,16],u.t)
B.cR=t([17,145,115,1,146,116],u.t)
B.e9=t([14,74,46,21,75,47],u.t)
B.cb=t([29,54,24,19,55,25],u.t)
B.dt=t([11,45,15,46,46,16],u.t)
B.c4=t([13,145,115,6,146,116],u.t)
B.dv=t([14,74,46,23,75,47],u.t)
B.di=t([44,54,24,7,55,25],u.t)
B.dq=t([59,46,16,1,47,17],u.t)
B.dh=t([12,151,121,7,152,122],u.t)
B.ce=t([12,75,47,26,76,48],u.t)
B.bI=t([39,54,24,14,55,25],u.t)
B.dj=t([22,45,15,41,46,16],u.t)
B.cq=t([6,151,121,14,152,122],u.t)
B.a0=t([6,75,47,34,76,48],u.t)
B.dp=t([46,54,24,10,55,25],u.t)
B.ci=t([2,45,15,64,46,16],u.t)
B.dX=t([17,152,122,4,153,123],u.t)
B.bs=t([29,74,46,14,75,47],u.t)
B.dc=t([49,54,24,10,55,25],u.t)
B.dQ=t([24,45,15,46,46,16],u.t)
B.cU=t([4,152,122,18,153,123],u.t)
B.d2=t([13,74,46,32,75,47],u.t)
B.cg=t([48,54,24,14,55,25],u.t)
B.e7=t([42,45,15,32,46,16],u.t)
B.e_=t([20,147,117,4,148,118],u.t)
B.dS=t([40,75,47,7,76,48],u.t)
B.dU=t([43,54,24,22,55,25],u.t)
B.d8=t([10,45,15,67,46,16],u.t)
B.bZ=t([19,148,118,6,149,119],u.t)
B.cA=t([18,75,47,31,76,48],u.t)
B.c6=t([34,54,24,34,55,25],u.t)
B.cs=t([20,45,15,61,46,16],u.t)
B.i=t([B.a5,B.a4,B.a3,B.a6,B.aa,B.a9,B.a8,B.a7,B.ac,B.ab,B.aj,B.ai,B.a1,B.al,B.ak,B.aH,B.a2,B.am,B.cf,B.c7,B.an,B.aK,B.aJ,B.aI,B.ao,B.aL,B.cT,B.cD,B.ag,B.d0,B.dC,B.dN,B.ah,B.af,B.cK,B.dI,B.d6,B.c3,B.e2,B.d5,B.aF,B.d9,B.cm,B.dg,B.dD,B.bV,B.cx,B.bX,B.aG,B.dT,B.dY,B.e5,B.cG,B.by,B.dr,B.cE,B.cQ,B.d1,B.cl,B.co,B.c9,B.du,B.cF,B.cp,B.cO,B.R,B.dd,B.c2,B.cZ,B.cw,B.cL,B.dy,B.cn,B.e1,B.bU,B.az,B.c1,B.ca,B.dP,B.dZ,B.ad,B.Z,B.bQ,B.cI,B.cB,B.a_,B.bR,B.av,B.d7,B.df,B.cu,B.T,B.dV,B.cj,B.ae,B.cP,B.c8,B.aD,B.dJ,B.bS,B.dW,B.cM,B.c_,B.cY,B.bY,B.d3,B.dG,B.ch,B.bW,B.dL,B.cJ,B.dx,B.cW,B.e6,B.cN,B.cH,B.e3,B.cr,B.dK,B.dH,B.e4,B.ds,B.bx,B.c5,B.X,B.dz,B.aE,B.de,B.cR,B.e9,B.cb,B.dt,B.c4,B.dv,B.di,B.dq,B.dh,B.ce,B.bI,B.dj,B.cq,B.a0,B.dp,B.ci,B.dX,B.bs,B.dc,B.dQ,B.cU,B.d2,B.cg,B.e7,B.e_,B.dS,B.dU,B.d8,B.bZ,B.cA,B.c6,B.cs],u.p)
B.db=t(["medicine","litter","labour","transport","power","rent","repair","fuel","vet","other"],u.s)
B.e=t([],u.b)
B.dl=t([],u.e)
B.dn=t(["even","huddled","far","side"],u.s)
B.w=t(["good","cracked","small","dirty"],u.s)
B.dw=t(["hen","duck","quail","other"],u.s)
B.em=new A.G("\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","Monday")
B.eA=new A.G("\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","Tuesday")
B.eo=new A.G("\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","Wednesday")
B.ek=new A.G("\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","Thursday")
B.eq=new A.G("\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","Friday")
B.ep=new A.G("\u09b6\u09a8\u09bf\u09ac\u09be\u09b0","Saturday")
B.ex=new A.G("\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","Sunday")
B.x=t([B.em,B.eA,B.eo,B.ek,B.eq,B.ep,B.ex],u.L)
B.dA=t(["unknown","sudden","heat","crushed","weak","legs","belly","droppings","breathing","injury","predator"],u.s)
B.l=t(["loss","even","profit"],u.s)
B.dE=t(["meat","milk","egg"],u.s)
B.aP=t([50,50],u.t)
B.aB=t([42,46],u.t)
B.aU=t([57,44],u.t)
B.aC=t([46,57],u.t)
B.aV=t([57,56],u.t)
B.aw=t([36,53],u.t)
B.aO=t([50,39],u.t)
B.b_=t([64,51],u.t)
B.aS=t([51,65],u.t)
B.aA=t([41,63],u.t)
B.aX=t([61,64],u.t)
B.ax=t([38,40],u.t)
B.aZ=t([63,39],u.t)
B.at=t([32,60],u.t)
B.dF=t([B.aP,B.aB,B.aU,B.aC,B.aV,B.aw,B.aO,B.b_,B.aS,B.aA,B.aX,B.ax,B.aZ,B.at],u.p)
B.eN=new A.be("ramadan",9,1)
B.eM=new A.be("fitr",10,1)
B.eL=new A.be("adha",12,10)
B.dM=t([B.eN,B.eM,B.eL],A.au("F<+(b,a,a)>"))
B.ed={piece:0,hali:1,dozen:2,tray:3}
B.y=new A.a6(B.ed,[1,4,12,30],u.u)
B.ef={meat:0,milk:1,egg:2}
B.ea=new A.a6(B.ef,["\u09ae\u09be\u0982\u09b8","\u09a6\u09c1\u09a7","\u09a1\u09bf\u09ae"],A.au("a6<b,b>"))
B.n={}
B.k=new A.a6(B.n,[],A.au("a6<b,@>"))
B.z=new A.a6(B.n,[],A.au("a6<bv,@>"))
B.f=new A.a6(B.n,[],A.au("a6<@,@>"))
B.ec={hen:0,duck:1,quail:2,other:3}
B.eb=new A.a6(B.ec,[21,28,18,21],u.u)
B.B=new A.f4(0,"medium")
B.eg=new A.bu(1,0,"numeric")
B.eh=new A.bu(2,1,"alphaNumeric")
B.ei=new A.bu(4,2,"byte")
B.ej=new A.bu(7,4,"eci")
B.ee={running:0,selling:1}
B.eO=new A.bO(B.ee,2,A.au("bO<b>"))
B.eP=new A.aD("call")
B.eQ=A.dF("ot")
B.eR=A.dF("ou")
B.eS=A.dF("D")
B.eT=A.dF("ix")
B.eU=A.dF("iy")})();(function staticFields(){$.fG=null
$.af=A.e([],u.G)
$.ju=null
$.j4=null
$.j3=null
$.ko=null
$.kl=null
$.kr=null
$.hV=null
$.i6=null
$.iP=null
$.fK=A.e([],A.au("F<n<D>?>"))
$.jR=null
$.jS=null
$.jT=null
$.jU=null
$.iA=A.fD("_lastQuoRemDigits")
$.iB=A.fD("_lastQuoRemUsed")
$.cp=A.fD("_lastRemUsed")
$.iC=A.fD("_lastRem_nsh")
$.c=!0
$.P=B.k})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"ow","kv",()=>A.i1("_$dart_dartClosure"))
t($,"ov","iT",()=>A.i1("_$dart_dartClosure_dartJSInterop"))
t($,"oY","kM",()=>A.e([new J.d0()],A.au("F<cf>")))
t($,"oD","ky",()=>A.aG(A.fx({
toString:function(){return"$receiver$"}})))
t($,"oE","kz",()=>A.aG(A.fx({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"oF","kA",()=>A.aG(A.fx(null)))
t($,"oG","kB",()=>A.aG(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"oJ","kE",()=>A.aG(A.fx(void 0)))
t($,"oK","kF",()=>A.aG(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"oI","kD",()=>A.aG(A.jM(null)))
t($,"oH","kC",()=>A.aG(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"oM","kH",()=>A.aG(A.jM(void 0)))
t($,"oL","kG",()=>A.aG(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"oS","av",()=>A.ds(0))
t($,"oQ","bI",()=>A.ds(1))
t($,"oR","iX",()=>A.ds(2))
t($,"oP","iW",()=>$.bI().U(0))
t($,"oN","kI",()=>A.ds(1e4))
t($,"oO","kJ",()=>A.lW(8))
t($,"ox","kw",()=>A.b7("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$"))
t($,"oV","dH",()=>A.kp(B.eS))
t($,"oX","kL",()=>A.y(["liveWeight",A.nQ(),"birdsLeft",A.nB(),"fcrX100",A.nM(),"epef",A.nK(),"costPerKg",A.nD(),"saleVerdict",A.nV(),"layRateX10",A.nP(),"feedCostPerEgg",A.nN(),"daysLeft",A.nG(),"fatPrice",A.nL(),"amount",A.nA(),"saleHeld",A.nU(),"dhakaDate",A.nI(),"trustedNow",A.nW(),"ageDays",A.nz(),"crowded",A.nF(),"unusual",A.nX(),"eggCost",A.nJ(),"rearShare",A.nT(),"partX10",A.nS(),"daysUntil",A.nH(),"moonDay",A.nR()],u.N,u.Z))
t($,"oB","iV",()=>A.b7("^[0-9]+$"))
t($,"oA","kx",()=>A.b7("^[-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+./:]+$"))
t($,"oz","iU",()=>new A.f0().$0())
t($,"oW","cP",()=>A.mU())
t($,"oU","dG",()=>A.mT())
t($,"oT","kK",()=>A.y(["use",new A.fR(),"bangla",new A.fS(),"calc",new A.fT(),"ratio",new A.h3(),"addDays",new A.he(),"missing",new A.hp(),"holds",new A.hA(),"flock",new A.hG(),"earlier",new A.hH(),"keepGuess",new A.hI(),"keep",new A.hJ(),"signs",new A.fU(),"deaths",new A.fV(),"broods",new A.fW(),"how",new A.fX(),"card",new A.fY(),"compare",new A.fZ(),"plan",new A.h_(),"feasts",new A.h0(),"grades",new A.h1(),"eggUnits",new A.h2(),"eggs",new A.h4(),"hours",new A.h5(),"hatchings",new A.h6(),"hatch",new A.h7(),"tasks",new A.h8(),"evening",new A.h9(),"entry",new A.ha(),"expense",new A.hb(),"expenses",new A.hc(),"purse",new A.hd(),"shed",new A.hf(),"animal",new A.hg(),"role",new A.hh(),"kind",new A.hi(),"kinds",new A.hj(),"number",new A.hk(),"digits",new A.hl(),"fixed",new A.hm(),"read",new A.hn(),"taka",new A.ho(),"days",new A.hq(),"date",new A.hr(),"weekday",new A.hs(),"when",new A.ht(),"clock",new A.hu(),"feed",new A.hv(),"feedG",new A.hw(),"feedUnit",new A.hx(),"feedName",new A.hy(),"eggUnit",new A.hz(),"eggName",new A.hB(),"egg",new A.hC(),"kg",new A.hD(),"litre",new A.hE(),"qr",new A.hF()],u.N,A.au("D?(n<@>)")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.b3,SharedArrayBuffer:A.b3,ArrayBufferView:A.c6,DataView:A.d6,Uint16Array:A.d7,Uint8Array:A.c7})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Uint16Array:true,Uint8Array:false})
A.aB.$nativeSuperclassTag="ArrayBufferView"
A.cw.$nativeSuperclassTag="ArrayBufferView"
A.cx.$nativeSuperclassTag="ArrayBufferView"
A.c5.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.om
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
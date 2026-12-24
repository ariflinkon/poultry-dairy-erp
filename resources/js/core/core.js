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
if(a[b]!==t){A.oS(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.d(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.iV(b)
return new t(c,this)}:function(){if(t===null)t=A.iV(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.iV(a).prototype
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
iY(a,b,c,d){return{i:a,p:b,e:c,x:d}},
i9(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.iW==null){A.oH()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.m(A.jZ("Return interceptor for "+A.o(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.fN
if(p==null)p=$.fN=A.i8(o)
q=r[p]}if(q!=null)return q
q=A.oM(a)
if(q!=null)return q
if(typeof a=="function")return B.M
t=Object.getPrototypeOf(a)
if(t==null)return B.A
if(t===Object.prototype)return B.A
if(typeof r=="function"){p=$.fN
if(p==null)p=$.fN=A.i8(o)
Object.defineProperty(r,p,{value:B.o,enumerable:false,writable:true,configurable:true})
return B.o}return B.o},
jv(a,b){if(a<0||a>4294967295)throw A.m(A.a1(a,0,4294967295,"length",null))
return J.m6(new Array(a),b)},
jw(a,b){if(a<0)throw A.m(A.bM("Length must be a non-negative integer: "+a))
return A.d(new Array(a),b.i("F<0>"))},
m6(a,b){var t=A.d(a,b.i("F<0>"))
t.$flags=1
return t},
m7(a,b){var t=u.e8
return J.ii(t.a(a),t.a(b))},
aL(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bV.prototype
return J.d5.prototype}if(typeof a=="string")return J.aQ.prototype
if(a==null)return J.bW.prototype
if(typeof a=="boolean")return J.bU.prototype
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aE.prototype
if(typeof a=="symbol")return J.bu.prototype
if(typeof a=="bigint")return J.bt.prototype
return a}if(a instanceof A.E)return a
return J.i9(a)},
J(a){if(typeof a=="string")return J.aQ.prototype
if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aE.prototype
if(typeof a=="symbol")return J.bu.prototype
if(typeof a=="bigint")return J.bt.prototype
return a}if(a instanceof A.E)return a
return J.i9(a)},
bk(a){if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aE.prototype
if(typeof a=="symbol")return J.bu.prototype
if(typeof a=="bigint")return J.bt.prototype
return a}if(a instanceof A.E)return a
return J.i9(a)},
oA(a){if(typeof a=="number")return J.bs.prototype
if(typeof a=="string")return J.aQ.prototype
if(a==null)return a
if(!(a instanceof A.E))return J.be.prototype
return a},
oB(a){if(typeof a=="string")return J.aQ.prototype
if(a==null)return a
if(!(a instanceof A.E))return J.be.prototype
return a},
oC(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.aE.prototype
if(typeof a=="symbol")return J.bu.prototype
if(typeof a=="bigint")return J.bt.prototype
return a}if(a instanceof A.E)return a
return J.i9(a)},
t(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aL(a).P(a,b)},
K(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.oK(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.J(a).h(a,b)},
kZ(a,b,c){return J.bk(a).m(a,b,c)},
j4(a,b){return J.bk(a).q(a,b)},
l_(a,b){return J.oB(a).aC(a,b)},
l0(a){return J.oC(a).b3(a)},
P(a,b){return J.bk(a).ak(a,b)},
ii(a,b){return J.oA(a).A(a,b)},
dJ(a,b){return J.J(a).H(a,b)},
dK(a,b){return J.bk(a).F(a,b)},
ij(a,b,c,d){return J.bk(a).I(a,b,c,d)},
ar(a){return J.aL(a).gC(a)},
j5(a){return J.J(a).gB(a)},
l1(a){return J.J(a).gZ(a)},
ab(a){return J.bk(a).gt(a)},
T(a){return J.J(a).gj(a)},
l2(a){return J.aL(a).gW(a)},
l3(a,b){return J.bk(a).M(a,b)},
l4(a,b){return J.aL(a).bb(a,b)},
l5(a,b){return J.J(a).sj(a,b)},
aM(a){return J.aL(a).l(a)},
l6(a,b){return J.bk(a).a7(a,b)},
d2:function d2(){},
bU:function bU(){},
bW:function bW(){},
bZ:function bZ(){},
aR:function aR(){},
dd:function dd(){},
be:function be(){},
aE:function aE(){},
bt:function bt(){},
bu:function bu(){},
F:function F(a){this.$ti=a},
d3:function d3(){},
eK:function eK(a){this.$ti=a},
aA:function aA(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bs:function bs(){},
bV:function bV(){},
d5:function d5(){},
aQ:function aQ(){}},A={is:function is(){},
mD(a){var t,s=a.a
if(!B.d.bg(s,"_"))return s
t=B.d.b8(s,"@")
if(t===-1)return s
return B.d.v(s,0,t)},
lH(a,b,c){if(u.Q.b(a))return new A.cs(a,b.i("@<0>").G(c).i("cs<1,2>"))
return new A.aY(a,b.i("@<0>").G(c).i("aY<1,2>"))},
aH(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fp(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
op(a,b,c){return a},
iX(a){var t,s
for(t=$.ai.length,s=0;s<t;++s)if(a===$.ai[s])return!0
return!1},
jS(a,b,c,d){A.ce(b,"start")
if(c!=null){A.ce(c,"end")
if(b>c)A.a_(A.a1(b,0,c,"start",null))}return new A.cj(a,b,c,d.i("cj<0>"))},
jB(a,b,c,d){if(u.Q.b(a))return new A.bR(a,b,c.i("@<0>").G(d).i("bR<1,2>"))
return new A.b5(a,b,c.i("@<0>").G(d).i("b5<1,2>"))},
jT(a,b,c){var t="takeCount"
A.l7(b,t,u.S)
A.ce(b,t)
if(u.Q.b(a))return new A.bS(a,b,c.i("bS<0>"))
return new A.bd(a,b,c.i("bd<0>"))},
bT(){return new A.ci("No element")},
aV:function aV(){},
bN:function bN(a,b){this.a=a
this.$ti=b},
aY:function aY(a,b){this.a=a
this.$ti=b},
cs:function cs(a,b){this.a=a
this.$ti=b},
cr:function cr(){},
aj:function aj(a,b){this.a=a
this.$ti=b},
c0:function c0(a){this.a=a},
bq:function bq(a){this.a=a},
fo:function fo(){},
D:function D(){},
X:function X(){},
cj:function cj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
v:function v(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b5:function b5(a,b,c){this.a=a
this.b=b
this.$ti=c},
bR:function bR(a,b,c){this.a=a
this.b=b
this.$ti=c},
c5:function c5(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
as:function as(a,b,c){this.a=a
this.b=b
this.$ti=c},
A:function A(a,b,c){this.a=a
this.b=b
this.$ti=c},
au:function au(a,b,c){this.a=a
this.b=b
this.$ti=c},
bd:function bd(a,b,c){this.a=a
this.b=b
this.$ti=c},
bS:function bS(a,b,c){this.a=a
this.b=b
this.$ti=c},
ck:function ck(a,b,c){this.a=a
this.b=b
this.$ti=c},
b7:function b7(a,b){this.a=a
this.$ti=b},
c9:function c9(a,b){this.a=a
this.b=null
this.$ti=b},
aD:function aD(){},
aU:function aU(){},
bz:function bz(){},
bb:function bb(a,b){this.a=a
this.$ti=b},
aG:function aG(a){this.a=a},
cR:function cR(){},
kF(a){var t=A.kE(a)
if(t!=null)return t
return"minified:"+a},
oK(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
o(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.aM(a)
return t},
df(a){var t,s=$.jE
if(s==null)s=$.jE=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
mk(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.e(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
dg(a){var t,s,r,q
if(a instanceof A.E)return A.ah(A.ap(a),null)
t=J.aL(a)
if(t===B.J||t===B.N||u.ak.b(a)){s=B.p(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.ah(A.ap(a),null)},
jJ(a){var t,s,r
if(a==null||typeof a=="number"||A.iT(a))return J.aM(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aP)return a.l(0)
if(a instanceof A.N)return a.b2(!0)
t=$.kY()
for(s=0;s<1;++s){r=t[s].c2(a)
if(r!=null)return r}return"Instance of '"+A.dg(a)+"'"},
ml(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
a0(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.a.U(t,10)|55296)>>>0,t&1023|56320)}throw A.m(A.a1(a,0,1114111,null,null))},
mm(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.a.u(h,1000)
g+=B.a.p(h-t,1000)
s=i?Date.UTC(a,q,c,d,e,f,g):new Date(a,q,c,d,e,f,g).valueOf()
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
a7(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
de(a){return a.c?A.a7(a).getUTCFullYear()+0:A.a7(a).getFullYear()+0},
ix(a){return a.c?A.a7(a).getUTCMonth()+1:A.a7(a).getMonth()+1},
iw(a){return a.c?A.a7(a).getUTCDate()+0:A.a7(a).getDate()+0},
jF(a){return a.c?A.a7(a).getUTCHours()+0:A.a7(a).getHours()+0},
jH(a){return a.c?A.a7(a).getUTCMinutes()+0:A.a7(a).getMinutes()+0},
jI(a){return a.c?A.a7(a).getUTCSeconds()+0:A.a7(a).getSeconds()+0},
jG(a){return a.c?A.a7(a).getUTCMilliseconds()+0:A.a7(a).getMilliseconds()+0},
mj(a){return B.a.u((a.c?A.a7(a).getUTCDay()+0:A.a7(a).getDay()+0)+6,7)+1},
aS(a,b,c){var t,s,r={}
r.a=0
t=[]
s=[]
r.a=b.length
B.c.J(t,b)
r.b=""
if(c!=null&&c.a!==0)c.K(0,new A.f2(r,s,t))
return J.l4(a,new A.d4(B.eS,0,t,s,0))},
mi(a,b,c){var t,s=c==null||c.a===0
if(s){if(!!a.$0)return a.$0()
t=a[""+"$0"]
if(t!=null)return t.apply(a,b)}return A.mh(a,b,c)},
mh(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.$R
if(0<g)return A.aS(a,b,c)
t=a.$D
s=t==null
r=!s?t():null
q=J.aL(a)
p=q.$C
if(typeof p=="string")p=q[p]
if(s){if(c!=null&&c.a!==0)return A.aS(a,b,c)
if(0===g)return p.apply(a,b)
return A.aS(a,b,c)}if(Array.isArray(r)){if(c!=null&&c.a!==0)return A.aS(a,b,c)
o=g+r.length
if(0>o)return A.aS(a,b,null)
if(0<o){n=r.slice(0-g)
m=A.af(b,u.z)
B.c.J(m,n)}else m=b
return p.apply(a,m)}else{if(0>g)return A.aS(a,b,c)
m=A.af(b,u.z)
l=Object.keys(r)
if(c==null)for(s=l.length,k=0;k<l.length;l.length===s||(0,A.Z)(l),++k){j=r[A.h(l[k])]
if(B.b===j)return A.aS(a,m,c)
B.c.q(m,j)}else{for(s=l.length,i=0,k=0;k<l.length;l.length===s||(0,A.Z)(l),++k){h=A.h(l[k])
if(c.a6(h)){++i
B.c.q(m,c.h(0,h))}else{j=r[h]
if(B.b===j)return A.aS(a,m,c)
B.c.q(m,j)}}if(i!==c.a)return A.aS(a,m,c)}return p.apply(a,m)}},
ao(a){throw A.m(A.i0(a))},
e(a,b){if(a==null)J.T(a)
throw A.m(A.dF(a,b))},
dF(a,b){var t,s="index"
if(!A.aw(b))return new A.ax(!0,b,s,null)
t=J.T(a)
if(b<0||b>=t)return A.eI(b,t,a,s)
return A.jM(b,s)},
ou(a,b,c){if(a<0||a>c)return A.a1(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.a1(b,a,c,"end",null)
return new A.ax(!0,b,"end",null)},
i0(a){return new A.ax(!0,a,null,null)},
m(a){return A.a3(a,new Error())},
a3(a,b){var t
if(a==null)a=new A.cl()
b.dartException=a
t=A.oT
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
oT(){return J.aM(this.dartException)},
a_(a,b){throw A.a3(a,b==null?new Error():b)},
C(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.a_(A.nh(a,b,c),t)},
nh(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.co("'"+t+"': Cannot "+p+" "+m+l+o)},
Z(a){throw A.m(A.U(a))},
aI(a){var t,s,r,q,p,o
a=A.oP(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.d([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.fC(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
fD(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
jY(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
it(a,b){var t=b==null,s=t?null:b.method
return new A.d6(a,s,t?null:b.receiver)},
kG(a){if(a==null)return new A.f_(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bn(a,a.dartException)
return A.nR(a)},
bn(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
nR(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.a.U(s,16)&8191)===10)switch(r){case 438:return A.bn(a,A.it(A.o(t)+" (Error "+r+")",null))
case 445:case 5007:A.o(t)
return A.bn(a,new A.ca())}}if(a instanceof TypeError){q=$.kK()
p=$.kL()
o=$.kM()
n=$.kN()
m=$.kQ()
l=$.kR()
k=$.kP()
$.kO()
j=$.kT()
i=$.kS()
h=q.a_(t)
if(h!=null)return A.bn(a,A.it(A.h(t),h))
else{h=p.a_(t)
if(h!=null){h.method="call"
return A.bn(a,A.it(A.h(t),h))}else if(o.a_(t)!=null||n.a_(t)!=null||m.a_(t)!=null||l.a_(t)!=null||k.a_(t)!=null||n.a_(t)!=null||j.a_(t)!=null||i.a_(t)!=null){A.h(t)
return A.bn(a,new A.ca())}}return A.bn(a,new A.ds(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.ch()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bn(a,new A.ax(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.ch()
return a},
kB(a){if(a==null)return J.ar(a)
if(typeof a=="object")return A.df(a)
return J.ar(a)},
oy(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.m(0,a[t],a[s])}return b},
nt(a,b,c,d,e,f){u.Z.a(a)
switch(A.f(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.m(new A.fM("Unsupported number of arguments for wrapped closure"))},
oq(a,b){var t=a.$identity
if(!!t)return t
t=A.or(a,b)
a.$identity=t
return t},
or(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.nt)},
lM(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.dn().constructor.prototype):Object.create(new A.bo(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.jj(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.lI(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.jj(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
lI(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.m("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.lg)}throw A.m("Error in functionType of tearoff")},
lJ(a,b,c,d){var t=A.jb
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
jj(a,b,c,d){if(c)return A.lL(a,b,d)
return A.lJ(b.length,d,a,b)},
lK(a,b,c,d){var t=A.jb,s=A.lh
switch(b?-1:a){case 0:throw A.m(new A.dm("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
lL(a,b,c){var t,s
if($.j9==null)$.j9=A.j8("interceptor")
if($.ja==null)$.ja=A.j8("receiver")
t=b.length
s=A.lK(t,c,a,b)
return s},
iV(a){return A.lM(a)},
lg(a,b){return A.cP(v.typeUniverse,A.ap(a.a),b)},
jb(a){return a.a},
lh(a){return a.b},
j8(a){var t,s,r,q=new A.bo("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.m(A.bM("Field name "+a+" not found."))},
i8(a){return v.getIsolateTag(a)},
pp(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
oM(a){var t,s,r,q,p,o=A.h($.kA.$1(a)),n=$.i1[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.id[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.B($.kx.$2(a,o))
if(r!=null){n=$.i1[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.id[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.ig(t)
$.i1[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.id[o]=t
return t}if(q==="-"){p=A.ig(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.kC(a,t)
if(q==="*")throw A.m(A.jZ(o))
if(v.leafTags[o]===true){p=A.ig(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.kC(a,t)},
kC(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.iY(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
ig(a){return J.iY(a,!1,null,!!a.$ibY)},
oO(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.ig(t)
else return J.iY(t,c,null,null)},
oH(){if(!0===$.iW)return
$.iW=!0
A.oI()},
oI(){var t,s,r,q,p,o,n,m
$.i1=Object.create(null)
$.id=Object.create(null)
A.oG()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.kD.$1(p)
if(o!=null){n=A.oO(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
oG(){var t,s,r,q,p,o,n=B.C()
n=A.bJ(B.D,A.bJ(B.E,A.bJ(B.q,A.bJ(B.q,A.bJ(B.F,A.bJ(B.G,A.bJ(B.H(B.p),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.kA=new A.ia(q)
$.kx=new A.ib(p)
$.kD=new A.ic(o)},
bJ(a,b){return a(b)||b},
mV(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.e(b,t)
if(!J.t(s,b[t]))return!1}return!0},
ot(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
jx(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.m(A.d_("Illegal RegExp pattern ("+String(p)+")",a))},
oQ(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.bX){t=B.d.ac(a,c)
return b.b.test(t)}else return!J.l_(b,B.d.ac(a,c)).gB(0)},
ov(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
oP(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
oR(a,b,c){var t,s=b.gaX()
s.lastIndex=0
t=a.replace(s,A.ov(c))
return t},
nH(a){var t=a.h(0,0)
t.toString
return t},
kv(a){return a},
iZ(a,b,c,d){var t,s,r,q,p,o,n
if(c==null)c=A.nF()
for(t=b.aC(0,a),t=new A.cp(t.a,t.b,t.c),s=u.F,r=0,q="";t.k();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.o(A.kv(B.d.v(a,r,n)))+A.o(c.$1(p))
r=n+o[0].length}t=q+A.o(A.kv(B.d.ac(a,r)))
return t.charCodeAt(0)==0?t:t},
G:function G(a,b){this.a=a
this.b=b},
cz:function cz(a,b){this.a=a
this.b=b},
cA:function cA(a,b){this.a=a
this.b=b},
bB:function bB(a,b){this.a=a
this.b=b},
cB:function cB(a,b){this.a=a
this.b=b},
cC:function cC(a,b){this.a=a
this.b=b},
bC:function bC(a,b){this.a=a
this.b=b},
bh:function bh(a,b,c){this.a=a
this.b=b
this.c=c},
cD:function cD(a,b,c){this.a=a
this.b=b
this.c=c},
cE:function cE(a,b,c){this.a=a
this.b=b
this.c=c},
cF:function cF(a,b,c){this.a=a
this.b=b
this.c=c},
bD:function bD(a,b,c){this.a=a
this.b=b
this.c=c},
l:function l(a,b,c){this.a=a
this.b=b
this.c=c},
bE:function bE(a){this.a=a},
cG:function cG(a){this.a=a},
cH:function cH(a){this.a=a},
cI:function cI(a){this.a=a},
bP:function bP(a,b){this.a=a
this.$ti=b},
bO:function bO(){},
a8:function a8(a,b,c){this.a=a
this.b=b
this.$ti=c},
ct:function ct(a,b){this.a=a
this.$ti=b},
bf:function bf(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bQ:function bQ(){},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
d4:function d4(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e},
f2:function f2(a,b,c){this.a=a
this.b=b
this.c=c},
cg:function cg(){},
fC:function fC(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ca:function ca(){},
d6:function d6(a,b,c){this.a=a
this.b=b
this.c=c},
ds:function ds(a){this.a=a},
f_:function f_(a){this.a=a},
aP:function aP(){},
cV:function cV(){},
cW:function cW(){},
dq:function dq(){},
dn:function dn(){},
bo:function bo(a,b){this.a=a
this.b=b},
dm:function dm(a){this.a=a},
fS:function fS(){},
ad:function ad(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eL:function eL(a){this.a=a},
eV:function eV(a,b){this.a=a
this.b=b
this.c=null},
b3:function b3(a,b){this.a=a
this.$ti=b},
c1:function c1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
b4:function b4(a,b){this.a=a
this.$ti=b},
c2:function c2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ae:function ae(a,b){this.a=a
this.$ti=b},
b2:function b2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ia:function ia(a){this.a=a},
ib:function ib(a){this.a=a},
ic:function ic(a){this.a=a},
N:function N(){},
am:function am(){},
av:function av(){},
aJ:function aJ(){},
bX:function bX(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cw:function cw(a){this.b=a},
dt:function dt(a,b,c){this.a=a
this.b=b
this.c=c},
cp:function cp(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dp:function dp(a,b){this.a=a
this.c=b},
dC:function dC(a,b,c){this.a=a
this.b=b
this.c=c},
dD:function dD(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
oS(a){throw A.a3(new A.c0("Field '"+a+"' has been assigned during initialization."),new Error())},
fK(a){var t=new A.fJ(a)
return t.b=t},
fJ:function fJ(a){this.a=a
this.b=null},
ni(a){return a},
me(a,b,c){var t=new DataView(a,b)
return t},
mf(a){return new Uint8Array(a)},
iR(a,b,c){if(a>>>0!==a||a>=c)throw A.m(A.dF(b,a))},
kn(a,b,c){var t
if(!(a>>>0!==a))if(b==null)t=a>c
else t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.m(A.ou(a,b,c))
if(b==null)return c
return b},
b6:function b6(){},
c7:function c7(){},
fV:function fV(a){this.a=a},
d9:function d9(){},
aF:function aF(){},
c6:function c6(){},
da:function da(){},
c8:function c8(){},
cx:function cx(){},
cy:function cy(){},
iA(a,b){var t=b.c
return t==null?b.c=A.cN(a,"jo",[b.x]):t},
jO(a){var t=a.w
if(t===6||t===7)return A.jO(a.x)
return t===11||t===12},
mw(a){return a.as},
ih(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
aK(a){return A.fU(v.typeUniverse,a,!1)},
bi(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bi(a0,t,a2,a3)
if(s===t)return a1
return A.kf(a0,s,!0)
case 7:t=a1.x
s=A.bi(a0,t,a2,a3)
if(s===t)return a1
return A.ke(a0,s,!0)
case 8:r=a1.y
q=A.bI(a0,r,a2,a3)
if(q===r)return a1
return A.cN(a0,a1.x,q)
case 9:p=a1.x
o=A.bi(a0,p,a2,a3)
n=a1.y
m=A.bI(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.iN(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.bI(a0,k,a2,a3)
if(j===k)return a1
return A.kg(a0,l,j)
case 11:i=a1.x
h=A.bi(a0,i,a2,a3)
g=a1.y
f=A.nN(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.kd(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.bI(a0,e,a2,a3)
p=a1.x
o=A.bi(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.iO(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.m(A.cU("Attempted to substitute unexpected RTI kind "+a))}},
bI(a,b,c,d){var t,s,r,q,p=b.length,o=A.fX(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bi(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
nO(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.fX(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bi(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
nN(a,b,c,d){var t,s=b.a,r=A.bI(a,s,c,d),q=b.b,p=A.bI(a,q,c,d),o=b.c,n=A.nO(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dy()
t.a=r
t.b=p
t.c=n
return t},
d(a,b){a[v.arrayRti]=b
return a},
ky(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.oE(t)
return a.$S()}return null},
oJ(a,b){var t
if(A.jO(b))if(a instanceof A.aP){t=A.ky(a)
if(t!=null)return t}return A.ap(a)},
ap(a){if(a instanceof A.E)return A.H(a)
if(Array.isArray(a))return A.S(a)
return A.iS(J.aL(a))},
S(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
H(a){var t=a.$ti
return t!=null?t:A.iS(a)},
iS(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.nr(a,t)},
nr(a,b){var t=a instanceof A.aP?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.n2(v.typeUniverse,t.name)
b.$ccache=s
return s},
oE(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.fU(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
oD(a){return A.bj(A.H(a))},
iU(a){var t
if(a instanceof A.N)return A.ow(a.$r,a.aj())
t=a instanceof A.aP?A.ky(a):null
if(t!=null)return t
if(u.dm.b(a))return J.l2(a).a
if(Array.isArray(a))return A.S(a)
return A.ap(a)},
bj(a){var t=a.r
return t==null?a.r=new A.fT(a):t},
ow(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.e(r,0)
t=A.cP(v.typeUniverse,A.iU(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.e(r,s)
t=A.ki(v.typeUniverse,t,A.iU(r[s]))}return A.cP(v.typeUniverse,t,a)},
dG(a){return A.bj(A.fU(v.typeUniverse,a,!1))},
nq(a){var t=this
t.b=A.nL(t)
return t.b(a)},
nL(a){var t,s,r,q,p
if(a===u.K)return A.nz
if(A.bm(a))return A.nD
t=a.w
if(t===6)return A.nn
if(t===1)return A.kt
if(t===7)return A.nu
s=A.nK(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.bm)){a.f="$i"+r
if(r==="p")return A.nx
if(a===u.q)return A.nw
return A.nC}}else if(t===10){q=A.ot(a.x,a.y)
p=q==null?A.kt:q
return p==null?A.iQ(p):p}return A.nl},
nK(a){if(a.w===8){if(a===u.S)return A.aw
if(a===u.i||a===u.H)return A.ny
if(a===u.N)return A.nB
if(a===u.y)return A.iT}return null},
np(a){var t=this,s=A.nk
if(A.bm(t))s=A.n9
else if(t===u.K)s=A.iQ
else if(A.bK(t)){s=A.nm
if(t===u.I)s=A.q
else if(t===u.dk)s=A.B
else if(t===u.fQ)s=A.n4
else if(t===u.cg)s=A.km
else if(t===u.cD)s=A.n6
else if(t===u.an)s=A.n8}else if(t===u.S)s=A.f
else if(t===u.N)s=A.h
else if(t===u.y)s=A.iP
else if(t===u.H)s=A.kl
else if(t===u.i)s=A.n5
else if(t===u.q)s=A.n7
t.a=s
return t.a(a)},
nl(a){var t=this
if(a==null)return A.bK(t)
return A.oL(v.typeUniverse,A.oJ(a,t),t)},
nn(a){if(a==null)return!0
return this.x.b(a)},
nC(a){var t,s=this
if(a==null)return A.bK(s)
t=s.f
if(a instanceof A.E)return!!a[t]
return!!J.aL(a)[t]},
nx(a){var t,s=this
if(a==null)return A.bK(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.E)return!!a[t]
return!!J.aL(a)[t]},
nw(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.E)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
ks(a){if(typeof a=="object"){if(a instanceof A.E)return u.q.b(a)
return!0}if(typeof a=="function")return!0
return!1},
nk(a){var t=this
if(a==null){if(A.bK(t))return a}else if(t.b(a))return a
throw A.a3(A.ko(a,t),new Error())},
nm(a){var t=this
if(a==null||t.b(a))return a
throw A.a3(A.ko(a,t),new Error())},
ko(a,b){return new A.cL("TypeError: "+A.k8(a,A.ah(b,null)))},
k8(a,b){return A.b_(a)+": type '"+A.ah(A.iU(a),null)+"' is not a subtype of type '"+b+"'"},
an(a,b){return new A.cL("TypeError: "+A.k8(a,b))},
nu(a){var t=this
return t.x.b(a)||A.iA(v.typeUniverse,t).b(a)},
nz(a){return a!=null},
iQ(a){if(a!=null)return a
throw A.a3(A.an(a,"Object"),new Error())},
nD(a){return!0},
n9(a){return a},
kt(a){return!1},
iT(a){return!0===a||!1===a},
iP(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a3(A.an(a,"bool"),new Error())},
n4(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a3(A.an(a,"bool?"),new Error())},
n5(a){if(typeof a=="number")return a
throw A.a3(A.an(a,"double"),new Error())},
n6(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a3(A.an(a,"double?"),new Error())},
aw(a){return typeof a=="number"&&Math.floor(a)===a},
f(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a3(A.an(a,"int"),new Error())},
q(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a3(A.an(a,"int?"),new Error())},
ny(a){return typeof a=="number"},
kl(a){if(typeof a=="number")return a
throw A.a3(A.an(a,"num"),new Error())},
km(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a3(A.an(a,"num?"),new Error())},
nB(a){return typeof a=="string"},
h(a){if(typeof a=="string")return a
throw A.a3(A.an(a,"String"),new Error())},
B(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a3(A.an(a,"String?"),new Error())},
n7(a){if(A.ks(a))return a
throw A.a3(A.an(a,"JSObject"),new Error())},
n8(a){if(a==null)return a
if(A.ks(a))return a
throw A.a3(A.an(a,"JSObject?"),new Error())},
ku(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.ah(a[r],b)
return t},
nJ(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.ku(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.ah(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
kp(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.d([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.c.q(a3,"T"+(s+r))
for(q=u.O,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.e(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.ah(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.ah(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.ah(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.ah(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.ah(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
ah(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.ah(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.ah(a.x,b)+">"
if(m===8){q=A.nQ(a.x)
p=a.y
return p.length>0?q+("<"+A.ku(p,b)+">"):q}if(m===10)return A.nJ(a,b)
if(m===11)return A.kp(a,b,null)
if(m===12)return A.kp(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.e(b,o)
return b[o]}return"?"},
nQ(a){var t=A.kE(a)
if(t!=null)return t
return"minified:"+a},
n3(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
n2(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.fU(a,b,!1)
else if(typeof n=="number"){t=n
s=A.cO(a,5,"#")
r=A.fX(t)
for(q=0;q<t;++q)r[q]=s
p=A.cN(a,b,r)
o[b]=p
return p}else return n},
n1(a,b){return A.kj(a.tR,b)},
n0(a,b){return A.kj(a.eT,b)},
fU(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.kh(a,null,b,!1)
s.set(b,t)
return t},
cP(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.kh(a,b,c,!0)
r.set(c,s)
return s},
ki(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.iN(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
kh(a,b,c,d){return A.mT(A.mN(a,b,c,d))},
aW(a,b){b.a=A.np
b.b=A.nq
return b},
cO(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.at(null,null)
t.w=b
t.as=c
s=A.aW(a,t)
a.eC.set(c,s)
return s},
kf(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.mZ(a,b,s,c)
a.eC.set(s,t)
return t},
mZ(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.bm(b))if(!(b===u.a||b===u.T))if(t!==6)s=t===7&&A.bK(b.x)
if(s)return b
else if(t===1)return u.a}r=new A.at(null,null)
r.w=6
r.x=b
r.as=c
return A.aW(a,r)},
ke(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.mX(a,b,s,c)
a.eC.set(s,t)
return t},
mX(a,b,c,d){var t,s
if(d){t=b.w
if(A.bm(b)||b===u.K)return b
else if(t===1)return A.cN(a,"jo",[b])
else if(b===u.a||b===u.T)return u.eH}s=new A.at(null,null)
s.w=7
s.x=b
s.as=c
return A.aW(a,s)},
n_(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.at(null,null)
t.w=13
t.x=b
t.as=r
s=A.aW(a,t)
a.eC.set(r,s)
return s},
cM(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
mW(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
cN(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cM(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.at(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.aW(a,s)
a.eC.set(q,r)
return r},
iN(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cM(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.at(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.aW(a,p)
a.eC.set(r,o)
return o},
kg(a,b,c){var t,s,r="+"+(b+"("+A.cM(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.at(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.aW(a,t)
a.eC.set(r,s)
return s},
kd(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cM(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cM(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.mW(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.at(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.aW(a,q)
a.eC.set(s,p)
return p},
iO(a,b,c,d){var t,s=b.as+("<"+A.cM(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.mY(a,b,c,s,d)
a.eC.set(s,t)
return t},
mY(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.fX(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bi(a,b,s,0)
n=A.bI(a,c,s,0)
return A.iO(a,o,n,c!==n)}}m=new A.at(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.aW(a,m)},
mN(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
mT(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.mP(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.ka(a,s,m,l,!1)
else if(r===46)s=A.ka(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bg(a.u,a.e,l.pop()))
break
case 94:l.push(A.n_(a.u,l.pop()))
break
case 35:l.push(A.cO(a.u,5,"#"))
break
case 64:l.push(A.cO(a.u,2,"@"))
break
case 126:l.push(A.cO(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.mR(a,l)
break
case 38:A.mQ(a,l)
break
case 63:q=a.u
l.push(A.kf(q,A.bg(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.ke(q,A.bg(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.mO(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.kb(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.mU(a.u,a.e,p)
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
return A.bg(a.u,a.e,n)},
mP(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
ka(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.n3(t,p.x)[q]
if(o==null)A.a_('No "'+q+'" in "'+A.mw(p)+'"')
d.push(A.cP(t,p,o))}else d.push(q)
return n},
mR(a,b){var t,s=a.u,r=A.k9(a,b),q=b.pop()
if(typeof q=="string")b.push(A.cN(s,q,r))
else{t=A.bg(s,a.e,q)
switch(t.w){case 11:b.push(A.iO(s,t,r,a.n))
break
default:b.push(A.iN(s,t,r))
break}}},
mO(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.k9(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bg(q,a.e,p)
r=new A.dy()
r.a=t
r.b=o
r.c=n
b.push(A.kd(q,s,r))
return
case-4:b.push(A.kg(q,b.pop(),t))
return
default:throw A.m(A.cU("Unexpected state under `()`: "+A.o(p)))}},
mQ(a,b){var t=b.pop()
if(0===t){b.push(A.cO(a.u,1,"0&"))
return}if(1===t){b.push(A.cO(a.u,4,"1&"))
return}throw A.m(A.cU("Unexpected extended operation "+A.o(t)))},
k9(a,b){var t=b.splice(a.p)
A.kb(a.u,a.e,t)
a.p=b.pop()
return t},
bg(a,b,c){if(typeof c=="string")return A.cN(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.mS(a,b,c)}else return c},
kb(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bg(a,b,c[t])},
mU(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bg(a,b,c[t])},
mS(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.m(A.cU("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.m(A.cU("Bad index "+c+" for "+b.l(0)))},
oL(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.W(a,b,null,c,null)
s.set(c,t)}return t},
W(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.bm(d))return!0
t=b.w
if(t===4)return!0
if(A.bm(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.W(a,c[b.x],c,d,e))return!0
r=d.w
q=u.a
if(b===q||b===u.T){if(r===7)return A.W(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.W(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.W(a,b.x,c,d,e))return!1
return A.W(a,A.iA(a,b),c,d,e)}if(t===6)return A.W(a,q,c,d,e)&&A.W(a,b.x,c,d,e)
if(r===7){if(A.W(a,b,c,d.x,e))return!0
return A.W(a,b,c,A.iA(a,d),e)}if(r===6)return A.W(a,b,c,q,e)||A.W(a,b,c,d.x,e)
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
if(!A.W(a,k,c,j,e)||!A.W(a,j,e,k,c))return!1}return A.kr(a,b.x,c,d.x,e)}if(r===11){if(b===u.l)return!0
if(q)return!1
return A.kr(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.nv(a,b,c,d,e)}if(p&&r===10)return A.nA(a,b,c,d,e)
return!1},
kr(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.W(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.W(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.W(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.W(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.W(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
nv(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cP(a,b,s[p])
return A.kk(a,q,null,c,d.y,e)}return A.kk(a,b.y,null,c,d.y,e)},
kk(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.W(a,b[t],d,e[t],f))return!1
return!0},
nA(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.W(a,s[t],c,r[t],e))return!1
return!0},
bK(a){var t=a.w,s=!0
if(!(a===u.a||a===u.T))if(!A.bm(a))if(t!==6)s=t===7&&A.bK(a.x)
return s},
bm(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.O},
kj(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
fX(a){return a>0?new Array(a):v.typeUniverse.sEA},
at:function at(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dy:function dy(){this.c=this.b=this.a=null},
fT:function fT(a){this.a=a},
dx:function dx(){},
cL:function cL(a){this.a=a},
kc(a,b,c){return 0},
cK:function cK(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bF:function bF(a,b){this.a=a
this.$ti=b},
d8(a,b){return new A.ad(a.i("@<0>").G(b).i("ad<1,2>"))},
z(a,b,c){return b.i("@<0>").G(c).i("jA<1,2>").a(A.oy(a,new A.ad(b.i("@<0>").G(c).i("ad<1,2>"))))},
a6(a,b){return new A.ad(a.i("@<0>").G(b).i("ad<1,2>"))},
md(a){return new A.cu(a.i("cu<0>"))},
iM(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
b1(a,b){var t=J.ab(a)
if(t.k())return t.gn()
return null},
iq(a,b){var t,s
if(u.Q.b(a)){if(a.length===0)return null
return B.c.gaJ(a)}t=J.ab(a)
if(!t.k())return null
do s=t.gn()
while(t.k())
return s},
iu(a,b,c){var t=A.d8(b,c)
t.J(0,a)
return t},
eX(a){var t,s
if(A.iX(a))return"{...}"
t=new A.bc("")
try{s={}
B.c.q($.ai,a)
t.a+="{"
s.a=!0
a.K(0,new A.eY(s,t))
t.a+="}"}finally{if(0>=$.ai.length)return A.e($.ai,-1)
$.ai.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
cu:function cu(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dB:function dB(a){this.a=a
this.b=null},
cv:function cv(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
i:function i(){},
Q:function Q(){},
eW:function eW(a){this.a=a},
eY:function eY(a,b){this.a=a
this.b=b},
cQ:function cQ(){},
bv:function bv(){},
cn:function cn(){},
aT:function aT(){},
cJ:function cJ(){},
bG:function bG(){},
nI(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.kG(s)
r=A.d_(String(t),null)
throw A.m(r)}r=A.hR(q)
return r},
hR(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dz(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.hR(a[t])
return a},
jy(a,b,c){return new A.c_(a,b)},
ng(a){return a.c8()},
mL(a,b){return new A.fO(a,[],A.os())},
mM(a,b,c){var t,s=new A.bc(""),r=A.mL(s,b)
r.am(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dz:function dz(a,b){this.a=a
this.b=b
this.c=null},
dA:function dA(a){this.a=a},
cX:function cX(){},
cZ:function cZ(){},
c_:function c_(a,b){this.a=a
this.b=b},
d7:function d7(a,b){this.a=a
this.b=b},
eM:function eM(){},
eO:function eO(a){this.b=a},
eN:function eN(a){this.a=a},
fP:function fP(){},
fQ:function fQ(a,b){this.a=a
this.b=b},
fO:function fO(a,b,c){this.c=a
this.a=b
this.b=c},
fF:function fF(){},
fW:function fW(a){this.b=0
this.c=a},
ag(a,b){var t,s=b.length
for(;;){if(a>0){t=a-1
if(!(t<s))return A.e(b,t)
t=b[t]===0}else t=!1
if(!t)break;--a}return a},
iK(a,b,c,d){var t,s,r,q=new Uint16Array(d),p=c-b
for(t=a.length,s=0;s<p;++s){r=b+s
if(!(r>=0&&r<t))return A.e(a,r)
r=a[r]
if(!(s<d))return A.e(q,s)
q[s]=r}return q},
dv(a){var t
if(a===0)return $.az()
if(a===1)return $.bL()
if(a===2)return $.j3()
if(Math.abs(a)<4294967296)return A.du(B.a.af(a))
t=A.mH(a)
return t},
du(a){var t,s,r,q,p=a<0
if(p){if(a===-9223372036854776e3){t=new Uint16Array(4)
t[3]=32768
s=A.ag(4,t)
return new A.V(s!==0,t,s)}a=-a}if(a<65536){t=new Uint16Array(1)
t[0]=a
s=A.ag(1,t)
return new A.V(s===0?!1:p,t,s)}if(a<=4294967295){t=new Uint16Array(2)
t[0]=a&65535
t[1]=B.a.U(a,16)
s=A.ag(2,t)
return new A.V(s===0?!1:p,t,s)}s=B.a.p(B.a.gV(a)-1,16)+1
t=new Uint16Array(s)
for(r=0;a!==0;r=q){q=r+1
if(!(r<s))return A.e(t,r)
t[r]=a&65535
a=B.a.p(a,65536)}s=A.ag(s,t)
return new A.V(s===0?!1:p,t,s)},
mH(a){var t,s,r,q,p,o,n,m
if(isNaN(a)||a==1/0||a==-1/0)throw A.m(A.bM("Value must be finite: "+a))
t=a<0
if(t)a=-a
a=Math.floor(a)
if(a===0)return $.az()
s=$.kV()
for(r=s.$flags|0,q=0;q<8;++q){r&2&&A.C(s)
if(!(q<8))return A.e(s,q)
s[q]=0}r=J.l0(B.h.gbL(s))
r.$flags&2&&A.C(r,13)
r.setFloat64(0,a,!0)
p=(s[7]<<4>>>0)+(s[6]>>>4)-1075
o=new Uint16Array(4)
o[0]=(s[1]<<8>>>0)+s[0]
o[1]=(s[3]<<8>>>0)+s[2]
o[2]=(s[5]<<8>>>0)+s[4]
o[3]=s[6]&15|16
n=new A.V(!1,o,4)
if(p<0)m=n.a4(0,-p)
else m=p>0?n.R(0,p):n
if(t)return m.X(0)
return m},
iL(a,b,c,d){var t,s,r,q,p
if(b===0)return 0
if(c===0&&d===a)return b
for(t=b-1,s=a.length,r=d.$flags|0;t>=0;--t){q=t+c
if(!(t<s))return A.e(a,t)
p=a[t]
r&2&&A.C(d)
if(!(q>=0&&q<d.length))return A.e(d,q)
d[q]=p}for(t=c-1;t>=0;--t){r&2&&A.C(d)
if(!(t<d.length))return A.e(d,t)
d[t]=0}return b+c},
k6(a,b,c,d){var t,s,r,q,p,o,n,m=B.a.p(c,16),l=B.a.u(c,16),k=16-l,j=B.a.R(1,k)-1
for(t=b-1,s=a.length,r=d.$flags|0,q=0;t>=0;--t){if(!(t<s))return A.e(a,t)
p=a[t]
o=t+m+1
n=B.a.a4(p,k)
r&2&&A.C(d)
if(!(o>=0&&o<d.length))return A.e(d,o)
d[o]=(n|q)>>>0
q=B.a.R((p&j)>>>0,l)}r&2&&A.C(d)
if(!(m>=0&&m<d.length))return A.e(d,m)
d[m]=q},
k1(a,b,c,d){var t,s,r,q=B.a.p(c,16)
if(B.a.u(c,16)===0)return A.iL(a,b,q,d)
t=b+q+1
A.k6(a,b,c,d)
for(s=d.$flags|0,r=q;--r,r>=0;){s&2&&A.C(d)
if(!(r<d.length))return A.e(d,r)
d[r]=0}s=t-1
if(!(s>=0&&s<d.length))return A.e(d,s)
if(d[s]===0)t=s
return t},
mK(a,b,c,d){var t,s,r,q,p,o,n=B.a.p(c,16),m=B.a.u(c,16),l=16-m,k=B.a.R(1,m)-1,j=a.length
if(!(n>=0&&n<j))return A.e(a,n)
t=B.a.a4(a[n],m)
s=b-n-1
for(r=d.$flags|0,q=0;q<s;++q){p=q+n+1
if(!(p<j))return A.e(a,p)
o=a[p]
p=B.a.R((o&k)>>>0,l)
r&2&&A.C(d)
if(!(q<d.length))return A.e(d,q)
d[q]=(p|t)>>>0
t=B.a.a4(o,m)}r&2&&A.C(d)
if(!(s>=0&&s<d.length))return A.e(d,s)
d[s]=t},
fG(a,b,c,d){var t,s,r,q,p=b-d
if(p===0)for(t=b-1,s=a.length,r=c.length;t>=0;--t){if(!(t<s))return A.e(a,t)
q=a[t]
if(!(t<r))return A.e(c,t)
p=q-c[t]
if(p!==0)return p}return p},
mI(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.e(a,p)
o=a[p]
if(!(p<s))return A.e(c,p)
q+=o+c[p]
r&2&&A.C(e)
if(!(p<e.length))return A.e(e,p)
e[p]=q&65535
q=B.a.U(q,16)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.e(a,p)
q+=a[p]
r&2&&A.C(e)
if(!(p<e.length))return A.e(e,p)
e[p]=q&65535
q=B.a.U(q,16)}r&2&&A.C(e)
if(!(b>=0&&b<e.length))return A.e(e,b)
e[b]=q},
dw(a,b,c,d,e){var t,s,r,q,p,o
for(t=a.length,s=c.length,r=e.$flags|0,q=0,p=0;p<d;++p){if(!(p<t))return A.e(a,p)
o=a[p]
if(!(p<s))return A.e(c,p)
q+=o-c[p]
r&2&&A.C(e)
if(!(p<e.length))return A.e(e,p)
e[p]=q&65535
q=0-(B.a.U(q,16)&1)}for(p=d;p<b;++p){if(!(p>=0&&p<t))return A.e(a,p)
q+=a[p]
r&2&&A.C(e)
if(!(p<e.length))return A.e(e,p)
e[p]=q&65535
q=0-(B.a.U(q,16)&1)}},
k7(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l
if(a===0)return
for(t=b.length,s=d.length,r=d.$flags|0,q=0;--f,f>=0;e=m,c=p){p=c+1
if(!(c<t))return A.e(b,c)
o=b[c]
if(!(e>=0&&e<s))return A.e(d,e)
n=a*o+d[e]+q
m=e+1
r&2&&A.C(d)
d[e]=n&65535
q=B.a.p(n,65536)}for(;q!==0;e=m){if(!(e>=0&&e<s))return A.e(d,e)
l=d[e]+q
m=e+1
r&2&&A.C(d)
d[e]=l&65535
q=B.a.p(l,65536)}},
mJ(a,b,c){var t,s,r,q=b.length
if(!(c>=0&&c<q))return A.e(b,c)
t=b[c]
if(t===a)return 65535
s=c-1
if(!(s>=0&&s<q))return A.e(b,s)
r=B.a.S((t<<16|b[s])>>>0,a)
if(r>65535)return 65535
return r},
nP(a){var t=new A.ad(u.cV)
a.K(0,new A.i_(t))
return t},
bl(a){var t=A.mk(a,null)
if(t!=null)return t
throw A.m(A.d_(a,null))},
c3(a,b,c,d){var t,s=c?J.jw(a,d):J.jv(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
c4(a,b,c){var t,s=A.d([],c.i("F<0>"))
for(t=J.ab(a);t.k();)B.c.q(s,c.a(t.gn()))
if(b)return s
s.$flags=1
return s},
af(a,b){var t,s
if(Array.isArray(a))return A.d(a.slice(0),b.i("F<0>"))
t=A.d([],b.i("F<0>"))
for(s=J.ab(a);s.k();)B.c.q(t,s.gn())
return t},
mB(a){var t
A.ce(0,"start")
t=A.mC(a,0,null)
return t},
mC(a,b,c){var t=a.length
if(b>=t)return""
return A.ml(a,b,t)},
ba(a){return new A.bX(a,A.jx(a,!1,!0,!1,!1,""))},
iC(a,b,c){var t=J.ab(b)
if(!t.k())return a
if(c.length===0){do a+=A.o(t.gn())
while(t.k())}else{a+=A.o(t.gn())
while(t.k())a=a+c+A.o(t.gn())}return a},
jD(a,b){return new A.db(a,b.gbX(),b.gc0(),b.gc_())},
jl(a,b){var t="microsecond"
if(b<0||b>999)throw A.m(A.a1(b,0,999,t,null))
if(a<-864e13||a>864e13)throw A.m(A.a1(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.m(A.aN(b,t,"Time including microseconds is outside valid range"))
return a},
lP(a,b,c,d,e,f,g,h,i){var t=A.mm(a,b,c,d,e,f,g,h,i)
if(t==null)return null
return new A.aB(A.jl(t,h),h,i)},
w(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=$.kI().bT(a)
if(d!=null){t=new A.eh()
s=d.b
if(1>=s.length)return A.e(s,1)
r=s[1]
r.toString
q=A.bl(r)
if(2>=s.length)return A.e(s,2)
r=s[2]
r.toString
p=A.bl(r)
if(3>=s.length)return A.e(s,3)
r=s[3]
r.toString
o=A.bl(r)
if(4>=s.length)return A.e(s,4)
n=t.$1(s[4])
if(5>=s.length)return A.e(s,5)
m=t.$1(s[5])
if(6>=s.length)return A.e(s,6)
l=t.$1(s[6])
if(7>=s.length)return A.e(s,7)
k=new A.ei().$1(s[7])
j=B.a.p(k,1000)
r=s.length
if(8>=r)return A.e(s,8)
i=s[8]!=null
if(i){if(9>=r)return A.e(s,9)
h=s[9]
if(h!=null){g=h==="-"?-1:1
if(10>=r)return A.e(s,10)
r=s[10]
r.toString
f=A.bl(r)
if(11>=s.length)return A.e(s,11)
m-=g*(t.$1(s[11])+60*f)}}e=A.lP(q,p,o,n,m,l,j,k%1000,i)
if(e==null)throw A.m(A.d_("Time out of range",a))
return e}else throw A.m(A.d_("Invalid date format",a))},
jk(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
lQ(a){var t=Math.abs(a),s=a<0?"-":"+"
if(t>=1e5)return s+t
return s+"0"+t},
eg(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
aC(a){if(a>=10)return""+a
return"0"+a},
jm(a,b,c){return new A.aZ(b+1000*c+864e8*a)},
b_(a){if(typeof a=="number"||A.iT(a)||a==null)return J.aM(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jJ(a)},
cU(a){return new A.cT(a)},
bM(a){return new A.ax(!1,null,null,a)},
aN(a,b,c){return new A.ax(!0,a,b,c)},
l7(a,b,c){return a},
jM(a,b){return new A.cd(null,null,!0,a,b,"Value not in range")},
a1(a,b,c,d,e){return new A.cd(b,c,!0,a,d,"Invalid value")},
iz(a,b,c){if(0>a||a>c)throw A.m(A.a1(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.m(A.a1(b,a,c,"end",null))
return b}return c},
ce(a,b){if(a<0)throw A.m(A.a1(a,0,null,b,null))
return a},
eI(a,b,c,d){return new A.d0(b,!0,a,d,"Index out of range")},
bA(a){return new A.co(a)},
jZ(a){return new A.dr(a)},
jQ(a){return new A.ci(a)},
U(a){return new A.cY(a)},
d_(a,b){return new A.eA(a,b)},
m5(a,b,c){var t,s
if(A.iX(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.d([],u.s)
B.c.q($.ai,a)
try{A.nE(a,t)}finally{if(0>=$.ai.length)return A.e($.ai,-1)
$.ai.pop()}s=A.iC(b,u.R.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
ir(a,b,c){var t,s
if(A.iX(a))return b+"..."+c
t=new A.bc(b)
B.c.q($.ai,a)
try{s=t
s.a=A.iC(s.a,a,", ")}finally{if(0>=$.ai.length)return A.e($.ai,-1)
$.ai.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
nE(a,b){var t,s,r,q,p,o,n,m=a.gt(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.o(m.gn())
B.c.q(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.e(b,-1)
s=b.pop()
if(0>=b.length)return A.e(b,-1)
r=b.pop()}else{q=m.gn();++k
if(!m.k()){if(k<=4){B.c.q(b,A.o(q))
return}s=A.o(q)
if(0>=b.length)return A.e(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gn();++k
for(;m.k();q=p,p=o){o=m.gn();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.e(b,-1)
l-=b.pop().length+2;--k}B.c.q(b,"...")
return}}r=A.o(q)
s=A.o(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.e(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.c.q(b,n)
B.c.q(b,r)
B.c.q(b,s)},
f0(a,b,c,d){var t
if(B.j===c){t=B.a.gC(a)
b=J.ar(b)
return A.fp(A.aH(A.aH($.dI(),t),b))}if(B.j===d){t=B.a.gC(a)
b=J.ar(b)
c=J.ar(c)
return A.fp(A.aH(A.aH(A.aH($.dI(),t),b),c))}t=B.a.gC(a)
b=J.ar(b)
c=J.ar(c)
d=J.ar(d)
d=A.fp(A.aH(A.aH(A.aH(A.aH($.dI(),t),b),c),d))
return d},
mg(a){var t,s,r=$.dI()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.Z)(a),++s)r=A.aH(r,J.ar(a[s]))
return A.fp(r)},
V:function V(a,b,c){this.a=a
this.b=b
this.c=c},
fH:function fH(){},
fI:function fI(){},
i_:function i_(a){this.a=a},
eZ:function eZ(a,b){this.a=a
this.b=b},
aB:function aB(a,b,c){this.a=a
this.b=b
this.c=c},
eh:function eh(){},
ei:function ei(){},
aZ:function aZ(a){this.a=a},
fL:function fL(){},
L:function L(){},
cT:function cT(a){this.a=a},
cl:function cl(){},
ax:function ax(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cd:function cd(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d0:function d0(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
db:function db(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
co:function co(a){this.a=a},
dr:function dr(a){this.a=a},
ci:function ci(a){this.a=a},
cY:function cY(a){this.a=a},
dc:function dc(){},
ch:function ch(){},
fM:function fM(a){this.a=a},
eA:function eA(a,b){this.a=a
this.b=b},
d1:function d1(){},
k:function k(){},
I:function I(a,b,c){this.a=a
this.b=b
this.$ti=c},
b8:function b8(){},
E:function E(){},
bc:function bc(a){this.a=a},
aX(a){var t
u.g.a(a)
t=a==null?B.e:a
return J.P(t,u.P)},
m9(a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="weight_g",a1="on",a2=864e8,a3=u.P,a4=a3.a(a9.h(0,"figures")),a5=A.h(a8.h(0,"today")),a6=A.aX(a9.h(0,"days")),a7=A.d([],u.X)
for(t=a6.$ti,s=new A.v(a6,a6.gj(0),t.i("v<i.E>")),r=t.i("i.E");s.k();){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,a0)!=null)a7.push(q)}p=A.iq(a7,a3)
a3=a7.length
o=a3>1?a7[a3-2]:a
a3=p==null
n=a
if(!a3&&o!=null){a7=A.h(o.h(0,a1))
m=B.a.p(A.w(A.h(p.h(0,a1))+"T00:00:00Z").O(A.w(a7+"T00:00:00Z")).a,a2)
l=A.f(p.h(0,a0))-A.f(o.h(0,a0))
if(m>0&&l>0){a7=u.t
s=A.d([l],a7)
a7=A.d([m],a7)
n=A.y(A.j(s),A.j(a7))}}if(a3)k=0
else{a7=A.h(p.h(0,a1))
k=B.a.p(A.w(a5+"T00:00:00Z").O(A.w(a7+"T00:00:00Z")).a,a2)}a7=t.i("x(i.E)")
t=t.i("A<i.E>")
j=A.af(new A.A(a6,a7.a(new A.eP(a5)),t),t.i("k.E"))
s=j.length
s=s>3?s-3:0
i=A.jS(j,s,a,A.S(j).c).bd(0)
s=new A.eT()
h=A.j7(a9,a5)
g=A.f(a4.h(0,"left"))
f=B.c.I(i,0,new A.eQ(h,g),u.S)
e=new A.A(a6,a7.a(new A.eR(a5)),t)
d=new A.A(e,t.i("x(k.E)").a(new A.eS()),t.i("A<k.E>")).gj(0)
c=s.$2(i,"feed_g")
b=s.$2(i,"feed_p")
if(a3)a7=a
else{a7=A.f(p.h(0,a0))
a7+=(n==null?0:n)*k}a3=a3?a:p.h(0,a1)
if(f>0){t=u.t
r=A.d([c],t)
t=A.d([f],t)
t=A.y(A.j(r),A.j(t))}else t=a
if(c>0&&b>0){r=u.t
q=A.d([b,1000],r)
r=A.d([c],r)
r=A.y(A.j(q),A.j(r))}else r=a
if(d>0&&g>0){q=u.t
s=A.d([s.$2(e,"dead"),1e5],q)
q=A.d([g,d],q)
q=A.y(A.j(s),A.j(q))
s=q}else s=0
return A.z(["birds",g,"avg_g",a7,"weighed_on",a3,"gain_g",n,"feed_g",t,"feed_price_p",r,"death_100k",s,"other_p",0],u.N,u.z)},
mb(b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="no_loss_price_p",a7=A.q(b5.h(0,"birds")),a8=A.q(b5.h(0,"avg_g")),a9=A.q(b5.h(0,"gain_g")),b0=A.q(b5.h(0,"feed_g")),b1=A.q(b5.h(0,"feed_price_p")),b2=A.q(b5.h(0,"price_p"))
if(a7==null||a7<1||a8==null||a9==null||b0==null||b1==null||b2==null)return null
t=A.q(b5.h(0,"death_100k"))
if(t==null)t=0
s=A.q(b5.h(0,"step_p"))
if(s==null)s=0
r=A.h(b3.h(0,"today"))
q=A.d([],u.X)
p=A.m8(b3,b4,r)
o=p===0
n=o?0:null
for(m=u.N,l=u.z,k=p==null,j=!k,i=r+"T00:00:00Z",h=1e5-t,g=u.t,f=a7,e=0,d=0,c=0,b=0,a=1;a<=7;++a){a0=a-1
a1=A.q(b5.h(0,"other_p"))
if(a1==null)a1=0
a2=b2+s*a0
if(a2<0)a2=0
a3=b2+s*a
a4=a3<0
a5=a4?0:a3
a5=A.je(a8+a9*a0,f,t,b0,b1,a9,a1,a2,a5).b
e+=a5
a2=A.d([f,h],g)
a1=A.d([1e5],g)
f=A.y(A.j(a2),A.j(a1))
if(e>c){c=e
d=a}a0=!1
if(j)if(a>=p)a0=n==null||e>b
if(a0){b=e
n=a}a0=B.d.v(A.w(i).E(864e8*a).D(),0,10)
a1=a4?0:a3
a2=!j||a<p
B.c.q(q,A.z(["day",a,"on",a0,"gain_p",a5,"sum_p",e,"avg_g",a8+a9*a,"price_p",a1,"held",a2],m,l))}j=A.d([a7*a8,b2],g)
g=A.d([1000],g)
g=A.y(A.j(j),A.j(g))
j=u.P
if(A.aw(j.a(b4.h(0,"figures")).h(0,a6))){j=B.a.A(b2,A.f(j.a(b4.h(0,"figures")).h(0,a6)))+1
if(!(j>=0&&j<3))return A.e(B.l,j)
j=B.l[j]}else j=null
return A.z(["rows",q,"best",d,"best_p",c,"held",!o,"unknown",k,"free_in",p,"best_free",n,"value_p",g,"verdict",j],m,l)},
m8(a,b,c){var t,s,r,q,p,o,n,m,l,k
for(t=A.js(A.aX(a.h(0,"holds")),null,A.h(b.h(0,"id")),c,"meat"),s=t.length,r=c+"T00:00:00Z",q=0,p=0;p<t.length;t.length===s||(0,A.Z)(t),++p){o=t[p]
n=A.h(o.h(0,"last_dose_on"))
m=A.il(A.q(o.h(0,"meat_days")),n).a
if(m==null)return null
n=A.w(m+"T00:00:00Z")
l=A.w(r)
k=B.a.p(n.b-l.b+1000*(n.a-l.a),864e8)
if(k>q)q=k}return q},
ma(a){var t,s,r,q,p,o,n
if(a.h(0,"unknown")===!0)return $.b?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09aa\u09b0 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09ac\u09a8\u09cd\u09a7, \u09a4\u09be \u099c\u09be\u09a8\u09be \u09a8\u09c7\u0987\u0964 \u0986\u0997\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09bf\u099c\u09cd\u099e\u09c7\u09b8 \u0995\u09b0\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"How long the medicine holds the sale is not known. Ask the vet first and write it down."
t=A.q(a.h(0,"best_free"))
if(t==null)return $.b?"\u0986\u0997\u09be\u09ae\u09c0 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7 \u09a8\u09be, \u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u099a\u09b2\u099b\u09c7\u0964":"No sale within 7 days, a withdrawal period is running."
if(t===0)return $.b?"\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, \u09b0\u09be\u0996\u09b2\u09c7 \u09b2\u09be\u09ad \u09ac\u09be\u09a1\u09bc\u09c7 \u09a8\u09be\u0964 \u0986\u099c \u09ac\u09c7\u099a\u09be \u09ad\u09be\u09b2\u09cb\u0964":"By this sum, keeping them brings nothing more."
s=u.j.a(a.h(0,"rows"))
r=t-1
if(!(r>=0&&r<s.length))return A.e(s,r)
q=A.f(J.K(A.S(s).i("aj<1,n<c,@>>").y[1].a(s[r]),"sum_p"))
s=u.t
if(q>0){r=A.a4(t)
p=A.d([q],s)
o=A.d([1e4],s)
o="\u09b9\u09bf\u09b8\u09be\u09ac \u09ac\u09b2\u099b\u09c7, "+r+" \u09b0\u09be\u0996\u09b2\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.aa(A.y(A.j(p),A.j(o))*1e4,!0)+" \u09ac\u09c7\u09b6\u09bf \u09a5\u09be\u0995\u09c7\u0964"
p=A.a4(t)
r=A.d([q],s)
s=A.d([1e4],s)
s="By this sum, "+p+" more leave about "+A.aa(A.y(A.j(r),A.j(s))*1e4,!0)+" more."
if($.b)s=o}else{r=A.a4(t)
p=-q
o=A.d([p],s)
n=A.d([1e4],s)
n="\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7\u09c7 "+r+" \u09aa\u09b0 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7, \u09a4\u09be\u09a4\u09c7 \u09aa\u09cd\u09b0\u09be\u09af\u09bc "+A.aa(A.y(A.j(o),A.j(n))*1e4,!0)+" \u0995\u09ae \u09a5\u09be\u0995\u09c7\u0964"
o=A.a4(t)
p=A.d([p],s)
s=A.d([1e4],s)
s="They may be sold in "+o+", and that leaves about "+A.aa(A.y(A.j(p),A.j(s))*1e4,!0)+" less."
if($.b)s=n}return s},
j7(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=u.P,h=A.a6(j,i)
for(t=A.aX(a.h(0,"days")),s=t.$ti,t=new A.v(t,t.gj(0),s.i("v<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
h.m(0,A.h(r.h(0,"on")),r)}q=A.h(a.h(0,"placed_on"))
p=A.a6(j,u.S)
o=A.f(i.a(a.h(0,"figures")).h(0,"left"))
for(j=b+"T00:00:00Z",n=0;n<=60;++n){m=B.d.v(A.w(j).E(864e8*-n).D(),0,10)
if(m===q)i=0
else i=m<q?-1:1
if(i<0)break
p.m(0,m,o)
l=h.h(0,m)
if(l==null)continue
i=new A.dV(l)
t=i.$1("dead")
s=i.$1("culled")
if(typeof t!=="number")return t.a8()
if(typeof s!=="number")return A.ao(s)
r=i.$1("sold")
if(typeof r!=="number")return A.ao(r)
k=i.$1("moved")
if(typeof k!=="number")return A.ao(k)
i=i.$1("came")
if(typeof i!=="number")return A.ao(i)
o+=t+s+r+k-i}return p},
lb(a,b){var t=A.aX(a.h(0,"past")),s=t.$ti
return A.b1(new A.A(t,s.i("x(i.E)").a(new A.dQ(b)),s.i("A<i.E>")),u.P)},
dW(a){var t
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
lf(a){var t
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
le(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=A.O(A.h(a8.h(0,"today")),-a9+1),a3=u.N,a4=u.S,a5=A.a6(a3,a4),a6=u.X,a7=A.d([],a6)
for(t=A.aX(a8.h(0,"batches")),s=t.$ti,t=new A.v(t,t.gj(0),s.i("v<i.E>")),r=u.z,q=u.P,p=u.f,o=u.g,s=s.i("i.E"),n=0;t.k();){m=t.d
if(m==null)m=s.a(m)
if(b0!=null&&!J.t(m.h(0,"id"),b0))continue
l=A.a6(a3,a4)
k=A.d([],a6)
j=o.a(m.h(0,"days"))
j=J.P(j==null?B.e:j,q)
i=j.$ti
j=new A.v(j,j.gj(0),i.i("v<i.E>"))
i=i.i("i.E")
h=0
while(j.k()){g=j.d
if(g==null)g=i.a(g)
f=A.q(g.h(0,"dead"))
if(f==null)f=0
if(f!==0){e=A.h(g.h(0,"on"))
if(e===a2)e=0
else e=e<a2?-1:1
e=e<0}else e=!0
if(e)continue
e=A.a6(a3,a4)
d=(p.b(g.h(0,"signs"))?p.a(g.h(0,"signs")):B.f).gY()
d=d.gt(d)
while(d.k()){c=d.gn()
e.m(0,A.h(c.a),A.f(c.b))}b=f-new A.b4(e,e.$ti.i("b4<2>")).I(0,0,new A.dR(),a4)
if(b>0){d=e.h(0,"unknown")
e.m(0,"unknown",(d==null?0:d)+b)}e.K(0,new A.dS(l))
B.c.q(k,A.z(["on",g.h(0,"on"),"dead",f,"signs",e],a3,r))
h+=f}if(h===0)continue
l.K(0,new A.dT(a5))
n+=h
B.c.q(a7,A.z(["batch_id",m.h(0,"id"),"dead",h,"signs",l,"days",k],a3,r))}a4=a5.$ti.i("ae<1,2>")
a=A.af(new A.ae(a5,a4),a4.i("k.E"))
B.c.a0(a,new A.dU())
a4=A.d([],u.d)
for(a6=a.length,t=u.O,s=n>0,q=u.t,a0=0;a0<a.length;a.length===a6||(0,A.Z)(a),++a0){a1=a[a0]
p=a1.b
if(s){o=A.d([p,1000],q)
m=A.d([n],q)
m=A.y(A.j(o),A.j(m))
o=m}else o=null
a4.push(A.z(["sign",a1.a,"n",p,"x10",o],a3,t))}return A.z(["dead",n,"signs",a4,"sheds",a7],a3,r)},
lc(a){var t
switch(a){case"huddled":t=B.dG
break
case"far":t=B.ck
break
case"side":t=B.cv
break
default:t=B.bP
break}return t},
j6(a){var t
switch(a){case"huddled":t=$.b?"\u0997\u09be\u09a6\u09be\u0997\u09be\u09a6\u09bf \u0995\u09b0\u09c7 \u0986\u099b\u09c7":"Huddled together"
break
case"far":t=$.b?"\u09a4\u09be\u09aa \u09a5\u09c7\u0995\u09c7 \u09a6\u09c2\u09b0\u09c7 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Far from the heat"
break
case"side":t=$.b?"\u098f\u0995 \u09aa\u09be\u09b6\u09c7 \u099c\u09a1\u09bc\u09cb":"All on one side"
break
default:t=$.b?"\u09b8\u09ae\u09be\u09a8 \u099b\u09a1\u09bc\u09be\u09a8\u09cb":"Spread evenly"
break}return t},
ld(a){var t
switch(a){case"huddled":t=$.b?"\u09a0\u09be\u09a8\u09cd\u09a1\u09be \u09b2\u09be\u0997\u099b\u09c7\u0964 \u09a4\u09be\u09aa \u09ac\u09be\u09a1\u09bc\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a8\u09be\u09ae\u09be\u09a8\u0964":"They are cold. More heat, or the brooder lower."
break
case"far":t=$.b?"\u09ac\u09c7\u09b6\u09bf \u0997\u09b0\u09ae\u0964 \u09a4\u09be\u09aa \u0995\u09ae\u09be\u09a8 \u09ac\u09be \u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a4\u09c1\u09b2\u09c1\u09a8\u0964":"Too warm. Less heat, or the brooder higher."
break
case"side":t=$.b?"\u098f\u0995 \u09a6\u09bf\u0995 \u09a5\u09c7\u0995\u09c7 \u09ac\u09be\u09a4\u09be\u09b8 \u0986\u09b8\u099b\u09c7, \u09ac\u09be \u0986\u09b2\u09cb \u09b8\u09ae\u09be\u09a8 \u09a8\u09af\u09bc\u0964 \u09aa\u09b0\u09cd\u09a6\u09be \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"A draught, or uneven light. See to the curtains."
break
default:t=$.b?"\u09a4\u09be\u09aa \u09a0\u09bf\u0995 \u0986\u099b\u09c7\u0964":"The warmth is right."
break}return t},
mv(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=u.P,c=d.a(a3.h(0,"figures")),b=A.f(c.h(0,"placed")),a=A.aX(a2.h(0,"past")),a0=a.$ti,a1=a0.i("A<i.E>")
a1=A.jT(new A.A(a,a0.i("x(i.E)").a(new A.ff(a3)),a1),5,a1.i("k.E"))
t=A.af(a1,A.H(a1).i("k.E"))
s=new A.fj()
a=u.X
r=A.d([],a)
for(a0=u.N,a1=u.z,q=u.S,p=u.t,o=0;o<6;++o){n=B.bT[o]
m=n.a
l=n.b
k=s.$2(c,m)
if(k==null)continue
n=A.d([],p)
for(j=t.length,i=0;i<t.length;t.length===j||(0,A.Z)(t),++i){h=s.$2(d.a(t[i].h(0,"figures")),m)
if(h!=null)n.push(h)}if(n.length===0)g=null
else{j=A.d([B.c.I(n,0,new A.fg(),q)],p)
n=A.d([n.length],p)
g=A.y(A.j(j),A.j(n))}B.c.q(r,A.z(["key",m,"value",k,"before",g,"better",g==null||l==null||g===k?null:k<g===l],a0,a1))}d=u.f
d=(d.b(c.h(0,"costs_p"))?d.a(c.h(0,"costs_p")):B.f).gY().a7(0,new A.fh())
f=A.af(d,d.$ti.i("k.E"))
B.c.a0(f,new A.fi())
d=t.length
a=A.d([],a)
for(q=f.length,o=0;o<f.length;f.length===q||(0,A.Z)(f),++o){e=f[o]
n=A.f(e.b)
j=A.f(c.h(0,"cost_p"))
if(j>0){h=A.d([n,1000],p)
j=A.d([j],p)
j=A.y(A.j(h),A.j(j))}else j=null
a.push(A.z(["kind",e.a,"p",n,"x10",j],a0,a1))}return A.z(["lines",r,"earlier",d,"costs",a,"next",A.mu(a3,r,b)],a0,a1)},
jN(a){var t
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
fk(a,b){var t,s,r=null
A:{if("profit_each_p"===a||"cost_per_kg_p"===a){t=A.aa(b,!1)
break A}if("fcr_x100"===a){t=A.a9(b,2,r)
s=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
s=t+" "+s
t=s
break A}if("death_x10"===a){t=A.a9(b,1,r)+"%"
break A}if("age_days"===a){t=A.a4(b)
break A}if("gain_x10"===a){t=A.a9(b,1,r)
s=$.b?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
s=t+" "+s
t=s
break A}t=A.r(A.u(b),r)
break A}return t},
mu(a,b,c){var t,s,r="fcr_x100",q=u.P.a(a.h(0,"figures")),p=A.d([],u.s),o=new A.fd(b),n=u.f
n=(n.b(q.h(0,"signs"))?n.a(q.h(0,"signs")):B.f).gY().a7(0,new A.fb())
t=A.af(n,n.$ti.i("k.E"))
B.c.a0(t,new A.fc())
if(o.$1("death_x10")){if(t.length===0)n=$.b?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf, \u0986\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3 \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987\u0964 \u09aa\u09b0\u09c7\u09b0 \u09ac\u09cd\u09af\u09be\u099a\u09c7 \u0995\u09c0 \u09a6\u09c7\u0996\u09c7 \u09ae\u09b0\u099b\u09c7 \u09a4\u09be \u09b2\u09bf\u0996\u09c1\u09a8\u0964":"More died than before, and no signs were written. Write them in the next batch."
else{n="\u09ae\u09c3\u09a4\u09cd\u09af\u09c1 \u0986\u0997\u09c7\u09b0 \u099a\u09c7\u09af\u09bc\u09c7 \u09ac\u09c7\u09b6\u09bf\u0964 \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7: "+A.dW(A.o(B.c.gaa(t).a))+" ("+A.r(A.u(A.f(B.c.gaa(t).b)),null)+"\u099f\u09bf)\u0964"
s="More died than before. Seen most: "+A.dW(A.o(B.c.gaa(t).a)).toLowerCase()+" ("+A.o(B.c.gaa(t).b)+")."
n=$.b?n:s}B.c.q(p,n)}if(o.$1(r))B.c.q(p,$.b?"\u09e7 \u0995\u09c7\u099c\u09bf \u0993\u099c\u09a8\u09c7 \u0996\u09be\u09a6\u09cd\u09af \u09ac\u09c7\u09b6\u09bf \u09b2\u09c7\u0997\u09c7\u099b\u09c7\u0964 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09be\u09a4\u09cd\u09b0\u09c7\u09b0 \u0989\u099a\u09cd\u099a\u09a4\u09be, \u0985\u09aa\u099a\u09af\u09bc \u0986\u09b0 \u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8 \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram took more feed. Look at the height of the feeders, at waste, and weigh more often.")
if(o.$1("cost_per_kg_p")&&!o.$1(r))B.c.q(p,$.b?"\u09e7 \u0995\u09c7\u099c\u09bf\u09b0 \u0996\u09b0\u099a \u09ac\u09c7\u09a1\u09bc\u09c7\u099b\u09c7, \u0995\u09bf\u09a8\u09cd\u09a4\u09c1 \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09aa\u09b0\u09bf\u09ae\u09be\u09a3 \u09ac\u09be\u09a1\u09bc\u09c7\u09a8\u09bf\u0964 \u09ac\u09be\u099a\u09cd\u099a\u09be, \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u09a6\u09be\u09ae \u0986\u09b0 \u0985\u09a8\u09cd\u09af \u0996\u09b0\u099a \u09ae\u09bf\u09b2\u09bf\u09af\u09bc\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8\u0964":"One kilogram cost more, though not for more feed. Compare the price of chicks, of feed and the other costs.")
o=A.q(q.h(0,"missing_days"))
if((o==null?0:o)>0)B.c.q(p,$.b?"\u0995\u09bf\u099b\u09c1 \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09b9\u09af\u09bc\u09a8\u09bf, \u09a4\u09be\u0987 \u09ab\u09b2 \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995\u0964":"Some days were not written, so the figures are estimates.")
return p},
lO(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h=u.N,g=A.a6(h,u.D)
for(t=A.aX(a.h(0,"past")),s=t.$ti,r=s.i("x(i.E)").a(new A.e5(c)),t=t.gt(t),s=new A.au(t,r,s.i("au<i.E>")),r=b==="hatchery",q=u.P,p=u.X;s.k();){o=t.gn()
n=r?A.B(o.h(0,"hatchery_id")):A.lN(a,o)
if(n!=null){m=g.h(0,n)
if(m==null){m=A.d([],p)
g.m(0,n,m)}J.j4(m,q.a(o.h(0,"figures")))}}l=new A.ed(b,a)
k=new A.eb()
t=A.d([],p)
for(s=new A.ae(g,g.$ti.i("ae<1,2>")).gt(0),r=u.z;s.k();){j=s.d
q=l.$1(j.a)
if(q==null)q=$.b?"\u09a8\u09be\u09ae \u09a8\u09c7\u0987":"No name"
p=j.b
o=J.J(p)
t.push(A.z(["name",q,"batches",o.gj(p),"enough",o.gj(p)>=3,"fcr_x100",k.$2(p,new A.e6()),"death_x10",k.$2(p,new A.e7()),"profit_each_p",k.$2(p,new A.e8())],h,r))}s=u.dq
i=A.af(new A.A(t,u.h1.a(new A.e9()),s),s.i("k.E"))
B.c.a0(t,new A.ea(new A.ef()))
return A.z(["rows",t,"enough",i.length>=2,"least",3],h,r)},
lN(a,b){var t,s,r,q,p,o,n,m=u.P,l=m.a(b.h(0,"figures")).h(0,"feeds"),k=A.a6(u.N,u.S)
if(!u.f.b(l))return null
for(t=l.gY(),t=t.gt(t),s=u.g;t.k();){r=t.gn()
q=s.a(a.h(0,"items"))
q=J.P(q==null?B.e:q,m)
p=q.$ti
o=A.b1(new A.A(q,p.i("x(i.E)").a(new A.e3(r)),p.i("A<i.E>")),m)
if(o==null)continue
q=o.h(0,"maker")
n=A.h(q==null?o.h(0,"name"):q)
q=k.h(0,n)
if(q==null)q=0
k.m(0,n,q+A.f(r.b))}return k.a===0?null:new A.ae(k,k.$ti.i("ae<1,2>")).aK(0,new A.e4()).a},
la(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.aX(a.h(0,"past")),k=l.$ti,j=k.i("A<i.E>")
j=A.jT(new A.A(l,k.i("x(i.E)").a(new A.dL(d)),j),5,j.i("k.E"))
k=A.H(j)
k=A.jB(j,k.i("n<c,@>(k.E)").a(new A.dM()),k.i("k.E"),u.P)
t=A.af(k,A.H(k).i("k.E"))
s=new A.dO()
if(c==null){l=A.S(t)
r=s.$1(new A.as(t,l.i("a(1)").a(new A.dN()),l.i("as<1,a>")))}else r=c
l=u.t
k=A.d([],l)
for(j=t.length,q=0;q<t.length;t.length===j||(0,A.Z)(t),++q){p=t[q]
if(A.aw(p.h(0,"cost_p"))&&A.f(p.h(0,"placed"))>0){o=A.d([A.f(p.h(0,"cost_p"))],l)
n=A.d([A.f(p.h(0,"placed"))],l)
k.push(A.y(A.j(o),A.j(n)))}}m=s.$1(k)
l=t.length
k=r==null
j=k?null:A.O(e,-r)
k=!k&&B.d.A(A.O(e,-r),A.h(a.h(0,"today")))<0
return A.z(["days",r,"batches",l,"place_on",j,"late",k,"each_p",m,"cost_p",m==null?null:m*b],u.N,u.z)},
l9(a){var t,s,r,q,p,o,n,m,l=B.a.p(B.a.p(A.w(a+"T00:00:00Z").O(A.w("0622-07-19T00:00:00Z")).a,864e8)*1e4,3543671),k=u.X,j=A.d([],k)
for(t=l+3,s=u.N,r=u.z,q=l;q<=t;++q)for(p=0;p<3;++p){o=B.dN[p]
j.push(A.z(["what",o.a,"on",A.jf(o.c,o.b,q)],s,r))}n=A.O(a,540)
k=A.d([],k)
for(t=j.length,p=0;p<j.length;j.length===t||(0,A.Z)(j),++p){m=j[p]
o=A.h(m.h(0,"on"))
if(o===a)o=0
else o=o<a?-1:1
if(o>0){o=A.h(m.h(0,"on"))
if(o===n)o=0
else o=o<n?-1:1
o=o<=0}else o=!1
if(o){o=A.d8(s,r)
o.J(0,m)
o.m(0,"name",A.l8(A.h(m.h(0,"what"))))
k.push(o)}}return k},
l8(a){var t
switch(a){case"ramadan":t=$.b?"\u09b0\u09ae\u099c\u09be\u09a8 \u09b6\u09c1\u09b0\u09c1":"Ramadan begins"
break
case"fitr":t=$.b?"\u0988\u09a6\u09c1\u09b2 \u09ab\u09bf\u09a4\u09b0":"Eid al-Fitr"
break
default:t=$.b?"\u0988\u09a6\u09c1\u09b2 \u0986\u099c\u09b9\u09be":"Eid al-Adha"
break}return t},
eP:function eP(a){this.a=a},
eT:function eT(){},
eU:function eU(a){this.a=a},
eQ:function eQ(a,b){this.a=a
this.b=b},
eR:function eR(a){this.a=a},
eS:function eS(){},
dV:function dV(a){this.a=a},
dQ:function dQ(a){this.a=a},
dR:function dR(){},
dS:function dS(a){this.a=a},
dT:function dT(a){this.a=a},
dU:function dU(){},
ff:function ff(a){this.a=a},
fj:function fj(){},
fg:function fg(){},
fh:function fh(){},
fi:function fi(){},
fd:function fd(a){this.a=a},
fe:function fe(a){this.a=a},
fb:function fb(){},
fc:function fc(){},
e5:function e5(a){this.a=a},
ed:function ed(a,b){this.a=a
this.b=b},
ee:function ee(a){this.a=a},
eb:function eb(){},
ec:function ec(){},
e6:function e6(){},
e7:function e7(){},
e8:function e8(){},
e9:function e9(){},
ef:function ef(){},
ea:function ea(a){this.a=a},
e3:function e3(a){this.a=a},
e4:function e4(){},
dL:function dL(a){this.a=a},
dM:function dM(){},
dO:function dO(){},
dP:function dP(){},
dN:function dN(){},
j(a){return B.c.I(a,$.bL(),new A.dX(),u._)},
y(a,b){var t=a.gaM(0),s=b.gaM(0),r=a.a?a.X(0):a,q=b.a?b.X(0):b,p=$.j3()
return t*s*r.a9(0,p).a8(0,q).S(0,q.a9(0,p)).af(0)},
bp(a){return J.ij(a,0,new A.dY(),u.S)},
ll(a,b,c,d,e){return A.f(d)-A.f(b)-A.f(a)-A.f(e)-A.f(c)},
lx(a,b){return A.f(b)*A.f(a)},
lu(a,b){var t,s
A.f(a)
A.f(b)
if(b>0){t=u.t
s=A.d([a,100],t)
t=A.d([b],t)
t=A.y(A.j(s),A.j(t))}else t=null
return t},
jd(a,b,c,d){var t,s
A.f(c)
A.f(d)
A.f(a)
A.f(b)
if(c>0&&a>0&&b>0){t=u.t
s=A.d([10,d,d],t)
t=A.d([c,a,b],t)
t=A.y(A.j(s),A.j(t))}else t=null
return t},
ln(a,b){var t,s
A.f(a)
A.f(b)
if(b>0){t=u.t
s=A.d([a,1000],t)
t=A.d([b],t)
t=A.y(A.j(s),A.j(t))}else t=null
return t},
lB(a,b){var t=B.a.A(A.f(b),A.f(a))+1
if(!(t>=0&&t<3))return A.e(B.l,t)
return B.l[t]},
je(a,b,c,d,e,f,g,h,i){var t,s
A.f(b)
A.f(a)
A.f(f)
A.f(d)
A.f(e)
A.f(g)
A.f(c)
A.f(h)
t=u.t
s=A.y(A.j(A.d([b,1e5-c,a+f,A.f(i)],t)).a2(0,A.j(A.d([b,1e5,a,h],t))).a2(0,A.j(A.d([b,1e5,d,e],t))).a2(0,A.j(A.d([g,1e8],t))),A.dv(1e8))
return new A.cz(s>0?"keep":"sell",s)},
lk(a,b,c,d,e){var t,s,r,q,p,o=A.S(e),n=o.i("a(1)")
o=o.i("as<1,a>")
t=A.bp(new A.as(e,n.a(new A.dZ()),o))
s=A.bp(new A.as(e,n.a(new A.e_()),o))
o=A.bp(new A.as(e,n.a(new A.e0()),o))
n=t>0
if(n){r=u.t
q=A.d([c,100],r)
r=A.d([t],r)
r=A.y(A.j(q),A.j(r))}else r=null
q=A.jd(a,c,d,t)
if(n){n=u.t
p=A.d([b,1000],n)
n=A.d([t],n)
n=A.y(A.j(p),A.j(n))}else n=null
return new A.cI([o,n,q,r,s,s-b,t])},
lw(a,b){var t,s
A.f(a)
A.f(b)
if(b>0){t=u.t
s=A.d([a,1000],t)
t=A.d([b],t)
t=A.y(A.j(s),A.j(t))}else t=null
return t},
lv(a,b,c,d){var t,s
A.f(d)
A.f(b)
A.f(c)
A.f(a)
if(a>0){t=u.t
s=A.d([d,b,c],t)
t=A.d([1000,a],t)
t=A.y(A.j(s),A.j(t))}else t=null
return t},
ik(a,b,c,d){var t,s
A.f(a)
A.f(b)
A.f(c)
A.f(d)
if(a>0){t=u.t
s=A.d([b+c+d],t)
t=A.d([a],t)
t=A.y(A.j(s),A.j(t))}else t=null
return t},
jh(a,b,c,d){var t,s
A.f(a)
A.f(c)
A.f(d)
A.f(b)
t=a>c?a-c:0
s=u.t
t=A.d([t,b,12],s)
s=A.d([d,365],s)
return A.y(A.j(t),A.j(s))},
lz(a,b){var t,s
A.f(a)
A.f(b)
if(b>0){t=u.t
s=A.d([a,1000],t)
t=A.d([b],t)
t=A.y(A.j(s),A.j(t))}else t=null
return t},
jc(a,b,c,d){A.f(b)
A.f(d)
A.f(a)
A.f(c)
if(d<=c)return 0
return b>d?B.a.S((d-c)*a+b-d-1,b-d):null},
lt(a,b,c,d){var t,s
A.f(b)
A.f(a)
A.f(d)
t=u.t
s=A.d([A.f(c)-a,d],t)
t=A.d([10],t)
return b+A.y(A.j(s),A.j(t))},
lm(a,b,c,d){var t,s
A.h(d)
A.f(a)
A.f(c)
A.f(b)
t=A.O(d,a)
s=A.O(d,c-b)
return new A.cE(A.O(d,c),s,t)},
ly(a,b,c,d){var t
A.h(a)
A.B(c)
A.h(d)
A.f(b)
t=B.a.p(A.w((c==null?d:c)+"T00:00:00Z").O(A.w(a+"T00:00:00Z")).a,864e8)
return new A.cB(t>b?t-b:0,t)},
jg(a,b,c){var t
A.h(c)
A.f(a)
t=B.a.p(A.w(A.h(b)+"T00:00:00Z").O(A.w(c+"T00:00:00Z")).a,864e8)
return A.O(c,(t<=0?1:B.a.S(t+a-1,a))*a)},
lC(a,b){var t,s
A.h(b)
t=A.f(a)+720
s=A.O(b,B.a.p(t,1440))
return new A.cC(B.a.u(t,1440),s)},
lE(a,b){var t,s
A.f(a)
t=u.t
s=A.d([a,a,A.f(b),45359237],t)
t=A.d([491611920],t)
return A.y(A.j(s),A.j(t))},
lq(a,b,c){var t,s
A.f(b)
A.f(c)
A.f(a)
if(a>0){t=u.t
s=A.d([c-b],t)
t=A.d([a],t)
t=A.y(A.j(s),A.j(t))}else t=null
return t},
jf(a,b,c){A.f(c)
A.f(b)
A.f(a)
return A.O("1970-01-01",B.a.p(11*c+3,30)+354*c+30*b-B.a.p(b-1,2)+a+1948055-2440588)},
lr(a,b){var t
A.f(b)
A.f(a)
if(a>0)t=B.a.S(b>0?b:0,a)
else t=null
return t},
lj(a,b){var t=u.t,s=A.d([A.f(b),A.f(a)],t)
t=A.d([1000],t)
return A.y(A.j(s),A.j(t))},
lo(a,b,c){var t,s,r,q
A.f(a)
A.f(b)
A.f(c)
t=b-a
s=a>0
if(s){r=u.t
q=A.d([t,1000],r)
r=A.d([a],r)
r=A.y(A.j(q),A.j(r))}else r=null
if(s&&c>0){s=u.t
q=A.d([t,365,100],s)
s=A.d([a,c],s)
s=A.y(A.j(q),A.j(s))}else s=null
return new A.cF(t,r,s)},
lD(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.bp(b)
if(e<=0||B.c.ad(b,new A.e1()))return null
t=a<0?-1:1
s=Math.abs(a)
r=A.dv(s)
q=A.dv(e)
p=u.t
o=A.d([],p)
n=A.d([],p)
for(m=b.length,l=q.c===0,k=q.a,j=0;j<b.length;b.length===m||(0,A.Z)(b),++j){i=r.a9(0,A.dv(b[j]))
if(l)A.a_(B.m)
B.c.q(o,i.aq(q).af(0))
h=i.aZ(q)
if(h.a)h=k?h.a2(0,q):h.a8(0,q)
B.c.q(n,h.af(0))}m=A.d([],p)
for(g=0;g<b.length;++g)m.push(g)
B.c.a0(m,new A.e2(n))
f=s-A.bp(o)
for(g=0;g<f;++g){if(!(g<m.length))return A.e(m,g)
s=m[g]
if(!(s<o.length))return A.e(o,s)
B.c.m(o,s,o[s]+1)}s=A.d([],p)
for(p=o.length,j=0;j<o.length;o.length===p||(0,A.Z)(o),++j)s.push(o[j]*t)
return s},
il(a,b){var t
A.h(b)
A.q(a)
if(a==null)t=new A.bD(null,null,!1)
else{t=A.O(b,a)
t=new A.bD(A.O(b,a+1),t,!0)}return t},
lA(a,b,c){A.h(c)
A.h(b)
A.q(a)
return a==null||B.d.A(c,A.O(b,a))<=0},
ji(a,b,c){var t,s,r,q=u.gU,p=A.af(new A.b7(a,q),q.i("k.E")),o=p.length<7,n=A.bp(p)
q=p.length
if(q<3||n<=0)return new A.bE([null,null,o,"none"])
t=c*q-n
q=u.t
s=A.d([n],q)
r=A.d([p.length],q)
r=A.y(A.j(s),A.j(r))
s=A.d([t,1000],q)
q=A.d([n],q)
q=A.y(A.j(s),A.j(q))
if(Math.abs(t)*100>=n*b)s=t<0?"low":"high"
else s="none"
return new A.bE([r,q,o,s])},
lp(a,b,c,d,e){var t
A.f(a)
A.q(b)
A.q(c)
A.q(e)
A.q(d)
if(!(b!=null&&a>b))t=c!=null&&e!=null&&d!=null&&c*e*1e6<a*d*9290304
else t=!0
return t},
lG(a,b,c,d){var t
A.f(c)
A.q(d)
A.f(b)
A.f(a)
t=!1
if(d!=null)if(c>=a)t=c>=(d<1?1:d)*b
return t},
O(a,b){return B.d.v(A.w(a+"T00:00:00Z").E(A.jm(b,0,0).a).D(),0,10)},
li(a,b){A.h(b)
return B.a.p(A.w(A.h(a)+"T00:00:00Z").O(A.w(b+"T00:00:00Z")).a,864e8)},
ls(a){var t=(A.f(a)+21600)*1000
if(t<-864e13||t>864e13)A.a_(A.a1(t,-864e13,864e13,"millisecondsSinceEpoch",null))
return B.d.v(new A.aB(t,0,!0).D(),0,10)},
lF(a,b){A.f(b)
A.f(a)
return b>a?b:a},
dX:function dX(){},
dY:function dY(){},
dZ:function dZ(){},
e_:function e_(){},
e0:function e0(){},
e1:function e1(){},
e2:function e2(a){this.a=a},
jn(a){var t
switch(a){case"cracked":t=$.b?"\u09ab\u09be\u099f\u09be":"Cracked"
break
case"small":t=$.b?"\u099b\u09cb\u099f":"Small"
break
case"dirty":t=$.b?"\u09a8\u09cb\u0982\u09b0\u09be":"Dirty"
break
default:t=$.b?"\u09ad\u09be\u09b2\u09cb":"Good"
break}return t},
im(a){return J.P(u.j.a(a.h(0,"days")),u.P)},
io(a,b){var t=A.q(a.h(0,b))
return t==null?0:t},
lW(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="eggs",g=A.j7(a,b),f=A.q(u.P.a(a.h(0,"figures")).h(0,"lay_hens"))
if(f==null)f=0
t=A.d([],u.X)
for(s=A.im(a),r=s.$ti,s=new A.v(s,s.gj(0),r.i("v<i.E>")),r=r.i("i.E"),q=u.N,p=u.z,o=f>0,n=u.t;s.k();){m=s.d
if(m==null)m=r.a(m)
l=A.q(m.h(0,h))
if((l==null?0:l)>0){l=m.h(0,"on")
k=m.h(0,h)
j=A.q(m.h(0,h))
if(j==null)j=0
i=g.h(0,m.h(0,"on"))
if(i==null)i=0
if(i>0){j=A.d([j,1000],n)
i=A.d([i],n)
i=A.y(A.j(j),A.j(i))
j=i}else j=null
m=A.q(m.h(0,h))
if(m==null)m=0
if(o){m=A.d([m,1000],n)
i=A.d([f],n)
i=A.y(A.j(m),A.j(i))
m=i}else m=null
t.push(A.z(["on",l,"eggs",k,"alive_x10",j,"start_x10",m],q,p))}}return t},
lX(a,b){var t,s,r,q,p,o,n,m,l,k,j=u.S
j=A.a6(j,j)
t=b==null?null:b.h(0,"days")
s=u.g
s.a(t)
if(t==null)t=B.e
t=J.P(t,u.f)
r=t.$ti
t=new A.v(t,t.gj(0),r.i("v<i.E>"))
r=r.i("i.E")
while(t.k()){q=t.d
if(q==null)q=r.a(q)
if(q.h(0,"lay_x10")!=null)j.m(0,B.a.p(A.f(q.h(0,"day")),7),A.f(q.h(0,"lay_x10")))}t=A.d([],u.X)
s=s.a(a.h(0,"lay_weeks"))
if(s==null)s=B.e
s=J.P(s,u.P)
r=s.$ti
s=new A.v(s,s.gj(0),r.i("v<i.E>"))
q=u.N
p=u.z
r=r.i("i.E")
o=u.t
while(s.k()){n=s.d
if(n==null)n=r.a(n)
m=n.h(0,"week")
l=A.f(n.h(0,"eggs"))
k=A.f(n.h(0,"hen_days"))
if(k>0){l=A.d([l,1000],o)
k=A.d([k],o)
k=A.y(A.j(l),A.j(k))
l=k}else l=null
t.push(A.z(["week",m,"x10",l,"standard_x10",j.h(0,n.h(0,"week"))],q,p))}return t},
lR(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h="feed_p",g=u.P.a(a.h(0,"figures")),f=u.f,e=f.b(a.h(0,"plan"))?f.a(a.h(0,"plan")):B.f,d=A.B(g.h(0,"lay_from"))
if(d==null||g.h(0,"cost_p")==null)return null
t=A.O(b,-29)
s=B.d.A(d,t)>0?d:t
f=A.im(a)
r=f.$ti
q=r.i("A<i.E>")
p=A.af(new A.A(f,r.i("x(i.E)").a(new A.ej(s)),q),q.i("k.E"))
f=new A.ek(p)
o=f.$1("eggs")
n=B.a.p(A.w(b+"T00:00:00Z").O(A.w(s+"T00:00:00Z")).a,864e8)+1
m=A.q(e.h(0,"lay_months"))
l=A.q(g.h(0,"rear_p"))
if(l==null)l=0
if(m==null)k=null
else{r=A.q(e.h(0,"end_p"))
k=A.jh(l,n,r==null?0:r,m)}r=f.$1(h)
q=f.$1("other_p")
j=f.$1(h)
i=f.$1("other_p")
return A.z(["days",n,"eggs",o,"feed_p",r,"other_p",q,"rear_p",k,"rear_all_p",l,"each_p",A.ik(o,j,i,k==null?0:k),"feed_each_p",A.ik(o,f.$1(h),0,0)],u.N,u.z)},
lV(a){var t,s,r,q,p,o,n,m,l,k,j=u.P,i=j.a(a.h(0,"figures")).h(0,"egg_store"),h=A.d([],u.X),g=u.f
if(!g.b(i))return h
for(t=u.j,s=u.N,r=u.z,q=0;q<4;++q){p=B.w[q]
o=A.q(i.h(0,p))
if(o==null)o=0
for(n=J.P(t.a(a.h(0,"days")),j),m=n.$ti.i("bb<i.E>"),n=new A.bb(n,m),n=new A.v(n,n.gj(0),m.i("v<X.E>")),m=m.i("X.E");n.k();){l=n.d
if(l==null)l=m.a(l)
if(o<=0)break
k=A.q((g.b(l.h(0,"grades"))?g.a(l.h(0,"grades")):B.f).h(0,p))
if(k==null)k=0
if(k<=0)continue
l=l.h(0,"on")
B.c.q(h,A.z(["grade",p,"on",l,"n",k<o?k:o],s,r))
o-=k}if(o>0)B.c.q(h,A.z(["grade",p,"on",null,"n",o],s,r))}B.c.a0(h,new A.es())
return h},
lS(a,b,c){var t,s,r,q,p,o,n
if(c==null||c<1)return null
t=new A.em(b,a)
s=t.$3$times(0,"eggs",100)
r=t.$3$times(28,"eggs",100)
q=t.$2(0,"feed_p")
if(s==null||q==null)return null
t=u.t
p=A.d([q,100],t)
o=A.d([c],t)
n=A.y(A.j(p),A.j(o))
o=A.d([s,c],t)
t=A.d([100],t)
t=A.y(A.j(o),A.j(t))
o=r==null
if(o&&s>n)p=null
else p=A.jc(28,o?s:r,n,s)
return A.z(["eggs_x100",s,"need_x100",n,"feed_p",q,"income_p",t,"known",!o,"days",p],u.N,u.z)},
lT(a,b){var t,s,r=A.q(a.h(0,"days"))
if(r===0)return $.b?"\u098f\u0996\u09a8\u0987 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09b8\u09ae\u09be\u09a8 \u09ac\u09be \u09a8\u09bf\u099a\u09c7\u0964 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09a5\u09be \u09ad\u09be\u09ac\u09be\u09b0 \u09b8\u09ae\u09af\u09bc\u0964":"The eggs already bring no more than the feed costs. Time to think of selling the hens."
if(r==null){if(a.h(0,"known")===!0)t=$.b?"\u09a1\u09bf\u09ae \u0995\u09ae\u099b\u09c7 \u09a8\u09be, \u0986\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u098f\u0996\u09a8 \u09ac\u09be\u09a4\u09bf\u09b2\u09c7\u09b0 \u0995\u09be\u09b0\u09a3 \u09a8\u09c7\u0987\u0964":"The laying is not falling and pays the feed. No reason to sell the hens now."
else t=$.b?"\u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u0993\u09aa\u09b0\u09c7\u0964 \u0995\u09a4 \u09a6\u09bf\u09a8 \u09a5\u09be\u0995\u09ac\u09c7 \u09a4\u09be \u09ac\u09b2\u09a4\u09c7 \u0986\u09b0\u0993 \u099a\u09be\u09b0 \u09b8\u09aa\u09cd\u09a4\u09be\u09b9\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09be\u0997\u09ac\u09c7\u0964":"The eggs pay the feed. For how long can be said after four more weeks."
return t}if(r>365)t=$.b?"\u098f\u0995 \u09ac\u099b\u09b0\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7 \u09a8\u09be\u0964":"It stays above the cost of feed for more than a year."
else{t="\u098f\u09ad\u09be\u09ac\u09c7 \u0995\u09ae\u09b2\u09c7 "+A.Y(A.O(b,r))+"-\u098f\u09b0 \u09a6\u09bf\u0995\u09c7 \u09a1\u09bf\u09ae\u09c7\u09b0 \u0986\u09af\u09bc \u0996\u09be\u09a6\u09cd\u09af\u09c7\u09b0 \u0996\u09b0\u099a\u09c7\u09b0 \u09a8\u09bf\u099a\u09c7 \u09a8\u09be\u09ae\u09ac\u09c7\u0964"
s="Falling like this, the eggs stop paying the feed around "+A.Y(A.O(b,r))+"."
t=$.b?t:s}return t},
lU(a,b){var t,s,r,q,p,o="placed_on",n=null,m=a.h(0,"plan"),l=A.h(a.h(0,o)),k=B.a.p(A.w(b+"T00:00:00Z").O(A.w(l+"T00:00:00Z")).a,864e8)
l=u.f
if(l.b(m)){t=u.g.a(m.h(0,"light"))
if(t==null)t=B.e}else t=B.e
t=A.af(J.P(t,l),l)
B.c.a0(t,new A.ep())
if(t.length===0)return n
s=A.S(t)
r=s.i("x(1)")
s=s.i("A<1>")
q=A.iq(new A.A(t,r.a(new A.eq(k)),s),l)
p=A.b1(new A.A(t,r.a(new A.er(k)),s),l)
l=q==null?n:q.h(0,"min")
t=p==null
s=t?n:p.h(0,"min")
return A.z(["now_min",l,"next_min",s,"next_on",t?n:A.O(A.h(a.h(0,o)),A.f(p.h(0,"day")))],u.N,u.z)},
ip(a){var t,s,r=B.a.u(a,60)
if(r===0){r=B.a.p(a,60)
t=A.r(A.u(r),null)+" \u0998\u09a3\u09cd\u099f\u09be"
r=""+r+" hours"
if($.b)r=t}else{t=B.a.p(a,60)
s=A.r(A.u(t),null)+" \u0998\u09a3\u09cd\u099f\u09be "+A.r(A.u(r),null)+" \u09ae\u09bf\u09a8\u09bf\u099f"
r=""+t+" h "+r+" min"
if($.b)r=s}return r},
jp(a){var t
switch(a){case"hen":t=$.b?"\u09ae\u09c1\u09b0\u0997\u09bf":"Hen"
break
case"duck":t=$.b?"\u09b9\u09be\u0981\u09b8":"Duck"
break
case"quail":t=$.b?"\u0995\u09cb\u09af\u09bc\u09c7\u09b2":"Quail"
break
default:t=$.b?"\u0985\u09a8\u09cd\u09af \u09aa\u09be\u0996\u09bf":"Other birds"
break}return t},
ej:function ej(a){this.a=a},
ek:function ek(a){this.a=a},
el:function el(a){this.a=a},
es:function es(){},
em:function em(a,b){this.a=a
this.b=b},
en:function en(a,b,c){this.a=a
this.b=b
this.c=c},
eo:function eo(a){this.a=a},
ep:function ep(){},
eq:function eq(a){this.a=a},
er:function er(a){this.a=a},
oz(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="weight_g",f=A.h(a.h(0,"placed_on")),e=u.P,d=J.P(u.j.a(a.h(0,"days")),e),c=A.d([],u.dA)
for(t=d.$ti,s=new A.v(d,d.gj(0),t.i("v<i.E>")),t=t.i("i.E"),r=f+"T00:00:00Z";s.k();){q=s.d
if(q==null)q=t.a(q)
if(q.h(0,g)!=null){p=A.w(A.h(q.h(0,"on"))+"T00:00:00Z")
o=A.w(r)
c.push(new A.cA(B.a.p(p.b-o.b+1000*(p.a-o.a),864e8),A.f(q.h(0,g))))}}if(c.length===0)return B.dl
n=e.a(a.h(0,"figures"))
m=A.f(n.h(0,"placed"))
l=!1
if(J.t(a.h(0,"counted_from"),f)){e=A.q(n.h(0,"sold"))
if((e==null?0:e)===0){e=A.q(n.h(0,"moved"))
e=(e==null?0:e)===0&&A.f(n.h(0,"age_days"))<=60
l=e}}k=new A.i5(d,f)
e=A.d([],u.k)
for(j=0;j<c.length;j=h){i=c[j].a
h=j+1
for(;;){t=c.length
if(j===t-1){if(!(j<t))return A.e(c,j)
t=c[j].a+1}else{if(!(h<t))return A.e(c,h)
t=c[h].a}if(!(i<t))break
e.push(new A.i4(c,j,i,l,k,m).$0());++i}}return e},
i5:function i5(a,b){this.a=a
this.b=b},
i6:function i6(a,b){this.a=a
this.b=b},
i7:function i7(a){this.a=a},
i4:function i4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
jr(a,b,c){var t,s,r=u.g.a(a.h(0,b))
if(r==null)r=B.e
t=u.P
r=J.P(r,t)
s=r.$ti
t=A.b1(new A.A(r,s.i("x(i.E)").a(new A.eB(c)),s.i("A<i.E>")),t)
r=t
return r},
jq(a){var t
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
m2(a){var t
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
m_(a){var t
switch(a){case"easy":t=$.b?"\u09a8\u09bf\u099c\u09c7 \u09a8\u09bf\u099c\u09c7":"By herself"
break
case"helped":t=$.b?"\u09b8\u09be\u09b9\u09be\u09af\u09cd\u09af \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"With help"
break
default:t=$.b?"\u0995\u09a0\u09bf\u09a8, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09b2\u09c7\u0997\u09c7\u099b\u09c7":"Hard, with a vet"
break}return t},
m1(a){var t
switch(a){case"lf":t=$.b?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09ac\u09be\u0981":"Front left"
break
case"rf":t=$.b?"\u09b8\u09be\u09ae\u09a8\u09c7 \u09a1\u09be\u09a8":"Front right"
break
case"lr":t=$.b?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09ac\u09be\u0981":"Rear left"
break
default:t=$.b?"\u09aa\u09c7\u099b\u09a8\u09c7 \u09a1\u09be\u09a8":"Rear right"
break}return t},
lZ(a){var t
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
m0(a){var t,s,r,q,p,o,n=null,m="farm/cow",l="farm/calf"
switch(a.h(0,"kind")){case"heat":t=$.b?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"In heat"
s=A.d([],u.s)
if(typeof a.h(0,"time")=="string")s.push(A.jP(A.h(a.h(0,"time"))))
r=u.g.a(a.h(0,"signs"))
if(r==null)r=B.e
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.Z)(r),++p)s.push(A.m2(A.o(r[p])))
t=new A.l(m,t,B.c.M(s,", "))
break
case"check":t=$.b?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
switch(a.h(0,"result")){case"pregnant":s=$.b?"\u0997\u09be\u09ad\u09bf\u09a8":"Pregnant"
break
case"empty":s=$.b?"\u0997\u09be\u09ad\u09bf\u09a8 \u09a8\u09af\u09bc":"Not pregnant"
break
default:s=$.b?"\u09ac\u09cb\u099d\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf":"Not clear"
break}s=new A.l("ui/stethoscope",t,s)
t=s
break
case"lost":t=$.b?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
t=new A.l("ui/warning",t,A.B(a.h(0,"note")))
break
case"calve":t=$.b?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calved"
s=A.m_(A.o(a.h(0,"ease")))
r=A.q(a.h(0,"alive"))
r=A.r(A.u(r==null?0:r),n)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be \u099c\u09c0\u09ac\u09bf\u09a4"
q=A.o(a.h(0,"alive"))+" alive"
t=new A.l(l,t,B.c.M(A.d([s,$.b?r:q],u.s),", "))
break
case"dry":t=new A.l("farm/milk-can",$.b?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",n)
break
case"wean":t=new A.l(l,$.b?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",n)
break
case"weight":t="\u0993\u099c\u09a8 "+A.al(A.f(a.h(0,"g")))
s="Weight "+A.al(A.f(a.h(0,"g")))
t=$.b?t:s
if(J.t(a.h(0,"guess"),!0))s=$.b?"\u09ab\u09bf\u09a4\u09be\u09af\u09bc, \u0986\u09a8\u09c1\u09ae\u09be\u09a8\u09bf\u0995":"By tape, a guess"
else s=n
s=new A.l("farm/weigh",t,s)
t=s
break
case"score":t="\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be "+A.a9(A.f(a.h(0,"x100")),2,n)
s="Body condition "+A.a9(A.f(a.h(0,"x100")),2,n)
t=new A.l(m,$.b?t:s,n)
break
case"udder":t=$.b?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test"
s=A.d([],u.s)
for(p=0;p<4;++p){o=B.dE[p]
if(!J.t(a.h(0,o),0))s.push(A.m1(o)+" "+A.lZ(A.q(a.h(0,o))))}t=new A.l("farm/drinker",t,B.c.M(s,", "))
break
default:t=new A.l("ui/info",A.iB(A.o(a.h(0,"kind"))),A.B(a.h(0,"reason")))
break}return t},
eB:function eB(a){this.a=a},
jt(a){var t,s,r,q,p,o="weight_g",n=u.P,m=n.a(a.h(0,"figures")),l=A.q(m.h(0,"avg_g")),k=A.B(m.h(0,"avg_on"))
if(l==null||k==null)return null
t=A.d([],u.X)
s=u.g.a(a.h(0,"days"))
s=J.P(s==null?B.e:s,n)
r=s.$ti
s=new A.v(s,s.gj(0),r.i("v<i.E>"))
r=r.i("i.E")
while(s.k()){q=s.d
if(q==null)q=r.a(q)
if(q.h(0,o)!=null)t.push(q)}p=A.b1(t,n)
if(p==null||J.t(p.h(0,"on"),k))return null
n=u.t
t=A.d([l-A.f(p.h(0,o)),10],n)
s=A.h(p.h(0,"on"))
n=A.d([B.a.p(A.w(k+"T00:00:00Z").O(A.w(s+"T00:00:00Z")).a,864e8)],n)
return A.y(A.j(t),A.j(n))},
m4(a,b){return b==="gain_x10"?A.jt(a):A.q(u.P.a(a.h(0,"figures")).h(0,b))},
m3(b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g="sold_g",f=null,e="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09b9\u0993\u09af\u09bc\u09be \u0993\u099c\u09a8",d="Weight sold",c="placed",b="All costs",a="live_g",a0="\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8",a1="Weight in the shed",a2=u.P,a3=a2.a(b1.h(0,"figures")),a4=new A.eH(a3),a5=A.B(a3.h(0,"basis_on")),a6=a4.$1("left"),a7=a4.$1("avg_g"),a8=new A.eC(a5,b1),a9=a4.$1("feed_g"),b0=a8.$1("feed_g")
if(typeof a9!=="number")return a9.a2()
if(typeof b0!=="number")return A.ao(b0)
t=a9-b0
b0=a8.$1("dead")
if(typeof b0!=="number")return A.ao(b0)
a9=a8.$1("culled")
if(typeof a9!=="number")return A.ao(a9)
s=a6+b0+a9
a9=a4.$1(g)
b0=s*a7
if(typeof a9!=="number")return a9.a8()
r=a9+b0
q=A.h(b1.h(0,"placed_on"))
a9=a5==null
p=a9?a4.$1("age_days"):B.a.p(A.w(a5+"T00:00:00Z").O(A.w(q+"T00:00:00Z")).a,864e8)
o=new A.eG()
if(a9)n=""
else{a9=" ("+A.Y(a5)+" \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4)"
m=" (until "+A.Y(a5)+")"
n=$.b?a9:m}a9=u.E
m=A.d([],a9)
l=a4.$1(g)
if(typeof l!=="number")return l.N()
if(l>0)m.push(o.$3(e,d,A.al(a4.$1(g))))
if(s>0&&a7>0)m.push(o.$3("\u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8: "+A.r(A.u(s),f)+"\u099f\u09bf \xd7 "+A.r(A.u(a7),f)+" \u0997\u09cd\u09b0\u09be\u09ae","In the shed: "+A.r(A.u(s),f)+" \xd7 "+A.r(A.u(a7),f)+" g",A.al(b0)))
switch(b2){case"fcr_x100":a2=A.d([o.$3("\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af"+n,"All feed"+n,A.al(t))],a9)
B.c.J(a2,m)
a2=new A.G(a2,$.b?"\u09ae\u09cb\u099f \u0996\u09be\u09a6\u09cd\u09af \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964 \u09af\u09a4 \u0995\u09ae, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"All feed \xf7 all weight. Lower is better.")
break
case"epef":a2=u.t
b0=A.d([r],a2)
m=a4.$1(c)
if(typeof m!=="number")return m.c6()
l=A.d([m<1?1:a4.$1(c),10],a2)
l=A.a9(A.y(A.j(b0),A.j(l)),2,f)
b0=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
a9=A.d([o.$3("\u09ac\u09c7\u0981\u099a\u09c7 \u09a5\u09be\u0995\u09be \u0993 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u0993\u099c\u09a8, \u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09a4\u09c7","Weight for each bird placed",l+" "+b0),o.$3("\u09ac\u09af\u09bc\u09b8"+n,"Age"+n,A.a4(p))],a9)
if(r>0){b0=A.d([t,100],a2)
a2=A.d([r],a2)
a2=A.y(A.j(b0),A.j(a2))
a2=a2
a2.toString
a9.push(o.$3("\u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af","Feed for 1 kg",A.fk("fcr_x100",a2)))}a2=new A.G(a9,$.b?"\u09a4\u09cb\u09b2\u09be \u09aa\u09cd\u09b0\u09a4\u09bf \u09ae\u09c1\u09b0\u0997\u09bf\u09b0 \u0993\u099c\u09a8 (\u0995\u09c7\u099c\u09bf) \xd7 \u09e7\u09e6,\u09e6\u09e6\u09e6 \xf7 (\u09ac\u09af\u09bc\u09b8 \xd7 \u09e7 \u0995\u09c7\u099c\u09bf\u09a4\u09c7 \u0996\u09be\u09a6\u09cd\u09af)\u0964 \u09af\u09a4 \u09ac\u09c7\u09b6\u09bf, \u09a4\u09a4 \u09ad\u09be\u09b2\u09cb\u0964":"Weight for each bird placed (kg) \xd7 10,000 \xf7 (age \xd7 feed for 1 kg). Higher is better.")
break
case"death_x10":a2=A.d([o.$3("\u09ae\u09b0\u09c7\u099b\u09c7","Died",A.r(A.u(a4.$1("dead")),f)),o.$3("\u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2","Placed",A.r(A.u(a4.$1(c)),f))],a9)
a2=new A.G(a2,$.b?"\u09ae\u09b0\u09c7\u099b\u09c7 \xf7 \u09a4\u09cb\u09b2\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09bf\u09b2 \xd7 \u09e7\u09e6\u09e6\u0964 \u09ac\u09be\u09a4\u09bf\u09b2 \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"Died \xf7 placed \xd7 100. Culled birds are not in it.")
break
case"gain_x10":a9=A.d([],a9)
b0=u.g.a(b1.h(0,"days"))
a2=J.P(b0==null?B.e:b0,a2)
b0=a2.$ti
m=b0.i("x(i.E)").a(new A.eF())
a2=a2.gt(a2)
b0=new A.au(a2,m,b0.i("au<i.E>"))
while(b0.k()){m=a2.gn()
l=A.Y(A.h(m.h(0,"on")))
m=A.r(A.u(A.f(m.h(0,"weight_g"))),f)
k=$.b?"\u0997\u09cd\u09b0\u09be\u09ae":"g"
a9.push(new A.bC(m+" "+k,l))}a2=new A.G(a9,$.b?"(\u09b6\u09c7\u09b7 \u0993\u099c\u09a8 \u2212 \u09aa\u09cd\u09b0\u09a5\u09ae \u0993\u099c\u09a8) \xf7 \u09ae\u09be\u099d\u09c7\u09b0 \u09a6\u09bf\u09a8\u0964":"(Last weight \u2212 first weight) \xf7 the days between.")
break
case"cost_per_kg_p":a2=A.d([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.aa(a4.$1("cost_p"),!0))],a9)
a9=a4.$1(g)
if(typeof a9!=="number")return a9.N()
if(a9>0)a2.push(o.$3(e,d,A.al(a4.$1(g))))
a9=a4.$1(a)
if(typeof a9!=="number")return a9.N()
if(a9>0)a2.push(o.$3(a0,a1,A.al(a4.$1(a))))
a2=new A.G(a2,$.b?"\u09ae\u09cb\u099f \u0996\u09b0\u099a \xf7 \u09ae\u09cb\u099f \u0993\u099c\u09a8\u0964":"All costs \xf7 all weight.")
break
default:a2=A.d([o.$3("\u09ae\u09cb\u099f \u0996\u09b0\u099a",b,A.aa(a4.$1("cost_p"),!0)),o.$3("\u09ac\u09bf\u0995\u09cd\u09b0\u09bf \u09a5\u09c7\u0995\u09c7 \u098f\u09b8\u09c7\u099b\u09c7","Came in from sales",A.aa(a4.$1("income_p"),!0)),o.$3(a0,a1,A.al(a4.$1(a)))],a9)
a2=new A.G(a2,$.b?"(\u09ae\u09cb\u099f \u0996\u09b0\u099a \u2212 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf\u09b0 \u099f\u09be\u0995\u09be) \xf7 \u09b6\u09c7\u09a1\u09c7\u09b0 \u0993\u099c\u09a8\u0964 \u098f\u0996\u09a8 \u09aa\u09b0\u09cd\u09af\u09a8\u09cd\u09a4 \u09af\u09be \u0996\u09b0\u099a \u09b9\u09af\u09bc\u09c7\u099b\u09c7 \u09a4\u09be\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac, \u09b8\u09be\u09ae\u09a8\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af \u098f\u09a4\u09c7 \u09a8\u09c7\u0987\u0964":"(All costs \u2212 money from sales) \xf7 weight in the shed. Costs until now; the feed to come is not in it.")
break}j=a2.a
a9=A.m4(b1,b2)
b0=A.d([],u.o)
for(m=j.length,l=u.N,i=0;i<j.length;j.length===m||(0,A.Z)(j),++i){h=j[i]
b0.push(A.z(["what",h.b,"value",h.a],l,l))}return A.z(["value",a9,"lines",b0,"rule",a2.b],l,u.z)},
eH:function eH(a){this.a=a},
eC:function eC(a,b){this.a=a
this.b=b},
eD:function eD(a){this.a=a},
eE:function eE(a){this.a=a},
eG:function eG(){},
eF:function eF(){},
fq(a,b,c){var t,s,r=u.g.a(a.h(0,b))
if(r==null)r=B.e
t=u.P
r=J.P(r,t)
s=r.$ti
return A.b1(new A.A(r,s.i("x(i.E)").a(new A.fr(c)),s.i("A<i.E>")),t)},
jV(a,b){var t,s,r,q="name",p=b.h(0,"about")
if(p==null)return null
t=A.fq(a,"batches",p)
if(t!=null){s=A.fq(a,"units",t.h(0,"unit_id"))
s=s==null?null:s.h(0,q)
return A.o(s==null?t.h(0,q):s)}r=A.jr(a,"animals",p)
if(r==null)r=A.jr(a,"gone",p)
if(r!=null)return A.mE(r)
s=A.fq(a,"units",p)
if(s==null)s=A.fq(a,"items",p)
return A.B(s==null?null:s.h(0,q))},
mE(a){var t,s,r="born_on",q=a.h(0,"name"),p=a.h(0,"tag")
A:{if(typeof q=="string"){t=q
break A}if(typeof p=="string"){t="\u099f\u09cd\u09af\u09be\u0997 "+A.r(p,null)
s="Tag "+p
t=$.b?t:s
break A}if(a.h(0,r)==null)t=A.iB(A.o(a.h(0,"state")))
else{t=A.Y(A.o(a.h(0,r)))+"-\u098f\u09b0 \u09ac\u09be\u099b\u09c1\u09b0"
s="Calf of "+A.Y(A.o(a.h(0,r)))
t=$.b?t:s}break A}return t},
jU(a){var t,s
A:{if(a>0){t="\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u0986\u09b0 "+A.a4(a)
s=A.a4(a)+" to calving"
t=$.b?t:s
break A}if(0===a){t=$.b?"\u0986\u099c \u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8":"she is due today"
break A}t=-a
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.a4(t)+" \u0986\u0997\u09c7 \u0997\u09c7\u099b\u09c7, \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0\u0995\u09c7 \u099c\u09be\u09a8\u09be\u09a8"
t=A.a4(t)+" over, tell the vet"
if($.b)t=s
break A}return t},
iD(a,b){var t,s,r,q=null,p="due_on",o="farm/chick",n="on",m="title",l="farm/milk-can",k="farm/calf",j="what",i=A.q(b.h(0,"n")),h=A.jV(a,b),g=new A.fs()
switch(b.h(0,"kind")){case"daily":t=new A.l("ui/note-pencil",g.$2($.b?"\u0986\u099c\u0995\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09bf\u0996\u09c1\u09a8":"write today",h),q)
break
case"missing":t=i===1
if(t){s=A.Y(A.h(b.h(0,p)))+"-\u098f\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.Y(A.h(b.h(0,p)))+" is not written"
s=$.b?s:r}else{i.toString
s=A.r(A.u(i),q)+" \u09a6\u09bf\u09a8\u09c7\u09b0 \u09b9\u09bf\u09b8\u09be\u09ac \u09b2\u09c7\u0996\u09be \u09a8\u09c7\u0987"
r=A.a4(i)+" not written"
s=$.b?s:r}s=g.$2(s,h)
if(t)t=q
else{t=A.Y(A.h(b.h(0,p)))+" \u09a5\u09c7\u0995\u09c7"
r="since "+A.Y(A.h(b.h(0,p)))
t=$.b?t:r}t=new A.l("ui/calendar-blank",s,t)
break
case"weigh":t=new A.l("farm/weigh",g.$2($.b?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be\u09b0 \u09a6\u09bf\u09a8":"time to weigh",h),q)
break
case"widen":t=new A.l("farm/brooder",g.$2($.b?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0\u09c7\u09b0 \u099c\u09be\u09af\u09bc\u0997\u09be \u09ac\u09be\u09a1\u09bc\u09be\u09a8":"widen the brooder",h),q)
break
case"light":t=i==null
s="\u0986\u099c \u09a5\u09c7\u0995\u09c7 \u0986\u09b2\u09cb "+A.ip(t?0:i)
r=A.ip(t?0:i)+" of light from today"
t=g.$2($.b?s:r,h)
t=new A.l("farm/light",t,$.b?"\u0986\u09aa\u09a8\u09be\u09b0 \u0986\u09b2\u09cb\u09b0 \u09b8\u09c2\u099a\u09bf \u09a5\u09c7\u0995\u09c7":"from your light plan")
break
case"rest":t=new A.l("farm/shed",g.$2($.b?"\u0996\u09be\u09b2\u09bf \u09b0\u09be\u0996\u09be\u09b0 \u09a6\u09bf\u09a8 \u09b6\u09c7\u09b7, \u09b6\u09c7\u09a1 \u09a4\u09c8\u09b0\u09bf \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"it has rested, see if it is ready",h),q)
break
case"book":i.toString
t="\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ac\u09c1\u0995\u09bf\u0982 \u09a6\u09bf\u09a8: "+A.r(A.u(i),q)+"\u099f\u09bf"
s="Order the chicks: "+A.r(A.u(i),q)
t=$.b?t:s
s="\u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8 "+A.Y(A.o(b.h(0,n)))
r="to come on "+A.Y(A.o(b.h(0,n)))
t=new A.l(o,t,$.b?s:r)
break
case"place":i.toString
t="\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be\u09b0 \u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.r(A.u(i),q)+"\u099f\u09bf"
s="day of the planned chicks: "+A.r(A.u(i),q)
t=new A.l(o,g.$2($.b?t:s,h),q)
break
case"candle":i.toString
t="\u09a1\u09bf\u09ae \u0986\u09b2\u09cb\u09af\u09bc \u09a7\u09b0\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: "+A.r(A.u(i),q)+"\u099f\u09bf"
s="Look through the eggs: "+A.r(A.u(i),q)
t=$.b?t:s
t=new A.l("farm/candle-egg",t,A.B(b.h(0,m)))
break
case"hatch":i.toString
t="\u0986\u099c \u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09cb\u099f\u09be\u09b0 \u09a6\u09bf\u09a8: "+A.r(A.u(i),q)+"\u099f\u09bf \u09a1\u09bf\u09ae"
s="Day of hatching: "+A.r(A.u(i),q)+" eggs"
t=$.b?t:s
t=new A.l("farm/hatch",t,A.B(b.h(0,m)))
break
case"milk":if(J.t(b.h(0,"task"),"milk:am"))t=$.b?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the morning milk"
else t=$.b?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7 \u09b2\u09bf\u0996\u09c1\u09a8":"Write the evening milk"
i.toString
s=A.r(A.u(i),q)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0 \u09a6\u09c1\u09a7\u09c7"
r=i===1?"1 cow in milk":A.r(A.u(i),q)+" cows in milk"
t=new A.l(l,t,$.b?s:r)
break
case"heat":t=g.$2($.b?"\u0997\u09b0\u09ae \u09b9\u09af\u09bc \u0995\u09bf \u09a8\u09be \u09a6\u09c7\u0996\u09c1\u09a8":"watch for heat",h)
s="\u09b8\u09ae\u09cd\u09ad\u09be\u09ac\u09cd\u09af \u09a6\u09bf\u09a8 "+A.Y(A.o(b.h(0,n)))
r="expected on "+A.Y(A.o(b.h(0,n)))
t=new A.l("farm/cow",t,$.b?s:r)
break
case"return":t=g.$2($.b?"\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 \u09ab\u09bf\u09b0\u09c7 \u0997\u09b0\u09ae \u09b9\u09b2\u09cb \u0995\u09bf?":"did she come back into heat?",h)
t=new A.l("farm/semen-straw",t,$.b?"\u09b8\u0995\u09be\u09b2-\u09ac\u09bf\u0995\u09be\u09b2 \u09a6\u09c7\u0996\u09c1\u09a8":"look in the morning and evening")
break
case"pregnancy":t=g.$2($.b?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be\u09b0 \u09b8\u09ae\u09af\u09bc":"time for the pregnancy test",h)
i.toString
s="\u09ac\u09c0\u099c\u09c7\u09b0 \u09aa\u09b0 "+A.a4(i)
r=A.a4(i)+" after the service"
t=new A.l("ui/stethoscope",t,$.b?s:r)
break
case"dry":t=g.$2($.b?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb\u09b0 \u09b8\u09ae\u09af\u09bc":"time to dry her off",h)
i.toString
t=new A.l(l,t,A.jU(i))
break
case"calve":t=g.$2($.b?"\u09aa\u09cd\u09b0\u09b8\u09ac\u09c7\u09b0 \u09aa\u09cd\u09b0\u09b8\u09cd\u09a4\u09c1\u09a4\u09bf \u09a8\u09bf\u09a8":"make ready for calving",h)
i.toString
t=new A.l(k,t,A.jU(i))
break
case"placenta":t=g.$2($.b?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7 \u0995\u09bf?":"is the afterbirth out?",h)
t=new A.l("ui/warning",t,$.b?"\u09e8\u09ea \u0998\u09a3\u09cd\u099f\u09be\u09af\u09bc \u09a8\u09be \u09aa\u09a1\u09bc\u09b2\u09c7 \u09a1\u09be\u0995\u09cd\u09a4\u09be\u09b0 \u09a1\u09be\u0995\u09c1\u09a8":"call the vet if it is not out after 24 hours")
break
case"calf":t=A.d([],u.s)
s=u.j
if(J.dJ(s.a(b.h(0,j)),"colostrum"))t.push($.b?"\u09b6\u09be\u09b2\u09a6\u09c1\u09a7":"first milk")
if(J.dJ(s.a(b.h(0,j)),"navel"))t.push($.b?"\u09a8\u09be\u09ad\u09bf\u09b0 \u09af\u09a4\u09cd\u09a8":"care of the navel")
t=g.$2(B.c.M(t,$.b?" \u0993 ":" and "),h)
t=new A.l(k,t,$.b?"\u09a8\u09a4\u09c1\u09a8 \u09ac\u09be\u099b\u09c1\u09b0, \u09a6\u09c7\u0993\u09af\u09bc\u09be \u09b9\u09b2\u09c7 \u09b2\u09bf\u0996\u09c1\u09a8":"newborn, write it when it is done")
break
case"wean":t=g.$2($.b?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb\u09b0 \u09ac\u09af\u09bc\u09b8 \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"old enough to wean",h)
i.toString
s="\u09ac\u09af\u09bc\u09b8 "+A.a4(i)
r=A.a4(i)+" old"
t=new A.l(k,t,$.b?s:r)
break
case"milk_drop":i.toString
t="\u09a6\u09c1\u09a7 "+A.r(A.u(i),q)+"% \u0995\u09ae\u09c7\u099b\u09c7"
s="milk is down by "+A.r(A.u(i),q)+"%"
t=g.$2($.b?t:s,h)
t=new A.l("ui/trend-down",t,$.b?"\u0997\u09be\u09ad\u09c0\u099f\u09bf\u0995\u09c7 \u09a6\u09c7\u0996\u09c1\u09a8: \u0996\u09be\u0993\u09af\u09bc\u09be, \u09aa\u09be\u09a8\u09bf, \u0993\u09b2\u09be\u09a8, \u099c\u09cd\u09ac\u09b0":"look at her: feed, water, udder, fever")
break
case"feed_low":t=A.o(h)
if(i===0){s=t+" \u09b6\u09c7\u09b7"
t+=" has run out"
r=$.b
if(r)t=s
s=r}else{i.toString
s=t+" \u0986\u09b0 "+A.r(A.u(i),q)+" \u09a6\u09bf\u09a8 \u099a\u09b2\u09ac\u09c7"
t=t+" lasts "+A.a4(i)
r=$.b
if(r)t=s
s=r}t=new A.l("farm/feed-sack",t,s?"\u0997\u09a4 \u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u0996\u09b0\u099a \u09a7\u09b0\u09c7":"at the use of the last 7 days")
break
case"hold_ends":t=A.d([],u.m)
for(s=u.j,r=J.ab(s.a(b.h(0,j)));r.k();)t.push(B.eb.h(0,r.gn()))
t=B.c.M(t," \u0993 ")+" \u0986\u099c \u09a5\u09c7\u0995\u09c7 \u09ac\u09c7\u099a\u09be \u09af\u09be\u09ac\u09c7"
s=J.l3(s.a(b.h(0,j))," and ")+" may be sold from today"
t=g.$2($.b?t:s,h)
t=new A.l("farm/vial",t,$.b?"\u0993\u09b7\u09c1\u09a7\u09c7\u09b0 \u09ae\u09c7\u09af\u09bc\u09be\u09a6 \u09b6\u09c7\u09b7":"The withdrawal period is over")
break
default:t=new A.l("ui/check-circle",A.o(b.h(0,m)),h)
break}return t},
mt(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.h(a.h(0,"today")),g=A.d([],u.gd)
for(t=h+"T00:00:00Z",s=u.N,r=u.z,q=0;q<b;++q){p=B.d.v(A.w(t).E(864e8*q).D(),0,10)
o=A.d8(s,r)
o.J(0,a)
o.m(0,"today",p)
for(n=A.iE(o),m=n.length,l=0;l<n.length;n.length===m||(0,A.Z)(n),++l){k=n[l]
if(!J.t(k.h(0,"due_on"),p)||J.t(k.h(0,"kind"),"missing")||J.t(k.h(0,"kind"),"feed_low"))continue
j=A.o(k.h(0,"task"))
i=A.B(k.h(0,"time"))
if(i==null)i="09:00"
B.c.q(g,new A.cG([p,j+"@"+p,i,A.iD(o,k).b]))}}B.c.a0(g,new A.fa())
return A.jS(g,0,A.op(60,"count",u.S),u.U).bd(0)},
ox(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="dead",f="culled",e="feed_g",d="eggs",c="milk_ml",b="cost_p",a="income_p",a0=u.V.a(a1.h(0,"day"))
if(a0==null)a0=B.f
t=u.f
s=t.a(a1.h(0,"farm")).h(0,"settings")
r=new A.cm(t.b(s)?s:B.f)
q=new A.i3(a0)
p=A.iE(a1)
s=A.mt(a1,2)
o=A.S(s)
n=o.i("x(1)").a(new A.i2(a1))
m=u.s
t=A.d([A.o(t.a(a1.h(0,"farm")).h(0,"name"))+", "+A.Y(A.h(a1.h(0,"today")))],m)
l=q.$1(g)
k=q.$1(f)
if(typeof l!=="number")return l.a8()
if(typeof k!=="number")return A.ao(k)
if(l+k>0){l=A.r(A.u(q.$1(g)),h)
k=q.$1(f)
if(typeof k!=="number")return k.N()
k=k>0?", \u09ac\u09be\u09a4\u09bf\u09b2 "+A.r(A.u(q.$1(f)),h)+"\u099f\u09bf":""
k="\u09ae\u09b0\u09c7\u099b\u09c7 "+l+"\u099f\u09bf"+k
l=A.r(A.u(q.$1(g)),h)
j=q.$1(f)
if(typeof j!=="number")return j.N()
j=j>0?", culled "+A.r(A.u(q.$1(f)),h):""
j="Died "+l+j
t.push($.b?k:j)}l=q.$1(e)
if(typeof l!=="number")return l.N()
if(l>0){l="\u0996\u09be\u09a6\u09cd\u09af "+r.aE(q.$1(e))
k="Feed "+r.aE(q.$1(e))
t.push($.b?l:k)}l=q.$1(d)
if(typeof l!=="number")return l.N()
if(l>0){l="\u09a1\u09bf\u09ae "+r.ae(q.$1(d))
k="Eggs "+r.ae(q.$1(d))
t.push($.b?l:k)}l=q.$1(c)
if(typeof l!=="number")return l.N()
if(l>0){l="\u09a6\u09c1\u09a7 "+A.by(q.$1(c))
k="Milk "+A.by(q.$1(c))
t.push($.b?l:k)}l=q.$1(b)
if(typeof l!=="number")return l.N()
if(l>0){l="\u0996\u09b0\u099a "+A.aa(q.$1(b),!0)
k="Costs "+A.aa(q.$1(b),!0)
t.push($.b?l:k)}l=q.$1(a)
if(typeof l!=="number")return l.N()
if(l>0){l="\u09ac\u09bf\u0995\u09cd\u09b0\u09bf "+A.aa(q.$1(a),!0)
k="Sales "+A.aa(q.$1(a),!0)
t.push($.b?l:k)}if(p.length!==0){l=A.d([$.b?"\u0986\u099c \u09ac\u09be\u0995\u09bf:":"Still open:"],m)
for(k=p.length,i=0;i<p.length;p.length===k||(0,A.Z)(p),++i)l.push("\u2022 "+A.iD(a1,p[i]).b)
B.c.J(t,l)}if(!new A.A(s,n,o.i("A<1>")).gB(0)){m=A.d([$.b?"\u0995\u09be\u09b2:":"Tomorrow:"],m)
for(s=B.c.gt(s),o=new A.au(s,n,o.i("au<1>"));o.k();)m.push("\u2022 "+s.gn().a[3])
B.c.J(t,m)}return B.c.M(t,"\n")},
fr:function fr(a){this.a=a},
fs:function fs(){},
fa:function fa(){},
i3:function i3(a){this.a=a},
i2:function i2(a){this.a=a},
lY(d0,d1,d2){var t,s,r,q,p,o,n,m,l=null,k="ui/note-pencil",j="dead",i="culled",h="water_ml",g="temp_c10",f="farm/weigh",e="weights",d="farm/chick",c="ui/calendar-check",b="kind",a="birds",a0="place_on",a1="farm/hatch",a2="name",a3="ui/hand-coins",a4="weight_g",a5="price_p",a6="ui/lock-key",a7="farm/milk-can",a8="cows",a9="amount_p",b0="note",b1="from",b2="owner",b3="farm/feed-sack",b4="farm/cow",b5="ui/warning",b6="farm/calf",b7="girth_cm",b8="animals",b9="group",c0="target_g",c1="fat_x100",c2="ui/share-network",c3="farm/shed",c4="ui/users-three",c5=new A.ey(d0),c6=new A.ex(d2),c7=u.f,c8=c7.a(d0.h(0,"farm")).h(0,"settings"),c9=new A.cm(c7.b(c8)?c8:B.f)
c8=d2.h(0,"batch_id")
if(c8==null)c8=d2.h(0,"animal_id")
if(c8==null)c8=d2.h(0,"unit_id")
t=u.N
s=u.z
r=A.jV(d0,A.z(["about",c8],t,s))
q=new A.eu()
p=new A.ew(d2,c6)
switch(d1){case"batch.daily":c8=$.b?"\u09a6\u09c8\u09a8\u09bf\u0995 \u09b9\u09bf\u09b8\u09be\u09ac":"Daily entry"
t="\u09ae\u09b0\u09c7\u099b\u09c7 "+A.r(A.u(c6.$1(j)),l)
s=A.r(A.u(c6.$1(j)),l)+" died"
t=A.d([r,$.b?t:s],u.m)
s=c6.$1(i)
if(typeof s!=="number")return s.N()
if(s>0){s="\u09ac\u09be\u09a4\u09bf\u09b2 "+A.r(A.u(c6.$1(i)),l)
o=A.r(A.u(c6.$1(i)),l)+" culled"
t.push($.b?s:o)}s=u.g.a(d2.h(0,"feed"))
c7=J.P(s==null?B.e:s,c7)
s=c7.$ti
c7=new A.v(c7,c7.gj(0),s.i("v<i.E>"))
s=s.i("i.E")
while(c7.k()){o=c7.d
t.push(c9.aE(A.f((o==null?s.a(o):o).h(0,"g"))))}if(d2.h(0,h)!=null)t.push(A.by(c6.$1(h)))
if(d2.h(0,g)!=null)t.push(A.a9(c6.$1(g),1,l)+"\xb0")
c7=new A.l(k,c8,q.$1(t))
break
case"batch.weigh":c7=$.b?"\u0993\u099c\u09a8 \u09a8\u09c7\u0993\u09af\u09bc\u09be":"Weighing"
c8=A.d([r],u.m)
t=u.j
if(t.b(d2.h(0,e))){s=A.r(A.u(J.T(t.a(d2.h(0,e)))),l)+"\u099f\u09bf \u09ae\u09c1\u09b0\u0997\u09bf"
t=""+J.T(t.a(d2.h(0,e)))+" birds"
c8.push($.b?s:t)}c7=new A.l(f,c7,q.$1(c8))
break
case"batch.signs":c7=$.b?"\u09ae\u09c3\u09a4\u09cd\u09af\u09c1\u09b0 \u09b2\u0995\u09cd\u09b7\u09a3":"Signs on the dead"
c8=A.d([r],u.m)
t=u.V.a(d2.h(0,"signs"))
t=(t==null?B.f:t).gY()
t=t.gt(t)
while(t.k()){s=t.gn()
o=s.b
if(!J.t(o,0))c8.push(A.dW(A.o(s.a))+" "+A.r(A.u(A.f(o)),l))}c7=new A.l(d,c7,q.$1(c8))
break
case"batch.brood":c7=$.b?"\u09ac\u09cd\u09b0\u09c1\u09a1\u09be\u09b0 \u09a6\u09c7\u0996\u09be":"Brooder"
c8=A.d([r,A.j6(A.o(d2.h(0,"sign")))],u.m)
if(d2.h(0,g)!=null)c8.push(A.a9(c6.$1(g),1,l)+"\xb0")
c7=new A.l("farm/brooder",c7,q.$1(c8))
break
case"batch.set":c7=new A.l(c,$.b?"\u09ac\u09cd\u09af\u09be\u099a\u09c7\u09b0 \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Plan of the batch",r)
break
case"plan.save":c7=$.b?"\u09ac\u09cd\u09af\u09be\u099a \u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be":"Batch planned"
c8=A.B(d2.h(0,"title"))
t=A.jz(A.o(d2.h(0,b)))
s=A.r(A.u(c6.$1(a)),l)+"\u099f\u09bf"
o=A.r(A.u(c6.$1(a)),l)+" birds"
c8=A.d([c8,t,$.b?s:o],u.m)
if(typeof d2.h(0,a0)=="string")c8.push(A.Y(A.h(d2.h(0,a0))))
c7=new A.l(c,c7,q.$1(c8))
break
case"plan.end":c7=new A.l(c,$.b?"\u09aa\u09b0\u09bf\u0995\u09b2\u09cd\u09aa\u09a8\u09be \u09b6\u09c7\u09b7":"Plan ended",l)
break
case"hatch.save":c7=$.b?"\u09a1\u09bf\u09ae \u09ac\u09b8\u09be\u09a8\u09cb":"Eggs set"
c8=A.jp(A.o(d2.h(0,"species")))
t=A.r(A.u(c6.$1("eggs")),l)+"\u099f\u09bf"
s=A.r(A.u(c6.$1("eggs")),l)
c7=new A.l(a1,c7,q.$1(A.d([c8,$.b?t:s],u.m)))
break
case"hatch.check":c7=$.b?"\u09a1\u09bf\u09ae \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Eggs looked through"
c8="\u0985\u09a8\u09c1\u09b0\u09cd\u09ac\u09b0 "+A.r(A.u(c6.$1("clear")),l)+", \u09a8\u09b7\u09cd\u099f "+A.r(A.u(c6.$1(j)),l)
t=A.r(A.u(c6.$1("clear")),l)+" not fertile, "+A.r(A.u(c6.$1(j)),l)+" dead"
c7=new A.l("farm/candle-egg",c7,$.b?c8:t)
break
case"hatch.out":c7=$.b?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09ab\u09c1\u099f\u09c7\u099b\u09c7":"Hatched"
c8=A.r(A.u(c6.$1("hatched")),l)+"\u099f\u09bf"
t=A.r(A.u(c6.$1("hatched")),l)
c7=new A.l(a1,c7,$.b?c8:t)
break
case"batch.place":c7=$.b?"\u09ac\u09be\u099a\u09cd\u099a\u09be \u09a4\u09cb\u09b2\u09be":"New chicks"
c8=c5.$2("units",d2.h(0,"unit_id"))
t=A.B(d2.h(0,a2))
s=A.r(A.u(c6.$1("bought")),l)+"\u099f\u09bf"
o=A.r(A.u(c6.$1("bought")),l)
c7=new A.l(d,c7,q.$1(A.d([c8,t,$.b?s:o],u.m)))
break
case"batch.sell":c7=$.b?"\u09ae\u09c1\u09b0\u0997\u09bf \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Birds sold"
c8=A.r(A.u(c6.$1(a)),l)+"\u099f\u09bf"
t=A.r(A.u(c6.$1(a)),l)+" birds"
c8=$.b?c8:t
c8=new A.l(a3,c7,q.$1(A.d([r,c8,A.al(c6.$1(a4)),p.$1(a5)],u.m)))
c7=c8
break
case"batch.move":c7=$.b?"\u09ae\u09c1\u09b0\u0997\u09bf \u09b8\u09b0\u09be\u09a8\u09cb":"Birds moved"
c8=A.r(A.u(c6.$1(a)),l)+"\u099f\u09bf"
t=A.r(A.u(c6.$1(a)),l)
c7=new A.l("ui/truck",c7,q.$1(A.d([r,$.b?c8:t],u.m)))
break
case"batch.close":c7=new A.l(a6,$.b?"\u09ac\u09cd\u09af\u09be\u099a \u09ac\u09a8\u09cd\u09a7":"Batch closed",r)
break
case"eggs.collect":c7=$.b?"\u09a1\u09bf\u09ae \u09a4\u09cb\u09b2\u09be":"Eggs collected"
c8=c6.$1("good")
t=c6.$1("cracked")
if(typeof c8!=="number")return c8.a8()
if(typeof t!=="number")return A.ao(t)
s=c6.$1("small")
if(typeof s!=="number")return A.ao(s)
o=c6.$1("dirty")
if(typeof o!=="number")return A.ao(o)
o=new A.l("farm/egg",c7,q.$1(A.d([r,c9.ae(c8+t+s+o)],u.m)))
c7=o
break
case"eggs.out":switch(d2.h(0,"way")){case"home":c7=$.b?"\u09a1\u09bf\u09ae \u09a8\u09bf\u099c\u09c7 \u0996\u09be\u0993\u09af\u09bc\u09be":"Eggs used at home"
break
case"broken":c7=$.b?"\u09a1\u09bf\u09ae \u09ad\u09c7\u0999\u09c7\u099b\u09c7":"Eggs broken"
break
default:c7=$.b?"\u09a1\u09bf\u09ae \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Eggs sold"
break}c7=new A.l("farm/egg-tray",c7,q.$1(A.d([r,c9.ae(c6.$1("pieces")),A.jn(A.o(d2.h(0,"grade")))],u.m)))
break
case"milk.record":if(J.t(d2.h(0,"session"),"pm"))c7=$.b?"\u09ac\u09bf\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Evening milk"
else c7=$.b?"\u09b8\u0995\u09be\u09b2\u09c7\u09b0 \u09a6\u09c1\u09a7":"Morning milk"
c8=A.d([],u.m)
t=u.j
if(t.b(d2.h(0,a8))){s=A.r(A.u(J.T(t.a(d2.h(0,a8)))),l)+"\u099f\u09bf \u0997\u09be\u09ad\u09c0"
t=""+J.T(t.a(d2.h(0,a8)))+" cows"
c8.push($.b?s:t)}t=u.g.a(d2.h(0,a8))
if(t==null)t=B.e
c8.push(A.by(J.ij(t,c6.$1("total_ml"),new A.et(),u.S)))
c8=new A.l(a7,c7,q.$1(c8))
c7=c8
break
case"milk.use":c7=$.b?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0":"Milk used"
c7=new A.l(a7,c7,A.by(c6.$1("ml")))
break
case"milk.sell":c7=$.b?"\u09a6\u09c1\u09a7 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Milk sold"
c7=new A.l(a3,c7,q.$1(A.d([A.by(c6.$1("ml")),p.$1(a5)],u.m)))
break
case"milk.order":c7=new A.l("ui/list-checks",$.b?"\u09a6\u09cb\u09b9\u09be\u09a8\u09cb\u09b0 \u0995\u09cd\u09b0\u09ae \u09ac\u09a6\u09b2":"Order of milking changed",l)
break
case"expense.add":c7=$.b?"\u0996\u09b0\u099a":"Expense"
c7=new A.l(a3,c7,q.$1(A.d([A.jC(A.o(d2.h(0,b))),p.$1(a9),r,A.B(d2.h(0,b0))],u.m)))
break
case"purse.move":if(J.t(d2.h(0,b1),b2))c7=$.b?"\u099f\u09be\u0995\u09be \u099c\u09ae\u09be":"Money put in"
else if(J.t(d2.h(0,"to"),b2))c7=$.b?"\u09ae\u09be\u09b2\u09bf\u0995 \u09a4\u09c1\u09b2\u09c7\u099b\u09c7\u09a8":"Taken out by the owner"
else c7=$.b?"\u099f\u09be\u0995\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Money moved"
c8=A.d([p.$1(a9)],u.m)
if(!J.t(d2.h(0,b1),b2))c8.push(A.iv(A.o(d2.h(0,b1))))
if(!J.t(d2.h(0,"to"),b2))c8.push(A.iv(A.o(d2.h(0,"to"))))
c8.push(A.B(d2.h(0,b0)))
c7=new A.l("ui/wallet",c7,q.$1(c8))
break
case"stock.buy":c7=$.b?"\u0995\u09c7\u09a8\u09be":"Bought"
c8=A.d([c5.$2("items",d2.h(0,"item_id"))],u.m)
t=c6.$1("qty")
if(typeof t!=="number")return t.N()
if(t>0)c8.push(A.al(c6.$1("qty")))
c8.push(p.$1("cost_p"))
c7=new A.l(b3,c7,q.$1(c8))
break
case"debt.pay":c7=$.b?"\u09ac\u09be\u0995\u09bf\u09b0 \u099f\u09be\u0995\u09be":"Debt paid"
c7=new A.l("ui/coins",c7,q.$1(A.d([c5.$2("parties",d2.h(0,"party_id")),p.$1(a9)],u.m)))
break
case"animal.save":c7=$.b?"\u09aa\u09b6\u09c1\u09b0 \u09a4\u09a5\u09cd\u09af":"Animal"
c8=d2.h(0,a2)
if(c8==null)c8=d2.h(0,"tag")
c7=new A.l("farm/ear-tag",c7,A.o(c8==null?"":c8))
break
case"cow.heat":c7=new A.l(b4,$.b?"\u0997\u09b0\u09ae \u09a6\u09c7\u0996\u09be":"Heat seen",r)
break
case"cow.serve":c7=$.b?"\u09ac\u09c0\u099c \u09a6\u09c7\u0993\u09af\u09bc\u09be":"Service"
c7=new A.l("farm/semen-straw",c7,q.$1(A.d([r,A.B(d2.h(0,"sire")),p.$1("cost_p")],u.m)))
break
case"cow.check":c7=$.b?"\u0997\u09b0\u09cd\u09ad \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Pregnancy test"
s=new A.l("ui/stethoscope",c7,q.$1(A.d([r,A.m0(A.z(["kind","check","result",d2.h(0,"result")],t,s)).c],u.m)))
c7=s
break
case"cow.lost":c7=$.b?"\u0997\u09b0\u09cd\u09ad\u09aa\u09be\u09a4":"Lost the calf"
c7=new A.l(b5,c7,A.B(d2.h(0,b0)))
break
case"cow.calve":c7=$.b?"\u09aa\u09cd\u09b0\u09b8\u09ac":"Calving"
c8=u.g
t=c8.a(d2.h(0,"young"))
t=A.r(A.u(J.T(t==null?B.e:t)),l)+"\u099f\u09bf \u09ac\u09be\u099a\u09cd\u099a\u09be"
c8=c8.a(d2.h(0,"young"))
c8=""+J.T(c8==null?B.e:c8)+" born"
c7=new A.l(b6,c7,q.$1(A.d([r,$.b?t:c8],u.m)))
break
case"cow.placenta":c7=new A.l(b6,$.b?"\u09ab\u09c1\u09b2 \u09aa\u09a1\u09bc\u09c7\u099b\u09c7":"Afterbirth is out",l)
break
case"cow.dry":c7=new A.l(a7,$.b?"\u09a6\u09c1\u09a7 \u09b6\u09c1\u0995\u09be\u09a8\u09cb":"Dried off",r)
break
case"cow.udder":c7=new A.l("farm/drinker",$.b?"\u0993\u09b2\u09be\u09a8 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Udder test",r)
break
case"calf.care":c7=new A.l(b6,$.b?"\u09ac\u09be\u099b\u09c1\u09b0\u09c7\u09b0 \u09af\u09a4\u09cd\u09a8":"Care of the calf",r)
break
case"calf.wean":c7=new A.l(b6,$.b?"\u09a6\u09c1\u09a7 \u099b\u09be\u09a1\u09bc\u09be\u09a8\u09cb":"Weaned",r)
break
case"animal.weigh":c7=$.b?"\u09aa\u09b6\u09c1\u09b0 \u0993\u099c\u09a8":"Animal weighed"
c8=A.d([r],u.m)
if(A.aw(d2.h(0,a4)))c8.push(A.al(c6.$1(a4)))
if(A.aw(d2.h(0,b7))){t="\u09ac\u09c1\u0995\u09c7\u09b0 \u09ac\u09c7\u09a1\u09bc "+A.r(A.u(c6.$1(b7)),l)+" \u09b8\u09c7\u09ae\u09bf"
s="girth "+A.o(c6.$1(b7))+" cm"
c8.push($.b?t:s)}c7=new A.l(f,c7,q.$1(c8))
break
case"animal.score":c7=$.b?"\u09b6\u09b0\u09c0\u09b0\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"Body condition"
c7=new A.l(b4,c7,q.$1(A.d([r,A.a9(c6.$1("score_x100"),2,l)],u.m)))
break
case"animal.group":c7=$.b?"\u09a6\u09b2 \u09ac\u09a6\u09b2":"Group changed"
c8=u.g
t=c8.a(d2.h(0,b8))
t=A.r(A.u(J.T(t==null?B.e:t)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
c8=c8.a(d2.h(0,b8))
c8=""+J.T(c8==null?B.e:c8)+" animals"
c8=A.d([$.b?t:c8],u.m)
if(typeof d2.h(0,b9)=="string")c8.push(A.jq(A.h(d2.h(0,b9))))
c7=new A.l(b4,c7,q.$1(c8))
break
case"animal.target":c7=$.b?"\u09ae\u09cb\u099f\u09be\u09a4\u09be\u099c\u09be\u09b0 \u09b2\u0995\u09cd\u09b7\u09cd\u09af":"Fattening target"
c8=A.d([A.B(d2.h(0,"lot"))],u.m)
if(A.aw(d2.h(0,c0)))c8.push(A.al(c6.$1(c0)))
c7=new A.l("farm/bull",c7,q.$1(c8))
break
case"animal.sell":c7=$.b?"\u09aa\u09b6\u09c1 \u09ac\u09bf\u0995\u09cd\u09b0\u09bf":"Animal sold"
c7=new A.l(a3,c7,q.$1(A.d([r,p.$1(a5)],u.m)))
break
case"animal.gone":if(J.t(d2.h(0,"way"),"stolen"))c7=$.b?"\u09aa\u09b6\u09c1 \u099a\u09c1\u09b0\u09bf":"Animal stolen"
else c7=$.b?"\u09aa\u09b6\u09c1 \u09ae\u09be\u09b0\u09be \u0997\u09c7\u099b\u09c7":"Animal died"
c7=new A.l(b5,c7,q.$1(A.d([r,A.B(d2.h(0,"reason"))],u.m)))
break
case"herd.feed":c8=$.b?"\u0997\u09cb\u09af\u09bc\u09be\u09b2\u09c7\u09b0 \u0996\u09be\u09a6\u09cd\u09af":"Feed of the herd"
t=A.d([],u.m)
if(typeof d2.h(0,b9)=="string")t.push(A.jq(A.h(d2.h(0,b9))))
s=u.g
o=s.a(d2.h(0,b8))
o=A.r(A.u(J.T(o==null?B.e:o)),l)+"\u099f\u09bf \u09aa\u09b6\u09c1"
n=s.a(d2.h(0,b8))
n=""+J.T(n==null?B.e:n)+" animals"
t.push($.b?o:n)
s=s.a(d2.h(0,"feed"))
c7=J.P(s==null?B.e:s,c7)
s=c7.$ti
c7=new A.v(c7,c7.gj(0),s.i("v<i.E>"))
o=u.t
s=s.i("i.E")
while(c7.k()){n=c7.d
n=A.d([A.f((n==null?s.a(n):n).h(0,"g"))],o)
m=A.d([10],o)
m=A.fE(A.y(A.j(n),A.j(m)),2)
n=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
t.push(m+" "+n)}c7=new A.l(b3,c8,q.$1(t))
break
case"milk.test":c7=$.b?"\u09a6\u09c1\u09a7\u09c7\u09b0 \u09ae\u09be\u09a8":"Milk quality"
if(J.t(d2.h(0,"source"),"centre"))c8=$.b?"\u09b8\u0982\u0997\u09cd\u09b0\u09b9 \u0995\u09c7\u09a8\u09cd\u09a6\u09cd\u09b0\u09c7\u09b0 \u09b0\u09b8\u09bf\u09a6":"Receipt of the centre"
else c8=$.b?"\u09a8\u09bf\u099c\u09c7\u09b0 \u09aa\u09b0\u09c0\u0995\u09cd\u09b7\u09be":"Own test"
c8=A.d([c8],u.m)
if(A.aw(d2.h(0,c1))){t="\u09ab\u09cd\u09af\u09be\u099f "+A.a9(c6.$1(c1),2,l)+"%"
s="fat "+A.a9(c6.$1(c1),2,l)+"%"
c8.push($.b?t:s)}c7=new A.l("farm/vial",c7,q.$1(c8))
break
case"share.add":c7=new A.l(c2,$.b?"\u09b2\u09bf\u0982\u0995 \u09ac\u09be\u09a8\u09be\u09a8\u09cb":"Link made",r)
break
case"share.end":c7=new A.l(c2,$.b?"\u09b2\u09bf\u0982\u0995 \u09ac\u09a8\u09cd\u09a7":"Link ended",l)
break
case"treatment.save":c7=$.b?"\u099a\u09bf\u0995\u09bf\u09ce\u09b8\u09be":"Treatment"
c7=new A.l("farm/syringe",c7,q.$1(A.d([r,A.B(d2.h(0,"medicine"))],u.m)))
break
case"unit.save":c7=$.b?"\u09b6\u09c7\u09a1 \u09ac\u09be \u0997\u09cb\u09af\u09bc\u09be\u09b2":"Shed or barn"
c7=new A.l(c3,c7,A.B(d2.h(0,a2)))
break
case"unit.state":c7=$.b?"\u09b6\u09c7\u09a1\u09c7\u09b0 \u0985\u09ac\u09b8\u09cd\u09a5\u09be":"State of a shed"
c7=new A.l(c3,c7,q.$1(A.d([c5.$2("units",d2.h(0,"id")),A.jR(A.o(d2.h(0,"state")))],u.m)))
break
case"item.save":c7=$.b?"\u09ae\u099c\u09c1\u09a6\u09c7\u09b0 \u099c\u09bf\u09a8\u09bf\u09b8":"Thing in store"
c7=new A.l(b3,c7,A.B(d2.h(0,a2)))
break
case"party.save":c7=$.b?"\u09b2\u09c7\u09a8\u09a6\u09c7\u09a8\u09c7\u09b0 \u09a8\u09be\u09ae":"Trade partner"
c7=new A.l("ui/handshake",c7,A.B(d2.h(0,a2)))
break
case"farm.save":c7=$.b?"\u0996\u09be\u09ae\u09be\u09b0\u09c7\u09b0 \u09b8\u09c7\u099f\u09bf\u0982":"Settings of the farm"
c7=new A.l("ui/gear-six",c7,A.B(d2.h(0,a2)))
break
case"task.save":c7=$.b?"\u09a8\u09bf\u099c\u09c7\u09b0 \u0995\u09be\u099c":"Own task"
c7=new A.l(c,c7,A.B(d2.h(0,"title")))
break
case"task.mark":if(J.t(d2.h(0,"state"),"done"))c7=$.b?"\u0995\u09be\u099c \u09b9\u09af\u09bc\u09c7\u099b\u09c7":"Task done"
else c7=$.b?"\u0995\u09be\u099c \u09aa\u09b0\u09c7 \u09b0\u09be\u0996\u09be":"Task put off"
c7=new A.l("ui/check-circle",c7,typeof d2.h(0,"due_on")=="string"?A.Y(A.h(d2.h(0,"due_on"))):l)
break
case"task.end":c7=new A.l(c,$.b?"\u0995\u09be\u099c \u09ac\u09be\u09a6":"Task ended",l)
break
case"file.add":c7=J.t(d2.h(0,b),"voice")?"ui/microphone":"ui/camera"
if(J.t(d2.h(0,b),"voice"))c8=$.b?"\u0995\u09a5\u09be\u09b0 \u09a8\u09cb\u099f":"Spoken note"
else c8=$.b?"\u099b\u09ac\u09bf":"Photo"
c8=new A.l(c7,c8,r)
c7=c8
break
case"file.remove":c7=new A.l("ui/trash",$.b?"\u099b\u09ac\u09bf \u09ac\u09be \u0995\u09a5\u09be \u09b8\u09b0\u09be\u09a8\u09cb":"Photo or note taken away",l)
break
case"person.save":c7=$.b?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09a4\u09a5\u09cd\u09af":"Person"
c7=new A.l(c4,c7,A.B(d2.h(0,a2)))
break
case"person.stop":c7=new A.l(c4,$.b?"\u0995\u09b0\u09cd\u09ae\u09c0\u09b0 \u09aa\u09cd\u09b0\u09ac\u09c7\u09b6 \u09ac\u09a8\u09cd\u09a7":"Access ended",l)
break
case"person.pin":c7=new A.l(a6,$.b?"\u09a8\u09a4\u09c1\u09a8 PIN":"New PIN",l)
break
case"phone.remove":c7=new A.l("ui/device-mobile",$.b?"\u09ab\u09cb\u09a8 \u09ac\u09be\u09a6":"Phone removed",l)
break
case"review.decide":c7=new A.l("ui/check",$.b?"\u09b8\u09bf\u09a6\u09cd\u09a7\u09be\u09a8\u09cd\u09a4":"Decision",l)
break
case"entry.correct":c7=$.b?"\u09ad\u09c1\u09b2 \u09a0\u09bf\u0995 \u0995\u09b0\u09be":"Correction"
c7=new A.l("ui/pencil-simple-line",c7,A.B(d2.h(0,"reason")))
break
default:c7=new A.l(k,$.b?"\u09b2\u09c7\u0996\u09be":"Entry",r)
break}return c7},
jC(a){var t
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
iv(a){var t
switch(a){case"cash":t=$.b?"\u09b9\u09be\u09a4\u09c7 \u09a8\u0997\u09a6":"Cash in hand"
break
case"bkash":t=$.b?"\u09ac\u09bf\u0995\u09be\u09b6":"bKash"
break
case"nagad":t=$.b?"\u09a8\u0997\u09a6 \u09ae\u09cb\u09ac\u09be\u0987\u09b2":"Nagad mobile"
break
default:t=$.b?"\u09ac\u09cd\u09af\u09be\u0982\u0995":"Bank"
break}return t},
jR(a){var t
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
iB(a){var t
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
mz(a){var t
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
ey:function ey(a){this.a=a},
ez:function ez(a){this.a=a},
ex:function ex(a){this.a=a},
eu:function eu(){},
ev:function ev(){},
ew:function ew(a,b){this.a=a
this.b=b},
et:function et(){},
r(a,b){var t=$.b
return t?A.iZ(a,A.ba("[0-9]"),u.A.a(u.M.a(new A.fl())),null):a},
mx(a){var t=A.iZ(a,A.ba("[\u09e6-\u09ef]"),u.A.a(u.M.a(new A.fn())),null),s=A.ba("[,\\s]"),r=A.oR(t,s,"")
t=A.ba("^\\d{1,15}$")
return t.b.test(r)?A.bl(r):null},
u(a){var t,s,r=""+Math.abs(a),q=r.length
if(q<=3)return(a<0?"\u2212":"")+r
q-=3
t=A.iZ(B.d.v(r,0,q),A.ba("(\\d)(?=(\\d\\d)+$)"),u.A.a(u.M.a(new A.fm())),null)
s=a<0?"\u2212":""
return s+t+","+B.d.ac(r,q)},
a9(a,b,c){var t,s,r,q=[1,10,100,1000]
if(!(b>=0&&b<q.length))return A.e(q,b)
t=q[b]
s=Math.abs(a)
r=b===0?"":"."+B.d.bc(B.a.l(B.a.u(s,t)),b,"0")
q=a<0?"\u2212":""
return A.r(q+A.u(B.a.S(s,t))+r,c)},
aa(a,b){var t=b&&B.a.u(a,100)===0,s=Math.abs(a),r=t?A.r(A.u(B.a.p(s,100)),null):A.a9(s,2,null)
return(a<0?"\u2212":"")+"\u09f3"+r},
a4(a){var t=A.r(A.u(a),null)+" \u09a6\u09bf\u09a8",s=a===1?"1 day":A.r(A.u(a),null)+" days"
return $.b?t:s},
Y(a){var t,s,r,q=A.w(a),p=A.ix(q)-1
if(!(p>=0&&p<12))return A.e(B.u,p)
t=B.u[p]
p=A.r(""+A.iw(q),null)
s=t.a
r=t.b
s=$.b?s:r
return p+" "+s},
my(a,b){var t
switch(B.a.p(A.w(b+"T00:00:00Z").O(A.w(a+"T00:00:00Z")).a,864e8)){case 0:t=$.b?"\u0986\u099c":"Today"
break
case 1:t=$.b?"\u0997\u09a4\u0995\u09be\u09b2":"Yesterday"
break
case-1:t=$.b?"\u0986\u0997\u09be\u09ae\u09c0\u0995\u09be\u09b2":"Tomorrow"
break
default:t=A.Y(a)
break}return t},
jP(a){var t,s,r,q,p=A.bl(B.d.v(a,0,2)),o=B.d.ac(a,3)
if(p<4||p>=20)t="\u09b0\u09be\u09a4"
else if(p<6)t="\u09ad\u09cb\u09b0"
else{if(p<12)s="\u09b8\u0995\u09be\u09b2"
else if(p<15)s="\u09a6\u09c1\u09aa\u09c1\u09b0"
else s=p<18?"\u09ac\u09bf\u0995\u09be\u09b2":"\u09b8\u09a8\u09cd\u09a7\u09cd\u09af\u09be"
t=s}r=B.a.u(p,12)
if(r===0)r=12
s=""+r+":"
if($.b)s=t+" "+A.r(s+o,null)
else{q=p<12?"am":"pm"
q=s+o+" "+q
s=q}return s},
k0(a){var t
switch(a){case"bag":t=$.b?"\u09ac\u09b8\u09cd\u09a4\u09be":"bags"
break
case"mon":t=$.b?"\u09ae\u09a3":"maunds"
break
default:t=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
break}return t},
k_(a){var t
switch(a){case"hali":t=$.b?"\u09b9\u09be\u09b2\u09bf":"hali"
break
case"dozen":t=$.b?"\u09a1\u099c\u09a8":"dozen"
break
case"tray":t=$.b?"\u099f\u09cd\u09b0\u09c7":"trays"
break
default:t=$.b?"\u099f\u09bf":"eggs"
break}return t},
al(a){var t=u.t,s=A.d([a],t)
t=A.d([10],t)
t=A.fE(A.y(A.j(s),A.j(t)),2)
s=$.b?"\u0995\u09c7\u099c\u09bf":"kg"
return t+" "+s},
by(a){var t=u.t,s=A.d([a],t)
t=A.d([100],t)
t=A.fE(A.y(A.j(s),A.j(t)),1)
s=$.b?"\u09b2\u09bf\u099f\u09be\u09b0":"litres"
return t+" "+s},
fE(a,b){var t=b===1?10:100
if(B.a.u(a,t)===0)return A.r(A.u(B.a.S(a,t)),null)
if(b===2&&B.a.u(a,10)===0)return A.a9(B.a.p(a,10),1,null)
return A.a9(a,b,null)},
fl:function fl(){},
fn:function fn(){},
fm:function fm(){},
cm:function cm(a){this.a=a},
ak(a){var t
u.g.a(a)
t=a==null?B.e:a
return J.P(t,u.P)},
iE(d2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1="id",c2="placed_on",c3=864e8,c4="unit_id",c5="batch_id",c6="animal_id",c7=u.P,c8=c7.a(d2.h(0,"me")),c9=u.j.a(c8.h(0,"can")),d0=A.h(d2.h(0,"today")),d1=J.J(c9)
if(!d1.H(c9,"daily"))return A.d([],u.X)
t=c7.a(d2.h(0,"farm")).h(0,"settings")
s=u.f
r=s.b(t)?t:B.f
q=A.ak(d2.h(0,"marks"))
p=A.d([],u.X)
if(J.t(c7.a(d2.h(0,"farm")).h(0,"mode"),"easy")){o=u.g.a(r.h(0,"extras"))
n=J.dJ(o==null?B.e:o,"weigh")}else n=!0
m=new A.fv(q,d0,p)
for(o=A.ak(d2.h(0,"batches")),l=o.$ti,o=new A.v(o,o.gj(0),l.i("v<i.E>")),k=u.N,j=u.ab,i=u.g,h=u.b1,g=d0+"T00:00:00Z",l=l.i("i.E");o.k();){f=o.d
if(f==null)f=l.a(f)
if(!B.eR.H(0,f.h(0,"state")))continue
e=A.h(f.h(0,c1))
d=A.jX(f,d0)
if(d.length!==0)m.$4$about$n("missing:"+e,B.c.gaa(d),e,d.length)
if(!A.jW(f).H(0,d0)){c=A.B(r.h(0,"time_daily"))
if(c==null)c="07:00"
m.$4$about$time("daily:"+e,d0,e,c)}c=A.B(c7.a(f.h(0,"figures")).h(0,"avg_on"))
if(c==null)c=A.h(f.h(0,c2))
b=A.q(r.h(0,"weigh_days"))
if(b==null)b=7
a=B.d.v(A.w(c+"T00:00:00Z").E(864e8*b).D(),0,10)
if(n){if(a===d0)c=0
else c=a<d0?-1:1
c=c<=0}else c=!1
if(c)m.$3$about("weigh:"+e,a,e)
a0=s.b(f.h(0,"plan"))?s.a(f.h(0,"plan")):B.f
a1=A.h(f.h(0,c2))
f=A.w(g)
c=a1+"T00:00:00Z"
b=A.w(c)
a2=B.a.p(f.b-b.b+1000*(f.a-b.a),c3)
b=A.d([],h)
f=i.a(a0.h(0,"widen"))
f=J.ab(f==null?B.e:f)
while(f.k())b.push(new A.bB(A.f(f.gn()),null))
f=A.d([],h)
a3=i.a(a0.h(0,"light"))
a3=J.P(a3==null?B.e:a3,s)
a4=a3.$ti
a3=new A.v(a3,a3.gj(0),a4.i("v<i.E>"))
a4=a4.i("i.E")
while(a3.k()){a5=a3.d
if(a5==null)a5=a4.a(a5)
f.push(new A.bB(A.f(a5.h(0,"day")),A.q(a5.h(0,"min"))))}a6=A.z(["widen",b,"light",f],k,j)
for(f=new A.b2(a6,a6.r,a6.e,A.H(a6).i("b2<1,2>"));f.k();){b=f.d
a7=b.a
b=J.l6(b.b,new A.fw(a2))
a8=A.af(b,b.$ti.i("k.E"))
if(a8.length===0)continue
a9=B.c.aK(a8,new A.fx())
m.$4$about$n(a7+":"+e,B.d.v(A.w(c).E(864e8*a9.a).D(),0,10),e,a9.b)}}for(s=A.ak(d2.h(0,"units")),o=s.$ti,s=new A.v(s,s.gj(0),o.i("v<i.E>")),o=o.i("i.E");s.k();){l=s.d
if(l==null)l=o.a(l)
b0=A.B(l.h(0,"rest_until"))
j=!1
if(J.t(l.h(0,"state"),"resting"))if(b0!=null){if(b0===d0)j=0
else j=b0<d0?-1:1
j=j<=0}if(j)m.$3$about("rest:"+A.o(l.h(0,c1)),b0,A.h(l.h(0,c1)))}for(s=A.ak(d2.h(0,"plans")),o=s.$ti,s=new A.v(s,s.gj(0),o.i("v<i.E>")),o=o.i("i.E"),l=u.z;s.k();){j=s.d
if(j==null)j=o.a(j)
b1=A.h(j.h(0,"place_on"))
b2=B.d.v(A.w(b1+"T00:00:00Z").E(-6048e8).D(),0,10)
if(b1===d0)h=0
else h=b1<d0?-1:1
if(h<=0)m.$4$about$n("place:"+A.o(j.h(0,c1)),b1,A.B(j.h(0,c4)),A.f(j.h(0,"birds")))
else{if(b2===d0)h=0
else h=b2<d0?-1:1
if(h<=0){h=A.o(j.h(0,c1))
f=A.B(j.h(0,c4))
j=A.f(j.h(0,"birds"))
m.$5$about$more$n("book:"+h,b2,f,A.z(["on",b1],k,l),j)}}}for(s=A.ak(d2.h(0,"hatches")),o=s.$ti,s=new A.v(s,s.gj(0),o.i("v<i.E>")),o=o.i("i.E");s.k();){j=s.d
if(j==null)j=o.a(j)
if(j.h(0,"hatched_on")!=null)continue
h=A.h(j.h(0,"set_on"))
f=A.f(j.h(0,"days"))
b3=B.d.v(A.w(h+"T00:00:00Z").E(864e8*f).D(),0,10)
f=A.h(j.h(0,"set_on"))
h=A.f(j.h(0,"check_day"))
b4=B.d.v(A.w(f+"T00:00:00Z").E(864e8*h).D(),0,10)
if(b3===d0)h=0
else h=b3<d0?-1:1
if(h<=0){h=A.o(j.h(0,c1))
f=A.f(j.h(0,"eggs"))
m.$4$more$n("hatch:"+h,b3,A.z(["title",j.h(0,"name")],k,l),f)}else{if(b4===d0)h=0
else h=b4<d0?-1:1
if(h<=0&&j.h(0,"checked_on")==null){h=A.o(j.h(0,c1))
f=A.f(j.h(0,"eggs"))
m.$4$more$n("candle:"+h,b4,A.z(["title",j.h(0,"name")],k,l),f)}}}s=A.ak(d2.h(0,"animals"))
o=s.$ti
b5=new A.A(s,o.i("x(i.E)").a(new A.fy()),o.i("A<i.E>")).gj(0)
if(b5>0)for(b6=0;b6<2;++b6){s={}
o=B.aM[b6]
s.a=null
s.a=o.a
b7=o.b
o=i.a(d2.h(0,"milk"))
o=J.P(o==null?B.e:o,c7)
if(!o.ad(o,new A.fz(s,d0))){s=s.a
o=A.B(r.h(0,"time_"+s))
if(o==null)o=b7
m.$4$n$time("milk:"+s,d0,b5,o)}}A.mF(d2,r,m)
for(c7=A.ak(d2.h(0,"items")),s=c7.$ti,c7=new A.v(c7,c7.gj(0),s.i("v<i.E>")),s=s.i("i.E");c7.k();){o=c7.d
if(o==null)o=s.a(o)
j=A.f(o.h(0,"in_store"))
i=A.q(o.h(0,"use_per_day"))
if(i==null)i=0
if(i>0)b8=B.a.S(j>0?j:0,i)
else b8=null
if(J.t(o.h(0,"kind"),"feed")&&b8!=null&&b8<=3)m.$4$about$n("feed_low:"+A.o(o.h(0,c1)),d0,A.h(o.h(0,c1)),b8)}for(c7=A.ak(d2.h(0,"holds")),s=c7.$ti,c7=new A.v(c7,c7.gj(0),s.i("v<i.E>")),o=u.s,s=s.i("i.E");c7.k();){j=c7.d
if(j==null)j=s.a(j)
i=A.d([],o)
for(b6=0;b6<3;++b6){b9=B.dF[b6]
h=b9+"_days"
f=A.q(j.h(0,h))
if((f==null?0:f)>0){f=A.h(j.h(0,"last_dose_on"))
f=A.il(A.q(j.h(0,h)),f).a===d0
h=f}else h=!1
if(h)i.push(b9)}if(i.length!==0){h=A.o(j.h(0,c1))
f=j.h(0,c5)
m.$4$about$more("hold_ends:"+h,d0,A.B(f==null?j.h(0,c6):f),A.z(["what",i],k,l))}}for(c7=A.ak(d2.h(0,"tasks")),s=c7.$ti,c7=new A.v(c7,c7.gj(0),s.i("v<i.E>")),s=s.i("i.E");c7.k();){o=c7.d
if(o==null)o=s.a(o)
if(o.h(0,"for_id")!=null&&!J.t(o.h(0,"for_id"),c8.h(0,c1))&&!d1.H(c9,"accept"))continue
a=A.h(o.h(0,"due_on"))
c0=A.q(o.h(0,"repeat_days"))
if(c0!=null){if(a===d0)j=0
else j=a<d0?-1:1
j=j<0}else j=!1
if(j){j=A.w(g)
i=a+"T00:00:00Z"
h=A.w(i)
h=B.a.S(B.a.p(j.b-h.b+1000*(j.a-h.a),c3),c0)
a=B.d.v(A.w(i).E(864e8*(h*c0)).D(),0,10)}if(a===d0)j=0
else j=a<d0?-1:1
if(j<=0){j=A.o(o.h(0,c1))
i=A.B(o.h(0,"time"))
h=o.h(0,c4)
if(h==null)h=o.h(0,c5)
h=A.B(h==null?o.h(0,c6):h)
f=A.a6(k,l)
f.m(0,"title",o.h(0,"title"))
o=o.h(0,"group")
if(o!=null)f.m(0,"group",o)
m.$5$about$more$time("own:"+j,a,h,f,i)}}B.c.a0(p,new A.fA(new A.fB()))
return p},
mF(c8,c9,d0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="animal_id",b7="served_on",b8="state",b9="id",c0=864e8,c1="calved_on",c2=A.h(c8.h(0,"today")),c3=new A.ft(c2),c4=u.N,c5=u.P,c6=A.a6(c4,c5),c7=A.a6(c4,c4)
for(t=A.ak(c8.h(0,"services")),s=t.$ti,t=new A.v(t,t.gj(0),s.i("v<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
q=A.h(r.h(0,b6))
p=A.h(r.h(0,b7))
o=c7.h(0,q)
if(o==null)o=""
if(o===p)o=0
else o=o<p?-1:1
if(o<0)c7.m(0,q,p)
if(r.h(0,"ended_on")==null&&B.eQ.H(0,r.h(0,b8)))c6.m(0,q,r)}for(t=A.ak(c8.h(0,"animals")),s=t.$ti,t=new A.v(t,t.gj(0),s.i("v<i.E>")),r=u.f,s=s.i("i.E"),o=c2+"T00:00:00Z",n=u.z,m=u.g,l=u.s;t.k();){k=t.d
if(k==null)k=s.a(k)
j=A.B(k.h(0,"species"))
if(j==null)j="cow"
q=j==="cow"
i=c9.h(0,"species")
if(q)h=c9
else h=r.b(i)&&r.b(i.h(0,j))?r.a(i.h(0,j)):B.f
j=A.q(h.h(0,"cycle_days"))
if(j==null)j=q?21:b5
g=A.q(h.h(0,"gestation_days"))
if(g==null)g=q?283:b5
f=A.q(h.h(0,"dry_days"))
if(f==null)f=q?60:b5
e=A.q(h.h(0,"check_days"))
if(e==null)e=q?35:b5
d=A.q(h.h(0,"wait_days"))
if(d==null)d=q?45:0
d=[e,j,f,g,d]
c=A.h(k.h(0,b9))
if(J.t(k.h(0,b8),"calf")){b=r.b(k.h(0,"care"))?r.a(k.h(0,"care")):B.f
a=A.B(k.h(0,"born_on"))
k=A.d([],l)
if(b.h(0,"colostrum_min")==null)k.push("colostrum")
if(b.h(0,"navel_on")==null)k.push("navel")
if(a==null)continue
j=A.w(o)
g=a+"T00:00:00Z"
f=A.w(g)
a0=B.a.p(j.b-f.b+1000*(j.a-f.a),c0)
a1=A.q(c9.h(0,"wean_days"))
if(a0<=3&&k.length!==0)d0.$4$about$more("calf:"+c,a,c,A.z(["what",k],c4,n))
if(a1!=null&&a0>=a1)d0.$4$about$n("wean:"+c,B.d.v(A.w(g).E(864e8*a1).D(),0,10),c,a0)
continue}if(!J.t(k.h(0,"sex"),"f"))continue
a2=c6.h(0,c)
a3=A.B(k.h(0,c1))
if(a2==null){a4=c7.h(0,c)
if(a4==null)a4=""
j=m.a(k.h(0,"events"))
j=J.P(j==null?B.e:j,c5)
g=j.$ti
j=new A.v(j,j.gj(0),g.i("v<i.E>"))
g=g.i("i.E")
while(j.k()){f=j.d
if(f==null)f=g.a(f)
if(J.t(f.h(0,"kind"),"heat")){e=A.h(f.h(0,"on"))
if(e===a4)e=0
else e=e<a4?-1:1
e=e>0}else e=!1
if(e)a4=A.h(f.h(0,"on"))}j=a3==null
if(!j){g=A.w(o)
f=A.w(a3+"T00:00:00Z")
a5=B.a.p(g.b-f.b+1000*(g.a-f.a),c0)>=d[4]}else a5=!0
if(a4!==""){j=j?"":a3
if(a4===j)j=0
else j=a4<j?-1:1
j=j>=0&&a5&&d[1]!=null}else j=!1
if(j){j=d[1]
j.toString
a6=A.jg(j,B.d.v(A.w(o).E(-864e8).D(),0,10),a4)
j=B.d.v(A.w(o).E(c0).D(),0,10)
if(a6===j)j=0
else j=a6<j?-1:1
if(j<=0){if(a6===c2)j=0
else j=a6<c2?-1:1
j=j<0?a6:c2
d0.$4$about$more("heat:"+c,j,c,A.z(["on",a6],c4,n))}}}else{a7=A.h(a2.h(0,b7))
if(!J.t(a2.h(0,b8),"pregnant")){j=d[1]
a8=j==null?b5:B.d.v(A.w(a7+"T00:00:00Z").E(864e8*j).D(),0,10)
j=d[0]
a9=j==null?b5:B.d.v(A.w(a7+"T00:00:00Z").E(864e8*j).D(),0,10)
if(a9!=null&&c3.$1(a9)){if(J.t(a2.h(0,b8),"waiting")){j=A.o(a2.h(0,b9))
g=A.w(o)
f=A.w(a7+"T00:00:00Z")
d0.$4$about$n("pregnancy:"+j,a9,c,B.a.p(g.b-f.b+1000*(g.a-f.a),c0))}}else{j=!1
if(a8!=null)if(c3.$1(a8)){j=A.w(o)
g=A.w(a8+"T00:00:00Z")
g=B.a.p(j.b-g.b+1000*(j.a-g.a),c0)<=3
j=g}if(j)d0.$3$about("return:"+A.o(a2.h(0,b9)),a8,c)}}else{j=d[3]
if(j!=null){b0=B.d.v(A.w(a7+"T00:00:00Z").E(864e8*j).D(),0,10)
j=b0+"T00:00:00Z"
g=A.w(j)
f=A.w(o)
b1=B.a.p(g.b-f.b+1000*(g.a-f.a),c0)
if(J.t(k.h(0,b8),"milking")&&d[2]!=null){g=d[2]
g.toString
b2=B.d.v(A.w(j).E(864e8*-g).D(),0,10)
if(c3.$1(b2))d0.$4$about$n("dry:"+c,b2,c,b1)}b3=B.d.v(A.w(j).E(-12096e8).D(),0,10)
if(c3.$1(b3))d0.$5$about$more$n("calve:"+A.o(a2.h(0,b9)),b3,c,A.z(["on",b0],c4,n),b1)}}}if(J.t(k.h(0,b8),"milking")){k=m.a(c8.h(0,"milk"))
k=J.P(k==null?B.e:k,c5)
j=A.q(c9.h(0,"signal_percent"))
b4=A.mG(k,c,c2,j==null?15:j)
if(b4!=null)d0.$4$about$n("milk_drop:"+c,c2,c,b4)}}for(c4=A.ak(c8.h(0,"calvings")),c5=c4.$ti,c4=new A.v(c4,c4.gj(0),c5.i("v<i.E>")),c5=c5.i("i.E");c4.k();){t=c4.d
if(t==null)t=c5.a(t)
if(J.t(t.h(0,"placenta"),"waiting")){s=A.o(t.h(0,b9))
r=A.h(t.h(0,c1))
o=A.B(t.h(0,"time"))
d0.$4$about$time("placenta:"+s,r,A.h(t.h(0,b6)),o)}}},
mG(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=null,j=u.N,i=u.S,h=A.a6(j,i),g=A.a6(j,i)
for(j=a.$ti,t=new A.v(a,a.gj(0),j.i("v<i.E>")),s=u.f,j=j.i("i.E");t.k();){r=t.d
if(r==null)r=j.a(r)
q=A.h(r.h(0,"on"))
p=s.b(r.h(0,"cows"))?A.q(s.a(r.h(0,"cows")).h(0,b)):k
if(p!=null){if(q===c)r=0
else r=q<c?-1:1
r=r>=0}else r=!0
if(r)continue
r=h.h(0,q)
h.m(0,q,(r==null?0:r)+p)
r=g.h(0,q)
g.m(0,q,(r==null?0:r)+1)}o=A.O(c,-1)
n=new A.b4(g,g.$ti.i("b4<2>")).I(0,0,new A.fu(),i)
if(h.h(0,o)!=null){j=g.h(0,o)
j.toString
j=j<n}else j=!0
if(j)return k
j=h.h(0,o)
j.toString
i=A.d([],u.bN)
for(t=o+"T00:00:00Z",m=7;m>0;--m){l=B.d.v(A.w(t).E(864e8*-m).D(),0,10)
s=g.h(0,l)
i.push((s==null?0:s)===n?h.h(0,l):k)}j=A.ji(i,d,j).a
if(j[3]==="low"){j=j[1]
j.toString
i=u.t
j=A.d([-j],i)
i=A.d([10],i)
i=A.y(A.j(j),A.j(i))
j=i}else j=k
return j},
jX(a,b){var t,s,r=A.jW(a),q=A.O(b,-30),p=a.h(0,"counted_from"),o=A.h(p==null?a.h(0,"placed_on"):p)
p=A.d([],u.s)
t=B.d.A(o,q)>0?o:q
for(;;){if(t===b)s=0
else s=t<b?-1:1
if(!(s<0))break
if(!r.H(0,t))p.push(t)
t=B.d.v(A.w(t+"T00:00:00Z").E(864e8).D(),0,10)}return p},
jW(a){var t,s,r,q=A.md(u.N)
for(t=A.ak(a.h(0,"days")),s=t.$ti,t=new A.v(t,t.gj(0),s.i("v<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
if(J.t(r.h(0,"written"),!0))q.q(0,A.h(r.h(0,"on")))}return q},
fv:function fv(a,b,c){this.a=a
this.b=b
this.c=c},
fw:function fw(a){this.a=a},
fx:function fx(){},
fy:function fy(){},
fz:function fz(a,b){this.a=a
this.b=b},
fB:function fB(){},
fA:function fA(a){this.a=a},
ft:function ft(a){this.a=a},
fu:function fu(){},
f4:function f4(a){this.a=a
this.b=0},
mo(a){var t=$.j1()
if(t.b.test(a))return A.d([A.mq(a)],u.v)
t=$.kJ()
if(t.b.test(a)){if(!B.d.H(a,t))A.a_(A.aN(a.length>10?B.d.v(a,0,10)+"...":a,"alphaNumeric","String does not contain valid ALPHA-NUM character set"))
return A.d([new A.dh(a)],u.v)}t=new A.bq(a)
if(t.ad(t,new A.f6()))return A.d([new A.di(26),new A.cb(B.t.b4(a))],u.v)
return A.d([new A.cb(B.t.b4(a))],u.v)},
mq(a){var t,s,r,q,p,o,n=$.j1()
if(!n.b.test(a))throw A.m(A.aN(a.length>10?B.d.v(a,0,10)+"...":a,"numberString","string can only contain digits 0-9"))
n=a.length
t=new Uint8Array(n)
for(s=new A.bq(a),r=u.x,s=new A.v(s,s.gj(0),r.i("v<i.E>")),r=r.i("i.E"),q=0;s.k();q=o){p=s.d
if(p==null)p=r.a(p)
o=q+1
if(!(q<n))return A.e(t,q)
t[q]=p-48}return new A.dj(t)},
f6:function f6(){},
cb:function cb(a){this.b=a},
dj:function dj(a){this.a=a},
dh:function dh(a){this.a=a},
f3:function f3(){},
di:function di(a){this.a=a},
f7:function f7(a,b){this.a=a
this.b=b},
eJ:function eJ(a,b){this.a=a
this.b=b},
bw:function bw(a,b,c){this.c=a
this.a=b
this.b=c},
iy(a,b){var t,s,r,q,p
for(t=a.a,s=t.length,r=0,q=0;q<t.length;t.length===s||(0,A.Z)(t),++q){p=t[q]
r+=4+p.gab().aL(b)+p.gV(p)}return r},
f8:function f8(a){this.a=a},
f9(a,b){var t,s,r,q,p,o=a.length,n=0
for(;;){if(!(n<o&&a[n]===0))break;++n}t=o-n
s=t+b
r=new Uint8Array(s)
for(q=0;q<t;++q){p=q+n
if(!(p<o))return A.e(a,p)
p=a[p]
if(!(q<s))return A.e(r,q)
r[q]=p}return new A.dk(r)},
dk:function dk(a){this.a=a},
mn(a,b,c){var t,s,r,q,p,o
if(c<1||c>40)A.a_(A.a1(c,1,40,"minTypeNumber",null))
t=A.iy(b,1)
s=A.iy(b,10)
r=A.iy(b,27)
for(q=c;q<=40;++q){p=A.jL(q,a)
A:{if(q<10){o=t
break A}if(q<27){o=s
break A}o=r
break A}if(o<=p)return q}throw A.m(new A.eJ(r,A.jL(40,a)))},
nd(a,b,c){var t,s,r,q,p,o,n,m,l,k=A.mr(a,b)
for(t=k.length,s=0,r=0;r<t;++r)s+=k[r].b*8
q=new A.f4(new Uint8Array(32))
for(p=0;p<c.length;++p){o=c[p]
q.L(o.gab().c,4)
q.L(o.gj(o),o.gab().aL(a))
o.al(q)}if(q.b+4<=s)q.L(0,4)
n=8-B.a.u(q.b,8)
if(n<8)q.L(0,n)
for(m=0;;m=l){if(q.b>=s)break
l=m+1
q.L((m&1)===0?236:17,8)}return A.nc(q,k)},
nc(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a1.length,d=u.w,c=A.c3(e,null,!1,d),b=a1.length,a=A.c3(b,null,!1,d)
for(t=0,s=0,r=0,q=0;d=a1.length,q<d;++q,t=n){d=a1[q]
p=d.b
o=d.a-p
s=Math.max(s,p)
r=Math.max(r,o)
d=a0.a
n=t+p
m=new Uint8Array(d.subarray(t,A.kn(t,n,d.length)))
B.c.m(c,q,m)
B.c.m(a,q,A.nb(m,o))}for(l=0,k=0;k<d;++k)l+=a1[k].a
j=new Uint8Array(l)
for(i=0,k=0;k<s;++k)for(q=0;q<d;++q){if(!(q<e))return A.e(c,q)
m=c[q]
if(k<m.length){h=i+1
g=m[k]
if(!(i>=0&&i<l))return A.e(j,i)
j[i]=g
i=h}}for(k=0;k<r;++k)for(q=0;q<d;++q){if(!(q<b))return A.e(a,q)
f=a[q]
if(k<f.length){h=i+1
e=f[k]
if(!(i>=0&&i<l))return A.e(j,i)
j[i]=e
i=h}}return j},
nb(a,b){var t,s,r,q,p,o=A.nj(b),n=o.a.length-1,m=A.f9(a,n).bY(o),l=new Uint8Array(n)
for(t=m.a,s=t.length,r=0;r<n;++r){q=r+s-n
if(q>=0){if(!(q<s))return A.e(t,q)
p=t[q]}else p=0
if(!(r<n))return A.e(l,r)
l[r]=p}return l},
nj(a){var t,s=u.t,r=A.f9(A.d([1],s),0)
for(t=0;t<a;++t)r=r.bZ(A.f9(A.d([1,$.dH()[B.a.u(t,255)]],s),0))
return r},
f5:function f5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
mp(a){var t,s,r,q,p,o,n,m,l,k,j,i=a.c,h=a.a,g=a.b,f=i*i,e=new Uint8Array(f),d=new A.cc(i,h,g,e)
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
t=A.jK(a,0,s)
r=a.e
if(r==null){r=A.nd(h,g,a.d.a)
a.sbq(r)}t.bz(r)
q=new Uint8Array(f)
for(p=17976931348623157e292,o=0,n=null,m=0;m<8;++m){B.h.ag(q,0,f,s)
l=new A.cc(i,h,g,q)
l.bn(m,e)
k=A.nG(l)
if(k<p){if(n==null)n=new Uint8Array(f)
B.h.ag(n,0,f,q)
o=m
p=k}}n.toString
j=A.jK(a,o,n)
j.b_(o,!1)
if(j.b>=7)j.b0(!1)
return j},
jK(a,b,c){return new A.cc(a.c,a.a,a.b,c)},
nG(a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a7.a,a6=a7.e
for(t=a5-1,s=a6.length,r=a5-6,q=2*a5,p=3*a5,o=4*a5,n=5*a5,m=6*a5,l=0,k=0,j=0;j<a5;++j){i=j*a5
for(h=j<t,g=j>0,f=j<r,e=0;e<a5;++e){d=i+e
if(!(d<s))return A.e(a6,d)
c=a6[d]
b=c===2
if(b)++k
if(g){a=d-a5
if(e>0){a0=a-1
if(!(a0>=0))return A.e(a6,a0)
a0=a6[a0]===c}else a0=!1
a1=a0?1:0
if(!(a>=0))return A.e(a6,a)
if(a6[a]===c)++a1
if(e<t&&a6[a+1]===c)++a1}else a1=0
a0=e>0
if(a0){a2=d-1
if(!(a2>=0))return A.e(a6,a2)
a2=a6[a2]===c}else a2=!1
if(a2)++a1
a2=e<t
if(a2){a3=d+1
if(!(a3<s))return A.e(a6,a3)
a3=a6[a3]===c}else a3=!1
if(a3)++a1
if(h){a4=d+a5
if(a0){a0=a4-1
if(!(a0<s))return A.e(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1
if(!(a4<s))return A.e(a6,a4)
if(a6[a4]===c)++a1
if(a2){a0=a4+1
if(!(a0<s))return A.e(a6,a0)
a0=a6[a0]===c}else a0=!1
if(a0)++a1}if(a1>5)l+=3+a1-5
if(h&&a2){a0=d+1
if(!(a0<s))return A.e(a6,a0)
a2=!1
if(c===a6[a0]){a0=d+a5
if(!(a0<s))return A.e(a6,a0)
if(c===a6[a0]){++a0
if(!(a0<s))return A.e(a6,a0)
a0=c===a6[a0]}else a0=a2}else a0=a2
if(a0)l+=3}if(b){b=!1
if(e<r){a0=d+1
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===1){a0=d+2
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===2){a0=d+3
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===2){a0=d+4
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===2){a0=d+5
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===1){b=d+6
if(!(b<s))return A.e(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40
b=!1
if(f){a0=d+a5
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===1){a0=d+q
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===2){a0=d+p
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===2){a0=d+o
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===2){a0=d+n
if(!(a0<s))return A.e(a6,a0)
if(a6[a0]===1){b=d+m
if(!(b<s))return A.e(a6,b)
b=a6[b]===2}}}}}}if(b)l+=40}}}return l+Math.abs(100*k/a5/a5-50)/5*10},
no(a){var t
switch(a){case 0:t=new A.hS()
break
case 1:t=new A.hT()
break
case 2:t=new A.hU()
break
case 3:t=new A.hV()
break
case 4:t=new A.hW()
break
case 5:t=new A.hX()
break
case 6:t=new A.hY()
break
case 7:t=new A.hZ()
break
default:t=A.a_(A.aN(a,"maskPattern","Invalid mask pattern"))}return t},
cc:function cc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.e=d},
hS:function hS(){},
hT:function hT(){},
hU:function hU(){},
hV:function hV(){},
hW:function hW(){},
hX:function hX(){},
hY:function hY(){},
hZ:function hZ(){},
mr(a,b){var t,s,r,q,p,o,n,m=A.kq(a,b),l=m.length,k=l/3|0,j=A.d([],u.fh)
for(t=0;t<k;++t){s=t*3
if(!(s<l))return A.e(m,s)
r=m[s]
q=s+1
if(!(q<l))return A.e(m,q)
p=m[q]
s+=2
if(!(s<l))return A.e(m,s)
o=m[s]
for(n=0;n<r;++n)B.c.q(j,new A.dl(p,o))}return j},
jL(a,b){var t,s,r,q,p=A.kq(a,b),o=p.length,n=o/3|0
for(t=0,s=0;s<n;++s){r=s*3
if(!(r<o))return A.e(p,r)
q=p[r]
r+=2
if(!(r<o))return A.e(p,r)
t+=q*p[r]*8}return t},
kq(a,b){var t
switch(b.a){case 1:t=(a-1)*4
if(!(t>=0&&t<160))return A.e(B.i,t)
t=B.i[t]
break
case 0:t=(a-1)*4+1
if(!(t>=0&&t<160))return A.e(B.i,t)
t=B.i[t]
break
case 3:t=(a-1)*4+2
if(!(t>=0&&t<160))return A.e(B.i,t)
t=B.i[t]
break
case 2:t=(a-1)*4+3
if(!(t>=0&&t<160))return A.e(B.i,t)
t=B.i[t]
break
default:t=null}return t},
dl:function dl(a,b){this.a=a
this.b=b},
dE(){var t=u.V.a($.R.h(0,"farm"))
t=t==null?null:t.h(0,"settings")
return new A.cm(u.f.b(t)?t:B.f)},
kw(a){return A.z(["icon",a.a,"title",a.b,"under",a.c],u.N,u.z)},
nM(a){var t,s=$.R.h(0,"standards")
A:{if(u.f.b(s)){t=u.c9.a(s.h(0,A.o(a.h(0,"standard_id"))))
break A}t=null
break A}return t},
oN(){var t,s=new A.ie()
if(typeof s=="function")A.a_(A.bM("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.na,s)
t[$.j_()]=s
v.G.farmCore=t},
fY:function fY(){},
fZ:function fZ(){},
h_:function h_(){},
ha:function ha(){},
hl:function hl(){},
hw:function hw(){},
hH:function hH(){},
hN:function hN(){},
hO:function hO(){},
hP:function hP(){},
hQ:function hQ(){},
h0:function h0(){},
h1:function h1(){},
h2:function h2(){},
h3:function h3(){},
h4:function h4(){},
h5:function h5(){},
h6:function h6(){},
h7:function h7(){},
h8:function h8(){},
h9:function h9(){},
hb:function hb(){},
hc:function hc(){},
hd:function hd(){},
he:function he(){},
hf:function hf(){},
hg:function hg(){},
hh:function hh(){},
hi:function hi(){},
hj:function hj(){},
hk:function hk(){},
hm:function hm(){},
hn:function hn(){},
ho:function ho(){},
hp:function hp(){},
hq:function hq(){},
hr:function hr(){},
hs:function hs(){},
ht:function ht(){},
hu:function hu(){},
hv:function hv(){},
hx:function hx(){},
hy:function hy(){},
hz:function hz(){},
hA:function hA(){},
hB:function hB(){},
hC:function hC(){},
hD:function hD(){},
hE:function hE(){},
hF:function hF(){},
hG:function hG(){},
hI:function hI(){},
hJ:function hJ(){},
hK:function hK(){},
hL:function hL(){},
hM:function hM(){},
ie:function ie(){},
kE(a){return v.mangledGlobalNames[a]},
na(a,b,c,d){u.Z.a(a)
A.f(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
nU(a,b){var t,s,r,q,p,o,n,m,l,k,j
switch(a){case"batchResult":t=A.f(b.h(0,"placed"))
s=A.f(b.h(0,"ageDays"))
r=A.f(b.h(0,"feedG"))
q=A.f(b.h(0,"costP"))
p=A.d([],u.ae)
for(o=J.ab(u.R.a(b.h(0,"sales")));o.k();){n=o.gn()
m=J.J(n)
l=A.f(m.h(n,"birds"))
k=A.f(m.h(n,"weightG"))
p.push(new A.cD(A.f(m.h(n,"amountP")),l,k))}t=A.lk(s,q,r,t,p).a
return A.z(["birds",t[0],"weightG",t[6],"incomeP",t[4],"profitP",t[5],"fcrX100",t[3],"epef",t[2],"costPerKgP",t[1]],u.N,u.I)
case"keepOneDay":j=u.eq.a(A.bH(A.oa(),b))
return A.z(["gainP",j.b,"advice",j.a],u.N,u.K)
case"breedingDates":j=u.a5.a(A.bH(A.nY(),b))
t=u.N
return A.z(["returnCheck",j.c,"dryOff",j.b,"calving",j.a],t,t)
case"openDays":j=u.bP.a(A.bH(A.of(),b))
return A.z(["open",j.b,"lost",j.a],u.N,u.S)
case"serveAt":j=u.cI.a(A.bH(A.ok(),b))
return A.z(["on",j.b,"minute",j.a],u.N,u.K)
case"creditCost":j=u.dX.a(A.bH(A.o_(),b))
return A.z(["extraP",j.a,"percentX10",j.b,"yearPercent",j.c],u.N,u.I)
case"withdrawal":j=u.fc.a(A.bH(A.oo(),b))
return A.z(["known",j.c,"heldThrough",j.b,"freeFrom",j.a],u.N,u.O)
case"trend":t=A.f(b.h(0,"today"))
t=A.ji(A.c4(u.R.a(b.h(0,"last7")),!0,u.I),A.f(b.h(0,"limitPercent")),t).a
return A.z(["average",t[0],"changeX10",t[1],"signal",t[3],"estimated",t[2]],u.N,u.O)
case"split":return A.lD(A.f(b.h(0,"amountP")),A.c4(u.R.a(b.h(0,"weights")),!0,u.S))
case"milkUnexplained":return A.f(b.h(0,"totalMl"))-A.bp(A.c4(u.R.a(b.h(0,"usedMl")),!0,u.S))}t=$.kX().h(0,a)
t.toString
return A.bH(t,b)},
bH(a,b){var t,s,r=A.a6(u.h,u.z)
for(t=b.gY(),t=t.gt(t);t.k();){s=t.gn()
r.m(0,new A.aG(s.a),s.b)}r=A.nP(r)
return A.mi(a,B.e,r)},
js(a,b,c,d,e){var t,s,r,q,p,o,n,m,l=A.d([],u.X)
for(t=a.$ti,s=new A.v(a,a.gj(0),t.i("v<i.E>")),r=c!=null,t=t.i("i.E"),q=b!=null,p=e+"_days";s.k();){o=s.d
if(o==null)o=t.a(o)
if(!(r&&J.t(o.h(0,"batch_id"),c)))n=q&&J.t(o.h(0,"animal_id"),b)
else n=!0
m=!1
if(n){n=A.h(o.h(0,"starts_on"))
if(n===d)n=0
else n=n<d?-1:1
if(n<=0){n=A.h(o.h(0,"last_dose_on"))
m=A.q(o.h(0,p))
if(m!=null){n=B.d.v(A.w(n+"T00:00:00Z").E(864e8*m).D(),0,10)
if(d===n)n=0
else n=d<n?-1:1
n=n<=0}else n=!0}else n=m}else n=m
if(n)l.push(o)}return l},
jz(a){var t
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
mc(a){var t
switch(a){case"cock":t="farm/sonali"
break
case"dairy":t="farm/cow"
break
case"fattening":t="farm/bull"
break
default:t="farm/"+a
break}return t},
oF(a){var t
if(a>=1){t=$.cS()
if(!(a<256))return A.e(t,a)
t=t[a]}else t=A.a_(A.aN(a,"n","must be >= 1"))
return t},
ne(){var t,s,r,q,p,o=new Uint8Array(256)
for(t=0;t<8;++t){s=B.a.bG(1,t)
if(!(t<256))return A.e(o,t)
o[t]=s}for(t=8;t<256;++t){s=o[t-4]
r=o[t-5]
q=o[t-6]
p=o[t-8]
if(!(t<256))return A.e(o,t)
o[t]=s^r^q^p}return o},
nf(){var t,s,r=new Uint8Array(256)
for(t=0;t<255;++t){s=$.dH()[t]
if(!(s<256))return A.e(r,s)
r[s]=t}return r},
nS(a){var t,s=a<<10>>>0
for(t=s;B.a.gV(t)>=11;)t=(t^B.a.R(1335,B.a.gV(t)-11))>>>0
return((s|t)^21522)>>>0},
nT(a){var t,s=a<<12>>>0
for(t=s;B.a.gV(t)>=13;)t=(t^B.a.R(7973,B.a.gV(t)-13))>>>0
return(s|t)>>>0}},B={}
var w=[A,J,B]
var $={}
A.is.prototype={}
J.d2.prototype={
P(a,b){return a===b},
gC(a){return A.df(a)},
l(a){return"Instance of '"+A.dg(a)+"'"},
bb(a,b){throw A.m(A.jD(a,u.B.a(b)))},
gW(a){return A.bj(A.iS(this))}}
J.bU.prototype={
l(a){return String(a)},
bk(a,b){return a!==b},
gC(a){return a?519018:218159},
gW(a){return A.bj(u.y)},
$ia2:1,
$ix:1}
J.bW.prototype={
P(a,b){return null==b},
l(a){return"null"},
gC(a){return 0},
$ia2:1}
J.bZ.prototype={$iac:1}
J.aR.prototype={
gC(a){return 0},
l(a){return String(a)}}
J.dd.prototype={}
J.be.prototype={}
J.aE.prototype={
l(a){var t=a[$.kH()]
if(t==null)t=a[$.j_()]
if(t==null)return this.bj(a)
return"JavaScript function for "+J.aM(t)},
$ib0:1}
J.bt.prototype={
gC(a){return 0},
l(a){return String(a)}}
J.bu.prototype={
gC(a){return 0},
l(a){return String(a)}}
J.F.prototype={
ak(a,b){return new A.aj(a,A.S(a).i("@<1>").G(b).i("aj<1,2>"))},
q(a,b){A.S(a).c.a(b)
a.$flags&1&&A.C(a,29)
a.push(b)},
a7(a,b){var t=A.S(a)
return new A.A(a,t.i("x(1)").a(b),t.i("A<1>"))},
J(a,b){var t
A.S(a).i("k<1>").a(b)
a.$flags&1&&A.C(a,"addAll",2)
if(Array.isArray(b)){this.bm(a,b)
return}for(t=J.ab(b);t.k();)a.push(t.gn())},
bm(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.m(A.U(a))
for(s=0;s<t;++s)a.push(b[s])},
M(a,b){var t,s=A.c3(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.m(s,t,A.o(a[t]))
return s.join(b)},
aI(a){return this.M(a,"")},
aK(a,b){var t,s,r
A.S(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.m(A.bT())
if(0>=t)return A.e(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.m(A.U(a))}return s},
I(a,b,c,d){var t,s,r
d.a(b)
A.S(a).G(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.m(A.U(a))}return s},
F(a,b){if(!(b>=0&&b<a.length))return A.e(a,b)
return a[b]},
gaa(a){if(a.length>0)return a[0]
throw A.m(A.bT())},
gaJ(a){var t=a.length
if(t>0)return a[t-1]
throw A.m(A.bT())},
ad(a,b){var t,s
A.S(a).i("x(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.m(A.U(a))}return!1},
a0(a,b){var t,s,r,q,p,o=A.S(a)
o.i("a(1,1)?").a(b)
a.$flags&2&&A.C(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.ns()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.N()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.oq(b,2))
if(q>0)this.bB(a,q)},
bB(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
H(a,b){var t
for(t=0;t<a.length;++t)if(J.t(a[t],b))return!0
return!1},
gB(a){return a.length===0},
gZ(a){return a.length!==0},
l(a){return A.ir(a,"[","]")},
gt(a){return new J.aA(a,a.length,A.S(a).i("aA<1>"))},
gC(a){return A.df(a)},
gj(a){return a.length},
sj(a,b){a.$flags&1&&A.C(a,"set length","change the length of")
if(b<0)throw A.m(A.a1(b,0,null,"newLength",null))
if(b>a.length)A.S(a).c.a(null)
a.length=b},
h(a,b){A.f(b)
if(!(b>=0&&b<a.length))throw A.m(A.dF(a,b))
return a[b]},
m(a,b,c){A.S(a).c.a(c)
a.$flags&2&&A.C(a)
if(!(b>=0&&b<a.length))throw A.m(A.dF(a,b))
a[b]=c},
$iD:1,
$ik:1,
$ip:1}
J.d3.prototype={
c2(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.dg(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.eK.prototype={}
J.aA.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.Z(r)
throw A.m(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iM:1}
J.bs.prototype={
A(a,b){var t
A.kl(b)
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
return t+0}throw A.m(A.bA(""+a+".toInt()"))},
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
S(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.b1(a,b)},
p(a,b){return(a|0)===a?a/b|0:this.b1(a,b)},
b1(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.m(A.bA("Result of truncating division is "+A.o(t)+": "+A.o(a)+" ~/ "+b))},
R(a,b){if(b<0)throw A.m(A.i0(b))
return b>31?0:a<<b>>>0},
bG(a,b){return b>31?0:a<<b>>>0},
a4(a,b){var t
if(b<0)throw A.m(A.i0(b))
if(a>0)t=this.a5(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
U(a,b){var t
if(a>0)t=this.a5(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aA(a,b){if(0>b)throw A.m(A.i0(b))
return this.a5(a,b)},
a5(a,b){return b>31?0:a>>>b},
gW(a){return A.bj(u.H)},
$ia5:1,
$iaq:1}
J.bV.prototype={
gV(a){var t,s=a<0?-a-1:a,r=s
for(t=32;r>=4294967296;){r=this.p(r,4294967296)
t+=32}return t-Math.clz32(r)},
gW(a){return A.bj(u.S)},
$ia2:1,
$ia:1}
J.d5.prototype={
gW(a){return A.bj(u.i)},
$ia2:1}
J.aQ.prototype={
aC(a,b){return new A.dC(b,a,0)},
bg(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
v(a,b,c){return a.substring(b,A.iz(b,c,a.length))},
ac(a,b){return this.v(a,b,null)},
a9(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.m(B.I)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
bc(a,b,c){var t=b-a.length
if(t<=0)return a
return this.a9(c,t)+a},
b8(a,b){var t=a.indexOf(b,0)
return t},
H(a,b){return A.oQ(a,b,0)},
A(a,b){var t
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
gW(a){return A.bj(u.N)},
gj(a){return a.length},
h(a,b){A.f(b)
if(!(b>=0&&b<a.length))throw A.m(A.dF(a,b))
return a[b]},
$ia2:1,
$ia5:1,
$if1:1,
$ic:1}
A.aV.prototype={
gt(a){return new A.bN(J.ab(this.ga3()),A.H(this).i("bN<1,2>"))},
gj(a){return J.T(this.ga3())},
gB(a){return J.j5(this.ga3())},
gZ(a){return J.l1(this.ga3())},
F(a,b){return A.H(this).y[1].a(J.dK(this.ga3(),b))},
H(a,b){return J.dJ(this.ga3(),b)},
l(a){return J.aM(this.ga3())}}
A.bN.prototype={
k(){return this.a.k()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iM:1}
A.aY.prototype={
ga3(){return this.a}}
A.cs.prototype={$iD:1}
A.cr.prototype={
h(a,b){return this.$ti.y[1].a(J.K(this.a,A.f(b)))},
m(a,b,c){var t=this.$ti
J.kZ(this.a,b,t.c.a(t.y[1].a(c)))},
sj(a,b){J.l5(this.a,b)},
q(a,b){var t=this.$ti
J.j4(this.a,t.c.a(t.y[1].a(b)))},
$iD:1,
$ip:1}
A.aj.prototype={
ak(a,b){return new A.aj(this.a,this.$ti.i("@<1>").G(b).i("aj<1,2>"))},
ga3(){return this.a}}
A.c0.prototype={
l(a){return"LateInitializationError: "+this.a}}
A.bq.prototype={
gj(a){return this.a.length},
h(a,b){var t
A.f(b)
t=this.a
if(!(b>=0&&b<t.length))return A.e(t,b)
return t.charCodeAt(b)}}
A.fo.prototype={}
A.D.prototype={}
A.X.prototype={
gt(a){var t=this
return new A.v(t,t.gj(t),A.H(t).i("v<X.E>"))},
gB(a){return this.gj(this)===0},
H(a,b){var t,s=this,r=s.gj(s)
for(t=0;t<r;++t){if(J.t(s.F(0,t),b))return!0
if(r!==s.gj(s))throw A.m(A.U(s))}return!1},
M(a,b){var t,s,r,q=this,p=q.gj(q)
if(b.length!==0){if(p===0)return""
t=A.o(q.F(0,0))
if(p!==q.gj(q))throw A.m(A.U(q))
for(s=t,r=1;r<p;++r){s=s+b+A.o(q.F(0,r))
if(p!==q.gj(q))throw A.m(A.U(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.o(q.F(0,r))
if(p!==q.gj(q))throw A.m(A.U(q))}return s.charCodeAt(0)==0?s:s}},
aI(a){return this.M(0,"")},
a7(a,b){return this.bi(0,A.H(this).i("x(X.E)").a(b))},
ba(a,b,c){var t=A.H(this)
return new A.as(this,t.G(c).i("1(X.E)").a(b),t.i("@<X.E>").G(c).i("as<1,2>"))},
I(a,b,c,d){var t,s,r,q=this
d.a(b)
A.H(q).G(d).i("1(1,X.E)").a(c)
t=q.gj(q)
for(s=b,r=0;r<t;++r){s=c.$2(s,q.F(0,r))
if(t!==q.gj(q))throw A.m(A.U(q))}return s}}
A.cj.prototype={
gbt(){var t=J.T(this.a),s=this.c
if(s==null||s>t)return t
return s},
gbH(){var t=J.T(this.a),s=this.b
if(s>t)return t
return s},
gj(a){var t,s=J.T(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
F(a,b){var t=this,s=t.gbH()+b
if(b<0||s>=t.gbt())throw A.m(A.eI(b,t.gj(0),t,"index"))
return J.dK(t.a,s)},
c1(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.J(o),m=n.gj(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.jw(0,o):J.jv(0,o)}s=A.c3(t,n.F(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.c.m(s,r,n.F(o,p+r))
if(n.gj(o)<m)throw A.m(A.U(q))}return s},
bd(a){return this.c1(0,!0)}}
A.v.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.J(r),p=q.gj(r)
if(s.b!==p)throw A.m(A.U(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.F(r,t);++s.c
return!0},
$iM:1}
A.b5.prototype={
gt(a){return new A.c5(J.ab(this.a),this.b,A.H(this).i("c5<1,2>"))},
gj(a){return J.T(this.a)},
gB(a){return J.j5(this.a)},
F(a,b){return this.b.$1(J.dK(this.a,b))}}
A.bR.prototype={$iD:1}
A.c5.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gn())
return!0}t.a=null
return!1},
gn(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iM:1}
A.as.prototype={
gj(a){return J.T(this.a)},
F(a,b){return this.b.$1(J.dK(this.a,b))}}
A.A.prototype={
gt(a){return new A.au(J.ab(this.a),this.b,this.$ti.i("au<1>"))}}
A.au.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iM:1}
A.bd.prototype={
gt(a){var t=this.a
return new A.ck(t.gt(t),this.b,A.H(this).i("ck<1>"))}}
A.bS.prototype={
gj(a){var t=this.a,s=t.gj(t)
t=this.b
if(s>t)return t
return s},
$iD:1}
A.ck.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iM:1}
A.b7.prototype={
gaU(){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(q!=null)return q}return null},
gB(a){return this.gaU()==null},
gZ(a){return this.gaU()!=null},
gt(a){var t=this.a
return new A.c9(new J.aA(t,t.length,A.S(t).i("aA<1>")),this.$ti.i("c9<1>"))}}
A.c9.prototype={
k(){var t,s,r
this.b=null
for(t=this.a,s=t.$ti.c;t.k();){r=t.d
if(r==null)r=s.a(r)
if(r!=null){this.b=r
return!0}}return!1},
gn(){var t=this.b
return t==null?A.a_(A.bT()):t},
$iM:1}
A.aD.prototype={
sj(a,b){throw A.m(A.bA("Cannot change the length of a fixed-length list"))},
q(a,b){A.ap(a).i("aD.E").a(b)
throw A.m(A.bA("Cannot add to a fixed-length list"))}}
A.aU.prototype={
m(a,b,c){A.H(this).i("aU.E").a(c)
throw A.m(A.bA("Cannot modify an unmodifiable list"))},
sj(a,b){throw A.m(A.bA("Cannot change the length of an unmodifiable list"))},
q(a,b){A.H(this).i("aU.E").a(b)
throw A.m(A.bA("Cannot add to an unmodifiable list"))}}
A.bz.prototype={}
A.bb.prototype={
gj(a){return J.T(this.a)},
F(a,b){var t=this.a,s=J.J(t)
return s.F(t,s.gj(t)-1-b)}}
A.aG.prototype={
gC(a){var t=this._hashCode
if(t!=null)return t
t=664597*B.d.gC(this.a)&536870911
this._hashCode=t
return t},
l(a){return'Symbol("'+A.mD(this)+'")'},
P(a,b){if(b==null)return!1
return b instanceof A.aG&&this.a===b.a},
$ibx:1}
A.cR.prototype={}
A.G.prototype={$r:"+(1,2)",$s:1}
A.cz.prototype={$r:"+advice,gainP(1,2)",$s:2}
A.cA.prototype={$r:"+day,grams(1,2)",$s:3}
A.bB.prototype={$r:"+day,min(1,2)",$s:4}
A.cB.prototype={$r:"+lost,open(1,2)",$s:5}
A.cC.prototype={$r:"+minute,on(1,2)",$s:6}
A.bC.prototype={$r:"+value,what(1,2)",$s:7}
A.bh.prototype={$r:"+(1,2,3)",$s:8}
A.cD.prototype={$r:"+amountP,birds,weightG(1,2,3)",$s:9}
A.cE.prototype={$r:"+calving,dryOff,returnCheck(1,2,3)",$s:10}
A.cF.prototype={$r:"+extraP,percentX10,yearPercent(1,2,3)",$s:11}
A.bD.prototype={$r:"+freeFrom,heldThrough,known(1,2,3)",$s:12}
A.l.prototype={$r:"+icon,title,under(1,2,3)",$s:13}
A.bE.prototype={$r:"+average,changeX10,estimated,signal(1,2,3,4)",$s:14}
A.cG.prototype={$r:"+day,key,time,title(1,2,3,4)",$s:15}
A.cH.prototype={$r:"+day,fcrX100,grams,noLossP,weighed(1,2,3,4,5)",$s:17}
A.cI.prototype={$r:"+birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG(1,2,3,4,5,6,7)",$s:18}
A.bP.prototype={}
A.bO.prototype={
gB(a){return this.gj(this)===0},
l(a){return A.eX(this)},
gY(){return new A.bF(this.bR(),A.H(this).i("bF<I<1,2>>"))},
bR(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gY(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.ga1(),p=p.gt(p),o=A.H(t),n=o.y[1],o=o.i("I<1,2>")
case 2:if(!p.k()){s=3
break}m=p.gn()
l=t.h(0,m)
s=4
return a.b=new A.I(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$in:1}
A.a8.prototype={
gj(a){return this.b.length},
gaW(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
a6(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.a6(b))return null
return this.b[this.a[b]]},
K(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gaW()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
ga1(){return new A.ct(this.gaW(),this.$ti.i("ct<1>"))}}
A.ct.prototype={
gj(a){return this.a.length},
gB(a){return 0===this.a.length},
gZ(a){return 0!==this.a.length},
gt(a){var t=this.a
return new A.bf(t,t.length,this.$ti.i("bf<1>"))}}
A.bf.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iM:1}
A.bQ.prototype={}
A.br.prototype={
gj(a){return this.b},
gB(a){return this.b===0},
gZ(a){return this.b!==0},
gt(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bf(t,t.length,s.$ti.i("bf<1>"))},
H(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.d4.prototype={
gbX(){var t=this.a
if(t instanceof A.aG)return t
return this.a=new A.aG(A.h(t))},
gc0(){var t,s,r,q,p,o=this
if(o.c===1)return B.e
t=o.d
s=J.J(t)
r=s.gj(t)-J.T(o.e)-o.f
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
n=new A.ad(u.aa)
for(m=0;m<r;++m)n.m(0,new A.aG(A.h(s.h(t,m))),p.h(q,o+m))
return new A.bP(n,u.gF)},
$iju:1}
A.f2.prototype={
$2(a,b){var t
A.h(a)
t=this.a
t.b=t.b+"$"+a
B.c.q(this.b,a)
B.c.q(this.c,b);++t.a},
$S:33}
A.cg.prototype={}
A.fC.prototype={
a_(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.ca.prototype={
l(a){return"Null check operator used on a null value"}}
A.d6.prototype={
l(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.ds.prototype={
l(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.f_.prototype={
l(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.aP.prototype={
l(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.kF(s==null?"unknown":s)+"'"},
$ib0:1,
gc5(){return this},
$C:"$1",
$R:1,
$D:null}
A.cV.prototype={$C:"$0",$R:0}
A.cW.prototype={$C:"$2",$R:2}
A.dq.prototype={}
A.dn.prototype={
l(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.kF(t)+"'"}}
A.bo.prototype={
P(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bo))return!1
return this.$_target===b.$_target&&this.a===b.a},
gC(a){return(A.kB(this.a)^A.df(this.$_target))>>>0},
l(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dg(this.a)+"'")}}
A.dm.prototype={
l(a){return"RuntimeError: "+this.a}}
A.fS.prototype={}
A.ad.prototype={
gj(a){return this.a},
gB(a){return this.a===0},
ga1(){return new A.b3(this,A.H(this).i("b3<1>"))},
gY(){return new A.ae(this,A.H(this).i("ae<1,2>"))},
a6(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.bU(a)},
bU(a){var t=this.d
if(t==null)return!1
return this.aF(this.aV(t,a),a)>=0},
J(a,b){A.H(this).i("n<1,2>").a(b).K(0,new A.eL(this))},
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
m(a,b,c){var t,s,r=this,q=A.H(r)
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
K(a,b){var t,s,r=this
A.H(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.m(A.U(r))
t=t.c}},
aO(a,b,c){var t,s=A.H(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aw(b,c)
else t.b=c},
aw(a,b){var t=this,s=A.H(t),r=new A.eV(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
b9(a){return J.ar(a)&1073741823},
aV(a,b){return a[this.b9(b)]},
aF(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.t(a[s].a,b))return s
return-1},
l(a){return A.eX(this)},
av(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ijA:1}
A.eL.prototype={
$2(a,b){var t=this.a,s=A.H(t)
t.m(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.H(this.a).i("~(1,2)")}}
A.eV.prototype={}
A.b3.prototype={
gj(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var t=this.a
return new A.c1(t,t.r,t.e,this.$ti.i("c1<1>"))},
H(a,b){return this.a.a6(b)}}
A.c1.prototype={
gn(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.m(A.U(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iM:1}
A.b4.prototype={
gj(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var t=this.a
return new A.c2(t,t.r,t.e,this.$ti.i("c2<1>"))}}
A.c2.prototype={
gn(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.m(A.U(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iM:1}
A.ae.prototype={
gj(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var t=this.a
return new A.b2(t,t.r,t.e,this.$ti.i("b2<1,2>"))}}
A.b2.prototype={
gn(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.m(A.U(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.I(t.a,t.b,s.$ti.i("I<1,2>"))
s.c=t.c
return!0}},
$iM:1}
A.ia.prototype={
$1(a){return this.a(a)},
$S:15}
A.ib.prototype={
$2(a,b){return this.a(a,b)},
$S:58}
A.ic.prototype={
$1(a){return this.a(A.h(a))},
$S:59}
A.N.prototype={
l(a){return this.b2(!1)},
b2(a){var t,s,r,q,p,o=this.bw(),n=this.aj(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.e(n,r)
p=n[r]
m=a?m+A.jJ(p):m+A.o(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
bw(){var t,s=this.$s
while($.fR.length<=s)B.c.q($.fR,null)
t=$.fR[s]
if(t==null){t=this.bo()
B.c.m($.fR,s,t)}return t},
bo(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.d(new Array(m),u.G)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.c.m(l,r,s[t])}}l=A.c4(l,!1,u.K)
l.$flags=3
return l}}
A.am.prototype={
aj(){return[this.a,this.b]},
P(a,b){if(b==null)return!1
return b instanceof A.am&&this.$s===b.$s&&J.t(this.a,b.a)&&J.t(this.b,b.b)},
gC(a){return A.f0(this.$s,this.a,this.b,B.j)}}
A.av.prototype={
aj(){return[this.a,this.b,this.c]},
P(a,b){var t=this
if(b==null)return!1
return b instanceof A.av&&t.$s===b.$s&&J.t(t.a,b.a)&&J.t(t.b,b.b)&&J.t(t.c,b.c)},
gC(a){var t=this
return A.f0(t.$s,t.a,t.b,t.c)}}
A.aJ.prototype={
aj(){return this.a},
P(a,b){if(b==null)return!1
return b instanceof A.aJ&&this.$s===b.$s&&A.mV(this.a,b.a)},
gC(a){return A.f0(this.$s,A.mg(this.a),B.j,B.j)}}
A.bX.prototype={
l(a){return"RegExp/"+this.a+"/"+this.b.flags},
gaX(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.jx(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
bT(a){var t=this.b.exec(a)
if(t==null)return null
return new A.cw(t)},
aC(a,b){return new A.dt(this,b,0)},
bv(a,b){var t,s=this.gaX()
if(s==null)s=A.iQ(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.cw(t)},
$if1:1,
$ims:1}
A.cw.prototype={
gbQ(){var t=this.b
return t.index+t[0].length},
h(a,b){var t
A.f(b)
t=this.b
if(!(b<t.length))return A.e(t,b)
return t[b]},
$iay:1,
$icf:1}
A.dt.prototype={
gt(a){return new A.cp(this.a,this.b,this.c)}}
A.cp.prototype={
gn(){var t=this.d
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
if(o<s){if(!(r>=0&&r<s))return A.e(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.e(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iM:1}
A.dp.prototype={
h(a,b){A.f(b)
if(b!==0)throw A.m(A.jM(b,null))
return this.c},
$iay:1}
A.dC.prototype={
gt(a){return new A.dD(this.a,this.b,this.c)}}
A.dD.prototype={
k(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.dp(t,p)
r.c=s===r.c?s+1:s
return!0},
gn(){var t=this.d
t.toString
return t},
$iM:1}
A.fJ.prototype={
T(){var t=this.b
if(t===this)throw A.m(new A.c0("Field '"+this.a+"' has not been initialized."))
return t}}
A.b6.prototype={
gW(a){return B.eT},
bK(a,b,c){var t=new DataView(a,b)
return t},
b3(a){return this.bK(a,0,null)},
$ia2:1,
$ib6:1}
A.c7.prototype={
gbL(a){if(((a.$flags|0)&2)!==0)return new A.fV(a.buffer)
else return a.buffer},
by(a,b,c,d){var t=A.a1(b,0,c,d,null)
throw A.m(t)},
aP(a,b,c,d){if(b>>>0!==b||b>c)this.by(a,b,c,d)}}
A.fV.prototype={
b3(a){var t=A.me(this.a,0,null)
t.$flags=3
return t}}
A.d9.prototype={
gW(a){return B.eU},
$ia2:1}
A.aF.prototype={
gj(a){return a.length},
$ibY:1}
A.c6.prototype={
m(a,b,c){A.f(c)
a.$flags&2&&A.C(a)
A.iR(b,a,a.length)
a[b]=c},
ag(a,b,c,d){var t,s,r,q
u.e.a(d)
a.$flags&2&&A.C(a,5)
t=a.length
this.aP(a,b,t,"start")
this.aP(a,c,t,"end")
if(b>c)A.a_(A.a1(b,0,c,null,null))
s=c-b
r=d.length
if(r<s)A.a_(A.jQ("Not enough elements"))
q=r!==s?d.subarray(0,s):d
a.set(q,b)
return},
$iD:1,
$ik:1,
$ip:1}
A.da.prototype={
gW(a){return B.eW},
h(a,b){A.f(b)
A.iR(b,a,a.length)
return a[b]},
$ia2:1,
$iiF:1}
A.c8.prototype={
gW(a){return B.eX},
gj(a){return a.length},
h(a,b){A.f(b)
A.iR(b,a,a.length)
return a[b]},
aN(a,b,c){return new Uint8Array(a.subarray(b,A.kn(b,c,a.length)))},
bh(a,b){return this.aN(a,b,null)},
$ia2:1,
$iiG:1}
A.cx.prototype={}
A.cy.prototype={}
A.at.prototype={
i(a){return A.cP(v.typeUniverse,this,a)},
G(a){return A.ki(v.typeUniverse,this,a)}}
A.dy.prototype={}
A.fT.prototype={
l(a){return A.ah(this.a,null)}}
A.dx.prototype={
l(a){return this.a}}
A.cL.prototype={}
A.cK.prototype={
gn(){var t=this.b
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
if(t!=null)try{if(t.k()){p.b=t.gn()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.bC(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.kc
return!1}if(0>=q.length)return A.e(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.kc
throw o
return!1}if(0>=q.length)return A.e(q,-1)
p.a=q.pop()
n=1
continue}throw A.m(A.jQ("sync*"))}return!1},
c7(a){var t,s,r=this
if(a instanceof A.bF){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.c.q(s,r.a)
r.a=t
return 2}else{r.d=J.ab(a)
return 2}},
$iM:1}
A.bF.prototype={
gt(a){return new A.cK(this.a(),this.$ti.i("cK<1>"))}}
A.cu.prototype={
gt(a){var t=this,s=new A.cv(t,t.r,t.$ti.i("cv<1>"))
s.c=t.e
return s},
gj(a){return this.a},
gB(a){return this.a===0},
gZ(a){return this.a!==0},
H(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.W.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.W.a(s[b])!=null}else return this.bp(b)},
bp(a){var t=this.d
if(t==null)return!1
return this.aT(t[J.ar(a)&1073741823],a)>=0},
q(a,b){var t,s,r=this
r.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.aQ(t==null?r.b=A.iM():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.aQ(s==null?r.c=A.iM():s,b)}else return r.bl(b)},
bl(a){var t,s,r,q=this
q.$ti.c.a(a)
t=q.d
if(t==null)t=q.d=A.iM()
s=J.ar(a)&1073741823
r=t[s]
if(r==null)t[s]=[q.ap(a)]
else{if(q.aT(r,a)>=0)return!1
r.push(q.ap(a))}return!0},
aQ(a,b){this.$ti.c.a(b)
if(u.W.a(a[b])!=null)return!1
a[b]=this.ap(b)
return!0},
ap(a){var t=this,s=new A.dB(t.$ti.c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
aT(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.t(a[s].a,b))return s
return-1}}
A.dB.prototype={}
A.cv.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.m(A.U(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iM:1}
A.i.prototype={
gt(a){return new A.v(a,this.gj(a),A.ap(a).i("v<i.E>"))},
F(a,b){return this.h(a,b)},
gB(a){return this.gj(a)===0},
gZ(a){return!this.gB(a)},
gaJ(a){if(this.gj(a)===0)throw A.m(A.bT())
return this.h(a,this.gj(a)-1)},
H(a,b){var t,s=this.gj(a)
for(t=0;t<s;++t){if(J.t(this.h(a,t),b))return!0
if(s!==this.gj(a))throw A.m(A.U(a))}return!1},
ad(a,b){var t,s
A.ap(a).i("x(i.E)").a(b)
t=this.gj(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gj(a))throw A.m(A.U(a))}return!1},
M(a,b){var t
if(this.gj(a)===0)return""
t=A.iC("",a,b)
return t.charCodeAt(0)==0?t:t},
a7(a,b){var t=A.ap(a)
return new A.A(a,t.i("x(i.E)").a(b),t.i("A<i.E>"))},
I(a,b,c,d){var t,s,r
d.a(b)
A.ap(a).G(d).i("1(1,i.E)").a(c)
t=this.gj(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gj(a))throw A.m(A.U(a))}return s},
q(a,b){var t
A.ap(a).i("i.E").a(b)
t=this.gj(a)
this.sj(a,t+1)
this.m(a,t,b)},
ak(a,b){return new A.aj(a,A.ap(a).i("@<i.E>").G(b).i("aj<1,2>"))},
bS(a,b,c,d){var t,s,r=A.ap(a)
r.i("i.E?").a(d)
t=d==null?r.i("i.E").a(d):d
A.iz(b,c,this.gj(a))
for(s=b;s<c;++s)this.m(a,s,t)},
l(a){return A.ir(a,"[","]")},
$iD:1,
$ik:1,
$ip:1}
A.Q.prototype={
K(a,b){var t,s,r,q=A.H(this)
q.i("~(Q.K,Q.V)").a(b)
for(t=this.ga1(),t=t.gt(t),q=q.i("Q.V");t.k();){s=t.gn()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gY(){return this.ga1().ba(0,new A.eW(this),A.H(this).i("I<Q.K,Q.V>"))},
gj(a){var t=this.ga1()
return t.gj(t)},
gB(a){var t=this.ga1()
return t.gB(t)},
l(a){return A.eX(this)},
$in:1}
A.eW.prototype={
$1(a){var t=this.a,s=A.H(t)
s.i("Q.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("Q.V").a(t)
return new A.I(a,t,s.i("I<Q.K,Q.V>"))},
$S(){return A.H(this.a).i("I<Q.K,Q.V>(Q.K)")}}
A.eY.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.o(a)
s.a=(s.a+=t)+": "
t=A.o(b)
s.a+=t},
$S:16}
A.cQ.prototype={}
A.bv.prototype={
h(a,b){return this.a.h(0,b)},
K(a,b){this.a.K(0,this.$ti.i("~(1,2)").a(b))},
gB(a){return this.a.a===0},
gj(a){return this.a.a},
l(a){return A.eX(this.a)},
gY(){var t=this.a
return new A.ae(t,t.$ti.i("ae<1,2>"))},
$in:1}
A.cn.prototype={}
A.aT.prototype={
gB(a){return this.gj(this)===0},
gZ(a){return this.gj(this)!==0},
l(a){return A.ir(this,"{","}")},
F(a,b){var t,s
A.ce(b,"index")
t=this.gt(this)
for(s=b;t.k();){if(s===0)return t.gn();--s}throw A.m(A.eI(b,b-s,this,"index"))},
$iD:1,
$ik:1}
A.cJ.prototype={}
A.bG.prototype={}
A.dz.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.bA(b):t}},
gj(a){return this.b==null?this.c.a:this.ai().length},
gB(a){return this.gj(0)===0},
ga1(){if(this.b==null){var t=this.c
return new A.b3(t,A.H(t).i("b3<1>"))}return new A.dA(this)},
a6(a){if(this.b==null)return this.c.a6(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
K(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.K(0,b)
t=p.ai()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.hR(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.m(A.U(p))}},
ai(){var t=u.g.a(this.c)
if(t==null)t=this.c=A.d(Object.keys(this.a),u.s)
return t},
bA(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.hR(this.a[a])
return this.b[a]=t}}
A.dA.prototype={
gj(a){return this.a.gj(0)},
F(a,b){var t=this.a
if(t.b==null)t=t.ga1().F(0,b)
else{t=t.ai()
if(!(b>=0&&b<t.length))return A.e(t,b)
t=t[b]}return t},
gt(a){var t=this.a
if(t.b==null){t=t.ga1()
t=t.gt(t)}else{t=t.ai()
t=new J.aA(t,t.length,A.S(t).i("aA<1>"))}return t},
H(a,b){return this.a.a6(b)}}
A.cX.prototype={}
A.cZ.prototype={}
A.c_.prototype={
l(a){var t=A.b_(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.d7.prototype={
l(a){return"Cyclic error in JSON stringify"}}
A.eM.prototype={
bM(a,b){var t=A.nI(a,this.gbN().a)
return t},
bO(a,b){var t=A.mM(a,this.gbP().b,null)
return t},
gbP(){return B.P},
gbN(){return B.O}}
A.eO.prototype={}
A.eN.prototype={}
A.fP.prototype={
bf(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.d.v(a,s,r)
s=r+1
p=A.a0(92)
t.a+=p
p=A.a0(117)
t.a+=p
p=A.a0(100)
t.a+=p
p=q>>>8&15
p=A.a0(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.a0(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.a0(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.d.v(a,s,r)
s=r+1
p=A.a0(92)
t.a+=p
switch(q){case 8:p=A.a0(98)
t.a+=p
break
case 9:p=A.a0(116)
t.a+=p
break
case 10:p=A.a0(110)
t.a+=p
break
case 12:p=A.a0(102)
t.a+=p
break
case 13:p=A.a0(114)
t.a+=p
break
default:p=A.a0(117)
t.a+=p
p=A.a0(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.a0(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.a0(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.d.v(a,s,r)
s=r+1
p=A.a0(92)
t.a+=p
p=A.a0(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.d.v(a,s,n)},
ao(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.m(new A.d7(a,null))}B.c.q(t,a)},
am(a){var t,s,r,q,p=this
if(p.be(a))return
p.ao(a)
try{t=p.b.$1(a)
if(!p.be(t)){r=A.jy(a,null,p.gaY())
throw A.m(r)}r=p.a
if(0>=r.length)return A.e(r,-1)
r.pop()}catch(q){s=A.kG(q)
r=A.jy(a,s,p.gaY())
throw A.m(r)}},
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
if(0>=t.length)return A.e(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.ao(a)
s=r.c4(a)
t=r.a
if(0>=t.length)return A.e(t,-1)
t.pop()
return s}else return!1},
c3(a){var t,s,r=this.c
r.a+="["
t=J.J(a)
if(t.gZ(a)){this.am(t.h(a,0))
for(s=1;s<t.gj(a);++s){r.a+=","
this.am(t.h(a,s))}}r.a+="]"},
c4(a){var t,s,r,q,p,o,n=this,m={}
if(a.gB(a)){n.c.a+="{}"
return!0}t=a.gj(a)*2
s=A.c3(t,null,!1,u.O)
r=m.a=0
m.b=!0
a.K(0,new A.fQ(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bf(A.h(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.e(s,o)
n.am(s[o])}q.a+="}"
return!0}}
A.fQ.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.c.m(t,s.a++,a)
B.c.m(t,s.a++,b)},
$S:16}
A.fO.prototype={
gaY(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.fF.prototype={
b4(a){var t,s,r,q=a.length,p=A.iz(0,null,q)
if(p===0)return new Uint8Array(0)
t=new Uint8Array(p*3)
s=new A.fW(t)
if(s.bx(a,0,p)!==p){r=p-1
if(!(r>=0&&r<q))return A.e(a,r)
s.aB()}return B.h.aN(t,0,s.b)}}
A.fW.prototype={
aB(){var t,s=this,r=s.c,q=s.b,p=s.b=q+1
r.$flags&2&&A.C(r)
t=r.length
if(!(q<t))return A.e(r,q)
r[q]=239
q=s.b=p+1
if(!(p<t))return A.e(r,p)
r[p]=191
s.b=q+1
if(!(q<t))return A.e(r,q)
r[q]=189},
bI(a,b){var t,s,r,q,p,o=this
if((b&64512)===56320){t=65536+((a&1023)<<10)|b&1023
s=o.c
r=o.b
q=o.b=r+1
s.$flags&2&&A.C(s)
p=s.length
if(!(r<p))return A.e(s,r)
s[r]=t>>>18|240
r=o.b=q+1
if(!(q<p))return A.e(s,q)
s[q]=t>>>12&63|128
q=o.b=r+1
if(!(r<p))return A.e(s,r)
s[r]=t>>>6&63|128
o.b=q+1
if(!(q<p))return A.e(s,q)
s[q]=t&63|128
return!0}else{o.aB()
return!1}},
bx(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(b!==c){t=c-1
if(!(t>=0&&t<a.length))return A.e(a,t)
t=(a.charCodeAt(t)&64512)===55296}else t=!1
if(t)--c
for(t=l.c,s=t.$flags|0,r=t.length,q=a.length,p=b;p<c;++p){if(!(p<q))return A.e(a,p)
o=a.charCodeAt(p)
if(o<=127){n=l.b
if(n>=r)break
l.b=n+1
s&2&&A.C(t)
t[n]=o}else{n=o&64512
if(n===55296){if(l.b+4>r)break
n=p+1
if(!(n<q))return A.e(a,n)
if(l.bI(o,a.charCodeAt(n)))p=n}else if(n===56320){if(l.b+3>r)break
l.aB()}else if(o<=2047){n=l.b
m=n+1
if(m>=r)break
l.b=m
s&2&&A.C(t)
if(!(n<r))return A.e(t,n)
t[n]=o>>>6|192
l.b=m+1
t[m]=o&63|128}else{n=l.b
if(n+2>=r)break
m=l.b=n+1
s&2&&A.C(t)
if(!(n<r))return A.e(t,n)
t[n]=o>>>12|224
n=l.b=m+1
if(!(m<r))return A.e(t,m)
t[m]=o>>>6&63|128
l.b=n+1
if(!(n<r))return A.e(t,n)
t[n]=o&63|128}}}return p}}
A.V.prototype={
X(a){var t,s,r=this,q=r.c
if(q===0)return r
t=!r.a
s=r.b
q=A.ag(q,s)
return new A.V(q===0?!1:t,s,q)},
br(a){var t,s,r,q,p,o,n,m=this.c
if(m===0)return $.az()
t=m+a
s=this.b
r=new Uint16Array(t)
for(q=m-1,p=s.length;q>=0;--q){o=q+a
if(!(q<p))return A.e(s,q)
n=s[q]
if(!(o>=0&&o<t))return A.e(r,o)
r[o]=n}p=this.a
o=A.ag(t,r)
return new A.V(o===0?!1:p,r,o)},
bs(a){var t,s,r,q,p,o,n,m,l=this,k=l.c
if(k===0)return $.az()
t=k-a
if(t<=0)return l.a?$.j2():$.az()
s=l.b
r=new Uint16Array(t)
for(q=s.length,p=a;p<k;++p){o=p-a
if(!(p>=0&&p<q))return A.e(s,p)
n=s[p]
if(!(o<t))return A.e(r,o)
r[o]=n}o=l.a
n=A.ag(t,r)
m=new A.V(n===0?!1:o,r,n)
if(o)for(p=0;p<a;++p){if(!(p<q))return A.e(s,p)
if(s[p]!==0)return m.a2(0,$.bL())}return m},
R(a,b){var t,s,r,q,p,o=this
if(b<0)throw A.m(A.bM("shift-amount must be posititve "+b))
t=o.c
if(t===0)return o
s=B.a.p(b,16)
if(B.a.u(b,16)===0)return o.br(s)
r=t+s+1
q=new Uint16Array(r)
A.k6(o.b,t,b,q)
t=o.a
p=A.ag(r,q)
return new A.V(p===0?!1:t,q,p)},
a4(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(b<0)throw A.m(A.bM("shift-amount must be posititve "+b))
t=k.c
if(t===0)return k
s=B.a.p(b,16)
r=B.a.u(b,16)
if(r===0)return k.bs(s)
q=t-s
if(q<=0)return k.a?$.j2():$.az()
p=k.b
o=new Uint16Array(q)
A.mK(p,t,b,o)
t=k.a
n=A.ag(q,o)
m=new A.V(n===0?!1:t,o,n)
if(t){t=p.length
if(!(s>=0&&s<t))return A.e(p,s)
if((p[s]&B.a.R(1,r)-1)>>>0!==0)return m.a2(0,$.bL())
for(l=0;l<s;++l){if(!(l<t))return A.e(p,l)
if(p[l]!==0)return m.a2(0,$.bL())}}return m},
A(a,b){var t,s
u.cl.a(b)
t=this.a
if(t===b.a){s=A.fG(this.b,this.c,b.b,b.c)
return t?0-s:s}return t?-1:1},
an(a,b){var t,s,r,q=this,p=q.c,o=a.c
if(p<o)return a.an(q,b)
if(p===0)return $.az()
if(o===0)return q.a===b?q:q.X(0)
t=p+1
s=new Uint16Array(t)
A.mI(q.b,p,a.b,o,s)
r=A.ag(t,s)
return new A.V(r===0?!1:b,s,r)},
ah(a,b){var t,s,r,q=this,p=q.c
if(p===0)return $.az()
t=a.c
if(t===0)return q.a===b?q:q.X(0)
s=new Uint16Array(p)
A.dw(q.b,p,a.b,t,s)
r=A.ag(p,s)
return new A.V(r===0?!1:b,s,r)},
a8(a,b){var t,s,r=this,q=r.c
if(q===0)return b
t=b.c
if(t===0)return r
s=r.a
if(s===b.a)return r.an(b,s)
if(A.fG(r.b,q,b.b,t)>=0)return r.ah(b,s)
return b.ah(r,!s)},
a2(a,b){var t,s,r=this,q=r.c
if(q===0)return b.X(0)
t=b.c
if(t===0)return r
s=r.a
if(s!==b.a)return r.an(b,s)
if(A.fG(r.b,q,b.b,t)>=0)return r.ah(b,s)
return b.ah(r,!s)},
a9(a,b){var t,s,r,q,p,o,n,m=this.c,l=b.c
if(m===0||l===0)return $.az()
t=m+l
s=this.b
r=b.b
q=new Uint16Array(t)
for(p=r.length,o=0;o<l;){if(!(o<p))return A.e(r,o)
A.k7(r[o],s,0,q,o,m);++o}p=this.a!==b.a
n=A.ag(t,q)
return new A.V(n===0?!1:p,q,n)},
aq(a){var t,s,r,q
if(this.c<a.c)return $.az()
this.aR(a)
t=$.iI.T()-$.cq.T()
s=A.iK($.iH.T(),$.cq.T(),$.iI.T(),t)
r=A.ag(t,s)
q=new A.V(!1,s,r)
return this.a!==a.a&&r>0?q.X(0):q},
aZ(a){var t,s,r,q=this
if(q.c<a.c)return q
q.aR(a)
t=A.iK($.iH.T(),0,$.cq.T(),$.cq.T())
s=A.ag($.cq.T(),t)
r=new A.V(!1,t,s)
if($.iJ.T()>0)r=r.a4(0,$.iJ.T())
return q.a&&r.c>0?r.X(0):r},
aR(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.c
if(c===$.k3&&a.c===$.k5&&d.b===$.k2&&a.b===$.k4)return
t=a.b
s=a.c
r=s-1
if(!(r>=0&&r<t.length))return A.e(t,r)
q=16-B.a.gV(t[r])
if(q>0){p=new Uint16Array(s+5)
o=A.k1(t,s,q,p)
n=new Uint16Array(c+5)
m=A.k1(d.b,c,q,n)}else{n=A.iK(d.b,0,c,c+2)
o=s
p=t
m=c}r=o-1
if(!(r>=0&&r<p.length))return A.e(p,r)
l=p[r]
k=m-o
j=new Uint16Array(m)
i=A.iL(p,o,k,j)
h=m+1
r=n.$flags|0
if(A.fG(n,m,j,i)>=0){r&2&&A.C(n)
if(!(m>=0&&m<n.length))return A.e(n,m)
n[m]=1
A.dw(n,h,j,i,n)}else{r&2&&A.C(n)
if(!(m>=0&&m<n.length))return A.e(n,m)
n[m]=0}r=o+2
g=new Uint16Array(r)
if(!(o>=0&&o<r))return A.e(g,o)
g[o]=1
A.dw(g,o+1,p,o,g)
f=m-1
for(r=n.length;k>0;){e=A.mJ(l,n,f);--k
A.k7(e,g,0,n,k,o)
if(!(f>=0&&f<r))return A.e(n,f)
if(n[f]<e){i=A.iL(g,o,k,j)
A.dw(n,h,j,i,n)
while(--e,n[f]<e)A.dw(n,h,j,i,n)}--f}$.k2=d.b
$.k3=c
$.k4=t
$.k5=s
$.iH.b=n
$.iI.b=h
$.cq.b=o
$.iJ.b=q},
gC(a){var t,s,r,q,p=new A.fH(),o=this.c
if(o===0)return 6707
t=this.a?83585:429689
for(s=this.b,r=s.length,q=0;q<o;++q){if(!(q<r))return A.e(s,q)
t=p.$2(t,s[q])}return new A.fI().$1(t)},
P(a,b){if(b==null)return!1
return b instanceof A.V&&this.A(0,b)===0},
S(a,b){if(b.c===0)throw A.m(B.m)
return this.aq(b)},
gaM(a){if(this.c===0)return 0
return this.a?-1:1},
af(a){var t,s,r,q
for(t=this.c-1,s=this.b,r=s.length,q=0;t>=0;--t){if(!(t<r))return A.e(s,t)
q=q*65536+s[t]}return this.a?-q:q},
l(a){var t,s,r,q,p,o=this,n=o.c
if(n===0)return"0"
if(n===1){if(o.a){n=o.b
if(0>=n.length)return A.e(n,0)
return B.a.l(-n[0])}n=o.b
if(0>=n.length)return A.e(n,0)
return B.a.l(n[0])}t=A.d([],u.s)
n=o.a
s=n?o.X(0):o
while(s.c>1){r=$.kU()
if(r.c===0)A.a_(B.m)
q=s.aZ(r).l(0)
B.c.q(t,q)
p=q.length
if(p===1)B.c.q(t,"000")
if(p===2)B.c.q(t,"00")
if(p===3)B.c.q(t,"0")
s=s.aq(r)}r=s.b
if(0>=r.length)return A.e(r,0)
B.c.q(t,B.a.l(r[0]))
if(n)B.c.q(t,"-")
return new A.bb(t,u.bJ).aI(0)},
$iaO:1,
$ia5:1}
A.fH.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:2}
A.fI.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:32}
A.i_.prototype={
$2(a,b){this.a.m(0,u.h.a(a).a,b)},
$S:17}
A.eZ.prototype={
$2(a,b){var t,s,r
u.h.a(a)
t=this.b
s=this.a
r=(t.a+=s.a)+a.a
t.a=r
t.a=r+": "
r=A.b_(b)
t.a+=r
s.a=", "},
$S:17}
A.aB.prototype={
E(a){var t=1000,s=B.a.u(a,t),r=B.a.p(a-s,t),q=this.b+s,p=B.a.u(q,t)
return new A.aB(A.jl(this.a+B.a.p(q-p,t)+r,p),p,this.c)},
O(a){return A.jm(0,this.b-a.b,this.a-a.a)},
P(a,b){if(b==null)return!1
return b instanceof A.aB&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gC(a){return A.f0(this.a,this.b,B.j,B.j)},
A(a,b){var t
u.dy.a(b)
t=B.a.A(this.a,b.a)
if(t!==0)return t
return B.a.A(this.b,b.b)},
l(a){var t=this,s=A.jk(A.de(t)),r=A.aC(A.ix(t)),q=A.aC(A.iw(t)),p=A.aC(A.jF(t)),o=A.aC(A.jH(t)),n=A.aC(A.jI(t)),m=A.eg(A.jG(t)),l=t.b,k=l===0?"":A.eg(l)
l=s+"-"+r
if(t.c)return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
D(){var t=this,s=A.de(t)>=-9999&&A.de(t)<=9999?A.jk(A.de(t)):A.lQ(A.de(t)),r=A.aC(A.ix(t)),q=A.aC(A.iw(t)),p=A.aC(A.jF(t)),o=A.aC(A.jH(t)),n=A.aC(A.jI(t)),m=A.eg(A.jG(t)),l=t.b,k=l===0?"":A.eg(l)
l=s+"-"+r
if(t.c)return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k},
$ia5:1}
A.eh.prototype={
$1(a){if(a==null)return 0
return A.bl(a)},
$S:18}
A.ei.prototype={
$1(a){var t,s,r
if(a==null)return 0
for(t=a.length,s=0,r=0;r<6;++r){s*=10
if(r<t){if(!(r<t))return A.e(a,r)
s+=a.charCodeAt(r)^48}}return s},
$S:18}
A.aZ.prototype={
P(a,b){if(b==null)return!1
return b instanceof A.aZ&&this.a===b.a},
gC(a){return B.a.gC(this.a)},
A(a,b){return B.a.A(this.a,u.fu.a(b).a)},
l(a){var t,s,r,q,p,o=this.a,n=B.a.p(o,36e8),m=o%36e8
if(o<0){n=0-n
o=0-m
t="-"}else{o=m
t=""}s=B.a.p(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.a.p(o,1e6)
p=q<10?"0":""
return t+n+":"+r+s+":"+p+q+"."+B.d.bc(B.a.l(o%1e6),6,"0")},
$ia5:1}
A.fL.prototype={
l(a){return this.aS()}}
A.L.prototype={}
A.cT.prototype={
l(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.b_(t)
return"Assertion failed"}}
A.cl.prototype={}
A.ax.prototype={
gau(){return"Invalid argument"+(!this.a?"(s)":"")},
gar(){return""},
l(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.o(q),o=t.gau()+r+p
if(!t.a)return o
return o+t.gar()+": "+A.b_(t.gaG())},
gaG(){return this.b}}
A.cd.prototype={
gaG(){return A.km(this.b)},
gau(){return"RangeError"},
gar(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.o(r):""
else if(r==null)t=": Not greater than or equal to "+A.o(s)
else if(r>s)t=": Not in inclusive range "+A.o(s)+".."+A.o(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.o(s)
return t}}
A.d0.prototype={
gaG(){return A.f(this.b)},
gau(){return"RangeError"},
gar(){if(A.f(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gj(a){return this.f}}
A.db.prototype={
l(a){var t,s,r,q,p,o,n,m,l=this,k={},j=new A.bc("")
k.a=""
t=l.c
for(s=t.length,r=0,q="",p="";r<s;++r,p=", "){o=t[r]
j.a=q+p
q=A.b_(o)
q=j.a+=q
k.a=", "}l.d.K(0,new A.eZ(k,j))
n=A.b_(l.a)
m=j.l(0)
return"NoSuchMethodError: method not found: '"+l.b.a+"'\nReceiver: "+n+"\nArguments: ["+m+"]"}}
A.co.prototype={
l(a){return"Unsupported operation: "+this.a}}
A.dr.prototype={
l(a){return"UnimplementedError: "+this.a}}
A.ci.prototype={
l(a){return"Bad state: "+this.a}}
A.cY.prototype={
l(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.b_(t)+"."}}
A.dc.prototype={
l(a){return"Out of Memory"},
$iL:1}
A.ch.prototype={
l(a){return"Stack Overflow"},
$iL:1}
A.fM.prototype={
l(a){return"Exception: "+this.a}}
A.eA.prototype={
l(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.d.v(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.d1.prototype={
l(a){return"IntegerDivisionByZeroException"},
$iL:1}
A.k.prototype={
ak(a,b){return A.lH(this,A.H(this).i("k.E"),b)},
ba(a,b,c){var t=A.H(this)
return A.jB(this,t.G(c).i("1(k.E)").a(b),t.i("k.E"),c)},
a7(a,b){var t=A.H(this)
return new A.A(this,t.i("x(k.E)").a(b),t.i("A<k.E>"))},
H(a,b){var t
for(t=this.gt(this);t.k();)if(J.t(t.gn(),b))return!0
return!1},
aK(a,b){var t,s
A.H(this).i("k.E(k.E,k.E)").a(b)
t=this.gt(this)
if(!t.k())throw A.m(A.bT())
s=t.gn()
while(t.k())s=b.$2(s,t.gn())
return s},
I(a,b,c,d){var t,s
d.a(b)
A.H(this).G(d).i("1(1,k.E)").a(c)
for(t=this.gt(this),s=b;t.k();)s=c.$2(s,t.gn())
return s},
M(a,b){var t,s,r=this.gt(this)
if(!r.k())return""
t=J.aM(r.gn())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.aM(r.gn())
while(r.k())}else{s=t
do s=s+b+J.aM(r.gn())
while(r.k())}return s.charCodeAt(0)==0?s:s},
gj(a){var t,s=this.gt(this)
for(t=0;s.k();)++t
return t},
gB(a){return!this.gt(this).k()},
gZ(a){return!this.gB(this)},
F(a,b){var t,s
A.ce(b,"index")
t=this.gt(this)
for(s=b;t.k();){if(s===0)return t.gn();--s}throw A.m(A.eI(b,b-s,this,"index"))},
l(a){return A.m5(this,"(",")")}}
A.I.prototype={
l(a){return"MapEntry("+A.o(this.a)+": "+A.o(this.b)+")"}}
A.b8.prototype={
gC(a){return A.E.prototype.gC.call(this,0)},
l(a){return"null"}}
A.E.prototype={$iE:1,
P(a,b){return this===b},
gC(a){return A.df(this)},
l(a){return"Instance of '"+A.dg(this)+"'"},
bb(a,b){throw A.m(A.jD(this,u.B.a(b)))},
gW(a){return A.oD(this)},
toString(){return this.l(this)}}
A.bc.prototype={
gj(a){return this.a.length},
l(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$imA:1}
A.eP.prototype={
$1(a){var t
u.P.a(a)
t=A.q(a.h(0,"feed_g"))
return(t==null?0:t)>0&&B.d.A(A.h(a.h(0,"on")),this.a)<0},
$S:1}
A.eT.prototype={
$2(a,b){return J.ij(u.eo.a(a),0,new A.eU(b),u.S)},
$S:53}
A.eU.prototype={
$2(a,b){var t
A.f(a)
t=A.q(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.eQ.prototype={
$2(a,b){var t
A.f(a)
t=this.a.h(0,u.P.a(b).h(0,"on"))
return a+(t==null?this.b:t)},
$S:5}
A.eR.prototype={
$1(a){return B.d.A(A.h(u.P.a(a).h(0,"on")),A.O(this.a,-7))>=0},
$S:1}
A.eS.prototype={
$1(a){return J.t(u.P.a(a).h(0,"written"),!0)},
$S:1}
A.dV.prototype={
$1(a){var t=A.q(this.a.h(0,a))
return t==null?0:t},
$S:6}
A.dQ.prototype={
$1(a){var t,s,r=u.P
r.a(a)
t=this.a
s=!1
if(J.t(a.h(0,"kind"),t.h(0,"kind")))if(!J.t(a.h(0,"id"),t.h(0,"id"))){r=u.g.a(r.a(a.h(0,"figures")).h(0,"weights"))
r=J.T(r==null?B.e:r)>1}else r=s
else r=s
return r},
$S:1}
A.dR.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:2}
A.dS.prototype={
$2(a,b){var t,s
A.h(a)
A.f(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.m(0,a,s)
return s},
$S:19}
A.dT.prototype={
$2(a,b){var t,s
A.h(a)
A.f(b)
t=this.a
s=t.h(0,a)
s=(s==null?0:s)+b
t.m(0,a,s)
return s},
$S:19}
A.dU.prototype={
$2(a,b){var t,s=u.n
s.a(a)
s.a(b)
s=b.b
t=a.b
return s!==t?s-t:B.d.A(a.a,b.a)},
$S:48}
A.ff.prototype={
$1(a){var t,s="placed_on"
u.P.a(a)
t=this.a
return J.t(a.h(0,"kind"),t.h(0,"kind"))&&!J.t(a.h(0,"id"),t.h(0,"id"))&&B.d.A(A.h(a.h(0,s)),A.h(t.h(0,s)))<0},
$S:1}
A.fj.prototype={
$2(a,b){var t,s,r="profit_p"
u.P.a(a)
switch(b){case"profit_each_p":if(A.aw(a.h(0,r))){t=u.t
s=A.d([A.f(a.h(0,r))],t)
t=A.d([A.f(a.h(0,"placed"))],t)
t=A.y(A.j(s),A.j(t))}else t=null
break
default:t=A.q(a.h(0,b))
break}return t},
$S:52}
A.fg.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:2}
A.fh.prototype={
$1(a){return A.f(u.Y.a(a).b)>0},
$S:20}
A.fi.prototype={
$2(a,b){var t=u.Y
t.a(a)
return B.a.A(A.f(t.a(b).b),A.f(a.b))},
$S:21}
A.fd.prototype={
$1(a){return B.c.ad(this.a,new A.fe(a))},
$S:9}
A.fe.prototype={
$1(a){u.P.a(a)
return J.t(a.h(0,"key"),this.a)&&J.t(a.h(0,"better"),!1)},
$S:1}
A.fb.prototype={
$1(a){return!J.t(u.Y.a(a).a,"unknown")},
$S:20}
A.fc.prototype={
$2(a,b){var t=u.Y
t.a(a)
return B.a.A(A.f(t.a(b).b),A.f(a.b))},
$S:21}
A.e5.prototype={
$1(a){return J.t(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.ed.prototype={
$1(a){var t,s
if(this.a==="feed")t=a
else{t=A.aX(this.b.h(0,"parties"))
s=t.$ti
s=A.b1(new A.A(t,s.i("x(i.E)").a(new A.ee(a)),s.i("A<i.E>")),u.P)
t=A.B(s==null?null:J.K(s,"name"))}return t},
$S:22}
A.ee.prototype={
$1(a){return J.t(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.eb.prototype={
$2(a,b){var t,s,r,q
u.D.a(a)
u.b5.a(b)
t=u.t
s=A.d([],t)
for(r=J.ab(a);r.k();){q=b.$1(r.gn())
if(q!=null)s.push(q)}if(s.length===0)t=null
else{r=A.d([B.c.I(s,0,new A.ec(),u.S)],t)
t=A.d([s.length],t)
t=A.y(A.j(r),A.j(t))}return t},
$S:42}
A.ec.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:2}
A.e6.prototype={
$1(a){return A.q(u.P.a(a).h(0,"fcr_x100"))},
$S:10}
A.e7.prototype={
$1(a){return A.q(u.P.a(a).h(0,"death_x10"))},
$S:10}
A.e8.prototype={
$1(a){var t,s,r="profit_p"
u.P.a(a)
if(A.aw(a.h(0,r))){t=u.t
s=A.d([A.f(a.h(0,r))],t)
t=A.d([A.f(a.h(0,"placed"))],t)
t=A.y(A.j(s),A.j(t))}else t=null
return t},
$S:10}
A.e9.prototype={
$1(a){return J.t(u.P.a(a).h(0,"enough"),!0)},
$S:1}
A.ef.prototype={
$1(a){var t
u.P.a(a)
t=A.q(a.h(0,"profit_each_p"))
if(t==null){t=A.q(a.h(0,"fcr_x100"))
t=-(t==null?1073741824:t)}return t},
$S:23}
A.ea.prototype={
$2(a,b){var t="enough",s=u.P
s.a(a)
s.a(b)
if(!J.t(a.h(0,t),b.h(0,t)))s=J.t(a.h(0,t),!0)?-1:1
else{s=this.a
s=J.ii(s.$1(b),s.$1(a))}return s},
$S:11}
A.e3.prototype={
$1(a){return J.t(u.P.a(a).h(0,"id"),this.a.a)},
$S:1}
A.e4.prototype={
$2(a,b){var t=u.n
t.a(a)
t.a(b)
return b.b>a.b?b:a},
$S:54}
A.dL.prototype={
$1(a){return J.t(u.P.a(a).h(0,"kind"),this.a)},
$S:1}
A.dM.prototype={
$1(a){var t=u.P
return t.a(t.a(a).h(0,"figures"))},
$S:55}
A.dO.prototype={
$1(a){var t,s,r
u.e.a(a)
t=J.J(a)
if(t.gB(a))t=null
else{s=u.t
r=A.d([t.I(a,0,new A.dP(),u.S)],s)
s=A.d([t.gj(a)],s)
s=A.y(A.j(r),A.j(s))
t=s}return t},
$S:56}
A.dP.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:2}
A.dN.prototype={
$1(a){return A.f(u.P.a(a).h(0,"age_days"))},
$S:23}
A.dX.prototype={
$2(a,b){return u._.a(a).a9(0,A.dv(A.f(b)))},
$S:57}
A.dY.prototype={
$2(a,b){return A.f(a)+A.f(b)},
$S:2}
A.dZ.prototype={
$1(a){return u.J.a(a).c},
$S:12}
A.e_.prototype={
$1(a){return u.J.a(a).a},
$S:12}
A.e0.prototype={
$1(a){return u.J.a(a).b},
$S:12}
A.e1.prototype={
$1(a){return A.f(a)<0},
$S:24}
A.e2.prototype={
$2(a,b){var t,s,r,q
A.f(a)
A.f(b)
t=this.a
s=t.length
if(!(b>=0&&b<s))return A.e(t,b)
r=t[b]
if(!(a>=0&&a<s))return A.e(t,a)
q=B.a.A(r,t[a])
return q!==0?q:B.a.A(a,b)},
$S:2}
A.ej.prototype={
$1(a){return B.d.A(A.h(u.P.a(a).h(0,"on")),this.a)>=0},
$S:1}
A.ek.prototype={
$1(a){return B.c.I(this.a,0,new A.el(a),u.S)},
$S:6}
A.el.prototype={
$2(a,b){return A.f(a)+A.io(u.P.a(b),this.a)},
$S:5}
A.es.prototype={
$2(a,b){var t,s=u.P
s.a(a)
s.a(b)
s=a.h(0,"on")
s=A.o(s==null?"":s)
t=b.h(0,"on")
return B.d.A(s,A.o(t==null?"":t))},
$S:11}
A.em.prototype={
$3$times(a,b,c){var t,s,r=this.a,q=-a,p=A.O(r,q-6),o=A.O(r,q)
q=A.im(this.b)
r=q.$ti
t=r.i("A<i.E>")
s=A.af(new A.A(q,r.i("x(i.E)").a(new A.en(p,o,b)),t),t.i("k.E"))
if(s.length<3)r=null
else{r=u.t
q=A.d([B.c.I(s,0,new A.eo(b),u.S),c],r)
r=A.d([s.length],r)
r=A.y(A.j(q),A.j(r))}return r},
$2(a,b){return this.$3$times(a,b,1)},
$S:30}
A.en.prototype={
$1(a){var t
u.P.a(a)
t=A.h(a.h(0,"on"))
return B.d.A(t,this.a)>=0&&B.d.A(t,this.b)<=0&&A.io(a,this.c)>0},
$S:1}
A.eo.prototype={
$2(a,b){return A.f(a)+A.io(u.P.a(b),this.a)},
$S:5}
A.ep.prototype={
$2(a,b){var t=u.f
t.a(a)
t.a(b)
return B.a.A(A.f(a.h(0,"day")),A.f(b.h(0,"day")))},
$S:31}
A.eq.prototype={
$1(a){return A.f(u.f.a(a).h(0,"day"))<=this.a},
$S:25}
A.er.prototype={
$1(a){return A.f(u.f.a(a).h(0,"day"))>this.a},
$S:25}
A.i5.prototype={
$2(a,b){var t=this.a,s=t.$ti
return new A.A(t,s.i("x(i.E)").a(new A.i6(this.b,a)),s.i("A<i.E>")).I(0,0,new A.i7(b),u.S)},
$S:29}
A.i6.prototype={
$1(a){return B.a.p(A.w(A.h(u.P.a(a).h(0,"on"))+"T00:00:00Z").O(A.w(this.a+"T00:00:00Z")).a,864e8)<=this.b},
$S:1}
A.i7.prototype={
$2(a,b){var t
A.f(a)
t=A.q(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.i4.prototype={
$0(){var t,s,r,q,p,o,n,m=this,l=m.a,k=m.b,j=l.length
if(!(k<j))return A.e(l,k)
t=l[k]
if(k===j-1)s=t
else{++k
if(!(k<j))return A.e(l,k)
s=l[k]}l=m.c
k=t.a
j=l===k
r=t.b
if(!j){q=s.b
p=u.t
o=A.d([Math.abs(q-r),l-k],p)
p=A.d([s.a-k],p)
p=A.y(A.j(o),A.j(p))
r+=p*(q<r?-1:1)}n=m.d?m.e.$2(l,"feed_g"):0
k=null
if(!(n===0)){q=m.e
p=q.$2(l,"dead")
if(typeof p!=="number")return A.ao(p)
q=q.$2(l,"culled")
if(typeof q!=="number")return A.ao(q)
q=(m.f-p-q)*r
if(q>0){k=u.t
p=A.d([n,100],k)
k=A.d([q],k)
k=A.y(A.j(p),A.j(k))}}return new A.cH([l,k,r,null,j])},
$S:34}
A.eB.prototype={
$1(a){return J.t(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.eH.prototype={
$1(a){var t=A.q(this.a.h(0,a))
return t==null?0:t},
$S:6}
A.eC.prototype={
$1(a){var t,s,r=this.a
if(r==null)r=0
else{t=J.P(u.j.a(this.b.h(0,"days")),u.P)
s=t.$ti
s=new A.A(t,s.i("x(i.E)").a(new A.eD(r)),s.i("A<i.E>")).I(0,0,new A.eE(a),u.S)
r=s}return r},
$S:6}
A.eD.prototype={
$1(a){return B.d.A(A.h(u.P.a(a).h(0,"on")),this.a)>0},
$S:1}
A.eE.prototype={
$2(a,b){var t
A.f(a)
t=A.q(u.P.a(b).h(0,this.a))
return a+(t==null?0:t)},
$S:5}
A.eG.prototype={
$3(a,b,c){return new A.bC(c,$.b?a:b)},
$S:35}
A.eF.prototype={
$1(a){return u.P.a(a).h(0,"weight_g")!=null},
$S:1}
A.fr.prototype={
$1(a){return J.t(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.fs.prototype={
$2(a,b){return b==null?a:b+": "+a},
$S:36}
A.fa.prototype={
$2(a,b){var t=u.U,s=t.a(a).a
t=t.a(b).a
return B.d.A(s[0]+s[2]+s[1],t[0]+t[2]+t[1])},
$S:37}
A.i3.prototype={
$1(a){var t=A.q(this.a.h(0,a))
return t==null?0:t},
$S:6}
A.i2.prototype={
$1(a){return u.U.a(a).a[0]!==this.a.h(0,"today")},
$S:38}
A.ey.prototype={
$2(a,b){var t,s,r=u.g.a(this.a.h(0,a))
if(r==null)r=B.e
t=u.P
r=J.P(r,t)
s=r.$ti
t=A.b1(new A.A(r,s.i("x(i.E)").a(new A.ez(b)),s.i("A<i.E>")),t)
return A.B(t==null?null:J.K(t,"name"))},
$S:39}
A.ez.prototype={
$1(a){return J.t(u.P.a(a).h(0,"id"),this.a)},
$S:1}
A.ex.prototype={
$1(a){var t=A.q(this.a.h(0,a))
return t==null?0:t},
$S:6}
A.eu.prototype={
$1(a){var t=u.hc
return new A.A(new A.b7(u.eO.a(a),t),t.i("x(k.E)").a(new A.ev()),t.i("A<k.E>")).M(0,", ")},
$S:40}
A.ev.prototype={
$1(a){return A.h(a).length!==0},
$S:9}
A.ew.prototype={
$1(a){return A.aw(this.a.h(0,a))?A.aa(this.b.$1(a),!0):null},
$S:22}
A.et.prototype={
$2(a,b){return A.f(a)+A.f(u.f.a(b).h(0,"ml"))},
$S:41}
A.fl.prototype={
$1(a){var t=a.h(0,0)
t.toString
t=A.bl(t)
if(!(t>=0&&t<10))return A.e("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)
return"\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef"[t]},
$S:7}
A.fn.prototype={
$1(a){var t=a.h(0,0)
t.toString
return""+B.d.b8("\u09e6\u09e7\u09e8\u09e9\u09ea\u09eb\u09ec\u09ed\u09ee\u09ef",t)},
$S:7}
A.fm.prototype={
$1(a){return A.o(a.h(0,1))+","},
$S:7}
A.cm.prototype={
gb7(){var t=A.B(this.a.h(0,"feed_unit"))
return t==null?"bag":t},
gaD(){var t=A.B(this.a.h(0,"egg_unit"))
return t==null?"piece":t},
b6(a,b){var t
switch(a){case"bag":if(b==null){t=A.q(this.a.h(0,"bag_kg"))
t=(t==null?50:t)*1000}else t=b
break
case"mon":t=A.q(this.a.h(0,"mon_g"))
if(t==null)t=4e4
break
default:t=1000
break}return t},
b5(a,b){var t=this.gb7(),s=u.t,r=A.d([a,10],s)
s=A.d([this.b6(t,b)],s)
return A.fE(A.y(A.j(r),A.j(s)),1)+" "+A.k0(t)},
aE(a){return this.b5(a,null)},
ae(a){var t,s,r,q,p,o=null,n=B.y.h(0,this.gaD())
n.toString
t=B.a.S(a,n)
s=B.a.u(a,n)
if(n===1){n=A.r(A.u(a),o)+"\u099f\u09bf"
r=A.r(A.u(a),o)+" eggs"
return $.b?n:r}n=A.r(A.u(t),o)
r=A.k_(this.gaD())
if(s===0)q=""
else{q=" "+A.r(A.u(s),o)+"\u099f\u09bf"
p=" + "+A.r(A.u(s),o)
q=$.b?q:p}return n+" "+r+q}}
A.fv.prototype={
$6$about$more$n$time(a,b,c,d,e,f){var t,s,r,q,p
u.P.a(d)
for(t=this.a,s=t.$ti,t=new A.v(t,t.gj(0),s.i("v<i.E>")),s=s.i("i.E"),r=this.b;t.k();){q=t.d
if(q==null)q=s.a(q)
p=!1
if(J.t(q.h(0,"task"),a))if(!(J.t(q.h(0,"state"),"done")&&J.t(q.h(0,"due_on"),b)))if(J.t(q.h(0,"state"),"later")){q=A.h(q.h(0,"until"))
if(q===r)q=0
else q=q<r?-1:1
q=q>0}else q=p
else q=!0
else q=p
if(q)return}t=A.a6(u.N,u.z)
t.m(0,"task",a)
t.m(0,"kind",B.c.gaa(a.split(":")))
t.m(0,"due_on",b)
t.m(0,"time",f)
t.m(0,"about",c)
t.m(0,"n",e)
t.J(0,d)
B.c.q(this.c,t)},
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
A.fw.prototype={
$1(a){var t=u.r.a(a).a,s=this.a
return t<=s&&t>s-3},
$S:44}
A.fx.prototype={
$2(a,b){var t=u.r
t.a(a)
t.a(b)
return b.a>a.a?b:a},
$S:45}
A.fy.prototype={
$1(a){return J.t(u.P.a(a).h(0,"state"),"milking")},
$S:1}
A.fz.prototype={
$1(a){u.P.a(a)
return J.t(a.h(0,"on"),this.b)&&J.t(a.h(0,"session"),this.a.a)},
$S:1}
A.fB.prototype={
$1(a){var t,s
u.P.a(a)
t=A.o(a.h(0,"due_on"))
s=a.h(0,"time")
return t+" "+A.o(s==null?"99":s)+" "+A.o(a.h(0,"task"))},
$S:46}
A.fA.prototype={
$2(a,b){var t=u.P
t.a(a)
t.a(b)
t=this.a
return J.ii(t.$1(a),t.$1(b))},
$S:11}
A.ft.prototype={
$1(a){return B.d.A(a,this.a)<=0},
$S:9}
A.fu.prototype={
$2(a,b){A.f(a)
A.f(b)
return a>b?a:b},
$S:2}
A.f4.prototype={
gj(a){return this.b},
L(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b===0)return
t=g.b
s=t+b
g.bu(B.a.U(s+7,3))
if(b===8&&(t&7)===0&&a>=0&&a<=255){r=g.a
q=B.a.U(t,3)
r.$flags&2&&A.C(r)
if(!(q<r.length))return A.e(r,q)
r[q]=a
g.b=s
return}for(r=g.a,q=r.length,p=r.$flags|0,o=b;o>0;o=k){n=B.a.U(t,3)
m=8-(t&7)
l=o<m?o:m
k=o-l
j=B.a.a4(a,k)
i=B.a.R(1,l)
if(!(n<q))return A.e(r,n)
h=r[n]
i=B.a.R((j&i-1)>>>0,m-l)
p&2&&A.C(r)
r[n]=(h|i)>>>0
t+=l}g.b=s},
l(a){var t,s,r,q,p,o,n,m,l,k=this.b,j=new Uint8Array(k),i=B.a.U(k,3)
for(t=this.a,s=t.length,r=0,q=0;q<i;++q){if(!(q<s))return A.e(t,q)
p=t[q]
for(o=7;o>=0;--o,r=n){n=r+1
m=B.a.aA(p,o)
if(!(r>=0&&r<k))return A.e(j,r)
j[r]=(m&1)+48}}l=k&7
if(l>0){if(!(i<s))return A.e(t,i)
p=t[i]
for(q=0;q<l;++q,r=n){n=r+1
t=B.a.aA(p,7-q)
if(!(r>=0&&r<k))return A.e(j,r)
j[r]=(t&1)+48}}return A.mB(j)},
bu(a){var t,s,r=this.a,q=r.length
if(q<a){t=q===0?4:q*2
while(t<a)t*=2
s=new Uint8Array(t)
B.h.ag(s,0,q,r)
this.a=s}}}
A.f6.prototype={
$1(a){return A.f(a)>255},
$S:24}
A.cb.prototype={
gj(a){return this.b.length},
gV(a){return this.b.length*8},
al(a){var t,s,r
for(t=this.b,s=t.length,r=0;r<s;++r)a.L(t[r],8)},
$ib9:1,
gab(){return B.ek}}
A.dj.prototype={
al(a){var t,s,r,q,p=this.a,o=p.length,n=B.a.u(o,3),m=o-n
for(t=0;t<m;t+=3){s=p[t]
r=t+1
if(!(r<o))return A.e(p,r)
r=p[r]
q=t+2
if(!(q<o))return A.e(p,q)
a.L(s*100+r*10+p[q],10)}switch(n){case 2:s=o-2
if(!(s>=0))return A.e(p,s)
s=p[s]
r=o-1
if(!(r>=0))return A.e(p,r)
a.L(s*10+p[r],7)
break
case 1:a.L(B.h.gaJ(p),4)
break}},
gj(a){return this.a.length},
gV(a){var t=this.a.length,s=B.a.u(t,3),r=(t/3|0)*10
if(s===1)r+=4
else if(s===2)r+=7
return r},
$ib9:1,
gab(){return B.ei}}
A.dh.prototype={
al(a){var t,s,r,q,p,o=this.a,n=o.length,m=B.a.u(n,2),l=n-m
for(t=0;t<l;t+=2){s=$.j0()
r=J.J(s)
q=r.h(s,o.charCodeAt(t))
q.toString
p=t+1
if(!(p<n))return A.e(o,p)
p=r.h(s,o.charCodeAt(p))
p.toString
a.L(q*45+p,11)}if(m>0){s=$.j0()
r=n-1
if(!(r>=0))return A.e(o,r)
r=J.K(s,o.charCodeAt(r))
r.toString
a.L(r,6)}},
gj(a){return this.a.length},
gV(a){var t=this.a.length,s=B.a.u(t,2),r=B.a.p(t,2)*11
return s===1?r+6:r},
$ib9:1,
gab(){return B.ej}}
A.f3.prototype={
$0(){var t,s=A.c3(91,null,!1,u.I)
for(t=0;t<45;++t)B.c.m(s,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".charCodeAt(t),t)
return s},
$S:47}
A.di.prototype={
gab(){return B.el},
gj(a){return 0},
gV(a){var t,s=this.a
A:{if(s<128){t=8
break A}if(s<16384){t=16
break A}t=24
break A}return t},
al(a){var t=this.a
if(t<128)a.L(t,8)
else if(t<16384)a.L(t|32768,16)
else a.L(t|12582912,24)},
$ib9:1}
A.f7.prototype={
aS(){return"QrErrorCorrectLevel."+this.b}}
A.eJ.prototype={
l(a){return"Input too long. "+this.a+" > "+this.b}}
A.bw.prototype={
aS(){return"QrMode."+this.b},
aL(a){var t,s=null
if(a<1||a>40)throw A.m(A.a1(a,1,40,"type",s))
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
A.f8.prototype={
bJ(a){var t,s,r,q
for(t=A.mo(a),s=t.length,r=this.a,q=0;q<t.length;t.length===s||(0,A.Z)(t),++q)B.c.q(r,t[q])}}
A.dk.prototype={
h(a,b){var t
A.f(b)
t=this.a
if(!(b>=0&&b<t.length))return A.e(t,b)
return t[b]},
gj(a){return this.a.length},
bZ(a){var t,s,r,q,p,o,n,m,l="must be >= 1",k=a.a,j=k.length,i=this.a,h=i.length,g=h+j-1,f=new Uint8Array(g)
for(t=0;t<h;++t){s=i[t]
if(s===0)continue
if(s>=1){r=$.cS()
if(!(s<256))return A.e(r,s)
q=r[s]}else q=A.a_(A.aN(s,"n",l))
for(p=0;p<j;++p){o=k[p]
if(o===0)continue
r=t+p
if(!(r<g))return A.e(f,r)
n=f[r]
if(o>=1){m=$.cS()
if(!(o<256))return A.e(m,o)
m=m[o]}else m=A.a_(A.aN(o,"n",l))
m=$.dH()[B.a.u(q+m,255)]
if(!(r<g))return A.e(f,r)
f[r]=(n^m)>>>0}}return new A.dk(f)},
bY(a){var t,s,r,q,p,o,n,m,l,k,j="must be >= 1",i=a.a,h=i.length,g=this.a,f=g.length-h
if(f<0)return this
t=new Uint8Array(A.ni(g))
s=f+1
if(0>=h)return A.e(i,0)
r=A.oF(i[0])
for(g=t.length,q=0;q<s;++q){if(!(q<g))return A.e(t,q)
p=t[q]
if(p===0)continue
if(p>=1){f=$.cS()
if(!(p<256))return A.e(f,p)
f=f[p]}else f=A.a_(A.aN(p,"n",j))
o=f-r
for(n=0;n<h;++n){m=i[n]
if(m===0)continue
f=q+n
if(!(f<g))return A.e(t,f)
l=t[f]
if(m>=1){k=$.cS()
if(!(m<256))return A.e(k,m)
k=k[m]}else k=A.a_(A.aN(m,"n",j))
k=$.dH()[B.a.u(k+o,255)]
t.$flags&2&&A.C(t)
t[f]=(l^k)>>>0}}return A.f9(B.h.bh(t,s),0)}}
A.f5.prototype={
sbq(a){this.e=u.w.a(a)}}
A.cc.prototype={
bD(a,b,c){var t=this.e,s=a*this.a+b,r=c?2:1
t.$flags&2&&A.C(t)
if(!(s>=0&&s<t.length))return A.e(t,s)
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
t.$flags&2&&A.C(t)
if(!(i>=0&&i<t.length))return A.e(t,i)
t[i]=h}}},
bE(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b-1
if(!(c>=0&&c<40))return A.e(B.v,c)
t=B.v[c]
for(c=t.length,s=this.e,r=this.a,q=s.length,p=0;p<c;++p)for(o=0;o<c;++o){n=t[p]
m=t[o]
l=n*r+m
if(!(l<q))return A.e(s,l)
if(s[l]!==0)continue
for(k=-2;k<=2;++k)for(l=(n+k)*r,j=k!==-2,i=k!==2,h=k===0,g=-2;g<=2;++g){f=!0
if(j)if(i){if(g!==-2)if(g!==2)e=h&&g===0
else e=f
else e=f
f=e}e=l+(m+g)
d=f?2:1
s.$flags&2&&A.C(s)
if(!(e>=0&&e<q))return A.e(s,e)
s[e]=d}}},
bF(){var t,s,r,q,p,o,n,m
for(t=this.a,s=t-8,r=this.e,q=r.length,p=8;p<s;++p){o=p*t+6
if(!(o<q))return A.e(r,o)
if(r[o]!==0)continue
n=(p&1)===0?2:1
r.$flags&2&&A.C(r)
r[o]=n}for(t=6*t,m=8;m<s;++m){o=t+m
if(!(o<q))return A.e(r,o)
if(r[o]!==0)continue
n=(m&1)===0?2:1
r.$flags&2&&A.C(r)
r[o]=n}},
b_(a,b){var t,s,r,q,p,o,n,m,l,k=this,j=A.nS((k.c.a<<3|a)>>>0)
for(t=k.a,s=t-15,r=k.e,q=!b,p=r.$flags|0,o=0;o<15;++o){n=q&&(B.a.a5(j,o)&1)===1
if(o<6){m=o*t+8
l=n?2:1
p&2&&A.C(r)
if(!(m<r.length))return A.e(r,m)
r[m]=l}else if(o<8){m=(o+1)*t+8
l=n?2:1
p&2&&A.C(r)
if(!(m<r.length))return A.e(r,m)
r[m]=l}else{m=(s+o)*t+8
l=n?2:1
p&2&&A.C(r)
if(!(m>=0&&m<r.length))return A.e(r,m)
r[m]=l}}for(s=8*t,o=0;o<15;++o){n=q&&(B.a.a5(j,o)&1)===1
if(o<8){m=s+(t-o-1)
l=n?2:1
p&2&&A.C(r)
if(!(m>=0&&m<r.length))return A.e(r,m)
r[m]=l}else{m=15-o-1
if(o<9){m=s+(m+1)
l=n?2:1
p&2&&A.C(r)
if(!(m<r.length))return A.e(r,m)
r[m]=l}else{m=s+m
l=n?2:1
p&2&&A.C(r)
if(!(m<r.length))return A.e(r,m)
r[m]=l}}}k.bD(t-8,8,q)},
b0(a){var t,s,r,q,p,o,n,m=A.nT(this.b)
for(t=this.a,s=this.e,r=!a,q=0;q<18;++q){p=r&&(B.a.a5(m,q)&1)===1
o=B.a.p(q,3)*t+(B.a.u(q,3)+t-8-3)
n=p?2:1
s.$flags&2&&A.C(s)
if(!(o>=0&&o<s.length))return A.e(s,o)
s[o]=n}for(q=0;q<18;++q){p=r&&(B.a.a5(m,q)&1)===1
o=(B.a.u(q,3)+t-8-3)*t+B.a.p(q,3)
n=p?2:1
s.$flags&2&&A.C(s)
if(!(o>=0&&o<s.length))return A.e(s,o)
s[o]=n}},
bz(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
u.bW.a(a)
t=this.a
s=t-1
for(r=this.e,q=a.length,p=r.length,o=r.$flags|0,n=s,m=-1,l=0;n>0;n-=2){if(n===6)--n
for(;;){if(!(0<=s&&s<t))break
for(k=s*t,j=0;j<2;++j){i=k+(n-j)
if(!(i>=0&&i<p))return A.e(r,i)
if(r[i]!==0)continue
h=l>>>3
g=l+1
f=h<q&&(B.a.aA(a[h],7-(l&7))&1)===1
e=B.K.bk(f,!1)?2:1
o&2&&A.C(r)
r[i]=e
l=g}s+=m}s-=m
m=-m}},
bn(a,b){var t,s,r,q,p,o,n,m,l,k=A.no(a)
for(t=this.a,s=b.length,r=this.e,q=r.length,p=r.$flags|0,o=0,n=0;n<t;++n)for(m=0;m<t;++m,++o){if(!(o>=0&&o<s))return A.e(b,o)
if(b[o]===0&&k.$2(n,m)){if(!(o<q))return A.e(r,o)
l=r[o]
p&2&&A.C(r)
r[o]=l^3}}}}
A.hS.prototype={
$2(a,b){return(a+b&1)===0},
$S:3}
A.hT.prototype={
$2(a,b){return(a&1)===0},
$S:3}
A.hU.prototype={
$2(a,b){return B.a.u(b,3)===0},
$S:3}
A.hV.prototype={
$2(a,b){return B.a.u(a+b,3)===0},
$S:3}
A.hW.prototype={
$2(a,b){return(B.a.p(a,2)+B.a.p(b,3)&1)===0},
$S:3}
A.hX.prototype={
$2(a,b){var t=a*b
return B.a.u(t,2)+B.a.u(t,3)===0},
$S:3}
A.hY.prototype={
$2(a,b){var t=a*b
return(B.a.u(t,2)+B.a.u(t,3)&1)===0},
$S:3}
A.hZ.prototype={
$2(a,b){return(B.a.u(a*b,3)+B.a.u(a+b,2)&1)===0},
$S:3}
A.dl.prototype={}
A.fY.prototype={
$1(a){$.R=u.P.a(J.K(a,0))
return null},
$S:49}
A.fZ.prototype={
$1(a){return $.b=A.iP(J.K(a,0))},
$S:50}
A.h_.prototype={
$1(a){var t=J.J(a)
return A.nU(A.h(t.h(a,0)),u.P.a(t.h(a,1)))},
$S:51}
A.ha.prototype={
$1(a){var t=J.J(a),s=u.j,r=u.S,q=A.c4(s.a(t.h(a,0)),!0,r)
r=A.c4(s.a(t.h(a,1)),!0,r)
return A.y(A.j(q),A.j(r))},
$S:26}
A.hl.prototype={
$1(a){var t=J.J(a)
return A.O(A.h(t.h(a,0)),A.f(t.h(a,1)))},
$S:0}
A.hw.prototype={
$1(a){return A.jX(u.P.a(J.K(a,0)),A.h($.R.h(0,"today")))},
$S:13}
A.hH.prototype={
$1(a){var t,s,r,q,p=u.g.a($.R.h(0,"holds"))
if(p==null)p=B.e
p=J.P(p,u.P)
t=J.J(a)
s=A.h(t.h(a,0))
r=A.h(t.h(a,1))
q=A.B(t.h(a,2))
return A.js(p,A.B(t.h(a,3)),q,r,s)},
$S:8}
A.hN.prototype={
$1(a){var t,s,r,q,p,o,n=A.d([],u.d)
for(t=A.oz(u.P.a(J.K(a,0))),s=t.length,r=u.N,q=u.O,p=0;p<t.length;t.length===s||(0,A.Z)(t),++p){o=t[p].a
n.push(A.z(["day",o[0],"grams",o[2],"weighed",o[4],"fcr_x100",o[1]],r,q))}return n},
$S:27}
A.hO.prototype={
$1(a){return A.lb($.R,u.P.a(J.K(a,0)))},
$S:28}
A.hP.prototype={
$1(a){return A.m9($.R,u.P.a(J.K(a,0)))},
$S:4}
A.hQ.prototype={
$1(a){var t=J.J(a),s=u.P,r=A.mb($.R,s.a(t.h(a,0)),s.a(t.h(a,1)))
if(r==null)t=null
else{t=A.iu(r,u.N,u.z)
t.m(0,"words",A.ma(r))}return t},
$S:28}
A.h0.prototype={
$1(a){var t,s,r,q=A.d([],u.o)
for(t=u.N,s=0;s<11;++s){r=B.dA[s]
q.push(A.z(["id",r,"words",A.dW(r),"icon",A.lf(r)],t,t))}return q},
$S:14}
A.h1.prototype={
$1(a){var t=$.R,s=J.J(a),r=A.B(s.h(a,0))
return A.le(t,A.f(s.h(a,1)),r)},
$S:4}
A.h2.prototype={
$1(a){var t,s,r,q,p=A.d([],u.ez)
for(t=u.N,s=u.K,r=0;r<4;++r){q=B.dn[r]
p.push(A.z(["id",q,"words",A.j6(q),"means",A.ld(q),"dots",A.lc(q)],t,s))}return p},
$S:60}
A.h3.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j=A.d([],u.X)
for(t=u.P,s=J.J(a),r=u.N,q=u.z,p=0;p<6;++p){o=B.cy[p]
n=t.a(s.h(a,0))
m=o==="gain_x10"?A.jt(n):A.q(t.a(n.h(0,"figures")).h(0,o))
if(A.aw(m)){n=A.a6(r,q)
n.m(0,"key",o)
l=o==="no_loss_price_p"
if(l)k=$.b?"\u098f\u09b0 \u09a8\u09bf\u099a\u09c7 \u09ac\u09c7\u099a\u09b2\u09c7 \u09b2\u09cb\u0995\u09b8\u09be\u09a8, \u09e7 \u0995\u09c7\u099c\u09bf":"Below this a loss, 1 kg"
else k=A.jN(o)
n.m(0,"name",k)
n.m(0,"say",l?A.aa(m,!1):A.fk(o,m))
n.J(0,A.m3(t.a(s.h(a,0)),o))
j.push(n)}}return j},
$S:8}
A.h4.prototype={
$1(a){var t,s,r,q,p=A.mv($.R,u.P.a(J.K(a,0))),o=u.N,n=u.z,m=A.iu(p,o,n),l=A.d([],u.X)
for(t=u.j.a(p.h(0,"lines")),s=A.S(t).i("aj<1,n<c,@>>"),t=new A.aj(t,s),t=new A.v(t,t.gj(0),s.i("v<i.E>")),s=s.i("i.E");t.k();){r=t.d
if(r==null)r=s.a(r)
q=A.d8(o,n)
q.J(0,r)
q.m(0,"name",A.jN(A.h(r.h(0,"key"))))
q.m(0,"say",A.fk(A.h(r.h(0,"key")),A.f(r.h(0,"value"))))
q.m(0,"say_before",r.h(0,"before")==null?null:A.fk(A.h(r.h(0,"key")),A.f(r.h(0,"before"))))
l.push(q)}m.m(0,"lines",l)
return m},
$S:4}
A.h5.prototype={
$1(a){var t=J.J(a)
return A.lO($.R,A.h(t.h(a,0)),A.h(t.h(a,1)))},
$S:4}
A.h6.prototype={
$1(a){var t=$.R,s=J.J(a),r=A.h(s.h(a,0)),q=A.h(s.h(a,1))
return A.la(t,A.f(s.h(a,2)),A.q(s.h(a,3)),r,q)},
$S:4}
A.h7.prototype={
$1(a){return A.l9(A.h($.R.h(0,"today")))},
$S:8}
A.h8.prototype={
$1(a){var t,s,r,q=A.d([],u.o)
for(t=u.N,s=0;s<4;++s){r=B.w[s]
q.push(A.z(["id",r,"words",A.jn(r)],t,t))}return q},
$S:14}
A.h9.prototype={
$1(a){return B.y},
$S:61}
A.hb.prototype={
$1(a){var t,s,r,q="today",p=J.J(a),o=u.P,n=o.a(p.h(a,0)),m=A.lS(n,A.h($.R.h(0,q)),A.q(p.h(a,1)))
o=A.iq(A.lW(n,A.h($.R.h(0,q))),o)
p=A.lX(n,A.nM(n))
t=A.lR(n,A.h($.R.h(0,q)))
s=A.lV(n)
if(m==null)r=null
else{r=A.iu(m,u.N,u.z)
r.m(0,"words",A.lT(m,A.h($.R.h(0,q))))}return A.z(["rate",o,"weeks",p,"cost",t,"lots",s,"cull",r,"light",A.lU(n,A.h($.R.h(0,q)))],u.N,u.O)},
$S:62}
A.hc.prototype={
$1(a){return A.ip(A.f(J.K(a,0)))},
$S:0}
A.hd.prototype={
$1(a){var t,s,r,q,p=A.d([],u.d)
for(t=u.N,s=u.O,r=0;r<4;++r){q=B.dw[r]
p.push(A.z(["id",q,"words",A.jp(q),"days",B.ec.h(0,q)],t,s))}return p},
$S:27}
A.he.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=u.P.a(J.K(a,0)),k=A.f(l.h(0,"eggs")),j=A.q(l.h(0,"clear")),i=A.q(l.h(0,"dead"))
if(i==null)i=0
t=A.q(l.h(0,"hatched"))
s=A.O(A.h(l.h(0,"set_on")),A.f(l.h(0,"check_day")))
l=A.O(A.h(l.h(0,"set_on")),A.f(l.h(0,"days")))
r=j==null
q=null
if(!r)if(k>0){q=u.t
p=A.d([k-j,1000],q)
q=A.d([k],q)
q=A.y(A.j(p),A.j(q))}p=t==null
o=null
if(!p)if(k>0){o=u.t
n=A.d([t,1000],o)
o=A.d([k],o)
o=A.y(A.j(n),A.j(o))}n=null
if(p||r)p=n
else{p=k-j
if(p>0){n=u.t
m=A.d([t,1000],n)
n=A.d([p],n)
n=A.y(A.j(m),A.j(n))
p=n}else p=n}return A.z(["check_on",s,"out_on",l,"fertile_x10",q,"of_all_x10",o,"of_fertile_x10",p,"left",k-(r?0:j)-i],u.N,u.z)},
$S:4}
A.hf.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.d([],u.X)
for(t=A.iE($.R),s=t.length,r=u.N,q=u.z,p=0;p<t.length;t.length===s||(0,A.Z)(t),++p){o=t[p]
n=A.d8(r,q)
n.J(0,o)
n.J(0,A.kw(A.iD($.R,o)))
m.push(n)}return m},
$S:8}
A.hg.prototype={
$1(a){return A.ox($.R)},
$S:0}
A.hh.prototype={
$1(a){var t=J.J(a)
return A.kw(A.lY($.R,A.h(t.h(a,0)),u.P.a(t.h(a,1))))},
$S:4}
A.hi.prototype={
$1(a){return A.jC(A.h(J.K(a,0)))},
$S:0}
A.hj.prototype={
$1(a){return B.db},
$S:13}
A.hk.prototype={
$1(a){return A.iv(A.h(J.K(a,0)))},
$S:0}
A.hm.prototype={
$1(a){return A.jR(A.h(J.K(a,0)))},
$S:0}
A.hn.prototype={
$1(a){return A.iB(A.h(J.K(a,0)))},
$S:0}
A.ho.prototype={
$1(a){return A.mz(A.h(J.K(a,0)))},
$S:0}
A.hp.prototype={
$1(a){var t=J.J(a),s=u.N
return A.z(["name",A.jz(A.h(t.h(a,0))),"icon",A.mc(A.h(t.h(a,0)))],s,s)},
$S:63}
A.hq.prototype={
$1(a){return A.z(["birds",B.S,"cattle",B.cz],u.N,u.df)},
$S:64}
A.hr.prototype={
$1(a){return A.r(A.u(A.f(J.K(a,0))),null)},
$S:0}
A.hs.prototype={
$1(a){return A.r(A.h(J.K(a,0)),null)},
$S:0}
A.ht.prototype={
$1(a){var t=J.J(a)
return A.a9(A.f(t.h(a,0)),A.f(t.h(a,1)),null)},
$S:0}
A.hu.prototype={
$1(a){return A.mx(A.h(J.K(a,0)))},
$S:98}
A.hv.prototype={
$1(a){var t=J.J(a)
return A.aa(A.f(t.h(a,0)),A.iP(t.h(a,1)))},
$S:0}
A.hx.prototype={
$1(a){return A.a4(A.f(J.K(a,0)))},
$S:0}
A.hy.prototype={
$1(a){return A.Y(A.h(J.K(a,0)))},
$S:0}
A.hz.prototype={
$1(a){var t,s,r=A.mj(A.w(A.h(J.K(a,0))))-1
if(!(r>=0&&r<7))return A.e(B.x,r)
t=B.x[r]
r=t.a
s=t.b
return $.b?r:s},
$S:0}
A.hA.prototype={
$1(a){return A.my(A.h(J.K(a,0)),A.h($.R.h(0,"today")))},
$S:0}
A.hB.prototype={
$1(a){return A.jP(A.h(J.K(a,0)))},
$S:0}
A.hC.prototype={
$1(a){var t=J.J(a)
return A.dE().b5(A.f(t.h(a,0)),A.q(t.h(a,1)))},
$S:0}
A.hD.prototype={
$1(a){var t=J.J(a)
return A.dE().b6(A.h(t.h(a,0)),A.q(t.h(a,1)))},
$S:26}
A.hE.prototype={
$1(a){return A.dE().gb7()},
$S:0}
A.hF.prototype={
$1(a){return A.k0(A.h(J.K(a,0)))},
$S:0}
A.hG.prototype={
$1(a){return A.dE().gaD()},
$S:0}
A.hI.prototype={
$1(a){return A.k_(A.h(J.K(a,0)))},
$S:0}
A.hJ.prototype={
$1(a){return A.dE().ae(A.f(J.K(a,0)))},
$S:0}
A.hK.prototype={
$1(a){return A.al(A.f(J.K(a,0)))},
$S:0}
A.hL.prototype={
$1(a){return A.by(A.f(J.K(a,0)))},
$S:0}
A.hM.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.h(J.K(a,0)),g=new A.f8(A.d([],u.v))
g.bJ(h)
t=A.mn(B.B,g,1)
s=A.mp(new A.f5(t,B.B,t*4+17,g))
g=u.s
h=A.d([],g)
for(r=s.a,q=s.e,p=q.length,o=r-1,n=0;n<r;++n){m=A.d([],g)
for(l=n*r,k=r<=n,j=0;j<r;++j){if(k)A.a_(A.a1(n,0,o,"row",null))
if(r<=j)A.a_(A.a1(j,0,o,"col",null))
i=l+j
if(!(i<p))return A.e(q,i)
m.push(q[i]===2?"1":"0")}h.push(B.c.aI(m))}return h},
$S:13}
A.ie.prototype={
$2(a,b){var t
A.h(a)
A.h(b)
t=$.kW().h(0,a)
t.toString
return B.r.bO(t.$1(u.j.a(B.r.bM(b,null))),null)},
$S:66};(function aliases(){var t=J.aR.prototype
t.bj=t.l
t=A.k.prototype
t.bi=t.a7})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1,r=hunkHelpers.installStaticTearOff
t(J,"ns","m7",67)
s(A,"nF","nH",7)
s(A,"os","ng",15)
r(A,"nX",0,function(){return{culled:B.b,dead:B.b,moved:B.b,placed:B.b,sold:B.b}},["$5$culled$dead$moved$placed$sold"],["ll"],68,0)
r(A,"oc",0,function(){return{avgG:B.b,birds:B.b}},["$2$avgG$birds"],["lx"],69,0)
r(A,"o8",0,function(){return{feedG:B.b,weightG:B.b}},["$2$feedG$weightG"],["lu"],70,0)
r(A,"o6",0,function(){return{ageDays:B.b,feedG:B.b,placed:B.b,weightG:B.b}},["$4$ageDays$feedG$placed$weightG"],["jd"],71,0)
r(A,"nZ",0,function(){return{costP:B.b,weightG:B.b}},["$2$costP$weightG"],["ln"],72,0)
r(A,"oj",0,function(){return{costP:B.b,priceP:B.b}},["$2$costP$priceP"],["lB"],73,0)
r(A,"oa",0,function(){return{avgG:B.b,birds:B.b,deathPer100k:B.b,feedG:B.b,feedPriceP:B.b,gainG:B.b,otherP:B.b,priceTodayP:B.b,priceTomorrowP:B.b}},["$9$avgG$birds$deathPer100k$feedG$feedPriceP$gainG$otherP$priceTodayP$priceTomorrowP"],["je"],74,0)
r(A,"ob",0,function(){return{eggs:B.b,hens:B.b}},["$2$eggs$hens"],["lw"],75,0)
r(A,"o9",0,function(){return{eggs:B.b,feedG:B.b,feedPriceP:B.b,hens:B.b}},["$4$eggs$feedG$feedPriceP$hens"],["lv"],76,0)
r(A,"o5",0,function(){return{eggs:B.b,feedP:B.b,otherP:B.b,rearP:B.b}},["$4$eggs$feedP$otherP$rearP"],["ik"],77,0)
r(A,"oh",0,function(){return{costP:B.b,days:B.b,endP:B.b,months:B.b}},["$4$costP$days$endP$months"],["jh"],78,0)
r(A,"og",0,function(){return{part:B.b,whole:B.b}},["$2$part$whole"],["lz"],79,0)
r(A,"o3",0,function(){return{apart:B.b,before:B.b,need:B.b,now:B.b}},["$4$apart$before$need$now"],["jc"],80,0)
r(A,"o7",0,function(){return{baseFatX100:B.b,baseP:B.b,fatX100:B.b,stepP:B.b}},["$4$baseFatX100$baseP$fatX100$stepP"],["lt"],81,0)
r(A,"nY",0,function(){return{cycleDays:B.b,dryDays:B.b,gestationDays:B.b,served:B.b}},["$4$cycleDays$dryDays$gestationDays$served"],["lm"],82,0)
r(A,"of",0,function(){return{calved:B.b,goal:B.b,served:null,today:B.b}},["$4$calved$goal$served$today"],["ly"],83,0)
r(A,"oe",0,function(){return{cycleDays:B.b,from:B.b,last:B.b}},["$3$cycleDays$from$last"],["jg"],84,0)
r(A,"ok",0,function(){return{minute:B.b,seen:B.b}},["$2$minute$seen"],["lC"],85,0)
r(A,"ol",0,function(){return{girthCm:B.b,lengthCm:B.b}},["$2$girthCm$lengthCm"],["lE"],86,0)
r(A,"o1",0,function(){return{days:B.b,fromG:B.b,toG:B.b}},["$3$days$fromG$toG"],["lq"],87,0)
r(A,"od",0,function(){return{day:B.b,month:B.b,year:B.b}},["$3$day$month$year"],["jf"],88,0)
r(A,"o2",0,function(){return{perDay:B.b,stock:B.b}},["$2$perDay$stock"],["lr"],89,0)
r(A,"nW",0,function(){return{priceP:B.b,qty:B.b}},["$2$priceP$qty"],["lj"],90,0)
r(A,"o_",0,function(){return{cashP:B.b,creditP:B.b,days:B.b}},["$3$cashP$creditP$days"],["lo"],91,0)
r(A,"oo",0,function(){return{days:B.b,lastDose:B.b}},["$2$days$lastDose"],["il"],92,0)
r(A,"oi",0,function(){return{days:B.b,lastDose:B.b,today:B.b}},["$3$days$lastDose$today"],["lA"],93,0)
r(A,"o0",0,function(){return{birds:B.b,capacity:B.b,lengthCm:B.b,sqftX100:B.b,widthCm:B.b}},["$5$birds$capacity$lengthCm$sqftX100$widthCm"],["lp"],94,0)
r(A,"on",0,function(){return{least:B.b,times:B.b,value:B.b,yesterday:B.b}},["$4$least$times$value$yesterday"],["lG"],95,0)
r(A,"nV",0,function(){return{on:B.b,placedOn:B.b}},["$2$on$placedOn"],["li"],96,0)
r(A,"o4",0,function(){return{utcSeconds:B.b}},["$1$utcSeconds"],["ls"],97,0)
r(A,"om",0,function(){return{lastServerSeconds:B.b,phoneSeconds:B.b}},["$2$lastServerSeconds$phoneSeconds"],["lF"],65,0)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.E,null)
r(A.E,[A.is,J.d2,A.cg,J.aA,A.k,A.bN,A.L,A.i,A.fo,A.v,A.c5,A.au,A.ck,A.c9,A.aD,A.aU,A.aG,A.N,A.bv,A.bO,A.bf,A.aT,A.d4,A.aP,A.fC,A.f_,A.fS,A.Q,A.eV,A.c1,A.c2,A.b2,A.bX,A.cw,A.cp,A.dp,A.dD,A.fJ,A.fV,A.at,A.dy,A.fT,A.cK,A.dB,A.cv,A.cQ,A.cX,A.cZ,A.fP,A.fW,A.V,A.aB,A.aZ,A.fL,A.dc,A.ch,A.fM,A.eA,A.d1,A.I,A.b8,A.bc,A.cm,A.f4,A.cb,A.dj,A.dh,A.di,A.eJ,A.f8,A.dk,A.f5,A.cc,A.dl])
r(J.d2,[J.bU,J.bW,J.bZ,J.bt,J.bu,J.bs,J.aQ])
r(J.bZ,[J.aR,J.F,A.b6,A.c7])
r(J.aR,[J.dd,J.be,J.aE])
s(J.d3,A.cg)
s(J.eK,J.F)
r(J.bs,[J.bV,J.d5])
r(A.k,[A.aV,A.D,A.b5,A.A,A.bd,A.b7,A.ct,A.dt,A.dC,A.bF])
r(A.aV,[A.aY,A.cR])
s(A.cs,A.aY)
s(A.cr,A.cR)
s(A.aj,A.cr)
r(A.L,[A.c0,A.cl,A.d6,A.ds,A.dm,A.dx,A.c_,A.cT,A.ax,A.db,A.co,A.dr,A.ci,A.cY])
s(A.bz,A.i)
s(A.bq,A.bz)
r(A.D,[A.X,A.b3,A.b4,A.ae])
r(A.X,[A.cj,A.as,A.bb,A.dA])
s(A.bR,A.b5)
s(A.bS,A.bd)
r(A.N,[A.am,A.av,A.aJ])
r(A.am,[A.G,A.cz,A.cA,A.bB,A.cB,A.cC,A.bC])
r(A.av,[A.bh,A.cD,A.cE,A.cF,A.bD,A.l])
r(A.aJ,[A.bE,A.cG,A.cH,A.cI])
s(A.bG,A.bv)
s(A.cn,A.bG)
s(A.bP,A.cn)
s(A.a8,A.bO)
r(A.aT,[A.bQ,A.cJ])
s(A.br,A.bQ)
r(A.aP,[A.cW,A.cV,A.dq,A.ia,A.ic,A.eW,A.fI,A.eh,A.ei,A.eP,A.eR,A.eS,A.dV,A.dQ,A.ff,A.fh,A.fd,A.fe,A.fb,A.e5,A.ed,A.ee,A.e6,A.e7,A.e8,A.e9,A.ef,A.e3,A.dL,A.dM,A.dO,A.dN,A.dZ,A.e_,A.e0,A.e1,A.ej,A.ek,A.em,A.en,A.eq,A.er,A.i6,A.eB,A.eH,A.eC,A.eD,A.eG,A.eF,A.fr,A.i3,A.i2,A.ez,A.ex,A.eu,A.ev,A.ew,A.fl,A.fn,A.fm,A.fv,A.fw,A.fy,A.fz,A.fB,A.ft,A.f6,A.fY,A.fZ,A.h_,A.ha,A.hl,A.hw,A.hH,A.hN,A.hO,A.hP,A.hQ,A.h0,A.h1,A.h2,A.h3,A.h4,A.h5,A.h6,A.h7,A.h8,A.h9,A.hb,A.hc,A.hd,A.he,A.hf,A.hg,A.hh,A.hi,A.hj,A.hk,A.hm,A.hn,A.ho,A.hp,A.hq,A.hr,A.hs,A.ht,A.hu,A.hv,A.hx,A.hy,A.hz,A.hA,A.hB,A.hC,A.hD,A.hE,A.hF,A.hG,A.hI,A.hJ,A.hK,A.hL,A.hM])
r(A.cW,[A.f2,A.eL,A.ib,A.eY,A.fQ,A.fH,A.i_,A.eZ,A.eT,A.eU,A.eQ,A.dR,A.dS,A.dT,A.dU,A.fj,A.fg,A.fi,A.fc,A.eb,A.ec,A.ea,A.e4,A.dP,A.dX,A.dY,A.e2,A.el,A.es,A.eo,A.ep,A.i5,A.i7,A.eE,A.fs,A.fa,A.ey,A.et,A.fx,A.fA,A.fu,A.hS,A.hT,A.hU,A.hV,A.hW,A.hX,A.hY,A.hZ,A.ie])
s(A.ca,A.cl)
r(A.dq,[A.dn,A.bo])
r(A.Q,[A.ad,A.dz])
r(A.c7,[A.d9,A.aF])
s(A.cx,A.aF)
s(A.cy,A.cx)
s(A.c6,A.cy)
r(A.c6,[A.da,A.c8])
s(A.cL,A.dx)
s(A.cu,A.cJ)
s(A.d7,A.c_)
s(A.eM,A.cX)
r(A.cZ,[A.eO,A.eN,A.fF])
s(A.fO,A.fP)
r(A.ax,[A.cd,A.d0])
r(A.cV,[A.i4,A.f3])
r(A.fL,[A.f7,A.bw])
t(A.bz,A.aU)
t(A.cR,A.i)
t(A.cx,A.i)
t(A.cy,A.aD)
t(A.bG,A.cQ)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",kz:"double",aq:"num",c:"String",x:"bool",b8:"Null",p:"List",E:"Object",n:"Map",ac:"JSObject"},mangledNames:{},types:["c(p<@>)","x(n<c,@>)","a(a,a)","x(a,a)","n<c,@>(p<@>)","a(a,n<c,@>)","a(c)","c(ay)","p<n<c,@>>(p<@>)","x(c)","a?(n<c,@>)","a(n<c,@>,n<c,@>)","a(+amountP,birds,weightG(a,a,a))","p<c>(p<@>)","p<n<c,c>>(p<@>)","@(@)","~(E?,E?)","~(bx,@)","a(c?)","~(c,a)","x(I<@,@>)","a(I<@,@>,I<@,@>)","c?(c)","a(n<c,@>)","x(a)","x(n<@,@>)","a(p<@>)","p<n<c,E?>>(p<@>)","n<c,@>?(p<@>)","a(a,c)","a?(a,c{times:a})","a(n<@,@>,n<@,@>)","a(a)","~(c,@)","+day,fcrX100,grams,noLossP,weighed(a,a?,a,a?,x)()","+value,what(c,c)(c,c,c)","c(c,c?)","a(+day,key,time,title(c,c,c,c),+day,key,time,title(c,c,c,c))","x(+day,key,time,title(c,c,c,c))","c?(c,E?)","c(k<c?>)","a(a,@)","a?(p<n<c,@>>,a?(n<c,@>))","~(c,c{about:c?,more:n<c,@>,n:a?,time:c?})","x(+day,min(a,a?))","+day,min(a,a?)(+day,min(a,a?),+day,min(a,a?))","c(n<c,@>)","p<a?>()","a(I<c,a>,I<c,a>)","b8(p<@>)","x(p<@>)","E?(p<@>)","a?(n<c,@>,c)","a(k<n<c,@>>,c)","I<c,a>(I<c,a>,I<c,a>)","n<c,@>(n<c,@>)","a?(k<a>)","aO(aO,a)","@(@,c)","@(c)","p<n<c,E>>(p<@>)","n<c,a>(p<@>)","n<c,E?>(p<@>)","n<c,c>(p<@>)","n<c,p<c>>(p<@>)","a({lastServerSeconds!a,phoneSeconds!a})","c(c,c)","a(@,@)","a({culled!a,dead!a,moved!a,placed!a,sold!a})","a({avgG!a,birds!a})","a?({feedG!a,weightG!a})","a?({ageDays!a,feedG!a,placed!a,weightG!a})","a?({costP!a,weightG!a})","c({costP!a,priceP!a})","+advice,gainP(c,a)({avgG!a,birds!a,deathPer100k!a,feedG!a,feedPriceP!a,gainG!a,otherP!a,priceTodayP!a,priceTomorrowP!a})","a?({eggs!a,hens!a})","a?({eggs!a,feedG!a,feedPriceP!a,hens!a})","a?({eggs!a,feedP!a,otherP!a,rearP!a})","a({costP!a,days!a,endP!a,months!a})","a?({part!a,whole!a})","a?({apart!a,before!a,need!a,now!a})","a({baseFatX100!a,baseP!a,fatX100!a,stepP!a})","+calving,dryOff,returnCheck(c,c,c)({cycleDays!a,dryDays!a,gestationDays!a,served!c})","+lost,open(a,a)({calved!c,goal!a,served:c?,today!c})","c({cycleDays!a,from!c,last!c})","+minute,on(a,c)({minute!a,seen!c})","a({girthCm!a,lengthCm!a})","a?({days!a,fromG!a,toG!a})","c({day!a,month!a,year!a})","a?({perDay!a,stock!a})","a({priceP!a,qty!a})","+extraP,percentX10,yearPercent(a,a?,a?)({cashP!a,creditP!a,days!a})","+freeFrom,heldThrough,known(c?,c?,x)({days!a?,lastDose!c})","x({days!a?,lastDose!c,today!c})","x({birds!a,capacity!a?,lengthCm!a?,sqftX100!a?,widthCm!a?})","x({least!a,times!a,value!a,yesterday!a?})","a({on!c,placedOn!c})","c({utcSeconds!a})","a?(p<@>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.G&&a.b(c.a)&&b.b(c.b),"2;advice,gainP":(a,b)=>c=>c instanceof A.cz&&a.b(c.a)&&b.b(c.b),"2;day,grams":(a,b)=>c=>c instanceof A.cA&&a.b(c.a)&&b.b(c.b),"2;day,min":(a,b)=>c=>c instanceof A.bB&&a.b(c.a)&&b.b(c.b),"2;lost,open":(a,b)=>c=>c instanceof A.cB&&a.b(c.a)&&b.b(c.b),"2;minute,on":(a,b)=>c=>c instanceof A.cC&&a.b(c.a)&&b.b(c.b),"2;value,what":(a,b)=>c=>c instanceof A.bC&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.bh&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;amountP,birds,weightG":(a,b,c)=>d=>d instanceof A.cD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;calving,dryOff,returnCheck":(a,b,c)=>d=>d instanceof A.cE&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;extraP,percentX10,yearPercent":(a,b,c)=>d=>d instanceof A.cF&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;freeFrom,heldThrough,known":(a,b,c)=>d=>d instanceof A.bD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;icon,title,under":(a,b,c)=>d=>d instanceof A.l&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;average,changeX10,estimated,signal":a=>b=>b instanceof A.bE&&A.ih(a,b.a),"4;day,key,time,title":a=>b=>b instanceof A.cG&&A.ih(a,b.a),"5;day,fcrX100,grams,noLossP,weighed":a=>b=>b instanceof A.cH&&A.ih(a,b.a),"7;birds,costPerKgP,epef,fcrX100,incomeP,profitP,weightG":a=>b=>b instanceof A.cI&&A.ih(a,b.a)}}
A.n1(v.typeUniverse,JSON.parse('{"aE":"aR","dd":"aR","be":"aR","oZ":"b6","bU":{"x":[],"a2":[]},"bW":{"a2":[]},"bZ":{"ac":[]},"aR":{"ac":[]},"F":{"p":["1"],"D":["1"],"ac":[],"k":["1"]},"d3":{"cg":[]},"eK":{"F":["1"],"p":["1"],"D":["1"],"ac":[],"k":["1"]},"aA":{"M":["1"]},"bs":{"aq":[],"a5":["aq"]},"bV":{"a":[],"aq":[],"a5":["aq"],"a2":[]},"d5":{"aq":[],"a5":["aq"],"a2":[]},"aQ":{"c":[],"a5":["c"],"f1":[],"a2":[]},"aV":{"k":["2"]},"bN":{"M":["2"]},"aY":{"aV":["1","2"],"k":["2"],"k.E":"2"},"cs":{"aY":["1","2"],"aV":["1","2"],"D":["2"],"k":["2"],"k.E":"2"},"cr":{"i":["2"],"p":["2"],"aV":["1","2"],"D":["2"],"k":["2"]},"aj":{"cr":["1","2"],"i":["2"],"p":["2"],"aV":["1","2"],"D":["2"],"k":["2"],"i.E":"2","k.E":"2"},"c0":{"L":[]},"bq":{"i":["a"],"aU":["a"],"p":["a"],"D":["a"],"k":["a"],"i.E":"a","aU.E":"a"},"D":{"k":["1"]},"X":{"D":["1"],"k":["1"]},"cj":{"X":["1"],"D":["1"],"k":["1"],"X.E":"1","k.E":"1"},"v":{"M":["1"]},"b5":{"k":["2"],"k.E":"2"},"bR":{"b5":["1","2"],"D":["2"],"k":["2"],"k.E":"2"},"c5":{"M":["2"]},"as":{"X":["2"],"D":["2"],"k":["2"],"X.E":"2","k.E":"2"},"A":{"k":["1"],"k.E":"1"},"au":{"M":["1"]},"bd":{"k":["1"],"k.E":"1"},"bS":{"bd":["1"],"D":["1"],"k":["1"],"k.E":"1"},"ck":{"M":["1"]},"b7":{"k":["1"],"k.E":"1"},"c9":{"M":["1"]},"bz":{"i":["1"],"aU":["1"],"p":["1"],"D":["1"],"k":["1"]},"bb":{"X":["1"],"D":["1"],"k":["1"],"X.E":"1","k.E":"1"},"aG":{"bx":[]},"G":{"am":[],"N":[]},"cz":{"am":[],"N":[]},"cA":{"am":[],"N":[]},"bB":{"am":[],"N":[]},"cB":{"am":[],"N":[]},"cC":{"am":[],"N":[]},"bC":{"am":[],"N":[]},"bh":{"av":[],"N":[]},"cD":{"av":[],"N":[]},"cE":{"av":[],"N":[]},"cF":{"av":[],"N":[]},"bD":{"av":[],"N":[]},"l":{"av":[],"N":[]},"bE":{"aJ":[],"N":[]},"cG":{"aJ":[],"N":[]},"cH":{"aJ":[],"N":[]},"cI":{"aJ":[],"N":[]},"bP":{"cn":["1","2"],"bG":["1","2"],"bv":["1","2"],"cQ":["1","2"],"n":["1","2"]},"bO":{"n":["1","2"]},"a8":{"bO":["1","2"],"n":["1","2"]},"ct":{"k":["1"],"k.E":"1"},"bf":{"M":["1"]},"bQ":{"aT":["1"],"D":["1"],"k":["1"]},"br":{"bQ":["1"],"aT":["1"],"D":["1"],"k":["1"]},"d4":{"ju":[]},"ca":{"L":[]},"d6":{"L":[]},"ds":{"L":[]},"aP":{"b0":[]},"cV":{"b0":[]},"cW":{"b0":[]},"dq":{"b0":[]},"dn":{"b0":[]},"bo":{"b0":[]},"dm":{"L":[]},"ad":{"Q":["1","2"],"jA":["1","2"],"n":["1","2"],"Q.K":"1","Q.V":"2"},"b3":{"D":["1"],"k":["1"],"k.E":"1"},"c1":{"M":["1"]},"b4":{"D":["1"],"k":["1"],"k.E":"1"},"c2":{"M":["1"]},"ae":{"D":["I<1,2>"],"k":["I<1,2>"],"k.E":"I<1,2>"},"b2":{"M":["I<1,2>"]},"am":{"N":[]},"av":{"N":[]},"aJ":{"N":[]},"bX":{"ms":[],"f1":[]},"cw":{"cf":[],"ay":[]},"dt":{"k":["cf"],"k.E":"cf"},"cp":{"M":["cf"]},"dp":{"ay":[]},"dC":{"k":["ay"],"k.E":"ay"},"dD":{"M":["ay"]},"b6":{"ac":[],"a2":[]},"c7":{"ac":[]},"d9":{"ac":[],"a2":[]},"aF":{"bY":["1"],"ac":[]},"c6":{"i":["a"],"aF":["a"],"p":["a"],"bY":["a"],"D":["a"],"ac":[],"k":["a"],"aD":["a"]},"da":{"iF":[],"i":["a"],"aF":["a"],"p":["a"],"bY":["a"],"D":["a"],"ac":[],"k":["a"],"aD":["a"],"a2":[],"i.E":"a","aD.E":"a"},"c8":{"iG":[],"i":["a"],"aF":["a"],"p":["a"],"bY":["a"],"D":["a"],"ac":[],"k":["a"],"aD":["a"],"a2":[],"i.E":"a","aD.E":"a"},"dx":{"L":[]},"cL":{"L":[]},"cK":{"M":["1"]},"bF":{"k":["1"],"k.E":"1"},"cu":{"aT":["1"],"D":["1"],"k":["1"]},"cv":{"M":["1"]},"i":{"p":["1"],"D":["1"],"k":["1"]},"Q":{"n":["1","2"]},"bv":{"n":["1","2"]},"cn":{"bG":["1","2"],"bv":["1","2"],"cQ":["1","2"],"n":["1","2"]},"aT":{"D":["1"],"k":["1"]},"cJ":{"aT":["1"],"D":["1"],"k":["1"]},"dz":{"Q":["c","@"],"n":["c","@"],"Q.K":"c","Q.V":"@"},"dA":{"X":["c"],"D":["c"],"k":["c"],"X.E":"c","k.E":"c"},"c_":{"L":[]},"d7":{"L":[]},"aO":{"a5":["aO"]},"aB":{"a5":["aB"]},"aZ":{"a5":["aZ"]},"a":{"aq":[],"a5":["aq"]},"p":{"D":["1"],"k":["1"]},"aq":{"a5":["aq"]},"cf":{"ay":[]},"c":{"a5":["c"],"f1":[]},"V":{"aO":[],"a5":["aO"]},"cT":{"L":[]},"cl":{"L":[]},"ax":{"L":[]},"cd":{"L":[]},"d0":{"L":[]},"db":{"L":[]},"co":{"L":[]},"dr":{"L":[]},"ci":{"L":[]},"cY":{"L":[]},"dc":{"L":[]},"ch":{"L":[]},"d1":{"L":[]},"bc":{"mA":[]},"cb":{"b9":[]},"dj":{"b9":[]},"dh":{"b9":[]},"di":{"b9":[]},"iG":{"p":["a"],"D":["a"],"k":["a"]},"iF":{"p":["a"],"D":["a"],"k":["a"]}}'))
A.n0(v.typeUniverse,JSON.parse('{"bz":1,"cR":2,"aF":1,"cJ":1,"cX":2,"cZ":2}'))
var u=(function rtii(){var t=A.aK
return{_:t("aO"),x:t("bq"),e8:t("a5<@>"),gF:t("bP<bx,@>"),u:t("a8<c,a>"),c:t("br<c>"),dy:t("aB"),fu:t("aZ"),Q:t("D<@>"),C:t("L"),Z:t("b0"),B:t("ju"),eo:t("k<n<c,@>>"),R:t("k<@>"),e:t("k<a>"),eO:t("k<c?>"),p:t("F<p<a>>"),ez:t("F<n<c,E>>"),o:t("F<n<c,c>>"),X:t("F<n<c,@>>"),d:t("F<n<c,E?>>"),G:t("F<E>"),v:t("F<b9>"),fh:t("F<dl>"),L:t("F<+(c,c)>"),E:t("F<+value,what(c,c)>"),dA:t("F<+day,grams(a,a)>"),b1:t("F<+day,min(a,a?)>"),ae:t("F<+amountP,birds,weightG(a,a,a)>"),gd:t("F<+day,key,time,title(c,c,c,c)>"),k:t("F<+day,fcrX100,grams,noLossP,weighed(a,a?,a,a?,x)>"),s:t("F<c>"),b:t("F<@>"),t:t("F<a>"),m:t("F<c?>"),bN:t("F<a?>"),T:t("bW"),q:t("ac"),l:t("aE"),aU:t("bY<@>"),cV:t("ad<c,@>"),aa:t("ad<bx,@>"),D:t("p<n<c,@>>"),ab:t("p<+day,min(a,a?)>"),df:t("p<c>"),j:t("p<@>"),bW:t("p<a>"),n:t("I<c,a>"),Y:t("I<@,@>"),P:t("n<c,@>"),f:t("n<@,@>"),hc:t("b7<c>"),gU:t("b7<a>"),a:t("b8"),K:t("E"),gT:t("p2"),bQ:t("+()"),eq:t("+advice,gainP(c,a)"),r:t("+day,min(a,a?)"),bP:t("+lost,open(a,a)"),cI:t("+minute,on(a,c)"),a5:t("+calving,dryOff,returnCheck(c,c,c)"),J:t("+amountP,birds,weightG(a,a,a)"),dX:t("+extraP,percentX10,yearPercent(a,a?,a?)"),fc:t("+freeFrom,heldThrough,known(c?,c?,x)"),U:t("+day,key,time,title(c,c,c,c)"),F:t("cf"),bJ:t("bb<c>"),N:t("c"),M:t("c(ay)"),h:t("bx"),dm:t("a2"),ak:t("be"),dq:t("A<n<c,@>>"),cl:t("V"),y:t("x"),h1:t("x(n<c,@>)"),i:t("kz"),z:t("@"),S:t("a"),eH:t("jo<b8>?"),an:t("ac?"),g:t("p<@>?"),w:t("p<a>?"),c9:t("n<c,@>?"),V:t("n<@,@>?"),O:t("E?"),dk:t("c?"),A:t("c(ay)?"),W:t("dB?"),fQ:t("x?"),cD:t("kz?"),I:t("a?"),b5:t("a?(n<c,@>)"),cg:t("aq?"),H:t("aq"),cA:t("~(c,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.J=J.d2.prototype
B.c=J.F.prototype
B.K=J.bU.prototype
B.a=J.bV.prototype
B.L=J.bs.prototype
B.d=J.aQ.prototype
B.M=J.aE.prototype
B.N=J.bZ.prototype
B.h=A.c8.prototype
B.A=J.dd.prototype
B.o=J.be.prototype
B.m=new A.d1()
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

B.r=new A.eM()
B.I=new A.dc()
B.j=new A.fo()
B.t=new A.fF()
B.b=new A.fS()
B.O=new A.eN(null)
B.P=new A.eO(null)
B.S=t(["broiler","sonali","layer","cock","duck","quail","turkey","pigeon"],u.s)
B.ep=new A.G("am","06:00")
B.eM=new A.G("pm","16:00")
B.aM=t([B.ep,B.eM],u.L)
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
B.eJ=new A.G("profit_each_p",!1)
B.eF=new A.G("fcr_x100",!0)
B.eD=new A.G("death_x10",!0)
B.eE=new A.G("epef",!1)
B.eB=new A.G("cost_per_kg_p",!0)
B.eA=new A.G("age_days",null)
B.bT=t([B.eJ,B.eF,B.eD,B.eE,B.eB,B.eA],A.aK("F<+(c,x?)>"))
B.eL=new A.G("\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","January")
B.eu=new A.G("\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","February")
B.ev=new A.G("\u09ae\u09be\u09b0\u09cd\u099a","March")
B.eH=new A.G("\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","April")
B.en=new A.G("\u09ae\u09c7","May")
B.ey=new A.G("\u099c\u09c1\u09a8","June")
B.et=new A.G("\u099c\u09c1\u09b2\u09be\u0987","July")
B.eK=new A.G("\u0986\u0997\u09b8\u09cd\u099f","August")
B.eI=new A.G("\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","September")
B.eG=new A.G("\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","October")
B.ew=new A.G("\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","November")
B.ex=new A.G("\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0","December")
B.u=t([B.eL,B.eu,B.ev,B.eH,B.en,B.ey,B.et,B.eK,B.eI,B.eG,B.ew,B.ex],u.L)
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
B.e9=t([6,26,50,74,98,122],u.t)
B.dk=t([6,30,54,78,102,126],u.t)
B.dS=t([6,26,52,78,104,130],u.t)
B.cX=t([6,30,56,82,108,134],u.t)
B.e1=t([6,34,60,86,112,138],u.t)
B.bO=t([6,30,58,86,114,142],u.t)
B.dP=t([6,34,62,90,118,146],u.t)
B.cV=t([6,30,54,78,102,126,150],u.t)
B.da=t([6,24,50,76,102,128,154],u.t)
B.cC=t([6,28,54,80,106,132,158],u.t)
B.d_=t([6,32,58,84,110,136,162],u.t)
B.Q=t([6,26,54,82,110,138,166],u.t)
B.cd=t([6,30,58,86,114,142,170],u.t)
B.v=t([B.dm,B.b5,B.b6,B.b9,B.bf,B.bl,B.b7,B.b8,B.ba,B.be,B.bg,B.bk,B.bm,B.bb,B.bc,B.bd,B.bh,B.bi,B.bj,B.bn,B.aW,B.cS,B.dB,B.ct,B.d4,B.cc,B.c0,B.e9,B.dk,B.dS,B.cX,B.e1,B.bO,B.dP,B.cV,B.da,B.cC,B.d_,B.Q,B.cd],u.p)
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
B.dO=t([4,40,14,2,41,15],u.t)
B.ah=t([2,146,116],u.t)
B.af=t([3,58,36,2,59,37],u.t)
B.cK=t([4,36,16,4,37,17],u.t)
B.dJ=t([4,36,12,4,37,13],u.t)
B.d6=t([2,86,68,2,87,69],u.t)
B.c3=t([4,69,43,1,70,44],u.t)
B.e3=t([6,43,19,2,44,20],u.t)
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
B.dU=t([8,59,37,1,60,38],u.t)
B.dZ=t([8,44,20,4,45,21],u.t)
B.e6=t([12,33,11,4,34,12],u.t)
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
B.e2=t([3,70,44,11,71,45],u.t)
B.bU=t([17,47,21,4,48,22],u.t)
B.az=t([9,39,13,16,40,14],u.t)
B.c1=t([3,135,107,5,136,108],u.t)
B.ca=t([3,67,41,13,68,42],u.t)
B.dQ=t([15,54,24,5,55,25],u.t)
B.e_=t([15,43,15,10,44,16],u.t)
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
B.dW=t([6,147,117,4,148,118],u.t)
B.cj=t([6,73,45,14,74,46],u.t)
B.ae=t([11,54,24,16,55,25],u.t)
B.cP=t([30,46,16,2,47,17],u.t)
B.c8=t([8,132,106,4,133,107],u.t)
B.aD=t([8,75,47,13,76,48],u.t)
B.dK=t([7,54,24,22,55,25],u.t)
B.bS=t([22,45,15,13,46,16],u.t)
B.dX=t([10,142,114,2,143,115],u.t)
B.cM=t([19,74,46,4,75,47],u.t)
B.c_=t([28,50,22,6,51,23],u.t)
B.cY=t([33,46,16,4,47,17],u.t)
B.bY=t([8,152,122,4,153,123],u.t)
B.d3=t([22,73,45,3,74,46],u.t)
B.dH=t([8,53,23,26,54,24],u.t)
B.ch=t([12,45,15,28,46,16],u.t)
B.bW=t([3,147,117,10,148,118],u.t)
B.dM=t([3,73,45,23,74,46],u.t)
B.cJ=t([4,54,24,31,55,25],u.t)
B.dx=t([11,45,15,31,46,16],u.t)
B.cW=t([7,146,116,7,147,117],u.t)
B.e7=t([21,73,45,7,74,46],u.t)
B.cN=t([1,53,23,37,54,24],u.t)
B.cH=t([19,45,15,26,46,16],u.t)
B.e4=t([5,145,115,10,146,116],u.t)
B.cr=t([19,75,47,10,76,48],u.t)
B.dL=t([15,54,24,25,55,25],u.t)
B.dI=t([23,45,15,25,46,16],u.t)
B.e5=t([13,145,115,3,146,116],u.t)
B.ds=t([2,74,46,29,75,47],u.t)
B.bx=t([42,54,24,1,55,25],u.t)
B.c5=t([23,45,15,28,46,16],u.t)
B.X=t([17,145,115],u.t)
B.dz=t([10,74,46,23,75,47],u.t)
B.aE=t([10,54,24,35,55,25],u.t)
B.de=t([19,45,15,35,46,16],u.t)
B.cR=t([17,145,115,1,146,116],u.t)
B.ea=t([14,74,46,21,75,47],u.t)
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
B.dY=t([17,152,122,4,153,123],u.t)
B.bs=t([29,74,46,14,75,47],u.t)
B.dc=t([49,54,24,10,55,25],u.t)
B.dR=t([24,45,15,46,46,16],u.t)
B.cU=t([4,152,122,18,153,123],u.t)
B.d2=t([13,74,46,32,75,47],u.t)
B.cg=t([48,54,24,14,55,25],u.t)
B.e8=t([42,45,15,32,46,16],u.t)
B.e0=t([20,147,117,4,148,118],u.t)
B.dT=t([40,75,47,7,76,48],u.t)
B.dV=t([43,54,24,22,55,25],u.t)
B.d8=t([10,45,15,67,46,16],u.t)
B.bZ=t([19,148,118,6,149,119],u.t)
B.cA=t([18,75,47,31,76,48],u.t)
B.c6=t([34,54,24,34,55,25],u.t)
B.cs=t([20,45,15,61,46,16],u.t)
B.i=t([B.a5,B.a4,B.a3,B.a6,B.aa,B.a9,B.a8,B.a7,B.ac,B.ab,B.aj,B.ai,B.a1,B.al,B.ak,B.aH,B.a2,B.am,B.cf,B.c7,B.an,B.aK,B.aJ,B.aI,B.ao,B.aL,B.cT,B.cD,B.ag,B.d0,B.dC,B.dO,B.ah,B.af,B.cK,B.dJ,B.d6,B.c3,B.e3,B.d5,B.aF,B.d9,B.cm,B.dg,B.dD,B.bV,B.cx,B.bX,B.aG,B.dU,B.dZ,B.e6,B.cG,B.by,B.dr,B.cE,B.cQ,B.d1,B.cl,B.co,B.c9,B.du,B.cF,B.cp,B.cO,B.R,B.dd,B.c2,B.cZ,B.cw,B.cL,B.dy,B.cn,B.e2,B.bU,B.az,B.c1,B.ca,B.dQ,B.e_,B.ad,B.Z,B.bQ,B.cI,B.cB,B.a_,B.bR,B.av,B.d7,B.df,B.cu,B.T,B.dW,B.cj,B.ae,B.cP,B.c8,B.aD,B.dK,B.bS,B.dX,B.cM,B.c_,B.cY,B.bY,B.d3,B.dH,B.ch,B.bW,B.dM,B.cJ,B.dx,B.cW,B.e7,B.cN,B.cH,B.e4,B.cr,B.dL,B.dI,B.e5,B.ds,B.bx,B.c5,B.X,B.dz,B.aE,B.de,B.cR,B.ea,B.cb,B.dt,B.c4,B.dv,B.di,B.dq,B.dh,B.ce,B.bI,B.dj,B.cq,B.a0,B.dp,B.ci,B.dY,B.bs,B.dc,B.dR,B.cU,B.d2,B.cg,B.e8,B.e0,B.dT,B.dV,B.d8,B.bZ,B.cA,B.c6,B.cs],u.p)
B.db=t(["medicine","litter","labour","transport","power","rent","repair","fuel","vet","other"],u.s)
B.e=t([],u.b)
B.dl=t([],u.k)
B.dn=t(["even","huddled","far","side"],u.s)
B.w=t(["good","cracked","small","dirty"],u.s)
B.dw=t(["hen","duck","quail","other"],u.s)
B.eo=new A.G("\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","Monday")
B.eC=new A.G("\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","Tuesday")
B.eq=new A.G("\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","Wednesday")
B.em=new A.G("\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","Thursday")
B.es=new A.G("\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","Friday")
B.er=new A.G("\u09b6\u09a8\u09bf\u09ac\u09be\u09b0","Saturday")
B.ez=new A.G("\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","Sunday")
B.x=t([B.eo,B.eC,B.eq,B.em,B.es,B.er,B.ez],u.L)
B.dA=t(["unknown","sudden","heat","crushed","weak","legs","belly","droppings","breathing","injury","predator"],u.s)
B.dE=t(["lf","rf","lr","rr"],u.s)
B.l=t(["loss","even","profit"],u.s)
B.dF=t(["meat","milk","egg"],u.s)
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
B.dG=t([B.aP,B.aB,B.aU,B.aC,B.aV,B.aw,B.aO,B.b_,B.aS,B.aA,B.aX,B.ax,B.aZ,B.at],u.p)
B.eP=new A.bh("ramadan",9,1)
B.eO=new A.bh("fitr",10,1)
B.eN=new A.bh("adha",12,10)
B.dN=t([B.eP,B.eO,B.eN],A.aK("F<+(c,a,a)>"))
B.ee={piece:0,hali:1,dozen:2,tray:3}
B.y=new A.a8(B.ee,[1,4,12,30],u.u)
B.eh={meat:0,milk:1,egg:2}
B.eb=new A.a8(B.eh,["\u09ae\u09be\u0982\u09b8","\u09a6\u09c1\u09a7","\u09a1\u09bf\u09ae"],A.aK("a8<c,c>"))
B.n={}
B.k=new A.a8(B.n,[],A.aK("a8<c,@>"))
B.z=new A.a8(B.n,[],A.aK("a8<bx,@>"))
B.f=new A.a8(B.n,[],A.aK("a8<@,@>"))
B.ed={hen:0,duck:1,quail:2,other:3}
B.ec=new A.a8(B.ed,[21,28,18,21],u.u)
B.B=new A.f7(0,"medium")
B.ei=new A.bw(1,0,"numeric")
B.ej=new A.bw(2,1,"alphaNumeric")
B.ek=new A.bw(4,2,"byte")
B.el=new A.bw(7,4,"eci")
B.ef={waiting:0,pregnant:1,unknown:2}
B.eQ=new A.br(B.ef,3,u.c)
B.eg={running:0,selling:1}
B.eR=new A.br(B.eg,2,u.c)
B.eS=new A.aG("call")
B.eT=A.dG("oU")
B.eU=A.dG("oV")
B.eV=A.dG("E")
B.eW=A.dG("iF")
B.eX=A.dG("iG")})();(function staticFields(){$.fN=null
$.ai=A.d([],u.G)
$.jE=null
$.ja=null
$.j9=null
$.kA=null
$.kx=null
$.kD=null
$.i1=null
$.id=null
$.iW=null
$.fR=A.d([],A.aK("F<p<E>?>"))
$.k2=null
$.k3=null
$.k4=null
$.k5=null
$.iH=A.fK("_lastQuoRemDigits")
$.iI=A.fK("_lastQuoRemUsed")
$.cq=A.fK("_lastRemUsed")
$.iJ=A.fK("_lastRem_nsh")
$.b=!0
$.R=B.k})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"oX","kH",()=>A.i8("_$dart_dartClosure"))
t($,"oW","j_",()=>A.i8("_$dart_dartClosure_dartJSInterop"))
t($,"po","kY",()=>A.d([new J.d3()],A.aK("F<cg>")))
t($,"p3","kK",()=>A.aI(A.fD({
toString:function(){return"$receiver$"}})))
t($,"p4","kL",()=>A.aI(A.fD({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"p5","kM",()=>A.aI(A.fD(null)))
t($,"p6","kN",()=>A.aI(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"p9","kQ",()=>A.aI(A.fD(void 0)))
t($,"pa","kR",()=>A.aI(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"p8","kP",()=>A.aI(A.jY(null)))
t($,"p7","kO",()=>A.aI(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"pc","kT",()=>A.aI(A.jY(void 0)))
t($,"pb","kS",()=>A.aI(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"pi","az",()=>A.du(0))
t($,"pg","bL",()=>A.du(1))
t($,"ph","j3",()=>A.du(2))
t($,"pf","j2",()=>$.bL().X(0))
t($,"pd","kU",()=>A.du(1e4))
t($,"pe","kV",()=>A.mf(8))
t($,"oY","kI",()=>A.ba("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$"))
t($,"pl","dI",()=>A.kB(B.eV))
t($,"pn","kX",()=>A.z(["liveWeight",A.oc(),"birdsLeft",A.nX(),"fcrX100",A.o8(),"epef",A.o6(),"costPerKg",A.nZ(),"saleVerdict",A.oj(),"layRateX10",A.ob(),"feedCostPerEgg",A.o9(),"daysLeft",A.o2(),"fatPrice",A.o7(),"amount",A.nW(),"saleHeld",A.oi(),"dhakaDate",A.o4(),"trustedNow",A.om(),"ageDays",A.nV(),"crowded",A.o0(),"unusual",A.on(),"eggCost",A.o5(),"rearShare",A.oh(),"partX10",A.og(),"daysUntil",A.o3(),"moonDay",A.od(),"nextHeat",A.oe(),"tapeWeight",A.ol(),"dailyGain",A.o1()],u.N,u.Z))
t($,"p1","j1",()=>A.ba("^[0-9]+$"))
t($,"p0","kJ",()=>A.ba("^[-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+./:]+$"))
t($,"p_","j0",()=>new A.f3().$0())
t($,"pm","cS",()=>A.nf())
t($,"pk","dH",()=>A.ne())
t($,"pj","kW",()=>A.z(["use",new A.fY(),"bangla",new A.fZ(),"calc",new A.h_(),"ratio",new A.ha(),"addDays",new A.hl(),"missing",new A.hw(),"holds",new A.hH(),"flock",new A.hN(),"earlier",new A.hO(),"keepGuess",new A.hP(),"keep",new A.hQ(),"signs",new A.h0(),"deaths",new A.h1(),"broods",new A.h2(),"how",new A.h3(),"card",new A.h4(),"compare",new A.h5(),"plan",new A.h6(),"feasts",new A.h7(),"grades",new A.h8(),"eggUnits",new A.h9(),"eggs",new A.hb(),"hours",new A.hc(),"hatchings",new A.hd(),"hatch",new A.he(),"tasks",new A.hf(),"evening",new A.hg(),"entry",new A.hh(),"expense",new A.hi(),"expenses",new A.hj(),"purse",new A.hk(),"shed",new A.hm(),"animal",new A.hn(),"role",new A.ho(),"kind",new A.hp(),"kinds",new A.hq(),"number",new A.hr(),"digits",new A.hs(),"fixed",new A.ht(),"read",new A.hu(),"taka",new A.hv(),"days",new A.hx(),"date",new A.hy(),"weekday",new A.hz(),"when",new A.hA(),"clock",new A.hB(),"feed",new A.hC(),"feedG",new A.hD(),"feedUnit",new A.hE(),"feedName",new A.hF(),"eggUnit",new A.hG(),"eggName",new A.hI(),"egg",new A.hJ(),"kg",new A.hK(),"litre",new A.hL(),"qr",new A.hM()],u.N,A.aK("E?(p<@>)")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.b6,SharedArrayBuffer:A.b6,ArrayBufferView:A.c7,DataView:A.d9,Uint16Array:A.da,Uint8Array:A.c8})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Uint16Array:true,Uint8Array:false})
A.aF.$nativeSuperclassTag="ArrayBufferView"
A.cx.$nativeSuperclassTag="ArrayBufferView"
A.cy.$nativeSuperclassTag="ArrayBufferView"
A.c6.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.oN
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
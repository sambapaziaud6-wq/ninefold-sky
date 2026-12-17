(()=>{var Bx=0,fm=1,Vx=2;var Ng=1,Yd=2,Ji=3,Li=0,jt=1,yt=2,Os=0,so=1,dr=2,pm=3,mm=4,zx=5,cr=100,Gx=101,Wx=102,Xx=103,Yx=104,$x=200,qx=201,Zx=202,jx=203,Ah=204,Ch=205,Kx=206,Jx=207,Qx=208,ey=209,ty=210,ny=211,iy=212,sy=213,ry=214,Ph=0,Ih=1,Lh=2,lo=3,Nh=4,Uh=5,Dh=6,Oh=7,Ug=0,oy=1,ay=2,Hs=0,ly=1,cy=2,uy=3,$d=4,hy=5,dy=6,fy=7,gm="attached",py="detached",Dg=300,co=301,uo=302,Hh=303,kh=304,Fc=306,is=1e3,es=1001,Ea=1002,gn=1003,qd=1004;var Qr=1005;var Cn=1006,ma=1007;var Ii=1008;var ss=1009,Og=1010,Hg=1011,wa=1012,Zd=1013,fr=1014,gi=1015,Fa=1016,jd=1017,Kd=1018,ho=1020,kg=35902,Fg=1021,Bg=1022,ti=1023,Vg=1024,zg=1025,ro=1026,fo=1027,Jd=1028,Qd=1029,Gg=1030,ef=1031;var tf=1033,nc=33776,ic=33777,sc=33778,rc=33779,Fh=35840,Bh=35841,Vh=35842,zh=35843,Gh=36196,Wh=37492,Xh=37496,Yh=37808,$h=37809,qh=37810,Zh=37811,jh=37812,Kh=37813,Jh=37814,Qh=37815,ed=37816,td=37817,nd=37818,id=37819,sd=37820,rd=37821,oc=36492,od=36494,ad=36495,Wg=36283,ld=36284,cd=36285,ud=36286,my=2200,gy=2201,_y=2202,po=2300,mo=2301,$u=2302,eo=2400,to=2401,ac=2402,nf=2500,xy=2501,Xg=0,Bc=1,Ba=2,yy=3200,vy=3201;var Vc=0,My=1,Us="",Wt="srgb",yn="srgb-linear",zc="linear",It="srgb";var kr=7680;var _m=519,Ey=512,wy=513,by=514,Yg=515,Ty=516,Sy=517,Ry=518,Ay=519,hd=35044,$g=35048;var xm="300 es",ts=2e3,lc=2001,rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ym=1234567,ga=Math.PI/180,go=180/Math.PI;function ni(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function Jt(n,e,t){return Math.max(e,Math.min(t,n))}function sf(n,e){return(n%e+e)%e}function Cy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Py(n,e,t){return n!==e?(t-n)/(e-n):0}function _a(n,e,t){return(1-t)*n+t*e}function Iy(n,e,t,i){return _a(n,e,1-Math.exp(-t*i))}function Ly(n,e=1){return e-Math.abs(sf(n,e*2)-e)}function Ny(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Uy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Dy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Oy(n,e){return n+Math.random()*(e-n)}function Hy(n){return n*(.5-Math.random())}function ky(n){n!==void 0&&(ym=n);let e=ym+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fy(n){return n*ga}function By(n){return n*go}function Vy(n){return(n&n-1)===0&&n!==0}function zy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function At(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var mt={DEG2RAD:ga,RAD2DEG:go,generateUUID:ni,clamp:Jt,euclideanModulo:sf,mapLinear:Cy,inverseLerp:Py,lerp:_a,damp:Iy,pingpong:Ly,smoothstep:Ny,smootherstep:Uy,randInt:Dy,randFloat:Oy,randFloatSpread:Hy,seededRandom:ky,degToRad:Fy,radToDeg:By,isPowerOfTwo:Vy,ceilPowerOfTwo:zy,floorPowerOfTwo:Gy,setQuaternionFromProperEuler:Wy,normalize:At,denormalize:mi},ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],M=s[1],v=s[4],y=s[7],P=s[2],b=s[5],A=s[8];return r[0]=o*_+a*M+l*P,r[3]=o*p+a*v+l*b,r[6]=o*m+a*y+l*A,r[1]=c*_+u*M+h*P,r[4]=c*p+u*v+h*b,r[7]=c*m+u*y+h*A,r[2]=d*_+f*M+g*P,r[5]=d*p+f*v+g*b,r[8]=d*m+f*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qu.makeScale(e,t)),this}rotate(e){return this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qu=new Je;function qg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xy(){let n=ba("canvas");return n.style.display="block",n}var vm={};function fa(n){n in vm||(vm[n]=!0,console.warn(n))}function Yy(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function $y(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qy(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var xt={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(n.r=ns(n.r),n.g=ns(n.g),n.b=ns(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(n.r=oo(n.r),n.g=oo(n.g),n.b=oo(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Us?zc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mm=[.64,.33,.3,.6,.15,.06],Em=[.2126,.7152,.0722],wm=[.3127,.329],bm=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tm=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt.define({[yn]:{primaries:Mm,whitePoint:wm,transfer:zc,toXYZ:bm,fromXYZ:Tm,luminanceCoefficients:Em,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:Mm,whitePoint:wm,transfer:It,toXYZ:bm,fromXYZ:Tm,luminanceCoefficients:Em,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}});var Fr,dd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fr===void 0&&(Fr=ba("canvas")),Fr.width=e.width,Fr.height=e.height;let i=Fr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ns(t[i]/255)*255):t[i]=ns(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zy=0,cc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zu(s[o].image)):r.push(Zu(s[o]))}else r=Zu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Zu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jy=0,ln=class n extends rs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=es,s=es,r=Cn,o=Ii,a=ti,l=ss,c=n.DEFAULT_ANISOTROPY,u=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=ni(),this.name="",this.source=new cc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Dg;ln.DEFAULT_ANISOTROPY=1;var wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(f+1)/2,P=(m+1)/2,b=(u+d)/4,A=(h+_)/4,C=(g+p)/4;return v>y&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=A/i):y>P?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=C/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=A/r,s=C/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-_)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fd=class extends rs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new cc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends fd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},uc=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pd=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Me=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let p=1-a,m=l*d+c*f+u*g+h*_,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let P=Math.sqrt(v),b=Math.atan2(P,m*M);p=Math.sin(p*b)/P,a=Math.sin(a*b)/P}let y=a*M;if(l=l*p+d*y,c=c*p+f*y,u=u*p+g*y,h=h*p+_*y,p===1-a){let P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ju.copy(this).projectOnVector(e),this.sub(ju)}reflect(e){return this.sub(ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ju=new E,Sm=new Me,_n=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sl.copy(i.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),Rl.subVectors(this.max,ra),Br.subVectors(e.a,ra),Vr.subVectors(e.b,ra),zr.subVectors(e.c,ra),As.subVectors(Vr,Br),Cs.subVectors(zr,Vr),nr.subVectors(Br,zr);let t=[0,-As.z,As.y,0,-Cs.z,Cs.y,0,-nr.z,nr.y,As.z,0,-As.x,Cs.z,0,-Cs.x,nr.z,0,-nr.x,-As.y,As.x,0,-Cs.y,Cs.x,0,-nr.y,nr.x,0];return!Ku(t,Br,Vr,zr,Rl)||(t=[1,0,0,0,1,0,0,0,1],!Ku(t,Br,Vr,zr,Rl))?!1:(Al.crossVectors(As,Cs),t=[Al.x,Al.y,Al.z],Ku(t,Br,Vr,zr,Rl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yi=[new E,new E,new E,new E,new E,new E,new E,new E],di=new E,Sl=new _n,Br=new E,Vr=new E,zr=new E,As=new E,Cs=new E,nr=new E,ra=new E,Rl=new E,Al=new E,ir=new E;function Ku(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ir.fromArray(n,r);let a=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),u=i.dot(ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ky=new _n,oa=new E,Ju=new E,Gn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ky.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(oa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(Ju)),this.expandByPoint(oa.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new E,Qu=new E,Cl=new E,Ps=new E,eh=new E,Pl=new E,th=new E,_o=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Qu.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(Qu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Cl),a=Ps.dot(this.direction),l=-Ps.dot(Cl),c=Ps.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qu).addScaledVector(Cl,d),f}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,r){eh.subVectors(t,e),Pl.subVectors(i,e),th.crossVectors(eh,Pl);let o=this.direction.dot(th),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ps.subVectors(this.origin,e);let l=a*this.direction.dot(Pl.crossVectors(Ps,Pl));if(l<0)return null;let c=a*this.direction.dot(eh.cross(Ps));if(c<0||l+c>o)return null;let u=-a*Ps.dot(th);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,g,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,g,_,p)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jy,e,Qy)}lookAt(e,t,i){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Is.crossVectors(i,Vn),Is.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Is.crossVectors(i,Vn)),Is.normalize(),Il.crossVectors(Vn,Is),s[0]=Is.x,s[4]=Il.x,s[8]=Vn.x,s[1]=Is.y,s[5]=Il.y,s[9]=Vn.y,s[2]=Is.z,s[6]=Il.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],M=i[3],v=i[7],y=i[11],P=i[15],b=s[0],A=s[4],C=s[8],T=s[12],w=s[1],N=s[5],O=s[9],L=s[13],U=s[2],B=s[6],k=s[10],$=s[14],W=s[3],ie=s[7],te=s[11],fe=s[15];return r[0]=o*b+a*w+l*U+c*W,r[4]=o*A+a*N+l*B+c*ie,r[8]=o*C+a*O+l*k+c*te,r[12]=o*T+a*L+l*$+c*fe,r[1]=u*b+h*w+d*U+f*W,r[5]=u*A+h*N+d*B+f*ie,r[9]=u*C+h*O+d*k+f*te,r[13]=u*T+h*L+d*$+f*fe,r[2]=g*b+_*w+p*U+m*W,r[6]=g*A+_*N+p*B+m*ie,r[10]=g*C+_*O+p*k+m*te,r[14]=g*T+_*L+p*$+m*fe,r[3]=M*b+v*w+y*U+P*W,r[7]=M*A+v*N+y*B+P*ie,r[11]=M*C+v*O+y*k+P*te,r[15]=M*T+v*L+y*$+P*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+p*(+t*c*h-t*a*f-r*o*h+i*o*f+r*a*u-i*c*u)+m*(-s*a*u-t*l*h+t*a*d+s*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],M=h*p*c-_*d*c+_*l*f-a*p*f-h*l*m+a*d*m,v=g*d*c-u*p*c-g*l*f+o*p*f+u*l*m-o*d*m,y=u*_*c-g*h*c+g*a*f-o*_*f-u*a*m+o*h*m,P=g*h*l-u*_*l-g*a*d+o*_*d+u*a*p-o*h*p,b=t*M+i*v+s*y+r*P;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=M*A,e[1]=(_*d*r-h*p*r-_*s*f+i*p*f+h*s*m-i*d*m)*A,e[2]=(a*p*r-_*l*r+_*s*c-i*p*c-a*s*m+i*l*m)*A,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*f-i*l*f)*A,e[4]=v*A,e[5]=(u*p*r-g*d*r+g*s*f-t*p*f-u*s*m+t*d*m)*A,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*A,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=y*A,e[9]=(g*h*r-u*_*r-g*i*f+t*_*f+u*i*m-t*h*m)*A,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*m+t*a*m)*A,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*f-t*a*f)*A,e[12]=P*A,e[13]=(u*_*s-g*h*s+g*i*d-t*_*d-u*i*p+t*h*p)*A,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*p-t*a*p)*A,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*d+t*a*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,_=o*u,p=o*h,m=a*h,M=l*c,v=l*u,y=l*h,P=i.x,b=i.y,A=i.z;return s[0]=(1-(_+m))*P,s[1]=(f+y)*P,s[2]=(g-v)*P,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+v)*A,s[9]=(p-M)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let c=1/r,u=1/o,h=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ts){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===ts)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lc)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ts){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),d=(t+e)*c,f=(i+s)*u,g,_;if(a===ts)g=(o+r)*h,_=-2*h;else if(a===lc)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gr=new E,fi=new ke,Jy=new E(0,0,0),Qy=new E(1,1,1),Is=new E,Il=new E,Vn=new E,Rm=new ke,Am=new Me,Xt=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Am.setFromEuler(this),this.setFromQuaternion(Am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";var hc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ev=0,Cm=new E,Wr=new Me,qi=new ke,Ll=new E,aa=new E,tv=new E,nv=new Me,Pm=new E(1,0,0),Im=new E(0,1,0),Lm=new E(0,0,1),Nm={type:"added"},iv={type:"removed"},Xr={type:"childadded",child:null},nh={type:"childremoved",child:null},St=class n extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new E,t=new Xt,i=new Me,s=new E(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Je}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Pm,e)}rotateY(e){return this.rotateOnAxis(Im,e)}rotateZ(e){return this.rotateOnAxis(Lm,e)}translateOnAxis(e,t){return Cm.copy(e).applyQuaternion(this.quaternion),this.position.add(Cm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pm,e)}translateY(e){return this.translateOnAxis(Im,e)}translateZ(e){return this.translateOnAxis(Lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ll.copy(e):Ll.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(aa,Ll,this.up):qi.lookAt(Ll,aa,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(qi),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nm),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iv),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nm),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,tv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,nv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};St.DEFAULT_UP=new E(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new E,Zi=new E,ih=new E,ji=new E,Yr=new E,$r=new E,Um=new E,sh=new E,rh=new E,oh=new E,ah=new wt,lh=new wt,ch=new wt,ur=class n{constructor(e=new E,t=new E,i=new E){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),Zi.subVectors(i,t),ih.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Zi),l=pi.dot(ih),c=Zi.dot(Zi),u=Zi.dot(ih),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ah.setScalar(0),lh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(e,t),lh.fromBufferAttribute(e,i),ch.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ah,r.x),o.addScaledVector(lh,r.y),o.addScaledVector(ch,r.z),o}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),Zi.subVectors(e,t),pi.cross(Zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),pi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,i),$r.subVectors(r,i),sh.subVectors(e,i);let l=Yr.dot(sh),c=$r.dot(sh);if(l<=0&&c<=0)return t.copy(i);rh.subVectors(e,s);let u=Yr.dot(rh),h=$r.dot(rh);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Yr,o);oh.subVectors(e,r);let f=Yr.dot(oh),g=$r.dot(oh);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector($r,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Um.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Um,a);let m=1/(p+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(Yr,o).addScaledVector($r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function uh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ae=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=sf(e,1),t=Jt(t,0,1),i=Jt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=uh(o,r,e+1/3),this.g=uh(o,r,e),this.b=uh(o,r,e-1/3)}return xt.toWorkingColorSpace(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=Zg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return xt.fromWorkingColorSpace(mn.copy(this),e),Math.round(Jt(mn.r*255,0,255))*65536+Math.round(Jt(mn.g*255,0,255))*256+Math.round(Jt(mn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Wt){xt.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ls),this.setHSL(Ls.h+e,Ls.s+t,Ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ls),e.getHSL(Nl);let i=_a(Ls.h,Nl.h,t),s=_a(Ls.s,Nl.s,t),r=_a(Ls.l,Nl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ae;Ae.NAMES=Zg;var sv=0,bn=class extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=ni(),this.name="",this.blending=so,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Ch,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ah&&(i.blendSrc=this.blendSrc),this.blendDst!==Ch&&(i.blendDst=this.blendDst),this.blendEquation!==cr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_m&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ct=class extends bn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=Ug,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new E,Ul=new ue,$e=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hd,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hd&&(e.usage=this.usage),e}};var dc=class extends $e{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fc=class extends $e{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends $e{constructor(e,t,i){super(new Float32Array(e),t,i)}},rv=0,ei=new ke,hh=new St,qr=new E,zn=new _n,la=new _n,an=new E,st=class n extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qg(e)?fc:dc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return hh.lookAt(e),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(zn.min,la.min),zn.expandByPoint(an),an.addVectors(zn.max,la.max),zn.expandByPoint(an)):(zn.expandByPoint(la.min),zn.expandByPoint(la.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(e,c),an.add(qr)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new E,l[C]=new E;let c=new E,u=new E,h=new E,d=new ue,f=new ue,g=new ue,_=new E,p=new E;function m(C,T,w){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,w),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(N),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(N),a[C].add(_),a[T].add(_),a[w].add(_),l[C].add(p),l[T].add(p),l[w].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,T=M.length;C<T;++C){let w=M[C],N=w.start,O=w.count;for(let L=N,U=N+O;L<U;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new E,y=new E,P=new E,b=new E;function A(C){P.fromBufferAttribute(s,C),b.copy(P);let T=a[C];v.copy(T),v.sub(P.multiplyScalar(P.dot(T))).normalize(),y.crossVectors(b,T);let N=y.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,N)}for(let C=0,T=M.length;C<T;++C){let w=M[C],N=w.start,O=w.count;for(let L=N,U=N+O;L<U;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new E,r=new E,o=new E,a=new E,l=new E,c=new E,u=new E,h=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new $e(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dm=new ke,sr=new _o,Dl=new Gn,Om=new E,Ol=new E,Hl=new E,kl=new E,dh=new E,Fl=new E,Hm=new E,Bl=new E,ze=class extends St{constructor(e=new st,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Fl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(dh.fromBufferAttribute(h,e),o?Fl.addScaledVector(dh,u):Fl.addScaledVector(dh.sub(t),u))}t.add(Fl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(Dl.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Dl,Om)===null||sr.origin.distanceToSquared(Om)>(e.far-e.near)**2))&&(Dm.copy(r).invert(),sr.copy(e.ray).applyMatrix4(Dm),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,P=v;y<P;y+=3){let b=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=Vl(this,m,e,i,c,u,h,b,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let M=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);s=Vl(this,o,e,i,c,u,h,M,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,P=v;y<P;y+=3){let b=y,A=y+1,C=y+2;s=Vl(this,m,e,i,c,u,h,b,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let M=p,v=p+1,y=p+2;s=Vl(this,o,e,i,c,u,h,M,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ov(n,e,t,i,s,r,o,a){let l;if(e.side===jt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Li,a),l===null)return null;Bl.copy(a),Bl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bl);return c<t.near||c>t.far?null:{distance:c,point:Bl.clone(),object:n}}function Vl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ol),n.getVertexPosition(l,Hl),n.getVertexPosition(c,kl);let u=ov(n,e,t,i,Ol,Hl,kl,Hm);if(u){let h=new E;ur.getBarycoord(Hm,Ol,Hl,kl,h),s&&(u.uv=ur.getInterpolatedAttribute(s,a,l,c,h,new ue)),r&&(u.uv1=ur.getInterpolatedAttribute(r,a,l,c,h,new ue)),o&&(u.normal=ur.getInterpolatedAttribute(o,a,l,c,h,new E),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new E,materialIndex:0};ur.getNormal(Ol,Hl,kl,d.normal),u.face=d,u.barycoord=h}return u}var _i=class n extends st{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function g(_,p,m,M,v,y,P,b,A,C,T){let w=y/A,N=P/C,O=y/2,L=P/2,U=b/2,B=A+1,k=C+1,$=0,W=0,ie=new E;for(let te=0;te<k;te++){let fe=te*N-L;for(let Pe=0;Pe<B;Pe++){let Qe=Pe*w-O;ie[_]=Qe*M,ie[p]=fe*v,ie[m]=U,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[p]=0,ie[m]=b>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(Pe/A),h.push(1-te/C),$+=1}}for(let te=0;te<C;te++)for(let fe=0;fe<A;fe++){let Pe=d+fe+B*te,Qe=d+fe+B*(te+1),K=d+(fe+1)+B*(te+1),ae=d+(fe+1)+B*te;l.push(Pe,Qe,ae),l.push(Qe,K,ae),W+=6}a.addGroup(f,W,T),f+=W,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=xo(n[t]);for(let s in i)e[s]=i[s]}return e}function av(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Va={clone:xo,merge:wn},lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends bn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},pc=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ts}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ns=new E,km=new ue,Fm=new ue,Qt=class extends pc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,km,Fm),t.subVectors(Fm,km)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,jr=1,md=class extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Zr,jr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Zr,jr,e,t);r.layers=this.layers,this.add(r);let o=new Qt(Zr,jr,e,t);o.layers=this.layers,this.add(o);let a=new Qt(Zr,jr,e,t);a.layers=this.layers,this.add(a);let l=new Qt(Zr,jr,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Zr,jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ts)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},mc=class extends ln{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:co,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gd=class extends os{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new mc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _i(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:Os});r.uniforms.tEquirect.value=t;let o=new ze(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Cn),new md(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},fh=new E,uv=new E,hv=new Je,Qi=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fh.subVectors(i,t).cross(uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(fh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hv.getNormalMatrix(e),s=this.coplanarPoint(fh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rr=new Gn,zl=new E,Ta=class{constructor(e=new Qi,t=new Qi,i=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ts){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],M=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,p-f,y-m).normalize(),i[1].setComponents(l+r,d+c,p+f,y+m).normalize(),i[2].setComponents(l+o,d+u,p+g,y+M).normalize(),i[3].setComponents(l-o,d-u,p-g,y-M).normalize(),i[4].setComponents(l-a,d-h,p-_,y-v).normalize(),t===ts)i[5].setComponents(l+a,d+h,p+_,y+v).normalize();else if(t===lc)i[5].setComponents(a,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){return rr.center.set(0,0,0),rr.radius=.7071067811865476,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(zl.x=s.normal.x>0?e.max.x:e.min.x,zl.y=s.normal.y>0?e.max.y:e.min.y,zl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function dv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let _=h[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ft=class n extends st{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let M=m*d-o;for(let v=0;v<c;v++){let y=v*h-r;g.push(y,-M,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let v=M+c*m,y=M+c*(m+1),P=M+1+c*(m+1),b=M+1+c*m;f.push(v,y,b),f.push(y,P,b)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ov=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$v=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,rM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,oM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_M=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,MM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,EM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,RM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,CM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,IM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,LM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,DM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,OM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,WM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$M=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ZM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,KM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,JM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,eE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,aE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_E=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ME=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,EE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,TE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,SE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,RE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,IE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,NE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,UE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,HE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,VE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,WE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,XE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:fv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:_v,alphatest_pars_fragment:xv,aomap_fragment:yv,aomap_pars_fragment:vv,batching_pars_vertex:Mv,batching_vertex:Ev,begin_vertex:wv,beginnormal_vertex:bv,bsdfs:Tv,iridescence_fragment:Sv,bumpmap_pars_fragment:Rv,clipping_planes_fragment:Av,clipping_planes_pars_fragment:Cv,clipping_planes_pars_vertex:Pv,clipping_planes_vertex:Iv,color_fragment:Lv,color_pars_fragment:Nv,color_pars_vertex:Uv,color_vertex:Dv,common:Ov,cube_uv_reflection_fragment:Hv,defaultnormal_vertex:kv,displacementmap_pars_vertex:Fv,displacementmap_vertex:Bv,emissivemap_fragment:Vv,emissivemap_pars_fragment:zv,colorspace_fragment:Gv,colorspace_pars_fragment:Wv,envmap_fragment:Xv,envmap_common_pars_fragment:Yv,envmap_pars_fragment:$v,envmap_pars_vertex:qv,envmap_physical_pars_fragment:rM,envmap_vertex:Zv,fog_vertex:jv,fog_pars_vertex:Kv,fog_fragment:Jv,fog_pars_fragment:Qv,gradientmap_pars_fragment:eM,lightmap_pars_fragment:tM,lights_lambert_fragment:nM,lights_lambert_pars_fragment:iM,lights_pars_begin:sM,lights_toon_fragment:oM,lights_toon_pars_fragment:aM,lights_phong_fragment:lM,lights_phong_pars_fragment:cM,lights_physical_fragment:uM,lights_physical_pars_fragment:hM,lights_fragment_begin:dM,lights_fragment_maps:fM,lights_fragment_end:pM,logdepthbuf_fragment:mM,logdepthbuf_pars_fragment:gM,logdepthbuf_pars_vertex:_M,logdepthbuf_vertex:xM,map_fragment:yM,map_pars_fragment:vM,map_particle_fragment:MM,map_particle_pars_fragment:EM,metalnessmap_fragment:wM,metalnessmap_pars_fragment:bM,morphinstance_vertex:TM,morphcolor_vertex:SM,morphnormal_vertex:RM,morphtarget_pars_vertex:AM,morphtarget_vertex:CM,normal_fragment_begin:PM,normal_fragment_maps:IM,normal_pars_fragment:LM,normal_pars_vertex:NM,normal_vertex:UM,normalmap_pars_fragment:DM,clearcoat_normal_fragment_begin:OM,clearcoat_normal_fragment_maps:HM,clearcoat_pars_fragment:kM,iridescence_pars_fragment:FM,opaque_fragment:BM,packing:VM,premultiplied_alpha_fragment:zM,project_vertex:GM,dithering_fragment:WM,dithering_pars_fragment:XM,roughnessmap_fragment:YM,roughnessmap_pars_fragment:$M,shadowmap_pars_fragment:qM,shadowmap_pars_vertex:ZM,shadowmap_vertex:jM,shadowmask_pars_fragment:KM,skinbase_vertex:JM,skinning_pars_vertex:QM,skinning_vertex:eE,skinnormal_vertex:tE,specularmap_fragment:nE,specularmap_pars_fragment:iE,tonemapping_fragment:sE,tonemapping_pars_fragment:rE,transmission_fragment:oE,transmission_pars_fragment:aE,uv_pars_fragment:lE,uv_pars_vertex:cE,uv_vertex:uE,worldpos_vertex:hE,background_vert:dE,background_frag:fE,backgroundCube_vert:pE,backgroundCube_frag:mE,cube_vert:gE,cube_frag:_E,depth_vert:xE,depth_frag:yE,distanceRGBA_vert:vE,distanceRGBA_frag:ME,equirect_vert:EE,equirect_frag:wE,linedashed_vert:bE,linedashed_frag:TE,meshbasic_vert:SE,meshbasic_frag:RE,meshlambert_vert:AE,meshlambert_frag:CE,meshmatcap_vert:PE,meshmatcap_frag:IE,meshnormal_vert:LE,meshnormal_frag:NE,meshphong_vert:UE,meshphong_frag:DE,meshphysical_vert:OE,meshphysical_frag:HE,meshtoon_vert:kE,meshtoon_frag:FE,points_vert:BE,points_frag:VE,shadow_vert:zE,shadow_frag:GE,sprite_vert:WE,sprite_frag:XE},Ee={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Pi={basic:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:wn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:wn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:wn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:wn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:wn([Ee.points,Ee.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:wn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:wn([Ee.common,Ee.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:wn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:wn([Ee.sprite,Ee.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:wn([Ee.common,Ee.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:wn([Ee.lights,Ee.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Pi.physical={uniforms:wn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Gl={r:0,b:0,g:0},or=new Xt,YE=new ke;function $E(n,e,t,i,s,r,o){let a=new Ae(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1,y=g(M);y===null?m(a,l):y&&y.isColor&&(m(y,1),v=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Fc)?(u===void 0&&(u=new ze(new _i(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:xo(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),or.copy(v.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(YE.makeRotationFromEuler(or)),u.material.toneMapped=xt.getTransfer(y.colorSpace)!==It,(h!==y||d!==y.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,f=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ze(new Ft(2,2),new Pn({name:"BackgroundMaterial",uniforms:xo(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=xt.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,v){M.getRGB(Gl,jg(n)),i.buffers.color.setClear(Gl.r,Gl.g,Gl.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:_,addToRenderList:p}}function qE(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(w,N,O,L,U){let B=!1,k=h(L,O,N);r!==k&&(r=k,c(r.object)),B=f(w,L,O,U),B&&g(w,L,O,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(w,N,O,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,N,O){let L=O.wireframe===!0,U=i[w.id];U===void 0&&(U={},i[w.id]=U);let B=U[N.id];B===void 0&&(B={},U[N.id]=B);let k=B[L];return k===void 0&&(k=d(l()),B[L]=k),k}function d(w){let N=[],O=[],L=[];for(let U=0;U<t;U++)N[U]=0,O[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:L,object:w,attributes:{},index:null}}function f(w,N,O,L){let U=r.attributes,B=N.attributes,k=0,$=O.getAttributes();for(let W in $)if($[W].location>=0){let te=U[W],fe=B[W];if(fe===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor)),te===void 0||te.attribute!==fe||fe&&te.data!==fe.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function g(w,N,O,L){let U={},B=N.attributes,k=0,$=O.getAttributes();for(let W in $)if($[W].location>=0){let te=B[W];te===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));let fe={};fe.attribute=te,te&&te.data&&(fe.data=te.data),U[W]=fe,k++}r.attributes=U,r.attributesNum=k,r.index=L}function _(){let w=r.newAttributes;for(let N=0,O=w.length;N<O;N++)w[N]=0}function p(w){m(w,0)}function m(w,N){let O=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;O[w]=1,L[w]===0&&(n.enableVertexAttribArray(w),L[w]=1),U[w]!==N&&(n.vertexAttribDivisor(w,N),U[w]=N)}function M(){let w=r.newAttributes,N=r.enabledAttributes;for(let O=0,L=N.length;O<L;O++)N[O]!==w[O]&&(n.disableVertexAttribArray(O),N[O]=0)}function v(w,N,O,L,U,B,k){k===!0?n.vertexAttribIPointer(w,N,O,U,B):n.vertexAttribPointer(w,N,O,L,U,B)}function y(w,N,O,L){_();let U=L.attributes,B=O.getAttributes(),k=N.defaultAttributeValues;for(let $ in B){let W=B[$];if(W.location>=0){let ie=U[$];if(ie===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),ie!==void 0){let te=ie.normalized,fe=ie.itemSize,Pe=e.get(ie);if(Pe===void 0)continue;let Qe=Pe.buffer,K=Pe.type,ae=Pe.bytesPerElement,we=K===n.INT||K===n.UNSIGNED_INT||ie.gpuType===Zd;if(ie.isInterleavedBufferAttribute){let me=ie.data,Ie=me.stride,Ke=ie.offset;if(me.isInstancedInterleavedBuffer){for(let Ze=0;Ze<W.locationSize;Ze++)m(W.location+Ze,me.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ze=0;Ze<W.locationSize;Ze++)p(W.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let Ze=0;Ze<W.locationSize;Ze++)v(W.location+Ze,fe/W.locationSize,K,te,Ie*ae,(Ke+fe/W.locationSize*Ze)*ae,we)}else{if(ie.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)m(W.location+me,ie.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let me=0;me<W.locationSize;me++)p(W.location+me);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let me=0;me<W.locationSize;me++)v(W.location+me,fe/W.locationSize,K,te,fe*ae,fe/W.locationSize*me*ae,we)}}else if(k!==void 0){let te=k[$];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(W.location,te);break;case 3:n.vertexAttrib3fv(W.location,te);break;case 4:n.vertexAttrib4fv(W.location,te);break;default:n.vertexAttrib1fv(W.location,te)}}}}M()}function P(){C();for(let w in i){let N=i[w];for(let O in N){let L=N[O];for(let U in L)u(L[U].object),delete L[U];delete N[O]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;let N=i[w.id];for(let O in N){let L=N[O];for(let U in L)u(L[U].object),delete L[U];delete N[O]}delete i[w.id]}function A(w){for(let N in i){let O=i[N];if(O[w.id]===void 0)continue;let L=O[w.id];for(let U in L)u(L[U].object),delete L[U];delete O[w.id]}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function ZE(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jE(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ss&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==gi&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:P,maxSamples:b}}function KE(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Qi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let M=r?0:i,v=M*4,y=m.clippingState||null;l.value=y,y=u(g,d,v,f);for(let P=0;P!==v;++P)y[P]=t[P];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,y=f;v!==_;++v,y+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function JE(n){let e=new WeakMap;function t(o,a){return a===Hh?o.mapping=co:a===kh&&(o.mapping=uo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hh||a===kh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new gd(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var yo=class extends pc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},no=4,Bm=[.125,.215,.35,.446,.526,.582],hr=20,ph=new yo,Vm=new Ae,mh=null,gh=0,_h=0,xh=!1,lr=(1+Math.sqrt(5))/2,Kr=1/lr,zm=[new E(-lr,Kr,0),new E(lr,Kr,0),new E(-Kr,0,lr),new E(Kr,0,lr),new E(0,lr,-Kr),new E(0,lr,Kr),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mh,gh,_h),this._renderer.xr.enabled=xh,e.scissorTest=!1,Wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===co||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Fa,format:ti,colorSpace:yn,depthBuffer:!1},s=Gm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=QE(r)),this._blurMaterial=e1(r,e,t)}return s}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,ph)}_sceneToCubeUV(e,t,i,s){let a=new Qt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Vm),u.toneMapping=Hs,u.autoClear=!1;let f=new Ct({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new ze(new _i,f),_=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,_=!0):(f.color.copy(Vm),_=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;Wl(s,M*v,m>2?v:0,v,v),u.setRenderTarget(s),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===co||e.mapping===uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Wl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ph)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zm[(s-r-1)%zm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ze(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hr-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):hr;p>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hr}`);let m=[],M=0;for(let A=0;A<hr;++A){let C=A/_,T=Math.exp(-C*C/2);m.push(T),A===0?M+=T:A<p&&(M+=2*T)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let y=this._sizeLods[s],P=3*y*(s>v-no?s-v+no:0),b=4*(this._cubeSize-y);Wl(t,P,b,3*y,2*y),l.setRenderTarget(t),l.render(h,ph)}};function QE(n){let e=[],t=[],i=[],s=n,r=n-no+1+Bm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-no?l=Bm[o-n+no-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,p=2,m=1,M=new Float32Array(_*g*f),v=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let b=0;b<f;b++){let A=b%3*2/3-1,C=b>2?0:-1,T=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(T,_*g*b),v.set(d,p*g*b);let w=[b,b,b,b,b,b];y.set(w,m*g*b)}let P=new st;P.setAttribute("position",new $e(M,_)),P.setAttribute("uv",new $e(v,p)),P.setAttribute("faceIndex",new $e(y,m)),e.push(P),s>no&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gm(n,e,t){let i=new os(n,e,t);return i.texture.mapping=Fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function e1(n,e,t){let i=new Float32Array(hr),s=new E(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Os,depthTest:!1,depthWrite:!1})}function Wm(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Os,depthTest:!1,depthWrite:!1})}function Xm(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Os,depthTest:!1,depthWrite:!1})}function rf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function t1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Hh||l===kh,u=l===co||l===uo;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new vo(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new vo(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function n1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i1(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],n.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let v=0,y=M.length;v<y;v+=3){let P=M[v+0],b=M[v+1],A=M[v+2];d.push(P,b,b,A,A,P)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let P=v+0,b=v+1,A=v+2;d.push(P,b,b,A,A,P)}}else return;let p=new(qg(d)?fc:dc)(d,1);p.version=_;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function s1(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function h(d,f,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M]*_[M];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function r1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function o1(n,e,t){let i=new WeakMap,s=new wt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let T=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*P*4*h),A=new uc(b,y,P,h);A.type=gi,A.needsUpdate=!0;let C=v*4;for(let w=0;w<h;w++){let N=p[w],O=m[w],L=M[w],U=y*P*4*w;for(let B=0;B<N.count;B++){let k=B*C;f===!0&&(s.fromBufferAttribute(N,B),b[U+k+0]=s.x,b[U+k+1]=s.y,b[U+k+2]=s.z,b[U+k+3]=0),g===!0&&(s.fromBufferAttribute(O,B),b[U+k+4]=s.x,b[U+k+5]=s.y,b[U+k+6]=s.z,b[U+k+7]=0),_===!0&&(s.fromBufferAttribute(L,B),b[U+k+8]=s.x,b[U+k+9]=s.y,b[U+k+10]=s.z,b[U+k+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new ue(y,P)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function a1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var gc=class extends ln{constructor(e,t,i,s,r,o,a,l,c,u=ro){if(u!==ro&&u!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ro&&(i=fr),i===void 0&&u===fo&&(i=ho),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jg=new ln,Ym=new gc(1,1),Qg=new uc,e0=new pd,t0=new mc,$m=[],qm=[],Zm=new Float32Array(16),jm=new Float32Array(9),Km=new Float32Array(4);function Ao(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=$m[s];if(r===void 0&&(r=new Float32Array(s),$m[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gc(n,e){let t=qm[e];t===void 0&&(t=new Int32Array(e),qm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function l1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function c1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function u1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function h1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function d1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Km.set(i),n.uniformMatrix2fv(this.addr,!1,Km),tn(t,i)}}function f1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;jm.set(i),n.uniformMatrix3fv(this.addr,!1,jm),tn(t,i)}}function p1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Zm.set(i),n.uniformMatrix4fv(this.addr,!1,Zm),tn(t,i)}}function m1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function g1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function _1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function x1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function M1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function w1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ym.compareFunction=Yg,r=Ym):r=Jg,t.setTexture2D(e||r,s)}function b1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||e0,s)}function T1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||t0,s)}function S1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Qg,s)}function R1(n){switch(n){case 5126:return l1;case 35664:return c1;case 35665:return u1;case 35666:return h1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return _1;case 35669:case 35673:return x1;case 5125:return y1;case 36294:return v1;case 36295:return M1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return S1}}function A1(n,e){n.uniform1fv(this.addr,e)}function C1(n,e){let t=Ao(e,this.size,2);n.uniform2fv(this.addr,t)}function P1(n,e){let t=Ao(e,this.size,3);n.uniform3fv(this.addr,t)}function I1(n,e){let t=Ao(e,this.size,4);n.uniform4fv(this.addr,t)}function L1(n,e){let t=Ao(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function N1(n,e){let t=Ao(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function U1(n,e){let t=Ao(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function D1(n,e){n.uniform1iv(this.addr,e)}function O1(n,e){n.uniform2iv(this.addr,e)}function H1(n,e){n.uniform3iv(this.addr,e)}function k1(n,e){n.uniform4iv(this.addr,e)}function F1(n,e){n.uniform1uiv(this.addr,e)}function B1(n,e){n.uniform2uiv(this.addr,e)}function V1(n,e){n.uniform3uiv(this.addr,e)}function z1(n,e){n.uniform4uiv(this.addr,e)}function G1(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Jg,r[o])}function W1(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||e0,r[o])}function X1(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||t0,r[o])}function Y1(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qg,r[o])}function $1(n){switch(n){case 5126:return A1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return D1;case 35667:case 35671:return O1;case 35668:case 35672:return H1;case 35669:case 35673:return k1;case 5125:return F1;case 36294:return B1;case 36295:return V1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return Y1}}var _d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}},xd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$1(t.type)}},yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Jm(n,e){n.seq.push(e),n.map[e.id]=e}function q1(n,e,t){let i=n.name,s=i.length;for(yh.lastIndex=0;;){let r=yh.exec(i),o=yh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jm(t,c===void 0?new _d(a,n,e):new xd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new yd(a),Jm(t,h)),t=h}}}var ao=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);q1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Qm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Z1=37297,j1=0;function K1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var eg=new Je;function J1(n){xt._getMatrix(eg,xt.workingColorSpace,n);let e=`mat3( ${eg.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case zc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+K1(n.getShaderSource(e),o)}else return s}function Q1(n,e){let t=J1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ew(n,e){let t;switch(e){case ly:t="Linear";break;case cy:t="Reinhard";break;case uy:t="Cineon";break;case $d:t="ACESFilmic";break;case dy:t="AgX";break;case fy:t="Neutral";break;case hy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new E;function tw(){xt.getLuminanceCoefficients(Xl);let n=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function iw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function pa(n){return n!==""}function ng(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ig(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rw=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(n){return n.replace(rw,aw)}var ow=new Map;function aw(n,e){let t=ft[e];if(t===void 0){let i=ow.get(e);if(i!==void 0)t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vd(t)}var lw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sg(n){return n.replace(lw,cw)}function cw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function uw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ng?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function hw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case co:case uo:e="ENVMAP_TYPE_CUBE";break;case Fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dw(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===uo&&(e="ENVMAP_MODE_REFRACTION"),e}function fw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ug:e="ENVMAP_BLENDING_MULTIPLY";break;case oy:e="ENVMAP_BLENDING_MIX";break;case ay:e="ENVMAP_BLENDING_ADD";break}return e}function pw(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function mw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=uw(t),c=hw(t),u=dw(t),h=fw(t),d=pw(t),f=nw(t),g=iw(r),_=s.createProgram(),p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),m.length>0&&(m+=`
`)):(p=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),m=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hs?"#define TONE_MAPPING":"",t.toneMapping!==Hs?ft.tonemapping_pars_fragment:"",t.toneMapping!==Hs?ew("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Q1("linearToOutputTexel",t.outputColorSpace),tw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=vd(o),o=ng(o,t),o=ig(o,t),a=vd(a),a=ng(a,t),a=ig(a,t),o=sg(o),a=sg(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===xm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=M+p+o,y=M+m+a,P=Qm(s,s.VERTEX_SHADER,v),b=Qm(s,s.FRAGMENT_SHADER,y);s.attachShader(_,P),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(N){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),L=s.getShaderInfoLog(P).trim(),U=s.getShaderInfoLog(b).trim(),B=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,P,b);else{let $=tg(s,P,"vertex"),W=tg(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+$+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(L===""||U==="")&&(k=!1);k&&(N.diagnostics={runnable:B,programLog:O,vertexShader:{log:L,prefix:p},fragmentShader:{log:U,prefix:m}})}s.deleteShader(P),s.deleteShader(b),C=new ao(s,_),T=sw(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Z1)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=b,this}var gw=0,Md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ed(e),t.set(e,i)),i}},Ed=class{constructor(e){this.id=gw++,this.code=e,this.usedTimes=0}};function _w(n,e,t,i,s,r,o){let a=new hc,l=new Md,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,w,N,O,L){let U=O.fog,B=L.geometry,k=T.isMeshStandardMaterial?O.environment:null,$=(T.isMeshStandardMaterial?t:e).get(T.envMap||k),W=$&&$.mapping===Fc?$.image.height:null,ie=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=te!==void 0?te.length:0,Pe=0;B.morphAttributes.position!==void 0&&(Pe=1),B.morphAttributes.normal!==void 0&&(Pe=2),B.morphAttributes.color!==void 0&&(Pe=3);let Qe,K,ae,we;if(ie){let Et=Pi[ie];Qe=Et.vertexShader,K=Et.fragmentShader}else Qe=T.vertexShader,K=T.fragmentShader,l.update(T),ae=l.getVertexShaderID(T),we=l.getFragmentShaderID(T);let me=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),Ke=L.isInstancedMesh===!0,Ze=L.isBatchedMesh===!0,dt=!!T.map,J=!!T.matcap,he=!!$,D=!!T.aoMap,Fe=!!T.lightMap,ce=!!T.bumpMap,Ne=!!T.normalMap,ve=!!T.displacementMap,je=!!T.emissiveMap,Le=!!T.metalnessMap,I=!!T.roughnessMap,S=T.anisotropy>0,Y=T.clearcoat>0,Q=T.dispersion>0,oe=T.iridescence>0,ee=T.sheen>0,Be=T.transmission>0,Te=S&&!!T.anisotropyMap,De=Y&&!!T.clearcoatMap,at=Y&&!!T.clearcoatNormalMap,pe=Y&&!!T.clearcoatRoughnessMap,Oe=oe&&!!T.iridescenceMap,nt=oe&&!!T.iridescenceThicknessMap,ot=ee&&!!T.sheenColorMap,He=ee&&!!T.sheenRoughnessMap,_t=!!T.specularMap,ut=!!T.specularColorMap,Rt=!!T.specularIntensityMap,V=Be&&!!T.transmissionMap,Se=Be&&!!T.thicknessMap,j=!!T.gradientMap,se=!!T.alphaMap,Re=T.alphaTest>0,be=!!T.alphaHash,lt=!!T.extensions,Bt=Hs;T.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Bt=n.toneMapping);let qt={shaderID:ie,shaderType:T.type,shaderName:T.name,vertexShader:Qe,fragmentShader:K,defines:T.defines,customVertexShaderID:ae,customFragmentShaderID:we,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Ze,batchingColor:Ze&&L._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&L.instanceColor!==null,instancingMorph:Ke&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:yn,alphaToCoverage:!!T.alphaToCoverage,map:dt,matcap:J,envMap:he,envMapMode:he&&$.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:Fe,bumpMap:ce,normalMap:Ne,displacementMap:d&&ve,emissiveMap:je,normalMapObjectSpace:Ne&&T.normalMapType===My,normalMapTangentSpace:Ne&&T.normalMapType===Vc,metalnessMap:Le,roughnessMap:I,anisotropy:S,anisotropyMap:Te,clearcoat:Y,clearcoatMap:De,clearcoatNormalMap:at,clearcoatRoughnessMap:pe,dispersion:Q,iridescence:oe,iridescenceMap:Oe,iridescenceThicknessMap:nt,sheen:ee,sheenColorMap:ot,sheenRoughnessMap:He,specularMap:_t,specularColorMap:ut,specularIntensityMap:Rt,transmission:Be,transmissionMap:V,thicknessMap:Se,gradientMap:j,opaque:T.transparent===!1&&T.blending===so&&T.alphaToCoverage===!1,alphaMap:se,alphaTest:Re,alphaHash:be,combine:T.combine,mapUv:dt&&_(T.map.channel),aoMapUv:D&&_(T.aoMap.channel),lightMapUv:Fe&&_(T.lightMap.channel),bumpMapUv:ce&&_(T.bumpMap.channel),normalMapUv:Ne&&_(T.normalMap.channel),displacementMapUv:ve&&_(T.displacementMap.channel),emissiveMapUv:je&&_(T.emissiveMap.channel),metalnessMapUv:Le&&_(T.metalnessMap.channel),roughnessMapUv:I&&_(T.roughnessMap.channel),anisotropyMapUv:Te&&_(T.anisotropyMap.channel),clearcoatMapUv:De&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(T.sheenRoughnessMap.channel),specularMapUv:_t&&_(T.specularMap.channel),specularColorMapUv:ut&&_(T.specularColorMap.channel),specularIntensityMapUv:Rt&&_(T.specularIntensityMap.channel),transmissionMapUv:V&&_(T.transmissionMap.channel),thicknessMapUv:Se&&_(T.thicknessMap.channel),alphaMapUv:se&&_(T.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ne||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(dt||se),fog:!!U,useFog:T.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ie,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Bt,decodeVideoTexture:dt&&T.map.isVideoTexture===!0&&xt.getTransfer(T.map.colorSpace)===It,decodeVideoTextureEmissive:je&&T.emissiveMap.isVideoTexture===!0&&xt.getTransfer(T.emissiveMap.colorSpace)===It,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===yt,flipSided:T.side===jt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:lt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&T.extensions.multiDraw===!0||Ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function m(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let N in T.defines)w.push(N),w.push(T.defines[N]);return T.isRawShaderMaterial===!1&&(M(w,T),v(w,T),w.push(n.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function M(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function v(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let w=g[T.type],N;if(w){let O=Pi[w];N=Va.clone(O.uniforms)}else N=T.uniforms;return N}function P(T,w){let N;for(let O=0,L=u.length;O<L;O++){let U=u[O];if(U.cacheKey===w){N=U,++N.usedTimes;break}}return N===void 0&&(N=new mw(n,w,T,r),u.push(N)),N}function b(T){if(--T.usedTimes===0){let w=u.indexOf(T);u[w]=u[u.length-1],u.pop(),T.destroy()}}function A(T){l.remove(T)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:P,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:C}}function xw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function og(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ag(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,f,g,_,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),e++,m}function a(h,d,f,g,_,p){let m=o(h,d,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(h,d,f,g,_,p){let m=o(h,d,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||yw),i.length>1&&i.sort(d||og),s.length>1&&s.sort(d||og)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function vw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ag,n.set(i,[o])):s>=r.length?(o=new ag,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Ae};break;case"SpotLight":t={position:new E,direction:new E,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new E,halfWidth:new E,halfHeight:new E};break}return n[e.id]=t,t}}}function Ew(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ww=0;function bw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Tw(n){let e=new Mw,t=Ew(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new E);let s=new E,r=new ke,o=new ke;function a(c){let u=0,h=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,M=0,v=0,y=0,P=0,b=0,A=0;c.sort(bw);for(let T=0,w=c.length;T<w;T++){let N=c[T],O=N.color,L=N.intensity,U=N.distance,B=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=O.r*L,h+=O.g*L,d+=O.b*L;else if(N.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(N.sh.coefficients[k],L);A++}else if(N.isDirectionalLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,W=t.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=N.shadow.matrix,M++}i.directional[f]=k,f++}else if(N.isSpotLight){let k=e.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(O).multiplyScalar(L),k.distance=U,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,i.spot[_]=k;let $=N.shadow;if(N.map&&(i.spotLightMap[P]=N.map,P++,$.updateMatrices(N),N.castShadow&&b++),i.spotLightMatrix[_]=$.matrix,N.castShadow){let W=t.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=B,y++}_++}else if(N.isRectAreaLight){let k=e.get(N);k.color.copy(O).multiplyScalar(L),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),i.rectArea[p]=k,p++}else if(N.isPointLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){let $=N.shadow,W=t.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=N.shadow.matrix,v++}i.point[g]=k,g++}else if(N.isHemisphereLight){let k=e.get(N);k.skyColor.copy(N.color).multiplyScalar(L),k.groundColor.copy(N.groundColor).multiplyScalar(L),i.hemi[m]=k,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==P||C.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+P-b,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=P,C.numLightProbes=A,i.version=ww++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0,p=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let v=c[m];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),h++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function lg(n){let e=new Tw(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lg(n),e.set(s,[a])):r>=o.length?(a=new lg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var wd=class extends bn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bd=class extends bn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Rw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Aw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cw(n,e,t){let i=new Ta,s=new ue,r=new ue,o=new wt,a=new wd({depthPacking:vy}),l=new bd,c={},u=t.maxTextureSize,h={[Li]:jt,[jt]:Li,[yt]:yt},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Rw,fragmentShader:Aw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ng;let m=this.type;this.render=function(b,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let T=n.getRenderTarget(),w=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Os),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=m!==Ji&&this.type===Ji,U=m===Ji&&this.type!==Ji;for(let B=0,k=b.length;B<k;B++){let $=b[B],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ie=W.getFrameExtents();if(s.multiply(ie),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,W.mapSize.y=r.y)),W.map===null||L===!0||U===!0){let fe=this.type!==Ji?{minFilter:gn,magFilter:gn}:{};W.map!==null&&W.map.dispose(),W.map=new os(s.x,s.y,fe),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let te=W.getViewportCount();for(let fe=0;fe<te;fe++){let Pe=W.getViewport(fe);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),O.viewport(o),W.updateMatrices($,fe),i=W.getFrustum(),y(A,C,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===Ji&&M(W,C),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(T,w,N)};function M(b,A){let C=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new os(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,C,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,C,f,_,null)}function v(b,A,C,T){let w=null,N=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)w=N;else if(w=C.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=w.uuid,L=A.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let B=U[L];B===void 0&&(B=w.clone(),U[L]=B,A.addEventListener("dispose",P)),w=B}if(w.visible=A.visible,w.wireframe=A.wireframe,T===Ji?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:h[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=n.properties.get(w);O.light=C}return w}function y(b,A,C,T,w){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Ji)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let L=e.update(b),U=b.material;if(Array.isArray(U)){let B=L.groups;for(let k=0,$=B.length;k<$;k++){let W=B[k],ie=U[W.materialIndex];if(ie&&ie.visible){let te=v(b,ie,T,w);b.onBeforeShadow(n,b,A,C,L,te,W),n.renderBufferDirect(C,null,L,te,b,W),b.onAfterShadow(n,b,A,C,L,te,W)}}}else if(U.visible){let B=v(b,U,T,w);b.onBeforeShadow(n,b,A,C,L,B,null),n.renderBufferDirect(C,null,L,B,b,null),b.onAfterShadow(n,b,A,C,L,B,null)}}let O=b.children;for(let L=0,U=O.length;L<U;L++)y(O[L],A,C,T,w)}function P(b){b.target.removeEventListener("dispose",P);for(let C in c){let T=c[C],w=b.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var Pw={[Ph]:Ih,[Lh]:Dh,[Nh]:Oh,[lo]:Uh,[Ih]:Ph,[Dh]:Lh,[Oh]:Nh,[Uh]:lo};function Iw(n,e){function t(){let V=!1,Se=new wt,j=null,se=new wt(0,0,0,0);return{setMask:function(Re){j!==Re&&!V&&(n.colorMask(Re,Re,Re,Re),j=Re)},setLocked:function(Re){V=Re},setClear:function(Re,be,lt,Bt,qt){qt===!0&&(Re*=Bt,be*=Bt,lt*=Bt),Se.set(Re,be,lt,Bt),se.equals(Se)===!1&&(n.clearColor(Re,be,lt,Bt),se.copy(Se))},reset:function(){V=!1,j=null,se.set(-1,0,0,0)}}}function i(){let V=!1,Se=!1,j=null,se=null,Re=null;return{setReversed:function(be){if(Se!==be){let lt=e.get("EXT_clip_control");Se?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);let Bt=Re;Re=null,this.setClear(Bt)}Se=be},getReversed:function(){return Se},setTest:function(be){be?me(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(be){j!==be&&!V&&(n.depthMask(be),j=be)},setFunc:function(be){if(Se&&(be=Pw[be]),se!==be){switch(be){case Ph:n.depthFunc(n.NEVER);break;case Ih:n.depthFunc(n.ALWAYS);break;case Lh:n.depthFunc(n.LESS);break;case lo:n.depthFunc(n.LEQUAL);break;case Nh:n.depthFunc(n.EQUAL);break;case Uh:n.depthFunc(n.GEQUAL);break;case Dh:n.depthFunc(n.GREATER);break;case Oh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=be}},setLocked:function(be){V=be},setClear:function(be){Re!==be&&(Se&&(be=1-be),n.clearDepth(be),Re=be)},reset:function(){V=!1,j=null,se=null,Re=null,Se=!1}}}function s(){let V=!1,Se=null,j=null,se=null,Re=null,be=null,lt=null,Bt=null,qt=null;return{setTest:function(Et){V||(Et?me(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(Et){Se!==Et&&!V&&(n.stencilMask(Et),Se=Et)},setFunc:function(Et,Fn,ui){(j!==Et||se!==Fn||Re!==ui)&&(n.stencilFunc(Et,Fn,ui),j=Et,se=Fn,Re=ui)},setOp:function(Et,Fn,ui){(be!==Et||lt!==Fn||Bt!==ui)&&(n.stencilOp(Et,Fn,ui),be=Et,lt=Fn,Bt=ui)},setLocked:function(Et){V=Et},setClear:function(Et){qt!==Et&&(n.clearStencil(Et),qt=Et)},reset:function(){V=!1,Se=null,j=null,se=null,Re=null,be=null,lt=null,Bt=null,qt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,y=null,P=null,b=null,A=new Ae(0,0,0),C=0,T=!1,w=null,N=null,O=null,L=null,U=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=$>=2);let ie=null,te={},fe=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Qe=new wt().fromArray(fe),K=new wt().fromArray(Pe);function ae(V,Se,j,se){let Re=new Uint8Array(4),be=n.createTexture();n.bindTexture(V,be),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<j;lt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(Se+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return be}let we={};we[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc(lo),ce(!1),Ne(fm),me(n.CULL_FACE),D(Os);function me(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function Ie(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function Ke(V,Se){return h[V]!==Se?(n.bindFramebuffer(V,Se),h[V]=Se,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Se),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function Ze(V,Se){let j=f,se=!1;if(V){j=d.get(Se),j===void 0&&(j=[],d.set(Se,j));let Re=V.textures;if(j.length!==Re.length||j[0]!==n.COLOR_ATTACHMENT0){for(let be=0,lt=Re.length;be<lt;be++)j[be]=n.COLOR_ATTACHMENT0+be;j.length=Re.length,se=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,se=!0);se&&n.drawBuffers(j)}function dt(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let J={[cr]:n.FUNC_ADD,[Gx]:n.FUNC_SUBTRACT,[Wx]:n.FUNC_REVERSE_SUBTRACT};J[Xx]=n.MIN,J[Yx]=n.MAX;let he={[$x]:n.ZERO,[qx]:n.ONE,[Zx]:n.SRC_COLOR,[Ah]:n.SRC_ALPHA,[ty]:n.SRC_ALPHA_SATURATE,[Qx]:n.DST_COLOR,[Kx]:n.DST_ALPHA,[jx]:n.ONE_MINUS_SRC_COLOR,[Ch]:n.ONE_MINUS_SRC_ALPHA,[ey]:n.ONE_MINUS_DST_COLOR,[Jx]:n.ONE_MINUS_DST_ALPHA,[ny]:n.CONSTANT_COLOR,[iy]:n.ONE_MINUS_CONSTANT_COLOR,[sy]:n.CONSTANT_ALPHA,[ry]:n.ONE_MINUS_CONSTANT_ALPHA};function D(V,Se,j,se,Re,be,lt,Bt,qt,Et){if(V===Os){_===!0&&(Ie(n.BLEND),_=!1);return}if(_===!1&&(me(n.BLEND),_=!0),V!==zx){if(V!==p||Et!==T){if((m!==cr||y!==cr)&&(n.blendEquation(n.FUNC_ADD),m=cr,y=cr),Et)switch(V){case so:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dr:n.blendFunc(n.ONE,n.ONE);break;case pm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mm:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mm:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,v=null,P=null,b=null,A.set(0,0,0),C=0,p=V,T=Et}return}Re=Re||Se,be=be||j,lt=lt||se,(Se!==m||Re!==y)&&(n.blendEquationSeparate(J[Se],J[Re]),m=Se,y=Re),(j!==M||se!==v||be!==P||lt!==b)&&(n.blendFuncSeparate(he[j],he[se],he[be],he[lt]),M=j,v=se,P=be,b=lt),(Bt.equals(A)===!1||qt!==C)&&(n.blendColor(Bt.r,Bt.g,Bt.b,qt),A.copy(Bt),C=qt),p=V,T=!1}function Fe(V,Se){V.side===yt?Ie(n.CULL_FACE):me(n.CULL_FACE);let j=V.side===jt;Se&&(j=!j),ce(j),V.blending===so&&V.transparent===!1?D(Os):D(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let se=V.stencilWrite;a.setTest(se),se&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),je(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(V){w!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),w=V)}function Ne(V){V!==Bx?(me(n.CULL_FACE),V!==N&&(V===fm?n.cullFace(n.BACK):V===Vx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),N=V}function ve(V){V!==O&&(k&&n.lineWidth(V),O=V)}function je(V,Se,j){V?(me(n.POLYGON_OFFSET_FILL),(L!==Se||U!==j)&&(n.polygonOffset(Se,j),L=Se,U=j)):Ie(n.POLYGON_OFFSET_FILL)}function Le(V){V?me(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function I(V){V===void 0&&(V=n.TEXTURE0+B-1),ie!==V&&(n.activeTexture(V),ie=V)}function S(V,Se,j){j===void 0&&(ie===null?j=n.TEXTURE0+B-1:j=ie);let se=te[j];se===void 0&&(se={type:void 0,texture:void 0},te[j]=se),(se.type!==V||se.texture!==Se)&&(ie!==j&&(n.activeTexture(j),ie=j),n.bindTexture(V,Se||we[V]),se.type=V,se.texture=Se)}function Y(){let V=te[ie];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Oe(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(V){Qe.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),Qe.copy(V))}function He(V){K.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function _t(V,Se){let j=c.get(Se);j===void 0&&(j=new WeakMap,c.set(Se,j));let se=j.get(V);se===void 0&&(se=n.getUniformBlockIndex(Se,V.name),j.set(V,se))}function ut(V,Se){let se=c.get(Se).get(V);l.get(Se)!==se&&(n.uniformBlockBinding(Se,se,V.__bindingPointIndex),l.set(Se,se))}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,te={},h={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,y=null,P=null,b=null,A=new Ae(0,0,0),C=0,T=!1,w=null,N=null,O=null,L=null,U=null,Qe.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:Ie,bindFramebuffer:Ke,drawBuffers:Ze,useProgram:dt,setBlending:D,setMaterial:Fe,setFlipSided:ce,setCullFace:Ne,setLineWidth:ve,setPolygonOffset:je,setScissorTest:Le,activeTexture:I,bindTexture:S,unbindTexture:Y,compressedTexImage2D:Q,compressedTexImage3D:oe,texImage2D:Oe,texImage3D:nt,updateUBOMapping:_t,uniformBlockBinding:ut,texStorage2D:at,texStorage3D:pe,texSubImage2D:ee,texSubImage3D:Be,compressedTexSubImage2D:Te,compressedTexSubImage3D:De,scissor:ot,viewport:He,reset:Rt}}function cg(n,e,t,i){let s=Lw(i);switch(t){case Fg:return n*e;case Vg:return n*e;case zg:return n*e*2;case Jd:return n*e/s.components*s.byteLength;case Qd:return n*e/s.components*s.byteLength;case Gg:return n*e*2/s.components*s.byteLength;case ef:return n*e*2/s.components*s.byteLength;case Bg:return n*e*3/s.components*s.byteLength;case ti:return n*e*4/s.components*s.byteLength;case tf:return n*e*4/s.components*s.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bh:case zh:return Math.max(n,16)*Math.max(e,8)/4;case Fh:case Vh:return Math.max(n,8)*Math.max(e,8)/2;case Gh:case Wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ed:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case td:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oc:case od:case ad:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wg:case ld:return Math.ceil(n/4)*Math.ceil(e/4)*8;case cd:case ud:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lw(n){switch(n){case ss:case Og:return{byteLength:1,components:1};case wa:case Hg:case Fa:return{byteLength:2,components:1};case jd:case Kd:return{byteLength:2,components:4};case fr:case Zd:case gi:return{byteLength:4,components:1};case kg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Nw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):ba("canvas")}function _(I,S,Y){let Q=1,oe=Le(I);if((oe.width>Y||oe.height>Y)&&(Q=Y/Math.max(oe.width,oe.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ee=Math.floor(Q*oe.width),Be=Math.floor(Q*oe.height);h===void 0&&(h=g(ee,Be));let Te=S?g(ee,Be):h;return Te.width=ee,Te.height=Be,Te.getContext("2d").drawImage(I,0,0,ee,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+Be+")."),Te}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,S,Y,Q,oe=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=S;if(S===n.RED&&(Y===n.FLOAT&&(ee=n.R32F),Y===n.HALF_FLOAT&&(ee=n.R16F),Y===n.UNSIGNED_BYTE&&(ee=n.R8)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.R8UI),Y===n.UNSIGNED_SHORT&&(ee=n.R16UI),Y===n.UNSIGNED_INT&&(ee=n.R32UI),Y===n.BYTE&&(ee=n.R8I),Y===n.SHORT&&(ee=n.R16I),Y===n.INT&&(ee=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(ee=n.RG32F),Y===n.HALF_FLOAT&&(ee=n.RG16F),Y===n.UNSIGNED_BYTE&&(ee=n.RG8)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ee=n.RG16UI),Y===n.UNSIGNED_INT&&(ee=n.RG32UI),Y===n.BYTE&&(ee=n.RG8I),Y===n.SHORT&&(ee=n.RG16I),Y===n.INT&&(ee=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),Y===n.UNSIGNED_INT&&(ee=n.RGB32UI),Y===n.BYTE&&(ee=n.RGB8I),Y===n.SHORT&&(ee=n.RGB16I),Y===n.INT&&(ee=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ee=n.RGBA32UI),Y===n.BYTE&&(ee=n.RGBA8I),Y===n.SHORT&&(ee=n.RGBA16I),Y===n.INT&&(ee=n.RGBA32I)),S===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),S===n.RGBA){let Be=oe?zc:xt.getTransfer(Q);Y===n.FLOAT&&(ee=n.RGBA32F),Y===n.HALF_FLOAT&&(ee=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ee=Be===It?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(I,S){let Y;return I?S===null||S===fr||S===ho?Y=n.DEPTH24_STENCIL8:S===gi?Y=n.DEPTH32F_STENCIL8:S===wa&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fr||S===ho?Y=n.DEPTH_COMPONENT24:S===gi?Y=n.DEPTH_COMPONENT32F:S===wa&&(Y=n.DEPTH_COMPONENT16),Y}function P(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==Cn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function b(I){let S=I.target;S.removeEventListener("dispose",b),C(S),S.isVideoTexture&&u.delete(S)}function A(I){let S=I.target;S.removeEventListener("dispose",A),w(S)}function C(I){let S=i.get(I);if(S.__webglInit===void 0)return;let Y=I.source,Q=d.get(Y);if(Q){let oe=Q[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(I),Object.keys(Q).length===0&&d.delete(Y)}i.remove(I)}function T(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let Y=I.source,Q=d.get(Y);delete Q[S.__cacheKey],o.memory.textures--}function w(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let oe=0;oe<S.__webglFramebuffer[Q].length;oe++)n.deleteFramebuffer(S.__webglFramebuffer[Q][oe]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Y=I.textures;for(let Q=0,oe=Y.length;Q<oe;Q++){let ee=i.get(Y[Q]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(Y[Q])}i.remove(I)}let N=0;function O(){N=0}function L(){let I=N;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function U(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function B(I,S){let Y=i.get(I);if(I.isVideoTexture&&ve(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Y,I,S);return}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function k(I,S){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){K(Y,I,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function $(I,S){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){K(Y,I,S);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function W(I,S){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){ae(Y,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}let ie={[is]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Ea]:n.MIRRORED_REPEAT},te={[gn]:n.NEAREST,[qd]:n.NEAREST_MIPMAP_NEAREST,[Qr]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[ma]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},fe={[Ey]:n.NEVER,[Ay]:n.ALWAYS,[wy]:n.LESS,[Yg]:n.LEQUAL,[by]:n.EQUAL,[Ry]:n.GEQUAL,[Ty]:n.GREATER,[Sy]:n.NOTEQUAL};function Pe(I,S){if(S.type===gi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Cn||S.magFilter===ma||S.magFilter===Qr||S.magFilter===Ii||S.minFilter===Cn||S.minFilter===ma||S.minFilter===Qr||S.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ie[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ie[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ie[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,te[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,te[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,fe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===gn||S.minFilter!==Qr&&S.minFilter!==Ii||S.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Qe(I,S){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",b));let Q=S.source,oe=d.get(Q);oe===void 0&&(oe={},d.set(Q,oe));let ee=U(S);if(ee!==I.__cacheKey){oe[ee]===void 0&&(oe[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),oe[ee].usedTimes++;let Be=oe[I.__cacheKey];Be!==void 0&&(oe[I.__cacheKey].usedTimes--,Be.usedTimes===0&&T(S)),I.__cacheKey=ee,I.__webglTexture=oe[ee].texture}return Y}function K(I,S,Y){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);let oe=Qe(I,S),ee=S.source;t.bindTexture(Q,I.__webglTexture,n.TEXTURE0+Y);let Be=i.get(ee);if(ee.version!==Be.__version||oe===!0){t.activeTexture(n.TEXTURE0+Y);let Te=xt.getPrimaries(xt.workingColorSpace),De=S.colorSpace===Us?null:xt.getPrimaries(S.colorSpace),at=S.colorSpace===Us||Te===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let pe=_(S.image,!1,s.maxTextureSize);pe=je(S,pe);let Oe=r.convert(S.format,S.colorSpace),nt=r.convert(S.type),ot=v(S.internalFormat,Oe,nt,S.colorSpace,S.isVideoTexture);Pe(Q,S);let He,_t=S.mipmaps,ut=S.isVideoTexture!==!0,Rt=Be.__version===void 0||oe===!0,V=ee.dataReady,Se=P(S,pe);if(S.isDepthTexture)ot=y(S.format===fo,S.type),Rt&&(ut?t.texStorage2D(n.TEXTURE_2D,1,ot,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,ot,pe.width,pe.height,0,Oe,nt,null));else if(S.isDataTexture)if(_t.length>0){ut&&Rt&&t.texStorage2D(n.TEXTURE_2D,Se,ot,_t[0].width,_t[0].height);for(let j=0,se=_t.length;j<se;j++)He=_t[j],ut?V&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,He.width,He.height,Oe,nt,He.data):t.texImage2D(n.TEXTURE_2D,j,ot,He.width,He.height,0,Oe,nt,He.data);S.generateMipmaps=!1}else ut?(Rt&&t.texStorage2D(n.TEXTURE_2D,Se,ot,pe.width,pe.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Oe,nt,pe.data)):t.texImage2D(n.TEXTURE_2D,0,ot,pe.width,pe.height,0,Oe,nt,pe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ut&&Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ot,_t[0].width,_t[0].height,pe.depth);for(let j=0,se=_t.length;j<se;j++)if(He=_t[j],S.format!==ti)if(Oe!==null)if(ut){if(V)if(S.layerUpdates.size>0){let Re=cg(He.width,He.height,S.format,S.type);for(let be of S.layerUpdates){let lt=He.data.subarray(be*Re/He.data.BYTES_PER_ELEMENT,(be+1)*Re/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,be,He.width,He.height,1,Oe,lt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,He.width,He.height,pe.depth,Oe,He.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,ot,He.width,He.height,pe.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,He.width,He.height,pe.depth,Oe,nt,He.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,ot,He.width,He.height,pe.depth,0,Oe,nt,He.data)}else{ut&&Rt&&t.texStorage2D(n.TEXTURE_2D,Se,ot,_t[0].width,_t[0].height);for(let j=0,se=_t.length;j<se;j++)He=_t[j],S.format!==ti?Oe!==null?ut?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,He.width,He.height,Oe,He.data):t.compressedTexImage2D(n.TEXTURE_2D,j,ot,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?V&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,He.width,He.height,Oe,nt,He.data):t.texImage2D(n.TEXTURE_2D,j,ot,He.width,He.height,0,Oe,nt,He.data)}else if(S.isDataArrayTexture)if(ut){if(Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,ot,pe.width,pe.height,pe.depth),V)if(S.layerUpdates.size>0){let j=cg(pe.width,pe.height,S.format,S.type);for(let se of S.layerUpdates){let Re=pe.data.subarray(se*j/pe.data.BYTES_PER_ELEMENT,(se+1)*j/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,pe.width,pe.height,1,Oe,nt,Re)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Oe,nt,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ot,pe.width,pe.height,pe.depth,0,Oe,nt,pe.data);else if(S.isData3DTexture)ut?(Rt&&t.texStorage3D(n.TEXTURE_3D,Se,ot,pe.width,pe.height,pe.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Oe,nt,pe.data)):t.texImage3D(n.TEXTURE_3D,0,ot,pe.width,pe.height,pe.depth,0,Oe,nt,pe.data);else if(S.isFramebufferTexture){if(Rt)if(ut)t.texStorage2D(n.TEXTURE_2D,Se,ot,pe.width,pe.height);else{let j=pe.width,se=pe.height;for(let Re=0;Re<Se;Re++)t.texImage2D(n.TEXTURE_2D,Re,ot,j,se,0,Oe,nt,null),j>>=1,se>>=1}}else if(_t.length>0){if(ut&&Rt){let j=Le(_t[0]);t.texStorage2D(n.TEXTURE_2D,Se,ot,j.width,j.height)}for(let j=0,se=_t.length;j<se;j++)He=_t[j],ut?V&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Oe,nt,He):t.texImage2D(n.TEXTURE_2D,j,ot,Oe,nt,He);S.generateMipmaps=!1}else if(ut){if(Rt){let j=Le(pe);t.texStorage2D(n.TEXTURE_2D,Se,ot,j.width,j.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe,nt,pe)}else t.texImage2D(n.TEXTURE_2D,0,ot,Oe,nt,pe);p(S)&&m(Q),Be.__version=ee.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ae(I,S,Y){if(S.image.length!==6)return;let Q=Qe(I,S),oe=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let ee=i.get(oe);if(oe.version!==ee.__version||Q===!0){t.activeTexture(n.TEXTURE0+Y);let Be=xt.getPrimaries(xt.workingColorSpace),Te=S.colorSpace===Us?null:xt.getPrimaries(S.colorSpace),De=S.colorSpace===Us||Be===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,pe=S.image[0]&&S.image[0].isDataTexture,Oe=[];for(let se=0;se<6;se++)!at&&!pe?Oe[se]=_(S.image[se],!0,s.maxCubemapSize):Oe[se]=pe?S.image[se].image:S.image[se],Oe[se]=je(S,Oe[se]);let nt=Oe[0],ot=r.convert(S.format,S.colorSpace),He=r.convert(S.type),_t=v(S.internalFormat,ot,He,S.colorSpace),ut=S.isVideoTexture!==!0,Rt=ee.__version===void 0||Q===!0,V=oe.dataReady,Se=P(S,nt);Pe(n.TEXTURE_CUBE_MAP,S);let j;if(at){ut&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,_t,nt.width,nt.height);for(let se=0;se<6;se++){j=Oe[se].mipmaps;for(let Re=0;Re<j.length;Re++){let be=j[Re];S.format!==ti?ot!==null?ut?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,0,0,be.width,be.height,ot,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,_t,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,0,0,be.width,be.height,ot,He,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,_t,be.width,be.height,0,ot,He,be.data)}}}else{if(j=S.mipmaps,ut&&Rt){j.length>0&&Se++;let se=Le(Oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,_t,se.width,se.height)}for(let se=0;se<6;se++)if(pe){ut?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Oe[se].width,Oe[se].height,ot,He,Oe[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,_t,Oe[se].width,Oe[se].height,0,ot,He,Oe[se].data);for(let Re=0;Re<j.length;Re++){let lt=j[Re].image[se].image;ut?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,0,0,lt.width,lt.height,ot,He,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,_t,lt.width,lt.height,0,ot,He,lt.data)}}else{ut?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ot,He,Oe[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,_t,ot,He,Oe[se]);for(let Re=0;Re<j.length;Re++){let be=j[Re];ut?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,0,0,ot,He,be.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,_t,ot,He,be.image[se])}}}p(S)&&m(n.TEXTURE_CUBE_MAP),ee.__version=oe.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function we(I,S,Y,Q,oe,ee){let Be=r.convert(Y.format,Y.colorSpace),Te=r.convert(Y.type),De=v(Y.internalFormat,Be,Te,Y.colorSpace),at=i.get(S),pe=i.get(Y);if(pe.__renderTarget=S,!at.__hasExternalTextures){let Oe=Math.max(1,S.width>>ee),nt=Math.max(1,S.height>>ee);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,ee,De,Oe,nt,S.depth,0,Be,Te,null):t.texImage2D(oe,ee,De,Oe,nt,0,Be,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ne(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,oe,pe.__webglTexture,0,ce(S)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,oe,pe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(I,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let Q=S.depthTexture,oe=Q&&Q.isDepthTexture?Q.type:null,ee=y(S.stencilBuffer,oe),Be=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=ce(S);Ne(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,ee,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ee,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,I)}else{let Q=S.textures;for(let oe=0;oe<Q.length;oe++){let ee=Q[oe],Be=r.convert(ee.format,ee.colorSpace),Te=r.convert(ee.type),De=v(ee.internalFormat,Be,Te,ee.colorSpace),at=ce(S);Y&&Ne(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,De,S.width,S.height):Ne(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,De,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,De,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let oe=Q.__webglTexture,ee=ce(S);if(S.depthTexture.format===ro)Ne(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(S.depthTexture.format===fo)Ne(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ke(I){let S=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",oe)};Q.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=Q}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ie(S.__webglFramebuffer,I)}else if(Y){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=n.createRenderbuffer(),me(S.__webglDepthbuffer[Q],I,!1);else{let oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),me(S.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(I,S,Y){let Q=i.get(I);S!==void 0&&we(Q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Ke(I)}function dt(I){let S=I.texture,Y=i.get(I),Q=i.get(S);I.addEventListener("dispose",A);let oe=I.textures,ee=I.isWebGLCubeRenderTarget===!0,Be=oe.length>1;if(Be||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,o.memory.textures++),ee){Y.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[Te]=[];for(let De=0;De<S.mipmaps.length;De++)Y.__webglFramebuffer[Te][De]=n.createFramebuffer()}else Y.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Te=0;Te<S.mipmaps.length;Te++)Y.__webglFramebuffer[Te]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Be)for(let Te=0,De=oe.length;Te<De;Te++){let at=i.get(oe[Te]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ne(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Te=0;Te<oe.length;Te++){let De=oe[Te];Y.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Te]);let at=r.convert(De.format,De.colorSpace),pe=r.convert(De.type),Oe=v(De.internalFormat,at,pe,De.colorSpace,I.isXRRenderTarget===!0),nt=ce(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Oe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),me(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,S);for(let Te=0;Te<6;Te++)if(S.mipmaps&&S.mipmaps.length>0)for(let De=0;De<S.mipmaps.length;De++)we(Y.__webglFramebuffer[Te][De],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,De);else we(Y.__webglFramebuffer[Te],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);p(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Te=0,De=oe.length;Te<De;Te++){let at=oe[Te],pe=i.get(at);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),Pe(n.TEXTURE_2D,at),we(Y.__webglFramebuffer,I,at,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,0),p(at)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,Q.__webglTexture),Pe(Te,S),S.mipmaps&&S.mipmaps.length>0)for(let De=0;De<S.mipmaps.length;De++)we(Y.__webglFramebuffer[De],I,S,n.COLOR_ATTACHMENT0,Te,De);else we(Y.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,Te,0);p(S)&&m(Te),t.unbindTexture()}I.depthBuffer&&Ke(I)}function J(I){let S=I.textures;for(let Y=0,Q=S.length;Y<Q;Y++){let oe=S[Y];if(p(oe)){let ee=M(I),Be=i.get(oe).__webglTexture;t.bindTexture(ee,Be),m(ee),t.unbindTexture()}}}let he=[],D=[];function Fe(I){if(I.samples>0){if(Ne(I)===!1){let S=I.textures,Y=I.width,Q=I.height,oe=n.COLOR_BUFFER_BIT,ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(I),Te=S.length>1;if(Te)for(let De=0;De<S.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let De=0;De<S.length;De++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[De]);let at=i.get(S[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,Y,Q,0,0,Y,Q,oe,n.NEAREST),l===!0&&(he.length=0,D.length=0,he.push(n.COLOR_ATTACHMENT0+De),I.depthBuffer&&I.resolveDepthBuffer===!1&&(he.push(ee),D.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let De=0;De<S.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Be.__webglColorRenderbuffer[De]);let at=i.get(S[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function Ne(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ve(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function je(I,S){let Y=I.colorSpace,Q=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==yn&&Y!==Us&&(xt.getTransfer(Y)===It?(Q!==ti||oe!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function Le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=O,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=Ze,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ne}function Uw(n,e){function t(i,s=Us){let r,o=xt.getTransfer(s);if(i===ss)return n.UNSIGNED_BYTE;if(i===jd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Og)return n.BYTE;if(i===Hg)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===Zd)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Fa)return n.HALF_FLOAT;if(i===Fg)return n.ALPHA;if(i===Bg)return n.RGB;if(i===ti)return n.RGBA;if(i===Vg)return n.LUMINANCE;if(i===zg)return n.LUMINANCE_ALPHA;if(i===ro)return n.DEPTH_COMPONENT;if(i===fo)return n.DEPTH_STENCIL;if(i===Jd)return n.RED;if(i===Qd)return n.RED_INTEGER;if(i===Gg)return n.RG;if(i===ef)return n.RG_INTEGER;if(i===tf)return n.RGBA_INTEGER;if(i===nc||i===ic||i===sc||i===rc)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===Bh||i===Vh||i===zh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gh||i===Wh||i===Xh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gh||i===Wh)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yh||i===$h||i===qh||i===Zh||i===jh||i===Kh||i===Jh||i===Qh||i===ed||i===td||i===nd||i===id||i===sd||i===rd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$h)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ed)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===td)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nd)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===id)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sd)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rd)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===od||i===ad)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===oc)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===od)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ad)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wg||i===ld||i===cd||i===ud)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ld)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ud)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Td=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xe=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dw={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dw)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ow=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new ln,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pn({vertexShader:Ow,fragmentShader:Hw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Ft(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends rs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,_=new Sd,p=t.getContextAttributes(),m=null,M=null,v=[],y=[],P=new ue,b=null,A=new Qt;A.viewport=new wt;let C=new Qt;C.viewport=new wt;let T=[A,C],w=new Td,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=v[K];return ae===void 0&&(ae=new xa,v[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=v[K];return ae===void 0&&(ae=new xa,v[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=v[K];return ae===void 0&&(ae=new xa,v[K]=ae),ae.getHandSpace()};function L(K){let ae=y.indexOf(K.inputSource);if(ae===-1)return;let we=v[ae];we!==void 0&&(we.update(K.inputSource,K.frame,c||o),we.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",B);for(let K=0;K<v.length;K++){let ae=y[K];ae!==null&&(y[K]=null,v[K].disconnect(ae))}N=null,O=null,_.reset(),e.setRenderTarget(m),f=null,d=null,h=null,s=null,M=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let ae={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new os(f.framebufferWidth,f.framebufferHeight,{format:ti,type:ss,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ae=null,we=null,me=null;p.depth&&(me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=p.stencil?fo:ro,we=p.stencil?ho:fr);let Ie={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new os(d.textureWidth,d.textureHeight,{format:ti,type:ss,depthTexture:new gc(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(K){for(let ae=0;ae<K.removed.length;ae++){let we=K.removed[ae],me=y.indexOf(we);me>=0&&(y[me]=null,v[me].disconnect(we))}for(let ae=0;ae<K.added.length;ae++){let we=K.added[ae],me=y.indexOf(we);if(me===-1){for(let Ke=0;Ke<v.length;Ke++)if(Ke>=y.length){y.push(we),me=Ke;break}else if(y[Ke]===null){y[Ke]=we,me=Ke;break}if(me===-1)break}let Ie=v[me];Ie&&Ie.connect(we)}}let k=new E,$=new E;function W(K,ae,we){k.setFromMatrixPosition(ae.matrixWorld),$.setFromMatrixPosition(we.matrixWorld);let me=k.distanceTo($),Ie=ae.projectionMatrix.elements,Ke=we.projectionMatrix.elements,Ze=Ie[14]/(Ie[10]-1),dt=Ie[14]/(Ie[10]+1),J=(Ie[9]+1)/Ie[5],he=(Ie[9]-1)/Ie[5],D=(Ie[8]-1)/Ie[0],Fe=(Ke[8]+1)/Ke[0],ce=Ze*D,Ne=Ze*Fe,ve=me/(-D+Fe),je=ve*-D;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(je),K.translateZ(ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ie[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Le=Ze+ve,I=dt+ve,S=ce-je,Y=Ne+(me-je),Q=J*dt/I*Le,oe=he*dt/I*Le;K.projectionMatrix.makePerspective(S,Y,Q,oe,Le,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ie(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,we=K.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(we=_.depthFar)),w.near=C.near=A.near=ae,w.far=C.far=A.far=we,(N!==w.near||O!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,O=w.far),A.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,w.layers.mask=A.layers.mask|C.layers.mask;let me=K.parent,Ie=w.cameras;ie(w,me);for(let Ke=0;Ke<Ie.length;Ke++)ie(Ie[Ke],me);Ie.length===2?W(w,A,C):w.projectionMatrix.copy(A.projectionMatrix),te(K,w,me)};function te(K,ae,we){we===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=go*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let fe=null;function Pe(K,ae){if(u=ae.getViewerPose(c||o),g=ae,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let me=!1;we.length!==w.cameras.length&&(w.cameras.length=0,me=!0);for(let Ke=0;Ke<we.length;Ke++){let Ze=we[Ke],dt=null;if(f!==null)dt=f.getViewport(Ze);else{let he=h.getViewSubImage(d,Ze);dt=he.viewport,Ke===0&&(e.setRenderTargetTextures(M,he.colorTexture,d.ignoreDepthValues?void 0:he.depthStencilTexture),e.setRenderTarget(M))}let J=T[Ke];J===void 0&&(J=new Qt,J.layers.enable(Ke),J.viewport=new wt,T[Ke]=J),J.matrix.fromArray(Ze.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ze.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(dt.x,dt.y,dt.width,dt.height),Ke===0&&(w.matrix.copy(J.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),me===!0&&w.cameras.push(J)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Ke=h.getDepthInformation(we[0]);Ke&&Ke.isValid&&Ke.texture&&_.init(e,Ke,s.renderState)}}for(let we=0;we<v.length;we++){let me=y[we],Ie=v[we];me!==null&&Ie!==void 0&&Ie.update(me,ae,c||o)}fe&&fe(K,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Qe=new Kg;Qe.setAnimationLoop(Pe),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}},ar=new Xt,kw=new ke;function Fw(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,jg(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),v=M.envMap,y=M.envMapRotation;v&&(p.envMap.value=v,ar.copy(y),ar.x*=-1,ar.y*=-1,ar.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),p.envMapRotation.value.setFromMatrix4(kw.makeRotationFromEuler(ar)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let y=v.program;i.uniformBlockBinding(M,y)}function c(M,v){let y=s[M.id];y===void 0&&(g(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",p));let P=v.program;i.updateUBOMapping(M,P);let b=e.render.frame;r[M.id]!==b&&(d(M),r[M.id]=b)}function u(M){let v=h();M.__bindingPointIndex=v;let y=n.createBuffer(),P=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],y=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,A=y.length;b<A;b++){let C=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,w=C.length;T<w;T++){let N=C[T];if(f(N,b,T,P)===!0){let O=N.__offset,L=Array.isArray(N.value)?N.value:[N.value],U=0;for(let B=0;B<L.length;B++){let k=L[B],$=_(k);typeof k=="number"||typeof k=="boolean"?(N.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,O+U,N.__data)):k.isMatrix3?(N.__data[0]=k.elements[0],N.__data[1]=k.elements[1],N.__data[2]=k.elements[2],N.__data[3]=0,N.__data[4]=k.elements[3],N.__data[5]=k.elements[4],N.__data[6]=k.elements[5],N.__data[7]=0,N.__data[8]=k.elements[6],N.__data[9]=k.elements[7],N.__data[10]=k.elements[8],N.__data[11]=0):(k.toArray(N.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,y,P){let b=M.value,A=v+"_"+y;if(P[A]===void 0)return typeof b=="number"||typeof b=="boolean"?P[A]=b:P[A]=b.clone(),!0;{let C=P[A];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return P[A]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(M){let v=M.uniforms,y=0,P=16;for(let A=0,C=v.length;A<C;A++){let T=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,N=T.length;w<N;w++){let O=T[w],L=Array.isArray(O.value)?O.value:[O.value];for(let U=0,B=L.length;U<B;U++){let k=L[U],$=_(k),W=y%P,ie=W%$.boundary,te=W+ie;y+=ie,te!==0&&P-te<$.storage&&(y+=P-te),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=$.storage}}}let b=y%P;return b>0&&(y+=P-b),M.__size=y,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var _c=class{constructor(e={}){let{canvas:t=Xy(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this.toneMapping=Hs,this.toneMappingExposure=1;let y=this,P=!1,b=0,A=0,C=null,T=-1,w=null,N=new wt,O=new wt,L=null,U=new Ae(0),B=0,k=t.width,$=t.height,W=1,ie=null,te=null,fe=new wt(0,0,k,$),Pe=new wt(0,0,k,$),Qe=!1,K=new Ta,ae=!1,we=!1,me=new ke,Ie=new ke,Ke=new E,Ze=new wt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function he(){return C===null?W:1}let D=i;function Fe(R,z){return t.getContext(R,z)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),D===null){let z="webgl2";if(D=Fe(z,R),D===null)throw Fe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ce,Ne,ve,je,Le,I,S,Y,Q,oe,ee,Be,Te,De,at,pe,Oe,nt,ot,He,_t,ut,Rt,V;function Se(){ce=new n1(D),ce.init(),ut=new Uw(D,ce),Ne=new jE(D,ce,e,ut),ve=new Iw(D,ce),Ne.reverseDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),je=new r1(D),Le=new xw,I=new Nw(D,ce,ve,Le,Ne,ut,je),S=new JE(y),Y=new t1(y),Q=new dv(D),Rt=new qE(D,Q),oe=new i1(D,Q,je,Rt),ee=new a1(D,oe,Q,je),ot=new o1(D,Ne,I),pe=new KE(Le),Be=new _w(y,S,Y,ce,Ne,Rt,pe),Te=new Fw(y,Le),De=new vw,at=new Sw(ce),nt=new $E(y,S,Y,ve,ee,f,l),Oe=new Cw(y,ee,Ne),V=new Bw(D,je,Ne,ve),He=new ZE(D,ce,je),_t=new s1(D,ce,je),je.programs=Be.programs,y.capabilities=Ne,y.extensions=ce,y.properties=Le,y.renderLists=De,y.shadowMap=Oe,y.state=ve,y.info=je}Se();let j=new Rd(y,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(k,$,!1))},this.getSize=function(R){return R.set(k,$)},this.setSize=function(R,z,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,$=z,t.width=Math.floor(R*W),t.height=Math.floor(z*W),q===!0&&(t.style.width=R+"px",t.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(k*W,$*W).floor()},this.setDrawingBufferSize=function(R,z,q){k=R,$=z,W=q,t.width=Math.floor(R*q),t.height=Math.floor(z*q),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(N)},this.getViewport=function(R){return R.copy(fe)},this.setViewport=function(R,z,q,Z){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,z,q,Z),ve.viewport(N.copy(fe).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Pe)},this.setScissor=function(R,z,q,Z){R.isVector4?Pe.set(R.x,R.y,R.z,R.w):Pe.set(R,z,q,Z),ve.scissor(O.copy(Pe).multiplyScalar(W).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(R){ve.setScissorTest(Qe=R)},this.setOpaqueSort=function(R){ie=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(R=!0,z=!0,q=!0){let Z=0;if(R){let G=!1;if(C!==null){let _e=C.texture.format;G=_e===tf||_e===ef||_e===Qd}if(G){let _e=C.texture.type,Ue=_e===ss||_e===fr||_e===wa||_e===ho||_e===jd||_e===Kd,Ge=nt.getClearColor(),We=nt.getClearAlpha(),ct=Ge.r,ht=Ge.g,Xe=Ge.b;Ue?(g[0]=ct,g[1]=ht,g[2]=Xe,g[3]=We,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=ct,_[1]=ht,_[2]=Xe,_[3]=We,D.clearBufferiv(D.COLOR,0,_))}else Z|=D.COLOR_BUFFER_BIT}z&&(Z|=D.DEPTH_BUFFER_BIT),q&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),De.dispose(),at.dispose(),Le.dispose(),S.dispose(),Y.dispose(),ee.dispose(),Rt.dispose(),V.dispose(),Be.dispose(),j.dispose(),j.removeEventListener("sessionstart",ea),j.removeEventListener("sessionend",Ml),Wi.stop()};function se(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let R=je.autoReset,z=Oe.enabled,q=Oe.autoUpdate,Z=Oe.needsUpdate,G=Oe.type;Se(),je.autoReset=R,Oe.enabled=z,Oe.autoUpdate=q,Oe.needsUpdate=Z,Oe.type=G}function be(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){let z=R.target;z.removeEventListener("dispose",lt),Bt(z)}function Bt(R){qt(R),Le.remove(R)}function qt(R){let z=Le.get(R).programs;z!==void 0&&(z.forEach(function(q){Be.releaseProgram(q)}),R.isShaderMaterial&&Be.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,q,Z,G,_e){z===null&&(z=dt);let Ue=G.isMesh&&G.matrixWorld.determinant()<0,Ge=Xu(R,z,q,Z,G);ve.setMaterial(Z,Ue);let We=q.index,ct=1;if(Z.wireframe===!0){if(We=oe.getWireframeAttribute(q),We===void 0)return;ct=2}let ht=q.drawRange,Xe=q.attributes.position,vt=ht.start*ct,Dt=(ht.start+ht.count)*ct;_e!==null&&(vt=Math.max(vt,_e.start*ct),Dt=Math.min(Dt,(_e.start+_e.count)*ct)),We!==null?(vt=Math.max(vt,0),Dt=Math.min(Dt,We.count)):Xe!=null&&(vt=Math.max(vt,0),Dt=Math.min(Dt,Xe.count));let Ht=Dt-vt;if(Ht<0||Ht===1/0)return;Rt.setup(G,Z,Ge,q,We);let An,bt=He;if(We!==null&&(An=Q.get(We),bt=_t,bt.setIndex(An)),G.isMesh)Z.wireframe===!0?(ve.setLineWidth(Z.wireframeLinewidth*he()),bt.setMode(D.LINES)):bt.setMode(D.TRIANGLES);else if(G.isLine){let Ye=Z.linewidth;Ye===void 0&&(Ye=1),ve.setLineWidth(Ye*he()),G.isLineSegments?bt.setMode(D.LINES):G.isLineLoop?bt.setMode(D.LINE_LOOP):bt.setMode(D.LINE_STRIP)}else G.isPoints?bt.setMode(D.POINTS):G.isSprite&&bt.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)bt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))bt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ye=G._multiDrawStarts,Xi=G._multiDrawCounts,Tt=G._multiDrawCount,hi=We?Q.get(We).bytesPerElement:1,Hr=Le.get(Z).currentProgram.getUniforms();for(let Bn=0;Bn<Tt;Bn++)Hr.setValue(D,"_gl_DrawID",Bn),bt.render(Ye[Bn]/hi,Xi[Bn])}else if(G.isInstancedMesh)bt.renderInstances(vt,Ht,G.count);else if(q.isInstancedBufferGeometry){let Ye=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Xi=Math.min(q.instanceCount,Ye);bt.renderInstances(vt,Ht,Xi)}else bt.render(vt,Ht)};function Et(R,z,q){R.transparent===!0&&R.side===yt&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,Or(R,z,q),R.side=Li,R.needsUpdate=!0,Or(R,z,q),R.side=yt):Or(R,z,q)}this.compile=function(R,z,q=null){q===null&&(q=R),m=at.get(q),m.init(z),v.push(m),q.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),R!==q&&R.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let Z=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let Ue=0;Ue<_e.length;Ue++){let Ge=_e[Ue];Et(Ge,q,G),Z.add(Ge)}else Et(_e,q,G),Z.add(_e)}),v.pop(),m=null,Z},this.compileAsync=function(R,z,q=null){let Z=this.compile(R,z,q);return new Promise(G=>{function _e(){if(Z.forEach(function(Ue){Le.get(Ue).currentProgram.isReady()&&Z.delete(Ue)}),Z.size===0){G(R);return}setTimeout(_e,10)}ce.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Fn=null;function ui(R){Fn&&Fn(R)}function ea(){Wi.stop()}function Ml(){Wi.start()}let Wi=new Kg;Wi.setAnimationLoop(ui),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(R){Fn=R,j.setAnimationLoop(R),R===null?Wi.stop():Wi.start()},j.addEventListener("sessionstart",ea),j.addEventListener("sessionend",Ml),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,z,C),m=at.get(R,v.length),m.init(z),v.push(m),Ie.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K.setFromProjectionMatrix(Ie),we=this.localClippingEnabled,ae=pe.init(this.clippingPlanes,we),p=De.get(R,M.length),p.init(),M.push(p),j.enabled===!0&&j.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&ta(_e,z,-1/0,y.sortObjects)}ta(R,z,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(ie,te),J=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,J&&nt.addToRenderList(p,R),this.info.render.frame++,ae===!0&&pe.beginShadows();let q=m.state.shadowsArray;Oe.render(q,R,z),ae===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=p.opaque,G=p.transmissive;if(m.setupLights(),z.isArrayCamera){let _e=z.cameras;if(G.length>0)for(let Ue=0,Ge=_e.length;Ue<Ge;Ue++){let We=_e[Ue];wl(Z,G,R,We)}J&&nt.render(R);for(let Ue=0,Ge=_e.length;Ue<Ge;Ue++){let We=_e[Ue];El(p,R,We,We.viewport)}}else G.length>0&&wl(Z,G,R,z),J&&nt.render(R),El(p,R,z);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,z),Rt.resetDefaultState(),T=-1,w=null,v.pop(),v.length>0?(m=v[v.length-1],ae===!0&&pe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function ta(R,z,q,Z){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){Z&&Ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ie);let Ue=ee.update(R),Ge=R.material;Ge.visible&&p.push(R,Ue,Ge,q,Ze.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){let Ue=ee.update(R),Ge=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ze.copy(R.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ze.copy(Ue.boundingSphere.center)),Ze.applyMatrix4(R.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ge)){let We=Ue.groups;for(let ct=0,ht=We.length;ct<ht;ct++){let Xe=We[ct],vt=Ge[Xe.materialIndex];vt&&vt.visible&&p.push(R,Ue,vt,q,Ze.z,Xe)}}else Ge.visible&&p.push(R,Ue,Ge,q,Ze.z,null)}}let _e=R.children;for(let Ue=0,Ge=_e.length;Ue<Ge;Ue++)ta(_e[Ue],z,q,Z)}function El(R,z,q,Z){let G=R.opaque,_e=R.transmissive,Ue=R.transparent;m.setupLightsView(q),ae===!0&&pe.setGlobalState(y.clippingPlanes,q),Z&&ve.viewport(N.copy(Z)),G.length>0&&Ts(G,z,q),_e.length>0&&Ts(_e,z,q),Ue.length>0&&Ts(Ue,z,q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function wl(R,z,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new os(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Fa:ss,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let _e=m.state.transmissionRenderTarget[Z.id],Ue=Z.viewport||N;_e.setSize(Ue.z,Ue.w);let Ge=y.getRenderTarget();y.setRenderTarget(_e),y.getClearColor(U),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),J&&nt.render(q);let We=y.toneMapping;y.toneMapping=Hs;let ct=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),ae===!0&&pe.setGlobalState(y.clippingPlanes,Z),Ts(R,q,Z),I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Xe=0,vt=z.length;Xe<vt;Xe++){let Dt=z[Xe],Ht=Dt.object,An=Dt.geometry,bt=Dt.material,Ye=Dt.group;if(bt.side===yt&&Ht.layers.test(Z.layers)){let Xi=bt.side;bt.side=jt,bt.needsUpdate=!0,na(Ht,q,Z,An,bt,Ye),bt.side=Xi,bt.needsUpdate=!0,ht=!0}}ht===!0&&(I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e))}y.setRenderTarget(Ge),y.setClearColor(U,B),ct!==void 0&&(Z.viewport=ct),y.toneMapping=We}function Ts(R,z,q){let Z=z.isScene===!0?z.overrideMaterial:null;for(let G=0,_e=R.length;G<_e;G++){let Ue=R[G],Ge=Ue.object,We=Ue.geometry,ct=Z===null?Ue.material:Z,ht=Ue.group;Ge.layers.test(q.layers)&&na(Ge,z,q,We,ct,ht)}}function na(R,z,q,Z,G,_e){R.onBeforeRender(y,z,q,Z,G,_e),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,z,q,Z,R,_e),G.transparent===!0&&G.side===yt&&G.forceSinglePass===!1?(G.side=jt,G.needsUpdate=!0,y.renderBufferDirect(q,z,Z,G,R,_e),G.side=Li,G.needsUpdate=!0,y.renderBufferDirect(q,z,Z,G,R,_e),G.side=yt):y.renderBufferDirect(q,z,Z,G,R,_e),R.onAfterRender(y,z,q,Z,G,_e)}function Or(R,z,q){z.isScene!==!0&&(z=dt);let Z=Le.get(R),G=m.state.lights,_e=m.state.shadowsArray,Ue=G.state.version,Ge=Be.getParameters(R,G.state,_e,z,q),We=Be.getProgramCacheKey(Ge),ct=Z.programs;Z.environment=R.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(R.isMeshStandardMaterial?Y:S).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,ct===void 0&&(R.addEventListener("dispose",lt),ct=new Map,Z.programs=ct);let ht=ct.get(We);if(ht!==void 0){if(Z.currentProgram===ht&&Z.lightsStateVersion===Ue)return Wu(R,Ge),ht}else Ge.uniforms=Be.getUniforms(R),R.onBeforeCompile(Ge,y),ht=Be.acquireProgram(Ge,We),ct.set(We,ht),Z.uniforms=Ge.uniforms;let Xe=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=pe.uniform),Wu(R,Ge),Z.needsLights=Yu(R),Z.lightsStateVersion=Ue,Z.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.lightProbe.value=G.state.probe,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.directionalShadowMap.value=G.state.directionalShadowMap,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotShadowMap.value=G.state.spotShadowMap,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMap.value=G.state.pointShadowMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=ht,Z.uniformsList=null,ht}function bl(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=ao.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Wu(R,z){let q=Le.get(R);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Xu(R,z,q,Z,G){z.isScene!==!0&&(z=dt),I.resetTextureUnits();let _e=z.fog,Ue=Z.isMeshStandardMaterial?z.environment:null,Ge=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:yn,We=(Z.isMeshStandardMaterial?Y:S).get(Z.envMap||Ue),ct=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ht=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!q.morphAttributes.position,vt=!!q.morphAttributes.normal,Dt=!!q.morphAttributes.color,Ht=Hs;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let An=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,bt=An!==void 0?An.length:0,Ye=Le.get(Z),Xi=m.state.lights;if(ae===!0&&(we===!0||R!==w)){let Qn=R===w&&Z.id===T;pe.setState(Z,R,Qn)}let Tt=!1;Z.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Xi.state.version||Ye.outputColorSpace!==Ge||G.isBatchedMesh&&Ye.batching===!1||!G.isBatchedMesh&&Ye.batching===!0||G.isBatchedMesh&&Ye.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ye.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ye.instancing===!1||!G.isInstancedMesh&&Ye.instancing===!0||G.isSkinnedMesh&&Ye.skinning===!1||!G.isSkinnedMesh&&Ye.skinning===!0||G.isInstancedMesh&&Ye.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ye.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ye.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ye.instancingMorph===!1&&G.morphTexture!==null||Ye.envMap!==We||Z.fog===!0&&Ye.fog!==_e||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==pe.numPlanes||Ye.numIntersection!==pe.numIntersection)||Ye.vertexAlphas!==ct||Ye.vertexTangents!==ht||Ye.morphTargets!==Xe||Ye.morphNormals!==vt||Ye.morphColors!==Dt||Ye.toneMapping!==Ht||Ye.morphTargetsCount!==bt)&&(Tt=!0):(Tt=!0,Ye.__version=Z.version);let hi=Ye.currentProgram;Tt===!0&&(hi=Or(Z,z,G));let Hr=!1,Bn=!1,ia=!1,kt=hi.getUniforms(),Ci=Ye.uniforms;if(ve.useProgram(hi.program)&&(Hr=!0,Bn=!0,ia=!0),Z.id!==T&&(T=Z.id,Bn=!0),Hr||w!==R){ve.buffers.depth.getReversed()?(me.copy(R.projectionMatrix),$y(me),qy(me),kt.setValue(D,"projectionMatrix",me)):kt.setValue(D,"projectionMatrix",R.projectionMatrix),kt.setValue(D,"viewMatrix",R.matrixWorldInverse);let Ss=kt.map.cameraPosition;Ss!==void 0&&Ss.setValue(D,Ke.setFromMatrixPosition(R.matrixWorld)),Ne.logarithmicDepthBuffer&&kt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&kt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Bn=!0,ia=!0)}if(G.isSkinnedMesh){kt.setOptional(D,G,"bindMatrix"),kt.setOptional(D,G,"bindMatrixInverse");let Qn=G.skeleton;Qn&&(Qn.boneTexture===null&&Qn.computeBoneTexture(),kt.setValue(D,"boneTexture",Qn.boneTexture,I))}G.isBatchedMesh&&(kt.setOptional(D,G,"batchingTexture"),kt.setValue(D,"batchingTexture",G._matricesTexture,I),kt.setOptional(D,G,"batchingIdTexture"),kt.setValue(D,"batchingIdTexture",G._indirectTexture,I),kt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&kt.setValue(D,"batchingColorTexture",G._colorsTexture,I));let sa=q.morphAttributes;if((sa.position!==void 0||sa.normal!==void 0||sa.color!==void 0)&&ot.update(G,q,hi),(Bn||Ye.receiveShadow!==G.receiveShadow)&&(Ye.receiveShadow=G.receiveShadow,kt.setValue(D,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Ci.envMap.value=We,Ci.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(Ci.envMapIntensity.value=z.environmentIntensity),Bn&&(kt.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&Tl(Ci,ia),_e&&Z.fog===!0&&Te.refreshFogUniforms(Ci,_e),Te.refreshMaterialUniforms(Ci,Z,W,$,m.state.transmissionRenderTarget[R.id]),ao.upload(D,bl(Ye),Ci,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ao.upload(D,bl(Ye),Ci,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&kt.setValue(D,"center",G.center),kt.setValue(D,"modelViewMatrix",G.modelViewMatrix),kt.setValue(D,"normalMatrix",G.normalMatrix),kt.setValue(D,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Qn=Z.uniformsGroups;for(let Ss=0,Rs=Qn.length;Ss<Rs;Ss++){let dm=Qn[Ss];V.update(dm,hi),V.bind(dm,hi)}}return hi}function Tl(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Yu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,z,q){Le.get(R.texture).__webglTexture=z,Le.get(R.depthTexture).__webglTexture=q;let Z=Le.get(R);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){let q=Le.get(R);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,q=0){C=R,b=z,A=q;let Z=!0,G=null,_e=!1,Ue=!1;if(R){let We=Le.get(R);if(We.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(We.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(We.__hasExternalTextures)I.rebindTextures(R,Le.get(R.texture).__webglTexture,Le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(We.__boundDepthTexture!==Xe){if(Xe!==null&&Le.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let ct=R.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Ue=!0);let ht=Le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ht[z])?G=ht[z][q]:G=ht[z],_e=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?G=Le.get(R).__webglMultisampledFramebuffer:Array.isArray(ht)?G=ht[q]:G=ht,N.copy(R.viewport),O.copy(R.scissor),L=R.scissorTest}else N.copy(fe).multiplyScalar(W).floor(),O.copy(Pe).multiplyScalar(W).floor(),L=Qe;if(ve.bindFramebuffer(D.FRAMEBUFFER,G)&&Z&&ve.drawBuffers(R,G),ve.viewport(N),ve.scissor(O),ve.setScissorTest(L),_e){let We=Le.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,We.__webglTexture,q)}else if(Ue){let We=Le.get(R.texture),ct=z||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,We.__webglTexture,q||0,ct)}T=-1},this.readRenderTargetPixels=function(R,z,q,Z,G,_e,Ue){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ge=Ge[Ue]),Ge){ve.bindFramebuffer(D.FRAMEBUFFER,Ge);try{let We=R.texture,ct=We.format,ht=We.type;if(!Ne.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Z&&q>=0&&q<=R.height-G&&D.readPixels(z,q,Z,G,ut.convert(ct),ut.convert(ht),_e)}finally{let We=C!==null?Le.get(C).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,z,q,Z,G,_e,Ue){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ge=Ge[Ue]),Ge){let We=R.texture,ct=We.format,ht=We.type;if(!Ne.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-Z&&q>=0&&q<=R.height-G){ve.bindFramebuffer(D.FRAMEBUFFER,Ge);let Xe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Xe),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(z,q,Z,G,ut.convert(ct),ut.convert(ht),0);let vt=C!==null?Le.get(C).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,vt);let Dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Yy(D,Dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Xe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.deleteBuffer(Xe),D.deleteSync(Dt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,q=0){R.isTexture!==!0&&(fa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);let Z=Math.pow(2,-q),G=Math.floor(R.image.width*Z),_e=Math.floor(R.image.height*Z),Ue=z!==null?z.x:0,Ge=z!==null?z.y:0;I.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Ue,Ge,G,_e),ve.unbindTexture()},this.copyTextureToTexture=function(R,z,q=null,Z=null,G=0){R.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1],z=arguments[2],G=arguments[3]||0,q=null);let _e,Ue,Ge,We,ct,ht,Xe,vt,Dt,Ht=R.isCompressedTexture?R.mipmaps[G]:R.image;q!==null?(_e=q.max.x-q.min.x,Ue=q.max.y-q.min.y,Ge=q.isBox3?q.max.z-q.min.z:1,We=q.min.x,ct=q.min.y,ht=q.isBox3?q.min.z:0):(_e=Ht.width,Ue=Ht.height,Ge=Ht.depth||1,We=0,ct=0,ht=0),Z!==null?(Xe=Z.x,vt=Z.y,Dt=Z.z):(Xe=0,vt=0,Dt=0);let An=ut.convert(z.format),bt=ut.convert(z.type),Ye;z.isData3DTexture?(I.setTexture3D(z,0),Ye=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(I.setTexture2DArray(z,0),Ye=D.TEXTURE_2D_ARRAY):(I.setTexture2D(z,0),Ye=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let Xi=D.getParameter(D.UNPACK_ROW_LENGTH),Tt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),hi=D.getParameter(D.UNPACK_SKIP_PIXELS),Hr=D.getParameter(D.UNPACK_SKIP_ROWS),Bn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ht.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ht.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,We),D.pixelStorei(D.UNPACK_SKIP_ROWS,ct),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ht);let ia=R.isDataArrayTexture||R.isData3DTexture,kt=z.isDataArrayTexture||z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Ci=Le.get(R),sa=Le.get(z),Qn=Le.get(Ci.__renderTarget),Ss=Le.get(sa.__renderTarget);ve.bindFramebuffer(D.READ_FRAMEBUFFER,Qn.__webglFramebuffer),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ss.__webglFramebuffer);for(let Rs=0;Rs<Ge;Rs++)ia&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(R).__webglTexture,G,ht+Rs),R.isDepthTexture?(kt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(z).__webglTexture,G,Dt+Rs),D.blitFramebuffer(We,ct,_e,Ue,Xe,vt,_e,Ue,D.DEPTH_BUFFER_BIT,D.NEAREST)):kt?D.copyTexSubImage3D(Ye,G,Xe,vt,Dt+Rs,We,ct,_e,Ue):D.copyTexSubImage2D(Ye,G,Xe,vt,Dt+Rs,We,ct,_e,Ue);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else kt?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Ye,G,Xe,vt,Dt,_e,Ue,Ge,An,bt,Ht.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Ye,G,Xe,vt,Dt,_e,Ue,Ge,An,Ht.data):D.texSubImage3D(Ye,G,Xe,vt,Dt,_e,Ue,Ge,An,bt,Ht):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,G,Xe,vt,_e,Ue,An,bt,Ht.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,G,Xe,vt,Ht.width,Ht.height,An,Ht.data):D.texSubImage2D(D.TEXTURE_2D,G,Xe,vt,_e,Ue,An,bt,Ht);D.pixelStorei(D.UNPACK_ROW_LENGTH,Xi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,hi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Hr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bn),G===0&&z.generateMipmaps&&D.generateMipmap(Ye),ve.unbindTexture()},this.copyTextureToTexture3D=function(R,z,q=null,Z=null,G=0){return R.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Z=arguments[1]||null,R=arguments[2],z=arguments[3],G=arguments[4]||0),fa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,z,q,Z,G)},this.initRenderTarget=function(R){Le.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),ve.unbindTexture()},this.resetState=function(){b=0,A=0,C=null,ve.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}},xc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Sa=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xt,this.environmentIntensity=1,this.environmentRotation=new Xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hd,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new E,Fs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $e(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ug=new E,hg=new wt,dg=new wt,Vw=new E,fg=new ke,Yl=new E,vh=new Gn,pg=new ke,Mh=new _o,Mo=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gm,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Yl),this.boundingBox.expandByPoint(Yl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Yl),this.boundingSphere.expandByPoint(Yl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vh.copy(this.boundingSphere),vh.applyMatrix4(s),e.ray.intersectsSphere(vh)!==!1&&(pg.copy(s).invert(),Mh.copy(e.ray).applyMatrix4(pg),!(this.boundingBox!==null&&Mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===py?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;hg.fromBufferAttribute(s.attributes.skinIndex,e),dg.fromBufferAttribute(s.attributes.skinWeight,e),ug.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=dg.getComponent(r);if(o!==0){let a=hg.getComponent(r);fg.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Vw.copy(ug).applyMatrix4(fg),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ra=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},yc=class extends ln{constructor(e=null,t=1,i=1,s,r,o,a,l,c=gn,u=gn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mg=new ke,zw=new ke,Ni=class n{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:zw;mg.multiplyMatrices(a,t[r]),mg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new yc(t,e,e,ti,gi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ra),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},pr=class extends $e{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new ke,gg=new ke,$l=[],_g=new _n,Gw=new ke,ca=new ze,ua=new Gn,Tn=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Gw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),_g.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(_g)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),ua.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(i),e.ray.intersectsSphere(ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),gg.multiplyMatrices(i,Jr),ca.matrixWorld=gg,ca.raycast(e,$l);for(let o=0,a=$l.length;o<a;o++){let l=$l[o];l.instanceId=r,l.object=this,t.push(l)}$l.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(s*this.count),s,this.count,Jd,gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xn=class extends bn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vc=new E,Mc=new E,xg=new ke,ha=new _o,ql=new Gn,Eh=new E,yg=new E,Bs=class extends St{constructor(e=new st,t=new xn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)vc.fromBufferAttribute(t,s-1),Mc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vc.distanceTo(Mc);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,e.ray.intersectsSphere(ql)===!1)return;xg.copy(s).invert(),ha.copy(e.ray).applyMatrix4(xg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=u.getX(_),M=u.getX(_+1),v=Zl(this,e,ha,l,m,M);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(g-1),p=u.getX(f),m=Zl(this,e,ha,l,_,p);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=Zl(this,e,ha,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){let _=Zl(this,e,ha,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zl(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(vc.fromBufferAttribute(o,s),Mc.fromBufferAttribute(o,r),t.distanceSqToSegment(vc,Mc,Eh,yg)>i)return;Eh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Eh);if(!(l<e.near||l>e.far))return{distance:l,point:yg.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var vg=new E,Mg=new E,Wn=class extends Bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)vg.fromBufferAttribute(t,s),Mg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vg.distanceTo(Mg);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ec=class extends Bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},mr=class extends bn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eg=new ke,Ad=new _o,jl=new Gn,Kl=new E,Eo=class extends St{constructor(e=new st,t=new mr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(s),jl.radius+=r,e.ray.intersectsSphere(jl)===!1)return;Eg.copy(s).invert(),Ad.copy(e.ray).applyMatrix4(Eg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let p=c.getX(g);Kl.fromBufferAttribute(h,p),wg(Kl,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Kl.fromBufferAttribute(h,g),wg(Kl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wg(n,e,t,i,s,r,o){let a=Ad.distanceSqToPoint(n);if(a<t){let l=new E;Ad.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wo=class extends ln{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new E,s=[],r=[],o=[],a=new E,l=new ke;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Jt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Aa=class extends ii{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cd=class extends Aa{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function of(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Jl=new E,wh=new of,bh=new of,Th=new of,bo=class extends ii{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new E){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Jl.subVectors(s[0],s[1]).add(s[0]),c=Jl);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Jl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Jl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),wh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,p),bh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,p),Th.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),bh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Th.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(wh.calc(l),bh.calc(l),Th.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bg(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Ww(n,e){let t=1-n;return t*t*e}function Xw(n,e){return 2*(1-n)*n*e}function Yw(n,e){return n*n*e}function ya(n,e,t,i){return Ww(n,e)+Xw(n,t)+Yw(n,i)}function $w(n,e){let t=1-n;return t*t*t*e}function qw(n,e){let t=1-n;return 3*t*t*n*e}function Zw(n,e){return 3*(1-n)*n*n*e}function jw(n,e){return n*n*n*e}function va(n,e,t,i,s){return $w(n,e)+qw(n,t)+Zw(n,i)+jw(n,s)}var wc=class extends ii{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(va(e,s.x,r.x,o.x,a.x),va(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pd=class extends ii{constructor(e=new E,t=new E,i=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(va(e,s.x,r.x,o.x,a.x),va(e,s.y,r.y,o.y,a.y),va(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends ii{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Id=class extends ii{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends ii{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ya(e,s.x,r.x,o.x),ya(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends ii{constructor(e=new E,t=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ya(e,s.x,r.x,o.x),ya(e,s.y,r.y,o.y),ya(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(bg(a,l.x,c.x,u.x,h.x),bg(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:Cd,CatmullRomCurve3:bo,CubicBezierCurve:wc,CubicBezierCurve3:Pd,EllipseCurve:Aa,LineCurve:bc,LineCurve3:Id,QuadraticBezierCurve:Tc,QuadraticBezierCurve3:Sc,SplineCurve:Rc}),Ld=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ac[s.type]().fromJSON(s))}return this}},Cc=class extends Ld{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new bc(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Tc(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new wc(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Rc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Aa(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ca=class n extends st{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new E,d=new ue,f=new E,g=new E,_=new E,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){let v=i+M*u*s,y=Math.sin(v),P=Math.cos(v);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*y,h.y=e[b].y,h.z=e[b].x*P,o.push(h.x,h.y,h.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);let A=l[3*b+0]*y,C=l[3*b+1],T=l[3*b+0]*P;c.push(A,C,T)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let y=v+M*e.length,P=y,b=y+e.length,A=y+e.length+1,C=y+1;r.push(P,b,C),r.push(A,C,b)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var xi=class n extends st{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new E,u=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ce=class n extends st{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,_=[],p=i/2,m=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function M(){let y=new E,P=new E,b=0,A=(t-e)/i;for(let C=0;C<=r;C++){let T=[],w=C/r,N=w*(t-e)+e;for(let O=0;O<=s;O++){let L=O/s,U=L*l+a,B=Math.sin(U),k=Math.cos(U);P.x=N*B,P.y=-w*i+p,P.z=N*k,h.push(P.x,P.y,P.z),y.set(B,A,k).normalize(),d.push(y.x,y.y,y.z),f.push(L,1-w),T.push(g++)}_.push(T)}for(let C=0;C<s;C++)for(let T=0;T<r;T++){let w=_[T][C],N=_[T+1][C],O=_[T+1][C+1],L=_[T][C+1];(e>0||T!==0)&&(u.push(w,N,L),b+=3),(t>0||T!==r-1)&&(u.push(N,O,L),b+=3)}c.addGroup(m,b,0),m+=b}function v(y){let P=g,b=new ue,A=new E,C=0,T=y===!0?e:t,w=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),g++;let N=g;for(let O=0;O<=s;O++){let U=O/s*l+a,B=Math.cos(U),k=Math.sin(U);A.x=T*k,A.y=p*w,A.z=T*B,h.push(A.x,A.y,A.z),d.push(0,w,0),b.x=B*.5+.5,b.y=k*.5*w+.5,f.push(b.x,b.y),g++}for(let O=0;O<s;O++){let L=P+O,U=N+O;y===!0?u.push(U,U+1,L):u.push(U+1,U,L),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kt=class n extends Ce{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pc=class n extends st{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new E,y=new E,P=new E;for(let b=0;b<t.length;b+=3)f(t[b+0],v),f(t[b+1],y),f(t[b+2],P),l(v,y,P,M)}function l(M,v,y,P){let b=P+1,A=[];for(let C=0;C<=b;C++){A[C]=[];let T=M.clone().lerp(y,C/b),w=v.clone().lerp(y,C/b),N=b-C;for(let O=0;O<=N;O++)O===0&&C===b?A[C][O]=T:A[C][O]=T.clone().lerp(w,O/N)}for(let C=0;C<b;C++)for(let T=0;T<2*(b-C)-1;T++){let w=Math.floor(T/2);T%2===0?(d(A[C][w+1]),d(A[C+1][w]),d(A[C][w])):(d(A[C][w+1]),d(A[C+1][w+1]),d(A[C+1][w]))}}function c(M){let v=new E;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function u(){let M=new E;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=p(M)/2/Math.PI+.5,P=m(M)/Math.PI+.5;o.push(y,1-P)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],P=o[M+4],b=Math.max(v,y,P),A=Math.min(v,y,P);b>.9&&A<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){let y=M*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let M=new E,v=new E,y=new E,P=new E,b=new ue,A=new ue,C=new ue;for(let T=0,w=0;T<r.length;T+=9,w+=6){M.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),b.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),P.copy(M).add(v).add(y).divideScalar(3);let N=p(P);_(b,w+0,M,N),_(A,w+2,v,N),_(C,w+4,y,N)}}function _(M,v,y,P){P<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=P/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Vs=class extends Cc{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Cc().fromJSON(s))}return this}},Kw={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=n0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(i&&(r=nb(n,e,r,t)),n.length>80*t){a=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)h=n[g],d=n[g+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Pa(r,o,t,a,l,f,0),o}};function n0(n,e,t,i,s){let r,o;if(s===fb(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Tg(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Tg(r,n[r],n[r+1],o);return o&&Wc(o,o.next)&&(La(o),o=o.next),o}function gr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Wc(t,t.next)||zt(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Pa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&ab(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Qw(n,i,s,r):Jw(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),La(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=eb(gr(n),e,t),Pa(n,e,t,i,s,r,2)):o===2&&tb(n,e,t,i,s,r):Pa(gr(n),e,t,i,s,r,1);break}}}function Jw(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&io(s,a,r,l,o,c,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qw(n,e,t,i){let s=n.prev,r=n,o=n.next;if(zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,_=a>l?a>c?a:c:l>c?l:c,p=u>h?u>d?u:d:h>d?h:d,m=Nd(f,g,e,t,i),M=Nd(_,p,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=m&&y&&y.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&io(a,u,l,h,c,d,v.x,v.y)&&zt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&io(a,u,l,h,c,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&io(a,u,l,h,c,d,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&io(a,u,l,h,c,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function eb(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Wc(s,r)&&i0(s,i,i.next,r)&&Ia(s,r)&&Ia(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),La(i),La(i.next),i=n=r),i=i.next}while(i!==n);return gr(i)}function tb(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ub(o,a)){let l=s0(o,a);o=gr(o,o.next),l=gr(l,l.next),Pa(o,e,t,i,s,r,0),Pa(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function nb(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=n0(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(cb(c));for(s.sort(ib),r=0;r<s.length;r++)t=sb(s[r],t);return t}function ib(n,e){return n.x-e.x}function sb(n,e){let t=rb(n,e);if(!t)return e;let i=s0(t,n);return gr(i,i.next),gr(t,t.next)}function rb(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&io(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Ia(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&ob(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function ob(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function ab(n,e,t,i){let s=n;do s.z===0&&(s.z=Nd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lb(s)}function lb(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Nd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function cb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function io(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ub(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!hb(n,e)&&(Ia(n,e)&&Ia(e,n)&&db(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||Wc(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Wc(n,e){return n.x===e.x&&n.y===e.y}function i0(n,e,t,i){let s=ec(zt(n,e,t)),r=ec(zt(n,e,i)),o=ec(zt(t,i,n)),a=ec(zt(t,i,e));return!!(s!==r&&o!==a||s===0&&Ql(n,t,e)||r===0&&Ql(n,i,e)||o===0&&Ql(t,n,i)||a===0&&Ql(t,e,i))}function Ql(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ec(n){return n>0?1:n<0?-1:0}function hb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&i0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ia(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function db(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function s0(n,e){let t=new Ud(n.i,n.x,n.y),i=new Ud(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Tg(n,e,t,i){let s=new Ud(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function La(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ud(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fb(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ma=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Sg(e),Rg(i,e);let o=e.length;t.forEach(Sg);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Rg(i,t[l]);let a=Kw.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Sg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Rg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var _r=class n extends st{constructor(e=new Vs([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:pb,v,y=!1,P,b,A,C;m&&(v=m.getSpacedPoints(u),y=!0,d=!1,P=m.computeFrenetFrames(u,!1),b=new E,A=new E,C=new E),d||(p=0,f=0,g=0,_=0);let T=a.extractPoints(c),w=T.shape,N=T.holes;if(!Ma.isClockWise(w)){w=w.reverse();for(let J=0,he=N.length;J<he;J++){let D=N[J];Ma.isClockWise(D)&&(N[J]=D.reverse())}}let L=Ma.triangulateShape(w,N),U=w;for(let J=0,he=N.length;J<he;J++){let D=N[J];w=w.concat(D)}function B(J,he,D){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(he,D)}let k=w.length,$=L.length;function W(J,he,D){let Fe,ce,Ne,ve=J.x-he.x,je=J.y-he.y,Le=D.x-J.x,I=D.y-J.y,S=ve*ve+je*je,Y=ve*I-je*Le;if(Math.abs(Y)>Number.EPSILON){let Q=Math.sqrt(S),oe=Math.sqrt(Le*Le+I*I),ee=he.x-je/Q,Be=he.y+ve/Q,Te=D.x-I/oe,De=D.y+Le/oe,at=((Te-ee)*I-(De-Be)*Le)/(ve*I-je*Le);Fe=ee+ve*at-J.x,ce=Be+je*at-J.y;let pe=Fe*Fe+ce*ce;if(pe<=2)return new ue(Fe,ce);Ne=Math.sqrt(pe/2)}else{let Q=!1;ve>Number.EPSILON?Le>Number.EPSILON&&(Q=!0):ve<-Number.EPSILON?Le<-Number.EPSILON&&(Q=!0):Math.sign(je)===Math.sign(I)&&(Q=!0),Q?(Fe=-je,ce=ve,Ne=Math.sqrt(S)):(Fe=ve,ce=je,Ne=Math.sqrt(S/2))}return new ue(Fe/Ne,ce/Ne)}let ie=[];for(let J=0,he=U.length,D=he-1,Fe=J+1;J<he;J++,D++,Fe++)D===he&&(D=0),Fe===he&&(Fe=0),ie[J]=W(U[J],U[D],U[Fe]);let te=[],fe,Pe=ie.concat();for(let J=0,he=N.length;J<he;J++){let D=N[J];fe=[];for(let Fe=0,ce=D.length,Ne=ce-1,ve=Fe+1;Fe<ce;Fe++,Ne++,ve++)Ne===ce&&(Ne=0),ve===ce&&(ve=0),fe[Fe]=W(D[Fe],D[Ne],D[ve]);te.push(fe),Pe=Pe.concat(fe)}for(let J=0;J<p;J++){let he=J/p,D=f*Math.cos(he*Math.PI/2),Fe=g*Math.sin(he*Math.PI/2)+_;for(let ce=0,Ne=U.length;ce<Ne;ce++){let ve=B(U[ce],ie[ce],Fe);me(ve.x,ve.y,-D)}for(let ce=0,Ne=N.length;ce<Ne;ce++){let ve=N[ce];fe=te[ce];for(let je=0,Le=ve.length;je<Le;je++){let I=B(ve[je],fe[je],Fe);me(I.x,I.y,-D)}}}let Qe=g+_;for(let J=0;J<k;J++){let he=d?B(w[J],Pe[J],Qe):w[J];y?(A.copy(P.normals[0]).multiplyScalar(he.x),b.copy(P.binormals[0]).multiplyScalar(he.y),C.copy(v[0]).add(A).add(b),me(C.x,C.y,C.z)):me(he.x,he.y,0)}for(let J=1;J<=u;J++)for(let he=0;he<k;he++){let D=d?B(w[he],Pe[he],Qe):w[he];y?(A.copy(P.normals[J]).multiplyScalar(D.x),b.copy(P.binormals[J]).multiplyScalar(D.y),C.copy(v[J]).add(A).add(b),me(C.x,C.y,C.z)):me(D.x,D.y,h/u*J)}for(let J=p-1;J>=0;J--){let he=J/p,D=f*Math.cos(he*Math.PI/2),Fe=g*Math.sin(he*Math.PI/2)+_;for(let ce=0,Ne=U.length;ce<Ne;ce++){let ve=B(U[ce],ie[ce],Fe);me(ve.x,ve.y,h+D)}for(let ce=0,Ne=N.length;ce<Ne;ce++){let ve=N[ce];fe=te[ce];for(let je=0,Le=ve.length;je<Le;je++){let I=B(ve[je],fe[je],Fe);y?me(I.x,I.y+v[u-1].y,v[u-1].x+D):me(I.x,I.y,h+D)}}}K(),ae();function K(){let J=s.length/3;if(d){let he=0,D=k*he;for(let Fe=0;Fe<$;Fe++){let ce=L[Fe];Ie(ce[2]+D,ce[1]+D,ce[0]+D)}he=u+p*2,D=k*he;for(let Fe=0;Fe<$;Fe++){let ce=L[Fe];Ie(ce[0]+D,ce[1]+D,ce[2]+D)}}else{for(let he=0;he<$;he++){let D=L[he];Ie(D[2],D[1],D[0])}for(let he=0;he<$;he++){let D=L[he];Ie(D[0]+k*u,D[1]+k*u,D[2]+k*u)}}i.addGroup(J,s.length/3-J,0)}function ae(){let J=s.length/3,he=0;we(U,he),he+=U.length;for(let D=0,Fe=N.length;D<Fe;D++){let ce=N[D];we(ce,he),he+=ce.length}i.addGroup(J,s.length/3-J,1)}function we(J,he){let D=J.length;for(;--D>=0;){let Fe=D,ce=D-1;ce<0&&(ce=J.length-1);for(let Ne=0,ve=u+p*2;Ne<ve;Ne++){let je=k*Ne,Le=k*(Ne+1),I=he+Fe+je,S=he+ce+je,Y=he+ce+Le,Q=he+Fe+Le;Ke(I,S,Y,Q)}}}function me(J,he,D){l.push(J),l.push(he),l.push(D)}function Ie(J,he,D){Ze(J),Ze(he),Ze(D);let Fe=s.length/3,ce=M.generateTopUV(i,s,Fe-3,Fe-2,Fe-1);dt(ce[0]),dt(ce[1]),dt(ce[2])}function Ke(J,he,D,Fe){Ze(J),Ze(he),Ze(Fe),Ze(he),Ze(D),Ze(Fe);let ce=s.length/3,Ne=M.generateSideWallUV(i,s,ce-6,ce-3,ce-2,ce-1);dt(Ne[0]),dt(Ne[1]),dt(Ne[3]),dt(Ne[1]),dt(Ne[2]),dt(Ne[3])}function Ze(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function dt(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return mb(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ac[s.type]().fromJSON(s)),new n(i,e.options)}},pb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ue(r,o),new ue(a,l),new ue(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-h),new ue(d,1-g),new ue(_,1-m)]:[new ue(a,1-l),new ue(u,1-h),new ue(f,1-g),new ue(p,1-m)]}};function mb(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xr=class n extends Pc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Na=class n extends Pc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Pt=class n extends st{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new E,d=new E,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let M=[],v=m/i,y=0;m===0&&o===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){let b=P/t;h.x=-e*Math.cos(s+b*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+b*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(b+y,1-v),M.push(c++)}u.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let v=u[m][M+1],y=u[m][M],P=u[m+1][M],b=u[m+1][M+1];(m!==0||o>0)&&f.push(v,y,b),(m!==i-1||l<Math.PI)&&f.push(y,P,b)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xn=class n extends st{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new E,h=new E,d=new E;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,p=f/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(_),h.y=(e+t*Math.cos(p))*Math.sin(_),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ua=class n extends st{constructor(e=new Sc(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new E,l=new E,c=new ue,u=new E,h=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function _(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),M(),m()}function p(v){u=e.getPointAt(v/t,u);let y=o.normals[v],P=o.binormals[v];for(let b=0;b<=s;b++){let A=b/s*Math.PI*2,C=Math.sin(A),T=-Math.cos(A);l.x=T*y.x+C*P.x,l.y=T*y.y+C*P.y,l.z=T*y.z+C*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let P=(s+1)*(v-1)+(y-1),b=(s+1)*v+(y-1),A=(s+1)*v+y,C=(s+1)*(v-1)+y;g.push(P,b,C),g.push(b,A,C)}}function M(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var as=class extends bn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yn=class extends as{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function tc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _b(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Ag(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function r0(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dd=class extends zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eo,endingEnd:eo}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case to:r=e,a=2*t-i;break;case ac:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case to:o=e,l=2*i-t;break;case ac:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,M=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*_+.5*g,y=f*p-f*_;for(let P=0;P!==a;++P)r[P]=m*o[u+P]+M*o[c+P]+v*o[l+P]+y*o[h+P];return r}},Ic=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Od=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tc(t,this.TimeBufferType),this.values=tc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:tc(e.times,Array),values:tc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case $u:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return $u}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$u,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=mo;var Gs=class extends si{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=po;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends si{};Lc.prototype.ValueTypeName="color";var ls=class extends si{};ls.prototype.ValueTypeName="number";var Hd=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Me.slerpFlat(r,0,o,c-a,o,c,l);return r}},cs=class extends si{InterpolantFactoryMethodLinear(e){return new Hd(this.times,this.values,this.getValueSize(),e)}};cs.prototype.ValueTypeName="quaternion";cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends si{constructor(e,t,i){super(e,t,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=po;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends si{};us.prototype.ValueTypeName="vector";var To=class{constructor(e="",t=-1,i=[],s=nf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ni(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(yb(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(si.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=_b(l);l=Ag(l,1,u),c=Ag(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ls(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,d,f,g,_){if(f.length!==0){let p=[],m=[];r0(f,p,m,g),p.length!==0&&_.push(new h(d,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let p=[],m=[];for(let M=0;M!==d[g].morphTargets.length;++M){let v=d[g];p.push(v.time),m.push(v.morphTarget===_?1:0)}s.push(new ls(".morphTargetInfluence["+_+"]",p,m))}l=f.length*o}else{let f=".bones["+t[h].name+"]";i(us,f+".position",d,"pos",s),i(cs,f+".quaternion",d,"rot",s),i(us,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function xb(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ls;case"vector":case"vector2":case"vector3":case"vector4":return us;case"color":return Lc;case"quaternion":return cs;case"bool":case"boolean":return Gs;case"string":return Ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function yb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xb(n.type);if(n.times===void 0){let t=[],i=[];r0(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Ds={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},kd=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},vb=new kd,hs=class{constructor(e){this.manager=e!==void 0?e:vb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},Fd=class extends Error{constructor(e,t){super(e),this.response=t}},Da=class extends hs{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ds.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:i,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ki[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,p=new ReadableStream({start(m){M();function M(){h.read().then(({done:v,value:y})=>{if(v)m.close();else{_+=y.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let b=0,A=u.length;b<A;b++){let C=u[b];C.onProgress&&C.onProgress(P)}m.enqueue(y),M()}},v=>{m.error(v)})}}});return new Response(p)}else throw new Fd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ds.add(e,c);let u=Ki[e];delete Ki[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ki[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ki[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Oa=class extends hs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ds.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ba("img");function l(){u(),Ds.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Nc=class extends hs{constructor(e){super(e)}load(e,t,i,s){let r=new ln,o=new Oa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},So=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Uc=class extends So{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sh=new ke,Cg=new E,Pg=new E,Ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ta,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cg),Pg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pg),t.updateMatrixWorld(),Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bd=class extends Ha{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=go*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Dc=class extends So{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ig=new ke,da=new E,Rh=new E,Vd=class extends Ha{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),i.position.copy(da),Rh.copy(i.position),Rh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Rh),i.updateMatrixWorld(),s.makeTranslation(-da.x,-da.y,-da.z),Ig.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ig)}},un=class extends So{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zd=class extends Ha{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new zd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Oc=class extends hs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ds.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ds.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ds.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ds.add(e,l),r.manager.itemStart(e)}};var Hc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Lg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Lg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Lg(){return performance.now()}var Gd=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Me.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Me.multiplyQuaternionsFlat(e,o,e,t,e,i),Me.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},af="\\[\\]\\.:\\/",Mb=new RegExp("["+af+"]","g"),lf="[^"+af+"]",Eb="[^"+af.replace("\\.","")+"]",wb=/((?:WC+[\/:])*)/.source.replace("WC",lf),bb=/(WCOD+)?/.source.replace("WCOD",Eb),Tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),Sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),Rb=new RegExp("^"+wb+bb+Tb+Sb+"$"),Ab=["material","materials","bones","map"],Wd=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mb,"")}static parseTrackName(e){let t=Rb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ab.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Wd;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xd=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:eo,endingEnd:eo};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=gy,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case xy:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case nf:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===_y;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===my){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=to,s.endingEnd=to):(e?s.endingStart=this.zeroSlopeAtStart?to:eo:s.endingStart=ac,t?s.endingEnd=this.zeroSlopeAtEnd?to:eo:s.endingEnd=ac)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},Cb=new Float32Array(1),Ro=class extends rs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,g=u[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let _=t&&t._propertyBindings[h].binding.parsedPath;g=new Gd(Nt.create(i,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Ic(new Float32Array(2),new Float32Array(2),1,Cb),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?To.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=nf),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Xd(this,o,t,i);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?To.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var ka=class{constructor(e,t,i,s,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=s,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}};var kc=class extends Wn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new st;s.setAttribute("position",new pt(t,3)),s.setAttribute("color",new pt(i,3));let r=new xn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){let s=new Ae,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function yi(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new st,c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=o0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);let g=o0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function o0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new $e(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let _=u.getComponent(d,g);a.setComponent(d+h,g,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function cf(n,e){if(e===Xg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ba||e===Bc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ba)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Xc=class extends hs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Xs.extractUrlBase(e);o=Xs.resolveURL(c,this.path)}else o=Xs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Da(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===h0){try{o[gt.KHR_BINARY_GLTF]=new If(e)}catch(h){s&&s(h);return}r=JSON.parse(o[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case gt.KHR_MATERIALS_UNLIT:o[h]=new pf;break;case gt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Lf(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:o[h]=new Nf;break;case gt.KHR_MESH_QUANTIZATION:o[h]=new Uf;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Pb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ff=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ae(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],yn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new yr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new un(u),c.distance=h;break;case"spot":c=new Dc(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ds(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},pf=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,i){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(a,a)}return Promise.all(r)}},_f=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},xf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Wt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},vf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Mf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(a[0],a[1],a[2],yn),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},wf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(a[0],a[1],a[2],yn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Wt)),Promise.all(r)}},bf=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Sf=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Rf=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Af=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Cf=class{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Pf=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==ri.TRIANGLES&&c.mode!==ri.TRIANGLE_STRIP&&c.mode!==ri.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let _=new ke,p=new E,m=new Me,M=new E(1,1,1),v=new Tn(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&M.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,_.compose(p,m,M));for(let y in l)if(y==="_COLOR_0"){let P=l[y];v.instanceColor=new pr(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);St.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},h0="glTF",za=12,a0={JSON:1313821514,BIN:5130562},If=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==h0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-za,r=new DataView(e,za),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===a0.JSON){let c=new Uint8Array(e,za+o,a);this.content=i.decode(c)}else if(l===a0.BIN){let c=za+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Of[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Of[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=Co[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}h(f)},a,c,yn,d)})})}},Nf=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Uf=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},Yc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,g=e*c,_=g-c,p=-2*f+3*d,m=f-d,M=1-p,v=m-d+h;for(let y=0;y!==a;y++){let P=o[_+y+a],b=o[_+y+l]*u,A=o[g+y+a],C=o[g+y]*u;r[y]=M*P+v*b+p*A+m*C}return r}},Ib=new Me,Df=class extends Yc{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Ib.fromArray(r).normalize().toArray(r),r}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Co={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},l0={9728:gn,9729:Cn,9984:qd,9985:ma,9986:Qr,9987:Ii},c0={33071:es,33648:Ea,10497:is},uf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Lb={CUBICSPLINE:void 0,LINEAR:mo,STEP:po},hf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Nb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new as({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),n.DefaultMaterial}function vr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ds(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ub(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Db(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ob(n){let e,t=n.extensions&&n.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+df(t.attributes):e=n.indices+":"+df(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+df(n.targets[i]);return e}function df(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Hf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var kb=new ke,kf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Pb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Nc(this.options.manager):this.textureLoader=new Oc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Da(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return vr(r,a,s),ds(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Xs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=uf[s.type],a=Co[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new $e(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=uf[s.type],c=Co[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,p;if(f&&f!==h){let m=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(M);v||(_=new c(a,m*f,s.count*f/u),v=new ks(_,f/u),t.cache.add(M,v)),p=new Fs(v,l,d%f/u,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),p=new $e(_,l,g);if(s.sparse!==void 0){let m=uf.SCALAR,M=Co[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,P=new M(o[1],v,s.sparse.count*m),b=new c(o[2],y,s.sparse.count*l);a!==null&&(p=new $e(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,C=P.length;A<C;A++){let T=P[A];if(p.setX(T,b[A*l]),l>=2&&p.setY(T,b[A*l+1]),l>=3&&p.setZ(T,b[A*l+2]),l>=4&&p.setW(T,b[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=l0[d.magFilter]||Cn,u.minFilter=l0[d.minFilter]||Ii,u.wrapS=c0[d.wrapS]||is,u.wrapT=c0[d.wrapT]||is,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==gn&&u.minFilter!==Cn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let p=new ln(_);p.needsUpdate=!0,d(p)}),t.load(Xs.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),ds(h,o),h.userData.mimeType=o.mimeType||Hb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new mr,bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new xn,bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return as}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){let h=s[gt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],yn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Wt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=yt);let u=r.alphaMode||hf.OPAQUE;if(u===hf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===hf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ct){let h=r.emissiveFactor;a.emissive=new Ae().setRGB(h[0],h[1],h[2],yn)}return r.emissiveTexture!==void 0&&o!==Ct&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ds(h,r),t.associations.set(h,{materials:e}),r.extensions&&vr(s,h,r),h})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return u0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Ob(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=u0(new st,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Nb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let _=u[f],p=o[f],m,M=c[f];if(p.mode===ri.TRIANGLES||p.mode===ri.TRIANGLE_STRIP||p.mode===ri.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Mo(_,M):new ze(_,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ri.TRIANGLE_STRIP?m.geometry=cf(m.geometry,Bc):p.mode===ri.TRIANGLE_FAN&&(m.geometry=cf(m.geometry,Ba));else if(p.mode===ri.LINES)m=new Wn(_,M);else if(p.mode===ri.LINE_STRIP)m=new Bs(_,M);else if(p.mode===ri.LINE_LOOP)m=new Ec(_,M);else if(p.mode===ri.POINTS)m=new Eo(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Db(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ds(m,r),p.extensions&&vr(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&vr(s,h[0],r),h[0];let d=new xe;r.extensions&&vr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Qt(mt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new yo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ds(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ni(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],_=h[3],p=h[4],m=[];for(let M=0,v=d.length;M<v;M++){let y=d[M],P=f[M],b=g[M],A=_[M],C=p[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let T=i._createAnimationTracks(y,P,b,A,C);if(T)for(let w=0;w<T.length;w++)m.push(T[w])}return new To(r,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,kb)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ra:c.length>1?u=new xe:c.length===1?u=c[0]:u=new St,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ds(u,r),r.extensions&&vr(i,u,r),r.matrix!==void 0){let h=new ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new xe;i.name&&(r.name=s.createUniqueName(i.name)),ds(r,i),i.extensions&&vr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof bn||d instanceof ln)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ys[r.path]===Ys.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ys[r.path]){case Ys.weights:c=ls;break;case Ys.rotation:c=cs;break;case Ys.position:case Ys.scale:c=us;break;default:i.itemSize===1?c=ls:c=us;break}let u=s.interpolation!==void 0?Lb[s.interpolation]:mo,h=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Ys[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Hf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof cs?Df:Yc;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fb(n,e,t){let i=e.attributes,s=new _n;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){let u=Hf(Co[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new E,l=new E;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Hf(Co[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Gn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function u0(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Of[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return xt.workingColorSpace!==yn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),ds(n,e),Fb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ub(n,e.targets,t):n})}var Ga=new E;function oi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ga.copy(e),Ga[i]=0,Ga.normalize();let c=.5*o/(o+a),u=1-Ga.angleTo(n)/l;return Math.sign(Ga[t])===1?u*c:a/(o+a)+c+c*(1-u)}var $c=class extends _i{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new E,l=new E,c=new E(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,f=u.length/6,g=new E,_=.5/s;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*r,u[p+1]=c.y*Math.sign(a.y)+l.y*r,u[p+2]=c.z*Math.sign(a.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/f)){case 0:g.set(1,0,0),d[m+0]=oi(g,l,"z","y",r,i),d[m+1]=1-oi(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),d[m+0]=1-oi(g,l,"z","y",r,i),d[m+1]=1-oi(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),d[m+0]=1-oi(g,l,"x","z",r,e),d[m+1]=oi(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[m+0]=1-oi(g,l,"x","z",r,e),d[m+1]=1-oi(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[m+0]=1-oi(g,l,"x","y",r,e),d[m+1]=1-oi(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),d[m+0]=oi(g,l,"x","y",r,e),d[m+1]=1-oi(g,l,"y","x",r,t);break}}};var Po=class n extends ze{constructor(){let e=n.SkyShader,t=new Pn({name:e.name,uniforms:Va.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:jt,depthWrite:!1});super(new _i(1,1,1),t),this.isSky=!0}};Po.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new E},up:{value:new E(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Ff(n){let e=new Map,t=new Map,i=n.clone();return d0(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function d0(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)d0(n.children[i],e.children[i],t)}var qc=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),Mt=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),f0=class extends St{constructor(n){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${n}`,this.expressionName=n,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(n){this._binds.push(n)}deleteBind(n){let e=this._binds.indexOf(n);e>=0&&this._binds.splice(e,1)}applyWeight(n){var e;let t=this.outputWeight;t*=(e=n?.multiplier)!=null?e:1,this.isBinary&&t<1&&(t=0),this._binds.forEach(i=>i.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(n=>n.clearAppliedWeight())}};function Q0(n,e,t){var i,s;let r=n.parser.json,o=(i=r.nodes)==null?void 0:i[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let a=o.mesh;if(a==null)return null;let l=(s=r.meshes)==null?void 0:s[a];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,u=[];return t.traverse(h=>{u.length<c&&h.isMesh&&u.push(h)}),u}function p0(n,e){return Mt(this,null,function*(){let t=yield n.parser.getDependency("node",e);return Q0(n,e,t)})}function m0(n){return Mt(this,null,function*(){let e=yield n.parser.getDependencies("node"),t=new Map;return e.forEach((i,s)=>{let r=Q0(n,s,i);r!=null&&t.set(s,r)}),t})}var np={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};function e_(n){return Math.max(Math.min(n,1),0)}var g0=class t_{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(np));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)&&(e[i]=s)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(np));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)||(e[i]=s)}),e}copy(e){return this._expressions.concat().forEach(i=>{this.unregisterExpression(i)}),e._expressions.forEach(i=>{this.registerExpression(i)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new t_().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;let i=this.getExpression(e);return(t=i?.weight)!=null?t:null}setValue(e,t){let i=this.getExpression(e);i&&(i.weight=e_(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let i=1,s=t.expressionName;this.blinkExpressionNames.indexOf(s)!==-1&&(i*=e.blink),this.lookAtExpressionNames.indexOf(s)!==-1&&(i*=e.lookAt),this.mouthExpressionNames.indexOf(s)!==-1&&(i*=e.mouth),t.applyWeight({multiplier:i})})}_calculateWeightMultipliers(){let e=1,t=1,i=1;return this._expressions.forEach(s=>{e-=s.overrideBlinkAmount,t-=s.overrideLookAtAmount,i-=s.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),i=Math.max(0,i),{blink:e,lookAt:t,mouth:i}}},Wa={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},Vb={_Color:Wa.Color,_EmissionColor:Wa.EmissionColor,_ShadeColor:Wa.ShadeColor,_RimColor:Wa.RimColor,_OutlineColor:Wa.OutlineColor},zb=new Ae,n_=class i_{constructor({material:e,type:t,targetValue:i,targetAlpha:s}){this.material=e,this.type=t,this.targetValue=i,this.targetAlpha=s??1;let r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){let{color:t,alpha:i}=this._state;if(t!=null){let{propertyName:s,deltaValue:r}=t,o=this.material[s];o?.add(zb.copy(r).multiplyScalar(e))}if(i!=null){let{propertyName:s,deltaValue:r}=i;this.material[s]!=null&&(this.material[s]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:i,initialValue:s}=e,r=this.material[i];r?.copy(s)}if(t!=null){let{propertyName:i,initialValue:s}=t;this.material[i]!=null&&(this.material[i]=s)}}_initColorBindState(){var e,t,i;let{material:s,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[0])!=null?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;let u=s[l].clone(),h=new Ae(o.r-u.r,o.g-u.g,o.b-u.b);return{propertyName:l,initialValue:u,deltaValue:h}}_initAlphaBindState(){var e,t,i;let{material:s,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[1])!=null?t:null;if(l==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=s[l],u=o-c;return{propertyName:l,initialValue:c,deltaValue:u}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(i_._propertyNameMapMap).find(([i])=>this.material[i]===!0))==null?void 0:e[1])!=null?t:null}};n_._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};var _0=n_,su=class{constructor({primitives:n,index:e,weight:t}){this.primitives=n,this.index=e,this.weight=t}applyWeight(n){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*n)})}clearAppliedWeight(){this.primitives.forEach(n=>{var e;((e=n.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(n.morphTargetInfluences[this.index]=0)})}},x0=new ue,s_=class r_{constructor({material:e,scale:t,offset:i}){var s,r;this.material=e,this.scale=t,this.offset=i;let o=(s=Object.entries(r_._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:s[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var l;let c=(l=e[a])==null?void 0:l.clone();if(!c)return null;e[a]=c;let u=c.offset.clone(),h=c.repeat.clone(),d=i.clone().sub(u),f=t.clone().sub(h);this._properties.push({name:a,initialOffset:u,deltaOffset:d,initialScale:h,deltaScale:f})}))}applyWeight(e){this._properties.forEach(t=>{let i=this.material[t.name];i!==void 0&&(i.offset.add(x0.copy(t.deltaOffset).multiplyScalar(e)),i.repeat.add(x0.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};s_._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};var y0=s_,Gb=new Set(["1.0","1.0-beta"]),o_=class a_{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return Mt(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return Mt(this,null,function*(){let t=yield this._v1Import(e);if(t)return t;let i=yield this._v0Import(e);return i||null})}_v1Import(e){return Mt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!Gb.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.expressions;if(!l)return null;let c=new Set(Object.values(np)),u=new Map;l.preset!=null&&Object.entries(l.preset).forEach(([d,f])=>{if(f!=null){if(!c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${d}" detected. Ignoring the expression`);return}u.set(d,f)}}),l.custom!=null&&Object.entries(l.custom).forEach(([d,f])=>{if(c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${d}". Ignoring the expression`);return}u.set(d,f)});let h=new g0;return yield Promise.all(Array.from(u.entries()).map(d=>Mt(this,[d],function*([f,g]){var _,p,m,M,v,y,P;let b=new f0(f);if(e.scene.add(b),b.isBinary=(_=g.isBinary)!=null?_:!1,b.overrideBlink=(p=g.overrideBlink)!=null?p:"none",b.overrideLookAt=(m=g.overrideLookAt)!=null?m:"none",b.overrideMouth=(M=g.overrideMouth)!=null?M:"none",(v=g.morphTargetBinds)==null||v.forEach(A=>Mt(this,null,function*(){var C;if(A.node===void 0||A.index===void 0)return;let T=yield p0(e,A.node),w=A.index;if(!T.every(N=>Array.isArray(N.morphTargetInfluences)&&w<N.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${g.name} attempts to index morph #${w} but not found.`);return}b.addBind(new su({primitives:T,index:w,weight:(C=A.weight)!=null?C:1}))})),g.materialColorBinds||g.textureTransformBinds){let A=[];e.scene.traverse(C=>{let T=C.material;T&&(Array.isArray(T)?A.push(...T):A.push(T))}),(y=g.materialColorBinds)==null||y.forEach(C=>Mt(this,null,function*(){A.filter(w=>{var N;let O=(N=this.parser.associations.get(w))==null?void 0:N.materials;return C.material===O}).forEach(w=>{b.addBind(new _0({material:w,type:C.type,targetValue:new Ae().fromArray(C.targetValue),targetAlpha:C.targetValue[3]}))})})),(P=g.textureTransformBinds)==null||P.forEach(C=>Mt(this,null,function*(){A.filter(w=>{var N;let O=(N=this.parser.associations.get(w))==null?void 0:N.materials;return C.material===O}).forEach(w=>{var N,O;b.addBind(new y0({material:w,offset:new ue().fromArray((N=C.offset)!=null?N:[0,0]),scale:new ue().fromArray((O=C.scale)!=null?O:[1,1])}))})}))}h.registerExpression(b)}))),h})}_v0Import(e){return Mt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.blendShapeMaster;if(!r)return null;let o=new g0,a=r.blendShapeGroups;if(!a)return o;let l=new Set;return yield Promise.all(a.map(c=>Mt(this,null,function*(){var u;let h=c.presetName,d=h!=null&&a_.v0v1PresetNameMap[h]||null,f=d??c.name;if(f==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(f)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${h} has duplicated entries. Ignoring the expression`);return}l.add(f);let g=new f0(f);e.scene.add(g),g.isBinary=(u=c.isBinary)!=null?u:!1,c.binds&&c.binds.forEach(p=>Mt(this,null,function*(){var m;if(p.mesh===void 0||p.index===void 0)return;let M=[];if((m=i.nodes)==null||m.forEach((y,P)=>{y.mesh===p.mesh&&M.push(P)}),M.length===0){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to bind a morph target to the mesh #${p.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let v=p.index;yield Promise.all(M.map(y=>Mt(this,null,function*(){var P;let b=yield p0(e,y);if(!b.every(A=>Array.isArray(A.morphTargetInfluences)&&v<A.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${v}th morph but not found.`);return}g.addBind(new su({primitives:b,index:v,weight:.01*((P=p.weight)!=null?P:100)}))})))}));let _=c.materialValues;_&&_.length!==0&&_.forEach(p=>{if(p.materialName===void 0||p.propertyName===void 0||p.targetValue===void 0)return;let m=[];e.scene.traverse(v=>{if(v.material){let y=v.material;Array.isArray(y)?m.push(...y.filter(P=>(P.name===p.materialName||P.name===p.materialName+" (Outline)")&&m.indexOf(P)===-1)):y.name===p.materialName&&m.indexOf(y)===-1&&m.push(y)}});let M=p.propertyName;m.forEach(v=>{if(M==="_MainTex_ST"){let P=new ue(p.targetValue[0],p.targetValue[1]),b=new ue(p.targetValue[2],p.targetValue[3]);b.y=1-b.y-P.y,g.addBind(new y0({material:v,scale:P,offset:b}));return}let y=Vb[M];if(y){g.addBind(new _0({material:v,type:y,targetValue:new Ae().fromArray(p.targetValue),targetAlpha:p.targetValue[3]}));return}console.warn(M+" is not supported")})}),o.registerExpression(g)}))),o})}};o_.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};var Wb=o_;var lp=class Uo{constructor(e,t){this._firstPersonOnlyLayer=Uo.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=Uo.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new Uo(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=Uo.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=Uo.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(i=>{i.meshes.forEach(s=>{i.type==="firstPersonOnly"?(s.layers.set(this._firstPersonOnlyLayer),s.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):i.type==="thirdPersonOnly"?(s.layers.set(this._thirdPersonOnlyLayer),s.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):i.type==="auto"&&this._createHeadlessModel(s)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,i,s){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){let a=e[o],l=e[o+1],c=e[o+2],u=t[a],h=i[a];if(u[0]>0&&s.includes(h[0])||u[1]>0&&s.includes(h[1])||u[2]>0&&s.includes(h[2])||u[3]>0&&s.includes(h[3]))continue;let d=t[l],f=i[l];if(d[0]>0&&s.includes(f[0])||d[1]>0&&s.includes(f[1])||d[2]>0&&s.includes(f[2])||d[3]>0&&s.includes(f[3]))continue;let g=t[c],_=i[c];g[0]>0&&s.includes(_[0])||g[1]>0&&s.includes(_[1])||g[2]>0&&s.includes(_[2])||g[3]>0&&s.includes(_[3])||(e[r++]=a,e[r++]=l,e[r++]=c)}return r}_createErasedMesh(e,t){let i=new Mo(e.geometry.clone(),e.material);i.name=`${e.name}(erase)`,i.frustumCulled=e.frustumCulled,i.layers.set(this._firstPersonOnlyLayer);let s=i.geometry,r=s.getAttribute("skinIndex"),o=r instanceof ka?[]:r.array,a=[];for(let _=0;_<o.length;_+=4)a.push([o[_],o[_+1],o[_+2],o[_+3]]);let l=s.getAttribute("skinWeight"),c=l instanceof ka?[]:l.array,u=[];for(let _=0;_<c.length;_+=4)u.push([c[_],c[_+1],c[_+2],c[_+3]]);let h=s.getIndex();if(!h)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(h.array),f=this._excludeTriangles(d,u,a,t),g=[];for(let _=0;_<f;_++)g[_]=d[_];return s.setIndex(g),e.onBeforeRender&&(i.onBeforeRender=e.onBeforeRender),i.bind(new Ni(e.skeleton.bones,e.skeleton.boneInverses),new ke),i}_createHeadlessModelForSkinnedMesh(e,t){let i=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&i.push(o)}),!i.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let s=this._createErasedMesh(t,i);e.add(s)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new xe;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(i=>i.type==="SkinnedMesh").forEach(i=>{let s=i;this._createHeadlessModelForSkinnedMesh(t,s)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};lp.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;lp.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var v0=lp,Xb=new Set(["1.0","1.0-beta"]),Yb=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(n){this.parser=n}afterRoot(n){return Mt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e!==null){if(e===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");n.userData.vrmFirstPerson=yield this._import(n,e)}})}_import(n,e){return Mt(this,null,function*(){if(e==null)return null;let t=yield this._v1Import(n,e);if(t)return t;let i=yield this._v0Import(n,e);return i||null})}_v1Import(n,e){return Mt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!Xb.has(a))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.firstPerson,c=[],u=yield m0(n);return Array.from(u.entries()).forEach(([h,d])=>{var f,g;let _=(f=l?.meshAnnotations)==null?void 0:f.find(p=>p.node===h);c.push({meshes:d,type:(g=_?.type)!=null?g:"auto"})}),new v0(e,c)})}_v0Import(n,e){return Mt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.firstPerson;if(!r)return null;let o=[],a=yield m0(n);return Array.from(a.entries()).forEach(([l,c])=>{let u=i.nodes[l],h=r.meshAnnotations?r.meshAnnotations.find(d=>d.mesh===u.mesh):void 0;o.push({meshes:c,type:this._convertV0FlagToV1Type(h?.firstPersonFlag)})}),new v0(e,o)})}_convertV0FlagToV1Type(n){return n==="FirstPersonOnly"?"firstPersonOnly":n==="ThirdPersonOnly"?"thirdPersonOnly":n==="Both"?"both":"auto"}};var M0=new E,E0=new E,$b=new Me,w0=class extends xe{constructor(n){super(),this.vrmHumanoid=n,this._boneAxesMap=new Map,Object.values(n.humanBones).forEach(e=>{let t=new kc(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(n=>{n.geometry.dispose(),n.material.dispose()})}updateMatrixWorld(n){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(M0,$b,E0);let i=M0.set(.1,.1,.1).divide(E0);t.matrix.copy(e.node.matrixWorld).scale(i)}),super.updateMatrixWorld(n)}},Bf=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"];var qb={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"};function l_(n){return n.invert?n.invert():n.inverse(),n}var Mr=new E,Er=new Me,ip=class{constructor(n){this.humanBones=n,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);i&&(Mr.copy(i.position),Er.copy(i.quaternion),n[t]={position:Mr.toArray(),rotation:Er.toArray()})}),n}getPose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);if(!i)return;Mr.set(0,0,0),Er.identity();let s=this.restPose[t];s?.position&&Mr.fromArray(s.position).negate(),s?.rotation&&l_(Er.fromArray(s.rotation)),Mr.add(i.position),Er.premultiply(i.quaternion),n[t]={position:Mr.toArray(),rotation:Er.toArray()}}),n}setPose(n){Object.entries(n).forEach(([e,t])=>{let i=e,s=this.getBoneNode(i);if(!s)return;let r=this.restPose[i];r&&(t?.position&&(s.position.fromArray(t.position),r.position&&s.position.add(Mr.fromArray(r.position))),t?.rotation&&(s.quaternion.fromArray(t.rotation),r.rotation&&s.quaternion.multiply(Er.fromArray(r.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([n,e])=>{let t=this.getBoneNode(n);t&&(e?.position&&t.position.fromArray(e.position),e?.rotation&&t.quaternion.fromArray(e.rotation))})}getBone(n){var e;return(e=this.humanBones[n])!=null?e:void 0}getBoneNode(n){var e,t;return(t=(e=this.humanBones[n])==null?void 0:e.node)!=null?t:null}},Vf=new E,Zb=new Me,jb=new E,b0=class c_ extends ip{static _setupTransforms(e){let t=new St;t.name="VRMHumanoidRig";let i={},s={},r={},o={};Bf.forEach(l=>{var c;let u=e.getBoneNode(l);if(u){let h=new E,d=new Me;u.updateWorldMatrix(!0,!1),u.matrixWorld.decompose(h,d,Vf),i[l]=h,s[l]=d,r[l]=u.quaternion.clone();let f=new Me;(c=u.parent)==null||c.matrixWorld.decompose(Vf,f,Vf),o[l]=f}});let a={};return Bf.forEach(l=>{var c;let u=e.getBoneNode(l);if(u){let h=i[l],d=l,f;for(;f==null&&(d=qb[d],d!=null);)f=i[d];let g=new St;g.name="Normalized_"+u.name,(d?(c=a[d])==null?void 0:c.node:t).add(g),g.position.copy(h),f&&g.position.sub(f),a[l]={node:g}}}),{rigBones:a,root:t,parentWorldRotations:o,boneRotations:r}}constructor(e){let{rigBones:t,root:i,parentWorldRotations:s,boneRotations:r}=c_._setupTransforms(e);super(t),this.original=e,this.root=i,this._parentWorldRotations=s,this._boneRotations=r}update(){Bf.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let i=this.getBoneNode(e),s=this._parentWorldRotations[e],r=Zb.copy(s).invert(),o=this._boneRotations[e];if(t.quaternion.copy(i.quaternion).multiply(s).premultiply(r).multiply(o),e==="hips"){let a=i.getWorldPosition(jb);t.parent.updateWorldMatrix(!0,!1);let l=t.parent.matrixWorld,c=a.applyMatrix4(l.invert());t.position.copy(c)}}})}},T0=class u_{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){var i;this.autoUpdateHumanBones=(i=t?.autoUpdateHumanBones)!=null?i:!0,this._rawHumanBones=new ip(e),this._normalizedHumanBones=new b0(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new ip(e.humanBones),this._normalizedHumanBones=new b0(this._rawHumanBones),this}clone(){return new u_(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},Kb={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},Jb=new Set(["1.0","1.0-beta"]),S0={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},Qb=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e?.helperRoot,this.autoUpdateHumanBones=e?.autoUpdateHumanBones}afterRoot(n){return Mt(this,null,function*(){n.userData.vrmHumanoid=yield this._import(n)})}_import(n){return Mt(this,null,function*(){let e=yield this._v1Import(n);if(e)return e;let t=yield this._v0Import(n);return t||null})}_v1Import(n){return Mt(this,null,function*(){var e,t;let i=this.parser.json;if(!(((e=i.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let r=(t=i.extensions)==null?void 0:t.VRMC_vrm;if(!r)return null;let o=r.specVersion;if(!Jb.has(o))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${o}"`),null;let a=r.humanoid;if(!a)return null;let l=a.humanBones.leftThumbIntermediate!=null||a.humanBones.rightThumbIntermediate!=null,c={};a.humanBones!=null&&(yield Promise.all(Object.entries(a.humanBones).map(h=>Mt(this,[h],function*([d,f]){let g=d,_=f.node;if(l){let m=S0[g];m!=null&&(g=m)}let p=yield this.parser.getDependency("node",_);if(p==null){console.warn(`A glTF node bound to the humanoid bone ${g} (index = ${_}) does not exist`);return}c[g]={node:p}}))));let u=new T0(this._ensureRequiredBonesExist(c),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(u.normalizedHumanBonesRoot),this.helperRoot){let h=new w0(u);this.helperRoot.add(h),h.renderOrder=this.helperRoot.renderOrder}return u})}_v0Import(n){return Mt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.humanoid;if(!s)return null;let r={};s.humanBones!=null&&(yield Promise.all(s.humanBones.map(a=>Mt(this,null,function*(){let l=a.bone,c=a.node;if(l==null||c==null)return;if(c<0){console.warn(`A glTF node index for the humanoid bone ${l} is negative (${c}), ignoring this bone.`);return}let u=yield this.parser.getDependency("node",c);if(u==null){console.warn(`A glTF node bound to the humanoid bone ${l} (index = ${c}) does not exist`);return}let h=S0[l],d=h??l;if(r[d]!=null){console.warn(`Multiple bone entries for ${d} detected (index = ${c}), ignoring duplicated entries.`);return}r[d]={node:u}}))));let o=new T0(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(o.normalizedHumanBonesRoot),this.helperRoot){let a=new w0(o);this.helperRoot.add(a),a.renderOrder=this.helperRoot.renderOrder}return o})}_ensureRequiredBonesExist(n){let e=Object.values(Kb).filter(t=>n[t]==null);if(e.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${e.join(", ")}`);return n}},R0=class extends st{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new $e(new Float32Array(195),3),this.setAttribute("position",this._attrPos),this._attrIndex=new $e(new Uint16Array(189),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,n=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let n=0;n<64;n++){let e=n/63*this._currentTheta;this._attrPos.setXYZ(n+1,this._currentRadius*Math.sin(e),0,this._currentRadius*Math.cos(e))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<63;n++)this._attrIndex.setXYZ(n*3,0,n+1,n+2);this._attrIndex.needsUpdate=!0}},eT=class extends st{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new E,this._currentTail=new E,this._attrPos=new $e(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new $e(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Zc=new Me,A0=new Me,Xa=new E,C0=new E,P0=Math.sqrt(2)/2,tT=new Me(0,0,-P0,P0),nT=new E(0,1,0),iT=class extends xe{constructor(n){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=n;{let e=new R0;e.radius=.5;let t=new Ct({color:65280,transparent:!0,opacity:.5,side:yt,depthTest:!1,depthWrite:!1});this._meshPitch=new ze(e,t),this.add(this._meshPitch)}{let e=new R0;e.radius=.5;let t=new Ct({color:16711680,transparent:!0,opacity:.5,side:yt,depthTest:!1,depthWrite:!1});this._meshYaw=new ze(e,t),this.add(this._meshYaw)}{let e=new eT;e.radius=.1;let t=new xn({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new Wn(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(n){let e=mt.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=e,this._meshYaw.geometry.update();let t=mt.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=t,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(Xa),this.vrmLookAt.getLookAtWorldQuaternion(Zc),Zc.multiply(this.vrmLookAt.getFaceFrontQuaternion(A0)),this._meshYaw.position.copy(Xa),this._meshYaw.quaternion.copy(Zc),this._meshPitch.position.copy(Xa),this._meshPitch.quaternion.copy(Zc),this._meshPitch.quaternion.multiply(A0.setFromAxisAngle(nT,e)),this._meshPitch.quaternion.multiply(tT);let{target:i,autoUpdate:s}=this.vrmLookAt;i!=null&&s&&(i.getWorldPosition(C0).sub(Xa),this._lineTarget.geometry.tail.copy(C0),this._lineTarget.geometry.update(),this._lineTarget.position.copy(Xa)),super.updateMatrixWorld(n)}},sT=new E,rT=new E;function sp(n,e){return n.matrixWorld.decompose(sT,e,rT),e}function Qc(n){return[Math.atan2(-n.z,n.x),Math.atan2(n.y,Math.sqrt(n.x*n.x+n.z*n.z))]}function I0(n){let e=Math.round(n/2/Math.PI);return n-2*Math.PI*e}var L0=new E(0,0,1),oT=new E,aT=new E,lT=new E,cT=new Me,zf=new Me,N0=new Me,uT=new Me,Gf=new Xt,h_=class d_{constructor(e,t){this.offsetFromHeadBone=new E,this.autoUpdate=!0,this.faceFront=new E(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new Me)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new Xt)}getEuler(e){return e.set(mt.DEG2RAD*this._pitch,mt.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new d_(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return sp(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(L0)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,i]=Qc(this.faceFront);return Gf.set(0,.5*Math.PI+t,i,"YZX"),e.setFromEuler(Gf).premultiply(uT.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(zf),this.getFaceFrontQuaternion(N0),e.copy(L0).applyQuaternion(zf).applyQuaternion(N0).applyEuler(this.getEuler(Gf))}lookAt(e){let t=cT.copy(this._restHeadWorldQuaternion).multiply(l_(this.getLookAtWorldQuaternion(zf))),i=this.getLookAtWorldPosition(aT),s=lT.copy(e).sub(i).applyQuaternion(t).normalize(),[r,o]=Qc(this.faceFront),[a,l]=Qc(s),c=I0(a-r),u=I0(o-l);this._yaw=mt.RAD2DEG*c,this._pitch=mt.RAD2DEG*u,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(oT)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};h_.EULER_ORDER="YXZ";var hT=h_,dT=new E(0,0,1),Ui=new Me,Io=new Me,ai=new Xt(0,0,0,"YXZ"),eu=class{constructor(n,e,t,i,s){this.humanoid=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s,this.faceFront=new E(0,0,1),this._restQuatLeftEye=new Me,this._restQuatRightEye=new Me,this._restLeftEyeParentWorldQuat=new Me,this._restRightEyeParentWorldQuat=new Me;let r=this.humanoid.getRawBoneNode("leftEye"),o=this.humanoid.getRawBoneNode("rightEye");r&&(this._restQuatLeftEye.copy(r.quaternion),sp(r.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),sp(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(n,e){let t=this.humanoid.getRawBoneNode("leftEye"),i=this.humanoid.getRawBoneNode("rightEye"),s=this.humanoid.getNormalizedBoneNode("leftEye"),r=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?ai.x=-mt.DEG2RAD*this.rangeMapVerticalDown.map(-e):ai.x=mt.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?ai.y=-mt.DEG2RAD*this.rangeMapHorizontalInner.map(-n):ai.y=mt.DEG2RAD*this.rangeMapHorizontalOuter.map(n),Ui.setFromEuler(ai),this._getWorldFaceFrontQuat(Io),s.quaternion.copy(Io).multiply(Ui).multiply(Io.invert()),Ui.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(s.quaternion).multiply(Ui).premultiply(Ui.invert()).multiply(this._restQuatLeftEye)),i&&(e<0?ai.x=-mt.DEG2RAD*this.rangeMapVerticalDown.map(-e):ai.x=mt.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?ai.y=-mt.DEG2RAD*this.rangeMapHorizontalOuter.map(-n):ai.y=mt.DEG2RAD*this.rangeMapHorizontalInner.map(n),Ui.setFromEuler(ai),this._getWorldFaceFrontQuat(Io),r.quaternion.copy(Io).multiply(Ui).multiply(Io.invert()),Ui.copy(this._restRightEyeParentWorldQuat),i.quaternion.copy(r.quaternion).multiply(Ui).premultiply(Ui.invert()).multiply(this._restQuatRightEye))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=mt.RAD2DEG*n.y,t=mt.RAD2DEG*n.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(n){if(this.faceFront.distanceToSquared(dT)<.01)return n.identity();let[e,t]=Qc(this.faceFront);return ai.set(0,.5*Math.PI+e,t,"YZX"),n.setFromEuler(ai)}};eu.type="bone";var rp=class{constructor(n,e,t,i,s){this.expressions=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s}applyYawPitch(n,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),n<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-n))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(n)))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=mt.RAD2DEG*n.y,t=mt.RAD2DEG*n.x;this.applyYawPitch(e,t)}};rp.type="expression";var U0=class{constructor(n,e){this.inputMaxValue=n,this.outputScale=e}map(n){return this.outputScale*e_(n/this.inputMaxValue)}},fT=new Set(["1.0","1.0-beta"]),jc=.01,pT=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e?.helperRoot}afterRoot(n){return Mt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e===null)return;if(e===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");let t=n.userData.vrmExpressionManager;if(t!==null){if(t===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");n.userData.vrmLookAt=yield this._import(n,e,t)}})}_import(n,e,t){return Mt(this,null,function*(){if(e==null||t==null)return null;let i=yield this._v1Import(n,e,t);if(i)return i;let s=yield this._v0Import(n,e,t);return s||null})}_v1Import(n,e,t){return Mt(this,null,function*(){var i,s,r;let o=this.parser.json;if(!(((i=o.extensionsUsed)==null?void 0:i.indexOf("VRMC_vrm"))!==-1))return null;let l=(s=o.extensions)==null?void 0:s.VRMC_vrm;if(!l)return null;let c=l.specVersion;if(!fT.has(c))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${c}"`),null;let u=l.lookAt;if(!u)return null;let h=u.type==="expression"?1:10,d=this._v1ImportRangeMap(u.rangeMapHorizontalInner,h),f=this._v1ImportRangeMap(u.rangeMapHorizontalOuter,h),g=this._v1ImportRangeMap(u.rangeMapVerticalDown,h),_=this._v1ImportRangeMap(u.rangeMapVerticalUp,h),p;u.type==="expression"?p=new rp(t,d,f,g,_):p=new eu(e,d,f,g,_);let m=this._importLookAt(e,p);return m.offsetFromHeadBone.fromArray((r=u.offsetFromHeadBone)!=null?r:[0,.06,0]),m})}_v1ImportRangeMap(n,e){var t,i;let s=(t=n?.inputMaxValue)!=null?t:90,r=(i=n?.outputScale)!=null?i:e;return s<jc&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),s=jc),new U0(s,r)}_v0Import(n,e,t){return Mt(this,null,function*(){var i,s,r,o;let l=(i=this.parser.json.extensions)==null?void 0:i.VRM;if(!l)return null;let c=l.firstPerson;if(!c)return null;let u=c.lookAtTypeName==="BlendShape"?1:10,h=this._v0ImportDegreeMap(c.lookAtHorizontalInner,u),d=this._v0ImportDegreeMap(c.lookAtHorizontalOuter,u),f=this._v0ImportDegreeMap(c.lookAtVerticalDown,u),g=this._v0ImportDegreeMap(c.lookAtVerticalUp,u),_;c.lookAtTypeName==="BlendShape"?_=new rp(t,h,d,f,g):_=new eu(e,h,d,f,g);let p=this._importLookAt(e,_);return c.firstPersonBoneOffset?p.offsetFromHeadBone.set((s=c.firstPersonBoneOffset.x)!=null?s:0,(r=c.firstPersonBoneOffset.y)!=null?r:.06,-((o=c.firstPersonBoneOffset.z)!=null?o:0)):p.offsetFromHeadBone.set(0,.06,0),p.faceFront.set(0,0,-1),_ instanceof eu&&_.faceFront.set(0,0,-1),p})}_v0ImportDegreeMap(n,e){var t,i;let s=n?.curve;JSON.stringify(s)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let r=(t=n?.xRange)!=null?t:90,o=(i=n?.yRange)!=null?i:e;return r<jc&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),r=jc),new U0(r,o)}_importLookAt(n,e){let t=new hT(n,e);if(this.helperRoot){let i=new iT(t);this.helperRoot.add(i),i.renderOrder=this.helperRoot.renderOrder}return t}};function mT(n,e){return typeof n!="string"||n===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(n)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(n)||/^data:.*,.*$/i.test(n)||/^blob:.*$/i.test(n)?n:e+n)}var gT=new Set(["1.0","1.0-beta"]),_T=class{get name(){return"VRMMetaLoaderPlugin"}constructor(n,e){var t,i,s;this.parser=n,this.needThumbnailImage=(t=e?.needThumbnailImage)!=null?t:!1,this.acceptLicenseUrls=(i=e?.acceptLicenseUrls)!=null?i:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(s=e?.acceptV0Meta)!=null?s:!0}afterRoot(n){return Mt(this,null,function*(){n.userData.vrmMeta=yield this._import(n)})}_import(n){return Mt(this,null,function*(){let e=yield this._v1Import(n);if(e!=null)return e;let t=yield this._v0Import(n);return t??null})}_v1Import(n){return Mt(this,null,function*(){var e,t,i;let s=this.parser.json;if(!(((e=s.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let o=(t=s.extensions)==null?void 0:t.VRMC_vrm;if(o==null)return null;let a=o.specVersion;if(!gT.has(a))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.meta;if(!l)return null;let c=l.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(c))throw new Error(`VRMMetaLoaderPlugin: The license url "${c}" is not accepted`);let h;return this.needThumbnailImage&&l.thumbnailImage!=null&&(h=(i=yield this._extractGLTFImage(l.thumbnailImage))!=null?i:void 0),{metaVersion:"1",name:l.name,version:l.version,authors:l.authors,copyrightInformation:l.copyrightInformation,contactInformation:l.contactInformation,references:l.references,thirdPartyLicenses:l.thirdPartyLicenses,thumbnailImage:h,licenseUrl:l.licenseUrl,avatarPermission:l.avatarPermission,allowExcessivelyViolentUsage:l.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:l.allowExcessivelySexualUsage,commercialUsage:l.commercialUsage,allowPoliticalOrReligiousUsage:l.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:l.allowAntisocialOrHateUsage,creditNotation:l.creditNotation,allowRedistribution:l.allowRedistribution,modification:l.modification,otherLicenseUrl:l.otherLicenseUrl}})}_v0Import(n){return Mt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.meta;if(!s)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let r;return this.needThumbnailImage&&s.texture!=null&&s.texture!==-1&&(r=yield this.parser.getDependency("texture",s.texture)),{metaVersion:"0",allowedUserName:s.allowedUserName,author:s.author,commercialUssageName:s.commercialUssageName,contactInformation:s.contactInformation,licenseName:s.licenseName,otherLicenseUrl:s.otherLicenseUrl,otherPermissionUrl:s.otherPermissionUrl,reference:s.reference,sexualUssageName:s.sexualUssageName,texture:r??void 0,title:s.title,version:s.version,violentUssageName:s.violentUssageName}})}_extractGLTFImage(n){return Mt(this,null,function*(){var e;let i=(e=this.parser.json.images)==null?void 0:e[n];if(i==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image doesn't exist`),null;let s=i.uri;if(i.bufferView!=null){let o=yield this.parser.getDependency("bufferView",i.bufferView),a=new Blob([o],{type:i.mimeType});s=URL.createObjectURL(a)}return s==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new Oa().loadAsync(mT(s,this.parser.options.path)).catch(o=>(console.error(o),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},xT=class{constructor(n){this.scene=n.scene,this.meta=n.meta,this.humanoid=n.humanoid,this.expressionManager=n.expressionManager,this.firstPerson=n.firstPerson,this.lookAt=n.lookAt}update(n){this.humanoid.update(),this.lookAt&&this.lookAt.update(n),this.expressionManager&&this.expressionManager.update()}};var yT=class extends xT{constructor(n){super(n),this.materials=n.materials,this.springBoneManager=n.springBoneManager,this.nodeConstraintManager=n.nodeConstraintManager}update(n){super.update(n),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(n),this.materials&&this.materials.forEach(e=>{e.update&&e.update(n)})}},vT=Object.defineProperty,D0=Object.getOwnPropertySymbols,MT=Object.prototype.hasOwnProperty,ET=Object.prototype.propertyIsEnumerable,O0=(n,e,t)=>e in n?vT(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,H0=(n,e)=>{for(var t in e||(e={}))MT.call(e,t)&&O0(n,t,e[t]);if(D0)for(var t of D0(e))ET.call(e,t)&&O0(n,t,e[t]);return n},Tr=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),wT={"":3e3,srgb:3001};function bT(n,e){parseInt("170",10)>=152?n.colorSpace=e:n.encoding=wT[e]}var TT=class{get pending(){return Promise.all(this._pendings)}constructor(n,e){this._parser=n,this._materialParams=e,this._pendings=[]}assignPrimitive(n,e){e!=null&&(this._materialParams[n]=e)}assignColor(n,e,t){if(e!=null){let i=new Ae().fromArray(e);t&&i.convertSRGBToLinear(),this._materialParams[n]=i}}assignTexture(n,e,t){return Tr(this,null,function*(){let i=Tr(this,null,function*(){if(e!=null){let s=yield this._parser.assignTexture(this._materialParams,n,e);if(s==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}t&&bT(s,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(n,e,t){return Tr(this,null,function*(){return this.assignTexture(n,e!=null?{index:e}:void 0,t)})}},ST=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,RT=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#include <alphatest_pars_fragment>

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#include <normal_pars_fragment>

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

    mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

      vec3 q0 = dFdx( eye_pos.xyz );
      vec3 q1 = dFdy( eye_pos.xyz );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = surf_norm;

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

      return mat3( T * scale, B * scale, N );

    }

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

  #ifdef FLAT_SHADED

    vec3 fdx = dFdx( vViewPosition );
    vec3 fdy = dFdy( vViewPosition );
    vec3 normal = normalize( cross( fdx, fdy ) );

  #else

    vec3 normal = normalize( vNormal );

    #ifdef DOUBLE_SIDED

      normal *= faceDirection;

    #endif

  #endif

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn[0] *= faceDirection;
      tbn[1] *= faceDirection;

    #endif

  #endif

  #ifdef USE_CLEARCOAT_NORMALMAP

    #ifdef USE_TANGENT

      mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn2[0] *= faceDirection;
      tbn2[1] *= faceDirection;

    #endif

  #endif

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: pre-r151
  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      normal = normal * faceDirection;

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: pre-r151
  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #else
        getPointLightInfo( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS
    #if THREE_VRM_THREE_REVISION >= 144
      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0
      SpotLightShadow spotLightShadow;
      #endif
    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #else
        getSpotLightInfo( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord
      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif THREE_VRM_THREE_REVISION >= 144
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

    DirectionalLight directionalLight;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow directionalLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

      directionalLight = directionalLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #else
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, rimLightingMixFactor );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,AT={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},k0={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},CT={3e3:"",3001:"srgb"};function Wf(n){return parseInt("170",10)>=152?n.colorSpace:CT[n.encoding]}var PT=class extends Pn{constructor(n={}){var e;super({vertexShader:ST,fragmentShader:RT}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=Vc,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=AT.None,this._outlineWidthMode=k0.None,this._isOutline=!1,n.transparentWithZWrite&&(n.depthWrite=!0),delete n.transparentWithZWrite,n.fog=!0,n.lights=!0,n.clipping=!0,this.uniforms=Va.merge([Ee.common,Ee.normalmap,Ee.emissivemap,Ee.fog,Ee.lights,{litFactor:{value:new Ae(1,1,1)},mapUvTransform:{value:new Je},colorAlpha:{value:1},normalMapUvTransform:{value:new Je},shadeColorFactor:{value:new Ae(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new Je},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new Je},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new Ae(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new Je},parametricRimColorFactor:{value:new Ae(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new Je},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new Ae(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new Je},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new Je},outlineWidthFactor:{value:0},outlineColorFactor:{value:new Ae(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new Je},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=n.uniforms)!=null?e:{}]),this.setValues(n),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,i])=>`${t}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${Wf(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${Wf(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${Wf(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{let i=parseInt("170",10),s=Object.entries(H0(H0({},this._generateDefines()),this.defines)).filter(([r,o])=>!!o).map(([r,o])=>`#define ${r} ${o}`).join(`
`)+`
`;t.vertexShader=s+t.vertexShader,t.fragmentShader=s+t.fragmentShader,i<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(n){this.uniforms.litFactor.value=n}get map(){return this.uniforms.map.value}set map(n){this.uniforms.map.value=n}get normalMap(){return this.uniforms.normalMap.value}set normalMap(n){this.uniforms.normalMap.value=n}get normalScale(){return this.uniforms.normalScale.value}set normalScale(n){this.uniforms.normalScale.value=n}get emissive(){return this.uniforms.emissive.value}set emissive(n){this.uniforms.emissive.value=n}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(n){this.uniforms.emissiveIntensity.value=n}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(n){this.uniforms.emissiveMap.value=n}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(n){this.uniforms.shadeColorFactor.value=n}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(n){this.uniforms.shadeMultiplyTexture.value=n}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(n){this.uniforms.shadingShiftFactor.value=n}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(n){this.uniforms.shadingShiftTexture.value=n}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(n){this.uniforms.shadingShiftTextureScale.value=n}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(n){this.uniforms.shadingToonyFactor.value=n}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(n){this.uniforms.giEqualizationFactor.value=n}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(n){this.uniforms.matcapFactor.value=n}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(n){this.uniforms.matcapTexture.value=n}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(n){this.uniforms.parametricRimColorFactor.value=n}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(n){this.uniforms.rimMultiplyTexture.value=n}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(n){this.uniforms.rimLightingMixFactor.value=n}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(n){this.uniforms.parametricRimFresnelPowerFactor.value=n}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(n){this.uniforms.parametricRimLiftFactor.value=n}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(n){this.uniforms.outlineWidthMultiplyTexture.value=n}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(n){this.uniforms.outlineWidthFactor.value=n}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(n){this.uniforms.outlineColorFactor.value=n}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(n){this.uniforms.outlineLightingMixFactor.value=n}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(n){this.uniforms.uvAnimationMaskTexture.value=n}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(n){this.uniforms.uvAnimationScrollXOffset.value=n}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(n){this.uniforms.uvAnimationScrollYOffset.value=n}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(n){this.uniforms.uvAnimationRotationPhase.value=n}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(n){this._ignoreVertexColor=n,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(n){this._v0CompatShade=n,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(n){this._debugMode=n,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(n){this._outlineWidthMode=n,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(n){this._isOutline=n,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(n){this._uploadUniformsWorkaround(),this._updateUVAnimation(n)}copy(n){return super.copy(n),this.map=n.map,this.normalMap=n.normalMap,this.emissiveMap=n.emissiveMap,this.shadeMultiplyTexture=n.shadeMultiplyTexture,this.shadingShiftTexture=n.shadingShiftTexture,this.matcapTexture=n.matcapTexture,this.rimMultiplyTexture=n.rimMultiplyTexture,this.outlineWidthMultiplyTexture=n.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=n.uvAnimationMaskTexture,this.normalMapType=n.normalMapType,this.uvAnimationScrollXSpeedFactor=n.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=n.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=n.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=n.ignoreVertexColor,this.v0CompatShade=n.v0CompatShade,this.debugMode=n.debugMode,this.outlineWidthMode=n.outlineWidthMode,this.isOutline=n.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(n){this.uniforms.uvAnimationScrollXOffset.value+=n*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=n*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=n*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let n=parseInt("170",10),e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:n,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===k0.ScreenCoordinates}}_updateTextureMatrix(n,e){n.value&&(n.value.matrixAutoUpdate&&n.value.updateMatrix(),e.value.copy(n.value.matrix))}},IT=new Set(["1.0","1.0-beta"]),f_=class tu{get name(){return tu.EXTENSION_NAME}constructor(e,t={}){var i,s,r,o;this.parser=e,this.materialType=(i=t.materialType)!=null?i:PT,this.renderOrderOffset=(s=t.renderOrderOffset)!=null?s:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(o=t.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return Tr(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return Tr(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let i=this._getMToonExtension(e);return i?this._extendMaterialParams(i,t):null}loadMesh(e){return Tr(this,null,function*(){var t;let i=this.parser,r=(t=i.json.meshes)==null?void 0:t[e];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let o=r.primitives,a=yield i.loadMesh(e);if(o.length===1){let l=a,c=o[0].material;c!=null&&this._setupPrimitive(l,c)}else{let l=a;for(let c=0;c<o.length;c++){let u=l.children[c],h=o[c].material;h!=null&&this._setupPrimitive(u,h)}}return a})}_removeUnlitExtensionIfMToonExists(){let i=this.parser.json.materials;i?.map((s,r)=>{var o;this._getMToonExtension(r)&&((o=s.extensions)!=null&&o.KHR_materials_unlit)&&delete s.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[tu.EXTENSION_NAME];if(a==null)return;let l=a.specVersion;if(!IT.has(l)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${tu.EXTENSION_NAME} specVersion "${l}"`);return}return a}_extendMaterialParams(e,t){return Tr(this,null,function*(){var i;delete t.metalness,delete t.roughness;let s=new TT(this.parser,t);s.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),s.assignColor("shadeColorFactor",e.shadeColorFactor),s.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),s.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),s.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),s.assignPrimitive("shadingShiftTextureScale",(i=e.shadingShiftTexture)==null?void 0:i.scale),s.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),s.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),s.assignColor("matcapFactor",e.matcapFactor),s.assignTexture("matcapTexture",e.matcapTexture,!0),s.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),s.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),s.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),s.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),s.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),s.assignPrimitive("outlineWidthMode",e.outlineWidthMode),s.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),s.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),s.assignColor("outlineColorFactor",e.outlineColorFactor),s.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),s.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),s.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),s.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),s.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),s.assignPrimitive("v0CompatShade",this.v0CompatShade),s.assignPrimitive("debugMode",this.debugMode),yield s.pending})}_setupPrimitive(e,t){let i=this._getMToonExtension(t);if(i){let s=this._parseRenderOrder(i);e.renderOrder=s+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof bn)||!this._shouldGenerateOutline(t))return;e.material=[t];let i=t.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=jt,e.material.push(i);let s=e.geometry,r=s.index?s.index.count:s.attributes.position.count/3;s.addGroup(0,r,0),s.addGroup(0,r,1)}_addToMaterialSet(e){let t=e.material,i=new Set;Array.isArray(t)?t.forEach(s=>i.add(s)):i.add(t);for(let s of i)this._mToonMaterialSet.add(s)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!=null?t:0)}};f_.EXTENSION_NAME="VRMC_materials_mtoon";var LT=f_,NT=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),p_=class op{get name(){return op.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return NT(this,null,function*(){let i=this._getHDREmissiveMultiplierExtension(e);if(i==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let s=i.emissiveMultiplier;t.emissiveIntensity=s})}_getHDREmissiveMultiplierExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[op.EXTENSION_NAME];if(a!=null)return a}};p_.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";var UT=p_,DT=Object.defineProperty,OT=Object.defineProperties,HT=Object.getOwnPropertyDescriptors,F0=Object.getOwnPropertySymbols,kT=Object.prototype.hasOwnProperty,FT=Object.prototype.propertyIsEnumerable,B0=(n,e,t)=>e in n?DT(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Di=(n,e)=>{for(var t in e||(e={}))kT.call(e,t)&&B0(n,t,e[t]);if(F0)for(var t of F0(e))FT.call(e,t)&&B0(n,t,e[t]);return n},V0=(n,e)=>OT(n,HT(e)),BT=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())});function Lo(n){return Math.pow(n,2.2)}var VT=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(n){var e;this.parser=n,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=(e=t.extensionsUsed)!=null?e:[],t.extensionsUsed.indexOf("KHR_texture_transform")===-1&&t.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return BT(this,null,function*(){var n;let e=this.parser.json,t=(n=e.extensions)==null?void 0:n.VRM,i=t?.materialProperties;i&&(this._populateRenderQueueMap(i),i.forEach((s,r)=>{var o,a;let l=(o=e.materials)==null?void 0:o[r];if(l==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${r}] of glTF but the material doesn't exist`);return}if(s.shader==="VRM/MToon"){let c=this._parseV0MToonProperties(s,l);e.materials[r]=c}else if((a=s.shader)!=null&&a.startsWith("VRM/Unlit")){let c=this._parseV0UnlitProperties(s,l);e.materials[r]=c}else s.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${s.shader}`)}))})}_parseV0MToonProperties(n,e){var t,i,s,r,o,a,l,c,u,h,d,f,g,_,p,m,M,v,y,P,b,A,C,T,w,N,O,L,U,B,k,$,W,ie,te,fe,Pe,Qe,K,ae,we,me,Ie,Ke,Ze,dt,J,he,D,Fe,ce,Ne,ve,je,Le;let I=(i=(t=n.keywordMap)==null?void 0:t._ALPHABLEND_ON)!=null?i:!1,Y=((s=n.floatProperties)==null?void 0:s._ZWrite)===1&&I,Q=this._v0ParseRenderQueue(n),oe=(o=(r=n.keywordMap)==null?void 0:r._ALPHATEST_ON)!=null?o:!1,ee=I?"BLEND":oe?"MASK":"OPAQUE",Be=oe?(l=(a=n.floatProperties)==null?void 0:a._Cutoff)!=null?l:.5:void 0,De=((u=(c=n.floatProperties)==null?void 0:c._CullMode)!=null?u:2)===0,at=this._portTextureTransform(n),pe=((d=(h=n.vectorProperties)==null?void 0:h._Color)!=null?d:[1,1,1,1]).map((G,_e)=>_e===3?G:Lo(G)),Oe=(f=n.textureProperties)==null?void 0:f._MainTex,nt=Oe!=null?{index:Oe,extensions:Di({},at)}:void 0,ot=(_=(g=n.floatProperties)==null?void 0:g._BumpScale)!=null?_:1,He=(p=n.textureProperties)==null?void 0:p._BumpMap,_t=He!=null?{index:He,scale:ot,extensions:Di({},at)}:void 0,ut=((M=(m=n.vectorProperties)==null?void 0:m._EmissionColor)!=null?M:[0,0,0,1]).map(Lo),Rt=(v=n.textureProperties)==null?void 0:v._EmissionMap,V=Rt!=null?{index:Rt,extensions:Di({},at)}:void 0,Se=((P=(y=n.vectorProperties)==null?void 0:y._ShadeColor)!=null?P:[.97,.81,.86,1]).map(Lo),j=(b=n.textureProperties)==null?void 0:b._ShadeTexture,se=j!=null?{index:j,extensions:Di({},at)}:void 0,Re=(C=(A=n.floatProperties)==null?void 0:A._ShadeShift)!=null?C:0,be=(w=(T=n.floatProperties)==null?void 0:T._ShadeToony)!=null?w:.9;be=mt.lerp(be,1,.5+.5*Re),Re=-Re-(1-be);let lt=(O=(N=n.floatProperties)==null?void 0:N._IndirectLightIntensity)!=null?O:.1,Bt=lt?1-lt:void 0,qt=(L=n.textureProperties)==null?void 0:L._SphereAdd,Et=qt!=null?[1,1,1]:void 0,Fn=qt!=null?{index:qt}:void 0,ui=(B=(U=n.floatProperties)==null?void 0:U._RimLightingMix)!=null?B:0,ea=(k=n.textureProperties)==null?void 0:k._RimTexture,Ml=ea!=null?{index:ea,extensions:Di({},at)}:void 0,Wi=((W=($=n.vectorProperties)==null?void 0:$._RimColor)!=null?W:[0,0,0,1]).map(Lo),ta=(te=(ie=n.floatProperties)==null?void 0:ie._RimFresnelPower)!=null?te:1,El=(Pe=(fe=n.floatProperties)==null?void 0:fe._RimLift)!=null?Pe:0,wl=["none","worldCoordinates","screenCoordinates"][(K=(Qe=n.floatProperties)==null?void 0:Qe._OutlineWidthMode)!=null?K:0],Ts=(we=(ae=n.floatProperties)==null?void 0:ae._OutlineWidth)!=null?we:0;Ts=.01*Ts;let na=(me=n.textureProperties)==null?void 0:me._OutlineWidthTexture,Or=na!=null?{index:na,extensions:Di({},at)}:void 0,bl=((Ke=(Ie=n.vectorProperties)==null?void 0:Ie._OutlineColor)!=null?Ke:[0,0,0]).map(Lo),Xu=((dt=(Ze=n.floatProperties)==null?void 0:Ze._OutlineColorMode)!=null?dt:0)===1?(he=(J=n.floatProperties)==null?void 0:J._OutlineLightingMix)!=null?he:1:0,Tl=(D=n.textureProperties)==null?void 0:D._UvAnimMaskTexture,Yu=Tl!=null?{index:Tl,extensions:Di({},at)}:void 0,R=(ce=(Fe=n.floatProperties)==null?void 0:Fe._UvAnimScrollX)!=null?ce:0,z=(ve=(Ne=n.floatProperties)==null?void 0:Ne._UvAnimScrollY)!=null?ve:0;z!=null&&(z=-z);let q=(Le=(je=n.floatProperties)==null?void 0:je._UvAnimRotation)!=null?Le:0,Z={specVersion:"1.0",transparentWithZWrite:Y,renderQueueOffsetNumber:Q,shadeColorFactor:Se,shadeMultiplyTexture:se,shadingShiftFactor:Re,shadingToonyFactor:be,giEqualizationFactor:Bt,matcapFactor:Et,matcapTexture:Fn,rimLightingMixFactor:ui,rimMultiplyTexture:Ml,parametricRimColorFactor:Wi,parametricRimFresnelPowerFactor:ta,parametricRimLiftFactor:El,outlineWidthMode:wl,outlineWidthFactor:Ts,outlineWidthMultiplyTexture:Or,outlineColorFactor:bl,outlineLightingMixFactor:Xu,uvAnimationMaskTexture:Yu,uvAnimationScrollXSpeedFactor:R,uvAnimationScrollYSpeedFactor:z,uvAnimationRotationSpeedFactor:q};return V0(Di({},e),{pbrMetallicRoughness:{baseColorFactor:pe,baseColorTexture:nt},normalTexture:_t,emissiveTexture:V,emissiveFactor:ut,alphaMode:ee,alphaCutoff:Be,doubleSided:De,extensions:{VRMC_materials_mtoon:Z}})}_parseV0UnlitProperties(n,e){var t,i,s,r,o;let a=n.shader==="VRM/UnlitTransparentZWrite",l=n.shader==="VRM/UnlitTransparent"||a,c=this._v0ParseRenderQueue(n),u=n.shader==="VRM/UnlitCutout",h=l?"BLEND":u?"MASK":"OPAQUE",d=u?(i=(t=n.floatProperties)==null?void 0:t._Cutoff)!=null?i:.5:void 0,f=this._portTextureTransform(n),g=((r=(s=n.vectorProperties)==null?void 0:s._Color)!=null?r:[1,1,1,1]).map(Lo),_=(o=n.textureProperties)==null?void 0:o._MainTex,p=_!=null?{index:_,extensions:Di({},f)}:void 0,m={specVersion:"1.0",transparentWithZWrite:a,renderQueueOffsetNumber:c,shadeColorFactor:g,shadeMultiplyTexture:p};return V0(Di({},e),{pbrMetallicRoughness:{baseColorFactor:g,baseColorTexture:p},alphaMode:h,alphaCutoff:d,extensions:{VRMC_materials_mtoon:m}})}_portTextureTransform(n){var e,t,i,s,r;let o=(e=n.vectorProperties)==null?void 0:e._MainTex;if(o==null)return{};let a=[(t=o?.[0])!=null?t:0,(i=o?.[1])!=null?i:0],l=[(s=o?.[2])!=null?s:1,(r=o?.[3])!=null?r:1];return a[1]=1-l[1]-a[1],{KHR_texture_transform:{offset:a,scale:l}}}_v0ParseRenderQueue(n){var e,t;let i=n.shader==="VRM/UnlitTransparentZWrite",s=((e=n.keywordMap)==null?void 0:e._ALPHABLEND_ON)!=null||n.shader==="VRM/UnlitTransparent"||i,r=((t=n.floatProperties)==null?void 0:t._ZWrite)===1||i,o=0;if(s){let a=n.renderQueue;a!=null&&(r?o=this._renderQueueMapTransparentZWrite.get(a):o=this._renderQueueMapTransparent.get(a))}return o}_populateRenderQueueMap(n){let e=new Set,t=new Set;n.forEach(i=>{var s,r;let o=i.shader==="VRM/UnlitTransparentZWrite",a=((s=i.keywordMap)==null?void 0:s._ALPHABLEND_ON)!=null||i.shader==="VRM/UnlitTransparent"||o,l=((r=i.floatProperties)==null?void 0:r._ZWrite)===1||o;if(a){let c=i.renderQueue;c!=null&&(l?t.add(c):e.add(c))}}),e.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${e.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(e).sort().forEach((i,s)=>{let r=Math.min(Math.max(s-e.size+1,-9),0);this._renderQueueMapTransparent.set(i,r)}),Array.from(t).sort().forEach((i,s)=>{let r=Math.min(Math.max(s,0),9);this._renderQueueMapTransparentZWrite.set(i,r)})}},z0=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),$s=new E,Xf=class extends xe{constructor(n){super(),this._attrPosition=new $e(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage($g);let e=new st;e.setAttribute("position",this._attrPosition);let t=new xn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Bs(e,t),this.add(this._line),this.constraint=n}updateMatrixWorld(n){$s.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,$s.x,$s.y,$s.z),this.constraint.source&&$s.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,$s.x,$s.y,$s.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(n)}};function G0(n,e){return e.set(n.elements[12],n.elements[13],n.elements[14])}var zT=new E,GT=new E;function WT(n,e){return n.decompose(zT,e,GT),e}function ru(n){return n.invert?n.invert():n.inverse(),n}var cp=class{constructor(n,e){this.destination=n,this.source=e,this.weight=1}},XT=new E,YT=new E,$T=new E,qT=new Me,ZT=new Me,jT=new Me,KT=class extends cp{get aimAxis(){return this._aimAxis}set aimAxis(n){this._aimAxis=n,this._v3AimAxis.set(n==="PositiveX"?1:n==="NegativeX"?-1:0,n==="PositiveY"?1:n==="NegativeY"?-1:0,n==="PositiveZ"?1:n==="NegativeZ"?-1:0)}get dependencies(){let n=new Set([this.source]);return this.destination.parent&&n.add(this.destination.parent),n}constructor(n,e){super(n,e),this._aimAxis="PositiveX",this._v3AimAxis=new E(1,0,0),this._dstRestQuat=new Me}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let n=qT.identity(),e=ZT.identity();this.destination.parent&&(WT(this.destination.parent.matrixWorld,n),ru(e.copy(n)));let t=XT.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(n),i=G0(this.source.matrixWorld,YT).sub(G0(this.destination.matrixWorld,$T)).normalize(),s=jT.setFromUnitVectors(t,i).premultiply(e).multiply(n).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(s,this.weight)}};function JT(n,e){let t=[n],i=n.parent;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}var QT=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(n){this._constraints.add(n);let e=this._objectConstraintsMap.get(n.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(n.destination,e)),e.add(n)}deleteConstraint(n){this._constraints.delete(n),this._objectConstraintsMap.get(n.destination).delete(n)}setInitState(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.setInitState())}update(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.update())}_processConstraint(n,e,t,i){if(t.has(n))return;if(e.has(n))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(n);let s=n.dependencies;for(let r of s)JT(r,o=>{let a=this._objectConstraintsMap.get(o);if(a)for(let l of a)this._processConstraint(l,e,t,i)});i(n),t.add(n)}},eS=new Me,tS=new Me,nS=class extends cp{get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._dstRestQuat=new Me,this._invSrcRestQuat=new Me}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),ru(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let n=eS.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=tS.copy(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},iS=new E,sS=new Me,rS=new Me,oS=class extends cp{get rollAxis(){return this._rollAxis}set rollAxis(n){this._rollAxis=n,this._v3RollAxis.set(n==="X"?1:0,n==="Y"?1:0,n==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._rollAxis="X",this._v3RollAxis=new E(1,0,0),this._dstRestQuat=new Me,this._invDstRestQuat=new Me,this._invSrcRestQuatMulDstRestQuat=new Me}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),ru(this._invDstRestQuat.copy(this._dstRestQuat)),ru(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let n=sS.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=iS.copy(this._v3RollAxis).applyQuaternion(n),i=rS.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}},aS=new Set(["1.0","1.0-beta"]),m_=class qa{get name(){return qa.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return z0(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return z0(this,null,function*(){var t;let i=this.parser.json;if(!(((t=i.extensionsUsed)==null?void 0:t.indexOf(qa.EXTENSION_NAME))!==-1))return null;let r=new QT,o=yield this.parser.getDependencies("node");return o.forEach((a,l)=>{var c;let u=i.nodes[l],h=(c=u?.extensions)==null?void 0:c[qa.EXTENSION_NAME];if(h==null)return;let d=h.specVersion;if(!aS.has(d)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${qa.EXTENSION_NAME} specVersion "${d}"`);return}let f=h.constraint;if(f.roll!=null){let g=this._importRollConstraint(a,o,f.roll);r.addConstraint(g)}else if(f.aim!=null){let g=this._importAimConstraint(a,o,f.aim);r.addConstraint(g)}else if(f.rotation!=null){let g=this._importRotationConstraint(a,o,f.rotation);r.addConstraint(g)}}),e.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,i){let{source:s,rollAxis:r,weight:o}=i,a=t[s],l=new oS(e,a);if(r!=null&&(l.rollAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new Xf(l);this.helperRoot.add(c)}return l}_importAimConstraint(e,t,i){let{source:s,aimAxis:r,weight:o}=i,a=t[s],l=new KT(e,a);if(r!=null&&(l.aimAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new Xf(l);this.helperRoot.add(c)}return l}_importRotationConstraint(e,t,i){let{source:s,weight:r}=i,o=t[s],a=new nS(e,o);if(r!=null&&(a.weight=r),this.helperRoot){let l=new Xf(a);this.helperRoot.add(l)}return a}};m_.EXTENSION_NAME="VRMC_node_constraint";var lS=m_,Kc=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),up=class{},Yf=new E,wr=new E,g_=class extends up{get type(){return"capsule"}constructor(n){var e,t,i,s;super(),this.offset=(e=n?.offset)!=null?e:new E(0,0,0),this.tail=(t=n?.tail)!=null?t:new E(0,0,0),this.radius=(i=n?.radius)!=null?i:0,this.inside=(s=n?.inside)!=null?s:!1}calculateCollision(n,e,t,i){Yf.setFromMatrixPosition(n),wr.subVectors(this.tail,this.offset).applyMatrix4(n),wr.sub(Yf);let s=wr.lengthSq();i.copy(e).sub(Yf);let r=wr.dot(i);r<=0||(s<=r||wr.multiplyScalar(r/s),i.sub(wr));let o=i.length(),a=this.inside?this.radius-t-o:o-t-this.radius;return a<0&&(i.multiplyScalar(1/o),this.inside&&i.negate()),a}},$f=new E,W0=new Je,__=class extends up{get type(){return"plane"}constructor(n){var e,t;super(),this.offset=(e=n?.offset)!=null?e:new E(0,0,0),this.normal=(t=n?.normal)!=null?t:new E(0,0,1)}calculateCollision(n,e,t,i){i.setFromMatrixPosition(n),i.negate().add(e),W0.getNormalMatrix(n),$f.copy(this.normal).applyNormalMatrix(W0).normalize();let s=i.dot($f)-t;return i.copy($f),s}},cS=new E,x_=class extends up{get type(){return"sphere"}constructor(n){var e,t,i;super(),this.offset=(e=n?.offset)!=null?e:new E(0,0,0),this.radius=(t=n?.radius)!=null?t:0,this.inside=(i=n?.inside)!=null?i:!1}calculateCollision(n,e,t,i){i.subVectors(e,cS.setFromMatrixPosition(n));let s=i.length(),r=this.inside?this.radius-t-s:s-t-this.radius;return r<0&&(i.multiplyScalar(1/s),this.inside&&i.negate()),r}},Oi=new E,uS=class extends st{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._currentTail=new E,this._shape=n,this._attrPos=new $e(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new $e(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0);let t=Oi.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(t)>1e-10&&(this._currentTail.copy(t),n=!0),n&&this._buildPosition()}_buildPosition(){Oi.copy(this._currentTail).sub(this._currentOffset);let n=Oi.length()/this._currentRadius;for(let i=0;i<=16;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(i,-Math.sin(s),-Math.cos(s),0),this._attrPos.setXYZ(17+i,n+Math.sin(s),Math.cos(s),0),this._attrPos.setXYZ(34+i,-Math.sin(s),0,-Math.cos(s)),this._attrPos.setXYZ(51+i,n+Math.sin(s),0,Math.cos(s))}for(let i=0;i<32;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(68+i,0,Math.sin(s),Math.cos(s)),this._attrPos.setXYZ(100+i,n,Math.sin(s),Math.cos(s))}let e=Math.atan2(Oi.y,Math.sqrt(Oi.x*Oi.x+Oi.z*Oi.z)),t=-Math.atan2(Oi.z,Oi.x);this.rotateZ(e),this.rotateY(t),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<34;n++){let e=(n+1)%34;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(68+n*2,34+n,34+e)}for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(136+n*2,68+n,68+e),this._attrIndex.setXY(200+n*2,100+n,100+e)}this._attrIndex.needsUpdate=!0}},hS=class extends st{constructor(n){super(),this.worldScale=1,this._currentOffset=new E,this._currentNormal=new E,this._shape=n,this._attrPos=new $e(new Float32Array(18),3),this.setAttribute("position",this._attrPos),this._attrIndex=new $e(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},dS=class extends st{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._shape=n,this._attrPos=new $e(new Float32Array(288),3),this.setAttribute("position",this._attrPos),this._attrIndex=new $e(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.needsUpdate=!0}},fS=new E,qf=class extends xe{constructor(n){if(super(),this.matrixAutoUpdate=!1,this.collider=n,this.collider.shape instanceof x_)this._geometry=new dS(this.collider.shape);else if(this.collider.shape instanceof g_)this._geometry=new uS(this.collider.shape);else if(this.collider.shape instanceof __)this._geometry=new hS(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new xn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Wn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=fS.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},pS=class extends st{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new E,this._springBone=n,this._attrPos=new $e(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new $e(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},mS=new E,gS=class extends xe{constructor(n){super(),this.matrixAutoUpdate=!1,this.springBone=n,this._geometry=new pS(this.springBone);let e=new xn({color:16776960,depthTest:!1,depthWrite:!1});this._line=new Wn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=mS.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},_S=new E(1,0,0),xS=new E(0,1,0),yS=new E(0,-1,0),Zf=new Me,hp=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new Me,this._totalRotationCache=new Me,this._totalRotationInvCache=new Me}internalPrecalcRotation(n,e){e.equals(yS)?Zf.setFromAxisAngle(_S,Math.PI):Zf.setFromUnitVectors(xS,e),this._totalRotationCache.copy(n).multiply(Zf).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},vS=Math.sqrt(Number.EPSILON),y_=class extends hp{constructor(n){var e,t;super(),this.angle=mt.clamp((e=n?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n?.rotation)!=null?t:new Me}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=Math.cos(this.angle),t=!1;if(n.y<e){t=!0;let i=1-n.y*n.y;if(i<vS)n.x=0,n.z=Math.sqrt(1-e*e);else{let s=Math.sqrt((1-e*e)/i);n.x*=s,n.z*=s}n.y=e}return n.applyQuaternion(this._totalRotationCache),t}},nu=4,Sn=4*nu,MS=class extends st{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new $e(new Float32Array(3*(Sn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new $e(new Uint16Array(2*(Sn+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){let n=Math.cos(this._currentAngle),e=Math.sin(this._currentAngle);for(let t=0;t<Sn;t++){let i=2*Math.PI*(t/Sn);this._attrPos.setXYZ(t,e*Math.cos(i),n,e*Math.sin(i))}this._attrPos.setXYZ(Sn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<Sn;n++){let e=(n+1)%Sn;this._attrIndex.setXY(n*2,n,e)}this._attrIndex.setXY(Sn*2,Sn,0),this._attrIndex.setXY(Sn*2+2,Sn,nu),this._attrIndex.setXY(Sn*2+4,Sn,2*nu),this._attrIndex.setXY(Sn*2+6,Sn,3*nu),this._attrIndex.needsUpdate=!0}},ES=Math.sqrt(Number.EPSILON),v_=class extends hp{constructor(n){var e,t;super(),this.angle=mt.clamp((e=n?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n?.rotation)!=null?t:new Me}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t=n.y*n.y+n.z*n.z;if(t<ES)e=!0,n.set(0,1,0);else{if(n.x!==0){e=!0;let s=1/Math.sqrt(t);n.set(0,n.y*s,n.z*s)}let i=Math.cos(this.angle);if(n.y<i){e=!0;let s=Math.sqrt(1-i*i),r=n.z<0?-1:1;n.y=i,n.z=s*r}}return n.applyQuaternion(this._totalRotationCache),e}},vi=17,wS=class extends st{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new $e(new Float32Array(3*(vi+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new $e(new Uint16Array(2*(vi+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<vi;n++){let e=this._currentAngle*(2*(n/(vi-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}this._attrPos.setXYZ(vi,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<vi-1;n++)this._attrIndex.setXY(n*2,n,n+1);this._attrIndex.setXY(vi*2-2,vi-1,vi),this._attrIndex.setXY(vi*2,vi,0),this._attrIndex.needsUpdate=!0}},X0=Math.sqrt(Number.EPSILON),M_=class extends hp{constructor(n){var e,t,i;super(),this.pitch=mt.clamp((e=n?.pitch)!=null?e:Math.PI,0,Math.PI),this.yaw=mt.clamp((t=n?.yaw)!=null?t:Math.PI/2,0,Math.PI/2),this.rotation=(i=n?.rotation)!=null?i:new Me}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t;n.y<-1+X0?t=Math.PI:Math.abs(n.x)>1-X0?t=0:t=Math.atan2(n.z,n.y);let i=Math.asin(mt.clamp(n.x,-1,1));Math.abs(t)>this.pitch&&(e=!0,t=this.pitch*Math.sign(t)),Math.abs(i)>this.yaw&&(e=!0,i=this.yaw*Math.sign(i));let s=Math.cos(i),r=Math.sin(i);return n.set(r,s*Math.cos(t),s*Math.sin(t)),n.applyQuaternion(this._totalRotationCache),e}},it=17,bS=class extends st{constructor(n){super(),this._limit=n,this._currentPitch=n.pitch,this._currentYaw=n.yaw,this._attrPos=new $e(new Float32Array(3*(it+4*(it-1)+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new $e(new Uint16Array(2*(5*(it-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,n=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<it;n++){let e=this._currentPitch*(2*(n/(it-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}{let n=Math.cos(this._currentYaw),e=Math.sin(this._currentYaw);for(let t=0;t<it-1;t++){let i=this._currentPitch*(2*(t/(it-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(it+t,e,n*s,n*r),this._attrPos.setXYZ(it+2*(it-1)+t,-e,n*s,-n*r)}}{let n=Math.cos(this._currentPitch),e=Math.sin(this._currentPitch);for(let t=0;t<it-1;t++){let i=this._currentYaw*(2*(t/(it-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(it+it-1+t,-r,s*n,s*e),this._attrPos.setXYZ(it+3*(it-1)+t,r,s*n,-s*e)}}this._attrPos.setXYZ(it+4*(it-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<it-1;n++)this._attrIndex.setXY(n*2,n,n+1);for(let n=0;n<4*(it-1);n++){let e=(n+1)%(4*(it-1));this._attrIndex.setXY(2*(it-1+n),it+n,it+e)}this._attrIndex.setXY(2*(5*(it-1)),it+4*(it-1),0),this._attrIndex.setXY(2*(5*(it-1)+1),it+4*(it-1),it-1),this._attrIndex.setXY(2*(5*(it-1)+2),it+4*(it-1),it),this._attrIndex.setXY(2*(5*(it-1)+3),it+4*(it-1),it+(it-1)),this._attrIndex.setXY(2*(5*(it-1)+4),it+4*(it-1),it+2*(it-1)),this._attrIndex.setXY(2*(5*(it-1)+5),it+4*(it-1),it+3*(it-1)),this._attrIndex.needsUpdate=!0}},Y0=new E,$0=new E,jf=class extends xe{constructor(n,e){if(super(),this.matrixAutoUpdate=!1,this.limit=n,this.joint=e,this.limit instanceof y_)this._geometry=new MS(this.limit);else if(this.limit instanceof v_)this._geometry=new wS(this.limit);else if(this.limit instanceof M_)this._geometry=new bS(this.limit);else throw new Error("VRMSpringBoneLimitHelper: Unknown limit type detected");let t=new xn({color:65535,depthTest:!1,depthWrite:!1});this._line=new Wn(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(Y0),$0.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(Y0,this.limit.internalTotalRotationCache,$0),this._geometry.update(),super.updateMatrixWorld(n)}},Kf=class extends St{constructor(n){super(),this.colliderMatrix=new ke,this.shape=n}updateWorldMatrix(n,e){super.updateWorldMatrix(n,e),TS(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};function TS(n,e,t){let i=e.elements;n.copy(e),t&&(n.elements[12]=i[0]*t.x+i[4]*t.y+i[8]*t.z+i[12],n.elements[13]=i[1]*t.x+i[5]*t.y+i[9]*t.z+i[13],n.elements[14]=i[2]*t.x+i[6]*t.y+i[10]*t.z+i[14])}var SS=new ke;function RS(n){return n.invert?n.invert():n.getInverse(SS.copy(n)),n}var AS=class{constructor(n){this._inverseCache=new ke,this._shouldUpdateInverse=!0,this.matrix=n;let e={set:(t,i,s)=>(this._shouldUpdateInverse=!0,t[i]=s,!0)};this._originalElements=n.elements,n.elements=new Proxy(n.elements,e)}get inverse(){return this._shouldUpdateInverse&&(RS(this._inverseCache.copy(this.matrix)),this._shouldUpdateInverse=!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},CS=new E,PS=new E;function IS(n,e){return n.matrixWorld.decompose(CS,e,PS),e}var Jf=new ke,No=new E,Ya=new E,Jc=new Me,Qf=new ke,q0=new ke,$a=new E,br=new E,LS=class{constructor(n,e,t={},i=[]){this._currentTail=new E,this._prevTail=new E,this._boneAxis=new E,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new ke,this._initialLocalRotation=new Me,this._initialLocalChildPosition=new E;var s,r,o,a,l,c;this.bone=n,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(s=t.hitRadius)!=null?s:0,stiffness:(r=t.stiffness)!=null?r:1,gravityPower:(o=t.gravityPower)!=null?o:0,gravityDir:(l=(a=t.gravityDir)==null?void 0:a.clone())!=null?l:new E(0,-1,0),dragForce:(c=t.dragForce)!=null?c:.4},this.limit=null,this.colliderGroups=i}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let n=new Set,e=this.bone.parent;e&&n.add(e);for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++)n.add(this.colliderGroups[t].colliders[i]);return n}get center(){return this._center}set center(n){var e;(e=this._center)!=null&&e.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=n,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new AS(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:Jf}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail)}update(n){var e;if(n<=0)return;this._calcWorldSpaceBoneLength(),Qf.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),q0.copy(Qf).invert(),$a.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?IS(this.bone.parent,Jc):Jc.identity(),Jc.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(Jc,this._boneAxis));let t=Ya.copy(this._boneAxis).transformDirection(Qf);br.copy(this._currentTail).add(No.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(t,this.settings.stiffness*n).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*n),br.sub($a).normalize(),(e=this.limit)==null||e.calculateLimit(br),br.multiplyScalar(this._worldSpaceBoneLength).add($a),this._collision(br),this._prevTail.copy(this._currentTail),this._currentTail.copy(br).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,No.copy(br).applyMatrix4(q0).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(n){var e;for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++){let s=this.colliderGroups[t].colliders[i],r=s.shape.calculateCollision(s.colliderMatrix,n,this.settings.hitRadius,No);r<0&&(n.addScaledVector(No,-r),n.sub($a).normalize(),(e=this.limit)==null||e.calculateLimit(n),n.multiplyScalar(this._worldSpaceBoneLength).add($a))}}_calcWorldSpaceBoneLength(){No.setFromMatrixPosition(this.bone.matrixWorld),this.child?Ya.setFromMatrixPosition(this.child.matrixWorld):(Ya.copy(this._initialLocalChildPosition),Ya.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=No.sub(Ya).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:Jf}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:Jf}};function NS(n,e){let t=[],i=n;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}function ap(n,e){n.children.forEach(t=>{e(t)||ap(t,e)})}function US(n){var e;let t=new Map;for(let i of n){let s=i;do{let r=((e=t.get(s))!=null?e:0)+1;if(r===n.size)return s;t.set(s,r),s=s.parent}while(s!==null)}return null}var Z0=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let n=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(t=>{n.add(t)})}),Array.from(n)}get colliders(){let n=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{n.add(t)})}),Array.from(n)}addJoint(n){this._joints.add(n);let e=this._objectSpringBonesMap.get(n.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(n.bone,e)),e.add(n),this._isSortedJointsDirty=!0}addSpringBone(n){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(n)}deleteJoint(n){this._joints.delete(n),this._objectSpringBonesMap.get(n.bone).delete(n),this._isSortedJointsDirty=!0}deleteSpringBone(n){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(n)}setInitState(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.setInitState()}}reset(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.reset()}}update(n){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.update(n),ap(t.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let n=[],e=new Set,t=new Set,i=new Set;for(let r of this._joints)this._insertJointSort(r,e,t,n,i);this._sortedJoints=n;let s=US(i);this._ancestors=[],s&&(this._ancestors.push(s),ap(s,r=>{var o,a;return((a=(o=this._objectSpringBonesMap.get(r))==null?void 0:o.size)!=null?a:0)>0?!0:(this._ancestors.push(r),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(n,e,t,i,s){if(t.has(n))return;if(e.has(n)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}e.add(n);let r=n.dependencies;for(let o of r){let a=!1,l=null;NS(o,c=>{let u=this._objectSpringBonesMap.get(c);if(u)for(let h of u)a=!0,this._insertJointSort(h,e,t,i,s);else a||(l=c)}),l&&s.add(l)}i.push(n),t.add(n)}_relevantChildrenUpdated(n){var e,t;return((t=(e=this._objectSpringBonesMap.get(n))==null?void 0:e.size)!=null?t:0)>0?!0:(n.updateWorldMatrix(!1,!1),!1)}},j0="VRMC_springBone_extended_collider",ep="VRMC_springBone_limit",DS=new Set(["1.0","1.0-beta"]),OS=new Set(["1.0"]),HS=new Set(["1.0","1.0-draft"]),E_=class Do{get name(){return Do.EXTENSION_NAME}constructor(e,t){var i,s;this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot,this.limitHelperRoot=t?.limitHelperRoot,this.useExtendedColliders=(i=t?.useExtendedColliders)!=null?i:!0,this.useLimits=(s=t?.useLimits)!=null?s:!0}afterRoot(e){return Kc(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return Kc(this,null,function*(){let t=yield this._v1Import(e);if(t!=null)return t;let i=yield this._v0Import(e);return i??null})}_v1Import(e){return Kc(this,null,function*(){var t,i,s,r,o;let a=e.parser.json;if(!(((t=a.extensionsUsed)==null?void 0:t.indexOf(Do.EXTENSION_NAME))!==-1))return null;let c=new Z0,u=yield e.parser.getDependencies("node"),h=(i=a.extensions)==null?void 0:i[Do.EXTENSION_NAME];if(!h)return null;let d=h.specVersion;if(!DS.has(d))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Do.EXTENSION_NAME} specVersion "${d}"`),null;let f=(s=h.colliders)==null?void 0:s.map((_,p)=>{var m,M,v,y,P,b,A,C,T,w,N,O,L,U,B;let k=u[_.node];if(k==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${p} attempted to reference a node #${_.node} but not found. Skipping the collider`),null;let $=_.shape,W=(m=_.extensions)==null?void 0:m[j0];if(this.useExtendedColliders&&W!=null){let ie=W.specVersion;if(!OS.has(ie))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${j0} specVersion "${ie}". Fallbacking to the ${Do.EXTENSION_NAME} definition`);else{let te=W.shape;if(te.sphere)return this._importSphereCollider(k,{offset:new E().fromArray((M=te.sphere.offset)!=null?M:[0,0,0]),radius:(v=te.sphere.radius)!=null?v:0,inside:(y=te.sphere.inside)!=null?y:!1});if(te.capsule)return this._importCapsuleCollider(k,{offset:new E().fromArray((P=te.capsule.offset)!=null?P:[0,0,0]),radius:(b=te.capsule.radius)!=null?b:0,tail:new E().fromArray((A=te.capsule.tail)!=null?A:[0,0,0]),inside:(C=te.capsule.inside)!=null?C:!1});if(te.plane)return this._importPlaneCollider(k,{offset:new E().fromArray((T=te.plane.offset)!=null?T:[0,0,0]),normal:new E().fromArray((w=te.plane.normal)!=null?w:[0,0,1])})}}if($.sphere)return this._importSphereCollider(k,{offset:new E().fromArray((N=$.sphere.offset)!=null?N:[0,0,0]),radius:(O=$.sphere.radius)!=null?O:0,inside:!1});if($.capsule)return this._importCapsuleCollider(k,{offset:new E().fromArray((L=$.capsule.offset)!=null?L:[0,0,0]),radius:(U=$.capsule.radius)!=null?U:0,tail:new E().fromArray((B=$.capsule.tail)!=null?B:[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${p} has no valid shape. Skipping the collider`)}),g=(r=h.colliderGroups)==null?void 0:r.map((_,p)=>{var m;return{colliders:((m=_.colliders)!=null?m:[]).map(v=>{let y=f?.[v];return y??(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${p} attempted to reference a collider #${v} but not found. Skipping the collider`),null)}).filter(v=>v!=null),name:_.name}});return(o=h.springs)==null||o.forEach((_,p)=>{var m;let M=_.joints;if(M==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${p} has no joints. Skipping the spring`);return}let v=(m=_.colliderGroups)==null?void 0:m.map(b=>{let A=g?.[b];return A??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${p} attempted to reference a collider group #${b} but not found. Skipping the collider group`),null)}).filter(b=>b!=null),y=_.center!=null?u[_.center]:void 0,P;M.forEach(b=>{if(P){let A=P.node,C=u[A],T=b.node,w=u[T],N={hitRadius:P.hitRadius,dragForce:P.dragForce,gravityPower:P.gravityPower,stiffness:P.stiffness,gravityDir:P.gravityDir!=null?new E().fromArray(P.gravityDir):void 0},O=this._importJoint(C,w,N,v);y&&(O.center=y);let L=this._tryImportLimitFromSchema(O,P);L&&(O.limit=L),c.addJoint(O)}P=b})}),c.setInitState(),c})}_v0Import(e){return Kc(this,null,function*(){var t,i,s;let r=e.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRM"))!==-1))return null;let a=(i=r.extensions)==null?void 0:i.VRM,l=a?.secondaryAnimation;if(!l)return null;let c=l?.boneGroups;if(!c)return null;let u=new Z0,h=yield e.parser.getDependencies("node"),d=(s=l.colliderGroups)==null?void 0:s.map((f,g)=>{var _;let p=h[f.node];return p==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${g} attempted to reference a node #${f.node} but not found. Skipping the collider group`),null):{colliders:((_=f.colliders)!=null?_:[]).map((M,v)=>{var y,P,b;let A=new E(0,0,0);return M.offset&&A.set((y=M.offset.x)!=null?y:0,(P=M.offset.y)!=null?P:0,M.offset.z?-M.offset.z:0),this._importSphereCollider(p,{offset:A,radius:(b=M.radius)!=null?b:0,inside:!1})})}});return c?.forEach((f,g)=>{let _=f.bones;_&&_.forEach(p=>{var m,M,v,y;let P=h[p];if(P==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${g} attempted to reference a node #${p} but not found. Skipping the node`);return}let b=new E;f.gravityDir?b.set((m=f.gravityDir.x)!=null?m:0,(M=f.gravityDir.y)!=null?M:0,(v=f.gravityDir.z)!=null?v:0):b.set(0,-1,0);let A=f.center!=null?h[f.center]:void 0,C={hitRadius:f.hitRadius,dragForce:f.dragForce,gravityPower:f.gravityPower,stiffness:f.stiffiness,gravityDir:b},T=(y=f.colliderGroups)==null?void 0:y.map(w=>{let N=d?.[w];return N??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} attempted to reference a collider group #${w} but not found. Skipping the collider group`),null)}).filter(w=>w!=null);P.traverse(w=>{var N;let O=(N=w.children[0])!=null?N:null,L=this._importJoint(w,O,C,T);A&&(L.center=A),u.addJoint(L)})})}),e.scene.updateMatrixWorld(),u.setInitState(),u})}_importJoint(e,t,i,s){let r=new LS(e,t,i,s);if(this.jointHelperRoot){let o=new gS(r);this.jointHelperRoot.add(o),o.renderOrder=this.jointHelperRoot.renderOrder}return r}_importSphereCollider(e,t){let i=new x_(t),s=new Kf(i);if(e.add(s),this.colliderHelperRoot){let r=new qf(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importCapsuleCollider(e,t){let i=new g_(t),s=new Kf(i);if(e.add(s),this.colliderHelperRoot){let r=new qf(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importPlaneCollider(e,t){let i=new __(t),s=new Kf(i);if(e.add(s),this.colliderHelperRoot){let r=new qf(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importLimitCone(e,t){let i=new y_(t);if(this.limitHelperRoot){let s=new jf(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitHinge(e,t){let i=new v_(t);if(this.limitHelperRoot){let s=new jf(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitSpherical(e,t){let i=new M_(t);if(this.limitHelperRoot){let s=new jf(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_tryImportLimitFromSchema(e,t){var i,s,r,o;if(!this.useLimits)return;let a=(i=t.extensions)==null?void 0:i[ep];if(a!=null){let l=a.specVersion;if(!HS.has(l))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${ep} specVersion "${l}". Ignoring the limit`);else{l==="1.0-draft"&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${ep}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let c=a.limit;if(c.cone)return this._importLimitCone(e,{angle:c.cone.angle,rotation:new Me().fromArray((s=c.cone.rotation)!=null?s:[0,0,0,1])});if(c.hinge)return this._importLimitHinge(e,{angle:c.hinge.angle,rotation:new Me().fromArray((r=c.hinge.rotation)!=null?r:[0,0,0,1])});if(c.spherical)return this._importLimitSpherical(e,{pitch:c.spherical.pitch,yaw:c.spherical.yaw,rotation:new Me().fromArray((o=c.spherical.rotation)!=null?o:[0,0,0,1])});console.warn("VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit");return}}}};E_.EXTENSION_NAME="VRMC_springBone";var kS=E_,w_=class{get name(){return"VRMLoaderPlugin"}constructor(n,e){var t,i,s,r,o,a,l,c,u,h;this.parser=n;let d=e?.helperRoot,f=e?.autoUpdateHumanBones;this.expressionPlugin=(t=e?.expressionPlugin)!=null?t:new Wb(n),this.firstPersonPlugin=(i=e?.firstPersonPlugin)!=null?i:new Yb(n),this.humanoidPlugin=(s=e?.humanoidPlugin)!=null?s:new Qb(n,{helperRoot:d,autoUpdateHumanBones:f}),this.lookAtPlugin=(r=e?.lookAtPlugin)!=null?r:new pT(n,{helperRoot:d}),this.metaPlugin=(o=e?.metaPlugin)!=null?o:new _T(n),this.mtoonMaterialPlugin=(a=e?.mtoonMaterialPlugin)!=null?a:new LT(n),this.materialsHDREmissiveMultiplierPlugin=(l=e?.materialsHDREmissiveMultiplierPlugin)!=null?l:new UT(n),this.materialsV0CompatPlugin=(c=e?.materialsV0CompatPlugin)!=null?c:new VT(n),this.springBonePlugin=(u=e?.springBonePlugin)!=null?u:new kS(n,{colliderHelperRoot:d,jointHelperRoot:d}),this.nodeConstraintPlugin=(h=e?.nodeConstraintPlugin)!=null?h:new lS(n,{helperRoot:d})}beforeRoot(){return qc(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(n){return qc(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(n)})}getMaterialType(n){let e=this.mtoonMaterialPlugin.getMaterialType(n);return e??null}extendMaterialParams(n,e){return qc(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(n,e),yield this.mtoonMaterialPlugin.extendMaterialParams(n,e)})}afterRoot(n){return qc(this,null,function*(){yield this.metaPlugin.afterRoot(n),yield this.humanoidPlugin.afterRoot(n),yield this.expressionPlugin.afterRoot(n),yield this.lookAtPlugin.afterRoot(n),yield this.firstPersonPlugin.afterRoot(n),yield this.springBonePlugin.afterRoot(n),yield this.nodeConstraintPlugin.afterRoot(n),yield this.mtoonMaterialPlugin.afterRoot(n);let e=n.userData.vrmMeta,t=n.userData.vrmHumanoid;if(e&&t){let i=new yT({scene:n.scene,expressionManager:n.userData.vrmExpressionManager,firstPerson:n.userData.vrmFirstPerson,humanoid:t,lookAt:n.userData.vrmLookAt,meta:e,materials:n.userData.vrmMToonMaterials,springBoneManager:n.userData.vrmSpringBoneManager,nodeConstraintManager:n.userData.vrmNodeConstraintManager});n.userData.vrm=i}})}};function FS(n){let e=new Set;return n.traverse(t=>{if(!t.isMesh)return;let i=t;e.add(i)}),e}function K0(n,e,t){if(e.size===1){let o=e.values().next().value;if(o.weight===1)return n[o.index]}let i=new Float32Array(n[0].count*3),s=0;if(t)s=1;else for(let o of e)s+=o.weight;for(let o of e){let a=n[o.index],l=o.weight/s;for(let c=0;c<a.count;c++)i[c*3+0]+=a.getX(c)*l,i[c*3+1]+=a.getY(c)*l,i[c*3+2]+=a.getZ(c)*l}return new $e(i,3)}function BS(n){var e;let t=FS(n.scene),i=new Map,s=(e=n.expressionManager)==null?void 0:e.expressionMap;if(s!=null)for(let[r,o]of Object.entries(s)){let a=new Set;for(let l of o.binds)if(l instanceof su){if(l.weight!==0)for(let c of l.primitives){let u=i.get(c);u==null&&(u=new Map,i.set(c,u));let h=u.get(r);h==null&&(h=new Set,u.set(r,h)),h.add(l)}a.add(l)}for(let l of a)o.deleteBind(l)}for(let r of t){let o=i.get(r);if(o==null)continue;let a=r.geometry.morphAttributes;r.geometry.morphAttributes={};let l=r.geometry.clone();r.geometry=l;let c=l.morphTargetsRelative,u=a.position!=null,h=a.normal!=null,d={},f={},g=[];if(u||h){u&&(d.position=[]),h&&(d.normal=[]);let _=0;for(let[p,m]of o)u&&(d.position[_]=K0(a.position,m,c)),h&&(d.normal[_]=K0(a.normal,m,c)),s?.[p].addBind(new su({index:_,weight:1,primitives:[r]})),f[p]=_,g.push(0),_++}l.morphAttributes=d,r.morphTargetDictionary=f,r.morphTargetInfluences=g}}function ou(n,e,t){if(n.getComponent)return n.getComponent(e,t);{let i=n.array[e*n.itemSize+t];return n.normalized&&(i=mt.denormalize(i,n.array)),i}}function b_(n,e,t,i){n.setComponent?n.setComponent(e,t,i):(n.normalized&&(i=mt.normalize(i,n.array)),n.array[e*n.itemSize+t]=i)}function VS(n){var e;let t=zS(n),i=new Set;for(let h of t)i.has(h.geometry)&&(h.geometry=qS(h.geometry)),i.add(h.geometry);let s=new Map;for(let h of i){let d=h.getAttribute("skinIndex"),f=(e=s.get(d))!=null?e:new Map;s.set(d,f);let g=h.getAttribute("skinWeight"),_=GS(d,g);f.set(g,_)}let r=new Map;for(let h of t){let d=WS(h,s);r.set(h,d)}let o=[];for(let[h,d]of r){let f=!1;for(let g of o)if(XS(d,g.boneInverseMap)){f=!0,g.meshes.add(h);for(let[p,m]of d)g.boneInverseMap.set(p,m);break}f||o.push({boneInverseMap:d,meshes:new Set([h])})}let a=new Map,l=new tp,c=new tp,u=new tp;for(let h of o){let{boneInverseMap:d,meshes:f}=h,g=Array.from(d.keys()),_=Array.from(d.values()),p=new Ni(g,_),m=c.getOrCreate(p);for(let M of f){let v=M.geometry.getAttribute("skinIndex"),y=l.getOrCreate(v),P=M.skeleton.bones,b=P.map(T=>u.getOrCreate(T)).join(","),A=`${y};${m};${b}`,C=a.get(A);C==null&&(C=v.clone(),YS(C,P,g),a.set(A,C)),M.geometry.setAttribute("skinIndex",C)}for(let M of f)M.bind(p,new ke)}}function zS(n){let e=new Set;return n.traverse(t=>{if(!t.isSkinnedMesh)return;let i=t;e.add(i)}),e}function GS(n,e){let t=new Set;for(let i=0;i<n.count;i++)for(let s=0;s<n.itemSize;s++){let r=ou(n,i,s);ou(e,i,s)!==0&&t.add(r)}return t}function WS(n,e){let t=new Map,i=n.skeleton,s=n.geometry,r=s.getAttribute("skinIndex"),o=s.getAttribute("skinWeight"),a=e.get(r),l=a?.get(o);if(!l)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(let c of l)t.set(i.bones[c],i.boneInverses[c]);return t}function XS(n,e){for(let[t,i]of n.entries()){let s=e.get(t);if(s!=null&&!$S(i,s))return!1}return!0}function YS(n,e,t){let i=new Map;for(let r of e)i.set(r,i.size);let s=new Map;for(let[r,o]of t.entries()){let a=i.get(o);s.set(a,r)}for(let r=0;r<n.count;r++)for(let o=0;o<n.itemSize;o++){let a=ou(n,r,o),l=s.get(a);b_(n,r,o,l)}n.needsUpdate=!0}function $S(n,e,t){if(t=t||1e-4,n.elements.length!=e.elements.length)return!1;for(let i=0,s=n.elements.length;i<s;i++)if(Math.abs(n.elements[i]-e.elements[i])>t)return!1;return!0}var tp=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(n){return this._objectIndexMap.get(n)}getOrCreate(n){let e=this._objectIndexMap.get(n);return e==null&&(e=this._index,this._objectIndexMap.set(n,e),this._index++),e}};function qS(n){var e,t,i,s;let r=new st;r.name=n.name,r.setIndex(n.index);for(let[o,a]of Object.entries(n.attributes))r.setAttribute(o,a);for(let[o,a]of Object.entries(n.morphAttributes)){let l=o;r.morphAttributes[l]=a.concat()}r.morphTargetsRelative=n.morphTargetsRelative,r.groups=[];for(let o of n.groups)r.addGroup(o.start,o.count,o.materialIndex);return r.boundingSphere=(t=(e=n.boundingSphere)==null?void 0:e.clone())!=null?t:null,r.boundingBox=(s=(i=n.boundingBox)==null?void 0:i.clone())!=null?s:null,r.drawRange.start=n.drawRange.start,r.drawRange.count=n.drawRange.count,r.userData=n.userData,r}function J0(n){if(Object.values(n).forEach(e=>{e?.isTexture&&e.dispose()}),n.isShaderMaterial){let e=n.uniforms;e&&Object.values(e).forEach(t=>{let i=t.value;i?.isTexture&&i.dispose()})}n.dispose()}function ZS(n){let e=n.geometry;e&&e.dispose();let t=n.skeleton;t&&t.dispose();let i=n.material;i&&(Array.isArray(i)?i.forEach(s=>J0(s)):i&&J0(i))}function jS(n){n.traverse(ZS)}function KS(n,e){var t,i;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");let s=(t=e?.experimentalSameBoneCounts)!=null?t:!1,r=[];n.traverse(l=>{l.type==="SkinnedMesh"&&r.push(l)});let o=new Map,a=0;for(let l of r){let u=l.geometry.getAttribute("skinIndex");if(o.has(u))continue;let h=new Map,d=new Map;for(let f=0;f<u.count;f++)for(let g=0;g<u.itemSize;g++){let _=ou(u,f,g),p=h.get(_);p==null&&(p=h.size,h.set(_,p),d.set(p,_)),b_(u,f,g,p)}u.needsUpdate=!0,o.set(u,d),a=Math.max(a,h.size)}for(let l of r){let u=l.geometry.getAttribute("skinIndex"),h=o.get(u),d=[],f=[],g=s?a:h.size;for(let p=0;p<g;p++){let m=(i=h.get(p))!=null?i:0;d.push(l.skeleton.bones[m]),f.push(l.skeleton.boneInverses[m])}let _=new Ni(d,f);l.bind(_,new ke)}}function JS(n,e){let t=n.position.count,i=new Array(t),s=0,r=e.array;for(let o=0;o<r.length;o++){let a=r[o];i[a]||(i[a]=!0,s++)}return{isVertexUsed:i,vertexCount:t,verticesUsed:s}}function QS(n){let e=[],t=[],i=0;for(let s=0;s<n.length;s++)if(n[s]){let r=i++;e[s]=r,t[r]=s}return{originalIndexNewIndexMap:e,newIndexOriginalIndexMap:t}}function eR(n,e){var t,i,s,r;e.name=n.name,e.morphTargetsRelative=n.morphTargetsRelative,n.groups.forEach(o=>{e.addGroup(o.start,o.count,o.materialIndex)}),e.boundingBox=(i=(t=n.boundingBox)==null?void 0:t.clone())!=null?i:null,e.boundingSphere=(r=(s=n.boundingSphere)==null?void 0:s.clone())!=null?r:null,e.setDrawRange(n.drawRange.start,n.drawRange.count),e.userData=n.userData}function tR(n,e,t){let i=e.array,s=new i.constructor(i.length);for(let r=0;r<i.length;r++){let o=i[r];s[r]=t[o]}n.setIndex(new $e(s,e.itemSize,e.normalized))}function au(n,e,t){let i=n.constructor,s=new i(e.length*t),r=!0;for(let o=0;o<e.length;o++){let l=e[o]*t,c=o*t;for(let u=0;u<t;u++){let h=n[l+u];s[c+u]=h,r=r&&h===0}}return[s,r]}function nR(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n))if(r.isInterleavedBufferAttribute){let o=r,a=o.data,l=(e=t.get(a))!=null?e:[];t.set(a,l),l.push([s,o])}else{let o=r;i.push([s,o])}return[t,i]}function iR(n,e,t){let[i,s]=nR(e);for(let[r,o]of i){let a=r.array,{stride:l}=r,[c,u]=au(a,t,l),h=new ks(c,l);h.setUsage(r.usage);for(let[d,f]of o){let{itemSize:g,offset:_,normalized:p}=f,m=new Fs(h,g,_,p);n.setAttribute(d,m)}}for(let[r,o]of s){let a=o.array,{itemSize:l,normalized:c}=o,[u,h]=au(a,t,l);n.setAttribute(r,new $e(u,l,c))}}function sR(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n)){let o=s;for(let a=0;a<r.length;a++){let l=r[a];if(l.isInterleavedBufferAttribute){let c=l,u=c.data,h=(e=t.get(u))!=null?e:[];t.set(u,h),h.push([o,a,c])}else{let c=l;i.push([o,a,c])}}}return[t,i]}function rR(n,e,t){var i,s;let r=!0,[o,a]=sR(e),l={};for(let[c,u]of o){let h=c.array,{stride:d}=c,[f,g]=au(h,t,d);r=r&&g;let _=new ks(f,d);_.setUsage(c.usage);for(let[p,m,M]of u){let{itemSize:v,offset:y,normalized:P}=M,b=new Fs(_,v,y,P);(i=l[p])!=null||(l[p]=[]),l[p][m]=b}}for(let[c,u,h]of a){let d=h,f=d.array,{itemSize:g,normalized:_}=d,[p,m]=au(f,t,g);r=r&&m,(s=l[c])!=null||(l[c]=[]),l[c][u]=new $e(p,g,_)}n.morphAttributes=r?{}:l}function oR(n){let e=new Map;n.traverse(t=>{if(!t.isMesh)return;let i=t,s=i.geometry,r=s.index;if(r==null)return;let o=e.get(s);if(o!=null){i.geometry=o;return}let{isVertexUsed:a,vertexCount:l,verticesUsed:c}=JS(s.attributes,r);if(c===l)return;let{originalIndexNewIndexMap:u,newIndexOriginalIndexMap:h}=QS(a),d=new st;eR(s,d),e.set(s,d),tR(d,r,u),iR(d,s.attributes,h),rR(d,s.morphAttributes,h),i.geometry=d}),Array.from(e.keys()).forEach(t=>{t.dispose()})}function aR(n){var e;((e=n.meta)==null?void 0:e.metaVersion)==="0"&&(n.scene.rotation.y=Math.PI)}var fs=class{constructor(){}};fs.combineMorphs=BS;fs.combineSkeletons=VS;fs.deepDispose=jS;fs.removeUnnecessaryJoints=KS;fs.removeUnnecessaryVertices=oR;fs.rotateVRM0=aR;var de=n=>document.getElementById(n),Ot=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Hp=600,kp=1440,vu=3,T_=20,Mp=50,On=[{name:"Human",strong:"Balanced; levels up 10% faster",weak:"No special affinity",h:1.75,life:80,xp:1.1,mag:1,phy:1,hp:1,spd:1},{name:"Elf",strong:"+30% spell power, +25% mana",weak:"-15% physical strength",h:1.85,life:400,xp:1,mag:1.3,phy:.85,hp:1,spd:1,ears:"elf"},{name:"Beastkin",strong:"+30% strength, +20% speed",weak:"-20% mana",h:1.9,life:90,xp:1,mag:.8,phy:1.3,hp:1,spd:1.2,ears:"beast"},{name:"Dwarf",strong:"Earth magic and defence; +30% health",weak:"-15% speed",h:1.35,life:250,xp:1,mag:1,phy:1,hp:1.3,spd:.85},{name:"Spiritborn",strong:"One chosen element at +50%",weak:"-30% to the opposite element",h:1.7,life:150,xp:1,mag:1.15,phy:1,hp:1,spd:1,halo:!0}],Es=[{name:"Mage",weapon:"Staff",skills:"Spirit Bolt, Mana Shield",color:5918672,magic:!0},{name:"Swordsman",weapon:"Sword",skills:"Rising Slash, Parry",color:13225688},{name:"Martial Artist",weapon:"Fists",skills:"Iron Palm, Stone Skin",color:13392435},{name:"Elementalist",weapon:"Element",skills:"Element Burst, Element Ward",color:3388314,magic:!0}],pl=[["Fire",16738858],["Water",3842303],["Wind",10481864],["Earth",12619856],["Lightning",15921754]],lR=["Male","Female"],Nn={village:{name:"Village clothes",tint:14734004,note:"Simple linen clothes. No bonus."},traveler:{name:"Traveler's coat",price:60,tint:8021584,acc:"cape",accCol:3103300,note:"+5% move speed",speed:1.05},hunter:{name:"Hunter's leathers",price:120,tint:9068090,acc:"pads",accCol:6964260,note:"+10 max health",hp:10},scholar:{name:"Scholar's robe",price:150,tint:3820678,acc:"robe",accCol:2898544,note:"+10% meditation XP",med:1.1},festival:{name:"Festival silks",price:220,tint:14704762,acc:"sash",accCol:15777856,note:"Villagers like you more (small XP when you greet them)"},sect:{name:"Azure Pine robe",merit:120,tint:6985448,acc:"robe",accCol:15266047,note:"+10% XP from sect missions"}},sn={copper:{name:"Copper ore",tier:"Common",price:4,ore:1},iron:{name:"Iron ore",tier:"Fine",price:10,ore:1},starsilver:{name:"Starsilver",tier:"Rare",price:45,ore:1},dewleaf:{name:"Dewleaf",tier:"Common",price:3},moonpetal:{name:"Moonpetal",tier:"Fine",price:9},emberroot:{name:"Emberroot",tier:"Fine",price:8},silverfern:{name:"Silverfern",tier:"Fine",price:7},berries:{name:"Sweetberries",tier:"Common",price:1,use:"Eat",note:"restores energy"},browncap:{name:"Brown cap mushroom",tier:"Common",price:2,use:"Eat",note:"edible"},redcap:{name:"Red cap mushroom",tier:"Common",price:6,use:"Eat",note:"poisonous! Mira buys them for medicine"},foxcore:{name:"Fox spirit core",tier:"Fine",price:7},tusk:{name:"Goblin tusk",tier:"Common",price:5},healpill:{name:"Healing pill",tier:"Fine",use:"Use",note:"restores all health"},spiritpill:{name:"Spirit-gathering pill",tier:"Rare",use:"Use",note:"a burst of XP"},parcel:{name:"Sealed parcel",tier:""}},W_={Common:"#d8d8d8",Fine:"#7ee08a",Rare:"#7ab8ff",Treasure:"#f1c86a"},vn=[{name:"Copper",jobs:0,lv:1},{name:"Iron",jobs:3,lv:5},{name:"Silver",jobs:8,lv:12},{name:"Gold",jobs:15,lv:22},{name:"Jade",jobs:25,lv:32}],cR=[null,{coins:20,ore:{copper:2}},{coins:40,ore:{copper:3}},{coins:60,ore:{iron:2}},{coins:90,ore:{iron:4}},{coins:150,ore:{iron:3,starsilver:1}}],Cu=[{id:"fox2",board:"guild",rank:0,type:"hunt",target:"fox",need:2,title:"Thin the spirit foxes",text:"Foxes raid the hen houses at the forest edge. Defeat 2 spirit foxes in Whisperpine Forest.",coins:18,xp:40},{id:"dew3",board:"guild",rank:0,type:"gather",target:"dewleaf",need:3,title:"Dewleaf for the herb shop",text:"Bring 3 Dewleaf. It grows beside the forest path. You need a sickle.",coins:15,xp:25},{id:"berry",board:"guild",rank:0,type:"gather",target:"berries",need:6,title:"Sweetberries for the bakery",text:"Pick 6 Sweetberries from the bushes around the village and the forest.",coins:10,xp:15},{id:"cop3",board:"guild",rank:0,type:"gather",target:"copper",need:3,title:"Copper for the smithy",text:"Bring 3 Copper ore from the rocks in the Emberstone Hills, west of the village. Needs a pickaxe and the mining lesson.",coins:22,xp:30},{id:"deliv",board:"guild",rank:0,type:"deliver",need:1,title:"Deliver a parcel",text:"Carry a sealed parcel and hand it over by talking to them.",coins:10,xp:20},{id:"gob4",board:"guild",rank:1,type:"hunt",target:"goblin",need:4,title:"Goblins in the Warren",text:"Goblins from Hollowroot Warren stole grain. Defeat 4 goblins.",coins:40,xp:90},{id:"iron2",board:"guild",rank:1,type:"gather",target:"iron",need:2,title:"Iron from the deep",text:"Bring 2 Iron ore. It is found in the deeper chambers of Hollowroot Warren.",coins:35,xp:50},{id:"moon2",board:"guild",rank:1,type:"gather",target:"moonpetal",need:2,title:"Moonpetals at night",text:"Bring 2 Moonpetals from the shore of Mistveil Lake. They only open after dark.",coins:30,xp:45},{id:"clear",board:"guild",rank:2,type:"clear",need:1,title:"Clear Hollowroot Warren",text:"Reach the deepest chamber and defeat Gnarltooth, the goblin chieftain.",coins:90,xp:220},{id:"s_fox",board:"sect",type:"hunt",target:"fox",need:3,title:"Guard the herb terraces",text:"Spirit foxes dig up the sect herb beds. Defeat 3.",merit:40,xp:60},{id:"s_gob",board:"sect",type:"hunt",target:"goblin",need:5,title:"Temper your blade on goblins",text:"Defeat 5 goblins in Hollowroot Warren.",merit:60,xp:120},{id:"s_iron",board:"sect",type:"gather",target:"iron",need:3,title:"Ore for the sect forge",text:"Bring 3 Iron ore for the sect forge.",merit:50,xp:70},{id:"s_ember",board:"sect",type:"gather",target:"emberroot",need:2,title:"Emberroot for the pill hall",text:"Bring 2 Emberroot from the Emberstone Hills.",merit:35,xp:50}],ci={practice_sword:{name:"Wooden practice sword",kind:"sword",pow:.8,price:15,wood:1},rusty_sword:{name:"Rusty old sword",kind:"sword",pow:1},iron_sword:{name:"Iron longsword",kind:"sword",pow:1.3,price:90},wraps:{name:"Cloth fist wraps",kind:"fist",pow:.9,price:10},gauntlets:{name:"Iron gauntlets",kind:"fist",pow:1.3,price:80},apprentice_staff:{name:"Apprentice's staff",kind:"staff",pow:.85,price:20},oak_staff:{name:"Spirit-oak staff",kind:"staff",pow:1.3,price:95},focus:{name:"Focus crystal",kind:"focus",pow:.9,price:25},spirit_focus:{name:"Spirit crystal",kind:"focus",pow:1.3,price:95}},Pu=["staff","sword","fist","focus"],X_=["apprentice_staff","practice_sword","wraps","focus"],Y_=["oak_staff","iron_sword","gauntlets","spirit_focus"],Mu={sword:"Swordplay",fist:"Fist fighting",magic:"Spellcasting",mining:"Mining",herbalism:"Herbalism",alchemy:"Alchemy",smithing:"Smithing",riding:"Riding",persuasion:"Persuasion",stealth:"Stealth"},Eu=[{name:"the rune stone",x:4,z:-4,lv:1,mult:1,y:.45},{name:"the lake shrine stone",x:51,z:66,lv:5,mult:1.5,y:.3},{name:"the ember vent",x:-48,z:4,lv:10,mult:2,y:.3}],wi={x:-26,z:46},Ep=[["copper",-42,-6],["copper",-47,8],["copper",-50,-18],["copper",-38,-26],["copper",395.5,-4.5],["copper",405.5,3],["iron",394.5,-21],["iron",406,-18.5],["iron",396.5,-50],["starsilver",412,-51],["dewleaf",6.5,40],["dewleaf",-7.5,46],["dewleaf",8.5,57],["dewleaf",-8.5,64],["dewleaf",6,74],["dewleaf",-7,86],["moonpetal",47.2,60],["moonpetal",54,44],["moonpetal",88,75],["moonpetal",70,82.6],["emberroot",-44,2],["emberroot",-53,-10],["emberroot",-41,-15],["silverfern",-15,58],["silverfern",20,66],["silverfern",-30,78]],uR={dewleaf:{leaf:7323482},moonpetal:{leaf:5214058},emberroot:{leaf:9062954},silverfern:{leaf:8038552}};function $_(n){return n.look===void 0&&(n.look=0),n.outfit||(n.outfit="village"),n.wardrobe||(n.wardrobe=["village"]),n.inv||(n.inv={}),n.tools||(n.tools={}),n.skills||(n.skills={}),n.quests||(n.quests=[]),n.merit||(n.merit=0),n.nodes||(n.nodes={}),n.chest||(n.chest={}),n.gear||(n.gear=0),n.liked||(n.liked={}),n.sk||(n.sk={}),n.rel||(n.rel={}),n.keys||(n.keys=[]),n.held||(n.held=[]),n.dead||(n.dead=[]),n.found||(n.found={}),n.bounty||(n.bounty=0),n.charges||(n.charges=[]),n.herd||(n.herd=[{name:"Bramble",sex:"mare",born:n.age-8},{name:"Ash",sex:"stallion",born:n.age-6},{name:"Pip",sex:"foal",born:n.age-.4},{name:"Clover",sex:"mare",born:n.age-5}]),n.horse===!0&&(n.horse="Clover"),n.weapon===void 0&&(n.weapon=X_[n.cls]),n.weapons||(n.weapons=n.weapon?[n.weapon]:[]),n}var Qs=[{name:"Mortal Shell",min:1,max:9,bonus:0},{name:"Awakened Vein",min:10,max:19,bonus:20},{name:"Flowing Core",min:20,max:29,bonus:50},{name:"Radiant Soul",min:30,max:39,bonus:100},{name:"Sky Sovereign",min:40,max:50,bonus:200}],Fi=n=>Qs.reduce((e,t,i)=>n>=t.min?i:e,0),tl=n=>Math.round(40*Math.pow(n,1.45)),Iu=n=>On[n.race].life+Qs.slice(0,Fi(n.level)+1).reduce((e,t)=>e+t.bonus,0),hR=n=>n*n*(3-2*n),wp=n=>n>=T_?1:.5+.5*hR(Math.min(1,Math.max(0,(n-vu)/(T_-vu)))),Fp=n=>On[n.race].h*wp(n.age),Bi=n=>(80+n.level*12)*On[n.race].hp+(n.outfit&&Nn[n.outfit].hp||0),dR=n=>Math.min(12,Math.max(0,(n-60)*.4)),dp="ninefold-life-v1",Bp={get(){try{return JSON.parse(localStorage.getItem(dp))}catch{return null}},set(n){try{localStorage.setItem(dp,JSON.stringify(n))}catch{}},erase(){try{localStorage.removeItem(dp)}catch{}}},x=null,Ut="loading",ps=null,zo=1,qn=!1,nl=!1,Rn=1,Vp=0,Go=matchMedia("(pointer:coarse)").matches,Hn=new _c({antialias:!0,powerPreference:"high-performance"});Hn.setPixelRatio(Math.min(devicePixelRatio,Go?1.5:2));Hn.setSize(innerWidth,innerHeight);Hn.shadowMap.enabled=!0;Hn.shadowMap.type=Yd;Hn.toneMapping=$d;Hn.toneMappingExposure=.9;document.body.prepend(Hn.domElement);var ge=new Sa;ge.fog=new xc(11059416,.0085);var bi=new Qt(60,innerWidth/innerHeight,.05,2e3);addEventListener("resize",()=>{Hn.setSize(innerWidth,innerHeight),bi.aspect=innerWidth/innerHeight,bi.updateProjectionMatrix()});var ll=new Po;ll.scale.setScalar(4e3);ge.add(ll);var Wo=ll.material.uniforms;Wo.turbidity.value=6;Wo.rayleigh.value=1.6;Wo.mieCoefficient.value=.004;Wo.mieDirectionalG.value=.8;var Rr=new Uc(13624319,5925434,.6);ge.add(Rr);var li=new yr(16777215,2.4);li.castShadow=!0;li.shadow.mapSize.set(Go?1536:2048,Go?1536:2048);Object.assign(li.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:300});li.shadow.bias=-4e-4;li.shadow.normalBias=.04;ge.add(li,li.target);var Qa=new yr(10466559,.3);ge.add(Qa);var fR=new vo(Hn),q_=new Sa,wu=new Po;wu.scale.setScalar(100);q_.add(wu);var Za=null,S_=-99,fp=(()=>{let n=new st,e=[];for(let i=0;i<1500;i++){let s=Math.random()*Math.PI*2,r=Math.random()*.95+.05,o=900;e.push(o*Math.cos(s)*Math.sqrt(1-r*r),o*r,o*Math.sin(s)*Math.sqrt(1-r*r))}n.setAttribute("position",new pt(e,3));let t=new Eo(n,new mr({color:16777215,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1}));return ge.add(t),t})(),hu=new ze(new Pt(18,24,12),new Ct({color:15265535,fog:!1}));ge.add(hu);function fn(n,e,t=1,i=!0){let s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d");e(r,n);let o=new wo(s);return o.wrapS=o.wrapT=is,o.repeat.set(t,t),o.anisotropy=Math.min(8,Hn.capabilities.getMaxAnisotropy()),i&&(o.colorSpace=Wt),o}var F=(n=>()=>(n=n*16807%2147483647)/2147483647)(1234);function Vi(n,e,t,i,s){for(let r=0;r<t;r++){let o=s?255:0;n.fillStyle=`rgba(${o},${o},${o},${F()*i})`,n.fillRect(F()*e,F()*e,1+F()*2,1+F()*2)}}var tt={};tt.wood=fn(512,(n,e)=>{n.fillStyle="#7a4e2c",n.fillRect(0,0,e,e);for(let t=0;t<4;t++){let i=t*e/4;n.fillStyle=["#7d512e","#734a29","#82562f","#6f4627"][t],n.fillRect(0,i,e,e/4);for(let s=0;s<40;s++){n.strokeStyle=`rgba(40,20,8,${.1+F()*.2})`,n.lineWidth=.6+F(),n.beginPath();let r=i+F()*e/4;n.moveTo(0,r);for(let o=0;o<=e;o+=16)n.lineTo(o,r+Math.sin(o*.02+s)*2+(F()-.5)*1.5);n.stroke()}n.fillStyle="rgba(20,10,4,.6)",n.fillRect(0,i,e,2);for(let s=0;s<2;s++){let r=F()*e,o=i+10+F()*(e/4-20);n.fillStyle="rgba(45,22,8,.5)",n.beginPath(),n.ellipse(r,o,7,4,0,0,7),n.fill()}}Vi(n,e,4e3,.08,!1)});tt.darkwood=fn(512,(n,e)=>{n.drawImage(tt.wood.image,0,0),n.fillStyle="rgba(25,12,5,.55)",n.fillRect(0,0,e,e)});tt.plaster=fn(512,(n,e)=>{n.fillStyle="#e7dcc4",n.fillRect(0,0,e,e);for(let t=0;t<260;t++)n.fillStyle=`rgba(${150+F()*60},${130+F()*50},${100+F()*40},${F()*.12})`,n.beginPath(),n.arc(F()*e,F()*e,4+F()*30,0,7),n.fill();Vi(n,e,9e3,.09,!1),Vi(n,e,4e3,.1,!0)});tt.stone=fn(512,(n,e)=>{n.fillStyle="#6d6a64",n.fillRect(0,0,e,e);for(let t=0;t<8;t++)for(let i=0;i<6;i++){let s=i*e/6+t%2*e/12,r=t*e/8,o=e/6-6,a=e/8-6,l=95+F()*50;n.fillStyle=`rgb(${l},${l-4},${l-10})`,n.beginPath(),n.roundRect(s+3,r+3,o,a,10),n.fill(),n.fillStyle="rgba(255,255,255,.07)",n.fillRect(s+6,r+5,o-8,4)}Vi(n,e,8e3,.15,!1)});tt.cobble=fn(512,(n,e)=>{n.fillStyle="#5b544b",n.fillRect(0,0,e,e);for(let t=0;t<420;t++){let i=F()*e,s=F()*e,r=10+F()*9,o=95+F()*40;n.fillStyle=`rgb(${o},${o-8},${o-20})`,n.beginPath(),n.ellipse(i,s,r,r*(.7+F()*.3),F()*3,0,7),n.fill(),n.fillStyle="rgba(255,255,255,.05)",n.beginPath(),n.ellipse(i-2,s-3,r*.6,r*.4,0,0,7),n.fill()}Vi(n,e,6e3,.12,!1)},1);tt.roof=fn(512,(n,e)=>{n.fillStyle="#5a2a1c",n.fillRect(0,0,e,e);let t=10,i=8;for(let s=0;s<t;s++)for(let r=0;r<=i;r++){let o=r*e/i-s%2*e/i/2,a=s*e/t,l=e/i-3,c=e/t+8,u=F()*30;n.fillStyle=`rgb(${130+u},${55+u/2},${38+u/3})`,n.beginPath(),n.roundRect(o,a,l,c,[0,0,14,14]),n.fill(),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(o,a+c-4,l,4)}Vi(n,e,6e3,.12,!1)});tt.grass=fn(512,(n,e)=>{n.fillStyle="#4f7a35",n.fillRect(0,0,e,e);for(let t=0;t<400;t++)n.fillStyle=`rgba(${40+F()*50},${90+F()*60},${25+F()*30},${F()*.25})`,n.beginPath(),n.arc(F()*e,F()*e,6+F()*40,0,7),n.fill();for(let t=0;t<14e3;t++){let i=F()*e,s=F()*e;n.strokeStyle=`rgba(${60+F()*80},${110+F()*90},${30+F()*40},${.4+F()*.4})`,n.lineWidth=1,n.beginPath(),n.moveTo(i,s),n.lineTo(i+(F()-.5)*3,s-3-F()*5),n.stroke()}},60);tt.dirt=fn(512,(n,e)=>{n.fillStyle="#8a7152",n.fillRect(0,0,e,e);for(let t=0;t<300;t++)n.fillStyle=`rgba(${90+F()*60},${70+F()*40},${45+F()*30},${F()*.35})`,n.beginPath(),n.arc(F()*e,F()*e,3+F()*25,0,7),n.fill();for(let t=0;t<500;t++){let i=100+F()*80;n.fillStyle=`rgb(${i},${i-10},${i-25})`,n.beginPath(),n.arc(F()*e,F()*e,1+F()*3,0,7),n.fill()}Vi(n,e,8e3,.15,!1)},1);tt.bark=fn(256,(n,e)=>{n.fillStyle="#4a3222",n.fillRect(0,0,e,e);for(let t=0;t<70;t++){n.strokeStyle=`rgba(${20+F()*30},${12+F()*20},6,${.5+F()*.5})`,n.lineWidth=1+F()*3,n.beginPath();let i=F()*e;n.moveTo(i,0);for(let s=0;s<=e;s+=12)n.lineTo(i+Math.sin(s*.05+t)*4,s);n.stroke()}Vi(n,e,3e3,.2,!0)});tt.needles=fn(256,(n,e)=>{n.fillStyle="#1d4a2a",n.fillRect(0,0,e,e);for(let t=0;t<5e3;t++){let i=F()*e,s=F()*e,r=F()*6.3;n.strokeStyle=`rgba(${20+F()*50},${70+F()*80},${30+F()*40},.7)`,n.lineWidth=1,n.beginPath(),n.moveTo(i,s),n.lineTo(i+Math.cos(r)*5,s+Math.sin(r)*5),n.stroke()}});tt.quilt=fn(512,(n,e)=>{let t=["#2f4f8f","#7a2e3a","#c9a14a","#3b6e4f","#e4dccb","#5b3a7a"],s=e/6;for(let r=0;r<6;r++)for(let o=0;o<6;o++)n.fillStyle=t[(r*2+o*3+r*o%2)%t.length],n.fillRect(o*s,r*s,s,s),n.strokeStyle="rgba(255,255,255,.35)",n.setLineDash([4,4]),n.lineWidth=2,n.strokeRect(o*s+5,r*s+5,s-10,s-10),n.setLineDash([]),n.fillStyle="rgba(255,255,255,.18)",n.beginPath(),n.moveTo(o*s+s/2,r*s+12),n.lineTo(o*s+s-12,r*s+s/2),n.lineTo(o*s+s/2,r*s+s-12),n.lineTo(o*s+12,r*s+s/2),n.fill();for(let r=0;r<e;r+=3)n.fillStyle="rgba(0,0,0,.05)",n.fillRect(0,r,e,1),n.fillRect(r,0,1,e)});tt.linen=fn(256,(n,e)=>{n.fillStyle="#efe9dc",n.fillRect(0,0,e,e);for(let t=0;t<e;t+=2)n.fillStyle="rgba(120,100,70,.06)",n.fillRect(0,t,e,1),n.fillRect(t,0,1,e);Vi(n,e,3e3,.05,!1)});tt.rug=fn(512,(n,e)=>{n.fillStyle="#7a2420",n.fillRect(0,0,e,e),n.strokeStyle="#d8b25a",n.lineWidth=14,n.strokeRect(24,24,e-48,e-48),n.strokeStyle="#1f3a5a",n.lineWidth=8,n.strokeRect(52,52,e-104,e-104);for(let t=0;t<5;t++){n.fillStyle=["#d8b25a","#1f3a5a","#e8dcc0"][t%3],n.beginPath();let i=e/2,s=150-t*28;n.moveTo(i,i-s),n.lineTo(i+s,i),n.lineTo(i,i+s),n.lineTo(i-s,i),n.fill()}for(let t=0;t<e;t+=2)n.fillStyle="rgba(0,0,0,.06)",n.fillRect(0,t,e,1);Vi(n,e,6e3,.08,!0)});tt.books=fn(256,(n,e)=>{let t=0;for(;t<e;){let i=8+F()*14;n.fillStyle=`hsl(${F()*360},${30+F()*40}%,${20+F()*25}%)`,n.fillRect(t,0,i,e),n.fillStyle="rgba(230,200,120,.6)",n.fillRect(t+2,e*.2,i-4,3),n.fillRect(t+2,e*.75,i-4,3),t+=i+1}});tt.water=fn(256,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<400;t++){n.strokeStyle=`rgba(255,255,255,${F()*.15})`,n.lineWidth=2,n.beginPath();let i=F()*e,s=F()*e;n.arc(i,s,5+F()*25,0,3),n.stroke()}},8,!1);var R_={};function Z_(n,e){return R_[n]||(R_[n]=e())}var re=n=>new as(Object.assign({roughness:.85},n)),rn=(n,e,t)=>{let i=n.clone();return i.needsUpdate=!0,i.repeat.set(e,t),i},X={wood:re({map:tt.wood,roughness:.7}),darkwood:re({map:tt.darkwood,roughness:.65}),beam:re({map:rn(tt.darkwood,.3,2),roughness:.75}),plaster:re({map:rn(tt.plaster,2,1.2),roughness:.95}),stone:re({map:rn(tt.stone,3,.6),roughness:.95}),roof:re({map:rn(tt.roof,3,2),roughness:.8,side:yt}),floor:re({map:rn(tt.wood,3,3),roughness:.6}),quilt:re({map:tt.quilt,roughness:.95}),linen:re({map:tt.linen,roughness:1}),rug:re({map:tt.rug,roughness:1}),iron:re({color:2763310,metalness:.8,roughness:.45}),brass:re({color:13214026,metalness:.9,roughness:.3}),glass:re({color:2241348,roughness:.1,metalness:.2,emissive:16754784,emissiveIntensity:0}),candle:re({color:15985362,roughness:.6}),flame:new Ct({color:16760928}),bark:re({map:rn(tt.bark,1,3)}),needles:re({map:tt.needles,roughness:.95}),cloth:n=>Z_("cloth"+n,()=>re({color:n,roughness:.95}))},Xo=[];function et(n,e,t,i,s=9,r=0){let o=Math.abs(Math.cos(r))*t+Math.abs(Math.sin(r))*i,a=Math.abs(Math.sin(r))*t+Math.abs(Math.cos(r))*i,l={x0:n-o/2,x1:n+o/2,z0:e-a/2,z1:e+a/2,y1:s};return Xo.push(l),l}function H(n,e,t=0,i=0,s=0,r=ge,o=!0){let a=new ze(n,e);return a.position.set(t,i,s),a.castShadow=o,a.receiveShadow=!0,r.add(a),a}var rt=(n,e,t,i=.03,s=3)=>new $c(n,e,t,s,Math.min(i,n/2-.001,e/2-.001,t/2-.001)),Ve=(n,e,t)=>new _i(n,e,t);function $n(n,e=1){let t=n.attributes.position,i=n.attributes.normal,s=n.attributes.uv;for(let r=0;r<t.count;r++){let o=Math.abs(i.getX(r));Math.abs(i.getY(r))>.5?s.setXY(r,t.getX(r)*e,t.getZ(r)*e):o>.5?s.setXY(r,t.getZ(r)*e,t.getY(r)*e):s.setXY(r,t.getX(r)*e,t.getY(r)*e)}return s.needsUpdate=!0,n}var du=(n,e,t=12)=>{let i=[],s=[[0,0],[1,0],[1,.05],[.7,.08],[.75,.2],[.55,.3],[.6,.7],[.85,.78],[.6,.85],[.7,.93],[.4,1],[0,1.04]];for(let[r,o]of s)i.push(new ue(r*e,o*n));return new Ca(i,t)};{let n=new Ft(600,600,150,150);n.rotateX(-Math.PI/2);let e=n.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getZ(i),o=Math.max(Math.abs(s),Math.abs(r)),a=Math.sin(s*.05)*Math.cos(r*.04)*.8+Math.sin(s*.013+r*.017)*2;a*=Math.min(1,Math.max(0,(o-26)/30)),Math.abs(s)<4&&r>0&&r<90&&(a*=.2),Math.hypot(s-70,r-60)<24&&(a=Math.min(a,0)),e.setY(i,a)}n.computeVertexNormals();let t=H(n,re({map:tt.grass,roughness:1}),0,0,0,ge,!1);t.name="ground"}var Gt=(n,e)=>{if(n>350||n<-350)return 0;let t=Math.max(Math.abs(n),Math.abs(e)),i=Math.sin(n*.05)*Math.cos(e*.04)*.8+Math.sin(n*.013+e*.017)*2;return i*=Math.min(1,Math.max(0,(t-26)/30)),Math.abs(n)<4&&e>0&&e<90&&(i*=.2),Math.hypot(n-70,e-60)<24&&(i=Math.min(i,0)),i};{let n=new xi(19,64);n.rotateX(-Math.PI/2);let e=rn(tt.cobble,9,9);H(n,re({map:e,roughness:.9,color:12102552}),0,.03,0,ge,!1);let t=new Ft(4.2,80,1,40);t.rotateX(-Math.PI/2);let i=t.attributes.position;for(let s=0;s<i.count;s++){let r=i.getZ(s);i.setX(s,i.getX(s)+Math.sin(r*.08)*.8)}H(t,re({map:rn(tt.dirt,1,18),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}),0,.04,56,ge,!1)}var Ko=[],on=(n,e,t,i)=>Ko.push({pos:n,range:e,prompt:t,use:i}),Ur=[],In={windows:[],lanterns:[],candles:[]},$t=new E(-10,0,-9),ms,el=!1,A_,C_,pp;{let n=$t,e=9,t=8,i=3.2,s=.25,r=n.z+t/2,o=new xe;o.position.copy(n),ge.add(o),H($n(Ve(e+.5,.5,t+.5),.8),X.stone,0,0,0,o),H(Ve(e-.1,.06,t-.1),X.floor,0,.28,0,o,!1);let a=(O,L,U,B,k=i,$=.25+k/2)=>{let W=$n(Ve(O,k,s),.5),ie=H(W,X.plaster,L,$,U,o);return ie.rotation.y=B,ie};a(e,0,-t/2,0),a(t,-e/2,0,Math.PI/2),a(t,e/2,0,Math.PI/2),a(e/2-.8,-e/4-.4,t/2,0),a(e/2-.8,e/4+.4,t/2,0),a(1.6,0,t/2,0,.9,.25+i-.45),a(3.2,1.2,1.4,Math.PI/2,i-.3,.25+(i-.3)/2);let l=(O,L,U,B,k,$,W=0)=>{let ie=H(Ve(O,L,U),X.beam,B,k,$,o);return ie.rotation.z=W,ie};for(let O of[-1,1])for(let L of[-1,1])l(.28,i,.28,O*e/2,.25+i/2,L*t/2);l(e+.3,.22,.3,0,.4,t/2+.02),l(e+.3,.22,.3,0,i+.2,t/2+.02),l(e+.3,.22,.3,0,i+.2,-t/2-.02);for(let O of[-1,1])l(.18,i,.18,O*1,.25+i/2,t/2+.06),l(.15,2.2,.15,O*3.2,1.8,t/2+.06,O*.55);for(let[O,L,U]of[[-e/2-.02,-1.5,Math.PI/2],[e/2+.02,-1.8,Math.PI/2],[-2.8,t/2+.02,0]]){let B=new xe;B.position.set(O,1.85,L),B.rotation.y=U,o.add(B);let k=H(Ve(1.1,1,.06),X.glass.clone(),0,0,0,B,!1);In.windows.push(k.material),H(Ve(1.3,.1,.14),X.darkwood,0,.55,0,B),H(Ve(1.3,.1,.2),X.darkwood,0,-.55,.03,B),H(Ve(.08,1.1,.1),X.darkwood,0,0,.02,B),H(Ve(1.1,.06,.1),X.darkwood,0,0,.02,B);for(let $ of[-1,1]){let W=H($n(Ve(.55,1.1,.05),1),X.wood,$*.95,0,.1,B);W.rotation.y=$*.25}}let c=Math.hypot(e/2+.6,1.8)+.1;for(let O of[-1,1]){let L=H(Ve(c,.12,t+1.2),X.roof,O*(e/4+.15),i+.25+.95,0,o);L.rotation.z=-O*Math.atan2(1.8,e/2+.6)}H(Ve(.25,.25,t+1.3),X.beam,0,i+.25+1.85,0,o);for(let O of[-1,1]){let L=new Vs;L.moveTo(-e/2,0),L.lineTo(e/2,0),L.lineTo(0,1.8),L.lineTo(-e/2,0);let U=new _r(L,{depth:.2,bevelEnabled:!1}),B=H(U,X.plaster,0,i+.25,O*(t/2)-(O>0?.2:0),o)}H($n(Ve(.9,2.6,.9),.8),X.stone,e/2-1.2,i+1.6,-t/2+1,o),H(Ve(.6,.06,t-.2),X.darkwood,0,i+.2,0,o);for(let O=-3;O<=3;O++)H(Ve(e-.3,.16,.16),X.darkwood,0,i+.12,O*1.1,o,!1);H(Ve(e-.3,.05,t-.3),X.wood,0,i+.28,0,o,!1),et(n.x,n.z-t/2,e,s),et(n.x-e/2,n.z,s,t),et(n.x+e/2,n.z,s,t),et(n.x-e/4-.4,r,e/2-.8,s),et(n.x+e/4+.4,r,e/2-.8,s),et(n.x+1.2,n.z+1.4,s,3.2);let u=new xe;u.position.set(n.x-.8,.25,r),ge.add(u),ms=new xe,ms.position.x=.8,u.add(ms);for(let O=0;O<6;O++)H($n(Ve(.26,2.3,.08),1),X.wood,-.66+O*.265,1.15,0,ms);for(let O of[.4,1.9])H(Ve(1.5,.08,.03),X.iron,0,O,.055,ms);let h=H(new Xn(.07,.012,8,20),X.brass,.55,1.15,.1,ms);ms.userData.hinge=u,A_=et(n.x,r,1.6,.2,2.4),on(new E(n.x,0,r),2.2,()=>el?"E: Close the door":"E: Open the door",()=>{el=!el,A_.off=el});let d=2.9,f=-2.3,g=new xe;g.position.set(d,.28,f),o.add(g);for(let[O,L,U]of[[-.75,-1.15,1.6],[.75,-1.15,1.6],[-.75,1.15,.95],[.75,1.15,.95]])H(du(U,.07),X.darkwood,O,0,L,g);let _=(O,L,U,B)=>{H(rt(O,L,.06,.02),X.darkwood,0,B,U,g),H(rt(O-.16,L-.16,.04,.02),X.wood,0,B,U+(U<0?.03:-.03),g);for(let k=0;k<4;k++)H(new Ce(.025,.025,L-.25,8),X.darkwood,-O/2+.2+k*(O-.4)/3,B,U+(U<0?.05:-.05),g)};_(1.44,.8,-1.15,1),_(1.44,.4,1.15,.55);for(let O of[-1,1])H(rt(.06,.18,2.3,.02),X.darkwood,O*.72,.32,0,g);H(rt(1.42,.1,2.24,.02),X.wood,0,.28,0,g),H(rt(1.36,.22,2.12,.08,4),X.linen,0,.45,0,g);{let O=new Ft(1.62,1.55,30,30);O.rotateX(-Math.PI/2);let L=O.attributes.position;for(let B=0;B<L.count;B++){let k=L.getX(B),$=L.getZ(B),W=Math.abs(k),ie=.02+Math.sin($*9+k*3)*.008+Math.sin(k*13)*.004;if(W>.68){let te=W-.68;ie-=te*1.4,L.setX(B,Math.sign(k)*(.69+te*.12))}L.setY(B,ie)}O.computeVertexNormals(),H(O,X.quilt,0,.565,.3,g);let U=H(rt(1.42,.05,.22,.02),X.linen,0,.58,-.48,g);U.rotation.x=-.05}for(let O of[-1,1]){let L=new Pt(.3,24,12);L.scale(1,.22,.6);let U=L.attributes.position;for(let k=0;k<U.count;k++){let $=U.getY(k);U.setY(k,$*(1-Math.pow(Math.abs(U.getX(k))/.3,4)*.5))}L.computeVertexNormals();let B=H(L,X.linen,O*.33,.64,-.82,g);B.rotation.x=-.25}let p=new xe;p.position.set(d-1.2,.28,f-.9),o.add(p);for(let[O,L]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])H(du(.55,.03,8),X.darkwood,O,0,L,p);H(rt(.5,.05,.5,.015),X.wood,0,.58,0,p),H(rt(.44,.16,.4,.015),X.wood,0,.47,.02,p),H(new Pt(.015,8,6),X.brass,0,.47,.23,p),H(new Ce(.07,.08,.02,16),X.brass,.08,.61,0,p),H(new Ce(.025,.025,.14,12),X.candle,.08,.69,0,p);let m=H(new Pt(.018,8,6),X.flame,.08,.78,0,p,!1);m.scale.y=2;let M=new un(16756832,0,5,2);M.position.set(d-1.12,1.15,f-.9),o.add(M),In.candles.push({l:M,f:m,base:1.4}),H(rt(.22,.05,.3,.01),X.cloth(5906464),-.1,.625,0,p);let v=H(new Ft(1.8,1.2),X.rug,d-.4,.315,f+1.6,o,!1);v.rotation.x=-Math.PI/2;let y=new xe;y.position.set(e/2-.45,.28,-.2),y.rotation.y=-Math.PI/2,o.add(y),H(rt(1.2,2.1,.6,.03),X.darkwood,0,1.05,0,y);for(let O of[-1,1])H(rt(.54,1.8,.04,.02),X.wood,O*.29,1.1,.31,y),H(new Pt(.025,8,6),X.brass,O*.06,1.1,.34,y);H(rt(1.3,.1,.66,.03),X.darkwood,0,2.12,0,y);let P=new xe;P.position.set(-e/2+.3,.28,-2.6),P.rotation.y=Math.PI/2,o.add(P),H(rt(1.4,2,.35,.02),X.darkwood,0,1,-.05,P);for(let O=0;O<4;O++){H(Ve(1.32,.04,.32),X.wood,0,.15+O*.5,0,P);let L=H(Ve(1.2,.32,.22),re({map:tt.books}),0,.33+O*.5,.02,P)}let b=new xe;b.position.set(-2.4,.28,1.2),o.add(b),H(rt(1.7,.07,1,.02),X.wood,0,.78,0,b);for(let[O,L]of[[-.7,-.38],[.7,-.38],[-.7,.38],[.7,.38]])H(du(.75,.045,10),X.darkwood,O,0,L,b);H(new Pt(.13,20,10,0,6.3,Math.PI/2,Math.PI/2),re({color:14207920,roughness:.5,side:yt}),0,.94,0,b).rotation.x=Math.PI,H(new Ce(.11,.11,.01,20),X.cloth(15790312),0,.9,0,b);let A=(O,L,U,B)=>{let k=new xe;k.position.set(L,0,U),k.rotation.y=B,O.add(k),H(rt(.46,.05,.44,.015),X.wood,0,.46,0,k);for(let[$,W]of[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]])H(new Ce(.022,.026,.46,8),X.darkwood,$,.23,W,k);for(let $ of[-1,1])H(new Ce(.022,.022,.55,8),X.darkwood,$*.19,.74,-.2,k);for(let $ of[.7,.88])H(rt(.42,.07,.03,.01),X.wood,0,$,-.2,k);return k};A(b,0,-.75,0),A(b,-1.15,0,Math.PI/2),pp=new E(n.x-2.4,.74,n.z+.45);let C=new xe;C.position.set(-1,.28,-t/2+.5),o.add(C),H($n(Ve(1.8,1.4,.8),1.2),X.stone,0,.7,0,C),H(Ve(1,.7,.5),re({color:1116678}),0,.45,.18,C,!1),H(Ve(2,.12,.9),X.darkwood,0,1.45,0,C);for(let O=0;O<3;O++){let L=H(new Ce(.06,.06,.6,8),X.bark,-.15+O*.15,.2,.25,C);L.rotation.z=Math.PI/2,L.rotation.y=(O-1)*.4}let T=new un(16742960,1.5,7,2);T.position.set(n.x-1,.9,n.z-t/2+1.2),ge.add(T),In.candles.push({l:T,base:1.5});let w=H(new Pt(.18,10,6),new Ct({color:16738848}),0,.3,.25,C,!1);w.scale.y=.4;let N=new un(16763274,0,10,2);N.position.set(n.x,i-.3,n.z),ge.add(N),In.lamp=N,et(n.x+d,n.z+f,1.6,2.4,.78),et(n.x+d-1.2,n.z+f-.9,.55,.55,9),et(n.x+e/2-.45,n.z-.2,.7,1.25,9),et(n.x-e/2+.3,n.z-2.6,.45,1.45,9),et(n.x-2.4,n.z+.45,.5,.5,.8),et(n.x-3.55,n.z+1.2,.5,.5,.8),et(n.x-2.4,n.z+1.2,1.7,1,.85),et(n.x-1,n.z-t/2+.5,1.8,.8,1.5),et(n.x+e/2-.45,n.z-.2,.6,1.2,2.2),et(n.x-e/2+.3,n.z-2.6,.35,1.4,2),C_=new E(n.x+d,.86,n.z+f+.15),on(C_,1.9,()=>nn==="lie"?"E: Sleep until morning \xB7 R: Get up":"E: Lie down on your bed",()=>{nn!=="lie"?Kn("lie"):sm()}),on(pp,1.6,()=>"E: Sit and eat a meal",()=>{Kn("sit",pp,0),x.energy=100,le("You eat a warm bowl of rice. Energy restored.")})}function Dr(n,e,t,i,s,r=0,o=X.plaster){let a=new xe;a.position.set(n,0,e),a.rotation.y=r,ge.add(a),H($n(Ve(t+.4,.6,i+.4),.8),X.stone,0,.1,0,a),H($n(Ve(t,s,i),.5),o,0,.4+s/2,0,a);for(let d of[-1,1])for(let f of[-1,1])H(Ve(.26,s,.26),X.beam,d*t/2,.4+s/2,f*i/2,a);for(let d of[-1,1]){H(Ve(t+.3,.2,.28),X.beam,0,.5,d*(i/2+.02),a),H(Ve(t+.3,.2,.28),X.beam,0,s+.35,d*(i/2+.02),a);for(let f=1;f<4;f++)H(Ve(.16,s,.16),X.beam,-t/2+f*t/4,.4+s/2,d*(i/2+.05),a)}let l=Math.min(2.4,t*.35),c=Math.hypot(t/2+.6,l)+.1;for(let d of[-1,1]){let f=H(Ve(c,.12,i+1.2),X.roof,d*(t/4+.15),s+.4+l/2,0,a);f.rotation.z=-d*Math.atan2(l,t/2+.6)}for(let d of[-1,1]){let f=new Vs;f.moveTo(-t/2,0),f.lineTo(t/2,0),f.lineTo(0,l),f.lineTo(-t/2,0),H(new _r(f,{depth:.15,bevelEnabled:!1}),X.plaster,0,s+.4,d*i/2-(d>0?.15:0),a)}H(Ve(.24,.24,i+1.3),X.beam,0,s+.4+l,0,a),H($n(Ve(.8,1.8,.8),.8),X.stone,t/4,s+l,-i/4,a);let u=new xe;u.position.set(0,.4,i/2+.03),a.add(u);for(let d=0;d<5;d++)H(Ve(.24,2.1,.06),X.wood,-.48+d*.24,1.05,0,u);H(Ve(1.4,.12,.2),X.beam,0,2.15,0,u);for(let d of[-1,1]){let f=new xe;f.position.set(d*t*.3,1.95,i/2+.04),a.add(f);let g=H(Ve(.9,.85,.05),X.glass.clone(),0,0,0,f,!1);In.windows.push(g.material),H(Ve(1.05,.09,.12),X.darkwood,0,.47,0,f),H(Ve(1.1,.09,.2),X.darkwood,0,-.47,.03,f),H(Ve(.06,.9,.08),X.darkwood,0,0,.02,f),H(Ve(.9,.2,.25),X.wood,0,-.6,.1,f);for(let _=0;_<5;_++)H(new Pt(.07,8,6),X.cloth([14174794,15777856,14708912][_%3]),-.32+_*.16,-.45,.12,f)}let h=et(n,e,t+.4,i+.4,9,r);return a}Dr(10,-11,8,7,4,0);Dr(13,9.5,6,5,3.4,-Math.PI/2);Dr(-13,10,6,5,3.4,Math.PI/2);Dr(-16,-24,6,5,3.2,.3);Dr(16,-25,6,5,3.2,-.3);Dr(24,2,6,5,3.2,-Math.PI/2);{let n=new xe;n.position.set(9.5,0,7.5),ge.add(n),H(new Ce(.25,.3,.55,10),X.bark,0,.27,0,n),H(rt(.7,.2,.28,.04),X.iron,0,.65,0,n),H(new Kt(.14,.35,8),X.iron,.45,.68,0,n).rotation.z=Math.PI/2,H($n(Ve(1.2,.9,1.2),1),X.stone,9.5,.45,11,ge),H(new Ce(.42,.42,.05,16),new Ct({color:16734736}),9.5,.92,11,ge,!1);let e=new un(16742960,2,7,2);e.position.set(9.5,1.4,11),ge.add(e),In.candles.push({l:e,base:2}),et(9.5,11,1.2,1.2,.9),et(9.5,7.5,.7,.4,.75)}{let n=new xe;n.position.set(-4,0,3),ge.add(n);let e=new Ce(1,1.05,.9,24,1,!0);$n(e,1),H(e,re({map:rn(tt.stone,3,.6),side:yt}),0,.45,0,n),H(new Xn(1,.1,8,32),X.stone,0,.92,0,n).rotation.x=Math.PI/2,H(new xi(.95,24),re({color:661536,roughness:.1,metalness:.4}),0,.4,0,n,!1).rotation.x=-Math.PI/2;for(let t of[-1,1])H(Ve(.12,1.7,.12),X.darkwood,t*.9,1.6,0,n);H(new Ce(.06,.06,2,8),X.darkwood,0,2.1,0,n).rotation.z=Math.PI/2;for(let t of[-1,1]){let i=H(Ve(1.4,.06,1.6),X.roof,0,2.6,t*.45,n);i.rotation.x=t*.5}H(new Ce(.14,.11,.22,12),X.wood,.3,1.5,0,n),H(new Ce(.005,.005,.6,4),X.iron,.3,1.85,0,n),et(-4,3,2.1,2.1,.95)}[11744556,3108520,13212202].forEach((n,e)=>{let t=new xe;t.position.set((e-1)*5.5,0,11),ge.add(t),H(rt(3,.9,1.1,.03),X.wood,0,.45,0,t),H(rt(3.1,.06,1.2,.02),X.darkwood,0,.93,0,t);for(let a of[-1.45,1.45])for(let l of[-.6,.6])H(new Ce(.05,.05,2.6,8),X.darkwood,a,1.3,l,t);let i=new Ft(3.4,1.8,16,8);i.rotateX(-Math.PI/2+.25);let s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,s.getY(a)+Math.sin(s.getX(a)*2.2)*.05);i.computeVertexNormals();let r=fn(128,(a,l)=>{for(let c=0;c<8;c++)a.fillStyle=c%2?"#efe6d2":"#"+n.toString(16).padStart(6,"0"),a.fillRect(c*l/8,0,l/8,l)});if(H(i,re({map:r,side:yt}),0,2.55,0,t),e===0){for(let a=0;a<6;a++)for(let l=0;l<4;l++)H(rt(.36,.06,.28,.02),X.cloth([14174826,3820678,15259824,3103300,9068090,15777856][(a+l)%6]),-1.2+a*.48,1+l*.065,l%2*.03,t);H(new Ce(.02,.02,2.6,6),X.brass,0,2.05,-.45,t).rotation.z=Math.PI/2;for(let a=0;a<6;a++){let l=new ze(new Ce(.12,.26,.8,10,1,!0),re({color:[14704762,3820678,8021584,6985448,9068090,15782048][a],roughness:.9,side:yt}));l.position.set(-1.1+a*.44,1.62,-.45),l.scale.z=.45,t.add(l)}et((e-1)*5.5,11,3,1.1,.95);return}let o=[13777450,15773744,6989882,15234090][e%4];for(let a=0;a<3;a++){let l=new xe;l.position.set(-1+a,.96,0),t.add(l),H(rt(.7,.25,.5,.02),X.wood,0,.12,0,l);for(let c=0;c<9;c++)H(new Pt(.07,10,8),re({color:[o,9054810,15258218][a],roughness:.5}),-.22+c%3*.22,.27,-.14+Math.floor(c/3)*.14,l)}et((e-1)*5.5,11,3,1.1,.95)});var j_=[];{let n=new E(-2,0,-14),e=new Ft(8,6);e.rotateX(-Math.PI/2),H(e,re({map:rn(tt.dirt,3,2),roughness:1}),n.x,.045,n.z,ge,!1);for(let t=0;t<=8;t++)for(let i of[-3])H(new Ce(.06,.07,1,8),X.darkwood,n.x-4+t,.5,n.z+i,ge);for(let t of[.45,.85])H(Ve(8.1,.08,.06),X.wood,n.x,t,n.z-3,ge);et(n.x,n.z-3,8.2,.2,1);for(let t=0;t<2;t++){let i=new xe;i.position.set(n.x-2+t*4,0,n.z),ge.add(i),H(new Ce(.07,.08,1.9,10),X.darkwood,0,.95,0,i);let s=re({color:13611108,roughness:1});H(new Ce(.22,.26,.8,14),s,0,1.2,0,i),H(new Pt(.2,16,12),s,0,1.8,0,i),H(new Ce(.05,.05,1.2,8),X.darkwood,0,1.4,0,i).rotation.z=Math.PI/2;for(let o of[.95,1.45])H(new Xn(.24,.02,6,20),re({color:6965802}),0,o,0,i).rotation.x=Math.PI/2;H(new Ce(.35,.4,.1,14),X.darkwood,0,.05,0,i);let r={t:0};i.userData.cd=r,j_.push(i),on(i.position,2.2,()=>"E or click: Train (strike the dummy)",()=>{if(!(r.t>0)){if(x.energy<3){le("Too tired to train. Eat or sleep first.");return}r.t=.35,x.energy-=2,Vt(6,"training"),i.rotation.set((Math.random()-.5)*.4,0,(Math.random()-.5)*.4),vs=.3}}),et(i.position.x,i.position.z,.5,.5,2)}}var lu=new E(4,0,-4),pR=(()=>{let n=new Ce(1.15,1.3,.45,32),e=H(n,re({map:rn(tt.stone,2,.3),roughness:.8}),lu.x,.22,lu.z),t=fn(512,(r,o)=>{r.clearRect(0,0,o,o),r.strokeStyle="#bfe4ff",r.lineWidth=6,r.beginPath(),r.arc(o/2,o/2,o*.44,0,7),r.stroke(),r.beginPath(),r.arc(o/2,o/2,o*.36,0,7),r.stroke(),r.font="bold 40px serif",r.fillStyle="#bfe4ff",r.textAlign="center";for(let a=0;a<12;a++)r.save(),r.translate(o/2,o/2),r.rotate(a/12*Math.PI*2),r.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3"[a],0,-o*.38),r.restore();r.beginPath();for(let a=0;a<9;a++){let l=a/9*Math.PI*2;r.lineTo(o/2+Math.cos(l)*o*.3,o/2+Math.sin(l)*o*.3)}r.closePath(),r.stroke()}),i=H(new xi(1.4,48),new Ct({map:t,transparent:!0,depthWrite:!1,blending:dr}),lu.x,.46,lu.z,ge,!1);i.rotation.x=-Math.PI/2;let s=new un(9093375,1.2,6,2);return s.position.set(4,1.2,-4),ge.add(s),i})(),xs=!1,mp=0,K_=()=>x&&x.level===Qs[Fi(x.level)].max&&x.level<Mp&&x.xp>=tl(x.level);for(let[n,e]of[[-17,-8],[17,-6],[-12,17],[12,16],[-6,-3],[6,4],[2,22],[-2,34]]){let t=new xe;t.position.set(n,0,e),ge.add(t),H(new Ce(.07,.1,2.8,8),X.darkwood,0,1.4,0,t),H(Ve(.5,.06,.06),X.darkwood,.2,2.7,0,t),H(new Ce(.12,.16,.3,6),X.iron,.4,2.45,0,t);let i=H(new Ce(.11,.11,.22,6),re({color:16765578,emissive:16752704,emissiveIntensity:0}),.4,2.45,0,t,!1);In.lanterns.push(i.material),et(n,e,.2,.2,3)}var Lu=[new un(16756832,0,26,1.6),new un(16756832,0,26,1.6)];Lu[0].position.set(-6,5,-2);Lu[1].position.set(8,5,6);Lu.forEach(n=>ge.add(n));var bp=[],J_;{let n=[],e=[];for(let L=0;L<520;L++){let U=F()*240-120,B=F()*100+34;Math.abs(U)<4.5||Math.hypot(U-70,B-60)<25||Math.hypot(U-wi.x,B-wi.z)<8||Ep.some(k=>Math.hypot(U-k[1],B-k[2])<2.2)||Eu.some(k=>Math.hypot(U-k.x,B-k.z)<4)||n.push([U,B,.8+F()*1])}for(let L=0;L<160;L++){let U=F()*Math.PI*2,B=38+F()*90,k=Math.cos(U)*B,$=Math.sin(U)*B;$>30||Ep.some(W=>Math.hypot(k-W[1],$-W[2])<2.5)||Eu.some(W=>Math.hypot(k-W.x,$-W.z)<4)||k>14&&k<28&&$>-16&&$<-4||e.push([k,$,.7+F()*.6])}let t=[];for(let L=0;L<5;L++){let U=2.1-L*.36,B=2.2-L*.18,k=new Kt(U,B,14,3,!1),$=k.attributes.position;for(let W=0;W<$.count;W++){let ie=$.getX(W),te=$.getY(W),fe=$.getZ(W),Pe=Math.atan2(fe,ie),Qe=1+Math.sin(Pe*7+L)*.12+Math.sin(Pe*13)*.06;te<B/2-.01&&($.setX(W,ie*Qe),$.setZ(W,fe*Qe),$.setY(W,te-Math.hypot(ie,fe)/U*.35))}k.translate(0,2.6+L*1.25,0),k.computeVertexNormals(),t.push(k)}let i=yi(t.map(L=>L.toNonIndexed())),s=new Ce(.12,.3,7,8);s.translate(0,3.5,0);let r=re({map:tt.needles,roughness:.95}),o=new Tn(s,X.bark,n.length),a=new Tn(i,r,n.length);o.castShadow=a.castShadow=!0,a.receiveShadow=!0;let l=new ke,c=new Me,u=new E,h=new E,d=new Ae,f=new Xt;n.forEach(([L,U,B],k)=>{let $=Gt(L,U)-.1;c.setFromEuler(f.set(0,F()*6.3,0)),l.compose(u.set(L,$,U),c,h.set(B,B*(.9+F()*.3),B)),o.setMatrixAt(k,l),a.setMatrixAt(k,l),a.setColorAt(k,d.setHSL(.33+F()*.06,.35+F()*.2,.55+F()*.2)),Xo.push({x0:L-.35*B,x1:L+.35*B,z0:U-.35*B,z1:U+.35*B,y1:20}),bp.push({x:L,z:U,r:2.6*B,y0:$+1.6*B})}),ge.add(o,a);let g=[{h:5.2,crown:.55,spread:1,leaf:[6064694,.26],tilt:.9},{h:6.4,crown:.45,spread:.75,leaf:[8034874,.22],tilt:.7},{h:4.6,crown:.6,spread:1.25,leaf:[4880944,.3],tilt:1.05}],_=(()=>{let L=document.createElement("canvas");L.width=L.height=256;let U=L.getContext("2d"),B=($,W,ie,te,fe)=>{U.save(),U.translate($,W),U.rotate(ie);let Pe=U.createLinearGradient(0,-fe,0,fe);Pe.addColorStop(0,"#d8f0b0"),Pe.addColorStop(.5,"#ffffff"),Pe.addColorStop(1,"#b8d890"),U.fillStyle=Pe,U.beginPath(),U.moveTo(0,0),U.bezierCurveTo(te*.3,-fe,te*.75,-fe*.8,te,0),U.bezierCurveTo(te*.75,fe*.8,te*.3,fe,0,0),U.fill(),U.strokeStyle="rgba(120,150,80,.8)",U.lineWidth=1.6,U.beginPath(),U.moveTo(0,0),U.lineTo(te*.97,0),U.stroke(),U.lineWidth=.8;for(let Qe=1;Qe<6;Qe++){let K=Qe/6*te;for(let ae of[-1,1])U.beginPath(),U.moveTo(K,0),U.quadraticCurveTo(K+te*.08,ae*fe*.35,K+te*.14,ae*fe*.6*Math.sin(Math.PI*Qe/6)),U.stroke()}U.restore()};U.strokeStyle="#6a5a3a",U.lineWidth=3,U.beginPath(),U.moveTo(128,250),U.quadraticCurveTo(120,140,132,20),U.stroke();for(let $=0;$<9;$++){let W=230-$*23,ie=$%2?1:-1;B(126+ie*2,W,-Math.PI/2+ie*(.75-$*.04),70-$*3,22-$)}B(132,26,-Math.PI/2,52,18);let k=new wo(L);return k.colorSpace=Wt,k.anisotropy=4,k})(),p=re({map:_,alphaTest:.45,side:yt,roughness:.8});J_=p;let m=new E(0,1,0),M=(L,U)=>{let B=U,k=()=>(B=B*16807%2147483647)/2147483647,$=[],W=[],ie=(Pe,Qe,K,ae)=>{let we=Qe.clone().sub(Pe),me=we.length(),Ie=new Ce(ae,K,me,7,1,!0);Ie.translate(0,me/2,0),Ie.applyQuaternion(new Me().setFromUnitVectors(m,we.normalize())),Ie.translate(Pe.x,Pe.y,Pe.z),$.push(Ie)},te=(Pe,Qe)=>{for(let K=0;K<6;K++){let ae=(1+k()*.5)*L.spread,we=new Ft(ae,ae);we.translate(0,ae/2,0);let me=new Me().setFromEuler(new Xt(k()*6.3,k()*6.3,k()*6.3));we.applyQuaternion(me),we.translate(Pe.x+(k()-.5)*.9,Pe.y+(k()-.5)*.7,Pe.z+(k()-.5)*.9),W.push(we)}},fe=(Pe,Qe,K,ae,we)=>{let Ie=[Pe.clone()],Ke=Qe.clone();for(let J=1;J<=4;J++)Ke.lerp(m,we===0?.25:.12).add(new E(k()-.5,0,k()-.5).multiplyScalar(.25)).normalize(),Ie.push(Ie[J-1].clone().addScaledVector(Ke,K/4));for(let J=0;J<4;J++)ie(Ie[J],Ie[J+1],ae*(1-J/4*.7),ae*(1-(J+1)/4*.7));if(we>=2){te(Ie[4],Ke),te(Ie[3],Ke);return}let Ze=we===0?9:5,dt=k()*6.3;for(let J=0;J<Ze;J++){let he=we===0?1-L.crown+L.crown*(J+.5)/Ze:.25+.7*(J+.5)/Ze;dt+=2.39996;let D=Math.min(3,Math.floor(he*4)),Fe=he*4-D,ce=Ie[D].clone().lerp(Ie[D+1],Fe),Ne=Ie[D+1].clone().sub(Ie[D]).normalize(),ve=new E(Math.cos(dt),0,Math.sin(dt)),je=we===0?L.tilt*(1.1-he*.5):.7,Le=Ne.clone().multiplyScalar(Math.cos(je)).addScaledVector(ve,Math.sin(je)).normalize(),I=we===0?Math.sin(Math.PI*Math.min(1,(1-he)/L.crown*.9+.1)):1-he*.6;fe(ce,Le,K*(we===0?.62:.55)*(.55+.45*I)*L.spread*(.85+k()*.3),ae*(1-he*.6)*.55,we+1)}te(Ie[4],Ke)};fe(new E(0,-.2,0),new E((k()-.5)*.15,1,(k()-.5)*.15).normalize(),L.h,.26,0);for(let Pe=0;Pe<5;Pe++){let Qe=Pe*1.256+k()*.4;ie(new E(0,.5,0),new E(Math.cos(Qe)*.55,-.15,Math.sin(Qe)*.55),.16,.05)}return{wood:yi($),leaves:yi(W)}};g.forEach((L,U)=>{let B=e.filter((ie,te)=>te%g.length===U);if(!B.length)return;let k=M(L,1234+U*777),$=new Tn(k.wood,X.bark,B.length),W=new Tn(k.leaves,p,B.length);$.castShadow=W.castShadow=!0,W.receiveShadow=!0,B.forEach(([ie,te,fe],Pe)=>{let Qe=Gt(ie,te)-.05;c.setFromEuler(f.set(0,F()*6.3,0)),l.compose(u.set(ie,Qe,te),c,h.set(fe,fe*(.9+F()*.2),fe)),$.setMatrixAt(Pe,l),W.setMatrixAt(Pe,l),W.setColorAt(Pe,d.setHex(L.leaf[0]).offsetHSL(F()*.03,0,(F()-.5)*.08)),Xo.push({x0:ie-.3*fe,x1:ie+.3*fe,z0:te-.3*fe,z1:te+.3*fe,y1:20}),bp.push({x:ie,z:te,r:2.8*fe,y0:Qe+1.8*fe})}),ge.add($,W)});let v=new Ft(.08,.45,1,3);v.translate(0,.22,0);let y=v.attributes.position;for(let L=0;L<y.count;L++){let U=y.getY(L);y.setX(L,y.getX(L)*(1-U/.5)),y.setZ(L,U*U*.4)}let P=yi([0,1,2,3,4].map(L=>v.clone().rotateY(L*1.26).translate(Math.cos(L)*.05,0,Math.sin(L)*.05))),b=re({color:6195770,roughness:1,side:yt});b.onBeforeCompile=L=>{L.uniforms.uTime=Q_,L.vertexShader=`uniform float uTime;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wp = instanceMatrix * vec4(0.,0.,0.,1.);
transformed.x += sin(uTime*1.7 + wp.x*.6 + wp.z*.4) * .06 * position.y * 2.;`)};let A=Go?3500:7e3,C=new Tn(P,b,A);for(let L=0;L<A;L++){let U,B;do U=F()*120-60,B=F()*110-50;while(Math.hypot(U,B)<19.5||Math.abs(U)<3&&B>0||Math.hypot(U-70,B-60)<21||U>-15&&U<-5&&B>-13.5&&B<-4.5);let k=.7+F()*.8;l.compose(u.set(U,Gt(U,B),B),c.setFromEuler(f.set(0,F()*6,0)),h.set(k,k,k)),C.setMatrixAt(L,l),C.setColorAt(L,d.setHSL(.24+F()*.06,.45,.32+F()*.15))}C.receiveShadow=!0,ge.add(C);let T=new Tn(new xr(.06,0),re({roughness:.6}),700);for(let L=0;L<700;L++){let U,B;do U=F()*100-50,B=F()*90-45;while(Math.hypot(U,B)<20||Math.hypot(U-70,B-60)<21);l.compose(u.set(U,Gt(U,B)+.3,B),c,h.set(1,.6,1)),T.setMatrixAt(L,l),T.setColorAt(L,d.setHSL([0,.12,.6,.8][L%4]+F()*.04,.7,.65))}ge.add(T);let w=new xr(1,1),N=w.attributes.position;for(let L=0;L<N.count;L++)N.setXYZ(L,N.getX(L)*(1+(F()-.5)*.35),N.getY(L)*(.6+(F()-.5)*.3),N.getZ(L)*(1+(F()-.5)*.35));w.computeVertexNormals();let O=new Tn(w,re({map:rn(tt.stone,.5,.5),color:10132114}),60);for(let L=0;L<60;L++){let U,B;do U=F()*160-80,B=F()*150-50;while(Math.hypot(U,B)<22||Math.abs(U)<4);let k=.3+F()*.9;l.compose(u.set(U,Gt(U,B),B),c.setFromEuler(f.set(0,F()*6,0)),h.set(k,k,k)),O.setMatrixAt(L,l)}O.castShadow=O.receiveShadow=!0,ge.add(O)}var Q_={value:0};{let n=new ze(new xi(21,64),new as({color:1985130,roughness:.06,metalness:.1,normalMap:tt.water,normalScale:new ue(.25,.25),transparent:!0,opacity:.92}));n.rotation.x=-Math.PI/2,n.position.set(70,.05,60),ge.add(n),In.lake=n;let e=H(new Ce(3,3.4,.6,24),re({map:rn(tt.grass,2,2)}),70,.1,60),t=new xe;t.position.set(70,.4,60),ge.add(t);let i=re({color:11806236,roughness:.5});for(let l of[-1,1])H(new Ce(.14,.16,2.8,12),i,l*1.2,1.4,1.5,t);let s=new Vs;s.moveTo(-1.9,0),s.quadraticCurveTo(0,-.35,1.9,0),s.lineTo(1.9,.22),s.quadraticCurveTo(0,-.1,-1.9,.22),s.lineTo(-1.9,0),H(new _r(s,{depth:.3,bevelEnabled:!1}),re({color:1710618}),0,2.9,1.35,t),H(Ve(2.8,.18,.25),i,0,2.45,1.5,t),H(rt(1.4,1.2,1.2,.05),re({map:tt.darkwood}),0,.6,-.6,t);let r=H(new Kt(1.3,.8,4),X.roof,0,1.6,-.6,t);r.rotation.y=Math.PI/4;let o=new xe;o.position.set(70,0,47),ge.add(o);for(let l=0;l<22;l++)H(Ve(1.4,.08,.3),X.wood,0,.35,-5+l*.5,o);for(let l of[-1,1])for(let c=0;c<6;c++)H(new Ce(.06,.06,1.2,6),X.darkwood,l*.7,.5,-5+c*2.1,o);for(let l=0;l<80;l++){let c=F()*6.3,u=20+F()*2,h=70+Math.cos(c)*u,d=60+Math.sin(c)*u;H(new Ce(.01,.02,.9+F()*.6,4),re({color:6978106}),h,.5,d,ge,!1)}let a=new ze(new xi(24,48),new Ct({color:14543088,transparent:!0,opacity:.16,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(70,1,60),ge.add(a),on(new E(70,0,60),3.2,()=>"E: Pray at the hidden shrine",()=>{x.shrine?le("The shrine is silent. Its blessing is already yours."):(x.shrine=1,Vt(120,"the hidden shrine"),le("A cool calm washes over you. The lake spirit blesses you."))})}for(let[n,e,t,i,s]of[[-160,200,70,80,5923958],[-40,260,100,140,6253180],[100,270,85,190,6779530],[190,170,60,70,8014394],[230,60,55,60,6961706]]){let r=new Kt(t,i,24,8),o=r.attributes.position;for(let l=0;l<o.count;l++){let c=1+Math.sin(o.getY(l)*.1+Math.atan2(o.getZ(l),o.getX(l))*5)*.08;o.setX(l,o.getX(l)*c),o.setZ(l,o.getZ(l)*c)}r.computeVertexNormals();let a=H(r,re({color:s,roughness:1,flatShading:!0}),n,i/2-2,e,ge,!1);if(i>120){let l=new ze(new Kt(t*.3,i*.3,24),re({color:15791359,flatShading:!0}));l.position.set(n,i-2-i*.15+1,e),ge.add(l)}}for(let[n,e,t,i]of[[0,-150,320,2],[0,150,320,2],[-150,0,2,320],[150,0,2,320]])Xo.push({x0:n-t/2,x1:n+t/2,z0:e-i/2,z1:e+i/2,y1:99});Ur.push({name:"Hollowroot Warren",test:n=>n.x>350});Ur.push({name:"Emberstone Hills",test:n=>n.x<-34&&n.z<30&&n.z>-45});Ur.push({name:"Willowmere Village",test:n=>Math.abs(n.x)<26&&Math.abs(n.z)<30});Ur.push({name:"Mistveil Lake",test:n=>Math.hypot(n.x-70,n.z-60)<27});Ur.push({name:"Whisperpine Forest",test:n=>n.z>34});Ur.push({name:"Village Outskirts",test:()=>!0});var ml=new Xc;ml.register(n=>new w_(n));var Zn={},P_=/robo|backpack|green_emit|anim_logo|glass/i;function ex(n,e){fs.rotateVRM0(n),n.scene.traverse(t=>{if(t.isMesh){t.castShadow=!0,t.frustumCulled=!1;let i=Array.isArray(t.material)?t.material:[t.material];e===0&&(P_.test(t.name)||i.some(s=>P_.test(s.name)))&&(t.visible=!1)}}),e===0&&n.scene.traverse(t=>{/robo_arm/i.test(t.name)&&(t.visible=!1)})}var bu=class{constructor(e,t){this.root=e,this.b={},this.rest={},this.pw={},e.updateMatrixWorld(!0);let i=new Me;e.getWorldQuaternion(i).invert();for(let[s,r]of Object.entries(t)){let o=e.getObjectByName(r);if(!o)continue;this.b[s]=o,this.rest[s]=o.quaternion.clone();let a=new Me;o.parent.getWorldQuaternion(a),this.pw[s]=i.clone().multiply(a)}this.tmp=new Me,this.e=new Xt}set(e,t=0,i=0,s=0){let r=this.b[e];if(!r)return;let o=this.tmp.setFromEuler(this.e.set(t,i,s,"XYZ")),a=this.pw[e];r.quaternion.copy(a).invert().multiply(o).multiply(a).multiply(this.rest[e])}};function tx(n){let e={};for(let t of["hips","spine","chest","upperChest","neck","head","leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbProximal","leftIndexProximal","leftMiddleProximal","leftRingProximal","leftLittleProximal","rightThumbProximal","rightIndexProximal","rightMiddleProximal","rightRingProximal","rightLittleProximal","leftIndexIntermediate","leftMiddleIntermediate","leftRingIntermediate","leftLittleIntermediate","rightIndexIntermediate","rightMiddleIntermediate","rightRingIntermediate","rightLittleIntermediate"]){let i=n.humanoid.getRawBoneNode(t);i&&(e[t]=i.name)}return e}var cu=[[0,4],[1,4.3],[3,5],[6,5.7],[10,6.3],[15,7],[18,7.5]];function nx(n){for(let e=1;e<cu.length;e++)if(n<cu[e][0]){let[t,i]=cu[e-1],[s,r]=cu[e];return i+(r-i)*(n-t)/(s-t)}return 7.5}function gl(n,e,t){let i=e.walk||0,s=e.run?1:0,r=e.phase||0,o=Math.sin(r),a=Math.sin(r*2),l=Math.sin(t*1.6)*.02,c=(s?.75:.5)*i;n.set("hips",0,o*(s?.12:.08)*i,Math.cos(r)*.035*i),n.set("spine",(s?.14:.03)*i+l+(e.stoop||0),-o*.06*i,-Math.cos(r)*.02*i),n.set("chest",l,-o*(s?.14:.09)*i,0),n.set("neck",-(e.stoop||0)*.6,0,0),n.set("head",e.lookDown||0,e.headYaw||0,Math.sin(t*.7)*.02);let u=-o*c,h=o*c,d=Math.max(0,-Math.cos(r))*c*(s?2.2:1.8)+.02+.1*i,f=Math.max(0,Math.cos(r))*c*(s?2.2:1.8)+.02+.1*i,g=-1.2,_=1.2,p=o*c*.8,m=-o*c*.8,M=-.15-i*.2-s*.9,v=.15+i*.2+s*.9;e.pose==="sit"&&(u=h=-1.45,d=f=1.45,p=m=-.35,M=-.5,v=.5),e.pose==="meditate"&&(u=h=-1.4,d=f=2.3,g=-1.15,_=1.15,p=m=-.5,M=-1,v=1),e.pose==="ride"&&(u=h=-1.2,d=f=1.4,p=m=-.5,M=-.6,v=.6),e.pose==="lie"&&(u=h=.02,d=f=.05,g=-1.3,_=1.3,p=m=0),n.set("leftUpperLeg",u,0,e.pose==="meditate"?.5:e.pose==="ride"?.55:0),n.set("rightUpperLeg",h,0,e.pose==="meditate"?-.5:e.pose==="ride"?-.55:0),n.set("leftLowerLeg",d,0,0),n.set("rightLowerLeg",f,0,0),n.set("leftFoot",-d*.3-u*.3*i,0,0),n.set("rightFoot",-f*.3-h*.3*i,0,0);let y=e.swing>0?Math.sin((1-e.swing/.3)*Math.PI):0;n.set("leftUpperArm",p,0,g+l),n.set("rightUpperArm",m-y*1.6,y*.4,_-l-y*.6),n.set("leftLowerArm",0,M,0),n.set("rightLowerArm",0,v+y*.4,0);let P=e.fist?1.3:.35;for(let b of["Index","Middle","Ring","Little"])n.set("left"+b+"Proximal",0,0,P),n.set("right"+b+"Proximal",0,0,-P),n.set("left"+b+"Intermediate",0,0,P*.8),n.set("right"+b+"Intermediate",0,0,-P*.8);return n.set("leftThumbProximal",0,-.3,0),n.set("rightThumbProximal",0,.3,0),a}var Ln=new xe;ge.add(Ln);var ye=null,il=new un(16754784,0,16,1.5);il.castShadow=!1;ge.add(il);var qs;{qs=new xe;let n=new ze(new Ce(.025,.03,.55,8),X.darkwood);n.position.y=-.2,qs.add(n);let e=new ze(new Kt(.06,.2,8),new Ct({color:16752688}));e.position.y=.15,qs.add(e),qs.visible=!1}async function Tp(n,e){if(Zn[n])return Zn[n];let t=window.NINEFOLD_ASSETS||{},i=[t.heroA||"assets/hero-a.vrm",t.heroB||"assets/hero-b.vrm"][n],s=await ml.loadAsync(i,e),r=s.userData.vrm;ex(r,n),r.scene.updateMatrixWorld(!0);let o=new _n().setFromObject(r.scene);return Zn[n]={gltf:s,vrm:r,height:o.max.y-o.min.y,names:tx(r),url:i},Zn[n]}async function mR(n){let e=Zn[n],i=(await ml.loadAsync(e.url)).userData.vrm;return ex(i,n),i}function gR(n,e){n.traverse(t=>{if(!t.isMesh)return;let s=(Array.isArray(t.material)?t.material:[t.material]).map(r=>{for(let[o,a]of e)if(o.test(r.name)){let l=r.clone();return l.color&&l.color.multiply(new Ae(a)),l.uniforms&&l.uniforms.litFactor&&l.uniforms.litFactor.value.multiply(new Ae(a)),l.shadeColorFactor&&l.shadeColorFactor.multiply(new Ae(a)),l}return r});t.material=Array.isArray(t.material)?s:s[0]})}function _R(n,e,t,i){let s=n.b.head,r=n.b.rightHand,o=[];if(e.ears==="elf")for(let l of[-1,1]){let c=new ze(new Kt(.018,.11,8),re({color:16178376,roughness:.6}));c.position.set(l*.075,.07,-.005),c.rotation.z=-l*1.25,s.add(c),o.push(c)}if(e.ears==="beast")for(let l of[-1,1]){let c=new ze(new Kt(.04,.1,4),re({color:6965818,roughness:.9}));c.position.set(l*.055,.2,-.01),c.rotation.z=-l*.25,s.add(c),o.push(c);let u=new ze(new Kt(.025,.07,4),re({color:15773856}));u.position.set(0,-.005,.012),c.add(u)}if(e.halo){let l=new ze(new Xn(.12,.006,8,40),new Ct({color:i}));l.position.set(0,.25,-.02),l.rotation.x=Math.PI/2-.2,s.add(l),o.push(l),l.userData.halo=!0}let a=ix(n,i);return a&&o.push(a),{extras:o,weapon:a}}function Ir(n,e=10473727){let t=ci[n];if(!t)return null;let i=null,s=t.pow>=1.25;if(t.kind==="staff"){i=new xe;let r=new ze(new Ce(.014,.018,1.5,8),s?re({map:tt.bark,color:10127978}):X.darkwood);i.add(r);let o=new ze(new Pt(s?.06:.04,16,12),re({color:10457087,emissive:6970111,emissiveIntensity:s?2.5:1.2}));if(o.position.y=.8,i.add(o),s)for(let a=0;a<3;a++){let l=new ze(new Xn(.07,.006,6,16,2),X.brass);l.position.y=.78,l.rotation.y=a*2.1,i.add(l)}}if(t.kind==="sword"){i=new xe;let r=new Vs,o=s?.82:.72;r.moveTo(-.022,0),r.lineTo(.022,0),r.lineTo(.018,o),r.lineTo(0,o+.08),r.lineTo(-.018,o),r.lineTo(-.022,0);let a=t.wood?re({map:tt.wood,color:12623984,roughness:.8}):re(n==="rusty_sword"?{color:9071184,metalness:.6,roughness:.7}:{color:15265269,metalness:1,roughness:.2}),l=new ze(new _r(r,{depth:t.wood?.014:.006,bevelEnabled:!0,bevelSize:.004,bevelThickness:.003,bevelSegments:1}),a);l.position.set(0,.06,-.003),i.add(l);let c=new ze(rt(.16,.02,.03,.008),t.wood?X.darkwood:X.brass);c.position.set(0,.06,0),i.add(c);let u=new ze(new Ce(.013,.013,.14,8),re({color:3809300}));u.position.y=-.02,i.add(u);let h=new ze(new Pt(.018,10,8),t.wood?X.darkwood:X.brass);h.position.y=-.1,i.add(h)}if(t.kind==="focus"&&(i=new ze(new xr(s?.055:.04,1),re({color:e,emissive:e,emissiveIntensity:s?2.8:1.4})),i.userData.float=!0),t.kind==="fist"){i=new xe;let r=re({color:s?9080728:15260864,metalness:s?.9:0,roughness:s?.3:.9}),o=new ze(new Ce(.045,.042,.07,12,1,!0),r);o.rotation.z=Math.PI/2,i.add(o)}return i}function ix(n,e){let t=n.b.rightHand;if(!x.weapon||!t)return null;let i=ci[x.weapon],s=Ir(x.weapon,e);if(!s)return null;if(t.add(s),s.position.set(-.06,-.01,.02),i.kind==="staff"&&(s.rotation.set(0,0,Math.PI/2),s.position.set(-.05,0,.02)),i.kind==="sword"&&s.rotation.set(Math.PI/2,0,Math.PI/2),i.kind==="focus"&&s.position.set(-.1,.02,.06),i.kind==="fist"){s.position.set(.02,0,0);let r=Ir(x.weapon);n.b.leftHand&&(n.b.leftHand.add(r),r.position.set(-.02,0,0),s.userData.pair=r)}return s}function Yo(n){if(x.weapon=n,!ye)return;ye.weapon&&(ye.weapon.userData.pair&&ye.weapon.userData.pair.parent.remove(ye.weapon.userData.pair),ye.weapon.parent.remove(ye.weapon),ye.extras=ye.extras.filter(t=>t!==ye.weapon));let e=x.elem>=0?pl[x.elem][1]:10473727;ye.weapon=ix(ye.rig,e),ye.weapon&&ye.extras.push(ye.weapon),le(n?`You hold your ${ci[n].name.toLowerCase()}.`:"You put your weapon away.")}async function xR(){ye&&(Ln.remove(ye.holder),fs.deepDispose(ye.vrm.scene),ye=null);let n=x.look||0,e=On[x.race],t=Es[x.cls],i=await Tp(n),s=await mR(n);s.humanoid.autoUpdateHumanBones=!1;let r=x.elem>=0?pl[x.elem][1]:10473727,o=new xe;o.add(s.scene),Ln.add(o);let a=new bu(s.scene,tx(s)),l=_R(a,e,t,r),c=new ze(new Pt(.7,24,16),new Ct({color:t.magic?10128127:16762976,transparent:!0,opacity:0,depthWrite:!1,blending:dr}));c.position.y=.85,c.scale.y=1.4,o.add(c),a.b.leftHand&&a.b.leftHand.add(qs),qs.position.set(.06,.02,.02),ye={vrm:s,rig:a,holder:o,modelHeight:i.height,aura:c,...l,st:{phase:0},blinkT:2},ye.body=HR(),qp()}var Si=[];function Tu(n,e,t){let i=Ff(n.vrm.scene);gR(i,e);let s=new xe;s.add(i),s.scale.setScalar(t/n.height),ge.add(s);let r=new bu(i,n.names);return{holder:s,rig:r}}var yR=[["Granny Lio","your guardian",[-7,-1.2],[-12,-10.5],1,[[/HAIR/i,16777215],[/Tops/i,9067162]],1.5,!0],["Elder Varn","village elder",[10,-6],[10,-11],0,[[/^hair/i,16053492],[/^huku|wear/i,13218954]],1.68,!0],["Brakka","the smith",[10.5,6.5],[13,9.5],0,[[/^hair/i,5583650],[/^huku|wear/i,9067066]],1.85,!1],["Mira","the herbalist",[5.5,9.6],[-13,10],1,[[/HAIR/i,12610106],[/Tops/i,8044682]],1.62,!1],["Wen","the tailor",[-5.5,9.7],[-15.2,-21],1,[[/HAIR/i,2763322],[/Tops/i,14704762],[/Bottoms/i,3811914]],1.6,!1],["Hessa","guild receptionist",[-400,-2.4],[16.5,-21.5],1,[[/HAIR/i,9058858],[/Tops/i,8021584],[/Bottoms/i,3813416]],1.68,!1],["Kaelen","sect envoy",[6.6,-7.2],[16.5,-21.5],0,[[/^hair/i,2109520],[/^huku|wear/i,6985448]],1.82,!1],["Tomo","a village child",[-3,-10],[-13,10.5],0,[[/^hair/i,16756848],[/^huku|wear/i,16756848]],1,!1]],vR={"Granny Lio":()=>[{line:`Ah, little ${x.name}! You grow taller every day. Have you eaten?`,opts:[["How do I become strong?",1],["Tell me about this world.",2],["How do I earn money?",4],["Goodbye, Granny."]]},{line:"Strength doesn't come with age, child. Old Pell down the road is seventy and can't lift a bucket. Train at the dummies, meditate at the stone, and your level will rise.",opts:[["I'll go train now.",-1,()=>Vt(10,"Granny's advice")]]},{line:"This is the Azure Cradle, under the first of nine skies. North lies Whisperpine Forest. Beyond it to the east, Mistveil Lake. Don't go near the spirit foxes until you're stronger!",opts:[["What's beyond the lake?",3],["Thank you."]]},{line:"The Emberstone Hills, the old Hollowcrown Ruins, and Skyreach Peak where the sect lives. Only those who pass the Ascension Trial see the second sky.",opts:[["One day I will."]]},{line:"The Lantern Road Guild, the stone hall on the west side of the square, pays for honest jobs. Wen sells clothes at the red stall, and your closet is by your bed.",opts:[["Thank you, Granny."]]}],"Elder Varn":()=>[{line:`You walk the ${Qs[Fi(x.level)].name} realm, level ${x.level}. Do you wish to know about the path?`,opts:[["What are the realms?",1],["How do breakthroughs work?",2],["Is there a house for sale?",3],["Any trouble in the village?",4],["Not now, Elder."]]},{line:"Mortal Shell, Awakened Vein, Flowing Core, Radiant Soul, Sky Sovereign. Each realm adds years to your life. Without cultivation, a body withers at its natural age.",opts:[["I understand.",-1,()=>Vt(15,"the Elder's teaching")]]},{line:"When you reach the peak of a realm, sit at the meditation stone and push through. If you fail, you lose some progress, but never your life.",opts:[["Thank you, Elder."]]},x.house?{line:"You already own the east cottage. Keep it tidy.",opts:[["I will."]]}:{line:`The east cottage stands empty, the one with the sign by the door. 800 coins and it is yours for this whole life. You have ${x.coins}.`,opts:x.coins>=800?[["Buy it (800 coins)",-1,()=>{x.coins-=800,x.house=!0,Wp(),Gi("Your own home"),le("The Elder hands you an iron key. The east cottage is yours: a bed, a closet and a storage chest.")}],["Not yet."]]:[["I will save up."]]},{line:"Goblins. They nest in Hollowroot Warren under the dead giant tree, west of the forest path. They've been stealing grain. The Lantern Road Guild pays for every one you put down. Don't go in below level 3.",opts:[["I will deal with them.",-1,()=>Vt(5,"news of the goblins")]]}],Brakka:()=>[{line:`A ${Es[x.cls].name}, eh? Tools, lessons, and I'll make your weapon sing if you bring me ore and coin.`,opts:[["Show me your wares",-1,dx],["Where do I find ore?",1],["Later."]]},{line:"Copper sits in the red rocks of the Emberstone Hills, west of here. Iron and starsilver are deeper, in the goblin caves. Buy a pickaxe and let me teach you to swing it.",opts:[["Thanks."]]}],Mira:()=>[{line:"Herbs, pills, salves! The forest is full of medicine, if you know which plants to pick. Careful with red-capped mushrooms: they bite back.",opts:[["Show me your shop",-1,fx],["What grows around here?",1],["Just looking."]]},{line:"Dewleaf by the forest path, moonpetal on the lake shore after dark, emberroot and red soil in the Emberstone Hills, silverfern deep among the pines. Berries and brown caps are good to eat. Foxglove and red caps are poison.",opts:[["Thank you, Mira."]]}],Wen:()=>[{line:x.outfit==="festival"?"Oh, my silks look lovely on you!":"Threadwell clothes, stitched by hand. Anything you buy, I send to your closet at home.",opts:[["Show me the clothes",-1,hx],["Not today."]]}],Hessa:()=>[{line:x.guild?`Welcome back, ${vn[x.guild.rank].name}-rank ${x.name}. The board has fresh notices every morning.`:"The Lantern Road Guild takes anyone willing to work, even little ones for errands. Register here for a guild card. Then bring me notices from the board, or pick a job I offer you.",opts:[["Reception desk",-1,wx],["How do ranks work?",1],["Goodbye."]]},{line:"Copper, Iron, Silver, Gold, Jade. Finish jobs and grow stronger, and I stamp a better badge. Higher ranks get the goblin bounties and the Warren clearing.",opts:[["Understood."]]}],Kaelen:()=>x.sect?[{line:"Disciple. The Mission Pavilion has work, and the sect rewards effort with merit.",opts:[["Show me sect missions",-1,()=>ux("sect")],["Merit exchange",-1,bR],["Farewell."]]}]:x.level>=10?[{line:"Your spirit veins have opened. The Azure Pine Sect on Skyreach Peak would take you as an outer disciple. Will you join?",opts:[["I will join the sect.",-1,()=>{x.sect=!0,Gi("Azure Pine Sect"),le("You are now an outer disciple of the Azure Pine Sect. Sect missions pay merit.")}],["Not yet."]]}]:[{line:`I look for children whose spirit veins have awakened. You are level ${x.level}. Reach level 10, the Awakened Vein realm, and I will test you.`,opts:[["What does the sect offer?",1],["I will train."]]},{line:"Teaching, manuals, robes, and the road up Skyreach Peak. Disciples earn merit from sect missions, not coins.",opts:[["I understand."]]}],Tomo:()=>[{line:x.age<12?"Race you to the training yard! Last one there is a slime!":"We're not kids anymore, huh? I'm going to join the Skyreach Sect one day.",opts:[["You're on!",-1,()=>Vt(5,"playing with Tomo")],["Maybe later."]]}]};function MR(){for(let[n,e,t,i,s,r,o,a]of yR){let{holder:l,rig:c}=Tu(Zn[s],r,o);l.position.set(t[0],0,t[1]);let u={name:n,role:e,g:l,rig:c,work:new E(t[0],0,t[1]),home:new E(i[0],0,i[1]),talk:vR[n],st:{phase:F()*6},old:a,child:n==="Tomo"};I_(u,jR[n]||{})}for(let n of KR){let{holder:e,rig:t}=Tu(Zn[n.look],n.rules,n.h);e.position.set(n.route[0][0],0,n.route[0][1]);let i={name:n.name,role:n.role,g:e,rig:t,route:n.route.map(([s,r])=>new E(s,0,r)),ri:0,wait:0,work:new E(n.route[0][0],0,n.route[0][1]),home:new E(n.home[0],0,n.home[1]),talk:()=>QR(i),st:{phase:F()*6},old:n.old};n.prop&&JR(i,n.prop),I_(i,n)}}function I_(n,e){Object.assign(n,{kind:"npc",lv:e.lv||3,hp:0,max:0,dead:0,grade:e.guard?"Village guard":"Villager",guard:!!e.guard,teach:e.teach,house:e.house,nightOwl:!!e.guard,info:e}),n.max=n.hp=40+n.lv*(n.guard?25:10),Si.push(n),on(n.g.position,2.3,()=>n.dead>0?"":$o(n)?`${n.name} is asleep`:`E: Talk to ${n.name}`,()=>{n.dead>0||($o(n)?le(`${n.name} is sleeping. Come back in the morning.`):vA(n))})}var $o=n=>x&&!n.nightOwl&&(x.hour<6||x.hour>21.5)&&n.g.position.distanceTo(n.home)<.8,zp=[];async function ER(){let n=await ml.loadAsync((window.NINEFOLD_ASSETS||{}).fox||"assets/fox.glb"),e=new _n().setFromObject(n.scene),i=1.3/(e.max.z-e.min.z||e.max.x-e.min.x);for(let[s,r,o]of[[-15,62,3],[18,72,5],[-30,86,7],[8,96,9],[40,80,8],[-55,70,6]]){let a=new xe;a.position.set(s,Gt(s,r),r),ge.add(a);let l=Ff(n.scene);l.scale.setScalar(i*(1+o*.04)),a.add(l),l.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.material=f.material.clone())});let c=new Ro(l),u=f=>n.animations.find(g=>g.name===f)||n.animations[0],h={idle:c.clipAction(u("Survey")),walk:c.clipAction(u("Walk")),run:c.clipAction(u("Run"))};h.idle.play();let d=new un(10477823,.6,3,2);d.position.set(0,.6,.5),a.add(d),zp.push({kind:"fox",name:"Spirit fox",grade:"Common beast",g:a,m:l,mixer:c,acts:h,cur:"idle",home:new E(s,0,r),lv:o,hp:30+o*15,max:30+o*15,cd:0,dead:0})}}function L_(n,e){n.cur!==e&&(n.acts[e].reset().fadeIn(.2).play(),n.acts[n.cur].fadeOut(.2),n.cur=e)}var dn=null;function Jn(n,e){dn={title:n,render:e,at:ne.clone()},sx(),de("panel").style.display="block",document.pointerLockElement&&document.exitPointerLock()}function Ti(){dn=null,de("panel").style.display="none"}function sx(){if(!dn)return;let{head:n,rows:e}=dn.render();dn.rows=e,de("pTitle").textContent=dn.title,de("pHead").innerHTML=n||"",de("pRows").innerHTML=e.length?e.map((t,i)=>`<div class="prow"><div class="pt"><b${t.col?` style="color:${t.col}"`:""}>${Ot(t.label)}</b>${t.sub?`<div class="small">${t.sub}</div>`:""}</div>${t.btn?`<button data-i="${i}"${t.off?" disabled":""}>${Ot(t.btn)}</button>`:""}</div>`).join(""):'<div class="small" style="padding:8px 0">Nothing here yet.</div>'}de("pRows").onclick=n=>{let e=n.target.dataset.i;if(e===void 0||!dn)return;let t=dn.rows[+e];!t||t.off||(t.act(),x&&Qo(),sx())};de("pClose").onclick=Ti;var Ri=n=>x.inv[n]||0;function Dn(n,e=1,t){x.inv[n]=Ri(n)+e,t||le(`+${e} ${sn[n].name}`)}function er(n,e=1){x.inv[n]=Ri(n)-e,x.inv[n]<=0&&delete x.inv[n]}var rx=n=>Object.entries(n).map(([e,t])=>`${t} ${sn[e].name}`).join(" + "),ox=n=>Object.entries(n).every(([e,t])=>Ri(e)>=t);function Nu(n){return Object.keys(x.inv).filter(e=>sn[e]&&sn[e].price&&n(e)).map(e=>{let t=Ri(e),i=sn[e].price;return{label:`${sn[e].name} \xD7${t}`,col:W_[sn[e].tier],sub:`${sn[e].tier} \xB7 sells for ${i} coins each`,btn:`Sell all (${t*i})`,act:()=>{x.coins+=t*i,er(e,t),le(`Sold ${t} ${sn[e].name} for ${t*i} coins.`)}}})}function wR(n){er(n,1),n==="healpill"&&(x.hp=Bi(x),le("Warmth spreads through you. Health restored.")),n==="spiritpill"&&Vt(40+x.level*15,"a spirit-gathering pill"),n==="berries"&&(x.energy=Math.min(100,x.energy+25),le("Sweet and juicy. +25 energy.")),n==="browncap"&&(x.energy=Math.min(100,x.energy+15),x.hp=Math.min(Bi(x),x.hp+10),le("A nutty, earthy taste. +15 energy.")),n==="redcap"&&(le("Your stomach twists. That mushroom was poisonous!"),jo(25,"a poisonous mushroom"))}var ax=["Elder Varn","Brakka","Mira","Granny Lio"],jn=n=>Cu.find(e=>e.id===n),_l=n=>{let e=jn(n.id);return e.type==="gather"?Math.min(e.need,Ri(e.target)):n.have},Gp=n=>_l(n)>=jn(n.id).need,Ms=(n,e)=>n.type==="deliver"?`${n.title} to ${e?e.to:ax[x.day%4]}`:n.title,qo=n=>[n.coins?`${n.coins} coins`:"",n.merit?`${n.merit} merit`:"",`${n.xp} XP`].filter(Boolean).join(", ");function Sp(n){n.board==="guild"&&!x.guild&&(x.guild={rank:0,jobs:0},le("You sign the guild ledger. You are now a Copper-rank adventurer."));let e={id:n.id,have:0};n.type==="deliver"&&(e.to=ax[x.day%4],Dn("parcel",1,!0),le(`You take a sealed parcel for ${e.to}.`)),x.quests.push(e),le(`Job accepted: ${Ms(n,e)}.`)}function lx(n){x.quests=x.quests.filter(e=>e!==n),jn(n.id).type==="deliver"&&Ri("parcel")&&er("parcel"),le("You tear the notice and pin it back on the board.")}function cx(n){let e=jn(n.id);if(e.type==="gather"&&er(e.target,e.need),x.quests=x.quests.filter(t=>t!==n),(x.doneDay||(x.doneDay={}))[e.id]=x.day,e.coins&&(x.coins+=e.coins),e.merit&&(x.merit+=e.merit),Vt(Math.round(e.xp*(e.board==="sect"&&x.outfit==="sect"?1.1:1)),e.title),le(`Reward collected: ${qo(e)}.`),e.board==="guild"){x.guild.jobs++;let t=vn[x.guild.rank+1];t&&x.guild.jobs>=t.jobs&&x.level>=t.lv&&(x.guild.rank++,Gi(`${t.name} rank adventurer`),le(`The clerk stamps your guild badge. You are now ${t.name} rank: harder, better-paid jobs are open.`))}}function Rp(n){for(let e of x.quests){let t=jn(e.id);(t.type==="hunt"&&(t.target===n||n==="boss"&&t.target==="goblin")||t.type==="clear"&&n==="boss")&&e.have<t.need&&(e.have++,e.have>=t.need&&le(`Job done: ${t.title}. Report it at the ${t.board==="guild"?"guild reception desk":"sect pavilion (talk to Kaelen)"}.`))}}function ux(n){Jn(n==="guild"?"Lantern Road Guild \xB7 Quest board":"Azure Pine Sect \xB7 Mission Pavilion",()=>{let e=x.guild?x.guild.rank:0,t=[];for(let s of x.quests){let r=jn(s.id);if(r.board!==n)continue;let o=Gp(s);t.push({label:"\u25B6 "+Ms(r,s),col:o?"#7ee08a":"#f1c86a",sub:`${Ot(r.text)} Progress ${_l(s)}/${r.need}. Reward: ${qo(r)}.`,btn:o?"Collect reward":"Give up",act:()=>o?cx(s):lx(s)})}for(let s of Cu){if(s.board!==n||x.quests.some(l=>l.id===s.id))continue;let r=x.doneDay&&x.doneDay[s.id]===x.day,o=n==="guild"&&s.rank>e,a=x.quests.length>=4;t.push({label:Ms(s),sub:`${n==="guild"?`<b>${vn[s.rank].name}</b> \xB7 `:""}${Ot(s.text)} Reward: ${qo(s)}.${o?` <i>Needs ${vn[s.rank].name} rank.</i>`:""}${r?" <i>Done today; a new notice goes up tomorrow.</i>":""}${a&&!o&&!r?" <i>You already carry 4 jobs.</i>":""}`,btn:"Accept",off:o||r||a,act:()=>Sp(s)})}let i;if(n==="guild"){let s=x.guild&&vn[x.guild.rank+1];i=x.guild?`<div>Rank <b>${vn[x.guild.rank].name}</b> \xB7 ${x.guild.jobs} jobs done${s?` \xB7 ${s.name} rank needs ${s.jobs} jobs and level ${s.lv}`:""}</div>`:"<div>Not registered yet. Accepting a job signs you into the guild ledger.</div>",i+="<div>Gather jobs: bring the items in your bag. Hunt jobs: defeat the beasts after accepting.</div>"}else i=`<div>Merit <b>${x.merit}</b>. Sect missions pay merit, spent at Kaelen's merit exchange.</div>`;return{head:i,rows:t}})}function hx(){Jn("Threadwell tailor",()=>({head:`<div>You have <b>${x.coins}</b> coins. Clothes you buy are sent to the closet in your home.</div>`,rows:Object.entries(Nn).filter(([n,e])=>e.price).map(([n,e])=>{let t=x.wardrobe.includes(n);return{label:e.name,sub:`${e.price} coins \xB7 ${e.note}`,btn:t?"Owned":"Buy",off:t||x.coins<e.price,act:()=>{x.coins-=e.price,x.wardrobe.push(n),le(`You bought the ${e.name}. It is waiting in your closet at home.`)}}})}))}function Uu(){Jn("Your closet",()=>({head:"<div>Choose what to wear. New clothes come from the Threadwell tailor on the market square.</div>",rows:x.wardrobe.map(n=>({label:Nn[n].name,sub:Nn[n].note,btn:x.outfit===n?"Wearing":"Wear",off:x.outfit===n,act:()=>{x.outfit=n,qp(),le(`You change into your ${Nn[n].name.toLowerCase()}.`)}}))}))}function dx(){Jn("Brakka's smithy",()=>{let n=[],e=x.gear||0,t=x.weapon?ci[x.weapon].name.toLowerCase():"weapon",i=(s,r,o,a,l)=>n.push({label:s,sub:`${o} coins \xB7 ${r}`,btn:a?"Owned":"Buy",off:a||x.coins<o,act:()=>{x.coins-=o,l()}});i("Pickaxe","breaks ore rocks",40,x.tools.pickaxe,()=>{x.tools.pickaxe=1,le("You buy a sturdy iron pickaxe.")}),i("Sickle","cuts herbs without killing the plant",25,x.tools.sickle,()=>{x.tools.sickle=1,le("You buy a small curved sickle.")});for(let s of["practice_sword","iron_sword","wraps","gauntlets"]){let r=ci[s],o=x.weapons.includes(s);n.push({label:r.name,sub:`${r.price} coins \xB7 ${r.kind==="sword"?"sword":"fist"} weapon, power \xD7${r.pow}${Pu[x.cls]===r.kind?" \xB7 suits your path":""}`,btn:o?"Owned":"Buy",off:o||x.coins<r.price,act:()=>{x.coins-=r.price,x.weapons.push(s),x.weapon||Yo(s),le(`You buy the ${r.name}.${x.weapon===s?" You hold it now.":" Equip it from your bag."}`)}})}if(i("Mining lesson","learn to find the seam in a rock",30,x.skills.mining,()=>{x.skills.mining=1,Vt(20,"a mining lesson"),le("Brakka shows you where to strike. You can now mine ore.")}),e<5){let s=cR[e+1],r=x.fate&&x.fate.secret===3,o=r?{coins:Math.ceil(s.coins/2),ore:Object.fromEntries(Object.entries(s.ore).map(([a,l])=>[a,Math.ceil(l/2)]))}:s;n.push({label:`Upgrade your ${t} to +${e+1}`,sub:`${o.coins} coins + ${rx(o.ore)} \xB7 each step adds 25% damage`,btn:"Forge",off:x.coins<o.coins||!ox(o.ore),act:()=>{x.coins-=o.coins;for(let[a,l]of Object.entries(o.ore))er(a,l);x.gear=e+1,Ai("smithing",4),le(`Brakka hammers your ${t} to +${e+1}. It hits harder now.`)}})}else n.push({label:`Your ${t} is +5`,sub:"Brakka has nothing left to teach this steel."});return n.push(...Nu(s=>["copper","iron","starsilver","tusk"].includes(s))),{head:`<div>You have <b>${x.coins}</b> coins. Your ${t} is +${e}. Brakka buys ore and goblin tusks.</div>`,rows:n}})}function fx(){Jn("Mira's herb shop",()=>{let n=[],e=x.skills.alchemy;n.push({label:"Salve treatment",sub:"5 coins \xB7 heals you fully",btn:"Heal",off:x.coins<5,act:()=>{x.coins-=5,x.hp=Bi(x),le("Mira's salve heals you fully.")}}),n.push({label:"Alchemy lesson",sub:"50 coins \xB7 learn to brew pills from herbs",btn:e?"Learned":"Learn",off:e||x.coins<50,act:()=>{x.coins-=50,x.skills.alchemy=1,Vt(30,"an alchemy lesson"),le("Mira teaches you to read the heat of a pill furnace.")}});for(let[t,i]of[["healpill",{dewleaf:2}],["spiritpill",{moonpetal:2,emberroot:1}]])n.push({label:`Brew: ${sn[t].name}`,sub:`${rx(i)}${e?"":" \xB7 needs the alchemy lesson"}`,btn:"Brew",off:!e||!ox(i),act:()=>{for(let[s,r]of Object.entries(i))er(s,r);Dn(t,F()<kn("alchemy")/120?2:1),Ai("alchemy",3),Vt(10,"alchemy")}});return n.push(...Nu(t=>["dewleaf","moonpetal","emberroot","foxcore","redcap","browncap","berries","silverfern"].includes(t))),{head:`<div>You have <b>${x.coins}</b> coins. Mira buys herbs, mushrooms and fox spirit cores.</div>`,rows:n}})}function bR(){Jn("Azure Pine Sect \xB7 Merit exchange",()=>({head:`<div>Merit <b>${x.merit}</b></div>`,rows:[{label:"Azure Pine robe",sub:`${Nn.sect.merit} merit \xB7 ${Nn.sect.note}`,btn:x.wardrobe.includes("sect")?"Owned":"Exchange",off:x.wardrobe.includes("sect")||x.merit<Nn.sect.merit,act:()=>{x.merit-=Nn.sect.merit,x.wardrobe.push("sect"),le("You receive a blue disciple robe. It is in your closet at home.")}},{label:"Pine-breath manual",sub:"80 merit \xB7 +25% XP while meditating",btn:x.manual?"Learned":"Exchange",off:x.manual||x.merit<80,act:()=>{x.merit-=80,x.manual=!0,le("You memorize the Pine-breath manual. Meditation is faster now.")}}]}))}function TR(){let n=x.weapons.map(e=>{let t=ci[e],i=Pu[x.cls]===t.kind;return{label:t.name,col:"#f1c86a",sub:`${t.kind} weapon \xB7 power \xD7${t.pow}${i?" \xB7 suits your path":" \xB7 not your path (60% power)"}`,btn:x.weapon===e?"Holding":"Equip",off:x.weapon===e,act:()=>Yo(e)}});return x.weapon&&n.push({label:"Put your weapon away",sub:"Fight bare-handed",btn:"Unequip",act:()=>Yo(null)}),x.weapons.length||n.push({label:"No weapon",sub:"Buy one from Brakka (swords, fist weapons) or Sable (staffs, crystals), or find one in the wild."}),n}function SR(){let n=Object.keys(Mu).filter(e=>kn(e)>0).map(e=>`${Mu[e]} ${kn(e)}`);return{label:"Skills (grow with practice)",sub:n.length?n.join(" \xB7 "):"None yet. Fight, gather, ride and talk to improve."}}function RR(){let n=Object.keys(x.rel).sort((e,t)=>Nr(t)-Nr(e)).slice(0,8);return{label:"People you know",sub:n.length?n.map(e=>`${Ot(e)}: ${Ou(e)}`).join(" \xB7 "):"Talk to people to get to know them."}}function Du(){Jn("Your bag",()=>{let n=[...TR(),SR(),RR(),...Object.keys(x.inv).filter(s=>sn[s]).sort().map(s=>{let r=sn[s],o=Ri(s),a={label:`${r.name} \xD7${o}`,col:W_[r.tier],sub:r.tier?`${r.tier}${r.note?" \xB7 "+r.note:""}${r.price?` \xB7 sells for ${r.price} coins`:""}`:"Job item"};return r.use&&(a.btn=r.use,a.act=()=>wR(s)),a})],e=[x.tools.pickaxe&&"pickaxe",x.tools.sickle&&"sickle"].filter(Boolean).join(", ")||"none",t=[x.skills.mining&&"mining",x.skills.alchemy&&"alchemy"].filter(Boolean).join(", ")||"none",i=x.quests.map(s=>{let r=jn(s.id);return`<div>\u25B8 ${Ot(Ms(r,s))}: ${_l(s)}/${r.need}</div>`}).join("");return{head:`<div class="bl"><span><b>${x.coins}</b> coins${x.sect?` \xB7 <b>${x.merit}</b> merit`:""}</span><span>${x.weapon?Ot(ci[x.weapon].name)+" +"+(x.gear||0):"No weapon"}</span></div>
      <div class="bl"><span>Guild: ${x.guild?vn[x.guild.rank].name+" rank":"not registered"}</span><span>Sect: ${x.sect?"Azure Pine disciple":"none"}</span></div>
      <div class="bl"><span>Tools: ${e}</span><span>Skills: ${t}</span></div>
      <div class="bl"><span>Wearing: ${Nn[x.outfit].name}</span><span>${x.house?"Owns the east cottage":"Lives with Granny Lio"}</span></div>${i?'<div style="margin-top:4px;color:var(--gold)">Jobs</div>'+i:""}`,rows:n}})}function ws(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let r=new wo(i);return r.colorSpace=Wt,r.anisotropy=4,r.userData={c:i,g:s},r}function xl(n,e,t,i="#4a3220"){n.fillStyle=i,n.fillRect(0,0,e,t);for(let s=0;s<60;s++){n.strokeStyle=`rgba(0,0,0,${.05+F()*.1})`,n.lineWidth=1+F()*2,n.beginPath();let r=F()*t;n.moveTo(0,r),n.bezierCurveTo(e*.3,r+F()*8-4,e*.7,r+F()*8-4,e,r+F()*6-3),n.stroke()}n.strokeStyle="rgba(0,0,0,.5)",n.lineWidth=8,n.strokeRect(4,4,e-8,t-8)}function Un(n,e,t,i,s,r="#f1c86a"){n.font=`700 ${s}px Georgia, serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(0,0,0,.6)",n.fillText(e,t+2,i+2),n.fillStyle=r,n.fillText(e,t,i)}function Lr(n,e,t,i,s,r,o,a=ge){let l=new xe;l.position.set(i,s,r),l.rotation.y=o,a.add(l),H(rt(n+.1,e+.1,.08,.02),X.darkwood,0,0,-.03,l);let c=H(new Ft(n,e),re({map:t,roughness:.8}),0,0,.015,l,!1);return l}var Oo=new E(-23,0,1);{Dr(Oo.x,Oo.z,10,7,4.6,Math.PI/2,X.stone);let n=ws(512,128,(i,s,r)=>{xl(i,s,r),Un(i,"LANTERN ROAD GUILD",s/2+30,r/2+4,40),i.fillStyle="#f1c86a",i.beginPath(),i.moveTo(44,30),i.lineTo(76,30),i.lineTo(82,98),i.lineTo(38,98),i.closePath(),i.fill(),i.fillStyle="#ffeaa0",i.fillRect(50,44,20,40)});Lr(3.4,.85,n,Oo.x+3.75,3.55,Oo.z,Math.PI/2);for(let i of[-1,1]){let s=new xe;s.position.set(Oo.x+3.9,2.6,Oo.z+i*1.1),ge.add(s),H(new Ce(.12,.16,.32,6),X.iron,0,0,0,s);let r=H(new Ce(.1,.1,.24,6),re({color:16765578,emissive:16752704,emissiveIntensity:0}),0,0,0,s,!1);In.lanterns.push(r.material)}let e=new xe;e.position.set(-17.4,0,5.2),e.rotation.y=Math.PI/2-.35,ge.add(e);for(let i of[-1,1])H(new Ce(.07,.09,2.6,8),X.darkwood,i*1.05,1.3,0,e);let t=ws(512,384,(i,s,r)=>{i.fillStyle="#7a5634",i.fillRect(0,0,s,r);for(let o=0;o<900;o++)i.fillStyle=`rgba(${F()>.5?255:0},${F()>.5?200:0},0,.08)`,i.fillRect(F()*s,F()*r,2,2);Un(i,"JOBS \xB7 BOUNTIES",s/2,30,30,"#ffe7b0");for(let o=0;o<7;o++){let a=30+o%4*120+F()*10,l=62+Math.floor(o/4)*160+F()*14,c=100,u=130;i.save(),i.translate(a+c/2,l+u/2),i.rotate((F()-.5)*.12),i.fillStyle=["#efe3c4","#f4ead2","#e8d8b0"][o%3],i.fillRect(-c/2,-u/2,c,u),i.fillStyle="#5a3a20",i.font="700 13px Georgia",i.textAlign="center",i.fillText(["WANTED","GATHER","BOUNTY","DELIVER","HELP","ORE","GOBLINS"][o],0,-u/2+18),i.fillStyle="rgba(60,40,20,.55)";for(let h=0;h<6;h++)i.fillRect(-c/2+10,-u/2+32+h*13,c-20-F()*30,3);i.fillStyle="#b02a20",i.beginPath(),i.arc(0,-u/2+4,5,0,7),i.fill(),i.restore()}});Lr(2,1.5,t,0,1.75,0,0,e);for(let i of[-1,1]){let s=H(Ve(2.5,.06,.7),X.roof,0,2.72,i*.18,e);s.rotation.x=i*.5}et(-17.4,5.2,1,1,3),on(new E(-16.6,0,5.5),2.2,()=>"E: Read the quest board",()=>jp())}{let n=ws(512,128,(o,a,l)=>{xl(o,a,l,"#5a2a30"),Un(o,"THREADWELL",a/2,l/2-8,46,"#ffe0e8"),Un(o,"tailor \xB7 clothes for every life",a/2,l/2+34,20,"#f6c8d0")});Lr(2.2,.55,n,-5.5,3.25,11.62,Math.PI);let e=ws(128,384,(o,a,l)=>{o.fillStyle="#2c4c9a",o.fillRect(0,0,a,l),o.fillStyle="#e8f0ff",o.fillRect(8,8,a-16,4),o.fillRect(8,l-12,a-16,4),o.fillStyle="#e8f0ff";for(let c=0;c<4;c++)o.beginPath(),o.moveTo(a/2,90+c*34),o.lineTo(a/2-22-c*8,130+c*34),o.lineTo(a/2+22+c*8,130+c*34),o.fill();o.fillRect(a/2-5,226,10,26),o.font="700 22px Georgia",o.textAlign="center",o.fillText("AZURE",a/2,300),o.fillText("PINE",a/2,326)}),t=new xe;t.position.set(7.6,0,-8),ge.add(t),H(new Ce(.05,.06,3.4,8),X.darkwood,0,1.7,0,t),H(new Ce(.03,.03,.8,6),X.darkwood,0,3.2,0,t).rotation.z=Math.PI/2;let i=new Ft(.7,2.1,1,10),s=i.attributes.position;for(let o=0;o<s.count;o++)s.setZ(o,Math.sin(s.getY(o)*3)*.04);i.computeVertexNormals();let r=H(i,re({map:e,side:yt,roughness:.9}),0,2.12,.05,t);r.rotation.y=-.6,et(7.6,-8,.2,.2,4)}var Su;function Wp(){let{g:n}=Su.userData,e=384;xl(n,e,192,"#5a4028"),x&&x.house?(Un(n,"HOME OF",e/2,60,30,"#ffe7b0"),Un(n,(x.name||"").toUpperCase().slice(0,14),e/2,120,40)):(Un(n,"FOR SALE",e/2,62,44),Un(n,"800 coins \xB7 ask the Elder",e/2,128,24,"#ffe7b0")),Su.needsUpdate=!0}{Su=ws(384,192,()=>{}),Wp();let n=new xe;n.position.set(20.3,0,4.6),n.rotation.y=-Math.PI/2+.4,ge.add(n),H(new Ce(.05,.06,1.6,8),X.darkwood,0,.8,0,n),Lr(.9,.45,Su,0,1.4,.06,0,n)}function AR(){Jn("Your cottage",()=>({head:"<div>A quiet room with a bed, a closet and a storage chest. It is yours for this whole life.</div>",rows:[{label:"Sleep until morning",sub:"Restores health and energy",btn:"Sleep",act:()=>{Ti(),sm()}},{label:"Closet",sub:`${x.wardrobe.length} outfits`,btn:"Open",act:()=>Uu()},{label:"Storage chest",sub:Object.keys(x.chest).length?Object.entries(x.chest).map(([n,e])=>`${sn[n].name} \xD7${e}`).join(", "):"Empty",btn:"Store all materials",off:!Object.keys(x.inv).some(n=>sn[n].price),act:()=>{for(let n of Object.keys(x.inv))sn[n].price&&(x.chest[n]=(x.chest[n]||0)+Ri(n),delete x.inv[n]);le("You store your materials in the chest.")}},{label:"Take everything from the chest",btn:"Take",off:!Object.keys(x.chest).length,act:()=>{for(let[n,e]of Object.entries(x.chest))Dn(n,e,!0);x.chest={},le("You take everything from the chest.")}}]}))}on(new E($t.x+3.6,0,$t.z-.2),1.5,()=>"E: Open your closet",()=>Uu());var cl=[];function Pr(n,e,t=1){let i=new xr(n,t),s=i.attributes.position,r=new E;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);let a=1+Math.sin(r.x*5+e)*.13+Math.sin(r.y*7+e*2)*.1+Math.sin(r.z*6+e*3)*.1;r.multiplyScalar(a),r.y<0&&(r.y*=.35),s.setXYZ(o,r.x,r.y,r.z)}return i.computeVertexNormals(),i}var CR={copper:re({color:14189898,metalness:.85,roughness:.35}),iron:re({color:10791604,metalness:.9,roughness:.3}),starsilver:re({color:14217471,emissive:7323903,emissiveIntensity:1.6,metalness:.5,roughness:.15})},Vo=re({map:tt.stone,color:11576468,roughness:.9}),N_=n=>Z_("leaf"+n,()=>re({color:n,roughness:.7,side:yt})),U_=(()=>{let n=new Pt(.12,10,6);return n.scale(.55,.12,1),n.translate(0,0,.11),n})();function PR(n,e,t){let i=Gt(e,t),s=new xe;s.position.set(e,i,t),ge.add(s);let r=sn[n].ore,o=F()*100;if(r){let l=n==="starsilver"?.8:.65,c=H(Pr(l,o),Vo,0,.05,0,s);c.rotation.y=o;for(let u=0;u<(n==="starsilver"?9:7);u++){let h=new E(F()-.5,F()*.7+.1,F()-.5).normalize(),d=H(new Na(n==="starsilver"?.13:.12),CR[n],h.x*l*.9,.05+h.y*l*.4,h.z*l*.9,s);d.rotation.set(F()*3,F()*3,0),d.scale.y=n==="starsilver"?2:1.2}et(e,t,l*1.6,l*1.6,.7)}else{let l=uR[n];for(let c=0;c<8;c++){let u=H(U_,N_(l.leaf),0,.04+c%3*.03,0,s);u.rotation.set(-.35-c%3*.2,c/8*Math.PI*2+F()*.3,0,"YXZ"),u.scale.setScalar(.9+F()*.5)}if(n==="dewleaf")for(let c=0;c<6;c++)H(new Pt(.018,8,6),re({color:13627391,roughness:0,metalness:.1,transparent:!0,opacity:.7}),(F()-.5)*.3,.1,(F()-.5)*.3,s,!1);if(n==="moonpetal"){H(new Ce(.008,.01,.35,5),N_(4160090),0,.18,0,s);let c=new xe;c.position.y=.36,s.add(c);let u=re({color:15266047,emissive:9416959,emissiveIntensity:0,roughness:.4,side:yt});s.userData.glow=u;for(let h=0;h<6;h++){let d=H(U_,u,0,0,0,c,!1);d.scale.set(.6,1,.6),d.rotation.set(-.6,h/6*Math.PI*2,0,"YXZ")}}if(n==="emberroot"&&H(new Pt(.1,12,8),re({color:13123610,emissive:6295552,emissiveIntensity:.5,roughness:.6}),0,.03,0,s).scale.set(1,.7,1),n==="silverfern")for(let c=0;c<5;c++)H(new Ft(.12,.55),re({color:12376272,metalness:.4,roughness:.4,side:yt}),0,.25,0,s,!1).rotation.set(-.4,c*1.25,0,"YXZ")}let a={id:n+cl.length,kind:n,g:s,rock:r};a.it={pos:s.position,range:r?1.7:1.4,prompt:()=>mx(a),use:()=>IR(a)},Ko.push(a.it),cl.push(a)}var px=n=>(x.nodes[n.id]||-1)!==x.day;function mx(n){let e=sn[n.kind];return n.rock?x.tools.pickaxe?x.skills.mining?`E: Mine ${e.name}`:`${e.name} rock \xB7 needs the mining lesson (Brakka)`:`${e.name} rock \xB7 needs a pickaxe (Brakka)`:n.kind==="moonpetal"&&x.hour>5.5&&x.hour<19?"Moonpetal \xB7 its flower only opens at night":x.tools.sickle?`E: Cut ${e.name}`:`${e.name} \xB7 needs a sickle (Brakka)`}function IR(n){if(!px(n))return;let e=sn[n.kind];if(n.rock?!(x.tools.pickaxe&&x.skills.mining):!x.tools.sickle){le(mx(n));return}if(n.kind==="moonpetal"&&x.hour>5.5&&x.hour<19){le("The moonpetal is closed tight. Come back after dark.");return}if(x.energy<3){le("Too tired. Eat or sleep first.");return}x.energy-=n.rock?4:1.5,vs=.3;let t=n.kind==="starsilver"?1:n.rock?1+(F()<.5?1:0):1+(F()<.4?1:0),i=n.rock?"mining":"herbalism",s=F()<kn(i)/150?1:0;Ai(i,2),Dn(n.kind,t+s),Vt(n.rock?6:3,n.rock?"mining":"herb gathering"),x.nodes[n.id]=x.day,Xp()}function Xp(){if(x)for(let n of cl){let e=px(n);n.g.visible=e||n.rock,n.it.range=e?n.rock?1.7:1.4:0,n.rock&&n.g.children.forEach((t,i)=>{i>0&&(t.visible=e)})}}for(let[n,e,t]of Ep)PR(n,e,t);var Ap=[];function D_(n,e,t){let i=Gt(e,t),s=new xe;if(s.position.set(e,i,t),s.rotation.y=F()*6,ge.add(s),n==="berries"){H(Pr(.45,F()*50,2),re({color:4155950,roughness:.9}),0,.35,0,s).scale.set(1,.8,1);let a=re({color:3811978,roughness:.3});for(let l=0;l<14;l++){let c=new E(F()-.5,F()*.8,F()-.5).normalize();H(new Pt(.035,8,6),a,c.x*.45,.35+c.y*.32,c.z*.45,s,!1)}s.userData.fruit=s.children.slice(1)}else{let o=n==="redcap";for(let a=0;a<3+Math.floor(F()*3);a++){let l=.6+F()*.7,c=(F()-.5)*.4,u=(F()-.5)*.4;H(new Ce(.022*l,.03*l,.12*l,8),re({color:15787728}),c,.06*l,u,s,!1);let h=H(new Pt(.07*l,14,8,0,6.3,0,Math.PI/2),re({color:o?13116442:9067058,roughness:.6}),c,.11*l,u,s,!1);if(h.scale.y=.7,o)for(let d=0;d<5;d++){let f=F()*6.3,g=F()*.05*l;H(new Pt(.009*l,6,4),re({color:16777215}),c+Math.cos(f)*g,.11*l+.035*l,u+Math.sin(f)*g,s,!1)}}}let r={id:"f"+Ap.length,kind:n,g:s};Ap.push(r),r.it={pos:s.position,range:1.3,prompt:()=>n==="berries"?"E: Pick sweetberries":n==="redcap"?"E: Pick the red-capped mushrooms":"E: Pick the brown mushrooms",use:()=>{if((x.nodes[r.id]||-1)===x.day)return;x.nodes[r.id]=x.day;let o=2+Math.floor(F()*3);Dn(n,o),Vt(1,"foraging"),Yp()}},Ko.push(r.it)}function Yp(){if(x)for(let n of Ap){let e=(x.nodes[n.id]||-1)!==x.day;n.it.range=e?1.3:0,n.kind==="berries"?n.g.userData.fruit.forEach(t=>t.visible=e):n.g.visible=e}}{for(let _=0;_<26;_++){let p=(F()-.5)*120,m=40+F()*80;Math.abs(p)<3||Math.hypot(p-70,m-60)<23||Math.hypot(p-wi.x,m-wi.z)<7||D_(_%3===0?"berries":_%3===1?"browncap":"redcap",p,m)}for(let[_,p]of[[-27,-14],[27,20],[-30,22],[24,-22]])D_("berries",_,p);let n=[],e=(()=>{let _=[];for(let p=0;p<9;p++){let m=new Ft(.16,.7,1,4),M=m.attributes.position;for(let v=0;v<M.count;v++){let y=M.getY(v)+.35;M.setX(v,M.getX(v)*(1-y/.8)),M.setZ(v,y*y*.5),M.setY(v,y)}m.rotateX(-.5),m.rotateY(p/9*Math.PI*2),_.push(m)}return yi(_)})(),t=(_,p,m,M)=>{let v=[new Ce(.01,.014,_,5).translate(0,_/2,0)];for(let y=0;y<m;y++){let P=new Pt(M,8,6);P.scale(1,1.4,1);let b=y*2.4,A=_*(.55+.45*y/m);P.translate(Math.cos(b)*p,A,Math.sin(b)*p),v.push(P)}return yi(v.map(y=>y.toNonIndexed()))},i=(()=>{let _=[new Ce(.02,.045,1.5,6,1,!0).translate(0,.75,0).toNonIndexed()];for(let m=0;m<9;m++){let M=.55+m*.11,v=m*2.39996,y=.5-m*.025,P=new Ft(y,y).translate(0,y/2,0);P.rotateZ(-.9+m*.05).rotateY(v).translate(Math.cos(v)*.03,M,Math.sin(v)*.03),_.push(P.toNonIndexed())}let p=new Ft(.45,.45).translate(0,1.5+.22,0);return _.push(p.toNonIndexed(),p.clone().rotateY(Math.PI/2).toNonIndexed()),yi([_[0],yi(_.slice(1))],!0)})(),s=(()=>{let _=[new Ce(.012,.016,.8,5).translate(0,.4,0)];for(let p=0;p<3;p++)_.push(new Pt(.06,8,6).translate((p-1)*.08,.78+p%2*.08,0));return yi(_.map(p=>p.toNonIndexed()))})(),r=(()=>{let _=[];for(let p=0;p<12;p++){let m=new xi(.05,8);m.rotateX(-Math.PI/2),m.translate(Math.cos(p*2.4)*.14*Math.sqrt(p/12),.03+F()*.02,Math.sin(p*2.4)*.14*Math.sqrt(p/12)),_.push(m)}return yi(_)})(),o=new Ce(.28,.32,4,10).rotateZ(Math.PI/2).translate(0,.25,0),a=[{name:"fern",geo:e,mat:re({color:5212730,side:yt,roughness:.8}),n:700,where:"forest",s:[.7,1.5],hue:[.26,.34]},{name:"foxglove",geo:t(.8,.05,9,.035),mat:re({color:13131952,roughness:.6}),n:160,where:"edge",s:[.7,1.2],hue:[.85,.92]},{name:"bluebell",geo:t(.3,.04,5,.025),mat:re({color:6978272,roughness:.6}),n:420,where:"forest",s:[.8,1.3],hue:[.62,.7]},{name:"thistle",geo:s,mat:re({color:10115760,roughness:.8}),n:160,where:"meadow",s:[.7,1.2],hue:[.76,.82]},{name:"clover",geo:r,mat:re({color:4885050,roughness:.9,side:yt}),n:600,where:"meadow",s:[.8,1.6],hue:[.27,.32]},{name:"buttercup",geo:t(.25,.03,4,.03),mat:re({color:15781952,roughness:.5}),n:500,where:"meadow",s:[.8,1.2],hue:[.13,.15]},{name:"sapling",geo:i,mat:[X.bark,(()=>{let _=J_.clone();return _.color.setHex(6986306),_})()],n:110,where:"edge",s:[.6,1.3],hue:[.22,.3]},{name:"log",geo:o,mat:re({map:rn(tt.bark,3,1),color:9075306}),n:40,where:"forest",s:[.6,1.1],hue:[.08,.1]}],l={forest:()=>[(F()-.5)*230,38+F()*95],edge:()=>{let _=F()*Math.PI*2,p=22+F()*25;return[Math.cos(_)*p,Math.sin(_)*p]},meadow:()=>{let _=F()*Math.PI*2,p=20+F()*40;return[Math.cos(_)*p,Math.sin(_)*p*.8]}},c=new ke,u=new Me,h=new Xt,d=new E,f=new E,g=new Ae;for(let _ of a){let p=Go?Math.floor(_.n*.6):_.n,m=new Tn(_.geo,_.mat,p);m.castShadow=_.name==="sapling"||_.name==="log",m.receiveShadow=!0;let M=0,v=0,y=0,P=0;for(;M<p;){P<=0&&([v,y]=l[_.where](),P=4+Math.floor(F()*12));let b=v+(F()-.5)*6,A=y+(F()-.5)*6;if(P--,Math.abs(b)<3.2&&A>0&&A<96||Math.hypot(b,A)<19.5||Math.hypot(b-70,A-60)<21.5||Math.hypot(b-wi.x,A-wi.z)<6||b>-27&&b<-16&&A>-5&&A<8||b>-15&&b<-5&&A>-13.5&&A<-4.5){F()<.02&&(P=0);continue}let C=_.s[0]+F()*(_.s[1]-_.s[0]);c.compose(d.set(b,Gt(b,A)-(_.name==="log"?.05:0),A),u.setFromEuler(h.set(0,F()*6.3,0)),f.set(C,C,C)),m.setMatrixAt(M,c),m.setColorAt(M,g.setHSL(1,0,1).setHSL(_.hue[0]+F()*(_.hue[1]-_.hue[0]),.2+F()*.3,.75+F()*.25)),M++}ge.add(m)}}var Cp=[{x:400,z:0,r:8},{x:400,z:-22,r:9.5},{x:404,z:-46,r:11}],Pp=[[400,12.5,400,6],[400,-6,400,-14],[400,-30,403,-37]];function gx(n,e,[t,i,s,r]){let o=s-t,a=r-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-o*l,e-i-a*l)}function $p(n,e){for(let t of Cp)if(Math.hypot(n-t.x,e-t.z)<t.r-.5)return!0;for(let t of Pp)if(gx(n,e,t)<1.3)return!0;return!1}var O_={y1:99},sl=[];{let n=[];for(let b of Cp){let A=b.r+.9,C=Math.ceil(2*Math.PI*A/1.15);for(let T=0;T<C;T++){let w=T/C*Math.PI*2,N=b.x+Math.cos(w)*A,O=b.z+Math.sin(w)*A;Pp.some(L=>gx(N,O,L)<2.4)||n.push([N,O])}}for(let b of Pp){let[A,C,T,w]=b,N=Math.hypot(T-A,w-C),O=-(w-C)/N,L=(T-A)/N;for(let U=0;U<=N+.01;U+=1.05)for(let B of[-1,1]){let k=A+(T-A)*U/N+O*B*2.2,$=C+(w-C)*U/N+L*B*2.2;Cp.some(W=>Math.hypot(k-W.x,$-W.z)<W.r+.4)||n.push([k,$])}}n.push([400,14],[398.5,13.8],[401.5,13.8]);let e=Pr(1,7,2),t=re({map:tt.stone,color:6970964,roughness:1}),i=new Tn(e,t,n.length*3),s=new ke,r=new Me,o=new Xt,a=new E,l=new E,c=0;for(let[b,A]of n)for(let C=0;C<3;C++){let T=1.1+F()*.6;s.compose(a.set(b+(F()-.5)*.4,.5+C*1.6,A+(F()-.5)*.4),r.setFromEuler(o.set(F()*3,F()*3,F()*3)),l.set(T*1.2,T*(1.3+F()*.5),T*1.2)),i.setMatrixAt(c++,s)}i.receiveShadow=!0,ge.add(i);let u=new Ft(60,80,30,40);u.rotateX(-Math.PI/2);let h=u.attributes.position;for(let b=0;b<h.count;b++)h.setY(b,(F()-.5)*.05);u.computeVertexNormals(),H(u,re({map:rn(tt.dirt,12,16),color:9073764,roughness:1}),402,0,-20,ge,!1);let d=new Ft(60,80,40,50);d.rotateX(Math.PI/2);let f=d.attributes.position;for(let b=0;b<f.count;b++)f.setY(b,Math.sin(f.getX(b)*.7)*.4+Math.cos(f.getZ(b)*.5)*.4+F()*.3);d.computeVertexNormals(),H(d,re({map:rn(tt.stone,10,12),color:5918792,roughness:1}),402,4.8,-20,ge,!1);let g=new Tn(new Kt(.18,1.2,7).rotateX(Math.PI).translate(0,-.6,0),t,90);for(c=0;c<90;){let b=390+F()*26,A=-58+F()*70;if(!$p(b,A))continue;let C=.5+F();s.compose(a.set(b,4.9,A),r.identity(),l.set(C,C*(.6+F()),C)),g.setMatrixAt(c++,s)}ge.add(g);let _=re({color:8384736,emissive:3195056,emissiveIntensity:1.8,roughness:.2,metalness:.2});for(let[b,A]of[[393,3],[407,-3],[391.5,-24],[408.5,-18],[394,-48],[414,-40],[410,-56],[399,9]]){let C=new xe;C.position.set(b,0,A),ge.add(C);for(let T=0;T<6;T++){let w=H(new Na(.18),_,(F()-.5)*.6,.3,(F()-.5)*.6,C,!1);w.scale.y=3+F()*3,w.rotation.set((F()-.5)*.8,F()*3,(F()-.5)*.8)}}let p=new xe;p.position.set(400,0,-1),ge.add(p);for(let b=0;b<8;b++)H(Pr(.16,b),Vo,Math.cos(b/8*6.28)*.6,.05,Math.sin(b/8*6.28)*.6,p);for(let b=0;b<4;b++)H(new Ce(.05,.06,.8,7),X.bark,0,.12,0,p).rotation.set(Math.PI/2-.3,b*.8,0,"YXZ");let m=new xe;m.position.y=.15,p.add(m);for(let[b,A,C]of[[.2,.45,16734736],[.13,.6,16751152],[.07,.5,16769152]]){let T=new ze(new Kt(b,A,10),new Ct({color:C,transparent:!0,opacity:.85,blending:dr,depthWrite:!1}));T.position.y=A/2,m.add(T)}et(400,-1,1.3,1.3,.3);for(let[b,A]of[[395,-27],[396,-28.5],[405,-17.5]])H(new Pt(.35,12,10),re({color:12099706,roughness:1}),b,.3,A).scale.set(1,1.2,.9);let M=new xe;M.position.set(404,0,-54.5),ge.add(M),H(Pr(1.2,9),Vo,0,.4,0,M),H(rt(1.4,1.8,.4,.1),Vo,0,1.4,-.6,M);for(let b=0;b<5;b++)H(new Kt(.06,.5,6),re({color:15261896}),-.6+b*.3,2.5,-.6,M);let v=new xe;v.position.set(407,0,-53.5),v.rotation.y=-.6,ge.add(v),H(rt(1,.55,.6,.03),X.wood,0,.28,0,v);let y=new xe;y.position.set(0,.56,-.3),v.add(y),H(new Ce(.3,.3,1,12,1,!1,0,Math.PI).rotateZ(Math.PI/2),X.wood,0,0,.3,y);for(let b of[-.35,.35])H(Ve(.06,.58,.62),X.iron,b,.28,0,v);et(407,-53.5,1,1,.6),et(404,-54.8,2,1.8,3),on(new E(407,0,-52.6),1.8,()=>x.dun.chest?"The chest is empty until tomorrow":x.dun.boss?"E: Open Gnarltooth's chest":"A locked chest. Gnarltooth carries the key.",()=>{if(!(!x.dun.boss||x.dun.chest)){if(x.dun.chest=!0,y.rotation.x=-1.6,x.coins+=60,Dn("iron",2,!0),Dn("copper",3,!0),F()<.5&&Dn("starsilver",1,!0),F()<.4){let b=Y_[x.cls];x.weapons.includes(b)||(x.weapons.push(b),le(`Among the loot: a ${ci[b].name}! Equip it from your bag.`))}le("Inside: 60 coins, iron and copper ore"+(Ri("starsilver")?", and a sliver of starsilver!":".")),Vt(40,"clearing the Warren")}}),v.userData.lid=y;for(let b=0;b<7;b++)H(new Ce(.04,.04,1.2,6),X.darkwood,400,.4+b*.6,13.2,ge).rotation.z=Math.PI/2;for(let b of[-1,1])H(new Ce(.05,.05,4.6,6),X.darkwood,400+b*.6,2.3,13.2);let P=H(new Ce(.9,1.6,4.8,16,1,!0),new Ct({color:16773824,transparent:!0,opacity:.12,depthWrite:!1,blending:dr,side:yt}),400,2.4,12.6,ge,!1);on(new E(400,0,11.4),1.8,()=>"E: Climb out of the Warren",()=>xx());for(let[b,A,C]of[[400,2,16751168],[400,-22,16747072],[404,-46,16738864]]){let T=new un(C,0,18,1.6);T.position.set(b,3,A),T.visible=!1,ge.add(T),sl.push(T)}sl[0].userData.fire=m}{let n=wi,e=Gt(n.x,n.z),t=new xe;t.position.set(n.x,e,n.z),ge.add(t);let i=new Ce(2.3,3.4,8,20,6,!0),s=i.attributes.position;for(let u=0;u<s.count;u++){let h=Math.atan2(s.getZ(u),s.getX(u)),d=1+Math.sin(h*6)*.08+Math.sin(s.getY(u)*1.3+h*3)*.05;s.setX(u,s.getX(u)*d),s.setZ(u,s.getZ(u)*d),s.getY(u)>3.9&&s.setY(u,s.getY(u)+Math.sin(h*5)*.9)}i.computeVertexNormals(),H(i,re({map:rn(tt.bark,4,3),color:8022618,side:yt}),0,4,0,t);for(let u=0;u<8;u++){let h=u/8*Math.PI*2+.2;if(Math.abs(Math.atan2(Math.sin(h),Math.cos(h)))<.45)continue;let d=new bo([new E(Math.cos(h)*2.4,1.6,Math.sin(h)*2.4),new E(Math.cos(h)*3.6,.9,Math.sin(h)*3.6),new E(Math.cos(h)*5,-.3,Math.sin(h)*5)]);H(new Ua(d,12,.42,8),X.bark,0,0,0,t)}for(let u of[-.5,.5]){let h=new bo([new E(2.6,3,u*2.4),new E(3.6,1.5,u*3),new E(4.2,-.2,u*3.4)]);H(new Ua(h,12,.5,8),X.bark,0,0,0,t)}let r=H(new xi(1.6,24,0,Math.PI),new Ct({color:328450}),3.25,0,0,t,!1);r.rotation.y=Math.PI/2,H(new Pt(1.7,16,10,0,Math.PI*2,0,Math.PI/2),new Ct({color:131329,side:jt}),2.4,0,0,t,!1).scale.set(1,1,.9);for(let u=0;u<6;u++)H(Pr(.5+F()*.4,u+20),Vo,3.4+F()*1.5,.1,(u-2.5)*.9,t);let a=ws(384,256,(u,h,d)=>{xl(u,h,d,"#4a2a18"),Un(u,"HOLLOWROOT",h/2,52,40,"#ffe7b0"),Un(u,"WARREN",h/2,100,40,"#ffe7b0"),Un(u,"GOBLINS \xB7 KEEP OUT",h/2,158,28,"#ff8a6a"),Un(u,"guild advises level 3+",h/2,208,22,"#f1c86a")}),l=new xe;l.position.set(n.x+6.5,Gt(n.x+6.5,n.z+3.2),n.z+3.2),l.rotation.y=Math.PI/2-.5,ge.add(l),H(new Ce(.06,.07,1.7,8),X.darkwood,0,.85,0,l);let c=Lr(1.1,.74,a,0,1.45,.07,0,l);c.rotation.z=.08,et(n.x,n.z,6.6,6.6,20),on(new E(n.x+4.4,0,n.z),2.4,()=>"E: Enter Hollowroot Warren (goblin dungeon)",()=>_x())}function Jo(n){let e=de("fade");e.style.opacity=1,setTimeout(()=>{n(),setTimeout(()=>e.style.opacity=0,150)},600)}function _x(){Yt&&Js(),Jo(()=>{yx(),Kn("stand"),ne.set(400,0,10.4),Hi.set(0,0,0),Lt=Math.PI,le("Hollowroot Warren. Goblins are Common beasts; their chieftain Gnarltooth is a Spirit beast. Press T for your torch.")})}function xx(){Jo(()=>{ne.set(wi.x+4.6,Gt(wi.x+4.6,wi.z),wi.z),Hi.set(0,0,0),Lt=Math.PI/2})}var yl=[],LR=[[398,-2.5,2],[402.5,1.5,2],[401,-4.8,3],[396.5,-20,4],[403.5,-24.5,4],[399.5,-27,5],[400.5,-42,6],[408.5,-45,6],[404,-51,9,1]];function NR(){let n=Zn[0],e=re({color:8038488,roughness:.7});LR.forEach(([t,i,s,r],o)=>{let{holder:a,rig:l}=Tu(n,[[/body_bake|^arm_mat|^eye$/i,8044624],[/^hair/i,2764824],[/^huku|wear/i,r?5909024:6968372]],r?1.8:1+s*.02);a.position.set(t,0,i),a.visible=!1;let c=l.b.head;if(c)for(let f of[-1,1]){let g=new ze(new Kt(.04,.24,8),e);g.position.set(f*.1,.07,-.01),g.rotation.z=-f*1.35,g.rotation.x=.2,c.add(g)}let u=new xe,h=new ze(new Ce(r?.07:.045,.025,r?.8:.55,8),X.bark);h.position.y=r?.35:.22,u.add(h);for(let f=0;f<(r?6:3);f++){let g=new ze(new Kt(.015,.07,5),X.iron);g.position.set(Math.cos(f*2)*.05,(r?.55:.35)+f*.03,Math.sin(f*2)*.05),g.rotation.z=Math.cos(f*2)*-1.4,u.add(g)}if(l.b.rightHand&&(l.b.rightHand.add(u),u.position.set(-.06,-.01,.02),u.rotation.set(Math.PI/2,0,Math.PI/2)),r&&c)for(let f=0;f<7;f++){let g=new ze(new Kt(.018,.1,5),re({color:15261896})),_=f/7*Math.PI*2;g.position.set(Math.cos(_)*.09,.2,Math.sin(_)*.09),c.add(g)}let d=r?420:30+s*10;yl.push({i:o,g:a,rig:l,home:new E(t,0,i),lv:s,boss:!!r,hp:d,max:d,cd:0,dead:0,flash:0,angry:0,kind:"goblin",name:r?"Gnarltooth, goblin chieftain":"Goblin",grade:r?"Spirit beast":"Common beast",st:{phase:F()*6}})})}function yx(){(!x.dun||x.dun.day!==x.day)&&(x.dun={day:x.day,killed:[],boss:!1,chest:!1});for(let n of yl){let e=x.dun.killed.includes(n.i);n.dead=e?1:0,n.hp=n.max,n.angry=0,n.g.position.copy(n.home)}}function UR(n){n.dead=1,n.g.visible=!1,x.dun.killed.push(n.i);let e=3+n.lv*2;x.coins+=e,Vt(n.boss?300:30+n.lv*10,n.boss?"defeating Gnarltooth":"defeating a goblin"),n.boss?(x.dun.boss=!0,Dn("tusk",3,!0),Gi("Gnarltooth defeated"),le(`Gnarltooth falls. You take his key and ${e} coins. His chest is by the throne.`),Rp("boss")):(F()<.6&&Dn("tusk",1,!0),le(`The goblin collapses. You find ${e} coins${Ri("tusk")?" and a tusk":""}.`),Rp("goblin"))}var vx=()=>zp.concat(yl,ku),_s=null;function Mx(n,e){if(n.kind==="npc"){Cx(n,e);return}if(n.kind==="hunter"){aA(n,e);return}n.hp-=e,n.flash=.2,n.angry=8,_s={e:n,t:5},n.hp<=0&&(n.kind==="goblin"?UR:DR)(n)}function DR(n){n.dead=45,n.g.visible=!1;let e=4+n.lv;x.coins+=e,Vt(25+n.lv*8,"defeated a spirit fox");let t=F()<.5;t&&Dn("foxcore",1,!0),le(`The spirit fox fades into mist. You find ${e} coins${t?" and a glowing spirit core":""}.`),Rp("fox")}function OR(n,e){let t=ne.x>350;for(let i of yl){if(i.g.visible=t&&!(i.dead>0),!t||i.dead>0)continue;let s=ne.clone().sub(i.g.position);s.y=0;let r=s.length();i.angry=Math.max(0,i.angry-n),i.fear=Math.max(0,(i.fear||0)-n);let o=i.fear<=0&&(r<(i.boss?11:8.5)&&nn==="stand"||i.angry>0),a=o?ne:i.home,l=a.clone().sub(i.g.position);l.y=0;let c=l.length(),u=!1;if(c>(o?i.boss?1.6:1.15:.4)){l.normalize();let h=o?i.boss?2.4:3.1:1.2,d=i.g.position.x+l.x*h*n,f=i.g.position.z+l.z*h*n;$p(d,f)&&(i.g.position.x=d,i.g.position.z=f),i.g.rotation.y=Math.atan2(l.x,l.z),u=!0}else o&&(i.g.rotation.y=Math.atan2(s.x,s.z));i.st.walk=u?1:0,i.st.run=u&&o,u&&(i.st.phase+=n*(o?10:6)),i.st.swing=Math.max(0,(i.st.swing||0)-n),i.st.stoop=.2,i.cd-=n,r<(i.boss?2.1:1.6)&&i.cd<=0&&!ki()&&Ut==="play"&&(i.cd=i.boss?1.7:1.3,i.st.swing=.3,jo(Math.round((4+i.lv*1.6)*(i.boss?1.8:1)),i.boss?"Gnarltooth the goblin chieftain":"a goblin")),gl(i.rig,i.st,e),i.g.position.y=i.flash>0?.08:0,i.flash>0&&(i.flash-=n)}}function HR(){let n={};Ln.updateMatrixWorld(!0);for(let e of["hips","chest","upperChest","neck","leftUpperArm","rightUpperArm","leftUpperLeg","leftLowerLeg"]){let t=ye.rig.b[e];if(!t)continue;let i=new E;t.getWorldPosition(i),n[e]=ye.holder.worldToLocal(i)}return n.chest=n.upperChest||n.chest,n}function qp(){if(!ye)return;let n=Nn[x.outfit]||Nn.village,e=(x.look||0)===0?/^huku|wear_metal/i:/Tops_01|Bottoms_01/i,t=new Ae(n.tint);if(ye.vrm.scene.traverse(u=>{if(u.isMesh)for(let h of Array.isArray(u.material)?u.material:[u.material]){if(!e.test(h.name))continue;let d=h.userData;d.orig||(d.orig={c:h.color?h.color.clone():null,s:h.shadeColorFactor?h.shadeColorFactor.clone():null}),d.orig.c&&h.color.copy(d.orig.c).multiply(t),d.orig.s&&h.shadeColorFactor.copy(d.orig.s).multiply(t)}}),ye.acc)for(let u of ye.acc)u.parent.remove(u);if(ye.acc=[],ye.cape=null,!n.acc)return;let i=ye.body,s=Math.abs(i.leftUpperArm.x-i.rightUpperArm.x)/2,r=Math.max(s*.85,Math.abs(i.leftUpperLeg.x)*1.9),o=re({color:n.accCol,roughness:.85,side:yt}),a=u=>(ye.holder.add(u),ye.acc.push(u),u),l=u=>{let h=i.hips.y+.09,d=i.leftLowerLeg.y-u,f=[];for(let _=0;_<=8;_++){let p=_/8;f.push(new ue(r*(1.02+(1-p)*(1-p)*.85),d+(h-d)*p))}let g=a(new ze(new Ca(f,28),o));g.position.set(i.hips.x,0,i.hips.z),g.scale.z=.82,g.castShadow=!0},c=(u,h)=>{let d=a(new ze(new Xn(r*1.04,.016,6,32),re({color:u,roughness:.5,metalness:.2})));d.rotation.x=Math.PI/2,d.scale.y=.82,d.position.set(i.hips.x,h,i.hips.z)};if(n.acc==="cape"){let u=i.leftUpperArm.y+.03,h=i.leftLowerLeg.y-.02,d=new Ft(1,1,8,12),f=d.attributes.position;for(let p=0;p<f.count;p++){let m=f.getX(p)+.5,M=f.getY(p)+.5,v=s*(2.3+(1-M)*1.3),y=(m-.5)*v;f.setXYZ(p,y,(M-1)*(u-h),Math.pow(y/(s*1.6),2)*.1+Math.sin(m*18)*.008*(1-M))}d.computeVertexNormals();let g=new ze(d,o);g.castShadow=!0;let _=a(new xe);_.position.set(i.chest.x,u,i.chest.z-s*.78),_.add(g),ye.cape=_}if(n.acc==="pads"){for(let u of[i.leftUpperArm,i.rightUpperArm]){let h=a(new ze(new Pt(s*.42,16,8,0,Math.PI*2,0,Math.PI/2),re({color:n.accCol,roughness:.55,metalness:.1})));h.position.set(u.x*1.15,u.y+.015,u.z),h.scale.set(1,.6,1.1)}c(3810322,i.hips.y+.07)}if(n.acc==="robe"&&(l(.12),c(n.accCol===15266047?2903194:13214026,i.hips.y+.09)),n.acc==="sash"){c(n.accCol,i.hips.y+.08);let u=a(new ze(new Xn(s*1.05,.02,6,36),re({color:n.accCol,roughness:.4,metalness:.3})));u.position.set(i.chest.x,(i.chest.y+i.hips.y)/2+.04,i.chest.z),u.rotation.set(Math.PI/2,.55,0),u.scale.set(1,.8,1)}}var kR=[{realm:"Kingdom of Varendell",villages:["Willowmere","Saltreach","Greywall"],high:"House Corvane",minor:"House Tessmark",noble:"noble"},{realm:"the Silverleaf Concord",villages:["Silverbough","Mossveil Hollow","Lanternleaf"],high:"the Silverbough elders",minor:"a Lanternleaf elder family",noble:"elder"},{realm:"the Ashmane clans",villages:["Ashmane Camp","Redfern Steppe","Howling Crag"],high:"the Ashmane chieftain's line",minor:"a Redfern war-family",noble:"chieftain"},{realm:"Ironhold Deeps",villages:["Deepforge","Copperhall"],high:"the Deepforge forge-lords",minor:"a Copperhall guild family",noble:"forge-lord"},{realm:"the shrine villages",villages:["Mistveil Shrine","Cloudstep Hermitage"],high:"the Cloudstep shrine-keepers",minor:"a Mistveil shrine family",noble:"shrine-keeper"}],FR=["Ravenstep: press Q to dash through enemies","Rootspeech: useful herbs glow for you","Blood Howl: press Q to make nearby enemies flee","Anvil Heart: weapon upgrades cost half","Lakesong: +10% XP from everything"],BR=[["farming","You start with a sickle and a basket of berries."],["smithing","You start with a pickaxe and already know how to mine."],["hunting","Your weapon starts at +1."],["herbalism","You start with a sickle and know alchemy."]],Zp=n=>(/^[aeiou]/i.test(n)?"an ":"a ")+n;function VR(n){let e=kR[n.race],t=Math.random()*100,i=t<5?"orphan":t<65?"commoner":t<83?"merchant":t<97?"minor":"high",s={village:e.villages[Math.floor(Math.random()*e.villages.length)],realm:e.realm,cls:i},r=[];if(i==="orphan"&&(n.coins=0,s.family="no family",s.blood=Math.random()<.2,r.push("No coins and no family name. Some orphans carry a bloodline no one knows about.")),i==="commoner"){let[o,a]=BR[Math.floor(Math.random()*4)];s.family=`a ${o} family`,s.trade=o,n.coins=10,r.push(a),n.tools={},n.skills={},n.inv={},o==="farming"&&(n.tools.sickle=1,n.inv.berries=6),o==="smithing"&&(n.tools.pickaxe=1,n.skills.mining=1),o==="hunting"&&(n.weapon=X_[n.cls],n.weapons=[n.weapon]),o==="herbalism"&&(n.tools.sickle=1,n.skills.alchemy=1)}return i==="merchant"&&(s.family="a merchant family",n.coins=80,r.push("80 coins to start, saved by your parents.")),i==="minor"&&(s.family=e.minor,n.coins=150,n.manual=!0,r.push(`${Zp(e.noble).replace(/^a/,"A")} family. 150 coins, a tutor, and the family library: meditation gives 25% more XP.`)),i==="high"&&(s.family=e.high,n.coins=300,n.manual=!0,s.secret=n.race,n.weapon=Y_[n.cls],n.weapons=[n.weapon],r.push(`A family heirloom: ${ci[n.weapon].name}.`),r.push(`A great ${e.noble} house. 300 coins, a large library, and a secret technique only your family knows.`,FR[n.race])),s.ward=s.village!=="Willowmere",n.fate=s,r}function zR(n){let e=x.fate,t=On[x.race];de("fateText").innerHTML=`<p style="font-size:17px;margin:0 0 10px">You are born ${Zp(t.name.toLowerCase())} in <b>${Ot(e.village)}</b>, in ${Ot(e.realm)}, into <b>${Ot(e.family)}</b>.</p>`+n.map(i=>`<p class="small" style="margin:4px 0">${Ot(i)}</p>`).join("")+(e.ward?`<p class="small" style="margin-top:10px">At age 3 you are sent to Willowmere, a quiet human village, to be raised by Granny Lio. ${Ot(e.village)} will remember you.</p>`:`<p class="small" style="margin-top:10px">You grow up in your guardian Granny Lio's house.</p>`)+(x.weapon?"":'<p class="small" style="margin-top:10px">You own no weapon yet. Buy one from Brakka or Sable, or find one in the wild.</p>')+'<p class="small" style="opacity:.7;margin-top:10px">Your family never limits your power: only your level does. A new life rolls a new fate.</p>',tr("fate")}de("fateGo").onclick=()=>{bs()};var fu=0;function GR(){if(!(!x.fate||x.fate.secret===void 0)){if(fu>0){le("Your technique needs a moment to recover.");return}if(x.fate.secret===0){fu=3;let n=Math.sin(Lt),e=Math.cos(Lt);for(let t=0;t<25;t++){let i=ne.x+n*.2,s=ne.z+e*.2;if(ol(i,s,.22,ne.y))break;ne.x=i,ne.z=s}vs=.3,le("Ravenstep!")}if(x.fate.secret===2){fu=12;let n=0;for(let e of vx())e.dead>0||e.g.position.distanceTo(ne)>12||(e.angry=0,e.fear=5,n++);gs=1,le(n?`Your Blood Howl sends ${n} ${n>1?"enemies":"enemy"} running.`:"Your Blood Howl echoes. Nothing is near.")}}}var kn=n=>Math.floor(x&&x.sk[n]||0);function Ai(n,e){let t=kn(n);x.sk[n]=Math.min(100,(x.sk[n]||0)+e*.3/(1+(x.sk[n]||0)/15));let i=kn(n);i>t&&(i<=3||i%5===0)&&le(`${Mu[n]} skill rose to ${i}.`)}var WR={"Granny Lio":80,Tomo:40},Nr=n=>x.rel[n]??WR[n]??5;function zi(n,e){x.rel[n]=Math.max(-100,Math.min(100,Nr(n)+e))}function Ou(n){let e=Nr(n);return e<-30?"Enemy":e<0?"Disliked":e<15?"Stranger":e<40?"Acquaintance":e<70?"Friend":"Close friend"}function XR(n){let e="talk_"+n.name;x.liked[e]!==x.day&&(x.liked[e]=x.day,zi(n.name,2),Ai("persuasion",1))}function YR(n,e){let t=e[0].opts,i=[];n.teach&&Nr(n.name)>=0&&i.push([n.teach.ask||`Can you teach me ${Mu[n.teach.skill].toLowerCase()}?`,-1,()=>$R(n)]);let s=["foxcore","moonpetal","emberroot","silverfern","berries","browncap"].find(o=>Ri(o));s&&i.push([`Give a gift: ${sn[s].name}`,-1,()=>{er(s),zi(n.name,["berries","browncap"].includes(s)?4:8),Ai("persuasion",2),le(`${n.name} accepts your gift. You are now: ${Ou(n.name)}.`)}]);let r=n.house&&Kp.find(o=>o.id===n.house);return r&&!x.keys.includes(r.id)&&(i.push([`Could I borrow the key to ${r.label}?`,-1,()=>qR(n,r)]),i.push([`Sell me a key to ${r.label} (${r.price} coins)`,-1,()=>ZR(n,r)])),n.guard&&x.bounty>0&&i.push([`Pay my bounty (${x.bounty} coins)`,-1,Jp]),t.splice(Math.max(0,t.length-1),0,...i),e}function $R(n){let e="teach_"+n.name;if(x.liked[e]===x.day){le(`${n.name}: "Enough for today. Practice what I showed you."`);return}x.liked[e]=x.day,Ai(n.teach.skill,8),zi(n.name,2),x.energy=Math.max(0,x.energy-10),Vt(Math.round(8+n.lv*2*(n.lv>x.level?1.5:.5)),`a lesson from ${n.name}`),le(`${n.name}: ${n.teach.line}`)}function qR(n,e){let t=40-kn("persuasion")/4;Nr(n.name)>=t?(x.keys.push(e.id),le(`${n.name} hands you a spare key to ${e.label}. "Don't make me regret it."`)):(zi(n.name,-1),le(`${n.name}: "I don't know you well enough for that." (You are: ${Ou(n.name)}. Friends lend keys.)`))}function ZR(n,e){if(Nr(n.name)<15){le(`${n.name}: "Sell my house key to a stranger? No."`);return}if(x.coins<e.price){le("Not enough coins.");return}x.coins-=e.price,x.keys.push(e.id),le(`${n.name} sells you a key to ${e.label}.`)}var jR={"Granny Lio":{lv:3},Tomo:{lv:2},"Elder Varn":{lv:14,house:"elder",teach:{skill:"persuasion",line:'"Ask with your eyes first, your mouth second."'}},Brakka:{lv:12,house:"smith",teach:{skill:"smithing",line:'"Listen to the ring of the steel. Dull ring, bad fold."'}},Mira:{lv:8,house:"herb",teach:{skill:"alchemy",line:'"Low fire, patience, and never stir clockwise twice."'}},Wen:{lv:5,house:"tailor"},Hessa:{lv:10,house:"lodge"},Kaelen:{lv:28,teach:{skill:"magic",line:'"Breathe in for four, hold the spark for four, release."'}}},Ar=(n,e)=>[[/^hair/i,n],[/^huku|wear/i,e]],ja=(n,e,t)=>[[/HAIR/i,n],[/Tops/i,e],[/Bottoms/i,t]],KR=[{name:"Captain Dorran",role:"captain of the guard",look:0,rules:Ar(3811866,9082536),h:1.88,lv:22,guard:!0,prop:"spear",route:[[0,-6],[14,0],[8,14],[-8,14],[-16,3],[-6,-6]],home:[0,-6],teach:{skill:"sword",line:'"Feet apart. Strike from the hips, not the shoulder."'}},{name:"Ilse",role:"gate guard",look:1,rules:ja(14205040,9082536,4210762),h:1.72,lv:15,guard:!0,prop:"spear",route:[[-3,22],[3,22],[3,29],[-3,29]],home:[0,22]},{name:"Benno",role:"village guard",look:0,rules:Ar(1710618,8029848),h:1.8,lv:12,guard:!0,prop:"spear",route:[[-6,-19],[6,-19],[11,-27],[-11,-27]],home:[0,-19]},{name:"Rook",role:"hunter",look:0,rules:Ar(6965802,4872752),h:1.82,lv:16,prop:"bow",route:[[-8,37],[-20,52],[-6,62],[10,48]],home:[-16,-24],teach:{skill:"stealth",line:'"Walk on the outer edge of your feet. Beasts hear heels."'}},{name:"Saya",role:"hunter",look:1,rules:ja(3811866,5925434,3813408),h:1.66,lv:14,prop:"bow",route:[[44,50],[50,72],[40,78],[38,56]],home:[16.5,-21.5],teach:{skill:"herbalism",line:'"Cut above the second leaf and the plant grows back."'}},{name:"Sable",role:"wandering mage",look:1,rules:ja(15263984,5913226,2759226),h:1.7,lv:24,prop:"staff",route:[[-6.6,.5],[-6.6,4.5]],home:[-13,10],teach:{skill:"magic",line:'"Magic is breath with a shape. Again. Slower."'}},{name:"Garrick",role:"Silver-rank adventurer",look:0,rules:Ar(11550752,6963248),h:1.86,lv:19,prop:"sword",route:[[-17,-3],[-16,-5.5]],home:[16.5,-21.5],teach:{skill:"sword",line:'"Never swing twice where once will do."'}},{name:"Nell",role:"Iron-rank adventurer",look:1,rules:ja(2779802,3824266,2763322),h:1.62,lv:9,prop:"staff",route:[[-15.5,7],[-14,9]],home:[16.5,-21.5],teach:{skill:"magic",line:'"Aim at the chest. Bolts drift up, not down."'}},{name:"Odo",role:"farmer",look:0,rules:Ar(9071168,11047008),h:1.76,lv:4,old:!0,route:[[-25,-16],[-31,-19],[-27,-25]],home:[-16,-24],teach:{skill:"herbalism",line:'"Weeds first, then water. Always in that order."'}},{name:"Pim",role:"travelling merchant",look:0,rules:Ar(4861984,9058858),h:1.7,lv:6,prop:"pack",route:[[1.6,18],[1.6,52],[-1.6,80],[1.6,36]],home:[1.6,18]},{name:"Lady Mirel",role:"noble of House Tessmark",look:1,rules:ja(15784080,15261936,5913226),h:1.7,lv:20,route:[[2,-8],[6,-8.5]],home:[10,-11],teach:{skill:"persuasion",line:'"Speak second. Listen first. Smile last."'}}];function JR(n,e){let t=n.rig.b;if(e==="spear"&&t.rightHand){let i=new xe;i.add(new ze(new Ce(.015,.018,2.1,8),X.darkwood));let s=new ze(new Kt(.035,.22,6),X.iron);s.position.y=1.15,i.add(s),t.rightHand.add(i),i.rotation.set(0,0,Math.PI/2),i.position.set(-.05,0,.02)}if(e==="staff"&&t.rightHand){let i=Ir("oak_staff");t.rightHand.add(i),i.rotation.set(0,0,Math.PI/2),i.position.set(-.05,0,.02)}if(e==="sword"&&t.hips){let i=Ir("iron_sword");t.hips.add(i),i.position.set(-.16,0,.02),i.rotation.set(Math.PI*.92,0,.25)}if(e==="bow"){let i=new ze(new Xn(.5,.015,6,24,Math.PI*.9),X.darkwood);n.g.add(i),i.position.set(0,1*Zn[0].height/1*0+.95,-.18),i.rotation.set(0,Math.PI/2,Math.PI/2+.3),i.scale.setScalar(Zn[0].height/1.6)}if(e==="pack"){let i=new ze(rt(.4,.5,.25,.06),X.cloth(8018490));n.g.add(i),i.position.set(0,1,-.2),i.scale.setScalar(Zn[0].height/1.6)}}function QR(n){let e=n.role;return n.guard?x.bounty>0?[{line:`You! Your face is on the wanted poster. ${x.bounty} coins, or you come with me.`,opts:[["I will pay.",-1,Jp],["(Back away)"]]}]:[{line:n.name==="Captain Dorran"?"Captain Dorran. I keep the peace in Willowmere. Behave, and we will get along fine.":"Move along, citizen. Keep the peace.",opts:[["What's the law here?",1],["Goodbye."]]},{line:"Hurt or kill someone and it is a crime, if anyone sees it. Theft too. We chase criminals to the edge of the village. Past that, it is wanted posters and bounty hunters, and they are not gentle.",opts:[["Understood."]]}]:e==="hunter"?[{line:n.name==="Rook"?"Fox tracks by the stream again. They are Common beasts, easy prey. The wolves in the hills are Spirit beasts. Those bite back.":"The moonpetals open after dark by the lake. I hunt there at dusk.",opts:[["What are beast grades?",1],["Good hunting."]]},{line:"Common beasts for children with sticks. Spirit beasts for real hunters. Fiends, Warlords, and the Calamities, which no one hunts and lives.",opts:[["I will remember.",-1,()=>Vt(5,"beast lore")]]}]:e==="wandering mage"?[{line:"Spells are cheap. Understanding is not. I sell staffs and crystals to those who will use them well.",opts:[["Show me your staffs and crystals",-1,Ex],["Goodbye."]]}]:e.includes("adventurer")?[{line:n.name==="Garrick"?"Hollowroot Warren? Bring light, fight in the corridors so they come one at a time, and leave Gnarltooth until you are level 8.":"I just got my Iron card! Register at the reception inside the hall. The board outside has every notice, but Hessa only takes jobs your card allows.",opts:[["Thanks for the advice.",-1,()=>Vt(4,"advice")]]}]:e==="farmer"?[{line:"Wheat this year, turnips next. The goblins took three sacks last week. If you see their camp, burn it for me.",opts:[["I will see what I can do."]]}]:e==="travelling merchant"?[{line:"Pim the peddler, from Saltreach to Greywall and back! I buy anything and sell what I have.",opts:[["Show me your goods",-1,eA],["Goodbye."]]}]:e.includes("noble")?[{line:"Lady Mirel of House Tessmark, a minor house of the Kingdom of Varendell. My family keeps the roads between here and Greywall. Are you a friend of the house?",opts:[["Tell me about Varendell.",1],["Goodbye, my lady."]]},{line:"King Aldous rules from Varenhold. Five great houses sit below him, and a dozen small ones like mine. Earn a noble's trust and you may carry a letter of passage into lands that would turn you away.",opts:[["Thank you.",-1,()=>Vt(6,"news of the kingdom")]]}]:[{line:"Good day.",opts:[["Goodbye."]]}]}function Ex(){Jn("Sable's satchel",()=>({head:`<div>You have <b>${x.coins}</b> coins.</div>`,rows:["apprentice_staff","oak_staff","focus","spirit_focus"].map(n=>{let e=ci[n],t=x.weapons.includes(n);return{label:e.name,sub:`${e.price} coins \xB7 ${e.kind} \xB7 power \xD7${e.pow}${Pu[x.cls]===e.kind?" \xB7 suits your path":""}`,btn:t?"Owned":"Buy",off:t||x.coins<e.price,act:()=>{x.coins-=e.price,x.weapons.push(n),x.weapon?le(`You buy the ${e.name}. Equip it from your bag.`):Yo(n)}}})}))}function eA(){Jn("Pim's pack",()=>({head:`<div>You have <b>${x.coins}</b> coins. Pim buys anything.</div>`,rows:[{label:"Healing pill",sub:"30 coins",btn:"Buy",off:x.coins<30,act:()=>{x.coins-=30,Dn("healpill")}},{label:"Sweetberries \xD75",sub:"6 coins",btn:"Buy",off:x.coins<6,act:()=>{x.coins-=6,Dn("berries",5)}},...Nu(()=>!0)]}))}function tA(n,e){let t=x.hour>=7&&x.hour<19;for(let i of Si){let s=i.g;if(i.dead>0){s.visible=!1;continue}let r=hn&&hn.n===i,o,a=1.4;i.route?i.guard||t?(o=i.route[i.ri],Math.hypot(s.position.x-o.x,s.position.z-o.z)<.4&&(i.wait-=n,i.wait<=0&&(i.ri=(i.ri+1)%i.route.length,i.wait=2+F()*5))):o=i.home:o=t?i.work:i.home,i.fear=Math.max(0,(i.fear||0)-n),i.guard&&x.wanted&&ul<=0&&Ru(ne)?(o=ne,a=4.8,s.position.distanceTo(ne)<1.5&&Ut==="play"&&Px(i.name,i.lv)):i.fear>0&&(o=s.position.clone().add(s.position.clone().sub(ne).setY(0).normalize().multiplyScalar(5)),a=3.6),i.guard&&x.bounty>0&&!x.wanted&&ul<=0&&Ru(ne)&&s.position.distanceTo(ne)<9&&(x.wanted=!0,Gi("WANTED"),le(`${i.name} recognises you from the wanted poster!`));let l=o.clone().sub(s.position);l.y=0;let c=l.length();c>60&&!r&&s.position.set(o.x,s.position.y,o.z);let u=c>.3&&c<=60&&!r;if(u)l.normalize(),s.position.addScaledVector(l,a*n),s.rotation.y=Math.atan2(l.x,l.z);else if(r||s.position.distanceTo(ne)<4){let f=Math.atan2(ne.x-s.position.x,ne.z-s.position.z)-s.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),s.rotation.y+=f*Math.min(1,3*n)}s.position.y=Gt(s.position.x,s.position.z)+(i.flash>0?.06:0),i.flash>0&&(i.flash-=n),i.st.walk=u?1:0,i.st.run=u&&a>3,u&&(i.st.phase+=n*(a>3?10:7)),i.st.stoop=i.old?.25:0;let h=s.position.distanceTo(ne)>75;if(h||gl(i.rig,i.st,e+i.st.phase*.1),s.visible=!$o(i)&&!h,i.child){let d=Math.min(1.6,.95+(x.age-vu)*.04);s.scale.setScalar(d/Zn[0].height),i.rig.b.head&&i.rig.b.head.scale.setScalar(7.5/nx(x.age+1))}}}function jp(){Jn("Lantern Road Guild \xB7 Quest board",()=>{let n=[];for(let e of Cu.filter(t=>t.board==="guild")){let t=x.quests.some(r=>r.id===e.id),i=x.held.includes(e.id),s=x.doneDay&&x.doneDay[e.id]===x.day;n.push({label:Ms(e),sub:`<b>${vn[e.rank].name}</b> \xB7 ${Ot(e.text)} Reward: ${qo(e)}.${s?" <i>Done today.</i>":""}`,btn:t?"In progress":i?"In your hand":"Take notice",off:t||i||s||x.held.length>=3,act:()=>{x.held.push(e.id),le(`You take the notice "${e.title}". Hand it to the reception desk inside the hall to register it.`)}})}return{head:"<div>Every notice is here, for every rank. Take one, then hand it to the reception desk inside: the job only counts once it is registered on your guild card.</div>"+(x.held.length?`<div style="color:var(--gold)">In your hand: ${x.held.map(e=>Ot(jn(e).title)).join(", ")}</div>`:""),rows:n}})}function wx(){Jn("Lantern Road Guild \xB7 Reception",()=>{let n=[];if(!x.guild)return n.push({label:"Register as an adventurer",sub:"Hessa writes down your name, race and path, and issues a Copper guild card. Fee: 5 coins.",btn:"Register",off:x.coins<5,act:()=>{x.coins-=5,x.guild={rank:0,jobs:0},Gi("Guild card: Copper"),le("Hessa stamps a copper card with your name. You can now take jobs.")}}),{head:'<div>"Welcome to the Lantern Road Guild! You need a guild card before you can take any job."</div>',rows:n};let e=x.guild.rank;for(let i of x.quests.filter(s=>jn(s.id).board==="guild")){let s=jn(i.id),r=Gp(i);n.push({label:"\u25B6 "+Ms(s,i),col:r?"#7ee08a":"#f1c86a",sub:`Progress ${_l(i)}/${s.need}. Reward: ${qo(s)}.`,btn:r?"Report":"Cancel job",act:()=>r?cx(i):lx(i)})}for(let i of x.held){let s=jn(i),r=s.rank<=e;n.push({label:`Notice: ${Ms(s)}`,col:r?void 0:"#ff9a7a",sub:r?`${vn[s.rank].name} job. Hessa can register it on your card.`:`<i>Needs a ${vn[s.rank].name} card. Yours is ${vn[e].name}.</i>`,btn:r?"Register job":"Return notice",off:r&&x.quests.length>=4,act:()=>{x.held=x.held.filter(o=>o!==i),r?Sp(s):le(`Hessa: "I'm sorry, this needs a ${vn[s.rank].name} card. These are the jobs your card allows."`)}})}for(let i of Cu.filter(s=>s.board==="guild"&&s.rank<=e&&!x.quests.some(r=>r.id===s.id)&&!x.held.includes(s.id)&&!(x.doneDay&&x.doneDay[s.id]===x.day)))n.push({label:Ms(i),sub:`${vn[i.rank].name} \xB7 ${Ot(i.text)} Reward: ${qo(i)}.`,btn:"Accept",off:x.quests.length>=4,act:()=>Sp(i)});x.bounty>0&&n.push({label:`Your bounty: ${x.bounty} coins`,col:"#ff9a7a",sub:"Pay it here to clear your name.",btn:"Pay",off:x.coins<x.bounty,act:Jp}),n.push(...Nu(()=>!0));let t=vn[e+1];return{head:`<div>Guild card: <b>${vn[e].name}</b> \xB7 ${x.guild.jobs} jobs done${t?` \xB7 ${t.name} needs ${t.jobs} jobs and level ${t.lv}`:""}</div><div>Hessa only offers the jobs your card allows. Finished jobs are reported here.</div>`,rows:n}})}var Ip=null;for(let n of Eu.slice(1)){let e=Gt(n.x,n.z),t=new xe;if(t.position.set(n.x,e,n.z),ge.add(t),n.mult<2){H(new Ce(1,1.15,.3,28),re({map:rn(tt.stone,2,.3),color:13160664}),0,.15,0,t);let i=H(new Xn(.8,.025,6,40),re({color:12575999,emissive:7319807,emissiveIntensity:1.5}),0,.31,0,t,!1);i.rotation.x=Math.PI/2;for(let s=0;s<4;s++){let r=s/4*Math.PI*2;H(new Ce(.08,.1,1.1,6),Vo,Math.cos(r)*1.5,.5,Math.sin(r)*1.5,t)}}else{for(let s=0;s<9;s++){let r=s/9*Math.PI*2;H(Pr(.45,s+40),re({color:4860448,roughness:.9}),Math.cos(r)*1.4,.1,Math.sin(r)*1.4,t)}let i=H(new xi(.9,24),re({color:16738848,emissive:16730640,emissiveIntensity:1.8}),0,.05,0,t,!1);i.rotation.x=-Math.PI/2,H(new Ce(.9,.9,.3,24),re({color:2759188}),0,.15,0,t),i.position.y=.31}}var bx=()=>Eu.find(n=>Math.hypot(ne.x-n.x,ne.z-n.z)<2.4);function nA(){let n=bx(),e=de("medBtn");if(!n||ki()&&!xs||Ut!=="play"){e.style.display="none";return}e.style.display="block",e.disabled=x.level<n.lv,e.textContent=x.level<n.lv?`Meditation spot \xB7 needs level ${n.lv}`:K_()?"Attempt breakthrough (M)":xs?"Stop meditating (M)":`Meditate (M)${n.mult>1?` \xB7 +${Math.round((n.mult-1)*100)}% XP`:""}`}function Hu(){let n=bx();if(!n){le("You can only meditate at a meditation spot.");return}if(x.level<n.lv){le(`The energy here is too strong for you. Reach level ${n.lv}.`);return}if(K_()){gA();return}if(xs){Kn("stand");return}Yt&&Js(),Ip=n,Kn("sit",new E(n.x,Gt(n.x,n.z)+n.y,n.z)),xs=!0}de("medBtn").onclick=()=>{Ut==="play"&&Hu()};var Kp=[{id:"guild",label:"the guild hall",kind:"guild",door:[-19.3,1],out:[-18,1],pub:!0},{id:"elder",label:"the Elder's hall",owner:"Elder Varn",kind:"elder",door:[10,-7.3],out:[10,-6.2],price:150},{id:"smith",label:"Brakka's house",owner:"Brakka",kind:"smith",door:[10.4,9.5],out:[9.4,9.3],price:90},{id:"herb",label:"Mira's house",owner:"Mira",kind:"herb",door:[-10.4,10],out:[-9.4,10],price:80},{id:"tailor",label:"Wen's house",owner:"Wen",kind:"tailor",door:[-15.2,-21.4],out:[-14.9,-20.4],price:80},{id:"lodge",label:"the guild lodge",owner:"Hessa",kind:"lodge",door:[15.2,-22.4],out:[14.9,-21.4],price:60},{id:"cottage",label:"your cottage",kind:"cottage",door:[21.2,2],out:[20,2]}],Tx=[],rl=new un(16766624,0,16,1.4);rl.visible=!1;ge.add(rl);var Sx=(n,e)=>Tx.find(t=>Math.abs(n-t.x)<t.w/2+1&&Math.abs(e-t.z)<t.d/2+1);function gp(n,e,t,i=0){let s=new xe;return s.position.set(e,0,t),s.rotation.y=i,n.add(s),H(rt(1.1,.35,2.1,.04),X.darkwood,0,.18,0,s),H(rt(1,.16,1.95,.06),X.linen,0,.42,0,s),H(rt(1.02,.05,1.3,.03),X.quilt,0,.52,.3,s),H(rt(.6,.1,.32,.05),X.linen,0,.55,-.7,s),H(rt(1.1,.8,.08,.03),X.darkwood,0,.55,-1.02,s),s}function uu(n,e,t,i=0,s){let r=new xe;r.position.set(e,0,t),r.rotation.y=i,n.add(r),H(rt(1.4,2,.35,.02),X.darkwood,0,1,-.05,r);for(let o=0;o<4;o++)if(H(Ve(1.32,.04,.32),X.wood,0,.15+o*.5,0,r),s)for(let a=0;a<5;a++)H(new Ce(.06,.06,.18,10),re({color:[8044682,12601914,14729296,6982352,11565776][(o+a)%5],transparent:!0,opacity:.8,roughness:.1}),-.5+a*.25,.27+o*.5,0,r);else H(Ve(1.2,.32,.22),re({map:tt.books}),0,.33+o*.5,.02,r);return r}function Ka(n,e,t,i=1.4,s=.9){let r=new xe;r.position.set(e,0,t),n.add(r),H(rt(i,.07,s,.02),X.wood,0,.78,0,r);for(let[o,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])H(du(.75,.04,8),X.darkwood,o*(i/2-.1),0,a*(s/2-.1),r);return r}function iA(n,e){let t={x:-400,z:e*30,w:9,d:7,h:3,house:n};Tx.push(t),n.room=t;let i=new xe;i.position.set(t.x,0,t.z),ge.add(i),H(Ve(t.w,.1,t.d),X.floor,0,-.05,0,i,!1);let s=n.kind==="guild"?re({map:rn(tt.stone,3,1),color:14208960}):X.plaster;for(let[c,u,h,d]of[[t.w,0,-t.d/2,0],[t.w,0,t.d/2,0],[t.d,-t.w/2,0,Math.PI/2],[t.d,t.w/2,0,Math.PI/2]]){let f=H($n(Ve(c,t.h,.2),.5),s,u,t.h/2,h,i);f.rotation.y=d}H(Ve(t.w,.1,t.d),X.wood,0,t.h+.05,0,i,!1);for(let c=-3;c<=3;c++)H(Ve(t.w-.2,.14,.14),X.darkwood,0,t.h-.08,c*1,i,!1);for(let c of[-1,1]){let u=H(Ve(.06,1,1.1),re({color:12572927,emissive:16773320,emissiveIntensity:.9}),c*(t.w/2-.11),1.7,0,i,!1);H(Ve(.1,1.15,.1),X.darkwood,c*(t.w/2-.13),1.7,0,i,!1)}for(let c=0;c<6;c++)H($n(Ve(.26,2.2,.06),1),X.wood,-.66+c*.265,1.1,t.d/2-.12,i);let r=H(new Ft(2.4,1.6),X.rug,0,.01,.6,i,!1);r.rotation.x=-Math.PI/2;let o=n.kind,a=t.x,l=t.z;if(o==="guild"){H(rt(4.4,1.1,.7,.04),X.darkwood,0,.55,-1.6,i),H(rt(4.5,.06,.8,.02),X.wood,0,1.12,-1.6,i),H(rt(.4,.05,.3,.01),X.cloth(5906464),-.8,1.17,-1.55,i),H(new Pt(.06,12,8,0,6.3,0,Math.PI/2),X.brass,.9,1.15,-1.5,i),et(a,l-1.6,4.4,.7,1.12);let c=ws(512,384,(d,f,g)=>{d.fillStyle="#7a5634",d.fillRect(0,0,f,g);for(let _=0;_<9;_++){d.fillStyle=["#efe3c4","#f4ead2","#e8d8b0"][_%3],d.fillRect(20+_%3*165,20+Math.floor(_/3)*120,140,100),d.fillStyle="rgba(60,40,20,.5)";for(let p=0;p<5;p++)d.fillRect(32+_%3*165,40+Math.floor(_/3)*120+p*14,100,3)}}),u=Lr(2.2,1.6,c,-t.w/2+.14,1.7,-.5,Math.PI/2,i);for(let d of[1.3])for(let f of[-2.6,2.6]){Ka(i,f,d,1.4,.9);for(let g of[-1,1])H(rt(1.4,.08,.3,.02),X.wood,f,.45,d+g*.75,i);et(a+f,l+d,1.4,2,.8)}let h=H(new Ft(1.2,1.8),re({color:8006176,side:yt}),0,2,-t.d/2+.12,i,!1);on(new E(a-t.w/2+.8,0,l-.5),1.6,()=>"E: Read the quest board",()=>jp())}if(o!=="guild"&&(gp(i,t.w/2-.9,-t.d/2+1.3),et(a+t.w/2-.9,l-t.d/2+1.3,1.1,2.1,.55)),o==="lodge"&&(gp(i,t.w/2-2.3,-t.d/2+1.3),et(a+t.w/2-2.3,l-t.d/2+1.3,1.1,2.1,.55),gp(i,-t.w/2+.9,-t.d/2+1.3),et(a-t.w/2+.9,l-t.d/2+1.3,1.1,2.1,.55)),o==="elder"&&(uu(i,-t.w/2+.3,-1.8,Math.PI/2),uu(i,-t.w/2+.3,.2,Math.PI/2),uu(i,-1.5,-t.d/2+.3,0),et(a-t.w/2+.3,l-.8,.4,3.6,2),et(a-1.5,l-t.d/2+.3,1.4,.4,2),Ka(i,0,-.4,1.8,1),H(rt(.5,.03,.35,.01),X.linen,0,.83,-.4,i),et(a,l-.4,1.8,1,.82)),o==="smith"){let c=new xe;c.position.set(-t.w/2+.3,0,-.5),c.rotation.y=Math.PI/2,i.add(c),H(rt(1.6,.1,.3,.02),X.darkwood,0,1.6,0,c),H(rt(1.6,.1,.3,.02),X.darkwood,0,.3,0,c),["iron_sword","practice_sword","iron_sword"].forEach((u,h)=>{let d=Ir(u);d.position.set(-.5+h*.5,.4,.05),c.add(d)}),H(new Ce(.25,.3,.55,10),X.bark,-1.5,.27,1,i),H(rt(.7,.2,.28,.04),X.iron,-1.5,.65,1,i),et(a-1.5,l+1,.7,.5,.75);for(let u=0;u<3;u++)H(rt(.6,.5,.6,.03),X.wood,1+u*.2,.25+u*.5,-t.d/2+.5,i)}if(o==="herb"){uu(i,-t.w/2+.3,-1,Math.PI/2,!0),et(a-t.w/2+.3,l-1,.4,1.4,2),Ka(i,-1,.8),et(a-1,l+.8,1.4,.9,.82);for(let c=0;c<8;c++){let u=H(new Kt(.08,.35,7),re({color:[6986314,9084992,5929530][c%3]}),-2.5+c*.55,t.h-.35,-.6,i,!1);u.rotation.x=Math.PI}H(new Ce(.12,.09,.12,14),re({color:10129544}),-1,.88,.8,i)}if(o==="tailor"){for(let h=0;h<7;h++){let d=H(new Ce(.11,.11,1.1,14),X.cloth([14704762,3820678,15259824,3103300,9068090,15777856,6985448][h]),-t.w/2+.5,.55+h%2*.05,-2.6+h*.32,i);d.rotation.z=Math.PI/2}et(a-t.w/2+.8,l-1.6,1.2,2.4,1.2);let c=new xe;c.position.set(-1.2,0,-1.6),i.add(c),H(new Ce(.02,.02,1.1,6),X.darkwood,0,.55,0,c);let u=H(new Ce(.16,.22,.7,14),X.cloth(14176366),0,1.4,0,c);u.scale.z=.7,et(a-1.2,l-1.6,.5,.5,2),Ka(i,1,.8),et(a+1,l+.8,1.4,.9,.82)}if(o==="cottage"){let c=new xe;c.position.set(-t.w/2+.45,0,-1),c.rotation.y=Math.PI/2,i.add(c),H(rt(1.2,2.1,.6,.03),X.darkwood,0,1.05,0,c);for(let u of[-1,1])H(rt(.54,1.8,.04,.02),X.wood,u*.29,1.1,.31,c);et(a-t.w/2+.45,l-1,.6,1.2,2.2),H(rt(1,.55,.6,.03),X.wood,0,.28,-t.d/2+.5,i),et(a,l-t.d/2+.5,1,.6,.6),Ka(i,-1.6,1.2),et(a-1.6,l+1.2,1.4,.9,.82),on(new E(a+t.w/2-.9,0,l-t.d/2+2.6),1.6,()=>"E: Sleep until morning",()=>sm()),on(new E(a-t.w/2+1.2,0,l-1),1.5,()=>"E: Open your closet",()=>Uu()),on(new E(a,0,l-t.d/2+1.2),1.4,()=>"E: Open your storage chest",()=>AR())}if(n.owner){H(rt(.9,.5,.55,.03),X.wood,-t.w/2+.7,.25,t.d/2-1.2,i);for(let c of[-.3,.3])H(Ve(.05,.52,.57),X.iron,-t.w/2+.7+c,.25,t.d/2-1.2,i);et(a-t.w/2+.7,l+t.d/2-1.2,.9,.55,.55),on(new E(a-t.w/2+.7,0,l+t.d/2-2),1.3,()=>`E: Search ${n.owner}'s chest (stealing)`,()=>rA(n))}on(new E(a,0,l+t.d/2-.6),1.4,()=>"E: Go outside",()=>Ax(n))}Kp.forEach((n,e)=>{iA(n,e),on(new E(n.door[0],0,n.door[1]),1.7,()=>{let t=n.owner&&Si.find(i=>i.name===n.owner);return H_(n)?`E: Enter ${n.label}`:n.kind==="cottage"?"Locked. For sale: 800 coins (ask Elder Varn).":t&&t.dead<=0&&$o(t)?`E: Sneak in and steal ${n.owner}'s key while they sleep (stealth ${kn("stealth")})`:`Locked. The key belongs to ${n.owner}.`},()=>{let t=n.owner&&Si.find(i=>i.name===n.owner);H_(n)?Rx(n):t&&t.dead<=0&&$o(t)?sA(n,t):le(n.kind==="cottage"?"The door is locked. Elder Varn handles land in the village.":`Locked. Ask ${n.owner} to lend you the key, buy one, or find another way.`)})});var H_=n=>n.pub||x.keys.includes(n.id)||n.kind==="cottage"&&x.house;function Rx(n){Yt&&Js();let e=n.room;Jo(()=>{Kn("stand"),ne.set(e.x,0,e.z+e.d/2-1.3),Hi.set(0,0,0),Lt=Math.PI,Gi(n.label[0].toUpperCase()+n.label.slice(1))})}function Ax(n){Jo(()=>{Kn("stand"),ne.set(n.out[0],Gt(n.out[0],n.out[1]),n.out[1]),Hi.set(0,0,0),Lt=Math.atan2(n.out[0]-n.door[0],n.out[1]-n.door[1])})}function sA(n,e){let t=F()<.45+kn("stealth")/200;Ai("stealth",4),t?(x.keys.push(n.id),le(`You slip ${e.name}'s key from beside their bed without a sound.`)):(zi(e.name,-30),e.g.visible=!0,le(`${e.name} wakes up and screams "Thief!"`),hl("theft",e))}function rA(n){let e="chest_"+n.id;if(x.liked[e]===x.day){le("Empty. You already took everything today.");return}let t=Si.find(r=>r.name===n.owner),i=t&&t.dead<=0&&t.g.position.distanceTo(new E(n.room.x,0,n.room.z))<80&&(x.hour<6||x.hour>21.5);x.liked[e]=x.day;let s=8+Math.floor(F()*18);Ai("stealth",3),F()<(i?.45:.12)-kn("stealth")/300?(le("Someone saw you!"),zi(n.owner,-30),hl("theft",t)):(x.coins+=s,le(`You quietly take ${s} coins.`))}var ul=0,Ru=n=>Math.abs(n.x)<350&&Math.hypot(n.x,n.z)<46;function hl(n,e){let t={assault:40,murder:250,theft:60}[n],i=Si.filter(r=>r.dead<=0&&r!==e&&!$o(r)&&r.g.position.distanceTo(ne)<22&&Math.abs(r.g.position.x-ne.x)<200);if(e&&e.dead<=0&&i.push(e),!i.length){le("No one saw it. Without a witness, the guards have no grounds to arrest you.");return}if(i.forEach(r=>zi(r.name,-20)),x.age<12){le(`${i[0].name} saw it. You are too young to be charged with a crime (under 12), but your family will hear about this.`),zi("Granny Lio",-10);return}let s={assault:"assault on",murder:"the killing of",theft:"theft from"}[n];x.charges.push({type:n,what:`${s} ${e?e.name:"a villager"}`,witness:i[0].name,fine:t}),x.bounty+=t,x.wanted=!0,Qp(),Gi("WANTED"),le(`${i[0].name} saw it and reports you to the guards: ${s} ${e?e.name:"a villager"}. Bounty: ${x.bounty} coins.`)}function Cx(n,e){n.hp-=e,n.flash=.2,_s={e:n,t:5},zi(n.name,-20),n.fear=6,n.hp<=0?(n.dead=1,n.g.visible=!1,x.dead.push(n.name),n.house&&!x.keys.includes(n.house)&&(x.keys.push(n.house),le(`You take ${n.name}'s house key.`)),hl("murder",n)):(!n.hitAt||performance.now()-n.hitAt>8e3)&&(n.hitAt=performance.now(),hl("assault",n))}function Lp(n){x.bounty=0,x.wanted=!1,x.charges=[],Qp(),le(n)}function Jp(){if(x.coins<x.bounty){le(`You need ${x.bounty} coins.`);return}x.coins-=x.bounty,Lp("You pay your bounty. Your name is cleared.")}function Px(n,e){if(dn&&dn.title.startsWith("Arrested"))return;if(document.pointerLockElement&&document.exitPointerLock(),!x.charges.length){x.wanted=!1;return}let t=x.charges.some(s=>s.type==="murder"),i=Math.min(30,x.charges.reduce((s,r)=>s+{assault:2,theft:3,murder:15}[r.type],0));le(`${n}: "Halt! You are under arrest for ${x.charges[0].what}, seen by ${x.charges[0].witness}."`),Jn(`Arrested by ${n}`,()=>({head:`<div>Charges: ${x.charges.map(s=>`<b>${Ot(s.what)}</b> (witness: ${Ot(s.witness)})`).join(", ")}.</div><div>Fine ${x.bounty} coins. You have ${x.coins}.${t?" A killing cannot be settled with a fine: it goes to trial.":""}</div>`,rows:[{label:"Pay the fine",sub:t?"Not possible for a killing":`${x.bounty} coins, and you walk free`,btn:"Pay",off:t||x.coins<x.bounty,act:()=>{x.coins-=x.bounty,Ti(),Lp("You pay the fine. The guards let you go.")}},{label:"Stand trial before Elder Varn",sub:`The witness testifies. If found guilty: ${i} days in a cell and the fine is taken from your savings`,btn:"Go to trial",act:()=>{Ti(),Jo(()=>{x.coins=Math.max(0,x.coins-x.bounty),x.day+=i,x.age+=i*kp/Hp,le(`Elder Varn hears ${x.charges[0].witness}'s testimony. Verdict: guilty. Sentence: ${i} days.`),ne.set($t.x+1.5,.31,$t.z+1.5),Lp(`After ${i} days the cell door opens. You have served your sentence.`)})}},...x.level>=(e||0)+10?[{label:"Break free",sub:`You are far stronger than ${n} (level ${e}). You can throw them off and run.`,btn:"Break free",act:()=>{Ti(),ul=5,le("You throw them off and run! Get out of the village.")}}]:[{label:"Break free",sub:`${n} (level ${e}) is too strong for you.`,btn:"Break free",off:!0,act:()=>{}}]]}))}var Au,Ix=[];{Au=ws(256,340,()=>{});for(let[n,e,t,i]of[[-16.75,1.1,5,Math.PI/2-.35],[-19.45,1.8,3.2,Math.PI/2],[1.2,1.6,-3,Math.PI]]){let s=H(new Ft(.45,.6),re({map:Au,roughness:.9,side:yt}),n,e,t,ge,!1);s.rotation.y=i,s.visible=!1,Ix.push(s)}}function Qp(){let{g:n}=Au.userData;n.fillStyle="#efe3c4",n.fillRect(0,0,256,340),n.fillStyle="#5a1a10",n.font="700 44px Georgia",n.textAlign="center",n.fillText("WANTED",128,56),n.fillStyle="#3a2a1a",n.fillRect(58,76,140,150),n.fillStyle="#efe3c4",n.beginPath(),n.arc(128,140,38,0,7),n.fill(),n.fillRect(84,180,88,46),n.fillStyle="#3a2010",n.font="700 26px Georgia",n.fillText(x?(x.name||"").toUpperCase().slice(0,14):"",128,268),n.font="700 22px Georgia",n.fillText(`${x?x.bounty:0} COINS`,128,306),Au.needsUpdate=!0,Ix.forEach(e=>e.visible=!!(x&&x.bounty>0))}var ku=[];function oA(){let{holder:n,rig:e}=Tu(Zn[0],Ar(1710618,3813416),1.85);n.visible=!1;let t=Ir("iron_sword");e.b.rightHand&&(e.b.rightHand.add(t),t.position.set(-.06,-.01,.02),t.rotation.set(Math.PI/2,0,Math.PI/2)),ku.push({kind:"hunter",name:"Bounty hunter",grade:"Hunter",g:n,rig:e,lv:5,hp:0,max:1,dead:1,cd:0,flash:0,st:{phase:0}})}var ko=60;function aA(n,e){if(n.hp-=e,n.flash=.2,_s={e:n,t:5},n.hp<=0){n.dead=1,n.g.visible=!1;let t=10+n.lv*2;x.coins+=t,Vt(30+n.lv*10,"defeating a bounty hunter"),ko=180,le(`The bounty hunter falls. You find ${t} coins. More will come while your bounty stands.`)}}function lA(n,e){ul=Math.max(0,ul-n),x.wanted&&!Ru(ne)&&(x.wanted=!1,le("You escaped the village. The guards give up, but wanted posters with your face will go up, and bounty hunters will look for you."),ko=40);let t=ku[0];if(!t)return;let i=x.bounty>0&&!Ru(ne)&&Math.abs(ne.x)<300;if(t.dead>0){if(i&&Ut==="play"&&(ko-=n,ko<=0)){let o=F()*6.28,a=ne.x+Math.cos(o)*28,l=ne.z+Math.sin(o)*28;t.lv=Math.min(45,3+Math.floor(x.bounty/20)),t.max=t.hp=60+t.lv*18,t.dead=0,t.g.position.set(a,Gt(a,l),l),t.g.visible=!0,t.name=`Bounty hunter (${x.bounty}-coin bounty)`,le(`A level ${t.lv} bounty hunter has tracked you down!`),_s={e:t,t:6}}return}if(!i||t.g.position.distanceTo(ne)>90){t.dead=1,t.g.visible=!1,ko=90;return}let s=ne.clone().sub(t.g.position);s.y=0;let r=s.length();r>1.4?(s.normalize(),t.g.position.addScaledVector(s,4.3*n),t.st.walk=1,t.st.run=!0,t.st.phase+=n*10):t.st.walk=0,t.g.rotation.y=Math.atan2(s.x,s.z),t.g.position.y=Gt(t.g.position.x,t.g.position.z)+(t.flash>0?.06:0),t.flash>0&&(t.flash-=n),t.cd-=n,t.st.swing=Math.max(0,(t.st.swing||0)-n),r<1.8&&t.cd<=0&&!ki()&&(t.cd=1.4,t.st.swing=.3,x.hp<Bi(x)*.3?(t.dead=1,t.g.visible=!1,ko=120,Jo(()=>{ne.set(-18,0,1),Px("the bounty hunter, at the guild",t.lv)}),le("The bounty hunter knocks you down and drags you to the guild.")):jo(Math.round(3+t.lv*1.3),"a bounty hunter")),gl(t.rig,t.st,e)}var Yt=!1,Mn=null,_p=0;var cn={x:21,z:-10};{let n=new xe;n.position.set(cn.x,0,cn.z),ge.add(n);for(let i=0;i<=6;i++)for(let s of[-3,3])H(new Ce(.06,.07,1.2,6),X.darkwood,-3+i,.6,s,n);for(let i=0;i<=6;i++)H(new Ce(.06,.07,1.2,6),X.darkwood,3,.6,-3+i,n);for(let i of[.5,1]){for(let s of[-3,3])H(Ve(6.1,.07,.05),X.wood,0,i,s,n);H(Ve(.05,.07,6.1),X.wood,3,i,0,n)}H(rt(1.6,.4,.5,.05),X.wood,2.2,.3,0,n),H(Ve(1.5,.05,.4),re({color:2771546,roughness:.1}),2.2,.48,0,n,!1);for(let[i,s]of[[-2,-2.2],[-1.2,-2.3]]){let r=H(new Ce(.45,.45,.9,14),re({color:14202976,roughness:1}),i,.45,s,n);r.rotation.x=Math.PI/2}let e=ws(384,128,(i,s,r)=>{xl(i,s,r),Un(i,"STABLE",s/2,52,44),Un(i,"horses 150 coins \xB7 level 5+",s/2,100,22,"#ffe7b0")}),t=new xe;t.position.set(-3.4,0,3.4),t.rotation.y=-Math.PI/2,n.add(t),H(new Ce(.05,.06,1.7,8),X.darkwood,0,.85,0,t),Lr(1.1,.37,e,0,1.5,.06,0,t);for(let[i,s,r,o]of[[cn.x,cn.z-3,6.2,.2],[cn.x,cn.z+3,6.2,.2],[cn.x+3,cn.z,.2,6.2]])et(i,s,r,o,1.2);on(new E(cn.x-3.6,0,cn.z),2.2,()=>x.horse?`Stable: ${x.horse} is yours. ${x.herd.length} horses here; foals are born about once a year.`:x.level<5?"Stable: horses for sale (you need level 5 to ride)":`E: Buy a grown horse (150 coins, you have ${x.coins})`,()=>{if(x.horse)return;if(x.level<5){le('The stablemaster shakes his head. "Come back at level 5. You would fall off."');return}if(x.coins<150){le("Not enough coins.");return}let i=x.herd.find(s=>Zs(s)>=3&&s.sex!=="stallion")||x.herd.find(s=>Zs(s)>=3);if(!i){le("No grown horse is for sale right now.");return}x.coins-=150,x.horse=i.name,x.horsePos=[cn.x-4.5,cn.z+1],em(),Bu(),le(`You buy ${i.name}, a ${Math.floor(Zs(i))}-year-old ${i.sex}. Press E beside them to ride. Your first rides will be shaky.`)})}var Zs=n=>x.age-n.born,Fu=n=>.6+.4*Math.min(1,Math.max(0,Zs(n))/4),cA=2,pu=[],mu=null,xp=0;function Bu(){if(!(!mu||!x)){for(let n of pu)ge.remove(n.g);pu=[],x.herd.forEach((n,e)=>{if(n.name===x.horse)return;let t=mu.scene.clone(),i=new xe;i.add(t),ge.add(i);let s=new Ro(t);s.clipAction(mu.animations[0]).play(),s.update(e*.17);let o=e*2.1;i.position.set(cn.x+Math.cos(o)*1.6-.3,0,cn.z+Math.sin(o)*1.8),i.rotation.y=o*1.7,i.scale.setScalar(Fu(n)),pu.push({g:i,mixer:s,h:n,goal:i.position.clone(),wait:F()*6})})}}function uA(n){for(let e of pu){e.g.scale.setScalar(Fu(e.h)),e.wait-=n,e.wait<=0&&(e.goal.set(cn.x-2.4+F()*4.8,0,cn.z-2.3+F()*4.6),e.wait=6+F()*10);let t=e.goal.clone().sub(e.g.position);t.y=0,t.length()>.2&&(t.normalize(),e.g.position.addScaledVector(t,.7*n),e.g.rotation.y=Math.atan2(t.x,t.z),e.mixer.update(n*.45))}if(xp+=n,xp>5){xp=0;let e=x.herd.find(s=>s.sex==="mare"&&Zs(s)>=4),t=x.herd.find(s=>s.sex==="stallion"&&Zs(s)>=4),i=Math.max(...x.herd.map(s=>s.born));if(e&&t&&x.herd.length<7&&x.age-i>1){let s=["Sorrel","Dapple","Wren","Thistle","Ember","Moss","Rook","Fennel"];x.herd.push({name:s[x.herd.length%s.length],sex:"foal",born:x.age}),Bu(),le(`A foal was born at the stable to ${e.name} and ${t.name}.`)}}for(let e of x.herd)e.sex==="foal"&&Zs(e)>=3&&(e.sex=F()<.5?"mare":"stallion")}async function hA(){try{let n=await ml.loadAsync((window.NINEFOLD_ASSETS||{}).horse||"assets/horse.glb"),e=n.scene,t=new _n().setFromObject(e),i=cA/(t.max.y-t.min.y);e.scale.setScalar(i),e.position.y=-t.min.y*i,e.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)});let s=new xe;s.add(e),ge.add(s),s.visible=!1;let r=new Ro(e),o=r.clipAction(n.animations[0]);o.play(),r.update(.3),mu=n,Mn={g:s,m:e,mixer:r,act:o},Bu(),Mn.it={pos:s.position,range:2.2,prompt:()=>Yt?"":"E: Ride your horse",use:Lx},Ko.push(Mn.it),em()}catch(n){console.warn("horse",n)}}var k_=()=>1.62*(x&&x.horse?Fu(x.herd.find(n=>n.name===x.horse)||{born:-99}):1),dA=()=>1.9+Math.min(1,kn("riding")/40)*1.2,Ja=new E(-3.6,0,38.6),Fo;{Fo=Ir("rusty_sword"),Fo.position.set(Ja.x,Gt(Ja.x,Ja.z)+.62,Ja.z),Fo.rotation.set(Math.PI+.15,.4,.1),ge.add(Fo);let n={pos:Ja,range:1.6,prompt:()=>x.found.rusty?"":"E: Pull the rusty sword out of the ground",use:()=>{x.found.rusty||(x.found.rusty=1,x.weapons.push("rusty_sword"),Fo.visible=!1,x.weapon||Yo("rusty_sword"),le("You pull an old, rusty sword out of the earth. Someone lost it long ago."))}};Ko.push(n)}function em(){if(x){Fo.visible=!x.found.rusty;for(let i of Si)i.dead=x.dead.includes(i.name)?1:0,i.hp=i.max,i.g.visible=!i.dead;Qp()}if(!Mn||!x)return;Mn.g.visible=!!x.horse,Mn.it.range=x.horse?2.2:0;let[n,e]=x.horsePos||[cn.x,cn.z];Mn.g.position.set(n,Gt(n,e),e);let t=x.herd.find(i=>i.name===x.horse);Mn.g.scale.setScalar(t?Fu(t):1),Bu()}function Lx(){if(!x.horse||Yt)return;if(x.level<5){le("You need level 5 to ride.");return}let n=x.herd.find(e=>e.name===x.horse);if(n&&Zs(n)<3){le(`${n.name} is too young to carry a rider.`);return}Kn("stand"),Yt=!0,ne.copy(Mn.g.position),Lt=Mn.g.rotation.y,le(kn("riding")<5?"You climb on clumsily. Hold on tight: practice makes it steadier.":"You swing into the saddle.")}function Js(){if(!Yt)return;Yt=!1,x.horsePos=[ne.x,ne.z];let n=Math.cos(Ln.rotation.y),e=-Math.sin(Ln.rotation.y);ol(ne.x+n,ne.z+e,.22,ne.y)||(ne.x+=n,ne.z+=e),ye&&(ye.holder.rotation.z=0)}function fA(n,e){if(!Mn)return;if(!Yt){Mn.mixer.update(0);return}if(ne.x>350||ne.x<-350){Js();return}let t=ye&&ye.st.walk>.5,i=ye&&ye.st.run;Mn.g.position.copy(ne),Mn.g.rotation.y=Ln.rotation.y,Mn.mixer.update(t?n*(i?1.6:1):0),t&&(_p+=n,_p>2&&(_p=0,Ai("riding",1.5)));let s=Math.max(0,1-kn("riding")/15);ye&&(ye.holder.rotation.z=Math.sin(e*7)*.09*s*(t?1:.3)),t&&i&&F()<n*.12*s&&(Js(),jo(4,"falling off a horse"),le("You lose your balance and fall off the horse! (Riding gets steadier with practice.)"))}var ne=new E,Hi=new E,Lt=Math.PI,Ei=.2,Np=4.2,Up=0,nn="stand";function Kn(n,e){nn=n,e&&ne.copy(e),n!=="sit"&&(xs=!1)}function F_(n,e){if(Yt)return!1;for(let t of Si){if(t.dead>0||!t.g.visible)continue;let i=t.g.position,s=Math.hypot(n-i.x,e-i.z);if(s<.55&&s<Math.hypot(ne.x-i.x,ne.z-i.z))return!0}return!1}function ol(n,e,t,i){if(n>350)return $p(n,e)?null:O_;if(n<-350){let s=Sx(n,e);if(!s||Math.abs(n-s.x)>s.w/2-.3||Math.abs(e-s.z)>s.d/2-.3)return O_}for(let s of Xo)if(!s.off&&!(i>=s.y1-.05)&&n+t>s.x0&&n-t<s.x1&&e+t>s.z0&&e-t<s.z1)return s;return null}function pA(n,e,t,i){let s=Gt(n,e);n>$t.x-4.6&&n<$t.x+4.6&&e>$t.z-4.1&&e<$t.z+4.1&&(s=Math.max(s,.31));for(let r of Xo)r.off||r.y1>1.2||n+t>r.x0&&n-t<r.x1&&e+t>r.z0&&e-t<r.z1&&i>=r.y1-.35&&(s=Math.max(s,r.y1));return s}var Mi={},tm=!1,Dp=0,Op=0,Bo={x:0,y:0},gu=!1;addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){n.key==="Enter"&&Ut==="create"&&de("born").click();return}let e=n.key.toLowerCase();if(Mi[e]=!0,Ut==="play"){if(e==="escape"){n.preventDefault(),xA();return}if(ki()){e==="l"&&ys&&Zo(),e==="i"&&dn&&Ti();return}e==="v"&&Vu(),e==="i"&&Du(),e==="e"&&Dx(),e==="t"&&Ux(),e==="l"&&Zo(),e==="r"&&Yt?Js():e==="r"&&nn!=="stand"&&Kn("stand",nn==="lie"?new E($t.x+1.6,.31,$t.z-2.2):null),e===" "&&(n.preventDefault(),Nx()),e==="q"&&GR(),e==="m"&&Hu()}});addEventListener("keyup",n=>{Mi[n.key.toLowerCase()]=!1});var js=Hn.domElement;js.addEventListener("mousedown",n=>{if(!(Ut!=="play"||ki())&&(tm=!0,Dp=n.clientX,Op=n.clientY,n.button===0&&im(),qn&&document.pointerLockElement!==js))try{let e=js.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}});addEventListener("mouseup",()=>tm=!1);addEventListener("mousemove",n=>{if(Ut!=="play"||ki())return;let e=0,t=0;document.pointerLockElement===js?(e=n.movementX,t=n.movementY):tm&&(e=n.clientX-Dp,t=n.clientY-Op),Dp=n.clientX,Op=n.clientY,Lt-=e*.004,Ei=Math.max(qn?-1.3:-.4,Math.min(1.3,Ei+t*.004))});js.addEventListener("wheel",n=>{Np=Math.max(1.4,Math.min(12,Np+Math.sign(n.deltaY)*.5))},{passive:!0});{let n=de("stick"),e=n.querySelector("i"),t=null,i=0,s=0;n.addEventListener("pointerdown",c=>{t=c.pointerId;let u=n.getBoundingClientRect();i=u.left+u.width/2,s=u.top+u.height/2,n.setPointerCapture(t)}),n.addEventListener("pointermove",c=>{if(c.pointerId!==t)return;let u=c.clientX-i,h=c.clientY-s,d=Math.hypot(u,h);d>50&&(u*=50/d,h*=50/d),e.style.transform=`translate(${u}px,${h}px)`,Bo.x=u/50,Bo.y=-h/50});let r=()=>{t=null,e.style.transform="",Bo.x=Bo.y=0};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r);let o=null,a=0,l=0;js.addEventListener("pointerdown",c=>{c.pointerType==="touch"&&(o=c.pointerId,a=c.clientX,l=c.clientY)}),js.addEventListener("pointermove",c=>{c.pointerId===o&&(Lt-=(c.clientX-a)*.007,Ei=Math.max(qn?-1.3:-.4,Math.min(1.3,Ei+(c.clientY-l)*.007)),a=c.clientX,l=c.clientY)}),js.addEventListener("pointerup",c=>{c.pointerId===o&&(o=null)}),de("touch").addEventListener("pointerdown",c=>{c.preventDefault();let u=c.target.dataset.k;!u||Ut!=="play"||ki()||(u==="e"&&Dx(),u==="bag"&&Du(),u==="med"&&Hu(),u==="jump"&&Nx(),u==="atk"&&im(),u==="v"&&Vu(),u==="l"&&Zo(),u==="run"&&(gu=!gu,c.target.classList.toggle("on",gu)))})}function Nx(){if(nn!=="stand"){Kn("stand",nn==="lie"?new E($t.x+1.6,.31,$t.z-2.2):null);return}let n=Fi(x.level)>=2?2:1;Up<n&&(Hi.y=Math.sqrt(2*9.81*(1+x.level*.02)),Up++)}function Vu(){qn=!qn,!qn&&document.pointerLockElement&&document.exitPointerLock(),de("cross").style.display=qn?"block":"none",le(qn?"First-person view":"Third-person view")}function Ux(){nl=!nl,de("lpTorch").classList.toggle("on",nl)}var ys=!1;function Zo(){ys=!ys,de("lightp").style.display=ys?"block":"none",ys&&Gu()}function nm(){let n=null,e=1e9;for(let t of Ko){if(t.range<=0)continue;let i=Math.hypot(t.pos.x-ne.x,t.pos.z-ne.z);i<t.range&&i<e&&(n=t,e=i)}return n}function Dx(){if(Yt){Js();return}let n=nm();n&&n.use()}var al=0,vs=0,_u=[],Cr=null;function im(){if(!x)return;let n=nm();if(n&&n.prompt().includes("dummy")){n.use();return}if(x.energy<2){le("Too tired to fight.");return}if(al>0)return;al=.5,vs=.3,x.energy-=1.5;let e=On[x.race],t=Es[x.cls],i=ci[x.weapon],s=t.magic?e.mag:e.phy;t.name==="Elementalist"&&e.name==="Spiritborn"&&(s*=1.5);let r=i&&i.kind===Pu[x.cls],o=i?r?i.pow:i.pow*.6:t.name==="Martial Artist"?.8:.45,a=t.magic?"magic":i&&i.kind==="sword"?"sword":"fist";Ai(a,1);let l=(8+x.level*3)*s*o*(1+kn(a)/100)*(1+(i?(x.gear||0)*.25:0)),c=t.magic?12:3,u=new E(Math.sin(Lt),0,Math.cos(Lt)),h=null,d=c;for(let f of vx()){if(f.dead>0||!f.g.visible)continue;let g=f.g.position.clone().sub(ne);g.y=0;let _=g.length();_<d&&g.normalize().dot(u)>.3&&(h=f,d=_)}if(!h){let f=null,g=t.magic?8:2.4;for(let _ of Si){if(_.dead>0||!_.g.visible)continue;let p=_.g.position.clone().sub(ne);p.y=0;let m=p.length();m<g&&p.normalize().dot(u)>.5&&(f=_,g=m)}if(f){let _=performance.now();if(!(Cr&&Cr.n===f&&_-Cr.t<6e3)){Cr={n:f,t:_},vs=0,al=.2,x.energy+=1.5,le(`${f.name} is a person, not an enemy. Attacking them is assault, a crime. Press Attack again to really do it.`);return}h=f,Cr=null}}t.magic?mA(h,l):h&&Mx(h,l)}function mA(n,e){let t=x.elem>=0?pl[x.elem][1]:10457087,i=new ze(new Pt(.14,12,8),new Ct({color:t}));i.position.set(ne.x,ne.y+Fp(x)*.75,ne.z),ge.add(i);let s=new un(t,2,6,2);i.add(s);let r=n?n.g.position.clone().add(new E(0,.5,0)).sub(i.position).normalize():new E(Math.sin(Lt),0,Math.cos(Lt));_u.push({m:i,dir:r,t:0,target:n,dmg:e})}var gs=0,xu=0;function Vt(n,e){if(x.level>=Mp)return;x.xp+=Math.round(n*On[x.race].xp*(x.fate&&x.fate.secret===4?1.1:1));let t=x.level;for(;x.xp>=tl(x.level)&&x.level<Mp;){let i=Qs[Fi(x.level)];if(x.level===i.max){x.xp=tl(x.level),x.gateToast||(le("You have reached the peak of your realm. Meditate at the stone to break through."),x.gateToast=1);break}x.xp-=tl(x.level),x.level++,x.hp=Bi(x)}x.level>t&&(le(`Level ${x.level}! (${e})`),gs=1)}function gA(){if(Math.random()<.7){x.xp=0,x.level++,x.hp=Bi(x),x.gateToast=0,gs=2;let n=Qs[Fi(x.level)];Gi(`${n.name} realm`),le(`Breakthrough! Lifespan is now ${Iu(x)} years.${Fi(x.level)===2?" You can double jump.":""}`)}else x.xp=Math.round(x.xp*.66),le("The breakthrough failed. Your energy scatters, but you are unharmed.")}function sm(){let n=(7-x.hour+24)%24;n<1&&(n+=24),x.age+=n/24*kp/Hp,x.hour=7,x.day++,x.hp=Bi(x),x.energy=100,Qo();let e=de("fade");e.style.opacity=1,setTimeout(()=>e.style.opacity=0,900),le(`You slept ${n.toFixed(0)} hours. Day ${x.day}, age ${x.age.toFixed(1)}.`),x.age>=Iu(x)&&vl("old age")}function jo(n,e){Ut==="play"&&(x.hp-=n,xu=.3,x.hp<=0&&vl(e))}function vl(n){Ut==="play"&&(ps={name:x.name,race:On[x.race].name,cls:Es[x.cls].name,realm:Qs[Fi(x.level)].name,level:x.level,age:Math.floor(x.age),cause:n,regions:x.regions},Bp.erase(),x=null,Ut="rebirth",_A(),Ln.visible=!1,document.pointerLockElement&&document.exitPointerLock(),de("summary").innerHTML=[`<b style="font-size:19px">${Ot(ps.name)}, ${ps.race} ${ps.cls}</b>`,`Died of ${Ot(n)} at age ${ps.age}.`,`Reached level ${ps.level}, ${ps.realm} realm.`,`Regions found: ${ps.regions.length?ps.regions.map(Ot).join(", "):"none"}.`].map(e=>`<div style="margin:4px 0">${e}</div>`).join(""),tr("rebirth"))}function Qo(){x&&(x.px=ne.x,x.py=ne.y,x.pz=ne.z,x.yaw=Lt,Bp.set(x))}setInterval(Qo,2e4);addEventListener("pagehide",Qo);addEventListener("beforeunload",Qo);var yu=null;async function Ox(n,e){x=$_(n),tr("loading"),de("loadMsg").textContent="Preparing your body\u2026",await xR(),Ut="play",Ln.visible=!0,e&&x.px!==void 0?(ne.set(x.px,x.py||0,x.pz),Lt=x.yaw??Math.PI):(ne.set($t.x+1.5,.31,$t.z+1.5),Lt=0),Yt=!1,Kn("stand"),bs(),Wp(),em(),Xp(),Yp(),ne.x>350&&yx(),["hud","keys"].forEach(t=>de(t).style.display="block"),Go&&(de("stick").style.display="block",de("touch").style.display="grid",de("keys").style.display="none"),de("topbtn").style.display="flex",yu=null,le(e?`Welcome back, ${x.name}. Time has waited for you.`:`You are born as ${Zp(On[x.race].name)} ${Es[x.cls].name}.`),Qo()}function tr(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("show",e.id===n))}function bs(){document.querySelectorAll(".screen").forEach(n=>n.classList.remove("show"))}var ki=()=>document.querySelector(".screen.show")||hn||ys||dn;function _A(){Ti(),de("target").style.display="none",hn=null,de("dialog").style.display="none",ys=!1,de("lightp").style.display="none",bs(),["hud","keys","prompt","cross","stick","touch","topbtn"].forEach(n=>de(n).style.display="none")}function le(n){let e=document.createElement("div");for(e.textContent=n,de("toasts").appendChild(e),setTimeout(()=>e.remove(),5e3);de("toasts").children.length>4;)de("toasts").firstChild.remove()}var B_;function Gi(n){let e=de("banner");e.textContent=n,e.style.opacity=1,clearTimeout(B_),B_=setTimeout(()=>e.style.opacity=0,3200)}var dl=0,fl=0,rm=0,om=0;function am(){de("looks").innerHTML=lR.map((t,i)=>`<button data-i="${i}" class="${i===om?"on":""}">${t}</button>`).join(""),de("races").innerHTML=On.map((t,i)=>`<button data-i="${i}" class="${i===dl?"on":""}">${t.name}</button>`).join(""),de("classes").innerHTML=Es.map((t,i)=>`<button data-i="${i}" class="${i===fl?"on":""}">${t.name}</button>`).join(""),de("elems").innerHTML=pl.map((t,i)=>`<button data-i="${i}" class="${i===rm?"on":""}">${t[0]}</button>`).join("");let n=On[dl],e=Es[fl];de("raceNote").textContent=`Strong: ${n.strong}. Weak: ${n.weak}. Adult height ${n.h} m, natural lifespan ${n.life} years.`,de("classNote").textContent=`Weapon: ${e.weapon}. Starting skills: ${e.skills}.`,de("elemWrap").style.display=n.name==="Spiritborn"||e.name==="Elementalist"?"block":"none"}var zu=(n,e)=>de(n).onclick=t=>{t.target.dataset.i&&(e(+t.target.dataset.i),am())};zu("looks",n=>om=n);zu("races",n=>dl=n);zu("classes",n=>fl=n);zu("elems",n=>rm=n);de("born").onclick=()=>{let n=On[dl].name==="Spiritborn"||Es[fl].name==="Elementalist",e={name:(de("cname").value.trim()||"Wanderer").slice(0,20),look:om,race:dl,cls:fl,elem:n?rm:-1,age:vu,hour:8,day:1,level:1,xp:0,hp:0,energy:100,coins:10,regions:[]};e.weapon=null,e.weapons=[];let t=VR($_(e));e.hp=Bi(e),Ox(e,!1).then(()=>zR(t))};de("reborn").onclick=()=>{Ut="create",am(),tr("create")};function xA(){if(de("confirm").classList.contains("show")){bs();return}if(dn){Ti();return}if(hn){um();return}if(ys){Zo();return}de("menu").classList.contains("show")?bs():(document.pointerLockElement&&document.exitPointerLock(),lm(),tr("menu"))}de("tBag").onclick=()=>{Ut==="play"&&(dn?Ti():Du())};de("tMenu").onclick=()=>{Ut==="play"&&(lm(),tr("menu"))};de("mResume").onclick=bs;de("mCam").onclick=()=>{bs(),Vu()};de("mLight").onclick=()=>{bs(),Zo()};function lm(){de("speeds").innerHTML=[1,10,60].map(n=>`<button data-s="${n}" class="${n===zo?"on":""}">\xD7${n}</button>`).join("")}de("speeds").onclick=n=>{n.target.dataset.s&&(zo=+n.target.dataset.s,lm())};var yA=["Do you want to end this life?","Your level, items and progress will be lost forever. Continue?","There is no way back. This cannot be undone. Are you sure?","Final confirmation: type END to end this life."],Ks=0;function cm(){de("cStep").textContent=`Confirmation ${Ks} of 4`,de("cText").textContent=yA[Ks-1];let n=Ks===4;de("cType").style.display=n?"block":"none",de("cYes").textContent=n?"End this life":"Yes",de("cYes").disabled=n&&de("cType").value.trim().toUpperCase()!=="END",n&&setTimeout(()=>de("cType").focus(),50)}de("mEnd").onclick=()=>{Ks=1,de("cType").value="",cm(),tr("confirm")};de("cType").oninput=cm;de("cNo").onclick=()=>{Ks=0,bs()};de("cYes").onclick=()=>{Ks<4?(Ks++,cm()):(Ks=0,vl("their own choice"))};var hn=null;function vA(n){let e=x.quests.find(t=>jn(t.id).type==="deliver"&&t.to===n.name&&!t.have);e&&(e.have=1,er("parcel"),le(`You hand the parcel to ${n.name}. Report it at the guild reception.`)),x.outfit==="festival"&&x.liked[n.name]!==x.day&&(x.liked[n.name]=x.day,Vt(4,`${n.name} likes your festival silks`)),hn={n,nodes:YR(n,n.talk()),i:0},XR(n),Hx(),de("dialog").style.display="block",document.pointerLockElement&&document.exitPointerLock()}function um(){hn=null,de("dialog").style.display="none"}function Hx(){let n=hn.nodes[hn.i];de("dWho").textContent=`${hn.n.name}, ${hn.n.role} \xB7 ${Ou(hn.n.name)}`,de("dLine").textContent=n.line,de("dOpts").innerHTML=n.opts.map((e,t)=>`<button data-i="${t}">${Ot(e[0])}</button>`).join("")}de("dOpts").onclick=n=>{let e=n.target.dataset.i;if(e===void 0)return;let t=hn.nodes[hn.i].opts[+e];t[2]&&t[2](),t[1]===void 0||t[1]<0?um():(hn.i=t[1],Hx())};var kx=[["Natural",16777215],["Warm",16768179],["Cool",12903167],["Mystic",13674751]];de("styles").innerHTML=kx.map((n,e)=>`<button data-i="${e}">${n[0]}</button>`).join("");function Gu(){de("lpTime").value=x.hour,de("lpHour").textContent=hm(x.hour),de("lpBV").textContent=Rn.toFixed(2),[...de("styles").children].forEach((n,e)=>n.classList.toggle("on",e===Vp))}de("lpTime").oninput=n=>{x.hour=+n.target.value,Gu()};de("lpBright").oninput=n=>{Rn=+n.target.value,Gu()};de("styles").onclick=n=>{n.target.dataset.i&&(Vp=+n.target.dataset.i,Gu())};de("lpTorch").onclick=Ux;de("lpClose").onclick=Zo;var hm=n=>`${String(Math.floor(n)).padStart(2,"0")}:${String(Math.floor(n%1*60)).padStart(2,"0")}`;function MA(){let n=On[x.race],e=Es[x.cls],t=Fi(x.level),i=tl(x.level),s=(r,o)=>`<div class="bar"><i style="width:${Math.max(0,Math.min(100,r*100)).toFixed(1)}%;background:${o}"></i></div>`;de("hud").innerHTML=`<b>${Ot(x.name)}</b> \xB7 ${n.name} ${e.name}${x.elem>=0?` (${pl[x.elem][0]})`:""}${x.fate?`<div class="bl" style="opacity:.8"><span>From ${Ot(x.fate.village)}, ${Ot(x.fate.family)}</span></div>`:""}
   <div class="bl" style="margin-top:4px"><span>Age <b>${x.age.toFixed(1)}</b> / ${Iu(x)}</span><span>Height ${Fp(x).toFixed(2)} m</span></div>
   <div class="bl" style="margin-top:4px;color:var(--gold)"><span><b>Level ${x.level}</b> \xB7 ${Qs[t].name}</span><span>${x.xp}/${i} XP</span></div>${s(x.xp/i,"#f1c86a")}
   <div class="bl"><span>Health</span><span>${Math.ceil(x.hp)}/${Math.round(Bi(x))}</span></div>${s(x.hp/Bi(x),"#d8473a")}
   <div class="bl"><span>Energy</span><span>${Math.round(x.energy)}</span></div>${s(x.energy/100,"#4aa8e8")}
   <div class="bl"><span>Day ${x.day}, ${hm(x.hour)}</span><span>${x.coins} coins${x.sect?` \xB7 ${x.merit} merit`:""}</span></div>
   ${x.guild?`<div class="bl"><span>${vn[x.guild.rank].name}-rank adventurer</span><span>${qn?"1st":"3rd"} person</span></div>`:""}
   ${x.quests.map(r=>{let o=jn(r.id),a=Gp(r);return`<div class="bl" style="color:${a?"#7ee08a":"#f3ecdc"}"><span>\u25B8 ${Ot(Ms(o,r))}</span><span>${a?"done":_l(r)+"/"+o.need}</span></div>`}).join("")}
   ${zo>1?`<div class="bl" style="color:#ff9a7a"><span>Preview speed \xD7${zo}</span></div>`:""}`}var V_=new Hc,yp=0,vp=0,Sr=new Ae,z_=new E,G_=new E;function Fx(){requestAnimationFrame(Fx);let n=Math.min(V_.getDelta(),.05),e=V_.elapsedTime;Q_.value=e,Ut==="play"&&x&&EA(n,e),bA(x?x.hour:17.2,e,n);for(let t of Si)Ut!=="play"&&gl(t.rig,t.st,e);if(Ut!=="play"){let t=e*.04;bi.position.set(Math.sin(t)*30,9,Math.cos(t)*30-2),bi.lookAt(0,2.5,0)}Hn.render(ge,bi)}function EA(n,e){let t=n*zo;if(x.age+=t/Hp,x.hour+=t*24/kp,x.hour>=24&&(x.hour-=24,x.day++),x.energy=Math.max(0,x.energy-t*.05),x.age>=Iu(x)){vl("old age");return}let i=On[x.race],s=Fp(x),r=Fi(x.level),o=0,a=0;ki()||((Mi.w||Mi.arrowup)&&(a+=1),(Mi.s||Mi.arrowdown)&&(a-=1),(Mi.a||Mi.arrowleft)&&(o+=1),(Mi.d||Mi.arrowright)&&(o-=1),o+=-Bo.x,a+=Bo.y);let l=Math.hypot(o,a);l>.1&&nn!=="stand"&&Kn("stand",nn==="lie"?new E($t.x+1.6,.31,$t.z-2.2):null);let c=(Mi.shift||gu)&&x.energy>1,u=(2.6+x.level*.04+(r>=1?1.2:0))*i.spd*(Nn[x.outfit].speed||1)*(Yt?dA():1)*(c?1.9:1)*(.7+.3*wp(x.age)),h=!1;if(l>.1){let _=Math.sin(Lt),p=Math.cos(Lt),m=Math.cos(Lt),M=-Math.sin(Lt),v=Math.min(1,l)/l,y=(_*a+m*o)*v*u*n,P=(p*a+M*o)*v*u*n,b=.22;!ol(ne.x+y,ne.z,b,ne.y)&&!F_(ne.x+y,ne.z)&&(ne.x+=y),!ol(ne.x,ne.z+P,b,ne.y)&&!F_(ne.x,ne.z+P)&&(ne.z+=P);let C=Math.atan2(y,P)-Ln.rotation.y;C=Math.atan2(Math.sin(C),Math.cos(C)),qn||(Ln.rotation.y+=C*Math.min(1,10*n)),c&&(x.energy=Math.max(0,x.energy-n*1.5)),h=!0}if(qn&&(Ln.rotation.y=Lt),nn==="stand"){let _=pA(ne.x,ne.z,.15,ne.y);Hi.y-=9.81*n,ne.y+=Hi.y*n,ne.y<=_&&(Hi.y<-14&&jo(Math.round((-Hi.y-14)*6),"a fall"),ne.y=_,Hi.y=0,Up=0)}if(ye){let _=s/ye.modelHeight;ye.holder.scale.setScalar(_),Math.abs(_-(ye.lastScale||0))>.02&&(ye.lastScale=_,ye.needReset=!0);let p=ye.st;p.walk=h&&nn==="stand"?1:Math.max(0,(p.walk||0)-n*5),p.run=c&&h,p.phase+=n*(c?11:7.5)*(h?1:0)/Math.max(.6,_),p.pose=nn==="sit"?xs?"meditate":"sit":nn,p.swing=vs,p.stoop=dR(x.age)*Math.PI/180,p.fist=!x.weapon||ci[x.weapon].kind==="fist",p.pose=Yt?"ride":p.pose,gl(ye.rig,p,e);let m=7.5/nx(x.age);ye.rig.b.head&&ye.rig.b.head.scale.setScalar(m),ye.holder.position.set(0,p.walk>.1?(Math.abs(Math.cos(p.phase))-.5)*(p.run?.07:.04)*p.walk:0,0),ye.holder.rotation.set(0,0,0),nn==="lie"&&(ye.holder.rotation.x=-Math.PI/2,ye.holder.position.set(0,.05,-s/2+.1),Ln.rotation.y=Math.PI),nn==="sit"&&(ye.holder.position.y=xs?-.02:-s*.26),Yt&&(ye.holder.position.y=k_()-s*.44),ye.blinkT-=n;let M=ye.vrm.expressionManager;if(M){let v=0;ye.blinkT<.15&&(v=1-Math.abs(ye.blinkT/.075-1)),ye.blinkT<0&&(ye.blinkT=2+Math.random()*3),M.setValue("blink",nn==="lie"&&wA?1:Math.max(0,v)),M.setValue("happy",gs>0?Math.min(1,gs):0),M.setValue("angry",vs>0?.4:0),M.setValue("sad",xu>0?.6:0)}ye.needReset&&(ye.vrm.scene.updateMatrixWorld(!0),ye.vrm.springBoneManager?.reset(),ye.needReset=!1),ye.vrm.expressionManager?.update(),ye.vrm.nodeConstraintManager?.update(),ye.holder.visible=!qn;for(let v of ye.extras)v.userData.halo&&(v.rotation.z+=n),v.userData.float&&(v.position.y=.02+Math.sin(e*3)*.02);ye.aura.material.opacity=(r>=3?.1+.04*Math.sin(e*3):0)+(gs>0?gs*.2:0)+(xs?.08+.05*Math.sin(e*4):0)}if(ye&&ye.lastPos&&ye.lastPos.distanceTo(ne)>.8&&ye.vrm.springBoneManager?.reset(),ye&&(ye.lastPos||(ye.lastPos=new E)).copy(ne),Ln.position.copy(ne),fu-=n,gs=Math.max(0,gs-n),vs=Math.max(0,vs-n),al-=n,xu=Math.max(0,xu-n),qs.visible=nl,nl?(qs.getWorldPosition(G_),il.position.copy(G_).add(new E(0,.25,0)),il.intensity=3+Math.sin(e*20)*.3):il.intensity=0,ms){let _=ms.userData.hinge;_.rotation.y+=((el?1.7:0)-_.rotation.y)*Math.min(1,8*n)}if(j_.forEach(_=>{_.rotation.x*=.9,_.rotation.z*=.9,_.userData.cd.t-=n}),xs&&(mp+=n,mp>1/((Nn[x.outfit].med||1)*(x.manual?1.25:1)*(Ip?Ip.mult:1))&&(mp=0,Vt(3,"meditation"))),pR.rotation.z+=n*.3,tA(n,e),hn&&hn.n.g.position.distanceTo(ne)>5&&um(),dn&&dn.at.distanceTo(ne)>6&&Ti(),OR(n,e),lA(n,e),fA(n,e),x&&uA(n),ye&&ye.cape&&(ye.cape.rotation.x=.08+ye.st.walk*(ye.st.run?.55:.28)+Math.sin(e*2)*.02),_s){_s.t-=n;let _=_s.e;_s.t<=0||_.dead>0?(_s=null,de("target").style.display="none"):(de("target").style.display="block",de("target").innerHTML=`<b>${Ot(_.name)}</b> \xB7 ${_.grade} \xB7 Lv ${_.lv}<div class="bar"><i style="width:${Math.max(0,_.hp/_.max*100).toFixed(1)}%;background:#d8473a"></i></div>`)}for(let _ of zp){if(_.mixer.update(n),_.dead>0){_.dead-=n,_.dead<=0&&(_.hp=_.max,_.g.position.copy(_.home),_.g.visible=!0);continue}let p=ne.clone().sub(_.g.position);p.y=0;let m=p.length(),M=x.hour<5||x.hour>20,v=M?16:11;_.fear=Math.max(0,(_.fear||0)-n);let P=(m<v&&nn==="stand"&&_.fear<=0?ne:_.home).clone().sub(_.g.position);if(P.y=0,P.length()>1.3){P.normalize();let A=m<v?3.6:1.6;_.g.position.addScaledVector(P,A*n),_.g.rotation.y=Math.atan2(P.x,P.z),L_(_,m<v?"run":"walk")}else L_(_,"idle"),m<v&&(_.g.rotation.y=Math.atan2(p.x,p.z));_.g.position.y=Gt(_.g.position.x,_.g.position.z)+(_.flash>0?.1:0),_.flash>0&&(_.flash-=n),_.cd-=n,m<1.6&&_.cd<=0&&_.fear<=0&&!ki()&&(_.cd=1.4,jo(6+_.lv*2,"a spirit fox"))}if(Ut!=="play")return;for(let _=_u.length-1;_>=0;_--){let p=_u[_];p.t+=n;let m=20*n;if(p.target&&p.target.dead<=0){let M=p.target.g.position.clone().setY(p.target.g.position.y+(p.target.kind==="goblin"?.9:.5));p.dir=M.clone().sub(p.m.position).normalize(),p.m.position.distanceTo(M)<m+.6&&(Mx(p.target,p.dmg),p.t=9)}p.m.position.addScaledVector(p.dir,m),p.t>1.3&&(ge.remove(p.m),_u.splice(_,1))}if(vp-=n,vp<=0){vp=.5;let _=Ur.find(p=>p.test(ne)).name;Xp(),Yp();for(let p of cl)p.g.userData.glow&&(p.g.userData.glow.emissiveIntensity=x.hour<5.5||x.hour>19?1.4:0);if(x.fate&&x.fate.secret===1)for(let p of cl)!p.rock&&!p.ring&&(p.ring=H(new Xn(.45,.02,6,24),new Ct({color:10485680,transparent:!0,opacity:.7}),0,.05,0,p.g,!1),p.ring.rotation.x=Math.PI/2);if(_!==yu&&ne.x>-350){let p=!x.regions.includes(_);p&&x.regions.push(_),(yu!==null||p)&&Gi((p?"Discovered: ":"")+_),yu=_}}let d=(nn==="lie"?.9:s*.92)+(Yt?k_()-s*.44:0);if(qn)bi.position.set(ne.x+Math.sin(Lt)*.1,ne.y+d,ne.z+Math.cos(Lt)*.1),z_.set(ne.x+Math.sin(Lt)*Math.cos(Ei),ne.y+d-Math.sin(Ei),ne.z+Math.cos(Lt)*Math.cos(Ei)),bi.lookAt(z_);else{let _=new E(ne.x,ne.y+d,ne.z),p=Np*(.6+.4*wp(x.age)),m=new E(-Math.sin(Lt)*Math.cos(Ei),Math.sin(Ei),-Math.cos(Lt)*Math.cos(Ei)),M=ne.x>$t.x-4.6&&ne.x<$t.x+4.6&&ne.z>$t.z-4.1&&ne.z<$t.z+4.1;for(let v=.3;v<p;v+=.2){let y=_.clone().addScaledVector(m,v);if(ol(y.x,y.z,.12,y.y)||bp.some(P=>y.y>P.y0&&Math.hypot(y.x-P.x,y.z-P.z)<P.r)||M&&y.y>3.2||y.x>350&&y.y>3.9||y.x<-350&&y.y>3||y.y<Gt(y.x,y.z)+.2){p=Math.max(.5,v-.25);break}}bi.position.copy(_).addScaledVector(m,p),bi.lookAt(_)}yp-=n,yp<=0&&(yp=.2,MA());let f=!ki()&&!Yt&&nm(),g=f&&f.prompt();de("prompt").style.display=g||Yt?"block":"none",g?de("prompt").textContent=g:Yt&&(de("prompt").textContent="E or R: Get off the horse"),nA(),ys&&(de("lpTime").value=x.hour,de("lpHour").textContent=hm(x.hour))}var wA=!1,Ho=new E;function bA(n,e,t){let i=(n-6)/12*Math.PI,s=Math.sin(i),r=Math.cos(i),o=Math.max(0,Math.min(1,s*3+.1)),a=Math.max(0,1-Math.abs(s)*3.5)*(n>4&&n<20?1:0),l=new Ae(kx[Vp][1]);Ho.set(r,Math.max(s,-.3),.35).normalize(),Wo.sunPosition.value.copy(Ho);let c=Ut==="play"?ne:new E;li.position.copy(c).addScaledVector(Ho,120),li.target.position.copy(c),Qa.position.copy(c).addScaledVector(Ho,-120),li.intensity=2.6*o*Rn,li.color.setRGB(1,.97,.92).lerp(Sr.set(16751194),a).multiply(l),Qa.intensity=.8*(1-o)*Rn,Qa.color.set(10466559).multiply(l),Rr.intensity=(.35+.4*o)*Rn,Rr.color.set(13624319).lerp(Sr.set(2767472),1-o).multiply(l),Rr.groundColor.set(5925434).lerp(Sr.set(1054752),1-o),Hn.toneMappingExposure=(.75+.2*o)*Rn,ll.visible=s>-.25,ge.background=s>-.25?null:Sr.set(395540).clone().multiply(l);let u=new Ae(659490).lerp(Sr.set(11059416),o).lerp(Sr.set(14721152),a*.5).multiply(l);if(ge.fog.color.copy(u),ge.fog.density=.0075+(1-o)*.006,hu.position.copy(bi.position).addScaledVector(Ho,-800),hu.visible=s<.1,fp.material.opacity=Math.max(0,1-o*1.6),fp.position.copy(bi.position),Math.abs(n-S_)>.5||Za===null){S_=n,wu.material.uniforms.sunPosition.value.copy(Ho);for(let g of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])wu.material.uniforms[g].value=Wo[g].value;Za&&Za.dispose(),Za=fR.fromScene(q_,0,.1,1e3),ge.environment=Za.texture}ge.environmentIntensity=(.15+.55*o)*Rn;let h=Ut==="play"&&ne.x>350;sl.forEach((g,_)=>{g.visible!==h&&(g.visible=h),h&&(g.intensity=(_===0?14:11)*(.9+Math.sin(e*9+_)*.06+Math.sin(e*5.3)*.05)*Rn)}),sl[0].userData.fire&&(sl[0].userData.fire.scale.y=1+Math.sin(e*12)*.15);let d=Ut==="play"&&ne.x<-350;if(rl.visible=d,d){let g=Sx(ne.x,ne.z);g&&rl.position.set(g.x,2.7,g.z),rl.intensity=9*Rn}(h||d)&&(li.intensity=0,Qa.intensity=0,Rr.intensity=(d?.7:.95)*Rn,Rr.color.set(16767152).multiply(l),Rr.groundColor.set(3811872),Hn.toneMappingExposure=1.15*Rn,ll.visible=!1,ge.background=Sr.set(0).clone(),ge.fog.color.set(788486),ge.fog.density=d?.005:.02,hu.visible=!1,fp.material.opacity=0,ge.environmentIntensity=.12*Rn);let f=1-o;In.lanterns.forEach(g=>g.emissiveIntensity=f*3),In.windows.forEach(g=>g.emissiveIntensity=f*1.6),Lu.forEach(g=>g.intensity=f*6*Rn),In.lamp&&(In.lamp.intensity=(.6+f*2.2)*Rn);for(let g of In.candles){let _=.85+Math.sin(e*13+g.base)*.08+Math.sin(e*7.3)*.07;g.l.intensity=g.base*_*(.5+f)*Rn*2,g.f&&g.f.scale.set(1,2*_,1)}}async function TA(){am();let n={},e=()=>{let s=Object.values(n),r=s.reduce((a,l)=>a+l.l,0),o=s.reduce((a,l)=>a+(l.t||0),0);de("loadMsg").textContent=o?`Loading characters\u2026 ${(r/1e6).toFixed(1)} of ${(o/1e6).toFixed(1)} MB`:"Loading characters\u2026"},t=s=>r=>{n[s]={l:r.loaded,t:r.total},e()};try{await Promise.all([Tp(0,t(0)),Tp(1,t(1))]),MR(),NR(),oA(),await ER(),await hA()}catch(s){de("loadMsg").textContent="Could not load the characters: "+s.message,console.error(s);return}let i=Bp.get();i&&i.name?await Ox(i,!0):(Ut="create",tr("create"))}Fx();TA();window.__game={get dbg(){return{atkCd:al,aim:Cr&&Cr.t,now:performance.now(),phase:Ut}},guildBoard:jp,reception:wx,HOUSES:Kp,enterRoom:Rx,leaveRoom:Ax,mount:Lx,dismount:Js,meditateBtn:Hu,npcs:Si,hunters:ku,crime:hl,hitVillager:Cx,mageShop:Ex,equipWeapon:Yo,addRel:zi,practice:Ai,get riding(){return Yt},get horse(){return Mn},give:(n,e)=>Dn(n,e,!0),openBoard:ux,openBag:Du,openCloset:Uu,tailorShop:hx,smithShop:dx,herbShop:fx,enterWarren:_x,leaveWarren:xx,closePanel:Ti,applyOutfit:qp,get panel(){return dn},goblins:yl,attack:im,setPos:(n,e,t)=>ne.set(n,e,t),get L(){return x},set speed(n){zo=n},pos:ne,setYaw:n=>{Lt=n},setPitch:n=>{Ei=n},toggleCam:Vu,die:vl,gainXp:Vt,get phase(){return Ut},setPose:Kn};})();

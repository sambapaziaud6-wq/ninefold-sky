(()=>{var xy=0,Om=1,yy=2;var s0=1,ff=2,hs=3,zi=0,tn=1,gt=2,Ys=0,yo=1,qs=2,Hm=3,km=4,vy=5,br=100,My=101,Ey=102,wy=103,by=104,Ty=200,Sy=201,Ry=202,Ay=203,$u=204,qu=205,Cy=206,Py=207,Iy=208,Ly=209,Ny=210,Dy=211,Uy=212,Oy=213,Hy=214,Zu=0,ju=1,Ku=2,wo=3,Ju=4,Qu=5,ed=6,td=7,r0=0,ky=1,By=2,$s=0,Fy=1,zy=2,Vy=3,pf=4,Gy=5,Wy=6,Xy=7,Bm="attached",Yy="detached",o0=300,bo=301,To=302,nd=303,id=304,Jc=306,Pi=1e3,ds=1001,Na=1002,wn=1003,mf=1004;var po=1005;var Fn=1006,Sa=1007;var Fi=1008;var ms=1009,a0=1010,l0=1011,Da=1012,gf=1013,Rr=1014,Ci=1015,Ka=1016,_f=1017,xf=1018,So=1020,c0=35902,h0=1021,u0=1022,ai=1023,d0=1024,f0=1025,vo=1026,Ro=1027,yf=1028,vf=1029,p0=1030,Mf=1031;var Ef=1033,mc=33776,gc=33777,_c=33778,xc=33779,sd=35840,rd=35841,od=35842,ad=35843,ld=36196,cd=37492,hd=37496,ud=37808,dd=37809,fd=37810,pd=37811,md=37812,gd=37813,_d=37814,xd=37815,yd=37816,vd=37817,Md=37818,Ed=37819,wd=37820,bd=37821,yc=36492,Td=36494,Sd=36495,m0=36283,Rd=36284,Ad=36285,Cd=36286,$y=2200,qy=2201,Zy=2202,Ao=2300,Co=2301,du=2302,mo=2400,go=2401,vc=2402,wf=2500,jy=2501,g0=0,Qc=1,Ja=2,Ky=3200,Jy=3201;var eh=0,Qy=1,Ws="",Zt="srgb",Sn="srgb-linear",th="linear",Ut="srgb";var Jr=7680;var Fm=519,ev=512,tv=513,nv=514,_0=515,iv=516,sv=517,rv=518,ov=519,Pd=35044,x0=35048;var zm="300 es",fs=2e3,Mc=2001,gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vm=1234567,Ra=Math.PI/180,Po=180/Math.PI;function li(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function sn(n,e,t){return Math.max(e,Math.min(t,n))}function bf(n,e){return(n%e+e)%e}function av(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function lv(n,e,t){return n!==e?(t-n)/(e-n):0}function Aa(n,e,t){return(1-t)*n+t*e}function cv(n,e,t,i){return Aa(n,e,1-Math.exp(-t*i))}function hv(n,e=1){return e-Math.abs(bf(n,e*2)-e)}function uv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function fv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function pv(n,e){return n+Math.random()*(e-n)}function mv(n){return n*(.5-Math.random())}function gv(n){n!==void 0&&(Vm=n);let e=Vm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _v(n){return n*Ra}function xv(n){return n*Po}function yv(n){return(n&n-1)===0&&n!==0}function vv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ev(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _t={DEG2RAD:Ra,RAD2DEG:Po,generateUUID:li,clamp:sn,euclideanModulo:bf,mapLinear:av,inverseLerp:lv,lerp:Aa,damp:cv,pingpong:hv,smoothstep:uv,smootherstep:dv,randInt:fv,randFloat:pv,randFloatSpread:mv,seededRandom:gv,degToRad:_v,radToDeg:xv,isPowerOfTwo:yv,ceilPowerOfTwo:vv,floorPowerOfTwo:Mv,setQuaternionFromProperEuler:Ev,normalize:Dt,denormalize:Ai},de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],M=s[1],v=s[4],y=s[7],P=s[2],b=s[5],R=s[8];return r[0]=o*_+a*M+l*P,r[3]=o*p+a*v+l*b,r[6]=o*m+a*y+l*R,r[1]=c*_+h*M+u*P,r[4]=c*p+h*v+u*b,r[7]=c*m+h*y+u*R,r[2]=d*_+f*M+g*P,r[5]=d*p+f*v+g*b,r[8]=d*m+f*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fu.makeScale(e,t)),this}rotate(e){return this.premultiply(fu.makeRotation(-e)),this}translate(e,t){return this.premultiply(fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fu=new nt;function y0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wv(){let n=Ua("canvas");return n.style.display="block",n}var Gm={};function ba(n){n in Gm||(Gm[n]=!0,console.warn(n))}function bv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Tv(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sv(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vt={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(n.r=ps(n.r),n.g=ps(n.g),n.b=ps(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(n.r=Mo(n.r),n.g=Mo(n.g),n.b=Mo(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ws?th:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wm=[.64,.33,.3,.6,.15,.06],Xm=[.2126,.7152,.0722],Ym=[.3127,.329],$m=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qm=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt.define({[Sn]:{primaries:Wm,whitePoint:Ym,transfer:th,toXYZ:$m,fromXYZ:qm,luminanceCoefficients:Xm,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:Wm,whitePoint:Ym,transfer:Ut,toXYZ:$m,fromXYZ:qm,luminanceCoefficients:Xm,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}});var Qr,Id=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qr===void 0&&(Qr=Ua("canvas")),Qr.width=e.width,Qr.height=e.height;let i=Qr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Qr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rv=0,Ec=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pu(s[o].image)):r.push(pu(s[o]))}else r=pu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Id.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Av=0,dn=class n extends gs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ds,s=ds,r=Fn,o=Fi,a=ai,l=ms,c=n.DEFAULT_ANISOTROPY,h=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=li(),this.name="",this.source=new Ec(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==o0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case ds:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case ds:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=o0;dn.DEFAULT_ANISOTROPY=1;var At=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(f+1)/2,P=(m+1)/2,b=(h+d)/4,R=(u+_)/4,C=(g+p)/4;return v>y&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=R/i):y>P?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=C/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=C/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ld=class extends gs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ec(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_s=class extends Ld{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wc=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nd=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ee=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let p=1-a,m=l*d+c*f+h*g+u*_,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let P=Math.sqrt(v),b=Math.atan2(P,m*M);p=Math.sin(p*b)/P,a=Math.sin(a*b)/P}let y=a*M;if(l=l*p+d*y,c=c*p+f*y,h=h*p+g*y,u=u*p+_*y,p===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mu.copy(this).projectOnVector(e),this.sub(mu)}reflect(e){return this.sub(mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new E,Zm=new Ee,_n=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),Fl.subVectors(this.max,ga),eo.subVectors(e.a,ga),to.subVectors(e.b,ga),no.subVectors(e.c,ga),ks.subVectors(to,eo),Bs.subVectors(no,to),_r.subVectors(eo,no);let t=[0,-ks.z,ks.y,0,-Bs.z,Bs.y,0,-_r.z,_r.y,ks.z,0,-ks.x,Bs.z,0,-Bs.x,_r.z,0,-_r.x,-ks.y,ks.x,0,-Bs.y,Bs.x,0,-_r.y,_r.x,0];return!gu(t,eo,to,no,Fl)||(t=[1,0,0,0,1,0,0,0,1],!gu(t,eo,to,no,Fl))?!1:(zl.crossVectors(ks,Bs),t=[zl.x,zl.y,zl.z],gu(t,eo,to,no,Fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ss=[new E,new E,new E,new E,new E,new E,new E,new E],Ti=new E,Bl=new _n,eo=new E,to=new E,no=new E,ks=new E,Bs=new E,_r=new E,ga=new E,Fl=new E,zl=new E,xr=new E;function gu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xr.fromArray(n,r);let a=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=e.dot(xr),c=t.dot(xr),h=i.dot(xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Cv=new _n,_a=new E,_u=new E,Jn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(_u)),this.expandByPoint(_a.copy(e.center).sub(_u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},rs=new E,xu=new E,Vl=new E,Fs=new E,yu=new E,Gl=new E,vu=new E,Ar=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xu.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(xu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vl),a=Fs.dot(this.direction),l=-Fs.dot(Vl),c=Fs.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xu).addScaledVector(Vl,d),f}intersectSphere(e,t){rs.subVectors(e.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,s,r){yu.subVectors(t,e),Gl.subVectors(i,e),vu.crossVectors(yu,Gl);let o=this.direction.dot(vu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fs.subVectors(this.origin,e);let l=a*this.direction.dot(Gl.crossVectors(Fs,Gl));if(l<0)return null;let c=a*this.direction.dot(yu.cross(Fs));if(c<0||l+c>o)return null;let h=-a*Fs.dot(vu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,g,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,_,p)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/io.setFromMatrixColumn(e,0).length(),r=1/io.setFromMatrixColumn(e,1).length(),o=1/io.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pv,e,Iv)}lookAt(e,t,i){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),zs.crossVectors(i,jn),zs.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),zs.crossVectors(i,jn)),zs.normalize(),Wl.crossVectors(jn,zs),s[0]=zs.x,s[4]=Wl.x,s[8]=jn.x,s[1]=zs.y,s[5]=Wl.y,s[9]=jn.y,s[2]=zs.z,s[6]=Wl.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],M=i[3],v=i[7],y=i[11],P=i[15],b=s[0],R=s[4],C=s[8],T=s[12],w=s[1],U=s[5],H=s[9],B=s[13],Y=s[2],k=s[6],N=s[10],V=s[14],F=s[3],K=s[7],te=s[11],ye=s[15];return r[0]=o*b+a*w+l*Y+c*F,r[4]=o*R+a*U+l*k+c*K,r[8]=o*C+a*H+l*N+c*te,r[12]=o*T+a*B+l*V+c*ye,r[1]=h*b+u*w+d*Y+f*F,r[5]=h*R+u*U+d*k+f*K,r[9]=h*C+u*H+d*N+f*te,r[13]=h*T+u*B+d*V+f*ye,r[2]=g*b+_*w+p*Y+m*F,r[6]=g*R+_*U+p*k+m*K,r[10]=g*C+_*H+p*N+m*te,r[14]=g*T+_*B+p*V+m*ye,r[3]=M*b+v*w+y*Y+P*F,r[7]=M*R+v*U+y*k+P*K,r[11]=M*C+v*H+y*N+P*te,r[15]=M*T+v*B+y*V+P*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],M=u*p*c-_*d*c+_*l*f-a*p*f-u*l*m+a*d*m,v=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,y=h*_*c-g*u*c+g*a*f-o*_*f-h*a*m+o*u*m,P=g*u*l-h*_*l-g*a*d+o*_*d+h*a*p-o*u*p,b=t*M+i*v+s*y+r*P;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return e[0]=M*R,e[1]=(_*d*r-u*p*r-_*s*f+i*p*f+u*s*m-i*d*m)*R,e[2]=(a*p*r-_*l*r+_*s*c-i*p*c-a*s*m+i*l*m)*R,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*R,e[4]=v*R,e[5]=(h*p*r-g*d*r+g*s*f-t*p*f-h*s*m+t*d*m)*R,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*R,e[8]=y*R,e[9]=(g*u*r-h*_*r-g*i*f+t*_*f+h*i*m-t*u*m)*R,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*m+t*a*m)*R,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*R,e[12]=P*R,e[13]=(h*_*s-g*u*s+g*i*d-t*_*d-h*i*p+t*u*p)*R,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*p-t*a*p)*R,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,M=l*c,v=l*h,y=l*u,P=i.x,b=i.y,R=i.z;return s[0]=(1-(_+m))*P,s[1]=(f+y)*P,s[2]=(g-v)*P,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+v)*R,s[9]=(p-M)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=io.set(s[0],s[1],s[2]).length(),o=io.set(s[4],s[5],s[6]).length(),a=io.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Si.copy(this);let c=1/r,h=1/o,u=1/a;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,t.setFromRotationMatrix(Si),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=fs){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===fs)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Mc)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=fs){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,g,_;if(a===fs)g=(o+r)*u,_=-2*u;else if(a===Mc)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},io=new E,Si=new ze,Pv=new E(0,0,0),Iv=new E(1,1,1),zs=new E,Wl=new E,jn=new E,jm=new ze,Km=new Ee,$t=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Km.setFromEuler(this),this.setFromQuaternion(Km,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lv=0,Jm=new E,so=new Ee,os=new ze,Xl=new E,xa=new E,Nv=new E,Dv=new Ee,Qm=new E(1,0,0),eg=new E(0,1,0),tg=new E(0,0,1),ng={type:"added"},Uv={type:"removed"},ro={type:"childadded",child:null},Mu={type:"childremoved",child:null},Lt=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new E,t=new $t,i=new Ee,s=new E(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new nt}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(Qm,e)}rotateY(e){return this.rotateOnAxis(eg,e)}rotateZ(e){return this.rotateOnAxis(tg,e)}translateOnAxis(e,t){return Jm.copy(e).applyQuaternion(this.quaternion),this.position.add(Jm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qm,e)}translateY(e){return this.translateOnAxis(eg,e)}translateZ(e){return this.translateOnAxis(tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xl.copy(e):Xl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(xa,Xl,this.up):os.lookAt(Xl,xa,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),so.setFromRotationMatrix(os),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ng),ro.child=e,this.dispatchEvent(ro),ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uv),Mu.child=e,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ng),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,Nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Dv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new E(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new E,as=new E,Eu=new E,ls=new E,oo=new E,ao=new E,ig=new E,wu=new E,bu=new E,Tu=new E,Su=new At,Ru=new At,Au=new At,Tr=class n{constructor(e=new E,t=new E,i=new E){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ri.subVectors(s,t),as.subVectors(i,t),Eu.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(as),l=Ri.dot(Eu),c=as.dot(as),h=as.dot(Eu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(o,ls.y),l.addScaledVector(a,ls.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Su.setScalar(0),Ru.setScalar(0),Au.setScalar(0),Su.fromBufferAttribute(e,t),Ru.fromBufferAttribute(e,i),Au.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Su,r.x),o.addScaledVector(Ru,r.y),o.addScaledVector(Au,r.z),o}static isFrontFacing(e,t,i,s){return Ri.subVectors(i,t),as.subVectors(e,t),Ri.cross(as).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Ri.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;oo.subVectors(s,i),ao.subVectors(r,i),wu.subVectors(e,i);let l=oo.dot(wu),c=ao.dot(wu);if(l<=0&&c<=0)return t.copy(i);bu.subVectors(e,s);let h=oo.dot(bu),u=ao.dot(bu);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(oo,o);Tu.subVectors(e,r);let f=oo.dot(Tu),g=ao.dot(Tu);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ao,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return ig.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(ig,a);let m=1/(p+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(oo,o).addScaledVector(ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function Cu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=bf(e,1),t=sn(t,0,1),i=sn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Cu(o,r,e+1/3),this.g=Cu(o,r,e),this.b=Cu(o,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=v0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return vt.fromWorkingColorSpace(En.copy(this),e),Math.round(sn(En.r*255,0,255))*65536+Math.round(sn(En.g*255,0,255))*256+Math.round(sn(En.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Zt){vt.fromWorkingColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vs),this.setHSL(Vs.h+e,Vs.s+t,Vs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vs),e.getHSL(Yl);let i=Aa(Vs.h,Yl.h,t),s=Aa(Vs.s,Yl.s,t),r=Aa(Vs.l,Yl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Re;Re.NAMES=v0;var Ov=0,Nn=class extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=li(),this.name="",this.blending=yo,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=qu,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yo&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$u&&(i.blendSrc=this.blendSrc),this.blendDst!==qu&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Et=class extends Nn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=r0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new E,$l=new de,Je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pd,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$l.fromBufferAttribute(this,t),$l.applyMatrix3(e),this.setXY(t,$l.x,$l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pd&&(e.usage=this.usage),e}};var bc=class extends Je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tc=class extends Je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends Je{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hv=0,oi=new ze,Pu=new Lt,lo=new E,Kn=new _n,ya=new _n,un=new E,st=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y0(e)?Tc:bc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Pu.lookAt(e),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Kn.min,ya.min),Kn.expandByPoint(un),un.addVectors(Kn.max,ya.max),Kn.expandByPoint(un)):(Kn.expandByPoint(ya.min),Kn.expandByPoint(ya.max))}Kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(lo.fromBufferAttribute(e,c),un.add(lo)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new E,l[C]=new E;let c=new E,h=new E,u=new E,d=new de,f=new de,g=new de,_=new E,p=new E;function m(C,T,w){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(U),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(U),a[C].add(_),a[T].add(_),a[w].add(_),l[C].add(p),l[T].add(p),l[w].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,T=M.length;C<T;++C){let w=M[C],U=w.start,H=w.count;for(let B=U,Y=U+H;B<Y;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new E,y=new E,P=new E,b=new E;function R(C){P.fromBufferAttribute(s,C),b.copy(P);let T=a[C];v.copy(T),v.sub(P.multiplyScalar(P.dot(T))).normalize(),y.crossVectors(b,T);let U=y.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,U)}for(let C=0,T=M.length;C<T;++C){let w=M[C],U=w.start,H=w.count;for(let B=U,Y=U+H;B<Y;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new E,r=new E,o=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sg=new ze,yr=new Ar,ql=new Jn,rg=new E,Zl=new E,jl=new E,Kl=new E,Iu=new E,Jl=new E,og=new E,Ql=new E,Xe=class extends Lt{constructor(e=new st,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Jl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Iu.fromBufferAttribute(u,e),o?Jl.addScaledVector(Iu,h):Jl.addScaledVector(Iu.sub(t),h))}t.add(Jl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(ql.containsPoint(yr.origin)===!1&&(yr.intersectSphere(ql,rg)===null||yr.origin.distanceToSquared(rg)>(e.far-e.near)**2))&&(sg.copy(r).invert(),yr.copy(e.ray).applyMatrix4(sg),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,P=v;y<P;y+=3){let b=a.getX(y),R=a.getX(y+1),C=a.getX(y+2);s=ec(this,m,e,i,c,h,u,b,R,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let M=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);s=ec(this,o,e,i,c,h,u,M,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,P=v;y<P;y+=3){let b=y,R=y+1,C=y+2;s=ec(this,m,e,i,c,h,u,b,R,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let M=p,v=p+1,y=p+2;s=ec(this,o,e,i,c,h,u,M,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function kv(n,e,t,i,s,r,o,a){let l;if(e.side===tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===zi,a),l===null)return null;Ql.copy(a),Ql.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ql);return c<t.near||c>t.far?null:{distance:c,point:Ql.clone(),object:n}}function ec(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Zl),n.getVertexPosition(l,jl),n.getVertexPosition(c,Kl);let h=kv(n,e,t,i,Zl,jl,Kl,og);if(h){let u=new E;Tr.getBarycoord(og,Zl,jl,Kl,u),s&&(h.uv=Tr.getInterpolatedAttribute(s,a,l,c,u,new de)),r&&(h.uv1=Tr.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=Tr.getInterpolatedAttribute(o,a,l,c,u,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new E,materialIndex:0};Tr.getNormal(Zl,jl,Kl,d.normal),h.face=d,h.barycoord=u}return h}var Ii=class n extends st{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function g(_,p,m,M,v,y,P,b,R,C,T){let w=y/R,U=P/C,H=y/2,B=P/2,Y=b/2,k=R+1,N=C+1,V=0,F=0,K=new E;for(let te=0;te<N;te++){let ye=te*U-B;for(let be=0;be<k;be++){let Ve=be*w-H;K[_]=Ve*M,K[p]=ye*v,K[m]=Y,c.push(K.x,K.y,K.z),K[_]=0,K[p]=0,K[m]=b>0?1:-1,h.push(K.x,K.y,K.z),u.push(be/R),u.push(1-te/C),V+=1}}for(let te=0;te<C;te++)for(let ye=0;ye<R;ye++){let be=d+ye+k*te,Ve=d+ye+k*(te+1),q=d+(ye+1)+k*(te+1),oe=d+(ye+1)+k*te;l.push(be,Ve,oe),l.push(Ve,q,oe),F+=6}a.addGroup(f,F,T),f+=F,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Io(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=Io(n[t]);for(let s in i)e[s]=i[s]}return e}function Bv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function M0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Qa={clone:Io,merge:Ln},Fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Nn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fv,this.fragmentShader=zv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Io(e.uniforms),this.uniformsGroups=Bv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Sc=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=fs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gs=new E,ag=new de,lg=new de,en=class extends Sc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,ag,lg),t.subVectors(lg,ag)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},co=-90,ho=1,Dd=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(co,ho,e,t);s.layers=this.layers,this.add(s);let r=new en(co,ho,e,t);r.layers=this.layers,this.add(r);let o=new en(co,ho,e,t);o.layers=this.layers,this.add(o);let a=new en(co,ho,e,t);a.layers=this.layers,this.add(a);let l=new en(co,ho,e,t);l.layers=this.layers,this.add(l);let c=new en(co,ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Rc=class extends dn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:bo,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ud=class extends _s{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Rc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Ys});r.uniforms.tEquirect.value=t;let o=new Xe(s,r),a=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Fn),new Dd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Lu=new E,Vv=new E,Gv=new nt,us=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Lu.subVectors(i,t).cross(Vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Lu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gv.getNormalMatrix(e),s=this.coplanarPoint(Lu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new Jn,tc=new E,Ha=class{constructor(e=new us,t=new us,i=new us,s=new us,r=new us,o=new us){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fs){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],M=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,p-f,y-m).normalize(),i[1].setComponents(l+r,d+c,p+f,y+m).normalize(),i[2].setComponents(l+o,d+h,p+g,y+M).normalize(),i[3].setComponents(l-o,d-h,p-g,y-M).normalize(),i[4].setComponents(l-a,d-u,p-_,y-v).normalize(),t===fs)i[5].setComponents(l+a,d+u,p+_,y+v).normalize();else if(t===Mc)i[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){return vr.center.set(0,0,0),vr.radius=.7071067811865476,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(tc.x=s.normal.x>0?e.max.x:e.min.x,tc.y=s.normal.y>0?e.max.y:e.min.y,tc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function E0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Wv(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bt=class n extends st{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let M=m*d-o;for(let v=0;v<c;v++){let y=v*u-r;g.push(y,-M,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let v=M+c*m,y=M+c*(m+1),P=M+1+c*(m+1),b=M+1+c*m;f.push(v,y,b),f.push(y,P,b)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yv=`#ifdef USE_ALPHAHASH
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
#endif`,$v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kv=`#ifdef USE_AOMAP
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
#endif`,Jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qv=`#ifdef USE_BATCHING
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
#endif`,eM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sM=`#ifdef USE_IRIDESCENCE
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
#endif`,rM=`#ifdef USE_BUMPMAP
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
#endif`,oM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,aM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pM=`#define PI 3.141592653589793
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
} // validated`,mM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gM=`vec3 transformedNormal = objectNormal;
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
#endif`,_M=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MM="gl_FragColor = linearToOutputTexel( gl_FragColor );",EM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wM=`#ifdef USE_ENVMAP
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
#endif`,bM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,TM=`#ifdef USE_ENVMAP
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
#endif`,SM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LM=`#ifdef USE_GRADIENTMAP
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
}`,NM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,DM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OM=`uniform bool receiveShadow;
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
#endif`,HM=`#ifdef USE_ENVMAP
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
#endif`,kM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VM=`PhysicalMaterial material;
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
#endif`,GM=`struct PhysicalMaterial {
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
}`,WM=`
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
#endif`,XM=`#if defined( RE_IndirectDiffuse )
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
#endif`,YM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$M=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eE=`#if defined( USE_POINTS_UV )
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
#endif`,tE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oE=`#ifdef USE_MORPHTARGETS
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
#endif`,aE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fE=`#ifdef USE_NORMALMAP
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
#endif`,pE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_E=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ME=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,SE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CE=`float getShadowMask() {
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
}`,PE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IE=`#ifdef USE_SKINNING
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
#endif`,LE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NE=`#ifdef USE_SKINNING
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
#endif`,DE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kE=`#ifdef USE_TRANSMISSION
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
#endif`,BE=`#ifdef USE_TRANSMISSION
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
#endif`,FE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XE=`uniform sampler2D t2D;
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
}`,YE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$E=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jE=`#include <common>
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
}`,KE=`#if DEPTH_PACKING == 3200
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
}`,JE=`#define DISTANCE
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
}`,QE=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,f1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,_1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,y1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,M1=`uniform vec3 color;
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
}`,E1=`uniform float rotation;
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
}`,w1=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Xv,alphahash_pars_fragment:Yv,alphamap_fragment:$v,alphamap_pars_fragment:qv,alphatest_fragment:Zv,alphatest_pars_fragment:jv,aomap_fragment:Kv,aomap_pars_fragment:Jv,batching_pars_vertex:Qv,batching_vertex:eM,begin_vertex:tM,beginnormal_vertex:nM,bsdfs:iM,iridescence_fragment:sM,bumpmap_pars_fragment:rM,clipping_planes_fragment:oM,clipping_planes_pars_fragment:aM,clipping_planes_pars_vertex:lM,clipping_planes_vertex:cM,color_fragment:hM,color_pars_fragment:uM,color_pars_vertex:dM,color_vertex:fM,common:pM,cube_uv_reflection_fragment:mM,defaultnormal_vertex:gM,displacementmap_pars_vertex:_M,displacementmap_vertex:xM,emissivemap_fragment:yM,emissivemap_pars_fragment:vM,colorspace_fragment:MM,colorspace_pars_fragment:EM,envmap_fragment:wM,envmap_common_pars_fragment:bM,envmap_pars_fragment:TM,envmap_pars_vertex:SM,envmap_physical_pars_fragment:HM,envmap_vertex:RM,fog_vertex:AM,fog_pars_vertex:CM,fog_fragment:PM,fog_pars_fragment:IM,gradientmap_pars_fragment:LM,lightmap_pars_fragment:NM,lights_lambert_fragment:DM,lights_lambert_pars_fragment:UM,lights_pars_begin:OM,lights_toon_fragment:kM,lights_toon_pars_fragment:BM,lights_phong_fragment:FM,lights_phong_pars_fragment:zM,lights_physical_fragment:VM,lights_physical_pars_fragment:GM,lights_fragment_begin:WM,lights_fragment_maps:XM,lights_fragment_end:YM,logdepthbuf_fragment:$M,logdepthbuf_pars_fragment:qM,logdepthbuf_pars_vertex:ZM,logdepthbuf_vertex:jM,map_fragment:KM,map_pars_fragment:JM,map_particle_fragment:QM,map_particle_pars_fragment:eE,metalnessmap_fragment:tE,metalnessmap_pars_fragment:nE,morphinstance_vertex:iE,morphcolor_vertex:sE,morphnormal_vertex:rE,morphtarget_pars_vertex:oE,morphtarget_vertex:aE,normal_fragment_begin:lE,normal_fragment_maps:cE,normal_pars_fragment:hE,normal_pars_vertex:uE,normal_vertex:dE,normalmap_pars_fragment:fE,clearcoat_normal_fragment_begin:pE,clearcoat_normal_fragment_maps:mE,clearcoat_pars_fragment:gE,iridescence_pars_fragment:_E,opaque_fragment:xE,packing:yE,premultiplied_alpha_fragment:vE,project_vertex:ME,dithering_fragment:EE,dithering_pars_fragment:wE,roughnessmap_fragment:bE,roughnessmap_pars_fragment:TE,shadowmap_pars_fragment:SE,shadowmap_pars_vertex:RE,shadowmap_vertex:AE,shadowmask_pars_fragment:CE,skinbase_vertex:PE,skinning_pars_vertex:IE,skinning_vertex:LE,skinnormal_vertex:NE,specularmap_fragment:DE,specularmap_pars_fragment:UE,tonemapping_fragment:OE,tonemapping_pars_fragment:HE,transmission_fragment:kE,transmission_pars_fragment:BE,uv_pars_fragment:FE,uv_pars_vertex:zE,uv_vertex:VE,worldpos_vertex:GE,background_vert:WE,background_frag:XE,backgroundCube_vert:YE,backgroundCube_frag:$E,cube_vert:qE,cube_frag:ZE,depth_vert:jE,depth_frag:KE,distanceRGBA_vert:JE,distanceRGBA_frag:QE,equirect_vert:e1,equirect_frag:t1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:d1,meshphong_frag:f1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:_1,points_vert:x1,points_frag:y1,shadow_vert:v1,shadow_frag:M1,sprite_vert:E1,sprite_frag:w1},we={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Bi={basic:{uniforms:Ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Ln([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Ln([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Re(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Ln([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Ln([we.points,we.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Ln([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Ln([we.common,we.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Ln([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Ln([we.sprite,we.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Ln([we.common,we.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Ln([we.lights,we.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Bi.physical={uniforms:Ln([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var nc={r:0,b:0,g:0},Mr=new $t,b1=new ze;function T1(n,e,t,i,s,r,o){let a=new Re(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1,y=g(M);y===null?m(a,l):y&&y.isColor&&(m(y,1),v=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Jc)?(h===void 0&&(h=new Xe(new Ii(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Io(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mr.copy(v.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(Mr)),h.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ut,(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Xe(new Bt(2,2),new zn({name:"BackgroundMaterial",uniforms:Io(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,v){M.getRGB(nc,M0(n)),i.buffers.color.setClear(nc.r,nc.g,nc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:_,addToRenderList:p}}function S1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(w,U,H,B,Y){let k=!1,N=u(B,H,U);r!==N&&(r=N,c(r.object)),k=f(w,B,H,Y),k&&g(w,B,H,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(w,U,H,B),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,U,H){let B=H.wireframe===!0,Y=i[w.id];Y===void 0&&(Y={},i[w.id]=Y);let k=Y[U.id];k===void 0&&(k={},Y[U.id]=k);let N=k[B];return N===void 0&&(N=d(l()),k[B]=N),N}function d(w){let U=[],H=[],B=[];for(let Y=0;Y<t;Y++)U[Y]=0,H[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:B,object:w,attributes:{},index:null}}function f(w,U,H,B){let Y=r.attributes,k=U.attributes,N=0,V=H.getAttributes();for(let F in V)if(V[F].location>=0){let te=Y[F],ye=k[F];if(ye===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(ye=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(ye=w.instanceColor)),te===void 0||te.attribute!==ye||ye&&te.data!==ye.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function g(w,U,H,B){let Y={},k=U.attributes,N=0,V=H.getAttributes();for(let F in V)if(V[F].location>=0){let te=k[F];te===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));let ye={};ye.attribute=te,te&&te.data&&(ye.data=te.data),Y[F]=ye,N++}r.attributes=Y,r.attributesNum=N,r.index=B}function _(){let w=r.newAttributes;for(let U=0,H=w.length;U<H;U++)w[U]=0}function p(w){m(w,0)}function m(w,U){let H=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;H[w]=1,B[w]===0&&(n.enableVertexAttribArray(w),B[w]=1),Y[w]!==U&&(n.vertexAttribDivisor(w,U),Y[w]=U)}function M(){let w=r.newAttributes,U=r.enabledAttributes;for(let H=0,B=U.length;H<B;H++)U[H]!==w[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function v(w,U,H,B,Y,k,N){N===!0?n.vertexAttribIPointer(w,U,H,Y,k):n.vertexAttribPointer(w,U,H,B,Y,k)}function y(w,U,H,B){_();let Y=B.attributes,k=H.getAttributes(),N=U.defaultAttributeValues;for(let V in k){let F=k[V];if(F.location>=0){let K=Y[V];if(K===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){let te=K.normalized,ye=K.itemSize,be=e.get(K);if(be===void 0)continue;let Ve=be.buffer,q=be.type,oe=be.bytesPerElement,Te=q===n.INT||q===n.UNSIGNED_INT||K.gpuType===gf;if(K.isInterleavedBufferAttribute){let fe=K.data,Ie=fe.stride,et=K.offset;if(fe.isInstancedInterleavedBuffer){for(let He=0;He<F.locationSize;He++)m(F.location+He,fe.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let He=0;He<F.locationSize;He++)p(F.location+He);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let He=0;He<F.locationSize;He++)v(F.location+He,ye/F.locationSize,q,te,Ie*oe,(et+ye/F.locationSize*He)*oe,Te)}else{if(K.isInstancedBufferAttribute){for(let fe=0;fe<F.locationSize;fe++)m(F.location+fe,K.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let fe=0;fe<F.locationSize;fe++)p(F.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let fe=0;fe<F.locationSize;fe++)v(F.location+fe,ye/F.locationSize,q,te,ye*oe,ye/F.locationSize*fe*oe,Te)}}else if(N!==void 0){let te=N[V];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(F.location,te);break;case 3:n.vertexAttrib3fv(F.location,te);break;case 4:n.vertexAttrib4fv(F.location,te);break;default:n.vertexAttrib1fv(F.location,te)}}}}M()}function P(){C();for(let w in i){let U=i[w];for(let H in U){let B=U[H];for(let Y in B)h(B[Y].object),delete B[Y];delete U[H]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;let U=i[w.id];for(let H in U){let B=U[H];for(let Y in B)h(B[Y].object),delete B[Y];delete U[H]}delete i[w.id]}function R(w){for(let U in i){let H=i[U];if(H[w.id]===void 0)continue;let B=H[w.id];for(let Y in B)h(B[Y].object),delete B[Y];delete H[w.id]}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function R1(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function A1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ai&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Ka&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ms&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ci&&!C)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:P,maxSamples:b}}function C1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new us,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:i,v=M*4,y=m.clippingState||null;l.value=y,y=h(g,d,v,f);for(let P=0;P!==v;++P)y[P]=t[P];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,y=f;v!==_;++v,y+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function P1(n){let e=new WeakMap;function t(o,a){return a===nd?o.mapping=bo:a===id&&(o.mapping=To),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===nd||a===id)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ud(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Lo=class extends Sc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_o=4,cg=[.125,.215,.35,.446,.526,.582],Sr=20,Nu=new Lo,hg=new Re,Du=null,Uu=0,Ou=0,Hu=!1,wr=(1+Math.sqrt(5))/2,uo=1/wr,ug=[new E(-wr,uo,0),new E(wr,uo,0),new E(-uo,0,wr),new E(uo,0,wr),new E(0,wr,-uo),new E(0,wr,uo),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],No=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Du=this._renderer.getRenderTarget(),Uu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Du,Uu,Ou),this._renderer.xr.enabled=Hu,e.scissorTest=!1,ic(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bo||e.mapping===To?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Du=this._renderer.getRenderTarget(),Uu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ka,format:ai,colorSpace:Sn,depthBuffer:!1},s=dg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I1(r)),this._blurMaterial=L1(r,e,t)}return s}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,Nu)}_sceneToCubeUV(e,t,i,s){let a=new en(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hg),h.toneMapping=$s,h.autoClear=!1;let f=new Et({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new Xe(new Ii,f),_=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,_=!0):(f.color.copy(hg),_=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;ic(s,M*v,m>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===bo||e.mapping===To;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ic(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Nu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ug[(s-r-1)%ug.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Sr-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Sr;p>Sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Sr}`);let m=[],M=0;for(let R=0;R<Sr;++R){let C=R/_,T=Math.exp(-C*C/2);m.push(T),R===0?M+=T:R<p&&(M+=2*T)}for(let R=0;R<m.length;R++)m[R]=m[R]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let y=this._sizeLods[s],P=3*y*(s>v-_o?s-v+_o:0),b=4*(this._cubeSize-y);ic(t,P,b,3*y,2*y),l.setRenderTarget(t),l.render(u,Nu)}};function I1(n){let e=[],t=[],i=[],s=n,r=n-_o+1+cg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-_o?l=cg[o-n+_o-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,M=new Float32Array(_*g*f),v=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let b=0;b<f;b++){let R=b%3*2/3-1,C=b>2?0:-1,T=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];M.set(T,_*g*b),v.set(d,p*g*b);let w=[b,b,b,b,b,b];y.set(w,m*g*b)}let P=new st;P.setAttribute("position",new Je(M,_)),P.setAttribute("uv",new Je(v,p)),P.setAttribute("faceIndex",new Je(y,m)),e.push(P),s>_o&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function dg(n,e,t){let i=new _s(n,e,t);return i.texture.mapping=Jc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ic(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function L1(n,e,t){let i=new Float32Array(Sr),s=new E(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:Ys,depthTest:!1,depthWrite:!1})}function fg(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:Ys,depthTest:!1,depthWrite:!1})}function pg(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ys,depthTest:!1,depthWrite:!1})}function Tf(){return`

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
	`}function N1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===nd||l===id,h=l===bo||l===To;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new No(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new No(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function D1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ba("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function U1(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let v=0,y=M.length;v<y;v+=3){let P=M[v+0],b=M[v+1],R=M[v+2];d.push(P,b,b,R,R,P)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let P=v+0,b=v+1,R=v+2;d.push(P,b,b,R,R,P)}}else return;let p=new(y0(d)?Tc:bc)(d,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function O1(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function u(d,f,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M]*_[M];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function H1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function k1(n,e,t){let i=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let T=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*P*4*u),R=new wc(b,y,P,u);R.type=Ci,R.needsUpdate=!0;let C=v*4;for(let w=0;w<u;w++){let U=p[w],H=m[w],B=M[w],Y=y*P*4*w;for(let k=0;k<U.count;k++){let N=k*C;f===!0&&(s.fromBufferAttribute(U,k),b[Y+N+0]=s.x,b[Y+N+1]=s.y,b[Y+N+2]=s.z,b[Y+N+3]=0),g===!0&&(s.fromBufferAttribute(H,k),b[Y+N+4]=s.x,b[Y+N+5]=s.y,b[Y+N+6]=s.z,b[Y+N+7]=0),_===!0&&(s.fromBufferAttribute(B,k),b[Y+N+8]=s.x,b[Y+N+9]=s.y,b[Y+N+10]=s.z,b[Y+N+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new de(y,P)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function B1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ac=class extends dn{constructor(e,t,i,s,r,o,a,l,c,h=vo){if(h!==vo&&h!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vo&&(i=Rr),i===void 0&&h===Ro&&(i=So),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},w0=new dn,mg=new Ac(1,1),b0=new wc,T0=new Nd,S0=new Rc,gg=[],_g=[],xg=new Float32Array(16),yg=new Float32Array(9),vg=new Float32Array(4);function Bo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=gg[s];if(r===void 0&&(r=new Float32Array(s),gg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nh(n,e){let t=_g[e];t===void 0&&(t=new Int32Array(e),_g[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function F1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function G1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function W1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;vg.set(i),n.uniformMatrix2fv(this.addr,!1,vg),on(t,i)}}function X1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;yg.set(i),n.uniformMatrix3fv(this.addr,!1,yg),on(t,i)}}function Y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;xg.set(i),n.uniformMatrix4fv(this.addr,!1,xg),on(t,i)}}function $1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function K1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function ew(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function tw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mg.compareFunction=_0,r=mg):r=w0,t.setTexture2D(e||r,s)}function nw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||T0,s)}function iw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||S0,s)}function sw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||b0,s)}function rw(n){switch(n){case 5126:return F1;case 35664:return z1;case 35665:return V1;case 35666:return G1;case 35674:return W1;case 35675:return X1;case 35676:return Y1;case 5124:case 35670:return $1;case 35667:case 35671:return q1;case 35668:case 35672:return Z1;case 35669:case 35673:return j1;case 5125:return K1;case 36294:return J1;case 36295:return Q1;case 36296:return ew;case 35678:case 36198:case 36298:case 36306:case 35682:return tw;case 35679:case 36299:case 36307:return nw;case 35680:case 36300:case 36308:case 36293:return iw;case 36289:case 36303:case 36311:case 36292:return sw}}function ow(n,e){n.uniform1fv(this.addr,e)}function aw(n,e){let t=Bo(e,this.size,2);n.uniform2fv(this.addr,t)}function lw(n,e){let t=Bo(e,this.size,3);n.uniform3fv(this.addr,t)}function cw(n,e){let t=Bo(e,this.size,4);n.uniform4fv(this.addr,t)}function hw(n,e){let t=Bo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function uw(n,e){let t=Bo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dw(n,e){let t=Bo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fw(n,e){n.uniform1iv(this.addr,e)}function pw(n,e){n.uniform2iv(this.addr,e)}function mw(n,e){n.uniform3iv(this.addr,e)}function gw(n,e){n.uniform4iv(this.addr,e)}function _w(n,e){n.uniform1uiv(this.addr,e)}function xw(n,e){n.uniform2uiv(this.addr,e)}function yw(n,e){n.uniform3uiv(this.addr,e)}function vw(n,e){n.uniform4uiv(this.addr,e)}function Mw(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||w0,r[o])}function Ew(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||T0,r[o])}function ww(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||S0,r[o])}function bw(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||b0,r[o])}function Tw(n){switch(n){case 5126:return ow;case 35664:return aw;case 35665:return lw;case 35666:return cw;case 35674:return hw;case 35675:return uw;case 35676:return dw;case 5124:case 35670:return fw;case 35667:case 35671:return pw;case 35668:case 35672:return mw;case 35669:case 35673:return gw;case 5125:return _w;case 36294:return xw;case 36295:return yw;case 36296:return vw;case 35678:case 36198:case 36298:case 36306:case 35682:return Mw;case 35679:case 36299:case 36307:return Ew;case 35680:case 36300:case 36308:case 36293:return ww;case 36289:case 36303:case 36311:case 36292:return bw}}var Od=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rw(t.type)}},Hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tw(t.type)}},kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ku=/(\w+)(\])?(\[|\.)?/g;function Mg(n,e){n.seq.push(e),n.map[e.id]=e}function Sw(n,e,t){let i=n.name,s=i.length;for(ku.lastIndex=0;;){let r=ku.exec(i),o=ku.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mg(t,c===void 0?new Od(a,n,e):new Hd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new kd(a),Mg(t,u)),t=u}}}var Eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Sw(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Eg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Rw=37297,Aw=0;function Cw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wg=new nt;function Pw(n){vt._getMatrix(wg,vt.workingColorSpace,n);let e=`mat3( ${wg.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case th:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Cw(n.getShaderSource(e),o)}else return s}function Iw(n,e){let t=Pw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lw(n,e){let t;switch(e){case Fy:t="Linear";break;case zy:t="Reinhard";break;case Vy:t="Cineon";break;case pf:t="ACESFilmic";break;case Wy:t="AgX";break;case Xy:t="Neutral";break;case Gy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sc=new E;function Nw(){vt.getLuminanceCoefficients(sc);let n=sc.x.toFixed(4),e=sc.y.toFixed(4),t=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function Uw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ow(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ta(n){return n!==""}function Tg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(n){return n.replace(Hw,Bw)}var kw=new Map;function Bw(n,e){let t=mt[e];if(t===void 0){let i=kw.get(e);if(i!==void 0)t=mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bd(t)}var Fw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rg(n){return n.replace(Fw,zw)}function zw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ag(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Vw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===s0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ff?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hs&&(e="SHADOWMAP_TYPE_VSM"),e}function Gw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case bo:case To:e="ENVMAP_TYPE_CUBE";break;case Jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ww(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===To&&(e="ENVMAP_MODE_REFRACTION"),e}function Xw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case r0:e="ENVMAP_BLENDING_MULTIPLY";break;case ky:e="ENVMAP_BLENDING_MIX";break;case By:e="ENVMAP_BLENDING_ADD";break}return e}function Yw(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $w(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Vw(t),c=Gw(t),h=Ww(t),u=Xw(t),d=Yw(t),f=Dw(t),g=Uw(r),_=s.createProgram(),p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`)):(p=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),m=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$s?"#define TONE_MAPPING":"",t.toneMapping!==$s?mt.tonemapping_pars_fragment:"",t.toneMapping!==$s?Lw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Iw("linearToOutputTexel",t.outputColorSpace),Nw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Bd(o),o=Tg(o,t),o=Sg(o,t),a=Bd(a),a=Tg(a,t),a=Sg(a,t),o=Rg(o),a=Rg(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===zm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=M+p+o,y=M+m+a,P=Eg(s,s.VERTEX_SHADER,v),b=Eg(s,s.FRAGMENT_SHADER,y);s.attachShader(_,P),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(U){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(P).trim(),Y=s.getShaderInfoLog(b).trim(),k=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,P,b);else{let V=bg(s,P,"vertex"),F=bg(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+V+`
`+F)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||Y==="")&&(N=!1);N&&(U.diagnostics={runnable:k,programLog:H,vertexShader:{log:B,prefix:p},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(P),s.deleteShader(b),C=new Eo(s,_),T=Ow(s,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Rw)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Aw++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=b,this}var qw=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zd(e),t.set(e,i)),i}},zd=class{constructor(e){this.id=qw++,this.code=e,this.usedTimes=0}};function Zw(n,e,t,i,s,r,o){let a=new Oa,l=new Fd,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,w,U,H,B){let Y=H.fog,k=B.geometry,N=T.isMeshStandardMaterial?H.environment:null,V=(T.isMeshStandardMaterial?t:e).get(T.envMap||N),F=V&&V.mapping===Jc?V.image.height:null,K=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ye=te!==void 0?te.length:0,be=0;k.morphAttributes.position!==void 0&&(be=1),k.morphAttributes.normal!==void 0&&(be=2),k.morphAttributes.color!==void 0&&(be=3);let Ve,q,oe,Te;if(K){let Rt=Bi[K];Ve=Rt.vertexShader,q=Rt.fragmentShader}else Ve=T.vertexShader,q=T.fragmentShader,l.update(T),oe=l.getVertexShaderID(T),Te=l.getFragmentShaderID(T);let fe=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),et=B.isInstancedMesh===!0,He=B.isBatchedMesh===!0,dt=!!T.map,re=!!T.matcap,ge=!!V,O=!!T.aoMap,ke=!!T.lightMap,he=!!T.bumpMap,De=!!T.normalMap,Me=!!T.displacementMap,tt=!!T.emissiveMap,Ne=!!T.metalnessMap,L=!!T.roughnessMap,S=T.anisotropy>0,$=T.clearcoat>0,ne=T.dispersion>0,ce=T.iridescence>0,se=T.sheen>0,We=T.transmission>0,Ae=S&&!!T.anisotropyMap,Oe=$&&!!T.clearcoatMap,lt=$&&!!T.clearcoatNormalMap,_e=$&&!!T.clearcoatRoughnessMap,Be=ce&&!!T.iridescenceMap,it=ce&&!!T.iridescenceThicknessMap,at=se&&!!T.sheenColorMap,Fe=se&&!!T.sheenRoughnessMap,yt=!!T.specularMap,ft=!!T.specularColorMap,Nt=!!T.specularIntensityMap,G=We&&!!T.transmissionMap,Ce=We&&!!T.thicknessMap,ee=!!T.gradientMap,ae=!!T.alphaMap,Pe=T.alphaTest>0,Se=!!T.alphaHash,ct=!!T.extensions,Xt=$s;T.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let Jt={shaderID:K,shaderType:T.type,shaderName:T.name,vertexShader:Ve,fragmentShader:q,defines:T.defines,customVertexShaderID:oe,customFragmentShaderID:Te,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:He,batchingColor:He&&B._colorsTexture!==null,instancing:et,instancingColor:et&&B.instanceColor!==null,instancingMorph:et&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Sn,alphaToCoverage:!!T.alphaToCoverage,map:dt,matcap:re,envMap:ge,envMapMode:ge&&V.mapping,envMapCubeUVHeight:F,aoMap:O,lightMap:ke,bumpMap:he,normalMap:De,displacementMap:d&&Me,emissiveMap:tt,normalMapObjectSpace:De&&T.normalMapType===Qy,normalMapTangentSpace:De&&T.normalMapType===eh,metalnessMap:Ne,roughnessMap:L,anisotropy:S,anisotropyMap:Ae,clearcoat:$,clearcoatMap:Oe,clearcoatNormalMap:lt,clearcoatRoughnessMap:_e,dispersion:ne,iridescence:ce,iridescenceMap:Be,iridescenceThicknessMap:it,sheen:se,sheenColorMap:at,sheenRoughnessMap:Fe,specularMap:yt,specularColorMap:ft,specularIntensityMap:Nt,transmission:We,transmissionMap:G,thicknessMap:Ce,gradientMap:ee,opaque:T.transparent===!1&&T.blending===yo&&T.alphaToCoverage===!1,alphaMap:ae,alphaTest:Pe,alphaHash:Se,combine:T.combine,mapUv:dt&&_(T.map.channel),aoMapUv:O&&_(T.aoMap.channel),lightMapUv:ke&&_(T.lightMap.channel),bumpMapUv:he&&_(T.bumpMap.channel),normalMapUv:De&&_(T.normalMap.channel),displacementMapUv:Me&&_(T.displacementMap.channel),emissiveMapUv:tt&&_(T.emissiveMap.channel),metalnessMapUv:Ne&&_(T.metalnessMap.channel),roughnessMapUv:L&&_(T.roughnessMap.channel),anisotropyMapUv:Ae&&_(T.anisotropyMap.channel),clearcoatMapUv:Oe&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:at&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(T.sheenRoughnessMap.channel),specularMapUv:yt&&_(T.specularMap.channel),specularColorMapUv:ft&&_(T.specularColorMap.channel),specularIntensityMapUv:Nt&&_(T.specularIntensityMap.channel),transmissionMapUv:G&&_(T.transmissionMap.channel),thicknessMapUv:Ce&&_(T.thicknessMap.channel),alphaMapUv:ae&&_(T.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(De||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(dt||ae),fog:!!Y,useFog:T.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ie,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:be,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:dt&&T.map.isVideoTexture===!0&&vt.getTransfer(T.map.colorSpace)===Ut,decodeVideoTextureEmissive:tt&&T.emissiveMap.isVideoTexture===!0&&vt.getTransfer(T.emissiveMap.colorSpace)===Ut,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===gt,flipSided:T.side===tn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ct&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&T.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function m(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let U in T.defines)w.push(U),w.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(M(w,T),v(w,T),w.push(n.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function M(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function v(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let w=g[T.type],U;if(w){let H=Bi[w];U=Qa.clone(H.uniforms)}else U=T.uniforms;return U}function P(T,w){let U;for(let H=0,B=h.length;H<B;H++){let Y=h[H];if(Y.cacheKey===w){U=Y,++U.usedTimes;break}}return U===void 0&&(U=new $w(n,w,T,r),h.push(U)),U}function b(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function R(T){l.remove(T)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:P,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:C}}function jw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Kw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Cg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function a(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Kw),i.length>1&&i.sort(d||Cg),s.length>1&&s.sort(d||Cg)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Jw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Pg,n.set(i,[o])):s>=r.length?(o=new Pg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Qw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Re};break;case"SpotLight":t={position:new E,direction:new E,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new E,halfWidth:new E,halfHeight:new E};break}return n[e.id]=t,t}}}function eb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var tb=0;function nb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ib(n){let e=new Qw,t=eb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new E);let s=new E,r=new ze,o=new ze;function a(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,M=0,v=0,y=0,P=0,b=0,R=0;c.sort(nb);for(let T=0,w=c.length;T<w;T++){let U=c[T],H=U.color,B=U.intensity,Y=U.distance,k=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=H.r*B,u+=H.g*B,d+=H.b*B;else if(U.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(U.sh.coefficients[N],B);R++}else if(U.isDirectionalLight){let N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,F=t.get(U);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=U.shadow.matrix,M++}i.directional[f]=N,f++}else if(U.isSpotLight){let N=e.get(U);N.position.setFromMatrixPosition(U.matrixWorld),N.color.copy(H).multiplyScalar(B),N.distance=Y,N.coneCos=Math.cos(U.angle),N.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),N.decay=U.decay,i.spot[_]=N;let V=U.shadow;if(U.map&&(i.spotLightMap[P]=U.map,P++,V.updateMatrices(U),U.castShadow&&b++),i.spotLightMatrix[_]=V.matrix,U.castShadow){let F=t.get(U);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=k,y++}_++}else if(U.isRectAreaLight){let N=e.get(U);N.color.copy(H).multiplyScalar(B),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),i.rectArea[p]=N,p++}else if(U.isPointLight){let N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),N.distance=U.distance,N.decay=U.decay,U.castShadow){let V=U.shadow,F=t.get(U);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=U.shadow.matrix,v++}i.point[g]=N,g++}else if(U.isHemisphereLight){let N=e.get(U);N.skyColor.copy(U.color).multiplyScalar(B),N.groundColor.copy(U.groundColor).multiplyScalar(B),i.hemi[m]=N,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==P||C.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+P-b,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=P,C.numLightProbes=R,i.version=tb++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let v=c[m];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function Ig(n){let e=new ib(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ig(n),e.set(s,[a])):r>=o.length?(a=new Ig(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Vd=class extends Nn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ky,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gd=class extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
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
}`;function ab(n,e,t){let i=new Ha,s=new de,r=new de,o=new At,a=new Vd({depthPacking:Jy}),l=new Gd,c={},h=t.maxTextureSize,u={[zi]:tn,[tn]:zi,[gt]:gt},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:rb,fragmentShader:ob}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xe(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=s0;let m=this.type;this.render=function(b,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let T=n.getRenderTarget(),w=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ys),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=m!==hs&&this.type===hs,Y=m===hs&&this.type!==hs;for(let k=0,N=b.length;k<N;k++){let V=b[k],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let K=F.getFrameExtents();if(s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||B===!0||Y===!0){let ye=this.type!==hs?{minFilter:wn,magFilter:wn}:{};F.map!==null&&F.map.dispose(),F.map=new _s(s.x,s.y,ye),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let te=F.getViewportCount();for(let ye=0;ye<te;ye++){let be=F.getViewport(ye);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),H.viewport(o),F.updateMatrices(V,ye),i=F.getFrustum(),y(R,C,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===hs&&M(F,C),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(T,w,U)};function M(b,R){let C=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new _s(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,C,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,C,f,_,null)}function v(b,R,C,T){let w=null,U=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)w=U;else if(w=C.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=w.uuid,B=R.uuid,Y=c[H];Y===void 0&&(Y={},c[H]=Y);let k=Y[B];k===void 0&&(k=w.clone(),Y[B]=k,R.addEventListener("dispose",P)),w=k}if(w.visible=R.visible,w.wireframe=R.wireframe,T===hs?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let H=n.properties.get(w);H.light=C}return w}function y(b,R,C,T,w){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===hs)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let B=e.update(b),Y=b.material;if(Array.isArray(Y)){let k=B.groups;for(let N=0,V=k.length;N<V;N++){let F=k[N],K=Y[F.materialIndex];if(K&&K.visible){let te=v(b,K,T,w);b.onBeforeShadow(n,b,R,C,B,te,F),n.renderBufferDirect(C,null,B,te,b,F),b.onAfterShadow(n,b,R,C,B,te,F)}}}else if(Y.visible){let k=v(b,Y,T,w);b.onBeforeShadow(n,b,R,C,B,k,null),n.renderBufferDirect(C,null,B,k,b,null),b.onAfterShadow(n,b,R,C,B,k,null)}}let H=b.children;for(let B=0,Y=H.length;B<Y;B++)y(H[B],R,C,T,w)}function P(b){b.target.removeEventListener("dispose",P);for(let C in c){let T=c[C],w=b.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var lb={[Zu]:ju,[Ku]:ed,[Ju]:td,[wo]:Qu,[ju]:Zu,[ed]:Ku,[td]:Ju,[Qu]:wo};function cb(n,e){function t(){let G=!1,Ce=new At,ee=null,ae=new At(0,0,0,0);return{setMask:function(Pe){ee!==Pe&&!G&&(n.colorMask(Pe,Pe,Pe,Pe),ee=Pe)},setLocked:function(Pe){G=Pe},setClear:function(Pe,Se,ct,Xt,Jt){Jt===!0&&(Pe*=Xt,Se*=Xt,ct*=Xt),Ce.set(Pe,Se,ct,Xt),ae.equals(Ce)===!1&&(n.clearColor(Pe,Se,ct,Xt),ae.copy(Ce))},reset:function(){G=!1,ee=null,ae.set(-1,0,0,0)}}}function i(){let G=!1,Ce=!1,ee=null,ae=null,Pe=null;return{setReversed:function(Se){if(Ce!==Se){let ct=e.get("EXT_clip_control");Ce?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);let Xt=Pe;Pe=null,this.setClear(Xt)}Ce=Se},getReversed:function(){return Ce},setTest:function(Se){Se?fe(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(Se){ee!==Se&&!G&&(n.depthMask(Se),ee=Se)},setFunc:function(Se){if(Ce&&(Se=lb[Se]),ae!==Se){switch(Se){case Zu:n.depthFunc(n.NEVER);break;case ju:n.depthFunc(n.ALWAYS);break;case Ku:n.depthFunc(n.LESS);break;case wo:n.depthFunc(n.LEQUAL);break;case Ju:n.depthFunc(n.EQUAL);break;case Qu:n.depthFunc(n.GEQUAL);break;case ed:n.depthFunc(n.GREATER);break;case td:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=Se}},setLocked:function(Se){G=Se},setClear:function(Se){Pe!==Se&&(Ce&&(Se=1-Se),n.clearDepth(Se),Pe=Se)},reset:function(){G=!1,ee=null,ae=null,Pe=null,Ce=!1}}}function s(){let G=!1,Ce=null,ee=null,ae=null,Pe=null,Se=null,ct=null,Xt=null,Jt=null;return{setTest:function(Rt){G||(Rt?fe(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(Rt){Ce!==Rt&&!G&&(n.stencilMask(Rt),Ce=Rt)},setFunc:function(Rt,qn,wi){(ee!==Rt||ae!==qn||Pe!==wi)&&(n.stencilFunc(Rt,qn,wi),ee=Rt,ae=qn,Pe=wi)},setOp:function(Rt,qn,wi){(Se!==Rt||ct!==qn||Xt!==wi)&&(n.stencilOp(Rt,qn,wi),Se=Rt,ct=qn,Xt=wi)},setLocked:function(Rt){G=Rt},setClear:function(Rt){Jt!==Rt&&(n.clearStencil(Rt),Jt=Rt)},reset:function(){G=!1,Ce=null,ee=null,ae=null,Pe=null,Se=null,ct=null,Xt=null,Jt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,y=null,P=null,b=null,R=new Re(0,0,0),C=0,T=!1,w=null,U=null,H=null,B=null,Y=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=V>=2);let K=null,te={},ye=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Ve=new At().fromArray(ye),q=new At().fromArray(be);function oe(G,Ce,ee,ae){let Pe=new Uint8Array(4),Se=n.createTexture();n.bindTexture(G,Se),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ct=0;ct<ee;ct++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Ce,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(Ce+ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Se}let Te={};Te[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(wo),he(!1),De(Om),fe(n.CULL_FACE),O(Ys);function fe(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function Ie(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function et(G,Ce){return u[G]!==Ce?(n.bindFramebuffer(G,Ce),u[G]=Ce,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ce),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ce),!0):!1}function He(G,Ce){let ee=f,ae=!1;if(G){ee=d.get(Ce),ee===void 0&&(ee=[],d.set(Ce,ee));let Pe=G.textures;if(ee.length!==Pe.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,ct=Pe.length;Se<ct;Se++)ee[Se]=n.COLOR_ATTACHMENT0+Se;ee.length=Pe.length,ae=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ee)}function dt(G){return g!==G?(n.useProgram(G),g=G,!0):!1}let re={[br]:n.FUNC_ADD,[My]:n.FUNC_SUBTRACT,[Ey]:n.FUNC_REVERSE_SUBTRACT};re[wy]=n.MIN,re[by]=n.MAX;let ge={[Ty]:n.ZERO,[Sy]:n.ONE,[Ry]:n.SRC_COLOR,[$u]:n.SRC_ALPHA,[Ny]:n.SRC_ALPHA_SATURATE,[Iy]:n.DST_COLOR,[Cy]:n.DST_ALPHA,[Ay]:n.ONE_MINUS_SRC_COLOR,[qu]:n.ONE_MINUS_SRC_ALPHA,[Ly]:n.ONE_MINUS_DST_COLOR,[Py]:n.ONE_MINUS_DST_ALPHA,[Dy]:n.CONSTANT_COLOR,[Uy]:n.ONE_MINUS_CONSTANT_COLOR,[Oy]:n.CONSTANT_ALPHA,[Hy]:n.ONE_MINUS_CONSTANT_ALPHA};function O(G,Ce,ee,ae,Pe,Se,ct,Xt,Jt,Rt){if(G===Ys){_===!0&&(Ie(n.BLEND),_=!1);return}if(_===!1&&(fe(n.BLEND),_=!0),G!==vy){if(G!==p||Rt!==T){if((m!==br||y!==br)&&(n.blendEquation(n.FUNC_ADD),m=br,y=br),Rt)switch(G){case yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFunc(n.ONE,n.ONE);break;case Hm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case km:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case km:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,v=null,P=null,b=null,R.set(0,0,0),C=0,p=G,T=Rt}return}Pe=Pe||Ce,Se=Se||ee,ct=ct||ae,(Ce!==m||Pe!==y)&&(n.blendEquationSeparate(re[Ce],re[Pe]),m=Ce,y=Pe),(ee!==M||ae!==v||Se!==P||ct!==b)&&(n.blendFuncSeparate(ge[ee],ge[ae],ge[Se],ge[ct]),M=ee,v=ae,P=Se,b=ct),(Xt.equals(R)===!1||Jt!==C)&&(n.blendColor(Xt.r,Xt.g,Xt.b,Jt),R.copy(Xt),C=Jt),p=G,T=!1}function ke(G,Ce){G.side===gt?Ie(n.CULL_FACE):fe(n.CULL_FACE);let ee=G.side===tn;Ce&&(ee=!ee),he(ee),G.blending===yo&&G.transparent===!1?O(Ys):O(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ae=G.stencilWrite;a.setTest(ae),ae&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),tt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(G){w!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),w=G)}function De(G){G!==xy?(fe(n.CULL_FACE),G!==U&&(G===Om?n.cullFace(n.BACK):G===yy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),U=G}function Me(G){G!==H&&(N&&n.lineWidth(G),H=G)}function tt(G,Ce,ee){G?(fe(n.POLYGON_OFFSET_FILL),(B!==Ce||Y!==ee)&&(n.polygonOffset(Ce,ee),B=Ce,Y=ee)):Ie(n.POLYGON_OFFSET_FILL)}function Ne(G){G?fe(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function L(G){G===void 0&&(G=n.TEXTURE0+k-1),K!==G&&(n.activeTexture(G),K=G)}function S(G,Ce,ee){ee===void 0&&(K===null?ee=n.TEXTURE0+k-1:ee=K);let ae=te[ee];ae===void 0&&(ae={type:void 0,texture:void 0},te[ee]=ae),(ae.type!==G||ae.texture!==Ce)&&(K!==ee&&(n.activeTexture(ee),K=ee),n.bindTexture(G,Ce||Te[G]),ae.type=G,ae.texture=Ce)}function $(){let G=te[K];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ne(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(G){Ve.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Ve.copy(G))}function Fe(G){q.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),q.copy(G))}function yt(G,Ce){let ee=c.get(Ce);ee===void 0&&(ee=new WeakMap,c.set(Ce,ee));let ae=ee.get(G);ae===void 0&&(ae=n.getUniformBlockIndex(Ce,G.name),ee.set(G,ae))}function ft(G,Ce){let ae=c.get(Ce).get(G);l.get(Ce)!==ae&&(n.uniformBlockBinding(Ce,ae,G.__bindingPointIndex),l.set(Ce,ae))}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,te={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,v=null,y=null,P=null,b=null,R=new Re(0,0,0),C=0,T=!1,w=null,U=null,H=null,B=null,Y=null,Ve.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Ie,bindFramebuffer:et,drawBuffers:He,useProgram:dt,setBlending:O,setMaterial:ke,setFlipSided:he,setCullFace:De,setLineWidth:Me,setPolygonOffset:tt,setScissorTest:Ne,activeTexture:L,bindTexture:S,unbindTexture:$,compressedTexImage2D:ne,compressedTexImage3D:ce,texImage2D:Be,texImage3D:it,updateUBOMapping:yt,uniformBlockBinding:ft,texStorage2D:lt,texStorage3D:_e,texSubImage2D:se,texSubImage3D:We,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Oe,scissor:at,viewport:Fe,reset:Nt}}function Lg(n,e,t,i){let s=hb(i);switch(t){case h0:return n*e;case d0:return n*e;case f0:return n*e*2;case yf:return n*e/s.components*s.byteLength;case vf:return n*e/s.components*s.byteLength;case p0:return n*e*2/s.components*s.byteLength;case Mf:return n*e*2/s.components*s.byteLength;case u0:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case Ef:return n*e*4/s.components*s.byteLength;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rd:case ad:return Math.max(n,16)*Math.max(e,8)/4;case sd:case od:return Math.max(n,8)*Math.max(e,8)/2;case ld:case cd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ud:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case pd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case md:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _d:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Md:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yc:case Td:case Sd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case m0:case Rd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ad:case Cd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hb(n){switch(n){case ms:case a0:return{byteLength:1,components:1};case Da:case l0:case Ka:return{byteLength:2,components:1};case _f:case xf:return{byteLength:2,components:4};case Rr:case gf:case Ci:return{byteLength:4,components:1};case c0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ub(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return f?new OffscreenCanvas(L,S):Ua("canvas")}function _(L,S,$){let ne=1,ce=Ne(L);if((ce.width>$||ce.height>$)&&(ne=$/Math.max(ce.width,ce.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let se=Math.floor(ne*ce.width),We=Math.floor(ne*ce.height);u===void 0&&(u=g(se,We));let Ae=S?g(se,We):u;return Ae.width=se,Ae.height=We,Ae.getContext("2d").drawImage(L,0,0,se,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+se+"x"+We+")."),Ae}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,S,$,ne,ce=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let se=S;if(S===n.RED&&($===n.FLOAT&&(se=n.R32F),$===n.HALF_FLOAT&&(se=n.R16F),$===n.UNSIGNED_BYTE&&(se=n.R8)),S===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.R8UI),$===n.UNSIGNED_SHORT&&(se=n.R16UI),$===n.UNSIGNED_INT&&(se=n.R32UI),$===n.BYTE&&(se=n.R8I),$===n.SHORT&&(se=n.R16I),$===n.INT&&(se=n.R32I)),S===n.RG&&($===n.FLOAT&&(se=n.RG32F),$===n.HALF_FLOAT&&(se=n.RG16F),$===n.UNSIGNED_BYTE&&(se=n.RG8)),S===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RG8UI),$===n.UNSIGNED_SHORT&&(se=n.RG16UI),$===n.UNSIGNED_INT&&(se=n.RG32UI),$===n.BYTE&&(se=n.RG8I),$===n.SHORT&&(se=n.RG16I),$===n.INT&&(se=n.RG32I)),S===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGB8UI),$===n.UNSIGNED_SHORT&&(se=n.RGB16UI),$===n.UNSIGNED_INT&&(se=n.RGB32UI),$===n.BYTE&&(se=n.RGB8I),$===n.SHORT&&(se=n.RGB16I),$===n.INT&&(se=n.RGB32I)),S===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),$===n.UNSIGNED_INT&&(se=n.RGBA32UI),$===n.BYTE&&(se=n.RGBA8I),$===n.SHORT&&(se=n.RGBA16I),$===n.INT&&(se=n.RGBA32I)),S===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),S===n.RGBA){let We=ce?th:vt.getTransfer(ne);$===n.FLOAT&&(se=n.RGBA32F),$===n.HALF_FLOAT&&(se=n.RGBA16F),$===n.UNSIGNED_BYTE&&(se=We===Ut?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(L,S){let $;return L?S===null||S===Rr||S===So?$=n.DEPTH24_STENCIL8:S===Ci?$=n.DEPTH32F_STENCIL8:S===Da&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Rr||S===So?$=n.DEPTH_COMPONENT24:S===Ci?$=n.DEPTH_COMPONENT32F:S===Da&&($=n.DEPTH_COMPONENT16),$}function P(L,S){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==wn&&L.minFilter!==Fn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function b(L){let S=L.target;S.removeEventListener("dispose",b),C(S),S.isVideoTexture&&h.delete(S)}function R(L){let S=L.target;S.removeEventListener("dispose",R),w(S)}function C(L){let S=i.get(L);if(S.__webglInit===void 0)return;let $=L.source,ne=d.get($);if(ne){let ce=ne[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&T(L),Object.keys(ne).length===0&&d.delete($)}i.remove(L)}function T(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let $=L.source,ne=d.get($);delete ne[S.__cacheKey],o.memory.textures--}function w(L){let S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let ce=0;ce<S.__webglFramebuffer[ne].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[ne][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)n.deleteFramebuffer(S.__webglFramebuffer[ne]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=L.textures;for(let ne=0,ce=$.length;ne<ce;ne++){let se=i.get($[ne]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove($[ne])}i.remove(L)}let U=0;function H(){U=0}function B(){let L=U;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function Y(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function k(L,S){let $=i.get(L);if(L.isVideoTexture&&Me(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let ne=L.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q($,L,S);return}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+S)}function N(L,S){let $=i.get(L);if(L.version>0&&$.__version!==L.version){q($,L,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+S)}function V(L,S){let $=i.get(L);if(L.version>0&&$.__version!==L.version){q($,L,S);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+S)}function F(L,S){let $=i.get(L);if(L.version>0&&$.__version!==L.version){oe($,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+S)}let K={[Pi]:n.REPEAT,[ds]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},te={[wn]:n.NEAREST,[mf]:n.NEAREST_MIPMAP_NEAREST,[po]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Sa]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},ye={[ev]:n.NEVER,[ov]:n.ALWAYS,[tv]:n.LESS,[_0]:n.LEQUAL,[nv]:n.EQUAL,[rv]:n.GEQUAL,[iv]:n.GREATER,[sv]:n.NOTEQUAL};function be(L,S){if(S.type===Ci&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Fn||S.magFilter===Sa||S.magFilter===po||S.magFilter===Fi||S.minFilter===Fn||S.minFilter===Sa||S.minFilter===po||S.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,K[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,K[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,K[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,te[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,te[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ye[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===wn||S.minFilter!==po&&S.minFilter!==Fi||S.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ve(L,S){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",b));let ne=S.source,ce=d.get(ne);ce===void 0&&(ce={},d.set(ne,ce));let se=Y(S);if(se!==L.__cacheKey){ce[se]===void 0&&(ce[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ce[se].usedTimes++;let We=ce[L.__cacheKey];We!==void 0&&(ce[L.__cacheKey].usedTimes--,We.usedTimes===0&&T(S)),L.__cacheKey=se,L.__webglTexture=ce[se].texture}return $}function q(L,S,$){let ne=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=n.TEXTURE_3D);let ce=Ve(L,S),se=S.source;t.bindTexture(ne,L.__webglTexture,n.TEXTURE0+$);let We=i.get(se);if(se.version!==We.__version||ce===!0){t.activeTexture(n.TEXTURE0+$);let Ae=vt.getPrimaries(vt.workingColorSpace),Oe=S.colorSpace===Ws?null:vt.getPrimaries(S.colorSpace),lt=S.colorSpace===Ws||Ae===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let _e=_(S.image,!1,s.maxTextureSize);_e=tt(S,_e);let Be=r.convert(S.format,S.colorSpace),it=r.convert(S.type),at=v(S.internalFormat,Be,it,S.colorSpace,S.isVideoTexture);be(ne,S);let Fe,yt=S.mipmaps,ft=S.isVideoTexture!==!0,Nt=We.__version===void 0||ce===!0,G=se.dataReady,Ce=P(S,_e);if(S.isDepthTexture)at=y(S.format===Ro,S.type),Nt&&(ft?t.texStorage2D(n.TEXTURE_2D,1,at,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,at,_e.width,_e.height,0,Be,it,null));else if(S.isDataTexture)if(yt.length>0){ft&&Nt&&t.texStorage2D(n.TEXTURE_2D,Ce,at,yt[0].width,yt[0].height);for(let ee=0,ae=yt.length;ee<ae;ee++)Fe=yt[ee],ft?G&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Fe.width,Fe.height,Be,it,Fe.data):t.texImage2D(n.TEXTURE_2D,ee,at,Fe.width,Fe.height,0,Be,it,Fe.data);S.generateMipmaps=!1}else ft?(Nt&&t.texStorage2D(n.TEXTURE_2D,Ce,at,_e.width,_e.height),G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,Be,it,_e.data)):t.texImage2D(n.TEXTURE_2D,0,at,_e.width,_e.height,0,Be,it,_e.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ft&&Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,at,yt[0].width,yt[0].height,_e.depth);for(let ee=0,ae=yt.length;ee<ae;ee++)if(Fe=yt[ee],S.format!==ai)if(Be!==null)if(ft){if(G)if(S.layerUpdates.size>0){let Pe=Lg(Fe.width,Fe.height,S.format,S.type);for(let Se of S.layerUpdates){let ct=Fe.data.subarray(Se*Pe/Fe.data.BYTES_PER_ELEMENT,(Se+1)*Pe/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Se,Fe.width,Fe.height,1,Be,ct)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Fe.width,Fe.height,_e.depth,Be,Fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,at,Fe.width,Fe.height,_e.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Fe.width,Fe.height,_e.depth,Be,it,Fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,at,Fe.width,Fe.height,_e.depth,0,Be,it,Fe.data)}else{ft&&Nt&&t.texStorage2D(n.TEXTURE_2D,Ce,at,yt[0].width,yt[0].height);for(let ee=0,ae=yt.length;ee<ae;ee++)Fe=yt[ee],S.format!==ai?Be!==null?ft?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,Fe.width,Fe.height,Be,Fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,at,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?G&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Fe.width,Fe.height,Be,it,Fe.data):t.texImage2D(n.TEXTURE_2D,ee,at,Fe.width,Fe.height,0,Be,it,Fe.data)}else if(S.isDataArrayTexture)if(ft){if(Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,at,_e.width,_e.height,_e.depth),G)if(S.layerUpdates.size>0){let ee=Lg(_e.width,_e.height,S.format,S.type);for(let ae of S.layerUpdates){let Pe=_e.data.subarray(ae*ee/_e.data.BYTES_PER_ELEMENT,(ae+1)*ee/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,_e.width,_e.height,1,Be,it,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Be,it,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,at,_e.width,_e.height,_e.depth,0,Be,it,_e.data);else if(S.isData3DTexture)ft?(Nt&&t.texStorage3D(n.TEXTURE_3D,Ce,at,_e.width,_e.height,_e.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Be,it,_e.data)):t.texImage3D(n.TEXTURE_3D,0,at,_e.width,_e.height,_e.depth,0,Be,it,_e.data);else if(S.isFramebufferTexture){if(Nt)if(ft)t.texStorage2D(n.TEXTURE_2D,Ce,at,_e.width,_e.height);else{let ee=_e.width,ae=_e.height;for(let Pe=0;Pe<Ce;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,at,ee,ae,0,Be,it,null),ee>>=1,ae>>=1}}else if(yt.length>0){if(ft&&Nt){let ee=Ne(yt[0]);t.texStorage2D(n.TEXTURE_2D,Ce,at,ee.width,ee.height)}for(let ee=0,ae=yt.length;ee<ae;ee++)Fe=yt[ee],ft?G&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Be,it,Fe):t.texImage2D(n.TEXTURE_2D,ee,at,Be,it,Fe);S.generateMipmaps=!1}else if(ft){if(Nt){let ee=Ne(_e);t.texStorage2D(n.TEXTURE_2D,Ce,at,ee.width,ee.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Be,it,_e)}else t.texImage2D(n.TEXTURE_2D,0,at,Be,it,_e);p(S)&&m(ne),We.__version=se.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function oe(L,S,$){if(S.image.length!==6)return;let ne=Ve(L,S),ce=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);let se=i.get(ce);if(ce.version!==se.__version||ne===!0){t.activeTexture(n.TEXTURE0+$);let We=vt.getPrimaries(vt.workingColorSpace),Ae=S.colorSpace===Ws?null:vt.getPrimaries(S.colorSpace),Oe=S.colorSpace===Ws||We===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let lt=S.isCompressedTexture||S.image[0].isCompressedTexture,_e=S.image[0]&&S.image[0].isDataTexture,Be=[];for(let ae=0;ae<6;ae++)!lt&&!_e?Be[ae]=_(S.image[ae],!0,s.maxCubemapSize):Be[ae]=_e?S.image[ae].image:S.image[ae],Be[ae]=tt(S,Be[ae]);let it=Be[0],at=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),yt=v(S.internalFormat,at,Fe,S.colorSpace),ft=S.isVideoTexture!==!0,Nt=se.__version===void 0||ne===!0,G=ce.dataReady,Ce=P(S,it);be(n.TEXTURE_CUBE_MAP,S);let ee;if(lt){ft&&Nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,yt,it.width,it.height);for(let ae=0;ae<6;ae++){ee=Be[ae].mipmaps;for(let Pe=0;Pe<ee.length;Pe++){let Se=ee[Pe];S.format!==ai?at!==null?ft?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,Se.width,Se.height,at,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,yt,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,Se.width,Se.height,at,Fe,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,yt,Se.width,Se.height,0,at,Fe,Se.data)}}}else{if(ee=S.mipmaps,ft&&Nt){ee.length>0&&Ce++;let ae=Ne(Be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,yt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(_e){ft?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Be[ae].width,Be[ae].height,at,Fe,Be[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,yt,Be[ae].width,Be[ae].height,0,at,Fe,Be[ae].data);for(let Pe=0;Pe<ee.length;Pe++){let ct=ee[Pe].image[ae].image;ft?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,ct.width,ct.height,at,Fe,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,yt,ct.width,ct.height,0,at,Fe,ct.data)}}else{ft?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,at,Fe,Be[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,yt,at,Fe,Be[ae]);for(let Pe=0;Pe<ee.length;Pe++){let Se=ee[Pe];ft?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,at,Fe,Se.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,yt,at,Fe,Se.image[ae])}}}p(S)&&m(n.TEXTURE_CUBE_MAP),se.__version=ce.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Te(L,S,$,ne,ce,se){let We=r.convert($.format,$.colorSpace),Ae=r.convert($.type),Oe=v($.internalFormat,We,Ae,$.colorSpace),lt=i.get(S),_e=i.get($);if(_e.__renderTarget=S,!lt.__hasExternalTextures){let Be=Math.max(1,S.width>>se),it=Math.max(1,S.height>>se);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,se,Oe,Be,it,S.depth,0,We,Ae,null):t.texImage2D(ce,se,Oe,Be,it,0,We,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),De(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ce,_e.__webglTexture,0,he(S)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ce,_e.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(L,S,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){let ne=S.depthTexture,ce=ne&&ne.isDepthTexture?ne.type:null,se=y(S.stencilBuffer,ce),We=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=he(S);De(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,se,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,se,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,We,n.RENDERBUFFER,L)}else{let ne=S.textures;for(let ce=0;ce<ne.length;ce++){let se=ne[ce],We=r.convert(se.format,se.colorSpace),Ae=r.convert(se.type),Oe=v(se.internalFormat,We,Ae,se.colorSpace),lt=he(S);$&&De(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Oe,S.width,S.height):De(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Oe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(S.depthTexture);ne.__renderTarget=S,(!ne.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let ce=ne.__webglTexture,se=he(S);if(S.depthTexture.format===vo)De(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(S.depthTexture.format===Ro)De(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function et(L){let S=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",ce)};ne.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=ne}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Ie(S.__webglFramebuffer,L)}else if($){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=n.createRenderbuffer(),fe(S.__webglDepthbuffer[ne],L,!1);else{let ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,se)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),fe(S.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(L,S,$){let ne=i.get(L);S!==void 0&&Te(ne.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&et(L)}function dt(L){let S=L.texture,$=i.get(L),ne=i.get(S);L.addEventListener("dispose",R);let ce=L.textures,se=L.isWebGLCubeRenderTarget===!0,We=ce.length>1;if(We||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=S.version,o.memory.textures++),se){$.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[Ae]=[];for(let Oe=0;Oe<S.mipmaps.length;Oe++)$.__webglFramebuffer[Ae][Oe]=n.createFramebuffer()}else $.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)$.__webglFramebuffer[Ae]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(We)for(let Ae=0,Oe=ce.length;Ae<Oe;Ae++){let lt=i.get(ce[Ae]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&De(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ce.length;Ae++){let Oe=ce[Ae];$.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Ae]);let lt=r.convert(Oe.format,Oe.colorSpace),_e=r.convert(Oe.type),Be=v(Oe.internalFormat,lt,_e,Oe.colorSpace,L.isXRRenderTarget===!0),it=he(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Be,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,$.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),fe($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),be(n.TEXTURE_CUBE_MAP,S);for(let Ae=0;Ae<6;Ae++)if(S.mipmaps&&S.mipmaps.length>0)for(let Oe=0;Oe<S.mipmaps.length;Oe++)Te($.__webglFramebuffer[Ae][Oe],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Oe);else Te($.__webglFramebuffer[Ae],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);p(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Ae=0,Oe=ce.length;Ae<Oe;Ae++){let lt=ce[Ae],_e=i.get(lt);t.bindTexture(n.TEXTURE_2D,_e.__webglTexture),be(n.TEXTURE_2D,lt),Te($.__webglFramebuffer,L,lt,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,0),p(lt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ne.__webglTexture),be(Ae,S),S.mipmaps&&S.mipmaps.length>0)for(let Oe=0;Oe<S.mipmaps.length;Oe++)Te($.__webglFramebuffer[Oe],L,S,n.COLOR_ATTACHMENT0,Ae,Oe);else Te($.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,Ae,0);p(S)&&m(Ae),t.unbindTexture()}L.depthBuffer&&et(L)}function re(L){let S=L.textures;for(let $=0,ne=S.length;$<ne;$++){let ce=S[$];if(p(ce)){let se=M(L),We=i.get(ce).__webglTexture;t.bindTexture(se,We),m(se),t.unbindTexture()}}}let ge=[],O=[];function ke(L){if(L.samples>0){if(De(L)===!1){let S=L.textures,$=L.width,ne=L.height,ce=n.COLOR_BUFFER_BIT,se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=i.get(L),Ae=S.length>1;if(Ae)for(let Oe=0;Oe<S.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Oe=0;Oe<S.length;Oe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,We.__webglColorRenderbuffer[Oe]);let lt=i.get(S[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,$,ne,0,0,$,ne,ce,n.NEAREST),l===!0&&(ge.length=0,O.length=0,ge.push(n.COLOR_ATTACHMENT0+Oe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ge.push(se),O.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let Oe=0;Oe<S.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,We.__webglColorRenderbuffer[Oe]);let lt=i.get(S[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,lt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function he(L){return Math.min(s.maxSamples,L.samples)}function De(L){let S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Me(L){let S=o.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function tt(L,S){let $=L.colorSpace,ne=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Sn&&$!==Ws&&(vt.getTransfer($)===Ut?(ne!==ai||ce!==ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function Ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=He,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=De}function db(n,e){function t(i,s=Ws){let r,o=vt.getTransfer(s);if(i===ms)return n.UNSIGNED_BYTE;if(i===_f)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===c0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===a0)return n.BYTE;if(i===l0)return n.SHORT;if(i===Da)return n.UNSIGNED_SHORT;if(i===gf)return n.INT;if(i===Rr)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Ka)return n.HALF_FLOAT;if(i===h0)return n.ALPHA;if(i===u0)return n.RGB;if(i===ai)return n.RGBA;if(i===d0)return n.LUMINANCE;if(i===f0)return n.LUMINANCE_ALPHA;if(i===vo)return n.DEPTH_COMPONENT;if(i===Ro)return n.DEPTH_STENCIL;if(i===yf)return n.RED;if(i===vf)return n.RED_INTEGER;if(i===p0)return n.RG;if(i===Mf)return n.RG_INTEGER;if(i===Ef)return n.RGBA_INTEGER;if(i===mc||i===gc||i===_c||i===xc)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_c)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sd||i===rd||i===od||i===ad)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===od)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ad)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ld||i===cd||i===hd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ld||i===cd)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ud||i===dd||i===fd||i===pd||i===md||i===gd||i===_d||i===xd||i===yd||i===vd||i===Md||i===Ed||i===wd||i===bd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ud)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===md)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_d)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Md)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ed)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bd)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yc||i===Td||i===Sd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===yc)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Td)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===m0||i===Rd||i===Ad||i===Cd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ad)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Wd=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ue=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fb={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ue;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new dn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zn({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yd=class extends gs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Xd,p=t.getContextAttributes(),m=null,M=null,v=[],y=[],P=new de,b=null,R=new en;R.viewport=new At;let C=new en;C.viewport=new At;let T=[R,C],w=new Wd,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=v[q];return oe===void 0&&(oe=new Ca,v[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=v[q];return oe===void 0&&(oe=new Ca,v[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=v[q];return oe===void 0&&(oe=new Ca,v[q]=oe),oe.getHandSpace()};function B(q){let oe=y.indexOf(q.inputSource);if(oe===-1)return;let Te=v[oe];Te!==void 0&&(Te.update(q.inputSource,q.frame,c||o),Te.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",k);for(let q=0;q<v.length;q++){let oe=y[q];oe!==null&&(y[q]=null,v[q].disconnect(oe))}U=null,H=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,M=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let oe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _s(f.framebufferWidth,f.framebufferHeight,{format:ai,type:ms,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let oe=null,Te=null,fe=null;p.depth&&(fe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=p.stencil?Ro:vo,Te=p.stencil?So:Rr);let Ie={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new _s(d.textureWidth,d.textureHeight,{format:ai,type:ms,depthTexture:new Ac(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(q){for(let oe=0;oe<q.removed.length;oe++){let Te=q.removed[oe],fe=y.indexOf(Te);fe>=0&&(y[fe]=null,v[fe].disconnect(Te))}for(let oe=0;oe<q.added.length;oe++){let Te=q.added[oe],fe=y.indexOf(Te);if(fe===-1){for(let et=0;et<v.length;et++)if(et>=y.length){y.push(Te),fe=et;break}else if(y[et]===null){y[et]=Te,fe=et;break}if(fe===-1)break}let Ie=v[fe];Ie&&Ie.connect(Te)}}let N=new E,V=new E;function F(q,oe,Te){N.setFromMatrixPosition(oe.matrixWorld),V.setFromMatrixPosition(Te.matrixWorld);let fe=N.distanceTo(V),Ie=oe.projectionMatrix.elements,et=Te.projectionMatrix.elements,He=Ie[14]/(Ie[10]-1),dt=Ie[14]/(Ie[10]+1),re=(Ie[9]+1)/Ie[5],ge=(Ie[9]-1)/Ie[5],O=(Ie[8]-1)/Ie[0],ke=(et[8]+1)/et[0],he=He*O,De=He*ke,Me=fe/(-O+ke),tt=Me*-O;if(oe.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(tt),q.translateZ(Me),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ie[10]===-1)q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ne=He+Me,L=dt+Me,S=he-tt,$=De+(fe-tt),ne=re*dt/L*Ne,ce=ge*dt/L*Ne;q.projectionMatrix.makePerspective(S,$,ne,ce,Ne,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let oe=q.near,Te=q.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(Te=_.depthFar)),w.near=C.near=R.near=oe,w.far=C.far=R.far=Te,(U!==w.near||H!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),U=w.near,H=w.far),R.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,w.layers.mask=R.layers.mask|C.layers.mask;let fe=q.parent,Ie=w.cameras;K(w,fe);for(let et=0;et<Ie.length;et++)K(Ie[et],fe);Ie.length===2?F(w,R,C):w.projectionMatrix.copy(R.projectionMatrix),te(q,w,fe)};function te(q,oe,Te){Te===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(Te.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Po*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let ye=null;function be(q,oe){if(h=oe.getViewerPose(c||o),g=oe,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let fe=!1;Te.length!==w.cameras.length&&(w.cameras.length=0,fe=!0);for(let et=0;et<Te.length;et++){let He=Te[et],dt=null;if(f!==null)dt=f.getViewport(He);else{let ge=u.getViewSubImage(d,He);dt=ge.viewport,et===0&&(e.setRenderTargetTextures(M,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(M))}let re=T[et];re===void 0&&(re=new en,re.layers.enable(et),re.viewport=new At,T[et]=re),re.matrix.fromArray(He.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(He.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(dt.x,dt.y,dt.width,dt.height),et===0&&(w.matrix.copy(re.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),fe===!0&&w.cameras.push(re)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let et=u.getDepthInformation(Te[0]);et&&et.isValid&&et.texture&&_.init(e,et,s.renderState)}}for(let Te=0;Te<v.length;Te++){let fe=y[Te],Ie=v[Te];fe!==null&&Ie!==void 0&&Ie.update(fe,oe,c||o)}ye&&ye(q,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ve=new E0;Ve.setAnimationLoop(be),this.setAnimationLoop=function(q){ye=q},this.dispose=function(){}}},Er=new $t,gb=new ze;function _b(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,M0(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),v=M.envMap,y=M.envMapRotation;v&&(p.envMap.value=v,Er.copy(y),Er.x*=-1,Er.y*=-1,Er.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),p.envMapRotation.value.setFromMatrix4(gb.makeRotationFromEuler(Er)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xb(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let y=v.program;i.uniformBlockBinding(M,y)}function c(M,v){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",p));let P=v.program;i.updateUBOMapping(M,P);let b=e.render.frame;r[M.id]!==b&&(d(M),r[M.id]=b)}function h(M){let v=u();M.__bindingPointIndex=v;let y=n.createBuffer(),P=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],y=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,R=y.length;b<R;b++){let C=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,w=C.length;T<w;T++){let U=C[T];if(f(U,b,T,P)===!0){let H=U.__offset,B=Array.isArray(U.value)?U.value:[U.value],Y=0;for(let k=0;k<B.length;k++){let N=B[k],V=_(N);typeof N=="number"||typeof N=="boolean"?(U.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,H+Y,U.__data)):N.isMatrix3?(U.__data[0]=N.elements[0],U.__data[1]=N.elements[1],U.__data[2]=N.elements[2],U.__data[3]=0,U.__data[4]=N.elements[3],U.__data[5]=N.elements[4],U.__data[6]=N.elements[5],U.__data[7]=0,U.__data[8]=N.elements[6],U.__data[9]=N.elements[7],U.__data[10]=N.elements[8],U.__data[11]=0):(N.toArray(U.__data,Y),Y+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,y,P){let b=M.value,R=v+"_"+y;if(P[R]===void 0)return typeof b=="number"||typeof b=="boolean"?P[R]=b:P[R]=b.clone(),!0;{let C=P[R];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return P[R]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(M){let v=M.uniforms,y=0,P=16;for(let R=0,C=v.length;R<C;R++){let T=Array.isArray(v[R])?v[R]:[v[R]];for(let w=0,U=T.length;w<U;w++){let H=T[w],B=Array.isArray(H.value)?H.value:[H.value];for(let Y=0,k=B.length;Y<k;Y++){let N=B[Y],V=_(N),F=y%P,K=F%V.boundary,te=F+K;y+=K,te!==0&&P-te<V.storage&&(y+=P-te),H.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=V.storage}}}let b=y%P;return b>0&&(y+=P-b),M.__size=y,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Cc=class{constructor(e={}){let{canvas:t=wv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=$s,this.toneMappingExposure=1;let y=this,P=!1,b=0,R=0,C=null,T=-1,w=null,U=new At,H=new At,B=null,Y=new Re(0),k=0,N=t.width,V=t.height,F=1,K=null,te=null,ye=new At(0,0,N,V),be=new At(0,0,N,V),Ve=!1,q=new Ha,oe=!1,Te=!1,fe=new ze,Ie=new ze,et=new E,He=new At,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ge(){return C===null?F:1}let O=i;function ke(A,W){return t.getContext(A,W)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),O===null){let W="webgl2";if(O=ke(W,A),O===null)throw ke(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let he,De,Me,tt,Ne,L,S,$,ne,ce,se,We,Ae,Oe,lt,_e,Be,it,at,Fe,yt,ft,Nt,G;function Ce(){he=new D1(O),he.init(),ft=new db(O,he),De=new A1(O,he,e,ft),Me=new cb(O,he),De.reverseDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),tt=new H1(O),Ne=new jw,L=new ub(O,he,Me,Ne,De,ft,tt),S=new P1(y),$=new N1(y),ne=new Wv(O),Nt=new S1(O,ne),ce=new U1(O,ne,tt,Nt),se=new B1(O,ce,ne,tt),at=new k1(O,De,L),_e=new C1(Ne),We=new Zw(y,S,$,he,De,Nt,_e),Ae=new _b(y,Ne),Oe=new Jw,lt=new sb(he),it=new T1(y,S,$,Me,se,f,l),Be=new ab(y,se,De),G=new xb(O,tt,De,Me),Fe=new R1(O,he,tt),yt=new O1(O,he,tt),tt.programs=We.programs,y.capabilities=De,y.extensions=he,y.properties=Ne,y.renderLists=Oe,y.shadowMap=Be,y.state=Me,y.info=tt}Ce();let ee=new Yd(y,O);this.xr=ee,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=he.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=he.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(N,V,!1))},this.getSize=function(A){return A.set(N,V)},this.setSize=function(A,W,Z=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,V=W,t.width=Math.floor(A*F),t.height=Math.floor(W*F),Z===!0&&(t.style.width=A+"px",t.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(N*F,V*F).floor()},this.setDrawingBufferSize=function(A,W,Z){N=A,V=W,F=Z,t.width=Math.floor(A*Z),t.height=Math.floor(W*Z),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(ye)},this.setViewport=function(A,W,Z,j){A.isVector4?ye.set(A.x,A.y,A.z,A.w):ye.set(A,W,Z,j),Me.viewport(U.copy(ye).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(be)},this.setScissor=function(A,W,Z,j){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,W,Z,j),Me.scissor(H.copy(be).multiplyScalar(F).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(A){Me.setScissorTest(Ve=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(A=!0,W=!0,Z=!0){let j=0;if(A){let X=!1;if(C!==null){let ve=C.texture.format;X=ve===Ef||ve===Mf||ve===vf}if(X){let ve=C.texture.type,Ue=ve===ms||ve===Rr||ve===Da||ve===So||ve===_f||ve===xf,$e=it.getClearColor(),qe=it.getClearAlpha(),ht=$e.r,pt=$e.g,Ze=$e.b;Ue?(g[0]=ht,g[1]=pt,g[2]=Ze,g[3]=qe,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=ht,_[1]=pt,_[2]=Ze,_[3]=qe,O.clearBufferiv(O.COLOR,0,_))}else j|=O.COLOR_BUFFER_BIT}W&&(j|=O.DEPTH_BUFFER_BIT),Z&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Oe.dispose(),lt.dispose(),Ne.dispose(),S.dispose(),$.dispose(),se.dispose(),Nt.dispose(),G.dispose(),We.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",ua),ee.removeEventListener("sessionend",Dl),ns.stop()};function ae(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let A=tt.autoReset,W=Be.enabled,Z=Be.autoUpdate,j=Be.needsUpdate,X=Be.type;Ce(),tt.autoReset=A,Be.enabled=W,Be.autoUpdate=Z,Be.needsUpdate=j,Be.type=X}function Se(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ct(A){let W=A.target;W.removeEventListener("dispose",ct),Xt(W)}function Xt(A){Jt(A),Ne.remove(A)}function Jt(A){let W=Ne.get(A).programs;W!==void 0&&(W.forEach(function(Z){We.releaseProgram(Z)}),A.isShaderMaterial&&We.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,Z,j,X,ve){W===null&&(W=dt);let Ue=X.isMesh&&X.matrixWorld.determinant()<0,$e=hu(A,W,Z,j,X);Me.setMaterial(j,Ue);let qe=Z.index,ht=1;if(j.wireframe===!0){if(qe=ce.getWireframeAttribute(Z),qe===void 0)return;ht=2}let pt=Z.drawRange,Ze=Z.attributes.position,wt=pt.start*ht,kt=(pt.start+pt.count)*ht;ve!==null&&(wt=Math.max(wt,ve.start*ht),kt=Math.min(kt,(ve.start+ve.count)*ht)),qe!==null?(wt=Math.max(wt,0),kt=Math.min(kt,qe.count)):Ze!=null&&(wt=Math.max(wt,0),kt=Math.min(kt,Ze.count));let Vt=kt-wt;if(Vt<0||Vt===1/0)return;Nt.setup(X,j,$e,Z,qe);let Bn,Pt=Fe;if(qe!==null&&(Bn=ne.get(qe),Pt=yt,Pt.setIndex(Bn)),X.isMesh)j.wireframe===!0?(Me.setLineWidth(j.wireframeLinewidth*ge()),Pt.setMode(O.LINES)):Pt.setMode(O.TRIANGLES);else if(X.isLine){let Ke=j.linewidth;Ke===void 0&&(Ke=1),Me.setLineWidth(Ke*ge()),X.isLineSegments?Pt.setMode(O.LINES):X.isLineLoop?Pt.setMode(O.LINE_LOOP):Pt.setMode(O.LINE_STRIP)}else X.isPoints?Pt.setMode(O.POINTS):X.isSprite&&Pt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Pt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Pt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ke=X._multiDrawStarts,is=X._multiDrawCounts,It=X._multiDrawCount,bi=qe?ne.get(qe).bytesPerElement:1,Kr=Ne.get(j).currentProgram.getUniforms();for(let Zn=0;Zn<It;Zn++)Kr.setValue(O,"_gl_DrawID",Zn),Pt.render(Ke[Zn]/bi,is[Zn])}else if(X.isInstancedMesh)Pt.renderInstances(wt,Vt,X.count);else if(Z.isInstancedBufferGeometry){let Ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,is=Math.min(Z.instanceCount,Ke);Pt.renderInstances(wt,Vt,is)}else Pt.render(wt,Vt)};function Rt(A,W,Z){A.transparent===!0&&A.side===gt&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,jr(A,W,Z),A.side=zi,A.needsUpdate=!0,jr(A,W,Z),A.side=gt):jr(A,W,Z)}this.compile=function(A,W,Z=null){Z===null&&(Z=A),m=lt.get(Z),m.init(W),v.push(m),Z.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let j=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Ue=0;Ue<ve.length;Ue++){let $e=ve[Ue];Rt($e,Z,X),j.add($e)}else Rt(ve,Z,X),j.add(ve)}),v.pop(),m=null,j},this.compileAsync=function(A,W,Z=null){let j=this.compile(A,W,Z);return new Promise(X=>{function ve(){if(j.forEach(function(Ue){Ne.get(Ue).currentProgram.isReady()&&j.delete(Ue)}),j.size===0){X(A);return}setTimeout(ve,10)}he.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let qn=null;function wi(A){qn&&qn(A)}function ua(){ns.stop()}function Dl(){ns.start()}let ns=new E0;ns.setAnimationLoop(wi),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(A){qn=A,ee.setAnimationLoop(A),A===null?ns.stop():ns.start()},ee.addEventListener("sessionstart",ua),ee.addEventListener("sessionend",Dl),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(W),W=ee.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,W,C),m=lt.get(A,v.length),m.init(W),v.push(m),Ie.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),q.setFromProjectionMatrix(Ie),Te=this.localClippingEnabled,oe=_e.init(this.clippingPlanes,Te),p=Oe.get(A,M.length),p.init(),M.push(p),ee.enabled===!0&&ee.isPresenting===!0){let ve=y.xr.getDepthSensingMesh();ve!==null&&da(ve,W,-1/0,y.sortObjects)}da(A,W,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(K,te),re=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,re&&it.addToRenderList(p,A),this.info.render.frame++,oe===!0&&_e.beginShadows();let Z=m.state.shadowsArray;Be.render(Z,A,W),oe===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,X=p.transmissive;if(m.setupLights(),W.isArrayCamera){let ve=W.cameras;if(X.length>0)for(let Ue=0,$e=ve.length;Ue<$e;Ue++){let qe=ve[Ue];Ol(j,X,A,qe)}re&&it.render(A);for(let Ue=0,$e=ve.length;Ue<$e;Ue++){let qe=ve[Ue];Ul(p,A,qe,qe.viewport)}}else X.length>0&&Ol(j,X,A,W),re&&it.render(A),Ul(p,A,W);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,W),Nt.resetDefaultState(),T=-1,w=null,v.pop(),v.length>0?(m=v[v.length-1],oe===!0&&_e.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function da(A,W,Z,j){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){j&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ie);let Ue=se.update(A),$e=A.material;$e.visible&&p.push(A,Ue,$e,Z,He.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){let Ue=se.update(A),$e=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),He.copy(Ue.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(Ie)),Array.isArray($e)){let qe=Ue.groups;for(let ht=0,pt=qe.length;ht<pt;ht++){let Ze=qe[ht],wt=$e[Ze.materialIndex];wt&&wt.visible&&p.push(A,Ue,wt,Z,He.z,Ze)}}else $e.visible&&p.push(A,Ue,$e,Z,He.z,null)}}let ve=A.children;for(let Ue=0,$e=ve.length;Ue<$e;Ue++)da(ve[Ue],W,Z,j)}function Ul(A,W,Z,j){let X=A.opaque,ve=A.transmissive,Ue=A.transparent;m.setupLightsView(Z),oe===!0&&_e.setGlobalState(y.clippingPlanes,Z),j&&Me.viewport(U.copy(j)),X.length>0&&Us(X,W,Z),ve.length>0&&Us(ve,W,Z),Ue.length>0&&Us(Ue,W,Z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ol(A,W,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new _s(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Ka:ms,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let ve=m.state.transmissionRenderTarget[j.id],Ue=j.viewport||U;ve.setSize(Ue.z,Ue.w);let $e=y.getRenderTarget();y.setRenderTarget(ve),y.getClearColor(Y),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),re&&it.render(Z);let qe=y.toneMapping;y.toneMapping=$s;let ht=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),oe===!0&&_e.setGlobalState(y.clippingPlanes,j),Us(A,Z,j),L.updateMultisampleRenderTarget(ve),L.updateRenderTargetMipmap(ve),he.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Ze=0,wt=W.length;Ze<wt;Ze++){let kt=W[Ze],Vt=kt.object,Bn=kt.geometry,Pt=kt.material,Ke=kt.group;if(Pt.side===gt&&Vt.layers.test(j.layers)){let is=Pt.side;Pt.side=tn,Pt.needsUpdate=!0,fa(Vt,Z,j,Bn,Pt,Ke),Pt.side=is,Pt.needsUpdate=!0,pt=!0}}pt===!0&&(L.updateMultisampleRenderTarget(ve),L.updateRenderTargetMipmap(ve))}y.setRenderTarget($e),y.setClearColor(Y,k),ht!==void 0&&(j.viewport=ht),y.toneMapping=qe}function Us(A,W,Z){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ve=A.length;X<ve;X++){let Ue=A[X],$e=Ue.object,qe=Ue.geometry,ht=j===null?Ue.material:j,pt=Ue.group;$e.layers.test(Z.layers)&&fa($e,W,Z,qe,ht,pt)}}function fa(A,W,Z,j,X,ve){A.onBeforeRender(y,W,Z,j,X,ve),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(y,W,Z,j,A,ve),X.transparent===!0&&X.side===gt&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,y.renderBufferDirect(Z,W,j,X,A,ve),X.side=zi,X.needsUpdate=!0,y.renderBufferDirect(Z,W,j,X,A,ve),X.side=gt):y.renderBufferDirect(Z,W,j,X,A,ve),A.onAfterRender(y,W,Z,j,X,ve)}function jr(A,W,Z){W.isScene!==!0&&(W=dt);let j=Ne.get(A),X=m.state.lights,ve=m.state.shadowsArray,Ue=X.state.version,$e=We.getParameters(A,X.state,ve,W,Z),qe=We.getProgramCacheKey($e),ht=j.programs;j.environment=A.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(A.isMeshStandardMaterial?$:S).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,ht===void 0&&(A.addEventListener("dispose",ct),ht=new Map,j.programs=ht);let pt=ht.get(qe);if(pt!==void 0){if(j.currentProgram===pt&&j.lightsStateVersion===Ue)return cu(A,$e),pt}else $e.uniforms=We.getUniforms(A),A.onBeforeCompile($e,y),pt=We.acquireProgram($e,qe),ht.set(qe,pt),j.uniforms=$e.uniforms;let Ze=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=_e.uniform),cu(A,$e),j.needsLights=uu(A),j.lightsStateVersion=Ue,j.needsLights&&(Ze.ambientLightColor.value=X.state.ambient,Ze.lightProbe.value=X.state.probe,Ze.directionalLights.value=X.state.directional,Ze.directionalLightShadows.value=X.state.directionalShadow,Ze.spotLights.value=X.state.spot,Ze.spotLightShadows.value=X.state.spotShadow,Ze.rectAreaLights.value=X.state.rectArea,Ze.ltc_1.value=X.state.rectAreaLTC1,Ze.ltc_2.value=X.state.rectAreaLTC2,Ze.pointLights.value=X.state.point,Ze.pointLightShadows.value=X.state.pointShadow,Ze.hemisphereLights.value=X.state.hemi,Ze.directionalShadowMap.value=X.state.directionalShadowMap,Ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ze.spotShadowMap.value=X.state.spotShadowMap,Ze.spotLightMatrix.value=X.state.spotLightMatrix,Ze.spotLightMap.value=X.state.spotLightMap,Ze.pointShadowMap.value=X.state.pointShadowMap,Ze.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=pt,j.uniformsList=null,pt}function Hl(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Eo.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function cu(A,W){let Z=Ne.get(A);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function hu(A,W,Z,j,X){W.isScene!==!0&&(W=dt),L.resetTextureUnits();let ve=W.fog,Ue=j.isMeshStandardMaterial?W.environment:null,$e=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Sn,qe=(j.isMeshStandardMaterial?$:S).get(j.envMap||Ue),ht=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pt=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ze=!!Z.morphAttributes.position,wt=!!Z.morphAttributes.normal,kt=!!Z.morphAttributes.color,Vt=$s;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Vt=y.toneMapping);let Bn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pt=Bn!==void 0?Bn.length:0,Ke=Ne.get(j),is=m.state.lights;if(oe===!0&&(Te===!0||A!==w)){let ri=A===w&&j.id===T;_e.setState(j,A,ri)}let It=!1;j.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==is.state.version||Ke.outputColorSpace!==$e||X.isBatchedMesh&&Ke.batching===!1||!X.isBatchedMesh&&Ke.batching===!0||X.isBatchedMesh&&Ke.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ke.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ke.instancing===!1||!X.isInstancedMesh&&Ke.instancing===!0||X.isSkinnedMesh&&Ke.skinning===!1||!X.isSkinnedMesh&&Ke.skinning===!0||X.isInstancedMesh&&Ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ke.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ke.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ke.instancingMorph===!1&&X.morphTexture!==null||Ke.envMap!==qe||j.fog===!0&&Ke.fog!==ve||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==_e.numPlanes||Ke.numIntersection!==_e.numIntersection)||Ke.vertexAlphas!==ht||Ke.vertexTangents!==pt||Ke.morphTargets!==Ze||Ke.morphNormals!==wt||Ke.morphColors!==kt||Ke.toneMapping!==Vt||Ke.morphTargetsCount!==Pt)&&(It=!0):(It=!0,Ke.__version=j.version);let bi=Ke.currentProgram;It===!0&&(bi=jr(j,W,X));let Kr=!1,Zn=!1,pa=!1,Gt=bi.getUniforms(),ki=Ke.uniforms;if(Me.useProgram(bi.program)&&(Kr=!0,Zn=!0,pa=!0),j.id!==T&&(T=j.id,Zn=!0),Kr||w!==A){Me.buffers.depth.getReversed()?(fe.copy(A.projectionMatrix),Tv(fe),Sv(fe),Gt.setValue(O,"projectionMatrix",fe)):Gt.setValue(O,"projectionMatrix",A.projectionMatrix),Gt.setValue(O,"viewMatrix",A.matrixWorldInverse);let Os=Gt.map.cameraPosition;Os!==void 0&&Os.setValue(O,et.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&Gt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Gt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,Zn=!0,pa=!0)}if(X.isSkinnedMesh){Gt.setOptional(O,X,"bindMatrix"),Gt.setOptional(O,X,"bindMatrixInverse");let ri=X.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),Gt.setValue(O,"boneTexture",ri.boneTexture,L))}X.isBatchedMesh&&(Gt.setOptional(O,X,"batchingTexture"),Gt.setValue(O,"batchingTexture",X._matricesTexture,L),Gt.setOptional(O,X,"batchingIdTexture"),Gt.setValue(O,"batchingIdTexture",X._indirectTexture,L),Gt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Gt.setValue(O,"batchingColorTexture",X._colorsTexture,L));let ma=Z.morphAttributes;if((ma.position!==void 0||ma.normal!==void 0||ma.color!==void 0)&&at.update(X,Z,bi),(Zn||Ke.receiveShadow!==X.receiveShadow)&&(Ke.receiveShadow=X.receiveShadow,Gt.setValue(O,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ki.envMap.value=qe,ki.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(ki.envMapIntensity.value=W.environmentIntensity),Zn&&(Gt.setValue(O,"toneMappingExposure",y.toneMappingExposure),Ke.needsLights&&kl(ki,pa),ve&&j.fog===!0&&Ae.refreshFogUniforms(ki,ve),Ae.refreshMaterialUniforms(ki,j,F,V,m.state.transmissionRenderTarget[A.id]),Eo.upload(O,Hl(Ke),ki,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Eo.upload(O,Hl(Ke),ki,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Gt.setValue(O,"center",X.center),Gt.setValue(O,"modelViewMatrix",X.modelViewMatrix),Gt.setValue(O,"normalMatrix",X.normalMatrix),Gt.setValue(O,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ri=j.uniformsGroups;for(let Os=0,Hs=ri.length;Os<Hs;Os++){let Um=ri[Os];G.update(Um,bi),G.bind(Um,bi)}}return bi}function kl(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function uu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,W,Z){Ne.get(A.texture).__webglTexture=W,Ne.get(A.depthTexture).__webglTexture=Z;let j=Ne.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){let Z=Ne.get(A);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,Z=0){C=A,b=W,R=Z;let j=!0,X=null,ve=!1,Ue=!1;if(A){let qe=Ne.get(A);if(qe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(qe.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(qe.__hasExternalTextures)L.rebindTextures(A,Ne.get(A.texture).__webglTexture,Ne.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ze=A.depthTexture;if(qe.__boundDepthTexture!==Ze){if(Ze!==null&&Ne.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}let ht=A.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Ue=!0);let pt=Ne.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(pt[W])?X=pt[W][Z]:X=pt[W],ve=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?X=Ne.get(A).__webglMultisampledFramebuffer:Array.isArray(pt)?X=pt[Z]:X=pt,U.copy(A.viewport),H.copy(A.scissor),B=A.scissorTest}else U.copy(ye).multiplyScalar(F).floor(),H.copy(be).multiplyScalar(F).floor(),B=Ve;if(Me.bindFramebuffer(O.FRAMEBUFFER,X)&&j&&Me.drawBuffers(A,X),Me.viewport(U),Me.scissor(H),Me.setScissorTest(B),ve){let qe=Ne.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,qe.__webglTexture,Z)}else if(Ue){let qe=Ne.get(A.texture),ht=W||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.__webglTexture,Z||0,ht)}T=-1},this.readRenderTargetPixels=function(A,W,Z,j,X,ve,Ue){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&($e=$e[Ue]),$e){Me.bindFramebuffer(O.FRAMEBUFFER,$e);try{let qe=A.texture,ht=qe.format,pt=qe.type;if(!De.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-j&&Z>=0&&Z<=A.height-X&&O.readPixels(W,Z,j,X,ft.convert(ht),ft.convert(pt),ve)}finally{let qe=C!==null?Ne.get(C).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,W,Z,j,X,ve,Ue){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&($e=$e[Ue]),$e){let qe=A.texture,ht=qe.format,pt=qe.type;if(!De.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-j&&Z>=0&&Z<=A.height-X){Me.bindFramebuffer(O.FRAMEBUFFER,$e);let Ze=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.bufferData(O.PIXEL_PACK_BUFFER,ve.byteLength,O.STREAM_READ),O.readPixels(W,Z,j,X,ft.convert(ht),ft.convert(pt),0);let wt=C!==null?Ne.get(C).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,wt);let kt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await bv(O,kt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ve),O.deleteBuffer(Ze),O.deleteSync(kt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,Z=0){A.isTexture!==!0&&(ba("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);let j=Math.pow(2,-Z),X=Math.floor(A.image.width*j),ve=Math.floor(A.image.height*j),Ue=W!==null?W.x:0,$e=W!==null?W.y:0;L.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ue,$e,X,ve),Me.unbindTexture()},this.copyTextureToTexture=function(A,W,Z=null,j=null,X=0){A.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],W=arguments[2],X=arguments[3]||0,Z=null);let ve,Ue,$e,qe,ht,pt,Ze,wt,kt,Vt=A.isCompressedTexture?A.mipmaps[X]:A.image;Z!==null?(ve=Z.max.x-Z.min.x,Ue=Z.max.y-Z.min.y,$e=Z.isBox3?Z.max.z-Z.min.z:1,qe=Z.min.x,ht=Z.min.y,pt=Z.isBox3?Z.min.z:0):(ve=Vt.width,Ue=Vt.height,$e=Vt.depth||1,qe=0,ht=0,pt=0),j!==null?(Ze=j.x,wt=j.y,kt=j.z):(Ze=0,wt=0,kt=0);let Bn=ft.convert(W.format),Pt=ft.convert(W.type),Ke;W.isData3DTexture?(L.setTexture3D(W,0),Ke=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),Ke=O.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),Ke=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let is=O.getParameter(O.UNPACK_ROW_LENGTH),It=O.getParameter(O.UNPACK_IMAGE_HEIGHT),bi=O.getParameter(O.UNPACK_SKIP_PIXELS),Kr=O.getParameter(O.UNPACK_SKIP_ROWS),Zn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Vt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Vt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,qe),O.pixelStorei(O.UNPACK_SKIP_ROWS,ht),O.pixelStorei(O.UNPACK_SKIP_IMAGES,pt);let pa=A.isDataArrayTexture||A.isData3DTexture,Gt=W.isDataArrayTexture||W.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let ki=Ne.get(A),ma=Ne.get(W),ri=Ne.get(ki.__renderTarget),Os=Ne.get(ma.__renderTarget);Me.bindFramebuffer(O.READ_FRAMEBUFFER,ri.__webglFramebuffer),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let Hs=0;Hs<$e;Hs++)pa&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(A).__webglTexture,X,pt+Hs),A.isDepthTexture?(Gt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(W).__webglTexture,X,kt+Hs),O.blitFramebuffer(qe,ht,ve,Ue,Ze,wt,ve,Ue,O.DEPTH_BUFFER_BIT,O.NEAREST)):Gt?O.copyTexSubImage3D(Ke,X,Ze,wt,kt+Hs,qe,ht,ve,Ue):O.copyTexSubImage2D(Ke,X,Ze,wt,kt+Hs,qe,ht,ve,Ue);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gt?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ke,X,Ze,wt,kt,ve,Ue,$e,Bn,Pt,Vt.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Ke,X,Ze,wt,kt,ve,Ue,$e,Bn,Vt.data):O.texSubImage3D(Ke,X,Ze,wt,kt,ve,Ue,$e,Bn,Pt,Vt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,X,Ze,wt,ve,Ue,Bn,Pt,Vt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,X,Ze,wt,Vt.width,Vt.height,Bn,Vt.data):O.texSubImage2D(O.TEXTURE_2D,X,Ze,wt,ve,Ue,Bn,Pt,Vt);O.pixelStorei(O.UNPACK_ROW_LENGTH,is),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,It),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bi),O.pixelStorei(O.UNPACK_SKIP_ROWS,Kr),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Zn),X===0&&W.generateMipmaps&&O.generateMipmap(Ke),Me.unbindTexture()},this.copyTextureToTexture3D=function(A,W,Z=null,j=null,X=0){return A.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,A=arguments[2],W=arguments[3],X=arguments[4]||0),ba('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,Z,j,X)},this.initRenderTarget=function(A){Ne.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){b=0,R=0,C=null,Me.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}},Pc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ka=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pd,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new E,js=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ai(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ng=new E,Dg=new At,Ug=new At,yb=new E,Og=new ze,rc=new E,Bu=new Jn,Hg=new ze,Fu=new Ar,Do=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bm,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,rc),this.boundingBox.expandByPoint(rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,rc),this.boundingSphere.expandByPoint(rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bu.copy(this.boundingSphere),Bu.applyMatrix4(s),e.ray.intersectsSphere(Bu)!==!1&&(Hg.copy(s).invert(),Fu.copy(e.ray).applyMatrix4(Hg),!(this.boundingBox!==null&&Fu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yy?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Dg.fromBufferAttribute(s.attributes.skinIndex,e),Ug.fromBufferAttribute(s.attributes.skinWeight,e),Ng.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ug.getComponent(r);if(o!==0){let a=Dg.getComponent(r);Og.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(yb.copy(Ng).applyMatrix4(Og),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ba=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ic=class extends dn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=wn,h=wn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kg=new ze,vb=new ze,Vi=class n{constructor(e=[],t=[]){this.uuid=li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:vb;kg.multiplyMatrices(a,t[r]),kg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ic(t,e,e,ai,Ci);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ba),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Cr=class extends Je{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fo=new ze,Bg=new ze,oc=[],Fg=new _n,Mb=new ze,va=new Xe,Ma=new Jn,fn=class extends Xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Mb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fo),Fg.copy(e.boundingBox).applyMatrix4(fo),this.boundingBox.union(Fg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fo),Ma.copy(e.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fo),Bg.multiplyMatrices(i,fo),va.matrixWorld=Bg,va.raycast(e,oc);for(let o=0,a=oc.length;o<a;o++){let l=oc[o];l.instanceId=r,l.object=this,t.push(l)}oc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ic(new Float32Array(s*this.count),s,this.count,yf,Ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bn=class extends Nn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lc=new E,Nc=new E,zg=new ze,Ea=new Ar,ac=new Jn,zu=new E,Vg=new E,Ks=class extends Lt{constructor(e=new st,t=new bn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Lc.fromBufferAttribute(t,s-1),Nc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Lc.distanceTo(Nc);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;zg.copy(s).invert(),Ea.copy(e.ray).applyMatrix4(zg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),M=h.getX(_+1),v=lc(this,e,Ea,l,m,M);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=lc(this,e,Ea,l,_,p);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=lc(this,e,Ea,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){let _=lc(this,e,Ea,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lc(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Lc.fromBufferAttribute(o,s),Nc.fromBufferAttribute(o,r),t.distanceSqToSegment(Lc,Nc,zu,Vg)>i)return;zu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(zu);if(!(l<e.near||l>e.far))return{distance:l,point:Vg.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Gg=new E,Wg=new E,Qn=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Gg.fromBufferAttribute(t,s),Wg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gg.distanceTo(Wg);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dc=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pr=class extends Nn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xg=new ze,$d=new Ar,cc=new Jn,hc=new E,Uo=class extends Lt{constructor(e=new st,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(s),cc.radius+=r,e.ray.intersectsSphere(cc)===!1)return;Xg.copy(s).invert(),$d.copy(e.ray).applyMatrix4(Xg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let p=c.getX(g);hc.fromBufferAttribute(u,p),Yg(hc,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)hc.fromBufferAttribute(u,g),Yg(hc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yg(n,e,t,i,s,r,o){let a=$d.distanceSqToPoint(n);if(a<t){let l=new E;$d.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends dn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new E,s=[],r=[],o=[],a=new E,l=new ze;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(sn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(sn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fa=class extends ci{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qd=class extends Fa{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sf(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var uc=new E,Vu=new Sf,Gu=new Sf,Wu=new Sf,xs=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new E){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(uc.subVectors(s[0],s[1]).add(s[0]),c=uc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Vu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),Gu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),Wu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Vu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Gu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Wu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Vu.calc(l),Gu.calc(l),Wu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $g(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Eb(n,e){let t=1-n;return t*t*e}function wb(n,e){return 2*(1-n)*n*e}function bb(n,e){return n*n*e}function Pa(n,e,t,i){return Eb(n,e)+wb(n,t)+bb(n,i)}function Tb(n,e){let t=1-n;return t*t*t*e}function Sb(n,e){let t=1-n;return 3*t*t*n*e}function Rb(n,e){return 3*(1-n)*n*n*e}function Ab(n,e){return n*n*n*e}function Ia(n,e,t,i,s){return Tb(n,e)+Sb(n,t)+Rb(n,i)+Ab(n,s)}var Uc=class extends ci{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ia(e,s.x,r.x,o.x,a.x),Ia(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zd=class extends ci{constructor(e=new E,t=new E,i=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ia(e,s.x,r.x,o.x,a.x),Ia(e,s.y,r.y,o.y,a.y),Ia(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oc=class extends ci{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jd=class extends ci{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends ci{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Pa(e,s.x,r.x,o.x),Pa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends ci{constructor(e=new E,t=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Pa(e,s.x,r.x,o.x),Pa(e,s.y,r.y,o.y),Pa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set($g(a,l.x,c.x,h.x,u.x),$g(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:qd,CatmullRomCurve3:xs,CubicBezierCurve:Uc,CubicBezierCurve3:Zd,EllipseCurve:Fa,LineCurve:Oc,LineCurve3:jd,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:kc,SplineCurve:Bc}),Kd=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Fc[s.type]().fromJSON(s))}return this}},zc=class extends Kd{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Oc(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Hc(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Uc(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Bc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Fa(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},za=class n extends st{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=sn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new E,d=new de,f=new E,g=new E,_=new E,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){let v=i+M*h*s,y=Math.sin(v),P=Math.cos(v);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*P,o.push(u.x,u.y,u.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);let R=l[3*b+0]*y,C=l[3*b+1],T=l[3*b+0]*P;c.push(R,C,T)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let y=v+M*e.length,P=y,b=y+e.length,R=y+e.length+1,C=y+1;r.push(P,b,C),r.push(R,C,b)}this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Dn=class n extends st{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new E,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pe=class n extends st{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=i/2,m=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function M(){let y=new E,P=new E,b=0,R=(t-e)/i;for(let C=0;C<=r;C++){let T=[],w=C/r,U=w*(t-e)+e;for(let H=0;H<=s;H++){let B=H/s,Y=B*l+a,k=Math.sin(Y),N=Math.cos(Y);P.x=U*k,P.y=-w*i+p,P.z=U*N,u.push(P.x,P.y,P.z),y.set(k,R,N).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-w),T.push(g++)}_.push(T)}for(let C=0;C<s;C++)for(let T=0;T<r;T++){let w=_[T][C],U=_[T+1][C],H=_[T+1][C+1],B=_[T][C+1];(e>0||T!==0)&&(h.push(w,U,B),b+=3),(t>0||T!==r-1)&&(h.push(U,H,B),b+=3)}c.addGroup(m,b,0),m+=b}function v(y){let P=g,b=new de,R=new E,C=0,T=y===!0?e:t,w=y===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),g++;let U=g;for(let H=0;H<=s;H++){let Y=H/s*l+a,k=Math.cos(Y),N=Math.sin(Y);R.x=T*N,R.y=p*w,R.z=T*k,u.push(R.x,R.y,R.z),d.push(0,w,0),b.x=k*.5+.5,b.y=N*.5*w+.5,f.push(b.x,b.y),g++}for(let H=0;H<s;H++){let B=P+H,Y=U+H;y===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ft=class n extends pe{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vc=class n extends st{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new E,y=new E,P=new E;for(let b=0;b<t.length;b+=3)f(t[b+0],v),f(t[b+1],y),f(t[b+2],P),l(v,y,P,M)}function l(M,v,y,P){let b=P+1,R=[];for(let C=0;C<=b;C++){R[C]=[];let T=M.clone().lerp(y,C/b),w=v.clone().lerp(y,C/b),U=b-C;for(let H=0;H<=U;H++)H===0&&C===b?R[C][H]=T:R[C][H]=T.clone().lerp(w,H/U)}for(let C=0;C<b;C++)for(let T=0;T<2*(b-C)-1;T++){let w=Math.floor(T/2);T%2===0?(d(R[C][w+1]),d(R[C+1][w]),d(R[C][w])):(d(R[C][w+1]),d(R[C+1][w+1]),d(R[C+1][w]))}}function c(M){let v=new E;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let M=new E;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=p(M)/2/Math.PI+.5,P=m(M)/Math.PI+.5;o.push(y,1-P)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],P=o[M+4],b=Math.max(v,y,P),R=Math.min(v,y,P);b>.9&&R<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){let y=M*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let M=new E,v=new E,y=new E,P=new E,b=new de,R=new de,C=new de;for(let T=0,w=0;T<r.length;T+=9,w+=6){M.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),b.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),P.copy(M).add(v).add(y).divideScalar(3);let U=p(P);_(b,w+0,M,U),_(R,w+2,v,U),_(C,w+4,y,U)}}function _(M,v,y,P){P<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=P/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Js=class extends zc{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new zc().fromJSON(s))}return this}},Cb={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=R0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=Db(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Va(r,o,t,a,l,f,0),o}};function R0(n,e,t,i,s){let r,o;if(s===Xb(n,e,t,i)>0)for(r=e;r<t;r+=i)o=qg(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=qg(r,n[r],n[r+1],o);return o&&ih(o,o.next)&&(Wa(o),o=o.next),o}function Ir(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ih(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Wa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Va(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Bb(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Ib(n,i,s,r):Pb(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Wa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Lb(Ir(n),e,t),Va(n,e,t,i,s,r,2)):o===2&&Nb(n,e,t,i,s,r):Va(Ir(n),e,t,i,s,r,1);break}}}function Pb(n){let e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&xo(s,a,r,l,o,c,g.x,g.y)&&Yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ib(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,m=Jd(f,g,e,t,i),M=Jd(_,p,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=m&&y&&y.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&xo(a,h,l,u,c,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&xo(a,h,l,u,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&xo(a,h,l,u,c,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&xo(a,h,l,u,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Lb(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ih(s,r)&&A0(s,i,i.next,r)&&Ga(s,r)&&Ga(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Wa(i),Wa(i.next),i=n=r),i=i.next}while(i!==n);return Ir(i)}function Nb(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vb(o,a)){let l=C0(o,a);o=Ir(o,o.next),l=Ir(l,l.next),Va(o,e,t,i,s,r,0),Va(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Db(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=R0(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(zb(c));for(s.sort(Ub),r=0;r<s.length;r++)t=Ob(s[r],t);return t}function Ub(n,e){return n.x-e.x}function Ob(n,e){let t=Hb(n,e);if(!t)return e;let i=C0(t,n);return Ir(i,i.next),Ir(t,t.next)}function Hb(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&xo(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ga(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&kb(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function kb(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function Bb(n,e,t,i){let s=n;do s.z===0&&(s.z=Jd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fb(s)}function Fb(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Jd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function xo(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Vb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Gb(n,e)&&(Ga(n,e)&&Ga(e,n)&&Wb(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||ih(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ih(n,e){return n.x===e.x&&n.y===e.y}function A0(n,e,t,i){let s=fc(Yt(n,e,t)),r=fc(Yt(n,e,i)),o=fc(Yt(t,i,n)),a=fc(Yt(t,i,e));return!!(s!==r&&o!==a||s===0&&dc(n,t,e)||r===0&&dc(n,i,e)||o===0&&dc(t,n,i)||a===0&&dc(t,e,i))}function dc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function fc(n){return n>0?1:n<0?-1:0}function Gb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&A0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ga(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function Wb(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function C0(n,e){let t=new Qd(n.i,n.x,n.y),i=new Qd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function qg(n,e,t,i){let s=new Qd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xb(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var La=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Zg(e),jg(i,e);let o=e.length;t.forEach(Zg);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,jg(i,t[l]);let a=Cb.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function jg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Lr=class n extends st{constructor(e=new Js([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Yb,v,y=!1,P,b,R,C;m&&(v=m.getSpacedPoints(h),y=!0,d=!1,P=m.computeFrenetFrames(h,!1),b=new E,R=new E,C=new E),d||(p=0,f=0,g=0,_=0);let T=a.extractPoints(c),w=T.shape,U=T.holes;if(!La.isClockWise(w)){w=w.reverse();for(let re=0,ge=U.length;re<ge;re++){let O=U[re];La.isClockWise(O)&&(U[re]=O.reverse())}}let B=La.triangulateShape(w,U),Y=w;for(let re=0,ge=U.length;re<ge;re++){let O=U[re];w=w.concat(O)}function k(re,ge,O){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ge,O)}let N=w.length,V=B.length;function F(re,ge,O){let ke,he,De,Me=re.x-ge.x,tt=re.y-ge.y,Ne=O.x-re.x,L=O.y-re.y,S=Me*Me+tt*tt,$=Me*L-tt*Ne;if(Math.abs($)>Number.EPSILON){let ne=Math.sqrt(S),ce=Math.sqrt(Ne*Ne+L*L),se=ge.x-tt/ne,We=ge.y+Me/ne,Ae=O.x-L/ce,Oe=O.y+Ne/ce,lt=((Ae-se)*L-(Oe-We)*Ne)/(Me*L-tt*Ne);ke=se+Me*lt-re.x,he=We+tt*lt-re.y;let _e=ke*ke+he*he;if(_e<=2)return new de(ke,he);De=Math.sqrt(_e/2)}else{let ne=!1;Me>Number.EPSILON?Ne>Number.EPSILON&&(ne=!0):Me<-Number.EPSILON?Ne<-Number.EPSILON&&(ne=!0):Math.sign(tt)===Math.sign(L)&&(ne=!0),ne?(ke=-tt,he=Me,De=Math.sqrt(S)):(ke=Me,he=tt,De=Math.sqrt(S/2))}return new de(ke/De,he/De)}let K=[];for(let re=0,ge=Y.length,O=ge-1,ke=re+1;re<ge;re++,O++,ke++)O===ge&&(O=0),ke===ge&&(ke=0),K[re]=F(Y[re],Y[O],Y[ke]);let te=[],ye,be=K.concat();for(let re=0,ge=U.length;re<ge;re++){let O=U[re];ye=[];for(let ke=0,he=O.length,De=he-1,Me=ke+1;ke<he;ke++,De++,Me++)De===he&&(De=0),Me===he&&(Me=0),ye[ke]=F(O[ke],O[De],O[Me]);te.push(ye),be=be.concat(ye)}for(let re=0;re<p;re++){let ge=re/p,O=f*Math.cos(ge*Math.PI/2),ke=g*Math.sin(ge*Math.PI/2)+_;for(let he=0,De=Y.length;he<De;he++){let Me=k(Y[he],K[he],ke);fe(Me.x,Me.y,-O)}for(let he=0,De=U.length;he<De;he++){let Me=U[he];ye=te[he];for(let tt=0,Ne=Me.length;tt<Ne;tt++){let L=k(Me[tt],ye[tt],ke);fe(L.x,L.y,-O)}}}let Ve=g+_;for(let re=0;re<N;re++){let ge=d?k(w[re],be[re],Ve):w[re];y?(R.copy(P.normals[0]).multiplyScalar(ge.x),b.copy(P.binormals[0]).multiplyScalar(ge.y),C.copy(v[0]).add(R).add(b),fe(C.x,C.y,C.z)):fe(ge.x,ge.y,0)}for(let re=1;re<=h;re++)for(let ge=0;ge<N;ge++){let O=d?k(w[ge],be[ge],Ve):w[ge];y?(R.copy(P.normals[re]).multiplyScalar(O.x),b.copy(P.binormals[re]).multiplyScalar(O.y),C.copy(v[re]).add(R).add(b),fe(C.x,C.y,C.z)):fe(O.x,O.y,u/h*re)}for(let re=p-1;re>=0;re--){let ge=re/p,O=f*Math.cos(ge*Math.PI/2),ke=g*Math.sin(ge*Math.PI/2)+_;for(let he=0,De=Y.length;he<De;he++){let Me=k(Y[he],K[he],ke);fe(Me.x,Me.y,u+O)}for(let he=0,De=U.length;he<De;he++){let Me=U[he];ye=te[he];for(let tt=0,Ne=Me.length;tt<Ne;tt++){let L=k(Me[tt],ye[tt],ke);y?fe(L.x,L.y+v[h-1].y,v[h-1].x+O):fe(L.x,L.y,u+O)}}}q(),oe();function q(){let re=s.length/3;if(d){let ge=0,O=N*ge;for(let ke=0;ke<V;ke++){let he=B[ke];Ie(he[2]+O,he[1]+O,he[0]+O)}ge=h+p*2,O=N*ge;for(let ke=0;ke<V;ke++){let he=B[ke];Ie(he[0]+O,he[1]+O,he[2]+O)}}else{for(let ge=0;ge<V;ge++){let O=B[ge];Ie(O[2],O[1],O[0])}for(let ge=0;ge<V;ge++){let O=B[ge];Ie(O[0]+N*h,O[1]+N*h,O[2]+N*h)}}i.addGroup(re,s.length/3-re,0)}function oe(){let re=s.length/3,ge=0;Te(Y,ge),ge+=Y.length;for(let O=0,ke=U.length;O<ke;O++){let he=U[O];Te(he,ge),ge+=he.length}i.addGroup(re,s.length/3-re,1)}function Te(re,ge){let O=re.length;for(;--O>=0;){let ke=O,he=O-1;he<0&&(he=re.length-1);for(let De=0,Me=h+p*2;De<Me;De++){let tt=N*De,Ne=N*(De+1),L=ge+ke+tt,S=ge+he+tt,$=ge+he+Ne,ne=ge+ke+Ne;et(L,S,$,ne)}}}function fe(re,ge,O){l.push(re),l.push(ge),l.push(O)}function Ie(re,ge,O){He(re),He(ge),He(O);let ke=s.length/3,he=M.generateTopUV(i,s,ke-3,ke-2,ke-1);dt(he[0]),dt(he[1]),dt(he[2])}function et(re,ge,O,ke){He(re),He(ge),He(ke),He(ge),He(O),He(ke);let he=s.length/3,De=M.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);dt(De[0]),dt(De[1]),dt(De[3]),dt(De[1]),dt(De[2]),dt(De[3])}function He(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function dt(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $b(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fc[s.type]().fromJSON(s)),new n(i,e.options)}},Yb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(d,1-g),new de(_,1-m)]:[new de(a,1-l),new de(h,1-u),new de(f,1-g),new de(p,1-m)]}};function $b(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qs=class n extends Vc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xa=class n extends Vc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Mt=class n extends st{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new E,d=new E,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let M=[],v=m/i,y=0;m===0&&o===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){let b=P/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(b+y,1-v),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let v=h[m][M+1],y=h[m][M],P=h[m+1][M],b=h[m+1][M+1];(m!==0||o>0)&&f.push(v,y,b),(m!==i-1||l<Math.PI)&&f.push(y,P,b)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Tn=class n extends st{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new E,u=new E,d=new E;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ya=class n extends st{constructor(e=new kc(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new E,l=new E,c=new de,h=new E,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function _(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),M(),m()}function p(v){h=e.getPointAt(v/t,h);let y=o.normals[v],P=o.binormals[v];for(let b=0;b<=s;b++){let R=b/s*Math.PI*2,C=Math.sin(R),T=-Math.cos(R);l.x=T*y.x+C*P.x,l.y=T*y.y+C*P.y,l.z=T*y.z+C*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let P=(s+1)*(v-1)+(y-1),b=(s+1)*v+(y-1),R=(s+1)*v+y,C=(s+1)*(v-1)+y;g.push(P,b,C),g.push(b,R,C)}}function M(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Gi=class extends Nn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ei=class extends Gi{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function pc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Zb(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Kg(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function P0(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var er=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ef=class extends er{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mo,endingEnd:mo}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case go:r=e,a=2*t-i;break;case vc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case go:o=e,l=2*i-t;break;case vc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,M=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*_+.5*g,y=f*p-f*_;for(let P=0;P!==a;++P)r[P]=m*o[h+P]+M*o[c+P]+v*o[l+P]+y*o[u+P];return r}},Gc=class extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},tf=class extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pc(t,this.TimeBufferType),this.values=pc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pc(e.times,Array),values:pc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ef(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Co:t=this.InterpolantFactoryMethodLinear;break;case du:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===du,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Co;var tr=class extends hi{constructor(e,t,i){super(e,t,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Ao;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends hi{};Wc.prototype.ValueTypeName="color";var ys=class extends hi{};ys.prototype.ValueTypeName="number";var nf=class extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ee.slerpFlat(r,0,o,c-a,o,c,l);return r}},vs=class extends hi{InterpolantFactoryMethodLinear(e){return new nf(this.times,this.values,this.getValueSize(),e)}};vs.prototype.ValueTypeName="quaternion";vs.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends hi{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Ao;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends hi{};Ms.prototype.ValueTypeName="vector";var Ho=class{constructor(e="",t=-1,i=[],s=wf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=li(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Kb(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(hi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Zb(l);l=Kg(l,1,h),c=Kg(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ys(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,g,_){if(f.length!==0){let p=[],m=[];P0(f,p,m,g),p.length!==0&&_.push(new u(d,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let p=[],m=[];for(let M=0;M!==d[g].morphTargets.length;++M){let v=d[g];p.push(v.time),m.push(v.morphTarget===_?1:0)}s.push(new ys(".morphTargetInfluence["+_+"]",p,m))}l=f.length*o}else{let f=".bones["+t[u].name+"]";i(Ms,f+".position",d,"pos",s),i(vs,f+".quaternion",d,"rot",s),i(Ms,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function jb(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ys;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return Wc;case"quaternion":return vs;case"bool":case"boolean":return tr;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Kb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=jb(n.type);if(n.times===void 0){let t=[],i=[];P0(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Xs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},sf=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Jb=new sf,Es=class{constructor(e){this.manager=e!==void 0?e:Jb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},rf=class extends Error{constructor(e,t){super(e),this.response=t}},$a=class extends Es{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Xs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:i,onError:s});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=cs[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,p=new ReadableStream({start(m){M();function M(){u.read().then(({done:v,value:y})=>{if(v)m.close();else{_+=y.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let b=0,R=h.length;b<R;b++){let C=h[b];C.onProgress&&C.onProgress(P)}m.enqueue(y),M()}},v=>{m.error(v)})}}});return new Response(p)}else throw new rf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Xs.add(e,c);let h=cs[e];delete cs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=cs[e];if(h===void 0)throw this.manager.itemError(e),c;delete cs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var qa=class extends Es{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ua("img");function l(){h(),Xs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Xc=class extends Es{constructor(e){super(e)}load(e,t,i,s){let r=new dn,o=new qa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ko=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yc=class extends ko{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xu=new ze,Jg=new E,Qg=new E,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jg),Qg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qg),t.updateMatrixWorld(),Xu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},of=class extends Za{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Po*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$c=class extends ko{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new of}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},e0=new ze,wa=new E,Yu=new E,af=class extends Za{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),i.position.copy(wa),Yu.copy(i.position),Yu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Yu),i.updateMatrixWorld(),s.makeTranslation(-wa.x,-wa.y,-wa.z),e0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(e0)}},nn=class extends ko{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new af}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},lf=class extends Za{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new lf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ir=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qc=class extends Es{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Xs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Xs.add(e,l),r.manager.itemStart(e)}};var Zc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=t0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=t0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function t0(){return performance.now()}var cf=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Ee.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Ee.multiplyQuaternionsFlat(e,o,e,t,e,i),Ee.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},Rf="\\[\\]\\.:\\/",Qb=new RegExp("["+Rf+"]","g"),Af="[^"+Rf+"]",eT="[^"+Rf.replace("\\.","")+"]",tT=/((?:WC+[\/:])*)/.source.replace("WC",Af),nT=/(WCOD+)?/.source.replace("WCOD",eT),iT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Af),sT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Af),rT=new RegExp("^"+tT+nT+iT+sT+"$"),oT=["material","materials","bones","map"],hf=class{constructor(e,t,i){let s=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qb,"")}static parseTrackName(e){let t=rT.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);oT.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=hf;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uf=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:mo,endingEnd:mo};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=qy,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case jy:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case wf:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Zy;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===$y){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=go,s.endingEnd=go):(e?s.endingStart=this.zeroSlopeAtStart?go:mo:s.endingStart=vc,t?s.endingEnd=this.zeroSlopeAtEnd?go:mo:s.endingEnd=vc)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},aT=new Float32Array(1),sr=class extends gs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;g=new cf(Ht.create(i,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Gc(new Float32Array(2),new Float32Array(2),1,aT),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Ho.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=wf),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new uf(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Ho.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var ja=class{constructor(e,t,i,s,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=s,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},n0=new ze,jc=class{constructor(e,t,i=0,s=1/0){this.ray=new Ar(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return n0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(n0),this}intersectObject(e,t=!0,i=[]){return df(e,this,i,t),i.sort(i0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)df(e[s],this,i,t);return i.sort(i0),i}};function i0(n,e){return n.distance-e.distance}function df(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)df(r[o],e,t,!0)}}var Kc=class extends Qn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new st;s.setAttribute("position",new ut(t,3)),s.setAttribute("color",new ut(i,3));let r=new bn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){let s=new Re,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function ui(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new st,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=I0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=I0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function I0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Je(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Cf(n,e){if(e===g0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ja||e===Qc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ja)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var sh=class extends Es{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Of(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new jf(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ir.extractUrlBase(e);o=ir.resolveURL(c,this.path)}else o=ir.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new $a(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===O0){try{o[xt.KHR_BINARY_GLTF]=new Kf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new sp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case xt.KHR_MATERIALS_UNLIT:o[u]=new Df;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Jf(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[u]=new Qf;break;case xt.KHR_MESH_QUANTIZATION:o[u]=new ep;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function lT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nf=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Sn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Nr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new nn(h),c.distance=u;break;case"spot":c=new $c(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ws(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Df=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Et}extendParams(e,t,i){let s=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Zt))}return Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Of=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},kf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Zt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ff=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Sn),Promise.all(r)}},Vf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Gf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Sn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Zt)),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Xf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ei}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},$f=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},qf=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zf=class{constructor(e){this.name=xt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},jf=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new ze,p=new E,m=new Ee,M=new E(1,1,1),v=new fn(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&M.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,_.compose(p,m,M));for(let y in l)if(y==="_COLOR_0"){let P=l[y];v.instanceColor=new Cr(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Lt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},O0="glTF",el=12,L0={JSON:1313821514,BIN:5130562},Kf=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,el),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==O0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-el,r=new DataView(e,el),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===L0.JSON){let c=new Uint8Array(e,el+o,a);this.content=i.decode(c)}else if(l===L0.BIN){let c=el+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=np[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=np[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],f=Fo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}u(f)},a,c,Sn,d)})})}},Qf=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ep=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},rh=class extends er{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,p=-2*f+3*d,m=f-d,M=1-p,v=m-d+u;for(let y=0;y!==a;y++){let P=o[_+y+a],b=o[_+y+l]*h,R=o[g+y+a],C=o[g+y]*h;r[y]=M*P+v*b+p*R+m*C}return r}},cT=new Ee,tp=class extends rh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return cT.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},N0={9728:wn,9729:Fn,9984:mf,9985:Sa,9986:po,9987:Fi},D0={33071:ds,33648:Na,10497:Pi},Pf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},np={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hT={CUBICSPLINE:void 0,LINEAR:Co,STEP:Ao},If={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uT(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Gi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),n.DefaultMaterial}function Dr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ws(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dT(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function fT(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pT(n){let e,t=n.extensions&&n.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lf(t.attributes):e=n.indices+":"+Lf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Lf(n.targets[i]);return e}function Lf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function ip(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gT=new ze,sp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Xc(this.options.manager):this.textureLoader=new qc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $a(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Dr(r,a,s),ws(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(ir.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Pf[s.type],a=Fo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Je(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Pf[s.type],c=Fo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,p;if(f&&f!==u){let m=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(M);v||(_=new c(a,m*f,s.count*f/h),v=new Zs(_,f/h),t.cache.add(M,v)),p=new js(v,l,d%f/h,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),p=new Je(_,l,g);if(s.sparse!==void 0){let m=Pf.SCALAR,M=Fo[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,P=new M(o[1],v,s.sparse.count*m),b=new c(o[2],y,s.sparse.count*l);a!==null&&(p=new Je(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,C=P.length;R<C;R++){let T=P[R];if(p.setX(T,b[R*l]),l>=2&&p.setY(T,b[R*l+1]),l>=3&&p.setZ(T,b[R*l+2]),l>=4&&p.setW(T,b[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=N0[d.magFilter]||Fn,h.minFilter=N0[d.minFilter]||Fi,h.wrapS=D0[d.wrapS]||Pi,h.wrapT=D0[d.wrapT]||Pi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wn&&h.minFilter!==Fn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let p=new dn(_);p.needsUpdate=!0,d(p)}),t.load(ir.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ws(u,o),u.userData.mimeType=o.mimeType||mT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Pr,Nn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new bn,Nn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Gi}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){let u=s[xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Sn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gt);let h=r.alphaMode||If.OPAQUE;if(h===If.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===If.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Et&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Et&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Et){let u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],Sn)}return r.emissiveTexture!==void 0&&o!==Et&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Zt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ws(u,r),t.associations.set(u,{materials:e}),r.extensions&&Dr(s,u,r),u})}createUniqueName(e){let t=Ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return U0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=pT(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=U0(new st,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?uT(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],p=o[f],m,M=c[f];if(p.mode===di.TRIANGLES||p.mode===di.TRIANGLE_STRIP||p.mode===di.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Do(_,M):new Xe(_,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===di.TRIANGLE_STRIP?m.geometry=Cf(m.geometry,Qc):p.mode===di.TRIANGLE_FAN&&(m.geometry=Cf(m.geometry,Ja));else if(p.mode===di.LINES)m=new Qn(_,M);else if(p.mode===di.LINE_STRIP)m=new Ks(_,M);else if(p.mode===di.LINE_LOOP)m=new Dc(_,M);else if(p.mode===di.POINTS)m=new Uo(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&fT(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ws(m,r),p.extensions&&Dr(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Dr(s,u[0],r),u[0];let d=new ue;r.extensions&&Dr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new en(_t.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Lo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ws(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new ze;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Vi(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let M=0,v=d.length;M<v;M++){let y=d[M],P=f[M],b=g[M],R=_[M],C=p[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let T=i._createAnimationTracks(y,P,b,R,C);if(T)for(let w=0;w<T.length;w++)m.push(T[w])}return new Ho(r,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,gT)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ba:c.length>1?h=new ue:c.length===1?h=c[0]:h=new Lt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ws(h,r),r.extensions&&Dr(i,h,r),r.matrix!==void 0){let u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new ue;i.name&&(r.name=s.createUniqueName(i.name)),ws(r,i),i.extensions&&Dr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Nn||d instanceof dn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];rr[r.path]===rr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(rr[r.path]){case rr.weights:c=ys;break;case rr.rotation:c=vs;break;case rr.position:case rr.scale:c=Ms;break;default:i.itemSize===1?c=ys:c=Ms;break}let h=s.interpolation!==void 0?hT[s.interpolation]:Co,u=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+rr[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=ip(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof vs?tp:rh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _T(n,e,t){let i=e.attributes,s=new _n;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){let h=ip(Fo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new E,l=new E;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=ip(Fo[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function U0(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=np[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return vt.workingColorSpace!==Sn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),ws(n,e),_T(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?dT(n,e.targets,t):n})}var tl=new E;function fi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;tl.copy(e),tl[i]=0,tl.normalize();let c=.5*o/(o+a),h=1-tl.angleTo(n)/l;return Math.sign(tl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var oh=class extends Ii{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new E,l=new E,c=new E(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new E,_=.5/s;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*r,h[p+1]=c.y*Math.sign(a.y)+l.y*r,h[p+2]=c.z*Math.sign(a.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/f)){case 0:g.set(1,0,0),d[m+0]=fi(g,l,"z","y",r,i),d[m+1]=1-fi(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),d[m+0]=1-fi(g,l,"z","y",r,i),d[m+1]=1-fi(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),d[m+0]=1-fi(g,l,"x","z",r,e),d[m+1]=fi(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[m+0]=1-fi(g,l,"x","z",r,e),d[m+1]=1-fi(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[m+0]=1-fi(g,l,"x","y",r,e),d[m+1]=1-fi(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),d[m+0]=fi(g,l,"x","y",r,e),d[m+1]=1-fi(g,l,"y","x",r,t);break}}};var zo=class n extends Xe{constructor(){let e=n.SkyShader,t=new zn({name:e.name,uniforms:Qa.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:tn,depthWrite:!1});super(new Ii(1,1,1),t),this.isSky=!0}};zo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new E},up:{value:new E(0,1,0)}},vertexShader:`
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

		}`};function rp(n){let e=new Map,t=new Map,i=n.clone();return H0(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function H0(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)H0(n.children[i],e.children[i],t)}var ah=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),bt=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),k0=class extends Lt{constructor(n){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${n}`,this.expressionName=n,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(n){this._binds.push(n)}deleteBind(n){let e=this._binds.indexOf(n);e>=0&&this._binds.splice(e,1)}applyWeight(n){var e;let t=this.outputWeight;t*=(e=n?.multiplier)!=null?e:1,this.isBinary&&t<1&&(t=0),this._binds.forEach(i=>i.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(n=>n.clearAppliedWeight())}};function b_(n,e,t){var i,s;let r=n.parser.json,o=(i=r.nodes)==null?void 0:i[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let a=o.mesh;if(a==null)return null;let l=(s=r.meshes)==null?void 0:s[a];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,h=[];return t.traverse(u=>{h.length<c&&u.isMesh&&h.push(u)}),h}function B0(n,e){return bt(this,null,function*(){let t=yield n.parser.getDependency("node",e);return b_(n,e,t)})}function F0(n){return bt(this,null,function*(){let e=yield n.parser.getDependencies("node"),t=new Map;return e.forEach((i,s)=>{let r=b_(n,s,i);r!=null&&t.set(s,r)}),t})}var Ep={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};function T_(n){return Math.max(Math.min(n,1),0)}var z0=class S_{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(Ep));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)&&(e[i]=s)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(Ep));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)||(e[i]=s)}),e}copy(e){return this._expressions.concat().forEach(i=>{this.unregisterExpression(i)}),e._expressions.forEach(i=>{this.registerExpression(i)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new S_().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;let i=this.getExpression(e);return(t=i?.weight)!=null?t:null}setValue(e,t){let i=this.getExpression(e);i&&(i.weight=T_(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let i=1,s=t.expressionName;this.blinkExpressionNames.indexOf(s)!==-1&&(i*=e.blink),this.lookAtExpressionNames.indexOf(s)!==-1&&(i*=e.lookAt),this.mouthExpressionNames.indexOf(s)!==-1&&(i*=e.mouth),t.applyWeight({multiplier:i})})}_calculateWeightMultipliers(){let e=1,t=1,i=1;return this._expressions.forEach(s=>{e-=s.overrideBlinkAmount,t-=s.overrideLookAtAmount,i-=s.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),i=Math.max(0,i),{blink:e,lookAt:t,mouth:i}}},nl={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},yT={_Color:nl.Color,_EmissionColor:nl.EmissionColor,_ShadeColor:nl.ShadeColor,_RimColor:nl.RimColor,_OutlineColor:nl.OutlineColor},vT=new Re,R_=class A_{constructor({material:e,type:t,targetValue:i,targetAlpha:s}){this.material=e,this.type=t,this.targetValue=i,this.targetAlpha=s??1;let r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){let{color:t,alpha:i}=this._state;if(t!=null){let{propertyName:s,deltaValue:r}=t,o=this.material[s];o?.add(vT.copy(r).multiplyScalar(e))}if(i!=null){let{propertyName:s,deltaValue:r}=i;this.material[s]!=null&&(this.material[s]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:i,initialValue:s}=e,r=this.material[i];r?.copy(s)}if(t!=null){let{propertyName:i,initialValue:s}=t;this.material[i]!=null&&(this.material[i]=s)}}_initColorBindState(){var e,t,i;let{material:s,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[0])!=null?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;let h=s[l].clone(),u=new Re(o.r-h.r,o.g-h.g,o.b-h.b);return{propertyName:l,initialValue:h,deltaValue:u}}_initAlphaBindState(){var e,t,i;let{material:s,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[1])!=null?t:null;if(l==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=s[l],h=o-c;return{propertyName:l,initialValue:c,deltaValue:h}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(A_._propertyNameMapMap).find(([i])=>this.material[i]===!0))==null?void 0:e[1])!=null?t:null}};R_._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};var V0=R_,_h=class{constructor({primitives:n,index:e,weight:t}){this.primitives=n,this.index=e,this.weight=t}applyWeight(n){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*n)})}clearAppliedWeight(){this.primitives.forEach(n=>{var e;((e=n.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(n.morphTargetInfluences[this.index]=0)})}},G0=new de,C_=class P_{constructor({material:e,scale:t,offset:i}){var s,r;this.material=e,this.scale=t,this.offset=i;let o=(s=Object.entries(P_._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:s[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var l;let c=(l=e[a])==null?void 0:l.clone();if(!c)return null;e[a]=c;let h=c.offset.clone(),u=c.repeat.clone(),d=i.clone().sub(h),f=t.clone().sub(u);this._properties.push({name:a,initialOffset:h,deltaOffset:d,initialScale:u,deltaScale:f})}))}applyWeight(e){this._properties.forEach(t=>{let i=this.material[t.name];i!==void 0&&(i.offset.add(G0.copy(t.deltaOffset).multiplyScalar(e)),i.repeat.add(G0.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};C_._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};var W0=C_,MT=new Set(["1.0","1.0-beta"]),I_=class L_{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return bt(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return bt(this,null,function*(){let t=yield this._v1Import(e);if(t)return t;let i=yield this._v0Import(e);return i||null})}_v1Import(e){return bt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!MT.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.expressions;if(!l)return null;let c=new Set(Object.values(Ep)),h=new Map;l.preset!=null&&Object.entries(l.preset).forEach(([d,f])=>{if(f!=null){if(!c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${d}" detected. Ignoring the expression`);return}h.set(d,f)}}),l.custom!=null&&Object.entries(l.custom).forEach(([d,f])=>{if(c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${d}". Ignoring the expression`);return}h.set(d,f)});let u=new z0;return yield Promise.all(Array.from(h.entries()).map(d=>bt(this,[d],function*([f,g]){var _,p,m,M,v,y,P;let b=new k0(f);if(e.scene.add(b),b.isBinary=(_=g.isBinary)!=null?_:!1,b.overrideBlink=(p=g.overrideBlink)!=null?p:"none",b.overrideLookAt=(m=g.overrideLookAt)!=null?m:"none",b.overrideMouth=(M=g.overrideMouth)!=null?M:"none",(v=g.morphTargetBinds)==null||v.forEach(R=>bt(this,null,function*(){var C;if(R.node===void 0||R.index===void 0)return;let T=yield B0(e,R.node),w=R.index;if(!T.every(U=>Array.isArray(U.morphTargetInfluences)&&w<U.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${g.name} attempts to index morph #${w} but not found.`);return}b.addBind(new _h({primitives:T,index:w,weight:(C=R.weight)!=null?C:1}))})),g.materialColorBinds||g.textureTransformBinds){let R=[];e.scene.traverse(C=>{let T=C.material;T&&(Array.isArray(T)?R.push(...T):R.push(T))}),(y=g.materialColorBinds)==null||y.forEach(C=>bt(this,null,function*(){R.filter(w=>{var U;let H=(U=this.parser.associations.get(w))==null?void 0:U.materials;return C.material===H}).forEach(w=>{b.addBind(new V0({material:w,type:C.type,targetValue:new Re().fromArray(C.targetValue),targetAlpha:C.targetValue[3]}))})})),(P=g.textureTransformBinds)==null||P.forEach(C=>bt(this,null,function*(){R.filter(w=>{var U;let H=(U=this.parser.associations.get(w))==null?void 0:U.materials;return C.material===H}).forEach(w=>{var U,H;b.addBind(new W0({material:w,offset:new de().fromArray((U=C.offset)!=null?U:[0,0]),scale:new de().fromArray((H=C.scale)!=null?H:[1,1])}))})}))}u.registerExpression(b)}))),u})}_v0Import(e){return bt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.blendShapeMaster;if(!r)return null;let o=new z0,a=r.blendShapeGroups;if(!a)return o;let l=new Set;return yield Promise.all(a.map(c=>bt(this,null,function*(){var h;let u=c.presetName,d=u!=null&&L_.v0v1PresetNameMap[u]||null,f=d??c.name;if(f==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(f)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${u} has duplicated entries. Ignoring the expression`);return}l.add(f);let g=new k0(f);e.scene.add(g),g.isBinary=(h=c.isBinary)!=null?h:!1,c.binds&&c.binds.forEach(p=>bt(this,null,function*(){var m;if(p.mesh===void 0||p.index===void 0)return;let M=[];if((m=i.nodes)==null||m.forEach((y,P)=>{y.mesh===p.mesh&&M.push(P)}),M.length===0){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to bind a morph target to the mesh #${p.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let v=p.index;yield Promise.all(M.map(y=>bt(this,null,function*(){var P;let b=yield B0(e,y);if(!b.every(R=>Array.isArray(R.morphTargetInfluences)&&v<R.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${v}th morph but not found.`);return}g.addBind(new _h({primitives:b,index:v,weight:.01*((P=p.weight)!=null?P:100)}))})))}));let _=c.materialValues;_&&_.length!==0&&_.forEach(p=>{if(p.materialName===void 0||p.propertyName===void 0||p.targetValue===void 0)return;let m=[];e.scene.traverse(v=>{if(v.material){let y=v.material;Array.isArray(y)?m.push(...y.filter(P=>(P.name===p.materialName||P.name===p.materialName+" (Outline)")&&m.indexOf(P)===-1)):y.name===p.materialName&&m.indexOf(y)===-1&&m.push(y)}});let M=p.propertyName;m.forEach(v=>{if(M==="_MainTex_ST"){let P=new de(p.targetValue[0],p.targetValue[1]),b=new de(p.targetValue[2],p.targetValue[3]);b.y=1-b.y-P.y,g.addBind(new W0({material:v,scale:P,offset:b}));return}let y=yT[M];if(y){g.addBind(new V0({material:v,type:y,targetValue:new Re().fromArray(p.targetValue),targetAlpha:p.targetValue[3]}));return}console.warn(M+" is not supported")})}),o.registerExpression(g)}))),o})}};I_.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};var ET=I_;var Ap=class Xo{constructor(e,t){this._firstPersonOnlyLayer=Xo.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=Xo.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new Xo(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=Xo.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=Xo.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(i=>{i.meshes.forEach(s=>{i.type==="firstPersonOnly"?(s.layers.set(this._firstPersonOnlyLayer),s.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):i.type==="thirdPersonOnly"?(s.layers.set(this._thirdPersonOnlyLayer),s.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):i.type==="auto"&&this._createHeadlessModel(s)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,i,s){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){let a=e[o],l=e[o+1],c=e[o+2],h=t[a],u=i[a];if(h[0]>0&&s.includes(u[0])||h[1]>0&&s.includes(u[1])||h[2]>0&&s.includes(u[2])||h[3]>0&&s.includes(u[3]))continue;let d=t[l],f=i[l];if(d[0]>0&&s.includes(f[0])||d[1]>0&&s.includes(f[1])||d[2]>0&&s.includes(f[2])||d[3]>0&&s.includes(f[3]))continue;let g=t[c],_=i[c];g[0]>0&&s.includes(_[0])||g[1]>0&&s.includes(_[1])||g[2]>0&&s.includes(_[2])||g[3]>0&&s.includes(_[3])||(e[r++]=a,e[r++]=l,e[r++]=c)}return r}_createErasedMesh(e,t){let i=new Do(e.geometry.clone(),e.material);i.name=`${e.name}(erase)`,i.frustumCulled=e.frustumCulled,i.layers.set(this._firstPersonOnlyLayer);let s=i.geometry,r=s.getAttribute("skinIndex"),o=r instanceof ja?[]:r.array,a=[];for(let _=0;_<o.length;_+=4)a.push([o[_],o[_+1],o[_+2],o[_+3]]);let l=s.getAttribute("skinWeight"),c=l instanceof ja?[]:l.array,h=[];for(let _=0;_<c.length;_+=4)h.push([c[_],c[_+1],c[_+2],c[_+3]]);let u=s.getIndex();if(!u)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(u.array),f=this._excludeTriangles(d,h,a,t),g=[];for(let _=0;_<f;_++)g[_]=d[_];return s.setIndex(g),e.onBeforeRender&&(i.onBeforeRender=e.onBeforeRender),i.bind(new Vi(e.skeleton.bones,e.skeleton.boneInverses),new ze),i}_createHeadlessModelForSkinnedMesh(e,t){let i=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&i.push(o)}),!i.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let s=this._createErasedMesh(t,i);e.add(s)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new ue;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(i=>i.type==="SkinnedMesh").forEach(i=>{let s=i;this._createHeadlessModelForSkinnedMesh(t,s)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};Ap.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;Ap.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var X0=Ap,wT=new Set(["1.0","1.0-beta"]),bT=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(n){this.parser=n}afterRoot(n){return bt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e!==null){if(e===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");n.userData.vrmFirstPerson=yield this._import(n,e)}})}_import(n,e){return bt(this,null,function*(){if(e==null)return null;let t=yield this._v1Import(n,e);if(t)return t;let i=yield this._v0Import(n,e);return i||null})}_v1Import(n,e){return bt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!wT.has(a))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.firstPerson,c=[],h=yield F0(n);return Array.from(h.entries()).forEach(([u,d])=>{var f,g;let _=(f=l?.meshAnnotations)==null?void 0:f.find(p=>p.node===u);c.push({meshes:d,type:(g=_?.type)!=null?g:"auto"})}),new X0(e,c)})}_v0Import(n,e){return bt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.firstPerson;if(!r)return null;let o=[],a=yield F0(n);return Array.from(a.entries()).forEach(([l,c])=>{let h=i.nodes[l],u=r.meshAnnotations?r.meshAnnotations.find(d=>d.mesh===h.mesh):void 0;o.push({meshes:c,type:this._convertV0FlagToV1Type(u?.firstPersonFlag)})}),new X0(e,o)})}_convertV0FlagToV1Type(n){return n==="FirstPersonOnly"?"firstPersonOnly":n==="ThirdPersonOnly"?"thirdPersonOnly":n==="Both"?"both":"auto"}};var Y0=new E,$0=new E,TT=new Ee,q0=class extends ue{constructor(n){super(),this.vrmHumanoid=n,this._boneAxesMap=new Map,Object.values(n.humanBones).forEach(e=>{let t=new Kc(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(n=>{n.geometry.dispose(),n.material.dispose()})}updateMatrixWorld(n){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(Y0,TT,$0);let i=Y0.set(.1,.1,.1).divide($0);t.matrix.copy(e.node.matrixWorld).scale(i)}),super.updateMatrixWorld(n)}},op=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"];var ST={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"};function N_(n){return n.invert?n.invert():n.inverse(),n}var Ur=new E,Or=new Ee,wp=class{constructor(n){this.humanBones=n,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);i&&(Ur.copy(i.position),Or.copy(i.quaternion),n[t]={position:Ur.toArray(),rotation:Or.toArray()})}),n}getPose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);if(!i)return;Ur.set(0,0,0),Or.identity();let s=this.restPose[t];s?.position&&Ur.fromArray(s.position).negate(),s?.rotation&&N_(Or.fromArray(s.rotation)),Ur.add(i.position),Or.premultiply(i.quaternion),n[t]={position:Ur.toArray(),rotation:Or.toArray()}}),n}setPose(n){Object.entries(n).forEach(([e,t])=>{let i=e,s=this.getBoneNode(i);if(!s)return;let r=this.restPose[i];r&&(t?.position&&(s.position.fromArray(t.position),r.position&&s.position.add(Ur.fromArray(r.position))),t?.rotation&&(s.quaternion.fromArray(t.rotation),r.rotation&&s.quaternion.multiply(Or.fromArray(r.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([n,e])=>{let t=this.getBoneNode(n);t&&(e?.position&&t.position.fromArray(e.position),e?.rotation&&t.quaternion.fromArray(e.rotation))})}getBone(n){var e;return(e=this.humanBones[n])!=null?e:void 0}getBoneNode(n){var e,t;return(t=(e=this.humanBones[n])==null?void 0:e.node)!=null?t:null}},ap=new E,RT=new Ee,AT=new E,Z0=class D_ extends wp{static _setupTransforms(e){let t=new Lt;t.name="VRMHumanoidRig";let i={},s={},r={},o={};op.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=new E,d=new Ee;h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(u,d,ap),i[l]=u,s[l]=d,r[l]=h.quaternion.clone();let f=new Ee;(c=h.parent)==null||c.matrixWorld.decompose(ap,f,ap),o[l]=f}});let a={};return op.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=i[l],d=l,f;for(;f==null&&(d=ST[d],d!=null);)f=i[d];let g=new Lt;g.name="Normalized_"+h.name,(d?(c=a[d])==null?void 0:c.node:t).add(g),g.position.copy(u),f&&g.position.sub(f),a[l]={node:g}}}),{rigBones:a,root:t,parentWorldRotations:o,boneRotations:r}}constructor(e){let{rigBones:t,root:i,parentWorldRotations:s,boneRotations:r}=D_._setupTransforms(e);super(t),this.original=e,this.root=i,this._parentWorldRotations=s,this._boneRotations=r}update(){op.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let i=this.getBoneNode(e),s=this._parentWorldRotations[e],r=RT.copy(s).invert(),o=this._boneRotations[e];if(t.quaternion.copy(i.quaternion).multiply(s).premultiply(r).multiply(o),e==="hips"){let a=i.getWorldPosition(AT);t.parent.updateWorldMatrix(!0,!1);let l=t.parent.matrixWorld,c=a.applyMatrix4(l.invert());t.position.copy(c)}}})}},j0=class U_{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){var i;this.autoUpdateHumanBones=(i=t?.autoUpdateHumanBones)!=null?i:!0,this._rawHumanBones=new wp(e),this._normalizedHumanBones=new Z0(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new wp(e.humanBones),this._normalizedHumanBones=new Z0(this._rawHumanBones),this}clone(){return new U_(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},CT={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},PT=new Set(["1.0","1.0-beta"]),K0={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},IT=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e?.helperRoot,this.autoUpdateHumanBones=e?.autoUpdateHumanBones}afterRoot(n){return bt(this,null,function*(){n.userData.vrmHumanoid=yield this._import(n)})}_import(n){return bt(this,null,function*(){let e=yield this._v1Import(n);if(e)return e;let t=yield this._v0Import(n);return t||null})}_v1Import(n){return bt(this,null,function*(){var e,t;let i=this.parser.json;if(!(((e=i.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let r=(t=i.extensions)==null?void 0:t.VRMC_vrm;if(!r)return null;let o=r.specVersion;if(!PT.has(o))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${o}"`),null;let a=r.humanoid;if(!a)return null;let l=a.humanBones.leftThumbIntermediate!=null||a.humanBones.rightThumbIntermediate!=null,c={};a.humanBones!=null&&(yield Promise.all(Object.entries(a.humanBones).map(u=>bt(this,[u],function*([d,f]){let g=d,_=f.node;if(l){let m=K0[g];m!=null&&(g=m)}let p=yield this.parser.getDependency("node",_);if(p==null){console.warn(`A glTF node bound to the humanoid bone ${g} (index = ${_}) does not exist`);return}c[g]={node:p}}))));let h=new j0(this._ensureRequiredBonesExist(c),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(h.normalizedHumanBonesRoot),this.helperRoot){let u=new q0(h);this.helperRoot.add(u),u.renderOrder=this.helperRoot.renderOrder}return h})}_v0Import(n){return bt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.humanoid;if(!s)return null;let r={};s.humanBones!=null&&(yield Promise.all(s.humanBones.map(a=>bt(this,null,function*(){let l=a.bone,c=a.node;if(l==null||c==null)return;if(c<0){console.warn(`A glTF node index for the humanoid bone ${l} is negative (${c}), ignoring this bone.`);return}let h=yield this.parser.getDependency("node",c);if(h==null){console.warn(`A glTF node bound to the humanoid bone ${l} (index = ${c}) does not exist`);return}let u=K0[l],d=u??l;if(r[d]!=null){console.warn(`Multiple bone entries for ${d} detected (index = ${c}), ignoring duplicated entries.`);return}r[d]={node:h}}))));let o=new j0(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(o.normalizedHumanBonesRoot),this.helperRoot){let a=new q0(o);this.helperRoot.add(a),a.renderOrder=this.helperRoot.renderOrder}return o})}_ensureRequiredBonesExist(n){let e=Object.values(CT).filter(t=>n[t]==null);if(e.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${e.join(", ")}`);return n}},J0=class extends st{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new Je(new Float32Array(195),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Je(new Uint16Array(189),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,n=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let n=0;n<64;n++){let e=n/63*this._currentTheta;this._attrPos.setXYZ(n+1,this._currentRadius*Math.sin(e),0,this._currentRadius*Math.cos(e))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<63;n++)this._attrIndex.setXYZ(n*3,0,n+1,n+2);this._attrIndex.needsUpdate=!0}},LT=class extends st{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new E,this._currentTail=new E,this._attrPos=new Je(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Je(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},lh=new Ee,Q0=new Ee,il=new E,e_=new E,t_=Math.sqrt(2)/2,NT=new Ee(0,0,-t_,t_),DT=new E(0,1,0),UT=class extends ue{constructor(n){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=n;{let e=new J0;e.radius=.5;let t=new Et({color:65280,transparent:!0,opacity:.5,side:gt,depthTest:!1,depthWrite:!1});this._meshPitch=new Xe(e,t),this.add(this._meshPitch)}{let e=new J0;e.radius=.5;let t=new Et({color:16711680,transparent:!0,opacity:.5,side:gt,depthTest:!1,depthWrite:!1});this._meshYaw=new Xe(e,t),this.add(this._meshYaw)}{let e=new LT;e.radius=.1;let t=new bn({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new Qn(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(n){let e=_t.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=e,this._meshYaw.geometry.update();let t=_t.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=t,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(il),this.vrmLookAt.getLookAtWorldQuaternion(lh),lh.multiply(this.vrmLookAt.getFaceFrontQuaternion(Q0)),this._meshYaw.position.copy(il),this._meshYaw.quaternion.copy(lh),this._meshPitch.position.copy(il),this._meshPitch.quaternion.copy(lh),this._meshPitch.quaternion.multiply(Q0.setFromAxisAngle(DT,e)),this._meshPitch.quaternion.multiply(NT);let{target:i,autoUpdate:s}=this.vrmLookAt;i!=null&&s&&(i.getWorldPosition(e_).sub(il),this._lineTarget.geometry.tail.copy(e_),this._lineTarget.geometry.update(),this._lineTarget.position.copy(il)),super.updateMatrixWorld(n)}},OT=new E,HT=new E;function bp(n,e){return n.matrixWorld.decompose(OT,e,HT),e}function dh(n){return[Math.atan2(-n.z,n.x),Math.atan2(n.y,Math.sqrt(n.x*n.x+n.z*n.z))]}function n_(n){let e=Math.round(n/2/Math.PI);return n-2*Math.PI*e}var i_=new E(0,0,1),kT=new E,BT=new E,FT=new E,zT=new Ee,lp=new Ee,s_=new Ee,VT=new Ee,cp=new $t,O_=class H_{constructor(e,t){this.offsetFromHeadBone=new E,this.autoUpdate=!0,this.faceFront=new E(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new Ee)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new $t)}getEuler(e){return e.set(_t.DEG2RAD*this._pitch,_t.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new H_(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return bp(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(i_)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,i]=dh(this.faceFront);return cp.set(0,.5*Math.PI+t,i,"YZX"),e.setFromEuler(cp).premultiply(VT.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(lp),this.getFaceFrontQuaternion(s_),e.copy(i_).applyQuaternion(lp).applyQuaternion(s_).applyEuler(this.getEuler(cp))}lookAt(e){let t=zT.copy(this._restHeadWorldQuaternion).multiply(N_(this.getLookAtWorldQuaternion(lp))),i=this.getLookAtWorldPosition(BT),s=FT.copy(e).sub(i).applyQuaternion(t).normalize(),[r,o]=dh(this.faceFront),[a,l]=dh(s),c=n_(a-r),h=n_(o-l);this._yaw=_t.RAD2DEG*c,this._pitch=_t.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(kT)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};O_.EULER_ORDER="YXZ";var GT=O_,WT=new E(0,0,1),Wi=new Ee,Vo=new Ee,pi=new $t(0,0,0,"YXZ"),fh=class{constructor(n,e,t,i,s){this.humanoid=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s,this.faceFront=new E(0,0,1),this._restQuatLeftEye=new Ee,this._restQuatRightEye=new Ee,this._restLeftEyeParentWorldQuat=new Ee,this._restRightEyeParentWorldQuat=new Ee;let r=this.humanoid.getRawBoneNode("leftEye"),o=this.humanoid.getRawBoneNode("rightEye");r&&(this._restQuatLeftEye.copy(r.quaternion),bp(r.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),bp(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(n,e){let t=this.humanoid.getRawBoneNode("leftEye"),i=this.humanoid.getRawBoneNode("rightEye"),s=this.humanoid.getNormalizedBoneNode("leftEye"),r=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?pi.x=-_t.DEG2RAD*this.rangeMapVerticalDown.map(-e):pi.x=_t.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?pi.y=-_t.DEG2RAD*this.rangeMapHorizontalInner.map(-n):pi.y=_t.DEG2RAD*this.rangeMapHorizontalOuter.map(n),Wi.setFromEuler(pi),this._getWorldFaceFrontQuat(Vo),s.quaternion.copy(Vo).multiply(Wi).multiply(Vo.invert()),Wi.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(s.quaternion).multiply(Wi).premultiply(Wi.invert()).multiply(this._restQuatLeftEye)),i&&(e<0?pi.x=-_t.DEG2RAD*this.rangeMapVerticalDown.map(-e):pi.x=_t.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?pi.y=-_t.DEG2RAD*this.rangeMapHorizontalOuter.map(-n):pi.y=_t.DEG2RAD*this.rangeMapHorizontalInner.map(n),Wi.setFromEuler(pi),this._getWorldFaceFrontQuat(Vo),r.quaternion.copy(Vo).multiply(Wi).multiply(Vo.invert()),Wi.copy(this._restRightEyeParentWorldQuat),i.quaternion.copy(r.quaternion).multiply(Wi).premultiply(Wi.invert()).multiply(this._restQuatRightEye))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=_t.RAD2DEG*n.y,t=_t.RAD2DEG*n.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(n){if(this.faceFront.distanceToSquared(WT)<.01)return n.identity();let[e,t]=dh(this.faceFront);return pi.set(0,.5*Math.PI+e,t,"YZX"),n.setFromEuler(pi)}};fh.type="bone";var Tp=class{constructor(n,e,t,i,s){this.expressions=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s}applyYawPitch(n,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),n<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-n))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(n)))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=_t.RAD2DEG*n.y,t=_t.RAD2DEG*n.x;this.applyYawPitch(e,t)}};Tp.type="expression";var r_=class{constructor(n,e){this.inputMaxValue=n,this.outputScale=e}map(n){return this.outputScale*T_(n/this.inputMaxValue)}},XT=new Set(["1.0","1.0-beta"]),ch=.01,YT=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e?.helperRoot}afterRoot(n){return bt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e===null)return;if(e===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");let t=n.userData.vrmExpressionManager;if(t!==null){if(t===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");n.userData.vrmLookAt=yield this._import(n,e,t)}})}_import(n,e,t){return bt(this,null,function*(){if(e==null||t==null)return null;let i=yield this._v1Import(n,e,t);if(i)return i;let s=yield this._v0Import(n,e,t);return s||null})}_v1Import(n,e,t){return bt(this,null,function*(){var i,s,r;let o=this.parser.json;if(!(((i=o.extensionsUsed)==null?void 0:i.indexOf("VRMC_vrm"))!==-1))return null;let l=(s=o.extensions)==null?void 0:s.VRMC_vrm;if(!l)return null;let c=l.specVersion;if(!XT.has(c))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${c}"`),null;let h=l.lookAt;if(!h)return null;let u=h.type==="expression"?1:10,d=this._v1ImportRangeMap(h.rangeMapHorizontalInner,u),f=this._v1ImportRangeMap(h.rangeMapHorizontalOuter,u),g=this._v1ImportRangeMap(h.rangeMapVerticalDown,u),_=this._v1ImportRangeMap(h.rangeMapVerticalUp,u),p;h.type==="expression"?p=new Tp(t,d,f,g,_):p=new fh(e,d,f,g,_);let m=this._importLookAt(e,p);return m.offsetFromHeadBone.fromArray((r=h.offsetFromHeadBone)!=null?r:[0,.06,0]),m})}_v1ImportRangeMap(n,e){var t,i;let s=(t=n?.inputMaxValue)!=null?t:90,r=(i=n?.outputScale)!=null?i:e;return s<ch&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),s=ch),new r_(s,r)}_v0Import(n,e,t){return bt(this,null,function*(){var i,s,r,o;let l=(i=this.parser.json.extensions)==null?void 0:i.VRM;if(!l)return null;let c=l.firstPerson;if(!c)return null;let h=c.lookAtTypeName==="BlendShape"?1:10,u=this._v0ImportDegreeMap(c.lookAtHorizontalInner,h),d=this._v0ImportDegreeMap(c.lookAtHorizontalOuter,h),f=this._v0ImportDegreeMap(c.lookAtVerticalDown,h),g=this._v0ImportDegreeMap(c.lookAtVerticalUp,h),_;c.lookAtTypeName==="BlendShape"?_=new Tp(t,u,d,f,g):_=new fh(e,u,d,f,g);let p=this._importLookAt(e,_);return c.firstPersonBoneOffset?p.offsetFromHeadBone.set((s=c.firstPersonBoneOffset.x)!=null?s:0,(r=c.firstPersonBoneOffset.y)!=null?r:.06,-((o=c.firstPersonBoneOffset.z)!=null?o:0)):p.offsetFromHeadBone.set(0,.06,0),p.faceFront.set(0,0,-1),_ instanceof fh&&_.faceFront.set(0,0,-1),p})}_v0ImportDegreeMap(n,e){var t,i;let s=n?.curve;JSON.stringify(s)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let r=(t=n?.xRange)!=null?t:90,o=(i=n?.yRange)!=null?i:e;return r<ch&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),r=ch),new r_(r,o)}_importLookAt(n,e){let t=new GT(n,e);if(this.helperRoot){let i=new UT(t);this.helperRoot.add(i),i.renderOrder=this.helperRoot.renderOrder}return t}};function $T(n,e){return typeof n!="string"||n===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(n)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(n)||/^data:.*,.*$/i.test(n)||/^blob:.*$/i.test(n)?n:e+n)}var qT=new Set(["1.0","1.0-beta"]),ZT=class{get name(){return"VRMMetaLoaderPlugin"}constructor(n,e){var t,i,s;this.parser=n,this.needThumbnailImage=(t=e?.needThumbnailImage)!=null?t:!1,this.acceptLicenseUrls=(i=e?.acceptLicenseUrls)!=null?i:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(s=e?.acceptV0Meta)!=null?s:!0}afterRoot(n){return bt(this,null,function*(){n.userData.vrmMeta=yield this._import(n)})}_import(n){return bt(this,null,function*(){let e=yield this._v1Import(n);if(e!=null)return e;let t=yield this._v0Import(n);return t??null})}_v1Import(n){return bt(this,null,function*(){var e,t,i;let s=this.parser.json;if(!(((e=s.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let o=(t=s.extensions)==null?void 0:t.VRMC_vrm;if(o==null)return null;let a=o.specVersion;if(!qT.has(a))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.meta;if(!l)return null;let c=l.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(c))throw new Error(`VRMMetaLoaderPlugin: The license url "${c}" is not accepted`);let u;return this.needThumbnailImage&&l.thumbnailImage!=null&&(u=(i=yield this._extractGLTFImage(l.thumbnailImage))!=null?i:void 0),{metaVersion:"1",name:l.name,version:l.version,authors:l.authors,copyrightInformation:l.copyrightInformation,contactInformation:l.contactInformation,references:l.references,thirdPartyLicenses:l.thirdPartyLicenses,thumbnailImage:u,licenseUrl:l.licenseUrl,avatarPermission:l.avatarPermission,allowExcessivelyViolentUsage:l.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:l.allowExcessivelySexualUsage,commercialUsage:l.commercialUsage,allowPoliticalOrReligiousUsage:l.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:l.allowAntisocialOrHateUsage,creditNotation:l.creditNotation,allowRedistribution:l.allowRedistribution,modification:l.modification,otherLicenseUrl:l.otherLicenseUrl}})}_v0Import(n){return bt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.meta;if(!s)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let r;return this.needThumbnailImage&&s.texture!=null&&s.texture!==-1&&(r=yield this.parser.getDependency("texture",s.texture)),{metaVersion:"0",allowedUserName:s.allowedUserName,author:s.author,commercialUssageName:s.commercialUssageName,contactInformation:s.contactInformation,licenseName:s.licenseName,otherLicenseUrl:s.otherLicenseUrl,otherPermissionUrl:s.otherPermissionUrl,reference:s.reference,sexualUssageName:s.sexualUssageName,texture:r??void 0,title:s.title,version:s.version,violentUssageName:s.violentUssageName}})}_extractGLTFImage(n){return bt(this,null,function*(){var e;let i=(e=this.parser.json.images)==null?void 0:e[n];if(i==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image doesn't exist`),null;let s=i.uri;if(i.bufferView!=null){let o=yield this.parser.getDependency("bufferView",i.bufferView),a=new Blob([o],{type:i.mimeType});s=URL.createObjectURL(a)}return s==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new qa().loadAsync($T(s,this.parser.options.path)).catch(o=>(console.error(o),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},jT=class{constructor(n){this.scene=n.scene,this.meta=n.meta,this.humanoid=n.humanoid,this.expressionManager=n.expressionManager,this.firstPerson=n.firstPerson,this.lookAt=n.lookAt}update(n){this.humanoid.update(),this.lookAt&&this.lookAt.update(n),this.expressionManager&&this.expressionManager.update()}};var KT=class extends jT{constructor(n){super(n),this.materials=n.materials,this.springBoneManager=n.springBoneManager,this.nodeConstraintManager=n.nodeConstraintManager}update(n){super.update(n),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(n),this.materials&&this.materials.forEach(e=>{e.update&&e.update(n)})}},JT=Object.defineProperty,o_=Object.getOwnPropertySymbols,QT=Object.prototype.hasOwnProperty,eS=Object.prototype.propertyIsEnumerable,a_=(n,e,t)=>e in n?JT(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,l_=(n,e)=>{for(var t in e||(e={}))QT.call(e,t)&&a_(n,t,e[t]);if(o_)for(var t of o_(e))eS.call(e,t)&&a_(n,t,e[t]);return n},Br=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),tS={"":3e3,srgb:3001};function nS(n,e){parseInt("170",10)>=152?n.colorSpace=e:n.encoding=tS[e]}var iS=class{get pending(){return Promise.all(this._pendings)}constructor(n,e){this._parser=n,this._materialParams=e,this._pendings=[]}assignPrimitive(n,e){e!=null&&(this._materialParams[n]=e)}assignColor(n,e,t){if(e!=null){let i=new Re().fromArray(e);t&&i.convertSRGBToLinear(),this._materialParams[n]=i}}assignTexture(n,e,t){return Br(this,null,function*(){let i=Br(this,null,function*(){if(e!=null){let s=yield this._parser.assignTexture(this._materialParams,n,e);if(s==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}t&&nS(s,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(n,e,t){return Br(this,null,function*(){return this.assignTexture(n,e!=null?{index:e}:void 0,t)})}},sS=`// #define PHONG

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

}`,rS=`// #define PHONG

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
`,oS={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},c_={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},aS={3e3:"",3001:"srgb"};function hp(n){return parseInt("170",10)>=152?n.colorSpace:aS[n.encoding]}var lS=class extends zn{constructor(n={}){var e;super({vertexShader:sS,fragmentShader:rS}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=eh,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=oS.None,this._outlineWidthMode=c_.None,this._isOutline=!1,n.transparentWithZWrite&&(n.depthWrite=!0),delete n.transparentWithZWrite,n.fog=!0,n.lights=!0,n.clipping=!0,this.uniforms=Qa.merge([we.common,we.normalmap,we.emissivemap,we.fog,we.lights,{litFactor:{value:new Re(1,1,1)},mapUvTransform:{value:new nt},colorAlpha:{value:1},normalMapUvTransform:{value:new nt},shadeColorFactor:{value:new Re(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new nt},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new nt},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new Re(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new nt},parametricRimColorFactor:{value:new Re(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new nt},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new Re(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new nt},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new nt},outlineWidthFactor:{value:0},outlineColorFactor:{value:new Re(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new nt},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=n.uniforms)!=null?e:{}]),this.setValues(n),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,i])=>`${t}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${hp(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${hp(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${hp(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{let i=parseInt("170",10),s=Object.entries(l_(l_({},this._generateDefines()),this.defines)).filter(([r,o])=>!!o).map(([r,o])=>`#define ${r} ${o}`).join(`
`)+`
`;t.vertexShader=s+t.vertexShader,t.fragmentShader=s+t.fragmentShader,i<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(n){this.uniforms.litFactor.value=n}get map(){return this.uniforms.map.value}set map(n){this.uniforms.map.value=n}get normalMap(){return this.uniforms.normalMap.value}set normalMap(n){this.uniforms.normalMap.value=n}get normalScale(){return this.uniforms.normalScale.value}set normalScale(n){this.uniforms.normalScale.value=n}get emissive(){return this.uniforms.emissive.value}set emissive(n){this.uniforms.emissive.value=n}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(n){this.uniforms.emissiveIntensity.value=n}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(n){this.uniforms.emissiveMap.value=n}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(n){this.uniforms.shadeColorFactor.value=n}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(n){this.uniforms.shadeMultiplyTexture.value=n}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(n){this.uniforms.shadingShiftFactor.value=n}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(n){this.uniforms.shadingShiftTexture.value=n}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(n){this.uniforms.shadingShiftTextureScale.value=n}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(n){this.uniforms.shadingToonyFactor.value=n}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(n){this.uniforms.giEqualizationFactor.value=n}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(n){this.uniforms.matcapFactor.value=n}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(n){this.uniforms.matcapTexture.value=n}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(n){this.uniforms.parametricRimColorFactor.value=n}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(n){this.uniforms.rimMultiplyTexture.value=n}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(n){this.uniforms.rimLightingMixFactor.value=n}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(n){this.uniforms.parametricRimFresnelPowerFactor.value=n}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(n){this.uniforms.parametricRimLiftFactor.value=n}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(n){this.uniforms.outlineWidthMultiplyTexture.value=n}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(n){this.uniforms.outlineWidthFactor.value=n}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(n){this.uniforms.outlineColorFactor.value=n}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(n){this.uniforms.outlineLightingMixFactor.value=n}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(n){this.uniforms.uvAnimationMaskTexture.value=n}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(n){this.uniforms.uvAnimationScrollXOffset.value=n}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(n){this.uniforms.uvAnimationScrollYOffset.value=n}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(n){this.uniforms.uvAnimationRotationPhase.value=n}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(n){this._ignoreVertexColor=n,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(n){this._v0CompatShade=n,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(n){this._debugMode=n,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(n){this._outlineWidthMode=n,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(n){this._isOutline=n,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(n){this._uploadUniformsWorkaround(),this._updateUVAnimation(n)}copy(n){return super.copy(n),this.map=n.map,this.normalMap=n.normalMap,this.emissiveMap=n.emissiveMap,this.shadeMultiplyTexture=n.shadeMultiplyTexture,this.shadingShiftTexture=n.shadingShiftTexture,this.matcapTexture=n.matcapTexture,this.rimMultiplyTexture=n.rimMultiplyTexture,this.outlineWidthMultiplyTexture=n.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=n.uvAnimationMaskTexture,this.normalMapType=n.normalMapType,this.uvAnimationScrollXSpeedFactor=n.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=n.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=n.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=n.ignoreVertexColor,this.v0CompatShade=n.v0CompatShade,this.debugMode=n.debugMode,this.outlineWidthMode=n.outlineWidthMode,this.isOutline=n.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(n){this.uniforms.uvAnimationScrollXOffset.value+=n*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=n*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=n*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let n=parseInt("170",10),e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:n,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===c_.ScreenCoordinates}}_updateTextureMatrix(n,e){n.value&&(n.value.matrixAutoUpdate&&n.value.updateMatrix(),e.value.copy(n.value.matrix))}},cS=new Set(["1.0","1.0-beta"]),k_=class ph{get name(){return ph.EXTENSION_NAME}constructor(e,t={}){var i,s,r,o;this.parser=e,this.materialType=(i=t.materialType)!=null?i:lS,this.renderOrderOffset=(s=t.renderOrderOffset)!=null?s:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(o=t.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return Br(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return Br(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let i=this._getMToonExtension(e);return i?this._extendMaterialParams(i,t):null}loadMesh(e){return Br(this,null,function*(){var t;let i=this.parser,r=(t=i.json.meshes)==null?void 0:t[e];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let o=r.primitives,a=yield i.loadMesh(e);if(o.length===1){let l=a,c=o[0].material;c!=null&&this._setupPrimitive(l,c)}else{let l=a;for(let c=0;c<o.length;c++){let h=l.children[c],u=o[c].material;u!=null&&this._setupPrimitive(h,u)}}return a})}_removeUnlitExtensionIfMToonExists(){let i=this.parser.json.materials;i?.map((s,r)=>{var o;this._getMToonExtension(r)&&((o=s.extensions)!=null&&o.KHR_materials_unlit)&&delete s.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[ph.EXTENSION_NAME];if(a==null)return;let l=a.specVersion;if(!cS.has(l)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${ph.EXTENSION_NAME} specVersion "${l}"`);return}return a}_extendMaterialParams(e,t){return Br(this,null,function*(){var i;delete t.metalness,delete t.roughness;let s=new iS(this.parser,t);s.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),s.assignColor("shadeColorFactor",e.shadeColorFactor),s.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),s.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),s.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),s.assignPrimitive("shadingShiftTextureScale",(i=e.shadingShiftTexture)==null?void 0:i.scale),s.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),s.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),s.assignColor("matcapFactor",e.matcapFactor),s.assignTexture("matcapTexture",e.matcapTexture,!0),s.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),s.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),s.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),s.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),s.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),s.assignPrimitive("outlineWidthMode",e.outlineWidthMode),s.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),s.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),s.assignColor("outlineColorFactor",e.outlineColorFactor),s.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),s.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),s.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),s.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),s.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),s.assignPrimitive("v0CompatShade",this.v0CompatShade),s.assignPrimitive("debugMode",this.debugMode),yield s.pending})}_setupPrimitive(e,t){let i=this._getMToonExtension(t);if(i){let s=this._parseRenderOrder(i);e.renderOrder=s+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof Nn)||!this._shouldGenerateOutline(t))return;e.material=[t];let i=t.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=tn,e.material.push(i);let s=e.geometry,r=s.index?s.index.count:s.attributes.position.count/3;s.addGroup(0,r,0),s.addGroup(0,r,1)}_addToMaterialSet(e){let t=e.material,i=new Set;Array.isArray(t)?t.forEach(s=>i.add(s)):i.add(t);for(let s of i)this._mToonMaterialSet.add(s)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!=null?t:0)}};k_.EXTENSION_NAME="VRMC_materials_mtoon";var hS=k_,uS=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),B_=class Sp{get name(){return Sp.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return uS(this,null,function*(){let i=this._getHDREmissiveMultiplierExtension(e);if(i==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let s=i.emissiveMultiplier;t.emissiveIntensity=s})}_getHDREmissiveMultiplierExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[Sp.EXTENSION_NAME];if(a!=null)return a}};B_.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";var dS=B_,fS=Object.defineProperty,pS=Object.defineProperties,mS=Object.getOwnPropertyDescriptors,h_=Object.getOwnPropertySymbols,gS=Object.prototype.hasOwnProperty,_S=Object.prototype.propertyIsEnumerable,u_=(n,e,t)=>e in n?fS(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Xi=(n,e)=>{for(var t in e||(e={}))gS.call(e,t)&&u_(n,t,e[t]);if(h_)for(var t of h_(e))_S.call(e,t)&&u_(n,t,e[t]);return n},d_=(n,e)=>pS(n,mS(e)),xS=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())});function Go(n){return Math.pow(n,2.2)}var yS=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(n){var e;this.parser=n,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=(e=t.extensionsUsed)!=null?e:[],t.extensionsUsed.indexOf("KHR_texture_transform")===-1&&t.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return xS(this,null,function*(){var n;let e=this.parser.json,t=(n=e.extensions)==null?void 0:n.VRM,i=t?.materialProperties;i&&(this._populateRenderQueueMap(i),i.forEach((s,r)=>{var o,a;let l=(o=e.materials)==null?void 0:o[r];if(l==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${r}] of glTF but the material doesn't exist`);return}if(s.shader==="VRM/MToon"){let c=this._parseV0MToonProperties(s,l);e.materials[r]=c}else if((a=s.shader)!=null&&a.startsWith("VRM/Unlit")){let c=this._parseV0UnlitProperties(s,l);e.materials[r]=c}else s.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${s.shader}`)}))})}_parseV0MToonProperties(n,e){var t,i,s,r,o,a,l,c,h,u,d,f,g,_,p,m,M,v,y,P,b,R,C,T,w,U,H,B,Y,k,N,V,F,K,te,ye,be,Ve,q,oe,Te,fe,Ie,et,He,dt,re,ge,O,ke,he,De,Me,tt,Ne;let L=(i=(t=n.keywordMap)==null?void 0:t._ALPHABLEND_ON)!=null?i:!1,$=((s=n.floatProperties)==null?void 0:s._ZWrite)===1&&L,ne=this._v0ParseRenderQueue(n),ce=(o=(r=n.keywordMap)==null?void 0:r._ALPHATEST_ON)!=null?o:!1,se=L?"BLEND":ce?"MASK":"OPAQUE",We=ce?(l=(a=n.floatProperties)==null?void 0:a._Cutoff)!=null?l:.5:void 0,Oe=((h=(c=n.floatProperties)==null?void 0:c._CullMode)!=null?h:2)===0,lt=this._portTextureTransform(n),_e=((d=(u=n.vectorProperties)==null?void 0:u._Color)!=null?d:[1,1,1,1]).map((X,ve)=>ve===3?X:Go(X)),Be=(f=n.textureProperties)==null?void 0:f._MainTex,it=Be!=null?{index:Be,extensions:Xi({},lt)}:void 0,at=(_=(g=n.floatProperties)==null?void 0:g._BumpScale)!=null?_:1,Fe=(p=n.textureProperties)==null?void 0:p._BumpMap,yt=Fe!=null?{index:Fe,scale:at,extensions:Xi({},lt)}:void 0,ft=((M=(m=n.vectorProperties)==null?void 0:m._EmissionColor)!=null?M:[0,0,0,1]).map(Go),Nt=(v=n.textureProperties)==null?void 0:v._EmissionMap,G=Nt!=null?{index:Nt,extensions:Xi({},lt)}:void 0,Ce=((P=(y=n.vectorProperties)==null?void 0:y._ShadeColor)!=null?P:[.97,.81,.86,1]).map(Go),ee=(b=n.textureProperties)==null?void 0:b._ShadeTexture,ae=ee!=null?{index:ee,extensions:Xi({},lt)}:void 0,Pe=(C=(R=n.floatProperties)==null?void 0:R._ShadeShift)!=null?C:0,Se=(w=(T=n.floatProperties)==null?void 0:T._ShadeToony)!=null?w:.9;Se=_t.lerp(Se,1,.5+.5*Pe),Pe=-Pe-(1-Se);let ct=(H=(U=n.floatProperties)==null?void 0:U._IndirectLightIntensity)!=null?H:.1,Xt=ct?1-ct:void 0,Jt=(B=n.textureProperties)==null?void 0:B._SphereAdd,Rt=Jt!=null?[1,1,1]:void 0,qn=Jt!=null?{index:Jt}:void 0,wi=(k=(Y=n.floatProperties)==null?void 0:Y._RimLightingMix)!=null?k:0,ua=(N=n.textureProperties)==null?void 0:N._RimTexture,Dl=ua!=null?{index:ua,extensions:Xi({},lt)}:void 0,ns=((F=(V=n.vectorProperties)==null?void 0:V._RimColor)!=null?F:[0,0,0,1]).map(Go),da=(te=(K=n.floatProperties)==null?void 0:K._RimFresnelPower)!=null?te:1,Ul=(be=(ye=n.floatProperties)==null?void 0:ye._RimLift)!=null?be:0,Ol=["none","worldCoordinates","screenCoordinates"][(q=(Ve=n.floatProperties)==null?void 0:Ve._OutlineWidthMode)!=null?q:0],Us=(Te=(oe=n.floatProperties)==null?void 0:oe._OutlineWidth)!=null?Te:0;Us=.01*Us;let fa=(fe=n.textureProperties)==null?void 0:fe._OutlineWidthTexture,jr=fa!=null?{index:fa,extensions:Xi({},lt)}:void 0,Hl=((et=(Ie=n.vectorProperties)==null?void 0:Ie._OutlineColor)!=null?et:[0,0,0]).map(Go),hu=((dt=(He=n.floatProperties)==null?void 0:He._OutlineColorMode)!=null?dt:0)===1?(ge=(re=n.floatProperties)==null?void 0:re._OutlineLightingMix)!=null?ge:1:0,kl=(O=n.textureProperties)==null?void 0:O._UvAnimMaskTexture,uu=kl!=null?{index:kl,extensions:Xi({},lt)}:void 0,A=(he=(ke=n.floatProperties)==null?void 0:ke._UvAnimScrollX)!=null?he:0,W=(Me=(De=n.floatProperties)==null?void 0:De._UvAnimScrollY)!=null?Me:0;W!=null&&(W=-W);let Z=(Ne=(tt=n.floatProperties)==null?void 0:tt._UvAnimRotation)!=null?Ne:0,j={specVersion:"1.0",transparentWithZWrite:$,renderQueueOffsetNumber:ne,shadeColorFactor:Ce,shadeMultiplyTexture:ae,shadingShiftFactor:Pe,shadingToonyFactor:Se,giEqualizationFactor:Xt,matcapFactor:Rt,matcapTexture:qn,rimLightingMixFactor:wi,rimMultiplyTexture:Dl,parametricRimColorFactor:ns,parametricRimFresnelPowerFactor:da,parametricRimLiftFactor:Ul,outlineWidthMode:Ol,outlineWidthFactor:Us,outlineWidthMultiplyTexture:jr,outlineColorFactor:Hl,outlineLightingMixFactor:hu,uvAnimationMaskTexture:uu,uvAnimationScrollXSpeedFactor:A,uvAnimationScrollYSpeedFactor:W,uvAnimationRotationSpeedFactor:Z};return d_(Xi({},e),{pbrMetallicRoughness:{baseColorFactor:_e,baseColorTexture:it},normalTexture:yt,emissiveTexture:G,emissiveFactor:ft,alphaMode:se,alphaCutoff:We,doubleSided:Oe,extensions:{VRMC_materials_mtoon:j}})}_parseV0UnlitProperties(n,e){var t,i,s,r,o;let a=n.shader==="VRM/UnlitTransparentZWrite",l=n.shader==="VRM/UnlitTransparent"||a,c=this._v0ParseRenderQueue(n),h=n.shader==="VRM/UnlitCutout",u=l?"BLEND":h?"MASK":"OPAQUE",d=h?(i=(t=n.floatProperties)==null?void 0:t._Cutoff)!=null?i:.5:void 0,f=this._portTextureTransform(n),g=((r=(s=n.vectorProperties)==null?void 0:s._Color)!=null?r:[1,1,1,1]).map(Go),_=(o=n.textureProperties)==null?void 0:o._MainTex,p=_!=null?{index:_,extensions:Xi({},f)}:void 0,m={specVersion:"1.0",transparentWithZWrite:a,renderQueueOffsetNumber:c,shadeColorFactor:g,shadeMultiplyTexture:p};return d_(Xi({},e),{pbrMetallicRoughness:{baseColorFactor:g,baseColorTexture:p},alphaMode:u,alphaCutoff:d,extensions:{VRMC_materials_mtoon:m}})}_portTextureTransform(n){var e,t,i,s,r;let o=(e=n.vectorProperties)==null?void 0:e._MainTex;if(o==null)return{};let a=[(t=o?.[0])!=null?t:0,(i=o?.[1])!=null?i:0],l=[(s=o?.[2])!=null?s:1,(r=o?.[3])!=null?r:1];return a[1]=1-l[1]-a[1],{KHR_texture_transform:{offset:a,scale:l}}}_v0ParseRenderQueue(n){var e,t;let i=n.shader==="VRM/UnlitTransparentZWrite",s=((e=n.keywordMap)==null?void 0:e._ALPHABLEND_ON)!=null||n.shader==="VRM/UnlitTransparent"||i,r=((t=n.floatProperties)==null?void 0:t._ZWrite)===1||i,o=0;if(s){let a=n.renderQueue;a!=null&&(r?o=this._renderQueueMapTransparentZWrite.get(a):o=this._renderQueueMapTransparent.get(a))}return o}_populateRenderQueueMap(n){let e=new Set,t=new Set;n.forEach(i=>{var s,r;let o=i.shader==="VRM/UnlitTransparentZWrite",a=((s=i.keywordMap)==null?void 0:s._ALPHABLEND_ON)!=null||i.shader==="VRM/UnlitTransparent"||o,l=((r=i.floatProperties)==null?void 0:r._ZWrite)===1||o;if(a){let c=i.renderQueue;c!=null&&(l?t.add(c):e.add(c))}}),e.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${e.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(e).sort().forEach((i,s)=>{let r=Math.min(Math.max(s-e.size+1,-9),0);this._renderQueueMapTransparent.set(i,r)}),Array.from(t).sort().forEach((i,s)=>{let r=Math.min(Math.max(s,0),9);this._renderQueueMapTransparentZWrite.set(i,r)})}},f_=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),or=new E,up=class extends ue{constructor(n){super(),this._attrPosition=new Je(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(x0);let e=new st;e.setAttribute("position",this._attrPosition);let t=new bn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Ks(e,t),this.add(this._line),this.constraint=n}updateMatrixWorld(n){or.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,or.x,or.y,or.z),this.constraint.source&&or.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,or.x,or.y,or.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(n)}};function p_(n,e){return e.set(n.elements[12],n.elements[13],n.elements[14])}var vS=new E,MS=new E;function ES(n,e){return n.decompose(vS,e,MS),e}function xh(n){return n.invert?n.invert():n.inverse(),n}var Cp=class{constructor(n,e){this.destination=n,this.source=e,this.weight=1}},wS=new E,bS=new E,TS=new E,SS=new Ee,RS=new Ee,AS=new Ee,CS=class extends Cp{get aimAxis(){return this._aimAxis}set aimAxis(n){this._aimAxis=n,this._v3AimAxis.set(n==="PositiveX"?1:n==="NegativeX"?-1:0,n==="PositiveY"?1:n==="NegativeY"?-1:0,n==="PositiveZ"?1:n==="NegativeZ"?-1:0)}get dependencies(){let n=new Set([this.source]);return this.destination.parent&&n.add(this.destination.parent),n}constructor(n,e){super(n,e),this._aimAxis="PositiveX",this._v3AimAxis=new E(1,0,0),this._dstRestQuat=new Ee}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let n=SS.identity(),e=RS.identity();this.destination.parent&&(ES(this.destination.parent.matrixWorld,n),xh(e.copy(n)));let t=wS.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(n),i=p_(this.source.matrixWorld,bS).sub(p_(this.destination.matrixWorld,TS)).normalize(),s=AS.setFromUnitVectors(t,i).premultiply(e).multiply(n).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(s,this.weight)}};function PS(n,e){let t=[n],i=n.parent;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}var IS=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(n){this._constraints.add(n);let e=this._objectConstraintsMap.get(n.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(n.destination,e)),e.add(n)}deleteConstraint(n){this._constraints.delete(n),this._objectConstraintsMap.get(n.destination).delete(n)}setInitState(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.setInitState())}update(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.update())}_processConstraint(n,e,t,i){if(t.has(n))return;if(e.has(n))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(n);let s=n.dependencies;for(let r of s)PS(r,o=>{let a=this._objectConstraintsMap.get(o);if(a)for(let l of a)this._processConstraint(l,e,t,i)});i(n),t.add(n)}},LS=new Ee,NS=new Ee,DS=class extends Cp{get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._dstRestQuat=new Ee,this._invSrcRestQuat=new Ee}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),xh(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let n=LS.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=NS.copy(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},US=new E,OS=new Ee,HS=new Ee,kS=class extends Cp{get rollAxis(){return this._rollAxis}set rollAxis(n){this._rollAxis=n,this._v3RollAxis.set(n==="X"?1:0,n==="Y"?1:0,n==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._rollAxis="X",this._v3RollAxis=new E(1,0,0),this._dstRestQuat=new Ee,this._invDstRestQuat=new Ee,this._invSrcRestQuatMulDstRestQuat=new Ee}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),xh(this._invDstRestQuat.copy(this._dstRestQuat)),xh(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let n=OS.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=US.copy(this._v3RollAxis).applyQuaternion(n),i=HS.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}},BS=new Set(["1.0","1.0-beta"]),F_=class ol{get name(){return ol.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return f_(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return f_(this,null,function*(){var t;let i=this.parser.json;if(!(((t=i.extensionsUsed)==null?void 0:t.indexOf(ol.EXTENSION_NAME))!==-1))return null;let r=new IS,o=yield this.parser.getDependencies("node");return o.forEach((a,l)=>{var c;let h=i.nodes[l],u=(c=h?.extensions)==null?void 0:c[ol.EXTENSION_NAME];if(u==null)return;let d=u.specVersion;if(!BS.has(d)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${ol.EXTENSION_NAME} specVersion "${d}"`);return}let f=u.constraint;if(f.roll!=null){let g=this._importRollConstraint(a,o,f.roll);r.addConstraint(g)}else if(f.aim!=null){let g=this._importAimConstraint(a,o,f.aim);r.addConstraint(g)}else if(f.rotation!=null){let g=this._importRotationConstraint(a,o,f.rotation);r.addConstraint(g)}}),e.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,i){let{source:s,rollAxis:r,weight:o}=i,a=t[s],l=new kS(e,a);if(r!=null&&(l.rollAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new up(l);this.helperRoot.add(c)}return l}_importAimConstraint(e,t,i){let{source:s,aimAxis:r,weight:o}=i,a=t[s],l=new CS(e,a);if(r!=null&&(l.aimAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new up(l);this.helperRoot.add(c)}return l}_importRotationConstraint(e,t,i){let{source:s,weight:r}=i,o=t[s],a=new DS(e,o);if(r!=null&&(a.weight=r),this.helperRoot){let l=new up(a);this.helperRoot.add(l)}return a}};F_.EXTENSION_NAME="VRMC_node_constraint";var FS=F_,hh=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),Pp=class{},dp=new E,Hr=new E,z_=class extends Pp{get type(){return"capsule"}constructor(n){var e,t,i,s;super(),this.offset=(e=n?.offset)!=null?e:new E(0,0,0),this.tail=(t=n?.tail)!=null?t:new E(0,0,0),this.radius=(i=n?.radius)!=null?i:0,this.inside=(s=n?.inside)!=null?s:!1}calculateCollision(n,e,t,i){dp.setFromMatrixPosition(n),Hr.subVectors(this.tail,this.offset).applyMatrix4(n),Hr.sub(dp);let s=Hr.lengthSq();i.copy(e).sub(dp);let r=Hr.dot(i);r<=0||(s<=r||Hr.multiplyScalar(r/s),i.sub(Hr));let o=i.length(),a=this.inside?this.radius-t-o:o-t-this.radius;return a<0&&(i.multiplyScalar(1/o),this.inside&&i.negate()),a}},fp=new E,m_=new nt,V_=class extends Pp{get type(){return"plane"}constructor(n){var e,t;super(),this.offset=(e=n?.offset)!=null?e:new E(0,0,0),this.normal=(t=n?.normal)!=null?t:new E(0,0,1)}calculateCollision(n,e,t,i){i.setFromMatrixPosition(n),i.negate().add(e),m_.getNormalMatrix(n),fp.copy(this.normal).applyNormalMatrix(m_).normalize();let s=i.dot(fp)-t;return i.copy(fp),s}},zS=new E,G_=class extends Pp{get type(){return"sphere"}constructor(n){var e,t,i;super(),this.offset=(e=n?.offset)!=null?e:new E(0,0,0),this.radius=(t=n?.radius)!=null?t:0,this.inside=(i=n?.inside)!=null?i:!1}calculateCollision(n,e,t,i){i.subVectors(e,zS.setFromMatrixPosition(n));let s=i.length(),r=this.inside?this.radius-t-s:s-t-this.radius;return r<0&&(i.multiplyScalar(1/s),this.inside&&i.negate()),r}},Yi=new E,VS=class extends st{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._currentTail=new E,this._shape=n,this._attrPos=new Je(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Je(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0);let t=Yi.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(t)>1e-10&&(this._currentTail.copy(t),n=!0),n&&this._buildPosition()}_buildPosition(){Yi.copy(this._currentTail).sub(this._currentOffset);let n=Yi.length()/this._currentRadius;for(let i=0;i<=16;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(i,-Math.sin(s),-Math.cos(s),0),this._attrPos.setXYZ(17+i,n+Math.sin(s),Math.cos(s),0),this._attrPos.setXYZ(34+i,-Math.sin(s),0,-Math.cos(s)),this._attrPos.setXYZ(51+i,n+Math.sin(s),0,Math.cos(s))}for(let i=0;i<32;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(68+i,0,Math.sin(s),Math.cos(s)),this._attrPos.setXYZ(100+i,n,Math.sin(s),Math.cos(s))}let e=Math.atan2(Yi.y,Math.sqrt(Yi.x*Yi.x+Yi.z*Yi.z)),t=-Math.atan2(Yi.z,Yi.x);this.rotateZ(e),this.rotateY(t),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<34;n++){let e=(n+1)%34;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(68+n*2,34+n,34+e)}for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(136+n*2,68+n,68+e),this._attrIndex.setXY(200+n*2,100+n,100+e)}this._attrIndex.needsUpdate=!0}},GS=class extends st{constructor(n){super(),this.worldScale=1,this._currentOffset=new E,this._currentNormal=new E,this._shape=n,this._attrPos=new Je(new Float32Array(18),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Je(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},WS=class extends st{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._shape=n,this._attrPos=new Je(new Float32Array(288),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Je(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.needsUpdate=!0}},XS=new E,pp=class extends ue{constructor(n){if(super(),this.matrixAutoUpdate=!1,this.collider=n,this.collider.shape instanceof G_)this._geometry=new WS(this.collider.shape);else if(this.collider.shape instanceof z_)this._geometry=new VS(this.collider.shape);else if(this.collider.shape instanceof V_)this._geometry=new GS(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new bn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Qn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=XS.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},YS=class extends st{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new E,this._springBone=n,this._attrPos=new Je(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Je(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},$S=new E,qS=class extends ue{constructor(n){super(),this.matrixAutoUpdate=!1,this.springBone=n,this._geometry=new YS(this.springBone);let e=new bn({color:16776960,depthTest:!1,depthWrite:!1});this._line=new Qn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=$S.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},ZS=new E(1,0,0),jS=new E(0,1,0),KS=new E(0,-1,0),mp=new Ee,Ip=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new Ee,this._totalRotationCache=new Ee,this._totalRotationInvCache=new Ee}internalPrecalcRotation(n,e){e.equals(KS)?mp.setFromAxisAngle(ZS,Math.PI):mp.setFromUnitVectors(jS,e),this._totalRotationCache.copy(n).multiply(mp).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},JS=Math.sqrt(Number.EPSILON),W_=class extends Ip{constructor(n){var e,t;super(),this.angle=_t.clamp((e=n?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n?.rotation)!=null?t:new Ee}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=Math.cos(this.angle),t=!1;if(n.y<e){t=!0;let i=1-n.y*n.y;if(i<JS)n.x=0,n.z=Math.sqrt(1-e*e);else{let s=Math.sqrt((1-e*e)/i);n.x*=s,n.z*=s}n.y=e}return n.applyQuaternion(this._totalRotationCache),t}},mh=4,Un=4*mh,QS=class extends st{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new Je(new Float32Array(3*(Un+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Je(new Uint16Array(2*(Un+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){let n=Math.cos(this._currentAngle),e=Math.sin(this._currentAngle);for(let t=0;t<Un;t++){let i=2*Math.PI*(t/Un);this._attrPos.setXYZ(t,e*Math.cos(i),n,e*Math.sin(i))}this._attrPos.setXYZ(Un,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<Un;n++){let e=(n+1)%Un;this._attrIndex.setXY(n*2,n,e)}this._attrIndex.setXY(Un*2,Un,0),this._attrIndex.setXY(Un*2+2,Un,mh),this._attrIndex.setXY(Un*2+4,Un,2*mh),this._attrIndex.setXY(Un*2+6,Un,3*mh),this._attrIndex.needsUpdate=!0}},eR=Math.sqrt(Number.EPSILON),X_=class extends Ip{constructor(n){var e,t;super(),this.angle=_t.clamp((e=n?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n?.rotation)!=null?t:new Ee}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t=n.y*n.y+n.z*n.z;if(t<eR)e=!0,n.set(0,1,0);else{if(n.x!==0){e=!0;let s=1/Math.sqrt(t);n.set(0,n.y*s,n.z*s)}let i=Math.cos(this.angle);if(n.y<i){e=!0;let s=Math.sqrt(1-i*i),r=n.z<0?-1:1;n.y=i,n.z=s*r}}return n.applyQuaternion(this._totalRotationCache),e}},Li=17,tR=class extends st{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new Je(new Float32Array(3*(Li+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Je(new Uint16Array(2*(Li+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<Li;n++){let e=this._currentAngle*(2*(n/(Li-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}this._attrPos.setXYZ(Li,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<Li-1;n++)this._attrIndex.setXY(n*2,n,n+1);this._attrIndex.setXY(Li*2-2,Li-1,Li),this._attrIndex.setXY(Li*2,Li,0),this._attrIndex.needsUpdate=!0}},g_=Math.sqrt(Number.EPSILON),Y_=class extends Ip{constructor(n){var e,t,i;super(),this.pitch=_t.clamp((e=n?.pitch)!=null?e:Math.PI,0,Math.PI),this.yaw=_t.clamp((t=n?.yaw)!=null?t:Math.PI/2,0,Math.PI/2),this.rotation=(i=n?.rotation)!=null?i:new Ee}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t;n.y<-1+g_?t=Math.PI:Math.abs(n.x)>1-g_?t=0:t=Math.atan2(n.z,n.y);let i=Math.asin(_t.clamp(n.x,-1,1));Math.abs(t)>this.pitch&&(e=!0,t=this.pitch*Math.sign(t)),Math.abs(i)>this.yaw&&(e=!0,i=this.yaw*Math.sign(i));let s=Math.cos(i),r=Math.sin(i);return n.set(r,s*Math.cos(t),s*Math.sin(t)),n.applyQuaternion(this._totalRotationCache),e}},rt=17,nR=class extends st{constructor(n){super(),this._limit=n,this._currentPitch=n.pitch,this._currentYaw=n.yaw,this._attrPos=new Je(new Float32Array(3*(rt+4*(rt-1)+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Je(new Uint16Array(2*(5*(rt-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,n=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<rt;n++){let e=this._currentPitch*(2*(n/(rt-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}{let n=Math.cos(this._currentYaw),e=Math.sin(this._currentYaw);for(let t=0;t<rt-1;t++){let i=this._currentPitch*(2*(t/(rt-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(rt+t,e,n*s,n*r),this._attrPos.setXYZ(rt+2*(rt-1)+t,-e,n*s,-n*r)}}{let n=Math.cos(this._currentPitch),e=Math.sin(this._currentPitch);for(let t=0;t<rt-1;t++){let i=this._currentYaw*(2*(t/(rt-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(rt+rt-1+t,-r,s*n,s*e),this._attrPos.setXYZ(rt+3*(rt-1)+t,r,s*n,-s*e)}}this._attrPos.setXYZ(rt+4*(rt-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<rt-1;n++)this._attrIndex.setXY(n*2,n,n+1);for(let n=0;n<4*(rt-1);n++){let e=(n+1)%(4*(rt-1));this._attrIndex.setXY(2*(rt-1+n),rt+n,rt+e)}this._attrIndex.setXY(2*(5*(rt-1)),rt+4*(rt-1),0),this._attrIndex.setXY(2*(5*(rt-1)+1),rt+4*(rt-1),rt-1),this._attrIndex.setXY(2*(5*(rt-1)+2),rt+4*(rt-1),rt),this._attrIndex.setXY(2*(5*(rt-1)+3),rt+4*(rt-1),rt+(rt-1)),this._attrIndex.setXY(2*(5*(rt-1)+4),rt+4*(rt-1),rt+2*(rt-1)),this._attrIndex.setXY(2*(5*(rt-1)+5),rt+4*(rt-1),rt+3*(rt-1)),this._attrIndex.needsUpdate=!0}},__=new E,x_=new E,gp=class extends ue{constructor(n,e){if(super(),this.matrixAutoUpdate=!1,this.limit=n,this.joint=e,this.limit instanceof W_)this._geometry=new QS(this.limit);else if(this.limit instanceof X_)this._geometry=new tR(this.limit);else if(this.limit instanceof Y_)this._geometry=new nR(this.limit);else throw new Error("VRMSpringBoneLimitHelper: Unknown limit type detected");let t=new bn({color:65535,depthTest:!1,depthWrite:!1});this._line=new Qn(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(__),x_.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(__,this.limit.internalTotalRotationCache,x_),this._geometry.update(),super.updateMatrixWorld(n)}},_p=class extends Lt{constructor(n){super(),this.colliderMatrix=new ze,this.shape=n}updateWorldMatrix(n,e){super.updateWorldMatrix(n,e),iR(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};function iR(n,e,t){let i=e.elements;n.copy(e),t&&(n.elements[12]=i[0]*t.x+i[4]*t.y+i[8]*t.z+i[12],n.elements[13]=i[1]*t.x+i[5]*t.y+i[9]*t.z+i[13],n.elements[14]=i[2]*t.x+i[6]*t.y+i[10]*t.z+i[14])}var sR=new ze;function rR(n){return n.invert?n.invert():n.getInverse(sR.copy(n)),n}var oR=class{constructor(n){this._inverseCache=new ze,this._shouldUpdateInverse=!0,this.matrix=n;let e={set:(t,i,s)=>(this._shouldUpdateInverse=!0,t[i]=s,!0)};this._originalElements=n.elements,n.elements=new Proxy(n.elements,e)}get inverse(){return this._shouldUpdateInverse&&(rR(this._inverseCache.copy(this.matrix)),this._shouldUpdateInverse=!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},aR=new E,lR=new E;function cR(n,e){return n.matrixWorld.decompose(aR,e,lR),e}var xp=new ze,Wo=new E,sl=new E,uh=new Ee,yp=new ze,y_=new ze,rl=new E,kr=new E,hR=class{constructor(n,e,t={},i=[]){this._currentTail=new E,this._prevTail=new E,this._boneAxis=new E,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new ze,this._initialLocalRotation=new Ee,this._initialLocalChildPosition=new E;var s,r,o,a,l,c;this.bone=n,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(s=t.hitRadius)!=null?s:0,stiffness:(r=t.stiffness)!=null?r:1,gravityPower:(o=t.gravityPower)!=null?o:0,gravityDir:(l=(a=t.gravityDir)==null?void 0:a.clone())!=null?l:new E(0,-1,0),dragForce:(c=t.dragForce)!=null?c:.4},this.limit=null,this.colliderGroups=i}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let n=new Set,e=this.bone.parent;e&&n.add(e);for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++)n.add(this.colliderGroups[t].colliders[i]);return n}get center(){return this._center}set center(n){var e;(e=this._center)!=null&&e.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=n,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new oR(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:xp}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail)}update(n){var e;if(n<=0)return;this._calcWorldSpaceBoneLength(),yp.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),y_.copy(yp).invert(),rl.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?cR(this.bone.parent,uh):uh.identity(),uh.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(uh,this._boneAxis));let t=sl.copy(this._boneAxis).transformDirection(yp);kr.copy(this._currentTail).add(Wo.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(t,this.settings.stiffness*n).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*n),kr.sub(rl).normalize(),(e=this.limit)==null||e.calculateLimit(kr),kr.multiplyScalar(this._worldSpaceBoneLength).add(rl),this._collision(kr),this._prevTail.copy(this._currentTail),this._currentTail.copy(kr).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,Wo.copy(kr).applyMatrix4(y_).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(n){var e;for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++){let s=this.colliderGroups[t].colliders[i],r=s.shape.calculateCollision(s.colliderMatrix,n,this.settings.hitRadius,Wo);r<0&&(n.addScaledVector(Wo,-r),n.sub(rl).normalize(),(e=this.limit)==null||e.calculateLimit(n),n.multiplyScalar(this._worldSpaceBoneLength).add(rl))}}_calcWorldSpaceBoneLength(){Wo.setFromMatrixPosition(this.bone.matrixWorld),this.child?sl.setFromMatrixPosition(this.child.matrixWorld):(sl.copy(this._initialLocalChildPosition),sl.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=Wo.sub(sl).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:xp}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:xp}};function uR(n,e){let t=[],i=n;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}function Rp(n,e){n.children.forEach(t=>{e(t)||Rp(t,e)})}function dR(n){var e;let t=new Map;for(let i of n){let s=i;do{let r=((e=t.get(s))!=null?e:0)+1;if(r===n.size)return s;t.set(s,r),s=s.parent}while(s!==null)}return null}var v_=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let n=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(t=>{n.add(t)})}),Array.from(n)}get colliders(){let n=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{n.add(t)})}),Array.from(n)}addJoint(n){this._joints.add(n);let e=this._objectSpringBonesMap.get(n.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(n.bone,e)),e.add(n),this._isSortedJointsDirty=!0}addSpringBone(n){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(n)}deleteJoint(n){this._joints.delete(n),this._objectSpringBonesMap.get(n.bone).delete(n),this._isSortedJointsDirty=!0}deleteSpringBone(n){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(n)}setInitState(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.setInitState()}}reset(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.reset()}}update(n){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.update(n),Rp(t.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let n=[],e=new Set,t=new Set,i=new Set;for(let r of this._joints)this._insertJointSort(r,e,t,n,i);this._sortedJoints=n;let s=dR(i);this._ancestors=[],s&&(this._ancestors.push(s),Rp(s,r=>{var o,a;return((a=(o=this._objectSpringBonesMap.get(r))==null?void 0:o.size)!=null?a:0)>0?!0:(this._ancestors.push(r),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(n,e,t,i,s){if(t.has(n))return;if(e.has(n)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}e.add(n);let r=n.dependencies;for(let o of r){let a=!1,l=null;uR(o,c=>{let h=this._objectSpringBonesMap.get(c);if(h)for(let u of h)a=!0,this._insertJointSort(u,e,t,i,s);else a||(l=c)}),l&&s.add(l)}i.push(n),t.add(n)}_relevantChildrenUpdated(n){var e,t;return((t=(e=this._objectSpringBonesMap.get(n))==null?void 0:e.size)!=null?t:0)>0?!0:(n.updateWorldMatrix(!1,!1),!1)}},M_="VRMC_springBone_extended_collider",vp="VRMC_springBone_limit",fR=new Set(["1.0","1.0-beta"]),pR=new Set(["1.0"]),mR=new Set(["1.0","1.0-draft"]),$_=class Yo{get name(){return Yo.EXTENSION_NAME}constructor(e,t){var i,s;this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot,this.limitHelperRoot=t?.limitHelperRoot,this.useExtendedColliders=(i=t?.useExtendedColliders)!=null?i:!0,this.useLimits=(s=t?.useLimits)!=null?s:!0}afterRoot(e){return hh(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return hh(this,null,function*(){let t=yield this._v1Import(e);if(t!=null)return t;let i=yield this._v0Import(e);return i??null})}_v1Import(e){return hh(this,null,function*(){var t,i,s,r,o;let a=e.parser.json;if(!(((t=a.extensionsUsed)==null?void 0:t.indexOf(Yo.EXTENSION_NAME))!==-1))return null;let c=new v_,h=yield e.parser.getDependencies("node"),u=(i=a.extensions)==null?void 0:i[Yo.EXTENSION_NAME];if(!u)return null;let d=u.specVersion;if(!fR.has(d))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Yo.EXTENSION_NAME} specVersion "${d}"`),null;let f=(s=u.colliders)==null?void 0:s.map((_,p)=>{var m,M,v,y,P,b,R,C,T,w,U,H,B,Y,k;let N=h[_.node];if(N==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${p} attempted to reference a node #${_.node} but not found. Skipping the collider`),null;let V=_.shape,F=(m=_.extensions)==null?void 0:m[M_];if(this.useExtendedColliders&&F!=null){let K=F.specVersion;if(!pR.has(K))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${M_} specVersion "${K}". Fallbacking to the ${Yo.EXTENSION_NAME} definition`);else{let te=F.shape;if(te.sphere)return this._importSphereCollider(N,{offset:new E().fromArray((M=te.sphere.offset)!=null?M:[0,0,0]),radius:(v=te.sphere.radius)!=null?v:0,inside:(y=te.sphere.inside)!=null?y:!1});if(te.capsule)return this._importCapsuleCollider(N,{offset:new E().fromArray((P=te.capsule.offset)!=null?P:[0,0,0]),radius:(b=te.capsule.radius)!=null?b:0,tail:new E().fromArray((R=te.capsule.tail)!=null?R:[0,0,0]),inside:(C=te.capsule.inside)!=null?C:!1});if(te.plane)return this._importPlaneCollider(N,{offset:new E().fromArray((T=te.plane.offset)!=null?T:[0,0,0]),normal:new E().fromArray((w=te.plane.normal)!=null?w:[0,0,1])})}}if(V.sphere)return this._importSphereCollider(N,{offset:new E().fromArray((U=V.sphere.offset)!=null?U:[0,0,0]),radius:(H=V.sphere.radius)!=null?H:0,inside:!1});if(V.capsule)return this._importCapsuleCollider(N,{offset:new E().fromArray((B=V.capsule.offset)!=null?B:[0,0,0]),radius:(Y=V.capsule.radius)!=null?Y:0,tail:new E().fromArray((k=V.capsule.tail)!=null?k:[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${p} has no valid shape. Skipping the collider`)}),g=(r=u.colliderGroups)==null?void 0:r.map((_,p)=>{var m;return{colliders:((m=_.colliders)!=null?m:[]).map(v=>{let y=f?.[v];return y??(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${p} attempted to reference a collider #${v} but not found. Skipping the collider`),null)}).filter(v=>v!=null),name:_.name}});return(o=u.springs)==null||o.forEach((_,p)=>{var m;let M=_.joints;if(M==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${p} has no joints. Skipping the spring`);return}let v=(m=_.colliderGroups)==null?void 0:m.map(b=>{let R=g?.[b];return R??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${p} attempted to reference a collider group #${b} but not found. Skipping the collider group`),null)}).filter(b=>b!=null),y=_.center!=null?h[_.center]:void 0,P;M.forEach(b=>{if(P){let R=P.node,C=h[R],T=b.node,w=h[T],U={hitRadius:P.hitRadius,dragForce:P.dragForce,gravityPower:P.gravityPower,stiffness:P.stiffness,gravityDir:P.gravityDir!=null?new E().fromArray(P.gravityDir):void 0},H=this._importJoint(C,w,U,v);y&&(H.center=y);let B=this._tryImportLimitFromSchema(H,P);B&&(H.limit=B),c.addJoint(H)}P=b})}),c.setInitState(),c})}_v0Import(e){return hh(this,null,function*(){var t,i,s;let r=e.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRM"))!==-1))return null;let a=(i=r.extensions)==null?void 0:i.VRM,l=a?.secondaryAnimation;if(!l)return null;let c=l?.boneGroups;if(!c)return null;let h=new v_,u=yield e.parser.getDependencies("node"),d=(s=l.colliderGroups)==null?void 0:s.map((f,g)=>{var _;let p=u[f.node];return p==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${g} attempted to reference a node #${f.node} but not found. Skipping the collider group`),null):{colliders:((_=f.colliders)!=null?_:[]).map((M,v)=>{var y,P,b;let R=new E(0,0,0);return M.offset&&R.set((y=M.offset.x)!=null?y:0,(P=M.offset.y)!=null?P:0,M.offset.z?-M.offset.z:0),this._importSphereCollider(p,{offset:R,radius:(b=M.radius)!=null?b:0,inside:!1})})}});return c?.forEach((f,g)=>{let _=f.bones;_&&_.forEach(p=>{var m,M,v,y;let P=u[p];if(P==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${g} attempted to reference a node #${p} but not found. Skipping the node`);return}let b=new E;f.gravityDir?b.set((m=f.gravityDir.x)!=null?m:0,(M=f.gravityDir.y)!=null?M:0,(v=f.gravityDir.z)!=null?v:0):b.set(0,-1,0);let R=f.center!=null?u[f.center]:void 0,C={hitRadius:f.hitRadius,dragForce:f.dragForce,gravityPower:f.gravityPower,stiffness:f.stiffiness,gravityDir:b},T=(y=f.colliderGroups)==null?void 0:y.map(w=>{let U=d?.[w];return U??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} attempted to reference a collider group #${w} but not found. Skipping the collider group`),null)}).filter(w=>w!=null);P.traverse(w=>{var U;let H=(U=w.children[0])!=null?U:null,B=this._importJoint(w,H,C,T);R&&(B.center=R),h.addJoint(B)})})}),e.scene.updateMatrixWorld(),h.setInitState(),h})}_importJoint(e,t,i,s){let r=new hR(e,t,i,s);if(this.jointHelperRoot){let o=new qS(r);this.jointHelperRoot.add(o),o.renderOrder=this.jointHelperRoot.renderOrder}return r}_importSphereCollider(e,t){let i=new G_(t),s=new _p(i);if(e.add(s),this.colliderHelperRoot){let r=new pp(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importCapsuleCollider(e,t){let i=new z_(t),s=new _p(i);if(e.add(s),this.colliderHelperRoot){let r=new pp(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importPlaneCollider(e,t){let i=new V_(t),s=new _p(i);if(e.add(s),this.colliderHelperRoot){let r=new pp(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importLimitCone(e,t){let i=new W_(t);if(this.limitHelperRoot){let s=new gp(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitHinge(e,t){let i=new X_(t);if(this.limitHelperRoot){let s=new gp(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitSpherical(e,t){let i=new Y_(t);if(this.limitHelperRoot){let s=new gp(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_tryImportLimitFromSchema(e,t){var i,s,r,o;if(!this.useLimits)return;let a=(i=t.extensions)==null?void 0:i[vp];if(a!=null){let l=a.specVersion;if(!mR.has(l))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${vp} specVersion "${l}". Ignoring the limit`);else{l==="1.0-draft"&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${vp}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let c=a.limit;if(c.cone)return this._importLimitCone(e,{angle:c.cone.angle,rotation:new Ee().fromArray((s=c.cone.rotation)!=null?s:[0,0,0,1])});if(c.hinge)return this._importLimitHinge(e,{angle:c.hinge.angle,rotation:new Ee().fromArray((r=c.hinge.rotation)!=null?r:[0,0,0,1])});if(c.spherical)return this._importLimitSpherical(e,{pitch:c.spherical.pitch,yaw:c.spherical.yaw,rotation:new Ee().fromArray((o=c.spherical.rotation)!=null?o:[0,0,0,1])});console.warn("VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit");return}}}};$_.EXTENSION_NAME="VRMC_springBone";var gR=$_,q_=class{get name(){return"VRMLoaderPlugin"}constructor(n,e){var t,i,s,r,o,a,l,c,h,u;this.parser=n;let d=e?.helperRoot,f=e?.autoUpdateHumanBones;this.expressionPlugin=(t=e?.expressionPlugin)!=null?t:new ET(n),this.firstPersonPlugin=(i=e?.firstPersonPlugin)!=null?i:new bT(n),this.humanoidPlugin=(s=e?.humanoidPlugin)!=null?s:new IT(n,{helperRoot:d,autoUpdateHumanBones:f}),this.lookAtPlugin=(r=e?.lookAtPlugin)!=null?r:new YT(n,{helperRoot:d}),this.metaPlugin=(o=e?.metaPlugin)!=null?o:new ZT(n),this.mtoonMaterialPlugin=(a=e?.mtoonMaterialPlugin)!=null?a:new hS(n),this.materialsHDREmissiveMultiplierPlugin=(l=e?.materialsHDREmissiveMultiplierPlugin)!=null?l:new dS(n),this.materialsV0CompatPlugin=(c=e?.materialsV0CompatPlugin)!=null?c:new yS(n),this.springBonePlugin=(h=e?.springBonePlugin)!=null?h:new gR(n,{colliderHelperRoot:d,jointHelperRoot:d}),this.nodeConstraintPlugin=(u=e?.nodeConstraintPlugin)!=null?u:new FS(n,{helperRoot:d})}beforeRoot(){return ah(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(n){return ah(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(n)})}getMaterialType(n){let e=this.mtoonMaterialPlugin.getMaterialType(n);return e??null}extendMaterialParams(n,e){return ah(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(n,e),yield this.mtoonMaterialPlugin.extendMaterialParams(n,e)})}afterRoot(n){return ah(this,null,function*(){yield this.metaPlugin.afterRoot(n),yield this.humanoidPlugin.afterRoot(n),yield this.expressionPlugin.afterRoot(n),yield this.lookAtPlugin.afterRoot(n),yield this.firstPersonPlugin.afterRoot(n),yield this.springBonePlugin.afterRoot(n),yield this.nodeConstraintPlugin.afterRoot(n),yield this.mtoonMaterialPlugin.afterRoot(n);let e=n.userData.vrmMeta,t=n.userData.vrmHumanoid;if(e&&t){let i=new KT({scene:n.scene,expressionManager:n.userData.vrmExpressionManager,firstPerson:n.userData.vrmFirstPerson,humanoid:t,lookAt:n.userData.vrmLookAt,meta:e,materials:n.userData.vrmMToonMaterials,springBoneManager:n.userData.vrmSpringBoneManager,nodeConstraintManager:n.userData.vrmNodeConstraintManager});n.userData.vrm=i}})}};function _R(n){let e=new Set;return n.traverse(t=>{if(!t.isMesh)return;let i=t;e.add(i)}),e}function E_(n,e,t){if(e.size===1){let o=e.values().next().value;if(o.weight===1)return n[o.index]}let i=new Float32Array(n[0].count*3),s=0;if(t)s=1;else for(let o of e)s+=o.weight;for(let o of e){let a=n[o.index],l=o.weight/s;for(let c=0;c<a.count;c++)i[c*3+0]+=a.getX(c)*l,i[c*3+1]+=a.getY(c)*l,i[c*3+2]+=a.getZ(c)*l}return new Je(i,3)}function xR(n){var e;let t=_R(n.scene),i=new Map,s=(e=n.expressionManager)==null?void 0:e.expressionMap;if(s!=null)for(let[r,o]of Object.entries(s)){let a=new Set;for(let l of o.binds)if(l instanceof _h){if(l.weight!==0)for(let c of l.primitives){let h=i.get(c);h==null&&(h=new Map,i.set(c,h));let u=h.get(r);u==null&&(u=new Set,h.set(r,u)),u.add(l)}a.add(l)}for(let l of a)o.deleteBind(l)}for(let r of t){let o=i.get(r);if(o==null)continue;let a=r.geometry.morphAttributes;r.geometry.morphAttributes={};let l=r.geometry.clone();r.geometry=l;let c=l.morphTargetsRelative,h=a.position!=null,u=a.normal!=null,d={},f={},g=[];if(h||u){h&&(d.position=[]),u&&(d.normal=[]);let _=0;for(let[p,m]of o)h&&(d.position[_]=E_(a.position,m,c)),u&&(d.normal[_]=E_(a.normal,m,c)),s?.[p].addBind(new _h({index:_,weight:1,primitives:[r]})),f[p]=_,g.push(0),_++}l.morphAttributes=d,r.morphTargetDictionary=f,r.morphTargetInfluences=g}}function yh(n,e,t){if(n.getComponent)return n.getComponent(e,t);{let i=n.array[e*n.itemSize+t];return n.normalized&&(i=_t.denormalize(i,n.array)),i}}function Z_(n,e,t,i){n.setComponent?n.setComponent(e,t,i):(n.normalized&&(i=_t.normalize(i,n.array)),n.array[e*n.itemSize+t]=i)}function yR(n){var e;let t=vR(n),i=new Set;for(let u of t)i.has(u.geometry)&&(u.geometry=SR(u.geometry)),i.add(u.geometry);let s=new Map;for(let u of i){let d=u.getAttribute("skinIndex"),f=(e=s.get(d))!=null?e:new Map;s.set(d,f);let g=u.getAttribute("skinWeight"),_=MR(d,g);f.set(g,_)}let r=new Map;for(let u of t){let d=ER(u,s);r.set(u,d)}let o=[];for(let[u,d]of r){let f=!1;for(let g of o)if(wR(d,g.boneInverseMap)){f=!0,g.meshes.add(u);for(let[p,m]of d)g.boneInverseMap.set(p,m);break}f||o.push({boneInverseMap:d,meshes:new Set([u])})}let a=new Map,l=new Mp,c=new Mp,h=new Mp;for(let u of o){let{boneInverseMap:d,meshes:f}=u,g=Array.from(d.keys()),_=Array.from(d.values()),p=new Vi(g,_),m=c.getOrCreate(p);for(let M of f){let v=M.geometry.getAttribute("skinIndex"),y=l.getOrCreate(v),P=M.skeleton.bones,b=P.map(T=>h.getOrCreate(T)).join(","),R=`${y};${m};${b}`,C=a.get(R);C==null&&(C=v.clone(),bR(C,P,g),a.set(R,C)),M.geometry.setAttribute("skinIndex",C)}for(let M of f)M.bind(p,new ze)}}function vR(n){let e=new Set;return n.traverse(t=>{if(!t.isSkinnedMesh)return;let i=t;e.add(i)}),e}function MR(n,e){let t=new Set;for(let i=0;i<n.count;i++)for(let s=0;s<n.itemSize;s++){let r=yh(n,i,s);yh(e,i,s)!==0&&t.add(r)}return t}function ER(n,e){let t=new Map,i=n.skeleton,s=n.geometry,r=s.getAttribute("skinIndex"),o=s.getAttribute("skinWeight"),a=e.get(r),l=a?.get(o);if(!l)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(let c of l)t.set(i.bones[c],i.boneInverses[c]);return t}function wR(n,e){for(let[t,i]of n.entries()){let s=e.get(t);if(s!=null&&!TR(i,s))return!1}return!0}function bR(n,e,t){let i=new Map;for(let r of e)i.set(r,i.size);let s=new Map;for(let[r,o]of t.entries()){let a=i.get(o);s.set(a,r)}for(let r=0;r<n.count;r++)for(let o=0;o<n.itemSize;o++){let a=yh(n,r,o),l=s.get(a);Z_(n,r,o,l)}n.needsUpdate=!0}function TR(n,e,t){if(t=t||1e-4,n.elements.length!=e.elements.length)return!1;for(let i=0,s=n.elements.length;i<s;i++)if(Math.abs(n.elements[i]-e.elements[i])>t)return!1;return!0}var Mp=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(n){return this._objectIndexMap.get(n)}getOrCreate(n){let e=this._objectIndexMap.get(n);return e==null&&(e=this._index,this._objectIndexMap.set(n,e),this._index++),e}};function SR(n){var e,t,i,s;let r=new st;r.name=n.name,r.setIndex(n.index);for(let[o,a]of Object.entries(n.attributes))r.setAttribute(o,a);for(let[o,a]of Object.entries(n.morphAttributes)){let l=o;r.morphAttributes[l]=a.concat()}r.morphTargetsRelative=n.morphTargetsRelative,r.groups=[];for(let o of n.groups)r.addGroup(o.start,o.count,o.materialIndex);return r.boundingSphere=(t=(e=n.boundingSphere)==null?void 0:e.clone())!=null?t:null,r.boundingBox=(s=(i=n.boundingBox)==null?void 0:i.clone())!=null?s:null,r.drawRange.start=n.drawRange.start,r.drawRange.count=n.drawRange.count,r.userData=n.userData,r}function w_(n){if(Object.values(n).forEach(e=>{e?.isTexture&&e.dispose()}),n.isShaderMaterial){let e=n.uniforms;e&&Object.values(e).forEach(t=>{let i=t.value;i?.isTexture&&i.dispose()})}n.dispose()}function RR(n){let e=n.geometry;e&&e.dispose();let t=n.skeleton;t&&t.dispose();let i=n.material;i&&(Array.isArray(i)?i.forEach(s=>w_(s)):i&&w_(i))}function AR(n){n.traverse(RR)}function CR(n,e){var t,i;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");let s=(t=e?.experimentalSameBoneCounts)!=null?t:!1,r=[];n.traverse(l=>{l.type==="SkinnedMesh"&&r.push(l)});let o=new Map,a=0;for(let l of r){let h=l.geometry.getAttribute("skinIndex");if(o.has(h))continue;let u=new Map,d=new Map;for(let f=0;f<h.count;f++)for(let g=0;g<h.itemSize;g++){let _=yh(h,f,g),p=u.get(_);p==null&&(p=u.size,u.set(_,p),d.set(p,_)),Z_(h,f,g,p)}h.needsUpdate=!0,o.set(h,d),a=Math.max(a,u.size)}for(let l of r){let h=l.geometry.getAttribute("skinIndex"),u=o.get(h),d=[],f=[],g=s?a:u.size;for(let p=0;p<g;p++){let m=(i=u.get(p))!=null?i:0;d.push(l.skeleton.bones[m]),f.push(l.skeleton.boneInverses[m])}let _=new Vi(d,f);l.bind(_,new ze)}}function PR(n,e){let t=n.position.count,i=new Array(t),s=0,r=e.array;for(let o=0;o<r.length;o++){let a=r[o];i[a]||(i[a]=!0,s++)}return{isVertexUsed:i,vertexCount:t,verticesUsed:s}}function IR(n){let e=[],t=[],i=0;for(let s=0;s<n.length;s++)if(n[s]){let r=i++;e[s]=r,t[r]=s}return{originalIndexNewIndexMap:e,newIndexOriginalIndexMap:t}}function LR(n,e){var t,i,s,r;e.name=n.name,e.morphTargetsRelative=n.morphTargetsRelative,n.groups.forEach(o=>{e.addGroup(o.start,o.count,o.materialIndex)}),e.boundingBox=(i=(t=n.boundingBox)==null?void 0:t.clone())!=null?i:null,e.boundingSphere=(r=(s=n.boundingSphere)==null?void 0:s.clone())!=null?r:null,e.setDrawRange(n.drawRange.start,n.drawRange.count),e.userData=n.userData}function NR(n,e,t){let i=e.array,s=new i.constructor(i.length);for(let r=0;r<i.length;r++){let o=i[r];s[r]=t[o]}n.setIndex(new Je(s,e.itemSize,e.normalized))}function vh(n,e,t){let i=n.constructor,s=new i(e.length*t),r=!0;for(let o=0;o<e.length;o++){let l=e[o]*t,c=o*t;for(let h=0;h<t;h++){let u=n[l+h];s[c+h]=u,r=r&&u===0}}return[s,r]}function DR(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n))if(r.isInterleavedBufferAttribute){let o=r,a=o.data,l=(e=t.get(a))!=null?e:[];t.set(a,l),l.push([s,o])}else{let o=r;i.push([s,o])}return[t,i]}function UR(n,e,t){let[i,s]=DR(e);for(let[r,o]of i){let a=r.array,{stride:l}=r,[c,h]=vh(a,t,l),u=new Zs(c,l);u.setUsage(r.usage);for(let[d,f]of o){let{itemSize:g,offset:_,normalized:p}=f,m=new js(u,g,_,p);n.setAttribute(d,m)}}for(let[r,o]of s){let a=o.array,{itemSize:l,normalized:c}=o,[h,u]=vh(a,t,l);n.setAttribute(r,new Je(h,l,c))}}function OR(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n)){let o=s;for(let a=0;a<r.length;a++){let l=r[a];if(l.isInterleavedBufferAttribute){let c=l,h=c.data,u=(e=t.get(h))!=null?e:[];t.set(h,u),u.push([o,a,c])}else{let c=l;i.push([o,a,c])}}}return[t,i]}function HR(n,e,t){var i,s;let r=!0,[o,a]=OR(e),l={};for(let[c,h]of o){let u=c.array,{stride:d}=c,[f,g]=vh(u,t,d);r=r&&g;let _=new Zs(f,d);_.setUsage(c.usage);for(let[p,m,M]of h){let{itemSize:v,offset:y,normalized:P}=M,b=new js(_,v,y,P);(i=l[p])!=null||(l[p]=[]),l[p][m]=b}}for(let[c,h,u]of a){let d=u,f=d.array,{itemSize:g,normalized:_}=d,[p,m]=vh(f,t,g);r=r&&m,(s=l[c])!=null||(l[c]=[]),l[c][h]=new Je(p,g,_)}n.morphAttributes=r?{}:l}function kR(n){let e=new Map;n.traverse(t=>{if(!t.isMesh)return;let i=t,s=i.geometry,r=s.index;if(r==null)return;let o=e.get(s);if(o!=null){i.geometry=o;return}let{isVertexUsed:a,vertexCount:l,verticesUsed:c}=PR(s.attributes,r);if(c===l)return;let{originalIndexNewIndexMap:h,newIndexOriginalIndexMap:u}=IR(a),d=new st;LR(s,d),e.set(s,d),NR(d,r,h),UR(d,s.attributes,u),HR(d,s.morphAttributes,u),i.geometry=d}),Array.from(e.keys()).forEach(t=>{t.dispose()})}function BR(n){var e;((e=n.meta)==null?void 0:e.metaVersion)==="0"&&(n.scene.rotation.y=Math.PI)}var bs=class{constructor(){}};bs.combineMorphs=xR;bs.combineSkeletons=yR;bs.deepDispose=AR;bs.removeUnnecessaryJoints=CR;bs.removeUnnecessaryVertices=kR;bs.rotateVRM0=BR;var me=n=>document.getElementById(n),St=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),rm=600,om=1440,Dh=3,j_=20,Vp=50,Xn=[{name:"Human",strong:"Balanced; levels up 10% faster",weak:"No special affinity",h:1.75,life:80,xp:1.1,mag:1,phy:1,hp:1,spd:1},{name:"Elf",strong:"+30% spell power, +25% mana",weak:"-15% physical strength",h:1.85,life:400,xp:1,mag:1.3,phy:.85,hp:1,spd:1,ears:"elf"},{name:"Beastkin",strong:"+30% strength, +20% speed",weak:"-20% mana",h:1.9,life:90,xp:1,mag:.8,phy:1.3,hp:1,spd:1.2,ears:"beast"},{name:"Dwarf",strong:"Earth magic and defence; +30% health",weak:"-15% speed",h:1.35,life:250,xp:1,mag:1,phy:1,hp:1.3,spd:.85},{name:"Spiritborn",strong:"One chosen element at +50%",weak:"-30% to the opposite element",h:1.7,life:150,xp:1,mag:1.15,phy:1,hp:1,spd:1,halo:!0}],Ls=[{name:"Mage",weapon:"Staff",skills:"Spirit Bolt, Mana Shield",color:5918672,magic:!0},{name:"Swordsman",weapon:"Sword",skills:"Rising Slash, Parry",color:13225688},{name:"Martial Artist",weapon:"Fists",skills:"Iron Palm, Stone Skin",color:13392435},{name:"Elementalist",weapon:"Element",skills:"Element Burst, Element Ward",color:3388314,magic:!0}],Sl=[["Fire",16738858],["Water",3842303],["Wind",10481864],["Earth",12619856],["Lightning",15921754]],FR=["Male","Female"],Gn={village:{name:"Village clothes",tint:14734004,note:"Simple linen clothes. No bonus."},traveler:{name:"Traveler's coat",price:60,tint:8021584,acc:"cape",accCol:3103300,note:"+5% move speed",speed:1.05},hunter:{name:"Hunter's leathers",price:120,tint:9068090,acc:"pads",accCol:6964260,note:"+10 max health",hp:10},scholar:{name:"Scholar's robe",price:150,tint:3820678,acc:"robe",accCol:2898544,note:"+10% meditation XP",med:1.1},festival:{name:"Festival silks",price:220,tint:14704762,acc:"sash",accCol:15777856,note:"Villagers like you more (small XP when you greet them)"},sect:{name:"Azure Pine robe",merit:120,tint:6985448,acc:"robe",accCol:15266047,note:"+10% XP from sect missions"}},ln={copper:{name:"Copper ore",tier:"Common",price:4,ore:1},iron:{name:"Iron ore",tier:"Fine",price:10,ore:1},starsilver:{name:"Starsilver",tier:"Rare",price:45,ore:1},dewleaf:{name:"Dewleaf",tier:"Common",price:3},moonpetal:{name:"Moonpetal",tier:"Fine",price:9},emberroot:{name:"Emberroot",tier:"Fine",price:8},silverfern:{name:"Silverfern",tier:"Fine",price:7},berries:{name:"Sweetberries",tier:"Common",price:1,use:"Eat",note:"restores energy"},browncap:{name:"Brown cap mushroom",tier:"Common",price:2,use:"Eat",note:"edible"},redcap:{name:"Red cap mushroom",tier:"Common",price:6,use:"Eat",note:"poisonous! Mira buys them for medicine"},foxcore:{name:"Fox spirit core",tier:"Fine",price:7},tusk:{name:"Goblin tusk",tier:"Common",price:5},healpill:{name:"Healing pill",tier:"Fine",use:"Use",note:"restores all health"},spiritpill:{name:"Spirit-gathering pill",tier:"Rare",use:"Use",note:"a burst of XP"},parcel:{name:"Sealed parcel",tier:""}},_x={Common:"#d8d8d8",Fine:"#7ee08a",Rare:"#7ab8ff",Treasure:"#f1c86a"},Rn=[{name:"Copper",jobs:0,lv:1},{name:"Iron",jobs:3,lv:5},{name:"Silver",jobs:8,lv:12},{name:"Gold",jobs:15,lv:22},{name:"Jade",jobs:25,lv:32}],zR=[null,{coins:20,ore:{copper:2}},{coins:40,ore:{copper:3}},{coins:60,ore:{iron:2}},{coins:90,ore:{iron:4}},{coins:150,ore:{iron:3,starsilver:1}}],Wh=[{id:"fox2",board:"guild",rank:0,type:"hunt",target:"fox",need:2,title:"Thin the spirit foxes",text:"Foxes raid the hen houses at the forest edge. Defeat 2 spirit foxes in Whisperpine Forest.",coins:18,xp:40},{id:"dew3",board:"guild",rank:0,type:"gather",target:"dewleaf",need:3,title:"Dewleaf for the herb shop",text:"Bring 3 Dewleaf. It grows beside the forest path. You need a sickle.",coins:15,xp:25},{id:"berry",board:"guild",rank:0,type:"gather",target:"berries",need:6,title:"Sweetberries for the bakery",text:"Pick 6 Sweetberries from the bushes around the village and the forest.",coins:10,xp:15},{id:"cop3",board:"guild",rank:0,type:"gather",target:"copper",need:3,title:"Copper for the smithy",text:"Bring 3 Copper ore from the rocks in the Emberstone Hills, west of the village. Needs a pickaxe and the mining lesson.",coins:22,xp:30},{id:"deliv",board:"guild",rank:0,type:"deliver",need:1,title:"Deliver a parcel",text:"Carry a sealed parcel and hand it over by talking to them.",coins:10,xp:20},{id:"gob4",board:"guild",rank:1,type:"hunt",target:"goblin",need:4,title:"Goblins in the Warren",text:"Goblins from Hollowroot Warren stole grain. Defeat 4 goblins.",coins:40,xp:90},{id:"iron2",board:"guild",rank:1,type:"gather",target:"iron",need:2,title:"Iron from the deep",text:"Bring 2 Iron ore. It is found in the deeper chambers of Hollowroot Warren.",coins:35,xp:50},{id:"moon2",board:"guild",rank:1,type:"gather",target:"moonpetal",need:2,title:"Moonpetals at night",text:"Bring 2 Moonpetals from the shore of Mistveil Lake. They only open after dark.",coins:30,xp:45},{id:"clear",board:"guild",rank:2,type:"clear",need:1,title:"Clear Hollowroot Warren",text:"Reach the deepest chamber and defeat Gnarltooth, the goblin chieftain.",coins:90,xp:220},{id:"s_fox",board:"sect",type:"hunt",target:"fox",need:3,title:"Guard the herb terraces",text:"Spirit foxes dig up the sect herb beds. Defeat 3.",merit:40,xp:60},{id:"s_gob",board:"sect",type:"hunt",target:"goblin",need:5,title:"Temper your blade on goblins",text:"Defeat 5 goblins in Hollowroot Warren.",merit:60,xp:120},{id:"s_iron",board:"sect",type:"gather",target:"iron",need:3,title:"Ore for the sect forge",text:"Bring 3 Iron ore for the sect forge.",merit:50,xp:70},{id:"s_ember",board:"sect",type:"gather",target:"emberroot",need:2,title:"Emberroot for the pill hall",text:"Bring 2 Emberroot from the Emberstone Hills.",merit:35,xp:50}],vi={practice_sword:{name:"Wooden practice sword",kind:"sword",pow:.8,price:15,wood:1},rusty_sword:{name:"Rusty old sword",kind:"sword",pow:1},iron_sword:{name:"Iron longsword",kind:"sword",pow:1.3,price:90},wraps:{name:"Cloth fist wraps",kind:"fist",pow:.9,price:10},gauntlets:{name:"Iron gauntlets",kind:"fist",pow:1.3,price:80},apprentice_staff:{name:"Apprentice's staff",kind:"staff",pow:.85,price:20},oak_staff:{name:"Spirit-oak staff",kind:"staff",pow:1.3,price:95},focus:{name:"Focus crystal",kind:"focus",pow:.9,price:25},spirit_focus:{name:"Spirit crystal",kind:"focus",pow:1.3,price:95}},Xh=["staff","sword","fist","focus"],xx=["apprentice_staff","practice_sword","wraps","focus"],yx=["oak_staff","iron_sword","gauntlets","spirit_focus"],Uh={sword:"Swordplay",fist:"Fist fighting",magic:"Spellcasting",mining:"Mining",herbalism:"Herbalism",alchemy:"Alchemy",smithing:"Smithing",riding:"Riding",persuasion:"Persuasion",stealth:"Stealth"},Oh=[{name:"the rune stone",x:4,z:-4,lv:1,mult:1,y:.45},{name:"the lake shrine stone",x:51,z:66,lv:5,mult:1.5,y:.3},{name:"the ember vent",x:-48,z:4,lv:10,mult:2,y:.3}],Di={x:-26,z:46},Gp=[["copper",-42,-6],["copper",-47,8],["copper",-50,-18],["copper",-38,-26],["copper",395.5,-4.5],["copper",405.5,3],["iron",394.5,-21],["iron",406,-18.5],["iron",396.5,-50],["starsilver",412,-51],["dewleaf",6.5,40],["dewleaf",-7.5,46],["dewleaf",8.5,57],["dewleaf",-8.5,64],["dewleaf",6,74],["dewleaf",-7,86],["moonpetal",47.2,60],["moonpetal",54,44],["moonpetal",88,75],["moonpetal",70,82.6],["emberroot",-44,2],["emberroot",-53,-10],["emberroot",-41,-15],["silverfern",-15,58],["silverfern",20,66],["silverfern",-30,78]],VR={dewleaf:{leaf:7323482},moonpetal:{leaf:5214058},emberroot:{leaf:9062954},silverfern:{leaf:8038552}};function vx(n){return n.look===void 0&&(n.look=0),n.outfit||(n.outfit="village"),n.wardrobe||(n.wardrobe=["village"]),n.inv||(n.inv={}),n.tools||(n.tools={}),n.skills||(n.skills={}),n.quests||(n.quests=[]),n.merit||(n.merit=0),n.nodes||(n.nodes={}),n.chest||(n.chest={}),n.gear||(n.gear=0),n.liked||(n.liked={}),n.sk||(n.sk={}),n.rel||(n.rel={}),n.keys||(n.keys=[]),n.held||(n.held=[]),n.dead||(n.dead=[]),n.found||(n.found={}),n.bounty||(n.bounty=0),n.charges||(n.charges=[]),n.herd||(n.herd=[{name:"Bramble",sex:"mare",born:n.age-8},{name:"Ash",sex:"stallion",born:n.age-6},{name:"Pip",sex:"foal",born:n.age-.4},{name:"Clover",sex:"mare",born:n.age-5}]),n.horse===!0&&(n.horse="Clover"),n.weapon===void 0&&(n.weapon=xx[n.cls]),n.weapons||(n.weapons=n.weapon?[n.weapon]:[]),n}var dr=[{name:"Mortal Shell",min:1,max:9,bonus:0},{name:"Awakened Vein",min:10,max:19,bonus:20},{name:"Flowing Core",min:20,max:29,bonus:50},{name:"Radiant Soul",min:30,max:39,bonus:100},{name:"Sky Sovereign",min:40,max:50,bonus:200}],ji=n=>dr.reduce((e,t,i)=>n>=t.min?i:e,0),dl=n=>Math.round(40*Math.pow(n,1.45)),Yh=n=>Xn[n.race].life+dr.slice(0,ji(n.level)+1).reduce((e,t)=>e+t.bonus,0),GR=n=>n*n*(3-2*n),Wp=n=>n>=j_?1:.5+.5*GR(Math.min(1,Math.max(0,(n-Dh)/(j_-Dh)))),am=n=>Xn[n.race].h*Wp(n.age),Ki=n=>(80+n.level*12)*Xn[n.race].hp+(n.outfit&&Gn[n.outfit].hp||0),WR=n=>Math.min(12,Math.max(0,(n-60)*.4)),Lp="ninefold-life-v1",lm={get(){try{return JSON.parse(localStorage.getItem(Lp))}catch{return null}},set(n){try{localStorage.setItem(Lp,JSON.stringify(n))}catch{}},erase(){try{localStorage.removeItem(Lp)}catch{}cm.erase()}},cm={db:null,uid:null,ready:null,last:0,busy:!1,init(){return this.ready||(this.ready=(async()=>{try{if(!window.claude||!claude.use)return!1;let n=new Promise(i=>setTimeout(()=>i(null),12e3)),[e,t]=await Promise.race([Promise.all([claude.use("db"),claude.use("user")]),n.then(()=>[null,null])]);return!e||!t?!1:(this.uid=await t.id(),this.db=e,!!this.uid)}catch(n){return console.warn("cloud",n),!1}})())},doc(){return this.db.doc(`data/users/${this.uid}/game`)},async get(){if(!await this.init())return null;try{let n=await Promise.race([this.doc().get(),new Promise(t=>setTimeout(()=>t(null),1e4))]);if(!n||!n.exists)return null;let e=n.data();return e&&e.life?JSON.parse(e.life):null}catch(n){return console.warn("cloud get",n),null}},async set(n,e){let t=Date.now();if(!(this.busy||!e&&t-this.last<15e3)&&await this.init()){this.busy=!0,this.last=t;try{await this.doc().set({life:JSON.stringify(n),savedAt:t})}catch(i){console.warn("cloud set",i)}this.busy=!1}},async erase(){if(await this.init())try{await this.doc().set({life:"",savedAt:Date.now()})}catch{}}},x=null,Ct="loading",Ts=null,Qo=1,Vn=!1,fl=!1,On=1,hm=0,ur=matchMedia("(pointer:coarse)").matches,Pn=new Cc({antialias:!0,powerPreference:"high-performance"});Pn.setPixelRatio(Math.min(devicePixelRatio,ur?1.5:2));Pn.setSize(innerWidth,innerHeight);Pn.shadowMap.enabled=!0;Pn.shadowMap.type=ff;Pn.toneMapping=pf;Pn.toneMappingExposure=.9;document.body.prepend(Pn.domElement);var ie=new ka;ie.fog=new Pc(11059416,.0085);var _i=new en(60,innerWidth/innerHeight,.05,2e3);addEventListener("resize",()=>{Pn.setSize(innerWidth,innerHeight),_i.aspect=innerWidth/innerHeight,_i.updateProjectionMatrix()});var yl=new zo;yl.scale.setScalar(4e3);ie.add(yl);var ea=yl.material.uniforms;ea.turbidity.value=6;ea.rayleigh.value=1.6;ea.mieCoefficient.value=.004;ea.mieDirectionalG.value=.8;var zr=new Yc(13624319,5925434,.6);ie.add(zr);var gi=new Nr(16777215,2.4);gi.castShadow=!0;gi.shadow.mapSize.set(ur?1536:2048,ur?1536:2048);Object.assign(gi.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:300});gi.shadow.bias=-4e-4;gi.shadow.normalBias=.04;ie.add(gi,gi.target);var hl=new Nr(10466559,.3);ie.add(hl);var XR=new No(Pn),Mx=new ka,Hh=new zo;Hh.scale.setScalar(100);Mx.add(Hh);var al=null,K_=-99,Np=(()=>{let n=new st,e=[];for(let i=0;i<1500;i++){let s=Math.random()*Math.PI*2,r=Math.random()*.95+.05,o=900;e.push(o*Math.cos(s)*Math.sqrt(1-r*r),o*r,o*Math.sin(s)*Math.sqrt(1-r*r))}n.setAttribute("position",new ut(e,3));let t=new Uo(n,new Pr({color:16777215,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1}));return ie.add(t),t})(),Sh=new Xe(new Mt(18,24,12),new Et({color:15265535,fog:!1}));ie.add(Sh);function vn(n,e,t=1,i=!0){let s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d");e(r,n);let o=new Oo(s);return o.wrapS=o.wrapT=Pi,o.repeat.set(t,t),o.anisotropy=Math.min(8,Pn.capabilities.getMaxAnisotropy()),i&&(o.colorSpace=Zt),o}var D=(n=>()=>(n=n*16807%2147483647)/2147483647)(1234);function Ji(n,e,t,i,s){for(let r=0;r<t;r++){let o=s?255:0;n.fillStyle=`rgba(${o},${o},${o},${D()*i})`,n.fillRect(D()*e,D()*e,1+D()*2,1+D()*2)}}var Ye={};Ye.wood=vn(512,(n,e)=>{n.fillStyle="#7a4e2c",n.fillRect(0,0,e,e);for(let t=0;t<4;t++){let i=t*e/4;n.fillStyle=["#7d512e","#734a29","#82562f","#6f4627"][t],n.fillRect(0,i,e,e/4);for(let s=0;s<40;s++){n.strokeStyle=`rgba(40,20,8,${.1+D()*.2})`,n.lineWidth=.6+D(),n.beginPath();let r=i+D()*e/4;n.moveTo(0,r);for(let o=0;o<=e;o+=16)n.lineTo(o,r+Math.sin(o*.02+s)*2+(D()-.5)*1.5);n.stroke()}n.fillStyle="rgba(20,10,4,.6)",n.fillRect(0,i,e,2);for(let s=0;s<2;s++){let r=D()*e,o=i+10+D()*(e/4-20);n.fillStyle="rgba(45,22,8,.5)",n.beginPath(),n.ellipse(r,o,7,4,0,0,7),n.fill()}}Ji(n,e,4e3,.08,!1)});Ye.darkwood=vn(512,(n,e)=>{n.drawImage(Ye.wood.image,0,0),n.fillStyle="rgba(25,12,5,.55)",n.fillRect(0,0,e,e)});Ye.plaster=vn(512,(n,e)=>{n.fillStyle="#e7dcc4",n.fillRect(0,0,e,e);for(let t=0;t<260;t++)n.fillStyle=`rgba(${150+D()*60},${130+D()*50},${100+D()*40},${D()*.12})`,n.beginPath(),n.arc(D()*e,D()*e,4+D()*30,0,7),n.fill();Ji(n,e,9e3,.09,!1),Ji(n,e,4e3,.1,!0)});Ye.stone=vn(512,(n,e)=>{n.fillStyle="#6d6a64",n.fillRect(0,0,e,e);for(let t=0;t<8;t++)for(let i=0;i<6;i++){let s=i*e/6+t%2*e/12,r=t*e/8,o=e/6-6,a=e/8-6,l=95+D()*50;n.fillStyle=`rgb(${l},${l-4},${l-10})`,n.beginPath(),n.roundRect(s+3,r+3,o,a,10),n.fill(),n.fillStyle="rgba(255,255,255,.07)",n.fillRect(s+6,r+5,o-8,4)}Ji(n,e,8e3,.15,!1)});Ye.cobble=vn(512,(n,e)=>{n.fillStyle="#5b544b",n.fillRect(0,0,e,e);for(let t=0;t<420;t++){let i=D()*e,s=D()*e,r=10+D()*9,o=95+D()*40;n.fillStyle=`rgb(${o},${o-8},${o-20})`,n.beginPath(),n.ellipse(i,s,r,r*(.7+D()*.3),D()*3,0,7),n.fill(),n.fillStyle="rgba(255,255,255,.05)",n.beginPath(),n.ellipse(i-2,s-3,r*.6,r*.4,0,0,7),n.fill()}Ji(n,e,6e3,.12,!1)},1);Ye.roof=vn(512,(n,e)=>{n.fillStyle="#5a2a1c",n.fillRect(0,0,e,e);let t=10,i=8;for(let s=0;s<t;s++)for(let r=0;r<=i;r++){let o=r*e/i-s%2*e/i/2,a=s*e/t,l=e/i-3,c=e/t+8,h=D()*30;n.fillStyle=`rgb(${130+h},${55+h/2},${38+h/3})`,n.beginPath(),n.roundRect(o,a,l,c,[0,0,14,14]),n.fill(),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(o,a+c-4,l,4)}Ji(n,e,6e3,.12,!1)});Ye.grass=vn(512,(n,e)=>{n.fillStyle="#4f7a35",n.fillRect(0,0,e,e);for(let t=0;t<400;t++)n.fillStyle=`rgba(${40+D()*50},${90+D()*60},${25+D()*30},${D()*.25})`,n.beginPath(),n.arc(D()*e,D()*e,6+D()*40,0,7),n.fill();for(let t=0;t<14e3;t++){let i=D()*e,s=D()*e;n.strokeStyle=`rgba(${60+D()*80},${110+D()*90},${30+D()*40},${.4+D()*.4})`,n.lineWidth=1,n.beginPath(),n.moveTo(i,s),n.lineTo(i+(D()-.5)*3,s-3-D()*5),n.stroke()}},60);Ye.dirt=vn(512,(n,e)=>{n.fillStyle="#8a7152",n.fillRect(0,0,e,e);for(let t=0;t<300;t++)n.fillStyle=`rgba(${90+D()*60},${70+D()*40},${45+D()*30},${D()*.35})`,n.beginPath(),n.arc(D()*e,D()*e,3+D()*25,0,7),n.fill();for(let t=0;t<500;t++){let i=100+D()*80;n.fillStyle=`rgb(${i},${i-10},${i-25})`,n.beginPath(),n.arc(D()*e,D()*e,1+D()*3,0,7),n.fill()}Ji(n,e,8e3,.15,!1)},1);Ye.bark=vn(256,(n,e)=>{n.fillStyle="#4a3222",n.fillRect(0,0,e,e);for(let t=0;t<70;t++){n.strokeStyle=`rgba(${20+D()*30},${12+D()*20},6,${.5+D()*.5})`,n.lineWidth=1+D()*3,n.beginPath();let i=D()*e;n.moveTo(i,0);for(let s=0;s<=e;s+=12)n.lineTo(i+Math.sin(s*.05+t)*4,s);n.stroke()}Ji(n,e,3e3,.2,!0)});Ye.needles=vn(256,(n,e)=>{n.fillStyle="#1d4a2a",n.fillRect(0,0,e,e);for(let t=0;t<5e3;t++){let i=D()*e,s=D()*e,r=D()*6.3;n.strokeStyle=`rgba(${20+D()*50},${70+D()*80},${30+D()*40},.7)`,n.lineWidth=1,n.beginPath(),n.moveTo(i,s),n.lineTo(i+Math.cos(r)*5,s+Math.sin(r)*5),n.stroke()}});Ye.quilt=vn(512,(n,e)=>{let t=["#2f4f8f","#7a2e3a","#c9a14a","#3b6e4f","#e4dccb","#5b3a7a"],s=e/6;for(let r=0;r<6;r++)for(let o=0;o<6;o++)n.fillStyle=t[(r*2+o*3+r*o%2)%t.length],n.fillRect(o*s,r*s,s,s),n.strokeStyle="rgba(255,255,255,.35)",n.setLineDash([4,4]),n.lineWidth=2,n.strokeRect(o*s+5,r*s+5,s-10,s-10),n.setLineDash([]),n.fillStyle="rgba(255,255,255,.18)",n.beginPath(),n.moveTo(o*s+s/2,r*s+12),n.lineTo(o*s+s-12,r*s+s/2),n.lineTo(o*s+s/2,r*s+s-12),n.lineTo(o*s+12,r*s+s/2),n.fill();for(let r=0;r<e;r+=3)n.fillStyle="rgba(0,0,0,.05)",n.fillRect(0,r,e,1),n.fillRect(r,0,1,e)});Ye.linen=vn(256,(n,e)=>{n.fillStyle="#efe9dc",n.fillRect(0,0,e,e);for(let t=0;t<e;t+=2)n.fillStyle="rgba(120,100,70,.06)",n.fillRect(0,t,e,1),n.fillRect(t,0,1,e);Ji(n,e,3e3,.05,!1)});Ye.rug=vn(512,(n,e)=>{n.fillStyle="#7a2420",n.fillRect(0,0,e,e),n.strokeStyle="#d8b25a",n.lineWidth=14,n.strokeRect(24,24,e-48,e-48),n.strokeStyle="#1f3a5a",n.lineWidth=8,n.strokeRect(52,52,e-104,e-104);for(let t=0;t<5;t++){n.fillStyle=["#d8b25a","#1f3a5a","#e8dcc0"][t%3],n.beginPath();let i=e/2,s=150-t*28;n.moveTo(i,i-s),n.lineTo(i+s,i),n.lineTo(i,i+s),n.lineTo(i-s,i),n.fill()}for(let t=0;t<e;t+=2)n.fillStyle="rgba(0,0,0,.06)",n.fillRect(0,t,e,1);Ji(n,e,6e3,.08,!0)});Ye.books=vn(256,(n,e)=>{let t=0;for(;t<e;){let i=8+D()*14;n.fillStyle=`hsl(${D()*360},${30+D()*40}%,${20+D()*25}%)`,n.fillRect(t,0,i,e),n.fillStyle="rgba(230,200,120,.6)",n.fillRect(t+2,e*.2,i-4,3),n.fillRect(t+2,e*.75,i-4,3),t+=i+1}});Ye.water=vn(256,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<400;t++){n.strokeStyle=`rgba(255,255,255,${D()*.15})`,n.lineWidth=2,n.beginPath();let i=D()*e,s=D()*e;n.arc(i,s,5+D()*25,0,3),n.stroke()}},8,!1);var J_={};function Ex(n,e){return J_[n]||(J_[n]=e())}var Q=n=>new Gi(Object.assign({roughness:.85},n)),Wt=(n,e,t)=>{let i=n.clone();return i.needsUpdate=!0,i.repeat.set(e,t),i},z={wood:Q({map:Ye.wood,roughness:.7}),darkwood:Q({map:Ye.darkwood,roughness:.65}),beam:Q({map:Wt(Ye.darkwood,.3,2),roughness:.75}),plaster:Q({map:Wt(Ye.plaster,2,1.2),roughness:.95}),stone:Q({map:Wt(Ye.stone,3,.6),roughness:.95}),roof:Q({map:Wt(Ye.roof,3,2),roughness:.8,side:gt}),floor:Q({map:Wt(Ye.wood,3,3),roughness:.6}),quilt:Q({map:Ye.quilt,roughness:.95}),linen:Q({map:Ye.linen,roughness:1}),rug:Q({map:Ye.rug,roughness:1}),iron:Q({color:2763310,metalness:.8,roughness:.45}),brass:Q({color:13214026,metalness:.9,roughness:.3}),glass:Q({color:2241348,roughness:.1,metalness:.2,emissive:16754784,emissiveIntensity:0}),candle:Q({color:15985362,roughness:.6}),flame:new Et({color:16760928}),bark:Q({map:Wt(Ye.bark,1,3)}),needles:Q({map:Ye.needles,roughness:.95}),cloth:n=>Ex("cloth"+n,()=>Q({color:n,roughness:.95}))},ta=[];function Ge(n,e,t,i,s=9,r=0){let o=Math.abs(Math.cos(r))*t+Math.abs(Math.sin(r))*i,a=Math.abs(Math.sin(r))*t+Math.abs(Math.cos(r))*i,l={x0:n-o/2,x1:n+o/2,z0:e-a/2,z1:e+a/2,y1:s};return ta.push(l),l}function I(n,e,t=0,i=0,s=0,r=ie,o=!0){let a=new Xe(n,e);return a.position.set(t,i,s),a.castShadow=o,a.receiveShadow=!0,r.add(a),a}var ot=(n,e,t,i=.03,s=3)=>new oh(n,e,t,s,Math.min(i,n/2-.001,e/2-.001,t/2-.001)),Le=(n,e,t)=>new Ii(n,e,t);function An(n,e=1){let t=n.attributes.position,i=n.attributes.normal,s=n.attributes.uv;for(let r=0;r<t.count;r++){let o=Math.abs(i.getX(r));Math.abs(i.getY(r))>.5?s.setXY(r,t.getX(r)*e,t.getZ(r)*e):o>.5?s.setXY(r,t.getZ(r)*e,t.getY(r)*e):s.setXY(r,t.getX(r)*e,t.getY(r)*e)}return s.needsUpdate=!0,n}var Rh=(n,e,t=12)=>{let i=[],s=[[0,0],[1,0],[1,.05],[.7,.08],[.75,.2],[.55,.3],[.6,.7],[.85,.78],[.6,.85],[.7,.93],[.4,1],[0,1.04]];for(let[r,o]of s)i.push(new de(r*e,o*n));return new za(i,t)},Ui=[[24,175],[30,150],[40,128],[50,106],[60,86],[66,74],[70,60],[86,50],[108,42],[130,30],[155,18],[185,6]].map(([n,e])=>new de(n,e)),Mh=4.3;function Gr(n,e){let t=1e9;for(let i=0;i<Ui.length-1;i++){let s=Ui[i],r=Ui[i+1],o=r.x-s.x,a=r.y-s.y,l=Math.max(0,Math.min(1,((n-s.x)*o+(e-s.y)*a)/(o*o+a*a))),c=n-s.x-o*l,h=e-s.y-a*l,u=c*c+h*h;u<t&&(t=u)}return Math.sqrt(t)}var YR=(n,e)=>Math.max(0,1-Math.min(Gr(n,e),Math.max(0,Math.hypot(n-70,e-60)-21))/30);function wx(n,e,t){let i=Gr(n,e);if(i>16)return t;let s=Math.min(1,Math.max(0,(i-6)/10));return t*=s*s*(3-2*s),i<5.2&&(t=Math.min(t,-1.15*(1-(i/5.2)**2))),t}var $h={varendell:{name:"Kingdom of Varendell",ruler:"King Aldous of Varenhold",law:["Killing, assault and theft are crimes. The guards need a witness to arrest you, must tell you the charge, and you may stand trial.","Children under 12 cannot be charged with a crime; their family answers for them.","Anyone may travel the king's roads by day or night.","Nobles may carry swords in town. Commoners keep blades sheathed."]},silverleaf:{name:"the Silverleaf Concord",ruler:"the Elder Council of Silverbough",law:["Felling a living tree inside elven land is a crime.","Outsiders are welcome only between dawn and dusk.","Killing and theft are judged by the Elder Council.","Elves come of age at 12 for the lantern rule, but count as adults only at 100."]},ashmane:{name:"the Ashmane clans",ruler:"the Chieftain of the Ashmane",law:["Strength is respected: outsiders must be level 10 or stronger to enter a clan camp.","A duel agreed by both fighters is not a crime.","Theft is punished by exile from every clan camp.","Children run free from age 8."]},ironhold:{name:"Ironhold Deeps",ruler:"Forge-lord Thrain of Deepforge",law:["Outsiders pay a 5-coin gate toll the first time they enter.","Fire magic is forbidden inside the halls.","Breaking a contract is a crime, as bad as theft.","Young dwarves may not leave the hold before 15: the tunnels are dangerous."]}},Ot=[{id:"lanternleaf",name:"Lanternleaf",kingdom:"silverleaf",race:1,x:-45,z:-235,r:40,size:"village",minAge:12,guardName:"Sentinel Faelan",rules:["Children of Lanternleaf stay inside the lantern ring until they are 12.","Outsiders may visit only by day (6:00 to 19:30).","Do not climb the giant trees without an elf to guide you."],entry:()=>x.hour<6||x.hour>19.5?"The lanterns are lit. Outsiders wait until dawn.":null,welcome:"Walk softly, stranger. Read the rules at the lantern gate.",greet:"Welcome under the old trees.",chiefLine:"You were born under these lanterns. Stay inside them until your twelfth year.",guardLine:"You may walk here by daylight. Mind the rules at the gate.",lore:"We came from Silverbough, far to the south, four hundred years ago. Few elves are born, and each birth is a festival. That is why we guard our children so closely."},{id:"ashmane",name:"Ashmane Camp",kingdom:"ashmane",race:2,x:215,z:-215,r:34,size:"camp",minAge:8,guardName:"Kesh",rules:["Clan children stay inside the palisade until they are 8.","Outsiders must be level 10 to enter.","Speak to the Chieftain before you trade."],entry:()=>x.level<10?`You are too weak to walk among us (level ${x.level}). Come back at level 10.`:null,welcome:"You are strong enough. Enter, and respect the Chieftain.",greet:"You smell of the road.",chiefLine:"You were born a cub of this clan. Grow strong inside the palisade first.",guardLine:"Strength earned you the gate. Do not waste it.",lore:"The Ashmane are a war-clan of the plains. We follow the herds, fight the steppe wolves and answer to no king."},{id:"deepforge",name:"Deepforge",kingdom:"ironhold",race:3,x:-210,z:-60,r:30,size:"kingdom hold",minAge:15,guardName:"Gunna",rules:["Outsiders pay a 5-coin toll at the gate the first time.","Young dwarves stay in the hold until they are 15.","No fire magic near the forge."],entry:()=>x.liked.toll_deepforge?null:x.coins<5?"The toll is 5 coins. Come back when you have it.":(x.coins-=5,x.liked.toll_deepforge=1,le("You pay the 5-coin gate toll."),null),welcome:"Toll paid. Welcome to Deepforge, capital of the Ironhold Deeps.",greet:"Hmph. A surface-dweller.",chiefLine:"You were born under the mountain. The tunnels wait until you are fifteen.",guardLine:"Mind your feet and your manners.",lore:"Ironhold Deeps is the only dwarf kingdom. Deepforge is its capital and its heart. Most of our people live below; what you see is only the front door."},{id:"brookhollow",name:"Brookhollow",kingdom:"varendell",race:0,x:48,z:-98,r:24,size:"hamlet",minAge:0,guardName:"Reeve Hanna",rules:["Open to all travellers.","Keep gates shut so the sheep do not wander.","Help with the harvest and you eat at the reeve's table."],entry:()=>null,welcome:"Welcome to Brookhollow. Mind the sheep.",greet:"A traveller! Come in, come in.",chiefLine:"Born here and raised on our bread. Off you go and see the world when you want.",guardLine:"All are welcome here.",lore:"Brookhollow is one of a dozen farming hamlets around Willowmere. We grow the wheat that feeds the whole valley and send our taxes to Varenhold."}],vl={id:"willowmere",name:"Willowmere",kingdom:"varendell",race:0,x:0,z:0,r:46,size:"village",minAge:0,guardName:"Captain Dorran",rules:["Open to all travellers.","The guild hall is open to anyone; registering costs 5 coins.","No fighting in the market square."]};function bx(n,e,t){for(let i of Ot){let s=Math.hypot(n-i.x,e-i.z);if(s<i.r+18){let r=Math.min(1,Math.max(0,(s-i.r)/18));t*=r*r*(3-2*r)}}return t}{let n=new Bt(600,600,240,240);n.rotateX(-Math.PI/2);let e=n.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getZ(i),o=Math.max(Math.abs(s),Math.abs(r)),a=Math.sin(s*.05)*Math.cos(r*.04)*.8+Math.sin(s*.013+r*.017)*2;a*=Math.min(1,Math.max(0,(o-26)/30)),Math.abs(s)<4&&r>0&&r<90&&(a*=.2),Math.hypot(s-70,r-60)<24&&(a=Math.min(a,0)),a=wx(s,r,a),a=bx(s,r,a),e.setY(i,a)}n.computeVertexNormals();let t=I(n,Q({map:Ye.grass,roughness:1}),0,0,0,ie,!1);t.name="ground"}var je=(n,e)=>{if(n>350||n<-350)return 0;let t=Math.max(Math.abs(n),Math.abs(e)),i=Math.sin(n*.05)*Math.cos(e*.04)*.8+Math.sin(n*.013+e*.017)*2;return i*=Math.min(1,Math.max(0,(t-26)/30)),Math.abs(n)<4&&e>0&&e<90&&(i*=.2),Math.hypot(n-70,e-60)<24&&(i=Math.min(i,0)),bx(n,e,wx(n,e,i))};{let n=new Dn(19,64);n.rotateX(-Math.PI/2);let e=Wt(Ye.cobble,9,9);I(n,Q({map:e,roughness:.9,color:12102552}),0,.03,0,ie,!1);let t=new Bt(4.2,80,1,40);t.rotateX(-Math.PI/2);let i=t.attributes.position;for(let s=0;s<i.count;s++){let r=i.getZ(s);i.setX(s,i.getX(s)+Math.sin(r*.08)*.8)}I(t,Q({map:Wt(Ye.dirt,1,18),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}),0,.04,56,ie,!1)}var aa=[],jt=(n,e,t,i)=>aa.push({pos:n,range:e,prompt:t,use:i}),fr=[],xn={windows:[],lanterns:[],candles:[]},Kt=new E(-10,0,-9),Ss,ul=!1,Q_,ex,Dp;{let n=Kt,e=9,t=8,i=3.2,s=.25,r=n.z+t/2,o=new ue;o.position.copy(n),ie.add(o),I(An(Le(e+.5,.5,t+.5),.8),z.stone,0,0,0,o),I(Le(e-.1,.06,t-.1),z.floor,0,.28,0,o,!1);let a=(H,B,Y,k,N=i,V=.25+N/2)=>{let F=An(Le(H,N,s),.5),K=I(F,z.plaster,B,V,Y,o);return K.rotation.y=k,K};a(e,0,-t/2,0),a(t,-e/2,0,Math.PI/2),a(t,e/2,0,Math.PI/2),a(e/2-.8,-e/4-.4,t/2,0),a(e/2-.8,e/4+.4,t/2,0),a(1.6,0,t/2,0,.9,.25+i-.45),a(3.2,1.2,1.4,Math.PI/2,i-.3,.25+(i-.3)/2);let l=(H,B,Y,k,N,V,F=0)=>{let K=I(Le(H,B,Y),z.beam,k,N,V,o);return K.rotation.z=F,K};for(let H of[-1,1])for(let B of[-1,1])l(.28,i,.28,H*e/2,.25+i/2,B*t/2);l(e+.3,.22,.3,0,.4,t/2+.02),l(e+.3,.22,.3,0,i+.2,t/2+.02),l(e+.3,.22,.3,0,i+.2,-t/2-.02);for(let H of[-1,1])l(.18,i,.18,H*1,.25+i/2,t/2+.06),l(.15,2.2,.15,H*3.2,1.8,t/2+.06,H*.55);for(let[H,B,Y]of[[-e/2-.02,-1.5,Math.PI/2],[e/2+.02,-1.8,Math.PI/2],[-2.8,t/2+.02,0]]){let k=new ue;k.position.set(H,1.85,B),k.rotation.y=Y,o.add(k);let N=I(Le(1.1,1,.06),z.glass.clone(),0,0,0,k,!1);xn.windows.push(N.material),I(Le(1.3,.1,.14),z.darkwood,0,.55,0,k),I(Le(1.3,.1,.2),z.darkwood,0,-.55,.03,k),I(Le(.08,1.1,.1),z.darkwood,0,0,.02,k),I(Le(1.1,.06,.1),z.darkwood,0,0,.02,k);for(let V of[-1,1]){let F=I(An(Le(.55,1.1,.05),1),z.wood,V*.95,0,.1,k);F.rotation.y=V*.25}}let c=Math.hypot(e/2+.6,1.8)+.1;for(let H of[-1,1]){let B=I(Le(c,.12,t+1.2),z.roof,H*(e/4+.15),i+.25+.95,0,o);B.rotation.z=-H*Math.atan2(1.8,e/2+.6)}I(Le(.25,.25,t+1.3),z.beam,0,i+.25+1.85,0,o);for(let H of[-1,1]){let B=new Js;B.moveTo(-e/2,0),B.lineTo(e/2,0),B.lineTo(0,1.8),B.lineTo(-e/2,0);let Y=new Lr(B,{depth:.2,bevelEnabled:!1}),k=I(Y,z.plaster,0,i+.25,H*(t/2)-(H>0?.2:0),o)}I(An(Le(.9,2.6,.9),.8),z.stone,e/2-1.2,i+1.6,-t/2+1,o),I(Le(.6,.06,t-.2),z.darkwood,0,i+.2,0,o);for(let H=-3;H<=3;H++)I(Le(e-.3,.16,.16),z.darkwood,0,i+.12,H*1.1,o,!1);I(Le(e-.3,.05,t-.3),z.wood,0,i+.28,0,o,!1),Ge(n.x,n.z-t/2,e,s),Ge(n.x-e/2,n.z,s,t),Ge(n.x+e/2,n.z,s,t),Ge(n.x-e/4-.4,r,e/2-.8,s),Ge(n.x+e/4+.4,r,e/2-.8,s),Ge(n.x+1.2,n.z+1.4,s,3.2);let h=new ue;h.position.set(n.x-.8,.25,r),ie.add(h),Ss=new ue,Ss.position.x=.8,h.add(Ss);for(let H=0;H<6;H++)I(An(Le(.26,2.3,.08),1),z.wood,-.66+H*.265,1.15,0,Ss);for(let H of[.4,1.9])I(Le(1.5,.08,.03),z.iron,0,H,.055,Ss);let u=I(new Tn(.07,.012,8,20),z.brass,.55,1.15,.1,Ss);Ss.userData.hinge=h,Q_=Ge(n.x,r,1.6,.2,2.4),jt(new E(n.x,0,r),2.2,()=>ul?"E: Close the door":"E: Open the door",()=>{ul=!ul,Q_.off=ul});let d=2.9,f=-2.3,g=new ue;g.position.set(d,.28,f),o.add(g);for(let[H,B,Y]of[[-.75,-1.15,1.6],[.75,-1.15,1.6],[-.75,1.15,.95],[.75,1.15,.95]])I(Rh(Y,.07),z.darkwood,H,0,B,g);let _=(H,B,Y,k)=>{I(ot(H,B,.06,.02),z.darkwood,0,k,Y,g),I(ot(H-.16,B-.16,.04,.02),z.wood,0,k,Y+(Y<0?.03:-.03),g);for(let N=0;N<4;N++)I(new pe(.025,.025,B-.25,8),z.darkwood,-H/2+.2+N*(H-.4)/3,k,Y+(Y<0?.05:-.05),g)};_(1.44,.8,-1.15,1),_(1.44,.4,1.15,.55);for(let H of[-1,1])I(ot(.06,.18,2.3,.02),z.darkwood,H*.72,.32,0,g);I(ot(1.42,.1,2.24,.02),z.wood,0,.28,0,g),I(ot(1.36,.22,2.12,.08,4),z.linen,0,.45,0,g);{let H=new Bt(1.62,1.55,30,30);H.rotateX(-Math.PI/2);let B=H.attributes.position;for(let k=0;k<B.count;k++){let N=B.getX(k),V=B.getZ(k),F=Math.abs(N),K=.02+Math.sin(V*9+N*3)*.008+Math.sin(N*13)*.004;if(F>.68){let te=F-.68;K-=te*1.4,B.setX(k,Math.sign(N)*(.69+te*.12))}B.setY(k,K)}H.computeVertexNormals(),I(H,z.quilt,0,.565,.3,g);let Y=I(ot(1.42,.05,.22,.02),z.linen,0,.58,-.48,g);Y.rotation.x=-.05}for(let H of[-1,1]){let B=new Mt(.3,24,12);B.scale(1,.22,.6);let Y=B.attributes.position;for(let N=0;N<Y.count;N++){let V=Y.getY(N);Y.setY(N,V*(1-Math.pow(Math.abs(Y.getX(N))/.3,4)*.5))}B.computeVertexNormals();let k=I(B,z.linen,H*.33,.64,-.82,g);k.rotation.x=-.25}let p=new ue;p.position.set(d-1.2,.28,f-.9),o.add(p);for(let[H,B]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])I(Rh(.55,.03,8),z.darkwood,H,0,B,p);I(ot(.5,.05,.5,.015),z.wood,0,.58,0,p),I(ot(.44,.16,.4,.015),z.wood,0,.47,.02,p),I(new Mt(.015,8,6),z.brass,0,.47,.23,p),I(new pe(.07,.08,.02,16),z.brass,.08,.61,0,p),I(new pe(.025,.025,.14,12),z.candle,.08,.69,0,p);let m=I(new Mt(.018,8,6),z.flame,.08,.78,0,p,!1);m.scale.y=2;let M=new nn(16756832,0,5,2);M.position.set(d-1.12,1.15,f-.9),o.add(M),xn.candles.push({l:M,f:m,base:1.4}),I(ot(.22,.05,.3,.01),z.cloth(5906464),-.1,.625,0,p);let v=I(new Bt(1.8,1.2),z.rug,d-.4,.315,f+1.6,o,!1);v.rotation.x=-Math.PI/2;let y=new ue;y.position.set(e/2-.45,.28,-.2),y.rotation.y=-Math.PI/2,o.add(y),I(ot(1.2,2.1,.6,.03),z.darkwood,0,1.05,0,y);for(let H of[-1,1])I(ot(.54,1.8,.04,.02),z.wood,H*.29,1.1,.31,y),I(new Mt(.025,8,6),z.brass,H*.06,1.1,.34,y);I(ot(1.3,.1,.66,.03),z.darkwood,0,2.12,0,y);let P=new ue;P.position.set(-e/2+.3,.28,-2.6),P.rotation.y=Math.PI/2,o.add(P),I(ot(1.4,2,.35,.02),z.darkwood,0,1,-.05,P);for(let H=0;H<4;H++){I(Le(1.32,.04,.32),z.wood,0,.15+H*.5,0,P);let B=I(Le(1.2,.32,.22),Q({map:Ye.books}),0,.33+H*.5,.02,P)}let b=new ue;b.position.set(-2.4,.28,1.2),o.add(b),I(ot(1.7,.07,1,.02),z.wood,0,.78,0,b);for(let[H,B]of[[-.7,-.38],[.7,-.38],[-.7,.38],[.7,.38]])I(Rh(.75,.045,10),z.darkwood,H,0,B,b);I(new Mt(.13,20,10,0,6.3,Math.PI/2,Math.PI/2),Q({color:14207920,roughness:.5,side:gt}),0,.94,0,b).rotation.x=Math.PI,I(new pe(.11,.11,.01,20),z.cloth(15790312),0,.9,0,b);let R=(H,B,Y,k)=>{let N=new ue;N.position.set(B,0,Y),N.rotation.y=k,H.add(N),I(ot(.46,.05,.44,.015),z.wood,0,.46,0,N);for(let[V,F]of[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]])I(new pe(.022,.026,.46,8),z.darkwood,V,.23,F,N);for(let V of[-1,1])I(new pe(.022,.022,.55,8),z.darkwood,V*.19,.74,-.2,N);for(let V of[.7,.88])I(ot(.42,.07,.03,.01),z.wood,0,V,-.2,N);return N};R(b,0,-.75,0),R(b,-1.15,0,Math.PI/2),Dp=new E(n.x-2.4,.74,n.z+.45);let C=new ue;C.position.set(-1,.28,-t/2+.5),o.add(C),I(An(Le(1.8,1.4,.8),1.2),z.stone,0,.7,0,C),I(Le(1,.7,.5),Q({color:1116678}),0,.45,.18,C,!1),I(Le(2,.12,.9),z.darkwood,0,1.45,0,C);for(let H=0;H<3;H++){let B=I(new pe(.06,.06,.6,8),z.bark,-.15+H*.15,.2,.25,C);B.rotation.z=Math.PI/2,B.rotation.y=(H-1)*.4}let T=new nn(16742960,1.5,7,2);T.position.set(n.x-1,.9,n.z-t/2+1.2),ie.add(T),xn.candles.push({l:T,base:1.5});let w=I(new Mt(.18,10,6),new Et({color:16738848}),0,.3,.25,C,!1);w.scale.y=.4;let U=new nn(16763274,0,10,2);U.position.set(n.x,i-.3,n.z),ie.add(U),xn.lamp=U,Ge(n.x+d,n.z+f,1.6,2.4,.78),Ge(n.x+d-1.2,n.z+f-.9,.55,.55,9),Ge(n.x+e/2-.45,n.z-.2,.7,1.25,9),Ge(n.x-e/2+.3,n.z-2.6,.45,1.45,9),Ge(n.x-2.4,n.z+.45,.5,.5,.8),Ge(n.x-3.55,n.z+1.2,.5,.5,.8),Ge(n.x-2.4,n.z+1.2,1.7,1,.85),Ge(n.x-1,n.z-t/2+.5,1.8,.8,1.5),Ge(n.x+e/2-.45,n.z-.2,.6,1.2,2.2),Ge(n.x-e/2+.3,n.z-2.6,.35,1.4,2),ex=new E(n.x+d,.86,n.z+f+.15),jt(ex,1.9,()=>an==="lie"?"E: Sleep until morning \xB7 R: Get up":"E: Lie down on your bed",()=>{an!=="lie"?si("lie"):ru()}),jt(Dp,1.6,()=>"E: Sit and eat a meal",()=>{si("sit",Dp,0),x.energy=100,le("You eat a warm bowl of rice. Energy restored.")})}function pr(n,e,t,i,s,r=0,o=z.plaster){let a=new ue;a.position.set(n,0,e),a.rotation.y=r,ie.add(a),I(An(Le(t+.4,.6,i+.4),.8),z.stone,0,.1,0,a),I(An(Le(t,s,i),.5),o,0,.4+s/2,0,a);for(let d of[-1,1])for(let f of[-1,1])I(Le(.26,s,.26),z.beam,d*t/2,.4+s/2,f*i/2,a);for(let d of[-1,1]){I(Le(t+.3,.2,.28),z.beam,0,.5,d*(i/2+.02),a),I(Le(t+.3,.2,.28),z.beam,0,s+.35,d*(i/2+.02),a);for(let f=1;f<4;f++)I(Le(.16,s,.16),z.beam,-t/2+f*t/4,.4+s/2,d*(i/2+.05),a)}let l=Math.min(2.4,t*.35),c=Math.hypot(t/2+.6,l)+.1;for(let d of[-1,1]){let f=I(Le(c,.12,i+1.2),z.roof,d*(t/4+.15),s+.4+l/2,0,a);f.rotation.z=-d*Math.atan2(l,t/2+.6)}for(let d of[-1,1]){let f=new Js;f.moveTo(-t/2,0),f.lineTo(t/2,0),f.lineTo(0,l),f.lineTo(-t/2,0),I(new Lr(f,{depth:.15,bevelEnabled:!1}),z.plaster,0,s+.4,d*i/2-(d>0?.15:0),a)}I(Le(.24,.24,i+1.3),z.beam,0,s+.4+l,0,a),I(An(Le(.8,1.8,.8),.8),z.stone,t/4,s+l,-i/4,a);let h=new ue;h.position.set(0,.4,i/2+.03),a.add(h);for(let d=0;d<5;d++)I(Le(.24,2.1,.06),z.wood,-.48+d*.24,1.05,0,h);I(Le(1.4,.12,.2),z.beam,0,2.15,0,h);for(let d of[-1,1]){let f=new ue;f.position.set(d*t*.3,1.95,i/2+.04),a.add(f);let g=I(Le(.9,.85,.05),z.glass.clone(),0,0,0,f,!1);xn.windows.push(g.material),I(Le(1.05,.09,.12),z.darkwood,0,.47,0,f),I(Le(1.1,.09,.2),z.darkwood,0,-.47,.03,f),I(Le(.06,.9,.08),z.darkwood,0,0,.02,f),I(Le(.9,.2,.25),z.wood,0,-.6,.1,f);for(let _=0;_<5;_++)I(new Mt(.07,8,6),z.cloth([14174794,15777856,14708912][_%3]),-.32+_*.16,-.45,.12,f)}let u=Ge(n,e,t+.4,i+.4,9,r);return a}pr(10,-11,8,7,4,0);pr(13,9.5,6,5,3.4,-Math.PI/2);pr(-13,10,6,5,3.4,Math.PI/2);pr(-16,-24,6,5,3.2,.3);pr(16,-25,6,5,3.2,-.3);pr(24,2,6,5,3.2,-Math.PI/2);{let n=new ue;n.position.set(9.5,0,7.5),ie.add(n),I(new pe(.25,.3,.55,10),z.bark,0,.27,0,n),I(ot(.7,.2,.28,.04),z.iron,0,.65,0,n),I(new Ft(.14,.35,8),z.iron,.45,.68,0,n).rotation.z=Math.PI/2,I(An(Le(1.2,.9,1.2),1),z.stone,9.5,.45,11,ie),I(new pe(.42,.42,.05,16),new Et({color:16734736}),9.5,.92,11,ie,!1);let e=new nn(16742960,2,7,2);e.position.set(9.5,1.4,11),ie.add(e),xn.candles.push({l:e,base:2}),Ge(9.5,11,1.2,1.2,.9),Ge(9.5,7.5,.7,.4,.75)}{let n=new ue;n.position.set(-4,0,3),ie.add(n);let e=new pe(1,1.05,.9,24,1,!0);An(e,1),I(e,Q({map:Wt(Ye.stone,3,.6),side:gt}),0,.45,0,n),I(new Tn(1,.1,8,32),z.stone,0,.92,0,n).rotation.x=Math.PI/2,I(new Dn(.95,24),Q({color:661536,roughness:.1,metalness:.4}),0,.4,0,n,!1).rotation.x=-Math.PI/2;for(let t of[-1,1])I(Le(.12,1.7,.12),z.darkwood,t*.9,1.6,0,n);I(new pe(.06,.06,2,8),z.darkwood,0,2.1,0,n).rotation.z=Math.PI/2;for(let t of[-1,1]){let i=I(Le(1.4,.06,1.6),z.roof,0,2.6,t*.45,n);i.rotation.x=t*.5}I(new pe(.14,.11,.22,12),z.wood,.3,1.5,0,n),I(new pe(.005,.005,.6,4),z.iron,.3,1.85,0,n),Ge(-4,3,2.1,2.1,.95)}[11744556,3108520,13212202].forEach((n,e)=>{let t=new ue;t.position.set((e-1)*5.5,0,11),ie.add(t),I(ot(3,.9,1.1,.03),z.wood,0,.45,0,t),I(ot(3.1,.06,1.2,.02),z.darkwood,0,.93,0,t);for(let a of[-1.45,1.45])for(let l of[-.6,.6])I(new pe(.05,.05,2.6,8),z.darkwood,a,1.3,l,t);let i=new Bt(3.4,1.8,16,8);i.rotateX(-Math.PI/2+.25);let s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,s.getY(a)+Math.sin(s.getX(a)*2.2)*.05);i.computeVertexNormals();let r=vn(128,(a,l)=>{for(let c=0;c<8;c++)a.fillStyle=c%2?"#efe6d2":"#"+n.toString(16).padStart(6,"0"),a.fillRect(c*l/8,0,l/8,l)});if(I(i,Q({map:r,side:gt}),0,2.55,0,t),e===0){for(let a=0;a<6;a++)for(let l=0;l<4;l++)I(ot(.36,.06,.28,.02),z.cloth([14174826,3820678,15259824,3103300,9068090,15777856][(a+l)%6]),-1.2+a*.48,1+l*.065,l%2*.03,t);I(new pe(.02,.02,2.6,6),z.brass,0,2.05,-.45,t).rotation.z=Math.PI/2;for(let a=0;a<6;a++){let l=new Xe(new pe(.12,.26,.8,10,1,!0),Q({color:[14704762,3820678,8021584,6985448,9068090,15782048][a],roughness:.9,side:gt}));l.position.set(-1.1+a*.44,1.62,-.45),l.scale.z=.45,t.add(l)}Ge((e-1)*5.5,11,3,1.1,.95);return}let o=[13777450,15773744,6989882,15234090][e%4];for(let a=0;a<3;a++){let l=new ue;l.position.set(-1+a,.96,0),t.add(l),I(ot(.7,.25,.5,.02),z.wood,0,.12,0,l);for(let c=0;c<9;c++)I(new Mt(.07,10,8),Q({color:[o,9054810,15258218][a],roughness:.5}),-.22+c%3*.22,.27,-.14+Math.floor(c/3)*.14,l)}Ge((e-1)*5.5,11,3,1.1,.95)});var Tx=[];{let n=new E(-2,0,-14),e=new Bt(8,6);e.rotateX(-Math.PI/2),I(e,Q({map:Wt(Ye.dirt,3,2),roughness:1}),n.x,.045,n.z,ie,!1);for(let t=0;t<=8;t++)for(let i of[-3])I(new pe(.06,.07,1,8),z.darkwood,n.x-4+t,.5,n.z+i,ie);for(let t of[.45,.85])I(Le(8.1,.08,.06),z.wood,n.x,t,n.z-3,ie);Ge(n.x,n.z-3,8.2,.2,1);for(let t=0;t<2;t++){let i=new ue;i.position.set(n.x-2+t*4,0,n.z),ie.add(i),I(new pe(.07,.08,1.9,10),z.darkwood,0,.95,0,i);let s=Q({color:13611108,roughness:1});I(new pe(.22,.26,.8,14),s,0,1.2,0,i),I(new Mt(.2,16,12),s,0,1.8,0,i),I(new pe(.05,.05,1.2,8),z.darkwood,0,1.4,0,i).rotation.z=Math.PI/2;for(let o of[.95,1.45])I(new Tn(.24,.02,6,20),Q({color:6965802}),0,o,0,i).rotation.x=Math.PI/2;I(new pe(.35,.4,.1,14),z.darkwood,0,.05,0,i);let r={t:0};i.userData.cd=r,Tx.push(i),jt(i.position,2.2,()=>"E or click: Train (strike the dummy)",()=>{if(!(r.t>0)){if(x.energy<3){le("Too tired to train. Eat or sleep first.");return}r.t=.35,x.energy-=2,zt(6,"training"),i.rotation.set((Math.random()-.5)*.4,0,(Math.random()-.5)*.4),Ps=.3}}),Ge(i.position.x,i.position.z,.5,.5,2)}}var Eh=new E(4,0,-4),$R=(()=>{let n=new pe(1.15,1.3,.45,32),e=I(n,Q({map:Wt(Ye.stone,2,.3),roughness:.8}),Eh.x,.22,Eh.z),t=vn(512,(r,o)=>{r.clearRect(0,0,o,o),r.strokeStyle="#bfe4ff",r.lineWidth=6,r.beginPath(),r.arc(o/2,o/2,o*.44,0,7),r.stroke(),r.beginPath(),r.arc(o/2,o/2,o*.36,0,7),r.stroke(),r.font="bold 40px serif",r.fillStyle="#bfe4ff",r.textAlign="center";for(let a=0;a<12;a++)r.save(),r.translate(o/2,o/2),r.rotate(a/12*Math.PI*2),r.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3"[a],0,-o*.38),r.restore();r.beginPath();for(let a=0;a<9;a++){let l=a/9*Math.PI*2;r.lineTo(o/2+Math.cos(l)*o*.3,o/2+Math.sin(l)*o*.3)}r.closePath(),r.stroke()}),i=I(new Dn(1.4,48),new Et({map:t,transparent:!0,depthWrite:!1,blending:qs}),Eh.x,.46,Eh.z,ie,!1);i.rotation.x=-Math.PI/2;let s=new nn(9093375,1.2,6,2);return s.position.set(4,1.2,-4),ie.add(s),i})(),Cs=!1,Up=0,Sx=()=>x&&x.level===dr[ji(x.level)].max&&x.level<Vp&&x.xp>=dl(x.level);for(let[n,e]of[[-17,-8],[17,-6],[-12,17],[12,16],[-6,-3],[6,4],[2,22],[-2,34]]){let t=new ue;t.position.set(n,0,e),ie.add(t),I(new pe(.07,.1,2.8,8),z.darkwood,0,1.4,0,t),I(Le(.5,.06,.06),z.darkwood,.2,2.7,0,t),I(new pe(.12,.16,.3,6),z.iron,.4,2.45,0,t);let i=I(new pe(.11,.11,.22,6),Q({color:16765578,emissive:16752704,emissiveIntensity:0}),.4,2.45,0,t,!1);xn.lanterns.push(i.material),Ge(n,e,.2,.2,3)}var qh=[new nn(16756832,0,26,1.6),new nn(16756832,0,26,1.6)];qh[0].position.set(-6,5,-2);qh[1].position.set(8,5,6);qh.forEach(n=>ie.add(n));var Xp=[],Rx;{let n=[],e=[];for(let k=0;k<400&&e.length<90;k++){let N=20+D()*170,V=D()*180,F=Gr(N,V);F<6.5||F>15||Math.hypot(N-70,V-60)<24||Math.abs(N)>148||Math.abs(V)>148||e.push([N,V,.85+D()*.5])}for(let k=0;k<900;k++){let N=D()*240-120,V=D()*100+34;if(Math.abs(N)<4.5)continue;let F=Gr(N,V);F<7||D()>Math.min(1,Math.max(.15,(Math.hypot(N,V)-30)/75))*(F<16?.35:1)||Math.hypot(N-70,V-60)<25||Math.hypot(N-Di.x,V-Di.z)<8||Gp.some(K=>Math.hypot(N-K[1],V-K[2])<2.2)||Oh.some(K=>Math.hypot(N-K.x,V-K.z)<4)||n.push([N,V,.8+D()*1])}for(let k=0;k<160;k++){let N=D()*Math.PI*2,V=38+D()*90,F=Math.cos(N)*V,K=Math.sin(N)*V;K>30||Ot.some(te=>Math.hypot(F-te.x,K-te.z)<te.r+6)||Gp.some(te=>Math.hypot(F-te[1],K-te[2])<2.5)||Oh.some(te=>Math.hypot(F-te.x,K-te.z)<4)||F>14&&F<28&&K>-16&&K<-4||e.push([F,K,.7+D()*.6])}let t=[];for(let k=0;k<5;k++){let N=2.1-k*.36,V=2.2-k*.18,F=new Ft(N,V,14,3,!1),K=F.attributes.position;for(let te=0;te<K.count;te++){let ye=K.getX(te),be=K.getY(te),Ve=K.getZ(te),q=Math.atan2(Ve,ye),oe=1+Math.sin(q*7+k)*.12+Math.sin(q*13)*.06;be<V/2-.01&&(K.setX(te,ye*oe),K.setZ(te,Ve*oe),K.setY(te,be-Math.hypot(ye,Ve)/N*.35))}F.translate(0,2.6+k*1.25,0),F.computeVertexNormals(),t.push(F)}let i=ui(t.map(k=>k.toNonIndexed())),s=new pe(.12,.3,7,8);s.translate(0,3.5,0);let r=Q({map:Ye.needles,roughness:.95}),o=new fn(s,z.bark,n.length),a=new fn(i,r,n.length);o.castShadow=a.castShadow=!0,a.receiveShadow=!0;let l=new ze,c=new Ee,h=new E,u=new E,d=new Re,f=new $t;n.forEach(([k,N,V],F)=>{let K=je(k,N)-.1;c.setFromEuler(f.set(0,D()*6.3,0)),l.compose(h.set(k,K,N),c,u.set(V,V*(.9+D()*.3),V)),o.setMatrixAt(F,l),a.setMatrixAt(F,l),a.setColorAt(F,d.setHSL(.33+D()*.06,.35+D()*.2,.55+D()*.2)),ta.push({x0:k-.35*V,x1:k+.35*V,z0:N-.35*V,z1:N+.35*V,y1:20}),Xp.push({x:k,z:N,r:2.6*V,y0:K+1.6*V})}),ie.add(o,a);let g=[{h:5.2,crown:.55,spread:1,leaf:[6064694,.26],tilt:.9},{h:6.4,crown:.45,spread:.75,leaf:[8034874,.22],tilt:.7},{h:4.6,crown:.6,spread:1.25,leaf:[4880944,.3],tilt:1.05}],_=(()=>{let k=document.createElement("canvas");k.width=k.height=256;let N=k.getContext("2d"),V=(K,te,ye,be,Ve)=>{N.save(),N.translate(K,te),N.rotate(ye);let q=N.createLinearGradient(0,-Ve,0,Ve);q.addColorStop(0,"#d8f0b0"),q.addColorStop(.5,"#ffffff"),q.addColorStop(1,"#b8d890"),N.fillStyle=q,N.beginPath(),N.moveTo(0,0),N.bezierCurveTo(be*.3,-Ve,be*.75,-Ve*.8,be,0),N.bezierCurveTo(be*.75,Ve*.8,be*.3,Ve,0,0),N.fill(),N.strokeStyle="rgba(120,150,80,.8)",N.lineWidth=1.6,N.beginPath(),N.moveTo(0,0),N.lineTo(be*.97,0),N.stroke(),N.lineWidth=.8;for(let oe=1;oe<6;oe++){let Te=oe/6*be;for(let fe of[-1,1])N.beginPath(),N.moveTo(Te,0),N.quadraticCurveTo(Te+be*.08,fe*Ve*.35,Te+be*.14,fe*Ve*.6*Math.sin(Math.PI*oe/6)),N.stroke()}N.restore()};N.strokeStyle="#6a5a3a",N.lineWidth=3,N.beginPath(),N.moveTo(128,250),N.quadraticCurveTo(120,140,132,20),N.stroke();for(let K=0;K<9;K++){let te=230-K*23,ye=K%2?1:-1;V(126+ye*2,te,-Math.PI/2+ye*(.75-K*.04),70-K*3,22-K)}V(132,26,-Math.PI/2,52,18);let F=new Oo(k);return F.colorSpace=Zt,F.anisotropy=4,F})(),p=Q({map:_,alphaTest:.45,side:gt,roughness:.8});Rx=p;let m=new E(0,1,0),M=(k,N)=>{let V=N,F=()=>(V=V*16807%2147483647)/2147483647,K=[],te=[],ye=(q,oe,Te,fe)=>{let Ie=oe.clone().sub(q),et=Ie.length(),He=new pe(fe,Te,et,7,1,!0);He.translate(0,et/2,0),He.applyQuaternion(new Ee().setFromUnitVectors(m,Ie.normalize())),He.translate(q.x,q.y,q.z),K.push(He)},be=(q,oe)=>{for(let Te=0;Te<6;Te++){let fe=(1+F()*.5)*k.spread,Ie=new Bt(fe,fe);Ie.translate(0,fe/2,0);let et=new Ee().setFromEuler(new $t(F()*6.3,F()*6.3,F()*6.3));Ie.applyQuaternion(et),Ie.translate(q.x+(F()-.5)*.9,q.y+(F()-.5)*.7,q.z+(F()-.5)*.9),te.push(Ie)}},Ve=(q,oe,Te,fe,Ie)=>{let He=[q.clone()],dt=oe.clone();for(let O=1;O<=4;O++)dt.lerp(m,Ie===0?.25:.12).add(new E(F()-.5,0,F()-.5).multiplyScalar(.25)).normalize(),He.push(He[O-1].clone().addScaledVector(dt,Te/4));for(let O=0;O<4;O++)ye(He[O],He[O+1],fe*(1-O/4*.7),fe*(1-(O+1)/4*.7));if(Ie>=2){be(He[4],dt),be(He[3],dt);return}let re=Ie===0?9:5,ge=F()*6.3;for(let O=0;O<re;O++){let ke=Ie===0?1-k.crown+k.crown*(O+.5)/re:.25+.7*(O+.5)/re;ge+=2.39996;let he=Math.min(3,Math.floor(ke*4)),De=ke*4-he,Me=He[he].clone().lerp(He[he+1],De),tt=He[he+1].clone().sub(He[he]).normalize(),Ne=new E(Math.cos(ge),0,Math.sin(ge)),L=Ie===0?k.tilt*(1.1-ke*.5):.7,S=tt.clone().multiplyScalar(Math.cos(L)).addScaledVector(Ne,Math.sin(L)).normalize(),$=Ie===0?Math.sin(Math.PI*Math.min(1,(1-ke)/k.crown*.9+.1)):1-ke*.6;Ve(Me,S,Te*(Ie===0?.62:.55)*(.55+.45*$)*k.spread*(.85+F()*.3),fe*(1-ke*.6)*.55,Ie+1)}be(He[4],dt)};Ve(new E(0,-.2,0),new E((F()-.5)*.15,1,(F()-.5)*.15).normalize(),k.h,.26,0);for(let q=0;q<5;q++){let oe=q*1.256+F()*.4;ye(new E(0,.5,0),new E(Math.cos(oe)*.55,-.15,Math.sin(oe)*.55),.16,.05)}return{wood:ui(K),leaves:ui(te)}};g.forEach((k,N)=>{let V=e.filter((ye,be)=>be%g.length===N);if(!V.length)return;let F=M(k,1234+N*777),K=new fn(F.wood,z.bark,V.length),te=new fn(F.leaves,p,V.length);K.castShadow=te.castShadow=!0,te.receiveShadow=!0,V.forEach(([ye,be,Ve],q)=>{let oe=je(ye,be)-.05;c.setFromEuler(f.set(0,D()*6.3,0)),l.compose(h.set(ye,oe,be),c,u.set(Ve,Ve*(.9+D()*.2),Ve)),K.setMatrixAt(q,l),te.setMatrixAt(q,l),te.setColorAt(q,d.setHex(k.leaf[0]).offsetHSL(D()*.03,0,(D()-.5)*.08)),ta.push({x0:ye-.3*Ve,x1:ye+.3*Ve,z0:be-.3*Ve,z1:be+.3*Ve,y1:20}),Xp.push({x:ye,z:be,r:2.8*Ve,y0:oe+1.8*Ve})}),ie.add(K,te)});let v=new Bt(.08,.45,1,3);v.translate(0,.22,0);let y=v.attributes.position;for(let k=0;k<y.count;k++){let N=y.getY(k);y.setX(k,y.getX(k)*(1-N/.5)),y.setZ(k,N*N*.4)}let P=ui([0,1,2,3,4].map(k=>v.clone().rotateY(k*1.26).translate(Math.cos(k)*.05,0,Math.sin(k)*.05))),b=Q({color:6195770,roughness:1,side:gt});b.onBeforeCompile=k=>{k.uniforms.uTime=Ax,k.vertexShader=`uniform float uTime;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wp = instanceMatrix * vec4(0.,0.,0.,1.);
transformed.x += sin(uTime*1.7 + wp.x*.6 + wp.z*.4) * .06 * position.y * 2.;`)};let R=ur?3500:7e3,C=new fn(P,b,R);for(let k=0;k<R;k++){let N,V;do N=D()*120-60,V=D()*110-50;while(Math.hypot(N,V)<19.5||Math.abs(N)<3&&V>0||Math.hypot(N-70,V-60)<21||N>-15&&N<-5&&V>-13.5&&V<-4.5);let F=.7+D()*.8;l.compose(h.set(N,je(N,V),V),c.setFromEuler(f.set(0,D()*6,0)),u.set(F,F,F)),C.setMatrixAt(k,l),C.setColorAt(k,d.setHSL(.24+D()*.06,.45,.32+D()*.15))}C.receiveShadow=!0,ie.add(C);let T=ur?1800:3500,w=new fn(P,b,T);for(let k=0;k<T;k++){let N,V,F;do{let te=Math.floor(D()*(Ui.length-1)),ye=D(),be=Ui[te],Ve=Ui[te+1],q=D()*6.3,oe=5+D()*16;N=be.x+(Ve.x-be.x)*ye+Math.cos(q)*oe,V=be.y+(Ve.y-be.y)*ye+Math.sin(q)*oe,F=Gr(N,V)}while(F<5||Math.hypot(N-70,V-60)<21);let K=.9+D()*.9;l.compose(h.set(N,je(N,V),V),c.setFromEuler(f.set(0,D()*6,0)),u.set(K,K*1.2,K)),w.setMatrixAt(k,l),w.setColorAt(k,d.setHSL(.26+D()*.05,.55,.3+D()*.12))}w.receiveShadow=!0,ie.add(w);let U=new fn(new Qs(.06,0),Q({roughness:.6}),700);for(let k=0;k<700;k++){let N,V;do N=D()*100-50,V=D()*90-45;while(Math.hypot(N,V)<20||Math.hypot(N-70,V-60)<21);l.compose(h.set(N,je(N,V)+.3,V),c,u.set(1,.6,1)),U.setMatrixAt(k,l),U.setColorAt(k,d.setHSL([0,.12,.6,.8][k%4]+D()*.04,.7,.65))}ie.add(U);let H=new Qs(1,1),B=H.attributes.position;for(let k=0;k<B.count;k++)B.setXYZ(k,B.getX(k)*(1+(D()-.5)*.35),B.getY(k)*(.6+(D()-.5)*.3),B.getZ(k)*(1+(D()-.5)*.35));H.computeVertexNormals();let Y=new fn(H,Q({map:Wt(Ye.stone,.5,.5),color:10132114}),60);for(let k=0;k<60;k++){let N,V;do N=D()*160-80,V=D()*150-50;while(Math.hypot(N,V)<22||Math.abs(N)<4);let F=.3+D()*.9;l.compose(h.set(N,je(N,V),V),c.setFromEuler(f.set(0,D()*6,0)),u.set(F,F,F)),Y.setMatrixAt(k,l)}Y.castShadow=Y.receiveShadow=!0,ie.add(Y)}var Ax={value:0};{let n=new Xe(new Dn(21,64),new Gi({color:1985130,roughness:.12,metalness:0,envMapIntensity:.12,normalMap:Ye.water,normalScale:new de(.25,.25),transparent:!0,opacity:.92}));n.rotation.x=-Math.PI/2,n.position.set(70,.05,60),ie.add(n),xn.lake=n;let e=I(new pe(3,3.4,.6,24),Q({map:Wt(Ye.grass,2,2)}),70,.1,60),t=new ue;t.position.set(70,.4,60),ie.add(t);let i=Q({color:11806236,roughness:.5});for(let l of[-1,1])I(new pe(.14,.16,2.8,12),i,l*1.2,1.4,1.5,t);let s=new Js;s.moveTo(-1.9,0),s.quadraticCurveTo(0,-.35,1.9,0),s.lineTo(1.9,.22),s.quadraticCurveTo(0,-.1,-1.9,.22),s.lineTo(-1.9,0),I(new Lr(s,{depth:.3,bevelEnabled:!1}),Q({color:1710618}),0,2.9,1.35,t),I(Le(2.8,.18,.25),i,0,2.45,1.5,t),I(ot(1.4,1.2,1.2,.05),Q({map:Ye.darkwood}),0,.6,-.6,t);let r=I(new Ft(1.3,.8,4),z.roof,0,1.6,-.6,t);r.rotation.y=Math.PI/4;let o=new ue;o.position.set(70,0,47),ie.add(o);for(let l=0;l<22;l++)I(Le(1.4,.08,.3),z.wood,0,.35,-5+l*.5,o);for(let l of[-1,1])for(let c=0;c<6;c++)I(new pe(.06,.06,1.2,6),z.darkwood,l*.7,.5,-5+c*2.1,o);for(let l=0;l<80;l++){let c=D()*6.3,h=20+D()*2,u=70+Math.cos(c)*h,d=60+Math.sin(c)*h;I(new pe(.01,.02,.9+D()*.6,4),Q({color:6978106}),u,.5,d,ie,!1)}let a=new Xe(new Dn(24,48),new Et({color:14543088,transparent:!0,opacity:.16,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(70,1,60),ie.add(a),jt(new E(70,0,60),3.2,()=>"E: Pray at the hidden shrine",()=>{x.shrine?le("The shrine is silent. Its blessing is already yours."):(x.shrine=1,zt(120,"the hidden shrine"),le("A cool calm washes over you. The lake spirit blesses you."))})}{let n=new xs(Ui.map(v=>new E(v.x,0,v.y))),e=260,t=[],i=[],s=[];for(let v=0;v<=e;v++){let y=v/e,P=n.getPointAt(y),b=n.getTangentAt(y),R=-b.z,C=b.x,T=Mh*(.85+.25*Math.sin(y*23));if(t.push(P.x+R*T,-.32,P.z+C*T,P.x-R*T,-.32,P.z-C*T),i.push(0,y*60,1,y*60),v<e){let w=v*2;s.push(w,w+2,w+1,w+1,w+2,w+3)}}let r=new st;r.setAttribute("position",new ut(t,3)),r.setAttribute("uv",new ut(i,2)),r.setIndex(s),r.computeVertexNormals();let o=Ye.water.clone();o.wrapS=o.wrapT=Pi,o.needsUpdate=!0,xn.riverTex=o;let a=new Xe(r,new Gi({color:2380396,roughness:.22,metalness:0,envMapIntensity:.12,normalMap:o,normalScale:new de(.35,.35),transparent:!0,opacity:.9}));a.receiveShadow=!0,ie.add(a);let l=new pe(.008,.016,1.3,4).translate(0,.65,0),c=new pe(.03,.03,.16,6).translate(0,1.25,0),h=ui([l.toNonIndexed(),c.toNonIndexed()]),u=ur?500:900,d=new fn(h,Q({color:8030786,roughness:.9}),u),f=new ze,g=new Ee,_=new $t,p=new E,m=new E,M=new Re;for(let v=0;v<u;v++){let y=D(),P=n.getPointAt(y),b=n.getTangentAt(y),R=D()<.5?1:-1,C=Mh+.2+D()*2.2,T=P.x-b.z*C*R,w=P.z+b.x*C*R;f.compose(p.set(T,je(T,w)-.05,w),g.setFromEuler(_.set((D()-.5)*.3,D()*6,(D()-.5)*.3)),m.setScalar(.7+D()*.6)),d.setMatrixAt(v,f),d.setColorAt(v,M.setHSL(.15+D()*.08,.4,.45+D()*.2))}ie.add(d);for(let v=0;v<7;v++){let P=n.getPointAt(.2),b=n.getTangentAt(.2),R=-Mh+v*Mh*2/6,C=P.x-b.z*R,T=P.z+b.x*R,w=I(Zi(.5,90+v),Q({map:Wt(Ye.stone,.5,.5),color:10132114}),C,-.45,T);w.scale.y=.55}}for(let[n,e,t,i,s]of[[-160,200,70,80,5923958],[-40,260,100,140,6253180],[100,270,85,190,6779530],[190,170,60,70,8014394],[230,60,55,60,6961706]]){let r=new Ft(t,i,24,8),o=r.attributes.position;for(let l=0;l<o.count;l++){let c=1+Math.sin(o.getY(l)*.1+Math.atan2(o.getZ(l),o.getX(l))*5)*.08;o.setX(l,o.getX(l)*c),o.setZ(l,o.getZ(l)*c)}r.computeVertexNormals();let a=I(r,Q({color:s,roughness:1,flatShading:!0}),n,i/2-2,e,ie,!1);if(i>120){let l=new Xe(new Ft(t*.3,i*.3,24),Q({color:15791359,flatShading:!0}));l.position.set(n,i-2-i*.15+1,e),ie.add(l)}}for(let[n,e,t,i]of[[0,-285,570,2],[0,150,570,2],[-285,0,2,570],[285,0,2,570]])ta.push({x0:n-t/2,x1:n+t/2,z0:e-i/2,z1:e+i/2,y1:99});fr.push({name:"Hollowroot Warren",test:n=>n.x>350});fr.push({name:"Emberstone Hills",test:n=>n.x<-34&&n.z<30&&n.z>-45});fr.push({name:"Willowmere Village",test:n=>Math.abs(n.x)<26&&Math.abs(n.z)<30});fr.push({name:"Mistveil Lake",test:n=>Math.hypot(n.x-70,n.z-60)<27});fr.push({name:"Whisperpine Forest",test:n=>n.z>34});fr.push({name:"Village Outskirts",test:()=>!0});var la=new sh;la.register(n=>new q_(n));var kn={},tx=/robo|backpack|green_emit|anim_logo|glass/i;function Cx(n,e){bs.rotateVRM0(n),n.scene.traverse(t=>{if(t.isMesh){t.castShadow=!0,t.frustumCulled=!1;let i=Array.isArray(t.material)?t.material:[t.material];e===0&&(tx.test(t.name)||i.some(s=>tx.test(s.name)))&&(t.visible=!1)}}),e===0&&n.scene.traverse(t=>{/robo_arm/i.test(t.name)&&(t.visible=!1)})}var kh=class{constructor(e,t){this.root=e,this.b={},this.rest={},this.pw={},e.updateMatrixWorld(!0);let i=new Ee;e.getWorldQuaternion(i).invert();for(let[s,r]of Object.entries(t)){let o=e.getObjectByName(r);if(!o)continue;this.b[s]=o,this.rest[s]=o.quaternion.clone();let a=new Ee;o.parent.getWorldQuaternion(a),this.pw[s]=i.clone().multiply(a)}this.tmp=new Ee,this.e=new $t}set(e,t=0,i=0,s=0){let r=this.b[e];if(!r)return;let o=this.tmp.setFromEuler(this.e.set(t,i,s,"XYZ")),a=this.pw[e];r.quaternion.copy(a).invert().multiply(o).multiply(a).multiply(this.rest[e])}};function Px(n){let e={};for(let t of["hips","spine","chest","upperChest","neck","head","leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbProximal","leftIndexProximal","leftMiddleProximal","leftRingProximal","leftLittleProximal","rightThumbProximal","rightIndexProximal","rightMiddleProximal","rightRingProximal","rightLittleProximal","leftIndexIntermediate","leftMiddleIntermediate","leftRingIntermediate","leftLittleIntermediate","rightIndexIntermediate","rightMiddleIntermediate","rightRingIntermediate","rightLittleIntermediate"]){let i=n.humanoid.getRawBoneNode(t);i&&(e[t]=i.name)}return e}var wh=[[0,4],[1,4.3],[3,5],[6,5.7],[10,6.3],[15,7],[18,7.5]];function Ix(n){for(let e=1;e<wh.length;e++)if(n<wh[e][0]){let[t,i]=wh[e-1],[s,r]=wh[e];return i+(r-i)*(n-t)/(s-t)}return 7.5}function Rl(n,e,t){let i=e.walk||0,s=e.run?1:0,r=e.phase||0,o=Math.sin(r),a=Math.sin(r*2),l=Math.sin(t*1.6)*.02,c=(s?.75:.5)*i;n.set("hips",0,o*(s?.12:.08)*i,Math.cos(r)*.035*i),n.set("spine",(s?.14:.03)*i+l+(e.stoop||0),-o*.06*i,-Math.cos(r)*.02*i),n.set("chest",l,-o*(s?.14:.09)*i,0),n.set("neck",-(e.stoop||0)*.6,0,0),n.set("head",e.lookDown||0,e.headYaw||0,Math.sin(t*.7)*.02);let h=-o*c,u=o*c,d=Math.max(0,-Math.cos(r))*c*(s?2.2:1.8)+.02+.1*i,f=Math.max(0,Math.cos(r))*c*(s?2.2:1.8)+.02+.1*i,g=-1.2,_=1.2,p=o*c*.8,m=-o*c*.8,M=-.15-i*.2-s*.9,v=.15+i*.2+s*.9;e.pose==="sit"&&(h=u=-1.45,d=f=1.45,p=m=-.35,M=-.5,v=.5),e.pose==="meditate"&&(h=u=-1.4,d=f=2.3,g=-1.15,_=1.15,p=m=-.5,M=-1,v=1),e.pose==="ride"&&(h=u=-1.2,d=f=1.4,p=m=-.5,M=-.6,v=.6),e.pose==="lie"&&(h=u=.02,d=f=.05,g=-1.3,_=1.3,p=m=0),n.set("leftUpperLeg",h,0,e.pose==="meditate"?.5:e.pose==="ride"?.55:0),n.set("rightUpperLeg",u,0,e.pose==="meditate"?-.5:e.pose==="ride"?-.55:0),n.set("leftLowerLeg",d,0,0),n.set("rightLowerLeg",f,0,0),n.set("leftFoot",-d*.3-h*.3*i,0,0),n.set("rightFoot",-f*.3-u*.3*i,0,0);let y=e.swing>0?Math.sin((1-e.swing/.3)*Math.PI):0;n.set("leftUpperArm",p,0,g+l),n.set("rightUpperArm",m-y*1.6,y*.4,_-l-y*.6),n.set("leftLowerArm",0,M,0),n.set("rightLowerArm",0,v+y*.4,0);let P=e.fist?1.3:.35,b={Index:.8,Middle:.95,Ring:1.05,Little:1.15};for(let R of["Index","Middle","Ring","Little"]){let C=P*b[R];n.set("left"+R+"Proximal",0,0,-C*.8),n.set("right"+R+"Proximal",0,0,C*.8),n.set("left"+R+"Intermediate",0,0,-C),n.set("right"+R+"Intermediate",0,0,C),n.set("left"+R+"Distal",0,0,-C*.6),n.set("right"+R+"Distal",0,0,C*.6)}return n.set("leftThumbProximal",0,-.3,0),n.set("rightThumbProximal",0,.3,0),a}var Hn=new ue;ie.add(Hn);var xe=null,pl=new nn(16754784,0,16,1.5);pl.castShadow=!1;ie.add(pl);var ar;{ar=new ue;let n=new Xe(new pe(.025,.03,.55,8),z.darkwood);n.position.y=-.2,ar.add(n);let e=new Xe(new Ft(.06,.2,8),new Et({color:16752688}));e.position.y=.15,ar.add(e),ar.visible=!1}async function Yp(n,e){if(kn[n])return kn[n];let t=window.NINEFOLD_ASSETS||{},i=[t.heroA||"assets/hero-a.vrm",t.heroB||"assets/hero-b.vrm"][n],s=await la.loadAsync(i,e),r=s.userData.vrm;Cx(r,n),r.scene.updateMatrixWorld(!0);let o=new _n().setFromObject(r.scene);return kn[n]={gltf:s,vrm:r,height:o.max.y-o.min.y,names:Px(r),url:i},kn[n]}async function qR(n){let e=kn[n],i=(await la.loadAsync(e.url)).userData.vrm;return Cx(i,n),i}function ZR(n,e){n.traverse(t=>{if(!t.isMesh)return;let s=(Array.isArray(t.material)?t.material:[t.material]).map(r=>{for(let[o,a]of e)if(o.test(r.name)){let l=r.clone();return l.color&&l.color.multiply(new Re(a)),l.uniforms&&l.uniforms.litFactor&&l.uniforms.litFactor.value.multiply(new Re(a)),l.shadeColorFactor&&l.shadeColorFactor.multiply(new Re(a)),l}return r});t.material=Array.isArray(t.material)?s:s[0]})}function jR(n,e,t,i){let s=n.b.head,r=n.b.rightHand,o=[];if(e.ears==="elf")for(let l of[-1,1]){let c=new Xe(new Ft(.018,.11,8),Q({color:16178376,roughness:.6}));c.position.set(l*.075,.07,-.005),c.rotation.z=-l*1.25,s.add(c),o.push(c)}if(e.ears==="beast")for(let l of[-1,1]){let c=new Xe(new Ft(.04,.1,4),Q({color:6965818,roughness:.9}));c.position.set(l*.055,.2,-.01),c.rotation.z=-l*.25,s.add(c),o.push(c);let h=new Xe(new Ft(.025,.07,4),Q({color:15773856}));h.position.set(0,-.005,.012),c.add(h)}if(e.halo){let l=new Xe(new Tn(.12,.006,8,40),new Et({color:i}));l.position.set(0,.25,-.02),l.rotation.x=Math.PI/2-.2,s.add(l),o.push(l),l.userData.halo=!0}let a=Lx(n,i);return a&&o.push(a),{extras:o,weapon:a}}function Xr(n,e=10473727){let t=vi[n];if(!t)return null;let i=null,s=t.pow>=1.25;if(t.kind==="staff"){i=new ue;let r=new Xe(new pe(.014,.018,1.5,8),s?Q({map:Ye.bark,color:10127978}):z.darkwood);i.add(r);let o=new Xe(new Mt(s?.06:.04,16,12),Q({color:10457087,emissive:6970111,emissiveIntensity:s?2.5:1.2}));if(o.position.y=.8,i.add(o),s)for(let a=0;a<3;a++){let l=new Xe(new Tn(.07,.006,6,16,2),z.brass);l.position.y=.78,l.rotation.y=a*2.1,i.add(l)}}if(t.kind==="sword"){i=new ue;let r=new Js,o=s?.82:.72;r.moveTo(-.022,0),r.lineTo(.022,0),r.lineTo(.018,o),r.lineTo(0,o+.08),r.lineTo(-.018,o),r.lineTo(-.022,0);let a=t.wood?Q({map:Ye.wood,color:12623984,roughness:.8}):Q(n==="rusty_sword"?{color:9071184,metalness:.6,roughness:.7}:{color:15265269,metalness:1,roughness:.2}),l=new Xe(new Lr(r,{depth:t.wood?.014:.006,bevelEnabled:!0,bevelSize:.004,bevelThickness:.003,bevelSegments:1}),a);l.position.set(0,.06,-.003),i.add(l);let c=new Xe(ot(.16,.02,.03,.008),t.wood?z.darkwood:z.brass);c.position.set(0,.06,0),i.add(c);let h=new Xe(new pe(.013,.013,.14,8),Q({color:3809300}));h.position.y=-.02,i.add(h);let u=new Xe(new Mt(.018,10,8),t.wood?z.darkwood:z.brass);u.position.y=-.1,i.add(u)}if(t.kind==="focus"&&(i=new Xe(new Qs(s?.055:.04,1),Q({color:e,emissive:e,emissiveIntensity:s?2.8:1.4})),i.userData.float=!0),t.kind==="fist"){i=new ue;let r=Q({color:s?9080728:15260864,metalness:s?.9:0,roughness:s?.3:.9}),o=new Xe(new pe(.045,.042,.07,12,1,!0),r);o.rotation.z=Math.PI/2,i.add(o)}return i}function Lx(n,e){let t=n.b.rightHand;if(!x.weapon||!t)return null;let i=vi[x.weapon],s=Xr(x.weapon,e);if(!s)return null;if(t.add(s),s.position.set(-.06,-.01,.02),i.kind==="staff"&&(s.rotation.set(0,0,Math.PI/2),s.position.set(-.05,0,.02)),i.kind==="sword"&&s.rotation.set(Math.PI/2,0,Math.PI/2),i.kind==="focus"&&s.position.set(-.1,.02,.06),i.kind==="fist"){s.position.set(.02,0,0);let r=Xr(x.weapon);n.b.leftHand&&(n.b.leftHand.add(r),r.position.set(-.02,0,0),s.userData.pair=r)}return s}function na(n){if(x.weapon=n,!xe)return;xe.weapon&&(xe.weapon.userData.pair&&xe.weapon.userData.pair.parent.remove(xe.weapon.userData.pair),xe.weapon.parent.remove(xe.weapon),xe.extras=xe.extras.filter(t=>t!==xe.weapon));let e=x.elem>=0?Sl[x.elem][1]:10473727;xe.weapon=Lx(xe.rig,e),xe.weapon&&xe.extras.push(xe.weapon),le(n?`You hold your ${vi[n].name.toLowerCase()}.`:"You put your weapon away.")}async function KR(){xe&&(Hn.remove(xe.holder),bs.deepDispose(xe.vrm.scene),xe=null);let n=x.look||0,e=Xn[x.race],t=Ls[x.cls],i=await Yp(n),s=await qR(n);s.humanoid.autoUpdateHumanBones=!1;let r=x.elem>=0?Sl[x.elem][1]:10473727,o=new ue;o.add(s.scene),Hn.add(o);let a=new kh(s.scene,Px(s)),l=jR(a,e,t,r),c=new Xe(new Mt(.7,24,16),new Et({color:t.magic?10128127:16762976,transparent:!0,opacity:0,depthWrite:!1,blending:qs}));c.position.y=.85,c.scale.y=1.4,o.add(c),a.b.leftHand&&a.b.leftHand.add(ar),ar.position.set(.06,.02,.02),xe={vrm:s,rig:a,holder:o,modelHeight:i.height,aura:c,...l,st:{phase:0},blinkT:2},xe.body=gA(),_m()}var Mi=[];function ia(n,e,t){let i=rp(n.vrm.scene);ZR(i,e);let s=new ue;s.add(i),s.scale.setScalar(t/n.height),ie.add(s);let r=new kh(i,n.names);return{holder:s,rig:r}}var JR=[["Granny Lio","your guardian",[-7,-1.2],[-12,-10.5],1,[[/HAIR/i,16777215],[/Tops/i,9067162]],1.5,!0],["Elder Varn","village elder",[10,-6],[10,-11],0,[[/^hair/i,16053492],[/^huku|wear/i,13218954]],1.68,!0],["Brakka","the smith",[10.5,6.5],[13,9.5],0,[[/^hair/i,5583650],[/^huku|wear/i,9067066]],1.85,!1],["Mira","the herbalist",[5.5,9.6],[-13,10],1,[[/HAIR/i,12610106],[/Tops/i,8044682]],1.62,!1],["Wen","the tailor",[-5.5,9.7],[-15.2,-21],1,[[/HAIR/i,2763322],[/Tops/i,14704762],[/Bottoms/i,3811914]],1.6,!1],["Hessa","guild receptionist",[-400,-2.4],[16.5,-21.5],1,[[/HAIR/i,9058858],[/Tops/i,8021584],[/Bottoms/i,3813416]],1.68,!1],["Kaelen","sect envoy",[6.6,-7.2],[16.5,-21.5],0,[[/^hair/i,2109520],[/^huku|wear/i,6985448]],1.82,!1],["Tomo","a village child",[-3,-10],[-13,10.5],0,[[/^hair/i,16756848],[/^huku|wear/i,16756848]],1,!1]],QR={"Granny Lio":()=>[{line:`Ah, little ${x.name}! You grow taller every day. Have you eaten?`,opts:[["How do I become strong?",1],["Tell me about this world.",2],["How do I earn money?",4],["Goodbye, Granny."]]},{line:"Strength doesn't come with age, child. Old Pell down the road is seventy and can't lift a bucket. Train at the dummies, meditate at the stone, and your level will rise.",opts:[["I'll go train now.",-1,()=>zt(10,"Granny's advice")]]},{line:"This is the Azure Cradle, under the first of nine skies. North lies Whisperpine Forest. Beyond it to the east, Mistveil Lake. Don't go near the spirit foxes until you're stronger!",opts:[["What's beyond the lake?",3],["Thank you."]]},{line:"The Emberstone Hills, the old Hollowcrown Ruins, and Skyreach Peak where the sect lives. Only those who pass the Ascension Trial see the second sky.",opts:[["One day I will."]]},{line:"The Lantern Road Guild, the stone hall on the west side of the square, pays for honest jobs. Wen sells clothes at the red stall, and your closet is by your bed.",opts:[["Thank you, Granny."]]}],"Elder Varn":()=>[{line:`You walk the ${dr[ji(x.level)].name} realm, level ${x.level}. Do you wish to know about the path?`,opts:[["What are the realms?",1],["How do breakthroughs work?",2],["Is there a house for sale?",3],["Any trouble in the village?",4],["Not now, Elder."]]},{line:"Mortal Shell, Awakened Vein, Flowing Core, Radiant Soul, Sky Sovereign. Each realm adds years to your life. Without cultivation, a body withers at its natural age.",opts:[["I understand.",-1,()=>zt(15,"the Elder's teaching")]]},{line:"When you reach the peak of a realm, sit at the meditation stone and push through. If you fail, you lose some progress, but never your life.",opts:[["Thank you, Elder."]]},x.house?{line:"You already own the east cottage. Keep it tidy.",opts:[["I will."]]}:{line:`The east cottage stands empty, the one with the sign by the door. 800 coins and it is yours for this whole life. You have ${x.coins}.`,opts:x.coins>=800?[["Buy it (800 coins)",-1,()=>{x.coins-=800,x.house=!0,fm(),ts("Your own home"),le("The Elder hands you an iron key. The east cottage is yours: a bed, a closet and a storage chest.")}],["Not yet."]]:[["I will save up."]]},{line:"Goblins. They nest in Hollowroot Warren under the dead giant tree, west of the forest path. They've been stealing grain. The Lantern Road Guild pays for every one you put down. Don't go in below level 3.",opts:[["I will deal with them.",-1,()=>zt(5,"news of the goblins")]]}],Brakka:()=>[{line:`A ${Ls[x.cls].name}, eh? Tools, lessons, and I'll make your weapon sing if you bring me ore and coin.`,opts:[["Show me your wares",-1,zx],["Where do I find ore?",1],["Later."]]},{line:"Copper sits in the red rocks of the Emberstone Hills, west of here. Iron and starsilver are deeper, in the goblin caves. Buy a pickaxe and let me teach you to swing it.",opts:[["Thanks."]]}],Mira:()=>[{line:"Herbs, pills, salves! The forest is full of medicine, if you know which plants to pick. Careful with red-capped mushrooms: they bite back.",opts:[["Show me your shop",-1,Vx],["What grows around here?",1],["Just looking."]]},{line:"Dewleaf by the forest path, moonpetal on the lake shore after dark, emberroot and red soil in the Emberstone Hills, silverfern deep among the pines. Berries and brown caps are good to eat. Foxglove and red caps are poison.",opts:[["Thank you, Mira."]]}],Wen:()=>[{line:x.outfit==="festival"?"Oh, my silks look lovely on you!":"Threadwell clothes, stitched by hand. Anything you buy, I send to your closet at home.",opts:[["Show me the clothes",-1,Fx],["Not today."]]}],Hessa:()=>[{line:x.guild?`Welcome back, ${Rn[x.guild.rank].name}-rank ${x.name}. The board has fresh notices every morning.`:"The Lantern Road Guild takes anyone willing to work, even little ones for errands. Register here for a guild card. Then bring me notices from the board, or pick a job I offer you.",opts:[["Reception desk",-1,ey],["How do ranks work?",1],["Goodbye."]]},{line:"Copper, Iron, Silver, Gold, Jade. Finish jobs and grow stronger, and I stamp a better badge. Higher ranks get the goblin bounties and the Warren clearing.",opts:[["Understood."]]}],Kaelen:()=>x.sect?[{line:"Disciple. The Mission Pavilion has work, and the sect rewards effort with merit.",opts:[["Show me sect missions",-1,()=>Bx("sect")],["Merit exchange",-1,iA],["Farewell."]]}]:x.level>=10?[{line:"Your spirit veins have opened. The Azure Pine Sect on Skyreach Peak would take you as an outer disciple. Will you join?",opts:[["I will join the sect.",-1,()=>{x.sect=!0,ts("Azure Pine Sect"),le("You are now an outer disciple of the Azure Pine Sect. Sect missions pay merit.")}],["Not yet."]]}]:[{line:`I look for children whose spirit veins have awakened. You are level ${x.level}. Reach level 10, the Awakened Vein realm, and I will test you.`,opts:[["What does the sect offer?",1],["I will train."]]},{line:"Teaching, manuals, robes, and the road up Skyreach Peak. Disciples earn merit from sect missions, not coins.",opts:[["I understand."]]}],Tomo:()=>[{line:x.age<12?"Race you to the training yard! Last one there is a slime!":"We're not kids anymore, huh? I'm going to join the Skyreach Sect one day.",opts:[["You're on!",-1,()=>zt(5,"playing with Tomo")],["Maybe later."]]}]};function eA(){for(let[n,e,t,i,s,r,o,a]of JR){let{holder:l,rig:c}=ia(kn[s],r,o);l.position.set(t[0],0,t[1]);let h={name:n,role:e,g:l,rig:c,work:new E(t[0],0,t[1]),home:new E(i[0],0,i[1]),talk:QR[n],st:{phase:D()*6},old:a,child:n==="Tomo"};Bh(h,AA[n]||{})}for(let n of CA){let{holder:e,rig:t}=ia(kn[n.look],n.rules,n.h);e.position.set(n.route[0][0],0,n.route[0][1]);let i={name:n.name,role:n.role,g:e,rig:t,route:n.route.map(([s,r])=>new E(s,0,r)),ri:0,wait:0,work:new E(n.route[0][0],0,n.route[0][1]),home:new E(n.home[0],0,n.home[1]),talk:()=>PA(i),st:{phase:D()*6},old:n.old};n.prop&&Jx(i,n.prop),Bh(i,n)}GA()}function Bh(n,e){Object.assign(n,{kind:"npc",lv:e.lv||3,hp:0,max:0,dead:0,grade:e.guard?"Village guard":"Villager",guard:!!e.guard,teach:e.teach,house:e.house,nightOwl:!!e.guard,info:e}),n.max=n.hp=40+n.lv*(n.guard?25:10),Mi.push(n),jt(n.g.position,2.3,()=>n.dead>0?"":sa(n)?`${n.name} is asleep`:`E: Talk to ${n.name}`,()=>{n.dead>0||(sa(n)?le(`${n.name} is sleeping. Come back in the morning.`):h2(n))})}var sa=n=>x&&!n.nightOwl&&(x.hour<6||x.hour>21.5)&&n.g.position.distanceTo(n.home)<.8,um=[];async function tA(){let n=await la.loadAsync((window.NINEFOLD_ASSETS||{}).fox||"assets/fox.glb"),e=new _n().setFromObject(n.scene),i=1.3/(e.max.z-e.min.z||e.max.x-e.min.x);for(let[s,r,o]of[[-15,62,3],[18,72,5],[-30,86,7],[8,96,9],[40,80,8],[-55,70,6]]){let a=new ue;a.position.set(s,je(s,r),r),ie.add(a);let l=rp(n.scene);l.scale.setScalar(i*(1+o*.04)),a.add(l),l.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.material=f.material.clone())});let c=new sr(l),h=f=>n.animations.find(g=>g.name===f)||n.animations[0],u={idle:c.clipAction(h("Survey")),walk:c.clipAction(h("Walk")),run:c.clipAction(h("Run"))};u.idle.play();let d=new nn(10477823,.6,3,2);d.position.set(0,.6,.5),a.add(d),um.push({kind:"fox",name:"Spirit fox",grade:"Common beast",g:a,m:l,mixer:c,acts:u,cur:"idle",home:new E(s,0,r),lv:o,hp:30+o*15,max:30+o*15,cd:0,dead:0})}}function nx(n,e){n.cur!==e&&(n.acts[e].reset().fadeIn(.2).play(),n.acts[n.cur].fadeOut(.2),n.cur=e)}var gn=null;function $n(n,e){gn={title:n,render:e,at:J.clone()},Nx(),me("panel").style.display="block",document.pointerLockElement&&document.exitPointerLock()}function xi(){gn=null,me("panel").style.display="none"}function Nx(){if(!gn)return;let{head:n,rows:e}=gn.render();gn.rows=e,me("pTitle").textContent=gn.title,me("pHead").innerHTML=n||"",me("pRows").innerHTML=e.length?e.map((t,i)=>`<div class="prow"><div class="pt"><b${t.col?` style="color:${t.col}"`:""}>${St(t.label)}</b>${t.sub?`<div class="small">${t.sub}</div>`:""}</div>${t.btn?`<button data-i="${i}"${t.off?" disabled":""}>${St(t.btn)}</button>`:""}</div>`).join(""):'<div class="small" style="padding:8px 0">Nothing here yet.</div>'}me("pRows").onclick=n=>{let e=n.target.dataset.i;if(e===void 0||!gn)return;let t=gn.rows[+e];!t||t.off||(t.act(),x&&Zr(),Nx())};me("pClose").onclick=xi;var Oi=n=>x.inv[n]||0;function Wn(n,e=1,t){x.inv[n]=Oi(n)+e,t||le(`+${e} ${ln[n].name}`)}function mr(n,e=1){x.inv[n]=Oi(n)-e,x.inv[n]<=0&&delete x.inv[n]}var Dx=n=>Object.entries(n).map(([e,t])=>`${t} ${ln[e].name}`).join(" + "),Ux=n=>Object.entries(n).every(([e,t])=>Oi(e)>=t);function Zh(n){return Object.keys(x.inv).filter(e=>ln[e]&&ln[e].price&&n(e)).map(e=>{let t=Oi(e),i=ln[e].price;return{label:`${ln[e].name} \xD7${t}`,col:_x[ln[e].tier],sub:`${ln[e].tier} \xB7 sells for ${i} coins each`,btn:`Sell all (${t*i})`,act:()=>{x.coins+=t*i,mr(e,t),le(`Sold ${t} ${ln[e].name} for ${t*i} coins.`)}}})}function nA(n){mr(n,1),n==="healpill"&&(x.hp=Ki(x),le("Warmth spreads through you. Health restored.")),n==="spiritpill"&&zt(40+x.level*15,"a spirit-gathering pill"),n==="berries"&&(x.energy=Math.min(100,x.energy+25),le("Sweet and juicy. +25 energy.")),n==="browncap"&&(x.energy=Math.min(100,x.energy+15),x.hp=Math.min(Ki(x),x.hp+10),le("A nutty, earthy taste. +15 energy.")),n==="redcap"&&(le("Your stomach twists. That mushroom was poisonous!"),oa(25,"a poisonous mushroom"))}var Ox=["Elder Varn","Brakka","Mira","Granny Lio"],ii=n=>Wh.find(e=>e.id===n),Al=n=>{let e=ii(n.id);return e.type==="gather"?Math.min(e.need,Oi(e.target)):n.have},dm=n=>Al(n)>=ii(n.id).need,Is=(n,e)=>n.type==="deliver"?`${n.title} to ${e?e.to:Ox[x.day%4]}`:n.title,ra=n=>[n.coins?`${n.coins} coins`:"",n.merit?`${n.merit} merit`:"",`${n.xp} XP`].filter(Boolean).join(", ");function $p(n){n.board==="guild"&&!x.guild&&(x.guild={rank:0,jobs:0},le("You sign the guild ledger. You are now a Copper-rank adventurer."));let e={id:n.id,have:0};n.type==="deliver"&&(e.to=Ox[x.day%4],Wn("parcel",1,!0),le(`You take a sealed parcel for ${e.to}.`)),x.quests.push(e),le(`Job accepted: ${Is(n,e)}.`)}function Hx(n){x.quests=x.quests.filter(e=>e!==n),ii(n.id).type==="deliver"&&Oi("parcel")&&mr("parcel"),le("You tear the notice and pin it back on the board.")}function kx(n){let e=ii(n.id);if(e.type==="gather"&&mr(e.target,e.need),x.quests=x.quests.filter(t=>t!==n),(x.doneDay||(x.doneDay={}))[e.id]=x.day,e.coins&&(x.coins+=e.coins),e.merit&&(x.merit+=e.merit),zt(Math.round(e.xp*(e.board==="sect"&&x.outfit==="sect"?1.1:1)),e.title),le(`Reward collected: ${ra(e)}.`),e.board==="guild"){x.guild.jobs++;let t=Rn[x.guild.rank+1];t&&x.guild.jobs>=t.jobs&&x.level>=t.lv&&(x.guild.rank++,ts(`${t.name} rank adventurer`),le(`The clerk stamps your guild badge. You are now ${t.name} rank: harder, better-paid jobs are open.`))}}function qp(n){for(let e of x.quests){let t=ii(e.id);(t.type==="hunt"&&(t.target===n||n==="boss"&&t.target==="goblin")||t.type==="clear"&&n==="boss")&&e.have<t.need&&(e.have++,e.have>=t.need&&le(`Job done: ${t.title}. Report it at the ${t.board==="guild"?"guild reception desk":"sect pavilion (talk to Kaelen)"}.`))}}function Bx(n){$n(n==="guild"?"Lantern Road Guild \xB7 Quest board":"Azure Pine Sect \xB7 Mission Pavilion",()=>{let e=x.guild?x.guild.rank:0,t=[];for(let s of x.quests){let r=ii(s.id);if(r.board!==n)continue;let o=dm(s);t.push({label:"\u25B6 "+Is(r,s),col:o?"#7ee08a":"#f1c86a",sub:`${St(r.text)} Progress ${Al(s)}/${r.need}. Reward: ${ra(r)}.`,btn:o?"Collect reward":"Give up",act:()=>o?kx(s):Hx(s)})}for(let s of Wh){if(s.board!==n||x.quests.some(l=>l.id===s.id))continue;let r=x.doneDay&&x.doneDay[s.id]===x.day,o=n==="guild"&&s.rank>e,a=x.quests.length>=4;t.push({label:Is(s),sub:`${n==="guild"?`<b>${Rn[s.rank].name}</b> \xB7 `:""}${St(s.text)} Reward: ${ra(s)}.${o?` <i>Needs ${Rn[s.rank].name} rank.</i>`:""}${r?" <i>Done today; a new notice goes up tomorrow.</i>":""}${a&&!o&&!r?" <i>You already carry 4 jobs.</i>":""}`,btn:"Accept",off:o||r||a,act:()=>$p(s)})}let i;if(n==="guild"){let s=x.guild&&Rn[x.guild.rank+1];i=x.guild?`<div>Rank <b>${Rn[x.guild.rank].name}</b> \xB7 ${x.guild.jobs} jobs done${s?` \xB7 ${s.name} rank needs ${s.jobs} jobs and level ${s.lv}`:""}</div>`:"<div>Not registered yet. Accepting a job signs you into the guild ledger.</div>",i+="<div>Gather jobs: bring the items in your bag. Hunt jobs: defeat the beasts after accepting.</div>"}else i=`<div>Merit <b>${x.merit}</b>. Sect missions pay merit, spent at Kaelen's merit exchange.</div>`;return{head:i,rows:t}})}function Fx(){$n("Threadwell tailor",()=>({head:`<div>You have <b>${x.coins}</b> coins. Clothes you buy are sent to the closet in your home.</div>`,rows:Object.entries(Gn).filter(([n,e])=>e.price).map(([n,e])=>{let t=x.wardrobe.includes(n);return{label:e.name,sub:`${e.price} coins \xB7 ${e.note}`,btn:t?"Owned":"Buy",off:t||x.coins<e.price,act:()=>{x.coins-=e.price,x.wardrobe.push(n),le(`You bought the ${e.name}. It is waiting in your closet at home.`)}}})}))}function jh(){$n("Your closet",()=>({head:"<div>Choose what to wear. New clothes come from the Threadwell tailor on the market square.</div>",rows:x.wardrobe.map(n=>({label:Gn[n].name,sub:Gn[n].note,btn:x.outfit===n?"Wearing":"Wear",off:x.outfit===n,act:()=>{x.outfit=n,_m(),le(`You change into your ${Gn[n].name.toLowerCase()}.`)}}))}))}function zx(){$n("Brakka's smithy",()=>{let n=[],e=x.gear||0,t=x.weapon?vi[x.weapon].name.toLowerCase():"weapon",i=(s,r,o,a,l)=>n.push({label:s,sub:`${o} coins \xB7 ${r}`,btn:a?"Owned":"Buy",off:a||x.coins<o,act:()=>{x.coins-=o,l()}});i("Pickaxe","breaks ore rocks",40,x.tools.pickaxe,()=>{x.tools.pickaxe=1,le("You buy a sturdy iron pickaxe.")}),i("Sickle","cuts herbs without killing the plant",25,x.tools.sickle,()=>{x.tools.sickle=1,le("You buy a small curved sickle.")});for(let s of["practice_sword","iron_sword","wraps","gauntlets"]){let r=vi[s],o=x.weapons.includes(s);n.push({label:r.name,sub:`${r.price} coins \xB7 ${r.kind==="sword"?"sword":"fist"} weapon, power \xD7${r.pow}${Xh[x.cls]===r.kind?" \xB7 suits your path":""}`,btn:o?"Owned":"Buy",off:o||x.coins<r.price,act:()=>{x.coins-=r.price,x.weapons.push(s),x.weapon||na(s),le(`You buy the ${r.name}.${x.weapon===s?" You hold it now.":" Equip it from your bag."}`)}})}if(i("Mining lesson","learn to find the seam in a rock",30,x.skills.mining,()=>{x.skills.mining=1,zt(20,"a mining lesson"),le("Brakka shows you where to strike. You can now mine ore.")}),e<5){let s=zR[e+1],r=x.fate&&x.fate.secret===3,o=r?{coins:Math.ceil(s.coins/2),ore:Object.fromEntries(Object.entries(s.ore).map(([a,l])=>[a,Math.ceil(l/2)]))}:s;n.push({label:`Upgrade your ${t} to +${e+1}`,sub:`${o.coins} coins + ${Dx(o.ore)} \xB7 each step adds 25% damage`,btn:"Forge",off:x.coins<o.coins||!Ux(o.ore),act:()=>{x.coins-=o.coins;for(let[a,l]of Object.entries(o.ore))mr(a,l);x.gear=e+1,Hi("smithing",4),le(`Brakka hammers your ${t} to +${e+1}. It hits harder now.`)}})}else n.push({label:`Your ${t} is +5`,sub:"Brakka has nothing left to teach this steel."});return n.push(...Zh(s=>["copper","iron","starsilver","tusk"].includes(s))),{head:`<div>You have <b>${x.coins}</b> coins. Your ${t} is +${e}. Brakka buys ore and goblin tusks.</div>`,rows:n}})}function Vx(){$n("Mira's herb shop",()=>{let n=[],e=x.skills.alchemy;n.push({label:"Salve treatment",sub:"5 coins \xB7 heals you fully",btn:"Heal",off:x.coins<5,act:()=>{x.coins-=5,x.hp=Ki(x),le("Mira's salve heals you fully.")}}),n.push({label:"Alchemy lesson",sub:"50 coins \xB7 learn to brew pills from herbs",btn:e?"Learned":"Learn",off:e||x.coins<50,act:()=>{x.coins-=50,x.skills.alchemy=1,zt(30,"an alchemy lesson"),le("Mira teaches you to read the heat of a pill furnace.")}});for(let[t,i]of[["healpill",{dewleaf:2}],["spiritpill",{moonpetal:2,emberroot:1}]])n.push({label:`Brew: ${ln[t].name}`,sub:`${Dx(i)}${e?"":" \xB7 needs the alchemy lesson"}`,btn:"Brew",off:!e||!Ux(i),act:()=>{for(let[s,r]of Object.entries(i))mr(s,r);Wn(t,D()<Yn("alchemy")/120?2:1),Hi("alchemy",3),zt(10,"alchemy")}});return n.push(...Zh(t=>["dewleaf","moonpetal","emberroot","foxcore","redcap","browncap","berries","silverfern"].includes(t))),{head:`<div>You have <b>${x.coins}</b> coins. Mira buys herbs, mushrooms and fox spirit cores.</div>`,rows:n}})}function iA(){$n("Azure Pine Sect \xB7 Merit exchange",()=>({head:`<div>Merit <b>${x.merit}</b></div>`,rows:[{label:"Azure Pine robe",sub:`${Gn.sect.merit} merit \xB7 ${Gn.sect.note}`,btn:x.wardrobe.includes("sect")?"Owned":"Exchange",off:x.wardrobe.includes("sect")||x.merit<Gn.sect.merit,act:()=>{x.merit-=Gn.sect.merit,x.wardrobe.push("sect"),le("You receive a blue disciple robe. It is in your closet at home.")}},{label:"Pine-breath manual",sub:"80 merit \xB7 +25% XP while meditating",btn:x.manual?"Learned":"Exchange",off:x.manual||x.merit<80,act:()=>{x.merit-=80,x.manual=!0,le("You memorize the Pine-breath manual. Meditation is faster now.")}}]}))}function sA(){let n=x.weapons.map(e=>{let t=vi[e],i=Xh[x.cls]===t.kind;return{label:t.name,col:"#f1c86a",sub:`${t.kind} weapon \xB7 power \xD7${t.pow}${i?" \xB7 suits your path":" \xB7 not your path (60% power)"}`,btn:x.weapon===e?"Holding":"Equip",off:x.weapon===e,act:()=>na(e)}});return x.weapon&&n.push({label:"Put your weapon away",sub:"Fight bare-handed",btn:"Unequip",act:()=>na(null)}),x.weapons.length||n.push({label:"No weapon",sub:"Buy one from Brakka (swords, fist weapons) or Sable (staffs, crystals), or find one in the wild."}),n}function rA(){let n=Object.keys(Uh).filter(e=>Yn(e)>0).map(e=>`${Uh[e]} ${Yn(e)}`);return{label:"Skills (grow with practice)",sub:n.length?n.join(" \xB7 "):"None yet. Fight, gather, ride and talk to improve."}}function oA(){let n=Object.keys(x.rel).sort((e,t)=>Yr(t)-Yr(e)).slice(0,8);return{label:"People you know",sub:n.length?n.map(e=>`${St(e)}: ${Kh(e)}`).join(" \xB7 "):"Talk to people to get to know them."}}function Cl(){$n("Your bag",()=>{let n=[...sA(),rA(),oA(),...Object.keys(x.inv).filter(s=>ln[s]).sort().map(s=>{let r=ln[s],o=Oi(s),a={label:`${r.name} \xD7${o}`,col:_x[r.tier],sub:r.tier?`${r.tier}${r.note?" \xB7 "+r.note:""}${r.price?` \xB7 sells for ${r.price} coins`:""}`:"Job item"};return r.use&&(a.btn=r.use,a.act=()=>nA(s)),a})],e=[x.tools.pickaxe&&"pickaxe",x.tools.sickle&&"sickle"].filter(Boolean).join(", ")||"none",t=[x.skills.mining&&"mining",x.skills.alchemy&&"alchemy"].filter(Boolean).join(", ")||"none",i=x.quests.map(s=>{let r=ii(s.id);return`<div>\u25B8 ${St(Is(r,s))}: ${Al(s)}/${r.need}</div>`}).join("");return{head:`<div class="bl"><span><b>${x.coins}</b> coins${x.sect?` \xB7 <b>${x.merit}</b> merit`:""}</span><span>${x.weapon?St(vi[x.weapon].name)+" +"+(x.gear||0):"No weapon"}</span></div>
      <div class="bl"><span>Guild: ${x.guild?Rn[x.guild.rank].name+" rank":"not registered"}</span><span>Sect: ${x.sect?"Azure Pine disciple":"none"}</span></div>
      <div class="bl"><span>Tools: ${e}</span><span>Skills: ${t}</span></div>
      <div class="bl"><span>Wearing: ${Gn[x.outfit].name}</span><span>${x.house?"Owns the east cottage":"Lives with Granny Lio"}</span></div>${i?'<div style="margin-top:4px;color:var(--gold)">Jobs</div>'+i:""}`,rows:n}})}function Ei(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let r=new Oo(i);return r.colorSpace=Zt,r.anisotropy=4,r.userData={c:i,g:s},r}function qr(n,e,t,i="#4a3220"){n.fillStyle=i,n.fillRect(0,0,e,t);for(let s=0;s<60;s++){n.strokeStyle=`rgba(0,0,0,${.05+D()*.1})`,n.lineWidth=1+D()*2,n.beginPath();let r=D()*t;n.moveTo(0,r),n.bezierCurveTo(e*.3,r+D()*8-4,e*.7,r+D()*8-4,e,r+D()*6-3),n.stroke()}n.strokeStyle="rgba(0,0,0,.5)",n.lineWidth=8,n.strokeRect(4,4,e-8,t-8)}function yn(n,e,t,i,s,r="#f1c86a"){n.font=`700 ${s}px Georgia, serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(0,0,0,.6)",n.fillText(e,t+2,i+2),n.fillStyle=r,n.fillText(e,t,i)}function Qi(n,e,t,i,s,r,o,a=ie){let l=new ue;l.position.set(i,s,r),l.rotation.y=o,a.add(l),I(ot(n+.1,e+.1,.08,.02),z.darkwood,0,0,-.03,l);let c=I(new Bt(n,e),Q({map:t,roughness:.8}),0,0,.015,l,!1);return l}var $o=new E(-23,0,1);{pr($o.x,$o.z,10,7,4.6,Math.PI/2,z.stone);let n=Ei(512,128,(i,s,r)=>{qr(i,s,r),yn(i,"LANTERN ROAD GUILD",s/2+30,r/2+4,40),i.fillStyle="#f1c86a",i.beginPath(),i.moveTo(44,30),i.lineTo(76,30),i.lineTo(82,98),i.lineTo(38,98),i.closePath(),i.fill(),i.fillStyle="#ffeaa0",i.fillRect(50,44,20,40)});Qi(3.4,.85,n,$o.x+3.75,3.55,$o.z,Math.PI/2);for(let i of[-1,1]){let s=new ue;s.position.set($o.x+3.9,2.6,$o.z+i*1.1),ie.add(s),I(new pe(.12,.16,.32,6),z.iron,0,0,0,s);let r=I(new pe(.1,.1,.24,6),Q({color:16765578,emissive:16752704,emissiveIntensity:0}),0,0,0,s,!1);xn.lanterns.push(r.material)}let e=new ue;e.position.set(-17.4,0,5.2),e.rotation.y=Math.PI/2-.35,ie.add(e);for(let i of[-1,1])I(new pe(.07,.09,2.6,8),z.darkwood,i*1.05,1.3,0,e);let t=Ei(512,384,(i,s,r)=>{i.fillStyle="#7a5634",i.fillRect(0,0,s,r);for(let o=0;o<900;o++)i.fillStyle=`rgba(${D()>.5?255:0},${D()>.5?200:0},0,.08)`,i.fillRect(D()*s,D()*r,2,2);yn(i,"JOBS \xB7 BOUNTIES",s/2,30,30,"#ffe7b0");for(let o=0;o<7;o++){let a=30+o%4*120+D()*10,l=62+Math.floor(o/4)*160+D()*14,c=100,h=130;i.save(),i.translate(a+c/2,l+h/2),i.rotate((D()-.5)*.12),i.fillStyle=["#efe3c4","#f4ead2","#e8d8b0"][o%3],i.fillRect(-c/2,-h/2,c,h),i.fillStyle="#5a3a20",i.font="700 13px Georgia",i.textAlign="center",i.fillText(["WANTED","GATHER","BOUNTY","DELIVER","HELP","ORE","GOBLINS"][o],0,-h/2+18),i.fillStyle="rgba(60,40,20,.55)";for(let u=0;u<6;u++)i.fillRect(-c/2+10,-h/2+32+u*13,c-20-D()*30,3);i.fillStyle="#b02a20",i.beginPath(),i.arc(0,-h/2+4,5,0,7),i.fill(),i.restore()}});Qi(2,1.5,t,0,1.75,0,0,e);for(let i of[-1,1]){let s=I(Le(2.5,.06,.7),z.roof,0,2.72,i*.18,e);s.rotation.x=i*.5}Ge(-17.4,5.2,1,1,3),jt(new E(-16.6,0,5.5),2.2,()=>"E: Read the quest board",()=>ym())}{let n=Ei(512,128,(o,a,l)=>{qr(o,a,l,"#5a2a30"),yn(o,"THREADWELL",a/2,l/2-8,46,"#ffe0e8"),yn(o,"tailor \xB7 clothes for every life",a/2,l/2+34,20,"#f6c8d0")});Qi(2.2,.55,n,-5.5,3.25,11.62,Math.PI);let e=Ei(128,384,(o,a,l)=>{o.fillStyle="#2c4c9a",o.fillRect(0,0,a,l),o.fillStyle="#e8f0ff",o.fillRect(8,8,a-16,4),o.fillRect(8,l-12,a-16,4),o.fillStyle="#e8f0ff";for(let c=0;c<4;c++)o.beginPath(),o.moveTo(a/2,90+c*34),o.lineTo(a/2-22-c*8,130+c*34),o.lineTo(a/2+22+c*8,130+c*34),o.fill();o.fillRect(a/2-5,226,10,26),o.font="700 22px Georgia",o.textAlign="center",o.fillText("AZURE",a/2,300),o.fillText("PINE",a/2,326)}),t=new ue;t.position.set(7.6,0,-8),ie.add(t),I(new pe(.05,.06,3.4,8),z.darkwood,0,1.7,0,t),I(new pe(.03,.03,.8,6),z.darkwood,0,3.2,0,t).rotation.z=Math.PI/2;let i=new Bt(.7,2.1,1,10),s=i.attributes.position;for(let o=0;o<s.count;o++)s.setZ(o,Math.sin(s.getY(o)*3)*.04);i.computeVertexNormals();let r=I(i,Q({map:e,side:gt,roughness:.9}),0,2.12,.05,t);r.rotation.y=-.6,Ge(7.6,-8,.2,.2,4)}var Fh;function fm(){let{g:n}=Fh.userData,e=384;qr(n,e,192,"#5a4028"),x&&x.house?(yn(n,"HOME OF",e/2,60,30,"#ffe7b0"),yn(n,(x.name||"").toUpperCase().slice(0,14),e/2,120,40)):(yn(n,"FOR SALE",e/2,62,44),yn(n,"800 coins \xB7 ask the Elder",e/2,128,24,"#ffe7b0")),Fh.needsUpdate=!0}{Fh=Ei(384,192,()=>{}),fm();let n=new ue;n.position.set(20.3,0,4.6),n.rotation.y=-Math.PI/2+.4,ie.add(n),I(new pe(.05,.06,1.6,8),z.darkwood,0,.8,0,n),Qi(.9,.45,Fh,0,1.4,.06,0,n)}function aA(){$n("Your cottage",()=>({head:"<div>A quiet room with a bed, a closet and a storage chest. It is yours for this whole life.</div>",rows:[{label:"Sleep until morning",sub:"Restores health and energy",btn:"Sleep",act:()=>{xi(),ru()}},{label:"Closet",sub:`${x.wardrobe.length} outfits`,btn:"Open",act:()=>jh()},{label:"Storage chest",sub:Object.keys(x.chest).length?Object.entries(x.chest).map(([n,e])=>`${ln[n].name} \xD7${e}`).join(", "):"Empty",btn:"Store all materials",off:!Object.keys(x.inv).some(n=>ln[n].price),act:()=>{for(let n of Object.keys(x.inv))ln[n].price&&(x.chest[n]=(x.chest[n]||0)+Oi(n),delete x.inv[n]);le("You store your materials in the chest.")}},{label:"Take everything from the chest",btn:"Take",off:!Object.keys(x.chest).length,act:()=>{for(let[n,e]of Object.entries(x.chest))Wn(n,e,!0);x.chest={},le("You take everything from the chest.")}}]}))}jt(new E(Kt.x+3.6,0,Kt.z-.2),1.5,()=>"E: Open your closet",()=>jh());var Ml=[];function Zi(n,e,t=1){let i=new Qs(n,t),s=i.attributes.position,r=new E;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);let a=1+Math.sin(r.x*5+e)*.13+Math.sin(r.y*7+e*2)*.1+Math.sin(r.z*6+e*3)*.1;r.multiplyScalar(a),r.y<0&&(r.y*=.35),s.setXYZ(o,r.x,r.y,r.z)}return i.computeVertexNormals(),i}var lA={copper:Q({color:14189898,metalness:.85,roughness:.35}),iron:Q({color:10791604,metalness:.9,roughness:.3}),starsilver:Q({color:14217471,emissive:7323903,emissiveIntensity:1.6,metalness:.5,roughness:.15})},Jo=Q({map:Ye.stone,color:11576468,roughness:.9}),ix=n=>Ex("leaf"+n,()=>Q({color:n,roughness:.7,side:gt})),sx=(()=>{let n=new Mt(.12,10,6);return n.scale(.55,.12,1),n.translate(0,0,.11),n})();function cA(n,e,t){let i=je(e,t),s=new ue;s.position.set(e,i,t),ie.add(s);let r=ln[n].ore,o=D()*100;if(r){let l=n==="starsilver"?.8:.65,c=I(Zi(l,o),Jo,0,.05,0,s);c.rotation.y=o;for(let h=0;h<(n==="starsilver"?9:7);h++){let u=new E(D()-.5,D()*.7+.1,D()-.5).normalize(),d=I(new Xa(n==="starsilver"?.13:.12),lA[n],u.x*l*.9,.05+u.y*l*.4,u.z*l*.9,s);d.rotation.set(D()*3,D()*3,0),d.scale.y=n==="starsilver"?2:1.2}Ge(e,t,l*1.6,l*1.6,.7)}else{let l=VR[n];for(let c=0;c<8;c++){let h=I(sx,ix(l.leaf),0,.04+c%3*.03,0,s);h.rotation.set(-.35-c%3*.2,c/8*Math.PI*2+D()*.3,0,"YXZ"),h.scale.setScalar(.9+D()*.5)}if(n==="dewleaf")for(let c=0;c<6;c++)I(new Mt(.018,8,6),Q({color:13627391,roughness:0,metalness:.1,transparent:!0,opacity:.7}),(D()-.5)*.3,.1,(D()-.5)*.3,s,!1);if(n==="moonpetal"){I(new pe(.008,.01,.35,5),ix(4160090),0,.18,0,s);let c=new ue;c.position.y=.36,s.add(c);let h=Q({color:15266047,emissive:9416959,emissiveIntensity:0,roughness:.4,side:gt});s.userData.glow=h;for(let u=0;u<6;u++){let d=I(sx,h,0,0,0,c,!1);d.scale.set(.6,1,.6),d.rotation.set(-.6,u/6*Math.PI*2,0,"YXZ")}}if(n==="emberroot"&&I(new Mt(.1,12,8),Q({color:13123610,emissive:6295552,emissiveIntensity:.5,roughness:.6}),0,.03,0,s).scale.set(1,.7,1),n==="silverfern")for(let c=0;c<5;c++)I(new Bt(.12,.55),Q({color:12376272,metalness:.4,roughness:.4,side:gt}),0,.25,0,s,!1).rotation.set(-.4,c*1.25,0,"YXZ")}let a={id:n+Ml.length,kind:n,g:s,rock:r};a.it={pos:s.position,range:r?1.7:1.4,prompt:()=>Wx(a),use:()=>hA(a)},aa.push(a.it),Ml.push(a)}var Gx=n=>(x.nodes[n.id]||-1)!==x.day;function Wx(n){let e=ln[n.kind];return n.rock?x.tools.pickaxe?x.skills.mining?`E: Mine ${e.name}`:`${e.name} rock \xB7 needs the mining lesson (Brakka)`:`${e.name} rock \xB7 needs a pickaxe (Brakka)`:n.kind==="moonpetal"&&x.hour>5.5&&x.hour<19?"Moonpetal \xB7 its flower only opens at night":x.tools.sickle?`E: Cut ${e.name}`:`${e.name} \xB7 needs a sickle (Brakka)`}function hA(n){if(!Gx(n))return;let e=ln[n.kind];if(n.rock?!(x.tools.pickaxe&&x.skills.mining):!x.tools.sickle){le(Wx(n));return}if(n.kind==="moonpetal"&&x.hour>5.5&&x.hour<19){le("The moonpetal is closed tight. Come back after dark.");return}if(x.energy<3){le("Too tired. Eat or sleep first.");return}x.energy-=n.rock?4:1.5,Ps=.3;let t=n.kind==="starsilver"?1:n.rock?1+(D()<.5?1:0):1+(D()<.4?1:0),i=n.rock?"mining":"herbalism",s=D()<Yn(i)/150?1:0;Hi(i,2),Wn(n.kind,t+s),zt(n.rock?6:3,n.rock?"mining":"herb gathering"),x.nodes[n.id]=x.day,pm()}function pm(){if(x)for(let n of Ml){let e=Gx(n);n.g.visible=e||n.rock,n.it.range=e?n.rock?1.7:1.4:0,n.rock&&n.g.children.forEach((t,i)=>{i>0&&(t.visible=e)})}}for(let[n,e,t]of Gp)cA(n,e,t);var Zp=[];function rx(n,e,t){let i=je(e,t),s=new ue;if(s.position.set(e,i,t),s.rotation.y=D()*6,ie.add(s),n==="berries"){I(Zi(.45,D()*50,2),Q({color:4155950,roughness:.9}),0,.35,0,s).scale.set(1,.8,1);let a=Q({color:3811978,roughness:.3});for(let l=0;l<14;l++){let c=new E(D()-.5,D()*.8,D()-.5).normalize();I(new Mt(.035,8,6),a,c.x*.45,.35+c.y*.32,c.z*.45,s,!1)}s.userData.fruit=s.children.slice(1)}else{let o=n==="redcap";for(let a=0;a<3+Math.floor(D()*3);a++){let l=.6+D()*.7,c=(D()-.5)*.4,h=(D()-.5)*.4;I(new pe(.022*l,.03*l,.12*l,8),Q({color:15787728}),c,.06*l,h,s,!1);let u=I(new Mt(.07*l,14,8,0,6.3,0,Math.PI/2),Q({color:o?13116442:9067058,roughness:.6}),c,.11*l,h,s,!1);if(u.scale.y=.7,o)for(let d=0;d<5;d++){let f=D()*6.3,g=D()*.05*l;I(new Mt(.009*l,6,4),Q({color:16777215}),c+Math.cos(f)*g,.11*l+.035*l,h+Math.sin(f)*g,s,!1)}}}let r={id:"f"+Zp.length,kind:n,g:s};Zp.push(r),r.it={pos:s.position,range:1.3,prompt:()=>n==="berries"?"E: Pick sweetberries":n==="redcap"?"E: Pick the red-capped mushrooms":"E: Pick the brown mushrooms",use:()=>{if((x.nodes[r.id]||-1)===x.day)return;x.nodes[r.id]=x.day;let o=2+Math.floor(D()*3);Wn(n,o),zt(1,"foraging"),mm()}},aa.push(r.it)}function mm(){if(x)for(let n of Zp){let e=(x.nodes[n.id]||-1)!==x.day;n.it.range=e?1.3:0,n.kind==="berries"?n.g.userData.fruit.forEach(t=>t.visible=e):n.g.visible=e}}{for(let _=0;_<26;_++){let p=(D()-.5)*120,m=40+D()*80;Math.abs(p)<3||Math.hypot(p-70,m-60)<23||Math.hypot(p-Di.x,m-Di.z)<7||rx(_%3===0?"berries":_%3===1?"browncap":"redcap",p,m)}for(let[_,p]of[[-27,-14],[27,20],[-30,22],[24,-22]])rx("berries",_,p);let n=[],e=(()=>{let _=[];for(let p=0;p<9;p++){let m=new Bt(.16,.7,1,4),M=m.attributes.position;for(let v=0;v<M.count;v++){let y=M.getY(v)+.35;M.setX(v,M.getX(v)*(1-y/.8)),M.setZ(v,y*y*.5),M.setY(v,y)}m.rotateX(-.5),m.rotateY(p/9*Math.PI*2),_.push(m)}return ui(_)})(),t=(_,p,m,M)=>{let v=[new pe(.01,.014,_,5).translate(0,_/2,0)];for(let y=0;y<m;y++){let P=new Mt(M,8,6);P.scale(1,1.4,1);let b=y*2.4,R=_*(.55+.45*y/m);P.translate(Math.cos(b)*p,R,Math.sin(b)*p),v.push(P)}return ui(v.map(y=>y.toNonIndexed()))},i=(()=>{let _=[new pe(.02,.045,1.5,6,1,!0).translate(0,.75,0).toNonIndexed()];for(let m=0;m<9;m++){let M=.55+m*.11,v=m*2.39996,y=.5-m*.025,P=new Bt(y,y).translate(0,y/2,0);P.rotateZ(-.9+m*.05).rotateY(v).translate(Math.cos(v)*.03,M,Math.sin(v)*.03),_.push(P.toNonIndexed())}let p=new Bt(.45,.45).translate(0,1.5+.22,0);return _.push(p.toNonIndexed(),p.clone().rotateY(Math.PI/2).toNonIndexed()),ui([_[0],ui(_.slice(1))],!0)})(),s=(()=>{let _=[new pe(.012,.016,.8,5).translate(0,.4,0)];for(let p=0;p<3;p++)_.push(new Mt(.06,8,6).translate((p-1)*.08,.78+p%2*.08,0));return ui(_.map(p=>p.toNonIndexed()))})(),r=(()=>{let _=[];for(let p=0;p<12;p++){let m=new Dn(.05,8);m.rotateX(-Math.PI/2),m.translate(Math.cos(p*2.4)*.14*Math.sqrt(p/12),.03+D()*.02,Math.sin(p*2.4)*.14*Math.sqrt(p/12)),_.push(m)}return ui(_)})(),o=new pe(.28,.32,4,10).rotateZ(Math.PI/2).translate(0,.25,0),a=[{name:"fern",wet:1,geo:e,mat:Q({color:5212730,side:gt,roughness:.8}),n:700,where:"forest",s:[.7,1.5],hue:[.26,.34]},{name:"foxglove",wet:1,geo:t(.8,.05,9,.035),mat:Q({color:13131952,roughness:.6}),n:160,where:"edge",s:[.7,1.2],hue:[.85,.92]},{name:"bluebell",wet:1,geo:t(.3,.04,5,.025),mat:Q({color:6978272,roughness:.6}),n:420,where:"forest",s:[.8,1.3],hue:[.62,.7]},{name:"thistle",geo:s,mat:Q({color:10115760,roughness:.8}),n:160,where:"meadow",s:[.7,1.2],hue:[.76,.82]},{name:"clover",geo:r,mat:Q({color:4885050,roughness:.9,side:gt}),n:600,where:"meadow",s:[.8,1.6],hue:[.27,.32]},{name:"buttercup",geo:t(.25,.03,4,.03),mat:Q({color:15781952,roughness:.5}),n:500,where:"meadow",s:[.8,1.2],hue:[.13,.15]},{name:"sapling",geo:i,mat:[z.bark,(()=>{let _=Rx.clone();return _.color.setHex(6986306),_})()],n:110,where:"edge",s:[.6,1.3],hue:[.22,.3]},{name:"riverfern",geo:e,mat:Q({color:4164154,side:gt,roughness:.8}),n:500,where:"river",s:[.9,1.7],hue:[.27,.33]},{name:"marigold",geo:t(.35,.04,5,.04),mat:Q({color:15777840,roughness:.5}),n:260,where:"river",s:[.8,1.2],hue:[.12,.14]},{name:"log",geo:o,mat:Q({map:Wt(Ye.bark,3,1),color:9075306}),n:40,where:"forest",s:[.6,1.1],hue:[.08,.1]}],l={river:()=>{let _=Math.floor(D()*(Ui.length-1)),p=D(),m=Ui[_],M=Ui[_+1],v=D()*6.3,y=6+D()*12;return[m.x+(M.x-m.x)*p+Math.cos(v)*y,m.y+(M.y-m.y)*p+Math.sin(v)*y]},forest:()=>[(D()-.5)*230,38+D()*95],edge:()=>{let _=D()*Math.PI*2,p=22+D()*25;return[Math.cos(_)*p,Math.sin(_)*p]},meadow:()=>{let _=D()*Math.PI*2,p=20+D()*40;return[Math.cos(_)*p,Math.sin(_)*p*.8]}},c=new ze,h=new Ee,u=new $t,d=new E,f=new E,g=new Re;for(let _ of a){let p=ur?Math.floor(_.n*.6):_.n,m=new fn(_.geo,_.mat,p);m.castShadow=_.name==="sapling"||_.name==="log",m.receiveShadow=!0;let M=0,v=0,y=0,P=0;for(;M<p;){P<=0&&([v,y]=l[_.where](),P=4+Math.floor(D()*12));let b=v+(D()-.5)*6,R=y+(D()-.5)*6;if(P--,Gr(b,R)<5.6||_.wet&&D()>.3+.7*YR(b,R))continue;if(Math.abs(b)<3.2&&R>0&&R<96||Math.hypot(b,R)<19.5||Math.hypot(b-70,R-60)<21.5||Math.hypot(b-Di.x,R-Di.z)<6||b>-27&&b<-16&&R>-5&&R<8||b>-15&&b<-5&&R>-13.5&&R<-4.5){D()<.02&&(P=0);continue}let C=_.s[0]+D()*(_.s[1]-_.s[0]);c.compose(d.set(b,je(b,R)-(_.name==="log"?.05:0),R),h.setFromEuler(u.set(0,D()*6.3,0)),f.set(C,C,C)),m.setMatrixAt(M,c),m.setColorAt(M,g.setHSL(1,0,1).setHSL(_.hue[0]+D()*(_.hue[1]-_.hue[0]),.2+D()*.3,.75+D()*.25)),M++}ie.add(m)}}var jp=[{x:400,z:0,r:8},{x:400,z:-22,r:9.5},{x:404,z:-46,r:11}],Kp=[[400,12.5,400,6],[400,-6,400,-14],[400,-30,403,-37]];function Xx(n,e,[t,i,s,r]){let o=s-t,a=r-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-o*l,e-i-a*l)}function gm(n,e){for(let t of jp)if(Math.hypot(n-t.x,e-t.z)<t.r-.5)return!0;for(let t of Kp)if(Xx(n,e,t)<1.3)return!0;return!1}var ox={y1:99},ml=[];{let n=[];for(let b of jp){let R=b.r+.9,C=Math.ceil(2*Math.PI*R/1.15);for(let T=0;T<C;T++){let w=T/C*Math.PI*2,U=b.x+Math.cos(w)*R,H=b.z+Math.sin(w)*R;Kp.some(B=>Xx(U,H,B)<2.4)||n.push([U,H])}}for(let b of Kp){let[R,C,T,w]=b,U=Math.hypot(T-R,w-C),H=-(w-C)/U,B=(T-R)/U;for(let Y=0;Y<=U+.01;Y+=1.05)for(let k of[-1,1]){let N=R+(T-R)*Y/U+H*k*2.2,V=C+(w-C)*Y/U+B*k*2.2;jp.some(F=>Math.hypot(N-F.x,V-F.z)<F.r+.4)||n.push([N,V])}}n.push([400,14],[398.5,13.8],[401.5,13.8]);let e=Zi(1,7,2),t=Q({map:Ye.stone,color:6970964,roughness:1}),i=new fn(e,t,n.length*3),s=new ze,r=new Ee,o=new $t,a=new E,l=new E,c=0;for(let[b,R]of n)for(let C=0;C<3;C++){let T=1.1+D()*.6;s.compose(a.set(b+(D()-.5)*.4,.5+C*1.6,R+(D()-.5)*.4),r.setFromEuler(o.set(D()*3,D()*3,D()*3)),l.set(T*1.2,T*(1.3+D()*.5),T*1.2)),i.setMatrixAt(c++,s)}i.receiveShadow=!0,ie.add(i);let h=new Bt(60,80,30,40);h.rotateX(-Math.PI/2);let u=h.attributes.position;for(let b=0;b<u.count;b++)u.setY(b,(D()-.5)*.05);h.computeVertexNormals(),I(h,Q({map:Wt(Ye.dirt,12,16),color:9073764,roughness:1}),402,0,-20,ie,!1);let d=new Bt(60,80,40,50);d.rotateX(Math.PI/2);let f=d.attributes.position;for(let b=0;b<f.count;b++)f.setY(b,Math.sin(f.getX(b)*.7)*.4+Math.cos(f.getZ(b)*.5)*.4+D()*.3);d.computeVertexNormals(),I(d,Q({map:Wt(Ye.stone,10,12),color:5918792,roughness:1}),402,4.8,-20,ie,!1);let g=new fn(new Ft(.18,1.2,7).rotateX(Math.PI).translate(0,-.6,0),t,90);for(c=0;c<90;){let b=390+D()*26,R=-58+D()*70;if(!gm(b,R))continue;let C=.5+D();s.compose(a.set(b,4.9,R),r.identity(),l.set(C,C*(.6+D()),C)),g.setMatrixAt(c++,s)}ie.add(g);let _=Q({color:8384736,emissive:3195056,emissiveIntensity:1.8,roughness:.2,metalness:.2});for(let[b,R]of[[393,3],[407,-3],[391.5,-24],[408.5,-18],[394,-48],[414,-40],[410,-56],[399,9]]){let C=new ue;C.position.set(b,0,R),ie.add(C);for(let T=0;T<6;T++){let w=I(new Xa(.18),_,(D()-.5)*.6,.3,(D()-.5)*.6,C,!1);w.scale.y=3+D()*3,w.rotation.set((D()-.5)*.8,D()*3,(D()-.5)*.8)}}let p=new ue;p.position.set(400,0,-1),ie.add(p);for(let b=0;b<8;b++)I(Zi(.16,b),Jo,Math.cos(b/8*6.28)*.6,.05,Math.sin(b/8*6.28)*.6,p);for(let b=0;b<4;b++)I(new pe(.05,.06,.8,7),z.bark,0,.12,0,p).rotation.set(Math.PI/2-.3,b*.8,0,"YXZ");let m=new ue;m.position.y=.15,p.add(m);for(let[b,R,C]of[[.2,.45,16734736],[.13,.6,16751152],[.07,.5,16769152]]){let T=new Xe(new Ft(b,R,10),new Et({color:C,transparent:!0,opacity:.85,blending:qs,depthWrite:!1}));T.position.y=R/2,m.add(T)}Ge(400,-1,1.3,1.3,.3);for(let[b,R]of[[395,-27],[396,-28.5],[405,-17.5]])I(new Mt(.35,12,10),Q({color:12099706,roughness:1}),b,.3,R).scale.set(1,1.2,.9);let M=new ue;M.position.set(404,0,-54.5),ie.add(M),I(Zi(1.2,9),Jo,0,.4,0,M),I(ot(1.4,1.8,.4,.1),Jo,0,1.4,-.6,M);for(let b=0;b<5;b++)I(new Ft(.06,.5,6),Q({color:15261896}),-.6+b*.3,2.5,-.6,M);let v=new ue;v.position.set(407,0,-53.5),v.rotation.y=-.6,ie.add(v),I(ot(1,.55,.6,.03),z.wood,0,.28,0,v);let y=new ue;y.position.set(0,.56,-.3),v.add(y),I(new pe(.3,.3,1,12,1,!1,0,Math.PI).rotateZ(Math.PI/2),z.wood,0,0,.3,y);for(let b of[-.35,.35])I(Le(.06,.58,.62),z.iron,b,.28,0,v);Ge(407,-53.5,1,1,.6),Ge(404,-54.8,2,1.8,3),jt(new E(407,0,-52.6),1.8,()=>x.dun.chest?"The chest is empty until tomorrow":x.dun.boss?"E: Open Gnarltooth's chest":"A locked chest. Gnarltooth carries the key.",()=>{if(!(!x.dun.boss||x.dun.chest)){if(x.dun.chest=!0,y.rotation.x=-1.6,x.coins+=60,Wn("iron",2,!0),Wn("copper",3,!0),D()<.5&&Wn("starsilver",1,!0),D()<.4){let b=yx[x.cls];x.weapons.includes(b)||(x.weapons.push(b),le(`Among the loot: a ${vi[b].name}! Equip it from your bag.`))}le("Inside: 60 coins, iron and copper ore"+(Oi("starsilver")?", and a sliver of starsilver!":".")),zt(40,"clearing the Warren")}}),v.userData.lid=y;for(let b=0;b<7;b++)I(new pe(.04,.04,1.2,6),z.darkwood,400,.4+b*.6,13.2,ie).rotation.z=Math.PI/2;for(let b of[-1,1])I(new pe(.05,.05,4.6,6),z.darkwood,400+b*.6,2.3,13.2);let P=I(new pe(.9,1.6,4.8,16,1,!0),new Et({color:16773824,transparent:!0,opacity:.12,depthWrite:!1,blending:qs,side:gt}),400,2.4,12.6,ie,!1);jt(new E(400,0,11.4),1.8,()=>"E: Climb out of the Warren",()=>$x());for(let[b,R,C]of[[400,2,16751168],[400,-22,16747072],[404,-46,16738864]]){let T=new nn(C,0,18,1.6);T.position.set(b,3,R),T.visible=!1,ie.add(T),ml.push(T)}ml[0].userData.fire=m}{let n=Di,e=je(n.x,n.z),t=new ue;t.position.set(n.x,e,n.z),ie.add(t);let i=new pe(2.3,3.4,8,20,6,!0),s=i.attributes.position;for(let h=0;h<s.count;h++){let u=Math.atan2(s.getZ(h),s.getX(h)),d=1+Math.sin(u*6)*.08+Math.sin(s.getY(h)*1.3+u*3)*.05;s.setX(h,s.getX(h)*d),s.setZ(h,s.getZ(h)*d),s.getY(h)>3.9&&s.setY(h,s.getY(h)+Math.sin(u*5)*.9)}i.computeVertexNormals(),I(i,Q({map:Wt(Ye.bark,4,3),color:8022618,side:gt}),0,4,0,t);for(let h=0;h<8;h++){let u=h/8*Math.PI*2+.2;if(Math.abs(Math.atan2(Math.sin(u),Math.cos(u)))<.45)continue;let d=new xs([new E(Math.cos(u)*2.4,1.6,Math.sin(u)*2.4),new E(Math.cos(u)*3.6,.9,Math.sin(u)*3.6),new E(Math.cos(u)*5,-.3,Math.sin(u)*5)]);I(new Ya(d,12,.42,8),z.bark,0,0,0,t)}for(let h of[-.5,.5]){let u=new xs([new E(2.6,3,h*2.4),new E(3.6,1.5,h*3),new E(4.2,-.2,h*3.4)]);I(new Ya(u,12,.5,8),z.bark,0,0,0,t)}let r=I(new Dn(1.6,24,0,Math.PI),new Et({color:328450}),3.25,0,0,t,!1);r.rotation.y=Math.PI/2,I(new Mt(1.7,16,10,0,Math.PI*2,0,Math.PI/2),new Et({color:131329,side:tn}),2.4,0,0,t,!1).scale.set(1,1,.9);for(let h=0;h<6;h++)I(Zi(.5+D()*.4,h+20),Jo,3.4+D()*1.5,.1,(h-2.5)*.9,t);let a=Ei(384,256,(h,u,d)=>{qr(h,u,d,"#4a2a18"),yn(h,"HOLLOWROOT",u/2,52,40,"#ffe7b0"),yn(h,"WARREN",u/2,100,40,"#ffe7b0"),yn(h,"GOBLINS \xB7 KEEP OUT",u/2,158,28,"#ff8a6a"),yn(h,"guild advises level 3+",u/2,208,22,"#f1c86a")}),l=new ue;l.position.set(n.x+6.5,je(n.x+6.5,n.z+3.2),n.z+3.2),l.rotation.y=Math.PI/2-.5,ie.add(l),I(new pe(.06,.07,1.7,8),z.darkwood,0,.85,0,l);let c=Qi(1.1,.74,a,0,1.45,.07,0,l);c.rotation.z=.08,Ge(n.x,n.z,6.6,6.6,20),jt(new E(n.x+4.4,0,n.z),2.4,()=>"E: Enter Hollowroot Warren (goblin dungeon)",()=>Yx())}function ca(n){let e=me("fade");e.style.opacity=1,setTimeout(()=>{n(),setTimeout(()=>e.style.opacity=0,150)},600)}function Yx(){qt&&Ns(),ca(()=>{qx(),si("stand"),J.set(400,0,10.4),$i.set(0,0,0),Tt=Math.PI,le("Hollowroot Warren. Goblins are Common beasts; their chieftain Gnarltooth is a Spirit beast. Press T for your torch.")})}function $x(){ca(()=>{J.set(Di.x+4.6,je(Di.x+4.6,Di.z),Di.z),$i.set(0,0,0),Tt=Math.PI/2})}var Pl=[],uA=[[398,-2.5,2],[402.5,1.5,2],[401,-4.8,3],[396.5,-20,4],[403.5,-24.5,4],[399.5,-27,5],[400.5,-42,6],[408.5,-45,6],[404,-51,9,1]];function dA(){let n=kn[0],e=Q({color:8038488,roughness:.7});uA.forEach(([t,i,s,r],o)=>{let{holder:a,rig:l}=ia(n,[[/body_bake|^arm_mat|^eye$/i,8044624],[/^hair/i,2764824],[/^huku|wear/i,r?5909024:6968372]],r?1.8:1+s*.02);a.position.set(t,0,i),a.visible=!1;let c=l.b.head;if(c)for(let f of[-1,1]){let g=new Xe(new Ft(.04,.24,8),e);g.position.set(f*.1,.07,-.01),g.rotation.z=-f*1.35,g.rotation.x=.2,c.add(g)}let h=new ue,u=new Xe(new pe(r?.07:.045,.025,r?.8:.55,8),z.bark);u.position.y=r?.35:.22,h.add(u);for(let f=0;f<(r?6:3);f++){let g=new Xe(new Ft(.015,.07,5),z.iron);g.position.set(Math.cos(f*2)*.05,(r?.55:.35)+f*.03,Math.sin(f*2)*.05),g.rotation.z=Math.cos(f*2)*-1.4,h.add(g)}if(l.b.rightHand&&(l.b.rightHand.add(h),h.position.set(-.06,-.01,.02),h.rotation.set(Math.PI/2,0,Math.PI/2)),r&&c)for(let f=0;f<7;f++){let g=new Xe(new Ft(.018,.1,5),Q({color:15261896})),_=f/7*Math.PI*2;g.position.set(Math.cos(_)*.09,.2,Math.sin(_)*.09),c.add(g)}let d=r?420:30+s*10;Pl.push({i:o,g:a,rig:l,home:new E(t,0,i),lv:s,boss:!!r,hp:d,max:d,cd:0,dead:0,flash:0,angry:0,kind:"goblin",name:r?"Gnarltooth, goblin chieftain":"Goblin",grade:r?"Spirit beast":"Common beast",st:{phase:D()*6}})})}function qx(){(!x.dun||x.dun.day!==x.day)&&(x.dun={day:x.day,killed:[],boss:!1,chest:!1});for(let n of Pl){let e=x.dun.killed.includes(n.i);n.dead=e?1:0,n.hp=n.max,n.angry=0,n.g.position.copy(n.home)}}function fA(n){n.dead=1,n.g.visible=!1,x.dun.killed.push(n.i);let e=3+n.lv*2;x.coins+=e,zt(n.boss?300:30+n.lv*10,n.boss?"defeating Gnarltooth":"defeating a goblin"),n.boss?(x.dun.boss=!0,Wn("tusk",3,!0),ts("Gnarltooth defeated"),le(`Gnarltooth falls. You take his key and ${e} coins. His chest is by the throne.`),qp("boss")):(D()<.6&&Wn("tusk",1,!0),le(`The goblin collapses. You find ${e} coins${Oi("tusk")?" and a tusk":""}.`),qp("goblin"))}var Zx=()=>um.concat(Pl,Jh),As=null;function jx(n,e){if(n.kind==="npc"){oy(n,e);return}if(n.kind==="hunter"){kA(n,e);return}n.hp-=e,n.flash=.2,n.angry=8,As={e:n,t:5},n.hp<=0&&(n.kind==="goblin"?fA:pA)(n)}function pA(n){n.dead=45,n.g.visible=!1;let e=4+n.lv;x.coins+=e,zt(25+n.lv*8,"defeated a spirit fox");let t=D()<.5;t&&Wn("foxcore",1,!0),le(`The spirit fox fades into mist. You find ${e} coins${t?" and a glowing spirit core":""}.`),qp("fox")}function mA(n,e){let t=J.x>350;for(let i of Pl){if(i.g.visible=t&&!(i.dead>0),!t||i.dead>0)continue;let s=J.clone().sub(i.g.position);s.y=0;let r=s.length();i.angry=Math.max(0,i.angry-n),i.fear=Math.max(0,(i.fear||0)-n);let o=i.fear<=0&&(r<(i.boss?11:8.5)&&an==="stand"||i.angry>0),a=o?J:i.home,l=a.clone().sub(i.g.position);l.y=0;let c=l.length(),h=!1;if(c>(o?i.boss?1.6:1.15:.4)){l.normalize();let u=o?i.boss?2.4:3.1:1.2,d=i.g.position.x+l.x*u*n,f=i.g.position.z+l.z*u*n;gm(d,f)&&(i.g.position.x=d,i.g.position.z=f),i.g.rotation.y=Math.atan2(l.x,l.z),h=!0}else o&&(i.g.rotation.y=Math.atan2(s.x,s.z));i.st.walk=h?1:0,i.st.run=h&&o,h&&(i.st.phase+=n*(o?10:6)),i.st.swing=Math.max(0,(i.st.swing||0)-n),i.st.stoop=.2,i.cd-=n,r<(i.boss?2.1:1.6)&&i.cd<=0&&!yi()&&Ct==="play"&&(i.cd=i.boss?1.7:1.3,i.st.swing=.3,oa(Math.round((4+i.lv*1.6)*(i.boss?1.8:1)),i.boss?"Gnarltooth the goblin chieftain":"a goblin")),Rl(i.rig,i.st,e),i.g.position.y=i.flash>0?.08:0,i.flash>0&&(i.flash-=n)}}function gA(){let n={};Hn.updateMatrixWorld(!0);for(let e of["hips","chest","upperChest","neck","leftUpperArm","rightUpperArm","leftUpperLeg","leftLowerLeg"]){let t=xe.rig.b[e];if(!t)continue;let i=new E;t.getWorldPosition(i),n[e]=xe.holder.worldToLocal(i)}return n.chest=n.upperChest||n.chest,n}function _m(){if(!xe)return;let n=Gn[x.outfit]||Gn.village,e=(x.look||0)===0?/^huku|wear_metal/i:/Tops_01|Bottoms_01/i,t=new Re(n.tint);if(xe.vrm.scene.traverse(h=>{if(h.isMesh)for(let u of Array.isArray(h.material)?h.material:[h.material]){if(!e.test(u.name))continue;let d=u.userData;d.orig||(d.orig={c:u.color?u.color.clone():null,s:u.shadeColorFactor?u.shadeColorFactor.clone():null}),d.orig.c&&u.color.copy(d.orig.c).multiply(t),d.orig.s&&u.shadeColorFactor.copy(d.orig.s).multiply(t)}}),xe.acc)for(let h of xe.acc)h.parent.remove(h);if(xe.acc=[],xe.cape=null,!n.acc)return;let i=xe.body,s=Math.abs(i.leftUpperArm.x-i.rightUpperArm.x)/2,r=Math.max(s*.85,Math.abs(i.leftUpperLeg.x)*1.9),o=Q({color:n.accCol,roughness:.85,side:gt}),a=h=>(xe.holder.add(h),xe.acc.push(h),h),l=h=>{let u=i.hips.y+.09,d=i.leftLowerLeg.y-h,f=[];for(let _=0;_<=8;_++){let p=_/8;f.push(new de(r*(1.02+(1-p)*(1-p)*.85),d+(u-d)*p))}let g=a(new Xe(new za(f,28),o));g.position.set(i.hips.x,0,i.hips.z),g.scale.z=.82,g.castShadow=!0},c=(h,u)=>{let d=a(new Xe(new Tn(r*1.04,.016,6,32),Q({color:h,roughness:.5,metalness:.2})));d.rotation.x=Math.PI/2,d.scale.y=.82,d.position.set(i.hips.x,u,i.hips.z)};if(n.acc==="cape"){let h=i.leftUpperArm.y+.03,u=i.leftLowerLeg.y-.02,d=new Bt(1,1,8,12),f=d.attributes.position;for(let p=0;p<f.count;p++){let m=f.getX(p)+.5,M=f.getY(p)+.5,v=s*(2.3+(1-M)*1.3),y=(m-.5)*v;f.setXYZ(p,y,(M-1)*(h-u),Math.pow(y/(s*1.6),2)*.1+Math.sin(m*18)*.008*(1-M))}d.computeVertexNormals();let g=new Xe(d,o);g.castShadow=!0;let _=a(new ue);_.position.set(i.chest.x,h,i.chest.z-s*.78),_.add(g),xe.cape=_}if(n.acc==="pads"){for(let h of[i.leftUpperArm,i.rightUpperArm]){let u=a(new Xe(new Mt(s*.42,16,8,0,Math.PI*2,0,Math.PI/2),Q({color:n.accCol,roughness:.55,metalness:.1})));u.position.set(h.x*1.15,h.y+.015,h.z),u.scale.set(1,.6,1.1)}c(3810322,i.hips.y+.07)}if(n.acc==="robe"&&(l(.12),c(n.accCol===15266047?2903194:13214026,i.hips.y+.09)),n.acc==="sash"){c(n.accCol,i.hips.y+.08);let h=a(new Xe(new Tn(s*1.05,.02,6,36),Q({color:n.accCol,roughness:.4,metalness:.3})));h.position.set(i.chest.x,(i.chest.y+i.hips.y)/2+.04,i.chest.z),h.rotation.set(Math.PI/2,.55,0),h.scale.set(1,.8,1)}}var _A=[{realm:"Kingdom of Varendell",villages:["Willowmere","Saltreach","Greywall"],high:"House Corvane",minor:"House Tessmark",noble:"noble"},{realm:"the Silverleaf Concord",villages:["Silverbough","Mossveil Hollow","Lanternleaf"],high:"the Silverbough elders",minor:"a Lanternleaf elder family",noble:"elder"},{realm:"the Ashmane clans",villages:["Ashmane Camp","Redfern Steppe","Howling Crag"],high:"the Ashmane chieftain's line",minor:"a Redfern war-family",noble:"chieftain"},{realm:"Ironhold Deeps",villages:["Deepforge","Copperhall"],high:"the Deepforge forge-lords",minor:"a Copperhall guild family",noble:"forge-lord"},{realm:"the shrine villages",villages:["Mistveil Shrine","Cloudstep Hermitage"],high:"the Cloudstep shrine-keepers",minor:"a Mistveil shrine family",noble:"shrine-keeper"}],xA=["Ravenstep: press Q to dash through enemies","Rootspeech: useful herbs glow for you","Blood Howl: press Q to make nearby enemies flee","Anvil Heart: weapon upgrades cost half","Lakesong: +10% XP from everything"],yA=[["farming","You start with a sickle and a basket of berries."],["smithing","You start with a pickaxe and already know how to mine."],["hunting","Your weapon starts at +1."],["herbalism","You start with a sickle and know alchemy."]],xm=n=>(/^[aeiou]/i.test(n)?"an ":"a ")+n;function vA(n){let e=_A[n.race],t=Math.random()*100,i=t<5?"orphan":t<65?"commoner":t<83?"merchant":t<97?"minor":"high",s=[["Willowmere","Willowmere","Brookhollow"],["Lanternleaf"],["Ashmane Camp"],["Deepforge"],["Willowmere"]][n.race],r={village:s[Math.floor(Math.random()*s.length)],realm:e.realm,cls:i},o=[];if(i==="orphan"&&(n.coins=0,r.family="no family",r.blood=Math.random()<.2,o.push("No coins and no family name. Some orphans carry a bloodline no one knows about.")),i==="commoner"){let[a,l]=yA[Math.floor(Math.random()*4)];r.family=`a ${a} family`,r.trade=a,n.coins=10,o.push(l),n.tools={},n.skills={},n.inv={},a==="farming"&&(n.tools.sickle=1,n.inv.berries=6),a==="smithing"&&(n.tools.pickaxe=1,n.skills.mining=1),a==="hunting"&&(n.weapon=xx[n.cls],n.weapons=[n.weapon]),a==="herbalism"&&(n.tools.sickle=1,n.skills.alchemy=1)}return i==="merchant"&&(r.family="a merchant family",n.coins=80,o.push("80 coins to start, saved by your parents.")),i==="minor"&&(r.family=e.minor,n.coins=150,n.manual=!0,o.push(`${xm(e.noble).replace(/^a/,"A")} family. 150 coins, a tutor, and the family library: meditation gives 25% more XP.`)),i==="high"&&(r.family=e.high,n.coins=300,n.manual=!0,r.secret=n.race,n.weapon=yx[n.cls],n.weapons=[n.weapon],o.push(`A family heirloom: ${vi[n.weapon].name}.`),o.push(`A great ${e.noble} house. 300 coins, a large library, and a secret technique only your family knows.`,xA[n.race])),r.ward=r.village!=="Willowmere",n.fate=r,o}function MA(n){let e=x.fate,t=Xn[x.race];me("fateText").innerHTML=`<p style="font-size:17px;margin:0 0 10px">You are born ${xm(t.name.toLowerCase())} in <b>${St(e.village)}</b>, in ${St(e.realm)}, into <b>${St(e.family)}</b>.</p>`+n.map(i=>`<p class="small" style="margin:4px 0">${St(i)}</p>`).join("")+(e.ward?`<p class="small" style="margin-top:10px">At age 3 you are sent to Willowmere, a quiet human village, to be raised by Granny Lio. ${St(e.village)} will remember you.</p>`:`<p class="small" style="margin-top:10px">You grow up in your guardian Granny Lio's house.</p>`)+(x.weapon?"":'<p class="small" style="margin-top:10px">You own no weapon yet. Buy one from Brakka or Sable, or find one in the wild.</p>')+'<p class="small" style="opacity:.7;margin-top:10px">Your family never limits your power: only your level does. A new life rolls a new fate.</p>',gr("fate")}me("fateGo").onclick=()=>{Ds()};var Ah=0;function Kx(){if(!(!x.fate||x.fate.secret===void 0)){if(Ah>0){le("Your technique needs a moment to recover.");return}if(x.fate.secret===0){Ah=3;let n=Math.sin(Tt),e=Math.cos(Tt);for(let t=0;t<25;t++){let i=J.x+n*.2,s=J.z+e*.2;if(_l(i,s,.22,J.y))break;J.x=i,J.z=s}Ps=.3,le("Ravenstep!")}if(x.fate.secret===2){Ah=12;let n=0;for(let e of Zx())e.dead>0||e.g.position.distanceTo(J)>12||(e.angry=0,e.fear=5,n++);Rs=1,le(n?`Your Blood Howl sends ${n} ${n>1?"enemies":"enemy"} running.`:"Your Blood Howl echoes. Nothing is near.")}}}var Yn=n=>Math.floor(x&&x.sk[n]||0);function Hi(n,e){let t=Yn(n);x.sk[n]=Math.min(100,(x.sk[n]||0)+e*.3/(1+(x.sk[n]||0)/15));let i=Yn(n);i>t&&(i<=3||i%5===0)&&le(`${Uh[n]} skill rose to ${i}.`)}var EA={"Granny Lio":80,Tomo:40},Yr=n=>x.rel[n]??EA[n]??5;function es(n,e){x.rel[n]=Math.max(-100,Math.min(100,Yr(n)+e))}function Kh(n){let e=Yr(n);return e<-30?"Enemy":e<0?"Disliked":e<15?"Stranger":e<40?"Acquaintance":e<70?"Friend":"Close friend"}function wA(n){let e="talk_"+n.name;x.liked[e]!==x.day&&(x.liked[e]=x.day,es(n.name,2),Hi("persuasion",1))}function bA(n,e){let t=e[0].opts,i=[];n.teach&&Yr(n.name)>=0&&i.push([n.teach.ask||`Can you teach me ${Uh[n.teach.skill].toLowerCase()}?`,-1,()=>TA(n)]);let s=["foxcore","moonpetal","emberroot","silverfern","berries","browncap"].find(o=>Oi(o));s&&i.push([`Give a gift: ${ln[s].name}`,-1,()=>{mr(s),es(n.name,["berries","browncap"].includes(s)?4:8),Hi("persuasion",2),le(`${n.name} accepts your gift. You are now: ${Kh(n.name)}.`)}]);let r=n.house&&vm.find(o=>o.id===n.house);return r&&!x.keys.includes(r.id)&&(i.push([`Could I borrow the key to ${r.label}?`,-1,()=>SA(n,r)]),i.push([`Sell me a key to ${r.label} (${r.price} coins)`,-1,()=>RA(n,r)])),n.guard&&x.bounty>0&&i.push([`Pay my bounty (${x.bounty} coins)`,-1,Mm]),t.splice(Math.max(0,t.length-1),0,...i),e}function TA(n){let e="teach_"+n.name;if(x.liked[e]===x.day){le(`${n.name}: "Enough for today. Practice what I showed you."`);return}x.liked[e]=x.day,Hi(n.teach.skill,8),es(n.name,2),x.energy=Math.max(0,x.energy-10),zt(Math.round(8+n.lv*2*(n.lv>x.level?1.5:.5)),`a lesson from ${n.name}`),le(`${n.name}: ${n.teach.line}`)}function SA(n,e){let t=40-Yn("persuasion")/4;Yr(n.name)>=t?(x.keys.push(e.id),le(`${n.name} hands you a spare key to ${e.label}. "Don't make me regret it."`)):(es(n.name,-1),le(`${n.name}: "I don't know you well enough for that." (You are: ${Kh(n.name)}. Friends lend keys.)`))}function RA(n,e){if(Yr(n.name)<15){le(`${n.name}: "Sell my house key to a stranger? No."`);return}if(x.coins<e.price){le("Not enough coins.");return}x.coins-=e.price,x.keys.push(e.id),le(`${n.name} sells you a key to ${e.label}.`)}var AA={"Granny Lio":{lv:3},Tomo:{lv:2},"Elder Varn":{lv:14,house:"elder",teach:{skill:"persuasion",line:'"Ask with your eyes first, your mouth second."'}},Brakka:{lv:12,house:"smith",teach:{skill:"smithing",line:'"Listen to the ring of the steel. Dull ring, bad fold."'}},Mira:{lv:8,house:"herb",teach:{skill:"alchemy",line:'"Low fire, patience, and never stir clockwise twice."'}},Wen:{lv:5,house:"tailor"},Hessa:{lv:10,house:"lodge"},Kaelen:{lv:28,teach:{skill:"magic",line:'"Breathe in for four, hold the spark for four, release."'}}},ti=(n,e)=>[[/^hair/i,n],[/^huku|wear/i,e]],mi=(n,e,t)=>[[/HAIR/i,n],[/Tops/i,e],[/Bottoms/i,t]],CA=[{name:"Captain Dorran",role:"captain of the guard",look:0,rules:ti(3811866,9082536),h:1.88,lv:22,guard:!0,prop:"spear",route:[[0,-6],[14,0],[8,14],[-8,14],[-16,3],[-6,-6]],home:[0,-6],teach:{skill:"sword",line:'"Feet apart. Strike from the hips, not the shoulder."'}},{name:"Ilse",role:"gate guard",look:1,rules:mi(14205040,9082536,4210762),h:1.72,lv:15,guard:!0,prop:"spear",route:[[-3,22],[3,22],[3,29],[-3,29]],home:[0,22]},{name:"Benno",role:"village guard",look:0,rules:ti(1710618,8029848),h:1.8,lv:12,guard:!0,prop:"spear",route:[[-6,-19],[6,-19],[11,-27],[-11,-27]],home:[0,-19]},{name:"Rook",role:"hunter",look:0,rules:ti(6965802,4872752),h:1.82,lv:16,prop:"bow",route:[[-8,37],[-20,52],[-6,62],[10,48]],home:[-16,-24],teach:{skill:"stealth",line:'"Walk on the outer edge of your feet. Beasts hear heels."'}},{name:"Saya",role:"hunter",look:1,rules:mi(3811866,5925434,3813408),h:1.66,lv:14,prop:"bow",route:[[44,50],[50,72],[40,78],[38,56]],home:[16.5,-21.5],teach:{skill:"herbalism",line:'"Cut above the second leaf and the plant grows back."'}},{name:"Sable",role:"wandering mage",look:1,rules:mi(15263984,5913226,2759226),h:1.7,lv:24,prop:"staff",route:[[-6.6,.5],[-6.6,4.5]],home:[-13,10],teach:{skill:"magic",line:'"Magic is breath with a shape. Again. Slower."'}},{name:"Garrick",role:"Silver-rank adventurer",look:0,rules:ti(11550752,6963248),h:1.86,lv:19,prop:"sword",route:[[-17,-3],[-16,-5.5]],home:[16.5,-21.5],teach:{skill:"sword",line:'"Never swing twice where once will do."'}},{name:"Nell",role:"Iron-rank adventurer",look:1,rules:mi(2779802,3824266,2763322),h:1.62,lv:9,prop:"staff",route:[[-15.5,7],[-14,9]],home:[16.5,-21.5],teach:{skill:"magic",line:'"Aim at the chest. Bolts drift up, not down."'}},{name:"Odo",role:"farmer",look:0,rules:ti(9071168,11047008),h:1.76,lv:4,old:!0,route:[[-25,-16],[-31,-19],[-27,-25]],home:[-16,-24],teach:{skill:"herbalism",line:'"Weeds first, then water. Always in that order."'}},{name:"Pim",role:"travelling merchant",look:0,rules:ti(4861984,9058858),h:1.7,lv:6,prop:"pack",route:[[1.6,18],[1.6,52],[-1.6,80],[1.6,36]],home:[1.6,18]},{name:"Lady Mirel",role:"noble of House Tessmark",look:1,rules:mi(15784080,15261936,5913226),h:1.7,lv:20,route:[[2,-8],[6,-8.5]],home:[10,-11],teach:{skill:"persuasion",line:'"Speak second. Listen first. Smile last."'}}];function Jx(n,e){let t=n.rig.b;if(e==="spear"&&t.rightHand){let i=new ue;i.add(new Xe(new pe(.015,.018,2.1,8),z.darkwood));let s=new Xe(new Ft(.035,.22,6),z.iron);s.position.y=1.15,i.add(s),t.rightHand.add(i),i.rotation.set(0,0,Math.PI/2),i.position.set(-.05,0,.02)}if(e==="staff"&&t.rightHand){let i=Xr("oak_staff");t.rightHand.add(i),i.rotation.set(0,0,Math.PI/2),i.position.set(-.05,0,.02)}if(e==="sword"&&t.hips){let i=Xr("iron_sword");t.hips.add(i),i.position.set(-.16,0,.02),i.rotation.set(Math.PI*.92,0,.25)}if(e==="bow"){let i=new Xe(new Tn(.5,.015,6,24,Math.PI*.9),z.darkwood);n.g.add(i),i.position.set(0,1*kn[0].height/1*0+.95,-.18),i.rotation.set(0,Math.PI/2,Math.PI/2+.3),i.scale.setScalar(kn[0].height/1.6)}if(e==="pack"){let i=new Xe(ot(.4,.5,.25,.06),z.cloth(8018490));n.g.add(i),i.position.set(0,1,-.2),i.scale.setScalar(kn[0].height/1.6)}}function PA(n){let e=n.role;return n.guard?x.bounty>0?[{line:`You! Your face is on the wanted poster. ${x.bounty} coins, or you come with me.`,opts:[["I will pay.",-1,Mm],["(Back away)"]]}]:[{line:n.name==="Captain Dorran"?"Captain Dorran. I keep the peace in Willowmere. Behave, and we will get along fine.":"Move along, citizen. Keep the peace.",opts:[["What's the law here?",1],["Goodbye."]]},{line:"Hurt or kill someone and it is a crime, if anyone sees it. Theft too. We chase criminals to the edge of the village. Past that, it is wanted posters and bounty hunters, and they are not gentle.",opts:[["Understood."]]}]:e==="hunter"?[{line:n.name==="Rook"?"Fox tracks by the stream again. They are Common beasts, easy prey. The wolves in the hills are Spirit beasts. Those bite back.":"The moonpetals open after dark by the lake. I hunt there at dusk.",opts:[["What are beast grades?",1],["Good hunting."]]},{line:"Common beasts for children with sticks. Spirit beasts for real hunters. Fiends, Warlords, and the Calamities, which no one hunts and lives.",opts:[["I will remember.",-1,()=>zt(5,"beast lore")]]}]:e==="wandering mage"?[{line:"Spells are cheap. Understanding is not. I sell staffs and crystals to those who will use them well.",opts:[["Show me your staffs and crystals",-1,Qx],["Goodbye."]]}]:e.includes("adventurer")?[{line:n.name==="Garrick"?"Hollowroot Warren? Bring light, fight in the corridors so they come one at a time, and leave Gnarltooth until you are level 8.":"I just got my Iron card! Register at the reception inside the hall. The board outside has every notice, but Hessa only takes jobs your card allows.",opts:[["Thanks for the advice.",-1,()=>zt(4,"advice")]]}]:e==="farmer"?[{line:"Wheat this year, turnips next. The goblins took three sacks last week. If you see their camp, burn it for me.",opts:[["I will see what I can do."]]}]:e==="travelling merchant"?[{line:"Pim the peddler, from Saltreach to Greywall and back! I buy anything and sell what I have.",opts:[["Show me your goods",-1,IA],["Goodbye."]]}]:e.includes("noble")?[{line:"Lady Mirel of House Tessmark, a minor house of the Kingdom of Varendell. My family keeps the roads between here and Greywall. Are you a friend of the house?",opts:[["Tell me about Varendell.",1],["Goodbye, my lady."]]},{line:"King Aldous rules from Varenhold. Five great houses sit below him, and a dozen small ones like mine. Earn a noble's trust and you may carry a letter of passage into lands that would turn you away.",opts:[["Thank you.",-1,()=>zt(6,"news of the kingdom")]]}]:[{line:"Good day.",opts:[["Goodbye."]]}]}function Qx(){$n("Sable's satchel",()=>({head:`<div>You have <b>${x.coins}</b> coins.</div>`,rows:["apprentice_staff","oak_staff","focus","spirit_focus"].map(n=>{let e=vi[n],t=x.weapons.includes(n);return{label:e.name,sub:`${e.price} coins \xB7 ${e.kind} \xB7 power \xD7${e.pow}${Xh[x.cls]===e.kind?" \xB7 suits your path":""}`,btn:t?"Owned":"Buy",off:t||x.coins<e.price,act:()=>{x.coins-=e.price,x.weapons.push(n),x.weapon?le(`You buy the ${e.name}. Equip it from your bag.`):na(n)}}})}))}function IA(){$n("Pim's pack",()=>({head:`<div>You have <b>${x.coins}</b> coins. Pim buys anything.</div>`,rows:[{label:"Healing pill",sub:"30 coins",btn:"Buy",off:x.coins<30,act:()=>{x.coins-=30,Wn("healpill")}},{label:"Sweetberries \xD75",sub:"6 coins",btn:"Buy",off:x.coins<6,act:()=>{x.coins-=6,Wn("berries",5)}},...Zh(()=>!0)]}))}function LA(n,e){let t=x.hour>=7&&x.hour<19;for(let i of Mi){let s=i.g;if(i.dead>0){s.visible=!1;continue}let r=hn&&hn.n===i,o,a=1.4;i.route?i.guard||t?(o=i.route[i.ri],Math.hypot(s.position.x-o.x,s.position.z-o.z)<.4&&(i.wait-=n,i.wait<=0&&(i.ri=(i.ri+1)%i.route.length,i.wait=2+D()*5))):o=i.home:o=t?i.work:i.home,i.fear=Math.max(0,(i.fear||0)-n),i.guard&&x.wanted&&El<=0&&zh(J)&&(Gh(J)||vl).id===(i.vid||"willowmere")?(o=J,a=4.8,s.position.distanceTo(J)<1.5&&Ct==="play"&&ay(i.name,i.lv)):i.fear>0&&(o=s.position.clone().add(s.position.clone().sub(J).setY(0).normalize().multiplyScalar(5)),a=3.6),i.guard&&x.bounty>0&&!x.wanted&&El<=0&&zh(J)&&(Gh(J)||vl).id===(i.vid||"willowmere")&&s.position.distanceTo(J)<9&&(x.wanted=!0,ts("WANTED"),le(`${i.name} recognises you from the wanted poster!`));let l=o.clone().sub(s.position);l.y=0;let c=l.length();c>60&&!r&&s.position.set(o.x,s.position.y,o.z);let h=c>.3&&c<=60&&!r;if(h)l.normalize(),s.position.addScaledVector(l,a*n),s.rotation.y=Math.atan2(l.x,l.z);else if(r||s.position.distanceTo(J)<4){let f=Math.atan2(J.x-s.position.x,J.z-s.position.z)-s.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),s.rotation.y+=f*Math.min(1,3*n)}s.position.y=je(s.position.x,s.position.z)+(i.flash>0?.06:0),i.flash>0&&(i.flash-=n),i.st.walk=h?1:0,i.st.run=h&&a>3,h&&(i.st.phase+=n*(a>3?10:7)),i.st.stoop=i.old?.25:0;let u=s.position.distanceTo(J)>75;if(u||Rl(i.rig,i.st,e+i.st.phase*.1),s.visible=!sa(i)&&!u,i.child){let d=Math.min(1.6,.95+(x.age-Dh)*.04);s.scale.setScalar(d/kn[0].height),i.rig.b.head&&i.rig.b.head.scale.setScalar(7.5/Ix(x.age+1))}}}function ym(){$n("Lantern Road Guild \xB7 Quest board",()=>{let n=[];for(let e of Wh.filter(t=>t.board==="guild")){let t=x.quests.some(r=>r.id===e.id),i=x.held.includes(e.id),s=x.doneDay&&x.doneDay[e.id]===x.day;n.push({label:Is(e),sub:`<b>${Rn[e.rank].name}</b> \xB7 ${St(e.text)} Reward: ${ra(e)}.${s?" <i>Done today.</i>":""}`,btn:t?"In progress":i?"In your hand":"Take notice",off:t||i||s||x.held.length>=3,act:()=>{x.held.push(e.id),le(`You take the notice "${e.title}". Hand it to the reception desk inside the hall to register it.`)}})}return{head:"<div>Every notice is here, for every rank. Take one, then hand it to the reception desk inside: the job only counts once it is registered on your guild card.</div>"+(x.held.length?`<div style="color:var(--gold)">In your hand: ${x.held.map(e=>St(ii(e).title)).join(", ")}</div>`:""),rows:n}})}function ey(){$n("Lantern Road Guild \xB7 Reception",()=>{let n=[];if(!x.guild)return n.push({label:"Register as an adventurer",sub:"Hessa writes down your name, race and path, and issues a Copper guild card. Fee: 5 coins.",btn:"Register",off:x.coins<5,act:()=>{x.coins-=5,x.guild={rank:0,jobs:0},ts("Guild card: Copper"),le("Hessa stamps a copper card with your name. You can now take jobs.")}}),{head:'<div>"Welcome to the Lantern Road Guild! You need a guild card before you can take any job."</div>',rows:n};let e=x.guild.rank;for(let i of x.quests.filter(s=>ii(s.id).board==="guild")){let s=ii(i.id),r=dm(i);n.push({label:"\u25B6 "+Is(s,i),col:r?"#7ee08a":"#f1c86a",sub:`Progress ${Al(i)}/${s.need}. Reward: ${ra(s)}.`,btn:r?"Report":"Cancel job",act:()=>r?kx(i):Hx(i)})}for(let i of x.held){let s=ii(i),r=s.rank<=e;n.push({label:`Notice: ${Is(s)}`,col:r?void 0:"#ff9a7a",sub:r?`${Rn[s.rank].name} job. Hessa can register it on your card.`:`<i>Needs a ${Rn[s.rank].name} card. Yours is ${Rn[e].name}.</i>`,btn:r?"Register job":"Return notice",off:r&&x.quests.length>=4,act:()=>{x.held=x.held.filter(o=>o!==i),r?$p(s):le(`Hessa: "I'm sorry, this needs a ${Rn[s.rank].name} card. These are the jobs your card allows."`)}})}for(let i of Wh.filter(s=>s.board==="guild"&&s.rank<=e&&!x.quests.some(r=>r.id===s.id)&&!x.held.includes(s.id)&&!(x.doneDay&&x.doneDay[s.id]===x.day)))n.push({label:Is(i),sub:`${Rn[i.rank].name} \xB7 ${St(i.text)} Reward: ${ra(i)}.`,btn:"Accept",off:x.quests.length>=4,act:()=>$p(i)});x.bounty>0&&n.push({label:`Your bounty: ${x.bounty} coins`,col:"#ff9a7a",sub:"Pay it here to clear your name.",btn:"Pay",off:x.coins<x.bounty,act:Mm}),n.push(...Zh(()=>!0));let t=Rn[e+1];return{head:`<div>Guild card: <b>${Rn[e].name}</b> \xB7 ${x.guild.jobs} jobs done${t?` \xB7 ${t.name} needs ${t.jobs} jobs and level ${t.lv}`:""}</div><div>Hessa only offers the jobs your card allows. Finished jobs are reported here.</div>`,rows:n}})}var Jp=null;for(let n of Oh.slice(1)){let e=je(n.x,n.z),t=new ue;if(t.position.set(n.x,e,n.z),ie.add(t),n.mult<2){I(new pe(1,1.15,.3,28),Q({map:Wt(Ye.stone,2,.3),color:13160664}),0,.15,0,t);let i=I(new Tn(.8,.025,6,40),Q({color:12575999,emissive:7319807,emissiveIntensity:1.5}),0,.31,0,t,!1);i.rotation.x=Math.PI/2;for(let s=0;s<4;s++){let r=s/4*Math.PI*2;I(new pe(.08,.1,1.1,6),Jo,Math.cos(r)*1.5,.5,Math.sin(r)*1.5,t)}}else{for(let s=0;s<9;s++){let r=s/9*Math.PI*2;I(Zi(.45,s+40),Q({color:4860448,roughness:.9}),Math.cos(r)*1.4,.1,Math.sin(r)*1.4,t)}let i=I(new Dn(.9,24),Q({color:16738848,emissive:16730640,emissiveIntensity:1.8}),0,.05,0,t,!1);i.rotation.x=-Math.PI/2,I(new pe(.9,.9,.3,24),Q({color:2759188}),0,.15,0,t),i.position.y=.31}}var ty=()=>Oh.find(n=>Math.hypot(J.x-n.x,J.z-n.z)<2.4);function NA(){let n=ty(),e=me("medBtn");if(!n||yi()&&!Cs||Ct!=="play"){e.style.display="none";return}e.style.display="block",e.disabled=x.level<n.lv,e.textContent=x.level<n.lv?`Meditation spot \xB7 needs level ${n.lv}`:Sx()?"Attempt breakthrough (M)":Cs?"Stop meditating (M)":`Meditate (M)${n.mult>1?` \xB7 +${Math.round((n.mult-1)*100)}% XP`:""}`}function Il(){let n=ty();if(!n){le("You can only meditate at a meditation spot.");return}if(x.level<n.lv){le(`The energy here is too strong for you. Reach level ${n.lv}.`);return}if(Sx()){a2();return}if(Cs){si("stand");return}qt&&Ns(),Jp=n,si("sit",new E(n.x,je(n.x,n.z)+n.y,n.z)),Cs=!0}me("medBtn").onclick=()=>{Ct==="play"&&Il()};var vm=[{id:"guild",label:"the guild hall",kind:"guild",door:[-19.3,1],out:[-18,1],pub:!0},{id:"elder",label:"the Elder's hall",owner:"Elder Varn",kind:"elder",door:[10,-7.3],out:[10,-6.2],price:150},{id:"smith",label:"Brakka's house",owner:"Brakka",kind:"smith",door:[10.4,9.5],out:[9.4,9.3],price:90},{id:"herb",label:"Mira's house",owner:"Mira",kind:"herb",door:[-10.4,10],out:[-9.4,10],price:80},{id:"tailor",label:"Wen's house",owner:"Wen",kind:"tailor",door:[-15.2,-21.4],out:[-14.9,-20.4],price:80},{id:"lodge",label:"the guild lodge",owner:"Hessa",kind:"lodge",door:[15.2,-22.4],out:[14.9,-21.4],price:60},{id:"cottage",label:"your cottage",kind:"cottage",door:[21.2,2],out:[20,2]}],ny=[],gl=new nn(16766624,0,16,1.4);gl.visible=!1;ie.add(gl);var iy=(n,e)=>ny.find(t=>Math.abs(n-t.x)<t.w/2+1&&Math.abs(e-t.z)<t.d/2+1);function Op(n,e,t,i=0){let s=new ue;return s.position.set(e,0,t),s.rotation.y=i,n.add(s),I(ot(1.1,.35,2.1,.04),z.darkwood,0,.18,0,s),I(ot(1,.16,1.95,.06),z.linen,0,.42,0,s),I(ot(1.02,.05,1.3,.03),z.quilt,0,.52,.3,s),I(ot(.6,.1,.32,.05),z.linen,0,.55,-.7,s),I(ot(1.1,.8,.08,.03),z.darkwood,0,.55,-1.02,s),s}function bh(n,e,t,i=0,s){let r=new ue;r.position.set(e,0,t),r.rotation.y=i,n.add(r),I(ot(1.4,2,.35,.02),z.darkwood,0,1,-.05,r);for(let o=0;o<4;o++)if(I(Le(1.32,.04,.32),z.wood,0,.15+o*.5,0,r),s)for(let a=0;a<5;a++)I(new pe(.06,.06,.18,10),Q({color:[8044682,12601914,14729296,6982352,11565776][(o+a)%5],transparent:!0,opacity:.8,roughness:.1}),-.5+a*.25,.27+o*.5,0,r);else I(Le(1.2,.32,.22),Q({map:Ye.books}),0,.33+o*.5,.02,r);return r}function ll(n,e,t,i=1.4,s=.9){let r=new ue;r.position.set(e,0,t),n.add(r),I(ot(i,.07,s,.02),z.wood,0,.78,0,r);for(let[o,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])I(Rh(.75,.04,8),z.darkwood,o*(i/2-.1),0,a*(s/2-.1),r);return r}function DA(n,e){let t={x:-400,z:e*30,w:9,d:7,h:3,house:n};ny.push(t),n.room=t;let i=new ue;i.position.set(t.x,0,t.z),ie.add(i),I(Le(t.w,.1,t.d),z.floor,0,-.05,0,i,!1);let s=n.kind==="guild"?Q({map:Wt(Ye.stone,3,1),color:14208960}):z.plaster;for(let[c,h,u,d]of[[t.w,0,-t.d/2,0],[t.w,0,t.d/2,0],[t.d,-t.w/2,0,Math.PI/2],[t.d,t.w/2,0,Math.PI/2]]){let f=I(An(Le(c,t.h,.2),.5),s,h,t.h/2,u,i);f.rotation.y=d}I(Le(t.w,.1,t.d),z.wood,0,t.h+.05,0,i,!1);for(let c=-3;c<=3;c++)I(Le(t.w-.2,.14,.14),z.darkwood,0,t.h-.08,c*1,i,!1);for(let c of[-1,1]){let h=I(Le(.06,1,1.1),Q({color:12572927,emissive:16773320,emissiveIntensity:.9}),c*(t.w/2-.11),1.7,0,i,!1);I(Le(.1,1.15,.1),z.darkwood,c*(t.w/2-.13),1.7,0,i,!1)}for(let c=0;c<6;c++)I(An(Le(.26,2.2,.06),1),z.wood,-.66+c*.265,1.1,t.d/2-.12,i);let r=I(new Bt(2.4,1.6),z.rug,0,.01,.6,i,!1);r.rotation.x=-Math.PI/2;let o=n.kind,a=t.x,l=t.z;if(o==="guild"){I(ot(4.4,1.1,.7,.04),z.darkwood,0,.55,-1.6,i),I(ot(4.5,.06,.8,.02),z.wood,0,1.12,-1.6,i),I(ot(.4,.05,.3,.01),z.cloth(5906464),-.8,1.17,-1.55,i),I(new Mt(.06,12,8,0,6.3,0,Math.PI/2),z.brass,.9,1.15,-1.5,i),Ge(a,l-1.6,4.4,.7,1.12);let c=Ei(512,384,(d,f,g)=>{d.fillStyle="#7a5634",d.fillRect(0,0,f,g);for(let _=0;_<9;_++){d.fillStyle=["#efe3c4","#f4ead2","#e8d8b0"][_%3],d.fillRect(20+_%3*165,20+Math.floor(_/3)*120,140,100),d.fillStyle="rgba(60,40,20,.5)";for(let p=0;p<5;p++)d.fillRect(32+_%3*165,40+Math.floor(_/3)*120+p*14,100,3)}}),h=Qi(2.2,1.6,c,-t.w/2+.14,1.7,-.5,Math.PI/2,i);for(let d of[1.3])for(let f of[-2.6,2.6]){ll(i,f,d,1.4,.9);for(let g of[-1,1])I(ot(1.4,.08,.3,.02),z.wood,f,.45,d+g*.75,i);Ge(a+f,l+d,1.4,2,.8)}let u=I(new Bt(1.2,1.8),Q({color:8006176,side:gt}),0,2,-t.d/2+.12,i,!1);jt(new E(a-t.w/2+.8,0,l-.5),1.6,()=>"E: Read the quest board",()=>ym())}if(o!=="guild"&&(Op(i,t.w/2-.9,-t.d/2+1.3),Ge(a+t.w/2-.9,l-t.d/2+1.3,1.1,2.1,.55)),o==="lodge"&&(Op(i,t.w/2-2.3,-t.d/2+1.3),Ge(a+t.w/2-2.3,l-t.d/2+1.3,1.1,2.1,.55),Op(i,-t.w/2+.9,-t.d/2+1.3),Ge(a-t.w/2+.9,l-t.d/2+1.3,1.1,2.1,.55)),o==="elder"&&(bh(i,-t.w/2+.3,-1.8,Math.PI/2),bh(i,-t.w/2+.3,.2,Math.PI/2),bh(i,-1.5,-t.d/2+.3,0),Ge(a-t.w/2+.3,l-.8,.4,3.6,2),Ge(a-1.5,l-t.d/2+.3,1.4,.4,2),ll(i,0,-.4,1.8,1),I(ot(.5,.03,.35,.01),z.linen,0,.83,-.4,i),Ge(a,l-.4,1.8,1,.82)),o==="smith"){let c=new ue;c.position.set(-t.w/2+.3,0,-.5),c.rotation.y=Math.PI/2,i.add(c),I(ot(1.6,.1,.3,.02),z.darkwood,0,1.6,0,c),I(ot(1.6,.1,.3,.02),z.darkwood,0,.3,0,c),["iron_sword","practice_sword","iron_sword"].forEach((h,u)=>{let d=Xr(h);d.position.set(-.5+u*.5,.4,.05),c.add(d)}),I(new pe(.25,.3,.55,10),z.bark,-1.5,.27,1,i),I(ot(.7,.2,.28,.04),z.iron,-1.5,.65,1,i),Ge(a-1.5,l+1,.7,.5,.75);for(let h=0;h<3;h++)I(ot(.6,.5,.6,.03),z.wood,1+h*.2,.25+h*.5,-t.d/2+.5,i)}if(o==="herb"){bh(i,-t.w/2+.3,-1,Math.PI/2,!0),Ge(a-t.w/2+.3,l-1,.4,1.4,2),ll(i,-1,.8),Ge(a-1,l+.8,1.4,.9,.82);for(let c=0;c<8;c++){let h=I(new Ft(.08,.35,7),Q({color:[6986314,9084992,5929530][c%3]}),-2.5+c*.55,t.h-.35,-.6,i,!1);h.rotation.x=Math.PI}I(new pe(.12,.09,.12,14),Q({color:10129544}),-1,.88,.8,i)}if(o==="tailor"){for(let u=0;u<7;u++){let d=I(new pe(.11,.11,1.1,14),z.cloth([14704762,3820678,15259824,3103300,9068090,15777856,6985448][u]),-t.w/2+.5,.55+u%2*.05,-2.6+u*.32,i);d.rotation.z=Math.PI/2}Ge(a-t.w/2+.8,l-1.6,1.2,2.4,1.2);let c=new ue;c.position.set(-1.2,0,-1.6),i.add(c),I(new pe(.02,.02,1.1,6),z.darkwood,0,.55,0,c);let h=I(new pe(.16,.22,.7,14),z.cloth(14176366),0,1.4,0,c);h.scale.z=.7,Ge(a-1.2,l-1.6,.5,.5,2),ll(i,1,.8),Ge(a+1,l+.8,1.4,.9,.82)}if(o==="cottage"){let c=new ue;c.position.set(-t.w/2+.45,0,-1),c.rotation.y=Math.PI/2,i.add(c),I(ot(1.2,2.1,.6,.03),z.darkwood,0,1.05,0,c);for(let h of[-1,1])I(ot(.54,1.8,.04,.02),z.wood,h*.29,1.1,.31,c);Ge(a-t.w/2+.45,l-1,.6,1.2,2.2),I(ot(1,.55,.6,.03),z.wood,0,.28,-t.d/2+.5,i),Ge(a,l-t.d/2+.5,1,.6,.6),ll(i,-1.6,1.2),Ge(a-1.6,l+1.2,1.4,.9,.82),jt(new E(a+t.w/2-.9,0,l-t.d/2+2.6),1.6,()=>"E: Sleep until morning",()=>ru()),jt(new E(a-t.w/2+1.2,0,l-1),1.5,()=>"E: Open your closet",()=>jh()),jt(new E(a,0,l-t.d/2+1.2),1.4,()=>"E: Open your storage chest",()=>aA())}if(n.owner){I(ot(.9,.5,.55,.03),z.wood,-t.w/2+.7,.25,t.d/2-1.2,i);for(let c of[-.3,.3])I(Le(.05,.52,.57),z.iron,-t.w/2+.7+c,.25,t.d/2-1.2,i);Ge(a-t.w/2+.7,l+t.d/2-1.2,.9,.55,.55),jt(new E(a-t.w/2+.7,0,l+t.d/2-2),1.3,()=>`E: Search ${n.owner}'s chest (stealing)`,()=>OA(n))}jt(new E(a,0,l+t.d/2-.6),1.4,()=>"E: Go outside",()=>ry(n))}vm.forEach((n,e)=>{DA(n,e),jt(new E(n.door[0],0,n.door[1]),1.7,()=>{let t=n.owner&&Mi.find(i=>i.name===n.owner);return ax(n)?`E: Enter ${n.label}`:n.kind==="cottage"?"Locked. For sale: 800 coins (ask Elder Varn).":t&&t.dead<=0&&sa(t)?`E: Sneak in and steal ${n.owner}'s key while they sleep (stealth ${Yn("stealth")})`:`Locked. The key belongs to ${n.owner}.`},()=>{let t=n.owner&&Mi.find(i=>i.name===n.owner);ax(n)?sy(n):t&&t.dead<=0&&sa(t)?UA(n,t):le(n.kind==="cottage"?"The door is locked. Elder Varn handles land in the village.":`Locked. Ask ${n.owner} to lend you the key, buy one, or find another way.`)})});var ax=n=>n.pub||x.keys.includes(n.id)||n.kind==="cottage"&&x.house;function sy(n){qt&&Ns();let e=n.room;ca(()=>{si("stand"),J.set(e.x,0,e.z+e.d/2-1.3),$i.set(0,0,0),Tt=Math.PI,ts(n.label[0].toUpperCase()+n.label.slice(1))})}function ry(n){ca(()=>{si("stand"),J.set(n.out[0],je(n.out[0],n.out[1]),n.out[1]),$i.set(0,0,0),Tt=Math.atan2(n.out[0]-n.door[0],n.out[1]-n.door[1])})}function UA(n,e){let t=D()<.45+Yn("stealth")/200;Hi("stealth",4),t?(x.keys.push(n.id),le(`You slip ${e.name}'s key from beside their bed without a sound.`)):(es(e.name,-30),e.g.visible=!0,le(`${e.name} wakes up and screams "Thief!"`),wl("theft",e))}function OA(n){let e="chest_"+n.id;if(x.liked[e]===x.day){le("Empty. You already took everything today.");return}let t=Mi.find(r=>r.name===n.owner),i=t&&t.dead<=0&&t.g.position.distanceTo(new E(n.room.x,0,n.room.z))<80&&(x.hour<6||x.hour>21.5);x.liked[e]=x.day;let s=8+Math.floor(D()*18);Hi("stealth",3),D()<(i?.45:.12)-Yn("stealth")/300?(le("Someone saw you!"),es(n.owner,-30),wl("theft",t)):(x.coins+=s,le(`You quietly take ${s} coins.`))}var El=0,zh=n=>Math.abs(n.x)<350&&(Math.hypot(n.x,n.z)<46||!!Gh(n));function wl(n,e){let t={assault:40,murder:250,theft:60}[n],i=Mi.filter(r=>r.dead<=0&&r!==e&&!sa(r)&&r.g.position.distanceTo(J)<22&&Math.abs(r.g.position.x-J.x)<200);if(e&&e.dead<=0&&i.push(e),!i.length){le("No one saw it. Without a witness, the guards have no grounds to arrest you.");return}if(i.forEach(r=>es(r.name,-20)),x.age<12){le(`${i[0].name} saw it. You are too young to be charged with a crime (under 12), but your family will hear about this.`),es("Granny Lio",-10);return}let s={assault:"assault on",murder:"the killing of",theft:"theft from"}[n];x.charges.push({type:n,what:`${s} ${e?e.name:"a villager"}`,witness:i[0].name,fine:t}),x.bounty+=t,x.wanted=!0,Em(),ts("WANTED"),le(`${i[0].name} saw it and reports you to the guards: ${s} ${e?e.name:"a villager"}. Bounty: ${x.bounty} coins.`)}function oy(n,e){n.hp-=e,n.flash=.2,As={e:n,t:5},es(n.name,-20),n.fear=6,n.hp<=0?(n.dead=1,n.g.visible=!1,x.dead.push(n.name),n.house&&!x.keys.includes(n.house)&&(x.keys.push(n.house),le(`You take ${n.name}'s house key.`)),wl("murder",n)):(!n.hitAt||performance.now()-n.hitAt>8e3)&&(n.hitAt=performance.now(),wl("assault",n))}function Qp(n){x.bounty=0,x.wanted=!1,x.charges=[],Em(),le(n)}function Mm(){if(x.coins<x.bounty){le(`You need ${x.bounty} coins.`);return}x.coins-=x.bounty,Qp("You pay your bounty. Your name is cleared.")}function ay(n,e){if(gn&&gn.title.startsWith("Arrested"))return;if(document.pointerLockElement&&document.exitPointerLock(),!x.charges.length){x.wanted=!1;return}let t=x.charges.some(s=>s.type==="murder"),i=Math.min(30,x.charges.reduce((s,r)=>s+{assault:2,theft:3,murder:15}[r.type],0));le(`${n}: "Halt! You are under arrest for ${x.charges[0].what}, seen by ${x.charges[0].witness}."`),$n(`Arrested by ${n}`,()=>({head:`<div>Charges: ${x.charges.map(s=>`<b>${St(s.what)}</b> (witness: ${St(s.witness)})`).join(", ")}.</div><div>Fine ${x.bounty} coins. You have ${x.coins}.${t?" A killing cannot be settled with a fine: it goes to trial.":""}</div>`,rows:[{label:"Pay the fine",sub:t?"Not possible for a killing":`${x.bounty} coins, and you walk free`,btn:"Pay",off:t||x.coins<x.bounty,act:()=>{x.coins-=x.bounty,xi(),Qp("You pay the fine. The guards let you go.")}},{label:"Stand trial before Elder Varn",sub:`The witness testifies. If found guilty: ${i} days in a cell and the fine is taken from your savings`,btn:"Go to trial",act:()=>{xi(),ca(()=>{x.coins=Math.max(0,x.coins-x.bounty),x.day+=i,x.age+=i*om/rm,le(`Elder Varn hears ${x.charges[0].witness}'s testimony. Verdict: guilty. Sentence: ${i} days.`),J.set(Kt.x+1.5,.31,Kt.z+1.5),Qp(`After ${i} days the cell door opens. You have served your sentence.`)})}},...x.level>=(e||0)+10?[{label:"Break free",sub:`You are far stronger than ${n} (level ${e}). You can throw them off and run.`,btn:"Break free",act:()=>{xi(),El=5,le("You throw them off and run! Get out of the village.")}}]:[{label:"Break free",sub:`${n} (level ${e}) is too strong for you.`,btn:"Break free",off:!0,act:()=>{}}]]}))}var Vh,ly=[];{Vh=Ei(256,340,()=>{});for(let[n,e,t,i]of[[-16.75,1.1,5,Math.PI/2-.35],[-19.45,1.8,3.2,Math.PI/2],[1.2,1.6,-3,Math.PI]]){let s=I(new Bt(.45,.6),Q({map:Vh,roughness:.9,side:gt}),n,e,t,ie,!1);s.rotation.y=i,s.visible=!1,ly.push(s)}}function Em(){let{g:n}=Vh.userData;n.fillStyle="#efe3c4",n.fillRect(0,0,256,340),n.fillStyle="#5a1a10",n.font="700 44px Georgia",n.textAlign="center",n.fillText("WANTED",128,56),n.fillStyle="#3a2a1a",n.fillRect(58,76,140,150),n.fillStyle="#efe3c4",n.beginPath(),n.arc(128,140,38,0,7),n.fill(),n.fillRect(84,180,88,46),n.fillStyle="#3a2010",n.font="700 26px Georgia",n.fillText(x?(x.name||"").toUpperCase().slice(0,14):"",128,268),n.font="700 22px Georgia",n.fillText(`${x?x.bounty:0} COINS`,128,306),Vh.needsUpdate=!0,ly.forEach(e=>e.visible=!!(x&&x.bounty>0))}var Jh=[];function HA(){let{holder:n,rig:e}=ia(kn[0],ti(1710618,3813416),1.85);n.visible=!1;let t=Xr("iron_sword");e.b.rightHand&&(e.b.rightHand.add(t),t.position.set(-.06,-.01,.02),t.rotation.set(Math.PI/2,0,Math.PI/2)),Jh.push({kind:"hunter",name:"Bounty hunter",grade:"Hunter",g:n,rig:e,lv:5,hp:0,max:1,dead:1,cd:0,flash:0,st:{phase:0}})}var Zo=60;function kA(n,e){if(n.hp-=e,n.flash=.2,As={e:n,t:5},n.hp<=0){n.dead=1,n.g.visible=!1;let t=10+n.lv*2;x.coins+=t,zt(30+n.lv*10,"defeating a bounty hunter"),Zo=180,le(`The bounty hunter falls. You find ${t} coins. More will come while your bounty stands.`)}}function BA(n,e){El=Math.max(0,El-n),x.wanted&&!zh(J)&&(x.wanted=!1,le("You escaped the village. The guards give up, but wanted posters with your face will go up, and bounty hunters will look for you."),Zo=40);let t=Jh[0];if(!t)return;let i=x.bounty>0&&!zh(J)&&Math.abs(J.x)<300;if(t.dead>0){if(i&&Ct==="play"&&(Zo-=n,Zo<=0)){let o=D()*6.28,a=J.x+Math.cos(o)*28,l=J.z+Math.sin(o)*28;t.lv=Math.min(45,3+Math.floor(x.bounty/20)),t.max=t.hp=60+t.lv*18,t.dead=0,t.g.position.set(a,je(a,l),l),t.g.visible=!0,t.name=`Bounty hunter (${x.bounty}-coin bounty)`,le(`A level ${t.lv} bounty hunter has tracked you down!`),As={e:t,t:6}}return}if(!i||t.g.position.distanceTo(J)>90){t.dead=1,t.g.visible=!1,Zo=90;return}let s=J.clone().sub(t.g.position);s.y=0;let r=s.length();r>1.4?(s.normalize(),t.g.position.addScaledVector(s,4.3*n),t.st.walk=1,t.st.run=!0,t.st.phase+=n*10):t.st.walk=0,t.g.rotation.y=Math.atan2(s.x,s.z),t.g.position.y=je(t.g.position.x,t.g.position.z)+(t.flash>0?.06:0),t.flash>0&&(t.flash-=n),t.cd-=n,t.st.swing=Math.max(0,(t.st.swing||0)-n),r<1.8&&t.cd<=0&&!yi()&&(t.cd=1.4,t.st.swing=.3,x.hp<Ki(x)*.3?(t.dead=1,t.g.visible=!1,Zo=120,ca(()=>{J.set(-18,0,1),ay("the bounty hunter, at the guild",t.lv)}),le("The bounty hunter knocks you down and drags you to the guild.")):oa(Math.round(3+t.lv*1.3),"a bounty hunter")),Rl(t.rig,t.st,e)}function Gh(n){if(Math.abs(n.x)>350)return null;for(let e of Ot)if(Math.hypot(n.x-e.x,n.z-e.z)<e.r)return e;return null}var cn={thatch:Q({color:12098138,roughness:1}),hide:Q({color:11045478,roughness:1,side:gt}),hideDark:Q({color:6967872,roughness:1,side:gt}),moss:Q({color:6191684,roughness:1}),stoneDark:Q({map:Wt(Ye.stone,1,1),color:9077368}),glow:new Et({color:16767370}),glowBlue:new Et({color:11067647})};function Qh(n,e,t,i,s){let r=Ei(512,160,(a,l,c)=>{qr(a,l,c),yn(a,n.name.toUpperCase(),l/2,70,46),yn(a,s,l/2,125,24,"#ffe7b0")}),o=new ue;o.position.set(e,je(e,t),t),o.rotation.y=i,ie.add(o);for(let a of[-1,1])I(new pe(.07,.08,2.4,8),z.darkwood,a*.75,1.2,0,o);Qi(1.7,.53,r,0,1.9,.06,0,o)}function eu(n,e=3.4){let t=n.map(([u,d])=>new E(u,0,d)),i=new xs(t),s=i.getLength(),r=Math.ceil(s/1.5),o=[],a=[],l=[];for(let u=0;u<=r;u++){let d=u/r,f=i.getPointAt(d),g=i.getTangentAt(d),_=-g.z,p=g.x;for(let m of[-1,1]){let M=f.x+_*e/2*m,v=f.z+p*e/2*m;o.push(M,je(M,v)+.06,v),a.push(m<0?0:1,d*s/4)}if(u<r){let m=u*2;l.push(m,m+2,m+1,m+1,m+2,m+3)}}let c=new st;c.setAttribute("position",new ut(o,3)),c.setAttribute("uv",new ut(a,2)),c.setIndex(l),c.computeVertexNormals();let h=Ye.dirt.clone();h.wrapS=h.wrapT=Pi,h.needsUpdate=!0,I(c,Q({map:h,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),0,0,0,ie,!1)}eu([[0,-19],[-4,-60],[-18,-120],[-32,-180],[-40,-205]]);eu([[16,-14],[60,-60],[120,-120],[170,-170],[190,-190]]);eu([[60,-60],[54,-78],[50,-88]]);eu([[-20,-6],[-70,-30],[-130,-50],[-185,-58],[-200,-60]]);for(let[n,e,t,i]of[[-3,-24,0,"Lanternleaf \xB7 south"],[19,-18,-.8,"Ashmane Camp \xB7 Brookhollow \xB7 south-east"],[-24,-8,1.2,"Deepforge \xB7 west"]]){let s=Ei(512,128,(o,a,l)=>{qr(o,a,l),yn(o,i,a/2,76,36)}),r=new ue;r.position.set(n,0,e),r.rotation.y=t,ie.add(r),I(new pe(.06,.07,2,8),z.darkwood,0,1,0,r),Qi(1.5,.37,s,0,1.7,.06,0,r)}function em(n,e,t,i,s,r){let o=new ue;o.position.set(n,r?0:je(n,e),e),s.add(o),I(new pe(t+.3,t+.45,.35,20),cn.stoneDark,0,.17,0,o);let a=new pe(t,t,i,24,1,!0,.45,Math.PI*2-.9);I(a,Q({map:Wt(Ye.wood,3,1),side:gt}),0,.35+i/2,0,o);for(let u=0;u<8;u++){let d=u/8*Math.PI*2+.2;I(new pe(.09,.11,i+.2,8),z.darkwood,Math.sin(d)*t,.35+i/2,Math.cos(d)*t,o)}let l=new Ft(t+1.1,i*.95,24,3,!0),c=l.attributes.position;for(let u=0;u<c.count;u++)c.getY(u)<0&&(c.setX(u,c.getX(u)*1.02),c.setZ(u,c.getZ(u)*1.02));l.computeVertexNormals(),I(l,Q({color:6982218,roughness:1,side:gt}),0,.35+i+i*.47,0,o),I(new Tn(t+.9,.12,6,28),cn.moss,0,.35+i+.05,0,o).rotation.x=Math.PI/2;let h=I(new Mt(.13,10,8),cn.glow,0,i-.1,t+.45,o,!1);return I(new pe(.01,.01,.5,4),z.iron,0,i+.2,t+.45,o,!1),r||Ge(o.position.x,o.position.z-t*.25,t*1.6,t*1.3,9),o}function FA(n,e,t){let i=new ue;i.position.set(n,je(n,e)-.1,e),ie.add(i);let s=new pe(.9*t,1.6*t,16*t,14,6),r=s.attributes.position;for(let l=0;l<r.count;l++){let c=r.getY(l),h=Math.atan2(r.getZ(l),r.getX(l)),u=1+Math.sin(h*5+c*.3)*.08+(c<-6*t?(-6*t-c)*.06:0);r.setX(l,r.getX(l)*u),r.setZ(l,r.getZ(l)*u)}s.computeVertexNormals(),s.translate(0,8*t,0),I(s,z.bark,0,0,0,i);for(let l=0;l<6;l++){let c=l*1.05;I(new pe(.15*t,.45*t,3.2*t,7),z.bark,Math.cos(c)*1.7*t,.5,Math.sin(c)*1.7*t,i).rotation.set(Math.sin(c)*1.2,0,-Math.cos(c)*1.2)}for(let l=0;l<9;l++){let c=l*2.39996,h=(2.5+l%3*1.6)*t,u=(12+l%4*1.4)*t,d=new Qs((3.3-l%3*.5)*t,1),f=d.attributes.position;for(let g=0;g<f.count;g++)f.setY(g,f.getY(g)*.6);d.computeVertexNormals(),I(d,Q({color:[4880948,5933626,4090414][l%3],roughness:.95,flatShading:!0}),Math.cos(c)*h,u,Math.sin(c)*h,i)}let o=6*t;I(new pe(3.2*t,3.2*t,.25,20),z.wood,0,o,0,i),I(new Tn(3.2*t,.06,6,30),z.darkwood,0,o+.9,0,i).rotation.x=Math.PI/2;for(let l=0;l<12;l++)I(new pe(.04,.04,.9,5),z.darkwood,Math.cos(l*.52)*3.2*t,o+.45,Math.sin(l*.52)*3.2*t,i);for(let l=0;l<14;l++){let c=l*.42,h=.4+l*o/14;I(Le(1.1,.1,.45),z.wood,Math.cos(c)*2*t,h,Math.sin(c)*2*t,i).rotation.y=-c}let a=new ue;a.position.set(0,o,0),i.add(a),em(1.2*t,-.8*t,1.5*t,2.1,a,!0);for(let l=0;l<3;l++){let c=l*2.1;I(new Mt(.16,10,8),cn.glow,Math.cos(c)*3*t,o-.9,Math.sin(c)*3*t,i,!1)}Ge(n,e,3.2*t,3.2*t,99)}var tu=[];{let n=Ot[0],e=new ue;ie.add(e);let t=new Dn(n.r-4,48);t.rotateX(-Math.PI/2),I(t,Q({map:Wt(Ye.grass,8,8),color:10141834}),n.x,je(n.x,n.z)+.03,n.z,ie,!1);for(let[r,o,a]of[[-14,-10,1],[16,-6,.9],[-4,18,1.1],[12,17,.85],[-20,10,.8]])FA(n.x+r,n.z+o,a);for(let r=0;r<9;r++){let o=r/9*Math.PI*2;I(Zi(.5,r+200),cn.stoneDark,n.x+Math.cos(o)*5,je(n.x,n.z)+.9,n.z+Math.sin(o)*5).scale.set(.6,2.2,.6)}let i=I(new Tn(2.2,.05,6,40),cn.glowBlue,n.x,je(n.x,n.z)+.12,n.z,ie,!1);i.rotation.x=Math.PI/2,em(n.x,n.z-13,4,3.2,e);for(let[r,o]of[[-12,4],[12,6],[-6,-22],[8,-22],[22,8],[-23,-4]])em(n.x+r,n.z+o,2.2,2.4,e);for(let r=0;r<24;r++){let o=r/24*Math.PI*2,a=n.x+Math.cos(o)*(n.r-3),l=n.z+Math.sin(o)*(n.r-3),c=je(a,l);I(new pe(.05,.07,2.6,6),z.darkwood,a,c+1.3,l),I(new Mt(.15,10,8),cn.glow,a,c+2.5,l,ie,!1)}let s=new nn(16765072,0,40,1.6);s.position.set(n.x,6,n.z),ie.add(s),tu.push(s),Qh(n,n.x-3,n.z+n.r-2,0,"Village of the Silverleaf elves")}function lx(n,e,t,i,s,r){let o=new ue;o.position.set(n,je(n,e),e),r.add(o);let a=new Ft(t,i,9,2,!0,.5,Math.PI*2-.7),l=a.attributes.position;for(let h=0;h<l.count;h++){let u=l.getY(h);u>-i/2+.01&&u<i/2-.01&&(l.setX(h,l.getX(h)*.93),l.setZ(h,l.getZ(h)*.93))}a.computeVertexNormals(),I(a,s,0,i/2,0,o);for(let h=0;h<4;h++){let u=h*1.57+.3;I(new pe(.04,.05,i*.5,5),z.darkwood,Math.cos(u)*.2,i+.1,Math.sin(u)*.2,o).rotation.set(Math.sin(u)*.4,0,-Math.cos(u)*.4)}let c=I(new Bt(.9,.5),Q({color:10103322,side:gt}),.45,i+.35,0,o);return Ge(o.position.x,o.position.z,t*1.6,t*1.6,9),o}{let n=Ot[1],e=new ue;ie.add(e);let t=new Dn(n.r-3,48);t.rotateX(-Math.PI/2),I(t,Q({map:Wt(Ye.dirt,10,10),color:11573882}),n.x,je(n.x,n.z)+.03,n.z,ie,!1);for(let o=0;o<120;o++){let a=o/120*Math.PI*2,l=a-Math.atan2(1,-1);if(l=Math.atan2(Math.sin(l),Math.cos(l)),Math.abs(l)<.12)continue;let c=n.r-1.5,h=n.x+Math.cos(a)*c,u=n.z+Math.sin(a)*c,d=3.2+o%3*.3,f=je(h,u);I(new pe(.16,.2,d,7),z.bark,h,f+d/2,u),I(new Ft(.16,.5,7),z.darkwood,h,f+d+.25,u),Ge(h,u,.5,.5,9)}for(let o of[-1,1]){let a=Math.atan2(1,-1)+o*.14,l=n.x+Math.cos(a)*(n.r-1.5),c=n.z+Math.sin(a)*(n.r-1.5),h=I(new pe(.3,.35,5.5,8),z.bark,l,je(l,c)+2.75,c),u=I(new Mt(.28,10,8),Q({color:15261896}),l,je(l,c)+5.8,c)}lx(n.x,n.z,4.2,6,cn.hideDark,e);for(let o=0;o<9;o++){let a=o/9*Math.PI*2+.3,l=12+o%2*5;lx(n.x+Math.cos(a)*l,n.z+Math.sin(a)*l,2+o%3*.3,3.4,o%2?cn.hide:cn.hideDark,e)}let i=n.x+7,s=n.z+3;for(let o=0;o<10;o++){let a=o/10*6.28;I(Zi(.3,300+o),cn.stoneDark,i+Math.cos(a)*1.1,je(i,s)+.1,s+Math.sin(a)*1.1)}for(let o=0;o<3;o++){let a=I(new Ft(.5-o*.12,1.2-o*.2,8),new Et({color:[16738848,16752688,16769152][o],transparent:!0,opacity:.8,blending:qs,depthWrite:!1}),i,je(i,s)+.6,s,ie,!1)}let r=new nn(16747072,0,26,1.6);r.position.set(i,2,s),ie.add(r),tu.push(r);for(let o=0;o<4;o++){let a=n.x-8+o*2,l=n.z+10;I(new pe(.14,.16,1.8,8),z.bark,a,je(a,l)+.9,l),Ge(a,l,.35,.35,9)}Qh(n,n.x-26,n.z+26,-Math.PI*.25,"Camp of the Ashmane clan")}{let n=Ot[2],e=new ue;ie.add(e);let t=new Dn(n.r-3,48);t.rotateX(-Math.PI/2),I(t,Q({map:Wt(Ye.cobble,12,12),color:10129544}),n.x,je(n.x,n.z)+.03,n.z,ie,!1);let i=new Ft(30,34,20,6),s=i.attributes.position;for(let h=0;h<s.count;h++){let u=1+Math.sin(s.getY(h)*.3+Math.atan2(s.getZ(h),s.getX(h))*4)*.1;s.setX(h,s.getX(h)*u),s.setZ(h,s.getZ(h)*u)}i.computeVertexNormals(),I(i,Q({color:6970964,roughness:1,flatShading:!0}),n.x-40,15,n.z,ie),Ge(n.x-40,n.z,44,44,99);let r=new ue;r.position.set(n.x-18.5,0,n.z),r.rotation.y=Math.PI/2,ie.add(r);for(let h of[-1,1])I(Le(1.4,7,1.6),cn.stoneDark,h*3,3.5,0,r);I(Le(8,1.6,1.8),cn.stoneDark,0,7.6,0,r),I(Le(4.6,6.2,.3),Q({color:3811866}),0,3.1,-.3,r);for(let h=0;h<6;h++)I(Le(.18,6.2,.1),z.iron,-2+h*.8,3.1,-.12,r);let o=(h,u,d)=>{let f=new ue;f.position.set(h,je(h,u),u),f.rotation.y=d,ie.add(f),I(An(Le(5,2.6,4.2),.6),cn.stoneDark,0,1.3,0,f);let g=I(Le(5.6,.5,4.8),cn.moss,0,2.85,0,f);I(Le(1.1,1.9,.12),z.darkwood,0,.95,2.12,f),I(new Dn(.35,16),cn.glow,1.6,1.7,2.12,f,!1),I(An(Le(.7,1.6,.7),.6),cn.stoneDark,1.8,3.6,-1.2,f),Ge(h,u,5.4,5.4,9,d)};for(let[h,u,d]of[[-6,-14,0],[4,-15,0],[12,-6,-Math.PI/2],[12,6,-Math.PI/2],[3,15,Math.PI],[-7,14,Math.PI]])o(n.x+h,n.z+u,d);let a=n.x-4,l=n.z;I(An(Le(3,1.2,2.2),.6),cn.stoneDark,a,je(a,l)+.6,l),I(Le(2.2,.2,1.4),new Et({color:16742944}),a,je(a,l)+1.22,l,ie,!1),I(ot(.8,.35,.35,.05),z.iron,a+2.6,je(a,l)+.9,l),I(new pe(.25,.3,.55,10),z.bark,a+2.6,je(a,l)+.3,l),Ge(a,l,3,2.2,1.3),Ge(a+2.6,l,.8,.5,1);let c=new nn(16744512,0,22,1.6);c.position.set(a,2.5,l),ie.add(c),tu.push(c),Qh(n,n.x+22,n.z-3,Math.PI/2,"Hold of the Ironhold dwarves")}for(let n of Ot)fr.unshift({name:n.name,test:e=>Math.abs(e.x)<350&&Math.hypot(e.x-n.x,e.z-n.z)<n.r});var zA=[{v:"lanternleaf",name:"Elder Ysolde",role:"chief of Lanternleaf",look:1,rules:mi(15921376,3103300,14209200),h:1.86,lv:32,chief:!0,route:[[0,-10],[2,-9]],home:[0,-13],teach:{skill:"magic",line:'"Listen to the trees before you speak to the wind."'}},{v:"lanternleaf",name:"Sentinel Faelan",role:"lantern-warden",look:0,rules:ti(14735520,3824186),h:1.9,lv:18,guard:!0,prop:"bow",route:[[-3,29],[3,29],[10,26],[-10,26]],home:[-3,27]},{v:"lanternleaf",name:"Nimriel",role:"weaver",look:1,rules:mi(13148256,8018592,3811914),h:1.78,lv:7,route:[[-10,3],[-8,6]],home:[-12,4],teach:{skill:"herbalism",line:'"Silverfern thread is stronger than wool. Cut it at dawn."'}},{v:"lanternleaf",name:"Aerin",role:"elf child",look:1,rules:mi(15786144,6987984,3820138),h:1.2,lv:1,route:[[3,3],[-3,4],[0,-3]],home:[12,6]},{v:"ashmane",name:"Chieftain Garruk",role:"chieftain of the Ashmane clan",look:0,rules:ti(5913120,6961706),h:2.05,lv:36,chief:!0,guard:!0,prop:"spear",route:[[0,5.5],[3,5]],home:[0,0],teach:{skill:"fist",line:'"Strike with your whole body. A fist alone is only a hand."'}},{v:"ashmane",name:"Kesh",role:"gate warrior",look:1,rules:mi(3811866,8014378,4861984),h:1.95,lv:20,guard:!0,prop:"spear",route:[[-19,-17],[-15,-21]],home:[-16,-16]},{v:"ashmane",name:"Old Tarra",role:"clan healer",look:1,rules:mi(14211280,9071178,5914672),h:1.7,lv:12,old:!0,route:[[7,1],[5,4]],home:[14,8],teach:{skill:"alchemy",line:'"Emberroot for fever, moonpetal for the mind. Never both."'}},{v:"ashmane",name:"Brask",role:"hunter",look:0,rules:ti(2759184,5917232),h:1.98,lv:15,prop:"bow",route:[[-6,10],[-2,10]],home:[-12,8],teach:{skill:"stealth",line:'"Downwind. Always downwind."'}},{v:"deepforge",name:"Forge-lord Thrain",role:"chief of Deepforge",look:0,rules:ti(10502176,5917242),h:1.4,lv:34,chief:!0,route:[[-1,2],[1,2.5]],home:[-14,0],teach:{skill:"smithing",line:'"Heat, fold, quench. Then do it a hundred times more."'}},{v:"deepforge",name:"Gunna",role:"gate keeper",look:1,rules:mi(9062944,6974066,3816e3),h:1.35,lv:17,guard:!0,prop:"spear",route:[[20,-2],[20,2]],home:[12,6]},{v:"deepforge",name:"Borin",role:"miner",look:0,rules:ti(3811866,5918792),h:1.38,lv:9,route:[[-15,3],[-15,-3]],home:[4,-15],teach:{skill:"mining",line:'"Tap first, listen, then swing. The stone tells you where it breaks."'}}];function VA(n,e){let t=Ot.find(r=>r.id===e.v),i=t.race===x.race,s=x.fate&&x.fate.village===t.name;return e.chief?[{line:s?`${x.name}, child of ${t.name}. ${t.chiefLine}`:`${t.greet} I am ${e.name}, and ${t.name} lives by my word.`,opts:[["What are the rules here?",1],["Tell me about your people.",2],["Goodbye."]]},{line:`${$h[t.kingdom].law[0]} And here in ${t.name}: ${t.rules.join(" ")}`,opts:[["I understand.",-1,()=>zt(5,`learning the ways of ${t.name}`)]]},{line:t.lore,opts:[["Thank you.",-1,()=>zt(6,`${t.name} lore`)]]}]:e.guard?[{line:i||s?"Walk safe, kin.":t.guardLine,opts:[["Understood."]]}]:e.name==="Aerin"?[{line:x.age<12?"Race you to the moon-stones! Elder Ysolde says we can't go past the lanterns until we're twelve.":"Are you from outside the lanterns? What's it like out there?",opts:[["Maybe one day."]]}]:[{line:`Welcome to ${t.name}.${i?"":" We do not see many of your kind here."}`,opts:[["Goodbye."]]}]}function GA(){for(let n of zA){let e=Ot.find(o=>o.id===n.v),{holder:t,rig:i}=ia(kn[n.look],n.rules,n.h),s=([o,a])=>new E(e.x+o,0,e.z+a);t.position.copy(s(n.route[0]));let r={name:n.name,role:n.role,g:t,rig:i,route:n.route.map(s),ri:0,wait:0,work:s(n.route[0]),home:s(n.home),st:{phase:D()*6},old:n.old,vid:e.id};r.talk=()=>VA(r,n),n.prop&&Jx(r,n.prop),Bh(r,n),n.chief&&(r.grade="Village chief")}qA();for(let n of Mi)n.vid||(n.vid="willowmere")}{let n=Ot[3];for(let[l,c,h,u]of[[-11,-6,Math.PI/2,6],[11,-5,-Math.PI/2,6.5],[-8,11,Math.PI,5.5],[9,12,Math.PI,6],[0,-14,0,7]])pr(n.x+l,n.z+c,u,5,3,h);let e=new fn(new pe(.01,.015,1,4).translate(0,.5,0),Q({color:14202976,roughness:1}),2400),t=new ze,i=new Ee,s=new $t,r=new E,o=new E;for(let l=0;l<2400;l++){let c=n.x+16+l%40*.35,h=n.z-8+Math.floor(l/40)*.3;t.compose(r.set(c+(D()-.5)*.2,je(c,h),h),i.setFromEuler(s.set((D()-.5)*.2,0,(D()-.5)*.2)),o.setScalar(.8+D()*.4)),e.setMatrixAt(l,t)}ie.add(e);for(let l=0;l<18;l++){let c=l/18*6.28,h=n.x-20+Math.cos(c)*5,u=n.z+Math.sin(c)*5;I(new pe(.05,.06,1.1,6),z.darkwood,h,je(h,u)+.55,u)}for(let l=0;l<6;l++){let c=n.x-20+(D()-.5)*6,h=n.z+(D()-.5)*6,u=new ue;u.position.set(c,je(c,h),h),u.rotation.y=D()*6,ie.add(u),I(new Mt(.42,12,8),Q({color:15789280,roughness:1}),0,.62,0,u).scale.set(1,.8,1.35),I(new Mt(.17,10,8),Q({color:2761760}),0,.72,.55,u);for(let[f,g]of[[-.2,-.3],[.2,-.3],[-.2,.3],[.2,.3]])I(new pe(.04,.035,.4,6),Q({color:2761760}),f,.2,g,u)}let a=I(new pe(1,1.05,.9,18),cn.stoneDark,n.x,je(n.x,n.z)+.45,n.z);Ge(n.x,n.z,2.1,2.1,9),Qh(n,n.x+3,n.z+n.r-3,0,"A farming hamlet of Varendell")}function ha(n,e,t,i){let s=$h[n.kingdom],r=Ei(384,512,(a,l,c)=>{a.fillStyle="#e8dcc0",a.fillRect(0,0,l,c),a.strokeStyle="#6a4a2a",a.lineWidth=10,a.strokeRect(5,5,l-10,c-10),a.fillStyle="#5a1a10",a.font="700 34px Georgia",a.textAlign="center",a.fillText("LAWS",l/2,60),a.font="700 22px Georgia",a.fillStyle="#3a2a1a",a.fillText(n.name.toUpperCase(),l/2,96),a.fillStyle="rgba(60,40,20,.55)";for(let h=0;h<14;h++)a.fillRect(40,130+h*24,l-80-h%3*30,4)}),o=new ue;o.position.set(e,je(e,t),t),o.rotation.y=i,ie.add(o);for(let a of[-1,1])I(new pe(.07,.08,2.6,8),z.darkwood,a*.55,1.3,0,o);I(new Ft(.95,.5,4),z.roof,0,2.75,0,o).rotation.y=Math.PI/4,Qi(1.05,1.4,r,0,1.75,.06,0,o),jt(new E(e,0,t),2.4,()=>`E: Read the laws of ${n.name}`,()=>WA(n))}function WA(n){let e=$h[n.kingdom];$n(`Laws of ${n.name}`,()=>({head:`<div><b>${St(n.name)}</b>, a ${St(n.size||"village")} of ${St(e.name)}, ruled by ${St(e.ruler)}. The kingdom's law comes first; the village's own rules add to it.</div>`,rows:[...e.law.map(t=>({label:"Law of "+e.name,sub:St(t),col:"#f1c86a"})),...n.rules.map(t=>({label:`Rule of ${n.name}`,sub:St(t)}))]}))}ha(vl,3.2,-22,0);ha(vl,-4.2,22,Math.PI);ha(Ot[0],Ot[0].x+3.5,Ot[0].z+Ot[0].r-1,0);ha(Ot[1],Ot[1].x-22,Ot[1].z+28,-Math.PI*.25);ha(Ot[2],Ot[2].x+24,Ot[2].z+3.5,Math.PI/2);ha(Ot[3],Ot[3].x-3,Ot[3].z+Ot[3].r-2,0);var cy={lanternleaf:[-12,7.5,"your family's lodge"],ashmane:[12,2,"your family's tent"],deepforge:[4,-12,"your family's stone house"],brookhollow:[-8,7.5,"your family's farmhouse"]};for(let n of Ot){let e=cy[n.id];jt(new E(n.x+e[0],0,n.z+e[1]),1.8,()=>x&&x.fate&&x.fate.village===n.name?`E: Sleep in ${e[2]}`:"",()=>{x.fate&&x.fate.village===n.name&&ru()})}function XA(n){let e=Ot.find(i=>n.fate&&i.name===n.fate.village);if(!e)return null;let t=cy[e.id];return new E(e.x+t[0],je(e.x+t[0],e.z+t[1]+1),e.z+t[1]+1)}var YA={willowmere:{n:10,race:0,names:["Hal","Mara","Jory","Ellen","Piet","Rosa","Cobb","Lina","Dov","Agnes","Teo","Bess"],h:[1.62,1.85],jobs:["baker","farmer","carpenter","washerwoman","cooper","shepherd","potter","fisher"],pts:[[0,-6],[14,0],[8,14],[-8,14],[-16,3],[-6,-6],[6,-12],[-10,-12]]},lanternleaf:{n:9,race:1,names:["Elowen","Thalion","Miravel","Caelis","Ithril","Lirien","Sorawen","Aldaren","Fenwyn"],h:[1.78,1.95],jobs:["lantern-maker","archer","singer","herbalist","bark-carver","scribe"]},ashmane:{n:9,race:2,names:["Rokka","Vesh","Grell","Myra","Thane","Ulla","Krav","Sasha","Dorn"],h:[1.85,2.05],jobs:["warrior","tanner","hunter","herder","drummer","scout"]},deepforge:{n:8,race:3,names:["Dagna","Brom","Hilda","Torvin","Kara","Ulfgar","Sigrun","Durin"],h:[1.3,1.42],jobs:["smith","miner","brewer","stonecutter","jeweller","engineer"]},brookhollow:{n:7,race:0,names:["Hanne","Willem","Greta","Otto","Lise","Bram","Nell"],h:[1.6,1.85],jobs:["farmer","shepherd","miller","beekeeper"]}},Th=[9067066,3824266,6978106,10514496,8010298,5917290,11573872,3828330],cx=[1710618,4861984,9067050,14205040,11550752,15263968],$A=(n,e)=>[`Busy day. The ${e}'s work never ends.`,n.rules?`Have you read the laws at the gate? ${n.rules[0]}`:"Keep the peace and you will be fine here.",`They say ${$h[n.kingdom].ruler} is raising taxes again.`,"Good weather for once."];function qA(){for(let[n,e]of Object.entries(YA)){let t=n==="willowmere"?vl:Ot.find(s=>s.id===n),i=e.pts||Array.from({length:8},(s,r)=>[Math.cos(r/8*Math.PI*2)*t.r*.22,Math.sin(r/8*Math.PI*2)*t.r*.22]);for(let s=0;s<e.n;s++){let r=s%2,o=s%5===4,a=o?1.1+D()*.25:e.h[0]+D()*(e.h[1]-e.h[0]),l=Th[Math.floor(D()*Th.length)],c=cx[Math.floor(D()*cx.length)],h=r?mi(c,l,Th[(s+3)%Th.length]):ti(c,l),{holder:u,rig:d}=ia(kn[r],h,a),f=Math.floor(D()*i.length),g=D()<.5?1:-1,_=Array.from({length:4},(v,y)=>{let[P,b]=i[(f+y*g+i.length*4)%i.length];return new E(t.x+P,0,t.z+b)}),p=o?"child":e.jobs[s%e.jobs.length],m=e.names[s%e.names.length];u.position.copy(_[0]);let M={name:m,role:p,g:u,rig:d,route:_,ri:0,wait:D()*5,work:_[0].clone(),home:_[0].clone(),st:{phase:D()*6},vid:t.id,old:!o&&D()<.15,crowd:!0};M.talk=()=>[{line:o?"Do you want to play tag? No? Fine.":$A(t,p)[Math.floor(D()*4)],opts:[["Goodbye."]]}],Bh(M,{lv:o?1:2+Math.floor(D()*6)})}}}var Hp=0,hx=null;function ZA(n){if(!x||Ct!=="play"||Math.abs(J.x)>350)return;Hp-=n;let e=s=>{Hp<=0&&(le(s),Hp=4)};for(let s of Ot){let r=Math.hypot(J.x-s.x,J.z-s.z),o=s.r-2.5,a=s.race===x.race,l=x.fate&&x.fate.village===s.name;if(l&&x.age<s.minAge&&r>o&&r<o+6){let c=(o-.2)/r;J.x=s.x+(J.x-s.x)*c,J.z=s.z+(J.z-s.z)*c,e(`${s.guardName}: "Back inside! Children of ${s.name} stay within the boundary until they are ${s.minAge}."`)}if(!a&&!l&&r<o+.6&&r>o-3&&hx!==s.id){let c=s.entry();if(c){let h=(o+1)/r;J.x=s.x+(J.x-s.x)*h,J.z=s.z+(J.z-s.z)*h,e(`${s.guardName}: "${c}"`)}else x.liked["enter_"+s.id]||(x.liked["enter_"+s.id]=1,e(`${s.guardName}: "${s.welcome}"`))}}let t=Gh(J);hx=t?t.id:null;let i=x.hour<6||x.hour>19.5;for(let s of tu)s.intensity=i?2.2:.3}var qt=!1,Cn=null,kp=0;var pn={x:21,z:-10};{let n=new ue;n.position.set(pn.x,0,pn.z),ie.add(n);for(let i=0;i<=6;i++)for(let s of[-3,3])I(new pe(.06,.07,1.2,6),z.darkwood,-3+i,.6,s,n);for(let i=0;i<=6;i++)I(new pe(.06,.07,1.2,6),z.darkwood,3,.6,-3+i,n);for(let i of[.5,1]){for(let s of[-3,3])I(Le(6.1,.07,.05),z.wood,0,i,s,n);I(Le(.05,.07,6.1),z.wood,3,i,0,n)}I(ot(1.6,.4,.5,.05),z.wood,2.2,.3,0,n),I(Le(1.5,.05,.4),Q({color:2771546,roughness:.1}),2.2,.48,0,n,!1);for(let[i,s]of[[-2,-2.2],[-1.2,-2.3]]){let r=I(new pe(.45,.45,.9,14),Q({color:14202976,roughness:1}),i,.45,s,n);r.rotation.x=Math.PI/2}let e=Ei(384,128,(i,s,r)=>{qr(i,s,r),yn(i,"STABLE",s/2,52,44),yn(i,"horses 150 coins \xB7 level 5+",s/2,100,22,"#ffe7b0")}),t=new ue;t.position.set(-3.4,0,3.4),t.rotation.y=-Math.PI/2,n.add(t),I(new pe(.05,.06,1.7,8),z.darkwood,0,.85,0,t),Qi(1.1,.37,e,0,1.5,.06,0,t);for(let[i,s,r,o]of[[pn.x,pn.z-3,6.2,.2],[pn.x,pn.z+3,6.2,.2],[pn.x+3,pn.z,.2,6.2]])Ge(i,s,r,o,1.2);jt(new E(pn.x-3.6,0,pn.z),2.2,()=>x.horse?`Stable: ${x.horse} is yours. ${x.herd.length} horses here; foals are born about once a year.`:x.level<5?"Stable: horses for sale (you need level 5 to ride)":`E: Buy a grown horse (150 coins, you have ${x.coins})`,()=>{if(x.horse)return;if(x.level<5){le('The stablemaster shakes his head. "Come back at level 5. You would fall off."');return}if(x.coins<150){le("Not enough coins.");return}let i=x.herd.find(s=>lr(s)>=3&&s.sex!=="stallion")||x.herd.find(s=>lr(s)>=3);if(!i){le("No grown horse is for sale right now.");return}x.coins-=150,x.horse=i.name,x.horsePos=[pn.x-4.5,pn.z+1],wm(),iu(),le(`You buy ${i.name}, a ${Math.floor(lr(i))}-year-old ${i.sex}. Press E beside them to ride. Your first rides will be shaky.`)})}var lr=n=>x.age-n.born,nu=n=>.6+.4*Math.min(1,Math.max(0,lr(n))/4),jA=2,Ch=[],Wr=null,Bp=0;function iu(){if(!(!Wr||!x)){for(let n of Ch)ie.remove(n.g);Ch=[],x.herd.forEach((n,e)=>{if(n.name===x.horse)return;let t=Wr.scene.clone(),i=new ue;i.add(t),ie.add(i);let s=new sr(t);s.clipAction(Wr.animations[0]).play(),s.update(e*.17);let o=e*2.1;i.position.set(pn.x+Math.cos(o)*1.6-.3,0,pn.z+Math.sin(o)*1.8),i.rotation.y=o*1.7,i.scale.setScalar(nu(n)),Ch.push({g:i,mixer:s,h:n,goal:i.position.clone(),wait:D()*6})})}}function KA(n){for(let e of Ch){e.g.scale.setScalar(nu(e.h)),e.wait-=n,e.wait<=0&&(e.goal.set(pn.x-2.4+D()*4.8,0,pn.z-2.3+D()*4.6),e.wait=6+D()*10);let t=e.goal.clone().sub(e.g.position);t.y=0,t.length()>.2&&(t.normalize(),e.g.position.addScaledVector(t,.7*n),e.g.rotation.y=Math.atan2(t.x,t.z),e.mixer.update(n*.45))}if(Bp+=n,Bp>5){Bp=0;let e=x.herd.find(s=>s.sex==="mare"&&lr(s)>=4),t=x.herd.find(s=>s.sex==="stallion"&&lr(s)>=4),i=Math.max(...x.herd.map(s=>s.born));if(e&&t&&x.herd.length<7&&x.age-i>1){let s=["Sorrel","Dapple","Wren","Thistle","Ember","Moss","Rook","Fennel"];x.herd.push({name:s[x.herd.length%s.length],sex:"foal",born:x.age}),iu(),le(`A foal was born at the stable to ${e.name} and ${t.name}.`)}}for(let e of x.herd)e.sex==="foal"&&lr(e)>=3&&(e.sex=D()<.5?"mare":"stallion")}var hy=[],uy=[];async function JA(){let n=window.NINEFOLD_ASSETS||{},e=[{key:"stork",span:2,n:4,alt:[7,14],speed:6,path:"river"},{key:"flamingo",span:1.5,n:5,alt:[3,6],speed:5,path:"lake"},{key:"parrot",span:.9,n:6,alt:[5,9],speed:7,path:"forest"}];for(let t of e)try{let i=await la.loadAsync(n[t.key]||`assets/${t.key}.glb`),s=new _n().setFromObject(i.scene),r=t.span/Math.max(s.max.x-s.min.x,s.max.z-s.min.z);for(let o=0;o<t.n;o++){let a=i.scene.clone();a.scale.setScalar(r),a.traverse(u=>{u.isMesh&&(u.castShadow=!0)});let l=new ue;l.add(a),ie.add(l);let c=new sr(a),h=c.clipAction(i.animations[0]);h.play(),h.time=D()*1.2,h.timeScale=.8+D()*.4,hy.push({g:l,mixer:c,K:t,ph:D()*6.3,off:(D()-.5)*8,alt:t.alt[0]+D()*(t.alt[1]-t.alt[0]),spd:t.speed*(.85+D()*.3)})}}catch(i){console.warn(t.key,i)}if(Wr)for(let t=0;t<6;t++){let i=Wr.scene.clone(),s=new ue;s.add(i),ie.add(s);let r=new sr(i);r.clipAction(Wr.animations[0]).play(),r.update(t*.2);let o=t>=4,a=112+D()*20,l=4+D()*18;s.position.set(a,je(a,l),l),s.scale.setScalar(o?.65:1),uy.push({g:s,mixer:r,goal:s.position.clone(),wait:D()*8,flee:0})}}var QA={river:new xs(Ui.map(n=>new E(n.x,0,n.y)))};function e2(n,e){if(!(J.x>350||J.x<-350)){for(let t of hy){t.ph+=n*t.spd/120;let i,s;if(t.K.path==="river"){let l=(Math.sin(t.ph)+1)/2,c=QA.river.getPointAt(l);i=c.x+t.off,s=c.z+t.off*.5}else if(t.K.path==="lake"){let l=t.ph*2.5;i=70+Math.cos(l)*(14+t.off),s=60+Math.sin(l)*(12+t.off)}else{let l=t.ph*3;i=-30+Math.cos(l)*45+t.off*3,s=80+Math.sin(l*1.3)*30}let r=je(i,s)+t.alt+Math.sin(e*.7+t.off)*1.2,o=new E(i,r,s),a=o.clone().sub(t.g.position);a.lengthSq()>1e-6&&(t.g.rotation.y=Math.atan2(a.x,a.z)),t.g.position.copy(o),t.g.position.distanceTo(J)<120&&t.mixer.update(n)}for(let t of uy){let i=t.g.position.distanceTo(J);i<12&&!qt&&(t.flee=4),t.flee-=n,t.wait-=n;let s=t.goal,r=.9;t.flee>0?(s=t.g.position.clone().add(t.g.position.clone().sub(J).setY(0).normalize().multiplyScalar(10)),r=9):t.wait<=0&&(t.goal.set(108+D()*30,0,D()*26),t.wait=8+D()*12),s.x=Math.min(145,Math.max(95,s.x)),s.z=Math.min(30,Math.max(-12,s.z)),Gr(s.x,s.z)<7&&(s.z-=8);let o=s.clone().sub(t.g.position);o.y=0,o.length()>.4&&(o.normalize(),t.g.position.addScaledVector(o,r*n),t.g.rotation.y=Math.atan2(o.x,o.z),i<90&&t.mixer.update(n*(r>3?1.3:.4))),t.g.position.y=je(t.g.position.x,t.g.position.z)}}}async function t2(){try{let n=await la.loadAsync((window.NINEFOLD_ASSETS||{}).horse||"assets/horse.glb"),e=n.scene,t=new _n().setFromObject(e),i=jA/(t.max.y-t.min.y);e.scale.setScalar(i),e.position.y=-t.min.y*i,e.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)});let s=new ue;s.add(e),ie.add(s),s.visible=!1;let r=new sr(e),o=r.clipAction(n.animations[0]);o.play(),r.update(.3),Wr=n,Cn={g:s,m:e,mixer:r,act:o},iu(),JA(),Cn.it={pos:s.position,range:2.2,prompt:()=>qt?"":"E: Ride your horse",use:dy},aa.push(Cn.it),wm()}catch(n){console.warn("horse",n)}}var ux=()=>1.62*(x&&x.horse?nu(x.herd.find(n=>n.name===x.horse)||{born:-99}):1),n2=()=>1.9+Math.min(1,Yn("riding")/40)*1.2,cl=new E(-3.6,0,38.6),jo;{jo=Xr("rusty_sword"),jo.position.set(cl.x,je(cl.x,cl.z)+.62,cl.z),jo.rotation.set(Math.PI+.15,.4,.1),ie.add(jo);let n={pos:cl,range:1.6,prompt:()=>x.found.rusty?"":"E: Pull the rusty sword out of the ground",use:()=>{x.found.rusty||(x.found.rusty=1,x.weapons.push("rusty_sword"),jo.visible=!1,x.weapon||na("rusty_sword"),le("You pull an old, rusty sword out of the earth. Someone lost it long ago."))}};aa.push(n)}function wm(){if(x){jo.visible=!x.found.rusty;for(let i of Mi)i.dead=x.dead.includes(i.name)?1:0,i.hp=i.max,i.g.visible=!i.dead;Em()}if(!Cn||!x)return;Cn.g.visible=!!x.horse,Cn.it.range=x.horse?2.2:0;let[n,e]=x.horsePos||[pn.x,pn.z];Cn.g.position.set(n,je(n,e),e);let t=x.herd.find(i=>i.name===x.horse);Cn.g.scale.setScalar(t?nu(t):1),iu()}function dy(){if(!x.horse||qt)return;if(x.level<5){le("You need level 5 to ride.");return}let n=x.herd.find(e=>e.name===x.horse);if(n&&lr(n)<3){le(`${n.name} is too young to carry a rider.`);return}si("stand"),qt=!0,J.copy(Cn.g.position),Tt=Cn.g.rotation.y,le(Yn("riding")<5?"You climb on clumsily. Hold on tight: practice makes it steadier.":"You swing into the saddle.")}function Ns(){if(!qt)return;qt=!1,x.horsePos=[J.x,J.z];let n=Math.cos(Hn.rotation.y),e=-Math.sin(Hn.rotation.y);_l(J.x+n,J.z+e,.22,J.y)||(J.x+=n,J.z+=e),xe&&(xe.holder.rotation.z=0)}function i2(n,e){if(!Cn)return;if(!qt){Cn.mixer.update(0);return}if(J.x>350||J.x<-350){Ns();return}let t=xe&&xe.st.walk>.5,i=xe&&xe.st.run;Cn.g.position.copy(J),Cn.g.rotation.y=Hn.rotation.y,Cn.mixer.update(t?n*(i?1.6:1):0),t&&(kp+=n,kp>2&&(kp=0,Hi("riding",1.5)));let s=Math.max(0,1-Yn("riding")/15);xe&&(xe.holder.rotation.z=Math.sin(e*7)*.09*s*(t?1:.3)),t&&i&&D()<n*.12*s&&(Ns(),oa(4,"falling off a horse"),le("You lose your balance and fall off the horse! (Riding gets steadier with practice.)"))}var J=new E,$i=new E,Tt=Math.PI,ni=.2,tm=4.2,nm=0,an="stand";function si(n,e){an=n,e&&J.copy(e),n!=="sit"&&(Cs=!1)}function dx(n,e){if(qt)return!1;for(let t of Mi){if(t.dead>0||!t.g.visible)continue;let i=t.g.position,s=Math.hypot(n-i.x,e-i.z);if(s<.55&&s<Math.hypot(J.x-i.x,J.z-i.z))return!0}return!1}function _l(n,e,t,i){if(n>350)return gm(n,e)?null:ox;if(n<-350){let s=iy(n,e);if(!s||Math.abs(n-s.x)>s.w/2-.3||Math.abs(e-s.z)>s.d/2-.3)return ox}for(let s of ta)if(!s.off&&!(i>=s.y1-.05)&&n+t>s.x0&&n-t<s.x1&&e+t>s.z0&&e-t<s.z1)return s;return null}function s2(n,e,t,i){let s=je(n,e);n>Kt.x-4.6&&n<Kt.x+4.6&&e>Kt.z-4.1&&e<Kt.z+4.1&&(s=Math.max(s,.31));for(let r of ta)r.off||r.y1>1.2||n+t>r.x0&&n-t<r.x1&&e+t>r.z0&&e-t<r.z1&&i>=r.y1-.35&&(s=Math.max(s,r.y1));return s}var Ni={},bm=!1,im=0,sm=0,Ko={x:0,y:0},Ph=!1;addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){n.key==="Enter"&&Ct==="create"&&me("born").click();return}let e=n.key.toLowerCase();if(Ni[e]=!0,Ct==="play"){if(e==="escape"){n.preventDefault(),py();return}if(yi()){e==="l"&&qi&&$r(),e==="i"&&gn&&xi();return}e==="v"&&Ll(),e==="i"&&Cl(),e==="e"&&Am(),e==="t"&&Sm(),e==="l"&&$r(),e==="r"&&qt?Ns():e==="r"&&an!=="stand"&&si("stand",an==="lie"?new E(Kt.x+1.6,.31,Kt.z-2.2):null),e===" "&&(n.preventDefault(),Tm()),e==="q"&&Kx(),e==="m"&&Il()}});addEventListener("keyup",n=>{Ni[n.key.toLowerCase()]=!1});var mn={move:{x:0,y:0},run:!1,prev:[],seen:!1};addEventListener("gamepadconnected",n=>{mn.seen=!0,le(`Controller connected: ${n.gamepad.id.split("(")[0].trim()||"gamepad"}. Left stick moves, A jumps, X attacks, B uses.`)});addEventListener("gamepaddisconnected",()=>{mn.move.x=mn.move.y=0,mn.run=!1,le("Controller disconnected.")});function r2(n){let e=navigator.getGamepads?[...navigator.getGamepads()].find(l=>l&&l.connected):null;if(!e)return;let t=l=>Math.abs(l)<.18?0:(l-Math.sign(l)*.18)/.82,i=e.axes;mn.move.x=t(i[0]||0),mn.move.y=-t(i[1]||0);let s=t(i[2]||0),r=t(i[3]||0);Ct==="play"&&!yi()&&(Tt-=s*2.6*n,ni=Math.max(Vn?-1.3:-.4,Math.min(1.3,ni+r*1.8*n)));let o=e.buttons.map(l=>l.pressed||l.value>.5),a=l=>o[l]&&!mn.prev[l];if(mn.run=!!(o[10]||o[6]),Ct==="play")if(a(9))py();else if(yi()){if(a(1)&&(gn?xi():hn?au():qi&&$r()),hn&&(a(12)||a(13)||a(0))){let l=[...document.querySelectorAll("#dialog .opts button")];l.length&&(mn.sel=((mn.sel??-1)+(a(13)?1:a(12)?-1:0)+l.length)%l.length,l.forEach((c,h)=>c.style.outline=h===mn.sel?"2px solid #f1c86a":""),a(0)&&l[mn.sel]&&(l[mn.sel].click(),mn.sel=-1))}}else a(0)&&Tm(),(a(2)||a(7))&&su(),a(1)&&Am(),a(3)&&Cl(),a(4)&&Kx(),a(5)&&Il(),a(8)&&Ll(),a(12)&&Sm(),a(11)&&qt&&Ns();mn.prev=o}var cr=Pn.domElement;cr.addEventListener("mousedown",n=>{if(!(Ct!=="play"||yi())&&(bm=!0,im=n.clientX,sm=n.clientY,n.button===0&&su(),Vn&&document.pointerLockElement!==cr))try{let e=cr.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}});addEventListener("mouseup",()=>bm=!1);addEventListener("mousemove",n=>{if(Ct!=="play"||yi())return;let e=0,t=0;document.pointerLockElement===cr?(e=n.movementX,t=n.movementY):bm&&(e=n.clientX-im,t=n.clientY-sm),im=n.clientX,sm=n.clientY,Tt-=e*.004,ni=Math.max(Vn?-1.3:-.4,Math.min(1.3,ni+t*.004))});cr.addEventListener("wheel",n=>{tm=Math.max(1.4,Math.min(12,tm+Math.sign(n.deltaY)*.5))},{passive:!0});{let n=me("stick"),e=n.querySelector("i"),t=null,i=0,s=0;n.addEventListener("pointerdown",c=>{t=c.pointerId;let h=n.getBoundingClientRect();i=h.left+h.width/2,s=h.top+h.height/2,n.setPointerCapture(t)}),n.addEventListener("pointermove",c=>{if(c.pointerId!==t)return;let h=c.clientX-i,u=c.clientY-s,d=Math.hypot(h,u);d>50&&(h*=50/d,u*=50/d),e.style.transform=`translate(${h}px,${u}px)`,Ko.x=h/50,Ko.y=-u/50});let r=()=>{t=null,e.style.transform="",Ko.x=Ko.y=0};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r);let o=null,a=0,l=0;cr.addEventListener("pointerdown",c=>{c.pointerType==="touch"&&(o=c.pointerId,a=c.clientX,l=c.clientY)}),cr.addEventListener("pointermove",c=>{c.pointerId===o&&(Tt-=(c.clientX-a)*.007,ni=Math.max(Vn?-1.3:-.4,Math.min(1.3,ni+(c.clientY-l)*.007)),a=c.clientX,l=c.clientY)}),cr.addEventListener("pointerup",c=>{c.pointerId===o&&(o=null)}),me("touch").addEventListener("pointerdown",c=>{c.preventDefault();let h=c.target.dataset.k;!h||Ct!=="play"||yi()||(h==="e"&&Am(),h==="bag"&&Cl(),h==="med"&&Il(),h==="jump"&&Tm(),h==="atk"&&su(),h==="v"&&Ll(),h==="l"&&$r(),h==="run"&&(Ph=!Ph,c.target.classList.toggle("on",Ph)))})}function Tm(){if(an!=="stand"){si("stand",an==="lie"?new E(Kt.x+1.6,.31,Kt.z-2.2):null);return}let n=ji(x.level)>=2?2:1;nm<n&&($i.y=Math.sqrt(2*9.81*(1+x.level*.02)),nm++)}function Ll(){Vn=!Vn,!Vn&&document.pointerLockElement&&document.exitPointerLock(),me("cross").style.display=Vn?"block":"none",le(Vn?"First-person view":"Third-person view")}function Sm(){fl=!fl,me("lpTorch").classList.toggle("on",fl)}var qi=!1;function $r(){qi=!qi,me("lightp").style.display=qi?"block":"none",qi&&lu()}function Rm(){let n=null,e=1e9;for(let t of aa){if(t.range<=0)continue;let i=Math.hypot(t.pos.x-J.x,t.pos.z-J.z);i<t.range&&i<e&&(n=t,e=i)}return n}function Am(){if(qt){Ns();return}let n=Rm();n&&n.use()}var xl=0,Ps=0,Ih=[],Vr=null;function su(){if(!x)return;let n=Rm();if(n&&n.prompt().includes("dummy")){n.use();return}if(x.energy<2){le("Too tired to fight.");return}if(xl>0)return;xl=.5,Ps=.3,x.energy-=1.5;let e=Xn[x.race],t=Ls[x.cls],i=vi[x.weapon],s=t.magic?e.mag:e.phy;t.name==="Elementalist"&&e.name==="Spiritborn"&&(s*=1.5);let r=i&&i.kind===Xh[x.cls],o=i?r?i.pow:i.pow*.6:t.name==="Martial Artist"?.8:.45,a=t.magic?"magic":i&&i.kind==="sword"?"sword":"fist";Hi(a,1);let l=(8+x.level*3)*s*o*(1+Yn(a)/100)*(1+(i?(x.gear||0)*.25:0)),c=t.magic?12:3,h=new E(Math.sin(Tt),0,Math.cos(Tt)),u=null,d=c;for(let f of Zx()){if(f.dead>0||!f.g.visible)continue;let g=f.g.position.clone().sub(J);g.y=0;let _=g.length();_<d&&g.normalize().dot(h)>.3&&(u=f,d=_)}if(!u){let f=null,g=t.magic?8:2.4;for(let _ of Mi){if(_.dead>0||!_.g.visible)continue;let p=_.g.position.clone().sub(J);p.y=0;let m=p.length();m<g&&p.normalize().dot(h)>.5&&(f=_,g=m)}if(f){let _=performance.now();if(!(Vr&&Vr.n===f&&_-Vr.t<6e3)){Vr={n:f,t:_},Ps=0,xl=.2,x.energy+=1.5,le(`${f.name} is a person, not an enemy. Attacking them is assault, a crime. Press Attack again to really do it.`);return}u=f,Vr=null}}t.magic?o2(u,l):u&&jx(u,l)}function o2(n,e){let t=x.elem>=0?Sl[x.elem][1]:10457087,i=new Xe(new Mt(.14,12,8),new Et({color:t}));i.position.set(J.x,J.y+am(x)*.75,J.z),ie.add(i);let s=new nn(t,2,6,2);i.add(s);let r=n?n.g.position.clone().add(new E(0,.5,0)).sub(i.position).normalize():new E(Math.sin(Tt),0,Math.cos(Tt));Ih.push({m:i,dir:r,t:0,target:n,dmg:e})}var Rs=0,Lh=0;function zt(n,e){if(x.level>=Vp)return;x.xp+=Math.round(n*Xn[x.race].xp*(x.fate&&x.fate.secret===4?1.1:1));let t=x.level;for(;x.xp>=dl(x.level)&&x.level<Vp;){let i=dr[ji(x.level)];if(x.level===i.max){x.xp=dl(x.level),x.gateToast||(le("You have reached the peak of your realm. Meditate at the stone to break through."),x.gateToast=1);break}x.xp-=dl(x.level),x.level++,x.hp=Ki(x)}x.level>t&&(le(`Level ${x.level}! (${e})`),Rs=1)}function a2(){if(Math.random()<.7){x.xp=0,x.level++,x.hp=Ki(x),x.gateToast=0,Rs=2;let n=dr[ji(x.level)];ts(`${n.name} realm`),le(`Breakthrough! Lifespan is now ${Yh(x)} years.${ji(x.level)===2?" You can double jump.":""}`)}else x.xp=Math.round(x.xp*.66),le("The breakthrough failed. Your energy scatters, but you are unharmed.")}function ru(){let n=(7-x.hour+24)%24;n<1&&(n+=24),x.age+=n/24*om/rm,x.hour=7,x.day++,x.hp=Ki(x),x.energy=100,Zr();let e=me("fade");e.style.opacity=1,setTimeout(()=>e.style.opacity=0,900),le(`You slept ${n.toFixed(0)} hours. Day ${x.day}, age ${x.age.toFixed(1)}.`),x.age>=Yh(x)&&Nl("old age")}function oa(n,e){Ct==="play"&&(x.hp-=n,Lh=.3,x.hp<=0&&Nl(e))}function Nl(n){Ct==="play"&&(Ts={name:x.name,race:Xn[x.race].name,cls:Ls[x.cls].name,realm:dr[ji(x.level)].name,level:x.level,age:Math.floor(x.age),cause:n,regions:x.regions},lm.erase(),x=null,Ct="rebirth",l2(),Hn.visible=!1,document.pointerLockElement&&document.exitPointerLock(),me("summary").innerHTML=[`<b style="font-size:19px">${St(Ts.name)}, ${Ts.race} ${Ts.cls}</b>`,`Died of ${St(n)} at age ${Ts.age}.`,`Reached level ${Ts.level}, ${Ts.realm} realm.`,`Regions found: ${Ts.regions.length?Ts.regions.map(St).join(", "):"none"}.`].map(e=>`<div style="margin:4px 0">${e}</div>`).join(""),gr("rebirth"))}function Zr(n){x&&Ct!=="rebirth"&&(x.px=J.x,x.py=J.y,x.pz=J.z,x.yaw=Tt,x.savedAt=Date.now(),lm.set(x),cm.set(x,n===!0))}setInterval(Zr,15e3);addEventListener("pagehide",()=>Zr(!0));addEventListener("beforeunload",()=>Zr(!0));document.addEventListener("visibilitychange",()=>{document.hidden&&Zr(!0)});var Nh=null;async function fy(n,e){if(x=vx(n),gr("loading"),me("loadMsg").textContent="Preparing your body\u2026",await KR(),Ct="play",Hn.visible=!0,e&&x.px!==void 0)J.set(x.px,x.py||0,x.pz),Tt=x.yaw??Math.PI;else{let t=XA(x);t?(J.copy(t),Tt=0):(J.set(Kt.x+1.5,.31,Kt.z+1.5),Tt=0)}qt=!1,si("stand"),Ds(),fm(),wm(),pm(),mm(),J.x>350&&qx(),["hud","keys"].forEach(t=>me(t).style.display="block"),ur&&(me("stick").style.display="block",me("touch").style.display="grid",me("keys").style.display="none"),me("topbtn").style.display="flex",Nh=null,le(e?`Welcome back, ${x.name}. Time has waited for you.`:`You are born as ${xm(Xn[x.race].name)} ${Ls[x.cls].name}.`),Zr()}function gr(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("show",e.id===n))}function Ds(){document.querySelectorAll(".screen").forEach(n=>n.classList.remove("show"))}var yi=()=>document.querySelector(".screen.show")||hn||qi||gn;function l2(){xi(),me("target").style.display="none",hn=null,me("dialog").style.display="none",qi=!1,me("lightp").style.display="none",Ds(),["hud","keys","prompt","cross","stick","touch","topbtn"].forEach(n=>me(n).style.display="none")}function le(n){let e=document.createElement("div");for(e.textContent=n,me("toasts").appendChild(e),setTimeout(()=>e.remove(),5e3);me("toasts").children.length>4;)me("toasts").firstChild.remove()}var fx;function ts(n){let e=me("banner");e.textContent=n,e.style.opacity=1,clearTimeout(fx),fx=setTimeout(()=>e.style.opacity=0,3200)}var bl=0,Tl=0,Cm=0,Pm=0;function Im(){me("looks").innerHTML=FR.map((t,i)=>`<button data-i="${i}" class="${i===Pm?"on":""}">${t}</button>`).join(""),me("races").innerHTML=Xn.map((t,i)=>`<button data-i="${i}" class="${i===bl?"on":""}">${t.name}</button>`).join(""),me("classes").innerHTML=Ls.map((t,i)=>`<button data-i="${i}" class="${i===Tl?"on":""}">${t.name}</button>`).join(""),me("elems").innerHTML=Sl.map((t,i)=>`<button data-i="${i}" class="${i===Cm?"on":""}">${t[0]}</button>`).join("");let n=Xn[bl],e=Ls[Tl];me("raceNote").textContent=`Strong: ${n.strong}. Weak: ${n.weak}. Adult height ${n.h} m, natural lifespan ${n.life} years.`,me("classNote").textContent=`Weapon: ${e.weapon}. Starting skills: ${e.skills}.`,me("elemWrap").style.display=n.name==="Spiritborn"||e.name==="Elementalist"?"block":"none"}var ou=(n,e)=>me(n).onclick=t=>{t.target.dataset.i&&(e(+t.target.dataset.i),Im())};ou("looks",n=>Pm=n);ou("races",n=>bl=n);ou("classes",n=>Tl=n);ou("elems",n=>Cm=n);me("born").onclick=()=>{let n=Xn[bl].name==="Spiritborn"||Ls[Tl].name==="Elementalist",e={name:(me("cname").value.trim()||"Wanderer").slice(0,20),look:Pm,race:bl,cls:Tl,elem:n?Cm:-1,age:Dh,hour:8,day:1,level:1,xp:0,hp:0,energy:100,coins:10,regions:[]};e.weapon=null,e.weapons=[];let t=vA(vx(e));e.hp=Ki(e),fy(e,!1).then(()=>MA(t))};me("reborn").onclick=()=>{Ct="create",Im(),gr("create")};function py(){if(me("confirm").classList.contains("show")){Ds();return}if(gn){xi();return}if(hn){au();return}if(qi){$r();return}me("menu").classList.contains("show")?Ds():(document.pointerLockElement&&document.exitPointerLock(),Lm(),gr("menu"))}me("tBag").onclick=()=>{Ct==="play"&&(gn?xi():Cl())};me("tMenu").onclick=()=>{Ct==="play"&&(Lm(),gr("menu"))};me("mResume").onclick=Ds;me("mCam").onclick=()=>{Ds(),Ll()};me("mLight").onclick=()=>{Ds(),$r()};function Lm(){me("speeds").innerHTML=[1,10,60].map(n=>`<button data-s="${n}" class="${n===Qo?"on":""}">\xD7${n}</button>`).join("")}me("speeds").onclick=n=>{n.target.dataset.s&&(Qo=+n.target.dataset.s,Lm())};var c2=["Do you want to end this life?","Your level, items and progress will be lost forever. Continue?","There is no way back. This cannot be undone. Are you sure?","Final confirmation: type END to end this life."],hr=0;function Nm(){me("cStep").textContent=`Confirmation ${hr} of 4`,me("cText").textContent=c2[hr-1];let n=hr===4;me("cType").style.display=n?"block":"none",me("cYes").textContent=n?"End this life":"Yes",me("cYes").disabled=n&&me("cType").value.trim().toUpperCase()!=="END",n&&setTimeout(()=>me("cType").focus(),50)}me("mEnd").onclick=()=>{hr=1,me("cType").value="",Nm(),gr("confirm")};me("cType").oninput=Nm;me("cNo").onclick=()=>{hr=0,Ds()};me("cYes").onclick=()=>{hr<4?(hr++,Nm()):(hr=0,Nl("their own choice"))};var hn=null;function h2(n){let e=x.quests.find(t=>ii(t.id).type==="deliver"&&t.to===n.name&&!t.have);e&&(e.have=1,mr("parcel"),le(`You hand the parcel to ${n.name}. Report it at the guild reception.`)),x.outfit==="festival"&&x.liked[n.name]!==x.day&&(x.liked[n.name]=x.day,zt(4,`${n.name} likes your festival silks`)),hn={n,nodes:bA(n,n.talk()),i:0},wA(n),my(),me("dialog").style.display="block",document.pointerLockElement&&document.exitPointerLock()}function au(){hn=null,me("dialog").style.display="none"}function my(){let n=hn.nodes[hn.i];me("dWho").textContent=`${hn.n.name}, ${hn.n.role} \xB7 ${Kh(hn.n.name)}`,me("dLine").textContent=n.line,me("dOpts").innerHTML=n.opts.map((e,t)=>`<button data-i="${t}">${St(e[0])}</button>`).join("")}me("dOpts").onclick=n=>{let e=n.target.dataset.i;if(e===void 0)return;let t=hn.nodes[hn.i].opts[+e];t[2]&&t[2](),t[1]===void 0||t[1]<0?au():(hn.i=t[1],my())};var gy=[["Natural",16777215],["Warm",16768179],["Cool",12903167],["Mystic",13674751]];me("styles").innerHTML=gy.map((n,e)=>`<button data-i="${e}">${n[0]}</button>`).join("");function lu(){me("lpTime").value=x.hour,me("lpHour").textContent=Dm(x.hour),me("lpBV").textContent=On.toFixed(2),[...me("styles").children].forEach((n,e)=>n.classList.toggle("on",e===hm))}me("lpTime").oninput=n=>{x.hour=+n.target.value,lu()};me("lpBright").oninput=n=>{On=+n.target.value,lu()};me("styles").onclick=n=>{n.target.dataset.i&&(hm=+n.target.dataset.i,lu())};me("lpTorch").onclick=Sm;me("lpClose").onclick=$r;var Dm=n=>`${String(Math.floor(n)).padStart(2,"0")}:${String(Math.floor(n%1*60)).padStart(2,"0")}`;function u2(){let n=Xn[x.race],e=Ls[x.cls],t=ji(x.level),i=dl(x.level),s=(r,o)=>`<div class="bar"><i style="width:${Math.max(0,Math.min(100,r*100)).toFixed(1)}%;background:${o}"></i></div>`;me("hud").innerHTML=`<b>${St(x.name)}</b> \xB7 ${n.name} ${e.name}${x.elem>=0?` (${Sl[x.elem][0]})`:""}${x.fate?`<div class="bl" style="opacity:.8"><span>From ${St(x.fate.village)}, ${St(x.fate.family)}</span></div>`:""}
   <div class="bl" style="margin-top:4px"><span>Age <b>${x.age.toFixed(1)}</b> / ${Yh(x)}</span><span>Height ${am(x).toFixed(2)} m</span></div>
   <div class="bl" style="margin-top:4px;color:var(--gold)"><span><b>Level ${x.level}</b> \xB7 ${dr[t].name}</span><span>${x.xp}/${i} XP</span></div>${s(x.xp/i,"#f1c86a")}
   <div class="bl"><span>Health</span><span>${Math.ceil(x.hp)}/${Math.round(Ki(x))}</span></div>${s(x.hp/Ki(x),"#d8473a")}
   <div class="bl"><span>Energy</span><span>${Math.round(x.energy)}</span></div>${s(x.energy/100,"#4aa8e8")}
   <div class="bl"><span>Day ${x.day}, ${Dm(x.hour)}</span><span>${x.coins} coins${x.sect?` \xB7 ${x.merit} merit`:""}</span></div>
   ${x.guild?`<div class="bl"><span>${Rn[x.guild.rank].name}-rank adventurer</span><span>${Vn?"1st":"3rd"} person</span></div>`:""}
   ${x.quests.map(r=>{let o=ii(r.id),a=dm(r);return`<div class="bl" style="color:${a?"#7ee08a":"#f3ecdc"}"><span>\u25B8 ${St(Is(o,r))}</span><span>${a?"done":Al(r)+"/"+o.need}</span></div>`}).join("")}
   ${Qo>1?`<div class="bl" style="color:#ff9a7a"><span>Preview speed \xD7${Qo}</span></div>`:""}`}var px=new Zc,Fp=0,zp=0,Fr=new Re,mx=new E,gx=new E;function _y(){requestAnimationFrame(_y);let n=Math.min(px.getDelta(),.05),e=px.elapsedTime;Ax.value=e,xn.riverTex&&(xn.riverTex.offset.y=-e*.25),Ct==="play"&&x&&d2(n,e),p2(x?x.hour:17.2,e,n);for(let t of Mi)Ct!=="play"&&Rl(t.rig,t.st,e);if(Ct!=="play"){let t=e*.04;_i.position.set(Math.sin(t)*30,9,Math.cos(t)*30-2),_i.lookAt(0,2.5,0)}Pn.render(ie,_i)}function d2(n,e){let t=n*Qo;if(r2(n),x.age+=t/rm,x.hour+=t*24/om,x.hour>=24&&(x.hour-=24,x.day++),x.energy=Math.max(0,x.energy-t*.05),x.age>=Yh(x)){Nl("old age");return}let i=Xn[x.race],s=am(x),r=ji(x.level),o=0,a=0;yi()||((Ni.w||Ni.arrowup)&&(a+=1),(Ni.s||Ni.arrowdown)&&(a-=1),(Ni.a||Ni.arrowleft)&&(o+=1),(Ni.d||Ni.arrowright)&&(o-=1),o+=-Ko.x-mn.move.x,a+=Ko.y+mn.move.y);let l=Math.hypot(o,a);l>.1&&an!=="stand"&&si("stand",an==="lie"?new E(Kt.x+1.6,.31,Kt.z-2.2):null);let c=(Ni.shift||Ph||mn.run)&&x.energy>1,h=(2.6+x.level*.04+(r>=1?1.2:0))*i.spd*(Gn[x.outfit].speed||1)*(qt?n2():1)*(c?1.9:1)*(.7+.3*Wp(x.age))*(J.x>-350&&J.x<350&&je(J.x,J.z)<-.3?.5:1),u=!1;if(l>.1){let _=Math.sin(Tt),p=Math.cos(Tt),m=Math.cos(Tt),M=-Math.sin(Tt),v=Math.min(1,l)/l,y=(_*a+m*o)*v*h*n,P=(p*a+M*o)*v*h*n,b=.22;!_l(J.x+y,J.z,b,J.y)&&!dx(J.x+y,J.z)&&(J.x+=y),!_l(J.x,J.z+P,b,J.y)&&!dx(J.x,J.z+P)&&(J.z+=P);let C=Math.atan2(y,P)-Hn.rotation.y;C=Math.atan2(Math.sin(C),Math.cos(C)),Vn||(Hn.rotation.y+=C*Math.min(1,10*n)),c&&(x.energy=Math.max(0,x.energy-n*1.5)),u=!0}if(Vn&&(Hn.rotation.y=Tt),an==="stand"){let _=s2(J.x,J.z,.15,J.y);$i.y-=9.81*n,J.y+=$i.y*n,J.y<=_&&($i.y<-14&&oa(Math.round((-$i.y-14)*6),"a fall"),J.y=_,$i.y=0,nm=0)}if(xe){let _=s/xe.modelHeight;xe.holder.scale.setScalar(_),Math.abs(_-(xe.lastScale||0))>.02&&(xe.lastScale=_,xe.needReset=!0);let p=xe.st;p.walk=u&&an==="stand"?1:Math.max(0,(p.walk||0)-n*5),p.run=c&&u,p.phase+=n*(c?11:7.5)*(u?1:0)/Math.max(.6,_),p.pose=an==="sit"?Cs?"meditate":"sit":an,p.swing=Ps,p.stoop=WR(x.age)*Math.PI/180,p.fist=!x.weapon||vi[x.weapon].kind==="fist",p.pose=qt?"ride":p.pose,Rl(xe.rig,p,e);let m=7.5/Ix(x.age);xe.rig.b.head&&xe.rig.b.head.scale.setScalar(m),xe.holder.position.set(0,p.walk>.1?(Math.abs(Math.cos(p.phase))-.5)*(p.run?.07:.04)*p.walk:0,0),xe.holder.rotation.set(0,0,0),an==="lie"&&(xe.holder.rotation.x=-Math.PI/2,xe.holder.position.set(0,.05,-s/2+.1),Hn.rotation.y=Math.PI),an==="sit"&&(xe.holder.position.y=Cs?-.02:-s*.26),qt&&(xe.holder.position.y=ux()-s*.44),xe.blinkT-=n;let M=xe.vrm.expressionManager;if(M){let v=0;xe.blinkT<.15&&(v=1-Math.abs(xe.blinkT/.075-1)),xe.blinkT<0&&(xe.blinkT=2+Math.random()*3),M.setValue("blink",an==="lie"&&f2?1:Math.max(0,v)),M.setValue("happy",Rs>0?Math.min(1,Rs):0),M.setValue("angry",Ps>0?.4:0),M.setValue("sad",Lh>0?.6:0)}xe.needReset&&(xe.vrm.scene.updateMatrixWorld(!0),xe.vrm.springBoneManager?.reset(),xe.needReset=!1),xe.vrm.expressionManager?.update(),xe.vrm.nodeConstraintManager?.update(),xe.holder.visible=!Vn;for(let v of xe.extras)v.userData.halo&&(v.rotation.z+=n),v.userData.float&&(v.position.y=.02+Math.sin(e*3)*.02);xe.aura.material.opacity=(r>=3?.1+.04*Math.sin(e*3):0)+(Rs>0?Rs*.2:0)+(Cs?.08+.05*Math.sin(e*4):0)}if(xe&&xe.lastPos&&xe.lastPos.distanceTo(J)>.8&&xe.vrm.springBoneManager?.reset(),xe&&(xe.lastPos||(xe.lastPos=new E)).copy(J),Hn.position.copy(J),Ah-=n,Rs=Math.max(0,Rs-n),Ps=Math.max(0,Ps-n),xl-=n,Lh=Math.max(0,Lh-n),ar.visible=fl,fl?(ar.getWorldPosition(gx),pl.position.copy(gx).add(new E(0,.25,0)),pl.intensity=3+Math.sin(e*20)*.3):pl.intensity=0,Ss){let _=Ss.userData.hinge;_.rotation.y+=((ul?1.7:0)-_.rotation.y)*Math.min(1,8*n)}if(Tx.forEach(_=>{_.rotation.x*=.9,_.rotation.z*=.9,_.userData.cd.t-=n}),Cs&&(Up+=n,Up>1/((Gn[x.outfit].med||1)*(x.manual?1.25:1)*(Jp?Jp.mult:1))&&(Up=0,zt(3,"meditation"))),$R.rotation.z+=n*.3,LA(n,e),hn&&hn.n.g.position.distanceTo(J)>5&&au(),gn&&gn.at.distanceTo(J)>6&&xi(),mA(n,e),BA(n,e),i2(n,e),ZA(n),x&&KA(n),e2(n,e),xe&&xe.cape&&(xe.cape.rotation.x=.08+xe.st.walk*(xe.st.run?.55:.28)+Math.sin(e*2)*.02),As){As.t-=n;let _=As.e;As.t<=0||_.dead>0?(As=null,me("target").style.display="none"):(me("target").style.display="block",me("target").innerHTML=`<b>${St(_.name)}</b> \xB7 ${_.grade} \xB7 Lv ${_.lv}<div class="bar"><i style="width:${Math.max(0,_.hp/_.max*100).toFixed(1)}%;background:#d8473a"></i></div>`)}for(let _ of um){if(_.mixer.update(n),_.dead>0){_.dead-=n,_.dead<=0&&(_.hp=_.max,_.g.position.copy(_.home),_.g.visible=!0);continue}let p=J.clone().sub(_.g.position);p.y=0;let m=p.length(),M=x.hour<5||x.hour>20,v=M?16:11;_.fear=Math.max(0,(_.fear||0)-n);let P=(m<v&&an==="stand"&&_.fear<=0?J:_.home).clone().sub(_.g.position);if(P.y=0,P.length()>1.3){P.normalize();let R=m<v?3.6:1.6;_.g.position.addScaledVector(P,R*n),_.g.rotation.y=Math.atan2(P.x,P.z),nx(_,m<v?"run":"walk")}else nx(_,"idle"),m<v&&(_.g.rotation.y=Math.atan2(p.x,p.z));_.g.position.y=je(_.g.position.x,_.g.position.z)+(_.flash>0?.1:0),_.flash>0&&(_.flash-=n),_.cd-=n,m<1.6&&_.cd<=0&&_.fear<=0&&!yi()&&(_.cd=1.4,oa(6+_.lv*2,"a spirit fox"))}if(Ct!=="play")return;for(let _=Ih.length-1;_>=0;_--){let p=Ih[_];p.t+=n;let m=20*n;if(p.target&&p.target.dead<=0){let M=p.target.g.position.clone().setY(p.target.g.position.y+(p.target.kind==="goblin"?.9:.5));p.dir=M.clone().sub(p.m.position).normalize(),p.m.position.distanceTo(M)<m+.6&&(jx(p.target,p.dmg),p.t=9)}p.m.position.addScaledVector(p.dir,m),p.t>1.3&&(ie.remove(p.m),Ih.splice(_,1))}if(zp-=n,zp<=0){zp=.5;let _=fr.find(p=>p.test(J)).name;pm(),mm();for(let p of Ml)p.g.userData.glow&&(p.g.userData.glow.emissiveIntensity=x.hour<5.5||x.hour>19?1.4:0);if(x.fate&&x.fate.secret===1)for(let p of Ml)!p.rock&&!p.ring&&(p.ring=I(new Tn(.45,.02,6,24),new Et({color:10485680,transparent:!0,opacity:.7}),0,.05,0,p.g,!1),p.ring.rotation.x=Math.PI/2);if(_!==Nh&&J.x>-350){let p=!x.regions.includes(_);p&&x.regions.push(_),(Nh!==null||p)&&ts((p?"Discovered: ":"")+_),Nh=_}}let d=(an==="lie"?.9:s*.92)+(qt?ux()-s*.44:0);if(Vn)_i.position.set(J.x+Math.sin(Tt)*.1,J.y+d,J.z+Math.cos(Tt)*.1),mx.set(J.x+Math.sin(Tt)*Math.cos(ni),J.y+d-Math.sin(ni),J.z+Math.cos(Tt)*Math.cos(ni)),_i.lookAt(mx);else{let _=new E(J.x,J.y+d,J.z),p=tm*(.6+.4*Wp(x.age)),m=new E(-Math.sin(Tt)*Math.cos(ni),Math.sin(ni),-Math.cos(Tt)*Math.cos(ni)),M=J.x>Kt.x-4.6&&J.x<Kt.x+4.6&&J.z>Kt.z-4.1&&J.z<Kt.z+4.1;for(let v=.3;v<p;v+=.2){let y=_.clone().addScaledVector(m,v);if(_l(y.x,y.z,.12,y.y)||Xp.some(P=>y.y>P.y0&&Math.hypot(y.x-P.x,y.z-P.z)<P.r)||M&&y.y>3.2||y.x>350&&y.y>3.9||y.x<-350&&y.y>3||y.y<je(y.x,y.z)+.2){p=Math.max(.5,v-.25);break}}_i.position.copy(_).addScaledVector(m,p),_i.lookAt(_)}Fp-=n,Fp<=0&&(Fp=.2,u2());let f=!yi()&&!qt&&Rm(),g=f&&f.prompt();me("prompt").style.display=g||qt?"block":"none",g?me("prompt").textContent=g:qt&&(me("prompt").textContent="E or R: Get off the horse"),NA(),qi&&(me("lpTime").value=x.hour,me("lpHour").textContent=Dm(x.hour))}var f2=!1,qo=new E;function p2(n,e,t){let i=(n-6)/12*Math.PI,s=Math.sin(i),r=Math.cos(i),o=Math.max(0,Math.min(1,s*3+.1)),a=Math.max(0,1-Math.abs(s)*3.5)*(n>4&&n<20?1:0),l=new Re(gy[hm][1]);qo.set(r,Math.max(s,-.3),.35).normalize(),ea.sunPosition.value.copy(qo);let c=Ct==="play"?J:new E;gi.position.copy(c).addScaledVector(qo,120),gi.target.position.copy(c),hl.position.copy(c).addScaledVector(qo,-120),gi.intensity=2.6*o*On,gi.color.setRGB(1,.97,.92).lerp(Fr.set(16751194),a).multiply(l),hl.intensity=.8*(1-o)*On,hl.color.set(10466559).multiply(l),zr.intensity=(.35+.4*o)*On,zr.color.set(13624319).lerp(Fr.set(2767472),1-o).multiply(l),zr.groundColor.set(5925434).lerp(Fr.set(1054752),1-o),Pn.toneMappingExposure=(.75+.2*o)*On,yl.visible=s>-.25,ie.background=s>-.25?null:Fr.set(395540).clone().multiply(l);let h=new Re(659490).lerp(Fr.set(11059416),o).lerp(Fr.set(14721152),a*.5).multiply(l);if(ie.fog.color.copy(h),ie.fog.density=.0075+(1-o)*.006,Sh.position.copy(_i.position).addScaledVector(qo,-800),Sh.visible=s<.1,Np.material.opacity=Math.max(0,1-o*1.6),Np.position.copy(_i.position),Math.abs(n-K_)>.5||al===null){K_=n,Hh.material.uniforms.sunPosition.value.copy(qo);for(let g of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])Hh.material.uniforms[g].value=ea[g].value;al&&al.dispose(),al=XR.fromScene(Mx,0,.1,1e3),ie.environment=al.texture}ie.environmentIntensity=(.15+.55*o)*On;let u=Ct==="play"&&J.x>350;ml.forEach((g,_)=>{g.visible!==u&&(g.visible=u),u&&(g.intensity=(_===0?14:11)*(.9+Math.sin(e*9+_)*.06+Math.sin(e*5.3)*.05)*On)}),ml[0].userData.fire&&(ml[0].userData.fire.scale.y=1+Math.sin(e*12)*.15);let d=Ct==="play"&&J.x<-350;if(gl.visible=d,d){let g=iy(J.x,J.z);g&&gl.position.set(g.x,2.7,g.z),gl.intensity=9*On}(u||d)&&(gi.intensity=0,hl.intensity=0,zr.intensity=(d?.7:.95)*On,zr.color.set(16767152).multiply(l),zr.groundColor.set(3811872),Pn.toneMappingExposure=1.15*On,yl.visible=!1,ie.background=Fr.set(0).clone(),ie.fog.color.set(788486),ie.fog.density=d?.005:.02,Sh.visible=!1,Np.material.opacity=0,ie.environmentIntensity=.12*On);let f=1-o;xn.lanterns.forEach(g=>g.emissiveIntensity=f*3),xn.windows.forEach(g=>g.emissiveIntensity=f*1.6),qh.forEach(g=>g.intensity=f*6*On),xn.lamp&&(xn.lamp.intensity=(.6+f*2.2)*On);for(let g of xn.candles){let _=.85+Math.sin(e*13+g.base)*.08+Math.sin(e*7.3)*.07;g.l.intensity=g.base*_*(.5+f)*On*2,g.f&&g.f.scale.set(1,2*_,1)}}async function m2(){Im();let n={},e=()=>{let o=Object.values(n),a=o.reduce((c,h)=>c+h.l,0),l=o.reduce((c,h)=>c+(h.t||0),0);me("loadMsg").textContent=l?`Loading characters\u2026 ${(a/1e6).toFixed(1)} of ${(l/1e6).toFixed(1)} MB`:"Loading characters\u2026"},t=o=>a=>{n[o]={l:a.loaded,t:a.total},e()};try{await Promise.all([Yp(0,t(0)),Yp(1,t(1))]),eA(),dA(),HA(),await tA(),await t2()}catch(o){me("loadMsg").textContent="Could not load the characters: "+o.message,console.error(o);return}me("loadMsg").textContent="Looking for your saved life\u2026";let i=lm.get(),s=await cm.get(),r=[i,s].filter(o=>o&&o.name).sort((o,a)=>(a.savedAt||0)-(o.savedAt||0))[0];r?await fy(r,!0):(Ct="create",gr("create"))}_y();m2();window.__game={pick:(n,e)=>{let t=new jc;t.setFromCamera(new de(n,e),_i);let i=t.intersectObjects(ie.children,!0)[0];if(!i)return"none";let s=i.object,r=[];for(;s&&r.length<4;)r.push(s.type+":"+(s.geometry?s.geometry.type+JSON.stringify(s.geometry.parameters||{}).slice(0,80):"")+":"+s.children.length+":"+JSON.stringify(s.position)),s=s.parent;return JSON.stringify({d:i.distance.toFixed(2),p:i.point,path:r})},fingerDbg:()=>{let n={};for(let e of["left","right"]){let t=new E,i=new E,s=new E;xe.rig.b[e+"Hand"].getWorldPosition(s),xe.rig.b[e+"MiddleProximal"].getWorldPosition(t),(xe.rig.b[e+"MiddleDistal"]||xe.rig.b[e+"MiddleIntermediate"]).getWorldPosition(i);let r=Hn.matrixWorld.clone().invert();s.applyMatrix4(r),t.applyMatrix4(r),i.applyMatrix4(r),n[e]={handX:+s.x.toFixed(3),proxX:+t.x.toFixed(3),tipX:+i.x.toFixed(3),handZ:+s.z.toFixed(3),tipZ:+i.z.toFixed(3)}}return n},handShot:n=>{let e=xe&&xe.rig.b[n+"Hand"];if(!e)return"nohand";let t=new E;e.getWorldPosition(t);let i=new en(30,innerWidth/innerHeight,.01,50),s=new E(Math.sin(Tt),0,Math.cos(Tt)),r=new E(s.z,0,-s.x).multiplyScalar(n==="left"?1:-1);return i.position.copy(t).addScaledVector(r,.45).addScaledVector(s,.25),i.position.y+=.05,i.lookAt(t),Pn.render(ie,i),Pn.domElement.toDataURL("image/jpeg",.85)},get dbg(){return{atkCd:xl,aim:Vr&&Vr.t,now:performance.now(),phase:Ct}},guildBoard:ym,reception:ey,HOUSES:vm,enterRoom:sy,leaveRoom:ry,mount:dy,dismount:Ns,meditateBtn:Il,npcs:Mi,hunters:Jh,crime:wl,hitVillager:oy,mageShop:Qx,equipWeapon:na,addRel:es,practice:Hi,get riding(){return qt},get horse(){return Cn},give:(n,e)=>Wn(n,e,!0),openBoard:Bx,openBag:Cl,openCloset:jh,tailorShop:Fx,smithShop:zx,herbShop:Vx,enterWarren:Yx,leaveWarren:$x,closePanel:xi,applyOutfit:_m,get panel(){return gn},goblins:Pl,attack:su,setPos:(n,e,t)=>J.set(n,e,t),get L(){return x},set speed(n){Qo=n},pos:J,setYaw:n=>{Tt=n},setPitch:n=>{ni=n},toggleCam:Ll,die:Nl,gainXp:zt,get phase(){return Ct},setPose:si};})();
